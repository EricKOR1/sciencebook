/* 지구화학 4 ①②: 등시선과 혼합선 — 시간, 처음 비, 광물의 재설정, 두 물질의 혼합 */
(function () {
  'use strict';
  var LAM = 1.415e-11, E8 = 1e8, RS = 2.89;                       // λ(⁸⁷Rb) /년, 억 년, ⁸⁷Rb/⁸⁶Sr ≈ 2.89 × Rb/Sr
  function gr(t) { return Math.exp(LAM * t * E8) - 1; }           // t: 억 년
  function age(m) { return Math.log(1 + m) / LAM / E8; }
  function regress(p) {
    var n = p.length, sx = 0, sy = 0, a = 0, b = 0; p.forEach(function (q) { sx += q[0] / n; sy += q[1] / n; });
    p.forEach(function (q) { a += (q[0] - sx) * (q[1] - sy); b += (q[0] - sx) * (q[0] - sx); });
    if (b < 1e-12) return null;
    var m = a / b, c = sy - m * sx, d = 0, lo = Infinity, hi = -Infinity;
    p.forEach(function (q) { d = Math.max(d, Math.abs(q[1] - c - m * q[0])); lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); });
    return { m: m, b: c, dev: d, span: hi - lo };
  }
  /* 등시선: x0 = 출발할 때의 ⁸⁷Rb/⁸⁶Sr. 지금 x = x0 e^(−λt), y = y0 + x (e^(λt) − 1) */
  function rock(x0, y0, t) { var x = x0 * Math.exp(-LAM * t * E8); return [x, y0 + x * gr(t)]; }
  /* 광물: tr 억 년 전에 전암 W 의 그때 비로 다시 맞춰진다(tr = 0 이면 재설정 없음). 어미/딸의 양은 그대로 */
  function mineral(x0, w0, y0, t, tr) {
    var k = Math.exp(-LAM * t * E8), x = x0 * k, w = w0 * k;
    if (!(tr > 0)) return [x, y0 + x * gr(t)];
    return [x, y0 + w * (gr(t) - gr(tr)) + x * gr(tr)];
  }
  /* 혼합: 비는 Sr 의 양으로 가중. 섞인 뒤 t 억 년 */
  function mix(A, B, w, t) {
    var a = (1 - w) * A.C, b = w * B.C, C = a + b, x = (a * A.x + b * B.x) / C, y = (a * A.y + b * B.y) / C, x1 = x * Math.exp(-LAM * t * E8);
    return { C: C, p: [x1, y + x - x1] };
  }
  var core = { gr: gr, age: age, regress: regress, rock: rock, mineral: mineral, mix: mix, LAM: LAM, RS: RS };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  var ID = 'mj-isochron-mixing-lab', XM = 6.5, U12 = Math.exp(LAM * 12 * E8);
  Sims.register(ID, {
    title: '등시선과 혼합선 실험 — 이 직선은 시간이 만들었나, 섞임이 만들었나',
    caption: '처음 값은 예제 2 의 암체이다. 성긴 점선은 견주어 볼 10억~40억 년의 등시선이다(겹치는 이름표는 뺐다). 시간을 늘리면 절편은 그대로이고 직선만 가팔라진다. 점을 좌우로 끌어도 직선을 떠나지 않는다. 재설정 때를 정하면 네모(광물)만 새 직선으로 옮겨 가고 전암의 직선은 그대로이다. 「두 물질 혼합」을 켜면 섞인 뒤 흐른 시간이 0 인데도 기울기가 생긴다. 이때 셈한 나이는 사건이 아니다. 오른쪽(좁은 화면에서는 아래)의 1/Sr 도표로 혼합을 시험해 보자. 측정 오차가 없고, 전암은 재설정 때에도 닫힌계이며, 광물은 한순간에 고루 다시 맞춰진다고 본 모형이다. 전암의 Sr 농도는 Rb 농도를 정해 두고 ⁸⁷Rb/⁸⁶Sr ≈ 2.89 × Rb/Sr 로 셈했다(붕괴로 준 Rb 는 무시).',
    init: function (api) {
      var S = { mix: false, t: 12, y0: 0.7048, tr: 0, sel: 1, same: false,
        x0: [0.5, 1.2, 2.1, 3.4, 4.6].map(function (v) { return v * U12; }), rb: [90, 60, 150, 80, 130],
        w: [0, 0.25, 0.5, 0.75, 1], A: { C: 500, x: 0.2, y: 0.704 }, B: { C: 100, x: 4.2, y: 0.744 } };
      var W0 = 2.0 * U12, MIN = [['사장석', 0.1 * U12], ['칼리 장석', 5.0 * U12]], keepT = { iso: 12, mix: 0 }, sync = false;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.72 : 0.56; }, label: '등시선 도표와 1/Sr 도표. 시료 다섯의 점과 회귀 직선' });
      var ctx = cv.ctx, G = null; cv.canvas.style.touchAction = 'pan-y';
      var rM = api.readout('기울기 '), rB = api.readout('절편 '), rA = api.readout('기울기로 셈한 나이 '), rN = api.readout('광물 직선 '), rS = api.readout('1/Sr 도표 ');
      function sl(id, label, min, max, step, val, fmt, fn) {
        return api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: val, format: fmt, onInput: function (v) { if (sync) return; fn(v); ui(); draw(); } });
      }
      function yr(v) { return v.toFixed(1) + '억 년'; }
      var sT = sl('t', '흐른 시간 t', 0, 40, 0.1, S.t, yr, function (v) { S.t = v; if (S.tr > v) S.tr = v; });
      var sY = sl('y0', '처음 비 y₀', 0.7, 0.72, 0.0002, S.y0, function (v) { return v.toFixed(4); }, function (v) { S.y0 = v; });
      var sR = sl('tr', '광물이 재설정된 때', 0, 40, 0.1, 0, function (v) { return v > 0 ? v.toFixed(1) + '억 년 전' : '없음'; }, function (v) { S.tr = Math.min(v, S.t); });
      var g1 = api.group(), bM = api.button('두 물질 혼합', function () { setMix(!S.mix); }, { toggle: true, pressed: false, parent: g1 });
      var bS = api.button('Rb 농도를 모두 100 ppm 으로', function () { S.same = !S.same; ui(); draw(); }, { toggle: true, pressed: false, parent: g1 });
      api.button('처음 값으로', function () { reset(); }, { parent: g1 });
      var g2 = api.group(), pick = {}; g2.appendChild(api.el('span', null, '고른 점 '));
      [1, 2, 3, 4, 5, 'A', 'B'].forEach(function (k) { pick[k] = api.button(String(k), function () { S.sel = k; ui(); draw(); }, { toggle: true, pressed: k === 1, parent: g2 }); });
      var sX = sl('x', '고른 점의 ⁸⁷Rb/⁸⁶Sr', 0.05, 6, 0.01, 0.5, function (v) { return v.toFixed(2); }, function (v) { if (S.mix) S[S.sel].x = v; else S.x0[S.sel - 1] = v * Math.exp(LAM * S.t * E8); });
      var sW = sl('w', '고른 점에 섞인 B 의 질량 분율 w', 0, 1, 0.01, 0, function (v) { return v.toFixed(2); }, function (v) { S.w[S.sel - 1] = v; });
      var sC = sl('c', '고른 끝 성분의 Sr 농도', 50, 1000, 10, 500, function (v) { return v.toFixed(0) + ' ppm'; }, function (v) { S[S.sel].C = v; });
      var sQ = sl('yab', '고른 끝 성분의 ⁸⁷Sr/⁸⁶Sr', 0.7, 0.78, 0.0002, 0.704, function (v) { return v.toFixed(4); }, function (v) { S[S.sel].y = v; });
      function show(s, on) { s.input.parentNode.style.display = on ? '' : 'none'; }
      function setMix(on) { keepT[S.mix ? 'mix' : 'iso'] = S.t; S.mix = on; S.t = keepT[on ? 'mix' : 'iso']; if (!on && typeof S.sel === 'string') S.sel = 1; ui(); draw(); }
      function reset() {
        S.x0 = [0.5, 1.2, 2.1, 3.4, 4.6].map(function (v) { return v * U12; }); S.w = [0, 0.25, 0.5, 0.75, 1]; S.A = { C: 500, x: 0.2, y: 0.704 }; S.B = { C: 100, x: 4.2, y: 0.744 };
        S.t = S.mix ? 0 : 12; S.y0 = 0.7048; S.tr = 0; S.same = false; ui(); draw();
      }
      function ui() {
        var end = typeof S.sel === 'string'; sync = true;
        sT.set(S.t); sY.set(S.y0); sR.set(S.tr);
        if (S.mix) { if (end) { sX.set(S[S.sel].x); sC.set(S[S.sel].C); sQ.set(S[S.sel].y); } else sW.set(S.w[S.sel - 1]); }
        else sX.set(S.x0[S.sel - 1] * Math.exp(-LAM * S.t * E8));
        sync = false;
        show(sY, !S.mix); show(sR, !S.mix); show(sX, !S.mix || end); show(sW, S.mix && !end); show(sC, S.mix && end); show(sQ, S.mix && end);
        bS.style.display = S.mix ? 'none' : ''; pick.A.style.display = pick.B.style.display = S.mix ? '' : 'none';
        bM.setAttribute('aria-pressed', String(S.mix)); bS.setAttribute('aria-pressed', String(S.same));
        Object.keys(pick).forEach(function (k) { pick[k].setAttribute('aria-pressed', String(String(S.sel) === k)); });
        sT.input.parentNode.firstChild.firstChild.nodeValue = S.mix ? '섞인 뒤 흐른 시간 t ' : '흐른 시간 t ';
      }
      function state() {
        var o = { p: [], inv: [] };
        if (S.mix) S.w.forEach(function (w) { var q = mix(S.A, S.B, w, S.t); o.p.push(q.p); o.inv.push([1000 / q.C, q.p[1]]); });
        else S.x0.forEach(function (x0, i) { var q = rock(x0, S.y0, S.t); o.p.push(q); o.inv.push([1000 * x0 * Math.exp(-LAM * S.t * E8) / (RS * (S.same ? 100 : S.rb[i])), q[1]]); });
        o.fit = regress(o.p); o.ifit = regress(o.inv);
        if (S.mix) o.ends = [mix(S.A, S.B, 0, S.t).p, mix(S.A, S.B, 1, S.t).p];
        else { o.W = rock(W0, S.y0, S.t); o.min = MIN.map(function (m) { return mineral(m[1], W0, S.y0, S.t, S.tr); }); o.mfit = regress(o.min.concat([o.W])); }
        return o;
      }
      function neg(s) { return String(s).replace('-', '−'); }
      function readouts(o) {
        var f = o.fit;
        if (!f) { rM.set('정할 수 없음'); rB.set('–'); rA.set('가로값이 모두 같다'); } else {
          var m = Math.abs(f.m) < 5e-9 ? 0 : f.m;
          rM.set(neg(m.toFixed(5))); rB.set(f.b.toFixed(4)); rA.set(m < 0 ? '음의 기울기라 나이가 되지 않는다' : age(m).toFixed(1) + '억 년' + (S.mix ? ' (섞인 뒤 실제로 흐른 시간 ' + S.t.toFixed(1) + '억 년)' : ''));
        }
        rN.set(S.mix ? '–' : S.tr > 0 ? age(o.mfit.m).toFixed(1) + '억 년, 절편 ' + o.mfit.b.toFixed(4) : '전암 직선과 같다');
        var g = o.ifit, sp = Math.max.apply(null, o.p.map(function (q) { return q[1]; })) - Math.min.apply(null, o.p.map(function (q) { return q[1]; }));
        rS.set(sp < 5e-5 ? '높이가 모두 같아 가르지 못한다' : !g ? '1/Sr 이 모두 같다' : g.dev < 0.005 * sp ? '직선 — 혼합을 버릴 수 없다(확정도 아니다)' : '흩어진다 — 두 성분 혼합을 버린다');
      }
      function draw() {
        var o = state(); readouts(o);
        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560; ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var all = o.p.concat(o.ends || []).concat(o.min || []), top = 0; all.forEach(function (q) { top = Math.max(top, q[1]); });
        var y1 = [0.75, 0.8, 0.9, 1.0, 1.1, 1.3].filter(function (v) { return v >= top + 0.004; })[0] || 1.5, y0 = 0.695, st = y1 <= 0.75 ? 0.01 : y1 <= 0.8 ? 0.02 : y1 <= 0.9 ? 0.05 : 0.1;
        var a, b;
        if (small) { var hh = (h - 130) / 2; a = { x: 48, y: 24, w: w - 60, h: hh * 1.16 }; b = { x: 48, y: 24 + hh * 1.16 + 64, w: w - 60, h: hh * 0.84 }; }
        else { a = { x: 52, y: 26, w: w * 0.56 - 52, h: h - 72 }; b = { x: w * 0.56 + 56, y: 26, w: w * 0.44 - 70, h: h - 72 }; }
        var im = 0; o.inv.forEach(function (q) { im = Math.max(im, q[0]); }); var i1 = [6, 12, 20, 40, 80].filter(function (v) { return v >= im * 1.03; })[0] || 120;
        var P = panel(a, XM, 1, '⁸⁷Rb/⁸⁶Sr', '등시선 도표'), Q = panel(b, i1, i1 <= 6 ? 1 : i1 <= 12 ? 2 : i1 <= 20 ? 5 : i1 <= 40 ? 10 : 20, '1000/Sr (1/ppm)', '1/Sr 도표');
        G = { P: P, a: a, o: o };
        // 견줄 기준: 같은 절편에서 나가는 10·20·30·40억 년의 등시선
        if (o.fit) {
          ctx.font = '11px ' + T.fontBody;
          var used = [], now = o.fit.m > 0 ? age(o.fit.m) : 0;
          [10, 20, 30, 40].forEach(function (k) {
            var m = gr(k), e = Math.min(XM, (y1 - o.fit.b) / m); line(P, m, o.fit.b, 0, e, T.figLine, 1, [2, 4]);
            ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; var q = P(e, o.fit.b + m * e), lx = Math.min(q[0] - 3, a.x + a.w - 3), ly = Math.max(q[1] + 13, a.y + 13);
            if (Math.abs(k - now) < 1.5 || lx - 42 < a.x || used.some(function (u) { return Math.abs(u[0] - lx) < 48 && Math.abs(u[1] - ly) < 14; })) return;   // 겹치는 이름표는 뺀다
            used.push([lx, ly]); ctx.fillText(k + '억 년', lx, ly);
          });
          line(P, o.fit.m, o.fit.b, 0, XM, S.mix ? T.figViolet : T.figBlue, 2.4);
        }
        if (o.ifit) line(Q, o.ifit.m, o.ifit.b, 0, i1, T.figMuted, 1.4, [6, 4]);
        if (!S.mix) {
          if (S.tr > 0) line(P, o.mfit.m, o.mfit.b, 0, XM, T.figRed, 1.8, [9, 4]);
          o.min.forEach(function (q, i) { var c = P(q[0], q[1]); box(c, 4.5, T.figRed); if (i) lab(MIN[i][0], c[0] + 8, c[1] + 15, 'left'); else if (S.tr > 0) lab(MIN[i][0], c[0], c[1] - 10, 'left'); else lab(MIN[i][0], c[0] + 9, c[1] + 8, 'left'); });
          var c = P(o.W[0], o.W[1]); ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(Math.PI / 4); box([0, 0], 4.8, T.figAmber); ctx.restore(); lab('전암 W', c[0] + 8, c[1] + 17, 'left');
        } else o.ends.forEach(function (q, i) { var c = P(q[0], q[1]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(c[0] - 9, c[1] - 9, 18, 18); lab(i ? 'B' : 'A', c[0] + (i ? 0 : 18), c[1] + (i ? -14 : 8), 'center', true); });
        o.p.forEach(function (q, i) {
          [[P, q], [Q, o.inv[i]]].forEach(function (u, k) {
            var c = u[0](u[1][0], u[1][1]), on = S.sel === i + 1; ctx.beginPath(); ctx.arc(c[0], c[1], on ? 6.5 : 5, 0, 7); ctx.fillStyle = S.mix ? T.figViolet : T.figBlue; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = on ? 2.4 : 1.2; ctx.stroke();
            if (k || !S.mix || (i > 0 && i < 4)) lab(String(i + 1), c[0] - 10, c[1] - 8, 'center', on);
          });
        });
        function panel(r, xm, xs, xl, tt) {
          var f = function (x, y) { return [r.x + x / xm * r.w, r.y + r.h - (y - y0) / (y1 - y0) * r.h]; };
          ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
          ctx.textAlign = 'center'; for (var x = 0; x <= xm + 1e-9; x += xs) { var p = f(x, y0); seg(p[0], r.y, p[0], r.y + r.h); ctx.fillText(String(x), p[0], r.y + r.h + 14); }
          ctx.textAlign = 'right'; for (var y = 0.7; y <= y1 + 1e-9; y += st) { var q = f(0, y); seg(r.x, q[1], r.x + r.w, q[1]); ctx.fillText(y.toFixed(2), r.x - 5, q[1] + 4); }
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(r.x, r.y, r.w, r.h);
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, r.x + r.w / 2, r.y + r.h + 31);
          ctx.textAlign = 'left'; ctx.fillText(tt + ' — 세로 ⁸⁷Sr/⁸⁶Sr', r.x, r.y - 8); f.r = r; f.xm = xm; return f;
        }
        function line(f, m, b0, xa, xb, c, lw, dash) {
          var r = f.r; ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); var p = f(xa, b0 + m * xa), q = f(xb, b0 + m * xb);
          ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash || []); seg(p[0], p[1], q[0], q[1]); ctx.restore();
        }
        function box(c, s, col) { ctx.fillStyle = col; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.fillRect(c[0] - s, c[1] - s, 2 * s, 2 * s); ctx.strokeRect(c[0] - s, c[1] - s, 2 * s, 2 * s); }
        function lab(t, x, y, al, bold) { ctx.font = (bold ? '700 ' : '') + '12px ' + T.fontBody; ctx.textAlign = al; ctx.lineWidth = 3.5; ctx.strokeStyle = T.figPanel; ctx.strokeText(t, x, y); ctx.fillStyle = T.figInk; ctx.fillText(t, x, y); }
      }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      // 끌어 옮기기: 등시선에서는 시료를 좌우로, 혼합에서는 A·B 는 아무 데로, 섞인 시료는 직선을 따라
      var drag = null, c0 = cv.canvas;
      function at(e) { var r = c0.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      function hit(p) {
        var best = null, bd = 22, o = G.o, L = [];
        if (S.mix) L.push(['A', o.ends[0]], ['B', o.ends[1]]); o.p.forEach(function (q, i) { L.push([i + 1, q]); });
        L.forEach(function (u) { var c = G.P(u[1][0], u[1][1]), d = Math.hypot(c[0] - p[0], c[1] - p[1]); if (d < bd - 0.01) { bd = d; best = u[0]; } }); return best;
      }
      // 점 위에서 시작한 손가락 끌기는 화면 넘기기로 넘기지 않는다(빈 곳에서는 그대로 넘긴다)
      c0.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && hit(at(e.touches[0])) != null) e.preventDefault(); }, { passive: false });
      c0.addEventListener('pointerdown', function (e) { var k = hit(at(e)); if (k == null) return; drag = k; S.sel = k; try { c0.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ } ui(); draw(); });
      c0.addEventListener('pointermove', function (e) {
        var p = at(e); if (drag == null) { c0.style.cursor = hit(p) != null ? 'grab' : ''; return; }
        var a = G.a, x = Math.max(0.05, Math.min(6, (p[0] - a.x) / a.w * XM)), up = Math.exp(LAM * S.t * E8);
        if (!S.mix) S.x0[drag - 1] = Math.max(0.05, x) * up;
        else if (typeof drag === 'string') {
          var q0 = G.P(0, 0.7), q1 = G.P(0, 0.75), yy = 0.7 + (p[1] - q0[1]) / (q1[1] - q0[1]) * 0.05, xx = Math.min(6, x * up);
          S[drag].x = xx; S[drag].y = Math.max(0.7, Math.min(0.78, yy - xx * (1 - 1 / up)));
        } else {
          var u = (x * up - S.A.x) / ((S.B.x - S.A.x) || 1e-9); u = Math.max(0, Math.min(1, u));   // Sr 의 몫 u → 질량 분율 w
          S.w[drag - 1] = Math.round(100 * u * S.A.C / (u * S.A.C + (1 - u) * S.B.C)) / 100;
        }
        ui(); draw();
      });
      ['pointerup', 'pointercancel'].forEach(function (v) { c0.addEventListener(v, function () { drag = null; }); });
      api.onResize(draw); ui(); draw();
    },
  });
})();
