/* Bosh sahifa: ikki nuqtaviy manba interferensiyasi (orqa fon). Sichqonça ikkinçi manbani siljitadi. */
(function () {
  'use strict';
  const cv = document.getElementById('heroField'); if (!cv) return;
  const hero = cv.parentElement, ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = 3; // past ruxsatli bufer, silliq kattalaştiriladi
  let W = 0, Hh = 0, buf, img, s1, s2, target, raf = 0;
  const hex = h => { h = h.trim().replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  function cols() { const cs = getComputedStyle(document.documentElement); return { laser: hex(cs.getPropertyValue('--laser') || '#13A874'), paper: hex(cs.getPropertyValue('--paper') || '#F4F5F1'), dark: document.documentElement.dataset.theme === 'dark' }; }
  function size() {
    const r = hero.getBoundingClientRect(); W = Math.max(1, Math.round(r.width / S)); Hh = Math.max(1, Math.round(r.height / S));
    cv.width = W; cv.height = Hh; img = ctx.createImageData(W, Hh);
    s1 = { x: W * 0.80, y: Hh * 0.42 }; s2 = s2 && target ? s2 : { x: W * 0.86, y: Hh * 0.62 }; target = target || { x: s2.x, y: s2.y };
    draw();
  }
  function draw() {
    const c = cols(), d = img.data, k = 2 * Math.PI / (15 / S) ;
    for (let y = 0; y < Hh; y++) {
      for (let x = 0; x < W; x++) {
        const r1 = Math.hypot(x - s1.x, y - s1.y), r2 = Math.hypot(x - s2.x, y - s2.y);
        const I = 0.5 + 0.5 * Math.cos(k * (r1 - r2));
        const fx = Math.min(1, Math.max(0, (x / W - 0.28) / 0.55));
        const env = Math.exp(-Math.min(r1, r2) / (W * 0.9));
        const a = I * fx * fx * (0.38 + 0.45 * env) * (c.dark ? 0.75 : 0.62);
        const o = (y * W + x) * 4;
        d[o] = c.laser[0]; d[o + 1] = c.laser[1]; d[o + 2] = c.laser[2]; d[o + 3] = Math.round(255 * a);
      }
    }
    ctx.putImageData(img, 0, 0);
    // manbalar
    [[s1, c.laser], [s2, [224, 65, 44]]].forEach(([p, col]) => { ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill(); });
  }
  function step() {
    raf = 0; const dx = target.x - s2.x, dy = target.y - s2.y;
    s2.x += dx * 0.25; s2.y += dy * 0.25; draw();
    if (Math.abs(dx) + Math.abs(dy) > 0.3) raf = requestAnimationFrame(step);
  }
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(); target = { x: (e.clientX - r.left) / S, y: (e.clientY - r.top) / S };
    if (reduce) { s2 = { ...target }; draw(); return; }
    if (!raf) raf = requestAnimationFrame(step);
  });
  new ResizeObserver(size).observe(hero);
  window.addEventListener('gfo-theme', draw);
})();
