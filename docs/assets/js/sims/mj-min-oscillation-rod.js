/* 미생물학 2 ⑭ 막대 세포의 Min 진동: 1차원 반응–확산 모형(세포질 MinD-ADP·MinD-ATP·MinE, 막 MinD-ATP·MinDE 다섯 변수).
   극–극 진동, 시간 평균 MinC 의 가운데 최소, 긴 세포의 여러 마디, 핵양체 가림으로 분열 후보가 좁혀지는 것을 보여 준다. */
Sims.register('mj-min-oscillation-rod', {
  title: '막대 세포 안의 Min 진동',
  caption: '세포를 길이 L 의 선분으로 보고 다섯 농도를 계산한다. 세포질의 MinD-ATP 는 막에 붙고(속도 σD + σdD·[막 MinD], 막의 MinD 가 더 끌어들인다), 막 MinD 는 세포질 MinE 를 불러 MinDE 가 되며(σE), MinE 가 ATP 가수 분해를 일으키면 둘 다 세포질로 떨어진다(σde). 떨어진 MinD-ADP 는 세포질에서 교환 속도 k 로 다시 MinD-ATP 가 된다. 세포질 확산 계수 2.5 µm²/s, 막 확산 계수 0.005 µm²/s(500 배 작게), σD = 0.025 µm/s, σdD = 0.02 µm³/s, σE = 0.093 µm³/s, σde = 0.5 /s, MinD 1000 개/µm³, 세포 반지름 0.5 µm 이며, 값은 대장균 모형 연구들에서 흔히 쓰는 크기를 1차원에 맞게 고른 것이다. 위: 막의 MinD(초록)와 MinE(빨강) — 진할수록 많다. 가운데: 시간(가로)–위치(세로) 키모그래프. 아래: 시간 평균 막 MinD(MinC 는 MinD 에 실려 다니므로 이에 비례, 최댓값 = 1)와 그 국소 최솟값 가운데 최댓값의 60 % 아래인 자리(분열 후보, ▼ — 60 % 는 설명을 위해 정한 기준이다). 「핵양체 가림」을 켜면 핵양체(보라, 약 2 µm 마다 하나) 위에 놓인 후보는 지우고(회색), 평균 MinC 가 60 % 아래이면서 핵양체가 없는 구간마다 가장 낮은 자리만 남긴다. 값을 바꾸면 처음 분포(MinD 를 모두 막에, 세포 길이 4 µm 마다 반파장 하나인 코사인 모양으로)에서 200 초를 먼저 계산해 처음의 들뜬 상태를 건너뛴다. MinE/MinD 비나 교환 속도가 알맞은 범위를 벗어나거나 세포가 너무 짧으면 이 모형에서는 진동이 멈춘다. 화면은 실제의 10 배 빠르기이다.',
  init: function (api) {
    var DX = 0.2, DT = 0.002, R = 0.5, GG = 2 / R, DC = 2.5, DM = 0.005, SD = 0.025, SDD = 0.02, SE = 0.093, SDE = 0.5, TOT = 1000;
    var SPEED = 10, WARM = 200, KYMO = 240, KSTEP = 0.5;
    var st = { L: 4, ratio: 0.35, kex: 1.0, minc: true, noc: false };
    var n, cADP, cATP, cE, m, de, lap, t, sumM, nAvg, kymo, asym, acc = 0;

    function alloc() {
      n = Math.max(6, Math.round(st.L / DX));
      cADP = new Float64Array(n); cATP = new Float64Array(n); cE = new Float64Array(n); m = new Float64Array(n); de = new Float64Array(n); lap = new Float64Array(n);
      // 처음 모양: MinD 를 모두 막에 반파장 N 개짜리 코사인(N ≈ L/4)으로 깔아 둔다 — 긴 세포도 바로 여러 마디 무늬로 자리 잡는다
      var N = Math.max(1, Math.round(st.L / 4));
      for (var i = 0; i < n; i++) { var x = n > 1 ? i / (n - 1) : 0; m[i] = TOT * R / 2 * (1 + Math.cos(Math.PI * N * x)); cE[i] = TOT * st.ratio; }
      sumM = new Float64Array(n); nAvg = 0; kymo = []; asym = []; t = 0;
    }
    function L_(u, D) {
      var k = D / (DX * DX);
      lap[0] = (u[1] - u[0]) * k; lap[n - 1] = (u[n - 2] - u[n - 1]) * k;
      for (var i = 1; i < n - 1; i++) lap[i] = (u[i + 1] - 2 * u[i] + u[i - 1]) * k;
    }
    var b = null, eb = null, rl = null;
    function step() {
      if (!b || b.length !== n) { b = new Float64Array(n); eb = new Float64Array(n); rl = new Float64Array(n); }
      var i;
      for (i = 0; i < n; i++) { b[i] = (SD + SDD * m[i]) * cATP[i]; eb[i] = SE * m[i] * cE[i]; rl[i] = SDE * de[i]; }
      L_(cADP, DC); for (i = 0; i < n; i++) cADP[i] += DT * (lap[i] - st.kex * cADP[i] + GG * rl[i]);
      L_(cATP, DC); for (i = 0; i < n; i++) cATP[i] += DT * (lap[i] + st.kex * cADP[i] - GG * b[i]);
      L_(cE, DC); for (i = 0; i < n; i++) cE[i] += DT * (lap[i] + GG * rl[i] - GG * eb[i]);
      L_(m, DM); for (i = 0; i < n; i++) m[i] += DT * (lap[i] + b[i] - eb[i]);
      L_(de, DM); for (i = 0; i < n; i++) de[i] += DT * (lap[i] + eb[i] - rl[i]);
      t += DT;
    }
    function sample() {
      var row = new Float32Array(2 * n), a = 0, q = Math.max(1, Math.floor(n / 4));
      for (var i = 0; i < n; i++) { row[i] = m[i] + de[i]; row[n + i] = de[i]; sumM[i] += m[i] + de[i]; }
      nAvg++;
      for (i = 0; i < q; i++) a += m[i] + de[i];
      asym.push([t, a / q]);   // 왼쪽 극 1/4 의 막 MinD
      if (asym.length > 2000) asym.shift();
      kymo.push(row); if (kymo.length > KYMO / KSTEP) kymo.shift();
    }
    var sinceSample = 0;
    function advance(sec, rec) {
      var k = Math.round(sec / DT), per = Math.round(KSTEP / DT);
      for (var j = 0; j < k; j++) { step(); if (rec && ++sinceSample >= per) { sinceSample = 0; sample(); } }
    }
    function restart() {
      alloc(); advance(WARM, false);
      sumM = new Float64Array(n); nAvg = 0; t = 0; sinceSample = 0;
      if (api.reduced) advance(KYMO, true);
      readouts(); draw();
      if (!api.reduced) loop.play();
    }
    function period() {
      var A = asym.slice(-Math.round(150 / KSTEP));   // 최근 150 초
      if (A.length < 60) return NaN;
      var lo = Infinity, hi = -Infinity; A.forEach(function (p) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); });
      var mean = (lo + hi) / 2;
      if (hi - lo < 0.3 * mean) return 0;   // 흔들림이 평균의 30 % 보다 작으면 진동이 아니라고 본다
      if (A.length >= 290) {   // 창의 뒤쪽 절반 진폭이 앞쪽 절반의 80 % 아래면 잦아드는 흔들림이다(이어지는 진동은 두 절반이 같다)
        var amp = function (B) { var a = Infinity, c = -Infinity; B.forEach(function (p) { a = Math.min(a, p[1]); c = Math.max(c, p[1]); }); return c - a; };
        var hf = A.length >> 1;
        if (amp(A.slice(hf)) < 0.8 * amp(A.slice(0, hf))) return -1;
      }
      var z = []; for (var i = 1; i < A.length; i++) if (A[i - 1][1] < mean && A[i][1] >= mean) z.push(A[i][0]);
      if (z.length < 2) return A.length * KSTEP >= 149 ? 0 : NaN;
      return (z[z.length - 1] - z[0]) / (z.length - 1);
    }
    function nucleoids() {   // 약 2 µm 마다 하나, 폭 1.1 µm
      var k = Math.max(1, Math.round(st.L / 2)), out = [];
      for (var i = 0; i < k; i++) { var c = (i + 0.5) * st.L / k; out.push([c - 0.55, c + 0.55]); }
      return out;
    }
    function avgProf() {
      if (!nAvg) return null;
      var p = new Float64Array(n), mx = 0, i;
      for (i = 0; i < n; i++) { p[i] = sumM[i] / nAvg; mx = Math.max(mx, p[i]); }
      for (i = 0; i < n; i++) p[i] = mx > 0 ? p[i] / mx : 0;
      return p;
    }
    function candidates(p) {
      if (!p) return [];
      var out = [], nuc = nucleoids(), i;
      for (i = 1; i < n - 1; i++) {
        if (p[i] <= p[i - 1] && p[i] < p[i + 1] && p[i] < 0.6) {
          // 이웃 세 칸을 지나는 포물선의 꼭짓점으로 칸 사이의 최소 자리를 잡는다
          var cv2 = p[i - 1] - 2 * p[i] + p[i + 1], off = cv2 > 0 ? 0.5 * (p[i - 1] - p[i + 1]) / cv2 : 0;
          var x = (i + 0.5 + off) * DX, blocked = false;
          if (st.noc) nuc.forEach(function (r) { if (x > r[0] && x < r[1]) blocked = true; });
          out.push({ x: x, blocked: blocked });
        }
      }
      if (st.noc) {   // 가림을 켜면: MinC 가 60 % 아래이면서 핵양체가 없는 구간마다 가장 낮은 자리
        out = out.filter(function (c) { return c.blocked; });
        var h = 0.05, seg = null, N = Math.round(st.L / h);
        for (i = 0; i <= N; i++) {
          var z = i * h, u = Math.max(0, Math.min(n - 1, z / DX - 0.5)), k = Math.min(n - 2, Math.floor(u)), y = p[k] + (p[k + 1] - p[k]) * (u - k);
          var ok = i < N && y < 0.6 && !nuc.some(function (r) { return z > r[0] && z < r[1]; });
          if (ok) { if (!seg) seg = { a: z, b: z, x: z, y: y }; seg.b = z; if (y < seg.y - 1e-3) { seg.y = y; seg.x = z; seg.e = z; } else if (y < seg.y + 1e-3) { seg.e = z; } }
          else if (seg) { if (seg.b - seg.a > 0.15) out.push({ x: (seg.x + (seg.e || seg.x)) / 2, blocked: false }); seg = null; }
        }
      }
      return out;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '막대 세포의 Min 단백질 분포, 키모그래프, 시간 평균 MinC 곡선' });
    var ctx = cv.ctx;
    var rP = api.readout('진동 주기 ');
    var rC = api.readout('분열 후보 ');

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var left = 56, right = 16, W = w - left - right;
      var sc = W / Math.max(st.L, 4);    // 짧은 세포는 4 µm 폭에 맞춰 그린다
      var cellW = st.L * sc, x0 = left + (W - cellW) / 2;
      var rad = Math.min(26, h * 0.06), cy = 14 + rad + 10;
      // ── 세포 ──
      var Mmax = 1, Emax = 1, i;
      var cur = new Float64Array(2 * n);
      for (i = 0; i < n; i++) { cur[i] = m[i] + de[i]; cur[n + i] = de[i]; }
      for (i = 0; i < n; i++) { Mmax = Math.max(Mmax, cur[i]); Emax = Math.max(Emax, cur[n + i]); }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0 + rad, cy - rad); ctx.lineTo(x0 + cellW - rad, cy - rad); ctx.arc(x0 + cellW - rad, cy, rad, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(x0 + rad, cy + rad); ctx.arc(x0 + rad, cy, rad, Math.PI / 2, 3 * Math.PI / 2); ctx.closePath();
      ctx.fillStyle = T.figPanel; ctx.fill(); ctx.save(); ctx.clip();
      var dxp = cellW / n;
      if (st.noc) { ctx.fillStyle = T.figViolet; ctx.globalAlpha = 0.18; nucleoids().forEach(function (r) { ctx.fillRect(x0 + r[0] * sc, cy - rad * 0.45, (r[1] - r[0]) * sc, rad * 0.9); }); ctx.globalAlpha = 1; }
      for (i = 0; i < n; i++) {
        var xa = x0 + i * dxp, og = Math.pow(Math.min(1, cur[i] / Mmax), 0.7), oe = Math.pow(Math.min(1, cur[n + i] / Emax), 0.7);
        var pole = (i === 0 || i === n - 1);
        ctx.fillStyle = T.figGreen; ctx.globalAlpha = og;
        if (pole) ctx.fillRect(xa, cy - rad, dxp + 0.5, 2 * rad);
        ctx.fillRect(xa, cy - rad, dxp + 0.5, 8); ctx.fillRect(xa, cy + rad - 8, dxp + 0.5, 8);
        ctx.fillStyle = T.figRed; ctx.globalAlpha = oe;
        ctx.fillRect(xa, cy - rad + 8, dxp + 0.5, 5); ctx.fillRect(xa, cy + rad - 13, dxp + 0.5, 5);
      }
      ctx.globalAlpha = 1; ctx.restore();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('L = ' + st.L.toFixed(1) + ' µm,  t = ' + t.toFixed(0) + ' s', left, cy + rad + 6);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figGreen; ctx.fillText('막의 MinD', w - right - 70, cy + rad + 6);
      ctx.fillStyle = T.figRed; ctx.fillText('막의 MinE', w - right, cy + rad + 6);
      // ── 키모그래프 ──
      var ky = cy + rad + 28, kh = (h - ky) * 0.48;
      var kx0 = left, kw = W;
      ctx.fillStyle = T.figPanel; ctx.fillRect(kx0, ky, kw, kh);
      var cols = KYMO / KSTEP, cw = kw / cols;
      var Kmax = 1, Kemax = 1; kymo.forEach(function (r) { for (var j = 0; j < n; j++) { Kmax = Math.max(Kmax, r[j]); Kemax = Math.max(Kemax, r[n + j]); } });
      var rowH = kh / n;
      kymo.forEach(function (r, c) {
        var xx = Math.round(kx0 + (cols - kymo.length + c) * cw), xw = Math.round(kx0 + (cols - kymo.length + c + 1) * cw) - xx;
        if (xw < 1) return;
        for (var j = 0; j < n; j++) {
          var ya = Math.round(ky + j * rowH), yh = Math.round(ky + (j + 1) * rowH) - ya;
          ctx.fillStyle = T.figGreen; ctx.globalAlpha = Math.pow(Math.min(1, r[j] / Kmax), 0.8);
          ctx.fillRect(xx, ya, xw, yh);
          var e = Math.pow(Math.min(1, r[n + j] / Kemax), 1.2);
          if (e > 0.15) { ctx.fillStyle = T.figRed; ctx.globalAlpha = e * 0.85; ctx.fillRect(xx, ya, xw, yh); }
        }
      });
      ctx.globalAlpha = 1; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(kx0, ky, kw, kh);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('0', kx0 - 4, ky + 4); ctx.fillText('L', kx0 - 4, ky + kh - 4);
      ctx.save(); ctx.translate(kx0 - 30, ky + kh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('위치', 0, 0); ctx.restore();
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = T.figInk;
      ctx.fillText('시간 → (최근 ' + KYMO + ' s)', kx0 + kw / 2, ky + kh + 3);
      // ── 시간 평균 MinC ──
      var gy = ky + kh + 34, gh = h - gy - 30;
      var gx0 = x0, gw = cellW;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0, 0.5, 1].forEach(function (v) { var yy = gy + gh - v * gh; ctx.beginPath(); ctx.moveTo(gx0, yy); ctx.lineTo(gx0 + gw, yy); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(gx0, gy, gw, gh);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [0, 0.5, 1].forEach(function (v) { ctx.fillText(String(v), gx0 - 4, gy + gh - v * gh); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var stepT = st.L <= 4 ? 1 : 2;
      for (var xt = 0; xt <= st.L + 1e-9; xt += stepT) ctx.fillText(String(xt), gx0 + xt * sc, gy + gh + 3);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('세포 안 위치 (µm)', gx0 + gw / 2, gy + gh + 15);
      ctx.save(); ctx.translate(gx0 - 30, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('평균 MinC', 0, 0); ctx.restore();
      if (st.noc) { ctx.fillStyle = T.figViolet; ctx.globalAlpha = 0.14; nucleoids().forEach(function (r) { ctx.fillRect(gx0 + r[0] * sc, gy, (r[1] - r[0]) * sc, gh); }); ctx.globalAlpha = 1; }
      var p = avgProf();
      if (st.minc && p && nAvg >= 120) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
        for (i = 0; i < n; i++) { var X = gx0 + (i + 0.5) * DX * sc, Y = gy + gh - p[i] * gh; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke();
        candidates(p).forEach(function (c) {
          var X = gx0 + c.x * sc;
          ctx.fillStyle = c.blocked ? T.figMuted : T.figRed;
          ctx.beginPath(); ctx.moveTo(X - 6, gy - 10); ctx.lineTo(X + 6, gy - 10); ctx.lineTo(X, gy - 1); ctx.closePath(); ctx.fill();
          if (c.blocked) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X - 6, gy - 14); ctx.lineTo(X + 6, gy + 2); ctx.stroke(); }
          else { ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X, gy); ctx.lineTo(X, gy + gh); ctx.stroke(); ctx.setLineDash([]); }
        });
      } else {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(st.minc ? '평균을 모으는 중…' : 'MinC 표시 꺼짐', gx0 + gw / 2, gy + gh / 2);
      }
    }
    function readouts() {
      var P = period();
      rP.set(P === 0 ? '뚜렷한 진동 없음' : P < 0 ? '잦아드는 중(곧 멈춤)' : isFinite(P) ? P.toFixed(0) + ' s' : '재는 중…');
      var p = avgProf();
      if (!p || nAvg < 120) { rC.set('—'); return; }
      var c = candidates(p).filter(function (q) { return !q.blocked; });
      rC.set(c.length ? c.length + ' 곳 (' + c.map(function (q) { return q.x.toFixed(1); }).join(', ') + ' µm)' : '없음');
    }
    var loop = api.loop(function (dt) {
      acc += dt * SPEED;
      var k = Math.floor(acc / 0.1); acc -= k * 0.1;
      if (k > 0) advance(k * 0.1, true);
      readouts(); draw();
    });
    api.onResize(draw);

    var g1 = api.group();
    var sL = api.slider({ parent: g1, id: 'mj-mor-L', label: '세포 길이 L', min: 1.5, max: 12, step: 0.5, value: st.L, format: function (v) { return v.toFixed(1) + ' µm'; }, onInput: function (v) { st.L = v; restart(); } });
    var sR = api.slider({ parent: g1, id: 'mj-mor-ratio', label: 'MinE/MinD 총량 비', min: 0.2, max: 2, step: 0.05, value: st.ratio, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ratio = v; restart(); } });
    var sK = api.slider({ parent: g1, id: 'mj-mor-kex', label: '세포질 교환 속도 k', min: 0.2, max: 5, step: 0.1, value: st.kex, format: function (v) { return v.toFixed(1) + ' /s'; }, onInput: function (v) { st.kex = v; restart(); } });
    var g2 = api.group();
    var bC = api.button('MinC 표시', function () { st.minc = !st.minc; bC.setAttribute('aria-pressed', String(st.minc)); readouts(); draw(); }, { parent: g2, toggle: true });
    var bN = api.button('핵양체 가림', function () { st.noc = !st.noc; bN.setAttribute('aria-pressed', String(st.noc)); readouts(); draw(); }, { parent: g2, toggle: true });
    api.button('처음 값(4 µm)', function () {
      st.L = 4; st.ratio = 0.35; st.kex = 1.0; sL.set(4); sR.set(0.35); sK.set(1); restart();
    }, { parent: g2 });
    bC.setAttribute('aria-pressed', 'true'); bN.setAttribute('aria-pressed', 'false');
    restart();
  },
});
