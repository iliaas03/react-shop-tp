# React Shop — TP Hooks React

Boutique en ligne pédagogique mettant en œuvre les hooks React fondamentaux : `useState` · `useEffect` · `useContext` · `useCallback` · `useMemo` · hooks personnalisés.

**Auteur : Iliass AL ACHOURI**

## Mise en place

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.
On y trouve la NavBar « React Shop », une zone principale vide et le Footer.

---

## Restitution du travail

Un commit est effectué à la fin de chaque étape. Pour chaque question, ce fichier `README.md` est complété avec la réponse (explication, extrait de code ou capture d'écran).

---

## Étape 1 — useState : état de l'application

**Fichier modifié :** `src/App.jsx`

Les trois variables figées ont été remplacées par de vrais appels `useState`, et les callbacks `onSearchChange`, `onCartClick`, `onPageChange` et `onClose` ont été câblés.

**Commit :** `step1: wire App state with useState`

### Q1.1 — À quoi sert le hook useState ?

Le hook `useState` permet de déclarer une variable d'état à l'intérieur d'un composant fonctionnel. Contrairement à une simple variable JavaScript — qui serait réinitialisée à sa valeur de départ à chaque exécution de la fonction composant — la valeur gérée par `useState` est conservée par React entre les rendus successifs. De plus, appeler la fonction de mise à jour (ex. `setSearchQuery`) ne change pas seulement la valeur : elle prévient React qu'un nouveau rendu est nécessaire pour refléter ce changement dans l'interface, ce qu'une variable classique ne pourrait jamais déclencher.

### Q1.2 — Montrer votre implémentation des trois useState

```jsx
// Étape 1 : les trois états principaux de l'application
const [searchQuery, setSearchQuery] = useState('')
const [currentPage, setCurrentPage] = useState(1)
const [isCartOpen, setIsCartOpen] = useState(false)
```

### Q1.3 — Capture d'écran : la modale s'ouvre et se ferme

<!-- CAPTURE D'ÉCRAN : cliquer sur « Panier » puis sur « Fermer ». Insérer ici l'image de la modale ouverte (panier vide). -->

![Modale ouverte](./screenshots/step1-modal.png)

---

## Étape 2 — Composants ProductCard et ProductList

**Fichiers modifiés :** `src/components/ProductCard/ProductCard.jsx`, `src/components/ProductList/ProductList.jsx`

Le `onClick` du bouton « Ajouter au panier » a été câblé dans `ProductCard`, et la grille Bootstrap de `ProductCard` a été mise en place dans `ProductList` (avec des données fictives le temps de valider l'affichage, avant le branchement de l'API à l'étape 3).

**Commit :** `step2: render ProductCard with Add to Cart`

### Q2.1 — Qu'est-ce que le « props drilling » ?

Le props drilling consiste à faire transiter une donnée (ou une fonction) à travers plusieurs composants intermédiaires qui n'en ont eux-mêmes aucune utilité, uniquement pour qu'elle atteigne un composant enfant situé plus profondément dans l'arbre. Cela devient problématique quand l'arbre est profond : chaque composant intermédiaire doit déclarer et retransmettre des props qu'il n'utilise jamais lui-même, ce qui alourdit son code, complique la maintenance (ajouter/renommer une prop implique de modifier tous les niveaux intermédiaires) et nuit à la réutilisabilité des composants.

### Q2.2 — Montrer le rendu de la grille

```jsx
const products = [
  { id: 1, title: 'Produit test', price: 9.99, thumbnail: 'https://placehold.co/300x200', rating: 4.5 }
]

return (
  <div className="container py-4">
    <div className="row g-4">
      {products.map((product) => (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
          <ProductCard product={product} onAddToCart={(p) => console.log('Ajout au panier', p)} />
        </div>
      ))}
    </div>
  </div>
)
```

### Q2.3 — Capture d'écran : la grille avec le produit fictif

<!-- CAPTURE D'ÉCRAN : grille de produits avec la donnée fictive -->

![Grille de produits](./screenshots/step2-grid.png)
