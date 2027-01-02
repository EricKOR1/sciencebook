/* 퇴적·층서학 2 ②: 하상 형태 수로. 본문 표(수심 약 0.4 m)의 경계를 로그 눈금에서 이어 하상 형태를 정하고,
   Fr >= 0.84 이면 반사구로 본다. 연흔·사구의 마루는 하류(오른쪽), 반사구의 마루는 상류(왼쪽)로 옮겨 간다. */
Sims.register('mj-bedform-flume', {
  title: '하상 형태 수로 — 유속·수심·입도가 모양을 고른다',
  caption: '물은 언제나 왼쪽에서 오른쪽으로 흐른다. 유속을 천천히 올리며 바닥의 모양과 마루가 옮겨 가는 쪽을 보자. 반사구가 나온 조건에서 수심만 10 m 로 올리면 프루드 수가 작아져 반사구가 사라지고 상부 평탄층이 남는다. ' +
    '입도를 φ = 0 으로 바꾸면 연흔이, φ = 3 이면 사구가 빠진다. 단순화: 경계는 수심 약 0.4 m 실험의 어림표를 그대로 이은 것이라 ±20 % 쯤 흔들리고, 깊은 물에서는 같은 모양에 더 빠른 유속이 필요하므로 근사다. 사구가 사라지는 φ ≈ 2.6 과 연흔이 사라지는 약 0.7 mm 의 경계도 칼로 자른 선이 아니라 어림이다. ' +
    '반사구의 조건은 Fr ≥ 0.84 하나로 두었다. 실제 반사구는 제자리에 서 있거나 하류로 가기도 한다. 수로 그림의 크기와 걸음의 빠르기는 실제 비율이 아니다.',
  init: function (api) {
    var id = 'mj-bedform-flume-', G = 9.8, PT = 2.6, PR = -Math.log(0.7) / Math.LN2;
    var st = { U: 0.8, lh: Math.log10(0.4), p: 1, s: 0 };
    function ip(T, p) {
      var i = 0; while (i < T.length - 2 && p > T[i + 1][0]) i++;
      var a = T[i], b = T[i + 1]; return Math.exp(Math.log(a[1]) + Math.log(b[1] / a[1]) * (p - a[0]) / (b[0] - a[0]));
    }
    function move(p) { return ip([[0, 0.35], [1, 0.25], [2, 0.2], [3, 0.2]], p); }
    function upper(p) { return ip([[0, 1.4], [1, 1.1], [2, 0.9], [3, 0.7]], p); }
    function ripDune(p) { return p <= 2 ? ip([[0, 0.5], [1, 0.45], [2, 0.5]], p) : ip([[2, 0.5], [PT, upper(PT)]], p); }
    var NAME = { none: '움직임 없음', low: '하부 평탄층', rip: '연흔', dune: '사구', up: '상부 평탄층', anti: '반사구' };
    function form(U, h, p) {
      var fr = U / Math.sqrt(G * h);
      if (U < move(p) - 1e-9) return 'none';
      if (fr >= 0.84) return 'anti';
      if (U >= upper(p) - 1e-9) return 'up';
      if (p < PT && U >= ripDune(p) - 1e-9) return 'dune';
      return p <= PR ? 'low' : 'rip';
    }
    function H() { return Math.pow(10, st.lh); }
    function n(v) { return v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toFixed(2); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.56; },
      label: '위는 옆에서 본 수로로 바닥의 모양과 수면을, 아래(넓은 화면에서는 오른쪽)는 입도와 유속의 안정 도표 위 현재 조건을 보인다.' });
    var ctx = cv.ctx;
    var rF = api.readout('하상 형태 '), rR = api.readout('프루드 수 '), rG = api.readout('마루가 가는 쪽 '), rL = api.readout('남는 층리 ');
    api.slider({ id: id + 'U', label: '평균 유속 U', min: 0.1, max: 2.5, step: 0.05, value: st.U, format: function (v) { return v.toFixed(2) + ' m/s'; }, onInput: function (v) { st.U = v; draw(); } });
    api.slider({ id: id + 'h', label: '수심 h', min: Math.log10(0.2), max: 1, step: 0.00001, value: st.lh, format: function (v) { return Math.pow(10, v).toFixed(2) + ' m'; }, onInput: function (v) { st.lh = v; draw(); } });
    api.slider({ id: id + 'p', label: '입도 φ', min: 0, max: 3, step: 0.1, value: st.p, format: function (v) { return v.toFixed(1) + ' (' + Number(Math.pow(2, -v).toPrecision(3)) + ' mm)'; }, onInput: function (v) { st.p = v; draw(); } });
    var g = api.group();
    var loop = api.loop(function (dt) { st.s += dt; draw(); });
    var bp = api.button(api.reduced ? '움직이기' : '멈춤', function () { if (loop.wanted) { loop.pause(); bp.textContent = '움직이기'; } else { loop.play(); bp.textContent = '멈춤'; } }, { parent: g, primary: true });
    api.button('조금 뒤', function () { loop.pause(); bp.textContent = '움직이기'; st.s += 0.6; draw(); }, { parent: g });

    /* 바닥의 모양: 위로 잰 높이(px). u 는 하류 쪽 좌표, 마루의 걸음 off 만큼 옮긴다 */
    function shape(k, L, A) {
      return function (x, off) {
        var u = (((x - off) % L) + L) % L;
        if (k === 'anti') return A * (1 + Math.cos(2 * Math.PI * u / L)) / 2;
        var a = 0.78 * L; return u < a ? A * u / a : A * (1 - (u - a) / (L - a));   // 왼쪽(상류) 완만, 오른쪽(하류) 가파름
      };
    }
    function arrow(x1, y1, x2, y2, col, w) {
      var a = Math.atan2(y2 - y1, x2 - x1); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w || 2.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 10 * Math.cos(a - 0.42), y2 - 10 * Math.sin(a - 0.42)); ctx.lineTo(x2 - 10 * Math.cos(a + 0.42), y2 - 10 * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill();
    }
    function txt(t, s, x, y, col, al, bold, bg) {
      ctx.font = (bold ? 'bold ' : '') + '12.5px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle';
      if (bg) { ctx.strokeStyle = bg; ctx.lineWidth = 4; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, hh = H(), k = form(st.U, hh, st.p), fr = st.U / Math.sqrt(G * hh);
      ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
      var x0 = 6, x1 = small ? w - 6 : Math.round(w * 0.56), y0 = 8, y1 = small ? Math.round(h * 0.44) : h - 58, W = x1 - x0;
      var yb = y1 - 58, ys = y0 + 62, L = k === 'rip' ? 54 : k === 'dune' ? W * 0.56 : W * 0.46, A = k === 'rip' ? 10 : k === 'dune' ? 34 : k === 'anti' ? 24 : 0;
      var dir = k === 'rip' || k === 'dune' ? 1 : k === 'anti' ? -1 : 0, off = dir * st.s * (k === 'rip' ? 9 : k === 'dune' ? 13 : 11);
      var f = A ? shape(k, L, A) : function () { return 0; };
      var bed = function (x) { return yb - f(x - x0, off); };
      var lag = function (x) {   // 사구: 수면은 마루 위에서 낮다. 반사구: 바닥보다 더 크게 나란히 솟는다
        return k === 'dune' ? ys + 0.16 * f(x - x0, off) : k === 'anti' ? ys + 14 - 1.4 * f(x - x0, off) : ys; };
      var i, x, j;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, W, y1 - y0); ctx.clip();
      ctx.fillStyle = t.figPanel; ctx.fillRect(x0, y0, W, y1 - y0);
      ctx.beginPath(); for (x = x0; x <= x1; x += 2) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, lag(x)); ctx.lineTo(x1 + 2, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fillStyle = t.figSoftBlue; ctx.fill();
      ctx.beginPath(); for (x = x0; x <= x1; x += 1) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, bed(x)); ctx.lineTo(x1 + 2, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fillStyle = t.figSoftAmber; ctx.fill();
      /* 속의 엽층 */
      ctx.save(); ctx.clip(); ctx.strokeStyle = t.figAmber; ctx.lineWidth = 1.5;
      if (dir === 1) {   // 앞층리: 오른쪽(하류) 아래로
        var run = (1 - 0.78) * L, sl = A / run, dep = k === 'dune' ? 20 : 8, gap = k === 'dune' ? 15 : 9;
        for (j = -Math.ceil(80 / gap); j * gap < W + 120; j++) {   // 쌓인 뒤의 앞층리는 제자리에 남는다(움직이지 않는다)
          var xt = x0 + j * gap; ctx.beginPath(); ctx.moveTo(xt, yb + dep);
          var hc = 0.4 * (A + dep), uu = 2 * hc / sl;
          for (i = 1; i <= 10; i++) ctx.lineTo(xt - uu * i / 10, yb + dep - hc * (i / 10) * (i / 10));
          ctx.lineTo(xt - uu - (A + dep - hc) / sl, yb - A); ctx.stroke();
        }
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yb + dep); ctx.lineTo(x1, yb + dep); ctx.stroke();
      } else if (k === 'anti') {   // 완만한 엽층: 왼쪽(상류) 아래로 약 10도
        var tn = Math.tan(10 * Math.PI / 180);
        for (j = -14; j * 34 < W; j++) { ctx.beginPath(); for (i = 0; i <= 24; i++) { x = x0 + j * 34 + i * 10; var y = yb + 22 - i * 10 * tn - 3 * Math.sin(Math.PI * i / 24); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke(); }
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yb + 22); ctx.lineTo(x1, yb + 22); ctx.stroke();
      } else if (k === 'up') { for (j = 1; j < 7; j++) { ctx.beginPath(); ctx.moveTo(x0, yb + j * 6); ctx.lineTo(x1, yb + j * 6); ctx.stroke(); } }
      ctx.restore();
      ctx.beginPath(); for (x = x0; x <= x1; x += 1) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, bed(x)); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); for (x = x0; x <= x1; x += 2) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, lag(x)); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.4; ctx.stroke();
      /* 모래알: 언제나 하류로 */
      if (k !== 'none') { ctx.fillStyle = t.figInk; for (i = 0; i < 26; i++) { x = x0 + ((i * 47 + i * i * 13 + st.s * (18 + 34 * st.U)) % (W + 10)); ctx.beginPath(); ctx.arc(x, bed(x) - 3 - (k === 'up' || k === 'anti' ? (i * 5) % 9 : (i * 3) % 4), 1.5, 0, 6.3); ctx.fill(); } }
      ctx.restore(); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, W, y1 - y0);
      var al = 34 + 46 * st.U / 2.5; arrow(x0 + 12, y0 + 17, x0 + 12 + al, y0 + 17, t.figBlue, 3); txt(t, '물 ' + st.U.toFixed(2) + ' m/s', x0 + 20 + al, y0 + 17, t.figBlue, 'left', true);
      txt(t, '수심 ' + n(hh) + ' m', x1 - 8, y0 + 17, t.figInk, 'right');
      txt(t, NAME[k], x0 + 10, y1 - 13, t.figInk, 'left', true, t.figSoftAmber);
      if (dir) {
        var xc, m = dir === 1 ? 0.78 * L : 0, base = off + m; xc = ((base % L) + L) % L; while (xc < W * 0.3) xc += L; xc += x0;
        var yc = yb - A - 13; if (xc < x1 - 50 && xc > x0 + 50) arrow(xc - 22 * dir, yc, xc + 22 * dir, yc, t.figRed, 2.6);
        txt(t, '마루는 ' + (dir === 1 ? '하류(오른쪽)로' : '상류(왼쪽)로'), x1 - 8, y1 - 13, t.figRed, 'right', true, t.figSoftAmber);
      }
      var note = k === 'dune' ? '사구 높이는 대개 수심의 1/10~1/6: 약 ' + n(hh / 10) + '~' + n(hh / 6) + ' m' : k === 'anti' ? '파장은 약 2πU²/g = ' + n(2 * Math.PI * st.U * st.U / G) + ' m 안팎' : k === 'rip' ? '연흔: 파장 0.1~0.3 m, 높이 5 cm 미만. 수심과 거의 무관' : k === 'up' ? '모래는 쉬지 않고 흐르고 바닥은 평평하다' : k === 'low' ? '굵은 모래라 연흔이 생기지 않는다' : '바닥의 모래가 움직이지 않는다';
      txt(t, note, x0 + 2, y1 + 16, t.figInk);
      txt(t, k === 'dune' ? '수면은 바닥과 어긋난 꼴' : k === 'anti' ? '수면은 바닥과 나란한 꼴' : '크기는 실제 비율이 아니다', x0 + 2, y1 + 35, t.figMuted);

      /* 안정 도표 */
      var a0 = small ? 46 : x1 + 58, a1 = w - 10, b0 = small ? y1 + 66 : 30, b1 = h - 44;
      var X = function (p) { return a0 + (3 - p) / 3 * (a1 - a0); }, Y = function (u) { return b1 - Math.log(u / 0.1) / Math.log(25) * (b1 - b0); };
      var N = 90, uf = Math.min(2.5, 0.84 * Math.sqrt(G * hh)), COL = { none: t.figPanel, low: t.figSoftRed, rip: t.figSoftAmber, dune: t.figSoftBlue, up: t.figSoftGreen };
      function reg(col, lo, hi, p0, p1) { ctx.beginPath(); for (i = 0; i <= N; i++) { var p = p0 + (p1 - p0) * i / N; ctx[i ? 'lineTo' : 'moveTo'](X(p), Y(lo(p))); } for (i = N; i >= 0; i--) { p = p0 + (p1 - p0) * i / N; ctx.lineTo(X(p), Y(hi(p))); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var c = function (v) { return function () { return v; }; };
      reg(COL.none, c(0.1), move, 3, 0); reg(COL.up, upper, c(2.5), 3, 0); reg(COL.rip, move, upper, 3, PT); reg(COL.rip, move, ripDune, PT, PR); reg(COL.low, move, ripDune, PR, 0); reg(COL.dune, ripDune, upper, PT, 0);
      if (uf < 2.5) reg(t.figSoftViolet, function (p) { return Math.max(uf, move(p)); }, c(2.5), 3, 0);
      function ln(fn, p0, p1, col, lw) { ctx.beginPath(); for (i = 0; i <= N; i++) { var p = p0 + (p1 - p0) * i / N; ctx[i ? 'lineTo' : 'moveTo'](X(p), Y(Math.min(2.5, fn(p)))); } ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
      ln(move, 3, 0, t.figInk, 1.6); ln(ripDune, PT, 0, t.figInk, 1.6); 
      ctx.save(); ctx.beginPath(); ctx.rect(a0, Y(uf), a1 - a0, b1 - Y(uf)); ctx.clip(); ln(upper, 3, 0, t.figRed, 2.4); ctx.restore();   // 반사구 영역 안에는 긋지 않는다
      ctx.beginPath(); ctx.moveTo(X(PR), Y(move(PR))); ctx.lineTo(X(PR), Y(ripDune(PR))); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      if (uf < 2.5) { ctx.beginPath(); ctx.setLineDash([6, 4]); ctx.moveTo(a0, Y(uf)); ctx.lineTo(a1, Y(uf)); ctx.strokeStyle = t.figViolet; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(a0, b0, a1 - a0, b1 - b0);
      [0.1, 0.2, 0.5, 1, 2].forEach(function (v) { ctx.beginPath(); ctx.moveTo(a0 - 4, Y(v)); ctx.lineTo(a0, Y(v)); ctx.stroke(); txt(t, String(v), a0 - 7, Y(v), t.figInk, 'right'); });
      [3, 2, 1, 0].forEach(function (v) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(v), b1); ctx.lineTo(X(v), b1 + 4); ctx.stroke(); txt(t, String(v), X(v) + (v === 3 ? 4 : v === 0 ? -4 : 0), b1 + 14, t.figInk, 'center'); });
      txt(t, '입도 φ (오른쪽이 굵다)', (a0 + a1) / 2, b1 + 32, t.figInk, 'center');
      txt(t, '평균 유속 (m/s)', a0 - 26, b0 - 14, t.figInk, 'left');
      var P = t.figPaper;
      txt(t, '움직임 없음', X(1.9), Y(0.14), t.figInk, 'center', false, P);
      txt(t, '연흔', X(2.2), Y(0.32), t.figInk, 'center', false, P); 
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(0.3), Y(0.385)); ctx.lineTo(X(0.36), Y(0.225)); ctx.stroke();   // 영역이 좁아 이름은 아래 빈 곳에 두고 지시선으로 잇는다
      txt(t, '하부 평탄층', X(0) - 5, Y(0.2), t.figInk, 'right', false, P);
      if (uf > 0.62) txt(t, '사구', X(1.5), Y(0.66), t.figInk, 'center', false, P);
      if (uf > 1.35) txt(t, '상부 평탄층', X(2.3), Y(Math.min(1.35, uf * 0.82)), t.figInk, 'center', false, P);
      if (uf < 2.4) txt(t, '반사구', X(2.6), Math.max(b0 + 9, (Y(uf) + b0) / 2), t.figInk, 'center', false, P);
      txt(t, uf < 2.5 ? 'Fr = 0.84' : 'Fr = 0.84 는 ' + (0.84 * Math.sqrt(G * hh)).toFixed(1) + ' m/s(도표 밖)', a1 - 4, uf < 2.5 ? (Y(uf) - b0 > 22 ? Y(uf) - 11 : Y(uf) + 11) : b0 - 14, t.figViolet, 'right', false, uf < 2.5 ? P : null);
      ctx.beginPath(); ctx.arc(X(st.p), Y(st.U), 7.5, 0, 6.3); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.4; ctx.stroke();

      rF.set(NAME[k]); rR.set(fr.toFixed(2) + (fr < 0.995 ? ' (아임계 흐름)' : fr > 1.005 ? ' (초임계 흐름)' : ' (임계 부근)'));
      rG.set(dir === 1 ? '하류' : dir === -1 ? '상류로 갈 수 있다' : '마루 없음');
      rL.set({ none: '새로 쌓이지 않음', low: '평행 엽층', rip: '연흔 사층리', dune: '사층리', up: '평행 엽층', anti: '낮은 각의 휜 엽층(드묾)' }[k]);
    }
    api.onResize(draw); api.onTheme(draw); draw();
    if (!api.reduced) loop.play();
  }
});
