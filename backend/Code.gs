/**
 * «Golografiya va Furye optikasi asoslari» veb-qöllanmasi uçun server (Google Apps Script).
 * Talabalarni röyxatdan ötkazadi, ID beradi, topşiriqlar natijasini Google Sheets jadvaliga yozadi
 * va öqituvçi paneliga ma'lumot qaytaradi.
 *
 * Örnatiş (batafsil yöriqnoma: veb-darslikdagi «Öqituvçi paneli» sahifasi):
 *  1. Yangi Google Sheets jadvali yarating.
 *  2. Kengaytmalar → Apps Script. Şu faylning mazmunini töliq qöying.
 *  3. Pastdagi TEACHER_KEY ni özingiz biladigan parolga almaştiring.
 *  4. Joylaş → Yangi joylaş → Veb-ilova: «Kim sifatida bajariladi» — Men, «Kimga ruxsat» — Hamma.
 *  5. Berilgan veb-ilova manzilini saytdagi config.js faylidagi backendUrl ga yozing.
 */

const TEACHER_KEY = 'BU-YERGA-PAROL-YOZING';   // öqituvçi paneli paroli
const MAX_ATTEMPTS = 2;                         // har bir bob uçun asosiy urinişlar soni

const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const SH_STUDENTS = 'Talabalar', SH_RESULTS = 'Natijalar', SH_BONUS = 'Qöşimça urinişlar';

function doPost(e) {
  let out;
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    out = route(d);
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, service: 'GFO', time: new Date() })).setMimeType(ContentService.MimeType.JSON);
}

function route(d) {
  switch (d.action) {
    case 'register': return register(d);
    case 'login': return login(d);
    case 'submit': return submit(d);
    case 'teacher_list': requireKey(d); return teacherList();
    case 'teacher_create': requireKey(d); return teacherCreate(d);
    case 'teacher_bonus': requireKey(d); return teacherBonus(d);
    default: throw new Error('Nomaʼlum amal');
  }
}

function requireKey(d) { if (!d.key || d.key !== TEACHER_KEY) throw new Error('Parol notöğri'); }

function sheet(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); sh.getRange(1, 1, 1, header.length).setFontWeight('bold'); }
  return sh;
}
const students = () => sheet(SH_STUDENTS, ['ID', 'Familiya va ism', 'Guruh', 'Röyxatdan ötgan vaqt', 'Kim yaratgan']);
const results = () => sheet(SH_RESULTS, ['Vaqt', 'ID', 'Familiya va ism', 'Guruh', 'Bob', 'Uriniş', 'Ball', 'Baho', 'Test', 'Masalalar', 'Javoblar']);
const bonus = () => sheet(SH_BONUS, ['ID', 'Bob', 'Qöşimça urinişlar', 'Vaqt']);

function checkChar(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1009; return ALPH[h % ALPH.length]; }
function newId(existing) {
  for (let t = 0; t < 1000; t++) {
    let core = ''; for (let i = 0; i < 4; i++) core += ALPH[Math.floor(Math.random() * ALPH.length)];
    const id = 'GFO-' + core + '-' + checkChar(core);
    if (!existing.has(id)) return id;
  }
  throw new Error('ID yaratib bölmadi');
}
function allStudents() {
  const v = students().getDataRange().getValues(); const map = {};
  for (let i = 1; i < v.length; i++) if (v[i][0]) map[v[i][0]] = { id: v[i][0], name: v[i][1], group: v[i][2], row: i + 1 };
  return map;
}
function clean(s, n) { return String(s || '').replace(/[<>=+@]/g, '').trim().slice(0, n || 80); }

function register(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const name = clean(d.name), group = clean(d.group, 30).toUpperCase();
    if (name.length < 4 || !group) throw new Error('Familiya, ism va guruhni töliq kiriting');
    const map = allStudents();
    const id = newId(new Set(Object.keys(map)));
    students().appendRow([id, name, group, new Date(), 'talaba']);
    return { ok: true, id: id, name: name, group: group };
  } finally { lock.releaseLock(); }
}

function aggregate(id) {
  const v = results().getDataRange().getValues(); const out = {};
  for (let i = 1; i < v.length; i++) {
    if (v[i][1] !== id) continue;
    const ch = v[i][4]; const r = out[ch] || (out[ch] = { attempts: [] });
    r.attempts.push({ n: v[i][5], score: Number(v[i][6]), grade: Number(v[i][7]), test: v[i][8], prob: v[i][9], ts: new Date(v[i][0]).getTime() });
  }
  const b = bonus().getDataRange().getValues();
  for (let i = 1; i < b.length; i++) if (b[i][0] === id) { const r = out[b[i][1]] || (out[b[i][1]] = { attempts: [] }); r.allowed = (r.allowed || MAX_ATTEMPTS) + Number(b[i][2] || 0); }
  Object.keys(out).forEach(k => { const r = out[k]; if (r.attempts.length) { r.best = Math.max.apply(null, r.attempts.map(a => a.score)); r.grade = gradeOf(r.best); } });
  return out;
}
function gradeOf(s) { return s >= 86 ? 5 : s >= 71 ? 4 : s >= 55 ? 3 : 2; }

function login(d) {
  const id = clean(d.id, 12).toUpperCase(); const st = allStudents()[id];
  if (!st) throw new Error('Bunday ID topilmadi. ID ni tekşiring yoki röyxatdan öting');
  return { ok: true, id: st.id, name: st.name, group: st.group, results: aggregate(id) };
}

function submit(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const id = clean(d.id, 12).toUpperCase(); const st = allStudents()[id];
    if (!st) throw new Error('ID topilmadi');
    const ch = clean(d.chapter, 10); if (!/^bob-\d\d$/.test(ch)) throw new Error('Bob notöğri');
    const agg = aggregate(id)[ch] || { attempts: [] };
    const allowed = agg.allowed || MAX_ATTEMPTS;
    if (agg.attempts.length >= allowed) throw new Error('Bu bob uçun urinişlar tugagan');
    const score = Math.max(0, Math.min(100, Number(d.score) || 0));
    results().appendRow([new Date(), id, st.name, st.group, ch, agg.attempts.length + 1, score, gradeOf(score), clean(d.test, 10), clean(d.prob, 10), String(d.answers || '').slice(0, 45000)]);
    return { ok: true, results: aggregate(id) };
  } finally { lock.releaseLock(); }
}

function teacherList() {
  const map = allStudents(); const v = results().getDataRange().getValues(); const res = {};
  for (let i = 1; i < v.length; i++) {
    const id = v[i][1], ch = v[i][4]; if (!res[id]) res[id] = {};
    const r = res[id][ch] || (res[id][ch] = { best: 0, n: 0 });
    r.best = Math.max(r.best, Number(v[i][6])); r.n++;
  }
  return { ok: true, students: Object.keys(map).map(k => ({ id: k, name: map[k].name, group: map[k].group, results: res[k] || {} })) };
}

function teacherCreate(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const group = clean(d.group, 30).toUpperCase(); const names = (d.names || []).map(n => clean(n)).filter(n => n.length >= 3);
    if (!group || !names.length) throw new Error('Guruh va ismlar röyxatini kiriting');
    const existing = new Set(Object.keys(allStudents())); const out = [];
    names.forEach(n => { const id = newId(existing); existing.add(id); students().appendRow([id, n, group, new Date(), 'öqituvçi']); out.push({ id: id, name: n, group: group }); });
    return { ok: true, created: out };
  } finally { lock.releaseLock(); }
}

function teacherBonus(d) {
  const id = clean(d.id, 12).toUpperCase(), ch = clean(d.chapter, 10);
  if (!allStudents()[id]) throw new Error('ID topilmadi');
  if (!/^bob-\d\d$/.test(ch)) throw new Error('Bob notöğri (masalan: bob-03)');
  bonus().appendRow([id, ch, 1, new Date()]);
  return { ok: true };
}
