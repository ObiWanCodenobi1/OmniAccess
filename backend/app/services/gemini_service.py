import os
from google import genai

def get_client():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set.")
    return genai.Client(api_key=api_key)

async def extract_content(text_content: str = "", image_path: str = None) -> str:
    client = get_client()
    prompt = "Extract and structure this content in markdown, explaining any visuals."
    
    contents = []
    contents.append(prompt)
    if text_content:
        contents.append(text_content)
    
    if image_path:
        try:
            from PIL import Image
            img = Image.open(image_path)
            contents.append(img)
        except Exception as e:
            print(f"Error loading image {image_path}: {e}")
            
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=contents
    )
    return response.text
