import { useEffect, useState, useRef } from 'react'

/**
 * Hook for managing sound effects and audio playback
 */
export const useAudio = (audioUrl: string, autoPlay = false) => {
  const [audio] = useState(() => {
    if (typeof Audio !== 'undefined') {
      return new Audio(audioUrl)
    }
    return null
  })

  useEffect(() => {
    if (autoPlay && audio) {
      audio.play().catch(err => console.warn('Audio playback failed:', err))
    }
  }, [audio, autoPlay])

  const play = () => {
    if (audio) {
      audio.currentTime = 0
      audio.play().catch(err => console.warn('Audio playback failed:', err))
    }
  }

  const stop = () => {
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
  }

  return { play, stop }
}

/**
 * Hook for managing WebSocket connection
 */
export const useWebSocket = (url: string) => {
  const [isConnected, setIsConnected] = useState(false)
  const [lastMessage, setLastMessage] = useState<any>(null)
  const ws = useRef<WebSocket | null>(null)

  useEffect(() => {
    ws.current = new WebSocket(url)

    ws.current.onopen = () => setIsConnected(true)
    ws.current.onclose = () => setIsConnected(false)
    ws.current.onmessage = event => setLastMessage(JSON.parse(event.data))

    return () => {
      if (ws.current) {
        ws.current.close()
      }
    }
  }, [url])

  const send = (data: any) => {
    if (ws.current && isConnected) {
      ws.current.send(JSON.stringify(data))
    }
  }

  return { isConnected, lastMessage, send }
}
