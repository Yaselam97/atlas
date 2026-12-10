import { useState, useRef } from 'react'

export default function PromoVideo() {
  const [recording, setRecording] = useState(false)
  const stageRef = useRef(null)

  const record = async () => {
    setRecording(true)
    try {
      // Chiede il permesso di catturare lo schermo
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 30 },
        audio: false,
      })
      const chunks = []
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' })
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data)
      recorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop())
        const blob = new Blob(chunks, { type: 'video/webm' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'atlas-promo.webm'
        a.click()
        URL.revokeObjectURL(url)
        setRecording(false)
      }
      recorder.start()
      setTimeout(() => recorder.stop(), 25000)
    } catch (e) {
      console.error(e); setRecording(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#000', position: 'relative' }}>
      <button
        onClick={record}
        disabled={recording}
        style={{
          position: 'fixed', top: 16, right: 16, zIndex: 100,
          padding: '10px 18px', borderRadius: 999,
          background: recording ? 'var(--atlas-warm)' : 'var(--atlas-gold)',
          color: '#fff', border: 'none', cursor: 'pointer',
          fontFamily: 'Outfit', fontSize: 13, fontWeight: 500,
        }}
      >
        {recording ? '● Registrazione in corso (25s)…' : '📹 Télécharger la vidéo (.webm)'}
      </button>
      <div ref={stageRef}>
        {/* qui dentro mettere il video promo (scene Intro, Cadence, Product, Languages, Closing) */}
      </div>
    </div>
  )
}