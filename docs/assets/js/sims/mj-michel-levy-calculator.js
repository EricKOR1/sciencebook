/* 광물·암석학 4 — 미셸–레비 도표와 간섭색 계산기 */
Sims.register('mj-michel-levy-calculator', {
  title: '미셸–레비 도표 — 두께와 복굴절률에서 간섭색 만들기',
  caption: '복굴절률 Δn 과 박편 두께 d 를 정하면 리타데이션 δ = Δn·d 가 정해지고, 도표의 그 자리에 있는 색이 직교 니콜에서 보이는 간섭색이다. 바탕의 색 띠는 투과 세기 T(λ) = sin²(πδ/λ) 를 사람 눈의 색 맞춤 함수로 적분해 계산한 것이며, 차수 경계는 550·1100·1650 nm 다. 재물대 회전각 θ 를 0° 나 90° 로 돌리면 세기가 sin²2θ = 0 이 되어 색이 사라진다(소광). 1차 적색판(530 nm)을 끼우면 느린 방향이 나란할 때 δ 가 530 만큼 늘고, 수직일 때 530 만큼 줄어든다. 석영의 Δn = 0.009 와 표준 두께 30 μm 를 넣으면 δ 가 정확히 270 nm 가 되고, Δn·d 가 530 nm 인 알갱이에 판을 수직으로 넣으면 합이 0 이 되어 어두워진다.',
  init: function (api) {
    var LAM0 = 390, LAMN = 76, LAMD = 5;               /* 390~765 nm, 5 nm 간격 */
    var DMAX = 2200, LUTN = 441, LUTD = 5;             /* 0~2200 nm 를 5 nm 간격으로 */

    /* ── CIE 1931 색 맞춤 함수(Wyman 외 2013 적합)와 D65 ── */
    function gg(x, mu, s1, s2) {
      var t = (x - mu) * (x < mu ? 1 / s1 : 1 / s2);
      return Math.exp(-0.5 * t * t);
    }
    function xbar(l) { return 1.056 * gg(l, 599.8, 37.9, 31.0) + 0.362 * gg(l, 442.0, 16.0, 26.7) - 0.065 * gg(l, 501.1, 20.4, 26.2); }
    function ybar(l) { return 0.821 * gg(l, 568.8, 46.9, 40.5) + 0.286 * gg(l, 530.9, 16.3, 31.1); }
    function zbar(l) { return 1.217 * gg(l, 437.0, 11.8, 36.0) + 0.681 * gg(l, 459.0, 26.0, 13.8); }
    var D65T = [49.98, 52.31, 54.65, 68.70, 82.75, 87.12, 91.49, 92.46, 93.43, 90.06, 86.68, 95.77, 104.86, 110.94, 117.01, 117.41, 117.81, 116.34, 114.86, 115.39, 115.92, 112.37, 108.81, 109.08, 109.35, 108.58, 107.80, 106.30, 104.79, 106.24, 107.69, 106.05, 104.41, 104.23, 104.05, 102.02, 100.00, 98.17, 96.33, 96.06, 95.79, 92.24, 88.69, 89.35, 90.01, 89.80, 89.60, 88.65, 87.70, 85.49, 83.29, 83.49, 83.70, 81.86, 80.03, 80.12, 80.21, 81.25, 82.28, 80.28, 78.28, 74.00, 69.72, 70.67, 71.61, 72.98, 74.35, 67.98, 61.60, 65.74, 69.89, 72.49, 75.09, 69.34, 63.59, 55.01, 46.42, 56.61, 66.81, 65.09, 63.38];
    function d65(l) {
      var i = (l - 380) / 5;
      if (i <= 0) return D65T[0];
      if (i >= D65T.length - 1) return D65T[D65T.length - 1];
      var k = Math.floor(i);
      return D65T[k] + (D65T[k + 1] - D65T[k]) * (i - k);
    }
    var LAM = [], SX = [], SY = [], SZ = [], YN = 0;
    (function () {
      for (var i = 0; i < LAMN; i++) {
        var l = LAM0 + i * LAMD, s = d65(l);
        LAM.push(l); SX.push(s * xbar(l)); SY.push(s * ybar(l)); SZ.push(s * zbar(l));
        YN += s * ybar(l);
      }
    })();
    function gam(u) { return u <= 0.0031308 ? 12.92 * u : 1.055 * Math.pow(u, 1 / 2.4) - 0.055; }
    function rgbOf(delta, gain) {
      var X = 0, Y = 0, Z = 0, i, T;
      for (i = 0; i < LAMN; i++) {
        T = Math.sin(Math.PI * delta / LAM[i]); T = T * T;
        X += T * SX[i]; Y += T * SY[i]; Z += T * SZ[i];
      }
      X /= YN; Y /= YN; Z /= YN;
      var r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z;
      var g = -0.9689 * X + 1.8758 * Y + 0.0415 * Z;
      var b = 0.0557 * X - 0.2040 * Y + 1.0570 * Z;
      r *= gain; g *= gain; b *= gain;
      var mn = Math.min(r, g, b);
      if (mn < 0) { r -= mn; g -= mn; b -= mn; }
      var mx = Math.max(r, g, b, 1);
      r /= mx; g /= mx; b /= mx;
      return [Math.round(255 * gam(r)), Math.round(255 * gam(g)), Math.round(255 * gam(b))];
    }
    var LUT = [];
    (function () { for (var i = 0; i < LUTN; i++) LUT.push(rgbOf(i * LUTD, 1.3)); })();
    function col(delta, scale) {
      var i = Math.round(Math.min(Math.max(delta, 0), DMAX) / LUTD);
      var c = LUT[i], s = scale == null ? 1 : scale;
      return 'rgb(' + Math.round(c[0] * s) + ',' + Math.round(c[1] * s) + ',' + Math.round(c[2] * s) + ')';
    }

    /* ── 상태 ── */
    var PLATES = [
      { key: 'none', name: '보조판 없음', d: 0, sign: 0 },
      { key: 'par', name: '1차 적색판 — 느린 방향 나란히', d: 530, sign: 1 },
      { key: 'per', name: '1차 적색판 — 느린 방향 수직', d: 530, sign: -1 },
    ];
    var st = { dn: 0.009, d: 30, th: 45, p: 0 };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.30 : 0.70; },
      label: '미셸–레비 도표 위에 지금의 두께와 복굴절률이 가리키는 자리와, 그때 보이는 간섭색',
    });
    var ctx = cv.ctx;

    var rDelta = api.readout('리타데이션 δ ');
    var rOrder = api.readout('차수 ');
    var rPlate = api.readout('보조판을 넣으면 ');
    var rInt = api.readout('세기 sin²2θ ');

    api.slider({
      id: 'mj-ml-dn', label: '복굴절률 Δn', min: 0.001, max: 0.06, step: 0.001, value: st.dn,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.dn = v; draw(); },
    });
    api.slider({
      id: 'mj-ml-d', label: '박편 두께 d', min: 5, max: 60, step: 0.5, value: st.d,
      format: function (v) { return v.toFixed(1) + ' μm'; },
      onInput: function (v) { st.d = v; draw(); },
    });
    api.slider({
      id: 'mj-ml-th', label: '재물대 회전각 θ', min: 0, max: 90, step: 1, value: st.th,
      format: function (v) { return v.toFixed(0) + '°'; },
      onInput: function (v) { st.th = v; draw(); },
    });
    var bPlate = api.button(PLATES[0].name, function (b) {
      st.p = (st.p + 1) % PLATES.length; b.textContent = PLATES[st.p].name; draw();
    });
    api.button('석영 · 30 μm 로', function () {
      st.dn = 0.009; st.d = 30;
      document.getElementById('mj-ml-dn').value = 0.009;
      document.getElementById('mj-ml-d').value = 30;
      document.getElementById('mj-ml-dn').dispatchEvent(new Event('input'));
      document.getElementById('mj-ml-d').dispatchEvent(new Event('input'));
    });

    function orderOf(delta) {
      if (delta < 20) return '리타데이션이 거의 0';
      if (delta < 550) return '1차';
      if (delta < 1100) return '2차';
      if (delta < 1650) return '3차';
      return '고차';
    }
    function fmt(v) { var s = v.toFixed(0); return s.charAt(0) === '-' ? '\u2212' + s.slice(1) : s; }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.textBaseline = 'middle';

      var narrow = W < 560;
      var chH = Math.round(H * (narrow ? 0.58 : 0.62));
      var ml = 46, mr = 14, mt = 18, mb = 34;
      var x0 = ml, x1 = W - mr, y1 = chH - mb, y0 = mt;
      var DM = 2200, TM = 60;
      function X(v) { return x0 + v / DM * (x1 - x0); }
      function Y(v) { return y1 - v / TM * (y1 - y0); }

      /* 색 띠 */
      for (var v = 0; v < DM; v += 10) {
        ctx.fillStyle = col(v + 5);
        ctx.fillRect(X(v), y0, X(v + 10) - X(v) + 1, y1 - y0);
      }
      /* 차수 경계 */
      [550, 1100, 1650].forEach(function (b) {
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(X(b), y0); ctx.lineTo(X(b), y1); ctx.stroke();
        ctx.strokeStyle = '#15171c'; ctx.lineWidth = 1.2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(X(b), y0); ctx.lineTo(X(b), y1); ctx.stroke();
        ctx.setLineDash([]);
      });
      /* Δn 직선 */
      [0.004, 0.009, 0.016, 0.025, 0.037, 0.05].forEach(function (dn) {
        var de = Math.min(DM, dn * TM * 1000), te = de / (dn * 1000);
        ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(de), Y(te)); ctx.stroke();
        ctx.strokeStyle = '#15171c'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(de), Y(te)); ctx.stroke();
      });
      ctx.strokeStyle = T.figInk || '#222'; ctx.lineWidth = 1.2;
      ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);

      /* 눈금 */
      ctx.fillStyle = T.figMuted || '#667'; ctx.textAlign = 'center';
      for (var g = 0; g <= DM; g += 400) {
        ctx.beginPath(); ctx.moveTo(X(g), y1); ctx.lineTo(X(g), y1 + 5); ctx.stroke();
        ctx.fillText(String(g), X(g), y1 + 15);
      }
      ctx.textAlign = 'right';
      for (var t2 = 0; t2 <= TM; t2 += 20) {
        ctx.beginPath(); ctx.moveTo(x0 - 5, Y(t2)); ctx.lineTo(x0, Y(t2)); ctx.stroke();
        ctx.fillText(String(t2), x0 - 8, Y(t2));
      }
      ctx.textAlign = 'center';
      ctx.fillText('리타데이션 δ (nm)', (x0 + x1) / 2, y1 + 29);
      ctx.save(); ctx.translate(13, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('두께 d (μm)', 0, 0); ctx.restore();

      /* 지금의 자리 */
      var delta = st.dn * st.d * 1000;
      var px = X(Math.min(delta, DM)), py = Y(st.d);
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x0, py); ctx.lineTo(px, py); ctx.lineTo(px, y1); ctx.stroke();
      ctx.strokeStyle = '#15171c'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x0, py); ctx.lineTo(px, py); ctx.lineTo(px, y1); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#15171c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      /* 아래: 시야에 보이는 색 */
      var inten = Math.pow(Math.sin(2 * st.th * Math.PI / 180), 2);
      var P = PLATES[st.p];
      var d2 = P.sign === 0 ? delta : Math.abs(delta + P.sign * P.d);
      var by = chH + (H - chH) / 2 - 6, R = Math.min((H - chH) / 2 - 38, 50);
      var cxs = narrow ? [W * 0.27, W * 0.73] : [W * 0.30, W * 0.70];
      var short = { none: '보조판 없음', par: '나란히 — 더하기', per: '수직 — 빼기' };
      var labs = ['보조판 없이', short[P.key]];
      [delta, d2].forEach(function (dd, k) {
        ctx.fillStyle = col(dd, inten);
        ctx.beginPath(); ctx.arc(cxs[k], by, R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = T.figInk || '#222'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = T.figMuted || '#667'; ctx.textAlign = 'center';
        ctx.fillText(labs[k], cxs[k], by + R + 15);
        ctx.fillText('δ = ' + fmt(k === 0 ? delta : dd) + ' nm', cxs[k], by + R + 31);
      });

      rDelta.set(fmt(delta) + ' nm');
      rOrder.set(orderOf(delta));
      rPlate.set(P.sign === 0 ? '—' : (fmt(d2) + ' nm · ' + orderOf(d2) +
        ' (' + (P.sign > 0 ? '더하기' : '빼기') + ')'));
      rInt.set(inten.toFixed(2) + (inten < 0.005 ? ' — 소광' : ''));
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
