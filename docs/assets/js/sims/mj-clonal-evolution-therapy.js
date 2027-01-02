/* 세포생물학 10 세포 사멸과 암: 한 종양 안의 클론 진화와 약물 선택 — 곰페르츠 공동 상한 아래에서 유전형(운전자 변이 수, 약1·약2 내성)별 세포 수를 키우고, 치료를 켜면 민감 클론이 죽고 내성 클론이 남는다 */
Sims.register('mj-clonal-evolution-therapy', {
  title: '클론 진화와 치료 — 내성 아클론은 언제 이미 들어 있을까?',
  caption: '종양은 세포 1 개에서 시작해 곰페르츠 공동 상한 아래에서 자란다: 유전형 i 의 세포 수는 dN_i/dt = [r(1 + s_i)·ln(K/N_총)/ln(K/N₀) − d_i]·N_i (r = 0.05/일, K = 10¹², N₀ = 1). ' +
    '분열할 때마다 확률 u 로 세 가지 변이 — 운전자 변이(선택 계수 +s, 최대 3개), 약 1 내성, 약 2 내성 — 가 각각 생겨 새 아클론을 연다. 세포 1만 개보다 작은 클론은 출생·사망을 무작위로(푸아송), 큰 클론은 식대로 계산한다. ' +
    '총 세포 수가 ‘치료 시작 크기’에 이르면 치료를 시작해 듣는 약이 있는 클론은 하루 0.15 씩 죽고(d = 0.15/일), 모든 약에 내성인 클론은 죽지 않는다(d = 0). 내성 변이는 성장에 손해가 없다고 가정한 단순 모형이다. ' +
    '위 그림(뮐러 플롯)의 높이는 log₁₀(총 세포 수), 색 띠의 두께는 각 아클론의 비율이고, 아래 그림은 아클론별 세포 수(로그)이다. 민감 클론은 운전자 변이 수에 따라 연파랑(0개, 아래 그림에서는 굵은 파랑)·청록(1개)·초록(2개)·회색(3개)이다. ' +
    '이 모형에서는 첫 세포가 이미 자라는 암세포이고 늦게 생긴 운전자 아클론의 이점이 상한에 가까워질수록 줄어들므로, 치료 전 운전자 아클론은 대개 전체의 100만분의 1~100분의 1 에 머물러 뮐러 플롯에서는 거의 보이지 않는다 — 아래 그림에서 더 가파르게 오르는 선으로 본다. 뮐러 플롯에서 한 아클론이 종양을 차지하는 선택은 치료 뒤 내성 아클론에서 뚜렷하다. ' +
    '‘치료 시작 때 내성 세포’는 그때까지 일어난 내성 변이의 횟수(평균 약 Nu, 예제 9 의 λ)가 아니라 그 자손까지 센 세포 수이다. 일찍 생긴 변이일수록 종양과 함께 오래 불어나므로 이 값은 대개 Nu 보다 몇 배 크고, 반복할 때마다 크게 흔들린다(루리아–델브뤽 요동). 값을 바꾼 뒤 ‘새 종양으로 다시 시작’을 누르고, 치료 시작 크기와 약의 수에 따라 ‘20번 반복’의 재발 비율이 어떻게 달라지는지 비교해 보자. 원리 이해용 모형이며 실제 치료 판단의 근거가 아니다.',
  init: function (api) {
    var R = 0.05, LK = Math.log(1e12), KMAX = 3, DKILL = 0.15, DT = 0.5, TMAX = 6000;
    var P = { lu: -7, s: 0.1, lstart: 9, drugs: 1 };
    var sim, loop, T0;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '아클론의 비율을 쌓은 뮐러 플롯과 아클론별 세포 수 그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('시간  '), rN = api.readout('총 세포 수  '), rC = api.readout('아클론 수  '), rRes = api.readout('치료 시작 때 내성 세포  '), rOut = api.readout('결과  '), rB = api.readout('20번 반복  ');

    function gauss() { var a = Math.random() || 1e-12, b = Math.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }
    function pois(m) {
      if (m <= 0) return 0;
      if (m < 30) { var L = Math.exp(-m), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
      return Math.max(0, Math.round(m + Math.sqrt(m) * gauss()));
    }
    function key(k, a, b) { return k * 4 + a * 2 + b; }
    function newSim() {
      var S = { t: 0, g: [], treat: false, tStart: null, resAtStart: null, out: null, tOut: null, hist: [], lastH: -1e9, u: Math.pow(10, P.lu), s: P.s, start: Math.pow(10, P.lstart), drugs: P.drugs };
      for (var i = 0; i < (KMAX + 1) * 4; i++) S.g.push(null);
      S.g[0] = { k: 0, a: 0, b: 0, N: 1, parent: -1, born: 0, id: 0 };
      return S;
    }
    function sensitive(G, S) { return S.drugs === 1 ? !G.a : !(G.a && G.b); }
    function total(S) { var n = 0; S.g.forEach(function (G) { if (G) n += G.N; }); return n; }
    function addMut(S, from, k, a, b, m) {
      if (m <= 0) return;
      var id = key(k, a, b), G = S.g[id];
      if (!G) { G = S.g[id] = { k: k, a: a, b: b, N: 0, parent: from, born: S.t, id: id }; }
      G.N += m;
    }
    function step(S) {
      var Nt = total(S);
      var L = Nt < 1 ? 1 : Math.max(0, Math.log(1e12 / Nt) / LK);
      if (!S.treat && !S.out && Nt >= S.start) {
        S.treat = true; S.tStart = S.t;
        var r1 = 0, r2 = 0;
        S.g.forEach(function (G) { if (G && G.N > 0) { if (G.a) r1 += G.N; if (G.a && G.b) r2 += G.N; } });
        S.resAtStart = S.drugs === 1 ? r1 : r2;
      }
      var adds = [];
      for (var i = 0; i < S.g.length; i++) {
        var G = S.g[i]; if (!G || G.N <= 0) continue;
        var b = R * (1 + G.k * S.s) * L, d = (S.treat && sensitive(G, S)) ? DKILL : 0;
        var div = b * G.N * DT;
        var u = S.u, md = G.k < KMAX ? pois(u * div) : 0, ma = !G.a ? pois(u * div) : 0, mb = (S.drugs === 2 && !G.b) ? pois(u * div) : 0;
        if (md) adds.push([i, G.k + 1, G.a, G.b, md]);
        if (ma) adds.push([i, G.k, 1, G.b, ma]);
        if (mb) adds.push([i, G.k, G.a, 1, mb]);
        if (G.N < 1e4) { G.N += pois(b * G.N * DT) - Math.min(G.N, pois(d * G.N * DT)); }
        else G.N *= Math.exp((b - d) * DT);
        if (G.N < 0.5) G.N = 0;
      }
      adds.forEach(function (q) { addMut(S, q[0], q[1], q[2], q[3], q[4]); });
      S.t += DT;
      Nt = total(S);
      if (S.treat && !S.out) {
        if (Nt < 1) { S.out = 'cure'; S.tOut = S.t; }
        else if (S.t > S.tStart + 30 && Nt >= S.start) { S.out = 'relapse'; S.tOut = S.t; }
      }
      if (!S.out && S.t >= TMAX) { S.out = 'time'; S.tOut = S.t; }
    }
    function record(S, force) {
      if (!force && S.t - S.lastH < 5) return;
      S.lastH = S.t;
      S.hist.push({ t: S.t, N: S.g.map(function (G) { return G ? G.N : 0; }) });
    }
    function finished(S) { return S.out && S.t >= S.tOut + (S.out === 'relapse' ? 150 : 60); }

    // 색: 민감(파랑 계열, 운전자 수로 구분), 약1 내성 주황, 약2 내성 보라, 둘 다 빨강
    function gcolor(T, G) {
      if (G.a && G.b) return [T.figRed, T.figSoftRed][G.k % 2];
      if (G.a) return [T.figAmber, T.figSoftAmber][G.k % 2];
      if (G.b) return [T.figViolet, T.figSoftViolet][G.k % 2];
      return [T.figSoftBlue, T.figTeal, T.figGreen, T.figMuted][G.k];
    }
    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function sci(v) {
      if (v < 1) return '0';
      if (v < 1e4) return String(Math.round(v));
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      return m.toFixed(1) + '×10' + sup(e);
    }
    function fexp(v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); return (Math.abs(m - 1) < 1e-6 ? '' : m.toFixed(1) + '×') + '10' + sup(e); }
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }

    function children(S) {
      var ch = S.g.map(function () { return []; });
      S.g.forEach(function (G) { if (G && G.parent >= 0) ch[G.parent].push(G.id); });
      ch.forEach(function (c) { c.sort(function (p, q) { return S.g[p].born - S.g[q].born; }); });
      return ch;
    }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, S = sim;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var padL = narrow ? 40 : 52, padR = 12;
      var top1 = 22, h1 = h * 0.46, top2 = top1 + h1 + 40, h2 = h - top2 - 34;
      var tmax = Math.max(1500, Math.ceil((S.t + 100) / 500) * 500);
      var X = function (t) { return padL + t / tmax * (w - padL - padR); };
      var x0 = padL, x1 = w - padR;
      // 패널 1: 뮐러 플롯
      var Y1 = function (v) { return top1 + h1 - v / 12 * h1; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, top1); ctx.lineTo(x0, top1 + h1); ctx.lineTo(x1, top1 + h1); ctx.stroke();
      for (var e = 0; e <= 12; e += 3) { txt('10' + sup(e), x0 - 5, Y1(e) + 4, T.figMuted, 'right', false, 11); }
      txt('뮐러 플롯: 높이 = log₁₀ 총 세포 수, 색 띠 = 아클론 비율', x0 + 4, top1 - 8, T.figInk, 'left', true, 12);
      var H = S.hist, ch = children(S);
      if (H.length > 1) {
        // 각 시점의 띠 위치 계산
        var bands = S.g.map(function () { return []; });
        H.forEach(function (hp) {
          var sub = new Array(S.g.length).fill(0);
          var tot = 0; hp.N.forEach(function (n) { tot += n; });
          function subtree(i) { var v = hp.N[i]; ch[i].forEach(function (c) { v += subtree(c); }); sub[i] = v; return v; }
          subtree(0);
          var hgt = tot >= 1 ? Math.log10(tot) : 0;
          function place(i, y0) {
            bands[i].push([hp.t, y0, y0 + sub[i]]);
            var st = y0 + hp.N[i] / 2;
            ch[i].forEach(function (c) { place(c, st); st += sub[c]; });
          }
          place(0, 0);
          bands.forEach(function (b) { var last = b[b.length - 1]; if (last && last[0] === hp.t) { last[1] = tot > 0 ? last[1] / tot * hgt : 0; last[2] = tot > 0 ? last[2] / tot * hgt : 0; } });
        });
        var order = [];
        (function walk(i) { order.push(i); ch[i].forEach(walk); })(0);
        order.forEach(function (i) {
          var b = bands[i]; if (!S.g[i] || b.length < 2) return;
          ctx.beginPath();
          b.forEach(function (p, j) { var X0 = X(p[0]), Yt = Y1(p[2]); if (j) ctx.lineTo(X0, Yt); else ctx.moveTo(X0, Yt); });
          for (var j = b.length - 1; j >= 0; j--) ctx.lineTo(X(b[j][0]), Y1(b[j][1]));
          ctx.closePath(); ctx.fillStyle = gcolor(T, S.g[i]); ctx.fill();
        });
      }
      // 치료 표시
      function treatMarks(Ytop, Ybot) {
        if (S.tStart != null) {
          ctx.fillStyle = T.figSoftViolet; ctx.globalAlpha = 0.35;
          ctx.fillRect(X(S.tStart), Ytop, X(S.out ? S.tOut : S.t) - X(S.tStart) + (S.out === 'relapse' ? X(S.t) - X(S.tOut) : 0), Ybot - Ytop);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figViolet; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(S.tStart), Ytop); ctx.lineTo(X(S.tStart), Ybot); ctx.stroke(); ctx.setLineDash([]);
        }
      }
      treatMarks(top1, top1 + h1);
      if (S.tStart != null) txt('치료 시작', X(S.tStart) + 4, top1 + 12, T.figViolet, 'left', true, 11);
      // 패널 2: 아클론별 log N
      var Y2 = function (v) { return top2 + h2 - v / 12 * h2; };
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(x0, top2); ctx.lineTo(x0, top2 + h2); ctx.lineTo(x1, top2 + h2); ctx.stroke();
      for (e = 0; e <= 12; e += 3) txt('10' + sup(e), x0 - 5, Y2(e) + 4, T.figMuted, 'right', false, 11);
      txt('아클론별 세포 수(로그)', x0 + 4, top2 - 8, T.figInk, 'left', true, 12);
      treatMarks(top2, top2 + h2);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(x0, Y2(Math.log10(S.start))); ctx.lineTo(x1, Y2(Math.log10(S.start))); ctx.stroke(); ctx.setLineDash([]);
      txt('치료 시작 크기', x1 - 2, Y2(Math.log10(S.start)) - 4, T.figMuted, 'right', false, 11);
      S.g.forEach(function (G, i) {
        if (!G) return;
        ctx.strokeStyle = gcolor(T, G); ctx.lineWidth = G.k === 0 && !G.a && !G.b ? 2.6 : 1.8;
        if (G.k === 0 && !G.a && !G.b) ctx.strokeStyle = T.figBlue;
        ctx.beginPath(); var on = false;
        H.forEach(function (hp) { var n = hp.N[i]; if (n >= 1) { var xx = X(hp.t), yy = Y2(Math.log10(n)); if (on) ctx.lineTo(xx, yy); else { ctx.moveTo(xx, yy); on = true; } } else on = false; });
        ctx.stroke();
      });
      ctx.lineWidth = 1;
      // 시간 눈금
      for (var tt = 0; tt <= tmax; tt += (tmax > 3000 ? 1000 : 500)) { txt(String(tt), X(tt), top2 + h2 + 15, T.figMuted, 'center', false, 11); }
      txt('시간 (일) →', x1, top2 - 8, T.figMuted, 'right', false, 11);
      // 범례
      var lg = [[T.figSoftBlue, '민감'], [T.figAmber, '약1 내성'], [T.figViolet, '약2 내성'], [T.figRed, '둘 다 내성']];
      var lx = narrow ? x0 + 4 : x0 + 8, ly = top2 + h2 + 30;
      if (S.drugs === 1) lg = lg.slice(0, 2);
      lg.forEach(function (q, j) { ctx.fillStyle = q[0]; ctx.fillRect(lx + j * (narrow ? 66 : 84), ly - 9, 10, 10); txt(q[1], lx + j * (narrow ? 66 : 84) + 14, ly, T.figInk, 'left', false, 11); });
      // 읽기 값
      var Nt = total(S), nc = 0; S.g.forEach(function (G) { if (G && G.N >= 1) nc++; });
      rT.set(Math.round(S.t) + ' 일');
      rN.set(sci(Nt));
      rC.set(nc + '개');
      rRes.set(S.resAtStart == null ? '–' : (S.resAtStart < 1 ? '없음' : sci(S.resAtStart) + '개') + (S.drugs === 2 ? ' (두 약 모두)' : ''));
      rOut.set(S.out === 'cure' ? '모든 세포 사멸(재발 없음)' : S.out === 'relapse' ? '재발 — 내성 클론이 다시 키움' : S.out === 'time' ? '시간 끝' : S.treat ? '치료 중' : '치료 전 성장');
    }
    function tick(dt) {
      var n = Math.round(dt * 240);  // 1초에 약 120일
      for (var i = 0; i < n && !finished(sim); i++) { step(sim); record(sim); }
      record(sim, true);
      draw();
      if (finished(sim)) loop.pause();
    }
    function runToEnd(S) { var c = 0; while (!finished(S) && c < 40000) { step(S); record(S); c++; } record(S, true); }
    function restart() { sim = newSim(); record(sim, true); rB.set('–'); if (api.reduced) { runToEnd(sim); draw(); } else { draw(); loop.play(); } }

    api.slider({ id: 'mj-clonal-evolution-therapy-u', label: '돌연변이율 u (분열당, 변이 하나)', min: -9, max: -6, step: 0.1, value: P.lu, format: function (v) { return fexp(v); }, onInput: function (v) { P.lu = v; } });
    api.slider({ id: 'mj-clonal-evolution-therapy-s', label: '운전자 변이의 선택 계수 s', min: 0, max: 0.5, step: 0.01, value: P.s, format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.s = v; } });
    api.slider({ id: 'mj-clonal-evolution-therapy-start', label: '치료 시작 크기 (세포 수)', min: 6, max: 11, step: 0.5, value: P.lstart, format: function (v) { return fexp(v); }, onInput: function (v) { P.lstart = v; } });
    var g1 = api.group();
    var db = [1, 2].map(function (n) { return api.button('약 ' + n + '개', function () { P.drugs = n; db.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k + 1 === n)); }); }, { toggle: true, pressed: n === 1, parent: g1 }); });
    var g2 = api.group();
    api.button('새 종양으로 다시 시작', function () { restart(); }, { primary: true, parent: g2 });
    api.button('재생 / 멈춤', function () { if (loop.playing) loop.pause(); else if (!finished(sim)) loop.play(); }, { parent: g2 });
    api.button('끝까지 바로 계산', function () { loop.pause(); runToEnd(sim); draw(); }, { parent: g2 });
    api.button('20번 반복해 재발 비율 보기', function () {
      var rel = 0, cure = 0;
      for (var k = 0; k < 20; k++) { var S = newSim(); S.lastH = 1e12; runToEnd(S); if (S.out === 'relapse') rel++; else if (S.out === 'cure') cure++; }
      rB.set('재발 ' + rel + '번, 사멸 ' + cure + '번 (약 ' + P.drugs + '개, 시작 ' + sci(Math.pow(10, P.lstart)) + ')');
    }, { parent: g2 });
    loop = api.loop(function (dt) { tick(dt); });
    api.onResize(draw); api.onTheme(draw);
    sim = newSim(); record(sim, true);
    if (api.reduced) { runToEnd(sim); }
    draw();
  },
});
