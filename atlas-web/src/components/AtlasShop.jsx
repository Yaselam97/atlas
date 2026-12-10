import { ATLAS_I18N, nextCycles, formatCycleDate } from '../data';
import { PulseDot } from './AtlasMotion';

// atlas-shop.jsx — UI components for the Atlas Shop redesign
// Renders in two variants: 'mobile' (1-col, dense) and 'desktop' (3-col grid).
// All translation strings come from ATLAS_I18N; all products from ATLAS_PRODUCTS.

// ── Atlas wordmark — animated (wind sway + gold shimmer + dust + hover) ──
function AtlasWordmark({ size = 22, color = 'var(--atlas-ink)', sub, animated = true }) {
  const cls = 'atlas-display atlas-wm' + (animated ? ' atlas-wm-animated' : '');
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      <div className={cls} style={{
        fontSize: size,
        '--wm-base': color,
        '--wm-flash': 'var(--atlas-gold)',
        letterSpacing: '0.32em',
        paddingLeft: '0.32em', // optical balance
      }}>
        {animated && (
          <span className="atlas-wm-air" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={'d' + i} className="atlas-wm-dust" style={{ '--p': i, '--n': 7 }}/>
            ))}
            <span className="atlas-wm-wisp atlas-wm-wisp-1" aria-hidden="true"/>
            <span className="atlas-wm-wisp atlas-wm-wisp-2" aria-hidden="true"/>
          </span>
        )}
        {'ATLAS'.split('').map((l, i) => (
          <span key={i} className="atlas-wm-letter" style={{ '--i': i }}>{l}</span>
        ))}
      </div>
      {sub && (
        <div style={{
          marginTop: 4, fontSize: Math.max(8, size * 0.4),
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--atlas-muted)', fontWeight: 500,
        }}>{sub}</div>
      )}
    </div>
  );
}

// ── Language switcher ──────────────────────────────────────────────────────
const LANGS = [
  { code: 'fr', label: 'FR' },
  { code: 'it', label: 'IT' },
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'ع' },
];
function LangSwitch({ lang, onChange, compact = false }) {
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {LANGS.map(l => (
        <button
          key={l.code}
          className={'atlas-lang' + (lang === l.code ? ' active' : '')}
          onClick={() => onChange(l.code)}
          style={compact ? { padding: '4px 9px', fontSize: 10 } : undefined}
        >{l.label}</button>
      ))}
    </div>
  );
}

// ── Product thumbnail (placeholder) ────────────────────────────────────────
function ProductThumb({ product, variant = 'square' }) {
  const wide = variant === 'wide';
  const small = variant === 'small';
  return (
    <div className={`atlas-thumb atlas-c-${product.cat}${wide ? ' atlas-thumb-wide' : ''}`}>
      <div className={'atlas-thumb-mono' + (small ? ' atlas-thumb-mono-sm' : '')}>{product.monogram}</div>
      <div className={'atlas-thumb-tag' + (small ? ' atlas-thumb-tag-sm' : '')}>
        <span>{product.brand}</span>
        {!small && <span>EU</span>}
      </div>
    </div>
  );
}

// ── Shipping cycle hero ────────────────────────────────────────────────────
function ShipmentHero({ lang, variant = 'mobile' }) {
  const T = ATLAS_I18N[lang];
  const cycles = nextCycles();
  const isRtl = lang === 'ar';

  if (variant === 'desktop') {
    return (
      <div style={{
        background: 'var(--atlas-surface)',
        borderRadius: 'var(--atlas-r-l)',
        padding: '32px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* subtle gold rule */}
        <div style={{
          position: 'absolute', top: 0, left: 32, right: 32, height: 1,
          background: 'var(--atlas-gold-line)',
        }}/>
        <div>
          <div className="atlas-eyebrow" style={{ marginBottom: 10 }}>{T.nextShip}</div>
          <div className="atlas-display" style={{ fontSize: 32, color: 'var(--atlas-ink)', maxWidth: 420 }}>
            {T.tagline}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {cycles.map((c, i) => (
            <CycleCard key={i} c={c} lang={lang} primary={i === 0} variant="desktop" />
          ))}
        </div>
      </div>
    );
  }

  // mobile
  return (
    <div style={{
      background: 'var(--atlas-surface)',
      borderRadius: 'var(--atlas-r-l)',
      padding: '18px 18px 16px',
      marginBottom: 16,
      position: 'relative', overflow: 'hidden',
    }}>
      <div className="atlas-eyebrow" style={{ marginBottom: 12, textAlign: isRtl ? 'right' : 'left' }}>{T.nextShip}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {cycles.map((c, i) => <CycleCard key={i} c={c} lang={lang} primary={i === 0} variant="mobile" />)}
      </div>
    </div>
  );
}

function CycleCard({ c, lang, primary, variant }) {
  const T = ATLAS_I18N[lang];
  const isDesktop = variant === 'desktop';
  return (
    <div style={{
      background: primary ? 'var(--atlas-paper)' : 'transparent',
      border: `1px solid ${primary ? 'var(--atlas-gold-line)' : 'var(--atlas-line)'}`,
      borderRadius: 'var(--atlas-r)',
      padding: isDesktop ? '18px 22px' : '12px 14px',
      textAlign: 'center',
      minWidth: isDesktop ? 160 : 'auto',
      position: 'relative',
    }}>
      {primary && (
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--atlas-gold)', color: '#FAEFCF',
          fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase',
          padding: '3px 10px', borderRadius: 'var(--atlas-r-pill)', fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          <PulseDot color="#FAEFCF" size={5}/>
          {T.next}
        </div>
      )}
      <div className="atlas-display atlas-mono-num" style={{
        fontSize: isDesktop ? 56 : 36, color: 'var(--atlas-ink)',
        lineHeight: 1, marginTop: isDesktop ? 6 : 2,
      }}>
        {c.days}
        <span style={{
          fontFamily: 'var(--atlas-ui)', fontSize: isDesktop ? 16 : 13,
          color: 'var(--atlas-muted)', marginLeft: 2, fontWeight: 400,
        }}>{T.days}</span>
      </div>
      <div style={{
        fontSize: isDesktop ? 12 : 11, color: 'var(--atlas-muted)',
        marginTop: 6, letterSpacing: '0.04em',
      }}>
        {T.cycleLeft} {formatCycleDate(c.date, lang)}
      </div>
    </div>
  );
}

// ── Category chips ─────────────────────────────────────────────────────────
function CategoryChips({ lang, active, onChange }) {
  const T = ATLAS_I18N[lang];
  const cats = [
    { id: 'all',     label: T.catAll },
    { id: 'beauty',  label: T.catBeauty },
    { id: 'home',    label: T.catHome },
    { id: 'fashion', label: T.catFashion },
  ];
  return (
    <div style={{
      display: 'flex', gap: 8, flexWrap: 'wrap',
    }}>
      {cats.map(c => (
        <button
          key={c.id}
          className={'atlas-chip' + (active === c.id ? ' active' : '')}
          onClick={() => onChange(c.id)}
        >{c.label}</button>
      ))}
    </div>
  );
}

// ── Product card ────────────────────────────────────────────────────────────
// variant: 'mobile' (horizontal) | 'desktop' (vertical)
function ProductCard({ product, lang, cart, variant, index = 0, onOpen }) {
  const T = ATLAS_I18N[lang];
  const isRtl = lang === 'ar';
  const inCart = cart.items.find(i => i.id === product.id);
  const name = product.name[lang] || product.name.fr;
  const desc = product.desc[lang] || product.desc.fr;
  const lowStock = product.stock > 0 && product.stock <= 10;

  const stockLine = product.stock === 0
    ? T.soldOut
    : lowStock
      ? `${T.lowStock} ${product.stock}`
      : T.inStock;

  // Stop the add/qty buttons from triggering open.
  const stop = (e) => e.stopPropagation();
  const open = () => onOpen && onOpen(product.id);

  if (variant === 'desktop') {
    return (
      <div className="atlas-card atlas-anim-fade-up" style={{
        padding: 14,
        display: 'flex', flexDirection: 'column', gap: 12,
        animationDelay: `${index * 60}ms`,
        cursor: onOpen ? 'pointer' : 'default',
      }} onClick={open}>
        <ProductThumb product={product} variant="wide" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, minHeight: 22 }}>
          <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{T['cat' + cap(product.cat)]}</div>
          <div style={{ fontSize: 9, color: lowStock ? 'var(--atlas-warm)' : 'var(--atlas-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {stockLine}
          </div>
        </div>
        <div>
          <div className="atlas-display" style={{ fontSize: 18, color: 'var(--atlas-ink)', marginBottom: 4, lineHeight: 1.2 }}>{name}</div>
          <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{desc}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }} onClick={stop}>
          <div className="atlas-display atlas-mono-num" style={{ fontSize: 22, color: 'var(--atlas-ink)' }}>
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
              onClick={(e) => { animateFlyToCart(e.currentTarget, product); cart.add(product); }}
              disabled={product.stock === 0}
            >
              <PlusGlyph /> {T.addToCart}
            </button>
          )}
        </div>
      </div>
    );
  }

  // mobile — horizontal card
  return (
    <div className="atlas-card atlas-anim-fade-up" style={{
      padding: 12,
      display: 'flex', gap: 12,
      animationDelay: `${index * 50}ms`,
      direction: isRtl ? 'rtl' : 'ltr',
      cursor: onOpen ? 'pointer' : 'default',
    }} onClick={open}>
      <div style={{ flexShrink: 0, width: 92, height: 92 }}>
        <ProductThumb product={product} variant="small" />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{T['cat' + cap(product.cat)]}</div>
          <div style={{ fontSize: 9, color: lowStock ? 'var(--atlas-warm)' : 'var(--atlas-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {stockLine}
          </div>
        </div>
        <div className="atlas-display" style={{ fontSize: 15, color: 'var(--atlas-ink)', margin: '4px 0 2px', lineHeight: 1.25 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--atlas-muted)', marginBottom: 'auto' }}>{desc}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }} onClick={stop}>
          <div className="atlas-display atlas-mono-num" style={{ fontSize: 18, color: 'var(--atlas-ink)' }}>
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
              onClick={(e) => { animateFlyToCart(e.currentTarget, product); cart.add(product); }}
              disabled={product.stock === 0}
            >
              <PlusGlyph /> {T.addToCart}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function cap(s) { return s[0].toUpperCase() + s.slice(1); }
function PlusGlyph() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden style={{ marginRight: 1 }}>
      <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

// ── Fly-to-cart micro-animation ─────────────────────────────────────────────
// On add: clone the button, animate it toward the nearest [data-atlas-cart] target.
function animateFlyToCart(srcEl, product) {
  try {
    const root = srcEl.closest('[data-atlas-frame]') || document.body;
    const target = root.querySelector('[data-atlas-cart]');
    if (!target) return;
    const srcRect = srcEl.getBoundingClientRect();
    const tgtRect = target.getBoundingClientRect();
    const dx = (tgtRect.left + tgtRect.width / 2) - (srcRect.left + srcRect.width / 2);
    const dy = (tgtRect.top + tgtRect.height / 2) - (srcRect.top + srcRect.height / 2);
    const ghost = document.createElement('div');
    ghost.textContent = '+1';
    Object.assign(ghost.style, {
      position: 'fixed',
      left: srcRect.left + 'px', top: srcRect.top + 'px',
      width: srcRect.width + 'px', height: srcRect.height + 'px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--atlas-ink)', color: '#F7F2E8',
      borderRadius: '8px',
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '13px',
      pointerEvents: 'none', zIndex: 9999,
      transition: 'transform 700ms cubic-bezier(.45,.05,.55,.95), opacity 700ms ease-out',
      transform: 'translate(0,0) scale(1)', opacity: '1',
    });
    document.body.appendChild(ghost);
    requestAnimationFrame(() => {
      ghost.style.transform = `translate(${dx}px, ${dy}px) scale(0.15)`;
      ghost.style.opacity = '0';
    });
    setTimeout(() => ghost.remove(), 750);
    // pop the cart icon
    target.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }],
      { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }
    );
  } catch {}
}

// ── Cart icon button ────────────────────────────────────────────────────────
function CartButton({ count, onClick, size = 'md' }) {
  const small = size === 'sm';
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
        transition: 'all 200ms ease',
      }}
    >
      <svg width={small ? 14 : 17} height={small ? 14 : 17} viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M2.5 3.5h2L6 11h7l1.5-6H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="7" cy="13.5" r="0.9" fill="currentColor"/>
        <circle cx="12" cy="13.5" r="0.9" fill="currentColor"/>
      </svg>
      {count > 0 && (
        <span style={{
          position: 'absolute', top: -4, right: -4,
          minWidth: 18, height: 18, padding: '0 5px',
          background: 'var(--atlas-gold)', color: '#F7F2E8',
          borderRadius: '999px',
          fontSize: 10, fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid var(--atlas-bg)',
          fontVariantNumeric: 'tabular-nums',
        }}>{count}</span>
      )}
    </button>
  );
}

// ── Cart bar (mobile, sticky bottom) ───────────────────────────────────────
function CartBar({ cart, lang, onClick }) {
  const T = ATLAS_I18N[lang];
  const count = cart.count();
  if (count === 0) return null;
  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute', bottom: 16, left: 12, right: 12,
        background: 'var(--atlas-ink)', color: '#F7F2E8',
        borderRadius: 'var(--atlas-r-pill)',
        padding: '12px 18px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 16px 40px -12px rgba(26,23,20,0.6)',
        animation: 'atlas-fade-up 350ms cubic-bezier(.2,.7,.2,1)',
        zIndex: 30, cursor: onClick ? 'pointer' : 'default',
    }}>
      <div>
        <div style={{ fontSize: 11, opacity: 0.65, letterSpacing: '0.06em' }}>{count} {count === 1 ? T.item : T.items}</div>
        <div className="atlas-display atlas-mono-num" style={{ fontSize: 18, color: '#F7F2E8' }}>€{cart.total().toFixed(2)}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500 }}>
        {T.proceed}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8m-3-3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>
  );
}


export { AtlasWordmark, LangSwitch, ProductThumb, ShipmentHero, CategoryChips, ProductCard, CartButton, CartBar };
