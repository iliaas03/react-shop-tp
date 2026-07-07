// Pied de page simple, affiché sur toutes les pages
export default function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto">
      <div className="container">
        <small>&copy; {new Date().getFullYear()} React Shop — TP Hooks React</small>
      </div>
    </footer>
  )
}
