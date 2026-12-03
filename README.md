# pikounis.gr

Website for Pikounis fish market, built with React, MUI and Vite.

## Requirements

Node 26 (see `.nvmrc`) and Yarn 1.

```sh
nvm use
yarn install
```

## Scripts

| Command        | What it does                                        |
| -------------- | --------------------------------------------------- |
| `yarn start`   | Dev server at http://localhost:5173 with hot reload |
| `yarn build`   | Production build into `build/`                      |
| `yarn preview` | Serve the production build locally                  |
| `yarn lint`    | Run ESLint                                          |

## Structure

- `src/routes/` – one folder per page (home, yacht supplies, gallery, awards, contact, about)
- `src/components/` – layout (navigation, footer) and shared components
- `src/components/I18n/I18n.js` – Greek/English translations; English pages live under `/en`
- `src/libraries/` – small local helpers (i18n links, `withStyles`)
- `src/themes/` – MUI theme
- `public/` – files served as-is (favicons, robots.txt)

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`), served at https://pikounis.gr (custom domain
set in Settings → Pages). The build assumes the site is at the domain root.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
