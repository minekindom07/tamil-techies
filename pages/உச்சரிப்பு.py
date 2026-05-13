import os
import time
import base64
import streamlit as st
import sounddevice as sd
import numpy as np
import wave
import scipy.io.wavfile as wav
from faster_whisper import WhisperModel
import re
from fuzzywuzzy import fuzz
from gtts import gTTS

# Set page config FIRST - must be first Streamlit command
st.set_page_config(page_title="🗣️ தமிழ் உச்சரிப்பு சரிபார்ப்பு", layout="centered")

# Background video setup with local file
def set_background():
    try:
        # Read the video file and encode it to base64
        video_path = "video/chip.mp4"
        if not os.path.exists(video_path):
            st.error("Background video not found at specified path")
            return
            
        with open(video_path, "rb") as video_file:
            video_data = video_file.read()
        video_base64 = base64.b64encode(video_data).decode("utf-8")
        
        st.markdown(
            f"""
            <style>
            .stApp {{
                background: transparent;
            }}
            #root > div:nth-child(1) > div > div > div > div > section > div {{
                background-color: transparent;
            }}
            video {{
                position: fixed;
                top: 0;
                left: 0;
                min-width: 100%;
                min-height: 100%;
                z-index: -1;
                opacity: 0.8;
            }}
            .content {{
                position: relative;
                z-index: 1;
                background: rgba(0, 0, 0, 0.75);
                padding: 2rem;
                border-radius: 15px;
                margin: 1rem;
                box-shadow: 0 4px 8px rgba(0,0,0,0.3);
            }}
            </style>
            <video autoplay loop muted playsinline>
                <source src="data:video/mp4;base64,{video_base64}" type="video/mp4">
            </video>
            <div class="content">
            """,
            unsafe_allow_html=True
        )
    except Exception as e:
        st.error(f"Error setting background: {str(e)}")

# Call the background function
set_background()

# ✅ Load Whisper model for Tamil ASR
whisper_model = WhisperModel("medium", device="cpu", compute_type="float32")

# 🎙️ Record Tamil audio (shorter duration for words/phrases)
def record_audio(filename="input.wav", duration=10, samplerate=16000):
    st.info("🎤 சொல்லை அல்லது சொற்றொடரை பேசுங்கள்...")
    recording = sd.rec(int(samplerate * duration), samplerate=samplerate, channels=1, dtype=np.int16)
    sd.wait()
    wav.write(filename, samplerate, recording)
    return filename

# Function to generate and play Tamil audio
def speak_tamil(text):
    tts = gTTS(text=text, lang='ta')
    audio_file = "pronunciation.mp3"
    tts.save(audio_file)

    with open(audio_file, "rb") as f:
        audio_bytes = f.read()
        base64_audio = base64.b64encode(audio_bytes).decode()

    audio_html = f"""
    <audio controls autoplay>
        <source src="data:audio/mp3;base64,{base64_audio}" type="audio/mp3">
    </audio>
    """
    st.markdown(audio_html, unsafe_allow_html=True)
    time.sleep(1)
    os.remove(audio_file)

# Function to remove punctuation and symbols (keeping Tamil script)
def clean_text(text):
    return re.sub(r'[^\u0B80-\u0BFF\s]', '', text).strip().lower()

# 🎛️ Streamlit UI
st.title("🗣️ தமிழ் உச்சரிப்பு சரிபார்ப்பு")

practice_text = st.text_input("📝 பயிற்சி செய்ய வேண்டிய சொல் அல்லது சொற்றொடர்:", 
                            placeholder="உச்சரிப்பை சரிபார்க்க வேண்டிய தமிழ் சொல் அல்லது சொற்றொடரை உள்ளிடவும்")

if st.button("🎙️ பதிவு செய்", use_container_width=True):
    if practice_text:
        audio_path = record_audio()
        if audio_path:
            st.info("✅ பதிவு முடிந்தது. சரிபார்க்கிறேன்...")

            segments, _ = whisper_model.transcribe(audio_path, language="ta")
            transcribed_text = " ".join([segment.text.strip() for segment in segments])
            cleaned_practice_text = clean_text(practice_text)
            cleaned_transcribed_text = clean_text(transcribed_text)

            st.write("📝 நீங்கள் பேசியது:", transcribed_text)
            st.write("🧹 ஒப்பிடப்பட்டது:", f"நீங்கள் உள்ளிட்டது: '{cleaned_practice_text}', நீங்கள் பேசியது: '{cleaned_transcribed_text}'")

            similarity_ratio = fuzz.ratio(cleaned_practice_text, cleaned_transcribed_text)
            st.write("🤝 ஒற்றுமை சதவீதம்:", f"{similarity_ratio}%")

            if similarity_ratio > 75:
                st.success("🎉 மிக நல்ல உச்சரிப்பு!")
            else:
                st.warning("⚠️ உங்கள் உச்சரிப்பில் சில வேறுபாடுகள் உள்ளன. சரியான உச்சரிப்பைக் கேட்கவும்:")
                speak_tamil(practice_text)
    else:
        st.warning("⚠️ பயிற்சி செய்ய வேண்டிய சொல்லை அல்லது சொற்றொடரை உள்ளிடவும்.")