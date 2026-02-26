# Tech Stack

## Runtime
- Pure vanilla HTML/CSS/JavaScript — no build system, no bundler, no package manager
- Single self-contained file: `ai_studio_code.html`

## External Libraries (CDN)
- **Chart.js** (`cdn.jsdelivr.net/npm/chart.js`) — bar and doughnut charts
- **chartjs-plugin-datalabels** v2.0.0 — percentage labels on doughnut chart
- **html2canvas** v1.4.1 — screen capture / export to image
- **Font Awesome** 6.4.0 — icons throughout the UI
- **Google Fonts: Kanit** (weights 300/400/500/600) — primary font

## Data Layer
- Data is fetched at runtime from two Google Apps Script (GAS) `exec` endpoints via `fetch()`
- `urlMain` — daily revenue data
- `urlCredit` — Credit Terms detail by agency
- Cache-busting via `?t=<timestamp>` query param on every request
- No local storage, no backend, no database

## Common Commands
This project has no build, test, or compile step. To run:
1. Open `ai_studio_code.html` directly in a browser
2. Or serve locally: `npx serve .` then open `http://localhost:3000/ai_studio_code.html`
