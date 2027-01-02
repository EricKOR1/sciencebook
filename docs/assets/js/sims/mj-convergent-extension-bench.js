/* devbio-3 ② 수렴 확장 실험대.
   세포는 늘지도 줄지도 않고(수 N 고정) 자리만 바꾼다. 세포 하나가 이웃 줄로 끼어들면 그 줄의 길이가 1 늘고 제 줄은 1 줄며,
   빈 줄은 사라져 폭 m 이 줄어든다. 넓이 N = m·L 이 그대로이므로 길이는 L = N/m 으로 커진다 — 폭이 1/k 로 줄면 길이는 k 배.
   끼어들기가 중앙–외측 축으로 치우칠수록(극성) 같은 자리 바꿈 횟수로 더 많이 좁아진다. 세포당 자리 바꿈 횟수는 1 − m/m0 보다 작을 수 없다. */
(function () {
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function makeTissue(m0, L0) {
    var cols = [], j, i, a;
    for (j = 0; j < m0; j++) { a = []; for (i = 0; i < L0; i++) a.push(j); cols.push({ c: a }); }
    return { cols: cols, zips: [] };
  }
  /* 한 번의 사건 = 세포 하나가 이웃 줄로 자리를 옮기는 것.
     극성이 있으면(확률 pol) 두 줄이 맞물려 하나로 합쳐지는 '지퍼'의 한 칸이 되고, 없으면 제자리에서 맞바꾸기만 한다. */
  function stepOnce(S, pol, rnd, floorM) {
    var cols = S.cols, zips = S.zips, m = cols.length, j, z;
    if (rnd() >= pol || m <= floorM) {
      if (m < 2) return 0;
      var j0 = Math.floor(rnd() * m), j1 = j0 + (rnd() < 0.5 ? -1 : 1);
      if (j1 < 0 || j1 >= m) j1 = j0 + (j1 < 0 ? 1 : -1);
      var a = cols[j0].c, b = cols[j1].c;
      var x = a.splice(Math.floor(rnd() * a.length), 1)[0];
      b.splice(Math.floor(rnd() * (b.length + 1)), 0, x);
      var y = b.splice(Math.floor(rnd() * b.length), 1)[0];
      a.splice(Math.floor(rnd() * (a.length + 1)), 0, y);
      return 1;
    }
    for (j = zips.length - 1; j >= 0; j--) if (zips[j].d.c.length === 0 || cols.indexOf(zips[j].d) < 0) zips.splice(j, 1);
    var K = Math.max(1, Math.round(m / 6));
    if (zips.length < K) {
      var busy = [];
      for (z = 0; z < zips.length; z++) { busy.push(zips[z].d); busy.push(zips[z].r); }
      var cand = [], best = 1e9, s;
      for (j = 0; j < m - 1; j++) {
        if (busy.indexOf(cols[j]) >= 0 || busy.indexOf(cols[j + 1]) >= 0) continue;
        s = cols[j].c.length + cols[j + 1].c.length;
        if (s < best) { best = s; cand = [j]; } else if (s === best) cand.push(j);
      }
      if (cand.length) {
        var p = cand[Math.floor(rnd() * cand.length)], mid = (m - 1) / 2;
        var dn = Math.abs(p - mid) > Math.abs(p + 1 - mid) ? p : (Math.abs(p - mid) < Math.abs(p + 1 - mid) ? p + 1 : (rnd() < 0.5 ? p : p + 1));
        zips.push({ d: cols[dn], r: cols[dn === p ? p + 1 : p] });
      }
    }
    if (!zips.length) return 0;
    var zz = zips[Math.floor(rnd() * zips.length)];
    var cell = zz.d.c.splice(Math.floor(rnd() * zz.d.c.length), 1)[0];
    zz.r.c.splice(Math.floor(rnd() * (zz.r.c.length + 1)), 0, cell);
    if (zz.d.c.length === 0) { cols.splice(cols.indexOf(zz.d), 1); zips.splice(zips.indexOf(zz), 1); }
    return 1;
  }
  var core = { mulberry32: mulberry32, makeTissue: makeTissue, stepOnce: stepOnce };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-convergent-extension-bench', {
    title: '수렴 확장 실험대',
    caption: '세포 수는 처음부터 끝까지 그대로다. 세포가 이웃 줄 사이로 끼어들기만 하는데도 조직은 좁아지고 길어진다. '
      + '넓이가 보존되므로 폭이 1/k 로 줄면 길이는 꼭 k 배가 된다. 읽기 값의 폭·길이를 곱해 보면 늘 처음 세포 수와 같다. '
      + '세포 색은 처음에 있던 줄을 나타낸다. 색이 섞여 갈수록 공간 삽입이 많이 일어난 것이다. '
      + '오른쪽 기록은 세포당 자리 바꿈 횟수(가로)에 대한 폭의 비(파랑)와 길이 배율(초록)이다. 붉은 점선은 자리 바꿈 횟수의 하한, 곧 폭의 비가 그 아래로 내려갈 수 없는 선이다. '
      + '극성을 1 가까이 두면 파란 곡선이 이 선에 가장 가까워지고, 극성을 0 으로 내리면(PCP 교란) 세포는 똑같이 바삐 자리를 바꾸는데 조직 모양은 그대로다. '
      + '다만 곡선이 이 선에 닿지는 않는다. 기본값에서 하한은 0.70 회인데 실제로는 1.2 회쯤 들고, 극성을 1 로 올려도 1.0 회 아래로는 내려가지 않는다. '
      + '세포가 한 번에 한 줄씩만 건너가고 줄 하나가 사라지려면 그 줄의 세포가 모두 옮겨 가야 하기 때문이다 — 예제 7 이 말한 ‘하한이며 실제로는 더 많다’ 가 이것이다. '
      + '그러니 이 횟수는 자리 바꿈을 어떻게 세는가에 달린 모형 값이고, 하한만이 기하에서 나온 값이다. '
      + '모양 변화 단추를 켜면 세포가 길이 방향으로 길쭉해지는 다른 방식이 더해진다. 이것은 공간 삽입과 달리 세포 배열을 바꾸지 않는다 — 색이 섞이지 않는 것으로 알 수 있다. 읽기 값의 폭·길이는 세포 수이므로, 모양 변화는 그림에만 나타난다.',
    init: function (api) {
      var T, st = { m0: 30, L0: 5, pol: 0.85, target: 9, rate: 0.5, shape: false, run: false, ar: 1 };
      var rnd, S, cols, moves = 0, N = 0, hist = [], started = false, sTg = null;
      var c = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.58; }, label: '수렴 확장하는 조직과 폭·길이 기록 그래프' });
      var ctx = c.ctx;
      var rW = api.readout('폭 × 길이 = ');
      var rN = api.readout('세포 수 = ');
      var rE = api.readout('세포당 자리 바꿈 = ');
      var rL = api.readout('길이 배율 = ');
      var rB = api.readout('하한(1 − 폭의 비) = ');

      function reset() {
        rnd = mulberry32(20261225);
        S = makeTissue(st.m0, st.L0); cols = S.cols; moves = 0; N = st.m0 * st.L0; hist = []; started = false; st.ar = 1;
        show();
      }
      api.slider({ id: 'mj-ce-m0', label: '처음 폭(세포 수)', min: 8, max: 48, step: 1, value: st.m0,
        format: function (v) { return v + ' 개'; }, onInput: function (v) { st.m0 = +v; if (st.target > v - 2) { st.target = v - 2; if (sTg) sTg.set(st.target); } reset(); } });
      api.slider({ id: 'mj-ce-l0', label: '처음 길이(세포 수)', min: 2, max: 10, step: 1, value: st.L0,
        format: function (v) { return v + ' 개'; }, onInput: function (v) { st.L0 = +v; reset(); } });
      var sPol = api.slider({ id: 'mj-ce-pol', label: '끼어들기의 극성', min: 0, max: 1, step: 0.05, value: st.pol,
        format: function (v) { return (+v).toFixed(2) + (+v === 0 ? ' (무작위)' : (+v === 1 ? ' (중앙–외측으로만)' : '')); }, onInput: function (v) { st.pol = +v; show(); } });
      api.slider({ id: 'mj-ce-rate', label: '끼어들기 확률(빠르기)', min: 0.1, max: 1, step: 0.05, value: st.rate,
        format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { st.rate = +v; show(); } });
      sTg = api.slider({ id: 'mj-ce-tg', label: '여기까지 좁아지면 멈춤', min: 2, max: 20, step: 1, value: st.target,
        format: function (v) { return '폭 ' + v + ' 개'; }, onInput: function (v) { st.target = +v; show(); } });
      var g1 = api.group();
      var bRun = api.button('시작', function (b) {
        st.run = !st.run; b.textContent = st.run ? '멈춤' : '이어서';
        if (st.run) loop.play(); else loop.pause();
      }, { parent: g1, primary: true });
      api.button('처음부터', function () { st.run = false; bRun.textContent = '시작'; loop.pause(); reset(); }, { parent: g1 });
      var bShape = api.button('세포 모양도 변함', function (b) {
        st.shape = !st.shape; b.setAttribute('aria-pressed', st.shape ? 'true' : 'false'); if (!st.shape) st.ar = 1; show();
      }, { parent: g1, toggle: true, pressed: false });
      api.button('극성 없애기(PCP 교란)', function () { st.pol = 0; sPol.set(0); show(); }, { parent: g1 });

      function width() { return cols.length; }
      function lengthAvg() { return N / cols.length; }

      var PAL = ['figBlue', 'figGreen', 'figAmber', 'figViolet', 'figTeal', 'figRed'];
      function colOf(k) { return T[PAL[k % 6]]; }

      function drawTissue(x0, y0, w, h) {
        var m = cols.length, L = N / m, ar = st.ar, Lmax = 0, jj;
        for (jj = 0; jj < m; jj++) if (cols[jj].c.length > Lmax) Lmax = cols[jj].c.length;
        var s0 = Math.min((w - 60) / st.m0, (h - 60) / Math.max(st.L0, 3));
        var cw = s0 / Math.sqrt(ar), ch = s0 * Math.sqrt(ar);
        var sc = Math.min(1, (w - 60) / (m * cw), (h - 116) / (Lmax * ch + 2));
        cw *= sc; ch *= sc;
        var cx = x0 + w / 2, cy = y0 + 44 + (h - 72) / 2;
        ctx.save();
        // 처음 테두리
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.strokeRect(cx - st.m0 * s0 * sc / 2, cy - st.L0 * s0 * sc / 2, st.m0 * s0 * sc, st.L0 * s0 * sc);
        ctx.setLineDash([]);
        var x = cx - m * cw / 2;
        for (var j = 0; j < m; j++) {
          var col = cols[j].c, y = cy - col.length * ch / 2;
          for (var i = 0; i < col.length; i++) {
            ctx.fillStyle = colOf(col[i]);
            ctx.globalAlpha = 0.75;
            ctx.fillRect(x + 0.4, y + 0.4, cw - 0.8, ch - 0.8);
            ctx.globalAlpha = 1;
            if (cw > 4) { ctx.strokeStyle = T.figPaper; ctx.lineWidth = 0.8; ctx.strokeRect(x + 0.4, y + 0.4, cw - 0.8, ch - 0.8); }
            y += ch;
          }
          x += cw;
        }
        // 축 이름
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('← 중앙–외측(수렴) →', cx, y0 + h - 8);
        ctx.save(); ctx.translate(x0 + 12, cy); ctx.rotate(-Math.PI / 2);
        ctx.fillText('앞–뒤(확장)', 0, 0); ctx.restore();
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody;
        ctx.fillText('폭 ' + m + ' × 길이 ' + (N / m).toFixed(1) + ' = 세포 ' + N + ' 개', cx, y0 + 16);
        if (!started) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.fillText('\u2018시작\u2019 을 누르면 세포가 끼어들기 시작한다', cx, y0 + 34); }
        else if (m <= st.target) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('목표 폭에 닿았다 — 멈춤', cx, y0 + 34); }
        ctx.restore();
      }

      function drawGraph(x0, y0, w, h) {
        var XL = x0 + 40, XR = x0 + w - 42, YT = y0 + 26, YB = y0 + h - 30;
        var mx = hist.length ? hist[hist.length - 1][0] : 0;
        var xmax = 1.5, ymax = 1;
        while (xmax < mx * 1.15) xmax *= 2;
        ctx.save();
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, w, h);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('기록 — 자리 바꿈이 쌓이면 폭과 길이가 어떻게 되는가', x0 + 8, y0 + 16);
        function PX(v) { return XL + (XR - XL) * Math.min(1, v / xmax); }
        function PY(v) { return YB - (YB - YT) * Math.min(1, v / ymax); }
        function PY2(v) { return YB - (YB - YT) * Math.min(1, (v - 1) / 4); }
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        for (var k = 0; k <= 4; k++) {
          var yy = PY(k / 4);
          ctx.beginPath(); ctx.moveTo(XL, yy); ctx.lineTo(XR, yy); ctx.stroke();
          ctx.textAlign = 'right'; ctx.fillText((k / 4).toFixed(2), XL - 4, yy + 4);
        }
        ctx.textAlign = 'center';
        for (k = 0; k <= 6; k++) { var xv = xmax * k / 6, xx = PX(xv); ctx.fillText(xv >= 10 ? xv.toFixed(0) : xv.toFixed(1), xx, YB + 14); }
        ctx.fillText('세포당 자리 바꿈 횟수', (XL + XR) / 2, YB + 26);
        // 하한선: 폭의 비 = 1 − 자리 바꿈
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(PX(0), PY(1)); ctx.lineTo(PX(1), PY(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody;
        for (k = 1; k <= 5; k++) ctx.fillText(k + '배', XR + 6, PY2(k) + 4);
        // 기록
        var i;
        if (hist.length > 1) {
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
          for (i = 0; i < hist.length; i++) { var p = hist[i]; if (i === 0) ctx.moveTo(PX(p[0]), PY(p[1])); else ctx.lineTo(PX(p[0]), PY(p[1])); }
          ctx.stroke();
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.beginPath();
          for (i = 0; i < hist.length; i++) { var q = hist[i]; if (i === 0) ctx.moveTo(PX(q[0]), PY2(q[2])); else ctx.lineTo(PX(q[0]), PY2(q[2])); }
          ctx.stroke();
        }
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
        var leg = [[T.figBlue, '폭의 비 m/m0', 0], [T.figGreen, '길이 배율 L/L0 (오른쪽 눈금)', 0], [T.figRed, '하한 1 − m/m0 (예제 7)', 1]];
        for (k = 0; k < 3; k++) {
          var ly = YT + 10 + k * 18, lw = ctx.measureText(leg[k][1]).width;
          ctx.fillStyle = leg[k][0]; ctx.fillText(leg[k][1], XR - 8, ly + 4);
          ctx.strokeStyle = leg[k][0]; ctx.lineWidth = 2; if (leg[k][2]) ctx.setLineDash([5, 3]);
          ctx.beginPath(); ctx.moveTo(XR - 14 - lw - 20, ly); ctx.lineTo(XR - 14 - lw, ly); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.textAlign = 'left';
        ctx.restore();
      }

      function show() {
        T = api.tokens();
        var w = c.w, h = c.h;
        ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
        if (w >= 560) { drawTissue(0, 0, w * 0.46, h); drawGraph(w * 0.47, 6, w * 0.53 - 8, h - 12); }
        else { drawTissue(0, 0, w, h * 0.52); drawGraph(2, h * 0.54, w - 4, h * 0.45); }
        var m = cols.length, L = N / m, ex = moves / N;
        rW.set(m + ' × ' + L.toFixed(1));
        rN.set(N + ' 개 (그대로)');
        rE.set(ex.toFixed(2) + ' 회');
        rL.set((L / st.L0).toFixed(2) + ' 배');
        rB.set((1 - m / st.m0).toFixed(2) + ' 회');
      }
      var loop = api.loop(function (dt) {
        if (!st.run) return;
        started = true;
        var k, tries = Math.min(900, Math.round(st.rate * 4 * N * dt));
        for (k = 0; k < tries; k++) moves += stepOnce(S, st.pol, rnd, st.target);
        if (st.shape && st.ar < 1.8) st.ar = Math.min(1.8, st.ar + dt * 0.3);
        if (cols.length <= st.target && (!st.shape || st.ar >= 1.8)) { st.run = false; bRun.textContent = '이어서'; loop.pause(); }
        hist.push([moves / N, cols.length / st.m0, (N / cols.length) / st.L0]);
        if (hist.length > 900) hist = hist.filter(function (_, i) { return i % 2 === 0; });
        show();
      });
      api.onResize(show);
      reset();
    }
  });
})();
