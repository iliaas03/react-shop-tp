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
