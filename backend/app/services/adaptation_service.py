from app.services.gemini_service import get_client
from app.prompts.adhd_prompt import ADHD_PROMPT
from app.prompts.dyslexia_prompt import DYSLEXIA_PROMPT
from app.prompts.autism_prompt import AUTISM_PROMPT

async def adapt_content(text: str, profile: str) -> str:
    client = get_client()
    
    prompt_template = ""
    if profile.upper() == "ADHD":
        prompt_template = ADHD_PROMPT
    elif profile.upper() == "DYSLEXIA":
        prompt_template = DYSLEXIA_PROMPT
    elif profile.upper() == "AUTISM":
        prompt_template = AUTISM_PROMPT
    else:
        # General Accessible Mode
        prompt_template = "Summarize and structure the following content clearly in Markdown, focusing on readability.\n\n{content}"

    prompt = prompt_template.format(content=text)
    
    response = client.models.generate_content(
        model="gemini-2.5-pro",
        contents=[prompt]
    )
    return response.text
