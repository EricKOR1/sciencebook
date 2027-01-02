/* 식물생리학 7 ③ 지연 음성 되먹임 시계: dx/dt = 1/(1 + x(t−τd)^n) − γx 를 Heun 법(dt 0.02 h)으로 적분해
   진동 문턱(선형 분석), 빛 펄스의 위상 반응 곡선(PRC), 주기 T 의 펄스 열에 대한 동조 여부를 직접 재 보게 한다 */
Sims.register('mj-clock-prc-entrainment', {
  title: '지연 되먹임 시계 — 위상 반응 곡선과 동조 범위',
  caption: '모형: β = K = 1 인 dx/dt = 1/(1 + x(t − τd)^n) − γx(본문의 지연 음성 되먹임 식)를 Heun 법(Δt = 0.02 h)으로 적분했다. 처음 x 는 과거 전체에서 0.1 이다. 빛 펄스는 1 h 동안 생산 항에 "펄스 세기"만큼을 더하는 것으로 단순화했다. 진동의 봉우리(x 가 가장 큰 때)를 주관적 시각 CT 12 로 정하고, 한 주기를 24 CT 시간으로 나누었다. 위상 이동 Δφ 는 펄스 뒤 충분히 지나 다시 자리 잡은 봉우리가 펄스 없는 진동보다 앞서면 +(앞당김), 늦으면 −(늦춤)이며 CT 시간으로 나타낸다. 진동 영역 그림(가로 g/γ, 세로 γτd)의 경계선은 x* 근처의 선형 분석(cos ωτd = −γ/g)이고, 아래 판정은 비선형 식을 직접 푼 결과이다. "PRC 한 점"과 "PRC 전체"로 위상 반응 곡선 그래프를 채우고, "동조 실험"으로 주기 T 마다 1 h 펄스를 줄 때 봉우리가 펄스 뒤 일정한 시각에 고정되는지(동조) 아니면 계속 미끄러지는지 확인하자.',
  init: function (api) {
    var DT = 0.02;
    var st = { td: 7, gam: 0.12, n: 5, ct: 6, amp: 0.5, T: 24 };
    var prc = [], ent = null, last = null, base = null;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.66; }, label: '시계 변수 x 의 시간 변화, 진동 영역 그림, 위상 반응 곡선, 동조 실험의 봉우리 시각' });
    var ctx = cv.ctx;
    var rS = api.readout('판정 ');
    var rP = api.readout('자유 주기 ');
    var rX = api.readout('x* ');
    var rG = api.readout('이득 g ');
    var rC = api.readout('선형 문턱 지연 ');
    var rD = api.readout('마지막 펄스 Δφ ');
    function mn(s) { return String(s).replace(/-/g, '−'); }
    var g1 = api.group();
    var sTd = api.slider({ parent: g1, id: 'mj-clock-prc-entrainment-td', label: '지연 τd (h)', min: 2, max: 12, step: 0.1, value: st.td, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.td = v; reset(); } });
    var sGam = api.slider({ parent: g1, id: 'mj-clock-prc-entrainment-gam', label: '분해 속도 γ (h⁻¹)', min: 0.02, max: 0.4, step: 0.01, value: st.gam, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.gam = v; reset(); } });
    var sN = api.slider({ parent: g1, id: 'mj-clock-prc-entrainment-n', label: '억제의 가파름 n', min: 1, max: 10, step: 1, value: st.n, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.n = v; reset(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-clock-prc-entrainment-ct', label: '펄스를 줄 시각 (CT, h)', min: 0, max: 24, step: 0.5, value: st.ct, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.ct = v; } });
    var sAmp = api.slider({ parent: g2, id: 'mj-clock-prc-entrainment-amp', label: '펄스 세기(1 h 동안 더하는 생산)', min: 0.1, max: 1.5, step: 0.05, value: st.amp, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.amp = v; prc = []; ent = null; last = null; rD.set('–'); draw(); } });
    var sT = api.slider({ parent: g2, id: 'mj-clock-prc-entrainment-T', label: '동조 실험의 펄스 간격 T (h)', min: 18, max: 34, step: 0.5, value: st.T, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.T = v; ent = null; draw(); } });
    var g3 = api.group();
    api.button('PRC 한 점(이 CT 에 펄스)', function () { onePoint(st.ct); draw(); }, { parent: g3, primary: true });
    api.button('PRC 전체(CT 0~24, 1 h 간격)', function () { fullPRC(); draw(); }, { parent: g3 });
    api.button('동조 실험', function () { runEnt(); draw(); }, { parent: g3, primary: true });
    api.button('PRC·동조 지우기', function () { prc = []; ent = null; last = null; rD.set('–'); draw(); }, { parent: g3 });
    var g4 = api.group();
    api.button('활동 A 설정(τd 8, γ 0.15, n 4)', function () { setParams(8, 0.15, 4); }, { parent: g4 });

    function setParams(td, gam, n) {
      sTd.set(td); sGam.set(gam); sN.set(n);
      st.td = td; st.gam = gam; st.n = n; reset();
    }

    /* ── 적분 ── */
    function sim(Tend, pulses, amp) {
      var N = Math.round(Tend / DT), d = Math.round(st.td / DT), n = st.n, g = st.gam;
      var x = new Float64Array(N);
      var P = new Float64Array(N + 1);
      for (var k = 0; k < pulses.length; k++) {
        var i0 = Math.round(pulses[k] / DT), i1 = Math.round((pulses[k] + 1) / DT);
        for (var j = Math.max(0, i0); j < Math.min(N + 1, i1); j++) P[j] = amp;
      }
      for (var i = 0; i < N; i++) x[i] = 0.1;
      for (i = d; i < N - 1; i++) {
        var xd0 = x[i - d], xd1 = x[i - d + 1];
        var k1 = 1 / (1 + Math.pow(xd0, n)) + P[i] - g * x[i];
        var xp = x[i] + DT * k1;
        var k2 = 1 / (1 + Math.pow(xd1, n)) + P[i + 1] - g * xp;
        x[i + 1] = x[i] + DT * 0.5 * (k1 + k2);
      }
      return x;
    }
    function localPeaks(x, tmin) {
      var out = [], i0 = Math.max(1, Math.round(tmin / DT));
      for (var i = i0; i < x.length - 1; i++) {
        if (x[i] > x[i - 1] && x[i] >= x[i + 1]) {
          var y0 = x[i - 1], y1 = x[i], y2 = x[i + 1], den = y0 - 2 * y1 + y2;
          out.push((i + (den !== 0 ? 0.5 * (y0 - y2) / den : 0)) * DT);
        }
      }
      return out;
    }
    // 중간선을 위로 지나는 점 사이의 최댓값 = 주기마다 봉우리 하나(펄스가 만든 작은 꺾임 무시)
    function cyclePeaks(x, tmin) {
      var i0 = Math.round(tmin / DT), mx = -1e9, mi = 1e9, i;
      for (i = i0; i < x.length; i++) { if (x[i] > mx) mx = x[i]; if (x[i] < mi) mi = x[i]; }
      var mid = 0.5 * (mx + mi), up = [];
      for (i = i0; i < x.length - 1; i++) if (x[i] < mid && x[i + 1] >= mid) up.push(i);
      var out = [];
      for (var k = 0; k + 1 < up.length; k++) {
        var b = up[k], best = b;
        for (i = up[k]; i < up[k + 1]; i++) if (x[i] > x[best]) best = i;
        out.push(best * DT);
      }
      return out;
    }
    function amp(x, t0, t1) {
      var mx = -1e9, mi = 1e9;
      for (var i = Math.round(t0 / DT); i < Math.round(t1 / DT); i++) { if (x[i] > mx) mx = x[i]; if (x[i] < mi) mi = x[i]; }
      return mx - mi;
    }
    function xstar() {
      var lo = 1e-6, hi = 1 / st.gam + 1;
      for (var k = 0; k < 80; k++) { var m = 0.5 * (lo + hi); if (1 / (1 + Math.pow(m, st.n)) - st.gam * m > 0) lo = m; else hi = m; }
      return 0.5 * (lo + hi);
    }
    function gain(xs) { return st.n * Math.pow(xs, st.n - 1) / Math.pow(1 + Math.pow(xs, st.n), 2); }
    function critDelay(g, gam) {
      if (g <= gam) return Infinity;
      var w = Math.sqrt(g * g - gam * gam);
      return Math.acos(-gam / g) / w;
    }

    /* ── 바탕 진동 ── */
    function reset() {
      prc = []; ent = null; last = null; rD.set('–');
      var TE = 520, x = sim(TE, [], 0);
      var a1 = amp(x, 320, 420), a2 = amp(x, 420, 520);
      var sustained = a2 > 0.02 && a2 > 0.93 * a1;
      var pk = sustained ? localPeaks(x, 300) : [];
      var tau = null, tref = null;
      if (pk.length > 3) {
        tau = (pk[pk.length - 1] - pk[0]) / (pk.length - 1);
        tref = pk[0];
      } else sustained = false;
      var pkAll = localPeaks(x, st.td + 1);
      var tauD = pkAll.length > 3 ? (pkAll[3] - pkAll[1]) / 2 : null;
      base = { x: x, sustained: sustained, tau: tau, tref: tref, pk: pk, tauD: tauD, a2: a2 };
      var xs = xstar(), g = gain(xs), tc = critDelay(g, st.gam);
      rS.set(sustained ? '지속 진동' : '감쇠 — 정류 상태로 수렴');
      rP.set(sustained ? tau.toFixed(1) + ' h' : (tauD ? '감쇠 진동의 주기 ≈ ' + tauD.toFixed(1) + ' h' : '없음'));
      rX.set(xs.toFixed(3));
      rG.set(g.toFixed(4) + ' h⁻¹ (g/γ ' + (g / st.gam).toFixed(2) + ')');
      rC.set(isFinite(tc) ? tc.toFixed(2) + ' h' : 'g ≤ γ — 진동 불가');
      draw();
    }
    function onePoint(ct) {
      if (!base.sustained) { rD.set('자유 진동이 없어 PRC 를 정의할 수 없다'); return; }
      var tau = base.tau, tref = base.tref;
      var tp = tref + (((ct - 12) % 24) + 24) % 24 / 24 * tau;
      var x2 = sim(520, [tp], st.amp);
      var ref = base.pk.filter(function (p) { return p > tref + 5 * tau; }).slice(0, 3);
      var p2 = localPeaks(x2, tref + 4.5 * tau);
      var s = 0;
      ref.forEach(function (b) {
        var best = p2[0];
        p2.forEach(function (q) { if (Math.abs(q - b) < Math.abs(best - b)) best = q; });
        s += b - best;
      });
      var dphi = s / ref.length * 24 / tau;
      prc = prc.filter(function (p) { return Math.abs(p.ct - ct) > 1e-6; });
      prc.push({ ct: ct, d: dphi });
      prc.sort(function (a, b) { return a.ct - b.ct; });
      last = { x: x2, tp: tp, ct: ct, d: dphi };
      rD.set(mn((dphi >= 0 ? '+' : '') + dphi.toFixed(2)) + ' h (' + (dphi >= 0 ? '앞당김' : '늦춤') + ', CT ' + ct.toFixed(1) + ')');
    }
    function fullPRC() {
      if (!base.sustained) { rD.set('자유 진동이 없어 PRC 를 정의할 수 없다'); return; }
      var keep = st.ct;
      for (var c = 0; c <= 24; c++) onePoint(c);
      onePoint(keep);
    }
    function runEnt() {
      var T = st.T, TT = 1500, pulses = [];
      for (var t = 50; t < TT; t += T) pulses.push(t);
      var x = sim(TT, pulses, st.amp);
      var pk = cyclePeaks(x, 50);
      var rows = pk.map(function (p) {
        var prev = 50; for (var k = 0; k < pulses.length; k++) if (pulses[k] <= p) prev = pulses[k];
        return { t: p, ph: p - prev };
      });
      var tail = rows.filter(function (r) { return r.t > TT - 600; });
      var lo = 1e9, hi = -1e9, per = 0;
      tail.forEach(function (r) { lo = Math.min(lo, r.ph); hi = Math.max(hi, r.ph); });
      if (tail.length > 1) per = (tail[tail.length - 1].t - tail[0].t) / (tail.length - 1);
      // 봉우리가 펄스 바로 앞뒤에 걸리면 0 과 T 로 갈라 보일 수 있으므로 원 위에서 퍼짐을 잰다
      var spread = hi - lo; if (T - spread < spread) spread = T - spread;
      var ok = tail.length > 3 && spread < 0.6 && Math.abs(per - T) < 0.2;
      ent = { T: T, rows: rows, ok: ok, per: per, ph: ok ? tail[tail.length - 1].ph : null, amp: st.amp };
    }

    /* ── 그리기 ── */
    function txt(s, x, y, col, al, sz, T, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.fillText(mn(s), x, y); }
    function frame(r, T) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h); }
    function hline(x0, x1, y, col, dash) { ctx.strokeStyle = col; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]); }
    function vline(x, y0, y1, col, dash) { ctx.strokeStyle = col; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.setLineDash([]); }
    function draw() {
      if (!base) return;
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var rA, rB, rC, rE;
      if (narrow) {
        var hh = (H - 40) / 4;
        rA = { x: 40, y: 26, w: W - 54, h: hh - 56 };
        rB = { x: 40, y: 26 + hh, w: W - 54, h: hh - 56 };
        rC = { x: 40, y: 26 + 2 * hh, w: W - 54, h: hh - 56 };
        rE = { x: 40, y: 26 + 3 * hh, w: W - 54, h: hh - 56 };
      } else {
        var cw = (W - 40) / 2, rh = (H - 30) / 2;
        rA = { x: 50, y: 26, w: cw - 70, h: rh - 62 };
        rC = { x: 50 + cw + 10, y: 26, w: cw - 70, h: rh - 62 };
        rB = { x: 50, y: 26 + rh + 14, w: cw - 70, h: rh - 62 };
        rE = { x: 50 + cw + 10, y: 26 + rh + 14, w: cw - 70, h: rh - 62 };
      }
      drawSeries(rA, T); drawRegion(rB, T); drawPRC(rC, T); drawEnt(rE, T);
    }
    function drawSeries(r, T) {
      var b = base, t0, span;
      if (b.sustained) { t0 = b.tref - 12 / 24 * b.tau; span = 6 * b.tau; } else { t0 = 0; span = 240; }
      var x = b.x, ymax = 0.5;
      var i0 = Math.round(t0 / DT), i1 = Math.min(x.length - 1, Math.round((t0 + span) / DT));
      for (var i = i0; i <= i1; i++) ymax = Math.max(ymax, x[i]);
      if (last) for (i = i0; i <= i1; i++) ymax = Math.max(ymax, last.x[i]);
      ymax = Math.ceil(ymax);
      function X(t) { return r.x + (t - t0) / span * r.w; }
      function Y(v) { return r.y + r.h - v / ymax * r.h; }
      ctx.lineWidth = 1;
      for (var v = 0; v <= ymax; v++) { hline(r.x, r.x + r.w, Y(v), T.figLine); txt(String(v), r.x - 5, Y(v) + 4, T.figMuted, 'right', 11, T); }
      frame(r, T);
      txt(b.sustained ? 'x(t) — 바탕 진동(회색), 펄스 뒤(파랑)' : 'x(t) — 처음 240 h', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
      var step = b.sustained ? b.tau : 48;
      for (var k = 0; k <= span / step + 1e-9; k++) {
        var tt = t0 + k * step;
        vline(X(tt), r.y + r.h, r.y + r.h + 4, T.figInk);
        txt(b.sustained ? String(k) : String(Math.round(tt)), X(tt), r.y + r.h + 16, T.figMuted, 'center', 11, T);
      }
      txt(b.sustained ? '주기(자유 주기 단위), 0 = CT 0' : '시간 (h)', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      if (last && b.sustained) {
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(last.tp), r.y, Math.max(2, X(last.tp + 1) - X(last.tp)), r.h);
        txt('펄스', X(last.tp) + 4, r.y + r.h - 6, T.figAmber, 'left', 11, T);
      }
      function trace(arr, col, w) {
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
        var stp = Math.max(1, Math.floor((i1 - i0) / (r.w * 2)));
        for (var i = i0; i <= i1; i += stp) { var px = X(i * DT), py = Y(arr[i]); if (i === i0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
        ctx.stroke();
      }
      trace(x, last ? T.figMuted : (b.sustained ? T.figBlue : T.figRed), last ? 1.6 : 2.2);
      if (last && b.sustained) trace(last.x, T.figBlue, 2.2);
    }
    function drawRegion(r, T) {
      var xr = [1, 6], yr = [0, 3];
      function X(v) { return r.x + (v - xr[0]) / (xr[1] - xr[0]) * r.w; }
      function Y(v) { return r.y + r.h - (v - yr[0]) / (yr[1] - yr[0]) * r.h; }
      // 경계 γτd = arccos(−1/ρ)/√(ρ²−1)
      var pts = [];
      for (var k = 0; k <= 200; k++) {
        var rho = 1.0005 + (6 - 1.0005) * k / 200, yv = Math.acos(-1 / rho) / Math.sqrt(rho * rho - 1);
        pts.push([X(rho), Y(Math.min(yv, 3))]);
      }
      ctx.fillStyle = T.figSoftViolet; ctx.beginPath(); ctx.moveTo(r.x, r.y);
      pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(r.x + r.w, r.y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = T.figSoftGreen; ctx.beginPath(); ctx.moveTo(r.x, r.y + r.h);
      pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      ctx.lineWidth = 1;
      for (var v = 1; v <= 6; v++) { vline(X(v), r.y + r.h, r.y + r.h + 4, T.figInk); txt(String(v), X(v), r.y + r.h + 16, T.figMuted, 'center', 11, T); }
      for (v = 0; v <= 3; v++) { hline(r.x - 4, r.x, Y(v), T.figInk); txt(String(v), r.x - 6, Y(v) + 4, T.figMuted, 'right', 11, T); }
      frame(r, T);
      txt('진동(선형)', X(4.6), Y(2.3), T.figViolet, 'center', 12, T, true);
      txt('감쇠(선형)', X(1.9), Y(0.35), T.figGreen, 'center', 12, T, true);
      txt('g / γ', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      txt('세로: γτd (무차원 지연) — 선형 분석의 경계', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
      var g = gain(xstar()), px = g / st.gam, py = st.gam * st.td;
      var cx = X(Math.min(px, 6)), cy = Y(Math.min(py, 3));
      ctx.fillStyle = base.sustained ? T.figBlue : T.figRed; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      var lab = '지금 (' + px.toFixed(2) + ', ' + py.toFixed(2) + ')' + (px > 6 || py > 3 ? ' → 그림 밖' : '');
      var right = cx < r.x + r.w * 0.55;
      txt(lab, cx + (right ? 10 : -10), cy - 9, T.figInk, right ? 'left' : 'right', 11, T);
    }
    function drawPRC(r, T) {
      var yr = [-4, 4];
      prc.forEach(function (p) { while (Math.abs(p.d) > yr[1]) { yr = [yr[0] * 2, yr[1] * 2]; } });
      function X(v) { return r.x + v / 24 * r.w; }
      function Y(v) { return r.y + r.h - (v - yr[0]) / (yr[1] - yr[0]) * r.h; }
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X(12), r.y, X(24) - X(12), r.h);
      ctx.lineWidth = 1;
      var ys = yr[1] / 2;
      for (var v = yr[0]; v <= yr[1] + 1e-9; v += ys) { hline(r.x, r.x + r.w, Y(v), v === 0 ? T.figInk : T.figLine); txt((v > 0 ? '+' : '') + v, r.x - 6, Y(v) + 4, T.figMuted, 'right', 11, T); }
      for (v = 0; v <= 24; v += 6) { vline(X(v), r.y + r.h, r.y + r.h + 4, T.figInk); txt(String(v), X(v), r.y + r.h + 16, T.figMuted, 'center', 11, T); }
      frame(r, T);
      txt('위상 반응 곡선 Δφ (h), + 앞당김', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
      txt('펄스를 준 CT (h) — 파란 바탕: 주관적 밤', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      if (!base.sustained) { txt('감쇠 진동 — 자유 주기가 없어 PRC 를 잴 수 없다', r.x + r.w / 2, r.y + r.h / 2 - 12, T.figRed, 'center', 12, T); return; }
      if (!prc.length) { txt('아직 잰 점이 없다', r.x + r.w / 2, Y(yr[1] * 0.75) + 4, T.figMuted, 'center', 12, T); txt('"PRC 한 점" 또는 "PRC 전체"', r.x + r.w / 2, Y(yr[0] * 0.75) + 4, T.figMuted, 'center', 12, T); return; }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      prc.forEach(function (p, i) { if (i) ctx.lineTo(X(p.ct), Y(p.d)); else ctx.moveTo(X(p.ct), Y(p.d)); });
      if (prc.length > 1) ctx.stroke();
      prc.forEach(function (p) {
        ctx.fillStyle = last && Math.abs(p.ct - last.ct) < 1e-6 ? T.figAmber : T.figBlue;
        ctx.beginPath(); ctx.arc(X(p.ct), Y(p.d), 4, 0, 2 * Math.PI); ctx.fill();
      });
      // 동조 실험의 기준선 Δφ = τ − T (CT 시간으로 환산)
      if (ent) {
        var need = (base.tau - ent.T) * 24 / base.tau, yn = Y(Math.max(yr[0], Math.min(yr[1], need)));
        hline(r.x, r.x + r.w, yn, T.figRed, [6, 4]);
        var lab = '필요한 이동 (τ − T)·24/τ = ' + need.toFixed(2);
        ctx.font = '11px ' + T.fontBody;
        var lw = ctx.measureText(lab).width + 8, ly = need > 0 ? r.y + r.h - 8 : r.y + 16;
        ctx.fillStyle = T.figPaper; ctx.fillRect(r.x + r.w / 2 - lw / 2, ly - 12, lw, 16);
        txt(lab, r.x + r.w / 2, ly, T.figRed, 'center', 11, T);
      }
    }
    function drawEnt(r, T) {
      txt('동조 실험: 펄스 뒤 봉우리까지의 시간', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
      if (!ent) {
        frame(r, T);
        txt('T 를 고르고 "동조 실험"을 누른다', r.x + r.w / 2, r.y + r.h / 2 - 6, T.figMuted, 'center', 12, T);
        txt('(펄스 1 h, 첫 펄스는 50 h, 1500 h 까지)', r.x + r.w / 2, r.y + r.h / 2 + 12, T.figMuted, 'center', 11, T);
        return;
      }
      var rows = ent.rows, nmax = rows.length;
      function X(v) { return r.x + v / ent.T * r.w; }
      function Y(i) { return r.y + 6 + i / Math.max(1, nmax - 1) * (r.h - 12); }
      ctx.lineWidth = 1;
      var tk = ent.T <= 24 ? 6 : 8;
      for (var v = 0; v <= ent.T + 1e-9; v += tk) { vline(X(v), r.y, r.y + r.h, T.figLine); txt(String(v), X(v), r.y + r.h + 16, T.figMuted, 'center', 11, T); }
      frame(r, T);
      txt('펄스 시작 뒤 시간 (h), 0 ~ T', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      txt('위 → 아래: 주기 차례', r.x, r.y + r.h + 32, T.figMuted, 'left', 11, T);
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(0), r.y, X(1) - X(0), r.h);
      rows.forEach(function (rw, i) {
        ctx.fillStyle = ent.ok ? T.figGreen : T.figRed;
        ctx.beginPath(); ctx.arc(X(rw.ph), Y(i), 2.6, 0, 2 * Math.PI); ctx.fill();
      });
      var msg = ent.ok ? '동조 — 봉우리가 펄스 뒤 ' + ent.ph.toFixed(1) + ' h 에 고정' : '미끄러짐 — 봉우리 시각이 주기마다 옮겨 간다';
      var bw = Math.min(r.w - 12, ctx.measureText(msg).width + 24);
      ctx.font = '600 12px ' + T.fontBody; bw = Math.min(r.w - 12, ctx.measureText(msg).width + 16);
      ctx.fillStyle = T.figPaper; ctx.fillRect(r.x + r.w - bw - 6, r.y + 6, bw, 20);
      txt(msg, r.x + r.w - 14, r.y + 20, ent.ok ? T.figGreen : T.figRed, 'right', 12, T, true);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    reset();
  }
});
