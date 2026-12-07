/* 고전역학 1 뉴턴 역학과 운동 방정식의 풀이: 1차원 퍼텐셜의 주기 함수 T(E) — 주기 적분과 왕복 운동 */
Sims.register('mj-period-integral', {
  title: '주기 적분 T(E) — 에너지에 따라 주기가 어떻게 달라지는가',
  caption: '퍼텐셜을 고르고 에너지 E를 바꾸어 보자. 위 칸은 U(x)와 E(수평선), 전환점, 왕복하는 입자이고, 아래 칸은 주기 적분 T(E) = √(2m)∫dx/√(E − U)를 수치로 계산한 곡선과 지금의 점, 그리고 평형점 둘레의 작은 진동 주기 2π/√(U″/m)(점선)이다. 조화 퍼텐셜에서만 T가 E와 무관하고, 사차 퍼텐셜에서는 T ∝ E^(−1/4), V자에서는 T ∝ E^(1/2)이며, 이중 우물에서 E가 언덕 높이 0에 다가가면 T가 끝없이 길어진다. 단위는 m = 1이고 각 퍼텐셜은 U = x²/2, x⁴, |x|, 1 − cos θ(g/ℓ = 1), (x⁴ − 2x²)로 잡았다(이중 우물은 U₀ = a = 1, 진자는 질량·길이·g를 1로 둔 θ의 운동). 왕복 운동은 속도 베를레법으로, 주기는 전환점의 특이성을 치환으로 없앤 수치 적분으로 구한다.',
  init: function (api) {
    var POT = {
      harm: { name: '조화 x²/2', U: function (x) { return 0.5 * x * x; }, dU: function (x) { return x; }, xr: [-2.2, 2.2], ur: [-0.2, 2.3], er: [0.05, 2], e0: 1, small: 2 * Math.PI,
        tp: function (E) { var a = Math.sqrt(2 * E); return [-a, a]; } },
      quart: { name: '사차 x⁴', U: function (x) { return x * x * x * x; }, dU: function (x) { return 4 * x * x * x; }, xr: [-1.5, 1.5], ur: [-0.2, 2.3], er: [0.05, 2], e0: 1, small: null, smallNote: 'U″(0) = 0 — 작은 진동 주기가 없다',
        tp: function (E) { var a = Math.pow(E, 0.25); return [-a, a]; } },
      vee: { name: 'V자 |x|', U: function (x) { return Math.abs(x); }, dU: function (x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); }, xr: [-2.3, 2.3], ur: [-0.2, 2.3], er: [0.05, 2], e0: 1, small: null, smallNote: 'x = 0에서 꺾여 U″가 없다',
        tp: function (E) { return [-E, E]; } },
      pend: { name: '진자 1 − cos θ', U: function (x) { return 1 - Math.cos(x); }, dU: function (x) { return Math.sin(x); }, xr: [-Math.PI, Math.PI], ur: [-0.2, 2.3], er: [0.05, 1.99], e0: 1, small: 2 * Math.PI, xlab: 'θ (rad)',
        tp: function (E) { var a = Math.acos(1 - E); return [-a, a]; } },
      dw: { name: '이중 우물 x⁴ − 2x²', U: function (x) { return x * x * x * x - 2 * x * x; }, dU: function (x) { return 4 * x * x * x - 4 * x; }, xr: [-1.8, 1.8], ur: [-1.2, 1.5], er: [-0.95, 1.5], e0: -0.5, small: 2 * Math.PI / Math.sqrt(8),
        tp: function (E) {
          var q = Math.sqrt(1 + E);
          if (E < 0) return [Math.sqrt(1 - q), Math.sqrt(1 + q)];   // 오른쪽 우물
          var a = Math.sqrt(1 + q); return [-a, a];
        } }
    };
    var ORDER = ['harm', 'quart', 'vee', 'pend', 'dw'];
    var st = { k: 'dw', E: -0.5, x: 0, v: 0, cache: null, T: 0 };

    function period(p, E) {
      if (p === POT.dw && Math.abs(E) < 1e-6) return Infinity;
      var t = p.tp(E), x1 = t[0], x2 = t[1], c = (x1 + x2) / 2, hw = (x2 - x1) / 2, N = 1600, s = 0;
      // x = c + hw sin φ: 끝점의 1/√ 특이성이 사라진다
      for (var i = 0; i < N; i++) {
        var ph = -Math.PI / 2 + Math.PI * (i + 0.5) / N, x = c + hw * Math.sin(ph), d = E - p.U(x);
        if (d <= 0) continue;
        s += hw * Math.cos(ph) / Math.sqrt(d);
      }
      s *= Math.PI / N;
      return Math.sqrt(2) * s;   // T = √(2m)∫dx/√(E − U), m = 1
    }
    function curve(p) {
      var pts = [], n = 160;
      for (var i = 0; i <= n; i++) {
        var E = p.er[0] + (p.er[1] - p.er[0]) * i / n;
        if (p === POT.dw && Math.abs(E) < 0.004) { pts.push(null); continue; }
        pts.push([E, period(p, E)]);
      }
      return pts;
    }
    function reset() {
      var p = POT[st.k], t = p.tp(st.E);
      st.x = t[1]; st.v = 0; st.T = period(p, st.E);
      draw();
    }
    function step(h) {
      var p = POT[st.k];
      var a = -p.dU(st.x);
      st.x += h * st.v + 0.5 * h * h * a;
      var a2 = -p.dU(st.x);
      st.v += 0.5 * h * (a + a2);
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.78; }, label: '퍼텐셜 곡선과 왕복 운동, 주기 함수 T(E) 그래프' });
    var ctx = cv.ctx;
    var rTp = api.readout('전환점 '), rT = api.readout('주기 T(E) '), rS = api.readout('작은 진동 주기(초록 점선) '), rR = api.readout('T / (작은 진동 주기) ');

    function fmt(v, d) { if (!isFinite(v)) return '∞'; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function axes(T, b, xr, yr, xt, yt, xl, yl) {
      var X = function (x) { return b.x + (x - xr[0]) / (xr[1] - xr[0]) * b.w; };
      var Y = function (y) { return b.y + b.h - (y - yr[0]) / (yr[1] - yr[0]) * b.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.setLineDash([2, 4]);
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), b.y); ctx.lineTo(X(v), b.y + b.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(b.x, Y(v)); ctx.lineTo(b.x + b.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + b.h); ctx.lineTo(b.x + b.w, b.y + b.h); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.fillText(fmt(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 1), X(v), b.y + b.h + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.fillText(fmt(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 1), b.x - 5, Y(v) + 4); });
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
      ctx.fillText(xl, b.x + b.w, b.y + b.h + 30);
      ctx.textAlign = 'left'; ctx.fillText(yl, b.x + 4, b.y - 6);
      return { X: X, Y: Y };
    }
    function ticks(a, b, n) { var s = (b - a) / n, st0 = Math.pow(10, Math.floor(Math.log10(s))), m = s / st0; var d = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * st0; var out = []; for (var v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) out.push(Math.abs(v) < 1e-12 ? 0 : v); return out; }

    function draw() {
      var T = api.tokens(), p = POT[st.k], W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      var narrow = W < 560;
      var top = { x: 46, y: 22, w: W - 64, h: narrow ? H * 0.42 : H * 0.44 };
      var bot = { x: 46, y: top.y + top.h + 58, w: W - 64, h: H - top.h - 22 - 58 - 40 };
      // ── 위 칸: U(x)
      var A = axes(T, top, p.xr, p.ur, ticks(p.xr[0], p.xr[1], narrow ? 4 : 6), ticks(p.ur[0], p.ur[1], 4), p.xlab || 'x', 'U, E');
      ctx.save(); ctx.beginPath(); ctx.rect(top.x, top.y, top.w, top.h); ctx.clip();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var i = 0; i <= 400; i++) { var x = p.xr[0] + (p.xr[1] - p.xr[0]) * i / 400, y = p.U(x); if (i) ctx.lineTo(A.X(x), A.Y(y)); else ctx.moveTo(A.X(x), A.Y(y)); }
      ctx.stroke();
      var tp = p.tp(st.E);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(top.x, A.Y(st.E)); ctx.lineTo(top.x + top.w, A.Y(st.E)); ctx.stroke(); ctx.setLineDash([]);
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(A.X(tp[0]), A.Y(st.E)); ctx.lineTo(A.X(tp[1]), A.Y(st.E)); ctx.stroke();
      tp.forEach(function (x) { ctx.beginPath(); ctx.arc(A.X(x), A.Y(st.E), 4.5, 0, 7); ctx.fillStyle = T.figBlue; ctx.fill(); });
      // 입자
      var px = A.X(st.x), py = A.Y(p.U(st.x));
      ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figBlue; ctx.textAlign = 'right';
      ctx.fillText('E = ' + fmt(st.E, 2), top.x + top.w - 4, Math.max(top.y + 12, Math.min(top.y + top.h - 6, A.Y(st.E) - 6)));
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(p.name, top.x + 8, top.y + 14);
      // ── 아래 칸: T(E)
      if (!st.cache || st.cache.k !== st.k) st.cache = { k: st.k, pts: curve(p) };
      var pts = st.cache.pts, tmax = 0;
      pts.forEach(function (q) { if (q && isFinite(q[1])) tmax = Math.max(tmax, q[1]); });
      if (p.small) tmax = Math.max(tmax, p.small * 1.2);
      if (st.k === 'dw') tmax = Math.min(tmax, 6 * p.small);
      tmax = Math.min(tmax * 1.08, 40);
      var B = axes(T, bot, p.er, [0, tmax], ticks(p.er[0], p.er[1], narrow ? 4 : 6), ticks(0, tmax, 4), 'E', 'T(E)');
      ctx.save(); ctx.beginPath(); ctx.rect(bot.x, bot.y, bot.w, bot.h); ctx.clip();
      if (p.small) {
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(bot.x, B.Y(p.small)); ctx.lineTo(bot.x + bot.w, B.Y(p.small)); ctx.stroke(); ctx.setLineDash([]);
      }
      if (st.k === 'dw') { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(B.X(0), bot.y); ctx.lineTo(B.X(0), bot.y + bot.h); ctx.stroke(); ctx.setLineDash([]); }
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
      var pen = false;
      pts.forEach(function (q) {
        if (!q) { pen = false; return; }
        var yy = B.Y(Math.min(q[1], tmax * 1.5));
        if (pen) ctx.lineTo(B.X(q[0]), yy); else ctx.moveTo(B.X(q[0]), yy);
        pen = true;
      });
      ctx.stroke();
      if (isFinite(st.T)) { ctx.beginPath(); ctx.arc(B.X(st.E), B.Y(Math.min(st.T, tmax)), 6, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); }
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      if (p.small) { if (!narrow) { ctx.fillStyle = T.figGreen; ctx.fillText('작은 진동 2π/√(U″/m)', bot.x + 8, Math.min(bot.y + bot.h - 22, B.Y(p.small) + 16)); } }   // 선 아래(T(E) ≥ 작은 진동 주기). 좁은 화면에서는 읽기 줄의 '초록 점선'으로 대신한다
      else { ctx.fillStyle = T.figMuted; ctx.fillText(p.smallNote, bot.x + 8, bot.y + 12); }
      if (st.k === 'dw') { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('언덕 높이 E = 0', B.X(0), bot.y + bot.h - 8); }
      // 읽기 값
      rTp.set(p.xlab ? '±' + (tp[1] * 180 / Math.PI).toFixed(1) + '°' : (tp[0] < 0 && Math.abs(tp[0] + tp[1]) < 1e-9 ? '±' + tp[1].toFixed(3) : tp[0].toFixed(3) + ', ' + tp[1].toFixed(3)));
      rT.set(fmt(st.T, 3));
      rS.set(p.small ? p.small.toFixed(3) : '없음');
      rR.set(p.small && isFinite(st.T) ? (st.T / p.small).toFixed(4) : '–');
    }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var rate = Math.min(Math.max(isFinite(st.T) ? st.T : 20, 2) / 3, 8);
      var tt = Math.min(dt, 0.05) * rate, n = Math.ceil(tt / 0.002);
      for (var i = 0; i < n; i++) step(tt / n);
      draw();
    });
    var g = api.group();
    var btns = {};
    ORDER.forEach(function (k) {
      btns[k] = api.button(POT[k].name, function () { choose(k); }, { toggle: true, parent: g });
    });
    var sE = api.slider({ id: 'mj-period-integral-e', label: '에너지 E', min: -0.95, max: 1.5, step: 0.01, value: -0.5, format: function (v) { return fmt(v, 2); },
      onInput: function (v) { st.E = v; reset(); } });
    function choose(k, E) {
      st.k = k; var p = POT[k];
      ORDER.forEach(function (q) { btns[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); });
      sE.input.min = p.er[0]; sE.input.max = p.er[1];
      st.E = E == null ? p.e0 : E;
      sE.set(st.E);
      reset();
    }
    var g2 = api.group();
    var bPlay = api.button(api.reduced ? '조금 움직이기' : '멈추기', function () {
      if (api.reduced) { for (var i = 0; i < 50; i++) step(0.004); draw(); return; }
      if (loop.wanted) { loop.pause(); bPlay.textContent = '움직이기'; } else { loop.play(); bPlay.textContent = '멈추기'; }
    }, { primary: true, parent: g2 });
    api.button('예제 9 조건', function () { choose('dw', -0.5); }, { parent: g2 });
    api.button('예제 11 조건', function () { choose('pend', 1); }, { parent: g2 });
    api.onResize(draw);
    choose('dw', -0.5);
    window.__mjPI = { st: st, POT: POT, period: period, choose: choose, step: step, draw: draw };
  },
});
