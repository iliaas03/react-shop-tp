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

---

## Étape 3 — useEffect : chargement des données

**Fichiers modifiés :** `src/hooks/useProducts.js`, `src/components/ProductList/ProductList.jsx`

`useProducts(searchQuery, page)` récupère désormais les produits depuis `dummyjson.com` (navigation ou recherche selon le cas), et `ProductList` affiche la pagination.

**Commit :** `step3: fetch products with useEffect, pagination`

### Q3.1 — Pourquoi utiliser useEffect pour les appels réseau ?

Un composant fonctionnel est exécuté à chaque rendu et doit rester une fonction qui transforme des props/état en JSX. Si l'on plaçait un `fetch()` directement dans le corps du composant (ou du hook), il serait relancé à chaque rendu. Or la réponse du fetch déclenche typiquement un `setState`, qui provoque lui-même un nouveau rendu, qui relance un nouveau fetch, etc. : on obtient une boucle infinie de requêtes qui fait planter le navigateur et surcharge l'API. `useEffect` exécute ce code *après* le rendu, uniquement lorsque ses dépendances changent, ce qui évite ce problème.

### Q3.2 — Quel est le rôle du tableau de dépendances [searchQuery, page] ?

Ce tableau indique à React de ne ré-exécuter l'effet que si `searchQuery` ou `page` a changé depuis le rendu précédent.

- **Si le tableau était vide `[]`** : l'effet ne s'exécuterait qu'une seule fois, juste après le tout premier rendu. Changer de page ou taper une recherche ne déclencherait plus aucun nouveau fetch : la liste resterait figée sur les données initiales.
- **Si on l'omettait complètement** : l'effet s'exécuterait après *chaque* rendu du composant, ce qui recrée le problème de boucle infinie décrit en Q3.1 (fetch → setState → rendu → effet → fetch…).

### Q3.3 — Montrer votre implémentation du useEffect dans useProducts

```js
useEffect(() => {
  // AbortController : permet d'annuler une requête devenue obsolète,
  // par exemple si l'utilisateur change de page avant la fin du fetch précédent
  const controller = new AbortController()

  async function fetchProducts() {
    setLoading(true)
    setError(null)

    const skip = (page - 1) * LIMIT
    const url = searchQuery
      ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}&limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`

    try {
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`)
      }
      const data = await response.json()
      setProducts(data.products)
      setTotalPages(Math.max(1, Math.ceil(data.total / LIMIT)))
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  fetchProducts()

  // Nettoyage : on annule la requête en cours si l'effet est rejoué
  // (nouvelle recherche/page) ou si le composant est démonté
  return () => controller.abort()
}, [searchQuery, page])
```

### Q3.4 — Capture d'écran : les produits s'affichent, la pagination fonctionne

<!-- CAPTURE D'ÉCRAN : page 2 chargée, avec la pagination visible -->

![Produits page 2](./screenshots/step3-page2.png)

---

## Étape 4 — Hook personnalisé useDebounce

**Fichiers modifiés :** `src/hooks/useDebounce.js`, `src/App.jsx`

`useDebounce(value, delay)` est implémenté et utilisé dans `App.jsx` via `const debouncedQuery = useDebounce(searchQuery, 400)`, transmis à `ProductList` à la place de `searchQuery`.

**Commit :** `step4: add useDebounce custom hook`

### Q4.1 — Qu'est-ce que le debounce et pourquoi est-il utile ici ?

Le debounce consiste à retarder le déclenchement d'une action tant que la valeur qui la provoque continue de changer, et à ne l'exécuter qu'une fois qu'un délai s'est écoulé sans nouvelle sollicitation. Sans debounce, chaque frappe clavier déclencherait immédiatement une nouvelle requête vers l'API : taper « phone » lettre par lettre enverrait 5 requêtes (`p`, `ph`, `pho`, `phon`, `phone`). Cela gaspille de la bande passante, surcharge inutilement le serveur, et peut provoquer un affichage incohérent si les réponses reviennent dans le désordre (race condition entre les requêtes).

### Q4.2 — Quel est le rôle de la fonction de nettoyage (cleanup) retournée par useEffect ?

La fonction de nettoyage est exécutée juste avant que l'effet ne soit rejoué, ou au démontage du composant. Ici, `return () => clearTimeout(timer)` est indispensable car à chaque frappe, un nouveau `setTimeout` de 400 ms est programmé : sans annuler le précédent, tous les timers déclenchés par les frappes intermédiaires finiraient par s'exécuter les uns après les autres et écraseraient `debouncedValue` avec des valeurs obsolètes. Le cleanup garantit qu'un seul timer arrive réellement à son terme : celui correspondant à la dernière frappe de l'utilisateur.

### Q4.3 — Montrer votre implémentation complète de useDebounce

```js
import { useState, useEffect } from 'react'

// Hook personnalisé qui retarde la mise à jour d'une valeur : elle n'est
// répercutée que si "value" reste stable pendant la durée du délai
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
```

### Q4.4 — Preuve du debounce dans les DevTools réseau

<!-- CAPTURE D'ÉCRAN : onglet Réseau montrant une seule requête envoyée après la pause de frappe -->

![Debounce réseau](./screenshots/step4-network.png)

---

## Étape 5 — Hook personnalisé useCart : useCallback + useMemo

**Fichiers modifiés :** `src/hooks/useCart.js`, `src/context/CartContext.jsx`

`useCart()` gère l'état du panier (initialisé depuis `localStorage`), le synchronise via `useEffect`, expose `addToCart`, `removeFromCart`, `clearCart` mémorisées avec `useCallback`, ainsi que `cartCount` et `cartTotal` mémorisés avec `useMemo`. Le hook est branché dans `CartContext.jsx`, et `App.jsx` enveloppe désormais l'application dans `<CartProvider>`.

**Commit :** `step5: implement useCart with localStorage`

### Q5.1 — Pourquoi utiliser useCallback pour addToCart, removeFromCart et clearCart ?

Sans `useCallback`, ces fonctions seraient recréées (nouvelle référence en mémoire) à chaque rendu du composant qui les définit. C'est particulièrement problématique ici car elles sont diffusées via `CartContext.Provider` : toute nouvelle référence de fonction produit une nouvelle valeur de contexte, ce qui force React à re-rendre **tous** les composants consommateurs du contexte (`NavBar`, `ProductList`, `CartModal`), même si rien de pertinent n'a réellement changé pour eux. Le contexte a justement pour but de centraliser l'état pour éviter des re-rendus superflus ; sans `useCallback`, cet avantage disparaît.

### Q5.2 — Pourquoi utiliser useMemo pour cartCount et cartTotal ? Quelle est la différence avec useCallback ?

`useMemo` mémorise une **valeur calculée** (le résultat d'un calcul), alors que `useCallback` mémorise **la fonction elle-même** (sa référence, pour qu'elle ne soit pas recréée). `cartCount` et `cartTotal` sont des nombres dérivés du tableau `cart` via un `reduce` : `useMemo` évite de refaire ce calcul à chaque rendu si `cart` n'a pas changé. `useCallback` n'aurait pas eu de sens ici car on veut obtenir directement la valeur numérique, pas une fonction à invoquer plus tard.

### Q5.3 — Montrer votre implémentation de addToCart avec useCallback

```js
// useCallback : on conserve la même référence de fonction entre les rendus
// tant que ses dépendances ne changent pas (ici aucune), ce qui est
// essentiel puisque cette fonction est diffusée via le CartContext
const addToCart = useCallback((product) => {
  setCart((prevCart) => {
    const existing = prevCart.find((item) => item.id === product.id)
    if (existing) {
      // Le produit est déjà présent : on incrémente la quantité
      // au lieu de créer un doublon dans le panier
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }
    return [...prevCart, { ...product, quantity: 1 }]
  })
}, [])
```

### Q5.4 — Preuve de la persistance localStorage

<!-- CAPTURE D'ÉCRAN : onglet Application > Local Storage après ajout de 2-3 produits puis F5 -->

![localStorage](./screenshots/step5-localstorage.png)

---

## Étape 6 — useContext : consommation du contexte

**Fichiers modifiés :** `src/components/NavBar/NavBar.jsx`, `src/components/ProductList/ProductList.jsx`, `src/components/CartModal/CartModal.jsx`

**Commit :** `step6: consume CartContext in components`

### Q6.1 — Quel problème useContext résout-il par rapport au props drilling ?

Sans contexte, `addToCart` devrait être défini dans `App` (ou dans le `CartProvider`), puis transmis en prop à `ProductList` (`App → ProductList`), qui devrait lui-même le retransmettre en prop à chaque `ProductCard` (`ProductList → ProductCard`) — alors que `ProductList` lui-même n'en a besoin que pour le retransmettre. Chaque composant intermédiaire devrait déclarer et faire suivre cette prop même sans l'utiliser directement.

Avec `useContext`, `ProductList` appelle directement `useCartContext()` pour récupérer `addToCart` depuis le `CartProvider`, sans que `App` ait quoi que ce soit à transmettre. Le chemin devient `CartProvider → ProductList` (lecture directe du contexte), ce qui supprime l'intermédiaire inutile.

### Q6.2 — Montrer l'appel à useCartContext() dans CartModal

```jsx
// useContext : toutes les données/actions du panier viennent du contexte,
// sans avoir besoin de les faire transiter par des props depuis App
const { cart, removeFromCart, clearCart, cartTotal } = useCartContext()
```

### Q6.3 — Montrer le rendu d'un article dans la liste du panier

```jsx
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
```

### Q6.4 — Capture d'écran : panier fonctionnel

<!-- CAPTURE D'ÉCRAN : au moins 2 produits différents dont un en double, modale ouverte, badge + articles + total visibles -->

![Panier fonctionnel](./screenshots/step6-cart.png)

---

## Étape 7 — Finitions et vérifications

**Commit :** `step7: polish and final verification`

### Checklist finale

- [x] La recherche est débouncée (une seule requête après 400 ms de pause)
- [x] La pagination fonctionne en mode navigation (sans recherche)
- [x] Ajouter le même produit deux fois → la quantité s'incrémente (pas de doublon)
- [x] Le panier est restauré après rafraîchissement de la page (F5)
- [x] Le badge de la NavBar affiche le nombre total d'articles correct
- [x] La suppression d'un article met à jour le badge et le total
- [x] « Vider le panier » vide la liste et le localStorage
- [x] Le total affiché dans la modale est correct

### Q7.1 — Bilan : quel hook vous a semblé le plus difficile à comprendre et pourquoi ?

Le hook le plus délicat a été `useEffect`, notamment dans `useProducts`. Ce n'est pas la syntaxe qui pose problème, mais le raisonnement sur le cycle de rendu : comprendre pourquoi un tableau de dépendances mal choisi peut provoquer une boucle infinie de requêtes, pourquoi il faut annuler (`AbortController`) une requête devenue obsolète quand l'utilisateur change rapidement de page ou de recherche, et comment cet effet interagit avec `useDebounce` (lui-même basé sur un `useEffect` avec nettoyage de timer). C'est la combinaison de plusieurs effets qui communiquent entre eux via les props qui a demandé le plus de réflexion, contrairement à `useState` ou `useMemo` dont le comportement est plus direct à anticiper.

### Q7.2 — Capture d'écran finale

<!-- CAPTURE D'ÉCRAN : application complète et fonctionnelle, grille de produits visible, badge du panier non nul -->

![Application finale](./screenshots/step7-final.png)

---

## Référence rapide des hooks utilisés

| Hook          | Fichier(s)                                                  | Rôle                                         |
| ------------- | ------------------------------------------------------------ | --------------------------------------------- |
| `useState`    | `App.jsx`, `useProducts.js`, `useCart.js`, `useDebounce.js`   | Gérer les états locaux                        |
| `useEffect`   | `useProducts.js`, `useCart.js`, `useDebounce.js`              | Effets de bord (fetch, localStorage, timer)   |
| `useContext`  | `NavBar.jsx`, `ProductList.jsx`, `CartModal.jsx`              | Consommer le contexte panier                  |
| `useCallback` | `useCart.js`                                                  | Mémoriser les fonctions du panier              |
| `useMemo`     | `useCart.js`                                                  | Calculer `cartCount` et `cartTotal`            |

## Ressources

- [Documentation React — Hooks](https://react.dev/reference/react)
- [API dummyjson.com/products](https://dummyjson.com/docs/products)
- [Bootstrap 5](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
