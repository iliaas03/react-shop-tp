import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { useDebounce } from './hooks/useDebounce'
import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import ProductList from './components/ProductList/ProductList'
import CartModal from './components/CartModal/CartModal'

function App() {
  // Étape 1 : les trois états principaux de l'application
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Étape 4 : la recherche envoyée à ProductList n'est mise à jour
  // qu'une fois l'utilisateur arrêté de taper pendant 400 ms
  const debouncedQuery = useDebounce(searchQuery, 400)

  const handleSearchChange = (value) => {
    setSearchQuery(value)
    // On revient à la première page à chaque nouvelle recherche
    setCurrentPage(1)
  }

  return (
    // Étape 5 : le CartProvider rend useCart() disponible à tous les
    // composants descendants via le contexte
    <CartProvider>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <ProductList
          searchQuery={debouncedQuery}
          page={currentPage}
          onPageChange={setCurrentPage}
        />
      </main>

      <Footer />

      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </CartProvider>
  )
}

export default App
