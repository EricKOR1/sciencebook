/* 세포생물학 6 키네신: 부하를 받는 키네신의 확률적 걸음 — 두 단계 모형 v(F) = d/(1/k₁ + e^(Fδ/k_BT)/k₂⁰)와 뒷걸음 */
Sims.register('mj-kinesin-load', {
  title: '부하를 받는 키네신의 확률적 걸음 — 두 단계 모형과 멈춤',
  caption: 'ATP 농도, 부하 F, 힘에 민감한 거리 δ, 뒷걸음 비율을 바꾸어 보자. 한 순환은 부하와 무관한 단계(k₁, ATP 결합·가수 분해)와 힘을 거스르는 단계(k₂ = k₂⁰e^(−Fδ/k_BT))가 차례로 일어나며, 각 단계의 체류 시간은 지수 분포에서 뽑는다. ' +
    'k₁ = 110[ATP]/(66 µM + [ATP])로 두면 무부하 속도가 v_max ≈ 800 nm/s, K_M ≈ 60 µM의 미카엘리스–멘텐 꼴이 된다(맨 오른쪽 \'포화\'는 k₁ = 110 s⁻¹). ' +
    '한 순환이 끝나면 8 nm 앞 또는 뒤로 걷고, 뒷걸음:앞걸음 비는 r₀e^(F(d−δ)/k_BT)로 두었다(무부하 비 r₀, 나머지 거리 d − δ가 뒷걸음 쪽 힘 의존을 맡는다는 가정). 뒷걸음이 없으면 속도가 0이 되지 않고, 있으면 비가 1이 되는 힘에서 멈춘다. ' +
    'd = 8 nm, k₂⁰ = 1100 s⁻¹, k_BT = 4.12 pN·nm(25 ℃), ATP 하나에 한 걸음(뒷걸음도 ATP 하나)으로 두었다.',
  init: function (api) {
    var d = 8, k20 = 1100, kT = 4.12, EATP = 83;
    var P = { la: Math.log10(2000), F: 0, dl: 3.0, lr: -3 };
    var SAT = 3.35, NONE = -4.9;
    function k1() { if (P.la >= SAT - 1e-9) return 110; var c = Math.pow(10, P.la); return 110 * c / (66 + c); }
    function r0() { return P.lr <= NONE + 1e-9 ? 0 : Math.pow(10, P.lr); }
    function k2(F) { return k20 * Math.exp(-F * P.dl / kT); }
    function ratio(F) { return r0() * Math.exp(F * (d - P.dl) / kT); }
    function vModel(F) { return d / (1 / k1() + 1 / k2(F)); }
    function vBack(F) { var r = ratio(F), pb = r / (1 + r); return vModel(F) * (1 - 2 * pb); }
    function stall() { var r = r0(); if (!(r > 0)) return Infinity; return kT * Math.log(1 / r) / (d - P.dl); }
    function expo(k) { return -Math.log(1 - Math.random()) / k; }

    // 상태: 모형 시간 tm(s), 위치 x(nm), 두 머리 위치(nm), 다음 사건까지 남은 시간
    var S = { tm: 0, x: 0, heads: [-4, 4], lead: 1, next: 0, trace: [], anim: null, nf: 0, nb: 0 };
    function newCycle() { S.next = S.tm + expo(k1()) + expo(k2(P.F)); }
    function reset() { S.tm = 0; S.x = 0; S.heads = [-4, 4]; S.lead = 1; S.trace = [[0, 0]]; S.anim = null; S.nf = 0; S.nb = 0; newCycle(); }
    function doStep() {
      var r = ratio(P.F), back = Math.random() < r / (1 + r);
      var rear = 1 - S.lead;
      if (!back) { var from = S.heads[rear]; S.heads[rear] += 16; S.anim = { h: rear, from: from, to: S.heads[rear], t: 0 }; S.lead = rear; S.x += 8; S.nf++; }
      else { var lead = S.lead, f2 = S.heads[lead]; S.heads[lead] -= 16; S.anim = { h: lead, from: f2, to: S.heads[lead], t: 0 }; S.lead = 1 - lead; S.x -= 8; S.nb++; }
      S.trace.push([S.tm, S.x - (back ? -8 : 8)]); S.trace.push([S.tm, S.x]);
      if (S.trace.length > 400) S.trace.splice(0, S.trace.length - 400);
    }
    function cycleTime() { return 1 / k1() + 1 / k2(P.F); }
    // 화면 속도: 평균 순환이 화면에서 약 0.45초가 되도록 늦춘다
    function slow() { return cycleTime() / 0.45; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.2 : 0.78; }, label: '미세 소관 위를 걷는 키네신, 위치–시간 기록, 힘–속도 곡선과 걸음당 일' });
    var ctx = cv.ctx;
    var rK = api.readout('k₁'), rV = api.readout('평균 속도(모형)'), rR = api.readout('뒷걸음 : 앞걸음'), rW = api.readout('걸음당 일 F·d');
    var atpSlider = api.slider({ id: 'mj-kinesin-load-atp', label: '[ATP]', min: 0, max: SAT, step: 0.05, value: P.la, format: function (v) { if (v >= SAT - 1e-9) return '포화'; var c = Math.pow(10, v); return c >= 1000 ? (c / 1000).toFixed(1) + ' mM' : c.toPrecision(2).replace(/\.0$/, '') + ' µM'; }, onInput: function (v) { P.la = v; changed(); } });
    var sF = api.slider({ id: 'mj-kinesin-load-f', label: '부하 F', min: 0, max: 8, step: 0.1, value: P.F, format: function (v) { return v.toFixed(1) + ' pN'; }, onInput: function (v) { P.F = v; changed(); } });
    var sD = api.slider({ id: 'mj-kinesin-load-delta', label: 'δ', min: 1, max: 5, step: 0.1, value: P.dl, format: function (v) { return v.toFixed(1) + ' nm'; }, onInput: function (v) { P.dl = v; changed(); } });
    var sR = api.slider({ id: 'mj-kinesin-load-back', label: '무부하 뒷걸음 비 r₀', min: NONE, max: -1, step: 0.1, value: P.lr, format: function (v) { return v <= NONE + 1e-9 ? '없음' : '1 : ' + Math.round(Math.pow(10, -v)).toLocaleString('en-US'); }, onInput: function (v) { P.lr = v; changed(); } });
    var g = api.group();
    var playBtn = api.button('재생', function () { if (loop.wanted) { loop.pause(); playBtn.textContent = '재생'; } else { loop.play(); playBtn.textContent = '멈춤'; } }, { primary: true, parent: g });
    api.button('힘–속도 측정', function () { measure(); draw(); }, { parent: g });
    api.button('예제 13 조건', function () { atpSlider.set(SAT); sF.set(4); sD.set(3); sR.set(NONE); }, { parent: g });

    var pts = [];   // 측정점 [F, v]
    function measure() {
      pts = [];
      for (var F = 0; F <= 8.0001; F += 0.5) {
        var x = 0, tt = 0, r = ratio(F), pb = r / (1 + r), a = k1(), b = k2(F);
        for (var n = 0; n < 1500; n++) { tt += expo(a) + expo(b); x += Math.random() < pb ? -d : d; }
        pts.push([F, x / tt]);
      }
    }
    function changed() { pts = []; reset(); draw(); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var dtm = Math.min(dt, 0.1) * slow();
      var tEnd = S.tm + dtm;
      while (S.next <= tEnd) { S.tm = S.next; doStep(); newCycle(); }
      S.tm = tEnd;
      if (S.anim) { S.anim.t += Math.min(dt, 0.1) / 0.22; if (S.anim.t >= 1) S.anim = null; }
      draw();
    });

    function axisFrame(T, x, y, w, h, title) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, x, y - 6);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var top = { x: 0, y: 0, w: w, h: narrow ? h * 0.26 : h * 0.3 };
      var A, B, C;
      if (narrow) {
        A = { x: 48, y: top.h + 24, w: w - 58, h: h * 0.16 };
        B = { x: 48, y: A.y + A.h + 50, w: w - 58, h: h * 0.18 };
        C = { x: 10, y: B.y + B.h + 46, w: w - 20, h: h - (B.y + B.h + 46) - 6 };
      } else {
        var by = top.h + 24, bh = h - by - 34 - 110;
        A = { x: 48, y: by, w: w * 0.42, h: bh };
        B = { x: A.x + A.w + 70, y: by, w: w - (A.x + A.w + 70) - 10, h: bh };
        C = { x: 10, y: by + bh + 58, w: w - 20, h: 70, wide: true };
      }
      // ── 미세 소관과 키네신 ──
      var pxnm = narrow ? 3.2 : 5.5, cx = w / 2, my = top.h - 30;
      var view = S.x;            // 줄기가 가운데 오도록 화면을 따라감
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, top.h);
      var startNm = Math.floor((view - cx / pxnm) / 8) * 8 - 8;
      for (var nm = startNm; nm < view + cx / pxnm + 8; nm += 8) {
        var X = cx + (nm - view) * pxnm;
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X, my, 4 * pxnm, 14);
        ctx.fillStyle = T.figBlue; ctx.fillRect(X + 4 * pxnm, my, 4 * pxnm, 14);
      }
      ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('−끝', 6, my + 30);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figRed; ctx.fillText('+끝 →', w - 6, my + 30);
      var hp = S.heads.slice(), lift = [0, 0];
      if (S.anim) { var e = S.anim.t; hp[S.anim.h] = S.anim.from + (S.anim.to - S.anim.from) * e; lift[S.anim.h] = Math.sin(Math.PI * e) * 26; }
      var jx = cx + ((hp[0] + hp[1]) / 2 - view) * pxnm, jy = my - 52;
      [[0, T.figViolet, T.figSoftViolet], [1, T.figTeal, T.figSoftTeal]].forEach(function (q) {
        var X = cx + (hp[q[0]] - view) * pxnm, Y = my - 9 - lift[q[0]];
        ctx.beginPath(); ctx.moveTo(X, Y - 7); ctx.lineTo(jx, jy); ctx.strokeStyle = q[1]; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(X, Y, 3.6 * pxnm / 1.2, 8, 0, 0, 7); ctx.fillStyle = q[2]; ctx.fill(); ctx.strokeStyle = q[1]; ctx.lineWidth = 1.5; ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx, jy - 34); ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(jx, jy - 46, 12, 0, 7); ctx.fillStyle = T.figSoftGreen; ctx.fill(); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.5; ctx.stroke();
      if (P.F > 0) {
        var aw = 10 + P.F * 9;
        ctx.beginPath(); ctx.moveTo(jx - 14, jy - 46); ctx.lineTo(jx - 14 - aw, jy - 46); ctx.strokeStyle = T.figRed; ctx.lineWidth = 3; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(jx - 22 - aw, jy - 46); ctx.lineTo(jx - 12 - aw, jy - 52); ctx.lineTo(jx - 12 - aw, jy - 40); ctx.closePath(); ctx.fillStyle = T.figRed; ctx.fill();
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('F = ' + P.F.toFixed(1) + ' pN', jx - 26 - aw, jy - 42);
      }
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      var sf = slow(); ctx.fillText('한 칸 = 8 nm(이량체), 화면 속도 = 실제의 ' + (sf < 1 ? '1/' + Math.round(1 / sf) : sf.toFixed(1) + '배'), 6, 14);
      ctx.fillText('앞걸음 ' + S.nf + ' · 뒷걸음 ' + S.nb, 6, 30);
      // ── 위치–시간 ──
      var span = Math.max(30 * cycleTime(), 0.05), t1 = Math.max(S.tm, span), t0 = t1 - span;
      var xs = S.trace.filter(function (p) { return p[0] >= t0; }), xmin = S.x - 40, xmax = S.x + 40;
      xs.forEach(function (p) { if (p[1] < xmin) xmin = p[1]; if (p[1] > xmax) xmax = p[1]; });
      xmin = Math.floor(xmin / 8) * 8; xmax = Math.ceil(xmax / 8) * 8 + 8;
      axisFrame(T, A.x, A.y, A.w, A.h, '위치–시간 (8 nm 계단)');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.setLineDash([2, 4]);
      if ((xmax - xmin) / 8 < 40) for (var gy = xmin; gy <= xmax; gy += 8) { var Yg = A.y + A.h - (gy - xmin) / (xmax - xmin) * A.h; ctx.beginPath(); ctx.moveTo(A.x, Yg); ctx.lineTo(A.x + A.w, Yg); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.beginPath();
      var pts2 = xs.concat([[S.tm, S.x]]), prev = null;
      var before = S.trace.filter(function (p) { return p[0] < t0; });
      if (before.length) pts2.unshift([t0, before[before.length - 1][1]]);
      pts2.forEach(function (p, j) { var X = A.x + (p[0] - t0) / span * A.w, Y = A.y + A.h - (p[1] - xmin) / (xmax - xmin) * A.h; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText(xmax + ' nm', A.x - 3, A.y + 10); ctx.fillText(xmin + '', A.x - 3, A.y + A.h);
      ctx.textAlign = 'center'; ctx.fillText('시간 (최근 ' + (span < 1 ? (span * 1000).toFixed(0) + ' ms' : span.toFixed(1) + ' s') + ')', A.x + A.w / 2, A.y + A.h + 14);
      // ── 힘–속도 ──
      axisFrame(T, B.x, B.y, B.w, B.h, '힘–속도: 점선 모형 식, 실선 뒷걸음 포함');
      var vmax = 900;
      function bx(F) { return B.x + F / 8 * B.w; } function by_(v) { return B.y + B.h - (v + 100) / (vmax + 100) * B.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(B.x, by_(0)); ctx.lineTo(B.x + B.w, by_(0)); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      [[vModel, T.figMuted, [6, 4]], [vBack, T.figBlue, []]].forEach(function (c) {
        ctx.beginPath(); for (var q = 0; q <= 160; q++) { var F = 8 * q / 160, X = bx(F), Y = by_(c[0](F)); if (q) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.setLineDash(c[2]); ctx.stroke(); ctx.setLineDash([]);
      });
      pts.forEach(function (p) { ctx.beginPath(); ctx.arc(bx(p[0]), by_(p[1]), 3.6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); });
      ctx.beginPath(); ctx.moveTo(bx(P.F), B.y); ctx.lineTo(bx(P.F), B.y + B.h); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
      var Fs = stall();
      if (isFinite(Fs) && Fs <= 8) { ctx.beginPath(); ctx.arc(bx(Fs), by_(0), 4.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); }
      ctx.restore();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var ft = 0; ft <= 8; ft += 2) ctx.fillText(String(ft), bx(ft), B.y + B.h + 13);
      ctx.fillText('F (pN)', B.x + B.w / 2, B.y + B.h + 27);
      ctx.textAlign = 'right'; ['0', '400', '800'].forEach(function (s) { ctx.fillText(s, B.x - 3, by_(+s) + 4); });
      ctx.save(); ctx.translate(B.x - 34, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('v (nm/s)', 0, 0); ctx.restore();
      if (pts.length) { ctx.textAlign = 'right'; ctx.fillStyle = T.figAmber; ctx.fillText('● 모의 측정', B.x + B.w - 4, B.y + 14); }
      // ── 걸음당 일 막대 ──
      var Wk = P.F * d;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('걸음당 일과 ATP 에너지', C.x, C.y - 6);
      var lines = [vBack(P.F) > 0 ? '효율 F·d / 83 = ' + Math.round(Wk / EATP * 100) + ' %' : '효율: 뒤로 밀림(앞으로 일하지 못함)', '열역학 상한 83/8 ≈ 10 pN',
        isFinite(Fs) ? '멈춤 힘(빨간 점) ≈ ' + Fs.toFixed(1) + ' pN' : '뒷걸음 없음: 멈추지 않음'];
      var bw = C.wide ? C.w * 0.62 : C.w - 10, bh2 = C.wide ? 18 : Math.min(26, C.h / 5), scale = bw / 90;
      [[EATP, T.figAmber, 'ATP 1개 ≈ ' + EATP + ' pN·nm'], [Wk, T.figBlue, 'F·d = ' + Wk.toFixed(0) + ' pN·nm']].forEach(function (q, i) {
        var Y = C.y + 6 + i * (bh2 + (C.wide ? 10 : 26));
        ctx.fillStyle = T.figPanel; ctx.fillRect(C.x, Y, bw, bh2); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(C.x, Y, bw, bh2);
        ctx.fillStyle = q[1]; ctx.fillRect(C.x, Y, Math.min(q[0], 90) * scale, bh2);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        if (C.wide) ctx.fillText(q[2], C.x + bw + 10, Y + bh2 - 4); else ctx.fillText(q[2], C.x, Y + bh2 + 13);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      if (C.wide) { ctx.fillText(lines.join('   ·   '), C.x, C.y + 6 + 2 * (bh2 + 10) + 10); }
      else { var yy = C.y + 10 + 2 * (bh2 + 26) + 8; lines.forEach(function (t, i) { ctx.fillText(t, C.x, yy + 16 * i); }); }
      // 읽기 값
      rK.set(k1().toFixed(1) + ' s⁻¹');
      var vb = vBack(P.F); rV.set((Math.abs(vb) < 0.5 ? '0' : vb.toFixed(0)) + ' nm/s (뒷걸음 없이 ' + vModel(P.F).toFixed(0) + ')');
      var rr = ratio(P.F); rR.set(rr > 0 ? (rr >= 0.01 ? rr.toFixed(rr < 1 ? 3 : 2) : rr.toExponential(1)) : '0');
      rW.set(Wk.toFixed(0) + ' pN·nm (' + (Wk / kT).toFixed(1) + ' k_BT)');
    }
    reset();
    api.onResize(draw); api.onTheme(draw);
    draw();
    if (!api.reduced) { loop.play(); playBtn.textContent = '멈춤'; }
  },
});
