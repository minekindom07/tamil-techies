# TAMIL TECHIES AI - React Migration

This project is a migration of a Streamlit-based Python application to a modern React + FastAPI stack.

## Folder Structure
```
/
├── backend/                # Python FastAPI Backend
│   ├── main.py             # Entry point & API logic (translated from Streamlit)
│   └── requirements.txt    # Backend dependencies
├── frontend/               # React Frontend (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/     # Reusable React components for each tool
│   │   ├── App.jsx         # Main routing and layout
│   │   ├── index.css       # Global styles & Tailwind
│   │   └── main.jsx        # Entry point
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite configuration & Proxy
│   └── tailwind.config.js  # Tailwind theme configuration
└── video/                  # Asset directory for background videos
```

## Technologies Used
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion (Animations), Lucide React (Icons), Axios.
- **Backend**: FastAPI, Uvicorn, Google Generative AI (Gemini 1.5 Flash), Faster Whisper (ASSR), gTTS (TTS).

## Features Migrated
1. **முகப்பு (Home)**: Modern landing page with glassmorphic feature cards and team section.
2. **கதை ஜெனரேட்டர் (Story Generator)**: Interactive form to generate Tamil stories via Gemini.
3. **கவிதை ஜெனரேட்டர் (Poem Generator)**: AI-powered Tamil poetry creation with emotion control.
4. **செய்தி ஜெனரேட்டர் (News Generator)**: News summarization and expansion with integrated Tamil audio output.
5. **சுருக்கம் ஜெனரேட்டர் (Summary Generator)**: Tool to summarize or expand long Tamil texts.
6. **தமிழ் உரை மாற்றி (Text Converter)**: Dialect transformation (e.g., Chennai Tamil, Madurai Tamil).
7. **தமிழ் ஆடியோ உரைமாற்றி (Audio-to-Text)**: Speech recognition for Tamil using Faster Whisper.
8. **உச்சரிப்பு சரிபார்ப்பு (Pronunciation Check)**: Real-time feedback on Tamil pronunciation with similarity scoring.

## How to Run

### 1. Run the Backend
Ensure you have Python installed. It's recommended to use a virtual environment.
```bash
cd backend
pip install -r requirements.txt
python main.py
```
The backend will run on `http://localhost:8000`.

### 2. Run the Frontend
Ensure you have Node.js installed.
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173` and will proxy API requests to the backend.

## API Integration Example (Axios)
```javascript
// Example: Calling the Story Generator API
const generateStory = async (formData) => {
  const data = new FormData();
  data.append('title', formData.title);
  data.append('genre', formData.genre);
  data.append('length', formData.length);
  data.append('characters', formData.characters);

  const response = await axios.post('/api/generate-story', data);
  return response.data.story;
};
```

## Design Principles
- **Glassmorphism**: Elegant semi-transparent backgrounds with blur effects.
- **Dark Theme**: Deep \#0e1117 background with vibrant primary blue/indigo accents.
- **Responsive**: Sidebar navigation for desktop and optimized layouts for various screens.
- **Micro-animations**: Smooth transitions using Framer Motion for a premium feel.
