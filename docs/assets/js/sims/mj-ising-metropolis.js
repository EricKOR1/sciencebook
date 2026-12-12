/* tstat-7 ⑩ 2차원 이징 모형의 메트로폴리스 시늉내기.
   정사각 격자(주기 경계), 받아들임 확률 min(1, e^(−ΔE/k_BT)), ΔE = 2s_i(JΣs_j + h). J = k_B = 1 단위.
   요동에서 C/Nk_B = N(⟨e²⟩ − ⟨e⟩²)/T², χJ = N(⟨m²⟩ − ⟨|m|⟩²)/T (e = E/N). */
(function () {
  // ── 계산 핵심(검산 스크립트가 node 에서 그대로 불러 쓴다)
  function makeLattice(L) { return new Int8Array(L * L); }
  function fill(s, mode, rnd) { for (var i = 0; i < s.length; i++) s[i] = mode === 'up' ? 1 : (rnd() < 0.5 ? 1 : -1); }
  function acceptTable(T, h) {   // [s = +1 → 0..4 (이웃 합 −4..4 를 2 간격), s = −1 → 5..9]
    var a = new Float64Array(10);
    for (var k = 0; k < 5; k++) {
      var nb = -4 + 2 * k;
      a[k] = Math.min(1, Math.exp(-2 * (nb + h) / T));
      a[5 + k] = Math.min(1, Math.exp(2 * (nb + h) / T));
    }
    return a;
  }
  function sweep(s, L, acc, rnd) {   // N 번 무작위 자리 뒤집기 시도 = 1 MC 걸음
    var N = L * L;
    for (var n = 0; n < N; n++) {
      var i = (rnd() * N) | 0, r = (i / L) | 0, c = i - r * L;
      var nb = s[(r === 0 ? N - L + c : i - L)] + s[(r === L - 1 ? c : i + L)] + s[(c === 0 ? i + L - 1 : i - 1)] + s[(c === L - 1 ? i - L + 1 : i + 1)];
      var k = (nb + 4) >> 1;
      var p = s[i] > 0 ? acc[k] : acc[5 + k];
      if (p >= 1 || rnd() < p) s[i] = -s[i];
    }
  }
  function measure(s, L, h) {   // 스핀당 m, E/N
    var N = L * L, M = 0, E = 0;
    for (var i = 0; i < N; i++) {
      var r = (i / L) | 0, c = i - r * L;
      M += s[i];
      E -= s[i] * (s[(r === L - 1 ? c : i + L)] + s[(c === L - 1 ? i - L + 1 : i + 1)]);
    }
    return { m: M / N, e: (E - h * M) / N };
  }
  var core = { makeLattice: makeLattice, fill: fill, acceptTable: acceptTable, sweep: sweep, measure: measure };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-ising-metropolis', {
    title: '2차원 이징 모형의 메트로폴리스 시늉내기',
    caption: '정사각 격자(주기 경계)의 스핀을 하나씩 골라, 뒤집을 때의 에너지 변화 ΔE = 2s(JΣs_이웃 + h)에 대해 확률 min(1, e^(−ΔE/k_BT))로 뒤집는다. 채운 칸이 위 스핀(+1), 빈 칸이 아래 스핀(−1)이다. '
      + '온도를 낮은 쪽에서 높은 쪽으로 옮기며 덩어리의 크기와 m(t)의 출렁임을 비교해 보자. 표시선 T_c 근처에서는 온갖 크기의 덩어리가 생기고 m(t)가 유난히 느리게 출렁인다(임계 느려짐). '
      + '낮은 온도에서 장 h 를 반대로 걸면 반대 방향의 덩어리가 생겨 자라며 자기화가 뒤집힌다. 누적값(⟨|m|⟩, ⟨E⟩/N, 요동에서 구한 C/Nk_B, χJ)은 온도·장·크기를 바꾸거나 초기화하면 처음 100 걸음을 버리고 새로 모은다. J = k_B = 1 단위이며, 작은 격자의 값은 무한한 격자와 다르다(유한 크기 효과).',
    init: function (api) {
      var st = { L: 64, T: 2.3, h: 0, speed: 25, run: !api.reduced };
      var s, acc, hist = [], cnt, burn, sum;
      function rnd() { return Math.random(); }
      function resetStats() { burn = 100; cnt = 0; sum = { am: 0, m2: 0, e: 0, e2: 0 }; }
      function newLattice(mode) { s = makeLattice(st.L); fill(s, mode, rnd); hist = []; resetStats(); }
      function step() {
        sweep(s, st.L, acc, rnd);
        var q = measure(s, st.L, st.h);
        hist.push(q); if (hist.length > 1000) hist.shift();
        if (burn > 0) { burn--; return; }
        cnt++; sum.am += Math.abs(q.m); sum.m2 += q.m * q.m; sum.e += q.e; sum.e2 += q.e * q.e;
      }
      function setAcc() { acc = acceptTable(st.T, st.h); }

      // ── 읽기 값
      var rNow = api.readout('지금 m, E/N = ');
      var rAvg = api.readout('⟨|m|⟩, ⟨E⟩/N = ');
      var rCX = api.readout('C/Nk_B, χJ = ');
      var rN = api.readout('모은 걸음 = ');
      // ── 조작부
      var sT = api.slider({ id: 'mj-ising-metropolis-T', label: '온도 k_BT/J', min: 1.0, max: 4.0, step: 0.01, value: st.T,
        format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { st.T = v; setAcc(); resetStats(); show(); } });
      var sH = api.slider({ id: 'mj-ising-metropolis-h', label: '외부 장 h/J', min: -0.5, max: 0.5, step: 0.01, value: st.h,
        format: function (v) { return (+v).toFixed(2).replace('-', '−'); }, onInput: function (v) { st.h = v; setAcc(); resetStats(); show(); } });
      api.slider({ id: 'mj-ising-metropolis-speed', label: '속도 (초당 MC 걸음)', min: 1, max: 100, step: 1, value: st.speed,
        format: function (v) { return String(v); }, onInput: function (v) { st.speed = v; } });
      var gL = api.group();
      var sizeBtns = [32, 64, 128].map(function (L) {
        var b = api.button(L + '×' + L, function () { st.L = L; sizeBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); newLattice('rand'); show(); }, { toggle: true, parent: gL });
        b.setAttribute('aria-pressed', L === st.L); return b;
      });
      var g1 = api.group();
      api.button('모두 위로', function () { newLattice('up'); show(); }, { parent: g1 });
      api.button('무작위', function () { newLattice('rand'); show(); }, { parent: g1 });
      var bRun = api.button(st.run ? '멈춤' : '재개', function (b) { st.run = !st.run; b.textContent = st.run ? '멈춤' : '재개'; if (st.run) loop.play(); else loop.pause(); }, { parent: g1 });
      api.button('10 걸음', function () { for (var k = 0; k < 10; k++) step(); show(); }, { parent: g1 });
      var g2 = api.group();
      function preset(T, h, mode) { st.T = T; st.h = h; sT.set(T); sH.set(h); setAcc(); newLattice(mode); if (!st.run) for (var k = 0; k < 300; k++) step(); show(); }
      api.button('낮은 온도', function () { preset(1.5, 0, 'up'); }, { parent: g2 });
      api.button('높은 온도', function () { preset(3.5, 0, 'rand'); }, { parent: g2 });
      api.button('장 뒤집기', function () { preset(1.6, -0.15, 'up'); }, { parent: g2 });

      // ── 그리기
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.56; }, label: '이징 격자와 자기화·에너지의 시간 기록' });
      var ctx = cv.ctx, off = document.createElement('canvas'), octx = off.getContext('2d'), img = null, rgbCache = {};
      function rgb(col) {
        if (rgbCache[col]) return rgbCache[col];
        var c = document.createElement('canvas'); c.width = c.height = 1; var x = c.getContext('2d');
        x.fillStyle = col; x.fillRect(0, 0, 1, 1); var d = x.getImageData(0, 0, 1, 1).data;
        return (rgbCache[col] = [d[0], d[1], d[2]]);
      }
      function txt(T, str, x, y, col, al, size) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(str, x, y); }
      function f2(v) { return v.toFixed(3).replace('-', '−'); }
      function show() {
        var q = hist.length ? hist[hist.length - 1] : measure(s, st.L, st.h);
        rNow.set(f2(q.m) + ', ' + f2(q.e));
        if (cnt > 1) {
          var N = st.L * st.L, am = sum.am / cnt, m2 = sum.m2 / cnt, e = sum.e / cnt, e2 = sum.e2 / cnt;
          rAvg.set(am.toFixed(3) + ', ' + f2(e));
          rCX.set((N * (e2 - e * e) / (st.T * st.T)).toFixed(2) + ', ' + (N * (m2 - am * am) / st.T).toFixed(1));
        } else { rAvg.set('–'); rCX.set('–'); }
        rN.set(cnt + (burn > 0 ? ' (버리는 중 ' + burn + ')' : ''));
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var side, x0, y0, G;
        if (wide) { side = Math.min(h - 16, w * 0.46); x0 = 8; y0 = (h - side) / 2; G = { x: side + 70, y: 10, w: w - side - 84, h: h - 20 }; }
        else { side = w - 16; x0 = 8; y0 = 8; G = { x: 52, y: side + 26, w: w - 66, h: h - side - 34 }; }
        drawLattice(T, x0, y0, side);
        drawGraphs(T, G);
      }
      function drawLattice(T, x0, y0, side) {
        var L = st.L;
        if (off.width !== L) { off.width = off.height = L; img = null; }
        if (!img) img = octx.createImageData(L, L);
        var up = rgb(T.figInk), dn = rgb(T.figPaper), d = img.data;
        for (var i = 0; i < L * L; i++) { var c = s[i] > 0 ? up : dn; d[4 * i] = c[0]; d[4 * i + 1] = c[1]; d[4 * i + 2] = c[2]; d[4 * i + 3] = 255; }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, x0, y0, side, side);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, side - 1, side - 1);
      }
      function series(T, R, key, lo, hi, col, label, ticks) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.stroke();
        var Y = function (v) { return R.y + R.h - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * R.h; };
        ticks.forEach(function (v) {
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); ctx.setLineDash([]);
          txt(T, String(v).replace('-', '−'), R.x - 5, Y(v) + 4, T.figMuted, 'right', 11);
        });
        ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.beginPath();
        hist.forEach(function (q, k) { var x = R.x + k / 1000 * R.w, y = Y(q[key]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        txt(T, label, R.x + 4, R.y + 12, col, 'left', 12);
      }
      function drawGraphs(T, G) {
        var gap = 30, gh = (G.h - 2 * gap - 40) / 2;
        series(T, { x: G.x, y: G.y, w: G.w, h: gh }, 'm', -1, 1, T.figBlue, '자기화 m(t)', [-1, 0, 1]);
        series(T, { x: G.x, y: G.y + gh + gap, w: G.w, h: gh }, 'e', -2.2, 0.2, T.figRed, '에너지 E(t)/N', [-2, -1, 0]);
        txt(T, '최근 1000 MC 걸음 →', G.x + G.w, G.y + 2 * gh + gap + 16, T.figMuted, 'right', 11);
        // 온도 띠: 1.0 ~ 4.0, 온사거 T_c 표시선(수치 없이)
        var y = G.y + G.h - 8, X = function (t) { return G.x + (t - 1) / 3 * G.w; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(1), y); ctx.lineTo(X(4), y); ctx.stroke();
        [1, 2, 3, 4].forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), y - 3); ctx.lineTo(X(t), y + 3); ctx.stroke(); txt(T, String(t), X(t), y + 15, T.figMuted, 'center', 11); });
        var tc = 2 / Math.log(1 + Math.SQRT2);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.setLineDash([3, 2]); ctx.beginPath(); ctx.moveTo(X(tc), y - 12); ctx.lineTo(X(tc), y + 4); ctx.stroke(); ctx.setLineDash([]);
        txt(T, 'T_c', X(tc), y - 15, T.figViolet, 'center', 12);
        ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.moveTo(X(st.T), y - 1); ctx.lineTo(X(st.T) - 6, y - 11); ctx.lineTo(X(st.T) + 6, y - 11); ctx.closePath(); ctx.fill();
        txt(T, 'k_BT/J', G.x - 6, y + 4, T.figMuted, 'right', 11);
      }

      var debt = 0;
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        debt = Math.min(debt + dt * st.speed, 8);
        var t0 = performance.now();
        while (debt >= 1 && performance.now() - t0 < 30) { step(); debt -= 1; }
        show();
      });
      setAcc(); newLattice('rand');
      if (!st.run) { loop.pause(); for (var k = 0; k < 300; k++) step(); }
      api.onResize(show);
      show();
    },
  });
})();
