/* 21-bob: SLM — θ_max = arcsin[λ/(2Δx)], θ_view = 2θ_max, w·Δθ ≈ Nλ, köriş oynasi w = λd/Δx */
GFOSim.register('bob-21', function (k) {
  const D = GFOSim.draw;
  const px = k.slider({ label: 'Piksel qadami Δx', min: 0.5, max: 30, step: 0.1, value: 8, unit: 'mkm', dec: 1 });
  const lam = k.slider({ label: 'Tölqin uzunligi λ', min: 405, max: 680, step: 1, value: 532, unit: 'nm', dec: 0 });
  const N = k.slider({ label: 'Gorizontal piksellar soni N', min: 1000, max: 16000, step: 20, value: 1920, dec: 0, fmt: v => String(Math.round(v)) });
  const eb = k.slider({ label: 'Köz oynasi w (közga yaqin displey)', min: 1, max: 20, step: 0.5, value: 5, unit: 'mm', dec: 1 });
  const dd = k.slider({ label: 'Köriş oynasigaça masofa d', min: 0.3, max: 3, step: 0.05, value: 1.5, unit: 'm', dec: 2 });
  const ro = k.readout([['tm', 'Maksimal difraksiya burçagi'], ['tv', 'Köriş burçagi θ_view'], ['W', 'SLM kengligi N·Δx'], ['fov', 'Köriş maydoni Δθ ≈ Nλ/w'], ['vw', 'Köriş oynasi λd/Δx']]);
  const cv = k.canvas(320, { label: 'Köriş burçagining piksel qadamiga boğliqligi' });
  const tv = d => { const s = lam.get() * 1e-3 / (2 * d); return s >= 1 ? 180 : 2 * Math.asin(s) * 180 / Math.PI; };
  function update() {
    const s = lam.get() * 1e-3 / (2 * px.get());
    ro.set('tm', s >= 1 ? '90°' : GFOSim.fmt(Math.asin(s) * 180 / Math.PI, 2) + '°'); ro.set('tv', GFOSim.fmt(tv(px.get()), 2) + '°');
    ro.set('W', GFOSim.fmt(N.get() * px.get() / 1000, 1) + ' mm');
    const fov = N.get() * lam.get() * 1e-6 / eb.get(); ro.set('fov', GFOSim.fmt(fov, 3) + ' rad ≈ ' + GFOSim.fmt(fov * 180 / Math.PI, 1) + '°');
    ro.set('vw', GFOSim.fmt(lam.get() * 1e-6 * dd.get() * 1000 / (px.get() * 1e-3), 1) + ' mm');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const xs = [], ys = []; for (let i = 0; i <= 300; i++) { const d = 0.5 + i / 300 * 29.5; xs.push(d); ys.push(tv(d)); }
    const r = GFOSim.plot(ctx, 52, 20, w * 0.58 - 60, h - 64, { x: [0.5, 30], y: [0, 70], series: [{ xs, ys, color: GFOSim.C.laser, w: 2.2 }], xt: [1, 10, 20, 30], yt: [0, 20, 40, 60], yf: v => v + '°', xl: 'Δx, mkm', yl: 'θ_view' });
    D.dot(ctx, r.X(px.get()), r.Y(Math.min(70, tv(px.get()))), 5, GFOSim.C.hene);
    // sxema: SLM va difraksiya konusi
    const sx = w * 0.62, cy = h / 2, a = Math.min(80, tv(px.get())) * Math.PI / 360, L = w - sx - 40;
    D.line(ctx, sx, cy - 70, sx, cy + 70, c.ink, 5); D.text(ctx, 'SLM', sx, cy + 88, c.ink2, 11.5, 'center', 600);
    ctx.fillStyle = 'rgba(19,168,116,.18)'; ctx.beginPath(); ctx.moveTo(sx, cy); ctx.lineTo(sx + L, cy - L * Math.tan(a)); ctx.lineTo(sx + L, cy + L * Math.tan(a)); ctx.fill();
    D.line(ctx, sx, cy, sx + L, cy - L * Math.tan(a), GFOSim.C.laser, 1.5); D.line(ctx, sx, cy, sx + L, cy + L * Math.tan(a), GFOSim.C.laser, 1.5);
    D.eye(ctx, sx + L + 14, cy, 9, c.ink, 0); D.text(ctx, 'θ_view', sx + 46, cy - 8, GFOSim.C.laser, 12, 'left', 700);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> piksel qadami 8 mkm bölganda köriş burçagi bor-yöği ≈3,8°, şuning uçun ikkala köz bilan bir vaqtda körib bölmaydi. Önlab gradus uçun ≈1 mkm qadam kerak, bu esa milliardlab piksel demakdir (fazo-kenglik köpaytmasi muammosi). Közga yaqin displeyda köriş maydoni va köz oynasi köpaytmasi Nλ bilan çeklangan (21.3, 21.7-bölimlar).');
});
