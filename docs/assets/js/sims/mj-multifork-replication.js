/* mbio-2 DNA 복제: 세균 다중 분기 복제 — 쿠퍼–헬름스테터 모형(C, D, τ), 갓 태어난 세포부터 분열까지의 염색체 모습, 위치별 복사 수, 런아웃 유세포 분석 */
(function () {
  // p: { tau, C, D, xb, pause }  (pause = 0 이면 멈춤 없음)
  function forkX(t, p) {                       // 개시 뒤 t 분이 지난 분기점의 위치(0 = ori, 1 = ter)
    if (t <= 0) return 0;
    var tb = p.C * p.xb;
    if (!(p.pause > 0) || t < tb) return Math.min(1, t / p.C);
    if (t < tb + p.pause) return p.xb;
    return Math.min(1, (t - p.pause) / p.C);
  }
  function Ceff(p) { return p.C + (p.pause > 0 ? p.pause : 0); }
  function tReach(x, p) { return x * p.C + (p.pause > 0 && x > p.xb ? p.pause : 0); }
  // 위치 x 의 log₂(N_x/N_ter) = (C_eff − t_x)/τ
  function profile(x, p) { return (Ceff(p) - tReach(x, p)) / p.tau; }
  // 나이 a 인 세포의 회차들: j = 1, 2, … 의 개시 시각 t_j = jτ − (C_eff + D) (이 세포가 태어난 때 = 0)
  function rounds(a, p) {
    var out = [], CD = Ceff(p) + p.D;
    for (var j = 1; j < 12; j++) {
      var tj = j * p.tau - CD;
      if (tj >= a) break;
      out.push(forkX(a - tj, p));
    }
    return out;
  }
  function initAge(p) { var CD = Ceff(p) + p.D, r = ((-CD) % p.tau + p.tau) % p.tau; return r; }
  function origins(a, p) { return Math.pow(2, rounds(a, p).length); }
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // 런아웃: 동조 개시면 정확한 비율, 비동조면 몬테카를로(원점마다 개시 시각이 σ = 0.15τ 로 흩어짐)
  function runout(p, async, seed) {
    var hist = {}, ai = initAge(p), lo = origins(0, p), n = 6000;     // lo = 개시 직전(태어날 때)의 원점 수
    if (!async) {
      var fHi = Math.pow(2, 1 - ai / p.tau) - 1;                      // 개시 나이보다 나이 든 세포의 비율
      if (fHi < 1 - 1e-12) hist[lo] = 1 - fHi;
      if (fHi > 1e-12) hist[lo * 2] = fHi;
      return hist;
    }
    var rnd = mulberry(seed || 7), sd = 0.15 * p.tau;
    function gauss() { var u = 0, v = 0; while (u === 0) u = rnd(); v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    var aiE = ai;
    for (var i = 0; i < n; i++) {
      var a = -p.tau * Math.log2(1 - rnd() / 2);                     // 지수 증식 집단의 나이 분포
      var fired = 0;
      for (var k = 0; k < lo; k++) if (a > aiE + gauss() * sd) fired++;
      var c = lo + fired;
      hist[c] = (hist[c] || 0) + 1 / n;
    }
    return hist;
  }
  if (typeof module !== 'undefined') module.exports = { forkX: forkX, rounds: rounds, initAge: initAge, origins: origins, profile: profile, runout: runout, Ceff: Ceff };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-multifork-replication', {
    title: '세균의 다중 분기 복제 — 세대 시간이 C + D 보다 짧을 때',
    caption: '세대 시간 τ, C(개시 → 종결), D(종결 → 분열)를 바꾸며 한 세포가 태어나서 나뉠 때까지 염색체(원점에서 종점까지 편 반쪽)와 분기점(빨간 점)이 어떻게 바뀌는지 본다. τ 가 C + D 보다 짧으면 앞 회차가 끝나기 전에 다음 회차가 원점에서 시작되어 한 염색체에 분기점이 여러 쌍 생긴다. 오른쪽 그래프는 지수 증식 집단의 위치별 복사 수 log₂(N_x/N_ter) 로, 기울기가 −C/τ 인 직선이고 원점/종점 비는 2^(C/τ) 이다. ‘분기점 멈춤’을 주면 x = 0.4 에서 분기점이 그만큼 서 있다 가므로 곡선에 계단이 생긴다(이때 C 는 멈춤을 더한 유효값으로 계산). ‘런아웃 히스토그램’은 리팜피신·세팔렉신을 넣은 순간의 원점 수(= 런아웃 뒤 염색체 수)의 분포이다. 가정: 정상 상태 지수 증식, 분기점 속도 일정, 모든 원점이 같은 순간에 한 번씩 개시(‘비동조’를 켜면 원점마다 개시 시각이 세대 시간의 15 % 표준 편차로 흩어지는 모식).',
    init: function (api) {
      var P = 'mj-multifork-replication';
      var st = { tau: 35, C: 40, D: 20, xb: 0.4, pause: 0, age: 0, hist: false, async: false, seed: 3 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.56; }, label: '자라는 세포, 원점에서 종점까지 편 염색체의 분기점, 위치별 복사 수 그래프 또는 런아웃 히스토그램' });
      var ctx = cv.ctx, hCache = null;
      var rAge = api.readout('세포 나이 ');
      var rRatio = api.readout('원점/종점 비 2^(C/τ) ');
      var rInit = api.readout('개시 시각(세포 나이) ');
      var rOri = api.readout('원점 수 · 분기점 쌍 ');
      var g1 = api.group();
      var bPlay = api.button('멈춤', function () { if (loop.playing) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { primary: true, parent: g1 });
      api.button('+5 분', function () { step(5); }, { parent: g1 });
      api.button('갓 태어난 세포로', function () { st.age = 0; draw(); }, { parent: g1 });
      var bHist = api.button('런아웃 히스토그램: 꺼짐', function () { st.hist = !st.hist; bHist.setAttribute('aria-pressed', st.hist); bHist.textContent = '런아웃 히스토그램: ' + (st.hist ? '켜짐' : '꺼짐'); draw(); }, { toggle: true, parent: g1 });
      var bAsync = api.button('개시 비동조: 꺼짐', function () { st.async = !st.async; st.seed++; bAsync.setAttribute('aria-pressed', st.async); bAsync.textContent = '개시 비동조: ' + (st.async ? '켜짐' : '꺼짐'); if (!st.hist) { st.hist = true; bHist.setAttribute('aria-pressed', true); bHist.textContent = '런아웃 히스토그램: 켜짐'; } draw(); }, { toggle: true, parent: g1 });
      api.slider({ id: P + '-tau', label: '세대 시간 τ', min: 15, max: 120, step: 1, value: st.tau, format: function (v) { return v + ' min'; }, onInput: function (v) { st.tau = v; st.age = Math.min(st.age, v - 0.01); draw(); } });
      api.slider({ id: P + '-c', label: 'C 기간', min: 30, max: 80, step: 1, value: st.C, format: function (v) { return v + ' min'; }, onInput: function (v) { st.C = v; draw(); } });
      api.slider({ id: P + '-d', label: 'D 기간', min: 10, max: 40, step: 1, value: st.D, format: function (v) { return v + ' min'; }, onInput: function (v) { st.D = v; draw(); } });
      api.slider({ id: P + '-p', label: 'x = 0.4 에서 분기점 멈춤', min: 0, max: 20, step: 1, value: 0, format: function (v) { return v ? v + ' min' : '없음'; }, onInput: function (v) { st.pause = v; draw(); } });

      function step(m) { st.age += m; while (st.age >= st.tau) st.age -= st.tau; draw(); }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        var rate = Math.max(st.tau / 7, 4);               // 분/초
        st.age += dt * rate;
        if (st.age >= st.tau) st.age -= st.tau;
        draw();
      });
      if (api.reduced) bPlay.textContent = '재생';
      function fmt(v, d) { return v.toFixed(d); }

      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 560) return { cell: { x: 10, y: 8, w: w - 20, h: h * 0.2 }, tree: { x: 34, y: h * 0.24 + 24, w: w - 70, h: h * 0.33 - 24 }, gr: { x: 52, y: h * 0.62, w: w - 72, h: h * 0.3 } };
        var lw = w * 0.52;
        return { cell: { x: 10, y: 8, w: lw - 20, h: h * 0.3 }, tree: { x: 40, y: h * 0.38, w: lw - 80, h: h * 0.52 }, gr: { x: lw + 56, y: 26, w: w - lw - 76, h: h - 90 } };
      }
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }

      function drawCell(T, r, a, nOri, nForkPairs) {
        var L = r.w * 0.42 * Math.pow(2, a / st.tau), H = Math.min(r.h * 0.55, 46);
        L = Math.min(L, r.w - 10);
        var x0 = r.x + (r.w - L) / 2, y0 = r.y + r.h * 0.35, rad = H / 2;
        ctx.fillStyle = T.figSoftGreen; ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0 + rad, y0); ctx.lineTo(x0 + L - rad, y0); ctx.arc(x0 + L - rad, y0 + rad, rad, -Math.PI / 2, Math.PI / 2);
        ctx.lineTo(x0 + rad, y0 + H); ctx.arc(x0 + rad, y0 + rad, rad, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        // 원점 점
        var n = Math.min(nOri, 32);
        for (var i = 0; i < n; i++) {
          var cx = x0 + rad + (L - 2 * rad) * (n === 1 ? 0.5 : i / (n - 1)), cy = y0 + H / 2 + (i % 2 ? 7 : -7) * (n > 8 ? 1 : 0);
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, 7); ctx.fill(); ctx.stroke();
        }
        txt(T, '세포(길이 ∝ 2^(나이/τ)), 보라 = 원점 ' + nOri + '개', r.x + r.w / 2, r.y + r.h * 0.12, 'center', T.figMuted, 12);
        // 세포 주기 막대
        var by = y0 + H + 16, bx = r.x + 10, bw = r.w - 20;
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillRect(bx, by, bw, 8); ctx.strokeRect(bx, by, bw, 8);
        var ai = initAge(pp());
        ctx.fillStyle = T.figViolet; ctx.fillRect(bx + bw * ai / st.tau - 1.5, by - 4, 3, 16);
        ctx.fillStyle = T.figInk; ctx.beginPath(); var px = bx + bw * a / st.tau; ctx.moveTo(px, by + 9); ctx.lineTo(px - 5, by + 17); ctx.lineTo(px + 5, by + 17); ctx.closePath(); ctx.fill();
        txt(T, '0', bx, by + 22, 'center', T.figMuted, 11); txt(T, 'τ', bx + bw, by + 22, 'center', T.figMuted, 11);
        txt(T, '개시', bx + bw * ai / st.tau, by - 10, 'center', T.figViolet, 11);
      }
      function drawTree(T, r, rs) {
        var x0 = r.x, x1 = r.x + r.w, y = r.y + r.h / 2, sp = Math.min(r.h / 4.2, 46), dl = 10;
        ctx.lineWidth = 2.2; ctx.strokeStyle = T.figInk;
        var leaves = [];
        function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
        var forks = [];
        function rec(k, yy, s, xend) {
          if (k >= rs.length || rs[k] <= 0) { seg(x0, yy, xend, yy); leaves.push(yy); return; }
          var xk = Math.min(Math.max(x0 + rs[k] * (x1 - x0), x0 + dl + 4), xend);
          if (xk < xend) seg(xk, yy, xend, yy);
          for (var sg = -1; sg <= 1; sg += 2) { seg(xk, yy, xk - dl, yy + sg * s); rec(k + 1, yy + sg * s, s / 2, xk - dl); }
          if (rs[k] < 1) forks.push([xk, yy]);
          else forks.push([xk, yy, 'done']);
        }
        rec(0, y, sp, x1);
        forks.forEach(function (f) { ctx.fillStyle = f[2] ? T.figMuted : T.figRed; ctx.beginPath(); ctx.arc(f[0], f[1], 4, 0, 7); ctx.fill(); });
        leaves.forEach(function (yy) { ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, yy, 4, 0, 7); ctx.fill(); ctx.stroke(); });
        // 종점 표시
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); seg(x1, r.y + 4, x1, r.y + r.h - 4); ctx.setLineDash([]);
        if (st.pause > 0) { var xb = x0 + st.xb * (x1 - x0); ctx.strokeStyle = T.figAmber; ctx.setLineDash([4, 3]); seg(xb, r.y + 4, xb, r.y + r.h - 4); ctx.setLineDash([]); txt(T, '멈춤 자리', xb, r.y + r.h + 4, 'center', T.figAmber, 11); }
        txt(T, 'ori', x0, r.y + r.h + 4, 'center', T.figViolet, 12, true);
        txt(T, 'ter', x1, r.y + r.h + 4, 'center', T.figInk, 12, true);
        txt(T, '원점 → 종점 반쪽을 편 모습(빨간 점 = 분기점)', (x0 + x1) / 2, r.y - 8, 'center', T.figMuted, 12);
      }
      function axes(T, g, xl, yl) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x, g.y + g.h); ctx.lineTo(g.x + g.w, g.y + g.h); ctx.stroke();
        txt(T, xl, g.x + g.w / 2, g.y + g.h + 34, 'center', T.figInk, 12);
        ctx.save(); ctx.translate(g.x - 40, g.y + g.h / 2); ctx.rotate(-Math.PI / 2); txt(T, yl, 0, 0, 'center', T.figInk, 12); ctx.restore();
      }
      function drawProfile(T, g, p) {
        var ymax = Math.max(1, Math.ceil(Ceff(p) / p.tau * 2) / 2);
        axes(T, g, '위치 x (0 = ori, 1 = ter)', 'log₂(N_x / N_ter)');
        var X = function (x) { return g.x + x * g.w; }, Y = function (v) { return g.y + g.h - v / ymax * g.h; };
        var stp = ymax > 3 ? 1 : 0.5;
        for (var v = 0; v <= ymax + 1e-9; v += stp) { ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(g.x, Y(v)); ctx.lineTo(g.x + g.w, Y(v)); ctx.stroke(); ctx.globalAlpha = 1; txt(T, v.toFixed(1), g.x - 6, Y(v), 'right', T.figMuted, 11); }
        [0, 0.5, 1].forEach(function (x) { txt(T, String(x), X(x), g.y + g.h + 14, 'center', T.figMuted, 11); });
        // 멈춤 없는 직선(비교)
        if (p.pause > 0) {
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(X(0), Y(p.C / p.tau)); ctx.lineTo(X(1), Y(0)); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var x = i / 200, yv = profile(x, p); if (i === 0) ctx.moveTo(X(x), Y(yv)); else ctx.lineTo(X(x), Y(yv)); }
        ctx.stroke();
        txt(T, '기울기 −C/τ = ' + fmt(-p.C / p.tau, 2), X(0.42), Y(ymax * 0.93), 'left', T.figBlue, 12, true);
        txt(T, '집단의 위치별 복사 수', g.x + g.w / 2, g.y - 14, 'center', T.figMuted, 12);
      }
      function drawHist(T, g, p) {
        var key = [p.tau, p.C, p.D, p.pause, st.async, st.seed].join(',');   // 나이만 바뀌는 재생 중에는 다시 계산하지 않는다
        if (!hCache || hCache.key !== key) hCache = { key: key, h: runout(p, st.async, st.seed) };
        var h = hCache.h, keys = Object.keys(h).map(Number);
        var kmax = Math.max(4, Math.max.apply(null, keys) + 1);
        axes(T, g, '세포당 염색체 수(런아웃 뒤)', '세포 비율');
        var X = function (k) { return g.x + (k - 0.5) / kmax * g.w; }, Y = function (v) { return g.y + g.h - v * g.h; };
        [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { txt(T, Math.round(v * 100) + ' %', g.x - 6, Y(v), 'right', T.figMuted, 11); });
        var bw = g.w / kmax * 0.7;
        for (var k = 1; k < kmax; k++) {
          var v = h[k] || 0;
          var isPow = (k & (k - 1)) === 0;
          if (kmax <= 18 || isPow) txt(T, String(k), X(k), g.y + g.h + 14, 'center', isPow ? T.figInk : T.figMuted, 11);
          if (v <= 0) continue;
          ctx.fillStyle = isPow ? T.figBlue : T.figAmber; ctx.fillRect(X(k) - bw / 2, Y(v), bw, Y(0) - Y(v));
          if (v > 0.03) txt(T, Math.round(v * 100) + '%', X(k), Y(v) - 8, 'center', T.figInk, 11);
        }
        txt(T, st.async ? '비동조 개시(모식): 2ⁿ 이 아닌 값(주황)이 생김' : '동조 개시: 2ⁿ 개(파랑)만', g.x + g.w / 2, g.y - 14, 'center', T.figMuted, 12);
      }
      function pp() { return { tau: st.tau, C: st.C, D: st.D, xb: st.xb, pause: st.pause }; }
      function draw() {
        var T = api.tokens(), L = layout(), p = pp();
        ctx.clearRect(0, 0, cv.w, cv.h);
        var rs = rounds(st.age, p);
        var nOri = Math.pow(2, rs.length), pairs = 0;
        rs.forEach(function (x, j) { if (x > 0 && x < 1) pairs += Math.pow(2, j); });
        drawCell(T, L.cell, st.age, nOri, pairs);
        drawTree(T, L.tree, rs);
        if (st.hist) drawHist(T, L.gr, p); else drawProfile(T, L.gr, p);
        var ai = initAge(p), ce = Ceff(p);
        rAge.set(fmt(st.age, 0) + ' / ' + st.tau + ' min');
        rRatio.set(fmt(Math.pow(2, ce / st.tau), 2) + (st.pause > 0 ? ' (C 유효 ' + ce + ' min)' : ''));
        rInit.set(fmt(ai, 0) + ' min · 분열보다 ' + fmt((ce + st.D) / st.tau, 2) + ' 세대 앞');
        rOri.set(nOri + ' · ' + pairs);
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      draw();
      if (!api.reduced) loop.play();
    }
  });
})();
