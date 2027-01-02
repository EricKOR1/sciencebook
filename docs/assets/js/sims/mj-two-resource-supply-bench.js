/* 생태학 4 ⑧ 두 자원 경쟁 — 공급점과 소비 벡터의 쐐기 탐색기 */
Sims.register('mj-two-resource-supply-bench', {
  title: '두 자원 경쟁 — 공급점을 끌어 옮기면 결말이 바뀐다',
  caption: '자원 평면 위의 별표(공급점)를 끌어 옮겨 보자. 두 종의 영 증가선은 필수 자원이라 직각 모양이고, ' +
    '모서리 좌표(바닥 농도)와 두 소비 벡터의 기울기를 슬라이더로 바꿀 수 있다. 결말은 공급점이 두 소비 벡터가 ' +
    '만드는 쐐기 안에 있는지로 갈린다. 소비 벡터의 기울기를 거꾸로 돌려 각 종이 ‘상대를 제한하는 자원’을 더 ' +
    '많이 쓰게 하면, 같은 쐐기 자리가 공존이 아니라 먼저 온 쪽이 이기는 자리로 바뀐다. ‘공급점에서 풀기’를 ' +
    '누르면 오른쪽에 두 종의 밀도와 두 자원 농도의 시간 변화가 그려진다(처음에는 비어 있다). ' +
    '단순화: 생장은 min 꼴, 소비는 밀도에 비례하고 공급은 일정한 가장 단순한 꼴이다. ' +
    '난수를 쓰지 않으므로 같은 설정이면 언제나 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-trs', MAXR = 24;
    var st = { a1: 1.5, a2: 3.5, b1: 3.5, b2: 1.2, sA: 2.6, sB: 0.4, S1: 16, S2: 18 };
    var A = 0.5, GB = 0.12;          /* 공급 빠르기, 생장 민감도 */
    var series = null;

    function cvec(s) { var k = Math.hypot(1, s); return [1 / k, s / k]; }
    function eqR() { return [Math.max(st.a1, st.b1), Math.max(st.a2, st.b2)]; }
    function crossing() {
      return (st.a1 < st.b1 && st.a2 > st.b2) || (st.a1 > st.b1 && st.a2 < st.b2);
    }
    function decomp() {
      var R = eqR(), cA = cvec(st.sA), cB = cvec(st.sB);
      var d = cA[0] * cB[1] - cA[1] * cB[0];
      if (Math.abs(d) < 1e-9) return null;
      var dx = st.S1 - R[0], dy = st.S2 - R[1];
      return { p: (dx * cB[1] - dy * cB[0]) / d, q: (cA[0] * dy - cA[1] * dx) / d, cA: cA, cB: cB, R: R };
    }

    function growth(which, R1, R2) {
      var r1 = which ? st.b1 : st.a1, r2 = which ? st.b2 : st.a2;
      var g = GB * Math.min(R1 - r1, R2 - r2);
      return Math.max(-0.6, Math.min(0.6, g));
    }
    function step(s, dt) {
      var cA = cvec(st.sA), cB = cvec(st.sB);
      var gA = growth(0, s[2], s[3]), gB = growth(1, s[2], s[3]);
      var dNA = s[0] * gA, dNB = s[1] * gB;
      var dR1 = A * (st.S1 - s[2]) - (cA[0] * s[0] + cB[0] * s[1]) * A;
      var dR2 = A * (st.S2 - s[3]) - (cA[1] * s[0] + cB[1] * s[1]) * A;
      return [Math.max(0, s[0] + dt * dNA), Math.max(0, s[1] + dt * dNB),
        Math.max(0, s[2] + dt * dR1), Math.max(0, s[3] + dt * dR2)];
    }
    function run(nA0, nB0, keep, steps) {
      steps = steps || 12000;
      var s = [nA0, nB0, st.S1, st.S2], dt = 0.02, out = keep ? [[0, nA0, nB0, st.S1, st.S2]] : null;
      for (var i = 0; i < steps; i++) {
        s = step(s, dt);
        if (!isFinite(s[0]) || !isFinite(s[1])) break;
        if (keep && i % 20 === 0) out.push([(i + 1) * dt, s[0], s[1], s[2], s[3]]);
      }
      return { end: s, ser: out, tmax: steps * dt };
    }

    function verdict() {
      var r1 = run(0.1, 5.0, false, 8000).end, r2 = run(5.0, 0.1, false, 8000).end;
      var liveA1 = r1[0] > 0.05, liveB1 = r1[1] > 0.05;
      var liveA2 = r2[0] > 0.05, liveB2 = r2[1] > 0.05;
      if (liveA1 && liveB1 && liveA2 && liveB2) {
        return crossing() ? '공존 — 어느 쪽에서 출발해도 둘 다 남는다'
          : '둘 다 남지만 바닥 농도가 같다 — 안정한 공존이 아니라 중립이다';
      }
      if (!liveA1 && !liveB1 && !liveA2 && !liveB2) return '둘 다 유지 불가 — 공급이 두 바닥 농도에 못 미친다';
      if (liveA1 !== liveA2 || liveB1 !== liveB2) return '먼저 온 쪽이 이긴다 — 초기 밀도에 따라 결말이 갈린다';
      if (liveA1 && !liveB1) return '종 A 단독';
      if (liveB1 && !liveA1) return '종 B 단독';
      return '한 종만 남는다';
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? (416 + (w - 62) * 0.78) / w : 0.56; },
      label: '왼쪽은 두 자원의 농도를 축으로 한 평면과 두 영 증가선·소비 벡터의 쐐기·공급점, 오른쪽은 그 공급점에서 푼 시간 변화'
    });
    var ctx = cv.ctx, T;

    var rOut = api.readout('결말 ');
    var rS = api.readout('공급점 ');
    var rEq = api.readout('두 종 평형의 자원 농도 ');
    var rPQ = api.readout('소비 벡터 분해 ');
    var rLim = api.readout('무엇에 제한되나 ');

    api.slider({ id: ID + '-a1', label: '종 A 의 자원 1 바닥 농도', min: 0.2, max: 6, step: 0.1, value: st.a1,
      format: function (v) { return v.toFixed(1) + ' μM'; }, onInput: function (v) { st.a1 = v; refresh(); } });
    api.slider({ id: ID + '-a2', label: '종 A 의 자원 2 바닥 농도', min: 0.2, max: 6, step: 0.1, value: st.a2,
      format: function (v) { return v.toFixed(1) + ' μM'; }, onInput: function (v) { st.a2 = v; refresh(); } });
    api.slider({ id: ID + '-b1', label: '종 B 의 자원 1 바닥 농도', min: 0.2, max: 6, step: 0.1, value: st.b1,
      format: function (v) { return v.toFixed(1) + ' μM'; }, onInput: function (v) { st.b1 = v; refresh(); } });
    api.slider({ id: ID + '-b2', label: '종 B 의 자원 2 바닥 농도', min: 0.2, max: 6, step: 0.1, value: st.b2,
      format: function (v) { return v.toFixed(1) + ' μM'; }, onInput: function (v) { st.b2 = v; refresh(); } });
    api.slider({ id: ID + '-sa', label: '종 A 의 소비 벡터 기울기', min: 0.2, max: 5, step: 0.1, value: st.sA,
      format: function (v) { return '자원 2 를 ' + v.toFixed(1) + ' 배'; },
      onInput: function (v) { st.sA = v; refresh(); } });
    api.slider({ id: ID + '-sb', label: '종 B 의 소비 벡터 기울기', min: 0.2, max: 5, step: 0.1, value: st.sB,
      format: function (v) { return '자원 2 를 ' + v.toFixed(1) + ' 배'; },
      onInput: function (v) { st.sB = v; refresh(); } });

    var g = api.group();
    api.button('이 공급점에서 풀기', function () {
      series = [run(0.1, 5.0, true), run(5.0, 0.1, true)];
      draw();
    }, { primary: true, parent: g });
    api.button('기록 지우기', function () { series = null; draw(); }, { parent: g });

    var PA = null, PB = null, PC = null;
    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function dot(x, y, r, fill, sc, lw) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = fill; ctx.fill();
      if (sc) { ctx.strokeStyle = sc; ctx.lineWidth = lw || 1.6; ctx.stroke(); }
    }
    function starAt(x, y, r, fill, sc) {
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
        var px = x + rr * Math.cos(an), py = y + rr * Math.sin(an);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = sc; ctx.lineWidth = 1.4; ctx.stroke();
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      if (narrow) {
        var pah = Math.round((w - 62) * 0.78);
        PA = { L: 46, R: w - 16, T: 22, B: 22 + pah };
        PB = { L: 46, R: w - 16, T: 22 + pah + 62, B: 22 + pah + 180 };
        PC = { L: 46, R: w - 16, T: 22 + pah + 242, B: 22 + pah + 360 };
      } else {
        PA = { L: 46, R: w * 0.48, T: 22, B: h - 30 };
        PB = { L: w * 0.60, R: w - 16, T: 22, B: h * 0.47 };
        PC = { L: w * 0.60, R: w - 16, T: h * 0.60, B: h - 30 };
      }
      var ax = function (v) { return PA.L + v / MAXR * (PA.R - PA.L); };
      var ay = function (v) { return PA.B - v / MAXR * (PA.B - PA.T); };
      var R = eqR(), d = decomp();

      /* 쐐기 */
      if (d && crossing()) {
        var t1 = MAXR * 2, pA = [R[0] + d.cA[0] * t1, R[1] + d.cA[1] * t1];
        var pB = [R[0] + d.cB[0] * t1, R[1] + d.cB[1] * t1];
        ctx.save();
        ctx.beginPath(); ctx.rect(PA.L, PA.T, PA.R - PA.L, PA.B - PA.T); ctx.clip();
        ctx.beginPath();
        ctx.moveTo(ax(R[0]), ay(R[1]));
        ctx.lineTo(ax(pA[0]), ay(pA[1]));
        ctx.lineTo(ax(pB[0]), ay(pB[1]));
        ctx.closePath();
        ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
        ctx.restore();
      }
      seg(PA.L, PA.B, PA.R, PA.B, T.figInk, 1.4); seg(PA.L, PA.B, PA.L, PA.T, T.figInk, 1.4);
      for (var v = 0; v <= MAXR; v += 4) {
        seg(ax(v), PA.B, ax(v), PA.B + 4, T.figInk, 1.1);
        txt(String(v), ax(v), PA.B + 16, { a: 'center', c: T.figMuted, z: 11 });
        if (v > 0) {
          seg(PA.L - 4, ay(v), PA.L, ay(v), T.figInk, 1.1);
          txt(String(v), PA.L - 6, ay(v) + 4, { a: 'right', c: T.figMuted, z: 11 });
        }
      }
      txt('자원 1 의 농도 R₁ (μM)', (PA.L + PA.R) / 2, PA.B + 28, { a: 'center', z: 12 });
      txt('R₂', PA.L - 36, PA.T + 10, { z: 12 });

      /* 영 증가선 */
      function zngi(c1, c2, col, dash) {
        seg(ax(c1), ay(c2), ax(c1), ay(MAXR), col, 2.4, dash);
        seg(ax(c1), ay(c2), ax(MAXR), ay(c2), col, 2.4, dash);
      }
      zngi(st.a1, st.a2, T.figBlue, null);
      zngi(st.b1, st.b2, T.figAmber, [8, 5]);
      txt('종 A', PA.L + 8, PA.T + 14, { c: T.figBlue, z: 11, b: true });
      txt('종 B', PA.L + 8, PA.T + 30, { c: T.figAmber, z: 11, b: true });

      /* 소비 벡터 */
      if (d) {
        var LEN = 7;
        [[d.cA, T.figBlue], [d.cB, T.figAmber]].forEach(function (cc) {
          var ex = R[0] + cc[0][0] * LEN, ey = R[1] + cc[0][1] * LEN;
          seg(ax(R[0]), ay(R[1]), ax(ex), ay(ey), cc[1], 2.2);
          var dx = ax(ex) - ax(R[0]), dy = ay(ey) - ay(R[1]), dd = Math.hypot(dx, dy);
          var ux = dx / dd, uy = dy / dd;
          ctx.beginPath(); ctx.moveTo(ax(ex), ay(ey));
          ctx.lineTo(ax(ex) - ux * 8 - uy * 4.5, ay(ey) - uy * 8 + ux * 4.5);
          ctx.lineTo(ax(ex) - ux * 8 + uy * 4.5, ay(ey) - uy * 8 - ux * 4.5);
          ctx.closePath(); ctx.fillStyle = cc[1]; ctx.fill();
        });
        dot(ax(R[0]), ay(R[1]), 5, T.figInk, T.figPaper, 1.4);
      }
      /* 공급점 */
      starAt(ax(st.S1), ay(st.S2), 9, T.figRed, T.figPaper);
      var slx = ax(st.S1), sly = ay(st.S2), far = slx > (PA.L + PA.R) / 2;
      txt('공급점 (끌어 옮기기)', slx + (far ? -12 : 12), sly - 8,
        { z: 11, b: true, a: far ? 'right' : 'left' });

      /* 오른쪽 그래프 */
      function panel(P, title, picks, cols, dashes, unit) {
        seg(P.L, P.B, P.R, P.B, T.figInk, 1.4); seg(P.L, P.B, P.L, P.T, T.figInk, 1.4);
        txt(title, P.L, P.T - 6, { z: 12, b: true });
        if (!series) {
          txt('‘이 공급점에서 풀기’를 누르면', P.L + 10, (P.T + P.B) / 2 - 8, { c: T.figMuted, z: 12 });
          txt('여기에 시간 변화가 그려진다', P.L + 10, (P.T + P.B) / 2 + 10, { c: T.figMuted, z: 12 });
          return;
        }
        var s0 = series[0], tm = s0.tmax, vm = 0.001;
        s0.ser.forEach(function (s) { picks.forEach(function (k) { vm = Math.max(vm, s[k]); }); });
        vm = Math.max(vm, 1) * 1.15;
        var bx = function (t) { return P.L + t / tm * (P.R - P.L); };
        var by = function (val) { return P.B - val / vm * (P.B - P.T); };
        var stp = Math.pow(10, Math.floor(Math.log10(vm / 3)));
        if (vm / stp > 6) stp *= 2;
        for (var v2 = stp; v2 <= vm; v2 += stp) {
          seg(P.L, by(v2), P.R, by(v2), T.rule, 1, [3, 4]);
          txt(v2.toFixed(stp < 1 ? 1 : 0), P.L - 6, by(v2) + 4, { a: 'right', c: T.figMuted, z: 11 });
        }
        for (var t3 = 0; t3 <= tm + 1e-6; t3 += tm / 4) {
          seg(bx(t3), P.B, bx(t3), P.B + 4, T.figInk, 1.1);
          txt(t3.toFixed(0), bx(t3), P.B + 15, { a: 'center', c: T.figMuted, z: 11 });
        }
        picks.forEach(function (k, idx) {
          ctx.beginPath(); ctx.strokeStyle = cols[idx]; ctx.lineWidth = 2;
          if (dashes[idx]) ctx.setLineDash(dashes[idx]);
          s0.ser.forEach(function (s, i) {
            var X = bx(s[0]), Y = by(s[k]);
            if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
          });
          ctx.stroke(); ctx.setLineDash([]);
        });
        txt('시간 (임의 단위)', (P.L + P.R) / 2, P.B + 28, { a: 'center', z: 11, c: T.figMuted });
        txt(unit, P.R, P.T - 6, { a: 'right', z: 11, c: T.figMuted });
      }
      panel(PB, '두 종의 밀도', [1, 2], [T.figBlue, T.figAmber], [null, [8, 5]],
        '실선 A · 파선 B');
      panel(PC, '두 자원의 농도', [3, 4], [T.figGreen, T.figViolet], [null, [8, 5]],
        '실선 R₁ · 파선 R₂');
      if (series) {
        txt('종 A 가 적게 시작한 경우', PB.L + 10, PB.T + 14, { c: T.figMuted, z: 11 });
      }
    }

    /* 공급점 끌기 */
    var dragging = false;
    function toData(e) {
      var rct = cv.canvas.getBoundingClientRect();
      var x = e.clientX - rct.left, y = e.clientY - rct.top;
      return { x: x, y: y,
        R1: (x - PA.L) / (PA.R - PA.L) * MAXR, R2: (PA.B - y) / (PA.B - PA.T) * MAXR };
    }
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!PA) return;
      var p = toData(e);
      if (p.x < PA.L - 10 || p.x > PA.R + 10 || p.y < PA.T - 10 || p.y > PA.B + 10) return;
      dragging = true;
      try { cv.canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
      st.S1 = Math.min(MAXR, Math.max(0, p.R1)); st.S2 = Math.min(MAXR, Math.max(0, p.R2));
      series = null; refresh(); e.preventDefault();
    });
    cv.canvas.addEventListener('pointermove', function (e) {
      if (!dragging || !PA) return;
      var p = toData(e);
      st.S1 = Math.min(MAXR, Math.max(0, p.R1)); st.S2 = Math.min(MAXR, Math.max(0, p.R2));
      refresh();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      cv.canvas.addEventListener(ev, function () { dragging = false; });
    });

    function refresh() {
      var R = eqR(), d = decomp();
      rOut.set(verdict());
      rS.set('(' + st.S1.toFixed(1) + ', ' + st.S2.toFixed(1) + ') μM');
      rEq.set(crossing() ? '(' + R[0].toFixed(1) + ', ' + R[1].toFixed(1) + ') μM'
        : '두 영 증가선이 교차하지 않는다');
      if (d) {
        rPQ.set('종 A 쪽 ' + d.p.toFixed(2) + ' · 종 B 쪽 ' + d.q.toFixed(2)
          + (d.p > 0 && d.q > 0 ? ' (둘 다 양수 → 쐐기 안)' : ' (음수가 있다 → 쐐기 밖)'));
      } else { rPQ.set('두 소비 벡터가 평행하다'); }
      if (!crossing()) {
        rLim.set('두 종이 같은 자원에 제한된다');
      } else {
        rLim.set('종 A 는 자원 ' + (st.a1 > st.b1 ? '1' : '2') + ', 종 B 는 자원 '
          + (st.a1 > st.b1 ? '2' : '1') + ' 에 제한된다');
      }
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    refresh();
  }
});
