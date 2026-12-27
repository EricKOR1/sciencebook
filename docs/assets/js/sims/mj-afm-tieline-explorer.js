/* 광물·암석학 8 — AFM 도표에서 변성도를 올려 가며 광물 조합 읽기 */
Sims.register('mj-afm-tieline-explorer', {
  title: 'AFM 도표 읽기 — 묶인 선과 세 상 삼각형',
  caption: '삼각형 위를 눌러(또는 두 조절대로) 전암 조성점을 찍고 온도를 올려 보자. 처음 찍혀 있는 점은 예제 1의 시료(A = 0.33, Mg# = 0.40)다. 온도가 오르면 Fe–Mg 고용체의 조성점이 Mg 쪽으로 옮겨 가고, 묶인 선이 다시 그려지며 세 상 삼각형의 목록이 바뀐다. 500 ℃에서 석류석이, 560 ℃에서 십자석이 나타난다. 십자석이 나온 직후에는 석류석–녹니석 묶인 선이 아직 남아 있다가, 약 565 ℃(563~567 ℃)에서 십자석–흑운모 묶인 선과 뒤집히며 네 상 사각형이 잠깐 나타난다(불연속 반응). 600 ℃에서는 십자석과 녹니석이 사라진다. Fe 쪽과 Mg 쪽에 각각 점을 찍어 보면 같은 온도에서도 조합이 다르다. 석영·백운모·유체는 과잉 상으로 보았고, A 꼭짓점은 줄곧 알루미늄 규산염으로 두었다(이름은 분대에 따라 남정석·규선석으로 바뀐다). 조성점의 Mg#와 상의 출현·소멸 온도는 설명을 위한 모형 값이어서 본문 그림의 고정된 조성점과 조금 다르며, 읽은 비율은 투영한 성분의 비율이지 부피 모드가 아니다.',
  init: function (api) {
    /* 분대 경계는 본문 ② 의 분대 표와 같다: 석류석 500, 십자석 560, 남정석 600, 규선석 650 ℃ */
    var T_FLIP = 565, FLIP_W = 2, T_GRT = 500, T_ST_IN = 560, T_ST_OUT = 600, T_SIL = 650;
    var state = { T: 540, A: 0.33, mg: 0.40 };   /* 처음 점 = 예제 1 의 시료 */

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.30 : 0.60; },
      label: 'AFM 삼각형 위의 광물 조성점과 묶인 선, 전암 조성점이 드는 세 상 삼각형',
    });
    var ctx = cv.ctx;

    var rAsm = api.readout('광물 조합');
    var rMode = api.readout('모드 비율(투영 성분)');
    var rRxn = api.readout('지금 일어나는 일');
    var rZone = api.readout('분대');

    api.slider({
      id: 'mj-afm-t', label: '온도', min: 420, max: 700, step: 1, value: state.T,
      format: function (v) { return v.toFixed(0) + ' ℃'; },
      onInput: function (v) { state.T = v; upd(); },
    });
    var sA = api.slider({
      id: 'mj-afm-a', label: '전암 A', min: -0.3, max: 0.95, step: 0.01, value: state.A,
      format: function (v) { return fmt(v, 2); },
      onInput: function (v) { state.A = v; upd(); },
    });
    var sMg = api.slider({
      id: 'mj-afm-mg', label: '전암 Mg#', min: 0.02, max: 0.92, step: 0.01, value: state.mg,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { state.mg = v; upd(); },
    });

    function fmt(v, n) {
      var s = v.toFixed(n);
      return s.charAt(0) === '-' ? '\u2212' + s.slice(1) : s;
    }
    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

    /* ── 광물의 조성 (A 는 고정, Mg# 는 온도에 따라) ── */
    function mgOf(name, T) {
      if (name === 'Grt') return clamp(0.03 + (T - 480) / 220 * 0.15, 0.02, 0.22);
      if (name === 'Chl') return clamp(0.40 + (T - 400) / 250 * 0.35, 0.36, 0.80);
      if (name === 'Bt') return clamp(0.30 + (T - 420) / 280 * 0.35, 0.28, 0.68);
      if (name === 'St') return clamp(0.10 + (T - 550) / 150 * 0.12, 0.08, 0.24);
      return 0.5;
    }
    var AOF = { Als: 1.0, St: 0.69, Grt: 0.25, Chl: 0.17, Bt: -0.50 };
    var KOR = { Als: '알루미늄 규산염', St: '십자석', Grt: '석류석', Chl: '녹니석', Bt: '흑운모' };
    var COL = { Als: 'figRed', St: 'figAmber', Grt: 'figBlue', Chl: 'figGreen', Bt: 'figTeal' };

    function pt(name, T) {
      var A = AOF[name];
      if (name === 'Als') return { A: 1, F: 0, M: 0 };
      var mg = mgOf(name, T);
      return { A: A, F: (1 - A) * (1 - mg), M: (1 - A) * mg };
    }

    /* ── 온도별 상 묶음과 삼각형 ── */
    function topology(T) {
      if (T < T_GRT) {
        return { phases: ['Als', 'Chl', 'Bt'], tris: [['Als', 'Chl', 'Bt']], quad: null,
          hull: ['Als', 'Bt', 'Chl'] };
      }
      if (T < T_ST_IN) {
        return { phases: ['Als', 'Grt', 'Chl', 'Bt'],
          tris: [['Als', 'Grt', 'Chl'], ['Grt', 'Bt', 'Chl']], quad: null,
          hull: ['Als', 'Grt', 'Bt', 'Chl'] };
      }
      if (T < T_FLIP - FLIP_W) {
        /* 십자석이 나왔지만 석류석–녹니석 묶인 선이 아직 안정한 구간(본문 ④ 의 '반응 전') */
        return { phases: ['Als', 'Grt', 'St', 'Chl', 'Bt'],
          tris: [['St', 'Als', 'Grt'], ['St', 'Grt', 'Chl'], ['St', 'Chl', 'Als'], ['Grt', 'Bt', 'Chl']],
          quad: null, hull: ['Als', 'Grt', 'Bt', 'Chl'] };
      }
      if (T <= T_FLIP + FLIP_W) {
        /* 반응 중: 사각형 안의 조성만 네 상이 공존한다. 사각형 위쪽의 두 삼각형은 그대로다 */
        return { phases: ['Als', 'Grt', 'St', 'Chl', 'Bt'],
          tris: [['St', 'Als', 'Grt'], ['St', 'Chl', 'Als']],
          quad: ['St', 'Grt', 'Bt', 'Chl'], hull: ['Als', 'Grt', 'Bt', 'Chl'] };
      }
      if (T < T_ST_OUT) {
        return { phases: ['Als', 'Grt', 'St', 'Chl', 'Bt'],
          tris: [['St', 'Als', 'Grt'], ['St', 'Grt', 'Bt'], ['St', 'Bt', 'Chl'], ['St', 'Chl', 'Als']],
          quad: null, hull: ['Als', 'Grt', 'Bt', 'Chl'] };
      }
      return { phases: ['Als', 'Grt', 'Bt'], tris: [['Als', 'Grt', 'Bt']], quad: null,
        hull: ['Als', 'Grt', 'Bt'] };
    }

    /* 바깥이라면 어느 변 바깥인지 */
    function outsideEdge(T, top) {
      var p = bulk(), h = top.hull, i, best = null;
      function px(o) { return { x: o.M + o.A / 2, y: o.A }; }
      var q = px(p);
      for (i = 0; i < h.length; i++) {
        var a = px(pt(h[i], T)), b = px(pt(h[(i + 1) % h.length], T));
        var len = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2)) || 1;
        var cr = ((b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x)) / len;
        if (cr < -1e-9 && (best === null || cr < best.cr)) {
          best = { cr: cr, a: h[i], b: h[(i + 1) % h.length] };
        }
      }
      return best;
    }

    function zoneOf(T) {
      if (T < T_GRT) return '흑운모대';
      if (T < T_ST_IN) return '석류석대';
      if (T < T_ST_OUT) return '십자석대';
      if (T < T_SIL) return '남정석대';
      return '규선석대';
    }
    /* A 꼭짓점의 알루미늄 규산염은 분대에 따라 이름이 달라진다 */
    function kor(n, T) {
      if (n !== 'Als') return KOR[n];
      if (T >= T_SIL) return '규선석';
      if (T >= T_ST_OUT) return '남정석';
      return KOR.Als;
    }

    /* ── 무게 중심(지렛대 규칙) ── */
    function bary(p, v1, v2, v3) {
      var a11 = v2.A - v1.A, a12 = v3.A - v1.A;
      var a21 = v2.M - v1.M, a22 = v3.M - v1.M;
      var b1 = p.A - v1.A, b2 = p.M - v1.M;
      var det = a11 * a22 - a12 * a21;
      if (Math.abs(det) < 1e-12) return null;
      var y = (b1 * a22 - a12 * b2) / det;
      var z = (a11 * b2 - b1 * a21) / det;
      return [1 - y - z, y, z];
    }

    function bulk() {
      var A = state.A, mg = state.mg;
      return { A: A, F: (1 - A) * (1 - mg), M: (1 - A) * mg };
    }

    function solve(T) {
      var top = topology(T), p = bulk(), i;
      for (i = 0; i < top.tris.length; i++) {
        var t = top.tris[i];
        var w = bary(p, pt(t[0], T), pt(t[1], T), pt(t[2], T));
        if (w && w[0] > -1e-9 && w[1] > -1e-9 && w[2] > -1e-9) return { tri: t, w: w, top: top, inQuad: false };
      }
      /* 반응 중에는 전암점이 사각형 안에 있을 때만 네 상이 공존한다 */
      var inQuad = false;
      if (top.quad) {
        var q = top.quad, h1 = [q[0], q[1], q[2]], h2 = [q[0], q[2], q[3]];
        [h1, h2].forEach(function (h) {
          var ww = bary(p, pt(h[0], T), pt(h[1], T), pt(h[2], T));
          if (ww && ww[0] > -1e-9 && ww[1] > -1e-9 && ww[2] > -1e-9) inQuad = true;
        });
      }
      return { tri: null, w: null, top: top, inQuad: inQuad };
    }

    /* ── 화면 ── */
    function geom() {
      var w = cv.w, h = cv.h, stacked = w < 620;
      var box = stacked ? { x: 0, y: 0, w: w, h: h * 0.74 } : { x: 0, y: 0, w: w * 0.66, h: h };
      var info = stacked ? { x: 8, y: h * 0.75, w: w - 16, h: h * 0.25 }
        : { x: w * 0.67, y: 14, w: w * 0.33 - 10, h: h - 28 };
      /* A 는 1.0 ~ -0.6 까지: 세로 1.6*s*sin60, 가로 1.6*s */
      var s = Math.min((box.w - 86) / 1.6, (box.h - 76) / (1.6 * Math.sqrt(3) / 2));
      var ox = box.x + (box.w - 1.6 * s) / 2 + 0.3 * s;
      var oy = box.y + 42 + s * Math.sqrt(3) / 2;
      return { box: box, info: info, s: s, ox: ox, oy: oy, stacked: stacked };
    }
    function XY(g, o) {
      return { x: g.ox + (o.M + o.A / 2) * g.s, y: g.oy - o.A * Math.sqrt(3) / 2 * g.s };
    }
    function inv(g, x, y) {
      var A = (g.oy - y) / (Math.sqrt(3) / 2 * g.s);
      var M = (x - g.ox) / g.s - A / 2;
      var rest = 1 - A;
      if (rest <= 0.02) return null;
      return { A: A, mg: M / rest };
    }

    cv.canvas.addEventListener('pointerdown', function (e) {
      var r = cv.canvas.getBoundingClientRect();
      var g = geom();
      var q = inv(g, (e.clientX - r.left) * cv.w / r.width, (e.clientY - r.top) * cv.h / r.height);
      if (!q) return;
      state.A = clamp(Math.round(q.A * 100) / 100, -0.3, 0.95);
      state.mg = clamp(Math.round(q.mg * 100) / 100, 0.02, 0.92);
      sA.set(state.A); sMg.set(state.mg);
      upd();
    });

    function line(a, b, col, lw, dash) {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw;
      ctx.setLineDash(dash || []); ctx.beginPath();
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
    }

    function draw() {
      var T = api.tokens(), g = geom(), res = solve(state.T), top = res.top;
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.textBaseline = 'middle';

      var apex = XY(g, { A: 1, F: 0, M: 0 });
      var fv = XY(g, { A: 0, F: 1, M: 0 });
      var mv = XY(g, { A: 0, F: 0, M: 1 });
      var lo = -0.6;
      var pL = XY(g, { A: lo, F: 1 - lo, M: 0 });
      var pR = XY(g, { A: lo, F: 0, M: 1 - lo });

      /* 바탕 */
      ctx.fillStyle = T.figPanel;
      ctx.beginPath(); ctx.moveTo(fv.x, fv.y); ctx.lineTo(mv.x, mv.y);
      ctx.lineTo(pR.x, pR.y); ctx.lineTo(pL.x, pL.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figPaper;
      ctx.beginPath(); ctx.moveTo(apex.x, apex.y); ctx.lineTo(fv.x, fv.y); ctx.lineTo(mv.x, mv.y);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();

      /* A 눈금 */
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var k = -3; k <= 5; k++) {
        var Av = k * 0.2;
        var q1 = XY(g, { A: Av, F: 1 - Av, M: 0 }), q2 = XY(g, { A: Av, F: 0, M: 1 - Av });
        if (k !== 0 && k !== 5) line(q1, q2, T.figLine, 0.8, [2, 4]);
        if (k !== 0) ctx.fillText(fmt(Av, 1), q1.x - 8, q1.y);
      }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('A', apex.x, apex.y - 16);
      ctx.textAlign = 'right'; ctx.fillText('F', fv.x - 12, fv.y + 16);
      ctx.textAlign = 'left'; ctx.fillText('M', mv.x + 12, mv.y + 16);

      /* 드는 삼각형 채우기 */
      if (res.tri) {
        ctx.save(); ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.95;
        ctx.beginPath();
        res.tri.forEach(function (n, i) {
          var p = XY(g, pt(n, state.T));
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      /* 묶인 선 */
      top.tris.forEach(function (t) {
        var thick = (res.tri === t);
        for (var i = 0; i < 3; i++) {
          line(XY(g, pt(t[i], state.T)), XY(g, pt(t[(i + 1) % 3], state.T)),
            thick ? T.figInk : T.figLine, thick ? 3.0 : 1.4);
        }
      });
      if (top.quad) {
        if (res.inQuad) {
          ctx.save(); ctx.fillStyle = T.figSoftRed; ctx.globalAlpha = 0.95;
          ctx.beginPath();
          top.quad.forEach(function (n, i) {
            var p = XY(g, pt(n, state.T));
            if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath(); ctx.fill(); ctx.restore();
        }
        for (var i = 0; i < 4; i++) {
          line(XY(g, pt(top.quad[i], state.T)), XY(g, pt(top.quad[(i + 1) % 4], state.T)), T.figRed, 3.0);
        }
        /* 뒤집히는 두 대각선(석류석–녹니석, 십자석–흑운모)을 점선으로 */
        line(XY(g, pt(top.quad[1], state.T)), XY(g, pt(top.quad[3], state.T)), T.figRed, 1.4, [5, 4]);
        line(XY(g, pt(top.quad[0], state.T)), XY(g, pt(top.quad[2], state.T)), T.figRed, 1.4, [5, 4]);
      }
      /* 광물 점 */
      var LBL = { Als: [12, 16, 'left'], St: [0, -13, 'center'], Grt: [-10, -9, 'right'],
        Chl: [11, 2, 'left'], Bt: [0, 19, 'center'] };
      top.phases.forEach(function (n) {
        var p = XY(g, pt(n, state.T));
        ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = T[COL[n]]; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = T.figInk; ctx.stroke();
        ctx.fillStyle = T.figInk;
        var o = LBL[n];
        ctx.textAlign = o[2];
        ctx.fillText(kor(n, state.T), p.x + o[0], p.y + o[1]);
      });
      /* 전암점 */
      var bp = XY(g, bulk());
      ctx.beginPath(); ctx.arc(bp.x, bp.y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = T.figInk; ctx.fill();
      ctx.beginPath(); ctx.arc(bp.x, bp.y, 11, 0, Math.PI * 2);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('전암', bp.x + 15, bp.y - 11);

      /* 안내 */
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
      ctx.fillText('삼각형 위를 누르면 전암 조성점이 그 자리로 옮겨 간다',
        g.box.x + 10, g.box.y + g.box.h - 8);

      drawInfo(T, g, res);
    }

    function drawInfo(T, g, res) {
      var b = g.info;
      var n = res.tri ? res.tri.length + 1 : 2;
      var hh = Math.min(b.h, 42 + n * 19 + 14);
      ctx.save();
      ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(b.x, b.y, b.w, hh); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var y = b.y + 20, lh = 19;
      ctx.font = '13px ' + (T.fontBody || 'sans-serif');
      ctx.fillStyle = T.figInk;
      ctx.fillText(state.T.toFixed(0) + ' ℃  ·  ' + zoneOf(state.T), b.x + 12, y);
      y += lh + 2;
      ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      if (res.tri) {
        ctx.fillStyle = T.figInk;
        ctx.fillText('조합', b.x + 12, y); y += lh;
        res.tri.forEach(function (n, i) {
          ctx.fillStyle = T[COL[n]];
          ctx.beginPath(); ctx.arc(b.x + 20, y - 1, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = T.figInk;
          ctx.fillText(kor(n, state.T) + '   ' + (res.w[i] * 100).toFixed(1) + ' %', b.x + 30, y);
          y += lh;
        });
      } else if (res.inQuad) {
        ctx.fillStyle = T.figRed;
        ctx.fillText('네 상 공존 (사각형)', b.x + 12, y); y += lh;
        ctx.fillStyle = T.figInk;
        ctx.fillText('석류석·녹니석·십자석·흑운모', b.x + 12, y); y += lh;
      } else {
        var e = outsideEdge(state.T, res.top);
        ctx.fillStyle = T.figMuted;
        ctx.fillText('삼각형 밖이다.', b.x + 12, y); y += lh;
        ctx.fillText(e ? kor(e.a, state.T) + '\u2013' + kor(e.b, state.T) + ' 변 바깥' : 'A 나 Mg# 를 옮겨 보자',
          b.x + 12, y); y += lh;
      }
      ctx.restore();
    }

    function upd() {
      var res = solve(state.T);
      rZone.set(zoneOf(state.T));
      if (res.tri) {
        rAsm.set(res.tri.map(function (n) { return kor(n, state.T); }).join(' + '));
        rMode.set(res.w.map(function (v) { return (v * 100).toFixed(1) + ' %'; }).join(' : '));
      } else if (res.inQuad) {
        rAsm.set('석류석 + 녹니석 + 십자석 + 흑운모 (네 상)');
        rMode.set('반응 중이라 정해지지 않는다');
      } else {
        var e = outsideEdge(state.T, res.top);
        rAsm.set(e ? kor(e.a, state.T) + '\u2013' + kor(e.b, state.T) + ' 변 바깥 — 이 상들만으로는 만들 수 없는 조성'
          : '이 모형의 삼각형 밖');
        rMode.set('—');
      }
      if (res.inQuad) {
        rRxn.set('불연속 반응 — 묶인 선이 교차해 뒤집힌다');
      } else if (res.top.quad && res.tri) {
        rRxn.set('불연속 반응 온도이지만 이 조성은 사각형 밖이라 조합이 그대로다');
      } else if (res.tri && state.T >= T_ST_IN && state.T < T_FLIP - FLIP_W) {
        rRxn.set('십자석이 나왔다 — 석류석\u2013녹니석 묶인 선은 아직 안정하다');
      } else if (res.tri) {
        rRxn.set('연속 반응 진행 중 — 삼각형이 Mg 쪽으로 걸어간다');
      } else {
        rRxn.set('—');
      }
      draw();
    }

    api.onResize(draw);
    api.onTheme(draw);
    upd();
  },
});
