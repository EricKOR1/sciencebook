/* 면역학 5 ④: 가슴샘 선택 친화도 창 실험대 — 신호 세기 분포와 두 문턱으로 방치·양성 선택·결실의 몫과 자기 반응성 유출을 본다 */
Sims.register('mj-thymic-selection-window', {
  title: '가슴샘 선택 친화도 창 실험대 — 두 문턱이 내보낼 레퍼토리를 정한다',
  caption: '가슴샘 세포가 자기 펩타이드–MHC 에서 받는 신호 세기의 로그값이 평균 μ, 표준 편차 σ 인 정규 분포를 따른다고 두고, 양성 선택 문턱 θ₁ 과 결실 문턱 θ₂ 를 움직여 본다. 왼쪽 위에서 세 구역(방치·양성 선택·결실)의 몫이, 오른쪽 위에서 저장량–흐름 상자가 바로 바뀐다. 왼쪽 아래는 실제로 내보낸 세포를 자기 반응성으로 늘어놓은 것이고, 그 가운데 결실 문턱을 넘고도 빠져나간 몫이 ‘자기 반응성 유출’ 이다. 자기 항원 제시량 배수 f 를 바꾸면 신호의 로그값이 log₂f 만큼 커진다고 보아 표준화 문턱이 z′ = z − k·log₂f 로 움직이고(k = 0.5), 동시에 속질 상피 세포와의 만남 확률이 1 − (1 − 0.02f)¹⁵⁰ 으로 바뀐다. ‘제시량 0.1 배(AIRE 결손 쪽)’ 를 누르면 f 가 0.1 배가 되어 두 문턱이 함께 올라간다 — 결실이 거의 사라지는 대신 창도 좁아져 하루 출가 수 자체가 줄고, 내보낸 세포 가운데 θ₂ 를 넘고도 빠져나간 몫(유출 지표)의 비율은 커진다. 피질의 양성 선택은 그대로 두고 속질의 결실만 약해지는 두 구획 해석에서라야 ‘제시량이 줄면 출가 수가 는다’ 가 된다. ‘기록’ 을 누를 때마다 오른쪽 아래에 그때의 결실 비율과 유출 지표가 로그 눈금으로 찍힌다(처음에는 빈 그래프). 두 문턱이 고정된 물리 상수가 아니라는 점, 제시량과 신호 세기의 관계(k)와 만남의 확률(0.02f·150 회)이 설명을 위해 고른 간단한 모형값이라는 점에 주의한다.',
  init: function (api) {
    var st = { mu: 0, sg: 1, th1: 1.1, th2: 2.5, lf: 0, jin: 3.0e7, tau: 2.5 };
    var K = 0.5, Q0 = 0.02, NCON = 150;
    var recs = [];

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.45 : 0.64; },
      label: '신호 세기 분포와 세 구역, 가슴샘의 저장량-흐름 상자, 내보낸 레퍼토리의 자기 반응성 분포, 제시량에 따른 결실과 유출의 기록',
    });
    var ctx = cv.ctx;

    var rFrac = api.readout('방치 / 양성 선택 / 결실: ');
    var rFlow = api.readout('하루 출가: ');
    var rLeak = api.readout('자기 반응성 유출 지표: ');

    var g0 = api.group();
    api.button('제시량 0.1 배(AIRE 결손 쪽)', function () { sF.set(-1); }, { parent: g0, primary: true });
    api.button('제시량 되돌리기(1배)', function () { sF.set(0); }, { parent: g0 });
    api.button('기록', function () { record(); }, { parent: g0 });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g0 });

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-thymic-selection-window-mu', label: '분포의 평균 \u03bc', min: -1, max: 1, step: 0.05, value: st.mu,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.mu = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-thymic-selection-window-sg', label: '표준 편차 \u03c3', min: 0.5, max: 2, step: 0.05, value: st.sg,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sg = v; draw(); } });
    var g2 = api.group();
    var sT1 = api.slider({ parent: g2, id: 'mj-thymic-selection-window-t1', label: '양성 선택 문턱 \u03b8\u2081', min: 0, max: 3, step: 0.05, value: st.th1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.th1 = v; if (st.th2 < v + 0.2) sT2.set(Math.min(3.6, v + 0.2)); draw(); } });
    var sT2 = api.slider({ parent: g2, id: 'mj-thymic-selection-window-t2', label: '결실 문턱 \u03b8\u2082', min: 0.2, max: 3.6, step: 0.05, value: st.th2,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.th2 = v; if (v < st.th1 + 0.2) sT1.set(Math.max(0, v - 0.2)); draw(); } });
    var g3 = api.group();
    var sF = api.slider({ parent: g3, id: 'mj-thymic-selection-window-f', label: '자기 항원 제시량 배수 f', min: -1, max: 1, step: 0.02, value: st.lf,
      format: function (v) { return fmtF(Math.pow(10, v)); }, onInput: function (v) { st.lf = v; draw(); } });
    api.slider({ parent: g3, id: 'mj-thymic-selection-window-jin', label: '하루 생성 수', min: Math.log10(3e6), max: Math.log10(1e8), step: 0.02, value: Math.log10(st.jin),
      format: function (v) { return sci(Math.pow(10, v), 1) + ' 개/일'; }, onInput: function (v) { st.jin = Math.pow(10, v); draw(); } });
    api.slider({ parent: g3, id: 'mj-thymic-selection-window-tau', label: '평균 체류 시간', min: 0.5, max: 8, step: 0.1, value: st.tau,
      format: function (v) { return v.toFixed(1) + ' 일'; }, onInput: function (v) { st.tau = v; draw(); } });

    /* ── 수학 ── */
    function erf(x) {
      var s = x < 0 ? -1 : 1; x = Math.abs(x);
      var t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return s * y;
    }
    function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
    function pdf(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }

    function model() {
      var f = Math.pow(10, st.lf);
      var shift = K * Math.log(f) / Math.LN2;
      var z1 = (st.th1 - st.mu) / st.sg - shift;
      var z2 = (st.th2 - st.mu) / st.sg - shift;
      var q = Math.min(0.999, Q0 * f);
      var meet = 1 - Math.pow(1 - q, NCON);
      var pNeg = Phi(z1), pWin = Phi(z2) - Phi(z1), pAbove = 1 - Phi(z2);
      var pDel = pAbove * meet, pLeak = pAbove * (1 - meet);
      var pOut = pWin + pLeak;
      return { f: f, shift: shift, z1: z1, z2: z2, meet: meet, pNeg: pNeg, pWin: pWin, pAbove: pAbove,
        pDel: pDel, pLeak: pLeak, pOut: pOut, leakIdx: pOut > 0 ? pLeak / pOut : 0,
        N: st.jin * st.tau, Jout: st.jin * pOut, Jdeath: st.jin * (1 - pOut) };
    }

    function record() {
      var m = model();
      recs.push({ f: m.f, del: m.pDel, leak: m.leakIdx });
      if (recs.length > 40) recs.shift();
      draw();
    }

    /* ── 숫자 꼴 ── */
    function sci(v, nd) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(v));
      var m = v / Math.pow(10, e);
      var ms = m.toFixed(nd == null ? 1 : nd).replace(/\.0$/, '');
      return (ms === '1' ? '10' : ms + '\u00d710') + sup(e);
    }
    function sup(e) {
      var map = { '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
      return String(e).split('').map(function (c) { return map[c]; }).join('');
    }
    function pct(v, nd) { return (100 * v).toFixed(nd == null ? 1 : nd) + ' %'; }
    function fmtF(f) { return (f < 1 ? f.toFixed(2) : f.toFixed(f < 10 ? 1 : 0)) + ' 배'; }

    /* ── 그리기 ── */
    function layout(w, h) {
      var pad = 6;
      if (w < 560) {
        var hh = (h - pad * 3) / 4;
        return [[pad, pad, w - 2 * pad, hh], [pad, pad + hh, w - 2 * pad, hh],
          [pad, pad + 2 * hh, w - 2 * pad, hh], [pad, pad + 3 * hh, w - 2 * pad, hh]];
      }
      var cw = (w - pad * 2) / 2, ch = (h - pad * 2) / 2;
      return [[pad, pad, cw, ch], [pad + cw, pad, cw, ch], [pad, pad + ch, cw, ch], [pad + cw, pad + ch, cw, ch]];
    }

    function draw() {
      var T = api.tokens();
      var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      ctx.textBaseline = 'alphabetic';
      var m = model();
      var P = layout(w, h);
      panelDist(T, P[0], m);
      panelFlow(T, P[1], m);
      panelExport(T, P[2], m);
      panelRecord(T, P[3], m);
      rFrac.set(pct(m.pNeg) + ' / ' + pct(m.pWin) + ' / ' + pct(m.pDel, 2));
      rFlow.set(sci(m.Jout) + ' 개/일 (생존율 ' + pct(m.pOut) + ')');
      rLeak.set(pct(m.leakIdx, 2) + ' \u2014 \u03b8\u2082 를 넘고도 나간 몫');
    }

    function title(T, r, s) {
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText(s, r[0] + 8, r[1] + 16);
      ctx.font = '12px ' + T.fontBody;
    }

    function panelDist(T, r, m) {
      title(T, r, '\u2460 신호 세기 분포와 두 문턱');
      var x0 = r[0] + 34, y0 = r[1] + 28, pw = r[2] - 50, ph = r[3] - 72;
      var t1 = st.mu + st.sg * m.z1, t2 = st.mu + st.sg * m.z2;
      var lo = Math.min(st.mu - 3.4 * st.sg, t1 - 0.4 * st.sg);
      var hi = Math.max(st.mu + 3.8 * st.sg, t2 + 0.4 * st.sg);
      var X = function (v) { return x0 + pw * (v - lo) / (hi - lo); };
      var Y = function (v) { return y0 + ph - ph * v / 0.44; };
      // 세 구역
      var segs = [[lo, t1, T.figSoftBlue], [t1, t2, T.figSoftGreen], [t2, hi, T.figSoftRed]];
      for (var i = 0; i < segs.length; i++) {
        ctx.fillStyle = segs[i][2]; ctx.globalAlpha = 0.75; ctx.beginPath();
        ctx.moveTo(X(segs[i][0]), Y(0));
        for (var v = segs[i][0]; v <= segs[i][1] + 1e-9; v += (hi - lo) / 400) {
          ctx.lineTo(X(v), Y(pdf((v - st.mu) / st.sg)));
        }
        ctx.lineTo(X(segs[i][1]), Y(pdf((segs[i][1] - st.mu) / st.sg)));
        ctx.lineTo(X(segs[i][1]), Y(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      // 곡선
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k <= 300; k++) {
        var vv = lo + (hi - lo) * k / 300;
        var yy = Y(pdf((vv - st.mu) / st.sg));
        if (k === 0) ctx.moveTo(X(vv), yy); else ctx.lineTo(X(vv), yy);
      }
      ctx.stroke();
      // 축
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, Y(0)); ctx.lineTo(x0 + pw, Y(0)); ctx.stroke();
      // 문턱
      ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4;
      [[t1, '\u03b8\u2081'], [t2, '\u03b8\u2082']].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(X(p[0]), Y(0)); ctx.lineTo(X(p[0]), Y(0.42)); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(p[1], X(p[0]), Y(0.42) - 4);
      });
      ctx.setLineDash([]);
      // 이름표
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('방치 ' + pct(m.pNeg, 1) + '  \u00b7  창 안 ' + pct(m.pWin, 1) + '  \u00b7  \u03b8\u2082 초과 ' + pct(m.pAbove, 2),
        x0 + pw / 2, Y(0) + 16);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('신호 세기(로그값, 임의 단위)', x0 + pw / 2, r[1] + r[3] - 8);
      ctx.save(); ctx.translate(r[0] + 14, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('상대 빈도', 0, 0); ctx.restore();
    }

    function arrow(T, x1, y1, x2, y2, col, lw) {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      var a = Math.atan2(y2 - y1, x2 - x1), hd = 8 + lw;
      ctx.moveTo(x1, y1); ctx.lineTo(x2 - hd * Math.cos(a), y2 - hd * Math.sin(a)); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hd * Math.cos(a) + hd * 0.5 * Math.sin(a), y2 - hd * Math.sin(a) - hd * 0.5 * Math.cos(a));
      ctx.lineTo(x2 - hd * Math.cos(a) - hd * 0.5 * Math.sin(a), y2 - hd * Math.sin(a) + hd * 0.5 * Math.cos(a));
      ctx.closePath(); ctx.fill();
    }

    function panelFlow(T, r, m) {
      title(T, r, '\u2461 가슴샘의 저장량\u2013흐름');
      var cxm = r[0] + r[2] / 2, cym = r[1] + r[3] * 0.42;
      var bw = Math.min(150, r[2] * 0.42), bh = 54;
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.rect(cxm - bw / 2, cym - bh / 2, bw, bh); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('가슴샘 세포', cxm, cym - 6);
      ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('N = ' + sci(m.N) + ' 개', cxm, cym + 12);
      ctx.font = '12px ' + T.fontBody;
      arrow(T, cxm - bw / 2 - 58, cym, cxm - bw / 2 - 4, cym, T.figGreen, 4);
      arrow(T, cxm + bw / 2 + 4, cym, cxm + bw / 2 + 58, cym, T.figTeal, 2.4);
      arrow(T, cxm, cym + bh / 2 + 4, cxm, cym + bh / 2 + 40, T.figRed, 4);
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'center';
      ctx.fillText('생성', cxm - bw / 2 - 31, cym - 10);
      ctx.fillText(sci(st.jin) + '/일', cxm - bw / 2 - 31, cym + 22);
      ctx.fillStyle = T.figTeal;
      ctx.fillText('출가', cxm + bw / 2 + 31, cym - 10);
      ctx.fillText(sci(m.Jout) + '/일', cxm + bw / 2 + 31, cym + 22);
      ctx.fillStyle = T.figRed;
      ctx.textAlign = 'right';
      ctx.fillText('가슴샘 내 사망 ' + sci(m.Jdeath) + '/일', cxm - 12, cym + bh / 2 + 30);
      ctx.textAlign = 'center';
      ctx.fillStyle = T.figMuted;
      ctx.fillText('\u03c4 = N / 생성 = ' + st.tau.toFixed(1) + ' 일', cxm, r[1] + r[3] - 26);
      ctx.fillText('생존율 = 출가 / 생성 = ' + pct(m.pOut), cxm, r[1] + r[3] - 10);
    }

    function panelExport(T, r, m) {
      title(T, r, '\u2462 내보낸 세포의 자기 반응성');
      var x0 = r[0] + 34, y0 = r[1] + 28, pw = r[2] - 50, ph = r[3] - 62;
      var lo = -3.2, hi = 4.2, nb = 30, bw = (hi - lo) / nb;
      var X = function (v) { return x0 + pw * (v - lo) / (hi - lo); };
      var top = pdf(0) * bw * 1.08;
      var Y = function (v) { return y0 + ph - ph * v / top; };
      for (var i = 0; i < nb; i++) {
        var zc = lo + bw * (i + 0.5);
        var dens = pdf(zc) * bw;
        var keep = 0, col = T.figSoftGreen;
        if (zc >= m.z1 && zc <= m.z2) { keep = 1; col = T.figSoftGreen; }
        else if (zc > m.z2) { keep = 1 - m.meet; col = T.figSoftRed; }
        if (keep <= 0) continue;
        ctx.fillStyle = col; ctx.strokeStyle = (zc > m.z2 ? T.figRed : T.figGreen); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.rect(X(zc - bw / 2) + 0.5, Y(dens * keep), Math.max(1, pw / nb - 1), Y(0) - Y(dens * keep));
        ctx.fill(); ctx.stroke();
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, Y(0)); ctx.lineTo(x0 + pw, Y(0)); ctx.stroke();
      ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(X(m.z2), Y(0)); ctx.lineTo(X(m.z2), y0); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('\u03b8\u2082', X(m.z2), y0 - 2);
      ctx.fillStyle = T.figRed;
      ctx.textAlign = 'right'; ctx.fillText('유출 ' + pct(m.leakIdx, 2), x0 + pw, Y(0) - 16);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('자기 반응성(표준 편차 단위)', x0 + pw / 2, r[1] + r[3] - 8);
      ctx.save(); ctx.translate(r[0] + 14, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('내보낸 몫', 0, 0); ctx.restore();
    }

    function panelRecord(T, r, m) {
      title(T, r, '\u2463 제시량에 따른 결실과 유출(기록)');
      var x0 = r[0] + 50, y0 = r[1] + 28, pw = r[2] - 66, ph = r[3] - 78;
      var X = function (f) { return x0 + pw * (Math.log10(f) + 1) / 2; };
      var Y = function (p) { return y0 + ph - ph * (Math.log10(Math.max(1e-4, Math.min(1, p))) + 4) / 4; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(x0, y0, pw, ph);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0.1, 0.3, 1, 3, 10].forEach(function (f) {
        ctx.beginPath(); ctx.moveTo(X(f), y0 + ph); ctx.lineTo(X(f), y0 + ph + 4); ctx.stroke();
        ctx.fillText(f < 1 ? String(f) : String(f), X(f), y0 + ph + 16);
      });
      ctx.textAlign = 'right';
      [1e-4, 1e-3, 1e-2, 0.1, 1].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(x0 - 4, Y(p)); ctx.lineTo(x0, Y(p)); ctx.stroke();
        ctx.fillText((100 * p).toFixed(100 * p < 1 ? 2 : 0), x0 - 6, Y(p) + 4);
      });
      ctx.textAlign = 'center';
      ctx.fillText('자기 항원 제시량 배수 f', x0 + pw / 2, r[1] + r[3] - 8);
      ctx.save(); ctx.translate(r[0] + 12, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('비율 (%, 로그 눈금)', 0, 0); ctx.restore();
      if (!recs.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('\u2018기록\u2019 을 누르면 점이 찍힌다', x0 + pw / 2, y0 + ph / 2);
      }
      recs.forEach(function (p) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(p.f), Y(p.del), 4, 0, 2 * Math.PI); ctx.fill();
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8; ctx.beginPath();
        ctx.arc(X(p.f), Y(p.leak), 4.4, 0, 2 * Math.PI); ctx.stroke();
      });
      // 범례
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x0 + 12, y0 + 12, 4, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('결실 비율', x0 + 22, y0 + 16);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x0 + 100, y0 + 12, 4.4, 0, 2 * Math.PI); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('유출 지표', x0 + 110, y0 + 16);
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
