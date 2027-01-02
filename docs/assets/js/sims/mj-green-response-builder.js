/* 고전역학 2 진동: 그린 함수로 쌓는 응답 — 힘을 짧은 충격 막대로 나누고 각 막대의 응답 G(t − t′)F(t′)Δt′ 를 더한다 */
Sims.register('mj-green-response-builder', {
  title: '그린 함수로 쌓는 응답 — x(t) = Σ G(t − t′) F(t′) Δt′',
  caption: '힘의 모양을 고르고 재생해 보자. 위 칸의 힘은 짧은 충격 막대들로 나뉘어 있고, 재생하면 막대 하나하나의 응답(옅은 곡선, 각각 감쇠 사인꼴)이 차례로 더해지며 전체 응답 x(t)(굵은 선)가 쌓인다. 네모 펄스에서는 폭 τ/T₀ 를 바꾸며 펄스가 끝난 뒤 남는 진동 진폭이 오른쪽 곡선 2|sin(πτ/T₀)|(감쇠 무시) 위의 어디에 오는지 보자. τ = T₀ 이면 켤 때 생긴 진동을 끌 때 지운다. 예제 10 조건 단추는 감쇠가 아주 약한 Q = 50 으로 두므로, 남은 진폭이 감쇠 없는 값 2(원고의 2F₀/k = 0.100 m)보다 조금 작은 약 1.97 로 읽힌다(펄스 동안의 감쇠 몫). 충격 둘에서는 간격과 둘째 충격의 크기로, 주기 충격 열에서는 T_d/T₀ 로 진동을 지우거나 키워 볼 수 있다. 단위: T₀ = 2π/ω₀ = 1, m = 1. 충격은 크기 I₀ 단위로 x 를 I₀/(mω₀) 로, 펄스·계단 힘은 크기 F₀ 로 x 를 F₀/k 로 나타냈다. 연속한 힘은 폭 T₀/40 인 막대로 나누었다.',
  init: function (api) {
    var TAU = 2 * Math.PI, W0 = TAU, TW = 8, H = 1 / 40;
    var st = { shape: 'pulse', Q: 20, dt: 0.5, r2: 1, tau: 0.5, td: 1, k: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.52; }, label: '힘의 충격 막대, 각 막대의 응답과 그 합, 펄스 폭에 따른 남은 진폭' });
    var ctx = cv.ctx;
    var rA = api.readout('힘이 끝난 뒤 남은 진폭');
    var rU = api.readout('x 의 단위');
    var rN = api.readout('더한 막대 수');
    var rF = api.readout('감쇠 없을 때 식 2|sin(πτ/T₀)|'); var rFel = api.readouts.lastChild;

    var gS = api.group();
    var shapes = [['one', '충격 하나'], ['two', '충격 둘'], ['pulse', '네모 펄스'], ['step', '계단 힘'], ['train', '주기 충격 열']];
    var sBtns = shapes.map(function (s) { return api.button(s[1], function () { setShape(s[0]); }, { parent: gS, toggle: true }); });
    function lab(s) { return s.input.parentNode; }
    var sQ = api.slider({ id: 'mj-green-response-builder-q', label: 'Q', min: 1, max: 50, step: 1, value: st.Q,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.Q = v; rebuild(); } });
    var sDt = api.slider({ id: 'mj-green-response-builder-dt', label: '간격 Δt / T₀', min: 0, max: 2, step: 0.005, value: st.dt,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.dt = v; rebuild(); } });
    var sR2 = api.slider({ id: 'mj-green-response-builder-r2', label: '둘째 충격의 크기 I₂ / I₁', min: 0, max: 1, step: 0.01, value: st.r2,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r2 = v; rebuild(); } });
    var sTau = api.slider({ id: 'mj-green-response-builder-tau', label: '펄스 폭 τ / T₀', min: 0.05, max: 3, step: 0.025, value: st.tau,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.tau = v; rebuild(); } });
    var sTd = api.slider({ id: 'mj-green-response-builder-td', label: '충격 열의 주기 T_d / T₀', min: 0.5, max: 4, step: 0.05, value: st.td,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.td = v; rebuild(); } });
    var ctl = { one: [], two: [lab(sDt), lab(sR2)], pulse: [lab(sTau)], step: [], train: [lab(sTd)] };
    var gP = api.group();
    api.button('예제 10 조건 (τ = T₀/2, 감쇠 거의 없음)', function () { setShape('pulse'); sQ.set(50); sTau.set(0.5); }, { parent: gP });
    api.button('문제 15 조건 (Q = 10)', function () { setShape('two'); sQ.set(10); sDt.set(0.25); sR2.set(1); }, { parent: gP });
    var gC = api.group();
    var playBtn = api.button('재생', function () { if (loop.wanted) loop.pause(); else { if (st.k >= imp.length) { st.k = 0; acc = 0; } loop.play(); } upd(); }, { parent: gC, primary: true });
    api.button('처음부터', function () { st.k = 0; acc = 0; draw(); }, { parent: gC });
    api.button('한 번에 다 더하기', function () { loop.pause(); st.k = imp.length; upd(); draw(); }, { parent: gC });
    function upd() { playBtn.textContent = loop.wanted ? '일시 정지' : '재생'; }

    // 충격 목록 [t_j, I_j] 과 단위
    var imp = [], tEnd = 0, unitImp = true;
    function rebuild() {
      imp = []; unitImp = true;
      if (st.shape === 'one') { imp.push([0.5, W0]); tEnd = 0.5; }
      else if (st.shape === 'two') { imp.push([0.5, W0], [0.5 + st.dt, W0 * st.r2]); tEnd = 0.5 + st.dt; }
      else if (st.shape === 'train') { for (var t = 0.25; t < TW; t += st.td) imp.push([t, W0]); tEnd = Infinity; }
      else {
        unitImp = false;
        var F0 = W0 * W0, t1 = st.shape === 'pulse' ? 0.5 + st.tau : TW;
        var n = Math.max(1, Math.round((t1 - 0.5) / H)), h = (t1 - 0.5) / n;
        for (var i = 0; i < n; i++) imp.push([0.5 + (i + 0.5) * h, F0 * h]);
        tEnd = st.shape === 'pulse' ? t1 : Infinity;
      }
      st.k = imp.length; acc = 0;   // 처음 화면은 다 더한 결과, 재생하면 처음부터 쌓는다
      draw();
    }
    function G(tau) {
      if (tau < 0) return 0;
      var b = W0 / (2 * st.Q), w1 = Math.sqrt(W0 * W0 - b * b);
      return Math.exp(-b * tau) * Math.sin(w1 * tau) / w1;
    }
    function residual() {   // 마지막 충격 직후 자유 진동의 진폭
      var b = W0 / (2 * st.Q), w1 = Math.sqrt(W0 * W0 - b * b), re = 0, im = 0;
      imp.forEach(function (p) { var a = p[1] * Math.exp(-b * (tEnd - p[0])); re += a * Math.cos(w1 * p[0]); im -= a * Math.sin(w1 * p[0]); });
      return Math.hypot(re, im) / w1;
    }
    function setShape(s) {
      st.shape = s;
      sBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', shapes[i][0] === s ? 'true' : 'false'); });
      Object.keys(ctl).forEach(function (k) { ctl[k].forEach(function (e) { e.style.display = k === s ? '' : 'none'; }); });
      rebuild();
    }

    function draw() {
      var T = api.tokens(), W = cv.w, Hh = cv.h, nar = W < 560;
      ctx.clearRect(0, 0, W, Hh);
      var side = nar ? 0 : Math.min(230, W * 0.28);
      var A = { x: 48, y: 22, w: W - 60 - side - (nar ? 0 : 20), h: nar ? Hh * 0.16 : Hh * 0.22 };
      var B = { x: 48, y: A.y + A.h + 34, w: A.w, h: nar ? Hh * 0.38 : Hh - A.h - 90 };
      var Cc = nar ? { x: 48, y: B.y + B.h + 46, w: W - 60, h: Hh - (B.y + B.h + 46) - 30 } : { x: W - side - 8, y: 30, w: side, h: Hh - 80 };
      var X = function (t) { return A.x + t / TW * A.w; };
      // 위: 힘 막대
      var maxI = 0; imp.forEach(function (p) { maxI = Math.max(maxI, Math.abs(p[1])); });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      var base = A.y + A.h - 4;
      imp.forEach(function (p, j) {
        var hgt = (A.h - 10) * Math.abs(p[1]) / (maxI || 1), bw = unitImp ? 4 : Math.max(1.5, A.w * H / TW - 1);
        ctx.fillStyle = j < st.k ? T.figAmber : T.figSoftAmber;
        ctx.fillRect(X(p[0]) - bw / 2, base - hgt, bw, hgt);
      });
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(unitImp ? '힘: 충격 (막대 높이 = 충격량)' : '힘 F(t) 을 폭 T₀/40 막대로 나눔', A.x, A.y - 6);
      // 가운데: 응답
      var N = 500, tot = new Float64Array(N + 1), ymax = 0.5, j, i;
      var ts = []; for (i = 0; i <= N; i++) ts.push(TW * i / N);
      for (j = 0; j < st.k; j++) { var p = imp[j]; for (i = 0; i <= N; i++) tot[i] += p[1] * G(ts[i] - p[0]); }
      // 축척: 모든 막대를 더했을 때의 최대도 고려
      var full = 0; for (i = 0; i <= N; i += 2) { var s = 0; for (j = 0; j < imp.length; j++) s += imp[j][1] * G(ts[i] - imp[j][0]); full = Math.max(full, Math.abs(s)); }
      ymax = Math.max(0.5, full * 1.12);
      var Y = function (v) { return B.y + B.h / 2 - v / ymax * B.h / 2; };
      ctx.strokeStyle = T.figLine; ctx.strokeRect(B.x, B.y, B.w, B.h);
      ctx.beginPath(); ctx.moveTo(B.x, Y(0)); ctx.lineTo(B.x + B.w, Y(0)); ctx.stroke();
      var stepK = Math.max(1, Math.ceil(st.k / 60));
      ctx.strokeStyle = T.figBlue; ctx.globalAlpha = 0.28; ctx.lineWidth = 1;
      for (j = 0; j < st.k; j += stepK) {
        p = imp[j]; ctx.beginPath(); var on = false;
        for (i = 0; i <= N; i++) { if (ts[i] < p[0]) continue; var yy = Y(p[1] * G(ts[i] - p[0]) * (unitImp ? 1 : 4)); if (!on) { ctx.moveTo(X(p[0]), Y(0)); on = true; } ctx.lineTo(X(ts[i]), yy); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.6; ctx.beginPath();
      for (i = 0; i <= N; i++) { if (i === 0) ctx.moveTo(X(ts[i]), Y(tot[i])); else ctx.lineTo(X(ts[i]), Y(tot[i])); }
      ctx.stroke();
      if (st.k > 0 && st.k < imp.length) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
        var tp = imp[st.k - 1][0]; ctx.beginPath(); ctx.moveTo(X(tp), A.y); ctx.lineTo(X(tp), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var k = 0; k <= TW; k += 2) ctx.fillText(String(k), X(k), B.y + B.h + 13);
      ctx.textAlign = 'right';
      ctx.fillText(ymax.toFixed(1), B.x - 4, Y(ymax * 0.9) + 4); ctx.fillText('0', B.x - 4, Y(0) + 4); ctx.fillText('−' + ymax.toFixed(1), B.x - 4, Y(-ymax * 0.9) + 4);
      ctx.font = '11px ' + T.fontBody; ctx.fillText('t / T₀', B.x + B.w, B.y + B.h + 26);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(nar ? '응답: 옅은 선 = 막대 하나' + (unitImp ? '' : '(4배)') + ', 굵은 선 = 합' : '응답 x(t): 옅은 선 = 막대 하나의 응답' + (unitImp ? '' : ' (4배 확대)') + ', 굵은 선 = 합', B.x - (nar ? 40 : 0), B.y - 6);
      // 오른쪽(또는 아래): 남은 진폭 곡선
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(Cc.x, Cc.y, Cc.w, Cc.h);
      var cl = Cc.x + 30, cw = Cc.w - 40, cb = Cc.y + Cc.h - 20, ch = Cc.h - 40;
      var CX = function (v) { return cl + v / 3 * cw; }, CY = function (v) { return cb - v / 2.2 * ch; };
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(cl, Cc.y + 14); ctx.lineTo(cl, cb); ctx.lineTo(cl + cw, cb); ctx.stroke();
      ctx.globalAlpha = st.shape === 'pulse' ? 1 : 0.35;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= 300; i++) { var v = 0.05 + 2.95 * i / 300, a = 2 * Math.abs(Math.sin(Math.PI * v)); if (i === 0) ctx.moveTo(CX(v), CY(a)); else ctx.lineTo(CX(v), CY(a)); }
      ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 1, 2, 3].forEach(function (v) { ctx.fillText(String(v), CX(v), cb + 13); });
      ctx.textAlign = 'right'; ctx.fillText('2', cl - 4, CY(2) + 4); ctx.fillText('0', cl - 4, cb + 4);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('펄스 뒤 남은 진폭 (F₀/k)', Cc.x + 6, Cc.y - 6);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('τ / T₀', cl + cw, cb - 4);
      ctx.textAlign = 'left'; ctx.fillText('곡선: 2|sin(πτ/T₀)| (감쇠 무시)', cl + 4, Cc.y + 14);
      if (st.shape === 'pulse' && st.k >= imp.length) {
        var ra = residual();
        ctx.beginPath(); ctx.arc(CX(st.tau), CY(ra), 5.5, 0, TAU); ctx.fillStyle = T.figRed; ctx.fill();
      }
      ctx.globalAlpha = 1;
      // 읽기 값
      rU.set(unitImp ? 'I₀/(mω₀)' : 'F₀/k');
      rN.set(st.k + ' / ' + imp.length);
      rFel.style.display = st.shape === 'pulse' ? '' : 'none';
      rF.set((2 * Math.abs(Math.sin(Math.PI * st.tau))).toFixed(3));
      if (!isFinite(tEnd)) rA.set(st.shape === 'step' ? '힘이 계속됨 (새 평형 x = F₀/k)' : '힘이 계속됨');
      else rA.set(st.k >= imp.length ? residual().toFixed(3) : '쌓는 중…');
    }

    var acc = 0;
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      var rate = Math.max(4, imp.length / 5);     // 약 5초에 모두 더한다(최소 초당 4개)
      acc += dt * rate;
      var add = Math.floor(acc); acc -= add;
      if (add > 0) { st.k = Math.min(imp.length, st.k + add); draw(); }
      if (st.k >= imp.length) { loop.pause(); upd(); draw(); }
    });
    loop.pause();
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    setShape('pulse');
    upd();
  },
});
