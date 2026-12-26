/* 생태학 6 ⑤ 희박화 곡선과 다양성 프로파일 — 두 군집의 순서가 뒤집히는 두 자리 */
Sims.register('mj-hill-profile-cross', {
  title: '희박화 곡선과 다양성 프로파일 — 순서는 어디서 뒤집히는가',
  caption: '두 가상 군집 A·B 의 종 수와 치우침을 바꾸어 보자. 왼쪽은 개체 기반 희박화 곡선 ' +
    'E[Sₙ] = Σ[1 − C(N−Nᵢ, n)/C(N, n)], 오른쪽은 다양성 프로파일 ' +
    '(q차 힐 수)로, 두 곡선이 만나면 그 자리에 ‘순서가 뒤집히는 곳’이 뜬다. ' +
    '‘군집 B 의 1위 종 개체 수’만 움직여 보면 두 교차점이 함께 움직이는 것이 보인다 — ' +
    '우점이 세질수록 희박화 교차는 오른쪽으로, 프로파일 교차는 왼쪽으로 간다. ' +
    '슬라이더로 정한 표본 크기 n 과 차수 q 자리의 값은 아래 화면과 표에 나온다. ' +
    '가정: 군집은 종 수와 기하 급수 비로 만든 가상 자료여서 교재의 예제·탐구 활동 자료와 다르다 ' +
    '(그쪽 계산은 손으로 해 보아야 한다). 개체를 독립적으로 뽑는다고 보았으므로 ' +
    '방형구·함정처럼 몰려 있는 표본에는 그대로 쓸 수 없고, 포괄도는 한 마리만 나온 종의 수로 어림한 ' +
    '1 − F₁/N 이다. 난수를 쓰지 않으므로 같은 설정이면 언제나 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-hpc';
    var st = { SA: 7, kA: 0.95, NA: 150, SB: 13, top: 100, kB: 0.60, rest: 180, n: 60, q: 1.5 };

    /* ── 수치 도구 ── */
    var GC = [76.18009172947146, -86.50532032941677, 24.01409824083091,
      -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    function lgamma(x) {
      var y = x, tmp = x + 5.5, ser = 1.000000000190015;
      tmp -= (x + 0.5) * Math.log(tmp);
      for (var j = 0; j < 6; j++) { y += 1; ser += GC[j] / y; }
      return -tmp + Math.log(2.5066282746310005 * ser / x);
    }
    function lcomb(a, b) {
      if (b < 0 || b > a) return -Infinity;
      return lgamma(a + 1) - lgamma(b + 1) - lgamma(a - b + 1);
    }
    function geo(S, k, total) {
      var raw = [], s = 0, i;
      for (i = 0; i < S; i++) { raw.push(Math.pow(k, i)); s += raw[i]; }
      var out = [];
      for (i = 0; i < S; i++) out.push(Math.max(1, Math.round(total * raw[i] / s)));
      return out;
    }
    function comms() {
      var A = geo(st.SA, st.kA, st.NA);
      var B = [Math.round(st.top)].concat(geo(st.SB - 1, st.kB, st.rest));
      return { A: A, B: B };
    }
    function tot(ns) { var s = 0; for (var i = 0; i < ns.length; i++) s += ns[i]; return s; }
    function ESn(ns, n) {
      var N = tot(ns), t = 0;
      if (n <= 0) return 0;
      if (n >= N) return ns.length;
      for (var i = 0; i < ns.length; i++) {
        var m = N - ns[i];
        t += (m >= n) ? 1 - Math.exp(lcomb(m, n) - lcomb(N, n)) : 1;
      }
      return t;
    }
    function props(ns) {
      var N = tot(ns), p = [];
      for (var i = 0; i < ns.length; i++) p.push(ns[i] / N);
      return p;
    }
    function shannon(p) {
      var h = 0;
      for (var i = 0; i < p.length; i++) if (p[i] > 0) h -= p[i] * Math.log(p[i]);
      return h;
    }
    function hill(p, q) {
      if (Math.abs(q - 1) < 1e-9) return Math.exp(shannon(p));
      var s = 0;
      for (var i = 0; i < p.length; i++) s += Math.pow(p[i], q);
      return Math.pow(s, 1 / (1 - q));
    }
    function cover(ns) {
      var f1 = 0;
      for (var i = 0; i < ns.length; i++) if (ns[i] === 1) f1++;
      return 1 - f1 / tot(ns);
    }
    function crossing(f, lo, hi, steps) {
      var prev = null, px = lo, i, x, d;
      for (i = 0; i <= steps; i++) {
        x = lo + (hi - lo) * i / steps; d = f(x);
        if (prev !== null && prev * d < 0) {
          var a = px, b = x, fa = prev;
          for (var j = 0; j < 40; j++) {
            var m = (a + b) / 2, fm = f(m);
            if (fa * fm <= 0) b = m; else { a = m; fa = fm; }
          }
          return (a + b) / 2;
        }
        prev = d; px = x;
      }
      return null;
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.72 : 0.60; },
      label: '왼쪽은 두 군집의 개체 기반 희박화 곡선, 오른쪽은 두 군집의 다양성 프로파일. 곡선이 만나는 자리에 표시가 뜬다.'
    });
    var ctx = cv.ctx, T;

    var rES = api.readout('지금 n 에서 기대 종 수 (A / B) ');
    var rQD = api.readout('지금 q 에서 유효 종 수 (A / B) ');
    var rH = api.readout('섀넌 H′ (A / B) ');
    var rD12 = api.readout('유효 종 수 1차·2차 (A / B) ');
    var rC = api.readout('포괄도 (A / B) ');
    var rX = api.readout('교차하는 자리 ');

    api.slider({ id: ID + '-sa', label: '군집 A 의 종 수', min: 4, max: 16, step: 1, value: st.SA,
      format: function (v) { return v.toFixed(0) + ' 종'; },
      onInput: function (v) { st.SA = v; redraw(); } });
    api.slider({ id: ID + '-sb', label: '군집 B 의 종 수', min: 4, max: 16, step: 1, value: st.SB,
      format: function (v) { return v.toFixed(0) + ' 종'; },
      onInput: function (v) { st.SB = v; redraw(); } });
    var sTop = api.slider({ id: ID + '-top', label: '군집 B 의 1위 종 개체 수', min: 20, max: 400, step: 5, value: st.top,
      format: function (v) { return v.toFixed(0) + ' 마리'; },
      onInput: function (v) { st.top = v; redraw(); } });
    api.slider({ id: ID + '-n', label: '표본 크기 n', min: 5, max: 150, step: 1, value: st.n,
      format: function (v) { return v.toFixed(0) + ' 마리'; },
      onInput: function (v) { st.n = v; redraw(); } });
    api.slider({ id: ID + '-q', label: '차수 q', min: 0, max: 4, step: 0.05, value: st.q,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.q = v; redraw(); } });

    var g = api.group();
    var PRE = [
      { nm: '고른 A · 치우친 B', SA: 7, kA: 0.95, SB: 13, top: 100 },
      { nm: '둘 다 고름', SA: 7, kA: 0.95, SB: 13, top: 35 },
      { nm: '둘 다 치우침', SA: 7, kA: 0.55, SB: 13, top: 180 },
    ];
    var pb = PRE.map(function (o, i) {
      return api.button(o.nm, function () {
        st.SA = o.SA; st.kA = o.kA; st.SB = o.SB; st.top = o.top;
        sTop.set(o.top);
        pb.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); });
        redraw();
      }, { toggle: true, pressed: i === 0, parent: g });
    });

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function chip(str, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      var ww = ctx.measureText(str).width, a = o.a || 'left';
      var bx = a === 'center' ? x - ww / 2 : a === 'right' ? x - ww : x;
      ctx.globalAlpha = 0.97; ctx.fillStyle = T.figPaper;
      ctx.fillRect(bx - 3, y - (o.z || 12) - 1, ww + 6, (o.z || 12) + 6);
      ctx.globalAlpha = 1;
      txt(str, x, y, o);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function dot(x, y, r, fill, strokeC, wid) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
      ctx.fillStyle = fill; ctx.fill();
      if (strokeC) { ctx.strokeStyle = strokeC; ctx.lineWidth = wid || 1.4; ctx.stroke(); }
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var c = comms(), A = c.A, B = c.B;
      var NA = tot(A), NB = tot(B);
      var pA = props(A), pB = props(B);
      var smax = Math.max(A.length, B.length) + 1.5;
      var tableH = narrow ? 0 : 92;
      var P1, P2;
      if (narrow) {
        P1 = { L: 48, R: w - 12, T: 26, B: h * 0.46 - 24 };
        P2 = { L: 48, R: w - 12, T: h * 0.53 + 6, B: h - 28 };
      } else {
        P1 = { L: 52, R: w / 2 - 24, T: 26, B: h - tableH - 36 };
        P2 = { L: w / 2 + 44, R: w - 14, T: 26, B: h - tableH - 36 };
      }

      /* ── 왼쪽: 희박화 ── */
      var nmax = Math.max(NA, NB);
      var x1 = function (n) { return P1.L + n / nmax * (P1.R - P1.L); };
      var y1 = function (v) { return P1.B - v / smax * (P1.B - P1.T); };
      seg(P1.L, P1.B, P1.R, P1.B, T.figMuted, 1.4); seg(P1.L, P1.B, P1.L, P1.T, T.figMuted, 1.4);
      var dn = nmax <= 300 ? 50 : (nmax <= 700 ? 100 : 200);
      for (var n0 = 0; n0 <= nmax; n0 += dn) {
        seg(x1(n0), P1.B, x1(n0), P1.B + 4, T.figMuted, 1.2);
        txt(String(n0), x1(n0), P1.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      for (var s0 = 0; s0 <= smax; s0 += 2) {
        seg(P1.L, y1(s0), P1.R, y1(s0), T.rule, 1, [3, 4]);
        txt(String(s0), P1.L - 6, y1(s0) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      function rare(ns, col, wid) {
        var N = tot(ns);
        ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = wid;
        for (var i = 0; i <= 200; i++) {
          var n = N * i / 200, yy = y1(ESn(ns, n));
          if (i === 0) ctx.moveTo(x1(0), y1(0)); else ctx.lineTo(x1(n), yy);
        }
        ctx.stroke();
      }
      rare(A, T.figBlue, 2.6); rare(B, T.figAmber, 2.6);
      var nx = crossing(function (n) { return ESn(A, n) - ESn(B, n); }, 2, Math.min(NA, NB), 120);
      if (nx) {
        dot(x1(nx), y1(ESn(A, nx)), 6.0, T.figPaper, T.figInk, 2.0);
        var cx1 = Math.min(Math.max(x1(nx), P1.L + 54), P1.R - 54);
        var cy1 = y1(ESn(A, nx));
        var cu1 = cy1 - 38 > P1.T;
        drawX1 = function () {
          if (Math.abs(cx1 - x1(nx)) > 22) seg(x1(nx), cy1, cx1 - 44, cu1 ? cy1 - 20 : cy1 + 24, T.figInk, 1.0);
          chip('순서가 뒤집히는 곳', cx1, cu1 ? cy1 - 26 : cy1 + 38, { a: 'center', c: T.figInk, z: 11, b: true });
          chip('n = ' + nx.toFixed(0), cx1, cu1 ? cy1 - 11 : cy1 + 23, { a: 'center', c: T.figInk, z: 11 });
        };
      }
      seg(x1(st.n), P1.B, x1(st.n), P1.T, T.figViolet, 1.3, [5, 4]);
      dot(x1(st.n), y1(ESn(A, st.n)), 4.6, T.figBlue, T.figPaper);
      dot(x1(st.n), y1(ESn(B, st.n)), 4.6, T.figAmber, T.figPaper);
      chip('n', x1(st.n) + 4, P1.B - 6, { c: T.figViolet, z: 11, b: true });
      if (drawX1) drawX1();
      txt('기대 종 수 E[Sₙ]', P1.L - 42, P1.T - 10, { c: T.figInk, z: 11 });
      txt('뽑은 개체 수 n', (P1.L + P1.R) / 2, P1.B + 30, { a: 'center', c: T.figInk, z: 12 });
      chip('군집 A', P1.L + 8, P1.T + 14, { c: T.figBlue, z: 11, b: true });
      chip('군집 B', P1.L + 62, P1.T + 14, { c: T.figAmber, z: 11, b: true });

      /* ── 오른쪽: 다양성 프로파일 ── */
      var x2 = function (q) { return P2.L + q / 4 * (P2.R - P2.L); };
      var y2 = function (v) { return P2.B - v / smax * (P2.B - P2.T); };
      seg(P2.L, P2.B, P2.R, P2.B, T.figMuted, 1.4); seg(P2.L, P2.B, P2.L, P2.T, T.figMuted, 1.4);
      for (var q0 = 0; q0 <= 4; q0 += 1) {
        seg(x2(q0), P2.B, x2(q0), P2.B + 4, T.figMuted, 1.2);
        txt(String(q0), x2(q0), P2.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      for (var s1 = 0; s1 <= smax; s1 += 2) {
        seg(P2.L, y2(s1), P2.R, y2(s1), T.rule, 1, [3, 4]);
        txt(String(s1), P2.L - 6, y2(s1) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      function prof(p, col) {
        ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 2.6;
        for (var i = 0; i <= 200; i++) {
          var q = 4 * i / 200, yy = y2(hill(p, q));
          if (i === 0) ctx.moveTo(x2(q), yy); else ctx.lineTo(x2(q), yy);
        }
        ctx.stroke();
      }
      prof(pA, T.figBlue); prof(pB, T.figAmber);
      var qx = crossing(function (q) { return hill(pA, q) - hill(pB, q); }, 0.001, 4, 160);
      if (qx) {
        dot(x2(qx), y2(hill(pA, qx)), 6.0, T.figPaper, T.figInk, 2.0);
        var cx2 = Math.min(Math.max(x2(qx), P2.L + 54), P2.R - 54);
        var cy2 = y2(hill(pA, qx));
        var cu2 = cy2 - 38 > P2.T;
        drawX2 = function () {
          if (Math.abs(cx2 - x2(qx)) > 22) seg(x2(qx), cy2, cx2 - 44, cu2 ? cy2 - 20 : cy2 + 24, T.figInk, 1.0);
          chip('순서가 뒤집히는 곳', cx2, cu2 ? cy2 - 26 : cy2 + 38, { a: 'center', c: T.figInk, z: 11, b: true });
          chip('q = ' + qx.toFixed(2), cx2, cu2 ? cy2 - 11 : cy2 + 23, { a: 'center', c: T.figInk, z: 11 });
        };
      }
      seg(x2(st.q), P2.B, x2(st.q), P2.T, T.figViolet, 1.3, [5, 4]);
      dot(x2(st.q), y2(hill(pA, st.q)), 4.6, T.figBlue, T.figPaper);
      dot(x2(st.q), y2(hill(pB, st.q)), 4.6, T.figAmber, T.figPaper);
      chip('q', x2(st.q) + 4, P2.B - 6, { c: T.figViolet, z: 11, b: true });
      if (drawX2) drawX2();
      txt('유효 종 수 (q차 힐 수)', P2.L - 42, P2.T - 10, { c: T.figInk, z: 11 });
      txt('차수 q', (P2.L + P2.R) / 2, P2.B + 30, { a: 'center', c: T.figInk, z: 12 });

      /* ── 아래: 표 ── */
      if (!narrow) {
        var ty = h - tableH + 10;
        var cols = ['군집', 'N', '관찰 종 수', '기대 종 수 E[Sₙ]', '섀넌 H′', '유효 1차', '유효 2차', '유효 q차', '포괄도'];
        var cw = (w - 64) / cols.length;
        cols.forEach(function (c0, i) {
          txt(c0, 32 + cw * i + cw / 2, ty, { a: 'center', c: T.figMuted, z: 11, b: true });
        });
        seg(32, ty + 7, w - 32, ty + 7, T.rule, 1);
        [['A', A, pA, T.figBlue], ['B', B, pB, T.figAmber]].forEach(function (row, ri) {
          var ns = row[1], p = row[2], yy = ty + 28 + ri * 24;
          var vals = ['군집 ' + row[0], String(tot(ns)), String(ns.length),
            ESn(ns, st.n).toFixed(2), shannon(p).toFixed(3),
            hill(p, 1).toFixed(2), hill(p, 2).toFixed(2), hill(p, st.q).toFixed(2),
            cover(ns).toFixed(4)];
          vals.forEach(function (v, i) {
            txt(v, 32 + cw * i + cw / 2, yy, { a: 'center', c: i === 0 ? row[3] : T.figInk, z: 11, b: i === 0 });
          });
        });
      }
    }

    function redraw() {
      var c = comms(), A = c.A, B = c.B;
      var pA = props(A), pB = props(B);
      rES.set(ESn(A, st.n).toFixed(2) + ' / ' + ESn(B, st.n).toFixed(2) + ' 종');
      rQD.set(hill(pA, st.q).toFixed(2) + ' / ' + hill(pB, st.q).toFixed(2) + ' 종');
      rH.set(shannon(pA).toFixed(3) + ' / ' + shannon(pB).toFixed(3));
      rD12.set(hill(pA, 1).toFixed(2) + '·' + hill(pA, 2).toFixed(2) + ' / '
        + hill(pB, 1).toFixed(2) + '·' + hill(pB, 2).toFixed(2));
      rC.set(cover(A).toFixed(4) + ' / ' + cover(B).toFixed(4));
      var nx = crossing(function (n) { return ESn(A, n) - ESn(B, n); }, 2, Math.min(tot(A), tot(B)), 120);
      var qx = crossing(function (q) { return hill(pA, q) - hill(pB, q); }, 0.001, 4, 160);
      rX.set((nx ? '희박화 n = ' + nx.toFixed(0) : '희박화 교차 없음')
        + ' · ' + (qx ? '프로파일 q = ' + qx.toFixed(2) : '프로파일 교차 없음'));
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    redraw();
  }
});
