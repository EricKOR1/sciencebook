/* 세포생물학 5 액틴: 두 끝 중합 모형 — 유리 단위체 농도의 수렴, 트레드밀링, 가시 끝 캡핑 */
Sims.register('mj-actin-two-ends', {
  title: '두 끝 모형 — 정상 상태 농도와 트레드밀링',
  caption: '총 액틴과 필라멘트 끝의 농도를 정하고 실행해 보자. 유리 단위체 농도 c 는 dc/dt = −N[(k_on^B c − k_off^B) + (k_on^P c − k_off^P)] 를 따라 두 끝의 임계 농도 사이의 정상 상태 값으로 수렴하고, 그때 가시 끝은 자라고 뾰족 끝은 줄어 표지 단위체(★)가 필라멘트 안에서 뾰족 끝 쪽으로 흘러간다. "가시 끝 캡핑"을 켜면 가시 끝 항이 빠져 정상 상태가 뾰족 끝의 임계 농도로 올라간다. ADP-액틴 상수로 바꾸면 두 임계 농도가 거의 같아 흐름이 사라진다. 끝마다 상수 한 벌만 쓰는 단순 모형이며, 필라멘트 수 N 은 일정하다고 두었다(필라멘트가 다 풀리면 멈춘다). 단위체 색(ATP·ADP·Pᵢ·ADP)은 붙은 뒤 흐른 시간으로 정한 모식이다.',
  init: function (api) {
    var P = { ctot: 2, N: 0.01, kB: 11.6, kBo: 1.4, kP: 1.3, kPo: 0.8, cap: false, fromMono: true };
    var S;   // 상태
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.66; }, label: '유리 단위체 농도의 시간 변화, 두 끝의 신장 속도 직선, 트레드밀링하는 필라멘트' });
    var ctx = cv.ctx;

    var rT = api.readout('시간 ');
    var rC = api.readout('유리 단위체 c ');
    var rF = api.readout('F-액틴 ');
    var rCss = api.readout('이론 정상 상태 ');
    var rV = api.readout('끝 하나의 신장(가시/뾰족) ');

    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function lg(v) { return Math.log10(v); }

    var g1 = api.group();
    var sC = api.slider({ id: 'mj-actin-two-ends-ctot', label: '총 액틴', min: lg(0.05), max: 1, step: 0.01, value: lg(P.ctot), parent: g1,
      format: function (v) { var x = Math.pow(10, v); return (x < 1 ? x.toFixed(2) : x.toFixed(1)) + ' μM'; }, onInput: function (v) { P.ctot = Math.pow(10, v); reset(); } });
    var sN = api.slider({ id: 'mj-actin-two-ends-n', label: '필라멘트(끝) 농도 N', min: -3, max: -1, step: 0.01, value: lg(P.N), parent: g1,
      format: function (v) { return (Math.pow(10, v) * 1000).toFixed(v < -2 ? 1 : 0) + ' nM'; }, onInput: function (v) { P.N = Math.pow(10, v); reset(); } });
    var g2 = api.group();
    var sKB = api.slider({ id: 'mj-actin-two-ends-kb', label: '가시 끝 k_on', min: 0.1, max: 20, step: 0.1, value: P.kB, parent: g2,
      format: function (v) { return v.toFixed(1) + ' μM⁻¹s⁻¹'; }, onInput: function (v) { P.kB = v; reset(); } });
    var sKBo = api.slider({ id: 'mj-actin-two-ends-kbo', label: '가시 끝 k_off', min: 0.1, max: 10, step: 0.1, value: P.kBo, parent: g2,
      format: function (v) { return v.toFixed(1) + ' s⁻¹'; }, onInput: function (v) { P.kBo = v; reset(); } });
    var sKP = api.slider({ id: 'mj-actin-two-ends-kp', label: '뾰족 끝 k_on', min: 0.05, max: 5, step: 0.01, value: P.kP, parent: g2,
      format: function (v) { return v.toFixed(2) + ' μM⁻¹s⁻¹'; }, onInput: function (v) { P.kP = v; reset(); } });
    var sKPo = api.slider({ id: 'mj-actin-two-ends-kpo', label: '뾰족 끝 k_off', min: 0.05, max: 5, step: 0.01, value: P.kPo, parent: g2,
      format: function (v) { return v.toFixed(2) + ' s⁻¹'; }, onInput: function (v) { P.kPo = v; reset(); } });
    var g3 = api.group();
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '실행'; } else { if (S.done) reset(); loop.play(); bPlay.textContent = '멈춤'; } }, { primary: true, parent: g3 });
    var bCap = api.button('가시 끝 캡핑', function () { P.cap = !P.cap; bCap.setAttribute('aria-pressed', P.cap ? 'true' : 'false'); reset(); }, { toggle: true, pressed: false, parent: g3 });
    var bMode = api.button('필라멘트로 시작', function () { P.fromMono = !P.fromMono; bMode.setAttribute('aria-pressed', P.fromMono ? 'false' : 'true'); reset(); }, { toggle: true, pressed: false, parent: g3 });
    api.button('ATP-액틴 상수', function () { setK(11.6, 1.4, 1.3, 0.8); }, { parent: g3 });
    api.button('ADP-액틴 상수', function () { setK(3.8, 7.2, 0.16, 0.27); }, { parent: g3 });
    function setK(a, b, c, d) { sKB.input.value = a; sKBo.input.value = b; sKP.input.value = c; sKPo.input.value = d; P.kB = a; P.kBo = b; P.kP = c; P.kPo = d;
      [sKB, sKBo, sKP, sKPo].forEach(function (s) { s.input.dispatchEvent(new Event('input')); }); reset(); }

    function vB(c) { return P.kB * c - P.kBo; }
    function vP(c) { return P.kP * c - P.kPo; }
    function css() { var on = (P.cap ? 0 : P.kB) + P.kP, off = (P.cap ? 0 : P.kBo) + P.kPo; return off / on; }

    function reset() {
      var rate = P.N * ((P.cap ? 0 : P.kB) + P.kP);
      var T = Math.min(4000, Math.max(20, 6 / rate));
      var nice = [20, 30, 50, 60, 100, 150, 200, 300, 500, 600, 1000, 1500, 2000, 3000, 4000];
      for (var i = 0; i < nice.length; i++) if (nice[i] >= T) { T = nice[i]; break; }
      var c0 = P.fromMono ? P.ctot : Math.min(P.ctot, 0.05);
      var L0 = Math.max(0, (P.ctot - c0) / P.N);      // 필라멘트 하나의 단위체 수
      S = { t: 0, c: c0, T: T, warp: T / 12, hist: [[0, c0]], xP: 0, xB: L0, born: [], k0: 0, done: false, gone: false };
      S.mark = Math.max(8, Math.round(Math.max(L0, (P.ctot - css()) / P.N) / 5));
      if (api.reduced) { advance(S.T); S.done = true; }
      if (loop && !loop.wanted && !api.reduced) { bPlay.textContent = '실행'; }
      draw();
    }

    function advance(dts) {
      var n = Math.max(1, Math.ceil(dts / 0.02));
      var h = dts / n;
      for (var i = 0; i < n; i++) {
        var ub = P.cap ? 0 : vB(S.c), up = vP(S.c);
        var F = P.ctot - S.c;
        var dc = -P.N * (ub + up);
        if (S.gone || (F <= 1e-9 && dc > 0)) { S.c = P.ctot; S.gone = S.xB - S.xP <= 1e-6; if (S.gone) break; }
        S.c = Math.min(P.ctot, Math.max(0, S.c + dc * h));
        var oldB = S.xB;
        S.xB += ub * h;
        S.xP -= up * h;
        if (S.xB < S.xP) { S.xB = S.xP = (S.xB + S.xP) / 2; S.gone = true; S.c = P.ctot; }
        // 새로 붙은 단위체의 태어난 시각
        for (var k = Math.floor(oldB) + 1; k <= Math.floor(S.xB); k++) S.born[k] = S.t + i * h;
        S.t += h;
      }
      var last = S.hist[S.hist.length - 1];
      if (S.t - last[0] >= S.T / 300) S.hist.push([S.t, S.c]);
    }

    var loop = api.loop(function (dt) {
      if (S.done) return;
      advance(dt * S.warp);
      if (S.t >= S.T) {
        if (S.T >= 8000 || S.gone) { S.done = true; loop.pause(); bPlay.textContent = '다시 실행'; }
        else { S.T *= 2; var h2 = []; for (var i = 0; i < S.hist.length; i += 2) h2.push(S.hist[i]); S.hist = h2; }
      }
      draw();
    });

    function axes(x0, y0, w, h, T) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var A, B, C;   // 패널
      if (narrow) { A = { x: 46, y: 22, w: w - 60, h: h * 0.30 }; B = { x: 46, y: h * 0.30 + 78, w: w - 60, h: h * 0.25 }; C = { x: 10, y: h * 0.55 + 140, w: w - 20, h: h * 0.45 - 146 }; }
      else { A = { x: 52, y: 24, w: w * 0.55 - 70, h: h * 0.56 - 40 }; B = { x: w * 0.55 + 46, y: 24, w: w * 0.45 - 60, h: h * 0.56 - 40 }; C = { x: 12, y: h * 0.56 + 50, w: w - 24, h: h * 0.44 - 60 }; }
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      // ── A: c(t), F(t)
      var ymax = Math.max(P.ctot, 0.7) * 1.05;
      var useLog = P.ctot > 3;
      function ay(v) {
        if (useLog) { var lo = -2, hi = Math.log10(ymax); var lv = Math.log10(Math.max(v, 0.01)); return A.y + A.h - (lv - lo) / (hi - lo) * A.h; }
        return A.y + A.h - v / ymax * A.h;
      }
      function ax(t) { return A.x + t / S.T * A.w; }
      axes(A.x, A.y, A.w, A.h, T);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      var ticks = useLog ? [0.01, 0.1, 1, 10].filter(function (v) { return v <= ymax; }) : [0, ymax / 1.05 / 2, ymax / 1.05];
      ticks.forEach(function (v) { ctx.fillText(v < 0.1 && v > 0 ? v.toFixed(2) : v.toFixed(v < 1 && v > 0 ? 2 : 1), A.x - 5, ay(v) + 4); });
      ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (f) { ctx.fillText(Math.round(S.T * f) + '', ax(S.T * f), A.y + A.h + 15); });
      ctx.fillText('시간 (s)', A.x + A.w / 2, A.y + A.h + 30);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('농도 (μM' + (useLog ? ', 로그 눈금)' : ')'), A.x - 40, A.y - 8);
      // 기준선: 두 임계 농도
      [[P.kBo / P.kB, T.figRed], [P.kPo / P.kP, T.figBlue]].forEach(function (q) {
        if (q[0] > ymax) return;
        ctx.strokeStyle = q[1]; ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(A.x, ay(q[0])); ctx.lineTo(A.x + A.w, ay(q[0])); ctx.stroke(); ctx.setLineDash([]);
      });
      // 곡선
      function curve(fn, col, wd) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath();
        S.hist.forEach(function (p, i) { var X = ax(p[0]), Y = ay(fn(p[1])); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
        ctx.lineTo(ax(S.t), ay(fn(S.c))); ctx.stroke();
      }
      curve(function (c) { return P.ctot - c; }, T.figAmber, 2);
      curve(function (c) { return c; }, T.figViolet, 2.6);
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = T.figViolet; ctx.fillText('유리 단위체 c', A.x + A.w, A.y + 12);
      ctx.fillStyle = T.figAmber; ctx.fillText('F-액틴', A.x + A.w, A.y + 27);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText('점선: 두 끝의 임계 농도', A.x + A.w, A.y + 41);
      // ── B: 두 끝의 신장 속도 직선
      var cmax = Math.max(1.0, 1.25 * P.kPo / P.kP, 1.25 * P.kBo / P.kB);
      var vmin = -Math.max(P.kBo, P.kPo) * 1.2, vmax = Math.max(P.kB * cmax - P.kBo, 2);
      function bx(c) { return B.x + c / cmax * B.w; }
      function by(v) { return B.y + B.h - (v - vmin) / (vmax - vmin) * B.h; }
      // 트레드밀링 띠
      var c1 = Math.min(P.kBo / P.kB, P.kPo / P.kP), c2 = Math.max(P.kBo / P.kB, P.kPo / P.kP);
      if (!P.cap && c2 - c1 > 1e-3) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(bx(Math.min(c1, cmax)), B.y, bx(Math.min(c2, cmax)) - bx(Math.min(c1, cmax)), B.h); }
      axes(B.x, B.y, B.w, B.h, T);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(B.x, by(0)); ctx.lineTo(B.x + B.w, by(0)); ctx.stroke();
      function line(fn, col, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.setLineDash(dash || []);
        ctx.beginPath(); ctx.moveTo(bx(0), by(fn(0))); ctx.lineTo(bx(cmax), by(Math.min(vmax, fn(cmax)))); ctx.stroke(); ctx.setLineDash([]);
      }
      if (!P.cap) line(vB, T.figRed); else line(vB, T.figLine, [5, 4]);
      line(vP, T.figBlue);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      [0, cmax / 2, cmax].forEach(function (c) { ctx.fillText(c.toFixed(c < 1 ? 2 : 1), bx(c), B.y + B.h + 15); });
      ctx.fillText('유리 단위체 c (μM)', B.x + B.w / 2, B.y + B.h + 30);
      ctx.textAlign = 'right'; ctx.fillText('0', B.x - 5, by(0) + 4);
      ctx.fillText(vmax.toFixed(0), B.x - 5, by(vmax) + 8);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText('끝 하나의 신장 속도 (단위체/s)', B.x - 30, B.y - 8);
      ctx.font = '600 12px ' + T.fontBody;
      ctx.fillStyle = P.cap ? T.figMuted : T.figRed; ctx.fillText(P.cap ? '가시 끝(막힘)' : '가시 끝', B.x + 6, B.y + 14);
      ctx.fillStyle = T.figBlue; ctx.fillText('뾰족 끝', B.x + 6, B.y + 29);
      // 현재 c
      var cc = S.c;
      if (cc <= cmax) {
        ctx.strokeStyle = T.figViolet; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(bx(cc), B.y); ctx.lineTo(bx(cc), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
        [[P.cap ? null : vB(cc), T.figRed], [vP(cc), T.figBlue]].forEach(function (q) {
          if (q[0] === null) return;
          var Y = by(Math.max(vmin, Math.min(vmax, q[0])));
          ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(bx(cc), Y, 5, 0, 7); ctx.fill();
        });
      } else {
        ctx.fillStyle = T.figViolet; ctx.textAlign = 'right'; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText('c = ' + cc.toFixed(2) + ' μM →', B.x + B.w, B.y + B.h - 8);
      }
      // ── C: 필라멘트
      drawFil(T, C);
      // 읽기
      rT.set(S.t.toFixed(0) + ' s');
      rC.set(S.c.toFixed(3) + ' μM');
      rF.set((P.ctot - S.c).toFixed(2) + ' μM');
      rCss.set(css() > P.ctot ? '필라멘트가 모두 풀림' : css().toFixed(3) + ' μM');
      rV.set(S.gone ? '필라멘트 없음' : ((P.cap ? '막힘' : fmt(vB(S.c), 2)) + ' / ' + fmt(vP(S.c), 2) + ' 단위체/s'));
    }

    function ageCol(T, k) {
      var b = S.born[k];
      if (b === undefined) return [T.figSoftAmber, T.figAmber];
      var age = S.t - b;
      if (age < 2) return [T.figRed, T.figRed];
      if (age < 300) return [T.figSoftRed, T.figRed];
      return [T.figSoftAmber, T.figAmber];
    }

    function drawFil(T, C) {
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('필라멘트 하나(가운데를 기준으로 본 모습, ' + S.warp.toFixed(S.warp < 10 ? 1 : 0) + '배속)', C.x + 4, C.y - 10);
      var L = S.xB - S.xP;
      var yc = C.y + C.h / 2;
      if (S.gone || L < 0.5) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('필라멘트가 모두 풀렸다 (총 액틴 < 정상 상태 농도)', C.x + C.w / 2, yc);
        return;
      }
      var room = C.w - 90;
      var ppm = Math.min(12, room / Math.max(L, 1));      // px per monomer
      var mid = (S.xB + S.xP) / 2, xc = C.x + C.w / 2;
      function X(k) { return xc + (k - mid) * ppm; }
      var kLo = Math.ceil(S.xP), kHi = Math.floor(S.xB);
      if (ppm >= 3) {
        for (var k = kLo; k <= kHi; k++) {
          var col = ageCol(T, k);
          var yy = yc + (k % 2 ? 4 : -4);
          ctx.fillStyle = col[0]; ctx.strokeStyle = col[1]; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(X(k), yy, Math.max(2, ppm * 0.62), 0, 7); ctx.fill(); ctx.stroke();
        }
      } else {
        var step = 1 / ppm;
        for (var px = X(S.xP); px < X(S.xB); px += 1) {
          var kk = Math.floor(mid + (px - xc) / ppm);
          var cl = ageCol(T, kk);
          ctx.fillStyle = cl[0]; ctx.fillRect(px, yc - 7, 1.2, 14);
        }
      }
      // 표지 단위체
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center';
      var first = Math.ceil(kLo / S.mark) * S.mark;
      for (var m = first; m <= kHi; m += S.mark) ctx.fillText('★', X(m), yc + 5);
      // 끝 표시
      ctx.font = '600 14px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.textAlign = 'right'; ctx.fillText('−', X(S.xP) - 10, yc + 5);
      ctx.textAlign = 'left'; ctx.fillText(P.cap ? '+ (막힘)' : '+', X(S.xB) + 10, yc + 5);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('길이 ' + Math.round(L) + ' 단위체 ≈ ' + (L * 2.7 / 1000).toFixed(2) + ' μm', C.x + 4, C.y + C.h + 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = T.figRed; ctx.fillText('● ATP', C.x + C.w - 120, C.y + C.h + 2);
      ctx.fillStyle = T.figRed; ctx.fillText('○ ADP·Pᵢ', C.x + C.w - 50, C.y + C.h + 2);
      ctx.fillStyle = T.figAmber; ctx.fillText('○ ADP', C.x + C.w, C.y + C.h + 2);
    }

    api.onResize(draw);
    reset();
    if (api.reduced) { bPlay.textContent = '실행'; loop.pause(); }
  },
});
