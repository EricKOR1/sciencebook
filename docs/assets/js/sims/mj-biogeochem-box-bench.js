/* 생태학 7 ① ⑪ 생지화학 상자 모형 실험대: 대기·식생·낙엽·토양 네 상자를 선형 구획 모형으로 묶고
   GPP·식물 호흡 비율·낙엽 생산률·분해 상수 k1/k2·용탈률을 바꾸며 저장량의 시간 변화, 각 상자의 체류 시간,
   그리고 질량 수지가 닫히는지를 함께 보여 준다. 산불·벌채·온난화 단추로 교란을 걸고 회복 곡선을 본다. */
Sims.register('mj-biogeochem-box-bench', {
  title: '생지화학 상자 모형 실험대 — 저장고, 체류 시간, 그리고 수지',
  caption: '슬라이더로 유량과 분해 상수를 바꾸면 네 상자(대기·식생·낙엽·토양)가 새 정상 상태로 옮겨 간다. 상자 안의 작은 글씨가 그때그때 계산한 체류 시간(저장고 ÷ 유출량)이고, 아래 표시등은 들어온 양과 나간 양, 쌓인 양이 맞아떨어지는지를 검사한다. 「산불」은 식생의 80 %를 낙엽으로 떨구고 20 %를 태워 대기로 보내며, 「벌채」는 식생을 모두 낙엽으로 옮기고, 「온난화」는 두 분해 상수를 20 % 키운다. 교란 뒤 식생은 몇 해, 토양은 몇십~몇백 해가 걸리는 것을 확인해 보자. 「전 지구 값」은 ⑪ 표의 자연 상태, 「토양 두 구획」은 활동 A의 값이다. 가정: 모든 유출이 저장고에 비례하는 선형 구획 모형이고, 식물 호흡은 고정한 탄소에서 바로 떼어 낸다(그래서 식생 상자로 들어가는 것은 NPP다). 대기 상자에는 체류 시간 대신 처음과의 차이를 적었다 — 이 실험대에는 바다 상자가 없어 대기가 쓰는 통로를 다 세지 못하기 때문이다. 적분은 4차 룽게–쿠타, 시간 간격 0.01년.',
  init: function (api) {
    var PRESETS = {
      base: { name: '실험용 기본값', unit: 'Pg C', G: 150, fr: 0.45, kv: 0.12, k1: 0.80, h: 0.40, k2: 0.030, lam: 0.004, A0: 700, span: 160 },
      global: { name: '전 지구 자연 상태 (⑪)', unit: 'Pg C', G: 120, fr: 0.50, kv: 0.110, k1: 1.00, h: 1.00, k2: 0.040, lam: 0.000, A0: 590, span: 160 },
      soil: { name: '토양 두 구획 (활동 A)', unit: 'g C/m²', G: 600, fr: 0.50, kv: 0.50, k1: 1.00, h: 0.20, k2: 0.010, lam: 0.000, A0: 4000, span: 400 },
    };
    var P = {}, st = { t: 0, A: 0, V: 0, L: 0, S: 0, leached: 0, burned: 0, total0: 0 };
    var hist = [], running = true, key = 'base';

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.95 : 0.62; },
      label: '네 상자의 저장량 변화와 상자별 체류 시간',
    });
    var ctx = cv.ctx;

    function slider(id, label, min, max, step, value, fmt, set) {
      return api.slider({
        id: 'mj-bgc-' + id, label: label, min: min, max: max, step: step, value: value,
        format: fmt, onInput: function (v) { set(v); draw(); readouts(); },
      });
    }
    var sG = slider('g', '총 1차 생산 GPP', 20, 800, 5, 150, function (v) { return v + ' / yr'; }, function (v) { P.G = v; });
    var sFr = slider('fr', '식물 호흡 비율', 0.1, 0.8, 0.01, 0.45, function (v) { return (v * 100).toFixed(0) + ' %'; }, function (v) { P.fr = v; });
    var sKv = slider('kv', '낙엽 생산률', 0.02, 0.6, 0.005, 0.12, function (v) { return v.toFixed(3) + ' / yr'; }, function (v) { P.kv = v; });
    var sK1 = slider('k1', '낙엽 분해 상수 k1', 0.05, 2.5, 0.05, 0.8, function (v) { return v.toFixed(2) + ' / yr'; }, function (v) { P.k1 = v; });
    var sK2 = slider('k2', '토양 분해 상수 k2', 0.002, 0.1, 0.002, 0.03, function (v) { return v.toFixed(3) + ' / yr'; }, function (v) { P.k2 = v; });
    var sLam = slider('lam', '토양 용탈률', 0, 0.02, 0.001, 0.004, function (v) { return v.toFixed(3) + ' / yr'; }, function (v) { P.lam = v; });

    var g1 = api.group();
    api.button('전 지구 값 (⑪)', function () { load('global'); }, { parent: g1 });
    api.button('토양 두 구획 (활동 A)', function () { load('soil'); }, { parent: g1 });
    api.button('처음으로', function () { load(key); }, { parent: g1 });
    var g2 = api.group();
    api.button('산불', function () { var b = st.V * 0.2; st.L += st.V * 0.8; st.A += b; st.burned += b; st.V = 0; mark('산불'); }, { parent: g2 });
    api.button('벌채', function () { st.L += st.V; st.V = 0; mark('벌채'); }, { parent: g2 });
    api.button('온난화 (k 20 % 증가)', function () {
      sK1.set(Math.min(2.5, Math.round(P.k1 * 1.2 * 20) / 20));
      sK2.set(Math.min(0.1, Math.round(P.k2 * 1.2 * 500) / 500));
      mark('온난화');
    }, { parent: g2 });

    var rSet = api.readout('설정 ');
    var rPool = api.readout('저장량 ');
    var rTau = api.readout('체류 시간 ');
    var rBal = api.readout('수지 점검 ');

    var events = [];
    function mark(lab) { events.push({ t: st.t, lab: lab }); draw(); readouts(); }

    function load(k) {
      key = k;
      var p = PRESETS[k];
      P = { G: p.G, fr: p.fr, kv: p.kv, k1: p.k1, h: p.h, k2: p.k2, lam: p.lam, unit: p.unit, span: p.span, name: p.name };
      sG.set(p.G); sFr.set(p.fr); sKv.set(p.kv); sK1.set(p.k1); sK2.set(p.k2); sLam.set(p.lam);
      st = { t: 0, A: p.A0, V: 0, L: 0, S: 0, leached: 0, burned: 0 };
      st.total0 = st.A;
      hist = [[0, 0, 0, 0, st.A]];
      events = [];
      running = true;
      draw(); readouts();
    }

    function deriv(y) {
      var A = y[0], V = y[1], L = y[2], S = y[3];
      var npp = (1 - P.fr) * P.G;          // 식생으로 들어가는 몫
      var lf = P.kv * V;                    // 낙엽 생산
      var dL = P.k1 * L;                    // 낙엽 분해
      var dS = P.k2 * S;                    // 토양 호흡
      var le = P.lam * S;                   // 용탈
      return [-npp + (1 - P.h) * dL + dS, npp - lf, lf - dL, P.h * dL - dS - le, le];
    }
    function step(h) {
      var y = [st.A, st.V, st.L, st.S, st.leached];
      function add(a, b, f) { return [a[0] + b[0] * f, a[1] + b[1] * f, a[2] + b[2] * f, a[3] + b[3] * f, a[4] + b[4] * f]; }
      var k1 = deriv(y), k2 = deriv(add(y, k1, h / 2)), k3 = deriv(add(y, k2, h / 2)), k4 = deriv(add(y, k3, h));
      for (var i = 0; i < 5; i++) y[i] += h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      st.A = y[0]; st.V = Math.max(y[1], 0); st.L = Math.max(y[2], 0); st.S = Math.max(y[3], 0); st.leached = y[4];
      st.t += h;
    }
    var acc = 0;
    api.loop(function (dt) {
      if (!running || dt <= 0) return;
      var yrs = Math.min(dt, 0.1) * (P.span / 18);
      var n = Math.max(1, Math.ceil(yrs / 0.01));
      for (var i = 0; i < n; i++) {
        step(yrs / n);
        acc += yrs / n;
        if (acc >= P.span / 320) { acc = 0; hist.push([st.t, st.V, st.L, st.S, st.A]); }
      }
      if (st.t >= P.span) { st.t = P.span; running = false; }
      draw(); readouts();
    });

    function ss() {
      var npp = (1 - P.fr) * P.G;
      var V = npp / P.kv, L = npp / P.k1, S = P.h * npp / (P.k2 + P.lam);
      return { V: V, L: L, S: S };
    }
    function taus() {
      var npp = (1 - P.fr) * P.G;
      return {
        V: st.V > 1e-9 ? st.V / (P.kv * st.V) : 1 / P.kv,
        L: 1 / P.k1,
        S: 1 / (P.k2 + P.lam),
      };
    }
    function fnum(v) {
      var a = Math.abs(v);
      if (a === 0) return '0';
      if (a >= 1000) return v.toFixed(0);
      if (a >= 100) return v.toFixed(0);
      if (a >= 10) return v.toFixed(1);
      if (a >= 1) return v.toFixed(2);
      return v.toFixed(3);
    }
    function ftau(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2); }

    function readouts() {
      var T = taus(), e = ss();
      rSet.set(P.name + ' · 단위 ' + P.unit + ' · 부식화 비율 ' + (P.h * 100).toFixed(0) + ' % · 경과 ' + st.t.toFixed(1) + '년');
      rPool.set('대기 ' + fnum(st.A) + ' / 식생 ' + fnum(st.V) + ' / 낙엽 ' + fnum(st.L) + ' / 토양 ' + fnum(st.S)
        + '   (정상 상태: 식생 ' + fnum(e.V) + ', 낙엽 ' + fnum(e.L) + ', 토양 ' + fnum(e.S) + ')');
      rTau.set('식생 ' + ftau(T.V) + '년 · 낙엽 ' + ftau(T.L) + '년 · 토양 ' + ftau(T.S) + '년 (저장고 ÷ 유출량)');
      var tot = st.A + st.V + st.L + st.S + st.leached;
      var err = Math.abs(tot - st.total0) / Math.max(st.total0, 1e-9);
      rBal.set((err < 1e-6 ? '닫힘 — ' : '어긋남! — ') + '전체 ' + fnum(tot) + ' (처음 ' + fnum(st.total0)
        + ', 용탈로 계 밖에 쌓인 몫 ' + fnum(st.leached) + ') · 상대 오차 ' + err.toExponential(1));
    }

    function layout(w, h) {
      if (w < 620) return { d: { x: 8, y: 4, w: w - 16, h: h * 0.54 }, g: { x: 62, y: h * 0.62, w: w - 90, h: h * 0.30 } };
      return { d: { x: 6, y: 6, w: w * 0.50, h: h - 14 }, g: { x: w * 0.50 + 80, y: 16, w: w * 0.50 - 104, h: h - 72 } };
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }
    function arrow(x1, y1, x2, y2, col, wd) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wd;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1), s = 5 + wd;
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4));
      ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4));
      ctx.closePath(); ctx.fill();
    }

    function drawDiagram(T, R) {
      var tau = taus();
      var npp = (1 - P.fr) * P.G, lf = P.kv * st.V, dL = P.k1 * st.L, dS = P.k2 * st.S, le = P.lam * st.S;
      var mx = Math.max(P.G, npp, lf, dL, dS, 1e-9);
      function wd(f) { return 1.2 + 4.2 * Math.sqrt(Math.max(f, 0) / mx); }
      var bw = Math.min(R.w - 120, 230), cx = R.x + R.w / 2;
      var avail = Math.max(R.h - 84, 150);
      var bh = Math.max(26, Math.min(48, (avail - 24) / 4));
      var rows = [0, 1, 2, 3].map(function (i) { return R.y + 6 + i * (avail - bh) / 3; });
      var boxes = [
        { t: '대기', v: st.A, tau: null, c: T.figTeal, s: T.figSoftTeal, note: '처음보다 ' + (st.A - st.total0 >= 0 ? '+' : '\u2212') + fnum(Math.abs(st.A - st.total0)) },
        { t: '식생', v: st.V, tau: tau.V, c: T.figGreen, s: T.figSoftGreen, note: '' },
        { t: '낙엽', v: st.L, tau: tau.L, c: T.figAmber, s: T.figSoftAmber, note: '' },
        { t: '토양', v: st.S, tau: tau.S, c: T.figViolet, s: T.figSoftViolet, note: '' },
      ];
      boxes.forEach(function (b, i) {
        var x = cx - bw / 2, y = rows[i];
        ctx.fillStyle = b.s; roundRect(x, y, bw, bh, 6); ctx.fill();
        ctx.strokeStyle = b.c; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(b.t, x + 10, y + bh * 0.33);
        ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(fnum(b.v), x + bw - 10, y + bh * 0.33);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(b.tau === null ? b.note : '체류 시간 ' + ftau(b.tau) + '년', x + 10, y + bh * 0.72);
      });
      // 화살표
      var lx = cx - bw / 2 - 16, rx = cx + bw / 2 + 16;
      function down(i, j, f, lab, col) {
        var y1 = rows[i] + bh + 2, y2 = rows[j] - 4;
        arrow(cx - 26, y1, cx - 26, y2, col, wd(f));
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(lab + ' ' + fnum(f), cx - 20, (y1 + y2) / 2);
      }
      down(0, 1, npp, 'NPP', T.figGreen);
      down(1, 2, lf, '낙엽', T.figAmber);
      down(2, 3, P.h * dL, '부식화', T.figViolet);
      // 되돌아가는 호흡(오른쪽 바깥)
      function up(i, f, lab, col, off) {
        var y1 = rows[i] + bh / 2, y0 = rows[0] + bh / 2;
        ctx.strokeStyle = col; ctx.lineWidth = wd(f);
        ctx.beginPath(); ctx.moveTo(cx + bw / 2, y1); ctx.lineTo(rx + off, y1); ctx.lineTo(rx + off, y0); ctx.stroke();
        arrow(rx + off, y0, cx + bw / 2 + 2, y0, col, wd(f));
        ctx.save(); ctx.translate(rx + off + 9, (y1 + y0) / 2); ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(lab + ' ' + fnum(f), 0, 0); ctx.restore();
      }
      up(2, (1 - P.h) * dL, '낙엽 호흡', T.figAmber, 2);
      up(3, dS, '토양 호흡', T.figViolet, 22);
      // 용탈(아래로 계 밖)
      var ly = rows[3] + bh;
      arrow(cx - 40, ly + 2, cx - 40, ly + 24, T.figMuted, Math.max(wd(le), 1));
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('용탈 ' + fnum(le) + ' — 계 밖으로', cx - 32, ly + 16);
      // 식물 호흡 메모
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('GPP ' + fnum(P.G) + ' · 식물 호흡 ' + fnum(P.fr * P.G) + ' → 바로 대기로 되돌아감', cx, R.y + R.h - 4);
      // 수지 표시등
      var tot = st.A + st.V + st.L + st.S + st.leached;
      var ok = Math.abs(tot - st.total0) / Math.max(st.total0, 1e-9) < 1e-6;
      ctx.beginPath(); ctx.arc(R.x + 10, R.y + R.h - 9, 6, 0, 2 * Math.PI);
      ctx.fillStyle = ok ? T.figGreen : T.figRed; ctx.fill();
    }

    function drawGraph(T, R) {
      var span = P.span;
      var mx = 1;
      hist.forEach(function (p) { mx = Math.max(mx, p[1], p[2], p[3]); });
      var e = ss(); mx = Math.max(mx, e.V, e.L, e.S) * 1.1;
      var p10 = Math.pow(10, Math.floor(Math.log10(mx))), r = mx / p10;
      var top = (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p10;
      function X(t) { return R.x + t / span * R.w; }
      function Y(v) { return R.y + R.h - v / top * R.h; }
      ctx.fillStyle = T.figPaper; ctx.fillRect(R.x, R.y, R.w, R.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      var i;
      for (i = 1; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(R.x, Y(top * i / 4)); ctx.lineTo(R.x + R.w, Y(top * i / 4)); ctx.stroke(); }
      for (i = 1; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(X(span * i / 4), R.y); ctx.lineTo(X(span * i / 4), R.y + R.h); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (i = 0; i <= 4; i++) ctx.fillText(fnum(top * i / 4), R.x - 5, Y(top * i / 4));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (i = 0; i <= 4; i++) ctx.fillText((span * i / 4).toFixed(0), X(span * i / 4), R.y + R.h + 4);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('시간 (년)', R.x + R.w / 2, R.y + R.h + 20);
      ctx.save(); ctx.translate(R.x - 54, R.y + R.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('저장량 (' + P.unit + ')', 0, 0); ctx.restore();
      // 정상 상태 선
      [[e.V, T.figGreen], [e.L, T.figAmber], [e.S, T.figViolet]].forEach(function (q) {
        if (q[0] > top) return;
        ctx.strokeStyle = q[1]; ctx.globalAlpha = 0.45; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(R.x, Y(q[0])); ctx.lineTo(R.x + R.w, Y(q[0])); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      });
      // 교란 표시
      events.forEach(function (ev, ei) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(X(ev.t), R.y); ctx.lineTo(X(ev.t), R.y + R.h); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(ev.lab, X(ev.t) + 3, R.y + 3 + (ei % 3) * 14);
      });
      // 곡선
      [[1, T.figGreen, '식생'], [2, T.figAmber, '낙엽'], [3, T.figViolet, '토양']].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.2; ctx.beginPath();
        hist.forEach(function (p, j) { var x = X(p[0]), y = Y(p[q[0]]); if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.stroke();
      });
      var lx = R.x + 8, ly = R.y + R.h - 46;
      [['식생', T.figGreen], ['낙엽', T.figAmber], ['토양', T.figViolet]].forEach(function (q, j) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(lx, ly + j * 15); ctx.lineTo(lx + 20, ly + j * 15); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(q[0], lx + 25, ly + j * 15);
      });
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var L = layout(w, h);
      drawDiagram(T, L.d);
      drawGraph(T, L.g);
    }
    api.onResize(draw);
    api.onTheme(draw);
    load('base');
    if (api.reduced) { running = false; for (var i = 0; i < 4000; i++) { step(P.span / 4000); if (i % 12 === 0) hist.push([st.t, st.V, st.L, st.S, st.A]); } draw(); readouts(); }
  },
});
