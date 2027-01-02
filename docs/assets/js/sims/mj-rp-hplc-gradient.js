/* 분석화학 10 ③: 역상 HPLC 용매 조성·기울기 탐색기 — log k = log k_w − Sφ, 등용매와 기울기 용리 비교 */
Sims.register('mj-rp-hplc-gradient', {
  title: '역상 HPLC 조건 찾기 — 등용매 조성과 기울기 용리',
  caption: '등용매에서 유기 용매 분율 φ를 바꾸어 보고(φ = 0.60에서 A·B가 겹치고 그 뒤로 순서가 바뀐다), 기울기 용리로 바꾸어 늦은 봉우리가 앞당겨지고 너비가 고르게 좁아지는 것을 비교해 보자. ' +
    '다섯 성분의 log k_w·S는 모의 값이다(A·B는 예제 3, C·D는 탐구 활동 A의 값). 등용매는 t_R = t_M(1 + k), w = 4t_R/√N. ' +
    '기울기는 선형 용매 세기 모형으로 띠의 이동(dx/dt = 1/[t_M(1 + k(φ))], 띠 자리의 φ는 그 용매가 입구에 들어온 시각의 값)을 수치 적분하고, 너비는 칼럼을 나갈 때의 k_e로 w = 4t_M(1 + k_e)/√N이라 둔다(지연 부피·띠 압축 인자는 무시). 봉우리 넓이는 모두 같게 그렸다.',
  init: function (api) {
    var COMP = [
      { n: 'A', lkw: 2.6, S: 3.6, c: 'figBlue' },
      { n: 'B', lkw: 3.2, S: 4.6, c: 'figRed' },
      { n: 'C', lkw: 2.0, S: 3.0, c: 'figGreen' },
      { n: 'D', lkw: 3.8, S: 5.0, c: 'figViolet' },
      { n: 'E', lkw: 4.6, S: 5.4, c: 'figAmber' },
    ];
    var st = { mode: 'iso', phi: 0.65, g0: 0.30, g1: 0.90, tG: 20, N: 10000, tM: 1.0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.74; }, label: '크로마토그램, log k–φ 그림, 분리도 표' });
    var ctx = cv.ctx;
    var rTime = api.readout('분석 시간 ');
    var rRs = api.readout('최소 R_s ');
    var rJ = api.readout('판정 ');

    var g = api.group();
    var bIso = api.button('등용매', function () { setMode('iso'); }, { toggle: true, pressed: true, parent: g });
    var bGrad = api.button('기울기', function () { setMode('grad'); }, { toggle: true, pressed: false, parent: g });
    var sPhi = api.slider({ id: 'mj-rp-hplc-gradient-phi', label: '등용매 φ', min: 0.30, max: 0.90, step: 0.01, value: st.phi,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.phi = v; update(); } });
    var sG0 = api.slider({ id: 'mj-rp-hplc-gradient-g0', label: '시작 φ', min: 0.05, max: 0.80, step: 0.01, value: st.g0,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.g0 = v; if (st.g1 < v + 0.05) { sG1.set(Math.min(0.95, v + 0.05)); } update(); } });
    var sG1 = api.slider({ id: 'mj-rp-hplc-gradient-g1', label: '끝 φ', min: 0.20, max: 0.95, step: 0.01, value: st.g1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.g1 = Math.max(v, st.g0 + 0.05); update(); } });
    var sTG = api.slider({ id: 'mj-rp-hplc-gradient-tg', label: '기울기 시간', min: 2, max: 60, step: 1, value: st.tG,
      format: function (v) { return v + ' min'; }, onInput: function (v) { st.tG = v; update(); } });
    api.slider({ id: 'mj-rp-hplc-gradient-n', label: '이론단 수 N', min: Math.log10(2000), max: Math.log10(40000), step: 0.01, value: Math.log10(st.N),
      format: function (v) { return Math.round(Math.pow(10, v) / 100) * 100 + ''; }, onInput: function (v) { st.N = Math.round(Math.pow(10, v) / 100) * 100; update(); } });
    api.slider({ id: 'mj-rp-hplc-gradient-tm', label: '죽은 시간 t_M', min: 0.5, max: 3.0, step: 0.05, value: st.tM,
      format: function (v) { return v.toFixed(2) + ' min'; }, onInput: function (v) { st.tM = v; update(); } });

    function show(sl, on) { sl.input.parentNode.style.display = on ? '' : 'none'; }
    function setMode(m) {
      st.mode = m;
      bIso.setAttribute('aria-pressed', m === 'iso' ? 'true' : 'false');
      bGrad.setAttribute('aria-pressed', m === 'grad' ? 'true' : 'false');
      show(sPhi, m === 'iso'); show(sG0, m === 'grad'); show(sG1, m === 'grad'); show(sTG, m === 'grad');
      update();
    }

    function kOf(c, phi) { return Math.pow(10, c.lkw - c.S * phi); }
    function phiIn(t) {   // 입구의 φ (기울기 프로그램)
      if (t <= 0) return st.g0;
      if (t >= st.tG) return st.g1;
      return st.g0 + (st.g1 - st.g0) * t / st.tG;
    }
    var TMAX = 400;
    function gradRT(c) {
      var tM = st.tM, dt = tM / 400, x = 0, t = 0;
      while (x < 1 && t < TMAX) {
        var ph = phiIn(t - x * tM);
        x += dt / (tM * (1 + kOf(c, ph)));
        t += dt;
      }
      if (x < 1) return null;
      var phE = phiIn(t - tM);
      var kE = kOf(c, phE);
      return { tR: t, k: kE, phi: phE, w: 4 * tM * (1 + kE) / Math.sqrt(st.N) };
    }
    var res = [];
    function compute() {
      res = COMP.map(function (c) {
        if (st.mode === 'iso') {
          var k = kOf(c, st.phi), tR = st.tM * (1 + k);
          if (tR > TMAX) return { c: c, out: true };
          return { c: c, tR: tR, k: k, phi: st.phi, w: 4 * tR / Math.sqrt(st.N) };
        }
        var r = gradRT(c);
        if (!r) return { c: c, out: true };
        r.c = c; return r;
      });
      var ok = res.filter(function (r) { return !r.out; }).sort(function (a, b) { return a.tR - b.tR; });
      for (var i = 0; i < ok.length; i++) {
        ok[i].rs = i > 0 ? Math.abs(ok[i].tR - ok[i - 1].tR) / ((ok[i].w + ok[i - 1].w) / 2) : null;
      }
      return ok;
    }
    var order = [];
    function update() { order = compute(); readouts(); draw(); }
    function readouts() {
      if (!order.length) { rTime.set('—'); rRs.set('—'); rJ.set('나오지 않는 성분이 있다'); return; }
      var last = order[order.length - 1].tR;
      rTime.set(last.toFixed(2) + ' min');
      var minRs = Infinity, pair = '';
      order.forEach(function (r, i) { if (i > 0 && r.rs < minRs) { minRs = r.rs; pair = order[i - 1].c.n + '–' + r.c.n; } });
      rRs.set(isFinite(minRs) ? minRs.toFixed(2) + ' (' + pair + ')' : '—');
      var lowk = order.some(function (r) { return r.k < 1; });
      var missing = res.some(function (r) { return r.out; });
      var msg = missing ? TMAX + ' min 안에 나오지 않는 성분 있음' : (minRs >= 1.5 && !lowk ? '모두 바탕선 분리(R_s ≥ 1.5, k ≥ 1)' : (minRs < 1.5 ? '겹치는 쌍이 있다' : 'k < 1인 성분이 있다'));
      rJ.set(msg);
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { ch: { x: 0, y: 0, w: w, h: h * 0.40 }, lk: { x: 0, y: h * 0.42, w: w, h: h * 0.30 }, tb: { x: 0, y: h * 0.74, w: w, h: h * 0.26 } };
      return { ch: { x: 0, y: 0, w: w, h: h * 0.52 }, lk: { x: 0, y: h * 0.55, w: w * 0.48, h: h * 0.45 }, tb: { x: w * 0.52, y: h * 0.55, w: w * 0.48, h: h * 0.45 } };
    }
    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawChrom(T, L.ch); drawLk(T, L.lk); drawTable(T, L.tb);
    }
    function niceStep(span) {
      var raw = span / 6, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
      return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
    }
    function drawChrom(T, r) {
      var l = r.x + 44, rr = r.x + r.w - (st.mode === 'grad' ? 40 : 12), top = r.y + 22, bot = r.y + r.h - 30;
      var tEnd = order.length ? Math.max(5, order[order.length - 1].tR * 1.1) : 10;
      if (st.mode === 'grad') tEnd = Math.max(tEnd, Math.min(st.tG + st.tM, TMAX) * 0.5);
      var sx = function (t) { return l + (t / tEnd) * (rr - l); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(l, top, rr - l, bot - top);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(l, top, rr - l, bot - top);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var stp = niceStep(tEnd);
      for (var t = 0; t <= tEnd + 1e-9; t += stp) { ctx.fillText(+t.toFixed(2), sx(t), bot + 14); ctx.beginPath(); ctx.moveTo(sx(t), bot); ctx.lineTo(sx(t), bot + 4); ctx.stroke(); }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('시간 (min)', (l + rr) / 2, bot + 27);
      ctx.save(); ctx.translate(r.x + 14, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('검출기 신호', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText(st.mode === 'iso' ? '등용매 φ = ' + st.phi.toFixed(2) : '기울기 φ ' + st.g0.toFixed(2) + ' → ' + st.g1.toFixed(2) + ' (' + st.tG + ' min)', l + 6, top - 7);
      // 기울기 프로그램 (칼럼 출구에서 본 φ: t_M만큼 늦음)
      if (st.mode === 'grad') {
        var py = function (p) { return bot - p * (bot - top); };
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.5; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var tt = tEnd * i / 200, p = phiIn(tt - st.tM); if (i === 0) ctx.moveTo(sx(tt), py(p)); else ctx.lineTo(sx(tt), py(p)); }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figTeal; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'left';
        [0, 0.5, 1].forEach(function (p) { ctx.fillText(p.toFixed(1), rr + 4, py(p) + 4); });
        ctx.save(); ctx.translate(rr + 32, (top + bot) / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillText('출구의 φ (점선)', 0, 0); ctx.restore();
      }
      // t_M 표시
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(sx(st.tM), top); ctx.lineTo(sx(st.tM), bot); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('t_M', sx(st.tM), top + 12);
      if (!order.length) return;
      // 봉우리: 같은 넓이(높이 ∝ 1/σ)
      var hmax = 0; order.forEach(function (o) { hmax = Math.max(hmax, 1 / o.w); });
      var H = (bot - top - 26);
      var n = 900;
      ctx.lineWidth = 1.8;
      order.forEach(function (o) {
        var sg = o.w / 4, hh = (1 / o.w) / hmax * H;
        var a = Math.max(0, o.tR - 5 * sg), b = Math.min(tEnd, o.tR + 5 * sg);
        ctx.beginPath(); ctx.strokeStyle = T[o.c.c];
        var steps = Math.max(40, Math.round((sx(b) - sx(a)) * 2));
        for (var i = 0; i <= steps; i++) { var tt = a + (b - a) * i / steps; var y = bot - hh * Math.exp(-0.5 * Math.pow((tt - o.tR) / sg, 2)); if (i === 0) ctx.moveTo(sx(tt), y); else ctx.lineTo(sx(tt), y); }
        ctx.stroke();
      });
      // 바탕선
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(l, bot - 0.5); ctx.lineTo(rr, bot - 0.5); ctx.stroke();
      // 이름표 (겹치면 위로 올림)
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      var used = [];
      order.forEach(function (o) {
        var hh = (1 / o.w) / hmax * H, x = sx(o.tR), y = bot - hh - 5;
        used.forEach(function (u) { if (Math.abs(u.x - x) < 14 && Math.abs(u.y - y) < 13) y = u.y - 13; });
        y = Math.max(top + 24, y);
        used.push({ x: x, y: y });
        ctx.fillStyle = T[o.c.c]; ctx.fillText(o.c.n, x, y);
      });
    }
    function drawLk(T, r) {
      var l = r.x + 44, rr = r.x + r.w - 10, top = r.y + 20, bot = r.y + r.h - 30;
      var p0 = 0.2, p1 = 1.0, y0 = -1, y1 = 3;
      var sx = function (p) { return l + (p - p0) / (p1 - p0) * (rr - l); };
      var sy = function (v) { return bot - (v - y0) / (y1 - y0) * (bot - top); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(l, top, rr - l, bot - top);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(l, top, rr - l, bot - top);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (p) { ctx.fillText(p.toFixed(1), sx(p), bot + 13); });
      ctx.textAlign = 'right';
      [-1, 0, 1, 2, 3].forEach(function (v) { ctx.fillText(v, l - 5, sy(v) + 4); });
      // k = 1 (log k = 0) 선
      ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(l, sy(0)); ctx.lineTo(rr, sy(0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('k = 1', rr - 4, sy(0) - 4);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('유기 용매 분율 φ', (l + rr) / 2, bot + 26);
      ctx.save(); ctx.translate(r.x + 12, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('log k', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('log k = log k_w − Sφ', l + 4, top - 6);
      // 현재 조건
      if (st.mode === 'iso') {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx(st.phi), top); ctx.lineTo(sx(st.phi), bot); ctx.stroke();
      } else {
        ctx.fillStyle = T.figSoftTeal; ctx.fillRect(sx(st.g0), top, sx(st.g1) - sx(st.g0), bot - top);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(l, top, rr - l, bot - top); ctx.clip();
      COMP.forEach(function (c) {
        ctx.strokeStyle = T[c.c]; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(sx(p0), sy(c.lkw - c.S * p0)); ctx.lineTo(sx(p1), sy(c.lkw - c.S * p1)); ctx.stroke();
      });
      res.forEach(function (o) {
        if (o.out) return;
        ctx.fillStyle = T[o.c.c]; ctx.beginPath(); ctx.arc(sx(o.phi), sy(Math.log10(o.k)), 4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
      // 선 이름표 (오른쪽 끝 가까이, 칸 안)
      ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      COMP.forEach(function (c, i) {
        var p = 0.22 + 0.0 * i, v = c.lkw - c.S * p;
        var y = Math.min(bot - 4, Math.max(top + 10, sy(Math.min(y1 - 0.05, v))));
        ctx.fillStyle = T[c.c];
        if (v > y1) { var pc = (c.lkw - y1 + 0.1) / c.S; ctx.fillText(c.n, sx(pc) + 4, top + 12); }
        else ctx.fillText(c.n, sx(p) + 2, y - 4);
      });
      if (st.mode === 'grad') { ctx.fillStyle = T.figTeal; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('● 나올 때의 φ와 k_e', l + 4, bot - 6); }
    }
    function drawTable(T, r) {
      var x = r.x + 8, y = r.y + 16, lh = Math.min(19, (r.h - 20) / 7);
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      var cols = [0, 0.18, 0.40, 0.62, 0.82].map(function (f) { return x + f * (r.w - 16); });
      var head = ['성분', 't_R (min)', st.mode === 'iso' ? 'k' : 'k_e', 'w (min)', 'R_s'];
      head.forEach(function (s, i) { ctx.fillText(s, cols[i], y); });
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(r.x + r.w - 8, y + 5); ctx.stroke();
      ctx.font = '12px ' + T.fontMono;
      order.forEach(function (o, i) {
        var yy = y + lh * (i + 1) + 2;
        ctx.fillStyle = T[o.c.c]; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(o.c.n, cols[0], yy);
        ctx.font = '12px ' + T.fontMono; ctx.fillStyle = T.figInk;
        ctx.fillText(o.tR.toFixed(2), cols[1], yy);
        ctx.fillStyle = o.k < 1 ? T.figRed : T.figInk; ctx.fillText(o.k.toFixed(2) + (o.k < 1 ? ' !' : ''), cols[2], yy);
        ctx.fillStyle = T.figInk; ctx.fillText(o.w.toFixed(3), cols[3], yy);
        if (o.rs != null) { ctx.fillStyle = o.rs < 1.5 ? T.figRed : T.figGreen; ctx.fillText(o.rs.toFixed(2), cols[4], yy); }
      });
      var yy = y + lh * (order.length + 1) + 8;
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      res.forEach(function (o) { if (o.out) { ctx.fillStyle = T.figRed; ctx.fillText(o.c.n + ': ' + TMAX + ' min 안에 나오지 않음', x, yy); yy += 14; } });
      ctx.fillStyle = T.figMuted;
      ctx.fillText('R_s는 바로 앞 봉우리와의 분리도, 빨강 R_s < 1.5, k < 1에 !', x, Math.min(yy, r.y + r.h - 4));
    }

    api.onResize(draw);
    setMode('iso');
  },
});
