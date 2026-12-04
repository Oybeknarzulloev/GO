/* 17-bob: ekspozitsiya hisoblagiçi — I = P/S, t = E/I, V = 2√K/(1+K) */
GFOSim.register('bob-17', function (k) {
  const D = GFOSim.draw;
  const P = k.slider({ label: 'Lazer quvvati P', min: 1, max: 1000, log: true, value: 30, unit: 'mVt', fmt: v => GFOSim.fmt(v, v < 10 ? 1 : 0) });
  const fr = k.slider({ label: 'Plastinkaga yetib keladigan uliş', min: 5, max: 100, step: 1, value: 25, unit: '%', dec: 0 });
  const A = k.slider({ label: 'Yoritilgan yuza', min: 1, max: 2000, log: true, value: 120, unit: 'sm²', fmt: v => GFOSim.fmt(v, 0) });
  const S = k.slider({ label: 'Material sezgirligi (kerakli ekspozitsiya)', min: 1, max: 200000, log: true, value: 100, unit: 'mkJ/sm²', fmt: v => GFOSim.fmt(v, 0) });
  const K = k.slider({ label: 'Dastalar nisbati K = I_R/I_O', min: 1, max: 30, step: 0.5, value: 4, dec: 1 });
  const ro = k.readout([['I', 'Yoritilganlik'], ['t', 'Ekspozitsiya vaqti'], ['V', 'Polosalar körinuvçanligi V'], ['h', 'Tavsiya']]);
  const cv = k.canvas(300, { label: 'Namunaviy t_A–E egri çizigi va işçi nuqta' });
  const irr = () => P.get() * 1000 * fr.get() / 100 / A.get(); // mkVt/sm²
  function update() {
    const I = irr(), t = S.get() / I, kk = K.get(), V = 2 * Math.sqrt(kk) / (1 + kk);
    ro.set('I', GFOSim.fmt(I, I < 10 ? 2 : 1) + ' mkVt/sm²'); ro.set('t', t < 1 ? GFOSim.fmt(t * 1000, 0) + ' ms' : t < 120 ? GFOSim.fmt(t, 2) + ' s' : GFOSim.fmt(t / 60, 1) + ' min', t > 60 ? 'bad' : 'good');
    ro.set('V', GFOSim.fmt(V, 3));
    ro.set('h', t > 60 ? 'uzoq ekspozitsiya: barqarorlikka talab ortadi' : 'ekspozitsiya qisqa — tebranişlar xavfi kamayadi');
    cv.draw();
  }
  cv.draw = function () {
    const { ctx, w, h } = cv, c = GFOSim.colors(); D.clear(cv);
    const E0 = S.get(), kk = K.get(), V = 2 * Math.sqrt(kk) / (1 + kk);
    const tA = E => 0.9 / (1 + Math.pow(E / E0, 2.2)) + 0.05; // namunaviy egri çiziq
    const xs = [], ys = []; for (let i = 0; i <= 300; i++) { const E = i / 300 * 3 * E0; xs.push(E / E0); ys.push(tA(E)); }
    const r = GFOSim.plot(ctx, 56, 20, w - 76, h - 64, { x: [0, 3], y: [0, 1], series: [{ xs, ys, color: c.ink, w: 2 }], xt: [0, 1, 2, 3], xf: v => v === 0 ? '0' : v === 1 ? 'E₀' : GFOSim.fmt(v, 0) + 'E₀', yt: [0, 0.5, 1], xl: 'ekspozitsiya E', yl: 'amplituda ötkaziş koeffitsiyenti t_A' });
    const a = 1 - V, b = 1 + V; ctx.fillStyle = 'rgba(19,168,116,.18)'; ctx.fillRect(r.X(a), 20, r.X(b) - r.X(a), h - 64);
    D.dot(ctx, r.X(1), r.Y(tA(E0)), 5, GFOSim.C.hene); D.text(ctx, 'işçi nuqta', r.X(1) + 8, r.Y(tA(E0)) - 12, GFOSim.C.hene, 11.5, 'left', 600);
    D.text(ctx, 'interferension modulyatsiya ±V·E₀', r.X(1), 34, GFOSim.C.laser, 11.5, 'center', 600);
  };
  k.onChange(update); update();
  k.note('<b>Kuzatiş:</b> ekspozitsiya vaqti material sezgirligini yoritilganlikka bölişdan topiladi. Yuqori ajrata oliş qobiliyatli materiallar odatda kam sezgir, şuning uçun ekspozitsiya uzoq va barqarorlikka talab yuqori. Dastalar nisbati K kattalaşsa, modulyatsiya kiçrayadi va yoziş t_A–E egri çizigining çiziqli qismida qoladi (17.1–17.2-bölimlar). Egri çiziq namunaviy.');
});
