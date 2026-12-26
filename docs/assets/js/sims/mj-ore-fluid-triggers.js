/* 광물·암석학 10 ⑥ 열수의 운반과 침전: 통로를 따라가며 냉각·비등·희석·중화가 일어날 때
   염화물 착물 금속(아연)과 황화수소 착물 금속(금)의 용존 농도와 칸별 침전량이 어떻게 갈라지는지 보여 준다.
   용해도는 디딤돌 2 의 화학량론 그대로 — 아연 ∝ m(H+)^2 m(Cl-)^4 / m(H2S), 금 ∝ m(H2S)^2 — 에 온도 항을 곱해 쓴다. */
Sims.register('mj-ore-fluid-triggers', {
  title: '열수의 통로 — 어디서 무엇이 떨어지는가',
  caption: '유체가 왼쪽 깊은 곳에서 오른쪽 얕은 곳으로 흐르는 통로다. 출발 온도와 출발 염분을 정하고 통로에서 일어나는 사건을 골라 보자. 출발 염분은 실을 수 있는 아연의 양을 정한다(염분의 네제곱에 비례 — 염분을 반으로 줄이면 16분의 1). 다만 곡선과 막대는 출발 농도를 1 로 둔 상대값이라 염분을 바꾸어도 모양은 그대로이고, 숫자 칸의 「실린 아연」만 바뀐다. 아래 칸의 실선은 용존 농도(로그 눈금, 출발 농도를 1 로 둔 상대값), 막대는 그 칸에 침전한 양이다. 용해도는 디딤돌 2 의 화학량론을 그대로 쓴다 — 아연(염화물 착물)은 m(H⁺)²·m(Cl⁻)⁴/m(H₂S) 에, 금(황화수소 착물)은 m(H₂S)² 에 비례하고, 둘 다 온도가 내려가면 줄어든다(아연 쪽이 온도에 더 민감하다). 비등 칸에서는 H₂S 가 기체로 빠지고 CO₂ 가 함께 빠져 pH 가 오르며 남은 염수가 조금 진해진다. 「냉각+비등」에서는 금이 한두 칸에 몰려 떨어지고 아연은 통로 전체에 완만하게 퍼지며, 「냉각+희석」에서는 그 반대가 된다 — 지수가 4 인 염화물 착물이 희석에 치명적이기 때문이다. 「냉각+중화」에서는 중화가 아연만 더 떨어뜨리고, 금은 냉각으로 떨어지는 몫 그대로다. 단순화: 1차원 정상 흐름, 활동도 계수 1, 광물은 포화하는 즉시 그 자리에 침전하고 다시 녹지 않는다. 희석은 본문 예제 2 처럼 염화 이온만 묽어지는 것으로 다루었고, 온도 항의 계수와 사건의 세기는 경향을 보이기 위한 모형 값이다.',
  init: function (api) {
    var N = 40, ZONE = [10, 13];
    var st = { T0: 320, W0: 8, ev: 'none', metal: 'both' };
    var BZ = 1.8, BA = 0.7, PH0 = 4.5, DT = 140;
    var EVN = { none: '냉각만', boil: '냉각+비등', dil: '냉각+희석', neu: '냉각+중화' };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.62; }, label: '열수 통로를 따라간 용존 농도와 칸별 침전량' });
    var ctx = cv.ctx;
    var rEv = api.readout('사건 ');
    var rZn = api.readout('아연 ');
    var rAu = api.readout('금 ');
    var rLd = api.readout('실린 아연 ');

    function profile() {
      var ph = PH0, cl = st.W0, h2s = 1, out = [];
      for (var i = 0; i < N; i++) {
        var T = st.T0 - DT * i / (N - 1);
        if (st.ev === 'boil' && i >= ZONE[0] && i < ZONE[1]) { h2s *= 0.35; ph += 0.30; cl *= 1.03; }
        if (st.ev === 'dil' && i >= ZONE[0] && i < ZONE[1]) { cl *= 0.55; }
        if (st.ev === 'neu' && i >= ZONE[0] && i < ZONE[1] + 4) { ph += 0.22; }
        out.push({ T: T, ph: ph, cl: cl, h2s: h2s });
      }
      return out;
    }
    function solub(m, p) {
      var ft = Math.pow(10, -(m === 'zn' ? BZ : BA) * (1000 / (p.T + 273.15) - 1000 / (st.T0 + 273.15)));
      if (m === 'zn') return ft * Math.pow(Math.pow(10, -p.ph), 2) * Math.pow(p.cl, 4) / p.h2s;
      return ft * p.h2s * p.h2s;
    }
    function solve(m, pr) {
      var S = pr.map(function (p) { return solub(m, p); });
      var C = [1], dep = [0], i;
      for (i = 1; i < N; i++) {
        var c = Math.min(C[i - 1], S[i] / S[0]);
        dep.push(C[i - 1] - c); C.push(c);
      }
      var tot = 0, mx = 0, mi = 0;
      for (i = 0; i < N; i++) { tot += dep[i]; if (dep[i] > mx) { mx = dep[i]; mi = i; } }
      return { C: C, dep: dep, tot: tot, mx: mx, mi: mi };
    }

    function load() {   // 출발점에서 실을 수 있는 아연의 양 — 염분 8 wt% 때를 1 로 둔 배수 (m(Cl-)^4)
      var n = Math.pow(st.W0 / 8, 4);
      if (n >= 100) return String(Math.round(n));
      if (n >= 1) return n.toFixed(1);
      if (n >= 0.1) return n.toFixed(2);
      return '1/' + Math.round(1 / n);
    }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { p: { x: 48, y: 24, w: w - 70, h: 86 }, g: { x: 48, y: 170, w: w - 112, h: h - 242 } };
      return { p: { x: 60, y: 26, w: w - 96, h: 104 }, g: { x: 60, y: 184, w: w - 128, h: h - 254 } };
    }
    function line(pts, col, lw, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []);
      ctx.beginPath();
      pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.stroke(); ctx.setLineDash([]);
    }

    function draw() {
      var T = api.tokens(), L = layout(), pr = profile();
      var zn = solve('zn', pr), au = solve('au', pr);
      ctx.clearRect(0, 0, cv.w, cv.h);
      var showZ = st.metal !== 'au', showA = st.metal !== 'zn';

      // ── 통로 ──
      var P = L.p, cw = P.w / N;
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x, P.y, P.w, P.h);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(P.x, P.y, P.w, P.h);
      var lanes = [];
      if (showZ) lanes.push({ r: zn, col: T.figBlue, nm: '아연' });
      if (showA) lanes.push({ r: au, col: T.figAmber, nm: '금' });
      var ly0 = P.y + P.h * 0.38, lh = (P.h * 0.62) / lanes.length;
      var best = 1e-9;
      lanes.forEach(function (ln) { best = Math.max(best, ln.r.mx); });
      lanes.forEach(function (ln, k) {
        for (var i = 0; i < N; i++) {
          if (ln.r.dep[i] <= 0) continue;
          ctx.globalAlpha = Math.min(1, 0.12 + 0.88 * ln.r.dep[i] / best);
          ctx.fillStyle = ln.col;
          ctx.fillRect(P.x + i * cw, ly0 + k * lh + 2, cw, lh - 4);
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = ln.col; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(ln.nm, P.x - 6, ly0 + k * lh + lh / 2);
      });
      if (st.ev !== 'none') {
        var z0 = P.x + ZONE[0] * cw, z1 = P.x + (st.ev === 'neu' ? ZONE[1] + 4 : ZONE[1]) * cw;
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
        ctx.strokeRect(z0, P.y + 1, z1 - z0, P.h - 2); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(EVN[st.ev].replace('냉각+', ''), (z0 + z1) / 2, P.y - 3);
      }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('깊은 곳 ' + Math.round(st.T0) + ' \u2103', P.x + 4, P.y + 5);
      ctx.textAlign = 'right';
      ctx.fillText('얕은 곳 ' + Math.round(st.T0 - DT) + ' \u2103', P.x + P.w - 4, P.y + 5);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      ctx.fillText((cv.w < 560 ? '' : '유체가 흐르는 통로 \u2014 ') + '칸의 색이 꽉 찰수록 그 칸에 침전한 양이 많다', P.x + P.w / 2, P.y + P.h + 6);
      // 흐름 화살표
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(P.x + 10, P.y + Math.max(25, P.h * 0.22)); ctx.lineTo(P.x + P.w - 16, P.y + Math.max(25, P.h * 0.22)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(P.x + P.w - 16, P.y + Math.max(25, P.h * 0.22) - 5); ctx.lineTo(P.x + P.w - 6, P.y + Math.max(25, P.h * 0.22)); ctx.lineTo(P.x + P.w - 16, P.y + Math.max(25, P.h * 0.22) + 5); ctx.fillStyle = T.figMuted; ctx.fill();

      // ── 그래프 ──
      var G = L.g, LO = -5, HI = 0.3;
      var gx = function (i) { return G.x + (i + 0.5) / N * G.w; };
      var gy = function (v) { return G.y + G.h - (Math.log10(Math.max(v, Math.pow(10, LO))) - LO) / (HI - LO) * G.h; };
      var bpeak = 0.05;
      if (showZ) bpeak = Math.max(bpeak, zn.mx);
      if (showA) bpeak = Math.max(bpeak, au.mx);
      var bmax = 1;
      [0.1, 0.2, 0.4, 0.6, 0.8, 1].some(function (v) { if (bpeak <= v * 0.96) { bmax = v; return true; } return false; });
      var by = function (v) { return G.y + G.h - v / bmax * G.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      for (var e = LO + 1; e <= 0; e++) { ctx.beginPath(); ctx.moveTo(G.x, gy(Math.pow(10, e))); ctx.lineTo(G.x + G.w, gy(Math.pow(10, e))); ctx.stroke(); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(G.x, G.y, G.w, G.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (e = LO; e <= 0; e++) ctx.fillText(e === 0 ? '1' : '10' + String(e).replace('-', '\u207b').replace(/[1-5]/g, function (c) { return '\u00b9\u00b2\u00b3\u2074\u2075'[+c - 1]; }), G.x - 5, gy(Math.pow(10, e)));
      ctx.save(); ctx.translate(G.x - 40, G.y + G.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('용존 농도 (출발 = 1, 로그)', 0, 0); ctx.restore();
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('통로를 따라간 거리', G.x + G.w / 2, G.y + G.h + 18);
      ctx.save(); ctx.translate(G.x + G.w + 52, G.y + G.h / 2); ctx.rotate(Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText('칸별 침전량 (몫)', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      [0, 0.5, 1].forEach(function (u) { ctx.fillText((bmax * u).toFixed(2), G.x + G.w + 5, by(bmax * u) - 5); });

      var sets = [];
      if (showZ) sets.push({ r: zn, col: T.figBlue, nm: '아연', dash: null, off: -0.22 });
      if (showA) sets.push({ r: au, col: T.figAmber, nm: '금', dash: [7, 4], off: 0.22 });
      sets.forEach(function (s) {
        ctx.fillStyle = s.col; ctx.globalAlpha = 0.55;
        for (var i = 0; i < N; i++) {
          if (s.r.dep[i] <= 0) continue;
          var bw = G.w / N * 0.42;
          ctx.fillRect(gx(i) + s.off * G.w / N - bw / 2, by(s.r.dep[i]), bw, G.y + G.h - by(s.r.dep[i]));
        }
        ctx.globalAlpha = 1;
        line(s.r.C.map(function (c, i) { return [gx(i), gy(c)]; }), s.col, 2.6, s.dash);
      });
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      var lx = G.x, ly = G.y - 22;
      if (showZ) { ctx.fillStyle = T.figBlue; ctx.fillText('\u2014 아연 (염화물 착물)', lx, ly); lx += 132; }
      if (showA) { ctx.fillStyle = T.figAmber; ctx.fillText('- - 금 (황화수소 착물)', lx, ly); lx += 142; }
      ctx.fillStyle = T.figMuted;
      if (cv.w < 560) ctx.fillText('막대 = 그 칸에 침전한 몫 (오른쪽 눈금)', G.x, G.y + G.h + 36);
      else ctx.fillText('막대 = 그 칸에 침전한 몫 (오른쪽 눈금)', lx, ly);
    }

    function readouts() {
      var pr = profile(), zn = solve('zn', pr), au = solve('au', pr);
      rEv.set(EVN[st.ev] + ' \u00b7 출발 ' + Math.round(st.T0) + ' \u2103 \u00b7 염분 ' + st.W0.toFixed(0) + ' wt% \u00b7 pH ' + PH0.toFixed(1) + ' \u2192 ' + pr[N - 1].ph.toFixed(2));
      rZn.set('전체 침전 ' + (zn.tot * 100).toFixed(0) + ' %, 가장 많은 칸이 ' + (zn.mx * 100).toFixed(0) + ' %');
      rLd.set('염분 8 wt% 때의 ' + load() + '배');
      rAu.set('전체 침전 ' + (au.tot * 100).toFixed(0) + ' %, 가장 많은 칸이 ' + (au.mx * 100).toFixed(0) + ' %');
    }
    function update() { draw(); readouts(); }
    api.onResize(draw);

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-ore-fluid-triggers-t', label: '출발 온도 (\u2103)', min: 150, max: 500, step: 5, value: st.T0,
      format: function (v) { return String(Math.round(v)); }, onInput: function (v) { st.T0 = v; update(); } });
    api.slider({ parent: g1, id: 'mj-ore-fluid-triggers-w', label: '출발 염분 (wt% NaCl 상당)', min: 1, max: 40, step: 1, value: st.W0,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.W0 = v; update(); } });

    var g2 = api.group(), evb = {};
    ['none', 'boil', 'dil', 'neu'].forEach(function (k) {
      evb[k] = api.button(EVN[k], function () {
        st.ev = k; Object.keys(evb).forEach(function (j) { evb[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
        update();
      }, { parent: g2, toggle: true });
      evb[k].setAttribute('aria-pressed', k === st.ev ? 'true' : 'false');
    });
    var g3 = api.group(), mb = {}, MN = { zn: '아연만', au: '금만', both: '둘 다' };
    ['zn', 'au', 'both'].forEach(function (k) {
      mb[k] = api.button(MN[k], function () {
        st.metal = k; Object.keys(mb).forEach(function (j) { mb[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
        update();
      }, { parent: g3, toggle: true });
      mb[k].setAttribute('aria-pressed', k === st.metal ? 'true' : 'false');
    });

    update();
  },
});
