import { useNavigate } from 'react-router-dom'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import { ProductThumb } from '../components/ProductCard.jsx'
import { STATUS } from './AdminOrders.jsx'

function PageHeader({ title, sub, eyebrow }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>
        {eyebrow && <span className="atlas-mono-num" style={{ color: 'var(--atlas-gold)', marginRight: 10 }}>{eyebrow}</span>}
        {sub}
      </div>
      <div className="atlas-display" style={{ fontSize: 38, lineHeight: 1 }}>{title}</div>
    </div>
  )
}

function StatCard({ label, value, delta, gold }) {
  return (
    <div style={{
      background: gold ? 'var(--atlas-gold-tint)' : 'var(--atlas-paper)',
      border: '1px solid ' + (gold ? 'var(--atlas-gold-line)' : 'var(--atlas-line)'),
      borderRadius: 'var(--atlas-r-l)', padding: '18px 22px',
    }}>
      <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>{label}</div>
      <div className="atlas-display atlas-mono-num" style={{ fontSize: 36, color: gold ? 'var(--atlas-gold-deep)' : 'var(--atlas-ink)', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: gold ? 'var(--atlas-gold-deep)' : 'var(--atlas-muted)', marginTop: 8 }}>{delta}</div>
    </div>
  )
}

export default function AdminDashboard() {
  const { orders } = useOrders()
  const { products } = useProducts()
  const navigate = useNavigate()

  const total = orders.reduce((s, o) => s + o.total, 0)
  const pending = orders.filter(o => o.status === 'pending').length
  const shipping = orders.filter(o => o.status === 'paid' || o.status === 'shipped').length
  const delivered = orders.filter(o => o.status === 'delivered').length
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10)
  const outOfStock = products.filter(p => p.stock === 0)
  const alertCount = lowStock.length + outOfStock.length

  return (
    <div>
      <PageHeader title="Dashboard" sub="Aperçu de la boutique" eyebrow="01" />

      {alertCount > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 18,
          padding: '14px 22px', background: 'var(--atlas-warm-tint)',
          border: '1px solid rgba(179,88,14,0.2)', borderRadius: 'var(--atlas-r-l)',
          marginBottom: 28,
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: 'var(--atlas-warm)', color: 'var(--atlas-warm-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 14H1L8 1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 6v4M8 12v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="atlas-display" style={{ fontSize: 17, color: 'var(--atlas-warm)', marginBottom: 2 }}>
              {alertCount} produit{alertCount > 1 ? 's' : ''} à surveiller
            </div>
            <div style={{ fontSize: 12, color: 'var(--atlas-ink-soft)' }}>
              {outOfStock.length > 0 && `${outOfStock.length} en rupture`}
              {outOfStock.length > 0 && lowStock.length > 0 && ' · '}
              {lowStock.length > 0 && `${lowStock.length} sous le seuil de 10 unités`}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            {lowStock.concat(outOfStock).slice(0, 4).map(p => (
              <div key={p.id} style={{ width: 36, height: 36, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
                <ProductThumb product={p} variant="small" />
              </div>
            ))}
          </div>
          <button className="atlas-btn" style={{ padding: '8px 14px', fontSize: 12 }} onClick={() => navigate('/admin/products')}>Gérer →</button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 18, marginBottom: 36 }}>
        <StatCard label="Commandes" value={orders.length} delta="+3 cette semaine" />
        <StatCard label="Chiffre cycle" value={'€' + total.toFixed(0)} delta="+12% vs précédent" gold />
        <StatCard label="En préparation" value={pending + shipping} delta="pour le 5 juin" />
        <StatCard label="Livrées (mois)" value={delivered} delta="100% à l'heure" />
      </div>

      <div className="atlas-surface-card" style={{ marginBottom: 36 }}>
        <div className="atlas-eyebrow" style={{ marginBottom: 12 }}>Cycle en cours</div>
        <div className="atlas-display" style={{ fontSize: 28, lineHeight: 1.1, marginBottom: 16 }}>
          Départ 5 juin · <span className="atlas-mono-num" style={{ color: 'var(--atlas-gold)' }}>10j</span>
        </div>
        <div style={{ height: 6, background: 'rgba(26,23,20,0.06)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: '30%',
            background: 'linear-gradient(90deg, var(--atlas-gold) 0%, var(--atlas-gold-deep) 100%)',
            backgroundSize: '200% 100%', animation: 'atlas-shimmer-bg 3s ease-in-out infinite',
          }} />
        </div>
      </div>

      <div className="atlas-display" style={{ fontSize: 22, marginBottom: 16 }}>Dernières commandes</div>
      <div style={{ background: 'var(--atlas-paper)', border: '1px solid var(--atlas-line)', borderRadius: 'var(--atlas-r-l)', overflow: 'hidden' }}>
        {orders.slice(0, 5).map((o, i) => (
          <div key={o.id} onClick={() => navigate('/admin/orders')} style={{
            display: 'grid', gridTemplateColumns: '110px 1.5fr 1fr 1fr 110px', gap: 16,
            padding: '14px 22px', fontSize: 13, alignItems: 'center', cursor: 'pointer',
            borderBottom: i === 4 ? 'none' : '1px solid var(--atlas-line)',
          }}>
            <span className="atlas-mono-num" style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{o.id}</span>
            <span style={{ fontWeight: 500 }}>{o.customer}</span>
            <span style={{ color: 'var(--atlas-ink-soft)' }}>{o.city}</span>
            <span className="atlas-display atlas-mono-num" style={{ textAlign: 'right' }}>€{o.total.toFixed(2)}</span>
            <span style={{ textAlign: 'right' }}>
              <StatusBadge status={o.status} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const s = STATUS[status]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '4px 10px', borderRadius: 999,
      background: s.bg, color: s.fg, fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: 3, background: 'currentColor' }} />{s.label}
    </span>
  )
}