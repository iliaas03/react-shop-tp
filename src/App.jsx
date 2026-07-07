import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import ProductList from './components/ProductList/ProductList'
import CartModal from './components/CartModal/CartModal'

// TODO étape 1 : remplacer ces variables figées par de vrais useState
const searchQuery = ''
const currentPage = 1
const isCartOpen = false

function App() {
  return (
    <>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={() => {}}
        onCartClick={() => {}}
      />

      <main>
        <ProductList
          searchQuery={searchQuery}
          page={currentPage}
          onPageChange={() => {}}
        />
      </main>

      <Footer />

      {isCartOpen && <CartModal onClose={() => {}} />}
    </>
  )
}

export default App
