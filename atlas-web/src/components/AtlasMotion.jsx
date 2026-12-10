import { useState, useEffect, useRef } from 'react';
import { ATLAS_I18N } from '../data';

// atlas-motion.jsx — ambient + arrival motion for the Atlas store
// Curtain intro, brand marquee, stagger helpers, pulse dots.
// Loaded BEFORE atlas-shop.jsx so its exports are available.


// ── Brand intro curtain ─────────────────────────────────────────────────────
// A full-frame reveal that plays on first mount of each frame. Lifts away
// after ~2.6s. Tap-to-skip. Reads window.__atlasCurtainSeen so it only
// plays once per page load (both frames share the flag and sync).
function AtlasCurtain({ lang }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'lift' | 'done'
  const startedAtRef = useRef(performance.now());

  useEffect(() => {
    if (window.__atlasCurtainSeen) {
      setPhase('done');
      return;
    }
    const liftT  = setTimeout(() => setPhase('lift'), 2600);
    const doneT  = setTimeout(() => { setPhase('done'); window.__atlasCurtainSeen = true; }, 3300);
    return () => { clearTimeout(liftT); clearTimeout(doneT); };
  }, []);

  if (phase === 'done') return null;

  const T = (ATLAS_I18N && ATLAS_I18N[lang]) || ATLAS_I18N.fr;

  return (
    <div
      onClick={() => { setPhase('lift'); setTimeout(() => setPhase('done'), 700); window.__atlasCurtainSeen = true; }}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'var(--atlas-bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
        cursor: 'pointer', userSelect: 'none',
        transform: phase === 'lift' ? 'translateY(-100%)' : 'translateY(0)',
        transition: phase === 'lift' ? 'transform 700ms cubic-bezier(.7,0,.2,1)' : 'none',
        boxShadow: '0 -30px 40px -30px rgba(26,23,20,0.15) inset',
      }}
    >
      {/* grain */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(26,23,20,0.04) 1px, transparent 1px)',
        backgroundSize: '4px 4px', pointerEvents: 'none',
      }}/>

      {/* eyebrow */}
      <div className="atlas-curtain-eyebrow">
        <span className="atlas-curtain-rule"/>
        <span>Boutique &middot; 2025</span>
        <span className="atlas-curtain-rule"/>
      </div>

      {/* ATLAS letters */}
      <div className="atlas-curtain-letters">
        {'ATLAS'.split('').map((l, i) => (
          <span key={i} style={{ '--i': i }}>{l}</span>
        ))}
      </div>

      {/* gold rule */}
      <div className="atlas-curtain-goldrule"/>

      {/* tagline */}
      <div className="atlas-curtain-tagline">{T.tagline}</div>

      {/* dates */}
      <div className="atlas-curtain-dates">
        <span>LE 5</span>
        <span className="atlas-curtain-dot"/>
        <span>LE 20</span>
      </div>

      {/* skip hint */}
      <div className="atlas-curtain-skip">tap to enter</div>
    </div>
  );
}

// ── Brand marquee ───────────────────────────────────────────────────────────
// Infinite horizontal scroll of brand names. Reduced motion respected via
// CSS prefers-reduced-motion media query.
function BrandMarquee({ items, speed = 60, accent = false, height = 36 }) {
  const list = items.concat(items); // duplicate for seamless loop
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
      <div className="atlas-marquee-fade atlas-marquee-fade-l"/>
      <div className="atlas-marquee-fade atlas-marquee-fade-r"/>
    </div>
  );
}

export const ATLAS_BRANDS = [
  'BYPHASSE', 'NUXE', "L'ORÉAL", 'PRIMARK', 'ACTION', 'C&A',
  'MAISONS DU MONDE', 'KIKO', 'GARNIER',
];

// ── Pulse dot (used on "Prochain" badge etc) ────────────────────────────────
function PulseDot({ color = 'var(--atlas-gold)', size = 8 }) {
  return (
    <span className="atlas-pulse" style={{ '--pulse-color': color, '--pulse-size': size + 'px' }}>
      <span className="atlas-pulse-ring"/>
      <span className="atlas-pulse-core"/>
    </span>
  );
}

// ── Stagger group ───────────────────────────────────────────────────────────
// Wraps a list of children and applies a per-child entry animation when the
// `key` prop changes (e.g. category switch). Uses CSS animation with delay.
function StaggerList({ trigger, children, stepMs = 50, direction = 'column', gap = 10, className = '' }) {
  // remount the list when trigger changes so animations re-run
  return (
    <div key={trigger} className={className} style={{
      display: 'flex', flexDirection: direction, gap,
    }}>
      {React.Children.map(children, (child, i) =>
        React.cloneElement(child, {
          style: {
            ...(child.props.style || {}),
            animationDelay: `${i * stepMs}ms`,
          },
        })
      )}
    </div>
  );
}

// ── Ticker — animated count-down number ────────────────────────────────────
// Smoothly tweens a number when it changes. Used on the days counter.
function NumberTicker({ value, duration = 800 }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current === value) return;
    const from = prev.current;
    const to = value;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(step);
      else prev.current = to;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return display;
}


export { AtlasCurtain, BrandMarquee, PulseDot, StaggerList, NumberTicker };
