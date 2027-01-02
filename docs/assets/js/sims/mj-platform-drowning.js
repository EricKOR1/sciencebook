/* 퇴적·층서학 3 탄산염암과 증발암(③): 상대 해수면 상승 r, 빛의 감쇠 k_d, 최대 생산 P_m, 처음 수심을 바꾸며 익사 문턱 h* 와 대지의 운명을 본다 */
Sims.register('mj-platform-drowning', {
  title: '따라잡기와 익사 — 대지는 살아남는가',
  caption: '왼쪽 칸의 곡선은 생산 P(h), 세로선은 상대 해수면이 오르는 속도 r, 빈 동그라미는 둘이 같아지는 익사 문턱 h* 이다. 처음 수심을 20 m 와 30 m 로 바꾸어 문턱의 위와 아래에서 결말이 갈리는 것을 보고, ' +
    '이어 물을 흐리게 하거나(k_d) 최대 생산을 낮추면(P_m) 같은 대지의 문턱이 어떻게 옮겨 가는지 확인해 보자. 동그라미는 머무는 자리가 아니라 갈림길이다. 빛이 1 % 가 되는 깊이(점선)와도 다르다. ' +
    '단순화: 생산이 빛 하나로 정해지고 만든 것이 모두 그 자리에 쌓인다고 본 모형이다. 시동 지연, 옆으로 실려 나가는 퇴적물, 진흙이 바닥을 덮는 효과는 없다. I₀/I_k = 2000/300 으로 고정했다.',
  init: function (api) {
    var ID = 'mj-platform-drowning', K = 2000 / 300, HM = 80, TM = 20000, DT = 10;
    var st = { r: 4, k: 0.10, p: 10, h0: 20 }, cur = TM, tr = null;

    function P(h) { return st.p * Math.tanh(K * Math.exp(-st.k * h)); }
    function artanh(x) { return 0.5 * Math.log((1 + x) / (1 - x)); }
    function threshold() {                       // P(h*) = r. 없으면 null
      if (st.r <= 0) return Infinity;
      if (st.r >= P(0)) return null;
      return Math.log(K / artanh(st.r / st.p)) / st.k;
    }
    function solve() {                           // dh/dt = r − P(h), h ≥ 0. 두께는 수면에 닿으면 r 만큼만 쌓인다
      var h = st.h0, th = 0, H = [h], S = [0], hit = st.h0 <= 0 && st.r < P(0) ? 0 : null, i;
      for (i = 1; i <= TM / DT; i++) {
        var a = (st.r - P(h)) / 1000, hm = Math.max(0, h + a * DT / 2), d = (st.r - P(hm)) / 1000 * DT, n = h + d;
        if (n <= 0) { if (hit === null) hit = (i - 1 + h / Math.max(h - n, 1e-9)) * DT; n = 0; }
        th += st.r / 1000 * DT - (n - h); h = n; H.push(h); S.push(th);
      }
      tr = { H: H, S: S, hit: hit, hs: threshold() };
    }
    function verdict() {
      var x = tr.hs;
      if (x === null) return '문턱 없음(r ≥ P_m) — 얕은 곳에서도 뒤처져 익사로 간다';
      if (st.h0 <= 0) return '나란히 자라기 — 늘 수면 가까이';
      if (Math.abs(st.h0 - x) < 0.05) return '거의 문턱 위 — 아주 느리게 갈린다';
      if (st.h0 > x) return '익사 — 문턱보다 깊어 점점 깊어진다';
      return tr.hit === null ? '따라잡는 중 — 2만 년 안에는 수면에 닿지 않는다' : '따라잡기 — 수면에 닿는다';
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.62 : 0.56; },
      label: '왼쪽은 수심에 따른 생산 속도 곡선과 상승 속도의 세로선, 가운데는 수심과 시간의 곡선, 오른쪽은 대지의 단면이다. 세로축은 모두 아래로 깊어지는 수심이다.'
    });
    var ctx = cv.ctx;
    var rH = api.readout('익사 문턱 h* '), rV = api.readout('판정 '), rT = api.readout('수면에 닿는 때 '), rE = api.readout('지금 보는 때 ');
    function ch(k) { return function (v) { st[k] = v; cur = TM; stop(); solve(); draw(); }; }
    var sr = api.slider({ id: ID + '-r', label: '상대 해수면 상승 속도 r', min: 0, max: 20, step: 0.5, value: st.r, format: function (v) { return v.toFixed(1) + ' mm/년'; }, onInput: ch('r') });
    var sk = api.slider({ id: ID + '-k', label: '빛의 감쇠 계수 k_d', min: 0.04, max: 0.40, step: 0.01, value: st.k, format: function (v) { return v.toFixed(2) + ' /m'; }, onInput: ch('k') });
    var sp = api.slider({ id: ID + '-p', label: '최대 생산 속도 P_m', min: 1, max: 15, step: 0.5, value: st.p, format: function (v) { return v.toFixed(1) + ' mm/년'; }, onInput: ch('p') });
    var sh = api.slider({ id: ID + '-h', label: '처음 수심', min: 0, max: 60, step: 1, value: st.h0, format: function (v) { return v + ' m'; }, onInput: ch('h0') });
    function preset(h) { sr.set(4); sk.set(0.10); sp.set(10); sh.set(h); }
    var g = api.group();
    api.button('기본: 20 m 에서', function () { preset(20); }, { parent: g });
    api.button('30 m 에서', function () { preset(30); }, { parent: g });
    var g2 = api.group(), play = null, loop = null;
    if (!api.reduced) {
      play = api.button('시간 흐르게', function () { if (loop.wanted) stop(); else { if (cur >= TM) cur = 0; loop.play(); label(); } }, { primary: true, parent: g2 });
      loop = api.loop(function (dt) { cur = Math.min(TM, cur + dt * 2500); if (cur >= TM) stop(); draw(); });
      loop.pause();
    }
    api.button('2000년 뒤로', function () { stop(); cur = cur >= TM ? 2000 : Math.min(TM, Math.round(cur / 2000) * 2000 + 2000); draw(); }, { parent: g2 });
    function label() { if (play) play.textContent = loop.wanted ? '멈춤' : '시간 흐르게'; }
    function stop() { if (loop) loop.pause(); label(); }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, hs = tr.hs, h1 = Math.log(100) / st.k;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      var top = 50, bot = small ? h * 0.56 : h - 30, A, B, C;
      if (small) {
        var hf = (w - 34 - 26) / 2;
        A = { x: 34, w: hf, y0: top, y1: bot }; B = { x: 34 + hf + 26, w: hf - 12, y0: top, y1: bot }; C = { x: 34, w: w - 40, y0: h * 0.56 + 62, y1: h - 26 };
      } else {
        var u = (w - 44 - 30 - 30 - 6) / 3;
        A = { x: 44, w: u, y0: top, y1: bot }; B = { x: 74 + u, w: u, y0: top, y1: bot }; C = { x: 104 + 2 * u, w: u, y0: top, y1: bot };
      }
      function Y(p, d) { return p.y0 + d / HM * (p.y1 - p.y0); }
      function font(b, s) { ctx.font = (b ? '600 ' : '') + (s || 12) + 'px ' + t.fontBody; }
      function txt(s, x, y, a, c, b, halo) { font(b); ctx.textAlign = a || 'left'; if (halo !== false) { ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); } ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
      function frame(p, title, ax) {
        ctx.fillStyle = t.figPanel; ctx.fillRect(p.x, p.y0, p.w, p.y1 - p.y0);
        for (var d = 0; d <= HM; d += 20) { if (d) ln(p.x, Y(p, d), p.x + p.w, Y(p, d), t.figLine, 0.5); font(); ctx.textAlign = 'right'; ctx.fillStyle = t.figInk; ctx.fillText(String(d), p.x - 5, Y(p, d)); }
        txt(title, p.x + p.w / 2, p.y0 - 38, 'center', t.figInk, true, false);
        if (ax) txt(ax, p.x + p.w / 2, p.y0 - 24, 'center', t.figMuted, false, false);
      }
      function box(p) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(p.x, p.y0, p.w, p.y1 - p.y0); }
      function arrow(x, y1, y2, c) { ln(x, y1, x, y2, c, 2.4); var s = y2 > y1 ? 1 : -1; ctx.beginPath(); ctx.moveTo(x, y2 + s * 5); ctx.lineTo(x - 5, y2 - s * 4); ctx.lineTo(x + 5, y2 - s * 4); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }

      /* 1칸: 생산 곡선 */
      frame(A, '생산과 상승', '속도 (mm/년)');
      var VM = 20, X = function (v) { return A.x + v / VM * A.w; };
      for (i = 0; i <= VM; i += 5) { font(); ctx.fillStyle = t.figInk; ctx.textAlign = 'center'; ctx.fillText(String(i), X(i), A.y0 - 9); }
      if (h1 < HM) { ln(A.x, Y(A, h1), A.x + A.w, Y(A, h1), t.figAmber, 1.6, [2, 4]); txt('빛 1 %: ' + h1.toFixed(0) + ' m', A.x + A.w - 4, Y(A, h1) + (Y(A, h1) + 18 > A.y1 ? -9 : 10), 'right'); }
      ln(X(st.r), A.y0, X(st.r), A.y1, t.figInk, 2);
      ctx.beginPath(); for (i = 0; i <= 160; i++) ctx[i ? 'lineTo' : 'moveTo'](X(P(i / 2)), Y(A, i / 2)); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.6; ctx.stroke();
      var ax = A.x + A.w * 0.86, by = h1 < 45 ? A.y1 - 105 : A.y0 + 30;
      if (hs !== null && hs <= HM) {
        ln(A.x, Y(A, hs), A.x + A.w, Y(A, hs), t.figRed, 1.4, [7, 4]);
        ctx.beginPath(); ctx.arc(X(st.r), Y(A, hs), 6.5, 0, 6.2832); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.4; ctx.stroke();
        if (Y(A, hs) - A.y0 > 46) { arrow(ax, Y(A, hs) - 8, Y(A, hs) - 26, t.figGreen); txt('얕아진다', ax - 9, Y(A, hs) - 17, 'right'); }
        if (A.y1 - Y(A, hs) > 40) { arrow(ax, Y(A, hs) + 8, Y(A, hs) + 26, t.figRed); if (!(Math.abs(h1 + 4 - hs) * (A.y1 - A.y0) / HM < 34 && h1 < HM)) txt('깊어진다', ax - 9, Y(A, hs) + 17, 'right'); }
      } else if (hs === null) { arrow(ax, by, by + 36, t.figRed); txt('어디서나', A.x + A.w - 6, by + 54, 'right'); txt('깊어진다', A.x + A.w - 6, by + 69, 'right'); }
      else { arrow(ax, by + 38, by + 6, t.figGreen); txt('이 범위에서는', A.x + A.w - 6, by + 54, 'right'); txt('늘 얕아진다', A.x + A.w - 6, by + 69, 'right'); }
      box(A);
      txt('r', X(st.r) + (st.r > 18 ? -9 : 6), A.y1 - 10, st.r > 18 ? 'right' : 'left'); 
      txt('P(h)', Math.min(X(P(4)) + 5, A.x + A.w - 26), Y(A, 4), 'left', t.figBlue);

      /* 2칸: 수심–시간 */
      frame(B, '수심의 변화', '시간 (천 년)');
      var Z = function (y) { return B.x + y / TM * B.w; }, n = Math.round(cur / DT);
      for (i = 0; i <= 20; i += 5) { font(); ctx.fillStyle = t.figInk; ctx.textAlign = 'center'; ctx.fillText(String(i), Z(i * 1000), B.y0 - 9); }
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y0 - 2, B.w, B.y1 - B.y0 + 2); ctx.clip();
      if (hs !== null && hs <= HM) ln(B.x, Y(B, hs), B.x + B.w, Y(B, hs), t.figRed, 1.4, [7, 4]);
      ctx.beginPath(); for (i = 0; i < tr.H.length; i += 5) ctx[i ? 'lineTo' : 'moveTo'](Z(i * DT), Y(B, tr.H[i])); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.8; ctx.stroke();
      ln(Z(cur), B.y0, Z(cur), B.y1, t.figMuted, 1.2, [3, 3]);
      ctx.restore();
      if (tr.H[n] <= HM) { ctx.beginPath(); ctx.arc(Z(cur), Y(B, tr.H[n]), 5, 0, 6.2832); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figPanel; ctx.lineWidth = 1.5; ctx.stroke(); }
      box(B);
      if (tr.H[tr.H.length - 1] > HM) txt('80 m 아래로 벗어난다 ↓', B.x + B.w - 5, B.y1 - 11, 'right');

      /* 3칸: 대지 단면 — 수면은 제자리, 바닥이 가라앉는 것으로 그린다 */
      frame(C, '대지의 단면', null);
      txt(small ? '선은 2000년마다의 옛 꼭대기' : '선: 2000년마다의 꼭대기', C.x + C.w / 2, C.y0 - 20, 'center', t.figMuted, false, false);
      ctx.save(); ctx.beginPath(); ctx.rect(C.x, C.y0, C.w, C.y1 - C.y0); ctx.clip();
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(C.x, C.y0, C.w, C.y1 - C.y0);
      var hn = tr.H[n], sn = tr.S[n], c = C.x + C.w / 2, hw = C.w * 0.27, sl = C.w * 0.0042;
      function half(d) { return hw + (d - hn) * sl; }   // 비탈
      function slab(d1, d2, col) { ctx.beginPath(); ctx.moveTo(c - half(d1), Y(C, d1)); ctx.lineTo(c + half(d1), Y(C, d1)); ctx.lineTo(c + half(d2), Y(C, d2)); ctx.lineTo(c - half(d2), Y(C, d2)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.stroke(); }
      if (hn < HM + 5) {
        slab(hn + sn, Math.max(HM + 40, hn + sn + 1), t.figSoftViolet);
        if (sn > 0.05) slab(hn, hn + sn, t.figSoftAmber);
        for (i = 2000; i < cur; i += 2000) { var d = hn + sn - tr.S[Math.round(i / DT)]; if (d < HM + 2 && d > hn + 0.2) ln(c - half(d), Y(C, d), c + half(d), Y(C, d), t.figInk, 0.8); }
      }
      ln(C.x, Y(C, 0), C.x + C.w, Y(C, 0), t.figBlue, 2.5);
      ctx.restore(); box(C);
      if (hn >= HM) txt('꼭대기가 80 m 보다 깊다', c, Y(C, 40), 'center');
      else {
        if (hn > 9) txt('물 깊이 ' + hn.toFixed(1) + ' m', c, Y(C, hn / 2), 'center'); else if (hn < 0.05) txt('꼭대기가 수면에 있다', c, Y(C, 0) + 12 , 'center', t.figInk, false, true);
        if (hn + sn < HM - 8) txt('처음 바닥', c, Y(C, hn + sn) + 11, 'center');
      }
      ctx.save(); ctx.translate(9, Y(A, 30)); ctx.rotate(-Math.PI / 2); txt('수심 (m)', 0, 0, 'center', t.figInk, false, false); ctx.restore();
      txt(small ? '빛 하나로 정한 모형 — 시동 지연·옆 이동은 없다' : '빛 하나로 정한 간단한 모형이다 — 시동 지연·옆으로의 이동·진흙의 매몰은 넣지 않았다. 점선은 빛 1 % 깊이, 파선은 익사 문턱', w / 2, h - 10, 'center', t.figMuted, false, false);

      rH.set(hs === null ? '없음 (r ≥ P_m)' : hs === Infinity ? '없음 (r = 0)' : hs.toFixed(1) + ' m' + (hs > HM ? ' (축 밖)' : ''));
      rV.set(verdict());
      rT.set(tr.hit === null ? '2만 년 안에 없음' : tr.hit === 0 ? '처음부터 수면' : '약 ' + Math.round(tr.hit / 100) * 100 + '년 뒤');
      rE.set(Math.round(cur / 100) * 100 + '년, 수심 ' + tr.H[n].toFixed(1) + ' m');
    }
    solve(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
