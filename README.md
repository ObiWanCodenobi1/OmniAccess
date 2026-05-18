# OmniAccess Agent

An AI-powered multimodal study companion designed for neurodivergent and special-needs students. It transforms inaccessible learning materials (PDFs, handwritten notes, lecture images) into adaptive, cognitively-accessible study workflows using the Google Gemini API.

## Architecture

![Architecture Flow Placeholder](https://via.placeholder.com/800x400.png?text=Architecture+Diagram)

The system is built on a clean, modular architecture:
- **Frontend**: React (Vite) with a highly accessible Vanilla CSS design system.
- **Backend**: Python FastAPI.
- **AI Core**: Gemini API via `google-genai` SDK.
  - **Gemini Flash**: Rapid multimodal extraction, OCR, and chart understanding.
  - **Gemini Pro**: Adaptive reasoning, profile-based restructuring, and tutoring.
- **Data/Document Processing**: PyMuPDF, Pillow.

### Gemini Workflow
1. **Intake**: A document (PDF/Image/Text) is uploaded. `gemini-2.5-flash` extracts the multimodal content into a structured markdown format, cleaning up OCR artifacts and describing images/charts.
2. **Adaptation**: Based on the user's selected accessibility profile (ADHD, Dyslexia, Autism, General), `gemini-2.5-pro` restructures the content. For example, applying chunking for ADHD or literal, step-by-step logic for Autism.
3. **Tutoring**: An interactive chat interface powered by `gemini-2.5-pro` acts as a focus-guard study agent, asking one question at a time and simplifying explanations when the user struggles.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Python (v3.11+)
- Docker & Docker Compose (Optional, for containerized deployment)
- A Google Gemini API Key

### Environment Variables
Create a `.env` file in the root directory and add your Gemini API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### Running Locally (Without Docker)

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173`.

### Running with Docker
```bash
docker-compose up --build
```
Navigate to `http://localhost:5173`.

## Screenshots
![Dashboard Placeholder](https://via.placeholder.com/800x400.png?text=Dashboard+Screenshot)

## Accessibility Philosophy
The UI is strictly designed to avoid cognitive overload:
- No gamification or excessive motion.
- High-contrast, calm, and distinct color themes for different neurotypes.
- Fully keyboard-navigable and semantically structured.

## Future Improvements
- **Speech Integration**: Add gTTS / browser TTS support to read materials aloud automatically.
- **Persistent Memory**: Integrate vector databases (e.g., ChromaDB) for long-term learning context tracking across sessions.
- **Advanced Gamification**: Add positive-reinforcement micro-interactions that do not distract.
