/* 천문·천체물리학 12 ②·④: 밀도 대비의 성장. D(a) = (5/2)Ωm (H/H0) ∫da/(aH/H0)³ (물질 + 곡률 + 우주 상수),
   복사는 ② 의 1 + (3/2)a/a_eq 를 곱해 잇는다. 바리온은 재결합 뒤 ④ 의 δ_b/δ_c = 1 − 3/x + 2x^{−3/2} (x = a ÷ 재결합 때의 a). */
Sims.register('mj-perturbation-growth', {
  title: '얼룩이 자라는 우주',
  caption: '「우주 키우기」를 누르거나 척도 인자를 움직여 보자. 오른쪽 그래프에서 암흑 물질의 선은 어느 시대에 가파르고 어느 시대에 눕는가? 우주의 내용물을 바꾸면 지금의 D 는 어떻게 되는가? 같아짐을 늦추면 지금의 대비는 커지는가 작아지는가? ' +
    '단순화: 선형 이론이다. 점의 상자는 점마다 처음 자리에서 정해진 방향으로 곧게 옮긴 어림이며, 실제로 중력을 푼 모의실험이 아니다. 가장 밀한 곳의 대비가 1 을 넘으면 식이 맞지 않으므로 점의 모임을 거기서 멈춘다. 내용물과 같아짐의 때를 따로 고르므로 실제로는 짝이 맞지 않는 우주도 만들어진다. 재결합 전 바리온의 출렁임은 세기와 횟수를 정해 둔 모식이다.',
  init: function (api) {
    var ID = 'mj-perturbation-growth', AR = 1 / 1101, L0 = -5, L1 = 1;
    var st = { om: 0.4, ol: 0.5, zeq: 3.5, d: -2.7 }, la = -1.6, lock = false, tab = null, key = '';
    /* ── 계산 ── */
    function E(a) { return Math.sqrt(st.om / (a * a * a) + (1 - st.om - st.ol) / (a * a) + st.ol); }
    function build() { /* ∫da/(aE)³ 를 x = ln a 로: a^{-2}E^{-3}dx. 아래 끝 밖은 물질 시대의 꼴로 더한다 */
      var k = st.om + '|' + st.ol; if (k === key) return; key = k; tab = [];
      var n = 1400, x0 = Math.log(1e-5), h = (Math.log(10.001) - x0) / n, s = 0.4 * Math.pow(1e-5, 2.5) / Math.pow(st.om, 1.5), i, f = function (x) { var a = Math.exp(x); return 1 / (a * a * Math.pow(E(a), 3)); };
      tab.push(s); for (i = 0; i < n; i++) { var x = x0 + i * h; s += h / 6 * (f(x) + 4 * f(x + h / 2) + f(x + h)); tab.push(s); } tab.x0 = x0; tab.h = h;
    }
    function D(a) { build(); var u = (Math.log(a) - tab.x0) / tab.h, i = Math.max(0, Math.min(tab.length - 2, Math.floor(u))), t = u - i, s = Math.exp(Math.log(tab[i]) * (1 - t) + Math.log(tab[i + 1]) * t); return 2.5 * st.om * E(a) * s; }
    function zq() { return +Math.pow(10, st.zeq).toPrecision(2); }
    function dr() { return +Math.pow(10, st.d).toPrecision(2); }
    function G(a) { return D(a) / a * (1 + 1.5 * a * zq()); }
    function dc(a) { return dr() * G(a) / G(AR); }
    function ph(a) { return 6 * Math.PI * (Math.sqrt(1 + a * zq()) - 1) / (Math.sqrt(1 + AR * zq()) - 1); }
    function db(a) { var A = dr() / 60; if (a <= AR) return A * Math.abs(Math.cos(ph(a))); var x = a / AR; return dc(a) * (1 - 3 / x + 2 * Math.pow(x, -1.5)) + A; }
    api.root.simModel = { D: D, dc: dc, db: db, st: st };
    /* ── 점의 상자: 젤도비치 어림. 가장 밀한 곳의 −div ψ 를 1 로 맞춘다 ── */
    var M = [], sd = 20240; function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    (function () { for (var i = -3; i <= 3; i++) for (var j = 0; j <= 3; j++) { var q = i * i + j * j; if (!q || q > 10 || (j === 0 && i < 0)) continue; M.push([i * 2 * Math.PI, j * 2 * Math.PI, rnd() * 2 * Math.PI, (0.4 + rnd()) / Math.sqrt(q)]); } })();
    function field(x, y) { var d = 0, px = 0, py = 0; M.forEach(function (m) { var p = m[0] * x + m[1] * y + m[2], k2 = m[0] * m[0] + m[1] * m[1]; d += m[3] * Math.cos(p); px -= m[3] * m[0] / k2 * Math.sin(p); py -= m[3] * m[1] / k2 * Math.sin(p); }); return [d, px, py]; }
    var mx = 0, pk = [0, 0], N = 34, P = [], i, j, v;
    for (i = 0; i < 90; i++) for (j = 0; j < 90; j++) { v = field(i / 90, j / 90)[0]; if (v > mx) { mx = v; pk = [i / 90, j / 90]; } }
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) { var qx = (i + 0.5 + (rnd() - 0.5) * 0.5) / N, qy = (j + 0.5 + (rnd() - 0.5) * 0.5) / N; v = field(qx, qy); P.push([qx, qy, v[1] / mx, v[2] / mx]); }
    var pp = field(pk[0], pk[1]), pkd = [pp[1] / mx, pp[2] / mx];
    /* ── 글 ── */
    var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    function sup(e) { return String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
    function num(v) { if (v >= 0.01 && v < 1000) return String(+v.toPrecision(3)); var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function az(a) { return a <= 1 ? 'a = ' + num(a) + ' (z = ' + (1 / a - 1 < 10 ? (1 / a - 1).toFixed(1) : Math.round(+(1 / a - 1).toPrecision(3))) + ')' : 'a = ' + num(a) + ' (미래)'; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.56; }, label: '왼쪽은 점들이 모이는 동행 상자, 오른쪽은 척도 인자와 밀도 대비의 로그 그래프.' }), ctx = cv.ctx;
    var oA = api.readout('지금 보는 때 '), oD = api.readout('성장 인자 D(a) '), oN = api.readout('오늘의 D(1) '), oM = api.readout('재결합→오늘 (복사를 뺀 식) '), oR = api.readout('재결합→오늘 (복사를 넣음) '), oC = api.readout('암흑 물질의 대비 '), oB = api.readout('바리온의 대비 '), oS = api.readout('상태 ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    var sA = api.slider({ id: ID + '-a', label: '척도 인자', min: L0, max: L1, step: 0.01, value: la, format: function (v) { return num(Math.pow(10, v)); }, onInput: function (v) { if (lock) return; la = v; stop(); draw(); } });
    sl('om', '물질 Ωm', 0.1, 1, 0.01, function (v) { return v.toFixed(2); });
    sl('ol', '우주 상수 ΩΛ', 0, 0.9, 0.01, function (v) { return v.toFixed(2); });
    sl('zeq', '물질–복사 같아짐 1+z_eq', 3, 4, 0.01, function (v) { return String(+Math.pow(10, v).toPrecision(2)); });
    sl('d', '재결합 때 암흑 물질의 대비', -5, -2, 0.01, function (v) { return num(+Math.pow(10, v).toPrecision(2)); });
    var g = api.group(), run = false;
    var bP = api.button('우주 키우기', function () { if (run) stop(); else { if (la >= L1 - 0.001) la = -3.5; run = true; bP.textContent = '멈추기'; loop.play(); } }, { primary: true, parent: g });
    api.button('재결합으로', function () { stop(); go(Math.log10(AR)); }, { parent: g });
    api.button('오늘로', function () { stop(); go(0); }, { parent: g });
    function stop() { run = false; bP.textContent = '우주 키우기'; loop.pause(); }
    function go(v) { la = v; lock = true; sA.set(v); lock = false; draw(); }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; la = Math.min(L1, la + dt * 0.45); var v = la; lock = true; sA.set(v); lock = false; la = v; if (la >= L1) stop(); draw(); });
    loop.pause();
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, a = Math.pow(10, la), c = dc(a), i;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* 상자 */
      var S = small ? Math.min(w - 40, h * 0.42) : Math.min(w * 0.42 - 20, h - 90), bx = small ? (w - S) / 2 : 14, by = 34, e = Math.min(c, 1);
      tx('동행 상자 속의 암흑 물질', bx + S / 2, 15, 'center', true, 13);
      ctx.fillStyle = T.figPaper; ctx.fillRect(bx, by, S, S); ctx.save(); ctx.beginPath(); ctx.rect(bx, by, S, S); ctx.clip(); ctx.fillStyle = T.figBlue; var r = Math.max(1.1, S / 230);
      P.forEach(function (p) { var x = (p[0] + e * p[2] + 1) % 1, y = (p[1] + e * p[3] + 1) % 1; ctx.beginPath(); ctx.arc(bx + x * S, by + y * S, r, 0, 7); ctx.fill(); }); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(bx, by, S, S);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx + ((pk[0] + e * pkd[0] + 1) % 1) * S, by + ((pk[1] + e * pkd[1] + 1) % 1) * S, S * 0.06, 0, 7); ctx.stroke();
      tx('동그라미: 가장 밀한 곳 (여기의 대비가 δ)', bx + S / 2, by + S + 15, 'center');
      tx(c >= 1 ? '선형 어림이 깨진다 — 점은 δ = 1 에서 멈췄다' : c < 0.05 ? '얼룩이 있지만 눈에는 고르게 보인다' : '모이는 것이 눈에 보인다', bx + S / 2, by + S + 34, 'center', true);
      /* 그래프 */
      var l = small ? 46 : bx + S + 62, R = w - 12, t = small ? by + S + 84 : 34, b = h - 42, X = function (u) { return l + (u - L0) / (L1 - L0) * (R - l); }, Y = function (v) { return b - (Math.log10(v) + 7) / 9 * (b - t); };
      tx('밀도 대비 |δ|', l - 32, t - 19, 'left', true, 13);
      for (i = L0; i <= L1; i++) { ln([[X(i), t], [X(i), b]], T.figLine, 0.5); tx(i === 0 ? '1' : i === 1 ? '10' : '10' + sup(i), X(i), b + 12, i === L1 ? 'right' : 'center', false, 11); }
      for (i = -7; i <= 2; i++) { ln([[l, Y(Math.pow(10, i))], [R, Y(Math.pow(10, i))]], T.figLine, 0.5); tx(i === 0 ? '1' : i === 1 ? '10' : '10' + sup(i), l - 5, Y(Math.pow(10, i)), 'right', false, 11); }
      tx('척도 인자 a (오른쪽이 나중)', R, b + 29, 'right');
      ctx.save(); ctx.beginPath(); ctx.rect(l, t, R - l, b - t); ctx.clip();
      var le = -Math.log10(zq()), lr = Math.log10(AR), lL = st.ol > 0 ? Math.log10(st.om / st.ol) / 3 : 9;
      [le, lr, 0].forEach(function (u) { ln([[X(u), t], [X(u), b]], T.figMuted, 1.3, [5, 4]); }); if (lL < L1) ln([[X(lL), t], [X(lL), b]], T.figAmber, 1.3, [2, 4]);
      ln([[l, Y(1)], [R, Y(1)]], T.figRed, 1.3, [7, 4]);
      var p1 = [], p1b = [], p2 = []; for (i = 0; i <= 900; i++) { var u = L0 + i / 150, q = Math.pow(10, u), v = dc(q), z = [X(u), Y(v)]; if (v <= 1) p1.push(z); else { if (!p1b.length && p1.length) p1b.push(p1[p1.length - 1]); p1b.push(z); } p2.push([X(u), Y(Math.max(db(q), 1e-8))]); }
      ln(p2, T.figRed, 2); if (p1.length) ln(p1, T.figBlue, 2.8); if (p1b.length) ln(p1b, T.figBlue, 2, [5, 4]);
      ctx.restore(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(l, t, R - l, b - t);
      tx('같아짐', X(le) - 4, t + 12 + (le > lr - 0.7 ? 17 : 0), 'right'); tx('재결합', X(lr) + 4, t + 12); tx('오늘', X(0) + 4, b - 12); if (lL < L1) tx('Λ', X(lL) - 5, b - 12, 'right'); tx('δ = 1', l + 6, Y(1) + 11);
      tx('암흑 물질', l + 8, Math.max(t + 46, Y(dc(2e-5)) - 11), 'left', true); var yb = Y(dr() / 60) - 11; tx('바리온', l + 8, Math.min(yb, b - 12), 'left', true);
      [[c, T.figBlue], [db(a), T.figRed]].forEach(function (q) { var y = Math.max(t, Math.min(b, Y(Math.max(q[0], 1e-8)))); ctx.beginPath(); ctx.arc(X(la), y, 5.5, 0, 7); ctx.fillStyle = q[1]; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke(); });
      oA.set(az(a)); oD.set(num(D(a))); oN.set(D(1).toFixed(3)); oM.set(Math.round(D(1) / D(AR)) + '배'); oR.set(Math.round(G(1) / G(AR)) + '배'); oC.set(num(c)); oB.set(num(Math.max(db(a), 1e-9)));
      oS.set(c >= 1 ? 'δ > 1 — 선형 어림이 깨진다' : a < 1 / zq() ? '복사 시대 — 거의 자라지 않는다' : lL < 9 && la > lL ? '암흑 에너지 시대 — 성장이 멎어 간다' : st.om + st.ol < 0.995 && a > st.om / (1 - st.om - st.ol) ? '곡률이 팽창을 이끈다 — 성장이 느려진다' : '물질 시대 — a 에 비례해 자란다');
    }
    api.onResize(draw); draw();
  },
});
