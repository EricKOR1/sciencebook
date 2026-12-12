/* 열·통계물리학 2: 두 아인슈타인 고체의 에너지 양자 마구 교환 — q_A 의 궤적과 히스토그램, 이론 확률 Ω_AΩ_B/Ω_전체 */
Sims.register('mj-einstein-solids-exchange', {
  title: '두 아인슈타인 고체 — 양자를 마구 주고받으면 봉우리로 간다',
  caption: '매 걸음마다 진동자 하나를 무작위로 골라 양자가 있으면 하나를 떼어, 무작위로 고른 진동자(자기 자신일 수도 있다)에게 준다. 이 규칙은 이웃한 미시 상태 사이의 오가는 확률이 같아서, 오래 돌리면 모든 미시 상태를 같은 빈도로 지난다(같은 선험 확률). 「모두 A에」로 시작하면 q_A가 가장 겹침수가 큰 값(진동자 하나당 양자 수가 양쪽에서 같아지는 값)으로 내려가 그 둘레에서 요동하고, 히스토그램이 이론 확률 곡선 Ω_A(N_A, q_A)Ω_B(N_B, q − q_A)/Ω(N_A + N_B, q)에 다가간다. N_A, N_B, q를 모두 10배로 키우면 상대 너비 σ/q가 약 1/√10배로 줄어든다. 온도는 스털링 근사의 k_BT/ε = 1/ln(1 + N/q)이다. 진동자 사이의 결합은 양자를 옮기는 역할만 하고 에너지에는 넣지 않는다.',
  init: function (api) {
    var P = 'mj-einstein-solids-exchange';
    var st = { NA: 30, NB: 60, q: 90, start: 'A', speed: 3, steps: 0, full: false };
    var n, qA, hist, histN, traj, theo, rnd, carry = 0;

    function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    rnd = mulberry(20261211);
    /* ln Γ(x): x ≥ 8 에서 스털링 급수, 그 아래는 되올림 */
    function lgam(x) {
      var s = 0;
      while (x < 8) { s -= Math.log(x); x += 1; }
      var x2 = 1 / (x * x);
      return s + (x - 0.5) * Math.log(x) - x + 0.9189385332046727 + (1 / 12 - x2 * (1 / 360 - x2 * (1 / 1260 - x2 / 1680))) / x;
    }
    function lnOm(N, q) { return lgam(q + N) - lgam(q + 1) - lgam(N); }   // ln C(q+N−1, q)

    function theory() {
      var q = st.q, lnT = lnOm(st.NA + st.NB, q), p = new Float64Array(q + 1), m = 0, m2 = 0, best = 0;
      for (var a = 0; a <= q; a++) { p[a] = Math.exp(lnOm(st.NA, a) + lnOm(st.NB, q - a) - lnT); m += a * p[a]; if (p[a] > p[best]) best = a; }
      for (a = 0; a <= q; a++) m2 += (a - m) * (a - m) * p[a];
      var lo = 0, hi = q, pmax = p[best];
      while (lo < best && p[lo] < pmax * 1e-5) lo++;
      while (hi > best && p[hi] < pmax * 1e-5) hi--;
      theo = { p: p, mean: m, sd: Math.sqrt(m2), best: best, lo: lo, hi: hi, pmax: pmax };
    }
    function reset() {
      var N = st.NA + st.NB, i;
      n = new Int32Array(N);
      if (st.start === 'A') { for (i = 0; i < st.q; i++) n[i % st.NA]++; qA = st.q; }
      else { for (i = 0; i < st.q; i++) n[Math.floor(i * N / st.q)]++; qA = 0; for (i = 0; i < st.NA; i++) qA += n[i]; }
      st.steps = 0; carry = 0;
      hist = new Float64Array(st.q + 1); histN = 0;
      traj = [[0, qA]];
      theory();
    }
    function clearHist() { hist = new Float64Array(st.q + 1); histN = 0; }
    function advance(k) {
      var N = st.NA + st.NB, NA = st.NA, every = Math.max(1, Math.floor(k / 300)), s0 = st.steps;
      for (var s = 0; s < k; s++) {
        var i = (rnd() * N) | 0;
        if (n[i] > 0) {
          var j = (rnd() * N) | 0;
          n[i]--; n[j]++;
          if (i < NA) qA--;
          if (j < NA) qA++;
        }
        hist[qA] += 1; histN++;
        if (k > 300 && s % every === every - 1 && s < k - 1) traj.push([s0 + s + 1, qA]);   // 「한꺼번에 진행」도 궤적을 이어 그린다
      }
      st.steps += k;
      var last = traj[traj.length - 1];
      if (st.steps > last[0]) traj.push([st.steps, qA]);
      if (traj.length > 1600) { var t2 = []; for (var u = 0; u < traj.length; u += 2) t2.push(traj[u]); t2.push(traj[traj.length - 1]); traj = t2; }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.6; }, label: '두 고체의 진동자 격자, q_A의 시간 변화, q_A 히스토그램과 이론 확률' });
    var ctx = cv.ctx;
    var rQ = api.readout('지금 q_A ');
    var rM = api.readout('이론 평균 ⟨q_A⟩ ');
    var rS = api.readout('이론 σ, σ/q ');
    var rT = api.readout('k_BT_A/ε, k_BT_B/ε ');
    var rN = api.readout('걸음 수 ');
    /* 이론 평균·σ 는 탐구 활동 A 결과표의 칸 값이므로 처음에는 숨기고 「이론값 보기」로 연다 */
    var theoSp = [api.readouts.children[1], api.readouts.children[2]];
    theoSp.forEach(function (e) { e.style.display = 'none'; });

    var g = api.group();
    var bPlay = api.button('일시 정지', function () {
      if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '일시 정지'; }
    }, { primary: true, parent: g });
    api.button('한꺼번에 진행', function () { advance(Math.max(20000, 50 * (st.NA + st.NB))); draw(); }, { parent: g });
    api.button('히스토그램 지우기', function () { clearHist(); draw(); }, { parent: g });
    var bTh = api.button('이론값 보기', function () {
      var on = bTh.getAttribute('aria-pressed') !== 'true';
      bTh.setAttribute('aria-pressed', on ? 'true' : 'false'); bTh.textContent = on ? '이론값 숨기기' : '이론값 보기';
      theoSp.forEach(function (e) { e.style.display = on ? '' : 'none'; });
    }, { toggle: true, pressed: false, parent: g });
    var g2 = api.group();
    var bA = api.button('처음: 모두 A에', function () { st.start = 'A'; restart(); }, { toggle: true, pressed: true, parent: g2 });
    var bE = api.button('처음: 고르게 나누기', function () { st.start = 'E'; restart(); }, { toggle: true, pressed: false, parent: g2 });
    var bX = api.button('가로축: 봉우리 확대', function () { st.full = !st.full; bX.textContent = st.full ? '가로축: 0 ~ q 전체' : '가로축: 봉우리 확대'; draw(); }, { parent: g2 });
    var g3 = api.group();
    api.button('활동 B 조건 (30, 60, 90)', function () { setAll(30, 60, 90); }, { parent: g3 });
    api.button('10배 (300, 600, 900)', function () { setAll(300, 600, 900); }, { parent: g3 });
    api.button('④의 표 (100, 200, 300)', function () { setAll(100, 200, 300); }, { parent: g3 });

    function lsl(id, label, max, key) {
      return api.slider({ id: P + '-' + id, label: label, min: 1, max: Math.log10(max), step: 0.001, value: Math.log10(st[key]),
        format: function (v) { return String(Math.round(Math.pow(10, v))); },
        onInput: function (v) { var r = Math.round(Math.pow(10, v)); if (r !== st[key]) { st[key] = r; restart(); } } });
    }
    var sNA = lsl('na', '고체 A의 진동자 수 N_A', 2000, 'NA');
    var sNB = lsl('nb', '고체 B의 진동자 수 N_B', 2000, 'NB');
    var sQ = lsl('q', '전체 양자 수 q', 4000, 'q');
    api.slider({ id: P + '-speed', label: '재생 속도(초당 걸음)', min: 1, max: 6.5, step: 0.01, value: st.speed,
      format: function (v) { var s = Math.pow(10, v); return s >= 1e6 ? (s / 1e6).toFixed(1) + '백만' : s >= 1e4 ? Math.round(s / 1e4) + '만' : String(Math.round(s)); },
      onInput: function (v) { st.speed = v; } });

    function setAll(a, b, q) {   // 슬라이더 눈금(0.001)에 맞춰지면 900 → 899 처럼 어긋나므로 값을 다시 정확히 넣는다
      sNA.set(Math.log10(a)); sNB.set(Math.log10(b)); sQ.set(Math.log10(q));
      st.NA = a; st.NB = b; st.q = q;
      [['na', a], ['nb', b], ['q', q]].forEach(function (z) { var o = api.controls.querySelector('output[for="' + P + '-' + z[0] + '"]'); if (o) o.textContent = String(z[1]); });
      restart(); }
    function restart() {
      bA.setAttribute('aria-pressed', st.start === 'A' ? 'true' : 'false'); bE.setAttribute('aria-pressed', st.start === 'E' ? 'true' : 'false');
      reset(); draw();
    }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      carry += Math.pow(10, st.speed) * dt;
      var k = Math.floor(carry); carry -= k;
      if (k > 0) advance(Math.min(k, 400000));
      draw();
    });

    /* 캔버스 글자에 아래첨자(_A, _B, _전체, _{…})를 작게 내려 쓴다 */
    function stext(s, x, y, align, size, wt) {
      var T0 = api.tokens(), fam = T0.fontBody, parts = [], re = /_(\{[^}]*\}|전체|[A-Za-z↑↓])/g, last = 0, m, w = 0;
      while ((m = re.exec(s))) { if (m.index > last) parts.push([s.slice(last, m.index), 0]); var t = m[1]; if (t[0] === '{') t = t.slice(1, -1); parts.push([t, 1]); last = re.lastIndex; }
      if (last < s.length) parts.push([s.slice(last), 0]);
      var big = (wt ? wt + ' ' : '') + size + 'px ' + fam, small = (wt ? wt + ' ' : '') + Math.round(size * 0.72) + 'px ' + fam;
      parts.forEach(function (p) { ctx.font = p[1] ? small : big; p.push(ctx.measureText(p[0]).width); w += p[2]; });
      var x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
      ctx.textAlign = 'left';
      parts.forEach(function (p) { ctx.font = p[1] ? small : big; ctx.fillText(p[0], x0, y + (p[1] ? size * 0.3 : 0)); x0 += p[2]; });
    }
    function fmtN(v) { return v >= 1e6 ? (v / 1e6).toFixed(2) + '×10⁶' : String(v); }
    function lay() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { lat: { x: 8, y: 22, w: w - 16, h: h * 0.3 }, tr: { x: 50, y: h * 0.3 + 64, w: w - 64, h: h * 0.2 }, hi: { x: 50, y: h * 0.5 + 100, w: w - 64, h: h * 0.5 - 150 } };
      var lw = w * 0.36;
      return { lat: { x: 8, y: 22, w: lw - 16, h: h - 60 }, tr: { x: lw + 48, y: 26, w: w - lw - 62, h: h * 0.3 }, hi: { x: lw + 48, y: h * 0.3 + 76, w: w - lw - 62, h: h * 0.7 - 120 } };
    }
    function drawLattice(T, r) {
      var NA = st.NA, NB = st.NB, best = null;
      for (var R = 1; R <= 200; R++) {
        var ca = Math.ceil(NA / R), cb = Math.ceil(NB / R), cell = Math.min(r.w / (ca + cb + 0.6), (r.h - 20) / R);
        if (!best || cell > best.cell) best = { R: R, ca: ca, cb: cb, cell: cell };
      }
      var c = best.cell, R2 = best.R, avg = Math.max(1, st.q / (NA + NB));
      var x0 = r.x + (r.w - c * (best.ca + best.cb + 0.6)) / 2, y0 = r.y + 16;
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figBlue;
      ctx.fillText('고체 A', x0 + c * best.ca / 2, y0 - 4);
      ctx.fillStyle = T.figAmber; ctx.fillText('고체 B', x0 + c * (best.ca + 0.6 + best.cb / 2), y0 - 4);
      var showNum = c >= 17;
      for (var i = 0; i < NA + NB; i++) {
        var inA = i < NA, k = inA ? i : i - NA, col = Math.floor(k / R2), row = k % R2;
        var x = x0 + (inA ? col : best.ca + 0.6 + col) * c, y = y0 + row * c;
        var a = n[i] === 0 ? 0 : 0.18 + 0.82 * Math.min(1, n[i] / (2.5 * avg));
        ctx.fillStyle = T.figPanel; ctx.fillRect(x + 0.5, y + 0.5, c - 1, c - 1);
        if (c >= 4) { ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.strokeRect(x + 1, y + 1, c - 2, c - 2); }
        if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = inA ? T.figBlue : T.figAmber; ctx.fillRect(x + 0.5, y + 0.5, c - 1, c - 1); ctx.globalAlpha = 1; }
        if (showNum && n[i] > 0) { ctx.fillStyle = a > 0.55 ? T.figPaper : T.figInk; ctx.font = Math.min(13, c * 0.6) + 'px ' + T.fontMono; ctx.fillText(String(n[i]), x + c / 2, y + c / 2 + 4); }
      }
      var xb = x0 + (best.ca + 0.3) * c;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(xb, y0 - 2); ctx.lineTo(xb, y0 + R2 * c + 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('칸 하나 = 진동자 하나, 진할수록 양자가 많다', r.x, Math.min(r.y + r.h + 18, y0 + R2 * c + 18));
    }
    function tk(v) { return v >= 1e6 && v % 1e5 === 0 ? (v / 1e6) + '백만' : v >= 1e4 && v % 1e3 === 0 ? (v / 1e4) + '만' : String(v); }
    function frame(T, r, xmin, xmax, ymin, ymax, xt, yt, xl, yl) {
      var X = function (v) { return r.x + (v - xmin) / (xmax - xmin) * r.w; }, Y = function (v) { return r.y + r.h - (v - ymin) / (ymax - ymin) * r.h; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center'; xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), r.y); ctx.lineTo(X(v), r.y + r.h); ctx.stroke(); ctx.fillText(tk(v), X(v), r.y + r.h + 14); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); ctx.fillText(String(v), r.x - 4, Y(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      ctx.fillStyle = T.figInk; stext(xl, r.x + r.w / 2, r.y + r.h + 30, 'center', 12);
      stext(yl, r.x - 40, r.y - 8, 'left', 12);
      return { X: X, Y: Y };
    }
    function nice(lo, hi, nmax) {
      var raw = (hi - lo) / nmax, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, s = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p, out = [];
      for (var v = Math.ceil(lo / s) * s; v <= hi + 1e-9; v += s) out.push(Math.round(v * 1e6) / 1e6);
      return out;
    }
    function draw() {
      var T = api.tokens(), L = lay();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawLattice(T, L.lat);
      // (1) 궤적
      var tmax = Math.max(st.steps, 1000), r = L.tr;
      var o = frame(T, r, 0, tmax, 0, st.q, nice(0, tmax, 4), nice(0, st.q, 4), '걸음 수', 'q_A');
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(r.x, o.Y(theo.mean)); ctx.lineTo(r.x + r.w, o.Y(theo.mean)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
      traj.forEach(function (p, i) { var x = o.X(p[0]), y = o.Y(p[1]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('이론 평균', r.x + r.w - 2, o.Y(theo.mean) - 4);
      // (2) 히스토그램
      r = L.hi;
      var xmin = st.full ? 0 : theo.lo, xmax = st.full ? st.q : theo.hi;
      if (!st.full) { var pad = Math.max(2, Math.round((xmax - xmin) * 0.08)); xmin = Math.max(0, xmin - pad); xmax = Math.min(st.q, xmax + pad); }
      if (xmax - xmin < 6) { xmin = Math.max(0, xmin - 3); xmax = Math.min(st.q, xmax + 3); }
      var bw = Math.max(1, Math.ceil((xmax - xmin + 1) / 90));
      var bins = [], hm = 0;
      for (var a = xmin; a <= xmax; a += bw) {
        var hsum = 0, tsum = 0;
        for (var b = a; b < a + bw && b <= xmax; b++) { hsum += hist[b]; tsum += theo.p[b]; }
        var hp = histN ? hsum / histN : 0; bins.push([a, hp, tsum]); hm = Math.max(hm, hp, tsum);
      }
      var ymax = hm * 1.12 || 1;
      var yt = nice(0, ymax, 4);
      var o2 = frame(T, r, xmin - 0.5, xmax + 0.5, 0, ymax, nice(xmin, xmax, 5), yt, 'q_A' + (bw > 1 ? ' (막대 하나 = ' + bw + '개 값)' : ''), '확률');
      bins.forEach(function (bn) {
        if (bn[1] <= 0) return;
        ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.8;
        var x1 = o2.X(bn[0] - 0.5), x2 = o2.X(Math.min(bn[0] + bw, xmax + 1) - 0.5);
        ctx.fillRect(x1, o2.Y(bn[1]), x2 - x1, o2.Y(0) - o2.Y(bn[1])); ctx.strokeRect(x1, o2.Y(bn[1]), x2 - x1, o2.Y(0) - o2.Y(bn[1]));
      });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      bins.forEach(function (bn, i) { var x = o2.X(bn[0] + (bw - 1) / 2), y = o2.Y(bn[2]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      if (qA >= xmin - 0.5 && qA <= xmax + 0.5) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(o2.X(qA), r.y); ctx.lineTo(o2.X(qA), r.y + r.h); ctx.stroke();
        ctx.fillStyle = T.figInk; stext(' 지금 q_A ', o2.X(qA), r.y + 10, qA > (xmin + xmax) / 2 ? 'right' : 'left', 11, 600);
      } else {
        ctx.fillStyle = T.figInk; stext('지금 q_A = ' + qA + ' (오른쪽 밖) →', r.x + r.w, r.y + 10, 'right', 11, 600);
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figRed; stext('— 이론 Ω_AΩ_B/Ω_전체', r.x + 4, r.y + 24, 'left', 11);
      ctx.fillStyle = T.figBlue; stext('■ 지나간 q_A의 빈도', r.x + 4, r.y + 38, 'left', 11);
      // 읽기 값
      var tA = qA > 0 ? 1 / Math.log(1 + st.NA / qA) : 0, qB = st.q - qA, tB = qB > 0 ? 1 / Math.log(1 + st.NB / qB) : 0;
      rQ.set(String(qA) + ' (B 쪽 ' + qB + ')');
      rM.set(theo.mean.toFixed(1) + ' (가장 그럴듯한 값 ' + theo.best + ')');
      rS.set(theo.sd.toFixed(2) + ', ' + (theo.sd / st.q).toFixed(4));
      rT.set(tA.toFixed(2) + ', ' + tB.toFixed(2));
      rN.set(fmtN(st.steps));
    }
    function subify(root) {
      var wk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
      while (wk.nextNode()) list.push(wk.currentNode);
      list.forEach(function (t) {
        if (!/_[^\s]/.test(t.nodeValue)) return;
        var fr = document.createDocumentFragment();
        t.nodeValue.split(/_(전체|[A-Za-z])/).forEach(function (p, i) {
          if (i % 2) { var s = document.createElement('sub'); s.textContent = p; fr.appendChild(s); } else if (p) fr.appendChild(document.createTextNode(p));
        });
        t.parentNode.replaceChild(fr, t);
      });
    }
    reset();
    if (api.reduced) { bPlay.textContent = '재생'; }
    api.onResize(draw);
    draw();
    subify(api.readouts); subify(api.controls);
    var cap = api.root.querySelector('.sim-caption'); if (cap) subify(cap);
  },
});
