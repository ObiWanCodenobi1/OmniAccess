from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from typing import Optional
from app.models.schemas import AdaptRequest, AdaptResponse, ChatRequest, ChatResponse
from app.services.document_service import process_upload
from app.services.adaptation_service import adapt_content
from app.services.tutoring_service import handle_chat

router = APIRouter()

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """Uploads a document (PDF/Image) and extracts text/markdown via Gemini."""
    try:
        content = await process_upload(file)
        return {"filename": file.filename, "extracted_content": content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/adapt", response_model=AdaptResponse)
async def adapt_text(request: AdaptRequest):
    """Adapts the given text to the chosen accessibility profile."""
    try:
        adapted_content = await adapt_content(request.text, request.profile)
        return AdaptResponse(adapted_content=adapted_content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Interactive tutoring chat endpoint."""
    try:
        reply = await handle_chat(request.message, request.context, request.profile, request.history)
        return ChatResponse(reply=reply)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
