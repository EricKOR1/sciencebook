/* 분자생물학 4 원핵생물의 전사와 유전자 조절: 유전자 발현 잡음 실험실 — 두 단계 모형의 확률적 계산(한 세포 시계열, 세포 500 개 분포와 파노 인자, 이중 리포터 산점도와 내재적·외재적 잡음) */
Sims.register('mj-expression-noise-lab', {
  title: '유전자 발현의 잡음 — 폭발, 파노 인자, 이중 리포터',
  caption: '두 단계 모형: mRNA 는 속도 k_m 으로 생기고 γ_m 으로 분해되며, mRNA 하나당 속도 k_p 로 단백질이 번역되고 단백질은 γ_p = ln2/세대 시간으로 희석된다(연속 희석으로 근사). ' +
    '위: 길레스피 알고리즘으로 계산한 한 세포의 150 min 시계열(빨강 mRNA, 파랑 단백질 — 폭발이 보인다). 아래 왼쪽: 세포 500 개의 단백질 수 히스토그램과 평균·파노 인자 F·η², 이론값 F = 1 + k_p/(γ_m + γ_p), ⟨p⟩ = k_m k_p/(γ_m γ_p) 와 비교. ' +
    '아래 오른쪽: 같은 세포 안에 똑같은 리포터 두 벌(c, y)을 두었을 때의 산점도와 η²_int = ⟨(c − y)²⟩/(2⟨c⟩⟨y⟩), η²_ext = (⟨cy⟩ − ⟨c⟩⟨y⟩)/(⟨c⟩⟨y⟩). 외재적 요동은 세포마다 k_m 에 평균 1 인 로그 정규 인자(표준 편차 σ_ext)를 곱해 넣는다(두 리포터에 같이). ' +
    '세포 분포는 각 mRNA 가 남긴 단백질이 지금까지 살아남을 확률로 정확히 뽑았고(희석 시간의 6 배까지), [프로모터 켜짐/꺼짐]을 켜면 프로모터가 평균 20 min 씩 켜지고 꺼지며 켜진 동안 2k_m 으로 전사한다(평균은 같다; 이론 F 는 전환이 없을 때의 식). 표본 수가 유한해 읽기 값은 다시 뽑을 때마다 조금씩 다르다.',
  init: function (api) {
    var st = { lkm: Math.log10(0.3), lgm: Math.log10(0.2), lkp: Math.log10(2), gen: 30, sx: 0, sw: false, seed: 1 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.78; }, label: '한 세포의 mRNA·단백질 시계열, 세포 500 개의 단백질 수 히스토그램, 이중 리포터 산점도' });
    var ctx = cv.ctx;
    var rM = api.readout('평균 ⟨p⟩ (이론) '), rF = api.readout('파노 인자 F (이론) '), rE = api.readout('η² 전체 '), rI = api.readout('η_int / η_ext ');
    var g1 = api.group();
    function sl(id, label, min, max, step, val, fm, key) {
      return api.slider({ parent: g1, id: 'mj-expression-noise-lab-' + id, label: label, min: min, max: max, step: step, value: val, format: fm, onInput: function (v) { st[key] = v; schedule(); } });
    }
    var f2 = function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(3) : x < 1 ? x.toFixed(2) : x.toFixed(1)) + ' min⁻¹'; };
    var sKm = sl('km', '전사 속도 k_m (로그)', Math.log10(0.05), Math.log10(5), 0.01, st.lkm, f2, 'lkm');
    var sGm = sl('gm', 'mRNA 분해 γ_m (로그)', Math.log10(0.05), 0, 0.01, st.lgm, f2, 'lgm');
    var sKp = sl('kp', '번역 속도 k_p (로그)', -1, Math.log10(20), 0.01, st.lkp, f2, 'lkp');
    var sG = sl('gen', '세대 시간', 20, 120, 1, st.gen, function (v) { return v + ' min'; }, 'gen');
    var sX = sl('sx', '외재적 요동 σ_ext', 0, 0.5, 0.01, st.sx, function (v) { return v.toFixed(2); }, 'sx');
    var g2 = api.group();
    var bSw = api.button('프로모터 켜짐/꺼짐 전환', function () { st.sw = !st.sw; bSw.setAttribute('aria-pressed', String(st.sw)); schedule(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('다시 뽑기', function () { st.seed++; schedule(); }, { parent: g2 });
    function preset(km, gm, kp, gen) {
      sKm.set(Math.log10(km)); sGm.set(Math.log10(gm)); sKp.set(Math.log10(kp)); sG.set(gen);
      st.lkm = Math.log10(km); st.lgm = Math.log10(gm); st.lkp = Math.log10(kp); st.gen = gen; schedule();
    }
    var g3 = api.group();
    api.button('예제 18 (1) 조건', function () { preset(0.3, 0.2, 2, 30); }, { parent: g3 });
    api.button('예제 18 (2) 조건', function () { preset(0.15, 0.2, 4, 30); }, { parent: g3 });
    api.button('전사 많이·번역 적게', function () { preset(3, 0.2, 0.2, 30); }, { parent: g3 });

    // ---------- 난수 ----------
    var s0 = 1;
    function rnd() { s0 = (s0 * 48271) % 2147483647; return s0 / 2147483647; }
    function expo(r) { return -Math.log(1 - rnd()) / r; }
    function gauss() { var u = rnd() || 1e-12, v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function pois(mu) {
      if (mu <= 0) return 0;
      if (mu > 40) return Math.max(0, Math.round(mu + Math.sqrt(mu) * gauss()));
      var L = Math.exp(-mu), k = 0, p = 1;
      do { k++; p *= rnd(); } while (p > L);
      return k - 1;
    }
    function par() {
      var km = Math.pow(10, st.lkm), gm = Math.pow(10, st.lgm), kp = Math.pow(10, st.lkp), gp = Math.LN2 / st.gen;
      return { km: km, gm: gm, kp: kp, gp: gp, mean: km * kp / (gm * gp), F: 1 + kp / (gm + gp) };
    }
    var KSW = 0.05;   // 켜짐·꺼짐 전환 속도(min⁻¹)
    // 한 리포터의 지금 단백질 수: 창 [−W, 0] 의 mRNA 하나하나가 남긴 단백질을 정확히 뽑는다
    function sampleCell(P, mult) {
      var W = 6 / P.gp, t = -W, prot = 0, on = rnd() < 0.5, km = P.km * mult * (st.sw ? 2 : 1);
      var nextSw = st.sw ? t + expo(KSW) : Infinity;
      while (true) {
        var dt = (st.sw && !on) ? Infinity : expo(km);
        if (t + dt > nextSw) { t = nextSw; on = !on; nextSw = t + expo(KSW); continue; }
        t += dt;
        if (t >= 0) break;
        var d = Math.min(0, t + expo(P.gm));
        prot += pois(P.kp / P.gp * (Math.exp(P.gp * d) - Math.exp(P.gp * t)));
      }
      return prot;
    }
    // 한 세포의 시계열(길레스피)
    function series(P) {
      var m = Math.round(P.km / P.gm), p = Math.round(P.mean), t = -200, on = true, out = [], km = P.km * (st.sw ? 2 : 1);
      while (t < 150) {
        var a1 = (st.sw && !on) ? 0 : km, a2 = P.gm * m, a3 = P.kp * m, a4 = P.gp * p, a5 = st.sw ? KSW : 0, a0 = a1 + a2 + a3 + a4 + a5;
        t += expo(a0);
        var r = rnd() * a0;
        if (r < a1) m++; else if (r < a1 + a2) m--; else if (r < a1 + a2 + a3) p++; else if (r < a1 + a2 + a3 + a4) p--; else on = !on;
        if (t >= 0) out.push([t, m, p]);
        if (out.length > 60000) break;
      }
      return out;
    }
    var res = null, timer = null;
    function schedule() { if (timer) clearTimeout(timer); timer = setTimeout(compute, 60); }
    function compute() {
      timer = null; s0 = 12345 + st.seed * 7919;
      var P = par(), N = 500, cs = [], ys = [];
      for (var i = 0; i < N; i++) {
        var mult = Math.exp(st.sx * gauss() - st.sx * st.sx / 2);
        cs.push(sampleCell(P, mult)); ys.push(sampleCell(P, mult));
      }
      var mc = 0, my = 0, v = 0, d2 = 0, cy = 0;
      for (i = 0; i < N; i++) { mc += cs[i]; my += ys[i]; } mc /= N; my /= N;
      for (i = 0; i < N; i++) { v += (cs[i] - mc) * (cs[i] - mc); d2 += (cs[i] - ys[i]) * (cs[i] - ys[i]); cy += cs[i] * ys[i]; }
      v /= N; d2 /= N; cy /= N;
      res = { P: P, cs: cs, ys: ys, mean: mc, F: v / mc, eta2: v / (mc * mc), ei2: d2 / (2 * mc * my), ee2: (cy - mc * my) / (mc * my), ser: series(P) };
      draw();
    }

    var T;
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
    function axesBox(L, R, Tp, B, xmax, ymax, xlab, ylab, ylabs) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      var xs = nice(xmax / 4);
      for (var x = 0; x <= xmax + 1e-9; x += xs) { var X = L + x / xmax * (R - L); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X, B); ctx.lineTo(X, B + 4); ctx.stroke(); txt(String(+x.toPrecision(3)), X, B + 15, T.figMuted, 'center', false, 11); }
      (ylabs || [0, ymax]).forEach(function (y) { var Y = B - y / ymax * (B - Tp); txt(String(+y.toPrecision(3)), L - 5, Y + 4, T.figMuted, 'right', false, 11); });
      txt(xlab, (L + R) / 2, B + 30, T.figInk, 'center', false, 12);
      if (ylab) txt(ylab, L, Tp - 6, T.figInk, 'left', false, 12);
    }
    function fmt(v) { return v >= 1000 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2); }
    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, stk = w < 560;
      ctx.clearRect(0, 0, w, h);
      if (!res) { txt('계산 중…', w / 2, h / 2, T.figMuted, 'center'); return; }
      var P = res.P;
      // 시계열
      var tsH = stk ? h * 0.3 : h * 0.36;
      var L = 46, R = w - 12;
      var ser = res.ser, mMax = 1, pMax = 1;
      ser.forEach(function (s) { if (s[1] > mMax) mMax = s[1]; if (s[2] > pMax) pMax = s[2]; });
      mMax = Math.max(4, mMax); pMax = nice(pMax * 1.05);
      var mT = 20, mB = 20 + tsH * 0.3, pT = mB + 16, pB = tsH - 18;
      txt('한 세포의 시계열', L, 13, T.figInk, 'left', true, 13);
      function stepPlot(idx, top, bot, vmax, col) {
        ctx.beginPath(); var prev = null;
        ser.forEach(function (s, k) {
          var X = L + s[0] / 150 * (R - L), Y = bot - s[idx] / vmax * (bot - top);
          if (k === 0) ctx.moveTo(X, Y); else { ctx.lineTo(X, prev); ctx.lineTo(X, Y); }
          prev = Y;
        });
        ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, top); ctx.lineTo(L, bot); ctx.lineTo(R, bot); ctx.stroke();
        txt(String(vmax), L - 5, top + 9, T.figMuted, 'right', false, 11); txt('0', L - 5, bot + 4, T.figMuted, 'right', false, 11);
      }
      stepPlot(1, mT + 4, mB, mMax, T.figRed); txt('mRNA', L + 6, mT + 14, T.figRed, 'left', true, 11);
      stepPlot(2, pT, pB, pMax, T.figBlue); txt('단백질', L + 6, pT + 12, T.figBlue, 'left', true, 11);
      for (var t = 0; t <= 150; t += 30) txt(String(t), L + t / 150 * (R - L), pB + 13, T.figMuted, 'center', false, 11);
      txt('시간 (min)', R, pB + 13, T.figInk, 'right', false, 11);
      // 히스토그램
      var r1 = stk ? { x: 0, y: tsH + 8, w: w, h: (h - tsH - 8) / 2 } : { x: 0, y: tsH + 8, w: w * 0.5, h: h - tsH - 8 };
      var r2 = stk ? { x: 0, y: tsH + 8 + r1.h, w: w, h: r1.h } : { x: w * 0.5, y: tsH + 8, w: w * 0.5, h: h - tsH - 8 };
      var cs = res.cs, ys = res.ys, xmax = 0;
      cs.forEach(function (v) { if (v > xmax) xmax = v; }); xmax = nice(Math.max(10, xmax) * 1.02);
      var nb = 30, bw = xmax / nb, hist = new Array(nb).fill(0);
      cs.forEach(function (v) { var k = Math.min(nb - 1, Math.floor(v / bw)); hist[k]++; });
      var hmax = Math.max.apply(null, hist) / cs.length;
      var pmax = Math.max(hmax, 0.05) * 1.15;
      var hL = r1.x + 46, hR = r1.x + r1.w - 12, hT = r1.y + 40, hB = r1.y + r1.h - 38;
      txt('세포 500 개의 단백질 수', hL, r1.y + 14, T.figInk, 'left', true, 13);
      axesBox(hL, hR, hT, hB, xmax, pmax, '세포당 단백질 수', '세포 비율', [0, +(pmax / 2).toPrecision(2)]);
      hist.forEach(function (c, k) {
        var x0 = hL + k * bw / xmax * (hR - hL), x1 = hL + (k + 1) * bw / xmax * (hR - hL), y = hB - c / cs.length / pmax * (hB - hT);
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, y, x1 - x0, hB - y); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y, x1 - x0 - 1, hB - y);
      });
      // 같은 평균의 푸아송(칸 합의 정규 근사)
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var k = 0; k <= 200; k++) {
        var x = xmax * k / 200, mu = res.mean, pd = mu > 0 ? Math.exp(-(x - mu) * (x - mu) / (2 * mu)) / Math.sqrt(2 * Math.PI * mu) * bw : 0;
        var X = hL + x / xmax * (hR - hL), Y = hB - Math.min(pd, pmax) / pmax * (hB - hT);
        if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
      txt('평균 ' + fmt(res.mean) + ', F ' + fmt(res.F) + ' (이론 ' + fmt(P.F) + ')', hR, r1.y + 30, T.figInk, 'right', false, 11);
      txt('점선: 같은 평균의 푸아송', hR, hT + 10, T.figMuted, 'right', false, 11);
      // 산점도
      var m2 = 0; cs.forEach(function (v, i) { m2 = Math.max(m2, v, ys[i]); }); m2 = nice(m2 * 1.02);
      var sL = r2.x + 46, sR = r2.x + r2.w - 12, sT = r2.y + 40, sB = r2.y + r2.h - 38;
      var side = Math.min(sR - sL, sB - sT); sR = sL + side; sB = sT + side;
      txt('이중 리포터: c 와 y', sL, r2.y + 14, T.figInk, 'left', true, 13);
      axesBox(sL, sR, sT, sB, m2, m2, '리포터 c', '리포터 y', [0, m2 / 2, m2]);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(sL, sB); ctx.lineTo(sR, sT); ctx.stroke(); ctx.restore();
      ctx.fillStyle = T.figViolet; ctx.globalAlpha = 0.55;
      cs.forEach(function (v, i) { ctx.beginPath(); ctx.arc(sL + v / m2 * side, sB - ys[i] / m2 * side, 2, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      txt('η_int ' + Math.sqrt(Math.max(0, res.ei2)).toFixed(3) + ', η_ext ' + Math.sqrt(Math.max(0, res.ee2)).toFixed(3), r2.x + r2.w - 12, r2.y + 30, T.figInk, 'right', false, 11);
      // 읽기 값
      var ext = Math.exp(st.sx * st.sx) - 1;
      rM.set(fmt(res.mean) + ' (' + fmt(P.mean) + ')');
      rF.set(fmt(res.F) + ' (' + fmt(P.F) + (st.sw ? ', 전환 없을 때' : '') + ')');
      rE.set(res.eta2.toFixed(4) + ' (내재 이론 F/⟨p⟩ = ' + (P.F / P.mean).toFixed(4) + (st.sx > 0 ? ', 외재 이론 ≈ ' + ext.toFixed(4) : '') + ')');
      rI.set(Math.sqrt(Math.max(0, res.ei2)).toFixed(3) + ' / ' + Math.sqrt(Math.max(0, res.ee2)).toFixed(3));
    }
    api.onResize(draw);
    api.onTheme(draw);
    compute();
  },
});
