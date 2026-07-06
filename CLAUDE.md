# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Quick commands

| Command | Purpose | Example |
|---------|---------|---------|
| `python -m http.server` | Serve the static site locally | `python -m http.server` – opens http://localhost:8000 |
| `open index.html` | Open in default browser | `open index.html` |
| `node -e "require('./app.js')"` | Run the JavaScript entry point in a Node environment (mostly for debugging) | `node -e "require('./app.js')"` |

> **Note** – There is no automated build or test suite. The project is a single‑page application that relies on the browser to run `app.js`. If you modify JavaScript or CSS, simply re‑load the browser page.

---

## Highpatial architecture

```
├─ index.html_until 800
│  ├─ HTML skeleton + theme CSS variables
│  ├─ Global <script> section – holds *state* and UI helpers
│  ├─ Import Tailwind CDN, Lightweight‑Charts, Lucide icons
│  └─ Load local JSON data (cedears.json, obligaciones.json, options.json)
├─ app.js (770‑1200)
│  ├─ Exported **state** object – holds all runtime data
│  │  ├─ pricing, favorites, ratios, live feeds, UI flags
│  ├─ Core feature functions
│  │  ├─ initTradingViewChart(), updateChartTheme() – chart control
│  │  ├─ fetchDolarRates(), fetchLiveMarketData() – API consumers
│  │  ├─ loadActiveTickerData(), renderWatchlistGrid(), renderSidebar() – UI rendering
│  │  ├─ handleLogin(), handleLogout() – simple client‑side auth
│  │  ├─ getLogoHtml() – dynamic SVG/logo rendering
│  │  └─ utility helpers: fmtNum(), filterSeriesByRange, etc.
│  ├─ Event registration – DOM listeners for user actions
│  └─ Init sequence (DOMContentLoaded) – orchestrated bootstrap
├─ style.css
│  ├─ Tailwind-based custom CSS (theme‑variables, glassmorphism)
├─ cedears.json, obligaciones.json, options.json
│  └─ Static JSON data for initial load
├─ educacion.html
│  └─ Supplementary educational page

```

### Flow
1. **Bootstrap** – `DOMContentLoaded` starts up: loads static JSONs, renders UI, starts charts.
2. **Realtime updates** – `fetchLiveMarketData()` pulls data from `data912.com` and updates `state.live*` fields.
3. **Charts** – Lightweight‑Charts instance reads `state.activeData` and renders OHLC + volume.
4. **User actions** – Clicks on watchlist or login trigger helpers that update `state` and re‑render components.
5. **Persistence** – Favorites & ratios live in `localStorage` via `loadFavoritesFromStorage()`, `saveFavorites()`.

### Key concepts
- **Global `state`** – monolithic, but simple. Adding a state‑management library can help as features grow.
- **Separation of concerns** – CSS in `style.css`, logic in `app.js`, markup in `index.html`.
- **Mixed data sources** – Local JSONs for static assets, remote APIs for live prices/timeseries.
- **Simple auth** – Client‑side Caesar cipher; replace with a proper auth flow if the app goes live.

---

## Reference files
- **AGENTS.md** – high‑level overview and developer notes.
- **educacion.html** – demo/educational page.

---

## Common pitfalls
- **Hard‑coding URLs** – If you change the host for `data912.com` or `dolarapi.com`, remember to adjust the endpoints in `app.js`.
- **LocalStorage limits** – The app stores favorites & ratios; they are small but avoid growing beyond browser limits.
- **Performance** – Re‑rendering entire UI on every data fetch can be heavy; consider partial updates if you notice lag.

---

## Suggestions for future improvements
- Add **ESLint**/prettier config for consistency.
- Convert to a module‑based architecture (ES modules) for easier testing.
- Split the huge `app.js` intoラックバック units (e.g., chart.js, api.js, ui.js).
- Implement unit tests for core helper functions using Jest or similar.
- Replace client‑side auth with a secure backend.

---

For any tooling or script additions, adjust this file accordingly. 