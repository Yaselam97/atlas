import { useEffect } from 'react'
import { Outlet, NavLink, Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth.js'
import { useOrders } from '../store/orders.js'
import { useProducts } from '../store/productsStore.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'

const linkStyle = ({ isActive }) => ({
  display: 'flex', alignItems: 'center', gap: 12,
  padding: '10px 14px', borderRadius: 'var(--atlas-r-s)',
  background: isActive ? 'var(--atlas-gold-tint)' : 'transparent',
  color: isActive ? 'var(--atlas-gold-deep)' : 'var(--atlas-muted)',
  fontFamily: 'var(--atlas-ui)', fontSize: 13, fontWeight: isActive ? 600 : 500,
  textDecoration: 'none', transition: 'all 150ms',
})

export default function AdminLayout() {
  const authed = useAuth(s => s.authed)
  const logout = useAuth(s => s.logout)
  const navigate = useNavigate()
  const fetchOrders = useOrders(s => s.fetch)
  const fetchProducts = useProducts(s => s.fetch)

  // Load orders and products from the API once the admin is signed in
  useEffect(() => {
    if (authed) { fetchOrders(); fetchProducts() }
  }, [authed])

  if (!authed) return <Navigate to="/admin/login" replace />

  const doLogout = () => { logout(); navigate('/admin/login') }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--atlas-bg)' }}>
      <aside style={{
        width: 240, background: 'var(--atlas-paper)',
        borderRight: '1px solid var(--atlas-line)',
        display: 'flex', flexDirection: 'column', padding: '28px 18px',
      }}>
        <div style={{ padding: '6px 8px 24px' }}><AtlasWordmark size={18} sub="Admin" /></div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 8 }}>
          <NavLink to="/admin" end style={linkStyle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.2" /><rect x="9" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.2" /><rect x="2" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.2" /><rect x="9" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.2" /></svg>
            Dashboard
          </NavLink>
          <NavLink to="/admin/orders" style={linkStyle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 4h10M3 8h10M3 12h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            Commandes
          </NavLink>
          <NavLink to="/admin/products" style={linkStyle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 5l6-3 6 3v6l-6 3-6-3V5zM2 5l6 3m0 0l6-3M8 8v7" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
            Produits
          </NavLink>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 20 }}>
          <div style={{ background: 'var(--atlas-surface)', borderRadius: 'var(--atlas-r)', padding: '14px 16px', marginBottom: 12 }}>
            <div className="atlas-eyebrow" style={{ marginBottom: 8 }}>Prochain départ</div>
            <div className="atlas-display" style={{ fontSize: 22, lineHeight: 1 }}>
              5 juin <span className="atlas-mono-num" style={{ color: 'var(--atlas-gold)' }}>·</span>
              <span className="atlas-mono-num" style={{ fontSize: 14, color: 'var(--atlas-muted)' }}> 10j</span>
            </div>
          </div>
          <button onClick={doLogout} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px',
            background: 'transparent', border: 'none', color: 'var(--atlas-muted)',
            fontFamily: 'var(--atlas-ui)', fontSize: 12, cursor: 'pointer', width: '100%', textAlign: 'left',
          }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M10 4V2H2v12h8v-2M14 8H6m0 0l3-3m-3 3l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Déconnexion
          </button>
          <Link to="/" style={{ display: 'block', padding: '8px 14px', color: 'var(--atlas-muted)', fontSize: 11, textDecoration: 'none', letterSpacing: '0.06em' }}>← Retour à la boutique</Link>
        </div>
      </aside>

      <main style={{ flex: 1, padding: '32px 40px 56px', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  )
}