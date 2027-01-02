/* 전자기학 10 전기역학과 상대성 이론: 기준틀을 바꾸면 전기장과 자기장이 섞인다 — 두 불변량 E² − c²B², E·B (3D) */
Sims.register('mj-field-boost-invariants', {
  title: '기준틀을 바꾸면 섞이는 E 와 B — 두 불변량',
  caption: '"조절할 것"을 고른 뒤 세 슬라이더(크기, 방위각, 고도각)로 실험실의 E(파랑), cB(빨강, E 와 같은 단위 V/m), 부스트 속도 β 와 방향을 정해 보자. 위 장면은 실험실 S, 아래 장면은 S 에 대해 속도 v(회색)로 움직이는 기준틀 S′ 의 장으로, 두 장면은 함께 돌아간다. 변환은 E′∥ = E∥, E′⊥ = γ(E + v×B)⊥, cB′⊥ = γ(cB − v×E/c)⊥ 로 계산했다. 어떤 부스트를 골라도 읽기 값의 E² − c²B² 과 E·B 는 두 기준틀에서 같다. 세 버튼은 불변량이 허락할 때만 켜진다: E·B = 0 이고 E < cB 이면 v = E×B/B² 로 자기장만, E > cB 이면 v = c²E×B/E² 로 전기장만 남기고, E×B ≠ 0 이면 β/(1 + β²) = c|E×B|/(E² + c²B²) 의 작은 근으로 E′ ∥ B′ 를 만든다. 화살표 길이는 두 장면에서 같은 눈금이며 가장 긴 화살표에 맞춰 자동으로 정한다.',
  init: function (api) {
    var C = 2.998e8, D2R = Math.PI / 180;
    // 각 벡터: 크기(E·cB 는 V/m, 부스트는 β), 방위각 φ(xy 평면, +x 에서), 고도각(+z 쪽)
    var st = { sel: 'E', E: { m: 4.0e5, az: 90, el: 0 }, B: { m: 5.996e5, az: 0, el: 90 }, V: { m: 0.6, az: 0, el: 0 } };

    function vec(o) { var ca = Math.cos(o.el * D2R); return [o.m * ca * Math.cos(o.az * D2R), o.m * ca * Math.sin(o.az * D2R), o.m * Math.sin(o.el * D2R)]; }
    function setVec(o, v) {
      var m = Math.hypot(v[0], v[1], v[2]); o.m = m;
      if (m > 0) { o.el = Math.asin(Math.max(-1, Math.min(1, v[2] / m))) / D2R; o.az = Math.atan2(v[1], v[0]) / D2R; }
    }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function add(a, b, k) { return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; }
    function sc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function norm(a) { return Math.hypot(a[0], a[1], a[2]); }
    function boost(E, cB, bv) {
      var b = norm(bv);
      if (b < 1e-12) return [E.slice(), cB.slice()];
      var n = sc(bv, 1 / b), g = 1 / Math.sqrt(1 - b * b);
      var Ep = sc(n, dot(E, n)), Bp = sc(n, dot(cB, n));
      var E2 = add(Ep, add(add(E, Ep, -1), cross(bv, cB), 1), g);
      var B2 = add(Bp, add(add(cB, Bp, -1), cross(bv, E), -1), g);
      return [E2, B2];
    }

    var view = { yaw: 0.65, pitch: 0.38 }, SA = null, SB = null;
    function syncView(S) {
      if (S.yaw !== view.yaw || S.pitch !== view.pitch) {
        view.yaw = S.yaw; view.pitch = S.pitch;
        var o = S === SA ? SB : SA;
        if (o) { o.yaw = view.yaw; o.pitch = view.pitch; o.redraw(); }
      }
    }
    var cur = null;
    function compute() {
      var E = vec(st.E), cB = vec(st.B), bv = vec(st.V), r = boost(E, cB, bv);
      cur = { E: E, cB: cB, bv: bv, E2: r[0], B2: r[1] };
      var mx = Math.max(norm(E), norm(cB), norm(r[0]), norm(r[1]), 1);
      cur.k = 1.55 / mx;
    }
    function axesG(g, T) {
      g.line([-0.4, 0, 0], [1.9, 0, 0], T.figLine, { width: 1 }); g.text([2.05, 0, 0], 'x', { color: T.figMuted, size: 12 });
      g.line([0, -0.4, 0], [0, 1.9, 0], T.figLine, { width: 1 }); g.text([0, 2.05, 0], 'y', { color: T.figMuted, size: 12 });
      g.line([0, 0, -0.4], [0, 0, 1.9], T.figLine, { width: 1 }); g.text([0, 0, 2.05], 'z', { color: T.figMuted, size: 12 });
    }
    function arrowG(g, v, k, col, lab, T) {
      var p = sc(v, k);
      if (norm(p) < 0.04) { g.sphere([0, 0, 0], 0.06, col, { flat: true }); return; }
      g.arrow([0, 0, 0], p, col, { width: 3.2, head: 12 });
      g.text(add(p, sc(p, 1 / norm(p)), 0.28), lab, { color: col, size: 14, bold: true });
    }
    function mk(isPrime) {
      return api.scene3d({
        aspect: function (w) { return w < 560 ? 0.8 : 0.46; }, yaw: view.yaw, pitch: view.pitch, dist: 10, scale: 0.2,
        viewButtons: !isPrime,
        label: isPrime ? '움직이는 기준틀 S′ 의 전기장과 자기장 화살표' : '실험실 기준틀 S 의 전기장과 자기장 화살표',
        draw: function (g0, T, S) {
          syncView(S);
          // 물리 좌표(x, y, z 위) → 장면 좌표(x 오른쪽, y 위, z 보는 사람 쪽): (x, z, −y), 오른손 좌표계 유지
          function P(v) { return [v[0], v[2], -v[1]]; }
          var g = {
            line: function (a, b, c, o) { g0.line(P(a), P(b), c, o); },
            arrow: function (a, b, c, o) { g0.arrow(P(a), P(b), c, o); },
            text: function (a, t, o) { g0.text(P(a), t, o); },
            sphere: function (a, r, c, o) { g0.sphere(P(a), r, c, o); },
          };
          if (!cur) compute();
          axesG(g, T);
          if (!isPrime) {
            arrowG(g, cur.E, cur.k, T.figBlue, 'E', T); arrowG(g, cur.cB, cur.k, T.figRed, 'cB', T);
          } else {
            arrowG(g, cur.E2, cur.k, T.figBlue, 'E′', T); arrowG(g, cur.B2, cur.k, T.figRed, 'cB′', T);
            var b = norm(cur.bv);
            if (b > 0.005) { var u = sc(cur.bv, 1.2 / b); g.arrow(sc(u, -0.1), u, T.figMuted, { width: 2.2, dash: [5, 4] }); g.text(add(u, u, 0.18), 'v', { color: T.figMuted, size: 13, bold: true }); }
          }
        },
        overlay: function (ctx, T, S) {
          ctx.fillStyle = T.figInk; ctx.font = '600 14px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
          ctx.fillText(isPrime ? '기준틀 S′ (S 에 대해 v, β = ' + st.V.m.toFixed(3) + ')' : '실험실 S', 10, 8);
        },
      });
    }
    SA = mk(false); SB = mk(true);
    var hints = api.root.querySelectorAll('.sim-hint');
    for (var i = 1; i < hints.length; i++) hints[i].parentNode.removeChild(hints[i]);

    var rS = api.readout('S: ');
    var rP = api.readout('S′: ');
    var rI1 = api.readout('E² − c²B² (V²/m²) ');
    var rI2 = api.readout('E·B (V·T/m) ');
    var rWhy = api.readout('버튼 ');

    var gSel = api.group();
    var SEL = [['E', '조절할 것: E'], ['B', 'cB'], ['V', '부스트 β']];
    var sb = SEL.map(function (s) { return api.button(s[1], function () { st.sel = s[0]; syncSliders(); }, { toggle: true, pressed: s[0] === st.sel, parent: gSel }); });
    var lock = false;
    var sM = api.slider({ id: 'mj-field-boost-invariants-m', label: '크기', min: 0, max: 30, step: 0.1, value: 4,
      format: function (v) { return st.sel === 'V' ? 'β = ' + (v / 30 * 0.99).toFixed(3) : (v.toFixed(1) + '×10⁵ V/m'); },
      onInput: function (v) { if (lock) return; var o = st[st.sel]; o.m = st.sel === 'V' ? v / 30 * 0.99 : v * 1e5; update(); } });
    var sA = api.slider({ id: 'mj-field-boost-invariants-az', label: '방위각 φ (xy 평면, +x 에서, °)', min: -180, max: 180, step: 1, value: 90,
      format: function (v) { return String(Math.round(v)).replace('-', '−'); }, onInput: function (v) { if (lock) return; st[st.sel].az = v; update(); } });
    var sE = api.slider({ id: 'mj-field-boost-invariants-el', label: '고도각 (+z 쪽, °)', min: -90, max: 90, step: 1, value: 0,
      format: function (v) { return String(Math.round(v)).replace('-', '−'); }, onInput: function (v) { if (lock) return; st[st.sel].el = v; update(); } });
    function syncSliders() {
      sb.forEach(function (b, i) { b.setAttribute('aria-pressed', SEL[i][0] === st.sel ? 'true' : 'false'); });
      var o = st[st.sel]; lock = true;
      sM.set(st.sel === 'V' ? o.m / 0.99 * 30 : o.m / 1e5); sA.set(o.az); sE.set(o.el);
      lock = false;
    }

    var gB = api.group();
    var bMag = api.button('자기장만 남기기', function () { var r = special(); if (r.mag) { setVec(st.V, r.mag); after(); } }, { parent: gB });
    var bEl = api.button('전기장만 남기기', function () { var r = special(); if (r.el) { setVec(st.V, r.el); after(); } }, { parent: gB });
    var bPar = api.button('E′ ∥ B′ 만들기', function () { var r = special(); if (r.par) { setVec(st.V, r.par); after(); } }, { parent: gB });
    var gP = api.group();
    function preset(name, E, B, V) {
      api.button(name, function () { st.E = E; st.B = B; st.V = V; after(); }, { parent: gP });
    }
    preset('예제 7 조건', { m: 4.0e5, az: 90, el: 0 }, { m: 2.0e-3 * C, az: 0, el: 90 }, { m: 0.6, az: 0, el: 0 });
    preset('예제 8 조건', { m: 3.0e5, az: 0, el: 0 }, { m: Math.SQRT2 * 1.0e-3 * C, az: 45, el: 0 }, { m: 0, az: 0, el: 0 });
    preset('교차장 E < cB', { m: 2.0e6, az: 90, el: 0 }, { m: 3.0e6, az: 0, el: 90 }, { m: 0, az: 0, el: 0 });
    preset('교차장 E > cB', { m: 3.0e6, az: 90, el: 0 }, { m: 2.0e6, az: 0, el: 90 }, { m: 0, az: 0, el: 0 });
    function after() { st.E = Object.assign({}, st.E); st.B = Object.assign({}, st.B); st.V = Object.assign({}, st.V); syncSliders(); update(); }

    function special() {
      var E = vec(st.E), cB = vec(st.B), e = norm(E), b = norm(cB), ed = dot(E, cB), x = cross(E, cB), xm = norm(x);
      var perp = Math.abs(ed) <= 1e-9 * e * b, r = { why: [] };
      if (e === 0 && b === 0) { r.why.push('장이 없다'); return r; }
      if (perp && b > e * (1 + 1e-9) && xm > 0) r.mag = sc(x, (e / b) / xm);                    // β = E/cB, 방향 E×B
      else r.why.push(!perp ? '자기장만: E·B ≠ 0 이라 불가' : (b <= e ? '자기장만: E ≥ cB 라 불가' : '자기장만: 이미 E = 0'));
      if (perp && e > b * (1 + 1e-9) && xm > 0) r.el = sc(x, (b / e) / xm);                     // β = cB/E
      else r.why.push(!perp ? '전기장만: E·B ≠ 0 이라 불가' : (e <= b ? '전기장만: E ≤ cB 라 불가' : '전기장만: 이미 B = 0'));
      if (xm > 1e-9 * (e * e + b * b)) {
        var k = xm / (e * e + b * b), beta = (1 - Math.sqrt(Math.max(0, 1 - 4 * k * k))) / (2 * k);
        if (beta < 0.99) r.par = sc(x, beta / xm); else r.why.push('E′ ∥ B′: 필요한 β 가 0.99 를 넘는다(빛꼴에 가까운 장)');
      } else r.why.push('E′ ∥ B′: 이미 나란하다(E×B = 0)');
      return r;
    }
    function ang(a, b) { var na = norm(a), nb = norm(b); if (na < 1e-9 || nb < 1e-9) return '–'; return (Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (na * nb)))) / D2R).toFixed(1) + '°'; }
    function fmt(v) {
      if (Math.abs(v) < 1e-9) return '0';
      var a = Math.abs(v), e = Math.floor(Math.log10(a)), m = v / Math.pow(10, e);
      if (m.toFixed(3) === '10.000' || Math.abs(m) >= 9.9995) { m /= 10; e += 1; }
      var sp = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
      return (m.toFixed(3) + '×10' + String(e).split('').map(function (ch) { return sp[ch]; }).join('')).replace(/^-/, '−');
    }
    function vs(v) { return '(' + v.map(function (x) { var t = (x / 1e5).toFixed(2); return (t === '-0.00' ? '0.00' : t).replace('-', '−'); }).join(', ') + ')'; }
    function update() {
      compute();
      var c = cur;
      rS.set('E = ' + vs(c.E) + ', cB = ' + vs(c.cB) + ' ×10⁵ V/m, 사이 각 ' + ang(c.E, c.cB));
      rP.set('E′ = ' + vs(c.E2) + ', cB′ = ' + vs(c.B2) + ' ×10⁵ V/m, 사이 각 ' + ang(c.E2, c.B2));
      var i1 = dot(c.E, c.E) - dot(c.cB, c.cB), i1p = dot(c.E2, c.E2) - dot(c.B2, c.B2);
      var i2 = dot(c.E, c.cB) / C, i2p = dot(c.E2, c.B2) / C;
      rI1.set('S ' + fmt(i1) + ' · S′ ' + fmt(i1p));
      rI2.set('S ' + fmt(i2) + ' · S′ ' + fmt(i2p));
      var r = special();
      bMag.disabled = !r.mag; bEl.disabled = !r.el; bPar.disabled = !r.par;
      rWhy.set(r.why.length ? r.why.join(' / ') : '세 버튼 모두 쓸 수 있다');
      SA.redraw(); SB.redraw();
    }
    syncSliders();
    update();
  },
});
