/* 핵·입자물리학 3 ⑰: 감마 분광기 — 선원(¹³⁷Cs·⁶⁰Co·²²Na)과 검출기(NaI(Tl)·HPGe), 계수 시간, 선원 거리, 납 차폐를 바꾸며 펄스 높이 스펙트럼이 쌓이는 모습과 그 구조(광전 봉우리, 콤프턴 연속과 끝, 되튐 산란, 소멸·탈출·합 봉우리, X선)를 읽는다 */
(function () {
  var ME = 510.999;   // keV
  // ── 선원: 감마선(에너지 keV, 붕괴당 방출 수) ──
  var SOURCES = {
    cs: { label: '¹³⁷Cs', emax: 800, gam: [{ E: 661.657, y: 0.851 }], xr: [{ E: 32.06, y: 0.057, n: 'Ba K X선' }, { E: 36.4, y: 0.014, n: 'Ba K X선' }] },
    co: { label: '⁶⁰Co', emax: 2800, gam: [{ E: 1173.228, y: 0.9985 }, { E: 1332.492, y: 0.9998 }], sum: [[0, 1, 1.0]] },
    na: { label: '²²Na', emax: 2000, gam: [{ E: 1274.537, y: 0.9994 }], ann: 1.798, betaPlus: 0.903 },
  };
  // ── 검출기(개략 모형) ──
  var DET = {
    nai: { label: 'NaI(Tl) 7.6 cm', r: 3.8, bin: 2, mu0: 0.282, t: 7.6, pf: function (E) { return Math.min(1, 0.95 * Math.pow(E / 200, -0.45)); }, kap: 0.16, s1: 0.25, s2: 0.06, ms: 0.2,
      fwhm: function (E) { return 0.07 * Math.sqrt(661.657 * E); } },
    ge: { label: 'HPGe (작은 결정)', r: 2.5, bin: 0.5, mu0: 0.40, t: 2.5, pf: function (E) { return Math.min(1, 0.9 * Math.pow(E / 200, -0.85)); }, kap: 0.11, s1: 0.40, s2: 0.30, ms: 0.12,
      fwhm: function (E) { return Math.sqrt(0.49 + 0.001642 * E + Math.pow(5.08e-4 * E, 2)); } },   // 잡음 0.7 keV, 파노(F = 0.1, w = 2.96 eV), 전하 포획 항
  };
  function edge(E) { var e = E / ME; return E * 2 * e / (1 + 2 * e); }
  function epsInt(E, d) {   // 검출기에 닿은 광자가 상호작용할 확률
    var mu = d.mu0 * Math.pow(E / 661.657, -0.55) + 30 * Math.pow(E / 50, -3);
    return 1 - Math.exp(-mu * d.t);
  }
  function kappa(E, d) { return E > 1022 ? d.kap * Math.pow((E - 1022) / 1600, 1.3) : 0; }   // 상호작용 가운데 쌍생성 몫(개략)
  function omega(dist, d) { return 0.5 * (1 - dist / Math.sqrt(dist * dist + d.r * d.r)); }    // 입체각 몫
  function knT(T, E) {      // 클라인–니시나 dσ/dT (상대값)
    var e = E / ME, s = T / E;
    if (s <= 0 || T >= edge(E)) return 0;
    return 2 + s * s / (e * e * (1 - s) * (1 - s)) + s / (1 - s) * (s - 2 / e);
  }
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }

  // 평균 스펙트럼(빈마다 기대 계수)과 구조 목록
  function model(p) {   // p: { src, det, time s, dist cm, shield bool, act Bq }
    var S = SOURCES[p.src], D = DET[p.det], bw = D.bin, nb = Math.round(S.emax / bw);
    var mu = new Float64Array(nb), feats = [];
    var A = p.act || 1e4, N = A * p.time, Om = omega(p.dist, D);
    function gauss(E0, area) {    // 빈 적분
      if (area <= 0) return;
      var sg = D.fwhm(E0) / 2.3548, lo = Math.max(0, Math.floor((E0 - 5 * sg) / bw)), hi = Math.min(nb - 1, Math.ceil((E0 + 5 * sg) / bw));
      for (var i = lo; i <= hi; i++) {
        var a = (i * bw - E0) / (sg * Math.SQRT2), b = ((i + 1) * bw - E0) / (sg * Math.SQRT2);
        mu[i] += area * 0.5 * (erf(b) - erf(a));
      }
    }
    function smear(fn, Elo, Ehi, area) {   // 연속 분포 fn(E)(상대값)를 넓이 area 로, 분해능으로 흐리게
      if (area <= 0 || Ehi <= Elo) return;
      var step = Math.min(bw, D.fwhm(Math.max(Elo, 20)) / 4), n = Math.max(20, Math.ceil((Ehi - Elo) / step)), h = (Ehi - Elo) / n, w = [], tot = 0, k;
      for (k = 0; k < n; k++) { var v = fn(Elo + (k + 0.5) * h); w.push(v); tot += v; }
      if (tot <= 0) return;
      for (k = 0; k < n; k++) if (w[k] > 0) gauss(Elo + (k + 0.5) * h, area * w[k] / tot);
    }
    function photon(E, y, nm) {    // 한 감마선이 만드는 응답
      var n = N * y * Om * epsInt(E, D), pf = D.pf(E), kp = kappa(E, D), ec = edge(E);
      var nPk = n * pf, nSE = n * kp * D.s1, nDE = n * kp * D.s2, nC = Math.max(0, n - nPk - nSE - nDE);
      gauss(E, nPk); feats.push({ E: E, n: nm || '광전 봉우리', k: 'pk' });
      smear(function (T) { return knT(T, E); }, 0.5, ec, nC * (1 - D.ms));
      smear(function () { return 1; }, ec, E * 0.985, nC * D.ms);
      feats.push({ E: ec, n: '콤프턴 끝 (' + E.toFixed(0) + ' keV 선)', k: 'ce' });
      if (kp > 0) { gauss(E - ME, nSE); gauss(E - 2 * ME, nDE); feats.push({ E: E - ME, n: '단일 탈출 봉우리', k: 'se' }); feats.push({ E: E - 2 * ME, n: '이중 탈출 봉우리', k: 'de' }); }
      // 되튐(후방) 산란: 주변 물질에서 θ = 140°~180° 로 흩어진 광자, 클라인–니시나 가중
      var fb = Om * (p.shield ? 0.12 : 0.03), e = E / ME;
      var nb_ = N * y * fb;
      smear(function (Ep) {
        var c = 1 - (E / Ep - 1) / e;   // cosθ
        if (c > Math.cos(140 * Math.PI / 180) || c < -1) return 0;
        var r = Ep / E, dsdo = r * r * (r + 1 / r - (1 - c * c));
        var dcdE = E / (e * Ep * Ep);    // |dcosθ/dE'|
        return dsdo * dcdE;
      }, E / (1 + 2 * e), E / (1 + e * (1 - Math.cos(140 * Math.PI / 180))), nb_ * epsInt(E / (1 + 2 * e), D) * D.pf(E / (1 + 2 * e)));
      feats.push({ E: E / (1 + 2 * e), n: '되튐 산란 봉우리', k: 'bs' });
    }
    S.gam.forEach(function (g) { photon(g.E, g.y); });
    if (S.ann) photon(ME, S.ann, '소멸 봉우리 (511 keV)');
    (S.xr || []).forEach(function (x) { gauss(x.E, N * x.y * Om * epsInt(x.E, D) * 0.5); /* 창·덮개 흡수로 절반쯤 */ });
    if (S.xr) feats.push({ E: 32.1, n: 'Ba K X선', k: 'xr' });
    // 합 봉우리
    function fe(E) { return Om * epsInt(E, D) * D.pf(E); }
    if (S.sum) S.sum.forEach(function (s) {
      var E1 = S.gam[s[0]].E, E2 = S.gam[s[1]].E;
      gauss(E1 + E2, N * S.gam[s[0]].y * S.gam[s[1]].y * s[2] * fe(E1) * fe(E2)); feats.push({ E: E1 + E2, n: '합 봉우리', k: 'sum' });
    });
    if (S.ann) { var Eg = S.gam[0].E; gauss(Eg + ME, N * S.betaPlus * 2 * fe(Eg) * fe(ME)); feats.push({ E: Eg + ME, n: '합 봉우리 (1275 + 511)', k: 'sum' }); }
    // 납 차폐: 납 K X선
    if (p.shield) {
      var ntot = 0; S.gam.forEach(function (g) { ntot += g.y; }); if (S.ann) ntot += S.ann;
      gauss(74.2, N * ntot * Om * 0.02 * 0.8); gauss(84.9, N * ntot * Om * 0.02 * 0.2); feats.push({ E: 75, n: '납 K X선', k: 'pb' });
    }
    // 주변 바탕(⁴⁰K 1461 keV 포함). 차폐하면 1/10
    var bf = (p.shield ? 0.1 : 1) * p.time;
    smear(function (E) { return Math.exp(-E / 250); }, 20, S.emax, 6 * bf * (D.r / 3.8) * (D.r / 3.8));
    if (S.emax > 1461) { gauss(1460.8, 0.15 * bf * (D.r / 3.8) * (D.r / 3.8)); feats.push({ E: 1460.8, n: '바탕의 ⁴⁰K', k: 'bg' }); }
    // 아래 문턱(약 15 keV) 아래는 버림
    for (var i = 0; i < nb && i * bw < 15; i++) mu[i] = 0;
    feats.forEach(function (f) { f.fwhm = D.fwhm(Math.max(f.E, 20)); });
    feats = feats.filter(function (f) { return f.E > 15 && f.E < S.emax; });
    return { mu: mu, bw: bw, nb: nb, emax: S.emax, feats: feats, omega: Om };
  }
  var GS = { model: model, edge: edge, DET: DET, SOURCES: SOURCES };
  if (typeof module !== 'undefined') module.exports = GS;
  if (typeof Sims === 'undefined') return;

  function poisson(l) {
    if (l <= 0) return 0;
    if (l < 30) { var L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
    var u = 1 - Math.random(), v = Math.random();
    return Math.max(0, Math.round(l + Math.sqrt(l) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)));
  }

  Sims.register('mj-gamma-spectrometer', {
    title: '감마 분광기 — 선원과 검출기를 바꾸며 스펙트럼 읽기',
    caption: '선원과 검출기를 고르면 펄스 높이 스펙트럼(세로축 로그)이 계수 시간 동안 쌓인다. 그래프 위에 커서를 올리거나 눌러 가까운 구조의 이름과 에너지, 그 에너지의 반치폭을 읽어 보자. NaI 와 HPGe 에서 같은 선의 봉우리 너비, 광전 봉우리와 콤프턴 연속의 비를 비교하고, 선원을 검출기에 가까이 두면 합 봉우리가, 납 차폐를 켜면 되튐 산란 봉우리와 납 K X선이 커지는 것을 확인하자. '
      + '콤프턴 연속은 클라인–니시나 식으로 계산했지만 광전 비율·쌍생성 몫·탈출 비율·바탕은 검출기 크기를 흉내 낸 개략 모형이고, 활동도 10 kBq 점 선원을 검출기 축 위에 둔 경우이다.',
    init: function (api) {
      var st = { src: 'cs', det: 'nai', time: 300, dist: 10, shield: false };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.52; }, label: '펄스 높이 스펙트럼' });
      var ctx = cv.ctx;
      var rS = api.readout('선원·검출기 '), rC = api.readout('커서 '), rF = api.readout('가까운 구조 '), rN = api.readout('잰 시간·총 계수 ');
      var g1 = api.group(), g2 = api.group(), bS = [], bD = [];
      [['cs', '¹³⁷Cs'], ['co', '⁶⁰Co'], ['na', '²²Na']].forEach(function (q, i) {
        bS.push(api.button(q[1], function () { st.src = q[0]; bS.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); restart(); }, { toggle: true, pressed: i === 0, parent: g1 }));
      });
      [['nai', 'NaI(Tl) 7.6 cm'], ['ge', 'HPGe']].forEach(function (q, i) {
        bD.push(api.button(q[1], function () { st.det = q[0]; bD.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); restart(); }, { toggle: true, pressed: i === 0, parent: g2 }));
      });
      var bSh = api.button('납 차폐 켜기', function (b) { st.shield = !st.shield; b.setAttribute('aria-pressed', st.shield ? 'true' : 'false'); b.textContent = st.shield ? '납 차폐 끄기' : '납 차폐 켜기'; restart(); }, { toggle: true, parent: g2 });
      api.slider({ id: 'mj-gamma-spectrometer-t', label: '계수 시간 (로그 눈금)', min: 1, max: 4, step: 0.01, value: Math.log10(st.time), format: function (v) { var t = Math.pow(10, v); return t < 100 ? t.toFixed(0) + ' s' : t < 1000 ? (t / 60).toFixed(1) + ' 분' : (t / 60).toFixed(0) + ' 분'; }, onInput: function (v) { st.time = Math.pow(10, v); restart(); } });
      api.slider({ id: 'mj-gamma-spectrometer-d', label: '선원 거리', min: 1, max: 30, step: 0.5, value: st.dist, format: function (v) { return v.toFixed(1) + ' cm'; }, onInput: function (v) { st.dist = v; restart(); } });
      api.button('다시 재기', function () { restart(); }, { primary: true });

      var M = null, cnt = null, frac = 0, cursorE = null;
      function restart() {
        M = model({ src: st.src, det: st.det, time: st.time, dist: st.dist, shield: st.shield });
        cnt = new Float64Array(M.nb); frac = 0;
        rS.set(SOURCES[st.src].label + ' · ' + DET[st.det].label + (st.shield ? ' · 납 차폐' : ''));
        if (api.reduced) { step(1); } else { loop.play(); }
        draw();
      }
      function step(df) {
        df = Math.min(df, 1 - frac); if (df <= 0) return;
        for (var i = 0; i < M.nb; i++) cnt[i] += poisson(M.mu[i] * df);
        frac += df;
      }
      var loop = api.loop(function (dt) {
        if (!M) return;
        step(dt / 2.5); draw();
        if (frac >= 1 - 1e-9) loop.pause();
      });

      function layout() {
        var w = cv.w, h = cv.h, narrow = w < 560;
        return { L: narrow ? 46 : 58, R: w - 12, T: 16, B: h - (narrow ? 40 : 42), narrow: narrow };
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, g = layout();
        ctx.clearRect(0, 0, w, h);
        if (!M) return;
        var tot = 0, mx = 1, i;
        for (i = 0; i < M.nb; i++) { tot += cnt[i]; }
        for (i = 0; i < M.nb; i++) if (M.mu[i] > mx) mx = M.mu[i];
        var ytop = Math.ceil(Math.log10(mx * 1.5)); if (ytop < 2) ytop = 2;
        function X(E) { return g.L + (E / M.emax) * (g.R - g.L); }
        function Y(c) { var v = Math.log10(Math.max(c, 0.5)); return g.B - (v - Math.log10(0.5)) / (ytop - Math.log10(0.5)) * (g.B - g.T); }
        ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
        // 격자와 눈금
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        for (var k = 0; k <= ytop; k++) {
          var y = Y(Math.pow(10, k)); ctx.beginPath(); ctx.moveTo(g.L, y); ctx.lineTo(g.R, y); ctx.stroke();
          ctx.fillText(k === 0 ? '1' : k === 1 ? '10' : '10' + sup(k), g.L - 5, y + 4);
        }
        var dE = M.emax <= 800 ? 100 : M.emax <= 2000 ? 250 : 500;
        ctx.textAlign = 'center';
        for (var E = 0; E <= M.emax + 1e-6; E += dE) { var x = X(E); ctx.beginPath(); ctx.moveTo(x, g.B); ctx.lineTo(x, g.B + 4); ctx.strokeStyle = T.figInk; ctx.stroke(); if (!(g.narrow && (E / dE) % 2)) ctx.fillText(String(E), x, g.B + 16); }
        ctx.fillStyle = T.figInk; ctx.fillText('에너지 (keV)', (g.L + g.R) / 2, h - 6);
        ctx.save(); ctx.translate(12, (g.T + g.B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('계수 / 칸 (' + M.bw + ' keV)', 0, 0); ctx.restore();
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(g.L, g.T); ctx.lineTo(g.L, g.B); ctx.lineTo(g.R, g.B); ctx.stroke();
        // 스펙트럼: 화소 열마다 최댓값(좁은 봉우리도 보이게)
        var px = Math.max(1, Math.floor(g.R - g.L)), col = new Float64Array(px);
        for (var c = 0; c < px; c++) {   // 이 열이 덮는 에너지 구간의 모든 칸 가운데 최댓값
          var i0 = Math.floor(c / px * M.emax / M.bw), i1 = Math.min(M.nb - 1, Math.floor((c + 1) / px * M.emax / M.bw));
          for (i = i0; i <= i1; i++) if (cnt[i] > col[c]) col[c] = cnt[i];
        }
        ctx.beginPath(); ctx.moveTo(g.L, g.B);
        for (i = 0; i < px; i++) { ctx.lineTo(g.L + i, Y(col[i])); ctx.lineTo(g.L + i + 1, Y(col[i])); }
        ctx.lineTo(g.R, g.B); ctx.closePath();
        ctx.fillStyle = T.figSoftBlue; ctx.fill();
        ctx.beginPath();
        for (i = 0; i < px; i++) { var yy = Y(col[i]); if (i === 0) ctx.moveTo(g.L, yy); ctx.lineTo(g.L + i + 1, yy); }
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.stroke(); ctx.lineWidth = 1;
        // 커서와 가까운 구조
        if (cursorE != null) {
          var cx = X(cursorE), best = null, bd = 1e9;
          M.feats.forEach(function (f) { var d = Math.abs(X(f.E) - cx); var lim = Math.max(12, Math.abs(X(f.E + f.fwhm) - X(f.E))); if (d < lim && d < bd) { bd = d; best = f; } });
          ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(cx, g.T); ctx.lineTo(cx, g.B); ctx.stroke(); ctx.setLineDash([]);
          rC.set(cursorE.toFixed(M.bw < 1 ? 1 : 0) + ' keV');
          if (best) {
            var bx = X(best.E);
            ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, g.T + 18); ctx.lineTo(bx, g.B); ctx.stroke(); ctx.lineWidth = 1;
            var lab = best.n + ' ' + best.E.toFixed(best.E < 100 ? 1 : 0) + ' keV';
            ctx.font = '13px ' + T.fontBody; var tw = ctx.measureText(lab).width;
            var lx = Math.min(Math.max(bx - tw / 2, g.L + 2), g.R - tw - 2);
            ctx.fillStyle = T.figPaper; ctx.fillRect(lx - 3, g.T, tw + 6, 17);
            ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText(lab, lx, g.T + 13);
            rF.set(best.n + ' — ' + best.E.toFixed(1) + ' keV, 이 에너지의 반치폭 ' + (best.fwhm < 10 ? best.fwhm.toFixed(1) : best.fwhm.toFixed(0)) + ' keV');
          } else rF.set('— (봉우리·끝 근처로 커서를 옮겨 보자)');
        } else { rC.set('그래프 위에 올리거나 눌러 보자'); rF.set('–'); }
        rN.set((st.time * frac).toFixed(0) + ' s / ' + st.time.toFixed(0) + ' s · ' + Math.round(tot).toLocaleString('ko-KR') + ' 개');
      }
      function sup(k) { return String(k).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
      function setCursor(ev) {
        var r = cv.canvas.getBoundingClientRect(), g = layout(), x = ev.clientX - r.left;
        if (!M || x < g.L || x > g.R) { cursorE = null; } else cursorE = (x - g.L) / (g.R - g.L) * M.emax;
        draw();
      }
      cv.canvas.addEventListener('pointermove', setCursor);
      cv.canvas.addEventListener('pointerdown', setCursor);
      cv.canvas.addEventListener('pointerleave', function () { cursorE = null; draw(); });
      api.onResize(draw);
      restart();
    },
  });
})();
