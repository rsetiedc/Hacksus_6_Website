# Setup

Requirements: **Node.js 18+** and npm.

## 1. Install dependencies

```bash
npm install
```

## 2. Run the dev server

```bash
npm run dev
```

Vite prints a local URL (default `http://localhost:5173`). Open it in your browser.

## 3. Production build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the build locally
```

## Notes

- Node modules and build output (`node_modules/`, `dist/`) are gitignored.
- `.shots/` contains Playwright screenshot/probe scripts (uses `playwright-core`).
