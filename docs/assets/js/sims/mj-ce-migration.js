/* 분석화학 10 ⑧⑨: 모세관 전기 영동의 이동 순서 탐색기 — μ_app = μ_ep + μ_eo, t = L_d L_t/(μ_app V), N = μ_app V L_d/(2D L_t) */
Sims.register('mj-ce-migration', {
  title: '모세관 전기 영동 — pH·전압·벽 처리에 따른 이동 순서',
  caption: '완충 용액 pH를 낮추어 전기 삼투 흐름이 줄어드는 것과 약산·약염기의 전하가 바뀌는 것을 보고, 벽을 양이온성 덮개로 바꾸고 극성을 뒤집어 무기 음이온을 검출해 보자. ' +
    'μ_eo는 실라놀 해리를 pK_a 6.0인 S자 곡선 5.0×10⁻⁴/(1 + 10^(6.0 − pH)) cm²/(V·s)로 둔 모형이고, 양이온성 덮개는 pH와 무관하게 −4.0×10⁻⁴로 둔다. ' +
    '분석물의 이동도와 D = 1.0×10⁻⁹ m²/s는 모의 값이며, 약산(pK_a 4.8)·약염기(짝산 pK_a 9.0)의 μ_ep는 이온형 분율로 가중했다. 봉우리 너비는 확산만 고려한 w = 4t/√N이다(그 밖의 넓어짐은 무시). 60 min 안에 검출기에 오지 않는 성분은 검출 안 됨으로 표시한다. ' +
    'pH 10, 25 kV, L_t 60 cm, L_d 50 cm, 맨 실리카·정상 극성에서 예제 8의 값(2.50, 4.00, 6.67 min, 무기 음이온은 검출 안 됨)이 나온다.',
  init: function (api) {
    var AN = [
      { n: '강한 양이온', s: '양', c: 'figRed', mu: function () { return 3.0; } },
      { n: '약염기', s: '염', c: 'figAmber', mu: function (pH) { return 2.0 / (1 + Math.pow(10, pH - 9.0)); } },
      { n: '중성 분자', s: '중', c: 'figInk', mu: function () { return 0; } },
      { n: '약산', s: '산', c: 'figBlue', mu: function (pH) { return -2.0 / (1 + Math.pow(10, 4.8 - pH)); } },
      { n: '무기 음이온', s: '음', c: 'figViolet', mu: function () { return -6.0; } },
    ];
    var D = 1.0e-9;
    var TMAX = 60;   // 분석 시간 창(min): 이보다 늦게 오는 성분은 검출 안 됨으로 처리
    var st = { pH: 10, V: 25, Lt: 60, Ld: 50, coat: false, rev: false, tau: 0, playing: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.78; }, label: '모세관 속 띠의 이동, 속도 화살표와 전기 영동도' });
    var ctx = cv.ctx;
    var rEo = api.readout('μ_eo ');
    var rE = api.readout('전기장 ');
    var rT = api.readout('경과 시간 ');

    api.slider({ id: 'mj-ce-migration-ph', label: '완충 용액 pH', min: 2, max: 11, step: 0.1, value: st.pH, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pH = v; reset(); } });
    api.slider({ id: 'mj-ce-migration-v', label: '전압', min: 5, max: 30, step: 0.5, value: st.V, format: function (v) { return v.toFixed(1) + ' kV'; }, onInput: function (v) { st.V = v; reset(); } });
    var sLt = api.slider({ id: 'mj-ce-migration-lt', label: '전체 길이 L_t', min: 30, max: 100, step: 1, value: st.Lt, format: function (v) { return v + ' cm'; }, onInput: function (v) { st.Lt = v; if (st.Ld > v - 5) sLd.set(v - 5); reset(); } });
    var sLd = api.slider({ id: 'mj-ce-migration-ld', label: '검출기까지 L_d', min: 20, max: 95, step: 1, value: st.Ld, format: function (v) { return v + ' cm'; }, onInput: function (v) { st.Ld = Math.min(v, st.Lt - 5); reset(); } });
    var g = api.group();
    var bCoat = api.button('벽: 맨 실리카', function () { st.coat = !st.coat; bCoat.textContent = st.coat ? '벽: 양이온성 덮개' : '벽: 맨 실리카'; bCoat.setAttribute('aria-pressed', st.coat ? 'true' : 'false'); reset(); }, { toggle: true, pressed: false, parent: g });
    var bRev = api.button('극성: 입구 +', function () { st.rev = !st.rev; bRev.textContent = st.rev ? '극성: 입구 −' : '극성: 입구 +'; bRev.setAttribute('aria-pressed', st.rev ? 'true' : 'false'); reset(); }, { toggle: true, pressed: false, parent: g });
    var bPlay = api.button(api.reduced ? '다음 단계' : '전압 걸기(재생)', function () { play(); }, { primary: true, parent: g });

    function muEo() { return st.coat ? -4.0 : 5.0 / (1 + Math.pow(10, 6.0 - st.pH)); }
    var R = [];
    function compute() {
      var eo = muEo(), sgn = st.rev ? -1 : 1;
      R = AN.map(function (a) {
        var ep = a.mu(st.pH), app = ep + eo;
        var u = sgn * app * 1e-4 * st.V * 1000 / st.Lt;   // cm/s, 검출기 쪽이 +
        var o = { a: a, ep: ep, app: app, u: u, det: u > 1e-9 };
        if (o.det && st.Ld / u / 60 > TMAX) { o.det = false; o.slow = true; }
        if (o.det) {
          o.t = st.Ld / u / 60;
          o.N = Math.abs(app) * 1e-8 * st.V * 1000 * (st.Ld / st.Lt) / (2 * D);
          o.w = 4 * o.t / Math.sqrt(o.N);
        }
        return o;
      });
      var ts = R.filter(function (o) { return o.det; }).map(function (o) { return o.t; });
      st.tEnd = ts.length ? Math.max.apply(null, ts) * 1.12 : 10;
    }
    function reset() { st.playing = false; loop.pause(); compute(); st.tau = 0.45 * st.tEnd; readouts(); draw(); }
    function readouts() {
      rEo.set((muEo() >= 0 ? '+' : '−') + Math.abs(muEo()).toFixed(2) + '×10⁻⁴ cm²/(V·s)');
      rE.set((st.V * 1000 / st.Lt).toFixed(0) + ' V/cm');
      rT.set(st.tau.toFixed(2) + ' min');
    }
    function play() {
      if (api.reduced) { st.tau = st.tau >= st.tEnd - 1e-9 ? 0 : Math.min(st.tEnd, st.tau + st.tEnd / 6); readouts(); draw(); return; }
      st.tau = 0; st.playing = true; loop.play();
    }
    var loop = api.loop(function (dt) {
      if (!st.playing) return;
      st.tau += dt * st.tEnd / 8;   // 화면 8초에 전체
      if (st.tau >= st.tEnd) { st.tau = st.tEnd; st.playing = false; loop.pause(); }
      readouts(); draw();
    });
    loop.pause();

    function layout() {
      var w = cv.w, h = cv.h;
      return { cap: { y: 0, h: h * 0.22 }, arr: { y: h * 0.23, h: h * 0.47 }, eg: { y: h * 0.71, h: h * 0.29 } };
    }
    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawCap(T, L.cap); drawArrows(T, L.arr); drawEg(T, L.eg);
    }
    function drawCap(T, r) {
      var w = cv.w, l = 46, rr = w - 46, cy = r.y + r.h * 0.55;
      var sx = function (x) { return l + x / st.Lt * (rr - l); };
      // 병
      ctx.font = '600 14px ' + T.fontBody; ctx.textAlign = 'center';
      var inPlus = !st.rev;
      [[l - 26, inPlus], [rr + 26, !inPlus]].forEach(function (v) {
        ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2;
        ctx.fillRect(v[0] - 18, cy - 18, 36, 36); ctx.strokeRect(v[0] - 18, cy - 18, 36, 36);
        ctx.fillStyle = v[1] ? T.figRed : T.figBlue; ctx.fillText(v[1] ? '+' : '−', v[0], cy + 5);
      });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('입구', l - 26, cy + 32); ctx.fillText('출구', rr + 26, cy + 32);
      // 모세관
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(l, cy - 9, rr - l, 18);
      ctx.fillStyle = T.figPanel; ctx.fillRect(l, cy - 6, rr - l, 12);
      // 검출기
      var xd = sx(st.Ld);
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xd, cy - 16); ctx.lineTo(xd, cy + 16); ctx.stroke();
      ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.fillText('검출기 (L_d = ' + st.Ld + ' cm)', Math.min(xd, rr - 50), cy + 30);
      // 전기 삼투 방향
      var eoDir = (st.rev ? -1 : 1) * Math.sign(muEo());
      ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var txt = Math.abs(muEo()) < 0.05 ? '전기 삼투 흐름 거의 없음' : ('전기 삼투 흐름 ' + (eoDir > 0 ? '→ 출구 쪽' : '← 입구 쪽'));
      ctx.fillText(txt, l, r.y + 14);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      ctx.fillText('L_t = ' + st.Lt + ' cm, ' + st.V.toFixed(1) + ' kV', rr, r.y + 14);
      // 띠
      var tsec = st.tau * 60;
      R.forEach(function (o, i) {
        var x = o.u * tsec;
        if (x < 0 || x > st.Lt) return;
        ctx.fillStyle = T[o.a.c]; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.ellipse(sx(x), cy, 4, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      });
    }
    function drawArrows(T, r) {
      var w = cv.w, narrow = w < 560;
      var x0 = narrow ? 84 : 110, lh = r.h / 5.6, sc = narrow ? 9 : 14;
      var xc = narrow ? x0 + 70 : x0 + 130;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText(narrow ? '속도 합성(→ 검출기 쪽, 10⁻⁴ cm²/(V·s)) 초록: 전기 삼투, 굵은 선: 합' : '속도 합성 (→ 검출기 쪽, 단위 10⁻⁴ cm²/(V·s), 길이 ∝ 크기) 초록: 전기 삼투, 가는 선: 전기 영동, 굵은 선: 합', 8, r.y + 12);
      var sgn = st.rev ? -1 : 1, eo = muEo();
      R.forEach(function (o, i) {
        var y = r.y + 26 + lh * i;
        ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T[o.a.c];
        ctx.fillText(o.a.n, 8, y + 10);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xc, y - 4); ctx.lineTo(xc, y + 20); ctx.stroke();
        arrow(xc, y, sgn * eo * sc, T.figGreen, 2);
        arrow(xc, y + 7, sgn * o.ep * sc, T[o.a.c], 1.5);
        arrow(xc, y + 15, sgn * o.app * sc, T[o.a.c], 3.5);
        var tx = narrow ? xc + 6 * sc + 14 : xc + 9 * sc + 20;
        ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figInk;
        var line = 'μ_ep ' + fmt(o.ep) + '  μ_app ' + fmt(o.app);
        if (!narrow) ctx.fillText(line, tx, y + 6);
        ctx.fillStyle = o.det ? T.figInk : T.figRed;
        var line2 = o.det ? ('t = ' + o.t.toFixed(2) + ' min, N = ' + sci(o.N)) : (o.slow ? '너무 느림 — ' + TMAX + ' min 안에 오지 않음' : (o.u < 0 ? '입구로 빠져나감 — 검출 안 됨' : '움직이지 않음 — 검출 안 됨'));
        if (narrow) { ctx.font = '11px ' + T.fontMono; ctx.fillText(line2, 8, y + 27); } else ctx.fillText(line2, tx, y + 20);
      });
    }
    function arrow(x, y, len, col, lw) {
      if (Math.abs(len) < 1) return;
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      var d = Math.sign(len);
      ctx.beginPath(); ctx.moveTo(x + len + d * 2, y); ctx.lineTo(x + len - d * 5, y - 4); ctx.lineTo(x + len - d * 5, y + 4); ctx.closePath(); ctx.fill();
    }
    function fmt(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2); }
    function sci(v) { var e = Math.floor(Math.log10(v)); return (v / Math.pow(10, e)).toFixed(1) + '×10' + sup(e); }
    function sup(e) { var m = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function drawEg(T, r) {
      var w = cv.w, l = 40, rr = w - 12, top = r.y + 8, bot = r.y + r.h - 28;
      var tEnd = st.tEnd, sx = function (t) { return l + t / tEnd * (rr - l); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(l, top, rr - l, bot - top);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(l, top, rr - l, bot - top);
      var raw = tEnd / 6, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, stp = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var t = 0; t <= tEnd + 1e-9; t += stp) ctx.fillText(+t.toFixed(2), sx(t), bot + 13);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('이동 시간 (min) — 전기 영동도', (l + rr) / 2, bot + 26);
      ctx.save(); ctx.translate(14, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.font = '11px ' + T.fontBody; ctx.fillText('흡광도', 0, 0); ctx.restore();
      var det = R.filter(function (o) { return o.det; });
      var wmin = Infinity; det.forEach(function (o) { wmin = Math.min(wmin, o.w); });
      var H = bot - top - 18, px = tEnd / (rr - l);
      function peak(o, tmax, dashed) {
        var sg = Math.max(o.w / 4, px * 0.6), hh = H * (wmin / o.w) * 0.85 + H * 0.15;
        var a = Math.max(0, o.t - 6 * sg), b = Math.min(tmax, o.t + 6 * sg);
        if (b <= a) return;
        ctx.strokeStyle = dashed ? T.figLine : T[o.a.c]; ctx.lineWidth = dashed ? 1 : 1.8;
        ctx.beginPath();
        for (var i = 0; i <= 60; i++) { var tt = a + (b - a) * i / 60; var y = bot - hh * Math.exp(-0.5 * Math.pow((tt - o.t) / sg, 2)); if (i === 0) ctx.moveTo(sx(tt), y); else ctx.lineTo(sx(tt), y); }
        ctx.stroke();
        if (!dashed && b >= o.t) { ctx.fillStyle = T[o.a.c]; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(o.a.s, sx(o.t), bot - hh - 4); }
      }
      det.forEach(function (o) { peak(o, tEnd, true); });
      det.forEach(function (o) { peak(o, st.tau, false); });
      // 현재 시각
      ctx.strokeStyle = T.figAccent; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(sx(st.tau), top); ctx.lineTo(sx(st.tau), bot); ctx.stroke(); ctx.setLineDash([]);
      var miss = R.filter(function (o) { return !o.det; }).map(function (o) { return o.a.n; });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figRed;
      var mt = '검출 안 됨: ' + miss.join(', ');
      var crowd = ctx.measureText(mt).width + ctx.measureText('흐린 선: 끝까지 갔을 때').width + 16 > rr - l;
      if (miss.length) ctx.fillText(mt, rr - 4, crowd ? top + 27 : top + 13);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText('흐린 선: 끝까지 갔을 때', l + 4, top + 13);
    }

    api.onResize(draw);
    reset();
  },
});
