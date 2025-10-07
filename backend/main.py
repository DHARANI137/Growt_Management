# FastAPI Multilingual Chatbot Backend
# This service handles advanced NLP, translation, and temple-specific knowledge

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
from openai import OpenAI
import asyncio
import logging
from datetime import datetime
import json
import os
from google.cloud import translate_v2 as translate
from google.cloud import texttospeech

# Initialize FastAPI app
app = FastAPI(
    title="DivineFlow Multilingual Chatbot API",
    description="AI-powered multilingual assistant for temple pilgrims",
    version="1.0.0"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:9002", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class ChatRequest(BaseModel):
    message: str
    language: str = "en-US"
    temple: str = "somnath"
    user_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    language: str
    confidence: float
    audio_url: Optional[str] = None
    suggestions: List[str] = []

class LanguageDetectionRequest(BaseModel):
    text: str

class LanguageDetectionResponse(BaseModel):
    detected_language: str
    confidence: float

# Temple Knowledge Base
TEMPLE_KNOWLEDGE = {
    "somnath": {
        "name": "Somnath Temple",
        "location": "Gujarat, India",
        "timings": {
            "morning": "5:00 AM - 12:00 PM",
            "evening": "4:00 PM - 9:00 PM",
            "aarti": ["6:00 AM", "12:00 PM", "7:00 PM"]
        },
        "rituals": [
            "Mangala Aarti at 6:00 AM",
            "Bhog Aarti at 12:00 PM", 
            "Sandhya Aarti at 7:00 PM",
            "Shayan Aarti at 9:00 PM"
        ],
        "facilities": [
            "Wheelchair accessibility",
            "Free drinking water",
            "Restrooms",
            "Prasad counter",
            "Parking facility",
            "Free WiFi",
            "Cloak room"
        ],
        "history": "The Somnath temple is one of the twelve sacred Jyotirlinga shrines of Lord Shiva, rebuilt several times throughout history.",
        "special_events": [
            "Mahashivratri",
            "Kartik Purnima",
            "Shravan Month celebrations"
        ]
    },
    "dwarka": {
        "name": "Dwarkadhish Temple",
        "location": "Dwarka, Gujarat",
        "timings": {
            "morning": "6:00 AM - 12:30 PM",
            "evening": "5:00 PM - 9:30 PM"
        },
        "rituals": [
            "Mangala Aarti at 6:30 AM",
            "Rajbhog Aarti at 11:30 AM",
            "Sandhya Aarti at 6:30 PM"
        ],
        "history": "Ancient temple dedicated to Lord Krishna, believed to be built over Krishna's residential palace."
    }
}

# Language mapping for translation
LANGUAGE_MAPPING = {
    "en-US": "en",
    "hi-IN": "hi", 
    "gu-IN": "gu",
    "ta-IN": "ta",
    "te-IN": "te",
    "mr-IN": "mr",
    "bn-IN": "bn"
}

# Initialize Google Cloud clients (requires credentials)
try:
    translate_client = translate.Client()
    tts_client = texttospeech.TextToSpeechClient()
except Exception as e:
    print(f"Google Cloud services not initialized: {e}")
    translate_client = None
    tts_client = None

class ChatbotService:
    def __init__(self):
        # Initialize OpenAI (replace with your API key)
        api_key = os.getenv("OPENAI_API_KEY")
        self.openai_client = OpenAI(api_key=api_key) if api_key else None
        
    async def get_ai_response(self, message: str, temple: str, language: str) -> Dict:
        """Get AI-powered response using temple knowledge base"""
        
        temple_info = TEMPLE_KNOWLEDGE.get(temple, TEMPLE_KNOWLEDGE["somnath"])
        
        # Create context-aware prompt
        context = f"""
        You are a helpful temple assistant for {temple_info['name']}. 
        Respond to pilgrim questions about:
        - Temple timings: {temple_info['timings']}
        - Daily rituals: {temple_info['rituals']}
        - Facilities: {temple_info['facilities']}
        - History: {temple_info['history']}
        
        Keep responses concise, helpful, and respectful. 
        Always include relevant timings or practical information.
        Respond in a warm, welcoming tone suitable for pilgrims of all ages.
        """
        
        try:
            # Use OpenAI GPT for intelligent responses
            if self.openai_client:
                response = self.openai_client.chat.completions.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {"role": "system", "content": context},
                        {"role": "user", "content": message}
                    ],
                    max_tokens=200,
                    temperature=0.7
                )
                ai_response = response.choices[0].message.content
            else:
                ai_response = self.get_template_response(message, temple_info)
                
        except Exception as e:
            logging.error(f"AI response error: {e}")
            ai_response = self.get_template_response(message, temple_info)
        
        # Generate suggestions based on common queries
        suggestions = self.get_suggestions(message, temple)
        
        return {
            "response": ai_response,
            "confidence": 0.9,
            "suggestions": suggestions
        }
    
    def get_template_response(self, message: str, temple_info: Dict) -> str:
        """Fallback template responses"""
        message_lower = message.lower()
        
        if any(word in message_lower for word in ["timing", "time", "open", "close"]):
            morning = temple_info['timings']['morning']
            evening = temple_info['timings']['evening']
            return f"🕘 Temple timings: Morning {morning}, Evening {evening}. Aarti times: {', '.join(temple_info['timings'].get('aarti', []))}"
        
        elif any(word in message_lower for word in ["ritual", "aarti", "puja", "prayer"]):
            rituals = "\n".join([f"• {ritual}" for ritual in temple_info['rituals']])
            return f"🙏 Daily rituals at {temple_info['name']}:\n{rituals}"
        
        elif any(word in message_lower for word in ["facility", "amenity", "service"]):
            facilities = "\n".join([f"• {facility}" for facility in temple_info['facilities']])
            return f"🏛️ Available facilities:\n{facilities}"
        
        elif any(word in message_lower for word in ["history", "story", "significance"]):
            return f"📜 {temple_info['history']}"
        
        else:
            return f"🙏 Welcome to {temple_info['name']}! I can help you with temple timings, rituals, facilities, and history. What would you like to know?"
    
    def get_suggestions(self, message: str, temple: str) -> List[str]:
        """Generate contextual suggestions"""
        base_suggestions = [
            "Temple timings today",
            "Daily ritual schedule", 
            "Available facilities",
            "Temple history"
        ]
        
        # Add temple-specific suggestions
        temple_info = TEMPLE_KNOWLEDGE.get(temple, {})
        if "special_events" in temple_info:
            base_suggestions.append("Upcoming festivals")
        
        return base_suggestions[:3]  # Return top 3 suggestions
    
    async def translate_text(self, text: str, target_language: str) -> str:
        """Translate text to target language"""
        if not translate_client:
            return text  # Return original if translation not available
        
        try:
            target_lang = LANGUAGE_MAPPING.get(target_language, "en")
            if target_lang == "en":
                return text
            
            result = translate_client.translate(text, target_language=target_lang)
            return result['translatedText']
        except Exception as e:
            logging.error(f"Translation error: {e}")
            return text
    
    async def generate_speech(self, text: str, language: str) -> Optional[str]:
        """Generate speech audio for text"""
        if not tts_client:
            return None
        
        try:
            synthesis_input = texttospeech.SynthesisInput(text=text)
            
            # Configure voice based on language
            voice_name_map = {
                "hi-IN": "hi-IN-Wavenet-A",
                "gu-IN": "gu-IN-Standard-A", 
                "ta-IN": "ta-IN-Wavenet-A",
                "te-IN": "te-IN-Standard-A"
            }
            
            voice = texttospeech.VoiceSelectionParams(
                language_code=language,
                name=voice_name_map.get(language, "en-US-Wavenet-D"),
                ssml_gender=texttospeech.SsmlVoiceGender.FEMALE
            )
            
            audio_config = texttospeech.AudioConfig(
                audio_encoding=texttospeech.AudioEncoding.MP3,
                speaking_rate=0.9,
                pitch=0.0
            )
            
            response = tts_client.synthesize_speech(
                input=synthesis_input,
                voice=voice,
                audio_config=audio_config
            )
            
            # Save audio file (in production, use cloud storage)
            audio_filename = f"audio_{datetime.now().timestamp()}.mp3"
            audio_path = f"static/audio/{audio_filename}"
            
            os.makedirs("static/audio", exist_ok=True)
            with open(audio_path, "wb") as out:
                out.write(response.audio_content)
            
            return f"/audio/{audio_filename}"
        
        except Exception as e:
            logging.error(f"Speech generation error: {e}")
            return None

# Initialize chatbot service
chatbot_service = ChatbotService()

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """Main chat endpoint"""
    try:
        # Get AI response
        ai_result = await chatbot_service.get_ai_response(
            request.message, 
            request.temple, 
            request.language
        )
        
        response_text = ai_result["response"]
        
        # Translate if needed
        if request.language != "en-US":
            response_text = await chatbot_service.translate_text(
                response_text, 
                request.language
            )
        
        # Generate speech audio
        audio_url = await chatbot_service.generate_speech(
            response_text, 
            request.language
        )
        
        return ChatResponse(
            response=response_text,
            language=request.language,
            confidence=ai_result["confidence"],
            audio_url=audio_url,
            suggestions=ai_result["suggestions"]
        )
        
    except Exception as e:
        logging.error(f"Chat endpoint error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.post("/api/detect-language", response_model=LanguageDetectionResponse)
async def detect_language(request: LanguageDetectionRequest):
    """Detect language of input text"""
    try:
        if translate_client:
            result = translate_client.detect_language(request.text)
            detected_lang = result['language']
            confidence = result['confidence']
            
            # Map back to our language codes
            for lang_code, google_code in LANGUAGE_MAPPING.items():
                if google_code == detected_lang:
                    detected_lang = lang_code
                    break
        else:
            # Simple fallback detection
            detected_lang = "en-US"
            confidence = 0.5
        
        return LanguageDetectionResponse(
            detected_language=detected_lang,
            confidence=confidence
        )
    
    except Exception as e:
        logging.error(f"Language detection error: {e}")
        raise HTTPException(status_code=500, detail="Language detection failed")

@app.get("/api/temples")
async def get_temples():
    """Get list of supported temples"""
    return {
        "temples": [
            {
                "id": temple_id,
                "name": info["name"],
                "location": info["location"]
            }
            for temple_id, info in TEMPLE_KNOWLEDGE.items()
        ]
    }

@app.get("/api/temple/{temple_id}")
async def get_temple_info(temple_id: str):
    """Get detailed information about a specific temple"""
    if temple_id not in TEMPLE_KNOWLEDGE:
        raise HTTPException(status_code=404, detail="Temple not found")
    
    return TEMPLE_KNOWLEDGE[temple_id]

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "services": {
            "translation": translate_client is not None,
            "speech": tts_client is not None,
            "openai": chatbot_service.openai_client is not None
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")