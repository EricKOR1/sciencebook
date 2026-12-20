/* 동물생리학 3 시냅스와 신경계의 통합: 반중추 진동자 — 상호 억제와 순응으로 생기는 리듬, 주기와 τa·I 의 관계, 감각 되먹임에 의한 동조 */
Sims.register('mj-half-center-oscillator', {
  title: '반중추 진동자 — 상호 억제 + 순응이 만드는 리듬',
  caption: '굽힘근 반중추 F 와 폄근 반중추 E 의 발화율 모형 τ dr/dt = −r + [I − w·r(상대) − a + s]₊, τa da/dt = −a + g·r 을 풀어(τ = 10 ms, 처음 r(F) = 0.1, 오일러법 0.2 ms 간격) 위 그래프에 그린다. 아래 그래프는 지금의 I·w·g 에서 순응 시간 상수 τa 를 100~1000 ms 로 바꿀 때의 주기이다. τa 를 키우면 주기가 대략 비례해 길어지고, I 를 바꾸어도 주기는 그대로이다(모든 항이 I 에 비례). 순응 g 를 0 으로 하면 먼저 발화한 쪽만 계속 발화하고, 상호 억제 w 를 0 으로 하면 둘 다 일정하게 발화한다. 「감각 되먹임」을 켜면 F 에는 sin 파의 양의 반쪽, E 에는 음의 반쪽(세기 A)이 더해지는데, 입력 빈도가 고유 리듬에서 너무 멀지 않으면 리듬이 그 빈도에 끌려간다(동조). 주기는 계산 뒤쪽 절반에서 r(F) − r(E) 가 음에서 양으로 바뀌는 간격의 평균이다. 발화율은 단위 없는 모형 값이다.',
  init: function (api) {
    var TAU = 10, DT = 0.2;
    var st = { I: 1, w: 2, g: 1.5, ta: 300, fb: false, f: 1.0, A: 0.2 };

    function simulate(p, T, rec) {
      var r1 = 0.1, r2 = 0, a1 = 0, a2 = 0, n = Math.round(T / DT), out = rec ? { t: [], r1: [], r2: [] } : null;
      var every = Math.max(1, Math.round(T / DT / 900)), prev = r1 - r2, cr = [], hi1 = 0, hi2 = 0, lo1 = 9, lo2 = 9;
      for (var k = 0; k < n; k++) {
        var t = k * DT;
        if (rec && k % every === 0) { out.t.push(t); out.r1.push(r1); out.r2.push(r2); }
        var s1 = 0, s2 = 0;
        if (p.fb) { var sv = Math.sin(2 * Math.PI * p.f * t / 1000); s1 = p.A * Math.max(0, sv); s2 = p.A * Math.max(0, -sv); }
        var u1 = Math.max(0, p.I - p.w * r2 - a1 + s1), u2 = Math.max(0, p.I - p.w * r1 - a2 + s2);
        var n1 = r1 + DT / TAU * (-r1 + u1), n2 = r2 + DT / TAU * (-r2 + u2);
        a1 += DT / p.ta * (-a1 + p.g * r1); a2 += DT / p.ta * (-a2 + p.g * r2);
        r1 = n1; r2 = n2;
        var d = r1 - r2;
        if (t > T / 2) {
          if (prev <= 0 && d > 0) cr.push(t);
          hi1 = Math.max(hi1, r1); hi2 = Math.max(hi2, r2); lo1 = Math.min(lo1, r1); lo2 = Math.min(lo2, r2);
        }
        prev = d;
      }
      var P = cr.length > 2 ? (cr[cr.length - 1] - cr[0]) / (cr.length - 1) : NaN;
      var osc = isFinite(P) && (hi1 - lo1) > 0.05 && (hi2 - lo2) > 0.05;
      var state = osc ? 'alt' : (Math.abs(r1 - r2) < 0.02 ? 'both' : 'one');
      return { P: P, state: state, rec: out, r1: r1, r2: r2 };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.6; }, label: '두 반중추의 발화율 시간 기록과 순응 시간 상수에 따른 주기 그래프' });
    var ctx = cv.ctx;
    var rP = api.readout('주기 '), rS = api.readout('상태 '), rF = api.readout('감각 입력 ');
    var cur = null, sweep = null, sweepKey = '';

    function compute() {
      var win = Math.max(3000, st.ta * 9);
      var p = { I: st.I, w: st.w, g: st.g, ta: st.ta, fb: st.fb, f: st.f, A: st.A };
      var shown = simulate(p, win, true);
      var longRun = simulate(p, Math.max(20000, st.ta * 60), false);
      cur = { win: win, rec: shown.rec, P: longRun.P, state: longRun.state };
      var key = [st.I, st.w, st.g].join(',');
      if (key !== sweepKey) {
        sweepKey = key; sweep = [];
        for (var ta = 100; ta <= 1000; ta += 50) {
          var r = simulate({ I: st.I, w: st.w, g: st.g, ta: ta, fb: false }, Math.max(20000, ta * 60), false);
          sweep.push([ta, r.state === 'alt' ? r.P : NaN]);
        }
      }
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var h1 = h * 0.55; return { T: { x: 46, y: 26, w: w - 60, h: h1 - 66 }, S: { x: 46, y: h1 + 30, w: w - 60, h: h - h1 - 74 } }; }
      var w1 = w * 0.62;
      return { T: { x: 50, y: 28, w: w1 - 70, h: h - 74 }, S: { x: w1 + 46, y: 28, w: w - w1 - 62, h: h - 74 } };
    }
    function ticks(a, b, n) {
      var span = b - a, step = Math.pow(10, Math.floor(Math.log10(span / n))), r = span / n / step;
      step *= r > 5 ? 10 : r > 2 ? 5 : r > 1 ? 2 : 1;
      var out = []; for (var v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9; v += step) out.push(+v.toFixed(6));
      return out;
    }
    function axes(T, R, xr, yr, xl, yl) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      var xt = ticks(xr[0], xr[1], 5), yt = ticks(yr[0], yr[1], 4);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(String(v), X(v), R.y + R.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(String(v), R.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 20);
      ctx.save(); ctx.translate(R.x - 34, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var rec = cur.rec, ymax = 0;
      for (var i = 0; i < rec.t.length; i++) ymax = Math.max(ymax, rec.r1[i], rec.r2[i]);
      ymax = Math.max(0.5, Math.ceil(ymax * 1.15 * 4) / 4);
      var A = axes(T, L.T, [0, cur.win / 1000], [0, ymax], '시간 (s)', '발화율 r');
      ctx.save(); ctx.beginPath(); ctx.rect(L.T.x, L.T.y, L.T.w, L.T.h); ctx.clip();
      [['r1', T.figBlue, []], ['r2', T.figRed, [6, 4]]].forEach(function (s) {
        ctx.strokeStyle = s[1]; ctx.lineWidth = 2.2; ctx.setLineDash(s[2]); ctx.beginPath();
        for (var k = 0; k < rec.t.length; k++) { var x = A.X(rec.t[k] / 1000), y = A.Y(rec[s[0]][k]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      if (st.fb) {   // 감각 입력의 위상(아래 띠)
        ctx.fillStyle = T.figGreen; ctx.globalAlpha = 0.18;
        var per = 1 / st.f;
        for (var t0 = 0; t0 < cur.win / 1000; t0 += per) ctx.fillRect(A.X(t0), L.T.y + L.T.h - 8, A.X(t0 + per / 2) - A.X(t0), 8);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      var lx = L.T.x + 4, ly = L.T.y - 13;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 20, ly); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('F(굽힘근)', lx + 25, ly);
      ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(lx + 100, ly); ctx.lineTo(lx + 120, ly); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('E(폄근)', lx + 125, ly);
      if (st.fb) { ctx.fillStyle = T.figGreen; ctx.fillText('▬ 감각 입력이 F 쪽', lx + 185, ly); }
      // 주기–τa
      var pmax = 0; sweep.forEach(function (p) { if (isFinite(p[1])) pmax = Math.max(pmax, p[1] / 1000); });
      if (isFinite(cur.P)) pmax = Math.max(pmax, cur.P / 1000);
      pmax = Math.max(1, Math.ceil(pmax * 1.1 * 2) / 2);
      var B = axes(T, L.S, [0, 1000], [0, pmax], '순응 시간 상수 τa (ms)', '주기 (s)');
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      var started = false;
      sweep.forEach(function (p) { if (!isFinite(p[1])) { started = false; return; } var x = B.X(p[0]), y = B.Y(p[1] / 1000); if (started) ctx.lineTo(x, y); else { ctx.moveTo(x, y); started = true; } });
      ctx.stroke();
      ctx.fillStyle = T.figViolet;
      sweep.forEach(function (p) { if (isFinite(p[1])) { ctx.beginPath(); ctx.arc(B.X(p[0]), B.Y(p[1] / 1000), 2.5, 0, 7); ctx.fill(); } });
      if (st.fb) {
        var fp = 1 / st.f;
        if (fp <= pmax) {
          ctx.strokeStyle = T.figGreen; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L.S.x, B.Y(fp)); ctx.lineTo(L.S.x + L.S.w, B.Y(fp)); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('감각 입력 주기', L.S.x + L.S.w - 4, B.Y(fp) - 2);
        }
      }
      if (isFinite(cur.P) && cur.state === 'alt') {
        ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(B.X(st.ta), B.Y(cur.P / 1000), 6, 0, 7); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('선: 감각 입력 없이 τa 만 바꿀 때', L.S.x + 6, L.S.y + 6);
      ctx.fillText('● 지금 설정', L.S.x + 6, L.S.y + 22);
      // 읽기 값
      rP.set(cur.state === 'alt' ? (cur.P / 1000).toFixed(2) + ' s (반주기 ' + (cur.P / 2000).toFixed(2) + ' s)' : '—');
      rS.set(cur.state === 'alt' ? 'F 와 E 가 번갈아 발화' : cur.state === 'one' ? '한쪽만 계속 발화(리듬 없음)' : '둘 다 일정하게 발화(리듬 없음)');
      if (!st.fb) rF.set('끔');
      else {
        var lock = cur.state === 'alt' && Math.abs(cur.P / 1000 - 1 / st.f) < 0.01 * (1 / st.f);
        rF.set((1 / st.f).toFixed(2) + ' s 주기 · ' + (lock ? '리듬이 끌려감(동조)' : '동조되지 않음'));
      }
    }
    function update() { compute(); draw(); }
    api.onResize(draw);

    var sI = api.slider({ id: 'mj-half-center-oscillator-I', label: '하행 입력 I', min: 0.5, max: 2, step: 0.1, value: 1, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.I = v; update(); } });
    var sW = api.slider({ id: 'mj-half-center-oscillator-w', label: '상호 억제 w', min: 0, max: 3, step: 0.1, value: 2, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.w = v; update(); } });
    var sG = api.slider({ id: 'mj-half-center-oscillator-g', label: '순응 세기 g', min: 0, max: 3, step: 0.1, value: 1.5, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.g = v; update(); } });
    var sT = api.slider({ id: 'mj-half-center-oscillator-ta', label: '순응 시간 상수 τa', min: 100, max: 1000, step: 50, value: 300, format: function (v) { return v + ' ms'; }, onInput: function (v) { st.ta = v; update(); } });
    var g1 = api.group();
    var bFb = api.button('감각 되먹임', function () { st.fb = !st.fb; bFb.setAttribute('aria-pressed', String(st.fb)); update(); }, { toggle: true, parent: g1 });
    var sF = api.slider({ id: 'mj-half-center-oscillator-f', label: '감각 입력 빈도', min: 0.4, max: 3, step: 0.05, value: 1.0, format: function (v) { return v.toFixed(2) + ' Hz'; }, onInput: function (v) { st.f = v; if (st.fb) update(); } });
    var sA = api.slider({ id: 'mj-half-center-oscillator-A', label: '감각 입력 세기 A', min: 0, max: 0.6, step: 0.05, value: 0.2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.A = v; if (st.fb) update(); } });
    var g2 = api.group();
    function preset(o) {
      Object.keys(o).forEach(function (k) { st[k] = o[k]; });
      sI.set(st.I); sW.set(st.w); sG.set(st.g); sT.set(st.ta); sF.set(st.f); sA.set(st.A);
      bFb.setAttribute('aria-pressed', String(st.fb));
      update();
    }
    api.button('기본값(활동 B)', function () { preset({ I: 1, w: 2, g: 1.5, ta: 300, fb: false }); }, { parent: g2 });
    api.button('순응 끄기 g = 0', function () { preset({ g: 0, fb: false }); }, { parent: g2 });
    api.button('상호 억제 끄기 w = 0', function () { preset({ w: 0, fb: false }); }, { parent: g2 });

    update();
  },
});
