/* 발생생물학 6 시계–파면 실험대: 주기 T·앞면 속도 v·이웃 결합·주기 흩뜨림을 바꾸어 체절 길이와 경계의 고르기를 본다 */
Sims.register('mj-somite-clock-bench', {
  title: '시계–파면 실험대 — 시간을 길이로 바꾸어 본다',
  caption: '미분절 중배엽의 세포마다 위상 p 가 돌고(주기 T), 결정 앞면이 뒤로 속도 v 로 물러난다. 앞면을 지난 세포는 그 순간의 위상으로 굳고, ' +
    '굳은 위상이 한 바퀴 도는 자리마다 체절 경계가 생긴다. 주기를 늘리거나 앞면을 빠르게 하면 체절이 길어지는 것을, ' +
    '세포마다 주기를 흩뜨리면 경계가 들쭉날쭉해지고 이웃 결합을 올리면 다시 고르게 되는 것을 확인해 보자. ' +
    '오른쪽 아래 기록은 빈 채로 시작하며, 한 체절이 떨어져 나올 때마다 점이 하나씩 찍힌다. 세포마다 흩뜨리는 양은 고정된 난수 씨앗에서 나오므로 같은 설정이면 언제나 같은 결과가 나온다. ' +
    '모수는 설명용 어림값이고 특정 종의 측정값이 아니다.',
  init: function (api) {
    var D = { T: 90, v: 1.33, kc: 0.6, jit: 0 };
    var P = { T: D.T, v: D.v, kc: D.kc, jit: D.jit };
    var X0 = 400, XMAX = 2200, DX = 10, LPSM = 900, NW = 1.5;
    var G = 4 * Math.PI * NW / (LPSM * LPSM);   // 파동이 PSM 안에 늘 1.5 개 보이도록 맞춘 주파수 기울기
    var S, loop, TK, showPred = false, predBtn;
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.3 : 0.62; },
      label: '위는 위상에 따라 색이 변하는 미분절 중배엽 띠와 물러나는 결정 앞면, 아래는 체절 번호에 대한 체절 길이의 기록 그래프',
    });
    var ctx = cv.ctx;
    var rN = api.readout('만든 체절  '), rL = api.readout('마지막 체절 길이  '),
        rM = api.readout('평균 ± 표준 편차  '), rT = api.readout('지난 시간  '), rP = api.readout('예측  ');

    function rnd(s) { return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
    function newRun() {
      var R = rnd(20261225), n = Math.round((XMAX - X0) / DX) + 1, c = [], w0 = 2 * Math.PI / P.T, i;
      for (i = 0; i < n; i++) {
        var x = X0 + i * DX, tb = (x - LPSM - X0) / P.v, p0 = 0, born = true;
        if (tb <= 0) p0 = G * P.v * (LPSM * (-tb) - P.v * tb * tb / 2);
        else born = false;
        c.push({ x: x, tb: tb, p: p0, born: born,
                 f: 1 + (R() - 0.5) * 2 * P.jit / 100, froz: false, pf: 0 });
      }
      return { t: 0, xf: X0, cells: c, bnd: [], len: [], done: false, dt: Math.min(0.5, P.T / 40) };
    }
    function step(dt) {
      var c = S.cells, n = c.length, w0 = 2 * Math.PI / P.T, k = P.kc * w0 * 0.9, i;
      var np = new Float64Array(n);
      for (i = 0; i < n; i++) {
        if (!c[i].born || c[i].froz) { np[i] = c[i].p; continue; }
        var xi = Math.max(0, c[i].x - S.xf);
        var d = w0 / c[i].f + G * P.v * xi;
        var a = (i > 0 && c[i - 1].born && !c[i - 1].froz) ? Math.sin(c[i - 1].p - c[i].p) : 0;
        var b = (i < n - 1 && c[i + 1].born && !c[i + 1].froz) ? Math.sin(c[i + 1].p - c[i].p) : 0;
        np[i] = c[i].p + (d + k * (a + b)) * dt;
      }
      for (i = 0; i < n; i++) if (c[i].born && !c[i].froz) c[i].p = np[i];
      S.t += dt;
      S.xf += P.v * dt;
      for (i = 0; i < n; i++) {
        if (!c[i].born && S.t >= c[i].tb) { c[i].born = true; c[i].p = w0 * c[i].tb; }
      }
      for (i = 0; i < n; i++) {
        if (c[i].born && !c[i].froz && c[i].x <= S.xf) {
          c[i].froz = true; c[i].pf = c[i].p;
          var j = i - 1;
          if (j >= 0 && c[j].froz) {
            var a1 = Math.floor(c[j].pf / (2 * Math.PI)), a2 = Math.floor(c[i].pf / (2 * Math.PI));
            if (a2 > a1) {
              S.bnd.push(c[i].x);
              var m = S.bnd.length;
              if (m >= 2) S.len.push(S.bnd[m - 1] - S.bnd[m - 2]);
            }
          }
        }
      }
      if (S.xf >= XMAX) { S.xf = XMAX; S.done = true; }
    }
    function stats() {
      var L = S.len, n = L.length, i, s = 0, q = 0;
      if (!n) return null;
      for (i = 0; i < n; i++) s += L[i];
      var m = s / n;
      for (i = 0; i < n; i++) q += (L[i] - m) * (L[i] - m);
      return { n: n, m: m, sd: n > 1 ? Math.sqrt(q / (n - 1)) : 0, last: L[n - 1] };
    }
    function txt(s, x, y, col, al, bold, size) {
      ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + TK.fontBody;
      ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function mixc(col, a) { ctx.globalAlpha = a; return col; }

    function draw() {
      var T = TK = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var sx0 = narrow ? 14 : 46, sw = w - sx0 - 14, sy0 = 30, sh = narrow ? 40 : 48;
      var X = function (x) { return sx0 + (x - (X0 - 60)) / (XMAX - X0 + 60) * sw; };
      txt('미분절 중배엽과 결정 앞면', sx0, sy0 - 12, T.figInk, 'left', true, 12);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(sx0, sy0, sw, sh);
      var c = S.cells, i;
      for (i = 0; i < c.length; i++) {
        var px = X(c[i].x), pw = Math.max(1.2, sw / (XMAX - X0 + 300) * DX + 0.6);
        if (px < sx0 - 2 || px > sx0 + sw) continue;
        if (!c[i].born) {
          ctx.globalAlpha = 0.25; ctx.fillStyle = T.figMuted;
          ctx.fillRect(px, sy0 + 1, pw, sh - 2); ctx.globalAlpha = 1; continue;
        }
        if (c[i].froz) {
          var kk = Math.floor(c[i].pf / (2 * Math.PI));
          ctx.globalAlpha = (kk % 2 === 0) ? 0.85 : 0.5;
          ctx.fillStyle = T.figAmber;
        } else {
          ctx.globalAlpha = 0.12 + 0.72 * (0.5 + 0.5 * Math.cos(c[i].p));
          ctx.fillStyle = T.figViolet;
        }
        ctx.fillRect(px, sy0 + 1, pw, sh - 2);
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4;
      for (i = 0; i < S.bnd.length; i++) {
        ctx.beginPath(); ctx.moveTo(X(S.bnd[i]), sy0); ctx.lineTo(X(S.bnd[i]), sy0 + sh); ctx.stroke();
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(S.xf), sy0 - 7); ctx.lineTo(X(S.xf), sy0 + sh + 7); ctx.stroke();
      ctx.setLineDash([]);
      txt('결정 앞면', X(S.xf) + 5, sy0 - 10, T.figInk, X(S.xf) > sx0 + sw - 70 ? 'right' : 'left', true, 11);
      txt('앞', sx0 + 4, sy0 + sh + 16, T.figMuted, 'left', false, 11);
      txt('뒤', sx0 + sw - 4, sy0 + sh + 16, T.figMuted, 'right', false, 11);
      txt('몸의 앞뒤 자리 (µm)', sx0 + sw / 2, sy0 + sh + 16, T.figMuted, 'center', false, 11);
      var xb = X(Math.min(XMAX, S.xf + LPSM));
      if (xb < sx0 + sw - 6) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(xb, sy0); ctx.lineTo(xb, sy0 + sh); ctx.stroke(); ctx.setLineDash([]);
        txt('꼬리싹', xb + 4, sy0 + sh - 4, T.figMuted, 'left', false, 10);
      }

      var gy0 = sy0 + sh + 34, gx0 = narrow ? 42 : 56, gw = w - gx0 - (narrow ? 14 : 20), gh = h - gy0 - 34;
      var NMAX = 18, LMAX = Math.max(260, Math.ceil(P.v * P.T * 1.6 / 50) * 50);
      var GX = function (n) { return gx0 + (n - 0.2) / (NMAX + 0.4) * gw; };
      var GY = function (v) { return gy0 + gh - v / LMAX * gh; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      for (var v2 = 0; v2 <= LMAX + 0.1; v2 += LMAX / 4) {
        ctx.beginPath(); ctx.moveTo(gx0, GY(v2)); ctx.lineTo(gx0 + gw, GY(v2)); ctx.stroke();
        txt(String(Math.round(v2)), gx0 - 5, GY(v2) + 4, T.figMuted, 'right', false, 11);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(gx0, gy0, gw, gh);
      for (var n2 = 2; n2 <= NMAX; n2 += 2) txt(String(n2), GX(n2), gy0 + gh + 15, T.figMuted, 'center', false, 11);
      txt('체절 번호', gx0 + gw / 2, gy0 + gh + 29, T.figMuted, 'center', false, 11);
      txt('체절 길이 (µm)', gx0 - (narrow ? 36 : 48), gy0 - 6, T.figMuted, 'left', false, 11);
      if (showPred) {
        var yp = GY(P.v * P.T);
        if (yp > gy0 && yp < gy0 + gh) {
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(gx0, yp); ctx.lineTo(gx0 + gw, yp); ctx.stroke(); ctx.setLineDash([]);
          txt('L = v·T = ' + (P.v * P.T).toFixed(0) + ' µm', gx0 + gw - 4, yp - 6, T.figGreen, 'right', true, 11);
        }
      }
      ctx.fillStyle = T.figViolet;
      for (i = 0; i < S.len.length && i < NMAX; i++) {
        var yy = GY(Math.min(LMAX, S.len[i]));
        ctx.beginPath(); ctx.arc(GX(i + 1), yy, 4, 0, 6.2832); ctx.fill();
      }
      if (!S.len.length) txt('아직 기록이 없다 — 재생을 눌러 보자', gx0 + gw / 2, gy0 + gh / 2, T.figMuted, 'center', false, 12);

      var st = stats();
      rN.set(String(S.bnd.length ? S.bnd.length - 1 : 0) + ' 개' + (S.done ? ' (끝)' : ''));
      rL.set(st ? st.last.toFixed(0) + ' µm' : '–');
      rM.set(st ? st.m.toFixed(0) + ' ± ' + st.sd.toFixed(0) + ' µm' : '–');
      rT.set(S.t.toFixed(0) + ' 분');
      rP.set(showPred ? 'v·T = ' + (P.v * P.T).toFixed(0) + ' µm' + (st ? '  (잰 값 ' + st.m.toFixed(0) + ' µm)' : '') : '예측선을 켜면 보인다');
    }
    function fast() { var n = 0; while (!S.done && n < 400000) { step(S.dt); n++; } draw(); }
    function restart() { S = newRun(); draw(); if (!api.reduced) loop.play(); }

    var SD = {};
    SD.T = api.slider({ id: 'mj-somite-clock-bench-T', label: '시계 주기 T (분)', min: 10, max: 300, step: 5, value: P.T,
      format: function (v) { return v + ' 분'; }, onInput: function (v) { P.T = v; restart(); } });
    SD.v = api.slider({ id: 'mj-somite-clock-bench-v', label: '앞면이 물러나는 속도 v (µm/분)', min: 0.2, max: 3, step: 0.01, value: P.v,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.v = v; restart(); } });
    SD.kc = api.slider({ id: 'mj-somite-clock-bench-kc', label: '이웃과의 결합 세기', min: 0, max: 1, step: 0.02, value: P.kc,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.kc = v; restart(); } });
    SD.jit = api.slider({ id: 'mj-somite-clock-bench-jit', label: '세포마다 주기 흩뜨림 (%)', min: 0, max: 20, step: 1, value: P.jit,
      format: function (v) { return v + ' %'; }, onInput: function (v) { P.jit = v; restart(); } });

    var g = api.group();
    api.button('재생 / 멈춤', function () { if (loop.playing) loop.pause(); else if (!S.done) loop.play(); }, { primary: true, parent: g });
    api.button('처음으로', function () { restart(); }, { parent: g });
    api.button('끝까지 빨리 감기', function () { loop.pause(); fast(); }, { parent: g });
    predBtn = api.button('예측선 L = v·T 보기', function (b) {
      showPred = !showPred;
      b.setAttribute('aria-pressed', showPred ? 'true' : 'false');
      b.textContent = showPred ? '예측선 감추기' : '예측선 L = v·T 보기';
      draw();
    }, { toggle: true, parent: g });
    api.button('기본값으로', function () {
      showPred = false;
      predBtn.setAttribute('aria-pressed', 'false');
      predBtn.textContent = '예측선 L = v·T 보기';
      SD.v.set(D.v); SD.kc.set(D.kc); SD.jit.set(D.jit); SD.T.set(D.T);
    }, { parent: g });

    loop = api.loop(function (dt) {
      var n = Math.min(0.05, dt) * 150 / S.dt;
      for (var i = 0; i < n && !S.done; i++) step(S.dt);
      draw();
      if (S.done) loop.pause();
    });
    api.onResize(draw); api.onTheme(draw);
    S = newRun();
    if (api.reduced) fast();
    draw();
  },
});
