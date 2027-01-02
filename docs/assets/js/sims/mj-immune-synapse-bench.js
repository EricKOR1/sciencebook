/* 면역학 6 ②: 면역 시냅스 신호 통합 실험대 — 2D 접촉면에서 CD45 배제와 속도론적 교정이 세 전사 인자의 판정으로 모이는 과정 */
Sims.register('mj-immune-synapse-bench', {
  title: '면역 시냅스 신호 통합 실험대 — 접촉면·CD45 배제·세 전사 인자의 판정',
  caption: '접촉면을 위에서 본 2D 모형이다. 리간드 하나가 신호가 되려면 N = 6 개의 느린 중간 단계를 차례로 거쳐야 하고, 중간에 떨어지면 변형이 지워진다 — 통과 확률은 원고의 식 (m/(m + k_erase))^N 이며 m 은 단계 진행 속도, k_erase 는 변형이 지워지는 속도다. 여기서는 k_erase = ρ/τ + β(1 − χ_eff) 로 두었다: ρ 는 인산 가수 분해 효소의 되돌림 세기(ρ = 1 이고 배제가 완전해 χ_eff = 1 이면 떨어지자마자 지워지는 원고의 경우가 되어 k_erase = k_off), χ_eff 는 실제로 이루어진 CD45 배제, β = 1 s⁻¹ 은 배제되지 않은 CD45 가 리간드와 무관하게 지우는 속도다. 보조 수용체 CD4 는 Lck 를 끌고 오므로 켜면 m = 1 s⁻¹, 끄면 m = 0.4 s⁻¹ 로 두었다. 액틴의 중심 방향 흐름을 끄면 덩어리가 가운데로 모이지 못해 χ_eff 가 설정값의 0.45 배로 떨어진다. 전체 신호는 원고의 ‘통과 확률 × 리간드 수’ 그대로 S = Nₐ·P(τₐ) + N_s·P(τ_w) 이고, 구동 세기는 u = S/(S + K), K = 20 이다. 세 전사 인자는 dA/dt = (g·u − A)/θ 로 따라 오르며 g 와 θ(2·6·12분)가 서로 달라 문턱 0.5 를 넘는 때가 다르다 — 셋이 모두 넘어야 ‘IL-2 켜짐’ 이 된다. N, β, K, g, θ 와 전사 인자의 1차 동역학은 설명을 위해 고른 간단한 모형값이며 측정값이 아니다. 되돌림을 약하게 하거나 CD45 배제를 늘리면 약한 리간드만으로도 판정이 켜지는 것을 같은 막대에서 확인할 수 있다.',
  init: function (api) {
    var D = { na: 80, ls: 4.3, ta: 8, tw: 0.3, rho: 0.9, chi: 0.8, cd4: true, actin: true };
    var st = { na: D.na, ls: D.ls, ta: D.ta, tw: D.tw, rho: D.rho, chi: D.chi,
      cd4: D.cd4, actin: D.actin };
    var NSTEP = 6, BETA = 1.0, KHALF = 20;
    var GAIN = [1.20, 0.95, 0.75], TAU = [2, 6, 12], THR = 0.5;
    var NAMES = ['NFAT', 'NF-\u03baB', 'AP-1'];
    var TMAX = 60;
    var A = [0, 0, 0], tnow = 0, trace = [], recs = [];

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.7 : 0.72; },
      label: '면역 시냅스 접촉면의 위에서 본 모습, 시간에 따른 구동 세기와 세 전사 인자, 활성화 판정 막대, CD45 배제에 따른 기록',
    });
    var ctx = cv.ctx;

    var rItam = api.readout('인산화 ITAM 수: ');
    var rShare = api.readout('약한 리간드가 낸 몫: ');
    var rCall = api.readout('판정: ');

    /* ── 씨앗 고정 난수로 배치를 정한다 ── */
    function mulberry(a) {
      return function () {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        var t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    var clus = [], cd45 = [], lfa = [];
    (function seed() {
      var rnd = mulberry(20261224);
      for (var i = 0; i < 34; i++) {
        clus.push({ a: rnd() * 6.283, r: 0.30 + 0.68 * rnd(), v: 0.035 + 0.05 * rnd(), s: 2 + rnd() * 2.6 });
      }
      for (var j = 0; j < 20; j++) cd45.push({ a: rnd() * 6.283, r: rnd(), w: 0.10 + 0.07 * rnd() });
      for (var k = 0; k < 22; k++) lfa.push({ a: 6.283 * k / 22 + 0.1 * rnd() });
    })();

    /* ── 조작 단추 ── */
    var g0 = api.group();
    var bRun = api.button('멈춤', function (b) {
      if (loop.playing) { loop.pause(); b.textContent = '이어가기'; b.setAttribute('aria-pressed', 'true'); }
      else { loop.play(); b.textContent = '멈춤'; b.setAttribute('aria-pressed', 'false'); }
    }, { parent: g0, toggle: true });
    api.button('처음부터 다시 재기', function () { reset(); }, { parent: g0, primary: true });
    var bCd4 = api.button('보조 수용체 CD4 결합', function (b) {
      st.cd4 = !st.cd4; b.setAttribute('aria-pressed', st.cd4 ? 'true' : 'false'); draw();
    }, { parent: g0, toggle: true, pressed: true });
    var bAct = api.button('액틴의 중심 방향 흐름', function (b) {
      st.actin = !st.actin; b.setAttribute('aria-pressed', st.actin ? 'true' : 'false'); draw();
    }, { parent: g0, toggle: true, pressed: true });

    var g1 = api.group();
    api.button('기록', function () { record(); }, { parent: g1 });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g1 });
    api.button('약한 리간드만 두기', function () { sNa.set(0); }, { parent: g1 });
    api.button('처음 설정으로', function () { restore(); }, { parent: g1 });

    var g2 = api.group();
    var sNa = api.slider({ parent: g2, id: 'mj-immune-synapse-bench-na', label: '맞는 펩타이드\u2013MHC 수 N\u2090',
      min: 0, max: 300, step: 1, value: st.na,
      format: function (v) { return v + ' 개'; }, onInput: function (v) { st.na = v; draw(); } });
    var sLs = api.slider({ parent: g2, id: 'mj-immune-synapse-bench-ns', label: '자기 펩타이드\u2013MHC 수 N\u209b',
      min: 3, max: 5, step: 0.02, value: st.ls,
      format: function (v) { return sci(Math.pow(10, v)) + ' 개'; }, onInput: function (v) { st.ls = v; draw(); } });
    var g3 = api.group();
    var sTa = api.slider({ parent: g3, id: 'mj-immune-synapse-bench-ta', label: '작용제의 머무는 시간 \u03c4\u2090',
      min: 0.5, max: 30, step: 0.1, value: st.ta,
      format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.ta = v; draw(); } });
    var sTw = api.slider({ parent: g3, id: 'mj-immune-synapse-bench-tw', label: '약한 리간드의 \u03c4_w',
      min: 0.1, max: 5, step: 0.05, value: st.tw,
      format: function (v) { return v.toFixed(2) + ' s'; }, onInput: function (v) { st.tw = v; draw(); } });
    var g4 = api.group();
    var sRho = api.slider({ parent: g4, id: 'mj-immune-synapse-bench-rho', label: '인산 가수 분해 효소의 되돌림 \u03c1',
      min: 0.05, max: 1, step: 0.01, value: st.rho,
      format: function (v) { return v.toFixed(2) + (v > 0.7 ? ' (강함)' : v < 0.3 ? ' (약함)' : ''); },
      onInput: function (v) { st.rho = v; draw(); } });
    var sChi = api.slider({ parent: g4, id: 'mj-immune-synapse-bench-chi', label: 'CD45 배제 정도 \u03c7',
      min: 0, max: 1, step: 0.01, value: st.chi,
      format: function (v) { return (100 * v).toFixed(0) + ' %'; }, onInput: function (v) { st.chi = v; draw(); } });

    /* ── 모형 ── */
    function model() {
      var m = st.cd4 ? 1.0 : 0.4;
      var chi = st.chi * (st.actin ? 1 : 0.45);
      var ns = Math.pow(10, st.ls);
      var pass = function (tau) {
        var ke = st.rho / tau + BETA * (1 - chi);
        return Math.pow(m / (m + ke), NSTEP);
      };
      var pa = pass(st.ta), pw = pass(st.tw);
      var sa = st.na * pa, sw = ns * pw, S = sa + sw;
      return { m: m, chi: chi, ns: ns, pa: pa, pw: pw, sa: sa, sw: sw, S: S,
        u: S / (S + KHALF), itam: 10 * S, share: S > 0 ? sw / S : 0 };
    }
    function levels(u) { return [GAIN[0] * u, GAIN[1] * u, GAIN[2] * u]; }

    function reset() { A = [0, 0, 0]; tnow = 0; trace = []; draw(); }
    function restore() {
      sNa.set(D.na); sLs.set(D.ls); sTa.set(D.ta); sTw.set(D.tw); sRho.set(D.rho); sChi.set(D.chi);
      st.cd4 = D.cd4; st.actin = D.actin;
      bCd4.setAttribute('aria-pressed', 'true'); bAct.setAttribute('aria-pressed', 'true');
      reset();
    }
    function record() {
      var m = model();
      recs.push({ chi: m.chi, a: A.slice() });
      if (recs.length > 30) recs.shift();
      draw();
    }

    /* ── 숫자 꼴 ── */
    function sup(e) {
      var mp = { '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074',
        5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
      return String(e).split('').map(function (c) { return mp[c]; }).join('');
    }
    function fmtP(p) {
      if (p >= 0.01) return p.toFixed(3);
      var e = Math.floor(Math.log10(p)), mm = p / Math.pow(10, e);
      return mm.toFixed(2) + '\u00d710' + sup(e);
    }
    function sci(v) {
      if (v < 1000) return v < 10 ? v.toFixed(1) : v.toFixed(0);
      var e = Math.floor(Math.log10(v)), mm = v / Math.pow(10, e);
      var s = mm.toFixed(1).replace(/\.0$/, '');
      return (s === '1' ? '10' : s + '\u00d710') + sup(e);
    }

    /* ── 그리기 ── */
    function layout(w, h) {
      var p = 6;
      if (w < 560) {
        var hh = (h - p * 2) / 4;
        return [[p, p, w - 2 * p, hh], [p, p + hh, w - 2 * p, hh],
          [p, p + 2 * hh, w - 2 * p, hh], [p, p + 3 * hh, w - 2 * p, hh]];
      }
      var cw = (w - p * 2) / 2, ch = (h - p * 2) / 2;
      return [[p, p, cw, ch], [p + cw, p, cw, ch], [p, p + ch, cw, ch], [p + cw, p + ch, cw, ch]];
    }
    function title(T, r, s) {
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText(s, r[0] + 8, r[1] + 16); ctx.font = '12px ' + T.fontBody;
    }

    function panelFace(T, r, m) {
      title(T, r, '\u2460 접촉면을 위에서 본 모습');
      var cx = r[0] + r[2] / 2, cy = r[1] + 26 + (r[3] - 66) / 2;
      var R = Math.min(r[2] * 0.42, (r[3] - 66) / 2);
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
      // CD45 가 없는 안쪽 구역
      if (m.chi > 0.01) {
        ctx.fillStyle = T.figSoftTeal; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(cx, cy, R * m.chi, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, R * m.chi, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      }
      // p-SMAC (LFA-1-ICAM-1) 고리
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4;
      for (var i = 0; i < lfa.length; i++) {
        var a = lfa[i].a, r1 = R * 0.80, r2 = R * 0.92;
        ctx.beginPath();
        ctx.moveTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a));
        ctx.lineTo(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a));
        ctx.stroke();
      }
      // CD45 막대: 배제된 바깥 고리에 놓인다
      for (var j = 0; j < cd45.length; j++) {
        var c = cd45[j];
        var rr = R * (m.chi + (1 - m.chi) * (0.08 + 0.88 * c.r));
        var aa = c.a, L = R * 0.17;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + rr * Math.cos(aa) - L * Math.sin(aa), cy + rr * Math.sin(aa) + L * Math.cos(aa));
        ctx.lineTo(cx + rr * Math.cos(aa) + L * Math.sin(aa), cy + rr * Math.sin(aa) - L * Math.cos(aa));
        ctx.stroke(); ctx.lineCap = 'butt';
      }
      // TCR 미세 덩어리
      var lit = 0;
      for (var k = 0; k < clus.length; k++) {
        var p = clus[k], rr2 = R * p.r;
        var on = p.r < m.chi - 0.02;
        if (on) lit++;
        ctx.fillStyle = on ? T.figGreen : T.figSoftGreen;
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx + rr2 * Math.cos(p.a), cy + rr2 * Math.sin(p.a), p.s, 0, 6.2832);
        ctx.fill(); ctx.stroke();
        if (on) {
          ctx.fillStyle = T.figAmber;
          ctx.beginPath();
          ctx.arc(cx + rr2 * Math.cos(p.a) + p.s + 2, cy + rr2 * Math.sin(p.a) - p.s - 1, 2.4, 0, 6.2832);
          ctx.fill();
        }
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillStyle = T.figInk;
      ctx.fillText('CD45 없는 구역 ' + (100 * m.chi).toFixed(0) + ' %  \u00b7  인산화 점이 켜진 덩어리 ' + lit + ' 개',
        cx, r[1] + r[3] - 20);
      ctx.fillStyle = T.figMuted;
      ctx.fillText(st.actin ? '액틴 흐름 켬 \u2014 덩어리가 가운데로 흐른다' : '액틴 흐름 끔 \u2014 덩어리가 제자리에 머문다',
        cx, r[1] + r[3] - 6);
      ctx.font = '12px ' + T.fontBody;
    }

    function panelTime(T, r, m) {
      title(T, r, '\u2461 구동 세기와 세 전사 인자');
      var x0 = r[0] + 40, y0 = r[1] + 28, pw = r[2] - 56, ph = r[3] - 62;
      var X = function (t) { return x0 + pw * t / TMAX; };
      var Y = function (v) { return y0 + ph - ph * v / 1.5; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      [0, 0.5, 1.0, 1.5].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + pw, Y(v)); ctx.stroke();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.strokeRect(x0, y0, pw, ph);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody;
      [0, 0.5, 1.0, 1.5].forEach(function (v) { ctx.fillText(v.toFixed(1), x0 - 5, Y(v) + 4); });
      ctx.textAlign = 'center';
      [0, 20, 40, 60].forEach(function (t) { ctx.fillText(String(t), X(t), y0 + ph + 14); });
      ctx.fillText('시간 (분)', x0 + pw / 2, r[1] + r[3] - 6);
      ctx.save(); ctx.translate(r[0] + 12, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('세기 (문턱 = 0.5)', 0, 0); ctx.restore();
      // 문턱
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, Y(THR)); ctx.lineTo(x0 + pw, Y(THR)); ctx.stroke();
      ctx.setLineDash([]);
      if (!trace.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('\u2018처음부터 다시 재기\u2019 를 누르면 기록이 쌓인다', x0 + pw / 2, y0 + ph / 2);
      }
      var cols = [T.figViolet, T.figBlue, T.figTeal];
      for (var s = 0; s < 3; s++) {
        ctx.strokeStyle = cols[s]; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i < trace.length; i++) {
          var px = X(trace[i].t), py = Y(trace[i].a[s]);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]); ctx.beginPath();
      for (var k = 0; k < trace.length; k++) {
        var qx = X(trace[k].t), qy = Y(trace[k].u);
        if (k === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // 범례
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = x0 + 6, ly = y0 + 12;
      for (var n = 0; n < 3; n++) {
        ctx.strokeStyle = cols[n]; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 14, ly - 4); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.fillText(NAMES[n], lx + 18, ly);
        lx += 24 + ctx.measureText(NAMES[n]).width;
      }
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 14, ly - 4); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.fillText('u', lx + 18, ly);
      ctx.font = '12px ' + T.fontBody;
    }

    function panelCall(T, r, m) {
      title(T, r, '\u2462 활성화 판정');
      var x0 = r[0] + 76, pw = r[2] - 104;
      var cols = [T.figViolet, T.figBlue, T.figTeal];
      var ok = true;
      for (var i = 0; i < 3; i++) {
        var y = r[1] + 42 + i * 30, v = Math.min(A[i], 1.5);
        if (A[i] < THR) ok = false;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
        ctx.fillText(NAMES[i], x0 - 8, y + 5);
        ctx.fillStyle = T.figLine; ctx.fillRect(x0, y - 8, pw, 16);
        ctx.fillStyle = cols[i]; ctx.fillRect(x0, y - 8, pw * v / 1.5, 16);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x0 + pw * THR / 1.5, y - 12); ctx.lineTo(x0 + pw * THR / 1.5, y + 12); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText(A[i].toFixed(2), x0 + pw + 6, y + 4);
      }
      ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('문턱 0.5', x0 + pw * THR / 1.5, r[1] + 30);
      var by = r[1] + r[3] - 34, bw = Math.min(230, r[2] - 40), bx = r[0] + (r[2] - bw) / 2;
      ctx.fillStyle = ok ? T.figSoftGreen : T.figSoftRed;
      ctx.strokeStyle = ok ? T.figGreen : T.figRed; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(bx, by - 14, bw, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(ok ? 'IL-2 켜짐 (셋 모두 문턱 넘음)' : 'IL-2 꺼짐 (문턱을 못 넘은 것이 있음)', bx + bw / 2, by + 5);
      ctx.font = '12px ' + T.fontBody;
    }

    function panelRec(T, r) {
      title(T, r, '\u2463 기록 \u2014 CD45 배제와 세 전사 인자');
      var x0 = r[0] + 40, y0 = r[1] + 28, pw = r[2] - 56, ph = r[3] - 56;
      var X = function (v) { return x0 + pw * v; };
      var Y = function (v) { return y0 + ph - ph * v / 1.5; };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x0, y0, pw, ph);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      [0.25, 0.5, 0.75].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + ph); ctx.stroke();
      });
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, Y(THR)); ctx.lineTo(x0 + pw, Y(THR)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (v) { ctx.fillText((100 * v).toFixed(0), X(v), y0 + ph + 14); });
      ctx.fillText('실제로 이루어진 CD45 배제 \u03c7 (%)', x0 + pw / 2, r[1] + r[3] - 6);
      ctx.textAlign = 'right';
      [0, 0.5, 1.0, 1.5].forEach(function (v) { ctx.fillText(v.toFixed(1), x0 - 5, Y(v) + 4); });
      if (!recs.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('\u2018기록\u2019 을 누르면 점이 찍힌다', x0 + pw / 2, y0 + ph / 2);
        ctx.font = '12px ' + T.fontBody;
        return;
      }
      var cols = [T.figViolet, T.figBlue, T.figTeal];
      recs.forEach(function (p) {
        for (var i = 0; i < 3; i++) {
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.arc(X(p.chi), Y(Math.min(p.a[i], 1.5)), 3.6, 0, 6.2832); ctx.fill();
        }
      });
      ctx.font = '12px ' + T.fontBody;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      var m = model(), P = layout(w, h);
      panelFace(T, P[0], m);
      panelTime(T, P[1], m);
      panelCall(T, P[2], m);
      panelRec(T, P[3]);
      rItam.set(sci(m.itam) + ' 개 (구동 세기 u = ' + m.u.toFixed(3) + ')');
      rShare.set((100 * m.share).toFixed(1) + ' % \u2014 통과 확률 ' + fmtP(m.pa) + ' 대 ' + fmtP(m.pw));
      rCall.set((A[0] >= THR && A[1] >= THR && A[2] >= THR) ? 'IL-2 켜짐' : 'IL-2 꺼짐');
    }

    var loop = api.loop(function (dt) {
      if (tnow >= TMAX) return;
      var m = model(), step = Math.min(dt, 0.05) * 4;  // 실제 1초 = 모형 4분
      var sub = 6, h = step / sub;
      for (var k = 0; k < sub; k++) {
        for (var i = 0; i < 3; i++) A[i] += h * (GAIN[i] * m.u - A[i]) / TAU[i];
        if (st.actin) {
          for (var j = 0; j < clus.length; j++) {
            var c = clus[j];
            c.r -= h * c.v * 0.5;
            if (c.r < 0.04) { c.r = 0.92 + 0.06 * ((j * 37 % 11) / 11); }
          }
        }
      }
      tnow = Math.min(TMAX, tnow + step);
      trace.push({ t: tnow, a: A.slice(), u: m.u });
      if (trace.length > 900) trace.shift();
      draw();
    });

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
