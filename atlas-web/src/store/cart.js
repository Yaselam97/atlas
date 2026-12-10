import { create } from 'zustand'

export const useCart = create((set, get) => ({
  items: [],
  add: (product) => set((s) => {
    const ex = s.items.find(i => i.id === product.id)
    if (ex) return { items: s.items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) }
    return { items: [...s.items, { id: product.id, price: product.price, qty: 1 }] }
  }),
  setQty: (id, qty) => set((s) => qty <= 0
    ? { items: s.items.filter(i => i.id !== id) }
    : { items: s.items.map(i => i.id === id ? { ...i, qty } : i) }),
  clear: () => set({ items: [] }),
  count: () => get().items.reduce((s, i) => s + i.qty, 0),
  total: () => get().items.reduce((s, i) => s + i.qty * i.price, 0),
}))