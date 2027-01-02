/* 지구화학 2 ⑩: 철의 Eh–pH 도표 긋기 — 화학종마다 철 1 mol 의 깁스 에너지를 pH·Eh 의 일차식으로 적고, 가장 작은 화학종의 영역을 반평면으로 잘라 그린다. 선은 저절로 만나는 점에서 끊긴다 */
Sims.register('mj-fe-eh-ph-bench', {
  title: '철의 Eh–pH 도표 긋기',
  caption: '도표 위의 점을 끌거나 막대로 pH 와 Eh 를 바꾸면 그 자리에서 가장 안정한 화학종과 pe, 산소 퓨가시티가 나온다. 녹은 철의 활동도를 바꾸면 어떤 선은 옮겨 가고 어떤 선은 제자리에 남는다. ' +
    '선에 붙은 기호는 예제 10 의 표와 같다. 활동도가 10⁻⁶ 이 아닐 때 보이는 점선은 10⁻⁶ 의 경계이다. 고체를 갓 가라앉은 수산화물로 바꾸면 무기화학 6 의 도표가 된다. ' +
    '가정: 25 ℃, 1 bar, 모든 짝이 평형이고 탄산과 황은 없으며, 고른 고체 말고 다른 고체는 넣지 않았다. 도표에는 시간축이 없어 얼마나 빨리 바뀌는지는 말하지 않는다.',
  init: function (api) {
    var F = 96485, k = 0.05916, s = F * k, GW = -237100;
    /* 철 1 mol 마다: g = g0 + na·s·log a − h·s·pH − e·F·Eh (J) */
    var SP = {
      fe: { n: '금속 철', f: 'Fe', g0: 0, na: 0, h: 0, e: 0, fill: 'figPaper' },
      f2: { n: 'Fe²⁺', f: '', g0: -86300, na: 1, h: 0, e: 2, fill: 'figSoftTeal' },
      f3: { n: 'Fe³⁺', f: '', g0: -11900, na: 1, h: 0, e: 3, fill: 'figSoftAmber' },
      mt: { n: '자철석', f: 'Fe₃O₄', g0: (-1015400 - 4 * GW) / 3, na: 0, h: 8 / 3, e: 8 / 3, fill: 'figSoftViolet' },
      hm: { n: '적철석', f: 'Fe₂O₃', g0: (-742200 - 3 * GW) / 2, na: 0, h: 3, e: 3, fill: 'figSoftRed' },
      o3: { n: '수산화 철(III)', f: 'Fe(OH)₃', g0: -86300 + 1.008 * F, na: 0, h: 3, e: 3, fill: 'figSoftRed' },
      o2: { n: '수산화 철(II)', f: 'Fe(OH)₂', g0: -86300 + 13 * s, na: 0, h: 2, e: 2, fill: 'figSoftViolet' }
    };
    var SETS = { ox: ['f3', 'f2', 'hm', 'mt', 'fe'], hy: ['f3', 'f2', 'o3', 'o2', 'fe'] };
    var NAME = { 'f3-f2': '㉠', 'f3-hm': '㉡', 'f2-hm': '㉢', 'hm-mt': '㉣', 'f2-mt': '㉤', 'f2-fe': '㉥', 'mt-fe': '㉦' };
    var XR = [0, 14], YR = [-1, 1.4];
    var st = { la: -6, set: 'ox', pH: 4.0, Eh: 0.20 };

    function coef(id, la) { var q = SP[id]; return [q.g0 + q.na * s * la, -q.h * s, -q.e * F]; }
    function g(id, pH, Eh, la) { var c = coef(id, la); return c[0] + c[1] * pH + c[2] * Eh; }
    function stable(pH, Eh, la, set) {
      var b = null, m = Infinity;
      SETS[set].forEach(function (id) { var v = g(id, pH, Eh, la); if (v < m) { m = v; b = id; } });
      return b;
    }
    /* 영역 다각형: 틀(직사각형)을 g_i ≤ g_j 인 반평면으로 차례로 자른다. 변마다 이웃 화학종을 적어 둔다 */
    function region(id, la, set) {
      var P = [[XR[0], YR[0], ''], [XR[1], YR[0], ''], [XR[1], YR[1], ''], [XR[0], YR[1], '']];   /* 셋째 값 = 이 꼭짓점에서 다음으로 가는 변의 이름 */
      var a = coef(id, la);
      SETS[set].forEach(function (o) {
        if (o === id || !P.length) return;
        var b = coef(o, la), out = [], i, n = P.length;
        var d = function (p) { return (a[0] - b[0]) + (a[1] - b[1]) * p[0] + (a[2] - b[2]) * p[1]; };
        for (i = 0; i < n; i++) {
          var p = P[i], q = P[(i + 1) % n], dp = d(p), dq = d(q), t;
          if (dp <= 0) out.push(p);
          if ((dp <= 0) !== (dq <= 0)) {
            t = dp / (dp - dq);
            out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]), dp <= 0 ? o : p[2]]);
          }
        }
        P = out;
      });
      return P;
    }
    function edges(la, set) {
      var E = [], ids = SETS[set];
      ids.forEach(function (id, i) {
        var P = region(id, la, set);
        P.forEach(function (p, j) {
          if (p[2] && ids.indexOf(p[2]) > i) { var q = P[(j + 1) % P.length]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6) E.push({ k: id + '-' + p[2], a: p, b: q }); }
        });
      });
      return E;
    }
    /* 고체 하나와 Fe²⁺ 의 경계 */
    function ehBound(pH, la, sol) { var a = coef(sol, la), b = coef('f2', la); return -((a[0] - b[0]) + (a[1] - b[1]) * pH) / (a[2] - b[2]); }
    /* 고체마다 평형인 Fe²⁺ 의 log a 를 셈해 가장 작은 것(그 자리에서 가장 안정한 고체)을 돌려준다 */
    function laEq(pH, Eh, set) {
      var m = Infinity, b = null;
      SETS[set].forEach(function (id) { if (SP[id].na) return; var v = (g(id, pH, Eh, 0) - g('f2', pH, Eh, 0)) / s; if (v < m) { m = v; b = id; } });
      return { la: m, id: b };
    }
    function triple(la, set) {      /* 산화된 고체·환원된 고체·Fe²⁺ */
      var ox = coef(set === 'ox' ? 'hm' : 'o3', la), rd = coef(set === 'ox' ? 'mt' : 'o2', la), f2 = coef('f2', la);
      var a1 = ox[1] - f2[1], b1 = ox[2] - f2[2], c1 = f2[0] - ox[0], a2 = rd[1] - f2[1], b2 = rd[2] - f2[2], c2 = f2[0] - rd[0];
      var D = a1 * b2 - a2 * b1; return [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D];
    }
    function sgn(v, n) { var r = v.toFixed(n); if (+r === 0) r = (0).toFixed(n); return (+r > 0 ? '+' : '') + r.replace('-', '−'); }
    function mns(v, n) { return v.toFixed(n).replace('-', '−'); }
    function supn(n) { return String(n).replace(/[-0-9]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.12 : 0.62; },
      label: '가로축 pH 0~14, 세로축 Eh −1.0~+1.4 V(위가 산화)인 철–물 계의 도표. 화학종마다 영역이 나뉘고, 파선은 물이 버티는 띠의 두 끝, 고리가 달린 점은 지금 고른 물이다'
    });
    var ctx = cv.ctx;
    var rS = api.readout('가장 안정한 화학종 '), rP = api.readout('pe '), rO = api.readout('log f(O₂) '), rA = api.readout('평형인 Fe²⁺ 의 log a '), rB = api.readout('pH 7 에서 Fe²⁺ 영역의 위쪽 경계 '), rT = api.readout('세 선이 만나는 점 ');

    api.slider({ id: 'mj-fe-eh-ph-bench-la', label: '녹은 철의 활동도', min: -8, max: -2, step: 1, value: st.la, format: function (v) { return '10' + supn(v); }, onInput: function (v) { st.la = v; draw(); } });
    var sP = api.slider({ id: 'mj-fe-eh-ph-bench-ph', label: '점의 pH', min: 0, max: 14, step: 0.1, value: st.pH, format: function (v) { return (+v).toFixed(1); }, onInput: function (v) { st.pH = v; draw(); } });
    var sE = api.slider({ id: 'mj-fe-eh-ph-bench-eh', label: '점의 Eh', min: -1, max: 1.4, step: 0.01, value: st.Eh, format: function (v) { return sgn(+v, 2) + ' V'; }, onInput: function (v) { st.Eh = v; draw(); } });
    var gr = api.group();
    var b1 = api.button('적철석·자철석', function () { pick('ox'); }, { toggle: true, pressed: true, parent: gr });
    var b2 = api.button('갓 가라앉은 수산화물', function () { pick('hy'); }, { toggle: true, parent: gr });
    function pick(v) { st.set = v; b1.setAttribute('aria-pressed', v === 'ox' ? 'true' : 'false'); b2.setAttribute('aria-pressed', v === 'hy' ? 'true' : 'false'); draw(); }

    var box = { x0: 46, y0: 12, x1: 100, y1: 100 };
    function X(v) { return box.x0 + (v - XR[0]) / (XR[1] - XR[0]) * (box.x1 - box.x0); }
    function Y(v) { return box.y1 - (v - YR[0]) / (YR[1] - YR[0]) * (box.y1 - box.y0); }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var drag = false;
    function move(e) {
      var r = cv.canvas.getBoundingClientRect();
      var pH = clamp((e.clientX - r.left - box.x0) / (box.x1 - box.x0) * 14, 0, 14), Eh = clamp(YR[1] - (e.clientY - r.top - box.y0) / (box.y1 - box.y0) * 2.4, YR[0], YR[1]);
      sP.set(Math.round(pH * 10) / 10); sE.set(Math.round(Eh * 100) / 100);
    }
    cv.canvas.style.touchAction = 'pan-y'; cv.canvas.style.cursor = 'crosshair';
    cv.canvas.addEventListener('pointerdown', function (e) { drag = true; if (cv.canvas.setPointerCapture) try { cv.canvas.setPointerCapture(e.pointerId); } catch (x) { /* 없는 포인터 */ } move(e); });
    cv.canvas.addEventListener('pointermove', function (e) { if (drag) move(e); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.canvas.addEventListener(n, function () { drag = false; }); });

    function label(t, x, y, font, col, halo) { ctx.font = font; ctx.lineJoin = 'round'; ctx.strokeStyle = halo; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y); }
    function centroid(P) {
      var A = 0, cx = 0, cy = 0, i, p, q, c;
      for (i = 0; i < P.length; i++) { p = P[i]; q = P[(i + 1) % P.length]; c = p[0] * q[1] - q[0] * p[1]; A += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; }
      return A ? [cx / (3 * A), cy / (3 * A), Math.abs(A / 2)] : [0, 0, 0];
    }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, nar = w < 560, fb = t.fontBody;
      box.x0 = nar ? 44 : 54; box.x1 = w - 10; box.y0 = 10; box.y1 = h - 42;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = t.figPanel; ctx.fillRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
      var ids = SETS[st.set], regs = {};
      ids.forEach(function (id) {
        var P = regs[id] = region(id, st.la, st.set); if (!P.length) return;
        ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); ctx.closePath(); ctx.fillStyle = t[SP[id].fill]; ctx.fill();
      });
      /* 물의 띠 밖: 빗금 */
      ctx.save(); ctx.beginPath();
      ctx.moveTo(X(0), Y(1.4)); ctx.lineTo(X(14), Y(1.4)); ctx.lineTo(X(14), Y(1.229 - 14 * k)); ctx.lineTo(X(0), Y(1.229)); ctx.closePath();
      ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(14), Y(-14 * k)); ctx.lineTo(X(14), Y(-1)); ctx.lineTo(X(0), Y(-1)); ctx.closePath(); ctx.clip();
      ctx.strokeStyle = t.figLine; ctx.lineWidth = 0.8; ctx.globalAlpha = 0.6; ctx.beginPath();
      for (var i = -h; i < w; i += 11) { ctx.moveTo(i, h); ctx.lineTo(i + h, 0); } ctx.stroke(); ctx.restore();
      /* 물의 두 끝 */
      ctx.strokeStyle = t.figBlue; ctx.lineWidth = 1.7; ctx.setLineDash([8, 5]); ctx.beginPath();
      ctx.moveTo(X(0), Y(1.229)); ctx.lineTo(X(14), Y(1.229 - 14 * k)); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(14), Y(-14 * k)); ctx.stroke();
      /* 10⁻⁶ 의 경계 */
      if (st.la !== -6) {
        ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1.3; ctx.setLineDash([2, 4]); ctx.beginPath();
        edges(-6, st.set).forEach(function (e) { ctx.moveTo(X(e.a[0]), Y(e.a[1])); ctx.lineTo(X(e.b[0]), Y(e.b[1])); }); ctx.stroke();
      }
      ctx.setLineDash([]);
      var E = edges(st.la, st.set);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath();
      E.forEach(function (e) { ctx.moveTo(X(e.a[0]), Y(e.a[1])); ctx.lineTo(X(e.b[0]), Y(e.b[1])); }); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (st.set === 'ox') E.forEach(function (e) {
        var n = NAME[e.k]; if (!n) return;
        var f = e.k === 'mt-fe' ? 0.6 : e.k === 'hm-mt' ? 0.86 : (e.k === 'f3-hm' ? 0.75 : 0.5), a = e.a[0] <= e.b[0] ? e.a : e.b, b = a === e.a ? e.b : e.a;
        if (e.k === 'f3-hm') { a = e.a[1] < e.b[1] ? e.a : e.b; b = a === e.a ? e.b : e.a; }
        label(n, X(a[0] + (b[0] - a[0]) * f) + (e.k === 'f3-hm' ? 12 : e.k === 'f2-mt' ? 12 : 0), Y(a[1] + (b[1] - a[1]) * f) + (e.k === 'f3-hm' ? 0 : e.k === 'f3-f2' || e.k === 'mt-fe' ? 13 : -11), '13px ' + fb, t.figInk, t.figPanel);
      });
      /* 영역 이름 */
      ids.forEach(function (id) {
        var P = regs[id]; if (P.length < 3) return; var c = centroid(P), sp = SP[id], x = X(c[0]), y = Y(c[1]);
        if (c[2] < 0.12) return;
        if (id === 'mt' || id === 'o2') { x = X(12); y = Y((-12 * k * 2 + (id === 'mt' ? 0.127 : 0.177)) / 2); }
        if (id === 'fe') { x = X(4.4); y = Y(-0.86); }
        if (id === 'f3') { x = Math.max(x, X(0) + 17); y = Y(1.0); }
        if (id === 'hm' || id === 'o3') { x = X(9.4); y = Y(0.28); }
        if (id === 'f2') { x = X(Math.max(1.5, triple(st.la, st.set)[0] * 0.36)); y = Y(-0.33); }
        var big = id !== 'mt' && id !== 'o2' && id !== 'fe';
        label(sp.n + (sp.f && !nar ? ' ' + sp.f : ''), x, y, (big ? 'bold 14px ' : 'bold 12px ') + fb, t.figInk, t.figPanel);
      });
      if (!nar) label('물이 버티는 띠의 위쪽 끝', X(9.6), Y(1.229 - 9.6 * k) - 17, '12px ' + fb, t.figBlue, t.figPanel);
      if (!nar) label('아래쪽 끝', X(0.95), Y(-0.95 * k) + 15, '12px ' + fb, t.figBlue, t.figPanel);
      /* 축 */
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
      ctx.font = '12px ' + fb; ctx.fillStyle = t.figInk; ctx.textBaseline = 'top';
      for (var q = 0; q <= 14; q += 2) { ctx.beginPath(); ctx.moveTo(X(q), box.y1); ctx.lineTo(X(q), box.y1 + 4); ctx.stroke(); ctx.fillText(String(q), X(q), box.y1 + 7); }
      ctx.fillText('pH', (box.x0 + box.x1) / 2, box.y1 + 23);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [-1, -0.5, 0, 0.5, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(box.x0 - 4, Y(v)); ctx.lineTo(box.x0, Y(v)); ctx.stroke(); ctx.fillText(mns(v, 1), box.x0 - 6, Y(v)); });
      ctx.save(); ctx.translate(10, (box.y0 + box.y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('Eh (V) — 위가 산화', 0, 0); ctx.restore();
      /* 고른 점 */
      var px = X(st.pH), py = Y(st.Eh);
      ctx.beginPath(); ctx.arc(px, py, 6, 0, 6.2832); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, 11, 0, 6.2832); ctx.strokeStyle = t.figRed; ctx.lineWidth = 1.6; ctx.stroke();

      var pe = st.Eh / k, eq = laEq(st.pH, st.Eh, st.set), id = stable(st.pH, st.Eh, st.la, st.set), tr = triple(st.la, st.set), ox = st.set === 'ox' ? 'hm' : 'o3', rd = st.set === 'ox' ? 'mt' : 'o2';
      var sol = tr[0] >= 7 ? ox : rd;      /* pH 7 이 삼중점보다 염기성이면 Fe²⁺ 와 맞닿는 고체는 환원된 쪽이다 */
      var out = st.Eh > 1.229 - k * st.pH ? ' (물이 산소로 분해되는 곳)' : st.Eh < -k * st.pH ? ' (물이 수소로 분해되는 곳)' : '';
      rS.set(SP[id].n + (SP[id].f ? ' ' + SP[id].f : '') + out);
      rP.set(sgn(pe, 2)); rO.set(mns(4 * (pe + st.pH) - 83.1, 1)); rA.set(mns(eq.la, 1) + ' (고체는 ' + SP[eq.id].n + ')');
      rB.set(sgn(ehBound(7, st.la, sol), 3) + ' V (' + SP[sol].n + ')'); rT.set('pH ' + tr[0].toFixed(2) + ', ' + sgn(tr[1], 3) + ' V');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
