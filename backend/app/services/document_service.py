import os
import tempfile
import fitz  # PyMuPDF
from fastapi import UploadFile
from app.services.gemini_service import extract_content

async def process_upload(file: UploadFile) -> str:
    file_ext = os.path.splitext(file.filename)[1].lower()
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=file_ext) as tmp:
        content = await file.read()
        tmp.write(content)
        tmp_path = tmp.name

    try:
        if file_ext == '.pdf':
            doc = fitz.open(tmp_path)
            extracted_text = ""
            for page in doc:
                extracted_text += page.get_text()
            doc.close()
            
            final_content = await extract_content(text_content=extracted_text)
            return final_content
            
        elif file_ext in ['.png', '.jpg', '.jpeg']:
            final_content = await extract_content(image_path=tmp_path)
            return final_content
            
        elif file_ext in ['.txt', '.md']:
            with open(tmp_path, 'r', encoding='utf-8') as f:
                text = f.read()
            final_content = await extract_content(text_content=text)
            return final_content
            
        else:
            raise ValueError("Unsupported file type")
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
