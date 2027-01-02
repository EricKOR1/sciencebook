/* 동물생리학 4 감각 생리: 달팽이관 진행파와 털세포 — 그린우드 진동수 지도, 바깥털세포 증폭기의 날카로움·압축, 볼츠만 개폐 곡선 위의 작동점 */
Sims.register('mj-cochlea-traveling-wave', {
  title: '달팽이관 진행파와 털세포 — 자리, 증폭, 변환 전류',
  caption: '순음의 진동수와 음압 수준을 고르면 35 mm 기저막(왼쪽 꼭대기, 오른쪽 바닥) 위 진행파와 포락선을 보여 준다. 봉우리 자리는 그린우드 함수 f = 165.4 × (10 의 2.1x/35 거듭제곱 − 0.88) Hz(x 는 꼭대기에서 잰 mm)로 정한다. 「바깥털세포 증폭기」를 켜면 봉우리 근처에서만 이득이 더해져 봉우리가 날카로워지고, 작은 소리는 크게·큰 소리는 덜 키우는 압축적 성장이 왼쪽 아래 입출력 곡선에 나타난다(끄면 직선). 기저막을 누르면 그 자리를 고르고, 오른쪽 아래에 그 자리 털 다발의 변위 범위를 볼츠만 개폐 곡선(X₀ = 20 nm, s = 10 nm) 위에 띠로, 변환 전류(통로 60 개 × 100 pS × 125 mV, 최대 750 pA)를 숫자로 보인다. 포락선 모양, 증폭 이득(최대 약 50 dB, 무릎 약 25 dB SPL), 다발 변위의 크기는 현상론적 모식 값이고 파의 움직임은 느리게 그렸다.',
  init: function (api) {
    var st = { lf: Math.log10(500), L: 40, amp: true, sel: null };
    var G0 = Math.pow(10, 50 / 20), AK = Math.pow(10, 25 / 20), KNM = 0.003;
    function gw(xmm) { return 165.4 * (Math.pow(10, 2.1 * xmm / 35) - 0.88); }
    function place(f) { return 35 * Math.log10(f / 165.4 + 0.88) / 2.1; }
    function gain(Ldb) { var a = Math.pow(10, Ldb / 20); return 1 + (G0 - 1) / (1 + Math.pow(a / AK, 0.75)); }
    function env(x, xp) { var d = x - xp; return d < 0 ? Math.exp(-(d / 1.3) * (d / 1.3)) : Math.exp(-d / 4); }
    function ampAt(x, xp, on) {   // 그 자리 털 다발 변위 진폭(nm)
      var a = Math.pow(10, st.L / 20), g = on ? 1 + (gain(st.L) - 1) * Math.exp(-Math.pow((x - xp) / 0.7, 2)) : 1;
      return KNM * a * env(x, xp) * g;
    }
    function Po(X) { return 1 / (1 + Math.exp(-(X - 20) / 10)); }
    function phase(x, xp) { return 2 * Math.PI * 2.2 * Math.exp(-(Math.max(x, xp - 3) - xp) / 2.6); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.66; }, label: '기저막 진행파, 입출력 곡선, 볼츠만 개폐 곡선' });
    var ctx = cv.ctx;
    var rP = api.readout('봉우리 자리 '), rA = api.readout('봉우리 변위 '), rW = api.readout('봉우리 너비(−10 dB) '), rI = api.readout('고른 자리 변환 전류 ');
    var tvis = 0;

    function lay() {
      var W = cv.w, H = cv.h;
      if (W < 560) {
        var h1 = H * 0.34;
        return { B: { x: 40, y: 30, w: W - 54, h: h1 - 50 }, IO: { x: 52, y: h1 + 18, w: W - 70, h: H * 0.3 - 40 }, BZ: { x: 52, y: h1 + H * 0.3 + 26, w: W - 70, h: H - h1 - H * 0.3 - 74 } };
      }
      var h1 = H * 0.46;
      return { B: { x: 46, y: 30, w: W - 62, h: h1 - 52 }, IO: { x: 64, y: h1 + 20, w: W / 2 - 100, h: H - h1 - 66 }, BZ: { x: W / 2 + 56, y: h1 + 20, w: W / 2 - 72, h: H - h1 - 66 } };
    }
    function frame(T, R, xr, yr, xl, yl, xt, yt, xf, yf, ylog) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; };
      var Y = ylog ? function (v) { return R.y + R.h - (Math.log10(v) - Math.log10(yr[0])) / (Math.log10(yr[1]) - Math.log10(yr[0])) * R.h; }
                   : function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      yt = yt || [];
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(xf ? xf(v) : String(v), X(v), R.y + R.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(yf ? yf(v) : String(v), R.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 18);
      if (yl) { ctx.save(); ctx.translate(R.x - 40, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore(); }
      return { X: X, Y: Y };
    }
    function stats() {
      var f = Math.pow(10, st.lf), xp = place(f);
      var pk = ampAt(xp, xp, st.amp);
      var lo = null, hi = null, th = pk / Math.sqrt(10);
      for (var x = 0; x <= 35; x += 0.01) { if (ampAt(x, xp, st.amp) >= th) { if (lo === null) lo = x; hi = x; } }
      return { f: f, xp: xp, pk: pk, wid: hi - lo };
    }

    function draw() {
      var T = api.tokens(), Ly = lay(), S = stats(), xp = S.xp;
      ctx.clearRect(0, 0, cv.w, cv.h);
      // 기저막 패널
      var B = Ly.B;
      var A = frame(T, B, [0, 35], [-1.15, 1.15], '꼭대기에서의 거리 (mm)  ← 꼭대기 · 바닥(난원창) →', '', [0, 5, 10, 15, 20, 25, 30, 35], null, null, null, false);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('기저막 변위(봉우리 = ' + S.pk.toPrecision(3) + ' nm 로 맞춘 눈금)', B.x, B.y - 6);
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      // 증폭기 없을 때 모양(높이 맞춤)
      if (st.amp) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([3, 4]); ctx.beginPath();
        for (var x = 0; x <= 35; x += 0.05) { var y = A.Y(env(x, xp)); if (x) ctx.lineTo(A.X(x), y); else ctx.moveTo(A.X(x), y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ['+', '-'].forEach(function (sg) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
        for (var x = 0; x <= 35; x += 0.05) { var v = ampAt(x, xp, st.amp) / S.pk; var y = A.Y(sg === '+' ? v : -v); if (x) ctx.lineTo(A.X(x), y); else ctx.moveTo(A.X(x), y); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var x2 = 0; x2 <= 35; x2 += 0.02) { var v2 = ampAt(x2, xp, st.amp) / S.pk * Math.cos(2 * Math.PI * tvis - phase(x2, xp)); var y2 = A.Y(v2); if (x2) ctx.lineTo(A.X(x2), y2); else ctx.moveTo(A.X(x2), y2); }
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(A.X(xp), B.y); ctx.lineTo(A.X(xp), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      var xs = st.sel === null ? xp : st.sel;
      ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(A.X(xs), B.y + B.h - 2); ctx.lineTo(A.X(xs) - 6, B.y + B.h + 9); ctx.lineTo(A.X(xs) + 6, B.y + B.h + 9); ctx.fill();
      if (st.amp) { ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText('회색 점선: 증폭기 없을 때의 모양(높이 맞춤)', B.x + B.w - 4, B.y + 4); }
      // 입출력 곡선(봉우리 자리)
      var IO = Ly.IO;
      var C = frame(T, IO, [0, 100], [0.1, 1000], '음압 수준 (dB SPL)', '봉우리 다발 변위 (nm)', [0, 20, 40, 60, 80, 100], [0.1, 1, 10, 100, 1000], null, function (v) { return String(v); }, true);
      ctx.save(); ctx.beginPath(); ctx.rect(IO.x, IO.y, IO.w, IO.h); ctx.clip();
      [[false, T.figMuted, [5, 4]], [true, T.figRed, []]].forEach(function (s) {
        ctx.strokeStyle = s[1]; ctx.lineWidth = 2; ctx.setLineDash(s[2]); ctx.beginPath();
        for (var Ld = 0; Ld <= 100; Ld += 1) { var a = Math.pow(10, Ld / 20) * KNM * (s[0] ? gain(Ld) : 1); var y = C.Y(Math.max(0.05, a)); if (Ld) ctx.lineTo(C.X(Ld), y); else ctx.moveTo(C.X(Ld), y); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.restore();
      ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.arc(C.X(st.L), C.Y(Math.max(0.1, S.pk)), 5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figRed; ctx.fillText('증폭기 켬(압축)', IO.x + 6, IO.y + 5);
      ctx.fillStyle = T.figMuted; ctx.fillText('끔(직선, 기울기 1)', IO.x + 6, IO.y + 20);
      // 볼츠만
      var BZ = Ly.BZ;
      var D = frame(T, BZ, [-60, 80], [0, 1], '다발 끝 변위 X (nm)', '열린 확률', [-60, -40, -20, 0, 20, 40, 60, 80], [0, 0.5, 1], function (v) { return String(v).replace('-', '−'); }, null, false);
      var Xa = ampAt(xs, xp, st.amp), lo = Math.max(-60, -Xa), hi = Math.min(80, Xa);
      ctx.fillStyle = T.figGreen; ctx.globalAlpha = 0.18; ctx.fillRect(D.X(lo), BZ.y, Math.max(2, D.X(hi) - D.X(lo)), BZ.h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var X = -60; X <= 80; X += 0.5) { if (X > -60) ctx.lineTo(D.X(X), D.Y(Po(X))); else ctx.moveTo(D.X(X), D.Y(Po(X))); }
      ctx.stroke();
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 4; ctx.beginPath();
      for (var X2 = lo; X2 <= hi + 1e-9; X2 += Math.max(0.2, (hi - lo) / 100)) { if (X2 > lo) ctx.lineTo(D.X(X2), D.Y(Po(X2))); else ctx.moveTo(D.X(X2), D.Y(Po(X2))); }
      ctx.stroke();
      ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(D.X(0), D.Y(Po(0)), 4.5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('초록 띠: 고른 자리 다발의 변위 범위(±' + Xa.toPrecision(2) + ' nm)', BZ.x + 4, BZ.y + 4);
      // 읽기 값
      var fx = S.f >= 1000 ? (S.f / 1000).toFixed(S.f >= 10000 ? 1 : 2) + ' kHz' : S.f.toFixed(0) + ' Hz';
      rP.set(fx + ' → 꼭대기에서 ' + xp.toFixed(1) + ' mm(바닥에서 ' + (35 - xp).toFixed(1) + ' mm)');
      rA.set(S.pk.toPrecision(3) + ' nm' + (st.amp ? ' (증폭 ' + (20 * Math.log10(gain(st.L))).toFixed(0) + ' dB)' : ''));
      rW.set(S.wid.toFixed(1) + ' mm');
      var n = 400, sum = 0, mn = 1e9, mx = -1e9;
      for (var k = 0; k < n; k++) { var I = 750 * Po(Xa * Math.sin(2 * Math.PI * k / n)); sum += I; mn = Math.min(mn, I); mx = Math.max(mx, I); }
      rI.set((st.sel === null ? '(봉우리) ' : '(꼭대기에서 ' + xs.toFixed(1) + ' mm) ') + mn.toFixed(0) + '~' + mx.toFixed(0) + ' pA, 평균 ' + (sum / n).toFixed(0) + ' pA');
    }
    var loop = api.loop(function (dt) { if (!(dt > 0)) return; tvis += Math.min(dt, 0.05) * 0.6; draw(); });
    api.onResize(draw);

    cv.canvas.addEventListener('pointerdown', function (e) {
      var r = cv.canvas.getBoundingClientRect(), B = lay().B;
      var px = (e.clientX - r.left) * cv.w / r.width, py = (e.clientY - r.top) * cv.h / r.height;
      if (px < B.x || px > B.x + B.w || py < B.y || py > B.y + B.h + 12) return;
      st.sel = Math.round(35 * (px - B.x) / B.w * 10) / 10; draw();
    });

    var sF = api.slider({ id: 'mj-cochlea-traveling-wave-f', label: '진동수(로그 눈금)', min: Math.log10(20), max: Math.log10(20000), step: 0.001, value: st.lf,
      format: function (v) { var f = Math.pow(10, v); return f >= 1000 ? (f / 1000).toFixed(2) + ' kHz' : f.toFixed(0) + ' Hz'; }, onInput: function (v) { st.lf = v; st.sel = null; draw(); } });
    var sL = api.slider({ id: 'mj-cochlea-traveling-wave-L', label: '음압 수준', min: 0, max: 100, step: 1, value: st.L, format: function (v) { return v + ' dB SPL'; }, onInput: function (v) { st.L = v; draw(); } });
    var g = api.group();
    var bAmp = api.button('바깥털세포 증폭기', function () { st.amp = !st.amp; bAmp.setAttribute('aria-pressed', String(st.amp)); draw(); }, { toggle: true, parent: g });
    bAmp.setAttribute('aria-pressed', 'true');
    api.button('고른 자리를 봉우리로', function () { st.sel = null; draw(); }, { parent: g });
    var g2 = api.group();
    [[200, '200 Hz'], [1000, '1 kHz'], [8000, '8 kHz']].forEach(function (p) {
      api.button(p[1], function () { sF.set(Math.log10(p[0])); st.lf = Math.log10(p[0]); st.sel = null; draw(); }, { parent: g2 });
    });

    draw();
    if (!api.reduced) loop.play();
  },
});
