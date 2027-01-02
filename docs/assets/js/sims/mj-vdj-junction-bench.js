/* immun-3 ⑧ V(D)J 접합 다양성 실험대: 12/23 규칙으로 절편을 잇고, 머리핀 열기·깎기·N 첨가로 접합부 서열을 만들어 틀과 종결 코돈을 판정한다 */
Sims.register('mj-vdj-junction-bench', {
  title: 'V(D)J 접합 다양성 실험대 — 자르고, 깎고, 덧붙이고, 읽어 보기',
  caption: '절편 단추 두 개를 차례로 눌러 이어 보자. 12/23 규칙에 어긋난 짝은 거절된다. 이은 뒤에는 머리핀을 여는 자리, 깎기, N 첨가를 바꾸며 틀이 맞는지, 종결 코돈이 생기는지 본다. ‘1000개 세포 돌리기’를 TdT 를 켜고 한 번, 끄고 한 번 눌러 생산적 비율과 CDR3 길이를 견주자. ' +
    '모형의 단순화: 절편은 자리마다 몇 개만 둔 가상 서열이고, 깎기는 P 뉴클레오타이드까지 붙은 끝에서부터 센다. 1000개 세포에서는 절편, 머리핀 자리(0~4), 깎기(0~6), N 의 수(0~10)를 모두 고른 확률로 뽑았다. 실제 분포는 고르지 않다. CDR3 길이는 C 코돈과 끝의 W/F 코돈 사이의 아미노산 수이고, 접합부 가짓수는 겹침을 무시한 상한이다. 틀이 맞는 비율(약 1/3)과 생산적 비율은 다르다: 틀이 맞아도 종결 코돈이 생기면 버려지므로 그만큼 낮다. N 은 그림과 같은 호박색이되 D 절편과 달리 점선 테두리로 그렸다.',
  init: function (api) {
    var ID = 'mj-vdjb';
    var LOCI = {
      IGH: { name: 'Ig 중쇄', V: ['TGTGCGAAA', 'TGTGCCAGG', 'TGTGCACAC'], D: ['GGTATAGCAGCTGG', 'TATTACGGTAGC'], J: ['GACTACTTTGACTCCTGGGGC', 'TACGGTATGGACGTCTGGGGC'], rss: { V: [0, 23], D: [12, 12], J: [23, 0] } },
      IGK: { name: 'Ig κ', V: ['TGCCAACAGTAT', 'TGTCAGCAATTC', 'TGTATGCAAGCT'], D: [], J: ['TGGACGTTCGGC', 'TACACTTTTGGC'], rss: { V: [0, 12], J: [23, 0] } },
      IGL: { name: 'Ig λ', V: ['TGTAGCTCATAT', 'TGCCAGTCTGCA'], D: [], J: ['TGGGTGTTCGGC', 'GTGGTATTCGGC'], rss: { V: [0, 23], J: [12, 0] } },
      TRB: { name: 'TCR β', V: ['TGTGCCAGCAGC', 'TGTGCCTGGAGT', 'TGTGCAAGCAGA'], D: ['GGGACAGGGGGC'], J: ['AACACTGAAGCTTTCTTTGGA', 'CTACGAGCAGTACTTCGGG'], rss: { V: [0, 23], D: [12, 23], J: [12, 0] } },
      EX: { name: '예제 10 서열', V: ['TGTGCGAGA'], D: [], J: ['ACTACTTTGACTACTGGGGC'], rss: { V: [0, 12], J: [23, 0] } }
    };
    var AA = {}, B = 'TCAG', S = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
    for (var a = 0; a < 64; a++) AA[B[a >> 4] + B[(a >> 2) & 3] + B[a & 3]] = S[a];
    var CMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
    function rc(s) { return s.split('').reverse().map(function (c) { return CMP[c]; }).join(''); }
    var seed = 4242;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function ri(n) { return Math.floor(rnd() * n); }
    function rseq(n) { var s = ''; for (var i = 0; i < n; i++) s += 'ACGT'[ri(4)]; return s; }
    function P0() { return { hL: 1, hR: 0, tL: 0, tR: 0, N: '' }; }

    var st = { locus: 'IGK', V: -1, D: -1, J: -1, pick: null, msg: '이을 절편 둘을 차례로 누르자', cur: 0, p: [P0(), P0()] };
    var runs = { on: null, off: null }, tdt = true, hits = [];
    function L() { return LOCI[st.locus]; }

    // 한쪽 끝: 생식 세포 계열 + P, 그 끝에서 t 개를 깎는다. 반환 [남은 생식 계열, 남은 P, 깎인 글자]
    function endL(g, h, t) { var p = rc(g.slice(Math.max(0, g.length - h))), e = g + p, k = Math.max(0, e.length - t); return { g: e.slice(0, Math.min(k, g.length)), p: e.slice(g.length, k), cut: e.slice(k) }; }
    function endR(g, h, t) { var p = rc(g.slice(0, h)), e = p + g, k = Math.min(t, e.length); return { p: e.slice(k, p.length), g: e.slice(Math.max(k, p.length)), cut: e.slice(0, k) }; }
    function build(v, d, j, ps) {
      var out = [], cuts = [];
      function add(s, k) { for (var i = 0; i < s.length; i++) out.push([s[i], k]); }
      function junc(l, r, p, lk, rk) {
        var x = endL(l, p.hL, p.tL), y = endR(r, p.hR, p.tR); cuts.push([x.cut, y.cut]);
        return { l: x, y: y, N: p.N };
      }
      var q, q2;
      if (d == null) {
        q = junc(v, j, ps[0]); add(q.l.g, 'V'); add(q.l.p, 'P'); add(q.N, 'N'); add(q.y.p, 'P'); add(q.y.g, 'J');
      } else {
        // D–J 가 먼저 이어지고, V 가 그 앞에 이어진다. D 의 왼쪽 깎기는 남은 D 안에서만 일어난다.
        q2 = junc(d, j, ps[1]); q = junc(v, q2.l.g, ps[0]); cuts = [cuts[1], cuts[0]];
        add(q.l.g, 'V'); add(q.l.p, 'P'); add(q.N, 'N'); add(q.y.p, 'P'); add(q.y.g, 'D'); add(q2.l.p, 'P'); add(q2.N, 'N'); add(q2.y.p, 'P'); add(q2.y.g, 'J');
      }
      var s = out.map(function (o) { return o[0]; }).join(''), inF = (s.length % 3) === 0, prot = '', stop = false;
      for (var i = 0; i + 2 < s.length; i += 3) { var c = AA[s.substr(i, 3)]; prot += c; if (c === '*') { stop = true; break; } }
      return { cells: out, seq: s, inF: inF, prot: prot, stop: stop, cuts: cuts, ok: inF && !stop, cdr3: s.length / 3 - 3 };   // C 하나와 끝의 두 코돈(W/F, G) 제외
    }
    function current() {
      var l = L(); if (st.V < 0 || st.J < 0 || (l.D.length && st.D < 0 && !st.skipD)) return null;
      return build(l.V[st.V], st.D >= 0 ? l.D[st.D] : null, l.J[st.J], st.p);
    }
    function rp(on) { return { hL: ri(5), hR: ri(5), tL: ri(7), tR: ri(7), N: on ? rseq(ri(11)) : '' }; }
    function run1000(on) {
      seed = 4242;
      var l = L(), r = { n: 1000, fr: 0, st: 0, ok: 0, sum: 0, h: {} };
      for (var i = 0; i < 1000; i++) {
        var x = build(l.V[ri(l.V.length)], l.D.length ? l.D[ri(l.D.length)] : null, l.J[ri(l.J.length)], [rp(on), rp(on)]);
        if (x.inF) { r.fr++; if (x.stop) r.st++; }
        if (x.ok) { r.ok++; r.sum += x.cdr3; r.h[x.cdr3] = (r.h[x.cdr3] || 0) + 1; }
      }
      return r;
    }

    // ── 잇기 ──
    function click(k, i) {
      var l = L(), id = k + i;
      if (!st.pick) { st.pick = [k, i]; st.msg = k + (i + 1) + ' 선택. 이을 상대를 누르자'; sync(); return; }
      var p = st.pick; st.pick = null;
      if (p[0] === k && p[1] === i) { st.msg = '고르기를 취소했다'; sync(); return; }
      var ord = { V: 0, D: 1, J: 2 }, a = p, b = [k, i];
      if (ord[a[0]] > ord[b[0]] || (a[0] === b[0] && a[1] > b[1])) { a = b; b = p; }
      var ra = l.rss[a[0]][1], rb = l.rss[b[0]][0], nm = a[0] + (a[1] + 1) + '–' + b[0] + (b[1] + 1);
      if (!ra || !rb) { st.msg = '거절: ' + nm + ': 마주 보는 신호 서열이 없다'; sync(); return; }
      if (ra === rb) { st.msg = '거절: ' + nm + ': 간격 ' + ra + '–' + rb + ' 짝이라 12/23 규칙에 어긋난다'; sync(); return; }
      st.skipD = false;
      if (a[0] === 'V' && b[0] === 'D' && !(st.D === b[1] && st.J >= 0)) { st.msg = nm + ': 규칙(' + ra + '–' + rb + ')에는 맞지만, 세포는 D–J 를 먼저 잇는다'; sync(); return; }
      if (a[0] === 'D') { st.D = a[1]; st.J = b[1]; st.V = -1; st.cur = 1; st.msg = nm + ' 연결(' + ra + '–' + rb + '). 이제 V 를 D 에 잇자'; }
      else if (b[0] === 'D') { st.V = a[1]; st.cur = 0; st.msg = nm + ' 연결(' + ra + '–' + rb + '). 접합부를 바꾸어 보자'; }
      else { st.V = a[1]; st.J = b[1]; st.D = -1; st.cur = 0; if (l.D.length) { st.skipD = true; st.msg = nm + ': 규칙(' + ra + '–' + rb + ')에는 맞지만 실제로는 드물다(D 없이 이어 봄)'; } else st.msg = nm + ' 연결(' + ra + '–' + rb + '). 접합부를 바꾸어 보자'; }
      sync();
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.24 : 0.72; }, label: '절편과 신호 서열, 접합부 서열과 번역, CDR3 길이 분포' });
    var ctx = cv.ctx;
    var rM = api.readout('잇기 '), rJ = api.readout('판정 '), rC = api.readout('가짓수(상한) ');
    function sup(e) { return String(e).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }
    function tri(x, y, d, k, T, s) {
      ctx.beginPath(); ctx.moveTo(x, y - s * 0.45); ctx.lineTo(x + d * s, y); ctx.lineTo(x, y + s * 0.45); ctx.closePath();
      ctx.fillStyle = k === 12 ? T.figPanel : T.figInk; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = k === 12 ? T.figInk : T.figPanel; ctx.font = '600 ' + (s < 22 ? 9 : 11) + 'px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(k, x + d * s * 0.34, y + 4);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560, l = L();
      // N 은 그림(암호 접합부 단계)과 같은 호박색을 쓰되, D 절편과 헷갈리지 않도록 점선 테두리로 구별한다
      var C = { V: [T.figSoftBlue, T.figBlue], D: [T.figSoftAmber, T.figAmber], J: [T.figSoftGreen, T.figGreen], P: [T.figSoftViolet, T.figViolet], N: [T.figSoftAmber, T.figAmber] };
      var dash = function (k) { ctx.setLineDash(k === 'N' ? [2.5, 1.8] : []); };
      ctx.clearRect(0, 0, w, h); hits = [];
      // ① 자리 그림
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(l.name + ' 자리(단순화)', 8, 16);
      var segs = []; ['V', 'D', 'J'].forEach(function (k) { l[k].forEach(function (_, i) { segs.push([k, i]); }); });
      // 좁은 화면에서 절편이 많으면 V 를 윗줄, D·J 를 아랫줄에 둔다
      var y = 50, two = nar && segs.length > 5, lines = two ? [segs.filter(function (s) { return s[0] === 'V'; }), segs.filter(function (s) { return s[0] !== 'V'; })] : [segs];
      lines.forEach(function (row, li) {
      if (li) y += 44;
      var step = (w - 16) / row.length, bw = Math.min(46, step * 0.36), ts = Math.min(26, step * 0.27);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(w - 8, y); ctx.stroke();
      row.forEach(function (s, q) {
        var x = 8 + step * (q + 0.5), k = s[0], r = l.rss[k], sel = st[k] === s[1], pk = st.pick && st.pick[0] === k && st.pick[1] === s[1];
        if (r[0]) tri(x - bw / 2, y, -1, r[0], T, ts); if (r[1]) tri(x + bw / 2, y, 1, r[1], T, ts);
        ctx.fillStyle = sel ? C[k][1] : C[k][0]; ctx.fillRect(x - bw / 2, y - 14, bw, 28); ctx.strokeStyle = pk ? T.figRed : C[k][1]; ctx.lineWidth = pk ? 3 : 1.5; ctx.strokeRect(x - bw / 2, y - 14, bw, 28);
        ctx.fillStyle = sel ? T.figPanel : T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(k + (s[1] + 1), x, y + 4);
        hits.push([x - bw / 2 - 4, y - 18, bw + 8, 36, k, s[1]]);
      });
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('삼각형 안: 신호 서열의 간격(12 / 23 bp). 진한 절편이 이어진 것.' + (two && w > 420 ? ' 두 줄은 한 염색체다.' : ''), 8, y + 32);
      // ② 접합부 서열
      var x = current(), y0 = y + 62, cw = nar ? 12.5 : 16, ch = nar ? 18 : 21;
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('접합부 서열(위 가닥)과 번역', 8, y0);
      var lx = nar ? 8 : 210, ly = nar ? y0 + 20 : y0;
      [['V', 'V'], ['D', 'D'], ['J', 'J'], ['P', 'P 뉴클레오타이드'], ['N', 'N 뉴클레오타이드']].forEach(function (q) {
        ctx.fillStyle = C[q[0]][0]; ctx.fillRect(lx, ly - 10, 12, 12); ctx.strokeStyle = C[q[0]][1]; ctx.lineWidth = q[0] === 'N' ? 1.6 : 1.2; dash(q[0]); ctx.strokeRect(lx, ly - 10, 12, 12); ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.fillText(q[1], lx + 16, ly); lx += 26 + ctx.measureText(q[1]).width;
      });
      var ys = y0 + (nar ? 34 : 18), per = Math.floor((w - 16) / cw / 3) * 3, rowH = ch + 24, rows = nar ? 4 : 2;
      if (!x) { ctx.fillStyle = T.figMuted; ctx.font = '13px ' + T.fontBody; ctx.fillText('아직 이어진 접합부가 없다. 위의 절편(또는 아래 단추)을 차례로 누르자.'.slice(0, nar ? 15 : 99), 8, ys + 24); }
      else {
        x.cells.forEach(function (c, i) {
          var r = Math.floor(i / per), xx = 8 + (i % per) * cw, yy = ys + r * rowH;
          ctx.fillStyle = C[c[1]][0]; ctx.fillRect(xx + 0.5, yy, cw - 1, ch); ctx.strokeStyle = C[c[1]][1]; ctx.lineWidth = c[1] === 'N' ? 1.6 : 0.9; dash(c[1]); ctx.strokeRect(xx + 0.5, yy, cw - 1, ch); ctx.setLineDash([]);
          ctx.fillStyle = T.figInk; ctx.font = '600 ' + (nar ? 11 : 13) + 'px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(c[0], xx + cw / 2, yy + ch * 0.72);
        });
        for (var i = 0; i < x.prot.length; i++) {
          var r = Math.floor(i * 3 / per), xx = 8 + ((i * 3) % per) * cw, yy = ys + r * rowH + ch;
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xx + 2, yy + 4); ctx.lineTo(xx + 3 * cw - 2, yy + 4); ctx.stroke();
          ctx.fillStyle = x.prot[i] === '*' ? T.figRed : T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(x.prot[i] === '*' ? '종결' : x.prot[i], xx + 1.5 * cw, yy + 17);
        }
        ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        var nm = st.D >= 0 ? ['V–D', 'D–J'] : ['V–J'];
        ctx.fillText('깎인 염기  ' + nm.map(function (q, i) { return q + ': ' + (x.cuts[i][0] || '없음') + ' / ' + (x.cuts[i][1] || '없음'); }).join('   '), 8, ys + rows * rowH + 14);
      }
      // ③ 1000개 세포
      var gy = ys + rows * rowH + 52, gx = 42, gw = nar ? w - 54 : w * 0.56, gh = nar ? h * 0.27 : h - gy - 42;
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('생산적 세포의 CDR3 길이(아미노산 수)', 8, gy - 12);
      var mx = 10, hiL = 24;
      ['on', 'off'].forEach(function (k) { if (runs[k]) for (var q in runs[k].h) { mx = Math.max(mx, runs[k].h[q]); hiL = Math.max(hiL, +q); } });
      mx = Math.ceil(mx / 10) * 10;
      var bwid = gw / (hiL + 1), ty = mx > 60 ? 20 : 10;
      ctx.font = '11px ' + T.fontBody;
      for (var v = 0; v <= mx; v += ty) { var yv = gy + gh - gh * v / mx; ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(gx, yv); ctx.lineTo(gx + gw, yv); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(v, gx - 5, yv + 4); }
      ctx.textAlign = 'center'; for (v = 0; v <= hiL; v += 4) ctx.fillText(v, gx + (v + 0.5) * bwid, gy + gh + 15);
      [['on', T.figBlue, 0], ['off', T.figAmber, 0.45]].forEach(function (q) {
        var R = runs[q[0]]; if (!R) return;
        for (var k in R.h) { var hh = gh * R.h[k] / mx; ctx.fillStyle = q[1]; ctx.fillRect(gx + (+k + 0.08 + q[2]) * bwid, gy + gh - hh, bwid * 0.42, hh); }
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(gx, gy, gw, gh);
      if (!runs.on && !runs.off) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.fillText('아직 돌리지 않았다', gx + gw / 2, gy + gh * 0.45); }
      ctx.save(); ctx.translate(11, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('세포 수', 0, 0); ctx.restore();
      var tx = nar ? 8 : gx + gw + 18, ty0 = nar ? gy + gh + 40 : gy + 8;
      [['on', 'TdT 있음', T.figBlue], ['off', 'TdT 없음', T.figAmber]].forEach(function (q, i) {
        var R = runs[q[0]], xx = nar ? tx + i * (w / 2) : tx, yy = nar ? ty0 : ty0 + i * 92;
        ctx.textAlign = 'left'; ctx.fillStyle = q[2]; ctx.fillRect(xx, yy - 10, 12, 12); ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(q[1], xx + 17, yy);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        (R ? ['틀 맞음 ' + (R.fr / 10).toFixed(1) + ' %', '틀은 맞고 종결 ' + (R.st / 10).toFixed(1) + ' %', '생산적 ' + (R.ok / 10).toFixed(1) + ' %', '평균 길이 ' + (R.ok ? (R.sum / R.ok).toFixed(1) : '–')] : ['기록 없음']).forEach(function (s, j) { ctx.fillText(s, xx, yy + 18 + j * 17); });
      });
      // 읽기 값
      rM.set(st.msg);
      rJ.set(!x ? '–' : (x.ok ? '생산적: 틀이 맞고 종결 코돈이 없다 · CDR3 ' + x.cdr3 + '잔기' : !x.inF ? '비생산적: 틀이 ' + (x.seq.length % 3) + ' 염기 밀렸다' + (x.stop ? ' · 종결 코돈도 생겼다' : '') : '비생산적: 틀은 맞지만 종결 코돈이 있다'));
      var comb = l.V.length * Math.max(1, l.D.length) * l.J.length, per1 = (tdt ? (Math.pow(4, 11) - 1) / 3 : 1) * Math.pow(35, 2), jn = Math.pow(per1, l.D.length && !st.skipD ? 2 : 1);
      rC.set('절편 조합 ' + comb + ' × 접합부 약 10' + sup(Math.round(Math.log10(jn))) + (tdt ? '' : ' (TdT 없음)'));
    }
    cv.canvas.addEventListener('click', function (e) {
      var b = cv.canvas.getBoundingClientRect(), px = (e.clientX - b.left) * cv.w / b.width, py = (e.clientY - b.top) * cv.h / b.height;
      hits.forEach(function (q) { if (px >= q[0] && px <= q[0] + q[2] && py >= q[1] && py <= q[1] + q[3]) click(q[4], q[5]); });
    });

    // ── 조작부 ──
    var gL = api.group(), lb = {}, gS, gJ, sl = {}, syncing = false;
    ['IGH', 'IGK', 'IGL', 'TRB', 'EX'].forEach(function (k) {
      lb[k] = api.button(LOCI[k].name, function () {
        st.locus = k; st.V = st.D = st.J = -1; st.skipD = false; st.pick = null; st.cur = 0; st.p = [P0(), P0()]; st.msg = '이을 절편 둘을 차례로 누르자'; runs = { on: null, off: null };
        if (k === 'EX') { st.V = 0; st.J = 0; st.p[0] = { hL: 2, hR: 0, tL: 0, tR: 3, N: 'GG' }; st.msg = '예제 10 의 V 와 J 를 이었다'; }
        segButtons(); sync();
      }, { toggle: true, parent: gL });
    });
    gS = api.group(); gJ = api.group();
    var jb = [0, 1].map(function (i) { return api.button(i ? 'D–J 접합부 고치기' : 'V–D 접합부 고치기', function () { st.cur = i; sync(); }, { toggle: true, parent: gJ }); });
    var sb = [];
    function segButtons() {
      gS.innerHTML = ''; sb = [];
      ['V', 'D', 'J'].forEach(function (k) { L()[k].forEach(function (_, i) { sb.push([api.button(k + (i + 1), function () { click(k, i); }, { toggle: true, parent: gS }), k, i]); }); });
    }
    function add(k, label, max, fmt) { sl[k] = api.slider({ id: ID + '-' + k, label: label, min: 0, max: max, step: 1, value: 0, format: fmt, onInput: function (v) { if (syncing) return; if (k === 'nn') { var s = st.p[st.cur].N; st.p[st.cur].N = v < s.length ? s.slice(0, v) : s + rseq(v - s.length); } else st.p[st.cur][k] = v; sync(); } }); }
    var nt = function (v) { return v + ' nt'; };
    add('hL', '왼쪽 머리핀을 여는 자리', 4, nt); add('hR', '오른쪽 머리핀을 여는 자리', 4, nt);
    add('tL', '왼쪽 끝 깎기', 6, nt); add('tR', '오른쪽 끝 깎기', 6, nt); add('nn', 'TdT 가 붙인 N', 10, nt);
    var lab = api.el('label'); lab.setAttribute('for', ID + '-seq'); lab.appendChild(api.el('span', null, 'N 서열 직접 입력 '));
    var inp = api.el('input'); inp.type = 'text'; inp.id = ID + '-seq'; inp.maxLength = 10; inp.size = 11; inp.autocomplete = 'off'; lab.appendChild(inp); api.controls.appendChild(lab);
    inp.addEventListener('input', function () { st.p[st.cur].N = inp.value.toUpperCase().replace(/[^ACGT]/g, '').slice(0, 10); sync(true); });
    var gR = api.group();
    api.button('N 다시 뽑기', function () { var p = st.p[st.cur]; p.N = rseq(p.N.length); sync(); }, { parent: gR });
    var bT = api.button('TdT 켜짐', function () { tdt = !tdt; sync(); }, { toggle: true, pressed: true, parent: gR });
    api.button('1000개 세포 돌리기', function () { runs[tdt ? 'on' : 'off'] = run1000(tdt); draw(); }, { primary: true, parent: gR });
    api.button('기록 지우기', function () { runs = { on: null, off: null }; draw(); }, { parent: gR });
    function sync(typing) {
      syncing = true;
      var p = st.p[st.cur]; ['hL', 'hR', 'tL', 'tR'].forEach(function (k) { sl[k].set(p[k]); }); sl.nn.set(p.N.length); if (!typing) inp.value = p.N;
      syncing = false;
      Object.keys(lb).forEach(function (k) { lb[k].setAttribute('aria-pressed', String(k === st.locus)); });
      sb.forEach(function (q) { q[0].setAttribute('aria-pressed', String(st[q[1]] === q[2] || !!(st.pick && st.pick[0] === q[1] && st.pick[1] === q[2]))); });
      gJ.style.display = L().D.length && !st.skipD ? '' : 'none';
      jb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === st.cur)); });
      bT.textContent = tdt ? 'TdT 켜짐' : 'TdT 꺼짐'; bT.setAttribute('aria-pressed', String(tdt));
      draw();
    }
    segButtons(); api.onResize(draw); sync();
  },
});
