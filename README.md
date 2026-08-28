# TripSplit — Trip Expense Accounting (PWA) — v03

A local-first web app for tracking trip expenses and settling up. It installs to the iOS
Home Screen, runs offline, and stores every trip **on the device** — no server, no login.
Deploys as-is to GitHub Pages.

## What's new in v03
- **Saved splits (ratio presets)** — name a split rule once (e.g. "Khoa covers Khánh") and
  apply it with one tap on any new expense.
- **Apply a split to many entries at once** — pick the ratio, then filter entries by **day**,
  **time of day** (morning / afternoon / evening), **category**, or **payer**, tick the ones
  you want, and apply in a single action. Reached from the Expenses tab → **⚖︎ Apply split…**
- **Minimal settlement, guaranteed** — the old greedy method was replaced with an exact
  algorithm (bitmask partition into zero-sum groups, integer-minor-unit math). The report
  states when the transfer count is the mathematical minimum. Verified against brute force
  on ~3,000 random cases: 0 failures, and it beats plain greedy in ~21% of them.
- **Live exchange rates** — **↻ Update rates** in Trip Details fetches current rates for your
  trip currencies (no API key; covers VND and all major currencies), stamped with the date
  and cached for offline use. Falls back to your manual rates when offline.
- **Faster currency entry** — tap-to-switch currency chips and a live "≈ base currency"
  preview as you type, instead of a dropdown.
- **32 travel categories** grouped by type (flights, train, bus, taxi, ferry, motorbike, fuel,
  parking/tolls, homestay, street food, cafe, bar, tours, spa, visa/insurance, SIM, laundry,
  tips, FX fees, souvenirs, and more). Entries made in older versions still display correctly.
- **Road conveniences** — duplicate any entry (⧉) for recurring costs, the app remembers your
  last payer / currency / category, entries are grouped by day with daily subtotals, and a
  running "who owes what" strip sits at the top of the Expenses tab.

## Core features
- **Trips**: name, place, dates, base currency; multiple trips archived on-device.
- **People & common fund**: who pre-paid into the shared kitty; expenses can be paid
  "from Common Fund", and **unused fund is auto-returned** to contributors at settlement.
- **Expenses**: payer (person or fund), amount + currency, category, automatic timestamp,
  and a split method — **Equal**, **Ratio** (A=2, B=0, C=1), or **Exact**.
- **Report**: total, category breakdown, net per person, exchange rates used, and
  **who pays whom in the fewest possible transfers**. Share via the iOS share sheet, export
  **CSV/Excel**, or save a **JSON backup**.

## How data is saved / archived
No back-end. Data lives in `localStorage` on the phone, so it works offline during the trip
and past trips stay archived on the device. To move a trip to another phone or keep a
permanent copy: **Report → Backup** saves a `.json` file; **Import** on the home screen
restores it. Installing to the Home Screen makes iOS far less likely to evict stored data.

## Deploy to GitHub Pages (dk-augustine.github.io)
This folder is the deployable app (`index.html`, `manifest.json`, `sw.js`, `icons/`).

**Option A — project site** (`https://dk-augustine.github.io/tripsplit/`)
1. Create a repo named e.g. `tripsplit`.
2. Upload the contents of this folder to the repo root.
3. **Settings → Pages → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
4. Open the published URL on iPhone in Safari → Share → **Add to Home Screen**.

**Option B — main user site** — put the files in the root of the `dk-augustine.github.io` repo.

The service worker caches the app for offline use and never caches the live rate API. When you
change files, bump `CACHE` in `sw.js` (e.g. `tripsplit-v04`) so phones pick up the update.

## Notes & limits
- Single-device by design. Live multi-person editing would need a shared backend
  (Firebase/Supabase); the front-end could still live on GitHub Pages.
- Common-fund contributions are entered in the base currency.
- Rate source: the free `@fawazahmed0/currency-api` (jsDelivr CDN, with a mirror fallback).
- The exact settlement solver runs for up to 15 people with a non-zero balance; beyond that it
  falls back to greedy, and the report simply omits the "minimum" claim.

---
Built for Augustine • v03 • 2026-07-06
