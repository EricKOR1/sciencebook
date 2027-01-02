/* 진화생물학 4 계통 추론(④ 최대 절약법 Ⅰ): 절약법 나무 세기 실험대 — 형질 행렬을 직접 고쳐 세 후보 나무의 자리별 변화 횟수와 총 길이, CI·RI 를 바로 본다 */
Sims.register('mj-parsimony-tree-length', {
  title: '절약법 나무 세기 실험대 — 행렬을 고치면 나무의 길이가 바뀐다',
  caption: '형질 행렬의 칸을 눌러 염기를 바꿔 보자(바깥군 O 줄은 고정되어 있다). 오른쪽 세 후보 나무의 자리별 변화 횟수가 피치 규칙으로 바로 다시 계산되고, 아래 세 줄에서 자리마다 어느 나무를 지지하는지가 보인다. ' +
    '두 상태가 각각 두 분류군 이상에 나타나는 자리(절약 정보 자리)만 나무의 순위를 바꾸고, 한 분류군에만 있는 새 상태(자기 파생 형질)는 세 나무에서 모두 같은 횟수여서 순위에 영향이 없다 — 「정보 자리만 보기」로 확인해 보자. ' +
    'CI = m/s 는 자료가 요구하는 최소 변화 수를 고른 나무의 길이로 나눈 값이고, RI = (g − s)/(g − m) 에서 g 는 모든 잎이 한 마디에 붙은 별 모양 나무의 길이다. ' +
    '가정: 염기 네 상태가 모두 같은 비용(1)으로 서로 바뀌고, 자리끼리 독립이며, 바깥군 O 가 뿌리 쪽에 붙어 있다고 본다. 「무작위 채우기」의 난수는 씨앗이 고정되어 있어 같은 횟수를 누르면 같은 행렬이 나온다.',
  init: function (api) {
    var TAXA = ['O', 'A', 'B', 'C', 'D'];
    var BASES = ['A', 'G', 'C', 'T'];
    var PAIRS = [[['A', 'B'], ['C', 'D']], [['A', 'C'], ['B', 'D']], [['A', 'D'], ['B', 'C']]];
    var TNAME = ['T1', 'T2', 'T3'];

    /* 첫 화면은 예제 4 의 자료가 아니다(답 11·13·12 가 그대로 보이지 않게 한다) */
    var DEFAULT = ['AAAAA', 'CCCCC', 'GGTGT', 'TTCTC', 'AGAGA', 'CACAC', 'TTTCC', 'GAGGA', 'AACCA', 'CCCCC'];
    var EX4 = ['AAAAA', 'GGGGG', 'CCCCT', 'TTTCC', 'AGGAA', 'CCCTT', 'GGAGA', 'TCTTC', 'AACCA', 'GGGTG'];

    var st = { n: 10, cols: [], onlyInfo: false, seed: 20260101, hit: [] };

    function setCols(src) {
      st.cols = src.map(function (c) { return c.split(''); });
      st.n = st.cols.length;
    }
    setCols(DEFAULT);

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.45 : 0.66; },
      label: '위: 바깥군 O 와 내군 A~D 의 형질 행렬과, 세 후보 나무의 자리별 변화 횟수. 아래: 세 후보 나무와 각 나무의 길이'
    });
    var ctx = cv.ctx;
    var r1 = api.readout('(O,((A,B),(C,D))) 의 길이 ');
    var r2 = api.readout('(O,((A,C),(B,D))) 의 길이 ');
    var r3 = api.readout('(O,((A,D),(B,C))) 의 길이 ');
    var rCI = api.readout('CI ');
    var rRI = api.readout('RI ');
    var rMsg = api.readout('판정 ');

    var g1 = api.group();
    api.slider({
      parent: g1, id: 'mj-parsimony-tree-length-n', label: '자리 수', min: 6, max: 30, step: 1, value: st.n,
      format: function (v) { return v.toFixed(0); },
      onInput: function (v) {
        v = Math.round(v);
        while (st.cols.length < v) st.cols.push(randCol());
        while (st.cols.length > v) st.cols.pop();
        st.n = v; draw();
      }
    });
    var g2 = api.group();
    api.button('무작위 채우기', function () {
      for (var j = 0; j < st.n; j++) st.cols[j] = randCol();
      draw();
    }, { parent: g2 });
    api.button('예제 4 의 정렬', function () {
      setCols(EX4);
      var el = document.getElementById('mj-parsimony-tree-length-n');
      if (el) { el.value = 10; el.dispatchEvent(new Event('input', { bubbles: true })); }
      draw();
    }, { parent: g2 });
    var bInfo = api.button('정보 자리만 보기', function (b) {
      st.onlyInfo = !st.onlyInfo;
      b.setAttribute('aria-pressed', st.onlyInfo ? 'true' : 'false');
      draw();
    }, { parent: g2, toggle: true });
    api.button('처음으로', function () {
      setCols(DEFAULT); st.onlyInfo = false; st.seed = 20260101;
      bInfo.setAttribute('aria-pressed', 'false');
      var el = document.getElementById('mj-parsimony-tree-length-n');
      if (el) { el.value = 10; el.dispatchEvent(new Event('input', { bubbles: true })); }
      draw();
    }, { parent: g2 });

    function rnd() { st.seed = (st.seed * 48271) % 2147483647; return st.seed / 2147483647; }
    function randCol() {
      var c = [];
      for (var i = 0; i < 5; i++) c.push(BASES[Math.floor(rnd() * 4) % 4]);
      return c;
    }

    /* ── 피치 규칙 ── */
    function fitch(pairs, col) {
      var idx = {}; TAXA.forEach(function (t, i) { idx[t] = i; });
      var n = 0;
      function leaf(t) { var s = {}; s[col[idx[t]]] = 1; return s; }
      function join(a, b) {
        var inter = {}, uni = {}, k, any = false;
        for (k in a) { uni[k] = 1; if (b[k]) { inter[k] = 1; any = true; } }
        for (k in b) uni[k] = 1;
        if (any) return inter;
        n++; return uni;
      }
      var left = join(leaf(pairs[0][0]), leaf(pairs[0][1]));
      var right = join(leaf(pairs[1][0]), leaf(pairs[1][1]));
      var inner = join(left, right);
      join(leaf('O'), inner);
      return n;
    }
    function infoSite(col) {
      var c = {}, i, k, two = 0;
      for (i = 0; i < 5; i++) c[col[i]] = (c[col[i]] || 0) + 1;
      for (k in c) if (c[k] >= 2) two++;
      return two >= 2;
    }
    function stats() {
      var per = [[], [], []], tot = [0, 0, 0], m = 0, g = 0, j, t;
      for (j = 0; j < st.n; j++) {
        var col = st.cols[j], c = {}, k, mx = 0, dist = 0;
        for (var i = 0; i < 5; i++) c[col[i]] = (c[col[i]] || 0) + 1;
        for (k in c) { dist++; if (c[k] > mx) mx = c[k]; }
        m += dist - 1; g += 5 - mx;
        for (t = 0; t < 3; t++) { var L = fitch(PAIRS[t], col); per[t].push(L); tot[t] += L; }
      }
      return { per: per, tot: tot, m: m, g: g };
    }

    /* ── 칸 누르기 ── */
    cv.canvas.style.cursor = 'pointer';
    cv.canvas.addEventListener('click', function (e) {
      var r = cv.canvas.getBoundingClientRect();
      var x = (e.clientX - r.left) * cv.w / r.width, y = (e.clientY - r.top) * cv.h / r.height;
      for (var i = 0; i < st.hit.length; i++) {
        var h = st.hit[i];
        if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
          var cur = BASES.indexOf(st.cols[h.j][h.row]);
          st.cols[h.j][h.row] = BASES[(cur + 1) % 4];
          draw();
          return;
        }
      }
    });

    function tree(T, x, y, w, h, pairs, label, best, col) {
      var names = [pairs[0][0], pairs[0][1], pairs[1][0], pairs[1][1]];
      var ys = [y + h * 0.10, y + h * 0.30, y + h * 0.52, y + h * 0.72];
      var yO = y + h * 0.92;
      var xr = x + 6, x1 = x + w * 0.34, x2 = x + w * 0.56, xt = x + w * 0.74;
      ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xr, (ys[0] + yO) / 2); ctx.lineTo(xr, yO); ctx.lineTo(xt, yO);         // O
      ctx.moveTo(xr, (ys[0] + yO) / 2); ctx.lineTo(xr, (ys[0] + ys[3]) / 2);
      ctx.lineTo(x1, (ys[0] + ys[3]) / 2);
      ctx.moveTo(x1, (ys[0] + ys[1]) / 2); ctx.lineTo(x1, (ys[2] + ys[3]) / 2);
      ctx.moveTo(x1, (ys[0] + ys[1]) / 2); ctx.lineTo(x2, (ys[0] + ys[1]) / 2);
      ctx.moveTo(x1, (ys[2] + ys[3]) / 2); ctx.lineTo(x2, (ys[2] + ys[3]) / 2);
      ctx.moveTo(x2, ys[0]); ctx.lineTo(x2, ys[1]);
      ctx.moveTo(x2, ys[2]); ctx.lineTo(x2, ys[3]);
      for (var i = 0; i < 4; i++) { ctx.moveTo(x2, ys[i]); ctx.lineTo(xt, ys[i]); }
      ctx.stroke();
      ctx.fillStyle = col; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      for (i = 0; i < 4; i++) ctx.fillText(names[i], xt + 4, ys[i] + 4);
      ctx.fillText('O', xt + 4, yO + 4);
      ctx.font = (best ? 'bold ' : '') + (w < 150 ? 10 : 12) + 'px ' + T.fontBody;
      ctx.textAlign = 'center';
      ctx.fillText(label, x + w * 0.46, y + h + 14);
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var S = stats();
      var show = [];
      for (var j = 0; j < st.n; j++) if (!st.onlyInfo || infoSite(st.cols[j])) show.push(j);
      if (!show.length) show = [0];
      var best = Math.min(S.tot[0], S.tot[1], S.tot[2]);
      var winners = [];
      for (var t = 0; t < 3; t++) if (S.tot[t] === best) winners.push(TNAME[t]);

      /* 행렬 */
      var left = 40, right = W - 10;
      var cw = Math.min(24, (right - left) / show.length);
      var rh = Math.min(19, Math.max(13, H * 0.045));
      var y0 = 30;
      st.hit = [];
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillStyle = T.figInk;
      ctx.textAlign = 'left';
      ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('형질 행렬 — 칸을 눌러 염기를 바꾼다 (O 줄은 고정)', 10, 16);
      ctx.textAlign = 'center'; ctx.font = '10px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      for (var k = 0; k < show.length; k++) {
        if (cw < 13 && (show[k] + 1) % 5 !== 0) continue;   /* 칸이 좁으면 번호가 겹치므로 5 의 배수만 */
        ctx.fillText(String(show[k] + 1), left + cw * k + cw / 2, y0 - 4);
      }
      for (var i = 0; i < 5; i++) {
        ctx.textAlign = 'right'; ctx.font = 'bold 12px ' + T.fontBody;
        ctx.fillStyle = i === 0 ? T.figAmber : T.figInk;
        ctx.fillText(TAXA[i], left - 6, y0 + rh * i + rh * 0.72);
        for (k = 0; k < show.length; k++) {
          var jj = show[k];
          var x = left + cw * k, y = y0 + rh * i;
          var inf = infoSite(st.cols[jj]);
          ctx.fillStyle = i === 0 ? T.figPanel : (inf ? T.figSoftAmber : T.figPanel);
          ctx.fillRect(x, y, cw, rh);
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.strokeRect(x, y, cw, rh);
          ctx.fillStyle = i === 0 ? T.figMuted : T.figInk;
          ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText(st.cols[jj][i], x + cw / 2, y + rh * 0.74);
          if (i > 0) st.hit.push({ x: x, y: y, w: cw, h: rh, j: jj, row: i });
        }
      }
      /* 자리별 변화 횟수 */
      var y1 = y0 + rh * 5 + 14;
      ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('자리별 변화 횟수 (가장 작은 칸이 그 자리가 지지하는 나무)', 10, y1 - 4);
      var COL = [T.figBlue, T.figGreen, T.figViolet];
      for (t = 0; t < 3; t++) {
        ctx.textAlign = 'right'; ctx.font = 'bold 11px ' + T.fontBody; ctx.fillStyle = COL[t];
        ctx.fillText(TNAME[t], left - 6, y1 + rh * t + rh * 0.72);
        for (k = 0; k < show.length; k++) {
          var j2 = show[k], v = S.per[t][j2];
          var mn = Math.min(S.per[0][j2], S.per[1][j2], S.per[2][j2]);
          var uniq = (S.per[0][j2] === mn ? 1 : 0) + (S.per[1][j2] === mn ? 1 : 0) + (S.per[2][j2] === mn ? 1 : 0);
          var x2 = left + cw * k, y2 = y1 + rh * t;
          ctx.fillStyle = (v === mn && uniq === 1) ? T.figSoftGreen : T.figPanel;
          ctx.fillRect(x2, y2, cw, rh);
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.strokeRect(x2, y2, cw, rh);
          ctx.fillStyle = (v === mn && uniq === 1) ? T.figGreen : T.figMuted;
          ctx.font = ((v === mn && uniq === 1) ? 'bold ' : '') + '11px ' + T.fontBody;
          ctx.textAlign = 'center';
          ctx.fillText(String(v), x2 + cw / 2, y2 + rh * 0.74);
        }
      }

      /* 세 나무 */
      var ty = y1 + rh * 3 + 24;
      var th = H - ty - 26;
      var tw = (W - 30) / 3;
      for (t = 0; t < 3; t++) {
        var isBest = S.tot[t] === best;
        tree(T, 12 + tw * t, ty, tw - 10, th, PAIRS[t],
             TNAME[t] + ' 길이 ' + S.tot[t] + (isBest ? (winners.length > 1 ? ' (동점)' : ' ← 가장 짧다') : ''),
             isBest, isBest ? COL[t] : T.figMuted);
      }

      var s = best;
      r1.set(S.tot[0] + ' 회'); r2.set(S.tot[1] + ' 회'); r3.set(S.tot[2] + ' 회');
      rCI.set(s > 0 ? (S.m / s).toFixed(3) : '—');
      rRI.set((S.g - S.m) > 0 ? ((S.g - s) / (S.g - S.m)).toFixed(3) : '—');
      rMsg.set(winners.length > 1
        ? '동점 (' + winners.join(', ') + ') — 합의 나무가 필요하다'
        : winners[0] + ' 가 최대 절약 나무');
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
