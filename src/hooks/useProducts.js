import { useState, useEffect } from 'react'

const LIMIT = 12

// Hook personnalisé chargé de récupérer les produits depuis l'API dummyjson,
// en tenant compte de la recherche (searchQuery) et de la pagination (page)
export function useProducts(searchQuery, page) {
  const [products, setProducts] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // AbortController : permet d'annuler une requête devenue obsolète,
    // par exemple si l'utilisateur change de page avant la fin du fetch précédent
    const controller = new AbortController()

    async function fetchProducts() {
      setLoading(true)
      setError(null)

      const skip = (page - 1) * LIMIT
      const url = searchQuery
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}&limit=${LIMIT}&skip=${skip}`
        : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`

      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        const data = await response.json()
        setProducts(data.products)
        setTotalPages(Math.max(1, Math.ceil(data.total / LIMIT)))
      } catch (err) {
        // On ignore l'erreur provoquée par notre propre annulation
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()

    // Nettoyage : on annule la requête en cours si l'effet est rejoué
    // (nouvelle recherche/page) ou si le composant est démonté
    return () => controller.abort()
  }, [searchQuery, page])

  return { products, totalPages, loading, error }
}
