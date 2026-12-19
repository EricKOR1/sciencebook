/* cbio-1 세포를 보는 방법: 유세포 분석 번짐 보정과 4분면 게이팅 — 측정값 = 실제 + 번짐 × 다른 형광, 보정 행렬, 이중 세포 게이트 */
(function () {
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var N = 5000;
  // 무리: −/− 60 %, FITC+ 25 %, PE+ 5 %, FITC+PE+ 10 %
  var POPS = [[0, 0, 0.60], [1, 0, 0.25], [0, 1, 0.05], [1, 1, 0.10]];
  var GAIN = 3, ENOISE = 15;          // 광자 잡음 분산 ∝ 신호(GAIN), 전자 잡음 표준 편차(ENOISE)

  // 사건(세포 또는 이중 세포)의 실제 세기와 산란을 만든다. p: { neg, pos, sd, dbl, seed }
  function makeEvents(p) {
    var rnd = mulberry(p.seed * 7919 + 3), spare = null;
    function gauss() { if (spare !== null) { var s = spare; spare = null; return s; } var u = 0; while (u === 0) u = rnd(); var v = rnd(), r = Math.sqrt(-2 * Math.log(u)); spare = r * Math.sin(2 * Math.PI * v); return r * Math.cos(2 * Math.PI * v); }
    function cell() {
      var u = rnd(), k = 0, acc = POPS[0][2];
      while (u > acc && k < 3) { k++; acc += POPS[k][2]; }
      var fp = POPS[k][0], pp = POPS[k][1];
      var F = Math.pow(10, (fp ? p.pos : p.neg) + p.sd * gauss());
      var P = Math.pow(10, (pp ? p.pos + 0.15 : p.neg) + p.sd * gauss());
      var A = 52000 * Math.exp(0.12 * gauss());
      return { k: k, F: F, P: P, A: A, H: A * (0.93 + 0.025 * gauss()) };
    }
    var ev = [];
    for (var i = 0; i < N; i++) {
      var c = cell();
      if (rnd() < p.dbl) {                                    // 두 세포가 붙어 한 사건으로 지나감
        var d = cell();
        c = { k: 4, ks: [c.k, d.k], F: c.F + d.F, P: c.P + d.P, A: c.A + d.A, H: Math.max(c.H, d.H) * (1.06 + 0.04 * gauss()) };
      }
      c.z1 = gauss(); c.z2 = gauss();
      ev.push(c);
    }
    return ev;
  }
  // 검출기 값: FITC 검출기 = F + s2·P, PE 검출기 = s1·F + P (+ 광자·전자 잡음)
  function measure(e, s1, s2) {
    var a = e.F + s2 * e.P, b = s1 * e.F + e.P;
    return [a + e.z1 * Math.sqrt(GAIN * a + ENOISE * ENOISE), b + e.z2 * Math.sqrt(GAIN * b + ENOISE * ENOISE)];
  }
  function compensate(m, c1, c2) {
    var det = 1 - c1 * c2;
    return [(m[0] - c2 * m[1]) / det, (m[1] - c1 * m[0]) / det];
  }
  if (typeof module !== 'undefined') module.exports = { makeEvents: makeEvents, measure: measure, compensate: compensate };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-flow-compensation', {
    title: '유세포 분석 번짐 보정 — 보정 값과 게이트에 따라 이중 양성 비율이 어떻게 바뀌는가',
    caption: '세포 5000 개(실제로는 −/− 60 %, FITC 단일 양성 25 %, PE 단일 양성 5 %, 이중 양성 10 %)를 한 번에 측정한 결과이다. 각 검출기 값은 ‘실제 세기 + 번짐 비율 × 다른 형광의 세기’에 광자 잡음을 더해 만든다. 왼쪽은 보정 전, 가운데는 보정 값 c 로 연립 방정식을 푼 뒤의 FITC–PE 점 도표이고, 점선이 4분면 문턱이며 모서리 숫자가 각 4분면의 비율이다. 점의 색은 그 사건의 실제 정체(회색 −/−, 초록 FITC+, 주황 PE+, 보라 이중 양성, 빨강 이중 세포)를 알려 준다. 보정이 모자라면 밝은 FITC+ 무리가 위로 기울어 문턱을 넘고(가짜 이중 양성), 지나치면 아래로 기울어 0 보다 작은 쪽으로 처진다(값이 아주 작으면 도표 아래 가장자리에 쌓인다). 기본값처럼 양성 무리가 밝으면 과보정해도 ++ 비율은 거의 그대로이지만, 양성 평균을 약 2000 으로 낮추고 퍼짐을 0.5 쯤으로 키운 뒤 과보정하면 PE 가 어두운 진짜 이중 양성 일부가 PE 음성 칸으로 잘못 떨어진다. 오른쪽 FSC-A–FSC-H 도표의 사각형이 단일 세포 게이트로, 켜면 이중 세포(면적만 큰 점)를 뺀다. 축은 0 근처를 선형으로, 큰 값을 로그로 보이는 변환(asinh)을 써서 보정 후 음수가 된 값도 보인다. 기본값은 예제 14 의 번짐(15 %, 2 %)과 문턱(1000)이다.',
    init: function (api) {
      var P = 'mj-flow-compensation';
      var st = { s1: 0.15, s2: 0.02, c1: 0, c2: 0, thr: 1000, dbl: 0.04, pos: 3.9, neg: 2.0, sd: 0.25, gate: false, seed: 1 };
      var ev = null;
      var cv = api.canvas({ aspect: function (w) { return w < 640 ? 2.6 : 0.42; }, label: '보정 전과 보정 후의 FITC–PE 점 도표, 전방 산란 면적과 높이 도표' });
      var ctx = cv.ctx;
      var rTrue = api.readout('실제 이중 양성 ');
      var rRaw = api.readout('보정 전 ++ ');
      var rComp = api.readout('보정 후 ++ ');
      var g1 = api.group();
      api.button('보정 = 번짐 값', function () { sC1.set(st.s1 * 100); sC2.set(st.s2 * 100); }, { primary: true, parent: g1 });
      var bGate = api.button('단일 세포 게이트: 꺼짐', function () {
        st.gate = !st.gate; bGate.setAttribute('aria-pressed', st.gate ? 'true' : 'false');
        bGate.textContent = '단일 세포 게이트: ' + (st.gate ? '켜짐' : '꺼짐'); draw();
      }, { toggle: true, parent: g1 });
      api.button('새 표본', function () { st.seed++; regen(); }, { parent: g1 });
      function pct(v) { return v.toFixed(1) + ' %'; }
      api.slider({ id: P + '-s1', label: '번짐 FITC → PE', min: 0, max: 40, step: 0.5, value: 15, format: pct, onInput: function (v) { st.s1 = v / 100; draw(); } });
      api.slider({ id: P + '-s2', label: '번짐 PE → FITC', min: 0, max: 10, step: 0.1, value: 2, format: pct, onInput: function (v) { st.s2 = v / 100; draw(); } });
      var sC1 = api.slider({ id: P + '-c1', label: '보정 값 c(FITC → PE)', min: 0, max: 40, step: 0.5, value: 0, format: pct, onInput: function (v) { st.c1 = v / 100; draw(); } });
      var sC2 = api.slider({ id: P + '-c2', label: '보정 값 c(PE → FITC)', min: 0, max: 10, step: 0.1, value: 0, format: pct, onInput: function (v) { st.c2 = v / 100; draw(); } });
      api.slider({ id: P + '-thr', label: '4분면 문턱', min: 2.3, max: 4, step: 0.05, value: 3,
        format: function (v) { return Math.round(Math.pow(10, v)).toLocaleString('ko-KR'); }, onInput: function (v) { st.thr = Math.pow(10, v); draw(); } });
      api.slider({ id: P + '-dbl', label: '이중 세포 비율', min: 0, max: 20, step: 1, value: 4, format: function (v) { return v.toFixed(0) + ' %'; }, onInput: function (v) { st.dbl = v / 100; regen(); } });
      api.slider({ id: P + '-pos', label: '양성 무리 평균', min: 3.0, max: 4.6, step: 0.05, value: 3.9,
        format: function (v) { return Math.round(Math.pow(10, v)).toLocaleString('ko-KR'); }, onInput: function (v) { st.pos = v; regen(); } });
      api.slider({ id: P + '-neg', label: '음성 무리 평균', min: 1.3, max: 2.8, step: 0.05, value: 2.0,
        format: function (v) { return Math.round(Math.pow(10, v)).toLocaleString('ko-KR'); }, onInput: function (v) { st.neg = v; regen(); } });
      api.slider({ id: P + '-sd', label: '무리의 퍼짐(log₁₀ 표준 편차)', min: 0.1, max: 0.5, step: 0.01, value: 0.25,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sd = v; regen(); } });

      function regen() { ev = makeEvents({ neg: st.neg, pos: st.pos, sd: st.sd, dbl: st.dbl, seed: st.seed }); draw(); }

      // asinh 축: 0 근처 선형, 큰 값 로그
      var CO = 120, XLO = -600, XHI = 2.6e5;
      function tr(x) { return Math.log(x / CO + Math.sqrt(x * x / (CO * CO) + 1)); }
      var TLO = tr(XLO), THI = tr(XHI);
      var GATE = { a0: 30000, a1: 90000, r0: 0.85, r1: 1.02 };   // 단일 세포: H/A 가 0.85~1.02, A 가 3만~9만
      function inGate(e) { var r = e.H / e.A; return e.A > GATE.a0 && e.A < GATE.a1 && r > GATE.r0 && r < GATE.r1; }

      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 640) {
          var s = Math.min(w - 64, h * 0.38);
          var x0 = (w - s) / 2 + 22;
          return { a: { x: x0, y: 26, w: s, h: s }, b: { x: x0, y: s + 104, w: s, h: s }, c: { x: x0, y: 2 * s + 182, w: s, h: Math.max(60, h - 2 * s - 226) } };
        }
        var s2 = Math.min(h - 70, (w - 220) / 2.6);
        return { a: { x: 60, y: 26, w: s2, h: s2 }, b: { x: 60 + s2 + 70, y: 26, w: s2, h: s2 }, c: { x: 60 + 2 * s2 + 150, y: 26, w: w - (60 + 2 * s2 + 150) - 12, h: s2 } };
      }
      function colorOf(T, e) { return e.k === 4 ? T.figRed : [T.figMuted, T.figGreen, T.figAmber, T.figViolet][e.k]; }
      function txt(T, s, x, y, al, bl, col, size) { ctx.fillStyle = col || T.figInk; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.textAlign = al; ctx.textBaseline = bl; ctx.fillText(s, x, y); }
      function frame(T, r, title, xl, yl) {
        ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h);
        txt(T, title, r.x + r.w / 2, r.y - 8, 'center', 'bottom', T.figInk, 13);
        txt(T, xl, r.x + r.w / 2, r.y + r.h + 20, 'center', 'top');
        ctx.save(); ctx.translate(r.x - 44, r.y + r.h / 2); ctx.rotate(-Math.PI / 2); txt(T, yl, 0, 0, 'center', 'middle'); ctx.restore();
      }
      function fluoAxes(T, r) {
        var mx = function (x) { return r.x + (tr(x) - TLO) / (THI - TLO) * r.w; }, my = function (y) { return r.y + r.h - (tr(y) - TLO) / (THI - TLO) * r.h; };
        [[0, '0'], [1e3, '10³'], [1e4, '10⁴'], [1e5, '10⁵']].forEach(function (tk) {
          txt(T, tk[1], mx(tk[0]), r.y + r.h + 4, 'center', 'top', T.figMuted, 11);
          txt(T, tk[1], r.x - 5, my(tk[0]), 'right', 'middle', T.figMuted, 11);
        });
        return { mx: mx, my: my };
      }
      function scatter(T, r, pts, keep) {
        var m = fluoAxes(T, r), q = [0, 0, 0, 0], n = 0, ds = r.w > 300 ? 2 : 1.6;
        ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
        ctx.globalAlpha = 0.55;
        for (var i = 0; i < ev.length; i++) {
          if (!keep[i]) continue;
          var x = pts[i][0], y = pts[i][1];
          ctx.fillStyle = colorOf(T, ev[i]);
          ctx.fillRect(m.mx(Math.max(XLO, x)) - ds / 2, m.my(Math.max(XLO, y)) - ds / 2, ds, ds);
          q[(x > st.thr ? 1 : 0) + (y > st.thr ? 2 : 0)]++; n++;
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(m.mx(st.thr), r.y); ctx.lineTo(m.mx(st.thr), r.y + r.h); ctx.moveTo(r.x, m.my(st.thr)); ctx.lineTo(r.x + r.w, m.my(st.thr)); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
        var f = function (k) { return n ? (100 * q[k] / n).toFixed(1) + '%' : '–'; };
        txt(T, f(2), r.x + 5, r.y + 4, 'left', 'top', T.figInk, 12);
        txt(T, f(3), r.x + r.w - 5, r.y + 4, 'right', 'top', T.figViolet, 12);
        txt(T, f(0), r.x + 5, r.y + r.h - 4, 'left', 'bottom', T.figInk, 12);
        txt(T, f(1), r.x + r.w - 5, r.y + r.h - 4, 'right', 'bottom', T.figInk, 12);
        return n ? 100 * q[3] / n : 0;
      }
      function draw() {
        if (!ev) return;
        var T = api.tokens(), L = layout();
        ctx.clearRect(0, 0, cv.w, cv.h);
        var raw = [], comp = [], keep = [], nk = 0, nt = 0;
        for (var i = 0; i < ev.length; i++) {
          var e = ev[i], m = measure(e, st.s1, st.s2);
          raw.push(m); comp.push(compensate(m, st.c1, st.c2));
          keep.push(!st.gate || inGate(e));
          if (keep[i]) { nk++; if (e.F > st.thr && e.P > st.thr) nt++; }
        }
        frame(T, L.a, '보정 전', 'FITC 검출기', 'PE 검출기');
        var pr = scatter(T, L.a, raw, keep);
        frame(T, L.b, '보정 후', '보정한 FITC', '보정한 PE');
        var pc = scatter(T, L.b, comp, keep);
        // FSC-A–FSC-H
        var c = L.c;
        frame(T, c, '이중 세포 거르기', 'FSC-A (×10³)', 'FSC-H (×10³)');
        var AM = 200000, HM = 120000;
        var ax = function (a) { return c.x + a / AM * c.w; }, ay = function (hh) { return c.y + c.h - hh / HM * c.h; };
        [0, 100, 200].forEach(function (v) { txt(T, String(v), ax(v * 1000), c.y + c.h + 4, 'center', 'top', T.figMuted, 11); });
        [0, 50, 100].forEach(function (v) { txt(T, String(v), c.x - 5, ay(v * 1000), 'right', 'middle', T.figMuted, 11); });
        ctx.save(); ctx.beginPath(); ctx.rect(c.x, c.y, c.w, c.h); ctx.clip();
        ctx.globalAlpha = 0.5;
        for (i = 0; i < ev.length; i++) { ctx.fillStyle = ev[i].k === 4 ? T.figRed : T.figMuted; ctx.fillRect(ax(ev[i].A) - 0.8, ay(ev[i].H) - 0.8, 1.6, 1.6); }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = st.gate ? T.figBlue : T.figMuted; ctx.lineWidth = st.gate ? 2 : 1.2; ctx.setLineDash(st.gate ? [] : [4, 4]);
        ctx.beginPath();
        ctx.moveTo(ax(GATE.a0), ay(GATE.a0 * GATE.r0)); ctx.lineTo(ax(GATE.a1), ay(GATE.a1 * GATE.r0));
        ctx.lineTo(ax(GATE.a1), ay(GATE.a1 * GATE.r1)); ctx.lineTo(ax(GATE.a0), ay(GATE.a0 * GATE.r1)); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
        txt(T, st.gate ? '게이트 안만 표시' : '게이트 꺼짐', c.x + 5, c.y + 4, 'left', 'top', st.gate ? T.figBlue : T.figMuted, 11);
        rTrue.set(pct(nk ? 100 * nt / nk : 0));
        rRaw.set(pct(pr)); rComp.set(pct(pc));
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      regen();
    }
  });
})();
