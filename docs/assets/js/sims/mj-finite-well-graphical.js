/* 양자역학 2 ④: 유한 네모 우물의 그래프 풀이와 속박 상태.
   우물은 가운데가 원점, V = −V₀ (|x| < a/2), 0 (밖). k = √(2m(E+V₀))/ħ, κ = √(−2mE)/ħ.
   z = ka/2, z₀ = (a/2)√(2mV₀)/ħ. 짝: tan z = √(z₀²/z² − 1), 홀: −cot z = √(z₀²/z² − 1).
   ħ²/2mₑ = 0.03814 eV·nm² (원고의 값), 유효 질량이면 이 값을 질량비 m* ÷ mₑ 로 나눈다.
   근은 가지마다 이분법으로 구한다. 파동 함수: 안 cos kx 또는 sin kx, 밖 A e^{−κ(|x|−a/2)} (접속으로 A 결정).
   '델타 극한': V₀a = α 를 고정한 채 a 를 줄여, 바닥 상태 에너지가 −m α²/2ħ² = −α²/(4·ħ²/2m) 에 다가감을 보인다. */
Sims.register('mj-finite-well-graphical', {
  title: '유한 우물의 그래프 풀이 — 교점 하나가 속박 상태 하나',
  caption: '우물의 깊이 V₀ 와 너비 a, 입자의 질량을 바꿔 보자. 왼쪽 창은 tan z(파랑, 짝 해)와 −cot z(빨강, 홀 해)의 가지, 그리고 오른쪽 변 √(z₀²/z² − 1)(검정)이며, 교점 하나가 속박 상태 하나이다. 오른쪽 창은 가운데가 원점인 우물과 준위(가로선), 각 준위를 기준선으로 그린 파동 함수(짝 파랑, 홀 빨강, 크기는 임의 단위)이고, 회색 점선은 같은 너비의 무한 우물 준위이다. 깊이를 늘리면 z₀ 가 π/2 의 정수배를 넘을 때마다 새 상태가 E = 0 에서 꼬리를 길게 끌며 태어난다. "델타 극한"은 V₀a 를 그대로 둔 채 너비를 줄여, 남는 하나의 상태의 에너지가 −m(V₀a)²/2ħ² 로 다가가는 것을 보인다. 안팎의 유효 질량이 같다고 두었고, ħ²/2mₑ = 0.03814 eV·nm² 를 쓴다.',
  init: function (api) {
    var HB = 0.03814;                       // ħ²/2mₑ (eV·nm²)
    var st = { V0: 1.0, a: 1.0, mr: 1, delta: null, born: 0, lastN: 0 };
    function C() { return HB / st.mr; }
    function z0() { return st.a / 2 * Math.sqrt(st.V0 / C()); }
    function rhs(z, Z) { var q = Z * Z / (z * z) - 1; return q > 0 ? Math.sqrt(q) : 0; }
    function solve() {
      var Z = z0(), out = [], j = 0, H = Math.PI / 2;
      while (j * H < Z && j < 400) {
        var lo = j * H + 1e-12, hi = Math.min((j + 1) * H - 1e-12, Z);
        var even = j % 2 === 0;
        var f = function (z) { return (even ? Math.tan(z) : -1 / Math.tan(z)) - rhs(z, Z); };
        for (var it = 0; it < 80; it++) { var m = 0.5 * (lo + hi); if (f(m) > 0) hi = m; else lo = m; }
        var z = 0.5 * (lo + hi);
        var k = 2 * z / st.a, kap = 2 * Math.sqrt(Math.max(Z * Z - z * z, 0)) / st.a;
        out.push({ z: z, even: even, k: k, kap: kap, E: -st.V0 + C() * k * k });
        j++;
      }
      return out;
    }
    function psi(s, x) {
      var h = st.a / 2, ax = Math.abs(x);
      if (ax <= h) return s.even ? Math.cos(s.k * x) : Math.sin(s.k * x);
      var A = s.even ? Math.cos(s.k * h) : Math.sin(s.k * h) * (x < 0 ? -1 : 1);
      return A * Math.exp(-s.kap * (ax - h));
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.32 : 0.5; }, label: '유한 우물의 초월 방정식 그래프 풀이와 우물 속 준위·파동 함수' });
    var ctx = cv.ctx;
    var rZ = api.readout('z₀'), rN = api.readout('속박 상태 수 N'), rE = api.readout('준위 E (eV)'), rB = api.readout('바닥 기준 E + V₀'), rD = api.readout('델타 극한 비교'), rS = api.readout('상태');

    function fmtE(e) { var ae = Math.abs(e); return (ae > 0 && ae < 1e-3 ? e.toExponential(2) : ae < 0.1 ? e.toFixed(4) : e.toFixed(3)).replace('-', '−'); }
    function exitDelta() { if (st.delta) { st.delta = null; loop.pause(); st.V0 = sV.value; st.a = sA.value; } }   // 델타 극한을 벗어나면 슬라이더 값으로 돌아간다
    var sV = api.slider({ id: 'mj-finite-well-graphical-v0', label: '깊이 V₀', min: 0.01, max: 2, step: 0.01, value: st.V0,
      format: function (v) { return v.toFixed(2) + ' eV'; }, onInput: function (v) { exitDelta(); st.V0 = v; draw(); } });
    var sA = api.slider({ id: 'mj-finite-well-graphical-a', label: '너비 a', min: 0.1, max: 10, step: 0.05, value: st.a,
      format: function (v) { return v.toFixed(2) + ' nm'; }, onInput: function (v) { exitDelta(); st.a = v; draw(); } });
    var gM = api.group();
    var bE = api.button('전자 mₑ', function () { exitDelta(); st.mr = 1; mark(); draw(); }, { toggle: true, pressed: true, parent: gM });
    var bG = api.button('GaAs 0.067mₑ', function () { exitDelta(); st.mr = 0.067; mark(); draw(); }, { toggle: true, parent: gM });
    function mark() { bE.setAttribute('aria-pressed', st.mr === 1 ? 'true' : 'false'); bG.setAttribute('aria-pressed', st.mr === 1 ? 'false' : 'true'); }
    var gP = api.group();
    function preset(V0, a, mr) { exitDelta(); st.mr = mr; mark(); sV.set(V0); sA.set(a); }
    api.button('문제 2 조건', function () { preset(2.0, 0.8, 1); }, { parent: gP });
    api.button('예제 5 조건', function () { preset(0.25, 10, 0.067); }, { parent: gP });
    var bD = api.button('델타 극한', function () {
      exitDelta(); st.V0 = sV.value; st.a = sA.value;   // 늘 슬라이더 값에서 출발(거듭 눌러도 a 가 한없이 작아지지 않게)
      var alpha = st.V0 * st.a;
      st.delta = { alpha: alpha, a0: st.a, a1: st.a / 2000, t: 0 };
      if (api.reduced) { st.delta.t = 1; stepDelta(0); draw(); } else loop.play();
    }, { primary: true, parent: gP });

    function stepDelta(dt) {
      var d = st.delta; if (!d) return;
      d.t = Math.min(1, d.t + dt / 4);
      st.a = d.a0 * Math.pow(d.a1 / d.a0, d.t);
      st.V0 = d.alpha / st.a;
      if (d.t >= 1) loop.pause();
    }
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      if (st.delta) stepDelta(dt);
      if (st.born > 0) st.born = Math.max(0, st.born - dt);
      draw();
      if (!st.delta && st.born <= 0) loop.pause();
    });
    loop.pause();

    function line(x1, y1, x2, y2, col, w, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.setLineDash(dash || []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function text(t, x, y, col, align, font) { ctx.fillStyle = col; ctx.textAlign = align || 'left'; ctx.font = font; ctx.fillText(t, x, y); }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      var F12 = '12px ' + T.fontBody, F12i = 'italic 12px ' + T.fontBody, F11 = '11px ' + T.fontBody;
      ctx.clearRect(0, 0, W, H);
      var S = solve(), Z = z0(), N = S.length;
      if (N > st.lastN && st.lastN > 0 && !st.delta) { st.born = 2.5; loop.play(); }
      st.lastN = N;
      // ── 왼쪽(또는 위) 창: 그래프 풀이
      var P = narrow ? { x: 40, y: 14, w: W - 56, h: H * 0.42 } : { x: 44, y: 14, w: W * 0.46 - 50, h: H - 50 };
      var zmax = Math.max(3 * Math.PI, Math.min(Z * 1.12 + 0.3, 30 * Math.PI)), ymax = 8;
      var X = function (z) { return P.x + z / zmax * P.w; }, Y = function (v) { return P.y + P.h - v / ymax * P.h; };
      ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
      var H2 = Math.PI / 2, nb = Math.ceil(zmax / H2);
      for (var j = 0; j < nb; j++) {
        ctx.strokeStyle = j % 2 === 0 ? T.figBlue : T.figRed; ctx.lineWidth = 1.8; ctx.beginPath();
        var first = true;
        for (var i = 0; i <= 80; i++) {
          var z = j * H2 + (i + 0.5) / 81 * H2, v = j % 2 === 0 ? Math.tan(z) : -1 / Math.tan(z);
          if (v > ymax * 1.05) break;
          if (first) { ctx.moveTo(X(z), Y(v)); first = false; } else ctx.lineTo(X(z), Y(v));
        }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath(); first = true;
      for (i = 0; i <= 300; i++) {
        z = Z * (0.02 + 0.98 * i / 300); v = rhs(z, Z);
        if (v > ymax * 1.05) continue;
        if (first) { ctx.moveTo(X(z), Y(v)); first = false; } else ctx.lineTo(X(z), Y(v));
      }
      ctx.stroke();
      ctx.restore();
      line(P.x, P.y + P.h, P.x + P.w, P.y + P.h, T.figInk, 1.2); line(P.x, P.y, P.x, P.y + P.h, T.figInk, 1.2);
      // 눈금
      var step = zmax <= 4 * Math.PI ? 1 : zmax <= 12 * Math.PI ? 2 : 10;
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var m = 0; m * H2 <= zmax + 1e-9; m += step) {
        line(X(m * H2), P.y + P.h, X(m * H2), P.y + P.h + 4, T.figInk, 1);
        var lab = m === 0 ? '0' : m === 1 ? 'π/2' : m === 2 ? 'π' : (m % 2 === 0 ? (m / 2) + 'π' : m + 'π/2');
        ctx.fillText(lab, X(m * H2), P.y + P.h + 15);
      }
      ctx.textAlign = 'right';
      [0, 2, 4, 6, 8].forEach(function (v) { ctx.fillText(String(v), P.x - 5, Y(v) + 4); });
      text('z', P.x + P.w, P.y + P.h - 6, T.figInk, 'right', F12i);
      // z₀ 표시
      if (Z < zmax) { line(X(Z), P.y + P.h - 6, X(Z), P.y + P.h + 6, T.figAmber, 2.5); text('z₀', X(Z), P.y + P.h - 10, T.figAmber, 'center', 'italic bold 12px ' + T.fontBody); }
      S.forEach(function (s) {
        if (s.z > zmax) return;
        var yv = Math.min(rhs(s.z, Z), ymax);
        ctx.fillStyle = s.even ? T.figBlue : T.figRed; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(X(s.z), Y(yv), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
      text('tan z (짝)', P.x + P.w - 4, P.y + 14, T.figBlue, 'right', F12);
      text('−cot z (홀)', P.x + P.w - 4, P.y + 30, T.figRed, 'right', F12);
      text('√(z₀²/z² − 1)', P.x + P.w - 4, P.y + 46, T.figInk, 'right', F12);

      // ── 오른쪽(또는 아래) 창: 우물과 준위
      var Q = narrow ? { x: 46, y: H * 0.42 + 50, w: W - 62, h: H * 0.58 - 74 } : { x: W * 0.46 + 46, y: 14, w: W * 0.54 - 60, h: H - 50 };
      var g = S[0], h = st.a / 2;
      var Xr = h + Math.max(0.6 * st.a, g ? Math.min(3.2 / g.kap, 40 * st.a) : st.a);
      var Elow = -Math.min(st.V0, g ? 3.5 * Math.abs(g.E) : st.V0) * 1.06, Etop = 0.16 * Math.abs(Elow);
      var XX = function (x) { return Q.x + (x + Xr) / (2 * Xr) * Q.w; }, YY = function (e) { return Q.y + Q.h - (e - Elow) / (Etop - Elow) * Q.h; };
      ctx.save(); ctx.beginPath(); ctx.rect(Q.x - 2, Q.y, Q.w + 4, Q.h + 2); ctx.clip();
      // 우물 안 칠하기
      var yb = Math.min(YY(-st.V0), Q.y + Q.h + 2);
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(XX(-h), YY(0), XX(h) - XX(-h), yb - YY(0));
      // 무한 우물 준위(회색 점선)
      for (var n = 1; n < 200; n++) {
        var Ei = -st.V0 + n * n * Math.PI * Math.PI * C() / (st.a * st.a);
        if (Ei > Etop) break;
        if (Ei < Elow) continue;
        line(XX(-h), YY(Ei), XX(h), YY(Ei), T.figMuted, 1.2, [3, 3]);
      }
      // 준위와 파동 함수
      var gap = Etop - Elow;
      for (n = 1; n < S.length; n++) gap = Math.min(gap, S[n].E - S[n - 1].E);
      if (S.length === 1) gap = Math.min(gap, Math.abs(S[0].E) * 0.9);
      var ampE = 0.42 * gap;
      S.forEach(function (s) {
        if (s.E < Elow) return;
        var col = s.even ? T.figBlue : T.figRed;
        line(Q.x, YY(s.E), Q.x + Q.w, YY(s.E), col, 1, [5, 4]);
        var mx = 0, NX = 260, i, xs = [], ps = [];
        for (i = 0; i <= NX; i++) { var x = -Xr + 2 * Xr * i / NX; var p = psi(s, x); xs.push(x); ps.push(p); mx = Math.max(mx, Math.abs(p)); }
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        for (i = 0; i <= NX; i++) { var yy = YY(s.E + ampE * ps[i] / mx); if (i) ctx.lineTo(XX(xs[i]), yy); else ctx.moveTo(XX(xs[i]), yy); }
        ctx.stroke();
      });
      // 퍼텐셜
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(XX(-Xr), YY(0)); ctx.lineTo(XX(-h), YY(0)); ctx.lineTo(XX(-h), YY(-st.V0)); ctx.lineTo(XX(h), YY(-st.V0)); ctx.lineTo(XX(h), YY(0)); ctx.lineTo(XX(Xr), YY(0)); ctx.stroke();
      ctx.restore();
      line(Q.x, Q.y + Q.h, Q.x + Q.w, Q.y + Q.h, T.figInk, 1.2); line(Q.x, Q.y, Q.x, Q.y + Q.h, T.figInk, 1.2);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('0', Q.x - 4, YY(0) + 4);
      if (YY(-st.V0) <= Q.y + Q.h) ctx.fillText('−V₀', Q.x - 4, YY(-st.V0) + 4);
      else text('바닥 −V₀ = ' + fmtE(-st.V0) + ' eV (아래로 벗어남)', Q.x + Q.w / 2, Q.y + Q.h - 6, T.figMuted, 'center', F11);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.fillText('−a/2', XX(-h), Q.y + Q.h + 14); ctx.fillText('a/2', XX(h), Q.y + Q.h + 14);
      text('x (가로 범위 ±' + Xr.toFixed(Xr < 1 ? 3 : 2) + ' nm)', Q.x + Q.w, Q.y + Q.h + 28, T.figInk, 'right', F11);
      text('에너지', Q.x + 4, Q.y + 12, T.figInk, 'left', F12);
      text('회색 점선: 같은 너비의 무한 우물', Q.x + Q.w - 2, Q.y + 12, T.figMuted, 'right', F11);
      // 막 태어난 상태 경고
      var top = S[S.length - 1];
      // 둘째 이후의 맨 위 상태가 E = 0 바로 아래(꼬리 1/κ 가 우물 너비보다 길다)일 때만. 바닥 상태 하나뿐인 얕은 우물은 '태어남'이 아니다.
      var fresh = S.length >= 2 && Math.sqrt(Math.max(Z * Z - top.z * top.z, 0)) < 0.5 && !st.delta;
      if (fresh || st.born > 0) {
        var msg = '새 상태가 E = 0 에서 막 태어났다 — 꼬리가 길다';
        ctx.font = 'bold 12px ' + T.fontBody; var tw = ctx.measureText(msg).width;
        ctx.fillStyle = T.figPaper; ctx.fillRect(Q.x + Q.w / 2 - tw / 2 - 6, Q.y + 20, tw + 12, 20);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5; ctx.strokeRect(Q.x + Q.w / 2 - tw / 2 - 6, Q.y + 20, tw + 12, 20);
        text(msg, Q.x + Q.w / 2, Q.y + 34, T.figAmber, 'center', 'bold 12px ' + T.fontBody);
      }
      // 읽기 값
      rZ.set(Z.toFixed(3));
      var Nf = Math.ceil(2 * Z / Math.PI - 1e-12);
      rN.set(N + (N === Nf ? '' : ' (⌈2z₀/π⌉ = ' + Nf + ')') + ' — ' + S.map(function (s) { return s.even ? '짝' : '홀'; }).slice(0, 8).join('·') + (N > 8 ? '…' : ''));
      rE.set(S.slice(0, 5).map(function (s) { return fmtE(s.E); }).join(', ') + (N > 5 ? ', …' : ''));
      var useMeV = st.V0 < 0.5;
      rB.set(S.slice(0, 5).map(function (s) { var b = s.E + st.V0; return useMeV ? (b * 1000).toFixed(1) : b.toFixed(3); }).join(', ') + (useMeV ? ' meV' : ' eV') + (N > 5 ? ' …' : ''));
      var Ed = -Math.pow(st.V0 * st.a, 2) / (4 * C());
      rD.set('바닥 ' + fmtE(g.E) + ' eV  ↔  −m(V₀a)²/2ħ² = ' + fmtE(Ed) + ' eV');
      if (st.delta) rS.set('델타 극한 진행: a = ' + (st.a < 0.01 ? st.a.toExponential(2) : st.a.toFixed(4)) + ' nm, V₀ = ' + st.V0.toFixed(0) + ' eV (V₀a = ' + st.delta.alpha.toFixed(3) + ' eV·nm 고정)');
      else rS.set(fresh ? '맨 위 상태가 E = 0 바로 아래 — z₀ 가 π/2 의 정수배를 막 넘었다' : (N === 1 ? '상태 하나 — 1차원에서는 아무리 얕아도 하나는 있다' : '짝·홀이 번갈아 나온다'));
    }
    api.onResize(draw);
    draw();
  },
});
