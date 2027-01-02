/* 동물생리학 8 ⑤ 교환 방식 비교 실험대: 웅덩이(포유류 폐포)·교차류(조류 부기관지)·역류(아가미)·병류의 분압 곡선과 동맥혈·날숨 분압 */
Sims.register('mj-respiratory-exchange-modes', {
  title: '교환 방식 비교 실험대 — 웅덩이, 교차류, 역류, 병류',
  caption: '같은 매질(들어오는 분압 PI)과 같은 혈액(정맥 분압 Pv̄)으로 네 가지 배치를 비교한다. r 는 혈액과 매질의 용량 흐름 비(혈액 흐름 × 혈액 용량 계수 ÷ 매질 흐름 × 매질 용량 계수), N 은 혈액 기준 전달 단위 수(확산 능력 ÷ 혈액 용량 흐름)이다. ' +
    '아래 그래프는 교환기를 따라간 매질(파랑)과 혈액(빨강)의 분압이고, 오른쪽 막대는 들숨·날숨·동맥혈·정맥혈 분압이다. 교차류에서는 각 모세 혈관이 그 자리 공기와 교환한 뒤 모두 섞여 동맥혈이 되므로 동맥혈이 날숨보다 높을 수 있다. ' +
    '‘완전 평형(N → ∞)’을 켜면 본문 ⑤의 식(교차류 (1 − e⁻ʳ)/r, 웅덩이 1/(1 + r), 역류 N/(1 + N) 의 극한)과 같아진다. 해리 곡선을 직선으로 둔(용량 계수 일정) 모형이며, 확산 한계·환기–관류 불균형·조수 환기의 주기는 넣지 않았다.',
  init: function (api) {
    var MODES = [['pool', '웅덩이(포유류)'], ['cross', '교차류(조류)'], ['counter', '역류(아가미)'], ['co', '병류']];
    var DEF = { mode: 'cross', r: 1.5, N: 3, PI: 150, Pv: 40, inf: false };
    var st = { mode: DEF.mode, r: DEF.r, N: DEF.N, PI: DEF.PI, Pv: DEF.Pv, inf: DEF.inf };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.56; }, label: '교환기 모식도와 분압 곡선, 분압 막대' });
    var ctx = cv.ctx;
    var rPa = api.readout('동맥혈 Pa ');
    var rPE = api.readout('날숨(나가는 매질) PE ');
    var rD = api.readout('동맥혈 − 날숨 ');
    var rE = api.readout('혈액 쪽 효율 (Pa − Pv̄)/(PI − Pv̄) ');

    var g0 = api.group();
    var mBtns = MODES.map(function (m) {
      return api.button(m[1], function () { st.mode = m[0]; syncModes(); update(); }, { parent: g0, toggle: true, pressed: m[0] === st.mode });
    });
    var g1 = api.group();
    var sR = api.slider({ parent: g1, id: 'mj-respiratory-exchange-modes-r', label: '용량 흐름 비 r', min: 0.2, max: 5, step: 0.05, value: st.r,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r = v; update(); } });
    var sN = api.slider({ parent: g1, id: 'mj-respiratory-exchange-modes-n', label: '전달 단위 수 N', min: 0.5, max: 10, step: 0.1, value: st.N,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.N = v; update(); } });
    var g2 = api.group();
    var sPI = api.slider({ parent: g2, id: 'mj-respiratory-exchange-modes-pi', label: '들어오는 매질 PI (mmHg)', min: 40, max: 160, step: 1, value: st.PI,
      format: function (v) { return v.toFixed(0) + ' (' + (v * 0.1333).toFixed(1) + ' kPa)'; }, onInput: function (v) { st.PI = v; if (st.Pv > v - 5) sPv.set(Math.max(10, v - 5)); update(); } });
    var sPv = api.slider({ parent: g2, id: 'mj-respiratory-exchange-modes-pv', label: '정맥혈 Pv̄ (mmHg)', min: 10, max: 60, step: 1, value: st.Pv,
      format: function (v) { return v.toFixed(0) + ' (' + (v * 0.1333).toFixed(1) + ' kPa)'; }, onInput: function (v) { st.Pv = Math.min(v, st.PI - 5); update(); } });
    var g3 = api.group();
    var bInf = api.button('완전 평형(N → ∞)', function () { st.inf = !st.inf; bInf.setAttribute('aria-pressed', st.inf ? 'true' : 'false'); update(); }, { parent: g3, toggle: true, pressed: false });
    api.button('해수면', function () { sPI.set(150); sPv.set(40); }, { parent: g3 });
    api.button('고지(약 7000 m)', function () { sPI.set(60); sPv.set(25); }, { parent: g3 });
    api.button('처음 값으로', function () {
      st.mode = DEF.mode; syncModes(); st.inf = false; bInf.setAttribute('aria-pressed', 'false');
      sR.set(DEF.r); sN.set(DEF.N); sPI.set(DEF.PI); sPv.set(DEF.Pv);
    }, { parent: g3, primary: true });

    function syncModes() { mBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', MODES[i][0] === st.mode ? 'true' : 'false'); }); }
    function fm(v, n) { if (Math.abs(v) < 0.5 * Math.pow(10, -n)) v = 0; var s = v.toFixed(n); return v < 0 ? s.replace('-', '−') : s; }

    /* 혈액 쪽 효율 ε = (Pa − Pv̄)/(PI − Pv̄) */
    function eff(mode, r, N, inf) {
      if (mode === 'pool') return inf ? 1 / (1 + r) : (1 - Math.exp(-N)) / (1 + r * (1 - Math.exp(-N)));
      if (mode === 'cross') {
        var f = inf ? 1 : 1 - Math.exp(-N), rr = r * f;
        return f * (1 - Math.exp(-rr)) / rr;
      }
      if (mode === 'co') return inf ? 1 / (1 + r) : (1 - Math.exp(-N * (1 + r))) / (1 + r);
      // 역류
      if (inf) return Math.min(1, 1 / r);
      if (Math.abs(r - 1) < 1e-6) return N / (1 + N);
      var k = N * (1 - r);
      return k > 0 ? (1 - Math.exp(-k)) / (1 - r * Math.exp(-k)) : (Math.exp(k) - 1) / (Math.exp(k) - r);
    }
    /* 교환기를 따라간 분압 곡선(x: 매질 흐름 방향 0 → 1). 그리기용으로 N → ∞ 는 N = 200 */
    function profile() {
      var r = st.r, N = st.inf ? 200 : st.N, PI = st.PI, Pv = st.Pv, n = 160, i, x;
      var e = eff(st.mode, r, st.N, st.inf), Pa = Pv + e * (PI - Pv), PE = PI - r * (Pa - Pv);
      var g = [], b = [], xs = [];
      for (i = 0; i <= n; i++) xs.push(i / n);
      if (st.mode === 'pool') {
        for (i = 0; i <= n; i++) { x = xs[i]; g.push(PE); b.push(PE - (PE - Pv) * Math.exp(-N * x)); }
      } else if (st.mode === 'cross') {
        var f = st.inf ? 1 : 1 - Math.exp(-st.N), rr = r * f;
        for (i = 0; i <= n; i++) { x = xs[i]; var pg = Pv + (PI - Pv) * Math.exp(-rr * x); g.push(pg); b.push(Pv + (pg - Pv) * f); }
      } else if (st.mode === 'co') {
        var D0 = PI - Pv, k1 = N * (1 + r);
        for (i = 0; i <= n; i++) { x = xs[i]; var pb = Pv + D0 / (1 + r) * (1 - Math.exp(-k1 * x)); b.push(pb); g.push(pb + D0 * Math.exp(-k1 * x)); }
      } else {
        // 역류: Δ = Pg − Pb, dΔ/dx = N(1 − r)Δ, 혈액은 x = 1 에서 Pv̄ 로 들어와 x = 0 에서 Pa 로 나간다
        var kk = N * (1 - r), Dl = [];
        var D0c = PI - Pa, D1 = PE - Pv;
        for (i = 0; i <= n; i++) { x = xs[i]; Dl.push(kk >= 0 ? D1 * Math.exp(-kk * (1 - x)) : D0c * Math.exp(kk * x)); }
        if (st.inf && Math.abs(r - 1) < 1e-6) { for (i = 0; i <= n; i++) Dl[i] = 0; }
        var acc = 0, pbArr = new Array(n + 1);
        pbArr[n] = Pv;
        for (i = n - 1; i >= 0; i--) { acc += N * 0.5 * (Dl[i] + Dl[i + 1]) / n; pbArr[i] = Pv + acc; }
        // 수치 적분 끝점이 Pa 와 정확히 맞도록 비례 보정(그리기용)
        var sc = (pbArr[0] - Pv) > 1e-9 ? (Pa - Pv) / (pbArr[0] - Pv) : 1;
        for (i = 0; i <= n; i++) { var pbb = Pv + (pbArr[i] - Pv) * sc; b.push(pbb); g.push(Math.min(PI, pbb + Dl[i])); }
      }
      return { xs: xs, g: g, b: b, Pa: Pa, PE: PE };
    }

    var prof = null, phase = 0;
    function update() {
      prof = profile();
      rPa.set(prof.Pa.toFixed(1) + ' mmHg (' + (prof.Pa * 0.1333).toFixed(2) + ' kPa)');
      rPE.set(prof.PE.toFixed(1) + ' mmHg');
      var d = prof.Pa - prof.PE;
      rD.set(fm(d, 1) + ' mmHg' + (d > 0.05 ? ' — 동맥혈이 날숨보다 높다' : ''));
      rE.set(((prof.Pa - st.Pv) / (st.PI - st.Pv)).toFixed(3));
      draw();
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { sch: { x: 0, y: 0, w: w, h: h * 0.3 }, gr: { x: 0, y: h * 0.3, w: w, h: h * 0.4 }, bar: { x: 0, y: h * 0.71, w: w, h: h * 0.29 }, narrow: true };
      return { sch: { x: 0, y: 0, w: w * 0.64, h: h * 0.42 }, gr: { x: 0, y: h * 0.42, w: w * 0.64, h: h * 0.58 }, bar: { x: w * 0.66, y: 0, w: w * 0.34, h: h }, narrow: false };
    }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function dot(x, y, P, T, base) {
      var t = Math.max(0, Math.min(1, (P - 10) / 150));
      ctx.globalAlpha = 1; ctx.fillStyle = base; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = t; ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1;
    }
    function arrowH(x1, y, x2, col) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
      var s = x2 > x1 ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - s * 8, y - 4.5); ctx.lineTo(x2 - s * 8, y + 4.5); ctx.closePath(); ctx.fill();
    }
    function interp(arr, x) { var n = arr.length - 1, i = Math.min(n - 1, Math.floor(x * n)), t = x * n - i; return lerp(arr[i], arr[i + 1], t); }

    function drawSchematic(T, R) {
      var L = R.x + 26, Rr = R.x + R.w - 26, top = R.y + 30, H = R.h - 40;
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      var title = { pool: '웅덩이: 고르게 섞인 폐포, 혈액이 그 아래를 지난다', cross: '교차류: 모세 혈관이 공기 흐름을 가로지른다', counter: '역류: 혈액이 매질과 반대 방향', co: '병류: 혈액이 매질과 같은 방향' }[st.mode];
      ctx.fillText(title, L - 14, R.y + 16);
      var yM = top + H * 0.3, yB = top + H * 0.78, chH = H * 0.26;
      ctx.lineWidth = 1.2;
      // 매질 통로
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue;
      if (st.mode === 'pool') {
        ctx.fillRect(L + 40, yM - chH / 2, Rr - L - 80, chH); ctx.strokeRect(L + 40, yM - chH / 2, Rr - L - 80, chH);
      } else { ctx.fillRect(L, yM - chH / 2, Rr - L, chH); ctx.strokeRect(L, yM - chH / 2, Rr - L, chH); }
      // 혈액 통로
      ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed;
      if (st.mode !== 'cross') { ctx.fillRect(L, yB - chH / 2.4, Rr - L, chH / 1.2); ctx.strokeRect(L, yB - chH / 2.4, Rr - L, chH / 1.2); }
      var ph = phase, k, x, P;
      if (st.mode === 'cross') {
        // 모세 혈관 7개: 아래(정맥) → 위로 가로질러 → 동맥 수집
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5;
        for (k = 0; k < 7; k++) {
          x = L + (k + 0.5) / 7 * (Rr - L);
          ctx.beginPath(); ctx.moveTo(x, yB + chH / 2); ctx.lineTo(x, top + 2); ctx.stroke();
          var xx = (k + 0.5) / 7, pbE = interp(prof.b, xx);
          for (var j = 0; j < 3; j++) {
            var u = ((ph * 0.6 + j / 3 + k * 0.13) % 1);
            var yy = lerp(yB + chH / 2, top + 2, u);
            var pp = yy > yM + chH / 2 ? st.Pv : (yy < yM - chH / 2 ? pbE : lerp(st.Pv, pbE, (yM + chH / 2 - yy) / chH));
            dot(x, yy, pp, T, T.figViolet);
          }
        }
        ctx.lineWidth = 4; ctx.strokeStyle = T.figViolet; ctx.beginPath(); ctx.moveTo(L - 10, yB + chH / 2); ctx.lineTo(Rr, yB + chH / 2); ctx.stroke();
        ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(L, top + 2); ctx.lineTo(Rr + 14, top + 2); ctx.stroke();
      }
      // 매질 점
      for (k = 0; k < 14; k++) {
        var u2 = ((ph + k / 14) % 1);
        if (st.mode === 'pool') { x = lerp(L + 46, Rr - 46, (k * 0.37 + 0.11) % 1); var y2 = yM + Math.sin(ph * 6.283 * 0.5 + k) * chH * 0.3; dot(x, y2, prof.PE, T, T.figBlue); continue; }
        x = lerp(L + 4, Rr - 4, u2); P = interp(prof.g, u2);
        dot(x, yM + ((k % 3) - 1) * chH * 0.25, P, T, T.figBlue);
      }
      // 혈액 점
      if (st.mode !== 'cross') {
        var rev = st.mode === 'counter';
        for (k = 0; k < 12; k++) {
          var u3 = ((ph * 0.8 + k / 12) % 1);
          var pos = rev ? 1 - u3 : u3;
          x = lerp(L + 4, Rr - 4, pos); P = interp(prof.b, st.mode === 'pool' ? u3 : pos);
          dot(x, yB + ((k % 2) - 0.5) * chH * 0.3, P, T, T.figViolet);
        }
      }
      // 화살표와 이름
      ctx.font = '12px ' + T.fontBody;
      if (st.mode === 'pool') {
        arrowH(L + 6, yM - 6, L + 38, T.figBlue); arrowH(L + 38, yM + 6, L + 6, T.figBlue);
        ctx.fillStyle = T.figBlue; ctx.textAlign = 'left'; ctx.fillText('들숨·날숨', L - 14, yM - chH / 2 - 4);
      } else {
        arrowH(L - 22, yM, L - 2, T.figBlue); arrowH(Rr + 2, yM, Rr + 22, T.figBlue);
      }
      if (st.mode === 'pool' || st.mode === 'co') { arrowH(L - 22, yB, L - 2, T.figRed); arrowH(Rr + 2, yB, Rr + 22, T.figRed); }
      if (st.mode === 'counter') { arrowH(Rr + 22, yB, Rr + 2, T.figRed); arrowH(L - 2, yB, L - 22, T.figRed); }
      if (st.mode === 'cross') arrowH(Rr + 2, top + 2, Rr + 22, T.figRed);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText(st.mode === 'pool' ? '폐포(매질)' : '매질', (L + Rr) / 2, yM - chH / 2 - 4);
      if (st.mode !== 'cross') ctx.fillText('혈액', (L + Rr) / 2, yB + chH / 2 + 14);
      else ctx.fillText('정맥혈이 길이를 따라 고르게 나뉘어 위로', (L + Rr) / 2, yB + chH / 2 + 16);
    }

    function drawGraph(T, R) {
      var L = R.x + 46, Rr = R.x + R.w - 12, Tp = R.y + 14, B = R.y + R.h - 34;
      var lo = 0, hi = 170;
      var sx = function (x) { return L + x * (Rr - L); }, sy = function (p) { return B - (p - lo) / (hi - lo) * (B - Tp); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (var p = 0; p <= 160; p += 40) { ctx.beginPath(); ctx.moveTo(L, sy(p)); ctx.lineTo(Rr, sy(p)); ctx.stroke(); ctx.fillText(p, L - 5, sy(p) + 4); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
      ctx.save(); ctx.translate(R.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('분압 (mmHg)', 0, 0); ctx.restore();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(st.mode === 'pool' ? '모세 혈관을 따라간 위치 →' : '교환기 위치 (매질이 들어오는 쪽 → 나가는 쪽)', (L + Rr) / 2, B + 26);
      function line(arr, col, wdt, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []);
        ctx.beginPath(); arr.forEach(function (v, i) { var X = sx(prof.xs[i]), Y = sy(v); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([]);
      }
      // 정맥·들숨 기준선
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, sy(st.Pv)); ctx.lineTo(Rr, sy(st.Pv)); ctx.stroke(); ctx.setLineDash([]);
      line(prof.g, T.figBlue, 2.6);
      line(prof.b, T.figRed, 2.6);
      // 동맥혈 Pa 선
      ctx.setLineDash([7, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(L, sy(prof.Pa)); ctx.lineTo(Rr, sy(prof.Pa)); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var bl = { pool: '혈액(모세 혈관 속)', cross: '각 모세 혈관이 나갈 때의 혈액', counter: '혈액 (← 방향으로 흐름)', co: '혈액 (→ 방향)' }[st.mode];
      var gl = st.mode === 'pool' ? '폐포 = 날숨' : '매질';
      var lw = Math.max(ctx.measureText(gl).width, ctx.measureText(bl).width) + 8;
      ctx.globalAlpha = 0.85; ctx.fillStyle = T.figPaper || T.paper; ctx.fillRect(L + 2, Tp + 2, lw, 31); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figBlue; ctx.fillText(gl, L + 6, Tp + 14);
      ctx.fillStyle = T.figRed; ctx.fillText(bl, L + 6, Tp + 28);
      ctx.textAlign = 'right'; ctx.fillText('동맥혈 Pa(섞인 값)', Rr - 4, sy(prof.Pa) - 4);
      ctx.fillStyle = T.figMuted; ctx.fillText('정맥혈 Pv̄', Rr - 4, sy(st.Pv) + 13);
    }

    function drawBars(T, R, narrow) {
      var items = [['PI', st.PI, T.figBlue], ['PE', prof.PE, T.figBlue], ['Pa', prof.Pa, T.figRed], ['Pv̄', st.Pv, T.figViolet]];
      var L = R.x + (narrow ? 40 : 34), Rr = R.x + R.w - 10, Tp = R.y + (narrow ? 26 : 44), B = R.y + R.h - (narrow ? 30 : 70);
      var sy = function (p) { return B - p / 170 * (B - Tp); };
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('분압 비교 (mmHg)', R.x + 6, R.y + (narrow ? 14 : 24));
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var p = 0; p <= 160; p += 40) { ctx.beginPath(); ctx.moveTo(L, sy(p)); ctx.lineTo(Rr, sy(p)); ctx.stroke(); ctx.fillText(p, L - 5, sy(p) + 4); }
      var bw = (Rr - L) / items.length;
      items.forEach(function (it, i) {
        var x = L + i * bw + bw * 0.2, w = bw * 0.6;
        ctx.fillStyle = it[2]; ctx.globalAlpha = i === 1 ? 0.45 : 0.85; ctx.fillRect(x, sy(it[1]), w, B - sy(it[1])); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontMono; ctx.fillText(it[1].toFixed(1), x + w / 2, sy(it[1]) - 4);
        ctx.font = '12px ' + T.fontBody; ctx.fillText(it[0], x + w / 2, B + 15);
      });
      var d = prof.Pa - prof.PE;
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = d > 0.05 ? T.figGreen : T.figMuted;
      var msg = d > 0.05 ? '동맥혈 > 날숨 (웅덩이에서는 불가능)' : (d > -0.05 ? '동맥혈 = 날숨' : '동맥혈 < 날숨');
      ctx.fillText(msg, R.x + 6, B + (narrow ? 30 : 38));
      if (!narrow) { ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText('PE: 나가는 매질(날숨)', R.x + 6, B + 56); }
    }

    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = layout();
      drawSchematic(T, P.sch); drawGraph(T, P.gr); drawBars(T, P.bar, P.narrow);
    }
    var loop = api.loop(function (dt) { if (dt > 0) { phase = (phase + dt * 0.12) % 1000; draw(); } });
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
    if (api.reduced) loop.pause(); else loop.play();
  },
});
