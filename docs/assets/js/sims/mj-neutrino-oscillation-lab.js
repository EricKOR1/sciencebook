/* 핵·입자물리학 6 ⑫·⑬ 중성미자 진동 실험실: 두 맛 생존 확률 P(L/E) 와 검출기 스펙트럼, 실험 단추, 세 맛(PMNS, 진공) 맛 조성의 거리 변화 */
Sims.register('mj-neutrino-oscillation-lab', {
  title: '중성미자 진동 실험실 — L/E 를 고르면 재는 Δm² 가 정해진다',
  caption: '두 맛 모드에서 섞임각 θ, Δm², 에너지 E, 기선 L 을 바꾸면 위 칸의 생존 확률 P = 1 − sin²2θ sin²(1.267 Δm² L/E) 곡선(가로축 L/E, 로그 눈금)과 지금의 L/E 점이 움직이고, 아래 칸에는 원천 스펙트럼(점선, 진동 없음)에 P 를 곱한 검출 스펙트럼(색칠, 진동 있음)이 나온다. ' +
    '실험 단추는 L·E 와 그 실험이 주로 재는 Δm²·섞임각(본문 ⑬ 표의 값)을 맞춘다. 진동은 L/E 가 π/(2 × 1.267 Δm²) 근처일 때 가장 크게 보이고, 그보다 훨씬 크면 빠른 출렁임이 평균되어 1 − sin²2θ/2 로 보인다. ' +
    '세 맛 모드는 PMNS 매개변수(sin²θ₁₂ 0.31, sin²θ₂₃ 0.5, sin²θ₁₃ 0.022, Δm²₂₁ 7.5×10⁻⁵, Δm²₃₁ 2.5×10⁻³ eV², 정상 순서)와 CP 위상 δ 로 처음 맛의 조성이 거리에 따라 바뀌는 모습을 보여 준다. ' +
    '단순화: 진공 진동만 계산하고 물질 효과(MSW)는 넣지 않았다. 원자로 스펙트럼은 4 MeV 에 봉우리가 있는 모식적 가우스(1.8 MeV 문턱 아래는 0), 가속기·대기 빔은 고른 E 에 봉우리가 있는 모식적 분포이다. 그래프의 각 화소는 그 폭 안의 위상으로 평균했다.',
  init: function (api) {
    var K = 1.267;
    var st = { th: 45, ldm: Math.log10(2.5e-3), lE: Math.log10(0.6), lL: Math.log10(295), mode: 2, f0: 0, dcp: 0, pos: 1, playing: false, preset: 'T2K' };
    var lock = false;
    var PM = { s12: 0.31, s23: 0.5, s13: 0.022, d21: 7.5e-5, d31: 2.5e-3 };

    function dm2() { return Math.pow(10, st.ldm); }
    function E() { return Math.pow(10, st.lE); }
    function L() { return Math.pow(10, st.lL); }
    function s22() { var t = st.th * Math.PI / 180; return Math.pow(Math.sin(2 * t), 2); }
    function Psurv(LE) { var p = K * dm2() * LE; return 1 - s22() * Math.pow(Math.sin(p), 2); }
    // 위상 [a, b] 에서 sin² 의 평균
    function avgSin2(a, b) { if (Math.abs(b - a) < 1e-9) return Math.pow(Math.sin(a), 2); return 0.5 - (Math.sin(2 * b) - Math.sin(2 * a)) / (4 * (b - a)); }
    function PsurvBin(LE1, LE2) { return 1 - s22() * avgSin2(K * dm2() * LE1, K * dm2() * LE2); }

    // ── 세 맛(진공, 정상 순서) ──
    function pmns() {
      var s12 = Math.sqrt(PM.s12), c12 = Math.sqrt(1 - PM.s12), s23 = Math.sqrt(PM.s23), c23 = Math.sqrt(1 - PM.s23), s13 = Math.sqrt(PM.s13), c13 = Math.sqrt(1 - PM.s13);
      var d = st.dcp * Math.PI / 180, cd = Math.cos(d), sd = Math.sin(d);
      // 복소수 [re, im]; U[α][i]
      return [
        [[c12 * c13, 0], [s12 * c13, 0], [s13 * cd, -s13 * sd]],
        [[-s12 * c23 - c12 * s23 * s13 * cd, -c12 * s23 * s13 * sd], [c12 * c23 - s12 * s23 * s13 * cd, -s12 * s23 * s13 * sd], [s23 * c13, 0]],
        [[s12 * s23 - c12 * c23 * s13 * cd, -c12 * c23 * s13 * sd], [-c12 * s23 - s12 * c23 * s13 * cd, -s12 * c23 * s13 * sd], [c23 * c13, 0]]
      ];
    }
    function P3(Lkm, EG) { // 처음 맛 st.f0 → 세 맛 확률
      var U = pmns(), m2 = [0, PM.d21, PM.d31], out = [];
      for (var b = 0; b < 3; b++) {
        var re = 0, im = 0;
        for (var i = 0; i < 3; i++) {
          var ph = -2 * K * m2[i] * Lkm / EG; // e^{-i m² L/2E}
          var ua = U[st.f0][i], ub = U[b][i];
          // U_bi · conj(U_ai)
          var pr = ub[0] * ua[0] + ub[1] * ua[1], pi = ub[1] * ua[0] - ub[0] * ua[1];
          var c = Math.cos(ph), s = Math.sin(ph);
          re += pr * c - pi * s; im += pr * s + pi * c;
        }
        out.push(re * re + im * im);
      }
      return out;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.66; }, label: '생존 확률 곡선과 검출 스펙트럼, 또는 세 맛 조성' });
    var ctx = cv.ctx;
    var rLE = api.readout('L/E ');
    var rPh = api.readout('위상 1.267Δm²L/E ');
    var rP = api.readout('살아남을 확률 ');
    var rX = api.readout('첫 극대 L/E ');
    var rowX = api.readouts.lastChild;

    var gMode = api.group();
    var b2 = api.button('두 맛', function () { setMode(2); }, { toggle: true, pressed: true, parent: gMode });
    var b3 = api.button('세 맛 (PMNS)', function () { setMode(3); }, { toggle: true, pressed: false, parent: gMode });
    var gF = api.group(); gF.style.display = 'none';
    var bfe = api.button('처음 νₑ', function () { st.f0 = 0; syncF(); restart(); }, { toggle: true, pressed: true, parent: gF });
    var bfm = api.button('처음 νμ', function () { st.f0 = 1; syncF(); restart(); }, { toggle: true, pressed: false, parent: gF });
    var bPlay = api.button('재생', function () { st.playing = !st.playing; bPlay.textContent = st.playing ? '멈추기' : '재생'; if (st.playing) { if (st.pos >= 1) st.pos = 0; loop.play(); } else loop.pause(); }, { parent: gF });

    var g2 = api.group();
    var sTh = api.slider({ id: 'mj-neutrino-oscillation-lab-th', label: '섞임각 θ', min: 0, max: 45, step: 0.1, value: st.th, parent: g2,
      format: function (v) { return v.toFixed(1) + '°  (sin²2θ = ' + Math.pow(Math.sin(2 * v * Math.PI / 180), 2).toFixed(3) + ')'; }, onInput: function (v) { if (lock) return; st.th = v; st.preset = ''; syncP(); draw(); } });
    var sDm = api.slider({ id: 'mj-neutrino-oscillation-lab-dm', label: 'Δm²', min: -5, max: -2, step: 'any', value: st.ldm, parent: g2,
      format: function (v) { return sci(Math.pow(10, v)) + ' eV²'; }, onInput: function (v) { if (lock) return; st.ldm = v; st.preset = ''; syncP(); draw(); } });
    var gD = api.group(); gD.style.display = 'none';
    var sD = api.slider({ id: 'mj-neutrino-oscillation-lab-dcp', label: 'CP 위상 δ', min: -180, max: 180, step: 1, value: 0, parent: gD,
      format: function (v) { return String(Math.round(v)).replace('-', '−') + '°'; }, onInput: function (v) { st.dcp = v; draw(); } });
    var sE = api.slider({ id: 'mj-neutrino-oscillation-lab-e', label: '에너지 E', min: -3, max: 1, step: 'any', value: st.lE,
      format: function (v) { return fmtE(Math.pow(10, v)); }, onInput: function (v) { if (lock) return; st.lE = v; st.preset = ''; syncP(); draw(); } });
    var sL = api.slider({ id: 'mj-neutrino-oscillation-lab-l', label: '기선 L', min: -1, max: Math.log10(13000), step: 'any', value: st.lL,
      format: function (v) { return fmtL(Math.pow(10, v)); }, onInput: function (v) { if (lock) return; st.lL = v; st.preset = ''; syncP(); draw(); } });
    var gP = api.group();
    var presets = [
      ['대기', 'ATM', 45, 2.5e-3, 3, 10000],
      ['KamLAND', 'KL', Math.asin(Math.sqrt(0.31)) * 180 / Math.PI, 7.5e-5, 0.003, 180],
      ['다야베이·RENO', 'DB', Math.asin(Math.sqrt(0.022)) * 180 / Math.PI, 2.5e-3, 0.003, 1.5],
      ['T2K', 'T2K', 45, 2.5e-3, 0.6, 295]
    ];
    var pb = presets.map(function (p) {
      return api.button(p[0], function () {
        st.preset = p[1]; st.th = p[2]; st.ldm = Math.log10(p[3]); st.lE = Math.log10(p[4]); st.lL = Math.log10(p[5]);
        lock = true; sTh.set(st.th); sDm.set(st.ldm); sE.set(st.lE); sL.set(st.lL); lock = false;
        syncP(); restart(); draw();
      }, { toggle: true, pressed: p[1] === st.preset, parent: gP });
    });
    function syncP() { pb.forEach(function (b, i) { b.setAttribute('aria-pressed', presets[i][1] === st.preset ? 'true' : 'false'); }); }
    function syncF() { bfe.setAttribute('aria-pressed', st.f0 === 0 ? 'true' : 'false'); bfm.setAttribute('aria-pressed', st.f0 === 1 ? 'true' : 'false'); }
    function setMode(m) {
      st.mode = m; b2.setAttribute('aria-pressed', m === 2 ? 'true' : 'false'); b3.setAttribute('aria-pressed', m === 3 ? 'true' : 'false');
      g2.style.display = m === 2 ? '' : 'none'; gD.style.display = m === 3 ? '' : 'none'; gF.style.display = m === 3 ? '' : 'none';
      if (m === 3) { restart(); if (!api.reduced) { st.playing = true; bPlay.textContent = '멈추기'; loop.play(); } }
      else { st.playing = false; bPlay.textContent = '재생'; loop.pause(); }
      draw();
    }
    function restart() { st.pos = api.reduced ? 1 : 0; }

    function sci(x) {
      var e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e);
      var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
      var es = String(e).split('').map(function (c) { return sup[c]; }).join('');
      return (m.toFixed(2)) + '×10' + es;
    }
    function fmtE(g) { return g < 1 ? (g * 1000 < 10 ? (g * 1000).toFixed(2) : (g * 1000).toFixed(0)) + ' MeV' : g.toFixed(2) + ' GeV'; }
    function fmtL(l) { return l < 10 ? l.toFixed(2) + ' km' : (l < 1000 ? l.toFixed(0) + ' km' : Math.round(l).toLocaleString('en-US').replace(/,/g, ' ') + ' km'); }
    function fmtLE(x) { return x < 10 ? x.toFixed(2) : (x < 1e5 ? Math.round(x).toLocaleString('en-US').replace(/,/g, ' ') : sci(x)); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.pos += dt / 8;
      if (st.pos >= 1) { st.pos = 1; st.playing = false; bPlay.textContent = '재생'; loop.pause(); }
      draw();
    });
    loop.pause();

    var COL;
    function axisBox(A, T) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h); }
    function title(A, T, s) { ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(s, A.x, A.y - 8); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      COL = [T.figRed, T.figGreen, T.figBlue];
      ctx.clearRect(0, 0, w, h);
      var A = { x: 44, y: 26, w: w - 60, h: h * (narrow ? 0.36 : 0.38) };
      var B = { x: 44, y: A.y + A.h + 58, w: w - 60, h: h - (A.y + A.h + 58) - 36 };
      if (st.mode === 2) draw2(T, A, B, narrow); else draw3(T, A, B, narrow);
    }

    function draw2(T, A, B, narrow) {
      // ── 위 칸: P(L/E), 가로 L/E 0.1 ~ 10⁶ (로그)
      var x0 = -1, x1 = 6;
      var X = function (lx) { return A.x + (lx - x0) / (x1 - x0) * A.w; };
      var Y = function (p) { return A.y + A.h - p * A.h; };
      axisBox(A, T);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      for (var k = x0; k <= x1; k++) { ctx.beginPath(); ctx.moveTo(X(k), A.y); ctx.lineTo(X(k), A.y + A.h); ctx.stroke(); }
      [0.5].forEach(function (p) { ctx.beginPath(); ctx.moveTo(A.x, Y(p)); ctx.lineTo(A.x + A.w, Y(p)); ctx.stroke(); });
      ctx.setLineDash([]);
      // 평균선 1 − sin²2θ/2
      ctx.strokeStyle = T.figViolet; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(A.x, Y(1 - s22() / 2)); ctx.lineTo(A.x + A.w, Y(1 - s22() / 2)); ctx.stroke(); ctx.setLineDash([]);
      // 첫 극대
      var LEmax = Math.PI / (2 * K * dm2());
      if (Math.log10(LEmax) > x0 && Math.log10(LEmax) < x1) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(X(Math.log10(LEmax)), A.y); ctx.lineTo(X(Math.log10(LEmax)), A.y + A.h); ctx.stroke(); ctx.setLineDash([]);
      }
      // 곡선(화소마다 평균)
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      var n = Math.round(A.w);
      for (var i = 0; i <= n; i++) {
        var la = x0 + (x1 - x0) * (i - 0.5) / n, lb = x0 + (x1 - x0) * (i + 0.5) / n;
        var p = PsurvBin(Math.pow(10, la), Math.pow(10, lb));
        if (i) ctx.lineTo(A.x + i, Y(p)); else ctx.moveTo(A.x, Y(p));
      }
      ctx.stroke();
      var LE = L() / E(), lx = Math.log10(LE), pnow = Psurv(LE);
      if (lx >= x0 && lx <= x1) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(lx), Y(pnow), 6, 0, 7); ctx.fill();
        ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (k = x0; k <= x1; k++) { if (narrow && k % 2 !== 0 && k !== x0) continue; ctx.fillText(k === 0 ? '1' : (k === 1 ? '10' : '10' + supN(k)), X(k), A.y + A.h + 14); }
      ctx.textAlign = 'right'; ['0', '0.5', '1'].forEach(function (s, j) { ctx.fillText(s, A.x - 4, Y(j / 2) + 4); });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('L/E (km/GeV)', A.x + A.w, A.y + A.h + 28);
      title(A, T, narrow ? '생존 확률 P(L/E), 빨간 점: 지금' : '살아남을 확률 P(L/E) — 빨간 점: 지금의 L/E');
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figViolet; ctx.fillText('평균 1 − sin²2θ/2', A.x + 6, Y(1 - s22() / 2) + 14);
      if (Math.log10(LEmax) > x0 && Math.log10(LEmax) < x1) { ctx.fillStyle = T.figAmber; ctx.textAlign = 'center'; ctx.fillText('첫 극대', X(Math.log10(LEmax)), A.y + A.h - 6); }

      // ── 아래 칸: 스펙트럼
      var reactor = E() < 0.02, Emin, Emax, logx, N0;
      if (reactor) { Emin = 0.0015; Emax = 0.0085; logx = false; N0 = function (e) { var m = e * 1000; return m < 1.8 ? 0 : Math.exp(-Math.pow(m - 4, 2) / (2 * 1.2 * 1.2)); }; }
      else { Emin = E() / 4; Emax = E() * 4; logx = true; N0 = function (e) { var z = Math.log(e / E()) / 0.35; return Math.exp(-z * z / 2); }; }
      var XE = function (e) { return logx ? B.x + Math.log(e / Emin) / Math.log(Emax / Emin) * B.w : B.x + (e - Emin) / (Emax - Emin) * B.w; };
      var invX = function (px) { var f = (px - B.x) / B.w; return logx ? Emin * Math.pow(Emax / Emin, f) : Emin + f * (Emax - Emin); };
      var YN = function (v) { return B.y + B.h - v * B.h * 0.92; };
      axisBox(B, T);
      var m = Math.round(B.w);
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(B.x, YN(0));
      var Lk = L();
      for (i = 0; i <= m; i++) {
        var ea = invX(B.x + i - 0.5), eb = invX(B.x + i + 0.5), ec = invX(B.x + i);
        var pb2 = PsurvBin(Lk / Math.max(ea, eb), Lk / Math.min(ea, eb));
        ctx.lineTo(B.x + i, YN(N0(ec) * pb2));
      }
      ctx.lineTo(B.x + B.w, YN(0)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath();
      for (i = 0; i <= m; i++) { var e2 = invX(B.x + i); if (i) ctx.lineTo(B.x + i, YN(N0(e2))); else ctx.moveTo(B.x, YN(N0(e2))); }
      ctx.stroke(); ctx.setLineDash([]);
      var xe = XE(E());
      if (xe >= B.x && xe <= B.x + B.w) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xe, B.y); ctx.lineTo(xe, B.y + B.h); ctx.stroke(); }
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var ticks = reactor ? [0.002, 0.003, 0.004, 0.005, 0.006, 0.007, 0.008] : [Emin, E() / 2, E(), E() * 2, Emax];
      ticks.forEach(function (t) { ctx.fillText(reactor ? String(Math.round(t * 1000)) : String(+t.toPrecision(2)), XE(t), B.y + B.h + 14); });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
      ctx.fillText(reactor ? 'E (MeV)' : 'E (GeV, 로그 눈금)', B.x + B.w, B.y + B.h + 28);
      title(B, T, narrow ? '검출 스펙트럼(모식), 점선: 진동 없음' : '검출기 스펙트럼(모식) — 점선: 진동 없음, 색칠: 진동 있음 (L = ' + fmtL(L()) + ')');
      ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText(reactor ? '원자로 반중성미자' : '가속기·대기 빔(모식)', B.x + B.w - 6, B.y + 14);
      rLE.set(fmtLE(LE) + ' km/GeV');
      rPh.set((K * dm2() * LE).toFixed(2) + ' rad');
      rP.set(pnow.toFixed(3));
      rX.set(fmtLE(LEmax) + ' km/GeV');
      rowX.style.display = '';
    }
    function supN(k) { var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(k).split('').map(function (c) { return sup[c]; }).join(''); }

    function draw3(T, A, B, narrow) {
      var Lk = L(), Eg = E(), n = Math.max(60, Math.round(A.w / 2));
      var X = function (l) { return A.x + l / Lk * A.w; };
      var Y = function (p) { return A.y + A.h - p * A.h; };
      axisBox(A, T);
      // 쌓은 넓이(아래부터 e, μ, τ)
      var rows = [];
      for (var i = 0; i <= n; i++) { var l = Lk * i / n; rows.push(P3(Math.max(l, 1e-9), Eg)); }
      for (var f = 0; f < 3; f++) {
        ctx.fillStyle = COL[f]; ctx.globalAlpha = 0.75; ctx.beginPath();
        for (i = 0; i <= n; i++) { var lo = 0; for (var k = 0; k < f; k++) lo += rows[i][k]; var x = A.x + A.w * i / n; if (i) ctx.lineTo(x, Y(lo + rows[i][f])); else ctx.moveTo(x, Y(lo + rows[i][f])); }
        for (i = n; i >= 0; i--) { lo = 0; for (k = 0; k < f; k++) lo += rows[i][k]; ctx.lineTo(A.x + A.w * i / n, Y(lo)); }
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      var xp = A.x + st.pos * A.w;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xp, A.y - 4); ctx.lineTo(xp, A.y + A.h + 4); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      (narrow ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1]).forEach(function (q) { ctx.textAlign = q === 1 ? 'right' : (q === 0 ? 'left' : 'center'); ctx.fillText(fmtL(Lk * q).replace(' km', ''), A.x + q * A.w, A.y + A.h + 14); });
      ctx.textAlign = 'right'; ['0', '0.5', '1'].forEach(function (s, j) { ctx.fillText(s, A.x - 4, Y(j / 2) + 4); });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('거리 (km)', A.x + A.w, A.y + A.h + 28);
      title(A, T, '맛 조성의 거리 변화 (E = ' + fmtE(Eg) + ', 처음 ' + (st.f0 === 0 ? 'νₑ' : 'νμ') + ')');
      // 아래 칸: 지금 위치의 막대
      var pnow = P3(Math.max(Lk * st.pos, 1e-9), Eg), names = ['νₑ', 'νμ', 'ντ'];
      var bx = B.x, by = B.y + B.h * 0.25, bh = Math.min(46, B.h * 0.4), xx = bx;
      for (f = 0; f < 3; f++) { ctx.fillStyle = COL[f]; ctx.fillRect(xx, by, pnow[f] * B.w, bh); xx += pnow[f] * B.w; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(bx, by, B.w, bh);
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('위치 ' + fmtL(Lk * st.pos) + ' 에서의 맛 조성', B.x, B.y - 8);
      var lx = B.x;
      for (f = 0; f < 3; f++) {
        ctx.fillStyle = COL[f]; ctx.fillRect(lx, by + bh + 16, 12, 12);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        var s = names[f] + ' ' + pnow[f].toFixed(3); ctx.fillText(s, lx + 16, by + bh + 26); lx += (narrow ? 104 : 140);
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('진공 진동, 정상 순서, 물질 효과 없음. 합 = ' + (pnow[0] + pnow[1] + pnow[2]).toFixed(3), B.x, by + bh + 50);
      var LE = Lk * st.pos / Eg;
      rLE.set(fmtLE(LE) + ' km/GeV');
      rPh.set((K * PM.d31 * LE).toFixed(2) + ' rad (Δm²₃₁)');
      rP.set(pnow[st.f0].toFixed(3));
      rowX.style.display = 'none';
    }
    api.onResize(draw);
    restart(); st.pos = 1;
    draw();
  },
});
