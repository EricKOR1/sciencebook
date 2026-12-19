/* mbio-6 RNA 가공: NMD 판정기 — EJC(접합 위쪽 24 nt)와 50–55 nt 규칙
   판정: PTC 가 마지막 엑손–엑손 접합보다 문턱(기본 50 nt)을 넘게 위쪽이면 NMD.
   그림 속 리보솜은 PTC 에서 아래쪽으로 (문턱 − 24) nt 까지의 EJC 를 치운다고 놓아 두 표현이 같게 했다. */
(function () {
  var EJC = 24;
  function judge(m) {
    // m: { ex: [길이…], start, ptc, thr } (위치는 mRNA 5′ 끝에서 센 nt)
    var b = [], c = 0;
    for (var i = 0; i < m.ex.length - 1; i++) { c += m.ex[i]; b.push(c); }
    var last = b.length ? b[b.length - 1] : null;
    var reach = m.ptc + (m.thr - EJC);
    var left = b.filter(function (j) { return j - EJC > reach; });
    return { bounds: b, last: last, dist: last === null ? null : last - m.ptc, nmd: left.length > 0, remain: left.length, reach: reach };
  }
  if (typeof module !== 'undefined') module.exports = { judge: judge };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-nmd-ejc-rule', {
    title: 'NMD 판정기 — 조기 종결 코돈 아래쪽에 EJC 가 남는가',
    caption: 'mRNA 막대 위의 엑손 경계(세로 손잡이), 시작 코돈(초록 삼각형), 조기 종결 코돈 PTC(빨간 별)를 끌어 옮기거나 슬라이더로 바꾼 뒤 ‘번역’을 누르면, 리보솜이 시작 코돈에서 PTC 까지 가며 지나간 자리의 EJC(접합 위쪽 24 nt 의 육각형)를 치운다. PTC 에서 멈춘 리보솜 아래쪽에 EJC 가 남으면 UPF1 이 모여 NMD 로, 남지 않으면 잘린 단백질을 만드는 mRNA 로 판정한다. 판정은 ‘PTC 와 마지막 접합의 거리 > 문턱’과 같으며, 이를 위해 멈춘 리보솜이 PTC 아래쪽 (문턱 − 24) nt 안의 EJC 까지 치운다고 놓았다(모식). ‘예제 13 의 mRNA’ 단추는 예제 13 의 엑손 길이(200·150·120·900 nt)와 PTC 300 을 넣는다. 3′ UTR 이 아주 긴 mRNA 처럼 EJC 없이 일어나는 NMD 는 다루지 않는다.',
    init: function (api) {
      var ID = 'mj-nmd-ejc-rule';
      var st = { ex: [180, 140, 160, 130, 110, 700], start: 60, ptc: 300, thr: 50, prog: 1, run: false };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.42; }, label: 'mRNA 막대, 엑손 경계, EJC, 시작 코돈, 조기 종결 코돈, 리보솜' });
      var ctx = cv.ctx;
      var rDist = api.readout('PTC → 마지막 접합 ');
      var rEjc = api.readout('PTC 아래쪽에 남은 EJC ');
      var rRes = api.readout('판정 ');
      var g = api.group();
      var bGo = api.button('번역', function () { st.prog = 0; st.run = true; if (api.reduced) { st.prog = 1; st.run = false; draw(); } else loop.play(); }, { primary: true, parent: g });
      api.button('예제 13 의 mRNA', function () { st.ex = [200, 150, 120, 900]; sN.set(4); sS.set(60); sP.set(300); st.prog = 1; st.run = false; loop.pause(); draw(); }, { parent: g });
      var sN = api.slider({ id: ID + '-n', label: '엑손 수', min: 2, max: 8, step: 1, value: st.ex.length, format: function (v) { return v + ' 개'; }, onInput: function (v) { setN(v); } });
      var sP = api.slider({ id: ID + '-ptc', label: 'PTC 위치(5′ 끝에서)', min: 0, max: 1500, step: 5, value: st.ptc, format: function (v) { return v + ' nt'; }, onInput: function (v) { st.ptc = clampPtc(v); st.prog = 1; draw(); } });
      var sS = api.slider({ id: ID + '-st', label: '시작 코돈 위치', min: 10, max: 200, step: 5, value: st.start, format: function (v) { return v + ' nt'; }, onInput: function (v) { st.start = v; st.ptc = clampPtc(st.ptc); st.prog = 1; draw(); } });
      api.slider({ id: ID + '-thr', label: 'NMD 문턱', min: 40, max: 60, step: 1, value: st.thr, format: function (v) { return v + ' nt'; }, onInput: function (v) { st.thr = v; st.prog = 1; draw(); } });

      function total() { return st.ex.reduce(function (a, b) { return a + b; }, 0); }
      function clampPtc(v) { return Math.max(st.start + 3, Math.min(total() - 10, v)); }
      function setN(n) {
        var tot = total(), last = st.ex[st.ex.length - 1];
        var inner = Math.max(80, Math.round((tot - last) / Math.max(1, n - 1)));
        var ex = [];
        for (var i = 0; i < n - 1; i++) ex.push(st.ex[i] && i < st.ex.length - 1 ? st.ex[i] : inner);
        ex.push(last);
        st.ex = ex; st.ptc = clampPtc(st.ptc); st.prog = 1; draw();
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0) || !st.run) return;
        st.prog = Math.min(1, st.prog + dt / 2.2);
        if (st.prog >= 1) { st.run = false; loop.pause(); }
        draw();
      });
      loop.pause();

      var geo = null, drag = null;
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function hexa(x, y, r, fill, stroke, alpha) { ctx.globalAlpha = alpha; ctx.beginPath(); for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; ctx[k ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1; }
      function star(x, y, r, col) { ctx.beginPath(); for (var i = 0; i < 10; i++) { var rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; ctx[i ? 'lineTo' : 'moveTo'](x + rr * Math.cos(a), y + rr * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var tot = total(), x0 = 26, x1 = w - 30, y = narrow ? h * 0.5 : h * 0.55;
        var X = function (n) { return x0 + n / tot * (x1 - x0); };
        geo = { X: X, y: y, x0: x0, x1: x1, tot: tot };
        var J = judge({ ex: st.ex, start: st.start, ptc: st.ptc, thr: st.thr });
        // 엑손
        var c = 0, cols = [T.figSoftBlue, T.figSoftTeal];
        for (var i = 0; i < st.ex.length; i++) {
          ctx.fillStyle = cols[i % 2]; ctx.strokeStyle = i % 2 ? T.figTeal : T.figBlue; ctx.lineWidth = 1.3;
          ctx.fillRect(X(c), y - 11, X(c + st.ex[i]) - X(c), 22); ctx.strokeRect(X(c), y - 11, X(c + st.ex[i]) - X(c), 22);
          if (X(c + st.ex[i]) - X(c) > 22) txt(T, String(i + 1), (X(c) + X(c + st.ex[i])) / 2, y, 'center', T.figInk, 11, true);
          c += st.ex[i];
        }
        txt(T, '5′', x0 - 4, y, 'right', T.figInk, 12, true);
        txt(T, '3′', x1 + 4, y, 'left', T.figInk, 12, true);
        // 경계 손잡이와 위치
        J.bounds.forEach(function (b, k) {
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(b), y + 12); ctx.lineTo(X(b), y + 24); ctx.stroke();
          ctx.fillStyle = T.figPanel; ctx.beginPath(); ctx.arc(X(b), y + 28, 5, 0, 7); ctx.fill(); ctx.stroke();
          if (!narrow || k % 2 === 0 || k === J.bounds.length - 1) txt(T, String(b), X(b), y + 44, 'center', k === J.bounds.length - 1 ? T.figInk : T.figMuted, 11, k === J.bounds.length - 1);
        });
        // 리보솜 진행
        var rx = st.start + (st.ptc - st.start) * st.prog;
        var reachNow = rx + (st.prog >= 1 ? st.thr - 24 : 8);
        // EJC
        J.bounds.forEach(function (b) {
          var e = b - 24, gone = e >= st.start && e <= reachNow;
          hexa(X(e), y - 26, 8, gone ? T.figPanel : T.figSoftAmber, gone ? T.figMuted : T.figAmber, gone ? 0.45 : 1);
        });
        // 치우는 범위
        if (st.prog >= 1) {
          ctx.fillStyle = T.figSoftViolet; ctx.globalAlpha = 0.5; ctx.fillRect(X(st.ptc), y - 40, X(J.reach) - X(st.ptc), 6); ctx.globalAlpha = 1;
        }
        // 시작 코돈
        ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(X(st.start), y + 13); ctx.lineTo(X(st.start) - 7, y + 26); ctx.lineTo(X(st.start) + 7, y + 26); ctx.closePath(); ctx.fill();
        txt(T, 'AUG', X(st.start), y + 36, 'center', T.figGreen, 11, true);
        // PTC
        star(X(st.ptc), y - 62, 10, T.figRed);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(st.ptc), y - 52); ctx.lineTo(X(st.ptc), y + 11); ctx.stroke();
        txt(T, 'PTC ' + st.ptc, X(st.ptc), y - 82, 'center', T.figRed, 12, true);
        // 리보솜
        var rpx = X(rx);
        ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(rpx, y - 20, 15, 10, 0, 0, 7); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(rpx, y - 6, 11, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
        var done = st.prog >= 1;
        if (done && J.nmd) {
          ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.arc(rpx + 18, y - 38, 10, 0, 7); ctx.fill(); ctx.stroke();
          txt(T, 'UPF1', rpx + 18, y - 52, 'center', T.figRed, 11, true);
        }
        // 마지막 접합 거리
        if (J.last !== null) {
          var yy = y + (narrow ? 64 : 60);
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(J.last), y + 12); ctx.lineTo(X(J.last), yy); ctx.moveTo(X(st.ptc), y + 12); ctx.lineTo(X(st.ptc), yy); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = J.dist > st.thr ? T.figRed : T.figGreen; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(st.ptc), yy); ctx.lineTo(X(J.last), yy); ctx.stroke();
          txt(T, J.dist >= 0 ? '마지막 접합까지 ' + J.dist + ' nt' : '마지막 엑손 안(접합 아래 ' + (-J.dist) + ' nt)', (X(st.ptc) + X(J.last)) / 2, yy + 14, 'center', T.figInk, 12, true);
        }
        var msg = !done ? '번역 중…' : (J.nmd ? 'EJC 가 남음 → UPF1–UPF2·UPF3 → NMD(분해)' : '남은 EJC 없음 → mRNA 유지, 잘린 단백질');
        txt(T, msg, w / 2, 16, 'center', done ? (J.nmd ? T.figRed : T.figGreen) : T.figMuted, 13, true);
        txt(T, '끌어서 옮기기: 경계 손잡이 ○, 시작 코돈 ▲, PTC ★', w / 2, h - 10, 'center', T.figMuted, 11);
        rDist.set(J.last === null ? '접합 없음' : (J.dist >= 0 ? J.dist + ' nt 위쪽' : '마지막 엑손 안'));
        rEjc.set(done ? J.remain + ' 개' : '—');
        rRes.set(done ? (J.nmd ? 'NMD' : 'NMD 피함(잘린 단백질)') : '번역 중');
      }
      function pos(ev) { var r = cv.canvas.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; }
      function toNt(x) { return Math.round((x - geo.x0) / (geo.x1 - geo.x0) * geo.tot); }
      cv.canvas.addEventListener('pointerdown', function (ev) {
        if (!geo) return;
        var p = pos(ev), best = null, bd = 18;
        var J = judge({ ex: st.ex, start: st.start, ptc: st.ptc, thr: st.thr });
        J.bounds.forEach(function (b, k) { var d = Math.hypot(p.x - geo.X(b), p.y - (geo.y + 28)); if (d < bd) { bd = d; best = { t: 'b', k: k }; } });
        var dp = Math.hypot(p.x - geo.X(st.ptc), p.y - (geo.y - 62)); if (dp < bd + 4 || (Math.abs(p.x - geo.X(st.ptc)) < 10 && p.y < geo.y)) { best = { t: 'p' }; bd = dp; }
        var ds = Math.hypot(p.x - geo.X(st.start), p.y - (geo.y + 22)); if (ds < bd) best = { t: 's' };
        if (best) { drag = best; cv.canvas.setPointerCapture(ev.pointerId); ev.preventDefault(); }
      });
      cv.canvas.addEventListener('pointermove', function (ev) {
        if (!drag) return;
        var n = toNt(pos(ev).x);
        if (drag.t === 'p') { st.ptc = clampPtc(n); sP.set(st.ptc); }
        else if (drag.t === 's') { st.start = Math.max(10, Math.min(200, n)); st.ptc = clampPtc(st.ptc); }
        else {
          var k = drag.k, before = 0; for (var i = 0; i < k; i++) before += st.ex[i];
          var pair = st.ex[k] + st.ex[k + 1], nl = Math.max(30, Math.min(pair - 30, n - before));
          st.ex[k] = nl; st.ex[k + 1] = pair - nl;
        }
        st.prog = 1; draw();
      });
      function end() { drag = null; }
      cv.canvas.addEventListener('pointerup', end);
      cv.canvas.addEventListener('pointercancel', end);
      cv.canvas.style.touchAction = 'none';
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      draw();
    }
  });
})();
