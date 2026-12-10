import { useMemo, useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import { PulseDot } from '../components/AtlasUI.jsx'

export default function SuccessPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const storeOrder = useOrders(s => s.byId(id))
  const fetchById = useOrders(s => s.fetchById)
  const { products, fetch: fetchProducts } = useProducts()
  const byId = Object.fromEntries(products.map(p => [p.id, p]))

  // L'ordine può non essere nello store (cliente appena arrivato dal checkout,
  // o link aperto in una nuova sessione): in tal caso lo recuperiamo dall'API.
  const [order, setOrder] = useState(storeOrder || null)
  const [loading, setLoading] = useState(!storeOrder)

  useEffect(() => { if (products.length === 0) fetchProducts() }, [])

  useEffect(() => {
    if (storeOrder) { setOrder(storeOrder); setLoading(false); return }
    let alive = true
    setLoading(true)
    fetchById(id)
      .then(o => { if (alive) setOrder(o) })
      .catch(() => { if (alive) setOrder(null) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [id, storeOrder])

  const confetti = useMemo(() => Array.from({ length: 18 }, () => {
    const colors = ['var(--atlas-gold)', 'var(--atlas-gold-deep)', 'var(--atlas-warm)', 'var(--atlas-positive)']
    return {
      left: 10 + Math.random() * 80,
      delay: Math.random() * 400,
      cx: (Math.random() - 0.5) * 200 + 'px',
      cr: (Math.random() - 0.5) * 720 + 'deg',
      color: colors[Math.floor(Math.random() * colors.length)],
      w: 4 + Math.random() * 6,
      h: 8 + Math.random() * 10,
    }
  }), [])

  if (loading) return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      <p style={{ color: 'var(--atlas-muted)' }}>Chargement…</p>
    </div>
  )

  if (!order) return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      <p>Commande introuvable.</p>
      <Link to="/" className="atlas-btn">Retour</Link>
    </div>
  )

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
        {confetti.map((p, i) => (
          <div key={i} style={{
            position: 'absolute', top: 30, left: p.left + '%',
            width: p.w, height: p.h, background: p.color, opacity: 0,
            animation: `atlas-confetti-fall 2.4s cubic-bezier(.2,.5,.4,1) ${p.delay}ms forwards`,
            '--cx': p.cx, '--cr': p.cr,
          }} />
        ))}
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '64px 24px 80px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <div style={{
          width: 96, height: 96, borderRadius: 48, margin: '0 auto 28px',
          background: 'var(--atlas-gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'atlas-scale-in 500ms cubic-bezier(.2,.7,.2,1)',
        }}>
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
            <path d="M10 24 L21 35 L40 14" stroke="var(--atlas-gold-deep)" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" fill="none"
              style={{ strokeDasharray: 60, animation: 'atlas-check-draw 700ms cubic-bezier(.2,.7,.2,1) 400ms backwards' }} />
          </svg>
        </div>
        <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>
          Commande <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)', marginLeft: 6 }}>{order.id}</span>
        </div>
        <div className="atlas-display" style={{ fontSize: 44, lineHeight: 1.05, marginBottom: 14 }}>Commande confirmée</div>
        <div style={{ fontSize: 15, color: 'var(--atlas-ink-soft)', marginBottom: 36, lineHeight: 1.6 }}>
          Nous vous écrivons sur WhatsApp dès l'expédition.
        </div>

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 14,
          padding: '14px 22px', background: 'var(--atlas-paper)',
          border: '1px solid var(--atlas-gold-line)', borderRadius: 'var(--atlas-r-pill)',
          marginBottom: 40,
        }}>
          <PulseDot />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 10, color: 'var(--atlas-muted)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Expédition prévue</div>
            <div className="atlas-display" style={{ fontSize: 18 }}>{order.cycle}</div>
          </div>
        </div>

        <div className="atlas-surface-card" style={{ textAlign: 'left', marginBottom: 28 }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>Récapitulatif</div>
          {order.lineItems.map(it => {
            const p = byId[it.id]; if (!p) return null
            return (
              <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
                <span>{p.name[lang] || p.name.fr} <span style={{ color: 'var(--atlas-muted)' }}>× {it.qty}</span></span>
                <span className="atlas-mono-num">€{(p.price * it.qty).toFixed(2)}</span>
              </div>
            )
          })}
          <div style={{ height: 1, background: 'var(--atlas-line)', margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{T.total}</span>
            <span className="atlas-display atlas-mono-num" style={{ fontSize: 20 }}>€{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="atlas-btn atlas-btn-primary" style={{ padding: '12px 28px' }} onClick={() => navigate('/')}>Continuer mes achats</button>
          <button className="atlas-btn" style={{ padding: '12px 22px' }} onClick={() => navigate(`/track/${order.id}`)}>Suivre ma commande</button>
        </div>
      </div>
    </div>
  )
}