/* 퇴적·층서학 5 ⑨ 자기 띠무늬 맞대기: 단면의 자극 기둥을 극성 연대표의 여러 자리에 대어 보고 구간별 속도의 흩어짐으로 후보를 고른다 */
Sims.register('mj-polarity-match', {
  title: '자기 띠무늬 맞대기',
  caption: '왼쪽 단면의 띠를 오른쪽 극성 연대표의 여러 자리에 대어 본다. 채운 칸이 정자극, 빈칸이 역자극이다. 처음 값은 예제 9 의 단면이라 온전한 띠가 하나뿐이고 후보가 여럿 남는다(예제의 화석 범위를 넣지 않아 답이 하나 더 있다). 화산재 고정점을 넣거나 볼 수 있는 두께를 늘려 띠를 여럿 넣으면 후보가 줄어든다. ' +
    '자리마다 띠의 두께를 연대표의 길이로 나누면 띠별 속도가 나오고, 속도의 표준편차를 평균으로 나눈 값이 흩어짐(변동 계수)이다. 속도가 바뀌거나 결층이 끼면 참 자리에서도 흩어짐이 커지고, 결층이 띠를 통째로 지우면 그대로 맞는 자리가 없어진다. ' +
    '후보에 없다고 틀린 자리라는 뜻은 아니다. 이때는 화석대나 침식면으로 결층부터 찾아 토막마다 따로 맞댄다. 단순화: 연대표는 258만 년 전까지 본문 표와 같고 그 앞도 약값이며, 수만 년짜리 아주 짧은 정자극기는 뺐다. 양 끝의 띠는 잘렸으므로 속도 셈에 넣지 않고 연대표의 칸 안에 들어가는지만 본다(여유 15 %). 흩어짐이 0.25 이하인 자리를 후보로 삼은 것과, 화산재와 어긋남 15만 년까지 받아들인 것은 이 화면의 약속이다.',
  init: function (api) {
    var E = [0, 0.78, 0.99, 1.07, 1.78, 1.95, 2.58, 3.03, 3.12, 3.21, 3.33, 3.60, 4.19, 4.30, 4.49, 4.63, 4.80, 4.90, 5.00, 5.24, 6.0];
    var NB = E.length - 1;                                  /* 띠 j: E[j]~E[j+1], j 가 짝수면 정자극 */
    function pol(j) { return j % 2 === 0 ? 'N' : 'R'; }
    var st = { T0: 2.25, a: 10, hc: 100, b: 10, hg: 3, g: 0, H: 6.7, ash: false, truth: false, pos: 0 };
    /* 높이 → 나이 */
    function dry(h) { var hc = Math.min(h, st.hc); return hc / st.a + (h > st.hc ? (h - st.hc) / st.b : 0); }
    function age(h, above) { return st.T0 - dry(h) - (st.g > 0 && (h > st.hg || (above && h >= st.hg)) ? st.g : 0); }
    function topH() {                                        /* 지금(0)을 넘지 않는 두께 */
      if (age(st.H, true) >= 0) return st.H;
      var lo = 0, hi = st.H; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (age(m, true) >= 0) lo = m; else hi = m; } return lo;
    }
    function section() {
      var H = topH(), cuts = [0, H], i, out = [];
      if (st.hg > 0 && st.hg < H && st.g > 0) cuts.push(st.hg);
      for (i = 1; i < NB; i++) {
        if (E[i] >= st.T0) continue;
        var lo = 0, hi = H; if (age(H, false) > E[i]) continue;
        for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (age(m, false) > E[i]) lo = m; else hi = m; }
        cuts.push(hi);
      }
      cuts.sort(function (p, q) { return p - q; });
      for (i = 1; i < cuts.length; i++) {
        if (cuts[i] - cuts[i - 1] < 1e-6) continue;
        var tm = age((cuts[i] + cuts[i - 1]) / 2), j = 0; while (j < NB - 1 && E[j + 1] < tm) j++;
        var last = out[out.length - 1];
        if (last && last.p === pol(j)) { last.h1 = cuts[i]; last.j1 = j; } else out.push({ p: pol(j), h0: cuts[i - 1], h1: cuts[i], j0: j, j1: j });
      }
      return { bands: out, H: H };
    }
    function stats(v) { if (v.length < 2) return null; var m = v.reduce(function (a, b) { return a + b; }, 0) / v.length; var s = Math.sqrt(v.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / v.length); return s / m; }
    /* 단면의 맨 아래 띠를 연대표의 띠 k 에 대었을 때. 위로 갈수록 젊은 띠(k-1, k-2 …) */
    function fit(sec, k) {
      var B = sec.bands, n = B.length, r = [], i, ok = true;
      for (i = 1; i < n - 1; i++) r.push((B[i].h1 - B[i].h0) / (E[k - i + 1] - E[k - i]));
      if (n < 3) return { k: k, rates: r, cv: null, ends: true, real: real(B, k), ash: null };
      var low = (B[0].h1 - B[0].h0) / r[0], up = (B[n - 1].h1 - B[n - 1].h0) / r[r.length - 1], kt = k - n + 1;
      if (k !== NB - 1 && low > (E[k + 1] - E[k]) * 1.15) ok = false;
      if (up > (E[kt + 1] - E[kt]) * 1.15) ok = false;
      var ha = ashH(sec), pa = null;
      for (i = 0; i < n; i++) if (ha >= B[i].h0 && ha <= B[i].h1) {
        if (i === 0) pa = E[k] + (B[0].h1 - ha) / r[0];
        else if (i === n - 1) pa = E[kt + 1] - (ha - B[i].h0) / r[r.length - 1];
        else pa = E[k - i + 1] - (ha - B[i].h0) / r[i - 1];
        break;
      }
      return { k: k, rates: r, cv: stats(r), ends: ok, real: real(B, k), ash: pa };
    }
    function real(B, k) { return B.every(function (b, i) { return b.j0 === k - i && b.j1 === k - i; }); }
    function ashH(sec) { return sec.H * 0.925; }
    function solve() {
      var sec = section(), n = sec.bands.length, all = [], k;
      for (k = n - 1; k < NB; k++) if (pol(k) === sec.bands[0].p) all.push(fit(sec, k));
      var ta = age(ashH(sec));
      var cand = all.filter(function (f) { return f.ends && (f.cv === null || f.cv <= 0.25) && (!st.ash || f.ash === null || Math.abs(f.ash - ta) <= 0.15); });
      cand.sort(function (p, q) { return (p.cv || 0) - (q.cv || 0) || p.k - q.k; });
      return { sec: sec, all: all, cand: cand, ta: ta, n: n };
    }
    this._core = { st: st, solve: solve, stats: stats, age: age };

    var id = 'mj-polarity-match-';
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.68; }, label: '왼쪽에 단면의 자극 기둥(높이), 가운데에 극성 연대표(0~600만 년 전, 위가 젊다)가 있고 지금 대어 본 자리를 잇는 선이 그어진다. 옆 칸에 띠별 속도와 후보 자리의 목록이 있다.' });
    var ctx = cv.ctx;
    var rP = api.readout('지금 대어 본 자리 '), rC = api.readout('띠별 속도의 흩어짐 '), rN = api.readout('남은 후보 '), rA = api.readout('화산재 ');
    function sl(k, label, min, max, step, fmt) { api.slider({ id: id + k, label: label, min: min, max: max, step: step, value: st[k], format: fmt, onInput: function (v) { st[k] = v; draw(); } }); }
    var rate = function (v) { return v + ' m/백만 년'; }, met = function (v) { return (+v).toFixed(1) + ' m'; };
    function ago(t) { return Math.round(t * 100) + '만 년 전'; }
    sl('T0', '단면 맨 아래의 참 나이', 1, 6, 0.05, ago);
    sl('H', '볼 수 있는 두께', 2, 100, 0.1, met);
    sl('a', '퇴적 속도', 5, 50, 1, rate);
    sl('hc', '속도가 바뀌는 높이', 0, 100, 0.5, function (v) { return v >= 100 ? '바뀌지 않음' : met(v); });
    sl('b', '바뀐 뒤의 속도', 5, 50, 1, rate);
    sl('hg', '결층의 높이', 0.5, 100, 0.5, met);
    sl('g', '결층의 길이', 0, 1, 0.01, function (v) { return v > 0 ? Math.round(v * 100) + '만 년' : '없음'; });
    api.button('젊은 자리로 밀기 ↑', function () { st.pos--; draw(); });
    api.button('오래된 자리로 밀기 ↓', function () { st.pos++; draw(); });
    api.button('흩어짐이 가장 작은 후보로', function () { var s = solve(); if (s.cand.length) st.pos = s.all.indexOf(s.cand[0]) < 0 ? 0 : s.all.map(function (f) { return f.k; }).indexOf(s.cand[0].k); draw(); }, { primary: true });
    api.button('화산재 고정점 넣기', function (b) { st.ash = !st.ash; b.setAttribute('aria-pressed', st.ash); draw(); }, { toggle: true });
    api.button('참 자리 보이기', function (b) { st.truth = !st.truth; b.setAttribute('aria-pressed', st.truth); draw(); }, { toggle: true });
    function where(f, n) {                                    /* 온전한 띠들이 놓이는 나이 폭 */
      if (n < 3) return ago(E[f.k + 1]) + ' ~ ' + ago(E[f.k - n + 1]);
      return Math.round(E[f.k] * 100) + '만~' + ago(E[f.k - n + 2]);
    }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, tall = w < 560, s = solve(), B = s.sec.bands, n = s.n, i;
      st.pos = Math.max(0, Math.min(s.all.length - 1, st.pos));
      var f = s.all[st.pos];
      ctx.clearRect(0, 0, w, h); ctx.font = '12px ' + t.fontBody;
      var top = 44, bot = tall ? h * 0.58 : h - 40, x1 = 48, cw = 50, x2 = tall ? w - cw - 50 : 250;
      var Yh = function (v) { return bot - v / s.sec.H * (bot - top); }, Yt = function (v) { return top + v / 6 * (bot - top); };
      function txt(q, x, y, al, col) { ctx.textAlign = al || 'left'; ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function box(p, x, a, b) { ctx.fillStyle = p === 'N' ? t.figBlue : t.figPanel; ctx.fillRect(x, a, cw, b - a); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x, a, cw, b - a); }
      txt('단면', x1 + cw / 2, 16, 'center'); txt('높이 (m)', x1 + cw / 2, 33, 'center', t.figMuted);
      txt('극성 연대표', x2 + cw / 2, 16, 'center'); txt('백만 년 전', x2 + cw / 2, 33, 'center', t.figMuted);
      if (f) {                                               /* 이음선 */
        ctx.fillStyle = t.figSoftAmber; ctx.beginPath();
        ctx.moveTo(x1 + cw, Yh(n > 1 ? B[0].h1 : 0)); ctx.lineTo(x2, Yt(E[f.k])); ctx.lineTo(x2, Yt(E[f.k - n + 2] || 0)); ctx.lineTo(x1 + cw, Yh(n > 1 ? B[n - 1].h0 : 0)); if (n > 2) ctx.fill();
        ctx.strokeStyle = t.figAmber; ctx.lineWidth = 1.6;
        for (i = 0; i < n - 1; i++) seg(x1 + cw, Yh(B[i].h1), x2, Yt(E[f.k - i]));
      }
      B.forEach(function (b) { box(b.p, x1, Yh(b.h1), Yh(b.h0)); });
      var lastY = 1e9;
      [0].concat(B.map(function (b) { return b.h1; })).forEach(function (v) { if (lastY - Yh(v) > 12) { txt(v.toFixed(1), x1 - 6, Yh(v) + 4, 'right'); lastY = Yh(v); } });
      for (i = 0; i < NB; i++) box(pol(i), x2, Yt(E[i]), Yt(E[i + 1]));
      for (i = 0; i <= 6; i++) { ctx.strokeStyle = t.figInk; seg(x2 + cw, Yt(i), x2 + cw + 5, Yt(i)); txt(String(i), x2 + cw + 9, Yt(i) + 4); }
      if (st.g > 0 && st.hg < s.sec.H && st.hg > 0) { ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.2; ctx.beginPath(); for (var x = x1 - 5; x <= x1 + cw + 5; x += 1.5) ctx[x === x1 - 5 ? 'moveTo' : 'lineTo'](x, Yh(st.hg) + 2.5 * Math.sin(x / 2)); ctx.stroke(); }
      if (st.ash) {
        ctx.strokeStyle = t.figRed; ctx.lineWidth = 3.4; seg(x1 - 3, Yh(ashH(s.sec)), x1 + cw + 3, Yh(ashH(s.sec)));
        ctx.setLineDash([5, 3]); ctx.lineWidth = 2.4; seg(x2 - 6, Yt(s.ta), x2 + cw + 6, Yt(s.ta)); ctx.setLineDash([]);
      }
      var tr = s.all.filter(function (q) { return q.real; })[0];
      if (st.truth && tr) { ctx.strokeStyle = t.figGreen; ctx.lineWidth = 4; seg(x2 + cw + 28, Yt(st.T0), x2 + cw + 28, Yt(age(s.sec.H, true))); }
      /* 범례 */
      ctx.fillStyle = t.figBlue; ctx.fillRect(x1 - 30, bot + 12, 16, 11); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(x1 - 30, bot + 12, 16, 11); txt('정자극', x1 - 9, bot + 22);
      ctx.fillStyle = t.figPanel; ctx.fillRect(x1 + 40, bot + 12, 16, 11); ctx.strokeRect(x1 + 40, bot + 12, 16, 11); txt('역자극', x1 + 61, bot + 22);
      if (st.ash) { ctx.strokeStyle = t.figRed; ctx.lineWidth = 3; seg(x1 + 110, bot + 18, x1 + 126, bot + 18); txt('화산재', x1 + 131, bot + 22); }
      if (st.truth && tr) { ctx.strokeStyle = t.figGreen; ctx.lineWidth = 4; seg(x1 + 184, bot + 12, x1 + 184, bot + 24); txt('참 자리', x1 + 191, bot + 22); }
      /* 옆 칸 */
      var px = tall ? 14 : 372, py = tall ? bot + 48 : 20, lh = 17;
      ctx.font = 'bold 13px ' + t.fontBody; txt('이 자리에서 띠별 속도 (아래 띠부터)', px, py); ctx.font = '12px ' + t.fontBody;
      if (n < 3) { txt('온전한 띠가 없어 속도를 셈할 수 없다.', px, py + lh); py += lh; }
      else {
        var line = '', mw = w - px - 10;
        f && f.rates.forEach(function (r, q) { var a = r.toFixed(1) + (q < f.rates.length - 1 ? ', ' : ' m/백만 년'); if (ctx.measureText(line + a).width > mw) { py += lh; txt(line, px, py); line = ''; } line += a; });
        py += lh; txt(line, px, py);
        if (f && !f.ends) { py += lh; txt('잘린 끝 띠가 연대표의 칸보다 길다 → 후보에서 뺀다', px, py, 'left', t.figRed); }
      }
      py += lh * 1.7; ctx.font = 'bold 13px ' + t.fontBody; txt('후보 자리 (온전한 띠가 놓이는 때 / 흩어짐)', px, py); ctx.font = '12px ' + t.fontBody;
      var room = Math.max(1, Math.floor((h - 8 - py) / lh) - 1);
      if (!s.cand.length) { py += lh; txt('기준에 드는 자리가 없다. 결층이나 속도의 변화가', px, py, 'left', t.figRed); py += lh; txt('크면 참 자리도 여기서 빠진다.', px, py, 'left', t.figRed); }
      s.cand.slice(0, room).forEach(function (c) {
        py += lh; txt((f && c.k === f.k ? '▶ ' : '· ') + where(c, n) + ' / ' + (c.cv === null ? '따질 수 없음' : c.cv.toFixed(2)) + (st.truth && c.real ? '  ← 참 자리' : ''), px, py);
      });
      if (s.cand.length > room) txt('… 밖에 ' + (s.cand.length - room) + '곳', px, py + lh);
      var note = !st.truth ? '' : !tr ? '띠의 차례가 연대표와 달라 그대로 맞는 자리가 없다.' : s.cand.indexOf(tr) < 0 ? '참 자리(' + where(tr, n) + ')는 기준을 벗어나 빠졌다.' : '';
      if (note) txt(note, px, Math.min(h - 6, py + lh * 2.2), 'left', t.figRed);
      rP.set(f ? where(f, n) : '없음(띠가 연대표보다 많다)');
      rC.set(!f || f.cv === null ? '따질 수 없음(온전한 띠 ' + Math.max(0, n - 2) + '개)' : f.cv.toFixed(2) + ' (온전한 띠 ' + (n - 2) + '개)');
      rN.set(s.cand.length + '곳');
      rA.set(st.ash ? s.sec.H && ashH(s.sec).toFixed(1) + ' m, ' + ago(s.ta) + (f && f.ash !== null ? ' — 이 자리라면 ' + ago(f.ash) + '이어야 한다' : '') : '넣지 않음');
    }
    var s0 = solve(); if (s0.cand.length) st.pos = s0.all.map(function (f) { return f.k; }).indexOf(s0.cand[0].k);
    api.onResize(draw); draw();
  }
});
