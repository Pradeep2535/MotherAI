from flask import Blueprint, request, jsonify
import google.genai as genai
import os
from datetime import datetime

# Create blueprint
govt_schemes_bp = Blueprint('govt_schemes', __name__)

# Initialize Generative AI client
def get_client():
    """Initialize and return the Gemini client"""
    api_key = os.getenv('GEMINI_API_KEY', 'AIzaSyANoeapJ0RiXZh5cUrbxJcyx2kudHHxdWY')
    if not api_key:
        print("WARNING: GEMINI_API_KEY not set!")
        return None
    try:
        return genai.Client(api_key=api_key)
    except Exception as e:
        print(f"Error initializing Gemini client: {e}")
        return None

# Available Government Schemes Database
GOVERNMENT_SCHEMES = [
    {
        "id": "pregnancy-care-scheme",
        "name": "Universal Pregnancy Care Scheme",
        "description": "A basic healthcare scheme available to all pregnant women in India, providing essential maternal care services and health monitoring.",
        "eligibility": {
            "age_min": 18,
            "age_max": 50,
            "pregnancy_required": False,
            "residency": "Indian citizen"
        },
        "benefits": "Free pregnancy checkups, basic health monitoring, nutritional guidance, and emergency care services",
        "documents_required": ["Aadhar Card", "Pregnancy Registration (if available)"],
        "category": "healthcare"
    },
    {
        "id": "janani-suraksha-yojana",
        "name": "Janani Suraksha Yojana (JSY)",
        "description": "A safe motherhood intervention scheme with the objective of reducing maternal and neonatal mortality by promoting institutional delivery among poor pregnant women.",
        "eligibility": {
            "age_min": 18,
            "age_max": 45,
            "income_max": 500000,
            "pregnancy_required": False,
            "residency": "Indian citizen"
        },
        "benefits": "Financial assistance of ₹1,400 for rural areas and ₹1,000 for urban areas for institutional delivery",
        "documents_required": ["Aadhar Card", "Bank Account Details", "Pregnancy Certificate", "Income Certificate"],
        "category": "maternity"
    },
    {
        "id": "pradhan-mantri-matru-vandana-yojana",
        "name": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        "description": "A maternity benefit program for pregnant and lactating mothers for the first living child.",
        "eligibility": {
            "age_min": 18,
            "age_max": 45,
            "income_max": 600000,
            "pregnancy_required": False,
            "residency": "Indian citizen"
        },
        "benefits": "Cash benefit of ₹5,000 in three installments",
        "documents_required": ["Aadhar Card", "Bank Account Details", "Pregnancy Registration Certificate", "Mother and Child Protection Card"],
        "category": "maternity"
    },
    {
        "id": "national-health-mission",
        "name": "National Health Mission (NHM) - Maternal Health",
        "description": "Provides free antenatal care, delivery, and postnatal care at government health facilities.",
        "eligibility": {
            "age_min": 18,
            "age_max": 50,
            "pregnancy_required": False,
            "residency": "Indian citizen"
        },
        "benefits": "Free health checkups, medicines, diagnostic tests, and institutional delivery",
        "documents_required": ["Aadhar Card", "Pregnancy Registration"],
        "category": "healthcare"
    },
    {
        "id": "indira-gandhi-matritva-sahyog-yojana",
        "name": "Indira Gandhi Matritva Sahyog Yojana (IGMSY)",
        "description": "Conditional cash transfer scheme for pregnant and lactating women.",
        "eligibility": {
            "age_min": 18,
            "age_max": 45,
            "income_max": 500000,
            "pregnancy_required": False,
            "residency": "Indian citizen"
        },
        "benefits": "₹6,000 in three installments for first two live births",
        "documents_required": ["Aadhar Card", "Bank Account Details", "Pregnancy Certificate", "BPL Card (if applicable)"],
        "category": "maternity"
    }
]

def check_eligibility(scheme, user_data):
    """Check if user is eligible for a scheme"""
    eligibility = scheme.get('eligibility', {})
    
    # Check age - be lenient if age is not provided
    user_age = user_data.get('age', 25)  # Default to 25 if not provided
    if user_age > 0:  # Only check if age is provided
        age_min = eligibility.get('age_min', 18)
        age_max = eligibility.get('age_max', 50)
        if user_age < age_min or user_age > age_max:
            return False, f"Age must be between {age_min} and {age_max}"
    
    # Check income - be lenient
    if 'income_max' in eligibility:
        user_income = user_data.get('annual_income', 0)
        if user_income > eligibility.get('income_max'):
            return False, "Income exceeds limit"
    
    # Check pregnancy requirement - made optional
    if eligibility.get('pregnancy_required', False):
        if not user_data.get('is_pregnant', True):  # Default to True for pregnant users
            return False, "Pregnancy required"
    
    # Check first child requirement - made optional
    if eligibility.get('first_child', False):
        if user_data.get('number_of_children', 0) > 0:
            return False, "Only for first child"
    
    return True, "Eligible"

@govt_schemes_bp.route('/api/govt-schemes/eligible', methods=['POST'])
def get_eligible_schemes():
    """Get eligible government schemes based on user data"""
    try:
        user_data = request.json.get('userData', {})
        print(f"Received request for eligible schemes with user data: {user_data}")
        
        eligible_schemes = []
        for scheme in GOVERNMENT_SCHEMES:
            is_eligible, reason = check_eligibility(scheme, user_data)
            print(f"Scheme: {scheme['name']} - Eligible: {is_eligible}, Reason: {reason}")
            if is_eligible:
                eligible_schemes.append({
                    **scheme,
                    'eligibility_status': 'eligible',
                    'eligibility_reason': reason
                })
        
        print(f"Total eligible schemes: {len(eligible_schemes)}")
        
        return jsonify({
            'schemes': eligible_schemes,
            'total_eligible': len(eligible_schemes)
        }), 200
        
    except Exception as e:
        print(f"Error in get_eligible_schemes: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@govt_schemes_bp.route('/api/govt-schemes/<scheme_id>', methods=['GET'])
def get_scheme_details(scheme_id):
    """Get details of a specific scheme"""
    try:
        scheme = next((s for s in GOVERNMENT_SCHEMES if s['id'] == scheme_id), None)
        
        if not scheme:
            return jsonify({'error': 'Scheme not found'}), 404
        
        return jsonify({'scheme': scheme}), 200
        
    except Exception as e:
        print(f"Error in get_scheme_details: {str(e)}")
        return jsonify({'error': str(e)}), 500

@govt_schemes_bp.route('/api/govt-schemes/ai-guide', methods=['POST'])
def ai_guide_application():
    """AI guides the user through the application process"""
    try:
        data = request.json
        scheme_id = data.get('schemeId')
        user_message = data.get('message', '')
        conversation_history = data.get('conversationHistory', [])
        collected_data = data.get('collectedData', {})
        
        scheme = next((s for s in GOVERNMENT_SCHEMES if s['id'] == scheme_id), None)
        if not scheme:
            return jsonify({'error': 'Scheme not found'}), 404
        
        client = get_client()
        if not client:
            return jsonify({'error': 'AI service not available'}), 503
        
        # Create AI prompt for guiding application
        prompt = f"""You are an AI assistant helping users apply for the government scheme: {scheme['name']}.

Scheme Description: {scheme['description']}
Benefits: {scheme['benefits']}
Required Documents: {', '.join(scheme['documents_required'])}

Your role:
1. Ask for required information ONE field at a time in a conversational manner
2. Validate responses and ask for clarification if needed
3. Keep track of collected information
4. Once all information is collected, confirm with the user
5. Be friendly, supportive, and clear

Required Information to Collect:
- Full Name
- Date of Birth
- Aadhar Number
- Address (Full)
- Bank Account Number
- IFSC Code
- Mobile Number
- Email Address
- Confirm all required documents are ready to upload

Already Collected Data: {collected_data}

Conversation History:
{chr(10).join([f"{msg['sender']}: {msg['text']}" for msg in conversation_history[-5:]])}

User's Latest Message: {user_message}

Instructions:
- If this is the first message, greet the user and explain the process
- Ask for the next missing piece of information
- If all required data is collected, ask user to confirm and proceed with document upload
- Be concise and friendly
- Format your response as JSON with: {{"response": "your message", "nextField": "field_name or null", "isComplete": true/false}}
"""
        
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt
        )
        
        ai_text = response.text if response and hasattr(response, 'text') else "I'm having trouble processing. Please try again."
        
        # Try to parse JSON from response
        import json
        try:
            # Remove markdown code blocks if present
            clean_text = ai_text.strip()
            if clean_text.startswith('```json'):
                clean_text = clean_text[7:]
            if clean_text.startswith('```'):
                clean_text = clean_text[3:]
            if clean_text.endswith('```'):
                clean_text = clean_text[:-3]
            clean_text = clean_text.strip()
            
            ai_response = json.loads(clean_text)
        except:
            # Fallback if JSON parsing fails
            ai_response = {
                "response": ai_text,
                "nextField": None,
                "isComplete": False
            }
        
        return jsonify({
            'response': ai_response.get('response', ai_text),
            'nextField': ai_response.get('nextField'),
            'isComplete': ai_response.get('isComplete', False),
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in ai_guide_application: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'response': 'I apologize, but I encountered an error. Please try again.',
            'error': str(e)
        }), 500

@govt_schemes_bp.route('/api/govt-schemes/generate-acknowledgement', methods=['POST'])
def generate_acknowledgement_data():
    """Generate acknowledgement data for PDF creation in frontend"""
    try:
        data = request.json
        scheme_id = data.get('schemeId')
        application_data = data.get('applicationData', {})
        
        scheme = next((s for s in GOVERNMENT_SCHEMES if s['id'] == scheme_id), None)
        if not scheme:
            return jsonify({'error': 'Scheme not found'}), 404
        
        # Generate application reference number
        import random
        ref_number = f"GOV-{scheme_id[:3].upper()}-{datetime.now().strftime('%Y%m%d')}-{random.randint(10000, 99999)}"
        
        acknowledgement = {
            'referenceNumber': ref_number,
            'schemeName': scheme['name'],
            'schemeDescription': scheme['description'],
            'applicantName': application_data.get('fullName', 'N/A'),
            'applicationDate': datetime.now().strftime('%d %B %Y'),
            'applicationTime': datetime.now().strftime('%I:%M %p'),
            'submittedData': application_data,
            'documentsSubmitted': data.get('documentsSubmitted', []),
            'status': 'Submitted - Pending Verification',
            'nextSteps': [
                'Your application has been successfully submitted',
                'You will receive a verification call within 7 working days',
                'Keep your documents ready for verification',
                'You can track your application status using the reference number'
            ]
        }
        
        return jsonify({
            'acknowledgement': acknowledgement,
            'timestamp': datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        print(f"Error in generate_acknowledgement_data: {str(e)}")
        return jsonify({'error': str(e)}), 500
