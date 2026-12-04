/* 18-bob: tört qadamli faza siljitiş — φ = atan2(I₂−I₄, I₁−I₃), a_O·a_R = |(I₁−I₃)+j(I₂−I₄)|/4 */
GFOSim.register('bob-18', function (k) {
  const D = GFOSim.draw;
  const md = k.seg({ label: 'Kiriş', value: 'model', options: [['model', 'Model: φ va amplitudalar'], ['meas', 'Ölçangan intensivliklar']] });
  const ph = k.slider({ label: 'Obyekt fazasi φ_O', min: -180, max: 180, step: 1, value: 72, unit: '°', dec: 0 });
  const aO = k.slider({ label: 'Obyekt amplitudasi a_O', min: 0.1, max: 1.5, step: 0.01, value: 0.56, dec: 2 });
  const aR = k.slider({ label: 'Tayanç amplitudasi a_R', min: 0.1, max: 2, step: 0.01, value: 1.14, dec: 2 });
  const I = [2.0, 2.8, 1.2, 0.4].map((v, i) => k.slider({ label: `I${i + 1} (tayanç fazasi ${['0', 'π/2', 'π', '3π/2'][i]})`, min: 0, max: 5, step: 0.05, value: v, dec: 2 }));
  const ro = k.readout([['p', 'Tiklangan faza φ_O'], ['ar', 'a_O·a_R'], ['s', 'a_O² + a_R² = (I₁+I₃)/2'], ['am', 'a_R; a_O (a_R > a_O)']]);
  const cv = k.canvas(320, { label: 'Tört kadr intensivliklari va fazor' });
  function vals() {
    if (md.get() === 'meas') return I.map(s => s.get());
    const p = ph.get() * Math.PI / 180, A = aR.get() ** 2 + aO.get() ** 2, B = 2 * aR.get() * aO.get();
    return [0, 1, 2, 3].map(q => A + B * Math.cos(p - q * Math.PI / 2));
  }
  function update() {
    const meas = md.get() === 'meas'; [ph, aO, aR].forEach(s => s.el.style.display = meas ? 'none' : ''); I.forEach(s => s.el.style.display = meas ? '' : 'none');
    const v = vals(), p = Math.atan2(v[1] - v[3], v[0] - v[2]), prod = Math.hypot(v[0] - v[2], v[1] - v[3]) / 4, sum = (v[0] + v[2]) / 2;
    ro.set('p', GFOSim.fmt(p, 3) + ' rad (' + GFOSim.fmt(p * 180 / Math.PI, 1) + '°)'); ro.set('ar', GFOSim.fmt(prod, 3)); ro.set('s', GFOSim.fmt(sum, 3));
    const disc = sum * sum - 4 * prod * prod;
    if (disc >= 0) { const R2 = (sum + Math.sqrt(disc)) / 2, O2 = (sum - Math.sqrt(disc)) / 2; ro.set('am', GFOSim.fmt(Math.sqrt(R2), 3) + '; ' + GFOSim.fmt(Math.sqrt(Math.max(0, O2)), 3)); } else ro.set('am', 'ma’lumotlar mos emas', 'bad');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const v = vals(), mx = Math.max(5, ...v), bw = Math.min(60, (w * 0.5 - 60) / 4 - 14), base = h - 40;
    v.forEach((x, i) => { const bx = 40 + i * (bw + 18), bh = x / mx * (h - 90); ctx.fillStyle = GFOSim.C.laser; ctx.fillRect(bx, base - bh, bw, bh); D.text(ctx, 'I' + (i + 1), bx + bw / 2, base + 14, c.ink2, 12, 'center', 600); D.text(ctx, GFOSim.fmt(x, 2), bx + bw / 2, base - bh - 10, c.ink, 11.5, 'center'); });
    D.line(ctx, 30, base, 40 + 4 * (bw + 18), base, c.rule, 1);
    // fazor
    const cx = w * 0.75, cy = h / 2, R = Math.min(w * 0.2, h * 0.36), re = (v[0] - v[2]) / 4, im = (v[1] - v[3]) / 4, m = Math.hypot(re, im) || 1, sc = R / Math.max(m, 0.8);
    ctx.strokeStyle = c.rule; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); D.line(ctx, cx - R - 10, cy, cx + R + 10, cy, c.rule, 1); D.line(ctx, cx, cy - R - 10, cx, cy + R + 10, c.rule, 1);
    D.arrow(ctx, cx, cy, cx + re * sc, cy - im * sc, GFOSim.C.hene, 2.4);
    D.text(ctx, '(I₁−I₃) + j(I₂−I₄)', cx, cy + R + 22, c.ink2, 11.5, 'center', 600); D.text(ctx, 'Re', cx + R + 14, cy - 10, c.ink3, 11); D.text(ctx, 'Im', cx + 8, cy - R - 8, c.ink3, 11);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> tayanç fazasi 0, π/2, π, 3π/2 ga siljitilgan tört kadrdan doimiy had (a_O² + a_R²) ayirma orqali yöqoladi, qolgan ikki ayirma kompleks sonning haqiqiy va mavhum qismlarini beradi. «Ölçangan intensivliklar» rejimida 18-bob masalasidagi qiymatlar (2,0; 2,8; 1,2; 0,4) bilan javobni tekşiring (18.4-bölim).');
});
