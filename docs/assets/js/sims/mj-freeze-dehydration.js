/* 식물생리학 8 ⑦: 동결 탈수 실험대 — 온도·완전 팽윤 삼투압 π100·세포 안 결정핵·과냉각 한계를 바꾸어 세포 밖 얼음이 세포에서 빼앗는 물을 본다 */
(function () {
  var R = 8.314, VW = 1.805e-5;
  // 얼음·과냉각 물의 포화 증기압(Murphy & Koop 2005, Pa)
  function pIce(T) { return Math.exp(9.550426 - 5723.265 / T + 3.53068 * Math.log(T) - 0.00728332 * T); }
  function pLiq(T) {
    return Math.exp(54.842763 - 6763.22 / T - 4.210 * Math.log(T) + 0.000367 * T +
      Math.tanh(0.0415 * (T - 218.8)) * (53.878 - 1331.22 / T - 9.44523 * Math.log(T) + 0.014025 * T));
  }
  // 얼음의 수분 퍼텐셜(MPa): 측정 증기압 식과 직선 근사
  function psiIce(tc) { var T = 273.15 + tc; return R * T / VW * Math.log(pIce(T) / pLiq(T)) / 1e6; }
  function psiLin(tc) { return 1.22 * tc; }
  // 평형에서 세포 속에 남는 물의 비율(이상 용액, 팽압 0): c0/c, c0 = π100/(R·293.15), c = |Ψ얼음|/(R·T)
  function remain(p100, tc) {
    if (tc >= 0) return 1;
    var c0 = p100 / (R * 293.15e-3), c = -psiIce(tc) / (R * (273.15 + tc) * 1e-3);
    return Math.min(1, c0 / c);
  }
  // 세포액 어는점(°C): Ψ얼음(T) = −c0·R·T 가 되는 온도
  function sapFreeze(p100) {
    var c0 = p100 / (R * 293.15e-3), a = -0.0001, b = -30;
    var g = function (t) { return psiIce(t) + c0 * R * (273.15 + t) * 1e-3; };
    for (var i = 0; i < 80; i++) { var m = 0.5 * (a + b); if (g(m) > 0) a = m; else b = m; }
    return 0.5 * (a + b);
  }
  var MODEL = { psiIce: psiIce, psiLin: psiLin, remain: remain, sapFreeze: sapFreeze };

  Sims.register('mj-freeze-dehydration', {
    title: '동결 탈수 실험대 — 세포 밖 얼음은 물을 얼마나 빼앗는가',
    caption: '온도를 내려 보자. 곡선은 얼음의 수분 퍼텐셜 Ψ얼음 = (RT/V̄w) ln(p얼음/p물)(측정 증기압 식, 실선)과 직선 근사 −1.22 MPa/°C(점선)이다. ' +
      '세포는 Ψ세포 = Ψ얼음 이 될 때까지 물을 잃고, 팽압 0·이상 용액이면 남는 물의 비율은 c0/c(T) = π100·T/(293.15 K·|Ψ얼음|) 이다. ' +
      '완전 팽윤 삼투압 π100 을 키우거나 ‘저온 순화’ 를 켜서(π100 + 1.0 MPa) 남는 물이 얼마나 느는지 비교해 보자. ' +
      '세포 안에 결정핵이 있으면 세포액의 어는점 아래에서 곧바로 세포 안이 언다고 두었고(빠른 냉각의 극단), 결정핵이 없으면 과냉각 한계까지 세포 안이 얼지 않는다. 세포 안 결빙은 치사로 표시한다. ' +
      '진해진 세포액의 비이상성, 막의 물 투과 속도(냉각 속도), 벽 강성은 넣지 않았다. 세포 그림의 크기는 모식이다.',
    model: MODEL,
    init: function (api) {
      var DEF = { t: -6, p: 1.0, lim: -38, nuc: false, acc: false };
      var st = { t: DEF.t, p: DEF.p, lim: DEF.lim, nuc: DEF.nuc, acc: DEF.acc };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.56; }, label: '얼음의 수분 퍼텐셜 곡선, 세포 모식, 남는 물 막대' });
      var ctx = cv.ctx;
      var rPsi = api.readout('Ψ얼음 (증기압 식 · 직선 근사) ');
      var rF = api.readout('세포액 어는점 ');
      var rW = api.readout('남는 물 ');
      var rS = api.readout('상태 ');
      var g1 = api.group();
      var sT = api.slider({ parent: g1, id: 'mj-freeze-dehydration-t', label: '온도 (°C)', min: -40, max: 0, step: 0.5, value: st.t,
        format: function (v) { return fs(v, 1); }, onInput: function (v) { st.t = v; update(); } });
      var sP = api.slider({ parent: g1, id: 'mj-freeze-dehydration-p', label: '완전 팽윤 삼투압 π100 (MPa, 20 °C)', min: 0.5, max: 3, step: 0.05, value: st.p,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.p = v; update(); } });
      var g2 = api.group();
      var sL = api.slider({ parent: g2, id: 'mj-freeze-dehydration-lim', label: '과냉각 한계 (°C)', min: -40, max: -2, step: 0.5, value: st.lim,
        format: function (v) { return fs(v, 1); }, onInput: function (v) { st.lim = v; update(); } });
      var g3 = api.group();
      var bN = api.button('세포 안 결정핵: 없음', function (b) { st.nuc = !st.nuc; syncBtn(); update(); }, { parent: g3, toggle: true });
      var bA = api.button('저온 순화 비교 (π100 + 1.0)', function (b) { st.acc = !st.acc; syncBtn(); update(); }, { parent: g3, toggle: true });
      api.button('처음 값', function () {
        st.nuc = DEF.nuc; st.acc = DEF.acc; syncBtn();
        sT.set(DEF.t); sP.set(DEF.p); sL.set(DEF.lim);
      }, { parent: g3 });
      function syncBtn() {
        bN.textContent = '세포 안 결정핵: ' + (st.nuc ? '있음' : '없음'); bN.setAttribute('aria-pressed', st.nuc ? 'true' : 'false');
        bA.setAttribute('aria-pressed', st.acc ? 'true' : 'false');
      }
      function fs(v, n) { var s = v.toFixed(n); if (+s === 0) s = (0).toFixed(n); return v < 0 && +s !== 0 ? s.replace('-', '−') : s; }
      var m = null;
      function state(p) {
        var tf = sapFreeze(p);
        var f = remain(p, st.t);
        var dead = false, why = '';
        if (st.t < 0) {
          if (st.nuc && st.t < tf) { dead = true; why = '세포 안 결정핵 → 세포 안 결빙'; }
          else if (st.t < st.lim) { dead = true; why = '과냉각 한계를 넘음 → 세포 안 결빙'; }
        }
        return { tf: tf, f: f, dead: dead, why: why };
      }
      function update() {
        m = state(st.p);
        m.acc = st.acc ? state(st.p + 1.0) : null;
        rPsi.set(st.t < 0 ? fs(psiIce(st.t), 2) + ' · ' + fs(psiLin(st.t), 2) + ' MPa' : '얼음 없음');
        rF.set(fs(m.tf, 2) + ' °C');
        rW.set(m.dead ? '— (치사)' : (100 * m.f).toFixed(0) + ' %' + (m.acc && !m.acc.dead ? ' → 순화 뒤 ' + (100 * m.acc.f).toFixed(0) + ' %' : ''));
        var s;
        if (m.dead) s = '치사: ' + m.why;
        else if (st.t >= 0) s = '얼지 않음';
        else if (st.t >= m.tf) s = '세포 밖 얼음, 세포액이 더 낮은 Ψ — 탈수 없음';
        else s = '세포 밖 결빙 — 탈수로 평형(팽압 0)';
        rS.set(s);
        draw();
      }
      function draw() {
        var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
        var w = cv.w, h = cv.h;
        if (w < 560) {
          plot(T, { x: 0, y: 0, w: w, h: h * 0.55 });
          cell(T, { x: 0, y: h * 0.56, w: w * 0.55, h: h * 0.44 });
          bars(T, { x: w * 0.56, y: h * 0.56, w: w * 0.44, h: h * 0.44 });
        } else {
          plot(T, { x: 0, y: 0, w: w * 0.58, h: h });
          cell(T, { x: w * 0.6, y: 0, w: w * 0.4, h: h * 0.56 });
          bars(T, { x: w * 0.6, y: h * 0.56, w: w * 0.4, h: h * 0.44 });
        }
      }
      function plot(T, r) {
        var L = r.x + 46, Rr = r.x + r.w - 12, Tp = r.y + 30, B = r.y + r.h - 36;
        var sx = function (t) { return L + (0 - t) / 40 * (Rr - L); };
        var sy = function (p) { return Tp + (0 - p) / 50 * (B - Tp); };
        ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
        ctx.textAlign = 'center';
        [0, -10, -20, -30, -40].forEach(function (t) { ctx.beginPath(); ctx.moveTo(sx(t), Tp); ctx.lineTo(sx(t), B); ctx.stroke(); ctx.fillText(fs(t, 0), sx(t), B + 14); });
        ctx.textAlign = 'right';
        [0, -10, -20, -30, -40, -50].forEach(function (p) { ctx.beginPath(); ctx.moveTo(L, sy(p)); ctx.lineTo(Rr, sy(p)); ctx.stroke(); ctx.fillText(fs(p, 0), L - 5, sy(p) + 4); });
        ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('수분 퍼텐셜 (MPa)', L, r.y + 16);
        ctx.textAlign = 'right'; ctx.fillText('온도 (°C)', Rr, B + 30);
        ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, Rr - L, B - Tp); ctx.clip();
        // 과냉각 한계 너머
        ctx.fillStyle = T.figSoftRed; ctx.globalAlpha = 0.55; ctx.fillRect(sx(st.lim), Tp, Rr - sx(st.lim), B - Tp); ctx.globalAlpha = 1;
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx(st.lim), Tp); ctx.lineTo(sx(st.lim), B); ctx.stroke(); ctx.setLineDash([]);
        // 세포액 −π(T) (완전 팽윤)
        var c0 = st.p / (R * 293.15e-3);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.setLineDash([7, 4]); ctx.beginPath();
        for (var i = 0; i <= 80; i++) { var t = -40 * i / 80, y = -c0 * R * (273.15 + t) * 1e-3; if (i) ctx.lineTo(sx(t), sy(y)); else ctx.moveTo(sx(t), sy(y)); }
        ctx.stroke(); ctx.setLineDash([]);
        // 직선 근사
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(-40), sy(psiLin(-40))); ctx.stroke(); ctx.setLineDash([]);
        // 증기압 식
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
        for (i = 0; i <= 200; i++) { t = -40 * i / 200; y = psiIce(t); if (i) ctx.lineTo(sx(t), sy(y)); else ctx.moveTo(sx(0), sy(0)); }
        ctx.stroke();
        // 지금 온도
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(sx(st.t), Tp); ctx.lineTo(sx(st.t), B); ctx.stroke(); ctx.setLineDash([]);
        if (st.t < 0) dot(sx(st.t), sy(psiIce(st.t)), T.figBlue, T);
        ctx.restore();
        // 범례
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        var lx = L + 8, ly = B - 52;
        leg(lx, ly, T.figBlue, [], 2.6, 'Ψ얼음 (증기압 식)');
        leg(lx, ly + 15, T.figBlue, [3, 4], 1.6, '직선 근사 −1.22 MPa/°C');
        leg(lx, ly + 30, T.figAmber, [7, 4], 2, '세포액 −π (완전 팽윤)');
        ctx.fillStyle = T.figRed; ctx.textAlign = sx(st.lim) > (L + Rr) / 2 ? 'right' : 'left';
        ctx.fillText('과냉각 한계', sx(st.lim) + (ctx.textAlign === 'right' ? -6 : 6), Tp + 30);
        function leg(x, y, col, dash, wd, txt) {
          ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figInk; ctx.fillText(txt, x + 28, y + 4);
        }
      }
      function dot(x, y, col, T) { ctx.fillStyle = col; ctx.strokeStyle = T.paper; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
      function hex(x, y, rr, T) {
        ctx.beginPath();
        for (var k = 0; k < 6; k++) { var a = Math.PI / 6 + k * Math.PI / 3; var px = x + rr * Math.cos(a), py = y + rr * Math.sin(a); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.closePath(); ctx.fillStyle = T.figSoftTeal; ctx.fill(); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1; ctx.stroke();
      }
      function cell(T, r) {
        var cx = r.x + r.w / 2, cy = r.y + r.h / 2 + 8;
        var S = Math.min(r.w * 0.3, (r.h - 56) * 0.36);
        var frozen = st.t < 0;
        var f = m.dead ? 1 : m.f;
        var lin = Math.sqrt(Math.max(f, 0.03));   // 넓이 ∝ 남는 물(모식)
        // 세포 밖 얼음
        if (frozen) {
          var n = Math.round(6 + 26 * (1 - (m.dead ? 0.6 : f)));
          for (var k = 0; k < n; k++) {
            var a = 2 * Math.PI * k / n, rad = S * (0.55 + 0.45 * lin) + 10 + (k % 2) * 9;
            hex(cx + rad * Math.cos(a), cy + rad * Math.sin(a) * 0.9, 7, T);
          }
        }
        // 벽과 원형질체(벽이 함께 쭈그러든다)
        var hw = S * lin, hh = S * 0.85 * lin, wig = frozen && !m.dead ? 3 * (1 - lin) : 0;
        blob(cx, cy, hw, hh, wig, T.figSoftGreen, T.figAmber, 5);
        blob(cx, cy, hw - 6, hh - 6, wig * 1.2, T.figSoftGreen, T.figGreen, 1.8);
        if (m.dead) {
          for (k = 0; k < 7; k++) hex(cx + (k % 3 - 1) * 14, cy + (Math.floor(k / 3) - 1) * 14, 6, T);
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(cx - hw * 0.7, cy - hh * 0.7); ctx.lineTo(cx + hw * 0.7, cy + hh * 0.7);
          ctx.moveTo(cx + hw * 0.7, cy - hh * 0.7); ctx.lineTo(cx - hw * 0.7, cy + hh * 0.7); ctx.stroke();
        }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(m.dead ? '세포 안 결빙 — 치사' : frozen ? (st.t < m.tf ? '세포 밖 얼음이 물을 빼앗음' : '세포 밖 얼음, 탈수 없음') : '얼지 않음', cx, r.y + 16);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('넓이 ∝ 남는 물, 육각형 = 얼음', cx, r.y + r.h - 6);
      }
      function blob(cx, cy, a, b, wig, fill, stroke, lw) {
        ctx.beginPath();
        for (var i = 0; i <= 120; i++) {
          var t = 2 * Math.PI * i / 120, c = Math.cos(t), s = Math.sin(t);
          var x = Math.sign(c) * Math.pow(Math.abs(c), 0.3) * a, y = Math.sign(s) * Math.pow(Math.abs(s), 0.3) * b;
          var d = wig * Math.sin(14 * t), L = Math.hypot(x, y) || 1;
          x += d * x / L; y += d * y / L;
          if (i) ctx.lineTo(cx + x, cy + y); else ctx.moveTo(cx + x, cy + y);
        }
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
      }
      function bars(T, r) {
        var L = r.x + 40, Rr = r.x + r.w - 10, Tp = r.y + 26, B = r.y + r.h - 34;
        var sy = function (v) { return B - v / 100 * (B - Tp); };
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
        [0, 25, 50, 75, 100].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(Rr, sy(v)); ctx.stroke(); ctx.fillText(String(v), L - 5, sy(v) + 4); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(cv.w < 560 ? '남는 물 (%) · π100 (MPa)' : '세포 속에 남는 물 (%) · π100 (MPa)', r.x + 6, r.y + 14);
        var items = [{ lab: 'π100', val: st.p, s: m, col: T.figBlue }];
        if (m.acc) items.push({ lab: '순화 뒤', val: st.p + 1, s: m.acc, col: T.figGreen });
        var bw = Math.min(54, (Rr - L) / 3);
        items.forEach(function (it, i) {
          var x = L + (Rr - L) * (i + 0.5) / 2 - bw / 2;
          ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
          if (it.s.dead) {
            ctx.fillStyle = T.figRed; ctx.fillText('치사', x + bw / 2, B - 8);
          } else {
            var v = 100 * it.s.f;
            ctx.fillStyle = it.col; ctx.fillRect(x, sy(v), bw, B - sy(v));
            ctx.fillStyle = T.figInk; ctx.fillText(v.toFixed(0) + ' %', x + bw / 2, sy(v) - 5);
          }
          ctx.fillStyle = T.figInk; ctx.fillText(it.lab, x + bw / 2, B + 15);
          ctx.fillStyle = T.figMuted; ctx.fillText(it.val.toFixed(2), x + bw / 2, B + 28);
        });
        if (!m.acc) {
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
          if (cv.w < 560) {
            ctx.textAlign = 'right';
            ['‘순화 비교’', '를 켜면', '막대 추가'].forEach(function (s, i) { ctx.fillText(s, r.x + r.w - 4, (Tp + B) / 2 - 14 + 15 * i); });
          } else {
            ctx.textAlign = 'center';
            ctx.fillText('‘저온 순화 비교’ 를 켜면', L + (Rr - L) * 0.75, (Tp + B) / 2 - 6);
            ctx.fillText('막대가 하나 더 생긴다', L + (Rr - L) * 0.75, (Tp + B) / 2 + 10);
          }
        }
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, B); ctx.lineTo(Rr, B); ctx.stroke();
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      update();
    },
  });
})();
