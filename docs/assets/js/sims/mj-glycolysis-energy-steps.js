/* 생화학 7 해당 과정의 자유 에너지 계단: 대사 물질 농도를 바꾸며 각 단계의 ΔG = ΔG′° + RT ln Q 와 누적 G 를 다시 그린다 */
Sims.register('mj-glycolysis-energy-steps', {
  title: '해당 과정의 자유 에너지 계단 — 농도를 바꾸면 어느 단계가 내리막일까?',
  caption: '열 단계의 ΔG′°(원고 ⑤ 표)는 고정하고, 대사 물질 농도와 ATP/ADP·NAD⁺/NADH 비, Pᵢ를 로그 눈금으로 바꾸면 ΔG = ΔG′° + RT ln Q(310 K, RT = 2.58 kJ/mol)를 다시 계산한다. ' +
    '위 막대는 반응 한 번의 ΔG이고, 색은 |ΔG| < 3 kJ/mol이면 초록(평형 근처), ΔG ≤ −10이면 빨강(비가역), ΔG ≥ +3이면 주황(이 농도에서는 역방향), 그 사이는 회색이다(0 < ΔG < 3은 평형 근처로 친다). ' +
    '아래 계단은 포도당 = 0에서 시작한 누적 G로, 6~10단계는 포도당 1분자당 두 번 일어나므로 두 배로 쌓았다(회색 점선: ΔG′°의 누적). ' +
    '농도는 M 단위로 Q에 넣고 물의 활동도는 1로 둔다. 1,3-BPG·3-PGA·2-PGA는 슬라이더 없이 프리셋 값(적혈구 0.001·0.12·0.030 mM)을 쓴다. ' +
    '‘적혈구’ 프리셋은 원고 표의 세포 안 ΔG(−33.9, −2.9, −18.8, −0.4, +2.4, +0.5, +0.2, +0.8, +1.1, −22.7)를 재현하고(5단계는 계산값 +2.35가 화면에서 +2.3으로 반올림된다), ‘모든 농도 1 M’은 ΔG′° 그 자체이다. ' +
    '알돌레이스(4단계, 1분자 → 2분자)는 농도가 낮을수록 내리막이 되고, 1·3·10단계는 생리적 농도 범위에서 늘 크게 음수로 남는다.',
  init: function (api) {
    var RT = 2.58;
    var DG0 = [-16.7, 1.7, -14.2, 23.8, 7.5, 6.3, -18.8, 4.4, 1.8, -31.4];
    var NAMES = ['헥소키네이스', 'G6P 이성질화', 'PFK-1', '알돌레이스', 'TPI', 'GAPDH', 'PGK', '뮤테이스', '엔올레이스', '피루브산 키네이스'];
    var SHORT = ['HK', 'PGI', 'PFK-1', 'ALD', 'TPI', 'GAPDH', 'PGK', 'PGM', 'ENO', 'PK'];
    // 농도(mM)와 비
    var RBC = { glc: 5.0, g6p: 0.083, f6p: 0.014, fbp: 0.031, dhap: 0.14, gap: 0.019, bpg: 0.001, pga3: 0.12, pga2: 0.030, pep: 0.023, pyr: 0.051, rA: 1.85 / 0.14, rN: 500, pi: 1.0 };
    var st = {};
    function copy(o) { for (var k in o) st[k] = o[k]; }
    copy(RBC);
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.35 : 0.66; }, label: '해당 과정 열 단계의 ΔG 막대와 누적 자유 에너지 계단' });
    var ctx = cv.ctx;
    var rTot = api.readout('포도당 → 2 피루브산 ΔG  '), rAld = api.readout('4단계(알돌레이스) ΔG  '), rBig = api.readout('비가역(ΔG ≤ −10)  ');
    var gP = api.group();
    var presetBtns = [];
    function setPreset(k) {
      if (k === 0) copy(RBC);
      else if (k === 1) copy({ glc: 1000, g6p: 1000, f6p: 1000, fbp: 1000, dhap: 1000, gap: 1000, bpg: 1000, pga3: 1000, pga2: 1000, pep: 1000, pyr: 1000, rA: 1, rN: 1, pi: 1000 });
      else if (k === 2) copy({ glc: 1, g6p: 1, f6p: 1, fbp: 1, dhap: 1, gap: 1, bpg: 1, pga3: 1, pga2: 1, pep: 1, pyr: 1, rA: 1, rN: 1, pi: 1 });
      else { copy(RBC); st.rA = 1; }
      presetBtns.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === k)); });
      syncSliders(); draw();
    }
    ['적혈구(원고 표)', '모든 농도 1 M(표준)', '모든 농도 1 mM', 'ATP/ADP 비를 1로 낮춤'].forEach(function (n, k) {
      presetBtns.push(api.button(n, function () { setPreset(k); }, { toggle: true, pressed: k === 0, parent: gP }));
    });
    function fC(v) { var c = Math.pow(10, v), p = function (x) { return x >= 100 ? x.toFixed(0) : x.toPrecision(2); }; return c >= 1000 ? p(c / 1000) + ' M' : c >= 1 ? p(c) + ' mM' : p(c * 1000) + ' μM'; }
    function fR(v) { var r = Math.pow(10, v); return r >= 100 ? r.toFixed(0) : r >= 10 ? r.toFixed(1) : r >= 1 ? r.toFixed(2) : r.toPrecision(2); }
    var SL = [['glc', '포도당'], ['g6p', 'G6P'], ['f6p', 'F6P'], ['fbp', 'F1,6BP'], ['dhap', 'DHAP'], ['gap', 'GAP'], ['pep', 'PEP'], ['pyr', '피루브산'], ['pi', 'Pᵢ']];
    var sliders = {}, lock = false;
    function unpress() { if (!lock) presetBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); }
    SL.forEach(function (q) {
      sliders[q[0]] = api.slider({ id: 'mj-glycolysis-energy-steps-' + q[0], label: '[' + q[1] + ']', min: -3, max: 3, step: 0.01, value: Math.log10(st[q[0]]), format: fC,
        onInput: function (v) { st[q[0]] = Math.pow(10, v); unpress(); draw(); } });
    });
    sliders.rA = api.slider({ id: 'mj-glycolysis-energy-steps-ra', label: 'ATP/ADP 비', min: -2, max: 3, step: 0.01, value: Math.log10(st.rA), format: fR, onInput: function (v) { st.rA = Math.pow(10, v); unpress(); draw(); } });
    sliders.rN = api.slider({ id: 'mj-glycolysis-energy-steps-rn', label: 'NAD⁺/NADH 비', min: -1, max: 3, step: 0.01, value: Math.log10(st.rN), format: fR, onInput: function (v) { st.rN = Math.pow(10, v); unpress(); draw(); } });
    function syncSliders() { lock = true; for (var k in sliders) sliders[k].set(Math.log10(st[k])); lock = false; }

    function dG() {
      var M = function (k) { return st[k] / 1000; };
      var rA = st.rA, rN = st.rN;
      var Q = [M('g6p') / (M('glc') * rA), M('f6p') / M('g6p'), M('fbp') / (M('f6p') * rA), M('dhap') * M('gap') / M('fbp'), M('gap') / M('dhap'),
        M('bpg') / (M('gap') * M('pi') * rN), M('pga3') * rA / M('bpg'), M('pga2') / M('pga3'), M('pep') / M('pga2'), M('pyr') * rA / M('pep')];
      return DG0.map(function (g, i) { return g + RT * Math.log(Q[i]); });
    }
    function colorOf(T, g) { return Math.abs(g) < 3 ? T.figGreen : g <= -10 ? T.figRed : g >= 3 ? T.figAmber : T.figMuted; }
    function f1(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1); }
    function niceTicks(a, b) { var span = b - a, raw = span / 5, m = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / m, s = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * m, out = []; for (var x = Math.ceil(a / s) * s; x <= b + 1e-9; x += s) out.push(+x.toPrecision(6)); return out; }
    function panel(T, r, yr, title, ylab) {
      var L = r.x + 52, R = r.x + r.w - 10, Tp = r.y + 24, B = r.y + r.h - 34;
      var sy = function (y) { return B - (y - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      niceTicks(yr[0], yr[1]).forEach(function (v) {
        ctx.fillStyle = T.figMuted; ctx.fillText(String(v).replace('-', '−'), L - 5, sy(v) + 4);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.restore();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, sy(0)); ctx.lineTo(R, sy(0)); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, L, r.y + 14);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(ylab, 0, 0); ctx.restore();
      return { L: L, R: R, Tp: Tp, B: B, sy: sy };
    }
    function halo(T, t, x, y) {   // 점선·계단선 위에서도 숫자가 읽히게 바탕색 테두리를 두른다
      var wd = ctx.measureText(t).width, xl = ctx.textAlign === 'center' ? x - wd / 2 : ctx.textAlign === 'right' ? x - wd : x;
      ctx.save(); ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(xl - 2, y - 10, wd + 4, 13); ctx.restore(); ctx.fillText(t, x, y);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 640;
      ctx.clearRect(0, 0, w, h);
      var g = dG();
      // ① 막대
      var pad = narrow ? 14 : 6;   // 좁은 화면은 엇갈린 숫자가 축 밖으로 나가지 않게 여유를 더 둔다
      var lo = Math.min(-40, Math.min.apply(null, g) - pad), hi = Math.max(30, Math.max.apply(null, g) + pad);
      var r1 = { x: 0, y: 0, w: w, h: h * 0.46 };
      var f = panel(T, r1, [lo, hi], '단계별 ΔG (반응 한 번, kJ/mol)', 'ΔG (kJ/mol)');
      var n = 10, bw = (f.R - f.L) / n;
      var vals = [];   // 막대 위 숫자는 모든 막대·점선을 그린 뒤에 얹는다
      for (var i = 0; i < n; i++) {
        var x0 = f.L + bw * i + bw * 0.18, x1 = f.L + bw * (i + 1) - bw * 0.18;
        var y0 = f.sy(0), y1 = f.sy(g[i]);
        ctx.fillStyle = colorOf(T, g[i]);
        ctx.fillRect(x0, Math.min(y0, y1), x1 - x0, Math.max(1.5, Math.abs(y1 - y0)));
        // ΔG′° 표시(짧은 회색 가로선)
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([3, 2]);
        ctx.beginPath(); ctx.moveTo(x0 - 3, f.sy(DG0[i])); ctx.lineTo(x1 + 3, f.sy(DG0[i])); ctx.stroke(); ctx.setLineDash([]);
        var lift = narrow && i % 2 ? 13 : 0;
        vals.push([narrow ? f1(g[i]).replace('+', '') : f1(g[i]), (x0 + x1) / 2, g[i] >= 0 ? y1 - 4 - lift : y1 + 12 + lift]);
        ctx.font = (narrow ? '10px ' : '11px ') + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText(String(i + 1), (x0 + x1) / 2, f.B + 13);
        ctx.fillText(narrow ? SHORT[i] : NAMES[i].length > 6 ? SHORT[i] : NAMES[i], (x0 + x1) / 2, f.B + 26 + (narrow && i % 2 ? 11 : 0));
      }
      ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      vals.forEach(function (q) { halo(T, q[0], q[1], q[2]); });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      ctx.fillText('점선 = ΔG′°', f.R - 4, f.Tp + 13);
      // ② 누적 계단
      var mult = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2];
      var cum = [0], cum0 = [0];
      for (i = 0; i < n; i++) { cum.push(cum[i] + g[i] * mult[i]); cum0.push(cum0[i] + DG0[i] * mult[i]); }
      var all = cum.concat(cum0);
      var lo2 = Math.min.apply(null, all) - 10, hi2 = Math.max.apply(null, all) + 10;
      var r2 = { x: 0, y: h * 0.5, w: w, h: h * 0.5 };
      var f2 = panel(T, r2, [lo2, hi2], '누적 G (포도당 = 0, 6~10단계는 ×2)', '누적 G (kJ/mol)');
      var bw2 = (f2.R - f2.L) / 11;
      function stairs(arr, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var k = 0; k <= n; k++) {
          var xa = f2.L + bw2 * k + bw2 * 0.12, xb = f2.L + bw2 * (k + 1) - bw2 * 0.12, y = f2.sy(arr[k]);
          if (k === 0) ctx.moveTo(xa, y); else ctx.lineTo(xa, y);
          ctx.lineTo(xb, y);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(f2.L + bw2 * 6, f2.Tp, bw2 * 5, f2.B - f2.Tp);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figAmber; ctx.fillText('×2 구간', f2.R - 4, f2.Tp + 13);
      stairs(cum0, T.figMuted, 1.8, [6, 4]);
      stairs(cum, T.figBlue, 3);
      for (i = 0; i < n; i++) {   // 단계별 낙차를 색으로
        var xm = f2.L + bw2 * (i + 1) + bw2 * 0.12;
        ctx.strokeStyle = colorOf(T, g[i]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(xm, f2.sy(cum[i])); ctx.lineTo(xm, f2.sy(cum[i + 1])); ctx.stroke();
      }
      ctx.font = (narrow ? '10px ' : '11px ') + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      var labs = ['포도당', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
      for (i = 0; i <= n; i++) ctx.fillText(labs[i], f2.L + bw2 * (i + 0.5), f2.B + 13);
      ctx.fillText(narrow ? '단계(마지막 = 피루브산 2)' : '단계 (10단계 뒤 = 2 피루브산)', (f2.L + f2.R) / 2, f2.B + 27);
      ctx.font = '600 11px ' + T.fontMono; ctx.textAlign = 'right';
      ctx.fillStyle = T.figBlue; halo(T, '끝 ' + f1(cum[n]), f2.R - 4, Math.min(f2.B - 6, f2.sy(cum[n]) + 16));
      ctx.fillStyle = T.figMuted; halo(T, 'ΔG′° 합 ' + f1(cum0[n]), f2.R - 4, Math.max(f2.Tp + 28, f2.sy(cum0[n]) - 8));
      rTot.set(f1(cum[n]) + ' kJ/mol');
      rAld.set(f1(g[3]) + ' kJ/mol' + (g[3] < 0 ? ' (내리막)' : ' (오르막)'));
      var big = []; g.forEach(function (v, k) { if (v <= -10) big.push(k + 1); });
      rBig.set(big.length ? big.join('·') + '단계' : '없음');
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
