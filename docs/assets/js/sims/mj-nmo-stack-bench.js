/* 지구물리학 9 ③~⑤: 수직 시차 보정과 겹쌓기 — 고른 속도에서만 메아리가 자란다 */
(function () {
  'use strict';
  var WIN0 = 0.1, WIN1 = 0.4, VMIN = 1.6, VMAX = 4.0, DT = 0.002, NT = 1900;
  function ricker(t, f) { var a = Math.PI * f * t; a *= a; return a > 40 ? 0 : (1 - 2 * a) * Math.exp(-a); }
  function offsets(N, xmax) { var o = []; for (var i = 1; i <= N; i++) o.push(xmax * i / N); return o; }
  function arrive(T0, V, x) { return Math.sqrt(T0 * T0 + x * x / (V * V)); }
  /* 보정한 뒤의 시간 T' = √(T² − x²/Vc²). 0 보다 위로 올라가면 NaN */
  function corrected(T0, V, x, Vc) { var q = T0 * T0 + x * x / (V * V) - x * x / (Vc * Vc); return q >= 0 ? Math.sqrt(q) : NaN; }
  /* 보정한 기록: 출력 시간 t 의 값은 원래 기록의 √(t² + x²/Vc²) 자리에서 가져온다(파형이 늘어나는 것까지 들어간다) */
  function sample(ev, f, x, t) { var s = 0; for (var k = 0; k < ev.length; k++) s += ricker(t - arrive(ev[k].T0, ev[k].V, x), f); return s; }
  function stack(ev, f, xs, Vc, t, noise, amp) {
    var s = 0;
    for (var i = 0; i < xs.length; i++) { var tin = Math.sqrt(t * t + xs[i] * xs[i] / (Vc * Vc)); s += sample(ev, f, xs[i], tin); if (amp) s += amp * lerp(noise[i], tin); }
    return s / xs.length;
  }
  /* 겹쌓은 진폭: T0 앞 0.1 s ~ 뒤 0.4 s 의 창에서 가장 큰 절댓값 */
  function peak(ev, f, xs, Vc, T0, noise, amp, dt) {
    /* 봉우리가 표본 사이에 놓여도 낮게 읽지 않도록 이웃한 세 점에 포물선을 맞춘다 */
    var h = Math.min(dt || 0.001, 0.1 / f), n = Math.round((WIN0 + WIN1) / h), m = 0, p = 0, q = 0; h = (WIN0 + WIN1) / n;
    for (var i = 0; i <= n; i++) {
      var s = stack(ev, f, xs, Vc, T0 - WIN0 + i * h, noise, amp), c = p - 2 * q + s; m = Math.max(m, Math.abs(s));
      if (i > 1 && (q - p) * (s - q) < 0 && c) m = Math.max(m, Math.abs(q - (s - p) * (s - p) / (8 * c)));
      p = q; q = s;
    }
    return m;
  }
  function lerp(a, t) { var u = t / DT, i = Math.floor(u); return i < 0 || i + 1 >= a.length ? 0 : a[i] + (u - i) * (a[i + 1] - a[i]); }
  /* 표준 편차 1 의 잡음(파형과 같은 주파수 띠). 씨앗이 정해져 있어 늘 같은 잡음이다 */
  function makeNoise(n, f) {
    var seed = 20261, out = [], rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var half = Math.ceil(1 / f / DT), w = [], e = 0, k; for (k = -half; k <= half; k++) { var v = ricker(k * DT, f); w.push(v); e += v * v; } e = Math.sqrt(e);
    for (var i = 0; i < n; i++) {
      var g = [], a = new Float32Array(NT); for (k = 0; k < NT + 2 * half; k++) g.push(Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd()));
      for (k = 0; k < NT; k++) { var s = 0; for (var j = 0; j < w.length; j++) s += w[j] * g[k + j]; a[k] = s / e; }
      out.push(a);
    }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { offsets: offsets, corrected: corrected, peak: peak, makeNoise: makeNoise, arrive: arrive, stack: stack }; return; }

  Sims.register('mj-nmo-stack-bench', {
    title: '펴고 쌓기 — 수직 시차 보정과 겹쌓기 실험대',
    caption: '보정 속도를 움직여 가운데 칸의 줄을 T₀ 의 점선에 맞추어 평평하게 편다. 느리게 잡으면 먼 벌림이 위로 들리고(과보정), 빠르게 잡으면 아래로 처진다. 평평해지는 속도에서만 오른쪽의 겹쌓은 기록이 크게 자라고, 같은 T₀ 의 느린 다중 반사는 휨이 남아 지워진다. 가장 먼 벌림을 줄이면 이 힘이 약해진다. 아래 칸은 속도 스펙트럼의 한 줄이다. 처음 값은 예제 6 의 조건이다. 두 반사의 크기는 벌림에 상관없이 1 로 두었고(부호도 같다고 봄), 벌림에 따른 감쇠와 자르기는 넣지 않았다.',
    init: function (api) {
      var st = { Vc: 2.8, T0: 2.0, V: 2.8, Vm: 2.0, mult: true, N: 12, xmax: 2.4, noise: 0, f: 30 }, ID = 'mj-nmo-stack-bench-';
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.86; }, label: '위 칸은 왼쪽부터 보정 전의 모음, 보정한 모음, 겹쌓은 기록. 아래 칸은 보정 속도에 따른 겹쌓은 진폭' }), ctx = cv.ctx;
      var r1 = api.readout('일차 반사, 가장 먼 벌림의 남은 휨 '), r2 = api.readout('다중 반사의 남은 휨 '), r3 = api.readout('일차의 겹쌓은 진폭 '), r4 = api.readout('다중의 겹쌓은 진폭 '), r5 = api.readout('신호 대 잡음의 향상 √N ');
      var noise = null, nKey = '', cur = null, cKey = '';
      function sl(id, label, min, max, step, key, u, d) { return api.slider({ id: ID + id, label: label, min: min, max: max, step: step, value: st[key], format: function (v) { return v.toFixed(d) + u; }, onInput: function (v) { st[key] = v; draw(); } }); }
      sl('vc', '보정 속도', VMIN, VMAX, 0.05, 'Vc', ' km/s', 2);
      sl('t0', 'T₀', 1.0, 2.5, 0.05, 'T0', ' s', 2);
      sl('v', '일차 반사의 속도', 2.0, 3.6, 0.05, 'V', ' km/s', 2);
      sl('vm', '다중 반사의 속도', 1.6, 2.6, 0.05, 'Vm', ' km/s', 2);
      sl('x', '가장 먼 벌림', 0.8, 3.0, 0.1, 'xmax', ' km', 1);
      sl('f', '파형의 주파수', 15, 60, 1, 'f', ' Hz', 0);
      sl('n', '제멋대로인 잡음의 세기', 0, 2, 0.1, 'noise', '', 1);
      var g = api.group();
      api.button('다중 반사', function (b) { st.mult = !st.mult; b.setAttribute('aria-pressed', st.mult ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g });
      var nb = [6, 12, 24, 48].map(function (n) { return api.button('겹침 수 ' + n, function () { st.N = n; nb.forEach(function (b, i) { b.setAttribute('aria-pressed', [6, 12, 24, 48][i] === n ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: n === 12, parent: g }); });

      function bend(V) {
        var t = corrected(st.T0, V, st.xmax, st.Vc); if (isNaN(t)) return '시각 0 위로 벗어남(과보정)';
        var ms = Math.round((t - st.T0) * 1000); if (ms === 0) return '0 ms (평평함)';
        return (ms < 0 ? '−' : '+') + Math.abs(ms) + ' ms (' + (ms < 0 ? '위로 들림, 과보정' : '아래로 처짐, 보정 부족') + ')';
      }
      function draw() {
        var P = [{ T0: st.T0, V: st.V }], M = [{ T0: st.T0, V: st.Vm }], all = st.mult ? P.concat(M) : P, xs = offsets(st.N, st.xmax);
        if (st.noise && nKey !== String(st.f)) { noise = makeNoise(48, st.f); nKey = String(st.f); }
        var key = [st.T0, st.V, st.Vm, st.mult, st.N, st.xmax, st.noise, st.f].join();
        if (key !== cKey) {
          cKey = key; cur = []; var vs = []; for (var q = 0; q <= 48; q++) vs.push(VMIN + q * 0.05); vs.push(st.V, st.Vm); vs.sort(function (a, b) { return a - b; });
          vs.forEach(function (v) { cur.push({ v: v, p: peak(P, st.f, xs, v, st.T0, null, 0, 0.0025), m: st.mult ? peak(M, st.f, xs, v, st.T0, null, 0, 0.0025) : 0, a: peak(all, st.f, xs, v, st.T0, noise, st.noise, 0.0025) }); });
        }
        r1.set(bend(st.V)); r2.set(st.mult ? bend(st.Vm) : '꺼짐');
        r3.set(peak(P, st.f, xs, st.Vc, st.T0).toFixed(2)); r4.set(st.mult ? peak(M, st.f, xs, st.Vc, st.T0).toFixed(2) : '꺼짐'); r5.set(Math.sqrt(st.N).toFixed(1) + '배 (서로 무관한 잡음에만)');

        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560; ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = small ? 34 : 50, R = w - 8, top = 40, botH = small ? h * 0.27 : h * 0.29, bot = h - botH - 40, gap = small ? 8 : 16, sw = (R - L) * 0.15, pw = (R - L - sw - 2 * gap) / 2;
        var ta = st.T0 - 0.35, tb = Math.max(st.T0 + 0.5, arrive(st.T0, st.mult ? Math.min(st.V, st.Vm) : st.V, st.xmax) + 0.08);
        var ty = function (t) { return top + (t - ta) / (tb - ta) * (bot - top); }, ns = Math.round((bot - top) / 1.5);
        var panels = [{ x: L, w: pw, n: '보정 전' }, { x: L + pw + gap, w: pw, n: small ? st.Vc.toFixed(2) + ' 로 보정' : st.Vc.toFixed(2) + ' km/s 로 보정' }, { x: L + 2 * (pw + gap), w: sw, n: '겹쌓음' }];
        var tick = tb - ta > 1.3 ? 0.4 : 0.2;
        panels.forEach(function (p, i) {
          ctx.fillStyle = T.figPanel; ctx.fillRect(p.x, top, p.w, bot - top); ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.strokeRect(p.x, top, p.w, bot - top);
          ctx.fillStyle = T.figInk; ctx.font = '600 ' + (small ? 11 : 13) + 'px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(p.n, p.x + p.w / 2, top - 22);
          ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
          for (var t = Math.ceil(ta / tick - 1e-9) * tick; t <= tb; t += tick) { ctx.strokeStyle = T.rule; seg(p.x, ty(t), p.x + p.w, ty(t)); if (!i) { ctx.textAlign = 'right'; ctx.fillText(t.toFixed(1), L - 4, ty(t) + 4); } }
          if (i < 2) { ctx.textAlign = 'center'; for (var x = 0; x <= st.xmax + 1e-9; x += small ? 1 : 0.5) ctx.fillText(small ? String(x) : x.toFixed(1), px(p, x), top - 6); }
        });
        function px(p, x) { return p.x + p.w * (0.04 + 0.9 * x / st.xmax); }
        ctx.save(); ctx.translate(11, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(small ? '시간 (s)' : '시간 (s, 아래로 증가)', 0, 0); ctx.restore();
        ctx.textAlign = 'right'; ctx.fillText('벌림 (km)', L + 2 * pw + gap, bot + 15);
        var gain = pw * 0.9 / st.N * (st.N <= 12 ? 0.62 : 0.95) / (1 + 0.4 * st.noise);
        xs.forEach(function (x, i) {
          for (var c = 0; c < 2; c++) (function (c) {
            wig(panels[c], px(panels[c], x), gain, function (t) { if (t < 0) return 0; var tin = c ? Math.sqrt(t * t + x * x / (st.Vc * st.Vc)) : t; return sample(all, st.f, x, tin) + (st.noise ? st.noise * lerp(noise[i], tin) : 0); });
          })(c);
        });
        // 도착 곡선
        [[st.V, T.figRed, []], [st.Vm, T.figViolet, [6, 4]]].forEach(function (e, k) {
          if (k && !st.mult) return;
          for (var c = 0; c < 2; c++) { clip(panels[c]); ctx.beginPath(); for (var j = 0; j <= 60; j++) { var x = st.xmax * j / 60, t = c ? corrected(st.T0, e[0], x, st.Vc) : arrive(st.T0, e[0], x); if (isNaN(t)) break; if (j) ctx.lineTo(px(panels[c], x), ty(t)); else ctx.moveTo(px(panels[c], x), ty(t)); } ctx.strokeStyle = e[1]; ctx.lineWidth = 2; ctx.globalAlpha = 0.75; ctx.setLineDash(e[2]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.restore(); }
        });
        wig(panels[2], panels[2].x + sw * 0.4, sw * 0.5 / (1 + 0.25 * st.noise) / Math.max(1, st.mult && Math.abs(st.V - st.Vm) < 0.11 ? 2 : 1), function (t) { return t < 0 ? 0 : stack(all, st.f, xs, st.Vc, t, noise, st.noise); }, 1.6);
        ctx.strokeStyle = T.figInk; ctx.setLineDash([7, 4]); ctx.lineWidth = 1.2; seg(panels[1].x, ty(st.T0), R, ty(st.T0)); ctx.setLineDash([]);
        lab('T₀', panels[1].x + panels[1].w - 3, ty(st.T0) - 5, 'right', T.figInk);
        ctx.lineWidth = 2; ctx.strokeStyle = T.figRed; seg(L, bot + 11, L + 18, bot + 11); lab('일차', L + 22, bot + 15, 'left', T.figInk);
        if (st.mult) { ctx.strokeStyle = T.figViolet; ctx.setLineDash([6, 4]); seg(L + 50, bot + 11, L + 68, bot + 11); ctx.setLineDash([]); lab('다중', L + 72, bot + 15, 'left', T.figInk); }
        // 아래 칸: 속도 스펙트럼의 한 줄
        var bt = bot + 46, bb = h - 34, ym = 1.1; cur.forEach(function (c) { ym = Math.max(ym, c.a * 1.08, c.p * 1.08); });
        var vx = function (v) { return L + (v - VMIN) / (VMAX - VMIN) * (R - L - 4); }, ay = function (a) { return bb - a / ym * (bb - bt); };
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, bt, R - L, bb - bt); ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 1;
        for (var a = 0; a <= ym; a += 0.5) { ctx.strokeStyle = T.rule; seg(L, ay(a), R, ay(a)); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(a.toFixed(1), L - 4, ay(a) + 4); }
        ctx.textAlign = 'center'; for (var v = 16; v <= 40; v += 4) ctx.fillText((v / 10).toFixed(1), Math.min(vx(v / 10), R - 8), bb + 14);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('보정 속도 (km/s)', (L + R) / 2, h - 5);
        ctx.textAlign = 'left'; ctx.fillText('겹쌓은 진폭: 일차만 실선, 다중만 끊은 선, 모두 더한 것은 넓은 띠', small ? 4 : L, bt - 8, w - 8);
        line(cur.map(function (c) { return [vx(c.v), ay(c.a)]; }), T.figAmber, 7, [], 0.4);
        line(cur.map(function (c) { return [vx(c.v), ay(c.p)]; }), T.figRed, 2, []); if (st.mult) line(cur.map(function (c) { return [vx(c.v), ay(c.m)]; }), T.figViolet, 2, [6, 4]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); seg(vx(st.Vc), bt, vx(st.Vc), bb); ctx.setLineDash([]);
        dot(vx(st.Vc), ay(peak(P, st.f, xs, st.Vc, st.T0)), T.figRed); if (st.mult) dot(vx(st.Vc), ay(peak(M, st.f, xs, st.Vc, st.T0)), T.figViolet);

        function clip(p) { ctx.save(); ctx.beginPath(); ctx.rect(p.x, top, p.w, bot - top); ctx.clip(); }
        function wig(p, x0, gn, fn, lw) {
          clip(p); var pts = [], k; for (k = 0; k <= ns; k++) { var t = ta + (tb - ta) * k / ns; pts.push([x0 + gn * fn(t), ty(t)]); }
          ctx.beginPath(); ctx.moveTo(x0, top); pts.forEach(function (q) { ctx.lineTo(Math.max(q[0], x0), q[1]); }); ctx.lineTo(x0, bot); ctx.closePath(); ctx.fillStyle = T.figBlue; ctx.fill();
          ctx.beginPath(); pts.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = T.figInk; ctx.lineWidth = lw || (st.N > 12 ? 0.6 : 0.9); ctx.stroke(); ctx.restore();
        }
        function lab(s, x, y, al, c) { ctx.font = '12px ' + T.fontBody; ctx.textAlign = al; ctx.lineWidth = 3; var o = ctx.strokeStyle; ctx.strokeStyle = T.figPanel; ctx.strokeText(s, x, y); ctx.fillStyle = c; ctx.fillText(s, x, y); ctx.strokeStyle = o; ctx.lineWidth = 2; }
        function dot(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.stroke(); }
      }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function line(p, c, lw, dash, al) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.globalAlpha = al || 1; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
      api.onResize(draw); draw();
    },
  });
})();
