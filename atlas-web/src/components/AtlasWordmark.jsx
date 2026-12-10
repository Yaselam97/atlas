export default function AtlasWordmark({ size = 22, color = 'var(--atlas-ink)', sub, animated = true }) {
  const cls = 'atlas-display atlas-wm' + (animated ? ' atlas-wm-animated' : '')
  const style = {
    fontSize: size,
    '--wm-base': color,
    '--wm-flash': 'var(--atlas-gold)',
    letterSpacing: '0.32em',
    paddingLeft: '0.32em',
  }
  return (
    <div dir="ltr" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      <div className={cls} style={style}>
        {animated && (
          <span className="atlas-wm-air" aria-hidden>
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="atlas-wm-dust" style={{ '--p': i, '--n': 7 }} />
            ))}
            <span className="atlas-wm-wisp atlas-wm-wisp-1" />
            <span className="atlas-wm-wisp atlas-wm-wisp-2" />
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
  )
}