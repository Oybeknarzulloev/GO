/* 2-bob: Gauss dastasi — (2.x) z_R = πw0²/λ, w(z), R(z), θ0 = λ/(πw0) */
GFOSim.register('bob-02', function (k) {
  const D = GFOSim.draw;
  const w0 = k.slider({ label: 'Bel radiusi w₀', min: 0.05, max: 3, step: 0.01, value: 1, unit: 'mm', dec: 2 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 400, max: 1064, step: 1, value: 532, unit: 'nm', dec: 0 });
  const zz = k.slider({ label: 'Kuzatiş masofasi z', min: 0, max: 30, step: 0.05, value: 5, unit: 'm', dec: 2 });
  const ro = k.readout([['zR', 'Reley masofasi z_R'], ['th', 'Tarqaliş burçagi θ₀'], ['w', 'Dasta radiusi w(z)'], ['R', 'Egrilik radiusi R(z)']]);
  const cv = k.canvas(330, { label: 'Gauss dastasining konturi' });
  const P = () => { const l = lam.get() * 1e-9, w = w0.get() * 1e-3, zR = Math.PI * w * w / l; return { l, w, zR }; };
  const wz = (z, p) => p.w * Math.sqrt(1 + (z / p.zR) ** 2);
  function update() {
    const p = P(), z = zz.get();
    ro.set('zR', GFOSim.fmt(p.zR, p.zR < 1 ? 3 : 2) + ' m');
    ro.set('th', GFOSim.fmt(p.l / (Math.PI * p.w) * 1e3, 3) + ' mrad');
    ro.set('w', GFOSim.fmt(wz(z, p) * 1e3, 3) + ' mm');
    ro.set('R', z === 0 ? '∞ (yassi front)' : GFOSim.fmt(z * (1 + (p.zR / z) ** 2), 2) + ' m');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv); const p = P();
    const zmax = Math.max(zz.get() * 1.15, 3 * p.zR), wmax = wz(zmax, p) * 1.15;
    const x0 = 50, y0 = 24, pw = w - 70, ph = h - 70;
    const X = z => x0 + z / zmax * pw, Y = r => y0 + ph / 2 - r / wmax * (ph / 2);
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get());
    ctx.fillStyle = `rgba(${cr},${cg},${cb},0.18)`; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const z = i / 200 * zmax; ctx.lineTo(X(z), Y(wz(z, p))); }
    for (let i = 200; i >= 0; i--) { const z = i / 200 * zmax; ctx.lineTo(X(z), Y(-wz(z, p))); }
    ctx.fill();
    ctx.strokeStyle = `rgb(${cr},${cg},${cb})`; ctx.lineWidth = 2;
    [1, -1].forEach(sg => { ctx.beginPath(); for (let i = 0; i <= 200; i++) { const z = i / 200 * zmax; i ? ctx.lineTo(X(z), Y(sg * wz(z, p))) : ctx.moveTo(X(z), Y(sg * wz(z, p))); } ctx.stroke(); });
    D.line(ctx, x0, Y(0), x0 + pw, Y(0), c.ink3, 1, [4, 4]);
    // asimptotalar
    const th = p.l / (Math.PI * p.w); D.line(ctx, X(0), Y(0), X(zmax), Y(th * zmax), c.ink3, 1, [2, 4]); D.line(ctx, X(0), Y(0), X(zmax), Y(-th * zmax), c.ink3, 1, [2, 4]);
    // z_R
    if (p.zR < zmax) { D.line(ctx, X(p.zR), y0, X(p.zR), y0 + ph, GFOSim.C.violet, 1, [5, 4]); D.text(ctx, 'z_R', X(p.zR) + 4, y0 + 10, GFOSim.C.violet, 12, 'left', 600); }
    // kuzatiş tekisligi
    const z = zz.get(); D.line(ctx, X(z), Y(wz(z, p)), X(z), Y(-wz(z, p)), c.ink, 2.4);
    D.text(ctx, 'z', X(z), y0 + ph + 14, c.ink, 12, 'center', 700);
    // egrilik yoyi
    if (z > 0) { const R = z * (1 + (p.zR / z) ** 2), Rp = R / zmax * pw; const ang = Math.asin(Math.min(1, (ph / 2 * 0.8) / Rp)); ctx.strokeStyle = GFOSim.C.hene; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(X(z) - Rp, Y(0), Rp, -ang, ang); ctx.stroke(); }
    D.text(ctx, '0', x0, y0 + ph + 14, c.ink3, 11, 'center'); D.text(ctx, GFOSim.fmt(zmax, 2) + ' m', x0 + pw, y0 + ph + 14, c.ink3, 11, 'right');
    D.text(ctx, '±' + GFOSim.fmt(wmax * 1e3, 2) + ' mm', x0 - 6, y0 + 6, c.ink3, 11, 'right');
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> z_R gaça dasta deyarli parallel (radiusi √2 martagaça ösadi), undan keyin konus şaklida θ₀ = λ/(πw₀) burçak bilan kengayadi. Qizil yoy — tölqin frontining egriligi: R(z) z = z_R da eng kiçik bölib, belda ham, uzoqda ham katta. Bel kiçraytirilsa, tarqaliş burçagi ösadi (2.9-bölim).');
});
