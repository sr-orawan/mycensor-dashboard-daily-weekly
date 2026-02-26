# Product: Mycensor Payment Summary Dashboard

A single-page Thai-language financial dashboard for the Mycensor platform. It visualizes payment and revenue data fetched from Google Apps Script endpoints.

## Core Features
- Revenue overview with KPI cards (total revenue, sensor counts, payment counts, credit terms)
- Daily/monthly bar chart and censor-type doughnut chart
- Credit Terms detail tab with hierarchical drill-down (month → day → agency)
- Year/month filters, sortable tables, CSV export, and screen capture

## Language & Locale
- UI language: Thai (th)
- Date display: Thai Buddhist Era (BE = CE + 543)
- Number formatting: `en-US` locale with 2 decimal places for currency
- Thai month arrays (`thaiMonthsFull`, `thaiMonthsShort`) are used throughout for display
