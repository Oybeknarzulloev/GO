/* 19-bob: burçak spektri usulida sonli fokuslaş — H = exp[j2πz√(1/λ² − f_X² − f_Y²)] */
GFOSim.register('bob-19', function (k) {
  const D = GFOSim.draw, N = 128, dx = 3.45e-3, lam = 633e-6; // mm
  const z = k.slider({ label: 'Qayta tiklaş masofasi z', min: 2, max: 20, step: 0.05, value: 3, unit: 'mm', dec: 2 });
  const ro = k.readout([['z', 'Tanlangan masofa'], ['m', 'Aniqlik mezoni M(z)'], ['best', 'Mezon maksimumi (taxminan)'], ['zc', 'Kritik masofa NΔx²/λ']]);
  const cv = k.canvas(330, { label: 'Sensordagi maydon, tiklangan tasvir va aniqlik mezoni' });
  // obyekt: «GO» harflari (amplitudali)
  const obj = new Float64Array(N * N);
  const rect = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) obj[y * N + x] = 1; };
  rect(26, 44, 30, 84); rect(26, 44, 54, 48); rect(26, 80, 54, 84); rect(50, 64, 54, 84); rect(42, 64, 54, 67);
  rect(70, 44, 74, 84); rect(98, 44, 102, 84); rect(70, 44, 102, 48); rect(70, 80, 102, 84);
  rect(60, 96, 68, 104); rect(36, 20, 40, 24); rect(88, 20, 92, 24);
  let z0 = 10, S = null, curve = null, cur = null, minSum = 1;
  function seed() { const R = GFOSim.rng(GFOSim.seedFromUser('bob-19')); z0 = 5 + Math.floor(R() * 21) * 0.5; }
  const fx = i => ((i + N / 2) % N - N / 2) / (N * dx);
  function prop(reIn, imIn, Z) {
    const re = Float64Array.from(reIn), im = Float64Array.from(imIn);
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) {
      const q = 1 / (lam * lam) - fx(ix) ** 2 - fx(iy) ** 2, i = iy * N + ix;
      if (q <= 0) { re[i] = 0; im[i] = 0; continue; }
      const p = 2 * Math.PI * Z * Math.sqrt(q), c = Math.cos(p), s = Math.sin(p), a = re[i], b = im[i]; re[i] = a * c - b * s; im[i] = a * s + b * c;
    }
    return { re, im };
  }
  function prepare() {
    seed();
    const re = Float64Array.from(obj), im = new Float64Array(N * N); GFOSim.fft2(re, im, N, false);
    const p = prop(re, im, z0); // sensor tekisligidagi maydon spektri
    S = p; curve = { xs: [], ys: [] };
    for (let Z = 2; Z <= 20.001; Z += 0.25) { const r = recon(Z); curve.xs.push(Z); curve.ys.push(metric(r)); }
    const mn = Math.min(...curve.ys); minSum = mn; curve.ys = curve.ys.map(v => mn / v); // fokusda Σ|U| eng kiçik => M = 1
  }
  function recon(Z) { const p = prop(S.re, S.im, -Z); GFOSim.fft2(p.re, p.im, N, true); const a = new Float32Array(N * N); for (let i = 0; i < N * N; i++) a[i] = Math.hypot(p.re[i], p.im[i]); return a; }
  function metric(a) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; } // integrallangan amplituda
  let sensor = null;
  function update() {
    if (!S) { prepare(); const p = { re: Float64Array.from(S.re), im: Float64Array.from(S.im) }; GFOSim.fft2(p.re, p.im, N, true); sensor = new Float32Array(N * N); for (let i = 0; i < N * N; i++) sensor[i] = p.re[i] ** 2 + p.im[i] ** 2; }
    cur = recon(z.get());
    ro.set('z', GFOSim.fmt(z.get(), 2) + ' mm');
    ro.set('m', GFOSim.fmt(Math.min(1, minSum / metric(cur)), 3));
    ro.set('best', 'grafikdan toping');
    ro.set('zc', GFOSim.fmt(N * dx * dx / lam, 1) + ' mm');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const side = Math.min(h - 46, (w - 80) / 3);
    GFOSim.paint(ctx, sensor, N, 10, 12, side, side, { color: [235, 240, 236] });
    GFOSim.paint(ctx, cur, N, side + 28, 12, side, side, { color: [61, 211, 158], max: 1.15 });
    D.text(ctx, 'Sensordagi intensivlik', 10, side + 28, c.ink2, 12, 'left', 600);
    D.text(ctx, 'Tiklangan |U(z)|', side + 28, side + 28, c.ink2, 12, 'left', 600);
    const x0 = 2 * side + 64; const r = GFOSim.plot(ctx, x0, 24, w - x0 - 12, side - 14, { x: [2, 20], y: [0, 1.05], series: [{ xs: curve.xs, ys: curve.ys, color: GFOSim.C.laser, w: 2 }], xt: [2, 8, 14, 20], yt: [0, 1], xl: 'z, mm', yl: 'M(z)' });
    D.line(ctx, r.X(z.get()), 24, r.X(z.get()), side + 10, GFOSim.C.hene, 1.5, [5, 4]);
  };
  k.onChange(update); update();
  window.addEventListener('gfo-user', () => { S = null; update(); });
  k.note('<b>Kuzatiş:</b> sensor yozgan maydon xira difraksion manzara. Uni burçak spektri usulida turli masofalarga sonli tarqatib, tasvir aniq böladigan masofani toping: amplitudali obyekt uçun integrallangan amplituda Σ|U| fokusda eng kiçik böladi, şuning uçun M(z) = min Σ|U| / Σ|U(z)| aynan şu masofada 1 ga erişadi (avtofokus). Obyekt masofasi har bir talaba uçun alohida tanlangan va bob topşiriğida söraladi (19.5-bölim).');
});
