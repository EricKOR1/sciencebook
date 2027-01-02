/* 퇴적·층서학 5 ⑦ 도표 대비 실험대: 두 단면의 퇴적 속도·결층·표본 간격을 바꾸며 대비선의 꼴과 점이 벗어나는 쪽을 본다 */
Sims.register('mj-graphic-correlation', {
  title: '도표 대비 실험대',
  caption: '두 단면이 8800만~8300만 년 전에 쌓였다. 처음 값은 예제 7 과 같고, 예제와 달리 2 단면에도 화산재가 남았다고 보아 셋을 더 찍었다. 2 단면의 결층을 늘이면 수평 구간이, 1 단면의 결층을 늘이면 수직 구간이 길어진다. 두 결층의 시작과 길이를 똑같이 맞추면 선에서 흔적이 사라진다. ' +
    '화석의 평균 간격 ℓ 을 키우면 최하 산출(세모)은 참 대비선의 위쪽으로, 최상 산출(동그라미)은 아래쪽으로 벗어나고 화산재(네모)는 선 위에 남는다. ' +
    '단순화: 1 단면은 화석을 빠짐없이 모은 표준 단면으로 보았고, 사건마다 다른 종이라고 보았다. 벗어난 거리는 평균이 ℓ 인 지수 분포에서 뽑았다. 결층은 쌓이지 않은 시간만 다루고 침식으로 깎인 두께는 넣지 않았다. 결층 동안 내린 화산재는 그 단면에 남지 않는다.',
  init: function (api) {
    var T0 = 88, T1 = 83, Y0 = 5;
    var EV = [
      { t: 87.6, k: 'F', n: 'E1' }, { t: 87.1, k: 'L', n: 'E2' }, { t: 86.7, k: 'F', n: 'E3' }, { t: 86.3, k: 'L', n: 'E4' },
      { t: 85.8, k: 'F', n: 'E5' }, { t: 85.5, k: 'L', n: 'E6' }, { t: 84.7, k: 'F', n: 'E7' }, { t: 83.95, k: 'L', n: 'E8' }, { t: 83.2, k: 'F', n: 'E9' },
      { t: 88, k: 'A', n: '재 1' }, { t: 84.35, k: 'A', n: '재 2' }, { t: 83, k: 'A', n: '재 3' }
    ];
    var st = { a1: 20, a2: 30, b2: 16, tc: 85.2, s1: 86, d1: 0, s2: 86, d2: 0.8, l: 0, line: true, u: [] };
    function draws() { st.u = EV.map(function () { return -Math.log(1 - Math.random()); }); }
    st.u = [0.9, 1.3, 0.5, 0.8, 1.6, 1.1, 0.7, 1.4, 0.6, 0, 0, 0];
    /* [hi, lo] 는 나이(백만 년 전). 그 사이에 결층 [s, s-d] 를 빼고 쌓인 시간 */
    function dep(hi, lo, s, d) { return Math.max(0, hi - lo) - Math.max(0, Math.min(hi, s) - Math.max(lo, s - d)); }
    function hx(t) { return st.a1 * dep(T0, t, st.s1, st.d1); }
    function hy(t) { return Y0 + st.a2 * dep(T0, Math.max(t, st.tc), st.s2, st.d2) + (t < st.tc ? st.b2 * dep(st.tc, t, st.s2, st.d2) : 0); }
    function inGap(t, s, d) { return d > 0 && t < s - 1e-9 && t > s - d + 1e-9; }
    function model() {
      var H1 = hx(T1), H2 = hy(T1), pts = [], lost = 0;
      EV.forEach(function (e, i) {
        var x = hx(e.t), y = hy(e.t), yo = y;
        if (e.k === 'A' && (inGap(e.t, st.s1, st.d1) || inGap(e.t, st.s2, st.d2))) { lost++; return; }
        if (e.k === 'F') yo = y + st.l * st.u[i];
        if (e.k === 'L') yo = y - st.l * st.u[i];
        if (yo < 0 || yo > H2 + 1e-9) { lost++; return; }
        pts.push({ e: e, x: x, y: y, yo: yo });
      });
      var br = [T0, T1, st.tc, st.s1, st.s1 - st.d1, st.s2, st.s2 - st.d2].filter(function (t) { return t <= T0 && t >= T1; }).sort(function (a, b) { return b - a; });
      var line = br.map(function (t) { return [hx(t), hy(t)]; });
      var both = Math.max(0, Math.min(st.s1, st.s2) - Math.max(st.s1 - st.d1, st.s2 - st.d2));
      return { H1: H1, H2: H2, pts: pts, lost: lost, line: line, both: both, only1: st.d1 - both, only2: st.d2 - both };
    }
    this._core = { st: st, hx: hx, hy: hy, model: model };
    var id = 'mj-graphic-correlation-';
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '왼쪽에 두 단면의 주상도, 오른쪽에 1 단면의 높이를 가로축, 2 단면의 높이를 세로축으로 한 도표가 있다. 사건은 최하 산출 세모, 최상 산출 동그라미, 화산재 네모로 찍고 참 대비선을 실선으로 긋는다.' });
    var ctx = cv.ctx;
    var rS = api.readout('기울기 '), r2 = api.readout('수평 구간 '), r1 = api.readout('수직 구간 '), rB = api.readout('함께 빈 동안 '), rL = api.readout('찍지 못한 사건 ');
    function man(d) { return d > 0 ? Math.round(d * 100) + '만 년' : '없음'; }
    function ago(t) { return Math.round(t * 100) + '만 년 전'; }
    function sl(k, label, min, max, step, fmt) { api.slider({ id: id + k, label: label, min: min, max: max, step: step, value: st[k], format: fmt, onInput: function (v) { st[k] = v; draw(); } }); }
    var rate = function (v) { return v + ' m/백만 년'; };
    sl('a1', '1 단면의 속도 a₁', 5, 50, 1, rate); sl('a2', '2 단면의 처음 속도 a₂', 5, 50, 1, rate); sl('b2', '2 단면의 바뀐 뒤 속도', 5, 50, 1, rate);
    /* 나이 막대는 왼쪽이 오래된 쪽이 되도록 -t 로 받는다 */
    function slT(k, label, old, young) { api.slider({ id: id + k, label: label, min: -old, max: -young, step: 0.1, value: -st[k], format: function (v) { return ago(-v); }, onInput: function (v) { st[k] = Math.round(-v * 100) / 100; draw(); } }); }
    slT('tc', '2 단면의 속도가 바뀌는 때', 87.5, 83.5);
    slT('s1', '1 단면 결층의 시작', 87.5, 85); sl('d1', '1 단면 결층의 길이', 0, 2, 0.1, man);
    slT('s2', '2 단면 결층의 시작', 87.5, 85); sl('d2', '2 단면 결층의 길이', 0, 2, 0.1, man);
    sl('l', '화석이 든 자리의 평균 간격 ℓ', 0, 10, 0.5, function (v) { return v + ' m'; });
    api.button('참 대비선', function (b) { st.line = !st.line; b.setAttribute('aria-pressed', st.line); draw(); }, { toggle: true, pressed: true });
    api.button('화석 자리 다시 뽑기', function () { draws(); draw(); });

    function sym(t, k, x, y, r) {
      ctx.lineWidth = 1; ctx.strokeStyle = t.figInk; ctx.beginPath();
      if (k === 'F') { ctx.moveTo(x, y - r); ctx.lineTo(x + r, y + r * 0.75); ctx.lineTo(x - r, y + r * 0.75); ctx.closePath(); ctx.fillStyle = t.figAmber; }
      else if (k === 'L') { ctx.arc(x, y, r * 0.9, 0, 7); ctx.fillStyle = t.figGreen; }
      else { ctx.rect(x - r * 0.85, y - r * 0.85, r * 1.7, r * 1.7); ctx.fillStyle = t.figRed; }
      ctx.fill(); ctx.stroke();
    }
    function wavy(x0, x1, y) { ctx.beginPath(); for (var x = x0; x <= x1; x += 1.5) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, y + 2.5 * Math.sin((x - x0) / 2)); ctx.stroke(); }
    function seg(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function txt(s, x, y, al, col, b) { ctx.textAlign = al || 'left'; ctx.fillStyle = col; if (b) ctx.font = 'bold ' + ctx.font; ctx.fillText(s, x, y); if (b) ctx.font = ctx.font.replace(/bold |700 /, ''); }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, tall = w < 560, m = model();
      ctx.clearRect(0, 0, w, h); ctx.font = '12px ' + t.fontBody; ctx.textBaseline = 'alphabetic';
      var M = Math.ceil((Math.max(m.H1, m.H2) - 0.5) / 20) * 20, step = M > 160 ? 40 : 20;
      /* 주상도 */
      var top = 40, bot = tall ? h * 0.40 : h - 66, c1 = 40, cw = tall ? 58 : 46, c2 = tall ? w - cw - 40 : 170, k;
      var Yc = function (v) { return bot - v / M * (bot - top); };
      ctx.strokeStyle = t.figInk;
      for (k = 0; k <= M; k += step) { txt(String(k), c1 - 8, Yc(k) + 4, 'right', t.figInk); ctx.lineWidth = 1; ctx.strokeStyle = t.figInk; seg(c1 - 5, Yc(k), c1, Yc(k)); }
      ctx.strokeStyle = t.figLine; ctx.lineWidth = 0.9;
      m.pts.forEach(function (p) { seg(c1 + cw, Yc(p.x), c2, Yc(p.yo)); });
      [[c1, m.H1, st.d1, hx(st.s1), '1 단면'], [c2, m.H2, st.d2, hy(st.s2), '2 단면']].forEach(function (c) {
        ctx.fillStyle = t.figSoftBlue; ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.fillRect(c[0], Yc(c[1]), cw, bot - Yc(c[1])); ctx.strokeRect(c[0], Yc(c[1]), cw, bot - Yc(c[1]));
        if (c[2] > 0) { ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.4; wavy(c[0] - 6, c[0] + cw + 6, Yc(c[3])); }
        txt(c[4], c[0] + cw / 2, bot + 17, 'center', t.figInk, true);
      });
      m.pts.forEach(function (p) { sym(t, p.e.k, c1 + cw / 2, Yc(p.x), 5); sym(t, p.e.k, c2 + cw / 2, Yc(p.yo), 5); });
      txt('높이 (m)', 4, 18, 'left', t.figInk);
      ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.4;
      txt('물결선 = 결층', tall ? w / 2 : (c1 + c2 + cw) / 2, tall ? 18 : bot + 36, 'center', t.figInk);
      /* 도표 */
      var gx0 = tall ? 50 : 300, gT = tall ? bot + 58 : 24, side = Math.min(w - gx0 - 14, (tall ? h - 74 : h - 66) - gT), gB = gT + side;
      var X = function (v) { return gx0 + v / M * side; }, Y = function (v) { return gB - v / M * side; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(gx0, gT, side, side);
      for (k = 0; k <= M; k += step) {
        ctx.strokeStyle = t.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]); seg(X(k), gT, X(k), gB); seg(gx0, Y(k), gx0 + side, Y(k)); ctx.setLineDash([]);
        txt(String(k), X(k), gB + 16, 'center', t.figInk); txt(String(k), gx0 - 6, Y(k) + 4, 'right', t.figInk);
      }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; seg(gx0, gB, gx0 + side, gB); seg(gx0, gB, gx0, gT);
      txt('1 단면의 높이 (m) →', gx0 + side / 2, gB + 33, 'center', t.figInk); txt('2 단면의 높이 (m) ↑', gx0, gT - 8, 'left', t.figInk);
      if (st.line) {
        ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
        m.line.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); ctx.stroke();
      }
      m.pts.forEach(function (p) {
        if (st.line && Math.abs(p.yo - p.y) > 0.01) { ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); seg(X(p.x), Y(p.y), X(p.x), Y(p.yo)); ctx.setLineDash([]); }
        sym(t, p.e.k, X(p.x), Y(p.yo), 6);
      });
      /* 범례 */
      var ly = h - 8, lx = tall ? 14 : gx0, gap = tall ? (w - 20) / 3 : 112;
      [['F', '최하 산출'], ['L', '최상 산출'], ['A', '화산재']].forEach(function (q, i) { sym(t, q[0], lx + i * gap + 6, ly - 4, 5); txt(q[1], lx + i * gap + 17, ly, 'left', t.figInk); });
      /* 읽을 거리 */
      var s1 = st.a2 / st.a1, s2 = st.b2 / st.a1;
      rS.set(Math.abs(s1 - s2) < 1e-9 ? s1.toFixed(2) : s1.toFixed(2) + ' → ' + s2.toFixed(2));
      r2.set(m.only2 > 0.001 ? '2 단면(세로축)만 빈 동안 ' + man(m.only2) + ', 가로 길이 ' + (m.only2 * st.a1).toFixed(0) + ' m' : '없음');
      var vlen = 0; for (k = 1; k < m.line.length; k++) if (Math.abs(m.line[k][0] - m.line[k - 1][0]) < 1e-9) vlen += m.line[k][1] - m.line[k - 1][1];
      r1.set(m.only1 > 0.001 ? '1 단면(가로축)만 빈 동안 ' + man(m.only1) + ', 세로 길이 ' + vlen.toFixed(0) + ' m' : '없음');
      rB.set(m.both > 0.001 ? man(m.both) + ' — 선에 흔적이 없다' : '없음');
      rL.set(m.lost + '개' + (m.lost ? '(결층에 든 화산재, 단면 밖으로 벗어난 화석)' : ''));
    }
    api.onResize(draw); draw();
  }
});
