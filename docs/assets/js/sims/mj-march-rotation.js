/* 구조지질학 5 ③: 판상 입자의 수동 회전. tanθ′ = (S_Z/S_X)tanθ 로 단면의 자취 200개를 눕히고 히스토그램으로 본다. 평면 변형 + Z 방향 부피 손실 */
Sims.register('mj-march-rotation', {
  title: '판상 입자가 눕는 정도 — 엽리가 생기는 과정',
  caption: '신장비와 부피 손실을 바꾸며 판 200개의 자취가 X 쪽으로 눕는 모습을 보자. 굵은 막대는 처음에 45° 로 서 있던 판이다. 많이 늘어날수록 히스토그램의 가운데가 솟지만, 완전히 나란해지지는 않는다. ' +
    '처음부터 층리에 몰려 있던 암석은 변형이 약해도 엽리가 또렷하므로, 배열만 보고 변형량을 정하면 크게 잡는다. ' +
    '단순화: 앞뒤(Y)로는 늘지 않는 변형이고 부피 손실은 Z 방향으로만 일어난다. 판은 서로 걸리지 않고 둘레와 함께 움직이며 새로 자라지 않는다. 왼쪽 그림에서 판의 자리는 고정하고 기울기만 바꾸었다. 오른쪽은 단면 속 자취의 분포여서, 3차원 법선의 극밀도인 본문의 마치 모형 값과는 다르다.',
  init: function (api) {
    var P = 'mj-march-rotation-', D = Math.PI / 180, N = 200, st = { sx: 2, loss: 0, init: 0 };
    /* 고정된 난수: 화면을 다시 그려도 같은 판 */
    var seed = 20251, plates = [], i;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function gauss() { return Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd()); }
    var perm = []; for (i = 0; i < N; i++) perm.push(i);
    for (i = N - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), q = perm[i]; perm[i] = perm[j]; perm[j] = q; }
    for (i = 0; i < N; i++) {
      var g; do { g = gauss() * 25; } while (Math.abs(g) >= 90);
      plates.push({ u: ((i % 20) + 0.5 + (rnd() - 0.5) * 0.6) / 20, v: (Math.floor(i / 20) + 0.5 + (rnd() - 0.5) * 0.6) / 10, a: [-90 + (perm[i] + 0.5) * 180 / N, g] });
    }
    function SZ() { return (1 - st.loss / 100) / st.sx; }
    function R() { return st.sx / SZ(); }
    function turn(a) { return Math.abs(a) >= 90 ? a : Math.atan(Math.tan(a * D) / R()) / D; }
    function fm(v, d) { var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }

    var cv = api.canvas({ aspect: function (w) { return w < 600 ? 1.45 : 0.56; }, label: '왼쪽은 XZ 단면에 놓인 판 200개의 자취와 변형 타원, 오른쪽은 판이 X 방향과 이루는 각의 히스토그램' });
    var ctx = cv.ctx;
    var rR = api.readout('축비 R_XZ '), r45 = api.readout('45° 였던 판의 지금 각 '), rZ = api.readout('Z 방향 단축률 '), r20 = api.readout('X 에서 20° 안에 든 판 ');
    api.slider({ id: P + 'sx', label: 'X 방향 신장비 S_X', min: 1, max: 4, step: 0.05, value: st.sx, format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { st.sx = +v; draw(); } });
    api.slider({ id: P + 'loss', label: '부피 손실', min: 0, max: 50, step: 1, value: st.loss, format: function (v) { return v + ' %'; }, onInput: function (v) { st.loss = +v; draw(); } });
    var gr = api.group(), btn = ['처음: 고른 분포', '처음: 층리에 몰림'].map(function (n, k) {
      return api.button(n, function () { st.init = k; btn.forEach(function (b, m) { b.setAttribute('aria-pressed', m === k ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: k === 0, parent: gr });
    });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 600, k;
      var A = small ? { x: 26, y: 30, w: w - 52, h: h * 0.42 } : { x: 28, y: 34, w: w * 0.5 - 44, h: h - 84 };
      var B = small ? { x: 46, y: A.y + A.h + 62, w: w - 62, h: h - (A.y + A.h + 62) - 44 } : { x: w * 0.5 + 44, y: 34, w: w * 0.5 - 60, h: h - 84 };
      ctx.clearRect(0, 0, w, h); ctx.lineCap = 'round'; ctx.textBaseline = 'middle';
      function txt(s, x, y, c, al, b) { ctx.font = (b ? 'bold ' : '') + '13px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = c; ctx.fillText(s, x, y); }
      txt('XZ 단면(가로 X, 세로 Z)', A.x, A.y - 15, t.figInk, 'left', true);
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      var L = Math.min(A.w / 40, 11);
      ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2;
      plates.forEach(function (p) {
        var a = turn(p.a[st.init]) * D, x = A.x + p.u * A.w, y = A.y + p.v * A.h;
        ctx.beginPath(); ctx.moveTo(x - L * Math.cos(a), y + L * Math.sin(a)); ctx.lineTo(x + L * Math.cos(a), y - L * Math.sin(a)); ctx.stroke();
      });
      /* 변형 타원: 처음 원과 같은 축척 */
      var cx = A.x + A.w / 2, cy = A.y + A.h / 2, r = Math.min(A.w / 2 / 4.15, A.h / 2 / 1.15), a5 = turn(45) * D, e = 1 / Math.sqrt(Math.pow(Math.cos(a5) / st.sx, 2) + Math.pow(Math.sin(a5) / SZ(), 2));
      ctx.beginPath(); ctx.ellipse(cx, cy, r * st.sx, r * SZ(), 0, 0, 6.2832); ctx.fillStyle = t.figPaper; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - r * 0.7071, cy + r * 0.7071); ctx.lineTo(cx + r * 0.7071, cy - r * 0.7071); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(cx - r * e * Math.cos(a5), cy + r * e * Math.sin(a5)); ctx.lineTo(cx + r * e * Math.cos(a5), cy - r * e * Math.sin(a5)); ctx.strokeStyle = t.figInk; ctx.lineWidth = 5; ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, A.y, A.w, A.h);
      txt('점선: 처음의 원과 45° 판', A.x, A.y + A.h + 16, t.figMuted); txt('실선: 변형 타원', A.x + A.w, A.y + A.h + 16, t.figRed, 'right');

      /* 히스토그램 */
      var nb = 18, H = [], mx, tot20 = 0; for (k = 0; k < nb; k++) H.push(0);
      plates.forEach(function (p) { var a = turn(p.a[st.init]); H[Math.min(nb - 1, Math.floor((a + 90) / 10))]++; if (Math.abs(a) <= 20) tot20++; });
      mx = Math.max.apply(null, H); var top = [40, 80, 120, 160, 200].filter(function (v) { return v >= Math.max(mx * 1.05, st.init ? 0 : N / 18 * R()); })[0] || 200;
      txt('판과 X 가 이루는 각의 분포', B.x, B.y - 15, t.figInk, 'left', true);
      ctx.fillStyle = t.figPanel; ctx.fillRect(B.x, B.y, B.w, B.h);
      for (k = 0; k < nb; k++) { var bh = H[k] / top * B.h; ctx.fillStyle = t.figSoftBlue; ctx.strokeStyle = t.figBlue; ctx.lineWidth = 1.3; if (bh) { ctx.fillRect(B.x + k * B.w / nb, B.y + B.h - bh, B.w / nb, bh); ctx.strokeRect(B.x + k * B.w / nb, B.y + B.h - bh, B.w / nb, bh); } }
      if (!st.init) {   /* 고른 분포에서 온 이론 곡선: dθ/dθ′ */
        ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
        ctx.beginPath(); var rr = R();
        for (k = -90; k <= 90; k += 0.5) { var c = Math.cos(k * D), s = Math.sin(k * D), v = N / 18 * rr / (c * c + rr * rr * s * s), y = B.y + B.h - v / top * B.h; ctx[k === -90 ? 'moveTo' : 'lineTo'](B.x + (k + 90) / 180 * B.w, y); }
        ctx.strokeStyle = t.figRed; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(B.x, B.y, B.w, B.h);
      ctx.font = '12px ' + t.fontBody; ctx.fillStyle = t.figInk; ctx.textAlign = 'center';
      [-90, -45, 0, 45, 90].forEach(function (v) { var x = B.x + (v + 90) / 180 * B.w; ctx.beginPath(); ctx.moveTo(x, B.y + B.h); ctx.lineTo(x, B.y + B.h + 5); ctx.stroke(); ctx.fillText(fm(v, 0) + '°', x, B.y + B.h + 14); });
      ctx.fillText('지금 각 θ′ (0° 가 X 방향)', B.x + B.w / 2, B.y + B.h + 32);
      ctx.textAlign = 'right'; [0, top / 2, top].forEach(function (v) { var y = B.y + B.h - v / top * B.h; ctx.fillText(String(v), B.x - 7, y); ctx.beginPath(); ctx.moveTo(B.x - 4, y); ctx.lineTo(B.x, y); ctx.stroke(); });
      ctx.save(); ctx.translate(B.x - 39, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('판의 수', 0, 0); ctx.restore();
      if (!st.init) txt('곡선: 식으로 구한 분포', B.x + 8, B.y + 14, t.figRed);

      rR.set(R().toFixed(R() < 10 ? 2 : 1)); r45.set(turn(45).toFixed(0) + '°'); rZ.set((100 * (1 - SZ())).toFixed(0) + ' %'); r20.set(tot20 + ' / ' + N + '개');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
