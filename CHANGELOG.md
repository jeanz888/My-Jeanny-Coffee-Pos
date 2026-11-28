# My Jeanny Coffee POS – Change log

Each update is listed newest first. Every update follows the same process:
**plan → change → test → raise the `sw.js` version → upload → reopen on the phone.**

---

## v3 – 29 November 2026 (after the open home test on 28 November)

| # | Change | Where in the code |
|---|---|---|
| 1 | **Cups counter** in the top bar, next to Today's takings and sales (☕ 12 cups) | `index.html` (`todayCups`), `scripts/pos.js` (`drawToday`), `styles/pos.css` (`.cups`) |
| 2 | **Fluffy** added: one size, $2.00 | `scripts/pos.js` → SETTINGS → drinks |
| 2 | **Long black and americano** confirmed at $5.00 (regular cup only); espresso also $5.00 | `scripts/pos.js` → SETTINGS → drinks |
| 3 | **Chai latte** added: Regular $5.90 / Large $6.90 / Tall $7.90 | `scripts/pos.js` → SETTINGS → drinks |
| 3 | **Cream** extra added: +$1.00, on any drink | `scripts/pos.js` → SETTINGS → options |
| 3 | The "Coffee" button group in the drink pop-up is renamed **Extras** | `index.html` |
| 4 | **Sales history** in the ☰ menu: every day saved on the phone, newest first, with takings, sales, cups, card and cash, a bar for each day, the busiest day starred, average by weekday, and a "Download all sales" spreadsheet button | `index.html` (`historySheet`), `scripts/pos.js` (section 7), `styles/pos.css` |
| – | Offline version raised to `mjc-pos-v3` so phones download the update | `sw.js` |

**Tested (phone size, 384 px):** Fluffy $2.00 · Large chai + cream $7.90 · Long black $5.00 · Americano $5.00 · 4-drink order $19.90 · cups counter after a sale · history with 3 days of sample sales · spreadsheet download · no errors.

## v2 – 18 November 2026

- Log out and **End of day** (takings, card and cash, cups, drinks, extras, who served, spreadsheet, email summary, Close the day)
- GST number on receipts
- Iced coffee and Coffee Sunset at $8.50
- Extra shot +$2.00, decaf and extra hot (no charge)
- Long black, americano and espresso $5.00, regular only

## v1 – 18 November 2026

- First version: drinks, sizes, every milk and flavour as its own button, running total, card or cash with change, receipt (screen, print, email), who is serving, works offline
