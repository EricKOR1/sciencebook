/* 지구물리학 6 ⑦·⑧: 식는 해양 판 — 반무한체 모형과 판 모형의 온도·깊이·열류량 */
Sims.register('mj-cooling-ocean-plate', {
  title: '식는 해양 판 — 두 모형은 언제 갈라지나',
  caption: '단면이나 그래프에서 세로 막대를 끌어 나이를 바꾸고, 그 자리의 온도 단면을 본다. 가로축을 √나이로 바꾸면 반무한체의 해저 깊이가 직선이 되고, 판 모형은 거기서 얕은 쪽으로 벗어난다. 깊이가 먼저 갈라지고 열류량이 나중에 갈라지는 것을 확인해 보라. ' +
    '식은 본문 그대로이고 κ = 1.0×10⁻⁶ m²/s, k = 3.6 W/(m·K), α = 3×10⁻⁵ K⁻¹, 맨틀과 바닷물의 밀도 3300·1030 kg/m³, 해령의 깊이 2500 m 로 두었다. 열적 암석권의 두께는 온도가 맨틀 온도의 0.9배가 되는 깊이다. 옆으로 흐르는 열, 바닷물의 순환, 퇴적물은 넣지 않았고, 나이 0 은 10만 년으로 대신한다. 단면에서 바닷물의 깊이는 판의 두께보다 크게 과장해 그렸다. 중간값을 반올림하지 않으므로 본문의 손셈과 끝자리가 조금 다를 수 있다.',
  init: function (api) {
    var ID = 'mj-cooling-ocean-plate', MY = 3.156e13, KAP = 1e-6, K = 3.6, C0 = 3300 * 3e-5 / (3300 - 1030), D0 = 2500, TX = 180, ZX = 170;
    var st = { t: 50, Tm: 1350, a: 120, m: 2, sq: false }, iso = null, playing = false;
    function erf(x) { if (x > 5) return 1; var s = x, u = x, n; for (n = 1; n < 120; n++) { u *= -x * x / n; s += u / (2 * n + 1); if (Math.abs(u) < 1e-15) break; } return s * 2 / Math.sqrt(Math.PI); }
    function erfc0(x) { return x > 4 ? 1 : erf(x); }
    function Th(z, t) { return st.Tm * erfc0(z * 1e3 / (2 * Math.sqrt(KAP * t * MY))); }
    function tau() { var a = st.a * 1e3; return a * a / (Math.PI * Math.PI * KAP) / MY; }
    function Tp(z, t) { if (z >= st.a) return st.Tm; var s = z / st.a, q = tau(), n, e; for (n = 1; n <= 200; n++) { e = Math.exp(-n * n * t / q); if (e < 1e-13) break; s += 2 / (n * Math.PI) * Math.sin(n * Math.PI * z / st.a) * e; } return st.Tm * s; }
    function dh(t) { return D0 + 2 * C0 * st.Tm * Math.sqrt(KAP * t * MY / Math.PI); }
    function dp(t) { var s = 0, q = tau(), n; for (n = 1; n <= 200; n += 2) s += Math.exp(-n * n * t / q) / (n * n); if (t < 0.5) return dh(t); return D0 + C0 * st.Tm * st.a * 1e3 * (0.5 - 4 / (Math.PI * Math.PI) * s); }
    function qh(t) { return K * st.Tm / Math.sqrt(Math.PI * KAP * t * MY) * 1e3; }
    function qp(t) { var s = 0, q = tau(), n; for (n = 1; n <= 200; n++) s += Math.exp(-n * n * t / q); return K * st.Tm / (st.a * 1e3) * (1 + 2 * s) * 1e3; }
    function inv(F, T, t, hi) { var lo = 0, i, m; for (i = 0; i < 26; i++) { m = (lo + hi) / 2; if (F(m, t) < T) lo = m; else hi = m; } return (lo + hi) / 2; }
    var L = [300, 600, 900, 1200], N = 70;
    function build() { iso = L.map(function (T) { var h = [], p = [], i, t; for (i = 0; i <= N; i++) { t = Math.max(0.1, TX * i * i / (N * N)); h.push([t, inv(Th, T, t, 400)]); p.push([t, inv(Tp, T, t, st.a)]); } return [h, p]; }); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 3.3 : 0.94; }, label: '위 왼쪽은 해령에서 오른쪽으로 나이가 드는 판의 단면과 등온선, 위 오른쪽은 세로 막대 자리의 온도 단면, 아래는 해저 깊이와 열류량을 나이에 대해 그린 두 그래프이다. 실선은 반무한체, 파선은 판 모형이다.' }), ctx = cv.ctx;
    var rD = api.readout('해저 깊이 '), rQ = api.readout('열류량 '), rZ = api.readout('열적 암석권 두께 ');
    var sT = api.slider({ id: ID + '-age', label: '나이', min: 0, max: TX, step: 0.5, value: st.t, format: function (v) { return v < 0.1 ? '0.1 백만 년' : v.toFixed(1).replace('.0', '') + ' 백만 년'; }, onInput: function (v) { st.t = Math.max(0.1, v); draw(); } });
    api.slider({ id: ID + '-tm', label: '맨틀 온도', min: 1250, max: 1450, step: 10, value: st.Tm, format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.Tm = v; build(); draw(); } });
    api.slider({ id: ID + '-a', label: '판 두께 a (판 모형)', min: 90, max: 150, step: 1, value: st.a, format: function (v) { return v + ' km'; }, onInput: function (v) { st.a = v; build(); draw(); } });
    var g1 = api.group(), mb = ['반무한체', '판 모형', '둘 다'].map(function (s, i) { return api.button(s, function () { st.m = i; mb.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); draw(); }, { parent: g1, toggle: true, pressed: i === st.m }); });
    var g2 = api.group();
    var pb = api.button('나이 들기', function () { if (playing) stop(); else { if (st.t >= TX) sT.set(0); playing = true; pb.textContent = '멈춤'; loop.play(); } }, { parent: g2, primary: true });
    var sb = api.button('가로축을 √나이로', function () { st.sq = !st.sq; sb.setAttribute('aria-pressed', st.sq ? 'true' : 'false'); draw(); }, { parent: g2, toggle: true });
    function stop() { playing = false; pb.textContent = '나이 들기'; loop.pause(); }
    var acc = 0, loop = api.loop(function (dt) { if (!playing) return; acc = Math.max(acc, st.t) + dt * 18; if (Math.abs(acc - st.t) > 2) acc = st.t + dt * 18; if (acc >= TX) { sT.set(TX); acc = 0; stop(); } else { st.t = acc; sT.input.value = acc; var o = sT.input.parentNode.querySelector('output'); if (o) o.textContent = acc.toFixed(1) + ' 백만 년'; draw(); } });
    loop.pause();
    function ux(t) { return st.sq ? Math.sqrt(t / TX) : t / TX; }
    function ut(u) { u = Math.max(0, Math.min(1, u)); return st.sq ? u * u * TX : u * TX; }
    var R = null;
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, i, k, hs = st.m !== 1, pl = st.m !== 0;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      function path(P, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); P.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, fill) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.29); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke(); }
      function clip(b, f) { ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); f(); ctx.restore(); }
      var A, P, G1, G2;
      if (sm) { A = { x: 44, y: 46, w: w - 56, h: 280 }; P = { x: 44, y: 412, w: w - 56, h: 190 }; G1 = { x: 44, y: 670, w: w - 56, h: 150 }; G2 = { x: 44, y: 882, w: w - 56, h: Math.min(130, h - 882 - 42) }; }
      else { var tp = h * 0.5; A = { x: 48, y: 46, w: w * 0.6 - 48, h: tp - 90 }; P = { x: w * 0.6 + 52, y: 46, w: w * 0.4 - 64, h: tp - 90 }; G1 = { x: 48, y: tp + 32, w: w / 2 - 66, h: h - tp - 78 }; G2 = { x: w / 2 + 44, y: tp + 32, w: w / 2 - 56, h: h - tp - 78 }; }
      R = [A, G1, G2];
      var dA = st.m === 1 ? dp : dh, sea = A.y + 10, wk = A.h * 0.2 / 8000, wy = function (d) { return sea + d * wk; }, zk = (A.h - 10 - 0.2 * A.h) / ZX;
      /* 단면 */
      lab('판의 단면 — 해령(왼쪽)에서 멀수록 늙다', A.x, 14, 'left', null, true); lab('등온선 (℃)과 바닷물', A.x, 32, 'left', T.figMuted);
      ctx.fillStyle = T.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      var ts = []; for (i = 0; i <= 80; i++) ts.push(Math.max(0.02, ut(i / 80)));
      function X(b, t) { return b.x + ux(t) * b.w; }
      clip(A, function () {
        ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.moveTo(A.x, sea); ts.forEach(function (t) { ctx.lineTo(X(A, t), wy(dA(t))); }); ctx.lineTo(A.x + A.w, sea); ctx.closePath(); ctx.fill();
        ln(A.x, sea, A.x + A.w, sea, T.figBlue, 1.6);
        path(ts.map(function (t) { return [X(A, t), wy(dA(t))]; }), T.figInk, 2.6);
        if (pl) path(ts.map(function (t) { return [X(A, t), wy(dA(t)) + st.a * zk]; }), T.figMuted, 1.4, [2, 3]);
        iso.forEach(function (o) { [0, 1].forEach(function (q) { if (q ? !pl : !hs) return; path(o[q].map(function (p) { return [X(A, p[0]), wy(dA(p[0])) + p[1] * zk]; }), q ? T.figRed : T.figBlue, 1.9, q ? [7, 4] : null); }); });
        iso.forEach(function (o, j) { var q = hs ? 0 : 1, m = o[q][Math.round(N * (st.sq ? 0.7 : 0.78))]; lab(String(L[j]), X(A, m[0]), wy(dA(m[0])) + m[1] * zk, 'center', null, true, 11); });
      });
      lab('바닷물', A.x + A.w - 6, sea + 11, 'right');
      if (pl) lab(sm ? '판의 바닥' : '판의 바닥 (판 모형)', A.x + A.w - 6, wy(dA(170)) + st.a * zk + 12, 'right', T.figMuted, false, 11);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      [0, 50, 100, 150].forEach(function (z) { var y = wy(D0) + z * zk; ln(A.x - 4, y, A.x, y, T.figLine, 1); lab(String(z), A.x - 7, y, 'right', T.figMuted, false, 11); });
      lab('km', A.x - 7, wy(D0) + 25 * zk, 'right', T.figMuted, false, 11);
      function xax(b, title) {
        var v = st.sq ? [0, 2, 4, 6, 8, 10, 12] : (b.w < 300 ? [0, 60, 120, 180] : [0, 30, 60, 90, 120, 150, 180]);
        v.forEach(function (q) { var x = X(b, st.sq ? q * q : q); ln(x, b.y + b.h, x, b.y + b.h + 4, T.figLine, 1); lab(String(q), x, b.y + b.h + 13, 'center', T.figMuted, false, 11); });
        if (title) lab(st.sq ? '√나이 (√백만 년)' : '나이 (백만 년)', b.x + b.w / 2, b.y + b.h + 30, 'center', null);
      }
      xax(A, true);
      function bar(b) { var x = X(b, st.t); ln(x, b.y, x, b.y + b.h, T.figInk, 1.8); return x; }
      var bx = bar(A); ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(bx, A.y + 1); ctx.lineTo(bx - 7, A.y - 9); ctx.lineTo(bx + 7, A.y - 9); ctx.closePath(); ctx.fill();
      /* 온도 단면 */
      var py = function (z) { return P.y + z / ZX * P.h; }, px = function (t) { return P.x + t / 1500 * P.w; };
      lab('막대 자리의 온도 단면', P.x, P.y - 32, 'left', null, true); lab('세로: 해저면 아래 깊이 (km)', P.x, P.y - 14, 'left', T.figMuted);
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x, P.y, P.w, P.h);
      [0, 50, 100, 150].forEach(function (z) { ln(P.x, py(z), P.x + P.w, py(z), T.figLine, 0.5); lab(String(z), P.x - 7, py(z), 'right', T.figMuted, false, 11); });
      [0, 500, 1000, 1500].forEach(function (t) { ln(px(t), P.y, px(t), P.y + P.h, T.figLine, 0.5); lab(String(t), t === 1500 ? cv.w - 1 : px(t), P.y + P.h + 13, t === 1500 ? 'right' : 'center', T.figMuted, false, 11); });
      lab('온도 (℃)', P.x + P.w / 2, P.y + P.h + 30, 'center');
      ln(px(st.Tm), P.y, px(st.Tm), P.y + P.h, T.figMuted, 1.2, [2, 3]);
      var zs = []; for (i = 0; i <= 170; i++) zs.push(i);
      var t0 = st.t, z1 = inv(Th, 0.9 * st.Tm, t0, 400), z2 = inv(Tp, 0.9 * st.Tm, t0, st.a);
      clip(P, function () {
        if (hs) path(zs.map(function (z) { return [px(Th(z, t0)), py(z)]; }), T.figBlue, 2.4);
        if (pl) path(zs.map(function (z) { return [px(Tp(z, t0)), py(z)]; }), T.figRed, 2.4, [8, 5]);
        if (hs) dot(px(0.9 * st.Tm), py(z1), T.figBlue); if (pl) dot(px(0.9 * st.Tm), py(z2), T.figPaper);
      });
      lab('점: 맨틀 온도의 0.9배', P.x + 6, P.y + P.h - 12, 'left', T.figMuted, false, 11);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
      /* 그래프 */
      function graph(b, name, lo, hi, stp, Fh, Fp, down) {
        var Y = function (v) { var u = (v - lo) / (hi - lo); return down ? b.y + u * b.h : b.y + b.h - u * b.h; };
        lab(name, b.x, b.y - 14, 'left', null, true); ctx.fillStyle = T.figPanel; ctx.fillRect(b.x, b.y, b.w, b.h);
        for (var v = lo; v <= hi; v += stp) { ln(b.x, Y(v), b.x + b.w, Y(v), T.figLine, 0.5); lab(String(v), b.x - 6, Y(v), 'right', T.figMuted, false, 11); }
        xax(b, true); bar(b);
        clip(b, function () { var tt = ts.map(function (t) { return Math.max(t, 0.1); }); if (hs) path(tt.map(function (t) { return [X(b, t), Y(Fh(t))]; }), T.figBlue, 2.4); if (pl) path(tt.map(function (t) { return [X(b, t), Y(Fp(t))]; }), T.figRed, 2.4, [8, 5]); });
        clip({ x: b.x - 6, y: b.y - 6, w: b.w + 12, h: b.h + 12 }, function () { if (hs) dot(X(b, t0), Y(Fh(t0)), T.figBlue); if (pl) dot(X(b, t0), Y(Fp(t0)), T.figPaper); });
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      }
      graph(G1, '해저 깊이 (m, 아래로 깊다)', 2000, 8000, 1000, dh, dp, true); graph(G2, '열류량 (mW/m²)', 0, 300, 50, qh, qp, false);
      var lx = G2.x + G2.w - 8, ly = G2.y + 16; if (hs) { lab('반무한체 (실선, 속 찬 점)', lx, ly, 'right'); ly += 17; } if (pl) lab('판 모형 (파선, 속 빈 점)', lx, ly, 'right');
      function two(a, b, u, d) { var A1 = a.toFixed(d), B1 = b.toFixed(d); return st.m === 2 ? '반무한체 ' + A1 + ' · 판 모형 ' + B1 + u : (st.m ? B1 : A1) + u; }
      rD.set(two(dh(t0), dp(t0), ' m', 0)); rQ.set(two(qh(t0), qp(t0), ' mW/m²', 0)); rZ.set(two(z1, z2, ' km', 0));
    }
    /* 끌기 */
    var drag = null, c = cv.canvas; c.style.touchAction = 'pan-y'; c.style.cursor = 'ew-resize';
    function pos(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * cv.w / r.width, (e.clientY - r.top) * cv.h / r.height]; }
    function mv(e) { if (!drag) return; var p = pos(e); sT.set(Math.round(ut((p[0] - drag.x) / drag.w) * 2) / 2); }
    c.addEventListener('pointerdown', function (e) { var p = pos(e); drag = null; R.forEach(function (b) { if (p[0] > b.x - 8 && p[0] < b.x + b.w + 8 && p[1] > b.y - 12 && p[1] < b.y + b.h + 8) drag = b; }); if (drag) { if (playing) stop(); try { c.setPointerCapture(e.pointerId); } catch (x) { /* 무시 */ } mv(e); } });
    c.addEventListener('pointermove', mv);
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = null; }); });
    build(); api.onResize(draw); draw();
  }
});
