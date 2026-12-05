# My Jeanny Coffee – Cart POS

A tap-to-order till for the My Jeanny Coffee cart. Every extra (milk or flavour shot) has its own button, so it is always added to the total.

**Phase 1** (this version): drinks, sizes, milks and flavour shots · running total · card or cash with change · receipt on screen, print or email · who is serving · today's takings · works offline.

Built by Jeanny Studio.

---

## What is in this folder

| File / folder | What it does |
|---|---|
| `index.html` | The POS screen and its pop-ups |
| `styles/pos.css` | Colours, button sizes and layout |
| `scripts/pos.js` | **Menu, prices and staff names (top of the file)**, and how the till works |
| `images/` | Logo and app icons |
| `manifest.json` | Lets the phone install the POS like an app |
| `sw.js` | Lets the POS open with no signal after the first visit |
| `README.md` | This file |

---

## 1. Try it on your computer

You need a small local web server, because the offline part does not run from a double-clicked file.

**Windows**
1. Open the POS folder in VS Code.
2. Install the **Live Server** extension (Extensions icon → search "Live Server" → Install).
3. Right-click `index.html` → **Open with Live Server**.
4. Press **F12** → click the phone icon to see it at phone size.

**Mac**
1. Open the POS folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.
4. Press **Cmd + Option + I** → click the phone icon to see it at phone size.

---

## 2. Put it online (GitHub Pages)

1. On github.com, click **+ → New repository**. Name it `my-jeanny-pos`. Choose **Public**. Click **Create repository**.
2. Click **uploading an existing file**.
3. Drag in **everything** from the POS folder: `index.html`, `manifest.json`, `sw.js`, `README.md`, and the **`styles`**, **`scripts`** and **`images` folders** (drag the folders themselves).
4. Check the list shows `styles/pos.css`, `scripts/pos.js` and `images/logo.png`. Click **Commit changes**.
5. Go to **Settings → Pages**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Click **Save**.
6. After 1–2 minutes the POS is at: `https://jeanz888.github.io/my-jeanny-pos/`

---

## 3. Install it on the Samsung phone

1. Open the link above in **Chrome** on the phone (with internet).
2. Tap the **⋮** menu (top right) → **Add to home screen** → **Install**.
3. Open it from the new **Jeanny POS** icon. It opens full screen like an app.
4. Open it once with internet. After that it also works with no signal.

---

## 4. Using the till

1. **First time:** pick who is serving (Jeanny, Helper, or type a name). Change it any time by tapping **Serving:** at the top.
2. Tap a drink → pick the **size** → tap **Extra shot** (+$2.00), **Decaf** or **Extra hot** (no charge) if needed → pick **one milk** if needed → tap any **flavour shots**. Each extra shows on its own line with its price.
3. Tap **Add to order**. Add more drinks the same way.
4. Tap **Pay** to see the order. Use **Same again** or **Remove** on any drink.
5. **Card:** tap **Card**, key the amount into the EFTPOS machine, then tap **Card approved**.
   **Cash:** tap **Cash**, type the amount or tap a quick button, and the change shows. Tap **Cash received**.
6. The receipt shows on screen. Tap **Print** or **Email** if the customer wants one, then **Next customer**.

**Log out:** tap **☰** (top right) → **Log out**. The next person picks their name.

**End of day:** tap **☰** → **End of day**. You see the takings, card and cash totals (cash = what should be in the tin), cups sold, each drink, each extra and who served.
- **Spreadsheet** saves the day's sales to the phone's Downloads folder (opens in Excel or Google Sheets).
- **Email summary** opens your email app with the totals typed in, addressed to you.
- **Close the day** saves the spreadsheet, resets "Today" to $0.00 and logs out. Do this once at the end of each market day.

**Email** (on a receipt) opens the phone's email app with the receipt typed in. Add the customer's email address and send.
**Print** needs a printer connected to the phone (for example a Bluetooth receipt printer). Without one, the customer can photograph the screen.

---

## 5. Changing the menu or prices

Open `scripts/pos.js`. The **SETTINGS** section at the top has the sizes, coffee options (extra shot, decaf, extra hot), milks, flavours, drinks and staff names. Prices are in **cents**: `590` = $5.90.

Example: to make Large $7.20, change `price: 690` to `price: 720`.

**Iced drinks** are at the end of the drinks list, all `price: 850` = $8.50. To add a new one, copy the Iced coffee line, then change its `id` and `name`.

Long black, americano and espresso have their own size list (Regular only, `price: 500` = $5.00), written next to each of them in the drinks list.

After any change:
1. Open `sw.js` and change the version number to the next one (for example `mjc-pos-v4` → `mjc-pos-v5`). This makes the phone download the new version.
2. Upload the changed files to GitHub.
3. On the phone, close the POS and open it again with internet.

**GST:** receipts show "Includes GST". To show your GST number, put it in `gstNumber: ''` in SETTINGS. If you are not GST registered, change `showGst: true` to `false`.

---

## Where sales are saved

Sales are saved **on the phone** (in Chrome's storage), not online. They stay until Chrome's data for the site is cleared. Before clearing Chrome data for this site, use **End of day → Spreadsheet** so you keep a copy.

## Coming next

- **Phase 2:** a settings screen for prices and iced drinks. (End of day and the spreadsheet are already in.)
- **Phase 3:** event mode, which counts cups against the 100-cup event package.

---

## Sales history and cups (v3)

- The top bar shows **Today's takings, sales and ☕ cups** since the day was last closed.
- **☰ → Sales history** shows every day saved on this phone: takings, sales, cups, card and cash, the busiest day (⭐) and the average for each weekday. **Download all sales** saves everything as one spreadsheet.

## Tea, trim milk, honey and reading past days (v4)

- **Tea** is $5.00, one size (400ml). Tap **Tea**, pick the **Tea type** (English Breakfast or Lemon, Honey & Ginger), add any extras, then **Add to order**.
  To add a new tea, open `scripts/pos.js` and copy a line in `teaTypes` (in SETTINGS), then change its `id` and `name`.
- **Trim milk** is in the milks with no charge. **Honey** (+$1.00) is in Extras on every drink, coffees and teas.
- **☰ → Sales history → tap a day** to read that day on screen: takings, card and cash, cups, drinks, extras, who served and every sale. **Tap a sale** to open its receipt again to print or email it. **Download this day** saves just that day as a spreadsheet.

## Change log

Every update and how it was tested is in [CHANGELOG.md](CHANGELOG.md).

