/* Simulyatsiyalar uçun umumiy vositalar: boşqaruv elementlari, çiziş, TFA (FFT), xaritalar va grafiklar. */
(function () {
  'use strict';
  const REG = {};
  const fmt = (x, d = 2) => {
    if (!isFinite(x)) return '∞';
    const a = Math.abs(x);
    let s;
    if (a !== 0 && (a >= 1e6 || a < 1e-3)) {
      const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e);
      const sup = String(e).replace(/-/g, '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
      s = m.toFixed(d).replace('.', ',') + '·10' + sup;
    } else s = x.toFixed(d).replace('.', ',');
    return s.replace(/^-/, '−');
  };
  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const g = n => cs.getPropertyValue(n).trim();
    return { ink: g('--ink'), ink2: g('--ink-2'), ink3: g('--ink-3'), rule: g('--rule'), paper: g('--paper'), paper2: g('--paper-2'),
      cyan: g('--cyan'), red: g('--red'), ok: g('--ok'), warn: g('--warn'), L: '#E0102F', R: '#00A3B1',
      dark: document.documentElement.dataset.theme === 'dark' };
  }
  function seedFromUser(salt) {
    const u = window.GFO && window.GFO.user.get();
    const s = (u ? u.id : 'mehmon') + '|' + salt;
    let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  function build(section, fn) {
    const mount = section.querySelector('.sim-mount');
    mount.innerHTML = '<div class="sim-body"><div class="sim-stage"></div><div class="sim-ctrl"></div></div><div class="sim-foot"></div>';
    const stage = mount.querySelector('.sim-stage'), ctrl = mount.querySelector('.sim-ctrl'), foot = mount.querySelector('.sim-foot');
    const listeners = [];
    const changed = () => listeners.forEach(f => f());
    const kit = {
      fmt, colors, rng, seedFromUser, stage, ctrl, foot,
      onChange(f) { listeners.push(f); },
      canvas(h = 360, opts = {}) {
        const c = document.createElement('canvas');
        c.setAttribute('role', 'img'); c.setAttribute('aria-label', opts.label || 'Simulyatsiya tasviri');
        stage.style.minHeight = h + 'px';
        stage.appendChild(c);
        const ctx = c.getContext('2d');
        const obj = { c, ctx, w: 0, h, draw: null, dpr: 1 };
        function size() {
          const w = Math.max(260, stage.clientWidth);
          const hh = opts.aspect ? Math.round(w * opts.aspect) : h;
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          c.width = Math.round(w * dpr); c.height = Math.round(hh * dpr); c.style.height = hh + 'px';
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          obj.w = w; obj.h = hh; obj.dpr = dpr;
          if (obj.draw) obj.draw();
        }
        obj.size = size;
        new ResizeObserver(() => size()).observe(stage);
        window.addEventListener('gfo-theme', () => obj.draw && obj.draw());
        setTimeout(size, 0);
        return obj;
      },
      slider(o) {
        const id = 'c' + Math.random().toString(36).slice(2, 8);
        const d = document.createElement('div'); d.className = 'ctl';
        d.innerHTML = `<label class="lab" for="${id}"><span>${o.label}</span><output></output></label><input id="${id}" type="range" min="${o.min}" max="${o.max}" step="${o.step || 'any'}">`;
        const inp = d.querySelector('input'), out = d.querySelector('output');
        const toV = s => o.log ? Math.pow(10, +s) : +s;
        const fromV = v => o.log ? Math.log10(v) : v;
        if (o.log) { inp.min = Math.log10(o.min); inp.max = Math.log10(o.max); inp.step = 'any'; }
        inp.value = fromV(o.value);
        const show = () => { out.textContent = (o.fmt ? o.fmt(toV(inp.value)) : fmt(toV(inp.value), o.dec != null ? o.dec : 1)) + (o.unit ? ' ' + o.unit : ''); };
        inp.addEventListener('input', () => { show(); changed(); });
        show(); ctrl.appendChild(d);
        return { get: () => toV(inp.value), set(v) { inp.value = fromV(v); show(); }, el: d };
      },
      seg(o) {
        const d = document.createElement('div'); d.className = 'ctl';
        d.innerHTML = (o.label ? `<span class="lab"><span>${o.label}</span></span>` : '') + '<div class="seg" role="group"></div>';
        const g = d.querySelector('.seg'); let val = o.value;
        o.options.forEach(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset.v = v; b.setAttribute('aria-pressed', v === val); b.onclick = () => { val = v; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === String(v))); changed(); }; g.appendChild(b); });
        ctrl.appendChild(d);
        return { get: () => val, el: d };
      },
      readout(rows) {
        const d = document.createElement('div'); d.className = 'readout';
        const map = {};
        rows.forEach(([k, label]) => { const r = document.createElement('div'); r.innerHTML = `<span>${label}</span><b></b>`; d.appendChild(r); map[k] = r.querySelector('b'); });
        ctrl.appendChild(d);
        return { set(k, v, cls) { map[k].textContent = v; map[k].className = cls || ''; } };
      },
      note(html) { foot.innerHTML = html; },
      raf(fn) { let on = true, last = performance.now(); const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }); let vis = true; io.observe(stage);
        function loop(t) { if (!on) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; if (vis) fn(dt, t / 1000); requestAnimationFrame(loop); } requestAnimationFrame(loop); return () => { on = false; }; }
    };
    fn(kit);
  }

  /* drawing helpers */
  const draw = {
    line(ctx, x1, y1, x2, y2, col, w = 1.5, dash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
    dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); },
    text(ctx, s, x, y, col, size = 12.5, align = 'left', weight = 500) { ctx.fillStyle = col; ctx.font = `${weight} ${size}px 'IBM Plex Sans', system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); },
    eye(ctx, x, y, r, col, dir = -Math.PI / 2) { ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + Math.cos(dir) * r * .45, y + Math.sin(dir) * r * .45, r * .42, 0, 7); ctx.fill(); ctx.restore(); },
    arrow(ctx, x1, y1, x2, y2, col, w = 1.5) { const a = Math.atan2(y2 - y1, x2 - x1); draw.line(ctx, x1, y1, x2, y2, col, w); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(a - .4), y2 - 8 * Math.sin(a - .4)); ctx.lineTo(x2 - 8 * Math.cos(a + .4), y2 - 8 * Math.sin(a + .4)); ctx.fill(); },
    dim(ctx, x1, y, x2, label, col) { draw.line(ctx, x1, y, x2, y, col, 1); draw.line(ctx, x1, y - 4, x1, y + 4, col, 1); draw.line(ctx, x2, y - 4, x2, y + 4, col, 1); draw.text(ctx, label, (x1 + x2) / 2, y - 9, col, 11.5, 'center'); },
    clear(cv) { const k = colors(); cv.ctx.fillStyle = k.paper; cv.ctx.fillRect(0, 0, cv.w, cv.h); }
  };
  function wavelengthToRGB(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else r = 1;
    const f = nm < 420 ? .3 + .7 * (nm - 380) / 40 : nm > 700 ? .3 + .7 * (780 - nm) / 80 : 1;
    return [Math.round(255 * Math.pow(r * f, .8)), Math.round(255 * Math.pow(g * f, .8)), Math.round(255 * Math.pow(b * f, .8))];
  }

  /* ---------- TFA (radix-2) ---------- */
  function fft1(re, im, inv) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let j = 0; j < len / 2; j++) {
        const a = i + j, b = a + len / 2, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
    }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function fft2(re, im, N, inv) {
    const r = new Float64Array(N), i2 = new Float64Array(N);
    for (let y = 0; y < N; y++) { const o = y * N; for (let x = 0; x < N; x++) { r[x] = re[o + x]; i2[x] = im[o + x]; } fft1(r, i2, inv); for (let x = 0; x < N; x++) { re[o + x] = r[x]; im[o + x] = i2[x]; } }
    for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { r[y] = re[y * N + x]; i2[y] = im[y * N + x]; } fft1(r, i2, inv); for (let y = 0; y < N; y++) { re[y * N + x] = r[y]; im[y * N + x] = i2[y]; } }
  }
  function shift2(a, N) { const h = N / 2, out = new a.constructor(a.length); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out[((y + h) % N) * N + (x + h) % N] = a[y * N + x]; return out; }
  /* ---------- xarita (N×N massivni canvasga) ---------- */
  function paint(ctx, arr, N, x, y, w, h, o = {}) {
    let mx = o.max, mn = o.min != null ? o.min : 0;
    if (mx == null) { mx = -Infinity; for (let i = 0; i < arr.length; i++) if (arr[i] > mx) mx = arr[i]; if (!(mx > mn)) mx = mn + 1; }
    const im = ctx.createImageData(N, N), d = im.data, col = o.color || [255, 255, 255];
    for (let i = 0; i < N * N; i++) {
      let v = (arr[i] - mn) / (mx - mn); v = v < 0 ? 0 : v > 1 ? 1 : v; if (o.gamma) v = Math.pow(v, o.gamma);
      if (o.phase) { const c = phaseColor(arr[i]); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; }
      else { d[i * 4] = col[0] * v; d[i * 4 + 1] = col[1] * v; d[i * 4 + 2] = col[2] * v; }
      d[i * 4 + 3] = 255;
    }
    const t = document.createElement('canvas'); t.width = N; t.height = N; t.getContext('2d').putImageData(im, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = !o.pixel; ctx.drawImage(t, x, y, w, h); ctx.restore();
    ctx.strokeStyle = colors().rule; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, w - 1, h - 1);
  }
  function phaseColor(ph) { const t = (ph + Math.PI) / (2 * Math.PI); return [Math.round(127 + 127 * Math.cos(2 * Math.PI * t)), Math.round(127 + 127 * Math.cos(2 * Math.PI * (t - 1 / 3))), Math.round(127 + 127 * Math.cos(2 * Math.PI * (t - 2 / 3)))]; }
  /* ---------- grafik ---------- */
  function plot(ctx, x0, y0, w, h, o) {
    const c = colors(); const xr = o.x, yr = o.y;
    const X = v => x0 + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    ctx.save(); ctx.strokeStyle = c.rule; ctx.lineWidth = 1; ctx.strokeRect(x0 + .5, y0 + .5, w, h);
    (o.xt || []).forEach(v => { draw.line(ctx, X(v), y0 + h, X(v), y0 + h + 4, c.ink3, 1); draw.text(ctx, o.xf ? o.xf(v) : fmt(v, 0), X(v), y0 + h + 13, c.ink3, 11, 'center'); });
    (o.yt || []).forEach(v => { draw.line(ctx, x0 - 4, Y(v), x0, Y(v), c.ink3, 1); draw.text(ctx, o.yf ? o.yf(v) : fmt(v, 1), x0 - 7, Y(v), c.ink3, 11, 'right'); });
    if (o.xl) draw.text(ctx, o.xl, x0 + w, y0 + h + 28, c.ink3, 11.5, 'right');
    if (o.yl) draw.text(ctx, o.yl, x0 + 4, y0 - 9, c.ink3, 11.5, 'left');
    ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    (o.series || []).forEach(sr => {
      ctx.strokeStyle = sr.color || c.ink; ctx.lineWidth = sr.w || 1.8; if (sr.dash) ctx.setLineDash(sr.dash); else ctx.setLineDash([]);
      ctx.beginPath(); let first = true;
      for (let i = 0; i < sr.xs.length; i++) { const px = X(sr.xs[i]), py = Y(sr.ys[i]); if (!isFinite(py)) { first = true; continue; } first ? ctx.moveTo(px, py) : ctx.lineTo(px, py); first = false; }
      ctx.stroke();
    });
    ctx.restore();
    return { X, Y };
  }
  function J1(x) { const ax = Math.abs(x); if (ax < 8) { const y = x * x; return x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * (-30.16036606)))))) / (144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))))); }
    const z = 8 / ax, y = z * z, xx = ax - 2.356194491, a1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * (-0.240337019e-6)))), a2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
    const r = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2); return x < 0 ? -r : r; }
  const airy = v => Math.abs(v) < 1e-9 ? 1 : 2 * J1(v) / v;
  const C = { laser: '#13A874', hene: '#E0412C', violet: '#5B4BD6', amber: '#D98A00' };

  window.GFOSim = {
    register(slug, fn) { REG[slug] = fn; },
    draw, fmt, colors, wavelengthToRGB, rng, seedFromUser, fft1, fft2, shift2, paint, phaseColor, plot, C, J1, airy
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section.sim[data-sim]').forEach(sec => {
      const fn = REG[sec.dataset.sim];
      if (fn) { try { build(sec, fn); } catch (e) { sec.querySelector('.sim-mount').innerHTML = '<p class="msg err" style="margin:16px">Simulyatsiyani işga tuşirib bölmadi: ' + e.message + '</p>'; console.error(e); } }
    });
  });
})();
