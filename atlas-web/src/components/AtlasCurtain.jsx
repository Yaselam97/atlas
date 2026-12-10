import { useState, useEffect } from 'react'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'

export default function AtlasCurtain() {
  const { lang } = useLang()
  const [phase, setPhase] = useState(sessionStorage.getItem('atlas-curtain-seen') ? 'done' : 'play')
  const [lifted, setLifted] = useState(false)

  useEffect(() => {
    if (phase === 'done') return
    const liftT = setTimeout(() => setLifted(true), 4200)
    const doneT = setTimeout(() => {
      setPhase('done')
      sessionStorage.setItem('atlas-curtain-seen', '1')
    }, 4900)
    return () => { clearTimeout(liftT); clearTimeout(doneT) }
  }, [phase])

  if (phase === 'done') return null

  const T = ATLAS_I18N[lang] || ATLAS_I18N.fr
  const skip = () => { setLifted(true); setTimeout(() => { setPhase('done'); sessionStorage.setItem('atlas-curtain-seen', '1') }, 600) }

  return (
    <div onClick={skip} className={'atlas-cine' + (lifted ? ' atlas-cine-lift' : '')}>
      <div className="atlas-cine-sky">
        <div className="atlas-cine-stars">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="atlas-cine-star" style={{
              '--x': Math.random() * 100 + '%',
              '--y': Math.random() * 70 + '%',
              '--s': (0.6 + Math.random() * 0.8).toFixed(2),
              '--d': (Math.random() * 3).toFixed(2) + 's',
            }} />
          ))}
        </div>
        <div className="atlas-cine-sun" />
      </div>

      <svg className="atlas-cine-mt atlas-cine-mt-far" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <path d="M0,400 L0,260 L80,200 L140,240 L210,180 L300,220 L370,170 L460,210 L540,180 L620,220 L700,170 L800,210 L880,180 L1000,230 L1000,400 Z" fill="currentColor" />
      </svg>
      <svg className="atlas-cine-mt atlas-cine-mt-mid" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <path d="M0,400 L0,290 L100,220 L180,280 L260,180 L340,260 L420,150 L510,240 L600,200 L700,260 L800,180 L900,250 L1000,210 L1000,400 Z" fill="currentColor" />
      </svg>
      <svg className="atlas-cine-mt atlas-cine-mt-near" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="atlasMtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A1714" />
            <stop offset="60%" stopColor="#0E0C0A" />
            <stop offset="100%" stopColor="#000" />
          </linearGradient>
        </defs>
        <path d="M0,400 L0,340 L80,300 L160,200 L260,260 L340,120 L460,200 L560,140 L660,220 L780,160 L900,240 L1000,200 L1000,400 Z" fill="url(#atlasMtGrad)" />
      </svg>

      <div className="atlas-cine-stage">
        <div className="atlas-cine-eyebrow">
          <span className="atlas-cine-rule" /><span>Boutique · 2025</span><span className="atlas-cine-rule" />
        </div>
        <div className="atlas-cine-letters">
          {'ATLAS'.split('').map((l, i) => <span key={i} className="atlas-cine-letter" style={{ '--i': i }}>{l}</span>)}
        </div>
        <div className="atlas-cine-rule-gold" />
        <div className="atlas-cine-tagline">{T.tagline}</div>
        <div className="atlas-cine-dates">
          <span className="atlas-cine-date">LE 5</span>
          <span className="atlas-cine-pulse" />
          <span className="atlas-cine-date">LE 20</span>
        </div>
      </div>

      <div className="atlas-cine-skip">tap to enter</div>
    </div>
  )
}