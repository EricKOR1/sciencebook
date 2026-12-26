/* 진화생물학 1 ⑭: 실험 진화 실험대 — 여러 계통을 함께 돌려 적응도 궤적의 느려짐, 같은 자리의 되풀이 고정(평행),
   길을 까는 돌연변이가 있어야만 효과를 내는 '새 능력'(역사적 우연성)과 그 재연 실험을 본다.
   용어: fitness = 적응도. 난수 씨앗 고정, 기록 그래프는 빈 채로 시작. */
Sims.register('mj-ltee-parallel-contingency', {
  title: '실험 진화 실험대 — 평행성과 역사적 우연성',
  caption: '계통 수, 유익 돌연변이 공급률, 효과 크기, 희석 배수를 정하고 「1만 세대 진행」을 눌러 궤적을 10만 세대까지 쌓는다(그래프 오른쪽 절반은 맞춘 두 꼴의 외삽이다). 위 그래프에는 계통마다의 적응도 궤적과 거기에 맞춘 거듭제곱 꼴·쌍곡선 꼴이 함께 나오고, 아래 왼쪽 표는 어느 자리가 여러 계통에서 되풀이 고정되는지를, 아래 오른쪽 막대는 세 시점의 동결 시료를 해동해 4만 세대씩 서른 번 다시 돌렸을 때 「새 능력」이 나타난 횟수를 보여 준다. 단순화: 집단 안의 경쟁을 생략하고 공급률에 고정 확률을 미리 접어 넣은 모형이며, 효과 크기는 이미 쌓인 적응도가 클수록 작아진다(수확 체감). 희석 배수는 하루 세대 수의 환산에만 쓴다.',
  init: function (api) {
    var LOCI = 40, NEW = 39, PRE = [8, 12], MAXGEN = 100000, STEP = 100, XMAX = 200000;
    var WEIGHT = (function () {
      var a = [], i;
      for (i = 0; i < 6; i++) a.push(8);        // 되풀이 고정되는 자리 — 평행성이 나오는 곳
      for (i = 0; i < 10; i++) a.push(2);       // 가끔 쓰이는 자리
      for (i = 0; i < 23; i++) a.push(0.4);     // 드문 자리
      a.push(0.4);                              // 새 능력 자리 — 길이 깔리면 무게가 커진다
      a[8] = 4; a[12] = 4;                      // 길 까는 두 자리는 중간쯤 자주 쓰인다
      return a;
    })();
    var NEW_OPEN = 0.8;
    var CHECK = [10000, 30000, 60000];

    var st = { nL: 12, mu: 0.2, sbar: 0.065, dil: 100, expo: true, conting: true, seed: 7 };
    var sim = null;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.85 : 0.70; },
      label: '위: 계통별 적응도 궤적과 맞춘 두 모형. 아래 왼쪽: 계통과 자리의 고정 표. 아래 오른쪽: 재연 실험의 출현 비율',
    });
    var ctx = cv.ctx;

    var rGen = api.readout('지난 세대');
    var rDay = api.readout('하루 세대 수');
    var rW = api.readout('평균 적응도');
    var rPow = api.readout('맞춘 거듭제곱 꼴');
    var rHyp = api.readout('맞춘 쌍곡선 꼴');
    var rNew = api.readout('새 능력이 난 계통');

    api.slider({ id: 'mj-ltee-nl', label: '계통 수', min: 1, max: 12, step: 1, value: st.nL,
      format: function (v) { return v.toFixed(0) + ' 계통'; },
      onInput: function (v) { st.nL = Math.round(v); reset(); } });
    api.slider({ id: 'mj-ltee-mu', label: '유익 돌연변이 공급률', min: 0.05, max: 0.6, step: 0.05, value: st.mu,
      format: function (v) { return v.toFixed(2) + ' 건/1000세대'; },
      onInput: function (v) { st.mu = v; reset(); } });
    api.slider({ id: 'mj-ltee-s', label: '효과 크기 평균', min: 0.01, max: 0.12, step: 0.005, value: st.sbar,
      format: function (v) { return (100 * v).toFixed(1) + ' %'; },
      onInput: function (v) { st.sbar = v; reset(); } });
    api.slider({ id: 'mj-ltee-dil', label: '수확 희석 배수', min: 1, max: 3, step: 0.1, value: 2,
      format: function (v) { return Math.round(Math.pow(10, v)) + '배'; },
      onInput: function (v) { st.dil = Math.pow(10, v); readouts(); } });

    var g1 = api.group();
    api.button('1만 세대 진행', function () { advance(10000); }, { primary: true, parent: g1 });
    api.button('처음부터', function () { reset(); }, { parent: g1 });
    var g2 = api.group();
    var bExp = api.button('효과 크기 지수 분포', function () {
      st.expo = !st.expo; bExp.setAttribute('aria-pressed', st.expo ? 'true' : 'false'); reset();
    }, { toggle: true, pressed: st.expo, parent: g2 });
    var bCon = api.button('길 까는 돌연변이 필요', function () {
      st.conting = !st.conting; bCon.setAttribute('aria-pressed', st.conting ? 'true' : 'false'); reset();
    }, { toggle: true, pressed: st.conting, parent: g2 });
    api.button('재연 실험 30회', function () { replay(); }, { parent: g2 });

    /* ── 난수 ── */
    function mulberry(s) {
      return function () {
        s |= 0; s = s + 0x6D2B79F5 | 0;
        var t = Math.imul(s ^ s >>> 15, 1 | s);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }

    function newLine() { return { w: 1, fixed: new Array(LOCI).fill(false), hasNew: false, newGen: 0, traj: [] }; }

    function reset() {
      sim = { gen: 0, R: mulberry(st.seed), lines: [], snaps: [], replay: null, fit: null };
      for (var i = 0; i < st.nL; i++) sim.lines.push(newLine());
      readouts(); draw();
    }

    function effect(R) {
      if (!st.expo) return st.sbar;
      var u = R() || 1e-12;
      return -st.sbar * Math.log(u);
    }

    /* 한 계통에서 STEP 세대 동안 일어나는 고정 사건 */
    function stepLine(L, R, conting) {
      var lam = st.mu * STEP / 1000, k = 0;
      // 작은 평균의 푸아송
      var p = 1, e = Math.exp(-lam);
      do { k++; p *= R(); } while (p > e);
      k = k - 1;
      for (var q = 0; q < k; q++) {
        var tot = 0, i;
        for (i = 0; i < LOCI; i++) {
          if (L.fixed[i]) continue;
          tot += wOf(i);
        }
        if (tot <= 0) return;
        var x = R() * tot, pick = -1;
        for (i = 0; i < LOCI; i++) {
          if (L.fixed[i]) continue;
          x -= wOf(i);
          if (x <= 0) { pick = i; break; }
        }
        if (pick < 0) return;
        L.fixed[pick] = true;
        var s0 = effect(R) * (pick === NEW ? 1.6 : 1);
        var sEff = s0 * Math.exp(-(L.w - 1) / 0.30);        // 수확 체감
        L.w *= (1 + sEff);
        if (pick === NEW) { L.hasNew = true; L.newGen = L.newGen || 0; }
      }

      // 길 까는 돌연변이가 다 깔려야 새 능력 자리의 무게가 커진다.
      function wOf(j) {
        if (j !== NEW) return WEIGHT[j];
        if (!conting) return NEW_OPEN;
        return (L.fixed[PRE[0]] && L.fixed[PRE[1]]) ? NEW_OPEN : 0;
      }
    }

    function advance(by) {
      if (!sim) reset();
      var target = Math.min(MAXGEN, sim.gen + by);
      while (sim.gen < target) {
        sim.gen += STEP;
        for (var i = 0; i < sim.lines.length; i++) {
          var L = sim.lines[i], before = L.hasNew;
          stepLine(L, sim.R, st.conting);
          if (!before && L.hasNew) L.newGen = sim.gen;
          L.traj.push([sim.gen, L.w]);
        }
        for (var c = 0; c < CHECK.length; c++) {
          if (sim.gen === CHECK[c]) {
            sim.snaps[c] = sim.lines.map(function (L) {
              return { w: L.w, fixed: L.fixed.slice(), pre: (L.fixed[PRE[0]] ? 1 : 0) + (L.fixed[PRE[1]] ? 1 : 0) };
            });
          }
        }
      }
      fit(); readouts(); draw();
    }

    /* 평균 궤적에 두 모형을 맞춘다 (격자 탐색 최소 제곱) */
    function meanTraj() {
      var m = [], n = sim.lines.length, len = sim.lines[0] ? sim.lines[0].traj.length : 0;
      for (var k = 0; k < len; k++) {
        var s = 0;
        for (var i = 0; i < n; i++) s += sim.lines[i].traj[k][1];
        m.push([sim.lines[0].traj[k][0], s / n]);
      }
      return m;
    }
    function sse(m, f) { var s = 0; for (var i = 0; i < m.length; i++) { var d = f(m[i][0]) - m[i][1]; s += d * d; } return s; }
    function fit() {
      var m = meanTraj();
      if (m.length < 5) { sim.fit = null; return; }
      var best = null, a, b, c, d, i, j;
      for (i = 0; i < 16; i++) {
        a = 0.04 + i * 0.02;
        for (j = 0; j < 22; j++) {
          b = Math.pow(10, -4.2 + j * 0.12);
          var fa = a, fb = b;
          var e1 = sse(m, function (t) { return Math.pow(1 + fb * t, fa); });
          if (!best || e1 < best.e) best = { e: e1, a: fa, b: fb };
        }
      }
      var best2 = null;
      for (i = 0; i < 24; i++) {
        c = 0.08 + i * 0.09;
        for (j = 0; j < 22; j++) {
          d = Math.pow(10, 2.6 + j * 0.1);
          var fc = c, fd = d;
          var e2 = sse(m, function (t) { return 1 + fc * t / (t + fd); });
          if (!best2 || e2 < best2.e) best2 = { e: e2, c: fc, d: fd };
        }
      }
      sim.fit = { pow: best, hyp: best2, mean: m };
    }

    /* 재연 실험: 동결 시료를 해동해 다시 돌린다 */
    function replay() {
      if (!sim || sim.snaps.length === 0) { draw(); return; }
      var R = mulberry(st.seed ^ 0x5bf03635), out = [];
      for (var c = 0; c < CHECK.length; c++) {
        var snap = sim.snaps[c];
        if (!snap) { out.push(null); continue; }
        // 새 능력이 난 계통(없으면 길이 가장 많이 깔린 계통)의 동결 시료에서 다시 돌린다.
        var focal = -1, i;
        for (i = 0; i < sim.lines.length; i++) if (sim.lines[i].hasNew) { focal = i; break; }
        if (focal < 0) { focal = 0; for (i = 1; i < snap.length; i++) if (snap[i].pre > snap[focal].pre) focal = i; }
        if (snap[focal].fixed[NEW]) { out.push({ tries: 30, hits: 30, already: true }); continue; }
        var hits = 0, tries = 30;
        for (var k = 0; k < tries; k++) {
          var L = { w: snap[focal].w, fixed: snap[focal].fixed.slice(), hasNew: false, newGen: 0, traj: [] };
          for (var gg = 0; gg < 40000; gg += STEP) stepLine(L, R, st.conting);
          if (L.hasNew) hits++;
        }
        out.push({ tries: tries, hits: hits });
      }
      sim.replay = out;
      draw();
    }

    function readouts() {
      var gpd = Math.log(st.dil) / Math.log(2);
      rDay.set(gpd.toFixed(2) + ' 세대/일');
      if (!sim) { rGen.set('0 세대'); rW.set('1.000'); rPow.set('아직 없음'); rHyp.set('아직 없음'); rNew.set('0 계통'); return; }
      var days = sim.gen / gpd;
      rGen.set(sim.gen.toLocaleString('en-US') + ' 세대 (약 ' + (days / 365).toFixed(1) + '년)');
      var s = 0, nn = 0;
      for (var i = 0; i < sim.lines.length; i++) { s += sim.lines[i].w; nn++; }
      rW.set((s / nn).toFixed(3));
      if (sim.fit) {
        rPow.set('a = ' + sim.fit.pow.a.toFixed(2) + ', b = ' + sim.fit.pow.b.toExponential(1));
        rHyp.set('상한 1 + c = ' + (1 + sim.fit.hyp.c).toFixed(2));
      } else { rPow.set('아직 없음'); rHyp.set('아직 없음'); }
      var cnt = 0;
      for (i = 0; i < sim.lines.length; i++) if (sim.lines[i].hasNew) cnt++;
      rNew.set(cnt + ' 계통');
    }

    /* ── 그리기 ── */
    function panels() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return { top: { x: 48, y: 24, w: w - 62, h: h * 0.26 },
          grid: { x: 48, y: h * 0.46, w: w - 70, h: h * 0.21 },
          rep: { x: 48, y: h * 0.745, w: w - 70, h: h * 0.155 } };
      }
      return { top: { x: 54, y: 22, w: w - 72, h: h * 0.37 },
        grid: { x: 54, y: h * 0.62, w: (w - 110) * 0.56, h: h * 0.26 },
        rep: { x: 54 + (w - 110) * 0.68, y: h * 0.62, w: (w - 110) * 0.32, h: h * 0.26 } };
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, P = panels();
      ctx.clearRect(0, 0, w, h);
      ctx.font = '11px ' + T.fontBody;
      drawTraj(T, P.top);
      drawGrid(T, P.grid);
      drawReplay(T, P.rep);
    }

    function drawTraj(T, r) {
      var i, k, mx = 1.5;
      if (sim) {
        for (k = 0; k < sim.lines.length; k++) {
          var Lk = sim.lines[k];
          for (i = 0; i < Lk.traj.length; i++) if (Lk.traj[i][1] > mx) mx = Lk.traj[i][1];
        }
        if (sim.fit) {
          mx = Math.max(mx, Math.pow(1 + sim.fit.pow.b * XMAX, sim.fit.pow.a), 1 + sim.fit.hyp.c);
        }
      }
      var WTOP = Math.min(4, Math.max(2, 1 + Math.ceil((mx * 1.06 - 1) / 0.25) * 0.25));
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      if (sim && sim.gen > 0) {
        ctx.fillStyle = T.figSoftBlue; ctx.globalAlpha = 0.5;
        ctx.fillRect(r.x, r.y, r.w * sim.gen / XMAX, r.h); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (i = 0; i <= 4; i++) {
        var gv = i * 50000, tx = r.x + r.w * gv / XMAX;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(tx, r.y + r.h); ctx.lineTo(tx, r.y + r.h + 4); ctx.stroke();
        ctx.fillText(i === 0 ? '0' : (5 * i + '만'), tx, r.y + r.h + 16);
      }
      ctx.textAlign = 'right';
      var nTick = Math.round((WTOP - 1) / 0.25);
      for (i = 0; i <= nTick; i++) {
        var wv = 1 + i * 0.25, ty = r.y + r.h * (1 - (wv - 1) / (WTOP - 1));
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(r.x - 4, ty); ctx.lineTo(r.x, ty); ctx.stroke();
        ctx.fillText(wv.toFixed(2), r.x - 6, ty + 4);
      }
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText('상대 적응도 w', r.x - 4, r.y - 8);
      ctx.textAlign = 'center';
      ctx.fillText('세대 수', r.x + r.w / 2, r.y + r.h + 30);
      function py(wv) { return r.y + r.h * (1 - Math.min(Math.max(wv - 1, 0), WTOP - 1) / (WTOP - 1)); }
      function px(g) { return r.x + r.w * g / XMAX; }
      if (!sim || sim.gen === 0) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText(cv.w < 560 ? '「1만 세대 진행」을 눌러 보자'
          : '「1만 세대 진행」을 누르면 계통마다의 궤적이 여기에 쌓인다', r.x + r.w / 2, r.y + r.h / 2);
        return;
      }
      for (k = 0; k < sim.lines.length; k++) {
        var L = sim.lines[k];
        ctx.strokeStyle = L.hasNew ? T.figViolet : T.figMuted;
        ctx.lineWidth = L.hasNew ? 2.2 : 1.2;
        ctx.globalAlpha = L.hasNew ? 1 : 0.75;
        ctx.beginPath(); ctx.moveTo(px(0), py(1));
        for (i = 0; i < L.traj.length; i++) ctx.lineTo(px(L.traj[i][0]), py(L.traj[i][1]));
        ctx.stroke();
        if (L.hasNew && L.newGen) {
          ctx.globalAlpha = 1; ctx.fillStyle = T.figViolet;
          ctx.beginPath(); ctx.arc(px(L.newGen), py(L.traj[Math.max(0, Math.round(L.newGen / STEP) - 1)][1]), 4, 0, 6.2832); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (sim.fit) {
        var f = sim.fit;
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
        for (i = 0; i <= 120; i++) {
          var t1 = XMAX * i / 120, v1 = Math.pow(1 + f.pow.b * t1, f.pow.a);
          if (i === 0) ctx.moveTo(px(t1), py(v1)); else ctx.lineTo(px(t1), py(v1));
        }
        ctx.stroke();
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.4; ctx.setLineDash([7, 4]); ctx.beginPath();
        for (i = 0; i <= 120; i++) {
          var t2 = XMAX * i / 120, v2 = 1 + f.hyp.c * t2 / (t2 + f.hyp.d);
          if (i === 0) ctx.moveTo(px(t2), py(v2)); else ctx.lineTo(px(t2), py(v2));
        }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(r.x, py(1 + f.hyp.c)); ctx.lineTo(r.x + r.w, py(1 + f.hyp.c)); ctx.stroke();
        ctx.setLineDash([]);
        // 범례는 칸 밖(가로축 아래)에 둔다 — 칸 안에 두면 궤적과 상한선을 가린다
        ctx.textAlign = 'left';
        var lg = [[T.figBlue, '실선 = 맞춘 거듭제곱 꼴'],
          [T.figAmber, '점선 = 맞춘 쌍곡선 꼴과 그 상한'],
          [T.figViolet, '굵은 선 = 새 능력이 난 계통'],
          [T.figMuted, '옅게 칠한 구간 = 모의한 구간, 그 오른쪽 = 외삽']];
        var narrow = cv.w < 560, ly = r.y + r.h + 46;
        if (narrow) lg.length = 3;           // 좁은 화면에서는 세 줄까지 — 넷째 줄은 캡션에 이미 있다
        for (i = 0; i < lg.length; i++) {
          ctx.fillStyle = lg[i][0];
          if (narrow) ctx.fillText(lg[i][1], r.x, ly + i * 14);
          else ctx.fillText(lg[i][1], r.x + (i % 2) * (r.w / 2), ly + ((i / 2) | 0) * 15);
        }
      }
    }

    function drawGrid(T, r) {
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('계통(세로) × 자리(가로)의 고정 표', r.x - 4, r.y - 8);
      var n = sim ? sim.lines.length : st.nL;
      var cw = r.w / LOCI, chh = r.h / Math.max(n, 1);
      for (var i = 0; i < n; i++) {
        for (var j = 0; j < LOCI; j++) {
          var on = sim && sim.lines[i].fixed[j];
          ctx.fillStyle = on ? (j === NEW ? T.figViolet : T.figBlue) : T.figPanel;
          ctx.fillRect(r.x + j * cw + 0.5, r.y + i * chh + 0.5, cw - 1, chh - 1);
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
          ctx.strokeRect(r.x + j * cw + 0.5, r.y + i * chh + 0.5, cw - 1, chh - 1);
        }
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('자주 쓰이는 자리 →', r.x + cw * 3, r.y + r.h + 14);
      ctx.fillStyle = T.figViolet;
      ctx.fillText('새 능력', r.x + cw * (NEW + 0.5), r.y + r.h + 28);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(r.x + cw * (NEW + 0.5), r.y + r.h + 2); ctx.lineTo(r.x + cw * (NEW + 0.5), r.y + r.h + 16); ctx.stroke();
    }

    function drawReplay(T, r) {
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('재연 실험 — 새 능력이 난 비율', r.x - 4, r.y - 8);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      for (var i = 0; i <= 2; i++) {
        var v = i * 0.5, py = r.y + r.h * (1 - v);
        ctx.beginPath(); ctx.moveTo(r.x - 4, py); ctx.lineTo(r.x, py); ctx.stroke();
        ctx.fillText(v.toFixed(1), r.x - 6, py + 4);
      }
      if (!sim || !sim.replay) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('동결 시료가 쌓인 뒤', r.x + r.w / 2, r.y + r.h / 2 - 8);
        ctx.fillText('「재연 실험 30회」', r.x + r.w / 2, r.y + r.h / 2 + 8);
        return;
      }
      var bw = r.w / CHECK.length;
      for (i = 0; i < CHECK.length; i++) {
        var q = sim.replay[i], bx = r.x + i * bw + bw * 0.2;
        ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
        ctx.fillText((CHECK[i] / 10000) + '만', r.x + i * bw + bw / 2, r.y + r.h + 16);
        if (!q) { ctx.fillText('시료 없음', r.x + i * bw + bw / 2, r.y + r.h / 2); continue; }
        var frac = q.hits / q.tries, hh = frac * r.h;
        ctx.fillStyle = T.figViolet;
        ctx.fillRect(bx, r.y + r.h - hh, bw * 0.6, hh);
        var ins = hh > r.h * 0.8;
        ctx.fillStyle = ins ? T.figPaper : T.figInk;
        ctx.fillText(q.already ? '이미 남' : (q.hits + '/' + q.tries),
          r.x + i * bw + bw / 2, r.y + r.h - hh + (ins ? 15 : -6));
      }
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      ctx.fillText('해동한 시료의 세대', r.x + r.w / 2, r.y + r.h + 30);
    }

    api.onResize(draw);
    api.onTheme(draw);
    reset();
  },
});
