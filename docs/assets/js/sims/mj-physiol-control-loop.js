/* 동물생리학 1 ⑧ 생리 조절계 탐색기: τ de/dt = −e + d(1−f) + G·e(t−θ) − Kᵢ∫e(t'−θ)dt' 를 수치 적분해 이득·지연·앞먹임·적분 제어의 효과와 (G, θ) 안정 영역 지도를 보여 준다 */
Sims.register('mj-physiol-control-loop', {
  title: '생리 조절계 탐색기 — 이득, 지연, 앞먹임, 적분 제어',
  caption: '모형: τ de/dt = −e + d(1 − f) + u, u = G·e(t − θ) − Kᵢ∫e(t′ − θ)dt′ (Kᵢ 는 본문의 적분 세기, e = y − yₛ, 교란 d 와 교정량 u 는 y 의 단위, 교란 크기 1). 왼쪽은 조절 변수의 벗어남 e(t)(설정점 = 0), 교란 d(t), 교정량(앞먹임 −f·d 포함)이고, 빨간 점선은 계단 교란의 정상 상태 오차 d(1 − f)/(1 − G) 이다. 오른쪽은 비례 제어의 안정 영역 지도로, 경계 θc = τ(π − arctan√(k² − 1))/√(k² − 1)(k = −G > 1) 위에서는 진동이 자라고, G ≥ 1 이면 정상 상태 없이 폭주한다. 이득을 키우면 오차와 시간 상수는 줄지만 견딜 수 있는 지연이 짧아지는 것, 적분 제어를 켜면 오차가 0 으로 가는 대신 느려지거나 진동하는 것을 확인해 보자. 오일러법(간격 τ/1000 이하, 최대 0.01 분)으로 적분했고, 효과기의 포화 같은 비선형은 넣지 않았다(실제 생리계에서는 진동이 한계 순환에 머문다). 펄스는 폭 10 분, 사인은 주기 30 분이다.',
  init: function (api) {
    var DEF = { G: -6, tau: 10, th: 2, f: 0, ki: 0, shape: 'step' };
    var st = { G: DEF.G, tau: DEF.tau, th: DEF.th, f: DEF.f, ki: DEF.ki, shape: DEF.shape };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.5; }, label: '조절 변수의 시간 그래프와 이득–지연 안정 영역 지도' });
    var ctx = cv.ctx;

    var rSS = api.readout('정상 상태 오차(계단) ');
    var rTc = api.readout('닫힌 고리 시간 상수 ');
    var rTh = api.readout('진동 경계 θc ');
    var rV = api.readout('판정 ');

    var g1 = api.group();
    var sG = api.slider({ parent: g1, id: 'mj-physiol-control-loop-g', label: '되먹임 이득 G', min: -20, max: 1.5, step: 0.1, value: st.G,
      format: function (v) { return fm(v, 1); }, onInput: function (v) { st.G = v; update(); } });
    var sTau = api.slider({ parent: g1, id: 'mj-physiol-control-loop-tau', label: '계의 시간 상수 τ (분)', min: 1, max: 60, step: 0.5, value: st.tau,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.tau = v; update(); } });
    var sTh = api.slider({ parent: g1, id: 'mj-physiol-control-loop-theta', label: '지연 θ (분)', min: 0, max: 30, step: 0.1, value: st.th,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.th = v; update(); } });
    var g2 = api.group();
    var sF = api.slider({ parent: g2, id: 'mj-physiol-control-loop-f', label: '앞먹임 비율 f', min: 0, max: 1, step: 0.05, value: st.f,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.f = v; update(); } });
    var sKi = api.slider({ parent: g2, id: 'mj-physiol-control-loop-ki', label: '적분 제어 세기 Kᵢτ', min: 0, max: 1, step: 0.01, value: st.ki,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ki = v; update(); } });
    var g3 = api.group();
    var shapes = [['step', '계단 교란'], ['pulse', '펄스 교란'], ['sine', '사인 교란']];
    var shapeBtns = shapes.map(function (s) {
      return api.button(s[1], function () { st.shape = s[0]; syncShape(); update(); }, { parent: g3, toggle: true, pressed: s[0] === st.shape });
    });
    var g4 = api.group();
    api.button('처음 값으로', function () { setAll(DEF); }, { parent: g4, primary: true });
    api.button('양성 되먹임(G = 1.2)', function () { setAll({ G: 1.2, tau: 10, th: 0, f: 0, ki: 0, shape: 'step' }); }, { parent: g4 });

    function setAll(o) {
      st.shape = o.shape; syncShape();
      sG.set(o.G); sTau.set(o.tau); sTh.set(o.th); sF.set(o.f); sKi.set(o.ki);
    }
    function syncShape() { shapeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', shapes[i][0] === st.shape ? 'true' : 'false'); }); }
    function fm(v, n) { var s = v.toFixed(n); return (v < 0 ? s.replace('-', '−') : s); }
    function dist(t) {
      if (t < 0) return 0;
      if (st.shape === 'step') return 1;
      if (st.shape === 'pulse') return t < 10 ? 1 : 0;
      return Math.sin(2 * Math.PI * t / 30);
    }
    function thetaC(k, tau) {
      if (k <= 1) return null;
      var s = Math.sqrt(k * k - 1), w = s / tau;
      return { th: (Math.PI - Math.atan(s)) / w, T: 2 * Math.PI / w };
    }
    function niceT(x) {
      var L = [30, 45, 60, 90, 120, 180, 240, 300, 360, 480, 600];
      for (var i = 0; i < L.length; i++) if (x <= L[i]) return L[i];
      return 600;
    }
    var sim = null;
    function simulate() {
      var G = st.G, tau = st.tau, th = st.th, f = st.f, KI = st.ki / tau;
      var tc = G < 1 ? tau / (1 - G) : tau;
      var Tw = Math.max(30, 10 * tc + 10 * th);
      if (KI > 0) Tw = Math.max(Tw, Math.min(10 / KI, 40 * tau), 12 * tau);
      if (G >= 1) Tw = Math.max(30, 4 * tau);
      if (st.shape === 'sine') Tw = Math.max(Tw, 120);
      Tw = niceT(Tw);
      var dt = Math.min(0.01, tau / 1000);
      var n = Math.round(Tw / dt), lag = Math.round(th / dt);
      var every = Math.max(1, Math.floor(n / 900));
      var e = new Float64Array(n + 1), I = 0;
      var out = { t: [], e: [], d: [], u: [], Tw: Tw };
      for (var i = 0; i <= n; i++) {
        var t = i * dt, d = dist(t);
        var ed = i - lag >= 0 ? e[i - lag] : 0;
        var ufb = G * ed - KI * I;
        if (i % every === 0) { out.t.push(t); out.e.push(e[i]); out.d.push(d); out.u.push(ufb - f * d); }
        if (i === n) break;
        I += ed * dt;
        var de = (-e[i] + d * (1 - f) + ufb) / tau;
        e[i + 1] = e[i] + de * dt;
        if (!isFinite(e[i + 1]) || Math.abs(e[i + 1]) > 1e6) { e[i + 1] = e[i + 1] > 0 ? 1e6 : -1e6; }
      }
      // 적분 제어의 안정 판정: 표시 구간보다 10배 긴 계단 응답을 따로 적분해 뒤쪽 4분의 1 과 그 앞 4분의 1 의 흔들림을 비교한다
      // (교란 모양과 무관한 계의 성질이므로 계단 교란으로 본다. 값이 1e6 을 넘으면 곧바로 '자란다')
      out.grow = false;
      if (KI > 0 && G < 1) {
        var nv = Math.min(3e6, Math.round(10 * Tw / dt)), buf = new Float64Array(lag + 1), ev = 0, Iv = 0, a1 = 0, a2 = 0;
        for (var k = 0; k < nv; k++) {
          var edv = k - lag >= 0 ? buf[(k - lag) % (lag + 1)] : 0;
          buf[k % (lag + 1)] = ev;
          if (lag === 0) edv = ev;
          var uv = G * edv - KI * Iv; Iv += edv * dt;
          ev += (-ev + 1 + uv) / tau * dt;
          if (!isFinite(ev) || Math.abs(ev) > 1e6) { out.grow = true; break; }
          if (k >= nv * 0.5 && k < nv * 0.75) a1 = Math.max(a1, Math.abs(ev)); else if (k >= nv * 0.75) a2 = Math.max(a2, Math.abs(ev));
        }
        if (!out.grow) out.grow = a2 > 1.001 * a1 && a2 > 1e-6;
      }
      return out;
    }

    function update() { sim = simulate(); readouts(); draw(); }
    function readouts() {
      var G = st.G, k = -G, tc = thetaC(k, st.tau);
      if (G >= 1) rSS.set('없음(정상 상태가 없다)');
      else if (st.ki > 0) rSS.set('0 (적분 제어)');
      else rSS.set(((1 - st.f) / (1 - G)).toFixed(3));
      rTc.set(G < 1 ? (st.tau / (1 - G)).toFixed(2) + ' 분' : '—');
      rTh.set(tc ? tc.th.toFixed(2) + ' 분 (주기 ' + tc.T.toFixed(1) + ' 분)' : (G >= 1 ? '—' : '없음(|G| ≤ 1)'));
      var v;
      if (G >= 1) v = '폭주(양성 되먹임)';
      else if (st.ki > 0) v = sim.grow ? '진동이 자란다' : '안정(계단 교란의 오차 → 0)';
      else if (G > 0) v = '안정, 교란 증폭 ×' + (1 / (1 - G)).toFixed(2);
      else if (tc && st.th > tc.th) v = '진동이 자란다';
      else v = '안정';
      rV.set(v);
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 0, y: 0, w: w, h: h * 0.56 }, b: { x: 0, y: h * 0.58, w: w, h: h * 0.42 } };
      return { a: { x: 0, y: 0, w: w * 0.6, h: h }, b: { x: w * 0.62, y: 0, w: w * 0.38, h: h } };
    }
    function niceStep(span) {
      var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / p;
      return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p;
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = layout(); drawTime(T, P.a); drawMap(T, P.b);
    }
    function drawTime(T, r) {
      var narrow = cv.w < 560;
      var L = r.x + 50, R = r.x + r.w - 12, Tp = r.y + (narrow ? 84 : 58), B = r.y + r.h - 36;
      var lo = 0, hi = 0, CL = 3;
      [sim.e, sim.d, sim.u].forEach(function (a) { a.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); });
      var clipped = hi > CL || lo < -CL;
      hi = Math.min(CL, hi); lo = Math.max(-CL, lo);
      var pad = 0.08 * (hi - lo || 1); hi += pad; lo -= pad;
      var sx = function (t) { return L + t / sim.Tw * (R - L); };
      var sy = function (v) { return B - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      var ys = niceStep(hi - lo);
      ctx.textAlign = 'right';
      for (var v = Math.ceil(lo / ys) * ys; v <= hi + 1e-9; v += ys) {
        ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke();
        ctx.fillText(fm(Math.abs(v) < 1e-9 ? 0 : v, ys < 1 ? 1 : 0), L - 5, sy(v) + 4);
      }
      var xs = niceStep(sim.Tw); ctx.textAlign = 'center';
      for (var t = 0; t <= sim.Tw + 1e-9; t += xs) {
        ctx.beginPath(); ctx.moveTo(sx(t), Tp); ctx.lineTo(sx(t), B); ctx.stroke();
        ctx.fillText(Math.round(t), sx(t), B + 14);
      }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('시간 (분)', (L + R) / 2, B + 30);
      // 설정점
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, sy(0)); ctx.lineTo(R, sy(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('설정점 (e = 0)', R - 4, sy(0) + 14);
      // 정상 상태 오차 이론값
      if (st.shape === 'step' && st.G < 1) {
        var ss = st.ki > 0 ? 0 : (1 - st.f) / (1 - st.G);
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(L, sy(ss)); ctx.lineTo(R, sy(ss)); ctx.stroke(); ctx.setLineDash([]);
      }
      function line(a, col, w, dash) {
        ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        for (var i = 0; i < a.length; i++) { var X = sx(sim.t[i]), Y = sy(a[i]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke(); ctx.restore();
      }
      line(sim.d, T.figAmber, 1.8, [5, 4]);
      line(sim.u, T.figGreen, 1.8);
      line(sim.e, T.figBlue, 2.6);
      // 범례
      var items = [[T.figBlue, '조절 변수 y − yₛ (오차 e)', null], [T.figAmber, '교란 d', [5, 4]], [T.figGreen, '교정량 u', null], [T.figRed, '정상 상태 오차(이론)', [6, 4]]];
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = L, ly = r.y + 14, colW = (R - L) / 2, cols = narrow ? 1 : 2;
      items.forEach(function (it, i) {
        var x = lx + (i % cols) * colW, y = ly + Math.floor(i / cols) * 18;
        ctx.strokeStyle = it[0]; ctx.lineWidth = 2.4; ctx.setLineDash(it[2] || []);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(it[1], x + 28, y + 4);
      });
      if (clipped) {
        ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(st.G >= 1 ? '폭주: 변화가 스스로 커진다(그래프 밖)' : '진폭이 그래프 범위(±3)를 넘는다', L + 6, Tp + 16);
      }
    }
    function drawMap(T, r) {
      var L = r.x + 46, R = r.x + r.w - 10, Tp = r.y + 34, B = r.y + r.h - 40;
      var g0 = -20, g1 = 1.5, t1 = Math.min(30, [5, 10, 15, 20, 30].filter(function (v) { return v >= Math.max(1.5 * st.tau, 1.1 * st.th, 3); })[0] || 30);
      var sx = function (g) { return L + (g - g0) / (g1 - g0) * (R - L); };
      var sy = function (th) { return B - Math.min(th, t1) / t1 * (B - Tp); };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('안정 영역 지도 (τ = ' + st.tau.toFixed(1) + ' 분, 비례 제어)', (L + R) / 2, r.y + 16);
      // 영역 칠하기
      ctx.fillStyle = T.figSoftGreen; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figSoftRed;
      ctx.beginPath(); ctx.moveTo(sx(g0), Tp);
      var pts = [];
      for (var g = g0; g <= -1.0005; g += 0.02) { var c = thetaC(-g, st.tau); pts.push([sx(g), sy(c.th)]); }
      pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); });
      ctx.lineTo(sx(-1.0005), Tp); ctx.closePath(); ctx.fill();
      ctx.fillRect(sx(1), Tp, R - sx(1), B - Tp);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      // 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figMuted;
      [-1, 0, 1].forEach(function (g) { ctx.beginPath(); ctx.moveTo(sx(g), Tp); ctx.lineTo(sx(g), B); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      [-20, -15, -10, -5, 0].forEach(function (g) { ctx.fillText(fm(g, 0), sx(g), B + 14); });
      ctx.textAlign = 'right';
      var ts = t1 <= 10 ? (t1 <= 5 ? 1 : 2) : 5;
      for (var th = 0; th <= t1 + 1e-9; th += ts) ctx.fillText(th, L - 5, sy(th) + 4);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('되먹임 이득 G', (L + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('지연 θ (분)', 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody;
      ctx.fillStyle = T.figRed; ctx.fillText('진동이 자람', sx(-12), sy(0.62 * t1));
      ctx.fillStyle = T.figGreen; ctx.fillText('안정', sx(-15), B - 6);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('G ≥ 1 폭주 →', sx(1) - 3, (Tp + B) / 2 - 20);
      // 현재 점
      var X = sx(st.G), Y = sy(st.th);
      ctx.beginPath(); ctx.arc(X, Y, 6, 0, Math.PI * 2);
      ctx.fillStyle = st.ki > 0 ? T.figPanel : T.figBlue; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = T.figBlue; ctx.stroke();
      if (st.ki > 0) {
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('적분 제어가 있으면 경계가 달라진다', L + 4, Tp + 14);
      }
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  },
});
