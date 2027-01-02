/* 유전학 6 양적 유전학: GWAS 와 다유전자 점수 모의실험 — 요약 통계 수준의 모형(연관 불평형 블록, 집단 구조 교란, 다중 검정, 검정력, PGS 의 R² 와 조상 배경 이식성) */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function normal(R) { var u = R() || 1e-12, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function log10erfc(x) {                    // log10 erfc(x), x ≥ 0
    var t = 1 / (1 + 0.5 * x);
    var e = -x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))));
    return (Math.log(t) + e) / Math.LN10;
  }
  function nlp(z) { return -log10erfc(Math.abs(z) / Math.SQRT2); }          // 양쪽 꼬리 −log10 p
  function Phi(z) { return z < 0 ? 0.5 * Math.pow(10, log10erfc(-z / Math.SQRT2)) : 1 - 0.5 * Math.pow(10, log10erfc(z / Math.SQRT2)); }
  function zOf(y) { var lo = 0, hi = 40; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (nlp(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; }
  var CHR = [249, 243, 198, 191, 181, 171, 159, 146, 141, 136, 135, 134, 115, 107, 102, 90, 81, 78, 59, 63, 48, 51];
  var B = 20000, K = 10, M = B * K, CHI_MED = 0.454936;
  // 고정된 '유전체': 블록마다 원인 자리 위치, LD 감쇠, 다른 조상 배경에서 LD 가 약해지는 정도
  function genome(seed) {
    var R = mulberry(seed), g = { c: new Uint8Array(B), rho: new Float32Array(B), tr: new Float32Array(B), perm: new Uint32Array(B), dp: new Float32Array(M) }, i;
    for (i = 0; i < B; i++) { g.c[i] = 2 + Math.floor(R() * 6); g.rho[i] = 0.55 + 0.35 * R(); g.tr[i] = 0.25 + 0.75 * R(); g.perm[i] = i; }
    for (i = B - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = g.perm[i]; g.perm[i] = g.perm[j]; g.perm[j] = t; }
    for (i = 0; i < M; i++) g.dp[i] = normal(R);              // 하위 집단 사이 빈도 차이의 방향·크기(표준 정규, 슬라이더로 배율)
    return g;
  }
  // 한 번의 GWAS: z 값과 −log10 p
  function run(p, G) {
    var R = mulberry(p.seed * 7919 + 3), Mc = p.Mc, beta = new Float32Array(B), i, k;
    var sum = 0;
    for (i = 0; i < Mc; i++) { var b = normal(R); beta[G.perm[i]] = b; sum += b * b; }
    var sc = Math.sqrt(p.h2 / sum);
    for (i = 0; i < Mc; i++) beta[G.perm[i]] *= sc;          // Σβ² = h²(표준화한 유전자형, 형질 분산 1)
    var w = p.w, vz = w * (1 - w), sqn = Math.sqrt(p.n), VY = 1 + vz * p.env * p.env;
    var z = new Float32Array(M), y = new Float32Array(M);
    for (i = 0; i < B; i++) {
      var c = G.c[i], zc = sqn * beta[i] + normal(R), rho = G.rho[i];
      for (k = 0; k < K; k++) {
        var r = Math.pow(rho, Math.abs(k - c)), idx = i * K + k;
        var zz = k === c ? zc : r * zc + Math.sqrt(1 - r * r) * normal(R);
        if (!p.pc && vz > 0 && p.env > 0) {                 // 집단 구조 교란: 하위 집단 사이 빈도 차이 × 환경 평균 차이
          var d2 = 2 * p.F * G.dp[idx], VX = 0.5 + vz * d2 * d2;
          zz += sqn * vz * d2 * p.env / Math.sqrt(VX * VY);
        }
        z[idx] = zz; y[idx] = nlp(zz);
      }
    }
    return { beta: beta, z: z, y: y };
  }
  function analyse(p, G, res) {
    var y = res.y, z = res.z, i, k;
    var s = Float64Array.from(z, function (v) { return v * v; }).sort();
    var lam = s[M >> 1] / CHI_MED;
    var cut;
    if (p.thr === 'fdr') {                                     // 벤자미니–호흐베르크(q = 0.05)
      var ys = Float64Array.from(y).sort().reverse(), l005 = -Math.log10(0.05), lm = Math.log10(M), Rn = 0;
      for (i = 0; i < M; i++) if (ys[i] >= l005 + lm - Math.log10(i + 1)) Rn = i + 1;
      cut = Rn ? ys[Rn - 1] : l005 + lm;
    } else cut = p.thr === '5e-8' ? -Math.log10(5e-8) : 5;
    var tp = 0, fp = 0, lead = [];
    for (i = 0; i < B; i++) {
      var best = -1, by = -1;
      for (k = 0; k < K; k++) if (y[i * K + k] > by) { by = y[i * K + k]; best = k; }
      if (by >= cut) { if (res.beta[i] !== 0) tp++; else fp++; lead.push([i, best]); }
    }
    // PGS: 유의한 블록의 선도 SNP 효과 추정값 β̂ = z/√n. 표적 표본에서 그 SNP 의 참 주변 효과는 r·β(다른 조상 배경은 r·t)
    var sqn = Math.sqrt(p.n), cov1 = 0, cov2 = 0, vp = 0;
    lead.forEach(function (q) {
      var b = q[0], kk = q[1], bh = z[b * K + kk] / sqn, r = Math.pow(G.rho[b], Math.abs(kk - G.c[b]));
      vp += bh * bh; cov1 += bh * r * res.beta[b]; cov2 += bh * r * G.tr[b] * res.beta[b];
    });
    var r2s = vp > 0 ? Math.max(0, cov1) * Math.max(0, cov1) / vp : 0, r2d = vp > 0 ? Math.max(0, cov2) * Math.max(0, cov2) / vp : 0;
    return { lam: lam, cut: cut, tp: tp, fp: fp, r2s: Math.min(r2s, p.h2), r2d: Math.min(r2d, p.h2) };
  }
  function expectedHits(beta, n, cut, Mc, G) {                 // 원인 SNP 자체가 문턱을 넘을 기대 개수(검정력의 합)
    var zc = zOf(cut), s = 0, sqn = Math.sqrt(n);
    for (var i = 0; i < Mc; i++) { var m = sqn * Math.abs(beta[G.perm[i]]); s += Phi(m - zc) + Phi(-m - zc); }
    return s;
  }
  var core = { genome: genome, run: run, analyse: analyse, expectedHits: expectedHits, nlp: nlp, zOf: zOf, Phi: Phi, M: M };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  var NAME = 'mj-gwas-pgs';
  Sims.register(NAME, {
    title: 'GWAS 와 다유전자 점수 모의실험 — 표본 크기, 다중 검정, 집단 구조, 이식성',
    caption: 'SNP 20만 개(10개씩 연관 불평형으로 묶인 블록 2만 개)의 연관 검정 결과를 요약 통계 수준에서 모의한다. 표본 크기를 늘리며 (가) 맨해튼 도표의 탑과 (다) 찾은 자리 수가 어떻게 늘어나는지, ' +
      '환경 평균 차이와 빈도 차이를 올려 집단 구조 교란을 켜면 (나) QQ 도표 전체가 대각선 위로 들리고 λGC 가 크게 커지는지, 주성분 보정을 켜면 사라지는지 보자(교란이 없어도 원인 변이가 많으면 참 신호만으로 λGC 가 1 보다 조금 커진다 — ⑪).  (라)는 찾은 SNP 로 만든 PGS 가 같은 조상 배경과 다른 조상 배경의 독립 표본에서 설명하는 분산 R², 그리고 점수 상위 10 % 의 형질 분포(옅은 색: 전체)이다. ' +
      '단순화: 원인 변이는 블록마다 하나이고 효과는 정규 분포, 블록 사이는 독립이다. 다른 조상 배경은 GWAS 표본과 LD 구조가 달라 표지 SNP 가 원인 변이를 덜 대신하는 표본으로만 모의했다(R² 가 낮아지는 것은 점수를 만든 표본 구성의 한계이며, 집단의 형질이나 우열과는 관계가 없다). 주성분 보정은 교란을 완전히 없앤다고 두었다. 그래프는 모의 자료이며 실제 집단을 나타내지 않는다.',
    init: function (api) {
      var G = genome(2024);
      var st = { Mc: 5000, h2: 0.3, n: 100000, w: 0.5, F: 0.01, env: 0, pc: false, thr: '5e-8', seed: 1 };
      var res = null, an = null, timer = 0, lock = false;
      function later(ms) { clearTimeout(timer); timer = setTimeout(compute, ms == null ? 150 : ms); }
      function ch(k, tf) { return function (v) { if (lock) return; st[k] = tf ? tf(v) : v; later(); }; }
      var pow10 = function (v) { var x = Math.pow(10, v), e = Math.pow(10, Math.floor(Math.log10(x)) - 1); return Math.round(x / e) * e; };   // 유효 숫자 두 자리
      var big = function (n) { return n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + '백만' : n >= 1e4 ? (n / 1e4).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + '만' : n >= 1e3 ? (n / 1e3).toFixed(0) + '천' : String(n); };
      api.slider({ id: NAME + '-mc', label: '원인 변이 수', min: 1, max: 4, step: 0.05, value: Math.log10(st.Mc), format: function (v) { return String(pow10(v)); }, onInput: ch('Mc', pow10) });
      api.slider({ id: NAME + '-h2', label: 'SNP 유전율', min: 0.05, max: 0.8, step: 0.05, value: st.h2, format: function (v) { return v.toFixed(2); }, onInput: ch('h2') });
      api.slider({ id: NAME + '-n', label: '표본 크기 n (로그)', min: 3, max: 6, step: 0.05, value: Math.log10(st.n), format: function (v) { return big(pow10(v)) + ' 명'; }, onInput: ch('n', pow10) });
      api.slider({ id: NAME + '-w', label: '하위 집단 2 의 비율', min: 0, max: 0.5, step: 0.05, value: st.w, format: function (v) { return Math.round(v * 100) + ' %'; }, onInput: ch('w') });
      api.slider({ id: NAME + '-f', label: '하위 집단 사이 빈도 차이(표준 편차)', min: 0, max: 0.05, step: 0.002, value: st.F, format: function (v) { return v.toFixed(3); }, onInput: ch('F') });
      api.slider({ id: NAME + '-e', label: '하위 집단 사이 환경 평균 차이', min: 0, max: 1, step: 0.05, value: st.env, format: function (v) { return v.toFixed(2) + ' 표준 편차'; }, onInput: ch('env') });
      var g = api.group(), tb = {};
      [['5e-8', '5×10⁻⁸'], ['1e-5', '10⁻⁵'], ['fdr', 'FDR 0.05']].forEach(function (q) {
        tb[q[0]] = api.button(q[1], function () { st.thr = q[0]; Object.keys(tb).forEach(function (k) { tb[k].setAttribute('aria-pressed', k === st.thr ? 'true' : 'false'); }); later(0); }, { parent: g, toggle: true, pressed: q[0] === st.thr });
      });
      var bPc = api.button('주성분 보정', function () { st.pc = !st.pc; bPc.setAttribute('aria-pressed', st.pc ? 'true' : 'false'); later(0); }, { parent: g, toggle: true });
      api.button('다시 뽑기', function () { st.seed++; later(0); }, { parent: g });
      var rLam = api.readout('λGC '), rHit = api.readout('찾은 자리(참 / 거짓) '), rPgs = api.readout('PGS R²: 같은 / 다른 조상 배경 '), rN80 = api.readout('평균 효과 SNP 를 5×10⁻⁸ 에서 80 % 로 찾는 n ');
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.1 : 0.72; }, label: '맨해튼 도표, QQ 도표, 표본 크기에 따른 찾은 자리 수, PGS 의 설명력과 점수 상위 10 % 의 형질 분포' });
      var ctx = cv.ctx;
      function compute() {
        var p = JSON.parse(JSON.stringify(st));
        rLam.set('계산 중…');
        setTimeout(function () {
          res = run(p, G); an = analyse(p, G, res); res.p = p;
          var ns = [], hs = [];
          for (var j = 0; j <= 30; j++) { var n = Math.pow(10, 3 + 3 * j / 30); ns.push(n); hs.push(expectedHits(res.beta, n, an.cut, p.Mc, G)); }
          res.curve = { ns: ns, hs: hs };
          draw();
        }, 20);
      }
      function txt(t, x, y, al, col, bold, size) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(t, x, y); }
      function frame(T, x0, y0, x1, y1, title) { ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); txt(title, x0, y0 - 7, 'left', T.figInk, true, 12); }
      function vlabel(T, t, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); txt(t, 0, 0, 'center', T.figInk, false, 11); ctx.restore(); }
      function ymaxOf() { var m = 10; for (var i = 0; i < M; i++) if (res.y[i] > m) m = res.y[i]; return Math.min(40, Math.ceil(m / 5) * 5); }
      function panelMan(T, x0, y0, x1, y1, ym) {
        frame(T, x0, y0, x1, y1, '(가) 맨해튼 도표 — 빨간 점선: 현재 유의 문턱');
        var cum = [0]; CHR.forEach(function (c) { cum.push(cum[cum.length - 1] + c); }); var tot = cum[22];
        function PX(i) { return x0 + i / M * (x1 - x0); }
        function PY(v) { return y1 - Math.min(v, ym) / ym * (y1 - y0); }
        var ch = 0, edge = cum[1] / tot * M;
        for (var i = 0; i < M; i++) {
          while (i >= edge && ch < 21) { ch++; edge = cum[ch + 1] / tot * M; }
          var v = res.y[i]; if (v < 1 && (i % 8)) continue;
          ctx.fillStyle = v >= an.cut ? T.figRed : (ch % 2 ? T.figLine : T.figMuted);
          ctx.fillRect(PX(i) - 1, PY(v) - 1, 2, 2);
        }
        ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0, PY(an.cut)); ctx.lineTo(x1, PY(an.cut)); ctx.stroke(); ctx.setLineDash([]);
        var st5 = ym > 30 ? 10 : 5;
        for (var t = 0; t <= ym; t += st5) txt(String(t), x0 - 4, PY(t) + 4, 'right', T.figMuted, false, 11);
        var narrow = x1 - x0 < 420;
        for (var c = 0; c < 22; c++) if (narrow ? c % 3 === 0 : (c < 12 || c % 2 === 0)) txt(String(c + 1), x0 + (cum[c] + CHR[c] / 2) / tot * (x1 - x0), y1 + 13, 'center', T.figMuted, false, 10);
        txt('염색체', (x0 + x1) / 2, y1 + 27, 'center', T.figInk, false, 11);
        vlabel(T, '−log₁₀ p', x0 - 26, (y0 + y1) / 2);
      }
      function panelQQ(T, x0, y0, x1, y1, ym) {
        frame(T, x0, y0, x1, y1, '(나) QQ 도표');
        var xs = Math.log10(M) + 0.3;
        function PX(v) { return x0 + v / xs * (x1 - x0); }
        function PY(v) { return y1 - Math.min(v, ym) / ym * (y1 - y0); }
        var ys = Float64Array.from(res.y).sort().reverse();
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(PX(0), PY(0)); ctx.lineTo(PX(xs), PY(xs)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figBlue;
        for (var i = 0; i < M; i = i < 3000 ? i + 1 : Math.ceil(i * 1.004)) { var e = -Math.log10((i + 0.5) / M); ctx.fillRect(PX(e) - 1.2, PY(ys[i]) - 1.2, 2.4, 2.4); }
        [0, 2, 4].forEach(function (v) { txt(String(v), PX(v), y1 + 13, 'center', T.figMuted, false, 11); });
        var st5 = ym > 30 ? 10 : 5;
        for (var t = 0; t <= ym; t += st5) txt(String(t), x0 - 4, PY(t) + 4, 'right', T.figMuted, false, 11);
        txt('기대 −log₁₀ p', (x0 + x1) / 2, y1 + 27, 'center', T.figInk, false, 11);
        txt('λGC = ' + an.lam.toFixed(2), x1 - 6, y1 - 8, 'right', T.figInk, true, 13);
      }
      function panelHits(T, x0, y0, x1, y1) {
        frame(T, x0, y0, x1, y1, '(다) 표본 크기와 찾은 원인 자리 수');
        var cu = res.curve, top = Math.max(10, res.p.Mc);
        function PX(n) { return x0 + (Math.log10(n) - 3) / 3 * (x1 - x0); }
        function PY(v) { return y1 - v / top * (y1 - y0); }
        ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2.2; ctx.beginPath();
        cu.ns.forEach(function (n, j) { if (j) ctx.lineTo(PX(n), PY(cu.hs[j])); else ctx.moveTo(PX(n), PY(cu.hs[j])); });
        ctx.stroke();
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(PX(res.p.n), PY(an.tp), 5, 0, 7); ctx.fill();
        if (an.fp) { ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(PX(res.p.n), PY(Math.min(top, an.fp)), 4, 0, 7); ctx.fill(); }
        ['1천', '1만', '10만', '100만'].forEach(function (s, j) { txt(s, PX(Math.pow(10, 3 + j)), y1 + 13, j === 3 ? 'right' : 'center', T.figMuted, false, 11); });
        txt('0', x0 - 4, y1 + 4, 'right', T.figMuted, false, 11); txt(String(top), x0 - 4, y0 + 10, 'right', T.figMuted, false, 11);
        txt('표본 크기 n (로그) — 선: 기대, 빨강: 참, 주황: 거짓', (x0 + x1) / 2, y1 + 27, 'center', T.figInk, false, 11);
      }
      function panelPgs(T, x0, y0, x1, y1) {
        frame(T, x0, y0, x1, y1, '(라) PGS 의 설명력과 점수 상위 10 % 의 형질');
        var bw = Math.min(36, (x1 - x0) * 0.1), h2 = res.p.h2, bx0 = x0 + 34;
        function PY(v) { return y1 - 8 - v / 0.8 * (y1 - y0 - 24); }
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(bx0 - 6, PY(h2)); ctx.lineTo(bx0 + 2 * bw + 20, PY(h2)); ctx.stroke(); ctx.setLineDash([]);
        txt('SNP 유전율', bx0 + 2 * bw + 22, PY(h2) + 4, 'left', T.figMuted, false, 10);
        [[an.r2s, T.figBlue, '같은'], [an.r2d, T.figViolet, '다른']].forEach(function (q, j) {
          var x = bx0 + j * (bw + 12);
          ctx.fillStyle = q[1]; ctx.fillRect(x, PY(q[0]), bw, PY(0) - PY(q[0]));
          txt(q[0].toFixed(2), x + bw / 2, PY(q[0]) - 4, 'center', T.figInk, true, 11);
          txt(q[2], x + bw / 2, y1 + 13, 'center', T.figMuted, false, 11);
        });
        txt('R²', x0 + 6, y0 + 16, 'left', T.figInk, true, 11);
        // 점수 상위 10 % 의 형질 분포(같은 조상 배경): 평균 √R²·1.755, 표준 편차 √(1−R²)
        var r = Math.sqrt(an.r2s), mu = r * 1.755, sd = Math.sqrt(1 - an.r2s);
        var cx0 = bx0 + 2 * bw + 40, cx1 = x1 - 8;
        if (cx1 - cx0 > 80) {
          function PX(v) { return cx0 + (v + 3.5) / 7 * (cx1 - cx0); }
          function QY(d) { return y1 - 8 - d / 0.62 * (y1 - y0 - 40); }
          [[0, 1, T.figLine, 0.5], [mu, sd, T.figAmber, 0.6]].forEach(function (q) {
            ctx.fillStyle = q[2]; ctx.globalAlpha = q[3]; ctx.beginPath(); ctx.moveTo(PX(-3.5), QY(0));
            for (var v = -3.5; v <= 3.5; v += 0.05) ctx.lineTo(PX(v), QY(Math.exp(-0.5 * Math.pow((v - q[0]) / q[1], 2)) / (q[1] * Math.sqrt(2 * Math.PI))));
            ctx.lineTo(PX(3.5), QY(0)); ctx.fill(); ctx.globalAlpha = 1;
          });
          ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(PX(0), y0 + 26); ctx.lineTo(PX(0), y1 - 8); ctx.stroke();
          txt('형질 > 평균: ' + Math.round(100 * Phi(mu / sd)) + ' %', cx1, y0 + 18, 'right', T.figAmber, true, 11);
          txt('형질 (표준 편차)', (cx0 + cx1) / 2, y1 + 13, 'center', T.figMuted, false, 11);
        }
      }
      function draw() {
        var T = api.tokens(), W = cv.w, H = cv.h;
        ctx.clearRect(0, 0, W, H);
        if (!res) { txt('계산 중…', W / 2, H / 2, 'center', T.figMuted, false, 13); return; }
        var ym = ymaxOf();
        if (W < 560) {
          var ph = H / 4;
          panelMan(T, 36, 22, W - 8, ph - 34, ym);
          panelQQ(T, 36, ph + 22, W - 8, 2 * ph - 34, ym);
          panelHits(T, 36, 2 * ph + 22, W - 8, 3 * ph - 34);
          panelPgs(T, 12, 3 * ph + 22, W - 8, H - 30);
        } else {
          var top = Math.round(H * 0.42);
          panelMan(T, 44, 22, W - 10, top - 34, ym);
          var c1 = Math.round(W * 0.3), c2 = Math.round(W * 0.63);
          panelQQ(T, 44, top + 22, c1 - 14, H - 34, ym);
          panelHits(T, c1 + 30, top + 22, c2 - 14, H - 34);
          panelPgs(T, c2 + 6, top + 22, W - 10, H - 34);
        }
        var p = res.p;
        rLam.set(an.lam.toFixed(2));
        rHit.set(an.tp + ' / ' + an.fp + ' (원인 ' + p.Mc + ')');
        rPgs.set(an.r2s.toFixed(3) + ' / ' + an.r2d.toFixed(3));
        var n80 = 39.6 / (p.h2 / p.Mc);
        rN80.set(big(Math.round(n80 / 100) * 100) + ' 명 (λ = 39.6, R² = ' + (p.h2 / p.Mc).toExponential(1).replace('e-', '×10⁻').replace(/⁻(\d)/, function (_, d) { return '⁻' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }) + ')');
      }
      api.onResize(function () { if (res) draw(); });
      draw();
      compute();
    },
  });
})();
