/* 14-bob: tasvir joylaşuvi — 1/z_i = 1/z_p ∓ μ/z_r ± μ/z_o, μ = λ₂/λ₁; M_t = |μ z_i / z_o|, M_a = M_t²/μ */
GFOSim.register('bob-14', function (k) {
  const D = GFOSim.draw;
  const zo = k.slider({ label: 'Obyekt nuqtasi z_o', min: -500, max: -20, step: 5, value: -150, unit: 'mm', dec: 0 });
  const rt = k.seg({ label: 'Tayanç tölqin', value: 'pl', options: [['pl', 'Yassi'], ['sp', 'Sferik']] });
  const zr = k.slider({ label: 'Tayanç manba z_r', min: -2000, max: -100, step: 10, value: -500, unit: 'mm', dec: 0 });
  const pt = k.seg({ label: 'Tiklovçi tölqin', value: 'pl', options: [['pl', 'Yassi'], ['sp', 'Sferik']] });
  const zp = k.slider({ label: 'Tiklovçi manba z_p', min: -2000, max: -100, step: 10, value: -1000, unit: 'mm', dec: 0 });
  const l1 = k.slider({ label: 'Yoziş tölqin uzunligi λ₁', min: 405, max: 680, step: 0.1, value: 514.5, unit: 'nm', dec: 1 });
  const l2 = k.slider({ label: 'Tiklaş tölqin uzunligi λ₂', min: 405, max: 680, step: 0.1, value: 632.8, unit: 'nm', dec: 1 });
  const ro = k.readout([['p', 'Asosiy tasvir z_i'], ['pt', 'Turi'], ['m', 'M_t; M_a'], ['c', 'Qöşma tasvir z_i'], ['ct', 'Turi']]);
  const cv = k.canvas(300, { label: 'Manbalar va tasvirlar joylaşuvi' });
  function calc() {
    const mu = l2.get() / l1.get(), iz = v => (v === 0 ? 0 : 1 / v);
    const izr = rt.get() === 'pl' ? 0 : iz(zr.get()), izp = pt.get() === 'pl' ? 0 : iz(zp.get()), izo = iz(zo.get());
    const ip = izp - mu * izr + mu * izo, ic = izp + mu * izr - mu * izo;
    const zi = ip === 0 ? Infinity : 1 / ip, zc = ic === 0 ? Infinity : 1 / ic;
    const Mt = Math.abs(mu * zi / zo.get()), Mc = Math.abs(mu * zc / zo.get());
    return { mu, zi, zc, Mt, Ma: Mt * Mt / mu, Mc };
  }
  const typ = z => !isFinite(z) ? 'cheksizlikda' : z < 0 ? 'mavhum (gologramma ortida)' : 'haqiqiy (kuzatuvçi tomonda)';
  function update() {
    zr.el.style.display = rt.get() === 'sp' ? '' : 'none'; zp.el.style.display = pt.get() === 'sp' ? '' : 'none';
    const r = calc();
    ro.set('p', isFinite(r.zi) ? GFOSim.fmt(r.zi, 1) + ' mm' : '∞'); ro.set('pt', typ(r.zi));
    ro.set('m', GFOSim.fmt(r.Mt, 3) + '; ' + GFOSim.fmt(r.Ma, 3));
    ro.set('c', isFinite(r.zc) ? GFOSim.fmt(r.zc, 1) + ' mm' : '∞'); ro.set('ct', typ(r.zc));
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv); const r = calc();
    const vals = [zo.get(), r.zi, r.zc, rt.get() === 'sp' ? zr.get() : null, pt.get() === 'sp' ? zp.get() : null].filter(v => v != null && isFinite(v));
    const Z = Math.min(2500, Math.max(200, ...vals.map(Math.abs)) * 1.15), X = z => w / 2 + z / Z * (w / 2 - 30), cy = h / 2 + 10;
    D.line(ctx, 20, cy, w - 20, cy, c.rule, 1); D.line(ctx, X(0), 30, X(0), h - 30, c.ink, 4); D.text(ctx, 'gologramma (z = 0)', X(0), h - 14, c.ink3, 11, 'center');
    const mark = (z, col, lab, up) => { if (!isFinite(z) || Math.abs(z) > Z) { D.text(ctx, lab + ' → ∞', z > 0 ? w - 60 : 60, cy + (up ? -40 : 40), col, 11.5, 'center', 600); return; } D.dot(ctx, X(z), cy, 6, col); D.line(ctx, X(z), cy, X(z), cy + (up ? -28 : 28), col, 1); D.text(ctx, lab, X(z), cy + (up ? -38 : 40), col, 11.5, 'center', 600); };
    mark(zo.get(), c.ink2, 'obyekt', true);
    if (rt.get() === 'sp') mark(zr.get(), c.ink3, 'R manba', false);
    if (pt.get() === 'sp') mark(zp.get(), c.ink3, 'B manba', true);
    mark(r.zi, GFOSim.C.laser, 'asosiy tasvir', false); mark(r.zc, GFOSim.C.violet, 'qöşma tasvir', true);
    D.text(ctx, '← kuzatuvçidan uzoq', 24, 20, c.ink3, 11); D.text(ctx, 'kuzatuvçi tomoni →', w - 24, 20, c.ink3, 11, 'right');
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> gologramma xuddi şu tayanç tölqin bilan va xuddi şu tölqin uzunligida tiklansa (μ = 1), asosiy tasvir obyekt turgan joyda, kattalaştiriş 1 ga teng. Tölqin uzunligi özgarsa, tasvir siljiydi va böylama kattalaştiriş M_a = M_t²/μ köndalangdan farq qiladi — tasvir çuqurlik böyiça buziladi (14.3-bölim).');
});
