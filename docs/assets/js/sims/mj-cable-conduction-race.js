/* 동물생리학 2: 케이블 위의 활동 전위 경주 — 다구획 케이블 + 호지킨–헉슬리 막(민말이집/말이집, 도약 전도, 탈말이집) */
Sims.register('mj-cable-conduction-race', {
  title: '케이블 위의 활동 전위 경주 — 지름과 말이집',
  caption: '위·아래 축삭의 지름, 말이집 여부, 감은 겹 수, 결절 사이 길이를 바꾸고 출발을 누르면 왼쪽 끝을 자극한 활동 전위가 20 mm 를 달린다. 오른쪽(휴대폰에서는 아래) 그림의 점은 각 위치(말이집이면 결절)에서 막 전위가 0 mV 를 넘은 시각으로, 기울기가 전도 속도이다. 민말이집은 지름의 제곱근에, 말이집은 결절에서만 활동 전위가 다시 만들어지며(계단 모양 지연) 훨씬 빠르다. 탈말이집 단추는 가운데 결절 사이 하나의 말이집을 벗겨 전도가 느려지거나 끊기는 것을 보여 준다. 모형: 세포질 비저항 35.4 Ω·cm, 막은 본문 ⑤의 HH 식(결절은 Na⁺·K⁺ 전도도 10배, 길이 1 µm), 말이집 구간은 겹 수 N 에 따라 막 용량 1/2N·누출 1/2N 인 수동 막, 속도 상수는 Q10 = 3. 전도 속도는 길이의 25 %와 75 % 지점 사이에서 잰다. 기본값의 오징어 축삭(476 µm, 18.5 °C)은 약 18.2 m/s 로, 끝없이 긴 축삭의 진행파로 구한 본문의 18.8 m/s 보다 조금 느리게 나온다(짧은 트랙과 거친 계산 격자 때문). 말이집 모형은 결절과 말이집 구간을 크게 단순화한 정성적 모형이라, 말이집 섬유의 속도는 두 축삭을 견주는 데만 쓰고 본문의 ‘1 µm 당 5~6 m/s’ 와 수치로 맞추지 않는다. 오징어 막을 데운 HH 식이라 포유류 섬유의 실측 속도와는 다르며, 30 °C 를 넘으면 활동 전위가 생기지 않는 것도 모형의 정상 동작이다.',
  init: function (api) {
    // 케이블 경주 엔진(시뮬레이션 파일에 그대로 옮겨 쓴다)
    function makeAxon(o) {
      // o: { d (µm), myelin, wraps, Lint (mm), demy (bool), T (°C), L (mm) }
      var Ri = 35.4, a = o.d * 1e-4 / 2;               // cm
      var phi = Math.pow(3, (o.T - 6.3) / 10);
      var comps = [];                                   // {len(cm), active, gScale, cm, gm}
      var Lcm = o.L / 10;
      if (!o.myelin) {
        var lam = Math.sqrt((1 / 0.000677) * a / (2 * Ri));   // 안정 전도도 약 0.677 mS/cm²
        var dx = Math.max(Lcm / 1200, lam / 30);
        var n = Math.round(Lcm / dx); dx = Lcm / n;
        for (var i = 0; i < n; i++) comps.push({ x: (i + 0.5) * dx, len: dx, act: 1, cmS: 1, gp: 0 });
      } else {
        var Ln = 1e-4, Li = o.Lint / 10, K = 6, x = 0, k = 0;
        var nInt = Math.ceil(Lcm / (Li + Ln));
        var demIdx = Math.floor(nInt / 2);
        for (var j = 0; j < nInt; j++) {
          comps.push({ x: x + Ln / 2, len: Ln, act: 10, cmS: 1, gp: 0, node: true }); x += Ln;
          var dem = o.demy && j === demIdx;
          for (var q = 0; q < K; q++) {
            comps.push({ x: x + Li / K / 2, len: Li / K, act: 0, cmS: dem ? 1 : 1 / (2 * o.wraps), gp: dem ? 0.3 : 0.3 / (2 * o.wraps), dem: dem }); x += Li / K;
          }
        }
        comps.push({ x: x + Ln / 2, len: Ln, act: 10, cmS: 1, gp: 0, node: true });
      }
      var N = comps.length, A = new Float64Array(N), C = new Float64Array(N), G = new Float64Array(N + 1);
      for (var i2 = 0; i2 < N; i2++) { var c = comps[i2]; A[i2] = Math.PI * 2 * a * c.len; C[i2] = A[i2] * c.cmS; }
      for (var i3 = 0; i3 < N - 1; i3++) { var dist = (comps[i3].len + comps[i3 + 1].len) / 2; G[i3 + 1] = Math.PI * a * a / (Ri * dist) * 1000; }
      var V = new Float64Array(N), m = new Float64Array(N), h = new Float64Array(N), nn = new Float64Array(N), arr = new Float64Array(N);
      var r = rates(-65), m0 = r[0] / (r[0] + r[1]), h0 = r[2] / (r[2] + r[3]), n0 = r[4] / (r[4] + r[5]);
      for (var i4 = 0; i4 < N; i4++) { V[i4] = -65; m[i4] = m0; h[i4] = h0; nn[i4] = n0; arr[i4] = -1; }
      // 누출 역전 전위: 능동 구획은 HH(EL −54.387), 수동 구획은 −65
      var lamStim = o.myelin ? 0 : Math.sqrt((1 / 0.000677) * a / (2 * Ri)) * 0.25;
      var stimIdx = [];
      for (var i5 = 0; i5 < N; i5++) if (o.myelin ? i5 === 0 : comps[i5].x < Math.max(lamStim, comps[0].len * 2)) stimIdx.push(i5);
      return { comps: comps, N: N, A: A, C: C, G: G, V: V, m: m, h: h, n: nn, arr: arr, phi: phi, t: 0, stim: stimIdx, Lcm: Lcm,
        aa: new Float64Array(N), bb: new Float64Array(N), cc: new Float64Array(N), dd: new Float64Array(N) };
    }
    function rates(V) {
      var x = V + 40, am = Math.abs(x) < 1e-6 ? 1 : 0.1 * x / (1 - Math.exp(-x / 10));
      var y = V + 55, an = Math.abs(y) < 1e-6 ? 0.1 : 0.01 * y / (1 - Math.exp(-y / 10));
      return [am, 4 * Math.exp(-(V + 65) / 18), 0.07 * Math.exp(-(V + 65) / 20), 1 / (1 + Math.exp(-(V + 35) / 10)), an, 0.125 * Math.exp(-(V + 65) / 80)];
    }
    function stepAxon(S, dt) {
      var N = S.N, V = S.V, m = S.m, h = S.h, n = S.n, c = S.comps, a = S.aa, b = S.bb, cc = S.cc, d = S.dd;
      var clamp = S.t < 0.2;
      for (var i = 0; i < N; i++) {
        var gi, ge;
        if (c[i].act) {
          var k = c[i].act, gna = 120 * k * m[i] * m[i] * m[i] * h[i], gk = 36 * k * n[i] * n[i] * n[i] * n[i], gl = 0.3;
          gi = (gna + gk + gl) * S.A[i] * 1e0; ge = (gna * 50 + gk * -77 + gl * -54.387) * S.A[i];
        } else { gi = c[i].gp * S.A[i]; ge = gi * -65; }
        var Cd = S.C[i] / dt;
        a[i] = -S.G[i]; cc[i] = -S.G[i + 1];
        b[i] = Cd + gi + S.G[i] + S.G[i + 1];
        d[i] = Cd * V[i] + ge;
      }
      // 토머스 알고리즘
      for (var j = 1; j < N; j++) { var w = a[j] / b[j - 1]; b[j] -= w * cc[j - 1]; d[j] -= w * d[j - 1]; }
      var Vold = S._vo || (S._vo = new Float64Array(N)); Vold.set(V);
      V[N - 1] = d[N - 1] / b[N - 1];
      for (var j2 = N - 2; j2 >= 0; j2--) V[j2] = (d[j2] - cc[j2] * V[j2 + 1]) / b[j2];
      if (clamp) for (var s = 0; s < S.stim.length; s++) V[S.stim[s]] = 20;
      var phi = S.phi;
      for (var i2 = 0; i2 < N; i2++) {
        if (c[i2].act) {
          var r = rates(Vold[i2]);
          var sm = phi * (r[0] + r[1]), sh = phi * (r[2] + r[3]), sn = phi * (r[4] + r[5]);
          m[i2] = r[0] / (r[0] + r[1]) + (m[i2] - r[0] / (r[0] + r[1])) * Math.exp(-sm * dt);
          h[i2] = r[2] / (r[2] + r[3]) + (h[i2] - r[2] / (r[2] + r[3])) * Math.exp(-sh * dt);
          n[i2] = r[4] / (r[4] + r[5]) + (n[i2] - r[4] / (r[4] + r[5])) * Math.exp(-sn * dt);
        }
        if (S.arr[i2] < 0 && V[i2] > 0 && Vold[i2] <= 0) S.arr[i2] = S.t + dt;
      }
      S.t += dt;
    }
    function velocity(S) {
      // 길이의 25 %·75 % 에 가장 가까운(말이집이면 결절) 구획의 도착 시각
      var best = function (fx) { var bi = -1, bd = 1e9; for (var i = 0; i < S.N; i++) { if (!S.comps[i].act) continue; var dd = Math.abs(S.comps[i].x - fx * S.Lcm); if (dd < bd) { bd = dd; bi = i; } } return bi; };
      var i1 = best(0.25), i2 = best(0.75);
      if (S.arr[i1] < 0 || S.arr[i2] < 0) return null;
      return (S.comps[i2].x - S.comps[i1].x) / (S.arr[i2] - S.arr[i1]) * 10;   // cm/ms → m/s
    }

    var TRACK = 20;
    var cfg = [
      { d: 476, myelin: false, wraps: 100, Lint: 1.0, demy: false },
      { d: 10, myelin: true, wraps: 100, Lint: 1.0, demy: false },
    ];
    var st = { sel: 0, T: 18.5, axons: null, running: false, done: [false, false], blocked: [false, false], vel: [null, null], tEnd: [null, null] };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.56; }, label: '두 축삭 위를 달리는 활동 전위와 도착 시각 그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 '), rV1 = api.readout('위 축삭 '), rV2 = api.readout('아래 축삭 ');
    var gSel = api.group();
    var bS = [api.button('위 축삭 고치기', function () { select(0); }, { toggle: true, pressed: true, parent: gSel }),
              api.button('아래 축삭 고치기', function () { select(1); }, { toggle: true, parent: gSel })];
    var sD = api.slider({ id: 'mj-cable-conduction-race-d', label: '축삭 지름', min: 0, max: Math.log10(500), step: 0.001, value: Math.log10(476),
      format: function (v) { var d = Math.pow(10, v); return (d < 10 ? d.toFixed(1) : d.toFixed(0)) + ' µm'; }, onInput: function (v) { cfg[st.sel].d = Math.pow(10, v); changed(); } });
    var sW = api.slider({ id: 'mj-cable-conduction-race-w', label: '감은 겹 수', min: 10, max: 150, step: 1, value: 100, format: function (v) { return v.toFixed(0) + ' 겹'; }, onInput: function (v) { cfg[st.sel].wraps = v; changed(); } });
    var sL = api.slider({ id: 'mj-cable-conduction-race-l', label: '결절 사이 길이', min: 0.2, max: 2, step: 0.05, value: 1, format: function (v) { return v.toFixed(2) + ' mm'; }, onInput: function (v) { cfg[st.sel].Lint = v; changed(); } });
    var gT = api.group();
    var bM = api.button('말이집', function () { cfg[st.sel].myelin = !cfg[st.sel].myelin; changed(); sync(); }, { toggle: true, parent: gT });
    var bDm = api.button('가운데 결절 사이 탈말이집', function () { cfg[st.sel].demy = !cfg[st.sel].demy; changed(); sync(); }, { toggle: true, parent: gT });
    api.slider({ id: 'mj-cable-conduction-race-temp', label: '온도', min: 6.3, max: 35, step: 0.1, value: st.T, format: function (v) { return v.toFixed(1) + ' °C'; }, onInput: function (v) { st.T = v; changed(); } });
    api.button('출발', function () { start(); }, { primary: true });

    function select(i) { st.sel = i; sync(); }
    function sync() {
      var c = cfg[st.sel];
      bS.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.sel); });
      sD.input.value = Math.log10(c.d); sD.input.parentNode.querySelector('output').textContent = (c.d < 10 ? c.d.toFixed(1) : c.d.toFixed(0)) + ' µm';
      sW.input.value = c.wraps; sL.input.value = c.Lint;
      sW.input.parentNode.querySelector('output').textContent = c.wraps.toFixed(0) + ' 겹';
      sL.input.parentNode.querySelector('output').textContent = c.Lint.toFixed(2) + ' mm';
      bM.setAttribute('aria-pressed', c.myelin); bDm.setAttribute('aria-pressed', c.demy);
      sW.input.disabled = sL.input.disabled = !c.myelin; bDm.disabled = !c.myelin;
    }
    function changed() { loop.pause(); st.running = false; build(); draw(); }
    function build() {
      st.axons = cfg.map(function (c) { return makeAxon({ d: c.d, myelin: c.myelin, wraps: c.wraps, Lint: c.Lint, demy: c.myelin && c.demy, T: st.T, L: TRACK }); });
      st.done = [false, false]; st.blocked = [false, false]; st.vel = [null, null]; st.tEnd = [null, null];
      readouts();
    }
    function dtFor(S) { return 0.0025 / Math.max(1, S.phi / 4); }
    function advance(tTarget) {
      st.axons.forEach(function (S, i) {
        if (st.done[i]) return;
        var dt = dtFor(S);
        while (S.t < tTarget) {
          stepAxon(S, dt);
          if (S.arr[S.N - 1] > 0) { st.done[i] = true; st.vel[i] = velocity(S); st.tEnd[i] = S.arr[S.N - 1]; break; }
        }
        // 차단: 앞쪽 끝이 오래 움직이지 않음
        if (!st.done[i]) {
          var far = -1, tl = 0; for (var k = 0; k < S.N; k++) if (S.arr[k] > 0 && S.comps[k].x > far) { far = S.comps[k].x; tl = S.arr[k]; }
          if (S.t > 0.6 && (far < 0 || S.t - tl > 8)) { var allQuiet = true; for (var q = 0; q < S.N; q++) if (S.V[q] > -40) { allQuiet = false; break; } if (allQuiet || S.t - tl > 20) { st.done[i] = true; st.blocked[i] = true; } }
        }
      });
    }
    var simT = 0;
    function start() {
      build(); simT = 0;
      if (api.reduced) { while (!(st.done[0] && st.done[1]) && simT < 200) { simT += 0.5; advance(simT); } readouts(); draw(); return; }
      st.running = true; loop.play();
    }
    var loop = api.loop(function (dt) {
      if (!st.running) return;
      var rate = (st.done[0] || st.done[1]) ? 10 : 1.2;   // 시뮬레이션 ms / 화면 s
      simT += dt * rate; advance(simT);
      readouts(); draw();
      if (st.done[0] && st.done[1]) { st.running = false; loop.pause(); }
    });
    loop.pause();
    function readouts() {
      var t = st.axons ? Math.max(st.axons[0].t, st.axons[1].t) : 0;
      rT.set(t.toFixed(2) + ' ms');
      [rV1, rV2].forEach(function (r, i) {
        r.set(st.blocked[i] ? '전도 차단' : st.vel[i] != null ? st.vel[i].toFixed(st.vel[i] < 10 ? 2 : 1) + ' m/s' : (st.running ? '달리는 중' : '출발 전'));
      });
    }
    function name(c) { var d = c.d < 10 ? c.d.toFixed(1) : c.d.toFixed(0); return [(c.myelin ? '말이집 ' : '민말이집 ') + d + ' µm', c.myelin ? c.wraps + '겹 · 결절 사이 ' + c.Lint.toFixed(2) + ' mm' + (c.demy ? ' · 탈말이집' : '') : '']; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var tw = narrow ? w : w * 0.62, th = narrow ? h * 0.3 : h * 0.5;
      var cols = [T.figBlue, T.figRed];
      for (var i = 0; i < 2; i++) drawTrack(T, { x: 0, y: i * th, w: tw, h: th }, st.axons[i], cfg[i], cols[i], i);
      drawPlot(T, narrow ? { x: 0, y: h * 0.62, w: w, h: h * 0.38 } : { x: w * 0.64, y: 0, w: w * 0.36, h: h }, cols);
    }
    function drawTrack(T, r, S, c, col, idx) {
      var narrow = cv.w < 560, L = r.x + 46, R = r.x + r.w - 14, top = r.y + (narrow ? 38 : 24), bot = r.y + r.h - 40;
      var sx = function (xcm) { return L + xcm * 10 / TRACK * (R - L); }, sy = function (v) { return bot - (v + 80) / 130 * (bot - top); };
      ctx.fillStyle = col; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      var nm = name(c); ctx.fillText((idx ? '아래: ' : '위: ') + nm[0] + (narrow || !nm[1] ? '' : ' · ' + nm[1]), L, r.y + 14);
      if (narrow && nm[1]) { ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText(nm[1], L, r.y + 29); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      [-80, 0, 50].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText((v < 0 ? '−' : '') + Math.abs(v), L - 4, sy(v) + 4); });
      ctx.save(); ctx.translate(r.x + 10, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('mV', 0, 0); ctx.restore();
      // 축삭 막대
      var by = bot + 8, bh = 9;
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(L, by, R - L, bh);
      if (c.myelin) {
        S.comps.forEach(function (q) {
          if (!q.act) { ctx.fillStyle = q.dem ? T.figSoftRed : T.figSoftViolet; ctx.fillRect(sx(q.x - q.len / 2), by - 3, Math.max(1, sx(q.x + q.len / 2) - sx(q.x - q.len / 2)), bh + 6); }
        });
        S.comps.forEach(function (q, k) { if (q.act) { ctx.fillStyle = S.arr[k] > 0 ? T.figGreen : T.figInk; ctx.fillRect(sx(q.x) - 1.5, by - 5, 3, bh + 10); } });
      }
      ctx.strokeStyle = T.figMuted; ctx.strokeRect(L, by, R - L, bh);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 5, 10, 15, 20].forEach(function (x) { ctx.fillText(x, sx(x / 10), by + bh + 15); });
      ctx.textAlign = 'right'; ctx.fillText('(mm)', L - 4, by + bh + 15);
      // 파형
      ctx.save(); ctx.beginPath(); ctx.rect(L, top - 4, R - L, bot - top + 8); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k < S.N; k++) { var X = sx(S.comps[k].x), Y = sy(S.V[k]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.restore();
      if (st.blocked[idx]) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('전도 차단', R, top + 12); }
      else if (st.done[idx]) { ctx.fillStyle = T.figGreen; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('도착 ' + st.tEnd[idx].toFixed(2) + ' ms', R, top + 12); }
    }
    function drawPlot(T, r, cols) {
      var tmax = 0.5;
      st.axons.forEach(function (S) { for (var k = 0; k < S.N; k++) if (S.arr[k] > tmax) tmax = S.arr[k]; });
      var e = Math.pow(10, Math.floor(Math.log10(tmax))), mm = tmax / e; tmax = (mm <= 1 ? 1 : mm <= 2 ? 2 : mm <= 5 ? 5 : 10) * e;
      var L = r.x + 50, R = r.x + r.w - 10, Tp = r.y + 26, B = r.y + r.h - 36;
      var sx = function (t) { return L + t / tmax * (R - L); }, sy = function (xmm) { return B - xmm / TRACK * (B - Tp); };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('0 mV 를 넘은 시각', (L + R) / 2, r.y + 14);
      ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 1;
      [0, 5, 10, 15, 20].forEach(function (x) { ctx.beginPath(); ctx.moveTo(L, sy(x)); ctx.lineTo(R, sy(x)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(x, L - 5, sy(x) + 4); });
      [0, 0.5, 1].forEach(function (f) { ctx.textAlign = 'center'; ctx.fillText(+(tmax * f).toPrecision(3), sx(tmax * f), B + 14); });
      ctx.strokeStyle = T.figMuted; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('시간 (ms)', (L + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('위치 (mm)', 0, 0); ctx.restore();
      st.axons.forEach(function (S, i) {
        ctx.fillStyle = cols[i];
        var myel = cfg[i].myelin, stepK = myel ? 1 : Math.max(1, Math.round(S.N / 40));
        for (var k = 0; k < S.N; k += stepK) {
          if (S.arr[k] <= 0 || (myel && !S.comps[k].act)) continue;
          ctx.beginPath(); ctx.arc(sx(S.arr[k]), sy(S.comps[k].x * 10), myel ? 3 : 2.2, 0, 7); ctx.fill();
        }
      });
    }
    api.onResize(draw);
    build(); sync(); draw();
  },
});
