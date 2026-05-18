from pydantic import BaseModel
from typing import Optional, List, Dict, Any

class AdaptRequest(BaseModel):
    text: str
    profile: str # "ADHD", "Dyslexia", "Autism", "General"

class AdaptResponse(BaseModel):
    adapted_content: str

class ChatRequest(BaseModel):
    message: str
    context: str # The study material context
    profile: str
    history: Optional[List[Dict[str, Any]]] = []

class ChatResponse(BaseModel):
    reply: str
