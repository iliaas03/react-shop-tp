// TODO étape 6 : afficher le badge du nombre d'articles via useContext(CartContext)
export default function NavBar({ searchQuery, onSearchChange, onCartClick }) {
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

        <button type="button" className="btn btn-outline-light" onClick={onCartClick}>
          <i className="bi bi-cart3"></i>
          <span className="ms-1 d-none d-sm-inline">Panier</span>
        </button>
      </div>
    </nav>
  )
}
