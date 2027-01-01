/* 해양학 2 ⑦·⑧: 식고 저어지는 혼합층(연직 한 기둥).
   B0 = gα_T Q/(ρ0 cp) − gβ_S S(E−P), B0<0: h = √(2|B0|t/N²), B0>0: h = 2 m0 u*³/B0 */
Sims.register('mj-mixed-layer-cool-stir', {
  title: '식고 저어지는 혼합층',
  caption: '시간을 늘려 식는 바다의 혼합층이 처음에는 빨리, 나중에는 천천히 깊어지는 것을 보자. 그다음 열 플럭스를 양으로 바꾸면 깊이를 정하는 것이 잃은 부력의 합에서 그날의 바람으로 넘어간다. 풍속을 바꾸어 세제곱의 힘을 확인해 보자. 열과 담수의 막대가 서로 반대쪽을 향하게 만들 수도 있다. ' +
    '단순화: 플럭스와 바람은 내내 일정하고(해면이 따뜻해져도 더 잃지 않는다) 열은 모두 겉에서 드나들며 옆 흐름은 없다. 처음 성층은 수온만으로 섰고 염분은 35 로 고르다. 부력을 잃을 때는 바람의 몫을, 얻을 때는 아래 성층을 파고드는 일을 셈하지 않는다. 부력을 얻는 경우의 처음 단면은 그 깊이까지 이미 섞여 있었다고 본다. 얼음과 어는점은 넣지 않았다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-mixed-layer-cool-stir', g = 9.81, RC = 4.09e6, R0 = 1025, BS = 7.6e-4, S0 = 35, YR = 3.156e7;
    var st = { q: -200, u: 8, e: 0, n: Math.log10(2e-5), a: 2, t: 30 };
    function calc(d) {
      var al = st.a * 1e-4, N2 = Math.pow(10, st.n), sec = d * 86400, bh = g * al * st.q / RC, bs = -g * BS * S0 * st.e / YR, b = bh + bs, o = { al: al, N2: N2, bh: bh, bs: bs, b: b, G: N2 / (g * al) };
      if (Math.abs(b) < 1e-11) { o.b = 0; o.mode = 0; o.h = 0; o.dT = null; o.dS = null; return o; }
      if (b < 0) { o.mode = -1; o.h = Math.sqrt(2 * -b * sec / N2); o.dT = o.h > 0 ? -N2 * o.h / (2 * g * al) + st.q * sec / (RC * o.h) : 0; }
      else { var us = Math.sqrt(1.2 * 1.3e-3 * st.u * st.u / R0); o.mode = 1; o.h = 2 * us * us * us / b; o.dT = sec === 0 ? 0 : o.h >= 1 ? st.q * sec / (RC * o.h) : null; }
      o.dS = sec === 0 ? 0 : o.h >= 1 ? S0 * st.e / YR * sec / o.h : null;
      return o;
    }
    function sg(v, k) { var s = Math.abs(v).toFixed(k); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function sci(v) { if (!v) return '0'; var e = Math.floor(Math.log10(Math.abs(v))), m = (Math.abs(v) / Math.pow(10, e)).toFixed(1); if (m === '10.0') { m = '1.0'; e++; } return m + '×10' + String(e).split('').map(function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.75 : 0.62; }, label: '깊이에 따른 수온과 밀도의 단면, 부력 플럭스의 열 항과 소금 항 막대.' }), ctx = cv.ctx;
    var rB = api.readout('부력 플럭스 '), rH = api.readout('혼합층 깊이 '), rT = api.readout('해면 수온의 변화 '), rM = api.readout('깊이를 정하는 것 ');
    function sl(k, label, min, max, step, fmt) { return api.slider({ id: ID + '-' + k, label: label, min: min, max: max, step: step, value: st[k], format: fmt, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('q', '알짜 열 플럭스(바다가 얻으면 +)', -400, 300, 10, function (v) { return sg(v, 0) + ' W/m²'; });
    sl('u', '풍속', 0, 20, 0.5, function (v) { return v.toFixed(1) + ' m/s'; });
    sl('e', '증발 − 강수', -3, 3, 0.1, function (v) { return sg(v, 1) + ' m/년'; });
    sl('n', '처음 성층 N²', -6, -4, 0.001, function (v) { return sci(Math.pow(10, v)) + ' s⁻²'; }).set(st.n);
    sl('a', '열팽창 계수', 0.5, 3.2, 0.1, function (v) { return v.toFixed(1) + '×10⁻⁴ K⁻¹'; });
    var sT = sl('t', '시간', 0, 120, 1, function (v) { return v.toFixed(0) + '일'; }), run = false, acc = 0;
    var bP = api.button('시간 보내기', function () { if (run) { stop(); return; } acc = st.t >= 120 ? 0 : st.t; run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 보내기'; }
    function nice(v, L) { for (var i = 0; i < L.length; i++) if (L[i] >= v) return L[i]; return L[L.length - 1]; }
    function draw() {
      var t = api.tokens(), w = cv.w, H = cv.h, small = w < 560, o = calc(st.t), end = calc(120);
      var zm = nice((o.mode < 0 ? end.h : o.h) * 1.15, [100, 200, 400, 800, 1600, 3200, 6400]);
      if (o.mode > 0 && o.h * 1.15 > 400) zm = 400;
      ctx.clearRect(0, 0, w, H); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, H); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var pw = small ? w - 62 : (w - 76) * 0.345, bw = small ? w - 62 : (w - 76) * 0.25, gap = (w - 76 - 2 * pw - bw) / 2, ph = small ? (H - 3 * 78) / 3 : H - 92;
      function frame(k) { return { x: small ? 52 : 52 + k * (pw + gap), y: small ? 34 + k * (ph + 78) : 38 }; }
      var big = o.mode > 0 && o.h > zm, hot = !big && o.dT !== null && Math.abs(o.dT) > 15, hh = Math.min(o.h, zm), ok = o.mode !== 0 && o.h >= 1 && o.dT !== null && !big && !hot;
      /* 처음 단면 f0(깊이): 부력을 얻는 경우 0~h 는 고르고 그 아래는 같은 기울기 */
      function T0(d) { return o.mode > 0 ? (d <= hh ? 0 : -o.G * (d - hh)) : -o.G * d; }
      var dsT = o.dT || 0, rhoT = function (T, S) { return -R0 * o.al * T + R0 * BS * S; };
      function prof(k, title, xl, ini, mix) {
        var f = frame(k), lo = Math.min(ini(zm), ini(0), ok ? mix : 0), hi = Math.max(ini(zm), ini(0), ok ? mix : 0), pad = Math.max((hi - lo) * 0.08, 0.02), i;
        lo -= pad; hi += pad;
        var X = function (v) { return f.x + (v - lo) / (hi - lo) * pw; }, Y = function (d) { return f.y + d / zm * ph; };
        for (i = 0; i <= 4; i++) { ln([[f.x, Y(zm * i / 4)], [f.x + pw, Y(zm * i / 4)]], t.figLine, 0.6); if (small || k === 0) tx(String(zm * i / 4), f.x - 5, Y(zm * i / 4), t.figInk, 'right', false, 11); }
        var s = nice((hi - lo) / (pw < 200 ? 3 : 4), [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500]), dec = s < 0.1 ? 2 : s < 1 ? 1 : 0;
        for (var v = Math.ceil(lo / s) * s; v <= hi; v += s) { ln([[X(v), f.y + ph], [X(v), f.y + ph + 4]], t.figInk, 1); tx(sg(v, dec).replace('+', ''), X(v), f.y + ph + 13, t.figInk, 'center', false, 11); }
        ctx.save(); ctx.beginPath(); ctx.rect(f.x, f.y, pw, ph); ctx.clip();
        ln([[X(ini(0)), Y(0)]].concat(o.mode > 0 ? [[X(ini(hh)), Y(hh)]] : []).concat([[X(ini(zm)), Y(zm)]]), t.figInk, 1.8, [6, 4]);
        if (ok) { ln([[X(mix), Y(0)], [X(mix), Y(hh)], [X(ini(hh)), Y(hh)], [X(ini(zm)), Y(zm)]], k ? t.figViolet : t.figRed, 3); ln([[f.x, Y(hh)], [f.x + pw, Y(hh)]], t.figBlue, 1.6, [2, 3]); }
        if (hot) ln([[f.x, Y(hh)], [f.x + pw, Y(hh)]], t.figBlue, 1.6, [2, 3]);
        ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(f.x, f.y, pw, ph);
        tx(title, f.x, f.y - 15, t.figInk, 'left', true, small ? 12 : 13); tx(xl, f.x + pw / 2, f.y + ph + 32, t.figInk, 'center', false, 12);
        if (ok || hot) { var yb = Y(hh) + 12 > f.y + ph - (o.mode < 0 ? 48 : 6) ? Y(hh) - 11 : Y(hh) + 12; if (k === 0) tx('혼합층의 바닥', f.x + pw - 6, yb, t.figBlue, 'right', false, 11); }
        if (k === 0) { var ly = o.mode > 0 ? f.y + 14 : f.y + ph - 34; tx('파선: 처음', f.x + (o.mode > 0 ? 6 : pw - 6), ly, t.figInk, o.mode > 0 ? 'left' : 'right', false, 11); tx('실선: 지금', f.x + (o.mode > 0 ? 6 : pw - 6), ly + 16, t.figRed, o.mode > 0 ? 'left' : 'right', false, 11); }
        if (!ok && k === 0) tx(o.mode === 0 ? '부력의 출입이 비긴다' : big ? '400 m 넘게 저어진다' : hot ? (o.dT > 0 ? '너무 데워져 범위 밖' : '너무 식어 범위 밖') : st.t === 0 ? '' : '1 m 보다 얕다', f.x + pw / 2, f.y + (hot ? ph * 0.6 : 22), t.figRed, 'center', true, 12);
      }
      prof(0, '깊이(m)와 수온', '처음 해면에서의 수온 차 (℃)', T0, dsT);
      prof(1, small ? '깊이(m)와 밀도' : '깊이(m)와 밀도', '처음 해면에서의 밀도 차 (kg/m³)', function (d) { return rhoT(T0(d), 0); }, rhoT(dsT, o.dS || 0));
      /* 부력 막대 */
      var f = frame(2), x0 = small ? f.x : w - 14 - bw, vals = [o.bh * 1e8, o.bs * 1e8, o.b * 1e8], m = nice(Math.max.apply(null, vals.map(Math.abs)) * 1.45, [1, 2, 5, 10, 20, 40, 60]), Yb = function (v) { return f.y + ph / 2 - v / m * ph / 2; };
      [-1, -0.5, 0, 0.5, 1].forEach(function (q) { ln([[x0, Yb(q * m)], [x0 + bw, Yb(q * m)]], q ? t.figLine : t.figInk, q ? 0.6 : 1.6); tx(sg(q * m, q * m % 1 ? 1 : 0), x0 - 5, Yb(q * m), t.figInk, 'right', false, 11); });
      ['열 항', '소금 항', '합 B₀'].forEach(function (s, i) {
        var cx = x0 + bw * (i + 0.5) / 3, b = bw * 0.19, v = vals[i]; ctx.fillStyle = [t.figAmber, t.figTeal, t.figBlue][i]; ctx.fillRect(cx - b / 2, Math.min(Yb(0), Yb(v)), b, Math.abs(Yb(v) - Yb(0))); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(cx - b / 2, Math.min(Yb(0), Yb(v)), b, Math.abs(Yb(v) - Yb(0)));
        tx(sg(v, 1), cx, Yb(v) + (v < 0 ? 11 : -10), t.figInk, 'center', true, 11); tx(s, cx, f.y + ph + 13, t.figInk, 'center', false, 11);
      });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, f.y, bw, ph); tx('부력 플럭스', x0, f.y - 15, t.figInk, 'left', true, small ? 12 : 13); tx('10⁻⁸ m²/s³', x0 + bw / 2, f.y + ph + 32, t.figInk, 'center', false, 12);
      tx('↑ 가볍게', x0 + bw - 5, f.y + 11, t.figInk, 'right', false, 11); tx('↓ 무겁게', x0 + bw - 5, f.y + ph - 11, t.figInk, 'right', false, 11);
      rB.set(o.mode === 0 ? '0' : (o.b < 0 ? '−' : '+') + sci(o.b) + ' m²/s³ (' + (o.b < 0 ? '무겁게' : '가볍게') + ')');
      rH.set(o.mode === 0 ? '정해지지 않음' : big ? '400 m 넘음(바람만으로 본 이 식의 범위 밖)' : o.h === 0 ? '0 m' : o.h < 1 ? '1 m 미만(이 식의 범위 밖)' : o.h.toFixed(o.h < 10 ? 1 : 0) + ' m');
      rT.set(o.mode === 0 || big || (o.h < 1 && st.t > 0) ? '—' : hot ? (o.dT > 0 ? '15 ℃ 넘게 오름(되돌림이 없는 이 식의 범위 밖)' : '15 ℃ 넘게 내려감(얼음을 넣지 않은 이 식의 범위 밖)') : sg(o.dT, 1) + ' ℃');
      rM.set(o.mode < 0 ? '잃은 부력의 합과 처음 성층' : o.mode > 0 ? '바람과 부력의 겨루기' : '부력이 드나들지 않음');
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(120, acc + dt * 15); sT.set(Math.round(acc)); if (acc >= 120) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
