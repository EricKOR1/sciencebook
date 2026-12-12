/* 광학 5 푸리에 광학: 4f 공간 필터링 실험대 — 물체(진폭·위상), 푸리에 면 스펙트럼과 가리개, 상의 세기를 2차원 FFT 로 나란히 본다 */
Sims.register('mj-4f-spatial-filter', {
  title: '4f 공간 필터링 실험대 — 물체 · 푸리에 면 · 상',
  caption: '물체와 가리개를 골라 보자. 가운데 창은 렌즈 L₁ 의 뒤 초점면에 펼쳐진 스펙트럼 |G|²(로그 회색조)이고 색 테두리가 가리개이다. 철망에 가로 슬릿을 두면 세로 철사만, 세로 슬릿이면 가로 철사만 남고(아베–포터 실험), 대각 슬릿이면 없던 대각선 줄무늬가 생긴다. 글자 + 망점에는 저역 가리개(망점의 점보다 작은 구멍)로 망점을 지울 수 있고, 위상 물체는 가리개 없이는 보이지 않다가 0차 위상 판(π/2)을 켜면 1 + 2φ 로, 0차 가림(암시야)이면 검은 바탕 위에 φ² 로 밝게 보인다(신호는 약해서 화면은 최댓값을 흰색으로 맞춘 것이다). 가리개 크기는 공간 진동수(mm⁻¹)와 푸리에 면 위의 거리 x′ = λf f_x 로 함께 표시한다. 계산은 128 × 128 칸(한 칸 20 μm)의 이산 푸리에 변환이며, He–Ne 빛(632.8 nm)과 f = 200 mm 의 두 렌즈를 가정했고 렌즈 구경은 무한히 크다고 보았다. 상은 4f 계의 결과대로 뒤집혀 보인다.',
  init: function (api) {
    var N = 128, DX = 0.020, LAM = 632.8e-6, FL = 200;     // mm
    var DF = 1 / (N * DX);                                  // mm^-1 per bin
    var PER = [4, 8, 16, 32];
    var st = { obj: 'mesh', per: 2, phi: 0.3, mask: 'none', size: 2.0, pts: [] };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.32 : 0.43; }, label: '물체, 푸리에 면 스펙트럼과 가리개, 상의 세기를 나란히 보인 그림' });
    var ctx = cv.ctx;
    var rC = api.readout('상의 세기 최대 · 최소');
    var rK = api.readout('대비 (최대 − 최소)/(최대 + 최소)');
    var rM = api.readout('가리개');

    var g1 = api.group();
    var bO = {};
    [['grating', '1차원 격자'], ['mesh', '철망'], ['noise', '철망 + 잡음'], ['letter', '글자 F'], ['halftone', '글자 + 망점'], ['phase', '약한 위상 물체']].forEach(function (q) {
      bO[q[0]] = api.button(q[1], function () { st.obj = q[0]; st.pts = []; mark(bO, st.obj); compute(); }, { toggle: true, pressed: q[0] === st.obj, parent: g1 });
    });
    var g2 = api.group();
    var bM = {};
    [['none', '가리개 없음'], ['low', '저역(원형 구멍)'], ['high', '고역(가운데 가림)'], ['hs', '가로 슬릿'], ['vs', '세로 슬릿'], ['ds', '대각 슬릿'], ['dots', '점 가리개(클릭)'], ['zp', '0차 위상 판 π/2'], ['dark', '0차 가림(암시야)']].forEach(function (q) {
      bM[q[0]] = api.button(q[1], function () { st.mask = q[0]; mark(bM, st.mask); compute(); }, { toggle: true, pressed: q[0] === st.mask, parent: g2 });
    });
    api.button('찍은 점 지우기', function () { st.pts = []; compute(); }, { parent: g2 });
    api.slider({ id: 'mj-4f-spatial-filter-per', label: '격자·철망 주기', min: 0, max: 3, step: 1, value: st.per, format: function (v) { return (PER[v] * DX * 1000).toFixed(0) + ' μm (' + (1 / (PER[v] * DX)).toFixed(2) + ' mm⁻¹)'; }, onInput: function (v) { st.per = v; compute(); } });
    api.slider({ id: 'mj-4f-spatial-filter-phi', label: '위상 물체의 위상 크기 φ', min: 0, max: 1, step: 0.01, value: st.phi, format: function (v) { return v.toFixed(2) + ' rad'; }, onInput: function (v) { st.phi = v; if (st.obj === 'phase') compute(); } });
    api.slider({ id: 'mj-4f-spatial-filter-size', label: '가리개 크기(반지름·반너비)', min: 0.4, max: 20, step: 0.1, value: st.size, format: function (v) { return v.toFixed(1) + ' mm⁻¹'; }, onInput: function (v) { st.size = v; compute(); } });

    function mark(b, k) { for (var q in b) b[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); }

    // ── FFT (제자리, 길이 2의 거듭제곱) ──
    function fft1(re, im, inv) {
      var n = re.length, i, j, k, m;
      for (i = 1, j = 0; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
      for (m = 2; m <= n; m <<= 1) {
        var ang = (inv ? 2 : -2) * Math.PI / m, wr = Math.cos(ang), wi = Math.sin(ang);
        for (k = 0; k < n; k += m) {
          var cr = 1, ci = 0;
          for (j = 0; j < m / 2; j++) {
            var a = k + j, b = a + m / 2;
            var xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
            re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
            var t2 = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t2;
          }
        }
      }
      if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
    }
    function fft2(R, I, inv) {
      var r = new Float64Array(N), m = new Float64Array(N), x, y;
      for (y = 0; y < N; y++) { for (x = 0; x < N; x++) { r[x] = R[y * N + x]; m[x] = I[y * N + x]; } fft1(r, m, inv); for (x = 0; x < N; x++) { R[y * N + x] = r[x]; I[y * N + x] = m[x]; } }
      for (x = 0; x < N; x++) { for (y = 0; y < N; y++) { r[y] = R[y * N + x]; m[y] = I[y * N + x]; } fft1(r, m, inv); for (y = 0; y < N; y++) { R[y * N + x] = r[y]; I[y * N + x] = m[y]; } }
    }

    // ── 물체 ──
    var noise = new Float64Array(N * N);
    (function () { var s = 12345; for (var i = 0; i < N * N; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; noise[i] = s / 0x7fffffff - 0.5; } })();
    function letterF(x, y) {   // 가운데에 큰 F (y 는 위가 0)
      var x0 = 40, y0 = 28;
      if (x >= x0 && x < x0 + 14 && y >= y0 && y < y0 + 72) return 1;
      if (x >= x0 && x < x0 + 48 && y >= y0 && y < y0 + 13) return 1;
      if (x >= x0 && x < x0 + 36 && y >= y0 + 32 && y < y0 + 44) return 1;
      return 0;
    }
    function makeObject() {
      var R = new Float64Array(N * N), I = new Float64Array(N * N), show = new Float64Array(N * N);
      var p = PER[st.per], w = Math.max(1, Math.round(p * 0.2));
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var i = y * N + x, a = 1, ph = 0;
        var vx = (x % p) < w, vy = (y % p) < w;
        if (st.obj === 'grating') a = vx ? 0 : 1;
        else if (st.obj === 'mesh') a = (vx || vy) ? 0 : 1;
        else if (st.obj === 'noise') a = Math.min(1, Math.max(0, ((vx || vy) ? 0 : 1) + 0.6 * noise[i]));
        else if (st.obj === 'letter') a = letterF(x, y);
        else if (st.obj === 'halftone') { var dx = (x % 4) - 1.5, dy = (y % 4) - 1.5; a = letterF(x, y) * (dx * dx + dy * dy <= 1.6 ? 1 : 0); }
        else if (st.obj === 'phase') {
          var ex = (x - 64) / 40, ey = (y - 64) / 26, nx = (x - 72) / 11, ny = (y - 60) / 9;
          ph = (ex * ex + ey * ey < 1 ? 0.6 : 0) + (nx * nx + ny * ny < 1 ? 0.4 : 0);
          ph *= st.phi;
        }
        R[i] = a * Math.cos(ph); I[i] = a * Math.sin(ph);
        show[i] = st.obj === 'phase' ? ph : a;
      }
      return { R: R, I: I, show: show };
    }
    function fIndex(k) { return k < N / 2 ? k : k - N; }    // FFT 칸 → 진동수 번호
    function maskAt(kx, ky) {   // kx, ky: 진동수 번호(정수), 반환 [진폭 배율 실수부, 허수부]
      var fx = kx * DF, fy = ky * DF, fr = Math.sqrt(fx * fx + fy * fy), s = st.size;
      switch (st.mask) {
        case 'low': return fr <= s ? [1, 0] : [0, 0];
        case 'high': return fr <= s ? [0, 0] : [1, 0];
        case 'hs': return Math.abs(fy) <= s ? [1, 0] : [0, 0];
        case 'vs': return Math.abs(fx) <= s ? [1, 0] : [0, 0];
        case 'ds': return Math.abs(fx - fy) / Math.SQRT2 <= s ? [1, 0] : [0, 0];
        case 'dots':
          for (var j = 0; j < st.pts.length; j++) { var dx = fx - st.pts[j][0], dy = fy - st.pts[j][1]; if (dx * dx + dy * dy <= s * s * 0.25) return [0, 0]; }
          return [1, 0];
        case 'zp': return (kx === 0 && ky === 0) ? [0, 1] : [1, 0];
        case 'dark': return (kx === 0 && ky === 0) ? [0, 0] : [1, 0];
        default: return [1, 0];
      }
    }
    var S = { obj: null, spec: null, img: null, max: 1, min: 0 };
    function compute() {
      var O = makeObject();
      var R = Float64Array.from(O.R), I = Float64Array.from(O.I);
      fft2(R, I, false);
      var spec = new Float64Array(N * N), smax = 0;
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var i = y * N + x, ky = fIndex(y), kx = fIndex(x);
        spec[i] = R[i] * R[i] + I[i] * I[i]; if (spec[i] > smax) smax = spec[i];
        var m = maskAt(kx, -ky);    // 화면 위쪽을 +f_y 로(배열 y 는 아래로 증가)
        var r = R[i] * m[0] - I[i] * m[1], im = R[i] * m[1] + I[i] * m[0];
        R[i] = r; I[i] = im;
      }
      fft2(R, I, true);
      var img = new Float64Array(N * N), mx = 0, mn = 1e9;
      for (var k = 0; k < N * N; k++) { img[k] = R[k] * R[k] + I[k] * I[k]; if (img[k] > mx) mx = img[k]; if (img[k] < mn) mn = img[k]; }
      S.obj = O.show; S.spec = spec; S.smax = smax; S.img = img; S.max = mx; S.min = mn;
      rC.set(mx.toFixed(3) + ' · ' + mn.toFixed(3) + ' (물체를 비추는 세기 = 1)');
      rK.set(mx + mn > 1e-12 ? ((mx - mn) / (mx + mn)).toFixed(3) : '–');
      var xm = LAM * FL * st.size;
      var names = { none: '없음', low: '원형 구멍 반지름 ', high: '가운데 가림 반지름 ', hs: '가로 슬릿 반너비 ', vs: '세로 슬릿 반너비 ', ds: '대각 슬릿 반너비 ', dots: '점 가리개 지름 ', zp: '0차(가운데 점)에 위상 π/2', dark: '0차(가운데 점)를 가림' };
      var sized = /low|high|hs|vs|ds|dots/.test(st.mask);
      rM.set(names[st.mask] + (sized ? st.size.toFixed(1) + ' mm⁻¹ → 푸리에 면에서 ' + xm.toFixed(2) + ' mm' + (st.mask === 'dots' ? ' (찍은 점 ' + st.pts.length + '개)' : '') : ''));
      draw();
    }

    // ── 그리기 ──
    var off = document.createElement('canvas'); off.width = N; off.height = N;
    var octx = off.getContext('2d');
    function blit(vals, f, x, y, s, flip) {
      var im = octx.createImageData(N, N);
      for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) {
        var sx = flip ? N - 1 - xx : xx, sy = flip ? N - 1 - yy : yy;
        var v = Math.max(0, Math.min(1, f(vals[sy * N + sx]))) * 255, o = (yy * N + xx) * 4;
        im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255;
      }
      octx.putImageData(im, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, x, y, s, s);
    }
    var L = {};
    function draw() {
      if (!S.obj) return;
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var s, P;
      if (narrow) {
        s = Math.floor((w - 36) / 2);
        P = [{ x: 12, y: 26 }, { x: 24 + s, y: 26 }, { x: Math.round((w - s) / 2), y: 26 + s + 52 }];
      } else {
        s = Math.floor(Math.min((w - 60) / 3, h - 64));
        var gap = (w - 3 * s) / 4;
        P = [{ x: gap, y: 28 }, { x: 2 * gap + s, y: 28 }, { x: 3 * gap + 2 * s, y: 28 }];
      }
      L = { s: s, P: P };
      // 물체
      var om = 0; for (var i = 0; i < N * N; i++) om = Math.max(om, S.obj[i]);
      blit(S.obj, function (v) { return st.obj === 'phase' ? (om > 0 ? 0.15 + 0.85 * v / om : 0.15) : v; }, P[0].x, P[0].y, s, false);
      // 스펙트럼(가운데가 0 진동수)
      var sh = new Float64Array(N * N);
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) sh[((y + N / 2) % N) * N + (x + N / 2) % N] = S.spec[y * N + x];
      var dec = st.obj === 'phase' ? 8 : 5;     // 약한 위상 물체는 회절된 빛이 아주 약해 더 넓은 로그 범위로 보인다
      blit(sh, function (v) { return Math.pow(Math.max(0, 1 + Math.log(Math.max(v / S.smax, 1e-12)) / Math.LN10 / dec), 0.6); }, P[1].x, P[1].y, s, false);
      // 상(뒤집힘), 자동 밝기
      var scale = S.max > 1e-9 ? 1 / S.max : 1;
      blit(S.img, function (v) { return v * scale; }, P[2].x, P[2].y, s, true);
      // 테두리와 이름
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      var titles = [st.obj === 'phase' ? '물체: 위상 φ(ξ, η) (진폭은 1)' : '물체: 진폭 투과율', '푸리에 면 |G|² (로그) + 가리개', '상의 세기 (뒤집힘)'];
      for (var k = 0; k < 3; k++) {
        ctx.strokeRect(P[k].x - 0.5, P[k].y - 0.5, s + 1, s + 1);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText(titles[k], P[k].x, P[k].y - 8);
      }
      ctx.fillStyle = T.figMuted;
      ctx.fillText('가로·세로 ' + (N * DX).toFixed(2) + ' mm', P[0].x, P[0].y + s + 16);
      var fm = N / 2 * DF;
      ctx.fillText('f_x, f_y: −' + fm.toFixed(0) + ' ~ ' + fm.toFixed(0) + ' mm⁻¹', P[1].x, P[1].y + s + 16);
      ctx.fillText('밝기: 최댓값 ' + S.max.toFixed(3) + ' 을 흰색으로', P[2].x, P[2].y + s + 16);
      // 가리개 덧그림
      var cx = P[1].x + s / 2, cy = P[1].y + s / 2, pxf = s / (N * DF);
      var rr = st.size * pxf;
      ctx.save();
      ctx.beginPath(); ctx.rect(P[1].x, P[1].y, s, s); ctx.clip();
      ctx.strokeStyle = T.figAmber; ctx.fillStyle = T.figAmber; ctx.lineWidth = 2;
      ctx.globalAlpha = 1;
      if (st.mask === 'low' || st.mask === 'high') {
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 2 * Math.PI); ctx.stroke();
        if (st.mask === 'high') { ctx.globalAlpha = 0.45; ctx.fill(); }
      } else if (st.mask === 'hs') { ctx.strokeRect(P[1].x - 2, cy - rr, s + 4, 2 * rr); }
      else if (st.mask === 'vs') { ctx.strokeRect(cx - rr, P[1].y - 2, 2 * rr, s + 4); }
      else if (st.mask === 'ds') {
        ctx.translate(cx, cy); ctx.rotate(-Math.PI / 4); ctx.strokeRect(-s, -rr, 2 * s, 2 * rr);
      } else if (st.mask === 'dots') {
        ctx.globalAlpha = 0.8;
        st.pts.forEach(function (p) { ctx.beginPath(); ctx.arc(cx + p[0] * pxf, cy - p[1] * pxf, Math.max(rr / 2, 2), 0, 2 * Math.PI); ctx.fill(); });
      } else if (st.mask === 'zp' || st.mask === 'dark') {
        ctx.strokeStyle = st.mask === 'zp' ? T.figTeal : T.figAmber; ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(pxf * DF * 0.9, 4), 0, 2 * Math.PI);
        if (st.mask === 'dark') ctx.fill(); else { ctx.lineWidth = 2.5; ctx.stroke(); }
      }
      ctx.restore();
      if (st.mask === 'dots' && st.pts.length === 0) {
        ctx.fillStyle = T.figAmber; ctx.textAlign = 'center';
        ctx.fillText('스펙트럼의 점을 눌러 가리기', cx, P[1].y + s - 8);
      }
    }
    cv.canvas.addEventListener('click', function (e) {
      if (st.mask !== 'dots' || !L.P) return;
      var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, P = L.P[1], s = L.s;
      if (x < P.x || x > P.x + s || y < P.y || y > P.y + s) return;
      var pxf = s / (N * DF);
      st.pts.push([(x - P.x - s / 2) / pxf, -(y - P.y - s / 2) / pxf]);
      compute();
    });
    api.onResize(draw);
    compute();
  },
});
