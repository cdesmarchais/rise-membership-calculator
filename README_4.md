# Rise membership calculator

Exam-room tool that compares a Rise Health membership with à la carte pricing.

- `index.html`: the calculator (single page, no build step).
- `prices.json`: retail prices exported from the Rise Product Hub. Retail only: no costs or margins.
- `netlify.toml`: Netlify serves the folder as is.

Prices are refreshed from the Product Hub by a scheduled task. Netlify redeploys on every push to `main`.
