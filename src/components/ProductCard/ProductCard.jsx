// Carte d'affichage d'un produit unique, avec bouton d'ajout au panier
export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.thumbnail}
        className="card-img-top"
        alt={product.title}
        style={{ objectFit: 'cover', height: '200px' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text text-warning mb-1">
          <i className="bi bi-star-fill"></i> {product.rating}
        </p>
        <p className="card-text fw-bold fs-5">{product.price.toFixed(2)} €</p>
        <button
          type="button"
          className="btn btn-primary mt-auto"
          onClick={() => onAddToCart(product)}
        >
          <i className="bi bi-cart-plus me-1"></i>
          Ajouter au panier
        </button>
      </div>
    </div>
  )
}
