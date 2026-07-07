import ProductCard from '../ProductCard/ProductCard'

// Données fictives utilisées le temps de valider l'affichage,
// avant le branchement de l'API dummyjson à l'étape 3
const products = [
  { id: 1, title: 'Produit test', price: 9.99, thumbnail: 'https://placehold.co/300x200', rating: 4.5 },
]

export default function ProductList() {
  return (
    <div className="container py-4">
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <ProductCard
              product={product}
              onAddToCart={(p) => console.log('Ajout au panier', p)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
