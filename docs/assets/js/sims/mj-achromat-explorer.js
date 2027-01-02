/* 광학 1 ⑩: 색지움 이중 렌즈와 색 초점 이동 탐색기 — 셀마이어 분산식, 굴절력 분배, 2차 스펙트럼 */
Sims.register('mj-achromat-explorer', {
  title: '색지움 이중 렌즈와 색 초점 이동',
  caption: '크라운 유리와 플린트 유리를 고르고 전체 초점 거리를 정하면 색지움 조건 P₁/V₁ + P₂/V₂ = 0 으로 두 렌즈의 굴절력이 정해진다. ‘플린트 굴절력’ 막대로 P₂ 를 그 값의 0 배(크라운 단렌즈)에서 1.5 배까지 바꾸면 크라운이 나머지 P₁ = P − P₂ 를 맡는다. ' +
    '위 그래프는 파장에 따른 초점 이동 f(λ) − (f_F + f_C)/2 이다: 단렌즈(회색)는 파장이 길수록 초점이 멀어지는 단조 곡선, 색지움 렌즈는 F 선(486 nm)과 C 선(656 nm)에서 0 을 지나는 U 자 꼴이 되고 그 바닥의 깊이가 2차 스펙트럼이다. ' +
    '아래는 빨강·초록·파랑 평행광이 축과 만나는 곳을 확대해 보인 것이다. 두 렌즈는 맞붙인 얇은 렌즈로 보았고 굴절률은 유리 회사의 셀마이어 식으로 계산했다(n_d, V_d 는 그 값에서 구함).',
  init: function (api) {
    var GL = {   // 셀마이어 계수 (λ: μm)
      BK7: [1.03961212, 0.231792344, 1.01046945, 0.00600069867, 0.0200179144, 103.560653],
      K5: [1.08511833, 0.199562005, 0.930511663, 0.00661099503, 0.024110866, 111.982777],
      SK16: [1.34317774, 0.241144399, 0.994317969, 0.00704687339, 0.0229005, 92.7508526],
      F2: [1.34533359, 0.209073176, 0.937357162, 0.00997743871, 0.0470450767, 111.886764],
      SF11: [1.73759695, 0.313747346, 1.89878101, 0.013188707, 0.0623068142, 155.23629],
    };
    var LF = 486.1327, LD = 587.5618, LC = 656.2725, LE = 546.074;
    var st = { cr: 'BK7', fl: 'F2', f: 100, r: 1, zoom: false };
    function n(g, lam) { var c = GL[g], l2 = (lam / 1000) * (lam / 1000); return Math.sqrt(1 + c[0] * l2 / (l2 - c[3]) + c[1] * l2 / (l2 - c[4]) + c[2] * l2 / (l2 - c[5])); }
    function V(g) { return (n(g, LD) - 1) / (n(g, LF) - n(g, LC)); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '파장별 초점 이동 곡선과 확대한 초점 위치' });
    var ctx = cv.ctx;
    var rG = api.readout('크라운 · 플린트 (n_d, V_d)');
    var rP = api.readout('P₁ · P₂ (D) / f₁ · f₂ (mm)');
    var rA = api.readout('P₁/V₁ + P₂/V₂');
    var rS = api.readout('f_C − f_F · 2차 스펙트럼');
    var g1 = api.group();
    var cb = ['BK7', 'K5', 'SK16'].map(function (g) { return api.button('크라운 ' + g, function () { st.cr = g; sync(); draw(); }, { toggle: true, pressed: g === st.cr, parent: g1 }); });
    var g2 = api.group();
    var fb = ['F2', 'SF11'].map(function (g) { return api.button('플린트 ' + g, function () { st.fl = g; sync(); draw(); }, { toggle: true, pressed: g === st.fl, parent: g2 }); });
    api.slider({ id: 'mj-achromat-explorer-f', label: '전체 초점 거리 f (d 선 근처)', min: 50, max: 500, step: 1, value: st.f, format: function (v) { return v.toFixed(0) + ' mm'; }, onInput: function (v) { st.f = v; draw(); } });
    var sR = api.slider({ id: 'mj-achromat-explorer-r', label: '플린트 굴절력 P₂ (색지움 값의 몇 배)', min: 0, max: 1.5, step: 0.01, value: st.r, format: function (v) { return v.toFixed(2) + ' 배'; }, onInput: function (v) { st.r = v; draw(); } });
    var g3 = api.group();
    api.button('색지움 조건으로 맞추기', function () { sR.set(1); }, { parent: g3, primary: true });
    var zb = api.button('세로축 확대(이중 렌즈에 맞춤)', function () { st.zoom = !st.zoom; zb.setAttribute('aria-pressed', st.zoom); draw(); }, { toggle: true, pressed: false, parent: g3 });
    function sync() {
      cb.forEach(function (b, i) { b.setAttribute('aria-pressed', ['BK7', 'K5', 'SK16'][i] === st.cr); });
      fb.forEach(function (b, i) { b.setAttribute('aria-pressed', ['F2', 'SF11'][i] === st.fl); });
    }
    function design() {
      var V1 = V(st.cr), V2 = V(st.fl), P = 1000 / st.f;          // D
      var P2a = -P * V2 / (V1 - V2), P2 = st.r * P2a, P1 = P - P2;
      var nd1 = n(st.cr, LD), nd2 = n(st.fl, LD);
      function Pl(lam) { return P1 * (n(st.cr, lam) - 1) / (nd1 - 1) + P2 * (n(st.fl, lam) - 1) / (nd2 - 1); }
      function Ps(lam) { return P * (n(st.cr, lam) - 1) / (nd1 - 1); }          // 같은 P 의 크라운 단렌즈
      return { V1: V1, V2: V2, P: P, P1: P1, P2: P2, fl: function (lam) { return 1000 / Pl(lam); }, fs: function (lam) { return 1000 / Ps(lam); } };
    }
    function fmt(v, k) { var t = v.toFixed(k); if (/^-0\.?0*$/.test(t)) t = t.slice(1); return t.replace('-', '−'); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var d = design();
      var refL = (d.fl(LF) + d.fl(LC)) / 2, refS = (d.fs(LF) + d.fs(LC)) / 2;
      var lams = [], i;
      for (i = 0; i <= 150; i++) lams.push(400 + 2 * i);
      var yl = lams.map(function (l) { return d.fl(l) - refL; }), ysg = lams.map(function (l) { return d.fs(l) - refS; });
      var mx = st.zoom ? Math.max.apply(null, yl.map(Math.abs)) : Math.max.apply(null, ysg.concat(yl).map(Math.abs));
      mx = Math.max(mx * 1.1, 0.002);
      var P1 = { x: 56, y: 26, w: w - 72, h: h * 0.5 - 40 };
      var X = function (l) { return P1.x + (l - 400) / 300 * P1.w; }, Y = function (v) { return P1.y + P1.h / 2 - v / mx * P1.h / 2; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [400, 450, 500, 550, 600, 650, 700].forEach(function (l) { ctx.beginPath(); ctx.moveTo(X(l), P1.y); ctx.lineTo(X(l), P1.y + P1.h); ctx.stroke(); ctx.fillText(String(l), X(l), P1.y + P1.h + 14); });
      var step = niceStep(mx / 2);
      ctx.textAlign = 'right';
      for (var v = -Math.floor(mx / step) * step; v <= mx + 1e-12; v += step) { ctx.beginPath(); ctx.moveTo(P1.x, Y(v)); ctx.lineTo(P1.x + P1.w, Y(v)); ctx.stroke(); ctx.fillText(tick(v, step), P1.x - 4, Y(v) + 4); }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(P1.x, P1.y, P1.w, P1.h);
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(P1.x, Y(0)); ctx.lineTo(P1.x + P1.w, Y(0)); ctx.stroke();
      [[LF, T.figBlue, 'F'], [LD, T.figAmber, 'd'], [LC, T.figRed, 'C']].forEach(function (a) {
        ctx.strokeStyle = a[1]; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(a[0]), P1.y); ctx.lineTo(X(a[0]), P1.y + P1.h); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = a[1]; ctx.textAlign = 'center'; ctx.font = '600 11px ' + T.fontBody; ctx.fillText(a[2], X(a[0]), P1.y - 4);
      });
      ctx.save(); ctx.beginPath(); ctx.rect(P1.x, P1.y, P1.w, P1.h); ctx.clip();
      line(ysg, T.figMuted, 2, [6, 4]); line(yl, T.figViolet, 2.6, []);
      ctx.restore();
      function line(arr, col, wd, dash) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath(); arr.forEach(function (v, k) { var x = X(lams[k]), y = Y(v); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.setLineDash([]); }
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figInk; ctx.fillText('초점 이동 f(λ) − (f_F + f_C)/2  (mm)', P1.x, 14);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('파장 λ (nm)', P1.x + P1.w, P1.y + P1.h + 28);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figViolet; ctx.fillText('이중 렌즈', P1.x + 6, P1.y + 14);
      ctx.fillStyle = T.figMuted; ctx.fillText('크라운 단렌즈(같은 f) ' + (st.zoom ? '— 확대하면 대부분 밖으로 나간다' : ''), P1.x + 6, P1.y + 30);
      // 색지움 상태
      var cond = d.P1 / d.V1 + d.P2 / d.V2;
      var ok = Math.abs(cond) < 1e-3 * d.P;
      ctx.textAlign = 'right'; ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = ok ? T.figGreen : T.figRed;
      ctx.fillText(ok ? '색지움 조건 만족: F·C 초점 일치' : (st.r === 0 ? '플린트 없음(단렌즈)' : '색지움 조건에서 벗어남'), P1.x + P1.w - 6, P1.y + 16);
      // 아래: 초점 위치 확대 그림
      var y0 = P1.y + P1.h + 46, H2 = h - y0 - 30;
      var zs = { F: d.fl(LF), e: d.fl(LE), C: d.fl(LC) };
      var zmin = Math.min(zs.F, zs.e, zs.C), zmaxv = Math.max(zs.F, zs.e, zs.C);
      var span = Math.max(zmaxv - zmin, 0.02) * 1.6, zc = (zmin + zmaxv) / 2;
      var L0 = zc - span / 2, L1 = zc + span / 2;
      var lensX = 30, boxX = narrow ? w * 0.36 : w * 0.45, boxW = w - boxX - 16;
      var axY = y0 + H2 / 2;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('평행광이 축과 만나는 곳 (오른쪽 상자: 확대)', 16, y0 - 12);
      // 렌즈(모식)
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(lensX + 8, axY, 7, H2 / 2 - 6, 0, 0, 7); ctx.fill(); ctx.stroke();
      if (d.P2 !== 0) { ctx.fillStyle = T.figSoftViolet; ctx.strokeStyle = T.figViolet; ctx.fillRect(lensX + 15, axY - H2 / 2 + 8, 8, H2 - 16); ctx.strokeRect(lensX + 15, axY - H2 / 2 + 8, 8, H2 - 16); }
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(lensX, axY); ctx.lineTo(w - 16, axY); ctx.stroke(); ctx.setLineDash([]);
      var hy = H2 / 2 - 12;
      // 렌즈에서 상자 왼쪽까지 모이는 광선(모식, 상자 안에서 실제 비율로 확대)
      [['F', T.figBlue], ['e', T.figGreen], ['C', T.figRed]].forEach(function (a) {
        ctx.strokeStyle = a[1]; ctx.lineWidth = 1.3;
        [1, -1].forEach(function (s) {
          ctx.beginPath(); ctx.moveTo(4, axY - s * hy); ctx.lineTo(lensX + 20, axY - s * hy); ctx.lineTo(boxX, axY - s * hy * 0.35); ctx.stroke();
        });
      });
      ctx.fillStyle = T.figPaper; ctx.fillRect(boxX, y0, boxW, H2); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(boxX, y0, boxW, H2);
      var Xb = function (z) { return boxX + (z - L0) / (L1 - L0) * boxW; };
      var slope = 0.6 * H2 / boxW;   // 상자 안 광선 기울기(그림용)
      ctx.save(); ctx.beginPath(); ctx.rect(boxX, y0, boxW, H2); ctx.clip();
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(boxX, axY); ctx.lineTo(boxX + boxW, axY); ctx.stroke(); ctx.setLineDash([]);
      // C 는 굵게 먼저, F 는 점선으로 맨 위에: 색지움 상태에서 두 선이 겹쳐도 둘 다 보인다
      [['C', T.figRed, 4, [], 6], ['e', T.figGreen, 1.8, [], 4], ['F', T.figBlue, 1.8, [6, 4], 3.2]].forEach(function (a) {
        var xz = Xb(zs[a[0]]);
        ctx.strokeStyle = a[1]; ctx.lineWidth = a[2]; ctx.setLineDash(a[3]);
        [1, -1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(boxX, axY - s * (xz - boxX) * slope); ctx.lineTo(boxX + boxW, axY + s * (boxX + boxW - xz) * slope); ctx.stroke(); });
        ctx.setLineDash([]);
        ctx.fillStyle = a[1]; ctx.beginPath(); ctx.arc(xz, axY, a[4], 0, 7); ctx.fill();
      });
      ctx.restore();
      // 상자 눈금
      var tk = niceStep(span / 4);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center'; ctx.strokeStyle = T.figInk;
      for (var z = Math.ceil(L0 / tk) * tk; z <= L1; z += tk) { var xx = Xb(z); ctx.beginPath(); ctx.moveTo(xx, y0 + H2); ctx.lineTo(xx, y0 + H2 + 4); ctx.stroke(); ctx.fillText(tick(z, tk), xx, y0 + H2 + 16); }
      ctx.textAlign = 'right'; ctx.fillText('렌즈에서 거리 (mm)', boxX + boxW, y0 + H2 + 28);
      ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
      [['F', T.figBlue, '파랑 F 486 nm (점선)', 'F 점선'], ['e', T.figGreen, '초록 e 546 nm', 'e'], ['C', T.figRed, '빨강 C 656 nm (굵은 선)', 'C 굵게']].forEach(function (a, k) { ctx.fillStyle = a[1]; ctx.fillText(narrow ? a[3] : a[2], boxX - 8, y0 + 14 + 15 * k); });
      // 읽은 값
      rG.set(st.cr + ' (' + n(st.cr, LD).toFixed(4) + ', ' + d.V1.toFixed(2) + ') · ' + st.fl + ' (' + n(st.fl, LD).toFixed(4) + ', ' + d.V2.toFixed(2) + ')');
      rP.set(fmt(d.P1, 2) + ' · ' + fmt(d.P2, 2) + ' D / ' + fmt(1000 / d.P1, 1) + ' · ' + (Math.abs(d.P2) < 1e-9 ? '∞' : fmt(1000 / d.P2, 1)) + ' mm');
      rA.set(fmt(cond, 4) + ' D' + (ok ? ' (= 0)' : ''));
      var minv = Math.min.apply(null, yl);
      rS.set(fmt(zs.C - zs.F, 3) + ' mm · 바닥 깊이 ' + fmt(-minv, 3) + ' mm (λ ≈ ' + lams[yl.indexOf(minv)] + ' nm)');
    }
    function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function tick(v, step) { var k = Math.max(0, -Math.floor(Math.log10(step) + 1e-9)); return (Math.abs(v) < step / 1e6 ? 0 : v).toFixed(k).replace('-', '−'); }
    api.onResize(draw);
    draw();
  },
});
