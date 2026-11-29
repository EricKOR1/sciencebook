/* 무기화학 9 배위 화합물의 반응과 메커니즘: 마커스의 두 포물선 — 재배치 에너지와 구동력이 정하는 장벽과 속도 */
Sims.register('mj-marcus-parabolas', {
  title: '마커스의 두 포물선 — 정상 영역, 활성화 없음, 역전 영역',
  caption: '재배치 에너지 λ와 반응 깁스 에너지 ΔG°를 바꾸어 보자. 왼쪽은 반응물 G_R = λq²(파랑)과 생성물 G_P = λ(q − 1)² + ΔG°(주황)이고, 빨간 점이 교점(전이 상태) q‡ = (1 + ΔG°/λ)/2, 높이가 ΔG‡ = (λ + ΔG°)²/4λ이다. ' +
    '오른쪽은 같은 λ에서 log k = log Z − ΔG‡/(k_BT ln 10)을 −ΔG°에 대해 그린 종 모양 곡선과 현재 점이다(Z = 10¹¹ M⁻¹s⁻¹, k_BT = 0.0257 eV, 25 ℃). −ΔG° = λ에서 장벽이 0이 되고, 그보다 발열이면(역전 영역) 교점이 반응물 포물선의 왼쪽 가지로 옮겨 다시 느려진다. ' +
    '‘확산 한계’를 켜면 1/k_관측 = 1/k + 1/k_d(k_d = 10¹⁰ M⁻¹s⁻¹)로 계산한 관측 속도 상수를 함께 그려, 이분자 용액 반응에서는 곡선의 꼭대기(−ΔG° ≈ λ 근처)가 확산 한계에 눌려 평평해져 역전 영역이 잘 드러나지 않는 모습을 보여 준다. 두 포물선의 곡률이 같고(조화 근사) 단열 반응이며 일의 항은 무시했다.',
  init: function (api) {
    var KT = 0.0257, LOGZ = 11, LOGKD = 10;
    var st = { lam: 1.0, dg: -0.3, diff: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.52; }, label: '반응물·생성물 포물선과 교점, log k 대 −ΔG° 곡선' });
    var ctx = cv.ctx;
    var rB = api.readout('ΔG‡ = '), rQ = api.readout('q‡ = '), rK = api.readout('log(k / M⁻¹s⁻¹) = '), rR = api.readout('영역: ');
    api.slider({ id: 'mj-marcus-parabolas-lam', label: '재배치 에너지 λ', min: 0.2, max: 2.5, step: 0.05, value: st.lam,
      format: function (v) { return v.toFixed(2) + ' eV'; }, onInput: function (v) { st.lam = v; draw(); } });
    api.slider({ id: 'mj-marcus-parabolas-dg', label: '반응 깁스 에너지 ΔG°', min: -3.0, max: 0.5, step: 0.05, value: st.dg,
      format: function (v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + ' eV'; }, onInput: function (v) { st.dg = v; draw(); } });
    var bd = api.button('확산 한계 켜기', function (b) {
      st.diff = !st.diff; b.setAttribute('aria-pressed', st.diff ? 'true' : 'false');
      b.textContent = st.diff ? '확산 한계 끄기' : '확산 한계 켜기'; draw();
    }, { toggle: true });

    function barrier(lam, dg) { return (lam + dg) * (lam + dg) / (4 * lam); }
    function logk(lam, dg) { return LOGZ - barrier(lam, dg) / (KT * Math.LN10); }
    function logkObs(lk) { return -Math.log10(Math.pow(10, -lk) + Math.pow(10, -LOGKD)); }
    function minus(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    function axes(T, P, xr, yr, xt, yt, xl, yl, fmtx, fmty) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0);
      var sx = function (x) { return P.x0 + (x - xr[0]) / (xr[1] - xr[0]) * (P.x1 - P.x0); };
      var sy = function (y) { return P.y1 - (y - yr[0]) / (yr[1] - yr[0]) * (P.y1 - P.y0); };
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      xt.forEach(function (t) { ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(sx(t), P.y0); ctx.lineTo(sx(t), P.y1); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(fmtx(t), sx(t), P.y1 + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (t) { ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(P.x0, sy(t)); ctx.lineTo(P.x1, sy(t)); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(fmty(t), P.x0 - 4, sy(t) + 4); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xl, (P.x0 + P.x1) / 2, P.y1 + 30);
      ctx.save(); ctx.translate(P.x0 - 34, (P.y0 + P.y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
      return { sx: sx, sy: sy };
    }
    function ticks(a, b, n) {
      var raw = (b - a) / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), st0 = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).filter(function (s) { return s >= raw; })[0];
      var out = []; for (var t = Math.ceil(a / st0) * st0; t <= b + 1e-9; t += st0) out.push(Math.round(t * 1e6) / 1e6); return out;
    }
    function curve(f, x0, x1, sx, sy, P, col, lw, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath();
      for (var i = 0; i <= 240; i++) { var x = x0 + (x1 - x0) * i / 240, y = f(x); if (i) ctx.lineTo(sx(x), sy(y)); else ctx.moveTo(sx(x), sy(y)); }
      ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var lam = st.lam, dg = st.dg, b = barrier(lam, dg), qs = 0.5 * (1 + dg / lam), lk = logk(lam, dg);
      var A = narrow ? { x0: 48, x1: w - 12, y0: 12, y1: h * 0.46 } : { x0: 52, x1: w * 0.5 - 14, y0: 14, y1: h - 40 };
      var B = narrow ? { x0: 48, x1: w - 12, y0: h * 0.46 + 46, y1: h - 40 } : { x0: w * 0.5 + 46, x1: w - 12, y0: 14, y1: h - 40 };
      // 왼쪽: 포물선
      var qr = [-1.5, 2.5];
      var gmin = Math.min(0, dg) - 0.25, gmax = Math.max(lam * 1.15, b + 0.3, dg + 0.6, 0.8);
      var a = axes(T, A, qr, [gmin, gmax], ticks(qr[0], qr[1], 4), ticks(gmin, gmax, 5), '핵 배치 좌표 q', 'G / eV',
        function (t) { return minus(t, 1).replace('.0', ''); }, function (t) { return minus(t, 1); });
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(A.x0, a.sy(0)); ctx.lineTo(A.x1, a.sy(0)); ctx.stroke(); ctx.setLineDash([]);
      curve(function (q) { return lam * q * q; }, qr[0], qr[1], a.sx, a.sy, A, T.figBlue, 2.4);
      curve(function (q) { return lam * (q - 1) * (q - 1) + dg; }, qr[0], qr[1], a.sx, a.sy, A, T.figAmber, 2.4);
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('반응물', a.sx(-1.4), A.y0 + 16);
      ctx.fillStyle = T.figAmber; ctx.textAlign = 'right'; ctx.fillText('생성물', A.x1 - 6, A.y0 + 16);
      // λ 표시
      var yl = a.sy(Math.min(lam, gmax));
      ctx.strokeStyle = T.figViolet; ctx.fillStyle = T.figViolet; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a.sx(1) + 6, a.sy(0)); ctx.lineTo(a.sx(1) + 6, yl); ctx.stroke();
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('λ', a.sx(1) + 10, (a.sy(0) + yl) / 2 + 4);
      if (qs >= qr[0] && qs <= qr[1] && b <= gmax) {
        var X = a.sx(qs), Y = a.sy(b);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(X, a.sy(0)); ctx.lineTo(X, Y); ctx.stroke();
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X, Y, 5, 0, 2 * Math.PI); ctx.fill();
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = qs < 0.5 ? 'right' : 'left';
        ctx.fillText('ΔG‡ = ' + b.toFixed(3) + ' eV', X + (qs < 0.5 ? -8 : 8), Y - 8);
      } else {
        ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('교점이 그림 밖 (q‡ = ' + minus(qs, 2) + ')', (A.x0 + A.x1) / 2, A.y1 - 10);
      }
      // 오른쪽: log k 대 −ΔG°
      var xr = [-0.5, 3.0], yr = [Math.max(-6, Math.min(4, LOGZ - (lam + 3) * (lam + 3) / (4 * lam) / (KT * Math.LN10))), 11.6];
      yr[0] = Math.floor(Math.max(yr[0], -6));
      var c = axes(T, B, xr, yr, [-0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3], ticks(yr[0], yr[1], 6), '−ΔG° / eV', 'log(k / M⁻¹s⁻¹)',
        function (t) { return minus(t, 1).replace('.0', ''); }, function (t) { return minus(t, 0); });
      curve(function (x) { return logk(lam, -x); }, xr[0], xr[1], c.sx, c.sy, B, T.figBlue, 2.4);
      if (st.diff) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(B.x0, c.sy(LOGKD)); ctx.lineTo(B.x1, c.sy(LOGKD)); ctx.stroke(); ctx.setLineDash([]);
        curve(function (x) { return logkObs(logk(lam, -x)); }, xr[0], xr[1], c.sx, c.sy, B, T.figViolet, 2.2, [3, 3]);
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('빨간 점선: 확산 한계 10¹⁰', (B.x0 + B.x1) / 2, B.y1 - 40);
        ctx.fillStyle = T.figViolet; ctx.fillText('보라 점선: 관측 속도 상수', (B.x0 + B.x1) / 2, B.y1 - 24);
      }
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(c.sx(lam), B.y0); ctx.lineTo(c.sx(lam), B.y1); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      if (lam <= 2.95) ctx.fillText('−ΔG° = λ', c.sx(lam), B.y1 - 6);
      var px = c.sx(-dg), lkShow = st.diff ? logkObs(lk) : lk;
      if (lkShow >= yr[0]) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(px, c.sy(lkShow), 6, 0, 2 * Math.PI); ctx.fill();
        ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('정상', B.x0 + 6, B.y0 + 16);
      ctx.fillStyle = T.figViolet; ctx.textAlign = 'right'; ctx.fillText('역전', B.x1 - 6, B.y0 + 16);
      var reg = Math.abs(-dg - lam) < 0.026 ? '활성화 없음 (−ΔG° = λ)' : (-dg < lam ? '정상 영역 (−ΔG° < λ)' : '역전 영역 (−ΔG° > λ)');
      rB.set(b.toFixed(3) + ' eV = ' + (b * 96.485).toFixed(1) + ' kJ/mol');
      rQ.set(minus(qs, 2));
      rK.set(lk.toFixed(2) + (st.diff ? ' (관측 ' + logkObs(lk).toFixed(2) + ')' : ''));
      rR.set(reg);
    }
    api.onResize(draw);
    draw();
  },
});
