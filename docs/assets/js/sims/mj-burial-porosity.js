/* 광물·암석학 9: 매몰 깊이에 따른 공극률 변화.
   압밀만: n_c(z) = n0 e^(−cz).   교결: z_c 보다 깊어진 뒤 깊이 1 km 당 r(부피비)씩 공극을 메운다.
   현재 공극률 n(z) = max(0, n_c(z) − r·(z − z_c)).
   몫 나누기(본문 예제와 같은 방법): 고체 부피가 변하지 않으므로 처음 부피 1 이 V = (1 − n0)/(1 − n_c) 로 줄었다.
   압밀 몫 = 1 − V = (n0 − n_c)/(1 − n_c),  교결 몫 = (n_c − n)·V,  남은 공극 = n·V.  세 몫의 합 = n0.
   박편 칸: 고정된 무작위 원 채우기의 반지름을 g 배 해, 칸에서 입자가 덮는 넓이비가 고체 부피비 (1 − n_c),
   교결물까지 덮는 넓이비가 (1 − n) 이 되게 한다. 접촉 이름은 본문의 대략적인 공극률 38·28·18·10 % 를 갈라 정한다. */
Sims.register('mj-burial-porosity', {
  title: '묻히면 공극은 어떻게 줄어드는가 — 압밀과 교결',
  caption: '암석 종류를 고르면 초기 공극률 n₀ 와 감쇠 상수 c 가 함께 바뀐다. 왼쪽 그래프의 파선은 압밀만 적용한 곡선 n = n₀e^(−cz) 이고 실선은 교결까지 더한 곡선이다. 두 곡선의 사이는 그 깊이에서 교결물이 차지한 부피비다(현재 부피 기준). 아래 ‘처음 부피 100 기준’ 칸은 본문의 압밀·교결 몫 나누기 예제와 같은 방법으로, 고체 부피가 변하지 않는다고 보고 처음 공극 n₀ 를 압밀이 없앤 몫·교결물이 채운 몫·남은 공극으로 다시 나눈 값이다(세 몫을 더하면 n₀ 가 된다). 오른쪽 칸은 같은 깊이의 박편 모식으로, 깊이를 끌면 입자가 가까워지며 접촉이 점 접촉 → 긴 접촉 → 오목볼록 접촉 → 봉합 접촉으로 바뀌고 교결이 시작되는 깊이 z_c 를 지나면 틈이 교결물로 메워진다. 접촉 이름은 교결 전 공극률로 가른 어림이고, 이암도 같은 원으로 그린 모식이다. 실제 사암은 입자 크기가 고르지 않고 압력 용해가 자리마다 다르게 일어난다. 교결을 깊이에 비례하는 일정한 속도로 둔 것도 어림이다 — 실제로는 온도와 유체의 흐름에 따라 들쭉날쭉하다.',
  init: function (api) {
    var ROCK = { sand: { n0: 0.49, c: 0.27, nm: '사암' }, mud: { n0: 0.63, c: 0.51, nm: '이암' }, carb: { n0: 0.70, c: 0.52, nm: '탄산염 이암' } };
    var s = { rock: 'sand', n0: 0.49, c: 0.27, zc: 2.0, rate: 1.5, z: 3.0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.56; }, label: '공극률–깊이 곡선과 같은 깊이의 박편 모식' });
    var ctx = cv.ctx;
    var rNow = api.readout('현재 공극률 '), rPre = api.readout('교결 전 공극률 ');
    var rSplit = api.readout('처음 부피 100 기준 '), rCon = api.readout('입자 접촉 ');

    var g0 = api.group();
    var bts = {};
    Object.keys(ROCK).forEach(function (k) {
      bts[k] = api.button(ROCK[k].nm, function () { s.rock = k; slN.set(ROCK[k].n0); slC.set(ROCK[k].c); }, { toggle: true, pressed: k === 'sand', parent: g0 });
    });
    var slZ = api.slider({ id: 'mj-burial-porosity-z', label: '현재 깊이 z', min: 0, max: 6, step: 0.1, value: s.z,
      format: function (v) { return v.toFixed(1) + ' km'; }, onInput: function (v) { s.z = v; update(); } });
    var slN = api.slider({ id: 'mj-burial-porosity-n0', label: '초기 공극률 n₀', min: 0.30, max: 0.70, step: 0.01, value: s.n0,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { s.n0 = v; update(); } });
    var slC = api.slider({ id: 'mj-burial-porosity-c', label: '압밀 감쇠 상수 c', min: 0.1, max: 0.8, step: 0.01, value: s.c,
      format: function (v) { return v.toFixed(2) + ' /km'; }, onInput: function (v) { s.c = v; update(); } });
    var slZc = api.slider({ id: 'mj-burial-porosity-zc', label: '교결이 시작되는 깊이 z_c', min: 1, max: 5, step: 0.1, value: s.zc,
      format: function (v) { return v.toFixed(1) + ' km'; }, onInput: function (v) { s.zc = v; update(); } });
    var slR = api.slider({ id: 'mj-burial-porosity-rate', label: '교결 속도', min: 0, max: 4, step: 0.1, value: s.rate,
      format: function (v) { return v.toFixed(1) + ' %/km'; }, onInput: function (v) { s.rate = v; update(); } });

    function nComp(z) { return s.n0 * Math.exp(-s.c * z); }
    function cem(z) { return z <= s.zc ? 0 : Math.min(s.rate / 100 * (z - s.zc), nComp(z)); }
    function nNow(z) { return Math.max(0, nComp(z) - cem(z)); }

    function pct(v) { return (v * 100).toFixed(1) + ' %'; }
    // 접촉 이름은 본문 ⑨의 대략적인 공극률(38·28·18·10 %)을 가른 값으로 정한다.
    function contact(n) { return n >= 0.34 ? '점 접촉' : (n >= 0.23 ? '긴 접촉' : (n >= 0.14 ? '오목볼록 접촉' : '봉합 접촉')); }


    function update() {
      Object.keys(bts).forEach(function (k) { bts[k].setAttribute('aria-pressed', String(k === s.rock)); });
      var nc = nComp(s.z), nn = nNow(s.z);
      rNow.set(pct(nn) + ' (깊이 ' + s.z.toFixed(1) + ' km)');
      rPre.set(pct(nc));
      var V = (1 - s.n0) / (1 - nc);   // 처음 부피 1 이 압밀로 줄어든 현재 부피
      function p1(v) { return (v * 100).toFixed(1); }
      rSplit.set('압밀 ' + p1(1 - V) + ' · 교결 ' + p1((nc - nn) * V) + ' · 남은 공극 ' + p1(nn * V));
      rCon.set(contact(nc) + ' — 고체 부피비 ' + pct(1 - nc));
      draw();
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 0, y: 0, w: w, h: h * 0.52 }, b: { x: 0, y: h * 0.54, w: w, h: h * 0.46 } };
      return { a: { x: 0, y: 0, w: w * 0.52, h: h }, b: { x: w * 0.54, y: 0, w: w * 0.46, h: h } };
    }
    function draw() { var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h); var L = layout(); graph(T, L.a); thin(T, L.b); }

    function graph(T, r) {
      var Lx = r.x + 46, R = r.x + r.w - 14, Tp = r.y + 30, B = r.y + r.h - 36;
      var sx = function (n) { return Lx + n / 0.7 * (R - Lx); };
      var sy = function (z) { return Tp + z / 6 * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      for (var i = 0; i <= 7; i++) { var n = i * 0.1; ctx.beginPath(); ctx.moveTo(sx(n), Tp); ctx.lineTo(sx(n), B); ctx.stroke(); if (i % 2 === 0) ctx.fillText(n.toFixed(1), sx(n), Tp - 6); }
      ctx.textAlign = 'right';
      for (var z = 0; z <= 6; z++) { ctx.beginPath(); ctx.moveTo(Lx, sy(z)); ctx.lineTo(R, sy(z)); ctx.stroke(); ctx.fillText(String(z), Lx - 5, sy(z) + 4); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4; ctx.strokeRect(Lx, Tp, R - Lx, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('공극률 n', (Lx + R) / 2, Tp - 20);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('깊이 z (km) — 아래로 깊어진다', 0, 0); ctx.restore();
      function curve(f, col, lw, dash) {
        ctx.beginPath();
        for (var k = 0; k <= 240; k++) { var zz = k / 40, xx = sx(Math.max(0, f(zz))), yy = sy(zz); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
      }
      // 두 곡선 사이 = 교결이 가져간 몫
      ctx.beginPath();
      for (var k = 0; k <= 240; k++) { var zz = k / 40; if (k) ctx.lineTo(sx(nComp(zz)), sy(zz)); else ctx.moveTo(sx(nComp(zz)), sy(zz)); }
      for (var k2 = 240; k2 >= 0; k2--) { var z2 = k2 / 40; ctx.lineTo(sx(nNow(z2)), sy(z2)); }
      ctx.closePath(); ctx.fillStyle = T.figSoftAmber; ctx.fill();
      curve(nComp, T.figMuted, 2, [6, 4]);
      curve(nNow, T.figAccent, 3);
      if (s.zc <= 6) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(Lx, sy(s.zc)); ctx.lineTo(R, sy(s.zc)); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = T.figAmber; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('z_c', R - 4, sy(s.zc) - 4); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(Lx, sy(s.z)); ctx.lineTo(R, sy(s.z)); ctx.stroke();
      [[nComp(s.z), T.figMuted], [nNow(s.z), T.figAccent]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(sx(p[0]), sy(s.z), 5.5, 0, Math.PI * 2); ctx.fillStyle = p[1]; ctx.fill();
        ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2; ctx.stroke();
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figPanel;
      ctx.globalAlpha = 0.85; ctx.fillRect(R - 112, B - 40, 108, 34); ctx.globalAlpha = 1;
      [[T.figMuted, '압밀만', [6, 4]], [T.figAccent, '압밀 + 교결', null]].forEach(function (e, i) {
        ctx.strokeStyle = e[0]; ctx.lineWidth = 2.4; ctx.setLineDash(e[2] || []); ctx.beginPath(); ctx.moveTo(R - 106, B - 28 + i * 15); ctx.lineTo(R - 84, B - 28 + i * 15); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(e[1], R - 78, B - 24 + i * 15);
      });
    }

    // ── 박편 칸 ──
    // 고정된 무작위 원 채우기(한 번만 만든다). 반지름을 g 배 하면 서로 파고들고,
    // 겹친 두 원은 거듭제곱 축(radical line)에서 잘라 나누어 그린다.
    // 칸 안에서 입자가 덮는 넓이가 고체 부피비 (1 − n_c) 가 되도록 g 를 고른다.
    var PACK = (function () {
      var seed = 20240917, rnd = function () { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
      var out = [], tries = 0;
      while (out.length < 40 && tries < 9000) {
        tries++;
        var r0 = 0.052 + rnd() * 0.030, x = -0.06 + rnd() * 1.12, y = -0.06 + rnd() * 1.12, ok = true;
        for (var i = 0; i < out.length; i++) {
          var o = out[i];
          if (Math.hypot(x - o.x, y - o.y) < r0 + o.r) { ok = false; break; }
        }
        if (ok) out.push({ x: x, y: y, r: r0, p: out.length % 2 === 0 });
      }
      var pairs = [];
      for (var a = 0; a < out.length; a++) for (var b = a + 1; b < out.length; b++) {
        var dd = Math.hypot(out[a].x - out[b].x, out[a].y - out[b].y);
        if (dd < (out[a].r + out[b].r) * 2.6) pairs.push({ a: a, b: b, d: dd });
      }
      return { g: out, pairs: pairs };
    })();
    // 반지름을 g 배 했을 때 칸 안에서 입자가 덮는 넓이의 비를 미리 재어 둔다(70×70 격자).
    // 거듭제곱 축에서 잘라 나누므로 그려지는 입자들의 합집합이 곧 이 넓이다.
    var CAL = (function () {
      var G = PACK.g, M = 70, tab = [];
      for (var k = 0; k <= 40; k++) {
        var g = 0.45 + k * 0.055, hit = 0;
        for (var iy = 0; iy < M; iy++) {
          var yy = (iy + 0.5) / M;
          for (var ix = 0; ix < M; ix++) {
            var xx = (ix + 0.5) / M;
            for (var m = 0; m < G.length; m++) {
              var rr = G[m].r * g;
              var dx = xx - G[m].x, dy = yy - G[m].y;
              if (dx * dx + dy * dy <= rr * rr) { hit++; break; }
            }
          }
        }
        tab.push([g, hit / (M * M)]);
      }
      return tab;
    })();
    function solveG(target) {
      for (var i = 1; i < CAL.length; i++) {
        if (CAL[i][1] >= target) {
          var p0 = CAL[i - 1], p1 = CAL[i];
          var t = (target - p0[1]) / Math.max(1e-6, p1[1] - p0[1]);
          return p0[0] + t * (p1[0] - p0[0]);
        }
      }
      return CAL[CAL.length - 1][0];
    }

    function thin(T, r) {
      var pad = 12, x0 = r.x + pad, y0 = r.y + 30, w = r.w - pad * 2, h = r.h - 70;
      var sz = Math.min(w, h);
      x0 += (w - sz) / 2; w = sz; h = sz;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, y0, w, h);
      var nc = nComp(s.z), cemF = cem(s.z), kind = contact(nc);
      var gSol = solveG(Math.max(0.05, Math.min(0.995, 1 - nc)));
      var gAll = solveG(Math.max(0.05, Math.min(0.998, 1 - nc + cemF)));
      function shape(i, g, wig) {
        var G = PACK.g[i], cx = x0 + G.x * w, cy = y0 + G.y * h, R = G.r * g * w;
        ctx.beginPath();
        var N = 120, k;
        for (k = 0; k <= N; k++) {
          var th = 2 * Math.PI * k / N, rad = R, m;
          for (m = 0; m < PACK.pairs.length; m++) {
            var pr = PACK.pairs[m], j = pr.a === i ? pr.b : (pr.b === i ? pr.a : -1);
            if (j < 0) continue;
            var O = PACK.g[j], Rj = O.r * g * w, dd = pr.d * w;
            if (dd >= R + Rj) continue;
            var na = Math.atan2(O.y - G.y, O.x - G.x);
            var dth = Math.atan2(Math.sin(th - na), Math.cos(th - na));
            if (Math.abs(dth) >= Math.PI / 2) continue;
            var lim;
            if (kind === '오목볼록 접촉' && G.p && !O.p) continue;
            if (kind === '오목볼록 접촉' && !G.p && O.p) {
              var cp = Math.cos(dth), disc = dd * dd * cp * cp - (dd * dd - Rj * Rj);
              lim = disc > 0 ? dd * cp - Math.sqrt(disc) : R;
            } else {
              lim = (dd * dd + R * R - Rj * Rj) / (2 * dd) / Math.cos(dth);
              if (wig && lim < R) lim += R * 0.06 * Math.sin(15 * dth);
            }
            if (lim < rad) rad = Math.max(R * 0.25, lim);
          }
          var px = cx + rad * Math.cos(th), py = cy + rad * Math.sin(th);
          if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        }
        ctx.closePath();
      }
      var i;
      if (cemF > 0.002) {
        for (i = 0; i < PACK.g.length; i++) { shape(i, gAll, false); ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.stroke(); }
      }
      for (i = 0; i < PACK.g.length; i++) {
        shape(i, gSol, kind === '봉합 접촉');
        ctx.fillStyle = T.figSoftGreen; ctx.fill();
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4; ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('깊이 ' + s.z.toFixed(1) + ' km 의 박편 — ' + kind, x0 + w / 2, y0 - 10);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = x0, ly = y0 + h + 16;
      [[T.figSoftGreen, T.figGreen, '입자'], [T.figSoftAmber, T.figAmber, '교결물'], [T.figSoftBlue, T.figAccent, '공극']].forEach(function (e, i2) {
        ctx.fillStyle = e[0]; ctx.fillRect(lx + i2 * 66, ly - 9, 13, 11);
        ctx.strokeStyle = e[1]; ctx.lineWidth = 1.2; ctx.strokeRect(lx + i2 * 66, ly - 9, 13, 11);
        ctx.fillStyle = T.figInk; ctx.fillText(e[2], lx + i2 * 66 + 18, ly);
      });
    }

    api.onResize(draw); api.onTheme(draw); update();
  }
});
