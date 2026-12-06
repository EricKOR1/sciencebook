/* 생화학 11: 섭식 → 공복 → 기아 시간축 시뮬레이터 — 한 끼 식사 뒤 0~120일 동안 혈중 연료·호르몬·연료 사용 비율·뇌의 연료·저장량과 조직 간 흐름을 본다.
   기아 부분은 예제 14·탐구 활동 A 와 그림 bchem-11-starvation-protein-model(starve_model.py)과 같은 식이다:
   뇌 포도당 요구 G(t) = 40 + 80·e^(−t/τ) g/일(적응 없음: 120 고정), 단백질 소모 = (G − 글리세롤 16)/0.58 g/일, 지방 소모 = (1800 − 4·단백질 − 4·탄수화물)/9 g/일 */
(function () {
  var E = 1800 / 24, GLY = 16, YLD = 0.58, PROT0 = 4000, LIV0 = 100, MUS0 = 350;
  function Gb(tf, tau) { if (tau === null) return 120; if (tau === 0) return 40; return 40 + 80 * Math.exp(-tf / tau); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function simulate(u) {
    var dt = 0.05, days = u.days || 120, T = days * 24;
    var VD = 3.2;                                        // 포도당 1 mM = 3.2 g(분포 부피 약 18 L)
    var st = { liv: u.ex14 ? 0 : LIV0, mus: u.ex14 ? 0 : MUS0, fat: u.fatKg * 1000, prot: PROT0, gC: 0, gF: 0, gP: 0, pool: (u.t1d ? 10 : 5) * VD, K: u.t1d ? 1 : 0.1 };
    var t = 0, tf = 0, eaten = false, out = [], endP = null, endF = null, k = 0;
    var acc = { carb: 0, fat: 0, prot: 0 };
    while (t < T - 1e-9) {
      if (!eaten && t >= u.mealT - 1e-9) { st.gC += u.carb; st.gF += u.fat; st.gP += u.prot; eaten = true; }
      var aG = 0.5 * st.gC, aF = 0.35 * st.gF, aP = 0.4 * st.gP;
      st.gC -= aG * dt; st.gF -= aF * dt; st.gP -= aP * dt;
      if (aG > 2) tf = 0;
      var I = u.t1d ? 0 : clamp(0.1 + aG / 15 + aP / 40, 0, 1);
      var Gneed = Gb(tf / 24, (u.t1d && u.tau === null) ? 3 : u.tau);   // g/일. 1형 당뇨에서는 케톤체가 넘치므로 '적응 없음'을 쓰지 않고 τ = 3일로 둔다
      var gB = Gneed / 24;                             // 뇌 포도당 g/h
      var ketB = (120 - Gneed) / 24;                   // 뇌가 케톤체로 바꾼 몫(포도당 g 당량/h)
      var f = { gutG: aG, gutA: aP, gutF: aF, brainG: gB, brainK: ketB, musG: 0, vldl: 0, faLiv: 0, faMus: 0, aaLiv: 0, glyc: 0, urineG: 0, urineK: 0 };
      var carbK = 0, protG = 0, protOx = 0, glyGlc = 0;
      // 식이 아미노산: 저장 단백질이 줄어 있으면 다시 채우고(80 %), 나머지는 산화
      var refill = (st.prot < PROT0 && !u.t1d) ? 0.8 * aP : 0;
      st.prot = Math.min(PROT0, st.prot + refill * dt); protOx += aP - refill;
      if (!u.t1d) {
        var useD = Math.min(aG, gB), rest = aG - useD, d = gB - useD;
        carbK += 4 * useD;
        var Eo = E - 20;                               // 뇌 밖 조직(뇌는 하루 480 kcal)
        var ox = Math.min(rest, I * Eo / 4); rest -= ox; carbK += 4 * ox; f.musG += ox;
        var toL = Math.min(rest, Math.max(0, (LIV0 - st.liv) / dt), 12 * I); st.liv += toL * dt; rest -= toL;
        var toM = Math.min(rest, Math.max(0, (MUS0 - st.mus) / dt), 25 * I); st.mus += toM * dt; rest -= toM; f.musG += toM;
        if (rest > 0) { st.fat += rest * 4 * 0.75 / 9 * dt; f.vldl += rest * 4 * 0.75 / 9; }
        if (d > 0 && st.liv > 0) { var gl = Math.min(d, st.liv / dt, 10); st.liv -= gl * dt; d -= gl; carbK += 4 * gl; }
        if (d > 0) { glyGlc = Math.min(d, GLY / 24 * (1 - clamp((I - 0.1) / 0.9, 0, 1))); d -= glyGlc; protG = d / YLD; }   // 인슐린이 바닥(0.1)이면 지방 분해의 글리세롤 16 g/일 전부
        var gg = Math.max(0, 4.6 + 2.6 * aG / (aG + 20) - 0.9 * (1 - Math.exp(-tf / 24 / 1.5)) * (1 - I));
        st.pool = gg * VD;
        var share = clamp((120 - Gneed) / 80, 0, 1);
        st.K += ((0.1 + 6.4 * share) * (1 - I) + 0.1 * I - st.K) * dt / 6;
      } else {
        // 1형 당뇨(인슐린 0): 근육·지방 조직이 포도당을 받지 못하고 저장도 못 한다. 간은 글리코젠을 풀고 포도당 신생 합성을 멈추지 않는다.
        var gl2 = Math.min(st.liv / dt, 10); st.liv -= gl2 * dt;
        var gngOut = 150 / 24;                          // 하루 150 g(모형 값)
        glyGlc = GLY / 24; protG = (gngOut - glyGlc) / YLD;
        var Gmm = st.pool / VD;
        var renal = Math.max(0, Gmm - 10) * 0.5;       // 신장 역치 약 10 mM 위로 오줌에 버린다
        var brainUse = Math.min(gB, st.pool / dt), other = 1.5;   // 적혈구·콩팥 등 인슐린과 무관한 사용 1.5 g/h
        st.pool += (aG + gl2 + gngOut - brainUse - other - renal) * dt;
        carbK += 4 * (brainUse + other); f.urineG = renal;
        var prod = 1.2, clear = 0.9 * st.K / (1.5 + st.K) + 0.03 * st.K;
        st.K += (prod - clear) * dt; f.urineK = 0.03 * st.K;
      }
      protOx += protG;
      st.prot -= protG * dt;
      var protK = 4 * protOx;
      var fatKc = E - carbK - protK;
      var fatG = u.ex14 ? E / 9 : fatKc / 9;          // 예제 14 (1): 지방이 하루 1800 kcal 를 모두 맡는다고 놓고 따로 센다(75일)
      st.fat += aF * dt;                               // 카일로마이크론 → 지방 조직
      st.fat -= fatG * dt;
      f.glyc = glyGlc; f.aaLiv = protG; f.gutF = aF;
      var fUse = Math.max(0, fatG);
      f.faLiv = fUse * 0.45; f.faMus = fUse * 0.55;
      var tot = Math.max(1e-6, carbK + protK + Math.max(0, fatKc));
      t += dt; tf += dt; k++;
      if (st.prot <= 0 && endP === null) endP = t / 24;
      if (st.fat <= 0 && endF === null) endF = t / 24;
      var ffa = u.t1d ? 2.0 : 0.1 + 0.5 * (1 - I) + 0.6 * clamp((120 - Gneed) / 80, 0, 1);
      var ins = I, glc = u.t1d ? Math.min(1, 0.85 + 0.15 * Math.min(1, t / 24)) : clamp(0.2 + 0.75 * (1 - I), 0, 1);
      var cor = clamp(0.3 + 0.5 * (1 - Math.exp(-tf / 24 / 2)) * (1 - I) + (u.t1d ? 0.15 : 0), 0, 1);
      if (t < 48 ? (k % 5 === 0) : (k % 40 === 0)) {
        out.push({ t: t, glc: st.pool / VD, ffa: ffa, K: st.K, ins: ins, gcg: glc, cor: cor,
          sC: carbK / tot, sF: Math.max(0, fatKc) / tot, sP: protK / tot, bK: ketB / 5,
          liv: st.liv / LIV0, mus: st.mus / MUS0, fat: Math.max(0, st.fat) / (u.fatKg * 1000), prot: Math.max(0, st.prot) / PROT0,
          protDay: protG * 24, f: f, tf: tf });
      }
      if (st.prot <= 0 || (st.fat <= 0 && !u.ex14)) break;   // 예제 14 는 지방과 단백질의 날 수를 따로 구하므로 단백질이 바닥날 때까지 센다
    }
    return { out: out, endP: endP, endF: endF, tEnd: t / 24 };
  }
  if (typeof Sims === 'undefined') { module.exports = { simulate: simulate, Gb: Gb }; return; }

  Sims.register('mj-fed-fast-starve', {
    title: '섭식 → 공복 → 기아 시간축',
    caption: '한 끼를 먹은 뒤 아무것도 먹지 않을 때 몸의 연료가 어떻게 바뀌는지를 보는 모형이다(70 kg 성인, 하루 에너지 소비 1800 kcal, 동원 가능 단백질 4 kg, 간 글리코젠 100 g·근육 글리코젠 350 g). '
      + '뇌의 포도당 요구는 마지막 흡수가 끝난 뒤부터 G = 40 + 80·e^(−t/τ) g/일로 줄고(적응 없음: 120 g/일 고정) 나머지 뇌 에너지는 케톤체가 맡는다. 뇌의 포도당은 흡수된 포도당 → 간 글리코젠 → 글리세롤(하루 16 g) → 단백질(1 g → 포도당 0.58 g) 순서로 채우고, '
      + '하루 에너지 가운데 탄수화물·단백질이 채우지 못한 몫은 지방이 낸다(예제 14·탐구 활동 A 와 같은 식). 근육 글리코젠은 혈당에 쓰이지 않으므로(포도당 6-인산 가수 분해 효소 없음) 기아 중 그대로 둔다. '
      + '혈중 포도당·지방산·케톤체와 호르몬 수준은 흐름에서 정성적으로 정한 값이다. 1형 당뇨 모드(인슐린 0)는 근육·지방 조직이 포도당을 받지 못하고 간이 하루 150 g 의 포도당 신생 합성과 많은 케톤체 생성을 멈추지 않는다고 놓아, 신장 역치(약 10 mM) 위의 포도당과 케톤체가 함께 쌓이는 모습을 보인다(케톤체가 넘치는 상태이므로 이 모드에서 ‘적응 없음’을 고르면 τ = 3일로 계산한다). '
      + '‘예제 14’ 사전 설정은 식사와 글리코젠을 빼고 예제의 조건 그대로, 지방(하루 1800 kcal 를 모두 맡을 때 75일)과 단백질(약 22일·97일, τ 를 10일로 옮기면 약 63일)이 바닥나는 날을 따로 계산한다. '
      + '다른 설정에서는 단백질이 낸 에너지만큼 지방을 덜 쓰므로 지방이 75일보다 조금 더 버틴다.',
    init: function (api) {
      var u = { mealT: 0, carb: 100, fat: 30, prot: 30, fatKg: 15, tau: 3, t1d: false, ex14: false, days: 120 };
      var view = 40, cur = 0.25, R = null;
      var cv = api.canvas({ aspect: function (w) { return w < 900 ? (Math.min(w, 420) * 0.92 + 4 * 150) / w : 0.8; }, label: '혈중 연료·호르몬·연료 비율·저장량의 시간 그래프와 지금 시점의 조직 간 연료 흐름' });
      var ctx = cv.ctx;
      var rT = api.readout('시점 '), rB = api.readout('혈액 '), rP = api.readout('단백질 소모 '), rE = api.readout('바닥나는 날 ');
      var gPre = api.group();
      var PRE = [
        ['한 끼 뒤 기아(τ = 3일)', { mealT: 0, carb: 100, fat: 30, prot: 30, fatKg: 15, tau: 3, t1d: false, ex14: false }, 40],
        ['예제 14: 적응 없음', { mealT: 0, carb: 0, fat: 0, prot: 0, fatKg: 15, tau: null, t1d: false, ex14: true }, 120],
        ['예제 14: 적응 완료', { mealT: 0, carb: 0, fat: 0, prot: 0, fatKg: 15, tau: 0, t1d: false, ex14: true }, 120],
        ['1형 당뇨(인슐린 0)', { mealT: 0, carb: 100, fat: 30, prot: 30, fatKg: 15, tau: 3, t1d: true, ex14: false }, 2]];
      var pb = PRE.map(function (p, i) { return api.button(p[0], function () { setPre(i); }, { toggle: true, pressed: i === 0, parent: gPre }); });
      var gV = api.group();
      var VIEWS = [[2, '처음 48시간'], [40, '0~40일'], [120, '0~120일']];
      var vb = VIEWS.map(function (v) { return api.button(v[1], function () { view = v[0]; cur = Math.min(cur, view); sCur.input.max = view; markV(); draw(); }, { toggle: true, pressed: v[0] === view, parent: gV }); });
      var bPlay = api.button('▶ 시점 재생', function () { if (loop.playing || loop.wanted && loop.playing) { loop.pause(); bPlay.textContent = '▶ 시점 재생'; } else { if (cur >= view - 1e-6) cur = 0; loop.play(); bPlay.textContent = '❚❚ 멈춤'; } }, { parent: gV });
      var sCur = api.slider({ id: 'mj-ffs-cur', label: '지금 시점', min: 0, max: view, step: 0.01, value: cur, format: fmtT, onInput: function (v) { cur = v; draw(); } });
      var sMeal = api.slider({ id: 'mj-ffs-meal', label: '식사 시점', min: 0, max: 24, step: 1, value: 0, format: function (v) { return v + ' h'; }, onInput: function (v) { u.mealT = v; changed(); } });
      var sC = api.slider({ id: 'mj-ffs-carb', label: '탄수화물', min: 0, max: 300, step: 10, value: 100, format: function (v) { return v + ' g'; }, onInput: function (v) { u.carb = v; changed(); } });
      var sF = api.slider({ id: 'mj-ffs-fat', label: '지방', min: 0, max: 120, step: 5, value: 30, format: function (v) { return v + ' g'; }, onInput: function (v) { u.fat = v; changed(); } });
      var sPr = api.slider({ id: 'mj-ffs-prot', label: '단백질', min: 0, max: 120, step: 5, value: 30, format: function (v) { return v + ' g'; }, onInput: function (v) { u.prot = v; changed(); } });
      var sFat = api.slider({ id: 'mj-ffs-fatkg', label: '처음 체지방', min: 5, max: 40, step: 1, value: 15, format: function (v) { return v + ' kg'; }, onInput: function (v) { u.fatKg = v; changed(); } });
      var sTau = api.slider({ id: 'mj-ffs-tau', label: '케톤체 적응 시간 상수 τ', min: 0, max: 20, step: 0.5, value: 3, format: function (v) { return u.tau === null ? '적응 없음' : (v === 0 ? '0 (처음부터 적응)' : v + ' 일'); }, onInput: function (v) { if (u.tau !== null) u.tau = v; changed(undefined, true); } });
      var gT = api.group();
      var bNo = api.button('적응 없음(뇌 포도당 120 g 고정)', function (b) { u.tau = u.tau === null ? +sTau.value : null; b.setAttribute('aria-pressed', String(u.tau === null)); sTau.set(sTau.value); }, { toggle: true, pressed: false, parent: gT });
      var bT1 = api.button('1형 당뇨 모드(인슐린 0)', function (b) { u.t1d = !u.t1d; b.setAttribute('aria-pressed', String(u.t1d)); changed(); }, { toggle: true, pressed: false, parent: gT });

      function fmtT(v) { var h = v * 24; return v < 2 ? (Math.round(h * 10) / 10) + ' h' : (Math.round(v * 10) / 10) + ' 일'; }
      function markV() { vb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(VIEWS[i][0] === view)); }); }
      function setPre(i) {
        var p = PRE[i][1];
        Object.keys(p).forEach(function (k) { u[k] = p[k]; });
        sMeal.input.value = p.mealT; sC.input.value = p.carb; sF.input.value = p.fat; sPr.input.value = p.prot; sFat.input.value = p.fatKg;
        if (p.tau !== null) sTau.input.value = p.tau;
        bNo.setAttribute('aria-pressed', String(u.tau === null)); bT1.setAttribute('aria-pressed', String(u.t1d));
        [sMeal, sC, sF, sPr, sFat, sTau].forEach(function (s) { s.input.dispatchEvent(new Event('input')); });
        view = PRE[i][2]; sCur.input.max = view; markV();
        cur = Math.min(view, i === 3 ? 1.5 : view === 2 ? 1 : 20); sCur.set(cur);
        u.ex14 = p.ex14; changed(i);
      }
      function changed(i, keepEx) {   // keepEx: τ·적응 없음만 바꿀 때는 예제 14 조건(식사·글리코젠 없음)을 유지한다
        if (i === undefined && !keepEx) u.ex14 = false;
        pb.forEach(function (b, j) { b.setAttribute('aria-pressed', String(i === j)); });
        R = simulate(u); draw();
      }
      function at(tday) {
        var o = R.out, th = tday * 24, lo = 0, hi = o.length - 1;
        if (th >= o[hi].t) return o[hi];
        while (hi - lo > 1) { var m = (lo + hi) >> 1; if (o[m].t < th) lo = m; else hi = m; }
        return o[hi];
      }
      function frame(T, x0, y0, w, h, title, ymax, ticks, fmt, legend) {
        var L = x0 + 40, Rr = x0 + w - 8, Tp = y0 + 36, B = y0 + h - 18;
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, L, y0 + 11);
        ctx.font = '11px ' + T.fontMono; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted;
        ticks.forEach(function (v) { var yy = B - v / ymax * (B - Tp); ctx.beginPath(); ctx.moveTo(L, yy); ctx.lineTo(Rr, yy); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(fmt(v), L - 4, yy + 4); });
        if (legend) {
          var lx = L; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
          for (var i = 0; i < legend.length; i++) { ctx.fillStyle = legend[i][1]; ctx.fillRect(lx, y0 + 21, 10, 4); ctx.fillStyle = T.figInk; ctx.fillText(legend[i][0], lx + 13, y0 + 27); lx += ctx.measureText(legend[i][0]).width + 24; }
        }
        return { L: L, R: Rr, T: Tp, B: B, X: function (td) { return L + td / view * (Rr - L); }, Y: function (v) { return B - Math.min(v, ymax * 1.05) / ymax * (B - Tp); } };
      }
      function line(F, key, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd || 2; ctx.setLineDash(dash || []); ctx.beginPath();
        var first = true;
        for (var i = 0; i < R.out.length; i++) { var o = R.out[i], td = o.t / 24; if (td > view) break; var x = F.X(td), y = F.Y(typeof key === 'function' ? key(o) : o[key]); if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      function xaxis(T, F) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
        var nar = F.R - F.L < 420, st = view === 2 ? (nar ? 0.5 : 0.25) : view === 40 ? (nar ? 10 : 5) : (nar ? 40 : 20);
        for (var v = 0; v < view - 1e-9; v += st) ctx.fillText(view === 2 ? String(Math.round(v * 24)) : String(v), F.X(v), F.B + 13);
        ctx.textAlign = 'right'; ctx.fillText(view === 2 ? '48 h' : view + ' 일', F.R, F.B + 13);
      }
      function cursor(T, F) {
        ctx.strokeStyle = T.figAccent; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(F.X(cur), F.T - 4); ctx.lineTo(F.X(cur), F.B); ctx.stroke();
        [[R.endP, '단백질 바닥'], [R.endF, '지방 바닥']].forEach(function (e) {
          if (e[0] !== null && e[0] <= view) { ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(F.X(e[0]), F.T); ctx.lineTo(F.X(e[0]), F.B); ctx.stroke(); ctx.setLineDash([]); }
        });
      }
      function plots(T, x0, y0, w, h) {
        var ph = h / 4;
        var gmax = u.t1d ? 25 : 10;
        var F1 = frame(T, x0, y0, w, ph, '① 혈중 연료 (mM)', gmax, u.t1d ? [0, 5, 10, 15, 20, 25] : [0, 2, 4, 6, 8, 10], function (v) { return String(v); },
          [['포도당', T.figBlue], ['지방산', T.figAmber], ['케톤체', T.figViolet]]);
        ctx.fillStyle = T.figSoftGreen; ctx.fillRect(F1.L, F1.Y(7), F1.R - F1.L, F1.Y(4) - F1.Y(7));
        line(F1, 'glc', T.figBlue, 2.2); line(F1, 'ffa', T.figAmber, 2); line(F1, 'K', T.figViolet, 2.2);
        xaxis(T, F1); cursor(T, F1);
        var F2 = frame(T, x0, y0 + ph, w, ph, '② 호르몬 상대 수준', 1, [0, 0.5, 1], function (v) { return v.toFixed(1); }, [['인슐린', T.figBlue], ['글루카곤', T.figAmber], ['코르티솔', T.figRed]]);
        line(F2, 'ins', T.figBlue, 2.2); line(F2, 'gcg', T.figAmber, 2); line(F2, 'cor', T.figRed, 2, [5, 3]);
        xaxis(T, F2); cursor(T, F2);
        var F3 = frame(T, x0, y0 + 2 * ph, w, ph, '③ 몸 전체 연료 비율 · 뇌의 케톤체 몫(점선)', 1, [0, 0.5, 1], function (v) { return Math.round(v * 100) + '%'; }, [['탄수화물', T.figBlue], ['지방', T.figAmber], ['단백질', T.figRed]]);
        var o = R.out, n = o.length;
        function band(lo, hi, col) {
          ctx.fillStyle = col; ctx.beginPath(); var pts = [];
          for (var i = 0; i < n; i++) { var td = o[i].t / 24; if (td > view) break; pts.push([F3.X(td), F3.Y(hi(o[i])), F3.Y(lo(o[i]))]); }
          if (!pts.length) return;
          ctx.moveTo(pts[0][0], pts[0][1]); pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); });
          for (var j = pts.length - 1; j >= 0; j--) ctx.lineTo(pts[j][0], pts[j][2]);
          ctx.closePath(); ctx.fill();
        }
        ctx.globalAlpha = 0.75;
        band(function () { return 0; }, function (q) { return q.sC; }, T.figBlue);
        band(function (q) { return q.sC; }, function (q) { return q.sC + q.sF; }, T.figAmber);
        band(function (q) { return q.sC + q.sF; }, function (q) { return q.sC + q.sF + q.sP; }, T.figRed);
        ctx.globalAlpha = 1;
        line(F3, 'bK', T.figInk, 2, [5, 3]);
        xaxis(T, F3); cursor(T, F3);
        var F4 = frame(T, x0, y0 + 3 * ph, w, ph, '④ 남은 저장량 (처음 = 100 %)', 1, [0, 0.5, 1], function (v) { return Math.round(v * 100) + '%'; }, [['간 글리코젠', T.figBlue], ['근육 글리코젠', T.figTeal], ['체지방', T.figAmber], ['근육 단백질', T.figRed]]);
        line(F4, 'liv', T.figBlue, 2.2); line(F4, 'mus', T.figTeal, 2, [5, 3]); line(F4, 'fat', T.figAmber, 2.2); line(F4, 'prot', T.figRed, 2.2);
        xaxis(T, F4); cursor(T, F4);
      }
      function organs(T, x0, y0, w, h, o) {
        var f = o.f, s = Math.min(w / 320, h / 330);
        var P = function (x, y) { return [x0 + (w - 320 * s) / 2 + x * s, y0 + y * s]; };
        var NODES = { gut: [160, 40, '장'], liv: [160, 170, '간'], brain: [42, 170, '뇌'], mus: [278, 170, '근육'], adi: [160, 290, '지방 조직'], uri: [278, 290, '오줌'] };
        function wd(g) { return g <= 0.02 ? 0 : 1.2 + 10 * Math.sqrt(Math.min(g, 700) / 700); }
        function arrow(a, b, g, col, lab, off, lo) {
          var W = wd(g); if (!W) return;
          var p = P(a[0], a[1]), q = P(b[0], b[1]);
          var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
          var o2 = (off || 0) * s;
          p = [p[0] + nx * o2, p[1] + ny * o2]; q = [q[0] + nx * o2, q[1] + ny * o2];
          var hl = 6 + W * 0.9, hw = 4 + W * 0.6;
          var bx = q[0] - ux * hl, by = q[1] - uy * hl;
          ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = W; ctx.lineCap = 'butt';
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(bx, by); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(bx + nx * hw, by + ny * hw); ctx.lineTo(bx - nx * hw, by - ny * hw); ctx.closePath(); ctx.fill();
          if (lab) {
            ctx.font = '11px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = 'center';
            var mx = (p[0] + q[0]) / 2 + nx * (W / 2 + 9) * (lo || 1), my = (p[1] + q[1]) / 2 + ny * (W / 2 + 9) * (lo || 1) + 4;
            ctx.fillText(lab, mx, my);
          }
        }
        var N = NODES;
        var e = function (k, side) { var n = N[k]; var dx = { l: -30, r: 30, t: 0, b: 0 }[side], dy = { l: 0, r: 0, t: -15, b: 15 }[side]; return [n[0] + dx, n[1] + dy]; };
        arrow(e('gut', 'b'), e('liv', 't'), f.gutG * 24, T.figBlue, '포도당', 12, 1);
        arrow(e('gut', 'b'), e('liv', 't'), f.gutA * 24, T.figGreen, '아미노산', -12, -1);
        arrow([N.gut[0] + 30, N.gut[1]], [N.adi[0] + 40, N.adi[1] - 15], f.gutF * 24, T.figAmber, '카일로마이크론', 0, -1);
        arrow(e('liv', 'l'), e('brain', 'r'), f.brainG * 24, T.figBlue, '포도당', 8, 1);
        arrow(e('liv', 'l'), e('brain', 'r'), f.brainK * 24, T.figViolet, '케톤체', -8, -1);
        arrow(e('liv', 'r'), e('mus', 'l'), f.musG * 24, T.figBlue, '포도당', -8, -1);
        arrow(e('mus', 'l'), e('liv', 'r'), f.aaLiv * 24, T.figRed, '아미노산', -8, -1);
        arrow([N.adi[0] - 20, N.adi[1] - 15], [N.liv[0] - 20, N.liv[1] + 15], f.faLiv * 24, T.figAmber, '지방산', 0, -1);
        arrow([N.adi[0] - 6, N.adi[1] - 15], [N.liv[0] - 6, N.liv[1] + 15], f.glyc * 24, T.figTeal, '', 0);
        arrow([N.adi[0] + 30, N.adi[1] - 12], [N.mus[0] - 10, N.mus[1] + 15], f.faMus * 24, T.figAmber, '지방산', 0, -1);
        arrow([N.liv[0] + 14, N.liv[1] + 15], [N.adi[0] + 14, N.adi[1] - 15], f.vldl * 24, T.figAmber, 'VLDL', 0, -1);
        if (u.t1d) { arrow([N.liv[0] + 30, N.liv[1] + 12], [N.uri[0] - 24, N.uri[1] - 14], (f.urineG + 2) * 24, T.figRed, '포도당·케톤체', 0, -1); }
        Object.keys(N).forEach(function (k) {
          if (k === 'uri' && !u.t1d) return;
          var n = N[k], p = P(n[0], n[1]), bw = (k === 'adi' ? 76 : 56) * s, bh = 28 * s;
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4;
          ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(p[0] - bw / 2, p[1] - bh / 2, bw, bh, 7); else ctx.rect(p[0] - bw / 2, p[1] - bh / 2, bw, bh); ctx.fill(); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(n[2], p[0], p[1] + 5);
        });
        // 이자: 인슐린·글루카곤 막대
        var pz = P(16, 22);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText('이자', pz[0], pz[1]);
        [[o.ins, T.figBlue, '인슐린'], [o.gcg, T.figAmber, '글루카곤']].forEach(function (b, i) {
          var yy = pz[1] + 8 + i * 16 * s;
          ctx.fillStyle = T.figLine; ctx.fillRect(pz[0], yy, 50 * s, 8);
          ctx.fillStyle = b[1]; ctx.fillRect(pz[0], yy, 50 * s * b[0], 8);
          ctx.fillStyle = T.figMuted; ctx.fillText(b[2], pz[0] + 54 * s, yy + 8);
        });
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        var pl = P(160, 326);
        ctx.fillText('화살표 굵기 = 그 시점의 흐름(g/일, 제곱근 눈금)', pl[0], pl[1]);
        var pb2 = P(42, 214);
        ctx.fillStyle = T.figInk; ctx.fillText('뇌: 포도당 ' + Math.round((1 - o.bK) * 100) + '% · 케톤체 ' + Math.round(o.bK * 100) + '%', pb2[0] + 10, pb2[1]);
      }
      function draw() {
        if (!R) return;
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        var narrow = w < 900, ow = Math.min(w, 420);
        var o = at(cur);
        if (narrow) { organs(T, (w - ow) / 2, 0, ow, ow * 0.9, o); plots(T, 0, ow * 0.92, w, h - ow * 0.92); }
        else { plots(T, 0, 0, w * 0.62, h); organs(T, w * 0.62 + 6, h * 0.12, w * 0.38 - 6, h * 0.8, o); }
        rT.set(fmtT(cur) + (o.tf / 24 > 0.05 ? ' (흡수 끝난 뒤 ' + fmtT(o.tf / 24) + ')' : ' (흡수 중)'));
        rB.set('포도당 ' + o.glc.toFixed(1) + ' · 지방산 ' + o.ffa.toFixed(1) + ' · 케톤체 ' + o.K.toFixed(1) + ' mM');
        rP.set(Math.round(o.protDay) + ' g/일 (오줌 질소 약 ' + (o.protDay / 6.25).toFixed(1) + ' g/일)');
        rE.set('단백질 ' + (R.endP !== null ? R.endP.toFixed(1) + '일' : (R.endF !== null ? '남음' : '120일 넘음')) + ' · 지방 ' + (R.endF !== null ? R.endF.toFixed(1) + '일' : (R.endP !== null ? '—' : '120일 넘음')));
      }
      var loop = api.loop(function (dt) {
        cur += dt * view / 12; if (cur >= view) { cur = view; loop.pause(); bPlay.textContent = '▶ 시점 재생'; }
        sCur.input.value = cur; sCur.input.dispatchEvent(new Event('input'));
      });
      loop.pause();
      api.onResize(draw); api.onTheme(draw);
      setPre(0);
    },
  });
})();
