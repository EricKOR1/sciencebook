/* 격자 합과 응집 에너지 — 레너드-존스 격자 합 A₁₂·A₆ 의 껍질별 수렴, 구조별 원자당 에너지 곡선,
   이온 결정의 마델룽 합(껍질 합의 실패와 에브옌 묶음). 고체물리학 2 「결정 결합과 탄성」 ②~⑤ */
Sims.register('mj-lattice-sum-cohesion', {
  title: '격자 합과 응집 에너지',
  caption: '구조를 고르고 껍질 수를 늘려 가며 레너드-존스 격자 합 A₁₂(파랑)·A₆(빨강)의 부분합이 참값(점선)에 다가가는 모습을 보자. A₁₂ 는 첫 껍질에서 거의 끝나지만 A₆ 은 먼 껍질이 오래 보탠다. \'꼬리 보정\'을 켜면 마지막 껍질 너머(반지름 L = 마지막 껍질과 다음 껍질의 중간)를 연속체 적분 4πnL³⁻ᵖ/(p − 3) 으로 더한다. 오른쪽 그래프는 지금의 부분합으로 계산한 원자당 에너지 U/(Nε) = 2(A₁₂x⁻¹² − A₆x⁻⁶) 와 그 최소(평형 거리·응집 에너지)이고, 최소의 곡률에서 부피 탄성률을 구한다. 가는 곡선은 네 구조의 참값 곡선이다. 원소 단추는 표의 ε, σ 로 단위를 바꾸고 실측값(별표)과 비교한다. \'이온 결정\'을 누르면 1차원 사슬과 암염 구조의 마델룽 합을 껍질 합과 에브옌 합(끝을 ½, ¼, ⅛ 로 센 중성 덩어리)으로 비교한다. 짝 퍼텐셜의 합만 고려하고(삼체 힘 무시) 원자는 격자점에 정지해 있다(영점 운동 무시). hcp 는 이상적 c/a = √(8/3) 이다.',
  init: function (api) {
    var SQ2 = Math.SQRT2, SQ3 = Math.sqrt(3);
    // ── 구조: 원자 위치(가장 가까운 이웃 거리 = 1 단위), 원자당 부피 c (R³ 단위), 참값 격자 합
    var STR = {
      sc: { name: '단순 입방(sc)', c: 1, A12: 6.20215, A6: 8.40192 },
      bcc: { name: '체심 입방(bcc)', c: 4 / (3 * SQ3), A12: 9.11418, A6: 12.2537 },
      fcc: { name: '면심 입방(fcc)', c: 1 / SQ2, A12: 12.13188, A6: 14.45392 },
      hcp: { name: '육방 조밀(hcp)', c: 1 / SQ2, A12: 12.13229, A6: 14.45489 }
    };
    var RMAX = 7.0, NSH = 30;
    function build(key) {
      var pts = [], i, j, k, b, M;
      if (key === 'hcp') {
        var c = Math.sqrt(8 / 3);
        for (i = -9; i <= 9; i++) for (j = -9; j <= 9; j++) for (k = -5; k <= 5; k++) {
          var x = i + 0.5 * j, y = j * SQ3 / 2, z = k * c;
          pts.push([x, y, z]);
          pts.push([x + 0.5, y + SQ3 / 6, z + c / 2]);
        }
      } else {
        var basis = key === 'sc' ? [[0, 0, 0]] : key === 'bcc' ? [[0, 0, 0], [0.5, 0.5, 0.5]] : [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]];
        var nn = key === 'sc' ? 1 : key === 'bcc' ? SQ3 / 2 : 1 / SQ2;
        M = Math.ceil(RMAX * nn) + 1;
        for (i = -M; i <= M; i++) for (j = -M; j <= M; j++) for (k = -M; k <= M; k++) for (b = 0; b < basis.length; b++)
          pts.push([(i + basis[b][0]) / nn, (j + basis[b][1]) / nn, (k + basis[b][2]) / nn]);
      }
      var list = [];
      pts.forEach(function (p) { var r = Math.hypot(p[0], p[1], p[2]); if (r > 1e-9 && r < RMAX) list.push({ p: p, r: r }); });
      list.sort(function (a, b) { return a.r - b.r; });
      var shells = [];
      list.forEach(function (a) {
        var s = shells[shells.length - 1];
        if (s && Math.abs(s.r - a.r) < 1e-6) { s.n++; a.sh = shells.length; }
        else { shells.push({ r: a.r, n: 1 }); a.sh = shells.length; }
      });
      return { atoms: list, shells: shells };
    }
    Object.keys(STR).forEach(function (k) { var d = build(k); STR[k].atoms = d.atoms; STR[k].shells = d.shells; });
    function partial(key, n, p, tail) {
      var s = 0, sh = STR[key].shells, i;
      for (i = 0; i < n; i++) s += sh[i].n * Math.pow(sh[i].r, -p);
      if (tail) {
        var L = 0.5 * (sh[n - 1].r + sh[n].r), nd = 1 / STR[key].c;
        s += 4 * Math.PI * nd * Math.pow(L, 3 - p) / (p - 3);
      }
      return s;
    }
    function eq(A12, A6, c) {
      var x0 = Math.pow(2 * A12 / A6, 1 / 6), u0 = -A6 * A6 / (2 * A12);
      var upp = 2 * (156 * A12 * Math.pow(x0, -14) - 42 * A6 * Math.pow(x0, -8));
      return { x0: x0, u0: u0, B: upp / (9 * c * x0) };
    }
    // ── 원소(표의 ε, σ 와 실측)
    var EL = {
      Ne: { eps: 3.1, sig: 2.74, R: 3.13, E: 20, B: 1.1 },
      Ar: { eps: 10.4, sig: 3.40, R: 3.76, E: 80, B: 2.7 },
      Kr: { eps: 14.0, sig: 3.65, R: 4.01, E: 116, B: 3.5 },
      Xe: { eps: 20.0, sig: 3.98, R: 4.35, E: 170, B: 3.6 }
    };
    // ── 이온 결정: 1차원 사슬, 암염 껍질 합, 에브옌 정육면체
    var chainS = [], chainE = [], s = 0, N;
    for (N = 1; N <= NSH; N++) { s += 2 * (N % 2 ? 1 : -1) / N; chainS.push(s); chainE.push(s - (N % 2 ? 1 : -1) / N); }
    var rsShell = (function () {
      var m = {}, i, j, k, out = [], acc = 0;
      for (i = -7; i <= 7; i++) for (j = -7; j <= 7; j++) for (k = -7; k <= 7; k++) {
        var d2 = i * i + j * j + k * k; if (!d2) continue;
        var q = ((i + j + k) % 2 === 0) ? -1 : 1; m[d2] = (m[d2] || 0) + q / Math.sqrt(d2);
      }
      Object.keys(m).map(Number).sort(function (a, b) { return a - b; }).slice(0, NSH).forEach(function (d2) { acc += m[d2]; out.push(acc); });
      return out;
    })();
    function evjen(n) {
      var i, j, k, t = 0;
      for (i = -n; i <= n; i++) for (j = -n; j <= n; j++) for (k = -n; k <= n; k++) {
        if (!i && !j && !k) continue;
        var w = (Math.abs(i) === n ? 0.5 : 1) * (Math.abs(j) === n ? 0.5 : 1) * (Math.abs(k) === n ? 0.5 : 1);
        t += (((i + j + k) % 2 === 0) ? -1 : 1) * w / Math.sqrt(i * i + j * j + k * k);
      }
      return t;
    }
    var evj = []; for (N = 1; N <= 8; N++) evj.push(evjen(N));

    var st = { key: 'fcc', n: 3, tail: false, el: null, ionic: false, chainN: 6, cube: 2 };

    // ── 3D
    var SHC = ['figRed', 'figAmber', 'figGreen', 'figTeal', 'figBlue', 'figViolet'];
    // 화면 왼쪽 위(xs, ys)에 고정되는 이름표: 그 화면 점으로 투영되는 3D 점(깊이 0)을 역회전으로 구한다(돌려도 잘리지 않게)
    function hud(S, xs, ys) {
      var u = Math.min(S.w, S.h * 1.25) * 0.15 * S.zoom, X = (xs - S.w / 2) / u, Y = (S.h / 2 - ys) / u;
      var cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), z1 = -Y * sp;
      return [X * cy - z1 * sy, Y * cp, X * sy + z1 * cy];
    }
    var S = api.scene3d({
      yaw: 0.55, pitch: 0.32, dist: 14, scale: 0.15,
      aspect: function (wd) { return wd < 560 ? 0.9 : 0.42; },
      label: '기준 원자와 이웃 껍질을 색칠한 결정 조각, 또는 암염 구조의 에브옌 정육면체',
      draw: function (g, T, S3) {
        if (st.ionic) {
          var n3 = Math.min(st.cube, 2), i, j, k, d = 1.5 / n3, rf = d / 1.2;   // 정육면체 반변을 1.5 로 고정해 화면 안에 들게
          for (i = -n3; i <= n3; i++) for (j = -n3; j <= n3; j++) for (k = -n3; k <= n3; k++) {
            var w = (Math.abs(i) === n3 ? 0.5 : 1) * (Math.abs(j) === n3 ? 0.5 : 1) * (Math.abs(k) === n3 ? 0.5 : 1);
            var na = (i + j + k) % 2 === 0, ref = !i && !j && !k;
            g.sphere([i * d, k * d, j * d], (ref ? 0.36 : na ? 0.24 : 0.32) * rf, na ? T.figViolet : T.figGreen, { alpha: ref ? 1 : 0.25 + 0.75 * w, outline: ref ? T.figInk : undefined });
          }
          var e = n3 * d, cs = [[-e, -e, -e], [e, -e, -e], [e, e, -e], [-e, e, -e], [-e, -e, e], [e, -e, e], [e, e, e], [-e, e, e]];
          [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (q) { g.line(cs[q[0]], cs[q[1]], T.figMuted, { width: 1.2 }); });
          g.text(hud(S3, 10, 12), '에브옌 정육면체 n = ' + n3 + (st.cube > 2 ? ' (3D 는 2까지)' : '') + ' — 흐릴수록 가중치 작음', { size: 12, color: T.figInk, align: 'left' });
          return;
        }
        var D = STR[st.key], RD = 2.95, sc = 1.05;
        g.sphere([0, 0, 0], 0.3, T.figInk, { outline: T.figInk });
        D.atoms.forEach(function (a) {
          if (a.r > RD) return;
          var p = st.key === 'hcp' ? [a.p[0] * sc, a.p[2] * sc, a.p[1] * sc] : [a.p[0] * sc, a.p[2] * sc, a.p[1] * sc];
          if (a.sh <= st.n) g.sphere(p, 0.2, T[SHC[(a.sh - 1) % SHC.length]], { alpha: 0.95 });
          else g.sphere(p, 0.1, T.figLine, { alpha: 0.6, flat: true });
        });
        var shown = 0; D.shells.forEach(function (sh, i) { if (sh.r <= RD) shown = i + 1; });
        g.text(hud(S3, 10, 12), D.name + ': 껍질 ' + Math.min(st.n, shown) + '개 색칠' + (st.n > shown ? ' (그림은 ' + shown + '째 껍질까지)' : ''), { size: 12, color: T.figInk, align: 'left' });
      }
    });

    // ── 2D 그래프
    var cv = api.canvas({ aspect: function (wd) { return wd < 560 ? 1.35 : 0.42; }, label: '격자 합의 부분합 그래프와 원자당 에너지 곡선, 또는 마델룽 합의 부분합 그래프' });
    var ctx = cv.ctx;
    function frame(T, b, xr, yr, xt, yt, xl, title) {
      var X = function (v) { return b.x + (v - xr[0]) / (xr[1] - xr[0]) * b.w; };
      var Y = function (v) { return b.y + b.h - (v - yr[0]) / (yr[1] - yr[0]) * b.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.setLineDash([2, 4]);
      xt.forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), b.y); ctx.lineTo(X(t), b.y + b.h); ctx.stroke(); });
      yt.forEach(function (t) { ctx.beginPath(); ctx.moveTo(b.x, Y(t)); ctx.lineTo(b.x + b.w, Y(t)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (t) { ctx.fillText(fmt(t), X(t), b.y + b.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (t) { ctx.fillText(fmt(t), b.x - 5, Y(t)); });
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, b.x + b.w / 2, b.y + b.h + 19);
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText(title, b.x, b.y - 5);
      return { X: X, Y: Y };
    }
    function fmt(v) { var s = Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(+v.toFixed(3)); return s.replace('-', '−'); }
    function dot(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
    function hline(F, b, y, col, dash) { ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.setLineDash(dash || [6, 4]); ctx.beginPath(); ctx.moveTo(b.x, F.Y(y)); ctx.lineTo(b.x + b.w, F.Y(y)); ctx.stroke(); ctx.setLineDash([]); }
    function clipTo(b) { ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); }
    function star(x, y, r, col) {
      ctx.fillStyle = col; ctx.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx[i ? 'lineTo' : 'moveTo'](x + rr * Math.cos(a), y + rr * Math.sin(a)); }
      ctx.closePath(); ctx.fill();
    }
    function legend(T, x, y, items) {
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      items.forEach(function (it, i) { dot(x + 5, y + i * 16, 4, it[0]); ctx.fillStyle = T.figInk; ctx.fillText(it[1], x + 14, y + i * 16); });
    }
    function boxes() {
      var w = cv.w, h = cv.h;
      if (w < 560) return [{ x: 50, y: 24, w: w - 66, h: h / 2 - 66 }, { x: 50, y: h / 2 + 22, w: w - 66, h: h / 2 - 66 }];
      return [{ x: 54, y: 24, w: w / 2 - 80, h: h - 66 }, { x: w / 2 + 50, y: 24, w: w / 2 - 66, h: h - 66 }];
    }
    var res = {};
    function draw2d() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var B = boxes();
      if (st.ionic) return drawIonic(T, B);
      var D = STR[st.key], n = st.n, i;
      // ① 부분합
      var lo = Math.floor((D.shells[0].n - 0.6) * 2) / 2, hi = Math.ceil((D.A6 + 0.5) * 2) / 2;
      var yt = []; for (i = Math.ceil(lo); i <= hi; i++) yt.push(i);
      var F1 = frame(T, B[0], [0, NSH + 1], [lo, hi], [1, 5, 10, 15, 20, 25, 30], yt, '껍질 수 n', '① 격자 합의 부분합' + (st.tail ? ' + 꼬리 보정' : ''));
      hline(F1, B[0], D.A12, T.figBlue); hline(F1, B[0], D.A6, T.figRed);
      clipTo(B[0]);
      for (i = 1; i <= n; i++) { dot(F1.X(i), F1.Y(partial(st.key, i, 12, st.tail)), 3.6, T.figBlue); dot(F1.X(i), F1.Y(partial(st.key, i, 6, st.tail)), 3.6, T.figRed); }
      ctx.restore();
      legend(T, B[0].x + B[0].w - 132, B[0].y + B[0].h - 44, [[T.figRed, 'A₆ (점선: 참값)'], [T.figBlue, 'A₁₂ (점선: 참값)']]);
      // ② 에너지 곡선
      var F2 = frame(T, B[1], [0.95, 1.6], [-10, 4], [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6], [-10, -8, -6, -4, -2, 0, 2, 4], 'R/σ', '② 원자당 에너지 U/(Nε)');
      clipTo(B[1]);
      var cols = { sc: T.figMuted, bcc: T.figAmber, fcc: T.figBlue, hcp: T.figViolet };
      function curve(a12, a6, col, wdt, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var k = 0; k <= 260; k++) { var x = 0.95 + 0.65 * k / 260, u = 2 * (a12 * Math.pow(x, -12) - a6 * Math.pow(x, -6)); var yy = F2.Y(Math.max(-12, Math.min(6, u))); if (k) ctx.lineTo(F2.X(x), yy); else ctx.moveTo(F2.X(x), yy); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      Object.keys(STR).forEach(function (k) { curve(STR[k].A12, STR[k].A6, cols[k], 1, [3, 3]); });
      var a12 = partial(st.key, n, 12, st.tail), a6 = partial(st.key, n, 6, st.tail);
      curve(a12, a6, cols[st.key], 2.6);
      var e = eq(a12, a6, D.c); res = { a12: a12, a6: a6, e: e };
      dot(F2.X(e.x0), F2.Y(e.u0), 5, T.figInk);
      if (st.el) { var E = EL[st.el]; star(F2.X(E.R / E.sig), F2.Y(-E.E / E.eps), 8, T.figGreen); }
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText('굵은 선: 지금의 부분합 · 가는 점선: 네 구조의 참값', B[1].x + B[1].w - 6, B[1].y + 6);
      if (st.el) { ctx.fillStyle = T.figGreen; ctx.fillText('★ ' + st.el + ' 실측 (R₀/σ, −E_coh/ε)', B[1].x + B[1].w - 6, B[1].y + 22); }
      readouts();
    }
    function drawIonic(T, B) {
      var i, Nn = st.chainN;
      var F1 = frame(T, B[0], [0, NSH + 1], [0.9, 2.1], [1, 5, 10, 15, 20, 25, 30], [1, 1.2, 1.4, 1.6, 1.8, 2], '항 수 N (한쪽)', '① 1차원 사슬: α 부분합');
      hline(F1, B[0], 2 * Math.log(2), T.figInk);
      clipTo(B[0]);
      for (i = 0; i < Nn; i++) { dot(F1.X(i + 1), F1.Y(chainS[i]), 3.6, T.figMuted); dot(F1.X(i + 1), F1.Y(chainE[i]), 3.2, T.figRed); }
      ctx.restore();
      legend(T, B[0].x + B[0].w - 150, B[0].y + 14, [[T.figMuted, '단순 부분합'], [T.figRed, '에브옌(끝 이온 ½)']]);
      var F2 = frame(T, B[1], [0, NSH + 1], [-10, 12], [1, 5, 10, 15, 20, 25, 30], [-10, -5, 0, 5, 10], '껍질 수 n · 정육면체 n', '② 암염 구조: 마델룽 합');
      hline(F2, B[1], 1.7476, T.figInk);
      clipTo(B[1]);
      for (i = 0; i < Nn; i++) dot(F2.X(i + 1), F2.Y(rsShell[i]), 3.6, T.figMuted);
      for (i = 0; i < st.cube; i++) dot(F2.X(i + 1), F2.Y(evj[i]), 4, T.figRed);
      ctx.restore();
      legend(T, B[1].x + B[1].w - 170, B[1].y + 14, [[T.figMuted, '껍질 합(누적)'], [T.figRed, '에브옌 정육면체 합']]);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('α = 1.7476', B[1].x + 6, F2.Y(1.7476) - 3);
      readouts();
    }
    // ── 조작
    var rA = api.readout('격자 합 '), rE = api.readout('평형 '), rU = api.readout('원소 ');
    function f(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function readouts() {
      if (st.ionic) {
        rA.set('사슬 N = ' + st.chainN + ': 단순 ' + f(chainS[st.chainN - 1], 4) + ', 에브옌 ' + f(chainE[st.chainN - 1], 4) + ' (2 ln 2 = 1.3863)');
        rE.set('암염: 껍질 ' + st.chainN + '개 누적 ' + f(rsShell[st.chainN - 1], 3) + ', 에브옌 n = ' + st.cube + ' → ' + f(evj[st.cube - 1], 4) + ' (α = 1.7476)');
        rU.set('—');
        return;
      }
      var D = STR[st.key], e = res.e;
      rA.set('껍질 ' + st.n + '개' + (st.tail ? ' + 꼬리' : '') + ': A₁₂ = ' + res.a12.toFixed(5) + ', A₆ = ' + res.a6.toFixed(5) + ' (참값 ' + D.A12 + ', ' + D.A6 + ')');
      rE.set('R₀/σ = ' + e.x0.toFixed(4) + ', U/(Nε) = ' + f(e.u0, 3) + ', Bσ³/ε = ' + e.B.toFixed(1));
      if (!st.el) { rU.set('(원소 단추를 누르면 Å, meV, GPa 로)'); return; }
      var E = EL[st.el], pa = E.eps * 1.602176634e-22 / Math.pow(E.sig * 1e-10, 3) / 1e9;
      rU.set(st.el + ': R₀ = ' + (e.x0 * E.sig).toFixed(2) + ' Å (실측 ' + E.R.toFixed(2) + '), E_coh = ' + (-e.u0 * E.eps).toFixed(1) + ' meV (실측 약 ' + E.E + '), B = ' + (e.B * pa).toFixed(1) + ' GPa (실측 약 ' + E.B + ')');
    }
    function redraw() { S.redraw(); draw2d(); }
    var gS = api.group();
    var sBtns = Object.keys(STR).map(function (k) {
      return api.button(k, function () { st.key = k; sBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', Object.keys(STR)[i] === k ? 'true' : 'false'); }); redraw(); }, { toggle: true, pressed: k === st.key, parent: gS });
    });
    var tb = api.button('꼬리 보정', function () { st.tail = !st.tail; tb.setAttribute('aria-pressed', st.tail ? 'true' : 'false'); redraw(); }, { toggle: true, parent: gS });
    var sN = api.slider({ id: 'mj-lsc-n', label: '껍질 수 n (사슬 항 수 N)', min: 1, max: NSH, step: 1, value: st.n, format: function (v) { return v + ''; }, onInput: function (v) { st.n = v; st.chainN = v; redraw(); } });
    var sC = api.slider({ id: 'mj-lsc-cube', label: '에브옌 정육면체 n', min: 1, max: 8, step: 1, value: st.cube, format: function (v) { return v + ''; }, onInput: function (v) { st.cube = v; redraw(); } });
    sC.input.parentNode.style.display = 'none';
    var gE = api.group();
    var eBtns = ['없음 (ε, σ 단위)'].concat(Object.keys(EL)).map(function (k, i) {
      return api.button(k, function () { st.el = i ? k : null; eBtns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); redraw(); }, { toggle: true, pressed: i === 0, parent: gE });
    });
    var ib = api.button('이온 결정(마델룽 합)', function () {
      st.ionic = !st.ionic; ib.setAttribute('aria-pressed', st.ionic ? 'true' : 'false');
      sC.input.parentNode.style.display = st.ionic ? '' : 'none';
      st.chainN = st.n; redraw();
    }, { toggle: true, parent: gE });
    st.chainN = st.n;
    api.onResize(draw2d);
    redraw();
  }
});
