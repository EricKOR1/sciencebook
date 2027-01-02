/* 면역학 6 ⑧: CD4 분화 스위치 실험대 — 두 변수 상평면의 영점선·끌림 영역·안장점과 s_x 분기 도표 */
Sims.register('mj-cd4-fate-switch', {
  title: 'CD4 분화 스위치 실험대 — 두 변수 상평면과 이력 고리',
  caption: '원고 ⑧ 의 모형 그대로다. x 는 T-bet, y 는 GATA3 이고 ẋ = sₓ + a/(1 + yⁿ) − d·x, ẏ = s_y + a/(1 + xⁿ) − d·y 로 서로를 막는다. 왼쪽은 상평면으로, 빨간 곡선이 ẋ = 0 인 영점선, 파란 곡선이 ẏ = 0 인 영점선이며 교점이 고정점이다 — 야코비 행렬의 고윳값이 둘 다 음수이면 채운 ● 안정, 하나가 양수이면 빈 ○ 안장점으로 그린다. 바탕색은 그 점에서 출발한 해가 어느 안정점으로 가는지를 격자로 적분해 칠한 끌림 영역이다(상평면을 누르면 그 자리에서 궤적이 출발한다). 오른쪽 위는 x(t)·y(t) 이고 회색 띠는 자극을 준 구간 0 ≤ t ≤ T 다 — 띠가 끝나면 sₓ, s_y 가 0 으로 돌아간다. 오른쪽 아래는 sₓ 를 가로축으로 한 분기 도표로, 안정 가지는 채운 점, 불안정 가지는 빈 점이며 가지가 끊기는 두 자리가 올라갈 때와 내려올 때의 문턱이다(그 사이가 이력 고리다). ‘기록’ 을 누르면 그때의 sₓ 와 궤적이 다다른 x 가 분기 도표에 찍힌다(처음에는 빈 그래프). a 를 낮추면 고정점 세 개가 하나로 합쳐지는 것을, n = 1 로 두면 a 를 아무리 키워도 그런 일이 생기지 않는 것을 같은 화면에서 확인할 수 있다. 전사 인자의 양을 두 숫자로 줄이고 힐 꼴 억제와 1차 분해만 둔 아주 거친 모형이며, 실제 분화에는 더 많은 인자와 후성 유전적 고정이 끼어든다.',
  init: function (api) {
    var D = { a: 3.4, n: 2, sx: 0.18, sy: 0.2, T: 8, d: 1.0, x0: 1.2, y0: 1.6 };
    var st = { a: D.a, n: D.n, sx: D.sx, sy: D.sy, T: D.T, d: D.d };
    var p0 = { x: D.x0, y: D.y0 };
    var VMAX = 4;
    var traj = [], tnow = 0, TEND = 30, recs = [];
    var faceRect = null;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.2 : 0.62; },
      label: 'x-y 상평면의 영점선과 고정점과 끌림 영역, x(t)와 y(t)의 시간 곡선, s_x 를 가로축으로 한 분기 도표',
    });
    var ctx = cv.ctx;

    var rFix = api.readout('고정점: ');
    var rEig = api.readout('대칭점의 고윳값: ');
    var rEnd = api.readout('궤적이 다다른 곳: ');

    /* ── 조작 ── */
    var g0 = api.group();
    var bRun = api.button('멈춤', function (b) {
      if (loop.playing) { loop.pause(); b.textContent = '이어가기'; b.setAttribute('aria-pressed', 'true'); }
      else { loop.play(); b.textContent = '멈춤'; b.setAttribute('aria-pressed', 'false'); }
    }, { parent: g0, toggle: true });
    api.button('궤적 다시 그리기', function () { restart(); }, { parent: g0, primary: true });
    api.button('초기점 Th2 쪽', function () { p0 = { x: 0.6, y: 2.6 }; restart(); }, { parent: g0 });
    api.button('초기점 Th1 쪽', function () { p0 = { x: 2.6, y: 0.6 }; restart(); }, { parent: g0 });

    var g1 = api.group();
    api.button('기록', function () { record(); }, { parent: g1 });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g1 });
    api.button('상호 억제 낮추기', function () { sA.set(1.5); }, { parent: g1 });
    api.button('n = 1 로 두기', function () { sN.set(1); }, { parent: g1 });
    api.button('처음 설정으로', function () { restore(); }, { parent: g1 });

    var g2 = api.group();
    var sA = api.slider({ parent: g2, id: 'mj-cd4-fate-switch-a', label: '상호 억제의 세기 a',
      min: 1, max: 5, step: 0.02, value: st.a,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; refresh(); } });
    var sN = api.slider({ parent: g2, id: 'mj-cd4-fate-switch-n', label: '억제의 힐 계수 n',
      min: 1, max: 4, step: 1, value: st.n,
      format: function (v) { return String(v); }, onInput: function (v) { st.n = v; refresh(); } });
    var sD = api.slider({ parent: g2, id: 'mj-cd4-fate-switch-d', label: '분해 속도 d',
      min: 0.5, max: 2, step: 0.02, value: st.d,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; refresh(); } });
    var g3 = api.group();
    var sSx = api.slider({ parent: g3, id: 'mj-cd4-fate-switch-sx', label: 'Th1 쪽 자극 s\u2093',
      min: 0, max: 1, step: 0.01, value: st.sx,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sx = v; draw(); } });
    var sSy = api.slider({ parent: g3, id: 'mj-cd4-fate-switch-sy', label: 'Th2 쪽 자극 s_y',
      min: 0, max: 1, step: 0.01, value: st.sy,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sy = v; refresh(); } });
    var sT = api.slider({ parent: g3, id: 'mj-cd4-fate-switch-T', label: '자극의 지속 시간 T',
      min: 0, max: 30, step: 0.5, value: st.T,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.T = v; restart(); } });

    /* ── 모형 ── */
    function hill(v) { return st.a / (1 + Math.pow(v, st.n)); }
    function rhs(x, y, sx, sy) { return [sx + hill(y) - st.d * x, sy + hill(x) - st.d * y]; }

    // 자극이 꺼진 뒤(s = 0)의 고정점 — 상평면·분기 도표가 쓰는 기본 상태
    function fixPoints(sx, sy) {
      var hi = (Math.max(sx, sy) + st.a) / st.d + 0.2;
      var g = function (x) { return (sx + hill((sy + hill(x)) / st.d)) / st.d - x; };
      var out = [], NS = 600, prev = g(0), px = 0;
      for (var i = 1; i <= NS; i++) {
        var x = hi * i / NS, cur = g(x);
        if (prev === 0) out.push(px);
        else if (prev * cur < 0) {
          var lo = px, up = x;
          for (var k = 0; k < 60; k++) {
            var mid = (lo + up) / 2;
            if (g(lo) * g(mid) <= 0) up = mid; else lo = mid;
          }
          out.push((lo + up) / 2);
        }
        prev = cur; px = x;
      }
      return out.map(function (x) {
        var y = (sy + hill(x)) / st.d;
        var b = -st.a * st.n * Math.pow(y, st.n - 1) / Math.pow(1 + Math.pow(y, st.n), 2);
        var c = -st.a * st.n * Math.pow(x, st.n - 1) / Math.pow(1 + Math.pow(x, st.n), 2);
        var s = Math.sqrt(Math.max(b * c, 0));
        var l1 = -st.d + s, l2 = -st.d - s;
        return { x: x, y: y, l1: l1, l2: l2, stable: l1 < 0 && l2 < 0 };
      });
    }

    var FP = [], STAB = [], NG = 22, basin = null, bif = null, folds = [];
    function refresh() {
      FP = fixPoints(0, 0);
      STAB = FP.filter(function (p) { return p.stable; });
      basin = new Int8Array(NG * NG);
      for (var i = 0; i < NG; i++) {
        for (var j = 0; j < NG; j++) {
          basin[i * NG + j] = STAB.length >= 2 ? basinOf(VMAX * (i + 0.5) / NG, VMAX * (j + 0.5) / NG) : -1;
        }
      }
      bif = []; folds = [];
      var NB = 110, prevN = -1;
      for (var k = 0; k <= NB; k++) {
        var sv = k / NB;
        var pts = fixPoints(sv, st.sy);
        if (prevN >= 0 && pts.length !== prevN) folds.push(sv);
        prevN = pts.length;
        bif.push({ s: sv, pts: pts });
      }
      draw();
    }

    function basinOf(x, y) {
      if (STAB.length < 2) return -1;
      var h = 0.25;
      for (var i = 0; i < 90; i++) {
        var k1 = rhs(x, y, 0, 0);
        var k2 = rhs(x + h / 2 * k1[0], y + h / 2 * k1[1], 0, 0);
        var k3 = rhs(x + h / 2 * k2[0], y + h / 2 * k2[1], 0, 0);
        var k4 = rhs(x + h * k3[0], y + h * k3[1], 0, 0);
        x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
        y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        for (var j = 0; j < STAB.length; j++) {
          if (Math.abs(x - STAB[j].x) < 0.02 && Math.abs(y - STAB[j].y) < 0.02) return j;
        }
      }
      var best = -1, bd = 1e9;
      for (var q = 0; q < STAB.length; q++) {
        var dd = (x - STAB[q].x) * (x - STAB[q].x) + (y - STAB[q].y) * (y - STAB[q].y);
        if (dd < bd) { bd = dd; best = q; }
      }
      return best;
    }

    function restart() { traj = [{ x: p0.x, y: p0.y, t: 0 }]; tnow = 0; draw(); }
    function restore() {
      sA.set(D.a); sN.set(D.n); sD.set(D.d); sSx.set(D.sx); sSy.set(D.sy); sT.set(D.T);
      p0 = { x: D.x0, y: D.y0 }; refresh(); restart();
    }
    function record() {
      var last = traj.length ? traj[traj.length - 1] : { x: p0.x, y: p0.y };
      recs.push({ sx: st.sx, x: last.x });
      if (recs.length > 40) recs.shift();
      draw();
    }

    /* ── 그리기 ── */
    function layout(w, h) {
      var p = 6;
      if (w < 560) {
        var hh = (h - p * 2) / 3;
        return [[p, p, w - 2 * p, hh], [p, p + hh, w - 2 * p, hh], [p, p + 2 * hh, w - 2 * p, hh]];
      }
      var cw = (w - p * 2) * 0.52;
      return [[p, p, cw, h - 2 * p], [p + cw, p, w - 2 * p - cw, (h - 2 * p) / 2],
        [p + cw, p + (h - 2 * p) / 2, w - 2 * p - cw, (h - 2 * p) / 2]];
    }
    function title(T, r, s) {
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText(s, r[0] + 8, r[1] + 16); ctx.font = '12px ' + T.fontBody;
    }

    function panelPhase(T, r) {
      title(T, r, '\u2460 상평면 (자극을 끈 뒤) \u2014 눌러서 초기점 고르기');
      var x0 = r[0] + 44, y0 = r[1] + 26;
      var pw = r[2] - 62, ph = r[3] - 62;
      faceRect = { x0: x0, y0: y0, w: pw, h: ph };
      var X = function (v) { return x0 + pw * v / VMAX; };
      var Y = function (v) { return y0 + ph - ph * v / VMAX; };
      // 끌림 영역
      var cols = [T.figSoftBlue, T.figSoftRed, T.figSoftGreen];
      if (basin && STAB.length >= 2) {
        for (var i = 0; i < NG; i++) {
          for (var j = 0; j < NG; j++) {
            var b = basin[i * NG + j];
            if (b < 0) continue;
            ctx.fillStyle = cols[b % cols.length]; ctx.globalAlpha = 0.5;
            ctx.fillRect(X(VMAX * i / NG), Y(VMAX * (j + 1) / NG), pw / NG + 1, ph / NG + 1);
          }
        }
        ctx.globalAlpha = 1;
      }
      // 격자와 틀
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      for (var g = 1; g < 4; g++) {
        ctx.beginPath(); ctx.moveTo(X(g), y0); ctx.lineTo(X(g), y0 + ph); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x0, Y(g)); ctx.lineTo(x0 + pw, Y(g)); ctx.stroke();
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, pw, ph);
      // 영점선
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = T.figRed; ctx.beginPath();     // x 영점선: x = a/(1+y^n)/d
      for (var k = 0; k <= 200; k++) {
        var yy = VMAX * k / 200, xx = hill(yy) / st.d;
        if (k === 0) ctx.moveTo(X(xx), Y(yy)); else ctx.lineTo(X(xx), Y(yy));
      }
      ctx.stroke();
      ctx.strokeStyle = T.figBlue; ctx.beginPath();    // y 영점선
      for (var k2 = 0; k2 <= 200; k2++) {
        var xx2 = VMAX * k2 / 200, yy2 = hill(xx2) / st.d;
        if (k2 === 0) ctx.moveTo(X(xx2), Y(yy2)); else ctx.lineTo(X(xx2), Y(yy2));
      }
      ctx.stroke();
      // 궤적
      if (traj.length > 1) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
        for (var q = 0; q < traj.length; q++) {
          if (q === 0) ctx.moveTo(X(traj[q].x), Y(traj[q].y)); else ctx.lineTo(X(traj[q].x), Y(traj[q].y));
        }
        ctx.stroke();
      }
      if (traj.length) {
        var L = traj[traj.length - 1];
        ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(X(L.x), Y(L.y), 5, 0, 6.2832); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(X(p0.x), Y(p0.y), 3.4, 0, 6.2832); ctx.stroke();
      // 고정점
      FP.forEach(function (p) {
        ctx.lineWidth = 2; ctx.strokeStyle = T.figInk;
        ctx.fillStyle = p.stable ? T.figInk : T.figPanel;
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 6, 0, 6.2832); ctx.fill(); ctx.stroke();
      });
      // 축 이름
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      for (var t = 0; t <= 4; t++) ctx.fillText(String(t), X(t), y0 + ph + 14);
      ctx.fillText('x = T-bet (무차원)', x0 + pw / 2, r[1] + r[3] - 8);
      ctx.textAlign = 'right';
      for (var t2 = 0; t2 <= 4; t2++) ctx.fillText(String(t2), x0 - 5, Y(t2) + 4);
      ctx.save(); ctx.translate(r[0] + 14, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('y = GATA3 (무차원)', 0, 0); ctx.restore();
      ctx.font = '12px ' + T.fontBody;
    }

    function panelTime(T, r) {
      title(T, r, '\u2461 x(t) 와 y(t)');
      var x0 = r[0] + 40, y0 = r[1] + 26, pw = r[2] - 58, ph = r[3] - 56;
      var X = function (t) { return x0 + pw * t / TEND; };
      var Y = function (v) { return y0 + ph - ph * v / VMAX; };
      if (st.T > 0) {
        ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.8;
        ctx.fillRect(x0, y0, pw * Math.min(st.T, TEND) / TEND, ph); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      for (var g = 1; g < 4; g++) { ctx.beginPath(); ctx.moveTo(x0, Y(g)); ctx.lineTo(x0 + pw, Y(g)); ctx.stroke(); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x0, y0, pw, ph);
      if (traj.length < 2) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('\u2018궤적 다시 그리기\u2019 를 누르면 곡선이 그려진다', x0 + pw / 2, y0 + ph / 2);
      }
      [[ 'x', T.figRed, 'x' ], [ 'y', T.figBlue, 'y' ]].forEach(function (s) {
        ctx.strokeStyle = s[1]; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i < traj.length; i++) {
          var px = X(traj[i].t), py = Y(traj[i][s[0]]);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 10, 20, 30].forEach(function (t) { ctx.fillText(String(t), X(t), y0 + ph + 13); });
      ctx.fillText('무차원 시간', x0 + pw / 2, r[1] + r[3] - 6);
      ctx.textAlign = 'right';
      [0, 2, 4].forEach(function (v) { ctx.fillText(String(v), x0 - 5, Y(v) + 4); });
      ctx.textAlign = 'left';
      ctx.fillStyle = T.figRed; ctx.fillText('x = T-bet', r[0] + 84, r[1] + 16);
      ctx.fillStyle = T.figBlue; ctx.fillText('y = GATA3', r[0] + 150, r[1] + 16);
      if (st.T > 0) { ctx.fillStyle = T.figMuted; ctx.fillText('자극 구간', x0 + 6, y0 + ph - 6); }
      ctx.font = '12px ' + T.fontBody;
    }

    function panelBif(T, r) {
      title(T, r, '\u2462 s\u2093 분기 도표 — 자극을 계속 켜 둔 경우');
      var x0 = r[0] + 40, y0 = r[1] + 26, pw = r[2] - 58, ph = r[3] - 56;
      var SMAX = 1;
      var X = function (v) { return x0 + pw * v / SMAX; };
      var Y = function (v) { return y0 + ph - ph * v / VMAX; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      for (var g = 1; g < 4; g++) { ctx.beginPath(); ctx.moveTo(x0, Y(g)); ctx.lineTo(x0 + pw, Y(g)); ctx.stroke(); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x0, y0, pw, ph);
      (bif || []).forEach(function (row) {
        row.pts.forEach(function (p) {
          if (p.x > VMAX) return;
          if (p.stable) {
            ctx.fillStyle = T.figInk;
            ctx.beginPath(); ctx.arc(X(row.s), Y(p.x), 2, 0, 6.2832); ctx.fill();
          } else {
            ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(X(row.s), Y(p.x), 2.2, 0, 6.2832); ctx.stroke();
          }
        });
      });
      folds.slice(0, 2).forEach(function (s) {
        ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(X(s), y0); ctx.lineTo(X(s), y0 + ph); ctx.stroke(); ctx.setLineDash([]);
      });
      // 지금 고른 s_x
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(X(Math.min(st.sx, SMAX)), y0); ctx.lineTo(X(Math.min(st.sx, SMAX)), y0 + ph); ctx.stroke();
      recs.forEach(function (p) {
        ctx.fillStyle = T.figViolet;
        ctx.beginPath(); ctx.arc(X(Math.min(p.sx, SMAX)), Y(Math.min(p.x, VMAX)), 4, 0, 6.2832); ctx.fill();
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (v) { ctx.fillText(v.toFixed(1), X(v), y0 + ph + 13); });
      ctx.fillText('Th1 쪽 자극 s\u2093', x0 + pw / 2, r[1] + r[3] - 6);
      ctx.textAlign = 'right';
      [0, 2, 4].forEach(function (v) { ctx.fillText(String(v), x0 - 5, Y(v) + 4); });
      ctx.save(); ctx.translate(r[0] + 12, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('고정점의 x', 0, 0); ctx.restore();
      if (!recs.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('\u2018기록\u2019 을 누르면 점이 찍힌다', x0 + pw * 0.68, y0 + ph * 0.52);
      }
      ctx.font = '12px ' + T.fontBody;
    }

    function fmt(v) { return v.toFixed(3); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      var P = layout(w, h);
      panelPhase(T, P[0]);
      panelTime(T, P[1]);
      panelBif(T, P[2]);
      rFix.set(FP.length + ' 개 \u2014 ' + FP.map(function (p) {
        return '(' + p.x.toFixed(2) + ', ' + p.y.toFixed(2) + ')' + (p.stable ? '\u25cf' : '\u25cb');
      }).join(' '));
      var sym = null;
      FP.forEach(function (p) { if (Math.abs(p.x - p.y) < 1e-3) sym = p; });
      rEig.set(sym ? (sym.l1 > 0 ? '+' : '') + fmt(sym.l1) + ' 과 ' + fmt(sym.l2) +
        ' \u2192 ' + (sym.stable ? '안정' : '안장점') : '대칭 고정점 없음');
      var L = traj.length ? traj[traj.length - 1] : null;
      rEnd.set(L ? 'x = ' + L.x.toFixed(3) + ', y = ' + L.y.toFixed(3) + ' (t = ' + tnow.toFixed(1) + ')' : '\u2013');
    }

    var loop = api.loop(function (dt) {
      if (tnow >= TEND) return;
      var step = Math.min(dt, 0.05) * 4, sub = 8, h = step / sub;
      var L = traj.length ? traj[traj.length - 1] : { x: p0.x, y: p0.y };
      var x = L.x, y = L.y;
      for (var k = 0; k < sub; k++) {
        var on = tnow + k * h < st.T;
        var sx = on ? st.sx : 0, sy = on ? st.sy : 0;
        var k1 = rhs(x, y, sx, sy);
        var k2 = rhs(x + h / 2 * k1[0], y + h / 2 * k1[1], sx, sy);
        var k3 = rhs(x + h / 2 * k2[0], y + h / 2 * k2[1], sx, sy);
        var k4 = rhs(x + h * k3[0], y + h * k3[1], sx, sy);
        x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
        y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      }
      tnow = Math.min(TEND, tnow + step);
      traj.push({ x: x, y: y, t: tnow });
      if (traj.length > 1200) traj.shift();
      draw();
    });

    cv.canvas.addEventListener('click', function (ev) {
      if (!faceRect) return;
      var b = cv.canvas.getBoundingClientRect();
      var px = ev.clientX - b.left, py = ev.clientY - b.top;
      if (px < faceRect.x0 || px > faceRect.x0 + faceRect.w) return;
      if (py < faceRect.y0 || py > faceRect.y0 + faceRect.h) return;
      p0 = { x: VMAX * (px - faceRect.x0) / faceRect.w,
        y: VMAX * (faceRect.y0 + faceRect.h - py) / faceRect.h };
      restart();
    });

    api.onResize(draw);
    api.onTheme(draw);
    refresh();
    restart();
  },
});
