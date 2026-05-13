import streamlit as st
import google.generativeai as genai
from gtts import gTTS
import os
import base64
import speech_recognition as sr
import tempfile
import time

# Set page config
st.set_page_config(page_title="தமிழ் குரல் உரையாடல் AI", layout="wide")
st.title("🗣️ தமிழில் குரல் உரையாடல் AI")

# --- Gemini Setup ---
GEMINI_API_KEY = "AIzaSyC9mr7-JTjX6ZlHVfGzxRZ1StM2QCBIKCg"  # Replace with your actual API key
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("models/gemini-1.5-flash")


# --- Audio Functions ---
def record_voice():
    r = sr.Recognizer()
    with sr.Microphone() as source:
        st.info("🎤 குரலைப் பதிவு செய்ய தொடங்குகிறது... (5 வினாடிகள்)")
        audio = r.listen(source, phrase_time_limit=5)
        st.success("பதிவு முடிந்தது!")
    try:
        text = r.recognize_google(audio, language="ta-IN")
        return text
    except Exception as e:
        st.error(f"பிழை: {str(e)}")
        return None

def text_to_speech_tamil(text):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as fp:
        tts = gTTS(text=text, lang='ta', slow=False)
        tts.save(fp.name)
        return fp.name

def play_audio(file_path):
    with open(file_path, "rb") as f:
        audio_bytes = f.read()
    st.audio(audio_bytes, format="audio/mp3")
    os.unlink(file_path)

# --- Main App ---
def main():
    if 'conversation' not in st.session_state:
        st.session_state.conversation = []
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("குரல் உள்ளீடு")
        if st.button("🎤 குரலில் பேசு", use_container_width=True):
            user_voice = record_voice()
            if user_voice:
                st.session_state.user_input = user_voice
    
    with col2:
        st.subheader("AI பதில்")
        if 'user_input' in st.session_state:
            with st.spinner("AI சிந்திக்கிறது..."):
                response = model.generate_content(
                    f"இது தமிழ் குரல் உரையாடல் பயன்பாடு. கீழே உள்ள பயனர் கேள்விக்கு இயற்கையான தமிழில் பதிலளிக்கவும்:\n\n{st.session_state.user_input}"
                )
                tamil_response = response.text
            
            st.session_state.conversation.append(("நீங்கள்", st.session_state.user_input))
            st.session_state.conversation.append(("AI", tamil_response))
            
            st.write(tamil_response)
            
            # Convert to speech
            audio_file = text_to_speech_tamil(tamil_response)
            play_audio(audio_file)
    
    # Display conversation history
    st.subheader("உரையாடல் வரலாறு")
    for speaker, text in st.session_state.conversation[-4:]:
        if speaker == "நீங்கள்":
            st.markdown(f"<div style='color:blue;padding:10px;background-color:#f0f2f6;border-radius:10px;margin:5px 0;'><b>நீங்கள்:</b> {text}</div>", unsafe_allow_html=True)
        else:
            st.markdown(f"<div style='color:green;padding:10px;background-color:#e6f7ff;border-radius:10px;margin:5px 0;'><b>AI:</b> {text}</div>", unsafe_allow_html=True)

if __name__ == "__main__":
    main()