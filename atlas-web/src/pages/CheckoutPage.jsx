import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { useCart } from '../store/cart.js'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import { nextCycles, formatCycleDate } from '../data/cycles.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'
import { ProductThumb } from '../components/ProductCard.jsx'

const PAYMENTS = [
  { id: 'cashplus', label: 'CashPlus', glyph: 'CP' },
  { id: 'wafacash', label: 'Wafacash', glyph: 'WC' },
  { id: 'virement', label: 'Virement', glyph: '⇆' },
  { id: 'paypal',   label: 'PayPal',   glyph: 'PP' },
  { id: 'card',     label: 'Carte',    glyph: '◧'  },
]

export default function CheckoutPage() {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const navigate = useNavigate()
  const cart = useCart()
  const { add: addOrder } = useOrders()
  const { products } = useProducts()
  const byId = Object.fromEntries(products.map(p => [p.id, p]))
  const cycles = nextCycles()

  const [form, setForm] = useState({
    name: '', phone: '', city: '', address: '',
    pay: 'cashplus', cycle: 0, note: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  if (cart.items.length === 0) return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      <p>Votre panier est vide.</p>
      <button onClick={() => navigate('/')} className="atlas-btn atlas-btn-primary">
        Retour à la boutique
      </button>
    </div>
  )

  const submit = async () => {
    if (!form.name || !form.phone || !form.city) {
      setError('Nom, téléphone et ville sont requis.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const c = cycles[form.cycle]
      const order = await addOrder({
        name:    form.name,
        phone:   form.phone,
        city:    form.city,
        address: form.address,
        pay:     form.pay,
        cycle:   formatCycleDate(c.date, 'fr'),
        note:    form.note,
        items:   cart.items.map(i => ({ id: i.id, qty: i.qty })),
      })
      cart.clear()
      navigate(`/success/${order.id}`)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--atlas-line)', background: 'var(--atlas-bg)', position: 'sticky', top: 0, zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={() => navigate(-1)} className="atlas-btn atlas-btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>← Retour</button>
        <AtlasWordmark size={18} />
        <div style={{ width: 60 }} />
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '28px 20px 80px', display: 'grid', gap: 36, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <div>
          <div className="atlas-display" style={{ fontSize: 32, marginBottom: 24 }}>Votre commande</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Nom complet *">
              <input value={form.name} onChange={e => set('name', e.target.value)} className="atlas-input" />
            </Field>
            <Field label="Téléphone *">
              <input value={form.phone} onChange={e => set('phone', e.target.value)} className="atlas-input" placeholder="+212 6XX XXXXXX" />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Ville *">
                <input value={form.city} onChange={e => set('city', e.target.value)} className="atlas-input" />
              </Field>
              <Field label="Adresse">
                <input value={form.address} onChange={e => set('address', e.target.value)} className="atlas-input" />
              </Field>
            </div>

            <Field label="Date d'expédition">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {cycles.map((c, i) => (
                  <button key={i} type="button" onClick={() => set('cycle', i)} style={{ border: '1px solid ' + (form.cycle === i ? 'var(--atlas-ink)' : 'var(--atlas-line-m)'), background: form.cycle === i ? 'var(--atlas-paper)' : 'transparent', borderRadius: 'var(--atlas-r-s)', padding: '10px 12px', textAlign: 'left', cursor: 'pointer' }}>
                    <span style={{ fontSize: 11, color: 'var(--atlas-muted)', display: 'block' }}>{formatCycleDate(c.date, lang)}</span>
                    <span className="atlas-display atlas-mono-num" style={{ fontSize: 20 }}>
                      {c.days}<span style={{ fontSize: 12, color: 'var(--atlas-muted)', marginLeft: 3 }}>{T.days}</span>
                    </span>
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Paiement">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
                {PAYMENTS.map(p => (
                  <button key={p.id} type="button" onClick={() => set('pay', p.id)} style={{ border: '1px solid ' + (form.pay === p.id ? 'var(--atlas-ink)' : 'var(--atlas-line-m)'), background: form.pay === p.id ? 'var(--atlas-paper)' : 'transparent', borderRadius: 'var(--atlas-r-s)', padding: '8px 6px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontSize: 10 }}>
                    <span className="atlas-display" style={{ fontSize: 14, color: form.pay === p.id ? 'var(--atlas-gold)' : 'var(--atlas-muted)' }}>{p.glyph}</span>
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Note">
              <textarea rows={2} value={form.note} onChange={e => set('note', e.target.value)} className="atlas-input atlas-textarea" />
            </Field>

            {error && (
              <div style={{ fontSize: 13, color: 'var(--atlas-warm)', padding: '10px 14px', background: 'var(--atlas-warm-tint)', borderRadius: 'var(--atlas-r-s)' }}>
                {error}
              </div>
            )}
          </div>
        </div>

        <div className="atlas-surface-card" style={{ height: 'fit-content', position: 'sticky', top: 80 }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>Récapitulatif</div>
          {cart.items.map(it => {
            const p = byId[it.id]; if (!p) return null
            return (
              <div key={it.id} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                <div style={{ width: 42, height: 42, flexShrink: 0 }}><ProductThumb product={p} variant="small" /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="atlas-display" style={{ fontSize: 13, lineHeight: 1.2 }}>{p.name[lang] || p.name.fr}</div>
                  <div style={{ fontSize: 11, color: 'var(--atlas-muted)', marginTop: 2 }}>
                    × {it.qty} · <span className="atlas-mono-num">€{(p.price * it.qty).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )
          })}
          <div style={{ height: 1, background: 'var(--atlas-line)', margin: '12px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>Livraison incluse</span>
            <span className="atlas-display atlas-mono-num" style={{ fontSize: 22 }}>€{cart.total().toFixed(2)}</span>
          </div>
          <button
            className="atlas-btn atlas-btn-primary"
            style={{ width: '100%', marginTop: 14, padding: '13px 16px' }}
            onClick={submit} disabled={loading}
          >
            {loading ? 'Envoi en cours…' : 'Confirmer la commande →'}
          </button>
        </div>
      </div>
    </>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--atlas-muted)', marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  )
}