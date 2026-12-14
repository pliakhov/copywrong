# CopyWrong! — React + Vite

An early-YouTube-inspired copyright literacy toolkit for aspiring Canadian YouTube and TikTok creators. This is a frontend-only app: no backend, database, API keys or real uploads. Ratings, subscriptions and favourites are stored locally in the visitor's browser.

## Local development

Use Node.js 22 LTS (with npm). In the folder containing `package.json`:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Commit the generated `package-lock.json` when adding the project to Git. It is not supplied because the package registry was inaccessible in the conversion environment.

To build and preview production output:

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Create a GitHub repository (for example `copywrong`) and put these files at its root, including the hidden `.github` directory.
2. Commit and push to `main`. Do not commit `node_modules` or `dist`.
3. In GitHub, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Open **Actions**, choose **Deploy CopyWrong to GitHub Pages**, and select **Run workflow** on `main` if necessary.
5. Once successful, find the live URL in Settings → Pages or the deployment job. Future pushes to `main` deploy automatically.

The included workflow builds the static `dist/` directory and publishes it. Vite uses a relative base (`./`), so the app can be hosted under any repository name without changing the config. It uses anchor navigation rather than history-based client routing, avoiding GitHub Pages route fallback problems. The favicon uses Vite's base URL placeholder.

## Project structure

- `src/App.jsx`: main layout and shared lesson selection
- `src/components/`: header/search, lesson player, legal literacy, platform simulation, creator studio, case studies, quiz, resources and about
- `src/data.js`: lesson, platform and quiz data
- `src/style.css`: preserved retro styling
- `public/favicon.svg`: site icon
- `.github/workflows/deploy.yml`: automatic deployment

## Content and validation

The educational material and links are carried over from the previous static prototype; they have not been freshly checked for legal or academic accuracy. The project is educational and not legal advice. No videos or accounts are connected.

The JSX and JavaScript were syntax-checked locally. A full npm install, production build and browser test could not be completed in the conversion environment because the npm registry could not be reached. Run the commands above to verify on your machine.
