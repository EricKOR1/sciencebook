/* 퇴적·층서학 8 ⑥: 층 넷의 두께·암상·연대·고수심·해수면을 바꾸며 압밀 되돌리기와 백스트리핑을 한다 */
Sims.register('mj-backstripping-bench', {
  title: '백스트리핑 작업대 — 층을 벗기고, 부풀리고, 무게를 걷어 낸다',
  caption: '「벗겨 보는 때」를 끌면 위층이 차례로 사라지고 아래층이 부푼다. 처음 화면은 예제 4 이다(이암이 다 쌓인 때 1.23 km, 지금 1.30 km). 압밀 되돌리기를 끄면 앞의 값이 0.87 km 로 줄어, 뒤 구간의 구조 침강이 실제보다 크게 나온다. 층의 자료를 바꾸거나 층을 더해 보고, 구간마다 적힌 빠르기가 어떻게 달라지는지 견주어 보라. 층을 더하면 새 층의 때가 아래층과 지금 사이에 고르게 놓이니, 자료의 값으로 고친다. ' +
    '지층 전체가 저마다 평형을 이룬다는 에어리 가정과, 공극률이 깊이만으로 정해진다는 지수 곡선을 쓴 셈이다. 판의 힘, 깎여 나간 층, 교결과 과압은 넣지 않았다. 고수심과 해수면은 각 층의 맨 위가 쌓인 때의 값이고, 침강이 시작한 때는 깊이 0 으로 놓는다.',
  init: function (api) {
    var ID = 'mj-backstripping-bench', RA = 3250, RW = 1030;
    var LI = { s: { n: '사암', n0: 0.49, c: 0.27, r: 2650 }, m: { n: '이암', n0: 0.63, c: 0.51, r: 2700 }, c: { n: '탄산염 이암', n0: 0.70, c: 0.52, r: 2700 } };
    function ex4() { return [{ on: 1, k: 'm', h: 1.5, a: 50, w: 200, E: 0 }, { on: 1, k: 's', h: 1.0, a: 0, w: 50, E: 0 }, { on: 0, k: 'm', h: 0.6, a: 0, w: 50, E: 0 }, { on: 0, k: 's', h: 0.4, a: 0, w: 20, E: 0 }]; }
    var L = ex4(), start = 100, sel = 0, opt = { dc: true, w: true, E: true }, now = 0, lock = false;
    function solid(z1, z2, q) { return (z2 - z1) - q.n0 / q.c * (Math.exp(-q.c * z1) - Math.exp(-q.c * z2)); }
    function bottom(z1, hs, q) { var z = z1 + hs, i; for (i = 0; i < 200; i++) z = z1 + hs + q.n0 / q.c * (Math.exp(-q.c * z1) - Math.exp(-q.c * z)); return z; }
    function run(o) {   // 맨 위층(지금)부터 알갱이 두께를 구하고, 때마다 다시 쌓는다
      var A = L.filter(function (x) { return x.on; }), n = A.length, hs = [], z = 0, i, k, out = [];
      for (i = n - 1; i >= 0; i--) { hs[i] = solid(z, z + A[i].h, LI[A[i].k]); z += A[i].h; }
      for (k = 0; k < n; k++) {
        var top = 0, mass = 0, st = [];
        for (i = k; i >= 0; i--) {
          var q = LI[A[i].k], bot = o.dc ? bottom(top, hs[i], q) : top + A[i].h, th = bot - top;
          mass += hs[i] * q.r + (th - hs[i]) * RW; st.push({ i: i, k: A[i].k, top: top, bot: bot, hs: hs[i] }); top = bot;
        }
        var w = o.w ? A[k].w / 1000 : 0, E = o.E ? A[k].E / 1000 : 0, rb = mass / top;
        out.push({ a: A[k].a, H: top, rb: rb, w: w, E: E, tot: top + w - E, Y: (RA - rb) / (RA - RW) * top + w - RA / (RA - RW) * E, st: st });
      }
      return out;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.66; }, label: '왼쪽은 고른 때의 지층 기둥, 오른쪽은 왼쪽이 옛날인 시간에 대한 총 침강과 구조 침강 곡선이다. 깊이는 아래로 커진다.' });
    var ctx = cv.ctx;
    var rA = api.readout('고른 때 '), rH = api.readout('퇴적층 두께 H '), rR = api.readout('평균 밀도 '), rT = api.readout('총 침강 '), rY = api.readout('구조 침강 Y '), rV = api.readout('구조 침강의 빠르기 ');
    function mm(v) { return String(v).replace('-', '−'); }
    var sN = api.slider({ id: ID + '-now', label: '벗겨 보는 때', min: 1, max: 4, step: 1, value: 2, format: function (v) { return v + '번 층까지 쌓인 때'; }, onInput: function (v) { if (lock) return; now = v - 1; draw(); } });
    var g1 = api.group(), sb = [];
    [0, 1, 2, 3].forEach(function (i) { sb[i] = api.button((i + 1) + '번 층', function () { sel = i; sync(); draw(); }, { toggle: true, pressed: i === 0, parent: g1 }); });
    var bOn = api.button('이 층 빼기', function () {
      if (sel === 0) return;
      if (L[sel].on) { for (var j = sel; j < 4; j++) L[j].on = 0; } else {   // 적어 둔 때는 그대로 두고, 새 층(과 자리가 모자라는 맨 위층)의 때만 그 아래층과 지금 사이를 고르게 나눠 둔다
        var p = count() - 1, m; while (p > 0 && L[p].a < sel - p) p--;
        var a0 = L[p].a = Math.max(L[p].a, sel - p); for (m = 0; m <= sel; m++) L[m].on = 1;
        for (m = p + 1; m <= sel; m++) L[m].a = Math.round(a0 * (sel - m) / (sel - p));
      }
      now = count() - 1; fixAges(); sync(); draw();
    });
    var g2 = api.group(), kb = {};
    Object.keys(LI).forEach(function (k) { kb[k] = api.button(LI[k].n, function () { L[sel].k = k; sync(); draw(); }, { toggle: true, pressed: false, parent: g2 }); });
    var sH = api.slider({ id: ID + '-h', label: '고른 층의 지금 두께', min: 0.1, max: 2.5, step: 0.01, value: 1.5, format: function (v) { return v.toFixed(2) + ' km'; }, onInput: function (v) { if (lock) return; L[sel].h = v; draw(); } });
    var sA = api.slider({ id: ID + '-a', label: '고른 층의 맨 위가 쌓인 때', min: 0, max: 148, step: 1, value: 50, format: function (v) { return v + '백만 년 전'; }, onInput: function (v) { if (lock) return; L[sel].a = v; fixAges(); sync(); draw(); } });
    var sW = api.slider({ id: ID + '-w', label: '그때의 고수심', min: 0, max: 1000, step: 10, value: 200, format: function (v) { return v + ' m'; }, onInput: function (v) { if (lock) return; L[sel].w = v; draw(); } });
    var sE = api.slider({ id: ID + '-e', label: '그때의 해수면(지금보다)', min: -100, max: 200, step: 10, value: 0, format: function (v) { return (v > 0 ? '+' : '') + mm(v) + ' m'; }, onInput: function (v) { if (lock) return; L[sel].E = v; draw(); } });
    var sS = api.slider({ id: ID + '-start', label: '퇴적이 시작한 때', min: 1, max: 150, step: 1, value: 100, format: function (v) { return v + '백만 년 전'; }, onInput: function (v) { if (lock) return; start = v; fixAges(); sync(); draw(); } });
    var g3 = api.group();
    var o1 = api.button('압밀 되돌리기', function () { opt.dc = !opt.dc; sync(); draw(); }, { toggle: true, pressed: true, parent: g3 });
    var o2 = api.button('고수심 보정', function () { opt.w = !opt.w; sync(); draw(); }, { toggle: true, pressed: true, parent: g3 });
    var o3 = api.button('해수면 보정', function () { opt.E = !opt.E; sync(); draw(); }, { toggle: true, pressed: true, parent: g3 });
    api.button('예제 4 값으로', function () { L = ex4(); start = 100; sel = 0; now = 1; opt = { dc: true, w: true, E: true }; sync(); draw(); }, { primary: true });
    function count() { return L.filter(function (x) { return x.on; }).length; }
    function fixAges() {   // 고른 층의 때를 지키면서 아래층은 더 오래, 위층은 더 젊게 맞춘다
      var n = count(), i; if (n > sel) L[sel].a = Math.min(148 - sel, Math.max(n - 1 - sel, L[sel].a));   // 아래층과 시작한 때가 150 안에 들어가게
      for (i = Math.min(sel, n - 1) - 1; i >= 0; i--) L[i].a = Math.max(L[i].a, L[i + 1].a + 1);
      for (i = Math.min(sel, n - 1) + 1; i < n; i++) L[i].a = Math.max(n - 1 - i, Math.min(L[i].a, L[i - 1].a - 1));
      start = Math.min(150, Math.max(start, L[0].a + 1));
    }
    function pr(b, v) { b.setAttribute('aria-pressed', v ? 'true' : 'false'); }
    function sync() {
      lock = true; var x = L[sel], n = count(), top = sel === 0;
      sb.forEach(function (b, i) { pr(b, i === sel); }); Object.keys(kb).forEach(function (k) { pr(kb[k], x.k === k); });
      sH.set(x.h); sA.set(x.a); sW.set(x.w); sE.set(x.E); sS.set(start); if (now > n - 1) now = n - 1; sN.set(now + 1);
      bOn.textContent = x.on ? '이 층과 위층 빼기' : '이 층까지 더하기'; bOn.disabled = top;
      pr(o1, opt.dc); pr(o2, opt.w); pr(o3, opt.E); lock = false;
    }
    function draw() {
      var n = count(); if (now > n - 1) { now = n - 1; lock = true; sN.set(now + 1); lock = false; }
      var R = run(opt), cur = R[now], t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      var F = { s: t.figSoftAmber, m: t.figSoftTeal, c: t.figSoftBlue };
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      var A = small ? { x: 40, y: 50, w: w - 56, h: h * 0.4 - 50 } : { x: 44, y: 50, w: w * 0.36 - 44, h: h - 104 };
      var G = small ? { x: 40, y: h * 0.4 + 92, w: w - 56, h: h * 0.6 - 186 } : { x: w * 0.36 + 54, y: 50, w: w * 0.64 - 70, h: h - 140 };
      function lab(s, x, y, al, col, b) { ctx.font = (b ? 'bold ' : '') + '12px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      var mx = 0, mn = 0; R.forEach(function (q) { mx = Math.max(mx, q.tot, q.Y); mn = Math.min(mn, q.Y, q.tot, -q.E); });
      var stp = mx > 6 ? 2 : mx > 2.6 ? 1 : 0.5, ymax = Math.ceil(mx * 1.04 / stp) * stp, ymin = mn < -0.005 ? -Math.ceil(-mn / stp) * stp : 0;
      function axis(P, YY) { for (var v = ymin; v <= ymax + 1e-9; v += stp) { ln(P.x, YY(v), P.x + P.w, YY(v), Math.abs(v) < 1e-9 ? t.figInk : t.figLine, Math.abs(v) < 1e-9 ? 1.2 : 0.6); lab(mm(+v.toFixed(1)), P.x - 6, YY(v), 'right'); } }
      /* 기둥: 깊이는 지금의 해수면에서 잰다 */
      var YA = function (z) { return A.y + (z - ymin) / (ymax - ymin) * A.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h); axis(A, YA);
      lab('깊이 (km, 지금의 해수면에서)', 6, 14, 'left'); lab((now + 1) + '번 층까지 쌓인 때: ' + (cur.a ? cur.a + '백만 년 전' : '지금'), 6, 33, 'left', null, true);
      var cx = A.x + 12, cw = Math.min(120, A.w - 96), sea = -cur.E, bed = cur.w - cur.E;
      ctx.fillStyle = t.figBlue; ctx.globalAlpha = 0.45; ctx.fillRect(cx, YA(sea), cw, YA(bed) - YA(sea)); ctx.globalAlpha = 1; ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(cx, YA(sea), cw, YA(bed) - YA(sea));
      cur.st.forEach(function (s) {
        var y1 = YA(bed + s.top), y2 = YA(bed + s.bot), nm = (s.i + 1) + ' ' + LI[s.k].n, x, y;
        ctx.fillStyle = F[s.k]; ctx.fillRect(cx, y1, cw, y2 - y1);
        ctx.save(); ctx.beginPath(); ctx.rect(cx, y1, cw, y2 - y1); ctx.clip(); ctx.strokeStyle = t.figMuted; ctx.fillStyle = t.figMuted; ctx.lineWidth = 0.8;
        for (y = Math.floor(y1 / 9) * 9, x = 0; y < y2; y += 9) {
          var od = Math.round(y / 9) % 2; for (var u = cx + (od ? 0 : 9); u < cx + cw; u += 18) {
            ctx.beginPath(); if (s.k === 's') { ctx.arc(u + 4, y + 4, 1.1, 0, 6.29); ctx.fill(); } else if (s.k === 'm') { ctx.moveTo(u, y + 4); ctx.lineTo(u + 8, y + 4); ctx.stroke(); } else { ctx.moveTo(u - 9, y); ctx.lineTo(u + 9, y); ctx.moveTo(u, y); ctx.lineTo(u, y + 9); ctx.stroke(); }
          }
        }
        ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(cx, y1, cw, y2 - y1);
        if (y2 - y1 > 15) lab(nm, cx + cw / 2, (y1 + y2) / 2, 'center', null, true);
        var ym = (y1 + y2) / 2, yy = YA(cur.Y); if (Math.abs(ym - yy) < 14) ym = yy + (ym < yy ? -14 : 14);   // 파선 Y 의 이름표와 겹치지 않게
        if (y2 - y1 > 12) lab((s.bot - s.top).toFixed(2) + ' km', cx + cw + 8, ym, 'left');
      });
      ln(cx - 6, YA(cur.Y), cx + cw + 16, YA(cur.Y), t.figRed, 2.4, [6, 4]); lab('Y', cx + cw + 19, YA(cur.Y), 'left', t.figRed, true);
      lab('파선 Y: 물만 있었다면 바닥이 있을 깊이', small ? 6 : 6, A.y + A.h + 18, 'left', t.figRed); lab('맨 위의 칸은 그때의 물', 6, A.y + A.h + 35, 'left', t.figMuted);
      /* 곡선 */
      var X = function (a) { return G.x + (start - a) / start * G.w; }, Y = function (z) { return G.y + (z - ymin) / (ymax - ymin) * G.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h); axis(G, Y);
      var ts = start > 80 ? 25 : start > 40 ? 20 : start > 15 ? 10 : start > 6 ? 5 : 1;
      for (var a = 0; a <= start; a += ts) { ln(X(a), G.y, X(a), G.y + G.h, t.figLine, 0.6); lab(String(a), X(a), G.y + G.h + 13, 'center'); }
      lab('시간 (백만 년 전) — 왼쪽이 옛날', G.x + G.w / 2, G.y + G.h + 31, 'center'); lab('침강 (km, 아래로 커진다)', G.x - 34, G.y - 36, 'left');
      ln(G.x, G.y - 17, G.x + 26, G.y - 17, t.figBlue, 2, [3, 3]); lab('총 침강', G.x + 31, G.y - 17); ln(G.x + 88, G.y - 17, G.x + 114, G.y - 17, t.figRed, 3); lab('구조 침강 Y', G.x + 119, G.y - 17);
      function curve(f, c, lw, d) { ctx.setLineDash(d); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(X(start), Y(0)); R.forEach(function (q) { ctx.lineTo(X(q.a), Y(q[f])); }); ctx.stroke(); ctx.setLineDash([]); }
      curve('tot', t.figBlue, 2, [3, 3]); curve('Y', t.figRed, 3, []);
      ln(X(cur.a), G.y, X(cur.a), G.y + G.h, t.figAccent, 1.4, [5, 4]);
      var pa = start, py = 0, V = [], lastR = -1e9, row = 0;
      R.forEach(function (q, i) {
        var v = (q.Y - py) * 1000 / (pa - q.a); V.push(v); [['tot', t.figBlue], ['Y', t.figRed]].forEach(function (o) { ctx.beginPath(); ctx.arc(X(q.a), Y(q[o[0]]), i === now ? 5.5 : 4, 0, 6.29); ctx.fillStyle = o[1]; ctx.fill(); });
        var s = fmt(v), xm = (X(pa) + X(q.a)) / 2; ctx.font = 'bold 12px ' + t.fontBody; var tw = ctx.measureText(s).width; xm = Math.min(Math.max(xm, G.x + tw / 2 + 3), G.x + G.w - tw / 2 - 3);
        row = xm - tw / 2 < lastR + 6 ? (row + 1) % 3 : 0; lab(s, xm, Y((py + q.Y) / 2) - 13 - row * 15, 'center', t.figRed, true); lastR = xm + tw / 2; pa = q.a; py = q.Y;
      });
      lab('곡선 곁의 수: 구간마다 구조 침강의 빠르기(m/백만 년)', small ? 6 : G.x - 34, G.y + G.h + 50, 'left', t.figMuted);
      lab('에어리 평형·공극률 곡선의 어림 — 판의 힘과 깎인 층은 뺐다', small ? 6 : G.x - 34, G.y + G.h + 67, 'left', t.figMuted);
      rA.set(cur.a ? cur.a + '백만 년 전' : '지금'); rH.set(cur.H.toFixed(2) + ' km'); rR.set(Math.round(cur.rb) + ' kg/m³'); rT.set(mm(cur.tot.toFixed(2)) + ' km'); rY.set(mm(cur.Y.toFixed(2)) + ' km'); rV.set(V.map(fmt).join(' → ') + ' m/백만 년');
    }
    function fmt(v) { var s = Math.abs(v) >= 20 ? v.toFixed(0) : v.toFixed(1); return mm(s.replace(/^-(0(\.0)?)$/, '$1')); }
    now = 1; fixAges(); sync(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
