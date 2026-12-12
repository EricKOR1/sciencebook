/* 광학 4 회절: 프레넬에서 프라운호퍼로 — 슬릿·원형 구멍·불투명 원판 뒤의 세기 단면과 무늬, 코르뉘 나선 위를 미끄러지는 '자'와 현 */
(function () {
  // ───── 프레넬 적분 C(w), S(w): |w| ≤ 12 은 가우스–르장드르 3점 누적 적분표, 그 밖은 점근 전개 ─────
  var WM = 12, H = 0.0005, NT = Math.round(WM / H);
  var TC = new Float64Array(NT + 1), TS = new Float64Array(NT + 1);
  (function () {
    var g = [-Math.sqrt(0.6), 0, Math.sqrt(0.6)], gw = [5 / 9, 8 / 9, 5 / 9], c = 0, s = 0;
    for (var i = 0; i < NT; i++) {
      var t0 = i * H;
      for (var k = 0; k < 3; k++) { var t = t0 + H / 2 * (1 + g[k]), p = Math.PI * t * t / 2; c += gw[k] * Math.cos(p) * H / 2; s += gw[k] * Math.sin(p) * H / 2; }
      TC[i + 1] = c; TS[i + 1] = s;
    }
  })();
  function fres(w) {   // [C, S]
    var sg = w < 0 ? -1 : 1, x = Math.abs(w), c, s;
    if (x < WM) {
      var f = x / H, i = Math.floor(f), r = f - i;
      c = TC[i] + (TC[i + 1] - TC[i]) * r; s = TS[i] + (TS[i + 1] - TS[i]) * r;
    } else {
      var z = Math.PI * x * x / 2, q = 1 / (Math.PI * x * x);
      var ff = (1 - 3 * q * q) / (Math.PI * x), gg = (1 - 15 * q * q) / (Math.PI * Math.PI * x * x * x);
      c = 0.5 + ff * Math.sin(z) - gg * Math.cos(z); s = 0.5 - ff * Math.cos(z) - gg * Math.sin(z);
    }
    return [sg * c, sg * s];
  }
  // 슬릿(너비 a, 중심 0) 뒤 세기 I/I0 와 두 끝 w1, w2
  function slitI(x, a, lz) {
    var k = Math.sqrt(2 / lz), w1 = (-a / 2 - x) * k, w2 = (a / 2 - x) * k, b1 = fres(w1), b2 = fres(w2);
    var dc = b2[0] - b1[0], ds = b2[1] - b1[1];
    return { I: 0.5 * (dc * dc + ds * ds), w1: w1, w2: w2 };
  }
  // 베셀 J0, J1 (유리 근사, 오차 ~1e-8)
  function J0(x) {
    var ax = Math.abs(x), y, a1, a2;
    if (ax < 8) {
      y = x * x;
      a1 = 57568490574.0 + y * (-13362590354.0 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * (-184.9052456)))));
      a2 = 57568490411.0 + y * (1029532985.0 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y))));
      return a1 / a2;
    }
    var z = 8 / ax; y = z * z; var xx = ax - 0.785398164;
    a1 = 1 + y * (-0.1098628627e-2 + y * (0.2734510407e-4 + y * (-0.2073370639e-5 + y * 0.2093887211e-6)));
    a2 = -0.1562499995e-1 + y * (0.1430488765e-3 + y * (-0.6911147651e-5 + y * (0.7621095161e-6 - y * 0.934935152e-7)));
    return Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2);
  }
  function J1(x) {
    var ax = Math.abs(x), y, a1, a2;
    if (ax < 8) {
      y = x * x;
      a1 = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * (-30.16036606))))));
      a2 = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
      return a1 / a2;
    }
    var z = 8 / ax; y = z * z; var xx = ax - 2.356194491;
    a1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * (-0.240337019e-6))));
    a2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
    var ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2);
    return x < 0 ? -ans : ans;
  }
  // 원형 구멍(반지름 1 로 규격화, 프레넬 수 N) 뒤 반지름 r(ρ0 단위)의 복소 진폭 U/U0 (e^{ikz} 와 e^{ikr²/2z} 생략)
  //   U = −2πiN ∫0^1 exp(iπN s²) J0(2πN r s) s ds   (심프슨)
  function holeU(r, N, fast) {
    var n = Math.min(40000, Math.max(400, Math.ceil((N * 40 + r * N * 20) / (fast ? 3 : 1)))); if (n % 2) n++;
    var h = 1 / n, re = 0, im = 0;
    for (var i = 0; i <= n; i++) {
      var s = i * h, wt = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2), p = Math.PI * N * s * s, j = J0(2 * Math.PI * N * r * s) * s * wt;
      re += Math.cos(p) * j; im += Math.sin(p) * j;
    }
    re *= h / 3; im *= h / 3;
    var k = 2 * Math.PI * N;   // −i k (re + i im) = k im − i k re
    return [k * im, -k * re];
  }
  var FR = { fres: fres, slitI: slitI, holeU: holeU, J0: J0, J1: J1 };
  if (typeof module !== 'undefined') module.exports = FR;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-fresnel-to-fraunhofer', {
    title: '프레넬에서 프라운호퍼로 — 거리에 따라 바뀌는 회절 무늬',
    caption: '관측 거리 z 를 늘려 프레넬 수 N_F 를 줄여 보자. 슬릿은 N_F ≫ 1 에서 그림자 + 가장자리 물결, N_F ~ 1 에서 프레넬 무늬, N_F ≪ 1 에서 sinc² (회색 점선: 프라운호퍼 식)로 넘어간다. 슬릿을 고르면 아래 코르뉘 나선 위에 길이 Δw = √(2N_F) 의 \'자\'(굵은 부분)와 현(빨간 화살표)이 그려지고, 관측점 x 를 옮기면 자가 나선 위를 미끄러지며 세기 = 현²/2 가 된다. 원형 구멍은 축 위 세기가 4I₀ sin²(πN_F/2) 로 밝아졌다 어두워졌다 하고, 원판은 그림자 한가운데에 늘 I₀ 의 푸아송 반점이 있다. 스칼라 프레넬 근사(경사 인자 1), 수직 입사 단색 평면파이고, 슬릿은 프레넬 적분, 원형은 축대칭 적분을 수치로 계산했다. 원형 구멍의 N_F 는 반지름 ρ₀ 로 ρ₀²/λz 이다.',
    init: function (api) {
      var st = { kind: 'slit', a: 0.5, lam: 550, z: 0.30, xo: 0 };   // a: 슬릿 너비 또는 반지름(mm), z (m), xo: 관측점(그래프 범위 대비 −1~1)
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.66; }, label: '관측 면의 세기 단면, 무늬, 코르뉘 나선' });
      var ctx = cv.ctx;
      var rN = api.readout('프레넬 수 N_F');
      var rC = api.readout('중심(축 위) 세기');
      var rX = api.readout('관측점 세기 (현²/2)');
      var gk = api.group(), bK = {};
      [['slit', '슬릿'], ['hole', '원형 구멍'], ['disk', '불투명 원판']].forEach(function (q) {
        bK[q[0]] = api.button(q[1], function () { st.kind = q[0]; for (var t in bK) bK[t].setAttribute('aria-pressed', t === q[0] ? 'true' : 'false'); sA.set(st.a); }, { toggle: true, pressed: q[0] === st.kind, parent: gk });
      });
      var gn = api.group();
      [20, 1, 0.1].forEach(function (nf) {
        api.button('N_F = ' + nf, function () { var z = (st.a * 1e-3) * (st.a * 1e-3) / (st.lam * 1e-9 * nf); z = Math.min(50, Math.max(0.01, z)); sZ.set(Math.log10(z)); st.z = z; schedule(); }, { parent: gn });
      });
      var sA = api.slider({ id: 'mj-fresnel-to-fraunhofer-a', label: '너비 a (원형은 반지름 ρ₀)', min: 0.2, max: 2, step: 0.01, value: st.a, format: function (v) { return v.toFixed(2) + ' mm'; }, onInput: function (v) { st.a = v; schedule(); } });
      var sL = api.slider({ id: 'mj-fresnel-to-fraunhofer-l', label: '파장 λ', min: 400, max: 700, step: 1, value: st.lam, format: function (v) { return v + ' nm'; }, onInput: function (v) { st.lam = v; schedule(); } });
      var sZ = api.slider({ id: 'mj-fresnel-to-fraunhofer-z', label: '관측 거리 z (로그 눈금)', min: -2, max: Math.log10(50), value: Math.log10(st.z), format: function (v) { var z = Math.pow(10, v); return z < 1 ? (z * 100).toFixed(z < 0.1 ? 1 : 0) + ' cm' : z.toFixed(z < 10 ? 2 : 1) + ' m'; }, onInput: function (v) { st.z = Math.pow(10, v); schedule(); } });
      api.slider({ id: 'mj-fresnel-to-fraunhofer-x', label: '관측점 x (슬릿)', min: -1, max: 1, step: 0.005, value: 0, format: function (v) { return v === 0 ? '중심' : (v * 100).toFixed(0) + ' %'; }, onInput: function (v) { st.xo = v; schedule(); } });

      var pend = false, cache = null, tmr = null;
      // 원형은 N_F 가 크면 한 번 계산에 0.1~0.2 초 — 끄는 동안은 거친 계산, 멈추면 다시 고운 계산
      function schedule() {
        if (pend) return; pend = true;
        requestAnimationFrame(function () {
          pend = false; compute(true); draw();
          clearTimeout(tmr); if (cache.coarse) tmr = setTimeout(function () { compute(false); draw(); }, 200);
        });
      }

      function compute(fast) {
        var lam = st.lam * 1e-6, z = st.z * 1e3, a = st.a, lz = lam * z;   // mm 단위
        var c = { kind: st.kind, a: a, lz: lz };
        if (st.kind === 'slit') {
          c.NF = a * a / lz;
          c.X = Math.max(1.0 * a, 3 * lz / a);
          var n = 600; c.xs = []; c.I = []; c.IF = [];
          for (var i = 0; i <= n; i++) {
            var x = -c.X + 2 * c.X * i / n, b = Math.PI * a * x / lz, sc = Math.abs(b) < 1e-9 ? 1 : Math.sin(b) / b;
            c.xs.push(x); c.I.push(slitI(x, a, lz).I); c.IF.push(c.NF * sc * sc);
          }
          c.I0 = slitI(0, a, lz).I;
        } else {
          var N = a * a / lz; c.NF = N;
          c.X = Math.max(1.6 * a, 3.5 * 0.61 * lz / a);
          c.coarse = !!fast && N > 30;
          var nr = c.coarse ? 60 : N > 100 ? 110 : 170; c.xs = []; c.I = []; c.IF = [];
          for (var j = 0; j <= nr; j++) {
            var r = c.X * j / nr, U = holeU(r / a, N, c.coarse), re = U[0], im = U[1];
            if (st.kind === 'disk') {   // U_원판 = U_없음 − U_구멍. holeU 에서 뺀 위상 e^{iπN(r/ρ0)²} 를 되살려야 한다
              var ph = Math.PI * N * (r / a) * (r / a), cp = Math.cos(ph), sp = Math.sin(ph), re2 = re * cp - im * sp;
              im = -(re * sp + im * cp); re = 1 - re2;
            }
            c.xs.push(r); c.I.push(re * re + im * im);
            var u = 2 * Math.PI * N * r / a, A = u < 1e-9 ? 1 : 2 * J1(u) / u;
            c.IF.push(st.kind === 'hole' ? Math.pow(Math.PI * N, 2) * A * A : NaN);
          }
          c.I0 = c.I[0];
        }
        cache = c;
      }
      function tok() { return api.tokens(); }
      function draw() {
        if (!cache) compute();
        var T = tok(), w = cv.w, h = cv.h, c = cache, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var slit = c.kind === 'slit';
        // 읽기 값
        rN.set((c.NF >= 10 ? c.NF.toFixed(0) : c.NF >= 1 ? c.NF.toFixed(2) : c.NF.toPrecision(2)) + (c.NF > 3 ? '  (기하 광학 쪽)' : c.NF > 0.3 ? '  (프레넬)' : '  (프라운호퍼 쪽)'));
        rC.set(c.I0.toFixed(3) + ' I₀' + (c.kind === 'disk' ? ' (푸아송 반점)' : ''));
        // 영역 배치
        var L = 50, R = w - 12, gT = 30, gB = narrow ? h * 0.40 : h * 0.55;
        var ymax = 0; for (var i = 0; i < c.I.length; i++) ymax = Math.max(ymax, c.I[i]);
        ymax = Math.max(ymax * 1.12, slit ? 0.15 : 0.15);
        var nice = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 1e4, 2e4, 5e4, 1e5];
        var stp = nice[0]; for (var q = 0; q < nice.length; q++) { if (ymax / nice[q] <= 5) { stp = nice[q]; break; } }
        var xmin = slit ? -c.X : -c.X;
        function SX(x) { return L + (x - xmin) / (c.X - xmin) * (R - L); }
        function SY(v) { return gB - Math.min(v, ymax) / ymax * (gB - gT); }
        ctx.font = '11px ' + T.fontMono; ctx.lineWidth = 1;
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        for (var yv = 0; yv <= ymax + 1e-9; yv += stp) { ctx.beginPath(); ctx.moveTo(L, SY(yv)); ctx.lineTo(R, SY(yv)); ctx.stroke(); ctx.fillText(+yv.toPrecision(3) + '', L - 4, SY(yv) + 4); }
        ctx.textAlign = 'center';
        var xs = c.X > 2 ? 1 : c.X > 0.8 ? 0.5 : c.X > 0.3 ? 0.2 : 0.1; if (c.X > 10) xs = 5;
        for (var xv = Math.ceil(xmin / xs) * xs; xv <= c.X + 1e-9; xv += xs) { ctx.beginPath(); ctx.moveTo(SX(xv), gB); ctx.lineTo(SX(xv), gB + 4); ctx.stroke(); ctx.fillText(+xv.toFixed(2) + '', SX(xv), gB + 15); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('I/I₀', 6, gT - 12);
        ctx.textAlign = 'right'; ctx.fillText((slit ? 'x' : 'r (중심에서)') + ' (mm)', R, gB + 30);
        // 기하학적 그림자(점선)
        ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath();
        var ea = slit ? c.a / 2 : c.a, inside = c.kind === 'disk' ? 0 : 1;
        var sides = slit ? [-ea, ea] : [-ea, ea];
        ctx.moveTo(SX(xmin), SY(1 - inside)); ctx.lineTo(SX(sides[0]), SY(1 - inside)); ctx.lineTo(SX(sides[0]), SY(inside)); ctx.lineTo(SX(sides[1]), SY(inside)); ctx.lineTo(SX(sides[1]), SY(1 - inside)); ctx.lineTo(SX(c.X), SY(1 - inside));
        ctx.stroke();
        // 프라운호퍼 식
        if (c.kind !== 'disk') {
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath();
          var first = true;
          for (var k = 0; k < c.xs.length; k++) {
            var xx = slit ? c.xs[k] : c.xs[k];
            if (c.IF[k] > ymax * 1.5) { first = true; continue; }
            if (first) { ctx.moveTo(SX(xx), SY(c.IF[k])); first = false; } else ctx.lineTo(SX(xx), SY(c.IF[k]));
          }
          if (!slit) { first = true; for (var k2 = 0; k2 < c.xs.length; k2++) { if (c.IF[k2] > ymax * 1.5) { first = true; continue; } if (first) { ctx.moveTo(SX(-c.xs[k2]), SY(c.IF[k2])); first = false; } else ctx.lineTo(SX(-c.xs[k2]), SY(c.IF[k2])); } }
          ctx.stroke();
        }
        ctx.setLineDash([]);
        // 계산한 세기
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
        for (var m = 0; m < c.xs.length; m++) { if (m === 0) ctx.moveTo(SX(c.xs[m]), SY(c.I[m])); else ctx.lineTo(SX(c.xs[m]), SY(c.I[m])); }
        if (!slit) for (var m2 = 0; m2 < c.xs.length; m2++) { if (m2 === 0) ctx.moveTo(SX(-c.xs[m2]), SY(c.I[m2])); else ctx.lineTo(SX(-c.xs[m2]), SY(c.I[m2])); }
        ctx.stroke();
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        ctx.fillText(c.kind === 'disk' ? '점선: 기하학적 그림자' : '점선: 기하학적 그림자 · 프라운호퍼 식', R, gT - 12);
        // 관측점(슬릿)
        var xo = st.xo * c.X, ro = null;
        if (slit) {
          ro = slitI(xo, c.a, c.lz);
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(SX(xo), gT); ctx.lineTo(SX(xo), gB); ctx.stroke();
          ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(SX(xo), SY(ro.I), 4, 0, 2 * Math.PI); ctx.fill();
          rX.set(ro.I.toFixed(3) + ' I₀  (Δw = √(2N_F) = ' + Math.sqrt(2 * c.NF).toFixed(2) + ')');
        } else rX.set('— (슬릿을 고르면 코르뉘 나선)');
        // 무늬(흑백) — 슬릿은 띠, 원형은 원
        var pT = gB + 44, pH = narrow ? h * 0.20 : h - pT - 10;
        var pW = narrow ? R - L : (slit ? (R - L) * 0.42 : Math.min(pH, (R - L) * 0.42));
        var pL = L;
        if (!slit) pW = Math.min(pW, pH);
        var off = document.createElement('canvas'), res = 140; off.width = res; off.height = slit ? 1 : res;
        var oc = off.getContext('2d'), img = oc.createImageData(off.width, off.height);
        var mx = 0; for (var t2 = 0; t2 < c.I.length; t2++) mx = Math.max(mx, c.I[t2]);
        function val(xp) {   // xp: 0..X 위치의 세기(보간)
          var arr = c.I, xa = c.xs, n = xa.length;
          var f = (xp - xa[0]) / (xa[n - 1] - xa[0]) * (n - 1); if (f < 0 || f > n - 1) return 0;
          var i0 = Math.floor(f), r0 = f - i0; return arr[i0] + (arr[Math.min(i0 + 1, n - 1)] - arr[i0]) * r0;
        }
        for (var py = 0; py < off.height; py++) for (var px = 0; px < res; px++) {
          var X1 = -c.X + 2 * c.X * (px + 0.5) / res, v;
          if (slit) v = val(X1); else { var Y1 = c.X - 2 * c.X * (py + 0.5) / res; v = val(Math.hypot(X1, Y1)); }
          var g = Math.round(255 * Math.sqrt(Math.max(0, v) / mx)), o = 4 * (py * res + px);
          img.data[o] = g; img.data[o + 1] = g; img.data[o + 2] = g; img.data[o + 3] = 255;
        }
        oc.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, pL, pT, pW, slit ? pH : pW);
        ctx.strokeStyle = T.figLine; ctx.strokeRect(pL, pT, pW, slit ? pH : pW);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('화면의 무늬(밝기 ∝ √세기, 같은 가로 범위)', pL, pT - 6);
        // 코르뉘 나선
        if (slit) {
          var cL = narrow ? L : pL + pW + 30, cT = narrow ? pT + pH + 26 : pT, cS = narrow ? Math.min(R - L, h - cT - 8) : Math.min(R - cL, h - cT - 8);
          var ccx = cL + cS / 2, ccy = cT + cS / 2, sc = cS / 1.7;
          function P(cs) { return [ccx + cs[0] * sc, ccy - cs[1] * sc]; }
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(cL, cT, cS, cS);
          ctx.beginPath(); ctx.moveTo(cL, ccy); ctx.lineTo(cL + cS, ccy); ctx.moveTo(ccx, cT); ctx.lineTo(ccx, cT + cS); ctx.stroke();
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.1; ctx.beginPath();
          for (var wv = -8; wv <= 8.0001; wv += 0.01) { var p = P(fres(wv)); if (wv === -8) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
          ctx.stroke();
          // 자(굵게): w1 → w2
          var w1 = Math.max(-40, ro.w1), w2 = Math.min(40, ro.w2), stp2 = Math.max(0.004, (w2 - w1) / 3000);
          ctx.strokeStyle = T.figAccent; ctx.lineWidth = 3.2; ctx.beginPath();
          for (var wu = w1; wu <= w2 + 1e-9; wu += stp2) { var p2 = P(fres(wu)); if (wu === w1) ctx.moveTo(p2[0], p2[1]); else ctx.lineTo(p2[0], p2[1]); }
          ctx.stroke();
          var A1 = P(fres(ro.w1)), A2 = P(fres(ro.w2));
          ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A1[0], A1[1]); ctx.lineTo(A2[0], A2[1]); ctx.stroke();
          var ang = Math.atan2(A2[1] - A1[1], A2[0] - A1[0]); ctx.beginPath(); ctx.moveTo(A2[0], A2[1]); ctx.lineTo(A2[0] - 9 * Math.cos(ang - 0.4), A2[1] - 9 * Math.sin(ang - 0.4)); ctx.lineTo(A2[0] - 9 * Math.cos(ang + 0.4), A2[1] - 9 * Math.sin(ang + 0.4)); ctx.fill();
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
          ctx.fillText('코르뉘 나선: 자(굵게) Δw = √(2N_F), 현(빨강)', cL, cT - 6);
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
          ctx.fillText('Z₊', P([0.5, 0.5])[0] + 6, P([0.5, 0.5])[1] - 4); ctx.fillText('Z₋', P([-0.5, -0.5])[0] - 22, P([-0.5, -0.5])[1] + 14);
        } else {
          var tx = narrow ? L : pL + pW + 30, ty = narrow ? pT + pW + 28 : pT + 20;
          ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'left';
          var lines = c.kind === 'hole'
            ? ['축 위 세기 = 4I₀ sin²(πN_F/2)', '= ' + (4 * Math.pow(Math.sin(Math.PI * c.NF / 2), 2)).toFixed(3) + ' I₀ (식),  ' + c.I0.toFixed(3) + ' I₀ (수치 적분)', '홀수 대 → 밝음(4I₀), 짝수 대 → 어두움(0)', 'N_F ≪ 1 이면 에어리 무늬(점선)로 넘어간다']
            : ['그림자 한가운데의 푸아송 반점', '축 위 세기 = I₀ (원판 크기·거리와 무관)', '수치 적분: ' + c.I0.toFixed(3) + ' I₀', '바비네: U_원판 = U_없음 − U_구멍'];
          for (var li = 0; li < lines.length; li++) ctx.fillText(lines[li], tx, ty + li * 20);
        }
      }
      api.onResize(draw);
      compute(); draw();
    },
  });
})();
