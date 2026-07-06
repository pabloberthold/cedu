# Agent Instructions

## Project Overview
AR-CEDEAR Financial Terminal is a single-page application providing real-time market data, investment calculators, and educational content.

## Key Technical Facts
- **Dual Script Architecture**: The system currently runs logic from both `app.js` and an inline `<script>` in `index.html`. This can cause conflicts with state variables (`state`) and helper functions (e.g., `fetchDolarRates`, `initTradingViewChart`).
- **Data Sources**: Uses a mix of Yahoo Finance (via CORS proxies) and local feeds like `data912.com`. 
- **Auth System**: Simple client-side Caesar cipher encryption stored in `localStorage`.

## Developer Commands & Workflows
- **Lint/Development**: No specific custom lint commands were found; standard npm/yarn workflows apply unless specified in `package.json`.
- **Verification**: For UI changes, ensure the `watchlist-grid` components are updated in both files to maintain consistency.

## Architecture Notes
- **State Management**: Global `state` object stores core pricing and user preferences. 
- **Components**: Main dashboard is built using Tailwind CSS with a focus on glassmorphism effects.

## Style & Constraints
- Follow existing styling conventions (Tailwind classes) found in the main panel.
- Prefer modifying the more modern inline logic in `index.html` over updating `app.js`.