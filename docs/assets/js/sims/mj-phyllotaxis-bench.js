/* 발생생물학 8 ⑦: 잎차례 생성 실험대 — 억제장(옥신 고갈) 규칙만으로 원기를 차례로 놓아 발산각의 수렴과 접촉 나선을 본다 */
Sims.register('mj-phyllotaxis-bench', {
  title: '잎차례 생성 실험대',
  caption: '억제장 규칙만 넣은 실험대다. 새 원기는 꼭대기 영역의 가장자리에서 기존 원기들의 억제가 가장 약한 각도에 생기고, ' +
    '그 억제가 문턱 아래로 떨어질 때까지 기다린다(그 기다림이 플라스토크론이다). 기존 원기는 바깥으로 밀려난다. ' +
    '“원기 40개까지”를 누르고 오른쪽 기록 그래프를 보라. 억제 반지름을 2.9 에서 1.1 쯤까지 줄이면 발산각이 황금각 근처 ' +
    '(137~141°)의 한 값으로 모이고, 초기 두 원기의 각도를 90°·150°·179° 어디로 바꾸어도 같은 값으로 간다. 1 보다 작게 줄이면 ' +
    '초기 각도에 따라 99.5° 부근의 다른 가지로 빠지기도 한다 — 억제장 모형에는 황금각 말고도 안정한 해가 있다. ' +
    '반대로 억제 반지름을 키우면 2열(180°)로 갈아탄다(원기를 하나씩 놓는 이 모형에서 ⑥ 표의 3열 120° 는 나오지 않는다). ' +
    '밀려남 속도를 바꾸면 플라스토크론이 그만큼 짧아지거나 길어져 무늬는 거의 그대로다 — 무늬를 정하는 것은 둘의 곱 Γ 이다. ' +
    '접촉 나선은 가운데쯤 원기 하나를 골라 가장 가까운 두 이웃의 번호 차이로 재어 표시하며, 억제 반지름을 줄이면 (3, 5) 에서 ' +
    '(5, 8) 로 올라간다. 원반 그림의 반지름은 로그 눈금이라 안쪽이 눌려 보이지만 각도는 그대로다. 단순화: 원기를 점으로 보고 ' +
    '억제를 거리의 세제곱에 반비례하는 양으로 더했으며, 반지름은 플라스토크론마다 일정 배수로 커진다고 두었다. 화면의 Γ 가 ' +
    '⑥ 예제 5 의 h 에 해당하는 양이지만 기하가 달라 나선 쌍이 바뀌는 눈금 값은 서로 맞지 않는다 — 같은 것은 바뀌는 차례다. ' +
    '난수는 쓰지 않아 같은 설정이면 늘 같은 결과가 나온다.',
  init: function (api) {
    var PSI = 137.5078 * Math.PI / 180, SPOW = 3, KEEP = 16, NG = 240;
    var st = { D: 2.90, R0: 1.0, g: 0.50, init: 90, ideal: false, para: true, P: [], t: 0, ang: [], T: 0 };

    function reset() {
      st.P = [{ a: 0, b: 0 }, { a: st.init * Math.PI / 180, b: 0 }];
      st.t = 0; st.ang = []; st.T = 0;
    }
    reset();

    function rad(i, t) { return st.R0 * Math.exp(st.g * (t - st.P[i].b)); }
    function energy(th, t) {
      var E = 0, x0 = st.R0 * Math.cos(th), y0 = st.R0 * Math.sin(th);
      for (var i = Math.max(0, st.P.length - KEEP); i < st.P.length; i++) {
        var r = rad(i, t), dx = x0 - r * Math.cos(st.P[i].a), dy = y0 - r * Math.sin(st.P[i].a);
        var d = Math.sqrt(dx * dx + dy * dy); if (d < 1e-9) d = 1e-9;
        E += Math.pow(st.D / d, SPOW);
      }
      return E;
    }
    function minE(t) {
      var bE = Infinity, bT = 0, i, s, th, E;
      for (i = 0; i < NG; i++) { th = i * 2 * Math.PI / NG; E = energy(th, t); if (E < bE) { bE = E; bT = th; } }
      var w = 2 * Math.PI / NG;
      for (s = 0; s < 2; s++) {
        for (i = -6; i <= 6; i++) { th = bT + i * w / 6; E = energy(th, t); if (E < bE) { bE = E; bT = th; } }
        w /= 6;
      }
      return { E: bE, th: bT };
    }
    function step() {
      if (st.P.length > 120) return false;
      var lo = st.t, hi = st.t + 0.02, n = 0;
      while (minE(hi).E > 1 && n < 40) { hi = st.t + (hi - st.t) * 2; n++; }
      if (n >= 40) return false;
      for (var k = 0; k < 26; k++) { var mid = (lo + hi) / 2; if (minE(mid).E > 1) lo = mid; else hi = mid; }
      st.t = hi;
      var th = st.ideal ? (st.P[st.P.length - 1].a + PSI) % (2 * Math.PI) : minE(st.t).th;
      var d = ((th - st.P[st.P.length - 1].a) * 180 / Math.PI) % 360;
      if (d < 0) d += 360; if (d > 180) d -= 360;
      st.ang.push(d);
      st.P.push({ a: th, b: st.t });
      st.T = st.t / Math.max(1, st.P.length - 2);
      return true;
    }
    function parastichy() {
      /* 안쪽·바깥쪽 이웃이 모두 있는 '가운데' 원기를 기준으로 잰다.
         끝에서 몇째 원기를 기준으로 잡으면 바깥쪽 이웃이 모자라 쌍이 (3, 5) 에서 더 올라가지 못한다. */
      var n = st.P.length; if (n < 20) return null;
      var j = Math.floor(n / 2), ds = [];
      for (var k = 0; k < n; k++) {
        if (k === j) continue;
        var rj = rad(j, st.t), rk = rad(k, st.t);
        var dx = rj * Math.cos(st.P[j].a) - rk * Math.cos(st.P[k].a);
        var dy = rj * Math.sin(st.P[j].a) - rk * Math.sin(st.P[k].a);
        ds.push([Math.sqrt(dx * dx + dy * dy) / rj, Math.abs(k - j)]);
      }
      ds.sort(function (p, q) { return p[0] - q[0]; });
      var m0 = ds[0][1], m1 = 0;
      for (var q2 = 1; q2 < ds.length; q2++) { if (ds[q2][1] !== m0) { m1 = ds[q2][1]; break; } }
      if (!m1) return null;
      return [m0, m1].sort(function (p, q) { return p - q; });
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.58; },
      label: '왼쪽은 분열 조직 꼭대기를 위에서 본 원기 배치, 오른쪽은 원기 번호에 대한 발산각 기록 그래프' });
    var ctx = cv.ctx;
    var rN = api.readout('원기 수 · 마지막 발산각: ');
    var rA = api.readout('최근 10개의 평균 발산각: ');
    var rT = api.readout('플라스토크론 T · 밀려남 곱 Γ: ');
    var rP = api.readout('접촉 나선(잰 값): ');

    var gB = api.group();
    api.button('한 걸음', function () { step(); draw(); }, { parent: gB });
    api.button('원기 40개까지', function () {
      while (st.P.length < 40 && step()) { /* 계속 */ }
      draw();
    }, { primary: true, parent: gB });
    api.button('처음으로', function () { reset(); draw(); }, { parent: gB });
    var bPa = api.button('접촉 나선 잇기', function () { st.para = !st.para; bPa.setAttribute('aria-pressed', st.para ? 'true' : 'false'); draw(); },
      { toggle: true, pressed: true, parent: gB });
    var bId = api.button('규칙 대신 황금각 쓰기', function () {
      st.ideal = !st.ideal; bId.setAttribute('aria-pressed', st.ideal ? 'true' : 'false'); reset(); draw();
    }, { toggle: true, pressed: false, parent: gB });

    api.slider({ id: 'mj-phyllotaxis-bench-d', label: '억제 반지름', min: 0.6, max: 4.0, step: 0.05, value: st.D,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.D = v; reset(); draw(); } });
    api.slider({ id: 'mj-phyllotaxis-bench-r', label: '꼭대기 영역 반지름', min: 0.6, max: 1.6, step: 0.05, value: st.R0,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.R0 = v; reset(); draw(); } });
    api.slider({ id: 'mj-phyllotaxis-bench-g', label: '바깥으로 밀려나는 속도', min: 0.2, max: 1.5, step: 0.05, value: st.g,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.g = v; reset(); draw(); } });
    api.slider({ id: 'mj-phyllotaxis-bench-i', label: '초기 두 원기의 각도', min: 30, max: 179, step: 1, value: st.init,
      format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.init = v; reset(); draw(); } });

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      var dw = narrow ? w : w * 0.5, dh = narrow ? h * 0.52 : h;
      var gx0 = narrow ? 0 : w * 0.5, gy0 = narrow ? h * 0.52 : 0;
      var gw = narrow ? w : w * 0.5, gh = narrow ? h * 0.48 : h;

      /* ── 왼쪽: 원반 (반지름은 로그 눈금) ── */
      var cx = dw / 2, cy = dh / 2 + 10;
      var Rpix = Math.min(dw, dh) / 2 - 24, R0pix = Rpix * 0.17;
      var lmax = 0;
      for (var i = 0; i < st.P.length; i++) lmax = Math.max(lmax, Math.log(rad(i, st.t) / st.R0));
      function rho(r) {
        var l = Math.log(r / st.R0);
        return lmax < 1e-6 ? R0pix : R0pix + (Rpix - R0pix) * l / lmax;
      }
      ctx.fillStyle = T.figPanel; ctx.beginPath(); ctx.arc(cx, cy, Rpix + 14, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke();
      var pt = [];
      for (i = 0; i < st.P.length; i++) {
        var r = rho(rad(i, st.t));
        pt.push([cx + r * Math.cos(-st.P[i].a), cy + r * Math.sin(-st.P[i].a)]);
      }
      var par = parastichy();
      if (st.para && par) {
        ctx.lineWidth = 1.6;
        [[par[0], T.figBlue], [par[1], T.figGreen]].forEach(function (pc) {
          ctx.strokeStyle = pc[1];
          for (var k = 0; k + pc[0] < pt.length; k++) {
            ctx.beginPath(); ctx.moveTo(pt[k][0], pt[k][1]); ctx.lineTo(pt[k + pc[0]][0], pt[k + pc[0]][1]); ctx.stroke();
          }
        });
      }
      ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.arc(cx, cy, R0pix, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.stroke();
      var md = Infinity;
      for (i = 1; i < pt.length; i++) for (var q = 0; q < i; q++) {
        var ddx = pt[i][0] - pt[q][0], ddy = pt[i][1] - pt[q][1];
        md = Math.min(md, Math.sqrt(ddx * ddx + ddy * ddy));
      }
      var pr = pt.length < 2 ? 14 : Math.max(3.5, Math.min(0.52 * md, R0pix * 0.5, 15));
      for (i = 0; i < pt.length; i++) {
        ctx.fillStyle = i >= pt.length - 1 ? T.figSoftAmber : T.figSoftGreen;
        ctx.beginPath(); ctx.arc(pt[i][0], pt[i][1], pr, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke();
        if (i >= pt.length - 12 && pr >= 8) {
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText(String(i), pt[i][0], pt[i][1] + 4);
        }
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('위에서 내려다본 분열 조직 (번호는 생긴 차례)', 4, 12);
      ctx.fillText('가운데 파란 원 = 꼭대기 영역 · 반지름은 로그 눈금', 4, dh - 4);

      /* ── 오른쪽: 기록 그래프 ── */
      var PL = gx0 + 44, PR = gx0 + gw - 14, PT = gy0 + 30, PB = gy0 + gh - 38;
      ctx.fillStyle = T.figPanel; ctx.fillRect(PL, PT, PR - PL, PB - PT);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(PL, PT, PR - PL, PB - PT);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var v = 0; v <= 180; v += 30) {
        var y = PB - v / 200 * (PB - PT);
        ctx.beginPath(); ctx.moveTo(PL, y); ctx.lineTo(PR, y); ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.stroke();
        if (v % 60 === 0) ctx.fillText(v + '°', PL - 6, y + 4);
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = T.figInk; ctx.fillText('발산각 기록', PL, gy0 + 20);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('원기 번호', (PL + PR) / 2, PB + 30);
      var NX = 40;
      if (st.ang.length === 0) {
        ctx.fillStyle = T.figMuted;
        ctx.fillText('아직 기록이 없다 — 단추를 눌러 원기를 놓아 보자', (PL + PR) / 2, (PT + PB) / 2);
      } else {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
        for (i = 0; i < st.ang.length; i++) {
          var X = PL + (i + 1) / NX * (PR - PL), Y = PB - Math.abs(st.ang[i]) / 200 * (PB - PT);
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.stroke();
        ctx.fillStyle = T.figRed;
        for (i = 0; i < st.ang.length; i++) {
          var X2 = PL + (i + 1) / NX * (PR - PL), Y2 = PB - Math.abs(st.ang[i]) / 200 * (PB - PT);
          ctx.beginPath(); ctx.arc(X2, Y2, 2.6, 0, 6.2832); ctx.fill();
        }
      }
      for (var qq = 0; qq <= NX; qq += 10) {
        var XT = PL + qq / NX * (PR - PL);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(XT, PT); ctx.lineTo(XT, PB); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(String(qq), XT, PB + 13);
      }

      var last = st.ang.length ? Math.abs(st.ang[st.ang.length - 1]).toFixed(1) + '°' : '–';
      rN.set(st.P.length + '개 · ' + last);
      if (st.ang.length >= 10) {
        var s = 0; for (i = st.ang.length - 10; i < st.ang.length; i++) s += Math.abs(st.ang[i]);
        rA.set((s / 10).toFixed(1) + '°');
      } else rA.set('원기 12개 이상에서');
      rT.set(st.T > 0 ? st.T.toFixed(2) + ' · ' + (st.g * st.T).toFixed(3) : '–');
      rP.set(par ? '(' + par[0] + ', ' + par[1] + ')' : '원기 20개 이상에서');
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
