import { useState, useEffect, useCallback, useMemo } from 'react'

const STORAGE_KEY = 'react-shop-cart'

// Hook personnalisé qui encapsule toute la logique métier du panier :
// état, persistance localStorage, actions et valeurs dérivées
export function useCart() {
  // Initialisation paresseuse : la fonction passée à useState n'est exécutée
  // qu'au tout premier rendu, pas à chaque re-rendu
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  // Synchronisation du panier vers le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // useCallback : on conserve la même référence de fonction entre les rendus
  // tant que ses dépendances ne changent pas (ici aucune), ce qui est
  // essentiel puisque cette fonction est diffusée via le CartContext
  const addToCart = useCallback((product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id)
      if (existing) {
        // Le produit est déjà présent : on incrémente la quantité
        // au lieu de créer un doublon dans le panier
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  // useMemo : ces valeurs dérivées ne sont recalculées que si "cart" change,
  // évitant un recalcul inutile à chaque rendu du composant
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  )

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  )

  return { cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal }
}
