# Chat with AI - Setup Guide

## Overview
The "Chat with AI" feature replaces the Health Tracker and provides pregnant mothers with an AI-powered doctor assistant that answers pregnancy-related questions based on their personalized health data.

## Features
✅ AI-powered doctor assistant using Google Gemini API  
✅ Personalized responses based on user pregnancy data  
✅ Real-time chat interface  
✅ Safety disclaimers and professional medical recommendations  
✅ Context-aware guidance for different pregnancy stages  

## Setup Instructions

### 1. Get Gemini API Key
- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- Sign in with your Google account
- Click "Create API Key"
- Copy your API key

### 2. Set Environment Variable
Windows (PowerShell):
```powershell
$env:GEMINI_API_KEY = "your-api-key-here"
```

Windows (Command Prompt):
```cmd
set GEMINI_API_KEY=your-api-key-here
```

Linux/Mac:
```bash
export GEMINI_API_KEY="your-api-key-here"
```

### 3. Restart Backend Server
After setting the environment variable, restart the Flask backend server.

### 4. Access Chat with AI
- Navigate to the user dashboard
- Look for "Chat with AI" in the left sidebar (replacing "Health Tracker")
- Click to open the chat interface

## How It Works

### User Interaction Flow:
1. User clicks "Chat with AI" from sidebar
2. Opens chat interface with AI Doctor Assistant
3. User asks pregnancy-related questions
4. Frontend sends message + user context to backend
5. Backend queries Gemini API with personalized prompt
6. AI generates response based on user's pregnancy data
7. Response displayed in chat

### User Context Included:
- User ID
- User name
- Last Menstrual Cycle (LMC)
- Current trimester
- Medical history

## API Endpoints

### 1. Chat with AI
**POST** `/api/chat-with-ai`

Request:
```json
{
  "message": "Is it normal to have nausea in the second trimester?",
  "userContext": {
    "userId": "123",
    "name": "Jane Doe",
    "lmc": "2024-01-15",
    "trimester": "Second Trimester",
    "medicalHistory": "No known allergies"
  }
}
```

Response:
```json
{
  "response": "Yes, nausea can persist into the second trimester...",
  "timestamp": "2024-02-19T10:30:00"
}
```

### 2. Get Health Summary
**POST** `/api/chat-with-ai/health-summary`

Request:
```json
{
  "userContext": {
    "userId": "123",
    "name": "Jane Doe",
    "lmc": "2024-01-15",
    "trimester": "Second Trimester"
  }
}
```

Response:
```json
{
  "summary": "You are in your second trimester...",
  "timestamp": "2024-02-19T10:30:00"
}
```

## Important Notes

⚠️ **Disclaimer**: The AI assistant provides educational information and is NOT a replacement for professional medical advice.

### Safety Features:
- AI prompts include medical disclaimers
- Encourages users to consult healthcare providers
- Identifies red flags requiring professional attention
- Does not diagnose conditions or prescribe medications

### Best Practices:
1. Always verify sensitive medical information with real doctors
2. Keep Gemini API key secure (never commit to version control)
3. Monitor API usage to manage costs
4. Test responses for accuracy before deployment

## Troubleshooting

### "GEMINI_API_KEY not configured" Error
- Verify the environment variable is set correctly
- Restart the backend server after setting the variable
- Check that the key is valid and not expired

### No Response from AI
- Check internet connection
- Verify Gemini API quota hasn't been exceeded
- Check backend logs for error messages
- Ensure the message isn't too long

### Rate Limiting
- Gemini API has rate limits
- Implement request throttling if needed
- Add caching for common questions

## File Structure

```
├── frontend/
│   ├── src/pages/ChatWithAI.jsx          # Main Chat with AI component
│   └── src/cssonly/chatwithaipage.css    # Styling
│
└── backend/
    ├── chat_with_ai_api.py               # API endpoints
    ├── app.py                            # Main app file
    └── requirements.txt                  # Dependencies
```

## Future Enhancements

- [ ] Chat history storage in database
- [ ] Personalized recommendations based on health data
- [ ] Voice input for accessibility
- [ ] Multi-language support
- [ ] Doctor review of AI responses
- [ ] Integration with health tracker data
- [ ] Appointment scheduling from chat

---

**Last Updated**: February 19, 2026
