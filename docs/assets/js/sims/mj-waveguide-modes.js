/* 전자기학 8 전자기파: 직사각 도파관 모드 탐색기 — 단면 크기·진동수·모드 지수(TE/TM)를 바꾸며 단면의 가로 전기장, 진행 방향의 장 무늬(관내 파장), 차단 진동수와 분산 곡선 위의 점을 본다 */
Sims.register('mj-waveguide-modes', {
  title: '직사각 도파관 모드 탐색기 — 차단 진동수와 관내 파장',
  caption: '단면 a·b, 진동수 f, 모드 지수 m·n 과 TE/TM 을 바꿔 보자. 왼쪽 위는 단면(z = 0)의 가로 전기장 화살표와 세기(색), 오른쪽 위는 모드마다 f = √(fc² + (ck/2π)²) 의 분산 곡선과 현재 점, 아래는 위에서 본 길이 150 mm 의 장 무늬(빨강·파랑은 장의 부호)이다. 진동수를 차단 진동수 fc 아래로 내리면 k 가 허수가 되어 장이 흘러가지 않고 e^(−|k|z) 로 사라진다. 차단에 가까워질수록 관내 파장 λg 가 길어지고 군속도가 0 으로 간다. 벽은 완전 도체, 속은 진공이며, 장은 이 단원의 TE·TM 식(Bz ∝ cos(mπx/a)cos(nπy/b), Ez ∝ sin(mπx/a)sin(nπy/b))에서 계산했다. 색과 화살표의 크기는 모드마다 따로 정규화했다.',
  init: function (api) {
    var C0 = 2.998e8;
    var st = { a: 22.86, b: 10.16, f: 10, m: 1, n: 0, tm: false, ph: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '도파관 단면의 전기장, 분산 곡선, 진행 방향의 장 무늬' });
    var ctx = cv.ctx;
    var rFc = api.readout('차단 진동수 fc');
    var rSt = api.readout('상태');
    var rLg = api.readout('관내 파장 λg');
    var rV = api.readout('vp/c, vg/c');
    var rD = api.readout('감쇠 길이 1/|k|');

    var g = api.group();
    var bTE = api.button('TE', function () { setTM(false); }, { toggle: true, pressed: true, parent: g });
    var bTM = api.button('TM', function () { setTM(true); }, { toggle: true, parent: g });
    var bPlay = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g });
    api.button('X 대역 도파관 (a = 22.86 mm, b = 10.16 mm)', function () { sA.set(22.86); sB.set(10.16); }, { parent: g });
    var sA = api.slider({ id: 'mj-waveguide-modes-a', label: '넓은 변 a', min: 5, max: 50, step: 0.01, value: st.a, format: function (v) { return v.toFixed(2) + ' mm'; }, onInput: function (v) { st.a = v; draw(); } });
    var sB = api.slider({ id: 'mj-waveguide-modes-b', label: '좁은 변 b', min: 5, max: 50, step: 0.01, value: st.b, format: function (v) { return v.toFixed(2) + ' mm'; }, onInput: function (v) { st.b = v; draw(); } });
    api.slider({ id: 'mj-waveguide-modes-f', label: '진동수 f', min: 1, max: 30, step: 0.01, value: st.f, format: function (v) { return v.toFixed(2) + ' GHz'; }, onInput: function (v) { st.f = v; draw(); } });
    api.slider({ id: 'mj-waveguide-modes-m', label: '모드 지수 m', min: 0, max: 3, step: 1, value: st.m, onInput: function (v) { st.m = v; draw(); } });
    api.slider({ id: 'mj-waveguide-modes-n', label: '모드 지수 n', min: 0, max: 3, step: 1, value: st.n, onInput: function (v) { st.n = v; draw(); } });
    function setTM(v) { st.tm = v; bTE.setAttribute('aria-pressed', v ? 'false' : 'true'); bTM.setAttribute('aria-pressed', v ? 'true' : 'false'); draw(); }

    function fcOf(m, n, a, b) { return C0 / 2 * Math.sqrt(Math.pow(m / (a * 1e-3), 2) + Math.pow(n / (b * 1e-3), 2)) / 1e9; }  // GHz
    function valid(m, n, tm) { return tm ? (m >= 1 && n >= 1) : (m + n > 0); }
    // 가로 전기장의 모양(실수 배율만, 상수 위상 인자는 뺌)
    function eT(x, y) {
      var a = st.a, b = st.b, m = st.m, n = st.n, kx = m * Math.PI / a, ky = n * Math.PI / b;
      if (!st.tm) return [-ky * Math.cos(kx * x) * Math.sin(ky * y), kx * Math.sin(kx * x) * Math.cos(ky * y)];
      return [kx * Math.cos(kx * x) * Math.sin(ky * y), ky * Math.sin(kx * x) * Math.cos(ky * y)];
    }

    var loop = api.loop(function (dt) { st.ph += dt * 2 * Math.PI / 1.6; draw(); });
    if (api.reduced) loop.pause();

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var ok = valid(st.m, st.n, st.tm);
      var fc = ok ? fcOf(st.m, st.n, st.a, st.b) : NaN;
      var prop = ok && st.f > fc;
      var kz = ok ? 2 * Math.PI * 1e9 * Math.sqrt(Math.abs(st.f * st.f - fc * fc)) / C0 : 0;   // rad/m (감쇠면 |k|)
      var A1, A2, A3;
      if (narrow) {
        A1 = { x: 26, y: 22, w: w - 36, h: h * 0.27 };
        A2 = { x: 46, y: h * 0.27 + 52, w: w - 62, h: h * 0.30 };
        A3 = { x: 10, y: h * 0.57 + 104, w: w - 20, h: h * 0.43 - 130 };
      } else {
        A1 = { x: 26, y: 22, w: w * 0.42 - 36, h: h * 0.56 - 30 };
        A2 = { x: w * 0.42 + 46, y: 22, w: w * 0.58 - 60, h: h * 0.56 - 52 };
        A3 = { x: 10, y: h * 0.56 + 24, w: w - 20, h: h * 0.44 - 64 };
      }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('① 단면 (z = 0) 의 가로 전기장', A1.x, A1.y - 8);
      ctx.fillText('② 분산 곡선', A2.x, A2.y - 8);
      ctx.fillText('③ 위에서 본 장 무늬 (길이 150 mm, 진행 방향 → +z)', A3.x, A3.y - 8);
      if (!ok) {
        ctx.fillStyle = T.figRed;
        ctx.fillText(st.tm ? 'TM 모드는 m, n 이 모두 1 이상이어야 한다' : 'TE 모드는 m, n 이 모두 0 일 수 없다', A1.x + 6, A1.y + 30);
      }
      var tf = Math.cos(st.ph);
      // ① 단면
      var sc = Math.min(A1.w / st.a, A1.h / st.b), bw = st.a * sc, bh = st.b * sc;
      var bx = A1.x + (A1.w - bw) / 2, by = A1.y + (A1.h - bh) / 2;
      ctx.fillStyle = T.figPanel; ctx.fillRect(bx, by, bw, bh);
      if (ok) {
        var NX = 36, NY = Math.max(6, Math.round(NX * st.b / st.a)), mx = 0, i, j, e;
        for (i = 0; i <= 24; i++) for (j = 0; j <= 24; j++) { e = eT(st.a * i / 24, st.b * j / 24); mx = Math.max(mx, Math.hypot(e[0], e[1])); }
        mx = mx || 1;
        var dxp = bw / NX, dyp = bh / NY;
        for (i = 0; i < NX; i++) for (j = 0; j < NY; j++) {
          e = eT(st.a * (i + 0.5) / NX, st.b * (j + 0.5) / NY);
          var amp = Math.hypot(e[0], e[1]) / mx * Math.abs(tf);
          ctx.globalAlpha = 0.75 * amp; ctx.fillStyle = T.figRed;
          ctx.fillRect(bx + i * dxp, by + bh - (j + 1) * dyp, dxp + 0.5, dyp + 0.5);
        }
        ctx.globalAlpha = 1;
        var AX = Math.min(14, Math.max(6, Math.round(bw / 22))), AY = Math.max(3, Math.round(AX * st.b / st.a));
        var cell = Math.min(bw / AX, bh / AY);
        ctx.strokeStyle = T.figInk; ctx.fillStyle = T.figInk; ctx.lineWidth = 1.3;
        for (i = 0; i < AX; i++) for (j = 0; j < AY; j++) {
          var xx = st.a * (i + 0.5) / AX, yy = st.b * (j + 0.5) / AY;
          e = eT(xx, yy);
          var L = 0.9 * cell * tf / mx, ex = e[0] * L, ey = -e[1] * L;
          if (Math.hypot(ex, ey) < 2) continue;
          var px = bx + xx / st.a * bw, py = by + bh - yy / st.b * bh;
          arrowC(px - ex / 2, py - ey / 2, px + ex / 2, py + ey / 2);
        }
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('a = ' + st.a.toFixed(2) + ' mm', bx + bw / 2, by + bh + 15);
      ctx.save(); ctx.translate(bx - 6, by + bh / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('b = ' + st.b.toFixed(2) + ' mm', 0, 0); ctx.restore();

      // ② 분산 곡선
      var KM = 2 * Math.PI * 30e9 / C0;   // 629 rad/m
      function X(k) { return A2.x + k / KM * A2.w; }
      function Y(f) { return A2.y + A2.h - f / 30 * A2.h; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A2.x, A2.y, A2.w, A2.h);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 10, 20, 30].forEach(function (v) { ctx.fillText(v, A2.x - 4, Y(v) + 4); });
      ctx.textAlign = 'center';
      [0, 200, 400, 600].forEach(function (v) { ctx.fillText(v, X(v), A2.y + A2.h + 14); });
      ctx.fillText('k (rad/m)', A2.x + A2.w / 2, A2.y + A2.h + 28);
      ctx.save(); ctx.translate(A2.x - 30, A2.y + A2.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('f (GHz)', 0, 0); ctx.restore();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(KM), Y(30)); ctx.stroke(); ctx.setLineDash([]);
      for (var mm = 0; mm <= 3; mm++) for (var nn = 0; nn <= 3; nn++) {
        if (!valid(mm, nn, false)) continue;
        var f0 = fcOf(mm, nn, st.a, st.b); if (f0 >= 30) continue;
        var cur = ok && mm === st.m && nn === st.n;
        ctx.strokeStyle = cur ? T.figRed : T.figLine; ctx.lineWidth = cur ? 2.6 : 1;
        ctx.beginPath();
        for (var q = 0; q <= 80; q++) { var kk = q / 80 * KM, ff = Math.sqrt(f0 * f0 + Math.pow(C0 * kk / 2 / Math.PI / 1e9, 2)); if (ff > 30) break; if (q === 0) ctx.moveTo(X(kk), Y(ff)); else ctx.lineTo(X(kk), Y(ff)); }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(A2.x, Y(st.f)); ctx.lineTo(A2.x + A2.w, Y(st.f)); ctx.stroke(); ctx.setLineDash([]);
      if (ok) {
        ctx.fillStyle = prop ? T.figRed : T.figPaper; ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
        var px2 = prop ? X(Math.min(kz, KM)) : X(0);
        ctx.beginPath(); ctx.arc(px2, Y(st.f), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText((st.tm ? 'TM' : 'TE') + st.m + '' + st.n + (prop ? '' : ' (차단 아래: 진행 못 함)'), px2 + 8, Y(st.f) - 7);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('점선: 빛의 선', A2.x + A2.w - 4, A2.y + A2.h - 22);
      ctx.fillText('회색: TE 모드들', A2.x + A2.w - 4, A2.y + A2.h - 8);

      // ③ 위에서 본 장 무늬
      var LZ = 150, zx = A3.x, zw = A3.w, zh = Math.min(A3.h, Math.max(30, zw * st.a / LZ * 1.0));
      var zy = A3.y + (A3.h - zh) / 2;
      ctx.fillStyle = T.figPanel; ctx.fillRect(zx, zy, zw, zh);
      if (ok) {
        // 표시할 성분과 y 단면
        var comp = (!st.tm && st.m === 0) ? 0 : 1, best = 0, ys = 0;
        [0.5, 0.25, 0.0, 0.75].forEach(function (fr) { var s = 0; for (var u = 0; u <= 20; u++) s = Math.max(s, Math.abs(eT(st.a * u / 20, st.b * fr)[comp])); if (s > best * 1.0001) { best = s; ys = st.b * fr; } });
        best = best || 1;
        var NZ = Math.min(220, Math.round(zw / 3)), NXa = 20;
        for (var iz = 0; iz < NZ; iz++) {
          var z = (iz + 0.5) / NZ * LZ * 1e-3;
          var tz = prop ? Math.cos(kz * z - st.ph) : Math.exp(-kz * z) * Math.cos(st.ph);
          for (var ix = 0; ix < NXa; ix++) {
            var v = eT(st.a * (ix + 0.5) / NXa, ys)[comp] / best * tz;
            ctx.globalAlpha = Math.min(1, Math.abs(v)) * 0.85;
            ctx.fillStyle = v > 0 ? T.figRed : T.figBlue;
            ctx.fillRect(zx + iz / NZ * zw, zy + zh - (ix + 1) / NXa * zh, zw / NZ + 0.6, zh / NXa + 0.6);
          }
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
        ctx.fillText((comp ? 'Ey' : 'Ex') + ', y = ' + ys.toFixed(1) + ' mm 단면 (세로: x, 0 ~ a)', zx, zy + zh + 16);
        if (prop) {
          var lg = 2 * Math.PI / kz * 1e3;
          if (lg < LZ) {
            var x1 = zx + 4, x2 = zx + 4 + lg / LZ * zw, yb = zy + zh + 30;
            ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(x1, yb); ctx.lineTo(x2, yb); ctx.moveTo(x1, yb - 4); ctx.lineTo(x1, yb + 2); ctx.moveTo(x2, yb - 4); ctx.lineTo(x2, yb + 2); ctx.stroke();
            ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('λg', x2 + 4, yb + 4);
          }
        }
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(zx, zy); ctx.lineTo(zx + zw, zy); ctx.moveTo(zx, zy + zh); ctx.lineTo(zx + zw, zy + zh); ctx.stroke();

      // 판독값
      if (!ok) { rFc.set('–'); rSt.set('존재하지 않는 모드'); rLg.set('–'); rV.set('–'); rD.set('–'); return; }
      rFc.set(fc.toFixed(2) + ' GHz');
      if (prop) {
        var r = Math.sqrt(1 - fc * fc / (st.f * st.f));
        rSt.set('진행한다 (f > fc)');
        rLg.set((2 * Math.PI / kz * 100).toFixed(2) + ' cm');
        rV.set((1 / r).toFixed(3) + ', ' + r.toFixed(3));
        rD.set('감쇠 없음');
      } else {
        rSt.set(st.f === fc ? '차단 진동수' : '감쇠한다 (f < fc)');
        rLg.set('없음'); rV.set('–');
        rD.set(kz > 0 ? (1e3 / kz).toFixed(2) + ' mm' : '∞');
      }

      function arrowC(x1, y1, x2, y2) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        var an = Math.atan2(y2 - y1, x2 - x1), s = 5;
        ctx.beginPath(); ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - s * Math.cos(an - 0.45), y2 - s * Math.sin(an - 0.45));
        ctx.lineTo(x2 - s * Math.cos(an + 0.45), y2 - s * Math.sin(an + 0.45));
        ctx.closePath(); ctx.fill();
      }
    }
    api.onResize(draw);
    draw();
  },
});
