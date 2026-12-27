/* 퇴적·층서학 7 ⑫: 방사성 탄소 보정 — 보정 곡선을 거꾸로 읽기
   달력 연대 θ 의 확률 ∝ Π exp(−(m_i − R − c(θ_i))²/2σ²). 앞선 정보는 모든 θ 가 똑같다고 놓고 곡선의 범위에서 1년 간격으로 합 1 이 되게 한다.
   시료 여럿: 첫째(가장 안쪽 나이테)가 θ, 다음은 100년씩 젊다. 둘째부터의 측정값은 '숨은 참 연대'에서 곡선이 주는 값 + R(우연한 오차 없음). */
Sims.register('mj-radiocarbon-calibration', {
  title: '방사성 탄소 보정 — 곡선의 꼴이 답의 폭을 정한다',
  caption: '왼쪽 종 모양은 잰 방사성 탄소 나이, 아래쪽 종 모양은 곡선으로 옮긴 달력 연대이다. 오차를 그대로 두고 측정값만 옮겨 보면 곡선이 가파른 곳에서는 좁게, 평탄한 곳에서는 넓게 번지거나 봉우리가 여럿이 된다. 저수지 효과를 키우면 빼지 않았을 때의 답(아래 칸의 점선)이 늙은 쪽으로 밀려난다. 시료 수를 늘리면 나이테 간격을 아는 나무처럼 여러 값을 곡선의 꼴에 한꺼번에 맞추어 폭이 준다. 시료가 둘 이상이고 가로선이 곡선과 여러 번 만나면 「첫 시료의 참 연대를 다음 만나는 곳으로」 단추가 켜진다. 만나는 곳 가운데 어느 것을 참으로 놓고 나머지 시료의 값을 만들지 바꾸는 단추이다. 세 곡선은 모두 연습용으로 지어낸 것이며 실제 대기의 값이 아니다. 곡선 자체의 오차는 넣지 않았고, 둘째 시료부터는 우연한 오차가 없는 값을 쓴다.',
  init: function (api) {
    var id = 'mj-radiocarbon-calibration-', XA = 10000, XB = 11400, YA = 8800, YB = 10000;
    var CV = {
      ex: { n: '예제 13 의 곡선', p: [[10000, 8900], [10200, 9050], [10400, 9250], [10600, 9480], [10800, 9520], [11000, 9480], [11200, 9540], [11400, 9900]] },
      st: { n: '곧은 곡선', p: [[10000, 8900], [11400, 9900]] },
      pl: { n: '평탄 구간이 긴 곡선', p: [[10000, 8900], [10300, 9400], [11000, 9420], [11400, 9900]] }
    };
    var s = { c: 'ex', m: 9500, sg: 30, R: 0, n: 1, k: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.42 : 0.68; }, label: '측정값의 분포, 보정 곡선, 달력 연대의 확률 분포' }), ctx = cv.ctx, T;
    function c(x) { var p = CV[s.c].p, i; for (i = 1; i < p.length - 1 && x > p[i][0]; i++); var a = p[i - 1], b = p[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    function cross(v) { var p = CV[s.c].p, o = [], i, a, b, x; for (i = 1; i < p.length; i++) { a = p[i - 1]; b = p[i]; if (a[1] === b[1]) continue; if ((v - a[1]) * (v - b[1]) <= 0) { x = a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]); if (!o.length || x - o[o.length - 1] > 0.5) o.push(x); } } return o; }
    // 띠 [lo, hi] 가 덮는 달력 연대: 조각마다 경계를 풀어 이어 붙인다
    function band(lo, hi) { var p = CV[s.c].p, o = [], i, a, b, u, w, m, L; for (i = 1; i < p.length; i++) { a = p[i - 1]; b = p[i]; m = b[1] - a[1]; if (Math.max(a[1], b[1]) < lo || Math.min(a[1], b[1]) > hi) continue; u = Math.max(0, Math.min((lo - a[1]) / m, (hi - a[1]) / m)); w = Math.min(1, Math.max((lo - a[1]) / m, (hi - a[1]) / m)); u = a[0] + u * (b[0] - a[0]); w = a[0] + w * (b[0] - a[0]); L = o[o.length - 1]; if (L && u - L[1] < 0.5) L[1] = w; else o.push([u, w]); } return o; }
    // truth: 둘째 시료부터의 값을 만드는 첫째 시료의 참 연대. used: 곡선 안에 드는 시료 수
    function used(th) { return Math.max(1, Math.min(s.n, 1 + Math.floor((th - XA) / 100))); }
    function post(m, th, nn) {
      var L = [], mx = -1e99, x, i, v, d, sum = 0;
      for (x = XA; x <= XB; x++) { v = 0; for (i = 0; i < nn; i++) { if (x - 100 * i < XA) { v = -1e99; break; } d = (i ? c(th - 100 * i) : m) - c(x - 100 * i); v -= d * d / (2 * s.sg * s.sg); } L.push(v); if (v > mx) mx = v; }
      L = L.map(function (q) { return Math.exp(q - mx); }); L.forEach(function (q) { sum += q; }); return L.map(function (q) { return q / sum; });
    }
    function hpd(P, f) { var ix = P.map(function (v, i) { return i; }).sort(function (a, b) { return P[b] - P[a]; }), S = {}, a = 0, i, n = 0; for (i = 0; i < ix.length && a < f; i++) { a += P[ix[i]]; S[ix[i]] = 1; n++; } var o = [], on = null; for (i = 0; i <= P.length; i++) { if (S[i]) { if (on === null) on = i; } else if (on !== null) { o.push([XA + on, XA + i - 1]); on = null; } } return { iv: o, n: n - 1 }; }
    function num(v) { v = Math.round(v); return v >= 10000 ? '1만' + (v > 10000 ? ' ' + (v - 10000) : '') : String(v); }
    function ivs(a) { return a.length ? a.map(function (q) { return q[1] - q[0] < 1 ? num(q[0]) : num(q[0]) + '~' + num(q[1]); }).join(', ') + '년 전' : '곡선 밖'; }
    function cut(o, lo, hi) { return o.length && ((hi > c(XB) && o[o.length - 1][1] >= XB) || (lo < c(XA) && o[0][0] <= XA)) ? ' (곡선이 끝나 그 바깥은 모른다)' : ''; }
    function text(t, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
    function line(p, col, w, dash) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
    function area(p, col) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
    var rM = api.readout('저수지 효과를 뺀 나이 '), rX = api.readout('가로선이 곡선과 만나는 곳 '), rB = api.readout('첫 시료의 ±1σ 띠가 덮는 달력 연대 '), rH = api.readout('확률 68 % 구간(높은 곳부터 모음) '), rU = api.readout('저수지 효과를 빼지 않으면 ');
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, x0 = nar ? 78 : 156, x1 = w - 24, y0 = 24, y1 = h * (nar ? 0.56 : 0.6), z0 = y1 + 14, z1 = h - 44, bw = nar ? 24 : 84;
      var v = s.m - s.R, X = function (a) { return x0 + (x1 - x0) * (XB - a) / (XB - XA); }, Y = function (a) { return y1 - (y1 - y0) * (a - YA) / (YB - YA); };
      var xs = cross(v), kk = xs.length ? s.k % xs.length : 0, inn = xs.length > 0, th = inn ? xs[kk] : (v > c(XB) ? XB : XA), nn = used(th), i, p, q;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.fillRect(x0, z0, x1 - x0, z1 - z0);
      for (i = XA; i <= XB; i += 200) { line([[X(i), y0], [X(i), z1]], T.figLine, 0.5); if (!nar || i % 400 === 200) text(num(i), X(i), z1 + 16, T.figInk, 'center', false, 12); }
      for (i = 8800; i <= 10000; i += 200) { line([[x0, Y(i)], [x1, Y(i)]], T.figLine, 0.5); text(String(i), x0 - bw - 6, Y(i) + 4, T.figInk, 'right', false, 12); }
      ctx.save(); ctx.beginPath(); ctx.rect(x0 - bw, y0, x1 - x0 + bw, z1 - y0); ctx.clip();
      ctx.fillStyle = T.figSoftRed; ctx.fillRect(x0, Y(v + s.sg), x1 - x0, Y(v - s.sg) - Y(v + s.sg));
      var bd = band(v - s.sg, v + s.sg); bd.forEach(function (b) { ctx.fillRect(X(b[1]), Y(v - s.sg), Math.max(1.5, X(b[0]) - X(b[1])), z1 - Y(v - s.sg)); });
      line([[x0, Y(v)], [x1, Y(v)]], T.figRed, 1.4, [6, 4]);
      function bell(m, col, fill, dash) { p = [[x0, Y(m + 4 * s.sg)]]; for (i = -40; i <= 40; i++) p.push([x0 - bw * 0.92 * Math.exp(-i * i / 200), Y(m - i / 10 * s.sg)]); p.push([x0, Y(m - 4 * s.sg)]); if (fill) area(p, fill); line(p, col, 2, dash); }
      if (s.R > 0) bell(s.m, T.figMuted, null, [5, 4]); bell(v, T.figRed, T.figSoftRed);
      line(CV[s.c].p.map(function (a) { return [X(a[0]), Y(a[1])]; }), T.figBlue, 3);
      for (i = 1; i < nn; i++) { q = th - 100 * i; line([[X(q), Y(c(q) + s.sg)], [X(q), Y(c(q) - s.sg)]], T.figInk, 1.6); ctx.beginPath(); ctx.arc(X(q), Y(c(q)), 4.5, 0, 7); ctx.fillStyle = T.figGreen; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke(); }
      xs.forEach(function (a, j) { ctx.beginPath(); ctx.arc(X(a), Y(v), 5, 0, 7); ctx.fillStyle = s.n > 1 && j !== kk ? T.figPaper : T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke(); });
      var P = inn ? post(v, th, nn) : null, xu = s.R > 0 ? cross(s.m) : [], U = xu.length ? post(s.m, 0, 1) : null, one = inn && nn > 1 ? post(v, th, 1) : null, mx = 0;
      [P, U, one].forEach(function (D) { if (D) D.forEach(function (a) { if (a > mx) mx = a; }); });
      function dist(D, col, fill, dash) { p = [[X(XB), z1]]; for (i = XB - XA; i >= 0; i -= 2) p.push([X(XA + i), z1 - (z1 - z0 - 26) * D[i] / mx]); p.push([X(XA), z1]); if (fill) area(p, fill); line(p.slice(1, -1), col, 2.4, dash); }
      if (P) dist(P, T.figGreen, T.figSoftGreen); if (one) dist(one, T.figAmber, null, [2, 4]); if (U) dist(U, T.figMuted, null, [6, 4]);
      ctx.restore(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeRect(x0, z0, x1 - x0, z1 - z0);
      text('방사성 탄소 나이 (년)', nar ? 6 : 10, 15, T.figInk, 'left', true); text('달력 연대 (년 전, 왼쪽이 오래된 쪽)', (x0 + x1) / 2, z1 + 35, T.figInk, 'center', true);
      text('연습용으로 지어낸 곡선', x1 - 8, y0 + 19, T.figBlue, 'right', true); if (!nar) text('잰 값의 분포', x0 - 8, y1 + 16, T.figRed, 'right');
      if (!inn) text('뺀 나이가 이 곡선의 범위 밖이다', (x0 + x1) / 2, (z0 + z1) / 2, T.figRed, 'center', true);
      else { var ly = z0 + 17; if (one) { text('점선: 첫 시료만 썼을 때', x0 + 8, ly, T.figAmber, 'left', false, 12); ly += 16; } if (U) { text('긴 점선: 저수지 효과를 빼지 않았을 때', x0 + 8, ly, T.figMuted, 'left', false, 12); } text('확률', x0 - 8, z0 + 17, T.figInk, 'right'); }
      rM.set(v + ' ± ' + s.sg + '년'); rX.set(xs.length ? xs.length + '곳 — ' + xs.map(num).join(', ') + '년 전' : '없음'); rB.set(ivs(bd) + cut(bd, v - s.sg, v + s.sg));
      if (P) { var H = hpd(P, 0.6827); rH.set(ivs(H.iv) + (s.n > 1 ? ' (시료 ' + nn + '개' + (nn < s.n ? ', 나머지는 곡선 밖' : '') + ')' : '')); } else rH.set('—');
      var bu = band(s.m - s.sg, s.m + s.sg); rU.set(s.R === 0 ? '효과가 0 이라 같다' : ivs(bu) + cut(bu, s.m - s.sg, s.m + s.sg));
      bk.disabled = s.n < 2 || xs.length < 2;
    }
    var yr = function (v) { return v + '년'; };
    var a1 = api.slider({ id: id + 'm', label: '잰 방사성 탄소 나이', min: 8950, max: 10600, step: 5, value: s.m, format: yr, onInput: function (v) { s.m = v; s.k = 0; draw(); } });
    var a2 = api.slider({ id: id + 's', label: '측정 오차 1σ', min: 10, max: 100, step: 1, value: s.sg, format: function (v) { return '±' + v + '년'; }, onInput: function (v) { s.sg = v; draw(); } });
    var a3 = api.slider({ id: id + 'r', label: '저수지 효과', min: 0, max: 800, step: 10, value: s.R, format: yr, onInput: function (v) { s.R = v; s.k = 0; draw(); } });
    var a4 = api.slider({ id: id + 'n', label: '순서를 아는 시료 수(100년 간격)', min: 1, max: 5, step: 1, value: s.n, format: function (v) { return v + '개'; }, onInput: function (v) { s.n = v; draw(); } });
    var g1 = api.group(), bt = {};
    function curve(k) { s.c = k; s.k = 0; Object.keys(bt).forEach(function (j) { bt[j].setAttribute('aria-pressed', j === k); }); draw(); }
    Object.keys(CV).forEach(function (k) { bt[k] = api.button(CV[k].n, function () { curve(k); }, { toggle: true, pressed: k === s.c, parent: g1 }); });
    var g2 = api.group();
    [['숯 가', 9150, 30, 0], ['숯 나', 9500, 30, 0], ['조개 다', 9550, 30, 400]].forEach(function (p) { api.button(p[0], function () { curve('ex'); a4.set(1); a2.set(p[2]); a3.set(p[3]); a1.set(p[1]); }, { parent: g2 }); });
    var bk = api.button('첫 시료의 참 연대를 다음 만나는 곳으로', function () { s.k++; draw(); }, { parent: g2 });
    api.onResize(draw); draw();
  }
});
