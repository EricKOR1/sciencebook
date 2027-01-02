/* 진화생물학 7 ⑫ — 출생–사망 다양화 모형 실험대.
   확률 궤적 여러 개를 띠로 겹치고 결정론적 해를 굵은 선으로 얹는다. 표본 추출을 걸어 경계 교차법으로
   p·q 를 되찾아 참값과 견준다. 난수 씨앗 고정, 기록 그래프는 빈 채로 시작. */
Sims.register('mj-birth-death-diversification', {
  title: '출생–사망 다양화 모형 — 같은 p·q 에서도 궤적은 흔들린다',
  caption: '출현률 p 와 멸종률 q, 처음 분류군 수, 대량 멸종의 세기를 바꾸고 「돌리기」를 눌러 보라. 왼쪽 로그 그래프에 확률 궤적이 겹쳐 쌓이고, 굵은 선이 결정론적 해 N₀·exp((p−q)t) 다. p = q 로 두어도 궤적이 크게 흔들리는 것이 핵심이다. 오른쪽은 같은 모의 실험에서 얻은 생존 곡선과 지속 기간 분포이며, 아래 읽기 값은 참 p·q 와, 산출 범위에 발견 확률을 걸어 추출한 뒤 경계 교차법으로 되찾은 추정값을 나란히 보여 준다. 가정: 시간 걸음 0.25 Myr, 모의 기간 100 Myr, 대량 멸종은 60 Myr 시점에 한 번, 분류군 수는 800개에서 멈춘다. 난수 씨앗은 고정되어 있다.',
  init: function (api) {
    var T_END = 100, DT = 0.25, NCAP = 800, BIN = 1.0, XB = 5.0, MEXT_T = 60;
    var st = { p: 0.08, q: 0.05, n0: 20, mex: 0, psamp: 0.6, runs: [] };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.56; },
      label: '분류군 수의 시간 변화(로그 세로축), 생존 곡선, 지속 기간 분포',
    });
    var ctx = cv.ctx;
    var rTrue = api.readout('참 p · q · r');
    var rEst = api.readout('되찾은 추정 p · q');
    var rN = api.readout('100 Myr 뒤 분류군 수');
    var rDet = api.readout('결정론적 예측');

    api.slider({ id: 'mj-bdd-p', label: '출현률 p (Myr⁻¹)', min: 0, max: 0.3, step: 0.01, value: st.p,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.p = v; clear(); } });
    api.slider({ id: 'mj-bdd-q', label: '멸종률 q (Myr⁻¹)', min: 0, max: 0.3, step: 0.01, value: st.q,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.q = v; clear(); } });
    api.slider({ id: 'mj-bdd-n0', label: '처음 분류군 수', min: 1, max: 100, step: 1, value: st.n0,
      format: function (v) { return v + '개'; }, onInput: function (v) { st.n0 = v; clear(); } });
    api.slider({ id: 'mj-bdd-mex', label: '대량 멸종 (60 Myr)', min: 0, max: 95, step: 5, value: st.mex,
      format: function (v) { return v === 0 ? '없음' : v + ' % 사라짐'; },
      onInput: function (v) { st.mex = v; clear(); } });
    api.slider({ id: 'mj-bdd-ps', label: '구간당 발견 확률', min: 0.1, max: 1, step: 0.05, value: st.psamp,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.psamp = v; clear(); } });
    api.button('돌리기', function () { addRuns(1); }, { primary: true });
    api.button('10번 더 돌리기', function () { addRuns(10); });
    api.button('비우기', function () { clear(); });

    function rng(seed) {
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function simulate(seed) {
      var R = rng(seed), pd = st.p * DT, qd = st.q * DT;
      var alive = [], taxa = [], series = [];
      for (var i = 0; i < st.n0; i++) { taxa.push({ o: 0, e: -1 }); alive.push(i); }
      var nSteps = Math.round(T_END / DT), nextRec = 0, mexDone = st.mex === 0, capped = false;
      for (var s = 0; s <= nSteps; s++) {
        var t = s * DT;
        while (nextRec <= t + 1e-9 && nextRec <= T_END) { series.push(alive.length); nextRec += BIN; }
        if (!mexDone && t >= MEXT_T) {
          var keep = [];
          for (var k = 0; k < alive.length; k++) {
            if (R() < st.mex / 100) taxa[alive[k]].e = t; else keep.push(alive[k]);
          }
          alive = keep; mexDone = true;
        }
        if (s === nSteps) break;
        var next = [], room = Math.max(0, NCAP - alive.length), born = 0;   // 상한까지 남은 자리만큼만 새로 생긴다
        for (var j = 0; j < alive.length; j++) {
          var id = alive[j];
          if (R() < qd) { taxa[id].e = t + DT; continue; }
          next.push(id);
          if (born < room && R() < pd) { taxa.push({ o: t + DT, e: -1 }); next.push(taxa.length - 1); born++; }
        }
        if (next.length >= NCAP * 0.95) capped = true;
        alive = next;
        if (alive.length === 0) { while (nextRec <= T_END) { series.push(0); nextRec += BIN; } break; }
      }
      while (series.length < Math.round(T_END / BIN) + 1) series.push(alive.length);
      for (var m = 0; m < alive.length; m++) taxa[alive[m]].e = T_END;
      // ── 표본 추출 + 경계 교차법 ──
      var obs = [];
      for (var a2 = 0; a2 < taxa.length; a2++) {
        var tx = taxa[a2], f = -1, l = -1;
        var k0 = Math.floor(tx.o / BIN), k1 = Math.min(Math.round(T_END / BIN) - 1, Math.floor((tx.e - 1e-9) / BIN));
        for (var kk = k0; kk <= k1; kk++) { if (R() < st.psamp) { if (f < 0) f = kk; l = kk; } }
        if (f >= 0) obs.push({ o: f * BIN, e: (l + 1) * BIN });
      }
      var qs = [], ps = [];
      for (var b = XB; b + XB <= T_END; b += XB) {
        var lo = b - XB, hi = b;
        if (st.mex > 0 && lo < MEXT_T && hi > MEXT_T - 1e-9) continue;   // 대량 멸종 구간은 뺀다
        var Nb = 0, Nt = 0, Nbt = 0;
        for (var c = 0; c < obs.length; c++) {
          var cb = obs[c].o <= lo + 1e-9 && obs[c].e >= lo - 1e-9;
          var ctp = obs[c].o <= hi + 1e-9 && obs[c].e >= hi - 1e-9;
          if (cb) Nb++; if (ctp) Nt++; if (cb && ctp) Nbt++;
        }
        if (Nbt > 0 && Nb > Nbt) qs.push(-Math.log(Nbt / Nb) / XB);
        if (Nbt > 0 && Nt > Nbt) ps.push(-Math.log(Nbt / Nt) / XB);
      }
      var mean = function (A) { return A.length ? A.reduce(function (x, y) { return x + y; }, 0) / A.length : NaN; };
      // 지속 기간
      var durs = taxa.filter(function (x) { return x.e > 0 && x.e < T_END; }).map(function (x) { return x.e - x.o; });
      return { series: series, durs: durs, qh: mean(qs), ph: mean(ps), nEnd: alive.length, nTaxa: taxa.length, capped: capped };
    }
    function addRuns(k) {
      for (var i = 0; i < k; i++) st.runs.push(simulate(31337 + st.runs.length * 104729));
      draw(); readouts();
    }
    function clear() { st.runs = []; draw(); readouts(); }

    function readouts() {
      var r = st.p - st.q;
      rTrue.set(st.p.toFixed(2) + ' · ' + st.q.toFixed(2) + ' · ' + (r >= 0 ? '+' : '') + r.toFixed(2) + ' Myr⁻¹');
      rDet.set(st.n0 + ' × exp(' + r.toFixed(2) + ' × 100) = ' + fmtBig(st.n0 * Math.exp(r * T_END)) + '개');
      if (!st.runs.length) { rEst.set('— (아직 돌리지 않음)'); rN.set('—'); return; }
      var ph = 0, qh = 0, cp = 0, cq = 0, ns = [];
      st.runs.forEach(function (R) {
        if (isFinite(R.ph)) { ph += R.ph; cp++; }
        if (isFinite(R.qh)) { qh += R.qh; cq++; }
        ns.push(R.nEnd);
      });
      rEst.set((cp ? (ph / cp).toFixed(3) : '—') + ' · ' + (cq ? (qh / cq).toFixed(3) : '—') + ' Myr⁻¹');
      var mn = Math.min.apply(null, ns), mx = Math.max.apply(null, ns);
      var av = ns.reduce(function (a, b) { return a + b; }, 0) / ns.length;
      var cap = st.runs.some(function (R) { return R.capped; });
      rN.set(fmt(av) + '개' + (st.runs.length > 1 ? '  (' + mn + '~' + mx + ', ' + st.runs.length + '번)' : '')
        + (cap ? ' — 상한 ' + NCAP + '개에 닿음(그 뒤로는 모형이 아니라 상한을 본다)' : ''));
    }
    function fmt(v) { return v >= 1000 ? Math.round(v / 10) * 10 : (v >= 10 ? Math.round(v) : v.toFixed(1)); }
    function fmtBig(v) {
      if (!isFinite(v)) return '—';
      if (v < 1e5) return String(fmt(v));
      var e = Math.floor(Math.log10(v)), SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
      var es = String(e).split('').map(function (c) { return SUP.charAt(+c); }).join('');
      return (v / Math.pow(10, e)).toFixed(1) + ' × 10' + es;
    }

    function box(w, h) {
      if (w < 560) {
        return { L: { x: 8, y: 20, w: w - 16, h: h * 0.44 },
                 S: { x: 8, y: h * 0.50 + 18, w: w - 16, h: h * 0.23 },
                 D: { x: 8, y: h * 0.76 + 18, w: w - 16, h: h * 0.21 } };
      }
      var lw = (w - 24) * 0.56;
      return { L: { x: 8, y: 20, w: lw, h: h - 44 },
               S: { x: lw + 22, y: 20, w: w - lw - 32, h: (h - 62) * 0.52 },
               D: { x: lw + 22, y: 20 + (h - 62) * 0.52 + 26, w: w - lw - 32, h: (h - 62) * 0.48 } };
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, B = box(w, h);
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      drawTraj(T, B.L); drawSurv(T, B.S); drawDur(T, B.D);
    }
    function header(T, r, s) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText(s, r.x, r.y - 6); ctx.font = '12px ' + T.fontBody;
    }
    function drawTraj(T, r) {
      header(T, r, 'A. 분류군 수의 시간 변화 (세로축 로그)');
      var x0 = r.x + 34, x1 = r.x + r.w - 10, y0 = r.y + 14, y1 = r.y + r.h - 22;
      var NHI = Math.max(NCAP, st.n0 * 4), NLO = 1;
      var top = Math.log10(NHI), bot = 0;
      var X = function (t) { return x0 + t / T_END * (x1 - x0); };
      var Y = function (n) { return y1 - (Math.log10(Math.max(NLO, n)) - bot) / (top - bot) * (y1 - y0); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7;
      [1, 10, 100].forEach(function (n) {
        if (n > NHI) return;
        ctx.beginPath(); ctx.moveTo(x0, Y(n)); ctx.lineTo(x1, Y(n)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(String(n), x0 - 4, Y(n) + 4);
      });
      if (st.mex > 0) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(X(MEXT_T), y0); ctx.lineTo(X(MEXT_T), y1); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.fillText('대량 멸종', X(MEXT_T), y0 + 10);
      }
      // 궤적 띠
      if (st.runs.length > 1) {
        var m = st.runs[0].series.length, lo = [], hi = [];
        for (var k = 0; k < m; k++) {
          var vs = st.runs.map(function (R) { return R.series[k]; });
          lo.push(Math.min.apply(null, vs)); hi.push(Math.max.apply(null, vs));
        }
        ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.9; ctx.beginPath();
        for (var a = 0; a < m; a++) ctx.lineTo(X(a * BIN), Y(hi[a]));
        for (var b = m - 1; b >= 0; b--) ctx.lineTo(X(b * BIN), Y(lo[b]));
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1;
      st.runs.forEach(function (R) {
        ctx.beginPath();
        R.series.forEach(function (v, i) { ctx.lineTo(X(i * BIN), Y(v)); });
        ctx.stroke();
      });
      // 결정론적 해
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.beginPath();
      for (var t = 0; t <= T_END; t += 1) {
        var nv = st.n0 * Math.exp((st.p - st.q) * t);
        ctx.lineTo(X(t), Y(nv));
        if (nv > NHI) break;                      // 칸 위로 벗어나면 거기서 끊는다
      }
      ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('굵은 선 = 결정론적 해', x0 + 6, y0 + 10);
      if (!st.runs.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('「돌리기」를 누르면 확률 궤적이 겹쳐 쌓입니다', (x0 + x1) / 2, (y0 + y1) / 2 + 16);
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('시간 (Myr)', (x0 + x1) / 2, y1 + 16);
      ctx.textAlign = 'right'; ctx.fillText(String(T_END), x1, y1 + 16);
    }
    function drawSurv(T, r) {
      header(T, r, 'B. 생존 곡선 (세로축 로그)');
      var x0 = r.x + 30, x1 = r.x + r.w - 10, y0 = r.y + 12, y1 = r.y + r.h - 18;
      var all = [];
      st.runs.forEach(function (R) { all = all.concat(R.durs); });
      if (!all.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('아직 비어 있다', r.x + r.w / 2, r.y + r.h / 2); return;
      }
      var DMAX = 60, pts = [];
      for (var d = 0; d <= DMAX; d += 4) {
        var c = all.filter(function (v) { return v >= d; }).length;
        pts.push([d, c]);
      }
      var NH = pts[0][1] || 1;
      var X = function (d) { return x0 + d / DMAX * (x1 - x0); };
      var Y = function (n) { return y1 - Math.log10(Math.max(1, n)) / Math.log10(Math.max(10, NH)) * (y1 - y0); };
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(function (pq) { if (pq[1] > 0) ctx.lineTo(X(pq[0]), Y(pq[1])); });
      ctx.stroke();
      pts.forEach(function (pq) {
        if (pq[1] <= 0) return;
        ctx.beginPath(); ctx.arc(X(pq[0]), Y(pq[1]), 2.6, 0, 6.2832);
        ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('지속 기간 (Myr)', (x0 + x1) / 2, y1 + 15);
    }
    function drawDur(T, r) {
      header(T, r, 'C. 지속 기간 분포');
      var x0 = r.x + 30, x1 = r.x + r.w - 10, y0 = r.y + 12, y1 = r.y + r.h - 18;
      var all = [];
      st.runs.forEach(function (R) { all = all.concat(R.durs); });
      if (!all.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('아직 비어 있다', r.x + r.w / 2, r.y + r.h / 2); return;
      }
      var NB = 12, DMAX = 60, h = new Array(NB).fill(0);
      all.forEach(function (v) { var k = Math.min(NB - 1, Math.floor(v / (DMAX / NB))); h[k]++; });
      var mx = Math.max.apply(null, h) || 1, bw = (x1 - x0) / NB;
      ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1;
      for (var k2 = 0; k2 < NB; k2++) {
        var bh = h[k2] / mx * (y1 - y0);
        if (bh <= 0) continue;
        ctx.fillRect(x0 + k2 * bw + 1, y1 - bh, bw - 2, bh);
        ctx.strokeRect(x0 + k2 * bw + 1, y1 - bh, bw - 2, bh);
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('지속 기간 (Myr) — 짧은 쪽이 왼쪽', (x0 + x1) / 2, y1 + 15);
    }

    api.onResize(draw);
    api.onTheme(draw);
    clear();
  },
});
