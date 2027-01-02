/* 면역학 8 면역과 질병: 면역 복합체의 격자와 침강 곡선 — 항체와 다가 항원의 비를 바꾸어 격자 크기·침전량·복합체 크기 분포가 어떻게 달라지는지 본다 */
Sims.register('mj-immune-complex-lattice', {
  title: '면역 복합체 — 격자는 언제 가장 커지는가',
  caption: '항체 용액 1.00 mL 에 결합가 v 인 항원을 넣는다. 항체 자리는 2[Ab], 항원 자리는 v[Ag] 이고, 두 자리 수가 같아지는 등가대에서 격자가 가장 크다. ' +
    '침전량은 모식 곡선 P = (항체 질량 + 등가대 항원 질량)·min(1,ρ)·exp(−(log₁₀ρ/σ)²)·q⁴ 로 그린다(ρ = v[Ag]/2[Ab], σ 는 항체 과량 쪽 0.45·항원 과량 쪽 0.36, min(1,ρ) 는 있는 질량보다 많이 가라앉을 수 없다는 제한, q 는 친화도에서 온 자리 점유율). ' +
    '크기 분포는 점유율 q·min(1,ρ) 와 q·min(1,1/ρ) 로 계산한 자유 분자(작음)와 침전(큼), 그리고 그 나머지(중간)이다. 모두 평형과 균일한 표면을 가정한 설명용 모식 모형이고 숫자는 가상이다. ' +
    'v = 1 로 두면 이어 붙일 자리가 없어 격자가 생기지 않고, 친화도를 낮추면 등가대의 위치는 그대로인 채 침전량만 줄어든다. 항원 과량 쪽에서 중간 크기 복합체의 비율이 커지는 것이 Ⅲ형 반응과 이어진다. ' +
    '위 그림의 격자는 같은 계산에서 뽑은 보기이지 실제 모양이 아니며, 그린 분자의 수는 실제 분자 수와 다르다.',
  init: function (api) {
    var SL = 0.45, SR = 0.36, MWAB = 150000, VOL = 1.0;
    var P = { cab: 2.0, v: 5, mw: 100, x: 0.50, lka: 8 };
    var seed0 = 20261224, rngState = seed0, clusters = null, T0;
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.65 : 0.80; },
      label: '위는 항원과 항체가 이루는 격자의 모식도, 아래 왼쪽은 침강 곡선, 아래 오른쪽은 복합체 크기 분포 막대그래프',
    });
    var ctx = cv.ctx;
    var rEq = api.readout('등가대  '), rRho = api.readout('자리 비 ρ  '), rZone = api.readout('구역  '),
        rP = api.readout('침전물  '), rMid = api.readout('중간 크기 비율  ');

    function rnd() { rngState |= 0; rngState = rngState + 0x6D2B79F5 | 0; var t = Math.imul(rngState ^ rngState >>> 15, 1 | rngState); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function fexp(v) { var e = Math.round(v); return '10' + sup(e); }

    /* ── 모형 ── */
    function state() {
      var mAb = P.cab * VOL;                       // mg
      var nAb = mAb * 1e-3 / MWAB;                 // mol
      var A = 2 * nAb;                             // 항체 자리 (mol)
      var MWag = P.mw * 1000;
      var meq = P.v > 0 ? (A / P.v) * MWag * 1e3 : 0;   // 등가대 항원 질량 (mg)
      var G = P.v * (P.x * 1e-3 / MWag);
      var rho = A > 0 ? G / A : 0;
      var C = Math.max(A, G) / (VOL * 1e-3);       // 자리 농도 (M)
      var q = 1 / (1 + 1 / (Math.pow(10, P.lka) * C));
      var aAb = q * Math.min(1, rho), aAg = q * Math.min(1, rho > 0 ? 1 / rho : 0);
      if (rho === 0) { aAb = 0; aAg = 0; }
      var pre = P.v < 2 ? 0 : (mAb + meq) * Math.min(1, rho) * phi(rho) * Math.pow(q, 4);
      var M = mAb + P.x;
      var small = mAb * Math.pow(1 - aAb, 2) + P.x * Math.pow(1 - aAg, P.v);
      if (P.v < 2) small = M;                      // 결합가 1 — 이어 붙일 자리가 없어 작은 덩이뿐이다
      if (small + pre > M) small = Math.max(0, M - pre);
      var mid = Math.max(0, M - small - pre);
      return { mAb: mAb, meq: meq, rho: rho, q: q, aAb: aAb, aAg: aAg, pre: pre, M: M, small: small, mid: mid, A: A, G: G };
    }
    function phi(rho) { if (rho <= 0) return 0; var u = Math.log10(rho); return Math.exp(-Math.pow(u / (u < 0 ? SL : SR), 2)); }
    function precipAt(x) { var k = P.x; P.x = x; var s = state(); P.x = k; return s.pre; }

    /* ── 격자 보기 만들기 ── */
    function build() {
      rngState = seed0;
      var S = state(), out = [], CAP = 48;
      var nTry = 16;
      for (var k = 0; k < nTry; k++) {
        var nodes = [], edges = [], queue = [];
        nodes.push({ ag: true, s: 0 }); queue.push(0);
        var guard = 0;
        while (queue.length && nodes.length < CAP && guard++ < 400) {
          var i = queue.shift(), nd = nodes[i];
          var slots = nd.ag ? P.v : 1;
          for (var j = 0; j < slots; j++) {
            if (nodes.length >= CAP) break;
            var pr = nd.ag ? S.aAg : S.aAb;
            if (rnd() >= pr) continue;
            nodes.push({ ag: !nd.ag, s: 0 });
            edges.push([i, nodes.length - 1]);
            queue.push(nodes.length - 1);
          }
        }
        out.push({ nodes: nodes, edges: edges, gel: nodes.length >= CAP, ang: rnd() * 6.283, w: (rnd() - 0.5) * 0.25, ph: rnd() * 6.283 });
      }
      out.forEach(function (c) { layout(c); });
      clusters = out;
    }
    function layout(c) {
      var ch = c.nodes.map(function () { return []; });
      c.edges.forEach(function (e) { ch[e[0]].push(e[1]); });
      var R = 15;
      (function place(i, x, y, a0, a1, d) {
        c.nodes[i].x = x; c.nodes[i].y = y;
        var kids = ch[i], n = kids.length;
        for (var j = 0; j < n; j++) {
          var a = n === 1 ? (a0 + a1) / 2 : a0 + (a1 - a0) * (j + 0.5) / n;
          place(kids[j], x + R * Math.cos(a), y + R * Math.sin(a), a - (a1 - a0) / (2 * n) - 0.5, a + (a1 - a0) / (2 * n) + 0.5, d + 1);
        }
      })(0, 0, 0, -Math.PI, Math.PI, 0);
      var r = 0;
      c.nodes.forEach(function (n) { r = Math.max(r, Math.sqrt(n.x * n.x + n.y * n.y)); });
      c.r = r + 7;
    }

    /* ── 그리기 ── */
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function drawLattice(T, x0, y0, w, h, tms) {
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
      if (P.v < 2) {
        txt('결합가 1 — 이어 붙일 자리가 없어 격자가 생기지 않는다', x0 + w / 2, y0 + h / 2 - 6, T.figMuted, 'center', true, 13);
        txt('항체 하나에 항원이 한둘 붙은 작은 덩이만 떠다닌다', x0 + w / 2, y0 + h / 2 + 16, T.figMuted, 'center', false, 12);
      }
      var cs = clusters, pad = 10, cx = x0 + pad, cy = y0 + pad, rowH = 0;
      for (var k = 0; k < cs.length; k++) {
        var c = cs[k], d = Math.min(c.r, 52) * 2;
        if (cx + d > x0 + w - pad) { cx = x0 + pad; cy += rowH + 8; rowH = 0; }
        if (cy + d > y0 + h - pad) break;
        var sc = Math.min(1, 52 / Math.max(c.r, 1));
        var a = c.ang + (tms || 0) * 0.00018 * c.w * 6;
        var bob = Math.sin((tms || 0) * 0.0012 + c.ph) * 2;
        drawCluster(T, c, cx + d / 2, cy + d / 2 + bob, sc, a);
        rowH = Math.max(rowH, d); cx += d + 8;
      }
      ctx.restore();
    }
    function drawCluster(T, c, ox, oy, sc, a) {
      var ca = Math.cos(a), sa = Math.sin(a);
      function PX(n) { return ox + (n.x * ca - n.y * sa) * sc; }
      function PY(n) { return oy + (n.x * sa + n.y * ca) * sc; }
      ctx.lineWidth = Math.max(1.4, 2.4 * sc); ctx.strokeStyle = T.figBlue;
      c.edges.forEach(function (e) {
        ctx.beginPath(); ctx.moveTo(PX(c.nodes[e[0]]), PY(c.nodes[e[0]])); ctx.lineTo(PX(c.nodes[e[1]]), PY(c.nodes[e[1]])); ctx.stroke();
      });
      c.nodes.forEach(function (n) {
        var x = PX(n), y = PY(n);
        if (n.ag) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x, y, Math.max(2.6, 5 * sc), 0, 6.2832); ctx.fill(); }
        else { ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = Math.max(1, 1.4 * sc); ctx.beginPath(); ctx.arc(x, y, Math.max(2, 3.6 * sc), 0, 6.2832); ctx.fill(); ctx.stroke(); }
      });
      if (c.gel) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(ox, oy, Math.min(c.r, 52) * sc + 4, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      }
    }
    function drawCurve(T, x0, y0, w, h, S) {
      var padL = 46, padB = 28, padT = 20, padR = 10;
      var px = x0 + padL, py = y0 + padT, pw = w - padL - padR, ph = h - padT - padB;
      var pk = 0;
      for (var q0 = 0; q0 <= 200; q0++) pk = Math.max(pk, precipAt(q0 / 100));
      var ymax = Math.max(0.2, pk * 1.2);
      var X = function (v) { return px + v / 2 * pw; }, Y = function (v) { return py + ph - v / ymax * ph; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ph); ctx.lineTo(px + pw, py + ph); ctx.stroke();
      for (var g = 0; g <= 2.0001; g += 0.5) { txt(g.toFixed(1), X(g), py + ph + 14, T.figMuted, 'center', false, 11); }
      txt('넣은 항원 (mg)', px + pw / 2, py + ph + 26, T.figMuted, 'center', false, 11);
      txt('침전물 (mg)', x0 + 4, py - 6, T.figMuted, 'left', false, 11);
      for (var k = 0; k <= 4; k++) { var vv = ymax * k / 4; txt(vv.toFixed(1), px - 5, Y(vv) + 4, T.figMuted, 'right', false, 11); }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var xx = i / 100, yy = precipAt(xx); if (i) ctx.lineTo(X(xx), Y(yy)); else ctx.moveTo(X(xx), Y(yy)); }
      ctx.stroke();
      if (S.meq <= 2) {
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(S.meq), py); ctx.lineTo(X(S.meq), py + ph); ctx.stroke(); ctx.setLineDash([]);
        txt('등가대', X(S.meq), py - 6, T.figMuted, 'center', false, 11);
      }
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(P.x), Y(S.pre), 5, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
    }
    function drawBars(T, x0, y0, w, h, S) {
      var padT = 20, padB = 42, padL = 36, padR = 8;
      var px = x0 + padL, py = y0 + padT, pw = w - padL - padR, ph = h - padT - padB;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ph); ctx.lineTo(px + pw, py + ph); ctx.stroke();
      txt('복합체 크기 분포 (질량 %)', x0 + 4, py - 6, T.figMuted, 'left', false, 11);
      for (var k = 0; k <= 4; k++) { txt(String(k * 25), px - 5, py + ph - k / 4 * ph + 4, T.figMuted, 'right', false, 11); }
      var vals = [['작음(자유)', S.small, T.figMuted], ['중간(녹은)', S.mid, T.figAmber], ['큼(침전)', S.pre, T.figBlue]];
      var bw = pw / 3 * 0.56;
      vals.forEach(function (q, j) {
        var f = S.M > 0 ? q[1] / S.M : 0, cxx = px + pw * (j + 0.5) / 3;
        ctx.fillStyle = q[2]; ctx.fillRect(cxx - bw / 2, py + ph - f * ph, bw, f * ph);
        if (j === 1) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(cxx - bw / 2, py + ph - f * ph, bw, f * ph); }
        txt(q[0], cxx, py + ph + 14, T.figMuted, 'center', false, 11);
        var ty = py + ph - f * ph - 5, inBar = ty < py + 6;   // 막대가 천장에 닿으면 값을 막대 안에 쓴다
        txt(Math.round(f * 100) + '%', cxx, inBar ? py + 15 : ty, inBar ? T.figPanel : T.figInk, 'center', true, 11);
      });
      txt('중간 크기가 많은 쪽이 Ⅲ형과 이어진다', px + pw / 2, py + ph + 32, T.figMuted, 'center', false, 11);
    }
    function draw(tms) {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, S = state();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var topH = narrow ? h * 0.40 : h * 0.47;
      drawLattice(T, 8, 24, w - 16, topH - 24, tms);
      txt(narrow ? '빨강 = 항원, 파랑 = 항체, 보라 테두리 = 큰 격자' : '격자 모식 — 빨강 = 항원(자리 v 개), 파랑 = 항체(자리 2개), 보라 테두리 = 아주 큰 격자', 8, 16, T.figInk, 'left', true, narrow ? 11 : 12);
      if (narrow) {
        drawCurve(T, 8, topH + 6, w - 16, (h - topH - 6) * 0.54, S);
        drawBars(T, 8, topH + 6 + (h - topH - 6) * 0.54, w - 16, (h - topH - 6) * 0.46, S);
      } else {
        drawCurve(T, 8, topH, w * 0.58 - 8, h - topH, S);
        drawBars(T, w * 0.58, topH, w * 0.42 - 8, h - topH, S);
      }
      rEq.set(S.meq.toFixed(3) + ' mg  (2[Ab] = v[Ag])');
      rRho.set('v[Ag] / 2[Ab] = ' + (S.rho < 0.01 ? S.rho.toFixed(3) : S.rho.toFixed(2)));
      rZone.set(P.v < 2 ? '격자 없음' : S.rho < 0.96 ? '항체 과량' : S.rho > 1.05 ? '항원 과량' : '등가대');
      rP.set(S.pre.toFixed(3) + ' mg   (자리 점유율 q = ' + S.q.toFixed(3) + ')');
      rMid.set(S.M > 0 ? Math.round(S.mid / S.M * 100) + ' %' : '–');
    }

    var loop = api.loop(function (dt, t) { draw(t * 1000); });
    function refresh() { build(); draw(0); }

    var SD = {};
    SD.cab = api.slider({ id: 'mj-immune-complex-lattice-cab', label: '항체 농도 (mg/mL)', min: 0.1, max: 5, step: 0.1, value: P.cab, format: function (v) { return v.toFixed(1); }, onInput: function (v) { P.cab = v; refresh(); } });
    SD.v = api.slider({ id: 'mj-immune-complex-lattice-v', label: '항원의 결합가 v', min: 1, max: 10, step: 1, value: P.v, format: function (v) { return String(v); }, onInput: function (v) { P.v = v; refresh(); } });
    SD.mw = api.slider({ id: 'mj-immune-complex-lattice-mw', label: '항원 분자량 (kDa)', min: 10, max: 200, step: 5, value: P.mw, format: function (v) { return String(v); }, onInput: function (v) { P.mw = v; refresh(); } });
    SD.x = api.slider({ id: 'mj-immune-complex-lattice-x', label: '넣는 항원의 양 (mg)', min: 0, max: 2, step: 0.01, value: P.x, format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.x = v; refresh(); } });
    SD.lka = api.slider({ id: 'mj-immune-complex-lattice-ka', label: '친화도 Kₐ (M⁻¹)', min: 6, max: 10, step: 0.1, value: P.lka, format: function (v) { return fexp(v); }, onInput: function (v) { P.lka = v; refresh(); } });

    var g = api.group();
    api.button('등가대로 맞추기', function () { var S = state(); SD.x.set(Math.min(2, Math.round(S.meq * 100) / 100)); }, { primary: true, parent: g });
    api.button('결합가 1 로 보기', function () { SD.v.set(1); }, { parent: g });
    api.button('재생 / 멈춤', function () { if (loop.playing) loop.pause(); else loop.play(); }, { parent: g });
    api.button('격자 다시 뽑기', function () { seed0 = (seed0 * 1103515245 + 12345) & 0x7fffffff; refresh(); }, { parent: g });
    api.button('처음 값으로', function () {
      seed0 = 20261224;
      var D = { cab: 2.0, v: 5, mw: 100, x: 0.50, lka: 8 };
      Object.keys(D).forEach(function (k) { SD[k].set(D[k]); });
      refresh();
    }, { parent: g });

    api.onResize(function () { draw(0); }); api.onTheme(function () { draw(0); });
    build(); draw(0);
    if (!api.reduced) loop.play();
  },
});
