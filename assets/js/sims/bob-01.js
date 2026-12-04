/* 1-bob: gologrammani yoziş (1.3) va qayta tiklaş (1.5) */
GFOSim.register('bob-01', function (k) {
  const D = GFOSim.draw;
  const mode = k.seg({ label: 'Bosqiç', value: 'rec', options: [['rec', 'Yoziş'], ['play', 'Qayta tiklaş']] });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 450, max: 650, step: 1, value: 532, unit: 'nm', dec: 0 });
  const zo = k.slider({ label: 'Obyekt nuqtasigaça masofa z₀', min: 20, max: 400, step: 5, value: 100, unit: 'mm', dec: 0 });
  const th = k.slider({ label: 'Tayanç tölqin burçagi θ', min: 0, max: 30, step: 0.5, value: 1.5, unit: '°', dec: 1 });
  const ro = k.readout([['f', 'Taşuvçi çastota sinθ/λ'], ['L', 'Polosalar davri'], ['W', 'Körsatilgan oyna'], ['t', 'Gologramma turi']]);
  const cv = k.canvas(400, { label: 'Gologramma polosalari yoki qayta tiklaş sxemasi' });
  const N = 200;
  function win() {
    const l = lam.get() * 1e-6, s = Math.sin(th.get() * Math.PI / 180);
    // oyna: eng katta lokal çastota taxminan 0,3 sikl/piksel bölsin
    let W = 1; for (let it = 0; it < 30; it++) { const fmax = (s + (W / 2) / zo.get()) / l; const Wn = 0.3 * N / fmax; if (Math.abs(Wn - W) < 1e-6) break; W = Wn; }
    return Math.min(W, 8);
  }
  function update() {
    const l = lam.get() * 1e-6, s = Math.sin(th.get() * Math.PI / 180);
    ro.set('f', s > 0 ? GFOSim.fmt(s / l, 0) + ' mm⁻¹' : '0 (öqdagi)');
    ro.set('L', s > 0 ? GFOSim.fmt(l / s * 1000, 2) + ' mkm' : '—');
    ro.set('W', GFOSim.fmt(win(), 2) + ' mm');
    ro.set('t', th.get() < 0.25 ? 'Gabor (öqdagi)' : 'Leyt–Upatniyeks (öqdan taşqari)');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get());
    if (mode.get() === 'rec') {
      const l = lam.get() * 1e-6, kk = 2 * Math.PI / l, s = Math.sin(th.get() * Math.PI / 180), z = zo.get(), W = win();
      const arr = new Float32Array(N * N);
      for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) {
        const x = (ix / N - 0.5) * W, y = (iy / N - 0.5) * W;
        const r = Math.sqrt(x * x + y * y + z * z);
        const phO = kk * (r - z), phR = kk * x * s; // obyekt: sferik, tayanç: oğma yassi
        arr[iy * N + ix] = 1 + 0.36 + 2 * 0.6 * Math.cos(phO - phR);
      }
      const side = Math.min(h - 40, w * 0.5);
      GFOSim.paint(ctx, arr, N, 20, 20, side, side, { color: [cr, cg, cb], min: 0, max: 2.6 });
      D.text(ctx, 'Gologramma: |O + R|² (yozilgan intensivlik)', 20, side + 32, c.ink2, 12, 'left', 600);
      const x0 = side + 50;
      D.text(ctx, 'Sxema', x0, 30, c.ink2, 12, 'left', 600);
      const px = x0 + (w - x0) * 0.62, cy = 30 + (h - 60) / 2;
      D.line(ctx, px, 50, px, h - 40, c.ink, 4); D.text(ctx, 'plastinka', px, h - 24, c.ink3, 11, 'center');
      const ox = x0 + 20; D.dot(ctx, ox, cy, 5, c.ink); D.text(ctx, 'obyekt', ox, cy - 14, c.ink2, 11.5, 'center');
      for (let i = -2; i <= 2; i++) D.arrow(ctx, ox + 8, cy, px - 4, cy + i * 40, GFOSim.C.hene, 1.4);
      const a = th.get() * Math.PI / 180, L = Math.min(120, px - x0 - 10);
      for (let i = -1; i <= 1; i++) { const yy = cy + i * 60; D.arrow(ctx, px - L * Math.cos(a), yy + 40 + L * Math.sin(a) * 1 - 40, px - 4, yy + 40 - 40, `rgb(${cr},${cg},${cb})`, 2); }
      D.text(ctx, 'R — tayanç', px - L * 0.7, cy + 100, c.ink2, 11.5, 'center');
    } else {
      const px = w * 0.5, cy = h * 0.5, z = zo.get(), sc = Math.min(1.4, (w * 0.42) / Math.max(z, 60)), a = th.get() * Math.PI / 180;
      D.line(ctx, px, 30, px, h - 30, c.ink, 4); D.text(ctx, 'gologramma', px, h - 14, c.ink3, 11, 'center');
      const col = `rgb(${cr},${cg},${cb})`;
      for (let i = -1; i <= 1; i++) D.arrow(ctx, px - 150 * Math.cos(a), cy + i * 50 - 150 * Math.sin(a), px - 4, cy + i * 50, col, 2);
      D.text(ctx, 'B = R (yorituvçi)', px - 150, cy - 120, c.ink2, 11.5, 'left', 600);
      // nolinçi tartib
      D.arrow(ctx, px + 4, cy, px + 150 * Math.cos(a), cy + 150 * Math.sin(a), c.ink3, 1.4); D.text(ctx, '0-tartib', px + 150 * Math.cos(a) + 6, cy + 150 * Math.sin(a) + 12, c.ink3, 11);
      // mavhum tasvir: gologramma ortida (çapda)
      const vx = px - z * sc; D.dot(ctx, vx, cy, 5, GFOSim.C.hene); D.text(ctx, 'mavhum tasvir (∝O)', vx, cy - 16, GFOSim.C.hene, 11.5, 'center', 600);
      for (let i = -2; i <= 2; i++) { const yy = cy + i * 30, dx = px - vx, dy = yy - cy; D.line(ctx, vx, cy, px, yy, GFOSim.C.hene, 1, [4, 4]); D.arrow(ctx, px + 4, yy, px + 4 + 120, yy + dy / dx * 120, GFOSim.C.hene, 1.5); }
      // haqiqiy tasvir: 2θ yönalişida yiğiladi
      const b = Math.asin(Math.min(0.99, 2 * Math.sin(a))), rx = px + z * sc * Math.cos(b), ry = cy - z * sc * Math.sin(b);
      for (let i = -2; i <= 2; i++) D.line(ctx, px + 4, cy + i * 30, rx, ry, GFOSim.C.violet, 1.2);
      D.dot(ctx, rx, ry, 5, GFOSim.C.violet); D.text(ctx, 'haqiqiy tasvir (∝O*)', rx, ry - 14, GFOSim.C.violet, 11.5, 'center', 600);
      D.text(ctx, 'kuzatuvçi →', w - 70, cy + 70, c.ink2, 11.5, 'center');
    }
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> θ = 0 bölsa, polosalar markazi oyna örtasida turgan halqalar (Gabor zona plastinkasi) böladi. Tayanç tölqin oğganda halqalar zinç taşuvçi polosalarga aylanadi: davri λ/sinθ. «Qayta tiklaş» bosqiçida gologramma tayanç tölqin bilan yoritiladi: mavhum tasvir obyekt turgan joyda, haqiqiy (qöşma) tasvir esa taxminan 2θ yönalişida hosil böladi (1.4-bölim).');
});
