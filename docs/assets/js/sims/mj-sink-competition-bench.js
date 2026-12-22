/* 식물생리학 4 ⑥: 수용부 셋의 분배·되먹임 실험대 — 압력–저항 회로로 열매·줄기 끝·뿌리가 동화 산물을 나누는 몫과 공급원 압력 상한의 되먹임을 계산한다 */
Sims.register('mj-sink-competition-bench', {
  title: '공급원–수용부 분배 실험대 — 세 수용부의 경쟁과 되먹임',
  caption: '공급원 잎의 적재 속도와 체관 압력 상한, 그리고 고른 수용부의 하적 세기·경로 저항을 바꿔 보자. 흐름은 본문 ⑥의 회로 Qᵢ = (Pₛ − Pᵢ)/Rᵢ, ΣQᵢ = Q총 으로 정한다. ' +
    '‘하적 포화’ 모형에서는 수용부 압력 Pᵢ 가 하적 속도 VₘₐₓPᵢ/(K + Pᵢ)와 들어오는 흐름이 같아지도록 정해지고(탐구 활동 A 의 단순 모형), ‘수용부 압력 고정’ 모형에서는 Pᵢ 를 직접 정한다(예제 8 의 방식). ' +
    'Pₛ 가 상한에 닿으면 적재가 그만큼만 나가고 나머지는 잎에 쌓여 광합성을 낮추는 되먹임이 시작된다. ‘잎자루 냉각’은 모든 경로 저항을 10 배로 한다. 경로의 물 교환·점성 변화는 넣지 않았고 단위는 임의 단위이다.',
  init: function (api) {
    var NAMES = ['열매', '줄기 끝', '뿌리'];
    var DEF = {
      Q: 0.25, Pmax: 1.2, sel: 0, mode: 'mm', cool: false,
      s: [{ V: 0.40, K: 0.30, P: 0.30, R: 2.0, on: true }, { V: 0.15, K: 0.30, P: 0.60, R: 4.0, on: true }, { V: 0.20, K: 0.40, P: 0.40, R: 3.0, on: true }]
    };
    var st = JSON.parse(JSON.stringify(DEF));
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.5; }, label: '공급원과 세 수용부의 압력·흐름 회로와 몫' });
    var ctx = cv.ctx;
    var rPs = api.readout('공급원 압력 Pₛ ');
    var rQ = api.readout('흐름 열매 · 줄기 끝 · 뿌리 ');
    var rHI = api.readout('열매의 몫(수확 지수에 해당) ');
    var rFb = api.readout('적재 대비 수출 ');

    var g1 = api.group();
    var sQ = api.slider({ parent: g1, id: 'mj-sink-competition-bench-q', label: '공급원 적재 속도 Q총', min: 0.05, max: 0.5, step: 0.01, value: st.Q, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Q = v; update(); } });
    var sPm = api.slider({ parent: g1, id: 'mj-sink-competition-bench-pmax', label: '공급원 압력 상한 (MPa)', min: 0.8, max: 1.6, step: 0.05, value: st.Pmax, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Pmax = v; update(); } });
    var g0 = api.group();
    var selB = NAMES.map(function (n, i) { return api.button(n, function () { st.sel = i; syncSliders(); update(); }, { parent: g0, toggle: true }); });
    var g2 = api.group();
    var sV = api.slider({ parent: g2, id: 'mj-sink-competition-bench-v', label: '하적 최대 속도 Vₘₐₓ', min: 0.02, max: 0.8, step: 0.01, value: st.s[0].V, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s[st.sel].V = v; update(); } });
    var sK = api.slider({ parent: g2, id: 'mj-sink-competition-bench-k', label: '반포화 압력 K (MPa)', min: 0.05, max: 1.0, step: 0.01, value: st.s[0].K, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s[st.sel].K = v; update(); } });
    var sP = api.slider({ parent: g2, id: 'mj-sink-competition-bench-p', label: '수용부 압력 Pᵢ (고정 모형, MPa)', min: 0, max: 1.0, step: 0.01, value: st.s[0].P, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s[st.sel].P = v; update(); } });
    var sR = api.slider({ parent: g2, id: 'mj-sink-competition-bench-r', label: '경로 저항 Rᵢ (거리)', min: 0.5, max: 10, step: 0.1, value: st.s[0].R, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.s[st.sel].R = v; update(); } });
    var g3 = api.group();
    var bRm = api.button('고른 수용부 제거', function () { st.s[st.sel].on = !st.s[st.sel].on; update(); }, { parent: g3, toggle: true });
    var bCool = api.button('잎자루 냉각(저항 ×10)', function () { st.cool = !st.cool; update(); }, { parent: g3, toggle: true });
    var bMode = api.button('수용부 압력 고정 모형', function () { st.mode = st.mode === 'mm' ? 'fix' : 'mm'; update(); }, { parent: g3, toggle: true });
    api.button('처음 값', function () { st = JSON.parse(JSON.stringify(DEF)); sQ.set(st.Q); sPm.set(st.Pmax); syncSliders(); update(); }, { parent: g3 });

    function syncSliders() {
      var s = st.s[st.sel];
      sV.input.value = s.V; sK.input.value = s.K; sP.input.value = s.P; sR.input.value = s.R;
      [sV, sK, sP, sR].forEach(function (x) { x.input.dispatchEvent(new Event('input')); });
    }
    function sinkP(Ps, s, R) {           // 하적 포화: (Ps − P)/R = V P/(K + P) 의 해
      if (st.mode === 'fix') return s.P;
      var a = 0, b = Ps;
      for (var i = 0; i < 60; i++) { var p = 0.5 * (a + b); if ((Ps - p) / R > s.V * p / (s.K + p)) a = p; else b = p; }
      return 0.5 * (a + b);
    }
    function flows(Ps) {
      var tot = 0, q = [], p = [];
      st.s.forEach(function (s) {
        var R = s.R * (st.cool ? 10 : 1);
        if (!s.on) { q.push(0); p.push(null); return; }
        var pi = sinkP(Ps, s, R), qi = Math.max(0, (Ps - pi) / R);
        q.push(qi); p.push(pi); tot += qi;
      });
      return { q: q, p: p, tot: tot };
    }
    var m;
    function model() {
      var top = flows(st.Pmax);
      var Ps, capped = false;
      if (top.tot < st.Q) { Ps = st.Pmax; capped = true; }
      else { var a = 0, b = st.Pmax; for (var i = 0; i < 60; i++) { var c = 0.5 * (a + b); if (flows(c).tot < st.Q) a = c; else b = c; } Ps = 0.5 * (a + b); }
      var F = flows(Ps);
      return { Ps: Ps, capped: capped, q: F.q, p: F.p, tot: F.tot };
    }
    function update() {
      selB.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.sel ? 'true' : 'false'); });
      bRm.setAttribute('aria-pressed', st.s[st.sel].on ? 'false' : 'true');
      bRm.textContent = st.s[st.sel].on ? NAMES[st.sel] + ' 제거' : NAMES[st.sel] + ' 되살리기';
      bCool.setAttribute('aria-pressed', st.cool ? 'true' : 'false');
      bMode.setAttribute('aria-pressed', st.mode === 'fix' ? 'true' : 'false');
      m = model();
      rPs.set(m.Ps.toFixed(3) + ' MPa' + (m.capped ? ' (상한)' : ''));
      rQ.set(m.q.map(function (v, i) { return st.s[i].on ? v.toFixed(3) : '—'; }).join(' · '));
      rHI.set(m.tot > 0 ? (100 * m.q[0] / m.tot).toFixed(0) + ' %' : '—');
      rFb.set((100 * m.tot / st.Q).toFixed(0) + ' %' + (m.capped ? ' — 되먹임: 남는 당이 잎에 쌓여 광합성 감소' : ''));
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var r1 = narrow ? { x: 0, y: 0, w: w, h: h * 0.62 } : { x: 0, y: 0, w: w * 0.64, h: h };
      var r2 = narrow ? { x: 0, y: h * 0.63, w: w, h: h * 0.37 } : { x: w * 0.65, y: 0, w: w * 0.35, h: h };
      circuit(T, r1); shares(T, r2);
    }
    function pbar(T, x, yb, hh, p, col, lab) {
      var pmax = 1.6, bw = 14;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x - bw / 2, yb - hh, bw, hh);
      if (p !== null) { ctx.fillStyle = col; var hp = Math.min(1, p / pmax) * hh; ctx.fillRect(x - bw / 2, yb - hp, bw, hp); }
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      ctx.fillText(p === null ? '—' : p.toFixed(2), x, yb + 13);
      if (lab) { ctx.font = '12px ' + T.fontBody; ctx.fillText(lab, x, yb - hh - 6); }
    }
    function circuit(T, r) {
      var sx = r.x + r.w * 0.16, sy = r.y + r.h * 0.5;
      var tx = r.x + r.w * 0.74;
      var ys = [r.y + r.h * 0.2, r.y + r.h * 0.5, r.y + r.h * 0.8];
      var cols = [T.figRed, T.figGreen, T.figTeal];
      var qmax = Math.max(st.Q, 1e-6);
      for (var i = 0; i < 3; i++) {
        var on = st.s[i].on;
        var lw = on ? 1.5 + 14 * m.q[i] / qmax : 1.2;
        ctx.strokeStyle = on ? T.figAmber : T.figMuted; ctx.lineWidth = lw; ctx.setLineDash(on ? [] : [4, 4]);
        ctx.beginPath(); ctx.moveTo(sx + 16, sy); ctx.lineTo(sx + 40, ys[i]); ctx.lineTo(tx - 22, ys[i]); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        var Rv = st.s[i].R * (st.cool ? 10 : 1);
        ctx.fillText('R = ' + Rv.toFixed(1), (sx + tx) / 2, ys[i] - 9 - lw / 2);
        if (on) { ctx.fillStyle = T.figAmber; ctx.fillText('Q = ' + m.q[i].toFixed(3), (sx + tx) / 2, ys[i] + 16 + lw / 2); }
        pbar(T, tx, ys[i] + r.h * 0.11, r.h * 0.2, on ? m.p[i] : null, cols[i], null);
        ctx.fillStyle = on ? T.figInk : T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(NAMES[i] + (on ? '' : ' (제거)') + (i === st.sel ? ' ◀' : ''), tx + 14, ys[i] + 4);
      }
      // 공급원
      var hh = r.h * 0.42, yb = sy + hh / 2;
      pbar(T, sx, yb, hh, m.Ps, m.capped ? T.figRed : T.figAmber, null);
      var ycap = yb - Math.min(1, st.Pmax / 1.6) * hh;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(sx - 16, ycap); ctx.lineTo(sx + 16, ycap); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('공급원 Pₛ', sx, yb - hh - 8);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('상한', sx - 18, ycap + 4);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('막대 = 체관 압력(MPa, 0~1.6)', r.x + 6, r.y + r.h - 6);
      if (m.capped) {
        ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('되먹임: 잎에 당이 쌓임', r.x + 6, r.y + 14);
      }
    }
    function shares(T, r) {
      var cx = r.x + r.w / 2, cy = r.y + r.h * 0.45, rad = Math.min(r.w * 0.32, r.h * 0.3);
      var cols = [T.figRed, T.figGreen, T.figTeal];
      var whole = st.Q, a0 = -Math.PI / 2;
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      ctx.fillText('적재량 Q총 의 행방', cx, r.y + 16);
      var parts = m.q.map(function (q, i) { return [q, cols[i], NAMES[i]]; });
      parts.push([Math.max(0, whole - m.tot), T.figMuted, '잎에 쌓임']);
      parts.forEach(function (p) {
        if (p[0] <= 1e-9) return;
        var a1 = a0 + 2 * Math.PI * p[0] / whole;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rad, a0, a1); ctx.closePath();
        ctx.fillStyle = p[1]; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.paper; ctx.lineWidth = 2; ctx.stroke();
        a0 = a1;
      });
      var ly = cy + rad + 20;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      parts.forEach(function (p, i) {
        var x = r.x + 8 + (i % 2) * r.w / 2, y = ly + Math.floor(i / 2) * 16;
        ctx.fillStyle = p[1]; ctx.fillRect(x, y - 9, 10, 10);
        ctx.fillStyle = T.figInk; ctx.fillText(p[2] + ' ' + (100 * p[0] / whole).toFixed(0) + ' %', x + 14, y);
      });
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    syncSliders();
    update();
  }
});
