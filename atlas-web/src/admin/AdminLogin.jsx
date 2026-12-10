import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth.js'
import AtlasWordmark from '../components/AtlasWordmark.jsx'

export default function AdminLogin() {
  const [email, setEmail]   = useState('')
  const [pw, setPw]         = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const submit = async () => {
    if (!email || pw.length < 4) { setError('Compila tutti i campi'); return }
    setLoading(true)
    setError('')
    try {
      await login(email, pw)
      navigate('/admin')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--atlas-bg)' }}>
      <div style={{ background: 'var(--atlas-paper)', border: '1px solid var(--atlas-line)', borderRadius: 'var(--atlas-r-l)', padding: '48px 56px', width: 'min(420px, 95vw)', textAlign: 'center' }}>
        <AtlasWordmark size={22} sub="Admin" />
        <div className="atlas-display" style={{ fontSize: 28, marginTop: 32, marginBottom: 8 }}>Accès admin</div>
        <div style={{ fontSize: 13, color: 'var(--atlas-muted)', marginBottom: 28 }}>Réservé à l'équipe Atlas.</div>

        <input
          type="email" value={email}
          onChange={e => { setEmail(e.target.value); setError('') }}
          placeholder="email" className="atlas-input"
          style={{ marginBottom: 10 }}
        />
        <input
          type="password" autoFocus value={pw}
          onChange={e => { setPw(e.target.value); setError('') }}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="••••••••" className="atlas-input"
          style={{ textAlign: 'center', letterSpacing: '0.4em', borderColor: error ? 'var(--atlas-warm)' : undefined }}
        />

        {error && (
          <div style={{ fontSize: 12, color: 'var(--atlas-warm)', marginTop: 8 }}>{error}</div>
        )}

        <button
          onClick={submit} disabled={loading}
          className="atlas-btn atlas-btn-primary"
          style={{ width: '100%', marginTop: 14, padding: 14 }}
        >
          {loading ? 'Connexion…' : 'Se connecter →'}
        </button>
      </div>
    </div>
  )
}