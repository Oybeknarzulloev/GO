/* Umumiy funksiyalar: mavzu, qidiruv, rasmlar, formulalar, foydalanuvçi (ID), progress. */
(function () {
  'use strict';
  const CFG = window.GFO_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ROOT = document.documentElement.dataset.root || '';

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = $('#themeBtn');
    if (b) b.setAttribute('aria-label', t === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim');
    window.dispatchEvent(new CustomEvent('gfo-theme', { detail: t }));
  }
  const saved = store.get('gfo-theme', null);
  applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  document.addEventListener('click', e => {
    if (e.target.closest('#themeBtn')) {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      store.set('gfo-theme', t); applyTheme(t);
    }
  });

  /* ---------- sidebar (mobile) + scrollspy ---------- */
  document.addEventListener('click', e => {
    const sb = $('.sidebar');
    if (!sb) return;
    if (e.target.closest('#menuBtn')) { sb.classList.toggle('open'); return; }
    if (sb.classList.contains('open') && !e.target.closest('.sidebar')) sb.classList.remove('open');
    if (e.target.closest('.sidebar a')) sb.classList.remove('open');
  });
  function scrollspy() {
    const links = $$('.sidebar a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map(links.map(a => [decodeURIComponent(a.getAttribute('href').slice(1)), a]));
    const heads = $$('.prose h2[id], .prose h3[id], #sim, #tasks').filter(h => map.has(h.id));
    let current = null;
    const io = new IntersectionObserver(ents => {
      ents.forEach(en => { if (en.isIntersecting) current = en.target.id; });
      if (current) { links.forEach(a => a.classList.remove('on')); const a = map.get(current); if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest' }); } }
    }, { rootMargin: '-60px 0px -70% 0px' });
    heads.forEach(h => io.observe(h));
  }

  /* ---------- KaTeX ---------- */
  function renderMath() {
    if (!window.katex) return;
    $$('.eq .tex').forEach(el => {
      if (el.dataset.done) return;
      try { window.katex.render(el.textContent, el, { displayMode: true, throwOnError: false, strict: 'ignore' }); el.dataset.done = 1; } catch (e) { /* keep source */ }
    });
  }

  /* ---------- lightbox ---------- */
  function lightbox() {
    let lb = $('.lightbox');
    if (!lb) { lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img alt="">'; document.body.appendChild(lb); }
    document.addEventListener('click', e => {
      const im = e.target.closest('figure.fig img, .chqr img, .qr-zoom');
      if (im) { e.preventDefault(); const img = lb.querySelector('img'); img.src = im.dataset.full || im.src; img.alt = im.alt || ''; lb.classList.add('open'); return; }
      if (e.target.closest('.lightbox')) lb.classList.remove('open');
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { lb.classList.remove('open'); $$('.modal.open').forEach(m => m.classList.remove('open')); } });
  }

  /* ---------- modal helper ---------- */
  function modal(id, title, html, wide) {
    let m = document.getElementById(id);
    if (!m) {
      m = document.createElement('div'); m.className = 'modal'; m.id = id;
      m.innerHTML = `<div class="dialog${wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="${id}-t"><header><h2 id="${id}-t"></h2><button class="iconbtn" data-close aria-label="Yopiş">✕</button></header><div class="db"></div></div>`;
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.classList.remove('open'); });
    }
    m.querySelector('h2').textContent = title;
    if (html != null) m.querySelector('.db').innerHTML = html;
    m.classList.add('open');
    return m;
  }

  /* ---------- search ---------- */
  let SIDX = null;
  const norm = s => s.toLowerCase().replace(/[’'‘ʻ`]/g, '').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/sh/g, 's').replace(/ch/g, 'c');
  async function openSearch() {
    const m = modal('searchModal', 'Kitobdan qidiriş', '<input class="search-in" type="search" placeholder="Masalan: parallaks töğiği, Bragg şarti, DMD" aria-label="Qidiruv sözi"><ul class="sres"></ul>', true);
    m.querySelector('.db').style.padding = '0';
    const inp = m.querySelector('input'); const ul = m.querySelector('.sres');
    inp.focus();
    if (!SIDX) {
      ul.innerHTML = '<li class="hint" style="padding:14px">Qidiruv indeksi yuklanmoqda…</li>';
      try { const r = await fetch(ROOT + 'assets/search.json'); SIDX = (await r.json()).map(x => ({ slug: x[0], id: x[1], title: x[2], text: x[3], n: norm(x[2] + ' ' + x[3]) })); } catch (e) { ul.innerHTML = '<li class="msg err">Indeksni yuklab bölmadi. Internet aloqasini tekşiring.</li>'; return; }
      ul.innerHTML = '';
    }
    let timer;
    inp.oninput = () => { clearTimeout(timer); timer = setTimeout(() => run(inp.value), 120); };
    function run(q) {
      q = q.trim(); if (q.length < 2) { ul.innerHTML = ''; return; }
      const terms = norm(q).split(/\s+/).filter(Boolean);
      const res = [];
      for (const s of SIDX) {
        let score = 0, ok = true;
        for (const t of terms) { const i = s.n.indexOf(t); if (i < 0) { ok = false; break; } score += norm(s.title).includes(t) ? 5 : 1; }
        if (ok) res.push([score, s]);
        if (res.length > 400) break;
      }
      res.sort((a, b) => b[0] - a[0]);
      ul.innerHTML = res.slice(0, 30).map(([, s]) => {
        const nt = norm(s.text); const i = Math.max(0, nt.indexOf(terms[0]) - 60);
        let snip = s.text.slice(i, i + 190);
        return `<li><a href="${ROOT}${s.slug}.html${s.id ? '#' + s.id : ''}"><div class="st">${esc(s.title)}</div><div class="sp">${i > 0 ? '…' : ''}${esc(snip)}…</div></a></li>`;
      }).join('') || '<li class="hint" style="padding:14px">Heç narsa topilmadi. Boşqa söz bilan urinib köring.</li>';
    }
  }
  document.addEventListener('click', e => { if (e.target.closest('#searchBtn')) openSearch(); });
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); openSearch(); }
  });

  /* ---------- user / ID ---------- */
  const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  function checkChar(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1009; return ALPH[h % ALPH.length]; }
  function makeId() {
    const a = new Uint32Array(4); (crypto || window.msCrypto).getRandomValues(a);
    const core = Array.from(a, x => ALPH[x % ALPH.length]).join('');
    return `GFO-${core}-${checkChar(core)}`;
  }
  function validId(id) { const m = /^GFO-([2-9A-HJ-NP-Z]{4})-([2-9A-HJ-NP-Z])$/.exec(id); return !!m && checkChar(m[1]) === m[2]; }
  function normId(s) { return String(s || '').toUpperCase().replace(/\s+/g, '').replace(/^GFO(?!-)/, 'GFO-').replace(/^(GFO-[A-Z0-9]{4})(?!-)([A-Z0-9])$/, '$1-$2'); }

  async function api(action, data) {
    if (!CFG.backendUrl) throw new Error('no-backend');
    const r = await fetch(CFG.backendUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action }, data || {})) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Server xatosi');
    return j;
  }
  const user = {
    get() { return store.get('gfo-user', null); },
    set(u) { store.set('gfo-user', u); paintUser(); window.dispatchEvent(new CustomEvent('gfo-user', { detail: u })); },
    clear() { localStorage.removeItem('gfo-user'); paintUser(); window.dispatchEvent(new CustomEvent('gfo-user', { detail: null })); }
  };
  function localDb() { return store.get('gfo-local-users', {}); }

  function paintUser() {
    const u = user.get(); const chip = $('#userChip'); if (!chip) return;
    chip.classList.toggle('on', !!u);
    chip.innerHTML = `<span class="dot"></span><span>${u ? esc(u.id) : 'Kiriş'}</span>`;
    chip.setAttribute('aria-label', u ? `Foydalanuvçi: ${u.name}` : 'Tizimga kiriş yoki röyxatdan ötiş');
  }

  function openAuth(tab) {
    const u = user.get();
    if (u) {
      const m = modal('authModal', 'Mening hisobim', `
        <p class="hint" style="margin-top:0">Siz tizimdasiz:</p>
        <div class="idbox"><div><code>${esc(u.id)}</code><div class="hint" style="margin-top:6px">${esc(u.name)}, ${esc(u.group)}</div></div><button class="btn ghost" data-copy="${esc(u.id)}">Nusxa oliş</button></div>
        <p class="hint">${CFG.backendUrl ? 'Natijalaringiz öqituvçining jadvaliga yuboriladi.' : 'Öqituvçi jadvali hali ulanmagan: natijalar faqat şu qurilmada saqlanadi.'}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><a class="btn" href="${ROOT}natijalar.html">Natijalarim</a><button class="btn ghost" id="logoutBtn">Tizimdan çiqiş</button></div>`);
      m.querySelector('#logoutBtn').onclick = () => { user.clear(); m.classList.remove('open'); };
      return;
    }
    const codeField = CFG.classCode ? `<div class="field"><label for="rc">Guruh kodi (öqituvçidan)</label><input id="rc" autocomplete="off" required></div>` : '';
    const m = modal('authModal', 'Topşiriqlarni bajariş uçun kiring', `
      <div class="tabs" role="tablist"><button role="tab" data-t="reg">Röyxatdan ötiş</button><button role="tab" data-t="log">ID bilan kiriş</button></div>
      <form id="regForm" data-pane="reg">
        <div class="msg-slot"></div>
        <div class="field"><label for="rn">Familiya va ism</label><input id="rn" autocomplete="name" required minlength="4" placeholder="Masalan: Karimov Aziz"></div>
        <div class="field"><label for="rg">Guruh</label><input id="rg" required placeholder="Masalan: 724-25 MT"></div>
        ${codeField}
        <button class="btn" type="submit" style="width:100%">Röyxatdan ötiş va ID oliş</button>
        <p class="hint" style="margin-bottom:0">ID şu zahoti beriladi. Uni yozib qöying: boşqa qurilmadan şu ID bilan kirasiz.</p>
      </form>
      <form id="logForm" data-pane="log" hidden>
        <div class="msg-slot"></div>
        <div class="field"><label for="li">ID raqamingiz</label><input id="li" required placeholder="GFO-XXXX-X" autocomplete="off" style="text-transform:uppercase;letter-spacing:.04em"></div>
        <button class="btn" type="submit" style="width:100%">Kiriş</button>
        <p class="hint" style="margin-bottom:0">ID'ni öqituvçi bergan bölsa ham şu yerga kiriting.</p>
      </form>`);
    const tabs = $$('.tabs button', m);
    const show = t => { tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); $$('[data-pane]', m).forEach(p => p.hidden = p.dataset.pane !== t); };
    tabs.forEach(b => b.onclick = () => show(b.dataset.t)); show(tab || 'reg');
    const say = (form, cls, text) => { form.querySelector('.msg-slot').innerHTML = `<div class="msg ${cls}">${text}</div>`; };
    $('#regForm', m).onsubmit = async e => {
      e.preventDefault(); const f = e.target; const btn = f.querySelector('button[type=submit]');
      const name = $('#rn', m).value.trim().replace(/\s+/g, ' '); const group = $('#rg', m).value.trim().toUpperCase();
      if (CFG.classCode && $('#rc', m).value.trim() !== CFG.classCode) { say(f, 'err', 'Guruh kodi notöğri. Kodni öqituvçidan aniqlang.'); return; }
      btn.disabled = true; btn.textContent = 'ID berilmoqda…';
      try {
        let u;
        if (CFG.backendUrl) { const j = await api('register', { name, group }); u = { id: j.id, name: j.name, group: j.group, mode: 'server' }; }
        else { u = { id: makeId(), name, group, mode: 'local', created: Date.now() }; const db = localDb(); db[u.id] = u; store.set('gfo-local-users', db); }
        user.set(u); showNewId(u);
      } catch (err) { say(f, 'err', err.message === 'no-backend' ? 'Server sozlanmagan.' : 'Röyxatdan ötib bölmadi: ' + esc(err.message) + '. Internetni tekşirib, qayta urinib köring.'); btn.disabled = false; btn.textContent = 'Röyxatdan ötiş va ID oliş'; }
    };
    $('#logForm', m).onsubmit = async e => {
      e.preventDefault(); const f = e.target; const id = normId($('#li', m).value);
      if (!validId(id)) { say(f, 'err', 'Bu ID formati notöğri. Namuna: GFO-7KQ2-M'); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Tekşirilmoqda…';
      try {
        if (CFG.backendUrl) { const j = await api('login', { id }); user.set({ id: j.id, name: j.name, group: j.group, mode: 'server' }); if (j.results) store.set('gfo-results-' + j.id, j.results); }
        else { const db = localDb(); if (!db[id]) throw new Error('Bu ID şu qurilmada topilmadi. Öqituvçi jadvali ulanmagani uçun ID faqat röyxatdan ötilgan qurilmada işlaydi'); user.set(db[id]); }
        m.classList.remove('open');
      } catch (err) { say(f, 'err', esc(err.message)); btn.disabled = false; btn.textContent = 'Kiriş'; }
    };
  }
  function showNewId(u) {
    modal('authModal', 'Röyxatdan ötdingiz', `
      <p style="margin-top:0">Sizning ID raqamingiz:</p>
      <div class="idbox"><code>${esc(u.id)}</code><button class="btn ghost" data-copy="${esc(u.id)}">Nusxa oliş</button></div>
      <p class="hint">${esc(u.name)}, ${esc(u.group)}. ID'ni daftaringizga yozib qöying yoki rasmga oling — topşiriqlar natijasi şu ID bilan saqlanadi.</p>
      <button class="btn" data-close style="width:100%;margin-top:8px">Davom etiş</button>`);
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]');
    if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copy); c.textContent = 'Nusxa olindi'; setTimeout(() => c.textContent = 'Nusxa oliş', 1600); }
    if (e.target.closest('#userChip, [data-auth]')) { const el = e.target.closest('[data-auth]'); openAuth(el ? el.dataset.auth : null); }
  });

  /* ---------- progress ---------- */
  const progress = {
    all() { return store.get('gfo-progress', {}); },
    mark(slug, key, val) { const p = this.all(); p[slug] = Object.assign(p[slug] || {}, { [key]: val, ts: Date.now() }); store.set('gfo-progress', p); }
  };
  function trackReading() {
    const slug = document.body.dataset.slug; const end = $('.pager');
    if (!slug || !end || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(ents => { if (ents.some(x => x.isIntersecting)) { progress.mark(slug, 'read', true); io.disconnect(); } });
    io.observe(end);
    progress.mark(slug, 'opened', true);
  }

  window.GFO = { $, $$, store, esc, modal, api, user, progress, openAuth, validId, normId, CFG, ROOT, renderMath };

  document.addEventListener('DOMContentLoaded', () => {
    paintUser(); scrollspy(); lightbox(); trackReading();
    if (window.katex) renderMath(); else window.addEventListener('load', renderMath);
  });
})();
