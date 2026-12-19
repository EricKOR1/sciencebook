/* mbio-6 RNA 가공: 전사 속도와 엑손 포함 — 운동학적 결합(창 모형)
   Ψ = k_w/(k_w+k_r)·(1 − e^{−(k_w+k_r)Δt}) (+ 창이 닫힌 뒤 기본값이 '포함'이면 e^{−(k_w+k_r)Δt} 를 더함), Δt = L/v */
(function () {
  function psi(p) {
    var dt = p.L / p.v, s = p.kw + p.kr;
    var fin = s > 0 ? (p.kw / s) * (1 - Math.exp(-s * dt)) : 0;
    return fin + (p.after === 'in' ? Math.exp(-s * dt) : 0);
  }
  if (typeof module !== 'undefined') module.exports = { psi: psi };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-exon-inclusion-speed', {
    title: '전사 속도와 엑손 포함 — 운동학적 경쟁 모형',
    caption: 'Pol Ⅱ 가 약한 엑손 E2 의 3′ 자리를 지난 뒤 아래쪽 인트론 L 을 다 읽을 때까지(창 Δt = L/v) E2 만 인식될 기회가 있다. 속도 v, 인트론 길이 L, 인식 속도 상수 k_w 를 바꾸며 Ψ = 1 − e^(−k_w L/v) 곡선과 현재 점을 보고, ‘전사체 모의’로 같은 조건의 전사체를 하나씩(또는 200 개씩) 확률적으로 만들어 막대의 포함 비율이 곡선 값에 다가가는지 확인한다. 억제 단백질 결합 속도 상수 k_r 를 올리면 창 안에서 억제자와 경쟁해 Ψ 의 상한이 k_w/(k_w + k_r) 로 묶인다. ‘창이 닫힌 뒤’를 ‘포함’으로 바꾸면(억제자가 창 안에서만 결정적으로 작용하는 엑손이라는 가정) 느린 전사가 오히려 건너뛰기를 늘리는, 부호가 반대인 경우가 된다. 가정: 인식·결합은 일정한 속도 상수의 1차 과정, 한 번 결정되면 되돌아가지 않는다.',
    init: function (api) {
      var ID = 'mj-exon-inclusion-speed';
      var st = { v: 2, L: 4, kw: 0.3, kr: 0, after: 'out', inc: 0, skip: 0, cur: null };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: '유전자 위를 움직이는 Pol Ⅱ 와 창, Ψ 대 속도 곡선, 포함·건너뜀 막대' });
      var ctx = cv.ctx;
      var rDt = api.readout('창 Δt = L/v ');
      var rPsi = api.readout('모형 Ψ ');
      var rSim = api.readout('모의 결과 ');
      var g = api.group();
      var bPlay = api.button('전사체 모의: 재생', function () { if (loop.playing) { loop.pause(); bPlay.textContent = '전사체 모의: 재생'; } else { loop.play(); bPlay.textContent = '전사체 모의: 멈춤'; } }, { primary: true, parent: g });
      api.button('200 개 한꺼번에', function () { for (var i = 0; i < 200; i++) tally(outcome()); draw(); }, { parent: g });
      api.button('모의 지우기', function () { st.inc = 0; st.skip = 0; st.cur = null; draw(); }, { parent: g });
      var bAfter = api.button('창이 닫힌 뒤: 건너뜀', function () { st.after = st.after === 'out' ? 'in' : 'out'; bAfter.textContent = '창이 닫힌 뒤: ' + (st.after === 'out' ? '건너뜀' : '포함'); bAfter.setAttribute('aria-pressed', st.after === 'in'); reset(); }, { toggle: true, parent: g });
      function reset() { st.inc = 0; st.skip = 0; st.cur = null; draw(); }
      api.slider({ id: ID + '-v', label: 'Pol Ⅱ 속도 v', min: 0.5, max: 5, step: 0.1, value: st.v, format: function (x) { return x.toFixed(1) + ' kb/min'; }, onInput: function (x) { st.v = x; reset(); } });
      api.slider({ id: ID + '-l', label: '아래쪽 인트론 길이 L', min: 0.5, max: 20, step: 0.5, value: st.L, format: function (x) { return x.toFixed(1) + ' kb'; }, onInput: function (x) { st.L = x; reset(); } });
      api.slider({ id: ID + '-kw', label: '약한 자리 인식 k_w', min: 0.05, max: 2, step: 0.05, value: st.kw, format: function (x) { return x.toFixed(2) + ' /min'; }, onInput: function (x) { st.kw = x; reset(); } });
      api.slider({ id: ID + '-kr', label: '억제 단백질 결합 k_r', min: 0, max: 2, step: 0.05, value: st.kr, format: function (x) { return x ? x.toFixed(2) + ' /min' : '0 (억제자 없음)'; }, onInput: function (x) { st.kr = x; reset(); } });

      function exp(k) { return k > 0 ? -Math.log(1 - Math.random()) / k : Infinity; }
      function outcome() {
        var dt = st.L / st.v, tw = exp(st.kw), tr = exp(st.kr);
        var t = Math.min(tw, tr);
        if (t < dt) return { res: tw < tr ? 'in' : 'out', t: t, by: tw < tr ? 'w' : 'r' };
        return { res: st.after, t: dt, by: 'close' };
      }
      function tally(o) { if (o.res === 'in') st.inc++; else st.skip++; }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        var D = st.L / st.v;
        if (!st.cur) st.cur = { o: outcome(), tm: 0 };
        var rate = Math.max(D / 1.6, 0.05);     // 한 번 지나가는 데 약 1.6 초
        st.cur.tm += dt * rate;
        if (st.cur.tm >= D + rate * 0.5) { tally(st.cur.o); st.cur = null; }
        draw();
      });
      loop.pause();

      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function lay() {
        var w = cv.w, h = cv.h;
        if (w < 560) return { gene: { x: 12, y: 8, w: w - 24, h: h * 0.27 }, gr: { x: 50, y: h * 0.36, w: w - 70, h: h * 0.34 }, bar: { x: 12, y: h * 0.82, w: w - 24, h: h * 0.15 } };
        return { gene: { x: 14, y: 8, w: w - 28, h: h * 0.34 }, gr: { x: 62, y: h * 0.45, w: w * 0.56 - 70, h: h * 0.42 }, bar: { x: w * 0.6, y: h * 0.47, w: w * 0.38, h: h * 0.44 } };
      }
      function drawGene(T, r) {
        var y = r.y + r.h * 0.62, x0 = r.x + 8, x1 = r.x + r.w - 8;
        var D = st.L / st.v;
        var e1 = [x0, x0 + r.w * 0.08], e2a = x0 + r.w * 0.22, e2 = [e2a, e2a + r.w * 0.07], e3 = [x1 - r.w * 0.1, x1];
        ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.8; ctx.fillRect(e2[0], y - 26, e3[0] - e2[0], 52); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
        function box(a, col, soft, lab) { ctx.fillStyle = soft; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.fillRect(a[0], y - 10, a[1] - a[0], 20); ctx.strokeRect(a[0], y - 10, a[1] - a[0], 20); txt(T, lab, (a[0] + a[1]) / 2, y, 'center', T.figInk, 12, true); }
        var c = st.cur, decided = c && c.tm >= c.o.t && c.o.by !== 'close', state = decided ? c.o.res : null;
        box(e1, T.figBlue, T.figSoftBlue, 'E1');
        box(e2, state === 'in' ? T.figBlue : (state === 'out' ? T.figRed : T.figViolet), state === 'in' ? T.figSoftBlue : (state === 'out' ? T.figSoftRed : T.figSoftViolet), 'E2');
        box(e3, T.figBlue, T.figSoftBlue, 'E3');
        txt(T, '창: 인트론 L = ' + st.L.toFixed(1) + ' kb', (e2[1] + e3[0]) / 2, y - 34, 'center', T.figAmber, 12, true);
        txt(T, '5′', x0 - 2, y + 22, 'left', T.figMuted, 11);
        txt(T, '약한 3′ 자리', e2[0], y + 22, 'center', T.figViolet, 11);
        txt(T, '강한 3′ 자리', e3[0], y + 22, 'center', T.figMuted, 11);
        // Pol II
        var fr = c ? Math.min(1, c.tm / D) : 0;
        var px = e2[0] + (e3[0] - e2[0]) * fr;
        ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(px, y - 2, 16, 12, 0, 0, 7); ctx.fill(); ctx.stroke();
        txt(T, 'Ⅱ', px, y - 2, 'center', T.figInk, 11, true);
        if (decided && c.o.by === 'r') { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc((e2[0] + e2[1]) / 2, y - 18, 6, 0, 7); ctx.fill(); txt(T, '억제자', (e2[0] + e2[1]) / 2 + 10, y - 20, 'left', T.figRed, 11); }
        var msg = !c ? '‘전사체 모의’를 누르면 Pol Ⅱ 가 창을 지난다' : (decided ? (c.o.res === 'in' ? 'E2 인식 → 포함' : '억제자 결합 → 건너뜀') : (fr >= 1 ? '창이 닫힘 → ' + (st.after === 'out' ? '건너뜀' : '포함') : '창 열림: ' + c.tm.toFixed(2) + ' / ' + D.toFixed(2) + ' min'));
        txt(T, msg, r.x + r.w / 2, r.y + 12, 'center', T.figInk, 13, true);
      }
      function drawGraph(T, g) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x, g.y + g.h); ctx.lineTo(g.x + g.w, g.y + g.h); ctx.stroke();
        var X = function (v) { return g.x + (v - 0.5) / 4.5 * g.w; }, Y = function (p) { return g.y + g.h - p * g.h; };
        for (var v = 1; v <= 5; v++) { txt(T, String(v), X(v), g.y + g.h + 12, 'center', T.figMuted, 11); }
        txt(T, '0.5', X(0.5), g.y + g.h + 12, 'center', T.figMuted, 11);
        [0, 0.5, 1].forEach(function (p) { txt(T, p.toFixed(1), g.x - 6, Y(p), 'right', T.figMuted, 11); ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(g.x, Y(p)); ctx.lineTo(g.x + g.w, Y(p)); ctx.stroke(); });
        txt(T, 'Pol Ⅱ 속도 v (kb/min)', g.x + g.w / 2, g.y + g.h + 28, 'center', T.figInk, 12);
        ctx.save(); ctx.translate(g.x - 34, g.y + g.h / 2); ctx.rotate(-Math.PI / 2); txt(T, 'Ψ', 0, 0, 'center', T.figInk, 13, true); ctx.restore();
        function curve(p, col, dash) {
          ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.setLineDash(dash || []); ctx.beginPath();
          for (var i = 0; i <= 120; i++) { var vv = 0.5 + 4.5 * i / 120, q = { v: vv, L: p.L, kw: p.kw, kr: p.kr, after: p.after }, yy = Y(psi(q)); if (i) ctx.lineTo(X(vv), yy); else ctx.moveTo(X(vv), yy); }
          ctx.stroke(); ctx.setLineDash([]);
        }
        curve({ L: st.L, kw: st.kw, kr: 0, after: 'out' }, T.figMuted, [5, 4]);
        curve(st, T.figBlue);
        if (st.kr > 0 && st.after === 'out') { var cap = st.kw / (st.kw + st.kr); ctx.strokeStyle = T.figRed; ctx.setLineDash([2, 3]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(g.x, Y(cap)); ctx.lineTo(g.x + g.w, Y(cap)); ctx.stroke(); ctx.setLineDash([]); txt(T, '상한 k_w/(k_w+k_r)', g.x + g.w - 2, Y(cap) - 9, 'right', T.figRed, 11); }
        var p0 = psi(st);
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(st.v), Y(p0), 5, 0, 7); ctx.fill();
        txt(T, '파랑 = 현재 모형, 회색 점선 = 억제자 없음·창 뒤 건너뜀', g.x + 4, g.y - 8, 'left', T.figMuted, 11);
      }
      function drawBar(T, r) {
        var n = st.inc + st.skip;
        txt(T, '모의한 전사체 ' + n + ' 개', r.x + r.w / 2, r.y + 6, 'center', T.figInk, 12, true);
        var bx = r.x + 8, bw = r.w - 16, by = r.y + 22, bh = Math.min(30, r.h * 0.35);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
        if (n) { var fi = st.inc / n; ctx.fillStyle = T.figSoftBlue; ctx.fillRect(bx, by, bw * fi, bh); ctx.fillStyle = T.figSoftRed; ctx.fillRect(bx + bw * fi, by, bw * (1 - fi), bh); }
        var pm = psi(st);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx + bw * pm, by - 4); ctx.lineTo(bx + bw * pm, by + bh + 4); ctx.stroke();
        txt(T, '포함 ' + st.inc, bx, by + bh + 14, 'left', T.figBlue, 12, true);
        txt(T, '건너뜀 ' + st.skip, bx + bw, by + bh + 14, 'right', T.figRed, 12, true);
        txt(T, '세로선 = 모형 Ψ', bx + bw / 2, by + bh + 14, 'center', T.figMuted, 11);
      }
      function draw() {
        var T = api.tokens(), L = lay();
        ctx.clearRect(0, 0, cv.w, cv.h);
        drawGene(T, L.gene); drawGraph(T, L.gr); drawBar(T, L.bar);
        var D = st.L / st.v, n = st.inc + st.skip;
        rDt.set(D.toFixed(2) + ' min');
        rPsi.set(psi(st).toFixed(2));
        rSim.set(n ? (st.inc / n).toFixed(2) + ' (' + n + ' 개)' : '—');
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      draw();
    }
  });
})();
