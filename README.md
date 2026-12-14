# Rick and Morty - Catalogue des personnages

Application React qui affiche les personnages de la série Rick and Morty à partir de l'API publique [rickandmortyapi.com](https://rickandmortyapi.com). Projet final du module React.

## Fonctionnalités

- Page d'accueil de présentation
- Catalogue paginé des personnages (20 par page)
- Recherche par nom
- Filtre par statut (vivant, mort, inconnu)
- Fiche détaillée d'un personnage : statut, espèce, genre, origine, dernière position connue, nombre d'épisodes
- Gestion des trois états d'un appel réseau : chargement, erreur, résultat vide
- Page "introuvable" pour toute URL inconnue

## Technologies

- React
- Vite
- React Router (`react-router`)
- API REST Rick and Morty

## Prérequis

- Node.js (version récente recommandée)
- npm

## Installation et lancement

```bash
npm install
npm run dev
```

L'application est alors disponible sur `http://localhost:5173`.

Autres commandes :

```bash
npm run build     # génère la version de production dans dist/
npm run preview   # prévisualise la version de production
npm run lint      # vérifie le code avec ESLint
```

## Routes

| URL | Page |
|---|---|
| `/` | Accueil |
| `/catalogue` | Liste des personnages, avec recherche, filtre et pagination |
| `/catalogue/:id` | Fiche d'un personnage |
| `*` | Page introuvable |

## Structure du projet

```
src/
├── api.js                      adresse de base de l'API
├── App.jsx                     déclaration des routes
├── main.jsx                    point d'entrée, BrowserRouter
├── index.css / App.css         styles globaux et styles des pages
├── services/
│   └── personnageService.js    appels à l'API (liste et fiche)
├── components/
│   ├── Navbar/                 barre de navigation (NavLink)
│   ├── PersonnageCard/         carte d'un personnage
│   ├── PersonnageGrid/         grille de cartes
│   ├── SearchBar/              recherche et filtre de statut
│   ├── Pagination/             boutons précédent / suivant
│   ├── Loader.jsx              indicateur de chargement
│   └── ErrorMessage.jsx        message d'erreur
└── pages/
    ├── HomePage.jsx
    ├── CataloguePage.jsx
    ├── PersonnageDetailPage.jsx
    └── NotFoundPage.jsx
```

## Choix techniques

- **Service dédié** : tous les appels réseau sont regroupés dans `services/personnageService.js`. Les pages ne connaissent pas les URL de l'API.
- **State dans la page** : `CataloguePage` possède le state (liste, page, recherche, filtre, chargement, erreur). Les composants d'affichage reçoivent uniquement des props.
- **Formulaires contrôlés** : la recherche et le filtre sont pilotés par le state, avec un `label` associé à chaque champ.
- **Réponses obsolètes ignorées** : dans chaque `useEffect`, une variable `ignore` évite qu'une ancienne réponse écrase une plus récente.
- **Retour à la page 1** : toute modification de la recherche ou du filtre remet la pagination à la page 1.
- **Recherche sans résultat** : l'API répond par une erreur 404 quand aucun personnage ne correspond. Le service la transforme en liste vide, affichée comme "Aucun résultat".
- **Fiche inexistante** : pour un identifiant inconnu, la 404 est conservée et affichée dans le message d'erreur.
- **Accessibilité** : `NavLink` pose `aria-current="page"` sur le lien actif, les images ont un texte alternatif et les zones de navigation portent un `aria-label`.

## Source des données

Les données proviennent de [The Rick and Morty API](https://rickandmortyapi.com/documentation). Ce projet n'est pas affilié à la série.
