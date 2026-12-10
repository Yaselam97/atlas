import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useLang } from '../App.jsx'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'
import { PulseDot } from '../components/AtlasUI.jsx'

const STAGES = [
  { id: 'pending',   label: 'Reçue',     desc: 'Votre commande a été reçue' },
  { id: 'paid',      label: 'Payée',     desc: 'Paiement confirmé' },
  { id: 'shipped',   label: 'Expédiée',  desc: 'En route depuis l\u2019Europe' },
  { id: 'delivered', label: 'Livrée',    desc: 'Remise à votre adresse' },
]

export default function TrackingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang } = useLang()
  const storeOrder = useOrders(s => s.byId(id))
  const fetchById = useOrders(s => s.fetchById)
  const { products, fetch: fetchProducts } = useProducts()
  const byId = Object.fromEntries(products.map(p => [p.id, p]))
  const [step, setStep] = useState(0)

  // Il suivi è pubblico: un cliente apre /track/:id senza avere lo store
  // popolato (quello è alimentato solo dall'admin), quindi recuperiamo
  // l'ordine dall'API quando non è già in memoria.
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

  useEffect(() => {
    if (!order) return
    const idx = STAGES.findIndex(s => s.id === order.status)
    const t = setTimeout(() => setStep(idx), 600)
    return () => clearTimeout(t)
  }, [order])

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
    <>
      <div style={{
        padding: '14px 20px', borderBottom: '1px solid var(--atlas-line)',
        background: 'var(--atlas-bg)', position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={() => navigate('/')} className="atlas-btn atlas-btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" /></svg>
          Retour
        </button>
        <AtlasWordmark size={18} />
        <div style={{ width: 60 }} />
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 20px 80px' }}>
        <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>
          Commande <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)', marginLeft: 6 }}>{order.id}</span>
        </div>
        <div className="atlas-display" style={{ fontSize: 36, lineHeight: 1.05, marginBottom: 6 }}>Suivi de votre commande</div>
        <div style={{ fontSize: 14, color: 'var(--atlas-muted)', marginBottom: 32 }}>{order.customer} · {order.city}</div>

        <div style={{
          background: 'var(--atlas-paper)', border: '1px solid var(--atlas-line)',
          borderRadius: 'var(--atlas-r-l)', padding: '28px 28px 24px',
          marginBottom: 28, position: 'relative',
        }}>
          <div style={{ position: 'absolute', left: 41, top: 56, bottom: 40, width: 2, background: 'var(--atlas-line)', zIndex: 0 }} />
          <div style={{
            position: 'absolute', left: 41, top: 56,
            height: `calc((100% - 96px) * ${step / (STAGES.length - 1)})`,
            width: 2, background: 'var(--atlas-gold)',
            transition: 'height 1500ms cubic-bezier(.4,0,.2,1)', zIndex: 1,
          }} />

          {STAGES.map((stage, i) => {
            const done = i < step, current = i === step
            return (
              <div key={stage.id} style={{
                display: 'flex', gap: 18, alignItems: 'flex-start',
                padding: i === 0 ? '0 0 18px' : i === STAGES.length - 1 ? '18px 0 0' : '18px 0',
                position: 'relative', zIndex: 2,
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 13,
                  background: done || current ? 'var(--atlas-gold)' : 'var(--atlas-paper)',
                  border: '2px solid ' + ((done || current) ? 'var(--atlas-gold)' : 'var(--atlas-line-m)'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#F7F2E8', flexShrink: 0, transition: 'all 400ms',
                }}>
                  {done && <svg width="12" height="12" viewBox="0 0 14 14"><path d="M3 7l3 3 5-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>}
                  {current && <PulseDot color="#F7F2E8" size={6} />}
                </div>
                <div style={{ flex: 1, paddingTop: 2 }}>
                  <div className="atlas-display" style={{ fontSize: 18, color: (done || current) ? 'var(--atlas-ink)' : 'var(--atlas-muted)' }}>{stage.label}</div>
                  <div style={{ fontSize: 13, color: (done || current) ? 'var(--atlas-ink-soft)' : 'var(--atlas-muted)', marginTop: 3 }}>{stage.desc}</div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="atlas-surface-card" style={{ marginBottom: 18 }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>Articles</div>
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
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>Total</span>
            <span className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>€{order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </>
  )
}