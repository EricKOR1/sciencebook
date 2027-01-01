/* 천문·천체물리학 10: 반향 측량 — 기체 고리의 지연, 광도곡선의 어긋남, 비리얼 인자 */
Sims.register('mj-reverberation-lab', {
  title: '반향 측량 실험실 — 메아리의 시간으로 블랙홀의 무게 재기',
  caption: '재생을 누르면 중심의 빛이 밝아진 소식이 고리로 퍼지고(파선 원), 관측자에게는 가까운 쪽 기체부터 차례로 밝아지는 것이 보인다(굵은 곡선). 두 선은 시계가 다르다 — 파선은 중심에서 섬광이 난 뒤, 굵은 곡선은 관측자가 그 섬광을 본 뒤 같은 시간이 흘렀을 때이다. 가까운 쪽의 메아리는 섬광을 바짝 뒤따라오므로 굵은 곡선이 파선보다 앞서 나간다. 반지름을 바꾸면 지연이, 기울기를 바꾸면 지연의 범위와 선의 너비가 바뀐다. 지연이 같은 점들은 공간에서 회전 포물면을 이룬다 — 옆에서 본 단면에서는 포물선, 고리의 면에서는 타원으로 보인다. 모형의 가정: 넓은 선 영역은 얇은 고리 하나이고 기체는 원 궤도를 돌며, 받은 빛에 비례하는 선을 곧바로 사방에 고르게 낸다. 실제 영역은 두껍고 궤도도 섞여 있어 선의 너비와 질량의 관계가 이처럼 깔끔하지 않다. 섬광 하나이고 기울기가 크면 상관 계수의 봉우리가 둘로 갈라진다. 고리를 따라 지연이 가장 천천히 바뀌는 곳이 가장 가까운 쪽과 가장 먼 쪽이어서, 그 두 지연에 빛이 몰리기 때문이다. 그래서 봉우리 하나가 아니라 무게중심을 읽는다. 불규칙한 변광에서는 지켜본 기간이 한정되고 느린 변화가 섞여 답이 참값에서 벗어난다 — 대개 몇 %, 기울기가 크면 1할을 넘기도 한다.',
  init: function (api) {
    var G = 4.30e-3, LD = 8.39e-4, NP = 180, NL = 320;   // pc (km/s)² / M⊙, 1광일(pc)
    var st = { R: 40, M: 3e7, i: 40, irr: false, side: false, T: 0 };
    var D = {};
    function rng(a) { return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    // 불규칙한 변광: 주기가 제각각인 파동의 합(되풀이해도 같은 모양)
    var waves = (function () { var r = rng(77), o = []; for (var k = 0; k < 26; k++) { var P = 24 * Math.pow(25, r()); o.push([2 * Math.PI / P, 2 * Math.PI * r(), Math.pow(P, 0.5)]); } var s = 0; o.forEach(function (q) { s += q[2] * q[2] / 2; }); return { w: o, s: Math.sqrt(s) }; })();
    function cont(t) {
      if (!st.irr) return Math.exp(-0.5 * t * t / 9);            // 섬광: 표준 편차 3일
      var v = 0; waves.w.forEach(function (q) { v += q[2] * Math.sin(q[0] * t + q[1]); }); return v / waves.s;
    }
    function delays() { var s = Math.sin(st.i * Math.PI / 180), o = []; for (var k = 0; k < NP; k++) o.push(st.R * (1 - s * Math.cos(2 * Math.PI * (k + 0.5) / NP))); return o; }
    function build() {
      var s = Math.sin(st.i * Math.PI / 180), a = st.irr ? 0 : -12, b = st.irr ? Math.max(240, 9 * st.R) : st.R * (1 + s) + 20, n = 480, dt = (b - a) / n, tau = delays(), k, j;
      D = { a: a, b: b, n: n, dt: dt, C: [], H: [], s: s };
      for (k = 0; k <= n; k++) { var t = a + k * dt, h = 0; D.C.push(cont(t)); for (j = 0; j < NP; j++) h += cont(t - tau[j]); D.H.push(h / NP); }
      // 기준 시각: 섬광은 0, 불규칙은 앞쪽에서 가장 밝은 때
      D.t0 = 0; if (st.irr) { var best = -9; for (k = 0; k <= n * 0.45; k++) if (D.C[k] > best) { best = D.C[k]; D.t0 = a + k * dt; } }
      // 상호 상관: 어긋남마다 겹치는 구간의 상관 계수
      D.lag = []; D.cc = []; var lmax = st.R * 2.4 + 8, lmin = -0.4 * st.R - 8, peak = -9;
      // 섬광 하나는 끝까지 담은 넉넉한 창에서 셈한다
      var pad = st.irr ? 0 : Math.ceil(lmax / dt) + 10, CC = D.C, HH = D.H;
      if (pad) { var z = []; for (k = 0; k < pad; k++) z.push(0); CC = z.concat(D.C, z); HH = z.concat(D.H, z); }
      for (k = 0; k <= NL; k++) {
        var L = lmin + (lmax - lmin) * k / NL, sh = L / dt, x = 0, y = 0, xx = 0, yy = 0, xy = 0, m = 0;
        for (j = 0; j < CC.length; j++) { var q = j + sh, f = Math.floor(q); var out = f < 0 || f + 1 >= HH.length; if (out && !pad) continue; var u = CC[j], v = out ? 0 : HH[f] + (q - f) * (HH[f + 1] - HH[f]); x += u; y += v; xx += u * u; yy += v * v; xy += u * v; m++; }
        var c = (xy - x * y / m) / Math.sqrt(Math.max(1e-12, (xx - x * x / m) * (yy - y * y / m))); D.lag.push(L); D.cc.push(c); peak = Math.max(peak, c);
      }
      // 봉우리의 무게중심: 가장 큰 값의 80 %(섬광은 두 봉우리를 함께 담도록 50 %)를 넘는 부분의 평균
      var w = 0, wl = 0; D.cc.forEach(function (c, i) { var e = c - (st.irr ? 0.8 : 0.5) * peak; if (e > 0) { if (st.irr) e = c; w += e; wl += e * D.lag[i]; } }); D.cen = wl / w; D.peak = peak;
      D.split = !st.irr && D.cc.filter(function (c, i) { return i && i < NL && c > 0.5 * peak && c > D.cc[i - 1] && c >= D.cc[i + 1]; }).length > 1;
    }
    function fwhm() { return 2 * Math.sqrt(G * st.M / (st.R * LD)) * Math.sin(st.i * Math.PI / 180); }
    function mvir() { var v = fwhm(); return 1.1 * st.R * LD * v * v / G; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.62; }, label: '기체 고리와 빛의 껍질, 광도곡선, 상호 상관' }), ctx = cv.ctx;
    var rL = api.readout('평균 지연 R/c'), rG = api.readout('지연의 범위'), rC = api.readout('상호 상관에서 잰 지연'), rV = api.readout('반치 전폭 ΔV'), rM = api.readout('f_vir = 1.1 의 질량'), rQ = api.readout('참 질량의');
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + String(e).replace(/./g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); }
    function reset(play) { build(); st.T = D.t0 + (play ? 0 : st.R); loop.pause(); bP.textContent = '재생'; draw(); }
    api.slider({ id: 'mj-reverberation-lab-r', label: '넓은 선 영역의 반지름 R', min: 5, max: 100, step: 1, value: 40, format: function (v) { return v + '광일'; }, onInput: function (v) { st.R = v; reset(); } });
    api.slider({ id: 'mj-reverberation-lab-m', label: '블랙홀의 질량', min: 6, max: 9, step: 0.01, value: Math.log10(3e7), format: function (v) { return sci(Math.pow(10, v)) + ' M⊙'; }, onInput: function (v) { st.M = Math.pow(10, v); draw(); } });
    api.slider({ id: 'mj-reverberation-lab-i', label: '기울기 i (축과 시선의 각)', min: 10, max: 60, step: 0.5, value: 40, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.i = v; reset(); } });
    var g = api.group();
    var bP = api.button('재생', function () {
      if (loop.on) { loop.on = false; loop.pause(); bP.textContent = '재생'; return; }
      if (st.T >= D.b - 1e-6 || Math.abs(st.T - D.t0 - st.R) < 1e-6) st.T = Math.max(D.a, D.t0 - 0.05 * (D.b - D.a));
      loop.on = true; loop.play(); bP.textContent = '멈춤';
    }, { primary: true, parent: g });
    api.button('한 걸음', function () { st.T = st.T >= D.b - 1e-6 ? D.a : Math.min(D.b, st.T + (D.b - D.a) / 24); draw(); }, { parent: g });
    var bI = api.button('불규칙한 변광', function () { st.irr = !st.irr; bI.setAttribute('aria-pressed', st.irr ? 'true' : 'false'); reset(); }, { toggle: true, parent: g });
    var bS = api.button('옆에서 본 단면', function () { st.side = !st.side; bS.setAttribute('aria-pressed', st.side ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
    var loop0 = api.loop(function (dt) {
      st.T += dt * (st.irr ? 1.6 * st.R : (D.b - D.a)) / 7;
      if (st.T >= D.b) { st.T = D.b; loop.on = false; loop.pause(); bP.textContent = '재생'; }
      draw();
    });
    var loop = { on: false, play: function () { loop0.play(); }, pause: function () { loop.on = false; loop0.pause(); } };
    loop0.pause();

    function txt(T, s, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left'; if (o.h) { ctx.strokeStyle = T.figPanel; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
    function head(x, y, a, c) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 9 * Math.cos(a - 0.4), y - 9 * Math.sin(a - 0.4)); ctx.lineTo(x - 9 * Math.cos(a + 0.4), y - 9 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
    function box(T, r) { ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h); }
    function poly(P, c, lw, d) { ctx.beginPath(); P.forEach(function (q, j) { ctx[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h);
      var A = nar ? { x: 1, y: 22, w: w - 2, h: h * 0.43 } : { x: 1, y: 22, w: w * 0.47, h: h - 24 };
      var B = nar ? { x: 34, y: h * 0.52, w: w - 44, h: h * 0.18 } : { x: w * 0.47 + 42, y: 22, w: w * 0.53 - 52, h: h * 0.44 };
      var Cc = nar ? { x: 34, y: h * 0.795, w: w - 44, h: h * 0.145 } : { x: B.x, y: h * 0.63, w: B.w, h: h * 0.27 };
      scene(T, A); curves(T, B); ccf(T, Cc);
      var s = D.s, v = fwhm(), q = mvir() / st.M;
      rL.set(st.R + '일'); rG.set((st.R * (1 - s)).toFixed(st.R < 20 ? 1 : 0) + '~' + (st.R * (1 + s)).toFixed(st.R < 20 ? 1 : 0) + '일'); var off = Math.round((D.cen / st.R - 1) * 100); rC.set(D.cen.toFixed(1) + '일' + (st.irr ? (off ? '(참값' + (off > 0 ? '보다 ' + off + ' % 길다)' : '보다 ' + (-off) + ' % 짧다)') : '(참값과 거의 같다)') : ''));
      rV.set((+v.toPrecision(3)).toLocaleString('en-US').replace(/,/g, ' ') + ' km/s'); rM.set(sci(mvir()) + ' M⊙'); rQ.set(q >= 0.995 ? q.toFixed(2) + '배' : q.toFixed(2) + '배(' + (1 / q).toFixed(1) + '분의 1)');
    }
    function scene(T, r) {
      box(T, r); ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
      var k = Math.min(r.w, r.h) * 0.33 / st.R, cx = r.x + r.w * 0.53, cy = r.y + r.h * 0.5, el = st.T - D.t0, s = D.s, c = Math.cos(st.i * Math.PI / 180), j, P = [];
      if (el > 0) {
        ctx.beginPath(); ctx.arc(cx, cy, el * k, 0, 7); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
        if (st.side) { // 포물선: 중심에서 잰 거리 ρ = τ/(1 − cos ϑ), 관측자는 왼쪽
          for (j = 1; j < 200; j++) { var a = 2 * Math.PI * j / 200, p = el / (1 - Math.cos(a)); if (p < 8 * st.R) P.push([cx - p * Math.cos(a) * k, cy - p * Math.sin(a) * k]); }
        } else for (j = 0; j <= 200; j++) { var b = 2 * Math.PI * j / 200, e = el / (1 - s * Math.cos(b)); P.push([cx - e * Math.cos(b) * k, cy - e * Math.sin(b) * k]); }
        poly(P, T.figRed, 2.8);
      }
      var lo = st.irr ? -2.2 : 0, hi = st.irr ? 2.2 : 1;
      function gas(x, y, tau) { var f = Math.max(0, Math.min(1, (cont(st.T - tau) - lo) / (hi - lo))); ctx.beginPath(); ctx.arc(x, y, 2.6 + 4.6 * f, 0, 7); ctx.fillStyle = T.figSoftTeal; ctx.fill(); ctx.globalAlpha = f; ctx.fillStyle = T.figTeal; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.2; ctx.stroke(); }
      if (st.side) {
        // 시선과 축을 담은 면: 고리는 두 점. 가까운 쪽 점은 시선 쪽으로 R sin i
        seg(cx - st.R * s * k, cy - st.R * c * k, cx + st.R * s * k, cy + st.R * c * k, T.figLine, 1.4, [3, 3]);
        seg(cx - st.R * 1.25 * c * k, cy + st.R * 1.25 * s * k, cx + st.R * 1.25 * c * k, cy - st.R * 1.25 * s * k, T.figMuted, 1.2, [8, 4, 2, 4]);
        txt(T, '축', cx - st.R * 1.25 * c * k + 2, cy + st.R * 1.25 * s * k + 16, { a: 'center', h: 1 });
        gas(cx - st.R * s * k, cy - st.R * c * k, st.R * (1 - s)); gas(cx + st.R * s * k, cy + st.R * c * k, st.R * (1 + s));
        var aa = Math.PI - st.i * Math.PI / 180; ctx.beginPath(); ctx.arc(cx, cy, 30, aa, Math.PI); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.stroke(); txt(T, 'i', cx - 40 * Math.cos(st.i * Math.PI / 360), cy + 40 * Math.sin(st.i * Math.PI / 360) + 4, { a: 'center', b: 1, h: 1 });
      } else {
        for (j = 0; j < 48; j++) { var f = 2 * Math.PI * (j + 0.5) / 48; gas(cx - st.R * Math.cos(f) * k, cy - st.R * Math.sin(f) * k, st.R * (1 - s * Math.cos(f))); }
      }
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      seg(r.x + 18, r.y + 34, r.x + 60, r.y + 34, T.figInk, 1.6); head(r.x + 10, r.y + 34, Math.PI, T.figInk);
      txt(T, st.side ? '관측자 쪽' : '관측자가 있는 쪽', r.x + 10, r.y + 20, { h: 1 });
      var bl = st.R >= 40 ? 20 : st.R >= 15 ? 10 : 2; seg(r.x + 12, r.y + r.h - 14, r.x + 12 + bl * k, r.y + r.h - 14, T.figInk, 2.5); txt(T, bl + '광일', r.x + 12, r.y + r.h - 22, { h: 1 });
      ctx.restore();
      txt(T, st.side ? '옆에서 본 단면(시선과 고리의 축을 담은 면)' : '고리를 그 면에 수직으로 내려다본 모습', r.x + 2, 14, { b: 1 });
      txt(T, st.irr ? '파선 — 가장 밝던 때의 빛이 그 뒤 간 거리' : '파선 — 섬광의 빛이 그 뒤 간 거리', r.x + r.w - 8, r.y + r.h - 28, { a: 'right', z: 11, h: 1 }); txt(T, '굵은 선 — 관측자가 지금 그 메아리를 보는 곳', r.x + r.w - 8, r.y + r.h - 12, { a: 'right', z: 11, h: 1 });
    }
    function curves(T, r) {
      box(T, r); var X = function (t) { return r.x + (t - D.a) / (D.b - D.a) * r.w; }, mid = r.y + r.h * 0.5, hh = r.h * 0.5 - 20;
      function nrm(Z) { var lo = Math.min.apply(null, Z), hi = Math.max.apply(null, Z); return function (v) { return (v - lo) / (hi - lo); }; }
      var fc = nrm(D.C), fh = nrm(D.H), P = [], Q = [], n = D.n, m = Math.max(1, Math.min(n, Math.round((st.T - D.a) / D.dt))), k;
      for (k = 0; k <= n; k++) { var t = D.a + k * D.dt; P.push([X(t), mid - 4 - fc(D.C[k]) * hh]); Q.push([X(t), r.y + r.h - 5 - fh(D.H[k]) * hh]); }
      poly(P, T.figAmber, 1, [3, 3]); poly(Q, T.figTeal, 1, [3, 3]); poly(P.slice(0, m + 1), T.figAmber, 2.6); poly(Q.slice(0, m + 1), T.figTeal, 2.6);
      seg(X(st.T), r.y, X(st.T), r.y + r.h, T.figMuted, 1); seg(r.x, mid, r.x + r.w, mid, T.figLine, 1);
      txt(T, '연속 스펙트럼', r.x + r.w - 6, r.y + 13, { a: 'right', h: 1 }); txt(T, '방출선', r.x + r.w - 6, mid + 13, { a: 'right', h: 1 });
      var L = D.b - D.a, step = L < 60 ? 10 : L < 130 ? 20 : L < 260 ? 50 : L < 520 ? 100 : 200; for (var q = Math.ceil(D.a / step) * step; q <= D.b; q += step) { seg(X(q), r.y + r.h, X(q), r.y + r.h + 4, T.figLine, 1); txt(T, String(q).replace('-', '−'), X(q), r.y + r.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt(T, '관측자의 시각 (일)', r.x + r.w / 2, r.y + r.h + 31, { a: 'center' }); txt(T, '광도곡선(각각 가장 큰 값에 맞춤)', r.x, r.y - 8, { b: 1 });
    }
    function ccf(T, r) {
      box(T, r); var l0 = D.lag[0], l1 = D.lag[NL], X = function (l) { return r.x + (l - l0) / (l1 - l0) * r.w; }, Y = function (c) { return r.y + r.h - (c + 0.6) / 1.75 * r.h; };
      ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); seg(r.x, Y(0), r.x + r.w, Y(0), T.figLine, 1); seg(X(D.cen), r.y, X(D.cen), r.y + r.h, T.figInk, 1.5, [5, 4]);
      poly(D.lag.map(function (l, i) { return [X(l), Y(D.cc[i])]; }), T.figBlue, 2.4); ctx.restore();
      if (D.split) { txt(T, '가까운 쪽', X(st.R * (1 - D.s)), Y(0) + 18, { a: 'center', z: 11, h: 1 }); txt(T, '먼 쪽', X(st.R * (1 + D.s)), Y(0) + 18, { a: 'center', z: 11, h: 1 }); }
      [0, 1].forEach(function (c) { txt(T, String(c), r.x - 6, Y(c) + 4, { a: 'right', z: 11, c: T.figMuted }); });
      var sp = l1 - l0, step = sp < 35 ? 5 : sp < 70 ? 10 : sp < 140 ? 20 : 50; for (var q = Math.ceil(l0 / step) * step; q <= l1; q += step) { seg(X(q), r.y + r.h, X(q), r.y + r.h + 4, T.figLine, 1); txt(T, String(q).replace('-', '−'), X(q), r.y + r.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt(T, '방출선을 당긴 시간 (일)', r.x + r.w / 2, r.y + r.h + 31, { a: 'center' }); txt(T, '상관 계수 — 세로 파선은 봉우리의 무게중심', r.x, r.y - 8, { b: 1 });
    }
    api.onResize(draw); build(); st.T = st.R; draw();
  },
});
