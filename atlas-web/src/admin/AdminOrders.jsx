import { useState, useEffect } from 'react'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import { ProductThumb } from '../components/ProductCard.jsx'

export const STATUS = {
  pending:   { label: 'En attente', bg: '#FFEDD5', fg: '#7C2D12' },
  paid:      { label: 'Payée',      bg: 'var(--atlas-positive-tint)', fg: 'var(--atlas-positive)' },
  shipped:   { label: 'Expédiée',   bg: 'var(--atlas-gold-tint)',     fg: 'var(--atlas-gold-deep)' },
  delivered: { label: 'Livrée',     bg: '#E5E7EB',                    fg: '#374151' },
}

const STATUS_FLOW = ['pending', 'paid', 'shipped', 'delivered']
const STATUS_ACTIONS = {
  pending: 'Marquer comme payée',
  paid: 'Marquer comme expédiée',
  shipped: 'Marquer comme livrée',
  delivered: null,
}

function StatusBadge({ status }) {
  const s = STATUS[status]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '4px 10px', borderRadius: 999, background: s.bg, color: s.fg,
      fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: 3, background: 'currentColor' }} />
      {s.label}
    </span>
  )
}

export default function AdminOrders() {
  const { orders } = useOrders()
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)
  const filters = ['all', 'pending', 'paid', 'shipped', 'delivered']
  const filtered = orders.filter(o => filter === 'all' || o.status === filter)

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>
          <span className="atlas-mono-num" style={{ color: 'var(--atlas-gold)', marginRight: 10 }}>02</span>
          {orders.length} commandes au total
        </div>
        <div className="atlas-display" style={{ fontSize: 38, lineHeight: 1 }}>Commandes</div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 22, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={'atlas-chip' + (filter === f ? ' active' : '')}
          >
            {f === 'all' ? 'Toutes' : STATUS[f].label}
            <span style={{ marginLeft: 6, opacity: 0.5, fontVariantNumeric: 'tabular-nums' }}>
              {f === 'all' ? orders.length : orders.filter(o => o.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div style={{
        background: 'var(--atlas-paper)',
        border: '1px solid var(--atlas-line)',
        borderRadius: 'var(--atlas-r-l)',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '110px 1.5fr 1fr 90px 90px 80px 110px',
          gap: 16,
          padding: '14px 22px',
          fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--atlas-muted)', fontWeight: 500,
          borderBottom: '1px solid var(--atlas-line)',
          background: 'var(--atlas-surface)',
        }}>
          <span>Commande</span>
          <span>Client</span>
          <span>Ville</span>
          <span style={{ textAlign: 'right' }}>Total</span>
          <span>Cycle</span>
          <span>Date</span>
          <span style={{ textAlign: 'right' }}>Statut</span>
        </div>

        {filtered.map((o, i) => (
          <div
            key={o.id}
            onClick={() => setOpenId(o.id)}
            style={{
              display: 'grid',
              gridTemplateColumns: '110px 1.5fr 1fr 90px 90px 80px 110px',
              gap: 16,
              padding: '14px 22px',
              fontSize: 13,
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'background 150ms',
              borderBottom: i === filtered.length - 1 ? 'none' : '1px solid var(--atlas-line)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(139,90,15,0.04)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            <span className="atlas-mono-num" style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{o.id}</span>
            <span style={{ fontWeight: 500 }}>{o.customer}</span>
            <span style={{ color: 'var(--atlas-ink-soft)' }}>{o.city}</span>
            <span className="atlas-display atlas-mono-num" style={{ textAlign: 'right', fontSize: 15 }}>
              €{o.total.toFixed(2)}
            </span>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{o.cycle}</span>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{o.date}</span>
            <span style={{ textAlign: 'right' }}>
              <StatusBadge status={o.status} />
            </span>
          </div>
        ))}
      </div>

      {openId && <OrderDetailModal orderId={openId} onClose={() => setOpenId(null)} />}
    </div>
  )
}

function OrderDetailModal({ orderId, onClose }) {
  const order = useOrders((s) => s.byId(orderId))
  const setStatus = useOrders((s) => s.setStatus)
  const setNote = useOrders((s) => s.setNote)
  const remove = useOrders((s) => s.remove)
  const { products } = useProducts()
  const byId = Object.fromEntries(products.map((p) => [p.id, p]))
  const [note, setNoteLocal] = useState(order?.note || '')

  useEffect(() => {
    setNoteLocal(order?.note || '')
  }, [orderId])

  if (!order) return null

  const idx = STATUS_FLOW.indexOf(order.status)
  const advanceLabel = STATUS_ACTIONS[order.status]

  const advance = () => {
    if (idx >= 0 && idx < STATUS_FLOW.length - 1) {
      setStatus(order.id, STATUS_FLOW[idx + 1])
    }
  }

  const saveNote = () => {
    setNote(order.id, note)
    onClose()
  }

  const doDelete = () => {
    if (window.confirm('Supprimer cette commande ?')) {
      remove(order.id)
      onClose()
    }
  }

  const whatsapp = () => {
    const msg = encodeURIComponent(`Bonjour ${order.customer}, à propos de votre commande Atlas ${order.id}…`)
    const phone = order.phone.replace(/\s/g, '').replace('+', '')
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank')
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(26,23,20,0.55)',
        backdropFilter: 'blur(4px)',
        display: 'flex', justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(540px, 95vw)',
          height: '100%',
          background: 'var(--atlas-bg)',
          borderLeft: '1px solid var(--atlas-line)',
          boxShadow: '-30px 0 60px -20px rgba(26,23,20,0.25)',
          overflowY: 'auto',
          animation: 'atlas-fade-up 380ms cubic-bezier(.2,.7,.2,1)',
        }}
      >
        <div style={{
          padding: '22px 28px 14px',
          borderBottom: '1px solid var(--atlas-line)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}>
          <div>
            <div className="atlas-eyebrow" style={{ marginBottom: 6 }}>
              Commande{' '}
              <span className="atlas-mono-num" style={{ color: 'var(--atlas-ink)', marginLeft: 6 }}>
                {order.id}
              </span>
            </div>
            <div className="atlas-display" style={{ fontSize: 26, lineHeight: 1.1 }}>{order.customer}</div>
            <div style={{ fontSize: 12, color: 'var(--atlas-muted)', marginTop: 4 }}>
              {order.city} · {order.date}
            </div>
          </div>
          <button onClick={onClose} className="atlas-btn atlas-btn-ghost" style={{ padding: 8 }}>
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div style={{ padding: '22px 28px', borderBottom: '1px solid var(--atlas-line)' }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>Statut</div>
          <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
            {STATUS_FLOW.map((s, i) => {
              const active = i <= idx
              return (
                <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: '100%', height: 4, borderRadius: 2,
                    background: active ? 'var(--atlas-gold)' : 'var(--atlas-line)',
                    transition: 'background 400ms',
                  }} />
                  <div style={{
                    fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: active ? 'var(--atlas-ink)' : 'var(--atlas-muted)',
                    fontWeight: active ? 600 : 500,
                  }}>
                    {STATUS[s].label}
                  </div>
                </div>
              )
            })}
          </div>

          {advanceLabel ? (
            <button onClick={advance} className="atlas-btn atlas-btn-primary" style={{ width: '100%', padding: '12px 16px' }}>
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path d="M2 6h8m-3-3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              {advanceLabel}
            </button>
          ) : (
            <div style={{
              textAlign: 'center', padding: 10, fontSize: 12,
              color: 'var(--atlas-positive)',
              background: 'var(--atlas-positive-tint)',
              borderRadius: 'var(--atlas-r-s)',
            }}>
              ✓ Commande complétée
            </div>
          )}
        </div>

        <div style={{ padding: '22px 28px', borderBottom: '1px solid var(--atlas-line)' }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>Client</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, fontSize: 13 }}>
            <DetailField label="Téléphone" value={order.phone} />
            <DetailField label="Paiement" value={order.pay} />
            <DetailField label="Ville" value={order.city} />
            <DetailField label="Cycle" value={order.cycle} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button onClick={whatsapp} className="atlas-btn atlas-btn-gold" style={{ padding: '8px 14px', fontSize: 12 }}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1C4.13 1 1 4.13 1 8c0 1.42.42 2.74 1.13 3.85L1 15l3.3-1.07C5.39 14.6 6.66 15 8 15c3.87 0 7-3.13 7-7s-3.13-7-7-7z" />
              </svg>
              WhatsApp
            </button>
            <a href={`tel:${order.phone}`} className="atlas-btn" style={{ padding: '8px 14px', fontSize: 12, textDecoration: 'none' }}>
              Appeler
            </a>
          </div>
        </div>

        <div style={{ padding: '22px 28px', borderBottom: '1px solid var(--atlas-line)' }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 14 }}>Articles</div>
          {order.lineItems.map((it, i) => {
            const p = byId[it.id]
            if (!p) return null
            return (
              <div key={it.id} style={{
                display: 'flex', gap: 12, alignItems: 'center', paddingBlock: 8,
                borderBottom: i === order.lineItems.length - 1 ? 'none' : '1px solid var(--atlas-line)',
              }}>
                <div style={{ width: 48, height: 48, flexShrink: 0 }}>
                  <ProductThumb product={p} variant="small" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{p.brand}</div>
                  <div className="atlas-display" style={{ fontSize: 14, lineHeight: 1.2 }}>{p.name.fr}</div>
                </div>
                <div className="atlas-mono-num" style={{ color: 'var(--atlas-muted)', fontSize: 13 }}>× {it.qty}</div>
                <div className="atlas-display atlas-mono-num" style={{ fontSize: 15, minWidth: 64, textAlign: 'right' }}>
                  €{(p.price * it.qty).toFixed(2)}
                </div>
              </div>
            )
          })}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--atlas-gold-line)',
          }}>
            <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>Total · livraison incluse</span>
            <span className="atlas-display atlas-mono-num" style={{ fontSize: 24 }}>
              €{order.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div style={{ padding: '22px 28px' }}>
          <div className="atlas-eyebrow" style={{ marginBottom: 10 }}>Note interne</div>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNoteLocal(e.target.value)}
            placeholder="Ex. «Client préfère livraison après 18h»"
            className="atlas-input atlas-textarea"
            style={{ fontSize: 13 }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'space-between' }}>
            <button onClick={doDelete} className="atlas-btn" style={{ padding: '8px 14px', fontSize: 12, color: '#7C2D12', borderColor: '#FFEDD5' }}>
              Supprimer
            </button>
            <button onClick={saveNote} className="atlas-btn atlas-btn-primary" style={{ padding: '8px 16px', fontSize: 12 }}>
              Enregistrer la note
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailField({ label, value }) {
  return (
    <div>
      <div className="atlas-eyebrow" style={{ marginBottom: 4, fontSize: 9 }}>{label}</div>
      <div style={{ color: 'var(--atlas-ink)', fontSize: 13 }}>{value}</div>
    </div>
  )
}