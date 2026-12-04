/* 13-bob: öqdan taşqari gologramma spektri — α = sinθ/λ, α ≥ 3B (kuçli tayançda α ≥ B) */
GFOSim.register('bob-13', function (k) {
  const D = GFOSim.draw;
  const th = k.slider({ label: 'Tayanç tölqin burçagi θ', min: 0, max: 45, step: 0.1, value: 20, unit: '°', dec: 1 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 0.1, value: 632.8, unit: 'nm', dec: 1 });
  const B = k.slider({ label: 'Obyekt spektri kengligi B', min: 10, max: 600, step: 5, value: 200, unit: 'mm⁻¹', dec: 0 });
  const rm = k.seg({ label: 'Tayanç tölqin', value: 'n', options: [['n', 'Oddiy'], ['s', 'Kuçli (|R| ≫ |O|)']] });
  const ro = k.readout([['a', 'Taşuvçi çastota α'], ['t1', 'θ_min (α = 3B)'], ['t2', 'θ_min kuçli tayançda (α = B)'], ['fm', 'Eng yuqori çastota α + B'], ['s', 'Hadlar']]);
  const cv = k.canvas(330, { label: 'Gologramma spektri' });
  const al = () => Math.sin(th.get() * Math.PI / 180) / (lam.get() * 1e-6);
  function update() {
    const a = al(), b = B.get(), l = lam.get() * 1e-6, strong = rm.get() === 's';
    ro.set('a', GFOSim.fmt(a, 0) + ' mm⁻¹');
    ro.set('t1', 3 * b * l < 1 ? GFOSim.fmt(Math.asin(3 * b * l) * 180 / Math.PI, 1) + '°' : 'mumkin emas');
    ro.set('t2', b * l < 1 ? GFOSim.fmt(Math.asin(b * l) * 180 / Math.PI, 1) + '°' : '—');
    ro.set('fm', GFOSim.fmt(a + b, 0) + ' mm⁻¹');
    const ok = a >= (strong ? b : 3 * b); ro.set('s', ok ? 'ajraladi' : 'ustma-ust tuşadi', ok ? 'good' : 'bad'); cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const a = al(), b = B.get(), strong = rm.get() === 's', F = Math.max(a + b, 3 * b) * 1.25;
    const r = GFOSim.plot(ctx, 40, 30, w - 58, h - 80, { x: [-F, F], y: [0, 1.3], series: [], xt: [-F, -a, 0, a, F].sort((p, q) => p - q), xf: v => GFOSim.fmt(v, 0), xl: 'f_X, mm⁻¹' });
    const box = (x1, x2, hgt, col, lab) => { ctx.fillStyle = col; ctx.globalAlpha = 0.35; ctx.fillRect(r.X(x1), r.Y(hgt), r.X(x2) - r.X(x1), r.Y(0) - r.Y(hgt)); ctx.globalAlpha = 1; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.strokeRect(r.X(x1), r.Y(hgt), r.X(x2) - r.X(x1), r.Y(0) - r.Y(hgt)); if (lab) D.text(ctx, lab, r.X((x1 + x2) / 2), r.Y(hgt) - 10, col, 11.5, 'center', 600); };
    // |O|² — uçburçak 2B kenglikda
    const hO = strong ? 0.12 : 0.55; ctx.fillStyle = GFOSim.C.amber; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(r.X(-2 * b), r.Y(0)); ctx.lineTo(r.X(0), r.Y(hO)); ctx.lineTo(r.X(2 * b), r.Y(0)); ctx.fill(); ctx.globalAlpha = 1;
    D.text(ctx, '|O|² (gal)', r.X(0), r.Y(hO) - 24, GFOSim.C.amber, 11.5, 'center', 600);
    D.line(ctx, r.X(0), r.Y(0), r.X(0), r.Y(1.2), c.ink, 3); D.text(ctx, '|R|²', r.X(0) + 18, r.Y(1.15), c.ink, 11.5, 'left', 600);
    box(a - b, a + b, 0.75, GFOSim.C.laser, 'O·R* (mavhum)'); box(-a - b, -a + b, 0.75, GFOSim.C.violet, 'O*·R (haqiqiy)');
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> oğma tayanç tölqin obyekt spektrini ±α ga siljitadi. Gal hadi |O|² kengligi ±2B bölgani uçun hadlar ustma-ust tuşmasligi uçun α ≥ 3B kerak; tayanç tölqin juda kuçli bölsa gal hadi zaiflaşadi va α ≥ B yetarli. Eng yuqori çastota α + B yozuv materiali (yoki sensor) ajrata oliş qobiliyatini belgilaydi (13.4–13.5-bölimlar).');
});
