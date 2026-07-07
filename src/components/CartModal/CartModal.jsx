import { useCartContext } from '../../context/CartContext'

// Fenêtre modale affichant le contenu du panier : liste des articles,
// suppression individuelle, vidage complet et total
export default function CartModal({ onClose }) {
  // useContext : toutes les données/actions du panier viennent du contexte,
  // sans avoir besoin de les faire transiter par des props depuis App
  const { cart, removeFromCart, clearCart, cartTotal } = useCartContext()

  return (
    <>
      <div className="modal d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-scrollable" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                <i className="bi bi-cart3 me-2"></i>
                Mon panier
              </h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>

            <div className="modal-body">
              {cart.length === 0 ? (
                <p className="text-muted text-center mb-0">Votre panier est vide.</p>
              ) : (
                <ul className="list-group">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <div className="fw-semibold">{item.title}</div>
                        <small className="text-muted">
                          {item.quantity} x {item.price.toFixed(2)} €
                        </small>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="modal-footer d-flex justify-content-between align-items-center">
              <strong>Total : {cartTotal.toFixed(2)} €</strong>
              <div>
                <button
                  type="button"
                  className="btn btn-outline-secondary me-2"
                  onClick={clearCart}
                  disabled={cart.length === 0}
                >
                  Vider le panier
                </button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  )
}
