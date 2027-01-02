/* 분자생물학 8 유전체 분석: RNA-seq 차등 발현 모의실험 — 음이항 읽기 수, 화산 그림, 검출력·거짓 발견률, 본페로니 대 벤자미니–호흐베르크, 깊이 대 반복 */
(function () {
  var M = 20000, NTRUE = 1000;              // 유전자 2만 개 중 5 % 가 참으로 변함(절반은 늘고 절반은 줆)
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgamma(x) {                       // 란초시 근사(x > 0)
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
    x -= 1; var a = LC[0], t = x + 7.5;
    for (var i = 1; i < 9; i++) a += LC[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  function normal(R) { var u = R() || 1e-12, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function gamma(shape, R) {                 // 마르사글리아–창(shape ≥ 1)
    var d = shape - 1 / 3, c = 1 / Math.sqrt(9 * d);
    for (;;) {
      var x, v; do { x = normal(R); v = 1 + c * x; } while (v <= 0);
      v = v * v * v; var u = R();
      if (u < 1 - 0.0331 * x * x * x * x) return d * v;
      if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
    }
  }
  function poisson(lam, R) {
    if (lam <= 0) return 0;
    if (lam < 12) { var L = Math.exp(-lam), k = 0, p = 1; do { k++; p *= R(); } while (p > L); return k - 1; }
    var sl = Math.sqrt(lam), ll = Math.log(lam), b = 0.931 + 2.53 * sl, a = -0.059 + 0.02483 * b, ia = 1.1239 + 1.1328 / (b - 3.4), vr = 0.9277 - 3.6224 / (b - 2);
    for (;;) {                               // 회르만 PTRS(정확한 표집)
      var U = R() - 0.5, V = R(), us = 0.5 - Math.abs(U), kk = Math.floor((2 * a / us + b) * U + lam + 0.43);
      if (us >= 0.07 && V <= vr) return kk;
      if (kk < 0 || (us < 0.013 && V > us)) continue;
      if (Math.log(V) + Math.log(ia) - Math.log(a / (us * us) + b) <= -lam + kk * ll - lgamma(kk + 1)) return kk;
    }
  }
  function nb(mu, phi, R) { return poisson(phi > 0 ? mu * gamma(1 / phi, R) * phi : mu, R); }   // 감마–푸아송 = 음이항, 분산 μ + φμ²
  function log10erfc(x) {                    // log10 erfc(x), x ≥ 0 (상대 오차 약 1e-7)
    var t = 1 / (1 + 0.5 * x);
    var e = -x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))));
    return (Math.log(t) + e) / Math.LN10;
  }
  function nlp(z) { return -log10erfc(Math.abs(z) / Math.SQRT2); }   // −log10 p, p = 2Φ(−|z|) = erfc(|z|/√2)
  function Phi(z) { return z < 0 ? 0.5 * Math.pow(10, log10erfc(-z / Math.SQRT2)) : 1 - 0.5 * Math.pow(10, log10erfc(z / Math.SQRT2)); }

  // 유전자 하나를 모의: 조건 A 평균 μ, 조건 B 평균 μ·f, 반복 n. 왈드 검정(φ 는 안다고 둔다)
  function gene(mu, f, n, phi, R, keep) {
    var sa = 0, sb = 0, i, x;
    for (i = 0; i < n; i++) { x = nb(mu, phi, R); sa += x; if (keep) keep.a.push(x); }
    for (i = 0; i < n; i++) { x = nb(mu * f, phi, R); sb += x; if (keep) keep.b.push(x); }
    var ma = sa / n + 0.5, mb = sb / n + 0.5;
    var se = Math.sqrt((1 / ma + phi) / n + (1 / mb + phi) / n);
    var lfc = Math.log(mb / ma);
    return { l2: lfc / Math.LN2, y: nlp(lfc / se) };
  }
  function summarize(Y, tr) {                // Y: −log10 p, tr: 참 여부
    var m = Y.length, idx = new Uint32Array(m), i;
    for (i = 0; i < m; i++) idx[i] = i;
    idx.sort(function (a, b) { return Y[b] - Y[a]; });       // p 작은 것부터
    var R = 0, l005 = -Math.log10(0.05), lm = Math.log10(m);
    for (i = 0; i < m; i++) if (Y[idx[i]] >= l005 + lm - Math.log10(i + 1)) R = i + 1;   // p(i) ≤ 0.05·i/m 인 가장 큰 i
    var yBH = R ? Y[idx[R - 1]] : l005 + lm, yB = l005 + lm;
    var o = { R: R, yBH: yBH, yB: yB, tpBH: 0, fpBH: 0, tpB: 0, fpB: 0, tp0: 0, fp0: 0 };
    for (i = 0; i < R; i++) { if (tr[idx[i]]) o.tpBH++; else o.fpBH++; }
    for (i = 0; i < m; i++) {
      if (Y[i] >= yB) { if (tr[i]) o.tpB++; else o.fpB++; }
      if (Y[i] >= l005) { if (tr[i]) o.tp0++; else o.fp0++; }
    }
    return o;
  }
  function powerApprox(mu, fc, n, phi, yCut) {     // 현재 문턱 p 값으로 본 근사 검출력(늘어난 유전자·줄어든 유전자 평균)
    var zc = zFromNlp(yCut), d = Math.log(fc), s = 0;
    [[mu, mu * fc], [mu, mu / fc]].forEach(function (q) {
      var se = Math.sqrt((1 / q[0] + phi) / n + (1 / q[1] + phi) / n), k = d / se;
      s += Phi(k - zc) + Phi(-k - zc);
    });
    return s / 2;
  }
  function zFromNlp(y) { var lo = 0, hi = 40; for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (nlp(mid) < y) lo = mid; else hi = mid; } return (lo + hi) / 2; }
  function nbLogPmf(k, mu, phi) {
    if (phi <= 0) return k * Math.log(mu) - mu - lgamma(k + 1);
    var r = 1 / phi;
    return lgamma(k + r) - lgamma(r) - lgamma(k + 1) + r * Math.log(r / (r + mu)) + k * Math.log(mu / (r + mu));
  }
  var core = { nb: nb, gene: gene, summarize: summarize, powerApprox: powerApprox, nlp: nlp, mulberry: mulberry, nbLogPmf: nbLogPmf, M: M, NTRUE: NTRUE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  var NAME = 'mj-rnaseq-de';
  Sims.register(NAME, {
    title: 'RNA-seq 차등 발현 모의실험 — 깊이를 늘릴까, 반복을 늘릴까',
    caption: '유전자 2만 개(그중 1000개, 곧 5 % 는 참으로 변함: 절반은 늘고 절반은 줆)의 읽기 수를 음이항 분포(분산 μ + φμ²)에서 조건당 n 개씩 뽑아 검정한다. ' +
      'μ(깊이)를 올려 보면 검출력 곡선이 √φ 에 막혀 평평해지고, 반복 n 을 올리면 곡선 전체가 올라간다. 화산 그림의 두 가로선은 벤자미니–호흐베르크(BH, q < 0.05)와 본페로니(p < 0.05/20000 = 2.5×10⁻⁶) 문턱이다. ' +
      '단순화: 모든 유전자의 평균 읽기 수와 φ 가 같고, 검정은 φ 를 안다고 둔 왈드 검정(로그 평균 차 ÷ 표준 오차)이며, 크기 인자 정규화는 생략했다. 검출력 곡선은 현재 BH 문턱을 고정해 계산한 근사이다.',
    init: function (api) {
      var st = { phi: 0.04, n: 3, mu: 100, fc: 2.0, seed: 1 };
      var res = null, job = 0, timer = 0;
      // ── 조작
      var lock = false;
      var sPhi = api.slider({ id: NAME + '-phi', label: '생물학적 과분산 φ', min: 0, max: 0.3, step: 0.01, value: st.phi, format: function (v) { return v.toFixed(2); }, onInput: function (v) { if (!lock) { st.phi = v; later(); } } });
      var sN = api.slider({ id: NAME + '-n', label: '조건당 반복 수 n', min: 2, max: 10, step: 1, value: st.n, onInput: function (v) { if (!lock) { st.n = v; later(); } } });
      var sMu = api.slider({ id: NAME + '-mu', label: '평균 읽기 수 μ (깊이, 로그 눈금)', min: 1, max: Math.log10(3000), step: 0.01, value: Math.log10(st.mu), format: function (v) { var m = Math.pow(10, v); return m < 100 ? m.toFixed(0) : String(Math.round(m / 10) * 10); }, onInput: function (v) { if (!lock) { st.mu = Math.pow(10, v); later(); } } });
      var sFc = api.slider({ id: NAME + '-fc', label: '참 변화 배수', min: 1, max: 4, step: 0.1, value: st.fc, format: function (v) { return v.toFixed(1) + '배'; }, onInput: function (v) { if (!lock) { st.fc = v; later(); } } });
      function preset(p) {
        lock = true;
        st.phi = p.phi; st.n = p.n; st.mu = p.mu; st.fc = p.fc;
        sPhi.set(p.phi); sN.set(p.n); sMu.set(Math.log10(p.mu)); sFc.set(p.fc);
        lock = false; later(0);
      }
      var g = api.group();
      api.button('기본값(예제 9 조건)', function () { preset({ phi: 0.04, n: 3, mu: 100, fc: 2.0 }); }, { parent: g });
      api.button('3반복 × 깊이 2배', function () { preset({ phi: 0.04, n: 3, mu: 200, fc: 2.0 }); }, { parent: g });
      api.button('6반복 × 깊이 1배', function () { preset({ phi: 0.04, n: 6, mu: 100, fc: 2.0 }); }, { parent: g });
      api.button('다시 뽑기', function () { st.seed++; later(0); }, { parent: g });
      var rCV = api.readout('CV = √(1/μ + φ) '), rPow = api.readout('검출력(BH q < 0.05) '), rFdr = api.readout('BH 선언 중 거짓 비율 '),
        rBon = api.readout('본페로니: 선언(검출력) '), rRaw = api.readout('보정 없이 p < 0.05: 거짓 양성 ');
      // ── 계산(4000 유전자씩 나눠 돌려 화면이 멈추지 않게)
      function later(ms) { clearTimeout(timer); timer = setTimeout(start, ms == null ? 120 : ms); }
      function start() {
        var my = ++job, p = { phi: st.phi, n: st.n, mu: st.mu, fc: st.fc, seed: st.seed };
        var R = mulberry(p.seed * 7919 + 17), X = new Float32Array(M), Y = new Float32Array(M), tr = new Uint8Array(M), keep = { a: [], b: [] }, i = 0;
        rPow.set('계산 중…');
        (function chunk() {
          if (my !== job) return;
          var end = Math.min(M, i + 4000);
          for (; i < end; i++) {
            var f = i < NTRUE / 2 ? p.fc : (i < NTRUE ? 1 / p.fc : 1);
            tr[i] = i < NTRUE && p.fc > 1 ? 1 : 0;
            var o = gene(p.mu, f, p.n, p.phi, R, i === 0 ? keep : null);
            X[i] = o.l2; Y[i] = o.y;
          }
          if (i < M) { setTimeout(chunk, 0); return; }
          res = { p: p, X: X, Y: Y, tr: tr, keep: keep, s: summarize(Y, tr) };
          draw();
        })();
      }
      // ── 그림
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.6; }, label: '두 조건의 읽기 수 분포, 화산 그림, 깊이에 따른 검출력 곡선' });
      var ctx = cv.ctx;
      function txt(t, x, y, al, col, bold, size) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(t, x, y); }
      function sup(e) { return String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
      function frame(T, x0, y0, x1, y1) { ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); }
      function panelDist(T, x0, y0, x1, y1) {
        var p = res.p, mA = p.mu, mB = p.mu * p.fc, phi = p.phi;
        var sd = Math.sqrt(mB + phi * mB * mB), kmax = Math.max(8, Math.ceil(mB + 4.2 * sd)), nbins = Math.min(60, kmax + 1), w = (kmax + 1) / nbins;
        var A = [], B = [], top = 0, b, k;
        for (b = 0; b < nbins; b++) {
          var sa = 0, sb = 0, k0 = Math.ceil(b * w), k1 = Math.ceil((b + 1) * w) - 1, step = Math.max(1, Math.floor((k1 - k0 + 1) / 6));
          for (k = k0; k <= k1; k += step) { sa += Math.exp(nbLogPmf(k, mA, phi)) * step; sb += Math.exp(nbLogPmf(k, mB, phi)) * step; }
          A.push(sa); B.push(sb); top = Math.max(top, sa, sb);
        }
        frame(T, x0, y0, x1, y1);
        var bw = (x1 - x0) / nbins;
        [[A, T.figBlue], [B, T.figRed]].forEach(function (q) {
          ctx.fillStyle = q[1]; ctx.globalAlpha = 0.38;
          for (var i = 0; i < nbins; i++) { var h = q[0][i] / top * (y1 - y0 - 22); ctx.fillRect(x0 + i * bw, y1 - h, Math.max(1, bw - 0.5), h); }
          ctx.globalAlpha = 1;
        });
        // 첫 유전자(참으로 늘어난 것)의 실제 반복 값
        [[res.keep.a, T.figBlue, 6], [res.keep.b, T.figRed, 14]].forEach(function (q) {
          ctx.fillStyle = q[1];
          q[0].forEach(function (v) { var xx = x0 + Math.min(v, kmax) / (kmax + 1) * (x1 - x0); ctx.beginPath(); ctx.moveTo(xx, y1 + q[2] - 6); ctx.lineTo(xx - 4, y1 + q[2] + 1); ctx.lineTo(xx + 4, y1 + q[2] + 1); ctx.fill(); });
        });
        for (var t = 0; t <= 4; t++) { var kv = Math.round(kmax * t / 4); txt(String(kv), x0 + kv / (kmax + 1) * (x1 - x0), y1 + 30, 'center', T.figMuted, false, 11); }
        var wide = x1 - x0 > 380;
        txt(wide ? '(가) 한 유전자의 읽기 수 분포 — 조건 A(파랑)·B(빨강)' : '(가) 읽기 수 분포 — A(파랑)·B(빨강)', x0, y0 - 6, 'left', T.figInk, true, 12);
        txt('▲ 이번에 뽑힌 반복 ' + p.n + '개씩', x1 - 4, y0 + 14, 'right', T.figMuted, false, 11);
      }
      function panelVolcano(T, x0, y0, x1, y1) {
        var s = res.s, X = res.X, Y = res.Y, tr = res.tr, i;
        var ymax = 8;
        for (i = 0; i < M; i++) if (Y[i] > ymax) ymax = Y[i];
        ymax = Math.min(40, Math.ceil(Math.max(ymax, s.yB + 1) / 2) * 2);
        frame(T, x0, y0, x1, y1);
        function PX(v) { return x0 + (Math.max(-4, Math.min(4, v)) + 4) / 8 * (x1 - x0); }
        function PY(v) { return y1 - Math.min(v, ymax) / ymax * (y1 - y0); }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.beginPath();
        for (var v = -4; v <= 4; v += 2) { ctx.moveTo(PX(v), y0); ctx.lineTo(PX(v), y1); }
        ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.5;
        for (i = NTRUE; i < M; i++) ctx.fillRect(PX(X[i]) - 1, PY(Y[i]) - 1, 2, 2);
        ctx.globalAlpha = 0.85; ctx.fillStyle = T.figRed;
        for (i = 0; i < NTRUE; i++) if (tr[i]) ctx.fillRect(PX(X[i]) - 1.5, PY(Y[i]) - 1.5, 3, 3);
        ctx.globalAlpha = 1;
        [[s.yBH, T.figBlue, s.R ? 'BH 문턱' : 'BH: 선언 없음', []], [s.yB, T.figViolet, '본페로니', [6, 4]]].forEach(function (q, j) {
          ctx.strokeStyle = q[1]; ctx.lineWidth = 2; ctx.setLineDash(q[3]); ctx.beginPath(); ctx.moveTo(x0, PY(q[0])); ctx.lineTo(x1, PY(q[0])); ctx.stroke(); ctx.setLineDash([]);
          txt(q[2], j ? x0 + 4 : x1 - 4, PY(q[0]) - 4, j ? 'left' : 'right', q[1], true, 11);
        });
        for (v = -4; v <= 4; v += 2) txt((v > 0 ? '+' : '') + String(v).replace('-', '−'), PX(v), y1 + 15, 'center', T.figMuted, false, 11);
        var st5 = ymax > 20 ? 10 : (ymax > 10 ? 4 : 2);
        for (v = 0; v <= ymax; v += st5) txt(String(v), x0 - 5, PY(v) + 4, 'right', T.figMuted, false, 11);
        txt('log₂ 변화 배수', (x0 + x1) / 2, y1 + 30, 'center', T.figInk, false, 11);
        ctx.save(); ctx.translate(x0 - 30, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt('−log₁₀ p', 0, 0, 'center', T.figInk, false, 11); ctx.restore();
        txt(x1 - x0 > 380 ? '(나) 화산 그림 — 빨강: 참으로 변한 1000개' : '(나) 화산 그림 — 빨강: 참 변화', x0, y0 - 6, 'left', T.figInk, true, 12);
      }
      function panelPower(T, x0, y0, x1, y1) {
        var p = res.p, s = res.s, cut = s.R ? s.yBH : s.yB;
        frame(T, x0, y0, x1, y1);
        var l0 = 1, l1 = Math.log10(3000);
        function PX(m) { return x0 + (Math.log10(m) - l0) / (l1 - l0) * (x1 - x0); }
        function PY(v) { return y1 - v * (y1 - y0); }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.beginPath();
        [10, 100, 1000].forEach(function (m) { ctx.moveTo(PX(m), y0); ctx.lineTo(PX(m), y1); });
        [0.25, 0.5, 0.75].forEach(function (v) { ctx.moveTo(x0, PY(v)); ctx.lineTo(x1, PY(v)); });
        ctx.stroke();
        var ns = [2, 3, 5, 10], cols = [T.figMuted, T.figMuted, T.figMuted, T.figMuted];
        if (ns.indexOf(p.n) < 0) ns.push(p.n);
        var labs = [];
        ns.sort(function (a, b) { return a - b; }).forEach(function (n) {
          var cur = n === p.n;
          ctx.strokeStyle = cur ? T.figTeal : T.figMuted; ctx.lineWidth = cur ? 2.6 : 1.2; ctx.globalAlpha = cur ? 1 : 0.7; ctx.beginPath();
          for (var j = 0; j <= 60; j++) { var m = Math.pow(10, l0 + (l1 - l0) * j / 60), v = powerApprox(m, p.fc, n, p.phi, cut); if (j) ctx.lineTo(PX(m), PY(v)); else ctx.moveTo(PX(m), PY(v)); }
          ctx.stroke(); ctx.globalAlpha = 1;
          labs.push({ n: n, cur: cur, y: PY(powerApprox(10, p.fc, n, p.phi, cut)) });
        });
        // 이름표는 왼쪽 끝(μ = 10)에 두고, 겹치지 않게 위아래로 민다(n 이 클수록 위)
        labs.sort(function (a, b) { return a.y - b.y; });
        var yy = y0 + 12;
        labs.forEach(function (l) { l.ty = Math.max(yy, Math.min(l.y - 3, y1 - 4)); yy = l.ty + 12; });
        for (var q = labs.length - 1; q > 0; q--) if (labs[q].ty > y1 - 4 - 12 * (labs.length - 1 - q)) labs[q].ty = y1 - 4 - 12 * (labs.length - 1 - q);
        for (q = labs.length - 2; q >= 0; q--) if (labs[q].ty > labs[q + 1].ty - 12) labs[q].ty = labs[q + 1].ty - 12;
        labs.forEach(function (l) { txt('n=' + l.n, x0 + 4, l.ty, 'left', l.cur ? T.figTeal : T.figMuted, l.cur, 11); });
        // 깊이가 무한대일 때의 한계(현재 n)
        var se = Math.sqrt(2 * p.phi / p.n), zc = zFromNlp(cut), lim = p.phi > 0 ? (Phi(Math.log(p.fc) / se - zc) + Phi(-Math.log(p.fc) / se - zc)) : 1;
        ctx.strokeStyle = T.figTeal; ctx.setLineDash([3, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, PY(lim)); ctx.lineTo(x1, PY(lim)); ctx.stroke(); ctx.setLineDash([]);
        var pw = s.tpBH / NTRUE;
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(PX(p.mu), PY(p.fc > 1 ? pw : 0), 5, 0, 7); ctx.fill();
        [10, 100, 1000].forEach(function (m) { txt(String(m), PX(m), y1 + 15, 'center', T.figMuted, false, 11); });
        [0, 0.5, 1].forEach(function (v) { txt(String(v), x0 - 5, PY(v) + 4, 'right', T.figMuted, false, 11); });
        txt('평균 읽기 수 μ (로그 눈금)', (x0 + x1) / 2, y1 + 30, 'center', T.figInk, false, 11);
        ctx.save(); ctx.translate(x0 - 26, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt('검출력', 0, 0, 'center', T.figInk, false, 11); ctx.restore();
        txt(x1 - x0 > 420 ? '(다) 깊이에 따른 검출력 — 점: 이번 모의값, 점선: μ→∞ 한계' : '(다) 검출력 — 점: 모의값, 점선: μ→∞', x0, y0 - 6, 'left', T.figInk, true, 12);
      }
      function draw() {
        var T = api.tokens(), W = cv.w, H = cv.h;
        ctx.clearRect(0, 0, W, H);
        if (!res) { txt('계산 중…', W / 2, H / 2, 'center', T.figMuted, false, 13); return; }
        if (W < 560) {
          var ph = (H - 40) / 3;
          panelDist(T, 40, 24, W - 10, 24 + ph - 52);
          panelVolcano(T, 48, 24 + ph + 6, W - 10, 24 + 2 * ph - 42);
          panelPower(T, 44, 24 + 2 * ph + 10, W - 10, H - 42);
        } else {
          var mid = Math.round(W * 0.5);
          panelDist(T, 36, 26, mid - 24, H * 0.5 - 40);
          panelPower(T, 50, H * 0.5 + 18, mid - 24, H - 40);
          panelVolcano(T, mid + 50, 26, W - 12, H - 40);
        }
        var p = res.p, s = res.s;
        rCV.set(Math.sqrt(1 / p.mu + p.phi).toFixed(3) + ' (하한 √φ = ' + Math.sqrt(p.phi).toFixed(3) + ')');
        rPow.set(p.fc > 1 ? (100 * s.tpBH / NTRUE).toFixed(1) + ' %' : '— (참 변화 없음)');
        rFdr.set(s.R ? (100 * s.fpBH / s.R).toFixed(1) + ' % (' + s.fpBH + '/' + s.R + ')' : '선언 없음');
        rBon.set((s.tpB + s.fpB) + '개 (' + (p.fc > 1 ? (100 * s.tpB / NTRUE).toFixed(1) + ' %' : '—') + ')');
        rRaw.set(s.fp0 + '개 / 차이 없는 ' + (M - (p.fc > 1 ? NTRUE : 0)) + '개');
      }
      api.onResize(function () { if (res) draw(); });
      draw();
      start();
    },
  });
})();
