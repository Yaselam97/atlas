import { useNavigate } from 'react-router-dom'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { useProducts } from '../store/productsStore.js'
import { ProductThumb } from './ProductCard.jsx'

export default function CartDrawer({ open, onClose, cart }) {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const navigate = useNavigate()
  const { products } = useProducts()
  const byId = Object.fromEntries(products.map(p => [p.id, p]))

  const checkout = () => {
    onClose()
    if (cart.count() > 0) navigate('/checkout')
  }

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(26,23,20,0.45)',
          backdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 300ms',
          zIndex: 80,
        }}
      />
      <div style={{
        position: 'fixed', top: 0, bottom: 0,
        width: 'min(420px, 88vw)',
        right: open ? 0 : 'min(-440px, -92vw)',
        background: 'var(--atlas-bg)',
        borderLeft: '1px solid var(--atlas-line)',
        boxShadow: '-30px 0 60px -20px rgba(26,23,20,0.25)',
        transition: 'right 380ms cubic-bezier(.2,.7,.2,1)',
        zIndex: 90,
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          padding: '20px 24px 18px',
          borderBottom: '1px solid var(--atlas-line)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div className="atlas-eyebrow" style={{ marginBottom: 4 }}>Votre panier</div>
            <div className="atlas-display" style={{ fontSize: 22 }}>
              {cart.count()} {cart.count() === 1 ? T.item : T.items}
            </div>
          </div>
          <button onClick={onClose} className="atlas-btn atlas-btn-ghost" style={{ padding: 8 }}>
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="atlas-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>
          {cart.items.length === 0 && (
            <div style={{
              padding: '64px 20px', textAlign: 'center',
              color: 'var(--atlas-muted)', fontSize: 13,
            }}>
              <div style={{ fontSize: 32, opacity: 0.4, marginBottom: 12 }}>○</div>
              {T.cartEmpty}
            </div>
          )}
          {cart.items.map((it, i) => {
            const p = byId[it.id]
            if (!p) return null
            return (
              <div
                key={it.id}
                className="atlas-anim-fade-up"
                style={{
                  display: 'flex', gap: 12, padding: '12px 0',
                  borderBottom: i === cart.items.length - 1 ? 'none' : '1px solid var(--atlas-line)',
                  animationDelay: `${i * 40}ms`,
                }}
              >
                <div style={{ width: 64, height: 64, flexShrink: 0 }}>
                  <ProductThumb product={p} variant="small" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="atlas-eyebrow" style={{ fontSize: 9 }}>{p.brand}</div>
                  <div className="atlas-display" style={{ fontSize: 14, lineHeight: 1.25, margin: '2px 0' }}>
                    {p.name[lang] || p.name.fr}
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginTop: 8,
                  }}>
                    <div className="atlas-qty" style={{ padding: 2 }}>
                      <button onClick={() => cart.setQty(it.id, it.qty - 1)}>−</button>
                      <span className="atlas-qty-val">{it.qty}</span>
                      <button onClick={() => cart.setQty(it.id, it.qty + 1)}>+</button>
                    </div>
                    <div className="atlas-display atlas-mono-num" style={{ fontSize: 16 }}>
                      €{(p.price * it.qty).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {cart.count() > 0 && (
          <div style={{
            padding: '18px 22px 24px',
            borderTop: '1px solid var(--atlas-gold-line)',
            background: 'var(--atlas-surface)',
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              marginBottom: 14,
            }}>
              <span style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>{T.deliveryIncl}</span>
              <span className="atlas-display atlas-mono-num" style={{ fontSize: 24 }}>
                €{cart.total().toFixed(2)}
              </span>
            </div>
            <button
              className="atlas-btn atlas-btn-primary"
              style={{ width: '100%', padding: '13px 18px' }}
              onClick={checkout}
            >
              {T.proceed} →
            </button>
          </div>
        )}
      </div>
    </>
  )
}