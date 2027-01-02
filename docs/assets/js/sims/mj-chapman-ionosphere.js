/* 대기과학 1 ⑫ 전리층 만들기. τ = σ n H / cosθz, 생성률 ∝ n e^{−τ}. q/q0 = exp(1 − y − e^{−y}/cosθz), y = (z − z0)/H, z0 는 θz = 0 에서 τ = 1 인 높이.
   분자 수는 150 km 에서 5.2e16 m⁻³(본문 ⑪의 표)로 묶는다. 전파: fp = 8.98 √ne, 굴절률² = 1 − (fp/f)², 층은 200~400 km 의 포물선 꼴(봉우리 300 km) */
Sims.register('mj-chapman-ionosphere', {
  title: '전리층 만들기 — 빛과 분자의 겨룸, 그리고 전파',
  caption: '앞의 조절 셋은 왼쪽 그림을 바꾼다. 해를 기울이면 생성률의 봉우리가 어디로 가고 얼마나 작아지는지, 흡수 단면적을 키우면 어디로 가는지 보자. 어떻게 바꾸어도 봉우리는 광학 두께가 1 인 높이에 있다. 뒤의 조절 셋은 오른쪽 그림을 바꾼다. 주파수와 쏘는 각을 바꾸어 전파가 되돌아오는 경계를 찾아보자. ' +
    '가정: 왼쪽은 한 파장의 빛, 높이마다 같은 규모 높이, 150 km 에서 분자 5.2×10¹⁶ m⁻³ 로 묶은 공기이다(실제 전리층은 여러 파장의 층이 겹치고, 전자의 소멸과 확산까지 넣어야 봉우리의 높이가 정해진다). 오른쪽은 200~400 km 에 놓인 대칭인 층이고, D 층의 흡수를 넣지 않았다. 지구의 굽음은 양쪽 모두 넣지 않았다. 전자 밀도 10¹² m⁻³ 에서 본문의 9.0 과 (60° 로 쏠 때) 18 MHz 는 반올림한 값이며, 여기서는 8.98 과 17.96 MHz 가 경계이다. 왼쪽의 층과 오른쪽의 전자 밀도는 따로 고른다.',
  init: function (api) {
    var ID = 'mj-chapman-ionosphere', N150 = 5.2e16, D2R = Math.PI / 180;
    var st = { th: 0, ls: -21.3, H: 20, ln: 12, f: 15, i: 60 };
    function sig() { return Math.pow(10, st.ls); }
    function nAt(z) { return N150 * Math.exp(-(z - 150) / st.H); }
    function tau(z, c) { return sig() * nAt(z) * st.H * 1000 / c; }
    function z0() { return 150 + st.H * Math.log(sig() * N150 * st.H * 1000); }
    /* n e^{−τ} 를 θz = 0 의 가장 큰 값(1/(σH) · e^{−1})으로 나눈 것 — 채프먼 함수와 같다 */
    function q(z, c) { return Math.E * sig() * st.H * 1000 * nAt(z) * Math.exp(-tau(z, c)); }
    function peak(c) { var b = 0, m = -1, z; for (z = 40; z <= 400; z += 0.02) { var v = q(z, c); if (v > m) { m = v; b = z; } } return { z: b, q: m, tau: tau(b, c) }; }
    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sci(v, d) { var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(d) >= 10) { m /= 10; e++; } return m.toFixed(d) + '×10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(function (k) { return SUP[+k]; }).join(''); }
    function MHz(v) { return v.toFixed(2) + ' MHz'; }
    function fp() { return 8.98 * Math.sqrt(Math.pow(10, st.ln)) / 1e6; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.62; }, label: '왼쪽은 높이에 따른 남은 빛, 분자 수, 생성률의 세 곡선. 오른쪽은 지표에서 쏜 전파가 전리층에서 되돌아오거나 뚫고 나가는 길과 주파수 눈금.' });
    var ctx = cv.ctx;
    var rZ = api.readout('봉우리의 높이 '), rU = api.readout('해가 머리 위일 때보다 '), rQ = api.readout('봉우리의 크기 '), rT = api.readout('봉우리에서의 광학 두께 '), rF = api.readout('층의 최대 플라스마 진동수 '), rM = api.readout('이 각에서 되돌아오는 최대 주파수 '), rR = api.readout('쏜 전파 ');
    function sl(id, label, min, max, step, key, fmt) { return api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: st[key], format: fmt, onInput: function (v) { st[key] = v; draw(); } }); }
    sl('th', '태양 천정각', 0, 85, 1, 'th', function (v) { return v + '°'; });
    sl('s', '흡수 단면적', -22, -21, 0.05, 'ls', function (v) { return sci(Math.pow(10, v), 1) + ' m²'; });
    sl('h', '규모 높이 H', 6, 40, 1, 'H', function (v) { return v + ' km'; });
    sl('n', '최대 전자 밀도', 10, 12.5, 0.05, 'ln', function (v) { return sci(Math.pow(10, v), 1) + ' m⁻³'; });
    sl('f', '전파의 주파수', 1, 30, 0.1, 'f', function (v) { return v.toFixed(1) + ' MHz'; });
    sl('i', '쏘는 각 (연직에서)', 0, 75, 1, 'i', function (v) { return v + '°'; });

    /* 층 속의 길: dx/dz = sin i / √(n² − sin² i). 되돌아오는 높이 가까이는 포물선 층의 정확한 식으로 적분한다 */
    function ray() {
      var s = Math.sin(st.i * D2R), c = Math.cos(st.i * D2R), a = fp() / (st.f * c), P = [[0, 0], [200 * s / c, 200]], refl = a >= 1, k, N = 60;
      /* u = (z − 300)/100, a²(1 − u²) < 1. x = (s/c)·100 ∫ du/√(1 − a² + a²u²) */
      var x0 = 200 * s / c, r, top = refl ? Math.sqrt(1 - 1 / (a * a)) : null;
      function F(u) { /* ∫ du / √(1 − a² + a² u²) */
        if (refl) return -Math.log((-a * u + Math.sqrt(Math.max(0, a * a * u * u - (a * a - 1)))) / Math.sqrt(Math.max(a * a - 1, 1e-12))) / a;
        return a < 1e-9 ? u : Math.log(a * u + Math.sqrt(a * a * u * u + 1 - a * a)) / a;
      }
      var F0 = F(-1), e = refl ? -top : 1;
      for (k = 1; k <= N; k++) { r = k / N; var u = refl ? e - (1 + e) * (1 - r) * (1 - r) : -1 + 2 * r; P.push([x0 + 100 * s / c * (F(u) - F0), 300 + 100 * u]); }
      if (refl) { var xm = P[P.length - 1][0]; for (k = P.length - 2; k >= 0; k--) P.push([2 * xm - P[k][0], P[k][1]]); }
      else { var l = P[P.length - 1]; P.push([l[0] + 2000 * s / c, 2400]); }
      return { P: P, refl: refl, top: refl ? 300 - 100 * top : null };
    }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, c = Math.cos(st.th * D2R), k, z;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, col, al, bd, sz) { ctx.font = (bd ? '600 ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 3; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, col, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, col) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.stroke(); }
      function head(a, b, col) { var g = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - 11 * Math.cos(g - 0.4), b[1] - 11 * Math.sin(g - 0.4)); ctx.lineTo(b[0] - 11 * Math.cos(g + 0.4), b[1] - 11 * Math.sin(g + 0.4)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      /* ── 왼쪽: 세 곡선 ── */
      var L = 40, T = 62, W = sm ? w - 54 : w * 0.44 - 40, HH = sm ? h * 0.42 : h - T - 42, Z0 = 60, Z1 = 300;
      var X = function (v) { return L + W * v / 1.05; }, Y = function (v) { return T + HH * (Z1 - v) / (Z1 - Z0); };
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, W, HH);
      for (z = Z0; z <= Z1; z += 40) { ln([[L, Y(z)], [L + W, Y(z)]], t.figLine, 0.5); tx(String(z), L - 5, Y(z), t.figInk, 'right', false, 11); }
      [0, 0.5, 1].forEach(function (v) { ln([[X(v), T], [X(v), T + HH]], t.figLine, 0.5); tx(String(v), X(v), T + HH + 12, t.figInk, 'center', false, 11); });
      tx('가장 큰 값을 1 로 본 크기', L + W / 2, T + HH + 29, t.figInk, 'center', false, 12); tx('높이 (km)', 2, 10, t.figInk, 'left', true, 12);
      /* 범례 */
      var lg = [['생성률', t.figRed, null, 3], ['남은 빛', t.figAmber, [7, 4], 2.2], ['분자 수', t.figBlue, [2, 4], 2.2], ['해가 머리 위일 때의 생성률', t.figMuted, [9, 3, 2, 3], 1.6]], gx = [L, L + W * 0.35, L + W * 0.69, L];
      lg.forEach(function (g, j) { var y = j < 3 ? 28 : 46; ln([[gx[j], y], [gx[j] + 20, y]], g[1], g[3], g[2]); tx(g[0], gx[j] + 24, y, t.figInk, 'left', false, 11); });
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, W, HH); ctx.clip();
      var a = [], b = [], d = [], r = []; for (z = Z0; z <= Z1; z += 1) { a.push([X(Math.exp(-tau(z, c))), Y(z)]); b.push([X(nAt(z) / nAt(Z0)), Y(z)]); d.push([X(q(z, c)), Y(z)]); r.push([X(q(z, 1)), Y(z)]); }
      ln(b, t.figBlue, 2.2, [2, 4]); ln(a, t.figAmber, 2.2, [7, 4]); ln(r, t.figMuted, 1.6, [9, 3, 2, 3]); ln(d, t.figRed, 3);
      ctx.restore();
      var pk = peak(c), p0 = peak(1); ln([[L, Y(pk.z)], [L + W, Y(pk.z)]], t.figViolet, 1.3, [3, 3]); dot(X(pk.q), Y(pk.z), t.figRed);
      tx('광학 두께 1', pk.q > 0.35 ? L + 6 : L + W - 4, Y(pk.z) - 9, t.figViolet, pk.q > 0.35 ? 'left' : 'right', true, 12);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T, W, HH);
      /* ── 오른쪽: 전파의 길(가로세로 같은 배율) ── */
      var x0 = sm ? 14 : w * 0.49, wr = w - x0 - 6, top = sm ? T + HH + 62 : 28, sc = wr / 1250, gy = top + 470 * sc, RY = ray(), f0 = fp(), fm = f0 / Math.cos(st.i * D2R), near = !RY.refl && st.f < fm * 1.01;
      var PX = function (x) { return x0 + 8 + x * sc; }, PY = function (v) { return gy - v * sc; };
      tx('쏘아 올린 전파의 길', x0, top - 16, t.figInk, 'left', true, 12);
      ctx.fillStyle = t.figPanel; ctx.fillRect(x0, top, wr, gy - top); ctx.fillStyle = t.figSoftViolet; ctx.fillRect(x0, PY(400), wr, 200 * sc);
      ln([[x0, PY(300)], [x0 + wr, PY(300)]], t.figViolet, 1, [4, 4]);
      ln([[x0, gy], [x0 + wr, gy]], t.figInk, 2.5);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, top, wr, gy - top + 2); ctx.clip();
      var S = RY.P.map(function (p) { return [PX(p[0]), PY(p[1])]; }); if (st.i === 0 && RY.refl) S = S.map(function (p, j) { return [p[0] + (j > S.length / 2 ? 5 : 0), p[1]]; });
      ln(S, t.figRed, 2.6); ctx.restore();
      /* 화살촉: 오르는 길 가운데, 그리고 그림 안의 끝 */
      head(S[0], [(S[0][0] * 0.35 + S[1][0] * 0.65), (S[0][1] * 0.35 + S[1][1] * 0.65)], t.figRed);
      var e = S[S.length - 1], e1 = S[S.length - 2];
      if (RY.refl) { if (e[0] < x0 + wr) head(e1, e, t.figRed); }
      else { var q1 = (e1[1] - top) / (e1[1] - e[1]), q2 = e[0] > e1[0] ? (x0 + wr - e1[0]) / (e[0] - e1[0]) : 9, qq = Math.min(q1, q2); if (qq > 0) head(e1, [e1[0] + (e[0] - e1[0]) * qq, e1[1] + (e[1] - e1[1]) * qq], t.figRed); }
      dot(PX(0), gy, t.figPanel);
      tx('층 200~400 km', x0 + wr - 4, PY(400) + 9, t.figInk, 'right', false, 11);
      tx('지표', x0 + wr - 4, gy + 12, t.figInk, 'right', false, 11); tx('송신점', x0, gy + 15, t.figInk, 'left', false, 11);
      var out = RY.refl && e[0] >= x0 + wr;
      tx(RY.refl ? '되돌아온다' + (out ? ' (닿는 곳은 그림 밖)' : '') : '뚫고 나간다' + (near ? ' (경계를 아주 조금 넘었다)' : ''), x0 + wr / 2, gy + 34, RY.refl ? t.figGreen : t.figRed, 'center', true, 14);
      /* 주파수 눈금 1~100 MHz */
      var ay = sm ? gy + 100 : Math.min(h - 62, gy + 140), FX = function (v) { return x0 + 10 + (wr - 20) * Math.log10(Math.max(v, 0.8)) / 2; };
      tx('주파수 (MHz, 로그 눈금)', x0, ay - 44, t.figInk, 'left', true, 12);
      ctx.fillStyle = t.figSoftGreen; ctx.fillRect(FX(0.9), ay - 9, FX(fm) - FX(0.9), 18); ctx.strokeStyle = t.figGreen; ctx.lineWidth = 1.2; ctx.strokeRect(FX(0.9), ay - 9, FX(fm) - FX(0.9), 18);
      ln([[FX(0.9), ay + 9], [FX(100), ay + 9]], t.figInk, 1.2);
      [1, 2, 5, 10, 20, 50, 100].forEach(function (v) { ln([[FX(v), ay + 9], [FX(v), ay + 14]], t.figInk, 1); tx(String(v), FX(v), ay + 23, t.figInk, 'center', false, 11); });
      if (FX(fm) - FX(0.9) > 92) tx('되돌아오는 범위', FX(0.9) + 5, ay, t.figInk, 'left', false, 11);
      ln([[FX(st.f), ay - 20], [FX(st.f), ay + 9]], t.figRed, 3); tx('쏜 전파', FX(st.f), ay - 27, t.figRed, 'center', true, 11);
      ln([[FX(f0), ay - 9], [FX(f0), ay + 9]], t.figViolet, 2.2, [3, 2]);
      tx('점선: 플라스마 진동수, 테두리의 오른쪽 끝: 되돌아오는 최대', x0, ay + 42, t.figInk, 'left', false, 11);
      /* 읽을 거리 */
      var up = pk.z - p0.z;
      rZ.set(pk.z.toFixed(0) + ' km'); rU.set(st.th === 0 ? '기준' : up.toFixed(1) + ' km 높다 (' + (up / st.H).toFixed(2) + ' H)'); rQ.set((pk.q / p0.q).toFixed(2) + '배'); rT.set(pk.tau.toFixed(2));
      rF.set(MHz(f0)); rM.set(MHz(fm)); rR.set(RY.refl ? '되돌아온다 (' + RY.top.toFixed(0) + ' km 에서)' : near ? '경계 ' + MHz(fm) + ' 를 아주 조금 넘어 뚫고 나간다' : '뚫고 나간다');
    }
    api.onResize(draw); draw();
  }
});
