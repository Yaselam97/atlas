import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { apiFetch } from '../api/client'

export const useAuth = create(
  persist(
    (set) => ({
      authed: false,
      email:  null,
      role:   null,

      login: async (email, password) => {
        const data = await apiFetch('/api/auth/login', {
          method: 'POST',
          body:   JSON.stringify({ email, password }),
        })
        localStorage.setItem('atlas_token', data.token)
        set({ authed: true, email: data.email, role: data.role })
        return data
      },

      logout: () => {
        localStorage.removeItem('atlas_token')
        set({ authed: false, email: null, role: null })
      },
    }),
    { name: 'atlas-auth' }
  )
)