/* 구조지질학 6: 보는 방향과 전단 감각. 좌표 x = 동, y = 위, z = 남(보는 이 쪽). 전단면은 수평, 선구조는 동서 */
Sims.register('mj-shear-sense-viewer', {
  title: '보는 방향과 전단 감각 — 같은 암석, 뒤집히는 오른쪽과 왼쪽',
  caption: '관찰면과 보는 방향을 바꾸며 아래 면의 S 면과 쇄정의 꼬리를 읽어 보자. XZ 면을 앞(북쪽을 바라봄)과 뒤(남쪽을 바라봄)에서 보면 오른쪽과 왼쪽은 뒤집히지만, 방위로 옮긴 답은 그대로다. YZ 면과 XY 면에서는 비대칭이 사라져 감각을 읽을 수 없다. γ 를 키우면 S 면이 tan 2θ′ = 2/γ 를 따라 눕는다. 전단면이 수평이고 선구조가 동서인 가상의 블록으로, 부피가 그대로인 단순 전단이며 S 면의 가운데가 유한 변형의 장축과 나란하다고 보았다. 꼬리의 길이와 C 면의 간격은 모식적이다.',
  init: function (api) {
    var ID = 'mj-shear-sense-viewer', st = { s: 1, face: 'XZ', back: 0, g: 2 }, X = 1.6, Y = 0.95, Z = 1.1;
    var VIEW = { XZ: ['북쪽을 바라봄', '남쪽을 바라봄'], YZ: ['서쪽을 바라봄', '동쪽을 바라봄'], XY: ['위에서 내려다봄', '아래에서 올려다봄'] };
    var ENDS = { XZ: [['서', '동'], ['동', '서']], YZ: [['남', '북'], ['북', '남']], XY: [['서', '동'], ['동', '서']] };
    var CAM = { XZ: [[-0.42, 0.36], [Math.PI - 0.42, 0.36]], YZ: [[-Math.PI / 2 + 0.42, 0.36], [Math.PI / 2 + 0.42, 0.36]], XY: [[-0.35, 1.1], [-0.35, -1.1]] };

    function theta() { return st.g > 0 ? Math.atan2(2, st.g) / 2 : Math.PI / 4; }
    function path(ctx, P, close) { ctx.beginPath(); P.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); }
    function stroke(ctx, P, col, w, close) { path(ctx, P, close); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
    function fill(ctx, P, col) { path(ctx, P, true); ctx.fillStyle = col; ctx.fill(); }
    function bez(a, b, c, d) { var o = []; for (var i = 0; i <= 16; i++) { var t = i / 16, u = 1 - t; o.push([0, 1].map(function (k) { return u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]; })); } return o; }
    function clast(ctx, m, T, c, r, tail, w) {   // tail: 오른쪽(+u) 꼬리의 다각형. 왼쪽은 mirror 로
      tail.forEach(function (P) { var Q = P.map(function (p) { return m(c[0] + p[0], c[1] + p[1]); }); fill(ctx, Q, T.figSoftGreen); stroke(ctx, Q, T.figGreen, 1.3 * w, true); });
      [[1.16, T.figSoftGreen, T.figGreen, 1.2], [1, T.figSoftAmber, T.figInk, 1.8]].forEach(function (k) { var P = []; for (var i = 0; i < 40; i++) { var a = i / 40 * 2 * Math.PI; P.push(m(c[0] + k[0] * r * Math.cos(a), c[1] + k[0] * r * Math.sin(a))); } fill(ctx, P, k[1]); stroke(ctx, P, k[2], k[3] * w, true); });
    }
    /* m(u, v): 면 위의 물리 좌표 → 화면. XZ 는 (동, 위), YZ 는 (북, 위), XY 는 (동, 북) */
    function face(ctx, m, kind, T, w) {
      var U = kind === 'YZ' ? Z : X, V = kind === 'XY' ? Z : Y, B = [m(-U, -V), m(U, -V), m(U, V), m(-U, V)], i, g = st.g, s = st.s, r = 0.24;
      ctx.save(); fill(ctx, B, kind === 'XZ' ? T.figSoftViolet : kind === 'YZ' ? T.figSoftBlue : T.figPanel); path(ctx, B, true); ctx.clip();
      if (g > 0 && kind === 'XZ') {
        var C = [-Y - 0.317, -0.633, 0, 0.633, Y + 0.317], H = 0.633, th = theta(), n = 26, P = [], x = 0, pc = null;
        for (i = 0; i <= n; i++) { var t = th * (0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(Math.PI * i / n)), 0.7)), c = 1 / Math.tan(t); if (i) x += (c + pc) / 2 * H / n; pc = c; P.push([x, H * i / n]); }
        var half = x / 2, dx = Math.min(0.14 / Math.sin(th), 3);
        for (var k = 0; k < 4; k++) for (var a = -half - X; a <= half + X; a += dx) stroke(ctx, P.map(function (p) { return m(s * (a + p[0] - half), C[k] + p[1]); }), T.figViolet, 1.3 * w);   // s = −1 이면 거울상
        for (i = 1; i < 4; i++) stroke(ctx, [m(-X, C[i]), m(X, C[i])], T.figAccent, 2.6 * w);
      } else if (g > 0) {
        for (i = 0; i < 15; i++) { var v = -V + (i + 0.5) * 2 * V / 15; if (kind === 'YZ') stroke(ctx, [m(-U, v), m(U, v)], T.figViolet, 1.1 * w); else for (var q = -U - (i * 0.37) % 0.7; q < U; q += 0.7) stroke(ctx, [m(q, v), m(q + 0.55, v)], T.figGreen, 1.3 * w); }
      }
      var L = r * (1.25 + 0.42 * Math.min(g, 6)), R = r * 1.16, h = r * 0.8, tl = [];
      if (g > 0) {
        if (kind === 'XZ') {   // σ형: 위쪽이 가는 쪽의 꼬리가 기준선 위
          var A = bez([0, R], [L * 0.34, R], [L * 0.62, h * 1.25], [L, h]).concat(bez([L, h], [L * 0.6, h * 0.62], [R * 1.1, R * 0.4], [R * 0.998, R * 0.07]), [[0, 0]]);
          tl = [A.map(function (p) { return [s * p[0], p[1]]; }), A.map(function (p) { return [-s * p[0], -p[1]]; })];
        } else {
          var l = kind === 'YZ' ? r * 1.9 : L, D = bez([0, R], [l * 0.45, R * 0.95], [l * 0.7, 0.02], [l, 0]).concat(bez([l, 0], [l * 0.7, -0.02], [l * 0.45, -R * 0.95], [0, -R]));
          tl = [D, D.map(function (p) { return [-p[0], p[1]]; })];
        }
      }
      (kind === 'YZ' ? [[-0.45, 0.33], [0.4, -0.3]] : kind === 'XZ' ? [[-0.72, 0.317], [0.72, -0.317]] : [[-0.6, 0.45], [0.6, -0.4]]).forEach(function (c) { clast(ctx, m, T, c, r, tl, w); });
      ctx.restore(); stroke(ctx, B, T.figInk, 1.6 * w, true);
      return B;
    }
    function arrow(ctx, a, b, col, w) { var d = Math.atan2(b[1] - a[1], b[0] - a[0]); stroke(ctx, [a, [b[0] - 8 * Math.cos(d), b[1] - 8 * Math.sin(d)]], col, w); fill(ctx, [b, [b[0] - 13 * Math.cos(d - 0.42), b[1] - 13 * Math.sin(d - 0.42)], [b[0] - 13 * Math.cos(d + 0.42), b[1] - 13 * Math.sin(d + 0.42)]], col); }
    function txt(ctx, T, s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.fillText(s, x, y); }

    var S = api.scene3d({
      yaw: CAM.XZ[0][0], pitch: CAM.XZ[0][1], dist: 11, scale: 0.19, aspect: function (w) { return w < 560 ? 0.72 : 0.42; }, label: '엽리와 선구조, 쇄정이 보이는 압쇄암 블록의 입체 모형',
      overlay: function (ctx, T, S) {
        var cp = Math.cos(S.pitch), e = [-Math.sin(S.yaw) * cp, Math.sin(S.pitch), Math.cos(S.yaw) * cp], w = Math.min(1, S.w / 640);
        function pr(p) { var q = S.project(p); return [q.x, q.y]; }
        function names(back) {   // 뒤쪽 방위 글자는 블록보다 먼저 그려 가려지게 한다
          [[X + 0.42, '동', 0], [-X - 0.42, '서', 0], [Z + 0.5, '남', 2], [-Z - 0.5, '북', 2]].forEach(function (p) {
            var c = [0, -Y - (p[2] ? 0.35 : 0), 0]; c[p[2]] = p[0]; var q = S.project(c); if (q.depth < 0 === back) txt(ctx, T, p[1], q.x, q.y + 5, T.figInk, 'center', true, 14);
          });
        }
        names(true);
        [['XZ', [0, 0, 1], Z, 0], ['XZ', [0, 0, -1], Z, 1], ['YZ', [1, 0, 0], X, 0], ['YZ', [-1, 0, 0], X, 1], ['XY', [0, 1, 0], Y, 0], ['XY', [0, -1, 0], Y, 1]].forEach(function (f) {
          var n = f[1]; if (11 * (e[0] * n[0] + e[1] * n[1] + e[2] * n[2]) <= f[2]) return;
          var B = face(ctx, function (u, v) { return pr(f[0] === 'XZ' ? [u, v, n[2] * Z] : f[0] === 'YZ' ? [n[0] * X, v, -u] : [u, n[1] * Y, -v]); }, f[0], T, w);
          f.B = B; if (f[0] === st.face && f[3] === st.back) S._sel = B;
        });
        if (S._sel) { stroke(ctx, S._sel, T.figRed, 3.4, true); S._sel = null; }
        names(false);
        if (st.g > 0) [1, -1].forEach(function (d) { var y = d * (Y + 0.28), z = d > 0 ? 0 : (e[2] >= 0 ? Z : -Z); arrow(ctx, pr([-d * st.s * 0.75, y, z]), pr([d * st.s * 0.75, y, z]), T.figRed, 3); });
        txt(ctx, T, '굵은 테두리: 고른 면', 8, S.h - 8, T.figMuted, 'left', false, 12);
      },
    });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.8 : 0.46; }, label: '고른 관찰면의 모습' }), ctx = cv.ctx;
    var rA = api.readout('이 면에서 읽히는 감각 '), rB = api.readout('방위로 옮기면 '), rT = api.readout('S 면의 각 θ′ ');

    function toggles(names, get, set) {
      var g = api.group(), b = names.map(function (n, i) { return api.button(n, function () { set(i); sync(); }, { toggle: true, pressed: get() === i, parent: g }); });
      return function () { b.forEach(function (x, i) { x.setAttribute('aria-pressed', get() === i ? 'true' : 'false'); }); return b; };
    }
    var F = ['XZ', 'YZ', 'XY'];
    var t1 = toggles(['위쪽이 동쪽으로', '위쪽이 서쪽으로'], function () { return st.s > 0 ? 0 : 1; }, function (i) { st.s = i ? -1 : 1; });
    var t2 = toggles(['XZ 면', 'YZ 면', 'XY 면'], function () { return F.indexOf(st.face); }, function (i) { st.face = F[i]; look(); });
    var t3 = toggles(VIEW.XZ, function () { return st.back; }, function (i) { st.back = i; look(); });
    api.slider({ id: ID + '-g', label: '전단 변형률 γ', min: 0, max: 10, step: 0.1, value: st.g, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.g = v; sync(); } });
    function look() { var c = CAM[st.face][st.back]; S.yaw = c[0]; S.pitch = c[1]; S.setAutoRotate(false); }
    function sync() { t1(); t2(); t3().forEach(function (b, i) { b.textContent = VIEW[st.face][i]; }); S.redraw(); draw(); }

    function draw() {
      if (!cv.w) return;
      var T = api.tokens(), w = cv.w, h = cv.h, k = st.face, xz = k === 'XZ', U = k === 'YZ' ? Z : X, V = k === 'XY' ? Z : Y, fl = st.back ? -1 : 1;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      var sc = Math.min((w - 84) / (2 * U), (h - 118) / (2 * V)), cx = w / 2, cy = h / 2 + 12;
      txt(ctx, T, k + ' 면, ' + VIEW[k][st.back], 14, 24, T.figInk, 'left', true, 15);
      face(ctx, function (u, v) { return [cx + fl * u * sc, cy - v * sc]; }, k, T, 1);
      txt(ctx, T, ENDS[k][st.back][0], cx - U * sc - 10, cy + 5, T.figInk, 'right', true, 15); txt(ctx, T, ENDS[k][st.back][1], cx + U * sc + 10, cy + 5, T.figInk, 'left', true, 15);
      var th = theta() * 180 / Math.PI, right = st.s * fl > 0, yT = cy - V * sc, yB = cy + V * sc;
      if (st.g > 0 && xz) {
        var d = right ? 1 : -1, a = Math.min(70, w * 0.16); arrow(ctx, [cx - d * a, yT - 16], [cx + d * a, yT - 16], T.figRed, 3); arrow(ctx, [cx + d * a, yB + 16], [cx - d * a, yB + 16], T.figRed, 3);
        txt(ctx, T, 'S 면 ' + (right ? '／ (오른쪽 위로 오름)' : '＼ (왼쪽 위로 오름)') + ', 높은 꼬리는 ' + (right ? '오른쪽' : '왼쪽'), cx, yB + 40, T.figInk, 'center', false, 13);
        // 가운데 켜(0 < y < 0.633)의 한가운데에 θ′ 를 표시
        var l = Math.min(0.95 * sc, 110), o = [cx + fl * 0.76 * sc - d * l / 2, cy - 0.23 * sc], t = theta(); stroke(ctx, [o, [o[0] + d * l, o[1]]], T.figInk, 1.6); stroke(ctx, [o, [o[0] + d * l * Math.cos(t), o[1] - l * Math.sin(t)]], T.figRed, 2.8);
        var A = []; for (var i = 0; i <= 12; i++) A.push([o[0] + d * l * 0.6 * Math.cos(t * i / 12), o[1] - l * 0.6 * Math.sin(t * i / 12)]); stroke(ctx, A, T.figInk, 1.6);
        var lab = 'θ′ ' + th.toFixed(1) + '°', lx = o[0] + d * (l * 0.55), ly = o[1] + 17; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = T.figSoftViolet; ctx.lineJoin = 'round'; ctx.strokeText(lab, lx, ly); txt(ctx, T, lab, lx, ly, T.figInk, 'center', true, 13);
      } else txt(ctx, T, st.g > 0 ? (k === 'YZ' ? '쇄정과 엽리가 좌우 대칭이다' : '선구조의 방향만 보인다') : '변형 전이라 엽리도 꼬리도 없다', cx, yB + 28, T.figInk, 'center', false, 13);
      if (st.g <= 0) { rA.set('없음 (변형 전)'); rB.set('없음'); rT.set('—'); return; }
      rA.set(xz ? (right ? '위쪽이 오른쪽 = 오른쪽 감각' : '위쪽이 왼쪽 = 왼쪽 감각') : '읽을 수 없음 (비대칭이 없다)');
      rB.set(xz ? '위쪽이 ' + (st.s > 0 ? '동쪽' : '서쪽') : '이 면만으로는 정할 수 없음');
      rT.set(th.toFixed(1) + '° (축비 R = ' + Math.pow((st.g + Math.sqrt(st.g * st.g + 4)) / 2, 2).toFixed(st.g < 5 ? 2 : 1) + ')');
    }
    api.onResize(draw); sync();
  },
});
