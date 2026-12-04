/* 5-bob: vaqt böyiça kogerentlik — L_c ≈ λ²/Δλ; ikki modali lazer (5.6) */
GFOSim.register('bob-05', function (k) {
  const D = GFOSim.draw;
  const sp = k.seg({ label: 'Manba spektri', value: 'g', options: [['g', 'Gauss çizigi'], ['two', 'Ikki modali lazer']] });
  const lam = k.slider({ label: 'Markaziy tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 532, unit: 'nm', dec: 0 });
  const dl = k.slider({ label: 'Spektr kengligi Δλ', min: 0.0005, max: 30, log: true, value: 0.01, unit: 'nm', fmt: v => GFOSim.fmt(v, v < 0.01 ? 4 : 3) });
  const Lr = k.slider({ label: 'Rezonator uzunligi L', min: 5, max: 100, step: 1, value: 25, unit: 'sm', dec: 0 });
  const dL = k.slider({ label: 'Yöllar farqi ΔL', min: 0.001, max: 3000, log: true, value: 5, unit: 'mm', fmt: v => GFOSim.fmt(v, v < 1 ? 3 : 1) });
  const ro = k.readout([['Lc', 'Kogerentlik uzunligi L_c'], ['tc', 'Kogerentlik vaqti τ_c'], ['V', 'Körinuvçanlik V(ΔL)']]);
  const cv = k.canvas(330, { label: 'Körinuvçanlikning yöllar farqiga boğliqligi' });
  const Lc = () => (lam.get() * 1e-6) ** 2 / (dl.get() * 1e-6); // mm
  const V = x => sp.get() === 'g' ? Math.exp(-((Math.PI * x / Lc()) ** 2) / (4 * Math.LN2)) : Math.abs(Math.cos(Math.PI * x / (2 * Lr.get() * 10)));
  function update() {
    const two = sp.get() === 'two'; dl.el.style.display = two ? 'none' : ''; Lr.el.style.display = two ? '' : 'none';
    ro.set('Lc', two ? 'davriy: 0 lar ΔL = L, 3L, 5L… da' : GFOSim.fmt(Lc(), Lc() < 1 ? 4 : 2) + ' mm');
    ro.set('tc', two ? '—' : GFOSim.fmt(Lc() * 1e-3 / 3e8 * 1e12, 2) + ' ps');
    const v = V(dL.get()); ro.set('V', GFOSim.fmt(v, 3), v > 0.7 ? 'good' : v < 0.2 ? 'bad' : '');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const two = sp.get() === 'two', xmax = two ? 4.2 * Lr.get() * 10 : Math.max(3 * Lc(), dL.get() * 1.2);
    const xs = [], ys = []; for (let i = 0; i <= 600; i++) { const x = i / 600 * xmax; xs.push(x); ys.push(V(x)); }
    const r = GFOSim.plot(ctx, 56, 22, w - 80, h - 150, { x: [0, xmax], y: [0, 1.05], series: [{ xs, ys, color: GFOSim.C.laser, w: 2.2 }], xt: [0, xmax / 2, xmax], xf: v => GFOSim.fmt(v, v < 10 ? 2 : 0) + ' mm', yt: [0, 0.5, 1], yl: 'V' });
    const x = Math.min(dL.get(), xmax); D.line(ctx, r.X(x), 22, r.X(x), h - 128, GFOSim.C.hene, 1.6, [5, 4]); D.dot(ctx, r.X(x), r.Y(V(x)), 4.5, GFOSim.C.hene);
    // polosalar
    const v = V(dL.get()), [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get()), y0 = h - 78, pw = w - 80;
    for (let i = 0; i < pw; i++) { const I = 0.5 * (1 + v * Math.cos(2 * Math.PI * i / 22)); ctx.fillStyle = `rgb(${cr * I | 0},${cg * I | 0},${cb * I | 0})`; ctx.fillRect(56 + i, y0, 1, 52); }
    D.text(ctx, 'Shu yöllar farqida kuzatiladigan polosalar', 56, y0 - 10, c.ink3, 11.5);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> yöllar farqi kogerentlik uzunligidan oşganda polosalar yöqoladi, şuning uçun golografik sxemada obyekt va tayanç dastalari yöllari tenglaştiriladi va obyekt çuqurligi L_c dan kiçik bölişi kerak. Ikki modali lazerda körinuvçanlik davriy: L, 3L, 5L yöllar farqlarida nolga tuşadi (5.2-bölim, 5.4-bölim).');
});
