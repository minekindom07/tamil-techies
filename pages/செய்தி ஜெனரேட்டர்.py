import os
import time
import base64
import streamlit as st
from gtts import gTTS
import google.generativeai as genai

# Set page config FIRST
st.set_page_config(page_title="🗞️ தமிழ் செய்தி உருவாக்கி", layout="centered")

# Background video setup with local file
def set_background():
    # Read the video file and encode it to base64
    video_path = "video/chip.mp4"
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
        }}
        .content {{
            position: relative;
            z-index: 1;
            background: rgba(0, 0, 0, 0.7);
            padding: 2rem;
            border-radius: 10px;
        }}
        </style>
        <video autoplay loop muted playsinline>
            <source src="data:video/mp4;base64,{video_base64}" type="video/mp4">
        </video>
        <div class="content">
        """,
        unsafe_allow_html=True
    )

# Call the background function
set_background()

# Gemini API Setup
GEMINI_API_KEY = "AIzaSyC9mr7-JTjX6ZlHVfGzxRZ1StM2QCBIKCg"
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("models/gemini-1.5-flash")

# 🔄 News prompt builder
def build_news_prompt(content, mode):
    return f"""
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

# 🔊 Convert Tamil text to audio and return download link
def speak_tamil(text, filename="news.mp3"):
    tts = gTTS(text=text, lang='ta')
    tts.save(filename)

    with open(filename, "rb") as f:
        audio_bytes = f.read()
        base64_audio = base64.b64encode(audio_bytes).decode()

    audio_html = f"""
    <audio controls autoplay>
        <source src="data:audio/mp3;base64,{base64_audio}" type="audio/mp3">
    </audio>
    """
    st.markdown(audio_html, unsafe_allow_html=True)
    st.download_button("⬇️ ஆடியோ பதிவிறக்கம் செய்ய", audio_bytes, file_name="tamil_news.mp3")

# 🧠 Generate News via Gemini
def generate_news(content, mode):
    prompt = build_news_prompt(content, mode)
    try:
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        return f"⚠️ Gemini பிழை: {e}"

# 🌐 Streamlit UI
st.title("🗞️ தமிழ் செய்தி உருவாக்கி & ஒலி வெளியீடு")

content = st.text_area("📝 உள்ளடக்கத்தை வழங்கவும்:", height=250, placeholder="உங்கள் கட்டுரை, செய்தி, செய்தி அறிக்கை அல்லது தகவலை இங்கே ஒட்டவும்...")

mode = st.radio("🔧 செயல்பாடு தேர்வு செய்யவும்:", ["சுருக்கம்", "விரிவாக்கம்"], horizontal=True)

if st.button("📰 செய்தியை உருவாக்கு"):
    if not content.strip():
        st.warning("⚠️ தயவுசெய்து உள்ளடக்கத்தை வழங்கவும்.")
    else:
        st.info("🤖 செய்தியை உருவாக்குகிறேன்...")
        news_output = generate_news(content, mode)
        st.success("✅ 4 வரி செய்தி:")
        st.write(news_output)

        # 🔊 Audio Output
        st.info("🔊 ஒலி தயாராகிறது...")
        speak_tamil(news_output)