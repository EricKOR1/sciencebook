/* 식물생리학 3: 포화 펄스(PAM) 형광 실험실 — 경쟁 모형으로 계산한 형광 기록과 ΦPSII·qP·NPQ·ETR, NPQ 이완, 광억제 */
Sims.register('mj-pam-fluorescence-lab', {
  title: '포화 펄스 형광 실험실 — 형광 기록에서 광계 Ⅱ 의 장부 읽기',
  caption: '어둠에 적응한 잎에서 시작한다. 작용광을 켜고 2분마다 포화 펄스(자동)를 넣어 F′ 와 Fm′ 를 읽고, 빛을 끈 뒤 NPQ 가 풀리는 모습을 보자. 하류의 전자 소비 능력(Jmax)을 줄이면 반응 중심이 닫혀 qP 가 떨어지고, '
    + 'PsbS 를 없애거나(npq4) 잔토필 회로를 막으면(npq1) NPQ 가 작아진다. 링코마이신은 D1 수선을 막아 시간이 갈수록 광억제(활성 광계 Ⅱ 감소)가 쌓인다(빠르게 보기 ×10 으로 확인). '
    + '모형(②의 호수 모형): 형광 = c·kF/(kF + kD + kN + kQ(1 − N) + kP·N·q), kF 0.07, kD 0.33, kP 2.0, 손상 중심의 소광 kQ 0.6 ns⁻¹, q 는 열린 중심의 비율. '
    + '광계 Ⅱ 로 가는 광자 0.85 × 0.5 × PPFD 가운데 하류가 받아 주는 만큼만 전자가 흐르고(나머지는 중심을 닫음), 받아 주는 능력은 Jmax·온도 인자·캘빈 회로 활성화(시간 상수 2분)로 정했다. '
    + '루멘 산성화 신호는 넘치는 들뜸의 몫을 따라 약 20초에 켜지고 꺼지며, kN/(kF + kD) = PsbS·신호·(1.3 + 1.2·제아잔틴) + 0.35·제아잔틴(qZ, 제아잔틴은 약 15분에 되돌아감)이다. '
    + '손상 속도 상수는 PPFD 에 비례하고, 수선 속도 상수는 일정하되 온도가 낮으면 줄어든다(⑤의 손상–수선 모형, 값은 예제 5 의 잎에 맞췄다). 펄스 순간에는 상태가 바뀌지 않는다고 보았고, 상태 전이와 광계 Ⅰ 형광은 무시했다. 값은 모식이다.',
  init: function (api) {
    var kF = 0.07, kD = 0.33, kP = 2.0, kQ = 0.6, C = 1800 / 0.175;
    var st = { I: 600, on: false, Jm: 150, psbs: 1, vde: true, linco: false, T: 25, fast: false, auto: true };
    var S, trace, pulses, last;
    function reset() {
      S = { t: 0, act: 0.3, p: 0, Z: 0, N: 1, nextPulse: 2 };
      trace = []; pulses = []; last = null;
      st.on = false; if (bOn) { bOn.setAttribute('aria-pressed', 'false'); bOn.textContent = '작용광 켜기'; }
      record(); S.t = 0.5; record(); pulse(); S.t = 1; record();
      S.Fm0 = pulses[0].pk; S.F00 = pulses[0].base;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.52; }, label: '시간에 따른 엽록소 형광 기록과 포화 펄스 봉우리, 들뜸 에너지의 갈래 막대' });
    var ctx = cv.ctx;
    var rD = api.readout('어둠 F₀ · Fm · Fv/Fm'), rL = api.readout('마지막 펄스 F′ · Fm′ · F₀′'), rE = api.readout('ΦPSII · qP · Fv′/Fm′'),
      rN = api.readout('NPQ · ETR'), rI = api.readout('활성 광계 Ⅱ N');
    var g1 = api.group(), g2 = api.group(), g3 = api.group(), g4 = api.group();
    var bOn = api.button('작용광 켜기', function () { st.on = !st.on; bOn.setAttribute('aria-pressed', String(st.on)); bOn.textContent = st.on ? '작용광 끄기' : '작용광 켜기'; S.nextPulse = S.t + 1; draw(); }, { toggle: true, pressed: false, parent: g1, primary: true });
    api.button('포화 펄스', function () { pulse(); draw(); }, { parent: g1 });
    var bAuto = api.button('2분마다 자동 펄스', function () { st.auto = !st.auto; bAuto.setAttribute('aria-pressed', String(st.auto)); }, { toggle: true, pressed: true, parent: g1 });
    var bPlay = api.button('❚❚ 멈춤', function () { if (L.wanted) { L.pause(); } else { L.play(); } sync(); }, { parent: g1 });
    var bFast = api.button('빠르게 보기 ×10', function () { st.fast = !st.fast; bFast.setAttribute('aria-pressed', String(st.fast)); draw(); }, { toggle: true, pressed: false, parent: g1 });
    api.slider({ id: 'mj-pam-fluorescence-lab-ppfd', label: '작용광 PPFD', min: 0, max: 2000, step: 10, value: st.I, parent: g2,
      format: function (v) { return v + ' μmol m⁻² s⁻¹'; }, onInput: function (v) { st.I = v; } });
    api.slider({ id: 'mj-pam-fluorescence-lab-jmax', label: '하류 소비 능력 Jmax', min: 50, max: 250, step: 5, value: st.Jm, parent: g2,
      format: function (v) { return v + ''; }, onInput: function (v) { st.Jm = v; } });
    api.slider({ id: 'mj-pam-fluorescence-lab-temp', label: '잎 온도', min: 5, max: 35, step: 1, value: st.T, parent: g2,
      format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = v; } });
    var sP = api.slider({ id: 'mj-pam-fluorescence-lab-psbs', label: 'PsbS 양', min: 0, max: 2, step: 0.1, value: st.psbs, parent: g3,
      format: function (v) { return v.toFixed(1) + ' 배'; }, onInput: function (v) { st.psbs = v; syncG(); } });
    var bWT = api.button('야생형', function () { sP.set(1); st.vde = true; syncG(); }, { toggle: true, pressed: true, parent: g3 });
    var bN4 = api.button('npq4 (PsbS 없음)', function () { sP.set(0); st.vde = true; syncG(); }, { toggle: true, pressed: false, parent: g3 });
    var bN1 = api.button('npq1 (탈에폭시화 효소 없음)', function () { sP.set(1); st.vde = false; syncG(); }, { toggle: true, pressed: false, parent: g3 });
    var bLi = api.button('링코마이신', function () { st.linco = !st.linco; bLi.setAttribute('aria-pressed', String(st.linco)); }, { toggle: true, pressed: false, parent: g4 });
    api.button('어둠 적응한 잎으로 다시', function () { reset(); draw(); }, { parent: g4 });
    function syncG() {
      bWT.setAttribute('aria-pressed', String(st.vde && Math.abs(st.psbs - 1) < 1e-9));
      bN4.setAttribute('aria-pressed', String(st.vde && st.psbs === 0));
      bN1.setAttribute('aria-pressed', String(!st.vde));
    }
    function sync() { bPlay.textContent = L.wanted ? '❚❚ 멈춤' : '▶ 시간 흐름'; }

    function nrh(x, m, th) { var b = x + m; return (b - Math.sqrt(Math.max(b * b - 4 * th * x * m, 0))) / (2 * th); }
    function light() { return st.on ? st.I : 0; }
    function kN() { return (kF + kD) * (st.psbs * S.p * (1.3 + 1.2 * S.Z) + 0.35 * S.Z); }
    function state() {
      var I = light(), N = S.N, kn = kN();
      var sum = kF + kD + kn + kQ * (1 - N);
      var Jcap = st.Jm * Math.exp(0.05 * (st.T - 25)) * S.act;
      var phiO = kP * N / (sum + kP * N);
      var etr = I > 0 ? nrh(0.425 * I * phiO, Jcap, 0.97) : 0;
      var q = I > 0 ? Math.min(1, (etr / (0.425 * I)) * sum / (kP * N * (1 - etr / (0.425 * I)))) : 1;
      var etr0 = I > 0 ? nrh(0.425 * I * 0.833 * N, Jcap, 0.97) : 0;
      var ex = I > 0 ? Math.max(0, 1 - etr0 / (0.425 * I * 0.833)) : 0;
      return { I: I, sum: sum, q: q, ex: ex, F: C * kF / (sum + kP * N * q), Fm: C * kF / sum, F0: C * kF / (sum + kP * N), kn: kn };
    }
    function step(dt) {   // dt: 분
      var s = state(), I = s.I;
      var gT = Math.exp(0.07 * (st.T - 25));
      S.act += ((I > 0 ? 1 : 0.3) - S.act) * Math.min(1, dt / 2);
      S.p += (Math.min(1, 1.5 * s.ex) - S.p) * Math.min(1, dt / 0.33);
      S.Z += ((st.vde ? 0.25 * S.p * (1 - S.Z) : 0) - 0.07 * S.Z) * dt;
      var kpi = 1e-5 * I, kr = st.linco ? 0 : 0.04 * gT;
      S.N += (-kpi * S.N + kr * (1 - S.N)) * dt;
      S.t += dt;
    }
    function record() { var s = state(); trace.push([S.t, s.F]); if (trace.length > 20000) trace.splice(0, 5000); }
    function pulse() {
      var s = state();
      var ent = { t: S.t, base: s.F, pk: s.Fm, f0p: s.F0, I: s.I };
      pulses.push(ent); last = ent;
      if (pulses.length > 600) pulses.splice(0, 100);
    }
    var L = api.loop(function (dt) {
      var sim = dt * (st.fast ? 10 : 1);          // 1초 = 1분 (빠르게: 10분)
      var n = Math.max(1, Math.ceil(sim / 0.01)), h = sim / n;
      for (var i = 0; i < n; i++) {
        step(h);
        if (Math.floor((S.t) / 0.05) !== Math.floor((S.t - h) / 0.05)) record();
        if (st.auto && S.t >= S.nextPulse) { pulse(); S.nextPulse += 2; }
        if (!st.auto) S.nextPulse = S.t + 2;
      }
      draw();
    });

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h);
      var P, B;
      if (small) { P = { L: 48, R: w - 10, T: 14, B: h * 0.66 }; B = { L: 12, R: w - 12, T: h * 0.66 + 44, B: h - 8 }; }
      else { P = { L: 56, R: w * 0.7, T: 14, B: h - 36 }; B = { L: w * 0.7 + 24, R: w - 10, T: 24, B: h - 36 }; }
      var win = st.fast ? 200 : 20, t1 = Math.max(win, S.t), t0 = t1 - win, fmax = 2000;
      var X = function (t) { return P.L + (t - t0) / win * (P.R - P.L); };
      var Y = function (f) { return P.B - f / fmax * (P.B - P.T); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (var f = 0; f <= fmax; f += 500) { ctx.beginPath(); ctx.moveTo(P.L, Y(f)); ctx.lineTo(P.R, Y(f)); ctx.stroke(); ctx.fillText(f + '', P.L - 4, Y(f) + 4); }
      ctx.textAlign = 'center';
      var dtk = st.fast ? 50 : 5;
      for (var tk = Math.ceil(t0 / dtk) * dtk; tk <= t1 + 1e-9; tk += dtk) ctx.fillText(Math.round(tk) + '', X(tk), P.B + 14);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(P.L, P.T, P.R - P.L, P.B - P.T);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('시간 (분)', (P.L + P.R) / 2, P.B + 29);
      ctx.save(); ctx.translate(13, (P.T + P.B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('형광 (상대값)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(P.L, P.T, P.R - P.L, P.B - P.T); ctx.clip();
      // 작용광 구간 표시(기록에서)
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8; ctx.beginPath();
      var started = false;
      for (var i = 0; i < trace.length; i++) {
        if (trace[i][0] < t0 - 0.1) continue;
        var x = X(trace[i][0]), y = Y(trace[i][1]);
        if (started) ctx.lineTo(x, y); else { ctx.moveTo(x, y); started = true; }
      }
      ctx.stroke();
      ctx.lineWidth = 1.6;
      pulses.forEach(function (pp) {
        if (pp.t < t0) return;
        ctx.strokeStyle = pp.I > 0 ? T.figGreen : T.figBlue;
        ctx.beginPath(); ctx.moveTo(X(pp.t), Y(pp.base)); ctx.lineTo(X(pp.t), Y(pp.pk)); ctx.stroke();
      });
      ctx.restore();
      if (st.on) { ctx.fillStyle = T.figAmber; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('작용광 켜짐 · PPFD ' + st.I, P.L + 6, P.T + 14); }
      else { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('어둠 (측정광만)', P.L + 6, P.T + 14); }
      // ── 들뜸의 갈래 막대(지금)
      var s = state(), N = S.N, tot = s.sum + kP * N * s.q;
      var parts = [['광화학 kP', kP * N * s.q, T.figBlue], ['형광 kF', kF, T.figRed], ['열 kD', kD, T.figAmber], ['조절된 열 kN', s.kn, T.figViolet], ['손상 중심 kQ', kQ * (1 - N), T.figMuted]];
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      if (small) {
        ctx.fillText('지금 들뜸이 가는 몫', B.L, B.T - 26);
        var x0 = B.L, bw = B.R - B.L;
        parts.forEach(function (pt) { var ww = bw * pt[1] / tot; ctx.fillStyle = pt[2]; ctx.fillRect(x0, B.T - 18, ww, 18); x0 += ww; });
        parts.forEach(function (pt, k) {
          var cx = B.L + (k % 2) * (bw / 2), cy = B.T + 14 + Math.floor(k / 2) * 17;
          ctx.fillStyle = pt[2]; ctx.fillRect(cx, cy - 9, 10, 10); ctx.fillStyle = T.figInk;
          ctx.fillText(pt[0] + ' ' + Math.round(100 * pt[1] / tot) + '%', cx + 14, cy);
        });
      } else {
        ctx.fillText('지금 들뜸이 가는 몫', B.L, B.T - 8);
        var y0 = B.T, bh = (B.B - B.T) * 0.55, bx = B.L, bwid = 34;
        parts.forEach(function (pt) { var hh = bh * pt[1] / tot; ctx.fillStyle = pt[2]; ctx.fillRect(bx, y0, bwid, hh); y0 += hh; });
        ctx.strokeStyle = T.figLine; ctx.strokeRect(bx, B.T, bwid, bh);
        parts.forEach(function (pt, k) {
          var cy = B.T + 12 + k * 20;
          ctx.fillStyle = pt[2]; ctx.fillRect(bx + bwid + 10, cy - 9, 10, 10); ctx.fillStyle = T.figInk;
          ctx.fillText(pt[0] + ' ' + Math.round(100 * pt[1] / tot) + '%', bx + bwid + 24, cy);
        });
        ctx.fillStyle = T.figMuted;
        var yy = B.T + bh + 26;
        ctx.fillText('열린 중심 q = ' + s.q.toFixed(2), B.L, yy);
        ctx.fillText('제아잔틴 ' + Math.round(100 * S.Z) + ' %', B.L, yy + 18);
        ctx.fillText('루멘 산성화 신호 ' + S.p.toFixed(2), B.L, yy + 36);
      }
      // 읽기 값
      rD.set(Math.round(S.F00) + ' · ' + Math.round(S.Fm0) + ' · ' + ((S.Fm0 - S.F00) / S.Fm0).toFixed(2));
      if (last && last.I > 0) {
        var phi = (last.pk - last.base) / last.pk, qp = (last.pk - last.base) / (last.pk - last.f0p);
        rL.set(Math.round(last.base) + ' · ' + Math.round(last.pk) + ' · ' + Math.round(last.f0p));
        rE.set(phi.toFixed(2) + ' · ' + qp.toFixed(2) + ' · ' + ((last.pk - last.f0p) / last.pk).toFixed(2));
        rN.set((S.Fm0 / last.pk - 1).toFixed(2) + ' · ' + Math.round(phi * last.I * 0.85 * 0.5) + ' μmol e⁻ m⁻² s⁻¹');
      } else if (last) {
        rL.set('어둠 펄스: Fm′ ' + Math.round(last.pk));
        rE.set('— (작용광 아래 펄스에서)');
        rN.set((S.Fm0 / last.pk - 1).toFixed(2) + ' · 0');
      }
      rI.set(S.N.toFixed(2) + (st.linco ? ' (수선 막힘)' : ''));
    }
    reset();
    api.onResize(draw);
    sync();
    if (api.reduced) { L.pause(); sync(); }
    draw();
  },
});
