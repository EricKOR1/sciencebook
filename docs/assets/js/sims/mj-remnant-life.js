/* 천문·천체물리학 7 ⑪: 초신성 잔해의 일생
   자유 팽창 R = vt (v = √(2E/M_ej)) 와 세도프 R = 1.15(Et²/ρ)^(1/5) 가운데 작은 쪽. 세도프의 v_s = 2R/5t 가 200 km/s 가 되는 때부터 R ∝ t^(2/7)
   자유 팽창의 끝(본문의 기준): 쓸어 담은 질량 = M_ej. 두 식이 만나는 때는 늘 그 1.61배이며, 그 사이는 ‘넘어가는 중’으로 적는다 */
Sims.register('mj-remnant-life', {
  title: '초신성 잔해의 일생 — 반지름과 속도로 읽는 나이',
  caption: '나이를 끌거나 ‘재생’을 눌러 잔해를 키워 보자. 처음에는 곧게 커지다가 기체를 쓸어 담으며 느려지고, 충격파가 200 km/s 아래로 내려가면 뒤쪽이 식어 껍질이 얇아진다. 둘레의 밀도를 100배로 바꿔도 반지름은 몇 배밖에 변하지 않는다. 고른 기체 속의 둥근 잔해로 놓고 세 식을 이어 붙인 모형이다. 속도는 (지수) × 반지름 ÷ 나이인데 지수가 1, 2/5, 2/7 로 단번에 바뀌므로, 식이 바뀌는 순간 반지름은 이어져도 속도 곡선은 끊긴다. 실제로는 서서히 느려진다. 자유 팽창이 끝나는 때는 본문처럼 쓸어 담은 질량이 튀어나온 질량과 같아지는 때이다. 두 식이 만나는 때는 그 약 1.6배로 더 늦어서, 그 사이(첫째와 둘째 세로 파선 사이)는 ‘넘어가는 중’으로 적었다. 눈삽 단계는 끝까지 안쪽의 압력이 미는 꼴(지수 2/7)로 이었다. 단면의 껍질 두께는 모식이다.',
  init: function (api) {
    var id = 'mj-remnant-life-', T, PC = 3.086e16, YR = 3.156e7, MS = 1.99e30, MH = 1.674e-27, KB = 1.381e-23, st = { e: 0.8, n: 3, m: 4, fit: true }, lt = 3.5, auto = false, V = 2e5;
    function model(t) {   // t 는 년 → R(m), v(m/s)
      var rho = 1.4 * MH * st.n * 1e6, E = st.e * 1e44, s = t * YR, vf = Math.sqrt(2 * E / (st.m * MS)), A = 1.15 * Math.pow(E / rho, 0.2);
      var tr = Math.pow(0.4 * A / V, 5 / 3), t1 = Math.pow(A / vf, 5 / 3), r, v, k, tm = Math.pow(3 * st.m * MS / (4 * Math.PI * rho), 1 / 3) / vf;
      if (s >= tr) { r = A * Math.pow(tr, 0.4) * Math.pow(s / tr, 2 / 7); v = 2 / 7 * r / s; k = 2; }
      else if (s >= t1) { r = A * Math.pow(s, 0.4); v = 0.4 * r / s; k = 1; }
      else { r = vf * s; v = vf; k = 0; }
      return { r: r, v: v, k: k, mid: k === 0 && s >= tm, tm: tm / YR, t1: t1 / YR, tr: tr / YR, T2: 3 / 16 * 0.61 * MH * v * v / KB, ms: 4 / 3 * Math.PI * r * r * r * rho / MS };
    }
    var NAME = ['자유 팽창', '세도프–테일러 단계', '눈삽 단계'];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.15 : 0.62; }, label: '왼쪽은 잔해의 단면, 오른쪽은 반지름–나이와 속도–나이의 로그 그래프' }), ctx = cv.ctx;
    var r0 = api.readout('단계 '), r1 = api.readout('반지름 '), r2 = api.readout('충격파의 속도 '), r3 = api.readout('뒤쪽의 온도 '), r4 = api.readout('쓸어 담은 질량 '), r5 = api.readout('자유 팽창이 끝나는 때 ');
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = o.h || T.figPanel; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function disc(x, y, r, fill, c, w) { ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (c) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); } }
    function sup(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (k) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+k]; }); }
    function p3(v) { return String(Number(v.toPrecision(v < 10 ? 2 : 3))); }
    function year(t) { return t >= 1e4 ? Number((t / 1e4).toPrecision(2)) + '만 년' : Math.round(Number(t.toPrecision(2))) + '년'; }
    function nice(v) { var u = Math.pow(10, Math.floor(Math.log10(v))); return (v / u >= 5 ? 5 : v / u >= 2 ? 2 : 1) * u; }
    function section(x0, y0, x1, y1, m) {
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - 8, half = Math.min(x1 - x0, y1 - y0 - 40) / 2 - 6, R = m.r / PC, far = model(1e6).r / PC * 1.05, full = st.fit ? R * 1.3 : far, px = half / full, r = R * px, i, a, b, q;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      // 둘레 기체: 촘촘함은 밀도의 로그로(모식)
      q = Math.round(13 - 3 * (Math.log10(st.n) + 2) / 1.4); ctx.fillStyle = T.figBlue;
      for (a = x0 + 4; a < x1; a += q) for (b = y0 + 4, i = 0; b < y1; b += q, i++) { ctx.beginPath(); ctx.arc(a + (i % 2 ? q / 2 : 0), b, 1, 0, 7); ctx.fill(); }
      var th = m.k === 2 ? Math.max(2.5, r / 45) : Math.max(1.5, r / 12);
      disc(cx, cy, r, m.k === 2 ? T.figViolet : T.figAmber, T.figInk, 1);
      disc(cx, cy, r - th, m.k === 0 ? T.figSoftAmber : T.figSoftRed, null);
      if (m.k === 0) for (i = 0; i < 12; i++) { a = i * Math.PI / 6; seg(cx + r * 0.2 * Math.cos(a), cy + r * 0.2 * Math.sin(a), cx + (r - th) * 0.85 * Math.cos(a), cy + (r - th) * 0.85 * Math.sin(a), T.figAmber, 1.3, [5, 3]); }
      if (r > 46) { text(m.k === 0 ? '튀어나온 물질' : '뜨거운 기체', cx, cy + 4, { a: 'center', b: true, halo: true, h: m.k === 0 ? T.figSoftAmber : T.figSoftRed }); }
      ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      text(m.k === 2 ? '껍질: 식어서 얇고 짙다' : m.k === 1 ? '껍질: 쓸어 담은 기체(약 R/12)' : m.mid ? '쓸어 담은 것이 더 많아졌다' : '아직 쓸어 담은 것이 적다', x0 + 8, y0 + 18, { halo: true, h: T.figSoftBlue });
      var bar = st.fit ? nice(full * 0.7) : 10, L = bar * px; ctx.fillStyle = T.figPanel; ctx.fillRect(x0 + 6, y1 - 34, L + 20 < 74 ? 74 : L + 20, 28);
      seg(x0 + 16, y1 - 12, x0 + 16 + L, y1 - 12, T.figInk, 3); text(Number(bar.toPrecision(1)) + ' pc', x0 + 16, y1 - 19, { z: 12, b: true });
    }
    function plot(x0, y0, x1, y1, title, lo, hi, ticks, key, m) {
      var X = function (l) { return x0 + (l - 2) / 4 * (x1 - x0); }, Y = function (v) { return y1 - (Math.log10(v) - lo) / (hi - lo) * (y1 - y0); }, f = key === 'r' ? 1 / PC : 1e-3, i, l, a, q = null;
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      for (i = 2; i <= 6; i++) { seg(X(i), y0, X(i), y1, T.rule, 1); text('10' + sup(i), X(i), y1 + 15, { a: 'center', c: T.figMuted }); }
      ticks.forEach(function (v) { seg(x0, Y(v), x1, Y(v), T.rule, 1); text(v >= 1000 || v < 1 ? '10' + sup(Math.round(Math.log10(v))) : String(v), x0 - 6, Y(v) + 4, { a: 'right', c: T.figMuted }); });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      [m.tm, m.t1, m.tr].forEach(function (t) { l = Math.log10(t); if (l > 2 && l < 6) seg(X(l), y0, X(l), y1, T.figMuted, 1.2, [4, 4]); });
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.6; ctx.beginPath();
      for (i = 0; i <= 400; i++) { l = 2 + i / 100; a = model(Math.pow(10, l)); if (q === null || (key === 'v' && a.k !== q)) ctx.moveTo(X(l), Y(a[key] * f)); else ctx.lineTo(X(l), Y(a[key] * f)); q = a.k; }
      ctx.stroke(); disc(X(lt), Y(m[key] * f), 6, T.figRed, T.figInk, 1.5); text(title, x0 - 34, y0 - 8, { b: true });
      if (key === 'r') {
        var b = [100, m.tm, m.t1, m.tr, m.tr, 1e6].map(function (t) { return Math.min(6, Math.max(2, Math.log10(t))); });
        ['자유', '세도프', '눈삽'].forEach(function (s, j) { if (X(b[2 * j + 1]) - X(b[2 * j]) > 34) text(s, (X(b[2 * j]) + X(b[2 * j + 1])) / 2, y1 - 8, { a: 'center', c: T.figMuted, halo: true }); });
      }
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, m = model(Math.pow(10, lt)), y; ctx.clearRect(0, 0, w, h);
      var RT = [1, 10, 100], VT = [1, 10, 100, 1000, 10000];
      if (w < 560) { y = h * 0.4; section(4, 4, w - 4, y, m); plot(44, y + 34, w - 12, y + (h - y) / 2 - 12, '반지름 (pc)', -1, 2.5, RT, 'r', m); plot(44, y + (h - y) / 2 + 30, w - 12, h - 38, '충격파의 속도 (km/s)', 0, 4.5, VT, 'v', m); text('나이 (년)', (44 + w) / 2, h - 6, { a: 'center' }); }
      else { section(4, 8, w * 0.46, h - 8, m); plot(w * 0.46 + 54, 26, w - 14, h / 2 - 18, '반지름 (pc)', -1, 2.5, RT, 'r', m); plot(w * 0.46 + 54, h / 2 + 30, w - 14, h - 40, '충격파의 속도 (km/s)', 0, 4.5, VT, 'v', m); text('나이 (년)', (w * 1.46 + 40) / 2, h - 8, { a: 'center' }); }
      r0.set((m.mid ? '자유 팽창에서 세도프–테일러로 넘어가는 중' : NAME[m.k]) + (m.v < 1e4 ? ' — 둘레의 흔들림에 섞여 간다' : '')); r1.set(p3(m.r / PC) + ' pc'); r2.set(p3(m.v / 1e3) + ' km/s');
      var ex = Math.floor(Math.log10(m.T2)); r3.set(m.k === 2 ? '식는다(단열의 식을 쓸 수 없다)' : (m.T2 / Math.pow(10, ex)).toFixed(1) + '×10' + sup(ex) + ' K'); r4.set((m.ms < 1000 ? p3(m.ms) : String(Number(m.ms.toPrecision(2)))) + ' M⊙'); r5.set('약 ' + year(m.tm) + '(쓸어 담은 질량 = 튀어나온 질량)');
    }
    var loop = api.loop(function (dt) { lt = Math.min(6, lt + dt * 0.4); auto = true; sT.set(lt); auto = false; if (lt >= 6) { loop.pause(); bP.textContent = '재생'; } draw(); });
    loop.pause();
    api.slider({ id: id + 'e', label: '폭발의 운동 에너지', min: 0.3, max: 3, step: 0.05, value: st.e, format: function (v) { return v.toFixed(2) + '×10⁴⁴ J'; }, onInput: function (v) { st.e = v; draw(); } });
    api.slider({ id: id + 'n', label: '둘레의 밀도', min: -2, max: 2, step: 0.0005, value: Math.log10(st.n), format: function (v) { return Number(Math.pow(10, v).toPrecision(2)) + ' cm⁻³'; }, onInput: function (v) { st.n = Number(Math.pow(10, v).toPrecision(2)); draw(); } });
    api.slider({ id: id + 'm', label: '튀어나온 질량', min: 1, max: 15, step: 0.5, value: st.m, format: function (v) { return v + ' M⊙'; }, onInput: function (v) { st.m = v; draw(); } });
    var sT = api.slider({ id: id + 't', label: '나이', min: 2, max: 6, step: 0.0005, value: lt, format: function (v) { return year(Math.pow(10, v)); }, onInput: function (v) { if (!auto) { lt = v; loop.pause(); bP.textContent = '재생'; draw(); } } });
    var bP = api.button('재생', function () {
      if (bP.textContent === '멈춤') { loop.pause(); bP.textContent = '재생'; return; }
      if (api.reduced) { lt = lt >= 6 ? 2 : Math.min(6, lt + 0.5); auto = true; sT.set(lt); auto = false; draw(); return; }
      if (lt >= 6) lt = 2; bP.textContent = '멈춤'; loop.play();
    }, { primary: true });
    var bF = api.button('단면의 눈금: 잔해에 맞춤', function () { st.fit = !st.fit; bF.textContent = st.fit ? '단면의 눈금: 잔해에 맞춤' : '단면의 눈금: 고정(10 pc 자)'; draw(); });
    api.onResize(draw); draw();
  }
});
