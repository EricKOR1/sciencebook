/* 지구물리학 2 ⑮: 극성 띠마다 이상을 더해 해양 자기 이상 곡선을 셈하고, 반확장 속도를 돌려 관측 곡선에 맞춘다 */
Sims.register('mj-stripe-anomaly-fit', {
  title: '자기 줄무늬 만들기 — 이상 곡선을 셈하고 속도를 맞춘다',
  caption: '반확장 속도를 바꾸면 띠의 차례는 그대로이고 폭만 바뀐다. 느린 해령에서는 짧은 정자극기의 봉우리가 뭉개지고, 자성층이 깊을수록 더 그렇다. ‘관측 곡선 맞추기’를 누르면 숨은 속도로 만든 점이 깔린다. 첫 부호가 바뀌는 자리부터 짝짓고 어긋남을 줄여 보자. 해령의 자리를 적도로 바꾸면 같은 띠가 다른 부호의 이상을 낸다. ' +
    '본문의 식대로 아주 긴 얇은 자성층을 가정했고 계수는 1000 nT·km 이다. 고위도에서는 장과 자기화가 연직, 적도에서는 수평 북쪽이라고 놓았으며, 자기화의 세기는 어디서나 같다고 보았다(실제 저위도에서는 더 약하다). 258만 년 앞은 모두 정자극으로 두었고, 갓 굳은 현무암의 자기가 더 센 것은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-stripe-anomaly-fit', AGE = [0.78, 0.99, 1.07, 1.78, 1.95, 2.58], T0 = 3, NAME = ['브뤼느', '', '하라미요', '마투야마', '올두바이', '', '가우스'];
    var st = { w: 3, e: 3, h: 3, ago: 0, tie: true, geo: 'high', range: 80, x: 0 }, fit = null, play = false, lock = false, nth = 0;
    /* 한쪽 띠의 경계: 축에서의 거리와 부호 */
    function bands(v, ago) { var o = [], a = 0; for (var i = 0; i <= AGE.length; i++) { var end = i < AGE.length ? AGE[i] : Infinity; if (end <= ago) continue; var b = end === Infinity ? Infinity : (end - ago) * v * 10; o.push({ a: a, b: b, p: i % 2 ? -1 : 1, i: i }); a = b; } return o; }
    function G(u, h) { return Math.abs(u) === Infinity ? 0 : u / (h * h + u * u); }
    function geoF(g) { return g === 'high' ? 1 : g === 'ew' ? -1 : 0; }   /* 수평·수평이면 부호가 뒤집히고, 띠와 나란하면 0 */
    function dF(x, w, e, h, ago, g) {
      var s = 0; bands(e, ago).forEach(function (b) { s += b.p * (G(b.b - x, h) - G(b.a - x, h)); }); bands(w, ago).forEach(function (b) { s += b.p * (G(-b.a - x, h) - G(-b.b - x, h)); });
      return 1000 * s * geoF(g);
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '위는 해수면에서 잰 자기 이상 곡선, 아래는 해저의 정자극·역자극 띠이다. 가로축은 해령 축에서의 거리이다.' }), ctx = cv.ctx;
    var rX = api.readout('읽는 자리의 이상 '), rW = api.readout('전확장 속도 '), rJ = api.readout('하라미요 띠의 폭 '), rR = api.readout('어긋남 (서쪽 / 동쪽 / 전체) ');
    function vf(v) { return v.toFixed(1) + ' cm/년'; }
    var sW = api.slider({ id: ID + '-west', label: '서쪽 반확장 속도', min: 0.5, max: 8, step: 0.1, value: 3, format: vf, onInput: function (v) { st.w = v; if (st.tie && !lock) { lock = true; sE.set(v); lock = false; } draw(); } });
    var sE = api.slider({ id: ID + '-east', label: '동쪽 반확장 속도', min: 0.5, max: 8, step: 0.1, value: 3, format: vf, onInput: function (v) { st.e = v; if (st.tie && !lock) { lock = true; sW.set(v); lock = false; } draw(); } });
    var bTie = api.button('대칭으로 묶기', function () { tie(!st.tie); }, { toggle: true, pressed: true });
    api.slider({ id: ID + '-depth', label: '자성층 깊이 h', min: 2, max: 5, step: 0.1, value: 3, format: function (v) { return v.toFixed(1) + ' km'; }, onInput: function (v) { st.h = v; draw(); } });
    var sX = api.slider({ id: ID + '-x', label: '읽는 자리 (동쪽이 양)', min: -160, max: 160, step: 0.1, value: 0, format: function (v) { return sg(v, 1) + ' km'; }, onInput: function (v) { st.x = v; draw(); } });
    var sT = api.slider({ id: ID + '-time', label: '시각', min: 0, max: T0, step: 0.01, value: T0, format: function (v) { return T0 - v < 0.005 ? '지금' : Math.round((T0 - v) * 100) + '만 년 전'; }, onInput: function (v) { st.ago = Math.max(0, T0 - v); if (st.ago < 0.005) st.ago = 0; draw(); } });
    var gG = api.group(), geo = {}; [['high', '고위도 해령'], ['ew', '적도의 동서 해령'], ['ns', '적도의 남북 해령']].forEach(function (q) { geo[q[0]] = api.button(q[1], function () { if (fit) endFit(); setGeo(q[0]); }, { toggle: true, pressed: q[0] === 'high', parent: gG }); });
    var gR = api.group(), rng = {}; [40, 80, 160].forEach(function (r) { rng[r] = api.button('±' + r + ' km', function () { st.range = r; Object.keys(rng).forEach(function (k) { rng[k].setAttribute('aria-pressed', +k === r ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: r === 80, parent: gR }); });
    var gP = api.group(), bP = api.button('시간 재생 ▶', function () { toggle(); }, { parent: gP });
    var bF = api.button('관측 곡선 맞추기', function () { newFit(); }, { primary: true, parent: gP }), bA = api.button('숨은 속도 보기', function () { if (fit) { fit.show = !fit.show; draw(); } }, { parent: gP }), bE = api.button('맞추기 끝내기', function () { endFit(); draw(); }, { parent: gP });
    function tie(o) { st.tie = o; bTie.setAttribute('aria-pressed', o ? 'true' : 'false'); if (o) sE.set(st.w); else draw(); }
    /* 동서 해령에서는 단면이 남북이므로 조절 이름도 남쪽·북쪽으로 바꾼다 */
    function rename(sl, s) { sl.input.parentNode.firstChild.firstChild.nodeValue = s + ' '; }
    function setGeo(g) { st.geo = g; var n = g === 'ew'; rename(sW, (n ? '남쪽' : '서쪽') + ' 반확장 속도'); rename(sE, (n ? '북쪽' : '동쪽') + ' 반확장 속도'); rename(sX, '읽는 자리 (' + (n ? '북쪽' : '동쪽') + '이 양)'); Object.keys(geo).forEach(function (k) { geo[k].setAttribute('aria-pressed', k === g ? 'true' : 'false'); }); draw(); }
    function newFit() {
      stop(); function r() { return Math.round((1 + Math.random() * 5) * 10) / 10; }
      var q; do { q = nth ? [r(), r()] : [2.2, 4.1]; } while (Math.abs(q[0] - st.w) < 0.05 || Math.abs(q[1] - st.e) < 0.05); nth++;
      fit = { w: q[0], e: q[1], show: false, pts: [] }; for (var x = -78; x <= 78; x += 3) fit.pts.push([x, dF(x, q[0], q[1], 3, 0, 'high')]);
      bA.hidden = bE.hidden = false; bF.textContent = '새 관측 곡선'; st.tie = false; bTie.setAttribute('aria-pressed', 'false'); sT.set(T0); setGeo('high');
    }
    function endFit() { fit = null; bA.hidden = bE.hidden = true; bF.textContent = '관측 곡선 맞추기'; }
    function rms(f) { var s = 0, n = 0; fit.pts.forEach(function (p) { if (f(p[0])) { var d = p[1] - dF(p[0], st.w, st.e, st.h, st.ago, 'high'); s += d * d; n++; } }); return Math.sqrt(s / n); }
    function toggle() {
      if (play) { stop(); return; } if (fit) endFit();
      if (api.reduced) { sT.set(st.ago < 0.005 ? 0 : Math.min(T0, T0 - st.ago + 0.5)); return; }
      if (st.ago < 0.005) sT.set(0); play = true; bP.textContent = '멈추기 ❚❚'; loop.play();
    }
    function stop() { play = false; bP.textContent = '시간 재생 ▶'; loop.pause(); }
    var acc = null; /* 슬라이더 눈금(0.01)보다 작은 걸음이 반올림으로 사라지지 않게 따로 쌓는다 */
    var loop = api.loop(function (dt) { if (!play || !(dt > 0)) { acc = null; return; } var el = T0 - st.ago; if (acc === null || Math.abs(acc - el) > 0.02) acc = el; acc = Math.min(T0, acc + dt * 0.35); sT.set(acc); if (acc >= T0 - 1e-6) stop(); }); loop.pause();
    function sg(v, n) { var s = Math.abs(v).toFixed(n); return +s === 0 ? '0' : (v > 0 ? '+' : '−') + s; }
    function draw() {
      if (!cv || !bE) return;
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, b, c, d, col, lw, ds) { ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      var A = { x: 48, y: sm ? 58 : 42, w: w - 62 }; A.h = h * (sm ? 0.44 : 0.5) - A.y + 20;
      var S = { y: A.y + A.h + 26, h: h * (sm ? 0.15 : 0.17) }, RR = st.range, X = function (x) { return A.x + (x + RR) / (2 * RR) * A.w; }, Y = function (v) { return A.y + (600 - v) / 1200 * A.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      lab('자기 이상 ΔF (nT)', 6, 12, 'left', t.figInk, true, 13);
      var gt = { high: '장과 자기화가 연직 — 정자극 띠 위가 양', ew: '장과 자기화가 수평, 띠에 수직 — 정자극 띠 위가 음', ns: '장과 자기화가 띠와 나란함 — 이상이 0' }[st.geo];
      if (sm) lab(gt, 6, 31, 'left', t.figAccent, true, 12); else lab(gt, w - 14, 12, 'right', t.figAccent, true, 12.5);
      [-600, -300, 0, 300, 600].forEach(function (v) { ln(A.x, Y(v), A.x + A.w, Y(v), v ? t.figLine : t.figMuted, v ? 0.8 : 1.3); lab(v ? sg(v, 0) : '0', A.x - 5, Y(v), 'right'); });
      /* 띠 */
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, S.y, A.w, S.h); ctx.clip(); ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, S.y, A.w, S.h);
      [[st.e, 1], [st.w, -1]].forEach(function (q) {
        bands(q[0], st.ago).forEach(function (b) {
          var x1 = X(q[1] * b.a), x2 = X(q[1] * Math.min(b.b, RR * 1.1)), lo = Math.min(x1, x2), wd = Math.abs(x2 - x1); if (b.a > RR) return;
          if (b.p > 0) { ctx.fillStyle = t.figSoftBlue; ctx.fillRect(lo, S.y, wd, S.h); ctx.save(); ctx.beginPath(); ctx.rect(lo, S.y, wd, S.h); ctx.clip(); for (var u = Math.floor((lo - S.h) / 7) * 7; u < lo + wd; u += 7) ln(u, S.y + S.h, u + S.h, S.y, t.figBlue, 1.6); ctx.restore(); }
          ln(x2, S.y, x2, S.y + S.h, t.figInk, 1);
          var mid = lo + wd / 2, cy = S.y + S.h / 2, c = b.p > 0 ? t.figInk : t.figRed;
          if (wd > 14 && st.geo === 'high') { var L = S.h * 0.28; ln(mid, cy - L * b.p, mid, cy + (L - 6) * b.p, c, 2.4); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(mid, cy + L * b.p); ctx.lineTo(mid - 5, cy + (L - 9) * b.p); ctx.lineTo(mid + 5, cy + (L - 9) * b.p); ctx.fill(); }
          if (wd > 26 && st.geo === 'ew') { var K = Math.min(14, wd / 2 - 4); ln(mid - K * b.p, cy, mid + (K - 6) * b.p, cy, c, 2.4); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(mid + K * b.p, cy); ctx.lineTo(mid + (K - 9) * b.p, cy - 5); ctx.lineTo(mid + (K - 9) * b.p, cy + 5); ctx.fill(); }
          if (wd > 14 && st.geo === 'ns') { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.fillStyle = t.figPaper; ctx.beginPath(); ctx.arc(mid, cy, 6, 0, 6.29); ctx.fill(); ctx.stroke(); if (b.p > 0) { ln(mid - 4, cy - 4, mid + 4, cy + 4, c, 1.8); ln(mid - 4, cy + 4, mid + 4, cy - 4, c, 1.8); } else { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(mid, cy, 2.2, 0, 6.29); ctx.fill(); } }
        });
      });
      ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, S.y, A.w, S.h); ctx.strokeRect(A.x, A.y, A.w, A.h);
      lab('해저', 6, S.y + S.h / 2, 'left');
      ln(X(0), A.y, X(0), S.y + S.h + 6, t.figRed, 1.6, [6, 4]); lab('해령 축', X(0), A.y - 10, 'center', t.figRed, true);
      /* 이름표: 동쪽에만 */
      var ny = S.y - 11, last = -99; bands(st.e, st.ago).forEach(function (b) { var n = NAME[b.i], bb = Math.min(b.b, RR), m = X((b.a + bb) / 2); if (!n || b.a >= RR) return; ctx.font = '12px ' + t.fontBody; var tw = ctx.measureText(n).width / 2; if (m - tw < last + 4 || m + tw > w - 2) return; lab(n, m, ny, 'center'); last = m + tw; });
      /* 곡선 */
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      var N = Math.max(400, Math.round(A.w)); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.4; ctx.beginPath(); for (i = 0; i <= N; i++) { var x = -RR + 2 * RR * i / N, y = Y(dF(x, st.w, st.e, st.h, st.ago, st.geo)); if (i) ctx.lineTo(X(x), y); else ctx.moveTo(X(x), y); } ctx.stroke();
      if (fit) fit.pts.forEach(function (p) { if (Math.abs(p[0]) > RR) return; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), sm ? 2.6 : 3.6, 0, 6.29); ctx.fillStyle = t.figInk; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 1; ctx.stroke(); });
      ctx.restore();
      var here = dF(st.x, st.w, st.e, st.h, st.ago, st.geo);
      if (Math.abs(st.x) <= RR) { ln(X(st.x), A.y, X(st.x), A.y + A.h, t.figGreen, 1.2, [3, 3]); ctx.beginPath(); ctx.arc(X(st.x), Y(here), 5.5, 0, 6.29); ctx.fillStyle = t.figGreen; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke(); }
      /* 가로축 */
      var ay = S.y + S.h, stp = RR / 4; for (i = -4; i <= 4; i++) { if (sm && i % 2) continue; ln(X(i * stp), ay, X(i * stp), ay + 5, t.figInk, 1); lab(i ? sg(i * stp, 0) : '0', X(i * stp), ay + 15, 'center'); }
      var ew = st.geo === 'ew'; lab('해령 축에서의 거리 (km)', A.x + A.w / 2, ay + 33, 'center'); lab(ew ? '남' : '서', A.x, ay + 33, 'left', t.figInk, true, 13); lab(ew ? '북' : '동', A.x + A.w, ay + 33, 'right', t.figInk, true, 13);
      var ky = ay + 55; ctx.fillStyle = t.figSoftBlue; ctx.fillRect(A.x, ky - 7, 22, 14); ctx.save(); ctx.beginPath(); ctx.rect(A.x, ky - 7, 22, 14); ctx.clip(); for (i = -14; i < 22; i += 7) ln(A.x + i, ky + 7, A.x + i + 14, ky - 7, t.figBlue, 1.6); ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x, ky - 7, 22, 14); lab('정자극 띠', A.x + 28, ky, 'left'); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x + 98, ky - 7, 22, 14); lab('역자극 띠', A.x + 126, ky, 'left');
      var msg = fit ? (fit.show ? '숨은 속도: 서 ' + fit.w.toFixed(1) + ', 동 ' + fit.e.toFixed(1) + ' cm/년, 깊이 3.0 km' : '점: 관측 곡선(고위도, 깊이 3.0 km 로 만든 가상 자료)') : ew ? '띠 속의 화살표: 자기화의 방향(오른쪽이 북)' : st.geo === 'ns' ? '⊗ 화면 안쪽(북) · ⊙ 바깥쪽(남)으로 자기화' : '띠 속의 화살표: 자기화의 방향';
      if (sm) lab(msg, 6, ky + 23, 'left', fit && fit.show ? t.figAccent : t.figInk); else lab(msg, A.x + A.w, ky, 'right', fit && fit.show ? t.figAccent : t.figInk);
      rX.set(sg(st.x, 1) + ' km 에서 ' + sg(here, 0) + ' nT'); rW.set((st.w + st.e).toFixed(1) + ' cm/년'); rJ.set(Math.abs(st.w - st.e) < 0.05 ? (0.8 * st.e).toFixed(1) + ' km' : (ew ? '남 ' : '서 ') + (0.8 * st.w).toFixed(1) + (ew ? ' / 북 ' : ' / 동 ') + (0.8 * st.e).toFixed(1) + ' km');
      rR.set(fit ? rms(function (x) { return x < 0; }).toFixed(0) + ' / ' + rms(function (x) { return x > 0; }).toFixed(0) + ' / ' + rms(function () { return true; }).toFixed(0) + ' nT' : '맞추기를 누르면 셈한다');
    }
    bA.hidden = bE.hidden = true;
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
