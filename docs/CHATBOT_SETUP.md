# Divine Assistant Chatbot Setup Guide

## Overview
The Divine Assistant is a multilingual voice-enabled AI chatbot designed specifically for pilgrims visiting the temple. It provides intelligent assistance in English, Hindi, Gujarati, and Tamil with both voice input and output capabilities.

## Features
- **Voice Interaction**: Speech-to-text and text-to-speech capabilities
- **Multilingual Support**: English, Hindi, Gujarati, Tamil
- **Temple Knowledge**: Specialized knowledge about temple services, timings, and procedures
- **Accessibility**: Keyboard navigation and ARIA support
- **Real-time Translation**: Auto-translation between languages

## Prerequisites

### Google Cloud Setup
1. Create a Google Cloud Project
2. Enable the following APIs:
   - Speech-to-Text API
   - Text-to-Speech API  
   - Translation API
3. Create a service account and download the JSON key file
4. Set environment variable: `GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json`

### OpenAI Setup
1. Create an OpenAI account
2. Generate an API key
3. Set environment variable: `OPENAI_API_KEY=your_api_key`

## Environment Configuration

Create a `.env.local` file in the root directory:

```bash
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here

# Google Cloud Configuration
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
GOOGLE_CLOUD_PROJECT_ID=your-project-id

# Application Configuration
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000

# Optional: Redis for caching (production)
REDIS_URL=redis://localhost:6379
```

## Backend Setup

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Start the FastAPI Server
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The backend will be available at `http://localhost:8000`

### 3. Test the API
Visit `http://localhost:8000/docs` to see the interactive API documentation.

## Frontend Integration

The chatbot is already integrated into the pilgrim dashboard. Access it via:
1. Navigate to the pilgrim dashboard
2. Click on "Divine Assistant" in the sidebar
3. Choose your preferred language
4. Start voice or text conversation

## Usage Instructions

### For Pilgrims
1. **Language Selection**: Choose your preferred language from the dropdown
2. **Voice Input**: Click the microphone button and speak your question
3. **Text Input**: Type your question in the text box
4. **Voice Output**: Responses are automatically spoken in your selected language
5. **Common Questions**:
   - "What are the darshan timings?"
   - "How do I book tickets?"
   - "Where can I find parking?"
   - "Temple festival dates?"

### Sample Queries
- **English**: "What are today's darshan timings?"
- **Hindi**: "आज दर्शन का समय क्या है?"
- **Gujarati**: "આજે દર્શનનો સમય શું છે?"
- **Tamil**: "இன்று தரிசன நேரம் என்ன?"

## Customization

### Adding New Languages
1. Update the language options in `voice-chatbot.tsx`
2. Add language codes to the backend translation service
3. Test voice recognition for the new language

### Expanding Knowledge Base
Edit the `temple_knowledge` in `backend/main.py` to add:
- New temple information
- Festival dates
- Special events
- Service updates

### Voice Settings
Customize voice parameters in the backend:
```python
voice_config = texttospeech.VoiceSelectionParams(
    language_code=language_code,
    name=voice_name,  # Specific voice model
    ssml_gender=texttospeech.SsmlVoiceGender.NEUTRAL
)
```

## Troubleshooting

### Common Issues

1. **Speech Recognition Not Working**
   - Check microphone permissions
   - Ensure HTTPS in production
   - Verify browser compatibility

2. **Translation Errors**
   - Verify Google Cloud API credentials
   - Check translation API quotas
   - Ensure proper language codes

3. **Voice Synthesis Issues**
   - Check Text-to-Speech API limits
   - Verify audio codec support
   - Test with different voice models

### Debug Mode
Enable debug logging by setting:
```bash
DEBUG=true
```

### Browser Compatibility
- Chrome: Full support
- Firefox: Full support
- Safari: Limited voice recognition
- Edge: Full support

## Production Deployment

### Docker Setup
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Environment Variables for Production
```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_BACKEND_URL=https://api.your-domain.com
```

### Security Considerations
1. Use environment variables for all API keys
2. Enable CORS only for your domain
3. Implement rate limiting for API endpoints
4. Use HTTPS in production

## API Documentation

### Endpoints

#### POST /chat
Process chat messages with AI assistance
```json
{
  "message": "What are darshan timings?",
  "language": "en",
  "user_context": {}
}
```

#### POST /translate
Translate text between languages
```json
{
  "text": "Hello",
  "target_language": "hi"
}
```

#### POST /synthesize-speech
Convert text to speech
```json
{
  "text": "Welcome to the temple",
  "language": "en"
}
```

## Monitoring and Analytics

### Logging
- All conversations are logged for improvement
- User interactions tracked (anonymously)
- Performance metrics collected

### Metrics to Monitor
- Response time
- Translation accuracy
- Voice recognition success rate
- User satisfaction scores

## Support

For technical support or feature requests:
1. Check the troubleshooting section
2. Review API documentation
3. Submit issues via the project repository

## Version History

- **v1.0.0**: Initial release with multilingual voice support
- **v1.1.0**: Enhanced temple knowledge base
- **v1.2.0**: Improved accessibility features

---

*Divine Assistant - Bridging language barriers for spiritual connections*