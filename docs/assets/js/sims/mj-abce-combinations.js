/* 발생생물학 8 ⑨: ABC(E) 모형 조합판 — 바퀴마다 네 기능을 켜고 끄면 기관이 결정되는 조합 논리 */
Sims.register('mj-abce-combinations', {
  title: 'ABC(E) 모형 조합판',
  caption: '바퀴(1~4)마다 A·B·C·E 네 기능을 켜고 꺼 보면서 기관이 어떻게 정해지는지 본다. 규칙은 넷뿐이다 — A 만이면 꽃받침, ' +
    'A+B 면 꽃잎, B+C 면 수술, C 만이면 심피이고, 어느 조합이든 E 가 함께 있어야 한다. ' +
    '“A–C 배척”을 켜 두면 한 바퀴에서 A 와 C 가 함께 켜지지 않는다(한쪽을 켜면 다른 쪽이 꺼진다). 꺼 보면 모형이 예측하지 않는 ' +
    '조합이 만들어지고 경고가 붙는다. E 를 모두 끄면 네 바퀴가 다 잎 같은 기관이 된다 — 이것이 E 기능을 모형에 넣게 만든 자료다. ' +
    '“C 의 끝맺음”을 끄거나 4 바퀴에서 C 가 빠지면 분열 조직이 끝나지 않아 바퀴가 되풀이된다. ' +
    '“여덟 조합 표”는 A·B·C 의 모든 켜짐·꺼짐 조합을 한꺼번에 보여 준다. 기관 그림은 모식이며 크기 비는 실제와 다르다.',
  init: function (api) {
    var WN = ['A', 'B', 'C', 'E'];
    var WT = { A: [1, 1, 0, 0], B: [0, 1, 1, 0], C: [0, 0, 1, 1], E: [1, 1, 1, 1] };
    var st = { on: {}, excl: true, term: true, table: false };
    function setWT() { WN.forEach(function (k) { st.on[k] = WT[k].slice(); }); }
    setWT();

    function organ(a, b, c, e) {
      if (!e) return { nm: '잎 같은 기관', ic: 'leaf', warn: false };
      if (a && c) return { nm: '금지 조합', full: '모형이 예측하지 않음', ic: 'bad', warn: true };
      if (!a && !b && !c) return { nm: '잎 같은 기관', ic: 'leaf', warn: false };
      if (a && !b && !c) return { nm: '꽃받침', ic: 'sepal', warn: false };
      if (a && b && !c) return { nm: '꽃잎', ic: 'petal', warn: false };
      if (!a && b && c) return { nm: '수술', ic: 'stamen', warn: false };
      if (!a && !b && c) return { nm: '심피', ic: 'carpel', warn: false };
      return { nm: '꽃잎 같은 기관(불완전)', ic: 'petal2', warn: false };
    }
    function same(k, v) { return st.on[k].join('') === v.join(''); }
    function genotype() {
      var off = [0, 0, 0, 0], all = [1, 1, 1, 1];
      if (same('A', WT.A) && same('B', WT.B) && same('C', WT.C) && same('E', WT.E)) return '야생형';
      if (same('E', off)) return 'E 기능 상실 (SEP 삼중 돌연변이 꼴)';
      if (!same('E', WT.E)) return '해당하는 이름 없음';
      if (same('A', off) && same('C', off) && same('B', WT.B)) return 'A·C 이중 상실';
      if (same('A', off) && same('B', WT.B) && same('C', WT.C)) return 'A 기능 상실 (C 가 1·2 바퀴로 번지기 전 상태)';
      if (same('B', off) && same('A', WT.A) && same('C', WT.C)) return 'B 기능 상실';
      if (same('C', off) && same('A', WT.A) && same('B', WT.B)) return 'C 기능 상실 (겹꽃이 되는 쪽)';
      if (same('C', all) && same('B', WT.B) && same('A', off)) return 'C 이소 발현';
      if (same('B', [1, 1, 1, 0]) && same('A', WT.A) && same('C', WT.C)) return 'B 확장 — 변형 ABC(화피)';
      if (same('A', off) && same('B', off) && same('C', off)) return 'A·B·C 삼중 상실';
      return '해당하는 이름 없음';
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.18 : Math.max(0.43, 314 / w); },
      label: 'A·B·C·E 네 기능의 바퀴별 켜짐 표와 그에 따라 정해진 네 바퀴의 기관' });
    var ctx = cv.ctx;
    var rO = api.readout('네 바퀴의 기관: ');
    var rG = api.readout('해당하는 유전자형: ');
    var rT = api.readout('분열 조직: ');
    var rW = api.readout('알림: ');

    var btn = {};
    WN.forEach(function (k) {
      var g = api.group();
      btn[k] = [0, 1, 2, 3].map(function (i) {
        var b = api.button(k + ' · ' + (i + 1) + ' 바퀴', function () {
          st.on[k][i] = st.on[k][i] ? 0 : 1;
          if (st.excl && st.on[k][i]) {
            if (k === 'A') st.on.C[i] = 0;
            if (k === 'C') st.on.A[i] = 0;
          }
          sync(); draw();
        }, { toggle: true, pressed: !!st.on[k][i], parent: g });
        return b;
      });
    });
    var g2 = api.group();
    var bX = api.button('A–C 배척 규칙', function () { st.excl = !st.excl; if (st.excl) for (var i = 0; i < 4; i++) if (st.on.A[i] && st.on.C[i]) st.on.C[i] = 0; sync(); draw(); },
      { toggle: true, pressed: true, parent: g2 });
    var bT = api.button('C 의 끝맺음 기능', function () { st.term = !st.term; sync(); draw(); }, { toggle: true, pressed: true, parent: g2 });
    var bTab = api.button('여덟 조합 표', function () { st.table = !st.table; sync(); draw(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('야생형으로', function () { setWT(); st.excl = true; st.term = true; st.table = false; sync(); draw(); }, { primary: true, parent: g2 });

    function sync() {
      WN.forEach(function (k) { btn[k].forEach(function (b, i) { b.setAttribute('aria-pressed', st.on[k][i] ? 'true' : 'false'); }); });
      bX.setAttribute('aria-pressed', st.excl ? 'true' : 'false');
      bT.setAttribute('aria-pressed', st.term ? 'true' : 'false');
      bTab.setAttribute('aria-pressed', st.table ? 'true' : 'false');
    }

    function icon(x, y, s, kind, T) {
      ctx.lineWidth = 1.6; ctx.strokeStyle = T.figInk;
      function blob(fill, path) { ctx.fillStyle = fill; ctx.beginPath(); path(); ctx.fill(); ctx.stroke(); }
      if (kind === 'leaf') {
        blob(T.figSoftGreen, function () {
          ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x - s * 0.8, y, x, y - s);
          ctx.quadraticCurveTo(x + s * 0.8, y, x, y + s);
        });
        ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x, y - s); ctx.strokeStyle = T.figGreen; ctx.stroke();
      } else if (kind === 'sepal') {
        blob(T.figSoftTeal, function () {
          ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x - s * 0.62, y - s * 0.2, x, y - s);
          ctx.quadraticCurveTo(x + s * 0.62, y - s * 0.2, x, y + s);
        });
      } else if (kind === 'petal' || kind === 'petal2') {
        blob(kind === 'petal' ? T.figSoftViolet : T.figPanel, function () {
          ctx.moveTo(x, y + s); ctx.bezierCurveTo(x - s * 1.05, y, x - s * 0.72, y - s, x, y - s * 0.86);
          ctx.bezierCurveTo(x + s * 0.72, y - s, x + s * 1.05, y, x, y + s);
        });
        if (kind === 'petal2') { ctx.strokeStyle = T.figViolet; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); }
      } else if (kind === 'stamen') {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x, y - s * 0.35); ctx.stroke();
        blob(T.figSoftAmber, function () { ctx.ellipse(x, y - s * 0.6, s * 0.4, s * 0.52, 0, 0, 6.2832); });
      } else if (kind === 'carpel') {
        blob(T.figSoftRed, function () {
          ctx.moveTo(x - s * 0.1, y - s); ctx.lineTo(x + s * 0.1, y - s);
          ctx.quadraticCurveTo(x + s * 0.62, y - s * 0.1, x + s * 0.34, y + s);
          ctx.lineTo(x - s * 0.34, y + s); ctx.quadraticCurveTo(x - s * 0.62, y - s * 0.1, x - s * 0.1, y - s);
        });
      } else {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x, y, s * 0.72, 0, 6.2832); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.5); ctx.lineTo(x + s * 0.5, y + s * 0.5); ctx.stroke();
      }
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '13px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      if (st.table) { drawTable(T, w, h); return; }
      var narrow = w < 560;
      var gx = narrow ? 50 : 96, cw = Math.min(narrow ? 66 : 112, (w - gx - 20) / 4), rh = narrow ? 22 : 26;
      ctx.textAlign = 'center';
      for (var i = 0; i < 4; i++) {
        ctx.fillStyle = T.figMuted; ctx.fillText((i + 1) + ' 바퀴', gx + (i + 0.5) * cw, 22);
      }
      var cols = { A: T.figGreen, B: T.figAmber, C: T.figBlue, E: T.figViolet };
      var softs = { A: T.figSoftGreen, B: T.figSoftAmber, C: T.figSoftBlue, E: T.figSoftViolet };
      WN.forEach(function (k, r) {
        var y = 30 + r * rh;
        ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText(k, gx - 10, y + rh * 0.7);
        for (var j = 0; j < 4; j++) {
          ctx.fillStyle = st.on[k][j] ? softs[k] : T.figPanel;
          ctx.fillRect(gx + j * cw + 1, y + 2, cw - 2, rh - 5);
          ctx.strokeStyle = st.on[k][j] ? cols[k] : T.figLine; ctx.lineWidth = st.on[k][j] ? 1.8 : 0.9;
          ctx.strokeRect(gx + j * cw + 1, y + 2, cw - 2, rh - 5);
          if (st.on[k][j]) { ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('켜짐', gx + (j + 0.5) * cw, y + rh * 0.72); }
        }
      });
      var fy = 30 + 4 * rh + (narrow ? 44 : 62);
      var s = Math.min(narrow ? 20 : 30, cw * 0.3);
      var names = [], warn = false;
      for (i = 0; i < 4; i++) {
        var o = organ(st.on.A[i], st.on.B[i], st.on.C[i], st.on.E[i]);
        names.push(o.full || o.nm); if (o.warn) warn = true;
        icon(gx + (i + 0.5) * cw, fy, s, o.ic, T);
        ctx.fillStyle = o.warn ? T.figRed : T.figInk; ctx.textAlign = 'center';
        var txt = o.nm.length > 7 ? o.nm.slice(0, 7) : o.nm;
        ctx.fillText(txt, gx + (i + 0.5) * cw, fy + s + 20);
        if (o.nm.length > 7) ctx.fillText(o.nm.slice(7), gx + (i + 0.5) * cw, fy + s + 36);
      }
      var det = st.term && !!(st.on.C[3] && st.on.E[3]);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      ctx.fillText(det ? '→ 4 바퀴에서 끝맺는다' : '→ 끝나지 않고 바퀴가 되풀이된다 …', gx + 2 * cw, fy + s + 56);
      /* 두 규칙의 켬·끔은 맨 아래 줄에 둔다 — 오른쪽 위에 두면 '4 바퀴' 이름표와 겹친다 */
      ctx.textAlign = 'center';
      ctx.fillText('A–C 배척: ' + (st.excl ? '켬' : '끔') + '  ·  C 의 끝맺음: ' + (st.term ? '켬' : '끔'), w / 2, fy + s + 76);

      rO.set(names.join(' / '));
      rG.set(genotype());
      rT.set(det ? '끝맺는다(한정 생장)' : '끝나지 않는다 — 바퀴가 되풀이된다');
      rW.set(warn ? 'A 와 C 가 함께 켜진 바퀴가 있다 — 모형이 금지하는 조합이다' : '없음');
    }

    function drawTable(T, w, h) {
      var narrow = w < 560;
      var rows = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 1], [0, 0, 1], [0, 1, 0], [1, 0, 1], [1, 1, 1]];
      var notes = ['삼중 돌연변이', '야생형 1 바퀴', '야생형 2 바퀴', '야생형 3 바퀴', '야생형 4 바퀴',
        'A·C 를 함께 잃은 경우', '배척 규칙이 금지', '배척 규칙이 금지'];
      var x0 = 12, cw = narrow ? 26 : 40;
      var colX = x0 + 3 * cw + 14;
      var noteX = colX + Math.min(196, w * 0.34);
      var rh = Math.min(26, (h - 62) / 9);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      ['A', 'B', 'C'].forEach(function (k, i) { ctx.fillText(k, x0 + cw * (i + 0.5), 22); });
      ctx.textAlign = 'left';
      ctx.fillText(narrow ? '기관' : '기관 (E 는 있다고 둔다)', colX, 22);
      if (!narrow) ctx.fillText('이 조합이 나타나는 곳', noteX, 22);
      for (var r = 0; r < 8; r++) {
        var y = 30 + r * rh;
        ctx.fillStyle = r % 2 ? T.figPanel : T.figPaper; ctx.fillRect(x0, y, w - 2 * x0, rh);
        var o = organ(rows[r][0], rows[r][1], rows[r][2], 1);
        ctx.textAlign = 'center';
        for (var c = 0; c < 3; c++) {
          ctx.fillStyle = rows[r][c] ? T.figInk : T.figMuted;
          ctx.fillText(rows[r][c] ? '＋' : '－', x0 + cw * (c + 0.5), y + rh * 0.7);
        }
        ctx.textAlign = 'left'; ctx.fillStyle = o.warn ? T.figRed : T.figInk;
        ctx.fillText(o.warn ? '모형이 금지' : o.nm, colX, y + rh * 0.7);
        if (!narrow) { ctx.fillStyle = T.figMuted; ctx.fillText(notes[r], noteX, y + rh * 0.7); }
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      var fy2 = 30 + 8 * rh + 22;
      if (narrow) {
        ctx.fillText('넷은 야생형이 쓰고, 둘은 돌연변이에서만', x0, fy2);
        ctx.fillText('나타나며, 둘은 모형이 금지한다', x0, fy2 + 18);
      } else {
        ctx.fillText('여덟 조합 가운데 넷을 야생형이 쓰고, 둘은 돌연변이에서만 나타나며, 둘은 모형이 금지한다', x0, fy2);
      }
      rO.set('여덟 조합 표를 보는 중');
      rG.set('–'); rT.set('–'); rW.set('없음');
    }

    api.onResize(draw); api.onTheme(draw);
    sync(); draw();
  },
});
