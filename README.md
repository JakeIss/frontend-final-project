<div align="center">

# SavePoint

**Discover your next favorite game.**

A responsive game storefront built with React for the SFT6311 Front-end Development final project.

![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)

[Features](#features) · [Getting started](#getting-started) · [Routes](#routes) · [Testing](#testing) · [Architecture](#architecture)

</div>

## About

SavePoint helps PC players discover games, compare prices and discounts, and keep track of titles they are interested in. It is an educational prototype inspired by digital game stores, with a simulated account system and a read-only mock REST API.

**Live demo:** https://savepoint-jade.vercel.app

## Screenshots

Earlier development screenshots of the home page in both themes; navigation may differ from the current build.

| Dark mode | Light mode |
| --- | --- |
| ![SavePoint home page in dark mode](docs/screenshots/home-dark.webp) | ![SavePoint home page in light mode](docs/screenshots/home-light.webp) |

## Features

- Featured carousel, game collections, special offers and recently viewed games.
- Search, genre and price filters, sorting and URL-based catalog state.
- Game details, screenshots, system requirements and related games.
- Registration, login, logout, protected routes and editable profile nickname.
- Account-specific wishlist and persistent light/dark theme preferences.
- Reusable data-fetching hook with loading, error, retry and empty states.
- Responsive layout, keyboard focus styles and a custom not-found page.

## Getting started

**Prerequisites:** Git, Node.js 22.12+ (or Node.js 20.19+ on the 20.x line), and npm.

```bash
git clone https://github.com/JakeIss/frontend-final-project.git
cd frontend-final-project
npm install
npm start
```

Open <http://localhost:5173> (or the URL printed by Vite). `npm start` launches both Vite and the local mock REST API with a proxy; no second terminal, API key or database is required. Use `npm ci` for a lockfile-based installation.

| Command | Description |
| --- | --- |
| `npm start` / `npm run dev` | Start the application and mock API |
| `npm test` | Run automated tests once |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production frontend into `dist/` |
| `npm run preview` | Preview static frontend output only; does not start the mock API |
| `npm run fetch:steam` | Refresh optional game details from Steam (network required) |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home and featured collections |
| `/store` | Searchable, filterable catalog |
| `/deals` | Discounted games |
| `/games/:id` | Game details |
| `/about`, `/contact` | Information and contact form |
| `/login`, `/register` | Guest account forms |
| `/profile` | Protected profile and account settings |
| `/wishlist` | Protected wishlist |
| `/cart`, `/library` | Protected cart and library routes; implementation was pending in the Dec 15 baseline |
| `*` | Custom not-found page |

## REST API

| Method | Endpoint | Result |
| --- | --- | --- |
| GET | `/api/games` | Catalog with game details |
| GET | `/api/games/:id` | One game, or HTTP 404 |

Both the local Node HTTP server and the Vercel serverless function use `server/catalog.mjs`. The frontend requests the same relative URL in both environments. Game descriptions, prices and ratings are demonstration data; the API merges the committed Steam details snapshot. Other methods return 405. No external API is needed at runtime to retrieve the catalog, although artwork is loaded from Steam's CDN.

## Testing

```bash
npm test
npm run lint
npm run build
```

Vitest and React Testing Library cover catalog utilities, recent-game storage, data-state rendering, catalog interactions and profile editing. Unit tests, component tests and user-interaction tests run with one command. Run the full suite against the final integrated branch before submission.

Accessibility verification: test widths of 360, 768 and 1280 px; navigate by keyboard; run Lighthouse Accessibility (required score 90+) and record the actual results in the project report. No score is claimed here without a measured audit.

## Architecture

The project follows a lightweight FSD-inspired structure. Pages compose widgets, widgets reuse entities and shared components, and context providers manage application-wide state.

```text
src/
  assets/       Static assets
  constants/    Routes, configuration and theme constants
  context/      Authentication, wishlist and theme state
  data/         Demo catalog and generated Steam details
  entities/     Domain components such as GameCard
  hooks/        Reusable hooks
  layouts/      Shared layouts and route guards
  pages/        Route-level screens
  shared/       Common UI and icons
  utils/        Helpers and validators
  widgets/      Header, footer, carousel and catalog
  App.jsx       Client routing
  main.jsx      Root providers
server/         Local HTTP API and shared catalog logic
api/            Vercel serverless endpoint
tests/          Automated tests
```

Local form and filter state uses hooks; shared identity, wishlist and theme preferences use Context. `useFetch` manages request lifecycle and cancels obsolete requests. Catalog filters use Compound Components (`CatalogFilters.Genre`, `.Price`, `.Sort`, `.Sale`, `.Reset`). Performance techniques include memoized filtering (`useMemo`), memoized cards (`React.memo`) and a 250 ms search debounce (`useDebouncedValue`); these are implementation choices, not measured performance claims.

## Team responsibilities

The following split reflects the project work through the Dec 15 baseline. Confirm against the final Git history before submission.

| Requirement | Primary responsibility |
| --- | --- |
| F1 — Reusable UI | Both: JakeIss (catalog/cards/home), YaroslavMalts (layout/account/details) |
| F2 — Interactivity | JakeIss (search/filter/sort), YaroslavMalts (wishlist) |
| F3 — Effects | Both; JakeIss (fetch and debounce), YaroslavMalts (page/account interactions) |
| F4 — Context | Both; theme, auth and wishlist |
| F5 — Routing | Both; JakeIss (store/deals/404/profile), YaroslavMalts (account/details/wishlist/info pages) |
| F6 — Forms | YaroslavMalts (auth/contact), JakeIss (profile form) |
| F7 — REST API | JakeIss (mock server and catalog requests), YaroslavMalts (details data integration) |
| F8 — Custom hooks | Both; JakeIss (useFetch/useDebouncedValue), YaroslavMalts (form/wishlist hooks) |
| F9 — Performance | JakeIss |
| F10 — Advanced pattern | JakeIss (compound catalog filters) |
| F11 — Responsive UI | Both |
| F12 — Accessibility | Both; JakeIss (accessibility patch and checks), YaroslavMalts (own UI) |

JakeIss also contributed automated testing, ESLint configuration and deployment setup. Both students are responsible for verifying their own work and explaining it at defense. Development uses feature branches, Conventional Commits and pull requests with Rebase and Merge.

## Deployment

Vercel hosts the Vite build and the mock API on the same origin. `vercel.json` configures SPA route fallback and the single-game API rewrite. To deploy from the project root, authenticate and link the project with the Vercel CLI, then run:

```bash
npx vercel --prod
```

Verify `/api/games` returns JSON and that direct navigation to `/store` and `/games/cyberpunk-2077` works. If the hosted demo is unavailable, use the local setup above.

## Libraries and credits

- React, React DOM, React Router and Vite — application framework and tooling.
- CSS Modules, Fontsource Inter and Lucide React — styling, font and icons; project SVG components are also used.
- Vitest, jsdom, React Testing Library, jest-dom and user-event — automated testing.
- ESLint, ESLint JS, globals, eslint-plugin-react and eslint-plugin-react-hooks — linting.
- Steam Store API and Steam CDN — game details and artwork; respective rights belong to their owners. SavePoint is not affiliated with Valve.
- Shields.io — README badges. ChatGPT assisted with parts of implementation, testing and documentation; team members are responsible for review and understanding of submitted code.

## Known limitations

This is a frontend course prototype, not a commercial store. Authentication and account data are simulated in browser localStorage and must not be used with real passwords. No real payment, download or server-side account system exists. Prices, ratings and discounts are demonstration values. External images require internet access. Verify the final status of cart, checkout and library after team integration.
