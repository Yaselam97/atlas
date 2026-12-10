import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'

// ── Fly-to-cart animation ─────────────────────────────────────────────────
function animateFlyToCart(srcEl, palette) {
  try {
    const target = document.querySelector('[data-atlas-cart]')
    if (!target) return
    const srcRect = srcEl.getBoundingClientRect()
    const tgtRect = target.getBoundingClientRect()
    const dx = (tgtRect.left + tgtRect.width / 2) - (srcRect.left + srcRect.width / 2)
    const dy = (tgtRect.top + tgtRect.height / 2) - (srcRect.top + srcRect.height / 2)

    const ghost = document.createElement('div')
    ghost.textContent = '+1'
    Object.assign(ghost.style, {
      position: 'fixed',
      left: srcRect.left + 'px',
      top: srcRect.top + 'px',
      width: srcRect.width + 'px',
      height: srcRect.height + 'px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--atlas-ink)',
      color: '#F7F2E8',
      borderRadius: '8px',
      fontFamily: "'Outfit', sans-serif",
      fontWeight: '500',
      fontSize: '13px',
      pointerEvents: 'none',
      zIndex: '9999',
      transition: 'transform 700ms cubic-bezier(.45,.05,.55,.95), opacity 700ms ease-out',
      transform: 'translate(0,0) scale(1)',
      opacity: '1',
    })
    document.body.appendChild(ghost)

    requestAnimationFrame(() => {
      ghost.style.transform = `translate(${dx}px, ${dy}px) scale(0.15)`
      ghost.style.opacity = '0'
    })
    setTimeout(() => ghost.remove(), 760)

    // pop the cart icon
    target.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }],
      { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }
    )
  } catch (e) { /* no-op */ }
}

// ── SVG product glyphs ────────────────────────────────────────────────────
function ProductGlyph({ kind, color }) {
  const c = color
  const wrap = { filter: `drop-shadow(0 4px 8px rgba(0,0,0,0.18))`, position: 'relative', zIndex: 3 }
  switch (kind) {
    case 'spray': return (
      <svg viewBox="0 0 60 60" width="55%" height="55%" style={wrap}>
        <rect x="22" y="8" width="11" height="4" rx="1" fill={c} opacity="0.85" />
        <path d="M22 12 L18 18 L18 26 L23 26 L23 18 Z" fill={c} opacity="0.75" />
        <rect x="20" y="26" width="20" height="28" rx="2" fill={c} />
        <rect x="22" y="36" width="16" height="10" rx="1" fill="#fff" opacity="0.35" />
      </svg>
    )
    case 'cream': return (
      <svg viewBox="0 0 60 60" width="60%" height="60%" style={wrap}>
        <rect x="14" y="16" width="32" height="6" rx="2" fill={c} />
        <rect x="13" y="22" width="34" height="28" rx="3" fill={c} opacity="0.85" />
        <rect x="18" y="30" width="24" height="14" rx="2" fill="#fff" opacity="0.3" />
      </svg>
    )
    case 'serum': return (
      <svg viewBox="0 0 60 60" width="52%" height="60%" style={wrap}>
        <rect x="26" y="6" width="8" height="3" rx="0.5" fill={c} opacity="0.9" />
        <rect x="24" y="9" width="12" height="5" rx="1" fill={c} />
        <path d="M22 14 L22 50 Q22 54 26 54 L34 54 Q38 54 38 50 L38 14 Z" fill={c} opacity="0.85" />
        <rect x="25" y="22" width="10" height="22" rx="1" fill="#fff" opacity="0.25" />
      </svg>
    )
    case 'candle': return (
      <svg viewBox="0 0 60 60" width="55%" height="55%" style={wrap}>
        <path d="M30 8 Q32 12 30 15 Q28 12 30 8 Z" fill="#FFC857" />
        <line x1="30" y1="15" x2="30" y2="20" stroke={c} strokeWidth="1" opacity="0.7" />
        <rect x="14" y="20" width="32" height="32" rx="3" fill={c} />
        <rect x="18" y="28" width="24" height="18" rx="2" fill="#fff" opacity="0.25" />
      </svg>
    )
    case 'towel': return (
      <svg viewBox="0 0 60 60" width="60%" height="55%" style={wrap}>
        <rect x="10" y="14" width="40" height="9" rx="2" fill={c} opacity="0.6" />
        <rect x="10" y="24" width="40" height="9" rx="2" fill={c} opacity="0.8" />
        <rect x="10" y="34" width="40" height="9" rx="2" fill={c} />
      </svg>
    )
    case 'diffuser': return (
      <svg viewBox="0 0 60 60" width="55%" height="55%" style={wrap}>
        <line x1="22" y1="6" x2="28" y2="32" stroke={c} strokeWidth="1.2" opacity="0.8" />
        <line x1="28" y1="4" x2="30" y2="32" stroke={c} strokeWidth="1.2" opacity="0.7" />
        <line x1="34" y1="6" x2="32" y2="32" stroke={c} strokeWidth="1.2" opacity="0.8" />
        <line x1="40" y1="8" x2="34" y2="32" stroke={c} strokeWidth="1.2" opacity="0.6" />
        <rect x="20" y="30" width="20" height="22" rx="2" fill={c} />
      </svg>
    )
    case 'tee': return (
      <svg viewBox="0 0 60 60" width="62%" height="55%" style={wrap}>
        <path d="M14 18 L20 12 L26 12 Q30 16 34 12 L40 12 L46 18 L43 24 L40 22 L40 48 L20 48 L20 22 L17 24 Z" fill={c} />
      </svg>
    )
    case 'dress': return (
      <svg viewBox="0 0 60 60" width="55%" height="60%" style={wrap}>
        <path d="M22 10 L26 8 Q30 11 34 8 L38 10 L40 16 L34 18 L40 50 L20 50 L26 18 L20 16 Z" fill={c} />
      </svg>
    )
    case 'sweater': return (
      <svg viewBox="0 0 60 60" width="60%" height="55%" style={wrap}>
        <path d="M12 22 L20 14 L40 14 L48 22 L44 28 L42 26 L42 46 L18 46 L18 26 L16 28 Z" fill={c} />
        <line x1="22" y1="32" x2="38" y2="32" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
        <line x1="22" y1="36" x2="38" y2="36" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
      </svg>
    )
    default: return null
  }
}

// ── ProductThumb ──────────────────────────────────────────────────────────
export function ProductThumb({ product, variant = 'square' }) {
  const wide = variant === 'wide'
  const small = variant === 'small'
  const catColor = { beauty: '#5C3B07', home: '#3A2A1A', fashion: '#4A2E2A' }[product.cat]
  const cover = product.images && product.images.length > 0 ? product.images[0] : null

  return (
    <div className={`atlas-thumb atlas-c-${product.cat}${wide ? ' atlas-thumb-wide' : ''}`}>
      {cover ? (
        <img
          src={cover}
          alt={product.brand}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', zIndex: 2,
          }}
        />
      ) : product.kind ? (
        <ProductGlyph kind={product.kind} color={catColor} />
      ) : (
        <div className={'atlas-thumb-mono' + (small ? ' atlas-thumb-mono-sm' : '')}>
          {product.monogram || product.brand?.[0] || '?'}
        </div>
      )}
      <div className={'atlas-thumb-tag' + (small ? ' atlas-thumb-tag-sm' : '')}>
        <span>{product.brand}</span>
        {!small && <span>EU</span>}
      </div>
    </div>
  )
}

function PlusGlyph() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
      <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

// ── ProductCard ───────────────────────────────────────────────────────────
export default function ProductCard({ product, cart, variant = 'mobile', index = 0, onOpen }) {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const isRtl = lang === 'ar'
  const inCart = cart.items.find(i => i.id === product.id)
  const name = product.name[lang] || product.name.fr
  const desc = product.desc[lang] || product.desc.fr
  const lowStock = product.stock > 0 && product.stock <= 10
  const stockLine = product.stock === 0
    ? T.soldOut
    : lowStock
      ? `${T.lowStock} ${product.stock}`
      : T.inStock

  const stop = (e) => e.stopPropagation()
  const open = () => onOpen && onOpen(product.id)
  const catLabel = T['cat' + product.cat[0].toUpperCase() + product.cat.slice(1)]

  const onAdd = (e) => {
    animateFlyToCart(e.currentTarget)
    cart.add(product)
  }

  if (variant === 'desktop') {
    return (
      <div
        className="atlas-card atlas-anim-fade-up"
        style={{
          padding: 14, display: 'flex', flexDirection: 'column', gap: 12,
          animationDelay: `${index * 60}ms`,
          cursor: onOpen ? 'pointer' : 'default',
        }}
        onClick={open}
      >
        <ProductThumb product={product} variant="wide" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{catLabel}</div>
          <div style={{
            fontSize: 9,
            color: lowStock ? 'var(--atlas-warm)' : 'var(--atlas-muted)',
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>{stockLine}</div>
        </div>
        <div>
          <div className="atlas-display" style={{ fontSize: 18, marginBottom: 4, lineHeight: 1.2 }}>{name}</div>
          <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{desc}</div>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto',
        }} onClick={stop}>
          <div className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>
            €{product.price.toFixed(2)}
          </div>
          {inCart ? (
            <div className="atlas-qty">
              <button onClick={() => cart.setQty(product.id, inCart.qty - 1)}>−</button>
              <span className="atlas-qty-val">{inCart.qty}</span>
              <button onClick={() => cart.setQty(product.id, inCart.qty + 1)}>+</button>
            </div>
          ) : (
            <button
              className="atlas-btn atlas-btn-primary"
              onClick={onAdd}
              disabled={product.stock === 0}
            >
              <PlusGlyph /> {T.addToCart}
            </button>
          )}
        </div>
      </div>
    )
  }

  // mobile
  return (
    <div
      className="atlas-card atlas-anim-fade-up"
      style={{
        padding: 12, display: 'flex', gap: 12,
        animationDelay: `${index * 50}ms`,
        direction: isRtl ? 'rtl' : 'ltr',
        cursor: onOpen ? 'pointer' : 'default',
      }}
      onClick={open}
    >
      <div style={{ flexShrink: 0, width: 92, height: 92 }}>
        <ProductThumb product={product} variant="small" />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{catLabel}</div>
          <div style={{
            fontSize: 9,
            color: lowStock ? 'var(--atlas-warm)' : 'var(--atlas-muted)',
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>{stockLine}</div>
        </div>
        <div className="atlas-display" style={{ fontSize: 15, margin: '4px 0 2px', lineHeight: 1.25 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--atlas-muted)', marginBottom: 'auto' }}>{desc}</div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8,
        }} onClick={stop}>
          <div className="atlas-display atlas-mono-num" style={{ fontSize: 18 }}>
            €{product.price.toFixed(2)}
          </div>
          {inCart ? (
            <div className="atlas-qty">
              <button onClick={() => cart.setQty(product.id, inCart.qty - 1)}>−</button>
              <span className="atlas-qty-val">{inCart.qty}</span>
              <button onClick={() => cart.setQty(product.id, inCart.qty + 1)}>+</button>
            </div>
          ) : (
            <button
              className="atlas-btn atlas-btn-primary"
              style={{ padding: '7px 12px', fontSize: 12 }}
              onClick={onAdd}
              disabled={product.stock === 0}
            >
              <PlusGlyph /> {T.addToCart}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}