'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { AnimatedText } from '@/components/AnimatedText'
import { useWebSocket } from '@/hooks'

// Procedural Audio Synthesizer using Web Audio API
const playSynthesizedSound = (type: 'startup' | 'ping' | 'deactivate' | 'error') => {
  if (typeof window === 'undefined') return
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext
  if (!AudioContext) return

  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime

    if (type === 'startup') {
      // Ascending synthesized sci-fi chime + major chord sweep
      const freqs = [261.63, 329.63, 392.00, 523.25] // C4, E4, G4, C5 (Major Chord)
      freqs.forEach((freq, index) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq / 2, now)
        osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.5)

        const filter = ctx.createBiquadFilter()
        filter.type = 'bandpass'
        filter.frequency.setValueAtTime(1200, now)
        filter.Q.setValueAtTime(2.5, now)

        gain.gain.setValueAtTime(0, now)
        gain.gain.linearRampToValueAtTime(0.08, now + 0.1 + index * 0.04)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7)

        osc.connect(filter)
        filter.connect(gain)
        gain.connect(ctx.destination)

        osc.start(now)
        osc.stop(now + 0.8)
      })
    } else if (type === 'ping') {
      // Futuristic sonar radar ping
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(1800, now)
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.25)

      gain.gain.setValueAtTime(0.15, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.4)
    } else if (type === 'deactivate') {
      // Descending sci-fi power-down sweep
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(500, now)
      osc.frequency.linearRampToValueAtTime(80, now + 0.45)

      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.5)
    } else if (type === 'error') {
      // Short dual-frequency warning chord
      const osc1 = ctx.createOscillator()
      const osc2 = ctx.createOscillator()
      const gain = ctx.createGain()

      osc1.type = 'sawtooth'
      osc2.type = 'sawtooth'
      
      osc1.frequency.setValueAtTime(140, now)
      osc2.frequency.setValueAtTime(175, now)

      gain.gain.setValueAtTime(0.1, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)

      osc1.connect(gain)
      osc2.connect(gain)
      gain.connect(ctx.destination)

      osc1.start(now)
      osc2.start(now)
      
      osc1.stop(now + 0.3)
      osc2.stop(now + 0.3)
    }
  } catch (e) {
    console.warn('AudioContext failed to trigger:', e)
  }
}

interface ChatMessage {
  sender: 'user' | 'assistant' | 'system'
  text: string
  timestamp: string
}

export const AvatarWidget: React.FC = () => {
  const [assistant, setAssistant] = useState<'J.A.R.V.I.S.' | 'FRIDAY'>('J.A.R.V.I.S.')
  const [state, setState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle')
  const [chatLog, setChatLog] = useState<ChatMessage[]>([])
  const [inputText, setInputText] = useState('')
  const [isWakeWordEnabled, setIsWakeWordEnabled] = useState(false)
  const [speechError, setSpeechError] = useState<string | null>(null)
  
  const terminalEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)
  const [speakingPulseScale, setSpeakingPulseScale] = useState(1)

  // Establish WebSocket link to backend
  const { isConnected, lastMessage, send } = useWebSocket('ws://localhost:8080/ws')

  // Theme colors dynamically mapping between J.A.R.V.I.S. & FRIDAY (both use Stark Red now)
  const primaryColor = 'rgba(255, 0, 60, 0.8)'
  const secondaryColor = 'rgba(170, 0, 0, 0.5)'
  const textColor = 'text-neon-red'
  const borderColor = 'border-neon-red/20'
  const fillGlow = 'rgba(255, 0, 60, 0.1)'

  // Handle incoming messages from backend
  useEffect(() => {
    if (lastMessage) {
      if (lastMessage.type === 'response') {
        const replyText = lastMessage.text || ''
        const speaker = lastMessage.assistant_name || assistant
        
        // Update assistant if switched by backend
        if (speaker !== assistant) {
          setAssistant(speaker)
        }

        setChatLog((prev) => [
          ...prev,
          {
            sender: 'assistant',
            text: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          },
        ])

        setState('speaking')
        speakTextLocal(replyText, speaker)
      } else if (lastMessage.type === 'system') {
        setChatLog((prev) => [
          ...prev,
          {
            sender: 'system',
            text: lastMessage.message || '',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ])
        if (lastMessage.assistant_name) {
          setAssistant(lastMessage.assistant_name)
        }
      } else if (lastMessage.type === 'status') {
        if (lastMessage.status === 'thinking') {
          setState('thinking')
        }
      }
    }
  }, [lastMessage])

  // Listen for custom jarvis-command events (e.g. from SideNav)
  useEffect(() => {
    const handleCustomCommand = (e: any) => {
      const query = e.detail
      if (!query) return

      setChatLog((prev) => [
        ...prev,
        {
          sender: 'user',
          text: query,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        },
      ])

      setState('thinking')
      
      send({
        type: 'command',
        text: query,
        assistant_name: assistant,
      })
    }

    window.addEventListener('jarvis-command', handleCustomCommand)
    return () => window.removeEventListener('jarvis-command', handleCustomCommand)
  }, [assistant, send])

  // Scroll terminal logs automatically
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatLog])

  // Custom Local Text-to-Speech synthesis
  const speakTextLocal = (text: string, currentAssistant: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setState('idle')
      return
    }

    // Cancel current speaking queues
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const voices = window.speechSynthesis.getVoices()
    let voice = null

    if (currentAssistant === 'FRIDAY') {
      // Find female voice
      voice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Google US English')))
      utterance.pitch = 1.1
      utterance.rate = 1.05
    } else {
      // Find British Male voice
      voice = voices.find(v => v.lang.startsWith('en-GB') && (v.name.includes('Male') || v.name.includes('Daniel') || v.name.includes('Google UK English Male')))
      utterance.pitch = 0.95
      utterance.rate = 0.95
    }

    if (voice) {
      utterance.voice = voice
    }

    // Dynamic scale oscillation during speaking to simulate speaking voice waves
    let speechInterval: any = null
    utterance.onstart = () => {
      setState('speaking')
      speechInterval = setInterval(() => {
        setSpeakingPulseScale(1 + Math.random() * 0.15)
      }, 70)
    }

    utterance.onend = () => {
      clearInterval(speechInterval)
      setSpeakingPulseScale(1)
      setState('idle')
    }

    utterance.onerror = () => {
      clearInterval(speechInterval)
      setSpeakingPulseScale(1)
      setState('idle')
    }

    window.speechSynthesis.speak(utterance)
  }

  // Pre-fetch voices to prevent initial empty list on some browsers
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices()
    }
  }, [])

  // Web Speech API Voice Recognition setup
  const initSpeechRecognition = useCallback(() => {
    if (typeof window === 'undefined') return

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSpeechError('Speech recognition is not supported in this browser. Fallback to text mode.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      setSpeechError(null)
    }

    recognition.onerror = (e: any) => {
      console.error('Speech recognition error:', e)
      if (e.error !== 'no-speech') {
        playSynthesizedSound('error')
        setState('idle')
      }
    }

    recognition.onend = () => {
      // Auto-restart if wake word listening remains enabled
      if (isWakeWordEnabled && state !== 'thinking' && state !== 'speaking') {
        try {
          recognitionRef.current?.start()
        } catch (_) {}
      } else if (!isWakeWordEnabled) {
        setState('idle')
      }
    }

    recognition.onresult = (event: any) => {
      const resultIndex = event.resultIndex
      const transcript = event.results[resultIndex][0].transcript.trim()
      const transcriptLower = transcript.toLowerCase()

      // 1. Wake word detection check
      if (isWakeWordEnabled && state === 'idle') {
        const isJarvis = transcriptLower.includes('jarvis') || transcriptLower.includes('hey jarvis')
        const isFriday = transcriptLower.includes('friday') || transcriptLower.includes('hey friday')

        if (isJarvis || isFriday) {
          const selectedAss = isFriday ? 'FRIDAY' : 'J.A.R.V.I.S.'
          setAssistant(selectedAss)
          
          playSynthesizedSound('startup')
          setState('listening')
          
          // Switch backend personality
          send({ type: 'change_personality', name: selectedAss })
          
          setChatLog((prev) => [
            ...prev,
            {
              sender: 'system',
              text: `[Wake Word Detected: ${selectedAss}]`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ])
        }
      } 
      // 2. Processing spoken command
      else if (state === 'listening') {
        playSynthesizedSound('ping')
        
        setChatLog((prev) => [
          ...prev,
          {
            sender: 'user',
            text: transcript,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          },
        ])

        // Send to WebSocket
        send({
          type: 'command',
          text: transcript,
          assistant_name: assistant,
        })
        
        setState('thinking')
      }
    }

    recognitionRef.current = recognition
  }, [isWakeWordEnabled, state, assistant, send])

  // Initialize Speech Recognition on mount and update references
  useEffect(() => {
    initSpeechRecognition()
    return () => {
      try {
        recognitionRef.current?.stop()
      } catch (_) {}
    }
  }, [initSpeechRecognition])

  // Handle manual activation
  const handleMicrophoneToggle = () => {
    if (state === 'idle') {
      try {
        window.speechSynthesis.cancel() // Stop any current talking
        playSynthesizedSound('startup')
        setState('listening')
        recognitionRef.current?.start()
      } catch (err) {
        console.warn('Failed to start recognition:', err)
      }
    } else {
      playSynthesizedSound('deactivate')
      setState('idle')
      try {
        recognitionRef.current?.stop()
      } catch (_) {}
    }
  }

  // Handle wake-word background toggle
  const toggleWakeWordMode = () => {
    const nextVal = !isWakeWordEnabled
    setIsWakeWordEnabled(nextVal)
    
    if (nextVal) {
      playSynthesizedSound('startup')
      setChatLog((prev) => [
        ...prev,
        {
          sender: 'system',
          text: 'Wake word monitoring activated ("Hey J.A.R.V.I.S." / "Hey FRIDAY").',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
      try {
        recognitionRef.current?.start()
      } catch (_) {}
    } else {
      playSynthesizedSound('deactivate')
      setChatLog((prev) => [
        ...prev,
        {
          sender: 'system',
          text: 'Wake word monitoring deactivated.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
      try {
        recognitionRef.current?.stop()
      } catch (_) {}
      setState('idle')
    }
  }

  // Handle manual text command submission
  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const query = inputText.trim()
    setInputText('')

    setChatLog((prev) => [
      ...prev,
      {
        sender: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      },
    ])

    setState('thinking')
    
    send({
      type: 'command',
      text: query,
      assistant_name: assistant,
    })
  }

  // Arc Reactor visualization parameters based on current state
  const getReactorAnimation = () => {
    switch (state) {
      case 'listening':
        return {
          scale: [1, 1.06, 1],
          transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
        }
      case 'thinking':
        return {
          scale: [1, 0.96, 1],
          transition: { duration: 0.8, repeat: Infinity, ease: 'linear' },
        }
      case 'speaking':
        return {
          scale: speakingPulseScale,
          transition: { type: 'spring', stiffness: 200, damping: 12 },
        }
      case 'idle':
      default:
        return { scale: 1 }
    }
  }

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Dynamic Visual Arc Reactor Avatar */}
      <div className="flex justify-center items-center py-4 relative">
        <motion.div
          animate={getReactorAnimation()}
          className="relative w-48 h-48 flex items-center justify-center cursor-pointer"
          onClick={handleMicrophoneToggle}
        >
          {/* Reactor glow back-layer */}
          <div
            className={`absolute inset-0 rounded-full blur-2xl opacity-40 transition-all duration-500`}
            style={{
              background: `radial-gradient(circle, ${primaryColor} 0%, transparent 70%)`,
            }}
          />

          {/* Core SVG graphic */}
          <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 filter drop-shadow-[0_0_8px_rgba(0,217,255,0.4)]">
            {/* Outer dotted calibration ring */}
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke={primaryColor}
              strokeWidth="1"
              strokeDasharray="4,6"
              className="opacity-40"
            />

            {/* Alternating concentric rings */}
            {/* Ring 1: Outer Rotating bracket segments */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{
                duration: state === 'thinking' ? 3 : state === 'listening' ? 8 : 25,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformOrigin: '100px 100px' }}
            >
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke={primaryColor}
                strokeWidth="1.5"
                strokeDasharray="40, 20, 10, 20"
                className="opacity-60"
              />
              <path d="M 100 12 L 100 18" stroke={primaryColor} strokeWidth="2" />
              <path d="M 100 182 L 100 188" stroke={primaryColor} strokeWidth="2" />
              <path d="M 12 100 L 18 100" stroke={primaryColor} strokeWidth="2" />
              <path d="M 182 100 L 188 100" stroke={primaryColor} strokeWidth="2" />
            </motion.g>

            {/* Ring 2: Counter-rotating heavy gear rings */}
            <motion.g
              animate={{ rotate: -360 }}
              transition={{
                duration: state === 'thinking' ? 2 : state === 'listening' ? 6 : 18,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformOrigin: '100px 100px' }}
            >
              <circle
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke={secondaryColor}
                strokeWidth="3"
                strokeDasharray="15, 8"
                className="opacity-50"
              />
            </motion.g>

            {/* Ring 3: Center scanner bracket */}
            <motion.g
              animate={{ rotate: state === 'thinking' ? 720 : 360 }}
              transition={{
                duration: state === 'thinking' ? 1.5 : 12,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformOrigin: '100px 100px' }}
            >
              <circle
                cx="100"
                cy="100"
                r="56"
                fill="none"
                stroke={primaryColor}
                strokeWidth="1.5"
                strokeDasharray="80, 40"
                className="opacity-80"
              />
            </motion.g>

            {/* Arc Reactor Triangular/Circular Energy Nodes */}
            <g className="opacity-90">
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="56"
                  x2="100"
                  y2="46"
                  stroke={primaryColor}
                  strokeWidth="2.5"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </g>

            {/* Central core node */}
            <circle
              cx="100"
              cy="100"
              r="34"
              fill={fillGlow}
              stroke={primaryColor}
              strokeWidth="2"
              className="opacity-70 animate-pulse"
            />

            {/* Bright inner heart of the reactor */}
            <circle
              cx="100"
              cy="100"
              r="18"
              fill="#ffffff"
              className="filter drop-shadow-[0_0_6px_#ffffff] opacity-95"
            />
          </svg>

          {/* Interactive State Overlay Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
            <span className="text-[10px] font-orbitron tracking-widest text-white/50 uppercase mt-20">
              {state}
            </span>
            <span className={`text-xs font-bold font-orbitron uppercase ${textColor}`}>
              {assistant}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Voice Controls Pane */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={handleMicrophoneToggle}
          className={`px-3 py-2 border rounded font-space-mono text-xs transition-all ${
            state === 'listening'
              ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
              : `${borderColor} ${textColor} bg-dark-panel/40 hover:bg-dark-panel/80`
          }`}
        >
          {state === 'listening' ? '🔴 STOP MICROPHONE' : '🎙️ TALK TO AI'}
        </button>

        <button
          onClick={toggleWakeWordMode}
          className={`px-3 py-2 border rounded font-space-mono text-xs transition-all ${
            isWakeWordEnabled
              ? 'bg-green-500/20 border-green-500 text-green-400'
              : 'border-white/10 text-white/60 bg-dark-panel/40 hover:bg-dark-panel/80'
          }`}
        >
          {isWakeWordEnabled ? '⚡ WAKE WORD: ON' : '💤 WAKE WORD: OFF'}
        </button>
      </div>

      {/* Speech API Error alerts */}
      {speechError && (
        <div className="p-2 border border-red-500/20 bg-red-500/10 rounded text-[10px] text-red-400 font-space-mono text-center">
          {speechError}
        </div>
      )}

      {/* Scrolling Text Terminal Interface */}
      <div className="flex-1 min-h-[160px] bg-dark-bg/60 border border-white/5 rounded-lg flex flex-col overflow-hidden backdrop-blur-sm">
        {/* Terminal Header */}
        <div className="px-3 py-2 border-b border-white/5 bg-dark-panel/30 flex items-center justify-between text-[10px] font-space-mono text-white/40">
          <span>COMMS FEED [LIVE]</span>
          <span className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            {isConnected ? 'STREAMING' : 'DISCONNECTED'}
          </span>
        </div>

        {/* Scrollable conversation logs */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 font-space-mono text-xs max-h-[220px]">
          {chatLog.length === 0 ? (
            <div className="text-white/20 text-center py-6">
              Console feed idle. Say "Hey J.A.R.V.I.S." or start typing.
            </div>
          ) : (
            chatLog.map((log, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/30">
                  <span className={log.sender === 'user' ? 'text-neon-blue' : log.sender === 'system' ? 'text-white/40' : textColor}>
                    {log.sender === 'user' ? '[USER]' : log.sender === 'system' ? '[CORE]' : `[${assistant}]`}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
                
                <div className={log.sender === 'user' ? 'text-white/80' : log.sender === 'system' ? 'text-neon-blue/60 italic' : 'text-neon-cyan'}>
                  {log.sender === 'assistant' ? (
                    <AnimatedText text={log.text} />
                  ) : (
                    log.text
                  )}
                </div>
              </div>
            ))
          )}
          <div ref={terminalEndRef} />
        </div>

        {/* Form to submit manual text command */}
        <form onSubmit={handleSendText} className="border-t border-white/5 flex bg-dark-panel/20">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Instruct ${assistant}...`}
            className="flex-1 bg-transparent px-3 py-2 outline-none font-space-mono text-xs text-white placeholder-white/20"
          />
          <button
            type="submit"
            className={`px-4 py-2 font-space-mono text-xs border-l border-white/5 ${textColor} hover:bg-dark-panel/60 transition-all`}
          >
            SEND
          </button>
        </form>
      </div>
    </div>
  )
}
