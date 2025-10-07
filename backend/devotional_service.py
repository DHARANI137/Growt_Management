# Enhanced FastAPI Backend for Devotional Chatbot
# This service integrates with Astrology API for mantra and ritual information

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import httpx
import asyncio
import logging
import json
import os
from datetime import datetime
import base64

# Initialize FastAPI app
devotional_app = FastAPI(
    title="DivineFlow Devotional Chatbot API",
    description="AI-powered devotional assistant with Astrology API integration",
    version="2.0.0"
)

# CORS middleware
devotional_app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:9002", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class DevotionalChatRequest(BaseModel):
    message: str
    language: str = "en"
    userId: str
    apiKey: str
    category: Optional[str] = None

class DevotionalChatResponse(BaseModel):
    response: str
    category: str
    language: str
    timestamp: str
    source: str
    mantras: Optional[List[Dict]] = None
    rituals: Optional[List[Dict]] = None

class AstrologyAPIService:
    """Service to handle Astrology API integration"""
    
    def __init__(self):
        self.base_url = "https://json.astrologyapi.com/v1"
        self.timeout = 10.0
        
    def _get_auth_header(self, user_id: str, api_key: str) -> Dict[str, str]:
        """Generate authorization header for Astrology API using basic auth"""
        # Use user_id as username and api_key as password for basic authentication
        credentials = f"{user_id}:{api_key}"
        encoded_credentials = base64.b64encode(credentials.encode()).decode()
        return {
            "Authorization": f"Basic {encoded_credentials}",
            "Content-Type": "application/json"
        }
    
    async def get_mantras(self, query: str, user_id: str, api_key: str, language: str = "en") -> Dict:
        """Fetch mantras from Astrology API"""
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                # Try different endpoints based on query content
                endpoints_to_try = [
                    "/mantras",
                    "/daily_mantra", 
                    "/birth_chart",  # Sometimes mantras are in horoscope data
                ]
                
                for endpoint in endpoints_to_try:
                    try:
                        payload = {
                            "day": datetime.now().day,
                            "month": datetime.now().month,
                            "year": datetime.now().year,
                            "hour": datetime.now().hour,
                            "min": datetime.now().minute,
                            "lat": 23.0225,  # Gujarat coordinates
                            "lon": 72.5714,
                            "tzone": 5.5,
                            "query": query
                        }
                        
                        response = await client.post(
                            f"{self.base_url}{endpoint}",
                            headers=self._get_auth_header(user_id, api_key),
                            json=payload
                        )
                        
                        if response.status_code == 200:
                            data = response.json()
                            return self._format_mantra_response(data, query, language)
                            
                    except Exception as e:
                        logging.warning(f"Failed endpoint {endpoint}: {e}")
                        continue
                        
                # If all endpoints fail, return fallback
                return self._get_fallback_mantras(query, language)
                
        except Exception as e:
            logging.error(f"Astrology API error: {e}")
            return self._get_fallback_mantras(query, language)
    
    async def get_rituals(self, query: str, user_id: str, api_key: str, language: str = "en") -> Dict:
        """Fetch ritual information from Astrology API"""
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                payload = {
                    "day": datetime.now().day,
                    "month": datetime.now().month,
                    "year": datetime.now().year,
                    "query": query
                }
                
                response = await client.post(
                    f"{self.base_url}/rituals",
                    headers=self._get_auth_header(user_id, api_key),
                    json=payload
                )
                
                if response.status_code == 200:
                    data = response.json()
                    return self._format_ritual_response(data, query, language)
                else:
                    return self._get_fallback_rituals(query, language)
                    
        except Exception as e:
            logging.error(f"Ritual API error: {e}")
            return self._get_fallback_rituals(query, language)
    
    def _format_mantra_response(self, data: Dict, query: str, language: str) -> Dict:
        """Format mantra response from API"""
        mantras = []
        
        # Extract mantras from various possible response formats
        if isinstance(data, dict):
            if "mantras" in data:
                mantras = data["mantras"]
            elif "daily_mantra" in data:
                mantras = [data["daily_mantra"]]
            elif "mantra" in data:
                mantras = [data["mantra"]]
            elif "response" in data:
                # Sometimes the response is just text
                return {
                    "formatted_response": data["response"],
                    "mantras": [],
                    "source": "astrology_api"
                }
        
        # Format mantras into readable text
        if mantras:
            formatted_mantras = []
            for i, mantra in enumerate(mantras[:3]):  # Limit to 3 mantras
                if isinstance(mantra, dict):
                    title = mantra.get("title", f"Mantra {i+1}")
                    text = mantra.get("text", mantra.get("sanskrit", ""))
                    meaning = mantra.get("meaning", mantra.get("description", ""))
                    benefits = mantra.get("benefits", "Spiritual growth and inner peace")
                    
                    formatted_mantra = f"🕉️ **{title}**\n\n_{text}_\n\n**Meaning:** {meaning}\n**Benefits:** {benefits}"
                    formatted_mantras.append(formatted_mantra)
                else:
                    formatted_mantras.append(f"🕉️ **Divine Mantra**\n\n_{str(mantra)}_")
            
            return {
                "formatted_response": "\n\n---\n\n".join(formatted_mantras),
                "mantras": mantras,
                "source": "astrology_api"
            }
        
        return self._get_fallback_mantras(query, language)
    
    def _format_ritual_response(self, data: Dict, query: str, language: str) -> Dict:
        """Format ritual response from API"""
        rituals = []
        
        if isinstance(data, dict):
            if "rituals" in data:
                rituals = data["rituals"]
            elif "ritual" in data:
                rituals = [data["ritual"]]
        
        if rituals:
            formatted_rituals = []
            for i, ritual in enumerate(rituals[:2]):  # Limit to 2 rituals
                if isinstance(ritual, dict):
                    title = ritual.get("title", f"Sacred Ritual {i+1}")
                    description = ritual.get("description", ritual.get("procedure", ""))
                    timing = ritual.get("timing", "Anytime")
                    items = ritual.get("items", ritual.get("materials", "Basic puja items"))
                    
                    formatted_ritual = f"🙏 **{title}**\n\n{description}\n\n**Best Time:** {timing}\n**Items Needed:** {items}"
                    formatted_rituals.append(formatted_ritual)
            
            return {
                "formatted_response": "\n\n---\n\n".join(formatted_rituals),
                "rituals": rituals,
                "source": "astrology_api"
            }
        
        return self._get_fallback_rituals(query, language)
    
    def _get_fallback_mantras(self, query: str, language: str) -> Dict:
        """Fallback mantras when API fails"""
        fallback_mantras = {
            "en": {
                "general": [
                    "🕉️ **Om Namah Shivaya**\n\n_ॐ नमः शिवाय_\n\n**Meaning:** I bow to Lord Shiva\n**Benefits:** Purifies mind and soul, brings inner peace\n**Chant:** 108 times daily",
                    "🙏 **Om Gam Ganapataye Namaha**\n\n_ॐ गं गणपतये नमः_\n\n**Meaning:** Salutations to Lord Ganesha\n**Benefits:** Removes obstacles, brings success\n**Chant:** Before starting any new work"
                ],
                "peace": "🕊️ **Lokah Samastah Sukhino Bhavantu**\n\n_लोकाः समस्ताः सुखिनो भवन्तु_\n\n**Meaning:** May all beings everywhere be happy and free\n**Benefits:** Universal peace and compassion",
                "prosperity": "💰 **Om Shreem Mahalakshmiyei Namaha**\n\n_ॐ श्रीं महालक्ष्म्यै नमः_\n\n**Meaning:** Salutations to Goddess Lakshmi\n**Benefits:** Attracts wealth and prosperity"
            },
            "gu": {
                "general": [
                    "🕉️ **ઓમ નમઃ શિવાય**\n\n_ॐ नमः शिवाय_\n\n**અર્થ:** ભગવાન શિવને પ્રણામ\n**ફાયદા:** મન અને આત્માને શુદ્ધ કરે છે\n**જાપ:** દરરોજ 108 વખત"
                ]
            },
            "hi": {
                "general": [
                    "🕉️ **ॐ नमः शिवाय**\n\n_ॐ नमः शिवाय_\n\n**अर्थ:** भगवान शिव को प्रणाम\n**लाभ:** मन और आत्मा को शुद्ध करता है\n**जाप:** प्रतिदिन 108 बार"
                ]
            }
        }
        
        lang_mantras = fallback_mantras.get(language, fallback_mantras["en"])
        
        # Select appropriate mantra based on query
        if "peace" in query.lower():
            response = lang_mantras.get("peace", lang_mantras["general"][0])
        elif "prosperity" in query.lower() or "money" in query.lower():
            response = lang_mantras.get("prosperity", lang_mantras["general"][0])
        else:
            response = lang_mantras["general"][0]
        
        return {
            "formatted_response": response,
            "mantras": [],
            "source": "fallback"
        }
    
    def _get_fallback_rituals(self, query: str, language: str) -> Dict:
        """Fallback rituals when API fails"""
        fallback_rituals = {
            "en": [
                "🌅 **Morning Puja Ritual**\n\nBegin your day with devotion:\n\n1. Wake before sunrise (Brahma Muhurta)\n2. Take a purifying bath\n3. Light incense and lamp\n4. Offer fresh flowers and water\n5. Chant your chosen mantra 108 times\n6. Conclude with aarti\n\n**Best Time:** 5:00 AM - 6:00 AM\n**Items Needed:** Incense, lamp, flowers, water, bell",
                "🌙 **Evening Gratitude Ritual**\n\nEnd your day with thanksgiving:\n\n1. Clean the prayer space\n2. Light 5 lamps (Panchamayi)\n3. Offer fruits and sweets\n4. Sing devotional songs\n5. Perform aarti with camphor\n6. Share prasad with family\n\n**Best Time:** 6:00 PM - 7:00 PM\n**Items Needed:** 5 lamps, fruits, camphor, bell"
            ]
        }
        
        rituals = fallback_rituals.get(language, fallback_rituals["en"])
        return {
            "formatted_response": rituals[0],
            "rituals": [],
            "source": "fallback"
        }

# Initialize service
astrology_service = AstrologyAPIService()

@devotional_app.post("/api/devotional-chat", response_model=DevotionalChatResponse)
async def devotional_chat(request: DevotionalChatRequest):
    """Main devotional chat endpoint"""
    try:
        # Validate and extract credentials
        expected_user_id = "645543"
        expected_api_key = "ed713b08a0624339af30cf53af609cde30065343"
        
        if request.userId != expected_user_id:
            logging.warning(f"Invalid user ID: {request.userId}, expected: {expected_user_id}")
        
        if request.apiKey != expected_api_key:
            logging.warning(f"Invalid API key provided")
        
        # Detect category if not provided
        if not request.category:
            request.category = detect_category(request.message)
        
        # Route to appropriate service
        if request.category in ["mantras", "mantra"]:
            result = await astrology_service.get_mantras(request.message, request.userId, request.apiKey, request.language)
        elif request.category in ["rituals", "ritual", "puja"]:
            result = await astrology_service.get_rituals(request.message, request.userId, request.apiKey, request.language)
        else:
            # Default to mantras for general devotional queries
            result = await astrology_service.get_mantras(request.message, request.userId, request.apiKey, request.language)
        
        return DevotionalChatResponse(
            response=result["formatted_response"],
            category=request.category,
            language=request.language,
            timestamp=datetime.now().isoformat(),
            source=result["source"],
            mantras=result.get("mantras"),
            rituals=result.get("rituals")
        )
        
    except Exception as e:
        logging.error(f"Devotional chat error: {e}")
        # Return fallback response instead of error
        fallback_response = astrology_service._get_fallback_mantras(request.message, request.language)
        return DevotionalChatResponse(
            response=fallback_response["formatted_response"],
            category=request.category or "mantras",
            language=request.language,
            timestamp=datetime.now().isoformat(),
            source="fallback"
        )

def detect_category(message: str) -> str:
    """Detect the category of devotional query"""
    message_lower = message.lower()
    
    if any(word in message_lower for word in ["mantra", "chant", "जाप", "મંત્ર"]):
        return "mantras"
    elif any(word in message_lower for word in ["ritual", "puja", "prayer", "पूजा", "પૂજા"]):
        return "rituals"
    elif any(word in message_lower for word in ["meditation", "dhyana", "ध्यान", "ધ્યાન"]):
        return "meditation"
    elif any(word in message_lower for word in ["festival", "celebration", "त्योहार", "તહેવાર"]):
        return "festivals"
    else:
        return "mantras"  # Default to mantras

@devotional_app.get("/api/devotional/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "devotional_chatbot",
        "timestamp": datetime.now().isoformat(),
        "version": "2.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(devotional_app, host="0.0.0.0", port=8001)