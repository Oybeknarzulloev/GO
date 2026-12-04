/* 8-bob: Reley mezoni — ikki nuqtaning tasviri (nokogerent va kogerent) */
GFOSim.register('bob-08', function (k) {
  const D = GFOSim.draw;
  const mode = k.seg({ label: 'Yoritiş', value: 'inc', options: [['inc', 'Nokogerent'], ['coh0', 'Kogerent, bir xil faza'], ['cohpi', 'Kogerent, π faza']] });
  const NA = k.slider({ label: 'Sonli apertura NA', min: 0.05, max: 0.95, step: 0.01, value: 0.25, dec: 2 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 633, unit: 'nm', dec: 0 });
  const s = k.slider({ label: 'Nuqtalar orasidagi masofa s', min: 0.1, max: 6, step: 0.01, value: 1.54, unit: 'mkm', dec: 2 });
  const ro = k.readout([['R', 'Reley: 0,61λ/NA'], ['S', 'Sparrou: 0,47λ/NA'], ['A', 'Abbe: λ/(2NA)'], ['d', 'Markazdagi botiqlik I₀/I_max'], ['v', 'Xulosa']]);
  const cv = k.canvas(340, { label: 'Ikki nuqtaning tasviri' });
  function I(x) { const v = 2 * Math.PI * NA.get() / (lam.get() * 1e-3), A1 = GFOSim.airy(v * (x - s.get() / 2)), A2 = GFOSim.airy(v * (x + s.get() / 2)); return mode.get() === 'inc' ? A1 * A1 + A2 * A2 : mode.get() === 'coh0' ? (A1 + A2) ** 2 : (A1 - A2) ** 2; }
  function update() {
    const l = lam.get() * 1e-3, n = NA.get();
    ro.set('R', GFOSim.fmt(0.61 * l / n, 3) + ' mkm'); ro.set('S', GFOSim.fmt(0.47 * l / n, 3) + ' mkm'); ro.set('A', GFOSim.fmt(l / (2 * n), 3) + ' mkm');
    let mx = 0; for (let i = 0; i <= 400; i++) { const x = (i / 400 - 0.5) * (s.get() + 4 * l / n); mx = Math.max(mx, I(x)); }
    const r = mx > 0 ? I(0) / mx : 0; ro.set('d', GFOSim.fmt(r, 3));
    ro.set('v', r < 0.98 ? 'ikki nuqta ajraladi' : 'ajralmaydi', r < 0.98 ? 'good' : 'bad');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const l = lam.get() * 1e-3, half = s.get() / 2 + 2.2 * l / NA.get();
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get());
    const side = Math.min(h - 40, w * 0.38), M = 120, arr = new Float32Array(M * M), v = 2 * Math.PI * NA.get() / l;
    for (let iy = 0; iy < M; iy++) for (let ix = 0; ix < M; ix++) { const x = (ix / M - 0.5) * 2 * half, y = (iy / M - 0.5) * 2 * half; const A1 = GFOSim.airy(v * Math.hypot(x - s.get() / 2, y)), A2 = GFOSim.airy(v * Math.hypot(x + s.get() / 2, y)); arr[iy * M + ix] = mode.get() === 'inc' ? A1 * A1 + A2 * A2 : mode.get() === 'coh0' ? (A1 + A2) ** 2 : (A1 - A2) ** 2; }
    GFOSim.paint(ctx, arr, M, 12, 12, side, side, { color: [cr, cg, cb], gamma: 0.6 });
    D.text(ctx, 'Tasvir tekisligi, ±' + GFOSim.fmt(half, 2) + ' mkm', 12, side + 28, c.ink2, 12, 'left', 600);
    const xs = [], ys = [], y1 = [], y2 = []; for (let i = 0; i <= 500; i++) { const x = (i / 500 - 0.5) * 2 * half; xs.push(x); ys.push(I(x)); const a1 = GFOSim.airy(v * (x - s.get() / 2)), a2 = GFOSim.airy(v * (x + s.get() / 2)); y1.push(a1 * a1); y2.push(a2 * a2); }
    const mx = Math.max(...ys, 1);
    GFOSim.plot(ctx, side + 56, 20, w - side - 74, h - 64, { x: [-half, half], y: [0, mx * 1.05], series: [{ xs, ys: y1, color: c.ink3, w: 1, dash: [3, 3] }, { xs, ys: y2, color: c.ink3, w: 1, dash: [3, 3] }, { xs, ys, color: `rgb(${cr},${cg},${cb})`, w: 2.2 }], xt: [-half, 0, half], xf: v => GFOSim.fmt(v, 1), xl: 'x, mkm', yl: 'I(x)' });
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> nokogerent yoritişda s = 0,61λ/NA bölganda markazdagi botiqlik ≈0,73 ga teng (Reley mezoni), s ≈ 0,47λ/NA da botiqlik yöqoladi (Sparrou). Kogerent yoritişda natija nuqtalar fazasiga boğliq: bir xil fazada nuqtalar qöşilib ketadi, qarama-qarşi fazada esa yaqin nuqtalar ham ajraladi (8.4-bölim).');
});
