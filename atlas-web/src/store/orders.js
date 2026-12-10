import { create } from 'zustand'
import { apiFetch } from '../api/client'
import { mapOrder } from '../api/mappers'

export const useOrders = create((set, get) => ({
  orders:  [],
  loading: false,
  error:   null,

  // admin: carica tutti gli ordini
  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await apiFetch('/api/admin/orders')
      set({ orders: res.data.map(mapOrder), loading: false })
    } catch (e) {
      set({ error: e.message, loading: false })
    }
  },

  // cliente: crea nuovo ordine
  add: async (order) => {
    const created = await apiFetch('/api/orders', {
      method: 'POST',
      body:   JSON.stringify({
        customerName:  order.name,
        phone:         order.phone,
        city:          order.city,
        address:       order.address ?? '',
        paymentMethod: order.pay,
        cycleDate:     order.cycle,
        note:          order.note ?? '',
        items:         order.items.map(i => ({
          productId: i.id,
          qty:       i.qty,
        })),
      }),
    })
    return mapOrder(created)
  },

  // cliente: legge un ordine by id (tracking)
  fetchById: async (id) => {
    const data = await apiFetch(`/api/orders/${id}`)
    return mapOrder(data)
  },

  byId: (id) => get().orders.find(o => o.id === id),

  setStatus: async (id, status) => {
    await apiFetch(`/api/admin/orders/${id}/status`, {
      method: 'PATCH',
      body:   JSON.stringify({ status }),
    })
    set(s => ({
      orders: s.orders.map(o => o.id === id ? { ...o, status } : o)
    }))
  },

  setNote: async (id, note) => {
    await apiFetch(`/api/admin/orders/${id}/note`, {
      method: 'PATCH',
      body:   JSON.stringify({ note }),
    })
    set(s => ({
      orders: s.orders.map(o => o.id === id ? { ...o, note } : o)
    }))
  },

  remove: async (id) => {
    await apiFetch(`/api/admin/orders/${id}`, { method: 'DELETE' })
    set(s => ({ orders: s.orders.filter(o => o.id !== id) }))
  },
}))