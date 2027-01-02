/* 세포생물학 3: 막 단백질 배향 예측기 — 카이트–둘리틀 창 평균으로 막 관통 구간을 찾고, 각 구간 양옆 15잔기의 전하로 양전하 안쪽 규칙을 적용해 위상(N·C 말단, 고리, 당화 자리)을 그린다 */
Sims.register('mj-membrane-orientation', {
  title: '막 단백질 배향 예측기 — 양전하 안쪽 규칙',
  caption: '신호 서열이 따로 없는 막 단백질을 가정한다(첫 막 관통 구간이 신호 고정 서열). 창 평균(카이트–둘리틀)이 기준을 넘는 봉우리마다, 봉우리를 가운데로 한 창 길이만큼을 막 관통 구간으로 잡는다. ' +
    '각 구간 양옆 15잔기(이웃 구간이나 말단에서 끊음)의 Lys·Arg 수를 세어, 사이토졸 쪽이 되는 고리들(N 말단 고리, 둘째 다음 고리 …)과 내강 쪽 고리들의 합을 비교한다. 많은 쪽이 사이토졸이다(양전하 안쪽 규칙). ' +
    '같으면 순전하(Lys·Arg − Asp·Glu, N 말단 아미노기 +1, C 말단 카복실기 −1)로 가른다. 차이가 1 이하이면 두 배향이 섞일 수 있다고 표시한다. ' +
    'Asn–X–Ser/Thr(X ≠ Pro) 자리가 내강 쪽이면 당 사슬을 그리고, 막 끝에서 10잔기 이내면 속이 빈 당으로 그려 당화가 약할 수 있음을 나타낸다. ' +
    '아래 서열 띠의 Lys(K)·Arg(R)·Asp(D)·Glu(E)를 누르면 K↔E, R↔D 로 바뀐다. 예제 10 서열의 50번 이후 친수성 구간과 다른 예시는 설명을 위해 만든 가상 서열이다.',
  init: function (api) {
    var NAME = 'mj-membrane-orientation';
    var KD = { I: 4.5, V: 4.2, L: 3.8, F: 2.8, C: 2.5, M: 1.9, A: 1.8, G: -0.4, T: -0.7, S: -0.8, W: -0.9, Y: -1.3, P: -1.6, H: -3.2, E: -3.5, Q: -3.5, D: -3.5, N: -3.5, K: -3.9, R: -4.5 };
    var FLANK = 15, NEAR = 10;
    var TAIL = 'KDQGSNGTQRSDGQKTEPQSDNRGESKPTDQNSEGKRDTPS';   // 40–49번은 원고 예제 10 의 넷째 부분(45번 NGT)
    var PRE = {
      ex10: { name: '예제 10', s: 'MSRKNPKGWQLLAVFIGLVLASLVAIFYLDEESTQGTSQ' + TAIL },
      ex10e: { name: '예제 10 (4): K·R → E', s: 'MSEENPEGWQLLAVFIGLVLASLVAIFYLDEESTQGTSQ' + TAIL },
      t3: { name: '가상: N 말단이 짧은 단백질', s: 'MSDTEWLLGAVLIAFVSLLAIYLAGRKKRHSQKPEGDNQSPTQEGKSDPRQETGSDKPNEQSGTRDEPKSQ' },
      p4: { name: '가상: 4회 관통', s: 'MSKRPNKQGLIAVFLGALVSIWLAFLVAGDESGTEDQSNVSDGTPEDSVLAFGIVSLLAMLVAYIFGKRHPKSRQAFLVGIIAVLSLWGAVFLMEDTSGQPEDNGTQSDEGSLAVIFSLGALVMAILYVFSRKKHQPRNKSEDGTQPSKRENGSQ' },
    };
    var st = { key: 'ex10', seq: PRE.ex10.s, w: 19, th: 1.6 };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.62; }, label: '위: 소수성 도시와 막 관통 구간, 양옆 15잔기 전하. 아래: 예측한 막 위상(위 사이토졸, 아래 내강)' });
    var ctx = cv.ctx;
    // 서열 띠(누르면 전하 바꾸기)
    var stripHead = api.el('p', null, '서열 — K·R·D·E 를 누르면 K↔E, R↔D 로 바뀝니다');
    stripHead.style.cssText = 'margin:0.6rem 0 0.3rem;font-size:0.82rem;color:var(--fig-muted)';
    var strip = api.el('div');
    strip.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px;max-width:100%';
    api.stage.appendChild(stripHead); api.stage.appendChild(strip);

    var gp = api.group();
    var pbtn = {};
    Object.keys(PRE).forEach(function (k) {
      pbtn[k] = api.button(PRE[k].name, function () { setSeq(PRE[k].s, k); }, { toggle: true, pressed: k === st.key, parent: gp });
    });
    api.slider({ id: NAME + '-w', label: '창 크기', min: 7, max: 25, step: 2, value: st.w, format: function (v) { return v.toFixed(0) + '잔기'; }, onInput: function (v) { st.w = v; update(); } });
    api.slider({ id: NAME + '-th', label: '막 관통 기준', min: 1.0, max: 2.5, step: 0.1, value: st.th, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.th = v; update(); } });
    var lab = api.el('label'); lab.setAttribute('for', NAME + '-seq');
    var lt = api.el('span', null, '서열 직접 입력(한 글자 표기, 30~400잔기)');
    var ta = api.el('textarea'); ta.id = NAME + '-seq'; ta.rows = 3; ta.spellcheck = false;
    ta.style.cssText = 'width:100%;font:13px/1.35 var(--font-mono);padding:0.4rem;border:1px solid var(--fig-line);border-radius:6px;background:var(--fig-panel);color:var(--fig-ink);resize:vertical';
    lab.appendChild(lt); lab.appendChild(ta); lab.style.flex = '1 1 100%';
    api.controls.appendChild(lab);
    var gi = api.group();
    var msg = api.el('span', null, ''); msg.style.cssText = 'font-size:0.82rem;color:var(--fig-red)';
    api.button('입력한 서열 적용', function () {
      var s = ta.value.toUpperCase().replace(/[^A-Z]/g, '');
      var bad = s.replace(/[ACDEFGHIKLMNPQRSTVWY]/g, '');
      if (bad.length) { msg.textContent = '알 수 없는 글자: ' + bad.slice(0, 5); return; }
      if (s.length < 30 || s.length > 400) { msg.textContent = '30~400잔기여야 합니다(지금 ' + s.length + ')'; return; }
      msg.textContent = ''; setSeq(s, null);
    }, { parent: gi, primary: true });
    gi.appendChild(msg);
    var rTM = api.readout('막 관통 구간  '), rOri = api.readout('배향 예측  '), rCmp = api.readout('양옆 Lys+Arg (사이토졸 후보 : 내강 후보)  '), rGly = api.readout('내강 쪽 당화 자리  ');

    function setSeq(s, key) {
      st.seq = s; st.key = key;
      Object.keys(pbtn).forEach(function (q) { pbtn[q].setAttribute('aria-pressed', String(q === key)); });
      ta.value = s; update();
    }
    var SWAP = { K: 'E', E: 'K', R: 'D', D: 'R' };
    function buildStrip(A) {
      strip.innerHTML = '';
      var s = st.seq, inTM = new Array(s.length + 2).fill(false);
      A.tms.forEach(function (t) { for (var i = t[0]; i <= t[1]; i++) inTM[i] = true; });
      for (var i = 1; i <= s.length; i++) {
        var ch = s.charAt(i - 1), sw = SWAP[ch];
        var b = api.el(sw ? 'button' : 'span', null, ch);
        var col = (ch === 'K' || ch === 'R') ? 'var(--fig-blue)' : ((ch === 'D' || ch === 'E') ? 'var(--fig-red)' : 'var(--fig-ink)');
        b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:1.3rem;height:1.55rem;font:600 12px/1 var(--font-mono);border-radius:3px;padding:0;' +
          'color:' + col + ';background:' + (inTM[i] ? 'var(--fig-soft-amber)' : 'transparent') + ';border:1px solid ' + (sw ? col : 'transparent') + (sw ? ';cursor:pointer' : '');
        b.title = i + '번 ' + ch + (sw ? ' (누르면 ' + sw + ')' : '');
        if (sw) {
          b.type = 'button';
          b.setAttribute('aria-label', i + '번 ' + ch + ', 누르면 ' + sw + ' 로 바꿈');
          (function (idx, nw) { b.addEventListener('click', function () { var s2 = st.seq; st.seq = s2.slice(0, idx - 1) + nw + s2.slice(idx); st.key = null; Object.keys(pbtn).forEach(function (q) { pbtn[q].setAttribute('aria-pressed', 'false'); }); ta.value = st.seq; update(); var nb = strip.children[idx - 1]; if (nb && nb.focus) nb.focus(); }); })(i, sw);
        }
        if (i % 10 === 0) b.style.marginRight = '5px';
        strip.appendChild(b);
      }
    }
    function analyse() {
      var s = st.seq, n = s.length, h = (st.w - 1) / 2, sm = [];
      for (var c = h; c < n - h; c++) { var m = 0; for (var j = c - h; j <= c + h; j++) m += KD[s.charAt(j)]; sm.push([c + 1, m / st.w]); }
      var peaks = [], run = null;
      sm.forEach(function (p) {
        if (p[1] > st.th) { if (!run || p[1] > run[1]) run = run ? [p[0], p[1]] : [p[0], p[1]]; }
        else if (run) { peaks.push(run); run = null; }
      });
      if (run) peaks.push(run);
      var tms = [];
      peaks.forEach(function (pk) {
        var a = Math.max(1, pk[0] - h), b = Math.min(n, pk[0] + h), last = tms[tms.length - 1];
        if (last && a <= last[1] + 2) { last[1] = Math.max(last[1], b); last[2] = Math.max(last[2], pk[1]); } else tms.push([a, b, pk[1]]);
      });
      // 고리: 0 = N 말단 쪽, k = C 말단 쪽
      var loops = [], k = tms.length;
      for (var i = 0; i <= k; i++) {
        var a2 = i === 0 ? 1 : tms[i - 1][1] + 1, b2 = i === k ? n : tms[i][0] - 1;
        loops.push({ a: a2, b: b2, kr: 0, net: 0, fl: [] });
      }
      function count(a, b) {
        var kr = 0, net = 0;
        for (var q = a; q <= b; q++) { var ch = s.charAt(q - 1); if (ch === 'K' || ch === 'R') { kr++; net++; } else if (ch === 'D' || ch === 'E') net--; }
        if (a === 1 && b >= 1) net += 1;
        if (b === n && a <= n) net -= 1;
        return { kr: kr, net: net };
      }
      if (k) {
        loops.forEach(function (L, i) {
          var segs = [];
          if (i > 0) segs.push([L.a, Math.min(L.b, L.a + FLANK - 1)]);
          if (i < k) segs.push([Math.max(L.a, L.b - FLANK + 1), L.b]);
          if (segs.length === 2 && segs[1][0] <= segs[0][1]) segs = [[segs[0][0], segs[1][1]]];
          segs = segs.filter(function (g) { return g[1] >= g[0]; });
          L.fl = segs;
          segs.forEach(function (g) { var c2 = count(g[0], g[1]); L.kr += c2.kr; L.net += c2.net; });
        });
      }
      var odd = 0, even = 0, netO = 0, netE = 0;
      loops.forEach(function (L, i) { if (i % 2 === 0) { odd += L.kr; netO += L.net; } else { even += L.kr; netE += L.net; } });
      var nCyt = odd !== even ? odd > even : netO >= netE;
      var diff = odd !== even ? Math.abs(odd - even) : Math.abs(netO - netE);
      loops.forEach(function (L, i) { L.cyt = (i % 2 === 0) === nCyt; });
      // 당화 자리
      var gly = [];
      for (var g = 1; g <= n - 2; g++) {
        if (s.charAt(g - 1) === 'N' && s.charAt(g) !== 'P' && /[ST]/.test(s.charAt(g + 1))) {
          var li = -1;
          loops.forEach(function (L, i) { if (g >= L.a && g <= L.b) li = i; });
          if (li < 0) continue;
          var L2 = loops[li], dA = li > 0 ? g - L2.a + 1 : 1e9, dB = li < k ? L2.b - g + 1 : 1e9;
          gly.push({ pos: g, loop: li, lumen: k > 0 && !L2.cyt, near: Math.min(dA, dB) <= NEAR });
        }
      }
      return { sm: sm, tms: tms, loops: loops, odd: odd, even: even, netO: netO, netE: netE, nCyt: nCyt, tieByKR: odd === even, diff: diff, gly: gly, n: n };
    }

    var A = null;
    function update() { A = analyse(); buildStrip(A); draw(); }
    function minus(v) { return String(v).replace('-', '−'); }
    function sgn(v) { return v > 0 ? '+' + v : minus(v); }

    function draw() {
      if (!A) return;
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, n = A.n, s = st.seq;
      ctx.clearRect(0, 0, w, h);
      // ── 위: 소수성 도시
      var L = 44, R = w - 12, Tp = 16, B = narrow ? h * 0.36 : h * 0.4;
      var YMIN = -4, YMAX = 4.5;
      var X = function (i) { return L + (i - 0.5) / n * (R - L); };
      var Y = function (v) { return B - (v - YMIN) / (YMAX - YMIN) * (B - Tp); };
      var cw = (R - L) / n;
      A.loops.forEach(function (Lp) {
        Lp.fl.forEach(function (g) { ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X(g[0]) - cw / 2, Tp, (g[1] - g[0] + 1) * cw, B - Tp); });
      });
      A.tms.forEach(function (t) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(t[0]) - cw / 2, Tp, (t[1] - t[0] + 1) * cw, B - Tp); });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
      for (var v = -4; v <= 4; v += 2) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke(); ctx.fillText(minus(v), L - 5, Y(v)); }
      var step = n > 150 ? 50 : (n > 60 ? 20 : 10);
      ctx.textAlign = 'center';
      for (var i = step; i <= n; i += step) ctx.fillText(String(i), X(i), B + 11);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      A.sm.forEach(function (p, k) { var x = X(p[0]), y = Y(p[1]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(L, Y(st.th)); ctx.lineTo(R, Y(st.th)); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.translate(12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.fillText('창 평균 소수성', 0, 0); ctx.restore();
      // 양옆 순전하 숫자
      ctx.font = '600 11px ' + T.fontBody;
      A.loops.forEach(function (Lp) {
        Lp.fl.forEach(function (g) {
          var c2 = 0;
          for (var q = g[0]; q <= g[1]; q++) { var ch = s.charAt(q - 1); if (ch === 'K' || ch === 'R') c2++; else if (ch === 'D' || ch === 'E') c2--; }
          ctx.fillStyle = c2 > 0 ? T.figBlue : (c2 < 0 ? T.figRed : T.figMuted);
          ctx.fillText(sgn(c2), (X(g[0]) + X(g[1])) / 2, Y(-3.3));
        });
      });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      if (narrow) { ctx.fillText('노랑 막 관통 구간 · 빨간 점선 기준 ' + st.th.toFixed(1), 8, B + 25); ctx.fillText('파랑 양옆 15잔기(숫자 = K·R − D·E)', 8, B + 39); }
      else ctx.fillText('노랑 막 관통 구간 · 파랑 양옆 15잔기(숫자 = K·R − D·E) · 빨간 점선 기준 ' + st.th.toFixed(1), L, B + 25);
      // ── 아래: 위상 그림
      var top = narrow ? B + 54 : B + 42, bot = h - 8;
      var mY = (top + bot) / 2 + (narrow ? 0 : 4), th = 26;
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(8, mY - th / 2, w - 16, th);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(8, mY - th / 2); ctx.lineTo(w - 8, mY - th / 2); ctx.moveTo(8, mY + th / 2); ctx.lineTo(w - 8, mY + th / 2); ctx.stroke();
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('사이토졸', 12, top + 8);
      ctx.fillText('소포체 내강', 12, bot - 8);
      var k = A.tms.length;
      if (!k) {
        ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '13px ' + T.fontBody;
        ctx.fillText('기준을 넘는 구간이 없다 → 막 관통 구간 없음(가용성 단백질로 예측)', w / 2, mY);
        rTM.set('없음'); rOri.set('막 단백질로 볼 근거 없음'); rCmp.set('–'); rGly.set('–');
        return;
      }
      var amp = (bot - top) / 2 - th / 2 - 22;
      var x0 = 70, x1 = w - 70;
      var xs = A.tms.map(function (t, i) { return k === 1 ? w / 2 : x0 + 40 + (x1 - x0 - 80) * i / (k - 1); });
      var gap = k > 1 ? xs[1] - xs[0] : w;
      function side(cyt) { return cyt ? -1 : 1; }   // 위(사이토졸) = −
      function loopH(len) { return Math.min(amp, 14 + amp * Math.min(1, len / 40)); }
      // 각 고리를 점 배열로
      var paths = A.loops.map(function (Lp, i) {
        var sd = side(Lp.cyt), edge = mY + sd * th / 2, len = Lp.b - Lp.a + 1, H = loopH(len), pts = [];
        if (len <= 0) return { pts: [], Lp: Lp };
        if (i === 0 || i === k) {   // 말단 꼬리: 막에서 비스듬히 바깥으로
          var xa = xs[i === 0 ? 0 : k - 1], dir = i === 0 ? -1 : 1;
          var reach = Math.min(Math.max(gap * 0.45, 60), Math.max(60, 26 + len * 1.4), i === 0 ? xa - 30 : w - 30 - xa);
          for (var q = 0; q <= 20; q++) {
            var u = q / 20;
            pts.push([xa + dir * reach * u, edge + sd * H * Math.sin(u * Math.PI / 2) * 0.9]);
          }
          if (i === 0) pts.reverse();
        } else {
          var xa2 = xs[i - 1], xb = xs[i];
          for (var q2 = 0; q2 <= 24; q2++) {
            var u2 = q2 / 24, mt = 1 - u2;
            var bx = mt * mt * mt * xa2 + 3 * mt * mt * u2 * xa2 + 3 * mt * u2 * u2 * xb + u2 * u2 * u2 * xb;
            var by = edge + sd * 4 * H * mt * u2;
            pts.push([bx, by]);
          }
        }
        return { pts: pts, Lp: Lp };
      });
      function at(P, frac) { var f = Math.max(0, Math.min(1, frac)) * (P.length - 1), a = Math.floor(f), b = Math.min(P.length - 1, a + 1), t = f - a; return [P[a][0] + (P[b][0] - P[a][0]) * t, P[a][1] + (P[b][1] - P[a][1]) * t]; }
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
      paths.forEach(function (P) { if (!P.pts.length) return; ctx.beginPath(); P.pts.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); });
      // 막 관통 막대
      A.tms.forEach(function (t, i) {
        ctx.fillStyle = T.figRed; ctx.fillRect(xs[i] - 6, mY - th / 2 - 4, 12, th + 8);
      });
      // 말단 이름, 고리 K+R
      ctx.font = '700 13px ' + T.fontBody;
      var pN = paths[0].pts.length ? paths[0].pts[0] : [xs[0], mY + side(A.loops[0].cyt) * th / 2];
      var pC = paths[k].pts.length ? paths[k].pts[paths[k].pts.length - 1] : [xs[k - 1], mY + side(A.loops[k].cyt) * th / 2];
      ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText('N', pN[0] - 6, pN[1]);
      ctx.textAlign = 'left'; ctx.fillText('C', pC[0] + 6, pC[1]);
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      paths.forEach(function (P, i) {
        if (!P.pts.length) return;
        var m = at(P.pts, i === 0 ? 0.75 : (i === k ? 0.25 : 0.5)), sd = side(P.Lp.cyt);
        ctx.fillStyle = P.Lp.kr ? T.figBlue : T.figMuted;
        var lbl = 'K+R ' + P.Lp.kr;
        if (i === 0) { ctx.textAlign = 'right'; ctx.fillText(lbl, pN[0] - 4, pN[1] - sd * 18); }
        else if (i === k) { ctx.textAlign = 'left'; ctx.fillText(lbl, pC[0] + 4, pC[1] - sd * 18); }
        else { ctx.textAlign = 'center'; ctx.fillText(lbl, m[0], m[1] - sd * 14); }
      });
      // 당 사슬
      A.gly.forEach(function (gq) {
        if (!gq.lumen) return;
        var P = paths[gq.loop], Lp = P.Lp, len = Lp.b - Lp.a + 1;
        var frac = (gq.pos - Lp.a + 0.5) / len;
        var p = at(P.pts, frac);
        var y2 = p[1] + 16;
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], y2); ctx.lineTo(p[0] - 6, y2 + 7); ctx.moveTo(p[0], y2); ctx.lineTo(p[0] + 6, y2 + 7); ctx.stroke();
        [[p[0], y2], [p[0] - 6, y2 + 8], [p[0] + 6, y2 + 8]].forEach(function (c) {
          ctx.beginPath(); ctx.arc(c[0], c[1], 3.6, 0, 2 * Math.PI);
          if (gq.near) { ctx.fillStyle = T.figPanel || T.figPaper; ctx.fill(); ctx.stroke(); } else { ctx.fillStyle = T.figGreen; ctx.fill(); }
        });
        ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('N' + gq.pos, p[0], y2 + 20);
      });
      // ── 읽기
      rTM.set(A.tms.map(function (t) { return t[0] + '–' + t[1] + '번(봉우리 ' + t[2].toFixed(2) + ')'; }).join(', '));
      var nSide = A.nCyt ? 'N 말단 사이토졸' : 'N 말단 내강';
      var type = k === 1 ? (A.nCyt ? ' → Ⅱ형' : ' → Ⅲ형(N 말단 내강)') : ' → 다중 관통 ' + k + '회, C 말단 ' + (A.loops[k].cyt ? '사이토졸' : '내강');
      rOri.set(nSide + type + (A.diff <= 1 ? ' (차이가 작아 두 배향이 섞일 수 있음)' : ''));
      rCmp.set((A.nCyt ? A.odd + ' : ' + A.even : A.even + ' : ' + A.odd) + (A.tieByKR ? ' — 같아서 순전하 ' + sgn(A.nCyt ? A.netO : A.netE) + ' : ' + sgn(A.nCyt ? A.netE : A.netO) + ' 로 판정' : ''));
      var lum = A.gly.filter(function (g) { return g.lumen; }), cyt = A.gly.filter(function (g) { return !g.lumen; });
      rGly.set((lum.length ? lum.map(function (g) { return 'N' + g.pos + (g.near ? '(막에 가까워 약할 수 있음)' : ''); }).join(', ') : '없음') +
        (cyt.length ? ' · 사이토졸 쪽이라 당화 안 됨: ' + cyt.map(function (g) { return 'N' + g.pos; }).join(', ') : ''));
    }
    ta.value = st.seq;
    update();
    api.onResize(draw); api.onTheme(draw);
  },
});
