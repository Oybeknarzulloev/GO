/* Bob oxiridagi topşiriqlar: test + parametrli masalalar, darhol baholaş, natijani saqlaş va öqituvçiga yuboriş. */
(function () {
  'use strict';
  const H = () => window.GFO;
  const GRADES = [[86, 5, 'A’lo'], [71, 4, 'Yaxşi'], [55, 3, 'Qoniqarli'], [0, 2, 'Qoniqarsiz']];
  const gradeOf = s => { const g = GRADES.find(x => s >= x[0]); return { g: g[1], name: g[2] }; };
  const fnv = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const decs = step => { const s = String(step); return s.includes('.') ? s.split('.')[1].length : 0; };
  const fmtNum = (x, d) => (d != null ? Number(x).toFixed(d) : String(+(+x).toPrecision(6))).replace('.', ',').replace(/^-/, '−');
  const parseNum = s => { if (s == null) return NaN; s = String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.').replace(/[·×x]10\^?(-?\d+)/i, 'e$1'); return s === '' ? NaN : Number(s); };
  async function sha(str) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16); }
  const SPECIAL = {
    SIM19: () => { const u = H().user.get(); const R = rng(fnv((u ? u.id : 'mehmon') + '|bob-19')); return 5 + Math.floor(R() * 21) * 0.5; }
  };
  function evalExpr(expr, vals) {
    const names = Object.keys(vals).concat(Object.keys(SPECIAL));
    const fn = new Function(...names, '"use strict"; return (' + expr + ');');
    return fn(...Object.keys(vals).map(k => vals[k]), ...Object.values(SPECIAL));
  }
  const resKey = id => 'gfo-results-' + id;

  function init() {
    const sec = document.querySelector('section.tasks[data-chapter]'); if (!sec) return;
    const slug = sec.dataset.chapter, mount = sec.querySelector('.tasks-mount');
    let DATA = null;
    async function load() { if (DATA) return DATA; const r = await fetch(H().ROOT + 'assets/tasks/' + slug + '.json'); DATA = await r.json(); return DATA; }

    async function render() {
      const u = H().user.get();
      if (!u) {
        mount.innerHTML = `<div class="gate"><p>Topşiriqlar har bir talabaga alohida beriladi, natija esa ID raqamingiz bilan saqlanadi. Boşlaş uçun röyxatdan öting yoki öqituvçi bergan ID bilan kiring.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-auth="reg">Röyxatdan ötiş va ID oliş</button><button class="btn ghost" data-auth="log">ID bilan kiriş</button><a class="btn ghost" href="${H().ROOT}talaba-qollanma.html">Qanday bajariladi?</a></div></div>`;
        return;
      }
      try { await load(); } catch (e) { mount.innerHTML = '<p class="msg err">Topşiriqlarni yuklab bölmadi. Sahifani yangilang.</p>'; return; }
      if (H().CFG.backendUrl && !render.synced) { // serverdagi urinişlar sonini olamiz
        render.synced = true;
        try { const j = await H().api('login', { id: u.id }); H().store.set(resKey(u.id), j.results || {}); } catch (e) { /* oflayn: mahalliy ma'lumot bilan davom etamiz */ }
      }
      const CFG = H().CFG, all = H().store.get(resKey(u.id), {}), mine = all[slug] || { attempts: [] }, max = mine.allowed || CFG.maxAttempts || 2;
      const used = (mine.attempts || []).length;
      if (used >= max) { renderDone(u, mine, max); return; }
      renderAttempt(u, used + 1, max, mine);
    }

    function build(u, n) {
      const seed = fnv(u.id + '|' + slug + '|' + n), r = rng(seed), size = Math.min(H().CFG.testSize || 10, DATA.mcq.length);
      const qs = shuffle(DATA.mcq.map((q, i) => Object.assign({ i }, q)), r).slice(0, size).map(q => Object.assign({}, q, { o: shuffle(q.o, r) }));
      const ps = DATA.prob.map((p, i) => {
        const vals = {}, shown = {};
        for (const [k, s] of Object.entries(p.p)) {
          if (s.list) { vals[k] = s.list[Math.floor(r() * s.list.length)]; shown[k] = fmtNum(vals[k]); }
          else { const steps = Math.round((s.max - s.min) / s.step); let v = s.min + Math.floor(r() * (steps + 1)) * s.step; v = +v.toFixed(decs(s.step)); if (k === 'p' && v === 0) v = s.step; vals[k] = v; shown[k] = fmtNum(v, decs(s.step)); }
        }
        const text = p.t.replace(/\{(\w+)\}/g, (_, k) => shown[k] != null ? shown[k] : '{' + k + '}');
        let ans; try { ans = evalExpr(p.f, vals); } catch (e) { ans = NaN; }
        return { i, text, unit: p.u, ans, tol: p.tol, sim: p.sim, vals };
      });
      return { qs, ps };
    }

    function renderAttempt(u, n, max, mine) {
      const { qs, ps } = build(u, n);
      const per = 50 / qs.length, perP = 50 / ps.length;
      let html = `<div class="task-meta"><span>Talaba: <b>${H().esc(u.name)}</b></span><span>ID: <b>${H().esc(u.id)}</b></span><span>Uriniş: <b>${n} / ${max}</b></span><span>Test: <b>${qs.length} savol</b></span><span>Masalalar: <b>${ps.length} ta</b></span></div>`;
      html += '<form class="taskform" novalidate><h3 style="font:700 19px var(--sans);margin:8px 0 4px">Test</h3><p class="hint" style="margin:0 0 8px">Har bir töğri javob ' + fmtNum(per, 1) + ' ball.</p>';
      qs.forEach((q, k) => {
        html += `<div class="q" data-k="${k}"><div class="qh"><span class="qn">${k + 1}.</span><p class="qt">${H().esc(q.q)}</p></div><div class="opts">` +
          q.o.map((o, j) => `<label class="opt"><input type="radio" name="q${k}" value="${j}"><span>${H().esc(o)}</span></label>`).join('') + '</div></div>';
      });
      html += '<h3 style="font:700 19px var(--sans);margin:28px 0 4px">Hisoblaş masalalari</h3><p class="hint" style="margin:0 0 8px">Har bir masala ' + fmtNum(perP, 1) + ' ball. Sonlar sizga alohida berilgan. Kasr qismini vergul yoki nuqta bilan yozing; javob ±' + '2–3 % aniqlikda qabul qilinadi.</p>';
      ps.forEach((p, k) => {
        html += `<div class="q" data-p="${k}"><div class="qh"><span class="qn">M${k + 1}.</span><p class="qt">${H().esc(p.text)}</p></div>
          ${p.sim ? '<p class="simhint"><a href="#sim">Simulyatsiyaga ötiş</a></p>' : ''}
          <div class="num-in"><input inputmode="decimal" autocomplete="off" name="p${k}" aria-label="Javob M${k + 1}"><span class="unit">${H().esc(p.unit)}</span></div></div>`;
      });
      html += `<div class="submit-row"><button class="btn cyan" type="submit">Javoblarni topşiriş</button><span class="hint">Topşirilgandan keyin javoblarni özgartirib bölmaydi.</span></div></form><div class="result-slot"></div>`;
      mount.innerHTML = html;
      const form = mount.querySelector('form');
      form.onsubmit = async e => {
        e.preventDefault();
        const unanswered = qs.filter((_, k) => !form.querySelector(`input[name=q${k}]:checked`)).length + ps.filter((_, k) => !form[`p${k}`].value.trim()).length;
        if (unanswered && !confirm(`${unanswered} ta savolga javob berilmagan. Baribir topşirasizmi?`)) return;
        const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Tekşirilmoqda…';
        let okQ = 0; const ansQ = [];
        for (let k = 0; k < qs.length; k++) {
          const q = qs[k], ch = form.querySelector(`input[name=q${k}]:checked`); const box = form.querySelector(`[data-k="${k}"]`);
          let right = -1;
          for (let j = 0; j < q.o.length; j++) if (await sha(`${slug}|${q.i}|${q.o[j]}`) === q.k) right = j;
          const chosen = ch ? +ch.value : -1; const good = chosen === right; if (good) okQ++;
          ansQ.push({ q: q.i, a: chosen >= 0 ? q.o[chosen] : null, ok: good });
          box.dataset.right = right; box.dataset.chosen = chosen;
        }
        let okP = 0; const ansP = [];
        ps.forEach((p, k) => {
          const v = parseNum(form[`p${k}`].value); const tol = Math.max(p.tol, 0.005);
          const good = isFinite(v) && isFinite(p.ans) && Math.abs(v - p.ans) <= tol * Math.abs(p.ans) + 1e-9; if (good) okP++;
          ansP.push({ p: p.i, v: form[`p${k}`].value, ans: p.ans, ok: good });
        });
        const score = Math.round((okQ * per + okP * perP) * 10) / 10, gr = gradeOf(score);
        const rec = { n, score, grade: gr.g, test: okQ + '/' + qs.length, prob: okP + '/' + ps.length, ts: Date.now() };
        const all = H().store.get(resKey(u.id), {}); const cur = all[slug] || { attempts: [] };
        cur.attempts = (cur.attempts || []).concat([rec]); cur.best = Math.max(...cur.attempts.map(a => a.score)); cur.grade = gradeOf(cur.best).g;
        all[slug] = cur; H().store.set(resKey(u.id), all);
        H().progress.mark(slug, 'graded', true);
        const final = cur.attempts.length >= (cur.allowed || H().CFG.maxAttempts || 2);
        showFeedback(form, qs, ps, ansP, final);
        form.querySelectorAll('input').forEach(i => i.disabled = true); btn.remove();
        renderResult(mount.querySelector('.result-slot'), u, rec, cur, final);
        send(u, rec, ansQ, ansP, mount.querySelector('.result-slot .sendstate'));
      };
    }

    function showFeedback(form, qs, ps, ansP, final) {
      qs.forEach((q, k) => {
        const box = form.querySelector(`[data-k="${k}"]`), right = +box.dataset.right, chosen = +box.dataset.chosen, labels = box.querySelectorAll('.opt');
        if (chosen >= 0) labels[chosen].classList.add(chosen === right ? 'right' : 'wrong');
        if (final && right >= 0) labels[right].classList.add('right');
        const fb = document.createElement('p'); fb.className = 'fb ' + (chosen === right ? 'ok' : 'no');
        fb.textContent = chosen === right ? 'Töğri' : (chosen < 0 ? 'Javob berilmagan' : 'Notöğri') + (final ? '' : '. Töğri javob oxirgi urinişdan keyin körsatiladi.');
        box.appendChild(fb);
      });
      ps.forEach((p, k) => {
        const box = form.querySelector(`[data-p="${k}"]`), a = ansP[k];
        const fb = document.createElement('p'); fb.className = 'fb ' + (a.ok ? 'ok' : 'no');
        fb.textContent = a.ok ? 'Töğri' : (final ? `Notöğri. Töğri javob: ${fmtNum(+p.ans.toPrecision(4))} ${p.unit}` : 'Notöğri');
        box.appendChild(fb);
      });
    }

    function renderResult(slot, u, rec, cur, final) {
      const gr = gradeOf(rec.score), max = cur.allowed || H().CFG.maxAttempts || 2;
      slot.innerHTML = `<div class="result"><div class="grade g${gr.g}">${gr.g}</div><div><p><b>${gr.name}: ${fmtNum(rec.score, 1)} ball</b> (test ${rec.test}, masalalar ${rec.prob})</p>
        <p class="sub">Eng yaxşi natija: ${fmtNum(cur.best, 1)} ball, baho ${cur.grade}. Urinişlar: ${cur.attempts.length} / ${max}.</p>
        <p class="sub sendstate">${H().CFG.backendUrl ? 'Natija öqituvçiga yuborilmoqda…' : 'Öqituvçi jadvali ulanmagan: natija şu qurilmada saqlandi.'}</p>
        ${final ? '' : '<p style="margin-top:10px"><button class="btn ghost retry">Yangi urinişni boşlaş</button></p>'}</div></div>`;
      const rb = slot.querySelector('.retry'); if (rb) rb.onclick = () => { render(); mount.scrollIntoView({ behavior: 'smooth' }); };
    }

    async function send(u, rec, ansQ, ansP, stateEl) {
      if (!H().CFG.backendUrl) return;
      const payload = { id: u.id, name: u.name, group: u.group, chapter: slug, attempt: rec.n, score: rec.score, grade: rec.grade, test: rec.test, prob: rec.prob, answers: JSON.stringify({ q: ansQ, p: ansP }) };
      try {
        const j = await H().api('submit', payload);
        if (stateEl) { stateEl.textContent = 'Natija öqituvçi jadvaliga yozildi.'; stateEl.style.color = 'var(--ok)'; }
        if (j.results) H().store.set(resKey(u.id), j.results);
      } catch (e) {
        const q = H().store.get('gfo-pending', []); q.push(payload); H().store.set('gfo-pending', q);
        if (stateEl) { stateEl.textContent = 'Natijani yuborib bölmadi (' + e.message + '). U saqlab qöyildi va keyingi safar avtomatik yuboriladi.'; stateEl.style.color = 'var(--red)'; }
      }
    }

    function renderDone(u, mine, max) {
      const best = mine.best != null ? mine.best : Math.max(...mine.attempts.map(a => a.score)); const gr = gradeOf(best);
      mount.innerHTML = `<div class="result"><div class="grade g${gr.g}">${gr.g}</div><div><p><b>${gr.name}: eng yaxşi natija ${fmtNum(best, 1)} ball</b></p>
        <p class="sub">Barça ${max} ta urinişdan foydalanildi: ${mine.attempts.map(a => fmtNum(a.score, 1)).join('; ')} ball.</p>
        <p class="sub">Qöşimça uriniş kerak bölsa, öqituvçiga murojaat qiling.</p></div></div>`;
    }

    // yuborilmagan natijalarni qayta yuboriş
    async function flush() {
      if (!H().CFG.backendUrl) return; const q = H().store.get('gfo-pending', []); if (!q.length) return;
      const rest = []; for (const p of q) { try { await H().api('submit', p); } catch (e) { rest.push(p); } }
      H().store.set('gfo-pending', rest);
    }

    window.addEventListener('gfo-user', () => { render.synced = false; render(); });
    render(); flush();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
