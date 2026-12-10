'use strict';
// Data and arithmetic, no screens. Everything lives in memory (D) and every
// change goes through save(), which stores it first and only then updates D.
// Syntax stays at Chrome 61 level so old phones run it.

let D = null;
const TABLES = ['settings', 'categories', 'clients', 'txns', 'txn_items', 'prints', 'messages'];

const DEFAULTS = {
  network: 'الفريد', currency: 'ريال', country: '967', sms_mode: 'auto', sim: '0',
  theme: 'light', lock: '', last_backup: '0',
  tpl_debit: 'عليكم مبلغ {المبلغ} {العملة} مقابل كروت من شبكة {الشبكة}: {التفاصيل}. إجمالي المتبقي عليكم: {الرصيد} {العملة}',
  tpl_other: 'تم تقييد مبلغ {المبلغ} {العملة} على حسابكم لدى شبكة {الشبكة}: {التفاصيل}. إجمالي المتبقي عليكم: {الرصيد} {العملة}',
  tpl_credit: 'تم خصم مبلغ {المبلغ} {العملة} من حسابكم لدى شبكة {الشبكة}. المبلغ المتبقي عليكم: {الرصيد} {العملة}',
  tpl_return: 'تم إرجاع {التفاصيل} إلى شبكة {الشبكة}، وخُصم مبلغ {المبلغ} {العملة} من حسابكم. المبلغ المتبقي عليكم: {الرصيد} {العملة}',
  tpl_remind: 'الأخ/ {الاسم}، نرجو سداد المبلغ الذي عليكم لشبكة {الشبكة} وقدره {الرصيد} {العملة} قبل نهاية الشهر. وشكراً لكم'
};

function change(data, ops) {
  ops.forEach(op => {
    const rows = data[op[1]], key = op[1] === 'settings' ? 'key' : 'id';
    if (op[0] === 'clear') data[op[1]] = [];
    else if (op[0] === 'del') data[op[1]] = rows.filter(r => r[op[2]] !== op[3]);
    else {
      const i = op[1] === 'txn_items' ? -1 : rows.findIndex(r => r[key] === op[2][key]);
      if (i < 0) rows.push(op[2]); else rows[i] = op[2];
    }
  });
}

function save(ops) {
  const error = Native.apply(JSON.stringify(ops));
  if (error) throw new Error(error);
  change(D, ops);
}

const nextId = table => D[table].reduce((m, r) => Math.max(m, r.id), 0) + 1;
const byId = (table, id) => D[table].find(r => r.id === id);

// ---- settings ----

function setting(key) {
  const row = D.settings.find(r => r.key === key);
  return row ? row.value : DEFAULTS[key] || '';
}
function setSettings(values) {
  save(Object.keys(values).map(k => ['put', 'settings', { key: k, value: String(values[k]) }]));
}

// ---- numbers, dates, words ----

const money = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');

/** Reads a typed number, Arabic digits included. Empty is 0. */
function parseNum(s) {
  const t = String(s).replace(/[٠-٩]/g, c => c.charCodeAt(0) - 0x660)
    .replace(/[۰-۹]/g, c => c.charCodeAt(0) - 0x6F0).replace(/\D/g, '');
  return t ? parseInt(t, 10) : 0;
}

const two = n => (n < 10 ? '0' : '') + n;
function isoDay(ms) {
  const d = new Date(ms);
  return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
}
function clock(ms) {
  const d = new Date(ms);
  return two(d.getHours()) + ':' + two(d.getMinutes());
}
/** Marks text as left-to-right, so dates and phones are not reversed inside Arabic. */
const ltr = s => '⁦' + s + '⁩';
const day = ms => ltr(isoDay(ms));
const dayTime = ms => ltr(isoDay(ms) + ' ' + clock(ms));

function monthRange(m) {
  return [new Date(m.getFullYear(), m.getMonth(), 1).getTime(),
    new Date(m.getFullYear(), m.getMonth() + 1, 1).getTime()];
}

const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة',
  'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUNDREDS = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

function words(n) {
  if (n <= 0 || n >= 1e9) return '';
  const small = x => {
    const r = x % 100;
    return [HUNDREDS[Math.floor(x / 100)], r < 20 ? ONES[r] : ONES[r % 10],
      r >= 20 ? TENS[Math.floor(r / 10)] : ''].filter(Boolean).join(' و');
  };
  const scaled = (x, one, dual, few, many) => {
    if (x === 1) return one;
    if (x === 2) return dual;
    const r = x % 100;
    return small(x) + ' ' + (r >= 3 && r <= 10 ? few : many);
  };
  const m = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, r = n % 1000;
  return [m && scaled(m, 'مليون', 'مليونان', 'ملايين', 'مليون'),
    t && scaled(t, 'ألف', 'ألفان', 'آلاف', 'ألف'), r && small(r)].filter(Boolean).join(' و');
}

/** "2 صفحة + 10 كرت" */
function sheets(cards, per) {
  if (cards < 0) return 'ناقص ' + sheets(-cards, per);
  const s = Math.floor(cards / per), c = cards % per;
  return [s && money(s) + ' صفحة', (c || !s) && c + ' كرت'].filter(Boolean).join(' + ');
}

// ---- categories and stock ----

const categories = () => D.categories.filter(c => c.active).sort((a, b) => a.value - b.value);
const label = c => 'أبو ' + c.value;
const sum = (rows, f) => rows.reduce((s, r) => s + f(r), 0);

function available(categoryId) {
  return sum(D.prints, p => p.category_id === categoryId ? p.cards : 0) -
    sum(D.txn_items, i => i.category_id === categoryId ? i.cards : 0);
}

/**
 * Returned cards are stored as negative cards on a credit transaction, so stock
 * and every sum below take them back without special cases.
 */
const returnIds = () => {
  const ids = {};
  D.txn_items.forEach(i => { if (i.cards < 0) ids[i.txn_id] = true; });
  return ids;
};
const isReturn = t => !t.is_debit && D.txn_items.some(i => i.txn_id === t.id);

/** Cards printed, handed to shops, and handed back during a month, per category id. */
function monthCards(month) {
  const [from, to] = monthRange(month), out = {}, inside = {};
  D.categories.forEach(c => { out[c.id] = { printed: 0, given: 0, returned: 0 }; });
  D.prints.forEach(p => { if (p.at >= from && p.at < to) out[p.category_id].printed += p.cards; });
  D.txns.forEach(t => { if (t.at >= from && t.at < to) inside[t.id] = true; });
  D.txn_items.forEach(i => { if (inside[i.txn_id]) out[i.category_id][i.cards > 0 ? 'given' : 'returned'] += Math.abs(i.cards); });
  return out;
}

/**
 * Cards sold (handed to shops, less returns) in a month with the money actually
 * charged for them, per category id. A total typed by hand is shared out by card price.
 */
function monthSales(month) {
  const [from, to] = monthRange(month), out = {}, price = {}, items = {};
  D.categories.forEach(c => { out[c.id] = { cards: 0, amount: 0 }; price[c.id] = c.price; });
  D.txn_items.forEach(i => { (items[i.txn_id] = items[i.txn_id] || []).push(i); });
  D.txns.forEach(t => {
    if (t.at < from || t.at >= to || !items[t.id]) return;
    const full = sum(items[t.id], i => Math.abs(i.cards) * price[i.category_id]), sign = t.is_debit ? 1 : -1;
    let left = t.amount;
    items[t.id].forEach((i, n) => {
      const share = n === items[t.id].length - 1 ? left : Math.round(t.amount * Math.abs(i.cards) * price[i.category_id] / full);
      left -= share;
      out[i.category_id].cards += i.cards;
      out[i.category_id].amount += sign * share;
    });
  });
  return out;
}

function monthPrints(month) {
  const [from, to] = monthRange(month);
  return D.prints.filter(p => p.at >= from && p.at < to).sort((a, b) => b.at - a.at || b.id - a.id);
}

const kind = (x, back) => x.is_debit ? 'given' : back[x.id] ? 'returned' : 'received';

/** Value of all printed cards, then what shops took, paid, handed back, and still owe. */
function totals() {
  const price = {}, active = {}, back = returnIds();
  D.categories.forEach(c => { price[c.id] = c.price; });
  D.clients.forEach(c => { active[c.id] = c.active; });
  const t = { printed: sum(D.prints, p => p.cards * price[p.category_id]), given: 0, received: 0, returned: 0 };
  D.txns.forEach(x => {
    if (active[x.client_id]) t[kind(x, back)] += x.amount;
  });
  t.left = t.given - t.received - t.returned;
  return t;
}

function monthMoney(month) {
  const [from, to] = monthRange(month), t = { given: 0, received: 0, returned: 0 }, back = returnIds();
  D.txns.forEach(x => { if (x.at >= from && x.at < to) t[kind(x, back)] += x.amount; });
  return t;
}

function saveCategory(id, value, price, perSheet) {
  const same = D.categories.find(c => c.value === value && c.id !== id);
  if (same && (same.active || id)) throw new Error('فئة أبو ' + value + ' موجودة');
  // Adding back a removed category reuses it, so its old stock still counts.
  save([['put', 'categories', { id: id || (same ? same.id : nextId('categories')),
    value: value, price: price, per_sheet: perSheet, active: 1 }]]);
}

function addPrints(cards, at) {
  let id = nextId('prints');
  save(Object.keys(cards).filter(k => cards[k] > 0)
    .map(k => ['put', 'prints', { id: id++, category_id: +k, cards: cards[k], at: at }]));
}

/** How many of a print's cards can still be taken back: those handed to shops cannot. */
function removable(print) {
  return Math.max(0, Math.min(print.cards, available(print.category_id)));
}
function removePrint(print, cards) {
  if (cards <= 0 || cards > removable(print)) throw new Error('هذه الكروت نزلت للمحلات');
  save([cards === print.cards ? ['del', 'prints', 'id', print.id]
    : ['put', 'prints', Object.assign({}, print, { cards: print.cards - cards })]]);
}

// ---- clients and transactions ----

/** Active clients with what they took, paid, and owe. */
function clients() {
  const all = {};
  D.clients.forEach(c => {
    if (c.active) all[c.id] = { id: c.id, name: c.name, phone: c.phone, debit: 0, credit: 0, last: 0 };
  });
  D.txns.forEach(t => {
    const c = all[t.client_id];
    if (!c) return;
    c[t.is_debit ? 'debit' : 'credit'] += t.amount;
    c.last = Math.max(c.last, t.at);
  });
  return Object.keys(all).map(k => {
    all[k].balance = all[k].debit - all[k].credit;
    return all[k];
  }).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
const client = id => clients().find(c => c.id === id);

function itemsOf(txnId) {
  return D.txn_items.filter(i => i.txn_id === txnId)
    .map(i => ({ category_id: i.category_id, cards: i.cards, value: byId('categories', i.category_id).value }))
    .sort((a, b) => a.value - b.value);
}
const itemsText = items => items.map(i => Math.abs(i.cards) + ' كرت أبو ' + i.value).join('، ');

/** Cards of each category the client still holds: taken, less handed back. */
function held(clientId) {
  const out = {}, mine = {};
  D.txns.forEach(t => { if (t.client_id === clientId) mine[t.id] = true; });
  D.txn_items.forEach(i => { if (mine[i.txn_id]) out[i.category_id] = (out[i.category_id] || 0) + i.cards; });
  return out;
}

function txnText(t) {
  const items = itemsOf(t.id);
  const cards = items.length ? (t.is_debit ? '' : 'مرتجع: ') + itemsText(items) : '';
  return [cards, t.details].filter(Boolean).join('، ') || (t.is_debit ? 'مبلغ عليه' : 'واصل');
}

/** Newest first, each with the balance right after it. */
function txnsOf(clientId) {
  let balance = 0;
  return D.txns.filter(t => t.client_id === clientId).sort((a, b) => a.at - b.at || a.id - b.id)
    .map(t => Object.assign({ balance: balance += t.is_debit ? t.amount : -t.amount }, t)).reverse();
}

function saveClient(id, name, phone, opening) {
  id = id || nextId('clients');
  const ops = [['put', 'clients', { id: id, name: name, phone: phone, active: 1 }]];
  if (opening) {
    ops.push(['put', 'txns', { id: nextId('txns'), client_id: id, is_debit: 1, amount: opening,
      details: 'رصيد سابق', at: Date.now() }]);
  }
  save(ops);
  return id;
}

/** Hidden, not deleted: cards already handed over must stay out of stock. */
function hideRow(table, id) {
  save([['put', table, Object.assign({}, byId(table, id), { active: 0 })]]);
}

/** cards: category id -> number of cards. On a credit they are cards handed back. Stock follows by itself. */
function saveTxn(t, cards) {
  const row = { id: t.id || nextId('txns'), client_id: t.client_id, is_debit: t.is_debit ? 1 : 0,
    amount: t.amount, details: t.details, at: t.at };
  save([['put', 'txns', row], ['del', 'txn_items', 'txn_id', row.id]].concat(
    Object.keys(cards || {}).filter(k => cards[k] > 0)
      .map(k => ['put', 'txn_items', { txn_id: row.id, category_id: +k, cards: t.is_debit ? cards[k] : -cards[k] }])));
  return row.id;
}
function deleteTxn(id) {
  save([['del', 'txn_items', 'txn_id', id], ['del', 'txns', 'id', id]]);
}

// ---- messages ----

/** Fills a template. When the client is ahead, "المتبقي عليكم" becomes "المتبقي لكم". */
function message(template, v) {
  let text = setting(template);
  if (v.balance < 0) text = text.split('المتبقي عليكم').join('المتبقي لكم');
  if (!v.details) text = text.split(': {التفاصيل}').join('').split('{التفاصيل}').join('');
  const values = { 'المبلغ': money(v.amount || 0), 'العملة': setting('currency'), 'الشبكة': setting('network'),
    'التفاصيل': v.details, 'الرصيد': money(Math.abs(v.balance)), 'الاسم': v.name,
    'التاريخ': isoDay(v.at || Date.now()) };
  return text.replace(/\{([^}]+)\}/g, (all, k) => k in values ? values[k] : all);
}

/** WhatsApp wants the country code and no leading zeros. */
function waNumber(phone) {
  const full = /^\s*(\+|00)/.test(phone);
  const n = phone.replace(/\D/g, '').replace(/^0+/, '');
  const country = setting('country');
  return full || (n.startsWith(country) && n.length > 9) ? n : country + n;
}

// ---- backup ----

/** These belong to one phone, so they stay out of backups. */
const DEVICE = ['cloud', 'cloud_at', 'last_backup', 'lock'];

function exportData() {
  const out = { app: 'alfareed-accounts', version: 1 };
  TABLES.forEach(t => { out[t] = D[t]; });
  out.settings = D.settings.filter(s => DEVICE.indexOf(s.key) < 0);
  return JSON.stringify(out);
}

/** Replaces everything, or throws and leaves the current data as it was. */
function importData(text) {
  const data = JSON.parse(text);
  if (!data || data.app !== 'alfareed-accounts' || !TABLES.every(t => Array.isArray(data[t]))) {
    throw new Error('not a backup');
  }
  const ops = TABLES.map(t => ['clear', t]);
  data.settings = data.settings.filter(s => DEVICE.indexOf(s.key) < 0)
    .concat(D.settings.filter(s => DEVICE.indexOf(s.key) >= 0));
  TABLES.forEach(t => data[t].forEach(row => ops.push(['put', t, row])));
  save(ops);
}
