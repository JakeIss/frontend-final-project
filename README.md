# Game Store

Frontend team project built with React and Vite.

## Getting started

Use Node.js 22.12+ (or Node.js 20.19+ on the 20.x line).

```bash
npm install
npm run dev
```

After the initial lockfile is committed, use `npm ci` for fresh clones.

## Project structure

Hybrid FSD without the features layer. Each component or page has its own folder, JSX file, CSS Module and public `index.js` when needed. Folder names for top-level layers are lowercase; component names are PascalCase. Keep local logic close to its owner and put genuinely shared code in shared folders.

Use `theme.css` for design tokens and `index.css` for global styles. Do not commit `node_modules` or `dist`.

## Git

Use a separate branch for each task and Conventional Commits without scope, e.g. `feat: add game catalog`. Merge changes through pull requests. Commit `package-lock.json` after the initial installation.
