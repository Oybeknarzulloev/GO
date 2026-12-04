/* 12-bob: diskretlaş va aliasing — soxta çastota |f − m·f_s| */
GFOSim.register('bob-12', function (k) {
  const D = GFOSim.draw;
  const f = k.slider({ label: 'Signal çastotasi f', min: 5, max: 400, step: 1, value: 120, unit: 'mm⁻¹', dec: 0 });
  const dx = k.slider({ label: 'Diskretlaş qadami Δx', min: 1, max: 20, step: 0.1, value: 5, unit: 'mkm', dec: 1 });
  const ro = k.readout([['fs', 'Diskretlaş çastotasi 1/Δx'], ['fn', 'Naykvist çastotasi'], ['fa', 'Namunalarda körinadigan çastota'], ['st', 'Holat']]);
  const cv = k.canvas(380, { label: 'Signal, namunalar va spektr' });
  const fa = () => { const fs = 1000 / dx.get(), m = Math.round(f.get() / fs); return Math.abs(f.get() - m * fs); };
  function update() {
    const fs = 1000 / dx.get(); ro.set('fs', GFOSim.fmt(fs, 1) + ' mm⁻¹'); ro.set('fn', GFOSim.fmt(fs / 2, 1) + ' mm⁻¹'); ro.set('fa', GFOSim.fmt(fa(), 1) + ' mm⁻¹');
    const ok = f.get() <= fs / 2; ro.set('st', ok ? 'Naykvist şarti bajariladi' : 'aliasing!', ok ? 'good' : 'bad'); cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const d = dx.get() * 1e-3, W = 24 * d, ff = f.get(), fA = fa();
    const xs = [], ys = [], ya = []; for (let i = 0; i <= 1500; i++) { const x = i / 1500 * W; xs.push(x * 1000); ys.push(Math.cos(2 * Math.PI * ff * x)); ya.push(Math.cos(2 * Math.PI * fA * x)); }
    const ph = (h - 90) * 0.58;
    const r = GFOSim.plot(ctx, 44, 16, w - 62, ph, { x: [0, W * 1000], y: [-1.2, 1.2], series: [{ xs, ys, color: c.ink3, w: 1.2 }, { xs, ys: ya, color: GFOSim.C.hene, w: 2, dash: [6, 4] }], xt: [0, W * 500, W * 1000], xf: v => GFOSim.fmt(v, 0) + ' mkm', yt: [-1, 0, 1] });
    for (let n = 0; n <= 24; n++) { const x = n * d; D.dot(ctx, r.X(x * 1000), r.Y(Math.cos(2 * Math.PI * ff * x)), 4, GFOSim.C.laser); }
    D.text(ctx, 'kulrang — asl signal, yaşil — namunalar, qizil — namunalardan tiklanadigan signal', 44, ph + 44, c.ink3, 11.5);
    const fs = 1000 / dx.get(), F = Math.max(1.6 * fs, ff * 1.2), y0 = ph + 62, hh = h - y0 - 30;
    const r2 = GFOSim.plot(ctx, 44, y0, w - 62, hh, { x: [-F, F], y: [0, 1.25], series: [], xt: [-F, -fs / 2, 0, fs / 2, F], xf: v => GFOSim.fmt(v, 0), xl: 'f, mm⁻¹' });
    ctx.fillStyle = 'rgba(19,168,116,.12)'; ctx.fillRect(r2.X(-fs / 2), y0, r2.X(fs / 2) - r2.X(-fs / 2), hh);
    for (let m = -4; m <= 4; m++) [-ff, ff].forEach(f0 => { const x = f0 + m * fs; if (x > -F && x < F) D.line(ctx, r2.X(x), r2.Y(0), r2.X(x), r2.Y(m === 0 ? 1 : 0.6), m === 0 ? c.ink : c.ink3, m === 0 ? 2.4 : 1.4); });
    D.text(ctx, 'Naykvist oynasi', r2.X(0), y0 + 12, GFOSim.C.laser, 11.5, 'center', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> diskretlangan signal spektri 1/Δx oraliqda takrorlanadi. Signal çastotasi Naykvist çastotasidan katta bölsa, nusxalardan biri Naykvist oynasiga tuşadi va namunalar past çastotali soxta signal bilan bir xil böladi: 5 mkm qadam va 120 mm⁻¹ da namunalar 80 mm⁻¹ ni körsatadi (12.4-bölim).');
});
