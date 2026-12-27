/* 광물·암석학 4 — 간섭상 만들기(코노스코프) */
Sims.register('mj-interference-figure-maker', {
  title: '간섭상 만들기 — 단축과 이축, 2V, 보조판',
  caption: '원뿔로 모은 빛이 만드는 간섭상을 계산해 그린다. 시야의 한 점은 결정을 지나는 한 방향에 대응하고, 그 방향이 두 광축과 이루는 각 θ₁, θ₂ 로 리타데이션을 δ = C·sinθ₁·sinθ₂ 로 두었다. 소광 음영은 두 광축 쪽으로 향하는 두 방향의 이등분선이 편광자와 나란해지는 자리다. 2V 를 0 으로 두면 광축이 하나로 합쳐져 단축 간섭상의 십자와 동심원이 되고, 2V 를 키우면 멜라토프 둘이 벌어진다. 재물대를 돌려 보면 이축 간섭상의 소광 음영은 십자와 굽은 두 띠 사이를 오가지만, 광축이 가운데 선 단축 간섭상의 십자는 돌지 않는다. 보조판은 느린 방향이 북동–남서(NE–SW)라고 약속하고 넣는다. 부호를 바꾸면 사분면의 더하기와 빼기가 그대로 뒤집힌다. 읽음값의 사분면 가감은 시야 반지름의 절반쯤 되는 한 점에서 잰 것이어서, 이축 간섭상에서는 그 점이 두 멜라토프 사이(예각 이등분선 쪽)인지 바깥인지에 따라 달라진다.',
  init: function (api) {
    var LAM0 = 390, LAMN = 76, LAMD = 5, DMAX = 2600, LUTD = 5;
    function gg(x, mu, s1, s2) { var t = (x - mu) * (x < mu ? 1 / s1 : 1 / s2); return Math.exp(-0.5 * t * t); }
    function xbar(l) { return 1.056 * gg(l, 599.8, 37.9, 31.0) + 0.362 * gg(l, 442.0, 16.0, 26.7) - 0.065 * gg(l, 501.1, 20.4, 26.2); }
    function ybar(l) { return 0.821 * gg(l, 568.8, 46.9, 40.5) + 0.286 * gg(l, 530.9, 16.3, 31.1); }
    function zbar(l) { return 1.217 * gg(l, 437.0, 11.8, 36.0) + 0.681 * gg(l, 459.0, 26.0, 13.8); }
    var D65T = [49.98, 52.31, 54.65, 68.70, 82.75, 87.12, 91.49, 92.46, 93.43, 90.06, 86.68, 95.77, 104.86, 110.94, 117.01, 117.41, 117.81, 116.34, 114.86, 115.39, 115.92, 112.37, 108.81, 109.08, 109.35, 108.58, 107.80, 106.30, 104.79, 106.24, 107.69, 106.05, 104.41, 104.23, 104.05, 102.02, 100.00, 98.17, 96.33, 96.06, 95.79, 92.24, 88.69, 89.35, 90.01, 89.80, 89.60, 88.65, 87.70, 85.49, 83.29, 83.49, 83.70, 81.86, 80.03, 80.12, 80.21, 81.25, 82.28, 80.28, 78.28, 74.00, 69.72, 70.67, 71.61, 72.98, 74.35, 67.98, 61.60, 65.74, 69.89, 72.49, 75.09, 69.34, 63.59, 55.01, 46.42, 56.61, 66.81, 65.09, 63.38];
    function d65(l) {
      var i = (l - 380) / 5;
      if (i <= 0) return D65T[0];
      if (i >= D65T.length - 1) return D65T[D65T.length - 1];
      var k = Math.floor(i); return D65T[k] + (D65T[k + 1] - D65T[k]) * (i - k);
    }
    var LAM = [], SX = [], SY = [], SZ = [], YN = 0;
    (function () {
      for (var i = 0; i < LAMN; i++) {
        var l = LAM0 + i * LAMD, s = d65(l);
        LAM.push(l); SX.push(s * xbar(l)); SY.push(s * ybar(l)); SZ.push(s * zbar(l)); YN += s * ybar(l);
      }
    })();
    function gam(u) { return u <= 0.0031308 ? 12.92 * u : 1.055 * Math.pow(u, 1 / 2.4) - 0.055; }
    var LUTR = [], LUTG = [], LUTB = [];
    (function () {
      for (var k = 0; k * LUTD <= DMAX; k++) {
        var delta = k * LUTD, X = 0, Y = 0, Z = 0, i, t;
        for (i = 0; i < LAMN; i++) { t = Math.sin(Math.PI * delta / LAM[i]); t = t * t; X += t * SX[i]; Y += t * SY[i]; Z += t * SZ[i]; }
        X /= YN; Y /= YN; Z /= YN;
        var r = (3.2406 * X - 1.5372 * Y - 0.4986 * Z) * 1.3;
        var g = (-0.9689 * X + 1.8758 * Y + 0.0415 * Z) * 1.3;
        var b = (0.0557 * X - 0.2040 * Y + 1.0570 * Z) * 1.3;
        var mn = Math.min(r, g, b); if (mn < 0) { r -= mn; g -= mn; b -= mn; }
        var mx = Math.max(r, g, b, 1); r /= mx; g /= mx; b /= mx;
        LUTR.push(255 * gam(r)); LUTG.push(255 * gam(g)); LUTB.push(255 * gam(b));
      }
    })();

    var K530 = Math.round(530 / LUTD);
    var RHO = 60;                       /* 시야 가장자리가 나타내는 기울기(도) */
    var CDELTA = 2600;                  /* δ = C·sinθ₁·sinθ₂ 의 C (nm) */
    var N = 168;                        /* 계산 격자 */
    var st = { biaxial: false, twoV: 40, sign: 1, tilt: 0, stage: 0, plate: false };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 0.72 + 230 / w : 0.62; },
      label: '원형 시야 안에 계산한 소광 음영과 등색선, 그리고 보조판의 느린 방향',
    });
    var ctx = cv.ctx;
    var off = document.createElement('canvas');
    off.width = N; off.height = N;
    var octx = off.getContext('2d');
    var img = octx.createImageData(N, N);

    var rKind = api.readout('간섭상 ');
    var rMel = api.readout('멜라토프 ');
    var rNE = api.readout('북동 사분면 ');
    var rNW = api.readout('북서 사분면 ');

    var bKind = api.button('단축체', function (b) {
      st.biaxial = !st.biaxial; b.textContent = st.biaxial ? '이축체' : '단축체'; draw();
    });
    var bSign = api.button('광학 부호 +', function (b) {
      st.sign = -st.sign; b.textContent = '광학 부호 ' + (st.sign > 0 ? '+' : '\u2212'); draw();
    });
    var bPlate = api.button('1차 적색판 넣기', function (b) {
      st.plate = !st.plate; b.textContent = st.plate ? '1차 적색판 빼기' : '1차 적색판 넣기';
      b.setAttribute('aria-pressed', st.plate ? 'true' : 'false'); draw();
    }, { toggle: true });
    api.slider({
      id: 'mj-if-2v', label: '광축각 2V (이축일 때만)', min: 0, max: 90, step: 1, value: st.twoV,
      format: function (v) { return v.toFixed(0) + '°'; },
      onInput: function (v) { st.twoV = v; draw(); },
    });
    api.slider({
      id: 'mj-if-tilt', label: '절단면의 기울기', min: 0, max: 90, step: 1, value: st.tilt,
      format: function (v) { return v.toFixed(0) + '°'; },
      onInput: function (v) { st.tilt = v; draw(); },
    });
    api.slider({
      id: 'mj-if-rot', label: '재물대 회전각', min: 0, max: 360, step: 1, value: st.stage,
      format: function (v) { return v.toFixed(0) + '°'; },
      onInput: function (v) { st.stage = v; draw(); },
    });

    /* 광축 두 개의 화면 위 자리(멜라토프). 기울기는 광축 평면 안에서 준다. */
    function melatopes() {
      var V = st.biaxial ? st.twoV / 2 : 0;
      var a = (st.stage + 45) * Math.PI / 180;      /* 광축 평면의 자취 방향 */
      var out = [];
      [1, -1].forEach(function (s) {
        var rho = st.tilt + s * V;                  /* 현미경 축에서 기운 각(도) */
        var sgn = rho < 0 ? -1 : 1, rr = Math.abs(rho) / RHO;
        out.push({ x: sgn * rr * Math.cos(a), y: sgn * rr * Math.sin(a), rho: Math.abs(rho) });
      });
      return out;
    }

    function render(R) {
      var M = melatopes(), m1 = M[0], m2 = M[1];
      var dat = img.data, i, j, p = 0;
      var plateAz = Math.PI / 4;                    /* 보조판의 느린 방향 NE–SW */
      for (j = 0; j < N; j++) {
        var fy = -(2 * (j + 0.5) / N - 1);          /* 화면 위쪽이 +y */
        for (i = 0; i < N; i++, p += 4) {
          var fx = 2 * (i + 0.5) / N - 1;
          if (fx * fx + fy * fy > 1) { dat[p + 3] = 0; continue; }
          var d1 = Math.hypot(fx - m1.x, fy - m1.y), d2 = Math.hypot(fx - m2.x, fy - m2.y);
          var t1 = Math.min(d1 * RHO, 90) * Math.PI / 180, t2 = Math.min(d2 * RHO, 90) * Math.PI / 180;
          var delta = CDELTA * Math.sin(t1) * Math.sin(t2);
          var p1 = Math.atan2(fy - m1.y, fx - m1.x), p2 = Math.atan2(fy - m2.y, fx - m2.x);
          var psi = (p1 + p2) / 2;                  /* 두 진동 방향 가운데 하나 */
          var inten = Math.sin(2 * psi); inten = inten * inten;   /* 편광자는 동–서 */
          if (st.plate) {
            var sigma = st.sign > 0 ? psi : psi + Math.PI / 2;    /* 알갱이의 느린 방향 */
            delta = Math.abs(delta + 530 * Math.cos(2 * (sigma - plateAz)));
            /* 알갱이가 소광하는 자리에서는 보조판만 남아 530 nm 의 색이 된다 */
            var k1 = Math.round(Math.min(delta, DMAX) / LUTD), u = 1 - inten;
            dat[p] = LUTR[k1] * inten + LUTR[K530] * u;
            dat[p + 1] = LUTG[k1] * inten + LUTG[K530] * u;
            dat[p + 2] = LUTB[k1] * inten + LUTB[K530] * u;
            dat[p + 3] = 255;
            continue;
          }
          var k = Math.round(Math.min(delta, DMAX) / LUTD);
          dat[p] = LUTR[k] * inten; dat[p + 1] = LUTG[k] * inten; dat[p + 2] = LUTB[k] * inten;
          dat[p + 3] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      return M;
    }

    function quadWord(az) {
      /* az 는 사분면 가운데 방향(라디안). 보조판을 넣었을 때 그 사분면의 가감 */
      var M = melatopes();
      var fx = 0.55 * Math.cos(az), fy = 0.55 * Math.sin(az);
      var p1 = Math.atan2(fy - M[0].y, fx - M[0].x), p2 = Math.atan2(fy - M[1].y, fx - M[1].x);
      var psi = (p1 + p2) / 2;
      var sigma = st.sign > 0 ? psi : psi + Math.PI / 2;
      var c = Math.cos(2 * (sigma - Math.PI / 4));
      if (!st.plate) return '—';
      if (c > 0.3) return '더하기 (+530)';
      if (c < -0.3) return '빼기 (\u2212530)';
      return '가감이 뚜렷하지 않다';
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center';

      var narrow = W < 560;
      var R = Math.min(narrow ? W * 0.36 : H * 0.40, narrow ? W * 0.36 : W * 0.26);
      var cx = narrow ? W / 2 : R + 24, cy = narrow ? R + 22 : H / 2;
      var M = render(R);

      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(off, cx - R, cy - R, 2 * R, 2 * R);
      ctx.restore();
      ctx.strokeStyle = T.figInk || '#222'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      /* 멜라토프 표시 */
      var nIn = 0, merged = !st.biaxial || st.twoV < 1.5;
      M.forEach(function (m, mi) {
        if (merged && mi > 0) return;
        if (m.x * m.x + m.y * m.y <= 1) {
          nIn++;
          ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#15171c'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(cx + m.x * R, cy - m.y * R, 4, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
      });

      /* 편광자·검광자와 보조판 방향 */
      ctx.strokeStyle = T.figMuted || '#667'; ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx - R - 12, cy); ctx.lineTo(cx + R + 12, cy);
      ctx.moveTo(cx, cy - R - 12); ctx.lineTo(cx, cy + R + 12); ctx.stroke();
      ctx.setLineDash([]);
      if (st.plate) {
        var L = R + 16;
        ctx.strokeStyle = T.figAmber || '#c80'; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - L * Math.SQRT1_2, cy + L * Math.SQRT1_2);
        ctx.lineTo(cx + L * Math.SQRT1_2, cy - L * Math.SQRT1_2);
        ctx.stroke();
      }

      /* 오른쪽(또는 아래) 설명 */
      var tx = narrow ? W / 2 : 2 * R + 48, ty = narrow ? cy + R + 30 : H * 0.26;
      var tw = narrow ? W - 20 : W - tx - 8;
      ctx.textAlign = narrow ? 'center' : 'left';
      ctx.fillStyle = T.figInk || '#222';
      function wrap(s2, x, y, lh) {
        var ws = s2.split(' '), line = '', n = 0;
        for (var q = 0; q < ws.length; q++) {
          var cand = line ? line + ' ' + ws[q] : ws[q];
          if (ctx.measureText(cand).width > tw && line) {
            ctx.fillText(line, x, y + n * lh); n++; line = ws[q];
          } else line = cand;
        }
        ctx.fillText(line, x, y + n * lh);
        return n + 1;
      }
      var lines = [
        st.biaxial ? '이축체 · 2V = ' + st.twoV.toFixed(0) + '°' : '단축체 (2V = 0)',
        '광학 부호 ' + (st.sign > 0 ? '+' : '\u2212'),
        '절단면 기울기 ' + st.tilt.toFixed(0) + '° · 재물대 ' + st.stage.toFixed(0) + '°',
        st.plate ? '보조판의 느린 방향 NE–SW' : '보조판 없음',
      ];
      var yy = ty;
      lines.forEach(function (s2) { yy += wrap(s2, tx, yy, 17) * 19; });
      ctx.fillStyle = T.figMuted || '#667';
      yy += 6;
      var hint = st.biaxial
        ? '재물대를 돌리면 소광 음영이 십자 ↔ 굽은 띠 둘로 번갈아 바뀐다'
        : '광축이 가운데 서면 재물대를 돌려도 십자가 돌지 않는다';
      yy += wrap(hint, tx, yy, 17) * 19;
      wrap('점선은 편광자(동–서)와 검광자(남–북)', tx, yy, 17);

      rKind.set(st.biaxial ? (st.twoV < 2 ? '이축이지만 2V ≈ 0 — 단축처럼 보인다' : '이축 간섭상')
        : '단축 간섭상');
      rMel.set(nIn + ' 개가 시야 안');
      rNE.set(quadWord(Math.PI / 4));
      rNW.set(quadWord(3 * Math.PI / 4));
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
