/* 구조지질학 8 임계 쐐기(②③): 내부 마찰각·바닥 마찰·바닥 경사·유체압비를 바꾸며 쐐기가 넓어지는지 좁아지는지 본다 */
Sims.register('mj-critical-wedge', {
  title: '임계 쐐기 만들기 — 바닥이 버티면 넓고, 속이 단단하면 좁다',
  caption: '뾰족한 끝이 왼쪽인 쐐기의 단면이다. 굵은 실선이 지금 값의 쐐기, 점선이 예제 4 의 기준 쐐기(꼭지각 7.1°, 지표 경사 3.1°)이다. 바닥 마찰 μ_b 와 내부 마찰각 φ 를 하나씩 올려 보면 방향이 서로 반대이다. 유체압비를 바닥에만, 속에만, 함께 올려 세 경우를 견주어 보자. ' +
    '단순화: 땅 위의 쐐기를 작은 각 근사로 셈했다. 바닥이 안만큼 강해질수록 정확한 해보다 작게 나온다 — 기준 조건에서는 0.5° 안쪽으로 맞지만 μ_b 만 0.40 이면 약 1°, 0.50 이면 약 3° 모자란다. 방향을 읽고 크기를 어림하는 데 쓴다.',
  init: function (api) {
    var D = Math.PI / 180, ID = 'mj-critical-wedge';
    function base() { return { ph: 30, mu: 0.30, be: 4, l: 0, lb: 0 }; }
    var B0 = base(), st = base(), link = false, ex = 5;

    function K(ph) { var s = Math.sin(ph * D); return 2 * s / (1 - s); }
    function strong(s) { return (1 - s.lb) * s.mu / ((1 - s.l) * Math.tan(s.ph * D)); }   // 바닥/안의 유효 강도 비
    function taper(s) { return (s.be * D + (1 - s.lb) * s.mu) / (1 + (1 - s.l) * K(s.ph)) / D; }
    function exact(s) {   // 응력 축이 돌아가는 것까지 넣은 해(응집력 없는 쿨롱 쐐기)
      var ph = s.ph * D, sp = Math.sin(ph), pb = Math.atan(s.mu * (1 - s.lb) / (1 - s.l));
      var psi = function (a) { return 0.5 * Math.asin(Math.max(-1, Math.min(1, Math.sin(a) / sp))) - 0.5 * a; };
      var top = Math.atan((1 - s.l) * Math.tan(ph)), a = -top, b = top, m, i, tb = psi(pb);
      for (i = 0; i < 60; i++) { m = (a + b) / 2; if (m + s.be * D + psi(Math.atan(Math.tan(m) / (1 - s.l))) < tb) a = m; else b = m; }
      return (a + s.be * D) / D;
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.0 : 0.64; },
      label: '뾰족한 끝이 왼쪽인 쐐기 단면. 지표는 오른쪽으로 갈수록 높아지고 바닥은 오른쪽으로 갈수록 깊어진다. 기준 쐐기가 점선으로 겹쳐 있다.'
    });
    var ctx = cv.ctx;
    var rT = api.readout('꼭지각 α + β_b '), rA = api.readout('지표 경사 α '), rC = api.readout('기준과 견주면 '), rS = api.readout('바닥/안의 강도 비 '), rE = api.readout('정확한 해보다 ');

    var f2 = function (v) { return v.toFixed(2); };
    var sP = api.slider({ id: ID + '-phi', label: '내부 마찰각 φ', min: 20, max: 40, step: 1, value: 30, format: function (v) { return v + '°'; }, onInput: function (v) { st.ph = v; draw(); } });
    var sM = api.slider({ id: ID + '-mub', label: '바닥 마찰 μ_b', min: 0.05, max: 0.6, step: 0.01, value: 0.3, format: f2, onInput: function (v) { st.mu = v; draw(); } });
    var sB = api.slider({ id: ID + '-beta', label: '바닥 경사 β_b', min: 0, max: 10, step: 0.5, value: 4, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.be = v; draw(); } });
    var sL = api.slider({ id: ID + '-lam', label: '속의 유체압비 λ', min: 0, max: 0.95, step: 0.05, value: 0, format: f2, onInput: function (v) { st.l = v; if (link && st.lb !== v) { st.lb = v; sK.set(v); } draw(); } });
    var sK = api.slider({ id: ID + '-lamb', label: '바닥의 유체압비 λ_b', min: 0, max: 0.95, step: 0.05, value: 0, format: f2, onInput: function (v) { st.lb = v; if (link && st.l !== v) { st.l = v; sL.set(v); } draw(); } });
    var bL = api.button('λ 와 λ_b 를 함께', function () {
      link = !link; bL.setAttribute('aria-pressed', link ? 'true' : 'false');
      if (link) { st.lb = st.l; sK.set(st.l); } draw();
    }, { toggle: true, pressed: false });
    var g = api.group();
    var b1 = api.button('세로 과장 없음', function () { setEx(1); }, { toggle: true, pressed: false, parent: g });
    var b5 = api.button('세로 5배 과장', function () { setEx(5); }, { toggle: true, pressed: true, parent: g });
    function setEx(v) { ex = v; b1.setAttribute('aria-pressed', v === 1 ? 'true' : 'false'); b5.setAttribute('aria-pressed', v === 5 ? 'true' : 'false'); draw(); }
    api.button('기준값으로', function () { st = base(); sP.set(30); sM.set(0.3); sB.set(4); sL.set(0); sK.set(0); draw(); });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      var r = strong(st), stop = r >= 1 - 1e-9, th = taper(st), al = th - st.be, th0 = taper(B0), al0 = th0 - B0.be;
      var tn = function (a) { return Math.tan(a * D); };
      var up = Math.max(tn(al0), stop ? 0 : tn(al), 0), dn = Math.max(tn(B0.be), stop ? 0 : tn(st.be), stop ? 0 : -tn(al));
      var x0 = 22, yT = small ? 88 : 76, yB = h - 66;
      var kx = Math.min((w - x0 - 30) / 100, (yB - yT) / (ex * 100 * (up + dn)));      // 가로 100 km 가 들어가게
      var y0 = yT + (yB - yT - ex * 100 * kx * (up + dn)) / 2 + ex * 100 * kx * up;
      var X = function (x) { return x0 + kx * x; }, Y = function (z) { return y0 - ex * kx * z; };
      function lab(s, x, y, col, al_, bold, size) {
        ctx.font = (bold ? 'bold ' : '') + (size || 12) + 'px ' + t.fontBody; ctx.textAlign = al_ || 'left';
        ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y);
      }
      function wedge(a, b, dash) {
        ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(100), Y(100 * tn(a))); ctx.lineTo(X(100), Y(-100 * tn(b))); ctx.closePath();
        if (!dash) { ctx.fillStyle = t.figSoftAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.6; ctx.stroke(); }
        else { ctx.setLineDash([7, 5]); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]); }
      }
      if (!stop) wedge(al, st.be, false);
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(100), Y(0)); ctx.setLineDash([2, 4]); ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      wedge(al0, B0.be, true);
      function arrow(xa, ya, xb, yb, col) {
        var a = Math.atan2(yb - ya, xb - xa), L = 9;
        ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xb - 7 * Math.cos(a), yb - 7 * Math.sin(a)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xb, yb); ctx.lineTo(xb - L * Math.cos(a - 0.42), yb - L * Math.sin(a - 0.42)); ctx.lineTo(xb - L * Math.cos(a + 0.42), yb - L * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill();
      }
      /* 바닥 아래의 판은 오른쪽(안쪽)으로, 쐐기는 왼쪽(앞쪽)으로 */
      if (!stop) {
        var yb = function (x) { return Y(-x * tn(st.be)); };
        arrow(X(44), yb(44) + 13, X(44) + 48, yb(44 + 48 / kx) + 13, t.figViolet);
        var lx = X(44) + 54; lab('아래 판', lx, yb(44 + (54 + 44) / kx) + 15, t.figViolet);
        if (al > 0 && ex * kx * 60 * (tn(al) + tn(st.be)) > 34) { var ym = Y(60 * (tn(al) - tn(st.be)) / 2); arrow(X(60) + 26, ym, X(60) - 26, ym, t.figRed); lab('쐐기', X(60) + 32, ym, t.figRed); }
      }
      /* 위쪽 글 */
      var msg, col = t.figInk;
      if (stop) { msg = '바닥이 안보다 강해 미끄러지지 않는다 — 이 식을 쓸 수 없다'; col = t.figRed; }
      else if (al < -0.005) { msg = '지표가 안쪽으로 낮아짐 — 이 이론의 보통 쐐기가 아님'; col = t.figRed; }
      else msg = '꼭지각 ' + th.toFixed(1) + '° = 지표 경사 ' + Math.max(0, al).toFixed(1) + '° + 바닥 경사 ' + st.be.toFixed(1) + '°';
      lab(msg, 12, 16, col, 'left', true, small ? 12 : 14);
      var d = th - th0, cmp = stop ? '–' : Math.abs(d) < 0.05 ? '같다' : Math.abs(d).toFixed(1) + '° ' + (d > 0 ? '넓다' : '좁다');
      ctx.setLineDash([]); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(12, 38); ctx.lineTo(38, 38); ctx.stroke(); lab(stop ? '지금 값(그리지 않음)' : '지금 값', 44, 38);
      var gx = small ? 12 : 190, gy = small ? 58 : 38;
      ctx.setLineDash([7, 5]); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 26, gy); ctx.stroke(); ctx.setLineDash([]); lab('기준: 꼭지각 7.1°, α 3.1°', gx + 32, gy);
      /* 축척 */
      var yS = h - 34; ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X(0), yS); ctx.lineTo(X(20), yS); ctx.moveTo(X(0), yS - 4); ctx.lineTo(X(0), yS + 4); ctx.moveTo(X(20), yS - 4); ctx.lineTo(X(20), yS + 4); ctx.stroke();
      lab('20 km' + (ex === 1 ? ', 세로 과장 없음' : ', 세로 ' + ex + '배 과장(적힌 수가 실제 각)'), X(20) + 8, yS);
      lab('작은 각 근사 — 바닥이 안만큼 강해질수록 실제보다 좁게 나온다', 12, h - 12, t.figMuted, 'left', false, small ? 11 : 12);

      rT.set(stop ? '–' : th.toFixed(1) + '°'); rA.set(stop ? '–' : (al < 0 && al > -0.05 ? '0.0' : al.toFixed(1)).replace('-', '−') + '°'); rC.set(cmp);
      rS.set(r.toFixed(2) + (stop ? ' (바닥이 더 강함)' : ''));
      if (stop) rE.set('–'); else { var e = exact(st) - th; rE.set(Math.abs(e) < 0.05 ? '차이 없음' : Math.abs(e).toFixed(1) + '° ' + (e > 0 ? '모자란다' : '크다')); }
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
