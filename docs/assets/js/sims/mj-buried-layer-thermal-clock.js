/* 퇴적·층서학 8 ⑧·⑨·⑮: 묻히고 솟는 층의 온도 역사, 시간–온도 지수, 폐쇄 온도를 지나 식은 때 */
Sims.register('mj-buried-layer-thermal-clock', {
  title: '묻힌 층의 열 시계 — 언제 가장 뜨거웠고, 얼마나 익었고, 언제 식었나',
  caption: '1억 5000만 년 전에 쌓인 층 하나를 따라간다. 신장 인자를 1 보다 크게 하면 처음에 땅이 뜨거워, 층이 가장 깊은 곳에 그대로 머물러도 뒤로 갈수록 식는다. 솟게 하면 약 110 ℃ 아래로 식은 때(인회석 핵분열 비적의 폐쇄 온도)가 남는다. 빨라지는 배수를 2 에서 6 으로 올려 보라. 두 배 규칙은 시간의 구실을 부풀린다 — 배수가 클수록 가장 뜨거운 짧은 구간이 지수를 거의 혼자 정한다. ' +
    '기울기 = 바탕값×[1+(β−1)e^(−t/τ)], τ = 46 백만 년은 예제 6 의 거친 어림식이며, 늘어남이 끝난 때를 층이 쌓인 때로 놓았다. 솟는 빠르기는 50 m/백만 년으로 고정했고, 솟기 시작하면 더 묻히지 않는다. 퇴적물이 열을 가리는 효과, 암상마다의 열전도도, 지각 속 방사성 열은 없으므로 몇 ℃의 차이에는 뜻을 두지 않는다. 폐쇄 온도도 실제로는 약 100~120 ℃의 폭이다.',
  init: function (api) {
    var ID = 'mj-buried-layer-thermal-clock', TT = 150, T0 = 15, TAU = 46, TC = 110, DT = 0.05;
    function base() { return { v: 40, zm: 3, up: 0, tu: 90, g: 25, b: 1, m: 2 }; }
    var st = base(), test = false, lock = false;
    var UPV = 0.05;   // 솟는 빠르기 km/백만 년
    function depth(s, t) {
      var z = Math.min(s.v / 1000 * t, s.zm);
      if (t > s.tu) { var z0 = Math.min(s.v / 1000 * s.tu, s.zm); z = Math.max(0, z0 - Math.min(s.up, UPV * (t - s.tu))); }   // 솟기 시작하면 더 묻히지 않는다
      return z;
    }
    function grad(s, t) { return s.g * (1 + (s.b - 1) * Math.exp(-t / TAU)); }
    function temp(s, t) {
      if (test) { return t < 40 ? 60 + t : t < 50 ? 100 + (t - 40) * 2 : 120; }
      return T0 + grad(s, t) * depth(s, t);
    }
    function tti(T, m) { return Math.pow(m, (Math.floor(T / 10 + 1e-9) * 10 - 100) / 10); }   // 10 ℃ 칸: 100~110 ℃ 칸이 1
    function calc(s) {
      var end = test ? 50 : TT, N = Math.round(end / DT), i, S = 0, o = { t: [], T: [], I: [], c15: null, c160: null, cool: null, Tm: -1, tm: 0, zm: 0, tz: 0 };
      for (i = 0; i <= N; i++) {
        var t = i * DT, T = temp(s, t), z = depth(s, t);
        if (i) { S += tti(temp(s, t - DT / 2), s.m) * DT; }
        if (T > o.Tm + 1e-9) { o.Tm = T; o.tm = t; } if (z > o.zm + 1e-9) { o.zm = z; o.tz = t; }
        if (o.c15 === null && S >= 15) o.c15 = t; if (o.c160 === null && S >= 160) o.c160 = t;
        if (i && o.T[i - 1] >= TC && T < TC) o.cool = t;
        o.t.push(t); o.T.push(T); o.I.push(S);
      }
      o.S = S; o.end = end; o.hot = o.Tm >= TC; if (T >= TC) o.cool = null; return o;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.78; }, label: '위는 온도를 배경에 깐 매몰 곡선, 아래는 시간–온도 지수의 누적 곡선이다. 두 그래프 모두 왼쪽이 옛날이다.' });
    var ctx = cv.ctx;
    var rT = api.readout('최고 온도 '), rZ = api.readout('가장 깊은 때 '), rI = api.readout('지금까지의 지수 '), rW = api.readout('15 를 지난 때 '), rX = api.readout('160 을 지난 때 '), rC = api.readout('110 ℃ 아래로 식은 때 ');
    function sl(key, id, label, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: step, value: st[key], format: f, onInput: function (v) { if (lock) return; test = false; st[key] = v; draw(); } }); }
    var S = {
      v: sl('v', 'rate', '매몰 속도', 20, 400, 5, function (v) { return v + ' m/백만 년'; }), zm: sl('zm', 'depth', '멈추는 깊이', 1, 5, 0.1, function (v) { return v.toFixed(1) + ' km'; }),
      up: sl('up', 'uplift', '솟는 양', 0, 3, 0.1, function (v) { return v.toFixed(1) + ' km'; }), tu: sl('tu', 'when', '솟기 시작한 때', 20, 90, 1, function (v) { return (TT - v) + '백만 년 전'; }),
      g: sl('g', 'grad', '바탕 지온 기울기', 15, 50, 1, function (v) { return v + ' ℃/km'; }), b: sl('b', 'beta', '신장 인자 β', 1, 3, 0.1, function (v) { return v.toFixed(1); }),
      m: sl('m', 'factor', '10 ℃마다 빨라지는 배수', 2, 6, 0.5, function (v) { return v.toFixed(1) + '배'; })
    };
    function put(o) { st = o; lock = true; Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); lock = false; }
    api.button('처음 값으로', function () { test = false; put(base()); draw(); }, { primary: true });
    api.button('뜨거웠다가 식는 열곡', function () { test = false; put({ v: 150, zm: 2.4, up: 0, tu: 90, g: 25, b: 2.5, m: 2 }); draw(); });
    api.button('묻혔다가 솟은 층', function () { test = false; put({ v: 50, zm: 4.5, up: 2.5, tu: 90, g: 25, b: 1, m: 2 }); draw(); });
    api.button('예제 7 의 온도 역사', function () { test = true; lock = true; st.m = 2; S.m.set(2); lock = false; draw(); });
    function ago(t, end) { return t === null ? '없음' : Math.round(end - t) === 0 ? '지금' : Math.round(end - t) + '백만 년 전'; }
    function sup(n) { return '10' + String(n).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); }
    function num(v) { return v >= 1e6 ? '약 ' + sup(Math.round(Math.log(v) / Math.LN10)) : v >= 100 ? v.toFixed(0) : v.toFixed(1); }
    function draw() {
      var o = calc(st), t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, end = o.end, i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b) { ctx.font = (b ? 'bold ' : '') + '12px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      var gw = w - 44 - 16, A = { x: 44, y: 46, w: gw, h: h * 0.52 - 46 }, B = { x: 44, y: h * 0.52 + 62, w: gw, h: h * 0.48 - 62 - 62 };
      var X = function (a) { return A.x + a / end * A.w; }, ymax = test ? 140 : 5, ymin = test ? 40 : 0, Y = function (z) { return A.y + (z - ymin) / (ymax - ymin) * A.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h); ctx.fillRect(B.x, B.y, B.w, B.h);
      lab(test ? '예제 7: 온도 역사를 그대로 넣음 (℃, 아래로 뜨겁다)' : '깊이 (km, 아래로 커진다)', 6, 14, 'left');
      if (!test) {   /* 온도 배경: 칸마다 붉기를 달리하고 등온선을 긋는다 */
        var n = 75; for (i = 0; i < n; i++) for (var j = 0; j < 40; j++) {
          var tm = (i + 0.5) / n * end, z = (j + 0.5) / 40 * 5, T = T0 + grad(st, tm) * z;
          ctx.globalAlpha = Math.min(0.55, Math.max(0, (T - 15) / 330)); ctx.fillStyle = t.figRed; var bx = Math.round(A.x + i / n * A.w), by = Math.round(A.y + j / 40 * A.h); ctx.fillRect(bx, by, Math.round(A.x + (i + 1) / n * A.w) - bx, Math.round(A.y + (j + 1) / 40 * A.h) - by);
        }
        ctx.globalAlpha = 1;
        [60, 110, 160, 210].forEach(function (T) {
          ctx.setLineDash(T === TC ? [] : [5, 4]); ctx.strokeStyle = t.figInk; ctx.lineWidth = T === TC ? 1.8 : 1; ctx.beginPath(); var on = false, lx = null, ly;
          for (var k = 0; k <= 150; k++) { var z = (T - T0) / grad(st, k / 150 * end); if (z > 5) { on = false; continue; } var px = A.x + k / 150 * A.w; if (on) ctx.lineTo(px, Y(z)); else ctx.moveTo(px, Y(z)); on = true; lx = px; ly = Y(z); }
          ctx.stroke(); ctx.setLineDash([]); if (lx !== null) lab(T + ' ℃', lx - 4, ly - 9, 'right');
        });
      }
      for (i = 0; i <= 5; i++) { var v = test ? 40 + i * 20 : i; ln(A.x - 4, Y(v), A.x, Y(v), t.figInk, 1); lab(String(v), A.x - 7, Y(v), 'right'); }
      var step = end > 60 ? 25 : 10;
      [A, B].forEach(function (P) { for (var a = 0; a <= end; a += step) { ln(X(end - a), P.y + P.h, X(end - a), P.y + P.h + 4, t.figInk, 1); lab(String(a), X(end - a), P.y + P.h + 14, 'center'); } ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(P.x, P.y, P.w, P.h); });
      ctx.strokeStyle = t.figBlue; ctx.lineWidth = 3.4; ctx.beginPath(); for (i = 0; i < o.t.length; i += 5) { var q = Y(test ? o.T[i] : depth(st, o.t[i])); if (i) ctx.lineTo(X(o.t[i]), q); else ctx.moveTo(X(o.t[i]), q); } ctx.stroke();
      function dot(tm, col) { ctx.beginPath(); ctx.arc(X(tm), Y(test ? temp(st, tm) : depth(st, tm)), 5.5, 0, 6.29); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke(); }
      function mark(s, tm, dy) { ctx.font = 'bold 12px ' + t.fontBody; var tw = ctx.measureText(s).width / 2, x = Math.min(Math.max(X(tm), A.x + tw + 5), A.x + A.w - tw - 5), y = Y(test ? temp(st, tm) : depth(st, tm)) + dy; y = Math.min(Math.max(y, A.y + 10), A.y + A.h - 10); lab(s, x, y, 'center', null, true); }
      if (o.cool !== null) { dot(o.cool, t.figGreen); mark('식은 때', o.cool, -16); }
      dot(o.tm, t.figRed); mark('가장 뜨거운 때 ' + Math.round(o.Tm) + ' ℃', o.tm, 18);
      /* 지수 */
      var mark2 = st.m === 2, lmax = Math.max(3, Math.ceil(Math.log(Math.max(o.S, 1)) / Math.LN10 + 0.05)), lmin = -1, YB = function (v) { return B.y + B.h - (Math.log(Math.max(v, 0.1)) / Math.LN10 - lmin) / (lmax - lmin) * B.h; };
      lab(small ? '시간–온도 지수 (쌓인 값, 로그 눈금)' : '시간–온도 지수 (쌓인 값, 로그 눈금) — 100~110 ℃ 칸의 빠르기를 1 로', 6, B.y - 16, 'left');
      var ls = Math.ceil((lmax - lmin) / 6); for (i = lmin; i <= lmax; i++) { if ((i - lmin) % ls) continue; var pv = Math.pow(10, i); ln(B.x, YB(pv), B.x + B.w, YB(pv), t.figLine, 0.6); lab(i < 0 ? '0.1' : i < 5 ? String(pv) : sup(i), B.x - 6, YB(pv), 'right'); }
      if (mark2) [[15, '15: 석유 창 들머리(어림)'], [160, '160: 끝 무렵(어림)']].forEach(function (r) { ln(B.x, YB(r[0]), B.x + B.w, YB(r[0]), t.figAccent, 1.6, [6, 4]); lab(r[1], B.x + 6, YB(r[0]) - 9, 'left', t.figAccent); });
      else lab(small ? '15·160 선은 두 배 규칙일 때만 긋는다' : '15·160 의 눈금은 두 배 규칙에 맞춘 것이라 긋지 않는다', B.x + B.w - 6, B.y + B.h - 28, 'right', t.figAccent);
      if (o.Tm > 250) lab(small ? '석유 창을 크게 넘은 지수에는 뜻이 없다' : '석유 창(약 70~150 ℃)을 크게 넘은 구간의 지수에는 뜻을 두지 않는다', B.x + B.w - 6, B.y + B.h - 11, 'right', t.figAccent);
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 3; ctx.beginPath(); var go = false; for (i = 0; i < o.t.length; i += 5) { if (o.I[i] < 0.1) continue; if (go) ctx.lineTo(X(o.t[i]), YB(o.I[i])); else ctx.moveTo(X(o.t[i]), YB(o.I[i])); go = true; } ctx.stroke(); ctx.restore();
      lab(test ? '시간 (백만 년, 120 ℃에 이른 때를 0 으로) — 왼쪽이 옛날' : '시간 (백만 년 전) — 왼쪽이 옛날', B.x + B.w / 2, B.y + B.h + 31, 'center');
      lab(small ? '두 배 규칙은 시간의 구실을 부풀린다 — 손으로 셈하는 어림' : '두 배 규칙은 시간의 구실을 부풀린다 — 열이 쌓이는 이치를 보는 어림이며 실제 성숙 모형이 아니다', 6, h - 10, 'left', t.figMuted);
      rT.set(Math.round(o.Tm) + ' ℃ (' + ago(o.tm, end) + ')'); rZ.set(test ? '—' : o.zm.toFixed(1) + ' km (' + ago(o.tz, end) + ')'); rI.set(num(o.S));
      rW.set(mark2 ? ago(o.c15, end) : '배수 2 에서만'); rX.set(mark2 ? ago(o.c160, end) : '배수 2 에서만');
      rC.set(o.cool !== null ? ago(o.cool, end) : o.hot ? '아직 110 ℃ 위' : '110 ℃에 이르지 않음');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
