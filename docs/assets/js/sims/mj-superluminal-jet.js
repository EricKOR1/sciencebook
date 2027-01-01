/* 천문·천체물리학 10: 겉보기 초광속 운동과 도플러 쏠림 */
Sims.register('mj-superluminal-jet', {
  title: '초광속 제트 — 제 빛을 뒤쫓는 덩이',
  caption: '핵에서 두 덩이가 같은 속력으로 반대로 나간다. 재생을 누르면 덩이가 한 해마다 내는 빛의 파면이 퍼진다. 덩이가 관측자 쪽으로 빠르게 갈수록 오른쪽으로 가는 파면들이 촘촘해져, 여러 해 동안 나온 빛이 짧은 시간에 몰려 도착한다. 그래서 하늘에서는 빛보다 빠르게 움직인 것처럼 보인다. 각을 바꾸어 겉보기 속력이 가장 큰 곳을 찾고, 그때 한쪽 덩이가 어떻게 되는지 보자. 가정: 덩이는 일정한 속력으로 곧게 가고 두 덩이는 똑같으며, 우주의 팽창(적색 편이)은 넣지 않았다. 밝기 비는 꾸준히 이어진 제트의 식(지수 2 + α_ν)으로 셈한다. 홀로 떨어진 덩이라면 지수가 3 + α_ν 여서 두 쪽의 차이가 더 크다. 덩이의 크기는 이 밝기의 로그에 맞춘 표시일 뿐 실제 크기가 아니다.',
  init: function (api) {
    var st = { b: 0.92, th: 35, al: 0.5, t: 7 }, TM = 10;
    function rad(d) { return d * Math.PI / 180; }
    function app(b, d) { return b * Math.sin(rad(d)) / (1 - b * Math.cos(rad(d))); }
    function gam(b) { return 1 / Math.sqrt(1 - b * b); }
    function dop(b, d) { return 1 / (gam(b) * (1 - b * Math.cos(rad(d)))); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.8; }, label: '옆에서 본 제트와 파면, 관측자가 보는 하늘, 겉보기 속력 곡선' }), ctx = cv.ctx;
    var rG = api.readout('로런츠 인자 Γ'), rA = api.readout('겉보기 속력 β_app'), rD = api.readout('도플러 인자 𝒟'), rI = api.readout('한 해 간격의 빛이 도착하는 간격'), rR = api.readout('이어진 제트의 밝기 비(1 쪽 / 2 쪽)');
    function sig(v) { return v === 0 ? '0' : v >= 100 ? String(Math.round(v)) : v >= 10 ? v.toFixed(1) : v.toFixed(2); }
    function big(v) { if (v >= 1000 || v < 0.01) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + String(e).replace(/./g, function (d) { return d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); } return sig(v); }
    api.slider({ id: 'mj-superluminal-jet-b', label: '덩이의 속력 β = v/c', min: 0.3, max: 0.995, step: 0.005, value: 0.92, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.b = v; draw(); } });
    api.slider({ id: 'mj-superluminal-jet-t', label: '덩이 1 과 시선의 각 θ', min: 0, max: 180, step: 0.5, value: 35, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    api.slider({ id: 'mj-superluminal-jet-a', label: '스펙트럼 지수 α_ν', min: 0, max: 1, step: 0.05, value: 0.5, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.al = v; draw(); } });
    var g = api.group(), on = false;
    var bP = api.button('재생', function () { on = !on; if (on) { if (st.t >= TM || st.t === 7) st.t = 0; loop.play(); } else loop.pause(); bP.textContent = on ? '멈춤' : '재생'; }, { primary: true, parent: g });
    api.button('한 해 뒤', function () { st.t = st.t >= TM ? 0 : Math.min(TM, Math.floor(st.t + 1e-9) + 1); draw(); }, { parent: g });
    var loop = api.loop(function (dt) { st.t += dt * 1.3; if (st.t >= TM) { st.t = TM; on = false; loop.pause(); bP.textContent = '재생'; } draw(); });
    loop.pause();

    function txt(T, s, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left'; if (o.h) { ctx.strokeStyle = T.figPanel; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
    function disc(x, y, r, f, s, lw) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    function box(T, r) { ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h); }
    function head(x, y, c) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 9, y - 4); ctx.lineTo(x - 9, y + 4); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
    function size(d) { return Math.max(1.6, Math.min(13, 5 + 2 * (2 + st.al) * Math.log10(dop(st.b, d)))); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h);
      var A = nar ? { x: 1, y: 22, w: w - 2, h: h * 0.40 } : { x: 1, y: 22, w: w - 2, h: h * 0.50 };
      var y2 = A.y + A.h + (nar ? 46 : 30), B = nar ? { x: 1, y: y2, w: w - 2, h: h * 0.20 } : { x: 1, y: y2, w: w * 0.38, h: h - y2 - 4 };
      var C = nar ? { x: 34, y: y2 + h * 0.20 + 28, w: w - 50, h: h - (y2 + h * 0.20 + 28) - 38 } : { x: w * 0.38 + 44, y: y2, w: w * 0.62 - 64, h: h - y2 - 38 };
      side(T, A); sky(T, B); curve(T, C);
      var a = app(st.b, st.th); rG.set(sig(gam(st.b))); rA.set(sig(Math.abs(a) < 1e-9 ? 0 : a)); rD.set(sig(dop(st.b, st.th))); rI.set((1 - st.b * Math.cos(rad(st.th))).toFixed(3) + '년');
      rR.set(big(Math.pow((1 + st.b * Math.cos(rad(st.th))) / (1 - st.b * Math.cos(rad(st.th))), 2 + st.al)));
    }
    function side(T, r) {
      box(T, r); var k = Math.min(r.h, r.w) / 2 / (TM + 0.6), cx = r.x + r.w * 0.5, cy = r.y + r.h / 2, c = Math.cos(rad(st.th)), s = Math.sin(rad(st.th)), n, j;
      ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
      seg(r.x, cy, r.x + r.w, cy, T.figLine, 1, [3, 4]);
      [[-1, T.figRed, [3, 4]], [1, T.figBlue, []]].forEach(function (q) {
        for (n = 0; n <= Math.floor(st.t + 1e-9); n++) { ctx.beginPath(); ctx.arc(cx + q[0] * st.b * n * c * k, cy - q[0] * st.b * n * s * k, (st.t - n) * k, 0, 7); ctx.strokeStyle = q[1]; ctx.globalAlpha = q[0] > 0 ? 0.85 : 0.5; ctx.lineWidth = 1.3; ctx.setLineDash(q[2]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
        seg(cx, cy, cx + q[0] * st.b * st.t * c * k, cy - q[0] * st.b * st.t * s * k, q[1], 1.6);
      });
      for (j = -1; j <= 1; j += 2) disc(cx + j * st.b * st.t * c * k, cy - j * st.b * st.t * s * k, 6, j > 0 ? T.figBlue : T.figPanel, j > 0 ? T.figInk : T.figRed, 2);
      disc(cx, cy, 5, T.figInk, T.figPanel, 1.5);
      [1, -1].forEach(function (q) { if (st.t * st.b * k < 26) return; txt(T, q > 0 ? '덩이 1' : '덩이 2', cx + q * (st.b * st.t * c * k + (s > 0.8 && st.t > 8.5 ? (c < 0 ? -28 : 28) : 0)), Math.max(r.y + 14, Math.min(r.y + r.h - 6, cy - q * st.b * st.t * s * k + (q > 0 ? -12 : 22))), { a: 'center', b: 1, h: 1 }); });
      ctx.beginPath(); ctx.arc(cx, cy, 24, -rad(st.th), 0); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke(); txt(T, 'θ', cx + 36 * Math.cos(rad(st.th / 2)), cy - 36 * Math.sin(rad(st.th / 2)) + 4, { a: 'center', b: 1, h: 1 });
      var ax = r.x + r.w - 10; seg(ax - 46, r.y + 32, ax - 7, r.y + 32, T.figInk, 1.6); head(ax, r.y + 32, T.figInk); txt(T, '먼 관측자 쪽', ax, r.y + 20, { a: 'right', h: 1 });
      seg(r.x + 12, r.y + r.h - 12, r.x + 12 + 2 * k, r.y + r.h - 12, T.figInk, 2.5); txt(T, '2광년', r.x + 12, r.y + r.h - 20, { h: 1 });
      ctx.restore();
      txt(T, '옆에서 본 모습 — ' + st.t.toFixed(1) + '년째', r.x + 2, 14, { b: 1 }); txt(T, '실선 원 — 덩이 1 의 파면, 점선 원 — 덩이 2', r.x + r.w - 8, r.y + r.h + (cv.w < 560 ? 15 : -12), { a: 'right', z: 11, h: 1 });
    }
    function sky(T, r) {
      // 관측자의 시계로 1년 동안 하늘에서 움직인 거리(광년) = β_app
      box(T, r); var a1 = app(st.b, st.th), a2 = app(st.b, 180 - st.th), m = Math.max(1.25, 1.2 * Math.max(a1, a2)), horiz = r.w > r.h * 1.35, f = Math.min(1, st.t / TM), cx = r.x + r.w * 0.5, cy = r.y + r.h / 2, half = (horiz ? r.w : r.h) / 2 - 20, k = half / m;
      function pos(d) { return horiz ? [cx + d * k, cy] : [cx, cy - d * k]; }
      var p;
      ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
      [1, -1].forEach(function (q) { p = pos(q); var u = pos(0); if (horiz) seg(p[0], cy - 20, p[0], cy + 20, T.figMuted, 1.4, [5, 3]); else seg(cx - 20, p[1], cx + 20, p[1], T.figMuted, 1.4, [5, 3]); });
      p = pos(1); if (horiz) txt(T, '1광년', p[0], cy + 34, { a: 'center', z: 11, h: 1 }); else txt(T, '1광년', cx + 26, p[1] + 4, { z: 11, h: 1 });
      var P1 = pos(a1 * f), P2 = pos(-a2 * f), O = pos(0); seg(O[0], O[1], P1[0], P1[1], T.figBlue, 1.5); seg(O[0], O[1], P2[0], P2[1], T.figRed, 1.5);
      disc(P2[0], P2[1], size(180 - st.th), T.figPanel, T.figRed, 2); disc(P1[0], P1[1], size(st.th), T.figBlue, T.figInk, 1.5); disc(O[0], O[1], 3.5, T.figInk, T.figPanel, 1);
      if (f > 0.25) { if (horiz) { txt(T, '덩이 1', Math.max(O[0] + 26, Math.min(P1[0], r.x + r.w - 22)), cy - 24, { a: 'center', b: 1, h: 1 }); txt(T, '덩이 2', Math.min(P2[0], O[0] - 26), cy - 24, { a: 'center', b: 1, h: 1 }); } else { txt(T, '덩이 1', cx - 20, Math.min(P1[1], O[1] - 9) + 4, { a: 'right', b: 1, h: 1 }); txt(T, '덩이 2', cx - 20, Math.max(P2[1], O[1] + 9) + 4, { a: 'right', b: 1, h: 1 }); } }
      ctx.restore();
      txt(T, '관측자가 보는 하늘 — ' + f.toFixed(2) + '년 동안', r.x + 2, r.y - 8, { b: 1 }); txt(T, '파선 눈금 — 빛이 1년에 가는 거리', r.x + 8, r.y + r.h - 8, { z: 11, h: 1 });
    }
    function curve(T, r) {
      box(T, r); var ym = Math.max(1.6, st.b * gam(st.b) * 1.15), X = function (d) { return r.x + d / 180 * r.w; }, Y = function (v) { return r.y + r.h - v / ym * r.h; }, d;
      var step = ym < 3 ? 0.5 : ym < 6 ? 1 : 2; for (var v = 0; v <= ym; v += step) { ctx.globalAlpha = 0.5; seg(r.x, Y(v), r.x + r.w, Y(v), T.figLine, 1); ctx.globalAlpha = 1; txt(T, step < 1 ? v.toFixed(1) : String(v), r.x - 5, Y(v) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      [0, 45, 90, 135, 180].forEach(function (q) { seg(X(q), r.y + r.h, X(q), r.y + r.h + 4, T.figLine, 1); txt(T, q + '°', X(q), r.y + r.h + 16, { a: 'center', z: 11, c: T.figMuted }); });
      seg(r.x, Y(1), r.x + r.w, Y(1), T.figInk, 1.7, [7, 5]); txt(T, '빛의 속력', r.x + r.w - 5, Y(1) - 6, { a: 'right', z: 11, h: 1 });
      ctx.beginPath(); for (d = 0; d <= 180; d += 0.5) ctx[d ? 'lineTo' : 'moveTo'](X(d), Y(app(st.b, d))); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.5; ctx.stroke();
      disc(X(st.th), Y(app(st.b, st.th)), 6, T.figAmber, T.figInk, 1.6);
      txt(T, '겉보기 속력 β_app 과 각', r.x - 20, r.y - 8, { b: 1 }); txt(T, 'θ — 왼쪽 끝은 우리를 향함, 오른쪽 끝은 멀어짐', r.x + r.w / 2, r.y + r.h + 31, { a: 'center', z: 11 });
    }
    api.onResize(draw); draw();
  },
});
