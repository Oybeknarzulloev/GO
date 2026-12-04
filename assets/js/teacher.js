/* Öqituvçi paneli va talabaning «Natijalarim» sahifasi */
(function () {
  'use strict';
  const gcls = s => s >= 86 ? 'g5c' : s >= 71 ? 'g4c' : s >= 55 ? 'g3c' : 'g2c';
  const gnum = s => s >= 86 ? 5 : s >= 71 ? 4 : s >= 55 ? 3 : 2;
  const f1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
  let CH = [];
  async function chapters() { if (CH.length) return CH; CH = await (await fetch('assets/chapters.json')).json(); return CH; }

  /* ---------- talaba: natijalarim ---------- */
  async function student() {
    const H = window.GFO, box = document.getElementById('myResults'); if (!box) return;
    const ch = await chapters(); const u = H.user.get();
    if (!u) { box.innerHTML = '<div class="gate"><p>Natijalarni körish uçun tizimga kiring.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-auth="log">ID bilan kiriş</button><button class="btn ghost" data-auth="reg">Röyxatdan ötiş</button></div></div>'; return; }
    const res = H.store.get('gfo-results-' + u.id, {});
    let sum = 0, done = 0;
    const rows = ch.map(c => { const r = res[c.slug]; if (r && r.best != null) { sum += r.best; done++; }
      return `<tr><td>${c.num}</td><td><a href="${c.slug}.html#tasks">${H.esc(c.title)}</a></td><td class="g ${r && r.best != null ? gcls(r.best) : ''}">${r && r.best != null ? f1(r.best) : '—'}</td><td class="g ${r && r.best != null ? gcls(r.best) : ''}">${r && r.best != null ? gnum(r.best) : '—'}</td><td>${r ? r.attempts.length : 0}</td></tr>`; }).join('');
    const avgDone = done ? sum / done : 0, avgAll = sum / ch.length;
    box.innerHTML = `<div class="panel"><p style="margin:0">Talaba: <b>${H.esc(u.name)}</b>, ${H.esc(u.group)}. ID: <b>${H.esc(u.id)}</b></p>
      <p style="margin:8px 0 0">Bajarilgan ${done} ta bob böyiça örtaça: <b class="${gcls(avgDone)}">${f1(avgDone)} ball (${done ? gnum(avgDone) : '—'})</b>. Butun kurs (21 bob) böyiça: <b class="${gcls(avgAll)}">${f1(avgAll)} ball (${gnum(avgAll)})</b>.</p>
      ${H.CFG.backendUrl ? '<p style="margin:12px 0 0"><button class="btn ghost" id="syncBtn">Serverdan yangilaş</button></p>' : '<p class="hint" style="margin:10px 0 0">Öqituvçi jadvali ulanmagan: natijalar faqat şu qurilmada saqlangan.</p>'}</div>
      <div class="tscroll"><table class="gridtbl"><thead><tr><th>Bob</th><th>Nomi</th><th>Ball</th><th>Baho</th><th>Urinişlar</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    const sb = document.getElementById('syncBtn');
    if (sb) sb.onclick = async () => { sb.disabled = true; sb.textContent = 'Yangilanmoqda…'; try { const j = await H.api('login', { id: u.id }); H.store.set('gfo-results-' + u.id, j.results || {}); student(); } catch (e) { sb.textContent = 'Xato: ' + e.message; } };
  }

  /* ---------- öqituvçi ---------- */
  async function teacher() {
    const H = window.GFO, root = document.getElementById('teacherApp'); if (!root) return;
    const ch = await chapters();
    if (!H.CFG.backendUrl) { root.innerHTML = '<div class="msg info">Natijalar jadvali hali ulanmagan. Quyidagi yöriqnoma böyiça 5 daqiqada ulang.</div>'; document.getElementById('setup').open = true; return; }
    const key = sessionStorage.getItem('gfo-tkey');
    if (!key) {
      root.innerHTML = `<form class="panel" id="keyForm" style="max-width:420px"><h2>Panelga kiriş</h2><div class="msg-slot"></div><div class="field"><label for="tk">Öqituvçi paroli (Code.gs dagi TEACHER_KEY)</label><input id="tk" type="password" required></div><button class="btn" type="submit">Kiriş</button></form>`;
      document.getElementById('keyForm').onsubmit = async e => { e.preventDefault(); const k = document.getElementById('tk').value; try { await H.api('teacher_list', { key: k }); sessionStorage.setItem('gfo-tkey', k); teacher(); } catch (err) { e.target.querySelector('.msg-slot').innerHTML = '<div class="msg err">' + H.esc(err.message) + '</div>'; } };
      return;
    }
    root.innerHTML = '<p class="hint">Ma’lumotlar yuklanmoqda…</p>';
    let data; try { data = await H.api('teacher_list', { key }); } catch (e) { sessionStorage.removeItem('gfo-tkey'); root.innerHTML = '<div class="msg err">' + H.esc(e.message) + '</div>'; return; }
    const groups = Array.from(new Set(data.students.map(s => s.group))).sort();
    root.innerHTML = `<div class="panel"><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end">
        <div class="field" style="margin:0"><label for="fg">Guruh</label><select id="fg"><option value="">Barça guruhlar</option>${groups.map(g => `<option>${H.esc(g)}</option>`).join('')}</select></div>
        <div class="field" style="margin:0;flex:1;min-width:200px"><label for="fq">Qidiruv</label><input id="fq" placeholder="Familiya yoki ID"></div>
        <button class="btn ghost" id="csvBtn">CSV yuklab oliş</button><button class="btn ghost" id="outBtn">Çiqiş</button></div>
        <p class="hint" id="cnt" style="margin:10px 0 0"></p></div>
      <div class="tscroll" style="max-height:70vh"><table class="gridtbl" id="tbl"></table></div>
      <div class="panel"><h2>Öqituvçi tomonidan ID yaratiş</h2><p class="hint" style="margin-top:0">Har bir qatorga bitta talabaning familiyasi va ismini yozing. ID lar yaratiladi va quyida çiqadi: ularni talabalarga tarqating.</p>
        <div class="msg-slot" id="cmsg"></div><div class="field"><label for="cg">Guruh</label><input id="cg"></div><div class="field"><label for="cn">Talabalar röyxati</label><textarea id="cn" rows="6"></textarea></div><button class="btn" id="createBtn">ID larni yaratiş</button><div id="created"></div></div>
      <div class="panel"><h2>Qöşimça uriniş beriş</h2><div class="msg-slot" id="bmsg"></div><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:end"><div class="field" style="margin:0"><label for="bi">Talaba ID</label><input id="bi" placeholder="GFO-XXXX-X"></div><div class="field" style="margin:0"><label for="bc">Bob</label><select id="bc">${ch.map(c => `<option value="${c.slug}">${c.num}-bob</option>`).join('')}</select></div><button class="btn ghost" id="bonusBtn">Bitta uriniş qöşiş</button></div></div>`;
    const tbl = document.getElementById('tbl');
    function rows() {
      const g = document.getElementById('fg').value, q = document.getElementById('fq').value.trim().toLowerCase();
      return data.students.filter(s => (!g || s.group === g) && (!q || (s.name + ' ' + s.id).toLowerCase().includes(q))).sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name));
    }
    function paint() {
      const list = rows();
      tbl.innerHTML = '<thead><tr><th>ID</th><th>Familiya va ism</th><th>Guruh</th>' + ch.map(c => `<th title="${H.esc(c.title)}">${c.num}</th>`).join('') + '<th title="Faqat topşirilgan boblar böyiça">Topş. örtaça</th><th title="21 bob böyiça, topşirilmagan bob 0 ball">Kurs örtaça</th><th>Kurs bahosi</th></tr></thead><tbody>' +
        list.map(s => { let sum = 0, done = 0; const cells = ch.map(c => { const r = s.results[c.slug]; if (r) { sum += r.best; done++; } return `<td class="g ${r ? gcls(r.best) : ''}" title="${r ? r.n + ' ta uriniş' : ''}">${r ? f1(r.best) : '·'}</td>`; }).join('');
          const avg = sum / ch.length, avgD = done ? sum / done : 0; return `<tr><td>${H.esc(s.id)}</td><td>${H.esc(s.name)}</td><td>${H.esc(s.group)}</td>${cells}<td class="g ${done ? gcls(avgD) : ''}">${done ? f1(avgD) + ' (' + done + ')' : '·'}</td><td class="g ${gcls(avg)}">${f1(avg)}</td><td class="g ${gcls(avg)}">${gnum(avg)}</td></tr>`; }).join('') + '</tbody>';
      document.getElementById('cnt').textContent = `${list.length} ta talaba. «Topş. örtaça» — faqat topşirilgan boblar böyiça (qavsda boblar soni); «Kurs örtaça» — 21 bob böyiça, topşirilmagan bob 0 ball.`;
    }
    document.getElementById('fg').onchange = paint; document.getElementById('fq').oninput = paint; paint();
    document.getElementById('outBtn').onclick = () => { sessionStorage.removeItem('gfo-tkey'); teacher(); };
    document.getElementById('csvBtn').onclick = () => {
      const head = ['ID', 'Familiya va ism', 'Guruh'].concat(ch.map(c => c.num + '-bob'), ['Topşirilgan boblar', 'Topş. örtaça', 'Kurs örtaça', 'Kurs bahosi']);
      const lines = [head].concat(rows().map(s => { let sum = 0, done = 0; const sc = ch.map(c => { const r = s.results[c.slug]; if (r) { sum += r.best; done++; } return r ? String(r.best).replace('.', ',') : ''; }); const avg = sum / ch.length; return [s.id, s.name, s.group].concat(sc, [done, done ? f1(sum / done) : '', f1(avg), gnum(avg)]); }));
      const csv = '﻿' + lines.map(l => l.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(';')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'GFO-natijalar.csv'; a.click();
    };
    document.getElementById('createBtn').onclick = async () => {
      const names = document.getElementById('cn').value.split('\n').map(x => x.trim()).filter(Boolean), group = document.getElementById('cg').value.trim();
      const m = document.getElementById('cmsg');
      try { const j = await H.api('teacher_create', { key, names, group }); m.innerHTML = '<div class="msg ok">' + j.created.length + ' ta ID yaratildi.</div>';
        document.getElementById('created').innerHTML = '<div class="tscroll"><table class="gridtbl"><thead><tr><th>ID</th><th>Familiya va ism</th><th>Guruh</th></tr></thead><tbody>' + j.created.map(s => `<tr><td><b>${H.esc(s.id)}</b></td><td>${H.esc(s.name)}</td><td>${H.esc(s.group)}</td></tr>`).join('') + '</tbody></table></div><p><button class="btn ghost" onclick="print()">Çop etiş</button></p>';
        data = await H.api('teacher_list', { key }); paint();
      } catch (e) { m.innerHTML = '<div class="msg err">' + H.esc(e.message) + '</div>'; }
    };
    document.getElementById('bonusBtn').onclick = async () => {
      const m = document.getElementById('bmsg');
      try { await H.api('teacher_bonus', { key, id: H.normId(document.getElementById('bi').value), chapter: document.getElementById('bc').value }); m.innerHTML = '<div class="msg ok">Qöşimça uriniş berildi. Talaba ID bilan qayta kirganda u körinadi.</div>'; }
      catch (e) { m.innerHTML = '<div class="msg err">' + H.esc(e.message) + '</div>'; }
    };
  }
  document.addEventListener('DOMContentLoaded', () => { student(); teacher(); window.addEventListener('gfo-user', student); });
})();
