# Devotional Chatbot Setup Guide

## 🎯 Overview

This guide will help you set up the new **Devotional Chatbot** for your pilgrim app. This chatbot is completely separate from your existing voice chatbot and specializes in mantras, rituals, and spiritual guidance using the Astrology API.

## 🏗️ Architecture

### Frontend Components
- `devotional-chatbot.tsx` - Main React component with multilingual UI
- Integrated into `pilgrim-layout.tsx` under "Devotional Guide" menu
- Separate from existing `voice-chatbot.tsx`

### Backend Services
- `devotional_service.py` - FastAPI service for Astrology API integration
- `api/devotional-chat/route.ts` - Next.js API route for frontend communication
- Fallback knowledge base for offline functionality

### API Integration
- **Astrology API**: `ByVOIaODH57QRVi6CqswHXGlcpDvj7tZBRoorY`
- **User ID**: `4545`
- Multiple endpoints for mantras, rituals, meditation, festivals

## 🚀 Installation Steps

### 1. Install Dependencies

```bash
# Frontend dependencies (already in your package.json)
npm install

# Backend dependencies
pip install fastapi uvicorn httpx pydantic python-multipart
```

### 2. Environment Setup

Create or update your `.env.local`:

```env
# Astrology API Configuration
ASTROLOGY_API_KEY=ByVOIaODH57QRVi6CqswHXGlcpDvj7tZBRoorY
ASTROLOGY_API_BASE_URL=https://json.astrologyapi.com/v1
USER_ID=4545

# Backend URLs
NEXT_PUBLIC_DEVOTIONAL_API_URL=http://localhost:8001
```

### 3. Start Backend Service

```bash
# Navigate to backend directory
cd backend

# Start devotional service
python devotional_service.py

# Or with uvicorn directly
uvicorn devotional_service:devotional_app --host 0.0.0.0 --port 8001 --reload
```

### 4. Start Frontend

```bash
# In your main directory
npm run dev
```

## 🌍 Multilingual Support

### Supported Languages
- **English** (en) - Primary language
- **Gujarati** (gu) - Native script: ગુજરાતી
- **Hindi** (hi) - Native script: हिंदी  
- **Sanskrit** (sa) - Native script: संस्कृत

### Language Detection
The system automatically detects query language and responds appropriately:
- Query: "Tell me about Om Namah Shivaya"
- Response: English with Sanskrit mantras
- Query: "મંત્ર આપો"
- Response: Gujarati with transliterated Sanskrit

### Text-to-Speech (TTS)
- Browser-native TTS with language-specific voices
- Gujarati: `gu-IN` voice
- English: `en-US` voice
- Hindi: `hi-IN` voice
- Rate and pitch optimized for devotional content

## 🎵 Features

### Core Functionality
1. **Mantra Guidance**
   - Daily mantras
   - Specific purpose mantras (peace, prosperity, wisdom)
   - Pronunciation guides
   - Chanting instructions

2. **Ritual Instructions**
   - Morning puja procedures
   - Evening aarti steps
   - Festival-specific rituals
   - Required items lists

3. **Voice Interaction**
   - Speech-to-text in multiple languages
   - Text-to-speech responses
   - Pause/resume controls
   - Voice command recognition

4. **Quick Actions**
   - Daily Mantras 🕉️
   - Morning Prayers 🌅
   - Meditation Guide 🧘‍♀️
   - Festival Calendar 📅

### UI/UX Features
- **Devotional Theme**: Orange/red gradient design
- **Sacred Iconography**: Om symbols, lotus, heart icons
- **Accessible**: ARIA compliant, keyboard navigation
- **Responsive**: Mobile-first design
- **Offline Fallback**: Local knowledge base when API unavailable

## 🔌 API Integration

### Astrology API Endpoints Used
```python
# Main endpoints
/v1/mantras          # Daily and specific mantras
/v1/rituals          # Ritual procedures
/v1/daily_mantra     # Today's recommended mantra
/v1/birth_chart      # Sometimes contains mantra recommendations
```

### Request Format
```json
{
  "message": "Give me peace mantras",
  "language": "en",
  "userId": "4545",
  "apiKey": "ByVOIaODH57QRVi6CqswHXGlcpDvj7tZBRoorY"
}
```

### Response Format
```json
{
  "response": "🕉️ **Om Shanti Shanti Shanti**...",
  "category": "mantras",
  "language": "en",
  "timestamp": "2025-09-26T...",
  "source": "astrology_api"
}
```

## 🛡️ Error Handling

### Fallback System
1. **Primary**: Astrology API response
2. **Secondary**: Local knowledge base
3. **Tertiary**: Generic helpful message

### Error Types Handled
- API timeout/unavailable
- Invalid API key
- Network connectivity issues
- Malformed API responses
- Language detection failures

## 🔧 Configuration Options

### Customizable Settings
```typescript
// Language preferences
const DEVOTIONAL_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧', voice: 'en-US' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳', voice: 'gu-IN' },
  // Add more languages as needed
];

// TTS Settings
utterance.rate = 0.8;     // Slower for devotional content
utterance.pitch = 1.1;    // Slightly higher for clarity
```

### API Timeout Settings
```python
# Backend service configuration
timeout = 10.0  # API request timeout
max_retries = 3  # Retry attempts
fallback_delay = 1.0  # Delay before fallback
```

## 🧪 Testing

### Frontend Testing
```bash
# Test devotional component
npm run dev
# Navigate to Pilgrim Portal → Devotional Guide
# Test voice input, text input, language switching
```

### Backend Testing
```bash
# Test API endpoints
curl -X POST http://localhost:8001/api/devotional-chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Give me morning mantras",
    "language": "en",
    "userId": "4545",
    "apiKey": "ByVOIaODH57QRVi6CqswHXGlcpDvj7tZBRoorY"
  }'
```

### API Key Testing
```python
# Test Astrology API directly
import httpx
import base64

api_key = "ByVOIaODH57QRVi6CqswHXGlcpDvj7tZBRoorY"
auth = base64.b64encode(f"{api_key}:{api_key}".encode()).decode()

async with httpx.AsyncClient() as client:
    response = await client.post(
        "https://json.astrologyapi.com/v1/mantras",
        headers={"Authorization": f"Basic {auth}"},
        json={"query": "daily mantras"}
    )
    print(response.json())
```

## 🚀 Deployment

### Production Checklist
- [ ] Environment variables configured
- [ ] Backend service running on port 8001
- [ ] Frontend build includes devotional components
- [ ] CORS configured for production domains
- [ ] API rate limiting implemented
- [ ] Error logging configured
- [ ] Health check endpoints working

### Docker Setup (Optional)
```dockerfile
# Backend Dockerfile
FROM python:3.9-slim
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY devotional_service.py .
EXPOSE 8001
CMD ["python", "devotional_service.py"]
```

## 🔍 Troubleshooting

### Common Issues
1. **API Key Invalid**: Verify key format and permissions
2. **Language Not Loading**: Check browser TTS support
3. **Backend Not Responding**: Ensure port 8001 is available
4. **Component Not Showing**: Verify import paths

### Debug Commands
```bash
# Check backend health
curl http://localhost:8001/api/devotional/health

# Check frontend API connection
curl http://localhost:9002/api/devotional-chat

# Test TTS availability
navigator.speechSynthesis.getVoices()
```

## 📈 Performance Optimization

### Recommendations
1. **API Caching**: Cache common mantra responses
2. **Lazy Loading**: Components load only when accessed
3. **Image Optimization**: Use WebP for devotional imagery
4. **Service Worker**: Offline fallback for spiritual content

This setup ensures your devotional chatbot is completely independent, multilingual, and deeply integrated with spiritual guidance through the Astrology API.