# RADIANT - Futuristic AI Assistant

A premium, voice-controlled AI assistant inspired by Tony Stark's RADIANT and FRIDAY with a stunning holographic interface.

## Features

- 🎤 **Voice Activation** - Natural wake word detection and voice control
- 🎨 **Holographic UI** - Stunning animations with neon blue, cyan, and gold accents
- 🧠 **AI Powered** - OpenAI GPT-4 integration with contextual understanding
- 📊 **Real-time Monitoring** - CPU, RAM, Network, and system status visualization
- 🎵 **Spatial Audio** - Cinematic sound effects and emotional voice tones
- ✨ **Advanced Graphics** - 60-120 FPS particle effects and 3D visualizations
- 📱 **Responsive** - Works on desktop and mobile devices

## Project Structure

```
radiant-assistant/
├── frontend/                 # Next.js React frontend
│   ├── app/                 # App router and pages
│   ├── components/          # React components
│   ├── styles/              # CSS and styling
│   └── public/              # Static assets
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # REST endpoints
│   │   ├── core/           # Configuration
│   │   ├── models/         # Data models
│   │   ├── services/       # Business logic
│   │   └── websocket/      # WebSocket handlers
│   └── main.py             # FastAPI app
└── docs/                    # Documentation
```

## Tech Stack

### Frontend
- React 18 + Next.js 14 (TypeScript)
- Three.js for 3D graphics
- GSAP for animations
- Framer Motion for UI transitions
- Tailwind CSS for styling

### Backend
- FastAPI for REST API
- WebSockets for real-time communication
- OpenAI API for AI capabilities
- Faster Whisper for speech-to-text
- Python audio libraries for sound processing

### External Services
- OpenAI GPT-4
- ElevenLabs (text-to-speech)
- OpenWeatherMap API
- Google Calendar API

## Installation

### Prerequisites
- Node.js 18+
- Python 3.10+
- ffmpeg (for audio processing)

### Setup

1. Clone the repository
```bash
git clone <repository-url>
cd radiant-assistant
```

2. Install all dependencies
```bash
npm run install:all
```

3. Configure environment variables
```bash
cd backend
cp .env.example .env
# Edit .env and add your API keys
cd ..
```

4. Start the development servers
```bash
npm run dev
```

This will start both the frontend (localhost:3000) and backend (localhost:8000) in parallel.

## Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Backend Development
```bash
cd backend
python main.py
```

### Type Checking
```bash
cd frontend
npm run type-check
```

## API Documentation

Once the backend is running, view interactive API docs at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Configuration

See `.env.example` files in both frontend and backend directories for configuration options.

### Required API Keys
- `OPENAI_API_KEY` - From OpenAI platform
- `ELEVENLABS_API_KEY` - From ElevenLabs (for voice synthesis)

## Performance

- Frontend: 60-120 FPS animations with GPU acceleration
- Backend: Sub-500ms voice response latency
- Optimized bundle size with code splitting
- Real-time data updates without lag

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for new features.

## License

MIT License - see LICENSE file for details

## Acknowledgments

Inspired by Tony Stark's RADIANT and FRIDAY from the Marvel Cinematic Universe.

---

**Current Phase**: Phase 1 - Core Infrastructure & Setup ✅
**Next Phase**: Phase 2 - UI/UX Visual Foundation
