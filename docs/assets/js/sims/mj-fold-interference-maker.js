/* 구조지질학 4: 겹친 습곡. F1: s = a − A₁cos(2πn/L₁) (수동 흐름), F2: z' = z − A₂cos(2πw/L₂) (연직 움직임) */
Sims.register('mj-fold-interference-maker', {
  title: '간섭 무늬 만들기 — 두 번 접힌 층을 잘라 보기',
  caption: '먼저 단추로 세 유형을 불러오고, F1 축면의 경사와 두 힌지선 사이의 각을 바꾸어 보자. 축면을 세우면 1형, 힌지선을 크게 어긋나게 둔 채 축면을 눕히면 2형, 눕힌 채 힌지선을 나란히 하면 3형이 된다. 3형을 수평면, 곧 힌지선에 나란한 면으로 자르면 줄무늬만 남는다. 두 습곡 모두 층이 무늬일 뿐인 수동 흐름이고, F2 는 연직으로만 움직이며, 두 힌지선은 F2 가 오기 전에 수평이라고 둔 모형이다. 유형의 경계 각(축면 50°·70°, 힌지선 20°·60°)은 이 화면에서 정한 어림값이다.',
  init: function (api) {
    var ID = 'mj-fold-interference-maker', st = { d: 45, t: 90, A1: 1, L1: 1, A2: 0.5, L2: 2, z: 0, sec: 0 }, D = Math.PI / 180;
    var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.5 : 0.62; }, label: '층의 띠무늬와 두 습곡의 축적' }), ctx = cv.ctx, T, off = document.createElement('canvas');
    var rT = api.readout('유형 '), rA = api.readout('F1 축면 '), rS = api.readout('자른 면 ');
    function fm(v, d) { var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
    var g1 = api.group(), busy = false, S = {};
    function preset(o) { return function () { busy = true; Object.keys(o).forEach(function (k) { if (k === 'sec') st.sec = o[k]; else S[k].set(o[k]); }); busy = false; sync(); draw(); }; }
    [['1형', { d: 90, t: 90, A1: 0.5, L1: 2, A2: 0.5, L2: 2, z: 0, sec: 0 }], ['2형', { d: 45, t: 90, A1: 1, L1: 1, A2: 0.5, L2: 2, z: 0, sec: 0 }], ['3형', { d: 0, t: 0, A1: 1, L1: 1.5, A2: 0.5, L2: 2, z: 0, sec: 1 }], ['3형을 수평면으로', { d: 0, t: 0, A1: 1, L1: 1.5, A2: 0.5, L2: 2, z: 0, sec: 0 }]].forEach(function (p) { api.button(p[0], preset(p[1]), { parent: g1 }); });
    var g2 = api.group(), sb = ['수평면으로 자르기', '연직면으로 자르기'].map(function (n, i) { return api.button(n, function () { st.sec = i; sync(); draw(); }, { toggle: true, pressed: i === 0, parent: g2 }); });
    function sync() { sb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.sec ? 'true' : 'false'); }); }
    [['d', 'F1 축면의 경사', 0, 90, 1, function (v) { return v + '°'; }], ['t', '두 힌지선 사이의 각', 0, 90, 1, function (v) { return v + '°'; }], ['A1', 'F1 진폭', 0, 1.5, 0.05], ['L1', 'F1 파장', 0.8, 3, 0.1], ['A2', 'F2 진폭', 0, 1, 0.05], ['L2', 'F2 파장', 1, 4, 0.1], ['z', '수평면의 높이', -1, 1, 0.05]].forEach(function (c) {
      S[c[0]] = api.slider({ id: ID + '-' + c[0], label: c[1], min: c[2], max: c[3], step: c[4], value: st[c[0]], format: c[5] || function (v) { return fm(v, 2); }, onInput: function (v) { st[c[0]] = v; if (!busy) draw(); } });
    });
    function calc(x, y, z) {   // → [s, n]. F1 축면은 y 방향 주향, x 가 커지는 쪽으로 기운다
      var w = x * Math.cos(st.t * D) + y * Math.sin(st.t * D), zp = z - st.A2 * Math.cos(2 * Math.PI * w / st.L2), sd = Math.sin(st.d * D), cd = Math.cos(st.d * D), n = zp * cd + x * sd;
      return [zp * sd - x * cd - st.A1 * Math.cos(2 * Math.PI * n / st.L1), n];
    }
    function type() {
      if (st.A1 < 0.05 || st.A2 < 0.05) return ['습곡이 하나뿐', '간섭 없음'];
      var par = st.t <= 20, cro = st.t >= 60, keep = st.d >= 70, bend = st.d <= 50;
      if (keep && par) return ['0형', '무늬 없음 — 습곡이 커지거나 상쇄된 듯 보인다']; if (keep && cro) return ['1형 (돔–분지)', st.sec ? '닫힌 고리는 수평면으로 자르면 보인다' : '닫힌 고리'];
      if (bend && cro) return ['2형 (버섯–초승달)', st.sec ? '초승달·버섯은 수평면으로 자르면 보인다' : '휜 축적을 따라 초승달·버섯']; if (bend && par) return ['3형 (갈고리)', st.sec ? '갈고리, 닫힌 고리 없음' : st.t < 1 ? '힌지선에 나란한 면이라 줄무늬만' : '두 힌지선에 나란한 면이라 거의 줄무늬'];
      return ['중간', (keep || bend ? '두 힌지선의 각이' : '축면의 경사가') + ' 유형 사이에 있다'];
    }
    function rgb(c) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(c.trim()); return m ? [1, 2, 3].map(function (i) { return parseInt(m[i], 16); }) : [120, 150, 160]; }
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }
    function ln(x1, y1, x2, y2, col, w, dash) { ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); }
    function draw() {
      if (!cv.w) return; T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 620, B = nar ? Math.min(w - 28, h - 200) : h - 56, bx = nar ? (w - B) / 2 : 18, by = 32, N = Math.round(B * Math.min(2, window.devicePixelRatio || 1)), i, j;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(4, 4, w - 8, h - 8);
      txt(st.sec ? 'F1 힌지선에 수직인 연직면 (y = 0)' : '수평면 z = ' + fm(st.z, 2) + ' 을 위에서', bx, 22, T.figInk, 'left', true, 13.5);
      if (off.width !== N) { off.width = off.height = N; }
      var oc = off.getContext('2d'), im = oc.createImageData(N, N), a = rgb(T.figTeal), b = rgb(T.figPanel), r = rgb(T.figRed), q0 = new Float32Array((N + 1) * (N + 1)), bs = new Float32Array(N * N), L = 4 / N;
      for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) { var X = -2 + i * L, Y = 2 - j * L, c = st.sec ? calc(X, 0, Y) : calc(X, Y, st.z); q0[j * (N + 1) + i] = c[1] / (st.L1 / 2); if (i < N && j < N) bs[j * N + i] = c[0]; }
      var lw = 1.25 * N / B, dh = 0.4;
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var s = bs[j * N + i], f = Math.floor(s / dh), col = ((f % 2) + 2) % 2 ? b : a, p = j * (N + 1) + i, q = q0[p], gx = q0[p + 1] - q, gy = q0[p + N + 1] - q, gr = Math.hypot(gx, gy), al = 0.62;
        var o = 4 * (j * N + i), R = b[0] + (col[0] - b[0]) * al, G = b[1] + (col[1] - b[1]) * al, U = b[2] + (col[2] - b[2]) * al;
        if (st.A1 >= 0.05 && gr > 1e-5) { var dd = Math.abs(q - Math.round(q)) / gr, k = Math.max(0, Math.min(1, lw + 0.5 - dd)); if (k > 0 && gr < 0.25) { R += (r[0] - R) * k; G += (r[1] - G) * k; U += (r[2] - U) * k; } }
        im.data[o] = R; im.data[o + 1] = G; im.data[o + 2] = U; im.data[o + 3] = 255;
      }
      oc.putImageData(im, 0, 0); ctx.drawImage(off, bx, by, B, B);
      // F2 축적: w = m L2/2
      ctx.save(); ctx.beginPath(); ctx.rect(bx, by, B, B); ctx.clip(); var ct = Math.cos(st.t * D), sn = Math.sin(st.t * D), P = function (x, y) { return [bx + (x + 2) * B / 4, by + (2 - y) * B / 4]; };
      if (st.A2 >= 0.05) for (var m = -12; m <= 12; m++) { var c0 = m * st.L2 / 2, u, v; if (st.sec) { if (ct < 0.02) continue; u = P(c0 / ct, -2); v = P(c0 / ct, 2); } else { u = P(c0 * ct - 6 * sn, c0 * sn + 6 * ct); v = P(c0 * ct + 6 * sn, c0 * sn - 6 * ct); } ln(u[0], u[1], v[0], v[1], T.figViolet, 2.2, [9, 5]); }
      ctx.restore(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(bx, by, B, B);
      txt('x →', bx, by + B + 16, T.figMuted, 'left', false, 12); txt(st.sec ? '세로: z (위)' : '세로: y', bx + B, by + B + 16, T.figMuted, 'right', false, 12);
      // 안내
      var ty = type(), lx = nar ? bx : bx + B + 24, y0 = nar ? by + B + 42 : 52, bent = st.A1 >= 0.05 && st.A2 >= 0.05 && st.d < 88;
      txt(ty[0], lx, y0, T.figInk, 'left', true, 17); txt(ty[1], lx, y0 + 21, T.figMuted, 'left', false, 12.5);
      ln(lx, y0 + 44, lx + 34, y0 + 44, T.figRed, 2.6); txt('F1 축적', lx + 42, y0 + 48, T.figInk, 'left', false, 13); var o2 = nar ? 120 : 0, y2 = nar ? 0 : 24; ln(lx + o2, y0 + 44 + y2, lx + o2 + 34, y0 + 44 + y2, T.figViolet, 2.4, [9, 5]); txt('F2 축적', lx + o2 + 42, y0 + 48 + y2, T.figInk, 'left', false, 13);
      var kx = nar ? lx + B - 44 : lx + 52, ky = nar ? y0 + 52 : y0 + 158, kr = nar ? 34 : 44;   // 힌지선의 방향판(위에서 본 것)
      ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 7); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke(); ln(kx, ky - kr, kx, ky + kr, T.figRed, 2.6); ln(kx + sn * kr, ky + ct * kr, kx - sn * kr, ky - ct * kr, T.figViolet, 2.6, [9, 5]);
      if (nar) txt('오른쪽 원: 위에서 본 두 힌지선', lx, y0 + 72, T.figMuted, 'left', false, 12); else txt('위에서 본 두 힌지선의 방향', lx, ky + kr + 20, T.figMuted, 'left', false, 12.5);
      var yy = nar ? y0 + 92 : ky + kr + 48; txt(bent ? (st.sec && st.t >= 88 ? 'F1 축면의 휨은 이 면에 나타나지 않는다' : st.d >= 70 ? 'F1 축면이 조금 휘었다' : 'F1 축면이 휘었다 → F1 이 먼저') : st.d >= 88 ? 'F1 축면이 곧다' : '', lx, yy, T.figInk, 'left', true, 13);
      if (!nar) { txt(st.d === 0 ? 'F2 가 오기 전 F1 축면은 수평' : st.d === 90 ? 'F1 축면은 연직' : 'F1 축면은 x 가 커지는 쪽으로 ' + st.d + '° 기운다', lx, yy + 22, T.figMuted, 'left', false, 12.5); }
      rT.set(ty[0]); rA.set(st.A1 < 0.05 ? '없음' : bent ? (st.d >= 70 ? '조금 휨' : '휨') : '곧음'); rS.set(st.sec ? 'F1 힌지선에 수직인 연직면' : '수평면(두 힌지선에 나란함)');
    }
    api.onResize(draw); draw();
  },
});
