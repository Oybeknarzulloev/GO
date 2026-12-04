/* 16-bob: Kogelnik nazariyasi — η = sin²√(ν²+ξ²)/(1+ξ²/ν²) (ötkazuvçi), qaytaruvçi: tanh² Bregg şartida */
GFOSim.register('bob-16', function (k) {
  const D = GFOSim.draw;
  const ty = k.seg({ label: 'Panjara', value: 'trans', options: [['trans', 'Ötkazuvçi'], ['refl', 'Qaytaruvçi']] });
  const d = k.slider({ label: 'Qalinlik d', min: 2, max: 60, step: 0.5, value: 15, unit: 'mkm', dec: 1 });
  const n1 = k.slider({ label: 'Modulyatsiya amplitudasi n₁', min: 0.0005, max: 0.06, log: true, value: 0.02, fmt: v => GFOSim.fmt(v, 4) });
  const lam = k.slider({ label: 'Tölqin uzunligi λ₀', min: 405, max: 680, step: 1, value: 633, unit: 'nm', dec: 0 });
  const Lg = k.slider({ label: 'Panjara davri Λ (ötkazuvçi)', min: 0.25, max: 3, step: 0.01, value: 0.8, unit: 'mkm', dec: 2 });
  const n0 = 1.5;
  const ro = k.readout([['tb', 'Bregg burçagi (muhitda)'], ['nu', 'ν'], ['eta', 'η Bregg şartida'], ['Q', 'Q = 2πλd/(nΛ²)'], ['w', 'Tanlovçanlik ~Λ/d']]);
  const cv = k.canvas(330, { label: 'Difraksiya samaradorligining burçak yoki tölqin uzunligiga boğliqligi' });
  function P() {
    const l = lam.get() * 1e-3, refl = ty.get() === 'refl', L = refl ? l / (2 * n0) : Lg.get();
    const s = l / (2 * n0 * L), tb = refl ? Math.PI / 2 : Math.asin(Math.min(1, s)), c = refl ? 1 : Math.cos(tb);
    const nu = Math.PI * n1.get() * d.get() / (l * c);
    return { l, refl, L, tb, nu, ok: s < 1 };
  }
  function eta(xi, p) {
    const nu = p.nu;
    if (!p.refl) { const r = Math.sqrt(nu * nu + xi * xi); return Math.sin(r) ** 2 / (1 + xi * xi / (nu * nu)); }
    const q = nu * nu - xi * xi; if (Math.abs(q) < 1e-9) return nu * nu / (1 + nu * nu);
    if (q > 0) { const sh = Math.sinh(Math.sqrt(q)); return 1 / (1 + (1 - xi * xi / (nu * nu)) / (sh * sh)); }
    const sn = Math.sin(Math.sqrt(-q)); return 1 / (1 + (xi * xi / (nu * nu) - 1) / Math.max(1e-12, sn * sn));
  }
  function update() {
    const p = P(); Lg.el.style.display = p.refl ? 'none' : '';
    ro.set('tb', p.refl ? '90° (normal tuşiş)' : p.ok ? GFOSim.fmt(p.tb * 180 / Math.PI, 2) + '°' : 'Bregg şarti bajarilmaydi');
    ro.set('nu', GFOSim.fmt(p.nu, 3)); ro.set('eta', GFOSim.fmt((p.refl ? Math.tanh(p.nu) ** 2 : Math.sin(p.nu) ** 2) * 100, 1) + ' %');
    const Q = 2 * Math.PI * p.l * d.get() / (n0 * p.L * p.L); ro.set('Q', GFOSim.fmt(Q, 1) + (Q > 2 * Math.PI ? ' — qalin' : ' — yupqa'), Q > 2 * Math.PI ? 'good' : 'bad');
    ro.set('w', p.refl ? 'Δλ ≈ ' + GFOSim.fmt(p.l * p.L / d.get() * 1000, 1) + ' nm' : 'Δθ ≈ ' + GFOSim.fmt(p.L / d.get() * 180 / Math.PI, 2) + '°');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv); const p = P();
    const xs = [], ys = [];
    if (!p.refl) { const span = 4 * p.L / d.get(); for (let i = 0; i <= 600; i++) { const dt = (i / 600 - 0.5) * 2 * span; xs.push(dt * 180 / Math.PI); ys.push(eta(Math.PI * d.get() * dt / p.L, p)); } }
    else { const span = 4 * p.l * p.L / d.get() * 1000; for (let i = 0; i <= 600; i++) { const dl = (i / 600 - 0.5) * 2 * span; xs.push(dl); ys.push(eta(2 * Math.PI * n0 * d.get() * (dl * 1e-3) / (p.l * p.l), p)); } }
    const X = xs[xs.length - 1];
    GFOSim.plot(ctx, 52, 22, w - 72, h - 70, { x: [-X, X], y: [0, 1.05], series: [{ xs, ys, color: GFOSim.C.laser, w: 2.4 }], xt: [-X, 0, X], xf: v => GFOSim.fmt(v, 2), yt: [0, 0.5, 1], yf: v => GFOSim.fmt(v * 100, 0) + '%', xl: p.refl ? 'Δλ, nm' : 'Δθ (muhitda), °', yl: 'η' });
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> Bregg şartida yöqotişsiz ötkazuvçi panjara samaradorligi sin²ν, ν = π/2 da 100 %; ν dan oşsa samaradorlik yana kamayadi (ortiqça modulyatsiya). Qaytaruvçi panjarada η = tanh²ν monoton ösadi. Qalinlik ortgan sari egri çiziq torayadi — burçak va spektral tanlovçanlik Λ/d tartibida (16.3–16.4-bölimlar).');
});
