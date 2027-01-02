/* 발생생물학 5 ②⑤⑥ 형성체 이식 모의실험 — 길항제의 자리·세기·결합 상수를 바꾸며 자유 BMP 기울기와 운명 지도가 어떻게 달라지는지 본다 */
Sims.register('mj-organizer-graft-sim', {
  title: '형성체 이식 모의실험 — 길항제가 운명 지도를 그린다',
  caption: '개구리 낭배의 등배 단면을 반지름 600 μm 의 원으로 두고, 둘레 좌표를 따라 BMP 와 길항제의 확산–분해 정류 상태를 각각 푼 뒤(BMP 는 배쪽 반에서 분비되지만 멀리 퍼져 총량이 거의 고르고, 길항제의 길이 상수는 150 μm 다) ' +
    '자리마다 경쟁 결합 [C]² − (B_T + A_T + K_d)[C] + B_T·A_T = 0 을 풀어 자유 BMP 를 구한다. 운명은 자유 BMP 가 0.80 nM 보다 높으면 표피, 0.20 nM 보다 낮으면 신경판, 그 사이는 신경판 경계로 칠한다(모형 문턱). ' +
    '길항제의 생성과 분해를 BMP 와 따로 풀고 복합체의 이동(셔틀링)은 넣지 않은 설명용 모형이며, 농도와 문턱은 가상의 값이다. ' +
    '세 처리 단추를 눌러 보라 — 자외선은 길항제를 0 으로(배쪽화), 리튬은 둘레 전체에서 길항제를 내게(등쪽화), 두 번째 형성체 이식은 반대쪽에 분비원을 하나 더 놓아(이차 축) ② 의 표현형을 재현한다. ' +
    '결합 상수를 작게 할수록 길항제 분포는 그대로인데 자유 BMP 의 경계만 날카로워지는 것(유효 힐 계수 증가)이 ⑥ 의 핵심이다.',
  init: function (api) {
    var R = 600, N = 240;                       // 반지름 μm, 둘레 격자 수
    var LB = 3000, LA = 150;                    // 길이 상수 μm (BMP 는 멀리 퍼져 총량이 거의 고르다)
    var TH_HI = 0.80, TH_LO = 0.20;             // 자유 BMP 운명 문턱 (nM)
    var D0 = { pos: 0, size: 60, aStr: 10, kd: 0.1, bStr: 2.0 };
    var P = { pos: D0.pos, size: D0.size, aStr: D0.aStr, kd: D0.kd, bStr: D0.bStr };
    var mode = 'normal';

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.75 : 0.72; },
      label: '위는 둘레를 따라 그린 총 BMP·길항제·자유 BMP 농도 곡선과 운명 지도 띠, 아래는 같은 운명을 입힌 배아 단면',
    });
    var ctx = cv.ctx;
    var rMode = api.readout('처리  '), rBnd = api.readout('표피 경계  '),
        rHill = api.readout('유효 힐 계수  '), rFrac = api.readout('운명 비율  ');

    /* ── 둘레 위 상자 분포의 확산–분해 정류 상태 (푸리에 급수로 정확히) ──
       D c'' − k c + s = 0,  s 는 상자들의 합.  모드 m 에서 c_m = s_m / (k (1 + (L m / R)²)).
       넓은 상자 안쪽에서는 c → s/k 이므로 s/k 를 '분비 세기(nM)' 로 쓴다. */
    var M = 80;
    function boxField(boxes, lam, amp) {
      var out = new Float64Array(N);
      if (!boxes.length || amp === 0) return out;
      // 소스의 푸리에 계수 (s/k = amp 로 규격화)
      var a0 = 0, cosC = new Float64Array(M + 1), sinC = new Float64Array(M + 1);
      for (var b = 0; b < boxes.length; b++) {
        var c0 = boxes[b][0], hw = boxes[b][1] / 2;       // 중심·반폭 (라디안)
        a0 += amp * (2 * hw) / (2 * Math.PI);
        for (var m = 1; m <= M; m++) {
          var g = amp * (2 * Math.sin(m * hw) / (m * Math.PI));
          cosC[m] += g * Math.cos(m * c0); sinC[m] += g * Math.sin(m * c0);
        }
      }
      for (var i = 0; i < N; i++) {
        var th = 2 * Math.PI * i / N, s = a0;
        for (var m2 = 1; m2 <= M; m2++) {
          var den = 1 + Math.pow(lam * m2 / R, 2);
          s += (cosC[m2] * Math.cos(m2 * th) + sinC[m2] * Math.sin(m2 * th)) / den;
        }
        out[i] = Math.max(0, s);
      }
      return out;
    }

    function freeB(BT, AT, Kd) {
      var S = BT + AT + Kd;
      var disc = Math.max(0, S * S - 4 * BT * AT);
      return Math.max(0, BT - (S - Math.sqrt(disc)) / 2);
    }

    /* θ = 0 은 등쪽(그림의 왼쪽), θ = π 는 배쪽(그림의 오른쪽) */
    function state() {
      var size = P.size * Math.PI / 180;
      var org = P.pos * Math.PI / 180;            // 형성체 중심(등쪽에서 잰 각)
      var aBoxes = [[org, size]], aAmp = P.aStr;
      if (mode === 'uv') { aBoxes = []; aAmp = 0; }
      else if (mode === 'li') { aBoxes = [[0, 2 * Math.PI * 0.999]]; }
      else if (mode === 'graft') { aBoxes = [[org, size], [org + Math.PI, size]]; }
      var AT = boxField(aBoxes, LA, aAmp);
      var BT = boxField([[Math.PI, Math.PI]], LB, P.bStr * 2);  // 배쪽 반에서 분비하되 멀리 퍼져 총량이 거의 bStr 로 고르다
      var B = new Float64Array(N), fate = new Int8Array(N);
      for (var i = 0; i < N; i++) {
        B[i] = freeB(BT[i], AT[i], P.kd);
        fate[i] = B[i] > TH_HI ? 2 : (B[i] < TH_LO ? 0 : 1);
      }
      return { AT: AT, BT: BT, B: B, fate: fate };
    }

    /* 표피 경계(자유 BMP 가 TH_HI 를 지나는 자리)와 그 자리의 유효 힐 계수 */
    function boundary(S) {
      var res = [];
      for (var i = 0; i < N; i++) {
        var j = (i + 1) % N;
        if ((S.B[i] - TH_HI) * (S.B[j] - TH_HI) < 0) res.push(i * 360 / N);
      }
      return res;
    }
    /* 길항제 총량이 BMP 총량과 같아지는 자리(화학량론적 문턱)에서 잰 유효 힐 계수 */
    function hillAt(S) {
      var i0 = -1;
      for (var i = 0; i < N; i++) {
        var j = (i + 1) % N;
        if ((S.AT[i] - S.BT[i]) * (S.AT[j] - S.BT[j]) < 0) { i0 = i; break; }
      }
      if (i0 < 0) return null;
      var a = (i0 - 2 + N) % N, b = (i0 + 3) % N;
      if (S.B[a] <= 1e-9 || S.B[b] <= 1e-9 || S.AT[a] <= 1e-9 || S.AT[b] <= 1e-9) return null;
      var dB = Math.log(S.B[b] / S.B[a]), dA = Math.log(S.AT[a] / S.AT[b]);
      if (Math.abs(dA) < 1e-6) return null;
      return Math.abs(dB / dA);
    }

    function rgbOf(c) {
      c = (c || '').trim();
      var m = c.match(/^#([0-9a-f]{6})$/i);
      if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      m = c.match(/^#([0-9a-f]{3})$/i);
      if (m) return [17 * parseInt(m[1][0], 16), 17 * parseInt(m[1][1], 16), 17 * parseInt(m[1][2], 16)];
      m = c.match(/rgba?\(([^)]+)\)/);
      if (m) { var p = m[1].split(','); return [+p[0], +p[1], +p[2]]; }
      return [128, 128, 128];
    }
    function fateCol(T, f) { return f === 2 ? T.figSoftAmber : (f === 1 ? T.figSoftTeal : T.figSoftViolet); }
    function fateEdge(T, f) { return f === 2 ? T.figAmber : (f === 1 ? T.figTeal : T.figViolet); }
    function txt(T, s, x, y, col, al, bold, size) {
      ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody;
      ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }

    function drawCurves(T, x0, y0, w, h, S) {
      var padL = 48, padB = 60, padT = 18, padR = 14;
      var px = x0 + padL, py = y0 + padT, pw = w - padL - padR, ph = h - padT - padB;
      var ymax = 2.4;
      var X = function (i) { return px + pw * i / (N - 1); };
      var Y = function (c) { return py + ph - ph * Math.min(c, ymax) / ymax; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(px, py, pw, ph);
      for (var g = 0; g <= 2.0001; g += 0.5) {
        txt(T, g.toFixed(1), px - 6, Y(g) + 4, T.figMuted, 'right', false, 11);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(px, Y(g)); ctx.lineTo(px + pw, Y(g)); ctx.stroke();
      }
      txt(T, '농도 (nM)', x0 + 2, py - 5, T.figMuted, 'left', false, 11);
      ['등쪽 0°', '90°', '배쪽 180°', '270°', '360°'].forEach(function (lb, q) {
        var xx = px + pw * q / 4;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(xx, py + ph); ctx.lineTo(xx, py + ph + 5); ctx.stroke();
        txt(T, lb, xx, py + ph + 18, T.figMuted, 'center', false, 11);
      });
      function curve(arr, col, wdt, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []);
        ctx.beginPath();
        for (var i = 0; i < N; i++) { if (i) ctx.lineTo(X(i), Y(arr[i])); else ctx.moveTo(X(i), Y(arr[i])); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      var A5 = new Float64Array(N);
      for (var q = 0; q < N; q++) A5[q] = S.AT[q] / 5;
      curve(A5, T.figAmber, 1.8, [4, 3]);
      curve(S.BT, T.figMuted, 1.8, [8, 5]);
      curve(S.B, T.figBlue, 2.8);
      // 문턱선
      [[TH_HI, '표피 문턱'], [TH_LO, '신경판 문턱']].forEach(function (t) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(px, Y(t[0])); ctx.lineTo(px + pw, Y(t[0])); ctx.stroke(); ctx.setLineDash([]);
        txt(T, t[1], px + pw - 4, Y(t[0]) - 4, T.figRed, 'right', false, 11);
      });
      txt(T, '자유 BMP', px + 6, py + 14, T.figBlue, 'left', true, 11);
      txt(T, '길항제 총량 × 1/5', px + 6, py + 30, T.figAmber, 'left', false, 11);
      txt(T, '총 BMP', px + 6, py + 46, T.figMuted, 'left', false, 11);
      // 운명 띠
      var by = py + ph + 32, bh = 20;
      for (var i2 = 0; i2 < N; i2++) {
        ctx.fillStyle = fateCol(T, S.fate[i2]);
        ctx.fillRect(X(i2) - pw / (2 * N), by, pw / N + 1, bh);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(px, by, pw, bh);
      txt(T, '운명', px - 6, by + 15, T.figMuted, 'right', false, 11);
    }

    function drawSection(T, x0, y0, w, h, S) {
      var cx = x0 + w / 2, cy = y0 + h / 2 + 10, rr = Math.min(w, h) / 2 - 46;
      // 운명을 입힌 둘레 고리
      for (var i = 0; i < N; i++) {
        var a0 = Math.PI - 2 * Math.PI * i / N - Math.PI / N;     // θ=0 → 왼쪽(등쪽)
        var a1 = a0 - 2 * Math.PI / N;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, a0, a1, true);
        ctx.arc(cx, cy, rr * 0.76, a1, a0, false);
        ctx.closePath();
        ctx.fillStyle = fateCol(T, S.fate[i]); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.2832);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, rr * 0.76, 0, 6.2832);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.stroke();
      txt(T, '등쪽', cx - rr - 14, cy + 4, T.figInk, 'right', true, 12);
      txt(T, '배쪽', cx + rr + 14, cy + 4, T.figInk, 'left', true, 12);
      // 길항제 분비원 표시
      var size = P.size * Math.PI / 180, org = P.pos * Math.PI / 180;
      var srcs = mode === 'uv' ? [] : (mode === 'li' ? [[0, 2 * Math.PI]] : (mode === 'graft' ? [[org, size], [org + Math.PI, size]] : [[org, size]]));
      srcs.forEach(function (s) {
        var a = Math.PI - s[0], hw = s[1] / 2;
        ctx.beginPath(); ctx.arc(cx, cy, rr + 9, a + hw, a - hw, true);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 5; ctx.stroke();
      });
      txt(T, '바깥 띠 = 길항제 분비원', cx, y0 + h - 8, T.figAmber, 'center', false, 11);
      // 범례
      var lg = [[0, '신경판'], [1, '신경판 경계'], [2, '표피']];
      lg.forEach(function (it, q) {
        var ly = y0 + 28 + q * 20;
        ctx.fillStyle = fateCol(T, it[0]); ctx.strokeStyle = fateEdge(T, it[0]); ctx.lineWidth = 1.3;
        ctx.fillRect(x0 + 6, ly - 10, 18, 13); ctx.strokeRect(x0 + 6, ly - 10, 18, 13);
        txt(T, it[1], x0 + 30, ly + 1, T.figInk, 'left', false, 11);
      });
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, S = state();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      if (w < 560) {
        drawCurves(T, 4, 4, w - 8, h * 0.55, S);
        drawSection(T, 4, h * 0.56, w - 8, h * 0.44, S);
      } else {
        drawCurves(T, 4, 4, w * 0.62 - 8, h - 8, S);
        drawSection(T, w * 0.62, 4, w * 0.38 - 8, h - 8, S);
      }
      var names = { normal: '없음 (정상)', uv: '자외선 처리 — 길항제 분비 0', li: '리튬 처리 — 둘레 전체에서 길항제', graft: '두 번째 형성체 이식' };
      rMode.set(names[mode]);
      var bs = boundary(S);
      rBnd.set(bs.length ? bs.map(function (a) { return Math.round(a) + '°'; }).join(' , ') : '없음');
      var hc = hillAt(S);
      rHill.set(hc === null ? '–  (길항제가 BMP 를 가로지르는 자리가 없다)'
        : hc.toFixed(1) + '   (해리 상수 ' + (P.kd < 1 ? P.kd.toFixed(3) : P.kd.toFixed(2)) + ' nM)');
      var cnt = [0, 0, 0];
      for (var i = 0; i < N; i++) cnt[S.fate[i]]++;
      rFrac.set('신경판 ' + Math.round(cnt[0] / N * 100) + ' % · 경계 ' + Math.round(cnt[1] / N * 100) +
                ' % · 표피 ' + Math.round(cnt[2] / N * 100) + ' %');
    }

    var SD = {};
    function sl(key, label, min, max, st, fmt) {
      SD[key] = api.slider({
        id: 'mj-organizer-graft-sim-' + key, label: label, min: min, max: max, step: st, value: P[key],
        format: fmt, onInput: function (x) { P[key] = x; draw(); },
      });
    }
    sl('pos', '형성체의 각 위치 (등쪽에서, °)', 0, 360, 5, function (v) { return Math.round(v) + '°'; });
    sl('size', '형성체의 크기 (°)', 10, 90, 5, function (v) { return Math.round(v) + '°'; });
    sl('aStr', '길항제 분비 세기 (nM)', 0, 20, 0.5, function (v) { return v.toFixed(1); });
    sl('bStr', 'BMP 분비 세기 (nM)', 0, 5, 0.1, function (v) { return v.toFixed(1); });
    SD.kd = api.slider({
      id: 'mj-organizer-graft-sim-kd', label: '해리 상수 K_d (nM, 로그 눈금)', min: -2, max: 1, step: 0.05, value: Math.log(D0.kd) / Math.LN10,
      format: function (v) { return Math.pow(10, v) < 1 ? Math.pow(10, v).toFixed(3) : Math.pow(10, v).toFixed(2); },
      onInput: function (v) { P.kd = Math.pow(10, v); draw(); },
    });

    var g = api.group();
    function setMode(m) { mode = (mode === m ? 'normal' : m); draw(); }
    api.button('자외선 처리', function () { setMode('uv'); }, { parent: g });
    api.button('리튬 처리', function () { setMode('li'); }, { parent: g });
    api.button('두 번째 형성체 이식', function () { setMode('graft'); }, { primary: true, parent: g });
    api.button('처음 값으로', function () {
      mode = 'normal';
      SD.pos.set(D0.pos); SD.size.set(D0.size); SD.aStr.set(D0.aStr); SD.bStr.set(D0.bStr);
      SD.kd.set(Math.log(D0.kd) / Math.LN10);
      P.kd = D0.kd; draw();
    }, { parent: g });

    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
