/* 생태학 5 ⑦ 로젠츠바이크–맥아더 모형의 등사선과 호프 분기: K·h·ε·m 과 처음 밀도를 바꾸어
   봉우리 모양 피식자 등사선과 수직 포식자 등사선의 교점이 어느 쪽에 놓이는지 보고, K 를 임계값
   위아래로 끌 때 수렴이 극한 순환으로 바뀌는 것을 본다. 피난처 스위치도 같은 틀에서 다룬다. */
Sims.register('mj-rosenzweig-isoclines', {
  title: '로젠츠바이크–맥아더 등사선 — K 를 키우면 왜 불안정해지는가',
  caption: 'K, 처리 시간 h, 전환 효율 ε, 포식자 사망률 m 과 처음 밀도를 바꾼 뒤 ‘재생’을 눌러 궤적을 그려 보자. ' +
    '포식자 등사선(수직선)은 K 가 변해도 꿈쩍하지 않는데 피식자 등사선의 봉우리만 오른쪽으로 옮겨 가므로, ' +
    'K 를 읽기 칸의 ‘K 임계’ 위로 올리면 교점이 봉우리 왼쪽에 놓이면서 수렴이 극한 순환으로 바뀐다(호프 분기). ' +
    '‘피난처’를 켜면 포식자 등사선이 Nr 만큼 통째로 오른쪽으로 밀리고 피식자 등사선에는 N = Nr 에 세로 점근선이 ' +
    '생기면서 봉우리는 오히려 조금 왼쪽으로 가고, K 가 작으면 봉우리 자체가 사라진다. ' +
    'r = 1.0 /yr 과 a = 0.8 은 고정했고, 적분은 RK4(걸음 0.002 yr)다. ' +
    '야코비 행렬은 평형에서 수치 미분으로 구한다.',
  init: function (api) {
    var R = 1.0, A = 0.8, DT = 0.002, TMAX = 120;
    var DEF = { K: 6, h: 0.30, eps: 0.25, m: 0.20, N0: 2.0, P0: 0.6, Nr: 0 };
    var par = { K: DEF.K, h: DEF.h, eps: DEF.eps, m: DEF.m, N0: DEF.N0, P0: DEF.P0,
      Nr: DEF.Nr, refuge: false };
    var ser = { t: [], N: [], P: [] }, tNow = 0, state = null;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.55 : 0.58; },
      label: '왼쪽: 피식자 밀도와 포식자 밀도의 위상 평면에 두 등사선과 궤적. 오른쪽: 두 밀도의 시간 그래프',
    });
    var ctx = cv.ctx;
    var rEq = api.readout('평형 ');
    var rPk = api.readout('봉우리 N ');
    var rKc = api.readout('K 임계 ');
    var rJ = api.readout('야코비 ');

    function f2(v) { return v.toFixed(2); }
    function f3(v) { return v.toFixed(3); }

    /* ── 모형 ──────────────────────────────── */
    function nr() { return par.refuge ? par.Nr : 0; }
    function g(N) {                      // 포식자 1마리의 포식률
      var x = N - nr();
      if (x <= 0) return 0;
      return A * x / (1 + A * par.h * x);
    }
    function deriv(N, P) {
      var gg = g(N);
      return [R * N * (1 - N / par.K) - gg * P, par.eps * gg * P - par.m * P];
    }
    function nStar() {                   // 포식자 등사선
      var den = A * (par.eps - par.m * par.h);
      if (den <= 0) return null;
      return nr() + par.m / den;
    }
    function preyIso(N) {                // 피식자 등사선 P(N)
      var gg = g(N);
      if (gg <= 0) return null;
      return R * N * (1 - N / par.K) / gg;
    }
    function equil() {
      var ns = nStar();
      if (ns === null || ns >= par.K) return null;
      var ps = preyIso(ns);
      if (ps === null || ps <= 0) return null;
      return [ns, ps];
    }
    function traceAt(K) {                // 주어진 K 에서의 tr J (수치 미분)
      var keep = par.K; par.K = K;
      var e = equil(), tr = null;
      if (e) {
        var d = 1e-5;
        var a1 = deriv(e[0] + d, e[1])[0], a2 = deriv(e[0] - d, e[1])[0];
        var b1 = deriv(e[0], e[1] + d)[1], b2 = deriv(e[0], e[1] - d)[1];
        tr = (a1 - a2) / (2 * d) + (b1 - b2) / (2 * d);
      }
      par.K = keep;
      return tr;
    }
    function jacobian(e) {
      var d = 1e-5;
      var J11 = (deriv(e[0] + d, e[1])[0] - deriv(e[0] - d, e[1])[0]) / (2 * d);
      var J12 = (deriv(e[0], e[1] + d)[0] - deriv(e[0], e[1] - d)[0]) / (2 * d);
      var J21 = (deriv(e[0] + d, e[1])[1] - deriv(e[0] - d, e[1])[1]) / (2 * d);
      var J22 = (deriv(e[0], e[1] + d)[1] - deriv(e[0], e[1] - d)[1]) / (2 * d);
      return { tr: J11 + J22, det: J11 * J22 - J12 * J21 };
    }
    function peakN() {                   // 피식자 등사선의 안쪽 봉우리
      var lo = nr() + (par.K - nr()) * 1e-4, best = null, bv = -1, i, N, v;
      for (i = 0; i <= 4000; i++) {
        N = lo + (par.K - lo) * i / 4000;
        v = preyIso(N);
        if (v === null) continue;
        if (i > 0 && i < 4000) {
          var vm = preyIso(lo + (par.K - lo) * (i - 1) / 4000);
          var vp = preyIso(lo + (par.K - lo) * (i + 1) / 4000);
          if (vm !== null && vp !== null && v >= vm && v >= vp && v > bv) { bv = v; best = N; }
        }
      }
      return best;
    }
    function kCrit() {                   // tr J = 0 이 되는 K
      var ns = nStar();
      if (ns === null) return null;
      var lo = ns * 1.0001, hi = 200, i, prev = traceAt(lo), cur;
      for (i = 1; i <= 400; i++) {
        var K = lo + (hi - lo) * i / 400;
        cur = traceAt(K);
        if (prev !== null && cur !== null && prev < 0 && cur >= 0) {
          var a = lo + (hi - lo) * (i - 1) / 400, b = K, j;
          for (j = 0; j < 60; j++) {
            var mid = (a + b) / 2;
            if (traceAt(mid) < 0) a = mid; else b = mid;
          }
          return (a + b) / 2;
        }
        prev = cur;
      }
      return null;
    }

    /* ── 조작부 ────────────────────────────── */
    var sK = api.slider({ id: 'mj-rosenzweig-isoclines-k', label: '환경 수용력 K', min: 1, max: 30, step: 1,
      value: DEF.K, format: function (v) { return v + ' 개체/ha'; },
      onInput: function (v) { par.K = v; reset(); } });
    var sH = api.slider({ id: 'mj-rosenzweig-isoclines-h', label: '처리 시간 h', min: 0, max: 1, step: 0.05,
      value: DEF.h, format: function (v) { return f2(v) + ' yr'; },
      onInput: function (v) { par.h = v; reset(); } });
    var sE = api.slider({ id: 'mj-rosenzweig-isoclines-e', label: '전환 효율 ε', min: 0.05, max: 0.5, step: 0.01,
      value: DEF.eps, format: function (v) { return f2(v); },
      onInput: function (v) { par.eps = v; reset(); } });
    var sM = api.slider({ id: 'mj-rosenzweig-isoclines-m', label: '포식자 사망률 m', min: 0.05, max: 0.6, step: 0.05,
      value: DEF.m, format: function (v) { return f2(v) + ' /yr'; },
      onInput: function (v) { par.m = v; reset(); } });
    var sN0 = api.slider({ id: 'mj-rosenzweig-isoclines-n0', label: '처음 피식자 N', min: 0.1, max: 30, step: 0.1,
      value: DEF.N0, format: function (v) { return f2(v) + ' 개체/ha'; },
      onInput: function (v) { par.N0 = v; reset(); } });
    var sP0 = api.slider({ id: 'mj-rosenzweig-isoclines-p0', label: '처음 포식자 P', min: 0.05, max: 6, step: 0.05,
      value: DEF.P0, format: function (v) { return f2(v) + ' 개체/ha'; },
      onInput: function (v) { par.P0 = v; reset(); } });
    var sNr = api.slider({ id: 'mj-rosenzweig-isoclines-nr', label: '피난처 Nr', min: 0, max: 6, step: 0.1,
      value: DEF.Nr, format: function (v) { return f2(v) + ' 개체/ha'; },
      onInput: function (v) { par.Nr = v; reset(); } });

    var gB = api.group();
    var bRef = api.button('피난처', function (b) {
      par.refuge = !par.refuge;
      b.setAttribute('aria-pressed', String(par.refuge));
      if (par.refuge && par.Nr === 0) { par.Nr = 1.0; sNr.set(1.0); }
      syncUI(); reset();
    }, { toggle: true, pressed: false, parent: gB });
    var bPlay = api.button('재생', function () {
      if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; }
      else { if (tNow >= TMAX) reset(); loop.play(); bPlay.textContent = '멈춤'; }
    }, { primary: true, parent: gB });
    api.button('끝까지', function () {
      loop.pause(); bPlay.textContent = '재생';
      var guard = 0;
      while (tNow < TMAX - 1e-6 && guard < 200) { step(1.0); guard += 1; }
      tNow = TMAX; info(); draw();
    }, { parent: gB });
    api.button('기본값', function () {
      par.K = DEF.K; par.h = DEF.h; par.eps = DEF.eps; par.m = DEF.m;
      par.N0 = DEF.N0; par.P0 = DEF.P0; par.Nr = DEF.Nr; par.refuge = false;
      bRef.setAttribute('aria-pressed', 'false');
      sK.input.value = DEF.K; sH.input.value = DEF.h; sE.input.value = DEF.eps;
      sM.input.value = DEF.m; sN0.input.value = DEF.N0; sP0.input.value = DEF.P0;
      sNr.input.value = DEF.Nr;
      [sK, sH, sE, sM, sN0, sP0, sNr].forEach(function (s) {
        s.input.dispatchEvent(new Event('input'));
      });
      syncUI(); reset();
    }, { parent: gB });

    function syncUI() { sNr.input.parentNode.style.display = par.refuge ? '' : 'none'; }

    /* ── 적분 ──────────────────────────────── */
    function reset() {
      tNow = 0; state = [par.N0, par.P0];
      ser = { t: [0], N: [par.N0], P: [par.P0] };
      loop.pause(); bPlay.textContent = '재생';
      info(); draw();
    }
    function rk4() {
      var N = state[0], P = state[1];
      var k1 = deriv(N, P);
      var k2 = deriv(N + DT / 2 * k1[0], P + DT / 2 * k1[1]);
      var k3 = deriv(N + DT / 2 * k2[0], P + DT / 2 * k2[1]);
      var k4 = deriv(N + DT * k3[0], P + DT * k3[1]);
      N += DT / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      P += DT / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      state = [Math.max(N, 1e-9), Math.max(P, 1e-9)];
    }
    function step(sec) {
      var want = Math.min(TMAX - tNow, sec * 10);      // 1초에 10년
      if (want <= 0) return;
      var n = Math.max(1, Math.round(want / DT)), i;
      for (i = 0; i < n; i++) {
        rk4(); tNow += DT;
        if (i % 10 === 0) { ser.t.push(tNow); ser.N.push(state[0]); ser.P.push(state[1]); }
      }
    }

    /* ── 읽기 칸 ───────────────────────────── */
    function info() {
      var e = equil(), pk = peakN(), kc = kCrit();
      rEq.set(e ? '(' + f2(e[0]) + ', ' + f2(e[1]) + ')' : '안쪽 평형 없음');
      rPk.set(pk === null ? '없음' : f2(pk) + ' 개체/ha');
      rKc.set(kc === null ? '—' : f2(kc) + ' 개체/ha');
      if (!e) { rJ.set('—'); return; }
      var J = jacobian(e), d = J.tr * J.tr - 4 * J.det, s;
      if (d >= 0) {
        s = f3((J.tr + Math.sqrt(d)) / 2) + ', ' + f3((J.tr - Math.sqrt(d)) / 2);
      } else {
        s = f3(J.tr / 2) + ' ± ' + f3(Math.sqrt(-d) / 2) + 'i';
      }
      rJ.set('tr ' + f3(J.tr) + ' · det ' + f3(J.det) + ' · 고윳값 ' + s);
    }

    /* ── 그리기 ────────────────────────────── */
    function scaleP() {
      // 피난처를 켜면 등사선이 N = Nr 에서 발산하므로, 세로 눈금은 피난처가 없을 때의
      // 봉우리 높이를 기준으로 잡고 발산하는 쪽은 틀 위로 잘라 낸다.
      var mx = 0.6, i, N, v;
      for (i = 0; i <= 300; i++) {
        N = par.K * i / 300;
        v = (R / A) * (1 - N / par.K) * (1 + A * par.h * N);
        if (v > mx) mx = v;
      }
      for (i = 0; i < ser.P.length; i++) mx = Math.max(mx, ser.P[i]);
      var e = equil();
      if (e) mx = Math.max(mx, e[1]);
      return mx * 1.18;
    }
    function scaleN() {
      var mx = par.K, i;
      for (i = 0; i < ser.N.length; i++) mx = Math.max(mx, ser.N[i]);
      return mx * 1.04;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var stacked = w < 560;
      var pad = 11;
      var pw = stacked ? w - 2 * pad : (w - 3 * pad) / 2;
      var ph = stacked ? (h - 3 * pad) / 2 : h - 2 * pad;
      var boxes = stacked
        ? [[pad, pad, pw, ph], [pad, pad * 2 + ph, pw, ph]]
        : [[pad, pad, pw, ph], [pad * 2 + pw, pad, pw, ph]];
      var Pmax = scaleP(), Nmax = scaleN();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';

      /* ── 위상 평면 ── */
      var b = boxes[0];
      var L = b[0] + 52, Rr = b[0] + b[2] - 10, B = b[1] + b[3] - 34, Tp = b[1] + 24;
      function X(v) { return L + (Rr - L) * v / Nmax; }
      function Y(v) { return B - (B - Tp) * v / Pmax; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(b[0] + 0.5, b[1] + 0.5, b[2] - 1, b[3] - 1);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('위상 평면', b[0] + 8, b[1] + 16);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(Rr, B); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      ctx.fillText('피식자 N (개체/ha)', (L + Rr) / 2, B + 26);
      [0, 0.5, 1].forEach(function (f) {
        var v = Nmax * f;
        ctx.beginPath(); ctx.moveTo(X(v), B); ctx.lineTo(X(v), B + 4); ctx.stroke();
        ctx.fillText(v.toFixed(0), X(v), B + 15);
      });
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (f) {
        var v = Pmax * f;
        ctx.beginPath(); ctx.moveTo(L - 4, Y(v)); ctx.lineTo(L, Y(v)); ctx.stroke();
        ctx.fillText(v.toFixed(1), L - 6, Y(v) + 4);
      });
      ctx.save();
      ctx.translate(b[0] + 10, (Tp + B) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('포식자 P (개체/ha)', 0, 0);
      ctx.restore();

      // 피식자 등사선
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2;
      ctx.beginPath();
      var started = false, i, N, v;
      for (i = 0; i <= 600; i++) {
        N = nr() + (par.K - nr()) * i / 600;
        v = preyIso(N);
        if (v === null || v < 0 || v > Pmax * 1.3) { started = false; continue; }
        if (!started) { ctx.moveTo(X(N), Y(v)); started = true; } else ctx.lineTo(X(N), Y(v));
      }
      ctx.stroke();
      // 포식자 등사선
      var ns = nStar();
      if (ns !== null && ns < Nmax) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(X(ns), B); ctx.lineTo(X(ns), Tp); ctx.stroke();
      }
      // 피난처 벽
      if (par.refuge && par.Nr > 0) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(X(par.Nr), B); ctx.lineTo(X(par.Nr), Tp); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('N = Nr', X(par.Nr) + 3, Tp + 24);
      }
      // 봉우리
      var pk = peakN();
      if (pk !== null) {
        var pv = preyIso(pk);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(X(pk), B); ctx.lineTo(X(pk), Y(pv)); ctx.stroke();
        ctx.setLineDash([]);
      }
      // 네 칸 화살표
      var e = equil();
      if (e) {
        ctx.strokeStyle = T.figMuted; ctx.fillStyle = T.figMuted; ctx.lineWidth = 1.3;
        [[0.5, 0.5], [0.5, 1.7], [2.2, 1.7], [2.2, 0.5]].forEach(function (q) {
          var qn = Math.min(Math.max(e[0] * q[0], Nmax * 0.04), Nmax * 0.94);
          var qp = Math.min(Math.max(e[1] * q[1], Pmax * 0.07), Pmax * 0.93);
          var d = deriv(qn, qp);
          var len = Math.hypot(d[0] / Nmax, d[1] / Pmax);
          if (len < 1e-9) return;
          var ux = (d[0] / Nmax) / len * 15, uy = -(d[1] / Pmax) / len * 15;
          var x0 = X(qn) - ux / 2, y0 = Y(qp) - uy / 2;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ux, y0 + uy); ctx.stroke();
          var ang = Math.atan2(uy, ux);
          ctx.beginPath(); ctx.moveTo(x0 + ux, y0 + uy);
          ctx.lineTo(x0 + ux - 6 * Math.cos(ang - 0.4), y0 + uy - 6 * Math.sin(ang - 0.4));
          ctx.lineTo(x0 + ux - 6 * Math.cos(ang + 0.4), y0 + uy - 6 * Math.sin(ang + 0.4));
          ctx.closePath(); ctx.fill();
        });
      }
      // 궤적
      if (ser.N.length > 1) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.globalAlpha = 0.8;
        ctx.beginPath();
        for (i = 0; i < ser.N.length; i++) {
          var xx = X(ser.N[i]), yy = Y(ser.P[i]);
          if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      // 처음 점·지금 점
      ctx.fillStyle = T.figAmber;
      ctx.beginPath(); ctx.arc(X(par.N0), Y(par.P0), 3.6, 0, 6.2832); ctx.fill();
      if (state) {
        ctx.fillStyle = T.figRed;
        ctx.beginPath(); ctx.arc(X(state[0]), Y(state[1]), 4.2, 0, 6.2832); ctx.fill();
      }
      // 평형점
      if (e) {
        ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), 4.8, 0, 6.2832); ctx.fill(); ctx.stroke();
      }

      /* ── 시간 그래프 ── */
      b = boxes[1];
      var L2 = b[0] + 52, R2 = b[0] + b[2] - 10, B2 = b[1] + b[3] - 34, T2 = b[1] + 24;
      function X2(v) { return L2 + (R2 - L2) * v / TMAX; }
      function Y2(v) { return B2 - (B2 - T2) * v / Math.max(Nmax, 1e-6); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(b[0] + 0.5, b[1] + 0.5, b[2] - 1, b[3] - 1);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('시간 그래프', b[0] + 8, b[1] + 16);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(L2, T2); ctx.lineTo(L2, B2); ctx.lineTo(R2, B2); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('시간 (yr)', (L2 + R2) / 2, B2 + 26);
      [0, 40, 80, 120].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(X2(v), B2); ctx.lineTo(X2(v), B2 + 4); ctx.stroke();
        ctx.fillText(String(v), X2(v), B2 + 15);
      });
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (f) {
        var v = Nmax * f;
        ctx.beginPath(); ctx.moveTo(L2 - 4, Y2(v)); ctx.lineTo(L2, Y2(v)); ctx.stroke();
        ctx.fillText(v.toFixed(1), L2 - 6, Y2(v) + 4);
      });
      ctx.save();
      ctx.translate(b[0] + 10, (T2 + B2) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('밀도 (개체/ha)', 0, 0);
      ctx.restore();
      if (ser.t.length > 1) {
        [['N', T.figBlue, []], ['P', T.figViolet, [7, 4]]].forEach(function (c) {
          ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.setLineDash(c[2]);
          ctx.beginPath();
          for (i = 0; i < ser.t.length; i++) {
            var xx = X2(ser.t[i]), yy = Y2(ser[c[0]][i]);
            if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
          }
          ctx.stroke(); ctx.setLineDash([]);
        });
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('‘재생’을 누르면 여기에 기록된다', (L2 + R2) / 2, (T2 + B2) / 2);
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('피식자 N', L2 + 6, T2 + 12);
      ctx.fillStyle = T.figViolet; ctx.fillText('포식자 P', L2 + 70, T2 + 12);
    }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      step(Math.min(dt, 0.05));
      if (tNow >= TMAX) { loop.pause(); bPlay.textContent = '재생'; }
      draw();
    });
    loop.pause();
    api.onResize(draw);
    api.onTheme(draw);
    syncUI();
    reset();
  },
});
