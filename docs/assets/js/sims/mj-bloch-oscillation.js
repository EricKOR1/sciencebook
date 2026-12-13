/* 고체물리학 5 ⑨~⑪: 준고전 전자와 블로흐 진동. 꽉 묶음 띠 ε(k) = −(W/2) cos ka (W = 4t), 초격자 a = 10.0 nm, W = 20 meV (예제 11(2)의 작은 띠).
   ħ dk/dt = −eE (E 는 +x), v = (1/ħ) dε/dk = (Wa/2ħ) sin ka, dx/dt = v. k 는 정확히 일차식으로, x 는 작은 걸음의 중점 규칙으로 적분한다.
   산란: 걸음마다 확률 dt/τ 로 k 를 되돌린다(전자 → k = 0 띠 바닥, 양공 보기의 빈자리 → k = π/a 띠 꼭대기).
   T_B = h/eEa, 왕복 길이(봉우리–골) W/eE. 표류 속도(이론, 에사키–추 꼴): 전자 −(Wa/2ħ) ω_Bτ/(1 + ω_B²τ²), 양공 +(같은 크기). */
(function () {
  var HBAR = 6.582119569e-16, H = 4.135667696e-15;   // eV·s
  var A = 10.0e-9, WB = 0.020;                        // m, eV
  var V0 = WB * A / (2 * HBAR);                       // m/s (Wa/2ħ)
  function TB(E) { return H / (E * A); }               // s (eE 를 eV/m 로: E V/m × e)
  function step(p, E, dt, kReset, tau, rnd) {          // p = {ka, x}, 한 걸음
    var w = E * A / HBAR;                                // ω_B
    var kaMid = p.ka - w * dt / 2;
    p.x += V0 * Math.sin(kaMid) * dt;
    p.ka -= w * dt;
    if (p.ka <= -Math.PI) p.ka += 2 * Math.PI;
    if (p.ka > Math.PI) p.ka -= 2 * Math.PI;
    if (isFinite(tau) && rnd() < dt / tau) p.ka = kReset;
  }
  function vdTheory(E, tau, hole) {
    if (!isFinite(tau)) return 0;
    var wt = E * A / HBAR * tau;
    return (hole ? 1 : -1) * V0 * wt / (1 + wt * wt);
  }
  var NUM = { TB: TB, step: step, V0: V0, A: A, WB: WB, vdTheory: vdTheory };
  if (typeof module !== 'undefined') module.exports = NUM;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-bloch-oscillation', {
    title: '준고전 전자와 블로흐 진동 — 일정한 전기장 속의 왕복',
    caption: '전기장(+x 방향)을 걸면 k 는 일정한 빠르기로 줄어들고, 영역 경계 −π/a 에 이르면 π/a 로 다시 나타난다. 왼쪽 띠 위의 점에서 화살표는 군속도 v = (1/ħ)dε/dk, 색은 유효 질량의 부호(파랑 양, 빨강 음)이다. ' +
      '산란이 없으면(τ = ∞) 전자는 실공간에서 W/eE 길이를 왕복한다(블로흐 진동). τ 를 줄이면 산란 때마다 k 가 띠 바닥으로 되돌아가 평균 위치(점선, 전자 60개의 평균)가 −x 쪽으로 일정하게 표류한다. ' +
      '양공 보기에서는 띠를 하나만 빼고 채우고, 빈자리가 전자와 같은 방향으로 k 공간을 움직이지만 양전하처럼 +x 쪽으로 표류함을 본다. ' +
      '모형: 1차원 꽉 묶음 띠 ε = −(W/2)cos ka, 초격자 a = 10.0 nm, W = 20 meV, 띠 사이 건너감 없음, 산란은 확률 dt/τ 로 k 를 띠 바닥(양공 보기에서는 꼭대기)으로 되돌린다고 가정.',
    init: function (api) {
      var st = { E: 0.5e6, tau: Infinity, k0: 0.4 * Math.PI, hole: false };
      var NE = 60, ens = [], hist = [], tsim = 0, seed = 12345;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var RATE = 0.35e-12;                       // 화면 1초당 흐르는 실제 시간(0.35 ps)
      function reset() {
        ens = []; for (var i = 0; i < NE; i++) ens.push({ ka: st.k0, x: 0 });
        hist = [{ t: 0, x: 0, m: 0 }]; tsim = 0; seed = 12345;
      }
      function kReset() { return st.hole ? Math.PI : 0; }
      function advance(dtTot) {
        var Tb = TB(st.E), nsub = Math.max(1, Math.ceil(dtTot / (Tb / 400))), dt = dtTot / nsub;
        if (isFinite(st.tau)) nsub = Math.max(nsub, Math.ceil(dtTot / (st.tau / 20))), dt = dtTot / nsub;
        for (var s = 0; s < nsub; s++) {
          for (var i = 0; i < NE; i++) step(ens[i], st.E, dt, kReset(), i === 0 && !isFinite(st.tau) ? Infinity : st.tau, rnd);
          tsim += dt;
        }
        var m = 0; for (i = 0; i < NE; i++) m += ens[i].x; m /= NE;
        hist.push({ t: tsim, x: ens[0].x, m: m });
        if (hist.length > 4000) hist.splice(0, hist.length - 4000);
      }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.52; }, label: '띠 위의 전자와 실공간 위치 x(t)' });
      var ctx = cv.ctx;
      var rT = api.readout('T_B = h/eEa '), rL = api.readout('왕복 길이 W/eE '), rW = api.readout('ω_Bτ '), rV = api.readout('평균 표류 속도 ');
      var sE = api.slider({ id: 'mj-bloch-oscillation-e', label: '전기장 E', min: 0.2e6, max: 2.0e6, value: st.E,
        format: function (v) { return (v / 1e5).toFixed(1) + ' kV/cm'; }, onInput: function (v) { st.E = v; reset(); paint(); } });
      // τ: 0.02 ps ~ 20 ps (로그), 오른쪽 끝 = ∞
      function pToTau(p) { return p >= 0.999 ? Infinity : Math.pow(10, -13.7 + p * 3) ; }
      function tauToP(t) { return isFinite(t) ? (Math.log10(t) + 13.7) / 3 : 1; }
      var sTau = api.slider({ id: 'mj-bloch-oscillation-tau', label: '산란 시간 τ', min: 0, max: 1, value: 1,
        format: function (p) { var t = pToTau(p); return isFinite(t) ? (t * 1e12).toFixed(t < 1e-12 ? 3 : 2) + ' ps' : '∞ (산란 없음)'; },
        onInput: function (p) { st.tau = pToTau(p); reset(); paint(); } });
      var sK = api.slider({ id: 'mj-bloch-oscillation-k0', label: '처음 파수 k₀', min: -1, max: 1, value: st.k0 / Math.PI,
        format: function (v) { return v.toFixed(2).replace('-', '−') + ' π/a'; }, onInput: function (v) { st.k0 = v * Math.PI; reset(); paint(); } });
      var g = api.group();
      var bE = api.button('전자 보기', function () { st.hole = false; sync(); reset(); paint(); }, { toggle: true, pressed: true, parent: g });
      var bH = api.button('양공 보기', function () { st.hole = true; sync(); reset(); paint(); }, { toggle: true, pressed: false, parent: g });
      var g2 = api.group();
      var bPlay = api.button(api.reduced ? '세 주기 진행' : '멈춤', function () {
        if (api.reduced) { runFor(3 * TB(st.E)); return; }
        if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; }
      }, { parent: g2 });
      api.button('처음부터', function () { reset(); paint(); }, { parent: g2 });
      api.button('예제 11(2) 조건 (10 kV/cm, τ = ∞, k₀ = 0)', function () {
        sE.set(1.0e6); st.E = 1.0e6; sTau.set(1); st.tau = Infinity; sK.set(0); st.k0 = 0; reset(); paint();
      }, { parent: g2 });
      function sync() { bE.setAttribute('aria-pressed', st.hole ? 'false' : 'true'); bH.setAttribute('aria-pressed', st.hole ? 'true' : 'false'); }
      function runFor(T) { var n = 300; for (var i = 0; i < n; i++) advance(T / n); paint(); }
      function lab(T, t, x, y, col, al, sz) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (sz || 12) + 'px ' + T.fontBody; ctx.fillText(t, x, y); }
      function arrow(x1, y1, x2, y2, col, w) {
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 9 * Math.cos(a - 0.4), y2 - 9 * Math.sin(a - 0.4)); ctx.lineTo(x2 - 9 * Math.cos(a + 0.4), y2 - 9 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
      }
      function paint() {
        var T = api.tokens(), W = cv.w, Hh = cv.h, narrow = W < 560;
        ctx.clearRect(0, 0, W, Hh);
        var bx, by, bw, bh, px, py, pw, ph;
        if (narrow) { bx = 40; by = 28; bw = W - 56; bh = Hh * 0.38; px = 56; py = by + bh + 60; pw = W - 70; ph = Hh - py - 36; }
        else { bx = 44; by = 30; bw = W * 0.42 - 50; bh = Hh - 80; px = W * 0.42 + 54; py = 30; pw = W - px - 14; ph = Hh - 80; }
        function X(ka) { return bx + (ka + Math.PI) / (2 * Math.PI) * bw; }
        function Y(e) { return by + bh / 2 - e / 1.25 * bh / 2; }   // e 단위 W/2
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(bx, by, bw, bh);
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var q = -Math.PI + 2 * Math.PI * i / 120; if (i) ctx.lineTo(X(q), Y(-Math.cos(q))); else ctx.moveTo(X(q), Y(-Math.cos(q))); }
        ctx.stroke();
        [[-Math.PI, '−π/a'], [0, '0'], [Math.PI, 'π/a']].forEach(function (t) { lab(T, t[1], X(t[0]), by + bh + 15, T.figInk, 'center', 11); });
        lab(T, 'k', bx + bw / 2, by + bh + 30, T.figInk, 'center', 12);
        lab(T, '+W/2', bx - 4, Y(1) + 4, T.figMuted, 'right', 11); lab(T, '−W/2', bx - 4, Y(-1) + 4, T.figMuted, 'right', 11);
        lab(T, 'ε(k)', bx + 4, by - 8, T.figInk, 'left', 12);
        var p = ens[0], ka = p.ka, v = Math.sin(ka), cpos = Math.cos(ka) > 0;
        var ex = X(ka), ey = Y(-Math.cos(ka));
        if (st.hole) {
          ctx.fillStyle = T.figBlue;
          for (var j = 0; j < 24; j++) { var qk = ka + 2 * Math.PI * (j + 0.5) / 25; qk = ((qk + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; if (Math.abs(qk - ka) < 1e-6) continue; ctx.beginPath(); ctx.arc(X(qk), Y(-Math.cos(qk)), 4, 0, 7); ctx.fill(); }
          var hm = !cpos;                         // 양공 질량 = −m_e*: 꼭대기(cos < 0)에서 양
          ctx.strokeStyle = hm ? T.figBlue : T.figRed; ctx.lineWidth = 2.5; ctx.fillStyle = T.figPaper;
          ctx.beginPath(); ctx.arc(ex, ey, 7, 0, 7); ctx.fill(); ctx.stroke();
          arrow(ex, ey - 16, ex + 40 * v, ey - 16, T.figInk, 2.2);
          lab(T, '빈자리: 전하 +e, v_h = v(k_e)', bx + 4, by + 16, T.figInk, 'left', 11);
          lab(T, '양공 질량 ' + (hm ? '양(+)' : '음(−)'), bx + bw - 4, by + bh - 8, hm ? T.figBlue : T.figRed, 'right', 11);
        } else {
          ctx.fillStyle = cpos ? T.figBlue : T.figRed; ctx.beginPath(); ctx.arc(ex, ey, 7, 0, 7); ctx.fill();
          arrow(ex, ey - 16, ex + 40 * v, ey - 16, T.figInk, 2.2);
          lab(T, '전자: 유효 질량 ' + (cpos ? '양(+)' : '음(−)'), bx + bw - 4, by + bh - 8, cpos ? T.figBlue : T.figRed, 'right', 11);
          lab(T, '화살표: 군속도 v', bx + 4, by + 16, T.figInk, 'left', 11);
        }
        arrow(bx + bw - 60, by + 14, bx + bw - 14, by + 14, T.figMuted, 1.6); lab(T, 'E', bx + bw - 66, by + 18, T.figMuted, 'right', 12);
        // x(t)
        var Tb = TB(st.E), win = 3 * Tb, t1 = Math.max(win, tsim), t0 = t1 - win;
        var vis = hist.filter(function (h) { return h.t >= t0; });
        var L = WB / st.E;                       // m
        var xmin = Infinity, xmax = -Infinity;
        vis.forEach(function (h) { xmin = Math.min(xmin, h.x, h.m); xmax = Math.max(xmax, h.x, h.m); });
        var c = (xmin + xmax) / 2, span = Math.max(xmax - xmin, 1.3 * L) * 1.15;
        var ylo = c - span / 2, yhi = c + span / 2;
        function XT(t) { return px + (t - t0) / win * pw; }
        function YX(x) { return py + ph - (x - ylo) / (yhi - ylo) * ph; }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(px, py, pw, ph);
        ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
        ctx.strokeStyle = st.hole ? T.figViolet : T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
        vis.forEach(function (h, i2) { if (i2) ctx.lineTo(XT(h.t), YX(h.x)); else ctx.moveTo(XT(h.t), YX(h.x)); }); ctx.stroke();
        if (isFinite(st.tau)) {
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
          vis.forEach(function (h, i2) { if (i2) ctx.lineTo(XT(h.t), YX(h.m)); else ctx.moveTo(XT(h.t), YX(h.m)); }); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.restore();
        var nst = Math.pow(10, Math.floor(Math.log10(span * 1e9 / 4))), stp = nst * (span * 1e9 / nst > 20 ? 5 : span * 1e9 / nst > 8 ? 2 : 1);
        for (var xv = Math.ceil(ylo * 1e9 / stp) * stp; xv <= yhi * 1e9; xv += stp) {
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(px, YX(xv * 1e-9)); ctx.lineTo(px + pw, YX(xv * 1e-9)); ctx.stroke(); ctx.setLineDash([]);
          lab(T, (Math.round(xv * 10) / 10).toString().replace('-', '−'), px - 5, YX(xv * 1e-9) + 4, T.figMuted, 'right', 11);
        }
        lab(T, 'x (nm)', px - 4, py - 8, T.figInk, 'left', 12);
        lab(T, '시간 → (창 너비 3T_B)', px + pw / 2, py + ph + 18, T.figInk, 'center', 12);
        lab(T, st.hole ? '빈자리(양공)의 위치' : '전자 하나의 위치', px + 6, py + 16, st.hole ? T.figViolet : T.figRed, 'left', 11);
        if (isFinite(st.tau)) lab(T, '점선: 60개 평균', px + pw - 6, py + 16, T.figInk, 'right', 11);
        // 읽기 값
        rT.set((Tb * 1e12).toFixed(3) + ' ps'); rL.set((L * 1e9).toFixed(1) + ' nm');
        rW.set(isFinite(st.tau) ? (2 * Math.PI / Tb * st.tau).toFixed(2) : '∞');
        var vth = vdTheory(st.E, st.tau, st.hole);
        var meas = '';
        if (isFinite(st.tau) && hist.length > 20 && tsim > 4 * Tb) {
          var hA = null; for (var k2 = 0; k2 < hist.length; k2++) if (hist[k2].t >= tsim - 3 * Tb) { hA = hist[k2]; break; }
          var hB = hist[hist.length - 1]; if (hA && hB.t > hA.t) meas = ', 무리 평균 ' + ((hB.m - hA.m) / (hB.t - hA.t) / 1e3).toFixed(1) + ' km/s';
        }
        rV.set(isFinite(st.tau) ? '이론 ' + (vth / 1e3).toFixed(1).replace('-', '−') + ' km/s' + meas.replace('-', '−') : '0 (한 주기 평균)');
      }
      var loop = api.loop(function (dt) { if (dt > 0) { advance(dt * RATE); paint(); } });
      api.onResize(paint);
      reset();
      if (api.reduced) runFor(3 * TB(st.E)); else paint();
    },
  });
})();
