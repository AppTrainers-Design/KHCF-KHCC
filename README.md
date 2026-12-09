# KHCF · KHCC — interactive platform prototype

A lightweight, bilingual (Arabic RTL / English LTR) prototype of a common digital platform for the
King Hussein Cancer Foundation and the King Hussein Cancer Center. **It is a demo, not the official
website:** every name, figure, story and transaction is illustrative, no payment details are ever
collected, and nothing is sent anywhere — the demo keeps its state in your browser.

- Arabic: https://apptrainers-design.github.io/KHCF-KHCC/#/ar
- English: https://apptrainers-design.github.io/KHCF-KHCC/#/en

## Run it

```bash
npm install
npm run dev        # http://localhost:5174/#/ar  (English: #/en)
npm run typecheck
npm run build      # static site in dist/
```

## How it is put together

- **Vite + Vue 3** (`<script setup lang="ts">`), **vue-router** with hash history (deep links never
  404 on GitHub Pages), **vue-i18n** (`src/i18n/ar.json`, `en.json`), **Tailwind CSS v4**.
- The provisional identity lives in one file, `src/styles/tokens.css`.
- **No backend.** Seed content is in `src/data/`; demo state is kept in `localStorage`
  (`src/stores/`) and stays in step across open tabs. `src/services/` stands in for the platform's
  shared service layer, so every channel calls the same simulated services.
- Every push to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).
