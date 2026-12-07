'use strict';
// Stands in for the Android side (MainActivity.java) when the app runs as a web
// page on iPhone. Data lives in IndexedDB; the app's scripts start once it is read.
(function () {
  const TABLES = ['settings', 'categories', 'clients', 'txns', 'txn_items', 'prints', 'messages'];
  const iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let data = {}, db = null, failed = false;
  TABLES.forEach(t => { data[t] = []; });

  // Same rules as Store.apply on Android.
  function change(ops) {
    ops.forEach(op => {
      const key = op[1] === 'settings' ? 'key' : 'id';
      if (op[0] === 'clear') data[op[1]] = [];
      else if (op[0] === 'del') data[op[1]] = data[op[1]].filter(r => String(r[op[2]]) !== String(op[3]));
      else {
        const rows = data[op[1]], i = op[1] === 'txn_items' ? -1 : rows.findIndex(r => r[key] === op[2][key]);
        if (i < 0) rows.push(op[2]); else rows[i] = op[2];
      }
    });
  }

  function persist() {
    const tx = db.transaction('app', 'readwrite');
    tx.objectStore('app').put(JSON.stringify(data), 'data');
    tx.onerror = tx.onabort = () => {
      if (!failed) alert('تعذر حفظ البيانات في الهاتف. احفظ نسخة احتياطية الآن، ثم أفرغ مساحة في الهاتف.');
      failed = true;
    };
  }

  const answer = (id, value) => setTimeout(() => window.Cb(id, value), 0);
  const go = url => { location.href = url; return true; };

  function share(file, done) {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: file.name }).then(() => done('ok'), e => done(e && e.name === 'AbortError' ? null : 'error'));
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    done('ok');
  }

  /** The report as a page, printed; the print screen saves or shares it as PDF. */
  function print(o) {
    const sheet = document.createElement('div'), add = (parent, tag, text) => {
      const el = document.createElement(tag);
      if (text !== undefined) el.textContent = text;
      parent.appendChild(el);
      return el;
    };
    sheet.className = 'report';
    add(sheet, 'h1', o.title);
    o.lines.forEach(l => add(sheet, 'p', l));
    const table = add(sheet, 'table'), head = add(add(table, 'thead'), 'tr'), body = add(table, 'tbody');
    o.heads.forEach(x => add(head, 'th', x));
    o.rows.forEach((r, i) => {
      const tr = add(body, 'tr');
      tr.className = o.tints[i] || '';
      r.forEach(c => add(tr, 'td', c));
    });
    add(sheet, 'h2', o.total);
    add(sheet, 'small', 'تطبيق إدارة الحسابات');
    document.body.appendChild(sheet);
    document.body.classList.add('printing');
    setTimeout(() => {
      window.print();
      setTimeout(() => { sheet.remove(); document.body.classList.remove('printing'); }, 500);
    }, 50);
  }

  window.Native = {
    web: true,
    iPhone: iPhone,
    load: () => JSON.stringify(data),
    apply(json) {
      try {
        change(JSON.parse(json));
        persist();
        return '';
      } catch (e) {
        return String(e) + ' ';
      }
    },
    device: () => (iPhone ? 'iPhone' : 'متصفح') + ', ' + navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, '$1'),
    ready(color) { document.querySelector('meta[name=theme-color]').content = color === '#FFFFFF' ? '#0B4F5C' : color; },
    // iPhone joins the body with "&", Android with "?".
    compose: (phone, body) => go('sms:' + phone + (iPhone ? '&' : '?') + 'body=' + encodeURIComponent(body)),
    dial: phone => go('tel:' + phone),
    whatsapp(phone, text) { window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank'); return true; },
    pdf(json) { print(JSON.parse(json)); return true; },
    shareApp() {
      const url = location.href.replace(/[?#].*$/, '').replace(/index\.html$/, '');
      if (navigator.share) navigator.share({ title: 'إدارة الحسابات', url: url }).catch(() => {});
      else prompt('رابط التطبيق:', url);
      return true;
    },
    /** Saves a backup through the share sheet: iCloud, Google Drive, WhatsApp and the like. */
    shareFile(id, name, text) { share(new File([text], name, { type: 'application/json' }), v => answer(id, v)); },
    open(id) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json,application/json,text/plain';
      input.onchange = () => {
        const f = input.files[0];
        if (!f) return answer(id, null);
        const r = new FileReader();
        r.onload = () => answer(id, String(r.result));
        r.onerror = () => answer(id, 'error');
        r.readAsText(f);
      };
      input.click();
    }
  };

  function start() {
    ['core.js', 'app.js'].reduce((p, src) => p.then(() => new Promise((done, fail) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = done;
      s.onerror = fail;
      document.body.appendChild(s);
    })), Promise.resolve()).then(() => {
      if (!window.started) throw new Error('not started');
    }).catch(() => {
      document.getElementById('app').innerHTML = '<p style="padding:40px 24px;font-size:18px;line-height:1.8">حدّث نظام الهاتف إلى آخر إصدار، ثم افتح التطبيق من جديد.</p>';
    });
  }

  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
  const req = indexedDB.open('accounts', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('app');
  req.onsuccess = () => {
    db = req.result;
    const get = db.transaction('app').objectStore('app').get('data');
    get.onsuccess = () => {
      if (get.result) {
        const saved = JSON.parse(get.result);
        TABLES.forEach(t => { data[t] = saved[t] || []; });
      }
      start();
    };
    get.onerror = start;
  };
  req.onerror = () => {
    document.getElementById('app').innerHTML = '<p style="padding:40px 24px;font-size:18px;line-height:1.8">لا يمكن حفظ البيانات في هذا المتصفح. افتح الرابط من Safari وليس من داخل واتساب، ولا تستخدم التصفح الخاص.</p>';
  };
})();
