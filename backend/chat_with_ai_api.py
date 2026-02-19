from flask import Blueprint, request, jsonify
import google.genai as genai
import os
from datetime import datetime

# Create blueprint
chat_ai_bp = Blueprint('chat_ai', __name__)

# Initialize Generative AI client lazily
def get_client():
    """Lazily initialize and return the Gemini client"""
    # Use hardcoded API key if environment variable is not set
    api_key = os.getenv('GEMINI_API_KEY', 'AIzaSyAk3S0liNs66w2lJ17IMYeklR4jSAmr40w')
    if not api_key:
        print("WARNING: GEMINI_API_KEY environment variable not set!")
        return None
    try:
        client = genai.Client(api_key=api_key)
        return client
    except Exception as e:
        print(f"Error initializing Gemini client: {e}")
        return None

def create_pregnancy_context(user_context):
    """Create a detailed context for the AI about the user's pregnancy"""
    context = """You are an AI Doctor Assistant specializing in pregnancy care and maternal health. 
Your role is to:
1. Provide evidence-based medical information about pregnancy
2. Answer questions about pregnancy, fetal development, and maternal health
3. Provide personalized guidance based on the user's pregnancy stage
4. Identify red flags and recommend professional medical consultation when necessary
5. Maintain a compassionate, supportive tone
6. Assume you're responding to a diabetic patient, make the result accordingly

IMPORTANT DISCLAIMERS:
- Dont include anty aestricks or disclaimers in the response.
- Restrict the response length to about 30 words 
- You are NOT a replacement for professional medical advice
- Always remind users to consult their healthcare provider for serious concerns
- Do not diagnose conditions or prescribe medications
- Encourage users to seek immediate medical attention for emergencies

"""
    
    if user_context.get('userId'):
        context += f"\nUser Information:\n"
        if user_context.get('name'):
            context += f"- Name: {user_context['name']}\n"
        if user_context.get('lmc'):
            context += f"- Last Menstrual Cycle (LMC): {user_context['lmc']}\n"
        if user_context.get('trimester'):
            context += f"- Current Trimester: {user_context['trimester']}\n"
        if user_context.get('medicalHistory'):
            context += f"- Medical History: {user_context['medicalHistory']}\n"
    
    context += """
Use this information to provide personalized, relevant responses. Always prioritize user safety and encourage professional medical consultation when needed."""
    
    return context

@chat_ai_bp.route('/api/chat-with-ai', methods=['POST'])
def chat_with_ai():
    """
    Handle chat with AI doctor assistant
    Expects JSON: {
        "message": "user's question",
        "userContext": {
            "userId": "user_id",
            "name": "user_name",
            "lmc": "last_menstrual_cycle",
            "trimester": "current_trimester",
            "medicalHistory": "medical_history"
        }
    }
    """
    try:
        data = request.json
        user_message = data.get('message', '')
        user_context = data.get('userContext', {})
        
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400
        
        client = get_client()
        if not client:
            return jsonify({
                'error': 'GEMINI_API_KEY not configured',
                'response': 'I apologize, but the AI service is not properly configured. Please contact the administrator.'
            }), 503
        
        # Check if a custom system context is provided (for diet plan, etc.)
        custom_context = user_context.get('systemContext')
        if custom_context:
            full_prompt = f"{custom_context}\n\nUser Question: {user_message}"
        else:
            # Use default pregnancy context
            pregnancy_context = create_pregnancy_context(user_context)
            full_prompt = f"{pregnancy_context}\n\nUser Question: {user_message}"
        
        # Generate response using the Gemini APIfronten
        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=full_prompt
        )
        
        ai_response = response.text if response and hasattr(response, 'text') else "I couldn't generate a response. Please try again."
        
        return jsonify({
            'response': ai_response,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in chat_with_ai: {str(e)}")
        return jsonify({
            'error': str(e),
            'response': 'I apologize, but I encountered an error processing your request. Please try again.'
        }), 500


@chat_ai_bp.route('/api/chat-with-ai/health-summary', methods=['POST'])
def get_health_summary():
    """
    Get a health summary based on user data
    Expects JSON: {
        "userContext": { user data }
    }
    """
    try:
        data = request.json
        user_context = data.get('userContext', {})
        
        client = get_client()
        if not client:
            return jsonify({'error': 'API not configured'}), 503
        
        pregnancy_context = create_pregnancy_context(user_context)
        summary_prompt = f"""{pregnancy_context}

Based on the user information above, provide a brief pregnancy health summary including:
1. Current pregnancy stage and what to expect
2. Key health recommendations for this stage
3. Important warning signs to watch for
4. Lifestyle recommendations

Keep the response concise and supportive."""
        
        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=summary_prompt
        )
        
        return jsonify({
            'summary': response.text if response and hasattr(response, 'text') else 'Unable to generate summary',
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in get_health_summary: {str(e)}")
        return jsonify({'error': str(e)}), 500
