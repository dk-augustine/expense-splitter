# TripSplit — Trip Expense Accounting (PWA)

A local-first web app for tracking trip expenses and settling up. It installs to the iOS
Home Screen, runs offline, and stores every trip **on the device** — no server, no login.
It deploys as-is to GitHub Pages.

## What it does
- **Trips**: name, place, dates, base currency. Multiple trips archived on-device.
- **People**: everyone in the trip.
- **Common fund**: who pre-paid how much into the shared kitty. Expenses can be paid
  "from Common Fund", and any **unused fund is auto-returned** to contributors at settlement.
- **Expenses**: payer (a person *or* the fund), amount + currency, quick-pick category,
  automatic date/time stamp, and a split method:
  - **Equal** — divided among the people you tick.
  - **Ratio** — a weight per person, e.g. A=2, B=0, C=1 (A covers B; C pays own share).
  - **Exact** — type each person's exact amount.
- **Multi-currency**: set an exchange rate per currency; everything converts to the base
  currency for settlement.
- **Report**: total, category breakdown, net per person, and **"who pays whom" using the
  fewest transfers** (greedy debt simplification). Share via the iOS share sheet, export
  **CSV/Excel**, or save a **JSON backup**.

## How data is saved / archived
There is no back-end. Data lives in the browser's `localStorage` on the phone, so it works
offline during the trip and past trips stay archived on the device. To move a trip to another
phone or keep a permanent copy, use **Report → Backup** (exports JSON) and **Import** on the
home screen. Installing to the Home Screen ("Add to Home Screen") makes iOS far less likely
to evict the stored data.

## Deploy to GitHub Pages (dk-augustine.github.io)
This folder is the deployable app (`index.html`, `manifest.json`, `sw.js`, `icons/`).

**Option A — project site** (`https://dk-augustine.github.io/tripsplit/`)
1. Create a repo named e.g. `tripsplit`.
2. Upload the contents of this folder to the repo root.
3. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`, Save.
4. Open the published URL on iPhone in Safari → Share → **Add to Home Screen**.

**Option B — main user site** (`https://dk-augustine.github.io/`)
Put the files in the root of the `dk-augustine.github.io` repo instead.

A service worker caches the app for offline use. When you change files, bump `CACHE` in
`sw.js` (e.g. `tripsplit-v01`) so phones pick up the update.

## Notes & limits (v00)
- Single-device by design (local-first). If you later want every participant editing live on
  their own phone, that needs a shared backend (Firebase/Supabase) — the front-end can still
  live on GitHub Pages.
- Common-fund contributions are entered in the base currency.
- Settlement is verified to net to zero; shares always sum to the trip total.

---
Built for Augustine • v02 • 2026-07-06 (delete trip, add-people-first, tap-to-tick payer)
