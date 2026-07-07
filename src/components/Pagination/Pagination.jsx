// Pagination simple : bouton précédent, indicateur de page, bouton suivant
export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <nav aria-label="Pagination des produits" className="d-flex justify-content-center my-4">
      <ul className="pagination">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
          >
            Précédent
          </button>
        </li>
        <li className="page-item active">
          <span className="page-link">
            Page {page} / {totalPages}
          </span>
        </li>
        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
          >
            Suivant
          </button>
        </li>
      </ul>
    </nav>
  )
}
