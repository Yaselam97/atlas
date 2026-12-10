import { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Lenis from 'lenis'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import { useCart } from '../store/cart.js'
import { useProducts } from '../store/productsStore.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'
import { LangSwitch, BrandMarquee, ShipmentHero, CategoryChips, CartButton } from '../components/AtlasUI.jsx'
import ProductCard from '../components/ProductCard.jsx'
import CartDrawer from '../components/CartDrawer.jsx'

// Lazy: three.js resta in un chunk separato, il primo paint è immediato
const AtlasHero3D = lazy(() => import('../components/AtlasHero3D.jsx'))

function HeroFallback({ tagline }) {
  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--atlas-bg)' }}>
      <div style={{ textAlign: 'center', padding: '0 24px' }}>
        <AtlasWordmark size={64} />
        <p className="atlas-hero-tagline" style={{ marginTop: 18 }}>{tagline}</p>
      </div>
    </div>
  )
}

export default function ShopPage() {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang]
  const navigate = useNavigate()
  const cart = useCart()
  const { products, loading, error, fetch } = useProducts()
  const [cat, setCat] = useState('all')
  const [cartOpen, setCartOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const collectionRef = useRef(null)
  const lenisRef = useRef(null)

  useEffect(() => { fetch() }, [])

  // Navbar: trasparente in cima, vetro smerigliato appena si scrolla
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Smooth scroll di lusso (Lenis) — solo su questa pagina
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    lenisRef.current = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])

  const scrollToCollection = () => {
    const el = collectionRef.current
    if (!el) return
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  const filtered = useMemo(
    () => products.filter(p => cat === 'all' || p.cat === cat),
    [cat, products]
  )

  return (
    <>
      {/* Navbar fissa: layout inline (non dipende dal CSS) + dir ltr,
          identica in tutte le lingue */}
      <div
        className={'atlas-topnav' + (scrolled ? ' atlas-scrolled' : '')}
        dir="ltr"
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px' }}
      >
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
          <Link to="/about" className="atlas-btn atlas-btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}>Notre histoire</Link>
        </div>
        <AtlasWordmark size={20} />
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 10 }}>
          <LangSwitch compact />
          <CartButton count={cart.count()} size="sm" onClick={() => setCartOpen(true)} />
        </div>
      </div>

      {/* Home immersiva 3D — la scena segue lo scroll */}
      <Suspense fallback={<HeroFallback tagline={T.tagline} />}>
        <AtlasHero3D onExplore={scrollToCollection} />
      </Suspense>

      {/* Collezione: velo sulle montagne che diventa beige pieno */}
      <div className="atlas-after-hero" ref={collectionRef}>
        <BrandMarquee speed={50} accent height={36} />

        <div className="atlas-scroll" style={{ padding: '16px 16px 120px', maxWidth: 1100, margin: '0 auto' }}>
          <ShipmentHero variant="mobile" />

          {loading && (
            <div style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="atlas-display" style={{ fontSize: 22, color: 'var(--atlas-muted)' }}>Chargement…</div>
            </div>
          )}

          {!loading && error && (
            <div style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div className="atlas-display" style={{ fontSize: 22, marginBottom: 12 }}>Erreur de connexion</div>
                <div style={{ fontSize: 14, color: 'var(--atlas-muted)', marginBottom: 20 }}>{error}</div>
                <button className="atlas-btn atlas-btn-primary" onClick={fetch}>Réessayer</button>
              </div>
            </div>
          )}

          {!loading && !error && (
            <>
              <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <CategoryChips active={cat} onChange={setCat} />
                <div style={{ fontSize: 11, color: 'var(--atlas-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {filtered.length} {filtered.length === 1 ? T.item : T.items}
                </div>
              </div>

              <div key={cat} style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} cart={cart} variant="desktop" index={i}
                    onOpen={id => navigate(`/product/${id}`)} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* FUORI da .atlas-after-hero: il suo z-index intrappolava il drawer
          in uno stacking context sotto la navbar */}
      {cart.count() > 0 && !cartOpen && (
        <div onClick={() => setCartOpen(true)} style={{ position: 'fixed', bottom: 16, left: 12, right: 12, maxWidth: 560, margin: '0 auto', background: 'var(--atlas-ink)', color: '#F7F2E8', borderRadius: 'var(--atlas-r-pill)', padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 16px 40px -12px rgba(26,23,20,0.6)', animation: 'atlas-fade-up 350ms cubic-bezier(.2,.7,.2,1)', zIndex: 60, cursor: 'pointer' }}>
        <div>
            <div style={{ fontSize: 11, opacity: 0.65 }}>{cart.count()} {cart.count() === 1 ? T.item : T.items}</div>
            <div className="atlas-display atlas-mono-num" style={{ fontSize: 18 }}>€{cart.total().toFixed(2)}</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{T.proceed}</div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </>
  )
}