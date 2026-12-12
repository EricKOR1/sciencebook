/* 양자역학 6 ②: 무한 구형 우물과 구면 베셀 함수의 영점.
   R = j_l(kr), 벽 조건 j_l(ka) = 0 → ka = β_Nl (j_l 의 N 번째 영점), E_Nl = ħ²β²/2ma², E/E_1s = (β/π)².
   j_l: x < l + 2 에서는 거듭제곱 급수, 그 밖에서는 j₀, j₁ 에서 올라가는 점화식 j_{l+1} = (2l+1)/x j_l − j_{l−1}.
   u(r) = r j_l(βr/a) 를 0 ≤ r ≤ a 에서 정규화(∫u² dr = 1, r 은 a 단위). 전자(m_e)라면 E = 0.0381 eV·nm² × β²/a². */
Sims.register('mj-spherical-well', {
  title: '무한 구형 우물 — 구면 베셀 함수의 영점이 준위를 정한다',
  caption: 'l 과 N 을 바꿔 보자. 위 그래프는 j_l(x) 와 그 영점(점)이고, 칠한 구간 0 ≤ x ≤ ka 의 끝이 N 번째 영점 β_Nl 에 걸려야 벽 r = a 에서 파동 함수가 0 이 된다. 가운데는 그때의 u(r) = r j_l(β r/a)(파랑)와 |u|²(회색)로 마디가 N − 1 개이고, 회색 점선 r^(l+1) 처럼 l 이 클수록 원점 근처가 눌려 있다(원심 장벽). 오른쪽 사다리는 E/E_1s ≤ 12 인 준위를 l 별로 그리고, 낮은 준위부터 스핀까지 센 누적 수 2(2l+1) 를 더해 적었다. 반지름 a 는 모든 준위를 1/a² 로 함께 옮길 뿐 순서는 바꾸지 않는다(읽기 값은 질량 m_e 인 입자로 계산한 예).',
  init: function (api) {
    var LN = 'spdfghi';
    var st = { l: 0, N: 1, a: 1.0 };
    function jl(l, x) {
      if (x < l + 2) {
        var df = 1; for (var k = 1; k <= 2 * l + 1; k += 2) df *= k;
        var term = Math.pow(x, l) / df, sum = term, y = -x * x / 2;
        for (var n = 1; n < 60; n++) { term *= y / (n * (2 * l + 2 * n + 1)); sum += term; if (Math.abs(term) < 1e-17 * Math.abs(sum)) break; }
        return sum;
      }
      var j0 = Math.sin(x) / x; if (l === 0) return j0;
      var j1 = Math.sin(x) / (x * x) - Math.cos(x) / x;
      for (var m = 1; m < l; m++) { var j2 = (2 * m + 1) / x * j1 - j0; j0 = j1; j1 = j2; }
      return j1;
    }
    var Z = [];
    for (var l = 0; l <= 6; l++) {
      var zs = [], dx = 0.005, px = 0.3, pv = jl(l, px);
      for (var x = px + dx; x < 30 && zs.length < 6; x += dx) {
        var v = jl(l, x);
        if (pv * v < 0) { var a = x - dx, b = x, fa = pv; for (var k = 0; k < 60; k++) { var m2 = (a + b) / 2, fm = jl(l, m2); if (fm * fa <= 0) b = m2; else { a = m2; fa = fm; } } zs.push((a + b) / 2); }
        pv = v;
      }
      Z.push(zs);
    }
    var B1 = Z[0][0];
    var levels = [];
    Z.forEach(function (zs, l) { zs.forEach(function (b, i) { if ((b / B1) * (b / B1) <= 12.05) levels.push({ l: l, N: i + 1, b: b, r: (b / B1) * (b / B1) }); }); });
    levels.sort(function (p, q) { return p.b - q.b; });
    var cum = 0; levels.forEach(function (q) { cum += 2 * (2 * q.l + 1); q.cum = cum; });

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.8 : 0.6; }, label: '구면 베셀 함수의 영점, 지름 함수, 준위 사다리' });
    var ctx = cv.ctx;
    var rB = api.readout('β_Nl'), rE = api.readout('E/E_1s'), rM = api.readout('마디'), rA = api.readout('m_e 일 때 E');
    api.slider({ id: 'mj-spherical-well-l', label: '각운동량 l', min: 0, max: 6, step: 1, value: 0, format: function (v) { return v + ' (' + LN[v] + ')'; }, onInput: function (v) { st.l = v; draw(); } });
    api.slider({ id: 'mj-spherical-well-n', label: '지름 양자수 N', min: 1, max: 4, step: 1, value: 1, format: String, onInput: function (v) { st.N = v; draw(); } });
    api.slider({ id: 'mj-spherical-well-a', label: '반지름 a', min: 0.5, max: 5, step: 0.1, value: 1, format: function (v) { return v.toFixed(1) + ' nm'; }, onInput: function (v) { st.a = v; draw(); } });

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var beta = Z[st.l][st.N - 1], G1, G2, G3;
      if (narrow) {
        var hh = (h - 110) / 3;
        G1 = { x: 44, y: 12, w: w - 56, h: hh * 0.9 }; G2 = { x: 44, y: G1.y + G1.h + 34, w: w - 56, h: hh * 0.9 }; G3 = { x: 30, y: G2.y + G2.h + 52, w: w - 42, h: hh * 1.2 };
      } else {
        var lw = w * 0.6;
        G1 = { x: 50, y: 12, w: lw - 62, h: (h - 78) / 2 }; G2 = { x: 50, y: G1.y + G1.h + 38, w: lw - 62, h: (h - 78) / 2 }; G3 = { x: lw + 28, y: 26, w: w - lw - 40, h: h - 62 };
      }
      // 위: j_l(x)
      var XM = 25, X = function (x) { return G1.x + x / XM * G1.w; }, Y = function (v) { return G1.y + G1.h * 0.62 - v / 1.05 * G1.h * 0.6; };
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X(0), G1.y, X(beta) - X(0), G1.h);
      frame(T, G1); hl(T.rule, G1.x, Y(0), G1.x + G1.w, Y(0));
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i <= 500; i++) { var x = i / 500 * XM, yy = Y(Math.max(-0.45, jl(st.l, Math.max(x, 1e-6)))); if (i) ctx.lineTo(X(x), yy); else ctx.moveTo(X(x), yy); }
      ctx.stroke();
      Z[st.l].forEach(function (b, k) { if (b < XM) dot(X(b), Y(0), k === st.N - 1 ? 6 : 3.5, k === st.N - 1 ? T.figRed : T.figInk); });
      ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); hl(T.figRed, X(beta), G1.y, X(beta), G1.y + G1.h); ctx.setLineDash([]);
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = X(beta) > G1.x + G1.w - 110 ? 'right' : 'left';
      ctx.fillText('ka = β = ' + beta.toFixed(3), X(beta) + (ctx.textAlign === 'right' ? -5 : 5), G1.y + 15);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('j' + sub(st.l) + '(x), 점: 영점', G1.x + G1.w - 6, G1.y + G1.h - 8);
      ticksX(T, G1, XM, 5, X, 'x = kr');
      // 가운데: u(r)
      var M = 400, us = [], s2 = 0;
      for (i = 0; i <= M; i++) { var r = i / M; us.push(r * jl(st.l, beta * r)); }
      for (i = 0; i < M; i++) s2 += (us[i] * us[i] + us[i + 1] * us[i + 1]) / 2 / M;
      var nr = Math.sqrt(s2); us = us.map(function (q) { return q / nr; });
      var um = 0; us.forEach(function (q) { um = Math.max(um, Math.abs(q), q * q); });
      var X2 = function (r) { return G2.x + r * G2.w; }, Y2 = function (v) { return G2.y + G2.h / 2 - v / (um * 1.1) * G2.h / 2; };
      frame(T, G2); hl(T.rule, G2.x, Y2(0), G2.x + G2.w, Y2(0));
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(X2(0), Y2(0));
      for (i = 0; i <= M; i++) ctx.lineTo(X2(i / M), Y2(us[i] * us[i])); ctx.lineTo(X2(1), Y2(0)); ctx.fill(); ctx.globalAlpha = 1;
      // r^(l+1) 점근선
      var df = 1; for (var k = 1; k <= 2 * st.l + 1; k += 2) df *= k;
      var C = Math.pow(beta, st.l) / df / nr;
      ctx.save(); ctx.beginPath(); ctx.rect(G2.x, G2.y, G2.w, G2.h); ctx.clip();
      ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath();
      for (i = 0; i <= 200; i++) { var rr = i / 200 * 0.7, yv = C * Math.pow(rr, st.l + 1); if (yv > um * 1.1) break; if (i) ctx.lineTo(X2(rr), Y2(yv)); else ctx.moveTo(X2(rr), Y2(yv)); }
      ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (i = 0; i <= M; i++) { if (i) ctx.lineTo(X2(i / M), Y2(us[i])); else ctx.moveTo(X2(0), Y2(0)); }
      ctx.stroke();
      for (k = 0; k < st.N - 1; k++) dot(X2(Z[st.l][k] / beta), Y2(0), 4.5, T.figRed);
      hl(T.figInk, X2(1), G2.y, X2(1), G2.y + G2.h, 3);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('u(r) = r j' + sub(st.l) + '(βr/a)', G2.x + 6, G2.y + 15);
      ctx.fillStyle = T.figMuted; ctx.fillText('점선: r^' + (st.l + 1) + ' (원점 근처)', G2.x + 6, G2.y + 31);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText('벽 r = a', X2(1) - 6, G2.y + G2.h - 8);
      ticksX(T, G2, 1, 4, X2, 'r / a');
      // 오른쪽: 사다리
      var cw = G3.w / 7.6, Y3 = function (v) { return G3.y + G3.h - 6 - v / 12.3 * (G3.h - 12); };
      frame(T, G3);
      ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      for (var l = 0; l <= 6; l++) ctx.fillText(LN[l], G3.x + cw * (l + 0.5), G3.y + G3.h + 13);
      ctx.textAlign = 'left'; ctx.fillText('E/E_1s', G3.x + 2, G3.y - 8);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText('누적', G3.x + G3.w - 2, G3.y - 8);
      [0, 3, 6, 9, 12].forEach(function (v) { ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText(v, G3.x - 3, Y3(v) + 4); });
      var sel = null;
      levels.forEach(function (q) {
        var on = q.l === st.l && q.N === st.N; if (on) sel = q;
        var x0 = G3.x + cw * (q.l + 0.12), x1 = G3.x + cw * (q.l + 0.88), y = Y3(q.r);
        hl(on ? T.figRed : T.figBlue, x0, y, x1, y, on ? 3.4 : 2.4);
        ctx.setLineDash([1, 3]); hl(T.rule, x1, y, G3.x + cw * 7.05, y, 1); ctx.setLineDash([]);
        ctx.fillStyle = on ? T.figRed : T.figInk; ctx.font = (on ? '600 ' : '') + '11px ' + T.fontMono; ctx.textAlign = 'right';
        ctx.fillText(q.cum, G3.x + G3.w - 3, y + 4);
      });
      var ratio = (beta / B1) * (beta / B1);
      if (!sel) { ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('선택한 준위는 위로 벗어남', G3.x + G3.w / 2, G3.y + 14); }
      rB.set(beta.toFixed(3) + '  (' + st.N + LN[st.l] + ')');
      rE.set(ratio.toFixed(2));
      rM.set((st.N - 1) + '개');
      rA.set((0.0381 * beta * beta / (st.a * st.a)).toPrecision(3) + ' eV (a = ' + st.a.toFixed(1) + ' nm)');
    }
    function sub(l) { return '₀₁₂₃₄₅₆'[l]; }
    function frame(T, G) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, G.w, G.h); }
    function hl(c, x1, y1, x2, y2, wd) { ctx.strokeStyle = c; ctx.lineWidth = wd || 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function dot(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
    function ticksX(T, G, R, n, X, lab) {
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      for (var i = 0; i <= n; i++) ctx.fillText(+(R * i / n).toFixed(2) + '', X(R * i / n), G.y + G.h + 13);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(lab, G.x + G.w / 2, G.y + G.h + 27);
    }
    api.onResize(draw);
    draw();
  },
});
