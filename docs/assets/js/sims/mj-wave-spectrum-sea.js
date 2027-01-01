/* 해양학 5 ⑥: 파랑 스펙트럼에서 무작위 위상으로 바다를 만들고, 기록에서 파고를 세어 견준다 */
Sims.register('mj-wave-spectrum-sea', {
  title: '스펙트럼으로 바다 만들기 — 같은 스펙트럼, 다른 기록',
  caption: '유의 파고와 최고점 주기를 정하면 위 칸의 스펙트럼이 정해지고, 성분마다 위상을 무작위로 뽑아 3시간의 해면 기록을 만든다. 「위상 다시 뽑기」를 거듭 눌러 위 3분의 1 의 평균과 최대 파고 가운데 어느 쪽이 크게 흔들리는지 보자. 너울을 켜면 봉우리가 둘인 바다가 된다. 이론 곡선은 레일리 분포 P(H > H₁) = exp[−2(H₁/Hs)²] 이다. 풍랑은 피어슨–모스코위츠 꼴(최고점 진동수의 5배까지), 너울은 좁은 종 모양으로 두었고 한 지점의 선형 파만 더했다(부서짐·방향·비선형은 없다). 그래서 짧은 주기에 큰 파고를 고르면 실제로는 부서져 있을 수 없는 바다가 된다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var N = 32768, DUR = 10800, DF = 1 / DUR, DT = DUR / N;
    var st = { Hs: 2.6, Tp: 9, swell: false, Hw: 1.2, Tw: 14, theory: false, seed: 5 };
    var R = null, eta = null, heights = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.86; }, label: '위에서부터 파랑 스펙트럼, 해면 기록 5분, 3시간 기록의 파고 히스토그램' });
    var ctx = cv.ctx;
    var rM = api.readout('스펙트럼의 넓이 m₀'), rH = api.readout('4√m₀'), rN = api.readout('3시간의 파의 수'), rT = api.readout('평균 주기'),
      r3 = api.readout('기록에서 센 위 3분의 1 평균'), rX = api.readout('기록의 최대 파고'), rP = api.readout('4√m₀ 를 넘는 몫');

    function wind(f) { if (f <= 0) return 0; var fp = 1 / st.Tp; if (f > 5 * fp) return 0; var q = fp / f; return 5 / 16 * st.Hs * st.Hs * Math.pow(fp, 4) * Math.pow(f, -5) * Math.exp(-1.25 * q * q * q * q); }
    function swell(f) { if (!st.swell) return 0; var fp = 1 / st.Tw, s = 0.08 * fp, z = (f - fp) / s; return Math.abs(z) > 5 ? 0 : st.Hw * st.Hw / 16 / (s * Math.sqrt(2 * Math.PI)) * Math.exp(-z * z / 2); }
    function S(f) { return wind(f) + swell(f); }
    function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    function fft(re, im) {            // 제자리 기수-2 변환, 지수의 부호 +
      var n = re.length, i, j = 0, k, len;
      for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
      for (len = 2; len <= n; len <<= 1) {
        var h = len / 2, cs = new Float64Array(h), sn = new Float64Array(h);
        for (k = 0; k < h; k++) { cs[k] = Math.cos(2 * Math.PI * k / len); sn[k] = Math.sin(2 * Math.PI * k / len); }
        for (i = 0; i < n; i += len) for (k = 0; k < h; k++) {
          var a = i + k, b = a + h, xr = re[b] * cs[k] - im[b] * sn[k], xi = re[b] * sn[k] + im[b] * cs[k];
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        }
      }
    }
    function synth() {
      var re = new Float64Array(N), im = new Float64Array(N), rand = rng(st.seed), m0 = 0;
      for (var n = 1; n < N / 2; n++) {
        var ph = 2 * Math.PI * rand(), v = S(n * DF) * DF;
        if (v > 0) { var a = Math.sqrt(2 * v); re[n] = a * Math.cos(ph); im[n] = a * Math.sin(ph); m0 += v; }
      }
      fft(re, im); eta = re;
      // 영점 상향 교차로 파를 나눈다
      heights = []; var start = -1, hi = 0, lo = 0, t0 = 0, t1 = 0;
      for (var i = 1; i < N; i++) {
        if (eta[i - 1] < 0 && eta[i] >= 0) {
          var tc = (i - 1 + eta[i - 1] / (eta[i - 1] - eta[i])) * DT;
          if (start >= 0) heights.push(hi - lo); else t0 = tc;
          t1 = tc; start = i; hi = eta[i]; lo = 0;
        } else if (start >= 0) { if (eta[i] > hi) hi = eta[i]; if (eta[i] < lo) lo = eta[i]; }
      }
      var s = heights.slice().sort(function (a, b) { return b - a; }), k3 = Math.max(1, Math.floor(s.length / 3)), sum = 0;
      for (i = 0; i < k3; i++) sum += s[i];
      var Hs = 4 * Math.sqrt(m0);
      R = { m0: m0, Hs: Hs, n: s.length, Tz: (t1 - t0) / s.length, H3: sum / k3, Hx: s[0], over: s.filter(function (h) { return h > Hs; }).length / s.length };
      rM.set(R.m0.toFixed(3) + ' m²'); rH.set(R.Hs.toFixed(2) + ' m'); rN.set(R.n + '개'); rT.set(R.Tz.toFixed(1) + ' s');
      r3.set(R.H3.toFixed(2) + ' m'); rX.set(R.Hx.toFixed(2) + ' m'); rP.set((R.over * 100).toFixed(1) + ' %');
    }
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p; }
    function frame(T, L, Tp, Rr, B, title) {
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillRect(L, Tp, Rr - L, B - Tp); ctx.strokeRect(L, Tp, Rr - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(title, L, Tp - 7);
    }
    function tickY(T, L, Rr, y, s) { ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(Rr, y); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(s, L - 5, y + 4); }
    function fx(v) { return String(+v.toFixed(4)); }
    function draw() {
      if (!R) return;
      var T = api.tokens(), w = cv.w, h = cv.h, L = 50, Rr = w - 12, small = '11px ' + T.fontBody, i, v;
      ctx.clearRect(0, 0, w, h);
      var H1 = [24, h * 0.30 - 20], H2 = [h * 0.30 + 46, h * 0.62 - 22], H3 = [h * 0.62 + 44, h - 42];
      // ① 스펙트럼
      var fM = 0.5, mx = 0, F = [];
      for (i = 0; i <= 500; i++) { v = S(fM * i / 500); F.push(v); if (v > mx) mx = v; }
      var step = nice(mx / 3), top = mx * 1.12, B = H1[1], Tp = H1[0];
      frame(T, L, Tp, Rr, B, '스펙트럼 S(f) (m²/Hz)'); ctx.font = small;
      for (v = 0; v <= top; v += step) tickY(T, L, Rr, B - v / top * (B - Tp), fx(v));
      ctx.textAlign = 'center';
      for (i = 0; i <= 5; i++) ctx.fillText((i / 10).toFixed(1), L + (Rr - L) * i / 5, B + 14);
      ctx.fillStyle = T.figInk; ctx.fillText('진동수 f (Hz)', (L + Rr) / 2, B + 28);
      ctx.beginPath(); ctx.moveTo(L, B); F.forEach(function (q, j) { ctx.lineTo(L + (Rr - L) * j / 500, B - q / top * (B - Tp)); }); ctx.lineTo(Rr, B); ctx.closePath(); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.stroke();
      if (st.swell) {
        ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
        var xs = L + (Rr - L) / st.Tw / fM, xw = L + (Rr - L) / st.Tp / fM;
        if (Math.abs(xs - xw) > 40) { ctx.textAlign = xs < xw ? 'right' : 'left'; ctx.fillText('너울', xs + (xs < xw ? -6 : 6), Tp + 14); ctx.textAlign = xs < xw ? 'left' : 'right'; ctx.fillText('풍랑', xw + (xs < xw ? 10 : -10), B - Math.min(S(1 / st.Tp) / top, 0.85) * (B - Tp) - 4); }
      }
      // ② 해면 기록 5분
      var n5 = Math.round(300 / DT), am = 0; for (i = 0; i <= n5; i++) am = Math.max(am, Math.abs(eta[i]));
      var st2 = nice(am / 1.6); var yr = Math.max(am * 1.12, st2 * 1.05), mid = (H2[0] + H2[1]) / 2, hh = (H2[1] - H2[0]) / 2;
      frame(T, L, H2[0], Rr, H2[1], '해면 기록 — 처음 5분, η (m)'); ctx.font = small;
      [-st2, 0, st2].forEach(function (q) { tickY(T, L, Rr, mid - q / yr * hh, fx(q).replace('-', '−')); });
      ctx.textAlign = 'center'; for (i = 0; i <= 5; i++) ctx.fillText(String(i), L + (Rr - L) * i / 5, H2[1] + 14);
      ctx.fillStyle = T.figInk; ctx.fillText('시간 (분)', (L + Rr) / 2, H2[1] + 28);
      ctx.beginPath(); for (i = 0; i <= n5; i++) { var X = L + (Rr - L) * i / n5, Y = mid - eta[i] / yr * hh; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.5; ctx.stroke();
      // ③ 히스토그램
      var nb = 24, bw = R.Hs * 2.4 / nb, cnt = []; for (i = 0; i < nb; i++) cnt.push(0);
      heights.forEach(function (q) { var b = Math.floor(q / bw); if (b < nb) cnt[b]++; });
      var mc = Math.max.apply(null, cnt), tp = Math.max(mc, R.n * 0.1214) * 1.18, s3 = nice(mc / 3);
      B = H3[1]; Tp = H3[0]; var xh = function (q) { return L + (Rr - L) * q / (bw * nb); }, yh = function (q) { return B - q / tp * (B - Tp); };
      frame(T, L, Tp, Rr, B, '3시간 기록의 파고 히스토그램 (개)'); ctx.font = small;
      for (v = 0; v <= tp; v += s3) tickY(T, L, Rr, yh(v), fx(v));
      var sx = nice(bw * nb / 6); ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; for (v = 0; v <= bw * nb; v += sx) ctx.fillText(fx(v), xh(v), B + 14);
      ctx.fillStyle = T.figInk; ctx.fillText('파고 H (m)', (L + Rr) / 2, B + 29);
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1;
      cnt.forEach(function (c, j) { if (c) { ctx.fillRect(xh(j * bw), yh(c), xh(bw) - L, B - yh(c)); ctx.strokeRect(xh(j * bw), yh(c), xh(bw) - L, B - yh(c)); } });
      function mark(q, label, dy) { var x = xh(q); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, B); ctx.lineTo(x, Tp + dy - 8); ctx.stroke(); var r = x > (L + Rr) * 0.56; ctx.textAlign = r ? 'right' : 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.fillText(label, x + (r ? -6 : 6), Tp + dy); }
      mark(R.H3, '위 3분의 1 평균', 16); mark(Math.min(R.Hx, bw * nb), '최대', 52);
      if (st.theory) {
        ctx.beginPath(); for (i = 0; i <= 120; i++) { var x0 = 2.4 * i / 120, p = R.n * 4 * x0 * Math.exp(-2 * x0 * x0) * bw / R.Hs; if (i) ctx.lineTo(xh(x0 * R.Hs), yh(p)); else ctx.moveTo(xh(0), yh(p)); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('파선: 레일리 분포', Rr - 8, Tp + 34);
      }
    }
    var ready = false, timer = 0;
    function update() { if (!ready) return; clearTimeout(timer); timer = setTimeout(function () { synth(); draw(); }, 25); }
    var m = function (v) { return v.toFixed(1) + ' m'; }, s = function (v) { return v.toFixed(1) + ' s'; };
    api.slider({ id: 'mj-wave-spectrum-sea-hs', label: '풍랑의 유의 파고 Hs', min: 0.5, max: 8, step: 0.1, value: st.Hs, format: m, onInput: function (v) { st.Hs = v; update(); } });
    api.slider({ id: 'mj-wave-spectrum-sea-tp', label: '풍랑의 최고점 주기 Tp', min: 5, max: 18, step: 0.5, value: st.Tp, format: s, onInput: function (v) { st.Tp = v; update(); } });
    var a = api.slider({ id: 'mj-wave-spectrum-sea-hw', label: '너울의 유의 파고', min: 0.5, max: 4, step: 0.1, value: st.Hw, format: m, onInput: function (v) { st.Hw = v; update(); } });
    var b = api.slider({ id: 'mj-wave-spectrum-sea-tw', label: '너울의 최고점 주기', min: 10, max: 18, step: 0.5, value: st.Tw, format: s, onInput: function (v) { st.Tw = v; update(); } });
    a.input.disabled = b.input.disabled = true;
    var gr = api.group();
    api.button('위상 다시 뽑기', function () { st.seed = (Math.imul(st.seed, 1103515245) + 12345) >>> 0; update(); }, { primary: true, parent: gr });
    api.button('너울 더하기', function (e) { st.swell = !st.swell; e.setAttribute('aria-pressed', st.swell ? 'true' : 'false'); a.input.disabled = b.input.disabled = !st.swell; update(); }, { toggle: true, parent: gr });
    api.button('레일리 분포 겹치기', function (e) { st.theory = !st.theory; e.setAttribute('aria-pressed', st.theory ? 'true' : 'false'); draw(); }, { toggle: true, parent: gr });
    api.onResize(draw); ready = true; synth(); draw();
  },
});
