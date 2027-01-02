/* 진화생물학 6 적응의 진화: 되풀이 죄수의 딜레마 전략 토너먼트 — 기억 1 전략들의 맞대결 평균 보수 행렬,
   그 행렬로 돌린 복제자 동역학, 팃포탯 안정 문턱 (T−R)/(T−P), 그리고 오류율에 따른 전략 역전 */
Sims.register('mj-ipd-tournament', {
  title: '되풀이 죄수의 딜레마 토너먼트 — 오류율이 승자를 바꾼다',
  caption: '여섯 전략이 모두 서로 맞붙은 평균 보수를 행렬로 구하고, 그 행렬로 복제자 동역학을 돌린다. 「재생」을 눌러야 빈도 기록이 그려지기 시작한다(처음에는 비어 있다). ' +
    '연속 확률 w 를 팃포탯 안정 문턱 (T−R)/(T−P) 아래로 내리면 배신이 번지고, 위로 올리면 보복 전략이 버틴다. ' +
    '이 실험대의 핵심은 오류율이다 — 오류가 0 이면 팃포탯이 버티지만, 오류율을 몇 퍼센트만 올려도 두 팃포탯이 서로 보복하는 고리에 빠져 너그러운 팃포탯과 파블로프에게 자리를 내준다. ' +
    '가정: 보상 R = 3, 호구 S = 0 으로 고정하고 유혹 T 와 처벌 P 만 바꾼다(2R > T + S 가 깨지면 경고가 뜬다). 전략은 모두 바로 앞 판만 기억하며, 맞대결 보수는 네 상태의 전이 확률로 정확히 계산한다(난수를 쓰지 않아 같은 설정이면 늘 같은 결과다). 용서 확률은 0.3 이다.',
  init: function (api) {
    var R = 3, S = 0, GF = 0.3;
    var NM = ['항상 협력', '항상 배신', '팃포탯', '너그러운 팃포탯', '파블로프', '무작위'];
    var KEY = ['가', '나', '다', '라', '마', '바'];
    var PV = [[1, 1, 1, 1], [0, 0, 0, 0], [1, 0, 1, 0], [1, GF, 1, GF], [1, 0, 0, 1], [0.5, 0.5, 0.5, 0.5]];
    var FIRST = [1, 0, 1, 1, 1, 0.5];
    var PRESETS = [
      { nm: '고르게', x: [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6] },
      { nm: '배신자 우세', x: [0.06, 0.70, 0.06, 0.06, 0.06, 0.06] },
      { nm: '협력자 우세', x: [0.40, 0.05, 0.20, 0.15, 0.15, 0.05] }
    ];
    var st = { T: 5, P: 1, w: 0.90, e: 0.00, pre: 0, t: 0, run: false, x: PRESETS[0].x.slice() };
    var hist = [], TMAX = 120;
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.14 : 0.64; },
      label: '왼쪽 위: 여섯 전략의 맞대결 평균 보수 행렬. 왼쪽 아래: 연속 확률과 팃포탯 안정 문턱의 비교 막대. 오른쪽 위: 전략 빈도의 세대별 기록. 오른쪽 아래: 지금의 조성 막대'
    });
    var ctx = cv.ctx;
    var rTh = api.readout('팃포탯 안정 문턱 w '), rCond = api.readout('딜레마 조건 '),
        rTop = api.readout('지금 1위 '), rGen = api.readout('세대 ');

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-ipd-tournament-t', label: '유혹 T', min: 3.5, max: 7, step: 0.1, value: st.T,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.T = v; reset(); } });
    api.slider({ parent: g1, id: 'mj-ipd-tournament-p', label: '처벌 P', min: 0.2, max: 2.8, step: 0.1, value: st.P,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.P = v; reset(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-ipd-tournament-w', label: '연속 확률 w', min: 0.1, max: 0.95, step: 0.01, value: st.w,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.w = v; reset(); } });
    api.slider({ parent: g2, id: 'mj-ipd-tournament-e', label: '실행 오류율', min: 0, max: 0.1, step: 0.005, value: st.e,
      format: function (v) { return (v * 100).toFixed(1) + ' %'; }, onInput: function (v) { st.e = v; reset(); } });
    var g3 = api.group();
    var bRun = api.button('재생', function (b) {
      st.run = !st.run;
      if (st.run) { loop.play(); b.textContent = '멈춤'; } else { loop.pause(); b.textContent = '재생'; }
    }, { primary: true, parent: g3 });
    api.button('20세대 진행', function () { step(20); draw(); }, { parent: g3 });
    var bPre = api.button('초기 조성: 고르게', function (b) {
      st.pre = (st.pre + 1) % PRESETS.length;
      b.textContent = '초기 조성: ' + PRESETS[st.pre].nm;
      reset();
    }, { parent: g3 });
    api.button('처음으로', function () { reset(); }, { parent: g3 });

    /* ── 맞대결 평균 보수(기억 1, 네 상태 전이로 정확히) ── */
    var MAT = null;
    function pc(i, s) { var p = PV[i][s]; return p * (1 - st.e) + (1 - p) * st.e; }
    var SWAP = [0, 2, 1, 3];
    function pay(i, j) {
      var pv = [R, S, st.T, st.P];                 /* CC, CD, DC, DD (i 기준) */
      var ai = FIRST[i] * (1 - st.e) + (1 - FIRST[i]) * st.e;
      var aj = FIRST[j] * (1 - st.e) + (1 - FIRST[j]) * st.e;
      var d = [ai * aj, ai * (1 - aj), (1 - ai) * aj, (1 - ai) * (1 - aj)];
      var acc = 0, wk = 1, norm = 0, k, s, nd;
      for (k = 0; k < 500; k++) {
        for (s = 0; s < 4; s++) acc += wk * d[s] * pv[s];
        norm += wk;
        if (wk < 1e-12) break;
        nd = [0, 0, 0, 0];
        for (s = 0; s < 4; s++) {
          if (d[s] === 0) continue;
          var a = pc(i, s), b = pc(j, SWAP[s]);
          nd[0] += d[s] * a * b; nd[1] += d[s] * a * (1 - b);
          nd[2] += d[s] * (1 - a) * b; nd[3] += d[s] * (1 - a) * (1 - b);
        }
        d = nd; wk *= st.w;
      }
      return acc / norm;
    }
    function build() {
      MAT = [];
      for (var i = 0; i < 6; i++) { MAT.push([]); for (var j = 0; j < 6; j++) MAT[i].push(pay(i, j)); }
    }
    function step(n) {
      for (var g = 0; g < n && st.t < TMAX; g++) {
        var pi = [], mean = 0, i, j;
        for (i = 0; i < 6; i++) {
          var v = 0;
          for (j = 0; j < 6; j++) v += st.x[j] * MAT[i][j];
          pi.push(v); mean += st.x[i] * v;
        }
        var nx = [], tot = 0;
        for (i = 0; i < 6; i++) { var y = mean > 1e-9 ? st.x[i] * pi[i] / mean : st.x[i]; nx.push(y); tot += y; }
        for (i = 0; i < 6; i++) st.x[i] = nx[i] / tot;
        st.t += 1;
        hist.push(st.x.slice());
      }
      if (st.t >= TMAX) { st.run = false; loop.pause(); bRun.textContent = '재생'; }
    }
    function reset() {
      st.x = PRESETS[st.pre].x.slice(); st.t = 0; hist.length = 0;
      st.run = false; loop.pause(); bRun.textContent = '재생';
      build(); draw();
    }
    var loop = api.loop(function (dt) { if (dt > 0) { step(Math.min(3, Math.max(1, Math.round(dt * 25)))); draw(); } });
    loop.pause();

    function cols(T) { return [T.figGreen, T.figRed, T.figBlue, T.figTeal, T.figViolet, T.figMuted]; }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, i, j;
      if (!MAT) build();
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var narrow = W < 560;
      var CC = cols(T);
      var lw = narrow ? W : W * 0.50;

      /* ── 보수 행렬 ── */
      var cw = Math.min(42, (lw - 74) / 6), ch = 23;
      var gx = 56, gy = narrow ? 34 : 44;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('맞대결 평균 보수(한 판당)', 8, gy - 12);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      for (j = 0; j < 6; j++) ctx.fillText(KEY[j], gx + cw * j + cw / 2, gy + 10);
      var lo = 9, hi = 0;
      for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) { lo = Math.min(lo, MAT[i][j]); hi = Math.max(hi, MAT[i][j]); }
      for (i = 0; i < 6; i++) {
        ctx.textAlign = 'right'; ctx.fillStyle = CC[i]; ctx.font = 'bold 11px ' + T.fontBody;
        ctx.fillText(KEY[i], gx - 6, gy + 18 + ch * (i + 1) - 6);
        for (j = 0; j < 6; j++) {
          var x = gx + cw * j, y = gy + 16 + ch * i;
          var f = (MAT[i][j] - lo) / (hi - lo + 1e-9);
          ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, cw, ch);
          ctx.globalAlpha = 0.12 + 0.5 * f; ctx.fillStyle = T.figAccent; ctx.fillRect(x, y, cw, ch); ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.strokeRect(x, y, cw, ch);
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText(MAT[i][j].toFixed(2), x + cw / 2, y + 16);
        }
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('가로: 상대 / 세로: 자기', gx - 48, gy + 16 + ch * 6 + 16);

      /* ── 범례 ── */
      var ly = gy + 16 + ch * 6 + 32;
      for (i = 0; i < 6; i++) {
        var lx = gx - 48 + (i % 2) * (lw / 2 - 4);
        var yy = ly + Math.floor(i / 2) * 18;
        ctx.fillStyle = CC[i]; ctx.fillRect(lx, yy, 16, 4);
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(KEY[i] + ' ' + NM[i], lx + 22, yy + 5);
      }

      /* ── 문턱 막대 ── */
      var th = (st.T - R) / (st.T - st.P);
      var bx0 = 8, bx1 = lw - 16, by = ly + 76;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('연속 확률과 팃포탯 안정 문턱', bx0, by - 10);
      ctx.fillStyle = T.figPanel; ctx.fillRect(bx0, by, bx1 - bx0, 16);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx0, by, bx1 - bx0, 16);
      ctx.fillStyle = st.w >= th ? T.figGreen : T.figRed;
      ctx.fillRect(bx0, by, (bx1 - bx0) * st.w, 16);
      var tx = bx0 + (bx1 - bx0) * Math.min(1, Math.max(0, th));
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(tx, by - 5); ctx.lineTo(tx, by + 21); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('문턱 ' + th.toFixed(2), Math.min(bx1 - 26, Math.max(bx0 + 26, tx)), by + 34);
      ctx.textAlign = 'left';
      ctx.fillText('w = ' + st.w.toFixed(2), bx0, by + 50);
      if (2 * R <= st.T + S) {
        ctx.fillStyle = T.figRed; ctx.font = 'bold 11px ' + T.fontBody;
        ctx.fillText('경고: 2R > T + S 가 깨졌다 — 되풀이 딜레마가 아니다', bx0, by + 68);
      }

      /* ── 빈도 기록 ── */
      var rx0 = narrow ? 50 : lw + 48, rx1 = W - 14;
      var ry1 = narrow ? H * 0.56 : 44, ry0 = narrow ? H * 0.745 : H * 0.56;
      function X(v) { return rx0 + v / TMAX * (rx1 - rx0); }
      function Y(v) { return ry0 + v * (ry1 - ry0); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0), Y(1)); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(TMAX), Y(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 40, 80, 120].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk; ctx.moveTo(X(v), Y(0)); ctx.lineTo(X(v), Y(0) + 4); ctx.stroke();
        ctx.fillText(String(v), X(v), Y(0) + 15);
      });
      ctx.fillText('세대', (X(0) + X(TMAX)) / 2, Y(0) + 30);
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk; ctx.moveTo(X(0) - 4, Y(v)); ctx.lineTo(X(0), Y(v)); ctx.stroke();
        ctx.fillText(v.toFixed(1), X(0) - 6, Y(v) + 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('전략 빈도의 기록', X(0) - 2, Y(1) - 10);
      if (hist.length < 2) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('「재생」을 누르면 기록이 그려진다', (X(0) + X(TMAX)) / 2, Y(0.55));
      } else {
        for (i = 0; i < 6; i++) {
          ctx.save(); ctx.strokeStyle = CC[i]; ctx.lineWidth = 2.2; ctx.beginPath();
          for (j = 0; j < hist.length; j++) {
            if (j === 0) ctx.moveTo(X(1), Y(hist[0][i])); else ctx.lineTo(X(j + 1), Y(hist[j][i]));
          }
          ctx.stroke(); ctx.restore();
        }
        var lastH = hist[hist.length - 1], ord = [0, 1, 2, 3, 4, 5].sort(function (a, b) { return lastH[b] - lastH[a]; });
        ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'right';
        for (i = 0; i < 2; i++) {
          ctx.fillStyle = CC[ord[i]];
          ctx.fillText(NM[ord[i]], X(TMAX) - 2, Y(Math.min(0.96, Math.max(0.06, lastH[ord[i]]))) - 6 + i * 14);
        }
      }

      /* ── 지금의 조성 ── */
      var cy0 = narrow ? H - 38 : H - 54, bw2 = (rx1 - rx0) / 6 * 0.7;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('지금의 조성', rx0 - 2, cy0 - 74);
      for (i = 0; i < 6; i++) {
        var bxx = rx0 + (rx1 - rx0) / 6 * (i + 0.5) - bw2 / 2;
        var hgt = st.x[i] * 56;
        ctx.fillStyle = CC[i]; ctx.fillRect(bxx, cy0 - hgt, bw2, hgt);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.strokeRect(bxx, cy0 - 56, bw2, 56);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(KEY[i], bxx + bw2 / 2, cy0 + 14);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath();
      ctx.moveTo(rx0, cy0); ctx.lineTo(rx1, cy0); ctx.stroke();

      rTh.set(th.toFixed(3) + '  (= (T − R) / (T − P))');
      rCond.set('2R = ' + (2 * R).toFixed(1) + ' / T + S = ' + (st.T + S).toFixed(1) + (2 * R > st.T + S ? '  (충족)' : '  (깨짐)'));
      var best = 0, lo = st.x[0], hi = st.x[0];
      for (i = 1; i < 6; i++) {
        if (st.x[i] > st.x[best]) best = i;
        if (st.x[i] < lo) lo = st.x[i];
        if (st.x[i] > hi) hi = st.x[i];
      }
      rTop.set(hi - lo < 1e-6 ? '아직 모두 같다' : NM[best] + '  ' + (st.x[best] * 100).toFixed(1) + ' %');
      rGen.set(st.t + ' / ' + TMAX);
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
