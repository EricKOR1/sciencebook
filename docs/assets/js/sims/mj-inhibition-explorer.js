/* 생화학 4 효소: 가역 저해 네 유형의 정량 탐색기 — v = Vmax[S]/(αK_M + α′[S]) 와 라인위버–버크 도시 */
Sims.register('mj-inhibition-explorer', {
  title: '가역 저해 네 유형 — α와 α′가 곡선과 이중 역수 직선을 어떻게 바꿀까?',
  caption: '저해 유형을 고르고 [I]와 K_I, K_I′(또는 α, α′)를 바꾸어 보자. Vmax = 100 μM/min, K_M = 0.50 mM은 고정이다(예제 5와 같다. ‘예제 5 조건’ 단추는 [I] = 0.20 mM, K_I = 0.10 mM, K_I′ = 0.40 mM의 혼합 저해를 불러온다). ' +
    '왼쪽은 v–[S] 곡선(회색 점선: 저해 없음), 오른쪽은 1/v–1/[S] 직선이다. 겉보기 값은 Vmaxᵃᵖᵖ = Vmax/α′, K_Mᵃᵖᵖ = αK_M/α′이고, ' +
    '두 직선의 교점(주황 점)은 경쟁적이면 세로축, 순수 비경쟁적이면 가로축, 혼합이면 제2사분면(α > α′) 또는 제3사분면(α < α′)에 생기며, 불경쟁적이면 두 직선이 평행하다.',
  init: function (api) {
    var VM = 100, KM = 0.5;
    var TYPES = ['경쟁적', '불경쟁적', '혼합', '순수 비경쟁적'];
    var st = { t: 0, mode: 0, I: 0.2, lk: -1, lk2: Math.log10(0.3), a: 3, a2: 2 };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.45 : 0.46; }, label: '저해가 있을 때와 없을 때의 v–[S] 곡선과 라인위버–버크 직선' });
    var ctx = cv.ctx;
    var rA = api.readout('α, α′  '), rV = api.readout('Vmaxᵃᵖᵖ, K_Mᵃᵖᵖ  '), rP = api.readout('[S] = K_M에서 저해  '), rX = api.readout('교점  ');
    var g1 = api.group();
    var tb = TYPES.map(function (n, k) { return api.button(n, function () { st.t = k; sync(); draw(); }, { toggle: true, pressed: k === 0, parent: g1 }); });
    var g2 = api.group();
    var mb = ['[I]와 K_I로', 'α·α′ 직접'].map(function (n, k) { return api.button(n, function () { st.mode = k; sync(); draw(); }, { toggle: true, pressed: k === 0, parent: g2 }); });
    function fK(v) { var k = Math.pow(10, v); return (k < 0.1 ? k.toFixed(3) : k < 1 ? k.toFixed(2) : k.toFixed(1)) + ' mM'; }
    var sI = api.slider({ id: 'mj-inhibition-explorer-i', label: '[I]', min: 0, max: 5, step: 0.01, value: st.I, format: function (v) { return v.toFixed(2) + ' mM'; }, onInput: function (v) { st.I = v; draw(); } });
    var sK = api.slider({ id: 'mj-inhibition-explorer-ki', label: 'K_I', min: -2, max: 1, step: 0.02, value: st.lk, format: fK, onInput: function (v) { st.lk = v; draw(); } });
    var sK2 = api.slider({ id: 'mj-inhibition-explorer-ki2', label: 'K_I′', min: -2, max: 1, step: 0.02, value: st.lk2, format: fK, onInput: function (v) { st.lk2 = v; draw(); } });
    var sA = api.slider({ id: 'mj-inhibition-explorer-a', label: 'α', min: 1, max: 10, step: 0.05, value: st.a, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; draw(); } });
    var sA2 = api.slider({ id: 'mj-inhibition-explorer-a2', label: 'α′', min: 1, max: 10, step: 0.05, value: st.a2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a2 = v; draw(); } });
    api.button('예제 5 조건', function () {   // 혼합 저해: [I] = 0.20 mM, K_I = 0.10 mM, K_I′ = 0.40 mM → α = 3.0, α′ = 1.5
      st.t = 2; st.mode = 0; sI.set(0.2); sK.set(-1); sK2.set(Math.log10(0.4));
      st.I = 0.2; st.lk = -1; st.lk2 = Math.log10(0.4); sK2.input.parentNode.querySelector('output').textContent = '0.40 mM';
      sync(); draw();
    }, { parent: g2 });
    function en(s, on) { s.input.disabled = !on; s.input.parentNode.style.opacity = on ? '' : '0.45'; }
    function sync() {
      tb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.t)); });
      mb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.mode)); });
      var k = st.mode === 0;
      en(sI, k); en(sK, k && st.t !== 1); en(sK2, k && (st.t === 1 || st.t === 2));
      en(sA, !k && st.t !== 1); en(sA2, !k && (st.t === 1 || st.t === 2));
    }
    sync();
    function alphas() {
      var a = 1, a2 = 1;
      if (st.mode === 0) {
        var K = Math.pow(10, st.lk), K2 = Math.pow(10, st.lk2);
        if (st.t === 0) a = 1 + st.I / K;
        else if (st.t === 1) a2 = 1 + st.I / K2;
        else if (st.t === 2) { a = 1 + st.I / K; a2 = 1 + st.I / K2; }
        else { a = a2 = 1 + st.I / K; }
      } else {
        if (st.t === 0) a = st.a;
        else if (st.t === 1) a2 = st.a2;
        else if (st.t === 2) { a = st.a; a2 = st.a2; }
        else { a = a2 = st.a; }
      }
      return [a, a2];
    }
    function f3(v) { var a = Math.abs(v); return a === 0 ? '0' : a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : v.toPrecision(2); }
    function niceStep(span) { var raw = span / 4, m = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / m; return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * m; }
    function ticks(a, b) { var s = niceStep(b - a), out = []; for (var x = Math.ceil(a / s - 1e-9) * s; x <= b + 1e-9; x += s) out.push([x, f3(+x.toPrecision(6))]); return out; }
    var T0;
    function frame(T, r, xr, yr, o) {
      var L = r.x + 54, R = r.x + r.w - 12, Tp = r.y + 26, B = r.y + r.h - 40;
      var sx = function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (R - L); };
      var sy = function (y) { return B - (y - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      o.xt.forEach(function (q) { ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.fillText(q[1], sx(q[0]), B + 14); grid(sx(q[0]), Tp, sx(q[0]), B); });
      o.yt.forEach(function (q) { ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText(q[1], L - 5, sy(q[0]) + 4); grid(L, sy(q[0]), R, sy(q[0])); });
      function grid(x1, y1, x2, y2) { ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
      // 0 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath();
      if (xr[0] < 0 && xr[1] > 0) { ctx.moveTo(sx(0), Tp); ctx.lineTo(sx(0), B); }
      if (yr[0] < 0 && yr[1] > 0) { ctx.moveTo(L, sy(0)); ctx.lineTo(R, sy(0)); }
      ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(o.xlab, (L + R) / 2, B + 32);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.ylab, 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(o.title, L, r.y + 15);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function plot(f, pts, col, w, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(f.L, f.Tp, f.R - f.L, f.B - f.Tp); ctx.clip();
      ctx.beginPath(); pts.forEach(function (q, k) { var X = f.sx(q[0]), Y = f.sy(q[1]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
    }
    function txt(s, x, y, col, al, bold, bg) {
      ctx.font = (bold ? '600 ' : '') + '11px ' + T0.fontBody; ctx.textAlign = al || 'left';
      if (bg) { var wd = ctx.measureText(s).width, x0 = al === 'right' ? x - wd : al === 'center' ? x - wd / 2 : x; ctx.fillStyle = T0.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(x0 - 2, y - 10, wd + 4, 14); ctx.globalAlpha = 1; }
      ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function dot(f, x, y, col) {
      var X = f.sx(x), Y = f.sy(y);
      if (X < f.L - 1 || X > f.R + 1 || Y < f.Tp - 1 || Y > f.B + 1) return false;
      ctx.beginPath(); ctx.arc(X, Y, 5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T0.figPaper; ctx.lineWidth = 1.5; ctx.stroke(); return true;
    }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 640;
      ctx.clearRect(0, 0, w, h);
      var al = alphas(), a = al[0], a2 = al[1], Vap = VM / a2, Kap = a * KM / a2;
      var col = T.figRed;
      var r1 = stk ? { x: 0, y: 0, w: w, h: h / 2 } : { x: 0, y: 0, w: w / 2, h: h };
      var r2 = stk ? { x: 0, y: h / 2, w: w, h: h / 2 } : { x: w / 2, y: 0, w: w / 2, h: h };
      // ① v–[S]
      var f = frame(T, r1, [0, 5], [0, 110], { title: 'v–[S] (회색 점선: 저해 없음)', xlab: '[S] (mM)', ylab: 'v (μM/min)', xt: ticks(0, 5), yt: [[0, '0'], [25, '25'], [50, '50'], [75, '75'], [100, '100']] });
      var P0 = [], P1 = [];
      for (var j = 0; j <= 200; j++) { var s = 5 * j / 200; P0.push([s, VM * s / (KM + s)]); P1.push([s, VM * s / (a * KM + a2 * s)]); }
      plot(f, P0, T.figMuted, 1.8, [6, 4]); plot(f, P1, col, 2.6);
      plot(f, [[0, Vap], [5, Vap]], col, 1.2, [3, 3]);
      if (Kap <= 5) { plot(f, [[Kap, 0], [Kap, Vap / 2], [0, Vap / 2]], col, 1.2, [3, 3]); txt('K_Mᵃᵖᵖ = ' + f3(Kap), f.sx(Kap) + 4, f.B - 6, col); }
      else txt('K_Mᵃᵖᵖ = ' + f3(Kap) + ' mM (오른쪽 밖)', f.R - 6, f.B - 6, col, 'right');
      txt('Vmaxᵃᵖᵖ = ' + f3(Vap), f.R - 6, f.sy(Vap) - 5, col, 'right', true);
      // ② 1/v–1/[S]
      var A1 = KM / VM, B1 = 1 / VM, A2 = a * KM / VM, B2 = a2 / VM;
      var par = Math.abs(a - 1) < 1e-9, same = par && Math.abs(a2 - 1) < 1e-9;
      var xs = null, ys = null;
      if (!par) { xs = (B2 - B1) / (A1 - A2); ys = B1 + A1 * xs; }
      var xmin = Math.min(-1 / KM, -1 / Kap, xs === null ? 0 : xs) * 1.25; xmin = Math.max(xmin, -12); xmin = Math.min(xmin, -2.5);
      var xmax = 5;
      var ymax = Math.max(A2 * xmax + B2, A1 * xmax + B1) * 1.08;
      var ymin = Math.min(0, ys === null ? 0 : ys * 1.3, A2 * xmin + B2, A1 * xmin + B1);
      ymin = Math.max(ymin, -0.6 * ymax);
      var g = frame(T, r2, [xmin, xmax], [ymin, ymax], { title: '라인위버–버크 (회색: 저해 없음)', xlab: '1/[S] (mM⁻¹)', ylab: '1/v (min/μM)', xt: ticks(xmin, xmax), yt: ticks(ymin, ymax) });
      plot(g, [[xmin, A1 * xmin + B1], [xmax, A1 * xmax + B1]], T.figMuted, 1.8, [6, 4]);
      plot(g, [[xmin, A2 * xmin + B2], [xmax, A2 * xmax + B2]], col, 2.6);
      var where;
      if (same) where = '저해 없음(두 직선이 같다)';
      else if (par) where = '없음 — 평행(기울기 같음)';
      else {
        var shown = dot(g, xs, ys, T.figAmber);
        if (Math.abs(xs) < 1e-9) where = '세로축 위 (0, ' + f3(ys) + ')';
        else if (Math.abs(ys) < 1e-9 * Math.max(1, ymax)) where = '가로축 위 (' + f3(xs) + ', 0)';
        else where = (ys > 0 ? '제2사분면' : '제3사분면') + ' (' + f3(xs) + ', ' + f3(ys) + ')';
        if (shown) txt('교점 (' + f3(xs) + ', ' + f3(ys) + ')', g.sx(xs) + (xs > (xmin + xmax) / 2 ? -8 : 8), g.sy(ys) + 16, T.figAmber, xs > (xmin + xmax) / 2 ? 'right' : 'left', true, true);
        else txt('교점은 그래프 밖', g.R - 6, g.B - 6, T.figAmber, 'right');
      }
      txt('세로 절편 α′/Vmax = ' + f3(B2), g.L + 6, g.Tp + 14, col, 'left', false, true);
      txt('가로 절편 −1/K_Mᵃᵖᵖ = ' + f3(-1 / Kap), g.L + 6, g.Tp + 28, col, 'left', false, true);
      rA.set(f3(a) + ', ' + f3(a2));
      rV.set(f3(Vap) + ' μM/min, ' + f3(Kap) + ' mM');
      rP.set((100 * (1 - 2 / (a + a2))).toFixed(1) + ' %');
      rX.set(where);
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
