/* 진화생물학 5 ⑪ 잡종 지대의 클라인 폭 실험대: 한 세대 분산 표준편차 σ, 이형접합 불이익 s,
   접촉 뒤 지난 세대 수 t, 유전자좌 수를 바꾸며 선택받는 자리의 클라인(폭 4ℓ = σ√(8/s))과
   중립 표지의 클라인(폭 √(2π t)·σ)을 함께 그리고, 유전체 띠에 자리마다의 폭을 칠해
   좁은 섬과 넓은 바다가 생기는 모습을 보인다. 아래 로그–로그 칸에서 폭이 1/√s 로 줄어드는 것을 확인한다. */
Sims.register('mj-hybrid-zone-cline', {
  title: '잡종 지대의 클라인 폭 실험대 — 선택은 묶고, 중립은 번진다',
  caption: '슬라이더로 한 세대 분산 표준편차 σ, 이형접합 불이익 s, 접촉 뒤 지난 세대 수 t, 유전자좌 수를 바꾸어 보자. 위 칸의 굵은 곡선은 선택받는 자리의 클라인, 가는 곡선은 중립 표지의 클라인이고, 두 폭을 양방향 화살표와 수치로 적는다. s 를 가장 작게 내리면 선택받는 자리의 폭도 중립 쪽으로 넓어져 융합으로 간다. 가운데 띠는 유전체를 가로로 늘어놓은 것으로, 자리마다 선택 계수가 달라(슬라이더 값의 배수로 고정 씨앗에서 정했다) 폭이 좁은 자리와 넓은 자리가 섞인다 — 색이 꽉 찬 칸이 좁은 클라인(장벽), 색이 묽은 칸이 넓게 번진 자리다. 아래 로그–로그 칸은 폭이 선택 세기의 제곱근에 반비례하는 것을 보인다. 가정: 유전자좌 하나에 이형접합 불이익만 걸린 장력 지대, 일정한 σ, 균질한 환경, 정상 상태다. 어떤 자리의 폭도 같은 시간 동안 중립 표지가 번진 폭을 넘을 수 없으므로 그 값으로 자른다.',
  init: function (api) {
    var S = { sig: 1.0, s: 0.05, t: 1000, nloc: 8 };
    var mult = [];
    (function () {   // 유전자좌별 선택 계수의 배수 — 고정 씨앗
      var a = 20260108;
      for (var i = 0; i < 20; i++) {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        var u = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        mult.push(Math.exp((u - 0.62) * 5.2));   // 대부분 작고 몇몇만 크다
      }
      mult[0] = 1.0;   // 첫 자리는 슬라이더 값 그대로
    })();

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.62 : 1.02; },
      label: '거리에 따른 대립유전자 빈도 곡선, 유전체 띠, 그리고 폭과 선택 세기의 로그 관계',
    });
    var ctx = cv.ctx;

    function sl(id, label, min, max, step, value, fmt, set) {
      return api.slider({
        id: 'mj-hzc-' + id, label: label, min: min, max: max, step: step, value: value,
        format: fmt, onInput: function (v) { set(v); draw(); readouts(); },
      });
    }
    var sSig = sl('sig', '한 세대 분산 표준편차 σ', 0.2, 5, 0.1, 1.0,
      function (v) { return v.toFixed(1) + ' km'; }, function (v) { S.sig = v; });
    var sS = sl('s', '이형접합 불이익 s', -3, -0.301, 0.001, Math.log(0.05) / Math.LN10,
      function (v) { return fmtS(Math.pow(10, v)); }, function (v) { S.s = Math.pow(10, v); });
    var sT = sl('t', '접촉 뒤 지난 세대 수 t', 1, 4.301, 0.01, 3,
      function (v) { return fmtN(Math.pow(10, v)) + ' 세대'; }, function (v) { S.t = Math.pow(10, v); });
    var sN = sl('n', '유전자좌 수', 1, 20, 1, 8,
      function (v) { return v + ' 개'; }, function (v) { S.nloc = v; });

    var g = api.group();
    api.button('⑪ 그림의 조건', function () {
      sSig.set(1.0); S.sig = 1.0;
      sS.set(-1.097); S.s = 0.08;
      sT.set(3); S.t = 1000; sN.set(1); S.nloc = 1;
      draw(); readouts();
    }, { parent: g });
    api.button('선택을 거의 없애기', function () {
      sS.set(-3); S.s = 0.001; draw(); readouts();
    }, { parent: g });
    api.button('처음으로', function () {
      sSig.set(1.0); S.sig = 1.0;
      sS.set(Math.log(0.05) / Math.LN10); S.s = 0.05;
      sT.set(3); S.t = 1000; sN.set(8); S.nloc = 8;
      draw(); readouts();
    }, { parent: g });

    var rW = api.readout('폭 ');
    var rC = api.readout('견주기 ');
    var rL = api.readout('유전체 ');

    function fmtS(v) { return v < 0.01 ? v.toFixed(4) : v.toFixed(3); }
    function fmtN(v) { return v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v); }
    function fmtKm(v) {
      return v >= 100 ? v.toFixed(0) : (v >= 10 ? v.toFixed(1) : v.toFixed(2));
    }
    function wSel(s) { return S.sig * Math.sqrt(8 / s); }
    function wNeu() { return S.sig * Math.sqrt(2 * Math.PI * S.t); }
    function erf(x) {   // Abramowitz–Stegun 7.1.26
      var sgn = x < 0 ? -1 : 1, a = Math.abs(x), tt = 1 / (1 + 0.3275911 * a);
      var y = 1 - (((((1.061405429 * tt - 1.453152027) * tt) + 1.421413741) * tt - 0.284496736) * tt + 0.254829592) * tt * Math.exp(-a * a);
      return sgn * y;
    }
    function ncdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

    function readouts() {
      var ws = Math.min(wSel(S.s), wNeu()), wn = wNeu();
      rW.set('선택받는 자리 ' + fmtKm(ws) + ' km / 중립 표지 ' + fmtKm(wn) + ' km');
      rC.set('중립 폭 ÷ 선택 폭 = ' + (wn / ws).toFixed(1) + ' 배');
      var narrow = 0;
      for (var i = 0; i < S.nloc; i++) {
        if (Math.min(wSel(S.s * mult[i]), wn) < 0.5 * wn) narrow++;
      }
      rL.set('유전자좌 ' + S.nloc + ' 개 가운데 중립 폭의 절반보다 좁은 자리 ' + narrow + ' 개');
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var pad = 14;
      var bCline = Math.round(h * 0.42);
      var tBand = bCline + 34, bBand = tBand + Math.round(h * 0.13);
      var tLog = bBand + (w < 620 ? 58 : 44);
      clinePanel(T, pad, 34, w - pad, bCline);
      bandPanel(T, pad, tBand, w - pad, bBand);
      logPanel(T, pad, tLog, w - pad, h - 16);
    }

    function axisBox(T, x0, y0, x1, y1) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    }

    function clinePanel(T, x0, y0, x1, y1) {
      var wn = wNeu(), ws = Math.min(wSel(S.s), wn);
      var xmax = Math.max(wn, ws) * 0.95;
      var L = x0 + 46, R = x1 - 8, B = y1, Ttop = y0 + 6;
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Ttop, R - L, B - Ttop);
      axisBox(T, L, Ttop, R, B);
      var PX = function (v) { return L + (v + xmax) / (2 * xmax) * (R - L); };
      var PY = function (v) { return B - v * (B - Ttop); };
      ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(L, PY(0.5)); ctx.lineTo(R, PY(0.5)); ctx.stroke();
      ctx.setLineDash([]);
      // 중립 표지
      var sd = S.sig * Math.sqrt(S.t);
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8; ctx.beginPath();
      for (var i = 0; i <= 200; i++) {
        var xv = -xmax + 2 * xmax * i / 200;
        var yv = ncdf(xv / sd);
        if (i) ctx.lineTo(PX(xv), PY(yv)); else ctx.moveTo(PX(xv), PY(yv));
      }
      ctx.stroke();
      // 선택받는 자리
      var ell = ws / 4;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 3.2; ctx.beginPath();
      for (i = 0; i <= 400; i++) {
        xv = -xmax + 2 * xmax * i / 400;
        yv = 1 / (1 + Math.exp(-xv / ell));
        if (i) ctx.lineTo(PX(xv), PY(yv)); else ctx.moveTo(PX(xv), PY(yv));
      }
      ctx.stroke();
      // 폭 화살표
      function widthArrow(wv, yv, col, lab) {
        var y = PY(yv), a = PX(-wv / 2), b = PX(wv / 2);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.stroke();
        [[a, 1], [b, -1]].forEach(function (p) {
          ctx.beginPath(); ctx.moveTo(p[0], y); ctx.lineTo(p[0] + p[1] * 7, y - 4);
          ctx.lineTo(p[0] + p[1] * 7, y + 4); ctx.closePath(); ctx.fill();
        });
        var lx = Math.min(b + 6, R - 94), lw = ctx.measureText(lab).width;
        ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.9;
        ctx.fillRect(lx - 3, y - 8, lw + 6, 16); ctx.globalAlpha = 1;
        ctx.fillStyle = col; ctx.textAlign = 'left';
        ctx.fillText(lab, lx, y + 4);
      }
      widthArrow(ws, 0.13, T.figBlue, '폭 ' + fmtKm(ws) + ' km');
      widthArrow(wn, 0.27, T.figGreen, '폭 ' + fmtKm(wn) + ' km');
      // 축
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('1.0', L - 6, PY(1) + 4); ctx.fillText('0.5', L - 6, PY(0.5) + 4);
      ctx.fillText('0', L - 6, PY(0) + 4);
      ctx.textAlign = 'center';
      ctx.fillText('0', PX(0), B + 14);
      ctx.fillText('−' + fmtKm(xmax) + ' km', L + 34, B + 15);
      ctx.fillText('+' + fmtKm(xmax) + ' km', R - 34, B + 15);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('거리에 따른 대립유전자 빈도 — 굵은 곡선이 선택받는 자리', x0, y0 - 6);
      ctx.save(); ctx.translate(x0 + 10, (Ttop + B) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.fillText('빈도', 0, 0); ctx.restore();
    }

    function bandPanel(T, x0, y0, x1, y1) {
      var wn = wNeu();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('유전체 띠 — 자리마다의 클라인 폭', x0, y0 - 6);
      var L = x0 + 46, R = x1 - 8, B = y1, Ttop = y0 + 4;
      var cw = (R - L) / S.nloc;
      var wmin = wSel(0.5 * Math.max.apply(null, mult.slice(0, S.nloc)));
      for (var i = 0; i < S.nloc; i++) {
        var wi = Math.min(wSel(S.s * mult[i]), wn);
        var u = (Math.log(wi) - Math.log(Math.min(wmin, wn))) /
                (Math.log(wn) - Math.log(Math.min(wmin, wn)) + 1e-9);
        u = Math.max(0, Math.min(1, u));
        ctx.globalAlpha = 1 - 0.86 * u;
        ctx.fillStyle = T.figBlue;
        ctx.fillRect(L + i * cw + 1, Ttop, cw - 2, B - Ttop);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.strokeRect(L + i * cw + 1, Ttop, cw - 2, B - Ttop);
        if (cw > 26) {
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
          ctx.fillText(fmtKm(wi), L + i * cw + cw / 2, B - 5);
        }
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('폭(km)', L - 6, (Ttop + B) / 2 + 4);
      ctx.textAlign = 'left';
      if (x1 - x0 < 600) {
        ctx.fillText('색이 꽉 찬 칸 = 좁은 클라인(장벽)', L, B + 15);
        ctx.fillText('색이 묽은 칸 = 넓게 번진 자리', L, B + 30);
      } else {
        ctx.fillText('색이 꽉 찬 칸 = 좁은 클라인(장벽)    색이 묽은 칸 = 넓게 번진 자리', L, B + 15);
      }
    }

    function logPanel(T, x0, y0, x1, y1) {
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('선택 세기와 폭 — 가로축 s, 세로축 폭(km)', x0, y0 - 6);
      var L = x0 + 46, R = x1 - 8, B = y1 - 18, Ttop = y0 + 4;
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Ttop, R - L, B - Ttop);
      axisBox(T, L, Ttop, R, B);
      var s0 = -3, s1 = -0.301;
      var wn = wNeu();
      var wlo = Math.log10(Math.max(0.2, S.sig * Math.sqrt(8 / 0.5)));
      var whi = Math.log10(Math.max(wn, S.sig * Math.sqrt(8 / 0.001)));
      var PX = function (v) { return L + (Math.log10(v) - s0) / (s1 - s0) * (R - L); };
      var PY = function (v) { return B - (Math.log10(v) - wlo) / (whi - wlo) * (B - Ttop); };
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(L, PY(wn)); ctx.lineTo(R, PY(wn)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'right';
      ctx.fillText('중립 표지의 폭', R - 6, PY(wn) + 16);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var i = 0; i <= 120; i++) {
        var sv = Math.pow(10, s0 + (s1 - s0) * i / 120);
        var wv = Math.min(wSel(sv), wn);
        if (i) ctx.lineTo(PX(sv), PY(wv)); else ctx.moveTo(PX(sv), PY(wv));
      }
      ctx.stroke();
      var wcur = Math.min(wSel(S.s), wn);
      ctx.fillStyle = T.figAmber;
      ctx.beginPath(); ctx.arc(PX(S.s), PY(wcur), 5, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ['0.001', '0.01', '0.1', '0.5'].forEach(function (lab) {
        var v = parseFloat(lab);
        if (v >= 0.001 && v <= 0.5) ctx.fillText(lab, PX(v), B + 15);
      });
      ctx.textAlign = 'left';
      ctx.fillText('기울기 −1/2', L + 10, B - 10);
      ctx.textAlign = 'right';
      ctx.fillText(fmtKm(Math.pow(10, whi)), L - 6, Ttop + 10);
      ctx.fillText(fmtKm(Math.pow(10, wlo)), L - 6, B + 4);
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw(); readouts();
  },
});
