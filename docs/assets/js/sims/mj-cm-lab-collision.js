/* 고전역학 6 다입자계와 충돌·산란: 같은 충돌을 질량 중심 틀과 실험실 틀에서 나란히 보고, 속도 도형(뉴턴 원)으로 두 틀을 잇는다 */
Sims.register('mj-cm-lab-collision', {
  title: '질량 중심 틀과 실험실 틀 — 같은 충돌, 다른 각',
  caption: '질량비 m₁/m₂, 질량 중심 틀 산란각 Θ, 반발 계수 e를 정하고 「충돌 보기」를 눌러 보자. 왼쪽(질량 중심 틀)에서는 두 입자가 마주 보고 다가와 축만 Θ만큼 돌아가 멀어지고, 오른쪽(실험실 틀, 표적이 처음에 정지)에서는 같은 충돌이 θ와 되튐각 φ로 보인다. 아래 속도 도형에서 실험실 속도는 질량 중심 속도 V에 질량 중심 틀 속도를 벡터로 더한 것이며, m₁ > m₂이면 원점이 원 밖에 놓여 최대 산란각 θmax가 생긴다. 입자 1의 처음 실험실 속력을 1로 잡았고, 반발 계수는 충돌 뒤 상대 속력이 처음의 e배가 되도록 질량 중심 틀의 두 속력을 모두 e배로 줄인다고 단순화했다(e = 1이면 탄성, e = 0이면 붙어서 함께 움직인다). 정면충돌(Θ = 180°)에서는 본문의 정의와 같고 잃는 에너지는 언제나 (1 − e²)T′이지만, 매끄러운 두 공이 비스듬히 부딪쳐 중심선 성분만 e배가 되는 경우와는 다르다. Θ는 힘과 충격 매개변수가 정하는 값이므로 여기서는 직접 고른다.',
  init: function (api) {
    var st = { g: 1, Th: 90, e: 1, t: 1.2 };
    var TMAX = 1.2;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.74; }, label: '질량 중심 틀과 실험실 틀의 충돌 애니메이션과 속도 도형' });
    var ctx = cv.ctx;
    var rTh = api.readout('실험실 산란각 θ ');
    var rPh = api.readout('되튐각 φ ');
    var rT = api.readout('T₁/T₀, T₂/T₀ ');
    var rL = api.readout('잃은 비율 ');
    var rM = api.readout('θmax ');

    function nice(g) { return Number(g.toPrecision(2)); }
    var sG = api.slider({ id: 'mj-cm-lab-collision-ratio', label: '질량비 m₁/m₂', min: -1, max: 1, step: 'any', value: 0,
      format: function (v) { return fmtG(nice(Math.pow(10, v))); }, onInput: function (v) { st.g = nice(Math.pow(10, v)); changed(); } });
    var sT = api.slider({ id: 'mj-cm-lab-collision-theta', label: '질량 중심 틀 산란각 Θ', min: 0, max: 180, step: 1, value: st.Th,
      format: function (v) { return v + '°'; }, onInput: function (v) { st.Th = v; changed(); } });
    var sE = api.slider({ id: 'mj-cm-lab-collision-e', label: '반발 계수 e', min: 0, max: 1, step: 0.01, value: st.e,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.e = v; changed(); } });
    var g1 = api.group();
    var playBtn = api.button('충돌 보기', function () { play(); }, { primary: true, parent: g1 });
    var g2 = api.group();
    [['예제 4 조건', 4, 90, 1], ['같은 질량, Θ = 90°', 1, 90, 1], ['가벼운 입자 → 무거운 표적', 0.2, 150, 1], ['무거운 입자, 비탄성', 3, 60, 0.6]].forEach(function (p) {
      api.button(p[0], function () { preset(p[1], p[2], p[3]); }, { parent: g2 });
    });
    function preset(g, Th, e) {
      sG.set(Math.log10(g)); st.g = g; sT.set(Th); sE.set(e); st.Th = Th; st.e = e; changed();
    }
    function fmtG(g) { return g >= 1 ? g.toFixed(g >= 10 ? 0 : 1) : g.toFixed(2); }
    function deg(r) { return r * 180 / Math.PI; }

    function solve() {
      var g = st.g, e = st.e, Th = st.Th * Math.PI / 180;
      var V = g / (1 + g), u1 = 1 / (1 + g);          // v0 = 1
      var c = Math.cos(Th), s = Math.sin(Th);
      var v1 = [V + e * u1 * c, e * u1 * s];
      var v2 = [V - e * V * c, -e * V * s];
      var T1 = v1[0] * v1[0] + v1[1] * v1[1];
      var T2 = (v2[0] * v2[0] + v2[1] * v2[1]) / g;
      var lost = (1 - e * e) / (1 + g);
      var geff = e > 0 ? g / e : Infinity;
      return { V: V, u1: u1, v1: v1, v2: v2, T1: T1, T2: T2, lost: lost, Th: Th, e: e, g: g,
        th: Math.atan2(v1[1], v1[0]), ph: Math.atan2(-v2[1], v2[0]),
        thmax: (e > 0 && geff > 1 - 1e-9) ? Math.asin(Math.min(1, 1 / geff)) : null };
    }
    var S = solve();

    function readouts() {
      var v1m = Math.hypot(S.v1[0], S.v1[1]), v2m = Math.hypot(S.v2[0], S.v2[1]);
      rTh.set(v1m < 1e-9 ? '— (입자 1 정지)' : deg(S.th).toFixed(1) + '°');
      rPh.set(v2m < 1e-9 ? '— (표적 정지)' : deg(S.ph).toFixed(1) + '°');
      rT.set(S.T1.toFixed(3) + ', ' + S.T2.toFixed(3));
      rL.set(S.lost.toFixed(3) + ' = (1 − e²)·m₂/M');
      rM.set(S.thmax === null ? (S.e === 0 ? '— (붙어서 직진)' : '없음 (0°~180° 모두 가능)') : deg(S.thmax).toFixed(1) + '° (sin θmax = e·m₂/m₁)');
    }
    function changed() { S = solve(); readouts(); if (!loop.playing) { st.t = TMAX; } draw(); }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      st.t += dt * 0.8;
      if (st.t >= TMAX) { st.t = TMAX; loop.pause(); }
      draw();
    });
    loop.pause();
    function play() {
      if (api.reduced) { st.t = TMAX; draw(); return; }
      st.t = -TMAX; loop.play();
    }

    // 위치(시각 t, 충돌 t = 0, 원점 = 충돌점)
    function posCM(t) {
      if (t <= 0) return [[S.u1 * t, 0], [-S.V * t, 0]];
      var c = Math.cos(S.Th), s = Math.sin(S.Th);
      return [[S.e * S.u1 * t * c, S.e * S.u1 * t * s], [-S.e * S.V * t * c, -S.e * S.V * t * s]];
    }
    function posLab(t) { var p = posCM(t); return [[p[0][0] + S.V * t, p[0][1]], [p[1][0] + S.V * t, p[1][1]]]; }

    function arrow(x1, y1, x2, y2, col, w, dash) {
      var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
      if (L < 1) return;
      var hs = Math.min(10, L * 0.5);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.setLineDash(dash || []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 0.7 * hs * Math.cos(a), y2 - 0.7 * hs * Math.sin(a)); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hs * Math.cos(a - 0.38), y2 - hs * Math.sin(a - 0.38));
      ctx.lineTo(x2 - hs * Math.cos(a + 0.38), y2 - hs * Math.sin(a + 0.38)); ctx.closePath(); ctx.fill();
    }
    function arcA(cx, cy, r, a0, a1, col) {   // 수학 각(라디안, 반시계), 화면 y 아래
      ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.beginPath();
      ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.stroke();
    }
    function label(txt, x, y, col, align, bold) {
      var T = api.tokens();
      ctx.font = (bold ? '600 ' : '') + '13px ' + T.fontBody; ctx.textAlign = align || 'left';
      ctx.lineWidth = 4; ctx.strokeStyle = T.figPaper; ctx.lineJoin = 'round'; ctx.strokeText(txt, x, y);
      ctx.fillStyle = col; ctx.fillText(txt, x, y);
    }
    function frame(r, title, T) {
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.fillRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4); ctx.strokeRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, r.x + 10, r.y + 20);
    }
    function rad(m) { return Math.max(5, Math.min(16, 9 * Math.cbrt(m))); }

    function scenePanel(T, r, lab) {
      frame(r, lab ? '실험실 틀 (표적이 처음에 정지)' : '질량 중심 틀 (총운동량 0)', T);
      var cx = r.x + r.w / 2, cy = r.y + r.h * 0.56, sc = Math.min(r.w, r.h * 1.25) * 0.36 / TMAX;
      var X = function (x) { return cx + x * sc; }, Y = function (y) { return cy - y * sc; };
      var pos = lab ? posLab : posCM;
      // 기준선
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(r.x + 8, cy); ctx.lineTo(r.x + r.w - 8, cy); ctx.stroke(); ctx.setLineDash([]);
      // 전체 경로(흐리게) + 지나온 경로(진하게)
      var cols = [T.figBlue, T.figRed];
      [0, 1].forEach(function (k) {
        [[-TMAX, TMAX, 0.25, 1.2], [-TMAX, st.t, 1, 2.2]].forEach(function (seg) {
          if (seg[1] <= seg[0]) return;
          ctx.beginPath();
          var n = 60;
          for (var i = 0; i <= n; i++) {
            var t = seg[0] + (seg[1] - seg[0]) * i / n;
            if (seg[0] < 0 && seg[1] > 0 && i > 0) { var tp = seg[0] + (seg[1] - seg[0]) * (i - 1) / n; if (tp < 0 && t > 0) { var p0 = pos(0)[k]; ctx.lineTo(X(p0[0]), Y(p0[1])); } }
            var p = pos(t)[k];
            if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1]));
          }
          ctx.globalAlpha = seg[2]; ctx.strokeStyle = cols[k]; ctx.lineWidth = seg[3]; ctx.stroke(); ctx.globalAlpha = 1;
        });
      });
      // 각 표시(충돌 뒤)
      if (st.t > 0.15 && S.e > 0) {
        if (!lab) {
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
          var c = Math.cos(S.Th), s = Math.sin(S.Th), L = TMAX * sc * 0.9;
          ctx.beginPath(); ctx.moveTo(cx - L * c, cy + L * s); ctx.lineTo(cx + L * c, cy - L * s); ctx.stroke(); ctx.setLineDash([]);
          arcA(cx, cy, 26, 0, S.Th, T.figViolet);
          label('Θ', cx + 32 * Math.cos(S.Th / 2) + 2, cy - 32 * Math.sin(S.Th / 2) + 4, T.figViolet, 'left', true);
        } else {
          if (Math.hypot(S.v1[0], S.v1[1]) > 1e-6) { arcA(cx, cy, 30, 0, S.th, T.figBlue); label('θ', cx + 36 * Math.cos(S.th / 2), cy - 36 * Math.sin(S.th / 2) + 4, T.figBlue, 'left', true); }
          if (Math.hypot(S.v2[0], S.v2[1]) > 1e-6) { arcA(cx, cy, 22, -S.ph, 0, T.figRed); label('φ', cx + 28 * Math.cos(-S.ph / 2), cy - 28 * Math.sin(-S.ph / 2) + 10, T.figRed, 'left', true); }
        }
      }
      // 질량 중심
      var cmx = lab ? S.V * st.t : 0;
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(cmx) - 6, cy - 6); ctx.lineTo(X(cmx) + 6, cy + 6); ctx.moveTo(X(cmx) - 6, cy + 6); ctx.lineTo(X(cmx) + 6, cy - 6); ctx.stroke();
      // 입자
      var p = pos(st.t);
      [[p[0], rad(S.g), T.figBlue, T.figSoftBlue, '1'], [p[1], rad(1), T.figRed, T.figSoftRed, '2']].forEach(function (o) {
        ctx.beginPath(); ctx.arc(X(o[0][0]), Y(o[0][1]), o[1], 0, 2 * Math.PI); ctx.fillStyle = o[3]; ctx.fill(); ctx.strokeStyle = o[2]; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(o[4], X(o[0][0]), Y(o[0][1]) + 4);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('× 질량 중심', r.x + 10, r.y + r.h - 12);
    }

    function diagram(T, r) {
      frame(r, '속도 도형: 실험실 속도 = V + 질량 중심 틀 속도 (v₀ = 1)', T);
      var V = S.V, R1 = S.e * S.u1, R2 = S.e * V;
      var Rm = Math.max(S.u1, V);
      var xmin = Math.min(0, V - Rm) - 0.08, xmax = V + Rm + 0.08, ymax = Rm + 0.06;
      var narrow = r.w < 560, foot = narrow ? 34 : 18;
      var pw = r.w - 24, ph = r.h - 44 - foot + 18;
      var sc = Math.min(pw / (xmax - xmin), ph / (2 * ymax));
      var ox = r.x + 12 + (pw - sc * (xmax - xmin)) / 2 - xmin * sc, oy = r.y + 32 + ph / 2;
      var X = function (x) { return ox + x * sc; }, Y = function (y) { return oy - y * sc; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(r.x + 8, oy); ctx.lineTo(r.x + r.w - 8, oy); ctx.stroke();
      // 탄성일 때의 원(흐리게)
      if (S.e < 1) {
        ctx.globalAlpha = 0.45; ctx.strokeStyle = T.figTeal;
        ctx.beginPath(); ctx.arc(X(V), oy, S.u1 * sc, 0, 2 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(X(V), oy, Math.max(R1 * sc, 0.5), 0, 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.arc(X(V), oy, Math.max(R2 * sc, 0.5), 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      // 접선(θmax)
      if (S.thmax !== null) {
        var tm = S.thmax, L = (V + Rm) * sc;
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.1; ctx.setLineDash([6, 4]);
        [1, -1].forEach(function (sg) { ctx.beginPath(); ctx.moveTo(X(0), oy); ctx.lineTo(X(0) + L * Math.cos(tm), oy - sg * L * Math.sin(tm)); ctx.stroke(); });
        ctx.setLineDash([]);
        label('θmax', X(0) + L * Math.cos(tm) * 0.98, oy - L * Math.sin(tm) - 6, T.figRed, 'right');
      }
      var P1 = [V + R1 * Math.cos(S.Th), R1 * Math.sin(S.Th)], P2 = [V - R2 * Math.cos(S.Th), -R2 * Math.sin(S.Th)];
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(X(P2[0]), Y(P2[1])); ctx.lineTo(X(P1[0]), Y(P1[1])); ctx.stroke(); ctx.setLineDash([]);
      arrow(X(0), oy, X(V), oy, T.figGreen, 2.6);
      arrow(X(0), oy, X(P1[0]), Y(P1[1]), T.figBlue, 2.6);
      arrow(X(0), oy, X(P2[0]), Y(P2[1]), T.figRed, 2.6);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(0), oy, 3, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = T.figTeal; ctx.beginPath(); ctx.arc(X(V), oy, 2.6, 0, 2 * Math.PI); ctx.fill();
      label('O', X(0) - 6, oy + 16, T.figInk, 'right', true);
      label('C', X(V) + 4, oy + 16, T.figTeal, 'left', true);
      label('V', X(V / 2), oy + 16, T.figGreen, 'center', true);
      label('v₁', X(P1[0]) + 6, Y(P1[1]) - 6, T.figBlue, 'left', true);
      label('v₂', X(P2[0]) + 6, Y(P2[1]) + 14, T.figRed, 'left', true);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var l1 = '실선 원: 반지름 e·u₁ (입자 1)', l2 = '점선 원: 반지름 e·V (입자 2)' + (S.e < 1 ? ',  흐린 원: e = 1' : '');
      if (narrow) { ctx.fillText(l1, r.x + 10, r.y + r.h - 26); ctx.fillText(l2, r.x + 10, r.y + r.h - 10); }
      else ctx.fillText(l1 + '    ' + l2, r.x + 10, r.y + r.h - 10);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      if (w < 560) {
        var hh = h / 3;
        scenePanel(T, { x: 0, y: 0, w: w, h: hh }, false);
        scenePanel(T, { x: 0, y: hh, w: w, h: hh }, true);
        diagram(T, { x: 0, y: 2 * hh, w: w, h: hh });
      } else {
        var top = h * 0.5;
        scenePanel(T, { x: 0, y: 0, w: w / 2, h: top }, false);
        scenePanel(T, { x: w / 2, y: 0, w: w / 2, h: top }, true);
        diagram(T, { x: 0, y: top, w: w, h: h - top });
      }
    }
    readouts(); draw();
    api.onResize(draw);
  },
});
