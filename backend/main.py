from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
import google.generativeai as genai
import os
from dotenv import load_dotenv
import base64
import re
from gtts import gTTS
import tempfile
import shutil
from typing import Optional
from faster_whisper import WhisperModel
from fuzzywuzzy import fuzz
import numpy as np
import scipy.io.wavfile as wav

app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load environment variables
load_dotenv()

# Gemini API Setup
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in environment variables")

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("models/gemini-3-flash-preview")

# Whisper model for Tamil ASR
whisper_model = WhisperModel("medium", device="cpu", compute_type="float32")

def clean_text(text):
    return re.sub(r'[^\u0B80-\u0BFF\s]', '', text).strip().lower()

@app.post("/api/generate-story")
async def generate_story(title: str = Form(...), genre: str = Form(...), length: str = Form(...), characters: int = Form(...), extra: Optional[str] = Form("")):
    prompt = f"""
நீ ஒரு தமிழ் கதை எழுத்தாளர்.
தலைப்பு: {title}
வகை: {genre}
நீளம்: {length}
பாத்திரங்கள்: {characters} பேர்
கூடுதல் விவரம்: {extra if extra else 'விசேஷமான தகவல் இல்லை'}

கோரிக்கை:
இந்த வகையில், குறிப்பிடப்பட்ட தலைப்பில், குறிப்பிடப்பட்ட நீளத்தில் ஒரு அழகான, சுவாரசியமான, தமிழில் கதை எழுதவும்.
அது:
- தமிழில் தெளிவாக இருக்க வேண்டும்.
- பாவனையுடன், வாசகர் ஈர்க்கும் விதமாக இருக்க வேண்டும்.
- சரியான ஆரம்பம், நடு மற்றும் முடிவோடு இருக்க வேண்டும்.

தயவுசெய்து கதையை இப்போது துவங்கு:
"""
    try:
        response = model.generate_content(prompt)
        return {"story": response.text.strip()}
    except Exception as e:
        print(f"ERROR in generate_story: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/process-story")
async def process_story(mode: str = Form(...), story: str = Form(...), focus: Optional[str] = Form(""), length: str = Form(...)):
    if mode == "சுருக்கம்":
        prompt = f"""
நீ ஒரு தமிழ் கதை சுருக்க நிபுணர்.
கதை:
{story}

முக்கிய அம்சங்கள்:
{focus if focus else 'சாதாரண சுருக்கம் போதும்'}

சுருக்கத்தின் நீளம்: {length}

தயவுசெய்து தமிழில் தெளிவாக, வாசகருக்குப் புரியக்கூடியவாறு {length} சுருக்கத்தை எழுதுங்கள்.
"""
    else:  # விரிவாக்கம்
        prompt = f"""
நீ ஒரு தமிழ் கதை எழுத்தாளர்.
கதை:
{story}

முக்கிய அம்சங்களை விரிவாக விவரிக்கவும்:
{focus if focus else 'பொதுவாக விரிவாக்கம் செய்'}

விரிவாக்க நீளம்: {length}

தயவுசெய்து இந்த கதையை மேலும் விரிவாகவும், வாசகரை ஈர்க்கும் வகையிலும், {length} அளவில் எழுதுங்கள்.
"""
    try:
        response = model.generate_content(prompt)
        return {"result": response.text.strip()}
    except Exception as e:
        print(f"ERROR in process_story: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-poem")
async def generate_poem(title: str = Form(...), tone: str = Form(...), length: int = Form(...), extra: Optional[str] = Form("")):
    prompt = f"""
நீ ஒரு தமிழ்கவிஞர்.
தலைப்பு: {title}
உணர்வு/தோன்: {tone}
நீளம்: சுமார் {length} அடிகள்
குறிப்பு: {extra if extra else 'முன்னிலை விபரம் இல்லை'}

முக்கியக் கோரிக்கை:
இந்த தலைப்பில் குறித்த உணர்வோடு, ஒரு அழகான, இயற்கையான, பாசத்துடன் கூடிய தமிழ்க்கவிதையை உருவாக்கு.
அது:
- தமிழ் இலக்கிய அமைப்பில் இருக்க வேண்டும்.
- எளிமையாகவும், தெளிவாகவும் இருக்க வேண்டும்.
- பாவனையுடன் இருக்க வேண்டும்.

கவிதையை தொடங்கு:
"""
    try:
        response = model.generate_content(prompt)
        return {"poem": response.text.strip()}
    except Exception as e:
        print(f"ERROR in generate_poem: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-news")
async def generate_news(content: str = Form(...), mode: str = Form(...)):
    prompt = f"""
நீ ஒரு தமிழ் செய்தி ஆசிரியர்.
{mode} அடிப்படையில், கீழ்க்கண்ட உள்ளடக்கத்தை 4 வரி செய்தியாக மாற்றவும்.

உள்ளடக்கம்:
{content}

செய்தி:
- தெளிவாகவும், உண்மையை பிரதிபலிக்கவும் இருக்க வேண்டும்.
- முழுமையான தகவலை 4 வரிகளில் அளிக்க வேண்டும்.
- செய்தி முகப்புப் பகுதி போல இருக்க வேண்டும்.
- தமிழில் இயற்கையான பத்திரிகை மொழியில் எழுத வேண்டும்.
"""
    try:
        response = model.generate_content(prompt)
        news_text = response.text.strip()
        
        # Also generate audio
        temp_dir = tempfile.mkdtemp()
        audio_path = os.path.join(temp_dir, "news.mp3")
        tts = gTTS(text=news_text, lang='ta')
        tts.save(audio_path)
        
        with open(audio_path, "rb") as f:
            audio_base64 = base64.b64encode(f.read()).decode()
            
        shutil.rmtree(temp_dir)
        return {"news": news_text, "audio": audio_base64}
    except Exception as e:
        print(f"ERROR in generate_news: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/convert-text")
async def convert_text(input_text: str = Form(...), target_dialect: str = Form(...)):
    prompt = f"""
நீ ஒரு தமிழ் மொழி நிபுணர்.
மூல உரை:
{input_text}

இலக்கு நடை: {target_dialect}

கோரிக்கை:
மேலே கொடுக்கப்பட்டுள்ள தமிழ் உரையை {target_dialect} நடையில் மாற்றவும்.
- உரையின் கருப்பொருள் மாறக்கூடாது.
- அந்த வட்டாரத்திற்கே உரிய தனித்துவமான சொற்களைப் பயன்படுத்தவும்.
- இயற்கையான பேச்சு வழக்கில் இருக்க வேண்டும்.
"""
    try:
        response = model.generate_content(prompt)
        return {"result": response.text.strip()}
    except Exception as e:
        print(f"ERROR in convert_text: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/check-pronunciation")
async def check_pronunciation(practice_text: str = Form(...), audio: UploadFile = File(...)):
    try:
        temp_dir = tempfile.mkdtemp()
        audio_path = os.path.join(temp_dir, "input.wav")
        with open(audio_path, "wb") as buffer:
            shutil.copyfileobj(audio.file, buffer)

        segments, _ = whisper_model.transcribe(audio_path, language="ta")
        transcribed_text = " ".join([segment.text.strip() for segment in segments])
        
        cleaned_practice_text = clean_text(practice_text)
        cleaned_transcribed_text = clean_text(transcribed_text)
        
        similarity_ratio = fuzz.ratio(cleaned_practice_text, cleaned_transcribed_text)
        
        audio_base64 = ""
        if similarity_ratio <= 75:
            audio_out_path = os.path.join(temp_dir, "pronunciation.mp3")
            tts = gTTS(text=practice_text, lang='ta')
            tts.save(audio_out_path)
            with open(audio_out_path, "rb") as f:
                audio_base64 = base64.b64encode(f.read()).decode()

        shutil.rmtree(temp_dir)
        return {
            "transcribed_text": transcribed_text,
            "similarity_ratio": similarity_ratio,
            "practice_text": practice_text,
            "audio": audio_base64
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/audio-to-text")
async def audio_to_text(audio: UploadFile = File(...)):
    try:
        temp_dir = tempfile.mkdtemp()
        audio_path = os.path.join(temp_dir, "input.wav")
        with open(audio_path, "wb") as buffer:
            shutil.copyfileobj(audio.file, buffer)

        segments, _ = whisper_model.transcribe(audio_path, language="ta")
        transcribed_text = " ".join([segment.text.strip() for segment in segments])
        
        shutil.rmtree(temp_dir)
        return {"text": transcribed_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
