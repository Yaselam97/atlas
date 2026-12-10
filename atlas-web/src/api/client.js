const BASE = import.meta.env.VITE_API_URL ?? 'https://localhost:7087'

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('atlas_token')

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (res.status === 204) return null
  const data = await res.json()
  if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`)
  return data
}