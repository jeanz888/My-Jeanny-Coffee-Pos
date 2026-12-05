/* =====================================================================
   MY JEANNY COFFEE - CART POS (Phase 1)
   ---------------------------------------------------------------------
   HOW THIS FILE WORKS
   1. SETTINGS  - your menu, prices, extras and staff names (edit here)
   2. STORAGE   - saves sales on this phone (works with no signal)
   3. ORDER     - building drinks and adding up the total
   4. SCREENS   - drawing the buttons and pop-ups
   5. PAYING    - card, cash, change and receipts

   All money is worked out in CENTS (590 = $5.90).
   This stops rounding mistakes such as $5.90 + $1.00 = $6.8999.
   ===================================================================== */


/* ═════════════════════════ 1. SETTINGS ═════════════════════════
   Change prices or names here, save the file, and upload it again.  */

const SETTINGS = {
  businessName: 'My Jeanny Coffee',
  businessLine: 'From my cart to your heart',
  phone: '021 202 6384',
  email: 'jeannygere@gmail.com',

  // Receipts show "Includes GST". Add your GST number when you have it, e.g. '123-456-789'.
  showGst: true,
  gstNumber: '104-606-288',

  // Sizes. Every drink uses these same three prices.
  sizes: [
    { id: 'regular', name: 'Regular', price: 590 },
    { id: 'large',   name: 'Large',   price: 690 },
    { id: 'tall',    name: 'Tall',    price: 790 },
  ],

  // Milk: the customer picks ONE. The first one is free and picked by default.
  // price: 0 = no charge (shows "no charge" on the button and the order)
  milks: [
    { id: 'trim',    name: 'Trim milk',    price: 0 },     // added v4: low-fat milk, no extra charge
    { id: 'oat',     name: 'Oat milk',     price: 100 },
    { id: 'coconut', name: 'Coconut milk', price: 100 },
    { id: 'soy',     name: 'Soy milk',     price: 100 },
    { id: 'almond',  name: 'Almond milk',  price: 100 },
  ],

  // Flavour shots: the customer can add any number of these.
  flavours: [
    { id: 'vanilla',  name: 'Vanilla shot',  price: 100 },
    { id: 'caramel',  name: 'Caramel shot',  price: 100 },
    { id: 'hazelnut', name: 'Hazelnut shot', price: 100 },
  ],

  // Extras: each is its own button and can be added together.
  // price: 0 = no charge, but it still shows on the order so the barista sees it.
  // coffeeOnly: true = hidden for drinks with no coffee (hot chocolate).
  // hotOnly: true = hidden for iced drinks.
  options: [
    { id: 'extrashot', name: 'Extra shot', price: 200, coffeeOnly: true },
    { id: 'decaf',     name: 'Decaf',      price: 0,   coffeeOnly: true },
    { id: 'extrahot',  name: 'Extra hot',  price: 0, hotOnly: true },
    { id: 'cream',     name: 'Cream',      price: 100 },                  // added v3: whipped cream +$1.00, any drink
    { id: 'honey',     name: 'Honey',      price: 100 },                  // added v4: +$1.00, on coffees AND teas (any drink)
  ],

  // Tea types (added v4). The customer picks ONE when they tap Tea.
  // To add a new tea, copy a line and change its id and name.
  teaTypes: [
    { id: 'englishbreakfast', name: 'English Breakfast' },
    { id: 'lemonhoneyginger', name: 'Lemon, Honey & Ginger' },
  ],

  // Drinks on the menu. black: true = no milk by default (espresso etc.)
  // noCoffee: true = no coffee options (no extra shot or decaf)
  // sizes: [...] = this drink has its own sizes and prices instead of the usual three
  // iced: true = an iced drink (no "Extra hot" button)
  // single: true = one size only, so the order shows just the drink name
  // types: 'teaTypes' = the customer must pick one type from that list (e.g. which tea)
  drinks: [
    { id: 'flatwhite',  name: 'Flat white',     icon: '☕' },
    { id: 'latte',      name: 'Latte',          icon: '🥛' },
    { id: 'cappuccino', name: 'Cappuccino',     icon: '☁️' },
    { id: 'mocha',      name: 'Mocha',          icon: '🍫' },
    { id: 'macchiato',  name: 'Macchiato',      icon: '☕' },
    { id: 'piccolo',    name: 'Piccolo',        icon: '☕' },
    { id: 'longblack',  name: 'Long black',     icon: '☕', black: true,
      sizes: [{ id: 'regular', name: 'Regular', price: 500 }] },   // regular cup only, $5.00
    { id: 'americano',  name: 'Americano',      icon: '☕', black: true,
      sizes: [{ id: 'regular', name: 'Regular', price: 500 }] },   // regular cup only, $5.00
    { id: 'espresso',   name: 'Espresso',       icon: '☕', black: true,
      sizes: [{ id: 'regular', name: 'Regular', price: 500 }] },   // double shot, regular only, $5.00
    { id: 'hotchoc',    name: 'Hot chocolate',  icon: '🍫', noCoffee: true },
    { id: 'chai',       name: 'Chai latte',     icon: '🫖', noCoffee: true },   // added v3: same Regular / Large / Tall prices
    { id: 'fluffy',     name: 'Fluffy',         icon: '🧸', noCoffee: true, single: true,   // added v3: frothed milk for kids
      sizes: [{ id: 'fluffy', name: 'Fluffy', price: 200 }] },                 // $2.00
    { id: 'tea',        name: 'Tea',            icon: '🍵', noCoffee: true, black: true, single: true,   // added v4
      types: 'teaTypes',                                                        // must pick a tea type (list above)
      sizes: [{ id: '400ml', name: '400ml', price: 500 }] },                   // one size, 400ml, $5.00

    // ---- ICED DRINKS: all $8.50. Copy a line to add a new iced drink. ----
    { id: 'icedcoffee',  name: 'Iced coffee',   icon: '🧊', iced: true,
      sizes: [{ id: 'iced', name: 'Iced', price: 850 }] },
    { id: 'coffeesunset', name: 'Coffee Sunset', icon: '🌅', iced: true, black: true,   // orange juice + espresso
      sizes: [{ id: 'iced', name: 'Iced', price: 850 }] },
  ],

  // People who use the till. "Someone else" can also be typed in.
  staff: ['Jeanny', 'Helper'],

  // Quick cash buttons on the cash screen (in dollars)
  quickCash: [10, 20, 50],
};


/* ═════════════════════════ 2. STORAGE ═════════════════════════
   Sales are saved in this phone's browser storage.
   They stay there until you clear the browser data.
   "End of day" downloads them as a spreadsheet (CSV) as a backup.

   closes = a list of every time the day was closed. "Today" means
   every sale since the last close.                                   */

const KEYS = { sales: 'mjc-pos-sales', server: 'mjc-pos-server', closes: 'mjc-pos-closes' };

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;   // storage blocked or broken: carry on without it
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    toast('⚠ Could not save on this phone');
    return false;
  }
}


/* ═════════════════════════ 3. ORDER ═════════════════════════ */

// The order being built right now (a list of drinks)
let order = [];

// The drink open in the "build a drink" pop-up
let draft = null;

// Who is serving (remembered on this phone)
let server = load(KEYS.server, '');

// Turns 690 into "$6.90"
function money(cents) {
  return '$' + (cents / 100).toFixed(2);
}

// Finds an item by its id in a list from SETTINGS
function byId(list, id) {
  return list.find(x => x.id === id);
}

// The sizes a drink comes in: its own list if it has one, otherwise the usual three
function sizesFor(drink) {
  return drink.sizes || SETTINGS.sizes;
}

// The type list a drink uses (e.g. the teas), or null if it has none (added v4)
function typesFor(drink) {
  return drink.types ? SETTINGS[drink.types] : null;
}

// The drink's name including its type, e.g. "Tea – English Breakfast" (added v4)
// Used on the order, the receipt, End of day and the spreadsheet.
function drinkName(d) {
  const drink = byId(SETTINGS.drinks, d.drinkId);
  const types = typesFor(drink);
  const type  = types && d.typeId ? byId(types, d.typeId) : null;
  return type ? drink.name + ' – ' + type.name : drink.name;
}

// Lists every price line of one drink: the drink itself, then each extra.
// This is what shows on screen, on the receipt and in the sales record.
function drinkLines(d) {
  const drink = byId(SETTINGS.drinks, d.drinkId);
  const size  = byId(sizesFor(drink), d.sizeId);
  let label = (drink.iced || drink.single) ? drinkName(d) : size.name + ' ' + drink.name.toLowerCase();   // one-size drinks show just the name
  if (drink.types) label += ' (' + size.name + ')';                                                       // tea shows its cup size: "Tea – English Breakfast (400ml)"
  const lines = [{ label: label, price: size.price, main: true }];

  (d.optionIds || []).forEach(id => {
    const o = byId(SETTINGS.options, id);
    lines.push({ label: '+ ' + o.name, price: o.price });
  });
  if (d.milkId) {
    const milk = byId(SETTINGS.milks, d.milkId);
    lines.push({ label: '+ ' + milk.name, price: milk.price });
  }
  d.flavourIds.forEach(id => {
    const f = byId(SETTINGS.flavours, id);
    lines.push({ label: '+ ' + f.name, price: f.price });
  });
  return lines;
}

// Price of one drink = size price + every extra
function drinkTotal(d) {
  return drinkLines(d).reduce((sum, l) => sum + l.price, 0);
}

// Price of the whole order
function orderTotal() {
  return order.reduce((sum, d) => sum + drinkTotal(d), 0);
}


/* ═════════════════════════ 4. SCREENS ═════════════════════════ */

const $ = id => document.getElementById(id);

// Opens one pop-up and closes the others
function openSheet(id) {
  document.querySelectorAll('.sheet').forEach(s => { s.hidden = (s.id !== id); });
  document.body.classList.add('sheet-open');
}
function closeSheets() {
  document.querySelectorAll('.sheet').forEach(s => { s.hidden = true; });
  document.body.classList.remove('sheet-open');
}

// Small message at the bottom of the screen
let toastTimer;
function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1600);
}

// Makes one choice button
function choiceButton(label, price, selected, onTap) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'choice' + (selected ? ' is-on' : '');
  b.setAttribute('aria-pressed', selected ? 'true' : 'false');
  b.innerHTML = '<span>' + label + '</span>' + (price !== null ? '<small>' + price + '</small>' : '');
  b.addEventListener('click', onTap);
  return b;
}

// Draws one price line (used in the drink pop-up, the order and the receipt)
function lineHtml(l) {
  const price = l.price === 0 && !l.main ? 'no charge' : money(l.price);
  return '<div class="line' + (l.main ? ' line--main' : ' line--extra') + '">' +
         '<span>' + l.label + '</span><span>' + price + '</span></div>';
}

// --- The drink buttons on the main screen ---
function drawMenu() {
  const grid = $('drinkGrid');
  grid.innerHTML = '';
  SETTINGS.drinks.forEach(drink => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'drink';
    b.innerHTML = '<span class="drink__icon" aria-hidden="true">' + drink.icon + '</span>' +
                  '<span class="drink__name">' + drink.name + '</span>';
    b.addEventListener('click', () => openBuilder(drink.id));
    grid.appendChild(b);
  });
}

// --- POP-UP 1: build a drink ---
function openBuilder(drinkId) {
  // Start with Regular size, standard (or no) milk and no flavours
  const drink = byId(SETTINGS.drinks, drinkId);
  const types = typesFor(drink);
  draft = { drinkId: drinkId, sizeId: sizesFor(drink)[0].id, optionIds: [], milkId: null, flavourIds: [],
            typeId: types ? types[0].id : null };   // tea: the first tea type is picked to start (added v4)
  drawBuilder();
  openSheet('builder');
}

function drawBuilder() {
  const drink = byId(SETTINGS.drinks, draft.drinkId);
  $('builderTitle').textContent = drink.icon + ' ' + drink.name;

  // Size: pick one
  const sizes = $('sizeChoices');
  sizes.innerHTML = '';
  sizesFor(drink).forEach(s => {
    sizes.appendChild(choiceButton(s.name, money(s.price), draft.sizeId === s.id, () => {
      draft.sizeId = s.id; drawBuilder();
    }));
  });

  // Type: pick ONE (only drinks with types, e.g. Tea) - added v4
  const types = typesFor(drink);
  $('typeGroup').hidden = !types;
  const typeBox = $('typeChoices');
  typeBox.innerHTML = '';
  (types || []).forEach(t => {
    typeBox.appendChild(choiceButton(t.name, null, draft.typeId === t.id, () => {
      draft.typeId = t.id; drawBuilder();
    }));
  });

  // Coffee options: add or remove any (extra shot, decaf, extra hot)
  const options = $('optionChoices');
  options.innerHTML = '';
  SETTINGS.options.filter(o => !(o.coffeeOnly && drink.noCoffee) && !(o.hotOnly && drink.iced)).forEach(o => {
    const on = draft.optionIds.includes(o.id);
    options.appendChild(choiceButton(o.name, o.price ? '+' + money(o.price) : 'no charge', on, () => {
      draft.optionIds = on ? draft.optionIds.filter(x => x !== o.id) : draft.optionIds.concat(o.id);
      drawBuilder();
    }));
  });

  // Milk: pick ONE. Tapping the picked milk again goes back to standard milk.
  const milks = $('milkChoices');
  milks.innerHTML = '';
  milks.appendChild(choiceButton(drink.black ? 'No milk' : 'Standard milk', null, draft.milkId === null, () => {
    draft.milkId = null; drawBuilder();
  }));
  SETTINGS.milks.forEach(m => {
    milks.appendChild(choiceButton(m.name, m.price ? '+' + money(m.price) : 'no charge', draft.milkId === m.id, () => {
      draft.milkId = (draft.milkId === m.id) ? null : m.id; drawBuilder();
    }));
  });

  // Flavours: add or remove any
  const flavours = $('flavourChoices');
  flavours.innerHTML = '';
  SETTINGS.flavours.forEach(f => {
    const on = draft.flavourIds.includes(f.id);
    flavours.appendChild(choiceButton(f.name, '+' + money(f.price), on, () => {
      draft.flavourIds = on ? draft.flavourIds.filter(x => x !== f.id) : draft.flavourIds.concat(f.id);
      drawBuilder();
    }));
  });

  // Live breakdown and the Add button with this drink's price
  $('builderLines').innerHTML = drinkLines(draft).map(lineHtml).join('');
  $('addToOrder').textContent = 'Add to order · ' + money(drinkTotal(draft));
}

// --- The bottom bar (number of drinks and total) ---
function drawPaybar() {
  const n = order.length;
  $('paybarCount').textContent = n === 0 ? 'No items' : n + (n === 1 ? ' drink' : ' drinks') + ' · view order';
  $('paybarTotal').textContent = money(orderTotal());
  $('payBtn').disabled = n === 0;
}

// --- POP-UP 2: the order ---
function drawOrder() {
  const list = $('orderList');
  list.innerHTML = '';
  order.forEach((d, i) => {
    const item = document.createElement('div');
    item.className = 'order-item';
    item.innerHTML =
      drinkLines(d).map(lineHtml).join('') +
      '<div class="order-item__foot">' +
        '<button type="button" class="link-btn" data-again="' + i + '">＋ Same again</button>' +
        '<span class="order-item__total">' + money(drinkTotal(d)) + '</span>' +
        '<button type="button" class="link-btn link-btn--remove" data-remove="' + i + '">Remove</button>' +
      '</div>';
    list.appendChild(item);
  });

  list.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
    order.splice(Number(b.dataset.remove), 1);
    afterOrderChange();
  }));
  list.querySelectorAll('[data-again]').forEach(b => b.addEventListener('click', () => {
    const copy = JSON.parse(JSON.stringify(order[Number(b.dataset.again)]));
    order.push(copy);
    afterOrderChange();
    toast('Added another');
  }));

  $('orderTotal').textContent = money(orderTotal());
}

// Redraw after the order changes. Close the pop-up if the order is now empty.
function afterOrderChange() {
  drawPaybar();
  if (order.length === 0) { closeSheets(); return; }
  drawOrder();
}

// Shows step A (choose card or cash) of the order pop-up
function showPayStep(step) {
  $('payChoose').hidden   = step !== 'choose';
  $('payCardStep').hidden = step !== 'card';
  $('payCashStep').hidden = step !== 'cash';
}

function openOrder() {
  if (order.length === 0) return;
  drawOrder();
  showPayStep('choose');
  openSheet('orderSheet');
}

// --- Today's takings in the top bar ---
// "Today" = every sale since the day was last closed.
function lastCloseTime() {
  const closes = load(KEYS.closes, []);
  return closes.length ? closes[closes.length - 1].closedAt : '';
}
function openDaySales() {
  const since = lastCloseTime();
  return load(KEYS.sales, []).filter(s => s.time > since);
}
function drawToday() {
  const today = openDaySales();
  const total = today.reduce((sum, s) => sum + s.total, 0);
  const cups  = today.reduce((sum, s) => sum + s.items.length, 0);   // one cup per drink
  $('todayStats').textContent = 'Today: ' + money(total) + ' · ' + today.length + (today.length === 1 ? ' sale' : ' sales');
  $('todayCups').textContent  = '☕ ' + cups + (cups === 1 ? ' cup' : ' cups');
}

// --- POP-UP 4: who is serving ---
function openServer() {
  const box = $('serverChoices');
  box.innerHTML = '';
  SETTINGS.staff.forEach(name => {
    box.appendChild(choiceButton(name, null, server === name, () => setServer(name)));
  });
  $('otherServer').value = '';
  openSheet('serverSheet');
}
function setServer(name) {
  server = name.trim();
  if (!server) return;
  save(KEYS.server, server);
  $('serverName').textContent = server;
  closeSheets();
  toast('Serving: ' + server);
}

// Log out: forget who is serving and ask again
function logOut(skipCheck) {
  if (!skipCheck && order.length && !confirm('There is an unpaid order. Log out and clear it?')) return;
  order = [];
  drawPaybar();
  server = '';
  save(KEYS.server, '');
  $('serverName').textContent = '–';
  openServer();
  toast('Logged out');
}


/* ═════════════════════════ 5. PAYING ═════════════════════════ */

let lastSale = null;
let receiptFromHistory = false;   // true when an old receipt was opened from Sales history (v4)

// Cash: work out the change as the amount is typed
function updateChange() {
  const given = Math.round(parseFloat($('cashGiven').value || '0') * 100);
  const total = orderTotal();
  const box = $('changeBox');
  if (!given) {
    box.innerHTML = 'Change: <strong>–</strong>';
    box.className = 'change';
    $('cashDone').disabled = true;
  } else if (given < total) {
    box.innerHTML = 'Still to pay: <strong>' + money(total - given) + '</strong>';
    box.className = 'change change--short';
    $('cashDone').disabled = true;
  } else {
    box.innerHTML = 'Change: <strong>' + money(given - total) + '</strong>';
    box.className = 'change change--ok';
    $('cashDone').disabled = false;
  }
}

function startCash() {
  const total = orderTotal();
  $('cashGiven').value = '';
  // Quick buttons: exact amount, then $10 / $20 / $50 if they cover the total
  const quick = $('quickCash');
  quick.innerHTML = '';
  const amounts = [total].concat(SETTINGS.quickCash.map(d => d * 100).filter(c => c > total));
  amounts.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.textContent = i === 0 ? 'Exact ' + money(c) : money(c);
    b.addEventListener('click', () => { $('cashGiven').value = (c / 100).toFixed(2); updateChange(); });
    quick.appendChild(b);
  });
  updateChange();
  showPayStep('cash');
}

// Saves the finished sale and shows the receipt
function completeSale(method) {
  const total = orderTotal();
  const sale = {
    id: Date.now().toString(36).toUpperCase(),   // short sale number, e.g. "M4X2K9"
    time: new Date().toISOString(),
    server: server || 'Unknown',
    method: method,                              // 'card' or 'cash'
    items: order.map(d => ({ drink: drinkName(d), lines: drinkLines(d), total: drinkTotal(d) })),   // drinkName includes the tea type (v4)
    total: total,
  };
  if (method === 'cash') {
    sale.cashGiven = Math.round(parseFloat($('cashGiven').value) * 100);
    sale.change = sale.cashGiven - total;
  }

  const sales = load(KEYS.sales, []);
  sales.push(sale);
  save(KEYS.sales, sales);

  lastSale = sale;
  receiptFromHistory = false;
  $('nextCustomer').textContent = 'Next customer';
  order = [];
  drawPaybar();
  drawToday();
  drawReceipt(sale);
  openSheet('receiptSheet');
}

// --- POP-UP 3: receipt ---
function receiptDate(iso) {
  return new Date(iso).toLocaleString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function drawReceipt(s) {
  // GST in a GST-inclusive price = total × 3 ÷ 23
  const gst = Math.round(s.total * 3 / 23);
  let html =
    '<div class="receipt__head">' +
      '<img src="images/logo.png" alt="">' +
      '<div class="receipt__biz">' + SETTINGS.businessName + '</div>' +
      '<div class="receipt__small">' + SETTINGS.phone + ' · ' + SETTINGS.email + '</div>' +
      (SETTINGS.gstNumber ? '<div class="receipt__small">GST no. ' + SETTINGS.gstNumber + '</div>' : '') +
    '</div>' +
    '<div class="receipt__meta"><span>' + receiptDate(s.time) + '</span><span>Sale ' + s.id + '</span></div>' +
    '<div class="receipt__items">' +
      s.items.map(it => it.lines.map(lineHtml).join('')).join('<div class="receipt__gap"></div>') +
    '</div>' +
    '<div class="grand"><span>Total</span><span>' + money(s.total) + '</span></div>';

  if (SETTINGS.showGst) html += '<div class="line line--extra"><span>Includes GST</span><span>' + money(gst) + '</span></div>';
  if (s.method === 'cash') {
    html += '<div class="line line--extra"><span>Cash</span><span>' + money(s.cashGiven) + '</span></div>' +
            '<div class="line line--main"><span>Change</span><span>' + money(s.change) + '</span></div>';
  } else {
    html += '<div class="line line--extra"><span>Paid by</span><span>EFTPOS card</span></div>';
  }
  html += '<div class="receipt__small receipt__thanks">Served by ' + s.server + '<br>' + SETTINGS.businessLine + ' ♥</div>';
  $('receipt').innerHTML = html;
}

// Email: opens the phone's email app with the receipt typed in
function emailReceipt() {
  if (!lastSale) return;
  const s = lastSale;
  const pad = (a, b) => a + ' '.repeat(Math.max(1, 28 - a.length - b.length)) + b;
  let body = SETTINGS.businessName + ' - Receipt\n' + (SETTINGS.gstNumber ? 'GST no. ' + SETTINGS.gstNumber + '\n' : '') + receiptDate(s.time) + '   Sale ' + s.id + '\n\n';
  s.items.forEach(it => {
    it.lines.forEach(l => { body += pad(l.label, (l.price === 0 && !l.main) ? 'no charge' : money(l.price)) + '\n'; });
    body += '\n';
  });
  body += pad('TOTAL', money(s.total)) + '\n';
  if (SETTINGS.showGst) body += pad('Includes GST', money(Math.round(s.total * 3 / 23))) + '\n';
  body += (s.method === 'cash' ? pad('Cash', money(s.cashGiven)) + '\n' + pad('Change', money(s.change)) : 'Paid by EFTPOS card') + '\n\n';
  body += 'Thank you! ' + SETTINGS.businessLine + '\n' + SETTINGS.phone;
  location.href = 'mailto:?subject=' + encodeURIComponent(SETTINGS.businessName + ' receipt ' + s.id) +
                  '&body=' + encodeURIComponent(body);
}


/* ═════════════════════════ 6. END OF DAY ═════════════════════════
   Adds up every sale since the last close:
   takings, card and cash, cups, drinks, extras and who served.     */

// Works out all the totals for a list of sales
function summarise(sales) {
  const sum = { total: 0, card: 0, cash: 0, cardCount: 0, cashCount: 0, cups: 0,
                drinks: {}, extras: {}, servers: {} };
  sales.forEach(s => {
    sum.total += s.total;
    if (s.method === 'card') { sum.card += s.total; sum.cardCount++; }
    else                     { sum.cash += s.total; sum.cashCount++; }
    sum.servers[s.server] = (sum.servers[s.server] || 0) + s.total;
    s.items.forEach(it => {
      sum.cups++;
      const name = it.drink || it.lines[0].label;          // older sales have no drink name
      sum.drinks[name] = (sum.drinks[name] || 0) + 1;
      it.lines.filter(l => !l.main).forEach(l => {
        const extra = l.label.replace(/^\+\s*/, '');
        if (!sum.extras[extra]) sum.extras[extra] = { count: 0, money: 0 };
        sum.extras[extra].count++;
        sum.extras[extra].money += l.price;
      });
    });
  });
  sum.gst = Math.round(sum.total * 3 / 23);
  return sum;
}

// Sorts a {name: count} list, biggest first
function sorted(obj, valueOf) {
  return Object.entries(obj).sort((a, b) => valueOf(b[1]) - valueOf(a[1]));
}

function dayLabel(sales) {
  if (!sales.length) return new Date().toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const opt = { weekday: 'short', day: 'numeric', month: 'short' };
  const first = new Date(sales[0].time).toLocaleDateString('en-NZ', opt);
  const last  = new Date(sales[sales.length - 1].time).toLocaleDateString('en-NZ', opt);
  return first === last ? first : first + ' – ' + last;   // shows a range if the day was not closed before
}

function openEndOfDay() {
  const sales = openDaySales();
  const sum = summarise(sales);
  const row = (a, b, cls) => '<div class="line ' + (cls || 'line--extra') + '"><span>' + a + '</span><span>' + b + '</span></div>';

  let html =
    '<div class="day-date">' + dayLabel(sales) + '</div>' +
    '<div class="day-big"><span>Takings</span><strong>' + money(sum.total) + '</strong></div>' +
    '<div class="day-tiles">' +
      '<div class="day-tile"><small>Card (EFTPOS)</small><strong>' + money(sum.card) + '</strong><small>' + sum.cardCount + ' sales</small></div>' +
      '<div class="day-tile"><small>Cash in the tin</small><strong>' + money(sum.cash) + '</strong><small>' + sum.cashCount + ' sales</small></div>' +
      '<div class="day-tile"><small>Cups</small><strong>' + sum.cups + '</strong><small>' + sales.length + ' sales</small></div>' +
    '</div>' +
    row('Includes GST', money(sum.gst));

  if (!sales.length) {
    html += '<p class="day-note">No sales yet since the day was last closed.</p>';
  } else {
    html += '<h4 class="day-h">Drinks</h4>' +
            sorted(sum.drinks, v => v).map(([n, c]) => row(n, c + ' ×')).join('');
    html += '<h4 class="day-h">Extras</h4>' +
            (Object.keys(sum.extras).length
              ? sorted(sum.extras, v => v.count).map(([n, v]) => row(n + ' × ' + v.count, v.money ? money(v.money) : 'no charge')).join('')
              : '<p class="day-note">No extras sold.</p>');
    html += '<h4 class="day-h">Served by</h4>' +
            sorted(sum.servers, v => v).map(([n, v]) => row(n, money(v))).join('');
  }
  $('daySummary').innerHTML = html;
  $('dayDownload').disabled = !sales.length;
  $('dayEmail').disabled = !sales.length;
  openSheet('daySheet');
}

// Makes the spreadsheet (CSV): one row per drink
function salesCsv(sales) {
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const rows = [['Sale', 'Date', 'Time', 'Served by', 'Payment', 'Drink', 'Extras', 'Drink total', 'Sale total', 'Cash given', 'Change']];
  sales.forEach(s => {
    const d = new Date(s.time);
    s.items.forEach((it, i) => {
      rows.push([
        s.id,
        d.toLocaleDateString('en-NZ'),
        d.toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' }),
        s.server,
        s.method === 'card' ? 'Card' : 'Cash',
        it.lines[0].label,
        it.lines.filter(l => !l.main).map(l => l.label.replace(/^\+\s*/, '')).join('; '),
        (it.total / 100).toFixed(2),
        i === 0 ? (s.total / 100).toFixed(2) : '',            // sale total on the first row only
        i === 0 && s.method === 'cash' ? (s.cashGiven / 100).toFixed(2) : '',
        i === 0 && s.method === 'cash' ? (s.change / 100).toFixed(2) : '',
      ]);
    });
  });
  return rows.map(r => r.map(q).join(',')).join('\r\n');
}

// Saves the spreadsheet to the phone's Downloads folder
function downloadCsv(sales) {
  if (!sales.length) return;
  const stamp = new Date(sales[sales.length - 1].time).toISOString().slice(0, 10);
  const blob = new Blob(['\ufeff' + salesCsv(sales)], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'my-jeanny-coffee-sales-' + stamp + '.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Spreadsheet saved to Downloads');
}

// Opens the email app with the day's totals typed in
function emailSummary() {
  const sales = openDaySales();
  const sum = summarise(sales);
  let body = SETTINGS.businessName + ' - End of day\n' + dayLabel(sales) + '\n\n' +
    'Takings: ' + money(sum.total) + '\n' +
    'Card (EFTPOS): ' + money(sum.card) + ' (' + sum.cardCount + ' sales)\n' +
    'Cash: ' + money(sum.cash) + ' (' + sum.cashCount + ' sales)\n' +
    'Includes GST: ' + money(sum.gst) + '\n' +
    'Cups: ' + sum.cups + '\n\nDRINKS\n' +
    sorted(sum.drinks, v => v).map(([n, c]) => n + ': ' + c).join('\n') + '\n\nEXTRAS\n' +
    sorted(sum.extras, v => v.count).map(([n, v]) => n + ': ' + v.count + (v.money ? ' (' + money(v.money) + ')' : '')).join('\n') + '\n\nSERVED BY\n' +
    sorted(sum.servers, v => v).map(([n, v]) => n + ': ' + money(v)).join('\n');
  location.href = 'mailto:' + SETTINGS.email + '?subject=' + encodeURIComponent('End of day ' + dayLabel(sales)) +
                  '&body=' + encodeURIComponent(body);
}

// Closes the day: saves the spreadsheet, records the close, resets Today and logs out
function closeDay() {
  const sales = openDaySales();
  if (order.length && !confirm('There is an unpaid order. Close the day and clear it?')) return;
  if (!confirm(sales.length
      ? 'Close the day? Takings ' + money(summarise(sales).total) + '. The spreadsheet will be saved.'
      : 'Close the day with no sales?')) return;

  downloadCsv(sales);
  const closes = load(KEYS.closes, []);
  closes.push({ closedAt: new Date().toISOString(), sales: sales.length, total: summarise(sales).total, by: server || 'Unknown' });
  save(KEYS.closes, closes);
  drawToday();
  logOut(true);
  toast('Day closed ✓');
}


/* ═════════════════════════ 7. SALES HISTORY (added v3, read on screen v4) ═════════════════════════
   Every sale saved on this phone, grouped by day, newest first.
   Shows which days and which weekdays are busiest.
   v4: tap a day to read it on screen (takings, drinks, extras, who served
   and every sale). Tap a sale to open its receipt again (print or email).
   No download needed to look back at a day.                                */

// Which day the history pop-up is showing: null = the list of all days (v4)
let historyDay = null;

// "2026-11-28" for a sale, using this phone's own date
function localDay(iso) {
  const d = new Date(iso);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function openHistory() {
  historyDay = null;                                  // back to the list of all days (v4)
  $('historyTitle').textContent = 'Sales history';
  $('historyDownload').textContent = '⬇ Download all sales (spreadsheet)';
  const sales = load(KEYS.sales, []);
  const days = {};                                   // one entry per day
  sales.forEach(s => {
    const k = localDay(s.time);
    if (!days[k]) days[k] = { key: k, sales: [], total: 0, cups: 0, card: 0, cash: 0 };
    const d = days[k];
    d.sales.push(s);
    d.total += s.total;
    d.cups  += s.items.length;
    if (s.method === 'card') d.card += s.total; else d.cash += s.total;
  });
  const list = Object.values(days).sort((a, b) => b.key.localeCompare(a.key));   // newest first
  const box = $('historyList');

  if (!list.length) {
    box.innerHTML = '<p class="day-note">No sales saved on this phone yet.</p>';
    $('historyDownload').disabled = true;
    openSheet('historySheet');
    return;
  }
  $('historyDownload').disabled = false;

  const best = list.reduce((a, b) => (b.total > a.total ? b : a));
  const max = best.total || 1;
  const nice = k => new Date(k + 'T12:00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
  const allTotal = list.reduce((sum, d) => sum + d.total, 0);
  const allCups  = list.reduce((sum, d) => sum + d.cups, 0);

  // Weekday averages (Sunday to Saturday)
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const wk = names.map(n => ({ name: n, total: 0, days: 0 }));
  list.forEach(d => { const w = new Date(d.key + 'T12:00:00').getDay(); wk[w].total += d.total; wk[w].days++; });
  const traded = wk.filter(w => w.days);
  const bestWk = traded.reduce((a, b) => (b.total / b.days > a.total / a.days ? b : a));

  let html =
    '<div class="day-tiles">' +
      '<div class="day-tile"><small>Days traded</small><strong>' + list.length + '</strong></div>' +
      '<div class="day-tile"><small>Total takings</small><strong>' + money(allTotal) + '</strong></div>' +
      '<div class="day-tile"><small>Total cups</small><strong>' + allCups + '</strong></div>' +
    '</div>' +
    '<p class="hist-best">⭐ Busiest day: <strong>' + nice(best.key) + '</strong> · ' + money(best.total) + ' · ' + best.cups + ' cups</p>' +
    '<h4 class="day-h">By day</h4>';

  list.forEach(d => {
    html +=
      '<button type="button" class="hist-row' + (d === best ? ' hist-row--best' : '') + '" data-day="' + d.key + '">' +   // v4: tap to open the day
        '<div class="hist-top"><span class="hist-date">' + nice(d.key) + '</span><strong>' + money(d.total) + '</strong></div>' +
        '<div class="hist-bar"><span style="width:' + Math.max(4, Math.round(d.total / max * 100)) + '%"></span></div>' +
        '<div class="hist-meta">' + d.sales.length + (d.sales.length === 1 ? ' sale' : ' sales') + ' · ' + d.cups + ' cups · card ' + money(d.card) + ' · cash ' + money(d.cash) + '</div>' +
        '<div class="hist-open">View day ›</div>' +
      '</button>';
  });

  html += '<h4 class="day-h">Average by weekday</h4>' +
    traded.map(w => '<div class="line line--extra' + (w === bestWk ? ' hist-wk--best' : '') + '"><span>' + w.name + ' (' + w.days + (w.days === 1 ? ' day' : ' days') + ')</span><span>' + money(Math.round(w.total / w.days)) + '</span></div>').join('');

  box.innerHTML = html;
  box.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => openHistoryDay(b.dataset.day)));
  box.scrollTop = 0;
  openSheet('historySheet');
}

// --- One day of the history, read on screen (added v4) ---
// key = "2026-11-28". Shows the same totals as End of day, then every sale.
function historyDaySales(key) {
  return load(KEYS.sales, []).filter(s => localDay(s.time) === key);
}

function openHistoryDay(key) {
  historyDay = key;
  const sales = historyDaySales(key);
  const sum = summarise(sales);
  const row = (a, b) => '<div class="line line--extra"><span>' + a + '</span><span>' + b + '</span></div>';
  const time = iso => new Date(iso).toLocaleTimeString('en-NZ', { hour: 'numeric', minute: '2-digit' });

  $('historyTitle').textContent = new Date(key + 'T12:00:00').toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('historyDownload').textContent = '⬇ Download this day (spreadsheet)';
  $('historyDownload').disabled = !sales.length;

  let html =
    '<button type="button" class="btn btn--ghost btn--block hist-back" id="historyBack">‹ All days</button>' +
    '<div class="day-big"><span>Takings</span><strong>' + money(sum.total) + '</strong></div>' +
    '<div class="day-tiles">' +
      '<div class="day-tile"><small>Card (EFTPOS)</small><strong>' + money(sum.card) + '</strong><small>' + sum.cardCount + ' sales</small></div>' +
      '<div class="day-tile"><small>Cash</small><strong>' + money(sum.cash) + '</strong><small>' + sum.cashCount + ' sales</small></div>' +
      '<div class="day-tile"><small>Cups</small><strong>' + sum.cups + '</strong><small>' + sales.length + ' sales</small></div>' +
    '</div>' +
    row('Includes GST', money(sum.gst)) +
    '<h4 class="day-h">Drinks</h4>' +
    sorted(sum.drinks, v => v).map(([n, c]) => row(n, c + ' ×')).join('') +
    '<h4 class="day-h">Extras</h4>' +
    (Object.keys(sum.extras).length
      ? sorted(sum.extras, v => v.count).map(([n, v]) => row(n + ' × ' + v.count, v.money ? money(v.money) : 'no charge')).join('')
      : '<p class="day-note">No extras sold.</p>') +
    '<h4 class="day-h">Served by</h4>' +
    sorted(sum.servers, v => v).map(([n, v]) => row(n, money(v))).join('') +
    '<h4 class="day-h">Every sale <span class="hint">tap one for its receipt</span></h4>';

  // Newest sale at the top. Each one shows the time, payment, who served and the drinks.
  sales.slice().reverse().forEach(s => {
    html +=
      '<button type="button" class="sale-row" data-sale="' + s.id + '">' +
        '<div class="sale-row__top"><span>' + time(s.time) + ' · ' + (s.method === 'card' ? '💳 Card' : '💵 Cash') + '</span><strong>' + money(s.total) + '</strong></div>' +
        '<div class="sale-row__items">' + s.items.map(it => {
          const extras = it.lines.filter(l => !l.main).map(l => l.label.replace(/^\+\s*/, ''));
          return it.lines[0].label + (extras.length ? ' <small>+ ' + extras.join(', ') + '</small>' : '');
        }).join('<br>') + '</div>' +
        '<div class="hist-meta">Sale ' + s.id + ' · served by ' + s.server + '</div>' +
      '</button>';
  });

  const box = $('historyList');
  box.innerHTML = html;
  $('historyBack').addEventListener('click', openHistory);
  box.querySelectorAll('[data-sale]').forEach(b => b.addEventListener('click', () => {
    const sale = sales.find(x => x.id === b.dataset.sale);
    if (!sale) return;
    lastSale = sale;            // so Email on the receipt sends this sale
    receiptFromHistory = true;
    $('nextCustomer').textContent = '‹ Back to the day';
    drawReceipt(sale);
    openSheet('receiptSheet');
  }));
  openSheet('historySheet');                                     // also brings it back after an old receipt
  $('historySheet').querySelector('.sheet__panel').scrollTop = 0;
}


/* ═════════════════════════ START-UP ═════════════════════════
   Connects every button to what it does, then draws the screen.  */

function start() {
  drawMenu();
  drawPaybar();
  drawToday();
  $('serverName').textContent = server || '–';

  // Close buttons (✕) and tapping the dark area behind a pop-up
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheets));
  document.querySelectorAll('.sheet').forEach(s => s.addEventListener('click', e => {
    if (e.target === s && s.id !== 'serverSheet' && s.id !== 'receiptSheet') closeSheets();
  }));
  document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => showPayStep('choose')));

  // Drink pop-up
  $('addToOrder').addEventListener('click', () => {
    order.push(draft);
    draft = null;
    drawPaybar();
    closeSheets();
    toast('Added · total ' + money(orderTotal()));
  });

  // Order and paying
  $('openOrder').addEventListener('click', openOrder);
  $('payBtn').addEventListener('click', openOrder);
  $('clearOrder').addEventListener('click', () => {
    if (confirm('Clear this whole order?')) { order = []; afterOrderChange(); }
  });
  $('payCard').addEventListener('click', () => { $('cardAmount').textContent = money(orderTotal()); showPayStep('card'); });
  $('cardDone').addEventListener('click', () => completeSale('card'));
  $('payCash').addEventListener('click', startCash);
  $('cashGiven').addEventListener('input', updateChange);
  $('cashDone').addEventListener('click', () => completeSale('cash'));

  // Receipt
  $('printReceipt').addEventListener('click', () => window.print());
  $('emailReceipt').addEventListener('click', emailReceipt);
  // After an old receipt from Sales history, go back to that day instead (v4)
  $('nextCustomer').addEventListener('click', () => { if (receiptFromHistory) openHistoryDay(historyDay); else closeSheets(); });

  // Who is serving
  $('serverChip').addEventListener('click', openServer);

  // Menu: change server, log out, end of day
  $('menuBtn').addEventListener('click', () => openSheet('menuSheet'));
  $('menuChangeServer').addEventListener('click', openServer);
  $('menuLogout').addEventListener('click', () => logOut(false));
  $('menuEndDay').addEventListener('click', openEndOfDay);
  $('menuHistory').addEventListener('click', openHistory);
  // Download: all sales on the list, or just the open day (v4)
  $('historyDownload').addEventListener('click', () => downloadCsv(historyDay ? historyDaySales(historyDay) : load(KEYS.sales, [])));
  $('dayDownload').addEventListener('click', () => downloadCsv(openDaySales()));
  $('dayEmail').addEventListener('click', emailSummary);
  $('dayClose').addEventListener('click', closeDay);
  $('otherServerGo').addEventListener('click', () => setServer($('otherServer').value));
  $('otherServer').addEventListener('keydown', e => { if (e.key === 'Enter') setServer($('otherServer').value); });
  if (!server) openServer();   // first time: ask who is serving

  // Keep "Today" correct if the till is left open past midnight
  setInterval(drawToday, 60000);

  // Offline support: lets the POS open with no signal after the first visit
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

start();
