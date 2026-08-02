# Memory Matching Game

A React memory game with 20 shuffled cards (two cards for each number from 1 to 10).

## Run locally

```bash
npm install
npm run dev
```

You can also open the root `index.html` using the VS Code Live Server extension.
Run `npm run build` after changing files in `src/` so Live Server receives the
latest compiled React application.

## Build

```bash
npm run build
```

The production-ready files are generated in `dist/`.

## Deploy to GitHub Pages

Push the project to the `main` branch of a GitHub repository. In the repository's
**Settings → Pages**, choose **GitHub Actions** as the source. The included workflow
will build and publish the app after every push to `main`.
