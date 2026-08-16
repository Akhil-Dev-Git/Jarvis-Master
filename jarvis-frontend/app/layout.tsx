import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'J.A.R.V.I.S. - Futuristic AI Assistant',
  description: 'Premium holographic AI assistant inspired by Tony Stark\'s J.A.R.V.I.S.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark-bg text-white font-space-mono">
        {children}
      </body>
    </html>
  )
}
