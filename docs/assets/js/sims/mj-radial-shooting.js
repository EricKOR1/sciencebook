/* 양자역학 6 ③: 지름 방정식 쏘아 맞추기(shooting).
   무차원 꼴 u'' = [l(l+1)/r² + v(r) − ε] u 를 원점에서 u₀ = 0, u₁ = h^(l+1) 로 출발해 누메로프법으로 적분한다.
   쿨롱:   r 은 a₀, v = −2Z/r,            ε = E/E_R               (고유값 −Z²/n²)
   무한 구형 우물: r 은 a, v = 0 (r < a), u(a) = 0 이 조건, ε = π²·E/E_1s  (고유값 β²/π²)
   유한 구형 우물: r 은 a, v = −z₀² (r < a), z₀ = 6, ε = z₀²·E/V₀
   등방 진동자: r 은 x₀ = √(ħ/μω), u'' = [r² + l(l+1)/r² − 2E/ħω] u  (고유값 2n_r + l + 3/2) */
Sims.register('mj-radial-shooting', {
  title: '지름 방정식 쏘아 맞추기 — 틀린 에너지의 해는 먼 곳에서 발산한다',
  caption: '퍼텐셜과 l 을 고르고 에너지 E 를 조금씩 바꿔 보자. 위 그래프는 유효 퍼텐셜 V_eff(r) 와 지금의 E(점선), 고전적 전환점(점)이고, 아래는 원점에서 u ≈ r^(l+1) 로 출발해 누메로프법으로 적분한 u(r) 이다. E 가 고유값을 지나면 먼 곳에서 u 가 휘는 방향(+∞ 또는 −∞)이 뒤집히고, 고유값에서만 u 가 0 으로 간다(무한 우물은 벽 r = a 에서 0). ‘가까운 고유값 찾기’는 휘는 방향이 바뀌는 E 를 이분법으로 찾아 오른쪽 사다리에 적는다. 쿨롱 퍼텐셜에서 여러 l 의 고유값을 찾으면 같은 n 의 서로 다른 l 이 같은 높이에 모인다(n² 축퇴). 단위: 쿨롱은 a₀ 와 E_R, 우물은 반지름 a 와 E_1s(무한)·V₀(유한, z₀ = 6), 진동자는 x₀ 와 ħω. u 는 전환점 안쪽의 최댓값이 1 이 되게 맞춘 임의 단위이다.',
  init: function (api) {
    var Z0 = 6;
    var POT = {
      coul: { name: '쿨롱 −Z/r', unit: 'E_R', rng: function () { return [-1.2 * st.Z * st.Z, -0.025 * st.Z * st.Z]; }, step: function () { return 0.0005 * st.Z * st.Z; },
        eps: function (D) { return D; }, disp: function (e) { return e; }, v: function (r) { return -2 * st.Z / r; } },
      inf: { name: '무한 구형 우물', unit: 'E_1s', rng: function () { return [0.3, 12]; }, step: function () { return 0.002; },
        eps: function (D) { return D * Math.PI * Math.PI; }, disp: function (e) { return e / (Math.PI * Math.PI); }, v: function () { return 0; } },
      fin: { name: '유한 구형 우물', unit: 'V₀', rng: function () { return [-0.99, -0.01]; }, step: function () { return 0.0005; },
        eps: function (D) { return D * Z0 * Z0; }, disp: function (e) { return e / (Z0 * Z0); }, v: function (r) { return r < 1 ? -Z0 * Z0 : 0; } },
      osc: { name: '3차원 등방 진동자', unit: 'ħω', rng: function () { return [0.6, 8]; }, step: function () { return 0.002; },
        eps: function (D) { return 2 * D; }, disp: function (e) { return e / 2; }, v: function (r) { return r * r; } },
    };
    var st = { pot: 'coul', l: 0, Z: 1, D: -0.9, found: [], msg: '' };
    var N = 2400;

    function veff(r) { return st.l * (st.l + 1) / (r * r) + POT[st.pot].v(r); }   // ε 단위
    function rEndFor(eps) {
      if (st.pot === 'inf') return 1;
      var k = Math.sqrt(Math.max(-eps, 1e-6));
      if (st.pot === 'coul') { var rt = outerTurn(eps, 400 / st.Z); return Math.min(rt + 7 / k, 260 / st.Z); }
      if (st.pot === 'fin') { var want = 1 + 7 / k, opts = [2, 3, 4, 5, 6, 8]; for (var q = 0; q < opts.length; q++) if (opts[q] >= want) return opts[q]; return 8; }  // r = a 가 격자점에 오도록
      return Math.sqrt(Math.max(eps, 1)) + 3.2;
    }
    function outerTurn(eps, rmax) { // V_eff = ε 의 가장 바깥 점
      var r = rmax, dr = rmax / 4000;
      for (var i = 0; i < 4000; i++) { if (veff(r) < eps) return r; r -= dr; }
      return 1;
    }
    function integrate(eps, rEnd) {
      var h = rEnd / N, u = new Float64Array(N + 1), f = new Float64Array(N + 1), i, c = h * h / 12;
      for (i = 1; i <= N; i++) f[i] = veff(i * h) - eps;
      u[0] = 0; u[1] = Math.pow(h, st.l + 1);
      for (i = 1; i < N; i++) {
        u[i + 1] = (2 * u[i] * (1 + 5 * c * f[i]) - u[i - 1] * (1 - c * f[i - 1]) * (i > 1 ? 1 : 0)) / (1 - c * f[i + 1]);
        if (Math.abs(u[i + 1]) > 1e250) { for (var j = i + 2; j <= N; j++) u[j] = u[i + 1]; break; }
      }
      return { u: u, h: h, rEnd: rEnd };
    }
    function tail(eps, rEnd) { var s = integrate(eps, rEnd); return s.u[N]; }

    function bisect(a, b, rEnd) {
      var ga = tail(a, rEnd);
      for (var k = 0; k < 60; k++) { var m = (a + b) / 2, gm = tail(m, rEnd); if (gm * ga <= 0) b = m; else { a = m; ga = gm; } }
      return (a + b) / 2;
    }
    function bracket(eps, rEnd, d, kmax, lo, hi) {
      var g0 = tail(eps, rEnd);
      for (var k = 1; k <= kmax; k++) {
        var up = eps + k * d, dn = eps - k * d;
        if (up <= hi && tail(up, rEnd) * g0 <= 0) return [up - d, up];
        if (dn >= lo && tail(dn, rEnd) * g0 <= 0) return [dn, dn + d];
      }
      return null;
    }
    function findEigen() {
      var eps = POT[st.pot].eps(st.D), R = POT[st.pot].rng();
      var lo = POT[st.pot].eps(R[0]), hi = POT[st.pot].eps(R[1]), d = (hi - lo) / 600;
      var br = bracket(eps, rEndFor(eps), d, 600, lo, hi);
      if (!br) { st.msg = '이 범위에서 고유값을 찾지 못했다'; draw(); return; }
      var e = bisect(br[0], br[1], rEndFor(eps));
      // 끝점 r 을 고유값에 맞춰 다시 잡고 한 번 더 다듬는다(그림과 같은 격자)
      for (var it = 0; it < 2; it++) {
        var rE2 = rEndFor(e), b2 = bracket(e, rE2, d / 50, 100, lo, hi);
        if (b2) e = bisect(b2[0], b2[1], rE2);
      }
      var D = POT[st.pot].disp(e);
      eSl.set(D);
      var nodes = countNodes(integrate(e, rEndFor(e)), e);
      var dup = st.found.some(function (q) { return q.pot === st.pot && q.l === st.l && q.Z === st.Z && Math.abs(q.D - D) < 1e-4 * Math.max(1, Math.abs(D)); });
      if (!dup) st.found.push({ pot: st.pot, l: st.l, Z: st.Z, D: D, nodes: nodes });
      st.msg = '고유값 E = ' + fmt(D) + ' ' + POT[st.pot].unit + ' (l = ' + st.l + ', 마디 ' + nodes + '개' + (st.pot === 'coul' ? ', n = ' + (nodes + st.l + 1) : '') + ')';
      draw();
    }
    function countNodes(s, eps) {
      // 마디는 바깥 전환점 안쪽(조금 너머까지)에서만 센다 — 먼 곳에서 발산하며 생기는 부호 바뀜은 빼고 센다
      var u = s.u, mx = 0, i, n = 0, last = 0, lim;
      lim = st.pot === 'inf' ? N - 3 : Math.min(N, Math.round(outerTurn(eps, s.rEnd) * 1.25 / s.h));
      for (i = 1; i <= lim; i++) mx = Math.max(mx, Math.abs(u[i]));
      for (i = 2; i <= lim; i++) {
        if (u[i] === 0) continue;
        var sg = u[i] > 0 ? 1 : -1;
        if (last && sg !== last && Math.abs(u[i]) < 0.5 * mx) n++;
        last = sg;
      }
      return n;
    }
    function fmt(v) { return (Math.abs(v) < 0.1 ? v.toFixed(4) : v.toFixed(3)).replace('-', '−'); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '유효 퍼텐셜, 적분한 u(r), 찾은 고유값 사다리' });
    var ctx = cv.ctx;
    var rE = api.readout('E'), rS = api.readout('먼 곳의 u'), rN = api.readout('마디 수(전환점 안)');

    var pg = api.group(), pbtn = {};
    ['coul', 'inf', 'fin', 'osc'].forEach(function (k) {
      pbtn[k] = api.button(POT[k].name, function () {
        st.pot = k; Object.keys(pbtn).forEach(function (q) { pbtn[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); });
        zLab.style.display = k === 'coul' ? '' : 'none';
        setRange(k === 'coul' ? -0.9 * st.Z * st.Z : k === 'inf' ? 1.5 : k === 'fin' ? -0.9 : 2.0); st.msg = ''; draw();
      }, { toggle: true, pressed: k === 'coul', parent: pg });
    });
    var lSl = api.slider({ id: 'mj-radial-shooting-l', label: '각운동량 l', min: 0, max: 4, step: 1, value: 0, format: function (v) { return v + ' (' + 'spdfg'[v] + ')'; }, onInput: function (v) { st.l = v; st.msg = ''; draw(); } });
    var eSl = api.slider({ id: 'mj-radial-shooting-e', label: '에너지 E', min: -1.2, max: -0.025, step: 'any', value: st.D, format: function (v) { return fmt(v) + ' ' + POT[st.pot].unit; }, onInput: function (v) { st.D = v; draw(); } });
    var zSl = api.slider({ id: 'mj-radial-shooting-z', label: '핵전하 Z', min: 1, max: 3, step: 1, value: 1, format: String, onInput: function (v) { var k = v * v / (st.Z * st.Z); st.Z = v; setRange(st.D * k); draw(); } });
    var zLab = zSl.input.parentNode;
    function setRange(D) {
      var R = POT[st.pot].rng(), s = POT[st.pot].step();
      eSl.input.min = R[0]; eSl.input.max = R[1];
      D = Math.min(R[1], Math.max(R[0], D)); st.D = D; eSl.input.value = D; eSl.set(D);
    }
    var bg = api.group();
    [['◀◀', -20], ['◀', -1], ['▶', 1], ['▶▶', 20]].forEach(function (q) {
      api.button(q[0], function () { var R = POT[st.pot].rng(); var D = Math.min(R[1], Math.max(R[0], st.D + q[1] * POT[st.pot].step())); eSl.set(D); }, { parent: bg });
    });
    api.button('가까운 고유값 찾기', findEigen, { primary: true, parent: bg });
    api.button('사다리 지우기', function () { st.found = []; st.msg = ''; draw(); }, { parent: bg });

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, P = POT[st.pot];
      ctx.clearRect(0, 0, w, h);
      var eps = P.eps(st.D), rEnd = rEndFor(eps), s = integrate(eps, rEnd), u = s.u, i;
      var G1, G2, G3;
      if (narrow) {
        var hh = (h - 110) / 3.1;
        G1 = { x: 46, y: 10, w: w - 58, h: hh }; G2 = { x: 46, y: G1.y + hh + 34, w: w - 58, h: hh * 1.1 }; G3 = { x: 46, y: G2.y + hh * 1.1 + 52, w: w - 58, h: hh - 18 };
      } else {
        var lw = w * 0.62;
        G1 = { x: 56, y: 10, w: lw - 70, h: (h - 86) / 2 }; G2 = { x: 56, y: G1.y + G1.h + 36, w: lw - 70, h: (h - 86) / 2 };
        G3 = { x: lw + 40, y: 24, w: w - lw - 54, h: h - 60 };
      }
      ctx.font = '11px ' + T.fontMono;
      // --- V_eff ---
      var yr = st.pot === 'coul' ? [-1.3 * st.Z * st.Z, 0.5 * st.Z * st.Z] : st.pot === 'inf' ? [0, 13] : st.pot === 'fin' ? [-1.1, 0.6] : [0, 9];
      var X = function (r) { return G1.x + r / rEnd * G1.w; }, Y1 = function (v) { return G1.y + G1.h - (v - yr[0]) / (yr[1] - yr[0]) * G1.h; };
      box(T, G1); axisX(T, G1, rEnd, false);
      ctx.save(); ctx.beginPath(); ctx.rect(G1.x, G1.y, G1.w, G1.h); ctx.clip();
      if (yr[0] < 0) { line(T.rule, G1.x, Y1(0), G1.x + G1.w, Y1(0), 1); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
      var rlim = st.pot === 'inf' ? 1 : rEnd;
      for (i = 1; i <= 600; i++) { var r = i / 600 * rlim, v = P.disp(veff(r)); var yy = Y1(Math.max(yr[0] - 1, Math.min(yr[1] + 1, v))); if (i === 1) ctx.moveTo(X(r), yy); else ctx.lineTo(X(r), yy); }
      ctx.stroke();
      if (st.pot === 'inf') { line(T.figInk, X(1), G1.y, X(1), G1.y + G1.h, 3); }
      ctx.setLineDash([6, 4]); line(T.figRed, G1.x, Y1(st.D), G1.x + G1.w, Y1(st.D), 1.6); ctx.setLineDash([]);
      // 전환점
      var prev = null;
      for (i = 1; i <= 2000; i++) {
        var rr = i / 2000 * rlim, d = veff(rr) - eps, sg = d > 0;
        if (prev !== null && sg !== prev) { dot(X(rr), Y1(st.D), 4.5, T.figRed); }
        prev = sg;
      }
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('V_eff(r) 와 E (' + P.unit + ' 단위)', G1.x + 6, G1.y + 14);
      ctx.fillStyle = T.figRed; ctx.fillText('점: 고전적 전환점', G1.x + 6, G1.y + 30);
      yTicks(T, G1, yr, Y1);
      // --- u(r) ---
      var rt = st.pot === 'inf' ? 1 : outerTurn(eps, rEnd), it = Math.min(N, Math.round(rt / s.h)), mx = 0;
      for (i = 1; i <= it; i++) mx = Math.max(mx, Math.abs(u[i]));
      if (!mx) mx = 1;
      var Y2 = function (v) { return G2.y + G2.h / 2 - v / 1.7 * G2.h / 2; };
      box(T, G2); axisX(T, G2, rEnd, true);
      line(T.rule, G2.x, Y2(0), G2.x + G2.w, Y2(0), 1);
      ctx.save(); ctx.beginPath(); ctx.rect(G2.x, G2.y, G2.w, G2.h); ctx.clip();
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(X(0), Y2(0));
      var iq = 0;
      for (i = 0; i <= N; i += 2) { var q = u[i] / mx; if (q * q > 1.6) break; iq = i; ctx.lineTo(X(i * s.h), Y2(q * q)); }
      ctx.lineTo(X(iq * s.h), Y2(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      var exitI = -1;
      for (i = 0; i <= N; i += 2) { var v2 = u[i] / mx; if (exitI < 0 && Math.abs(v2) > 1.7) exitI = i; var y2 = Y2(Math.max(-1.75, Math.min(1.75, v2))); if (i === 0) ctx.moveTo(X(0), y2); else ctx.lineTo(X(i * s.h), y2); }
      ctx.stroke();
      if (st.pot === 'inf') line(T.figInk, X(1), G2.y, X(1), G2.y + G2.h, 3);
      ctx.restore();
      var endv = u[N] / mx, state;
      if (st.pot === 'inf') state = Math.abs(endv) < 0.02 ? '벽에서 0 (고유값)' : (endv > 0 ? '벽에서 u > 0' : '벽에서 u < 0');
      else state = Math.abs(endv) < 0.05 ? '0 으로 간다 (고유값)' : (endv > 0 ? '+∞ 로 발산' : '−∞ 로 발산');
      if (exitI > 0 && st.pot !== 'inf') {
        var xe = X(exitI * s.h), up = u[exitI] > 0;
        ctx.fillStyle = up ? T.figBlue : T.figRed; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(up ? '+∞ 로 휜다 ↑' : '−∞ 로 휜다 ↓', Math.max(G2.x + 120, xe - 6), up ? G2.y + 16 : G2.y + G2.h - 8);
      }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('u(r) (파랑), |u|² (회색)', G2.x + 6, G2.y + G2.h - 8 - (exitI > 0 && u[exitI] < 0 ? 16 : 0));
      ctx.textAlign = 'center'; ctx.fillText(st.pot === 'coul' ? 'r / a₀' : st.pot === 'osc' ? 'r / x₀' : 'r / a', G2.x + G2.w / 2, G2.y + G2.h + 27);
      // --- 사다리 ---
      ladder(T, G3);
      rE.set(fmt(st.D) + ' ' + P.unit);
      rS.set(state);
      rN.set(countNodes(s, eps) + '개' + (st.msg ? ' · ' + st.msg : ''));
    }
    function ladder(T, G) {
      box(T, G);
      var list = st.found.filter(function (q) { return q.pot === st.pot && (st.pot !== 'coul' || q.Z === st.Z); });
      var R = POT[st.pot].rng(), lo = R[0], hi = R[1];
      if (st.pot === 'coul') hi = 0;
      var Y = function (v) { return G.y + G.h - 14 - (v - lo) / (hi - lo) * (G.h - 28); };
      var cw = G.w / 5;
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      for (var l = 0; l < 5; l++) ctx.fillText('l=' + l, G.x + cw * (l + 0.5), G.y + G.h + 14);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText('찾은 고유값', G.x + 4, G.y - 8);
      ctx.setLineDash([5, 4]); line(T.figRed, G.x, Y(st.D), G.x + G.w, Y(st.D), 1.2); ctx.setLineDash([]);
      // 같은 높이 묶음
      list.forEach(function (q) {
        var same = list.filter(function (p) { return Math.abs(p.D - q.D) < 2e-3 * Math.max(0.05, Math.abs(q.D)); });
        if (same.length > 1) {
          var ls = same.map(function (p) { return p.l; }), a = Math.min.apply(null, ls), b = Math.max.apply(null, ls);
          ctx.fillStyle = T.figSoftAmber; ctx.fillRect(G.x + cw * a + 2, Y(q.D) - 9, cw * (b - a + 1) - 4, 18);
        }
      });
      list.forEach(function (q) {
        var x = G.x + cw * (q.l + 0.5), y = Y(q.D);
        line(T.figBlue, x - cw * 0.38, y, x + cw * 0.38, y, 3);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
        var tag = st.pot === 'coul' ? 'n=' + (q.nodes + q.l + 1) : '마디' + q.nodes;
        ctx.fillText(tag, x, y - 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.fillText(fmt(hi) + ' ' + POT[st.pot].unit, G.x + 3, G.y + 12);
      ctx.fillText(fmt(lo), G.x + 3, G.y + G.h - 3);
      if (!list.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('아직 없음', G.x + G.w / 2, G.y + G.h / 2); }
    }
    function box(T, G) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, G.w, G.h); }
    function line(c, x1, y1, x2, y2, wd) { ctx.strokeStyle = c; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function dot(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
    function axisX(T, G, R, lab) {
      var stp = nice(R / 5); ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      for (var r = 0; r <= R + 1e-9; r += stp) { ctx.fillText(+r.toFixed(2) + '', G.x + r / R * G.w, G.y + G.h + 13); }
    }
    function yTicks(T, G, yr, Y) {
      var stp = nice((yr[1] - yr[0]) / 4); ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (var v = Math.ceil(yr[0] / stp) * stp; v <= yr[1] + 1e-9; v += stp) ctx.fillText((+v.toFixed(2) + '').replace('-', '−'), G.x - 4, Y(v) + 4);
    }
    function nice(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    api.onResize(draw);
    draw();
  },
});
