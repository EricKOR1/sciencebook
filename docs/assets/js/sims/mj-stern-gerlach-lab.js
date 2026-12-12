/* 양자역학 7 스핀과 각운동량의 덧셈: 연속 슈테른–게를라흐 장치 실험실 (2D) — 분석기 1~4개, 출구 막기/다시 합치기, 경로 기록, 원자 1개·1000개, cos²(Θ/2) 와 N 단계 뒤집기 그래프 */
Sims.register('mj-stern-gerlach-lab', {
  title: '연속 슈테른–게를라흐 장치 실험실',
  caption: '왼쪽에서 |↑⟩ 원자(앞의 z 분석기 위 통로를 지난 원자)가 들어와 분석기를 차례로 지난다. 분석기 i 는 블로흐 구의 방향 n̂ᵢ (θ, φ) 로 스핀을 재며, 상자 안의 작은 화살표가 n̂ᵢ 이다. 마지막이 아닌 분석기는 \'+ 만 통과\', \'− 만 통과\'(다른 통로는 막아 원자를 버림), \'두 통로 다시 합침\'(거꾸로 된 자석으로 정확히 되돌림) 가운데 하나를 고르고, 마지막 분석기의 두 출구에는 계수기가 있다. 각 분석기 뒤의 작은 블로흐 구는 거기까지 살아남은 원자들의 상태(블로흐 벡터)이다: 다시 합치면 들어온 화살표가 그대로 되살아나고, \'경로 기록 장치\'를 켜면 어느 통로를 지났는지 기록이 남아 화살표가 n̂ 방향 성분만 남은 짧은 화살표(섞인 상태)가 된다. 계수기의 이론값은 밀도 행렬로 계산한 cos²(Θ/2) 의 곱이고, 센 비율은 원자 하나하나를 보른 규칙으로 무작위로 보내 센 것이다. 아래 왼쪽 그래프는 분석기가 들어오는 스핀과 각 Θ 를 이룰 때 + 로 나올 확률 cos²(Θ/2) 를 편광 필터의 cos²Θ 와 견주고, 오른쪽은 N 단계 뒤집기에서 끝까지 남는 비율 [cos²(π/2N)]^N 이다. 분석기, 되돌림 장치, 기록 장치는 모두 이상적이라고 가정했다. 그림을 눌러 분석기를 고를 수도 있다.',
  init: function (api) {
    var D2R = Math.PI / 180, TAU = 2 * Math.PI;
    var A = [{ th: 90, ph: 0, mode: 'p' }, { th: 0, ph: 0, mode: 'p' }, { th: 0, ph: 0, mode: 'p' }, { th: 0, ph: 0, mode: 'p' }];
    var st = { K: 2, sel: 0, rec: false, cnt: null, anim: null, flipN: 0 };
    function nvec(a) { var t = a.th * D2R, p = a.ph * D2R; return [Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function scl(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    // ── 이론: 블로흐 벡터 r (|r| ≤ 1) 와 살아남은 비율 w 를 분석기마다 넘긴다(밀도 행렬과 같다)
    function theory() {
      var r = [0, 0, 1], w = 1, out = { rIn: [], rOut: [], wOut: [], abs: [] };
      for (var i = 0; i < st.K; i++) {
        var n = nvec(A[i]), pp = (1 + dot(r, n)) / 2;
        out.rIn.push(r);
        if (i === st.K - 1) { out.plus = w * pp; out.minus = w * (1 - pp); break; }
        var m = A[i].mode;
        if (m === 'p') { out.abs.push(w * (1 - pp)); w *= pp; r = n; }
        else if (m === 'm') { out.abs.push(w * pp); w *= 1 - pp; r = scl(n, -1); }
        else { out.abs.push(0); if (st.rec) r = scl(n, dot(r, n)); }
        out.rOut.push(r); out.wOut.push(w);
      }
      return out;
    }
    // ── 원자 하나: 순수 상태 s 를 들고 다니며 보른 규칙으로 고른다. 경로를 기록하면 그 통로의 상태가 된다
    function oneAtom() {
      var s = [0, 0, 1], route = [];
      for (var i = 0; i < st.K; i++) {
        var n = nvec(A[i]), up = Math.random() < (1 + dot(s, n)) / 2, m = A[i].mode;
        if (i === st.K - 1) { route.push(up ? -1 : 1); return { route: route, end: up ? 'plus' : 'minus' }; }
        if (m === 'r' && !st.rec) { route.push(0); continue; }          // 기록 없이 다시 합침: 상태 그대로
        route.push(up ? -1 : 1);                                         // 화면에서 + 통로는 v < 0 쪽
        if ((m === 'p' && !up) || (m === 'm' && up)) return { route: route, end: 'abs', at: i };
        s = up ? n : scl(n, -1);
      }
    }
    function clearCounts() { st.cnt = { sent: 0, plus: 0, minus: 0, abs: [0, 0, 0, 0] }; st.anim = null; }
    function tally(a) {
      st.cnt.sent++;
      if (a.end === 'abs') st.cnt.abs[a.at]++; else st.cnt[a.end]++;
    }
    clearCounts();

    // ── 화면 배치: 데스크톱은 가로, 좁은 화면은 세로로 흐른다. u = 빔 방향, v = 가로지르는 방향
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.42; }, label: '분석기를 줄지어 놓은 연속 슈테른–게를라흐 장치와 계수기' });
    var ctx = cv.ctx, G = null;
    function layout() {
      var w = cv.w, h = cv.h, hor = w >= 560, L = hor ? w : h;
      var g = { hor: hor, c: hor ? h * 0.5 : w / 2 };
      g.src0 = 10; g.src1 = hor ? 64 : 44;
      g.cnt0 = L - (hor ? 140 : 88);
      g.SL = (g.cnt0 - g.src1 - 6) / st.K;
      g.g0 = 14; g.BA = hor ? 46 : 36; g.BX = hor ? 42 : 76;
      g.d = hor ? 20 : 26; g.D = hor ? 62 : 72;
      g.slot = [];
      for (var i = 0; i < st.K; i++) {
        var U = g.src1 + 6 + i * g.SL, b0 = U + g.g0, bE = b0 + g.BA, Bn = U + g.SL + g.g0, rest = Bn - bE;
        var R = Math.min(0.3 * rest, 30);
        g.slot.push({ U: U, b0: b0, bE: bE, Bn: Bn, R1: R, R2: R, blk: bE + R + (rest - 2 * R) * 0.22, blo: bE + R + (rest - 2 * R) * 0.66 });
      }
      return g;
    }
    function P(u, v) { return G.hor ? [u, G.c + v] : [G.c + v, u]; }
    function ramp(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function vOf(i, u, b) {   // 슬롯 i 안, 통로 b(±1) 의 가로 위치
      var s = G.slot[i];
      if (i === st.K - 1) return b * G.D * ramp((u - s.bE) / (G.cnt0 - 4 - s.bE));
      return b * G.d * (ramp((u - s.bE) / s.R1) - ramp((u - (s.Bn - s.R2)) / s.R2));
    }
    function line(pts, col, wd, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
      pts.forEach(function (p, k) { var q = P(p[0], p[1]); if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      ctx.stroke(); ctx.setLineDash([]);
    }
    function branch(i, b, u1) { var s = G.slot[i], pts = []; for (var k = 0; k <= 40; k++) { var u = s.bE + (u1 - s.bE) * k / 40; pts.push([u, vOf(i, u, b)]); } return pts; }
    // side: 가로지르는 방향으로 글자를 어느 쪽에 둘지(−1, 0, +1)
    function text(u, v, str, side, T, o) {
      o = o || {}; var q = P(u, v);
      ctx.fillStyle = o.color || T.figInk; ctx.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px ' + T.fontBody;
      if (G.hor) { ctx.textAlign = o.align || 'center'; ctx.textBaseline = side < 0 ? 'bottom' : side > 0 ? 'top' : 'middle'; }
      else { ctx.textAlign = side < 0 ? 'right' : side > 0 ? 'left' : 'center'; ctx.textBaseline = 'middle'; }
      ctx.fillText(str, q[0], q[1]);
    }
    function rect(u, v, du, dv, fill, stroke, wd, dash) {   // (u, v) 중심, 빔 방향 길이 du, 가로 길이 dv
      var q = P(u, v), W = G.hor ? du : dv, H = G.hor ? dv : du;
      ctx.setLineDash(dash || []);
      if (fill) { ctx.fillStyle = fill; ctx.fillRect(q[0] - W / 2, q[1] - H / 2, W, H); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = wd || 1.2; ctx.strokeRect(q[0] - W / 2, q[1] - H / 2, W, H); }
      ctx.setLineDash([]);
    }
    // 작은 블로흐 구: x 가 왼쪽 아래로 오도록 비스듬히 본 정사영
    var AZ = 30 * D2R, EL = 20 * D2R;
    function pj(r) { return [-Math.sin(AZ) * r[0] + Math.cos(AZ) * r[1], -(-Math.sin(EL) * Math.cos(AZ) * r[0] - Math.sin(EL) * Math.sin(AZ) * r[1] + Math.cos(EL) * r[2])]; }
    function arrow2(x0, y0, x1, y1, col, wd, hd) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; hd = Math.min(hd, L * 0.6);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - hd * Math.cos(a - 0.4), y1 - hd * Math.sin(a - 0.4)); ctx.lineTo(x1 - hd * Math.cos(a + 0.4), y1 - hd * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function bloch(x, y, R, r, T, col) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke();
      ctx.setLineDash([2, 3]); ctx.beginPath();
      for (var k = 0; k <= 48; k++) { var p = pj([Math.cos(TAU * k / 48), Math.sin(TAU * k / 48), 0]); if (k) ctx.lineTo(x + R * p[0], y + R * p[1]); else ctx.moveTo(x + R * p[0], y + R * p[1]); }
      ctx.stroke(); ctx.setLineDash([]);
      var len = Math.hypot(r[0], r[1], r[2]);
      if (len < 0.03) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill(); return; }
      var p = pj(r);
      arrow2(x, y, x + R * p[0], y + R * p[1], col, 2.2, 7);
    }

    function draw() {
      var T = api.tokens(); G = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var th = theory(), K = st.K, c = st.cnt, beam = T.figBlue;
      // 원천
      var su = (G.src0 + G.src1) / 2;
      rect(su, 0, G.src1 - G.src0, G.hor ? 46 : 60, T.figSoftBlue, T.figBlue, 1.2);
      text(su, G.hor ? -6 : -8, '원자', 0, T, { size: 12 }); text(su, G.hor ? 10 : 10, '|↑⟩', 0, T, { size: 13, bold: true, color: T.figBlue });
      line([[G.src1, 0], [G.slot[0].b0, 0]], beam, 2.2);
      for (var i = 0; i < K; i++) {
        var s = G.slot[i], a = A[i], m = a.mode, last = i === K - 1, sel = i === st.sel;
        if (!last) {
          if (i < K - 1) line([[s.Bn, 0], [G.slot[i + 1].b0, 0]], beam, 2.2);
          [-1, 1].forEach(function (b) {
            var blocked = (m === 'p' && b === 1) || (m === 'm' && b === -1);
            line(branch(i, b, blocked ? s.blk : s.Bn), blocked ? T.figMuted : beam, blocked ? 1.6 : 2.2);
            if (blocked) {
              var v = vOf(i, s.blk, b);
              rect(s.blk + 3, v, 6, 20, T.figInk, null);
              text(s.blk + (G.hor ? 3 : 0), v + b * (G.hor ? 12 : 16), (G.hor && K > 2 ? '' : '버림 ') + c.abs[i], b, T, { size: 12, color: T.figMuted });
            }
          });
          if (m === 'r') {
            rect((s.Bn - s.R2 + s.Bn) / 2 - 2, 0, s.R2 + 8, 2 * G.d + 10, null, T.figMuted, 1.2, [4, 3]);
            if (G.hor) text(s.Bn - 2, G.d + 9, '되돌림', 1, T, { size: 12, color: T.figMuted, align: 'right' });
            else text((s.Bn - s.R2 + s.Bn) / 2 - 2, -(G.d + 10), '되돌림', -1, T, { size: 12, color: T.figMuted });
            if (st.rec) {
              var vr = vOf(i, s.blk, 1);
              rect(s.blk + 2, vr, 12, 12, T.figSoftAmber, T.figAmber, 1.4);
              if (G.hor) text(s.blk + 2, 0, '기록', 0, T, { size: 12, color: T.figAmber, bold: true });
              else text(s.blk + 2, vr + 12, '기록', 1, T, { size: 12, color: T.figAmber, bold: true });
            }
          }
          // 분석기 뒤 상태
          var r = th.rOut[i], len = Math.hypot(r[0], r[1], r[2]), alive = th.wOut[i] > 1e-9;
          var bv = G.hor ? G.d + 46 : -(G.c - 50), q = P(s.blo, bv);
          if (alive) bloch(q[0], q[1], 16, r, T, len > 0.995 ? T.figRed : T.figViolet);
          var lab = !alive ? '남은 원자 없음' : len > 0.995 ? (m === 'r' ? '되살아남' : (m === 'p' ? '+n̂' : '−n̂') + Math.round(i + 1) + ' 상태') : '섞인 상태';
          if (G.hor) text(s.blo, bv + 21, lab, 1, T, { size: 12, color: len > 0.995 ? T.figInk : T.figViolet });
          else text(s.blo + 30, bv, lab, 0, T, { size: 12, color: len > 0.995 ? T.figInk : T.figViolet });
        } else {
          [-1, 1].forEach(function (b) { line(branch(i, b, G.cnt0 - 4), beam, 2.2); });
        }
        // 분석기 상자
        rect((s.b0 + s.bE) / 2, 0, G.BA, G.BX, T.figPanel, sel ? T.figAccent : T.figInk, sel ? 2.6 : 1.3);
        var cq = P((s.b0 + s.bE) / 2, 0), nn = pj(nvec(a));
        arrow2(cq[0] - 11 * nn[0], cq[1] - 11 * nn[1], cq[0] + 13 * nn[0], cq[1] + 13 * nn[1], T.figRed, 2, 6);
        var ttl = '분석기 ' + (i + 1), ang = 'θ ' + a.th + '°, φ ' + a.ph + '°';
        if (G.hor) { text((s.b0 + s.bE) / 2, -G.BX / 2 - 21, ttl, -1, T, { size: 12, bold: true, color: sel ? T.figAccent : T.figInk }); text((s.b0 + s.bE) / 2, -G.BX / 2 - 7, ang, -1, T, { size: 12 }); }
        else { text((s.b0 + s.bE) / 2 - 8, G.BX / 2 + 8, ttl, 1, T, { size: 12, bold: true, color: sel ? T.figAccent : T.figInk }); text((s.b0 + s.bE) / 2 + 9, G.BX / 2 + 8, ang, 1, T, { size: 12 }); }
        // + / − 표시
        var lu = s.bE + (G.hor ? 7 : Math.min(s.R1 + 6, 20));
        text(lu, vOf(i, lu, -1) - 4, '+', -1, T, { size: 13, bold: true, color: T.figMuted });
        text(lu, vOf(i, lu, 1) + 4, '−', 1, T, { size: 13, bold: true, color: T.figMuted });
      }
      // 계수기
      var tot = Math.max(1, c.sent);
      [['plus', -1, '+n̂'], ['minus', 1, '−n̂']].forEach(function (z) {
        var cu = G.cnt0 + (G.hor ? 66 : 40), CW = G.hor ? 128 : 78, CH = G.hor ? 54 : 132;
        rect(cu, z[1] * G.D, CW, CH, T.figSoftGreen, T.figGreen, 1.3);
        var n = c[z[0]], pT = th[z[0]], lines = [z[2] + K + ' 계수기', '센 수 ' + n, '센 비율 ' + (c.sent ? (n / tot).toFixed(3) : '–'), '이론 ' + pT.toFixed(3)];
        if (G.hor) {
          text(cu, z[1] * G.D - 18, lines[0] + ': ' + n, 0, T, { size: 12, bold: true });
          text(cu, z[1] * G.D, lines[2], 0, T, { size: 12 });
          text(cu, z[1] * G.D + 18, lines[3], 0, T, { size: 12, color: T.figGreen, bold: true });
        } else {
          var q = P(cu, z[1] * G.D);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText(z[2] + K, q[0], q[1] - 30);
          ctx.font = '12px ' + T.fontBody; ctx.fillText('센 수 ' + n, q[0], q[1] - 10);
          ctx.fillText(c.sent ? (n / tot).toFixed(3) : '–', q[0], q[1] + 8);
          ctx.fillStyle = T.figGreen; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('이론 ' + pT.toFixed(3), q[0], q[1] + 28);
        }
      });
      // 날아가는 원자
      if (st.anim) {
        var an = st.anim, u = an.u;
        var dots = [];
        if (u < G.slot[0].b0) dots.push(0);
        else {
          var k = 0; while (k < K - 1 && u >= G.slot[k + 1].b0) k++;
          var b = an.a.route[k];
          if (b === 0) dots.push(vOf(k, u, -1), vOf(k, u, 1)); else dots.push(vOf(k, u, b));
        }
        dots.forEach(function (v) { var q = P(u, v); ctx.fillStyle = T.figRed; ctx.globalAlpha = dots.length > 1 ? 0.55 : 1; ctx.beginPath(); ctx.arc(q[0], q[1], 5.5, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; });
      }
      showRead(th);
      drawGraphs(th);
    }

    // ── 그래프
    var cg = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.3; }, label: '통과 확률 cos²(Θ/2) 와 cos²Θ, N 단계 뒤집기에서 남는 비율' });
    var gx = cg.ctx;
    function axes(T, x0, y0, w, h, xl, xr, xt, yt) {
      gx.strokeStyle = T.figInk; gx.lineWidth = 1; gx.beginPath(); gx.moveTo(x0, y0); gx.lineTo(x0, y0 + h); gx.lineTo(x0 + w, y0 + h); gx.stroke();
      gx.strokeStyle = T.figLine; gx.setLineDash([2, 4]); gx.beginPath(); gx.moveTo(x0, y0); gx.lineTo(x0 + w, y0); gx.moveTo(x0, y0 + h / 2); gx.lineTo(x0 + w, y0 + h / 2); gx.stroke(); gx.setLineDash([]);
      gx.fillStyle = T.figMuted; gx.font = '12px ' + T.fontBody; gx.textAlign = 'right'; gx.textBaseline = 'middle';
      gx.fillText('1', x0 - 4, y0); gx.fillText('0.5', x0 - 4, y0 + h / 2); gx.fillText('0', x0 - 4, y0 + h);
      gx.textAlign = 'center'; gx.textBaseline = 'top';
      xl.forEach(function (t) { gx.fillText(t[1], x0 + t[0] * w, y0 + h + 3); });
      gx.fillStyle = T.figInk; gx.fillText(xt, x0 + w / 2, y0 + h + 19);
      gx.font = '600 13px ' + T.fontBody; gx.textAlign = 'left'; gx.textBaseline = 'alphabetic'; gx.fillText(yt, x0, y0 - 8);
    }
    function curve(f, x0, y0, w, h, col, wd, dash) {
      gx.strokeStyle = col; gx.lineWidth = wd; gx.setLineDash(dash || []); gx.beginPath();
      for (var k = 0; k <= 200; k++) { var x = k / 200, y = f(x); if (k) gx.lineTo(x0 + x * w, y0 + h - y * h); else gx.moveTo(x0 + x * w, y0 + h - y * h); }
      gx.stroke(); gx.setLineDash([]);
    }
    function drawGraphs(th) {
      var T = api.tokens(), w = cg.w, h = cg.h, p1, p2;
      gx.clearRect(0, 0, w, h);
      if (w < 560) { p1 = [44, 30, w - 64, h / 2 - 76]; p2 = [44, h / 2 + 30, w - 64, h / 2 - 76]; }
      else { p1 = [48, 30, w * 0.5 - 76, h - 78]; p2 = [w * 0.5 + 44, 30, w * 0.5 - 72, h - 78]; }
      // (1) cos²(Θ/2) 와 cos²Θ
      var x0 = p1[0], y0 = p1[1], W = p1[2], H = p1[3];
      axes(T, x0, y0, W, H, [[0, '0°'], [0.5, '90°'], [1, '180°']], '', '분석기 각 Θ', '+ 로 나올 확률');
      curve(function (x) { return Math.pow(Math.cos(x * Math.PI), 2); }, x0, y0, W, H, T.figBlue, 1.8, [5, 4]);
      curve(function (x) { return Math.pow(Math.cos(x * Math.PI / 2), 2); }, x0, y0, W, H, T.figRed, 2.4);
      gx.font = '12px ' + T.fontBody; gx.textBaseline = 'middle'; gx.textAlign = 'left';
      gx.fillStyle = T.figRed; gx.fillText('스핀 cos²(Θ/2)', x0 + W * 0.42, y0 + H * 0.26);
      gx.fillStyle = T.figBlue; gx.textAlign = 'right'; gx.fillText('편광 cos²Θ', x0 + W * 0.95, y0 + H * 0.73); gx.textAlign = 'left';
      var rin = th.rIn[st.sel], L = Math.hypot(rin[0], rin[1], rin[2]);
      if (L > 0.995) {
        var Th = Math.acos(Math.max(-1, Math.min(1, dot(rin, nvec(A[st.sel])) / L))), px = x0 + Th / Math.PI * W, py = y0 + H - Math.pow(Math.cos(Th / 2), 2) * H;
        gx.fillStyle = T.figRed; gx.beginPath(); gx.arc(px, py, 5.5, 0, TAU); gx.fill();
        gx.fillStyle = T.figInk; gx.textAlign = px > x0 + W * 0.7 ? 'right' : 'left'; gx.fillText('분석기 ' + (st.sel + 1), px + (px > x0 + W * 0.7 ? -9 : 9), py - 12);
      }
      // (2) [cos²(π/2N)]^N, N = 1 … 100 (로그 눈금)
      x0 = p2[0]; y0 = p2[1]; W = p2[2]; H = p2[3];
      function XN(N) { return Math.log10(N) / 2; }
      axes(T, x0, y0, W, H, [[0, '1'], [XN(10), '10'], [1, '100']], '', 'N (로그 눈금)', 'N 단계 뒤집기에서 남는 비율');
      gx.fillStyle = T.figViolet;
      [1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50, 70, 100].forEach(function (N) {
        var f = Math.pow(Math.cos(Math.PI / (2 * N)), 2 * N);
        gx.beginPath(); gx.arc(x0 + XN(N) * W, y0 + H - f * H, 3.5, 0, TAU); gx.fill();
      });
      curve(function (x) { var N = Math.pow(10, 2 * x); return Math.pow(Math.cos(Math.PI / (2 * N)), 2 * N); }, x0, y0, W, H, T.figViolet, 1.2);
      if (st.flipN) {
        var N = st.flipN, f = Math.pow(Math.cos(Math.PI / (2 * N)), 2 * N), qx = x0 + XN(N) * W, qy = y0 + H - f * H;
        gx.strokeStyle = T.figRed; gx.lineWidth = 2; gx.beginPath(); gx.arc(qx, qy, 7, 0, TAU); gx.stroke();
        gx.fillStyle = T.figInk; gx.textAlign = 'left'; gx.fillText('지금 배치 N = ' + N, qx + 10, qy - 14);
      }
    }

    // ── 읽기 값
    var rN = api.readout('보낸 원자 '), rA = api.readout('막힌 통로에서 버린 원자 '), rS = api.readout('고른 분석기 '), rQ = api.readout('들어오는 상태와의 각 Θ ');
    function showRead(th) {
      rN.set(String(st.cnt.sent));
      var ab = []; for (var i = 0; i < st.K - 1; i++) if (A[i].mode !== 'r') ab.push('분석기 ' + (i + 1) + ': ' + st.cnt.abs[i] + (st.cnt.sent ? ' (이론 ' + (th.abs[i] * st.cnt.sent).toFixed(0) + ')' : ' (이론 비율 ' + th.abs[i].toFixed(3) + ')'));
      rA.set(ab.length ? ab.join(', ') : '없음');
      var a = A[st.sel];
      rS.set((st.sel + 1) + ' (θ ' + a.th + '°, φ ' + a.ph + '°)' + (st.sel === st.K - 1 ? ', 마지막: 두 출구 모두 계수기' : ''));
      var rin = th.rIn[st.sel], L = Math.hypot(rin[0], rin[1], rin[2]);
      if (L < 0.995) rQ.set('들어오는 원자가 섞인 상태 (블로흐 벡터 길이 ' + L.toFixed(2) + ')');
      else { var Th = Math.acos(Math.max(-1, Math.min(1, dot(rin, nvec(a))))) / D2R; rQ.set(Th.toFixed(1) + '°, cos²(Θ/2) = ' + Math.pow(Math.cos(Th * D2R / 2), 2).toFixed(3)); }
    }

    // ── 조작부
    var syncing = false;
    function changed() { if (syncing) return; clearCounts(); st.flipN = 0; draw(); }
    var sK = api.slider({ id: 'mj-sgl-k', label: '분석기 수', min: 1, max: 4, step: 1, value: st.K, format: function (v) { return v + '개'; },
      onInput: function (v) { st.K = v; if (st.sel > v - 1) st.sel = v - 1; syncSel(); changed(); } });
    var gS = api.group();
    var selB = [0, 1, 2, 3].map(function (i) { return api.button('분석기 ' + (i + 1), function () { st.sel = i; syncSel(); draw(); }, { toggle: true, pressed: i === 0, parent: gS }); });
    var sT = api.slider({ id: 'mj-sgl-th', label: '고른 분석기의 방향 θ (z 축에서 잰 각)', min: 0, max: 180, step: 5, value: A[0].th, format: function (v) { return v + '°'; },
      onInput: function (v) { if (syncing) return; A[st.sel].th = v; changed(); } });
    var sP = api.slider({ id: 'mj-sgl-ph', label: '고른 분석기의 방향 φ (x 축에서 잰 방위각)', min: 0, max: 355, step: 5, value: A[0].ph, format: function (v) { return v + '°'; },
      onInput: function (v) { if (syncing) return; A[st.sel].ph = v; changed(); } });
    var gM = api.group();
    var modeK = ['p', 'm', 'r'];
    var modeB = ['+ 만 통과', '− 만 통과', '두 통로 다시 합침'].map(function (l, j) {
      return api.button(l, function () { if (st.sel === st.K - 1) return; A[st.sel].mode = modeK[j]; syncSel(); changed(); }, { toggle: true, pressed: j === 0, parent: gM });
    });
    var recB = api.button('경로 기록 장치', function () { st.rec = !st.rec; recB.setAttribute('aria-pressed', st.rec ? 'true' : 'false'); changed(); }, { toggle: true, parent: gM });
    function syncSel() {
      syncing = true;
      sT.set(A[st.sel].th); sP.set(A[st.sel].ph);
      syncing = false;
      selB.forEach(function (b, i) { b.style.display = i < st.K ? '' : 'none'; b.setAttribute('aria-pressed', i === st.sel ? 'true' : 'false'); });
      var last = st.sel === st.K - 1;
      modeB.forEach(function (b, j) { b.disabled = last; b.setAttribute('aria-pressed', !last && A[st.sel].mode === modeK[j] ? 'true' : 'false'); });
    }
    var gR = api.group();
    var loop = api.loop(function (dt) {
      if (!st.anim) { loop.pause(); return; }
      st.anim.u += dt * st.anim.v;
      if (st.anim.u >= st.anim.uEnd) { tally(st.anim.a); st.anim = null; loop.pause(); }
      draw();
    });
    function endU(a) {
      if (a.end === 'abs') return G.slot[a.at].blk;
      return G.cnt0 - 4;
    }
    api.button('원자 1개 보내기', function () {
      if (st.anim) { tally(st.anim.a); st.anim = null; }
      var a = oneAtom();
      if (api.reduced) { tally(a); draw(); return; }
      G = layout();
      st.anim = { a: a, u: G.src1, uEnd: endU(a), v: Math.max(240, (G.hor ? cv.w : cv.h) / 2.2) };
      loop.play(); draw();
    }, { primary: true, parent: gR });
    api.button('원자 1000개 보내기', function () {
      if (st.anim) { tally(st.anim.a); st.anim = null; }
      for (var k = 0; k < 1000; k++) tally(oneAtom());
      draw();
    }, { parent: gR });
    api.button('계수 지우기', function () { clearCounts(); draw(); }, { parent: gR });
    var gP = api.group();
    function preset(K, list, rec, flip) {
      st.K = K; list.forEach(function (x, i) { A[i] = { th: x[0], ph: x[1], mode: x[2] || 'p' }; });
      st.rec = rec; recB.setAttribute('aria-pressed', rec ? 'true' : 'false');
      st.sel = 0; syncing = true; sK.set(K); syncing = false; syncSel();
      clearCounts(); st.flipN = flip || 0; draw();
    }
    api.button('실험 ㄷ', function () { preset(2, [[90, 0, 'p'], [0, 0]], false); }, { parent: gP });
    api.button('실험 ㄹ', function () { preset(2, [[90, 0, 'r'], [0, 0]], false); }, { parent: gP });
    api.button('실험 ㅁ', function () { preset(2, [[90, 0, 'r'], [0, 0]], true); }, { parent: gP });
    api.button('예제 5 (1)', function () { preset(2, [[60, 0, 'p'], [0, 0]], false); }, { parent: gP });
    api.button('N 단계 뒤집기 (N = 분석기 수)', function () {
      var N = st.K, list = [];
      for (var k = 1; k <= N; k++) list.push([Math.round(180 * k / N), 0, 'p']);
      preset(N, list, false, N);
    }, { parent: gP });

    // sK.set 이 changed 를 부르므로, syncing 중에는 K 만 바꾼다
    syncSel();
    api.onResize(draw);
    draw();
  },
});
