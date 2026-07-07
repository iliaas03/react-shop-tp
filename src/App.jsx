import { useState } from 'react'
import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import ProductList from './components/ProductList/ProductList'
import CartModal from './components/CartModal/CartModal'

function App() {
  // Étape 1 : les trois états principaux de l'application
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <ProductList
          searchQuery={searchQuery}
          page={currentPage}
          onPageChange={setCurrentPage}
        />
      </main>

      <Footer />

      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </>
  )
}

export default App
