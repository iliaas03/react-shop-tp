import { useProducts } from '../../hooks/useProducts'
import { useCartContext } from '../../context/CartContext'
import ProductCard from '../ProductCard/ProductCard'
import Pagination from '../Pagination/Pagination'

// Liste des produits : branche le hook useProducts (fetch + pagination)
// et affiche la grille Bootstrap ainsi que la pagination
export default function ProductList({ searchQuery, page, onPageChange }) {
  const { products, totalPages, loading, error } = useProducts(searchQuery, page)
  // useContext : addToCart provient directement du CartContext, sans props drilling
  const { addToCart } = useCartContext()

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return <div className="alert alert-danger m-4">Erreur : {error}</div>
  }

  if (products.length === 0) {
    return <div className="alert alert-info m-4">Aucun produit trouvé.</div>
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <ProductCard product={product} onAddToCart={addToCart} />
          </div>
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )
}
