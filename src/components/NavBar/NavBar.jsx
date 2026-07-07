import { useCartContext } from '../../context/CartContext'

// Barre de navigation : logo, champ de recherche et bouton panier avec badge
export default function NavBar({ searchQuery, onSearchChange, onCartClick }) {
  // useContext : on lit directement cartCount sans le faire transiter par App
  const { cartCount } = useCartContext()

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <span className="navbar-brand fw-bold">
          <i className="bi bi-shop me-2"></i>
          React Shop
        </span>

        <form
          className="d-flex flex-grow-1 mx-3"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            className="form-control"
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </form>

        <button
          type="button"
          className="btn btn-outline-light position-relative"
          onClick={onCartClick}
        >
          <i className="bi bi-cart3"></i>
          <span className="ms-1 d-none d-sm-inline">Panier</span>
          {cartCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
