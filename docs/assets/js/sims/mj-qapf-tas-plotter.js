/* 광물·암석학 6 — 모드 조성과 전암 조성을 QAPF·TAS 두 도표에 동시에 찍어 보기 */
Sims.register('mj-qapf-tas-plotter', {
  title: 'QAPF 와 TAS — 같은 암석을 두 가지 잣대로 이름 짓기',
  caption: '위 네 조절대는 현미경으로 센 부피비(모드), 아래 두 조절대는 화학 분석값이다. 모드는 넷을 합해 100 %가 되도록 자동으로 다시 계산한다. 왼쪽 QAPF 마름모에서 가로 자리는 사장석률 100P/(A+P)이다. 위 삼각형과 아래 삼각형의 F 0~10 띠는 10·35·65·90 에서, 아래 삼각형의 F 10~60 은 10·50·90 에서 칸이 갈린다 — 경계가 서로 다르니 눈여겨보자. 석영과 준장석은 한 암석에 함께 있을 수 없으므로 둘 다 0 보다 크게 하면 경고가 뜬다. 오른쪽 TAS 는 실리카를 무수 100 %로 재계산한 값을 쓴다. 두 도표의 이름이 늘 같지는 않다. QAPF 는 눈에 보이는 알갱이가 있어야 쓸 수 있고, 유리질이거나 알갱이가 너무 고우면 TAS 를 쓴다. TAS 의 칸 경계는 국제지질과학연맹(IUGS) 분류를 따랐다. 데이사이트와 유문암의 경계는 실리카 69·알칼리 8 인 점에서 실리카 77·알칼리 0 쪽으로 내려가는 비스듬한 선이고, 실리카 69 %의 세로선은 그 위에서 조면암·조면데이사이트와 유문암을 가른다. 붉은 파선은 알칼리 계열과 서브알칼리 계열을 가르는 어림 경계다.',
  init: function (api) {
    var st = { Q: 15, A: 45, P: 40, F: 0, si: 55.0, alk: 4.0 };

    var cv = api.canvas({
      aspect: function (w) { return w < 640 ? 1.60 : 0.58; },
      label: 'QAPF 마름모와 TAS 도표에 찍힌 시료의 자리와 그 칸의 이름',
    });
    var ctx = cv.ctx;

    var rMode = api.readout('모드(재계산) ');
    var rQapf = api.readout('QAPF 이름 ');
    var rPl = api.readout('사장석률 ');
    var rTas = api.readout('TAS 이름 ');
    var rSer = api.readout('계열 ');

    function S(id, label, min, max, step, key, unit, dec) {
      return api.slider({
        id: 'mj-qt-' + id, label: label, min: min, max: max, step: step, value: st[key],
        format: function (v) { return v.toFixed(dec) + unit; },
        onInput: function (v) { st[key] = v; upd(); },
      });
    }
    var sQ = S('q', '석영 Q', 0, 100, 1, 'Q', ' %', 0);
    var sA = S('a', '알칼리 장석 A', 0, 100, 1, 'A', ' %', 0);
    var sP = S('p', '사장석 P', 0, 100, 1, 'P', ' %', 0);
    var sF = S('f', '준장석 F', 0, 100, 1, 'F', ' %', 0);
    var sSi = S('si', 'SiO\u2082', 38, 80, 0.1, 'si', ' %', 1);
    var sAl = S('alk', 'Na\u2082O + K\u2082O', 0, 16, 0.1, 'alk', ' %', 1);
    api.button('처음 값으로', function () {
      st = { Q: 15, A: 45, P: 40, F: 0, si: 55.0, alk: 4.0 };
      sQ.set(15); sA.set(45); sP.set(40); sF.set(0); sSi.set(55.0); sAl.set(4.0);
    });

    /* ───── QAPF 이름 짓기 ───── */
    function plagName(p, row) {
      if (p < 10) return row[0];
      if (p < 35) return row[1];
      if (p < 65) return row[2];
      if (p < 90) return row[3];
      return row[4];
    }
    var ROW_Q2060 = ['알칼리 장석 화강암', '섬장화강암', '몬조화강암', '화강섬록암', '토날라이트'];
    var ROW_Q520 = ['석영 알칼리 장석 섬장암', '석영 섬장암', '석영 몬조니암',
      '석영 몬조섬록암\u00b7몬조반려암', '석영 섬록암\u00b7반려암'];
    var ROW_Q05 = ['알칼리 장석 섬장암', '섬장암', '몬조니암',
      '몬조섬록암\u00b7몬조반려암', '섬록암\u00b7반려암\u00b7사장암'];

    function qapf() {
      var Q = st.Q, A = st.A, P = st.P, F = st.F;
      var both = (Q > 0 && F > 0);
      if (both) { if (Q >= F) F = 0; else Q = 0; }
      var s = Q + A + P + F;
      if (s <= 0) return { ok: false, both: both };
      Q = Q / s * 100; A = A / s * 100; P = P / s * 100; F = F / s * 100;
      var ap = A + P;
      var pl = ap > 0 ? 100 * P / ap : 0;
      var o = { ok: true, both: both, Q: Q, A: A, P: P, F: F, pl: pl, up: F <= 0 };
      if (o.up) {
        var q = (ap + Q) > 0 ? 100 * Q / (Q + ap) : 0;
        o.v = q;
        if (q > 90) o.name = '석영암 (본문 표 밖)';
        else if (q > 60) o.name = '석영이 풍부한 화강암류 (본문 표 밖)';
        else if (q >= 20) o.name = plagName(pl, ROW_Q2060);
        else if (q >= 5) o.name = plagName(pl, ROW_Q520);
        else o.name = plagName(pl, ROW_Q05);
      } else {
        var fv = 100 * F / (F + ap);
        o.v = fv;
        if (fv > 60) o.name = '준장석암';
        else if (fv >= 10) {
          o.name = pl < 10 ? '준장석 섬장암'
            : (pl < 50 ? '준장석 몬조섬장암'
              : (pl < 90 ? '준장석 몬조섬록암\u00b7몬조반려암' : '준장석 섬록암\u00b7반려암'));
        } else {
          o.name = '준장석을 품은 ' + plagName(pl, ROW_Q05);
        }
      }
      return o;
    }

    /* ───── TAS 이름 짓기 ───── */
    var XTOP = 61 + (16 - 13.5) * (61 - 57.6) / (13.5 - 11.7);   /* 포놀라이트–조면암 선을 알칼리 16 까지 늘인 자리 */
    var TAS = [
      ['피크로현무암', [[41, 0], [45, 0], [45, 3], [41, 3]], 'figSoftGreen'],
      ['현무암', [[45, 0], [52, 0], [52, 5], [45, 5]], 'figSoftGreen'],
      ['현무암질 안산암', [[52, 0], [57, 0], [57, 5.9], [52, 5]], 'figSoftGreen'],
      ['안산암', [[57, 0], [63, 0], [63, 7], [57, 5.9]], 'figSoftGreen'],
      ['데이사이트', [[63, 0], [77, 0], [69, 8], [63, 7]], 'figSoftGreen'],
      ['유문암', [[77, 0], [80, 0], [80, 16], [69, 16], [69, 8]], 'figSoftTeal'],
      ['조면현무암', [[45, 5], [52, 5], [49.4, 7.3]], 'figSoftBlue'],
      ['현무암질 조면안산암', [[49.4, 7.3], [52, 5], [57, 5.9], [53, 9.3]], 'figSoftBlue'],
      ['조면안산암', [[53, 9.3], [57, 5.9], [63, 7], [57.6, 11.7]], 'figSoftBlue'],
      ['조면암\u00b7조면데이사이트', [[63, 7], [69, 8], [69, 16], [XTOP, 16], [61, 13.5], [57.6, 11.7]],
        'figSoftBlue'],
      ['테프라이트\u00b7바사나이트', [[41, 3], [45, 3], [45, 5], [49.4, 7.3], [45, 9.4], [41, 7]],
        'figSoftViolet'],
      ['포노테프라이트', [[45, 9.4], [48.4, 11.5], [53, 9.3], [49.4, 7.3]], 'figSoftViolet'],
      ['테프리포놀라이트', [[48.4, 11.5], [52.5, 14], [57.6, 11.7], [53, 9.3]], 'figSoftViolet'],
      ['포놀라이트', [[52.5, 14], [57.6, 11.7], [61, 13.5], [XTOP, 16], [52.5, 16]], 'figSoftViolet'],
      ['포이다이트', [[35, 9], [37, 3], [41, 3], [41, 7], [45, 9.4], [48.4, 11.5], [52.5, 14],
        [52.5, 16], [35, 16]], 'figSoftAmber'],
    ];
    /* 알칼리·서브알칼리 경계: 알칼리 a 에서의 SiO2 (어빈·바라거의 다항식) */
    function divideSi(a) {
      return -3.3539e-4 * Math.pow(a, 6) + 1.2030e-2 * Math.pow(a, 5) - 1.5188e-1 * Math.pow(a, 4)
        + 8.6096e-1 * Math.pow(a, 3) - 2.1111 * a * a + 3.9492 * a + 39.0;
    }
    var DIVIDE = [];
    (function () {
      for (var a = 0; a <= 10.3001; a += 0.1) {
        var sv = divideSi(a);
        if (sv <= 80) DIVIDE.push([sv, a]);
      }
    }());

    function inPoly(x, y, pts) {
      var i, j, c = false;
      for (i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        if ((pts[i][1] > y) !== (pts[j][1] > y)
          && x < (pts[j][0] - pts[i][0]) * (y - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c;
      }
      return c;
    }
    function tasName() {
      /* 눈금 끝(80, 16)에 놓인 점도 칸 안으로 센다 */
      var x = Math.min(st.si, 79.999), y = Math.min(st.alk, 15.999);
      for (var i = 0; i < TAS.length; i++) if (inPoly(x, y, TAS[i][1])) return TAS[i][0];
      return null;
    }
    function divideAt(si) {
      if (si <= DIVIDE[0][0]) return 0;
      for (var i = 1; i < DIVIDE.length; i++) {
        if (si <= DIVIDE[i][0]) {
          var a = DIVIDE[i - 1], b = DIVIDE[i];
          return a[1] + (b[1] - a[1]) * (si - a[0]) / (b[0] - a[0]);
        }
      }
      return DIVIDE[DIVIDE.length - 1][1];
    }

    /* ───── 자리 잡기 ───── */
    function geom() {
      var w = cv.w, h = cv.h, stacked = w < 640;
      var L = stacked ? { x: 0, y: 0, w: w, h: h * 0.52 } : { x: 0, y: 0, w: w * 0.46, h: h };
      var R = stacked ? { x: 0, y: h * 0.54, w: w, h: h * 0.46 }
        : { x: w * 0.48, y: 0, w: w * 0.52, h: h };
      return { L: L, R: R, stacked: stacked };
    }
    function qgeo(b) {
      var pad = 30;
      var hw = Math.min((b.w - pad * 2) / 2, (b.h - 98) / 1.84);
      var cx = b.x + b.w / 2, cy = b.y + 34 + hw * 1.02;
      return { cx: cx, cy: cy, hw: hw, hu: hw * 1.02, hd: hw * 0.80 };
    }
    function QXY(g, q, p) {
      var y = g.cy - g.hu * q / 100;
      var k = 1 - q / 100;
      return { x: g.cx + (p - 50) / 50 * g.hw * k, y: y };
    }
    function FXY(g, fv, p) {
      var y = g.cy + g.hd * fv / 100;
      var k = 1 - fv / 100;
      return { x: g.cx + (p - 50) / 50 * g.hw * k, y: y };
    }
    function tgeo(b) {
      var l = b.x + 42, r = b.x + b.w - 10, t = b.y + 26, bo = b.y + b.h - 58;
      return {
        X: function (v) { return l + (v - 35) / 45 * (r - l); },
        Y: function (v) { return bo - v / 16 * (bo - t); },
        l: l, r: r, t: t, b: bo,
      };
    }

    /* ───── 그리기 ───── */
    function poly(pts, fill, stroke, lw) {
      ctx.beginPath();
      pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
    }
    function drawQAPF(T, b, res) {
      var g = qgeo(b);
      ctx.font = '11px ' + (T.fontBody || 'sans-serif');
      var bands = [[0, 5, T.figSoftAmber], [5, 20, T.figSoftTeal], [20, 60, T.figSoftBlue]];
      bands.forEach(function (d) {
        poly([QXY(g, d[0], 0), QXY(g, d[0], 100), QXY(g, d[1], 100), QXY(g, d[1], 0)], d[2]);
      });
      poly([QXY(g, 60, 0), QXY(g, 60, 100), QXY(g, 100, 50)], T.figPanel);
      poly([FXY(g, 0, 0), FXY(g, 0, 100), FXY(g, 10, 100), FXY(g, 10, 0)], T.figPanel);
      poly([FXY(g, 10, 0), FXY(g, 10, 100), FXY(g, 60, 100), FXY(g, 60, 0)], T.figSoftViolet);
      poly([FXY(g, 60, 0), FXY(g, 60, 100), FXY(g, 100, 50)], T.figSoftTeal);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [10, 35, 65, 90].forEach(function (p) {
        var a = QXY(g, 0, p), c = QXY(g, 60, p);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      });
      [10, 50, 90].forEach(function (p) {
        var a = FXY(g, 10, p), c = FXY(g, 60, p);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      });
      [10, 35, 65, 90].forEach(function (p) {
        var a = FXY(g, 0, p), c = FXY(g, 10, p);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      });
      [5, 20, 60].forEach(function (q) {
        var a = QXY(g, q, 0), c = QXY(g, q, 100);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      });
      [10, 60].forEach(function (v) {
        var a = FXY(g, v, 0), c = FXY(g, v, 100);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      });
      poly([QXY(g, 0, 0), QXY(g, 0, 100), QXY(g, 100, 50)], null, T.figInk, 1.8);
      poly([FXY(g, 0, 0), FXY(g, 0, 100), FXY(g, 100, 50)], null, T.figInk, 1.8);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('Q', g.cx, g.cy - g.hu - 10);
      ctx.fillText('F', g.cx, g.cy + g.hd + 18);
      ctx.textAlign = 'right'; ctx.fillText('A', g.cx - g.hw - 6, g.cy - 2);
      ctx.textAlign = 'left'; ctx.fillText('P', g.cx + g.hw + 6, g.cy - 2);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText('위\u00b7F 0~10: 10\u00b735\u00b765\u00b790', b.x + 4, b.y + 12);
      ctx.fillText('F 10~60: 10\u00b750\u00b790', b.x + 4, b.y + 26);
      ctx.textAlign = 'center';
      if (res.ok) {
        var pt = res.up ? QXY(g, res.v, res.pl) : FXY(g, res.v, res.pl);
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = T.figRed; ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.fillStyle = T.figInk; ctx.font = '13px ' + (T.fontBody || 'sans-serif');
      ctx.fillText(res.ok ? res.name : '모드가 모두 0 이다', g.cx, b.y + b.h - 22);
      ctx.font = '11px ' + (T.fontBody || 'sans-serif'); ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'right';
      ctx.fillText('QAPF (모드)', b.x + b.w - 4, b.y + 12);
      ctx.textAlign = 'center';
    }
    function drawTAS(T, b, nm) {
      var g = tgeo(b);
      ctx.font = '11px ' + (T.fontBody || 'sans-serif');
      TAS.forEach(function (d) {
        var pts = d[1].map(function (q) { return { x: g.X(q[0]), y: g.Y(q[1]) }; });
        poly(pts, T[d[2]], T.figLine, 1);
        if (d[0] === nm) poly(pts, null, T.figInk, 2.6);
      });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.setLineDash([9, 5]);
      ctx.beginPath();
      DIVIDE.forEach(function (q, i) {
        var x = g.X(q[0]), y = g.Y(q[1]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(g.l, g.t); ctx.lineTo(g.l, g.b); ctx.lineTo(g.r, g.b); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [40, 50, 60, 70, 80].forEach(function (v) { ctx.fillText(v, g.X(v), g.b + 14); });
      ctx.textAlign = 'right';
      [0, 4, 8, 12, 16].forEach(function (v) { ctx.fillText(v, g.l - 6, g.Y(v) + 4); });
      ctx.textAlign = 'center';
      ctx.fillText('SiO\u2082 (무수 재계산, wt%)', (g.l + g.r) / 2, g.b + 30);
      ctx.save();
      ctx.translate(b.x + 12, (g.t + g.b) / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('Na\u2082O + K\u2082O (wt%)', 0, 0);
      ctx.restore();
      var px = g.X(st.si), py = g.Y(st.alk);
      ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = T.figRed; ctx.fill();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '13px ' + (T.fontBody || 'sans-serif');
      ctx.textAlign = 'center';
      ctx.fillText(nm || 'TAS 칸 밖', (g.l + g.r) / 2, b.y + b.h - 6);
      ctx.font = '11px ' + (T.fontBody || 'sans-serif'); ctx.fillStyle = T.figMuted;
      ctx.fillText('TAS (화학)', (g.l + g.r) / 2, b.y + 12);
    }

    function draw() {
      var T = api.tokens(), g = geom(), res = qapf(), nm = tasName();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.textBaseline = 'alphabetic';
      drawQAPF(T, g.L, res);
      drawTAS(T, g.R, nm);
      if (res.both) {
        ctx.fillStyle = T.figRed; ctx.textAlign = 'center';
        ctx.font = '12px ' + (T.fontBody || 'sans-serif');
        ctx.fillText('석영과 준장석은 함께 있을 수 없다 \u2014 적은 쪽을 0 으로 보았다',
          g.L.x + g.L.w / 2, g.L.y + g.L.h - 4);
      }
    }

    function upd() {
      var res = qapf(), nm = tasName();
      if (res.ok) {
        rMode.set('Q ' + res.Q.toFixed(1) + ' \u00b7 A ' + res.A.toFixed(1)
          + ' \u00b7 P ' + res.P.toFixed(1) + ' \u00b7 F ' + res.F.toFixed(1));
        rQapf.set(res.name);
        rPl.set(res.pl.toFixed(1) + ' %');
      } else {
        rMode.set('\u2014'); rQapf.set('모드가 모두 0 이다'); rPl.set('\u2014');
      }
      rTas.set(nm || 'TAS 칸 밖');
      rSer.set(st.alk > divideAt(st.si) ? '알칼리 계열' : '서브알칼리 계열');
      draw();
    }

    api.onResize(draw);
    api.onTheme(draw);
    upd();
  },
});
