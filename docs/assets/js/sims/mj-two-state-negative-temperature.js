/* 열·통계물리학 2: 2상태 상자성체의 S(U), 1/T(U), T(U)와 음의 온도 — 스핀 뒤집기, 자기장 반전, 양의 온도 열원(아인슈타인 고체)과의 열 접촉 */
Sims.register('mj-two-state-negative-temperature', {
  title: '2상태 상자성체와 음의 온도 — 반전시키고 열원에 대 보기',
  caption: '에너지 슬라이더나 「스핀 하나 뒤집기」로 위 스핀 수 N_↑를 바꾸며 세 그래프 위의 점을 따라가 보자. U > 0이 되면 S(U)의 기울기가 음수가 되어 T < 0이고, U = 0을 지날 때 T는 +∞에서 −∞로 건너뛰지만 가운데 그래프의 μ_BB/k_BT(곧 1/T)는 매끄럽게 0을 지난다. 「자기장 반전」은 퍼셀–파운드 실험처럼 스핀이 따라가지 못할 만큼 빠르게 장을 뒤집은 것으로, 장의 방향을 기준으로 보면 모든 스핀이 뒤집혀 U → −U가 된다. 「열 접촉」을 켜면 스핀계가 양의 온도의 열원(진동자 수가 스핀 수의 10배인 아인슈타인 고체, 양자 하나 = 2μ_BB)과 에너지를 주고받는다. 음의 온도에서 접촉시키면 언제나 스핀계가 에너지를 잃어 U = 0(T = ±∞)을 지나 양의 온도로 내려온다. 가정: 스핀끼리의 상호작용 무시, 교환 규칙은 무작위로 고른 스핀 하나와 진동자 하나 사이에서 양자 하나를 옮기는 것(합친 계의 모든 미시 상태가 같은 확률이 되는 규칙). 점선 곡선은 스털링 근사, 점은 정확한 ln C(N, N_↑)이다.',
  init: function (api) {
    var P = 'mj-two-state-negative-temperature';
    var st = { N: 100, up: 80, contact: false, tR: 2.0, qR: 0, NR: 1000, flow: 0 };
    var spins, trail = [], rnd, osc;
    function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    rnd = mulberry(4242);
    function lgam(x) {
      var s = 0;
      while (x < 8) { s -= Math.log(x); x += 1; }
      var x2 = 1 / (x * x);
      return s + (x - 0.5) * Math.log(x) - x + 0.9189385332046727 + (1 / 12 - x2 * (1 / 360 - x2 * (1 / 1260 - x2 / 1680))) / x;
    }
    function lnC(N, k) { return lgam(N + 1) - lgam(k + 1) - lgam(N - k + 1); }
    function hs(x) { return x <= 0 || x >= 1 ? 0 : -(x * Math.log(x) + (1 - x) * Math.log(1 - x)); }

    /* 스핀 배열: 1 = 위(장과 나란, 에너지 −μ_BB), 0 = 아래 */
    function setUp(k) {
      k = Math.max(0, Math.min(st.N, Math.round(k)));
      var cur = 0, i; for (i = 0; i < st.N; i++) cur += spins[i];
      while (cur < k) { i = (rnd() * st.N) | 0; if (!spins[i]) { spins[i] = 1; cur++; } }
      while (cur > k) { i = (rnd() * st.N) | 0; if (spins[i]) { spins[i] = 0; cur--; } }
      st.up = k;
    }
    function newN(N) {
      var frac = st.up / st.N;
      st.N = N; spins = new Uint8Array(N); st.up = 0; setUp(frac * N);
      resetRes(); trail = [];
    }
    /* 열원: 진동자 NR = 10N, 양자 ε = 2μ_BB, 처음 온도 k_BT_R/μ_BB = tR 에서 q_R = NR/(e^{ε/kT} − 1) */
    function resetRes() {
      st.NR = 10 * st.N; osc = new Int32Array(st.NR);
      var q = Math.round(st.NR / (Math.exp(2 / st.tR) - 1));
      for (var i = 0; i < q; i++) osc[(rnd() * st.NR) | 0]++;
      st.qR = q; st.flow = 0;
    }
    function tRes() { return st.qR > 0 ? 2 / Math.log(1 + st.NR / st.qR) : 0; }
    function exchange(k) {
      var d = 0;
      for (var s = 0; s < k; s++) {
        var i = (rnd() * st.N) | 0, j = (rnd() * st.NR) | 0;
        if (spins[i]) { if (osc[j] > 0) { osc[j]--; st.qR--; spins[i] = 0; st.up--; d += 2; } }   // ↑→↓: 스핀계가 2μ_BB 받음
        else { osc[j]++; st.qR++; spins[i] = 1; st.up++; d -= 2; }                                 // ↓→↑: 스핀계가 2μ_BB 내줌
      }
      st.flow = 0.9 * st.flow + 0.1 * d;
    }

    function u() { return 1 - 2 * st.up / st.N; }          // U/(Nμ_BB)
    function beta() { var dn = st.N - st.up; if (st.up === 0) return -Infinity; if (dn === 0) return Infinity; return 0.5 * Math.log(st.up / dn); }  // μ_BB/k_BT

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.62; }, label: '스핀 격자와 열원, S(U)·1/T·T(U) 그래프 위의 현재 상태' });
    var ctx = cv.ctx;
    var rU = api.readout('N_↑, N_↓ ');
    var rE = api.readout('U/(Nμ_BB) ');
    var rS = api.readout('S/(Nk_B) ');
    var rT = api.readout('k_BT/(μ_BB) ');
    var rB = api.readout('−μ_BB/(k_BT) (클수록 뜨거움) ');
    var rR = api.readout('열원 k_BT_R/(μ_BB) ');

    var g = api.group();
    api.button('스핀 하나 뒤집기 ↑→↓ (U + 2μ_BB)', function () { if (st.up > 0) { setUp(st.up - 1); sE.input.value = u(); syncE(); } draw(); }, { parent: g });
    api.button('스핀 하나 뒤집기 ↓→↑ (U − 2μ_BB)', function () { if (st.up < st.N) { setUp(st.up + 1); sE.input.value = u(); syncE(); } draw(); }, { parent: g });
    var g2 = api.group();
    api.button('자기장 반전 (U → −U)', function () { for (var i = 0; i < st.N; i++) spins[i] = 1 - spins[i]; st.up = st.N - st.up; sE.input.value = u(); syncE(); trail.push(null); draw(); }, { primary: true, parent: g2 });
    var bC = api.button('열 접촉 켜기', function () {
      st.contact = !st.contact; bC.setAttribute('aria-pressed', st.contact ? 'true' : 'false'); bC.textContent = st.contact ? '열 접촉 끄기' : '열 접촉 켜기';
      if (st.contact) { st.flow = 0; if (api.reduced) { exchange(st.N * 20); syncE(); } loop.play(); } else loop.pause();
      draw();
    }, { toggle: true, pressed: false, parent: g2 });
    api.button('열원 처음 온도로', function () { resetRes(); draw(); }, { parent: g2 });

    api.slider({ id: P + '-n', label: '스핀 수 N', min: 1, max: 3, step: 0.001, value: 2,
      format: function (v) { return String(Math.round(Math.pow(10, v))); },
      onInput: function (v) { var N = Math.round(Math.pow(10, v)); if (N !== st.N) { newN(N); sE.input.value = u(); syncE(); draw(); } } });
    var sE = api.slider({ id: P + '-u', label: '에너지 U/(Nμ_BB)', min: -1, max: 1, step: 0.001, value: 1 - 2 * 0.8,
      format: function (v) { return (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toFixed(3); },
      onInput: function (v) { setUp(st.N * (1 - v) / 2); draw(); } });
    function syncE() { var o = api.controls.querySelector('output[for="' + P + '-u"]'); var v = u(); if (o) o.textContent = (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toFixed(3); }
    api.slider({ id: P + '-tr', label: '열원의 처음 온도 k_BT_R/(μ_BB)', min: 0.3, max: 10, step: 0.1, value: st.tR,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.tR = v; resetRes(); draw(); } });

    var acc = 0;
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      if (!st.contact) { loop.pause(); return; }
      acc += st.N * 0.6 * dt;            // 스핀 하나당 초당 약 0.6번 시도
      var k = Math.floor(acc); acc -= k;
      if (k > 0) exchange(k);
      sE.input.value = u(); syncE();
      draw();
    });
    loop.pause();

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
    function lay() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { spin: { x: 8, y: 8, w: w - 16, h: h * 0.26 }, res: { x: 8, y: h * 0.26 + 14, w: w - 16, h: 46 }, g: { x: 70, y: h * 0.26 + 86, w: w - 84, h: h * 0.74 - 130 } };
      var lw = w * 0.34;
      return { spin: { x: 8, y: 8, w: lw - 16, h: h * 0.62 }, res: { x: 8, y: h * 0.62 + 18, w: lw - 16, h: 56 }, g: { x: lw + 70, y: 14, w: w - lw - 84, h: h - 58 } };
    }
    function drawSpins(T, r) {
      var N = st.N, best = null;
      for (var C = 1; C <= N; C++) { var R = Math.ceil(N / C), c = Math.min(r.w / C, (r.h - 18) / R); if (!best || c > best.c) best = { C: C, R: R, c: c }; }
      var c = best.c, x0 = r.x + (r.w - c * best.C) / 2, y0 = r.y + 18;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('스핀 ' + N + '개  (장 B ↑)', r.x, r.y + 11);
      for (var i = 0; i < N; i++) {
        var cx = x0 + (i % best.C + 0.5) * c, cy = y0 + (Math.floor(i / best.C) + 0.5) * c, up = spins[i] === 1;
        var L = c * 0.36, col = up ? T.figBlue : T.figRed;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1, c * 0.08);
        var s = up ? -1 : 1;
        ctx.beginPath(); ctx.moveTo(cx, cy - s * L); ctx.lineTo(cx, cy + s * L * 0.3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy + s * L); ctx.lineTo(cx - L * 0.45, cy + s * L * 0.25); ctx.lineTo(cx + L * 0.45, cy + s * L * 0.25); ctx.closePath(); ctx.fill();
      }
    }
    function drawRes(T, r) {
      ctx.fillStyle = st.contact ? T.figSoftAmber : T.figPanel; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5;
      ctx.fillRect(r.x, r.y, r.w, r.h); ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('열원: 아인슈타인 고체 (진동자 ' + st.NR + '개)', r.x + 6, r.y + 16);
      ctx.font = '12px ' + T.fontBody;
      stext('k_BT_R/μ_BB = ' + tRes().toFixed(2) + (st.contact ? '  · 접촉 중' : '  · 떨어져 있음'), r.x + 6, r.y + 34, 'left', 12);
      if (st.contact && Math.abs(st.flow) > 0.05) {
        ctx.fillStyle = st.flow < 0 ? T.figRed : T.figBlue;
        ctx.fillText(st.flow < 0 ? '에너지: 스핀계 → 열원' : '에너지: 열원 → 스핀계', r.x + 6, r.y + 50);
      }
    }
    function drawGraphs(T, r) {
      var gap = 34, ph = (r.h - 2 * gap) / 3;
      var defs = [
        { y0: r.y, yr: [0, 0.75], yt: [0, 0.2, 0.4, 0.6], lab: 'S/(Nk_B)' },
        { y0: r.y + ph + gap, yr: [-3, 3], yt: [-3, 0, 3], lab: 'μ_BB/(k_BT)' },
        { y0: r.y + 2 * (ph + gap), yr: [-10, 10], yt: [-10, 0, 10], lab: 'k_BT/(μ_BB)' }];
      var X = function (v) { return r.x + (v + 1) / 2 * r.w; };
      var uu = u(), b = beta();
      defs.forEach(function (d, k) {
        var Y = function (v) { return d.y0 + ph - (v - d.yr[0]) / (d.yr[1] - d.yr[0]) * ph; };
        ctx.fillStyle = T.figSoftRed; ctx.fillRect(X(0), d.y0, X(1) - X(0), ph);
        ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
        d.yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); ctx.fillText(String(v).replace('-', '−'), r.x - 4, Y(v) + 4); });
        ctx.textAlign = 'center';
        [-1, -0.5, 0, 0.5, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), d.y0); ctx.lineTo(X(v), d.y0 + ph); ctx.stroke(); ctx.fillText(String(v).replace('-', '−'), X(v), d.y0 + ph + 13); });
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(r.x, d.y0, r.w, ph);
        ctx.fillStyle = T.figInk; stext(d.lab, r.x - 62, d.y0 - 5, 'left', 12);
        // 곡선(스털링)
        ctx.save(); ctx.beginPath(); ctx.rect(r.x, d.y0, r.w, ph); ctx.clip();
        ctx.strokeStyle = [T.figBlue, T.figViolet, T.figRed][k]; ctx.lineWidth = 2; ctx.setLineDash(k === 0 ? [5, 3] : []);
        var started = false;
        ctx.beginPath();
        for (var i = 0; i <= 800; i++) {
          var x = -1 + 2 * i / 800, p = (1 - x) / 2, y;
          if (k === 0) y = hs(p);
          else { if (p <= 0 || p >= 1) { started = false; continue; } var bb = 0.5 * Math.log(p / (1 - p)); y = k === 1 ? bb : (Math.abs(bb) < 1e-9 ? NaN : 1 / bb); }
          if (k === 2 && Math.abs(x) < 1e-9) { started = false; continue; }
          if (!isFinite(y)) { started = false; continue; }
          var yy = Y(Math.max(d.yr[0] - 2, Math.min(d.yr[1] + 2, y)));
          if (k === 2 && i > 0 && (x > 0) !== (-1 + 2 * (i - 1) / 800 > 0)) started = false;
          if (started) ctx.lineTo(X(x), yy); else { ctx.moveTo(X(x), yy); started = true; }
        }
        ctx.stroke(); ctx.setLineDash([]);
        // 정확한 점 (작은 N)
        if (k === 0 && st.N <= 200) {
          ctx.fillStyle = T.figBlue;
          for (var m = 0; m <= st.N; m++) { var xx = 1 - 2 * m / st.N; ctx.beginPath(); ctx.arc(X(xx), Y(lnC(st.N, m) / st.N), st.N <= 40 ? 2.6 : 1.5, 0, 7); ctx.fill(); }
        }
        if (k === 2) { ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(0), d.y0); ctx.lineTo(X(0), d.y0 + ph); ctx.stroke(); ctx.setLineDash([]); }
        // 지나온 자취(가운데 그래프)
        if (k === 1 && trail.length > 1) {
          ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5; ctx.beginPath(); var on = false;
          trail.forEach(function (t) { if (!t || !isFinite(t[1])) { on = false; return; } var yy2 = Y(Math.max(-3.2, Math.min(3.2, t[1]))); if (on) ctx.lineTo(X(t[0]), yy2); else { ctx.moveTo(X(t[0]), yy2); on = true; } });
          ctx.stroke();
        }
        // 현재 점
        var cy;
        if (k === 0) cy = lnC(st.N, st.up) / st.N;
        else if (k === 1) cy = b;
        else cy = (b === 0) ? (uu <= 0 ? Infinity : -Infinity) : 1 / b;
        var py = isFinite(cy) ? Y(Math.max(d.yr[0], Math.min(d.yr[1], cy))) : (cy > 0 ? d.y0 : d.y0 + ph);
        if (k === 2 && !isFinite(b)) py = Y(0);
        ctx.restore();
        ctx.fillStyle = T.figInk; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(X(uu), py, 6, 0, 7); ctx.fill(); ctx.stroke();
        var off = (isFinite(cy) && cy >= d.yr[0] && cy <= d.yr[1]) ? '' : (cy > 0 ? ' ↑ 범위 밖' : ' ↓ 범위 밖');
        if (k === 2 && b === 0) off = '±∞';   // U = 0: 「범위 밖」 대신 ±∞ 를 왼쪽에 적어 「음의 온도」 글자와 겹치지 않게
        if (off) { ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = uu >= 0 ? 'right' : 'left'; ctx.fillText(off, X(uu) + (uu >= 0 ? -8 : 8), py + (cy > 0 ? 12 : -4)); }
      });
      ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('음의 온도', X(0.5), defs[2].y0 + 14);
      ctx.fillStyle = T.figBlue; ctx.fillText('양의 온도', X(-0.5), defs[2].y0 + 14);
      ctx.fillStyle = T.figInk; stext('U/(Nμ_BB)', r.x + r.w / 2, r.y + r.h + 40, 'center', 12);
    }
    function fmtT(b) {
      if (!isFinite(b)) return b > 0 ? '+0 (모두 ↑)' : '−0 (모두 ↓)';
      if (b === 0) return '±∞';
      var t = 1 / b; return (t < 0 ? '−' : '+') + Math.abs(t).toFixed(2);
    }
    function draw() {
      var T = api.tokens(), L = lay();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var b = beta(), uu = u();
      var last = trail[trail.length - 1];
      if (!last || last[0] !== uu) trail.push([uu, b]);
      if (trail.length > 400) trail = trail.slice(-400);
      drawSpins(T, L.spin); drawRes(T, L.res); drawGraphs(T, L.g);
      rU.set(st.up + ', ' + (st.N - st.up));
      rE.set((uu < 0 ? '−' : uu > 0 ? '+' : '') + Math.abs(uu).toFixed(3));
      rS.set((lnC(st.N, st.up) / st.N).toFixed(3) + ' (최대 ln 2 = 0.693)');
      rT.set(fmtT(b));
      rB.set(!isFinite(b) ? (b > 0 ? '−∞' : '+∞') : ((-b < 0 ? '−' : -b > 0 ? '+' : '') + Math.abs(b).toFixed(3)));
      rR.set(tRes().toFixed(2));
    }
    function subify(root) {
      var wk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
      while (wk.nextNode()) list.push(wk.currentNode);
      list.forEach(function (t) {
        if (!/_[^\s]/.test(t.nodeValue)) return;
        var fr = document.createDocumentFragment();
        t.nodeValue.split(/_(BB|B|R|↑|↓)/).forEach(function (p, i) {
          if (i % 2) { if (p === 'BB') { var s0 = document.createElement('sub'); s0.textContent = 'B'; fr.appendChild(s0); fr.appendChild(document.createTextNode('B')); } else { var s = document.createElement('sub'); s.textContent = p; fr.appendChild(s); } }
          else if (p) fr.appendChild(document.createTextNode(p));
        });
        t.parentNode.replaceChild(fr, t);
      });
    }
    spins = new Uint8Array(st.N); setUp(st.up); resetRes();
    api.onResize(draw);
    draw();
    subify(api.readouts); subify(api.controls);
    var cap = api.root.querySelector('.sim-caption'); if (cap) subify(cap);
  },
});
