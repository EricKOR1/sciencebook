/* 광물·암석학 3 — 알칼리 장석의 출발 용리: 모식 솔버스, 지렛대 규칙, 퍼사이트 판 */
Sims.register('mj-feldspar-exsolution', {
  title: '알칼리 장석의 출발 용리 — 솔버스와 지렛대 규칙',
  caption: '벌크 조성과 확산이 멈춘 온도를 바꿔 보자. 온도의 수평선이 솔버스 안쪽을 지나면 두 교점이 갈라진 두 상의 조성이고, 벌크 조성에서 먼 쪽 선분의 길이가 그 상의 양에 비례한다. 수평선이 솔버스 위에 있거나 벌크 조성이 곡선 밖이면 한 상으로 남는다. 몰 비율 막대는 상태도와 같은 차례로 왼쪽 칸이 Na가 많은 상, 오른쪽 칸이 K가 많은 상이다. 결정 단면 모식은 양이 많은 상을 바탕으로, 적은 상을 판으로 그렸고 어느 쪽이 바탕인지는 그 아래에 적힌다 — K가 많은 쪽이 바탕이면 퍼사이트, Na가 많은 쪽이 바탕이면 안티퍼사이트다. 확산이 낮은 온도까지 이어졌을수록 판이 굵다. 솔버스는 건조한 조건의 임계점 약 660 ℃와 400 ℃의 Or 5·Or 95 를 지나게 그린 모식 곡선이며, 판의 굵기는 크기 순서만 보이는 정성적 표현이다. 판의 넓이 비는 두 상의 몰 부피가 같다고 본 값이다.',
  init: function (api) {
    var TC = 660, XC = 36, st = { x: 30, t: 500 };

    /* 두 가지(왼쪽 Na, 오른쪽 K)가 꼭대기에서 매끈하게 만나는 모식 곡선 */
    function limbs(t) {
      if (t >= TC) return null;
      var s = Math.sqrt((TC - t) / 360);
      return [XC - (55.79 * s - 22.36 * s * s - 0.43 * s * s * s),
              XC + (19.32 * s + 145.42 * s * s - 101.74 * s * s * s)];
    }
    function solvusT(x) {                       // 벌크 조성에서의 솔버스 온도
      var lo = 300, hi = TC, L = limbs(lo);
      if (x <= L[0] || x >= L[1]) return null;
      for (var i = 0; i < 60; i++) {
        var m = (lo + hi) / 2, q = limbs(m);
        if (q && x > q[0] && x < q[1]) lo = m; else hi = m;
      }
      return (lo + hi) / 2;
    }
    function state() {
      var L = limbs(st.t);
      if (!L || st.x <= L[0] || st.x >= L[1]) return { one: true };
      return { one: false, a: L[0], b: L[1], fk: (st.x - L[0]) / (L[1] - L[0]) };
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.72 : 0.56; },
      label: '왼쪽 온도–조성 평면의 솔버스와 연결선, 오른쪽 두 상의 몰 비율 막대와 퍼사이트 조직 모식'
    });
    var ctx = cv.ctx;
    var rS = api.readout('상태 ');
    var rA = api.readout('Na가 많은 상 ');
    var rB = api.readout('K가 많은 상 ');
    var rT = api.readout('이 벌크의 솔버스 온도 ');

    var sx = api.slider({
      id: 'mj-feldspar-exsolution-x', label: '벌크 조성', min: 0, max: 100, step: 1, value: st.x,
      format: function (v) { return 'Or ' + v.toFixed(0) + ' · Ab ' + (100 - v).toFixed(0); },
      onInput: function (v) { st.x = v; draw(); }
    });
    var stp = api.slider({
      id: 'mj-feldspar-exsolution-t', label: '확산이 멈춘 온도', min: 300, max: 900, step: 5, value: st.t,
      format: function (v) { return v.toFixed(0) + ' ℃'; },
      onInput: function (v) { st.t = v; draw(); }
    });
    var gb = api.group();
    function go(x, t) { st.x = x; st.t = t; sx.set(x); stp.set(t); draw(); }
    api.button('느린 냉각 — 350 ℃에서 멈춤', function () { go(st.x, 350); }, { parent: gb });
    api.button('빠른 냉각 — 580 ℃에서 멈춤', function () { go(st.x, 580); }, { parent: gb });
    api.button('다시 가열 — 750 ℃', function () { go(st.x, 750); }, { parent: gb });
    api.button('처음 값으로', function () { go(30, 500); }, { parent: gb });

    function txt(T, s, x, y, col, al, font) {
      ctx.font = font || ('12px ' + T.fontBody); ctx.fillStyle = col;
      ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
    }
    function tag(T, s, x, y, col, lo, hi) {     // 바탕을 깐 이름표
      ctx.font = '600 12px ' + T.fontBody;
      var w = ctx.measureText(s).width + 10, x0 = Math.max(lo, Math.min(hi - w, x - w / 2));
      ctx.fillStyle = T.figPaper; ctx.fillRect(x0, y - 9, w, 18);
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.strokeRect(x0, y - 9, w, 18);
      txt(T, s, x0 + 5, y + 0.5, col, 'left', '600 12px ' + T.fontBody);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, S = state(), narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var P = narrow ? { x: 50, y: 28, w: w - 64, h: h * 0.47 - 28 } : { x: 56, y: 30, w: w * 0.52 - 56, h: h - 86 };
      var R = narrow ? { x: 14, y: h * 0.47 + 74, w: w - 28 } : { x: w * 0.52 + 30, y: 30, w: w * 0.48 - 44 };
      R.h = h - R.y - 12;
      var X = function (v) { return P.x + v / 100 * P.w; };
      var Y = function (t) { return P.y + P.h - (t - 300) / 600 * P.h; };

      /* ── 상평형 도표 ── */
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x, P.y, P.w, P.h);
      var i, L, pts = [];
      for (i = 80; i >= 0; i--) { var ta = TC - 360 * (i / 80) * (i / 80); L = limbs(ta) || [XC, XC]; pts.push([X(L[0]), Y(ta)]); }
      for (i = 0; i <= 80; i++) { var tb = TC - 360 * (i / 80) * (i / 80); L = limbs(tb) || [XC, XC]; pts.push([X(L[1]), Y(tb)]); }
      ctx.beginPath(); pts.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.fillStyle = T.figSoftViolet; ctx.fill();
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
      for (i = 0; i <= 100; i += 20) {
        ctx.beginPath(); ctx.moveTo(X(i), P.y + P.h); ctx.lineTo(X(i), P.y + P.h + 5); ctx.stroke();
        txt(T, String(i), X(i), P.y + P.h + 14, T.figMuted, 'center', '11px ' + T.fontBody);
      }
      for (i = 300; i <= 900; i += 100) {
        ctx.beginPath(); ctx.moveTo(P.x, Y(i)); ctx.lineTo(P.x - 4, Y(i)); ctx.stroke();
        txt(T, String(i), P.x - 7, Y(i), T.figMuted, 'right', '11px ' + T.fontBody);
      }
      txt(T, 'Or 몰 % (왼쪽 Ab → 오른쪽 Or)', P.x + P.w / 2, P.y + P.h + 32, T.figInk, 'center');
      txt(T, '온도 (℃)', P.x - 40, P.y - 14, T.figInk, 'left');
      txt(T, '한 상', P.x + P.w - 10, Y(870), T.figAccent, 'right', '600 13px ' + T.fontBody);
      txt(T, '두 상', X(47), Y(325), T.figViolet, 'center', '600 13px ' + T.fontBody);

      /* 지금의 온도선과 벌크 조성선 */
      ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(P.x, Y(st.t)); ctx.lineTo(P.x + P.w, Y(st.t)); ctx.stroke();
      ctx.strokeStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(X(st.x), P.y); ctx.lineTo(X(st.x), P.y + P.h); ctx.stroke();
      ctx.setLineDash([]);
      function dot(x, col) {
        ctx.beginPath(); ctx.arc(X(x), Y(st.t), 5.5, 0, 7); ctx.fillStyle = col; ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      }
      var ly = Y(st.t) + (st.t < 360 ? -20 : 20);
      if (!S.one) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(X(S.a), Y(st.t)); ctx.lineTo(X(S.b), Y(st.t)); ctx.stroke();
        dot(S.a, T.figBlue); dot(S.b, T.figAmber);
        tag(T, 'Or ' + S.a.toFixed(0), X(S.a) - 8, ly, T.figBlue, P.x + 2, X((S.a + S.b) / 2) - 2);
        tag(T, 'Or ' + S.b.toFixed(0), X(S.b) + 8, ly, T.figAmber, X((S.a + S.b) / 2) + 2, P.x + P.w - 2);
      }
      dot(st.x, T.figGreen);
      tag(T, '벌크 Or ' + st.x.toFixed(0), X(st.x), P.y + 12, T.figGreen, P.x + 2, P.x + P.w - 50);

      /* ── 몰 비율 막대 ── */
      var fk = S.one ? null : S.fk;
      txt(T, S.one ? '몰 비율 — 한 상' : '몰 비율 — 지렛대 규칙', R.x, R.y - 14, T.figInk, 'left', '600 13px ' + T.fontBody);
      var bh = 26;
      if (S.one) {
        ctx.fillStyle = T.figSoftGreen; ctx.fillRect(R.x, R.y, R.w, bh);
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.5; ctx.strokeRect(R.x, R.y, R.w, bh);
        txt(T, '한 상 — 갈라지지 않음', R.x + R.w / 2, R.y + bh / 2, T.figGreen, 'center', '600 12px ' + T.fontBody);
      } else {
        var wn = R.w * (1 - fk);
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(R.x, R.y, wn, bh);
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(R.x + wn, R.y, R.w - wn, bh);
        ctx.lineWidth = 1.5; ctx.strokeStyle = T.figBlue; ctx.strokeRect(R.x, R.y, wn, bh);
        ctx.strokeStyle = T.figAmber; ctx.strokeRect(R.x + wn, R.y, R.w - wn, bh);
        if (wn > 48) txt(T, ((1 - fk) * 100).toFixed(1) + ' %', R.x + wn / 2, R.y + bh / 2, T.figBlue, 'center', '600 12px ' + T.fontBody);
        if (R.w - wn > 48) txt(T, (fk * 100).toFixed(1) + ' %', R.x + wn + (R.w - wn) / 2, R.y + bh / 2, T.figAmber, 'center', '600 12px ' + T.fontBody);
      }
      txt(T, S.one ? '두 상이 없으므로 지렛대 규칙을 쓰지 않는다'
        : 'K 쪽 = (' + st.x.toFixed(0) + ' − ' + S.a.toFixed(1) + ') / (' + S.b.toFixed(1) + ' − ' + S.a.toFixed(1) + ') = ' + fk.toFixed(3),
        R.x, R.y + bh + 15, T.figMuted, 'left');

      /* ── 결정 모식: 양이 적은 상을 판으로 ── */
      var cy = R.y + bh + 52, ch = R.h - bh - 74, cw = R.w;
      txt(T, '결정 단면 모식', R.x, cy - 12, T.figInk, 'left', '600 13px ' + T.fontBody);
      var kHost = S.one || fk >= 0.5, f = S.one ? 0 : Math.min(fk, 1 - fk);
      ctx.fillStyle = S.one ? T.figSoftGreen : (kHost ? T.figSoftAmber : T.figSoftBlue);
      ctx.fillRect(R.x, cy, cw, ch);
      if (!S.one) {
        /* 간격: 멈춘 온도가 낮을수록 넓다(정성적) — 넓이 비는 지렛대 규칙 그대로 */
        var n = Math.max(3, Math.round(4 + (st.t - 300) / 360 * 34)), gap = cw / n;
        for (i = 0; i < n; i++) {
          var lx = R.x + gap * (i + 0.5 - f / 2);
          ctx.fillStyle = kHost ? T.figSoftBlue : T.figSoftAmber; ctx.fillRect(lx, cy, gap * f, ch);
          ctx.strokeStyle = kHost ? T.figBlue : T.figAmber; ctx.lineWidth = Math.min(1.3, 0.5 + gap / 40);
          ctx.beginPath(); ctx.moveTo(lx, cy); ctx.lineTo(lx, cy + ch); ctx.moveTo(lx + gap * f, cy); ctx.lineTo(lx + gap * f, cy + ch); ctx.stroke();
        }
      }
      ctx.strokeStyle = S.one ? T.figGreen : (kHost ? T.figAmber : T.figBlue); ctx.lineWidth = 2; ctx.strokeRect(R.x, cy, cw, ch);
      txt(T, S.one ? '고른 고용체 — 판이 없다' : (kHost ? '바탕 K 쪽 · 판 Na 쪽' : '바탕 Na 쪽 · 판 K 쪽'),
        R.x, cy + ch + 13, T.figMuted, 'left');

      /* ── 읽은 값 ── */
      var ts = solvusT(st.x);
      rS.set(S.one ? '한 상 — 갈라지지 않음' : (kHost ? '두 상 — 퍼사이트' : '두 상 — 안티퍼사이트'));
      rA.set(S.one ? '없음' : 'Or ' + S.a.toFixed(1) + ', ' + ((1 - fk) * 100).toFixed(1) + ' %');
      rB.set(S.one ? '없음' : 'Or ' + S.b.toFixed(1) + ', ' + (fk * 100).toFixed(1) + ' %');
      rT.set(ts == null ? '300 ℃ 위에서는 늘 한 상' : '약 ' + ts.toFixed(0) + ' ℃ (모식)');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
