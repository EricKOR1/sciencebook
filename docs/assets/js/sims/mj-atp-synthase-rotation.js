/* 생화학 8 ATP 합성 효소의 회전(3D): H⁺ 가 a 소단위의 반쪽 통로로 c 고리를 돌리고, γ 의 회전에 맞춰 세 β 가 O·L·T 로 바뀐다.
   좌표: y 위. 위쪽이 막 사이 공간(P쪽, F_o 쪽), 아래쪽이 기질(N쪽, F₁ 머리).
   회전 방향 약속: 합성 때 F_o 쪽(위)에서 보면 시계 방향 = 기질(F₁) 쪽에서 보면 반시계 방향 → y 축 둘레 각 θ 가 줄어드는 방향. 가수 분해는 θ 가 늘어난다. */
Sims.register('mj-atp-synthase-rotation', {
  title: 'ATP 합성 효소의 회전 — H⁺가 지날 때마다 c 고리가 한 칸, 120°마다 ATP 하나',
  caption: 'Δp와 c 고리 소단위 수를 바꾸어 보자. ATP 1개에 H⁺ c/3개가 지나므로 (c/3)·F·|Δp|가 ΔG_ATP(여기서는 예제 9처럼 +50 kJ/mol로 고정)보다 크면 합성 방향으로, 작으면 거꾸로(가수 분해 방향) 돌며 H⁺를 막 사이 공간으로 퍼낸다. ' +
    '파란 공은 H⁺, c 고리 위의 파란 점은 양성자화된 Asp/Glu이다. 세 β는 γ의 튀어나온 쪽을 향한 것이 O(열림), 합성 방향으로 그 앞이 T(단단함), 뒤가 L(느슨함)이다. ' +
    '회전 방향: 합성 때 막 사이 공간(Fₒ) 쪽, 곧 위에서 보면 시계 방향(기질 쪽에서 보면 반시계 방향)이다. ' +
    '‘회전 관찰 실험’은 α₃β₃γ만 떼어 β를 유리판에 고정하고 γ에 액틴 필라멘트를 붙인 1997년 실험으로, ATP를 가수 분해하며 위(막 쪽)에서 보아 반시계 방향으로 돌고, ATP가 적으면 120° 계단으로 돈다. 회전 속도는 보기 좋게 늦춘 모식이다.',
  init: function (api) {
    var Fc = 96.485, DG = 50;
    var st = { dp: 0.20, c: 8, speed: 1, th: 0, acc: 0, hp: 0, atp: 0, playing: !api.reduced, obs: false, lowATP: true, dwell: 0, stepLeft: 0, steps: 0, parts: [], rel: [], lastO: -1 };
    var R = 0.85, MY0 = 0.75, MY1 = 1.45, YH = -0.75, A0 = 0, DEL = 0.42;
    function nH() { return st.c / 3; }
    function E() { return nH() * Fc * st.dp; }
    function dir() { return E() > DG ? -1 : 1; }        // −1: 합성(θ 감소), +1: 가수 분해
    function P(r, a, y) { return [r * Math.cos(a), y, -r * Math.sin(a)]; }   // 위에서 볼 때 a 증가 = 반시계 방향
    function wrap(a) { a %= 2 * Math.PI; return a < 0 ? a + 2 * Math.PI : a; }
    var BETA = [0, 1, 2].map(function (i) { return Math.PI / 2 + i * 2 * Math.PI / 3; });
    function states() {        // 각 β 의 상태: 튀어나온 쪽(γ 각 θ)에 가장 가까운 β = O, 합성 방향(θ 감소)으로 앞 = T, 뒤 = L
      var s = [], best = 0, bd = 9;
      BETA.forEach(function (b, i) { var d = Math.abs(((b - st.th) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); if (d < bd) { bd = d; best = i; } });
      for (var i = 0; i < 3; i++) {
        var k = ((i - best) % 3 + 3) % 3;     // β 번호는 각이 커지는 쪽(반시계)으로 늘어난다
        s[i] = k === 0 ? 'O' : (k === 1 ? 'L' : 'T');   // best+1(각이 큰 쪽 = 합성 방향의 뒤) = L, best+2(= 각이 작은 쪽, 앞) = T
      }
      return { s: s, o: best };
    }
    function protonated(j) {
      var a = st.th + 2 * Math.PI * j / st.c;
      var rel = wrap(A0 - DEL - a);
      return rel < 2 * Math.PI - 2 * DEL;
    }
    var pathIn = [P(R + 0.75, A0 - DEL, MY1 + 0.75), P(R + 0.32, A0 - DEL, MY1 - 0.05), P(R, A0 - DEL, (MY0 + MY1) / 2)];
    var pathOut = [P(R, A0 + DEL, (MY0 + MY1) / 2), P(R + 0.32, A0 + DEL, MY0 + 0.05), P(R + 0.75, A0 + DEL, MY0 - 0.75)];
    function lerpPath(pts, t) {
      var n = pts.length - 1, u = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(u), f = u - i, a = pts[i], b = pts[i + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    }
    function spawnH(d) {      // 합성: P쪽 통로로 들어오고 N쪽 통로로 나간다. 가수 분해: 반대
      if (d < 0) { st.parts.push({ path: pathIn, t: 0 }); st.parts.push({ path: pathOut, t: 0 }); }
      else { st.parts.push({ path: pathOut.slice().reverse(), t: 0 }); st.parts.push({ path: pathIn.slice().reverse(), t: 0 }); }
    }
    var S = api.scene3d({
      aspect: function (w) { return w < 560 ? 1.15 : 0.66; }, yaw: 0.5, pitch: 0.32, dist: 13, scale: 0.15,
      label: 'ATP 합성 효소 3D 모형: 막 속 c 고리와 a 소단위, 고정자 줄기, α₃β₃ 머리와 γ 축',
      draw: function (g, T) {
        var ss = states(), col = { O: T.figPanel, L: T.figAmber, T: T.figRed };
        var yoff = -0.25;
        function Y(p) { return [p[0], p[1] + yoff, p[2]]; }
        if (!st.obs) {
          // 막(두 면)
          [MY0, MY1].forEach(function (y) {
            g.poly([[-2.4, y, -2.4], [2.4, y, -2.4], [2.4, y, 2.4], [-2.4, y, 2.4]].map(Y), T.figSoftAmber, { alpha: 0.28, stroke: T.figAmber, strokeWidth: 1 });
          });
          g.text(Y([-2.2, MY1 + 0.55, -1.6]), '막 사이 공간 (P쪽, Fₒ 쪽)', { size: 12, align: 'left', color: T.figMuted });
          g.text(Y([-2.2, MY0 - 1.0, -1.6]), '기질 (N쪽)', { size: 12, align: 'left', color: T.figMuted });
          // c 고리
          for (var j = 0; j < st.c; j++) {
            var a = st.th + 2 * Math.PI * j / st.c;
            g.line(Y(P(R, a, MY0 - 0.05)), Y(P(R, a, MY1 + 0.05)), T.figAmber, { width: st.c > 11 ? 7 : 9 });
            g.sphere(Y(P(R + 0.02, a, (MY0 + MY1) / 2)), 0.1, protonated(j) ? T.figBlue : T.figPaper, { outline: T.figAmber, flat: true });
          }
          g.circle(Y([0, MY1 + 0.05, 0]), R, [0, 1, 0], T.figAmber, { width: 1.5 });
          g.text(Y(P(R + 0.1, Math.PI * 0.75, MY1 + 0.3)), 'c 고리 (c' + st.c + ')', { size: 12, color: T.figAmber, bold: true });
          // a 소단위(상자)
          var ar = R + 0.2, aw = 0.5, ad = 0.55;
          var bx = [[ar, MY0 - 0.1, -ad], [ar + aw, MY0 - 0.1, -ad], [ar + aw, MY0 - 0.1, ad], [ar, MY0 - 0.1, ad]];
          var tx = bx.map(function (p) { return [p[0], MY1 + 0.1, p[2]]; });
          [[0, 1, 2, 3]].forEach(function () {
            g.poly(bx.map(Y), T.figSoftBlue, { alpha: 0.5, stroke: T.figBlue, strokeWidth: 1.2 });
            g.poly(tx.map(Y), T.figSoftBlue, { alpha: 0.5, stroke: T.figBlue, strokeWidth: 1.2 });
            for (var q = 0; q < 4; q++) { var q2 = (q + 1) % 4; g.poly([bx[q], bx[q2], tx[q2], tx[q]].map(Y), T.figSoftBlue, { alpha: 0.35, stroke: T.figBlue, strokeWidth: 1 }); }
          });
          g.text(Y([ar + aw + 0.2, MY1 + 0.2, 0]), 'a', { size: 13, color: T.figBlue, bold: true });
          // 반쪽 통로(점선)
          g.path(pathIn.map(Y), T.figBlue, { width: 1.5, dash: [3, 3] });
          g.path(pathOut.map(Y), T.figBlue, { width: 1.5, dash: [3, 3] });
          // 고정자 줄기 b → δ
          g.path([[ar + aw * 0.6, MY0 - 0.1, 0], [ar + aw * 0.6, YH - 0.2, 0], [0.9, YH - 1.0, 0], [0.25, YH - 1.1, 0]].map(Y), T.figTeal, { width: 7 });
          g.sphere(Y([0, YH - 1.1, 0]), 0.22, T.figSoftTeal, { outline: T.figTeal, label: 'δ' });
          g.text(Y([ar + aw * 0.6 + 0.25, YH + 0.2, 0]), 'b', { size: 13, color: T.figTeal, bold: true });
        } else {
          // 유리판과 액틴 필라멘트
          g.poly([[-2.2, YH - 0.6, -2.2], [2.2, YH - 0.6, -2.2], [2.2, YH - 0.6, 2.2], [-2.2, YH - 0.6, 2.2]].map(Y), T.figSoftBlue, { alpha: 0.3, stroke: T.figBlue, strokeWidth: 1 });
          g.text(Y([-2.0, YH - 0.75, 1.8]), '유리판(β를 고정)', { size: 12, align: 'left', color: T.figBlue });
          var fil = [];
          for (var m = 0; m <= 12; m++) fil.push(Y(P(0.15 + 2.3 * m / 12, st.th, MY1 + 0.1)));
          g.path(fil, T.figGreen, { width: 6 });
          g.text(Y(P(2.6, st.th, MY1 + 0.3)), '액틴 필라멘트', { size: 12, color: T.figGreen, bold: true });
        }
        // γ 축(비대칭): 위 끝은 c 고리 가운데, 아래로 α₃β₃ 속을 지난다. 튀어나온 쪽 = 각 θ
        var gtop = st.obs ? MY1 + 0.1 : MY0;
        var gam = [];
        for (var k = 0; k <= 10; k++) {
          var u = k / 10, y = gtop + (YH - 0.5 - gtop) * u, bulge = 0.28 * Math.sin(Math.PI * Math.min(1, u * 1.1));
          gam.push(Y(P(bulge, st.th, y)));
        }
        g.path(gam, T.figAmber, { width: 10 });
        g.sphere(Y(P(0.3, st.th, YH)), 0.13, T.figAmber, { flat: true });
        g.text(Y(P(0.2, st.th + 0.6, (gtop + YH) / 2 + 0.3)), 'γ', { size: 14, color: T.figAmber, bold: true });
        if (!st.obs) g.sphere(Y([0, MY0 - 0.12, 0]), 0.2, T.figSoftAmber, { outline: T.figAmber, label: 'ε' });
        // α₃β₃
        for (var i = 0; i < 6; i++) {
          var an = Math.PI / 2 + i * Math.PI / 3;
          if (i % 2 === 0) {
            var bi = i / 2, s = ss.s[bi];
            g.sphere(Y(P(0.68, an, YH)), 0.43, col[s], { outline: s === 'O' ? T.figMuted : col[s], alpha: 0.92 });
            g.text(Y(P(1.18, an, YH)), 'β' + (bi + 1) + ' ' + s, { size: 12, bold: true, color: s === 'O' ? T.figInk : col[s] });
          } else {
            g.sphere(Y(P(0.68, an, YH)), 0.38, T.figSoftBlue, { outline: T.figBlue, alpha: 0.85 });
          }
        }
        // 떨어져 나가는 ATP
        st.rel.forEach(function (o) { g.sphere(Y(P(0.9 + 1.2 * o.t, BETA[o.b], YH - 0.4 * o.t)), 0.14, T.figRed, { flat: true }); if (o.t < 0.6) g.text(Y(P(1.0 + 1.2 * o.t, BETA[o.b], YH - 0.4 * o.t - 0.25)), o.lab, { size: 12, color: T.figRed, bold: true }); });
        // H⁺ 입자
        if (!st.obs) st.parts.forEach(function (p) { g.sphere(Y(lerpPath(p.path, p.t)), 0.11, T.figBlue, { flat: true }); });
        // 회전 방향 화살표(위에서 본 방향)
        var d0 = st.obs ? 1 : dir(), arc = [];
        for (var z = 0; z <= 16; z++) arc.push(Y(P(st.obs ? 0.5 : R + 0.35, Math.PI * 1.05 + d0 * z / 16 * 1.1, (st.obs ? MY1 + 0.1 : MY1) + 0.32)));
        g.path(arc, T.figRed, { width: 2.2 });
        g.arrow(arc[14], arc[16], T.figRed, { width: 2.2 });
      },
      overlay: function (ctx, T, Sx) {
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        var lines;
        if (!st.obs) {
          var d = dir();
          ctx.fillStyle = d < 0 ? T.figGreen : T.figRed;
          ctx.fillText(d < 0 ? '합성 방향 (위에서 보아 시계 방향)' : '가수 분해 방향 (위에서 보아 반시계) — H⁺를 퍼낸다', 10, 18);
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontMono;
          lines = ['지난 H⁺: ' + st.hp, (d < 0 ? '만든 ATP: ' : '분해한 ATP: ') + st.atp, 'H⁺/ATP = c/3 = ' + (st.c / 3).toFixed(2)];
        } else {
          ctx.fillStyle = T.figRed;
          ctx.fillText('회전 관찰: ATP 가수 분해, 위(막 쪽)에서 보아 반시계 방향', 10, 18);
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontMono;
          lines = ['ATP ' + (st.lowATP ? '낮음 → 120° 계단' : '높음 → 연속 회전'), '계단 수(= 쓴 ATP): ' + st.steps];
        }
        lines.forEach(function (s, i) { ctx.fillText(s, 10, 38 + 17 * i); });
      },
    });
    var rE = api.readout('(c/3)·F·|Δp|  '), rD = api.readout('ΔG_ATP  '), rS = api.readout('방향  ');
    var gM = api.group();
    var bPlay = api.button(st.playing ? '일시 정지' : '재생', function () { st.playing = !st.playing; bPlay.textContent = st.playing ? '일시 정지' : '재생'; if (st.playing) S.loop.play(); }, { primary: true, parent: gM });
    api.button('120° 진행', function () { stepOnce(); }, { parent: gM });
    var bObs = api.button('회전 관찰 실험', function () {
      st.obs = !st.obs; bObs.setAttribute('aria-pressed', String(st.obs)); gO.style.display = st.obs ? '' : 'none';
      st.parts = []; st.rel = []; st.steps = 0; st.dwell = 0; st.stepLeft = 0; upd(); S.redraw();
    }, { toggle: true, parent: gM });
    var gO = api.group(); gO.style.display = 'none';
    var bLo = api.button('ATP 낮음', function () { st.lowATP = true; bLo.setAttribute('aria-pressed', 'true'); bHi.setAttribute('aria-pressed', 'false'); S.redraw(); }, { toggle: true, pressed: true, parent: gO });
    var bHi = api.button('ATP 높음', function () { st.lowATP = false; bLo.setAttribute('aria-pressed', 'false'); bHi.setAttribute('aria-pressed', 'true'); S.redraw(); }, { toggle: true, parent: gO });
    var gC = api.group(), bc = [];
    [8, 10, 14].forEach(function (c) {
      bc.push(api.button('c = ' + c, function () { st.c = c; st.hp = 0; st.atp = 0; st.acc = 0; bc.forEach(function (b, i) { b.setAttribute('aria-pressed', String([8, 10, 14][i] === c)); }); upd(); S.redraw(); }, { toggle: true, pressed: c === 8, parent: gC }));
    });
    api.slider({ id: 'mj-atp-synthase-rotation-dp', label: '|Δp|', min: 0, max: 0.25, step: 0.005, value: st.dp, format: function (x) { return x.toFixed(3) + ' V'; }, onInput: function (x) { st.dp = x; upd(); S.redraw(); } });
    api.slider({ id: 'mj-atp-synthase-rotation-speed', label: '재생 속도', min: 0.25, max: 3, step: 0.25, value: st.speed, format: function (x) { return '×' + x; }, onInput: function (x) { st.speed = x; } });
    function upd() {
      var e = E(), d = dir();
      rE.set(e.toFixed(1) + ' kJ/mol');
      rD.set('+' + DG + ' kJ/mol (고정)');
      rS.set(st.obs ? '가수 분해(회전 관찰)' : (d < 0 ? '합성' : '가수 분해·H⁺ 펌프'));
    }
    function advance(dth) {      // γ·c 고리를 dth 만큼 돌리고 사건(H⁺, ATP)을 센다
      var before = st.th, so = states().o;
      st.th += dth;
      if (!st.obs) {
        var step = 2 * Math.PI / st.c, a0 = Math.floor(st.acc / step);
        st.acc += Math.abs(dth);
        var a1 = Math.floor(st.acc / step);
        for (var q = a0; q < a1; q++) { st.hp++; spawnH(dth < 0 ? -1 : 1); }
      }
      var sn = states().o;
      if (sn !== so) {
        if (!st.obs) st.atp++;
        if (dth < 0) st.rel.push({ b: sn, t: 0, lab: 'ATP' });          // 합성: T → O 가 된 β 에서 ATP 방출
        else st.rel.push({ b: (sn + 1) % 3, t: 0, lab: 'ADP + Pᵢ' });   // 가수 분해: O → L 이 된 β 에서 ADP + Pᵢ
      }
      return before;
    }
    function stepOnce() {
      var d = st.obs ? 1 : dir();
      if (api.reduced) { for (var k = 0; k < 24; k++) advance(d * 2 * Math.PI / 3 / 24); st.parts = []; st.rel = []; if (st.obs) st.steps++; upd(); S.redraw(); return; }
      st.stepLeft = 2 * Math.PI / 3; st.manualDir = d; S.loop.play();
    }
    S.onFrame(function (dt) {
      if (!(dt > 0)) return;
      st.parts.forEach(function (p) { p.t += dt / 0.7; }); st.parts = st.parts.filter(function (p) { return p.t < 1; });
      st.rel.forEach(function (o) { o.t += dt / 1.2; }); st.rel = st.rel.filter(function (o) { return o.t < 1; });
      if (st.stepLeft > 0) {
        var dd = Math.min(st.stepLeft, dt * 2 * Math.PI / 3 / 0.6);
        st.stepLeft -= dd; advance(st.manualDir * dd);
        if (st.stepLeft <= 0 && st.obs) st.steps++;
        return;
      }
      if (!st.playing) return;
      if (st.obs) {
        if (st.lowATP) {
          if (st.stepLeft <= 0) {
            st.dwell -= dt * st.speed;
            if (st.dwell <= 0) { st.stepLeft = 2 * Math.PI / 3; st.manualDir = 1; st.dwell = 0.4 + Math.random() * 1.4; }
          }
        } else {
          var before = st.th; advance(dt * st.speed * 2 * Math.PI * 0.5);
          st.steps = Math.floor(st.acc2 = (st.acc2 || 0) + (st.th - before) / (2 * Math.PI / 3)) ;
        }
        return;
      }
      var margin = Math.abs(E() - DG), w = 2 * Math.PI * 0.22 * Math.max(0.2, Math.min(1, margin / 20));
      advance(dir() * w * dt * st.speed);
    });
    if (!st.playing) bPlay.textContent = '재생';
    upd();
    S.redraw();
  },
});
