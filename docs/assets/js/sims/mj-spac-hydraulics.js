/* 식물생리학 2 ⑥ 토양–식물–대기 수리 실험대: 직렬 저항(흙·뿌리·줄기·잎) + 잎 Ψ 에 따른 전도도 손실(취약성 곡선) + 줄기 저장(수리 용량)으로
   잎 Ψ 의 시간 변화를 적분해, 증산 요구가 공급의 한계를 넘을 때 공동 현상이 폭주하는 것과 기공 조절이 그것을 막는 것을 보여 준다 */
Sims.register('mj-spac-hydraulics', {
  title: '토양–식물–대기 수리 실험대 — 저항, 취약성, 기공',
  caption: '모형: 잎 넓이당 저항(MPa per mmol m⁻² s⁻¹)의 처음 값은 흙 0.005·뿌리 0.050·줄기 0.030·잎 0.040(예제 9)이고, 흙 Ψ 가 −0.2 MPa 보다 낮으면 흙 저항이 0.005 × (Ψ흙/−0.2)^b 로 커진다(처음 b = 2.64 이면 −1.0 MPa 에서 70 배, b = 0 이면 일정). 공동 현상으로 남은 전도도 비율 1/[1 + e^(−a(Ψ − P50))] 을 잎 Ψ 로 계산해 경로 전체에 곱하고(활동 A 의 단순화), 한번 잃은 전도도는 "물관 회복"을 누르기 전까지 돌아오지 않는다. 증산 요구는 E = gs × VPD/101.3 kPa(경계층 무시), 줄기 저장을 수리 용량 하나로 두어 잎 Ψ 의 시간 변화를 적분했다(시간 축은 모형 시간). "기공 자동 조절"을 켜면 기공이 잎 Ψ 를 −1.8 MPa 위로 지키도록 E 를 줄인다. 기공 조절을 끈 채 VPD 나 기공 전도도를 올려 E 가 공급의 한계를 넘으면 무슨 일이 일어나는지, 흙이 마를 때 그 한계가 어떻게 바뀌는지 확인하고(흙 저항 지수를 0, 높이를 0 으로 두면 활동 A 의 모형과 같다), "이 상태 기록"으로 정상 상태의 (잎 Ψ, E) 를 오른쪽 그래프에 쌓아 보자.',
  init: function (api) {
    var RB = { soil: 0.005, root: 0.050, stem: 0.030, leaf: 0.040 };
    var PTH = -1.8, CAP = 2.0, PSI_FAIL = -8;
    var st = { ps: -0.5, vpd: 1.5, gs: 0.25, h: 10, p50: -2.5, a: 2, bexp: 2.64, auto: false };
    var psi = 0, psiMin = 0, E = 0, S = 0, failed = false, pts = [], pend = false;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.5; }, label: '경로를 따라 본 수분 퍼텐셜, 줄기 전도도 손실, 기록한 잎 Ψ–증산 점' });
    var ctx = cv.ctx;
    var rPsi = api.readout('잎 Ψ ');
    var rE = api.readout('증산 E ');
    var rS = api.readout('뿌리 흡수 ');
    var rG = api.readout('실제 기공 전도도 ');
    var rP = api.readout('줄기 PLC ');
    var rM = api.readout('E_max(잎 Ψ −1.8 지키기) ');
    var rSt = api.readout('상태 ');
    function mn(t) { return t.replace('-', '−'); }
    function f1(v) { return mn(v.toFixed(1)); }
    function f2(v) { return mn(v.toFixed(2)); }
    var g1 = api.group();
    var sPs = api.slider({ parent: g1, id: 'mj-spac-hydraulics-ps', label: '흙 Ψ (MPa)', min: -3, max: 0, step: 0.05, value: st.ps, format: f2, onInput: function (v) { st.ps = v; kick(); } });
    var sH = api.slider({ parent: g1, id: 'mj-spac-hydraulics-h', label: '나무 높이 (m)', min: 0, max: 60, step: 1, value: st.h, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.h = v; kick(); } });
    var sB = api.slider({ parent: g1, id: 'mj-spac-hydraulics-bexp', label: '흙이 마를 때 흙 저항 증가 지수(0 이면 일정)', min: 0, max: 4, step: 0.02, value: st.bexp, format: f2, onInput: function (v) { st.bexp = v; kick(); } });
    var gR = api.group();
    api.slider({ parent: gR, id: 'mj-spac-hydraulics-rroot', label: '뿌리 저항', min: 0.01, max: 0.2, step: 0.005, value: RB.root, format: function (v) { return v.toFixed(3); }, onInput: function (v) { RB.root = v; kick(); } });
    api.slider({ parent: gR, id: 'mj-spac-hydraulics-rstem', label: '줄기 저항', min: 0.005, max: 0.15, step: 0.005, value: RB.stem, format: function (v) { return v.toFixed(3); }, onInput: function (v) { RB.stem = v; kick(); } });
    api.slider({ parent: gR, id: 'mj-spac-hydraulics-rleaf', label: '잎 저항', min: 0.01, max: 0.15, step: 0.005, value: RB.leaf, format: function (v) { return v.toFixed(3); }, onInput: function (v) { RB.leaf = v; kick(); } });
    var gX = api.group();
    var sP50 = api.slider({ parent: gX, id: 'mj-spac-hydraulics-p50', label: '물관 P50 (MPa)', min: -8, max: -1, step: 0.1, value: st.p50, format: f1, onInput: function (v) { st.p50 = v; kick(); } });
    api.slider({ parent: gX, id: 'mj-spac-hydraulics-a', label: '취약성 곡선 기울기 a (MPa⁻¹)', min: 0.5, max: 5, step: 0.1, value: st.a, format: f1, onInput: function (v) { st.a = v; kick(); } });
    var g2 = api.group();
    var sV = api.slider({ parent: g2, id: 'mj-spac-hydraulics-vpd', label: 'VPD (kPa)', min: 0.5, max: 4, step: 0.1, value: st.vpd, format: f1, onInput: function (v) { st.vpd = v; kick(); } });
    var sG = api.slider({ parent: g2, id: 'mj-spac-hydraulics-gs', label: '기공 전도도 gs (mol m⁻² s⁻¹)', min: 0, max: 0.5, step: 0.01, value: st.gs, format: f2, onInput: function (v) { st.gs = v; kick(); } });
    var g3 = api.group();
    var bA = api.button('기공 자동 조절(문턱 −1.8 MPa)', function (b) { st.auto = !st.auto; b.setAttribute('aria-pressed', st.auto ? 'true' : 'false'); kick(); }, { parent: g3, toggle: true, pressed: false });
    var g4 = api.group();
    api.button('이 상태 기록', function () { record(); }, { parent: g4, primary: true });
    api.button('기록 지우기', function () { pts = []; pend = false; draw(); }, { parent: g4 });
    api.button('물관 회복(새 물관)', function () { psiMin = Math.min(0, psi); failed = false; if (psi <= PSI_FAIL + 1e-9) { psi = st.ps - 0.0098 * st.h; psiMin = Math.min(0, psi); } kick(); }, { parent: g4 });

    function rsoil() { return st.ps < -0.2 ? RB.soil * Math.pow(st.ps / -0.2, st.bexp) : RB.soil; }
    function frac(p) { return 1 / (1 + Math.exp(-st.a * (p - st.p50))); }
    function rtot() { return rsoil() + RB.root + RB.stem + RB.leaf; }
    function Kof(p) { return frac(Math.min(p, psiMin)) / rtot(); }  // 이력: 가장 낮았던 Ψ 로 전도도
    function src() { return st.ps - 0.0098 * st.h; }
    function demand() { return st.gs * st.vpd / 101.3 * 1000; }
    function emax() {
      var d = src() - PTH;
      return d > 0 ? frac(Math.min(PTH, psiMin)) / rtot() * d : 0;
    }
    function transp() {
      var e = demand();
      if (st.auto) e = Math.min(e, emax());
      return e;
    }
    function supply(p) { return Kof(p) * (src() - p); }
    // 정상 상태(안정한 가지): 공급 = E 인 가장 덜 음인 Ψ. 없으면 null
    function steady(e) {
      var a = src(), p = a, prev = supply(p) - e;
      if (e <= 0) return a;
      for (var i = 1; i <= 2000; i++) {
        var q = a + (PSI_FAIL - a) * i / 2000, v = supply(q) - e;
        if (prev < 0 && v >= 0) {
          var lo = p, hi = q;
          for (var k = 0; k < 50; k++) { var m = (lo + hi) / 2; if (supply(m) - e < 0) lo = m; else hi = m; }
          return (lo + hi) / 2;
        }
        p = q; prev = v;
      }
      return null;
    }
    function settle() {
      // 움직임 줄이기: 바로 정상 상태(또는 실패)로
      var e = transp(), s = steady(e);
      if (s === null) { psi = PSI_FAIL; failed = true; } else { psi = s; }
      psiMin = Math.min(psiMin, psi);
      if (!failed) { var s2 = steady(transp()); if (s2 !== null) psi = s2; }
    }
    var L = api.loop(function (dt) {
      var steps = 20, h = dt * 0.3 / steps;
      for (var i = 0; i < steps; i++) {
        if (failed) break;
        E = transp();
        S = supply(psi);
        psi += h * (S - E) / CAP;
        if (psi < psiMin) psiMin = psi;
        if (psi <= PSI_FAIL) { psi = PSI_FAIL; psiMin = PSI_FAIL; failed = true; }
      }
      E = transp(); S = supply(psi);
      update();
      if (pend && (failed || Math.abs(S - E) < 0.02)) record();
      if (!failed && Math.abs(S - E) < 1e-4) L.pause();
      if (failed) L.pause();
    });
    function kick() {
      if (api.reduced) { settle(); E = transp(); S = supply(psi); update(); return; }
      update(); L.play();
    }
    function record() {
      var steadyNow = !failed && Math.abs(S - E) < 0.02;
      // 아직 변하는 중이면 기록을 걸어 두었다가 정상 상태가 되는 순간 찍는다(실패하면 취소)
      if (!steadyNow) { pend = !failed && !api.reduced; rSt.set(failed ? '수리 실패 — 기록할 정상 상태가 없음' : '정상 상태가 되면 기록한다'); return; }
      pend = false;
      pts.push({ x: psi, y: E, ps: st.ps });
      draw();
    }
    function update() {
      E = transp(); S = supply(psi);
      rPsi.set(f2(psi) + ' MPa');
      rE.set(f2(E) + ' mmol m⁻² s⁻¹');
      rS.set(f2(S));
      rG.set((E / (st.vpd / 101.3 * 1000)).toFixed(3));
      rP.set((100 * (1 - frac(psiMin))).toFixed(0) + ' %');
      rM.set(f2(emax()));
      rSt.set(failed ? '수리 실패(전도도 거의 0)' : (Math.abs(S - E) < 0.02 ? '정상 상태' : (S < E ? '잎 Ψ 하락 중' : '잎 Ψ 회복 중') + (pend ? ' — 멈추면 기록' : '')));
      draw();
    }
    var COLS = ['figBlue', 'figRed', 'figGreen', 'figViolet', 'figAmber', 'figTeal'];
    function txt(s, x, y, col, al, sz, T) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (sz || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var r1, r2, r3;
      if (narrow) {
        r1 = { x: 46, y: 22, w: W - 60, h: H * 0.42 - 50 };
        r3 = { x: 46, y: H * 0.42 + 4, w: W - 60, h: 16 };
        r2 = { x: 46, y: H * 0.42 + 62, w: W - 60, h: H * 0.58 - 104 };
      } else {
        r1 = { x: 48, y: 22, w: W * 0.44 - 60, h: H - 72 };
        r3 = { x: W * 0.44 + 8, y: 22, w: 22, h: H - 72 };
        r2 = { x: W * 0.44 + 92, y: 22, w: W * 0.56 - 106, h: H - 72 };
      }
      var ymin = -6;
      function Y1(v) { return r1.y + (0 - Math.max(ymin, v)) / (0 - ymin) * r1.h; }
      ctx.lineWidth = 1; ctx.font = '11px ' + T.fontBody;
      for (var t = 0; t >= ymin; t -= 1) {
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(r1.x, Y1(t)); ctx.lineTo(r1.x + r1.w, Y1(t)); ctx.stroke();
        txt(String(t).replace('-', '−'), r1.x - 5, Y1(t) + 4, T.figMuted, 'right', 11, T);
      }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r1.x, r1.y, r1.w, r1.h);
      txt('Ψ (MPa)', r1.x, r1.y - 8, T.figInk, 'left', 12, T);
      // 경로 계단
      var f = frac(Math.min(psi, psiMin)), rs = rsoil();
      var v = [st.ps], cum = st.ps;
      [rs, RB.root, RB.stem, RB.leaf].forEach(function (r, i) { cum -= S * r / f; if (i === 2) cum -= 0.0098 * st.h; v.push(cum); });
      v[4] = psi;
      var labs = ['흙', '뿌리 표면', '뿌리 물관', '줄기 꼭대기', '잎'];
      var dx = r1.w / 5;
      ctx.strokeStyle = failed ? T.figRed : T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var i = 0; i < 5; i++) {
        var xa = r1.x + dx * (i + 0.15), xb = r1.x + dx * (i + 0.85);
        if (i) ctx.lineTo(xa, Y1(v[i])); else ctx.moveTo(xa, Y1(v[i]));
        ctx.lineTo(xb, Y1(v[i]));
      }
      ctx.stroke();
      for (i = 0; i < 5; i++) {
        var lx = r1.x + dx * (i + 0.5);
        txt(labs[i].split(' ')[0], lx, r1.y + r1.h + 14, T.figInk, 'center', 11, T);
        if (labs[i].indexOf(' ') > 0) txt(labs[i].split(' ')[1], lx, r1.y + r1.h + 27, T.figInk, 'center', 11, T);
        var vy = Y1(v[i]) - 6; if (vy < r1.y + 12) vy = Y1(v[i]) + 15;  // 맨 위에서는 축 제목과 겹치지 않게 선 아래에
        if (v[i] > ymin) txt(v[i].toFixed(2).replace('-', '−'), lx, vy, T.figInk, 'center', 11, T);
      }
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(r1.x, Y1(PTH)); ctx.lineTo(r1.x + r1.w, Y1(PTH)); ctx.stroke(); ctx.setLineDash([]);
      txt('잎 물관 위험선 −1.8', r1.x + r1.w - 4, Y1(PTH) + 14, T.figAmber, 'right', 11, T);
      // PLC 막대
      var plc = 100 * (1 - frac(psiMin));
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(r3.x, r3.y, r3.w, r3.h);
      ctx.fillStyle = T.figRed;
      if (narrow) { ctx.fillRect(r3.x, r3.y, r3.w * plc / 100, r3.h); txt('줄기 PLC ' + plc.toFixed(0) + ' %', r3.x, r3.y + r3.h + 14, T.figInk, 'left', 11, T); }
      else { ctx.fillRect(r3.x, r3.y + r3.h * (1 - plc / 100), r3.w, r3.h * plc / 100); txt('PLC', r3.x + r3.w / 2, r3.y + r3.h + 14, T.figInk, 'center', 11, T); txt(plc.toFixed(0) + '%', r3.x + r3.w / 2, r3.y + r3.h + 27, T.figInk, 'center', 11, T); }
      // 기록 그래프
      var xr = [0, -6], yr = [0, 16];
      function X2(x) { return r2.x + (x - xr[0]) / (xr[1] - xr[0]) * r2.w; }
      function Y2(y) { return r2.y + r2.h - (y - yr[0]) / (yr[1] - yr[0]) * r2.h; }
      ctx.lineWidth = 1;
      for (var a = 0; a >= -6; a -= 1) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X2(a), r2.y); ctx.lineTo(X2(a), r2.y + r2.h); ctx.stroke(); txt(String(a).replace('-', '−'), X2(a), r2.y + r2.h + 14, T.figMuted, 'center', 11, T); }
      for (var b = 0; b <= 16; b += 4) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(r2.x, Y2(b)); ctx.lineTo(r2.x + r2.w, Y2(b)); ctx.stroke(); txt(String(b), r2.x - 5, Y2(b) + 4, T.figMuted, 'right', 11, T); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r2.x, r2.y, r2.w, r2.h);
      txt('E (mmol m⁻² s⁻¹)', r2.x, r2.y - 8, T.figInk, 'left', 12, T);
      txt('잎 Ψ (MPa) → 더 음', r2.x + r2.w / 2, r2.y + r2.h + 30, T.figInk, 'center', 12, T);
      var seen = [];
      pts.forEach(function (p) { var k = p.ps.toFixed(2); if (seen.indexOf(k) < 0) seen.push(k); });
      pts.forEach(function (p) {
        var c = T[COLS[seen.indexOf(p.ps.toFixed(2)) % COLS.length]];
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X2(p.x), Y2(Math.min(16, p.y)), 4.5, 0, 7); ctx.fill();
      });
      seen.slice(0, 6).forEach(function (k, i) { txt('● 흙 ' + k.replace('-', '−'), r2.x + r2.w - 6, r2.y + 16 + 15 * i, T[COLS[i]], 'right', 11, T); });
      if (!pts.length) txt('정상 상태에서 "이 상태 기록"을 누르면 점이 쌓인다', r2.x + r2.w / 2, r2.y + r2.h / 2, T.figMuted, 'center', 12, T);
      // 지금 상태(속 빈 원)
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(X2(Math.max(-6, psi)), Y2(Math.min(16, E)), 6, 0, 7); ctx.stroke();
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    // 처음: 기본값의 정상 상태에서 시작
    settle(); E = transp(); S = supply(psi); update();
  }
});
