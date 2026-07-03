# Wimbledon 2026 Draw

A live Wimbledon 2026 draw built with **Svelte 5** + **Vite** + **Tailwind CSS v4** + **shadcn-svelte**-style components (built on `bits-ui`, the same primitives real shadcn-svelte uses).

## Features
- Tabs for **Men's Singles** / **Women's Singles**
- **Live now** strip showing in-progress matches with set scores
- **Draw** view: matches grouped by round (Round of 16 → Final), with later rounds shown as TBD until determined
- **Order of Play** view: sortable schedule table with time, court, matchup, score, status
- Real live scores, fetched on load and every 60 seconds — no API key required
- "● Live data" / "○ Fallback data" badge so you always know what you're looking at
- Manual **Refresh now** button + pause/resume auto-refresh toggle

## Getting started
```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure
```
src/
  lib/
    components/
      ui/            shadcn-style primitives (Button, Card, Badge, Tabs, Table)
      draw/           MatchCard, Bracket, LiveStrip, Schedule
    data/
      espn.js           real live-data client (ESPN public scoreboard)
      matches.js         seed/fallback data + refreshLiveMatches() orchestration
      store.svelte.js     Svelte 5 runes store wrapping the data + polling state
    utils/
      format.js          date/score/flag formatting helpers
    utils.js              cn() class-merge helper (standard shadcn utility)
  App.svelte
  app.css                Tailwind v4 theme tokens (Wimbledon purple/green palette)
```

## Live data
Scores are fetched for real — no fake data, no API key — from ESPN's public tennis
scoreboard (`site.api.espn.com`), filtered down to Wimbledon matches. See `src/lib/data/espn.js`.

**Please read these caveats:**
- This is an **unofficial, undocumented** ESPN endpoint (widely used by hobby projects,
  but not a supported product). It can change shape or go away without notice.
- It appears to be cached on ESPN's CDN; the app appends a cache-busting param, but you
  may occasionally see a slightly stale window rather than second-by-second updates.
- It doesn't expose "who's currently serving," so that indicator is omitted for live data
  (it still shows for the seed/demo dataset).
- **If your deployment hits a CORS error** calling `site.api.espn.com` directly from the
  browser (this can vary by host/CDN), add a one-line serverless proxy — e.g. a Vercel/Netlify
  function that fetches the ESPN URL server-side and returns the JSON — then point
  `ATP_URL`/`WTA_URL` in `espn.js` at your proxy instead. Nothing else needs to change.
- If you need a guaranteed SLA instead of a best-effort free feed, swap `fetchWimbledonMatches()`
  in `espn.js` for a paid provider (e.g. RapidAPI's Tennis API, SportsDataIO) — everything
  downstream (store, 60s polling, UI) consumes the same `{ men, women }` shape and doesn't change.
- The app never shows a blank screen: if the live fetch fails or returns nothing, it falls back
  to the last known data and shows a "○ Fallback data" badge instead of crashing.

## Live updates
The app fetches live data immediately on load, then polls every **60 seconds** (see `POLL_MS`
in `App.svelte`). A badge next to the tabs shows "● Live data" or "○ Fallback data" so you
always know which you're looking at. There's also a pause/resume toggle and a manual
"Refresh now" button.

## Data note
The bundled fallback dataset (used only if the live fetch is unavailable) reflects real,
verified Round of 16 results/status as of Jul 3, 2026. Quarterfinal/Semifinal/Final slots
are intentionally left as TBD placeholders since those matchups aren't decided yet.
