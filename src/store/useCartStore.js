import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Store global do carrinho.
 *
 * Tudo o que diz respeito ao carrinho fica aqui: o estado (items) e as
 * ações que o modificam (addItem, removeItem...). Nenhum componente precisa
 * receber o carrinho por props: cada um "assina" só a parte que usa.
 *
 * O middleware `persist` grava o estado no localStorage, então o carrinho
 * sobrevive a um F5.
 */
export const useCartStore = create(
  persist(
    (set) => ({
      // ---------- estado ----------
      items: [], // [{ id, name, price, emoji, qty }]

      // ---------- ações ----------
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
              ),
            }
          }
          return { items: [...state.items, { ...product, qty: 1 }] }
        }),

      changeQty: (id, delta) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
            .filter((i) => i.qty > 0),
        })),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      clear: () => set({ items: [] }),
    }),
    { name: 'demo-zustand-cart' }, // chave usada no localStorage
  ),
)

// ---------- seletores ----------
// Funções puras que derivam informação do estado. Como retornam números,
// o componente só re-renderiza quando o número muda de fato.
export const selectCount = (state) =>
  state.items.reduce((sum, i) => sum + i.qty, 0)

export const selectTotal = (state) =>
  state.items.reduce((sum, i) => sum + i.qty * i.price, 0)
