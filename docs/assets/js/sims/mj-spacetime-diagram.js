/* 고전역학 10 특수 상대성 이론: 대화형 시공간 도표 — 기준틀 속력 β, 사건 끌기, 간격의 종류와 시간 순서 */
Sims.register('mj-spacetime-diagram', {
  title: '대화형 시공간 도표 — 공간꼴 사건 쌍의 순서는 뒤집힌다',
  caption: 'β 슬라이더로 S′(파란 기운 축)의 속력을 바꾸고, 사건 A, B, C(점)를 끌어 옮겨 보자. 파란 점선은 각 사건을 지나는 S′의 동시선이고, 오른쪽 표에 S 좌표 (ct, x)와 S′ 좌표 (ct′, x′), 사건 쌍의 간격 Δs² = (cΔt)² − Δx²과 그 종류가 나온다. 공간꼴 쌍은 β가 cΔt/Δx를 지날 때 동시가 되고 그 뒤로 순서가 뒤집히지만, 시간꼴 쌍은 어떤 β에서도 순서가 그대로이다. ‘S′을 직교축으로 보기’를 누르면 같은 사건들을 S′ 좌표로 다시 그리며, 사건은 원점을 중심으로 한 쌍곡선(회색, (ct)² − x² = 일정)을 따라 미끄러진다. ct와 x는 같은 단위(빛의 세계선이 45°), 1차원 공간만 다룬다.',
  init: function (api) {
    var st = {
      beta: 0.6, light: true, hyp: true, view: 0, viewTarget: 0, R: 4, cx: 1.0, cy: 1.2,
      ev: [{ n: 'A', x: 0, ct: 0, on: true }, { n: 'B', x: 2, ct: 1, on: true }, { n: 'C', x: 0.6, ct: 2.4, on: false }],
    };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? (w + 318) / w : 0.62; }, label: '시공간 도표: S의 직교축과 S′의 기운 축, 끌 수 있는 사건 A, B, C, 빛원뿔과 눈금 쌍곡선' });
    var ctx = cv.ctx, T;
    var rB = api.readout('β ');
    var rG = api.readout('γ ');
    var rM = api.readout('알림 ');

    function fmt(v, d) { if (d == null) d = 2; var s = (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d); return s.replace('-', '−'); }
    var slB = api.slider({ id: 'mj-spacetime-diagram-beta', label: 'S′의 속력 β', min: -0.95, max: 0.95, step: 0.01, value: st.beta,
      format: function (v) { return fmt(v); }, onInput: function (v) { st.beta = v; draw(); } });
    var g1 = api.group();
    var bL = api.button('빛원뿔 보기', function (b) { st.light = !st.light; b.setAttribute('aria-pressed', st.light ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g1 });
    var bH = api.button('눈금 쌍곡선 보기', function (b) { st.hyp = !st.hyp; b.setAttribute('aria-pressed', st.hyp ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g1 });
    var bC = api.button('사건 C 보이기', function (b) { st.ev[2].on = !st.ev[2].on; b.setAttribute('aria-pressed', st.ev[2].on ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: g1 });
    var bV = api.button('S′을 직교축으로 보기', function (b) {
      st.viewTarget = st.viewTarget ? 0 : 1; b.setAttribute('aria-pressed', st.viewTarget ? 'true' : 'false');
      if (api.reduced) { st.view = st.viewTarget; draw(); } else anim.play();
    }, { toggle: true, pressed: false, primary: true, parent: g1 });
    var g2 = api.group();
    function preset(beta, evs, R, cx, cy) {
      st.R = R; st.cx = cx; st.cy = cy;
      evs.forEach(function (e, i) { st.ev[i].x = e[0]; st.ev[i].ct = e[1]; st.ev[i].on = e[2]; });
      bC.setAttribute('aria-pressed', st.ev[2].on ? 'true' : 'false');
      slB.set(beta);
    }
    api.button('본문 그림 (β = 0.6)', function () { preset(0.6, [[0, 0, true], [2, 1, true], [0.6, 2.4, false]], 4, 1.0, 1.2); }, { parent: g2 });
    api.button('예제 6 (단위 100 m)', function () { preset(0.3, [[0, 0, true], [6, 3, true], [2, 3, true]], 5.5, 2.4, 1.6); }, { parent: g2 });
    api.button('문제 13 조건 (단위 광년)', function () { preset(0, [[0, 0, true], [1, 2, true], [3, 2, true]], 4, 1.3, 1.2); }, { parent: g2 });

    var anim = api.loop(function (dt) {
      var d = st.viewTarget - st.view, s = dt / 1.2;
      if (Math.abs(d) <= s) { st.view = st.viewTarget; anim.pause(); } else st.view += d > 0 ? s : -s;
      draw();
    });
    anim.pause();

    // 화면에 그리는 좌표: 보기 진행도 λ에 따라 신속도 λφ 만큼 부스트한 좌표
    function phi() { return Math.atanh(st.beta); }
    function viewPhi() { var l = st.view; l = l * l * (3 - 2 * l); return l * phi(); }
    function boost(ct, x, f) { var c = Math.cosh(f), s = Math.sinh(f); return [c * ct - s * x, c * x - s * ct]; }   // (ct, x)
    function toPrime(e) { return boost(e.ct, e.x, phi()); }

    var V = {};
    function layout() {
      var w = cv.w, h = cv.h, narrow = w < 560;
      var side = narrow ? w : h;
      V.narrow = narrow; V.side = side; V.s = (side - 16) / (2 * st.R); V.ox = 8; V.oy = 8;
    }
    function SX(x) { return V.ox + (x - (st.cx - st.R)) * V.s; }
    function SY(ct) { return V.oy + (st.cy + st.R - ct) * V.s; }
    function P(ct, x) { var q = boost(ct, x, viewPhi()); return [SX(q[1]), SY(q[0])]; }
    function invP(px, py) { var x = (px - V.ox) / V.s + st.cx - st.R, ct = st.cy + st.R - (py - V.oy) / V.s; var q = boost(ct, x, -viewPhi()); return { ct: q[0], x: q[1] }; }

    function poly(pts, col, lw, dash) {
      ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
    }
    // 매개 직선 (ct0 + s dct, x0 + s dx), s ∈ [-L, L]
    function sline(ct0, x0, dct, dx, col, lw, dash) {
      var L = 4 * st.R + 10, pts = [];
      for (var i = 0; i <= 2; i++) { var s = -L + i * L; pts.push(P(ct0 + s * dct, x0 + s * dx)); }
      poly(pts, col, lw, dash);
    }
    function text(s, x, y, col, size, align, bold) {
      ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y);
    }
    function clampXY(p, pad) { return [Math.min(Math.max(p[0], pad), V.side - pad), Math.min(Math.max(p[1], pad + 6), V.side - pad)]; }

    var COLS;
    function pairs() {
      var on = st.ev.filter(function (e) { return e.on; }), out = [];
      for (var i = 0; i < on.length; i++) for (var j = i + 1; j < on.length; j++) out.push([on[i], on[j]]);
      return out;
    }
    function draw() {
      T = api.tokens(); layout();
      COLS = { A: T.figRed, B: T.figGreen, C: T.figViolet };
      var w = cv.w, h = cv.h, b = st.beta, g = 1 / Math.sqrt(1 - b * b);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, V.side, V.side); ctx.clip();
      ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, V.side, V.side);
      // S 격자 (보기가 S일 때만 정사각 격자)
      var n0 = Math.floor(st.cx - 2 * st.R), n1 = Math.ceil(st.cx + 2 * st.R);
      ctx.globalAlpha = 0.45;
      for (var k = Math.floor(st.cy - 2 * st.R); k <= Math.ceil(st.cy + 2 * st.R); k++) sline(k, 0, 0, 1, T.figLine, 0.6);
      for (k = n0; k <= n1; k++) sline(0, k, 1, 0, T.figLine, 0.6);
      ctx.globalAlpha = 1;
      // 눈금 쌍곡선 (ct)² − x² = ±n²
      if (st.hyp) {
        for (var n = 1; n <= Math.ceil(2 * st.R); n++) {
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) {
            var pts = [];
            for (var u = -3.2; u <= 3.2001; u += 0.04) {
              var ct = q[0] ? q[0] * n * Math.cosh(u) : n * Math.sinh(u), x = q[0] ? n * Math.sinh(u) : q[1] * n * Math.cosh(u);
              pts.push(P(ct, x));
            }
            poly(pts, T.figLine, 1, [3, 3]);
          });
        }
      }
      // 빛원뿔 (사건 A 의 빛원뿔)
      var A = st.ev[0];
      if (st.light) {
        var pa = P(A.ct, A.x), L = 4 * st.R + 10;
        ctx.globalAlpha = 0.16; ctx.fillStyle = T.figAmber;
        [[1, 1, 1, -1], [-1, 1, -1, -1]].forEach(function (s) {
          var p1 = P(A.ct + s[0] * L, A.x + s[1] * L), p2 = P(A.ct + s[2] * L, A.x + s[3] * L);
          ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath(); ctx.fill();
        });
        ctx.globalAlpha = 1;
        sline(A.ct, A.x, 1, 1, T.figAmber, 1.6, [6, 4]); sline(A.ct, A.x, 1, -1, T.figAmber, 1.6, [6, 4]);
      }
      // S 축 (검정)
      sline(0, 0, 0, 1, T.figInk, 1.8); sline(0, 0, 1, 0, T.figInk, 1.8);
      // S′ 축 (파랑): ct′ 축 x = β ct, x′ 축 ct = β x, 눈금은 (γβn, γn), (γn, γβn)
      sline(0, 0, 1, b, T.figBlue, 2.4); sline(0, 0, b, 1, T.figBlue, 2.4);
      for (n = -Math.ceil(3 * st.R); n <= Math.ceil(3 * st.R); n++) {
        if (!n) continue;
        [[g * n, g * b * n, 1, b], [g * b * n, g * n, b, 1]].forEach(function (q) {
          var p = P(q[0], q[1]), d = P(q[0] + q[2] * 0.01, q[1] + q[3] * 0.01), ux = d[0] - p[0], uy = d[1] - p[1], l = Math.hypot(ux, uy) || 1;
          ux /= l; uy /= l;
          poly([[p[0] - uy * 5, p[1] + ux * 5], [p[0] + uy * 5, p[1] - ux * 5]], T.figBlue, 2);
        });
        // S 축 눈금
        [[n, 0, 0, 1], [0, n, 1, 0]].forEach(function (q) {
          var p = P(q[0], q[1]), d = P(q[0] + q[2] * 0.01, q[1] + q[3] * 0.01), ux = d[0] - p[0], uy = d[1] - p[1], l = Math.hypot(ux, uy) || 1;
          ux /= l; uy /= l;
          poly([[p[0] - ux * 4, p[1] - uy * 4], [p[0] + ux * 4, p[1] + uy * 4]], T.figInk, 1.6);
        });
      }
      // 축 이름
      var lab = function (ct, x, s, col) { var p = clampXY(P(ct, x), 14); text(s, p[0], p[1], col, 14, 'center', true); };
      var far = st.R * 1.6;
      lab(0, st.cx + st.R * 0.93, 'x', T.figInk); lab(st.cy + st.R * 0.93, 0.12 * st.R, 'ct', T.figInk);
      var tp = boost(0, 0, 0);
      // ct′, x′ 이름: 축 위의 먼 점을 화면 가장자리로
      (function () {
        var best = null;
        for (var s = 0.2; s <= far * 2; s += 0.05) { var p = P(s * g, s * g * b); if (p[0] > 10 && p[0] < V.side - 10 && p[1] > 14 && p[1] < V.side - 10) best = p; }
        if (best) text('ct′', best[0] + 12, best[1] + 4, T.figBlue, 14, 'left', true);
        best = null;
        for (s = 0.2; s <= far * 2; s += 0.05) { p = P(s * g * b, s * g); if (p[0] > 10 && p[0] < V.side - 16 && p[1] > 14 && p[1] < V.side - 10) best = p; }
        if (best) text('x′', best[0] - 4, best[1] - 10, T.figBlue, 14, 'right', true);
      })();
      // 사건: S′ 동시선과 S 동시선
      var on = st.ev.filter(function (e) { return e.on; });
      on.forEach(function (e) { sline(e.ct, e.x, b, 1, T.figBlue, 1.2, [5, 4]); });
      on.forEach(function (e) {
        var p = P(e.ct, e.x);
        ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, 2 * Math.PI); ctx.fillStyle = COLS[e.n]; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = T.figPanel; ctx.stroke();
        text(e.n, p[0] + 11, p[1] - 9, COLS[e.n], 15, 'left', true);
      });
      // 동시 강조
      var msg = '';
      pairs().forEach(function (pr) {
        var d = toPrime(pr[1]), c = toPrime(pr[0]), dct = pr[1].ct - pr[0].ct, dx = pr[1].x - pr[0].x, s2 = dct * dct - dx * dx;
        if (s2 < -1e-9 && Math.abs(d[0] - c[0]) < 0.03) {
          var p1 = P(pr[0].ct, pr[0].x), p2 = P(pr[1].ct, pr[1].x);
          poly([p1, p2], T.figAmber, 4);
          msg = pr[0].n + '와 ' + pr[1].n + '가 S′에서 동시! (β = cΔt/Δx = ' + fmt(dct / dx) + ')';
        }
      });
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, V.side - 1, V.side - 1);
      if (msg) {
        ctx.font = '600 13px ' + T.fontBody; var tw = ctx.measureText(msg).width;
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(8, 8, tw + 16, 26); ctx.strokeStyle = T.figAmber; ctx.strokeRect(8, 8, tw + 16, 26);
        text(msg, 16, 26, T.figInk, 13, 'left', true);
      }
      var vb = st.view > 0.5 ? 'S′ 좌표로 보는 중 (S의 축이 기울어짐)' : 'S 좌표로 보는 중';
      text(vb, 10, V.side - 10, T.figMuted, 12);
      panel(on, b, g);
      rB.set(fmt(b)); rG.set(fmt(g, 3)); rM.set(msg || (st.view > 0.5 ? '사건은 쌍곡선을 따라 옮겨졌다' : '–'));
    }
    function panel(on, b, g) {
      var x0 = V.narrow ? 10 : V.side + 16, y = V.narrow ? V.side + 24 : 22, colw = V.narrow ? (cv.w - 20) : (cv.w - V.side - 24);
      var sz = V.narrow ? 12.5 : 13, lh = V.narrow ? 18 : 19;
      text('사건 좌표 (같은 단위)', x0, y, T.figInk, 14, 'left', true); y += lh + 2;
      text('S: (ct, x)', x0 + 22, y, T.figMuted, sz); text('S′: (ct′, x′)', x0 + 22 + colw * 0.48, y, T.figBlue, sz); y += lh;
      on.forEach(function (e) {
        var q = toPrime(e);
        text(e.n, x0, y, COLS[e.n], 14, 'left', true);
        text('(' + fmt(e.ct) + ', ' + fmt(e.x) + ')', x0 + 22, y, T.figInk, sz);
        text('(' + fmt(q[0]) + ', ' + fmt(q[1]) + ')', x0 + 22 + colw * 0.48, y, T.figBlue, sz);
        y += lh;
      });
      y += 8;
      text('사건 쌍', x0, y, T.figInk, 14, 'left', true); y += lh + 2;
      pairs().forEach(function (pr) {
        var e1 = pr[0], e2 = pr[1], dct = e2.ct - e1.ct, dx = e2.x - e1.x, s2 = dct * dct - dx * dx;
        var q1 = toPrime(e1), q2 = toPrime(e2), dp = q2[0] - q1[0];
        var kind = Math.abs(s2) < 1e-3 ? '빛꼴' : (s2 > 0 ? '시간꼴' : '공간꼴');
        var kc = kind === '공간꼴' ? T.figRed : (kind === '시간꼴' ? T.figGreen : T.figAmber);
        text(e1.n + '–' + e2.n + ':  Δs² = ' + fmt(s2) + '  ', x0, y, T.figInk, sz);
        ctx.font = sz + 'px ' + T.fontBody; var tw = ctx.measureText(e1.n + '–' + e2.n + ':  Δs² = ' + fmt(s2) + '  ').width;
        text(kind, x0 + tw, y, kc, sz, 'left', true); y += lh;
        var ordS = Math.abs(dct) < 1e-6 ? '동시' : (dct > 0 ? e2.n + '가 나중' : e2.n + '가 먼저');
        var ordP = Math.abs(dp) < 0.03 ? '동시' : (dp > 0 ? e2.n + '가 나중' : e2.n + '가 먼저');
        var flip = (Math.abs(dct) > 1e-6 && Math.abs(dp) >= 0.03 && (dct > 0) !== (dp > 0));
        text('   S: ' + ordS + ',  S′: ' + ordP + (flip ? '  ← 뒤집힘' : ''), x0, y, flip ? T.figRed : T.figMuted, sz, 'left', flip); y += lh;
        var note;
        if (kind === '공간꼴') note = Math.abs(dx) > 1e-9 ? '   동시가 되는 β = cΔt/Δx = ' + fmt(dct / dx) : '   ';
        else if (kind === '시간꼴') note = '   순서는 늘 그대로, cΔτ = ' + fmt(Math.sqrt(s2));
        else note = '   빛 신호로 정확히 이어짐';
        text(note, x0, y, T.figMuted, sz); y += lh + 4;
      });
      if (y < cv.h - 30) {
        y += 4;
        text('검정: S의 축 · 파랑: S′의 축과 동시선', x0, y, T.figMuted, 12); y += 17;
        text('주황: A의 빛원뿔 · 회색: (ct)² − x² = ±n²', x0, y, T.figMuted, 12);
      }
    }

    // 끌기
    var c = cv.canvas, drag = null;
    c.style.touchAction = 'pan-y';
    function pos(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    c.addEventListener('pointerdown', function (e) {
      var m = pos(e), best = null, bd = 24;
      st.ev.forEach(function (ev) { if (!ev.on) return; var p = P(ev.ct, ev.x), d = Math.hypot(p[0] - m[0], p[1] - m[1]); if (d < bd) { bd = d; best = ev; } });
      if (best) { drag = best; c.setPointerCapture(e.pointerId); c.style.touchAction = 'none'; e.preventDefault(); }
    });
    c.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var m = pos(e); m[0] = Math.min(Math.max(m[0], 4), V.side - 4); m[1] = Math.min(Math.max(m[1], 4), V.side - 4);
      var q = invP(m[0], m[1]);
      drag.x = Math.round(q.x * 10) / 10; drag.ct = Math.round(q.ct * 10) / 10;
      draw();
    });
    function end() { drag = null; c.style.touchAction = 'pan-y'; }
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    api.onResize(draw);
    draw();
  },
});
