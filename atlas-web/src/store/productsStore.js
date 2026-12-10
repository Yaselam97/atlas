import { create } from 'zustand'
import { apiFetch } from '../api/client'
import { mapProduct, mapProductToRequest } from '../api/mappers'

export const useProducts = create((set, get) => ({
  products: [],
  loading:  false,
  error:    null,

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const data = await apiFetch('/api/products')
      set({ products: data.map(mapProduct), loading: false })
    } catch (e) {
      set({ error: e.message, loading: false })
    }
  },

  byId: (id) => get().products.find(p => p.id === id),

  add: async (product) => {
    const created = await apiFetch('/api/products', {
      method: 'POST',
      body:   JSON.stringify(mapProductToRequest(product)),
    })
    set(s => ({ products: [...s.products, mapProduct(created)] }))
    return mapProduct(created)
  },

  update: async (id, patch) => {
    const updated = await apiFetch(`/api/products/${id}`, {
      method: 'PATCH',
      body:   JSON.stringify(mapProductToRequest(patch)),
    })
    set(s => ({
      products: s.products.map(p => p.id === id ? mapProduct(updated) : p)
    }))
    return mapProduct(updated)
  },

  remove: async (id) => {
    await apiFetch(`/api/products/${id}`, { method: 'DELETE' })
    set(s => ({ products: s.products.filter(p => p.id !== id) }))
  },
}))