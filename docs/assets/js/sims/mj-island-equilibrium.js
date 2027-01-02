/* 생태학 6 ⑪ 섬 생물 지리 평형 — 이입·멸종 직선의 교점과 완화 과정 */
Sims.register('mj-island-equilibrium', {
  title: '섬 생물 지리 평형 — 종 수는 같아도 회전율은 다를 수 있다',
  caption: '이입률 I(S) = I₀(1 − S/P) 와 멸종률 E(S) = E₁S/P 의 교점이 평형 종 수이고, ' +
    '그 자리의 세로 좌표가 종 회전율이다. I₀·E₁·본토 종 풀 P 를 움직여 보자. ' +
    '왼쪽은 두 직선과 교점, 오른쪽은 텅 빈 섬이 평형으로 다가가는 S(t) = 평형값 × (1 − exp(−t/τ)) 곡선이다. ' +
    '‘지금 설정 기억하기’를 누르면 그 설정이 옅은 점선으로 남아 다음 설정과 겹쳐 볼 수 있다 — ' +
    '평형 종 수는 같은데 회전율만 다른 두 섬을 스스로 찾아보자(I₀ 와 E₁ 을 같은 비로 키우거나 줄이면 된다). ' +
    '가정: 종을 모두 동등하게 보고 두 속도가 S 에 일차로 의존한다고 둔 맥아더–윌슨의 가장 단순한 꼴이다. ' +
    '섬 안의 종 분화, 종마다 다른 정착·멸종 확률, 섬 사이의 이입은 들어 있지 않다. ' +
    '난수를 쓰지 않으므로 같은 설정이면 언제나 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-island-eq', TEND = 60;
    var st = { I0: 14, E1: 6, P: 250 };
    var ghost = null;

    function model(s) {
      var Sh = s.P * s.I0 / (s.I0 + s.E1);
      var T = s.I0 * s.E1 / (s.I0 + s.E1);
      var tau = s.P / (s.I0 + s.E1);
      return { Sh: Sh, T: T, tau: tau, t90: Math.LN10 * tau };
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.52; },
      label: '왼쪽은 종 수에 대한 이입·멸종 직선과 그 교점, 오른쪽은 텅 빈 섬의 종 수가 평형으로 다가가는 곡선'
    });
    var ctx = cv.ctx, T;

    var rS = api.readout('평형 종 수 ');
    var rT = api.readout('회전율 ');
    var rTau = api.readout('완화 시간 τ ');
    var r90 = api.readout('평형의 90 % 도달 ');
    var rCmp = api.readout('기억한 설정과 견주면 ');

    api.slider({ id: ID + '-i', label: '빈 섬의 이입률 I₀', min: 1, max: 40, step: 1, value: st.I0,
      format: function (v) { return v.toFixed(0) + ' 종/년'; },
      onInput: function (v) { st.I0 = v; redraw(); } });
    api.slider({ id: ID + '-e', label: '꽉 찼을 때의 멸종률 E₁', min: 1, max: 40, step: 1, value: st.E1,
      format: function (v) { return v.toFixed(0) + ' 종/년'; },
      onInput: function (v) { st.E1 = v; redraw(); } });
    api.slider({ id: ID + '-p', label: '본토 종 풀 P', min: 50, max: 600, step: 10, value: st.P,
      format: function (v) { return v.toFixed(0) + ' 종'; },
      onInput: function (v) { st.P = v; redraw(); } });

    var g = api.group();
    api.button('지금 설정 기억하기', function () {
      ghost = { I0: st.I0, E1: st.E1, P: st.P }; redraw();
    }, { primary: true, parent: g });
    api.button('비교 지우기', function () { ghost = null; redraw(); }, { parent: g });

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function chip(str, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      var w = ctx.measureText(str).width, a = o.a || 'left';
      var bx = a === 'center' ? x - w / 2 : a === 'right' ? x - w : x;
      ctx.globalAlpha = 0.97; ctx.fillStyle = T.figPaper;
      ctx.fillRect(bx - 3, y - (o.z || 12) - 1, w + 6, (o.z || 12) + 6);
      ctx.globalAlpha = 1;
      txt(str, x, y, o);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function dot(x, y, r, fill, strokeC) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
      ctx.fillStyle = fill; ctx.fill();
      if (strokeC) { ctx.strokeStyle = strokeC; ctx.lineWidth = 1.4; ctx.stroke(); }
    }
    function nice(v) {
      if (v >= 100) return v.toFixed(1);
      if (v >= 10) return v.toFixed(2);
      return v.toFixed(2);
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var cur = model(st), gh = ghost ? model(ghost) : null;
      var A, B;
      if (narrow) {
        A = { L: 54, R: w - 14, T: 26, B: h * 0.46 - 26 };
        B = { L: 54, R: w - 14, T: h * 0.52 + 8, B: h - 30 };
      } else {
        A = { L: 54, R: w / 2 - 26, T: 26, B: h - 32 };
        B = { L: w / 2 + 48, R: w - 14, T: 26, B: h - 32 };
      }

      /* ── 왼쪽: 이입·멸종 직선 ── */
      var pmax = Math.max(st.P, ghost ? ghost.P : 0);
      var rmax = Math.max(st.I0, st.E1, ghost ? Math.max(ghost.I0, ghost.E1) : 0) * 1.1;
      var ax = function (s) { return A.L + s / pmax * (A.R - A.L); };
      var ay = function (v) { return A.B - v / rmax * (A.B - A.T); };
      seg(A.L, A.B, A.R, A.B, T.figMuted, 1.4); seg(A.L, A.B, A.L, A.T, T.figMuted, 1.4);
      var stepS = pmax <= 200 ? 50 : (pmax <= 400 ? 100 : 150);
      for (var s0 = 0; s0 <= pmax + 1; s0 += stepS) {
        seg(ax(s0), A.B, ax(s0), A.B + 4, T.figMuted, 1.2);
        txt(String(s0), ax(s0), A.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      var stepR = rmax <= 12 ? 2 : (rmax <= 26 ? 5 : 10);
      for (var v0 = 0; v0 <= rmax; v0 += stepR) {
        seg(A.L, ay(v0), A.R, ay(v0), T.rule, 1, [3, 4]);
        txt(String(v0), A.L - 6, ay(v0) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      if (gh) {
        seg(ax(0), ay(ghost.I0), ax(ghost.P), ay(0), T.figMuted, 1.4, [5, 4]);
        seg(ax(0), ay(0), ax(ghost.P), ay(ghost.E1), T.figMuted, 1.4, [5, 4]);
        dot(ax(gh.Sh), ay(gh.T), 4.6, T.figPaper, T.figMuted);
      }
      seg(ax(0), ay(st.I0), ax(st.P), ay(0), T.figBlue, 2.4);
      seg(ax(0), ay(0), ax(st.P), ay(st.E1), T.figRed, 2.4);
      seg(ax(cur.Sh), A.B, ax(cur.Sh), ay(cur.T), T.figInk, 1.2, [4, 4]);
      seg(A.L, ay(cur.T), ax(cur.Sh), ay(cur.T), T.figInk, 1.2, [4, 4]);
      dot(ax(cur.Sh), ay(cur.T), 5.4, T.figInk, T.figPaper);
      chip('이입 I(S)', ax(2), ay(st.I0) - 7, { c: T.figBlue, z: 11, b: true });
      chip('멸종 E(S)', ax(st.P) - 2, ay(st.E1) - 7, { a: 'right', c: T.figRed, z: 11, b: true });
      txt('속도 (종/년)', A.L - 44, A.T - 10, { c: T.figInk, z: 11 });
      txt('섬에 있는 종 수 S', (A.L + A.R) / 2, A.B + 30, { a: 'center', c: T.figInk, z: 12 });
      var lx = Math.min(Math.max(ax(cur.Sh), A.L + 62), A.R - 62);
      var up = ay(cur.T) - 32 > A.T + 10;
      if (up && Math.abs(ay(cur.T) - 26 - (ay(st.E1) - 7)) < 24 && ax(cur.Sh) > A.R - 180) up = false;
      if (up && Math.abs(ay(cur.T) - 26 - (ay(st.I0) - 7)) < 24 && ax(cur.Sh) < A.L + 180) up = false;
      var ly1 = up ? ay(cur.T) - 26 : ay(cur.T) + 20;
      var ly2 = up ? ay(cur.T) - 10 : ay(cur.T) + 36;
      chip('평형 ' + nice(cur.Sh) + ' 종', lx, ly1, { a: 'center', c: T.figInk, z: 11, b: true });
      chip('회전율 ' + nice(cur.T), lx, ly2, { a: 'center', c: T.figInk, z: 11 });

      /* ── 오른쪽: 완화 곡선 ── */
      var smax = Math.max(cur.Sh, gh ? gh.Sh : 0) * 1.2;
      if (smax <= 0) smax = 1;
      var bx = function (t) { return B.L + t / TEND * (B.R - B.L); };
      var by = function (v) { return B.B - v / smax * (B.B - B.T); };
      seg(B.L, B.B, B.R, B.B, T.figMuted, 1.4); seg(B.L, B.B, B.L, B.T, T.figMuted, 1.4);
      for (var t0 = 0; t0 <= TEND; t0 += 10) {
        seg(bx(t0), B.B, bx(t0), B.B + 4, T.figMuted, 1.2);
        txt(String(t0), bx(t0), B.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      var stepY = smax <= 60 ? 10 : (smax <= 150 ? 25 : (smax <= 320 ? 50 : 100));
      for (var y0 = 0; y0 <= smax; y0 += stepY) {
        seg(B.L, by(y0), B.R, by(y0), T.rule, 1, [3, 4]);
        txt(String(y0), B.L - 6, by(y0) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      function relax(m, color, dash, wid) {
        ctx.beginPath(); ctx.setLineDash(dash || []);
        ctx.strokeStyle = color; ctx.lineWidth = wid || 2.4;
        for (var i = 0; i <= 240; i++) {
          var t = TEND * i / 240, y = by(m.Sh * (1 - Math.exp(-t / m.tau)));
          if (i === 0) ctx.moveTo(bx(t), y); else ctx.lineTo(bx(t), y);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (gh) {
        seg(B.L, by(gh.Sh), B.R, by(gh.Sh), T.figMuted, 1.2, [5, 4]);
        relax(gh, T.figMuted, [5, 4], 1.8);
      }
      seg(B.L, by(cur.Sh), B.R, by(cur.Sh), T.figGreen, 1.4, [6, 4]);
      relax(cur, T.figBlue, null, 2.6);
      chip('평형 종 수', B.R - 4, by(cur.Sh) - 7, { a: 'right', c: T.figGreen, z: 11, b: true });
      if (cur.tau <= TEND) {
        seg(bx(cur.tau), B.B, bx(cur.tau), by(cur.Sh * (1 - Math.exp(-1))), T.figAmber, 1.2, [4, 4]);
        dot(bx(cur.tau), by(cur.Sh * (1 - Math.exp(-1))), 4.4, T.figAmber, T.figPaper);
        txt('τ', bx(cur.tau) + 4, B.B - 6, { c: T.figAmber, z: 12, b: true });
      }
      if (cur.t90 <= TEND) {
        dot(bx(cur.t90), by(cur.Sh * 0.9), 4.4, T.figViolet, T.figPaper);
        txt('90 %', bx(cur.t90) + 5, by(cur.Sh * 0.9) + 4, { c: T.figViolet, z: 11, b: true });
      }
      txt('종 수 S(t)', B.L - 44, B.T - 10, { c: T.figInk, z: 11 });
      txt('텅 빈 섬이 지난 햇수 (년)', (B.L + B.R) / 2, B.B + 30, { a: 'center', c: T.figInk, z: 12 });
      if (ghost) {
        txt('옅은 점선 = 기억한 설정', B.L + 6, B.T + 12, { c: T.figMuted, z: 11 });
      }
    }

    function redraw() {
      var cur = model(st);
      rS.set(nice(cur.Sh) + ' 종');
      rT.set(nice(cur.T) + ' 종/년');
      rTau.set(nice(cur.tau) + ' 년');
      r90.set(nice(cur.t90) + ' 년');
      if (!ghost) {
        rCmp.set('아직 기억한 설정이 없다');
      } else {
        var gh = model(ghost);
        var dS = Math.abs(cur.Sh - gh.Sh) / Math.max(cur.Sh, gh.Sh);
        var ratio = cur.T / gh.T;
        rCmp.set((dS < 0.01 ? '평형 종 수는 같고 ' : '평형 종 수가 ' + nice(gh.Sh) + ' → ' + nice(cur.Sh) + ', ')
          + '회전율은 ' + (ratio >= 1 ? ratio.toFixed(2) + '배' : (1 / ratio).toFixed(2) + '배 작음'));
      }
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    redraw();
  }
});
