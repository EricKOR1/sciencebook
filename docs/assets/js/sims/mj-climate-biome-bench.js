/* 생태학 1 ⑨: 기후 ↔ 생물군계 실험대 — 난수를 쓰지 않는 결정론적 계산이다.
   월별 기온  T_i = Tmean + A·cos(2π(i − 7)/12),  A = clamp(3 + 0.45(20 − Tmean), 2, 16)   (7월이 가장 더운 북반구)
   월별 강수  P_i = (P/12)·(1 + c·cos(2π(i − m)/12)),  c = 계절 집중도, m = 비가 오는 달(여름 7 · 겨울 1)
   건기 판정  P_i < 2T_i        (발터식 기후 도표의 규칙)
   잠재 증발산 PET = 58.93 × 생물 온도(월평균 기온을 0~30 °C 로 자른 평균)  — 홀드리지의 어림
   건조 지수  AI = P / PET
   군계는 휘태커 평면의 영역(본문 ⑨ 표를 본뜬 다각형)으로 먼저 고르고, 건기의 길이와 비가 오는 계절로 보정한다. */
Sims.register('mj-climate-biome-bench', {
  title: '기후 ↔ 생물군계 실험대 — 같은 좌표라도 계절이 다르면',
  caption: '연평균 기온과 연 강수량을 옮기면 오른쪽 휘태커 도표의 점이 움직이고 해당 군계 칸이 밝아지며, 왼쪽에는 그 기후의 발터식 기후 도표가 바로 그려진다. ' +
    '먼저 (기온 12~20 °C, 강수 400~900 mm) 쯤에 맞춘 뒤 「비가 오는 계절」만 여름 ↔ 겨울로 바꿔 보자 — 좌표는 그대로인데 예측 군계가 바뀐다. 계절 집중도를 0 으로 하면 건기가 사라진다. ' +
    '월별 값은 기온 한 번, 강수 한 번의 매끈한 계절 변동을 가정해 만든 모식이고, 잠재 증발산은 생물 온도에 58.93 을 곱하는 어림(홀드리지)을 썼다. ' +
    '군계 경계는 선이 아니라 띠이며, 실제로는 불·초식·토양이 같은 기후 안에서 결과를 바꾼다.',
  init: function (api) {
    var MON = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    var st = { T: 8, P: 1200, c: 0.2, win: false };

    /* 휘태커 영역 — 본문 ⑨ 표를 본뜬 다각형 (기온 °C, 강수 mm) */
    var REG = [
      { nm: '툰드라', pts: [[-15, 0], [-5, 0], [-5, 550], [-15, 550]], k: 'figSoftBlue', e: 'figBlue' },
      { nm: '북방 침엽수림(타이가)', pts: [[-5, 0], [5, 0], [5, 1150], [-5, 550]], k: 'figSoftTeal', e: 'figTeal' },
      { nm: '온대 초원', pts: [[5, 0], [13, 0], [13, 750], [5, 750]], k: 'figSoftAmber', e: 'figAmber' },
      { nm: '아열대·온대 사막', pts: [[13, 0], [30, 0], [30, 400], [13, 400]], k: 'figSoftRed', e: 'figRed' },
      { nm: '지중해성 관목림', pts: [[13, 400], [20, 400], [20, 1100], [13, 1100]], k: 'figSoftViolet', e: 'figViolet' },
      { nm: '온대 낙엽수림', pts: [[5, 750], [13, 750], [13, 1100], [20, 1100], [20, 2000], [14, 2000], [5, 1150]], k: 'figSoftGreen', e: 'figGreen' },
      { nm: '온대 우림', pts: [[5, 1150], [14, 2000], [20, 2000], [20, 3400], [14, 3000]], k: 'figSoftGreen', e: 'figGreen' },
      { nm: '열대 계절림·사바나', pts: [[20, 400], [30, 400], [30, 2000], [20, 2000]], k: 'figSoftAmber', e: 'figAmber' },
      { nm: '열대 우림', pts: [[20, 2000], [30, 2000], [30, 4500], [20, 3400]], k: 'figSoftGreen', e: 'figGreen' }
    ];
    var EMPTY = [[-15, 550], [-5, 550], [5, 1150], [14, 3000], [20, 3400], [30, 4500]];

    function inPoly(p, pts) {
      var i, j, c = false;
      for (i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        if ((pts[i][1] > p[1]) !== (pts[j][1] > p[1]) &&
            p[0] < (pts[j][0] - pts[i][0]) * (p[1] - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c;
      }
      return c;
    }

    function monthly() {
      var A = Math.max(2, Math.min(16, 3 + 0.45 * (20 - st.T)));
      var m = st.win ? 1 : 7, T = [], P = [], i;
      for (i = 1; i <= 12; i++) {
        T.push(st.T + A * Math.cos(2 * Math.PI * (i - 7) / 12));
        P.push(Math.max(0, (st.P / 12) * (1 + st.c * Math.cos(2 * Math.PI * (i - m) / 12))));
      }
      return { T: T, P: P, A: A };
    }

    function analyse() {
      var mm = monthly(), dry = 0, bio = 0, i;
      for (i = 0; i < 12; i++) {
        if (mm.P[i] < 2 * mm.T[i]) dry++;
        bio += Math.max(0, Math.min(30, mm.T[i]));
      }
      bio /= 12;
      var pet = 58.93 * bio, ai = pet > 1 ? st.P / pet : 99;
      var base = '기후상 거의 없는 조합', r;
      for (i = 0; i < REG.length; i++) if (inPoly([st.T, st.P], REG[i].pts)) { base = REG[i].nm; break; }
      if (inPoly([st.T, st.P], EMPTY.concat([[30, 4500], [-15, 4500]]))) base = '기후상 거의 없는 조합';
      r = base;
      var note = '';
      /* 계절성 보정 — 같은 좌표라도 건기의 시기와 길이가 군계를 바꾼다 */
      if (st.T >= 10 && st.T <= 22 && st.P >= 300 && st.P <= 1000) {
        if (st.win && st.c >= 0.4 && dry >= 3) { r = '지중해성 관목림'; note = '여름이 건조하고 겨울에 비가 온다'; }
        else { r = '온대 초원'; note = '비가 생장기에 온다'; }
      }
      if (st.T >= 20 && st.P >= 1000) {
        if (dry >= 4) { r = '열대 계절림·사바나'; note = '뚜렷한 건기가 있다'; }
        else if (st.P >= 1700) { r = '열대 우림'; note = '연중 물이 넉넉하다'; }
      }
      if (st.T < 5 && st.P < 300) { r = '툰드라·한랭 사막'; note = '춥고 메마르다'; }
      return { mm: mm, dry: dry, ai: ai, pet: pet, biome: r, base: base, note: note };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.6; },
      label: '왼쪽은 설정한 기후의 발터식 기후 도표, 오른쪽은 휘태커 도표 위의 현재 좌표와 해당 군계 칸' });
    var ctx = cv.ctx;

    api.slider({ id: 'mj-climate-biome-bench-t', label: '연평균 기온 (°C)', min: -15, max: 30, step: 0.5, value: st.T,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: 'mj-climate-biome-bench-p', label: '연 강수량 (mm)', min: 0, max: 4500, step: 25, value: st.P,
      format: function (v) { return String(v); }, onInput: function (v) { st.P = v; draw(); } });
    api.slider({ id: 'mj-climate-biome-bench-c', label: '강수의 계절 집중도', min: 0, max: 0.95, step: 0.05, value: st.c,
      format: function (v) { return v < 0.05 ? '연중 고름' : v.toFixed(2); }, onInput: function (v) { st.c = v; draw(); } });
    var bSea = api.button('비가 오는 계절: 여름', function () {
      st.win = !st.win; bSea.textContent = '비가 오는 계절: ' + (st.win ? '겨울' : '여름'); draw();
    }, { primary: true });

    var rB = api.readout('예측 군계');
    var rD = api.readout('건기 개월 수');
    var rA = api.readout('건조 지수 AI = P / PET');

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, a = analyse();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var pad = 10;
      var bw = narrow ? w - 2 * pad : (w - 3 * pad) / 2;
      var bh = narrow ? (h - 3 * pad) / 2 : h - 2 * pad;
      var box1 = { x: pad, y: pad, w: bw, h: bh };
      var box2 = narrow ? { x: pad, y: 2 * pad + bh, w: bw, h: bh } : { x: 2 * pad + bw, y: pad, w: bw, h: bh };
      walter(T, box1, a);
      whit(T, box2, a);
      rB.set(a.biome + (a.note ? ' — ' + a.note : ''));
      rD.set(a.dry + ' 개월');
      rA.set((a.ai > 9 ? '9 이상' : a.ai.toFixed(2)) + '  (PET ' + Math.round(a.pet) + ' mm)');
    }

    /* ── 발터식 기후 도표 ── */
    function walter(T, b, a) {
      var L = b.x + 34, R = b.x + b.w - 34, B = b.y + b.h - 58, TP = b.y + 34;
      var umax = 50, i;
      var p2u = function (p) { return p <= 100 ? p / 2 : 50 + (p - 100) / 20; };
      for (i = 0; i < 12; i++) umax = Math.max(umax, p2u(a.mm.P[i]) + 3, a.mm.T[i] + 3);
      var umin = Math.min(0, Math.floor(Math.min.apply(null, a.mm.T) / 10) * 10);
      var X = function (m) { return L + (R - L) * (m - 1) / 11; };
      var Y = function (u) { return B - (B - TP) * (u - umin) / (umax - umin); };
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.4; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
      ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('발터식 기후 도표 (1 °C : 2 mm)', (b.x + b.w / 2), b.y + 20);
      /* 눈금 */
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.figLine;
      for (var u = Math.ceil(umin / 10) * 10; u <= umax; u += 10) {
        ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(L, Y(u)); ctx.lineTo(R, Y(u)); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.textAlign = 'right'; ctx.fillText(String(u), L - 5, Y(u) + 4);
        if (u >= 0) { ctx.textAlign = 'left'; ctx.fillText(String(u <= 50 ? u * 2 : 100 + (u - 50) * 20), R + 5, Y(u) + 4); }
      }
      ctx.textAlign = 'center';
      for (i = 0; i < 12; i += (b.w < 280 ? 2 : 1)) ctx.fillText(MON[i], X(i + 1), B + 15);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(L, Y(umin)); ctx.lineTo(R, Y(umin)); ctx.stroke();
      /* 건기·습윤기 채우기 */
      var N = 220, q, k, segs = [], cur = null;
      for (k = 0; k <= N; k++) {
        q = 1 + 11 * k / N;
        var tv = interp(a.mm.T, q), pv = p2u(interp(a.mm.P, q)), wet = pv >= tv;
        if (!cur || cur.wet !== wet) { cur = { wet: wet, q: [], t: [], p: [] }; segs.push(cur); }
        cur.q.push(q); cur.t.push(tv); cur.p.push(pv);
      }
      segs.forEach(function (s) {
        if (s.q.length < 2) return;
        ctx.beginPath();
        for (k = 0; k < s.q.length; k++) ctx.lineTo(X(s.q[k]), Y(s.wet ? s.p[k] : s.t[k]));
        for (k = s.q.length - 1; k >= 0; k--) ctx.lineTo(X(s.q[k]), Y(s.wet ? s.t[k] : s.p[k]));
        ctx.closePath();
        ctx.fillStyle = s.wet ? T.figSoftBlue : T.figSoftAmber; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
      });
      /* 곡선 */
      line(T.figBlue, function (i) { return Y(p2u(a.mm.P[i])); });
      line(T.figRed, function (i) { return Y(a.mm.T[i]); });
      function line(col, fy) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i < 12; i++) ctx.lineTo(X(i + 1), fy(i));
        ctx.stroke();
      }
      if (umax > 50) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(L, Y(50)); ctx.lineTo(R, Y(50)); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('왼쪽 눈금 기온 °C · 오른쪽 눈금 강수 mm', b.x + 10, b.y + b.h - 9);
      ctx.fillStyle = T.figRed; ctx.fillText('기온', L, b.y + b.h - 26);
      ctx.fillStyle = T.figBlue; ctx.fillText('강수', L + 34, b.y + b.h - 26);
      var ly = b.y + b.h - 26;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.fillStyle = T.figSoftBlue; ctx.globalAlpha = 0.85; ctx.fillRect(L + 74, ly - 9, 11, 9); ctx.globalAlpha = 1;
      ctx.strokeRect(L + 74.5, ly - 8.5, 10, 8);
      ctx.fillStyle = T.figInk; ctx.fillText('습윤기', L + 89, ly);
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.85; ctx.fillRect(L + 128, ly - 9, 11, 9); ctx.globalAlpha = 1;
      ctx.strokeRect(L + 128.5, ly - 8.5, 10, 8);
      ctx.fillStyle = T.figInk; ctx.fillText('건기', L + 143, ly);
    }

    function interp(arr, q) {
      var i = Math.min(11, Math.max(1, Math.floor(q)));
      if (i >= 12) return arr[11];
      return arr[i - 1] + (arr[i] - arr[i - 1]) * (q - i);
    }

    /* ── 휘태커 도표 ── */
    function whit(T, b, a) {
      var L = b.x + 48, R = b.x + b.w - 14, B = b.y + b.h - 34, TP = b.y + 34;
      var X = function (t) { return L + (R - L) * (t + 15) / 45; };
      var Y = function (p) { return B - (B - TP) * p / 4500; };
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.4; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
      ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('휘태커 도표 (경계는 띠다)', b.x + b.w / 2, b.y + 20);
      REG.forEach(function (rg) {
        ctx.beginPath();
        rg.pts.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); });
        ctx.closePath();
        var on = rg.nm === a.biome || (a.biome === '툰드라·한랭 사막' && rg.nm === '툰드라');
        ctx.fillStyle = T[rg.k]; ctx.globalAlpha = on ? 1 : 0.4; ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = on ? T[rg.e] : T.figLine; ctx.lineWidth = on ? 2.4 : 1; ctx.setLineDash(on ? [] : [5, 4]);
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([7, 4]); ctx.beginPath();
      EMPTY.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); });
      ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('기후상 거의 없는 조합', X(-14), Y(3600));
      /* 지금 고른 칸의 이름만 적는다 */
      REG.forEach(function (rg) {
        if (!(rg.nm === a.biome || (a.biome === '툰드라·한랭 사막' && rg.nm === '툰드라'))) return;
        var sx = 0, sy = 0;
        rg.pts.forEach(function (p) { sx += X(p[0]); sy += Y(p[1]); });
        sx /= rg.pts.length; sy /= rg.pts.length;
        var qx = X(Math.max(-15, Math.min(30, st.T))), qy = Y(Math.max(0, Math.min(4500, st.P)));
        if (Math.abs(sx - qx) < 42 && Math.abs(sy - qy) < 14) sy = qy + (qy < (TP + B) / 2 ? 24 : -18);
        ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.lineWidth = 3; ctx.strokeStyle = T.figPaper; ctx.strokeText(rg.nm, sx, sy);
        ctx.fillStyle = T.figInk; ctx.fillText(rg.nm, sx, sy);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      });
      /* 눈금 */
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      [-15, -5, 5, 15, 25].forEach(function (t) { ctx.fillText(String(t), X(t), B + 16); });
      ctx.textAlign = 'right';
      [0, 1000, 2000, 3000, 4000].forEach(function (p) { ctx.fillText(String(p), L - 5, Y(p) + 4); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(L, B); ctx.lineTo(R, B); ctx.moveTo(L, B); ctx.lineTo(L, TP); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      ctx.fillText('연평균 기온 (°C)', (L + R) / 2, b.y + b.h - 6);
      ctx.save(); ctx.translate(b.x + 11, (TP + B) / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('연 강수량 (mm)', 0, 0); ctx.restore();
      /* 현재 좌표 */
      var px = X(Math.max(-15, Math.min(30, st.T))), py = Y(Math.max(0, Math.min(4500, st.P)));
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(L, py); ctx.lineTo(px, py); ctx.moveTo(px, B); ctx.lineTo(px, py); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(px, py, 6.5, 0, 2 * Math.PI);
      ctx.fillStyle = T.figInk; ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2; ctx.stroke();
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
