# Project Structure

## File Layout
```
/
├── ai_studio_code.html   # Entire application (HTML + CSS + JS in one file)
└── .kiro/
    └── steering/         # Kiro steering rules
```

## Code Organization (inside ai_studio_code.html)
The file is divided into three sections in order:

1. `<head>` — CDN imports (fonts, icons, Chart.js, html2canvas) and all CSS via `<style>`
2. `<body>` — HTML structure: header, tab nav, Tab 1 (main dashboard), Tab 2 (credit terms)
3. `<script>` — All application logic as a single `app` object literal

## app Object Structure
| Property / Method | Purpose |
|---|---|
| `urlMain`, `urlCredit` | GAS endpoint URLs |
| `data`, `filtered` | Main tab raw and filtered records |
| `creditDataRaw`, `creditFiltered`, `creditGroups` | Credit tab data at each processing stage |
| `charts` | Holds Chart.js instances (`bar`, `pie`, `creditBar`) |
| `expandedRows`, `expandedCreditMonths`, `expandedCreditDates` | Sets tracking expanded table rows |
| `sortState`, `creditSortState` | Current sort key + direction per tab |
| `init()` | Entry point — called on page load |
| `fetchData()` / `fetchCreditData()` | Fetch + process raw data from GAS |
| `processData()` / `normalizeCreditData()` | Parse, deduplicate, and sanitize raw rows |
| `updateView()` / `updateCreditView()` | Re-render everything after filter change |
| `renderKPI()`, `renderCharts()`, `renderTable()` | Main tab render functions |
| `calculateCreditKPIs()`, `renderCreditChart()`, `renderCreditTableHierarchical()` | Credit tab render functions |
| `exportCSV()`, `captureScreen()` | Export utilities |

## Conventions
- All DOM manipulation is done via `document.getElementById` / `innerHTML` — no framework
- Charts are always destroyed before re-creating (`if(this.charts.x) this.charts.x.destroy()`)
- Dates are always parsed to a `dateObj` (JS `Date`) and stored alongside raw string
- Future dates are filtered out at parse time in both `processData` and `normalizeCreditData`
- Credit Terms data starts from July 2025 — rows before that are excluded at parse time
