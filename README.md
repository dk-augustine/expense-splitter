# TripSplit — Trip Expense Accounting (PWA) — v04

A local-first web app for tracking trip expenses and settling up. Installs to the iOS Home
Screen, runs offline, stores every trip **on the device**. Deploys as-is to GitHub Pages.

## What's new in v04
- **New trip from a past trip** — tap ＋ New Trip and choose a previous trip to copy its
  people, families/groups, currencies & rates, saved splits and base currency. Expenses and
  fund contributions are not copied.
- **Families / groups** — group people into a family with one representative. In the Report,
  a **Settlement method** switch offers three modes:
  - *Fewest overall* — the exact minimum number of transfers between individuals.
  - *By family* — only reps move money with outsiders, so external transfers drop sharply
    (test case: 4 transfers → 2). What each member owes their own rep is listed separately as
    information, and can be toggled off.
  - *Via person* — force everything through one person (1st priority) and optionally a second.
    Where possible the app splits the group between the two so no hub-to-hub transfer is
    needed; otherwise it adds exactly one.
- **Expenses list shows who shares** — each entry now carries a "for …" tag (everyone, or the
  named sharers) beside the payer and the split type.
- **Expense editing**
  - *Paid by* is a compact dropdown again.
  - *Calculator* — a 🧮 keypad popup next to Amount with + − × ÷, backspace, and **Use**.
  - *Exact split auto-balance* — type a figure for one person and the remainder is divided
    equally among everyone you haven't typed; type a second and it re-divides among the rest.
    Auto values show in grey italics; ↺ releases a person back to auto.
- **Report categories** — now grouped into big categories (Food & drink, Stay, Transport,
  Activities, Shopping, Other) with a % share and a bar; tap one to expand the sub-category
  detail with its own percentages.
- **Export screen with preview** — choose the format (text / CSV / JSON) and tick exactly which
  sections to include: trip header, settlement, net balances, **full cost accounting per person
  (paid, fund in, fund used, share, net)**, category summary, category detail, every expense
  entry, common fund detail, exchange rates. A live preview shows what will be sent before you
  Share, Copy, or save to a File.

## Carried over from v03
Exact minimal-transfer settlement, live FX rate update, 32 travel categories, saved split
presets, bulk "apply split to many entries" (by day / time of day / category / payer),
duplicate entry, day grouping with subtotals, remembered defaults.

## How data is saved / archived
No back-end. Data lives in `localStorage` on the phone — works offline, past trips stay on the
device. **Report → Export → JSON** saves a complete backup file; **Import** on the home screen
restores it. Installing to the Home Screen makes iOS far less likely to evict stored data.

### Why trip data is not hosted on GitHub
GitHub Pages serves static files publicly — anything committed to the `dk-augustine.github.io`
repo would be readable by anyone with the URL, which is wrong for personal spending records.
Syncing to a *private* repo is technically possible (GitHub API + a fine-grained token stored
on the phone), and can be added later, but it means managing a token and accepting that a
leaked token exposes the data. For now the app stays local-first with manual JSON backup —
you can keep those backup files anywhere you like, including a private repo or OneDrive.

## Deploy to GitHub Pages (dk-augustine.github.io)
This folder is the deployable app (`index.html`, `manifest.json`, `sw.js`, `icons/`).

1. Create a repo (e.g. `tripsplit`) and upload the contents of this folder to its root.
2. **Settings → Pages → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
3. Open the published URL on iPhone in Safari → Share → **Add to Home Screen**.

Or put the files at the root of the `dk-augustine.github.io` repo for the main site.
The service worker caches the app offline and never caches the live rate API. When you change
files, bump `CACHE` in `sw.js` (e.g. `tripsplit-v05`) so phones pick up the update.

## Notes & limits
- Single-device by design; live multi-person editing would need a shared backend.
- Common-fund contributions are entered in the base currency.
- Rate source: free `@fawazahmed0/currency-api` (jsDelivr CDN, with a mirror fallback).
- The exact settlement solver runs for up to 15 units with a non-zero balance, then falls back
  to greedy and omits the "minimum" claim.

---
Built for Augustine • v04 • 2026-07-06
