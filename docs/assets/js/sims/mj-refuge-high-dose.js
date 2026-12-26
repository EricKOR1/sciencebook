/* 진화생물학 8 ⑯ 내성 관리 피난처 설계 실험대 — 저항성을 열성으로 유지한다는 전제가 깨질 때 */
Sims.register('mj-refuge-high-dose', {
  title: '피난처 설계 실험대 — 피난처 비율과 ‘고용량’ 가운데 무엇이 먼저인가',
  caption: '처리 구역에서는 감수성 동형접합체가 죽고, 피난처에서는 모두 산다고 본 가장 단순한 모형이다. ' +
    '피난처 비율 θ, 이형접합체가 처리 구역에서 살아남는 비율(‘고용량’이 얼마나 완전한가), 초기 저항성 빈도, ' +
    '저항성의 적응도 비용을 움직여 보자. 왼쪽은 저항성 대립유전자 빈도의 궤적과 q = 0.5 에 이르는 세대 수, ' +
    '오른쪽은 θ 를 가로축으로 한 도달 세대 곡선을 이형접합체 생존율 0 · 0.01 · 0.05 세 경우로 겹쳐 그린 것이다. ' +
    '이형접합체가 조금만 살아남아도 곡선이 통째로 내려앉는 것, 곧 저항성이 열성이 아니게 되는 쪽이 피난처 비율보다 크게 작용한다는 것을 확인해 보자. ' +
    '가정: 무작위 교배, 겹치지 않는 세대, 이주·공간 구조 없음, 자원과 농도의 분포가 고르다. ' +
    '이 책은 작용 물질의 이름·농도·사용 방법을 다루지 않는다.',
  init: function (api) {
    var ID = 'mj-refuge-high-dose';
    var DEF = { th: 0.20, w: 0.0, q0: 0.001, c: 0.0 };
    var st = { th: DEF.th, w: DEF.w, q0: DEF.q0, c: DEF.c, log: false };
    var T;

    /* 한 세대: 피난처 비율 θ, 처리 구역에서 RR 는 살고 RS 는 비율 w 로 살며 SS 는 죽는다.
       저항성 비용 c 는 두 구역 모두에서 RR 에 (1-c), RS 에 (1-c/2) 로 붙는다. */
    function step(q, th, w, c) {
      var p = 1 - q;
      var wRR = 1 - c, wRS = 1 - c / 2;
      var ref = th * (q * q * wRR + 2 * p * q * wRS + p * p);
      var trt = (1 - th) * (q * q * wRR + 2 * p * q * wRS * w);
      var tot = ref + trt;
      if (tot <= 0) return q;
      var qa = th * (q * q * wRR + p * q * wRS) + (1 - th) * (q * q * wRR + p * q * wRS * w);
      return Math.min(1, Math.max(0, qa / tot));
    }
    function reach(th, w, c, q0, target, cap) {
      var q = q0, g = 0;
      while (q < target && g < cap) { var qn = step(q, th, w, c); if (qn <= q && g > 5) return cap; q = qn; g++; }
      return q >= target ? g : cap;
    }
    function traj(n) {
      var q = st.q0, out = [q], i;
      for (i = 0; i < n; i++) { q = step(q, st.th, st.w, st.c); out.push(q); }
      return out;
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.54; },
      label: '왼쪽은 세대에 따른 저항성 대립유전자 빈도의 궤적, 오른쪽은 피난처 비율에 따른 q = 0.5 도달 세대 곡선 세 개'
    });
    var ctx = cv.ctx;

    var rG = api.readout('q = 0.5 도달 세대 ');
    var rH = api.readout('이형접합체 처리 구역 생존율 ');
    var rD = api.readout('생존율 0 일 때와 견주면 ');

    var sTh = api.slider({
      id: ID + '-th', label: '피난처 비율 θ', min: 0.02, max: 0.60, step: 0.01, value: st.th,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.th = v; draw(); }
    });
    var sW = api.slider({
      id: ID + '-w', label: '이형접합체 생존율', min: 0, max: 0.30, step: 0.01, value: st.w,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.w = v; draw(); }
    });
    var sQ = api.slider({
      id: ID + '-q0', label: '초기 저항성 빈도 q₀', min: -4, max: -2, step: 0.1, value: Math.log(DEF.q0) / Math.LN10,
      format: function (v) { return Math.pow(10, v).toPrecision(2); },
      onInput: function (v) { st.q0 = Math.pow(10, v); draw(); }
    });
    var sC = api.slider({
      id: ID + '-c', label: '저항성의 적응도 비용', min: 0, max: 0.10, step: 0.005, value: st.c,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.c = v; draw(); }
    });

    var g1 = api.group();
    var bLog = api.button('세로축 로그로 보기', function () {
      st.log = !st.log;
      bLog.setAttribute('aria-pressed', st.log ? 'true' : 'false');
      draw();
    }, { toggle: true, parent: g1 });
    api.button('처음으로', function () {
      st.log = false; bLog.setAttribute('aria-pressed', 'false');
      sTh.set(DEF.th); sW.set(DEF.w); sC.set(DEF.c);
      sQ.set(Math.log(DEF.q0) / Math.LN10);
    }, { parent: g1 });

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk;
      ctx.textAlign = o.a || 'left';
      ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560, i;
      ctx.clearRect(0, 0, w, h);
      var A, B;
      if (narrow) {
        A = { L: 50, R: w - 14, T: 46, B: h * 0.44 };
        B = { L: 50, R: w - 14, T: h * 0.56 + 14, B: h - 62 };
      } else {
        A = { L: 52, R: w * 0.47, T: 46, B: h - 54 };
        B = { L: w * 0.58, R: w - 16, T: 46, B: h - 54 };
      }

      var CAP = 4000;
      var gHit = reach(st.th, st.w, st.c, st.q0, 0.5, CAP);
      var gBase = reach(st.th, 0, st.c, st.q0, 0.5, CAP);
      rG.set(gHit >= CAP ? '4 000 세대 안에 이르지 않음' : gHit + ' 세대');
      rH.set(st.w.toFixed(2));
      rD.set(st.w === 0 ? '같은 조건이다' :
        (gBase >= CAP ? '견줄 기준이 4 000 세대 밖' : (gBase / Math.max(1, gHit)).toFixed(1) + ' 배 빨라짐'));

      /* ── 왼쪽: 궤적 ── */
      var GMAX = Math.min(2000, Math.max(400, Math.ceil(Math.min(gHit, CAP) * 1.3 / 100) * 100));
      var tr = traj(GMAX);
      var ax = function (g) { return A.L + g / GMAX * (A.R - A.L); };
      var LOGLO = -4.2;                      /* 로그 눈금의 아래 끝 */
      var ay = function (q) {
        if (!st.log) return A.B - Math.min(1, q) * (A.B - A.T);
        var v = Math.log(Math.max(q, 6.3e-5)) / Math.LN10;
        return A.B - (Math.max(LOGLO, v) - LOGLO) / (0 - LOGLO) * (A.B - A.T);
      };
      txt('저항성 대립유전자 빈도의 궤적', A.L - 38, A.T - 22, { b: true, z: 13 });
      if (!st.log) {
        for (i = 0; i <= 4; i++) {
          var qv = i / 4;
          seg(A.L, ay(qv), A.R, ay(qv), T.figLine, 1, [3, 5]);
          txt(qv.toFixed(2), A.L - 6, ay(qv) + 4, { a: 'right', z: 11, c: T.figMuted });
        }
      } else {
        var decs = [1, 0.1, 0.01, 0.001, 0.0001], dlab = ['1', '0.1', '0.01', '0.001', '0.0001'];
        for (i = 0; i < decs.length; i++) {
          seg(A.L, ay(decs[i]), A.R, ay(decs[i]), T.figLine, 1, [3, 5]);
          txt(dlab[i], A.L - 6, ay(decs[i]) + 4, { a: 'right', z: 11, c: T.figMuted });
        }
      }
      seg(A.L, A.B, A.R, A.B, T.figInk, 1.2);
      seg(A.L, A.T, A.L, A.B, T.figInk, 1.2);
      var tick = GMAX / 4;
      for (i = 0; i <= 4; i++) {
        seg(ax(i * tick), A.B, ax(i * tick), A.B + 4, T.figInk, 1);
        txt(String(Math.round(i * tick)), ax(i * tick), A.B + 17, { a: 'center', z: 11, c: T.figMuted });
      }
      txt('세대', (A.L + A.R) / 2, A.B + 34, { a: 'center', z: 11, c: T.figMuted });
      seg(A.L, ay(0.5), A.R, ay(0.5), T.figMuted, 1.4, [6, 4]);
      txt('q = 0.5', A.R - 2, ay(0.5) - 6, { a: 'right', z: 11, c: T.figMuted });
      ctx.beginPath();
      for (i = 0; i <= GMAX; i++) {
        var X = ax(i), Y = ay(tr[i]);
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.stroke();
      if (gHit < CAP && gHit <= GMAX) {
        seg(ax(gHit), ay(0.5), ax(gHit), A.B, T.figRed, 1.2, [4, 4]);
        ctx.beginPath(); ctx.arc(ax(gHit), ay(0.5), 4.6, 0, 6.2832);
        ctx.fillStyle = T.figRed; ctx.fill();
        txt(gHit + ' 세대', ax(gHit) + 6, ay(0.5) + 20, { z: 20, b: true, c: T.figRed });
      } else {
        txt('이 설정에서는 오래 걸린다', A.L + 10, A.T + 24, { z: 14, b: true, c: T.figRed });
      }

      /* ── 오른쪽: θ 에 따른 도달 세대 ── */
      var bx = function (t) { return B.L + t / 0.6 * (B.R - B.L); };
      var by = function (g) {
        var v = Math.log(Math.max(1, Math.min(g, 3000))) / Math.LN10;   /* 0 ~ 3.477 */
        return B.B - (v / 3.4771) * (B.B - B.T);
      };
      txt('피난처 비율에 따른 도달 세대', B.L - 38, B.T - 22, { b: true, z: 13 });
      var ydecs = [1, 10, 100, 1000];
      for (i = 0; i < ydecs.length; i++) {
        seg(B.L, by(ydecs[i]), B.R, by(ydecs[i]), T.figLine, 1, [3, 5]);
        txt(String(ydecs[i]), B.L - 6, by(ydecs[i]) + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      seg(B.L, B.B, B.R, B.B, T.figInk, 1.2);
      seg(B.L, B.T, B.L, B.B, T.figInk, 1.2);
      for (i = 0; i <= 3; i++) {
        var tv = i * 0.2;
        seg(bx(tv), B.B, bx(tv), B.B + 4, T.figInk, 1);
        txt(tv.toFixed(1), bx(tv), B.B + 17, { a: 'center', z: 11, c: T.figMuted });
      }
      txt('피난처 비율 θ', (B.L + B.R) / 2, B.B + 34, { a: 'center', z: 11, c: T.figMuted });
      txt('도달 세대(로그)', B.L - 38, B.T - 8, { z: 11, c: T.figMuted });
      var curves = [{ w: 0, c: T.figBlue, lab: '생존율 0' },
                    { w: 0.01, c: T.figViolet, lab: '0.01' },
                    { w: 0.05, c: T.figAmber, lab: '0.05' }];
      /* 이름표 y 를 미리 구해 서로 겹치지 않게 벌린다(세 곡선이 모두 상한에 닿으면 한자리에 모인다) */
      var labY = [];
      for (var cj = 0; cj < curves.length; cj++) {
        var yv = by(reach(0.6, curves[cj].w, st.c, st.q0, 0.5, 3000)) - 7;
        if (yv < B.T + 11) yv = B.T + 11;
        if (cj > 0 && yv < labY[cj - 1] + 14) yv = labY[cj - 1] + 14;
        labY.push(yv);
      }
      for (var ci = 0; ci < curves.length; ci++) {
        ctx.beginPath();
        var first = true;
        for (var k = 0; k <= 58; k++) {
          var th = 0.02 + k * (0.58 / 58);
          var gg = reach(th, curves[ci].w, st.c, st.q0, 0.5, 3000);
          var X2 = bx(th), Y2 = by(gg);
          if (first) { ctx.moveTo(X2, Y2); first = false; } else ctx.lineTo(X2, Y2);
        }
        ctx.strokeStyle = curves[ci].c; ctx.lineWidth = 2.2; ctx.stroke();
        txt(curves[ci].lab, B.R - 2, labY[ci], { a: 'right', z: 11, c: curves[ci].c, b: true });
      }
      var gnow = reach(st.th, st.w, st.c, st.q0, 0.5, 3000);
      ctx.beginPath(); ctx.arc(bx(st.th), by(gnow), 5, 0, 6.2832);
      ctx.fillStyle = T.figRed; ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.4; ctx.stroke();
      txt('지금 설정', bx(st.th) + 8, by(gnow) + 16, { z: 11, c: T.figRed, b: true });
      txt('조금만 살아남아도 곡선이 통째로 내려앉는다.', B.L - 38, B.B + 52, { z: 11, c: T.figMuted });
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
