/* 퇴적·층서학 1 알갱이의 운명 판정기(⑩): 깊이·경사·지름 → τ₀, u*, θ, w_s, Z_R → 멈춤 / 소류 / 부유 */
Sims.register('mj-grain-fate', {
  title: '알갱이의 운명 판정기 — 멈춤, 소류, 부유',
  caption: '깊이와 경사가 전단 속도 u*를 정하고, 지름이 문턱 u*c와 침강 속도 w_s를 정한다. 점을 위로 올리며 실선(문턱)과 점선(u* = w_s)을 어느 차례로 넘는지 보자. 굵은 알갱이는 문턱을 먼저 넘어 구르다가 훨씬 센 흐름에서야 뜨지만, 두 선이 만나는 약 0.13 mm보다 잔 알갱이는 움직이자마자 뜰 수 있다. ' +
    '단순화: 문턱은 실험값에 맞춘 식으로, 실제로는 ± 수십 %의 폭이 있어 문턱 언저리의 판정은 확실하지 않다. 점착력은 셈에 없으므로 실제 점토와 진흙 바닥은 이보다 훨씬 잘 버틴다. 유속은 바닥 거칠기 z₀를 2 mm(굵은 알갱이는 d/10)로 둔 어림이고, 오른쪽 장면에서 알갱이의 크기와 속도는 실제 비율이 아니다.',
  init: function (api) {
    var ID = 'mj-grain-fate', RG = 1.65 * 9.8, NU = 1e-6, KA = 0.40;
    var st = { h: 1.0, S: 5e-4, d: 0.30 };
    var lg = function (x) { return Math.log(x) / Math.LN10; };
    function ws(d) { return RG * d * d / (18 * NU + Math.sqrt(0.75 * RG * d * d * d)); }           // d: m
    function thc(d) { var D = d * Math.pow(RG / (NU * NU), 1 / 3); return 0.30 / (1 + 1.2 * D) + 0.055 * (1 - Math.exp(-0.020 * D)); }
    function usc(d) { return Math.sqrt(thc(d) * RG * d); }
    function calc() {
      var d = st.d * 1e-3, o = {};
      o.tau = 1000 * 9.8 * st.h * st.S; o.us = Math.sqrt(o.tau / 1000); o.th = o.tau / (1000 * RG * d); o.thc = thc(d); o.ws = ws(d);
      o.Z = o.ws / (KA * o.us); o.z0 = Math.max(0.002, d / 10); o.U = o.us / KA * (Math.log(st.h / o.z0) - 1); o.Fr = o.U / Math.sqrt(9.8 * st.h);
      o.move = o.th >= o.thc;
      o.zone = !o.move ? '멈춤' : o.us >= o.ws ? '부유' : '소류';
      o.near = o.th / o.thc > 0.7 && o.th / o.thc < 1.4;
      o.mode = !o.move ? '멈춤' : o.Z > 2.5 ? '소류 하중' : o.Z >= 1.2 ? '소류와 부유가 섞임' : o.Z >= 0.8 ? '부유 하중' : '거의 고르게 퍼진 부유';
      return o;
    }
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.95 : 0.60; },
      label: '왼쪽은 지름과 전단 속도의 로그 평면에 문턱 곡선과 부유 곡선, 현재 상태의 점. 오른쪽은 물길 속 알갱이의 움직임과 높이에 따른 농도 곡선.'
    });
    var ctx = cv.ctx;
    var r1 = api.readout('바닥 전단 응력 τ₀ '), r2 = api.readout('전단 속도 u* '), r3 = api.readout('실즈 수 θ '), r4 = api.readout('문턱 θ_c '), r5 = api.readout('침강 속도 w_s '), r6 = api.readout('라우스 수 Z_R '), r7 = api.readout('흐름 '), r8 = api.readout('판정 ');
    function sig(v, n) {
      if (v < 1e-3) { var e = Math.floor(lg(v)), m = (v / Math.pow(10, e)).toFixed(n - 1); return m + '×10' + String(e).replace(/./g, function (c) { return { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c]; }); }
      return v.toFixed(Math.max(0, n - 1 - Math.floor(lg(v))));
    }
    var sH = api.slider({ id: ID + '-h', label: '깊이 h', min: -1, max: 1, step: 0.001, value: lg(st.h), format: function (v) { return sig(Math.pow(10, v), 2) + ' m'; }, onInput: function (v) { st.h = Math.pow(10, v); upd(); } });
    var sS = api.slider({ id: ID + '-s', label: '경사 S', min: -5, max: lg(0.02), step: 0.001, value: lg(st.S), format: function (v) { return sig(Math.pow(10, v), 2); }, onInput: function (v) { st.S = Math.pow(10, v); upd(); } });
    var sD = api.slider({ id: ID + '-d', label: '지름 d', min: lg(0.004), max: lg(64), step: 0.001, value: lg(st.d), format: function (v) { return sig(Math.pow(10, v), 2) + ' mm'; }, onInput: function (v) { st.d = Math.pow(10, v); upd(); } });
    var bP = api.button('', function () { if (loop.wanted) loop.pause(); else loop.play(); lab(); });
    function lab() { bP.textContent = loop.wanted ? '멈추기' : '움직이기'; }

    /* 알갱이: q = 라우스 분포의 누적 비율, 가로 자리 0~1 */
    var N = 90, P = [], i, tab = [];
    for (i = 0; i < N; i++) P.push({ q: (i + 0.5) / N, x: (i * 0.618034) % 1, k: 0.75 + 0.5 * ((i * 0.41421) % 1), ph: i * 2.4 });
    function rel(z, Z) { return Math.pow((1 - z) / z * 0.05 / 0.95, Z); }
    function build(Z) {      // ζ = 0.05~1 의 누적 분포
      var n = 160, s = 0, a = [0], j, z;
      for (j = 0; j < n; j++) { z = 0.05 + 0.95 * (j + 0.5) / n; s += rel(z, Z); a.push(s); }
      tab = a.map(function (v) { return v / s; });
    }
    function zq(q) { var a = 0, b = tab.length - 1, m; while (b - a > 1) { m = (a + b) >> 1; if (tab[m] <= q) a = m; else b = m; } return 0.05 + 0.95 * (a + (q - tab[a]) / Math.max(1e-9, tab[b] - tab[a])) / (tab.length - 1); }

    var o;
    function upd() { o = calc(); build(o.Z); show(); draw(); }
    function show() {
      r1.set(sig(o.tau, 3) + ' Pa'); r2.set(sig(o.us, 3) + ' m/s'); r3.set(sig(o.th, 2) + ' (문턱의 ' + sig(o.th / o.thc, 2) + '배)'); r4.set(sig(o.thc, 2)); r5.set(sig(o.ws, 3) + ' m/s');
      r6.set(sig(o.Z, 2)); r7.set(o.Fr < 1 ? '아임계 흐름 (Fr ≈ ' + sig(o.Fr, 2) + ')' : '초임계 흐름 (Fr ≈ ' + sig(o.Fr, 2) + ')'); r8.set(o.mode + (o.near ? ' (문턱 언저리 — 맞춤식의 오차 폭 안)' : ''));
    }
    var clock = 0;
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, c, al, b, sz, rot) {
        ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left';
        ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, 0, 0); ctx.fillStyle = c || t.figInk; ctx.fillText(s, 0, 0); ctx.restore();
      }
      function ln(a, c, lw, dash) { ctx.beginPath(); a.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function fillP(a, c) { ctx.beginPath(); a.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
      /* ── 왼쪽: d–u* 평면 ── */
      var L = 56, T = 32, W = (small ? w : w * 0.52) - L - 14, H = (small ? h * 0.52 : h) - T - 50;
      var x0 = lg(0.004), x1 = lg(64), y0 = -3, y1 = lg(2);
      var X = function (d) { return L + W * (lg(d) - x0) / (x1 - x0); }, Y = function (u) { return T + H * (y1 - Math.max(y0, Math.min(y1, lg(u)))) / (y1 - y0); };
      tx('지금 값은 어느 구역인가', L, 14, t.figInk, 'left', true, 13);
      var A = [], B = [], j, d, n = 120, up = [], mid = [], lo = [];
      for (j = 0; j <= n; j++) { d = Math.pow(10, x0 + (x1 - x0) * j / n); A.push([X(d), Y(usc(d * 1e-3))]); B.push([X(d), Y(ws(d * 1e-3))]); }
      fillP([[L, T]].concat([[L + W, T]], [[L + W, T + H], [L, T + H]]), t.figSoftAmber);                                        // 소류
      var top = A.map(function (p, i) { return [p[0], Math.min(p[1], B[i][1])]; });
      fillP([[L, T], [L + W, T]].concat(top.slice().reverse()), t.figSoftBlue);                                             // 부유
      fillP(A.concat([[L + W, T + H], [L, T + H]]), t.figPanel);                                                            // 멈춤
      [0.01, 0.1, 1, 10].forEach(function (v) { ln([[X(v), T], [X(v), T + H]], t.figLine, 0.5); tx(String(v), X(v), T + H + 13, t.figInk, 'center', false, 12); });
      [0.001, 0.01, 0.1, 1].forEach(function (v) { ln([[L, Y(v)], [L + W, Y(v)]], t.figLine, 0.5); tx(String(v), L - 6, Y(v), t.figInk, 'right', false, 12); });
      ln(B.filter(function (p) { return p[1] < T + H - 0.5; }), t.figBlue, 2.2, [7, 5]); ln(A, t.figRed, 3);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(L, T, W, H);
      tx('지름 d (mm, 로그 눈금)', L + W / 2, T + H + 33, t.figInk, 'center'); tx('전단 속도 u* (m/s, 로그 눈금)', 12, T + H / 2, t.figInk, 'center', false, 12, -Math.PI / 2);
      tx('부유', X(0.03), Y(0.25), t.figBlue, 'center', true, 16); tx('소류', X(8), Y(0.2), t.figAmber, 'center', true, 16); tx('멈춤', X(3), Y(0.006), t.figInk, 'center', true, 16);
      tx('문턱 u*c', X(0.0075), Y(usc(0.0075e-3)) + 14, t.figRed, 'left', true, 12); tx('u* = w_s', X(0.040), Y(0.0022), t.figBlue, 'right', true, 12);
      var px = X(st.d), py = Y(o.us);
      ln([[px, T + H], [px, py], [L, py]], t.figMuted, 1, [3, 3]);
      ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fillStyle = t.figViolet; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.stroke();
      /* ── 오른쪽: 물길 ── */
      var ox = small ? 14 : w * 0.52 + 14, oy = small ? h * 0.52 + 26 : T, pw = w - ox - 12, cw = pw * 0.30, sw = pw - cw - 26, sh = (small ? h - oy - 58 : H), bed = oy + sh;
      tx('물길 속의 알갱이', ox, oy - 18, t.figInk, 'left', true, 13); tx('농도', ox + sw + 26 + cw / 2, oy - 18, t.figInk, 'center', true, 13);
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(ox, oy, sw, sh); ln([[ox, oy], [ox + sw, oy]], t.figBlue, 2);
      ctx.fillStyle = t.figSoftAmber; ctx.fillRect(ox, bed, sw, 16); ln([[ox, bed], [ox + sw, bed]], t.figInk, 1.6);
      var R = Math.max(1.6, Math.min(8, 2.6 + 1.5 * lg(st.d / 0.1))), Zof = function (z) { return bed - sh * z; };
      function grain(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 0.9; ctx.stroke(); }
      ctx.save(); ctx.beginPath(); ctx.rect(ox, oy - 2, sw, sh + 20); ctx.clip();
      var nb = Math.floor(sw / (2 * R + 2));
      for (j = 0; j <= nb; j++) grain(ox + (j + 0.5) * (2 * R + 2), bed + R * 0.5, R);
      if (o.move) {
        var wash = 1 / (1 + Math.pow(o.Z / 2.5, 4));      // 뜬 알갱이의 몫(화면 표시용)
        P.forEach(function (p, i) {
          var fly = (i * 0.7548777) % 1 < wash, z;
          if (fly) { z = zq(p.q); grain(ox + p.x * sw, Zof(Math.min(0.985, z)) , R); }
          else if (i % 4 === 0) { grain(ox + p.x * sw, bed - R - Math.abs(Math.sin(clock * 3 * p.k + p.ph)) * sh * 0.045, R); }
        });
      }
      ctx.restore();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(ox, oy, sw, sh);
      ln([[ox + 10, oy + 16], [ox + 52, oy + 16]], t.figBlue, 2.4); fillP([[ox + 60, oy + 16], [ox + 50, oy + 11], [ox + 50, oy + 21]], t.figBlue); tx('흐름', ox + 66, oy + 16, t.figBlue, 'left', true, 12);
      tx(o.zone + (o.move && o.Z >= 1.2 && o.Z <= 2.5 ? ' (소류와 섞임)' : ''), ox + sw / 2, bed + 32, t.figInk, 'center', true, 14);
      var c0 = ox + sw + 26;
      ctx.fillStyle = t.figPanel; ctx.fillRect(c0, oy, cw, sh); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(c0, oy, cw, sh);
      ln([[c0, Zof(0.05)], [c0 + cw, Zof(0.05)]], t.figAmber, 1.2, [4, 3]);
      if (o.move) { var C = []; for (j = 0; j <= 200; j++) { d = 0.05 + 0.95 * Math.pow(j / 200, 1.6); C.push([c0 + cw * rel(Math.min(d, 1 - 1e-12), o.Z), Zof(d)]); } ln(C, t.figGreen, 3); }
      else { tx('떠오른', c0 + cw / 2, oy + sh * 0.42, t.figInk, 'center', false, 12); tx('알갱이 없음', c0 + cw / 2, oy + sh * 0.42 + 17, t.figInk, 'center', false, 12); }
      tx('0', c0, bed + 12, t.figInk, 'center', false, 11); tx('1', c0 + cw, bed + 12, t.figInk, 'center', false, 11); tx('c/c_a', c0 + cw / 2, bed + 12, t.figInk, 'center', false, 12);
      tx('h', c0 - 10, oy + 6, t.figInk, 'center', false, 12); tx('0', c0 - 10, bed - 5, t.figInk, 'center', false, 11);
      tx('점착력은 셈에 없다', small ? ox : c0 + cw, h - 8, t.figMuted, small ? 'left' : 'right', false, 12);
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return; clock += dt;
      if (o.move) P.forEach(function (p, i) { var z = zq(p.q), v = 0.05 + 0.10 * Math.min(1, o.U / 2); p.x += dt * p.k * v * (0.6 + z); if (p.x > 1.02) p.x -= 1.04; p.q += dt * 0.05 * Math.sin(clock * 1.7 * p.k + p.ph); if (p.q < 0) p.q = -p.q; if (p.q > 0.999) p.q = 1.998 - p.q; });
      draw();
    });
    if (api.reduced) loop.pause();
    lab(); api.onResize(draw); api.onTheme(draw); upd();
  }
});
