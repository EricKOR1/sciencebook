/* 동물생리학 10 ⑪: 열 수지 실험대 — 몸무게·털·바람·주변 온도·체온 설정점으로 숄랜더 곡선과 열중립대, 체온이 떨어지는 시간 그래프를 만든다 */
Sims.register('mj-heat-balance-bench', {
  title: '열 수지 실험대 — 숄랜더 곡선 만들기',
  caption: '몸무게, 털의 두께와 젖음, 바람, 주변 온도, 체온 설정점을 바꿔 보자. 열 컨덕턴스는 털과 털 바깥 경계층의 직렬 저항 C = 1/(L/(kA) + 1/(hA)), 넓이 A = 0.10 × (M/5 kg)의 2/3 제곱 m², 경계층 계수 h = 10(1 + √v) W/(m²·K)(바람 v m/s 의 모식), BMR = 3.4M⁰·⁷⁵ W, 하한 임계 온도 = 체온 − BMR/C 이다(본문 ⑪). 초록 띠가 열중립대(하한~상한 임계 온도)이다. 왼쪽 그래프는 필요한 열 생산을 BMR 의 배수로 그린 숄랜더 곡선이고, 점은 지금 주변 온도이다. 필요한 열 생산이 최대 유산소 대사율(BMR 의 10 배)을 넘으면 오른쪽 그래프처럼 체온이 시간 상수 τ = Mc/C(c = 3.5 kJ/(kg·K))로 떨어진다. 상한 임계 온도는 피부 혈류·자세로 C 가 최소값의 4 배까지 커진다고 둔 모식이고, 그 위의 증발 냉각에는 버리는 열 1 W 당 대사 0.2 W 가 든다고 두었다. ‘휴면 모드’는 체온 설정점을 낮추고 기초 대사를 Q₁₀ = 2.5 의 온도 효과만큼만 줄인다(실제 휴면은 이보다 더 억제한다, ⑮). 증발 열 손실은 열중립대 아래에서 무시했다.',
  init: function (api) {
    var DEF = { lm: Math.log10(5), fur: 2, wet: false, wind: 0, Ta: 0, Tb: 38, torpor: false };
    var st = {}; for (var q in DEF) st[q] = DEF[q];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.5; }, label: '숄랜더 곡선과 체온의 시간 그래프' });
    var ctx = cv.ctx;
    var rC = api.readout('열 컨덕턴스 C ');
    var rB = api.readout('기초 대사 ');
    var rL = api.readout('열중립대 ');
    var rH = api.readout('지금 필요한 열 생산 ');
    var rTau = api.readout('시간 상수 τ ');

    var g1 = api.group();
    var sM = api.slider({ parent: g1, id: 'mj-heat-balance-bench-m', label: '몸무게', min: Math.log10(0.005), max: Math.log10(500), step: 0.01, value: st.lm,
      format: function (v) { return fmtM(Math.pow(10, v)); }, onInput: function (v) { st.lm = v; update(); } });
    var sF = api.slider({ parent: g1, id: 'mj-heat-balance-bench-fur', label: '털 두께 (cm)', min: 0, max: 6, step: 0.1, value: st.fur,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.fur = v; update(); } });
    var sW = api.slider({ parent: g1, id: 'mj-heat-balance-bench-wind', label: '바람 (m/s)', min: 0, max: 10, step: 0.5, value: st.wind,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.wind = v; update(); } });
    var g2 = api.group();
    var sA = api.slider({ parent: g2, id: 'mj-heat-balance-bench-ta', label: '주변 온도 (°C)', min: -50, max: 45, step: 1, value: st.Ta,
      format: function (v) { return fs(v, 0); }, onInput: function (v) { st.Ta = v; update(); } });
    var sTb = api.slider({ parent: g2, id: 'mj-heat-balance-bench-tb', label: '체온 설정점 (°C)', min: 20, max: 41, step: 0.5, value: st.Tb,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Tb = v; update(); } });
    var g3 = api.group();
    var wetBtn = api.button('털이 젖음(k = 0.3)', function () { st.wet = !st.wet; sync(); update(); }, { parent: g3, toggle: true, pressed: st.wet });
    var torBtn = api.button('휴면 모드', function () {
      st.torpor = !st.torpor; sync();
      if (st.torpor && st.Tb > 30) sTb.set(20); else if (!st.torpor && st.Tb < 30) sTb.set(38); else update();
    }, { parent: g3, toggle: true, pressed: st.torpor });
    api.button('처음 값(예제 11 동물)', function () {
      st.wet = false; st.torpor = false; sync();
      sM.set(DEF.lm); sF.set(DEF.fur); sW.set(DEF.wind); sA.set(DEF.Ta); sTb.set(DEF.Tb);
      st.lm = DEF.lm; update();
    }, { parent: g3, primary: true });

    function fs(v, n) { var s = v.toFixed(n); return v < 0 ? s.replace('-', '−') : s; }
    function fmtM(m) { return m < 1 ? (m * 1000).toFixed(m < 0.05 ? 0 : 0) + ' g' : m < 10 ? m.toFixed(2) + ' kg' : m.toFixed(0) + ' kg'; }
    function sync() {
      wetBtn.setAttribute('aria-pressed', st.wet ? 'true' : 'false');
      torBtn.setAttribute('aria-pressed', st.torpor ? 'true' : 'false');
    }
    var CEXP = 4, AL = 0.2, CSP = 3500;
    var m = null;
    function model() {
      var M = Math.pow(10, st.lm), A = 0.10 * Math.pow(M / 5, 2 / 3);
      var k = st.wet ? 0.3 : 0.04, h = 10 * (1 + Math.sqrt(st.wind));
      var Rf = (st.fur / 100) / (k * A), Rb = 1 / (h * A), C = 1 / (Rf + Rb);
      var BMR = 3.4 * Math.pow(M, 0.75);
      var base = st.torpor ? BMR * Math.pow(2.5, (st.Tb - 38) / 10) : BMR;
      var Hmax = 10 * BMR, Tb = st.Tb;
      var Tlc = Tb - base / C, Tuc = Tb - base / (CEXP * C);
      function H(Ta) {
        if (Ta <= Tlc) return C * (Tb - Ta);
        if (Ta <= Tuc) return base;
        return (base - AL * CEXP * C * (Tb - Ta)) / (1 - AL);
      }
      return { M: M, A: A, C: C, Rf: Rf, Rb: Rb, BMR: BMR, base: base, Hmax: Hmax, Tb: Tb, Tlc: Tlc, Tuc: Tuc, H: H, tau: M * CSP / C };
    }
    function fmtW(w) { return w >= 100 ? w.toFixed(0) : w >= 10 ? w.toFixed(1) : w >= 1 ? w.toFixed(2) : w.toFixed(3); }
    function fmtT(s) { var hr = s / 3600; return hr >= 1 ? hr.toFixed(hr >= 10 ? 0 : 1) + ' h' : (s / 60).toFixed(0) + ' 분'; }
    function update() {
      m = model();
      rC.set(fmtW(m.C) + ' W/°C (털 저항 몫 ' + Math.round(100 * m.Rf / (m.Rf + m.Rb)) + ' %)');
      rB.set(st.torpor ? fmtW(m.base) + ' W (휴면, 정상 BMR ' + fmtW(m.BMR) + ' W)' : 'BMR ' + fmtW(m.BMR) + ' W');
      rL.set(fs(m.Tlc, 1) + ' ~ ' + fs(m.Tuc, 1) + ' °C');
      var Hn = m.H(st.Ta);
      rH.set(fmtW(Hn) + ' W = BMR × ' + (Hn / m.BMR).toFixed(2) + (Hn > m.Hmax ? ' → 최대(10 배) 초과' : ''));
      rTau.set(fmtT(m.tau));
      draw();
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h;
      if (w < 560) { curve(T, { x: 0, y: 0, w: w, h: h * 0.58 }); timeG(T, { x: 0, y: h * 0.6, w: w, h: h * 0.4 }); }
      else { curve(T, { x: 0, y: 0, w: w * 0.58, h: h }); timeG(T, { x: w * 0.6, y: 0, w: w * 0.4, h: h }); }
    }
    function frame(T, r, x0, x1, y0, y1, xs, ys, xlab, ylab, yfmt, top) {
      var L = r.x + 46, R = r.x + r.w - 12, Tp = r.y + (top || 34), B = r.y + r.h - 36;
      var sx = function (v) { return L + (v - x0) / (x1 - x0) * (R - L); };
      var sy = function (v) { return B - (Math.max(y0, Math.min(y1, v)) - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      xs.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(fs(v, 0), sx(v), B + 14); });
      ctx.textAlign = 'right';
      ys.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(yfmt(v), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, L, r.y + 16);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 30);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function curve(T, r) {
      var a = frame(T, r, -50, 45, 0, 12, [-40, -20, 0, 20, 40], [0, 2, 4, 6, 8, 10, 12], '주변 온도 Tₐ (°C)', '필요한 열 생산 (BMR 의 배수) — 숄랜더 곡선', function (v) { return String(v); });
      // 열중립대
      var xa = a.sx(Math.max(-50, m.Tlc)), xb = a.sx(Math.min(45, m.Tuc));
      if (xb > xa) { ctx.fillStyle = T.figSoftGreen; ctx.fillRect(xa, a.Tp, xb - xa, a.B - a.Tp); }
      // 최대 유산소
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a.L, a.sy(10)); ctx.lineTo(a.R, a.sy(10)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('최대 유산소 대사율(BMR × 10)', a.R - 4, a.sy(10) - 5);
      // 연장선
      if (m.Tlc > -50) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(a.sx(m.Tlc), a.sy(m.base / m.BMR)); ctx.lineTo(a.sx(Math.min(45, m.Tb)), a.sy(m.C * (m.Tb - Math.min(45, m.Tb)) / m.BMR)); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp - 1, a.R - a.L, a.B - a.Tp + 2); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.8; ctx.beginPath();
      for (var i = 0; i <= 380; i++) { var t = -50 + 95 * i / 380, v = m.H(t) / m.BMR; if (i) ctx.lineTo(a.sx(t), a.sy(v)); else ctx.moveTo(a.sx(t), a.sy(v)); }
      ctx.stroke(); ctx.restore();
      // 이름표
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      lab(a, m.Tlc, '하한 ' + fs(m.Tlc, 0) + ' °C', T.figGreen, a.sy(7.6));
      lab(a, m.Tuc, '상한 ' + fs(m.Tuc, 0) + ' °C', T.figGreen, a.sy(6.4));
      // 지금 점
      var Hn = m.H(st.Ta) / m.BMR, over = Hn > 10;
      ctx.fillStyle = over ? T.figRed : T.figAmber; ctx.strokeStyle = T.paper; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.sx(st.Ta), a.sy(Hn), 6.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      if (Hn > 12) { ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.font = '600 11px ' + T.fontBody; ctx.fillText('▲ ×' + Hn.toFixed(0), a.sx(st.Ta), a.Tp + 14); }
    }
    function lab(a, x, s, col, y) {
      if (x < -50 || x > 45) return;
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(a.sx(x), a.Tp); ctx.lineTo(a.sx(x), a.B); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = col; ctx.font = '600 11px ' + api.tokens().fontBody; ctx.textAlign = x > 25 ? 'right' : 'left';
      ctx.fillText(s, a.sx(x) + (x > 25 ? -4 : 4), y);
    }
    function timeG(T, r) {
      var Hn = m.H(st.Ta), over = Hn > m.Hmax;
      var win = Math.max(1, 3 * m.tau / 3600), nice = [1, 2, 3, 6, 12, 24, 48, 72, 120, 240, 480, 960];
      for (var i = 0; i < nice.length; i++) if (win <= nice[i]) { win = nice[i]; break; }
      var lo = Math.min(st.Ta, m.Tb) - 2, hi = m.Tb + 3;
      lo = Math.floor(lo / 10) * 10; hi = Math.ceil(hi / 5) * 5;
      var ys = []; var stp = (hi - lo) > 40 ? 20 : 10; for (var v = Math.ceil(lo / stp) * stp; v <= hi; v += stp) ys.push(v);
      var xs = [0, win / 2, win];
      var a = frame(T, r, 0, win, lo, hi, xs, ys, '시간 (h)', '체온 (°C) — 최대로 열을 낼 때', function (v) { return fs(v, 0); }, 56);
      // 주변 온도
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(a.L, a.sy(st.Ta)); ctx.lineTo(a.R, a.sy(st.Ta)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('주변 온도', a.R - 4, a.sy(st.Ta) + (st.Ta > lo + 4 ? -5 : -5));
      var Teq = over ? st.Ta + m.Hmax / m.C : m.Tb;
      ctx.strokeStyle = over ? T.figRed : T.figGreen; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var j = 0; j <= 200; j++) {
        var t = win * j / 200, Tbt = Teq + (m.Tb - Teq) * Math.exp(-t * 3600 / m.tau);
        if (j) ctx.lineTo(a.sx(t), a.sy(Tbt)); else ctx.moveTo(a.sx(t), a.sy(Tbt));
      }
      ctx.stroke();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = over ? T.figRed : T.figGreen;
      ctx.fillText(over ? '열이 모자라 체온이 떨어진다' : '체온 유지 (필요량 ≤ 최대)', a.L, r.y + 36);
      if (over) {
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk;
        ctx.fillText('τ = ' + fmtT(m.tau) + ', 수렴 ' + fs(Teq, 1) + ' °C', a.L, r.y + 51);
      }
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
