import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { ATLAS_BRANDS } from '../data/products.js'
import { nextCycles, formatCycleDate } from '../data/cycles.js'

// ── PulseDot ──────────────────────────────────────────────────────────────
export function PulseDot({ color = 'var(--atlas-gold)', size = 8 }) {
  return (
    <span className="atlas-pulse" style={{ '--pulse-color': color, '--pulse-size': size + 'px' }}>
      <span className="atlas-pulse-ring" />
      <span className="atlas-pulse-core" />
    </span>
  )
}

// ── BrandMarquee ──────────────────────────────────────────────────────────
export function BrandMarquee({ items = ATLAS_BRANDS, speed = 50, accent = false, height = 36 }) {
  const list = items.concat(items)
  return (
    <div className={'atlas-marquee' + (accent ? ' atlas-marquee-accent' : '')} style={{ height }}>
      <div className="atlas-marquee-track" style={{ animationDuration: `${speed}s` }}>
        {list.map((it, i) => (
          <span key={i} className="atlas-marquee-item">
            <span className="atlas-marquee-text">{it}</span>
            <span className="atlas-marquee-dot">·</span>
          </span>
        ))}
      </div>
      <div className="atlas-marquee-fade atlas-marquee-fade-l" />
      <div className="atlas-marquee-fade atlas-marquee-fade-r" />
    </div>
  )
}

// ── LangSwitch ────────────────────────────────────────────────────────────
const LANGS = [
  { code: 'fr', label: 'FR' }, { code: 'it', label: 'IT' },
  { code: 'es', label: 'ES' }, { code: 'en', label: 'EN' }, { code: 'ar', label: 'ع' },
]
export function LangSwitch({ compact = false }) {
  const { lang, setLang } = useLang()
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {LANGS.map(l => (
        <button key={l.code}
          className={'atlas-lang' + (lang === l.code ? ' active' : '')}
          onClick={() => setLang(l.code)}
          style={compact ? { padding: '4px 9px', fontSize: 10 } : undefined}>
          {l.label}
        </button>
      ))}
    </div>
  )
}

// ── ShipmentHero ──────────────────────────────────────────────────────────
export function ShipmentHero({ variant = 'mobile' }) {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const cycles = nextCycles()
  const desktop = variant === 'desktop'

  return (
    <div style={{
      background: 'var(--atlas-surface)', borderRadius: 'var(--atlas-r-l)',
      padding: desktop ? '32px 40px' : '18px 18px 16px',
      marginBottom: 16,
      display: desktop ? 'flex' : 'block', alignItems: 'center', justifyContent: 'space-between', gap: 24,
      position: 'relative', overflow: 'hidden',
    }}>
      {desktop && <div style={{ position: 'absolute', top: 0, left: 32, right: 32, height: 1, background: 'var(--atlas-gold-line)' }} />}
      <div>
        <div className="atlas-eyebrow" style={{ marginBottom: desktop ? 10 : 12 }}>{T.nextShip}</div>
        {desktop && (
          <div className="atlas-display" style={{ fontSize: 32, color: 'var(--atlas-ink)', maxWidth: 420 }}>{T.tagline}</div>
        )}
      </div>
      <div style={{ display: desktop ? 'flex' : 'grid', gridTemplateColumns: desktop ? undefined : '1fr 1fr', gap: desktop ? 14 : 10 }}>
        {cycles.map((c, i) => <CycleCard key={i} c={c} lang={lang} primary={i === 0} desktop={desktop} />)}
      </div>
    </div>
  )
}

function CycleCard({ c, lang, primary, desktop }) {
  const T = ATLAS_I18N[lang]
  return (
    <div style={{
      background: primary ? 'var(--atlas-paper)' : 'transparent',
      border: `1px solid ${primary ? 'var(--atlas-gold-line)' : 'var(--atlas-line)'}`,
      borderRadius: 'var(--atlas-r)',
      padding: desktop ? '18px 22px' : '12px 14px',
      textAlign: 'center', minWidth: desktop ? 160 : 'auto', position: 'relative',
    }}>
      {primary && (
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--atlas-gold)', color: '#FAEFCF',
          fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase',
          padding: '3px 10px', borderRadius: 'var(--atlas-r-pill)', fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          <PulseDot color="#FAEFCF" size={5} />{T.next}
        </div>
      )}
      <div className="atlas-display atlas-mono-num" style={{ fontSize: desktop ? 56 : 36, lineHeight: 1, marginTop: desktop ? 6 : 2 }}>
        {c.days}
        <span style={{ fontFamily: 'var(--atlas-ui)', fontSize: desktop ? 16 : 13, color: 'var(--atlas-muted)', marginLeft: 2, fontWeight: 400 }}>{T.days}</span>
      </div>
      <div style={{ fontSize: desktop ? 12 : 11, color: 'var(--atlas-muted)', marginTop: 6 }}>
        {T.cycleLeft} {formatCycleDate(c.date, lang)}
      </div>
    </div>
  )
}

// ── CategoryChips ─────────────────────────────────────────────────────────
export function CategoryChips({ active, onChange }) {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const cats = [
    { id: 'all', label: T.catAll }, { id: 'beauty', label: T.catBeauty },
    { id: 'home', label: T.catHome }, { id: 'fashion', label: T.catFashion },
  ]
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {cats.map(c => (
        <button key={c.id} className={'atlas-chip' + (active === c.id ? ' active' : '')} onClick={() => onChange(c.id)}>{c.label}</button>
      ))}
    </div>
  )
}

// ── CartButton ────────────────────────────────────────────────────────────
export function CartButton({ count, onClick, size = 'md' }) {
  const small = size === 'sm'
  return (
    <button
      onClick={onClick}
      data-atlas-cart
      style={{
        position: 'relative',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: small ? 32 : 40, height: small ? 32 : 40,
        borderRadius: '50%',
        background: count > 0 ? 'var(--atlas-ink)' : 'transparent',
        color: count > 0 ? '#F7F2E8' : 'var(--atlas-ink)',
        border: '1px solid ' + (count > 0 ? 'var(--atlas-ink)' : 'var(--atlas-line-m)'),
        cursor: 'pointer',
        transition: 'all 200ms',
      }}
    >
      <svg width={small ? 14 : 17} height={small ? 14 : 17} viewBox="0 0 16 16" fill="none">
        <path d="M2.5 3.5h2L6 11h7l1.5-6H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="13.5" r="0.9" fill="currentColor" />
        <circle cx="12" cy="13.5" r="0.9" fill="currentColor" />
      </svg>
      {count > 0 && (
        <span style={{
          position: 'absolute', top: -4, right: -4,
          minWidth: 18, height: 18, padding: '0 5px',
          background: 'var(--atlas-gold)', color: '#F7F2E8', borderRadius: 999,
          fontSize: 10, fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid var(--atlas-bg)', fontVariantNumeric: 'tabular-nums',
        }}>{count}</span>
      )}
    </button>
  )
}