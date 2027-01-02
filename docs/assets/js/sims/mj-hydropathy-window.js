/* 생화학 5: 소수성 도표의 창 크기 — 카이트–둘리틀 척도의 이동 평균, 문턱을 넘는 구간의 길이와 막 관통 나선(약 20잔기) 판정 */
Sims.register('mj-hydropathy-window', {
  title: '소수성 도표 — 창 크기와 문턱 바꾸기',
  caption: '카이트–둘리틀 척도(I 4.5 … R −4.5)로 창 크기 w의 이동 평균을 가운데 잔기에 찍었다. ' +
    '‘고른 창’은 예제 11 과 같은 방식이다: 창 하나(w 잔기)의 평균이 문턱을 넘으면 그 w 잔기를 막 관통 구간 후보로 읽는다(예제 11: 창 19, 11–29번 19잔기 평균 2.01 → 후보, 1–19번 평균 0.13 → 아님). ‘창 위치’ 슬라이더로 창을 옮긴다. ' +
    '음영(17~27잔기면 노랑, 아니면 파랑)과 그 위의 숫자는 이와 다른 값인 ‘문턱을 넘는 창들이 덮는 범위’이다. 문턱을 넘는 창을 모두 겹쳐 합친 범위라 실제 소수성 구간보다 양 끝이 몇 잔기씩 넓게 나온다(예제 11: 8–31번, 24잔기). ' +
    '이 범위가 17~27잔기이면 막 관통 나선(3.0 nm ÷ 0.15 nm/잔기 ≈ 20잔기) 하나의 후보, 더 짧으면 너무 짧음, 더 길면 나선 두 개가 붙었을 가능성으로 표시한다. 수송체·β 통 서열은 설명을 위해 만든 가상 서열이고, 수용성 단백질은 달걀흰자 라이소자임(129잔기)이다.',
  init: function (api) {
    var KD = { I: 4.5, V: 4.2, L: 3.8, F: 2.8, C: 2.5, M: 1.9, A: 1.8, G: -0.4, T: -0.7, S: -0.8, W: -0.9, Y: -1.3, P: -1.6, H: -3.2, E: -3.5, Q: -3.5, D: -3.5, N: -3.5, K: -3.9, R: -4.5 };
    var SEQ = {
      ex11: { name: '예제 11 (40잔기)', s: 'MNDESPEGQSLIVFLGTAMLASVLWIAGYFLKRKNDTQPG' },
      tm7: { name: '가상 수송체 (막 관통 나선 7개)', s: 'MSKNEDRPTQLIAVFGLAVSLLGWVIAFLKRYDNGSPEQTVLLAGFIAVMLSLFTAIVGDPNRKSEGTQALFVWLGIVAAMIGSLLVFRKHDQNGTSPEIVLAFSVLGLAAVIWTMFLNDYKRPESGTQGFLAVLIASLVFVAMLGIYKEDRSNPTGQYWLVAAIFSLGVLMLAFVIATRDNKGEPSQLVGAFILSAVMLWLVGAIFKRNEDSQ' },
      lyso: { name: '수용성 단백질 (라이소자임)', s: 'KVFGRCELAAAMKRHGLDNYRGYSLGNWVCAAKFESNFNTQATNRNTDGSTDYGILQINSRWWCNDGRTPGSRNLCNIPCSALLSSDITASVNCAKKIVSDGNGMNAWVAWRNRCKGTDVQAWIRGCRL' },
      beta: { name: 'β 통 가닥 (번갈아 나옴, 가상)', s: 'GSDYKVTLRVEANGDTYRVSAELKYTGNDQKFEVALRYSPDGKLTVEAKVNYDGSRWEVKVGLRYEFNDGKTVYAEVRLTQDGNYKFSAEVTYRGDS' },
    };
    var st = { key: 'ex11', w: 19, th: 1.6, pos: 20 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.5; }, label: '소수성 도표: 이동 평균 곡선, 문턱선, 문턱을 넘는 구간' });
    var ctx = cv.ctx;
    var gs = api.group();
    var btns = {};
    Object.keys(SEQ).forEach(function (k) {
      btns[k] = api.button(SEQ[k].name, function () { setSeq(k); }, { toggle: true, pressed: k === st.key, parent: gs });
    });
    var sW = api.slider({ id: 'mj-hydropathy-window-w', label: '창 크기 w', min: 3, max: 25, step: 2, value: st.w,
      format: function (v) { return v.toFixed(0) + '잔기'; }, onInput: function (v) { st.w = v; clampPos(); draw(); } });
    api.slider({ id: 'mj-hydropathy-window-th', label: '문턱', min: 0, max: 3, step: 0.1, value: st.th,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.th = v; draw(); } });
    var sP = api.slider({ id: 'mj-hydropathy-window-pos', label: '창 위치(가운데 잔기)', min: 10, max: 31, step: 1, value: st.pos,
      format: function (v) { return v.toFixed(0) + '번'; }, onInput: function (v) { st.pos = v; draw(); } });
    var rWin = api.readout('고른 창  '), rSeg = api.readout('문턱을 넘는 창들이 덮는 범위  ');
    function seq() { return SEQ[st.key].s; }
    function clampPos() {
      var n = seq().length, h = (st.w - 1) / 2;
      sP.input.min = h + 1; sP.input.max = n - h;
      if (st.pos < h + 1) st.pos = h + 1;
      if (st.pos > n - h) st.pos = n - h;
      sP.input.value = st.pos; sP.set(st.pos);
    }
    function setSeq(k) {
      st.key = k;
      Object.keys(btns).forEach(function (q) { btns[q].setAttribute('aria-pressed', String(q === k)); });
      st.pos = k === 'ex11' ? 20 : Math.round(seq().length / 2);
      clampPos(); draw();
    }
    function smooth() {
      var s = seq(), n = s.length, h = (st.w - 1) / 2, out = [];
      for (var c = h; c < n - h; c++) {
        var sum = 0; for (var j = c - h; j <= c + h; j++) sum += KD[s.charAt(j)];
        out.push([c + 1, sum / st.w]);   // 1부터 센 가운데 잔기 번호
      }
      return out;
    }
    function segments(sm) {
      var h = (st.w - 1) / 2, segs = [];
      sm.forEach(function (p) {
        if (p[1] > st.th) {
          var a = p[0] - h, b = p[0] + h, last = segs[segs.length - 1];
          if (last && a <= last[1] + 1) last[1] = Math.max(last[1], b); else segs.push([a, b]);
        }
      });
      return segs;
    }
    function verdict(L) { return L < 17 ? '너무 짧음' : (L <= 27 ? '막 관통 나선 후보' : '나선 둘이 붙었을 수도'); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var s = seq(), n = s.length, sm = smooth(), segs = segments(sm);
      var L = 48, R = w - 14, Tp = 18, B = narrow ? h * 0.62 : h - 80;
      var YMIN = -4.5, YMAX = 4.5;
      var X = function (i) { return L + (i - 0.5) / n * (R - L); };
      var Y = function (v) { return B - (v - YMIN) / (YMAX - YMIN) * (B - Tp); };
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle';
      // 구간 음영
      segs.forEach(function (g) {
        var L2 = g[1] - g[0] + 1, ok = L2 >= 17 && L2 <= 27;
        ctx.fillStyle = ok ? T.figSoftAmber : T.figSoftBlue;
        ctx.fillRect(X(g[0]) - (R - L) / n / 2, Tp, (g[1] - g[0] + 1) * (R - L) / n, B - Tp);
      });
      // 격자
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var v = -4; v <= 4; v += 2) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke(); ctx.fillText(String(v).replace('-', '−'), L - 6, Y(v)); }
      var step = n > 150 ? 50 : (n > 60 ? 20 : 10);
      ctx.textAlign = 'center';
      for (var i = step; i <= n; i += step) { ctx.beginPath(); ctx.moveTo(X(i), Tp); ctx.lineTo(X(i), B); ctx.stroke(); ctx.fillText(String(i), X(i), B + 12); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('잔기 번호 (창의 가운데)', (L + R) / 2, B + 28);
      ctx.save(); ctx.translate(13, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('평균 소수성 (KD)', 0, 0); ctx.restore();
      // 고른 창
      var hh = (st.w - 1) / 2, a = st.pos - hh, b = st.pos + hh, mean = 0;
      for (var j = a; j <= b; j++) mean += KD[s.charAt(j - 1)];
      mean /= st.w;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
      ctx.strokeRect(X(a) - (R - L) / n / 2, Y(mean) - 5, (b - a + 1) * (R - L) / n, 10); ctx.setLineDash([]);
      ctx.font = '600 11px ' + T.fontBody; ctx.fillStyle = T.figViolet; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var wlab = '고른 창 ' + st.w + '잔기, 평균 ' + mean.toFixed(2).replace('-', '−');
      var wy = Y(mean) - 15 > Tp + 26 ? Y(mean) - 15 : Y(mean) + 15;   // 창 상자 위(자리가 없으면 아래)
      var wx = Math.min(Math.max((X(a) + X(b)) / 2, L + 70), R - 70);
      ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPanel || T.figPaper; ctx.strokeText(wlab, wx, wy); ctx.fillText(wlab, wx, wy);
      // 곡선
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      sm.forEach(function (p, k) { var x = X(p[0]), y = Y(p[1]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      // 문턱
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([7, 4]);
      ctx.beginPath(); ctx.moveTo(L, Y(st.th)); ctx.lineTo(R, Y(st.th)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText('문턱 ' + st.th.toFixed(1), R - 6, Y(st.th) - 9);
      // 구간 길이 이름표
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      segs.forEach(function (g, k) {
        var L2 = g[1] - g[0] + 1, ok = L2 >= 17 && L2 <= 27;
        ctx.fillStyle = ok ? T.figAmber : T.figMuted;
        ctx.fillText(String(L2), (X(g[0]) + X(g[1])) / 2, Tp + 10 + (k % 2) * 14);
      });
      // 서열 띠
      var sy = narrow ? B + 50 : B + 44, sh = 12;
      for (var q = 1; q <= n; q++) {
        var kv = KD[s.charAt(q - 1)], t = Math.min(1, Math.abs(kv) / 4.5);
        ctx.globalAlpha = 0.25 + 0.75 * t;
        ctx.fillStyle = kv > 0 ? T.figAmber : T.figBlue;
        ctx.fillRect(X(q) - (R - L) / n / 2, sy, (R - L) / n + 0.3, sh);
      }
      ctx.globalAlpha = 1;
      if ((R - L) / n >= 9) {
        ctx.font = '10px ' + T.fontMono; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        for (var q2 = 1; q2 <= n; q2++) ctx.fillText(s.charAt(q2 - 1), X(q2), sy + sh / 2 + 0.5);
      }
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('서열 (노랑 소수성, 파랑 친수성)', L, sy + sh + 12);
      if (narrow) {
        var yy = sy + sh + 34;
        ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figMuted; ctx.fillText('문턱을 넘는 창들이 덮는 범위(음영):', L, yy);
        if (!segs.length) { ctx.fillText('문턱을 넘는 창 없음', L, yy + 17); }
        segs.slice(0, 8).forEach(function (g, k) {
          var L2 = g[1] - g[0] + 1;
          ctx.fillStyle = L2 >= 17 && L2 <= 27 ? T.figAmber : T.figMuted;
          ctx.fillText(g[0] + '–' + g[1] + '번 ' + L2 + '잔기: ' + verdict(L2), L + (k % 2) * (w - L) / 2, yy + 17 + Math.floor(k / 2) * 17);
        });
      }
      // 읽기
      var good = segs.filter(function (g) { var L2 = g[1] - g[0] + 1; return L2 >= 17 && L2 <= 27; }).length;
      rSeg.set(segs.length ? segs.length + '개 (나선 후보 ' + good + '개): ' + segs.slice(0, 4).map(function (g) { var L2 = g[1] - g[0] + 1; return g[0] + '–' + g[1] + '번 (' + L2 + '잔기)'; }).join(', ') + (segs.length > 4 ? ' …' : '') : '없음');
      rWin.set(a + '–' + b + '번(' + st.w + '잔기), 평균 ' + mean.toFixed(2).replace('-', '−') +
        (mean <= st.th ? ' ≤ 문턱 ' + st.th.toFixed(1) + ' → 후보 아님' :
          (st.w >= 17 && st.w <= 23 ? ' > 문턱 ' + st.th.toFixed(1) + ' → 막 관통 나선 후보' : ' > 문턱 ' + st.th.toFixed(1) + ' (창이 나선 길이 약 20잔기와 달라 판정에 쓰지 않음)')));
    }
    clampPos();
    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
