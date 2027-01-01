/* 천문·천체물리학 12 ⑫·⑬: 점 질량 θ_E = √(4GM/c² · d12/(d1 d2)), θ² − βθ − θ_E² = 0.
   속도 분산이 일정한 구 θ_E = 4π(σ_v/c)² d12/d2, θ± = β ± θ_E(안쪽 상은 β < θ_E 일 때만). 편평, H0 = 70, Ωm = 0.31. */
Sims.register('mj-lens-weighing', {
  title: '중력 렌즈로 은하 달기',
  caption: '하늘 그림에서 광원(점선 동그라미)을 끌어 렌즈 바로 뒤로 옮겨 보자. 상은 언제 고리가 되고 언제 하나만 남는가? 점 질량을 4배로 하면 점선 원은 몇 배가 되는가? 같은 렌즈를 두고 광원만 멀리 보내면 어떻게 되는가? 화살표 글쇠로도 광원을 옮길 수 있다. ' +
    '단순화: 렌즈는 얇고 둥글게 대칭이며 둘레의 다른 질량은 없다. 우주는 편평하고 H₀ = 70 km/(s·Mpc), Ωm = 0.31 이다. 광원의 크기는 보기 좋게 정했고, 옆모습의 각은 크게 부풀렸다.',
  init: function (api) {
    var ID = 'mj-lens-weighing', C = 299792.458, AS = Math.PI / 648000, GC2 = 4 * 6.674e-11 * 1.989e30 / (2.998e8 * 2.998e8) / 3.0857e22; /* 4GM⊙/c² (Mpc) */
    var st = { point: true, lm: 12.6, sv: 350, z1: 0.5, z2: 2.4, bx: 1.6, by: 0.7 };
    function dC(z) { var n = 200, h = z / n, s = 0, i, f = function (x) { return 1 / Math.sqrt(0.31 * Math.pow(1 + x, 3) + 0.69); }; for (i = 0; i < n; i++) s += h / 6 * (f(i * h) + 4 * f((i + 0.5) * h) + f((i + 1) * h)); return C / 70 * s; }
    function mass() { return +Math.pow(10, st.lm).toPrecision(2); }
    function model() {
      var c1 = dC(st.z1), c2 = dC(st.z2), d1 = c1 / (1 + st.z1), d2 = c2 / (1 + st.z2), d12 = (c2 - c1) / (1 + st.z2);
      var tE = (st.point ? Math.sqrt(GC2 * mass() * d12 / (d1 * d2)) : 4 * Math.PI * Math.pow(st.sv / C, 2) * d12 / d2) / AS, b = Math.hypot(st.bx, st.by), tp, tm;
      if (st.point) { var q = Math.sqrt(b * b + 4 * tE * tE); tp = (b + q) / 2; tm = (b - q) / 2; } else { tp = b + tE; tm = b < tE ? b - tE : null; }
      return { c1: c1, c2: c2, d1: d1, d2: d2, d12: d12, tE: tE, b: b, tp: tp, tm: tm, kpc: d1 * tE * AS * 1000, M: Math.pow(tE * AS, 2) * d1 * d2 / d12 / GC2 };
    }
    api.root.simModel = { st: st, model: model };
    var SC = [1, 2, 5, 10, 20, 50, 100, 200];
    function half(tE) { for (var i = 0; i < SC.length; i++) if (SC[i] >= tE * 2.1) return SC[i]; return 200; }
    var SUP = { 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', 0: '⁰' };
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10) { m /= 10; e++; } return m.toFixed(1) + '×10' + String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
    function n3(v) { return String(+v.toPrecision(3)); }
    var sky = api.canvas({ aspect: function (w) { return w < 560 ? 1.02 : 0.52; }, label: '하늘에서 본 렌즈와 상. 광원을 끌어 옮길 수 있다.' });
    var side = api.canvas({ aspect: function (w) { return w < 560 ? 0.62 : 0.3; }, label: '옆에서 본 빛줄기.' });
    var oE = api.readout('아인슈타인 반지름 θ_E '), oM = api.readout('고리 안 질량 '), oR = api.readout('고리의 실제 반지름 '), oB = api.readout('광원의 자리 β '), oP = api.readout('바깥쪽 상 '), oI = api.readout('안쪽 상 '), oD = api.readout('d₁ · d₂ · d₁₂ ');
    var g = api.group(), bP = api.button('점 질량', function () { kind(true); }, { toggle: true, pressed: true, parent: g }), bS = api.button('속도 분산이 일정한 구', function () { kind(false); }, { toggle: true, parent: g });
    api.button('광원을 렌즈 바로 뒤로', function () { st.bx = st.by = 0; draw(); }, { primary: true, parent: g });
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; keep(); draw(); } }); }
    var sM = sl('lm', '렌즈의 질량', 11, 15, 0.01, function (v) { return sci(+Math.pow(10, v).toPrecision(2)) + ' M⊙'; });
    var sS = sl('sv', '속도 분산 σ_v', 150, 1500, 10, function (v) { return v + ' km/s'; });
    sl('z1', '렌즈의 적색 편이 z₁', 0.1, 1, 0.01, function (v) { return v.toFixed(2); });
    sl('z2', '광원의 적색 편이 z₂', 1.1, 5, 0.1, function (v) { return v.toFixed(1); });
    function kind(p) { st.point = p; bP.setAttribute('aria-pressed', String(p)); bS.setAttribute('aria-pressed', String(!p)); sM.input.parentNode.style.display = p ? '' : 'none'; sS.input.parentNode.style.display = p ? 'none' : ''; keep(); draw(); }
    /* 바깥쪽 상이 그림 안에 머물도록 광원의 자리를 묶는다 */
    function keep() { var e = model().tE, t = half(e) * 0.93, H = st.point ? t - e * e / t : t - e, b = Math.hypot(st.bx, st.by); if (b > H) { st.bx *= H / b; st.by *= H / b; } }
    var geo = null, drag = false, el = sky.canvas;
    function at(e) { var r = el.getBoundingClientRect(); st.bx = (e.clientX - r.left - geo.cx) / geo.k; st.by = -(e.clientY - r.top - geo.cy) / geo.k; if (Math.hypot(st.bx, st.by) * geo.k < 4) st.bx = st.by = 0; keep(); draw(); }
    function near(e) { var r = el.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - geo.cx, e.clientY - r.top - geo.cy) < geo.s * 1.05; }
    el.style.touchAction = 'none'; el.style.cursor = 'grab'; el.tabIndex = 0;
    el.addEventListener('pointerdown', function (e) { if (!near(e)) return; drag = true; try { el.setPointerCapture(e.pointerId); } catch (x) { /* 무시 */ } at(e); });
    el.addEventListener('pointermove', function (e) { if (drag) at(e); });
    ['pointerup', 'pointercancel'].forEach(function (n) { el.addEventListener(n, function () { drag = false; }); });
    el.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); st.bx += d[0] * geo.H / 40; st.by += d[1] * geo.H / 40; keep(); draw(); });
    function pen(o, T) {
      var c = o.ctx; c.clearRect(0, 0, o.w, o.h); c.fillStyle = T.figPanel; c.fillRect(0, 0, o.w, o.h); c.textBaseline = 'middle'; c.lineJoin = 'round'; c.setLineDash([]);
      return { tx: function (t, x, y, al, b, sz) { c.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; c.textAlign = al || 'left'; c.strokeStyle = T.figPanel; c.lineWidth = 4; c.strokeText(t, x, y); c.fillStyle = T.figInk; c.fillText(t, x, y); },
        ln: function (p, col, lw, d) { c.beginPath(); p.forEach(function (q, j) { if (j) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.setLineDash(d || []); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); c.setLineDash([]); },
        ci: function (x, y, r, fl, s, lw, d) { c.beginPath(); c.arc(x, y, r, 0, 7); if (fl) { c.fillStyle = fl; c.fill(); } if (s) { c.setLineDash(d || []); c.strokeStyle = s; c.lineWidth = lw || 1.5; c.stroke(); c.setLineDash([]); } } };
    }
    function draw() {
      var T = api.tokens(), m = model(), H = half(m.tE), w = sky.w, h = sky.h, c = sky.ctx, p = pen(sky, T), s = Math.min(w / 2 - 6, h / 2 - 22), cx = w / 2, cy = h / 2 + 10, k = s / H, rs = H * 0.045, i;
      geo = { cx: cx, cy: cy, k: k, s: s, H: H };
      p.tx('하늘에서 본 모습 — 광원을 끌어 보자', w / 2, 12, 'center', true, 13);
      p.ci(cx, cy, s, T.figPaper, T.figLine, 1.2); c.save(); c.beginPath(); c.arc(cx, cy, s, 0, 7); c.clip();
      /* 상: 광원의 둘레를 두 해로 옮긴 두 고리. 광원이 중심을 덮으면 고리, 아니면 두 상(홀짝 규칙으로 칠한다) */
      function img(sg) { for (i = 0; i <= 1440; i++) { var q = i / 1440 * 2 * Math.PI, x = st.bx + rs * Math.cos(q), y = st.by + rs * Math.sin(q), b = Math.hypot(x, y) || 1e-9, t = st.point ? (b + sg * Math.sqrt(b * b + 4 * m.tE * m.tE)) / 2 : (sg > 0 ? b + m.tE : Math.min(0, b - m.tE)); x = cx + x / b * t * k; y = cy - y / b * t * k; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); }
      c.beginPath(); img(1); img(-1); c.fillStyle = T.figBlue; c.globalAlpha = 0.55; c.fill('evenodd'); c.globalAlpha = 1; c.strokeStyle = T.figBlue; c.lineWidth = 1.6; c.stroke();
      p.ci(cx, cy, m.tE * k, null, T.figInk, 1.5, [6, 5]); c.restore();
      p.ci(cx, cy, 7, T.figAmber, T.figInk, 1.2); p.ci(cx + st.bx * k, cy - st.by * k, Math.max(rs * k, 6), null, T.figRed, 2, [3, 3]);
      p.tx('렌즈', cx, cy + 18, 'center'); p.tx('광원', cx + st.bx * k, cy - st.by * k - Math.max(rs * k, 6) - 9, 'center'); p.tx('θ_E', cx - m.tE * k * 0.707 - 6, cy + m.tE * k * 0.707 + 10, 'right');
      var u = H / 2, x0 = w < 560 ? 8 : 20, y0 = h - 16; p.ln([[x0, y0], [x0 + u * k, y0]], T.figInk, 3); p.tx(u + '″', x0 + u * k / 2, y0 - 13, 'center');
      if (w >= 560) { [['채운 모양', '렌즈가 만든 상'], ['점선 원', '아인슈타인 반지름'], ['점선 동그라미', '광원의 본래 자리']].forEach(function (q, j) { p.tx(q[0], 14, 46 + j * 40, 'left', true); p.tx(q[1], 14, 62 + j * 40); }); p.tx('눈금은 θ_E 에 맞추어', w - 12, h - 34, 'right', false, 12); p.tx('단계로 바뀐다', w - 12, h - 17, 'right', false, 12); }
      /* 옆모습: 가로는 동행 거리, 세로는 동행 길이(크게 부풀림). β d_C2 = θ d_C2 − (꺾임)(d_C2 − d_C1) */
      var q2 = pen(side, T), W = side.w, Hh = side.h, y1 = Hh / 2 + 4, a = 34, z = W - 44, X = function (d) { return a + d / m.c2 * (z - a); }, sc = (Hh / 2 - 34) / Math.max(m.tp * m.c1, m.b * m.c2, H * 0.3 * m.c2, m.tm ? -m.tm * m.c1 : 0), Y = function (v) { return y1 - v * sc; };
      q2.tx('옆에서 본 빛줄기 (각은 크게 부풀렸다)', W / 2, 12, 'center', true, 13);
      q2.ln([[a, y1], [z + 10, y1]], T.figLine, 1.2, [7, 4]); q2.ln([[X(m.c1), 30], [X(m.c1), Hh - 24]], T.figLine, 1); q2.ln([[z, 30], [z, Hh - 24]], T.figLine, 1);
      if (m.tm != null) q2.ln([[z, Y(m.b * m.c2)], [X(m.c1), Y(m.tm * m.c1)], [a, y1]], T.figViolet, 2, [7, 4]);
      q2.ln([[z, Y(m.b * m.c2)], [X(m.c1), Y(m.tp * m.c1)], [a, y1]], T.figBlue, 2.4);
      q2.ci(a, y1, 5, T.figInk); q2.ci(X(m.c1), y1, 8, T.figAmber, T.figInk, 1.2); q2.ci(z, Y(m.b * m.c2), 6, T.figRed, T.figInk, 1.2);
      q2.tx('관측자', a, y1 + 18, 'center'); var nr = z - X(m.c1) < 75; /* 렌즈와 광원이 가까우면 렌즈의 이름을 왼쪽에 */ q2.tx('렌즈', X(m.c1) + (nr ? -13 : 13), y1 + 15 + (nr ? 8 : 0), nr ? 'right' : 'left'); q2.tx('광원', z, Y(m.b * m.c2) + 17, 'center'); q2.tx('z₁ = ' + st.z1.toFixed(2), nr ? Math.min(X(m.c1), z - 34) : X(m.c1), Hh - 12, nr ? 'right' : 'center'); q2.tx('z₂ = ' + st.z2.toFixed(1), z, Hh - 12, 'center');
      oE.set(n3(m.tE) + '″'); oM.set(sci(m.M) + ' M⊙'); oR.set(n3(m.kpc) + ' kpc'); oB.set(m.b ? n3(m.b) + '″' : '0 (바로 뒤)'); oD.set(Math.round(m.d1) + ' · ' + Math.round(m.d2) + ' · ' + Math.round(m.d12) + ' Mpc');
      oP.set(m.b < rs ? '고리로 이어짐' : n3(m.tp) + '″'); oI.set(m.b < rs ? '고리로 이어짐' : m.tm == null ? '없음 (β 가 θ_E 보다 크다)' : n3(-m.tm) + '″ (반대쪽)');
    }
    sS.input.parentNode.style.display = 'none';
    api.onResize(draw); draw();
  },
});
