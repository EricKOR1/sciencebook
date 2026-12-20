/* 동물생리학 10 ①: 소화관 반응기 설계실 — 관형·교반 탱크·탱크 N 개 직렬·교반 탱크 + 관형 2단을 1차 반응과 미생물 자가 촉매 반응으로 비교한다 */
Sims.register('mj-gut-reactor-lab', {
  title: '소화관 반응기 설계실 — 관형이냐, 교반 탱크냐',
  caption: '반응기 종류와 반응 종류를 고르고 속도 상수 k, 체류 시간 tᵣ 를 바꿔 보자. 반응기 그림(넓은 화면에서는 왼쪽, 좁은 화면에서는 위)의 색은 남은 기질 농도 C/C₀(진할수록 많이 남음)이고, 가운데 그래프는 네 설계의 전환율 X–tᵣ 곡선과 지금 설계의 점, 아래는 지금 설계의 얻는 속도 X/tᵣ(h⁻¹)이다. 1차 반응(dC/dt = −kC)에서는 같은 체류 시간이면 언제나 관형이 앞서지만, 미생물 자가 촉매 반응(dC/dt = −kCB, dB/dt = ykCB, C·B 는 C₀ 로 나눈 농도, 들어오는 먹이에 미생물 B₀ 가 섞여 들어옴)에서는 체류 시간이 짧을 때 교반 탱크와 ‘교반 탱크 + 관형’ 2단(체류 시간을 반씩 나눔)이 앞선다. 관형은 RK4(400단계)로 적분하고, 교반 탱크는 정상 상태 수지 kτ·C·B = C입구 − C 를 이차식으로 풀었다. 완전 혼합·플러그 흐름·일정한 부피와 유량을 가정한 비교용 모형이다.',
  init: function (api) {
    var KINDS = [['pfr', '관형'], ['cstr', '교반 탱크'], ['ntank', '탱크 N 개 직렬'], ['two', '교반 탱크 + 관형']];
    var DEF = { kind: 'pfr', N: 3, k: 0.5, tr: 4, rx: 'first', y: 0.3, lb0: -2 };
    var st = {}; for (var key in DEF) st[key] = DEF[key];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '반응기 안 기질 농도의 색 지도와 전환율·얻는 속도 그래프' });
    var ctx = cv.ctx;

    var rX = api.readout('지금 설계의 전환율 X ');
    var rR = api.readout('얻는 속도 X/tᵣ ');
    var rAll = api.readout('같은 tᵣ 의 비교 ');

    var g0 = api.group();
    var kindBtns = KINDS.map(function (s) {
      return api.button(s[1], function () { st.kind = s[0]; sync(); update(); }, { parent: g0, toggle: true, pressed: s[0] === st.kind });
    });
    var g1 = api.group();
    var sK = api.slider({ parent: g1, id: 'mj-gut-reactor-lab-k', label: '속도 상수 k (h⁻¹)', min: 0.05, max: 2, step: 0.05, value: st.k,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.k = v; update(); } });
    var sT = api.slider({ parent: g1, id: 'mj-gut-reactor-lab-tr', label: '체류 시간 tᵣ (h)', min: 0.5, max: 24, step: 0.1, value: st.tr,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.tr = v; update(); } });
    var sN = api.slider({ parent: g1, id: 'mj-gut-reactor-lab-n', label: '탱크 수 N', min: 1, max: 20, step: 1, value: st.N,
      format: function (v) { return String(v); }, onInput: function (v) { st.N = v; update(); } });
    var g2 = api.group();
    var rxBtns = [['first', '1차 반응'], ['auto', '미생물 자가 촉매']].map(function (s) {
      return api.button(s[1], function () { st.rx = s[0]; sync(); update(); }, { parent: g2, toggle: true, pressed: s[0] === st.rx });
    });
    var sY = api.slider({ parent: g2, id: 'mj-gut-reactor-lab-y', label: '수율 y', min: 0.1, max: 0.5, step: 0.01, value: st.y,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.y = v; update(); } });
    var sB = api.slider({ parent: g2, id: 'mj-gut-reactor-lab-b0', label: '유입 미생물 B₀/C₀', min: -3, max: -1, step: 0.05, value: st.lb0,
      format: function (v) { return fmtB(Math.pow(10, v)); }, onInput: function (v) { st.lb0 = v; update(); } });
    var g3 = api.group();
    api.button('처음 값(1차, k 0.5, tᵣ 4 h)', function () { setAll(DEF); }, { parent: g3, primary: true });
    api.button('자가 촉매(k 2, y 0.3, B₀/C₀ 0.01)', function () { setAll({ kind: st.kind, N: st.N, k: 2, tr: 4, rx: 'auto', y: 0.3, lb0: -2 }); }, { parent: g3 });

    function fmtB(b) { return b >= 0.0995 ? b.toFixed(2) : b >= 0.00995 ? b.toFixed(3) : b.toFixed(4); }
    function setAll(o) {
      st.kind = o.kind; st.rx = o.rx; sync();
      sK.set(o.k); sT.set(o.tr); sN.set(o.N); sY.set(o.y); sB.set(o.lb0);
      for (var q in o) st[q] = o[q];
      update();
    }
    function sync() {
      kindBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', KINDS[i][0] === st.kind ? 'true' : 'false'); });
      rxBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', (i === 0 ? 'first' : 'auto') === st.rx ? 'true' : 'false'); });
      sY.input.disabled = sB.input.disabled = st.rx !== 'auto';
      sN.input.disabled = st.kind !== 'ntank';
    }

    /* ── 모형 ── 상태 {C, B} (C₀ 로 나눈 값) */
    function b0() { return Math.pow(10, st.lb0); }
    function plug(C, B, tau, k, steps, prof) {
      var n = steps || 400, h = tau / n;
      if (prof) prof.push(C);
      for (var i = 0; i < n; i++) {
        if (st.rx === 'first') { C = C * Math.exp(-k * h); }
        else {
          var y = st.y;
          var f = function (c, b) { var r = k * c * b; return [-r, y * r]; };
          var k1 = f(C, B), k2 = f(C + h / 2 * k1[0], B + h / 2 * k1[1]), k3 = f(C + h / 2 * k2[0], B + h / 2 * k2[1]), k4 = f(C + h * k3[0], B + h * k3[1]);
          C += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
          B += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        }
        if (prof && (i + 1) % (n / 40) === 0) prof.push(C);
      }
      return { C: C, B: B };
    }
    function tank(C, B, tau, k) {
      if (st.rx === 'first') return { C: C / (1 + k * tau), B: B };
      var a = k * tau, y = st.y;
      // a (C_in − r)(B_in + y r) = r  →  a y r² − (a(y C_in − B_in) − 1) r − a C_in B_in = 0
      var A = a * y, Bq = a * (y * C - B) - 1, Cc = a * C * B;
      var r = (Bq + Math.sqrt(Bq * Bq + 4 * A * Cc)) / (2 * A);
      r = Math.max(0, Math.min(C, r));
      return { C: C - r, B: B + y * r };
    }
    function run(kind, tr, k, N, wantProf) {
      var s = { C: 1, B: b0() }, prof = [], tanks = [];
      if (kind === 'pfr') s = plug(1, b0(), tr, k, 400, wantProf ? prof : null);
      else if (kind === 'cstr') { s = tank(1, b0(), tr, k); tanks.push(s.C); }
      else if (kind === 'ntank') { for (var i = 0; i < N; i++) { s = tank(s.C, s.B, tr / N, k); tanks.push(s.C); } }
      else { s = tank(1, b0(), tr / 2, k); tanks.push(s.C); s = plug(s.C, s.B, tr / 2, k, 400, wantProf ? prof : null); }
      return { X: 1 - s.C, prof: prof, tanks: tanks };
    }
    var curves = null, cur = null;
    var TRS = []; for (var i = 0; i <= 96; i++) TRS.push(0.25 + i * 0.25);
    function update() {
      sync();
      cur = run(st.kind, st.tr, st.k, st.N, true);
      curves = KINDS.map(function (kd) {
        return TRS.map(function (t) { return run(kd[0], t, st.k, st.N, false).X; });
      });
      var all = KINDS.map(function (kd) { return run(kd[0], st.tr, st.k, st.N, false).X; });
      rX.set(cur.X.toFixed(3) + '  (ktᵣ = ' + (st.k * st.tr).toFixed(2) + ')');
      rR.set((cur.X / st.tr).toFixed(3) + ' h⁻¹');
      rAll.set('관형 ' + all[0].toFixed(3) + ' · 교반 ' + all[1].toFixed(3) + ' · 탱크 ' + st.N + '개 ' + all[2].toFixed(3) + ' · 2단 ' + all[3].toFixed(3));
      draw();
    }

    var COLS = function (T) { return [T.figBlue, T.figRed, T.figViolet, T.figGreen]; };
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h, narrow = w < 560;
      var A, B, Cg;
      if (narrow) { A = { x: 0, y: 0, w: w, h: h * 0.34 }; B = { x: 0, y: h * 0.36, w: w, h: h * 0.38 }; Cg = { x: 0, y: h * 0.76, w: w, h: h * 0.24 }; }
      else { A = { x: 0, y: 0, w: w * 0.44, h: h }; B = { x: w * 0.47, y: 0, w: w * 0.53, h: h * 0.62 }; Cg = { x: w * 0.47, y: h * 0.64, w: w * 0.53, h: h * 0.36 }; }
      drawReactor(T, A); drawX(T, B); drawRate(T, Cg);
    }
    function shade(T, c) {
      // 남은 기질이 많을수록 진하게(파랑의 투명도)
      return 'rgba(' + hexRgb(T.figBlue) + ',' + (0.08 + 0.82 * Math.max(0, Math.min(1, c))).toFixed(3) + ')';
    }
    function hexRgb(col) {
      var m = /^#([0-9a-f]{6})$/i.exec(col.trim());
      if (m) { var n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); }
      m = /rgba?\(([^)]+)\)/.exec(col); if (m) return m[1].split(',').slice(0, 3).join(',');
      return '60,110,200';
    }
    function drawReactor(T, r) {
      var L = r.x + 16, R = r.x + r.w - 16, hh = Math.min(70, r.h * 0.28), cy = Math.max(r.y + r.h * 0.42, r.y + 66 + hh / 2);
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
      var name = KINDS.filter(function (k) { return k[0] === st.kind; })[0][1];
      ctx.fillText(name + (st.kind === 'ntank' ? ' (N = ' + st.N + ')' : '') + ' — ' + (st.rx === 'first' ? '1차 반응' : '자가 촉매'), L, r.y + 20);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('색: 남은 기질 C/C₀ (진할수록 많다)', L, r.y + 38);
      var x0 = L + 22, x1 = R - 22, top = cy - hh / 2;
      function tankBox(xa, xb, c) {
        ctx.fillStyle = shade(T, c); ctx.fillRect(xa, top, xb - xa, hh);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(xa, top, xb - xa, hh);
        var xm = (xa + xb) / 2; ctx.beginPath(); ctx.moveTo(xm, top - 10); ctx.lineTo(xm, top + hh * 0.6);
        ctx.moveTo(xm - Math.min(12, (xb - xa) * 0.3), top + hh * 0.6); ctx.lineTo(xm + Math.min(12, (xb - xa) * 0.3), top + hh * 0.6); ctx.stroke();
      }
      function tube(xa, xb, prof) {
        var n = prof.length - 1;
        for (var i = 0; i < n; i++) { ctx.fillStyle = shade(T, (prof[i] + prof[i + 1]) / 2); ctx.fillRect(xa + (xb - xa) * i / n, top + hh * 0.2, (xb - xa) / n + 0.8, hh * 0.6); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(xa, top + hh * 0.2); ctx.lineTo(xb, top + hh * 0.2); ctx.moveTo(xa, top + hh * 0.8); ctx.lineTo(xb, top + hh * 0.8); ctx.stroke();
      }
      if (st.kind === 'pfr') tube(x0, x1, cur.prof);
      else if (st.kind === 'cstr') tankBox(x0 + (x1 - x0) * 0.25, x1 - (x1 - x0) * 0.25, cur.tanks[0]);
      else if (st.kind === 'ntank') {
        var N = st.N, gap = Math.min(10, (x1 - x0) / N * 0.25), bw = ((x1 - x0) - gap * (N - 1)) / N;
        for (var i = 0; i < N; i++) tankBox(x0 + i * (bw + gap), x0 + i * (bw + gap) + bw, cur.tanks[i]);
      } else {
        var xm = x0 + (x1 - x0) * 0.4;
        tankBox(x0, xm, cur.tanks[0]); tube(xm, x1, cur.prof);
      }
      // 입구·출구 화살표
      ctx.strokeStyle = T.figInk; ctx.fillStyle = T.figInk; ctx.lineWidth = 1.6;
      [[L, x0], [x1, R]].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(p[0], cy); ctx.lineTo(p[1] - 1, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p[1], cy); ctx.lineTo(p[1] - 7, cy - 4); ctx.lineTo(p[1] - 7, cy + 4); ctx.closePath(); ctx.fill();
      });
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('입구 C/C₀ = 1', L, cy + hh / 2 + 22);
      ctx.textAlign = 'right';
      ctx.fillText('출구 C/C₀ = ' + (1 - cur.X).toFixed(3), R, cy + hh / 2 + 22);
      // 색 막대
      var by = Math.min(r.y + r.h - 30, cy + hh / 2 + 50), bx0 = L + 40, bx1 = R - 40;
      for (var j = 0; j < 40; j++) { ctx.fillStyle = shade(T, j / 39); ctx.fillRect(bx0 + (bx1 - bx0) * j / 40, by, (bx1 - bx0) / 40 + 0.8, 10); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx0, by, bx1 - bx0, 10);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('0', bx0, by + 24); ctx.fillText('0.5', (bx0 + bx1) / 2, by + 24); ctx.fillText('1 (C/C₀)', bx1, by + 24);
    }
    function axes(T, r, xmax, ymax, yfmt, ylab, xlab, ystep) {
      var L = r.x + 46, R = r.x + r.w - 10, Tp = r.y + 34, B = r.y + r.h - 34;
      var sx = function (t) { return L + t / xmax * (R - L); }, sy = function (v) { return B - Math.min(v, ymax) / ymax * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'right';
      for (var v = 0; v <= ymax + 1e-9; v += ystep) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(yfmt(v), L - 5, sy(v) + 4); }
      ctx.textAlign = 'center';
      for (var t = 0; t <= xmax; t += 4) { ctx.beginPath(); ctx.moveTo(sx(t), Tp); ctx.lineTo(sx(t), B); ctx.stroke(); ctx.fillText(t, sx(t), B + 14); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(ylab, L, r.y + 16);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 28);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function drawX(T, r) {
      var a = axes(T, r, 24, 1, function (v) { return v.toFixed(1); }, '전환율 X — 네 설계 (같은 k)', '체류 시간 tᵣ (h)', 0.2);
      var C = COLS(T);
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      KINDS.forEach(function (kd, j) {
        var on = kd[0] === st.kind;
        ctx.strokeStyle = C[j]; ctx.lineWidth = on ? 3 : 1.5; ctx.setLineDash(on ? [] : [5, 4]); ctx.globalAlpha = on ? 1 : 0.85;
        ctx.beginPath(); ctx.moveTo(a.sx(0), a.sy(0));
        TRS.forEach(function (t, i) { ctx.lineTo(a.sx(t), a.sy(curves[j][i])); });
        ctx.stroke();
      });
      ctx.restore(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      // 지금 점
      var jj = KINDS.map(function (k) { return k[0]; }).indexOf(st.kind);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(a.sx(st.tr), a.B); ctx.lineTo(a.sx(st.tr), a.sy(cur.X)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C[jj]; ctx.strokeStyle = T.paper; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.sx(st.tr), a.sy(cur.X), 6, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      // 범례
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var names = ['관형', '교반 탱크', '탱크 ' + st.N + '개', '교반+관형'];
      var lx = a.R - 96, ly = a.B - 62;
      ctx.fillStyle = T.paper; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 6, ly - 12, 100, 68); ctx.globalAlpha = 1;
      names.forEach(function (n, j) {
        ctx.strokeStyle = C[j]; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(lx, ly + j * 16 - 4); ctx.lineTo(lx + 16, ly + j * 16 - 4); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.fillText(n, lx + 22, ly + j * 16);
      });
    }
    function drawRate(T, r) {
      var jj = KINDS.map(function (k) { return k[0]; }).indexOf(st.kind);
      var mx = 0; curves[jj].forEach(function (x, i) { mx = Math.max(mx, x / TRS[i]); });
      var ymax = mx > 0.5 ? Math.ceil(mx * 5) / 5 : mx > 0.1 ? Math.ceil(mx * 20) / 20 : Math.ceil(mx * 100) / 100 || 0.01;
      var step = ymax / 2;
      var a = axes(T, r, 24, ymax, function (v) { return v.toFixed(ymax >= 1 ? 1 : 2); }, '얻는 속도 X/tᵣ (h⁻¹) — 지금 설계', '체류 시간 tᵣ (h)', step);
      var col = COLS(T)[jj];
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath();
      TRS.forEach(function (t, i) { var v = curves[jj][i] / t; if (i) ctx.lineTo(a.sx(t), a.sy(v)); else ctx.moveTo(a.sx(t), a.sy(v)); });
      ctx.stroke(); ctx.restore();
      ctx.fillStyle = col; ctx.strokeStyle = T.paper; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.sx(st.tr), a.sy(cur.X / st.tr), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
