/* 유전학 2 ④: 경로를 고르면 16칸(또는 64칸)의 묶음과 F₂·검정 교배 비가 나오고, 무작위 표본을 여섯 모형으로 χ² 검정한다. '거꾸로 모드'에서는 숨은 경로를 맞힌다 */
Sims.register('mj-epistasis-pathway', {
  title: '경로를 그리면 비가 나온다 — 변형된 9 : 3 : 3 : 1 과 χ²',
  caption: '두 유전자의 관계(경로)를 고르면 퍼넷 격자가 표현형 색으로 칠해지고 F₂ 비와 검정 교배 비가 나온다. 표본 크기 n 을 바꾸어 뽑은 자료를 여섯 모형으로 χ² 검정해 보자(막대의 세로 눈금이 그 자유도의 임계값). 표현형 이름표 없이 개수만 보므로 무리를 큰 것부터 짝지어 검정하며, 예측이 같은 모형(예: 검정 교배의 13 : 3 과 15 : 1)은 자료로 가를 수 없다. \'세 유전자 직렬\'은 효소 셋이 모두 필요한 경우(64칸)이다. \'거꾸로 모드\'에서는 숨은 경로로 만든 자료를 보고 관계 단추를 눌러 경로를 맞힌다. 두 유전자는 독립적으로 분리하고 표본은 다항 분포에서 뽑는다고 가정했다.',
  init: function (api) {
    var BLACK = '#2b2b2b', YEL = '#e8c23a', LBLUE = '#8fb4ea';
    // 각 모형: n 개 유전자의 우성 유무(배열) → 표현형 번호
    var M = {
      serial: { name: '직렬 효소', genes: 2, f: function (d) { return d[0] && d[1] ? 0 : 1; }, ph: ['보라', '흰'], col: ['figViolet', '#f7f7f4'] },
      recepi: { name: '열성 상위', genes: 2, f: function (d) { return d[0] ? (d[1] ? 0 : 1) : 2; }, ph: ['아구티', '검정', '흰'], col: ['figAmber', BLACK, '#f7f7f4'] },
      domepi: { name: '우성 상위', genes: 2, f: function (d) { return d[0] ? 0 : (d[1] ? 1 : 2); }, ph: ['흰', '노랑', '초록'], col: ['#f7f7f4', YEL, 'figGreen'] },
      supp: { name: '우성 억제자', genes: 2, f: function (d) { return (!d[0] && d[1]) ? 1 : 0; }, ph: ['흰', '색'], col: ['#f7f7f4', 'figViolet'] },
      dup: { name: '병렬 중복', genes: 2, f: function (d) { return (d[0] || d[1]) ? 0 : 1; }, ph: ['삼각', '달걀꼴'], col: ['figTeal', 'figSoftTeal'] },
      add: { name: '누적 효과', genes: 2, f: function (d) { return 2 - (d[0] ? 1 : 0) - (d[1] ? 1 : 0); }, ph: ['원반', '공', '긴'], col: ['figBlue', LBLUE, 'figPanel'] },
      serial3: { name: '세 유전자 직렬', genes: 3, f: function (d) { return d[0] && d[1] && d[2] ? 0 : 1; }, ph: ['색', '흰'], col: ['figViolet', '#f7f7f4'] },
    };
    var ORDER = ['serial', 'recepi', 'domepi', 'supp', 'dup', 'add', 'serial3'];
    var CAND = ['serial', 'recepi', 'domepi', 'supp', 'dup', 'add'];
    var LET = ['A', 'B', 'C'];
    function gametes(n) { var o = []; for (var m = 0; m < (1 << n); m++) { var g = []; for (var i = 0; i < n; i++) g.push(!((m >> (n - 1 - i)) & 1)); o.push(g); } return o; }
    function gname(g) { return g.map(function (u, i) { return u ? LET[i] : LET[i].toLowerCase(); }).join(''); }
    function counts(key, cross) {
      var m = M[key], gs = gametes(m.genes), c = m.ph.map(function () { return 0; });
      if (cross === 'tc') gs.forEach(function (g) { c[m.f(g)]++; });
      else gs.forEach(function (g1) { gs.forEach(function (g2) { c[m.f(g1.map(function (u, i) { return u || g2[i]; }))]++; }); });
      return c;
    }
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    function ratioStr(c) { var g = c.reduce(function (a, b) { return gcd(a, b); }); return c.map(function (v) { return v / g; }).join(' : '); }
    var CRIT = { 1: 3.84, 2: 5.99, 3: 7.81 };

    // 재현 가능한 난수
    var seed = 20261219;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

    var st = { key: 'serial', cross: 'f2', n: 200, obs: null, reverse: false, hidden: null, reveal: false, msg: '' };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '경로 모형, 퍼넷 격자, 표본과 χ² 막대' });
    var ctx = cv.ctx;
    var rF2 = api.readout('F₂ 비 '), rTC = api.readout('검정 교배 비 '), rObs = api.readout('표본 '), rMsg = api.readout('');

    var g1 = api.group();
    var btns = ORDER.map(function (k) {
      return api.button(M[k].name, function () { choose(k); }, { toggle: true, pressed: k === st.key, parent: g1 });
    });
    var sl = api.slider({ id: 'mj-epistasis-pathway-n', label: '표본 크기 n', min: 20, max: 1000, step: 10, value: 200,
      format: function (v) { return v + ' 개체'; }, onInput: function (v) { st.n = v; sample(); draw(); } });
    var g2 = api.group();
    var bF2 = api.button('표본: F₂', function () { st.cross = 'f2'; sync(); sample(); draw(); }, { toggle: true, pressed: true, parent: g2 });
    var bTC = api.button('표본: 검정 교배', function () { st.cross = 'tc'; sync(); sample(); draw(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('다시 뽑기', function () { sample(); draw(); }, { primary: true, parent: g2 });
    var g3 = api.group();
    var bRev = api.button('거꾸로 모드', function () { st.reverse = !st.reverse; if (st.reverse) newPuzzle(); else { st.msg = ''; } sync(); sample(); draw(); }, { toggle: true, pressed: false, parent: g3 });
    var bNew = api.button('새 문제', function () { newPuzzle(); sample(); draw(); }, { parent: g3 });
    var bAns = api.button('정답 보기', function () { st.reveal = true; st.msg = '정답: ' + M[st.hidden].name; draw(); readouts(); }, { parent: g3 });

    function trueKey() { return st.reverse ? st.hidden : st.key; }
    function newPuzzle() { st.hidden = CAND[Math.floor(rnd() * CAND.length)]; st.reveal = false; st.msg = '관계 단추를 눌러 숨은 경로를 맞혀 보자'; }
    function choose(k) {
      if (st.reverse) {
        if (st.reveal) return;
        var ok = k === st.hidden;
        st.msg = ok ? '맞음 — ' + M[k].name : M[k].name + '(이)가 아니다. 다시 골라 보자';
        if (ok) st.reveal = true;
        draw(); readouts(); return;
      }
      st.key = k; sync(); sample(); draw();
    }
    function sync() {
      btns.forEach(function (b, i) { b.setAttribute('aria-pressed', (!st.reverse && ORDER[i] === st.key) ? 'true' : 'false'); b.disabled = st.reverse && ORDER[i] === 'serial3'; });
      bF2.setAttribute('aria-pressed', st.cross === 'f2' ? 'true' : 'false'); bTC.setAttribute('aria-pressed', st.cross === 'tc' ? 'true' : 'false');
      bRev.setAttribute('aria-pressed', st.reverse ? 'true' : 'false');
      bNew.disabled = !st.reverse; bAns.disabled = !st.reverse;
    }
    function sample() {
      var c = counts(trueKey(), st.cross), tot = c.reduce(function (a, b) { return a + b; }, 0);
      var o = c.map(function () { return 0; });
      for (var i = 0; i < st.n; i++) { var u = rnd() * tot, acc = 0; for (var j = 0; j < c.length; j++) { acc += c[j]; if (u < acc) { o[j]++; break; } } }
      st.obs = o; readouts();
    }
    function chi(obs, key) {
      var c = counts(key, st.cross);
      if (c.length !== obs.length) return null;
      var tot = c.reduce(function (a, b) { return a + b; }, 0), n = obs.reduce(function (a, b) { return a + b; }, 0);
      var o = obs.slice().sort(function (a, b) { return b - a; }), e = c.slice().sort(function (a, b) { return b - a; }).map(function (v) { return n * v / tot; });
      var x = 0; for (var i = 0; i < o.length; i++) x += (o[i] - e[i]) * (o[i] - e[i]) / e[i];
      return { x: x, df: o.length - 1, pred: ratioStr(c) };
    }
    function readouts() {
      var k = trueKey(), hide = st.reverse && !st.reveal;
      rF2.set(hide ? '?' : ratioStr(counts(k, 'f2')));
      rTC.set(hide ? '?' : ratioStr(counts(k, 'tc')));
      rObs.set((st.cross === 'f2' ? 'F₂ ' : '검정 교배 ') + st.obs.join(' : ') + ' (n = ' + st.n + ')');
      rMsg.set(st.msg || (M[k].name + ' 모형'));
    }

    function col(T, c) { return T[c] || c; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var L = narrow ? { x: 0, y: 0, w: w, h: h * 0.48 } : { x: 0, y: 0, w: w * 0.44, h: h };
      var R = narrow ? { x: 0, y: h * 0.5, w: w, h: h * 0.5 } : { x: w * 0.47, y: 0, w: w * 0.53, h: h };
      drawLeft(T, L); drawRight(T, R);
    }
    function txt(T, s, x, y, o) {
      o = o || {}; ctx.fillStyle = o.color || T.figInk; ctx.textAlign = o.align || 'center';
      ctx.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px ' + (o.mono ? T.fontMono : T.fontBody); ctx.fillText(s, x, y);
    }
    function box(T, s, x, y, fill, stroke) {
      ctx.font = '12px ' + T.fontBody; var bw = ctx.measureText(s).width + 14;
      ctx.fillStyle = fill || T.figPaper; ctx.strokeStyle = stroke || T.figLine; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.rect(x - bw / 2, y - 11, bw, 22); ctx.fill(); ctx.stroke();
      txt(T, s, x, y + 4); return bw;
    }
    function arr(T, x1, y1, x2, y2, lab, c) {
      c = c || T.figInk; ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(a) + 4 * Math.sin(a), y2 - 8 * Math.sin(a) - 4 * Math.cos(a));
      ctx.lineTo(x2 - 8 * Math.cos(a) - 4 * Math.sin(a), y2 - 8 * Math.sin(a) + 4 * Math.cos(a)); ctx.closePath(); ctx.fill();
      if (lab) txt(T, lab, (x1 + x2) / 2, (y1 + y2) / 2 - 6, { bold: true, color: T.figAccent, size: 13 });
    }
    function tbar(T, x1, y1, x2, y2) {
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1), dx = 7 * Math.sin(a), dy = -7 * Math.cos(a);
      ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x2 + dx, y2 + dy); ctx.lineTo(x2 - dx, y2 - dy); ctx.stroke();
    }
    function drawPath(T, k, r) {
      var y = r.y + 46, x0 = r.x + 12, W = r.w - 24, cx = function (f) { return x0 + W * f; };
      if (st.reverse && !st.reveal) { box(T, '숨은 경로 ?', r.x + r.w / 2, y); return; }
      if (k === 'serial' || k === 'serial3') {
        var nodes = k === 'serial' ? ['전구', '중간', '보라'] : ['전구', '중간1', '중간2', '색소'], n = nodes.length;
        nodes.forEach(function (s, i) { box(T, s, cx(0.1 + 0.8 * i / (n - 1)), y, i === n - 1 ? T.figSoftViolet : null, i === n - 1 ? T.figViolet : null); });
        for (var i = 0; i < n - 1; i++) arr(T, cx(0.1 + 0.8 * i / (n - 1)) + 24, y, cx(0.1 + 0.8 * (i + 1) / (n - 1)) - 26, y, LET[i]);
      } else if (k === 'recepi') {
        box(T, '전구', cx(0.1), y); box(T, '검정 색소', cx(0.5), y, T.figSoftAmber, T.figAmber); box(T, '아구티 띠', cx(0.88), y, T.figSoftAmber, T.figAmber);
        arr(T, cx(0.1) + 22, y, cx(0.5) - 36, y, 'A'); arr(T, cx(0.5) + 36, y, cx(0.88) - 34, y, 'B');
      } else if (k === 'domepi') {
        box(T, '전구', cx(0.1), y); box(T, '초록', cx(0.5), y, T.figSoftGreen, T.figGreen); box(T, '노랑', cx(0.88), y, T.figSoftAmber, T.figAmber);
        arr(T, cx(0.1) + 22, y, cx(0.5) - 24, y); arr(T, cx(0.5) + 24, y, cx(0.88) - 24, y, 'B');
        tbar(T, cx(0.3) - 22, y - 16, cx(0.3) - 2, y - 4); txt(T, 'A', cx(0.3) - 28, y - 14, { bold: true, color: T.figAccent, size: 13 });
      } else if (k === 'supp') {
        box(T, '전구', cx(0.15), y); box(T, '색소', cx(0.8), y, T.figSoftViolet, T.figViolet);
        arr(T, cx(0.15) + 22, y, cx(0.8) - 24, y, 'B');
        box(T, 'A 억제자', cx(0.47), y + 40, T.figSoftRed, T.figRed); tbar(T, cx(0.47), y + 28, cx(0.47), y + 3);
      } else if (k === 'dup') {
        box(T, '전구', cx(0.15), y); box(T, '같은 산물', cx(0.8), y, T.figSoftTeal, T.figTeal);
        arr(T, cx(0.15) + 22, y - 4, cx(0.8) - 36, y - 4, 'A'); arr(T, cx(0.15) + 22, y + 6, cx(0.8) - 36, y + 6);
        txt(T, 'B', (cx(0.15) + cx(0.8)) / 2, y + 22, { bold: true, color: T.figAccent, size: 13 });
      } else if (k === 'add') {
        box(T, 'A 산물', cx(0.12), y); txt(T, '+', cx(0.27), y + 4, { bold: true }); box(T, 'B 산물', cx(0.42), y);
        arr(T, cx(0.55), y, cx(0.64), y); txt(T, '양 2 / 1 / 0', cx(0.66), y - 4, { align: 'left' }); txt(T, '원반 / 공 / 긴', cx(0.66), y + 12, { align: 'left', color: T.figMuted });
      }
    }
    function drawLeft(T, r) {
      var k = trueKey(), m = M[k], hide = st.reverse && !st.reveal;
      txt(T, hide ? '경로: ?' : '경로 — ' + m.name, r.x + r.w / 2, r.y + 16, { bold: true, size: 13 });
      drawPath(T, k, r);
      var gs = gametes(m.genes), n = gs.length;
      var top = r.y + 92, avail = Math.min(r.w - 40, r.h - (top - r.y) - 40), cs = Math.floor(avail / n), gx = r.x + (r.w - cs * n) / 2 + 12;
      ctx.font = (n > 4 ? 9 : 11) + 'px ' + T.fontBody;
      var showHead = cs >= 26;
      if (!showHead) txt(T, '생식세포 ' + n + '종 × ' + n + '종', r.x + r.w / 2, top - 4, { size: 11, color: T.figMuted });
      for (var i = 0; i < n && showHead; i++) {
        txt(T, gname(gs[i]), gx + i * cs + cs / 2, top - 4, { size: n > 4 ? 10 : 11, color: T.figMuted });
        txt(T, gname(gs[i]), gx - 4, top + i * cs + cs / 2 + 4, { size: n > 4 ? 10 : 11, color: T.figMuted, align: 'right' });
      }
      for (i = 0; i < n; i++) for (var j = 0; j < n; j++) {
        var g = gs[i].map(function (u, q) { return u || gs[j][q]; }), p = m.f(g);
        ctx.fillStyle = hide ? T.figPaper : col(T, m.col[p]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.6;
        ctx.fillRect(gx + j * cs, top + i * cs, cs, cs); ctx.strokeRect(gx + j * cs, top + i * cs, cs, cs);
      }
      // 범례
      var ly = top + n * cs + 18, c = counts(k, 'f2');
      if (hide) { txt(T, '격자는 정답을 고르면 보인다', r.x + r.w / 2, ly, { color: T.figMuted }); return; }
      var lx = r.x + 16;
      m.ph.forEach(function (name, q) {
        ctx.fillStyle = col(T, m.col[q]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.8;
        ctx.fillRect(lx, ly - 10, 12, 12); ctx.strokeRect(lx, ly - 10, 12, 12);
        var s = name + ' ' + c[q]; txt(T, s, lx + 16, ly, { align: 'left' }); ctx.font = '12px ' + T.fontBody; lx += ctx.measureText(s).width + 34;
      });
    }
    function drawRight(T, r) {
      var o = st.obs, n = st.n;
      txt(T, (st.cross === 'f2' ? 'F₂' : '검정 교배') + ' 표본 (n = ' + n + ')', r.x + r.w / 2, r.y + 16, { bold: true, size: 13 });
      // 표본 막대
      var hide = st.reverse && !st.reveal, k = trueKey(), m = M[k];
      var bx = r.x + 16, bw = r.w - 32, by = r.y + 28;
      var acc = 0;
      o.forEach(function (v, q) {
        var x = bx + bw * acc / n, ww = bw * v / n; acc += v;
        ctx.fillStyle = hide ? [T.figSoftBlue, T.figSoftAmber, T.figSoftGreen, T.figSoftViolet][q] : col(T, m.col[q]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.8; ctx.fillRect(x, by, ww, 22); ctx.strokeRect(x, by, ww, 22);
        if (ww > 26) txt(T, String(v), x + ww / 2, by + 15, { color: (!hide && (m.col[q] === BLACK || m.col[q] === 'figViolet' || m.col[q] === 'figTeal' || m.col[q] === 'figBlue' || m.col[q] === 'figGreen')) ? '#ffffff' : (!hide && (m.col[q] === '#f7f7f4' || m.col[q] === YEL || m.col[q] === LBLUE) ? '#1d2638' : T.figInk), size: 11 });
      });
      // χ² 막대
      var top = by + 50, rows = CAND.concat(st.key === 'serial3' && !st.reverse ? ['serial3'] : []), rh = Math.min(30, (r.h - (top - r.y) - 34) / rows.length);
      var lx = r.x + 96, rx = r.x + r.w - 46, XMAX = 20;
      var sx = function (v) { return lx + (rx - lx) * Math.min(v, XMAX) / XMAX; };
      txt(T, '모형(예측)', r.x + 4, top - 6, { align: 'left', color: T.figMuted, size: 11 });
      txt(T, 'χ² (0~20)', (lx + rx) / 2, top - 6, { color: T.figMuted, size: 11 });
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      [0, 5, 10, 15, 20].forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), top); ctx.lineTo(sx(v), top + rh * rows.length); ctx.stroke(); txt(T, String(v), sx(v), top + rh * rows.length + 13, { size: 11, color: T.figMuted, mono: true }); });
      rows.forEach(function (key, i) {
        var y = top + i * rh, res = chi(o, key), c = counts(key, st.cross);
        txt(T, ratioStr(counts(key, 'f2')), r.x + 4, y + rh / 2 + 1, { align: 'left', size: 12, bold: true });
        txt(T, st.cross === 'tc' ? '(' + ratioStr(c) + ')' : '', r.x + 4, y + rh / 2 + 13, { align: 'left', size: 11, color: T.figMuted });
        if (!res) { txt(T, '표현형 수가 다름', lx + 4, y + rh / 2 + 4, { align: 'left', size: 11, color: T.figMuted }); return; }
        var cr = CRIT[res.df], rej = res.x > cr;
        ctx.fillStyle = rej ? T.figSoftRed : T.figSoftGreen; ctx.strokeStyle = rej ? T.figRed : T.figGreen; ctx.lineWidth = 1;
        var hh = Math.max(8, rh - 12); ctx.fillRect(lx, y + (rh - hh) / 2, sx(res.x) - lx, hh); ctx.strokeRect(lx, y + (rh - hh) / 2, sx(res.x) - lx, hh);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(cr), y + 2); ctx.lineTo(sx(cr), y + rh - 2); ctx.stroke();
        txt(T, res.x >= 100 ? res.x.toFixed(0) : res.x.toFixed(2), rx + 4, y + rh / 2 + 4, { align: 'left', size: 11, mono: true, color: rej ? T.figRed : T.figGreen });
      });
      var fy = top + rh * rows.length + 28;
      txt(T, '세로 눈금 = 임계값(df 1: 3.84, df 2: 5.99) · 초록 = 기각 안 됨', r.x + r.w / 2, fy, { size: 11, color: T.figMuted });
    }

    api.onResize(draw);
    sync(); sample(); draw();
  },
});
