/* 11-bob: lokal fazoviy çastota f = r/(λz) va piksel qadami (soxta zonalar) */
GFOSim.register('bob-11', function (k) {
  const D = GFOSim.draw, N = 220;
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 532, unit: 'nm', dec: 0 });
  const z = k.slider({ label: 'Nuqtaviy manbagaça masofa z', min: 5, max: 400, step: 1, value: 60, unit: 'mm', dec: 0 });
  const px = k.slider({ label: 'Piksel qadami Δx', min: 1, max: 20, step: 0.1, value: 8, unit: 'mkm', dec: 1 });
  const ro = k.readout([['W', 'Oyna N·Δx'], ['fe', 'Çetdagi lokal çastota'], ['fn', 'Naykvist çastotasi 1/(2Δx)'], ['ra', 'Aliasing boşlanadigan radius λz/(2Δx)']]);
  const cv = k.canvas(330, { label: 'Diskretlangan zona plastinkasi' });
  function update() {
    const l = lam.get() * 1e-3, Z = z.get() * 1e3, d = px.get(), W = N * d, re = W / 2 * Math.SQRT2;
    ro.set('W', GFOSim.fmt(W / 1000, 2) + ' mm'); ro.set('fe', GFOSim.fmt(re / (l * Z) * 1000, 1) + ' mm⁻¹');
    ro.set('fn', GFOSim.fmt(1000 / (2 * d), 1) + ' mm⁻¹');
    const ra = l * Z / (2 * d); ro.set('ra', GFOSim.fmt(ra / 1000, 3) + ' mm', ra < W / 2 ? 'bad' : 'good');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const l = lam.get() * 1e-3, Z = z.get() * 1e3, d = px.get(), arr = new Float32Array(N * N);
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { const x = (ix - N / 2 + 0.5) * d, y = (iy - N / 2 + 0.5) * d; arr[iy * N + ix] = 0.5 + 0.5 * Math.cos(Math.PI * (x * x + y * y) / (l * Z)); }
    const side = Math.min(h - 40, w * 0.55);
    GFOSim.paint(ctx, arr, N, 12, 12, side, side, { color: [235, 240, 236], max: 1, pixel: true });
    const ra = l * Z / (2 * d) / d * (side / N);
    if (ra < side * 0.72) { ctx.strokeStyle = GFOSim.C.hene; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(12 + side / 2, 12 + side / 2, ra, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    D.text(ctx, 'N = ' + N + ' piksel', 12, side + 28, c.ink2, 12, 'left', 600);
    const x0 = side + 50, rs = [], fs = [], W = N * d / 2 * Math.SQRT2; for (let i = 0; i <= 200; i++) { const r = i / 200 * W; rs.push(r / 1000); fs.push(r / (l * Z) * 1000); }
    const fn = 1000 / (2 * d), fmax = Math.max(fs[fs.length - 1], fn) * 1.1;
    const r = GFOSim.plot(ctx, x0, 22, w - x0 - 16, h - 70, { x: [0, W / 1000], y: [0, fmax], series: [{ xs: rs, ys: fs, color: GFOSim.C.laser, w: 2.2 }, { xs: [0, W / 1000], ys: [fn, fn], color: GFOSim.C.hene, w: 1.6, dash: [6, 4] }], xt: [0, W / 2000, W / 1000], xf: v => GFOSim.fmt(v, 2), yt: [0, fmax / 2, fmax], yf: v => GFOSim.fmt(v, 0), xl: 'r, mm', yl: 'lokal çastota, mm⁻¹' });
    D.text(ctx, 'Naykvist', r.X(0) + 6, r.Y(fn) - 9, GFOSim.C.hene, 11.5, 'left', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> kvadratik fazali signalning lokal çastotasi markazdan uzoqlaşgan sari çiziqli ösadi: f = r/(λz). U Naykvist çastotasidan oşgan joyda (qizil aylana taşqarisida) piksellar halqalarni töğri tasvirlay olmaydi va soxta zona markazlari paydo böladi. Masofani kamaytirib yoki pikselni kattalaştirib buni tekşiring (11.3-bölim, 12.4-bölim).');
});
