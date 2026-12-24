/* immun-2 ⑦ 백혈구 구르기 실험대: 벽 전단 응력이 거는 힘과 벨 모형(또는 걸림 결합)의 해리가 만드는 구르기·놓침·멈춤 */
Sims.register('mj-leukocyte-rolling-bench', {
  title: '백혈구 구르기 실험대 — 혈류의 힘과 결합의 수명',
  caption: '벽 전단 응력과 결합의 성질을 정하고 ‘흘려 보내기’를 누르면 백혈구가 벽을 따라 움직인다. 결합은 앞쪽에서 맺히고 뒤쪽에서 끊기며, 아래 두 그래프에 순간 속도와 멈춘 시간이 쌓인다. ' +
    '힘에 민감한 결합으로 바꾸면 혈류에 바로 끊겨 떠내려가고, 걸림 결합에서는 전단 응력을 아주 낮추면 오히려 구르기가 사라진다(흐름 문턱). 케모카인을 켜면 3초 뒤 인테그린이 켜져 멈춘다. ' +
    '모형의 단순화: 힘은 화면 위의 식(반지름 a = 4 µm, 37 ℃)을 하한으로 쓰고 뒤쪽 결합들이 똑같이 나누어 진다고 보았다(실제 장력은 몇 배 크다). 결합이 맺히는 속도, 걸림 결합의 식, 벽 근처 자유 흐름 속도, 결합 하나가 풀릴 때 나아가는 거리는 원리를 보이려고 정한 가상의 값이다.',
  init: function (api) {
    var ID = 'mj-leukocyte-rolling-bench';
    var KT = 4.28, A = 4, ETA = 1.0e-3, TMAX = 30, MAXB = 8;
    var st = { tau: 0.15, dens: 0.5, type: 'slip', k0: Math.pow(10, 0.18), xb: 0.05, chemo: false };   // k0 초기값은 로그 슬라이더 눈금(0.18)에 맞춘 1.51 s⁻¹
    var S, running = false, hist = [], trace = [];
    var seed = 20261224;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

    function Fs() { return 1.7 * 6 * Math.PI * A * A * st.tau; }              // µm²·Pa = pN
    function vfree() { return 0.5 * A * st.tau / ETA; }                        // µm/s
    function koff(f) {
      var bell = st.k0 * Math.exp(f * st.xb / KT);
      return st.type === 'catch' ? bell + 25 * st.k0 * Math.exp(-f / 5) : bell; // 걸림 결합: 약한 힘에서 빨리 풀리는 길을 더한다(가상)
    }
    function kon() { return 0.5 + 11.5 * st.dens; }                            // 접촉 자리 전체의 결합 생성 속도(1/s), 가상
    function reset() {
      S = { t: 0, x: 0, bonds: [], stop: 0, active: 0, v: 0, vShow: 0, acc: 0, accT: 0, done: false, stops: 0, free: 0 };
      trace = []; running = false;
    }
    // 결합은 앞쪽(+)에서 맺혀 공이 나아가면 뒤쪽(−)으로 간다. 뒤로 완전히 넘어간 결합만 힘을 진다.
    function loaded() { return S.bonds.filter(function (b) { return b.x < 0; }); }
    function step(dt) {
      var i, n, f, L, firm = st.chemo && S.active >= 3;
      if (st.chemo) S.active += dt; else S.active = 0;
      if (S.bonds.length < MAXB && rnd() < kon() * dt) S.bonds.push({ x: 0.2 + 1.2 * rnd(), firm: firm });
      L = loaded(); n = L.length; f = n ? Fs() / n : 0;
      for (i = S.bonds.length - 1; i >= 0; i--) {
        var b = S.bonds[i], k = b.x < 0 ? koff(f) : koff(0);
        if (firm) { b.firm = true; k = 0.002; }
        if (rnd() < 1 - Math.exp(-k * dt)) S.bonds.splice(i, 1);
      }
      // 이동: 힘을 진 결합이 끝까지 늘어나 있으면 멈춤, 아니면 자유 흐름 속도
      L = loaded();
      var held = L.some(function (b) { return b.x <= -1.4; });
      var dx = 0;
      if (!held) {
        dx = vfree() * dt;
        if (S.bonds.length) {                                                  // 결합이 다 늘어나는 데까지만
          var back = Infinity; S.bonds.forEach(function (b) { back = Math.min(back, b.x + 1.4); });
          dx = Math.min(dx, Math.max(0, back));
        }
        S.bonds.forEach(function (b) { b.x -= dx; });
        if (S.stop > 0.02) { hist.push(S.stop); S.stops++; }
        S.stop = 0; if (!S.bonds.length) S.free += dt;
      } else S.stop += dt;
      S.x += dx; S.t += dt; S.acc += dx; S.accT += dt;
      if (S.accT >= 0.25) { S.vShow = S.acc / S.accT; trace.push([S.t, S.vShow]); S.acc = 0; S.accT = 0; }
      if (S.t >= TMAX) { S.done = true; running = false; }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.78; }, label: '벽을 따라 구르는 백혈구와 결합, 속도 기록, 멈춘 시간의 분포' });
    var ctx = cv.ctx;
    var rF = api.readout('흐름이 거는 힘 '), rK = api.readout('결합 하나가 힘을 다 질 때 해리 '), rV = api.readout('평균 속도 / 자유 흐름 '), rS = api.readout('상태 ');

    function sub(x, y, main, s, rest) {
      ctx.fillText(main, x, y); var w = ctx.measureText(main).width; var f0 = ctx.font;
      ctx.font = f0.replace(/\d+px/, '10px'); ctx.fillText(s, x + w, y + 4); w += ctx.measureText(s).width; ctx.font = f0; ctx.fillText(rest || '', x + w, y); return x + w + ctx.measureText(rest || '').width;
    }
    function state() {
      if (!S.t) return '흘려 보내기 전';
      if (st.chemo && S.active >= 3 && S.stop > 0.5) return '단단히 부착해 멈춤';
      var r = S.x / S.t / vfree();
      if (r > 0.5) return '거의 떠내려감'; if (S.x / S.t < 0.5 && S.t > 2) return '거의 멈춤'; return '구르기';
    }
    function arrow(x1, y1, x2, y2, c, lw) {
      var a = Math.atan2(y2 - y1, x2 - x1); ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = lw || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 9 * Math.cos(a - 0.45), y2 - 9 * Math.sin(a - 0.45)); ctx.lineTo(x2 - 9 * Math.cos(a + 0.45), y2 - 9 * Math.sin(a + 0.45)); ctx.fill();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      var x = sub(8, 16, 'F', 's', ' = 1.7·6πa²τ'); ctx.font = '10px ' + T.fontBody; ctx.fillText('w', x, 20); ctx.font = '12px ' + T.fontBody;
      var ex = nar ? 8 : x + 34, ey = nar ? 36 : 16;
      x = sub(ex, ey, 'k', 'off', '(f) = k'); ctx.font = '10px ' + T.fontBody; ctx.fillText('off', x, ey + 4); ctx.fillText('0', x, ey - 6); ctx.font = '12px ' + T.fontBody;
      x = sub(x + 17, ey, '·exp(f·x', 'b', '/k'); ctx.font = '10px ' + T.fontBody; ctx.fillText('B', x, ey + 4); ctx.font = '12px ' + T.fontBody; ctx.fillText('T)' + (st.type === 'catch' ? ' + 약한 힘에서 빨리 풀리는 항' : ''), x + 7, ey);
      // 장면
      var top = nar ? 46 : 28, sh = nar ? h * 0.33 : h * 0.44, yw = top + sh - 24, R = Math.min(sh * 0.32, w * 0.13), px = R / A, cx = w * 0.47, cy = yw - 14 - R;
      ctx.fillStyle = T.figSoftRed; ctx.fillRect(0, yw, w, 24); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, yw); ctx.lineTo(w, yw); ctx.stroke();
      var per = 90, off = (S.x * px) % per;
      for (x = -off; x < w + per; x += per) { ctx.beginPath(); ctx.moveTo(x, yw); ctx.lineTo(x, yw + 24); ctx.stroke(); }
      // 셀렉틴(밀도에 비례해 촘촘하게)
      var gap = 34 - 24 * st.dens; off = (S.x * px) % gap; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.6;
      for (x = -off; x < w; x += gap) { ctx.beginPath(); ctx.moveTo(x, yw); ctx.lineTo(x, yw - 5); ctx.stroke(); }
      // 전단 흐름
      for (var j = 1; j <= 5; j++) { var yy = yw - j * (sh - 34) / 5; arrow(14, yy, 14 + j * (w * 0.028 + w * 0.012 * Math.min(1, st.tau / 0.5) * 2), yy, T.figBlue, 1.6); }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.fillText('혈류', 14 + 5 * (w * 0.028 + w * 0.024 * Math.min(1, st.tau / 0.5)) + 6, yw - (sh - 34) + 4);
      // 공
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2; ctx.stroke();
      var ph = S.x / A;
      for (j = 0; j < 3; j++) { var a = ph + j * 2.1; ctx.beginPath(); ctx.arc(cx + R * 0.42 * Math.cos(a), cy + R * 0.42 * Math.sin(a), R * 0.25, 0, 2 * Math.PI); ctx.fillStyle = T.figLine; ctx.fill(); }
      for (j = 0; j < 12; j++) { a = ph + j * Math.PI / 6; ctx.beginPath(); ctx.moveTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); ctx.lineTo(cx + (R + 5) * Math.cos(a), cy + (R + 5) * Math.sin(a)); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
      // 결합
      var bs = R * 0.55;
      S.bonds.forEach(function (b) {
        var xw = cx + b.x * bs, xc = cx + b.x * bs * 0.45, yc = cy + Math.sqrt(Math.max(0, R * R - (xc - cx) * (xc - cx)));
        ctx.beginPath(); ctx.moveTo(xw, yw); ctx.lineTo(xc, yc); ctx.strokeStyle = b.firm ? T.figViolet : (b.x < 0 ? T.figRed : T.figTeal); ctx.lineWidth = b.firm ? 4 : 2.6; ctx.stroke();
      });
      arrow(cx, cy, cx + Math.min(w - cx - 40, R + 10 + Math.sqrt(st.tau) * w * 0.2), cy, T.figRed, 2.6);
      ctx.fillStyle = T.figRed; ctx.font = 'bold 13px ' + T.fontBody; sub(cx + R + 8, cy - 8, 'F', 's', '');
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('선: 앞쪽 새 결합 · 뒤쪽 힘을 진 결합' + (nar ? '' : ' · 굵은 선은 인테그린'), w - 6, nar ? top + 16 : 16); ctx.textAlign = 'left';
      // 그래프
      var gy = top + sh + 26, gh, gw, g2x, g2y;
      if (nar) { gh = (h - gy - 90) / 2; gw = w - 62; g2x = 50; g2y = gy + gh + 56; } else { gh = h - gy - 38; gw = w * 0.5 - 66; g2x = w * 0.5 + 52; g2y = gy; }
      function VY(v) { return gy + gh - Math.log10(Math.max(0.5, v) / 0.5) / Math.log10(6000) * gh; }
      frame(50, gy, gw, gh, '속도 (µm/s, 로그) · 점선은 자유 흐름', '시간 (s)');
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      [1, 10, 100, 1000].forEach(function (v) { ctx.fillText(String(v), 45, VY(v) + 4); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(50, VY(vfree())); ctx.lineTo(50 + gw, VY(vfree())); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'center'; [0, 10, 20, 30].forEach(function (v) { ctx.fillText(v, 50 + v / TMAX * gw, gy + gh + 14); });
      if (trace.length) {
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8; ctx.beginPath();
        trace.forEach(function (p, i) { var X = 50 + p[0] / TMAX * gw, Y = VY(p[1]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
      } else note('‘흘려 보내기’를 누르면 기록된다', 50 + gw / 2, gy + gh / 2);
      frame(g2x, g2y, gw, gh, '멈춘 시간의 분포 (' + hist.length + '회)', '멈춘 시간 (s)');
      var nb = 20, tm = 2, c = new Array(nb).fill(0), mx = 1;
      hist.forEach(function (v) { c[Math.min(nb - 1, Math.floor(v / tm * nb))]++; }); c.forEach(function (v) { mx = Math.max(mx, v); });
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      [0, 0.5, 1, 1.5].forEach(function (v) { ctx.fillText(v, g2x + v / tm * gw, g2y + gh + 14); }); ctx.fillText('≥1.9', g2x + gw - 8, g2y + gh + 14);
      ctx.textAlign = 'right'; ctx.fillText('0', g2x - 5, g2y + gh + 4); if (hist.length) ctx.fillText(mx, g2x - 5, g2y + 10);
      if (hist.length) { ctx.fillStyle = T.figTeal; c.forEach(function (v, i) { ctx.fillRect(g2x + i * gw / nb + 1, g2y + gh - v / mx * (gh - 6), gw / nb - 2, v / mx * (gh - 6)); }); }
      else note('아직 기록이 없다', g2x + gw / 2, g2y + gh / 2);
      function note(s, X, Y) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillText(s, X, Y); }
      function frame(X, Y, W, H, t, xl) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(X, Y, W, H); ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.fillText(t, X, Y - 7);
        ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText(xl, X + W / 2, Y + H + 29);
      }
    }
    function stats() {
      rF.set(Fs().toFixed(0) + ' pN');
      var k = koff(Fs()); rK.set((k >= 1000 ? '1000 s⁻¹ 넘음' : k.toFixed(k < 10 ? 2 : 0) + ' s⁻¹'));
      rV.set(S.t ? (S.x / S.t).toFixed(0) + ' / ' + vfree().toFixed(0) + ' µm/s' : '– / ' + vfree().toFixed(0) + ' µm/s');
      rS.set(state());
    }
    function advance(dt) { var n = Math.round(dt / 0.0025); for (var i = 0; i < n && !S.done; i++) step(0.0025); }
    var carry = 0;
    var loop = api.loop(function (dt) {
      if (!running) return;
      carry += dt; var n = Math.floor(carry / 0.0025); carry -= n * 0.0025; advance(n * 0.0025);
      stats(); draw(); if (S.done) loop.pause();
    });
    function go() {
      if (!S.t || S.done) reset();
      if (api.reduced) { advance(TMAX); stats(); draw(); return; }
      running = true; loop.play();
    }
    function ch() { hist = []; reset(); loop.pause(); stats(); draw(); }

    var sT = api.slider({ id: ID + '-tau', label: '벽 전단 응력', min: 0.02, max: 1, step: 0.01, value: st.tau, format: function (v) { return v.toFixed(2) + ' Pa'; }, onInput: function (v) { st.tau = v; ch(); } });
    api.slider({ id: ID + '-dens', label: '내피 셀렉틴 밀도', min: 0, max: 1, step: 0.05, value: st.dens, format: function (v) { return v < 0.34 ? '낮음' : v < 0.67 ? '중간' : '높음'; }, onInput: function (v) { st.dens = v; ch(); } });
    api.slider({ id: ID + '-k0', label: '힘 0 의 해리 속도', min: -1, max: 1, step: 0.01, value: Math.log10(st.k0), format: function (v) { return Math.pow(10, v).toFixed(2) + ' s⁻¹'; }, onInput: function (v) { st.k0 = Math.pow(10, v); ch(); } });
    var sX = api.slider({ id: ID + '-xb', label: '힘 민감도 거리', min: 0.02, max: 0.5, step: 0.01, value: st.xb, format: function (v) { return v.toFixed(2) + ' nm'; }, onInput: function (v) { st.xb = v; ch(); } });
    var g = api.group(), bt = {};
    function pick(t) { st.type = t; if (t === 'big') sX.set(0.5); else sX.set(0.05); mark(); }
    function mark() { Object.keys(bt).forEach(function (k) { bt[k].setAttribute('aria-pressed', k === st.type ? 'true' : 'false'); }); }
    bt.slip = api.button('미끄럼 결합', function () { pick('slip'); }, { parent: g, toggle: true, pressed: true });
    bt.catch = api.button('걸림 결합', function () { pick('catch'); }, { parent: g, toggle: true });
    bt.big = api.button('힘에 민감한 결합', function () { pick('big'); }, { parent: g, toggle: true });
    var g2 = api.group();
    api.button('흘려 보내기', go, { parent: g2, primary: true });
    api.button('케모카인', function (b) { st.chemo = !st.chemo; S.active = 0; b.setAttribute('aria-pressed', st.chemo ? 'true' : 'false'); stats(); draw(); }, { parent: g2, toggle: true });
    api.button('기록 지우기', function () { ch(); }, { parent: g2 });
    api.onResize(draw);
    reset(); stats(); draw();
  },
});
