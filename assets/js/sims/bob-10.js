/* 10-bob: örama — siljişga invariant çiziqli tizimning çiqişi */
GFOSim.register('bob-10', function (k) {
  const D = GFOSim.draw;
  const gin = k.seg({ label: 'Kiriş g₁(ξ)', value: 'two', options: [['two', 'Ikki impuls'], ['rect', 'Töğri burçak'], ['tri', 'Uçburçak']] });
  const hk = k.seg({ label: 'Impuls javob h(x)', value: 'exp', options: [['exp', 'Eksponenta'], ['rect', 'Töğri burçak'], ['gauss', 'Gauss']] });
  const x0 = k.slider({ label: 'Çiqiş nuqtasi x', min: -2, max: 5, step: 0.01, value: 0.2, dec: 2 });
  const ro = k.readout([['g', 'g₂(x) = ∫g₁(ξ)h(x−ξ)dξ'], ['a', 'h ning yuzasi']]);
  const cv = k.canvas(390, { label: 'Örama hosil bölişi' });
  const g1 = x => gin.get() === 'two' ? ((x >= -1 && x <= 0) ? 1 : 0) + ((x >= 1.5 && x <= 2) ? 0.6 : 0) : gin.get() === 'rect' ? (x >= -1 && x <= 1 ? 1 : 0) : (x >= -1 && x <= 1 ? 1 - Math.abs(x) : 0);
  const h = x => hk.get() === 'exp' ? (x >= 0 ? Math.exp(-x / 0.6) / 0.6 : 0) : hk.get() === 'rect' ? (Math.abs(x) <= 0.25 ? 2 : 0) : Math.exp(-x * x / (2 * 0.09)) / Math.sqrt(2 * Math.PI * 0.09);
  const dxi = 0.005, XI = []; for (let x = -3; x <= 6; x += dxi) XI.push(x);
  const g2 = x => { let s = 0; for (const xi of XI) s += g1(xi) * h(x - xi); return s * dxi; };
  function update() { ro.set('g', GFOSim.fmt(g2(x0.get()), 3)); ro.set('a', '1 (normallaştirilgan)'); cv.draw(); }
  cv.draw = function () {
    const { ctx, w, h: H } = cv, c = GFOSim.colors(); D.clear(cv);
    const xs = XI.filter((_, i) => i % 2 === 0), X0 = x0.get();
    const prod = xs.map(x => g1(x) * h(X0 - x));
    const ph = (H - 80) / 2;
    const r1 = GFOSim.plot(ctx, 48, 18, w - 66, ph, { x: [-2.5, 5], y: [0, 2.1], series: [{ xs, ys: xs.map(g1), color: GFOSim.C.violet, w: 2 }, { xs, ys: xs.map(x => h(X0 - x)), color: GFOSim.C.hene, w: 1.8 }], xt: [-2, 0, 2, 4], yt: [0, 1, 2], yl: 'g₁(ξ) va h(x − ξ)' });
    ctx.save(); ctx.fillStyle = 'rgba(19,168,116,.35)'; ctx.beginPath(); ctx.moveTo(r1.X(xs[0]), r1.Y(0)); xs.forEach((x, i) => ctx.lineTo(r1.X(x), r1.Y(Math.min(2.1, prod[i])))); ctx.lineTo(r1.X(xs[xs.length - 1]), r1.Y(0)); ctx.fill(); ctx.restore();
    D.line(ctx, r1.X(X0), 18, r1.X(X0), 18 + ph, c.ink3, 1, [3, 3]);
    const outx = xs.filter(x => x <= X0), outy = outx.filter((_, i) => i % 4 === 0).map(g2), ox = outx.filter((_, i) => i % 4 === 0);
    const all = xs.filter((_, i) => i % 6 === 0);
    const r2 = GFOSim.plot(ctx, 48, 50 + ph, w - 66, ph, { x: [-2.5, 5], y: [0, 1.05], series: [{ xs: all, ys: all.map(g2), color: c.rule, w: 1.2, dash: [4, 4] }, { xs: ox, ys: outy, color: GFOSim.C.laser, w: 2.4 }], xt: [-2, 0, 2, 4], yt: [0, 0.5, 1], yl: 'g₂(x)', xl: 'x' });
    D.dot(ctx, r2.X(X0), r2.Y(g2(X0)), 4.5, GFOSim.C.laser);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> çiqişning x nuqtadagi qiymati — kiriş va akslantirilgan, x ga siljitilgan impuls javob köpaytmasining yuzasi (yaşil soha). Eksponensial impuls javob signalni «oqizadi»: tor impulslar keng va asimmetrik bölib qoladi. Siljişga invariant tizimda impuls javob şakli x ga boğliq emas (10.2-bölim, 10.1-rasm).');
});
