/* Bosh sahifa: anaglif sarlavha parallaksi, boblar holati. */
(function () {
  'use strict';
  const h = document.getElementById('anaglyph');
  if (h) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = 6, cur = 6, raf = 0;
    const set = v => { target = Math.max(-10, Math.min(14, v)); if (!raf) raf = requestAnimationFrame(step); };
    function step() { cur += (target - cur) * 0.12; h.style.setProperty('--d', (cur / 104).toFixed(4) + 'em'); raf = Math.abs(target - cur) > 0.05 ? requestAnimationFrame(step) : 0; }
    if (!reduce) {
      window.addEventListener('pointermove', e => { const r = h.getBoundingClientRect(); const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight; set(6 - dy * 16); }, { passive: true });
      window.addEventListener('deviceorientation', e => { if (e.beta != null) set(6 + (e.beta - 45) / 6); }, { passive: true });
    }
  }
  function paint() {
    const H = window.GFO; if (!H) return;
    const prog = H.progress.all(); const u = H.user.get();
    const res = u ? H.store.get('gfo-results-' + u.id, {}) : {};
    let last = null;
    document.querySelectorAll('.chapters a[data-slug]').forEach(a => {
      const s = a.dataset.slug, st = a.querySelector('.cst'), p = prog[s] || {}, r = res[s];
      st.className = 'cst';
      if (r && r.best != null) { st.textContent = `Baho: ${r.grade} (${r.best} ball)`; st.classList.add('graded'); }
      else if (p.read) { st.textContent = 'Öqildi'; st.classList.add('read'); }
      else if (p.opened) { st.textContent = 'Boşlangan'; }
      else st.textContent = 'Öqilmagan';
      if (p.ts && (!last || p.ts > last.ts)) last = { s, ts: p.ts };
    });
    const sb = document.getElementById('startBtn');
    if (sb && last) { sb.href = last.s + '.html'; sb.textContent = 'Öqişni davom ettiriş'; }
  }
  document.addEventListener('DOMContentLoaded', paint);
  window.addEventListener('gfo-user', paint);
})();
