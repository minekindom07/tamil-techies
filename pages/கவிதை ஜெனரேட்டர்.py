import streamlit as st
import google.generativeai as genai
import base64
import os

# Set page config FIRST - must be first Streamlit command
st.set_page_config(page_title="தமிழ் கவிதை உருவாக்கி", layout="centered")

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

# Gemini API Setup
GEMINI_API_KEY = "AIzaSyC9mr7-JTjX6ZlHVfGzxRZ1StM2QCBIKCg"
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("models/gemini-1.5-flash")

# Kavidhai prompt builder
def generate_kavidhai_prompt(title, tone, length, extra):
    return f"""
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

# UI in Tamil
st.title("🎨 தமிழ் கவிதை உருவாக்கி")

with st.form("kavidhai_form"):
    title = st.text_input("📌 கவிதையின் தலைப்பு:")
    tone = st.selectbox("🎭 தோன் / உணர்வு:", ["காதல்", "காமம்", "கோபம்", "தூக்கி வீச்சு", "துக்கம்", "இனிமை", "பாசம்"])
    length = st.slider("✍️ அடிகள் எண்ணிக்கை (பிறப்பியல்):", 2, 20, 4)
    extra = st.text_area("📝 கூடுதல் விபரங்கள் அல்லது விருப்பம் (வேண்டுமானால்):", "")
    submitted = st.form_submit_button("🎉 கவிதையை உருவாக்கு")

if submitted:
    st.info("🎨 கவிதையை உருவாக்குகிறேன்...")
    prompt = generate_kavidhai_prompt(title, tone, length, extra)
    try:
        response = model.generate_content(prompt)
        kavidhai = response.text.strip()
        st.success("✅ உங்கள் கவிதை:")
        st.markdown(f"<div style='background-color: rgba(0,0,0,0.5); padding: 20px; border-radius: 10px;'><pre style='color: white; font-family: Arial; font-size: 16px;'>{kavidhai}</pre></div>", unsafe_allow_html=True)
    except Exception as e:
        st.error(f"⚠️ தவறு ஏற்பட்டது: {e}")