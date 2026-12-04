/* 9-bob: Sernike faza kontrasti — I ≈ 1 ± 2φ */
GFOSim.register('bob-09', function (k) {
  const D = GFOSim.draw, N = 128;
  const mode = k.seg({ label: 'Furye tekisligidagi element', value: 'plus', options: [['none', 'Oddiy mikroskop'], ['plus', 'π/2 faza plastinka'], ['minus', '−π/2 (manfiy kontrast)'], ['dark', 'Qora maydon']] });
  const ph = k.slider({ label: 'Obyektning maksimal fazasi φ_max', min: 0, max: 1.2, step: 0.01, value: 0.2, unit: 'rad', dec: 2 });
  const ro = k.readout([['c', 'Ölçangan nisbiy özgariş ΔI/I'], ['t', 'Nazariy 2φ_max'], ['n', 'Izoh']]);
  const cv = k.canvas(300, { label: 'Fazaviy obyekt va mikroskop tasviri' });
  const shape = new Float64Array(N * N);
  const cells = [[40, 44, 17, 12, 0.3], [84, 38, 14, 18, -0.5], [62, 86, 22, 15, 1.1], [98, 92, 9, 9, 0], [30, 96, 10, 14, 0.7]];
  for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { let v = 0; for (const [cx, cy, ax, ay, t] of cells) { const dx = ix - cx, dy = iy - cy, x = dx * Math.cos(t) + dy * Math.sin(t), y = -dx * Math.sin(t) + dy * Math.cos(t), r = (x / ax) ** 2 + (y / ay) ** 2; if (r < 1) v = Math.max(v, 1 - 0.55 * r); const rn = ((x / (ax * 0.32)) ** 2 + (y / (ay * 0.32)) ** 2); if (rn < 1) v = 1.25; } shape[iy * N + ix] = v; }
  let out, meas;
  function compute() {
    const pm = ph.get() / 1.25, re = new Float64Array(N * N), im = new Float64Array(N * N);
    for (let i = 0; i < N * N; i++) { const p = pm * shape[i]; re[i] = Math.cos(p); im[i] = Math.sin(p); }
    GFOSim.fft2(re, im, N, false);
    const m = mode.get(); // DC element (0,0)
    if (m === 'plus' || m === 'minus') { const s = m === 'plus' ? 1 : -1, r0 = re[0], i0 = im[0]; re[0] = -s * i0; im[0] = s * r0; } // ×e^{±jπ/2}
    else if (m === 'dark') { re[0] = 0; im[0] = 0; }
    GFOSim.fft2(re, im, N, true);
    out = new Float32Array(N * N); let mx = 0, mn = 1e9; for (let i = 0; i < N * N; i++) { out[i] = re[i] * re[i] + im[i] * im[i]; mx = Math.max(mx, out[i]); mn = Math.min(mn, out[i]); }
    const bg = out[2]; meas = m === 'dark' ? null : Math.max(Math.abs(mx - bg), Math.abs(bg - mn)) / bg;
  }
  function update() {
    compute();
    ro.set('c', meas == null ? 'fon qora, obyekt yoruğ' : GFOSim.fmt(meas * 100, 1) + ' %');
    ro.set('t', GFOSim.fmt(2 * ph.get() * 100, 1) + ' %');
    ro.set('n', mode.get() === 'none' ? 'fazaviy obyekt deyarli körinmaydi' : mode.get() === 'dark' ? 'intensivlik ∝ φ² (zaif)' : ph.get() > 0.5 ? 'φ katta: çiziqlilik buziladi' : 'I ≈ 1 ' + (mode.get() === 'plus' ? '+' : '−') + ' 2φ');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const side = Math.min(h - 46, (w - 50) / 2), pm = ph.get() / 1.25;
    const phase = new Float32Array(N * N); for (let i = 0; i < N * N; i++) phase[i] = pm * shape[i];
    GFOSim.paint(ctx, phase, N, 12, 12, side, side, { color: [120, 170, 255], min: 0, max: 1.25 });
    GFOSim.paint(ctx, out, N, side + 36, 12, side, side, { color: [235, 240, 236], min: 0, max: mode.get() === 'dark' ? Math.max(...out) : 2.2 });
    D.text(ctx, 'Obyekt fazasi φ(x, y)', 12, side + 28, c.ink2, 12, 'left', 600);
    D.text(ctx, 'Kuzatiladigan intensivlik', side + 36, side + 28, c.ink2, 12, 'left', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> şaffof obyekt yoruğlikni yutmaydi, faqat fazasini özgartiradi, şuning uçun oddiy mikroskopda körinmaydi (intensivlik hamma joyda 1). Nolinçi tartib fazasi π/2 ga siljitilganda faza intensivlikka aylanadi: I ≈ 1 + 2φ. φ_max ni oşirib, çiziqli yaqinlaşuv qayerda buzilişini köring (9.4-bölim).');
});
