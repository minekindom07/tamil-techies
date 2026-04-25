import streamlit as st
from streamlit_lottie import st_lottie
import json
import requests
from streamlit.components.v1 import html

st.set_page_config(
    page_title="TAMIL TECHIES",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="expanded"
)

def local_css(file_name):
    with open(file_name) as f:
        st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

local_css("style.css")

def load_lottieurl(url):
    r = requests.get(url)
    if r.status_code != 200:
        return None
    return r.json()

lottie_ai = load_lottieurl("https://assets1.lottiefiles.com/packages/lf20_5tkzkblw.json")
lottie_welcome = load_lottieurl("https://assets1.lottiefiles.com/packages/lf20_5tkzkblw.json")
lottie_team = load_lottieurl("https://assets1.lottiefiles.com/packages/lf20_uxym0okm.json")

with st.sidebar:
    st_lottie(lottie_ai, height=150, key="sidebar_ai")
    st.markdown("<h1 style='text-align: center; color: #ff4b4b;'>TAMIL TECHIES</h1>", unsafe_allow_html=True)
    st.markdown("<h3 style='text-align: center; color: #ffffff;'>AI கருவிகள்</h3>", unsafe_allow_html=True)
    
    st.markdown("---")
    st.markdown("<h3 style='text-align: center; color: #ffffff;'>தொழில் நுட்பக் குழு</h3>", unsafe_allow_html=True)
    st.markdown("""
    <div class="team-member">
        <p>அபிஷேக். ஆர்</p>
    </div>
    <div class="team-member">
        <p>ஆதித்யன். ஆர்</p>
    </div>
    <div class="team-member">
        <p>அமிர்தேஷ். ஆர்</p>
    </div>
    <div class="team-member">
        <p>ஜெப்ரின். ஜே</p>
    </div>
    """, unsafe_allow_html=True)
    
    st.markdown("---")
    st.markdown("<p style='text-align: center; color: #ffffff;'>SRM வள்ளியம்மை பொறியியல் கல்லூரி</p>", unsafe_allow_html=True)

col1, col2 = st.columns([1, 1])
with col1:
    st.markdown("""
    <div class='intro-text'>
        <h1 class='title-animation'></h1>
        <h2 class='subtitle-animation'>தமிழ் டெக்கீஸ் AI தளத்திற்கு உங்களை வரவேற்கிறோம்</h2>
        <h1 class='title-animation'>_________________</h1>
        <p class='fade-in'>நமது முன்னேற்றமான செயற்கை நுண்ணறிவு கருவிகள் தமிழ் மொழியில் படைப்பாற்றலை வெளிப்படுத்த உதவுகின்றன.</p>
        <p class='fade-in'>இடது பக்கத்தில் உள்ள மெனு வழியாக வெவ்வேறு AI கருவிகளை அணுகலாம்.</p>
    </div>
    """, unsafe_allow_html=True)
    
    st.markdown("""
    <div class="features-container">
        <div class="feature-card">
            <h3>தமிழ் ஆடியோ உரைமாற்றி</h3>
            <p>ஒலியை தமிழ் உரையாக மாற்றும் முன்னேற்றமான கருவி</p>
        </div>
        <div class="feature-card">
            <h3>கதை ஜெனரேட்டர்</h3>
            <p>வியக்க வைக்கும் தமிழ்க் கதைகளை உருவாக்கவும்</p>
        </div>
        <div class="feature-card">
            <h3>கவிதை ஜெனரேட்டர்</h3>
            <p>உங்கள் எண்ணங்களை அழகான தமிழ்க் கவிதைகளாக மாற்றவும்</p>
        </div>
        <div class="feature-card">
            <h3>சுருக்கம் ஜெனரேட்டர்</h3>
            <p>நீண்ட உரைகளை சுருக்கமான தமிழ் சுருக்கங்களாக மாற்றவும்</p>
        </div>
        <div class="feature-card">
            <h3>செய்தி ஜெனரேட்டர்</h3>
            <p>தமிழில் புதிய செய்திகளை உருவாக்கவும்</p>
        </div>
        <div class="feature-card">
            <h3>தமிழ் உரை மாற்றி</h3>
            <p>உரையை பல்வேறு பாணிகளில் மாற்றவும்</p>
        </div>
    </div>
    """, unsafe_allow_html=True)

with col2:
    if lottie_welcome:
        st_lottie(lottie_welcome, height=500, key="welcome_animation")

st.markdown("---")
st.markdown("<h2 class='team-title'>எங்கள் குழு</h2>", unsafe_allow_html=True)

team_cols = st.columns(4)
team_members = [
    {"name": "அபிஷேக். ஆர்", "role": "Information Technology"},
    {"name": "ஆதித்யன். ஆர்", "role": "Information Technology"},
    {"name": "அமிர்தேஷ். ஆர்", "role": "Information Technology"},
    {"name": "ஜெப்ரின். ஜே", "role": "Information Technology"}
]

for i, member in enumerate(team_members):
    with team_cols[i]:
        st.markdown(f"""
        <div class="team-card">
            <div class="team-card-inner">
                <div class="team-card-front">
                    <h3>{member['name']}</h3>
                </div>
                <div class="team-card-back">
                    <p>{member['role']}</p>
                </div>
            </div>
        </div>
        """, unsafe_allow_html=True)

st.markdown("---")
st.markdown("<p class='college-name'>SRM வள்ளியம்மை பொறியியல் கல்லூரி</p>", unsafe_allow_html=True)

# JavaScript for additional animations
animation_js = """
<script>
// Scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.feature-card, .team-card').forEach(card => {
        observer.observe(card);
    });
});

// Hover effects for cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
    });
});
</script>
"""

html(animation_js)