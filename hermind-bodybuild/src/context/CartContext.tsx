import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; size?: string }
  | { type: 'REMOVE_ITEM'; productId: string; size?: string }
  | { type: 'UPDATE_QTY'; productId: string; quantity: number; size?: string }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const key = action.product.id + (action.size ?? '')
      const exists = state.items.find(
        (i) => i.product.id === action.product.id && i.selectedSize === action.size,
      )
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id && i.selectedSize === action.size
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        }
      }
      void key
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1, selectedSize: action.size }],
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.selectedSize === action.size),
        ),
      }
    case 'UPDATE_QTY':
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => !(i.product.id === action.productId && i.selectedSize === action.size),
          ),
        }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId && i.selectedSize === action.size
            ? { ...i, quantity: action.quantity }
            : i,
        ),
      }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen }
    case 'OPEN_CART':
      return { ...state, isOpen: true }
    case 'CLOSE_CART':
      return { ...state, isOpen: false }
    default:
      return state
  }
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  itemCount: number
  subtotal: number
  addItem: (product: Product, size?: string) => void
  removeItem: (productId: string, size?: string) => void
  updateQty: (productId: string, quantity: number, size?: string) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false })

  const addItem = useCallback((product: Product, size?: string) =>
    dispatch({ type: 'ADD_ITEM', product, size }), [])
  const removeItem = useCallback((productId: string, size?: string) =>
    dispatch({ type: 'REMOVE_ITEM', productId, size }), [])
  const updateQty = useCallback((productId: string, quantity: number, size?: string) =>
    dispatch({ type: 'UPDATE_QTY', productId, quantity, size }), [])
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), [])
  const toggleCart = useCallback(() => dispatch({ type: 'TOGGLE_CART' }), [])
  const openCart = useCallback(() => dispatch({ type: 'OPEN_CART' }), [])
  const closeCart = useCallback(() => dispatch({ type: 'CLOSE_CART' }), [])

  const itemCount = state.items.reduce((acc, i) => acc + i.quantity, 0)
  const subtotal = state.items.reduce((acc, i) => acc + i.product.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ ...state, itemCount, subtotal, addItem, removeItem, updateQty, clearCart, toggleCart, openCart, closeCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
