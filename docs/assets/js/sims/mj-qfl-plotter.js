/* 광물·암석학 9: 점 세기 결과를 QFL·QmFLt 삼각도에 찍어 보는 시뮬.
   QFL  : Q = Qm + Qp,  F,  L.            QmFLt: Qm,  F,  Lt = L + Qp.
   백분율은 네 수의 합 N(골격 점수)을 100 으로 다시 계산한다.
   표준 오차는 이항 분포로 SE = √(p(1−p)/N)  (p 는 소수, 백분율로 바꿔 적는다).
   구역 경계는 본문 표를 직선으로 옮긴 모식이며 자료집마다 조금씩 다르다. */
Sims.register('mj-qfl-plotter', {
  title: 'QFL·QmFLt 삼각도에 조성을 찍어 보기',
  caption: '점 세기 결과 네 수를 넣으면 왼쪽 QFL 삼각도와 오른쪽 QmFLt 삼각도에 점이 함께 찍힌다. 오른쪽 삼각도의 속 빈 점은 같은 자료를 QFL 로 센 자리이고, 속이 찬 점은 처트와 다결정 석영을 Lt 로 옮긴 자리다. 둘을 잇는 파선이 길수록 그 사암에 처트·다결정 석영이 많다는 뜻이다. 아래에는 다시 계산한 백분율과 이항 분포로 구한 표준 오차 √(p(1−p)/N) 를 적는다 — 점을 400 개 셌을 때 50 % 근처의 표준 오차는 2.5 %p 쯤이므로, 그보다 작은 차이로 기원지를 가르는 것은 무리다. 구역 경계는 본문 표를 직선으로 옮긴 모식이고 자료집마다 조금씩 다르며, 판별은 확률적 경향이지 결정론적 규칙이 아니다.',
  init: function (api) {
    var s = { qm: 180, qp: 110, f: 20, l: 90 };
    var FIELDS = [
      { nm: '대륙 안쪽', pts: [[100, 0, 0], [85, 15, 0], [85, 0, 15]], k: 'figSoftAmber', e: 'figAmber' },
      { nm: '기반암 융기대', pts: [[85, 15, 0], [85, 7.5, 7.5], [50, 25, 25], [50, 35, 15], [0, 85, 15], [0, 100, 0]], k: 'figSoftBlue', e: 'figBlue' },
      { nm: '재순환 조산대', pts: [[85, 7.5, 7.5], [85, 0, 15], [50, 0, 50], [50, 25, 25]], k: 'figSoftTeal', e: 'figTeal' },
      { nm: '절개된 마그마호', pts: [[50, 35, 15], [50, 0, 50], [0, 50, 50], [0, 85, 15]], k: 'figSoftGreen', e: 'figGreen' },
      { nm: '절개 안 된 마그마호', pts: [[50, 0, 50], [0, 50, 50], [0, 0, 100]], k: 'figSoftViolet', e: 'figViolet' }
    ];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.47; }, label: 'QFL 삼각도와 QmFLt 삼각도에 찍힌 조성' });
    var ctx = cv.ctx;
    var rN = api.readout('골격 점수 N '), rQfl = api.readout('QFL '), rQmflt = api.readout('QmFLt ');
    var rSe = api.readout('표준 오차 '), rField = api.readout('든 구역 ');

    var sl = {};
    [['qm', '단결정 석영 Qm'], ['qp', '다결정 석영 Qp(처트 포함)'], ['f', '장석 F'], ['l', '암편 L']].forEach(function (e) {
      sl[e[0]] = api.slider({ id: 'mj-qfl-plotter-' + e[0], label: e[1], min: 0, max: 400, step: 1, value: s[e[0]],
        format: function (v) { return v + ' 점'; }, onInput: function (v) { s[e[0]] = v; update(); } });
    });
    var g = api.group();
    [['대륙 안쪽', 360, 20, 15, 5], ['재순환 조산대', 180, 110, 20, 90], ['마그마호', 80, 20, 140, 160]].forEach(function (p) {
      api.button(p[0], function () { sl.qm.set(p[1]); sl.qp.set(p[2]); sl.f.set(p[3]); sl.l.set(p[4]); }, { parent: g });
    });

    function qfl() { var N = s.qm + s.qp + s.f + s.l; return N ? [(s.qm + s.qp) / N * 100, s.f / N * 100, s.l / N * 100] : null; }
    function qmflt() { var N = s.qm + s.qp + s.f + s.l; return N ? [s.qm / N * 100, s.f / N * 100, (s.l + s.qp) / N * 100] : null; }
    function se(p, N) { var x = p / 100; return N ? Math.sqrt(x * (1 - x) / N) * 100 : 0; }

    // 구역 판정 — 위 다각형과 같은 경계를 부등식으로 적은 것(삼각형의 변 위에 놓인 점도 빠지지 않는다).
    // Q 85 위: 대륙 안쪽.  Q 50~85: F > L 이면 기반암 융기대, L > F 이면 재순환 조산대.
    // Q 50 아래: L 15 미만은 기반암 융기대(Q–F 변을 따라 내려온 띠), L 15~50 은 절개된 마그마호, L 50 위는 절개 안 된 마그마호.
    function inField(t) {
      var q = t[0], f = t[1], l = t[2], e = 1e-9;
      function eq(a, b) { return Math.abs(a - b) < e; }
      if (eq(q, 85) || eq(q, 50)) return null;
      if (q > 85) return FIELDS[0];
      if (q > 50) return eq(f, l) ? null : FIELDS[f > l ? 1 : 2];
      if (eq(l, 15) || eq(l, 50)) return null;
      return FIELDS[l < 15 ? 1 : (l < 50 ? 3 : 4)];
    }

    function fmt1(v) { return v.toFixed(1); }
    function update() {
      var N = s.qm + s.qp + s.f + s.l, a = qfl(), b = qmflt();
      rN.set(N ? N + ' 점' : '0 점 — 넷 가운데 하나는 0 보다 커야 한다');
      rQfl.set(a ? 'Q ' + fmt1(a[0]) + ' · F ' + fmt1(a[1]) + ' · L ' + fmt1(a[2]) + ' %' : '—');
      rQmflt.set(b ? 'Qm ' + fmt1(b[0]) + ' · F ' + fmt1(b[1]) + ' · Lt ' + fmt1(b[2]) + ' %' : '—');
      rSe.set(a ? '±' + fmt1(se(a[0], N)) + ' · ±' + fmt1(se(a[1], N)) + ' · ±' + fmt1(se(a[2], N)) + ' %p (QFL 차례대로)' : '—');
      var fd = a ? inField(a) : null;
      rField.set(a ? (fd ? fd.nm + ' (QFL 기준)' : '구역 경계 위') : '—');
      draw();
    }

    function tri(T, cx, ytop, side, labels, title) {
      var hgt = side * Math.sqrt(3) / 2;
      var Qp = [cx, ytop], Fp = [cx - side / 2, ytop + hgt], Lp = [cx + side / 2, ytop + hgt];
      function P(q, f, l) { var t = q + f + l || 1; q /= t; f /= t; l /= t; return [Qp[0] * q + Fp[0] * f + Lp[0] * l, Qp[1] * q + Fp[1] * f + Lp[1] * l]; }
      FIELDS.forEach(function (fd) {
        ctx.beginPath();
        fd.pts.forEach(function (v, i) { var p = P(v[0], v[1], v[2]); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
        ctx.closePath(); ctx.fillStyle = T[fd.k]; ctx.fill();
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.1; ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(Qp[0], Qp[1]); ctx.lineTo(Fp[0], Fp[1]); ctx.lineTo(Lp[0], Lp[1]); ctx.closePath();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke();
      for (var i = 1; i < 10; i++) {
        [[Qp, Fp], [Fp, Lp], [Lp, Qp]].forEach(function (e) {
          var ax = e[0][0] + (e[1][0] - e[0][0]) * i / 10, ay = e[0][1] + (e[1][1] - e[0][1]) * i / 10;
          var mx = (Qp[0] + Fp[0] + Lp[0]) / 3, my = (Qp[1] + Fp[1] + Lp[1]) / 3;
          var dx = mx - ax, dy = my - ay, dl = Math.hypot(dx, dy);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + dx / dl * 6, ay + dy / dl * 6); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
        });
      }
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.fillText(labels[0], Qp[0], Qp[1] - 8);
      ctx.textAlign = 'right'; ctx.fillText(labels[1], Fp[0] - 6, Fp[1] + 14);
      ctx.textAlign = 'left'; ctx.fillText(labels[2], Lp[0] + 6, Lp[1] + 14);
      ctx.textAlign = 'center'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(title, cx, ytop - 26);
      return P;
    }

    function dot(x, y, fillCol, T, r, hollow) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = hollow ? T.figPanel : fillCol; ctx.fill();
      ctx.strokeStyle = fillCol; ctx.lineWidth = 2.2; ctx.stroke();
    }

    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h, narrow = w < 560;
      var side = narrow ? Math.min(w - 40, (h - 165) / 1.732) : Math.min((w - 150) / 2, (h - 95) / 0.866);
      var ytop = 40, y2 = narrow ? ytop + side * 0.866 + 80 : ytop;
      var cx1 = narrow ? w / 2 : w * 0.265, cx2 = narrow ? w / 2 : w * 0.735;
      var P1 = tri(T, cx1, ytop, side, ['Q', 'F', 'L'], 'QFL — 처트를 Q 로');
      var P2 = tri(T, cx2, y2, side, ['Qm', 'F', 'Lt'], 'QmFLt — 처트를 Lt 로');
      var a = qfl(), b = qmflt();
      if (!a) return;
      var p1 = P1(a[0], a[1], a[2]), p2a = P2(a[0], a[1], a[2]), p2b = P2(b[0], b[1], b[2]);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(p2a[0], p2a[1]); ctx.lineTo(p2b[0], p2b[1]); ctx.stroke(); ctx.setLineDash([]);
      dot(p2a[0], p2a[1], T.figAccent, T, 5, true);
      dot(p2b[0], p2b[1], T.figAccent, T, 6.5, false);
      dot(p1[0], p1[1], T.figRed, T, 6.5, false);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('속 빈 점 = QFL 자리 · 속 찬 점 = QmFLt 자리', cx2, y2 + side * 0.866 + 34);
      ctx.fillText('구역 경계는 모식이다', cx1, ytop + side * 0.866 + 34);
    }

    api.onResize(draw); api.onTheme(draw); update();
  }
});
