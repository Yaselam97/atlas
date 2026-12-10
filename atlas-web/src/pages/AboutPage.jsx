import { Link } from 'react-router-dom'
import AtlasWordmark from '../components/AtlasWordmark.jsx'

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--atlas-bg)', minHeight: '100vh' }}>
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '22px 32px', borderBottom: '1px solid var(--atlas-line)',
        position: 'sticky', top: 0, background: 'rgba(247,242,232,0.85)', backdropFilter: 'blur(8px)', zIndex: 10,
      }}>
        <Link to="/"><AtlasWordmark size={20} /></Link>
        <div style={{ display: 'flex', gap: 24, fontSize: 12 }}>
          <Link to="/" style={{ color: 'var(--atlas-ink-soft)' }}>Boutique</Link>
          <span style={{ color: 'var(--atlas-ink)' }}>Notre histoire</span>
        </div>
      </nav>

      <div style={{
        position: 'relative', minHeight: '70vh', overflow: 'hidden',
        background: 'linear-gradient(180deg, #1A1714 0%, #2A2520 60%, #5C3B07 100%)',
        color: '#F7F2E8', display: 'flex', alignItems: 'center', justifyContent: 'center',
        isolation: 'isolate', padding: '60px 24px',
      }}>
        <div style={{ position: 'absolute', left: '-5%', right: '-5%', bottom: 0, width: '110%', height: '70%', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', left: '50%', bottom: '30%', width: 360, height: 360, marginLeft: -180,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,239,196,0.6) 0%, rgba(139,90,15,0.25) 40%, transparent 70%)',
            filter: 'blur(15px)', zIndex: 0,
          }} />
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'rgba(247,242,232,0.12)' }} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <path d="M0,400 L0,260 L80,200 L140,240 L210,180 L300,220 L370,170 L460,210 L540,180 L620,220 L700,170 L800,210 L880,180 L1000,230 L1000,400 Z" fill="currentColor" />
          </svg>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'rgba(58,42,26,0.65)' }} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <path d="M0,400 L0,290 L100,220 L180,280 L260,180 L340,260 L420,150 L510,240 L600,200 L700,260 L800,180 L900,250 L1000,210 L1000,400 Z" fill="currentColor" />
          </svg>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: '#0E0C0A' }} viewBox="0 0 1000 400" preserveAspectRatio="none">
            <path d="M0,400 L0,340 L80,300 L160,200 L260,260 L340,120 L460,200 L560,140 L660,220 L780,160 L900,240 L1000,200 L1000,400 Z" fill="currentColor" />
          </svg>
        </div>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 800 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(255,239,196,0.7)', marginBottom: 32 }}>
            <span style={{ width: 28, height: 1, background: 'var(--atlas-gold)', opacity: 0.5 }} />
            Notre histoire
            <span style={{ width: 28, height: 1, background: 'var(--atlas-gold)', opacity: 0.5 }} />
          </div>
          <h1 className="atlas-display" style={{ fontSize: 'clamp(48px, 9vw, 96px)', lineHeight: 1, margin: '0 0 24px' }}>
            Une boutique<br />née d'une promesse.
          </h1>
          <p className="atlas-display" style={{ fontSize: 'clamp(18px, 3vw, 28px)', color: 'rgba(247,242,232,0.8)', lineHeight: 1.3, margin: 0 }}>
            Apporter au Maroc les vrais produits d'Europe — sans détours, sans intermédiaires, sans excuses.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, padding: '80px 32px', maxWidth: 1100, margin: '0 auto', borderBottom: '1px solid var(--atlas-gold-line)' }}>
        {[
          { num: '15j', label: 'Entre commande et livraison' },
          { num: '5',   label: 'Langues parlées' },
          { num: '2×',  label: 'Départs par mois' },
          { num: '100%', label: 'Produits authentiques EU' },
        ].map(s => (
          <div key={s.num}>
            <div className="atlas-display" style={{ fontSize: 48, lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
            <div style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--atlas-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <section style={{ padding: '80px 32px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="atlas-eyebrow" style={{ marginBottom: 24 }}>
          <span style={{ color: 'var(--atlas-gold)', fontFamily: 'var(--atlas-mono)', marginRight: 10 }}>03</span>
          Notre engagement
        </div>
        <h2 className="atlas-display" style={{ fontSize: 'clamp(34px, 5vw, 48px)', lineHeight: 1.05, margin: '0 0 56px' }}>Trois choses, et seulement trois.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 40 }}>
          {[
            { n: 'i.', t: 'Vrais produits', b: 'Pas de copies. Action, Primark, NUXE, L\u2019Oréal — origine garantie.' },
            { n: 'ii.', t: 'Prix d\u2019origine', b: 'Le prix que vous voyez est le prix que nous payons, plus une marge transparente.' },
            { n: 'iii.', t: 'Rythme régulier', b: 'Le 5 et le 20. Deux fois par mois, quoi qu\u2019il arrive.' },
          ].map(v => (
            <div key={v.n}>
              <div className="atlas-display" style={{ fontSize: 48, color: 'var(--atlas-gold)', lineHeight: 1, marginBottom: 14 }}>{v.n}</div>
              <div className="atlas-display" style={{ fontSize: 22, marginBottom: 12 }}>{v.t}</div>
              <div style={{ fontSize: 14, color: 'var(--atlas-ink-soft)', lineHeight: 1.6 }}>{v.b}</div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ textAlign: 'center', padding: '60px 32px 100px' }}>
        <Link to="/" className="atlas-btn atlas-btn-primary" style={{ padding: '14px 28px', textDecoration: 'none' }}>
          Découvrir la boutique →
        </Link>
      </div>
    </div>
  )
}