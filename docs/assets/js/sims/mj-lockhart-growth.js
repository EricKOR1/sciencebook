/* 식물생리학 1 ⑩: 록하트–물 흡수 결합 모형 — 벽 직선과 물 흡수 직선의 교점(정상 생장점)과 세포 부피의 지수 생장 */
Sims.register('mj-lockhart-growth', {
  title: '록하트 식과 물 흡수 — 무엇이 생장을 제한하는가',
  caption: '벽 신장성 φ, 항복 문턱 Y, 상대 수리 전도도 Lr, 삼투압 π, 바깥 수분 퍼텐셜 Ψₒ 를 바꾸어 보자. 왼쪽 그래프의 파란 직선은 벽의 식 rg = φ(Ψp − Y), 초록 직선은 물 흡수의 식 rg = Lr(Ψₒ + π − Ψp)이고, 두 직선의 교점이 정상 생장점이다(본문 ⑩: rg = φLr(Ψₒ + π − Y)/(φ + Lr), Ψp = Y + rg/φ). ' +
    '단추로 산 처리(φ 두 배), 아쿠아포린 닫기(Lr 절반), 가뭄(Ψₒ 를 0.3 MPa 낮춤)을 해 보면, 바로 전의 교점이 옅은 점으로 남아 무엇이 바뀌었는지 비교된다. 오른쪽 그래프는 그 생장 속도로 세포 부피가 지수적으로 커지는 모습(dV/dt = rgV)을 시간 축에 그려 나가며, 조건을 바꿀 때마다 새 곡선이 쌓인다. ' +
    'π·φ·Y·Lr·Ψₒ 는 일정하다고 둔 정상 상태 모형이다(실제 세포는 φ·Y 를 조절하고, 커지는 만큼 용질을 들여와야 π 가 유지된다).',
  init: function (api) {
    var DEF = { phi: 0.6, Y: 0.35, Lr: 1.5, pi: 0.85, po: -0.15 };
    var st = {}; for (var q in DEF) st[q] = DEF[q];
    var prev = null;           // 바로 전 교점
    var runs = [];             // 시간 그래프에 쌓이는 곡선 {rg, t}
    var TMAX = 12, SPEED = 2;  // 시간 축(h), 화면 1 초당 2 h
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.5; }, label: '록하트 직선과 물 흡수 직선, 세포 부피의 시간 변화' });
    var ctx = cv.ctx;
    var rR = api.readout('정상 rg ');
    var rP = api.readout('팽압 Ψp ');
    var rW = api.readout('세포 Ψw (생장으로 생긴 차) ');
    var rD = api.readout('두 배 시간 ');
    var rL = api.readout('주로 제한하는 쪽 ');

    var g1 = api.group();
    var sPhi = api.slider({ parent: g1, id: 'mj-lockhart-growth-phi', label: '벽 신장성 φ (MPa⁻¹h⁻¹)', min: 0.05, max: 2, step: 0.01, value: st.phi,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.phi = v; changed(); } });
    var sY = api.slider({ parent: g1, id: 'mj-lockhart-growth-y', label: '항복 문턱 Y (MPa)', min: 0, max: 0.8, step: 0.01, value: st.Y,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Y = v; changed(); } });
    var sL = api.slider({ parent: g1, id: 'mj-lockhart-growth-lr', label: '상대 수리 전도도 Lr (MPa⁻¹h⁻¹)', min: -1, max: 1, step: 0.001, value: Math.log10(st.Lr),
      format: function (v) { var x = Math.pow(10, v); return x < 1 ? x.toFixed(2) : x.toFixed(x < 10 ? 2 : 1); }, onInput: function (v) { st.Lr = Math.pow(10, v); changed(); } });
    var g2 = api.group();
    var sPi = api.slider({ parent: g2, id: 'mj-lockhart-growth-pi', label: '삼투압 π (MPa)', min: 0.3, max: 1.5, step: 0.01, value: st.pi,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pi = v; changed(); } });
    var sO = api.slider({ parent: g2, id: 'mj-lockhart-growth-po', label: '바깥 수분 퍼텐셜 Ψₒ (MPa)', min: -1, max: 0, step: 0.01, value: st.po,
      format: function (v) { return fs(v, 2); }, onInput: function (v) { st.po = v; changed(); } });
    var g3 = api.group();
    api.button('산 처리(φ × 2)', function () { mark(); setv('phi', Math.min(2, st.phi * 2)); }, { parent: g3 });
    api.button('아쿠아포린 닫기(Lr ÷ 2)', function () { mark(); setv('Lr', Math.max(0.1, st.Lr / 2)); }, { parent: g3 });
    api.button('가뭄(Ψₒ − 0.3)', function () { mark(); setv('po', Math.max(-1, st.po - 0.3)); }, { parent: g3 });
    var g4 = api.group();
    api.button('예제 10 조건', function () { mark(); setAll({ phi: 0.40, Y: 0.40, Lr: 2.0, pi: 0.90, po: -0.10 }); }, { parent: g4, primary: true });
    api.button('처음 값', function () { prev = null; runs = []; setAll(DEF); }, { parent: g4 });

    var lock = false;
    function setv(k, v) {
      lock = true;
      ({ phi: sPhi, Y: sY, pi: sPi, po: sO }[k] || { set: function (x) { sL.set(Math.log10(x)); } }).set(v);
      lock = false; st[k] = v; changed(true);
    }
    function setAll(o) {
      lock = true;
      sPhi.set(o.phi); sY.set(o.Y); sL.set(Math.log10(o.Lr)); sPi.set(o.pi); sO.set(o.po);
      lock = false;
      for (var k in o) st[k] = o[k];   // 단추는 정확한 값을 넣는다(로그 슬라이더 반올림을 거치지 않게)
      changed(true);
    }
    function mark() { var m0 = model(); prev = { x: m0.pp, y: m0.rg }; }
    function fs(v, n) { var s = v.toFixed(n); return v < 0 && +s !== 0 ? s.replace('-', '−') : s; }
    function model() {
      var drive = st.po + st.pi - st.Y;
      var rg = drive > 0 ? st.phi * st.Lr / (st.phi + st.Lr) * drive : 0;
      var pp = drive > 0 ? st.Y + rg / st.phi : Math.max(0, st.po + st.pi);   // 자라지 않으면 바깥과 평형(Ψp = Ψₒ + π, 음이 되면 원형질 분리로 0)
      return { drive: drive, rg: rg, pp: pp, psw: drive > 0 ? pp - st.pi : st.po, gap: rg / st.Lr };
    }
    var m = null;
    function changed(force) {
      if (lock && !force) return;
      m = model();
      rR.set(m.rg.toFixed(3) + ' h⁻¹');
      rP.set(fs(m.pp, 3) + ' MPa');
      rW.set(fs(m.psw, 3) + ' MPa (' + fs(m.gap, 3) + ' MPa 낮음)');
      rD.set(m.rg > 1e-6 ? (Math.LN2 / m.rg).toFixed(1) + ' h' : '자라지 않음');
      var ratio = st.Lr / st.phi;
      rL.set(m.rg <= 0 ? '문턱(Ψₒ + π ≤ Y)' : ratio > 3 ? '벽(Lr/φ = ' + ratio.toFixed(1) + ')' : ratio < 1 / 3 ? '물 흡수(Lr/φ = ' + ratio.toFixed(2) + ')' : '둘 다(Lr/φ = ' + ratio.toFixed(2) + ')');
      // 시간 그래프: 새 곡선을 시작(같은 값이면 그대로)
      var last = runs[runs.length - 1];
      if (!last || Math.abs(last.rg - m.rg) > 1e-9) {
        runs.push({ rg: m.rg, t: api.reduced ? TMAX : 0 });
        if (runs.length > 5) runs.shift();
        if (loop && !api.reduced) loop.play();
      }
      draw();
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h;
      if (w < 560) { lines(T, { x: 0, y: 0, w: w, h: h * 0.58 }); timeG(T, { x: 0, y: h * 0.6, w: w, h: h * 0.4 }); }
      else { lines(T, { x: 0, y: 0, w: w * 0.56, h: h }); timeG(T, { x: w * 0.58, y: 0, w: w * 0.42, h: h }); }
    }
    function axes(T, r, x0, x1, y0, y1, xt, yt, xlab, ylab, xf, yf) {
      var L = r.x + 46, R = r.x + r.w - 10, Tp = r.y + 28, B = r.y + r.h - 34;
      var sx = function (v) { return L + (v - x0) / (x1 - x0) * (R - L); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(xf(v), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(yf(v), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, L, r.y + 16);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 30);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function lines(T, r) {
      var xmax = 1.6, ymax = 0.5;
      if (m.rg > 0.45) ymax = Math.ceil(m.rg / 0.25 + 0.4) * 0.25;
      var yt = []; for (var v = 0; v <= ymax + 1e-9; v += ymax > 0.6 ? 0.25 : 0.1) yt.push(+v.toFixed(2));
      var a = axes(T, r, 0, xmax, 0, ymax, [0, 0.4, 0.8, 1.2, 1.6], yt, '팽압 Ψp (MPa)', '상대 생장 속도 rg (h⁻¹)', function (v) { return v.toFixed(1); }, function (v) { return v.toFixed(2); });
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      // 벽 직선
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(a.sx(0), a.sy(0)); ctx.lineTo(a.sx(st.Y), a.sy(0)); ctx.lineTo(a.sx(xmax), a.sy(st.phi * (xmax - st.Y))); ctx.stroke();
      // 물 흡수 직선
      var pe = st.po + st.pi;   // rg = 0 이 되는 팽압
      ctx.strokeStyle = T.figGreen; ctx.beginPath();
      ctx.moveTo(a.sx(0), a.sy(st.Lr * pe)); ctx.lineTo(a.sx(Math.max(0, pe)), a.sy(0)); ctx.stroke();
      // 이전 교점
      if (prev) {
        ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.6;
        ctx.beginPath(); ctx.arc(a.sx(prev.x), a.sy(prev.y), 5.5, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(a.sx(prev.x), a.sy(prev.y)); ctx.lineTo(a.sx(m.pp), a.sy(m.rg)); ctx.stroke(); ctx.setLineDash([]);
      }
      // 교점
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(a.sx(m.pp), a.sy(m.rg)); ctx.lineTo(a.sx(m.pp), a.B); ctx.moveTo(a.sx(m.pp), a.sy(m.rg)); ctx.lineTo(a.L, a.sy(m.rg)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.strokeStyle = T.paper; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(a.sx(m.pp), a.sy(m.rg), 6.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.restore();
      // 이름표
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.paper; ctx.globalAlpha = 0.85; ctx.fillRect(a.L + 3, a.Tp + 3, Math.min(190, a.R - a.L - 6), 46); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figBlue; ctx.fillText('벽: φ(Ψp − Y)', a.L + 8, a.Tp + 14);
      ctx.fillStyle = T.figGreen; ctx.fillText('물 흡수: Lr(Ψₒ + π − Ψp)', a.L + 8, a.Tp + 29);
      ctx.fillStyle = T.figRed; ctx.fillText('● 정상 생장점' + (prev ? '   ● (회색) 바로 전' : ''), a.L + 8, a.Tp + 44);
    }
    function timeG(T, r) {
      var ymax = 1;
      runs.forEach(function (u) { ymax = Math.max(ymax, Math.exp(u.rg * u.t)); });
      ymax = ymax <= 2 ? 2 : ymax <= 4 ? 4 : ymax <= 8 ? 8 : 16;   // 16 배를 넘는 부분은 칸 밖으로 잘린다
      var yt = []; var stp = ymax <= 2 ? 0.25 : ymax <= 4 ? 0.5 : ymax <= 8 ? 1 : 2;
      for (var v = 1; v <= ymax + 1e-9; v += stp) yt.push(+v.toFixed(2));
      var a = axes(T, r, 0, TMAX, 1, ymax, [0, 3, 6, 9, 12], yt, '시간 (h)', '세포 부피 (처음 = 1)', function (v) { return String(v); }, function (v) { return v % 1 ? v.toFixed(2) : String(v); });
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      runs.forEach(function (u, i) {
        var lastOne = i === runs.length - 1;
        ctx.strokeStyle = lastOne ? T.figRed : T.figMuted; ctx.lineWidth = lastOne ? 2.6 : 1.6; ctx.globalAlpha = lastOne ? 1 : 0.7;
        ctx.beginPath();
        for (var j = 0; j <= 120; j++) { var t = u.t * j / 120, y = Math.exp(u.rg * t); if (j) ctx.lineTo(a.sx(t), a.sy(y)); else ctx.moveTo(a.sx(t), a.sy(y)); }
        ctx.stroke(); ctx.globalAlpha = 1;
        if (lastOne) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(a.sx(u.t), a.sy(Math.exp(u.rg * u.t)), 4.5, 0, 2 * Math.PI); ctx.fill(); }
      });
      ctx.restore();
      // 세포 그림(길이 방향으로만 자란다고 본 모식)
      var u = runs[runs.length - 1];
      if (u) {
        var V = Math.exp(u.rg * u.t), len = Math.min(a.R - a.L - 30, 28 * Math.min(V, 8));
        var cy = a.Tp + 16, x0 = a.L + 10;
        ctx.fillStyle = T.figSoftGreen; ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8;
        ctx.fillRect(x0, cy - 7, len, 14); ctx.strokeRect(x0, cy - 7, len, 14);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('t = ' + u.t.toFixed(1) + ' h', x0, cy + 24);
      }
    }
    var loop = api.loop(function (dt) {
      var u = runs[runs.length - 1];
      if (!u || u.t >= TMAX) { loop.pause(); return; }
      u.t = Math.min(TMAX, u.t + dt * SPEED); draw();
    });
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    changed(true);
  }
});
