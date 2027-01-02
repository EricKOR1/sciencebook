/* immun-4 ④ 결합 모티프와 제시 가능한 펩타이드 탐색기:
   대립유전자(고정 잔기 선호)를 바꾸면 같은 단백질에서 실릴 수 있는 9-잔기 조각이 통째로 달라진다 */
Sims.register('mj-binding-motif-explorer', {
  title: '결합 모티프와 제시 가능한 펩타이드 — 탐색기',
  caption: '대립유전자(가·나·다형)와 모식 단백질을 고르면, 그 모티프를 만족하는 9-잔기 조각이 서열 위에 색칠된다. ' +
    '대립유전자를 바꿔 보면 같은 단백질에서 실릴 수 있는 조각이 거의 겹치지 않게 달라지는 것을 볼 수 있고, 통과 개수와 기댓값 (L−8)×(a/20)×(b/20) 을 견줄 수 있다. ' +
    '오른쪽 곡선은 서로 다른 MHC 분자를 k 가지 가진 개체가 이 단백질에서 적어도 하나를 제시할 확률 1 − f^k 이다(f 는 분자 하나가 하나도 싣지 못할 확률). ' +
    '모형의 가정: 서열은 씨앗을 고정해 만든 모식 서열이고 아미노산이 고르게 섞여 있다고 본다. 고정 잔기(P2·P9)만 보고 거르므로 가운데 잔기의 충돌, 처리·수송 효율, 발현량은 넣지 않았다 — 결합 후보의 자릿수를 보는 어림이다.',
  init: function (api) {
    var ID = 'mj-binding-motif-explorer';
    var AA = 'ACDEFGHIKLMNPQRSTVWY'.split('');
    var ALLELES = [
      { name: '가형', p2: ['L', 'M'], p9: ['V', 'L'] },
      { name: '나형', p2: ['P'], p9: ['L', 'I'] },
      { name: '다형', p2: ['R', 'K'], p9: ['Y', 'F'] },
    ];
    // 씨앗은 아미노산 조성이 고르고(χ² ≈ 19, 자유도 19) 세 대립유전자 모두 통과 조각이 생기도록 골랐다
    var PROTS = [
      { name: '모식 단백질 ㉠', L: 180, seed: 20272568 },
      { name: '모식 단백질 ㉡', L: 260, seed: 20264955 },
      { name: '모식 단백질 ㉢', L: 400, seed: 20279696 },
    ];
    var st = { a: 0, p: 1, k: 3 };

    function seq(P) {
      var s = P.seed >>> 0, out = [];
      for (var i = 0; i < P.L; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        out.push(AA[(s >>> 9) % 20]);
      }
      return out;
    }
    var SEQS = PROTS.map(seq);

    function hits() {
      var A = ALLELES[st.a], S = SEQS[st.p], out = [];
      for (var i = 0; i + 9 <= S.length; i++) {
        if (A.p2.indexOf(S[i + 1]) >= 0 && A.p9.indexOf(S[i + 8]) >= 0) out.push(i);
      }
      return out;
    }
    function pPass() { var A = ALLELES[st.a]; return (A.p2.length / 20) * (A.p9.length / 20); }
    function expected() { return (SEQS[st.p].length - 8) * pPass(); }
    function fFail() { return Math.pow(1 - pPass(), SEQS[st.p].length - 8); }

    // 좁은 화면에서는 서열이 여러 줄로 접히므로 가장 긴 단백질이 들어갈 높이를 쓴다(아래 곡선이 잘리지 않게)
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 624 / w : 0.62; }, label: '모식 단백질 서열 위에 모티프를 통과한 9-잔기 조각이 색칠되고, 오른쪽에 제시 확률 곡선이 그려진다' });
    var ctx = cv.ctx;
    var rMotif = api.readout('모티프 ');
    var rHit = api.readout('통과한 9-잔기 조각 ');
    var rExp = api.readout('기댓값 (L−8)×(a/20)×(b/20) ');
    var rProb = api.readout('k 가지로 적어도 하나를 제시할 확률 ');
    var rF = api.readout('분자 하나가 하나도 싣지 못할 확률 f ');

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = 'alphabetic';
      var A = ALLELES[st.a], S = SEQS[st.p], H = hits(), inHit = new Uint8Array(S.length), anchor = new Uint8Array(S.length);
      H.forEach(function (i) {
        for (var j = 0; j < 9; j++) inHit[i + j] = 1;
        anchor[i + 1] = 1; anchor[i + 8] = 1;
      });
      // 서열
      var pad = 10, per = narrow ? 26 : 50, cw = Math.min(14, (w - 2 * pad) / per);
      var rows = Math.ceil(S.length / per), rh = 19, top = 30;
      ctx.font = 'bold 13px ' + T.fontBody;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(PROTS[st.p].name + ' (' + S.length + '잔기) · ' + A.name + ' 의 모티프', pad, 18);
      ctx.font = (narrow ? 11 : 12) + 'px ' + T.fontBody;
      ctx.textAlign = 'center';
      for (var i = 0; i < S.length; i++) {
        var r = Math.floor(i / per), c = i % per;
        var x = pad + c * cw, y = top + r * rh;
        if (inHit[i]) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x, y - 11, cw, 15); }
        ctx.fillStyle = anchor[i] ? T.figRed : (inHit[i] ? T.figInk : T.figMuted);
        ctx.fillText(S[i], x + cw / 2, y);
      }
      var yb = top + rows * rh + 12;
      ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText(narrow ? '색칠 = 통과한 조각, 붉은 글자 = 고정 잔기' : '색칠된 아홉 글자 = 모티프를 통과한 조각, 붉은 글자 = 고정 잔기(P2·P9)', pad, yb);
      yb += 16;
      // 통과 개수와 기댓값 막대
      var bw = narrow ? w - 2 * pad : (w - 3 * pad) * 0.46, bx = pad;
      var mx = Math.max(expected(), H.length, 1) * 1.25;
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('통과 개수와 기댓값', bx, yb + 14);
      [['실제 통과', H.length, T.figAmber], ['기댓값', expected(), T.figBlue]].forEach(function (d, i) {
        var y = yb + 30 + i * 26;
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(d[0], bx, y + 11);
        var x0 = bx + 58, ww = (bw - 100) * (d[1] / mx);
        ctx.fillStyle = d[2]; ctx.fillRect(x0, y, Math.max(1.5, ww), 13);
        ctx.fillStyle = T.figInk;
        ctx.fillText((d[1] < 10 ? d[1].toFixed(2) : d[1].toFixed(1)).replace(/\.0+$/, '') + '개', x0 + Math.max(1.5, ww) + 6, y + 11);
      });
      // 1 - f^k 곡선
      var gx = narrow ? pad : bx + bw + pad, gy = narrow ? yb + 108 : yb + 20;
      var gw = narrow ? w - 2 * pad : w - gx - pad - 8, gh = Math.max(96, Math.min(220, h - gy - 34));
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(gx, gy, gw, gh);
      var f = fFail();
      function X(k) { return gx + (k / 12) * gw; }
      function Y(p) { return gy + gh - p * gh; }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var kk = 0; kk <= 120; kk++) {
        var k = kk / 10, yy = Y(1 - Math.pow(f, k));
        if (kk === 0) ctx.moveTo(X(k), yy); else ctx.lineTo(X(k), yy);
      }
      ctx.stroke();
      var px = X(st.k), py = Y(1 - Math.pow(f, st.k));
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('적어도 하나를 제시할 확률 1 − f ᵏ', gx + 4, gy - 6);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 4, 8, 12].forEach(function (k) { ctx.fillText(String(k), X(k), gy + gh + 14); });
      ctx.fillText('서로 다른 MHC 분자 수 k', gx + gw / 2, gy + gh + 30);
      ctx.textAlign = 'right';
      ctx.fillText('1', gx - 4, Y(1) + 10); ctx.fillText('0', gx - 4, Y(0));
    }

    function stats() {
      var A = ALLELES[st.a], H = hits();
      rMotif.set(A.name + ' — P2 = ' + A.p2.join(' 또는 ') + ', P9 = ' + A.p9.join(' 또는 '));
      rHit.set(H.length + '개');
      rExp.set(expected().toFixed(2) + '개');
      rProb.set('k = ' + st.k + ' 일 때 ' + (100 * (1 - Math.pow(fFail(), st.k))).toFixed(1) + ' %');
      rF.set(fFail().toFixed(3));
    }
    function refresh() { stats(); draw(); }

    api.slider({ id: ID + '-allele', label: 'MHC 대립유전자', min: 0, max: 2, step: 1, value: st.a,
      format: function (v) { return ALLELES[v].name; }, onInput: function (v) { st.a = v; refresh(); } });
    api.slider({ id: ID + '-prot', label: '단백질', min: 0, max: 2, step: 1, value: st.p,
      format: function (v) { return PROTS[v].name + ' (' + PROTS[v].L + '잔기)'; }, onInput: function (v) { st.p = v; refresh(); } });
    api.slider({ id: ID + '-k', label: '서로 다른 MHC 분자 수 k', min: 1, max: 12, step: 1, value: st.k,
      format: function (v) { return v + '가지'; }, onInput: function (v) { st.k = v; refresh(); } });
    var g = api.group();
    api.button('대립유전자 바꿔 보기', function () {
      st.a = (st.a + 1) % 3;
      var el = document.getElementById(ID + '-allele');
      if (el) { el.value = st.a; el.dispatchEvent(new Event('input')); } else refresh();
    }, { primary: true, parent: g });

    api.onResize(draw);
    refresh();
  },
});
