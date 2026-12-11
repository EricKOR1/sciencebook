/* 양자역학 4 조화 진동자와 연산자 방법: 사다리 연산자 â†, â 의 작용, ψₙ 의 마디·반전성, x̂ 의 띠 행렬과 ⟨x²⟩ 경로 세기 */
Sims.register('mj-ladder-operators', {
  title: '사다리 연산자 탐색기 — â†·â 의 작용과 x̂ 의 행렬 원소',
  caption: '‘â†’와 ‘â’ 단추로 수 상태 |n⟩ 을 한 칸씩 옮겨 보자. 위 그래프는 ψₙ(ξ)(파랑)와 |ψₙ|²(회색 채움), 고전적 전환점 ±√(2n+1)(점선)과 마디(빨간 점)를 보여 준다. 마디는 늘 n 개이고 반전성은 한 칸마다 뒤집힌다. 사다리 그림의 화살표에는 방금 곱해진 계수 √(n+1) 또는 √n 이 적힌다. 아래 행렬은 x̂/x₀ 를 n = 0~10 으로 잘라 낸 것으로, 대각선 바로 위아래에만 √n/√2 가 있다(색이 진할수록 큰 값). 현재 |n⟩ 의 열에서 ⟨n±1|x̂|n⟩ 두 칸을 강조한다. ‘⟨x²⟩ 경로 세기’를 켜면 n 에서 출발해 두 걸음 만에 n 으로 돌아오는 두 경로와 가중치 (n+1)/2, n/2 가 나타나고, 그 합 n + ½ 이 ⟨ξ²⟩ 이다. 단위는 x₀ = √(ħ/mω), 에너지 ħω. 실제로는 â|0⟩ 이 영벡터가 되지만, 여기서는 바닥에 머문 채 알림만 띄운다.',
  init: function (api) {
    var NMAX = 15, MAT = 10;
    var st = { n: 0, last: null, paths: false, msg: '' };
    function psi(n, y) {
      var p0 = Math.pow(Math.PI, -0.25) * Math.exp(-y * y / 2), p1 = Math.SQRT2 * y * p0;
      if (n === 0) return p0;
      for (var j = 1; j < n; j++) { var p2 = Math.sqrt(2 / (j + 1)) * y * p1 - Math.sqrt(j / (j + 1)) * p0; p0 = p1; p1 = p2; }
      return p1;
    }
    function nodes(n) {   // 부호 바뀜을 찾아 이분법으로
      var out = [], a = -Math.sqrt(2 * n + 1) - 0.5, N = 1200, h = 2 * -a / N, pa = psi(n, a);
      for (var i = 1; i <= N; i++) {
        var b = a + h, pb = psi(n, b);
        if (pa === 0) out.push(a); else if (pa * pb < 0) {
          var lo = a, hi = b; for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (psi(n, lo) * psi(n, m) <= 0) hi = m; else lo = m; }
          out.push((lo + hi) / 2);
        }
        a = b; pa = pb;
      }
      return out;
    }
    function sub(n) { return String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }); }
    function f2(x) { return x.toFixed(2); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.8; }, label: '수 상태의 파동 함수, 사다리, x 연산자의 행렬' });
    var ctx = cv.ctx;
    var rN = api.readout('상태 '), rE = api.readout('에너지 '), rNode = api.readout('마디 수 '), rPar = api.readout('반전성 '), rX = api.readout('⟨n±1|x̂|n⟩ ');
    var g1 = api.group();
    api.button('â† (올리기)', function () {
      if (st.n >= NMAX) { st.msg = '이 도구는 n = ' + NMAX + ' 까지만 보여 준다(사다리 자체는 끝이 없다)'; st.last = null; }
      else { st.last = { from: st.n, up: true }; st.n++; st.msg = ''; }
      draw();
    }, { primary: true, parent: g1 });
    api.button('â (내리기)', function () {
      if (st.n === 0) { st.msg = 'â|0⟩ = 0 — 바닥에서 사다리가 끊긴다'; st.last = { from: 0, up: false, zero: true }; }
      else { st.last = { from: st.n, up: false }; st.n--; st.msg = ''; }
      draw();
    }, { primary: true, parent: g1 });
    var pBtn = api.button('⟨x²⟩ 경로 세기', function (b) { st.paths = !st.paths; b.setAttribute('aria-pressed', st.paths ? 'true' : 'false'); draw(); }, { toggle: true, parent: g1 });
    api.button('|0⟩ 으로', function () { st.n = 0; st.last = null; st.msg = ''; draw(); }, { parent: g1 });

    function txt(s, x, y, col, size, align, bold) {
      ctx.fillStyle = col; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody;
      ctx.textAlign = align || 'left'; ctx.fillText(s, x, y);
    }
    function arrow(x1, y1, x2, y2, col, w) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1), hs = 8;
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hs * Math.cos(a - 0.4), y2 - hs * Math.sin(a - 0.4));
      ctx.lineTo(x2 - hs * Math.cos(a + 0.4), y2 - hs * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, n = st.n;
      ctx.clearRect(0, 0, w, h);
      var W, L, M;   // 파동 함수, 사다리, 행렬 칸
      if (narrow) {
        W = { x: 36, y: 22, w: w - 46, h: h * 0.30 };
        L = { x: 10, y: W.y + W.h + 34, w: w - 20, h: h * 0.27 };
        M = { x: 10, y: L.y + L.h + 26, w: w - 20, h: h - (L.y + L.h + 26) - 8 };
      } else {
        var lw = w * 0.6;
        W = { x: 40, y: 22, w: lw - 52, h: h * 0.36 };
        M = { x: 10, y: W.y + W.h + 40, w: lw - 20, h: h - (W.y + W.h + 40) - 8 };
        L = { x: lw + 10, y: 22, w: w - lw - 20, h: h - 30 };
      }
      // ── 파동 함수
      var XR = 7, YR = 0.8;
      var sx = function (x) { return W.x + (x + XR) / (2 * XR) * W.w; }, sy = function (v) { return W.y + W.h / 2 - v / YR * (W.h / 2); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      ctx.strokeRect(W.x, W.y, W.w, W.h);
      ctx.beginPath(); ctx.moveTo(W.x, sy(0)); ctx.lineTo(W.x + W.w, sy(0)); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var t = -6; t <= 6; t += 2) { ctx.fillText(String(t).replace('-', '−'), sx(t), W.y + W.h + 13); }
      ctx.textAlign = 'right'; ctx.fillText('0.5', W.x - 4, sy(0.5) + 4); ctx.fillText('0', W.x - 4, sy(0) + 4); ctx.fillText('−0.5', W.x - 4, sy(-0.5) + 4);
      txt('ξ = x/x₀', W.x + W.w - 2, W.y + W.h + 26, T.figInk, 12, 'right');
      var yt = Math.sqrt(2 * n + 1);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted;
      [-yt, yt].forEach(function (x) { ctx.beginPath(); ctx.moveTo(sx(x), W.y); ctx.lineTo(sx(x), W.y + W.h); ctx.stroke(); });
      ctx.setLineDash([]);
      var NS = 420, i, x;
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.moveTo(sx(-XR), sy(0));
      for (i = 0; i <= NS; i++) { x = -XR + 2 * XR * i / NS; var p = psi(n, x); ctx.lineTo(sx(x), sy(p * p)); }
      ctx.lineTo(sx(XR), sy(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= NS; i++) { x = -XR + 2 * XR * i / NS; var q = psi(n, x); if (i) ctx.lineTo(sx(x), sy(q)); else ctx.moveTo(sx(x), sy(q)); }
      ctx.stroke();
      var nd = nodes(n);
      ctx.fillStyle = T.figRed; nd.forEach(function (z) { ctx.beginPath(); ctx.arc(sx(z), sy(0), 3.5, 0, 7); ctx.fill(); });
      txt('ψ' + sub(n) + '(ξ)', W.x + 6, W.y + 15, T.figBlue, 13, 'left', true);
      txt('|ψ' + sub(n) + '|² (회색)', W.x + 6, W.y + 31, T.figMuted, 12);
      txt('점선: 전환점 ±√(2n+1)', W.x + W.w - 6, W.y + 15, T.figMuted, 11, 'right');

      // ── 사다리
      ctx.strokeStyle = T.rule; ctx.strokeRect(L.x, L.y, L.w, L.h);
      var lo = Math.max(0, n - 3), hi = lo + 6, nl = hi - lo + 1;
      var gap = (L.h - 50) / nl, lyB = L.y + L.h - 22;
      var ly = function (m) { return lyB - (m - lo) * gap; };
      var cx = L.x + Math.max(58, L.w * 0.36), half = Math.min(56, L.w * 0.18);
      txt('사다리 (간격 ħω)', L.x + 6, L.y + 15, T.figInk, 12, 'left', true);
      for (var m = lo; m <= hi; m++) {
        ctx.strokeStyle = m === n ? T.figBlue : T.figLine; ctx.lineWidth = m === n ? 3 : 1.6;
        ctx.beginPath(); ctx.moveTo(cx - half, ly(m)); ctx.lineTo(cx + half, ly(m)); ctx.stroke();
        txt('|' + m + '⟩', cx - half - 6, ly(m) + 4, m === n ? T.figBlue : T.figMuted, 12, 'right', m === n);
      }
      if (lo === 0) { txt('바닥', cx + half + 6, ly(0) + 4, T.figMuted, 11); }
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(cx, ly(n), 6, 0, 7); ctx.fill();
      if (st.last) {
        var lf = st.last, ax = cx + half + 12;
        if (lf.zero) {
          arrow(ax, ly(0) - 2, ax, ly(0) + 14, T.figRed, 2);
          txt('â|0⟩ = 0', ax + 8, ly(0) + 14, T.figRed, 12, 'left', true);
        } else if (lf.up) {
          arrow(ax, ly(lf.from) - 3, ax, ly(lf.from + 1) + 3, T.figGreen, 2.4);
          var ym = (ly(lf.from) + ly(lf.from + 1)) / 2;
          txt('â†', ax + 8, ym - 4, T.figGreen, 13, 'left', true);
          txt('×√' + (lf.from + 1) + ' = ' + f2(Math.sqrt(lf.from + 1)), ax + 8, ym + 12, T.figGreen, 12, 'left', true);
        } else {
          arrow(ax, ly(lf.from) + 3, ax, ly(lf.from - 1) - 3, T.figRed, 2.4);
          var yn = (ly(lf.from) + ly(lf.from - 1)) / 2;
          txt('â', ax + 8, yn - 4, T.figRed, 13, 'left', true);
          txt('×√' + lf.from + ' = ' + f2(Math.sqrt(lf.from)), ax + 8, yn + 12, T.figRed, 12, 'left', true);
        }
      }
      if (st.paths) {
        var px = cx - half * 0.55, pw = half * 0.45;
        // 위로 갔다 내려오기
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.2;
        arrow(px - pw * 0.3, ly(n), px, ly(n + 1) + 2, T.figGreen, 2.2);
        arrow(px, ly(n + 1) + 2, px + pw * 0.3, ly(n) - 1, T.figGreen, 2.2);
        if (n > 0) {
          var qx = cx + half * 0.55;
          arrow(qx - pw * 0.3, ly(n), qx, ly(n - 1) - 2, T.figAmber, 2.2);
          arrow(qx, ly(n - 1) - 2, qx + pw * 0.3, ly(n) + 1, T.figAmber, 2.2);
        }
        var by = L.y + 32;
        txt('위→아래: (√' + (n + 1) + ')²/2 = ' + ((n + 1) / 2), L.x + 6, by, T.figGreen, 12);
        txt('아래→위: (√' + n + ')²/2 = ' + (n / 2) + (n === 0 ? ' (길 없음)' : ''), L.x + 6, by + 16, T.figAmber, 12);
        txt('합 ⟨ξ²⟩ = n + ½ = ' + (n + 0.5), L.x + 6, by + 32, T.figInk, 12, 'left', true);
      }
      if (st.msg) {
        ctx.font = '600 12px ' + T.fontBody; var mw = Math.min(L.w - 8, ctx.measureText(st.msg).width + 10);
        ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.9; ctx.fillRect(L.x + 4, L.y + L.h - 18, mw, 16); ctx.globalAlpha = 1;
        txt(st.msg, L.x + 8, L.y + L.h - 6, T.figRed, 11.5, 'left', true);
      }

      // ── x̂ 행렬
      var lab = '⟨n′|x̂|n⟩/x₀ 행렬 (행 n′, 열 n = 0~' + MAT + ' 로 잘라 냄)';
      txt(lab, M.x + 2, M.y - 8, T.figInk, 12, 'left', true);
      var cs = Math.floor(Math.min((M.w - 26) / (MAT + 1), (M.h - 22) / (MAT + 1)));
      var mx0 = M.x + 22 + Math.max(0, (M.w - 22 - cs * (MAT + 1)) / 2 - (narrow ? 0 : 0)), my0 = M.y + 16;
      var vmax = Math.sqrt(MAT) / Math.SQRT2;
      ctx.font = '10.5px ' + T.fontMono; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      for (var c = 0; c <= MAT; c++) {
        ctx.fillText(String(c), mx0 + cs * (c + 0.5), my0 - 4);
        ctx.textAlign = 'right'; ctx.fillText(String(c), mx0 - 4, my0 + cs * (c + 0.5) + 4); ctx.textAlign = 'center';
      }
      for (var r = 0; r <= MAT; r++) {
        for (c = 0; c <= MAT; c++) {
          var v = Math.abs(r - c) === 1 ? Math.sqrt(Math.max(r, c)) / Math.SQRT2 : 0;
          ctx.fillStyle = T.figPanel; ctx.fillRect(mx0 + c * cs, my0 + r * cs, cs - 1, cs - 1);
          if (v > 0) { ctx.globalAlpha = 0.25 + 0.75 * v / vmax; ctx.fillStyle = T.figBlue; ctx.fillRect(mx0 + c * cs, my0 + r * cs, cs - 1, cs - 1); ctx.globalAlpha = 1; }
        }
      }
      if (n <= MAT) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5; ctx.strokeRect(mx0 + n * cs - 0.5, my0 - 0.5, cs, cs * (MAT + 1));
        [n - 1, n + 1].forEach(function (rr) {
          if (rr < 0 || rr > MAT) return;
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.5; ctx.strokeRect(mx0 + n * cs + 1, my0 + rr * cs + 1, cs - 3, cs - 3);
          if (cs >= 24) { txt(f2(Math.sqrt(Math.max(rr, n)) / Math.SQRT2), mx0 + n * cs + cs / 2, my0 + rr * cs + cs / 2 + 4, T.figPaper, 10, 'center', true); }
        });
        txt('|' + n + '⟩ 열', mx0 + n * cs + cs / 2, my0 + cs * (MAT + 1) + 13, T.figAmber, 11, 'center', true);
      } else {
        txt('n > ' + MAT + ' 은 잘라 낸 바깥', mx0 + cs * (MAT + 1) / 2, my0 + cs * (MAT + 1) / 2, T.figRed, 12, 'center', true);
      }

      rN.set('|' + n + '⟩');
      rE.set('(' + n + ' + ½)ħω = ' + (n + 0.5) + 'ħω');
      rNode.set(nd.length + ' 개');
      rPar.set(n % 2 ? '홀 (−1)' : '짝 (+1)');
      rX.set((n > 0 ? '⟨' + (n - 1) + '|x̂|' + n + '⟩ = ' + f2(Math.sqrt(n) / Math.SQRT2) + 'x₀, ' : '') + '⟨' + (n + 1) + '|x̂|' + n + '⟩ = ' + f2(Math.sqrt(n + 1) / Math.SQRT2) + 'x₀');
    }
    api.onResize(draw);
    draw();
  },
});
