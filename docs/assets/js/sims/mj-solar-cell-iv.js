/* 고체물리학 6 반도체: 태양 전지의 전류–전압 곡선, 최대 전력점, 채움 인자, 효율과 띠틈의 줄다리기 */
(function () {
  var KB = 8.617333e-5, QE = 1.602176634e-19, H = 6.62607015e-34, C0 = 2.99792458e8, TS = 6000, PI4 = Math.pow(Math.PI, 4) / 15;
  function tail2(x) { var s = 0; for (var k = 1; k <= 60; k++) s += Math.exp(-k * x) * (x * x / k + 2 * x / (k * k) + 2 / (k * k * k)); return s; }
  function tail3(x) { var s = 0; for (var k = 1; k <= 60; k++) s += Math.exp(-k * x) * (x * x * x / k + 3 * x * x / (k * k) + 6 * x / (k * k * k) + 6 / (k * k * k * k)); return s; }
  // 6000 K 흑체를 1 sun = 0.1 W/cm² 로 맞춘 광자 흐름에서 E > E_g 를 모두 모은 광전류 (A/cm²)
  function JLbb(Eg, suns) { var kTs = KB * TS; return 0.1 * suns * tail2(Eg / kTs) / (kTs * PI4); }
  // 복사(세부 평형) 한계의 포화 전류: 300 K 흑체 꼬리를 반구로 흡수 (문제 18 의 식)
  function JsRad(Eg, T) { var kT = KB * T * QE; return QE * 2 * Math.PI / (H * H * H * C0 * C0) * kT * kT * kT * tail2(Eg / (KB * T)) * 1e-4; }
  var KSI = 1e-12 / (Math.pow(300, 3) * Math.exp(-1.12 / (KB * 300)));
  function JsSi(Eg, T) { return KSI * T * T * T * Math.exp(-Eg / (KB * T)); }
  // 내부 전압 Vi 로 매개: J = Js(e^{Vi/ηVt} − 1) − JL, 단자 전압 V = Vi + J Rs (J<0 이면 발전)
  function cell(p) {
    var Vt = KB * p.T * p.eta, JL = p.JL, Js = p.Js, Rs = p.Rs;
    function J(Vi) { return Js * (Math.exp(Vi / Vt) - 1) - JL; }
    var Voc = Vt * Math.log(JL / Js + 1);
    var best = { P: -1 }, N = 1500;
    for (var i = 0; i <= N; i++) { var Vi = Voc * i / N, j = J(Vi), V = Vi + j * Rs, P = -j * V; if (P > best.P) best = { P: P, V: V, J: j, Vi: Vi }; }
    var a = Math.max(0, best.Vi - Voc / N), b = Math.min(Voc, best.Vi + Voc / N);       // 황금 분할로 다듬기
    for (var k = 0; k < 60; k++) {
      var m1 = a + (b - a) * 0.382, m2 = a + (b - a) * 0.618;
      var P1 = -J(m1) * (m1 + J(m1) * Rs), P2 = -J(m2) * (m2 + J(m2) * Rs);
      if (P1 > P2) b = m2; else a = m1;
    }
    var vi = (a + b) / 2, jm = J(vi), vm = vi + jm * Rs, pm = -jm * vm;
    var lo = 0, hi = Voc;                                       // 단락: V = 0
    for (k = 0; k < 80; k++) { var mid = (lo + hi) / 2; if (mid + J(mid) * Rs > 0) hi = mid; else lo = mid; }
    var Jsc = -J((lo + hi) / 2);
    return { Voc: Voc, Vm: vm, Jm: -jm, Pm: pm, Jsc: Jsc, FF: pm / (Voc * Jsc), J: J, Vt: Vt };
  }
  function params(s) {
    var Js = s.model === 'rad' ? JsRad(s.Eg, s.T) : JsSi(s.Eg, s.T);
    var JL = s.JLfix != null ? s.JLfix : JLbb(s.Eg, s.suns);
    return { T: s.T, eta: s.eta, Rs: s.Rs, Js: Js, JL: JL };
  }
  function losses(Eg) { var x = Eg / (KB * TS); return { below: 1 - tail3(x) / PI4, therm: (tail3(x) - x * tail2(x)) / PI4, usable: x * tail2(x) / PI4 }; }
  var calc = { JLbb: JLbb, JsRad: JsRad, JsSi: JsSi, cell: cell, params: params, losses: losses };
  if (typeof module !== 'undefined' && module.exports) module.exports = calc;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-solar-cell-iv', {
    title: '태양 전지의 전류–전압 곡선과 효율 — 최대 전력점, 채움 인자, 띠틈의 줄다리기',
    caption: '빛의 세기, 띠틈 E_g, 온도, 이상 인자 η, 직렬 저항 R_s 를 바꿔 본다. 왼쪽은 어두울 때(점선)와 빛을 받을 때(실선)의 J–V 곡선이다. 빛을 받으면 곡선이 광전류 J_L 만큼 내려가 넷째 사분면에서 전력을 내고, ' +
      '옅은 직사각형(V_mJ_m)과 점선 직사각형(V_ocJ_sc)의 넓이 비가 채움 인자 FF 이다. 오른쪽 위는 같은 조건에서 띠틈만 바꾼 효율 곡선과 현재 점, 아래는 들어온 빛의 몫을 흡수 못 함·열로 잃음·전압과 채움 손실·출력으로 나눈 막대이다. ' +
      '광전류는 6000 K 흑체 스펙트럼을 1 sun = 100 mW/cm² 로 맞춘 근사에서 E > E_g 인 광자를 모두 모은 값이다. 포화 전류 J_s 는 두 가지 중에서 고른다: Si 수준(J_s ∝ T³e^(−E_g/k_BT), 규소 300 K 에서 1×10⁻¹² A/cm²) 또는 복사 한계(세부 평형, 문제 18 의 식 — 쇼클리–콰이서 한계로 최대 약 31 %; 실제 AM1.5 스펙트럼이면 약 33 %). ' +
      '‘예제 12 조건’은 J_L 을 40.0 mA/cm² 로 고정한다(다른 막대를 움직이면 흑체 광전류로 돌아간다). 직렬 저항은 V = V_내부 + JR_s 로 넣었다.',
    init: function (api) {
      var st = { suns: 1, Eg: 1.42, T: 300, eta: 1, Rs: 0, model: 'si', JLfix: null };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.55; }, label: '태양 전지 J–V 곡선, 효율 대 띠틈, 손실 막대' });
      var ctx = cv.ctx, S = {};
      var g1 = api.group();
      [['Ge 0.66', 0.66], ['Si 1.12', 1.12], ['GaAs 1.42', 1.42], ['a-Si 1.7', 1.7]].forEach(function (q) {
        api.button(q[0] + ' eV', function () { st.Eg = q[1]; st.JLfix = null; S.eg.set(q[1]); draw(); }, { parent: g1 });
      });
      var g2 = api.group();
      var bM = api.button('J_s: Si 수준', function () { st.model = st.model === 'si' ? 'rad' : 'si'; bM.textContent = st.model === 'si' ? 'J_s: Si 수준' : 'J_s: 복사 한계(세부 평형)'; bM.setAttribute('aria-pressed', st.model === 'rad' ? 'true' : 'false'); st.JLfix = null; draw(); }, { parent: g2, toggle: true });
      api.button('예제 12 조건', function () {
        st.model = 'si';
        bM.textContent = 'J_s: Si 수준'; bM.setAttribute('aria-pressed', 'false');
        S.eg.set(1.12); S.su.set(0); S.t.set(300); S.et.set(1); S.rs.set(0);   // 막대를 옮기면 J_L 고정이 풀리므로 고정은 맨 끝에
        st.Eg = 1.12; st.suns = 1; st.T = 300; st.eta = 1; st.Rs = 0; st.JLfix = 0.040; draw();
      }, { parent: g2 });
      function mk(o, key, conv) {
        var el = api.slider({ id: o.id, label: o.label, min: o.min, max: o.max, step: o.step, value: o.value, format: o.format, onInput: function (v) { st[key] = conv ? conv(v) : v; st.JLfix = null; draw(); } });
        return { set: function (v) { var inp = document.getElementById(o.id); if (inp) { inp.value = v; inp.dispatchEvent(new Event('input')); } } };
      }
      S.su = mk({ id: 'mj-solar-cell-iv-sun', label: '빛의 세기 (sun, 로그)', min: -2, max: 1, step: 0.01, value: 0, format: function (v) { var s = Math.pow(10, v); return s.toFixed(s < 0.1 ? 3 : s < 1 ? 2 : 1); } }, 'suns', function (v) { return Math.pow(10, v); });
      S.eg = mk({ id: 'mj-solar-cell-iv-eg', label: '띠틈 E_g (eV)', min: 0.6, max: 2.4, step: 0.01, value: st.Eg, format: function (v) { return v.toFixed(2); } }, 'Eg');
      S.t = mk({ id: 'mj-solar-cell-iv-t', label: '전지 온도 T (K)', min: 250, max: 400, step: 1, value: 300, format: function (v) { return v.toFixed(0); } }, 'T');
      S.et = mk({ id: 'mj-solar-cell-iv-eta', label: '이상 인자 η', min: 1, max: 2, step: 0.01, value: 1, format: function (v) { return v.toFixed(2); } }, 'eta');
      S.rs = mk({ id: 'mj-solar-cell-iv-rs', label: '직렬 저항 R_s (Ω·cm²)', min: 0, max: 2, step: 0.05, value: 0, format: function (v) { return v.toFixed(2); } }, 'Rs');
      var rA = api.readout('J_sc (mA/cm²) / V_oc (V)'), rB = api.readout('최대 전력점 V_m (V), J_m (mA/cm²)'), rC = api.readout('채움 인자 FF / 효율 η'), rD = api.readout('J_L 과 J_s');

      function axes(T, R, xr, yr, xt, yt, xl, yl) {
        function X(v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; } function Y(v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(+v.toFixed(2) + '', X(v), R.y + R.h + 14); });
        yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(+v.toFixed(1) + '', R.x - 4, Y(v) + 4); });
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(R.x, R.y, R.w, R.h);
        ctx.textAlign = 'center'; ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 28); ctx.textAlign = 'left'; ctx.fillText(yl, R.x + 2, R.y - 6);
        return { X: X, Y: Y };
      }
      function ticks(a, b, n) { var st_ = Math.pow(10, Math.floor(Math.log10((b - a) / n))), out = [], m = [1, 2, 5, 10]; for (var i = 0; i < 4; i++) if ((b - a) / (st_ * m[i]) <= n) { st_ *= m[i]; break; } for (var v = Math.ceil(a / st_) * st_; v <= b + 1e-9; v += st_) out.push(Math.round(v / st_) * st_); return out; }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var p = params(st), r = cell(p);
        var A, E, L;
        if (narrow) { A = { x: 48, y: 22, w: w - 62, h: h * 0.4 }; E = { x: 48, y: A.y + A.h + 56, w: w - 62, h: h * 0.26 }; L = { x: 48, y: E.y + E.h + 50, w: w - 62, h: h - E.y - E.h - 62 }; }
        else { A = { x: 56, y: 24, w: w * 0.52 - 70, h: h - 64 }; E = { x: w * 0.52 + 40, y: 24, w: w * 0.48 - 56, h: h * 0.52 }; L = { x: w * 0.52 + 40, y: E.y + E.h + 46, w: w * 0.48 - 56, h: h - E.y - E.h - 62 }; }
        // J–V
        var JLm = p.JL * 1e3, vmax = Math.max(0.3, r.Voc * 1.18), ymin = -JLm * 1.18, ymax = JLm * 0.3;
        var ax = axes(T, A, [-0.1, vmax], [ymin, ymax], ticks(-0.1, vmax, 6).filter(function (v) { return v >= -0.1; }), ticks(ymin, ymax, 6), '전압 V (V)', 'J (mA/cm²)');
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A.x, ax.Y(0)); ctx.lineTo(A.x + A.w, ax.Y(0)); ctx.moveTo(ax.X(0), A.y); ctx.lineTo(ax.X(0), A.y + A.h); ctx.stroke();
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(ax.X(0), ax.Y(0), ax.X(r.Vm) - ax.X(0), ax.Y(-r.Jm * 1e3) - ax.Y(0));
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figInk; ctx.strokeRect(ax.X(0), ax.Y(0), ax.X(r.Voc) - ax.X(0), ax.Y(-r.Jsc * 1e3) - ax.Y(0)); ctx.setLineDash([]);
        function curve(JL, col, dash, wd) {
          ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
          ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath();
          var Vt = r.Vt, first = true;
          for (var i = 0; i <= 600; i++) {
            var Vi = -0.12 + (vmax + 0.3) * i / 600, j = p.Js * (Math.exp(Vi / Vt) - 1) - JL, V = Vi + j * p.Rs;
            var py = ax.Y(Math.max(ymin * 2, Math.min(ymax * 3, j * 1e3)));
            if (first) { ctx.moveTo(ax.X(V), py); first = false; } else ctx.lineTo(ax.X(V), py);
            if (j * 1e3 > ymax * 3) break;
          }
          ctx.stroke(); ctx.restore();
        }
        curve(0, T.figMuted, [6, 4], 1.8); curve(p.JL, T.figBlue, [], 2.6);
        [[0, -r.Jsc, 'J_sc'], [r.Voc, 0, 'V_oc'], [r.Vm, -r.Jm, '최대 전력점']].forEach(function (q, i) {
          ctx.fillStyle = i === 2 ? T.figAmber : T.figBlue; ctx.beginPath(); ctx.arc(ax.X(q[0]), ax.Y(q[1] * 1e3), 4.5, 0, 7); ctx.fill();
          ctx.fillStyle = T.figInk; ctx.textAlign = i === 0 ? 'left' : 'right';
          ctx.fillText(q[2], ax.X(q[0]) + (i === 0 ? 6 : -6), ax.Y(q[1] * 1e3) + (i === 1 ? -6 : 16));
        });
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('점선: 어두울 때', A.x + 6, A.y + 14);
        // 효율 대 E_g
        var egs = [], effs = [], emax = 0;
        for (var Eg = 0.5; Eg <= 2.6001; Eg += 0.02) {
          var pp = params({ Eg: Eg, suns: st.suns, T: st.T, eta: st.eta, Rs: st.Rs, model: st.model, JLfix: null }), rr = cell(pp);
          var ef = rr.Pm / (0.1 * st.suns) * 100; egs.push(Eg); effs.push(ef); emax = Math.max(emax, ef);
        }
        var ytop = Math.max(10, Math.ceil(emax / 10) * 10 + 5);
        var ex = axes(T, E, [0.5, 2.6], [0, ytop], [0.5, 1, 1.5, 2, 2.5], ticks(0, ytop, 4), '띠틈 E_g (eV)', '효율 (%)');
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.2; ctx.beginPath();
        egs.forEach(function (e, i) { var px = ex.X(e), py = ex.Y(effs[i]); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke();
        var effNow = r.Pm / (0.1 * st.suns) * 100;
        ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(ex.X(st.Eg), ex.Y(Math.min(effNow, ytop)), 5, 0, 7); ctx.fill();
        if (st.JLfix != null) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('점: J_L 고정값으로 계산', E.x + E.w - 4, E.y + 14); }
        // 손실 막대
        var ls = losses(st.Eg), etaF = Math.min(effNow / 100, ls.usable), parts = [
          ['출력', etaF, T.figAmber], ['전압·채움 손실', Math.max(0, ls.usable - etaF), T.figSoftAmber], ['열로 잃음', ls.therm, T.figSoftRed], ['흡수 못 함', ls.below, T.figSoftBlue]];
        var bx = L.x, by = L.y + 4, bh = Math.min(26, L.h * 0.35), acc = 0;
        ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('들어온 빛 에너지의 몫(흑체 근사)', bx, by - 6);
        parts.forEach(function (q) { ctx.fillStyle = q[2]; ctx.fillRect(bx + acc * L.w, by, q[1] * L.w, bh); acc += q[1]; });
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(bx, by, L.w, bh);
        var ly = by + bh + 16;
        parts.forEach(function (q, i) {
          var cx = bx + (i % 2) * L.w / 2, cy = ly + Math.floor(i / 2) * 17;
          ctx.fillStyle = q[2]; ctx.fillRect(cx, cy - 9, 11, 11); ctx.strokeStyle = T.figInk; ctx.strokeRect(cx, cy - 9, 11, 11);
          ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(q[0] + ' ' + (q[1] * 100).toFixed(1) + ' %', cx + 15, cy);
        });
        rA.set((r.Jsc * 1e3).toFixed(1) + ' / ' + r.Voc.toFixed(3));
        rB.set(r.Vm.toFixed(3) + ', ' + (r.Jm * 1e3).toFixed(1));
        rC.set(r.FF.toFixed(3) + ' / ' + effNow.toFixed(1) + ' %');
        rD.set((p.JL * 1e3).toFixed(1) + ' mA/cm²' + (st.JLfix != null ? '(고정)' : '') + ', ' + p.Js.toExponential(2) + ' A/cm²');
      }
      if (api.onTheme) api.onTheme(draw);
      api.onResize(draw);
      draw();
    }
  });
})();
