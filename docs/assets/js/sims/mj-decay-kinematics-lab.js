/* 핵·입자물리학 5 ③~⑤: 붕괴·충돌 운동학 실험실 — 질량 중심 틀의 등방 두 물체 붕괴를 몬테카를로로 만들어 실험실 틀로 부스트하고,
   딸의 에너지(평평한 상자)·사이각·재구성한 불변 질량(분해능 번짐, 배경)을 히스토그램으로 쌓는다. √s 계산기(고정 표적 대 충돌형) 포함 */
(function () {
  // 질량(GeV)·cτ(m): 원고 값(질량), cτ 는 원고의 수명 또는 폭 ħ/Γ 에서
  var HBARC = 0.1973269804e-15;   // GeV·m
  var CH = [
    { key: 'pi0', name: 'π⁰ → γγ', M: 0.13498, m1: 0, m2: 0, d1: 'γ', d2: 'γ', ctau: 2.998e8 * 8.4e-17 },
    { key: 'pip', name: 'π⁺ → μ⁺ν', M: 0.13957, m1: 0.10566, m2: 0, d1: 'μ⁺', d2: 'ν', ctau: 7.80 },
    { key: 'kp', name: 'K⁺ → π⁺π⁰', M: 0.49368, m1: 0.13957, m2: 0.13498, d1: 'π⁺', d2: 'π⁰', ctau: 3.71 },
    { key: 'ks', name: 'K_S → π⁺π⁻', M: 0.49761, m1: 0.13957, m2: 0.13957, d1: 'π⁺', d2: 'π⁻', ctau: 0.02684 },
    { key: 'lam', name: 'Λ → pπ⁻', M: 1.11568, m1: 0.93827, m2: 0.13957, d1: 'p', d2: 'π⁻', ctau: 0.0789 },
    { key: 'jpsi', name: 'J/ψ → μ⁺μ⁻', M: 3.0969, m1: 0.10566, m2: 0.10566, d1: 'μ⁺', d2: 'μ⁻', ctau: HBARC / 93e-6 },
    { key: 'z', name: 'Z → μ⁺μ⁻', M: 91.19, m1: 0.10566, m2: 0.10566, d1: 'μ⁺', d2: 'μ⁻', ctau: HBARC / 2.495 },
    { key: 'h', name: 'H → γγ', M: 125.2, m1: 0, m2: 0, d1: 'γ', d2: 'γ', ctau: HBARC / 4.1e-3 },
  ];
  function pstar(M, m1, m2) {
    var a = M * M - (m1 + m2) * (m1 + m2), b = M * M - (m1 - m2) * (m1 - m2);
    return Math.sqrt(Math.max(a * b, 0)) / (2 * M);
  }
  // 한 사건: 모입자 운동량 P 를 +z 로. 반환: 두 딸의 실험실 4-운동량 [E, px, py, pz], cosθ*
  function event(c, P, rnd) {
    rnd = rnd || Math.random;
    var ps = pstar(c.M, c.m1, c.m2);
    var E1s = Math.sqrt(ps * ps + c.m1 * c.m1), E2s = Math.sqrt(ps * ps + c.m2 * c.m2);
    var ct = 2 * rnd() - 1, st = Math.sqrt(1 - ct * ct), ph = 2 * Math.PI * rnd();
    var px = ps * st * Math.cos(ph), py = ps * st * Math.sin(ph), pz = ps * ct;
    var E = Math.sqrt(P * P + c.M * c.M), g = E / c.M, gb = P / c.M;
    var a = [g * E1s + gb * pz, px, py, gb * E1s + g * pz];
    var b = [g * E2s - gb * pz, -px, -py, gb * E2s - g * pz];
    return { a: a, b: b, ct: ct };
  }
  function minv(a, b) {
    var E = a[0] + b[0], x = a[1] + b[1], y = a[2] + b[2], z = a[3] + b[3];
    return Math.sqrt(Math.max(E * E - x * x - y * y - z * z, 0));
  }
  function opening(a, b) {
    var pa = Math.hypot(a[1], a[2], a[3]), pb = Math.hypot(b[1], b[2], b[3]);
    var c = (a[1] * b[1] + a[2] * b[2] + a[3] * b[3]) / (pa * pb);
    return Math.acos(Math.max(-1, Math.min(1, c)));
  }
  // 검출기 번짐: 운동량 크기에 상대 오차 r(가우스), 방향은 그대로
  function smear(v, m, r, gauss) {
    if (r <= 0) return v;
    var p = Math.hypot(v[1], v[2], v[3]), f = Math.max(0.01, 1 + r * gauss());
    return [Math.sqrt(p * p * f * f + m * m), v[1] * f, v[2] * f, v[3] * f];
  }
  function sqrtsFixed(ma, mb, E) { return Math.sqrt(ma * ma + mb * mb + 2 * E * mb); }
  function sqrtsCollider(ma, mb, E) {   // 두 빔이 같은 에너지 E 로 정면충돌
    var pa = Math.sqrt(Math.max(E * E - ma * ma, 0)), pb = Math.sqrt(Math.max(E * E - mb * mb, 0));
    return Math.sqrt(Math.max(4 * E * E - (pa - pb) * (pa - pb), 0));
  }
  var K = { CH: CH, pstar: pstar, event: event, minv: minv, opening: opening, smear: smear, sqrtsFixed: sqrtsFixed, sqrtsCollider: sqrtsCollider };
  if (typeof module !== 'undefined') module.exports = K;
  if (typeof Sims === 'undefined') return;

  function gaussFactory() {
    var spare = null;
    return function () {
      if (spare !== null) { var s = spare; spare = null; return s; }
      var u = 1 - Math.random(), v = Math.random(), r = Math.sqrt(-2 * Math.log(u));
      spare = r * Math.sin(2 * Math.PI * v); return r * Math.cos(2 * Math.PI * v);
    };
  }
  function fmtLen(x) {
    if (!isFinite(x)) return '—';
    if (x >= 1000) return (x / 1000).toPrecision(3) + ' km';
    if (x >= 1) return x.toPrecision(3) + ' m';
    if (x >= 1e-2) return (x * 100).toPrecision(3) + ' cm';
    if (x >= 1e-3) return (x * 1000).toPrecision(3) + ' mm';
    if (x >= 1e-6) return (x * 1e6).toPrecision(3) + ' μm';
    if (x >= 1e-9) return (x * 1e9).toPrecision(3) + ' nm';
    return (x * 1e15).toPrecision(3) + ' fm';
  }
  function fmtE(x) { return x >= 1 ? x.toPrecision(4) + ' GeV' : (x * 1000).toPrecision(4) + ' MeV'; }

  Sims.register('mj-decay-kinematics-lab', {
    title: '붕괴·충돌 운동학 실험실 — 질량 중심 틀에서 실험실 틀로, 그리고 불변 질량 봉우리',
    caption: '모입자와 운동량을 고르면 질량 중심 틀에서 등방으로 일어난 두 물체 붕괴가 실험실 틀로 부스트되어 앞쪽으로 쏠린다(위: 점선 원이 질량 중심 틀의 운동량, 실선 타원이 실험실 틀). '
      + '아래 세 히스토그램에 사건이 쌓인다: 딸 하나의 실험실 에너지는 γ(E* ± βp*) 사이의 평평한 상자, 두 딸의 사이각은 최솟값 근처에 몰리고, 불변 질량은 부스트와 상관없이 모입자 질량 한 곳에 선다. '
      + '분해능 슬라이더는 각 딸의 운동량 크기를 그 비율만큼 가우스로 번지게 하고(방향은 정확하다고 가정), 배경 슬라이더는 질량 창에 고르게 퍼진 우연한 쌍을 섞는다. 모입자는 스핀 0(또는 편극 없음)으로 등방 붕괴한다고 가정했다. '
      + '‘√s 계산기’는 같은 빔 에너지에서 정지 표적과 정면충돌(두 빔 같은 에너지)의 질량 중심 에너지를 나란히 보여 준다.',
    init: function (api) {
      var T = api.tokens();
      var gauss = gaussFactory();
      var st = { ci: 0, P: Math.pow(10, 0.3), res: 0, bgf: 0, mode: 'lab', vec: [], nE: 0,
        hE: new Float64Array(40), hA: new Float64Array(40), hM: new Float64Array(50), mSum: 0, mSq: 0, mN: 0,
        beam: 0, targ: 0, Eb: 100 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.78; }, label: '운동량 그림과 세 히스토그램' });
      var ctx = cv.ctx;
      var rP = api.readout('p* '), rB = api.readout('γβ '), rL = api.readout('평균 비행 거리 γβcτ '), rR = api.readout('E 범위 '), rT = api.readout('최소 사이각 '), rM = api.readout('재구성 질량 평균 ± 표준 편차 ');
      var gp = api.group(), bC = [];
      CH.forEach(function (c, i) {
        bC.push(api.button(c.name, function () { st.ci = i; bC.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); reset(); }, { toggle: true, pressed: i === 0, parent: gp }));
      });
      // 운동량 슬라이더: v ∈ [−2.5, log10 200], 맨 왼쪽은 정지(0)
      var sP = api.slider({ id: 'mj-decay-kinematics-lab-p', label: '모입자 운동량 P', min: -2.5, max: 2.301, step: 0.001, value: 0.3,
        format: function (v) { return v <= -2.49 ? '0 (정지)' : fmtE(Math.pow(10, v)) + '/c'; },
        onInput: function (v) { st.P = v <= -2.49 ? 0 : Math.pow(10, v); reset(); } });
      var sR = api.slider({ id: 'mj-decay-kinematics-lab-res', label: '운동량 분해능 σ_p/p', min: 0, max: 5, step: 0.1, value: 0,
        format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.res = v / 100; resetM(); } });
      var sB = api.slider({ id: 'mj-decay-kinematics-lab-bg', label: '배경 비율', min: 0, max: 80, step: 1, value: 0,
        format: function (v) { return v + ' %'; }, onInput: function (v) { st.bgf = v / 100; resetM(); } });
      var g2 = api.group();
      var bRun = api.button(api.reduced ? '사건 1000개 만들기' : '멈춤', function (b) {
        if (api.reduced) { many(1000); draw(); return; }
        if (loop.playing) { loop.pause(); b.textContent = '계속'; } else { loop.play(); b.textContent = '멈춤'; }
      }, { primary: true, parent: g2 });
      api.button('사건 5000개 한꺼번에', function () { many(5000); draw(); }, { parent: g2 });
      api.button('지우기', function () { reset(); }, { parent: g2 });
      var bS = api.button('√s 계산기', function (b) { st.mode = st.mode === 'lab' ? 'sqs' : 'lab'; b.setAttribute('aria-pressed', st.mode === 'sqs' ? 'true' : 'false'); showSqs(); draw(); }, { toggle: true, parent: g2 });
      // √s 계산기 조작
      var g3 = api.group();
      var PART = [['양성자', 0.938272], ['전자', 0.000511], ['파이온', 0.13957]];
      var bBeam = [], bTarg = [];
      PART.forEach(function (q, i) { bBeam.push(api.button('빔: ' + q[0], function () { st.beam = i; bBeam.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: g3 })); });
      PART.forEach(function (q, i) { bTarg.push(api.button('표적: ' + q[0], function () { st.targ = i; bTarg.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: g3 })); });
      var sE = api.slider({ id: 'mj-decay-kinematics-lab-eb', label: '빔 에너지 E', min: 0, max: 7, step: 0.01, value: 2,
        format: function (v) { var E = Math.pow(10, v); return E >= 1000 ? (E / 1000).toPrecision(3) + ' TeV' : E.toPrecision(3) + ' GeV'; },
        onInput: function (v) { st.Eb = Math.pow(10, v); draw(); }, parent: g3 });
      function showSqs() {
        var on = st.mode === 'sqs';
        g3.style.display = on ? '' : 'none';
        [sP, sR, sB].forEach(function (s) { s.input.parentNode.style.display = on ? 'none' : ''; });
        gp.style.display = on ? 'none' : '';
      }
      showSqs();

      function ch() { return CH[st.ci]; }
      function kin() {
        var c = ch(), ps = pstar(c.M, c.m1, c.m2), E1s = Math.hypot(ps, c.m1);
        var E = Math.hypot(st.P, c.M), g = E / c.M, b = st.P / E;
        return { c: c, ps: ps, E1s: E1s, g: g, b: b, gb: st.P / c.M, Emin: g * (E1s - b * ps), Emax: g * (E1s + b * ps) };
      }
      // 사이각 최솟값(수치): cosθ* 를 훑어서
      function minOpen() {
        var c = ch(), best = Math.PI;
        for (var i = 0; i <= 2000; i++) {
          var ct = -1 + i / 1000, ps = pstar(c.M, c.m1, c.m2);
          var E1s = Math.hypot(ps, c.m1), E2s = Math.hypot(ps, c.m2), st2 = Math.sqrt(Math.max(1 - ct * ct, 0));
          var E = Math.hypot(st.P, c.M), g = E / c.M, gb = st.P / c.M;
          var a = [0, ps * st2, 0, gb * E1s + g * ps * ct], b = [0, -ps * st2, 0, gb * E2s - g * ps * ct];
          var o = opening(a, b); if (o < best) best = o;
        }
        return best;
      }
      var cache = {};
      function reset() {
        var k = kin(); cache = k; cache.amin = minOpen();
        st.vec = []; st.nE = 0; st.hE.fill(0); st.hA.fill(0); resetM();
        rP.set(fmtE(k.ps) + '/c (딸 하나의 E* = ' + fmtE(k.E1s) + ')');
        rB.set(k.gb.toPrecision(3));
        rL.set(st.P === 0 ? '0 (정지)' : fmtLen(k.gb * k.c.ctau));
        rR.set(fmtE(k.Emin) + ' ~ ' + fmtE(k.Emax) + ' (' + k.c.d1 + ')');
        rT.set((cache.amin * 180 / Math.PI).toFixed(2) + '°');
        draw();
      }
      function resetM() { st.hM.fill(0); st.mSum = 0; st.mSq = 0; st.mN = 0; rM.set('—'); draw(); }
      function mWin() { var c = ch(); return [c.M * 0.85, c.M * 1.15]; }
      function add() {
        var c = ch(), e = event(c, st.P);
        var k = cache;
        st.vec.push(e); if (st.vec.length > 60) st.vec.shift();
        st.nE++;
        var span = Math.max(k.Emax * 1.05, 1e-6);
        var iE = Math.floor(e.a[0] / span * 40); if (iE >= 0 && iE < 40) st.hE[iE]++;
        var iA = Math.floor(opening(e.a, e.b) / Math.PI * 40); if (iA >= 0 && iA < 40) st.hA[Math.min(39, iA)]++;
        var w = mWin(), m;
        if (st.bgf > 0 && Math.random() < st.bgf) m = w[0] + (w[1] - w[0]) * Math.random();
        else {
          m = minv(smear(e.a, c.m1, st.res, gauss), smear(e.b, c.m2, st.res, gauss));
          st.mSum += m; st.mSq += m * m; st.mN++;
        }
        var iM = Math.floor((m - w[0]) / (w[1] - w[0]) * 50); if (iM >= 0 && iM < 50) st.hM[iM]++;
      }
      function many(n) { for (var i = 0; i < n; i++) add(); upM(); }
      function upM() {
        if (st.mN < 2) return;
        var mu = st.mSum / st.mN, sd = Math.sqrt(Math.max(st.mSq / st.mN - mu * mu, 0));
        rM.set(fmtE(mu) + ' ± ' + (sd < 1e-7 ? '0' : fmtE(sd)) + ' (신호 ' + st.mN + '개)');
      }
      var acc = 0;
      var loop = api.loop(function (dt) {
        if (st.mode !== 'lab') return;
        acc += dt; var n = 0;
        while (acc > 0.02 && n < 20) { add(); acc -= 0.02; n++; }
        upM(); draw();
      });

      // ───── 그리기 ─────
      function hist(x, y, w, h, H, xlab, ticks, col, marks) {
        var mx = 1; for (var i = 0; i < H.length; i++) mx = Math.max(mx, H[i]);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = col;
        var bw = w / H.length;
        for (i = 0; i < H.length; i++) { var hh = H[i] / mx * (h - 6); ctx.fillRect(x + i * bw + 0.5, y + h - hh, bw - 1, hh); }
        (marks || []).forEach(function (m) {
          ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(x + m * w, y); ctx.lineTo(x + m * w, y + h); ctx.stroke(); ctx.setLineDash([]);
        });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ticks.forEach(function (t) { ctx.textAlign = t[0] < 0.08 ? 'left' : t[0] > 0.92 ? 'right' : 'center'; ctx.fillText(t[1], x + t[0] * w, y + h + 3); });
        ctx.textAlign = 'center'; ctx.fillText(xlab, x + w / 2, y + h + 18);
      }
      function draw() {
        T = api.tokens();
        var W = cv.w, Hh = cv.h;
        ctx.clearRect(0, 0, W, Hh);
        ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, Hh);
        if (st.mode === 'sqs') return drawSqs(W, Hh);
        var narrow = W < 560, k = cache, c = ch();
        // 위: 운동량 그림
        var top = narrow ? Hh * 0.36 : Hh * 0.5;
        var cx0 = W * 0.18, cy0 = top * 0.55;
        var pzmax = Math.max(k.gb * k.E1s + k.g * k.ps, k.gb * Math.hypot(k.ps, c.m2) + k.g * k.ps, k.ps * 1.2);
        var sc = Math.min((W - cx0 - 20) / (pzmax + k.ps), (top * 0.42) / k.ps);
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(10, cy0); ctx.lineTo(W - 10, cy0); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        ctx.fillText('모입자 방향 (p_z) →', W - 12, cy0 - 3);
        // 질량 중심 틀 원(점선)
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(cx0, cy0, k.ps * sc, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        // 실험실 타원: p_z = γ(p* cos + β E1*), p_T = p* sin  (딸 1)
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
        for (var i = 0; i <= 120; i++) {
          var a = i / 120 * 2 * Math.PI, pz = k.g * (k.ps * Math.cos(a) + k.b * k.E1s), pt = k.ps * Math.sin(a);
          var X = cx0 + pz * sc, Y = cy0 - pt * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
        }
        ctx.stroke();
        // 최근 사건의 운동량 화살표(딸 1 파랑, 딸 2 주황) — p_T = 가로 성분 크기(부호는 방위각 φ 로 위·아래)
        st.vec.forEach(function (e, j) {
          var al = 0.15 + 0.85 * (j + 1) / st.vec.length;
          ctx.globalAlpha = al;
          [[e.a, T.figBlue], [e.b, T.figAmber]].forEach(function (q) {
            var v = q[0], pt = Math.hypot(v[1], v[2]) * (v[1] >= 0 ? 1 : -1);
            ctx.strokeStyle = q[1]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + v[3] * sc, cy0 - pt * sc); ctx.stroke();
          });
        });
        ctx.globalAlpha = 1;
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillStyle = T.figInk; ctx.fillText(c.name + ',  P = ' + (st.P === 0 ? '0' : fmtE(st.P) + '/c') + ',  γβ = ' + k.gb.toPrecision(3), 10, 6);
        ctx.fillStyle = T.figMuted; ctx.fillText('점선 원: 질량 중심 틀의 p* (딸 하나)', 10, 22);
        ctx.fillStyle = T.figBlue; ctx.fillText('실선 타원: 실험실 틀의 ' + c.d1 + ' 운동량', 10, 38);
        ctx.fillStyle = T.figAmber; ctx.fillText('주황 화살표: ' + c.d2, 10, 54);
        // 아래: 히스토그램 셋
        var hy = top + 10, hgap = 12;
        var span = Math.max(k.Emax * 1.05, 1e-6);
        var ticksE = [[0, '0'], [k.Emax / span, fmtE(k.Emax)]];
        var w0 = mWin();
        var boxes = narrow
          ? [[30, hy, W - 50, (Hh - hy) / 3 - 42], [30, hy + (Hh - hy) / 3, W - 50, (Hh - hy) / 3 - 42], [30, hy + 2 * (Hh - hy) / 3, W - 50, (Hh - hy) / 3 - 42]]
          : [[16, hy, (W - 96) / 3, Hh - hy - 40], [48 + (W - 96) / 3, hy, (W - 96) / 3, Hh - hy - 40], [80 + 2 * (W - 96) / 3, hy, (W - 96) / 3, Hh - hy - 40]];
        hist(boxes[0][0], boxes[0][1], boxes[0][2], boxes[0][3], st.hE, '(1) ' + c.d1 + ' 의 실험실 에너지', ticksE, T.figBlue, [k.Emin / span, k.Emax / span]);
        hist(boxes[1][0], boxes[1][1], boxes[1][2], boxes[1][3], st.hA, '(2) 두 딸의 사이각', [[0, '0°'], [0.5, '90°'], [1, '180°']], T.figTeal, [cache.amin / Math.PI]);
        hist(boxes[2][0], boxes[2][1], boxes[2][2], boxes[2][3], st.hM, '(3) 불변 질량 (모입자 질량 ±15 %)', [[0, fmtE(w0[0])], [0.5, fmtE(c.M)], [1, fmtE(w0[1])]], T.figViolet, [0.5]);
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText('사건 ' + st.nE + '개', W - 10, 6);
      }
      function drawSqs(W, Hh) {
        var ma = PART[st.beam][1], mb = PART[st.targ][1], E = st.Eb;
        var fx = sqrtsFixed(ma, mb, Math.max(E, ma)), co = sqrtsCollider(ma, mb, Math.max(E, ma, mb));
        var x0 = 40, x1 = W - 30, lo = -3, hi = 7.5;
        var X = function (v) { return x0 + (Math.log10(v) - lo) / (hi - lo) * (x1 - x0); };
        ctx.font = '13px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        ctx.fillStyle = T.figInk;
        ctx.fillText('빔: ' + PART[st.beam][0] + ',  표적: ' + PART[st.targ][0] + ',  빔 에너지 E = ' + (E >= 1000 ? (E / 1000).toPrecision(3) + ' TeV' : E.toPrecision(3) + ' GeV'), x0, 24);
        var rows = [['정지 표적  √s = √(m_a² + m_b² + 2E m_b)', fx, T.figBlue], ['정면충돌(두 빔 모두 E)  √s ≈ 2E', co, T.figRed]];
        rows.forEach(function (r, i) {
          var y = 70 + i * 70;
          ctx.fillStyle = r[2]; ctx.fillRect(x0, y, Math.max(2, X(r[1]) - x0), 24);
          ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
          ctx.fillText(r[0], x0, y - 12);
          var t = (r[1] >= 1000 ? (r[1] / 1000).toPrecision(4) + ' TeV' : r[1] >= 1 ? r[1].toPrecision(4) + ' GeV' : (r[1] * 1000).toPrecision(4) + ' MeV');
          var tx = X(r[1]) + 6, right = tx + 90 > W;
          ctx.textAlign = right ? 'right' : 'left'; ctx.fillStyle = right ? T.figPaper : T.figInk;
          ctx.fillText(t, right ? X(r[1]) - 6 : tx, y + 12);
        });
        // 눈금
        var ya = 230;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, ya); ctx.lineTo(x1, ya); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        for (var k = -3; k <= 7; k++) {
          if ((k % 2) && W < 560) continue;
          ctx.beginPath(); ctx.moveTo(X(Math.pow(10, k)), ya); ctx.lineTo(X(Math.pow(10, k)), ya + 5); ctx.stroke();
          ctx.fillText(k === 0 ? '1' : '10' + String(k).split('').map(function (ch) { return '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)]; }).join(''), X(Math.pow(10, k)), ya + 16);
        }
        ctx.fillText('√s (GeV, 로그 눈금)', (x0 + x1) / 2, ya + 34);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
        ctx.fillText('충돌형 대 고정 표적의 √s 비: ' + (co / fx).toPrecision(3) + ' 배', x0, ya + 60);
        ctx.fillText('비교 기준 질량 문턱: W 쌍 160.7 GeV, 힉스 125.2 GeV', x0, ya + 80);
        [[160.7, 'WW'], [125.2, 'H']].forEach(function (q) {
          ctx.strokeStyle = T.figGreen; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(q[0]), 100); ctx.lineTo(X(q[0]), ya); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figGreen; ctx.textAlign = q[1] === 'H' ? 'right' : 'left'; ctx.fillText(q[1], X(q[0]) + (q[1] === 'H' ? -3 : 3), ya - (q[1] === 'H' ? 24 : 8));   // 두 선이 3 px 남짓 떨어지는 휴대폰 너비에서도 이름표가 겹치지 않게 높이를 엇갈림
        });
      }
      api.onResize(draw);
      api.onTheme && api.onTheme(draw);
      reset();
      if (api.reduced) { many(1000); draw(); }
    },
  });
})();
