/* tstat-4 사하 식: 온도–밀도 평면에 순수 수소의 이온화도 x 를 색으로 칠한 지도와, 고른 점의 x(T) 단면.
   '자유 전자를 다른 원소가 대 줌(n_e 고정)'을 켜면 x = r′/(1 + r′), r′ = n_Q(m_e)e^(−I/k_BT)/n_e 로 바뀌는 것을 순수 수소와 비교한다. */
Sims.register('mj-saha-ionization-map', {
  title: '사하 식의 이온화도 지도 — 온도와 밀도',
  caption: '지도의 색은 순수 수소의 이온화도 x(x²/(1 − x) = n_Q(m_e)e^(−I/k_BT)/n, I = 13.61 eV)이고, 선은 x = 0.01, 0.5, 0.99 등고선이다. 지도 위의 점을 끌거나 눌러 옮기면 그 점의 값과, 옆(좁은 화면에서는 아래)에 그 밀도에서의 x(T) 단면이 나온다. '
    + '"n_e 고정"을 켜면 자유 전자를 다른 원소(금속 원소 등)가 대 준다고 보고 x = r′/(1 + r′), r′ = n_Q(m_e)e^(−I/k_BT)/n_e로 칠한다. 이때 x는 수소 밀도와 무관하고 n_e에만 달린다(점선: 순수 수소의 x = 0.5). '
    + '수소의 들뜬 상태와 압력 이온화는 무시했고, 회색 영역(n > n_Q(m_e))에서는 전자가 축퇴해 고전 근사인 사하 식이 맞지 않는다. 우주 재결합 무렵의 점을 넣으려고 밀도 축을 10⁸ m⁻³까지 넓혔다.',
  init: function (api) {
    var KB = 1.380649e-23, EV = 1.602176634e-19, HBAR = 1.054571817e-34, ME = 9.1093837e-31, I = 13.61;
    var LT0 = Math.log10(3000), LT1 = Math.log10(50000), LN0 = 8, LN1 = 30;
    var st = { lT: Math.log10(5800), lN: 23, fixed: false, lNe: 21 };
    function nQe(T) { return Math.pow(ME * KB * T / (2 * Math.PI * HBAR * HBAR), 1.5); }
    function R(T) { return nQe(T) * Math.exp(-I * EV / (KB * T)); }            // m⁻³
    function xPure(T, n) { var r = R(T) / n; return 2 * r / (r + Math.sqrt(r * r + 4 * r)); }
    function xFix(T) { var r = R(T) / Math.pow(10, st.lNe); return r / (1 + r); }
    function xAt(T, n) { return st.fixed ? xFix(T) : xPure(T, n); }

    var rT = api.readout('T = '), rN = api.readout('n = '), rX = api.readout('x = '), rNe = api.readout('n_e = '),
      rIk = api.readout('I/k_BT = '), rQ = api.readout('n_Q(m_e) = ');
    var grp = api.group();
    [['태양 광구', 5800, 1e23], ['A형 별 대기', 10000, 1e20], ['우주 재결합 무렵', 3000, 3e8]].forEach(function (q) {
      api.button(q[0], function () { st.lT = Math.log10(q[1]); st.lN = Math.log10(q[2]); draw(); }, { parent: grp });
    });
    var bF = api.button('n_e 고정(다른 원소가 전자를 대 줌)', function (b) { st.fixed = !st.fixed; b.setAttribute('aria-pressed', st.fixed); draw(); }, { toggle: true });
    api.slider({ id: 'mj-saha-ionization-map-ne', label: '고정한 전자 밀도 n_e (켰을 때)', min: 16, max: 24, step: 0.1, value: st.lNe,
      format: function (v) { return sci(Math.pow(10, v)) + ' m⁻³'; }, onInput: function (v) { st.lNe = v; draw(); } });

    function sup(n) { var d = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = n < 0 ? '⁻' : ''; String(Math.abs(n)).split('').forEach(function (ch) { o += d[+ch]; }); return o; }
    function sci(v) { if (v === 0) return '0'; var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); return m.toFixed(1) + '×10' + sup(e); }
    function fx(x) { return x >= 0.995 ? (1 - x < 1e-3 ? '1 − ' + sci(1 - x) : x.toFixed(3)) : x >= 0.01 ? x.toFixed(3) : sci(x); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: '온도–밀도 평면의 수소 이온화도 지도와 단면 곡선' });
    var ctx = cv.ctx, off = document.createElement('canvas'), offKey = '';
    var lay;
    function layout() {
      var w = cv.w, h = cv.h;
      if (w >= 560) lay = { m: { x: 64, y: 14, w: w * 0.6 - 74, h: h - 58 }, c: { x: w * 0.6 + 46, y: 30, w: w * 0.4 - 60, h: h - 74 } };
      else lay = { m: { x: 58, y: 10, w: w - 70, h: h * 0.6 - 52 }, c: { x: 58, y: h * 0.6 + 26, w: w - 70, h: h * 0.4 - 70 } };
    }
    function MX(lT) { return lay.m.x + (lT - LT0) / (LT1 - LT0) * lay.m.w; }
    function MY(lN) { return lay.m.y + lay.m.h - (lN - LN0) / (LN1 - LN0) * lay.m.h; }
    function color(x, T) {   // 낮은 x: 짙은 남색 → 높은 x: 주황
      var a = [40, 70, 150], b = [245, 170, 60], t = Math.pow(x, 0.5);
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }
    function paintMap() {
      var key = lay.m.w + '|' + lay.m.h + '|' + st.fixed + '|' + st.lNe;
      if (key === offKey) return; offKey = key;
      var W = Math.max(1, Math.round(lay.m.w)), H = Math.max(1, Math.round(lay.m.h));
      off.width = W; off.height = H;
      var oc = off.getContext('2d'), img = oc.createImageData(W, H);
      for (var j = 0; j < H; j++) {
        var lN = LN1 - (j + 0.5) / H * (LN1 - LN0), n = Math.pow(10, lN);
        for (var i = 0; i < W; i++) {
          var T = Math.pow(10, LT0 + (i + 0.5) / W * (LT1 - LT0)), x = xAt(T, n), c = color(x), k = (j * W + i) * 4;
          img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = 255;
        }
      }
      oc.putImageData(img, 0, 0);
    }
    function contour(T0, xv, pure, col, dash) {   // x(T, n) = xv 를 만족하는 n(T): 순수 수소이면 n = R(T)(1 − x)/x²
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.setLineDash(dash || []); ctx.beginPath(); var on = false;
      for (var k = 0; k <= 200; k++) {
        var lT = LT0 + k / 200 * (LT1 - LT0), T = Math.pow(10, lT), yy;
        if (pure) { var lN = Math.log10(R(T) * (1 - xv) / (xv * xv)); if (lN < LN0 || lN > LN1) { on = false; continue; } yy = MY(lN); }
        if (!on) { ctx.moveTo(MX(lT), yy); on = true; } else ctx.lineTo(MX(lT), yy);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function vline(xv, col) {   // n_e 고정: x = xv 인 온도는 밀도와 무관(세로선)
      var lo = 3000, hi = 50000, r = xv / (1 - xv) * Math.pow(10, st.lNe);
      if (R(lo) > r || R(hi) < r) return;
      for (var k = 0; k < 60; k++) { var m = Math.sqrt(lo * hi); if (R(m) < r) lo = m; else hi = m; }
      var X = MX(Math.log10(lo)); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(X, lay.m.y); ctx.lineTo(X, lay.m.y + lay.m.h); ctx.stroke();
    }
    function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
    function halo(T, s, x, y, col, al) { ctx.font = '12px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      var T = api.tokens(); layout(); paintMap();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var m = lay.m, c = lay.c;
      ctx.drawImage(off, m.x, m.y, m.w, m.h);
      // 축퇴 영역(n > n_Q(m_e)) 빗금
      ctx.save(); ctx.beginPath(); ctx.moveTo(m.x, m.y);
      for (var k = 0; k <= 60; k++) { var lT = LT0 + k / 60 * (LT1 - LT0); ctx.lineTo(MX(lT), Math.max(m.y, MY(Math.log10(nQe(Math.pow(10, lT)))))); }
      ctx.lineTo(m.x + m.w, m.y); ctx.closePath(); ctx.fillStyle = 'rgba(128,128,128,0.55)'; ctx.fill(); ctx.restore();
      halo(T, 'n > n_Q(m_e): 사하 식 성립 안 함', m.x + 6, m.y + 16, '#fff');
      var white = '#ffffff';
      if (!st.fixed) { [[0.01, '0.01'], [0.5, '0.5'], [0.99, '0.99']].forEach(function (q) { contour(0, q[0], true, white); }); }
      else { [0.01, 0.5, 0.99].forEach(function (xv) { vline(xv, white); }); contour(0, 0.5, true, white, [5, 4]); }
      // 등고선 이름표(n = 10¹² 줄 근처)
      [[0.01, 'x = 0.01', 26], [0.5, 'x = 0.5', 19], [0.99, 'x = 0.99', 12]].forEach(function (q) {
        var lT = st.fixed ? null : solveT(q[0], Math.pow(10, q[2])); if (st.fixed) { var r = q[0] / (1 - q[0]) * Math.pow(10, st.lNe); lT = solveR(r); }
        if (lT != null) halo(T, q[1], Math.min(MX(lT) + 4, lay.m.x + lay.m.w - 60), MY(q[2]), white);
      });
      // 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(m.x, m.y, m.w, m.h);
      [3000, 5000, 10000, 20000, 50000].forEach(function (t) { var X = MX(Math.log10(t)); ctx.beginPath(); ctx.moveTo(X, m.y + m.h); ctx.lineTo(X, m.y + m.h + 4); ctx.stroke(); txt(T, String(t), t === 50000 ? X + 4 : X, m.y + m.h + 16, T.figMuted, t === 50000 ? 'right' : 'center', 11); });
      for (var e = 8; e <= 30; e += 4) { var Y = MY(e); ctx.beginPath(); ctx.moveTo(m.x - 4, Y); ctx.lineTo(m.x, Y); ctx.stroke(); txt(T, '10' + sup(e), m.x - 6, Y + 4, T.figMuted, 'right', 11); }
      txt(T, '온도 T (K, 로그)', m.x + m.w / 2, m.y + m.h + 32, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(m.x - 44, m.y + m.h / 2); ctx.rotate(-Math.PI / 2); txt(T, '수소 원자핵 밀도 n (m⁻³)', 0, 0, T.figInk, 'center', 12); ctx.restore();
      // 표시점
      [['광구', 5800, 23], ['A형', 10000, 20], ['재결합', 3000, Math.log10(3e8)]].forEach(function (q) {
        var X = MX(Math.log10(q[1])), Y = MY(q[2]); ctx.strokeStyle = white; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X, Y, 4, 0, 7); ctx.stroke();
        halo(T, q[0], X + 6, Math.max(lay.m.y + 30, Math.min(Y - 5, lay.m.y + lay.m.h - 8)), white);
      });
      // 고른 점
      var Tn = Math.pow(10, st.lT), n = Math.pow(10, st.lN), x = xAt(Tn, n);
      var PX = MX(st.lT), PY = MY(st.lN);
      ctx.fillStyle = T.figRed; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(PX, PY, 6, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m.x, PY); ctx.lineTo(m.x + m.w, PY); ctx.stroke(); ctx.setLineDash([]);
      // 단면 x(T)
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x, c.y + c.h); ctx.lineTo(c.x + c.w, c.y + c.h); ctx.stroke();
      var CX = function (lT) { return c.x + (lT - LT0) / (LT1 - LT0) * c.w; }, CY = function (v) { return c.y + c.h - v * c.h; };
      [0, 0.5, 1].forEach(function (v) { txt(T, String(v), c.x - 5, CY(v) + 4, T.figMuted, 'right', 11); });
      [3000, 10000, 50000].forEach(function (t) { txt(T, String(t), t === 50000 ? CX(Math.log10(t)) + 4 : CX(Math.log10(t)), c.y + c.h + 14, T.figMuted, t === 50000 ? 'right' : 'center', 11); });
      txt(T, '온도 T (K, 로그)', c.x + c.w / 2, c.y + c.h + 30, T.figInk, 'center', 12);
      txt(T, '이 밀도에서의 x(T)', c.x, c.y - 10, T.figInk, 'left', 12);
      function curve(fn, col, dash) { ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.setLineDash(dash || []); ctx.beginPath(); for (var k = 0; k <= 160; k++) { var lT = LT0 + k / 160 * (LT1 - LT0), v = fn(Math.pow(10, lT)); if (k) ctx.lineTo(CX(lT), CY(v)); else ctx.moveTo(CX(lT), CY(v)); } ctx.stroke(); ctx.setLineDash([]); }
      curve(function (t) { return xPure(t, n); }, T.figBlue);
      if (st.fixed) { curve(xFix, T.figAmber, [6, 4]); txt(T, '순수 수소', c.x + 4, c.y + 14, T.figBlue, 'left', 12); txt(T, 'n_e 고정', c.x + 4, c.y + 30, T.figAmber, 'left', 12); }
      ctx.beginPath(); ctx.arc(CX(st.lT), CY(x), 5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
      // 읽기 값
      var ne = st.fixed ? Math.pow(10, st.lNe) : x * n;
      rT.set(Math.round(Tn) + ' K'); rN.set(sci(n) + ' m⁻³'); rX.set(fx(x)); rNe.set(sci(ne) + ' m⁻³');
      rIk.set((I * EV / (KB * Tn)).toFixed(1)); rQ.set(sci(nQe(Tn)) + ' m⁻³');
    }
    function solveR(r) { var lo = 3000, hi = 50000; if (R(lo) > r || R(hi) < r) return null; for (var k = 0; k < 60; k++) { var mm = Math.sqrt(lo * hi); if (R(mm) < r) lo = mm; else hi = mm; } return Math.log10(lo); }
    function solveT(xv, n) { return solveR(n * xv * xv / (1 - xv)); }
    function pick(e) {
      var b = cv.canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, m = lay.m;
      if (x < m.x - 6 || x > m.x + m.w + 6 || y < m.y - 6 || y > m.y + m.h + 6) return false;
      st.lT = Math.min(LT1, Math.max(LT0, LT0 + (x - m.x) / m.w * (LT1 - LT0)));
      st.lN = Math.min(LN1, Math.max(LN0, LN0 + (m.y + m.h - y) / m.h * (LN1 - LN0)));
      draw(); return true;
    }
    var drag = false;
    cv.canvas.style.touchAction = 'none';
    cv.canvas.addEventListener('pointerdown', function (e) { if (pick(e)) { drag = true; try { cv.canvas.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } } });
    cv.canvas.addEventListener('pointermove', function (e) { if (drag) pick(e); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { cv.canvas.addEventListener(ev, function () { drag = false; }); });
    api.onResize(function () { offKey = ''; draw(); });
    draw();
  },
});
