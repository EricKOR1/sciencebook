/* 생화학 11: 요소 회로–시트르산 회로 '두 바퀴 자전거' — 아미노산 질소 유입, N-아세틸글루탐산, 아르지니노석신산 합성 효소 활성을 바꿔 요소 생성·혈중 NH4+·중간체 축적·ATP 장부를 본다 */
(function () {
  /* 모형(상대 단위가 아닌 몸 전체 mmol, 시간 h). 상태: A = NH4+(몸 전체 물 40 L), G = 글루탐산·아스파트산 질소 풀,
     Q = 글루타민(근육·뇌의 완충), Orn·Cit·AS·Arg = 오르니틴 운반체 풀(합 10 mmol 일정).
     J      = 식이 단백질(g/일)/6.25/14 → mmol N/h, G 로 들어온다
     vGDH   = kG·G − kR·A                            G ⇌ NH4+ (GDH 는 가역: 암모니아가 쌓이면 거꾸로 글루탐산 쪽으로)
     v1     = V1·f(NAG)·A/(KA + A)·Orn/(KO + Orn)     CPS Ⅰ + OTC (카바모일 인산은 바로 쓰인다)
     v3     = V3·act·Cit/(KC + Cit)·G/(KG + G)       아르지니노석신산 합성 효소(아스파트산은 G 에서, 옥살아세트산은 샛길로 되돌아온다)
     v4     = k4·AS                                  분해 효소 → 아르지닌 + 푸마르산(→ 말산 → 옥살아세트산, NADH 1)
     v5     = k5·Arg                                 아르지네이스 → 요소 + 오르니틴
     vGS    = VS·A/(KS + A), vQ = kQ·Q               글루타민 합성(NH4+ + 글루탐산, 암모니아 완충)과 간의 글루타민 가수 분해
     f(NAG) = NAG/(0.5 + NAG)  (NAG 상대값 1 = 정상) */
  var P = { V1: 84.3, KA: 2.0, KO: 1.0, V3: 81.6, KC: 1.0, KG: 20, k4: 60, k5: 100, kG: 0.43, kR: 2.0, VS: 12, KS: 4, kQ: 0.1, VOL: 40, ORN: 10 };
  function fNAG(n) { return n / (0.5 + n); }
  function J(prot) { return prot / 6.25 / 14 * 1000 / 24; }            // mmol N/h
  function rates(s, u) {
    var r = {}, e = u.enz || 1;   // e = 다섯 효소의 양(장기 조절, 정상 1)
    r.J = J(u.prot);
    r.gdh = P.kG * s.G - P.kR * s.A;
    r.v1 = e * P.V1 * fNAG(u.nag) * s.A / (P.KA + s.A) * s.Orn / (P.KO + s.Orn);
    r.v3 = e * P.V3 * u.ass * s.Cit / (P.KC + s.Cit) * s.G / (P.KG + s.G);
    r.v4 = e * P.k4 * s.AS;
    r.v5 = e * P.k5 * s.Arg;
    r.gs = P.VS * s.A / (P.KS + s.A);
    r.q = P.kQ * s.Q;
    return r;
  }
  function step(s, u, dt) {
    var r = rates(s, u);
    s.G += (r.J - r.gdh - r.v3 - r.gs + r.q) * dt;
    s.A += (r.gdh - r.v1 - r.gs + r.q) * dt;   // 글루타민 합성: NH4+ + 글루탐산 → 글루타민, 가수 분해는 그 반대
    s.Q += (r.gs - r.q) * dt;
    s.Cit += (r.v1 - r.v3) * dt;
    s.AS += (r.v3 - r.v4) * dt;
    s.Arg += (r.v4 - r.v5) * dt;
    s.Orn += (r.v5 - r.v1) * dt;
    s.urea = (s.urea || 0) + r.v5 * dt;
    s.atp = (s.atp || 0) + (2 * r.v1 + 2 * r.v3) * dt;
    s.nadh = (s.nadh || 0) + r.v4 * dt;
    s.Nin = (s.Nin || 0) + r.J * dt;
    return r;
  }
  function steady(u) {   // 정상 상태 찾기(충분히 오래 돌림)
    var s = { A: 1.2, G: 50, Q: 20, Orn: 9, Cit: 0.5, AS: 0.3, Arg: 0.2 };
    for (var i = 0; i < 400000; i++) step(s, u, 0.002);
    s.urea = s.atp = s.nadh = s.Nin = 0;
    return s;
  }
  function run(u0, u1, T0, T, dt) {   // T0 시간 동안 u0(정상), 그 뒤 u1
    dt = dt || 0.002;
    var s = steady(u0), out = [], t = 0, every = Math.round(0.05 / dt), k = 0, r;
    while (t < T - 1e-9) {
      var u = t < T0 ? u0 : u1;
      r = step(s, u, dt); t += dt; k++;
      if (k % every === 0) out.push({ t: t, nh4: s.A / P.VOL * 1000, cit: s.Cit, as: s.AS, orn: s.Orn, arg: s.Arg, gln: s.Q, G: s.G, r: r });
    }
    return { s: s, out: out, last: r };
  }

  var BASE = { prot: 80, nag: 1, ass: 1 };
  if (typeof Sims === 'undefined') { module.exports = { run: run, steady: steady, rates: rates, J: J, P: P }; return; }

  Sims.register('mj-urea-krebs-bicycle', {
    title: '요소 회로와 시트르산 회로의 맞물림',
    caption: '처음 2시간은 정상(단백질 80 g/일, NAG 상대값 1, 아르지니노석신산 합성 효소 100 %)의 정상 상태이고, 2시간째에 조절값을 바꾼 뒤 24시간까지의 변화를 그린다. '
      + '모형: 식이 단백질 질소가 글루탐산·아스파트산 풀로 들어와 GDH 로 NH₄⁺ 가 되고, CPS Ⅰ(NAG 필요, f = NAG/(0.5 + NAG))과 OTC 가 오르니틴과 함께 시트룰린을, 아르지니노석신산 합성 효소가 시트룰린 + 아스파트산을 쓴다. '
      + '분해 효소가 내놓은 푸마르산은 말산 → 옥살아세트산(NADH 1)을 거쳐 아스파트산으로 돌아온다(오른쪽 바퀴). 오르니틴 운반체 총량 10 mmol, 몸 전체 물 40 L 로 혈중 NH₄⁺ 를 환산하고(정상 약 30 μM), '
      + '글루타민 합성(근육·뇌)이 암모니아를 일부 붙잡는다. 효소 최대 속도와 K 값은 정상 상태가 맞도록 고른 모형 값이며 며칠에 걸친 효소 양의 증가(장기 조절)는 \'고단백 식사\' 사전 설정에서만 다섯 효소의 양을 2배로 놓아 나타냈다(그때는 처음 2시간도 효소가 2배인 간이다. 효소 양을 그대로 두고 단백질만 늘리면 이 모형에서는 혈중 NH₄⁺ 가 정상 범위를 넘는다). '
      + '장부: CPS Ⅰ ATP 2개, 아르지니노석신산 합성 효소 ATP → AMP + PPᵢ(2당량), 샛길의 NADH 1개 = 2.5 ATP.',
    init: function (api) {
      var u = { prot: 80, nag: 1, ass: 1, enz: 1 };
      var cv = api.canvas({ aspect: function (w) { return w < 500 ? 2.3 : w < 900 ? 1.05 : 0.6; }, label: '맞물린 두 회로와 혈중 암모니아·중간체의 시간 그래프' });
      var ctx = cv.ctx;
      var rU = api.readout('요소 생성 '), rN = api.readout('혈중 NH₄⁺ '), rB = api.readout('질소 수지 '), rA = api.readout('ATP 장부 ');
      var gP = api.group();
      var PRE = [
        ['정상', { prot: 80, nag: 1, ass: 1 }],
        ['예제 4: 요소 질소 12 g/일', { prot: 75, nag: 1, ass: 1 }],
        ['고단백 식사(며칠 적응: 효소 2배)', { prot: 200, nag: 1.6, ass: 1, enz: 2 }],
        ['NAG 합성 효소 결핍', { prot: 80, nag: 0.05, ass: 1 }],
        ['시트룰린혈증(ASS 5 %)', { prot: 80, nag: 1, ass: 0.05 }]];
      var pb = PRE.map(function (p) { return api.button(p[0], function () { setU(p[1]); }, { toggle: true, pressed: p[0] === '정상', parent: gP }); });
      var sP = api.slider({ id: 'mj-urea-prot', label: '아미노산 공급(식이 단백질)', min: 10, max: 250, step: 5, value: 80,
        format: function (v) { return v + ' g/일 (N ' + (v / 6.25).toFixed(1) + ' g)'; }, onInput: function (v) { u.prot = v; recompute(); } });
      var sN = api.slider({ id: 'mj-urea-nag', label: 'N-아세틸글루탐산(상대값)', min: 0, max: 2, step: 0.05, value: 1,
        format: function (v) { return v.toFixed(2) + ' → CPS Ⅰ ' + Math.round(fNAG(v) / fNAG(1) * 100) + ' %'; }, onInput: function (v) { u.nag = v; recompute(); } });
      var sA = api.slider({ id: 'mj-urea-ass', label: '아르지니노석신산 합성 효소 활성', min: 0, max: 100, step: 1, value: 100,
        format: function (v) { return v + ' %'; }, onInput: function (v) { u.ass = v / 100; recompute(); } });
      var R = null, phase = 0, spd = 0;
      function setU(p) { u.enz = p.enz || 1; u.prot = p.prot; u.nag = p.nag; u.ass = p.ass; sP.set(p.prot); sN.set(p.nag); sA.set(Math.round(p.ass * 100)); }
      function mark() { pb.forEach(function (b, i) { var q = PRE[i][1]; b.setAttribute('aria-pressed', String(q.prot === u.prot && Math.abs(q.nag - u.nag) < 1e-9 && Math.abs(q.ass - u.ass) < 1e-9 && (q.enz || 1) === u.enz)); }); }
      function recompute() { mark(); R = run({ prot: BASE.prot, nag: BASE.nag, ass: BASE.ass, enz: u.enz }, u, 2, 24, 0.002); draw(); }
      function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
      function f2(x) { return (Math.round(x * 100) / 100).toFixed(2); }

      function wheels(T, x0, y0, w, h) {
        var L = R.last, s = R.s;
        var vert = w < 500, ROT = vert ? -90 : 0;
        var r1 = vert ? Math.min((w - 190) / 2, (h - 120) / 3.72) : Math.min((w - 170) / 3.8, h * 0.3), r2 = r1 * 0.86;
        var cx1 = vert ? x0 + w / 2 : x0 + 84 + r1, cy = vert ? y0 + 66 + r1 : y0 + h * 0.5;
        var cx2 = vert ? cx1 : cx1 + r1 + r2 + 6, cy2 = vert ? cy + r1 + r2 + 6 : cy;
        ctx.save();
        // 바퀴 테두리와 톱니
        [[cx1, r1, 1, T.figBlue, '요소 회로', cy], [cx2, r2, -r1 / r2, T.figAmber, '시트르산 회로', cy2]].forEach(function (g) {
          var cy = g[5];
          ctx.strokeStyle = g[3]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g[0], cy, g[1], 0, 2 * Math.PI); ctx.stroke();
          ctx.lineWidth = 4;
          var n = Math.round(g[1] / 6);
          for (var k = 0; k < n; k++) {
            var a = phase * g[2] + k * 2 * Math.PI / n;
            ctx.beginPath(); ctx.moveTo(g[0] + Math.cos(a) * (g[1] - 3), cy + Math.sin(a) * (g[1] - 3)); ctx.lineTo(g[0] + Math.cos(a) * (g[1] + 4), cy + Math.sin(a) * (g[1] + 4)); ctx.stroke();
          }
          ctx.fillStyle = T.figMuted; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText(g[4], g[0], cy + 4);
        });
        function node(x, y, amt, ref, col, lab, sub, ang) {
          var rr = Math.max(7, Math.min(r1 * 0.42, 9 * Math.sqrt(amt / ref)));
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = col; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, rr, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
          var ca = Math.cos((ang + ROT) * Math.PI / 180), sa = Math.sin((ang + ROT) * Math.PI / 180);
          var lx = x + ca * (rr + 6), ly = y - sa * (rr + 6) + 4;
          ctx.textAlign = ca > 0.35 ? 'left' : ca < -0.35 ? 'right' : 'center';
          if (Math.abs(ca) <= 0.35) ly += sa > 0 ? -4 : 10;
          if (vert && sub) { ctx.fillText(lab, lx, ly - 7); ctx.fillText(sub, lx, ly + 8); } else ctx.fillText(lab + (sub ? ' ' + sub : ''), lx, ly);
        }
        var P1 = function (deg, rr) { var a = (deg + ROT) * Math.PI / 180; return [cx1 + Math.cos(a) * (rr || r1), cy - Math.sin(a) * (rr || r1)]; };
        var P2 = function (deg) { var a = (deg + ROT) * Math.PI / 180; return [cx2 + Math.cos(a) * r2, cy2 - Math.sin(a) * r2]; };
        var pO = P1(215), pC = P1(140), pS = P1(55), pR = P1(305);
        node(pO[0], pO[1], s.Orn, 9, T.figBlue, '오르니틴', f1(s.Orn), 215);
        node(pC[0], pC[1], s.Cit, 0.5, s.Cit > 1.5 ? T.figRed : T.figBlue, '시트룰린', f2(s.Cit), 140);
        node(pS[0], pS[1], s.AS, 0.3, s.AS > 1 ? T.figRed : T.figBlue, '아르지니노석신산', f2(s.AS), 90);
        node(pR[0], pR[1], s.Arg, 0.2, T.figBlue, '아르지닌', f2(s.Arg), 270);
        var qF = P2(235), qM = P2(310), qO = P2(30), qA = P2(125);
        node(qF[0], qF[1], 0.3, 0.3, T.figAmber, '푸마르산', null, 270);
        node(qM[0], qM[1], 0.3, 0.3, T.figAmber, '말산', null, 310);
        node(qO[0], qO[1], 0.3, 0.3, T.figAmber, '옥살아세트산', null, 40);
        node(qA[0], qA[1], 0.3, 0.3, T.figGreen, '아스파트산', null, 90);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figGreen; ctx.textAlign = 'left';
        ctx.fillText('NADH ' + f1(L.v4) + '/h', qM[0] + 8, qM[1] + (vert ? -14 : 32));
        // 들어오고 나가는 것
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
        var pin = P1(180, r1 + 10);
        ctx.textAlign = 'center'; ctx.fillText('NH₄⁺ + HCO₃⁻ →', pin[0], pin[1] + 4);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('CPS Ⅰ · 2 ATP', pin[0], pin[1] + (vert ? -12 : 18));
        var pu = P1(270, r1 + 36);
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
        if (vert) { ctx.textAlign = 'right'; ctx.fillText('← 요소', cx1 - r1 - 10, cy - 4); ctx.fillText(f1(L.v5) + ' mmol/h', cx1 - r1 - 10, cy + 12); } else { ctx.textAlign = 'center'; ctx.fillText('→ 요소 ' + f1(L.v5) + ' mmol/h', pu[0], pu[1] + 8); }
        ctx.fillStyle = u.ass < 0.5 ? T.figRed : T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        var pa = P1(90, r1 + 40);
        ctx.fillText('아르지니노석신산 합성 효소 ' + Math.round(u.ass * 100) + ' % · ATP → AMP' + (u.enz !== 1 ? ' · 효소 양 ×' + u.enz : ''), vert ? cx1 : pa[0] + r1 * 0.3, vert ? y0 + 14 : pa[1] - 6);
        ctx.restore();
      }
      function plot(T, x0, y0, w, h, series, ymax, title, ylab, band) {
        var L = x0 + 44, Rr = x0 + w - 8, Tp = y0 + 38, B = y0 + h - 22;
        var X = function (t) { return L + t / 24 * (Rr - L); }, Y = function (v) { return B - Math.min(v, ymax * 1.04) / ymax * (B - Tp); };
        ctx.save();
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, L, y0 + 12);
        if (band) { ctx.fillStyle = T.figSoftGreen; ctx.fillRect(L, Y(band[1]), Rr - L, Y(band[0]) - Y(band[1])); }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
        for (var k = 0; k <= 4; k++) { var v = ymax * k / 4, yy = Y(v); ctx.beginPath(); ctx.moveTo(L, yy); ctx.lineTo(Rr, yy); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(ymax >= 10 ? String(Math.round(v)) : String(Math.round(v * 100) / 100), L - 4, yy + 4); }
        ctx.textAlign = 'center';
        for (var t = 0; t <= 20; t += 4) ctx.fillText(String(t), X(t), B + 14);
        ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(2), Tp); ctx.lineTo(X(2), B); ctx.stroke(); ctx.setLineDash([]);
        series.forEach(function (sr) {
          ctx.strokeStyle = sr.c; ctx.lineWidth = 2.2; ctx.beginPath();
          R.out.forEach(function (o, i) { var yy = Y(sr.f(o)); if (i) ctx.lineTo(X(o.t), yy); else ctx.moveTo(X(o.t), yy); });
          ctx.stroke();
        });
        ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
        var lx = L + 6;
        series.forEach(function (sr) { ctx.fillStyle = sr.c; ctx.fillRect(lx, y0 + 22, 10, 3); ctx.fillStyle = T.figInk; ctx.fillText(sr.n, lx + 13, y0 + 27); lx += 24 + ctx.measureText(sr.n).width; });
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(ylab, Rr, B + 14 + 0);
        ctx.restore();
      }
      function draw() {
        if (!R) return;
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        var narrow = w < 900;
        var wx = 0, wy = 0, ww = narrow ? w : w * 0.5, wh = narrow ? h * (w < 500 ? 0.5 : 0.42) : h;
        wheels(T, wx, wy, ww, wh);
        var gx = narrow ? 0 : w * 0.5, gy = narrow ? h * (w < 500 ? 0.52 : 0.44) : 0, gw = narrow ? w : w * 0.5, gh = (narrow ? h * (w < 500 ? 0.48 : 0.56) : h) / 2;
        var nmax = Math.max(100, Math.ceil(Math.max.apply(null, R.out.map(function (o) { return o.nh4; })) / 50) * 50);
        plot(T, gx, gy, gw, gh, [{ n: '혈중 NH₄⁺ (μM)', c: T.figRed, f: function (o) { return o.nh4; } }], nmax, '혈중 NH₄⁺ (μM) · 초록 띠 = 정상 범위', '시간 (h)', [15, 45]);
        var cmax = 2 * Math.max(1, Math.ceil(0.5 * Math.max.apply(null, R.out.map(function (o) { return Math.max(o.cit, o.as, o.r.v5 / 10); })) * 1.1));
        plot(T, gx, gy + gh, gw, gh, [
          { n: '시트룰린', c: T.figBlue, f: function (o) { return o.cit; } },
          { n: '아르지니노석신산', c: T.figViolet, f: function (o) { return o.as; } },
          { n: '요소 ÷ 10 (mmol/h)', c: T.figGreen, f: function (o) { return o.r.v5 / 10; } }], cmax, '중간체 (mmol)와 요소 생성 속도', '시간 (h)');
        var L = R.last, s = R.s;
        var ureaDay = L.v5 * 24 / 1000, Nin = L.J, Nout = 2 * L.v5;
        rU.set(f1(L.v5) + ' mmol/h = ' + f2(ureaDay) + ' mol/일');
        rN.set(Math.round(s.A / P.VOL * 1000) + ' μM' + (s.A / P.VOL * 1000 > 60 ? ' (고암모니아혈증)' : ''));
        var bal = Math.abs(Nin - Nout) / Nin < 0.01;
        rB.set('유입 N ' + f1(Nin) + ' · 요소 N(2×요소) ' + f1(Nout) + ' mmol/h' + (bal ? ' — 정상 상태' : Nin > Nout ? ' — 질소 축적 중' : ' — 쌓인 질소가 빠지는 중'));
        var atpU = (2 * L.v1 + 2 * L.v3) / L.v5, netU = (2 * L.v1 + 2 * L.v3 - 2.5 * L.v4) / L.v5;
        rA.set(L.v5 > 0.05 ? ('요소 1개당 ' + f1(atpU) + ' ATP, NADH 회수 뒤 알짜 ' + f1(netU) + ' · 하루 총 ' + f2((2 * L.v1 + 2 * L.v3) * 24 / 1000) + ' mol, 알짜 ' + f2((2 * L.v1 + 2 * L.v3 - 2.5 * L.v4) * 24 / 1000) + ' mol') : '요소가 거의 나오지 않는다');
        spd = L.v3 / 19;
      }
      var loop = api.loop(function (dt) { phase += dt * 1.2 * spd; draw(); });
      api.onResize(draw);
      api.onTheme(draw);
      recompute();
      if (!api.reduced) loop.play();
    },
  });
})();
