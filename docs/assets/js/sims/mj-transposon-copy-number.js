/* mbio-3 DNA 손상·수선·재조합: 전이 인자 사본 수 모형 dn/dt = n[u0/(1+n/nh) − v], 평형 n* = nh(u0/v − 1), 방어 강화, 확률 버전 */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function poisson(lam, rnd) {
    if (lam <= 0) return 0;
    if (lam > 30) { var u1 = rnd() || 1e-12, u2 = rnd(); return Math.max(0, Math.round(lam + Math.sqrt(lam) * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2))); }
    var L = Math.exp(-lam), k = 0, p = 1;
    do { k++; p *= rnd(); } while (p > L);
    return k - 1;
  }
  function nhAt(p, t) { return (p.tdef > 0 && t >= p.tdef) ? p.nh / 5 : p.nh; }
  // 결정론 버전: RK4, 걸음 0.5 세대
  function ode(p, T) {
    var dt = 0.5, n = p.n0, t = 0, out = [[0, n]], every = Math.max(1, Math.round(T / dt / 600)), k = 0;
    function fd(n, t) { return n * (p.u0 / (1 + n / nhAt(p, t)) - p.v); }
    while (t < T - 1e-9) {
      var k1 = fd(n, t), k2 = fd(n + dt / 2 * k1, t + dt / 2), k3 = fd(n + dt / 2 * k2, t + dt / 2), k4 = fd(n + dt * k3, t + dt);
      n += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += dt; k++;
      if (n < 0) n = 0;
      if (k % every === 0) out.push([t, n]);
    }
    if (out[out.length - 1][0] < t) out.push([t, n]);
    return out;
  }
  function nstar(p, nh) { return nh * (p.u0 / p.v - 1); }
  // 평형의 절반에 이르는 세대(방어 없이)
  function tHalf(p) {
    var ns = nstar(p, p.nh);
    if (!(ns > p.n0 * 2)) return null;
    var q = { u0: p.u0, v: p.v, nh: p.nh, n0: p.n0, tdef: 0 };
    var dt = 0.5, n = q.n0, t = 0;
    function fd(n) { return n * (q.u0 / (1 + n / q.nh) - q.v); }
    while (t < 2e5) {
      var k1 = fd(n), k2 = fd(n + dt / 2 * k1), k3 = fd(n + dt / 2 * k2), k4 = fd(n + dt * k3);
      n += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += dt;
      if (n >= ns / 2) return t;
    }
    return null;
  }
  // 확률 버전: 개체 100 마리, 세대마다 사본마다 전이(확률 u(n)) 와 제거(확률 v)
  function stoch(p, T, seed) {
    var rnd = mulberry(seed * 4099 + 17), N = 100, a = [], i, mean = [], every = Math.max(1, Math.round(T / 300));
    for (i = 0; i < N; i++) a.push(p.n0);
    for (var t = 1; t <= T; t++) {
      var h = nhAt(p, t), s = 0;
      for (i = 0; i < N; i++) {
        var n = a[i];
        if (n > 0) {
          var born = poisson(n * p.u0 / (1 + n / h), rnd);
          var lost = Math.min(n, poisson(n * p.v, rnd));
          a[i] = n + born - lost;
        }
        s += a[i];
      }
      if (t % every === 0 || t === T) mean.push([t, s / N]);
    }
    return { final: a, mean: mean };
  }
  if (typeof module !== 'undefined') module.exports = { ode: ode, nstar: nstar, tHalf: tHalf, stoch: stoch };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-transposon-copy-number', {
    title: '전이 인자 사본 수 — 침입, 평형, 숙주 방어',
    caption: '사본 하나가 세대마다 새 사본을 만드는 비율 u(n) = u₀/(1 + n/n_h) 는 사본이 많아질수록 숙주의 방어로 줄고, 사본은 비율 v 로 사라진다. dn/dt = n[u(n) − v] 를 수치로 풀어(4차 룽게–쿠타, 걸음 0.5 세대) 사본 수 곡선을 그리고, 점선은 평형 n* = n_h(u₀/v − 1) 이다. 처음 화면은 예제 14 의 값(u₀ = 0.01, v = 0.001, n_h = 5, 사본 1 개)이다. ‘방어 켜기’ 세대를 정하면 그 세대부터 n_h 가 1/5 로 줄어(piRNA 방어 강화) 평형이 낮아진다. ‘확률 버전’은 개체 100 마리에서 사본마다 확률적으로 전이·제거하며, 개체 평균(얇은 선)과 마지막 세대의 개체별 사본 수 분포를 보여 준다. 가정: 개체 사이의 교배·유전적 부동, 삽입 위치마다 다른 해로움은 무시했다.',
    init: function (api) {
      var P = 'mj-transposon-copy-number';
      var st = { u0: 0.01, v: 0.001, nh: 5, n0: 1, tdef: 0, logy: false, sto: false, seed: 1 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.56; }, label: '전이 인자 사본 수의 세대별 변화와 평형선, 개체별 사본 수 분포' });
      var ctx = cv.ctx;
      var rN = api.readout('평형 n* ');
      var rD = api.readout('초기 배가 시간 ');
      var rH = api.readout('평형의 절반까지 ');
      var rE = api.readout('마지막 세대의 n ');
      var g1 = api.group();
      var bLog = api.button('세로축: 선형', function () { st.logy = !st.logy; bLog.textContent = '세로축: ' + (st.logy ? '로그' : '선형'); bLog.setAttribute('aria-pressed', st.logy); draw(); }, { toggle: true, parent: g1 });
      var bSto = api.button('확률 버전: 꺼짐', function () { st.sto = !st.sto; bSto.textContent = '확률 버전: ' + (st.sto ? '켜짐' : '꺼짐'); bSto.setAttribute('aria-pressed', st.sto); compute(); }, { toggle: true, parent: g1 });
      api.button('다시(새 난수)', function () { st.seed++; if (st.sto) compute(); }, { parent: g1 });
      api.button('예제 14 값', function () { st.u0 = 0.01; st.v = 0.001; st.nh = 5; st.n0 = 1; st.tdef = 0; setSliders(); compute(); }, { primary: true, parent: g1 });
      function f3(x) { return x >= 0.01 ? x.toFixed(3) : x.toFixed(4); }
      var sU = api.slider({ id: P + '-u0', label: '초기 전이율 u₀', min: 0.001, max: 0.05, step: 0.001, value: st.u0, format: function (v) { return f3(v); }, onInput: function (v) { st.u0 = v; compute(); } });
      var sV = api.slider({ id: P + '-v', label: '제거율 v', min: -4, max: -2, step: 0.01, value: Math.log10(st.v), format: function (v) { return f3(Math.round(Math.pow(10, v) * 1e5) / 1e5); }, onInput: function (v) { st.v = Math.round(Math.pow(10, v) * 1e5) / 1e5; compute(); } });
      var sH = api.slider({ id: P + '-nh', label: '방어 세기 n_h', min: Math.log10(0.5), max: Math.log10(50), step: 0.01, value: Math.log10(st.nh), format: function (v) { var x = Math.pow(10, v); return x < 10 ? x.toFixed(1) : x.toFixed(0); }, onInput: function (v) { var x = Math.pow(10, v); st.nh = x < 10 ? Math.round(x * 10) / 10 : Math.round(x); compute(); } });
      var sN = api.slider({ id: P + '-n0', label: '초기 사본 수', min: 1, max: 10, step: 1, value: st.n0, format: function (v) { return v + ' 개'; }, onInput: function (v) { st.n0 = v; compute(); } });
      var sT = api.slider({ id: P + '-tdef', label: '방어 켜기 세대', min: 0, max: 10000, step: 100, value: 0, format: function (v) { return v > 0 ? v + ' 세대부터 n_h/5' : '끔'; }, onInput: function (v) { st.tdef = v; compute(); } });
      function setSliders() {
        sU.input.value = st.u0; sV.input.value = Math.log10(st.v); sH.input.value = Math.log10(st.nh); sN.input.value = st.n0; sT.input.value = st.tdef;
        [[sU, f3(st.u0)], [sV, f3(st.v)], [sH, st.nh < 10 ? st.nh.toFixed(1) : st.nh.toFixed(0)], [sN, st.n0 + ' 개'], [sT, st.tdef > 0 ? st.tdef + ' 세대부터 n_h/5' : '끔']].forEach(function (a) {
          var o = a[0].input.parentNode.querySelector('output'); if (o) o.textContent = a[1];
        });
      }
      var R = null;
      function horizon() {
        var th = tHalf(st), T;
        if (th) T = th * 3; else T = st.u0 > st.v ? 3 * Math.log(2) / (st.u0 - st.v) * 10 : 3000;
        if (st.tdef > 0) T = Math.max(T, st.tdef * 2);
        T = Math.min(30000, Math.max(500, T));
        var mag = Math.pow(10, Math.floor(Math.log10(T)));
        return Math.ceil(T / mag * 2) / 2 * mag;
      }
      function compute() {
        var T = horizon();
        R = { T: T, curve: ode(st, T), th: tHalf(st), sto: st.sto ? stoch(st, Math.round(T), st.seed) : null };
        draw();
      }
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function niceStep(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        if (!R) return;
        var narrow = w < 560, showH = !!R.sto;
        var A, Hb;
        if (!showH) A = { x: 56, y: 30, w: w - 72, h: h - 80 };
        else if (narrow) { A = { x: 56, y: 30, w: w - 72, h: h * 0.52 - 50 }; Hb = { x: 56, y: h * 0.52 + 56, w: w - 72, h: h * 0.48 - 100 }; }
        else { A = { x: 56, y: 30, w: w * 0.62 - 72, h: h - 80 }; Hb = { x: w * 0.62 + 40, y: 30, w: w * 0.38 - 56, h: h - 80 }; }
        var ns = nstar(st, st.nh), ns2 = st.tdef > 0 ? nstar(st, st.nh / 5) : null;
        var ymax = 1;
        R.curve.forEach(function (c) { if (c[1] > ymax) ymax = c[1]; });
        if (ns > 0) ymax = Math.max(ymax, ns);
        if (R.sto) R.sto.mean.forEach(function (c) { if (c[1] > ymax) ymax = c[1]; });
        ymax *= 1.12;
        var logy = st.logy, lymin = 0, lymax = Math.log10(Math.max(ymax, 2));
        var Y = logy ? function (v) { return A.y + A.h - (Math.log10(Math.max(v, 1)) - lymin) / (lymax - lymin) * A.h; } : function (v) { return A.y + A.h - v / ymax * A.h; };
        var X = function (t) { return A.x + t / R.T * A.w; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
        var xs = niceStep(R.T / (narrow ? 3 : 5));
        for (var t = 0; t <= R.T + 1e-9; t += xs) txt(T, String(Math.round(t)), X(t), A.y + A.h + 13, 'center', T.figMuted, 11);
        txt(T, '세대', A.x + A.w / 2, A.y + A.h + 32, 'center', T.figInk, 12);
        txt(T, '사본 수 n' + (logy ? ' (로그)' : ''), A.x - 40, A.y - 16, 'left', T.figInk, 12);
        if (logy) {
          for (var e = 0; e <= Math.ceil(lymax); e++) { var vv = Math.pow(10, e); if (vv > Math.pow(10, lymax)) break; txt(T, String(vv), A.x - 6, Y(vv), 'right', T.figMuted, 11); }
        } else {
          var ys = niceStep(ymax / 5);
          for (var v = 0; v <= ymax; v += ys) txt(T, String(Math.round(v)), A.x - 6, Y(v), 'right', T.figMuted, 11);
        }
        // 평형선
        function hline(val, col, label, tFrom, tTo, left) {
          if (!(val > 0)) return;
          ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(X(tFrom), Y(val)); ctx.lineTo(X(tTo), Y(val)); ctx.stroke(); ctx.setLineDash([]);
          txt(T, label, left ? X(tFrom) + 6 : X(tTo) - 4, Y(val) + 12, left ? 'left' : 'right', col, 12, true);
        }
        if (ns2 !== null) {
          hline(ns, T.figMuted, 'n* = ' + ns.toFixed(1), 0, st.tdef, true);
          hline(ns2, T.figGreen, '방어 뒤 n* = ' + ns2.toFixed(1), st.tdef, R.T);
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(st.tdef), A.y); ctx.lineTo(X(st.tdef), A.y + A.h); ctx.stroke();
          txt(T, '방어 켬', X(st.tdef) + 4, A.y + A.h - 10, 'left', T.figGreen, 11, true);
        } else hline(ns, T.figMuted, 'n* = ' + ns.toFixed(1), 0, R.T, true);
        // 확률 버전 평균
        if (R.sto) {
          ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4; ctx.beginPath();
          R.sto.mean.forEach(function (c, i) { var px = X(c[0]), py = Y(Math.max(c[1], logy ? 1 : 0)); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
          ctx.stroke();
        }
        // 결정론 곡선
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
        R.curve.forEach(function (c, i) { var px = X(c[0]), py = Y(Math.max(c[1], logy ? 1 : 0)); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
        ctx.stroke();
        txt(T, '파랑: 식의 해' + (R.sto ? ' / 주황: 100 마리 평균' : ''), A.x + A.w, A.y - 16, 'right', T.figMuted, 11);
        // 분포
        if (R.sto) {
          var a = R.sto.final, mx = 0; a.forEach(function (x) { if (x > mx) mx = x; });
          var nb = Math.min(12, mx + 1), bw = Math.max(1, Math.ceil((mx + 1) / nb));
          var cnt = []; for (var i = 0; i < nb; i++) cnt.push(0);
          a.forEach(function (x) { cnt[Math.min(nb - 1, Math.floor(x / bw))]++; });
          var cm = 1; cnt.forEach(function (c) { if (c > cm) cm = c; });
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(Hb.x, Hb.y); ctx.lineTo(Hb.x, Hb.y + Hb.h); ctx.lineTo(Hb.x + Hb.w, Hb.y + Hb.h); ctx.stroke();
          txt(T, '마지막 세대의 개체별 사본 수', Hb.x - 30, Hb.y - 16, 'left', T.figInk, 12);
          var w1 = Hb.w / nb;
          cnt.forEach(function (c, i) {
            var bh = c / cm * Hb.h;
            ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber;
            if (c > 0) { ctx.fillRect(Hb.x + i * w1 + 1, Hb.y + Hb.h - bh, w1 - 2, bh); ctx.strokeRect(Hb.x + i * w1 + 1, Hb.y + Hb.h - bh, w1 - 2, bh); }
            if (i % 2 === 0 || nb <= 6) txt(T, String(i * bw), Hb.x + i * w1 + w1 / 2, Hb.y + Hb.h + 13, 'center', T.figMuted, 11);
          });
          txt(T, String(cm), Hb.x - 6, Hb.y, 'right', T.figMuted, 11);
          txt(T, '0', Hb.x - 6, Hb.y + Hb.h, 'right', T.figMuted, 11);
          txt(T, '사본 수(개체 100 마리)', Hb.x + Hb.w / 2, Hb.y + Hb.h + 32, 'center', T.figInk, 12);
        }
        // 읽기 값
        rN.set(ns > 0 ? ns.toFixed(1) + (ns2 !== null ? ' → 방어 뒤 ' + ns2.toFixed(1) : '') : '없음(u₀ ≤ v, 사라짐)');
        rD.set(st.u0 > st.v ? (Math.log(2) / (st.u0 - st.v)).toFixed(0) + ' 세대' : '–');
        rH.set(R.th ? Math.round(R.th / 10) * 10 + ' 세대(방어 없이)' : '–');
        var last = R.curve[R.curve.length - 1][1];
        rE.set(last.toFixed(1) + (R.sto ? ' / 평균 ' + R.sto.mean[R.sto.mean.length - 1][1].toFixed(1) : ''));
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      compute();
    }
  });
})();
