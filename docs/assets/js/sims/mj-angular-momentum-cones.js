/* 양자역학 5 각운동량: 벡터 모형의 원뿔과 사다리 올림·내림 (3D)
   |J| = √(j(j+1)) ħ, J_z = mħ, 원뿔 반각 cos θ = m/√(j(j+1)).
   사다리 계수 ħ√(j(j+1) − m(m±1)), ⟨J_x²⟩ = ⟨J_y²⟩ = ½[j(j+1) − m²]ħ², 하한 ½|m|ħ² (σ_xσ_y ≥ ½ħ|⟨J_z⟩|) */
Sims.register('mj-angular-momentum-cones', {
  title: '각운동량의 벡터 모형 — 원뿔 위의 벡터와 사다리 Ĵ₊·Ĵ₋',
  caption: 'j 를 고르고 ‘올림 Ĵ₊’·‘내림 Ĵ₋’ 단추를 눌러 보자. 벡터의 길이는 √(j(j+1))ħ 로 늘 같고, z 성분만 mħ 로 한 칸씩 바뀌며 이웃 원뿔로 옮겨 간다. 옮겨 갈 때 곱해지는 사다리 계수 ħ√(j(j+1) − m(m±1)) 을 읽기 값에 보이고, 꼭대기(m = j)에서 Ĵ₊, 바닥(m = −j)에서 Ĵ₋ 를 누르면 0 이 되어 사다리가 끝난다. 원뿔 둘레의 방향(방위각)은 정해지지 않으므로 벡터가 원뿔 위를 천천히 도는 것으로, ‘요동 벡터’ 보기에서는 여러 방위각의 벡터를 한꺼번에 옅게 그렸다. m = ±j 에서도 원뿔 반각이 0 이 아니어서 벡터가 z 축에 나란할 수 없고, 불확정성 곱 σ_Jx σ_Jy = ½[j(j+1) − m²]ħ² 가 하한 ½|m|ħ² 와 같아지는 것은 m = ±j 뿐이다. 벡터 모형은 측정 결과를 그림으로 나타낸 비유이며, 화면 크기는 j 마다 벡터 길이가 같게 맞추었다.',
  init: function (api) {
    var st = { j: 2, m: 1, view: 'cone', phi: 0, anim: null, last: null }, syncing = false;
    function fr(x) {
      var s = x < 0 ? '−' : '', a = Math.abs(x);
      return s + (Math.abs(a - Math.round(a)) < 1e-9 ? String(Math.round(a)) : Math.round(2 * a) + '/2');
    }
    function len() { return Math.sqrt(st.j * (st.j + 1)); }
    function theta(m) { return Math.acos(m / len()); }
    function coef(m, up) { return Math.sqrt(Math.max(0, st.j * (st.j + 1) - m * (m + (up ? 1 : -1)))); }
    function surd(x2) {   // x² 를 받아 √ 꼴 글자로(정수이면 정수)
      var r = Math.sqrt(x2);
      if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
      var q = Math.round(x2 * 4) / 4;
      if (Math.abs(q - Math.round(q)) < 1e-9) return '√' + Math.round(q) + ' ≈ ' + r.toFixed(3);
      return r.toFixed(3);
    }
    function P(x, y, z) { return [x, z, -y]; }   // 물리 (x, y, z) → 화면 (x, z, −y)
    var R0 = 2.35;

    var rState = api.readout('상태 '), rCoef = api.readout('마지막 사다리 계수 '), rJx = api.readout('⟨J_x²⟩ = ⟨J_y²⟩ '),
      rProd = api.readout('σ_Jx σ_Jy / 하한 '), rAng = api.readout('원뿔 반각 θ ');

    var S = api.scene3d({
      yaw: 0.55, pitch: 0.25, dist: 11, scale: 0.15,
      label: '길이 √(j(j+1)) 인 각운동량 벡터가 놓이는 2j+1 개의 원뿔과 현재 벡터',
      aspect: function (w) { return w < 560 ? 1.05 : 0.6; },
      draw: function (g, T) {
        var L = len(), s = R0 / L;
        // z 축과 xy 평면
        g.line(P(0, 0, -R0 - 0.35), P(0, 0, R0 + 0.35), T.figInk, { width: 1.3 });
        g.arrow(P(0, 0, R0 + 0.1), P(0, 0, R0 + 0.45), T.figInk, { width: 1.3, head: 9 });
        g.text(P(0, 0, R0 + 0.65), 'z', { size: 14, bold: true });
        g.line(P(-R0, 0, 0), P(R0, 0, 0), T.figMuted, { width: 1, dash: [3, 4] });
        g.line(P(0, -R0, 0), P(0, R0, 0), T.figMuted, { width: 1, dash: [3, 4] });
        g.text(P(R0 + 0.2, 0, 0), 'x', { color: T.figMuted, size: 13 });
        g.text(P(0, R0 + 0.2, 0), 'y', { color: T.figMuted, size: 13 });
        // 반지름 |J| 인 구의 자오선(점선)
        g.circle([0, 0, 0], R0, [0, 0, 1], T.figMuted, { dash: [3, 5], width: 1 });
        var cur = st.anim ? st.anim.m1 : st.m;
        for (var m = st.j; m > -st.j - 0.5; m -= 1) {
          var rho = Math.sqrt(st.j * (st.j + 1) - m * m) * s, zc = m * s, on = Math.abs(m - cur) < 1e-9 && !st.anim;
          var col = on ? T.figBlue : T.figMuted;
          if (on) g.circle(P(0, 0, zc), rho, [0, 1, 0], col, { width: 2.2, fill: T.figSoftBlue, alpha: 0.35 });
          else g.circle(P(0, 0, zc), rho, [0, 1, 0], col, { width: 1, lineAlpha: 0.55 });
          for (var k = 0; k < 8; k++) {
            var a = k * Math.PI / 4;
            g.line([0, 0, 0], P(rho * Math.cos(a), rho * Math.sin(a), zc), col, { width: on ? 1.2 : 0.8, alpha: on ? 0.7 : 0.3 });
          }
          // 눈금
          g.line(P(-0.12, 0, zc), P(0.12, 0, zc), T.figInk, { width: 1.4 });
          g.text(P(-rho - 0.25, 0, zc), 'm = ' + fr(m), { size: 12, color: on ? T.figBlue : T.figMuted, align: 'right', bold: on });
        }
        // 벡터
        var th;
        if (st.anim) { var u = st.anim.t; u = u * u * (3 - 2 * u); th = theta(st.anim.m0) * (1 - u) + theta(st.anim.m1) * u; }
        else th = theta(st.m);
        if (st.view === 'cone' || st.anim) {
          var tip = P(R0 * Math.sin(th) * Math.cos(st.phi), R0 * Math.sin(th) * Math.sin(st.phi), R0 * Math.cos(th));
          g.arrow([0, 0, 0], tip, T.figRed, { width: 3, head: 12 });
          g.text([tip[0] * 1.1, tip[1] * 1.1 + 0.15, tip[2] * 1.1], 'J', { color: T.figRed, size: 15, bold: true });
          // 반각 호
          var arc = [];
          for (var i = 0; i <= 24; i++) { var t = th * i / 24; arc.push(P(0.7 * Math.sin(t) * Math.cos(st.phi), 0.7 * Math.sin(t) * Math.sin(st.phi), 0.7 * Math.cos(t))); }
          g.path(arc, T.figAmber, { width: 2 });
          g.text(P(0.95 * Math.sin(th / 2) * Math.cos(st.phi), 0.95 * Math.sin(th / 2) * Math.sin(st.phi), 0.95 * Math.cos(th / 2)), 'θ', { color: T.figAmber, size: 14, bold: true });
        } else {
          for (var q = 0; q < 16; q++) {
            var ph = st.phi + q * Math.PI / 8;
            g.arrow([0, 0, 0], P(R0 * Math.sin(th) * Math.cos(ph), R0 * Math.sin(th) * Math.sin(ph), R0 * Math.cos(th)), T.figRed, { width: 1.6, head: 8, alpha: 0.45 });
          }
          g.text(P(0, 0, -R0 - 0.7), '방위각은 정해지지 않는다', { color: T.figRed, size: 13 });
        }
        if (st.last && st.last.zero) g.text(P(0, 0, st.m * s + (st.last.up ? 0.55 : -0.55)), '0 — 사다리 끝', { color: T.figRed, size: 15, bold: true });
        g.text(P(0, 0, -R0 - 0.35 - (st.view === 'cone' ? 0.3 : 0.75)), '|J| = √(j(j+1)) ħ = ' + L.toFixed(3) + ' ħ', { size: 13, color: T.figInk });
      },
    });

    function show() {
      var j = st.j, m = st.m, a = j * (j + 1) - m * m;
      rState.set('|' + fr(j) + ', ' + fr(m) + '⟩');
      rJx.set((a / 2).toFixed(3) + ' ħ²');
      var lo = Math.abs(m) / 2;
      rProd.set((a / 2).toFixed(3) + ' / ' + lo.toFixed(3) + ' ħ²' + (Math.abs(a / 2 - lo) < 1e-9 ? ' (등호)' : ''));
      rAng.set((theta(m) * 180 / Math.PI).toFixed(1) + '°');
      if (!st.last) rCoef.set('–');
      else if (st.last.zero) rCoef.set((st.last.up ? 'Ĵ₊' : 'Ĵ₋') + ': 0 — 사다리 끝');
      else rCoef.set((st.last.up ? 'Ĵ₊' : 'Ĵ₋') + ': ' + surd(st.last.c2) + ' ħ');
    }
    function ladder(up) {
      if (st.anim) return;
      var m = st.m, c2 = st.j * (st.j + 1) - m * (m + (up ? 1 : -1));
      if (c2 < 1e-9) { st.last = { up: up, zero: true }; show(); S.redraw(); return; }
      st.last = { up: up, zero: false, c2: c2 };
      var m1 = m + (up ? 1 : -1);
      syncing = true; mSlider.set(m1); syncing = false;   // m 슬라이더 표시를 맞춘다(onInput 은 건너뜀)
      if (api.reduced) { st.m = m1; show(); S.redraw(); return; }
      st.anim = { m0: m, m1: m1, t: 0 };
      st.m = m1; show();
    }
    S.onFrame(function (dt) {
      if (!api.reduced) st.phi += dt * 0.6;
      if (st.anim) { st.anim.t += dt / 0.7; if (st.anim.t >= 1) st.anim = null; }
    });

    var gL = api.group();
    api.button('올림 Ĵ₊', function () { ladder(true); }, { primary: true, parent: gL });
    api.button('내림 Ĵ₋', function () { ladder(false); }, { primary: true, parent: gL });
    var vb = [['cone', '원뿔'], ['fluct', '요동 벡터']].map(function (v) {
      return api.button('보기: ' + v[1], function () {
        st.view = v[0]; vb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === (v[0] === 'cone' ? 0 : 1) ? 'true' : 'false'); }); S.redraw();
      }, { toggle: true, pressed: v[0] === 'cone', parent: gL });
    });
    var mSlider;
    api.slider({ id: 'mj-amc-j', label: 'j', min: 0.5, max: 4, step: 0.5, value: st.j, format: fr,
      onInput: function (v) {
        st.j = v; st.anim = null; st.last = null;
        var nm = Math.max(-v, Math.min(v, Math.round(st.m + v) - v));
        if (mSlider) { mSlider.input.min = -v; mSlider.input.max = v; mSlider.set(nm); } else st.m = nm;
        show(); S.redraw();
      } });
    mSlider = api.slider({ id: 'mj-amc-m', label: 'm', min: -st.j, max: st.j, step: 1, value: st.m, format: fr,
      onInput: function (v) { if (syncing) return; st.m = v; st.anim = null; st.last = null; show(); S.redraw(); } });
    show();
    S.redraw();
  },
});
