/* 지구화학 6 열린계·닫힌계 방해석 용해(④~⑦): K_H 0.034, pK1 6.37, pK2 10.33, K_sp 4.5×10⁻⁹, γ = 1.
   물에 CaCO₃ 와 CO₂ 만 있으므로 알칼리도 Alk = [HCO₃⁻]+2[CO₃²⁻]+[OH⁻]−[H⁺] = 2[Ca²⁺].
   ① 녹는다: Ca 0→포화(열린계는 P 고정, 닫힌계는 DIC = DIC0 + Ca)  ② CO₂ 만 드나든다: Alk·Ca 고정, DIC 가 직선으로 변함  ③ 침전: P 는 동굴 공기에 고정, Ca → 새 포화값 */
Sims.register('mj-calcite-open-closed-cave', {
  title: '열린계·닫힌계 방해석 용해 — 토양에서 동굴까지',
  caption: '토양의 이산화 탄소 분압과 계의 종류를 고른 뒤 ①·②·③ 단추를 차례로 눌러 물 1 kg 을 따라가 보자. ②에서 이산화 탄소만 드나들 때 칼슘 이온과 알칼리도의 막대는 꼼짝하지 않고 용존 무기 탄소와 pH 만 바뀐다. ③에서 방해석이 침전하면 알칼리도와 칼슘 이온이 2 : 1 로 줄어든다. 같은 토양이라도 닫힌계에서는 이산화 탄소가 보충되지 않아 덜 녹는다. ' +
    '단순화: 25 ℃, 활동도 계수 1, 물에는 방해석과 이산화 탄소에서 온 것만 있다고 본다. 닫힌계는 순수한 물이 토양 기체와 평형을 이룬 뒤 공기와 끊기고 나서 방해석을 만난 것으로 셈했다. ②와 ③을 완전히 나누었고 ③이 끝나면 동굴 공기와도 방해석과도 평형이라고 보았다. 실제로는 두 일이 겹치고 평형에 이르기 전에 물방울이 떨어지기도 한다. 위의 그림은 모식이다.',
  init: function (api) {
    var ID = 'mj-calcite-open-closed-cave', KH = 0.034, K1 = Math.pow(10, -6.37), K2 = Math.pow(10, -10.33), KW = 1e-14, KSP = 4.5e-9;
    var st = { lp: -1.8, lc: -2.9, open: true, u: 1 }, target = null;
    function bis(f) { var a = 3, b = 12.5, i, m; for (i = 0; i < 70; i++) { m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; }   /* f 는 pH 에 대해 증가 */
    function alkP(ph, P) { var h = Math.pow(10, -ph), c = KH * P; return c * K1 / h + 2 * c * K1 * K2 / (h * h) + KW / h - h; }
    function alkD(ph, D) { var h = Math.pow(10, -ph), q = h * h + K1 * h + K1 * K2; return D * (K1 * h + 2 * K1 * K2) / q + KW / h - h; }
    function spec(ph, ca, P, D) {
      var h = Math.pow(10, -ph), q = h * h + K1 * h + K1 * K2; if (P != null) D = KH * P * q / (h * h);
      var c0 = D * h * h / q, c2 = D * K1 * K2 / q; return { ph: ph, ca: ca, alk: 2 * ca, dic: D, P: c0 / KH, co3: c2, om: ca * c2 / KSP };
    }
    function byP(ca, P) { return spec(bis(function (x) { return alkP(x, P) - 2 * ca; }), ca, P, null); }
    function byD(ca, D) { return spec(bis(function (x) { return alkD(x, D) - 2 * ca; }), ca, null, D); }
    function satCa(fn) { var a = 1e-7, b = 0.02, i, m; for (i = 0; i < 70; i++) { m = (a + b) / 2; if (fn(m).om < 1) a = m; else b = m; } return (a + b) / 2; }
    function ends() {
      var P = Math.pow(10, st.lp), Pc = Math.pow(10, st.lc), D0 = byP(0, P).dic;
      var w1 = st.open ? function (c) { return byP(c, P); } : function (c) { return byD(c, D0 + c); };
      var c1 = satCa(w1), w2 = byP(c1, Pc), c3 = satCa(function (c) { return byP(c, Pc); });
      return { w1: w1, c1: c1, s1: w1(c1), s2: w2, c3: c3, Pc: Pc };
    }
    function water(e, u) {
      if (u <= 1) return e.w1(e.c1 * u);
      if (u <= 2) return byD(e.c1, e.s1.dic + (e.s2.dic - e.s1.dic) * (u - 1));
      return byP(e.c1 + (e.c3 - e.c1) * (u - 2), e.Pc);
    }
    api.model = { byP: byP, byD: byD, satCa: satCa, ends: ends, water: water, st: st };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.62 : 0.84; }, label: '위는 토양과 석회암 틈, 동굴의 물방울, 종유석의 세 단계. 아래 왼쪽은 이산화 탄소 분압과 칼슘 이온의 도표에 그린 물의 길, 아래 오른쪽은 칼슘 이온·알칼리도·용존 무기 탄소의 막대와 포화 지수 눈금.' }), ctx = cv.ctx;
    var r0 = api.readout('지금 '), r1 = api.readout('pH '), r2 = api.readout('Ca²⁺ '), r3 = api.readout('알칼리도 '), r4 = api.readout('DIC '), r5 = api.readout('SI(방해석) '), r6 = api.readout('물이 품은 P(CO₂) ');
    function pf(v) { return '10' + v.toFixed(1).replace(/./g, function (c) { return c === '-' ? '⁻' : c === '.' ? '·' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }) + ' bar (' + (Math.pow(10, v) / 4.2e-4).toFixed(1) + ' × 대기)'; }
    api.slider({ id: ID + '-soil', label: '토양의 P(CO₂)', min: -3.4, max: -1, step: 0.1, value: st.lp, format: pf, onInput: function (v) { st.lp = v; draw(); } });
    api.slider({ id: ID + '-cave', label: '동굴 공기의 P(CO₂)', min: -3.4, max: -2, step: 0.1, value: st.lc, format: pf, onInput: function (v) { st.lc = v; draw(); } });
    var su = api.slider({ id: ID + '-step', label: '과정', min: 0, max: 3, step: 0.01, value: 1, format: function (v) { return v <= 1 ? '① ' + Math.round(v * 100) + ' %' : v <= 2 ? '② ' + Math.round((v - 1) * 100) + ' %' : '③ ' + Math.round((v - 2) * 100) + ' %'; }, onInput: function (v) { st.u = v; draw(); } });
    var g1 = api.group(), g2 = api.group();
    var bO = api.button('열린계', function () { st.open = true; tog(); }, { toggle: true, pressed: true, parent: g1 });
    var bC = api.button('닫힌계', function () { st.open = false; tog(); }, { toggle: true, pressed: false, parent: g1 });
    function tog() { bO.setAttribute('aria-pressed', st.open ? 'true' : 'false'); bC.setAttribute('aria-pressed', st.open ? 'false' : 'true'); draw(); }
    var lp = api.loop(function (dt) { if (target == null) { lp.pause(); return; } var u = Math.min(target, st.u + dt / 2.2); su.set(u); if (u >= target) { target = null; lp.pause(); } }); lp.pause();
    function go(k) { if (api.reduced) { su.set(k); return; } su.set(k - 1); target = k; lp.play(); }
    api.button('① 방해석을 녹인다', function () { go(1); }, { parent: g2 });
    api.button('② 동굴 공기와 CO₂ 를 주고받는다', function () { go(2); }, { parent: g2 });
    api.button('③ 방해석과 평형에 이른다', function () { go(3); }, { parent: g2 });
    function sg(v, k) { var s = Math.abs(v).toFixed(k); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, e = ends(), s = water(e, st.u), i, k = st.u <= 1 ? 0 : st.u <= 2 ? 1 : 2, si = s.ca > 0 ? Math.log10(s.om) : -Infinity, same = Math.abs(e.s2.dic - e.s1.dic) < 5e-7, out = e.s2.dic < e.s1.dic, ppt = !same && e.c3 < e.c1;   /* same: 토양과 동굴의 분압이 같아 ②·③ 에서 바뀌는 것이 없다 */
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, col, a, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, col, lw, dash) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function box(x, y, a, b, f, c, lw) { ctx.fillStyle = f; ctx.fillRect(x, y, a, b); if (c) { ctx.strokeStyle = c; ctx.lineWidth = lw || 1.2; ctx.strokeRect(x, y, a, b); } }
      function arr(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1); ln([[x1, y1], [x2, y2]], c, 2); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(a - 0.45), y2 - 8 * Math.sin(a - 0.45)); ctx.lineTo(x2 - 8 * Math.cos(a + 0.45), y2 - 8 * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
      function drop(x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r * 1.7); ctx.quadraticCurveTo(x + r * 1.2, y - r * 0.2, x + r * 0.9, y + r * 0.3); ctx.arc(x, y + r * 0.3, r * 0.9, 0, Math.PI); ctx.quadraticCurveTo(x - r * 1.2, y - r * 0.2, x, y - r * 1.7); ctx.fillStyle = t.figSoftBlue; ctx.fill(); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2; ctx.stroke(); }
      /* ── 위: 세 단계 ── */
      var M = 10, gap = 8, cw = small ? w - 2 * M : (w - 2 * M - 2 * gap) / 3, ch = small ? 84 : h * 0.24, ttl = [st.open ? '① 토양 기체와 닿은 채 녹는다' : '① 토양 기체와 끊긴 채 녹는다', same ? '② CO₂ 가 드나들지 않는다' : out ? '② 동굴에서 CO₂ 가 나간다' : '② 동굴에서 CO₂ 가 들어온다', same ? '③ 이미 평형이다' : ppt ? '③ 방해석이 침전한다' : '③ 방해석이 더 녹는다'];
      for (i = 0; i < 3; i++) {
        var X = small ? M : M + i * (cw + gap), Y = small ? 8 + i * (ch + 6) : 8, cx = small ? X + cw - 74 : X + cw / 2; box(X, Y, cw, ch, t.figPanel, null);
        ctx.save(); ctx.beginPath(); ctx.rect(X, Y, cw, ch); ctx.clip(); var y0 = small ? Y : Y + 26, hh = ch - (small ? 0 : 26), xl = small ? cx - 66 : X, wl = small ? 140 : cw;
        if (i === 0) {
          box(xl, y0, wl, hh * 0.32, t.figSoftAmber, t.figInk, 1); box(xl, y0 + hh * 0.32, wl, hh * 0.68, t.figSoftTeal, t.figInk, 1);
          ln([[cx, y0 + 4], [cx - 5, y0 + hh * 0.4], [cx + 5, y0 + hh * 0.7], [cx, y0 + hh]], t.figBlue, 6);
          if (st.open) { arr(cx - 44, y0 + hh * 0.16, cx - 12, y0 + hh * 0.16, t.figRed); arr(cx + 44, y0 + hh * 0.16, cx + 12, y0 + hh * 0.16, t.figRed); } else ln([[cx - 16, y0 + hh * 0.3], [cx + 16, y0 + hh * 0.3]], t.figInk, 5);
          if (!small) { tx('토양', X + 8, y0 + hh * 0.16, t.figInk, 'left', false, 12); tx('석회암 틈', X + 8, y0 + hh * 0.66, t.figInk, 'left', false, 12); }
        } else {
          box(xl, y0, wl, hh * 0.18, t.figSoftTeal, t.figInk, 1); var L = i === 2 && ppt ? hh * (0.24 + 0.16 * Math.max(0, st.u - 2)) : hh * 0.24;
          ctx.beginPath(); ctx.moveTo(cx - 18, y0 + hh * 0.18); ctx.lineTo(cx, y0 + hh * 0.18 + L); ctx.lineTo(cx + 18, y0 + hh * 0.18); ctx.closePath(); ctx.fillStyle = t.figSoftTeal; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke();
          var dy = y0 + hh * 0.18 + L + 13; drop(cx, dy, 8);
          if (i === 1 && !same) [-1, 1].forEach(function (q) { if (out) arr(cx + q * 14, dy, cx + q * 44, dy, t.figRed); else arr(cx + q * 44, dy, cx + q * 14, dy, t.figRed); });
          if (!small && i === 1 && !same) tx('CO₂', cx + 50, dy, t.figRed, 'left', true, 12);
        }
        ctx.restore();
        tx(ttl[i], X + 8, small ? Y + ch / 2 : Y + 13, t.figInk, 'left', i === k, 12.5);
        ctx.strokeStyle = i === k ? t.figAccent : t.figLine; ctx.lineWidth = i === k ? 3.5 : 1; ctx.strokeRect(X, Y, cw, ch);
      }
      /* ── 아래 왼쪽: P–Ca 도표 ── */
      var T = (small ? 8 + 3 * (ch + 6) : ch + 8) + 34, gL = 46, gW = small ? w - gL - 14 : w * 0.54 - gL, gH = small ? 260 : h - T - 46, lo = -6.2, px = function (v) { return gL + gW * (Math.max(lo, v) - lo) / (-1 - lo); }, py = function (c) { return T + gH * (3.5 - c * 1000) / 3.5; }, a, c;
      box(gL, T, gW, gH, t.figPanel, null);
      a = []; for (i = 0; i <= 80; i++) { c = lo + (-1 - lo) * i / 80; a.push([px(c), py(satP(c))]); }
      ctx.beginPath(); ctx.moveTo(px(lo), py(0)); a.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(px(-1), py(0)); ctx.closePath(); ctx.fillStyle = t.figSoftBlue; ctx.fill();
      for (i = Math.ceil(lo); i <= -1; i++) { ln([[px(i), T], [px(i), T + gH]], t.figLine, 0.6); tx('10', px(i) - 5, T + gH + 13, t.figInk, 'center', false, 11); tx('−' + -i, px(i) + 9, T + gH + 8, t.figInk, 'center', false, 10); }
      for (i = 0; i <= 3; i++) { ln([[gL, py(i / 1000)], [gL + gW, py(i / 1000)]], t.figLine, 0.6); tx(String(i), gL - 6, py(i / 1000), t.figInk, 'right', false, 11); }
      ln(a, t.figInk, 2);
      [st.lp, st.lc].forEach(function (v, j) { ln([[px(v), T], [px(v), T + gH]], j ? t.figTeal : t.figAmber, 1.5, [3, 4]); });
      var near = Math.abs(px(st.lp) - px(st.lc)) < 62; tx('토양', Math.min(px(st.lp), gL + gW - 16), T + 11, t.figAmber, 'center', true, 12); tx('동굴', px(st.lc), T + (near ? 27 : 11), t.figTeal, 'center', true, 12);
      a = []; for (c = 0; c <= st.u + 1e-9; c += 0.02) { var q = water(e, c); a.push([px(Math.log10(q.P)), py(q.ca)]); } a.push([px(Math.log10(s.P)), py(s.ca)]); ln(a, t.figRed, 3.2);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(gL, T, gW, gH);
      ctx.beginPath(); ctx.arc(px(Math.log10(s.P)), py(s.ca), 6.5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.5; ctx.stroke();
      if (Math.log10(s.P) < lo) tx('← 분압이 도표 왼쪽 밖', gL + 12, py(s.ca) - 16, t.figRed, 'left', true, 12);
      tx('과포화', px(-4.55), py(0.0021), t.figInk, 'center', true, 13); tx('불포화', px(-1.42), py(0.00022), t.figInk, 'center', true, 13);
      tx('Ca²⁺ (mmol/kg)', 10, T - 13, t.figInk, 'left', true, 12); tx('곡선 = 포화(열린계)', gL + gW, T - 13, t.figInk, 'right', false, 12); tx('물이 품은 P(CO₂) (bar, 로그 눈금)', gL + gW / 2, T + gH + 32, t.figInk, 'center', false, 12);
      /* ── 아래 오른쪽: 막대와 SI ── */
      var bL = small ? 90 : w * 0.54 + 96, bT = small ? T + gH + 72 : T, bW = w - bL - 52, bH = small ? h - bT - 62 + 22 : gH + 26, rh = Math.min(34, bH / 6.2), mx = 11, bx = function (v) { return bL + bW * v / mx; };
      tx('물 1 kg 에 녹은 양 (mmol, 알칼리도는 전하로)', bL - 82, bT - 13, t.figInk, 'left', true, 12);
      [['Ca²⁺', s.ca, t.figSoftGreen, t.figGreen], ['알칼리도', s.alk, t.figSoftBlue, t.figBlue], ['DIC', s.dic, t.figSoftAmber, t.figAmber]].forEach(function (b, j) {
        var y = bT + j * (rh + 12) + 4; box(bL, y, bW, rh, t.figPanel, t.figLine, 0.8); box(bL, y, Math.max(0.5, bW * Math.min(1, b[1] * 1000 / mx)), rh, b[2], b[3], 2); var lx = bx(b[1] * 1000); if (st.u > 1) { var v0 = (j === 0 ? e.c1 : j === 1 ? 2 * e.c1 : e.s1.dic) * 1000; ln([[bx(v0), y - 4], [bx(v0), y + rh + 4]], t.figInk, 1.6, [3, 2]); if (bx(v0) > lx - 1 && bx(v0) < lx + 40) lx = bx(v0); } tx(b[0], bL - 8, y + rh / 2, t.figInk, 'right', true, 12.5); tx((b[1] * 1000).toFixed(2), lx + 6, y + rh / 2, t.figInk, 'left', true, 12.5);
      });
      var yy = bT + 3 * (rh + 12) + 24, sx = function (v) { return bL + (bW + 34) * (Math.max(-3, Math.min(3, v)) + 3) / 6; };
      box(sx(-3), yy, sx(0) - sx(-3), 18, t.figSoftBlue, t.figInk, 1); box(sx(0), yy, sx(3) - sx(0), 18, t.figSoftRed, t.figInk, 1); for (i = -3; i <= 3; i++) tx(sg(i, 0), sx(i), yy + 31, t.figInk, 'center', false, 11);
      tx('SI', bL - 8, yy + 9, t.figInk, 'right', true, 12.5); tx('녹는 쪽', sx(-1.5), yy - 11, t.figInk, 'center', false, 11.5); tx('침전하는 쪽', sx(1.5), yy - 11, t.figInk, 'center', false, 11.5);
      var mxs = sx(si); ctx.beginPath(); ctx.moveTo(mxs, yy - 2); ctx.lineTo(mxs - 7, yy + 9); ctx.lineTo(mxs, yy + 20); ctx.lineTo(mxs + 7, yy + 9); ctx.closePath(); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke();
      if (st.u > 1) tx('세로 점선 = ①이 끝났을 때의 값', bL - 82, yy + 53, t.figInk, 'left', false, 12);
      r0.set(ttl[k]); r1.set(s.ph.toFixed(2)); r2.set((s.ca * 1000).toFixed(2) + ' mmol/kg'); r3.set((s.alk * 1000).toFixed(2) + ' mmol(전하)/kg'); r4.set((s.dic * 1000).toFixed(2) + ' mmol/kg');
      r5.set(s.ca > 0 ? sg(si, 2) : '정할 수 없다(Ca²⁺ 가 없다)'); r6.set(s.P >= 0.999e-3 ? s.P.toFixed(4) + ' bar' : s.P >= 0.95e-4 ? (s.P * 1e4).toFixed(1) + '×10⁻⁴ bar' : s.P >= 0.95e-5 ? (s.P * 1e5).toFixed(1) + '×10⁻⁵ bar' : (s.P * 1e6).toFixed(1) + '×10⁻⁶ bar');
    }
    var memo = {}; function satP(l) { var key = l.toFixed(3); return memo[key] || (memo[key] = satCa(function (c) { return byP(c, Math.pow(10, l)); })); }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
