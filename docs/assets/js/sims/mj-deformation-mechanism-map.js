/* 구조지질학 2 변형 기구 지도(⑪): 마른 감람석의 확산·전위 크리프 실험식으로 입자 크기–차등 응력 지도를 그리고, 온도와 점의 자리를 바꾸며 우세한 기구·변형 속도·유효 점도를 읽는다 */
Sims.register('mj-deformation-mechanism-map', {
  title: '변형 기구 지도 탐색기 — 마른 감람석',
  caption: '지도 위의 동그라미를 끌거나 누르고, 막대로 온도를 바꿔 보자. 굵은 선이 두 기구의 속도가 같은 경계이고, 가는 선은 전체 변형 속도가 같은 선이다. 온도를 내리면 경계가 위로 올라가 확산 크리프의 칸이 넓어진다. ' +
    '점을 왼쪽으로 옮기면(입자가 고와지면) 전위 크리프의 속도는 그대로인데 확산 크리프만 세제곱으로 빨라져 경계를 넘는다. ' +
    '단순화: 본문의 두 실험식만 더했고 압력 효과(PV*)는 무시했다. 다른 기구(저온 소성, 압력 용해)와 물의 효과도 넣지 않았다. 낮은 온도의 값은 실험식을 외삽한 것이라 자릿수만 읽는다.',
  init: function (api) {
    var R = 8.314, st = { T: 1200, ld: 3, ls: 1 };
    function disl(s, T) { return 1.1e5 * Math.pow(s, 3.5) * Math.exp(-530e3 / (R * (T + 273.15))); }
    function diff(s, d, T) { return 1.5e9 * s * Math.pow(d, -3) * Math.exp(-375e3 / (R * (T + 273.15))); }
    function lbound(ld, T) { return (Math.log10(1.5e9 / 1.1e5) + 155e3 / (R * (T + 273.15)) / Math.LN10 - 3 * ld) / 2.5; }
    function lstress(ld, le, T) {
      var a = -8, b = 9, i, m, d = Math.pow(10, ld), e = Math.pow(10, le);
      for (i = 0; i < 50; i++) { m = (a + b) / 2; if (disl(Math.pow(10, m), T) + diff(Math.pow(10, m), d, T) < e) a = m; else b = m; }
      return a;
    }
    function sup(n) { return String(n).replace(/[-\d]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function num(v) { return v >= 100 ? String(Math.round(v)) : v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toFixed(2); }
    function pct(p) { return p > 99.9 && p < 100 ? '99.9 % 넘게' : p < 0.1 ? '0.1 % 아래' : p.toFixed(1) + ' %'; }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.42 : 0.62; },
      label: '가로축 입자 크기 10~10000 µm, 세로축 차등 응력 0.1~1000 MPa 의 로그 지도. 왼쪽 아래가 확산 크리프, 오른쪽 위가 전위 크리프의 칸이고 끌 수 있는 점이 하나 있다.'
    });
    var ctx = cv.ctx, geo = {};
    var rM = api.readout('우세한 기구 '), rE = api.readout('전체 변형 속도 '), rV = api.readout('유효 점도 σ/(3ε̇) ');
    api.slider({ id: 'mj-deformation-mechanism-map-T', label: '온도', min: 800, max: 1400, step: 10, value: st.T,
      format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = v; draw(); } });
    var sd = api.slider({ id: 'mj-deformation-mechanism-map-d', label: '입자 크기 d', min: 1, max: 4, step: 0.01, value: st.ld,
      format: function (v) { return num(Math.pow(10, v)) + ' µm'; }, onInput: function (v) { st.ld = v; draw(); } });
    var ss = api.slider({ id: 'mj-deformation-mechanism-map-s', label: '차등 응력', min: -1, max: 3, step: 0.01, value: st.ls,
      format: function (v) { return num(Math.pow(10, v)) + ' MPa'; }, onInput: function (v) { st.ls = v; draw(); } });

    /* 끌기 */
    var c = cv.canvas, drag = false;
    c.style.cursor = 'pointer';
    function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function put(p) {
      var ld = 1 + 3 * (p[0] - geo.x0) / (geo.x1 - geo.x0), ls = 3 - 4 * (p[1] - geo.y0) / (geo.y1 - geo.y0);
      sd.set(Math.max(1, Math.min(4, ld))); ss.set(Math.max(-1, Math.min(3, ls)));
    }
    c.addEventListener('pointerdown', function (e) {
      var p = pos(e);
      if (p[0] < geo.x0 - 12 || p[0] > geo.x1 + 12 || p[1] < geo.y0 - 12 || p[1] > geo.y1 + 12) return;
      drag = true; try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ } put(p);
    });
    c.addEventListener('pointermove', function (e) { if (drag) put(pos(e)); });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = false; }); });
    /* 손가락으로 점 가까이를 잡았을 때만 화면 밀기를 막는다 */
    c.addEventListener('touchstart', function (e) {
      var p = pos(e.touches[0]); if (Math.hypot(p[0] - geo.px, p[1] - geo.py) < 34) e.preventDefault();
    }, { passive: false });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, k;
      var x0 = 50, x1 = small ? w - 46 : Math.round(w * 0.63), y0 = 16, y1 = small ? Math.round(h * 0.66) : h - 44;
      var X = function (v) { return x0 + (v - 1) / 3 * (x1 - x0); }, Y = function (v) { return y1 - (v + 1) / 4 * (y1 - y0); };
      geo.x0 = x0; geo.x1 = x1; geo.y0 = y0; geo.y1 = y1; geo.px = X(st.ld); geo.py = Y(st.ls);
      ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.beginPath(); ctx.moveTo(X(1), Y(-3)); ctx.lineTo(X(1), Y(lbound(1, st.T))); ctx.lineTo(X(4), Y(lbound(4, st.T))); ctx.lineTo(X(4), Y(-9)); ctx.lineTo(X(1), Y(-9)); ctx.closePath();
      ctx.fillStyle = t.figSoftGreen; ctx.fill();
      /* 등변형 속도선 */
      var labs = [];
      for (k = -34; k <= 2; k += 2) {
        var s4 = lstress(4, k, st.T); if (s4 < -1 || s4 > 3) continue;
        ctx.beginPath();
        for (i = 0; i <= 90; i++) { var u = 1 + i / 30; ctx[i ? 'lineTo' : 'moveTo'](X(u), Y(lstress(u, k, st.T))); }
        ctx.strokeStyle = t.figRed; ctx.lineWidth = 1.2; ctx.stroke(); labs.push([k, Y(s4)]);
      }
      if (st.T !== 1200) {
        ctx.beginPath(); ctx.moveTo(X(1), Y(lbound(1, 1200))); ctx.lineTo(X(4), Y(lbound(4, 1200))); ctx.strokeStyle = t.figMuted; ctx.lineWidth = 2; ctx.setLineDash([3, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.beginPath(); ctx.moveTo(X(1), Y(lbound(1, st.T))); ctx.lineTo(X(4), Y(lbound(4, st.T))); ctx.strokeStyle = t.figInk; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      ctx.font = '12px ' + t.fontBody; ctx.fillStyle = t.figInk; ctx.textAlign = 'center';
      ['10', '10²', '10³', '10⁴'].forEach(function (s, j) { ctx.fillText(s, X(1 + j), y1 + 13); ctx.beginPath(); ctx.moveTo(X(1 + j), y1); ctx.lineTo(X(1 + j), y1 + 5); ctx.stroke(); });
      ctx.fillText('입자 크기 d (µm)', (x0 + x1) / 2, y1 + 31);
      ctx.textAlign = 'right';
      ['0.1', '1', '10', '10²', '10³'].forEach(function (s, j) { ctx.fillText(s, x0 - 8, Y(j - 1)); ctx.beginPath(); ctx.moveTo(x0 - 5, Y(j - 1)); ctx.lineTo(x0, Y(j - 1)); ctx.stroke(); });
      ctx.save(); ctx.translate(11, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('차등 응력 (MPa)', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.fillStyle = t.figRed;
      labs.forEach(function (o) { ctx.fillText('10' + sup(o[0]), x1 + 6, o[1]); });

      function lab(s, x, y, col, al, bg, big) {
        ctx.font = (big ? 'bold 14px ' : '12px ') + t.fontBody; ctx.textAlign = al; ctx.strokeStyle = bg; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y);
      }
      lab('전위 크리프', x1 - 10, y0 + 16, t.figBlue, 'right', t.figSoftBlue, true);
      lab('확산 크리프', x0 + 10, y1 - 16, t.figGreen, 'left', t.figSoftGreen, true);
      if (st.T !== 1200) { var cold = st.T < 1200, zz = cold ? 2.4 : 1.25, by = Y(lbound(zz, 1200)); lab('1200 ℃의 경계', X(zz) + (cold ? -8 : 4), by + (cold ? 10 : -14), t.figMuted, cold ? 'right' : 'left', st.T < 1200 ? t.figSoftGreen : t.figSoftBlue); }
      /* 점 */
      ctx.beginPath(); ctx.arc(geo.px, geo.py, 9, 0, 6.2832); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.2; ctx.stroke();

      /* 옆 칸 */
      var s = Math.pow(10, st.ls), d = Math.pow(10, st.ld), a = disl(s, st.T), b = diff(s, d, st.T), tot = a + b;
      var bx = small ? 10 : x1 + 56, bw = w - bx - 8, yy = small ? y1 + 54 : y0 + 12, lh = small ? 19 : 22;
      function put2(str, col, bold) { ctx.font = (bold ? 'bold ' : '') + '13px ' + t.fontBody; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(str, bx, yy); yy += lh; }
      put2('점에서 두 기구의 속도와 몫', t.figInk, true);
      [['전위 크리프', a, t.figBlue], ['확산 크리프', b, t.figGreen]].forEach(function (o) {
        put2(o[0] + '  ' + sci(o[1]) + ' s⁻¹', o[2]);
        ctx.strokeStyle = o[2]; ctx.lineWidth = 1.2; ctx.fillStyle = o[2];
        ctx.fillRect(bx, yy - 9, (bw - 78) * o[1] / tot, 12); ctx.strokeRect(bx, yy - 9, bw - 78, 12);
        ctx.font = '12px ' + t.fontBody; ctx.fillStyle = t.figInk; ctx.fillText(pct(100 * o[1] / tot), bx + bw - 72, yy - 3); yy += lh + (small ? 1 : 6);
      });
      if (!small) {
        yy += 6; put2('경계의 응력(이 입자 크기)', t.figInk, true); put2(num(Math.pow(10, lbound(st.ld, st.T))) + ' MPa', t.figInk);
        yy += 6; put2('가는 선 옆의 값', t.figRed); put2('전체 변형 속도 (s⁻¹)', t.figRed);
      }
      ctx.font = '12px ' + t.fontBody; ctx.fillStyle = t.figMuted; ctx.textAlign = 'left';
      ctx.fillText(small ? '압력 효과는 무시했다. 가는 선 옆의 값: 변형 속도(s⁻¹)' : '압력 효과는 무시했다', bx, h - 10);
      var r = a / b;
      rM.set(r > 1.1 ? '전위 크리프' : r < 1 / 1.1 ? '확산 크리프' : '두 기구가 비슷하다');
      rE.set(sci(tot) + ' s⁻¹'); rV.set(sci(s * 1e6 / (3 * tot)) + ' Pa·s');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
