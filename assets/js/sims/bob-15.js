/* 15-bob: emulsiya içidagi interferension tekisliklar — Λ = λ/[2n sin(ψ/2)] */
GFOSim.register('bob-15', function (k) {
  const D = GFOSim.draw;
  const ty = k.seg({ label: 'Gologramma turi', value: 'refl', options: [['trans', 'Ötkazuvçi (bir tomondan)'], ['refl', 'Qaytaruvçi (qarama-qarşi)']] });
  const tO = k.slider({ label: 'Obyekt dastasi burçagi (muhit içida)', min: -60, max: 60, step: 1, value: 0, unit: '°', dec: 0 });
  const tR = k.slider({ label: 'Tayanç dastasi burçagi (muhit içida)', min: -60, max: 60, step: 1, value: 20, unit: '°', dec: 0 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 0.5, value: 532, unit: 'nm', dec: 1 });
  const n = k.slider({ label: 'Sindiriş körsatkiçi n', min: 1.45, max: 1.7, step: 0.01, value: 1.52, dec: 2 });
  const d = k.slider({ label: 'Emulsiya qalinligi d', min: 2, max: 20, step: 0.5, value: 7, unit: 'mkm', dec: 1 });
  const sh = k.slider({ label: 'Qalinlik özgarişi (qisqariş −, bökiş +)', min: -10, max: 10, step: 0.5, value: 0, unit: '%', dec: 1 });
  const ro = k.readout([['psi', 'Dastalar orasidagi burçak ψ'], ['L', 'Tekisliklar davri Λ'], ['tilt', 'Tekisliklarning sirtga qiyaligi'], ['N', 'Qalinlik böylab tekisliklar'], ['rec', 'Tiklanadigan rang (qaytaruvçi)']]);
  const cv = k.canvas(330, { label: 'Emulsiya kesimi va interferension tekisliklar' });
  function geo() {
    const a = tO.get() * Math.PI / 180, b = tR.get() * Math.PI / 180, refl = ty.get() === 'refl';
    const kO = [Math.sin(a), Math.cos(a)], kR = refl ? [Math.sin(b), -Math.cos(b)] : [Math.sin(b), Math.cos(b)];
    const K = [kO[0] - kR[0], kO[1] - kR[1]], Km = Math.hypot(K[0], K[1]);
    const L = lam.get() / (n.get() * Math.max(Km, 1e-6)); // nm
    const psi = Math.acos(Math.max(-1, Math.min(1, kO[0] * kR[0] + kO[1] * kR[1])));
    const tilt = Math.atan2(Math.abs(K[0]), Math.abs(K[1])) * 180 / Math.PI;
    return { kO, kR, K, L, psi, tilt, refl };
  }
  function update() {
    const g = geo();
    ro.set('psi', GFOSim.fmt(g.psi * 180 / Math.PI, 1) + '°'); ro.set('L', GFOSim.fmt(g.L, 0) + ' nm (' + GFOSim.fmt(1e6 / g.L, 0) + ' çiziq/mm)');
    ro.set('tilt', GFOSim.fmt(g.tilt, 1) + '°');
    const Kz = Math.abs(g.K[1]) * n.get() / lam.get(); ro.set('N', '≈ ' + Math.round(d.get() * 1000 * Kz));
    const lr = g.refl ? 2 * n.get() * g.L * Math.abs(g.K[1]) / Math.max(1e-6, Math.hypot(...g.K)) * (1 + sh.get() / 100) : null;
    ro.set('rec', g.refl ? GFOSim.fmt(lr, 0) + ' nm (normal yoritişda)' : '— (rang tanlovçanligi zaif)');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv); const g = geo();
    const x0 = w * 0.3, x1 = w * 0.92, y0 = h * 0.28, y1 = h * 0.78; // emulsiya kesimi (kattalaştirilgan)
    ctx.fillStyle = c.paper2; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = c.ink; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const [cr, cg, cb] = GFOSim.wavelengthToRGB(lam.get()), col = `rgb(${cr},${cg},${cb})`;
    // tekisliklar: K ga perpendikulyar, kattalaştirilgan davr bilan
    const Kx = g.K[0], Kz = g.K[1], Km = Math.hypot(Kx, Kz) || 1, ux = Kx / Km, uz = Kz / Km, sp = 13;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 2.2;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0);
    for (let m = -60; m <= 60; m++) { const px = cx + ux * m * sp, py = cy + uz * m * sp; ctx.beginPath(); ctx.moveTo(px - uz * R, py + ux * R); ctx.lineTo(px + uz * R, py - ux * R); ctx.stroke(); }
    ctx.restore();
    D.text(ctx, 'emulsiya (masştabsiz, davr kattalaştirilgan)', x0, y1 + 16, c.ink3, 11);
    const arr = (kv, lab, color) => { const L = 90, ex = x0 + 40 + (x1 - x0) * 0.3, ey = y0 + (kv[1] > 0 ? 0 : (y1 - y0)); const sx = ex - kv[0] * L, sy = ey - kv[1] * L; D.arrow(ctx, sx, sy, ex, ey, color, 2.4); D.text(ctx, lab, sx, sy + (kv[1] > 0 ? -10 : 12), color, 11.5, 'center', 600); };
    arr(g.kO, 'obyekt', GFOSim.C.hene); arr(g.kR, 'tayanç', GFOSim.C.laser);
    D.text(ctx, g.refl ? 'Qaytaruvçi: tekisliklar sirtga deyarli parallel' : 'Ötkazuvçi: tekisliklar sirtga deyarli perpendikulyar', 14, 22, c.ink2, 12.5, 'left', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> dastalar bir tomondan tuşganda tekisliklar sirtga qiya yoki tik joylaşadi, qarama-qarşi tomondan tuşganda esa sirtga deyarli parallel va davri ≈ λ/(2n). Qaytaruvçi gologramma qalinligi bökkan yoki qisqargan bölsa, tiklanadigan rang mos ravişda uzun yoki qisqa tölqinlar tomon siljiydi (15.2, 15.4-bölimlar).');
});
