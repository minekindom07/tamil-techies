import streamlit as st
import google.generativeai as genai
import base64

# Set page config FIRST - must be first Streamlit command
st.set_page_config(page_title="📖 தமிழ் கதை சுருக்கி & விரிவாக்கி", layout="centered")

# Background video setup function
def set_background():
    video_path = "video/chip.mp4"
    try:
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
                margin: 1rem;
            }}
            </style>
            <video autoplay loop muted playsinline>
                <source src="data:video/mp4;base64,{video_base64}" type="video/mp4">
            </video>
            <div class="content">
            """,
            unsafe_allow_html=True
        )
    except FileNotFoundError:
        st.error("Background video file not found. Using default background.")

# Call background function after page config
set_background()

# Gemini API Setup
GEMINI_API_KEY = "AIzaSyC9mr7-JTjX6ZlHVfGzxRZ1StM2QCBIKCg"
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("models/gemini-1.5-flash")

# Prompt Generator (unchanged from your original)
def generate_process_prompt(mode, story, focus, length):
    if mode == "சுருக்கம்":
        return f"""
நீ ஒரு தமிழ் கதை சுருக்க நிபுணர்.
கதை:
{story}

முக்கிய அம்சங்கள்:
{focus if focus else 'சாதாரண சுருக்கம் போதும்'}

சுருக்கத்தின் நீளம்: {length}

தயவுசெய்து தமிழில் தெளிவாக, வாசகருக்குப் புரியக்கூடியவாறு {length} சுருக்கத்தை எழுதுங்கள்.
"""
    else:  # விரிவாக்கம்
        return f"""
நீ ஒரு தமிழ் கதை எழுத்தாளர்.
கதை:
{story}

முக்கிய அம்சங்களை விரிவாக விவரிக்கவும்:
{focus if focus else 'பொதுவாக விரிவாக்கம் செய்'}

விரிவாக்க நீளம்: {length}

தயவுசெய்து இந்த கதையை மேலும் விரிவாகவும், வாசகரை ஈர்க்கும் வகையிலும், {length} அளவில் எழுதுங்கள்.
"""

# UI Components (unchanged from your original)
st.title("📖 தமிழ் கதை சுருக்கி மற்றும் விரிவாக்கி")

with st.form("story_processor_form"):
    story = st.text_area("📘 உங்கள் கதை:", height=300, placeholder="இங்கே உங்கள் கதையை ஒட்டவும்...")
    mode = st.radio("⚙️ நீங்கள் செய்ய விரும்புவது:", ["சுருக்கம்", "விரிவாக்கம்"], horizontal=True)
    focus = st.text_input("🔍 முக்கிய அம்சங்கள் (விருப்பமானவை):")
    length = st.selectbox("📏 நீளம் (அளவிடை விருப்பம்):", ["மிகச் சிறியது", "சிறியது", "நடுத்தர", "பெரியது"])
    submitted = st.form_submit_button("🚀 உருவாக்கு")

if submitted:
    if not story.strip():
        st.warning("⚠️ தயவுசெய்து கதையை உள்ளிடவும்.")
    else:
        st.info(f"🔄 {mode} செய்கிறோம்...")
        prompt = generate_process_prompt(mode, story, focus, length)
        try:
            response = model.generate_content(prompt)
            result = response.text.strip()
            st.success(f"✅ உங்கள் {mode} முடிவுகள்:")
            st.text_area(f"📄 {mode} செய்த கதை:", result, height=400)
        except Exception as e:
            st.error(f"⚠️ தவறு ஏற்பட்டது: {e}")