/* 생화학 12 유전 정보의 흐름: lac 오페론의 결합 평형 계산기 — 억제자 수·IPTG·작동 유전자 K_d·포도당으로 1 − θ 와 상대 발현을 계산한다 */
Sims.register('mj-lac-operon-binding', {
  title: 'lac 오페론 — 억제자 몇 개와 K_d 가 어떻게 1000배 스위치가 될까?',
  caption: '세포 부피 1 fL 에서 분자 1개 = 1.66 nM 이다. 기본은 예제 9 의 단순 모형이다: 자유 억제자 농도 [R] 로 작동 유전자가 비어 있을 확률 1 − θ = K_d,eff/(K_d,eff + [R]) 를 구한다. ' +
    '유도 물질(IPTG)이 붙은 억제자의 분율 f = [I]ⁿ/(K_Iⁿ + [I]ⁿ)(K_I = 1 μM, 힐 계수 n = 1 또는 2)이고, 유효 K_d 는 1/K_d,eff = (1 − f)/K_d(없음) + f/K_d(결합)이다. ' +
    '‘세포당 개수’ 모드에서는 [R] = 개수 × 1.66 nM 로 보고 작동 유전자에 붙은 몫은 무시한다. ‘비특이적 DNA 결합 넣기’를 켜면 유전체 4.6×10⁶ bp 의 자리(약 7.6 mM)가 K_d = 10⁻⁶ M 로 억제자를 붙잡아 자유 억제자가 크게 준다(유도 물질이 붙어도 이 친화력은 같다고 가정). ' +
    '포도당이 없으면 cAMP–CAP 가 발현을 활성화 배율(기본 50배)만큼 높인다. 상대 발현 = (1 − θ) × (CAP 배율)/(최대 배율). 젖당이 있으면 유도 물질이 포화(f = 1)된 것으로 본다. 예제 9 단추는 자유 농도 모드로 원고의 값을 불러온다(Oᶜ 단추는 K_d(없음) = 10⁻⁸ M, K_d(결합) = 10⁻⁵ M 로 1000배 비를 유지). 모든 수치는 크기를 가늠하는 어림이다.',
  init: function (api) {
    var NA = 1.66e-9;            // 1 fL 에서 분자 1개의 농도(M)
    var KI = 1e-6;               // 억제자–유도 물질 K_d
    var SNS = 4.6e6 * NA;        // 비특이적 DNA 자리 농도(M)
    var KNS = 1e-6;
    var st = { mode: 1, n: 10, lfree: Math.log10(15e-9), liptg: -8.2, hill: 1, lk0: -13, lk1: -10, glu: false, cap: 50, ns: false };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.5 : 0.5; }, label: 'IPTG 농도에 따른 상대 발현 곡선과 네 가지 영양 조건의 표' });
    var ctx = cv.ctx;
    var rR = api.readout('자유 억제자  '), rF = api.readout('유도 물질 결합 분율 f  '), rK = api.readout('K_d,eff  '), rO = api.readout('1 − θ  '), rE = api.readout('상대 발현  ');
    var g1 = api.group();
    var mb = ['세포당 개수', '자유 농도 직접'].map(function (nm, k) { return api.button(nm, function () { st.mode = k; sync(); draw(); }, { toggle: true, pressed: k === st.mode, parent: g1 }); });
    var nsb = api.button('비특이적 DNA 결합 넣기', function () { st.ns = !st.ns; sync(); draw(); }, { toggle: true, pressed: false, parent: g1 });
    function sci(v, d) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
      if (m >= 9.995) { m /= 10; e += 1; }
      if (e >= -2 && e <= 2) { var ps = v.toPrecision(d || 2); return ps.indexOf('e') >= 0 ? String(+ps) : ps; }
      return m.toFixed(d ? d - 1 : 1) + '×10' + sup(e);
    }
    function sup(e) { var s = String(e), map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return s.split('').map(function (c) { return map[c]; }).join(''); }
    function conc(M) { return M >= 1e-3 ? (M * 1e3).toPrecision(3) + ' mM' : M >= 1e-6 ? (M * 1e6).toPrecision(3) + ' μM' : M >= 1e-9 ? (M * 1e9).toPrecision(3) + ' nM' : (M * 1e12).toPrecision(3) + ' pM'; }
    var sN = api.slider({ id: 'mj-lac-operon-binding-n', label: '세포당 억제자 사량체', min: 1, max: 100, step: 1, value: st.n, format: function (v) { return v + '개 = ' + (v * 1.66).toFixed(v < 10 ? 2 : 1) + ' nM'; }, onInput: function (v) { st.n = v; draw(); } });
    var sFr = api.slider({ id: 'mj-lac-operon-binding-free', label: '자유 억제자 [R]', min: -11, max: -6.5, step: 0.001, value: st.lfree, format: function (v) { return conc(Math.pow(10, v)); }, onInput: function (v) { st.lfree = v; draw(); } });
    var sI = api.slider({ id: 'mj-lac-operon-binding-iptg', label: 'IPTG', min: -8.2, max: -3, step: 0.02, value: st.liptg, format: function (v) { return v <= -8.1 ? '0' : conc(Math.pow(10, v)); }, onInput: function (v) { st.liptg = v; draw(); } });
    var g2 = api.group();
    var hb = [1, 2].map(function (h) { return api.button('힐 계수 ' + h, function () { st.hill = h; sync(); draw(); }, { toggle: true, pressed: h === 1, parent: g2 }); });
    var gb = api.button('포도당 있음', function () { st.glu = !st.glu; sync(); draw(); }, { toggle: true, pressed: false, parent: g2 });
    var s0 = api.slider({ id: 'mj-lac-operon-binding-k0', label: '작동 유전자 K_d (유도 물질 없음)', min: -14, max: -7, step: 0.05, value: st.lk0, format: function (v) { return sci(Math.pow(10, v)) + ' M'; }, onInput: function (v) { st.lk0 = v; draw(); } });
    var s1 = api.slider({ id: 'mj-lac-operon-binding-k1', label: '작동 유전자 K_d (유도 물질 결합)', min: -12, max: -4, step: 0.05, value: st.lk1, format: function (v) { return sci(Math.pow(10, v)) + ' M'; }, onInput: function (v) { st.lk1 = v; draw(); } });
    var sC = api.slider({ id: 'mj-lac-operon-binding-cap', label: 'CAP 활성화 배율', min: 1, max: 100, step: 1, value: st.cap, format: function (v) { return v + '배'; }, onInput: function (v) { st.cap = v; draw(); } });
    var g3 = api.group();
    function preset(free, k0, k1, n) {
      st.mode = 1; st.ns = false; st.hill = 1;
      sFr.set(Math.log10(free)); s0.set(Math.log10(k0)); s1.set(Math.log10(k1)); sI.set(-8.2);
      st.lfree = Math.log10(free); st.lk0 = Math.log10(k0); st.lk1 = Math.log10(k1);
      if (n) sN.set(n);
      sync(); draw();
    }
    api.button('예제 9 (1): [R] = 15 nM', function () { preset(15e-9, 1e-13, 1e-10); }, { parent: g3 });
    api.button('예제 9 (2): 1개 ≈ 1.7 nM', function () { preset(1.7e-9, 1e-13, 1e-10); }, { parent: g3 });
    api.button('예제 9 (3): Oᶜ (K_d = 10⁻⁸ M)', function () { preset(15e-9, 1e-8, 1e-5); }, { parent: g3 });
    function en(s, on) { s.input.disabled = !on; s.input.parentNode.style.opacity = on ? '' : '0.45'; }
    function sync() {
      mb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.mode)); });
      hb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k + 1 === st.hill)); });
      gb.setAttribute('aria-pressed', String(st.glu)); gb.textContent = st.glu ? '포도당 있음' : '포도당 없음';
      nsb.setAttribute('aria-pressed', String(st.ns && st.mode === 0));
      nsb.disabled = st.mode !== 0; nsb.style.opacity = st.mode === 0 ? '' : '0.45';
      en(sN, st.mode === 0); en(sFr, st.mode === 1);
    }
    function freeR() {
      if (st.mode === 1) return Math.pow(10, st.lfree);
      var tot = st.n * NA;
      return st.ns ? tot / (1 + SNS / KNS) : tot;
    }
    function frac(I) { if (I <= 0) return 0; var a = Math.pow(I / KI, st.hill); return a / (1 + a); }
    function model(I, glu) {
      var f = frac(I), K0 = Math.pow(10, st.lk0), K1 = Math.pow(10, st.lk1);
      var Keff = 1 / ((1 - f) / K0 + f / K1), R = freeR();
      var open = Keff / (Keff + R);
      var A = glu ? 1 : st.cap;
      return { f: f, Keff: Keff, open: open, expr: open * A / st.cap };
    }
    function iptg() { return st.liptg <= -8.1 ? 0 : Math.pow(10, st.liptg); }
    var T0;
    function txt(s, x, y, col, al, bold, size) {
      ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 640;
      ctx.clearRect(0, 0, w, h);
      var r1 = stk ? { x: 0, y: 0, w: w, h: h * 0.55 } : { x: 0, y: 0, w: w * 0.56, h: h };
      var r2 = stk ? { x: 0, y: h * 0.57, w: w, h: h * 0.43 } : { x: w * 0.58, y: 0, w: w * 0.42, h: h };
      // ── 곡선: x = log10 IPTG (−8 … −3), y = log10 상대 발현 (−8 … 0)
      var L = r1.x + 52, R = r1.x + r1.w - 10, Tp = r1.y + 24, B = r1.y + r1.h - 40;
      var X0 = -8, X1 = -3, Y0 = -8, Y1 = 0;
      var sx = function (x) { return L + (x - X0) / (X1 - X0) * (R - L); }, sy = function (y) { return B - (y - Y0) / (Y1 - Y0) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono;
      for (var e = X0; e <= X1; e++) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = e === X1 ? 'right' : e === X0 ? 'left' : 'center';
        var lab = e === -6 ? '1 μM' : e === -3 ? '1 mM' : e === -9 ? '1 nM' : '10' + sup(e);
        ctx.fillText(lab, sx(e), B + 14);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(sx(e), Tp); ctx.lineTo(sx(e), B); ctx.stroke(); ctx.restore();
      }
      for (var e2 = Y0; e2 <= Y1; e2 += 2) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(e2 === 0 ? '1' : '10' + sup(e2), L - 5, sy(e2) + 4);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(L, sy(e2)); ctx.lineTo(R, sy(e2)); ctx.stroke(); ctx.restore();
      }
      txt('IPTG (M, 로그)', (L + R) / 2, B + 32, T.figInk, 'center');
      ctx.save(); ctx.translate(r1.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); txt('상대 발현 (로그)', 0, 0, T.figInk, 'center'); ctx.restore();
      txt('IPTG–발현 곡선', L, r1.y + 15, T.figInk, 'left', true);
      function curve(glu, col, wd, dash) {
        ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
        ctx.beginPath();
        for (var j = 0; j <= 200; j++) {
          var lx = X0 + (X1 - X0) * j / 200, v = model(Math.pow(10, lx), glu).expr;
          var Y = sy(Math.max(Y0 - 1, Math.log10(v)));
          if (j) ctx.lineTo(sx(lx), Y); else ctx.moveTo(sx(lx), Y);
        }
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
      }
      curve(true, T.figMuted, 2, [6, 4]);
      curve(false, T.figBlue, 2.6);
      txt('실선: 포도당 없음 (CAP 켜짐)', L + 6, Tp + 14, T.figBlue, 'left', true, 11);
      txt('점선: 포도당 있음', L + 6, Tp + 28, T.figMuted, 'left', false, 11);
      // 현재 점
      var I = iptg(), cur = model(I, st.glu);
      var cx = I > 0 ? sx(Math.log10(I)) : L, cy = sy(Math.max(Y0, Math.log10(cur.expr)));
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      if (I === 0) txt('IPTG 0 (왼쪽 끝)', L + 8, cy - 8, T.figAmber, 'left', false, 11);
      // ── 표: 네 가지 영양 조건
      var x0 = r2.x + 8, y0 = r2.y + 18;
      txt('네 가지 영양 조건 (지금의 K_d·억제자 값)', x0, y0, T.figInk, 'left', true);
      var cols = [x0, x0 + r2.w * 0.40, x0 + r2.w * 0.66];
      var hy = y0 + 24;
      txt('조건', cols[0], hy, T.figMuted, 'left', false, 11); txt('1 − θ', cols[1], hy, T.figMuted, 'left', false, 11); txt('상대 발현', cols[2], hy, T.figMuted, 'left', false, 11);
      var rows = [['포도당 +, 젖당 −', true, 0], ['포도당 +, 젖당 +', true, 1], ['포도당 −, 젖당 −', false, 0], ['포도당 −, 젖당 +', false, 1]];
      var best = -1, bi = 0;
      var vals = rows.map(function (rw, k) {
        var f = rw[2], K0 = Math.pow(10, st.lk0), K1 = Math.pow(10, st.lk1), Keff = 1 / ((1 - f) / K0 + f / K1), op = Keff / (Keff + freeR());
        var ex = op * (rw[1] ? 1 : st.cap) / st.cap; if (ex > best) { best = ex; bi = k; } return [op, ex];
      });
      var rh = Math.min(30, (r2.h - 120) / 4);
      rows.forEach(function (rw, k) {
        var y = hy + 10 + (k + 1) * rh;
        if (k === bi) { ctx.fillStyle = T.figSoftAmber || T.figPanel; ctx.globalAlpha = 0.6; ctx.fillRect(x0 - 4, y - rh + 8, r2.w - 12, rh); ctx.globalAlpha = 1; }
        txt(rw[0], cols[0], y, T.figInk, 'left', false, 12);
        txt(sci(vals[k][0]), cols[1], y, T.figInk, 'left', false, 12);
        txt(sci(vals[k][1]), cols[2], y, k === bi ? T.figAmber : T.figInk, 'left', k === bi, 12);
      });
      var yb = hy + 10 + 5 * rh + 10;
      var on = model(0, st.glu).open, sat = model(1, st.glu).open;
      txt('유도 배율 (포화 ÷ 없음) = ' + sci(sat / on, 2), x0, yb, T.figViolet, 'left', true, 12);
      txt('상한: K_d 의 비 = ' + sci(Math.pow(10, st.lk1 - st.lk0), 2), x0, yb + 18, T.figMuted, 'left', false, 11);
      // 출력
      var Rf = freeR();
      rR.set(conc(Rf) + (st.mode === 0 && st.ns ? ' (비특이적 DNA 에 대부분 붙음)' : ''));
      rF.set(cur.f.toFixed(3));
      rK.set(sci(cur.Keff) + ' M');
      rO.set(sci(cur.open, 2));
      rE.set(sci(cur.expr, 2) + ' (최대 = 1)');
    }
    sync();
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
