import { createContext, useContext } from 'react'
import { useCart } from '../hooks/useCart'

// Contexte permettant de partager l'état du panier dans toute l'application
// sans avoir à faire transiter les props de composant en composant
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const cart = useCart()

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>
}

// Hook pratique pour consommer le contexte du panier
export function useCartContext() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCartContext doit être utilisé à l\'intérieur d\'un CartProvider')
  }
  return context
}
