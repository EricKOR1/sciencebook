/* 미생물학 4 ⑮ 공영양 수소 분압 실험대: 지방산·알코올 산화균과 수소 소비균의 ΔG′ 를 p(H₂) 에 대해 그리고,
   둘 다 최소 에너지 아래인 창을 칠한다. 오른쪽(좁은 화면은 아래)은 두 무리를 함께 기르는 간단한 모형으로
   p(H₂) 가 창 안으로 스스로 맞춰지는 것을 시간 기록으로 보여 준다(기록은 빈 채로 시작).
   ΔG′ = ΔG′° + RT ln Q, 표준 자유 에너지의 온도 변화는 무시(RT 만 바뀜). */
Sims.register('mj-syntrophy-h2-bench', {
  title: '공영양 수소 분압 실험대 — 에너지 창과 수소의 자기 조절',
  caption: '왼쪽(좁은 화면에서는 위) 그래프는 산화균(실선)과 수소 소비균(점선)이 반응 한 번으로 얻는 ΔG′ 를 수소 분압에 대해 그린 것이다. 두 선이 모두 최소 에너지(가로 점선) 아래인 구간이 공영양의 창(초록)이다. 기질과 소비균, 농도, 온도, 최소 에너지를 바꾸며 창이 넓어지고 좁아지고 닫히는 것을 보자. 시작을 누르면 두 무리를 함께 기르는 모형이 돌아간다: 산화균이 내놓는 H₂ 와 소비균이 쓰는 H₂ 가 맞아떨어지는 분압이 매 순간 정해지고(수소 웅덩이는 아주 작아 금방 맞춰진다고 본다), 각 무리는 얻는 에너지가 최소 에너지보다 클수록 빨리 자란다. 왼쪽 그래프 아래의 초록 삼각형이 모형의 지금 분압이다. 창이 좁으면 두 무리 모두 문턱 가까이에서 겨우 버티고, 소비균을 빼면 수소가 쌓여 산화균이 멈춘다. 가정: 25 °C 의 ΔG′° 를 그대로 쓰고 RT 만 온도에 따라 바꾼다. [HCO₃⁻] = 20 mM, p(CH₄) = 0.6 bar, p(CO₂) = 0.4 bar, [SO₄²⁻] = 20 mM, [HS⁻] = 1 mM. 위에 적힌 ΔG′° 는 HCO₃⁻ 와 pH 7 을 기준으로 한 값이다(젖산의 −4.0 은 생성 자유 에너지로 계산한 값). 생장 모형의 속도 상수는 모양을 보이기 위한 임의의 값이다.',
  init: function (api) {
    var SUBS = {
      eth: { name: '에탄올', dG0: 9.6, n: 2, q: function (S, A) { return A / S; }, eq: '에탄올 + H₂O → 아세트산⁻ + H⁺ + 2H₂' },
      but: { name: '뷰티르산', dG0: 48.3, n: 2, q: function (S, A) { return A * A / S; }, eq: '뷰티르산⁻ + 2H₂O → 2아세트산⁻ + H⁺ + 2H₂' },
      pro: { name: '프로피온산', dG0: 76.5, n: 3, q: function (S, A) { return A * 0.020 / S; }, eq: '프로피온산⁻ + 3H₂O → 아세트산⁻ + HCO₃⁻ + H⁺ + 3H₂' },
      lac: { name: '젖산', dG0: -4.0, n: 2, q: function (S, A) { return A * 0.020 / S; }, eq: '젖산⁻ + 2H₂O → 아세트산⁻ + HCO₃⁻ + H⁺ + 2H₂' },
    };
    var CONS = {
      ch4: { name: '메테인 생성균', dG0: -130.8, q: function () { return 0.6 / 0.4; } },
      so4: { name: '황산염 환원균', dG0: -152.2, q: function () { return 0.001 / 0.020; } },
      ace: { name: '아세트산 생성균', dG0: -94.9, q: function (A) { return A / (0.4 * 0.4); } },
    };
    var st = { sub: 'eth', con: 'ch4', S: 10, A: 1, T: 25, Emin: -20, pv: 10,
      run: false, cons: true, t: 0, p: null, X1: 0.05, X2: 0.05, rec: [] };
    var TMAX = 60;

    function RT() { return 8.314e-3 * (st.T + 273.15); }
    function dG1(pPa) { var s = SUBS[st.sub]; return s.dG0 + RT() * Math.log(s.q(st.S / 1000, st.A / 1000)) + s.n * RT() * Math.log(pPa / 1e5); }
    function dG2(pPa) { var c = CONS[st.con]; return c.dG0 + RT() * Math.log(c.q(st.A / 1000)) - 4 * RT() * Math.log(pPa / 1e5); }
    function pAt1(E) { var s = SUBS[st.sub]; return 1e5 * Math.exp((E - s.dG0 - RT() * Math.log(s.q(st.S / 1000, st.A / 1000))) / (s.n * RT())); }
    function pAt2(E) { var c = CONS[st.con]; return 1e5 * Math.exp((c.dG0 + RT() * Math.log(c.q(st.A / 1000)) - E) / (4 * RT())); }
    function windowPa() { var lo = pAt2(st.Emin), hi = pAt1(st.Emin); return { lo: lo, hi: hi, open: lo < hi }; }

    // ── 생장 모형 ──
    function F(dG) { var v = 1 - Math.exp((dG - st.Emin) / (2 * RT())); return v > 0 ? Math.min(v, 1) : 0; }
    function r1(p) { return 1.0 * st.X1 * F(dG1(p)); }
    function r2(p) { return st.cons ? 1.0 * st.X2 * F(dG2(p)) * p / (p + 5) : 0; }
    function pSteady() {
      var n = SUBS[st.sub].n, lo = Math.log(1e-4), hi = Math.log(1e5);
      for (var i = 0; i < 60; i++) {
        var m = (lo + hi) / 2, p = Math.exp(m);
        if (n * r1(p) - 4 * r2(p) > 0) lo = m; else hi = m;
      }
      return Math.exp((lo + hi) / 2);
    }
    function step(dt) {
      var ps = pSteady();
      if (st.p == null) st.p = ps; else st.p = Math.exp(Math.log(st.p) + (Math.log(ps) - Math.log(st.p)) * Math.min(1, dt * 3));
      var p = st.p;
      var g1 = 0.6 * F(dG1(p)), g2 = st.cons ? 0.6 * F(dG2(p)) * p / (p + 5) : 0, b = 0.04;
      st.X1 += dt * st.X1 * (g1 * (1 - st.X1) - b);
      st.X2 += dt * st.X2 * (g2 * (1 - st.X2) - b);
      st.X1 = Math.max(st.X1, 1e-4); st.X2 = Math.max(st.X2, 1e-4);
      st.t += dt;
      st.rec.push({ t: st.t, p: p, X1: st.X1, X2: st.X2 });
      if (st.t >= TMAX) { st.run = false; runBtn.textContent = '시작'; runBtn.setAttribute('aria-pressed', 'false'); loop.pause(); }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.5; }, label: '수소 분압에 따른 두 무리의 ΔG′ 와 공영양 창, 함께 기르기 기록' });
    var ctx = cv.ctx;
    var rE = api.readout('');
    var rW = api.readout('');
    var rG = api.readout('');
    var rS = api.readout('');

    function pfmt(p) { return p >= 100 ? Math.round(p).toLocaleString('en-US') + ' Pa' : p >= 1 ? p.toFixed(2) + ' Pa' : p >= 0.01 ? p.toFixed(3) + ' Pa' : p.toExponential(1) + ' Pa'; }
    function m(v, d) { return v.toFixed(d).replace('-', '−'); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, A, B;
      if (narrow) { A = { x: 52, y: 30, w: w - 66, h: h * 0.5 - 70 }; B = { x: 52, y: h * 0.5 + 34, w: w - 100, h: h * 0.5 - 96 }; }
      else { A = { x: 56, y: 30, w: w * 0.52 - 70, h: h - 92 }; B = { x: w * 0.52 + 46, y: 30, w: w * 0.48 - 100, h: h - 92 }; }
      ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
      // ── 창 그래프 ──
      var lx0 = Math.log10(0.01), lx1 = Math.log10(1000), y0 = 40, y1 = -60;
      function X(p) { return A.x + (Math.log10(p) - lx0) / (lx1 - lx0) * A.w; }
      function Y(g) { return A.y + (y0 - g) / (y0 - y1) * A.h; }
      var W = windowPa();
      if (!st.cons) W.open = false;
      if (W.open) {
        var a = Math.max(W.lo, 0.01), b2 = Math.min(W.hi, 1000);
        if (b2 > a) { ctx.fillStyle = T.figSoftGreen; ctx.fillRect(X(a), A.y, X(b2) - X(a), A.h); }
      }
      ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0.01, 0.1, 1, 10, 100, 1000].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(X(p), A.y); ctx.lineTo(X(p), A.y + A.h); ctx.stroke();
        ctx.fillText(p >= 1 ? String(p) : String(p), X(p), A.y + A.h + 15);
      });
      ctx.textAlign = 'right';
      for (var g = 40; g >= -60; g -= 20) {
        ctx.beginPath(); ctx.moveTo(A.x, Y(g)); ctx.lineTo(A.x + A.w, Y(g)); ctx.stroke();
        ctx.fillText(g < 0 ? '−' + (-g) : String(g), A.x - 6, Y(g) + 4);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('p(H₂) (Pa, 로그 눈금)', A.x + A.w / 2, A.y + A.h + 32);
      ctx.save(); ctx.translate(A.x - 40, A.y + A.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ΔG′ (kJ/mol)', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('에너지 창 — ' + SUBS[st.sub].name + ' 산화 + ' + CONS[st.con].name, A.x, A.y - 12);
      // 최소 에너지
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(A.x, Y(st.Emin)); ctx.lineTo(A.x + A.w, Y(st.Emin)); ctx.stroke();
      ctx.setLineDash([]);
      function curve(fn, col, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.setLineDash(dash || []);
        ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var lp = lx0 + (lx1 - lx0) * i / 120, p = Math.pow(10, lp); var yy = Y(fn(p)); if (i) ctx.lineTo(X(p), yy); else ctx.moveTo(X(p), yy); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      curve(dG1, T.figBlue);
      curve(dG2, T.figAmber, [7, 4]);
      // 보는 분압
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(X(st.pv), A.y); ctx.lineTo(X(st.pv), A.y + A.h); ctx.stroke();
      [[dG1(st.pv), T.figBlue], [dG2(st.pv), T.figAmber]].forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(X(st.pv), Y(q[0]), 4.5, 0, 7); ctx.fill(); });
      if (st.p != null && st.rec.length) {
        var pp = Math.min(Math.max(st.p, 0.01), 1000);
        ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(X(pp), A.y + A.h - 2); ctx.lineTo(X(pp) - 7, A.y + A.h - 14); ctx.lineTo(X(pp) + 7, A.y + A.h - 14); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lgx = A.x + 8, lgy = A.y + 16;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(lgx - 4, lgy - 12, 150, 54); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(lgx, lgy - 4); ctx.lineTo(lgx + 22, lgy - 4); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText(SUBS[st.sub].name + ' 산화균', lgx + 28, lgy);
      ctx.strokeStyle = T.figAmber; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(lgx, lgy + 14); ctx.lineTo(lgx + 22, lgy + 14); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText(CONS[st.con].name, lgx + 28, lgy + 18);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(lgx, lgy + 32); ctx.lineTo(lgx + 22, lgy + 32); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('최소 에너지', lgx + 28, lgy + 36);
      if (!W.open) {
        ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = 'right';
        ctx.fillText(st.cons ? '창이 닫혔다' : '소비균 없음 — 창이 없다', A.x + A.w - 8, A.y + A.h - 10);
      }
      // ── 기록 ──
      ctx.font = 'bold 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('함께 기르기 기록', B.x, B.y - 12);
      var tl0 = Math.log10(0.01), tl1 = Math.log10(1000);
      function BX(t) { return B.x + t / TMAX * B.w; }
      function BY(p) { return B.y + (tl1 - Math.log10(Math.min(Math.max(p, 0.01), 1000))) / (tl1 - tl0) * B.h; }
      function BY2(x) { return B.y + (1 - x) * B.h; }
      ctx.font = '12px ' + T.fontBody; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      if (W.open) {
        ctx.fillStyle = T.figSoftGreen;
        var ya = BY(Math.min(W.hi, 1000)), yb = BY(Math.max(W.lo, 0.01));
        if (yb > ya) ctx.fillRect(B.x, ya, B.w, yb - ya);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0.01, 1, 100].forEach(function (p) { ctx.beginPath(); ctx.moveTo(B.x, BY(p)); ctx.lineTo(B.x + B.w, BY(p)); ctx.stroke(); ctx.fillText(String(p), B.x - 6, BY(p) + 4); });
      ctx.textAlign = 'center';
      for (var t = 0; t <= TMAX; t += 20) ctx.fillText(String(t), BX(t), B.y + B.h + 15);
      ctx.fillStyle = T.figInk;
      ctx.fillText('시간 (일, 모형)', B.x + B.w / 2, B.y + B.h + 32);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figGreen;
      ctx.fillText('0', B.x + B.w + 6, B.y + B.h + 4); ctx.fillText('최대', B.x + B.w + 6, B.y + 8);
      ctx.save(); ctx.translate(B.x - 36, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText('p(H₂) (Pa)', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(B.x, B.y, B.w, B.h);
      if (!st.rec.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('시작을 누르면 기록이 그려진다', B.x + B.w / 2, B.y + B.h / 2);
      } else {
        function trace(fy, col, dash, lw) {
          ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.setLineDash(dash || []);
          ctx.beginPath();
          st.rec.forEach(function (r, i) { var xx = BX(r.t), yy = fy(r); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); });
          ctx.stroke(); ctx.setLineDash([]);
        }
        trace(function (r) { return BY2(r.X1); }, T.figBlue, [2, 3], 1.6);
        trace(function (r) { return BY2(r.X2); }, T.figAmber, [2, 3], 1.6);
        trace(function (r) { return BY(r.p); }, T.figGreen, null, 2.4);
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var ly = B.y + B.h + 50;
      ctx.fillStyle = T.figGreen; ctx.fillText('━ p(H₂)', B.x, ly);
      ctx.fillStyle = T.figBlue; ctx.fillText('┅ 산화균 양', B.x + 60, ly);
      ctx.fillStyle = T.figAmber; ctx.fillText('┅ 소비균 양', B.x + 140, ly);
    }
    function readouts() {
      var W = windowPa(), s0 = SUBS[st.sub];
      rE.set(s0.eq + ', ΔG′° ' + (s0.dG0 > 0 ? '+' : '') + m(s0.dG0, 1) + ' kJ/mol');
      rW.set(!st.cons ? '소비균 없음: 수소를 치울 짝이 없어 산화균 상한 ' + pfmt(W.hi) + ' 까지 쌓인다' : W.open ? '창: ' + pfmt(W.lo) + ' ~ ' + pfmt(W.hi) + ' (' + m(W.hi / W.lo, 1) + ' 배)' : '창 닫힘 (소비균 하한 ' + pfmt(W.lo) + ' > 산화균 상한 ' + pfmt(W.hi) + ')');
      rG.set(pfmt(st.pv) + ' 에서 ΔG′: 산화균 ' + m(dG1(st.pv), 1) + ', 소비균 ' + m(dG2(st.pv), 1) + ' kJ/mol');
      rS.set(st.rec.length ? '기르기 ' + st.t.toFixed(0) + ' 일: p(H₂) ' + pfmt(st.p) + (st.cons ? '' : ' (소비균 없음)') : '기르기: 아직 시작 전');
    }
    function update() { draw(); readouts(); }
    api.onResize(draw); api.onTheme(draw);
    var loop = api.loop(function (dt) {
      if (!st.run) return;
      var n = 6; for (var i = 0; i < n; i++) step(0.05);
      update();
    });

    // ── 조작 ──
    var g1 = api.group(), sb = {};
    Object.keys(SUBS).forEach(function (k) {
      sb[k] = api.button(SUBS[k].name, function () { st.sub = k; Object.keys(sb).forEach(function (j) { sb[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); update(); }, { parent: g1, toggle: true, pressed: k === st.sub });
    });
    var g2 = api.group(), cb = {};
    Object.keys(CONS).forEach(function (k) {
      cb[k] = api.button(CONS[k].name, function () { st.con = k; Object.keys(cb).forEach(function (j) { cb[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); update(); }, { parent: g2, toggle: true, pressed: k === st.con });
    });
    var g3 = api.group();
    api.slider({ parent: g3, id: 'mj-syntrophy-h2-bench-p', label: '보는 수소 분압', min: -2, max: 3, step: 0.01, value: Math.log10(st.pv),
      format: function (v) { return pfmt(Math.pow(10, v)); }, onInput: function (v) { st.pv = Math.pow(10, v); update(); } });
    api.slider({ parent: g3, id: 'mj-syntrophy-h2-bench-s', label: '기질 농도', min: -1, max: 2, step: 0.01, value: Math.log10(st.S),
      format: function (v) { var x = Math.pow(10, v); return (x < 1 ? x.toFixed(2) : x < 10 ? x.toFixed(1) : x.toFixed(0)) + ' mM'; }, onInput: function (v) { st.S = Math.pow(10, v); update(); } });
    api.slider({ parent: g3, id: 'mj-syntrophy-h2-bench-a', label: '아세트산 농도', min: -2, max: 2, step: 0.01, value: Math.log10(st.A),
      format: function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(3) : x < 1 ? x.toFixed(2) : x < 10 ? x.toFixed(1) : x.toFixed(0)) + ' mM'; }, onInput: function (v) { st.A = Math.pow(10, v); update(); } });
    api.slider({ parent: g3, id: 'mj-syntrophy-h2-bench-t', label: '온도', min: 15, max: 55, step: 1, value: st.T,
      format: function (v) { return v + ' °C'; }, onInput: function (v) { st.T = v; update(); } });
    api.slider({ parent: g3, id: 'mj-syntrophy-h2-bench-e', label: '최소 에너지', min: -30, max: -5, step: 1, value: st.Emin,
      format: function (v) { return '−' + (-v) + ' kJ/mol'; }, onInput: function (v) { st.Emin = v; update(); } });
    var g4 = api.group();
    var runBtn = api.button('시작', function (b) {
      if (st.t >= TMAX) reset();
      st.run = !st.run; b.textContent = st.run ? '멈춤' : '시작'; b.setAttribute('aria-pressed', st.run ? 'true' : 'false');
      if (st.run) loop.play(); else loop.pause();
      update();
    }, { parent: g4, primary: true, toggle: true });
    var consBtn = api.button('소비균 빼기', function (b) {
      st.cons = !st.cons; b.textContent = st.cons ? '소비균 빼기' : '소비균 넣기'; b.setAttribute('aria-pressed', st.cons ? 'false' : 'true'); update();
    }, { parent: g4, toggle: true });
    function reset() { st.t = 0; st.p = null; st.X1 = 0.05; st.X2 = 0.05; st.rec = []; }
    api.button('기록 지우기', function () { reset(); st.run = false; runBtn.textContent = '시작'; runBtn.setAttribute('aria-pressed', 'false'); loop.pause(); update(); }, { parent: g4 });
    update();
  },
});
