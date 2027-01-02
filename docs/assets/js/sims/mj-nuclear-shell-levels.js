/* 핵·입자물리학 2 ⑤: 핵 껍질 준위 만들기 — 조화 진동자 → 우즈–색슨 꼴 l 갈라짐 → 스핀–궤도 결합.
   모형(ħω 단위): E(s, v) = (𝒩 + 3/2) + s·[E_l − (𝒩 + 3/2)] − v·k·⟨l·s⟩/ħ²,  ⟨l·s⟩ = l/2 (j = l + ½), −(l + 1)/2 (j = l − ½), k = 0.16.
   E_l 은 같은 𝒩 안에서 l 이 클수록 낮은 우즈–색슨 꼴의 모형 중심값으로, s = v = 1 에서 원고 ⑤ 그림·⑥ 예측 표의 준위 순서가 나오게 고른 값이다
   (그림 nucl-2-shell-levels 와 같은 수; 생성·검산 스크립트 shellmodel.py). 슈뢰딩거 방정식을 풀지 않는다. */
Sims.register('mj-nuclear-shell-levels', {
  title: '핵 껍질 준위 만들기 — 퍼텐셜 모양과 스핀–궤도 결합',
  caption: '퍼텐셜 모양 s 를 0(3차원 조화 진동자)에서 1(바닥이 평평한 우즈–색슨 꼴)로 옮기면 같은 껍질 𝒩 안의 l 축퇴가 풀려 l 이 큰 준위가 내려간다. 스핀–궤도 세기를 키우면 각 준위가 j = l ± ½ 로 갈라지고(j = l + ½ 이 아래, 갈라짐 ∝ 2l + 1), l 이 큰 j = l + ½ 준위가 아래 무리로 내려와 큰 틈(마법수)이 2, 8, 20, 40, 70, 112 에서 2, 8, 20, 28, 50, 82, 126 으로 옮겨 간다. 핵자 수를 정하면 아래부터 채우고, 홀수이면 짝 없는 마지막 핵자의 준위로 바닥 상태 I = j, π = (−1)^l 을, 짝수이면 0⁺ 를 예측한다. ' +
    '준위 에너지는 실제 퍼텐셜을 풀지 않고 (𝒩 + 3/2)ħω 에 우즈–색슨 꼴의 l 갈라짐과 −V_ls⟨l·s⟩ 를 섞은 모형값(닐손 꼴 매개변수, ħω 단위)이며, 이웃 준위의 순서는 본문 ⑤·⑥에 맞췄다. 양성자·중성자는 50~82, 82~126 무리 안 몇 준위의 순서만 다르고(중성자는 2d5/2 가 1g7/2 아래, 2d3/2 가 50~82 무리의 맨 위, 2f7/2 가 1h9/2 아래 — ⁹¹Zr·¹³⁷Ba·¹³³Sn 의 바닥 상태) 쿨롱 이동은 넣지 않았다. 큰 틈은 간격이 0.4ħω 이상인 곳으로 표시했다. 무한 구형 우물(무한 구형 우물 시뮬레이션의 1s, 1p, 1d, 2s, … 순서)은 s = 1 쪽 끝에서 스핀–궤도가 0 인 극단에 해당한다.',
  init: function (api) {
    /*MODEL-START*/
    var K = 0.16, LN = 'spdfghij';
    var EL_P = [[1, 0, 1.50], [1, 1, 2.50], [1, 2, 3.40], [2, 0, 3.52], [1, 3, 4.36], [2, 1, 4.67], [1, 4, 5.40], [2, 2, 6.00], [3, 0, 6.30],
      [1, 5, 6.45], [2, 3, 7.24], [3, 1, 7.50], [1, 6, 7.68], [2, 4, 8.48], [3, 2, 8.72], [4, 0, 8.85]];
    var EL_N_DIFF = { '2,2': 5.92, '3,0': 6.00, '2,3': 7.10, '3,1': 7.40 };
    function levels(kind, s, v) {
      var out = [];
      EL_P.forEach(function (e) {
        var n = e[0], l = e[1], El = e[2];
        if (kind === 'n' && EL_N_DIFF[n + ',' + l] !== undefined) El = EL_N_DIFF[n + ',' + l];
        var N = 2 * (n - 1) + l, ho = N + 1.5;
        var js = l > 0 ? [2 * l + 1, 2 * l - 1] : [1];
        js.forEach(function (j2) {
          var ls = j2 === 2 * l + 1 ? l / 2 : -(l + 1) / 2;
          out.push({ n: n, l: l, j2: j2, N: N, E: ho + s * (El - ho) - v * K * ls, cap: j2 + 1 });
        });
      });
      out.sort(function (a, b) { return a.E - b.E || a.n - b.n; });
      var c = 0; out.forEach(function (q) { c += q.cap; q.cum = c; });
      return out;
    }
    function gaps(lv, thr) { var g = []; for (var i = 0; i < lv.length - 1; i++) if (lv[i + 1].E - lv[i].E >= thr) g.push(i); return g; }
    function predict(lv, A) {
      if (A % 2 === 0) return { ip: '0+', q: null };
      for (var i = 0; i < lv.length; i++) if (lv[i].cum >= A) return { ip: lv[i].j2 + '/2' + (lv[i].l % 2 ? '-' : '+'), q: lv[i] };
      return { ip: '?', q: null };
    }
    /*MODEL-END*/
    var st = { s: 1, v: 1, A: 83, kind: 'p' };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.7; }, label: 'l 별 준위 도표와 채움, 준위 이름·자리 수·누적 수 사다리' });
    var ctx = cv.ctx;
    var rIP = api.readout('바닥 상태 I^π 예측 '), rQ = api.readout('짝 없는 핵자의 준위 '), rM = api.readout('큰 틈(마법수) ');
    api.slider({ id: 'mj-nuclear-shell-levels-s', label: '퍼텐셜 모양 s (0 진동자 → 1 우즈–색슨)', min: 0, max: 1, step: 0.01, value: 1, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s = v; draw(); } });
    api.slider({ id: 'mj-nuclear-shell-levels-v', label: '스핀–궤도 세기 V_ls (상대)', min: 0, max: 1.5, step: 0.01, value: 1, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.v = v; draw(); } });
    api.slider({ id: 'mj-nuclear-shell-levels-a', label: '핵자 수(한 종류)', min: 1, max: 130, step: 1, value: 83, format: String, onInput: function (v) { st.A = v; draw(); } });
    var bt = api.button('양성자 준위', function () { st.kind = st.kind === 'p' ? 'n' : 'p'; bt.textContent = st.kind === 'p' ? '양성자 준위' : '중성자 준위'; bt.setAttribute('aria-pressed', st.kind === 'n' ? 'true' : 'false'); draw(); }, { toggle: true });

    var EMIN = 1.0, EMAX = 9.45;
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var lv = levels(st.kind, st.s, st.v), gp = gaps(lv, 0.4), pr = predict(lv, st.A);
      var col = st.kind === 'p' ? T.figRed : T.figBlue, soft = st.kind === 'p' ? T.figSoftRed : T.figSoftBlue;
      var top = 44, bot = h - (narrow ? 46 : 30);
      var Y = function (E) { return bot - (E - EMIN) / (EMAX - EMIN) * (bot - top); };
      // 채움
      var left = st.A;
      lv.forEach(function (q) { q.occ = Math.max(0, Math.min(q.cap, left)); left -= q.occ; });
      // ── 왼쪽: l 별 기둥
      var gx = narrow ? 30 : 46, gw = narrow ? w * 0.47 - gx : w * 0.52 - gx, cw = gw / 7;
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      for (var l = 0; l < 7; l++) {
        ctx.fillStyle = l % 2 ? T.figPanel : T.paper; ctx.fillRect(gx + l * cw, top - 6, cw, bot - top + 12);
        ctx.fillStyle = T.figInk; ctx.font = 'italic 13px ' + T.fontBody; ctx.fillText(LN[l], gx + (l + 0.5) * cw, top - 14);
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      for (var e = 2; e <= 9; e++) { ctx.fillText(e + '', gx - 4, Y(e) + 4); hl(T.rule, gx - 2, Y(e), gx, Y(e), 1); }
      ctx.save(); ctx.translate(11, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('E (ħω 단위, 모형값)', 0, 0); ctx.restore();
      lv.forEach(function (q) {
        var half = q.j2 === 2 * q.l + 1 || q.l === 0 ? 0 : 1;
        var x0 = gx + q.l * cw + 3 + half * (cw - 6) / 2, x1 = x0 + (q.l === 0 ? cw - 6 : (cw - 6) / 2 - 2), y = Y(q.E);
        if (q.l === 0) x1 = gx + cw - 3;
        hl(T.figMuted, x0, y, x1, y, 1.2);
        if (q.occ > 0) hl(col, x0, y, x0 + (x1 - x0) * q.occ / q.cap, y, 3.2);
      });
      // ── 오른쪽: 사다리
      var lx = narrow ? w * 0.5 : w * 0.56, lw = 26, tx = lx + lw + 16;
      var ys = lv.map(function (q) { return Y(q.E); });
      var lab = spread(ys, narrow ? 12.5 : 13, top - 4, bot + 6);
      lv.forEach(function (q, i) {
        var y = ys[i];
        hl(q.occ ? col : T.figInk, lx, y, lx + lw, y, q.occ === q.cap ? 3 : 1.6);
        if (q.occ > 0 && q.occ < q.cap) hl(T.figMuted, lx + lw * q.occ / q.cap, y, lx + lw, y, 3);
        hl(T.rule, lx + lw + 2, y, tx - 3, lab[i] - 4, 0.7);
        var on = pr.q === q;
        name(T, tx, lab[i], q, on ? col : T.figInk, on);
        ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        ctx.fillText(q.cap + '', w - (narrow ? 40 : 56), lab[i]);
        ctx.fillStyle = gp.indexOf(i) >= 0 ? T.figInk : T.figMuted; ctx.font = (gp.indexOf(i) >= 0 ? '600 ' : '') + '11px ' + T.fontMono;
        ctx.fillText(q.cum + '', w - 6, lab[i]);
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      ctx.fillText('2j+1', w - (narrow ? 40 : 56), top - 12); ctx.fillText('누적', w - 6, top - 12);
      ctx.textAlign = 'left'; ctx.fillText('준위', tx, top - 12);
      // 큰 틈의 마법수 동그라미
      gp.forEach(function (i) {
        var yc = (ys[i] + ys[i + 1]) / 2, cx = lx + lw / 2;
        ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, yc, 11, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(lv[i].cum + '', cx, yc + 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText((st.kind === 'p' ? '양성자' : '중성자') + ' ' + st.A + '개', gx, h - (narrow ? 26 : 8));
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = narrow ? 'left' : 'right';
      ctx.fillText('기둥의 왼쪽 반: j = l + ½, 오른쪽 반: j = l − ½', narrow ? gx : lx - 8, h - 8);
      rIP.set(pr.ip.replace('-', '⁻').replace('+', '⁺'));
      rQ.set(pr.q ? pr.q.n + LN[pr.q.l] + pr.q.j2 + '/2 (' + pr.q.occ + '/' + pr.q.cap + ' 참)' : '없음(모두 짝)');
      rM.set(gp.map(function (i) { return lv[i].cum; }).join(', '));
    }
    function name(T, x, y, q, c, bold) {
      ctx.textAlign = 'left'; ctx.fillStyle = c;
      ctx.font = (bold ? '600 ' : '') + '12px ' + T.fontBody; var a = q.n + '';
      ctx.fillText(a, x, y); var wa = ctx.measureText(a).width;
      ctx.font = (bold ? '600 ' : '') + 'italic 12px ' + T.fontBody; ctx.fillText(LN[q.l], x + wa, y); wa += ctx.measureText(LN[q.l]).width;
      ctx.font = (bold ? '600 ' : '') + '9px ' + T.fontBody; ctx.fillText(q.j2 + '/2', x + wa + 1, y + 3);
    }
    function spread(ys, gap, lo, hi) {
      var y = ys.slice(), n = y.length;
      for (var it = 0; it < 300; it++) {
        var mv = false;
        for (var k = 1; k < n; k++) { var d = y[k - 1] - y[k]; if (d < gap) { var p = (gap - d) / 2; y[k - 1] += p; y[k] -= p; mv = true; } }
        if (y[0] > hi) { var s1 = y[0] - hi; for (k = 0; k < n; k++) y[k] -= s1; }
        if (y[n - 1] < lo) { var s2 = lo - y[n - 1]; for (k = 0; k < n; k++) y[k] += s2; }
        if (!mv) break;
      }
      return y;
    }
    function hl(c, x1, y1, x2, y2, wd) { ctx.strokeStyle = c; ctx.lineWidth = wd || 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    api.onResize(draw);
    draw();
  },
});
