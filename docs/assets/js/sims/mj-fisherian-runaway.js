/* 진화생물학 6 적응의 진화: 피셔 폭주 실험대 — 두 연속 형질(수컷 형질·암컷 선호)의 공진화 궤적,
   평형선 z = a ω² p, 폭주 문턱 Gzp/Gzz > 1/(a ω²), 선호의 비용이 평형선을 한 점으로 줄이는 것 */
Sims.register('mj-fisherian-runaway', {
  title: '피셔 폭주 실험대 — 궤적이 평형선보다 완만하면 달아난다',
  caption: '성 선택 계수 a, 생존 선택 폭 ω², 유전 공분산 Gzp, 선호의 비용 c 를 바꾸어 본다. 왼쪽 칸의 굵은 직선이 평형선 z = a ω² p 이고, 「재생」을 누르면 그 위에 궤적이 그려진다(처음에는 비어 있다). ' +
    '궤적의 기울기는 Δz/Δp = Gzz/Gzp 로 일정하므로, 그 기울기가 평형선보다 가파르면 선 위의 한 점으로 다가가 멈추고(수렴) 완만하면 선에서 멀어진다(폭주). 가파름이 수렴, 완만함이 폭주라는 점을 눈으로 확인해 보자. ' +
    'c 를 0 보다 크게 하면 선호가 늘 0 쪽으로 끌려 평형선이 한 점으로 줄어든다. ' +
    '가정: Gzz = 1, Gpp = 1 로 고정했고 세대는 이산이며 G 는 변하지 않는다고 본다. 선호 자체에 걸리는 직접 선택은 비용뿐이다. 계산에 난수를 쓰지 않으므로 같은 설정이면 늘 같은 궤적이 나온다.',
  init: function (api) {
    var st = { a: 0.6, w2: 3.0, Gzp: 0.45, c: 0.0, p: 1.2, z: 1.2, t: 0, off: false, run: false };
    var GZZ = 1.0, GPP = 1.0, PMAX = 6, ZMAX = 12, TMAX = 80;
    var traj = [], ser = [];
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.62 : 0.58; },
      label: '왼쪽: 암컷 선호 평균과 수컷 형질 평균의 상태 평면, 평형선과 궤적. 오른쪽 위: 두 평균의 세대별 변화. 오른쪽 아래: 유전 공분산과 폭주 문턱의 비교 막대'
    });
    var ctx = cv.ctx;
    var rTh = api.readout('폭주 문턱 Gzp '), rMu = api.readout('세대당 βz 배수 '),
        rJu = api.readout('판정 '), rNow = api.readout('지금의 (p, z) ');

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-fisherian-runaway-a', label: '성 선택 계수 a', min: 0.1, max: 1.0, step: 0.05, value: st.a,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; reset(); } });
    api.slider({ parent: g1, id: 'mj-fisherian-runaway-w', label: '생존 선택 폭 ω²', min: 1, max: 10, step: 0.5, value: st.w2,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.w2 = v; reset(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-fisherian-runaway-g', label: '유전 공분산 Gzp', min: 0, max: 1.2, step: 0.05, value: st.Gzp,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Gzp = v; reset(); } });
    api.slider({ parent: g2, id: 'mj-fisherian-runaway-c', label: '선호의 비용 c', min: 0, max: 0.2, step: 0.01, value: st.c,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.c = v; reset(); } });
    var g3 = api.group();
    var bRun = api.button('재생', function (b) {
      st.run = !st.run;
      if (st.run) { loop.play(); b.textContent = '멈춤'; } else { loop.pause(); b.textContent = '재생'; }
    }, { primary: true, parent: g3 });
    api.button('10세대 진행', function () { step(10); draw(); }, { parent: g3 });
    api.button('처음으로', function () { reset(); }, { parent: g3 });

    function eqSlope() { return st.a * st.w2; }
    function thresh() { return GZZ / (st.a * st.w2); }
    function mult() { return 1 + st.a * st.Gzp - GZZ / st.w2; }
    /* 비용이 있으면 평형은 원점뿐이고, 그 원점이 불안정할 때만 달아난다 */
    function away() { return st.c > 0 ? (mult() - 1 >= GPP * st.c) : (mult() > 1); }
    function beta(p, z) { return st.a * p - z / st.w2; }

    function step(n) {
      for (var i = 0; i < n && st.t < TMAX && !st.off; i++) {
        var bz = beta(st.p, st.z), bp = -st.c * st.p;
        var dp = st.Gzp * bz + GPP * bp;
        var dz = GZZ * bz + st.Gzp * bp;
        st.p += dp; st.z += dz; st.t += 1;
        if (st.p < -0.4) st.p = -0.4;
        if (st.z < -0.8) st.z = -0.8;
        traj.push([st.p, st.z]);
        ser.push([st.t, st.p, st.z]);
        if (st.p > PMAX * 1.02 || st.z > ZMAX * 1.02) { st.off = true; }
      }
      if (st.t >= TMAX || st.off) { st.run = false; loop.pause(); bRun.textContent = '재생'; }
    }
    function reset() {
      st.p = 1.2; st.z = 1.2; st.t = 0; st.off = false; traj.length = 0; ser.length = 0;
      st.run = false; loop.pause(); bRun.textContent = '재생'; draw();
    }
    var loop = api.loop(function (dt) { if (dt > 0) { step(Math.min(4, Math.max(1, Math.round(dt * 30)))); draw(); } });
    loop.pause();

    function proj(x0, y0, x1, y1, xa, xb, ya, yb) {
      return { X: function (v) { return x0 + (v - xa) / (xb - xa) * (x1 - x0); },
               Y: function (v) { return y0 + (v - ya) / (yb - ya) * (y1 - y0); } };
    }
    function dash(T, x1, y1, x2, y2, col, w) {
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = col || T.figMuted; ctx.lineWidth = w || 1;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    }
    function frame(T, p, xa, xb, ya, yb, xs, ys, xl, yl, xf, yf) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p.X(xa), p.Y(ya)); ctx.lineTo(p.X(xa), p.Y(yb));
      ctx.moveTo(p.X(xa), p.Y(ya)); ctx.lineTo(p.X(xb), p.Y(ya)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      xs.forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p.X(v), p.Y(ya)); ctx.lineTo(p.X(v), p.Y(ya) + 4); ctx.stroke();
        ctx.fillText(xf ? xf(v) : String(v), p.X(v), p.Y(ya) + 15);
      });
      ctx.fillText(xl, (p.X(xa) + p.X(xb)) / 2, p.Y(ya) + 30);
      ctx.textAlign = 'right';
      ys.forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p.X(xa) - 4, p.Y(v)); ctx.lineTo(p.X(xa), p.Y(v)); ctx.stroke();
        ctx.fillText(yf ? yf(v) : String(v), p.X(xa) - 6, p.Y(v) + 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText(yl, p.X(xa) - 2, p.Y(yb) - 9);
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var narrow = W < 560;
      var lw = narrow ? W : W * 0.50;
      var lbot = narrow ? H * 0.50 : H;

      /* ── 상태 평면 ── */
      var p1 = proj(56, lbot - 46, lw - 16, 34, 0, PMAX, 0, ZMAX);
      frame(T, p1, 0, PMAX, 0, ZMAX, [0, 2, 4, 6], [0, 4, 8, 12],
            '암컷 선호 평균 p', '수컷 형질 평균 z');
      /* 평형선 */
      var s = eqSlope();
      var pe = Math.min(PMAX, ZMAX / s);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(p1.X(0), p1.Y(0)); ctx.lineTo(p1.X(pe), p1.Y(s * pe)); ctx.stroke();
      ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'right';
      var elab = '평형선 (기울기 ' + s.toFixed(2) + ')';
      var ex = p1.X(pe) - 4, ey = p1.Y(s * pe) + (s * pe > ZMAX * 0.8 ? 16 : -8);
      var ew = ctx.measureText(elab).width;                 /* 평형선이 글자를 가로지르지 않게 바탕을 깐다 */
      ctx.fillStyle = T.figPaper; ctx.fillRect(ex - ew - 3, ey - 11, ew + 6, 15);
      ctx.fillStyle = T.figInk; ctx.fillText(elab, ex, ey);
      if (st.c > 0) {
        ctx.fillStyle = T.figViolet; ctx.textAlign = 'left';
        ctx.fillText('c > 0 — 평형은 원점 한 점뿐', p1.X(0.12), p1.Y(ZMAX * 0.94));
        ctx.beginPath(); ctx.arc(p1.X(0), p1.Y(0), 5, 0, 6.2832);
        ctx.fillStyle = T.figViolet; ctx.fill();
      }
      /* 궤적 */
      if (traj.length < 1) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('「재생」을 누르면 궤적이 그려진다', (p1.X(0) + p1.X(PMAX)) / 2, p1.Y(ZMAX * 0.55));
      } else {
        ctx.save();
        ctx.strokeStyle = away() ? T.figRed : T.figGreen; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(p1.X(1.2), p1.Y(1.2));
        traj.forEach(function (q) { ctx.lineTo(p1.X(q[0]), p1.Y(q[1])); });
        ctx.stroke(); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(p1.X(1.2), p1.Y(1.2), 4.4, 0, 6.2832);
      ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('출발', p1.X(1.2) + 8, p1.Y(1.2) + 14);
      ctx.beginPath(); ctx.arc(p1.X(st.p), p1.Y(st.z), 4.6, 0, 6.2832);
      ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();

      /* ── 시계열 ── */
      var rx0 = narrow ? 56 : lw + 52, rx1 = W - 16;
      var ry0 = narrow ? H * 0.755 : H * 0.49, ry1 = narrow ? H * 0.515 : 34;
      var p2 = proj(rx0, ry0, rx1, ry1, 0, TMAX, 0, ZMAX);
      frame(T, p2, 0, TMAX, 0, ZMAX, [0, 20, 40, 60, 80], [0, 4, 8, 12], '세대', '두 평균');
      if (ser.length < 2) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('기록은 비어 있다', (p2.X(0) + p2.X(TMAX)) / 2, p2.Y(ZMAX * 0.55));
      } else {
        [[1, T.figViolet, '선호 p'], [2, T.figBlue, '형질 z']].forEach(function (k) {
          ctx.save(); ctx.strokeStyle = k[1]; ctx.lineWidth = 2.2; ctx.beginPath();
          ser.forEach(function (q, i) {
            var y = Math.min(ZMAX, Math.max(0, q[k[0]]));
            if (i === 0) ctx.moveTo(p2.X(q[0]), p2.Y(y)); else ctx.lineTo(p2.X(q[0]), p2.Y(y));
          });
          ctx.stroke(); ctx.restore();
          var last = ser[ser.length - 1];
          ctx.fillStyle = k[1]; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'right';
          ctx.fillText(k[2], p2.X(TMAX) - 2, p2.Y(Math.min(ZMAX, Math.max(0.4, last[k[0]]))) - 6);
        });
      }

      /* ── 문턱 막대 ── */
      var bx0 = rx0, bx1 = rx1;
      var by = narrow ? H - 36 : H - 54;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('유전 공분산과 문턱', bx0 - 2, by - 40);
      var tmax = 1.2;
      ctx.fillStyle = T.figPanel; ctx.fillRect(bx0, by - 26, bx1 - bx0, 18);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx0, by - 26, bx1 - bx0, 18);
      var wfill = (bx1 - bx0) * Math.min(1, st.Gzp / tmax);
      ctx.fillStyle = away() ? T.figRed : T.figGreen;      /* 궤적 색·판정과 같은 기준으로 칠한다 */
      ctx.fillRect(bx0, by - 26, wfill, 18);
      var tp = bx0 + (bx1 - bx0) * Math.min(1, thresh() / tmax);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(tp, by - 32); ctx.lineTo(tp, by - 2); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      var tlab = (st.c > 0 ? '비용 0 일 때 문턱 ' : '문턱 ') + thresh().toFixed(2);
      var thw = ctx.measureText(tlab).width / 2 + 2;
      ctx.fillText(tlab, Math.min(bx1 - thw, Math.max(bx0 + thw, tp)), by + 12);
      ctx.textAlign = 'left';
      ctx.fillText('Gzp = ' + st.Gzp.toFixed(2), bx0, by + 28);

      rTh.set(thresh().toFixed(3) + '  (= Gzz / (a ω²))');
      rMu.set(mult().toFixed(3) + (st.c > 0 ? '  (비용이 없을 때의 값)' : ''));
      rJu.set(st.c > 0
        ? (away() ? '폭주 — 비용을 이기고 달아난다' : '수렴 — 비용이 이겨 원점 한 점으로 간다')
        : (mult() > 1 ? '폭주 — 궤적이 평형선보다 완만하다' : (mult() < 1 ? '수렴 — 궤적이 평형선보다 가파르다' : '문턱 위 — 멈춘다')));
      rNow.set('(' + st.p.toFixed(2) + ', ' + st.z.toFixed(2) + ')  ' + st.t + '세대'
               + (st.off ? ' — 틀 밖으로 나감' : ''));
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
