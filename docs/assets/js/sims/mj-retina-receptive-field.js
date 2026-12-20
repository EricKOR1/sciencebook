/* 동물생리학 4 감각 생리: 망막 수용야 실험대 — DoG(두 가우스 함수의 차) 수용야를 가진 ON·OFF 중심 신경절 세포, 원판 반지름 훑기, 마흐 띠 */
Sims.register('mj-retina-receptive-field', {
  title: '망막 수용야 실험대 — 중심–주변 수용야와 마흐 띠',
  caption: '회색 화면 위에 빛 점·원판·고리·막대·경계를 놓고(화면을 끌면 자극이 움직인다) 크기와 대비를 바꾸면, 수용야 가중 합 R = Σ w·s 로 ON 중심 세포(20 + 100·R 회/s)와 OFF 중심 세포(20 − 100·R 회/s, 0 아래는 0)의 발화율과 스파이크 열이 바뀐다. 수용야는 w(ρ) = kc·G(σc) − ks·G(σs)(kc = 1, 각 가우스의 넓이는 1)이고, 화면의 실선 원은 가중치가 양인 중심, 점선 원은 반지름 2σs 이다. 「원판 반지름 훑기」는 가운데 원판을 키우며 반응 곡선을 그리고, 「마흐 띠」는 밝기 경사 위에 나란히 놓인 ON 중심 세포들의 발화율을 그린다. 자극의 대비 s 는 회색 배경에 대한 상대 밝기(−1~1)이고, 발화는 푸아송 과정으로 뽑은 모형이다. 선형 가중 합만 쓰고 시간 동역학(순응·반동 발화)은 넣지 않았다.',
  init: function (api) {
    var st = { type: 'spot', sx: 0, sy: 0, size: 0.05, c: 0.5, sc: 0.1, ss: 0.3, ks: 0.8, mode: 'field', sweep: null };
    var G0 = 100, R0 = 20, VIEW = 1.5;

    function erf(x) {   // Abramowitz–Stegun 7.1.26 (오차 1.5e-7)
      var s = x < 0 ? -1 : 1; x = Math.abs(x);
      var t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return s * y;
    }
    function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
    function w(r2) {
      return Math.exp(-r2 / (2 * st.sc * st.sc)) / (2 * Math.PI * st.sc * st.sc) - st.ks * Math.exp(-r2 / (2 * st.ss * st.ss)) / (2 * Math.PI * st.ss * st.ss);
    }
    function diskC(r) { return (1 - Math.exp(-r * r / (2 * st.sc * st.sc))) - st.ks * (1 - Math.exp(-r * r / (2 * st.ss * st.ss))); }
    function numDisk(cx, cy, rOut, rIn) {   // 수용야 중심(0,0)에 대한 원판(또는 고리) 적분
      var h = 0.006, sum = 0, lim = 6 * st.ss;
      var x0 = Math.max(cx - rOut, -lim), x1 = Math.min(cx + rOut, lim), y0 = Math.max(cy - rOut, -lim), y1 = Math.min(cy + rOut, lim);
      for (var x = Math.floor(x0 / h) * h + h / 2; x < x1; x += h) {
        for (var y = Math.floor(y0 / h) * h + h / 2; y < y1; y += h) {
          var d2 = (x - cx) * (x - cx) + (y - cy) * (y - cy);
          if (d2 <= rOut * rOut && d2 >= rIn * rIn) sum += w(x * x + y * y);
        }
      }
      return sum * h * h;
    }
    function band(a, b) {   // 세로 띠 a < x < b 의 적분(분석식)
      return (Phi(b / st.sc) - Phi(a / st.sc)) - st.ks * (Phi(b / st.ss) - Phi(a / st.ss));
    }
    function response() {
      var t = st.type, r = st.size, cen = Math.hypot(st.sx, st.sy) < 1e-6;
      if (t === 'spot' || t === 'disk') return cen ? diskC(r) : numDisk(st.sx, st.sy, r, 0);
      if (t === 'ring') return cen ? diskC(r) - diskC(r / 2) : numDisk(st.sx, st.sy, r, r / 2);
      if (t === 'bar') return band(st.sx - r / 4, st.sx + r / 4);
      return band(st.sx, 60);   // 경계: x > sx 쪽이 대비 s
    }
    function rates(R) { return [Math.max(0, R0 + G0 * st.c * R), Math.max(0, R0 - G0 * st.c * R)]; }

    // 마흐 띠: 밝기 경사(−0.35°~0.35°)의 대비 프로필과 1차원 합성곱
    function lumC(x) { var a = -0.35, b = 0.35; var L = x < a ? 0.2 : x > b ? 1 : 0.2 + 0.8 * (x - a) / (b - a); return L - 0.6; }
    function machOut(x) {
      var h = 0.006, s = 0;
      for (var u = -2.4; u <= 2.4; u += h) {
        var g = Math.exp(-u * u / (2 * st.sc * st.sc)) / (Math.sqrt(2 * Math.PI) * st.sc) - st.ks * Math.exp(-u * u / (2 * st.ss * st.ss)) / (Math.sqrt(2 * Math.PI) * st.ss);
        s += lumC(x - u) * g;
      }
      return s * h;
    }

    var cv = api.canvas({ aspect: function (wd) { return wd < 560 ? 1.9 : 0.62; }, label: '자극 화면, 두 신경절 세포의 발화, 반응 그래프' });
    var ctx = cv.ctx;
    var rR = api.readout('가중 합 R '), rOn = api.readout('ON 중심 '), rOff = api.readout('OFF 중심 ');
    var spikes = { on: [], off: [] }, clock = 0, cur = { R: 0, on: R0, off: R0 };
    var rnd = (function () { var s = 12345; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; })();

    function L() {
      var W = cv.w, H = cv.h;
      if (W < 560) {
        var s = Math.min(W - 24, H * 0.42);
        return { S: { x: (W - s) / 2, y: 8, w: s }, P: { x: 12, y: s + 22, w: W - 24, h: 70 }, G: { x: 50, y: s + 130, w: W - 66, h: H - s - 176 } };
      }
      var s2 = H - 16;
      return { S: { x: 8, y: 8, w: s2 }, P: { x: s2 + 30, y: 10, w: W - s2 - 42, h: 74 }, G: { x: s2 + 76, y: 120, w: W - s2 - 92, h: H - 170 } };
    }
    function toPx(S, x, y) { return [S.x + (x + VIEW) / (2 * VIEW) * S.w, S.y + (VIEW - y) / (2 * VIEW) * S.w]; }
    function grey(v) { var g = Math.round(128 + 110 * v); return 'rgb(' + g + ',' + g + ',' + g + ')'; }

    function drawScreen(T, S) {
      ctx.save(); ctx.beginPath(); ctx.rect(S.x, S.y, S.w, S.w); ctx.clip();
      if (st.mode === 'mach') {
        for (var i = 0; i < S.w; i++) { var x = -VIEW + 2 * VIEW * i / S.w; ctx.fillStyle = grey(lumC(x) / 0.4 * 0.8); ctx.fillRect(S.x + i, S.y, 1.5, S.w); }
      } else {
        ctx.fillStyle = grey(0); ctx.fillRect(S.x, S.y, S.w, S.w);
        ctx.fillStyle = grey(st.c * 0.9);
        var p = toPx(S, st.sx, st.sy), k = S.w / (2 * VIEW);
        if (st.type === 'spot' || st.type === 'disk') { ctx.beginPath(); ctx.arc(p[0], p[1], st.size * k, 0, 7); ctx.fill(); }
        else if (st.type === 'ring') { ctx.beginPath(); ctx.arc(p[0], p[1], st.size * k, 0, 7); ctx.arc(p[0], p[1], st.size * k / 2, 0, 7, true); ctx.fill(); }
        else if (st.type === 'bar') { ctx.fillRect(p[0] - st.size * k / 4, S.y, st.size * k / 2, S.w); }
        else { ctx.fillRect(p[0], S.y, S.x + S.w - p[0], S.w); }
      }
      ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(S.x, S.y, S.w, S.w);
      // 수용야 표시
      var c0 = toPx(S, 0, 0), kk = S.w / (2 * VIEW);
      var rz = st.sc;   // 가중치가 0 이 되는 반지름 찾기
      for (var r = 0.001; r < 2; r += 0.001) { if (w(r * r) <= 0) { rz = r; break; } }
      ctx.strokeStyle = '#e8473f'; ctx.lineWidth = 2; ctx.setLineDash([]); ctx.beginPath(); ctx.arc(c0[0], c0[1], rz * kk, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#2a7fe0'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(c0[0], c0[1], 2 * st.ss * kk, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(20,24,32,0.75)'; ctx.fillRect(S.x + 4, S.y + 4, 150, 34);
      ctx.fillStyle = '#ffffff'; ctx.fillText('실선: 중심(가중치 +)', S.x + 8, S.y + 7); ctx.fillText('점선: 반지름 2σs', S.x + 8, S.y + 22);
      ctx.fillStyle = 'rgba(20,24,32,0.75)'; ctx.fillRect(S.x + S.w - 70, S.y + S.w - 22, 66, 18);
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'right'; ctx.fillText('± ' + VIEW + '°', S.x + S.w - 8, S.y + S.w - 19);
    }

    function drawSpikes(T, P) {
      var rows = [['ON 중심', cur.on, spikes.on, T.figBlue], ['OFF 중심', cur.off, spikes.off, T.figRed]];
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle';
      rows.forEach(function (rw, i) {
        var y = P.y + i * (P.h / 2) + P.h / 4;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(rw[0], P.x, y);
        var x0 = P.x + 62, ww = P.w - 62;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y + 12); ctx.lineTo(x0 + ww, y + 12); ctx.stroke();
        ctx.strokeStyle = rw[3]; ctx.lineWidth = 1.4;
        rw[2].forEach(function (t) { var xx = x0 + ww * (1 - (clock - t)); if (xx >= x0) { ctx.beginPath(); ctx.moveTo(xx, y - 12); ctx.lineTo(xx, y + 12); ctx.stroke(); } });
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText('최근 1 s 의 스파이크', P.x + P.w, P.y + P.h + 2);
    }

    function axes(T, R, xr, yr, xl, yl, xt, yt) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(String(v), X(v), R.y + R.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(String(v), R.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 19);
      ctx.save(); ctx.translate(R.x - 38, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }

    function drawGraph(T, G) {
      if (st.mode === 'mach') {
        var xs = [], ys = [], lo = 1e9, hi = -1e9;
        for (var x = -1.5; x <= 1.5001; x += 0.02) { var r = Math.max(0, R0 + G0 * machOut(x)); xs.push(x); ys.push(r); lo = Math.min(lo, r); hi = Math.max(hi, r); }
        var top = Math.ceil((hi + 5) / 10) * 10 + 10, bot = Math.max(0, Math.floor((lo - 5) / 10) * 10);
        var A = axes(T, G, [-1.5, 1.5], [bot, top], '세포 배열의 위치 (°)', 'ON 세포 발화율 (회/s)', [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], [bot, Math.round((bot + top) / 2), top]);
        var lmin = 1e9, lmax = -1e9;
        for (var q = 0; q < xs.length; q++) { lmin = Math.min(lmin, lumC(xs[q])); lmax = Math.max(lmax, lumC(xs[q])); }
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath();
        for (var i = 0; i < xs.length; i++) { var yy = A.Y(bot + (top - bot) * (0.04 + 0.2 * (lumC(xs[i]) - lmin) / Math.max(1e-9, lmax - lmin))); if (i) ctx.lineTo(A.X(xs[i]), yy); else ctx.moveTo(A.X(xs[i]), yy); }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
        for (i = 0; i < xs.length; i++) { if (i) ctx.lineTo(A.X(xs[i]), A.Y(ys[i])); else ctx.moveTo(A.X(xs[i]), A.Y(ys[i])); }
        ctx.stroke();
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillStyle = T.figAmber; ctx.fillText('점선: 실제 밝기(모양만)', G.x + 6, G.y + 5);
        ctx.fillStyle = T.figViolet; ctx.fillText('실선: ON 세포 발화율', G.x + 6, G.y + 19);
        ctx.fillStyle = T.figInk; ctx.fillText('경사 양끝 봉우리·골 = 마흐 띠', G.x + 6, G.y + 33);
        return;
      }
      var A2 = axes(T, G, [0, 1.2], [-0.4, 1.0], '가운데 원판의 반지름 (°)', '가중 합 R', [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2], [-0.4, 0, 0.5, 1]);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(G.x, A2.Y(0)); ctx.lineTo(G.x + G.w, A2.Y(0)); ctx.stroke();
      if (st.sweep) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
        var n = st.sweep.n;
        for (var k = 0; k <= n; k++) { var r = k * 0.005, y = diskC(r); if (k) ctx.lineTo(A2.X(r), A2.Y(y)); else ctx.moveTo(A2.X(r), A2.Y(y)); }
        ctx.stroke();
        if (st.sweep.done) {
          var best = 0, bv = -9;
          for (var j = 1; j <= 24000; j++) { var rr = j * 0.00005, v = diskC(rr); if (v > bv) { bv = v; best = rr; } }
          ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.arc(A2.X(best), A2.Y(bv), 5, 0, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
          ctx.fillText('최대 ' + bv.toFixed(3) + ' (r = ' + best.toFixed(3) + '°)', Math.min(A2.X(best) + 8, G.x + G.w - 140), A2.Y(bv) - 4);
          var inf = 1 - st.ks;
          ctx.strokeStyle = T.figMuted; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(G.x, A2.Y(inf)); ctx.lineTo(G.x + G.w, A2.Y(inf)); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText('화면 전체 ' + inf.toFixed(2), G.x + G.w - 4, A2.Y(inf) + 3);
        }
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('「원판 반지름 훑기」를 누르면', G.x + G.w / 2, G.y + G.h / 2 - 8); ctx.fillText('반응 곡선을 그린다', G.x + G.w / 2, G.y + G.h / 2 + 8);
      }
      if (st.type === 'disk' || st.type === 'spot') {
        if (Math.hypot(st.sx, st.sy) < 1e-6 && st.size <= 1.2) {
          ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(A2.X(st.size), A2.Y(diskC(st.size)), 4, 0, 7); ctx.fill();
        }
      }
    }

    function draw() {
      var T = api.tokens(), Ly = L();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawScreen(T, Ly.S); drawSpikes(T, Ly.P); drawGraph(T, Ly.G);
    }
    function update() {
      if (st.mode === 'mach') { var m = machOut(0.35); cur.R = m; var rr = [Math.max(0, R0 + G0 * m), Math.max(0, R0 - G0 * m)]; cur.on = rr[0]; cur.off = rr[1]; }
      else { cur.R = response(); var r2 = rates(cur.R); cur.on = r2[0]; cur.off = r2[1]; }
      rR.set(st.mode === 'mach' ? '경사 밝은 끝 세포: ' + (cur.R * 1).toFixed(3) : cur.R.toFixed(3));
      rOn.set(cur.on.toFixed(0) + ' 회/s'); rOff.set(cur.off.toFixed(0) + ' 회/s');
      if (api.reduced) {   // 움직임 줄이기: 고정된 스파이크 열
        spikes.on = []; spikes.off = []; clock = 1;
        for (var t = 0; t < 1; t += 0.002) { if (rnd() < cur.on * 0.002) spikes.on.push(t); if (rnd() < cur.off * 0.002) spikes.off.push(t); }
      }
      draw();
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      dt = Math.min(dt, 0.05); clock += dt;
      if (rnd() < cur.on * dt) spikes.on.push(clock);
      if (rnd() < cur.off * dt) spikes.off.push(clock);
      spikes.on = spikes.on.filter(function (t) { return clock - t < 1; }); spikes.off = spikes.off.filter(function (t) { return clock - t < 1; });
      if (st.sweep && !st.sweep.done) {
        st.sweep.n = Math.min(240, st.sweep.n + Math.max(1, Math.round(dt * 80)));
        var sw = st.sweep; st.size = sw.n * 0.005; sSize.set(st.size); st.sweep = sw; st.size = sw.n * 0.005;
        if (st.sweep.n >= 240) st.sweep.done = true;
        update(); return;
      }
      draw();
    });
    api.onResize(draw);

    // 끌어서 자극 옮기기
    var dragging = false;
    function pick(e) {
      var rect = cv.canvas.getBoundingClientRect(), Ly = L(), S = Ly.S;
      var px = (e.clientX - rect.left) * cv.w / rect.width, py = (e.clientY - rect.top) * cv.h / rect.height;
      if (px < S.x || px > S.x + S.w || py < S.y || py > S.y + S.w) return false;
      st.sx = Math.round((-VIEW + 2 * VIEW * (px - S.x) / S.w) * 100) / 100; st.sy = Math.round((VIEW - 2 * VIEW * (py - S.y) / S.w) * 100) / 100;
      if (st.type === 'bar' || st.type === 'edge') st.sy = 0;
      return true;
    }
    cv.canvas.addEventListener('pointerdown', function (e) { if (st.mode !== 'mach' && pick(e)) { dragging = true; try { cv.canvas.setPointerCapture(e.pointerId); } catch (er) {} update(); } });
    cv.canvas.addEventListener('pointermove', function (e) { if (dragging && pick(e)) update(); });
    cv.canvas.addEventListener('pointerup', function () { dragging = false; });

    var g1 = api.group(), typeBtns = {};
    [['spot', '빛 점'], ['disk', '원판'], ['ring', '고리'], ['bar', '막대'], ['edge', '경계']].forEach(function (t) {
      typeBtns[t[0]] = api.button(t[1], function () {
        st.type = t[0]; st.mode = 'field'; st.sweep = null;
        if (t[0] === 'spot') { st.size = 0.05; sSize.set(0.05); }
        if (t[0] === 'bar' || t[0] === 'edge') st.sy = 0;
        mark(); update();
      }, { toggle: true, parent: g1 });
    });
    function mark() { Object.keys(typeBtns).forEach(function (k) { typeBtns[k].setAttribute('aria-pressed', String(st.mode === 'field' && st.type === k)); }); bMach.setAttribute('aria-pressed', String(st.mode === 'mach')); }
    var sSize = api.slider({ id: 'mj-retina-receptive-field-size', label: '크기(반지름·막대 폭의 2배)', min: 0.02, max: 1.2, step: 0.005, value: st.size, format: function (v) { return v.toFixed(3) + '°'; }, onInput: function (v) { st.size = v; st.sweep = null; update(); } });
    api.slider({ id: 'mj-retina-receptive-field-c', label: '대비 s', min: -1, max: 1, step: 0.05, value: st.c, format: function (v) { return (v > 0 ? '+' : '') + v.toFixed(2); }, onInput: function (v) { st.c = v; update(); } });
    var sSc = api.slider({ id: 'mj-retina-receptive-field-sc', label: '중심 폭 σc', min: 0.05, max: 0.2, step: 0.01, value: st.sc, format: function (v) { return v.toFixed(2) + '°'; }, onInput: function (v) { st.sc = v; if (st.sweep) st.sweep.done = st.sweep.n >= 240; update(); } });
    var sSs = api.slider({ id: 'mj-retina-receptive-field-ss', label: '주변 폭 σs', min: 0.15, max: 0.6, step: 0.01, value: st.ss, format: function (v) { return v.toFixed(2) + '°'; }, onInput: function (v) { st.ss = v; update(); } });
    var sKs = api.slider({ id: 'mj-retina-receptive-field-ks', label: '주변 세기 ks/kc', min: 0, max: 1, step: 0.05, value: st.ks, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ks = v; update(); } });
    var g2 = api.group();
    api.button('원판 반지름 훑기', function () {
      st.mode = 'field'; st.type = 'disk'; st.sx = 0; st.sy = 0; st.sweep = { n: 0, done: false }; mark();
      if (api.reduced) { st.sweep.n = 240; st.sweep.done = true; var sw = st.sweep; sSize.set(1.2); st.sweep = sw; st.size = 1.2; update(); }
      else { update(); loop.play(); }
    }, { primary: true, parent: g2 });
    var bMach = api.button('마흐 띠(세포 배열)', function () { st.mode = st.mode === 'mach' ? 'field' : 'mach'; st.sweep = null; mark(); update(); }, { toggle: true, parent: g2 });
    api.button('본문 값(σc 0.1°, σs 0.3°, ks 0.8)', function () { st.sc = 0.1; st.ss = 0.3; st.ks = 0.8; sSc.set(0.1); sSs.set(0.3); sKs.set(0.8); update(); }, { parent: g2 });

    mark(); update();
    if (!api.reduced) loop.play();
  },
});
