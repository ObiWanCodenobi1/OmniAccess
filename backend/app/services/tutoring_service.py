from app.services.gemini_service import get_client
from app.prompts.tutor_prompt import TUTOR_PROMPT
from typing import List, Dict, Any

async def handle_chat(message: str, context: str, profile: str, history: List[Dict[str, Any]]) -> str:
    client = get_client()
    
    history_str = ""
    for turn in history:
        role = turn.get("role", "User")
        text = turn.get("content", "")
        history_str += f"{role}: {text}\n"
        
    prompt = TUTOR_PROMPT.format(
        profile=profile,
        context=context,
        history=history_str,
        message=message
    )
    
    response = client.models.generate_content(
        model="gemini-2.5-pro",
        contents=[prompt]
    )
    
    return response.text
