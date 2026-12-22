/* 미생물학 7 ⑪: 활성 슬러지 반응조 수지 실험대 — 고형물 반송으로 SRT 와 HRT 를 떼어 놓은 반응조의 정상 상태(S, X, Px, 산소)와 질산화 세척 문턱, 부하 두 배의 시간 응답 */
Sims.register('mj-activated-sludge-srt', {
  title: '활성 슬러지 반응조 수지 실험대 — SRT 와 HRT 를 따로 돌려 보기',
  caption: 'HRT(물의 체류 시간 θ = V/Q), SRT(세포의 체류 시간 θX = V/Qw), 유입 BOD S₀, 수온을 바꿔 보자. 왼쪽 위 막대는 정상 상태의 유출 용존 BOD S, 유출 암모늄 N, 반응조 세포 X, 잉여 슬러지 Px, 필요한 산소이고, 오른쪽 위는 SRT 에 따른 유출 BOD·암모늄 곡선(로그 눈금)과 질산화 세균의 세척 문턱(세로 점선)이다. S 는 SRT 와 수온만으로 정해지고 HRT·S₀ 를 바꾸면 X 와 Px 만 변한다는 것, 수온을 내리면 문턱이 오른쪽으로 옮겨 간다는 것을 확인해 보자. ‘기록’은 지금 SRT 의 Px·산소를 왼쪽 아래 그래프에 점으로 남기고, ‘유입 부하 두 배’는 정상 상태에서 S₀ 를 갑자기 두 배로 올린 뒤의 S(t)·X(t) 를 RK4 로 적분해 보여 준다. 모형: 잘 섞인 폭기조, 침전조가 세포를 모두 붙잡음(유출수 세포 0), 잉여 슬러지는 폭기조에서 직접 뺌, 유량 Q 10 000 m³/d 고정. 종속 영양균 Y 0.6, k 5 d⁻¹, Ks 60 mg/L, b 0.06 d⁻¹(20 °C), 질산화 세균 μmax 0.8 d⁻¹, b 0.1 d⁻¹, Ks 1 mg N/L, 유입 암모늄 40 mg N/L. 수온 보정은 k·μmax 에만 θ 의 (T − 20) 거듭제곱 꼴로(종속 영양 θ = 1.04, 질산화 θ = 1.072 — 10 °C 에서 μmax 가 절반) 주고 b 는 고정했다. 세척 문턱은 유출 암모늄이 유입 농도에 닿는 SRT 로, 유입 농도가 유한하므로 최소 SRT 1/(μmax − b) 보다 조금 길다. 산소 = 제거 BOD₅ ÷ 0.683 − 1.42 Px + 4.57 × 질산화된 N, 세포 합성에 쓰이는 질소는 무시했다.',
  init: function (api) {
    var Q = 10000, YH = 0.6, K20 = 5, KS = 60, BH = 0.06, MUN20 = 0.8, BN = 0.1, KSN = 1, N0 = 40, THH = 1.04, THN = Math.pow(2, 0.1);
    var DEF = { hrt: 8, srt: 4, s0: 250, T: 15 };
    var st = { hrt: DEF.hrt, srt: DEF.srt, s0: DEF.s0, T: DEF.T };
    var recs = [], resp = null;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.6 : 0.86; }, label: '정상 상태 막대, SRT 에 따른 유출 BOD·암모늄 곡선, 기록 그래프, 부하 두 배의 시간 응답' });
    var ctx = cv.ctx;
    var rS = api.readout('유출 BOD S ');
    var rN = api.readout('유출 암모늄 ');
    var rX = api.readout('X ');
    var rP = api.readout('Px ');

    var g1 = api.group();
    var sH = api.slider({ parent: g1, id: 'mj-activated-sludge-srt-hrt', label: 'HRT θ (h)', min: 2, max: 24, step: 0.5, value: st.hrt,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.hrt = v; resp = null; draw(); } });
    var sR = api.slider({ parent: g1, id: 'mj-activated-sludge-srt-srt', label: 'SRT θX (d)', min: 0.5, max: 30, step: 0.1, value: st.srt,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.srt = v; resp = null; draw(); } });
    var g2 = api.group();
    var sS = api.slider({ parent: g2, id: 'mj-activated-sludge-srt-s0', label: '유입 BOD S₀ (mg/L)', min: 50, max: 500, step: 5, value: st.s0,
      format: function (v) { return String(v); }, onInput: function (v) { st.s0 = v; resp = null; draw(); } });
    var sT = api.slider({ parent: g2, id: 'mj-activated-sludge-srt-t', label: '수온 (°C)', min: 5, max: 30, step: 0.5, value: st.T,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.T = v; resp = null; draw(); } });
    var g3 = api.group();
    api.button('기록', function () { var s = ss(st.srt); recs.push({ srt: st.srt, px: s.px, o2: s.o2 }); draw(); }, { parent: g3, primary: true });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g3 });
    api.button('유입 부하 두 배', function () { resp = run(); draw(); }, { parent: g3 });
    var g4 = api.group();
    api.button('처음 값', function () { setAll(DEF); }, { parent: g4 });
    api.button('예제 12 조건', function () { setAll({ hrt: 6, srt: 6, s0: 200, T: 20 }); }, { parent: g4 });
    function setAll(o) { sH.set(o.hrt); sR.set(o.srt); sS.set(o.s0); sT.set(o.T); resp = null; draw(); }

    /* ── 정상 상태 ── */
    function kT() { return K20 * Math.pow(THH, st.T - 20); }
    function muN() { return MUN20 * Math.pow(THN, st.T - 20); }
    function effS(srt) {
      var k = kT(), den = srt * (YH * k - BH) - 1;
      if (den <= 0) return st.s0;
      return Math.min(st.s0, KS * (1 + BH * srt) / den);
    }
    function effN(srt) {
      var m = muN(), den = srt * (m - BN) - 1;
      if (den <= 0) return N0;
      return Math.min(N0, KSN * (1 + BN * srt) / den);
    }
    function nWash() { var m = muN(); return (N0 + KSN) / (N0 * (m - BN) - KSN * BN); }
    function ss(srt) {
      var th = st.hrt / 24, S = effS(srt), N = effN(srt);
      var X = S >= st.s0 ? 0 : (srt / th) * YH * (st.s0 - S) / (1 + BH * srt);
      var px = YH / (1 + BH * srt) * Q * (st.s0 - S) / 1000;               // kg VSS/d
      var o2 = Q * (st.s0 - S) / 1000 / 0.683 - 1.42 * px + 4.57 * Q * (N0 - N) / 1000;   // kg O₂/d
      return { S: S, N: N, X: X, px: px, o2: o2 };
    }
    /* ── 부하 두 배 시간 응답(RK4, 날 단위) ── */
    function run() {
      var th = st.hrt / 24, srt = st.srt, k = kT(), s0 = ss(srt), S = s0.S, X = s0.X, Sin = 2 * st.s0;
      var tEnd = Math.max(4 * srt, 3), dt = Math.min(2e-4, th / 50), n = Math.ceil(tEnd / dt); dt = tEnd / n;
      var out = { t: [0], S: [S], X: [X], tEnd: tEnd, S0: s0.S, X0: s0.X };
      var every = Math.max(1, Math.floor(n / 300));
      function f(s, x) { var r = k * s / (KS + s); return [(Sin - s) / th - r * x, (YH * r - BH - 1 / srt) * x]; }
      for (var i = 1; i <= n; i++) {
        var a = f(S, X), b = f(S + dt / 2 * a[0], X + dt / 2 * a[1]), c = f(S + dt / 2 * b[0], X + dt / 2 * b[1]), d = f(S + dt * c[0], X + dt * c[1]);
        S += dt / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); X += dt / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
        if (S < 0) S = 0;
        if (i % every === 0 || i === n) { out.t.push(i * dt); out.S.push(S); out.X.push(X); }
      }
      return out;
    }

    /* ── 그리기 ── */
    function panels() {
      var W = cv.w, H = cv.h;
      if (W >= 560) { var hw = W / 2, hh = H / 2; return [[0, 0, hw, hh], [hw, 0, hw, hh], [0, hh, hw, hh], [hw, hh, hw, hh]]; }
      var q = H / 4; return [[0, 0, W, q], [0, q, W, q], [0, 2 * q, W, q], [0, 3 * q, W, q]];
    }
    function title(T, x, y, s) { ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(s, x, y); }
    function lx(v, a, b, x0, w) { return x0 + w * (Math.log10(v) - Math.log10(a)) / (Math.log10(b) - Math.log10(a)); }
    function nice(v) { if (!(v > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1.2 ? 1.2 : f <= 2 ? 2 : f <= 4 ? 4 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * e; }
    function fmt(v) { return v >= 100 ? Math.round(v).toLocaleString('ko-KR') : v >= 10 ? v.toFixed(1) : v.toFixed(2); }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = panels(), s = ss(st.srt);
      drawBars(T, P[0], s); drawCurves(T, P[1], s); drawRec(T, P[2]); drawResp(T, P[3]);
      rS.set(fmt(s.S) + ' mg/L'); rN.set(fmt(s.N) + ' mg N/L'); rX.set(fmt(s.X) + ' mg/L'); rP.set(fmt(s.px) + ' kg/d');
    }
    function drawBars(T, p, s) {
      var x0 = p[0] + 118, y0 = p[1] + 30, w = p[2] - 206, h = p[3] - 46;
      title(T, p[0] + 10, p[1] + 16, '정상 상태(유량 Q 10 000 m³/d)');
      var rows = [['유출 BOD S', s.S, st.s0, 'mg/L', T.figBlue], ['유출 암모늄 N', s.N, N0, 'mg N/L', T.figViolet],
        ['세포 X', s.X, 10000, 'mg/L', T.figTeal], ['잉여 슬러지 Px', s.px, 3000, 'kg/d', T.figAmber], ['산소', s.o2, 6000, 'kg O₂/d', T.figRed]];
      var rh = h / rows.length;
      rows.forEach(function (r, i) {
        var yc = y0 + rh * i + rh / 2, frac = Math.max(0, Math.min(1, r[1] / r[2]));
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(r[0], x0 - 8, yc + 4);
        ctx.strokeStyle = T.figLine; ctx.strokeRect(x0, yc - 8, w, 16);
        ctx.fillStyle = r[4]; ctx.fillRect(x0, yc - 8, w * frac, 16);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText(fmt(r[1]) + ' ' + r[3], x0 + w + 6, yc + 4);
        ctx.fillStyle = T.figMuted; ctx.fillText('눈금 끝 ' + (r[2] >= 1000 ? r[2].toLocaleString('ko-KR') : r[2]), x0, yc + 20 > y0 + rh * (i + 1) ? yc + 19 : yc + 20);
      });
      if (s.X === 0) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('종속 영양균 세척!', p[0] + p[2] - 8, p[1] + 16); }
    }
    function drawCurves(T, p, s) {
      var x0 = p[0] + 46, y0 = p[1] + 28, w = p[2] - 62, h = p[3] - 62, a = 0.5, b = 30, ya = 0.1, yb = 1000;
      title(T, x0, p[1] + 16, 'SRT 에 따른 유출 농도(로그 눈금)');
      var Y = function (v) { return y0 + h - h * (Math.log10(Math.max(v, ya)) - Math.log10(ya)) / (Math.log10(yb) - Math.log10(ya)); };
      ctx.font = '11px ' + T.fontBody; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.5, 1, 2, 5, 10, 20, 30].forEach(function (v) { var X = lx(v, a, b, x0, w); ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 + h); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(String(v), X, y0 + h + 13); });
      [0.1, 1, 10, 100, 1000].forEach(function (v) { var yy = Y(v); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w, yy); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(String(v), x0 - 4, yy + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('SRT θX (d)', x0 + w / 2, y0 + h + 27);
      ctx.save(); ctx.translate(p[0] + 12, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('mg/L', 0, 0); ctx.restore();
      [[effS, T.figBlue, '유출 BOD'], [effN, T.figViolet, '유출 암모늄']].forEach(function (c, ci) {
        ctx.strokeStyle = c[1]; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var v = Math.pow(10, Math.log10(a) + (Math.log10(b) - Math.log10(a)) * i / 200), X = lx(v, a, b, x0, w), yy = Y(c[0](v)); if (i) ctx.lineTo(X, yy); else ctx.moveTo(X, yy); }
        ctx.stroke();
        ctx.fillStyle = c[1]; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(c[2], x0 + w - 4, Y(c[0](b)) + (ci ? 15 : -6));
      });
      var xw = nWash();
      if (xw > a && xw < b) {
        var X = lx(xw, a, b, x0, w); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 + h); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('질산화 세척 문턱 ' + xw.toFixed(2) + ' d', X + 4, y0 + 12);
      }
      var Xc = lx(st.srt, a, b, x0, w); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(Xc, y0); ctx.lineTo(Xc, y0 + h); ctx.stroke();
      [[s.S, T.figBlue], [s.N, T.figViolet]].forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(Xc, Y(q[0]), 4.5, 0, 7); ctx.fill(); });
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('지금 SRT', Xc + 4, y0 + h - 6);
    }
    function drawRec(T, p) {
      var x0 = p[0] + 56, y0 = p[1] + 28, w = p[2] - 72, h = p[3] - 62, a = 0.5, b = 30;
      title(T, p[0] + 10, p[1] + 16, '기록: SRT 에 따른 Px(●)·산소(■), kg/d');
      var ym = 1000; recs.forEach(function (r) { ym = Math.max(ym, r.px * 1.1, r.o2 * 1.1); });
      var step = ym > 8000 ? 2000 : ym > 4000 ? 1000 : 500; ym = Math.ceil(ym / step) * step;
      var Y = function (v) { return y0 + h - h * Math.max(0, v) / ym; };
      ctx.font = '11px ' + T.fontBody; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.5, 1, 2, 5, 10, 20, 30].forEach(function (v) { var X = lx(v, a, b, x0, w); ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 + h); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(String(v), X, y0 + h + 13); });
      for (var v = 0; v <= ym; v += step) { var yy = Y(v); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w, yy); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(v.toLocaleString('ko-KR'), x0 - 4, yy + 4); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('SRT θX (d)', x0 + w / 2, y0 + h + 27);
      recs.forEach(function (r) {
        var X = lx(r.srt, a, b, x0, w);
        ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(X, Y(r.px), 4.5, 0, 7); ctx.fill();
        ctx.fillStyle = T.figRed; ctx.fillRect(X - 4, Y(r.o2) - 4, 8, 8);
      });
      if (!recs.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('‘기록’을 누르면 지금 SRT 의 점이 찍힌다', x0 + w / 2, y0 + h / 2); }
    }
    function drawResp(T, p) {
      var x0 = p[0] + 50, y0 = p[1] + 28, w = p[2] - 104, h = p[3] - 62;
      title(T, p[0] + 10, p[1] + 16, '유입 부하 두 배 뒤의 S(t)·X(t)');
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, w, h);
      if (!resp) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('‘유입 부하 두 배’를 눌러 보자', x0 + w / 2, y0 + h / 2); return; }
      var sm = nice(Math.max.apply(null, resp.S) * 1.1), xm = nice(Math.max.apply(null, resp.X) * 1.1);
      var tx = function (t) { return x0 + w * t / resp.tEnd; };
      ctx.font = '11px ' + T.fontBody;
      for (var i = 0; i <= 4; i++) {
        var t = resp.tEnd * i / 4, X = tx(t); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 + h); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(t < 10 ? t.toFixed(1) : t.toFixed(0), X, y0 + h + 13);
        var yy = y0 + h - h * i / 4;
        ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; ctx.fillText(fmt(sm * i / 4), x0 - 4, yy + 4);
        ctx.fillStyle = T.figTeal; ctx.textAlign = 'left'; ctx.fillText(fmt(xm * i / 4 / 1000), x0 + w + 4, yy + 4);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('시간 (d)', x0 + w / 2, y0 + h + 27);
      [[resp.S, sm, T.figBlue], [resp.X, xm, T.figTeal]].forEach(function (c) {
        ctx.strokeStyle = c[2]; ctx.lineWidth = 2.2; ctx.beginPath();
        resp.t.forEach(function (t, j) { var X = tx(t), yy = y0 + h - h * c[0][j] / c[1]; if (j) ctx.lineTo(X, yy); else ctx.moveTo(X, yy); });
        ctx.stroke();
      });
      ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('S (mg/L, 왼쪽)', x0 + 6, y0 + 14);
      ctx.fillStyle = T.figTeal; ctx.fillText('X (g/L, 오른쪽)', x0 + 6, y0 + 30);
    }
    draw();
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
  },
});
