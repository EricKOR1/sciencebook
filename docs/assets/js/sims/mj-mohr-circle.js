/* 수학 도구 9 텐서: 2차원 대칭 텐서의 축 회전(수동 변환)과 모어 원, 주축 */
Sims.register('mj-mohr-circle', {
  title: '축을 돌리면 성분이 어떻게 바뀔까 — 모어 원과 주축',
  caption: '대칭 텐서 T의 성분 T₁₁, T₂₂, T₁₂를 정하고 좌표축을 각 θ만큼 돌린다(수동 변환: T′ = RTRᵀ, R₁₁ = R₂₂ = cos θ, R₁₂ = −R₂₁ = sin θ). ①은 돌린 축에 맞춘 작은 정사각형 요소에 작용하는 법선 성분(바깥쪽이 +)과 전단 성분, ②는 점 (T′₁₁, T′₁₂)가 그리는 모어 원, ③은 단위원 위의 a = ê′₁과 그 상 Ta(크기는 줄여 그림)이다. 전단 성분이 0이 되는 각에서 점은 가로축 위의 주값에 놓이고, a와 Ta가 나란해진다. 대각합과 행렬식은 θ와 무관하다.',
  init: function (api) {
    var st = { a: 30, b: -10, s: 20, th: 0, snap: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.9 : (w < 900 ? 1.0 : 0.42); }, label: '돌린 요소의 변형력, 모어 원, 벡터 a와 Ta' });
    var ctx = cv.ctx;
    var rP = api.readout('T′₁₁, T′₂₂, T′₁₂ ');
    var rL = api.readout('주값과 주축 ');
    var rI = api.readout('불변량 ');
    function fm(v, d) { var x = Math.abs(v) < Math.pow(10, -(d == null ? 1 : d)) / 2 ? 0 : v; return x.toFixed(d == null ? 1 : d).replace('-', '−'); }
    var sl = {};
    [['a', 'T₁₁'], ['b', 'T₂₂'], ['s', 'T₁₂']].forEach(function (k) {
      sl[k[0]] = api.slider({ id: 'mj-mohr-circle-' + k[0], label: k[1], min: -100, max: 100, step: 1, value: st[k[0]],
        format: function (v) { return fm(v, 0); }, onInput: function (v) { st[k[0]] = v; draw(); } });
    });
    var slT = api.slider({ id: 'mj-mohr-circle-th', label: '축 회전각 θ', min: -90, max: 90, step: 0.5, value: st.th,
      format: function (v) { return fm(v, 1) + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    var g = api.group();
    api.button('주축으로 돌리기', function () {
      var P = principal(); var t = st.snap % 2 === 0 ? P.t1 : P.t2; st.snap++;
      slT.set(Math.round(t * 2) / 2);
    }, { primary: true, parent: g });
    var g2 = api.group();
    [['예제 9의 xy 블록 (−40, −20, 10)', [-40, -20, 10]], ['순수 전단 (0, 0, 50)', [0, 0, 50]], ['등방 (−50, −50, 0)', [-50, -50, 0]]].forEach(function (p) {
      api.button(p[0], function () { st.snap = 0; sl.a.set(p[1][0]); sl.b.set(p[1][1]); sl.s.set(p[1][2]); slT.set(0); }, { parent: g2 });
    });

    function rotated(th) {
      var t = th * Math.PI / 180, c2 = Math.cos(2 * t), s2 = Math.sin(2 * t), m = (st.a + st.b) / 2, d = (st.a - st.b) / 2;
      return { p11: m + d * c2 + st.s * s2, p22: m - d * c2 - st.s * s2, p12: -d * s2 + st.s * c2 };
    }
    function principal() {
      var m = (st.a + st.b) / 2, d = (st.a - st.b) / 2, r = Math.hypot(d, st.s);
      var t1 = 0.5 * Math.atan2(2 * st.s, st.a - st.b) * 180 / Math.PI;   // T′₁₁ = m + r 인 각
      var t2 = t1 > 0 ? t1 - 90 : t1 + 90;                                 // T′₁₁ = m − r 인 각
      return { m: m, r: r, t1: t1, t2: t2, l1: m + r, l2: m - r };
    }
    var T;
    function arrow(x1, y1, x2, y2, col, lw) {
      var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
      var ux = (x2 - x1) / L, uy = (y2 - y1) / L, hs = 9 + lw;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * hs * 0.8, y2 - uy * hs * 0.8); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hs - uy * hs * 0.42, y2 - uy * hs + ux * hs * 0.42);
      ctx.lineTo(x2 - ux * hs + uy * hs * 0.42, y2 - uy * hs - ux * hs * 0.42); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    function wrap(s, x, y, maxw, col, size) {
      ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = 'left';
      var words = s.split(' '), line = '', n = 0;
      words.forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (ctx.measureText(t).width > maxw && line) { ctx.fillText(line, x, y + n * 16); n++; line = wd; } else line = t; });
      if (line) ctx.fillText(line, x, y + n * 16);
    }
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var mid = !narrow && w < 900, boxes;
      if (narrow) boxes = [0, 1, 2].map(function (i) { return { x: 0, y: i * h / 3, w: w, h: h / 3 }; });
      else if (mid) boxes = [{ x: 0, y: 0, w: w / 2, h: h / 2 }, { x: w / 2, y: 0, w: w / 2, h: h / 2 }, { x: 0, y: h / 2, w: w / 2, h: h / 2 }];
      else boxes = [0, 1, 2].map(function (i) { return { x: i * w / 3, y: 0, w: w / 3, h: h }; });
      var NH = 56;   // 패널 아래 설명 칸
      var R = rotated(st.th), P = principal(), t = st.th * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
      boxes.forEach(function (b) { ctx.fillStyle = T.figPaper; ctx.fillRect(b.x + 4, b.y + 4, b.w - 8, b.h - 8); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x + 4, b.y + 4, b.w - 8, b.h - 8); });
      var e1 = [c, s], e2 = [-s, c];   // 화면에서는 y가 위로
      // ① 돌린 요소
      var b = boxes[0], cx = b.x + b.w / 2, cy = b.y + (b.h - NH) / 2 + 14, half = Math.min(b.w, b.h - NH) * 0.15, k = Math.min(b.w, b.h - NH) * 0.24 / 100;
      text('① 돌린 축에 맞춘 요소', b.x + 14, b.y + 24, T.figInk, 'left', true);
      function S(p) { return [cx + p[0], cy - p[1]]; }
      ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(cx - half * 2.3, cy); ctx.lineTo(cx + half * 2.3, cy); ctx.moveTo(cx, cy - half * 2.3); ctx.lineTo(cx, cy + half * 2.3); ctx.stroke(); ctx.setLineDash([]);
      var corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (q) { return S([half * (q[0] * e1[0] + q[1] * e2[0]), half * (q[0] * e1[1] + q[1] * e2[1])]); });
      ctx.beginPath(); corners.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
      ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.stroke();
      [[e1, e2, R.p11, 'T′₁₁'], [e2, e1, R.p22, 'T′₂₂']].forEach(function (f, n) {
        [1, -1].forEach(function (sg) {
          var nrm = [sg * f[0][0], sg * f[0][1]], tan = [sg * f[1][0], sg * f[1][1]];
          var mid = [half * nrm[0], half * nrm[1]], L = f[2] * k;
          // 법선 성분: 양수면 바깥쪽(끌어당김)
          var gap = 6, base = [mid[0] + nrm[0] * gap, mid[1] + nrm[1] * gap];
          if (L >= 0) { var A = S(base), B = S([base[0] + nrm[0] * L, base[1] + nrm[1] * L]); arrow(A[0], A[1], B[0], B[1], T.figRed, 2.4); }
          else { var A2 = S([base[0] - nrm[0] * L, base[1] - nrm[1] * L]), B2 = S(base); arrow(A2[0], A2[1], B2[0], B2[1], T.figRed, 2.4); }
          // 전단 성분: 면 1(법선 ±ê′₁)에서는 ±T′₁₂ ê′₂, 면 2에서는 ±T′₁₂ ê′₁
          var sh = R.p12 * k, sbase = [mid[0] - tan[0] * sh / 2, mid[1] - tan[1] * sh / 2], stip = [mid[0] + tan[0] * sh / 2, mid[1] + tan[1] * sh / 2];
          if (n === 1) { sh = R.p12 * k; tan = [sg * f[1][0], sg * f[1][1]]; sbase = [mid[0] - tan[0] * sh / 2, mid[1] - tan[1] * sh / 2]; stip = [mid[0] + tan[0] * sh / 2, mid[1] + tan[1] * sh / 2]; }
          var off = [nrm[0] * -4, nrm[1] * -4];
          var SA = S([sbase[0] + off[0], sbase[1] + off[1]]), SB = S([stip[0] + off[0], stip[1] + off[1]]);
          arrow(SA[0], SA[1], SB[0], SB[1], T.figBlue, 2.2);
        });
      });
      [[e1, 'ê′₁'], [e2, 'ê′₂']].forEach(function (f) { var q = S([f[0][0] * half * 2.15, f[0][1] * half * 2.15]); var o = S([0, 0]); arrow(o[0], o[1], q[0], q[1], T.figInk, 1.3); var q2 = S([f[0][0] * half * 2.45, f[0][1] * half * 2.45]); text(f[1], q2[0], q2[1] + 5, T.figInk, 'center', true); });
      wrap('빨강: 법선 성분 (바깥쪽이 +), 파랑: 전단 성분. 회색 점선은 원래 x, y축', b.x + 14, b.y + b.h - NH + 18, b.w - 28, T.figMuted);
      // ② 모어 원
      b = boxes[1];
      text('② 모어 원', b.x + 14, b.y + 24, T.figInk, 'left', true);
      var ext = Math.max(50, Math.ceil((Math.max(Math.abs(P.m + P.r), Math.abs(P.m - P.r), P.r) + 5) / 50) * 50);
      var mx = b.x + b.w / 2, my = b.y + (b.h - NH) / 2 + 14, ms = Math.min(b.w - 40, b.h - NH - 60) / 2 / ext;
      function M(u, v) { return [mx + u * ms, my - v * ms]; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      var a1 = M(-ext, 0), a2 = M(ext, 0); arrow(a1[0], a1[1], a2[0] + 6, a2[1], T.figInk, 1.1);
      var a3 = M(0, -ext), a4 = M(0, ext); arrow(a3[0], a3[1], a4[0], a4[1] - 6, T.figInk, 1.1);
      text('T′₁₁', a2[0] + 2, a2[1] + 18, T.figInk, 'right', false, 12); text('T′₁₂', a4[0] + 6, a4[1] + 8, T.figInk, 'left', false, 12);
      var C0 = M(P.m, 0);
      ctx.beginPath(); ctx.arc(C0[0], C0[1], P.r * ms, 0, 2 * Math.PI); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.stroke();
      var p1 = M(R.p11, R.p12), p2 = M(R.p22, -R.p12);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); ctx.setLineDash([]);
      var r0 = M(st.a, st.s); ctx.beginPath(); ctx.arc(r0[0], r0[1], 4, 0, 2 * Math.PI); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke();
      [[P.l1, 'λ₁'], [P.l2, 'λ₂']].forEach(function (q, n) { var Q = M(q[0], 0); ctx.beginPath(); ctx.arc(Q[0], Q[1], 5, 0, 2 * Math.PI); ctx.fillStyle = T.figViolet; ctx.fill(); if (P.r > 1) text(q[1], Q[0] + (n ? -6 : 6), Q[1] - 8, T.figViolet, n ? 'right' : 'left', true, 13); });
      ctx.beginPath(); ctx.arc(p1[0], p1[1], 7, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill();
      ctx.beginPath(); ctx.arc(p2[0], p2[1], 5, 0, 2 * Math.PI); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke();
      wrap('빨간 점 (T′₁₁, T′₁₂), 속 빈 점 (T′₂₂, −T′₁₂), 검은 고리는 θ = 0의 점. θ가 늘면 점은 원을 2θ만큼 (시계 방향으로) 돈다. 보라: 주값 λ₁, λ₂', b.x + 14, b.y + b.h - NH + 2, b.w - 28, T.figMuted);
      // ③ a = ê′₁ 과 Ta
      b = boxes[2];
      text('③ a = ê′₁ 과 Ta', b.x + 14, b.y + 24, T.figInk, 'left', true);
      var qx = b.x + b.w / 2, qy = b.y + (b.h - NH) / 2 + 14, ru = Math.min(b.w - 60, b.h - NH - 60) * 0.42, lam = Math.max(Math.abs(P.l1), Math.abs(P.l2), 1);
      ctx.beginPath(); ctx.arc(qx, qy, ru, 0, 2 * Math.PI); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var an = i / 120 * 2 * Math.PI, vx = Math.cos(an), vy = Math.sin(an), X = (st.a * vx + st.s * vy) / lam, Y = (st.s * vx + st.b * vy) / lam; var pp = [qx + X * ru, qy - Y * ru]; if (i) ctx.lineTo(pp[0], pp[1]); else ctx.moveTo(pp[0], pp[1]); }
      ctx.closePath(); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8; ctx.stroke();
      var Ta = [(st.a * c + st.s * s) / lam, (st.s * c + st.b * s) / lam];
      var par = Math.abs(R.p12) < 0.5;
      arrow(qx, qy, qx + Ta[0] * ru, qy - Ta[1] * ru, T.figRed, par ? 3.6 : 2.6);
      arrow(qx, qy, qx + c * ru, qy - s * ru, T.figInk, 2.6);
      text('a', qx + c * (ru + 14), qy - s * (ru + 14) + 5, T.figInk, 'center', true);
      text('Ta', qx + Ta[0] * ru + (Ta[0] >= 0 ? 10 : -10), qy - Ta[1] * ru - 8, T.figRed, Ta[0] >= 0 ? 'left' : 'right', true);
      wrap('Ta와 타원(단위원의 상)은 1/' + fm(lam, 1) + '로 줄여 그림. a·Ta = T′₁₁, ê′₂·Ta = T′₁₂', b.x + 14, b.y + b.h - NH + 2, b.w - 28, T.figMuted);
      if (par) text('a ∥ Ta: a가 주축 (전단 성분 0)', b.x + 14, b.y + 46, T.figViolet, 'left', true, 13);
      if (mid) {   // 남는 칸: 행렬 표
        var bx = w / 2 + 18, by = h / 2 + 34;
        text('T (θ = 0)', bx, by, T.figInk, 'left', true, 14);
        text('[ ' + fm(st.a, 0) + ',  ' + fm(st.s, 0) + ' ]', bx + 8, by + 26, T.figInk, 'left', false, 14);
        text('[ ' + fm(st.s, 0) + ',  ' + fm(st.b, 0) + ' ]', bx + 8, by + 48, T.figInk, 'left', false, 14);
        text('T′ (θ = ' + fm(st.th) + '°)', bx, by + 88, T.figRed, 'left', true, 14);
        text('[ ' + fm(R.p11) + ',  ' + fm(R.p12) + ' ]', bx + 8, by + 114, T.figInk, 'left', false, 14);
        text('[ ' + fm(R.p12) + ',  ' + fm(R.p22) + ' ]', bx + 8, by + 136, T.figInk, 'left', false, 14);
        wrap('T′ = RTRᵀ, R = [[cos θ, sin θ], [−sin θ, cos θ]]', bx, by + 176, w / 2 - 36, T.figMuted, 12);
      }
      // 읽기 값
      rP.set(fm(R.p11) + ', ' + fm(R.p22) + ', ' + fm(R.p12));
      rL.set(P.r < 0.05 ? fm(P.m) + ' (중근, 모든 방향이 주축)' : fm(P.l1) + ' (θ = ' + fm(P.t1) + '°), ' + fm(P.l2) + ' (θ = ' + fm(P.t2) + '°)');
      rI.set('대각합 ' + fm(R.p11 + R.p22) + ', 행렬식 ' + fm(R.p11 * R.p22 - R.p12 * R.p12));
    }
    api.onResize(draw);
    draw();
  },
});
