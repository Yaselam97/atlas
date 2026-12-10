import { Link } from 'react-router-dom'
import AtlasWordmark from '../components/AtlasWordmark.jsx'

export default function NotFoundPage() {
  const stars = Array.from({ length: 40 }, () => ({
    left: Math.random() * 100, top: Math.random() * 60, scale: 0.6 + Math.random() * 0.8, delay: Math.random() * 3,
  }))

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      background: 'linear-gradient(180deg, #1A1714 0%, #2A2520 50%, #5C3B07 100%)',
      color: '#F7F2E8', position: 'relative', overflow: 'hidden',
    }}>
      <nav style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '22px 32px', zIndex: 5 }}>
        <Link to="/"><AtlasWordmark size={18} color="#F7F2E8" /></Link>
        <Link to="/about" style={{ color: 'rgba(247,242,232,0.7)', fontSize: 12 }}>Notre histoire</Link>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 40px', position: 'relative', zIndex: 2 }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          {stars.map((s, i) => (
            <span key={i} style={{
              position: 'absolute', left: s.left + '%', top: s.top + '%',
              width: 2, height: 2, borderRadius: '50%', background: '#F7F2E8',
              boxShadow: '0 0 4px rgba(247,242,232,0.7)', transform: `scale(${s.scale})`,
              animation: `atlas-pulse-dot 3s ease-in-out ${s.delay}s infinite`,
            }} />
          ))}
        </div>

        <div style={{ textAlign: 'center', maxWidth: 600 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(255,239,196,0.65)', marginBottom: 28 }}>
            <span style={{ width: 28, height: 1, background: 'var(--atlas-gold)', opacity: 0.5 }} />
            Page introuvable
            <span style={{ width: 28, height: 1, background: 'var(--atlas-gold)', opacity: 0.5 }} />
          </div>
          <div className="atlas-display" style={{ fontSize: 'clamp(120px, 22vw, 200px)', lineHeight: 1, marginBottom: 12, filter: 'drop-shadow(0 8px 24px rgba(247,242,232,0.15))' }}>404</div>
          <h1 className="atlas-display" style={{ fontSize: 'clamp(24px, 4vw, 36px)', lineHeight: 1.15, margin: '0 0 16px' }}>Cette page s'est perdue dans la traversée.</h1>
          <p style={{ fontSize: 15, color: 'rgba(247,242,232,0.7)', lineHeight: 1.6, margin: '0 0 36px' }}>
            Il arrive qu'un colis prenne le mauvais chemin. Mais ATLAS reste, fidèle, deux fois par mois.
          </p>
          <Link to="/" className="atlas-btn atlas-btn-gold" style={{ textDecoration: 'none', padding: '14px 24px' }}>Retour à la boutique</Link>
        </div>
      </div>
    </div>
  )
}