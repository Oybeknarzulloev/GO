/* 7-bob: 4f tizim va Furye tekisligida filtrlaş (Abbe–Porter tajribasi) */
GFOSim.register('bob-07', function (k) {
  const D = GFOSim.draw, N = 128, Lw = 4, dx = Lw / N, df = 1 / Lw;
  const ft = k.seg({ label: 'Furye tekisligidagi niqob', value: 'lp', options: [['none', 'Niqobsiz'], ['lp', 'Past çastota'], ['hp', 'Yuqori çastota'], ['slit', 'Tirqiş']] });
  const fc = k.slider({ label: 'Kesiş çastotasi f_c', min: 0.25, max: 12, step: 0.25, value: 3, unit: 'mm⁻¹', dec: 2 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 633, unit: 'nm', dec: 0 });
  const f = k.slider({ label: 'Linzalar fokus masofasi f', min: 50, max: 500, step: 5, value: 200, unit: 'mm', dec: 0 });
  const ro = k.readout([['r', 'Diafragma radiusi λ·f·f_c'], ['M', 'Kattalaştiriş (f₁ = f₂)'], ['P', 'Ötgan quvvat ulişi']]);
  const cv = k.canvas(300, { label: 'Kiriş, spektr va çiqiş tasvirlari' });
  // obyekt: «F» harfi va mayda tör (Abbe–Porter)
  const g = new Float64Array(N * N);
  for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) {
    const x = ix - 64, y = iy - 64; let v = 0;
    if ((x >= -26 && x <= -14 && y >= -40 && y <= 40) || (x >= -26 && x <= 30 && y >= -40 && y <= -28) || (x >= -26 && x <= 18 && y >= -6 && y <= 6)) v = 1;
    if (v && ((ix % 8) === 0 || (iy % 8) === 0)) v = 0.15; // tör çiziqlari (4 mm⁻¹)
    g[iy * N + ix] = v;
  }
  let spec, out, P;
  function mask(fx, fy) { const r = Math.hypot(fx, fy), c = fc.get(); switch (ft.get()) { case 'lp': return r <= c ? 1 : 0; case 'hp': return r > c ? 1 : 0; case 'slit': return Math.abs(fy) <= c ? 1 : 0; default: return 1; } }
  function compute() {
    const re = Float64Array.from(g), im = new Float64Array(N * N);
    for (let i = 0; i < N * N; i++) if (((i % N) + Math.floor(i / N)) & 1) re[i] = -re[i];
    GFOSim.fft2(re, im, N, false);
    spec = new Float32Array(N * N); let mx = 0, Pin = 0, Pout = 0;
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { const i = iy * N + ix, p = re[i] * re[i] + im[i] * im[i]; Pin += p; const m = mask((ix - 64) * df, (iy - 64) * df); re[i] *= m; im[i] *= m; Pout += p * m; spec[i] = p; if (p > mx) mx = p; }
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { const i = iy * N + ix; spec[i] = Math.log10(spec[i] / mx + 1e-5) * (mask((ix - 64) * df, (iy - 64) * df) ? 1 : 1) - (mask((ix - 64) * df, (iy - 64) * df) ? 0 : 6); }
    GFOSim.fft2(re, im, N, true);
    out = new Float32Array(N * N); for (let i = 0; i < N * N; i++) { const s = (((i % N) + Math.floor(i / N)) & 1) ? -1 : 1; out[i] = (re[i] * s) ** 2 + (im[i] * s) ** 2; }
    // 4f tizim tasvirni ağdaradi
    const o2 = new Float32Array(N * N); for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) o2[iy * N + ix] = out[((N - iy) % N) * N + (N - ix) % N]; out = o2;
    P = Pout / Pin;
  }
  function update() {
    compute();
    fc.el.style.display = ft.get() === 'none' ? 'none' : '';
    ro.set('r', ft.get() === 'none' ? '—' : GFOSim.fmt(lam.get() * 1e-6 * f.get() * fc.get(), 2) + ' mm');
    ro.set('M', '−1 (tasvir ağdarilgan)'); ro.set('P', GFOSim.fmt(P * 100, 1) + ' %');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const side = Math.min(h - 46, (w - 70) / 3);
    GFOSim.paint(ctx, Float32Array.from(g), N, 10, 12, side, side, { color: [235, 240, 236], max: 1, pixel: true });
    GFOSim.paint(ctx, spec, N, side + 30, 12, side, side, { color: [61, 211, 158], min: -5, max: 0 });
    GFOSim.paint(ctx, out, N, 2 * side + 50, 12, side, side, { color: [235, 240, 236], max: 1.1 });
    D.text(ctx, 'Kiriş: «F» va tör', 10, side + 28, c.ink2, 12, 'left', 600);
    D.text(ctx, 'Furye tekisligi (niqob)', side + 30, side + 28, c.ink2, 12, 'left', 600);
    D.text(ctx, 'Çiqiş tasviri', 2 * side + 50, side + 28, c.ink2, 12, 'left', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> tör 4 mm⁻¹ çastotali diskret spektr çöqqilarini beradi. Past çastotali diafragma f_c < 4 mm⁻¹ bölganda tör yöqoladi, lekin harf çetlari xiralaşadi. Yuqori çastotali filtr faqat çegaralarni qoldiradi. Gorizontal tirqiş vertikal çiziqlarni (gorizontal çastotalarni) saqlab, gorizontal çiziqlarni öçiradi — Abbe–Porter tajribasi (7.5-bölim, 9.2–9.3-bölimlar).');
});
