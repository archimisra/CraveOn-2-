# CraveOn — React Edition

CraveOn is a recipe discovery and meal-planning single-page application. This version keeps the supplied CraveOn interface and existing features, while organizing the code into reusable React modules and adding React concepts from the Front End Engineering-II course plan.

## Run locally

1. Install **Node.js (LTS)**.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (normally `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Existing CraveOn features retained

- Recipe cards, recipe detail view, cuisine filters and three-step recipe finder
- Search by recipe name, cuisine/type and ingredients; diet filters and sorting
- Favourites saved in browser storage
- Add recipe ingredients to the grocery list; check, remove and clear items
- Daily nutrition tracker
- Reviews with ratings and review management
- Demo login/sign-up modal
- Responsive styling and existing visual design

## Project structure

```text
CraveOn_React/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── components/
    │   └── CraveOnSections.jsx
    ├── context/
    │   └── ToastContext.jsx
    ├── data/
    │   └── recipes.js
    ├── hooks/
    │   └── useLocalStorage.js
    └── pages/
        ├── Account.jsx
        └── NotFound.jsx
```

## FEE-II concepts represented

| Course concept | Where it appears |
|---|---|
| HTML structure and JSX | `index.html`, React components |
| CSS, responsive design | `index.css`, `App.css` |
| JavaScript ES6+, arrays, objects, modules | recipe data and component modules |
| Components, props, state, conditional/list rendering | `CraveOnSections.jsx`, `App.jsx` |
| `useState`, `useEffect`, `useRef` | UI state, title/keyboard effects, modal focus |
| `useMemo`, `useCallback` | recipe filtering/sorting and stable app handlers |
| Custom hooks and browser storage | `hooks/useLocalStorage.js` |
| Context API | `context/ToastContext.jsx` |
| React Router, dynamic route, protected route, 404 | `main.jsx`, `pages/Account.jsx`, `pages/NotFound.jsx` |
| Forms and controlled inputs | recipe finder, reviews and authentication form |
| CRUD-style workflows | grocery list, reviews, nutrition entries |
| Search, filter, sort, modal, toast | recipe controls, auth modal, toast context |

## Important notes

- Login/sign-up is a **front-end demonstration only**. It stores demo credentials in this browser's localStorage and is not secure authentication. Do not use a real password.
- Recipe content is currently local project data. A live third-party REST API, automated Jest/React Testing Library suite, and deployment configuration are not connected in this version; these should be added if they are required as separately assessed project features.
- Existing browser data is stored under the `craveon...` localStorage keys, so it remains available in the same browser after updating the project.
