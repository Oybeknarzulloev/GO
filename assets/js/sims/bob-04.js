/* 4-bob: Fraungofer difraksiyasi — tirqiş (sinc²), doiraviy teşik (Eyri), panjara */
GFOSim.register('bob-04', function (k) {
  const D = GFOSim.draw;
  const kind = k.seg({ label: 'Apertura', value: 'slit', options: [['slit', 'Tirqiş'], ['circ', 'Doiraviy teşik'], ['grat', 'Panjara']] });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 633, unit: 'nm', dec: 0 });
  const Dm = k.slider({ label: 'Tirqiş kengligi / teşik diametri D', min: 0.05, max: 2, step: 0.01, value: 0.2, unit: 'mm', dec: 2 });
  const f = k.slider({ label: 'Linza fokus masofasi f (yoki masofa z)', min: 100, max: 2000, step: 10, value: 500, unit: 'mm', dec: 0 });
  const Lg = k.slider({ label: 'Panjara davri Λ', min: 2, max: 50, step: 0.5, value: 10, unit: 'mkm', dec: 1 });
  const Ns = k.slider({ label: 'Yoritilgan tirqişlar soni', min: 2, max: 30, step: 1, value: 8, dec: 0 });
  const ro = k.readout([['a', 'Birinçi nol / Eyri radiusi'], ['b', 'Burçak'], ['c', 'Qöşimça']]);
  const cv = k.canvas(380, { label: 'Fraungofer manzarasi' });
  function J1(x) { const ax = Math.abs(x); let ans; if (ax < 8) { const y = x * x; const a1 = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * (-30.16036606)))))); const a2 = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y)))); ans = a1 / a2; } else { const z = 8 / ax, y = z * z, xx = ax - 2.356194491; const a1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * (-0.240337019e-6)))); const a2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6))); ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2 * 1); if (x < 0) ans = -ans; } return ans; }
  function I(x, y) { // mm, fokal tekislikda
    const l = lam.get() * 1e-6, F = f.get(), Dd = Dm.get();
    if (kind.get() === 'circ') { const r = Math.hypot(x, y), v = Math.PI * Dd * r / (l * F); return v < 1e-9 ? 1 : (2 * J1(v) / v) ** 2; }
    const u = Math.PI * Dd * x / (l * F), s = u === 0 ? 1 : (Math.sin(u) / u) ** 2;
    if (kind.get() === 'slit') return s;
    const N = Ns.get(), Lm = Lg.get() * 1e-3, bslit = Lm / 2, ue = Math.PI * bslit * x / (l * F), env = ue === 0 ? 1 : (Math.sin(ue) / ue) ** 2;
    const ph = Math.PI * Lm * x / (l * F), num = Math.sin(N * ph), den = N * Math.sin(ph); const arr = Math.abs(den) < 1e-9 ? 1 : (num / den) ** 2; return env * arr;
  }
  function update() {
    const l = lam.get() * 1e-6, F = f.get(), Dd = Dm.get(), g = kind.get() === 'grat';
    Lg.el.style.display = Ns.el.style.display = g ? '' : 'none'; Dm.el.style.display = g ? 'none' : '';
    if (kind.get() === 'slit') { ro.set('a', GFOSim.fmt(l * F / Dd, 3) + ' mm'); ro.set('b', GFOSim.fmt(l / Dd * 1e3, 3) + ' mrad'); ro.set('c', 'markaziy maksimum kengligi ' + GFOSim.fmt(2 * l * F / Dd, 3) + ' mm'); }
    else if (kind.get() === 'circ') { ro.set('a', GFOSim.fmt(1.22 * l * F / Dd * 1000, 1) + ' mkm'); ro.set('b', GFOSim.fmt(1.22 * l / Dd * 1e3, 3) + ' mrad'); ro.set('c', 'Eyri diskida quvvatning ≈84 %'); }
    else { const Lm = Lg.get() * 1e-3, s1 = l / Lm; ro.set('a', '1-tartib: x = ' + GFOSim.fmt(F * Math.tan(Math.asin(Math.min(1, s1))), 2) + ' mm'); ro.set('b', 'θ₁ = ' + GFOSim.fmt(Math.asin(Math.min(1, s1)) * 180 / Math.PI, 2) + '°'); ro.set('c', 'tartiblar soni: |m| ≤ ' + Math.floor(Lm / l)); }
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const l = lam.get() * 1e-6, F = f.get();
    let half = kind.get() === 'grat' ? l * F / (Lg.get() * 1e-3) * 3.2 : l * F / Dm.get() * (kind.get() === 'circ' ? 5 : 4);
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get());
    const side = Math.min(h - 30, w * 0.42), N = 160, arr = new Float32Array(N * N);
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { const x = (ix / N - 0.5) * 2 * half, y = (iy / N - 0.5) * 2 * half; arr[iy * N + ix] = kind.get() === 'circ' ? I(x, y) : I(x, 0) * (kind.get() === 'slit' ? 1 : 1); }
    GFOSim.paint(ctx, arr, N, 14, 14, side, side, { color: [cr, cg, cb], max: 1, gamma: 0.45 });
    D.text(ctx, '±' + GFOSim.fmt(half, 2) + ' mm', 14, side + 26, c.ink3, 11.5);
    const xs = [], ys = []; for (let i = 0; i <= 700; i++) { const x = (i / 700 - 0.5) * 2 * half; xs.push(x); ys.push(I(x, 0)); }
    const px = side + 60; GFOSim.plot(ctx, px, 24, w - px - 16, h - 70, { x: [-half, half], y: [0, 1.05], series: [{ xs, ys, color: `rgb(${cr},${cg},${cb})`, w: 2 }], xt: [-half, 0, half], xf: v => GFOSim.fmt(v, 2), yt: [0, 0.5, 1], yl: 'I/I₀', xl: 'x, mm' });
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> Fraungofer manzarasi aperturaning Furye obrazi. Tirqiş torayganda manzara kengayadi (birinçi nol λf/D da). Doiraviy teşik markazida Eyri diski (radiusi 1,22λf/D) hosil böladi. Panjarada tartiblar sinθ = mλ/Λ yönalişlarida, tirqişlar soni ortgan sari esa ular torayadi (4.4–4.5-bölimlar). Tasvir yorqinligi körinarli bölişi uçun γ-tuzatiş qöllanilgan.');
});
