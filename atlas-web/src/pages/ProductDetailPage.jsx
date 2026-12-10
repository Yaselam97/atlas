import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { useCart } from '../store/cart.js'
import { useProducts } from '../store/productsStore.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'
import { CartButton } from '../components/AtlasUI.jsx'
import ProductCard, { ProductThumb } from '../components/ProductCard.jsx'
import CartDrawer from '../components/CartDrawer.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const cart = useCart()
  const { lang } = useLang()
  const { products } = useProducts()
  const product = products.find(p => p.id === id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  if (!product) return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      <p>Produit introuvable.</p>
      <Link to="/" className="atlas-btn">Retour</Link>
    </div>
  )

  const T = ATLAS_I18N[lang]
  const name = product.name[lang] || product.name.fr
  const desc = product.desc[lang] || product.desc.fr
  const inCart = cart.items.find(i => i.id === product.id)
  const related = products.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 3)

  const add = () => {
    for (let k = 0; k < qty; k++) cart.add(product)
    setAdded(true); setTimeout(() => setAdded(false), 1400)
  }

  return (
    <>
      <div style={{
        padding: '14px 20px', borderBottom: '1px solid var(--atlas-line)',
        background: 'var(--atlas-bg)', position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={() => navigate(-1)} className="atlas-btn atlas-btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" /></svg>
          Retour
        </button>
        <AtlasWordmark size={18} />
        <CartButton count={cart.count()} size="sm" onClick={() => setCartOpen(true)} />
      </div>

      <div style={{
        maxWidth: 1100, margin: '0 auto',
        padding: '28px 20px 80px',
        display: 'grid', gap: 36,
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      }}>
        <div>
          <div style={{ borderRadius: 'var(--atlas-r-l)', overflow: 'hidden', position: 'relative' }}>
            <ProductThumb product={product} variant="wide" />
            <div style={{
              position: 'absolute', top: 14, left: 14, padding: '4px 10px', borderRadius: 999,
              background: 'rgba(247,242,232,0.85)', backdropFilter: 'blur(6px)',
              fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--atlas-gold-deep)', fontWeight: 600,
            }}>{product.brand} · EU</div>
          </div>
        </div>

        <div>
          <div className="atlas-eyebrow" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: 'var(--atlas-gold)' }}>{({ beauty: 'Beauté', home: 'Maison', fashion: 'Mode' })[product.cat]}</span>
            <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--atlas-gold-line)' }} />
            <span>{product.brand}</span>
          </div>
          <div className="atlas-display" style={{ fontSize: 36, lineHeight: 1.12, letterSpacing: '-0.015em', marginBottom: 18 }}>{name}</div>
          <div style={{ fontSize: 15, color: 'var(--atlas-ink-soft)', lineHeight: 1.55, marginBottom: 24 }}>
            {desc} — produit authentique sourcé en Europe, livré au Maroc au prochain cycle.
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 28 }}>
            <div className="atlas-display atlas-mono-num" style={{ fontSize: 36 }}>€{product.price.toFixed(2)}</div>
            <div style={{ fontSize: 12, color: 'var(--atlas-muted)' }}>livraison incluse</div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, border: '1px solid var(--atlas-line-m)', borderRadius: 'var(--atlas-r-s)', padding: '4px 6px' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={qbtn}>−</button>
              <span className="atlas-mono-num" style={{ minWidth: 26, textAlign: 'center', fontWeight: 500 }}>{qty}</span>
              <button onClick={() => setQty(q => Math.min(99, q + 1))} style={qbtn}>+</button>
            </div>
            <button className="atlas-btn atlas-btn-primary" style={{ flex: 1, padding: '14px 22px', position: 'relative' }} onClick={add} disabled={product.stock === 0}>
              <span style={{ opacity: added ? 0 : 1, transition: 'opacity 200ms' }}>
                Ajouter au panier — €{(product.price * qty).toFixed(2)}
              </span>
              {added && (
                <span style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, color: 'var(--atlas-gold-tint)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7l4 4 6-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
                  Ajouté · {inCart ? inCart.qty : qty}
                </span>
              )}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, paddingTop: 24, borderTop: '1px solid var(--atlas-line)' }}>
            <Fact label="Origine" value="Sourcé en France" />
            <Fact label="Prochain départ" value="5 du mois" />
            <Fact label="Retour" value="Échange sous 15 jours" />
            <Fact label="Question" value="WhatsApp 7j/7" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 80px', borderTop: '1px solid var(--atlas-gold-line)' }}>
          <div className="atlas-eyebrow" style={{ marginTop: 36, marginBottom: 18 }}>Aussi dans la même catégorie</div>
          <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {related.map(p => (
              <ProductCard key={p.id} product={p} cart={cart} variant="desktop" onOpen={(id) => { navigate(`/product/${id}`); window.scrollTo(0, 0) }} />
            ))}
          </div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </>
  )
}

const qbtn = {
  width: 32, height: 32, border: 'none', background: 'transparent',
  borderRadius: 6, fontSize: 18, color: 'var(--atlas-ink)', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
}

function Fact({ label, value }) {
  return (
    <div>
      <div className="atlas-eyebrow" style={{ fontSize: 9, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13 }}>{value}</div>
    </div>
  )
}