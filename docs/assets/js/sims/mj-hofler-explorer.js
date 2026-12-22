/* 식물생리학 1 ⑥: 회플러 도표 조작기 — 체적 탄성 계수 ε, 초기 원형질 분리 때 삼투압 π₀, 바깥 수분 퍼텐셜, 반사 계수 σ 로 세포의 평형 부피·팽압·용질 퍼텐셜을 읽는다 */
Sims.register('mj-hofler-explorer', {
  title: '회플러 도표 조작기 — 벽의 단단함과 세포의 부피',
  caption: '체적 탄성 계수 ε, 초기 원형질 분리 때의 삼투압 π₀, 바깥 수분 퍼텐셜 Ψₒ 를 바꾸어 보자. 곡선은 본문 ⑥의 세포 모형 Ψp = ε ln v (v ≥ 1, 그 아래에서는 0), Ψs = −π₀/v, Ψw = Ψp + Ψs 이고(v = V/V₀), 주황 수평선과 Ψw 곡선의 교점이 평형 부피이다. ' +
    'ε 를 바꾸면 완전 팽윤 부피와 팽압 상실까지 잃는 물의 비율 1 − 1/v(완전)이 달라진다. ‘기록’을 누르면 지금 ε 와 잃는 물의 비율이 오른쪽 아래 그래프에 점으로 쌓인다. ' +
    '바깥 용질이 막을 조금 지나면(σ < 1) 처음 순간 세포가 느끼는 바깥 퍼텐셜은 σΨₒ 로 본다(바깥 Ψ 가 모두 용질 몫이라고 가정; 용질이 들어와 원형질 분리가 회복되는 시간 변화는 넣지 않았다). ε 는 부피 범위 안에서 일정, 원형질체 안 용질의 양은 일정하다고 두었다. 세포 그림의 크기 변화는 과장한 모식이다.',
  init: function (api) {
    var DEF = { eps: 8, p0: 1.2, po: -0.4, sig: 1 };
    var st = { eps: DEF.eps, p0: DEF.p0, po: DEF.po, sig: DEF.sig };
    var rec = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.56; }, label: '회플러 도표와 세포 그림' });
    var ctx = cv.ctx;
    var rV = api.readout('평형 상대 부피 v ');
    var rP = api.readout('Ψp · Ψs ');
    var rS = api.readout('상태 ');
    var rF = api.readout('완전 팽윤 v · 팽압 상실까지 잃는 물 ');

    var g1 = api.group();
    var sE = api.slider({ parent: g1, id: 'mj-hofler-explorer-eps', label: '체적 탄성 계수 ε (MPa)', min: 1, max: 50, step: 0.5, value: st.eps,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.eps = v; update(); } });
    var sP = api.slider({ parent: g1, id: 'mj-hofler-explorer-p0', label: '초기 원형질 분리 때 삼투압 π₀ (MPa)', min: 0.3, max: 3, step: 0.05, value: st.p0,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.p0 = v; update(); } });
    var g2 = api.group();
    var sO = api.slider({ parent: g2, id: 'mj-hofler-explorer-po', label: '바깥 수분 퍼텐셜 Ψₒ (MPa)', min: -3, max: 0, step: 0.05, value: st.po,
      format: function (v) { return fs(v, 2); }, onInput: function (v) { st.po = v; update(); } });
    var sS = api.slider({ parent: g2, id: 'mj-hofler-explorer-sig', label: '바깥 용질의 반사 계수 σ', min: 0, max: 1, step: 0.05, value: st.sig,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sig = v; update(); } });
    var g3 = api.group();
    api.button('기록', function () {
      var m = model();
      rec.push({ eps: st.eps, lost: m.lost }); if (rec.length > 24) rec.shift(); draw();
    }, { parent: g3, primary: true });
    api.button('기록 지우기', function () { rec = []; draw(); }, { parent: g3 });
    api.button('예제 6 조건', function () { setAll(10, 1.0, -0.5, 1); }, { parent: g3 });
    api.button('처음 값', function () { setAll(DEF.eps, DEF.p0, DEF.po, DEF.sig); }, { parent: g3 });

    function setAll(e, p, o, s) {
      sE.set(e); sP.set(p); sO.set(o); sS.set(s);
      st.eps = e; st.p0 = p; st.po = o; st.sig = s; update();
    }
    function fs(v, n) { var s = v.toFixed(n); if (+s === 0) s = (0).toFixed(n); return v < 0 && +s !== 0 ? s.replace('-', '−') : s; }
    function psiW(v) { return (v >= 1 ? st.eps * Math.log(v) : 0) - st.p0 / v; }
    function solve(target) {
      var a = 0.02, b = 6;
      for (var i = 0; i < 100; i++) { var m = 0.5 * (a + b); if (psiW(m) < target) a = m; else b = m; }
      return 0.5 * (a + b);
    }
    var m = null;
    function model() {
      var eff = st.sig * st.po;
      var v = solve(eff), vf = solve(0);
      var pp = v >= 1 ? st.eps * Math.log(v) : 0;
      return { eff: eff, v: v, vf: vf, pp: pp, ps: -st.p0 / v, lost: 1 - 1 / vf };
    }
    function update() {
      m = model();
      rV.set(m.v.toFixed(3) + (st.sig < 1 ? ' (바깥 유효 ' + fs(m.eff, 2) + ' MPa)' : ''));
      rP.set(fs(m.pp, 2) + ' · ' + fs(m.ps, 2) + ' MPa');
      var state = Math.abs(m.v - 1) < 0.0015 ? '초기 원형질 분리(팽압 0)' : m.v > 1 ? (Math.abs(m.eff) < 1e-9 ? '완전 팽윤' : '부분 팽윤') : '원형질 분리';
      rS.set(state);
      rF.set(m.vf.toFixed(3) + ' · ' + (100 * m.lost).toFixed(1) + ' %');
      draw();
    }
    function nice(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e; }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h;
      if (w < 560) {
        hofler(T, { x: 0, y: 0, w: w, h: h * 0.56 });
        cellPic(T, { x: 0, y: h * 0.58, w: w * 0.48, h: h * 0.42 });
        recPlot(T, { x: w * 0.5, y: h * 0.58, w: w * 0.5, h: h * 0.42 });
      } else {
        hofler(T, { x: 0, y: 0, w: w * 0.6, h: h });
        cellPic(T, { x: w * 0.62, y: 0, w: w * 0.38, h: h * 0.5 });
        recPlot(T, { x: w * 0.62, y: h * 0.5, w: w * 0.38, h: h * 0.5 });
      }
    }
    function axes(T, r, x0, x1, y0, y1, xt, yt, xlab, ylab, xf, yf) {
      var L = r.x + 44, R = r.x + r.w - 10, Tp = r.y + 26, B = r.y + r.h - 34;
      var sx = function (v) { return L + (v - x0) / (x1 - x0) * (R - L); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(xf(v), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(yf(v), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, L, r.y + 15);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 30);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function ticks(a, b, n) { var s = nice((b - a) / n), out = []; for (var v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(6)); return out; }
    function hofler(T, r) {
      var xmin = Math.min(0.9, m.v - 0.05), xmax = Math.max(1.12, m.vf + 0.03);
      xmin = Math.floor(xmin * 20) / 20; xmax = Math.ceil(xmax * 50) / 50;
      var ym = Math.max(st.p0 / xmin, Math.abs(m.eff), 1) * 1.08;
      var yt = ticks(-ym, ym, 6);
      var a = axes(T, r, xmin, xmax, -ym, ym, ticks(xmin, xmax, 5), yt, '상대 부피 v = V/V₀', '퍼텐셜 (MPa)', function (v) { return v.toFixed(2); }, function (v) { return fs(v, Math.abs(v) < 1 && v !== 0 ? 1 : (Number.isInteger(v) ? 0 : 1)); });
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      // 0 선, v = 1 선
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.L, a.sy(0)); ctx.lineTo(a.R, a.sy(0)); ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(a.sx(1), a.Tp); ctx.lineTo(a.sx(1), a.B); ctx.stroke(); ctx.setLineDash([]);
      function curve(fn, col, wd) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath();
        for (var i = 0; i <= 300; i++) { var v = xmin + (xmax - xmin) * i / 300, y = fn(v); if (i) ctx.lineTo(a.sx(v), a.sy(y)); else ctx.moveTo(a.sx(v), a.sy(y)); }
        ctx.stroke();
      }
      curve(function (v) { return v >= 1 ? st.eps * Math.log(v) : 0; }, T.figBlue, 2.4);
      curve(function (v) { return -st.p0 / v; }, T.figRed, 2.4);
      curve(psiW, T.figViolet, 2.8);
      // 바깥 수평선
      ctx.setLineDash([7, 4]); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(a.L, a.sy(m.eff)); ctx.lineTo(a.R, a.sy(m.eff)); ctx.stroke();
      ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(a.sx(m.v), a.sy(m.ps)); ctx.lineTo(a.sx(m.v), a.sy(Math.max(m.pp, m.eff))); ctx.stroke(); ctx.setLineDash([]);
      [[m.eff, T.figViolet], [m.pp, T.figBlue], [m.ps, T.figRed]].forEach(function (p) {
        ctx.fillStyle = p[1]; ctx.strokeStyle = T.paper; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(a.sx(m.v), a.sy(p[0]), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
      // 완전 팽윤 점
      ctx.fillStyle = T.paper; ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.sx(m.vf), a.sy(0), 4.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.restore();
      // 범례
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = a.L + 6, ly = a.Tp + 14;
      [['Ψp', T.figBlue], ['Ψs', T.figRed], ['Ψw', T.figViolet], ['바깥' + (st.sig < 1 ? ' σΨₒ' : ' Ψₒ'), T.figAmber]].forEach(function (it, i) {
        ctx.fillStyle = it[1]; ctx.fillRect(lx + i * 58, ly - 8, 14, 4); ctx.fillText(it[0], lx + i * 58 + 18, ly - 3);
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('v = 1', a.sx(1), a.B - 6);
    }
    function cellPic(T, r) {
      var cx = r.x + r.w / 2, cy = r.y + r.h / 2 + 6;
      var base = Math.min(r.w * 0.34, r.h * 0.34);
      var amp = 4;  // 부피 변화 과장 배율(선 길이)
      var sw = 1 + amp * (Math.cbrt(Math.max(m.v, 1)) - 1);
      sw = Math.min(sw, (r.w / 2 - 6) / (base * 1.15), (r.h / 2 - 24) / (base * 0.85));   // 칸 밖으로 넘치지 않게
      var wx = base * 1.15 * sw, wy = base * 0.85 * sw;
      ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 6;
      roundRect(cx - wx, cy - wy, 2 * wx, 2 * wy, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figSoftViolet; ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2;
      if (m.v >= 1) {
        roundRect(cx - wx + 4, cy - wy + 4, 2 * wx - 8, 2 * wy - 8, 5); ctx.fill(); ctx.stroke();
        if (m.pp > 0.02) {
          ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 2;
          var k = Math.min(1, m.pp / 1.2);
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
            var x1 = cx + d[0] * wx * 0.35, y1 = cy + d[1] * wy * 0.35, x2 = cx + d[0] * (wx * (0.4 + 0.45 * k)), y2 = cy + d[1] * (wy * (0.4 + 0.45 * k));
            arrow(x1, y1, x2, y2);
          });
        }
      } else {
        var s = 1 - amp * (1 - Math.cbrt(m.v)); s = Math.max(0.3, s);
        ctx.beginPath(); ctx.ellipse(cx, cy, (wx - 4) * s, (wy - 4) * s, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('세포 모식(크기 변화 과장)', cx, r.y + 15);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(m.v >= 1 ? (m.pp > 0.02 ? '빨간 화살표: 팽압' : '팽압 거의 0') : '원형질체가 벽에서 떨어짐', cx, r.y + r.h - 12);
    }
    function recPlot(T, r) {
      var a = axes(T, r, 0, 50, 0, 40, [0, 10, 20, 30, 40, 50], [0, 10, 20, 30, 40], 'ε (MPa)', '잃는 물 (%) — 기록', function (v) { return String(v); }, function (v) { return String(v); });
      if (!rec.length) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('‘기록’을 누르면', (a.L + a.R) / 2, (a.Tp + a.B) / 2 - 7);
        ctx.fillText('점이 쌓인다', (a.L + a.R) / 2, (a.Tp + a.B) / 2 + 9);
      }
      rec.forEach(function (p) {
        ctx.fillStyle = T.figViolet; ctx.strokeStyle = T.paper; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(a.sx(p.eps), a.sy(Math.min(40, 100 * p.lost)), 4.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
    }
    function roundRect(x, y, w, h, rr) {
      ctx.beginPath(); ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
      ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h); ctx.lineTo(x + rr, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rr); ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.closePath();
    }
    function arrow(x1, y1, x2, y2) {
      var an = Math.atan2(y2 - y1, x2 - x1), hd = 7;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - hd * Math.cos(an), y2 - hd * Math.sin(an)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(an - 0.45), y2 - hd * Math.sin(an - 0.45)); ctx.lineTo(x2 - hd * Math.cos(an + 0.45), y2 - hd * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill();
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
