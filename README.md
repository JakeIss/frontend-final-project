<div align="center">

# SavePoint

**A game storefront built with React.**

Discover games, explore special offers, and manage your account in a modern, responsive interface.

![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)

[Features](#features) · [Getting started](#getting-started) · [Architecture](#architecture) · [Roadmap](#roadmap)

</div>

## About

SavePoint is a university frontend team project inspired by digital game stores. It brings together a game discovery interface, reusable React components, client-side routing and a simulated account system. The application is built entirely on the frontend, with no backend or real payment processing.

## Features

| Feature | Description |
| --- | --- |
| Game discovery | Interactive featured carousel, top-rated games and special offers |
| Store | Catalog of 15 mock games, reusable cards and title search |
| Game cards | Cover artwork, genres, ratings, prices and discount calculations |
| Authentication | Registration, login, logout, form validation and protected routes |
| Themes | Dark and light modes with persistent preferences |
| Responsive UI | Flexible grids, shared layout, navigation and reusable SVG icons |

> [!NOTE]
> Authentication and game data are for demonstration purposes. User credentials are stored locally in this educational prototype; do not use real passwords. Game prices, ratings and discounts are mock data, and cover artwork is loaded from external sources.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI |
| Vite 7 | Development server and production builds |
| React Router 7 | Navigation and route guards |
| JavaScript (ES modules) | Application logic |
| CSS Modules & CSS variables | Scoped component styles and shared theme tokens |
| Context API | Authentication and theme state |
| localStorage | Persistent demo accounts, sessions and preferences |

## Getting started

**Prerequisites:** Git and Node.js **22.12+** (or **20.19+** on the Node.js 20 line), with npm.

```bash
git clone https://github.com/JakeIss/frontend-final-project.git
cd frontend-final-project
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (or the URL printed by Vite).

### Available scripts

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies from the committed lockfile |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Architecture

The project uses a lightweight, FSD-inspired structure without a separate `features` layer. Pages compose widgets, widgets reuse entities and shared components, and application-wide state is managed through Context.

```text
src/
├── assets/       # Static assets
├── constants/    # Routes, themes and configuration
├── context/      # Authentication and theme providers
├── data/         # Mock game data
├── entities/     # Domain components (GameCard)
├── hooks/        # Reusable React hooks
├── layouts/      # Page layouts and route guards
├── pages/        # Route-level components
├── shared/       # Common UI and SVG icons
├── utils/        # Helpers and validators
├── widgets/      # Header, footer, carousel and catalog
├── App.jsx       # Application routing
├── main.jsx      # Application entry point
├── index.css     # Global styles
└── theme.css     # Theme tokens and CSS variables
```

Each styled component has its own folder, JSX file, CSS Module and public `index.js` where applicable. Import components through their public entry points rather than reaching into implementation files.

## Roadmap

- [ ] Catalog filters and sorting
- [ ] Dedicated game details and deals pages
- [ ] Wishlist and shopping cart
- [ ] Simulated checkout, purchase history and game library
- [ ] Profile settings and final UI improvements

## Team workflow

Development takes place in short-lived branches. Commits follow Conventional Commits without a scope, and changes are reviewed through pull requests before integration into `main`.

```bash
git switch main
git pull --ff-only
git switch -c feature/task-name
```

Use `feat:`, `fix:`, `refactor:`, `style:`, `docs:` and `chore:` for clear commit messages. Check `npm run build` before opening a pull request. Prefer **Rebase and merge** to preserve a linear commit history.

Keep `package-lock.json` in version control; exclude `node_modules/` and `dist/`.

---

<div align="center">

**SavePoint** · Frontend Development · University Team Project

</div>
