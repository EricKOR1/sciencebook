/* genet-1 멘델 유전과 확률: 교배 실험의 검정력 — 자손 수 n 을 정하는 설계 단계를 탐색한다 */
Sims.register('mj-cross-power', {
  title: '교배 실험의 검정력 — 자손을 몇 개 세어야 하나',
  caption: '위 그림은 귀무가설(열성 비율 q₀, 테두리 막대)과 실제 비율(q₁, 색 막대) 아래 열성 개수 K 의 이항 분포이고, 붉은 띠가 카이제곱 > 임계값(자유도 1)인 기각 영역이다. 아래 그림은 n 에 따른 검정력으로, 점은 이항 분포로 센 정확한 값(개수가 정수라 톱니처럼 오르내린다), 선은 정규 근사식이다. q₁ 과 n 을 바꿔 검정력이 0.8 에 닿는 n 을 찾아 보자. 정규 근사의 필요 자손 수는 본문처럼 z = 1.96(α 0.05)·2.576(α 0.01), z_β = 0.84 로 계산했다.',
  init: function (api) {
    var st = { n: 50, q0: 0.25, q1: 0.35, alpha: 0.05, sim: null };
    var LF = [0];
    for (var i = 1; i <= 2001; i++) LF[i] = LF[i - 1] + Math.log(i);
    function crit() { return st.alpha === 0.05 ? 3.841 : 6.635; }
    function za() { return st.alpha === 0.05 ? 1.96 : 2.576; }
    function pmf(k, n, q) { return Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(q) + (n - k) * Math.log(1 - q)); }
    function rej(k, n) { var e = n * st.q0; return (k - e) * (k - e) / (e * (1 - st.q0)) > crit(); }
    function exactPower(n, q) { var s = 0; for (var k = 0; k <= n; k++) if (rej(k, n)) s += pmf(k, n, q); return s; }
    function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x);
      return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
    function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
    function approxPower(n, q) { var q0 = st.q0; return Phi((Math.abs(q - q0) * Math.sqrt(n) - za() * Math.sqrt(q0 * (1 - q0))) / Math.sqrt(q * (1 - q))); }
    function nFormula() { var q0 = st.q0, q1 = st.q1; if (Math.abs(q1 - q0) < 1e-9) return Infinity;
      var v = (za() * Math.sqrt(q0 * (1 - q0)) + 0.84 * Math.sqrt(q1 * (1 - q1))) / (q1 - q0); return v * v; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.68; }, label: '두 가설 아래 열성 개수의 분포와 n 에 따른 검정력 곡선' });
    var ctx = cv.ctx;
    var rEx = api.readout('정확한 검정력 '), rAp = api.readout('정규 근사 '), rN = api.readout('검정력 0.80 에 필요한 n(근사식) ≈ '), rSim = api.readout('모의 실험 ');

    var sN = api.slider({ id: 'mj-cross-power-n', label: '자손 수 n', min: 1, max: Math.log10(2000), step: 0.0005, value: Math.log10(50),
      format: function (v) { return String(Math.round(Math.pow(10, v))); },
      onInput: function (v) { st.n = Math.max(10, Math.min(2000, Math.round(Math.pow(10, v)))); st.sim = null; draw(); } });
    var sQ0 = api.slider({ id: 'mj-cross-power-q0', label: '귀무가설의 열성 비율 q₀', min: 0.05, max: 0.6, step: 0.005, value: 0.25,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.q0 = v; st.sim = null; curve = null; draw(); } });
    var sQ1 = api.slider({ id: 'mj-cross-power-q1', label: '실제 열성 비율 q₁', min: 0.05, max: 0.6, step: 0.005, value: 0.35,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.q1 = v; st.sim = null; curve = null; draw(); } });
    var g = api.group();
    var bA = api.button('α = 0.05', function () { setAlpha(0.05); }, { toggle: true, pressed: true, parent: g });
    var bB = api.button('α = 0.01', function () { setAlpha(0.01); }, { toggle: true, pressed: false, parent: g });
    function setAlpha(a) { st.alpha = a; bA.setAttribute('aria-pressed', a === 0.05); bB.setAttribute('aria-pressed', a === 0.01); st.sim = null; curve = null; draw(); }
    var g2 = api.group();
    function preset(q1) {   // 슬라이더를 거치지 않고 정확한 값을 넣는다
      sQ0.set(0.25); sQ1.set(q1);
      st.q1 = q1; sQ1.input.parentNode.querySelector('output').textContent = q1.toFixed(4);   // 슬라이더 눈금으로 반올림되지 않게 정확한 값
      setAlpha(0.05);
    }
    api.button('예제 6 (1) 조건', function () { preset(0.5); }, { parent: g2 });
    api.button('예제 6 (2) 조건', function () { preset(0.2 / 0.95); }, { parent: g2 });
    api.button('모의 실험 100회', function () {
      var n = st.n, c = 0;
      for (var r = 0; r < 100; r++) { var k = 0; for (var j = 0; j < n; j++) if (Math.random() < st.q1) k++; if (rej(k, n)) c++; }
      st.sim = c; draw();
    }, { primary: true, parent: g2 });

    var NS = [];
    (function () { for (var n = 10; n <= 2000; n++) { if (n <= 300 || n % Math.ceil(n / 300) === 0) NS.push(n); } })();
    var curve = null;
    function getCurve() {
      if (curve) return curve;
      curve = NS.map(function (n) { return [n, exactPower(n, st.q1), approxPower(n, st.q1)]; });
      return curve;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, n = st.n;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, gap = narrow ? 62 : 54;
      var h1 = Math.round((h - gap) * 0.5), top1 = 22, top2 = top1 + h1 + gap, h2 = h - top2 - 40;
      var L = 52, R = 14, pw = w - L - R;
      ctx.font = '12px ' + T.fontBody;
      // ① 분포
      var m0 = n * st.q0, s0 = Math.sqrt(n * st.q0 * (1 - st.q0)), m1 = n * st.q1, s1 = Math.sqrt(n * st.q1 * (1 - st.q1));
      var k0 = Math.max(0, Math.floor(Math.min(m0 - 4.5 * s0, m1 - 4.5 * s1))), k1 = Math.min(n, Math.ceil(Math.max(m0 + 4.5 * s0, m1 + 4.5 * s1)));
      if (k1 - k0 < 10) { k1 = Math.min(n, k0 + 10); }
      var ymax = 0, k;
      for (k = k0; k <= k1; k++) ymax = Math.max(ymax, pmf(k, n, st.q0), pmf(k, n, st.q1));
      ymax *= 1.15;
      var X = function (x) { return L + (x - k0 + 0.5) / (k1 - k0 + 1) * pw; };
      var Y = function (y) { return top1 + h1 - y / ymax * h1; };
      var bw = Math.max(1, (X(1) - X(0)) * 0.8);
      ctx.fillStyle = T.figSoftRed;
      for (k = k0; k <= k1; k++) if (rej(k, n)) ctx.fillRect(X(k) - (X(1) - X(0)) / 2, top1, X(1) - X(0) + 0.5, h1);
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.55;
      for (k = k0; k <= k1; k++) { var y1 = Y(pmf(k, n, st.q1)); ctx.fillRect(X(k) - bw / 2, y1, bw, Y(0) - y1); }
      ctx.globalAlpha = 1; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      if (bw > 4) { for (k = k0; k <= k1; k++) { var y0 = Y(pmf(k, n, st.q0)); ctx.strokeRect(X(k) - bw / 2, y0, bw, Y(0) - y0); } }
      else { ctx.beginPath(); for (k = k0; k <= k1; k++) { var yy = Y(pmf(k, n, st.q0)); if (k === k0) ctx.moveTo(X(k), yy); else ctx.lineTo(X(k), yy); } ctx.stroke(); }
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(L + pw, Y(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var xs = nice((k1 - k0) / 6); if (xs < 1) xs = 1;
      for (var xv = Math.ceil(k0 / xs) * xs; xv <= k1; xv += xs) ctx.fillText(String(xv), X(xv), Y(0) + 4);
      ctx.fillStyle = T.figInk; ctx.fillText('열성 개수 K (n = ' + n + ')', L + pw / 2, Y(0) + 20);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var lx = L + 6, ly = top1 + 8;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 4, ly - 9, 150, 50); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.strokeRect(lx, ly - 5, 12, 10); ctx.fillStyle = T.figInk; ctx.fillText('H₀: q = ' + st.q0.toFixed(3), lx + 18, ly);
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.55; ctx.fillRect(lx, ly + 11, 12, 10); ctx.globalAlpha = 1; ctx.fillStyle = T.figInk; ctx.fillText('실제: q = ' + st.q1.toFixed(3), lx + 18, ly + 16);
      ctx.fillStyle = T.figSoftRed; ctx.fillRect(lx, ly + 27, 12, 10); ctx.fillStyle = T.figInk; ctx.fillText('기각 영역 (χ² > ' + crit().toFixed(2) + ')', lx + 18, ly + 32);
      // ② 검정력 곡선
      var cvd = getCurve();
      var lx0 = Math.log10(10), lx1 = Math.log10(2000);
      var PX = function (nn) { return L + (Math.log10(nn) - lx0) / (lx1 - lx0) * pw; };
      var PY = function (p) { return top2 + h2 - p * h2; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (p) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(L, PY(p)); ctx.lineTo(L + pw, PY(p)); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(p.toFixed(1), L - 6, PY(p)); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [10, 20, 50, 100, 200, 500, 1000, 2000].forEach(function (nn) { ctx.fillText(String(nn), PX(nn), PY(0) + 4); });
      ctx.fillStyle = T.figInk; ctx.fillText('자손 수 n (로그 눈금)', L + pw / 2, PY(0) + 20);
      ctx.save(); ctx.translate(12, top2 + h2 / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('검정력', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figAmber; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(L, PY(0.8)); ctx.lineTo(L + pw, PY(0.8)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figTeal;
      cvd.forEach(function (c) { ctx.fillRect(PX(c[0]) - 1, PY(c[1]) - 1, 2.2, 2.2); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      cvd.forEach(function (c, i) { if (i) ctx.lineTo(PX(c[0]), PY(c[2])); else ctx.moveTo(PX(c[0]), PY(c[2])); }); ctx.stroke();
      var pe = exactPower(n, st.q1), pa = approxPower(n, st.q1);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(PX(n), top2); ctx.lineTo(PX(n), PY(0)); ctx.stroke();
      ctx.fillStyle = T.figTeal; ctx.strokeStyle = T.figPanel; ctx.beginPath(); ctx.arc(PX(n), PY(pe), 5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '12px ' + T.fontBody;
      var gx = L + 6, gy = top2 + 8;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(gx - 4, gy - 9, 112, 34); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figTeal; ctx.fillRect(gx + 3, gy - 2, 4, 4); ctx.fillStyle = T.figInk; ctx.fillText('정확한 값(이항)', gx + 18, gy);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy + 16); ctx.lineTo(gx + 12, gy + 16); ctx.stroke(); ctx.fillText('정규 근사', gx + 18, gy + 16);
      ctx.fillStyle = T.figAmber; ctx.fillText('0.8', L + pw - 22, PY(0.8) - 9);
      rEx.set(pe.toFixed(3)); rAp.set(pa.toFixed(3));
      var nf = nFormula(); rN.set(isFinite(nf) ? (nf > 1e5 ? '10⁵ 넘음' : nf.toFixed(1)) : '–');
      rSim.set(st.sim == null ? '단추를 눌러 보세요' : '100회 중 ' + st.sim + '회 기각');
    }
    function nice(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }
    api.onResize(draw);
    draw();
  },
});
