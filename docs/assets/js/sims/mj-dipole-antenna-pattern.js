/* 전자기학 9 퍼텐셜과 복사: 진동하는 전기 쌍극자의 전기장선(지연 퍼텐셜의 정확한 장)과 중앙 급전 선형 안테나의 복사 무늬·복사 저항·지향성 */
Sims.register('mj-dipole-antenna-pattern', {
  title: '쌍극자 복사 무늬와 선형 안테나',
  caption: '탭 ①: z 축 위에서 p(t) = p₀ cos ωt 로 진동하는 점 쌍극자의 전기장선이다. 근접장·중간 구역·복사 구역을 모두 담은 정확한 장에서, 장선이 함수 Φ = sin²θ [sin(kr − ωt) + cos(kr − ωt)/(kr)] 의 등고선이라는 사실을 써서 그렸다(같은 간격의 등고선이라, 이웃한 두 장선을 z 축 둘레로 돌린 띠를 지나는 전기 선속이 모두 같다). 재생하거나 "1/8 주기" 버튼으로 넘기며, 쌍극자 근처에서 닫힌 고리가 떨어져 나가 반 파장 간격으로 퍼지는 모습과 축 방향(θ = 0)에는 장선이 없음을 보자. 점선 원은 r = λ/2π 이다. '
    + '탭 ②: 길이 L 인 중앙 급전 도선에 정상파 전류 I(z) = I₀ sin k(L/2 − |z|) 가 흐를 때 복사 무늬 [(cos(½kL cos θ) − cos ½kL)/sin θ]² 와, 이를 수치 적분한 복사 저항 R(정상파 진폭 I₀ 기준, 그리고 급전점 전류 기준)과 지향성 D 를 보인다. 도선은 가늘고 손실이 없다고 가정했다.',
  init: function (api) {
    var Z0 = 4e-7 * Math.PI * 2.998e8;
    var st = { tab: 1, R: 2.0, ph: 0, L: 0.5, cmp: true };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '진동하는 쌍극자의 전기장선 또는 선형 안테나의 전류 분포와 복사 무늬' });
    var ctx = cv.ctx;
    var r1 = api.readout('');
    var r2 = api.readout('');
    var r3 = api.readout('');

    var gTab = api.group();
    var b1 = api.button('① 쌍극자의 장선', function () { setTab(1); }, { toggle: true, pressed: true, parent: gTab });
    var b2 = api.button('② 선형 안테나', function () { setTab(2); }, { toggle: true, parent: gTab });

    var g1 = api.group();
    var bPlay = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g1 });
    api.button('1/8 주기 넘기기', function () { loop.pause(); bPlay.textContent = '재생'; st.ph = (Math.round(st.ph / (Math.PI / 4)) + 1) * Math.PI / 4; draw(); }, { parent: g1 });
    var sR = api.slider({ id: 'mj-dipole-antenna-pattern-r', label: '보이는 반지름', min: 0.2, max: 3, step: 0.05, value: st.R, parent: g1, format: function (v) { return v.toFixed(2) + ' λ'; }, onInput: function (v) { st.R = v; draw(); } });

    var g2 = api.group();
    var sL = api.slider({ id: 'mj-dipole-antenna-pattern-l', label: '길이 L/λ', min: 0.05, max: 1.5, step: 0.01, value: st.L, parent: g2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.L = v; draw(); } });
    [0.1, 0.5, 1.0, 1.5].forEach(function (v) { api.button('L = ' + v + 'λ', function () { sL.set(v); }, { parent: g2 }); });
    var bCmp = api.button('짧은 쌍극자 sin²θ 겹치기', function () { st.cmp = !st.cmp; bCmp.setAttribute('aria-pressed', st.cmp ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g2 });

    function setTab(n) {
      st.tab = n;
      b1.setAttribute('aria-pressed', n === 1 ? 'true' : 'false'); b2.setAttribute('aria-pressed', n === 2 ? 'true' : 'false');
      g1.style.display = n === 1 ? '' : 'none'; g2.style.display = n === 2 ? '' : 'none';
      if (n === 2) loop.pause(); else if (!api.reduced && bPlay.textContent === '멈춤') loop.play();
      draw();
    }

    var loop = api.loop(function (dt) { st.ph += dt * 2 * Math.PI / 3; if (st.ph > 2 * Math.PI * 1000) st.ph -= 2 * Math.PI * 1000; draw(); });
    if (api.reduced) loop.pause();

    // ── 탭 1: 장선 = Φ 의 등고선 (marching squares)
    var NG = 220, grid = new Float64Array((NG + 1) * (NG + 1));
    function phi(x, z) {   // x, z 단위: λ, k = 2π
      var r = Math.sqrt(x * x + z * z); if (r < 1e-9) return NaN;
      var s2 = (x * x) / (r * r), kr = 2 * Math.PI * r, a = kr - st.ph;
      return s2 * (Math.sin(a) + Math.cos(a) / kr);
    }
    function drawDipole(T, w, h) {
      var S = Math.min(w, h) - 30, cx = w / 2, cy = h / 2 + 6, half = st.R;
      var sc = S / (2 * half);
      var i, j, x, z;
      var rmin = Math.max(0.012 * half, 0.004);
      for (j = 0; j <= NG; j++) for (i = 0; i <= NG; i++) {
        x = -half + 2 * half * i / NG; z = half - 2 * half * j / NG;
        grid[j * (NG + 1) + i] = (x * x + z * z < rmin * rmin) ? NaN : phi(x, z);
      }
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - S / 2, cy - S / 2, S, S); ctx.clip();
      ctx.fillStyle = T.figPanel; ctx.fillRect(cx - S / 2, cy - S / 2, S, S);
      // 근접장 경계 r = λ/2π
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, sc / (2 * Math.PI), 0, 2 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - S / 2); ctx.lineTo(cx, cy + S / 2); ctx.stroke();
      ctx.setLineDash([]);
      var dl = 0.2, maxLev = 24;
      ctx.lineWidth = 1.4;
      var cell = 2 * half / NG * sc;
      for (var sgn = -1; sgn <= 1; sgn += 2) {
        ctx.strokeStyle = sgn > 0 ? T.figRed : T.figBlue;
        ctx.beginPath();
        for (j = 0; j < NG; j++) for (i = 0; i < NG; i++) {
          var a = grid[j * (NG + 1) + i], b = grid[j * (NG + 1) + i + 1], c = grid[(j + 1) * (NG + 1) + i + 1], d = grid[(j + 1) * (NG + 1) + i];
          if (a !== a || b !== b || c !== c || d !== d) continue;
          var lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
          var k0 = sgn > 0 ? Math.max(1, Math.ceil(lo / dl)) : Math.max(1, Math.ceil(-hi / dl));
          var k1 = sgn > 0 ? Math.min(maxLev, Math.floor(hi / dl)) : Math.min(maxLev, Math.floor(-lo / dl));
          var X0 = cx - S / 2 + i * cell, Y0 = cy - S / 2 + j * cell;
          for (var kk = k0; kk <= k1; kk++) {
            var L = sgn * kk * dl, pts = [];
            if ((a - L) * (b - L) < 0) pts.push([X0 + cell * (L - a) / (b - a), Y0]);
            if ((b - L) * (c - L) < 0) pts.push([X0 + cell, Y0 + cell * (L - b) / (c - b)]);
            if ((d - L) * (c - L) < 0) pts.push([X0 + cell * (L - d) / (c - d), Y0 + cell]);
            if ((a - L) * (d - L) < 0) pts.push([X0, Y0 + cell * (L - a) / (d - a)]);
            if (pts.length >= 2) { ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); }
            if (pts.length === 4) { ctx.moveTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]); }
          }
        }
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(cx - S / 2, cy - S / 2, S, S);
      // 쌍극자: 지금의 p(t) = p0 cos ωt
      var pv = Math.cos(st.ph), pl = 14 * pv;
      ctx.strokeStyle = T.figInk; ctx.fillStyle = T.figInk; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy + pl); ctx.lineTo(cx, cy - pl); ctx.stroke();
      if (Math.abs(pl) > 3) { var sgnp = pl > 0 ? 1 : -1; ctx.beginPath(); ctx.moveTo(cx, cy - pl - sgnp * 5); ctx.lineTo(cx - 5, cy - pl + sgnp * 3); ctx.lineTo(cx + 5, cy - pl + sgnp * 3); ctx.closePath(); ctx.fill(); }
      // 눈금: λ/2 막대
      var bar = 0.5 * sc, bx = cx - S / 2 + 10, by = cy + S / 2 - 12;
      if (bar < S * 0.9) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bar, by); ctx.stroke();
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText('λ/2', bx + Math.min(bar, S * 0.8) + 6, by + 4);
      }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('z (쌍극자 축)', cx + 6, cy - S / 2 + 14);
      ctx.fillText('빨강·파랑: 장선의 감김 방향(Φ 의 부호)', cx - S / 2, cy - S / 2 - 6 > 10 ? cy - S / 2 - 6 : 12);
      var n8 = Math.round(((st.ph / (Math.PI / 4)) % 8 + 8) % 8 * 100) / 100;
      r1.set('ωt = ' + (Math.abs(n8 - Math.round(n8)) < 0.01 ? Math.round(n8) + '·π/4' : (st.ph % (2 * Math.PI)).toFixed(2) + ' rad'));
      r2.set('보이는 반지름 ' + st.R.toFixed(2) + ' λ (점선 원 r = λ/2π ≈ 0.16 λ)');
      r3.set('p(t)/p₀ = ' + pv.toFixed(2));
    }

    // ── 탭 2: 선형 안테나
    function g2fun(th, L) {
      var s = Math.sin(th); if (Math.abs(s) < 1e-9) return 0;
      var v = (Math.cos(Math.PI * L * Math.cos(th)) - Math.cos(Math.PI * L)) / s; return v * v;
    }
    function antennaNums(L) {
      var N = 2000, h = Math.PI / N, sum = 0, gmax = 0;
      for (var i = 0; i <= N; i++) {
        var t = i * h, gv = g2fun(t, L), wgt = (i === 0 || i === N) ? 1 : (i % 2 ? 4 : 2);
        sum += wgt * gv * Math.sin(t); if (gv > gmax) gmax = gv;
      }
      var I = sum * h / 3;
      return { I: I, R: Z0 * I / (2 * Math.PI), D: 2 * gmax / I, gmax: gmax };
    }
    function drawAntenna(T, w, h) {
      var narrow = w < 560, L = st.L, nm = antennaNums(L);
      var A1, A2;
      if (narrow) { A1 = { x: 10, y: 30, w: w - 20, h: h * 0.36 }; A2 = { x: 10, y: h * 0.36 + 60, w: w - 20, h: h * 0.64 - 70 }; }
      else { A1 = { x: 10, y: 30, w: w * 0.36, h: h - 50 }; A2 = { x: w * 0.4, y: 30, w: w * 0.6 - 10, h: h - 50 }; }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('전류 진폭 I(z) = I₀ sin k(L/2 − |z|)', A1.x, A1.y - 10);
      ctx.fillText('복사 무늬 (최댓값 1)', A2.x, A2.y - 10);
      // 도선: 1.5λ 를 A1 높이에 맞춤
      var sc = (A1.h - 20) / 1.5, cx = A1.x + A1.w * 0.32, cy = A1.y + A1.h / 2, hl = L / 2 * sc;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx, cy - hl); ctx.lineTo(cx, cy - 4); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx, cy + hl); ctx.stroke();
      ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx - 26, cy - 4); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx - 26, cy + 4); ctx.stroke();
      var amp = Math.min(A1.w * 0.55, 90);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx + 8, cy - hl); ctx.lineTo(cx + 8, cy + hl); ctx.stroke();
      ctx.lineWidth = 2.2;
      for (var sg = 0; sg < 2; sg++) {
        ctx.strokeStyle = sg === 0 ? T.figRed : T.figBlue; ctx.beginPath(); var on = false;
        for (var i = 0; i <= 300; i++) {
          var z = -L / 2 + L * i / 300, I = Math.sin(2 * Math.PI * (L / 2 - Math.abs(z)));
          var keep = sg === 0 ? I >= 0 : I <= 0;
          var X = cx + 8 + amp * Math.max(0, Math.abs(I)) * (sg === 0 ? 1 : 1), Y = cy - z * sc;
          if (keep) { if (!on) { ctx.moveTo(cx + 8, Y); on = true; } ctx.lineTo(X, Y); } else if (on) { ctx.lineTo(cx + 8, Y); on = false; }
        }
        ctx.stroke();
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('빨강 +, 파랑 − (반대 위상)', A1.x, A1.y + A1.h + 4);
      ctx.fillText('L = ' + L.toFixed(2) + ' λ', cx + 12, cy - hl - 6 < A1.y + 6 ? A1.y + 8 : cy - hl - 6);
      // 극좌표 무늬
      var pc = { x: A2.x + A2.w / 2, y: A2.y + A2.h / 2 }, Rp = Math.min(A2.w, A2.h) / 2 - 18;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      [0.5, 1].forEach(function (q) { ctx.beginPath(); ctx.arc(pc.x, pc.y, Rp * q, 0, 2 * Math.PI); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(pc.x, pc.y + Rp + 8); ctx.lineTo(pc.x, pc.y - Rp - 8); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.fillText('z (도선)', pc.x + 5, pc.y - Rp - 2);
      function polar(fn, color, dash, width) {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.beginPath();
        for (var i = 0; i <= 720; i++) {
          var t = i / 720 * 2 * Math.PI, r = fn(t) * Rp, X = pc.x + r * Math.sin(t), Y = pc.y - r * Math.cos(t);
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
      }
      if (st.cmp) polar(function (t) { return Math.pow(Math.sin(t), 2); }, T.figBlue, [6, 4], 1.6);
      polar(function (t) { return g2fun(t, L) / nm.gmax; }, T.figRed, [], 2.4);
      var fs = Math.sin(Math.PI * L), feed = fs * fs;
      r1.set('R(I₀ 기준) = ' + (nm.R < 10 ? nm.R.toFixed(2) : nm.R.toFixed(1)) + ' Ω');
      r2.set('R(급전점 기준) = ' + (feed > 0.02 ? ((nm.R / feed) < 10 ? (nm.R / feed).toFixed(2) : (nm.R / feed).toFixed(1)) + ' Ω' : '— (급전점 전류 ≈ 0)'));
      r3.set('지향성 D = ' + nm.D.toFixed(3));
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      if (st.tab === 1) drawDipole(T, w, h); else drawAntenna(T, w, h);
    }
    setTab(1);
    api.onResize(draw);
    draw();
  },
});
