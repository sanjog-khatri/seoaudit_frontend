# Redline — SEO Audit Frontend

React + Vite + Tailwind + Recharts dashboard for the Express/Cheerio backend
in this project. Paste a URL, get a scored, graded, marked-up audit.

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend (default: http://localhost:5000)
npm run dev
```

Make sure the backend (`server/`) is running on the same URL set in `.env`,
and that its CORS `origin` list includes `http://localhost:5173`.

## Structure

```
src/
├── api/auditApi.js         # POST /api/audit call
├── utils/
│   ├── format.js           # stamp colors, grade colors, web-vitals rating logic
│   └── exportPdf.js         # "Download report" PDF export (jsPDF)
├── components/
│   ├── Header.jsx           # brand + dark/light toggle
│   ├── UrlInput.jsx          # URL field + submit
│   ├── LoadingState.jsx      # rotating status messages while auditing
│   ├── StampBadge.jsx        # pass/warn/fail/info "stamp" used everywhere
│   ├── ScoreCard.jsx         # radial gauge + grade stamp + PageSpeed mini-cards
│   ├── CoreWebVitals.jsx     # LCP / CLS / INP cards
│   ├── Charts.jsx            # heading bar chart, links pie chart, score radar chart
│   ├── CheckItem.jsx         # renders one check result (pass/warn/fail or info)
│   └── AuditSection.jsx      # accordion section grouping CheckItems
└── App.jsx
```

## Notes on the data it expects

`App.jsx` maps directly onto the backend's existing response shape from
`routes/audit.js` — `overallScore`, `pageSpeed`, `structuredData`, `checks`,
and `scrapeMeta`. No backend changes are required.

One known gap: `checks.headings.h1` doesn't expose a numeric H1 count (only
a message string), so the heading bar chart approximates H1 as 0 or 1 based
on its pass/fail status rather than showing an exact count for the
multiple-H1 case.
