/* 6-bob: ikki ölçamli Furye almaştirişi (TFA bilan) — 6.4-bölimdagi juftliklar */
GFOSim.register('bob-06', function (k) {
  const D = GFOSim.draw, N = 128, Lw = 4; // oyna 4 mm
  const shape = k.seg({ label: 'Funksiya', value: 'rect', options: [['rect', 'rect (kvadrat)'], ['circ', 'circ (doira)'], ['two', 'Ikki tirqiş'], ['cos', 'Sinusoidal panjara'], ['gauss', 'Gauss'], ['tri', 'Uçburçak']] });
  const a = k.slider({ label: 'Ölçam a', min: 0.15, max: 2.5, step: 0.05, value: 0.6, unit: 'mm', dec: 2 });
  const rot = k.slider({ label: 'Buriş burçagi', min: 0, max: 90, step: 1, value: 0, unit: '°', dec: 0 });
  const ro = k.readout([['df', 'Çastota qadami 1/L'], ['fm', 'Çastota oynasi ±1/(2Δx)'], ['z', 'Xarakterli çastota']]);
  const cv = k.canvas(330, { label: 'Funksiya va uning amplituda spektri' });
  const dx = Lw / N;
  function obj() {
    const re = new Float64Array(N * N), im = new Float64Array(N * N), A = a.get(), t = rot.get() * Math.PI / 180, ct = Math.cos(t), st = Math.sin(t);
    for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) {
      const x0 = (ix - N / 2) * dx, y0 = (iy - N / 2) * dx, x = x0 * ct + y0 * st, y = -x0 * st + y0 * ct; let v = 0;
      switch (shape.get()) {
        case 'rect': v = Math.abs(x) <= A / 2 && Math.abs(y) <= A / 2 ? 1 : 0; break;
        case 'circ': v = Math.hypot(x, y) <= A / 2 ? 1 : 0; break;
        case 'two': v = (Math.abs(Math.abs(x) - A / 2) <= A / 10) && Math.abs(y) <= A ? 1 : 0; break;
        case 'cos': v = Math.exp(-Math.PI * (x * x + y * y) / (1.6 * 1.6)) * (0.5 + 0.5 * Math.cos(2 * Math.PI * x / (A / 2))); break;
        case 'gauss': v = Math.exp(-Math.PI * (x * x + y * y) / (A * A)); break;
        case 'tri': v = (y >= -A / 2 && y <= A / 2 && Math.abs(x) <= (y + A / 2) / 2) ? 1 : 0; break;
      }
      re[iy * N + ix] = v;
    }
    return { re, im };
  }
  let O, S;
  function compute() {
    O = obj(); const re = Float64Array.from(O.re), im = new Float64Array(N * N);
    // markazlaştiriş uçun (-1)^(x+y)
    for (let i = 0; i < N * N; i++) if (((i % N) + Math.floor(i / N)) & 1) re[i] = -re[i];
    GFOSim.fft2(re, im, N, false);
    S = new Float32Array(N * N); let mx = 0; for (let i = 0; i < N * N; i++) { S[i] = re[i] * re[i] + im[i] * im[i]; if (S[i] > mx) mx = S[i]; }
    for (let i = 0; i < N * N; i++) S[i] = Math.log10(S[i] / mx + 1e-5);
  }
  function update() {
    compute();
    ro.set('df', GFOSim.fmt(1 / Lw, 2) + ' mm⁻¹'); ro.set('fm', '±' + GFOSim.fmt(1 / (2 * dx), 0) + ' mm⁻¹');
    const A = a.get(), sh = shape.get();
    ro.set('z', sh === 'rect' ? 'birinçi nol 1/a = ' + GFOSim.fmt(1 / A, 2) + ' mm⁻¹' : sh === 'circ' ? 'birinçi nol 1,22/a = ' + GFOSim.fmt(1.22 / A, 2) + ' mm⁻¹' : sh === 'cos' ? 'yon çöqqilar ±2/a = ±' + GFOSim.fmt(2 / A, 2) + ' mm⁻¹' : sh === 'gauss' ? 'spektr kengligi ~1/a = ' + GFOSim.fmt(1 / A, 2) + ' mm⁻¹' : sh === 'two' ? 'polosalar davri 1/a = ' + GFOSim.fmt(1 / A, 2) + ' mm⁻¹' : 'uçburçakning spektri 3 yönalişli');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const side = Math.min(h - 46, (w - 60) / 2);
    GFOSim.paint(ctx, Float32Array.from(O.re), N, 14, 14, side, side, { color: [235, 240, 236], max: 1, pixel: true });
    GFOSim.paint(ctx, S, N, side + 44, 14, side, side, { color: [61, 211, 158], min: -5, max: 0 });
    D.text(ctx, 'g(x, y), oyna 4×4 mm', 14, side + 30, c.ink2, 12, 'left', 600);
    D.text(ctx, 'lg|G(f_X, f_Y)|², ±16 mm⁻¹', side + 44, side + 30, c.ink2, 12, 'left', 600);
  };
  k.onChange(update); update();
  window.addEventListener('gfo-theme', () => cv.draw());
  k.note('<b>Kuzatiş:</b> funksiya qançalik tor bölsa, spektri şunçalik keng (masştab teoremasi). Kvadratning spektri ikki yönalişdagi sinc, doiraniki halqali Eyri funksiyasi; funksiya burilsa, spektr ham xuddi şunça burçakka buriladi. Sinusoidal panjara spektrda markaz va ikkita yon çöqqi beradi. Spektr logarifmik masştabda körsatilgan (6.3–6.4-bölimlar).');
});
