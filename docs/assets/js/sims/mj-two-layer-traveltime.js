/* 지구물리학 3 ⑧⑨: 두 층의 주시 곡선 — 직접파·반사파·선두파, 기운 경계의 겉보기 속도 */
(function () {
  'use strict';
  var RAD = Math.PI / 180, LINE = 300, HMAX = 105;
  /* V1, V2 (km/s), h = 진원에서 경계면에 수직으로 잰 두께(km), delta = 오른쪽으로 깊어지면 양(도), right = 진원이 오른쪽 끝
     거리 x 는 진원에서 잰다. 진원에서 멀어지는 쪽의 경사 d = +delta(왼쪽 진원) 또는 -delta(오른쪽 진원) */
  function model(V1, V2, h, delta, right) {
    var d = (right ? -delta : delta) * RAD, m = { V1: V1, V2: V2, h: h, d: d };
    m.xEnd = d < -1e-9 ? h / Math.sin(-d) : Infinity;                 // 경계가 지표에 닿는 거리
    m.T0 = 2 * h / V1;
    m.direct = function (x) { return x <= m.xEnd ? x / V1 : NaN; };
    m.reflect = function (x) { return x <= m.xEnd ? Math.sqrt(x * x + 4 * h * h + 4 * h * x * Math.sin(d)) / V1 : NaN; };
    m.head = V2 > V1;
    if (m.head) {
      m.ic = Math.asin(V1 / V2);
      m.Ti = 2 * h * Math.cos(m.ic) / V1;
      m.slope = Math.sin(m.ic + d) / V1;
      m.Vapp = V1 / Math.sin(m.ic + d);
      m.xcr = Math.cos(m.ic + d) > 1e-9 ? 2 * h * Math.sin(m.ic) / Math.cos(m.ic + d) : Infinity;
      m.seen = isFinite(m.xcr) && m.xcr <= m.xEnd;                           // 선두파가 지표에 닿는가
      m.xc = m.seen ? 2 * h * Math.cos(m.ic) / (1 - Math.sin(m.ic + d)) : Infinity;
    }
    m.headT = function (x) { return m.head && x >= m.xcr - 1e-9 && x <= m.xEnd ? x * m.slope + m.Ti : NaN; };
    m.first = function (x) { var a = m.direct(x), b = m.headT(x); return b < a ? { t: b, k: '선두파' } : { t: a, k: '직접파' }; };
    /* 단면의 꺾은선: 진원 쪽에서 잰 가로 s, 깊이 z */
    m.depth = function (s) { return h / Math.cos(d) + s * Math.tan(d); };
    m.reflPath = function (x) {
      var ix = -2 * h * Math.sin(d), iz = 2 * h * Math.cos(d);          // 진원의 거울상
      var A = h / Math.cos(d), B = Math.tan(d), f = (A + B * ix - iz) / ((-iz) - B * (x - ix));
      return [[0, 0], [ix + f * (x - ix), iz + f * (0 - iz)], [x, 0]];
    };
    m.headPath = function (x) {
      var hr = h + x * Math.sin(d), t = Math.tan(m.ic), c = Math.cos(d), s = Math.sin(d);
      return [[0, 0], [-h * s + h * t * c, h * c + h * t * s], [x - hr * s - hr * t * c, hr * c - hr * t * s], [x, 0]];
    };
    return m;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = model; return; }

  Sims.register('mj-two-layer-traveltime', {
    title: '2층 주시 곡선 실험대 — 어느 파가 먼저 오나',
    caption: '속도·두께·경사를 바꾸며 직접파, 반사파, 선두파의 시간이 어떻게 달라지는지 본다. 처음 값은 본문의 지각(6.4 / 8.0 km/s, 30 km)이다. V₂ 를 V₁ 보다 작게 하면 선두파가 사라지고, 경계를 기울인 뒤 진원을 반대쪽 끝으로 옮기면 같은 경계인데도 겉보기 속도와 절편 시간이 달라지고, 끝에서 끝까지(x = 300 km) 걸린 시간은 같다. 이때 h 는 새 진원에서 잰 값으로 바뀐다. 다만 그 끝의 위층이 5 km 보다 얇거나 없으면 h 를 그대로 두므로 다른 경계가 된다. 두 층은 저마다 균질하고 경계는 평평하다고 보았으며, 시간만 셈하고 파의 세기는 다루지 않는다. 단면은 가로와 세로의 축척이 같다.',
    init: function (api) {
      var st = { V1: 6.4, V2: 8.0, h: 30, delta: 0, x: 200, right: false }, M, sync = false;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.42 : 0.86; }, label: '위 칸은 두 층의 주시 곡선, 아래 칸은 단면과 고른 관측점까지의 파선' });
      var ctx = cv.ctx;
      var rIc = api.readout('임계각 '), rCr = api.readout('임계 거리 '), rXc = api.readout('교차 거리 '), rTi = api.readout('절편 시간 '), rH = api.readout('두 끝에서 경계면까지 '), rVa = api.readout('선두파의 겉보기 속도 '), rAt = api.readout('관측점의 도착 '), rF = api.readout('첫 도착 ');
      function sl(id, label, min, max, step, key, fmt) {
        return api.slider({ id: 'mj-two-layer-traveltime-' + id, label: label, min: min, max: max, step: step, value: st[key], format: fmt, onInput: function (v) { if (sync) return; st[key] = v; fit(); draw(); } });
      }
      function kms(v) { return v.toFixed(1) + ' km/s'; }
      sl('v1', '위층 속도 V₁', 2, 7, 0.1, 'V1', kms);
      sl('v2', '아래층 속도 V₂', 1.5, 8.5, 0.1, 'V2', kms);
      var sH = sl('h', '진원에서 경계면까지의 수직 두께 h', 5, HMAX, 0.1, 'h', function (v) { return v.toFixed(1) + ' km'; });
      sl('d', '경사 δ (양이면 오른쪽으로 깊어짐)', -10, 10, 0.5, 'delta', function (v) { return (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toFixed(1) + '°'; });
      sl('x', '진원에서 관측점까지 x', 0, LINE, 5, 'x', function (v) { return v.toFixed(0) + ' km'; });
      var g = api.group();
      var bL = api.button('진원을 왼쪽 끝에', function () { side(false); }, { toggle: true, pressed: true, parent: g });
      var bR = api.button('진원을 오른쪽 끝에', function () { side(true); }, { toggle: true, pressed: false, parent: g });
      /* 진원 반대쪽 끝에서 잰 두께(같은 경계). 측선에서 가장 깊은 곳이 단면 칸을 넘지 않게 h 를 줄인다 */
      function other() { return st.h + (st.right ? -1 : 1) * LINE * Math.sin(st.delta * RAD); }
      function setH(v) { st.h = v; sync = true; sH.set(v); sync = false; }          // 막대의 반올림이 셈에 들지 않게
      function fit() { var o = other(); if (o > HMAX) setH(st.h - (o - HMAX)); }
      function side(r) {
        var o = other(); if (r !== st.right && o >= 5) setH(o);
        st.right = r; bL.setAttribute('aria-pressed', r ? 'false' : 'true'); bR.setAttribute('aria-pressed', r ? 'true' : 'false'); draw();
      }

      function inLine(v) { return isFinite(v) && v <= Math.min(LINE, M.xEnd); }
      function far(v) { return !isFinite(v) || v > M.xEnd ? '없음' : v.toFixed(0) + ' km' + (v > LINE ? ' (측선 밖)' : ''); }
      function readouts() {
        var o = other(), a = st.h.toFixed(1) + ' km', b = o > 0 ? o.toFixed(1) + ' km' : '위층 없음';
        rH.set('왼쪽 ' + (st.right ? b : a) + ', 오른쪽 ' + (st.right ? a : b));
        if (M.head) {
          rIc.set((M.ic / RAD).toFixed(1) + '°'); rCr.set(far(M.xcr)); rXc.set(far(M.xc)); rTi.set(M.seen ? M.Ti.toFixed(2) + ' s' : '–');
          rVa.set(M.seen ? M.Vapp.toFixed(2) + ' km/s' : '선두파가 지표에 닿지 않음');
        } else { rIc.set('없음 (V₂ ≤ V₁)'); rCr.set('–'); rXc.set('–'); rTi.set('–'); rVa.set('선두파 없음'); }
        var r = M.reflect(st.x), hd = M.headT(st.x), f = M.first(st.x);
        if (st.x > M.xEnd) { rAt.set('위층이 없는 구간이라 셈하지 않음'); rF.set('–'); return; }
        rAt.set('직접파 ' + M.direct(st.x).toFixed(2) + ' s, 반사파 ' + (isNaN(r) ? '없음' : r.toFixed(2) + ' s') + ', 선두파 ' + (isNaN(hd) ? '없음' : hd.toFixed(2) + ' s'));
        rF.set(st.x === 0 ? '진원의 자리' : f.k + ' ' + f.t.toFixed(2) + ' s');
      }
      function draw() {
        M = model(st.V1, st.V2, st.h, st.delta, st.right); readouts();
        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
        ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = 44, R = w - 14, sc = (R - L) / LINE, secH = Math.min(108 * sc, h * 0.4), top = 14, secTop = h - secH - 24, bot = secTop - 62;
        var pos = function (x) { return L + (st.right ? LINE - x : x) * sc; };
        var tm = 0, k; for (k = 0; k <= 60; k++) { var xx = LINE * k / 60; tm = Math.max(tm, M.direct(xx) || 0, M.reflect(xx) || 0); }
        var step = tm > 120 ? 30 : tm > 70 ? 20 : 10, tMax = Math.ceil(tm / step) * step;
        var ty = function (t) { return bot - t / tMax * (bot - top); };
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, top, R - L, bot - top);
        ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted;
        ctx.textAlign = 'right'; for (var t = 0; t <= tMax + 1e-9; t += step) { seg(L, ty(t), R, ty(t)); ctx.fillText(String(t), L - 5, ty(t) + 4); }
        ctx.textAlign = 'center'; for (var q = 0; q <= LINE; q += 50) { seg(L + q * sc, top, L + q * sc, bot); ctx.fillText(String(q), Math.min(L + q * sc, w - 11), bot + 14); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('왼쪽 끝에서 잰 거리 (km)', (L + R) / 2, bot + 29);
        ctx.save(); ctx.translate(12, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('주시 T (s)', 0, 0); ctx.restore();
        // 첫 도착(굵은 바탕 띠)
        var xs = [], n = 300; for (k = 0; k <= n; k++) xs.push(LINE * k / n);
        curve(xs.map(function (x) { return [pos(x), ty(M.first(x).t)]; }), T.figAmber, 9, [], 0.4);
        curve(xs.map(function (x) { return [pos(x), ty(M.direct(x))]; }), T.figRed, 2);
        curve(xs.map(function (x) { return [pos(x), ty(M.reflect(x))]; }), T.figViolet, 2, [9, 4, 2, 4]);
        if (M.head && inLine(M.xcr)) {
          var xe = Math.min(LINE, M.xEnd);
          curve([[pos(0), ty(M.Ti)], [pos(M.xcr), ty(M.headT(M.xcr))]], T.figBlue, 1.2, [2, 4]);
          curve([[pos(M.xcr), ty(M.headT(M.xcr))], [pos(xe), ty(M.xcr <= xe ? xe * M.slope + M.Ti : NaN)]], T.figBlue, 2.6);
          dot(pos(0), ty(M.Ti), T.figBlue); mark(M.xcr, M.headT(M.xcr), '임계', 0);
          if (inLine(M.xc)) mark(M.xc, M.direct(M.xc), '교차', 1);
        }
        // 관측점
        var px = pos(st.x); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); seg(px, top, px, bot); seg(px, bot + 34, px, secTop); ctx.setLineDash([]);
        [[M.direct(st.x), T.figRed], [M.reflect(st.x), T.figViolet], [M.headT(st.x), T.figBlue]].forEach(function (a) { if (!isNaN(a[0])) dot(px, ty(a[0]), a[1]); });
        // 범례
        var lx = st.right ? R - (small ? 138 : 176) : L + 8, ly = top + 15;
        ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
        [['직접파', T.figRed, []], ['반사파', T.figViolet, [9, 4, 2, 4]], [M.head ? (inLine(M.xcr) ? '선두파' : '선두파: 측선 안에 없음') : '선두파 없음', T.figBlue, []], ['첫 도착(굵은 띠)', T.figAmber, null]].forEach(function (a, i) {
          var y = ly + i * 16; ctx.strokeStyle = a[1]; ctx.globalAlpha = a[2] ? 1 : 0.45; ctx.lineWidth = a[2] ? 2.2 : 8; ctx.setLineDash(a[2] || []);
          if (i !== 2 || M.head) seg(lx, y - 4, lx + 24, y - 4); ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.fillStyle = T.figInk; ctx.fillText(a[0], lx + 30, y);
        });
        // 단면
        var zy = function (z) { return secTop + z * sc; };
        ctx.save(); ctx.beginPath(); ctx.rect(L, secTop - 12, R - L, secH + 12); ctx.clip();
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(L, secTop, R - L, secH);
        var sE = Math.min(LINE, M.d < 0 ? st.h / Math.cos(M.d) / -Math.tan(M.d) : LINE);
        ctx.fillStyle = T.figSoftAmber; ctx.beginPath(); ctx.moveTo(pos(0), zy(0)); ctx.lineTo(pos(0), zy(M.depth(0))); ctx.lineTo(pos(sE), zy(M.depth(sE))); ctx.lineTo(pos(sE), zy(0)); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; seg(pos(0), zy(M.depth(0)), pos(sE), zy(M.depth(sE)));
        var P = function (p) { return [pos(p[0]), zy(p[1])]; };
        if (st.x > 0) {
          if (st.x <= M.xEnd) curve(M.reflPath(st.x).map(P), T.figViolet, 2, [9, 4, 2, 4]);
          if (!isNaN(M.headT(st.x))) curve(M.headPath(st.x).map(P), T.figBlue, 2.6);
          if (st.x <= M.xEnd) curve([[pos(0), secTop - 3], [px, secTop - 3]], T.figRed, 2.2);
        }
        ctx.restore();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; seg(L, secTop, R, secTop);
        ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(px, secTop); ctx.lineTo(px - 6, secTop - 11); ctx.lineTo(px + 6, secTop - 11); ctx.closePath(); ctx.fill();
        dot(pos(0), secTop, T.figAmber, 5.5);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        for (var z = 0; z * sc <= secH + 0.5; z += small ? 50 : 25) ctx.fillText(String(z), L - 5, zy(z) + 4);
        ctx.save(); ctx.translate(12, secTop + secH / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText(small ? '깊이(km)' : '깊이 (km, 아래로)', 0, 0); ctx.restore();
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText('단면: 동그라미 진원, 세모 관측점. 경계 위 V₁ = ' + st.V1.toFixed(1) + (small ? '' : ' km/s') + ', 아래 V₂ = ' + st.V2.toFixed(1) + (small ? '' : ' km/s'), small ? 4 : L, h - 6);
        if (M.xEnd < LINE) { ctx.textAlign = 'center'; ctx.fillText(small ? '위층 없음' : '위층이 없는 구간(셈하지 않음)', (pos(M.xEnd) + pos(LINE)) / 2, secTop + 24); }

        function mark(x, tt, name, row) {
          var X = pos(x), al = row ? 1 : 0; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); seg(X, ty(tt), X, bot); ctx.setLineDash([]);
          dot(X, ty(tt), T.figInk); ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; var rt = X > R - 34; ctx.textAlign = rt ? 'right' : 'left'; ctx.fillText(name, X + (rt ? -5 : 5), bot - 6 - al * 14);
        }
      }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function dot(x, y, c, r) { var T = api.tokens(); ctx.beginPath(); ctx.arc(x, y, r || 4, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); }
      function curve(p, c, lw, dash, al) {
        ctx.beginPath(); var on = false; p.forEach(function (q) { if (isNaN(q[1])) { on = false; return; } if (on) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); on = true; });
        ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.globalAlpha = al || 1; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      api.onResize(draw); draw();
    },
  });
})();
