import streamlit as st
import google.generativeai as genai
import base64

# Set page config FIRST
st.set_page_config(page_title="தமிழ் கதை உருவாக்கி", layout="centered")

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

# Story prompt builder
def generate_story_prompt(title, genre, length, characters, extra):
    return f"""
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

# UI in Tamil
st.title("📖 தமிழ் கதை உருவாக்கி")

with st.form("kathai_form"):
    title = st.text_input("📌 கதையின் தலைப்பு:")
    genre = st.selectbox("🎭 கதை வகை:", ["காதல்", "அதிரடி", "திகில்", "நகைச்சுவை", "ஆன்மிகம்", "வரலாறு", "ஃபான்டஸி"])
    length = st.selectbox("✍️ கதை நீளம்:", ["மிகச் சிறியது", "சிறியது", "நடுத்தர", "பெரியது"])
    characters = st.slider("👤 கதையில் உள்ள பாத்திரங்கள் எண்ணிக்கை:", 1, 15, 3)
    extra = st.text_area("📝 கூடுதல் தகவல்கள் (விருப்பத்தின்படி):", "")
    submitted = st.form_submit_button("🚀 கதையை உருவாக்கு")

if submitted:
    st.info("📖 உங்கள் கதையை உருவாக்குகிறேன்...")
    prompt = generate_story_prompt(title, genre, length, characters, extra)
    try:
        response = model.generate_content(prompt)
        story = response.text.strip()
        st.success(f"📜 {title}")
        st.text_area("📖 உங்கள் கதை:", story, height=400)
    except Exception as e:
        st.error(f"⚠️ தவறு ஏற்பட்டது: {e}")