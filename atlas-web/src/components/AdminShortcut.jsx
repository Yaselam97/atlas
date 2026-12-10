import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminShortcut() {
  const navigate = useNavigate()
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'O' || e.key === 'o')) {
        e.preventDefault()
        navigate('/admin/login')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [navigate])
  return null
}