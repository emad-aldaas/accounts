'use strict';
// Screens. Text from the user only ever enters the page as text nodes.

const APP = 'إدارة الحسابات', VERSION = '2.3', SUPPORT = '778087799', SUPPORT_WA = '967778087799';

const rights = () => h('p.muted.rights', null, 'جميع الحقوق محفوظة للمهندس عماد الدعاس', h('br'), 'ت/ ' + ltr(SUPPORT));

const ICONS = {
  home: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',
  shop: 'M4 10v11h16V10M2 9l2-6h16l2 6c0 3-4 3-5 0-1 3-4 3-5 0-1 3-4 3-5 0-1 3-5 3-5 0M9 21v-6h6v6',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  sms: 'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',
  more: 'M4 6h16M4 12h16M4 18h16',
  back: 'M5 12h14M13 6l6 6-6 6', next: 'M15 5l-7 7 7 7', prev: 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14', check: 'M5 12l5 5 9-10', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',
  cards: 'M3 8h14v11H3zM7 8V4h14v11h-4M3 12h14',
  cash: 'M2 6h20v12H2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6 12h.01M18 12h.01',
  print: 'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6z',
  bell: 'M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
  phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2',
  wa: 'M4 20l1.5-4.5A8.5 8.5 0 1 1 9 19zM9 9c0 3 3 6 6 6l1-2-2-1-1 1-2-2 1-1-1-2z',
  pdf: 'M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7',
  edit: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4', trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-5 4-7 8-7s8 2 8 7', send: 'M21 3L3 11l7 3 3 7zM21 3L10 14',
  redo: 'M20 12a8 8 0 1 1-3-6M20 3v5h-5', share: 'M12 15V3M8 7l4-4 4 4M5 12v9h14v-9',
  cloud: 'M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 10a4.5 4.5 0 0 1 0 9zM12 17v-6M9.5 13.5L12 11l2.5 2.5',
  down: 'M12 3v12M8 11l4 4 4-4M4 20h16', up: 'M12 15V3M8 7l4-4 4 4M4 20h16',
  lock: 'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3', moon: 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10',
  help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
  alert: 'M12 3l10 18H2zM12 10v5M12 18h.01', tag: 'M3 12V3h9l9 9-9 9zM7.5 7.5h.01', text: 'M5 6h14M12 6v13M9 19h6'
};
const LOGO = '<path fill="#fff" d="M40 29H68a5 5 0 0 1 5 5V72a5 5 0 0 1-5 5H40a5 5 0 0 1-5-5V34a5 5 0 0 1 5-5z"/>' +
  '<path fill="#F4A62A" d="M65 29H68a5 5 0 0 1 5 5V72a5 5 0 0 1-5 5H65z"/><g fill="none" stroke-linecap="round" stroke-width="3">' +
  '<path stroke="#14713C" d="M56 36.5v7M52.5 40h7"/><path stroke="#B4341A" d="M52.5 50.5h7"/><path stroke="#0B4F5C" d="M40.5 40h6M40.5 50.5h6"/>' +
  '<path stroke="#0B4F5C" stroke-width="2" d="M54.5 63h5.5M54.5 67h5.5"/></g><circle cx="40" cy="69" r="12.5" fill="#0A4551"/>' +
  '<circle cx="40" cy="69" r="10" fill="#F4A62A"/><path fill="none" stroke="#07323C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M35.5 69.3l3.2 3.2 6-6.4"/>';

// ---- building elements ----

/** h('button.btn', {onclick}, 'text', child, [more]) */
function h(spec, props) {
  const parts = spec.split('.'), el = document.createElement(parts[0]);
  el.className = parts.slice(1).join(' ');
  Object.keys(props || {}).forEach(k => {
    if (k.indexOf('aria') === 0) el.setAttribute('aria-' + k.slice(4).toLowerCase(), props[k]);
    else if (props[k] !== undefined) el[k] = props[k];
  });
  add(el, Array.prototype.slice.call(arguments, 2));
  return el;
}
function add(el, kids) {
  kids.forEach(k => {
    if (Array.isArray(k)) add(el, k);
    else if (k || k === 0) el.appendChild(k.nodeType ? k : document.createTextNode(k));
  });
}
function svg(inner, box, cls) {
  const t = document.createElement('div');
  t.innerHTML = '<svg class="' + cls + '" viewBox="' + box + '" aria-hidden="true">' + inner + '</svg>';
  return t.firstChild;
}
const icon = name => svg('<path d="' + ICONS[name] + '"/>', '0 0 24 24', 'i');
const logo = () => svg(LOGO, '28 22 52 64', 'logo');
const iconButton = (name, title, onclick) => h('button.ib', { onclick: onclick, ariaLabel: title }, icon(name));
const button = (text, onclick, kind, ic) => h('button.btn' + (kind ? '.' + kind : ''), { onclick: onclick }, ic && icon(ic), text);
const row = (ic, title, sub, onclick, end) => h(onclick ? 'button.row' : 'div.row', { onclick: onclick },
  typeof ic === 'string' ? icon(ic) : ic, h('div.grow', null, h('b', null, title), sub && h('span.muted', null, sub)), end);
const end = (value, sub, cls) => h('div.end', null, h('b' + (cls ? '.' + cls : ''), null, value), sub && h('span.muted', null, sub));
const card = function () { return h('div.card', null, Array.prototype.slice.call(arguments)); };
const empty = (ic, text) => h('div.empty', null, icon(ic), text);
const den = c => h('span.den.num', null, String(c.value));
const tabs = (options, now, pick) => h('div.tabs', null, Object.keys(options).map(k =>
  h('button' + (k === now ? '.on' : ''), { onclick: () => pick(k) }, options[k])));
const side = b => b > 0 ? 'عليه' : b < 0 ? 'له' : 'مسدد';
const tone = b => b > 0 ? 'owed-t' : 'paid-t';
const cash = n => money(n) + ' ' + setting('currency');

// ---- native calls that answer later ----

const calls = {};
let callId = 0;
window.Cb = (id, value) => { const f = calls[id]; delete calls[id]; if (f) f(value); };
function ask(method) {
  const args = Array.prototype.slice.call(arguments, 1);
  return new Promise(done => {
    const id = 'c' + callId++;
    calls[id] = done;
    Native[method].apply(Native, [id].concat(args));
  });
}

// ---- navigation ----

const TABS = { home: ['home', 'الرئيسية', homeScreen], clients: ['shop', 'العملاء', clientsScreen],
  stock: ['box', 'المخزون', stockScreen], messages: ['sms', 'الرسائل', messagesScreen], more: ['more', 'المزيد', moreScreen] };
let tab = 'home', stack = [];
const root = document.getElementById('app');

function draw(animate) {
  const s = stack[stack.length - 1], old = root.querySelector('main');
  const scroll = animate || !old ? s ? s.scroll || 0 : 0 : old.scrollTop;
  const parts = !categoriesExist() ? setupScreen() : s ? s.make() : TABS[tab][2]();
  root.className = animate ? 'in' : '';
  root.textContent = '';
  add(root, [parts]);
  if (!s && categoriesExist()) {
    root.appendChild(h('nav', null, Object.keys(TABS).map(k => h('button' + (k === tab ? '.on' : ''),
      { onclick: () => goTab(k) }, h('span', null, icon(TABS[k][0])), TABS[k][1]))));
  }
  const main = root.querySelector('main');
  if (main) main.scrollTop = scroll;
}
const categoriesExist = () => D.categories.length > 0;
function goTab(k) { tab = k; stack = []; draw(true); }
function open(make, form) {
  const s = stack[stack.length - 1], main = root.querySelector('main');
  if (s && main) s.scroll = main.scrollTop;
  stack.push({ make: make, form: form });
  draw(true);
}
function close() { stack.pop(); draw(true); }
/** Redraws after data changed, but never under someone who is typing. */
function refresh() {
  const s = stack[stack.length - 1];
  if (!(s && s.form)) draw();
}
let closeBox = null;
window.goBack = () => {
  if (document.querySelector('.lock')) return false;
  if (closeBox) closeBox();
  else if (stack.length) close();
  else if (tab !== 'home') goTab('home');
  else return false;
  return true;
};

const head = (title, sub, actions, kind) => h('header' + (kind ? '.' + kind : ''), null,
  stack.length > 0 && h('button.ib.back', { onclick: close, ariaLabel: 'رجوع' }, icon('back')),
  h('h1', null, title, sub && h('small', null, sub)), actions);

// ---- dialogs ----

function toast(text) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const t = h('div.toast', null, h('span', null, text));
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

/** fill(done) returns the content; done(value) closes and answers. Back answers undefined. */
function box(fill) {
  return new Promise(answer => {
    const before = closeBox;
    const done = v => { veil.remove(); closeBox = before; answer(v); };
    const veil = h('div.veil', { onclick: e => { if (e.target === veil) done(); } }, h('div.box', null, fill(done)));
    closeBox = done;
    document.body.appendChild(veil);
  });
}
const confirmBox = (title, text, ok, kind) => box(done => [h('h3', null, title), h('p', null, text),
  h('div.btns', null, button(ok, () => done(true), kind), button('إلغاء', () => done(), 'line'))]);
const info = (title, text) => box(done => [h('h3', null, title), h('p', null, text), button('حسناً', () => done())]);

/** Anything that changes accounts for good is confirmed twice. */
async function confirmTwice(title, text, finalText) {
  return await confirmBox(title, text, 'متابعة', 'owed') &&
    await confirmBox('تأكيد أخير: هل أنت متأكد؟', finalText, 'نعم، احذف', 'owed');
}

/** Runs a change and tells the person if it was not saved. */
function attempt(f) {
  try { f(); return true; } catch (e) {
    toast(/[؀-ۿ]/.test(e.message) ? e.message : 'لم يتم الحفظ، حاول مرة أخرى');
    return false;
  }
}

// ---- inputs ----

function numberInput(value, onchange, cls) {
  const el = h('input.n' + (cls ? '.' + cls : ''), { type: 'tel', value: value ? money(value) : '', autocomplete: 'off' });
  el.oninput = () => {
    const n = Math.min(parseNum(el.value), 999999999);
    el.value = el.value.trim() ? money(n) : '';
    if (onchange) onchange(n);
  };
  return el;
}
const field = (text, el) => h('label.f', null, h('span', null, text), el);
const toggle = (on, title, sub, onclick) => h('button.row', { onclick: onclick, ariaPressed: on },
  h('div.grow', null, h('b', null, title), sub && h('span.muted', null, sub)), h('span.sw' + (on ? '.on' : '')));

/** Sheets and loose cards per category. free: cards in stock by category, when it matters. */
function cardsInput(list, cards, free, onchange, word) {
  return h('div.cards', null, h('span'), h('span.h', null, 'صفحات'), h('span.h', null, 'كروت'), list.map(c => {
    const had = cards[c.id] || 0, info = h('small');
    const s = numberInput(Math.floor(had / c.per_sheet), update), l = numberInput(had % c.per_sheet, update);
    s.setAttribute('aria-label', label(c) + ' صفحات');
    l.setAttribute('aria-label', label(c) + ' كروت');
    function show() {
      const n = cards[c.id] || 0;
      info.textContent = [n ? money(n) + ' كرت' : '', free ? (word || 'المتوفر') + ' ' + money(free[c.id] || 0) : ''].filter(Boolean).join('، ');
      info.className = free && n > (free[c.id] || 0) ? 'owed-t' : '';
    }
    function update() {
      cards[c.id] = parseNum(s.value) * c.per_sheet + parseNum(l.value);
      show();
      if (onchange) onchange();
    }
    show();
    return [h('div.d', null, den(c), info), s, l];
  }));
}

function dateInput(at, onchange) {
  return h('input', { type: 'date', value: isoDay(at), max: isoDay(Date.now()), onchange: e => {
    const p = e.target.value.split('-'), d = new Date(at);
    if (p.length === 3) onchange(new Date(+p[0], p[1] - 1, +p[2], d.getHours(), d.getMinutes(), d.getSeconds()).getTime());
  } });
}

// ---- sending ----

/** The web version (iPhone) can only open the message ready to send, never send it itself. */
const WEB = !!Native.web;
const smsMode = () => WEB || setting('sms_mode') === 'manual' ? 'manual' : 'auto';
/** How clients get messages: sms, wa (WhatsApp), both, or off. */
const channel = () => setting('channel') || (setting('sms_mode') === 'off' ? 'off' : 'sms');
const hasSms = () => channel() === 'sms' || channel() === 'both';
const hasWa = () => channel() === 'wa' || channel() === 'both';
/** The ways that need the person to press send: WhatsApp always, SMS unless it goes by itself. */
const handWays = () => (hasSms() && smsMode() === 'manual' ? ['sms'] : []).concat(hasWa() ? ['wa'] : []);
const CHANNELS = { sms: 'رسالة نصية', wa: 'واتساب', both: 'رسالة نصية وواتساب' };
const installable = () => Native.iPhone && !navigator.standalone;

const STATUS = { sent: 'تم الإرسال', failed: 'فشل الإرسال', pending: 'لم يتأكد الإرسال', opened: 'فُتحت في تطبيق الرسائل', whatsapp: 'فُتحت في واتساب' };
const logMessage = (c, body, status, id) => {
  attempt(() => save([['put', 'messages', { id: id || nextId('messages'), client_id: c.id, phone: c.phone, body: body, status: status, at: Date.now() }]]));
  refresh();
};

async function sendSms(c, body, retry) {
  const id = retry ? retry.id : nextId('messages');
  const record = status => logMessage(c, body, status, id);
  if (smsMode() === 'manual') {
    const ok = Native.compose(c.phone, body);
    record(ok ? 'opened' : 'failed');
    return ok;
  }
  record('pending');
  // Without an answer it stays "pending": it may still go out.
  const r = await Promise.race([ask('sms', c.phone, body, setting('sim')), new Promise(f => setTimeout(f, 90000))]);
  if (!r) return false;
  record(r === 'sent' ? 'sent' : 'failed');
  if (r === 'denied') {
    info('الرسالة لم تُرسل', 'اسمح للتطبيق بإرسال الرسائل النصية: افتح إعدادات الهاتف، ثم التطبيقات، ثم «' + APP +
      '»، ثم الأذونات.\n\nإذا كان الإذن ممنوعاً، اضغط ⋮ في صفحة التطبيق واختر «السماح بالإعدادات المقيّدة».');
  } else toast(r === 'sent' ? 'تم إرسال الرسالة إلى ' + c.name : 'فشل الإرسال إلى ' + c.name + '. تأكد من رصيد الشريحة');
  return r === 'sent';
}
function whatsapp(phone, text) { if (!Native.whatsapp(phone, text)) toast('تعذر فتح واتساب'); }
function sendWa(c, body) {
  const ok = Native.whatsapp(waNumber(c.phone), body);
  logMessage(c, body, ok ? 'whatsapp' : 'failed');
  if (!ok) toast('تعذر فتح واتساب. تأكد أنه مثبت في الهاتف');
  return ok;
}
const sendBy = (way, c, body) => way === 'wa' ? sendWa(c, body) : sendSms(c, body);

/** Sends a client's message the way the settings say. Returns once nothing waits on the person. */
async function notifyClient(c, body) {
  if (channel() === 'off' || !c.phone) return;
  if (hasSms() && smsMode() === 'auto') sendSms(c, body);
  const ways = handWays();
  if (ways.length === 1) return sendBy(ways[0], c, body);
  if (ways.length) await sendBox(c, body, ways, null);
}

/** One button per way; each turns to "تم" once used, since sending leaves the app. */
function sendBox(c, body, ways, step) {
  return box(done => {
    const btns = ways.map(w => {
      const b = button(w === 'wa' ? 'واتساب' : 'رسالة نصية', () => {
        sendBy(w, c, body);
        b.disabled = true;
        b.lastChild.textContent = 'تم: ' + (w === 'wa' ? 'واتساب' : 'رسالة نصية');
      }, w === 'wa' ? 'paid' : '', w === 'wa' ? 'wa' : 'sms');
      return b;
    });
    return [h('h3', null, (step ? step + ': ' : 'أرسل الرسالة إلى ') + c.name), h('div.msg', null, body),
      h('div.btns', { style: 'margin-top:12px' }, btns),
      h('div.btns', null, button(step ? 'التالي' : 'تم', () => done('next'), 'line'), step && button('إيقاف', () => done(), 'line'))];
  });
}

async function remind(c) {
  const body = message('tpl_remind', c);
  const how = await box(done => [h('h3', null, 'تذكير ' + c.name), h('div.msg', null, body),
    h('div.btns', null, button('رسالة نصية', () => done('sms'), '', 'sms'), button('واتساب', () => done('wa'), 'paid', 'wa')),
    button('إلغاء', () => done(), 'line')]);
  if (how === 'sms') sendSms(c, body);
  if (how === 'wa') sendWa(c, body);
}

function pdf(o, name) { if (!Native.pdf(JSON.stringify(o), name)) toast('تعذر إنشاء ملف PDF'); }

// ---- home ----

function homeScreen() {
  const t = totals(), list = clients(), owing = list.filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
  const percent = t.given ? Math.min(100, Math.round(t.received / t.given * 100)) : 0;
  const short = categories().filter(c => available(c.id) < 0);
  const stale = D.txns.length > 0 && Date.now() - setting('last_backup') > 7 * 864e5;
  const last = D.txns.filter(x => byId('clients', x.client_id).active).sort((a, b) => b.at - a.at || b.id - a.id).slice(0, 5);
  return [
    h('header', null, logo(), h('h1', null, APP, h('small', null, 'شبكة ' + setting('network'))),
      iconButton('moon', 'المظهر الداكن أو الفاتح', switchTheme)),
    h('main', null,
      h('div.card.sheet.pad', null,
        h('div.muted', null, 'المتبقي على المحلات'),
        h('div.big.num.ruled', null, money(t.left), ' ', h('small', null, setting('currency'))),
        h('div.meter', null, percent > 0 && h('i', { style: 'width:' + percent + '%' })),
        h('div.split', null, h('span', null, 'استلمت ', h('b', null, money(t.received))), h('span', null, percent + '% من ', h('b', null, money(t.given))))),
      h('div.quick', null,
        quick('cards', 'تنزيل كروت', () => pickClient(c => open(txnScreen(c.id, true), true))),
        quick('cash', 'استلام مبلغ', () => pickClient(c => open(txnScreen(c.id, false), true))),
        quick('print', 'إضافة طباعة', () => open(printScreen(), true)),
        quick('bell', 'تذكير السداد', () => { messagesTab = 'remind'; goTab('messages'); })),
      short.length > 0 && h('button.note', { onclick: () => goTab('stock') }, icon('alert'),
        'المخزون ناقص في ' + short.map(label).join('، ') + '. سجّل الطباعة ليصح العدد.'),
      installable() && h('div.note', null, icon('up'), 'لتثبيت التطبيق: اضغط زر المشاركة في Safari، ثم «إضافة إلى الشاشة الرئيسية».'),
      stale && h('button.note', { onclick: WEB ? webBackup : chooseBackup }, icon('down'), 'احفظ نسخة احتياطية حتى لا تضيع حساباتك إذا تعطل الهاتف.'),
      owing.length > 0 && [h('h2', null, 'أعلى المبالغ المتبقية'), card(owing.slice(0, 4).map(clientRow))],
      last.length > 0 && [h('h2', null, 'آخر العمليات'), card(last.map(x => row(x.is_debit ? 'cards' : 'cash',
        byId('clients', x.client_id).name, txnText(x), () => open(clientScreen(x.client_id)),
        end(money(x.amount), ltr(isoDay(x.at).slice(5) + ' ' + clock(x.at)), x.is_debit ? 'owed-t' : 'paid-t'))))],
      !list.length && empty('shop', 'ابدأ بإضافة أول محل، ثم نزّل له الكروت.'),
      !list.length && button('إضافة محل', () => editClient(), '', 'plus'))
  ];
}
const quick = (ic, text, onclick) => h('button', { onclick: onclick }, icon(ic), text);
const clientRow = c => row('shop', c.name, c.phone ? ltr(c.phone) : 'بدون رقم', () => open(clientScreen(c.id)),
  end(money(Math.abs(c.balance)), side(c.balance), tone(c.balance)));

async function pickClient(then) {
  if (!clients().length) return editClient();
  const c = await box(done => {
    const list = h('div.list');
    const fill = q => { list.textContent = ''; add(list, clients().filter(match(q)).map(c => row('shop', c.name,
      side(c.balance) + ' ' + money(Math.abs(c.balance)), () => done(c)))); };
    fill('');
    return [h('h3', null, 'اختر المحل'), searchBox('', fill), list];
  });
  if (c) then(c);
}
const match = q => c => c.name.indexOf(q) >= 0 || c.phone.indexOf(q) >= 0;
const searchBox = (value, onchange) => h('div.search', null, icon('search'), h('input', { placeholder: 'بحث بالاسم أو الرقم',
  value: value, oninput: e => onchange(e.target.value.trim()) }));

// ---- clients ----

let query = '', order = 'balance';

function clientsScreen() {
  const all = clients(), list = h('div');
  const fill = () => {
    const found = all.filter(match(query));
    if (order === 'balance') found.sort((a, b) => b.balance - a.balance);
    list.textContent = '';
    add(list, [found.length ? card(found.map(clientRow)) : empty('search', 'لا يوجد عميل بهذا الاسم أو الرقم')]);
  };
  if (all.length) fill();
  return [
    head('العملاء والمحلات', all.length + ' عميل', [all.length > 0 && iconButton('pdf', 'كشف كل العملاء', allPdf)]),
    h('main', null,
      button('إضافة عميل جديد', () => editClient(), '', 'plus'), h('div', { style: 'height:14px' }),
      all.length ? [searchBox(query, q => { query = q; fill(); }),
        tabs({ balance: 'الأعلى مبلغاً', name: 'حسب الاسم' }, order, k => { order = k; draw(); }), list]
        : empty('shop', 'لا يوجد عملاء بعد.'))
  ];
}

function allPdf() {
  const list = clients().sort((a, b) => b.balance - a.balance), t = totals();
  pdf({ title: 'كشف حسابات العملاء', lines: ['شبكة ' + setting('network'), 'تاريخ الكشف: ' + day(Date.now())],
    heads: ['العميل', 'الهاتف', 'عليه', 'له', 'الرصيد'], widths: [165, 98, 85, 80, 95],
    rows: list.map(c => [c.name, c.phone, money(c.debit), money(c.credit), money(Math.abs(c.balance)) + ' ' + side(c.balance)]),
    tints: list.map(c => c.balance > 0 ? 'owed' : 'paid'), total: 'المتبقي على المحلات: ' + cash(t.left) }, 'clients-' + isoDay(Date.now()));
}

async function editClient(c) {
  const name = h('input', { value: c ? c.name : '' }), phone = h('input', { type: 'tel', dir: 'ltr', value: c ? c.phone : '' });
  const opening = numberInput(0);
  const pick = async () => {
    const r = await ask('contact');
    if (!r || r === 'error') return;
    const p = JSON.parse(r);
    if (!name.value.trim()) name.value = p.name || '';
    phone.value = p.phone || '';
  };
  const id = await box(done => [h('h3', null, c ? 'تعديل بيانات العميل' : 'إضافة عميل جديد'),
    field('اسم المحل أو العميل', name), field('رقم الهاتف', phone),
    !WEB && [button('اختيار من جهات الاتصال', pick, 'line', 'user'), h('div', { style: 'height:14px' })],
    !c && field('مبلغ سابق عليه (اختياري)', opening),
    h('div.btns', null, button('حفظ', () => {
      if (!name.value.trim()) return toast('اكتب اسم المحل أو العميل');
      let saved;
      if (attempt(() => { saved = saveClient(c && c.id, name.value.trim(), phone.value.replace(/[^\d+]/g, ''), parseNum(opening.value)); })) done(saved);
    }), button('إلغاء', () => done(), 'line'))]);
  if (!id) return;
  if (c) draw(); else open(clientScreen(id));
}

const clientScreen = id => () => {
  const c = client(id), list = txnsOf(id);
  const statement = () => pdf({ title: 'كشف حساب: ' + c.name,
    lines: ['شبكة ' + setting('network'), c.phone && 'الهاتف: ' + ltr(c.phone), 'تاريخ الكشف: ' + day(Date.now())].filter(Boolean),
    heads: ['التاريخ', 'المبلغ', 'التفاصيل', 'الرصيد'], widths: [105, 85, 238, 95],
    rows: list.slice().reverse().map(t => [dayTime(t.at), money(t.amount), txnText(t), money(Math.abs(t.balance)) + ' ' + side(t.balance)]),
    tints: list.slice().reverse().map(t => t.is_debit ? 'owed' : 'paid'),
    total: c.balance ? 'الرصيد ' + side(c.balance) + ': ' + cash(Math.abs(c.balance)) : 'الحساب مسدد بالكامل' }, 'statement-' + isoDay(Date.now()));
  const menu = async () => {
    const what = await box(done => [h('h3', null, c.name), h('div.list', null,
      row('edit', 'تعديل البيانات', '', () => done('edit')), row('trash', 'حذف العميل', '', () => done('del')))]);
    if (what === 'edit') editClient(c);
    if (what === 'del' && await confirmTwice('حذف ' + c.name + '؟', 'سيختفي العميل وكل عملياته من التطبيق.',
      c.balance ? 'رصيده الآن ' + side(c.balance) + ' ' + cash(Math.abs(c.balance)) + '، وسيخرج هذا المبلغ من حساباتك.' : 'حسابه مسدد. لا يمكن التراجع عن الحذف.') &&
      attempt(() => hideRow('clients', id))) close();
  };
  return [
    head(c.name, c.phone && ltr(c.phone), [
      c.phone && iconButton('phone', 'اتصال', () => Native.dial(c.phone)),
      c.phone && c.balance > 0 && iconButton('bell', 'تذكير بالسداد', () => remind(c)),
      list.length > 0 && iconButton('pdf', 'كشف حساب PDF', statement), iconButton('more', 'خيارات', menu)]),
    h('main', null,
      h('div.card.sheet.pad', null, h('div.muted', null, c.balance ? 'الرصيد ' + side(c.balance) : 'الحساب مسدد بالكامل'),
        h('div.big.num.ruled.' + tone(c.balance), null, money(Math.abs(c.balance)), ' ', h('small', null, setting('currency'))),
        h('div.split', { style: 'margin-top:10px' }, h('span', null, 'عليه ', h('b', null, money(c.debit))), h('span', null, 'له ', h('b', null, money(c.credit))))),
      list.length ? card(h('table.ledger', null,
        h('thead', null, h('tr', null, ['التاريخ', 'المبلغ', 'التفاصيل', 'الرصيد'].map((t, i) => h('th', { width: ['23%', '22%', '32%', '23%'][i] }, t)))),
        h('tbody', null, list.map(t => h('tr.' + (t.is_debit ? 'owed' : 'paid'), { onclick: () => txnMenu(c, t) },
          h('td', null, h('small', null, isoDay(t.at)), h('small', null, clock(t.at))),
          h('td', null, h('b.' + (t.is_debit ? 'owed-t' : 'paid-t'), null, money(t.amount))), h('td', null, txnText(t)),
          h('td', null, h('b', null, money(Math.abs(t.balance))), h('small', null, side(t.balance))))))))
        : empty('cards', 'لا توجد عمليات. ابدأ بتنزيل كروت للمحل.')),
    h('footer.btns', null, button('تنزيل كروت', () => open(txnScreen(id, true), true), 'owed', 'cards'),
      button('استلام مبلغ', () => open(txnScreen(id, false), true), 'paid', 'cash'),
      button('مرتجع', () => open(txnScreen(id, false, null, true), true), 'line', 'redo'))
  ];
};

async function txnMenu(c, t) {
  const what = await box(done => [h('h3', null, (t.is_debit ? 'عليه ' : 'له ') + cash(t.amount)),
    h('p.muted', null, dayTime(t.at) + '\n' + txnText(t)), h('div.list', null,
      row('edit', 'تعديل العملية', '', () => done('edit')), row('trash', 'حذف العملية', '', () => done('del')))]);
  if (what === 'edit') open(txnScreen(c.id, !!t.is_debit, t), true);
  if (what !== 'del') return;
  const after = c.balance - (t.is_debit ? t.amount : -t.amount);
  const items = itemsOf(t.id);
  if (await confirmTwice('حذف العملية؟', items.length ? (t.is_debit ? 'ستعود الكروت إلى المخزون: ' : 'ستخرج الكروت المرتجعة من المخزون مرة أخرى: ') + itemsText(items) + '.' : 'سيُحذف مبلغ ' + cash(t.amount) + ' من حساب ' + c.name + '.',
    'سيتغير حساب ' + c.name + ' من ' + money(Math.abs(c.balance)) + ' ' + side(c.balance) + ' إلى ' + money(Math.abs(after)) + ' ' + side(after) + '، ولا يمكن التراجع.') &&
    attempt(() => deleteTxn(t.id))) { draw(); toast('تم حذف العملية'); }
}

// ---- new or edited transaction ----

/** debit: cards handed over; otherwise money received, or cards handed back when back is set. */
function txnScreen(clientId, debit, old, back) {
  const c = client(clientId), cards = {}, ret = !debit && (!!back || !!(old && itemsOf(old.id).length));
  if (old) itemsOf(old.id).forEach(i => { cards[i.category_id] = Math.abs(i.cards); });
  const title = debit ? 'تنزيل كروت' : ret ? 'مرتجع كروت' : 'استلام مبلغ', tone = debit ? 'owed' : ret ? '' : 'paid';
  const list = D.categories.filter(x => x.active || cards[x.id]).sort((a, b) => a.value - b.value);
  // This transaction's own cards are free to be handed over again.
  const free = {}, holds = held(clientId);
  list.forEach(x => { free[x.id] = ret ? (holds[x.id] || 0) + (cards[x.id] || 0) : available(x.id) + (cards[x.id] || 0); });
  const computed = () => sum(list, x => x.price * (cards[x.id] || 0));
  let at = old ? old.at : Date.now(), notify = !old && !!c.phone && channel() !== 'off';
  let typed = !!old && old.amount !== computed(); // A total typed by hand is not overwritten.

  const amount = numberInput(old ? old.amount : 0, () => { typed = !!amount.value; show(); }, 'xl');
  const details = h('input', { value: old ? old.details : '', oninput: () => show() });
  const inWords = h('p', { style: 'text-align:center;margin:-6px 0 12px;color:var(--brand)' });
  const fix = h('div'), preview = h('div'), submit = button('حفظ', store, debit ? 'owed' : 'paid');

  const items = () => list.filter(x => cards[x.id] > 0).map(x => ({ value: x.value, cards: cards[x.id], id: x.id }));
  function body() {
    const n = parseNum(amount.value), list = items();
    const base = c.balance - (old ? (old.is_debit ? old.amount : -old.amount) : 0);
    return message(ret ? 'tpl_return' : !debit ? 'tpl_credit' : list.length ? 'tpl_debit' : 'tpl_other',
      { name: c.name, balance: base + (debit ? n : -n), amount: n, at: at, details: list.length ? itemsText(list) : details.value.trim() });
  }
  function useAmount(n) { typed = false; amount.value = n ? money(n) : ''; show(); }
  function show() {
    const n = parseNum(amount.value), sumNow = computed();
    inWords.textContent = n ? words(n) + ' ' + setting('currency') : '';
    fix.textContent = '';
    if (typed && sumNow && sumNow !== n) add(fix, [button('استخدم المبلغ المحسوب ' + money(sumNow), () => useAmount(sumNow), 'line')]);
    if (!debit && !ret && !old && c.balance > 0 && n !== c.balance) add(fix, [button('كامل المبلغ ' + money(c.balance), () => useAmount(c.balance), 'line')]);
    if (fix.firstChild) fix.firstChild.style.marginBottom = '14px';
    preview.textContent = '';
    add(preview, [card(toggle(notify, 'إرسال رسالة للعميل', !c.phone ? 'لا يوجد رقم هاتف لهذا العميل' : channel() === 'off' ? 'الرسائل موقفة من المزيد' : CHANNELS[channel()],
      () => { if (c.phone && channel() !== 'off') { notify = !notify; show(); } })), notify && n > 0 && h('div.msg', null, body())]);
    submit.textContent = notify ? 'حفظ وإرسال' : 'حفظ';
  }
  async function store() {
    const n = parseNum(amount.value);
    if (ret && !items().length) return toast('اكتب الكروت المرتجعة');
    if (!n) return toast('اكتب المبلغ');
    const over = items().filter(i => i.cards > free[i.id]);
    if (over.length && !await confirmBox(ret ? 'أكثر مما أخذه المحل' : 'الكمية أكبر من المخزون',
      over.map(i => 'أبو ' + i.value + (ret ? ': عنده ' : ': المتوفر ') + money(free[i.id])).join('\n') +
      (ret ? '\n\nتأكد من العدد قبل الحفظ.' : '\n\nإذا حفظت سيصبح المخزون ناقصاً حتى تسجل الطباعة.'), 'حفظ على أي حال', 'owed')) return;
    const text = body();
    if (submit.disabled) return;
    submit.disabled = true;
    if (!attempt(() => saveTxn({ id: old && old.id, client_id: c.id, is_debit: debit, amount: n, details: details.value.trim(), at: at }, debit || ret ? cards : {}))) {
      submit.disabled = false;
      return;
    }
    close();
    toast('تم الحفظ');
    if (notify) notifyClient(c, text);
  }
  show();
  const screen = [
    head(title, c.name, null, tone),
    h('main', null, field('تاريخ العملية', dateInput(at, v => { at = v; show(); })),
      (debit || ret) && cardsInput(list, cards, free, () => typed ? show() : useAmount(computed()), ret ? 'عنده' : ''),
      field(debit ? 'إجمالي المبلغ عليه' : ret ? 'المبلغ المخصوم من حسابه' : 'المبلغ الواصل', amount), inWords, fix,
      field('ملاحظات (اختياري)', details), preview),
    h('footer', null, submit)
  ];
  return () => {
    // The back arrow depends on the stack, which has this screen on it only now.
    screen[0] = head(title, c.name, null, tone);
    return screen;
  };
}

// ---- stock ----

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
let month = new Date();

function stockScreen() {
  const t = totals(), list = categories(), m = monthCards(month), mm = monthMoney(month), prints = monthPrints(month);
  const move = by => { month = new Date(month.getFullYear(), month.getMonth() + by, 1); draw(); };
  return [
    head('المخزون'),
    h('main', null,
      h('div.btns', null, button('إضافة طباعة', () => open(printScreen(), true), '', 'print'),
        button('تقارير PDF', reports, 'line', 'pdf')),
      h('h2', null, 'المبالغ'),
      h('div.card.sheet', null,
        row(null, 'إجمالي الكروت المطبوعة', '', null, end(money(t.printed))),
        row(null, 'المبلغ الذي على المحلات', '', null, end(money(t.given), '', 'owed-t')),
        row(null, 'المبلغ المستلم', '', null, end(money(t.received), '', 'paid-t')),
        t.returned > 0 && row(null, 'قيمة الكروت المرتجعة', '', null, end(money(t.returned), '', 'paid-t')),
        add2(row(null, 'المتبقي على المحلات', '', null, end(money(t.left), '', 'owed-t')), 'total')),
      h('h2', null, 'المتوفر الآن'),
      card(list.map(c => {
        const n = available(c.id);
        return row(den(c), n ? sheets(n, c.per_sheet) : 'لا يوجد', n < 0 ? 'نزل للمحلات أكثر مما سُجل في الطباعة' : n > 0 && money(n) + ' كرت', null,
          end(n > 0 ? money(n * c.price) : '', '', n < 0 ? 'owed-t' : ''));
      })),
      h('div.month', null, iconButton('prev', 'الشهر السابق', () => move(-1)), monthName(month),
        iconButton('next', 'الشهر التالي', () => move(1))),
      card(list.map(c => row(den(c), 'طُبع ' + sheets(m[c.id].printed, c.per_sheet), 'نزل للمحلات ' + sheets(m[c.id].given, c.per_sheet) + (m[c.id].returned ? '، رجع ' + sheets(m[c.id].returned, c.per_sheet) : ''))),
        row('cash', 'نزل بمبلغ ' + money(mm.given), 'استلمت ' + money(mm.received))),
      h('h2', null, 'سجل الطباعة'),
      prints.length ? card(prints.map(p => {
        const c = byId('categories', p.category_id);
        return row(den(c), sheets(p.cards, c.per_sheet), day(p.at) + '، ' + money(p.cards) + ' كرت', null,
          iconButton('trash', 'حذف الطباعة', () => deletePrint(p, c)));
      })) : h('p.muted', null, 'لا توجد طباعة مسجلة في هذا الشهر.'))
  ];
}
const monthName = m => MONTHS[m.getMonth()] + ' ' + m.getFullYear();

async function reports() {
  let m = new Date(month.getFullYear(), month.getMonth(), 1);
  const name = h('span', null, monthName(m));
  const move = by => { m = new Date(m.getFullYear(), m.getMonth() + by, 1); name.textContent = monthName(m); };
  const kind = await box(done => [h('h3', null, 'تقارير المخزون'),
    h('div.month', { style: 'margin:0 0 6px' }, iconButton('prev', 'الشهر السابق', () => move(-1)), name, iconButton('next', 'الشهر التالي', () => move(1))),
    h('div.list', null, row('pdf', 'التقرير الشامل', 'المطبوع والمباع والمتبقي والمبالغ', () => done('all')),
      row('print', 'الكروت المطبوعة في الشهر', '', () => done('printed')),
      row('cash', 'الكروت المباعة في الشهر', '', () => done('sold')),
      row('box', 'الكروت المتبقية الآن', '', () => done('stock')))]);
  if (kind) pdf(report(kind, m), 'report-' + kind + '-' + (kind === 'stock' ? isoDay(Date.now()) : isoDay(m.getTime()).slice(0, 7)));
}

/** One table per report, ending with its total row. */
function report(kind, m) {
  const moved = monthCards(m), sales = monthSales(m);
  const all = D.categories.map(c => ({ c: c, printed: moved[c.id].printed, sold: sales[c.id].cards, amount: sales[c.id].amount, left: available(c.id) }))
    .filter(x => x.c.active || x.printed || x.sold).sort((a, b) => a.c.value - b.c.value);
  const total = f => money(sum(all, f));
  const pages = (n, c) => n ? sheets(n, c.per_sheet) : '-';
  const value = x => Math.max(0, x.left) * x.c.price;
  const make = (title, lines, heads, widths, cells, totals, text) => ({ title: title,
    lines: ['شبكة ' + setting('network'), 'تاريخ التقرير: ' + day(Date.now())].concat(lines), heads: heads, widths: widths,
    rows: all.map(cells).concat([totals]), tints: all.map(() => '').concat(['sum']), total: text });
  const single = (title, heads, n, amount, text) => make(title, [], ['الفئة'].concat(heads), [110, 165, 110, 138],
    x => [label(x.c), pages(n(x), x.c), money(n(x)), money(amount(x))], ['الإجمالي', '', total(n), total(amount)], text + cash(sum(all, amount)));

  if (kind === 'printed') return single('الكروت المطبوعة في ' + monthName(m), ['الصفحات', 'عدد الكروت', 'القيمة'], x => x.printed, x => x.printed * x.c.price, 'قيمة الكروت المطبوعة: ');
  if (kind === 'sold') return single('الكروت المباعة في ' + monthName(m), ['الصفحات', 'عدد الكروت', 'المبلغ'], x => x.sold, x => x.amount, 'إجمالي المبيعات: ');
  if (kind === 'stock') return single('الكروت المتبقية في المخزون', ['الصفحات', 'عدد الكروت', 'القيمة'], x => x.left, value, 'قيمة الكروت المتبقية: ');
  return make('تقرير المخزون والمبيعات، ' + monthName(m),
    ['المستلم من المحلات في الشهر: ' + cash(monthMoney(m).received)].concat(monthMoney(m).returned ? ['قيمة المرتجع في الشهر: ' + cash(monthMoney(m).returned)] : [],
      ['المتبقي على المحلات الآن: ' + cash(totals().left), 'المباع = ما نزل للمحلات بعد خصم المرتجع']),
    ['الفئة', 'طُبع', 'بيع', 'مبلغ المبيعات', 'المتبقي الآن', 'قيمة المتبقي'], [78, 80, 80, 100, 85, 100],
    x => [label(x.c), money(x.printed), money(x.sold), money(x.amount), money(x.left), money(value(x))],
    ['الإجمالي', total(x => x.printed), total(x => x.sold), total(x => x.amount), total(x => x.left), total(value)],
    'إجمالي المبيعات: ' + cash(sum(all, x => x.amount)));
}

const add2 = (el, cls) => { el.classList.add(cls); return el; };

/** Cards already in shops cannot be deleted; only what is still in stock can. */
async function deletePrint(p, c) {
  const can = removable(p), stock = available(c.id);
  if (!can) {
    return info('لا يمكن حذف هذه الطباعة', 'كروت ' + label(c) + ' نزلت للمحلات ومسجلة في حساباتها، وحذفها يخرّب الحسابات.\n\n' +
      'إذا أرجع المحل الكروت، عدّل عملية التنزيل من حسابه أولاً.');
  }
  if (can < p.cards && !await confirmBox('لا يمكن حذفها كاملة', 'طبعت ' + sheets(p.cards, c.per_sheet) + ' ' + label(c) + '، ونزل جزء منها للمحلات.\n\nيمكن حذف المتبقي في المخزون فقط: ' +
    sheets(can, c.per_sheet) + '.', 'حذف المتبقي فقط', 'owed')) return;
  if (can === p.cards && !await confirmBox('حذف الطباعة؟', 'ستُخصم ' + money(can) + ' كرت ' + label(c) + ' من المخزون.', 'متابعة', 'owed')) return;
  if (!await confirmBox('تأكيد أخير: هل أنت متأكد؟', 'مخزون ' + label(c) + ' سينقص من ' + money(stock) + ' إلى ' + money(stock - can) +
    ' كرت، ولا يمكن التراجع.\n\nحسابات المحلات لن تتغير.', 'نعم، احذف', 'owed')) return;
  if (attempt(() => removePrint(p, can))) { draw(); toast('تم حذف ' + money(can) + ' كرت من المخزون'); }
}

function printScreen() {
  const cards = {}, list = categories(), value = h('b.num.ruled'), total = h('div.split', { style: 'font-size:17px;margin-bottom:16px' }, 'قيمة الكروت', value);
  let at = Date.now();
  const show = () => { value.textContent = cash(sum(list, c => c.price * (cards[c.id] || 0))); };
  const main = h('main', null, field('تاريخ الطباعة', dateInput(at, v => { at = v; })), cardsInput(list, cards, null, show), total);
  show();
  return () => [head('إضافة كروت مطبوعة'), main, h('footer', null, button('إضافة إلى المخزون', () => {
    if (!Object.keys(cards).some(k => cards[k] > 0)) return toast('اكتب عدد الصفحات أو الكروت');
    if (attempt(() => addPrints(cards, at))) { close(); toast('تمت الإضافة إلى المخزون'); }
  }))];
}

// ---- messages ----

let messagesTab = 'remind', skipped = {}, sending = 0;

function messagesScreen() {
  const tabBar = tabs({ remind: 'تذكير السداد', log: 'سجل الرسائل' }, messagesTab, k => { messagesTab = k; draw(); });
  if (messagesTab === 'log') {
    const log = D.messages.slice().sort((a, b) => b.at - a.at || b.id - a.id).slice(0, 200);
    return [head('الرسائل'), h('main', null, tabBar, log.length ? card(log.map(m => {
      const bad = m.status === 'failed' || m.status === 'pending', c = byId('clients', m.client_id);
      return h('div.row', null, h('div.grow', null, h('b', null, c.name), m.body,
        h('span.muted.' + (bad ? 'owed-t' : 'paid-t'), null, STATUS[m.status] + '، ' + dayTime(m.at))),
        bad && iconButton('redo', 'إعادة الإرسال', () => sendSms({ id: c.id, name: c.name, phone: m.phone }, m.body, m)));
    })) : empty('sms', 'ستظهر هنا الرسائل المرسلة إلى العملاء.'))];
  }
  const owing = clients().filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
  const manual = channel() === 'off', chosen = owing.filter(c => c.phone && !skipped[c.id]);
  return [head('الرسائل'), h('main', null, tabBar, owing.length ? card(owing.map(c => {
    const on = chosen.indexOf(c) >= 0;
    const el = row(manual ? 'shop' : h('span.tick' + (on ? '.on' : ''), null, icon('check')), c.name, c.phone ? ltr(c.phone) : 'لا يوجد رقم هاتف', () => {
      if (!c.phone || sending) return;
      if (manual) return remind(c);
      skipped[c.id] = on;
      draw();
    }, end(money(c.balance), '', 'owed-t'));
    return el;
  })) : empty('check', 'لا توجد مبالغ متبقية على أي عميل.')),
  owing.length > 0 && !manual && h('footer', null, h('button.btn', { disabled: !chosen.length || sending > 0, onclick: () => remindAll(chosen) },
    icon('send'), sending ? 'جارٍ الإرسال ' + sending : 'إرسال التذكير (' + chosen.length + ')'))];
}

async function remindAll(list) {
  if (!await confirmBox('إرسال التذكير إلى ' + list.length + ' من العملاء؟', 'عن طريق: ' + CHANNELS[channel()] + '\n\nمثال على الرسالة:\n\n' + message('tpl_remind', list[0]), 'إرسال')) return;
  if (hasSms() && smsMode() === 'auto') {
    let ok = 0;
    for (let i = 0; i < list.length; i++) {
      sending = i + 1;
      refresh();
      if (await sendSms(list[i], message('tpl_remind', list[i]))) ok++;
    }
    sending = 0;
    refresh();
    toast('أُرسلت الرسائل النصية إلى ' + ok + ' من ' + list.length);
  }
  // WhatsApp, and SMS on iPhone, need a press each: one client at a time.
  const ways = handWays();
  for (let i = 0; ways.length && i < list.length; i++) {
    if (!await sendBox(list[i], message('tpl_remind', list[i]), ways, (i + 1) + ' من ' + list.length)) break;
  }
}

// ---- more ----

function applyTheme() {
  const dark = setting('theme') === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  Native.ready(dark ? '#15272D' : '#FFFFFF', dark);
}
function switchTheme() {
  if (attempt(() => setSettings({ theme: setting('theme') === 'dark' ? 'light' : 'dark' }))) { applyTheme(); draw(); }
}

const backupName = () => 'accounts-' + isoDay(Date.now()) + '.json';
function backedUp() {
  if (attempt(() => setSettings({ last_backup: Date.now() }))) { refresh(); toast('تم حفظ النسخة الاحتياطية'); }
}

async function phoneBackup() {
  const r = await ask('save', backupName(), exportData());
  if (r === 'ok') backedUp();
  if (r === 'error') toast('تعذر حفظ النسخة الاحتياطية');
}
async function phoneRestore() { restore(await ask('open')); }

const noDrive = () => info('تطبيق Google Drive غير موجود', 'ثبّت أو فعّل تطبيق Google Drive من متجر Play، ثم حاول مرة أخرى.');

async function googleBackup() {
  const account = await ask('account');
  if (!account) return;
  const r = await ask('driveSave', account, backupName(), exportData());
  if (r === 'missing') return noDrive();
  if (r && await box(done => [h('h3', null, 'هل ضغطت «حفظ» في Drive؟'), h('p', null, 'الحساب: ' + ltr(account)),
    h('div.btns', null, button('نعم، حُفظت', () => done(true), 'paid'), button('لا', () => done(), 'line'))])) backedUp();
}
async function googleRestore() {
  const account = await ask('account');
  if (!account) return;
  const text = await ask('driveOpen', account);
  if (text === 'missing') return noDrive();
  restore(text);
}

/** On iPhone the share sheet offers iCloud, Google Drive and WhatsApp in one place. */
async function webBackup() {
  const r = await ask('shareFile', backupName(), exportData());
  if (r === 'ok') backedUp();
  if (r === 'error') toast('تعذر حفظ النسخة الاحتياطية');
}

async function chooseBackup() {
  const f = await box(done => [h('h3', null, 'أين تحفظ النسخة؟'), h('div.list', null,
    row('cloud', 'في حساب جوجل', 'تبقى حتى لو ضاع الهاتف', () => done(googleBackup)), row('down', 'في الهاتف', '', () => done(phoneBackup)))]);
  if (f) f();
}

async function restore(text) {
  if (!text) return;
  if (!await confirmBox('استرجاع النسخة؟', 'ستُستبدل كل البيانات الحالية في التطبيق ببيانات النسخة.', 'استرجاع', 'owed')) return;
  try { importData(text); } catch (e) {
    return info('لم يتم الاسترجاع', 'الملف ليس نسخة احتياطية صالحة. بياناتك الحالية لم تتغير.');
  }
  applyTheme();
  goTab('home');
  toast('تم استرجاع البيانات');
}
async function toggleLock() {
  const r = await ask('lock');
  if (r === 'none') return info('لا يوجد قفل في الهاتف', 'فعّل البصمة أو النقش أو الرمز من إعدادات الهاتف أولاً، ثم عد إلى هنا.');
  if (r === 'ok' && attempt(() => setSettings({ lock: setting('lock') ? '' : '1' }))) draw();
}
function shareApp() { if (!Native.shareApp()) toast('تعذرت المشاركة'); }

async function editText(key, title) {
  const long = key.indexOf('tpl_') === 0;
  const el = h(long ? 'textarea' : 'input', { value: setting(key), rows: 7 });
  const v = await box(done => [h('h3', null, title), el,
    long && h('p.muted', null, 'الكلمات بين القوسين { } يكتبها التطبيق تلقائياً.'),
    h('div.btns', null, button('حفظ', () => done(el.value.trim())), button('النص الأصلي', () => { el.value = DEFAULTS[key]; }, 'line'))]);
  if (v && attempt(() => setSettings({ [key]: v }))) draw();
}

async function editCategory(c) {
  const value = numberInput(c && c.value), price = numberInput(c && c.price), per = numberInput(c && c.per_sheet);
  const r = await box(done => [h('h3', null, c ? 'تعديل فئة ' + label(c) : 'إضافة فئة'),
    field('الفئة (مثل 100)', value), field('سعر الكرت على المحل', price), field('عدد الكروت في الصفحة', per),
    h('div.btns', null, button('حفظ', () => {
      const a = [value, price, per].map(e => parseNum(e.value));
      if (a.indexOf(0) >= 0) return toast('أكمل كل الخانات');
      if (attempt(() => saveCategory(c && c.id, a[0], a[1], a[2]))) done('saved');
    }), c && categories().length > 1 && button('حذف', () => done('del'), 'line'))]);
  if (r === 'del' && !(await confirmTwice('حذف فئة ' + label(c) + '؟', 'لن تظهر في المخزون أو عند تنزيل الكروت.', 'العمليات السابقة وحسابات المحلات تبقى كما هي.') &&
    attempt(() => hideRow('categories', c.id)))) return;
  if (r) draw();
}

function moreScreen() {
  const choose = (key, options) => h('div', { style: 'padding:0 12px' }, tabs(options, setting(key), k => { if (attempt(() => setSettings({ [key]: k }))) draw(); }));
  const text = (key, title, ic) => row(ic, title, setting(key), () => editText(key, title));
  const last = +setting('last_backup');
  return [
    head('المزيد'),
    h('main', null,
      card(row('help', 'الدعم وحقوق التطبيق', 'واجهت مشكلة؟ تواصل معنا', () => open(aboutScreen)),
        row('share', 'مشاركة التطبيق', WEB ? 'أرسل رابط التطبيق' : 'أرسله عبر واتساب أو البلوتوث', shareApp)),
      WEB ? [h('h2', null, 'النسخ الاحتياطي'),
        card(row('cloud', 'حفظ نسخة احتياطية', 'في iCloud أو Google Drive أو واتساب', webBackup),
          row('redo', 'استرجاع نسخة احتياطية', 'من الملفات أو iCloud أو Google Drive', phoneRestore))] : [
      h('h2', null, 'النسخ إلى حساب جوجل'),
      card(row('cloud', 'حفظ نسخة في حساب جوجل', 'تبقى حتى لو ضاع الهاتف', googleBackup),
        row('redo', 'استرجاع نسخة من حساب جوجل', '', googleRestore)),
      h('h2', null, 'النسخ في الهاتف'),
      card(row('down', 'حفظ نسخة في الهاتف', '', phoneBackup), row('up', 'استرجاع نسخة من الهاتف', '', phoneRestore))],
      h('p.muted', { style: 'margin-top:8px' }, last ? 'آخر نسخة محفوظة: ' + day(last) : 'لم تُحفظ أي نسخة بعد.'),
      !WEB && [h('h2', null, 'الحماية'), card(toggle(!!setting('lock'), 'قفل التطبيق', 'يفتح ببصمة الهاتف أو رمزه', toggleLock))],
      h('h2', null, 'فئات الكروت'),
      card(categories().map(c => row(den(c), 'السعر ' + money(c.price), 'الصفحة ' + c.per_sheet + ' كرت', () => editCategory(c), icon('edit'))),
        row('plus', 'إضافة فئة', '', () => editCategory())),
      h('h2', null, 'الشبكة والمظهر'),
      card(text('network', 'اسم الشبكة', 'tag'), text('currency', 'العملة', 'cash'), text('country', 'مفتاح الدولة لواتساب', 'phone'),
        toggle(setting('theme') === 'dark', 'المظهر الداكن', '', switchTheme)),
      h('h2', null, 'رسائل العملاء'),
      card(h('div.row', null, h('b', null, 'طريقة الإرسال')),
        h('div', { style: 'padding:0 12px' }, tabs({ sms: 'نصية', wa: 'واتساب', both: 'الاثنين', off: 'إيقاف' }, channel(),
          k => { if (attempt(() => setSettings({ channel: k }))) draw(); })),
        h('div.row', null, h('span.muted', null, channel() === 'off' ? 'لن تُرسل رسائل للعملاء.' :
          (hasSms() ? (WEB ? 'الرسالة النصية تفتح جاهزة وتضغط «إرسال». ' : smsMode() === 'auto' ? 'الرسالة النصية تُرسل تلقائياً. ' : 'الرسالة النصية تفتح جاهزة وتضغط «إرسال». ') : '') +
          (hasWa() ? 'واتساب يفتح محادثة المحل والرسالة جاهزة، وتضغط «إرسال».' : ''))),
        hasSms() && !WEB && [h('div.row', null, h('b', null, 'الرسالة النصية')),
          choose('sms_mode', { auto: 'تلقائي', manual: 'يدوي' }), choose('sim', { 0: 'الشريحة الافتراضية', 1: 'شريحة 1', 2: 'شريحة 2' })],
        text('tpl_debit', 'رسالة تنزيل الكروت', 'text'), text('tpl_credit', 'رسالة استلام المبلغ', 'text'),
        text('tpl_remind', 'رسالة تذكير السداد', 'text'), text('tpl_other', 'رسالة مبلغ بدون كروت', 'text'), text('tpl_return', 'رسالة المرتجع', 'text')),
      rights())
  ];
}

function aboutScreen() {
  const problem = 'السلام عليكم، واجهت مشكلة في تطبيق ' + APP + ' (' + VERSION + '، ' + Native.device() + '):\n';
  return [
    head('الدعم وحقوق التطبيق'),
    h('main', null,
      h('div.card.sheet.hero', null, h('div', { style: 'background:var(--head);margin:-10px 0 14px;padding:22px' }, logo()),
        h('h2', null, APP), h('p.muted', null, 'الإصدار ' + VERSION), h('p', null, 'المخزون والعملاء والديون في دفتر واحد')),
      h('h2', null, 'واجهت مشكلة أو عندك اقتراح؟'),
      card(row('wa', 'مراسلة الدعم على واتساب', ltr(SUPPORT), () => whatsapp(SUPPORT_WA, problem)),
        row('phone', 'اتصال بالدعم', ltr(SUPPORT), () => Native.dial(SUPPORT)),
        row('sms', 'رسالة نصية للدعم', ltr(SUPPORT), () => Native.compose(SUPPORT, problem))),
      rights())
  ];
}

// ---- first run and lock ----

function setupScreen() {
  const name = h('input', { value: DEFAULTS.network }), per = numberInput(0), prices = [100, 200, 300, 500, 1000].map(v => [v, numberInput(v)]);
  return [
    h('header', null, h('h1', null, 'أهلاً بك')),
    h('main', null, h('div.card.hero', { style: 'background:var(--head);color:#fff;margin-bottom:20px' }, logo(), h('h2', null, APP)),
      field('اسم الشبكة', name), field('كم كرت في الصفحة الواحدة؟', per),
      h('h2', null, 'سعر الكرت الواحد على المحل'), prices.map(p => field('كرت أبو ' + p[0], p[1])),
      h('p.muted', null, 'اترك السعر فارغاً للفئة التي لا تبيعها. يمكنك التعديل لاحقاً.'), h('div', { style: 'height:16px' }),
      button('ابدأ', () => {
        const n = parseNum(per.value), used = prices.filter(p => parseNum(p[1].value));
        if (!n) return toast('اكتب عدد الكروت في الصفحة');
        if (!used.length) return toast('اكتب سعر فئة واحدة على الأقل');
        if (attempt(() => save([['put', 'settings', { key: 'network', value: name.value.trim() || DEFAULTS.network }]].concat(used.map((p, i) =>
          ['put', 'categories', { id: i + 1, value: p[0], price: parseNum(p[1].value), per_sheet: n, active: 1 }]))))) goTab('home');
      }), h('div', { style: 'height:10px' }), WEB ? button('استرجاع نسخة احتياطية', phoneRestore, 'line', 'up')
        : [button('استرجاع نسخة من حساب جوجل', googleRestore, 'line', 'cloud'),
          h('div', { style: 'height:10px' }), button('استرجاع نسخة من الهاتف', phoneRestore, 'line', 'up')], rights())
  ];
}

function showLock() {
  if (!setting('lock') || document.querySelector('.lock')) return;
  const unlock = async () => {
    const r = await ask('lock');
    // "none": the phone's own lock was removed, so there is nothing left to check.
    if (r === 'ok' || r === 'none') screen.remove();
  };
  const screen = h('div.lock', null, logo(), h('h2', null, APP), button('فتح القفل', unlock, '', 'lock'));
  document.body.appendChild(screen);
  unlock();
}
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (hiddenAt && Date.now() - hiddenAt > 60000) showLock();
});

D = JSON.parse(Native.load());
applyTheme();
draw(true);
showLock();
window.started = true;
