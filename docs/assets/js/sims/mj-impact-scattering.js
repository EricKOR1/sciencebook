/* 고전역학 6 다입자계와 충돌·산란: 충격 매개변수 b와 산란각 Θ — 단단한 공·쿨롱 척력·쿨롱 인력, 몬테카를로 히스토그램과 미분 단면적 */
Sims.register('mj-impact-scattering', {
  title: '충격 매개변수와 산란각 — 빔을 쏘아 미분 단면적 재기',
  caption: '힘의 종류와 길이 척도 k/E를 고르고 강조할 궤적의 b를 바꿔 보자. 왼쪽은 고정된 힘 중심(질량 중심 틀의 상대 운동)에 평행한 빔이 들어와 휘어 나가는 궤적이고, 오른쪽은 빔 단면에 고르게 퍼진 입자(b = b_max√ξ)를 쏘아 5° 구간마다 센 수를 dσ/dΩ ≈ (πb_max²/N)·ΔN/ΔΩ로 바꾼 점(세로 막대는 통계 오차)과 이론 곡선(단단한 공 R²/4, 러더퍼드 (k/4E)²/sin⁴(Θ/2))이다. 단단한 공은 반지름 R = 1을 길이 단위로 했고, 쿨롱은 같은 눈금에서 k/E를 바꾼다. 쿨롱 빔은 b_max = 10에서 잘랐으므로 그에 대응하는 각 2 arctan(k/(2E·b_max))보다 작은 각에서는 점이 이론보다 낮다(원자의 가림과 닮았다). 궤적은 쌍곡선 식으로 그렸다.',
  init: function (api) {
    var st = { kind: 'rep', d: 1.0, b: 0.5 };
    var BMAX_C = 10, NB = 36;
    var hist = new Float64Array(NB), nShot = 0;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.52; }, label: '힘 중심 둘레의 산란 궤적과 산란각 히스토그램' });
    var ctx = cv.ctx;
    var rTh = api.readout('강조 궤적의 Θ ');
    var rR = api.readout('가장 가까운 거리 r_min ');
    var rN = api.readout('쏜 입자 수 ');
    var g1 = api.group();
    var kinds = [['hard', '단단한 공'], ['rep', '쿨롱 척력'], ['att', '쿨롱 인력']];
    var kb = kinds.map(function (k) { return api.button(k[1], function () { setKind(k[0]); }, { toggle: true, pressed: k[0] === st.kind, parent: g1 }); });
    var sD = api.slider({ id: 'mj-impact-scattering-d', label: '쿨롱 길이 척도 k/E (E를 줄이면 커진다)', min: 0.2, max: 2, step: 0.05, value: st.d,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; clearHist(); fire(60000); update(); } });
    var sB = api.slider({ id: 'mj-impact-scattering-b', label: '강조할 궤적의 충격 매개변수 b', min: 0, max: 3, step: 0.01, value: st.b,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.b = v; update(); } });
    var g2 = api.group();
    api.button('빔 쏘기 (+60 000개)', function () { fire(60000); update(); }, { primary: true, parent: g2 });
    api.button('히스토그램 지우기', function () { clearHist(); update(); }, { parent: g2 });
    api.button('예제 9의 90° 궤적', function () { setKind('rep', true); sD.set(1); sB.set(0.5); }, { parent: g2 });

    function setKind(k, quiet) {
      st.kind = k; kb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(kinds[i][0] === k)); });
      clearHist(); fire(60000); if (!quiet) update();
    }
    function clearHist() { for (var i = 0; i < NB; i++) hist[i] = 0; nShot = 0; }
    function bmax() { return st.kind === 'hard' ? 1 : BMAX_C; }
    // 산란각(라디안)
    function theta(b) {
      b = Math.abs(b);
      if (st.kind === 'hard') return b < 1 ? 2 * Math.acos(b) : 0;
      return b === 0 ? Math.PI : 2 * Math.atan(st.d / (2 * b));
    }
    function rmin(b) {
      b = Math.abs(b);
      if (st.kind === 'hard') return b < 1 ? 1 : b;
      var Th = theta(b), a = st.d / 2, s = Math.sin(Th / 2);
      return st.kind === 'rep' ? a * (1 + 1 / s) : a * (1 / s - 1);
    }
    function fire(n) {
      var bm = bmax(), w = Math.PI / NB;
      for (var i = 0; i < n; i++) {
        var b = bm * Math.sqrt(Math.random());
        var Th = theta(b);
        if (Th <= 0) continue;
        var k = Math.min(NB - 1, Math.floor(Th / w));
        hist[k]++;
      }
      nShot += n;
    }
    function theory(Th) {
      if (st.kind === 'hard') return 0.25;
      var s = Math.sin(Th / 2);
      return Math.pow(st.d / 4, 2) / Math.pow(s, 4);
    }

    // 궤적 점(평면, 힘 중심 원점). b > 0 은 위로 지나간다.
    function traj(b, Rv) {
      var sg = b < 0 ? -1 : 1, ab = Math.abs(b), pts = [];
      if (st.kind === 'hard') {
        if (ab >= 1) return [[-Rv, b], [Rv, b]];
        var xc = -Math.sqrt(1 - ab * ab), Th = theta(ab);
        pts.push([-Rv, b], [xc, b], [xc + Rv * 1.5 * Math.cos(Th), b + sg * Rv * 1.5 * Math.sin(Th)]);
        return pts;
      }
      var a = st.d / 2;
      if (ab < 1e-6) {
        if (st.kind === 'rep') return [[-Rv, 0], [-st.d, 0], [-Rv, 0]];
        return [[-Rv, 0], [0, 0]];
      }
      var eps = Math.sqrt(1 + (ab / a) * (ab / a)), p = a * (eps * eps - 1);
      var rep = st.kind === 'rep';
      var phinf = rep ? Math.acos(1 / eps) : Math.acos(-1 / eps);
      var beta = Math.PI - phinf;
      var r0 = rep ? p / (eps - 1) : p / (eps + 1);
      var n = 140, rs = [];
      for (var i = 0; i <= n; i++) rs.push(r0 * Math.pow(Rv * 1.6 / r0, i / n));
      function phiOf(r) { var c = rep ? (p / r + 1) / eps : (p / r - 1) / eps; return Math.acos(Math.max(-1, Math.min(1, c))); }
      for (var j = n; j >= 0; j--) { var ph = phiOf(rs[j]), ang = beta + ph; pts.push([rs[j] * Math.cos(ang), sg * rs[j] * Math.sin(ang)]); }
      for (var k = 1; k <= n; k++) { var ph2 = -phiOf(rs[k]), ang2 = beta + ph2; pts.push([rs[k] * Math.cos(ang2), sg * rs[k] * Math.sin(ang2)]); }
      return pts;
    }

    function label(txt, x, y, col, align, bold) {
      var T = api.tokens();
      ctx.font = (bold ? '600 ' : '') + '13px ' + T.fontBody; ctx.textAlign = align || 'left';
      ctx.lineWidth = 4; ctx.strokeStyle = T.figPaper; ctx.lineJoin = 'round'; ctx.strokeText(txt, x, y);
      ctx.fillStyle = col; ctx.fillText(txt, x, y);
    }
    function frame(r, title, T) {
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.fillRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4); ctx.strokeRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, r.x + 10, r.y + 20);
    }

    function scene(T, r) {
      frame(r, '궤적 (질량 중심 틀, 힘 중심 고정)', T);
      var cx = r.x + r.w * 0.5, cy = r.y + r.h * 0.55;
      var half = 4.2, sc = Math.min((r.w - 16) / (2 * half), (r.h - 40) / (2 * 3.3));
      var Rv = Math.max((r.w / 2) / sc, (r.h / 2) / sc) * 1.2;
      var X = function (x) { return cx + x * sc; }, Y = function (y) { return cy - y * sc; };
      ctx.save(); ctx.beginPath(); ctx.rect(r.x + 3, r.y + 26, r.w - 6, r.h - 29); ctx.clip();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(r.x, cy); ctx.lineTo(r.x + r.w, cy); ctx.stroke(); ctx.setLineDash([]);
      if (st.kind === 'hard') {
        ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx, cy, sc, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      } else if (st.kind === 'rep') {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, st.d * sc, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      }
      // 빔: b = ±0.25 간격
      ctx.lineWidth = 1.2; ctx.strokeStyle = T.figMuted; ctx.globalAlpha = 0.55;
      for (var i = -12; i <= 12; i++) {
        if (i === 0) continue;
        var b = i * 0.25, pts = traj(b, Rv);
        ctx.beginPath(); pts.forEach(function (q, k) { if (k) ctx.lineTo(X(q[0]), Y(q[1])); else ctx.moveTo(X(q[0]), Y(q[1])); }); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // 강조 궤적
      var hp = traj(st.b, Rv);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6;
      ctx.beginPath(); hp.forEach(function (q, k) { if (k) ctx.lineTo(X(q[0]), Y(q[1])); else ctx.moveTo(X(q[0]), Y(q[1])); }); ctx.stroke();
      // b 표시
      var xb = -half + 0.35;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(X(xb), cy); ctx.lineTo(X(xb), Y(st.b)); ctx.stroke();
      label('b', X(xb) + 5, (cy + Y(st.b)) / 2 + 4, T.figRed, 'left', true);
      // 힘 중심
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var note = st.kind === 'hard' ? '공의 반지름 R = 1 (길이 단위)' : (st.kind === 'rep' ? '점선 원: 반지름 k/E (정면충돌의 최근접 거리)' : '인력: 중심 쪽으로 휘어 돌아 나간다');
      ctx.fillText(note, r.x + 10, r.y + r.h - 10);
    }

    function histo(T, r) {
      frame(r, '미분 단면적 dσ/dΩ (로그 눈금)', T);
      var L = r.x + 54, R = r.x + r.w - 22, Tp = r.y + 34, B = r.y + r.h - 40;
      var lo, hi;
      if (st.kind === 'hard') { lo = Math.log10(0.25) - 1; hi = Math.log10(0.25) + 1; }
      else { var c = Math.log10(Math.pow(st.d / 4, 2)); lo = Math.floor(c - 0.5); hi = Math.ceil(c + 4.4); }
      var X = function (th) { return L + th / 180 * (R - L); };
      var Y = function (v) { var lv = Math.log10(Math.max(v, 1e-30)); return B - (lv - lo) / (hi - lo) * (B - Tp); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (var e = Math.ceil(lo); e <= hi; e++) {
        ctx.beginPath(); ctx.moveTo(L, Y(Math.pow(10, e))); ctx.lineTo(R, Y(Math.pow(10, e))); ctx.stroke();
        ctx.fillText('10' + String(e).replace('-', '⁻').replace(/\d/g, function (dg) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+dg]; }), L - 5, Y(Math.pow(10, e)) + 4);
      }
      ctx.textAlign = 'center';
      for (var t = 0; t <= 180; t += 30) ctx.fillText(t + '°', X(t), B + 14);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('산란각 Θ', (L + R) / 2, B + 30);
      // 이론 곡선
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp - 2, R - L, B - Tp + 2); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= 300; i++) { var th = 1 + 179 * i / 300, y = Y(theory(th * Math.PI / 180)); if (i) ctx.lineTo(X(th), y); else ctx.moveTo(X(th), y); }
      ctx.stroke();
      // 점
      var bm = bmax(), A = Math.PI * bm * bm, w = Math.PI / NB;
      if (nShot > 0) {
        for (var k = 0; k < NB; k++) {
          if (hist[k] <= 0) continue;
          var dO = 2 * Math.PI * (Math.cos(k * w) - Math.cos((k + 1) * w));
          var val = A / nShot * hist[k] / dO, er = val / Math.sqrt(hist[k]);
          var xc = X((k + 0.5) * 5);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(xc, Y(Math.max(val - er, val * 0.05))); ctx.lineTo(xc, Y(val + er)); ctx.stroke();
          ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(xc, Y(val), 3.2, 0, 2 * Math.PI); ctx.fill();
        }
      }
      // 강조 궤적의 각
      var Th = theta(st.b) * 180 / Math.PI;
      if (Th > 0) { ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(Th), Tp); ctx.lineTo(X(Th), B); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      label(st.kind === 'hard' ? '이론: R²/4 (등방)' : '이론: (k/4E)² / sin⁴(Θ/2)', R - 4, Tp + 14, T.figBlue, 'right', true);
      label('● 몬테카를로', R - 4, Tp + 32, T.figRed, 'right');
    }

    function update() {
      var Th = theta(st.b) * 180 / Math.PI;
      rTh.set(Th.toFixed(1) + '°');
      var rm = rmin(st.b);
      var txt;
      if (st.kind === 'hard') txt = Math.abs(st.b) < 1 ? '1.00 (= R, 공에 닿음)' : rm.toFixed(2) + ' (닿지 않고 지나감)';
      else if (st.kind === 'att' && st.b === 0) txt = '0 (중심으로 떨어짐)';
      else txt = rm.toFixed(2) + ' = ' + (rm / st.d).toFixed(2) + '·k/E';
      rR.set(txt);
      rN.set(nShot.toLocaleString('ko-KR') + (st.kind === 'hard' ? ' (b_max = R)' : ' (b_max = 10)'));
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      if (w < 560) { scene(T, { x: 0, y: 0, w: w, h: h * 0.5 }); histo(T, { x: 0, y: h * 0.5, w: w, h: h * 0.5 }); }
      else { scene(T, { x: 0, y: 0, w: w * 0.5, h: h }); histo(T, { x: w * 0.5, y: 0, w: w * 0.5, h: h }); }
    }
    fire(60000);
    update();
    api.onResize(draw);
  },
});
