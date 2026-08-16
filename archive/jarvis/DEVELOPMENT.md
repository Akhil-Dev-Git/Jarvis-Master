# RADIANT Development Quick Reference

## 🚀 Getting Started

### Installation
```bash
cd /Users/apple/radiant
npm run install:all
```

### Configuration
```bash
cd backend
cp .env.example .env
# Edit .env and add your API keys:
# - OPENAI_API_KEY
# - ELEVENLABS_API_KEY
```

### Start Development
```bash
npm run dev
```

Both servers start automatically:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📦 Available Commands

### Root Level
```bash
npm run dev                 # Start both servers
npm run build:frontend      # Build Next.js
npm run install:all         # Install dependencies
npm run lint               # Lint frontend
```

### Frontend Only
```bash
cd frontend
npm run dev                # Dev server
npm run build              # Build
npm run type-check         # TypeScript check
```

### Backend Only
```bash
cd backend
python main.py             # Start FastAPI server
```

---

## 🎨 Using UI Components

### Import Components
```typescript
import {
  GlassPanel,
  NeonButton,
  AnimatedText,
  HUDElement,
  ParticleField,
  LoadingSpinner,
} from '@/components'
```

### GlassPanel Example
```typescript
<GlassPanel variant="primary" glowIntensity="high">
  <p>Your content here</p>
</GlassPanel>
```

### NeonButton Example
```typescript
<NeonButton 
  variant="primary" 
  size="lg" 
  onClick={() => console.log('clicked')}
  pulse
>
  Click Me
</NeonButton>
```

### AnimatedText Example
```typescript
<AnimatedText 
  text="RADIANT" 
  variant="title" 
  color="cyan"
  animate
/>
```

### HUDElement Example
```typescript
<HUDElement 
  label="CPU Usage"
  value="45%"
  variant="primary"
/>
```

### ParticleField Example
```typescript
<ParticleField 
  particleCount={50} 
  speed={0.5} 
  color="rgba(0, 217, 255, 0.5)" 
/>
```

### LoadingSpinner Example
```typescript
<LoadingSpinner 
  size="lg" 
  color="cyan" 
  variant="ring" 
/>
```

---

## 🎯 Using Hooks

### useAnimationFrame
```typescript
import { useAnimationFrame } from '@/hooks'

const MyComponent = () => {
  useAnimationFrame((deltaTime) => {
    console.log('Frame delta:', deltaTime)
  })
  return <div>Content</div>
}
```

### useMousePosition
```typescript
import { useMousePosition } from '@/hooks'

const MyComponent = () => {
  const { x, y } = useMousePosition()
  return <div>Mouse: {x}, {y}</div>
}
```

### useWindowSize
```typescript
import { useWindowSize } from '@/hooks'

const MyComponent = () => {
  const { width, height } = useWindowSize()
  return <div>Size: {width}x{height}</div>
}
```

### useAudio
```typescript
import { useAudio } from '@/hooks'

const MyComponent = () => {
  const { play, stop } = useAudio('/sounds/notification.wav')
  return (
    <>
      <button onClick={play}>Play</button>
      <button onClick={stop}>Stop</button>
    </>
  )
}
```

### useWebSocket
```typescript
import { useWebSocket } from '@/hooks'

const MyComponent = () => {
  const { isConnected, lastMessage, send } = useWebSocket('ws://localhost:8000/ws')
  
  const handleSendMessage = () => {
    send({ type: 'command', content: 'Hello' })
  }
  
  return (
    <>
      <p>Connected: {isConnected ? 'Yes' : 'No'}</p>
      <button onClick={handleSendMessage}>Send</button>
    </>
  )
}
```

---

## 🎨 Design System

### Colors
```typescript
import { colors } from '@/lib'

// Usage
<div style={{ color: colors.neonBlue }}>Blue Text</div>
```

Available colors:
- `neonBlue`: #0099ff
- `neonCyan`: #00d9ff
- `neonGold`: #ffb300
- `darkBg`: #0a0e27
- `darkPanel`: #0f1423
- `textPrimary`: #ffffff
- `textSecondary`: #a0a8c0
- And more...

### Animation Utilities
```typescript
import { easings, lerp, lerpColor, clamp } from '@/lib'

// Easing
const value = easings.easeOutCubic(0.5)

// Lerp
const interpolated = lerp(0, 100, 0.5) // 50

// Color interpolation
const color = lerpColor('#0099ff', '#00d9ff', 0.5)

// Clamp
const clamped = clamp(150, 0, 100) // 100
```

---

## 🔌 Backend API

### Health Check
```bash
curl http://localhost:8000/health
```

### System Status
```bash
curl http://localhost:8000/api/status
```

### Chat Endpoint
```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"command": "Hello RADIANT"}'
```

### WebSocket Connection
```javascript
const ws = new WebSocket('ws://localhost:8000/ws')
ws.onopen = () => ws.send(JSON.stringify({ type: 'ping' }))
ws.onmessage = (event) => console.log(JSON.parse(event.data))
```

---

## 📁 File Organization

### Adding New Components
1. Create file in `frontend/components/YourComponent.tsx`
2. Add TypeScript interface in `frontend/components/types.ts`
3. Export in `frontend/components/index.ts`

### Adding New Hooks
1. Create file in `frontend/hooks/useYourHook.ts`
2. Export in `frontend/hooks/index.ts`

### Adding New Utilities
1. Create file in `frontend/lib/yourUtility.ts`
2. Export in `frontend/lib/index.ts`

### Adding New API Routes
1. Create route in `backend/app/api/routes.py`
2. Register in `backend/main.py` with `app.include_router()`

---

## 🛠️ Development Tips

### Hot Reload
Both frontend and backend support hot reload during development. Changes are reflected immediately.

### TypeScript Checking
```bash
cd frontend
npm run type-check
```

### View API Documentation
Visit http://localhost:8000/docs for interactive Swagger UI

### Debug Mode
Set `DEBUG=True` in backend `.env` for verbose logging

### Environment Variables
- Frontend: Add to `frontend/.env.local`
- Backend: Add to `backend/.env`

---

## 📊 Project Structure at a Glance

```
radiant-assistant/
├── frontend/                 # Next.js application
│   ├── app/                 # Pages and layouts
│   ├── components/          # React components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utilities and constants
│   └── public/             # Static files
├── backend/                 # FastAPI server
│   ├── app/
│   │   ├── api/           # REST endpoints
│   │   ├── core/          # Configuration
│   │   ├── models/        # Data models
│   │   ├── services/      # Business logic
│   │   └── websocket/     # WebSocket handlers
│   └── main.py            # FastAPI entry
├── docs/                   # Documentation
└── README.md              # Project overview
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in backend/.env
PORT=8001

# Or kill process on port
lsof -ti:8000 | xargs kill -9
```

### Module Not Found
```bash
npm run install:all
```

### TypeScript Errors
```bash
cd frontend
npm run type-check
```

### WebSocket Connection Failed
- Ensure backend is running: `python backend/main.py`
- Check frontend/.env.local has correct backend URL
- Browser console will show WebSocket errors

---

## 📚 Next Steps

- Phase 3: Build the holographic dashboard
- Phase 4: Integrate voice interaction
- Phase 5: Connect AI engine
- Phase 6: Add advanced graphics

---

**Last Updated**: June 17, 2026
**Phases Complete**: 2/14
