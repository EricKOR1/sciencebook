/* 천문·천체물리학 1 ⑪: 노출 시간 계산기
   S/N = N⋆t / √(N⋆t + N_sky Ω t + n_pix N_dark t + n·n_pix σ_R²),  N⋆ = η·8.8e9·10^(−0.4m)·πD²/4 × (원 안의 몫 1 − e^(−r²/2s²)) */
Sims.register('mj-exposure-time-calculator', {
  title: '노출 시간 계산기 — 어느 잡음이 이기는가',
  caption: '노출 시간을 늘리며 별이 하늘에서 떠오르는 것을 보자. 막대에서 읽기 잡음이 이기는 동안 S/N 은 시간에 비례하고, 별이나 하늘의 광자가 이기면 제곱근으로 눕는다. 노출을 여러 장으로 나누면 읽기 잡음만 늘어난다. 원을 줄이면 하늘이 덜 들어오지만 별빛도 흘린다. 회절 한계로 바꾸면 카메라도 상에 맞추어 화소를 반치 전폭의 절반, 원의 반지름을 반치 전폭의 1.5배로 한다. 작은 구경에서 시상이 회절 한계보다 작으면 회절 한계를 상의 크기로 쓴다. 별의 상은 정규 분포로, η = 0.40, 암전류 0.010 전자/(초·화소), V 띠로 놓았다. 화소의 포화와 플랫의 오차, 우주선의 흔적은 넣지 않았다.',
  init: function (api) {
    var id = 'mj-exposure-time-calculator-', st = { m: 18, D: 1, see: 0.8, sky: 20, R: 5, t: 30, n: 1, r: 1.5, dif: false, seed: 7 }, T, N = 41, DARK = 0.01;
    function geo() { var q = 1.03 * 0.55e-6 / st.D * 206265, f = st.dif ? q : Math.max(st.see, q); return { f: f, s: f / 2.3548, r: st.dif ? 1.5 * f : st.r, px: st.dif ? f / 2 : 0.5 }; }
    function calc(t) {
      var g = geo(), k = 0.4 * 8.8e9 * Math.PI * st.D * st.D / 4, om = Math.PI * g.r * g.r, np = om / g.px / g.px, fr = 1 - Math.exp(-g.r * g.r / 2 / g.s / g.s);
      var o = { g: g, fr: fr, full: k * Math.pow(10, -0.4 * st.m) * t, skyA: k * Math.pow(10, -0.4 * st.sky) * t, np: np };
      o.star = o.full * fr; o.sky = o.skyA * om; o.dark = np * DARK * t; o.read = st.n * np * st.R * st.R; o.sn = o.star / Math.sqrt(o.star + o.sky + o.dark + o.read); return o;
    }
    function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
    function erf(x) { var z = Math.abs(x), t = 1 / (1 + 0.3275911 * z), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z); return x < 0 ? -y : y; }
    function gauss(u) { return Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()); }
    function pois(l, u) { if (l > 40) return Math.max(0, Math.round(l + Math.sqrt(l) * gauss(u))); var L = Math.exp(-l), k = 0, p = u(); while (p > L) { k++; p *= u(); } return k; }
    function image(o) {
      var u = rng(st.seed * 7919), g = o.g, e = [], out = [], i, j, bg = (o.skyA * g.px * g.px) + DARK * st.t;
      for (i = 0; i <= N; i++) e.push(erf((i - N / 2) * g.px / g.s / Math.SQRT2));
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) out.push(pois(o.full * (e[i + 1] - e[i]) * (e[j + 1] - e[j]) / 4 + bg, u) + Math.sqrt(st.n) * st.R * gauss(u) - bg);
      return { v: out, sd: Math.sqrt(bg + st.n * st.R * st.R), pk: o.full * Math.pow((e[21] - e[20]) / 2, 2) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.56; }, label: '별의 모의 영상, 신호 대 잡음비와 노출 시간의 그래프, 네 잡음의 분산 몫을 나타낸 막대' }), ctx = cv.ctx;
    var rS = api.readout('S/N '), rM = api.readout('등급의 불확도 '), rF = api.readout('원 안에 든 별빛 '), rG = api.readout('상의 반치 전폭 '), rP = api.readout('원 안의 화소 '), rW = api.readout('가장 큰 잡음 ');
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPanel; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function sig(v) { return v >= 1000 ? String(+v.toPrecision(3)) : v >= 99.95 ? v.toFixed(0) : v >= 0.1 ? v.toFixed(1) : v.toPrecision(2); }
    function ang(v) { return v >= 0.1 ? v.toFixed(2) + '″' : v.toFixed(3) + '″'; }
    function sup(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (k) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+k]; }); }
    function dec(e) { return e >= 0 && e <= 2 ? String(Math.pow(10, e)) : '10' + sup(e); }
    function sky(o, x, y, S) {
      var im = image(o), c = S / N, lo = -2.5 * im.sd, hi = Math.max(6 * im.sd, im.pk), i;
      for (i = 0; i < N * N; i++) { var q = Math.max(0, Math.min(1, (im.v[i] - lo) / (hi - lo))); q = Math.round(255 * Math.sqrt(q)); ctx.fillStyle = 'rgb(' + q + ',' + q + ',' + q + ')'; ctx.fillRect(x + (i % N) * c, y + Math.floor(i / N) * c, c + 0.6, c + 0.6); }
      ctx.strokeStyle = '#ffb000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + S / 2, y + S / 2, o.g.r / o.g.px * c, 0, 7); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, S, S);
      text('모의 영상 (41 × 41 화소)', x, y - 9, { b: true }); text('원: 재는 곳 · 한 변 ' + (N * o.g.px >= 1 ? (N * o.g.px).toFixed(1) : (N * o.g.px).toFixed(2)) + '″', x, y + S + 17, { c: T.figMuted });
    }
    function graph(o, x0, y0, x1, y1) {
      var X = function (t) { return x0 + Math.log10(t) / 5 * (x1 - x0); }, Y = function (v) { return y1 - (Math.log10(v) + 1) / 7 * (y1 - y0); }, i;
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      for (i = 0; i <= 5; i++) { seg(X(Math.pow(10, i)), y0, X(Math.pow(10, i)), y1, T.figLine, 0.5, [2, 3]); text(dec(i), X(Math.pow(10, i)), y1 + 16, { a: 'center', c: T.figMuted }); }
      for (i = -1; i <= 6; i++) { seg(x0, Y(Math.pow(10, i)), x1, Y(Math.pow(10, i)), T.figLine, 0.5, [2, 3]); text(i === -1 ? '0.1' : dec(i), x0 - 6, Y(Math.pow(10, i)) + 4, { a: 'right', c: T.figMuted }); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      seg(x0, Y(5), x1, Y(5), T.figInk, 1.2, [6, 5]); text('S/N = 5', x1 - 6, Y(5) + 15, { a: 'right', halo: true });
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      for (i = 0; i <= 120; i++) { var t = Math.pow(10, i / 24), v = calc(t).sn; if (i) ctx.lineTo(X(t), Y(v)); else ctx.moveTo(X(t), Y(v)); } ctx.stroke(); ctx.restore();
      if (o.sn >= 0.1) { ctx.beginPath(); ctx.arc(X(st.t), Y(o.sn), 6, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke(); }
      else text('지금의 점은 그래프 아래(S/N 0.1 미만)', X(Math.min(st.t, 300)) + 5, y1 - 8, { halo: true });
      text('S/N (로그 눈금)', x0 + 4, y0 - 8, { b: true }); text('노출 시간 (초, 로그 눈금)', (x0 + x1) / 2, y1 + 32, { a: 'center' });
    }
    function bar(o, x0, y, x1, nar) {
      var L = [['별', o.star, T.figAmber], ['하늘', o.sky, T.figBlue], ['암전류', o.dark, T.figViolet], ['읽기', o.read, T.figTeal]], s = o.star + o.sky + o.dark + o.read, h = 15;
      text('분산의 몫', x0, y, { b: true });
      var x2 = x0 + 46, x3 = x1 - 50;
      L.forEach(function (b, i) { var yy = y + 9 + i * 20; text(b[0], x0, yy + 12); ctx.fillStyle = T.figPanel; ctx.fillRect(x2, yy, x3 - x2, h); ctx.fillStyle = b[2]; ctx.fillRect(x2, yy, (x3 - x2) * b[1] / s, h); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x2, yy, x3 - x2, h); var p = 100 * b[1] / s; text(p > 0 && p < 0.1 ? '<0.1 %' : p.toFixed(1) + ' %', x1, yy + 12, { a: 'right' }); });
      return L.reduce(function (a, b) { return b[1] > a[1] ? b : a; })[0];
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, o = calc(st.t), win; ctx.clearRect(0, 0, w, h);
      if (nar) { var S = Math.min(w - 60, h * 0.36); sky(o, (w - S) / 2, 22, S); var y0 = S + 72; graph(o, 38, y0, w - 14, h - 150); win = bar(o, 4, h - 92, w - 4, true); }
      else { var S2 = Math.min(w * 0.38, h - 170); sky(o, 4, 24, S2); win = bar(o, 4, S2 + 72, Math.max(S2, w * 0.38) + 4); graph(o, w * 0.38 + 56, 24, w - 10, h - 42); }
      rS.set(o.sn < 0.1 ? '0.1 미만' : sig(o.sn)); rM.set(o.sn >= 3 ? (1.086 / o.sn < 0.001 ? '0.001 등급 미만' : (1.086 / o.sn).toFixed(3) + ' 등급') : '찾아내지 못함');
      rF.set((100 * o.fr).toFixed(1) + ' %'); rG.set(ang(o.g.f)); rP.set(o.np.toFixed(1) + '개'); rW.set(win === '별' ? '별의 광자' : win === '하늘' ? '하늘의 광자' : win === '읽기' ? '읽기 잡음' : win);
      sSee.input.disabled = sR.input.disabled = st.dif;
    }
    function tf(v) { var t = Math.round(Math.pow(10, v)); return (t < 1e4 ? t : +t.toPrecision(3)) + '초'; }
    var sSee, sR, ready = false, go = function () { if (ready) draw(); };
    api.slider({ id: id + 'm', label: '별의 등급 m_V', min: 12, max: 28, step: 0.1, value: st.m, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.m = v; go(); } });
    api.slider({ id: id + 'd', label: '구경', min: -0.69897, max: 1, step: 'any', value: 0, format: function (v) { return Math.pow(10, v).toFixed(2) + ' m'; }, onInput: function (v) { st.D = Math.pow(10, v); go(); } });
    api.slider({ id: id + 't', label: '전체 노출 시간', min: 0, max: 5, step: 'any', value: Math.log10(st.t), format: tf, onInput: function (v) { st.t = Math.round(Math.pow(10, v)); go(); } });
    api.slider({ id: id + 'n', label: '나눈 장수', min: 1, max: 200, step: 1, value: st.n, format: function (v) { return v + '장'; }, onInput: function (v) { st.n = v; go(); } });
    api.slider({ id: id + 'k', label: '하늘 밝기(클수록 어둡다)', min: 18, max: 22.5, step: 0.1, value: st.sky, format: function (v) { return v.toFixed(1) + ' 등급/초각²'; }, onInput: function (v) { st.sky = v; go(); } });
    api.slider({ id: id + 'z', label: '읽기 잡음', min: 0, max: 15, step: 0.5, value: st.R, format: function (v) { return v + ' 전자'; }, onInput: function (v) { st.R = v; go(); } });
    sSee = api.slider({ id: id + 's', label: '시상(반치 전폭)', min: 0.4, max: 2, step: 0.05, value: st.see, format: function (v) { return v.toFixed(2) + '″'; }, onInput: function (v) { st.see = v; go(); } });
    sR = api.slider({ id: id + 'r', label: '재는 원의 반지름', min: 0.3, max: 4, step: 0.05, value: st.r, format: function (v) { return v.toFixed(2) + '″'; }, onInput: function (v) { st.r = v; go(); } });
    var g = api.group(), bd = api.button('상의 크기: 시상', function () { st.dif = !st.dif; bd.textContent = st.dif ? '상의 크기: 회절 한계' : '상의 크기: 시상'; draw(); }, { parent: g });
    api.button('다시 찍기', function () { st.seed++; draw(); }, { parent: g });
    ready = true; api.onResize(draw); draw();
  }
});
