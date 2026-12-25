/* devbio-2 ⑪ 난자를 가로지르는 칼슘 파동: 1차원 반응–확산 모형을 난자 지름 길이의 구간에서 푼다 */
Sims.register('mj-calcium-wave-egg', {
  title: '난자를 가로지르는 칼슘 파동 — 확산만으로는 모자란다',
  caption: '지름을 키우면서 ‘자기 촉매 끄기(k = 0)’를 눌러 보자. k 가 0 이면 반응이 사라져 순수한 확산만 남고, 큰 알에서는 파면이 반대편에 닿지 못한다. ' +
    '모형은 ∂c/∂t = D ∂²c/∂x² + k c²/(K²+c²)·(c_ER − c) − γ c 로, K = 0.3, c_ER = 1 로 고정하고 난자 지름 길이의 구간을 양 끝 흐름 0 조건에서 푼다(명시적 차분, 격자 간격은 지름에 맞춰 자동으로 고른다). ' +
    '왼쪽 끝이 융합 지점이고, 농도가 0.3 을 처음 넘는 위치를 파면으로 본다. 아래 세 값은 같은 조건에서 잰 도달 시간, 피셔–콜모고로프 어림 L/(2√(Dk)), 확산만으로 계산한 L²/(6D) 다. 숫자는 모형 안의 값이며 실제 난자의 측정값이 아니다.',
  init: function (api) {
    var ID = 'mj-calcium-wave-egg';
    var KM = 0.3, CER = 1.0, THR = 0.3;
    var st = { lL: 2, D: 20, k: 1.25, g: 0.5 };
    var kSaved = 1.25;
    var T, sol = null, fr = 0, nf = 0;

    function L() { return Math.pow(10, st.lL); }

    // ── 모형 풀이(미리 계산) ──
    function solve() {
      var Lx = L(), N = 121, dx, dt, tmax, steps;
      var vEst = Math.max(2 * Math.sqrt(st.D * Math.max(st.k, 0)), 0.5);
      tmax = Math.min(3000, Math.max(20, 3.4 * Lx / vEst));
      for (;;) {
        dx = Lx / (N - 1);
        dt = Math.min(0.2 * dx * dx / st.D, 0.01);
        steps = Math.ceil(tmax / dt);
        if (steps <= 200000 || N <= 41) break;
        N -= 20;
      }
      var c = new Float64Array(N), nx = new Float64Array(N), i;
      var seedW = Math.max(2, Math.round(N * 0.04));
      for (i = 0; i < seedW; i++) c[i] = 0.9;
      var NS = 200, snaps = [], stride = Math.max(1, Math.floor(steps / NS));
      var arrive = -1, front = [], tsf = [];
      snaps.push({ t: 0, c: Float64Array.from(c) });
      for (var s = 1; s <= steps; s++) {
        for (i = 0; i < N; i++) {
          var cl = c[i > 0 ? i - 1 : 1], cr = c[i < N - 1 ? i + 1 : N - 2];
          var rxn = st.k * c[i] * c[i] / (KM * KM + c[i] * c[i]) * (CER - c[i]) - st.g * c[i];
          var v = c[i] + dt * (st.D * (cl - 2 * c[i] + cr) / (dx * dx) + rxn);
          nx[i] = v < 0 ? 0 : (v > 1.4 ? 1.4 : v);
        }
        c.set(nx);
        var t = s * dt;
        if (arrive < 0 && c[N - 1] >= THR) arrive = t;
        if (s % stride === 0) {
          snaps.push({ t: t, c: Float64Array.from(c) });
          var fi = -1;
          for (i = N - 1; i >= 0; i--) if (c[i] >= THR) { fi = i; break; }
          if (fi >= 0) { front.push(fi * dx); tsf.push(t); }
        }
      }
      // 측정 속도: 파면 위치의 중간 구간 기울기
      var vmeas = NaN, ia = -1, ib = -1;
      for (i = 0; i < front.length; i++) {
        if (front[i] >= 0.2 * Lx && front[i] <= 0.85 * Lx) { if (ia < 0) ia = i; ib = i; }
      }
      if (ia >= 0 && ib > ia && tsf[ib] > tsf[ia]) vmeas = (front[ib] - front[ia]) / (tsf[ib] - tsf[ia]);
      sol = { N: N, dx: dx, Lx: Lx, snaps: snaps, tmax: tmax, arrive: arrive, vmeas: vmeas };
      nf = snaps.length; fr = 0;
    }

    // ── 그리기 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 1.06; }, label: '난자 단면의 칼슘 농도 색 지도, 농도–위치 곡선, 도달 시간 세 가지 비교' });
    var ctx = cv.ctx;
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }

    function frontIdx(c) { for (var i = sol.N - 1; i >= 0; i--) if (c[i] >= THR) return i; return -1; }

    function drawEgg(b) {
      var snap = sol.snaps[Math.min(fr, nf - 1)], c = snap.c;
      var R = Math.min(b.h * 0.42, b.w * 0.42), cx = b.x + b.w / 2, cy = b.y + b.h * 0.46;
      txt('난자 단면 — 칼슘 농도', b.x, b.y + 2, { b: 1, z: 13 });
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
      ctx.fillStyle = T.figPanel; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      var sw = 2 * R / (sol.N - 1);
      for (var i = 0; i < sol.N; i++) {
        ctx.globalAlpha = Math.max(0, Math.min(1, c[i])) * 0.85;
        ctx.fillStyle = T.figRed;
        ctx.fillRect(cx - R + (i - 0.5) * sw, cy - R, sw + 1, 2 * R);
      }
      ctx.globalAlpha = 1;
      var fi = frontIdx(c);
      if (fi >= 0 && fi < sol.N - 1) {
        var fx = cx - R + fi * sw;
        seg(fx, cy - R, fx, cy + R, T.figInk, 2);
      }
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - R, cy, 5, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill();
      txt('융합 지점', cx - R, cy + R + 18, { a: 'center', z: 11, c: T.figMuted });
      txt('반대편', cx + R, cy + R + 18, { a: 'center', z: 11, c: T.figMuted });
      txt('t = ' + snap.t.toFixed(1) + ' s', cx, cy - R - 10, { a: 'center', b: 1, z: 13 });
      txt('세로선이 파면(c = 0.3)', b.x + b.w, b.y + 2, { a: 'right', z: 11, c: T.figMuted });
    }

    function drawProfile(b) {
      txt('농도–위치 곡선', b.x, b.y - 8, { b: 1, z: 13 });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      var X = function (x) { return b.x + b.w * x / sol.Lx; }, Y = function (v) { return b.y + b.h * (1 - v / 1.1); };
      [0, 0.3, 0.5, 1].forEach(function (v) {
        seg(b.x, Y(v), b.x + b.w, Y(v), v === 0.3 ? T.figMuted : T.figLine, v === 0.3 ? 1.2 : 0.4, v === 0.3 ? [5, 4] : []);
        txt(v.toFixed(1), b.x - 5, Y(v) + 4, { a: 'right', z: 11, c: T.figMuted });
      });
      // 지나간 자취
      for (var q = 1; q <= 4; q++) {
        var j = fr - q * Math.max(1, Math.round(nf / 22));
        if (j < 0) continue;
        var cc = sol.snaps[j].c;
        ctx.beginPath();
        for (var i = 0; i < sol.N; i++) { var x = X(i * sol.dx), y = Y(cc[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.strokeStyle = T.figMuted; ctx.globalAlpha = 0.5 - q * 0.09; ctx.lineWidth = 1.4; ctx.stroke(); ctx.globalAlpha = 1;
      }
      var c = sol.snaps[Math.min(fr, nf - 1)].c;
      ctx.beginPath();
      for (i = 0; i < sol.N; i++) { x = X(i * sol.dx); y = Y(c[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; ctx.stroke();
      txt('0', b.x, b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted });
      txt(Math.round(sol.Lx) + ' µm', b.x + b.w, b.y + b.h + 16, { a: 'right', z: 11, c: T.figMuted });
      txt('융합 지점에서 잰 거리', b.x + b.w / 2, b.y + b.h + 32, { a: 'center', z: 12 });
      txt('c = 0.3', b.x + 6, Y(0.3) - 5, { z: 11, c: T.figMuted });
    }

    function drawBars(b) {
      txt('반대편에 닿는 시간 — 세 가지로 견주기', b.x, b.y - 8, { b: 1, z: 13 });
      var vF = 2 * Math.sqrt(st.D * Math.max(st.k, 0));
      var items = [
        { n: '시뮬레이션 측정', v: sol.arrive > 0 ? sol.arrive : NaN },
        { n: 'L / (2√(Dk))', v: vF > 0 ? sol.Lx / vF : NaN },
        { n: '확산만 — L²/(6D)', v: sol.Lx * sol.Lx / (6 * st.D) },
      ];
      var mx = 1;
      items.forEach(function (o) { if (isFinite(o.v)) mx = Math.max(mx, o.v); });
      var cols = [T.figRed, T.figBlue, T.figMuted], bh = (b.h - 8) / 3;
      for (var i = 0; i < 3; i++) {
        var y = b.y + i * bh, o = items[i];
        txt(o.n, b.x, y + bh * 0.62, { z: 12 });
        var x0 = b.x + 152, wmax = b.w - 152;
        seg(x0, y + bh * 0.5, x0 + wmax, y + bh * 0.5, T.figLine, 0.5);
        if (isFinite(o.v)) {
          var bwid = Math.max(2, wmax * o.v / mx);
          ctx.fillStyle = cols[i]; ctx.globalAlpha = 0.75;
          ctx.fillRect(x0, y + bh * 0.28, bwid, bh * 0.44); ctx.globalAlpha = 1;
          var lab = o.v < 10 ? o.v.toFixed(2) + ' s' : Math.round(o.v) + ' s';
          if (bwid > wmax - 74) txt(lab, x0 + bwid - 8, y + bh * 0.62, { z: 12, b: 1, a: 'right', c: T.figPaper });
          else txt(lab, x0 + bwid + 6, y + bh * 0.62, { z: 12, b: 1 });
        } else {
          txt(st.k <= 0 && i === 1 ? 'k = 0 이라 파동이 없다' : '닿지 않음', x0 + 6, y + bh * 0.62, { z: 12, c: T.figMuted });
        }
      }
    }

    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      if (w < 560) {
        var eh = h * 0.37, ph = h * 0.25, bh2 = h * 0.20;
        drawEgg({ x: 8, y: 44, w: w - 16, h: eh });
        drawProfile({ x: 40, y: 44 + eh + 30, w: w - 56, h: ph });
        drawBars({ x: 8, y: 44 + eh + ph + 96, w: w - 16, h: bh2 });
      } else {
        var e2 = h * 0.40, p2 = h * 0.25;
        drawEgg({ x: 10, y: 44, w: w - 20, h: e2 });
        drawProfile({ x: 50, y: 44 + e2 + 30, w: w - 70, h: p2 });
        drawBars({ x: 10, y: 44 + e2 + p2 + 96, w: w - 20, h: h - (44 + e2 + p2 + 100) });
      }
    }

    // ── 읽기 값 ──
    var r1 = api.readout('파면 속도 — 측정 '), r2 = api.readout('파면 속도 — 2√(Dk) '), r3 = api.readout('지름 L ');
    function show() {
      r1.set(isFinite(sol.vmeas) && sol.vmeas > 0.01 ? sol.vmeas.toFixed(2) + ' µm/s' : '파동이 서지 않는다');
      var vF = 2 * Math.sqrt(st.D * Math.max(st.k, 0));
      r2.set(vF > 0 ? vF.toFixed(2) + ' µm/s' : '0 (반응 없음)');
      r3.set(Math.round(sol.Lx) + ' µm');
    }
    var busy = false;
    function upd() { if (busy) return; busy = true; solve(); show(); loop.play(); busy = false; }

    api.slider({ id: ID + '-len', label: '난자 지름', min: 1.7, max: 3.176, step: 0.03, value: st.lL, format: function (v) { return Math.round(Math.pow(10, v)) + ' µm'; }, onInput: function (v) { st.lL = v; upd(); } });
    api.slider({ id: ID + '-d', label: '유효 확산 계수 D', min: 2, max: 200, step: 2, value: st.D, format: function (v) { return v + ' µm²/s'; }, onInput: function (v) { st.D = v; upd(); } });
    var skK = api.slider({ id: ID + '-k', label: '자기 촉매 세기 k', min: 0, max: 3, step: 0.05, value: st.k, format: function (v) { return v.toFixed(2) + ' /s'; }, onInput: function (v) { st.k = v; if (v > 0) kSaved = v; btK.textContent = v > 0 ? '자기 촉매 끄기 (k = 0)' : '자기 촉매 되돌리기'; upd(); } });
    api.slider({ id: ID + '-g', label: '되흡수 속도 γ', min: 0.1, max: 2, step: 0.05, value: st.g, format: function (v) { return v.toFixed(2) + ' /s'; }, onInput: function (v) { st.g = v; upd(); } });

    var g = api.group();
    var btK = api.button('자기 촉매 끄기 (k = 0)', function () {
      if (st.k > 0) { kSaved = st.k; st.k = 0; } else { st.k = kSaved; }
      skK.set(st.k);
      btK.textContent = st.k > 0 ? '자기 촉매 끄기 (k = 0)' : '자기 촉매 되돌리기';
    }, { primary: true, parent: g });
    api.button('처음부터 다시 보기', function () { fr = 0; loop.play(); draw(); }, { parent: g });

    var acc = 0;
    var loop = api.loop(function (dt) {
      acc += dt;
      var per = Math.max(0.02, 7.5 / Math.max(nf, 1));
      while (acc >= per && fr < nf - 1) { fr++; acc -= per; }
      if (fr >= nf - 1) { acc = 0; loop.pause(); }
      draw();
    });
    api.onResize(draw);
    solve(); show();
    if (api.reduced) { fr = nf - 1; draw(); } else { loop.play(); }
  },
});
