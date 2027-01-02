/* 발생생물학 5 ⑪ 반응–확산: 튜링 무늬 실험대 — 야코비 성분과 확산비를 바꾸며 무늬가 떠오르는 조건과 파장을 확인한다 */
Sims.register('mj-turing-pattern-bench', {
  title: '튜링 무늬 실험대 — 확산이 만드는 불안정',
  caption: '활성제 u 와 억제제 v 의 요동에 대해 du/dt = f_u·u + f_v·v − u³/3 + D_u∇²u, dv/dt = g_u·u + g_v·v + D_v∇²v 를 영유출 경계에서 적분한다(u, v 는 균일 정류 상태로부터의 벗어남, −u³/3 은 진폭을 묶어 두는 포화항이라 선형 안정성에는 영향이 없다). ' +
    '활성제의 확산 계수는 0.10 μm²/s 로 고정하고 확산비 d = D_v/D_u 만 바꾼다. 처음 값은 d = 1.2 로 네 조건 가운데 (ⅲ)이 깨져 있어 무늬가 생기지 않는다 — d 를 임계값 위로 올려 보라. ' +
    '오른쪽 위의 성장률 곡선에 양수 구간이 열리는 순간이 무늬가 생기기 시작하는 때이고, 오른쪽 아래의 스펙트럼에서 측정한 지배 파장이 선형 안정성의 예측과 맞는지 볼 수 있다. ' +
    '「영역 2배」를 누르면 간격은 그대로이고 봉우리 수만 느는 튜링 무늬의 지문이 보인다. 초기 잡음의 난수 씨앗은 고정되어 있어 같은 설정이면 늘 같은 무늬가 나온다. 반응 항을 1차까지만 쓴 설명용 모형이다.',
  init: function (api) {
    var DU = 0.10;                                  // μm^2/s
    var D0 = { fu: 0.8, fv: -1.0, gu: 1.0, gv: -1.2, d: 1.2, L: 1.5, noise: 1.0 };
    var P = { fu: D0.fu, fv: D0.fv, gu: D0.gu, gv: D0.gv, d: D0.d, L: D0.L, noise: D0.noise };
    var two = true, N = 64, u = null, v = null, tsec = 0, started = false, spec = null, fcount = 0;
    var bufU = null, bufV = null;
    var SEED = 20261225;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.95 : 0.62; },
      label: '왼쪽은 활성제 농도를 색으로 나타낸 무늬, 오른쪽 위는 성장률 곡선과 네 조건, 오른쪽 아래는 공간 스펙트럼',
    });
    var ctx = cv.ctx, T0 = api.tokens();

    var rDc = api.readout('임계 확산비  '), rCond = api.readout('네 조건  '),
        rT = api.readout('적분한 시간  '), rPred = api.readout('예측 파장  '),
        rMeas = api.readout('측정 파장  '), rPeak = api.readout('한 변의 반복  ');

    /* ── 난수(씨앗 고정) ── */
    var rs = SEED;
    function rnd() { rs |= 0; rs = rs + 0x6D2B79F5 | 0; var t = Math.imul(rs ^ rs >>> 15, 1 | rs); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

    /* ── 모형 ── */
    function rate(x) { return x / 3600; }                       // h^-1 → s^-1
    function delta() { return rate(P.fu) * rate(P.gv) - rate(P.fv) * rate(P.gu); }
    function sigma(k) {
      var fu = rate(P.fu), gv = rate(P.gv), dv = DU * P.d, k2 = k * k;
      var T = (fu + gv) - (DU + dv) * k2;
      var H = DU * dv * k2 * k2 - (dv * fu + DU * gv) * k2 + delta();
      var disc = T * T - 4 * H;
      return disc < 0 ? T / 2 : (T + Math.sqrt(disc)) / 2;
    }
    function conds() {
      var Dh = P.fu * P.gv - P.fv * P.gu;
      var c1 = P.fu + P.gv < 0, c2 = Dh > 0;
      var c3 = P.d * P.fu + P.gv > 0;
      var c4 = Math.pow(P.d * P.fu + P.gv, 2) > 4 * P.d * Dh;
      return { c1: c1, c2: c2, c3: c3, c4: c4, all: c1 && c2 && c3 && c4, Dh: Dh };
    }
    function dcrit() {
      var Dh = P.fu * P.gv - P.fv * P.gu;
      if (P.fu <= 0 || Dh <= 0) return null;
      var disc = Dh * (Dh - P.fu * P.gv);
      if (disc < 0) return null;
      return (2 * Dh - P.fu * P.gv + 2 * Math.sqrt(disc)) / (P.fu * P.fu);
    }
    function kmax() {
      var best = 0, bs = -1e9, KM = 0.08;
      for (var i = 1; i <= 800; i++) { var k = KM * i / 800, s = sigma(k); if (s > bs) { bs = s; best = k; } }
      return { k: best, s: bs };
    }

    function reset() {
      N = two ? 64 : 256;
      var n = two ? N * N : N;
      u = new Float64Array(n); v = new Float64Array(n); bufU = null; bufV = null;
      rs = SEED;
      for (var i = 0; i < n; i++) { u[i] = (rnd() - 0.5) * 0.02 * P.noise; v[i] = 0; }
      tsec = 0; started = false; spec = null;
    }

    function dx() { return (P.L * 1000) / N; }
    function step(nsteps) {
      var h = dx(), dv = DU * P.d;
      var dt = Math.min(0.2 * h * h / (4 * dv), 120);
      var fu = rate(P.fu), fv = rate(P.fv), gu = rate(P.gu), gv = rate(P.gv);
      var i, j, idx, lu, lv;
      if (!bufU || bufU.length !== u.length) { bufU = new Float64Array(u.length); bufV = new Float64Array(v.length); }
      for (var s = 0; s < nsteps; s++) {
        var nu = bufU, nv = bufV;
        if (two) {
          for (j = 0; j < N; j++) {
            var jm = j === 0 ? 1 : j - 1, jp = j === N - 1 ? N - 2 : j + 1;
            for (i = 0; i < N; i++) {
              var im = i === 0 ? 1 : i - 1, ip = i === N - 1 ? N - 2 : i + 1;
              idx = j * N + i;
              lu = (u[j * N + im] + u[j * N + ip] + u[jm * N + i] + u[jp * N + i] - 4 * u[idx]) / (h * h);
              lv = (v[j * N + im] + v[j * N + ip] + v[jm * N + i] + v[jp * N + i] - 4 * v[idx]) / (h * h);
              nu[idx] = u[idx] + dt * (fu * u[idx] + fv * v[idx] - rate(1) * u[idx] * u[idx] * u[idx] / 3 + DU * lu);
              nv[idx] = v[idx] + dt * (gu * u[idx] + gv * v[idx] + dv * lv);
            }
          }
        } else {
          for (i = 0; i < N; i++) {
            var a = i === 0 ? 1 : i - 1, b = i === N - 1 ? N - 2 : i + 1;
            lu = (u[a] + u[b] - 2 * u[i]) / (h * h);
            lv = (v[a] + v[b] - 2 * v[i]) / (h * h);
            nu[i] = u[i] + dt * (fu * u[i] + fv * v[i] - rate(1) * u[i] * u[i] * u[i] / 3 + DU * lu);
            nv[i] = v[i] + dt * (gu * u[i] + gv * v[i] + dv * lv);
          }
        }
        bufU = u; bufV = v; u = nu; v = nv; tsec += dt;
      }
    }

    /* ── 공간 스펙트럼(직접 DFT, 행과 열의 평균) ── */
    function spectrum() {
      var K = Math.floor(N / 2), pw = new Float64Array(K + 1), cnt = 0;
      function one(get) {
        for (var jj = 1; jj <= K; jj++) {
          var re = 0, im = 0;
          for (var i = 0; i < N; i++) {
            var ph = 2 * Math.PI * jj * i / N, g = get(i);
            re += g * Math.cos(ph); im -= g * Math.sin(ph);
          }
          pw[jj] += Math.sqrt(re * re + im * im) / N;
        }
        cnt++;
      }
      if (two) {
        for (var r = 0; r < N; r += 4) { (function (rr) { one(function (i) { return u[rr * N + i]; }); })(r); }
        for (var c = 0; c < N; c += 4) { (function (cc) { one(function (i) { return u[i * N + cc]; }); })(c); }
      } else { one(function (i) { return u[i]; }); }
      var best = 1;
      for (var m = 1; m <= K; m++) { pw[m] /= cnt; if (pw[m] > pw[best]) best = m; }
      return { pw: pw, K: K, best: best, max: pw[best] };
    }

    /* ── 색 ── */
    function rgb(c) {
      c = (c || '').trim();
      var m = c.match(/^#([0-9a-f]{3})$/i);
      if (m) return [parseInt(m[1][0] + m[1][0], 16), parseInt(m[1][1] + m[1][1], 16), parseInt(m[1][2] + m[1][2], 16)];
      m = c.match(/^#([0-9a-f]{6})$/i);
      if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      m = c.match(/rgba?\(([^)]+)\)/);
      if (m) { var p = m[1].split(','); return [+p[0], +p[1], +p[2]]; }
      return [128, 128, 128];
    }
    function heat(T, t) {
      var lo = rgb(T.figPanel), mid = rgb(T.figSoftViolet), hi = rgb(T.figViolet);
      var a, b, s;
      if (t < 0.5) { a = lo; b = mid; s = t * 2; } else { a = mid; b = hi; s = (t - 0.5) * 2; }
      return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * s) + ',' + Math.round(a[1] + (b[1] - a[1]) * s) + ',' + Math.round(a[2] + (b[2] - a[2]) * s) + ')';
    }

    function txt(T, s, x, y, col, al, bold, size) {
      ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody;
      ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }

    function drawField(T, x0, y0, w, h) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      var amp = 0.35;                               // 처음 잡음(약 0.01)이 거의 평평하게 보이도록 바닥을 둔다
      for (var i = 0; i < u.length; i++) amp = Math.max(amp, Math.abs(u[i]));
      if (two) {
        var cell = Math.min(w, h) / N, sx = x0 + (w - cell * N) / 2, sy = y0 + (h - cell * N) / 2;
        for (var j = 0; j < N; j++) {
          for (var i2 = 0; i2 < N; i2++) {
            ctx.fillStyle = heat(T, (u[j * N + i2] / amp + 1) / 2);
            ctx.fillRect(sx + i2 * cell, sy + j * cell, cell + 0.7, cell + 0.7);
          }
        }
        ctx.strokeRect(sx, sy, cell * N, cell * N);
        txt(T, P.L.toFixed(2) + ' × ' + P.L.toFixed(2) + ' mm', sx + cell * N / 2, sy + cell * N + 17, T.figMuted, 'center', false, 11);
      } else {
        var bh = Math.min(64, h * 0.34), by = y0 + 10;
        for (var i3 = 0; i3 < N; i3++) {
          ctx.fillStyle = heat(T, (u[i3] / amp + 1) / 2);
          ctx.fillRect(x0 + w * i3 / N, by, w / N + 0.7, bh);
        }
        ctx.strokeRect(x0, by, w, bh);
        // 단면 곡선
        var gy = by + bh + 26, gh = Math.max(50, h - bh - 60);
        ctx.strokeStyle = T.figLine; ctx.strokeRect(x0, gy, w, gh);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
        for (var i4 = 0; i4 < N; i4++) {
          var yy = gy + gh / 2 - (u[i4] / amp) * gh * 0.44;
          if (i4) ctx.lineTo(x0 + w * i4 / N, yy); else ctx.moveTo(x0 + w * i4 / N, yy);
        }
        ctx.stroke();
        txt(T, '활성제 농도(1차원 단면)  영역 ' + P.L.toFixed(2) + ' mm', x0 + w / 2, gy + gh + 17, T.figMuted, 'center', false, 11);
      }
    }

    function drawSigma(T, x0, y0, w, h) {
      var padL = 44, padB = 30, padT = 16;
      var px = x0 + padL, py = y0 + padT, pw = w - padL - 12, ph = h - padT - padB;
      var KM = 0.05, ymax = 8e-5, ymin = -8e-5;
      var X = function (k) { return px + pw * k / KM; };
      var Y = function (s) { return py + ph - ph * (s - ymin) / (ymax - ymin); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(px, py, pw, ph);
      ctx.beginPath(); ctx.moveTo(px, Y(0)); ctx.lineTo(px + pw, Y(0)); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke();
      txt(T, '성장률 σ(k)', x0 + 2, py - 4, T.figMuted, 'left', false, 11);
      txt(T, '파수 k (μm⁻¹)', px + pw / 2, py + ph + 20, T.figMuted, 'center', false, 11);
      txt(T, '0', px, py + ph + 14, T.figMuted, 'center', false, 10);
      txt(T, '0.05', px + pw, py + ph + 14, T.figMuted, 'center', false, 10);
      txt(T, '＋', px - 6, py + 12, T.figMuted, 'right', false, 11);
      txt(T, '－', px - 6, py + ph - 2, T.figMuted, 'right', false, 11);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i <= 200; i++) {
        var k = KM * i / 200, s = Math.max(ymin, Math.min(ymax, sigma(k)));
        if (i) ctx.lineTo(X(k), Y(s)); else ctx.moveTo(X(k), Y(s));
      }
      ctx.stroke();
      var km = kmax();
      if (km.s > 0) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(km.k), Y(Math.min(ymax, km.s)), 4, 0, 6.2832); ctx.fill();
      }
      // 네 조건
      var C = conds(), names = ['(ⅰ) 반응만으로 안정', '(ⅱ) 행렬식 > 0', '(ⅲ) 확산비가 충분', '(ⅳ) 음수 구간 존재'];
      var ok = [C.c1, C.c2, C.c3, C.c4];
      for (var q = 0; q < 4; q++) {
        var yy = py + 14 + q * 16;
        txt(T, (ok[q] ? '✓ ' : '✗ ') + names[q], px + pw - 6, yy, ok[q] ? T.figGreen : T.figRed, 'right', false, 11);
      }
    }

    function drawSpec(T, x0, y0, w, h) {
      var padL = 44, padB = 30, padT = 16;
      var px = x0 + padL, py = y0 + padT, pw = w - padL - 12, ph = h - padT - padB;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(px, py, pw, ph);
      txt(T, '공간 스펙트럼', x0 + 2, py - 4, T.figMuted, 'left', false, 11);
      txt(T, '파장 (μm)', px + pw / 2, py + ph + 20, T.figMuted, 'center', false, 11);
      if (!spec || !started) {
        txt(T, '「재생」을 누르면 기록이 시작된다', px + pw / 2, py + ph / 2, T.figMuted, 'center', false, 12);
        return;
      }
      var K = spec.K, mx = Math.max(spec.max, 1e-12);
      var Lm = P.L * 1000;
      for (var m = 1; m <= K; m++) {
        var bw = pw / K, bx = px + (m - 1) * bw;
        var hh = ph * spec.pw[m] / mx;
        ctx.fillStyle = (m === spec.best) ? T.figRed : T.figSoftViolet;
        ctx.fillRect(bx + 0.5, py + ph - hh, Math.max(1, bw - 1), hh);
      }
      // 예측 파장 자리에 선
      var km = kmax();
      if (km.s > 0) {
        var predL = 2 * Math.PI / km.k, mPred = Lm / predL;
        if (mPred >= 1 && mPred <= K) {
          var xx = px + (mPred - 0.5) * pw / K;
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(xx, py); ctx.lineTo(xx, py + ph); ctx.stroke(); ctx.setLineDash([]);
          txt(T, '예측', xx + 4, py + 12, T.figBlue, 'left', false, 11);
        }
      }
      txt(T, '긺', px, py + ph + 14, T.figMuted, 'center', false, 10);
      txt(T, '짧음', px + pw, py + ph + 14, T.figMuted, 'center', false, 10);
    }

    function draw() {
      var T = api.tokens(); T0 = T;
      var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      if (w < 560) {
        drawField(T, 8, 6, w - 16, h * 0.42);
        drawSigma(T, 8, h * 0.44, w - 16, h * 0.28);
        drawSpec(T, 8, h * 0.72, w - 16, h * 0.28);
      } else {
        var lw = w * 0.46;
        drawField(T, 8, 6, lw - 16, h - 12);
        drawSigma(T, lw, 6, w - lw - 8, h / 2 - 10);
        drawSpec(T, lw, h / 2 + 2, w - lw - 8, h / 2 - 10);
      }
      // 읽기 값
      var dc = dcrit(), C = conds(), km = kmax();
      rDc.set(dc === null ? '없음 — 어떤 확산비로도 무늬가 생기지 않는다' : dc.toFixed(2) + '   (지금 d = ' + P.d.toFixed(2) + ')');
      rCond.set((C.c1 ? '(ⅰ)✓ ' : '(ⅰ)✗ ') + (C.c2 ? '(ⅱ)✓ ' : '(ⅱ)✗ ') + (C.c3 ? '(ⅲ)✓ ' : '(ⅲ)✗ ') + (C.c4 ? '(ⅳ)✓' : '(ⅳ)✗') + (C.all ? '  → 무늬가 생긴다' : '  → 무늬가 생기지 않는다'));
      rT.set((tsec / 3600).toFixed(1) + ' 시간');
      rPred.set(km.s > 0 ? Math.round(2 * Math.PI / km.k) + ' μm  (최대 성장률 파수 ' + km.k.toFixed(4) + ' μm⁻¹)' : '–  (양수 성장률이 없다)');
      var Lm = P.L * 1000;
      var show = spec && started && C.all;
      rMeas.set(show ? Math.round(Lm / spec.best) + ' μm' : (started && !C.all ? '–  (무늬가 생기는 조건이 아니다)' : '–'));
      rPeak.set(show ? spec.best + ' 번  (영유출 경계에서는 봉우리가 ' + (spec.best + 1) + '개)' : '–');
    }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      started = true;
      step(two ? 30 : 60);
      if ((fcount++ % 8) === 0) spec = spectrum();
      draw();
    });

    loop.pause();                                   // 처음에는 멈춘 채로 — 기록 그래프가 비어 있어야 한다

    var SD = {};
    function sl(key, label, min, max, st, fmt) {
      SD[key] = api.slider({
        id: 'mj-turing-pattern-bench-' + key, label: label, min: min, max: max, step: st, value: P[key],
        format: fmt, onInput: function (x) { P[key] = x; if (key === 'L' || key === 'noise') reset(); draw(); },
      });
    }
    var f2 = function (x) { return x.toFixed(2); }, f1 = function (x) { return x.toFixed(1); };
    sl('fu', '활성제 자기 활성화 (h⁻¹)', -1, 1.5, 0.05, f2);
    sl('fv', '활성제가 받는 억제 (h⁻¹)', -2, 0, 0.05, f2);
    sl('gu', '억제제 생성 (h⁻¹)', 0, 2, 0.05, f2);
    sl('gv', '억제제 분해 (h⁻¹)', -2, 0, 0.05, f2);
    sl('d', '확산비 d = D_v / D_u', 0.5, 20, 0.05, f2);
    sl('L', '영역 크기 L (mm)', 0.3, 3, 0.1, f1);
    sl('noise', '초기 잡음 세기', 0.2, 3, 0.1, f1);

    var g = api.group();
    api.button('재생 / 일시 정지', function () { if (loop.playing) loop.pause(); else loop.play(); }, { primary: true, parent: g });
    api.button('초기화', function () { reset(); draw(); }, { parent: g });
    api.button('영역 2배', function () { SD.L.set(Math.min(3, Math.round(P.L * 2 * 10) / 10)); }, { parent: g });
    api.button('1차원 / 2차원', function () { two = !two; reset(); draw(); }, { parent: g });
    api.button('처음 값으로', function () {
      two = true;
      Object.keys(D0).forEach(function (k) { SD[k].set(D0[k]); });
      reset(); draw();
    }, { parent: g });

    api.onResize(draw); api.onTheme(draw);
    reset(); draw();
  },
});
