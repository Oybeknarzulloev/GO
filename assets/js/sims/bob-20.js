/* 20-bob: Gerşberg–Sakston algoritmi — faqat fazali Furye CGH */
GFOSim.register('bob-20', function (k) {
  const D = GFOSim.draw, N = 128;
  const it = k.slider({ label: 'Iteratsiyalar soni', min: 0, max: 60, step: 1, value: 10, dec: 0 });
  const ro = k.readout([['e', 'Örtaça kvadratik xato'], ['eff', 'Signal sohasidagi energiya'], ['c', 'Izoh']]);
  const cv = k.canvas(320, { label: 'Fazaviy gologramma, tiklangan tasvir va xato grafigi' });
  // nişon: «TATU» (5×7 piksel şrift)
  const F = { T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'] };
  const tgt = new Float64Array(N * N); let ox = 18;
  for (const ch of 'TATU') { const g = F[ch]; for (let r = 0; r < 7; r++) for (let q = 0; q < 5; q++) if (g[r][q] === '1') for (let yy = 0; yy < 4; yy++) for (let xx = 0; xx < 4; xx++) tgt[(40 + r * 4 + yy) * N + ox + q * 4 + xx] = 1; ox += 24; }
  // nişon massiv örtasida: nol çastota (burçaklar) undan uzoqda
  const T = new Float64Array(N * N); for (let i = 0; i < N * N; i++) T[i] = tgt[i];
  const sumT = T.reduce((a, b) => a + b * b, 0);
  const R0 = GFOSim.rng(20251204); const ph0 = new Float64Array(N * N).map(() => 2 * Math.PI * R0());
  let hist = null, cache = {};
  function run(nmax) {
    let re = new Float64Array(N * N), im = new Float64Array(N * N); for (let i = 0; i < N * N; i++) { re[i] = T[i] * Math.cos(ph0[i]); im[i] = T[i] * Math.sin(ph0[i]); }
    const errs = []; let holo = null, rec = null;
    for (let n = 0; n <= nmax; n++) {
      GFOSim.fft2(re, im, N, true); // tasvir -> gologramma tekisligi
      holo = new Float32Array(N * N); for (let i = 0; i < N * N; i++) { const p = Math.atan2(im[i], re[i]); holo[i] = p; re[i] = Math.cos(p); im[i] = Math.sin(p); }
      GFOSim.fft2(re, im, N, false); // gologramma -> tasvir (Furye tekisligi)
      rec = new Float32Array(N * N); let s = 0, st = 0; for (let i = 0; i < N * N; i++) { rec[i] = re[i] * re[i] + im[i] * im[i]; s += rec[i]; if (T[i] > 0) st += rec[i]; }
      // xato: normallaştirilgan amplitudalar farqi signal sohasida
      let a = 0, b = 0; for (let i = 0; i < N * N; i++) { if (T[i] > 0) { a += Math.sqrt(rec[i]); b++; } } const sc = a / b; let e = 0; for (let i = 0; i < N * N; i++) if (T[i] > 0) e += (Math.sqrt(rec[i]) / sc - 1) ** 2; errs.push(Math.sqrt(e / b));
      cache = { holo, rec, eff: st / s };
      for (let i = 0; i < N * N; i++) { const p = Math.atan2(im[i], re[i]); const A = T[i]; re[i] = A > 0 ? A * Math.cos(p) : re[i] * 0; im[i] = A > 0 ? A * Math.sin(p) : im[i] * 0; }
    }
    return errs;
  }
  function update() {
    if (!hist) hist = run(60);
    run(it.get());
    const e = hist[it.get()]; ro.set('e', GFOSim.fmt(e, 3)); ro.set('eff', GFOSim.fmt(cache.eff * 100, 1) + ' %');
    ro.set('c', it.get() === 0 ? 'tasodifiy fazali boşlanğiç' : e < 0.3 ? 'tasvir tekislandi' : 'spekl şovqini hali katta');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const side = Math.min(h - 46, (w - 80) / 3);
    GFOSim.paint(ctx, cache.holo, N, 10, 12, side, side, { phase: true });
    const show = cache.rec; let mx = 0; for (const v of show) if (v > mx) mx = v; const s2 = show.map(v => Math.min(v, mx * 0.6));
    GFOSim.paint(ctx, s2, N, side + 28, 12, side, side, { color: [61, 211, 158], gamma: 0.7 });
    D.text(ctx, 'Gologramma fazasi', 10, side + 28, c.ink2, 12, 'left', 600); D.text(ctx, 'Tiklangan tasvir |FFT|²', side + 28, side + 28, c.ink2, 12, 'left', 600);
    const xs = hist.map((_, i) => i), x0 = 2 * side + 64;
    const r = GFOSim.plot(ctx, x0, 24, w - x0 - 12, side - 14, { x: [0, 60], y: [0, Math.max(...hist) * 1.05], series: [{ xs, ys: hist, color: GFOSim.C.laser, w: 2 }], xt: [0, 20, 40, 60], yt: [0, Math.max(...hist) / 2], yf: v => GFOSim.fmt(v, 2), xl: 'iteratsiya', yl: 'xato' });
    D.dot(ctx, r.X(it.get()), r.Y(hist[it.get()]), 4.5, GFOSim.C.hene);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> fazali gologramma faqat fazani özgartirgani uçun yoruğlikni yutmaydi (yuqori samaradorlik) va qöşma tasvir bermaydi. Tasodifiy fazadan boşlangan Gerşberg–Sakston iteratsiyalari tasvir tekisligida amplitudani nişonga, gologramma tekisligida esa birga almaştirib boradi; xato dastlabki öndan iteratsiyada keskin kamayadi, keyin sekinlaşadi (20.5-bölim).');
});
