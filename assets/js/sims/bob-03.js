/* 3-bob: Yung tajribasi — Δx = λL/d, V = 2√K/(1+K) */
GFOSim.register('bob-03', function (k) {
  const D = GFOSim.draw;
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 532, unit: 'nm', dec: 0 });
  const d = k.slider({ label: 'Tirqişlar orasidagi masofa d', min: 0.05, max: 2, step: 0.01, value: 0.5, unit: 'mm', dec: 2 });
  const L = k.slider({ label: 'Ekrangaça masofa L', min: 0.2, max: 5, step: 0.05, value: 1, unit: 'm', dec: 2 });
  const b = k.slider({ label: 'Tirqiş kengligi b', min: 0.01, max: 0.2, step: 0.005, value: 0.05, unit: 'mm', dec: 3 });
  const K = k.slider({ label: 'Intensivliklar nisbati K = I₁/I₂', min: 0.05, max: 20, log: true, value: 1, fmt: v => GFOSim.fmt(v, 2) });
  const ro = k.readout([['dx', 'Polosalar davri Δx = λL/d'], ['V', 'Körinuvçanlik V'], ['n', 'Markaziy maksimumdagi polosalar']]);
  const cv = k.canvas(360, { label: 'Ekrandagi interferension manzara' });
  function I(x) { // x — mm
    const l = lam.get() * 1e-6, kk = K.get(), a1 = Math.sqrt(kk), a2 = 1;
    const env = (() => { const u = Math.PI * b.get() * x / (l * L.get() * 1000); return u === 0 ? 1 : (Math.sin(u) / u) ** 2; })();
    return env * (a1 * a1 + a2 * a2 + 2 * a1 * a2 * Math.cos(2 * Math.PI * d.get() * x / (l * L.get() * 1000))) / (a1 + a2) ** 2;
  }
  function update() {
    const l = lam.get() * 1e-6, dx = l * L.get() * 1000 / d.get(), kk = K.get();
    ro.set('dx', GFOSim.fmt(dx, 3) + ' mm'); ro.set('V', GFOSim.fmt(2 * Math.sqrt(kk) / (1 + kk), 3));
    ro.set('n', '≈ ' + Math.round(2 * d.get() / b.get()));
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const l = lam.get() * 1e-6, dx = l * L.get() * 1000 / d.get(), env = l * L.get() * 1000 / b.get();
    const half = Math.min(env * 1.2, Math.max(dx * 6, 2)); // mm
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get());
    const x0 = 20, pw = w - 40, y0 = 16, sh = 120;
    const img = ctx.createImageData(Math.round(pw), 1);
    for (let i = 0; i < img.width; i++) { const x = (i / img.width - 0.5) * 2 * half, v = Math.min(1, I(x)); img.data[i * 4] = cr * v; img.data[i * 4 + 1] = cg * v; img.data[i * 4 + 2] = cb * v; img.data[i * 4 + 3] = 255; }
    const t = document.createElement('canvas'); t.width = img.width; t.height = 1; t.getContext('2d').putImageData(img, 0, 0);
    ctx.drawImage(t, x0, y0, pw, sh);
    const xs = [], ys = [];
    for (let i = 0; i <= 600; i++) { const x = (i / 600 - 0.5) * 2 * half; xs.push(x); ys.push(I(x)); }
    GFOSim.plot(ctx, x0, y0 + sh + 18, pw, h - sh - 70, { x: [-half, half], y: [0, 1.05], series: [{ xs, ys, color: c.ink }], xt: [-half, 0, half], xf: v => GFOSim.fmt(v, 1) + ' mm', yl: 'I(x)' });
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> polosalar davri λL/d: tirqişlar yaqinlaşsa yoki ekran uzoqlaşsa polosalar kengayadi. Har bir tirqişning kengligi b sinc² ğilofini beradi. Intensivliklar teng bölmasa (K ≠ 1), minimumlar nolgaça tuşmaydi: körinuvçanlik V = 2√K/(1+K) (3.2–3.3-bölimlar).');
});
