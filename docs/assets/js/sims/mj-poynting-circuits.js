/* 전자기학 7 전자기장의 보존 법칙: 포인팅 벡터로 보는 회로 소자의 에너지 흐름 — 저항선·축전기·솔레노이드 */
Sims.register('mj-poynting-circuits', {
  title: '포인팅 벡터로 보는 회로 소자의 에너지 흐름',
  caption: '장면을 고르고 전류·저항·변화율을 바꿔 보자. 단면에 E(빨강), B(파랑), S = E×B/μ₀(초록)를 그렸고, 화살표 길이와 ⊙·⊗ 기호의 크기는 각 양의 크기에 비례한다(축전기의 S 화살표는 고른 전류에서 V = 200 V일 때를 기준으로 잡았다). 옆면을 지나는 포인팅 선속(들어오면 +)이 저항선에서는 I²R, 축전기에서는 d(½CV²)/dt, 솔레노이드에서는 d(½LI²)/dt와 언제나 같다. 축전기를 방전으로, 솔레노이드의 dI/dt를 음수로 바꾸면 S가 바깥으로 뒤집혀 에너지가 옆면으로 빠져나간다. 모형: 저항선은 예제 4의 니크롬선(반지름 0.25 mm, 길이 5.0 m)이고 표면 바로 바깥의 축 방향 E는 속과 같게 놓았다. 축전기는 예제 6의 원판(반지름 5.0 cm, 간격 2.0 mm, 가장자리 효과 무시, 일정한 전류로 충전·방전, 간격은 과장해 그림), 솔레노이드는 예제 7의 것(n = 2000회/m, 반지름 2.0 cm, 길이 0.50 m, 끝 효과 무시)이며 모두 준정적 근사이다.',
  init: function (api) {
    var MU0 = 4 * Math.PI * 1e-7, EPS0 = 8.854e-12;
    // 저항선(예제 4)
    var WA = 0.25e-3, WL = 5.0;
    // 축전기(예제 6)
    var CR = 0.050, CD = 2.0e-3, CC = EPS0 * Math.PI * CR * CR / CD, VMAX = 200;
    // 솔레노이드(예제 7)
    var SN = 2000, SR = 0.020, SLEN = 0.50, SL = MU0 * SN * SN * Math.PI * SR * SR * SLEN;

    var st = { scene: 'wire', I: 4.55, R: 48.4, cI: 0.05, cV: 100, charging: true, t: 0, sI: 3.0, sdI: 100 };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.5; }, label: '회로 소자의 단면에 그린 E, B, S 화살표' });
    var ctx = cv.ctx;

    var rA = api.readout('');
    var rB = api.readout('');
    var rC = api.readout('');
    var rP = api.readout('옆면으로 들어오는 포인팅 선속 ');
    var rQ = api.readout('');

    var gScene = api.group();
    var SCENES = [['wire', '(가) 저항선'], ['cap', '(나) 축전기'], ['sol', '(다) 솔레노이드']];
    var sbtn = SCENES.map(function (s) {
      return api.button(s[1], function () { choose(s[0]); }, { toggle: true, pressed: s[0] === st.scene, parent: gScene });
    });

    // 저항선 조작
    var gW = api.group();
    var slI = api.slider({ id: 'mj-poynting-circuits-i', label: '전류 I', min: 0.5, max: 6, step: 0.05, value: st.I, parent: gW,
      format: function (v) { return v.toFixed(2) + ' A'; }, onInput: function (v) { st.I = v; draw(); } });
    var slR = api.slider({ id: 'mj-poynting-circuits-r', label: '저항 R', min: 5, max: 60, step: 0.1, value: st.R, parent: gW,
      format: function (v) { return v.toFixed(1) + ' Ω'; }, onInput: function (v) { st.R = v; draw(); } });
    api.button('예제 4 조건', function () { slI.set(1000 / 220); slR.set(220 * 220 / 1000); }, { parent: gW });

    // 축전기 조작
    var gC = api.group();
    var bCh = api.button('충전', function () { st.charging = true; sync(); draw(); }, { toggle: true, pressed: true, parent: gC });
    var bDis = api.button('방전', function () { st.charging = false; sync(); draw(); }, { toggle: true, pressed: false, parent: gC });
    var slCI = api.slider({ id: 'mj-poynting-circuits-ci', label: '전류 I', min: 10, max: 100, step: 1, value: st.cI * 1000, parent: gC,
      format: function (v) { return v.toFixed(0) + ' mA'; }, onInput: function (v) { st.cI = v / 1000; draw(); } });
    var bPlay = api.button('시간 흐르기', function () {
      if (loop.wanted) { loop.pause(); } else { if ((st.charging && st.cV >= VMAX) || (!st.charging && st.cV <= 0)) st.cV = st.charging ? 0 : VMAX; loop.play(); }
      sync(); draw();
    }, { primary: true, parent: gC });
    api.button('예제 6 조건', function () { loop.pause(); st.charging = true; st.cV = 100; slCI.set(50); sync(); draw(); }, { parent: gC });

    // 솔레노이드 조작
    var gS = api.group();
    var slSI = api.slider({ id: 'mj-poynting-circuits-si', label: '전류 I', min: 0, max: 5, step: 0.05, value: st.sI, parent: gS,
      format: function (v) { return v.toFixed(2) + ' A'; }, onInput: function (v) { st.sI = v; draw(); } });
    var slSD = api.slider({ id: 'mj-poynting-circuits-sd', label: 'dI/dt', min: -200, max: 200, step: 1, value: st.sdI, parent: gS,
      format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(0) + ' A/s'; }, onInput: function (v) { st.sdI = v; draw(); } });
    api.button('예제 7 조건', function () { slSI.set(3.0); slSD.set(100); }, { parent: gS });

    var loop = api.loop(function (dt) {
      if (st.scene !== 'cap') { loop.pause(); sync(); return; }
      var rate = 20e-9;                      // 화면 1 s = 20 ns
      var dV = st.cI / CC * dt * rate;
      st.cV += st.charging ? dV : -dV;
      st.t += dt * rate;
      if (st.cV >= VMAX) { st.cV = VMAX; loop.pause(); sync(); }
      if (st.cV <= 0) { st.cV = 0; loop.pause(); sync(); }
      draw();
    });
    loop.pause();

    function sync() {
      sbtn.forEach(function (b, i) { b.setAttribute('aria-pressed', SCENES[i][0] === st.scene ? 'true' : 'false'); });
      gW.style.display = st.scene === 'wire' ? '' : 'none';
      gC.style.display = st.scene === 'cap' ? '' : 'none';
      gS.style.display = st.scene === 'sol' ? '' : 'none';
      bCh.setAttribute('aria-pressed', st.charging ? 'true' : 'false');
      bDis.setAttribute('aria-pressed', st.charging ? 'false' : 'true');
      bPlay.textContent = loop.wanted ? '멈춤' : '시간 흐르기';
    }
    function choose(s) { st.scene = s; if (s !== 'cap') loop.pause(); sync(); draw(); }

    /* ── 수 표기 ── */
    function si(v, unit, dig) {
      dig = dig === undefined ? 3 : dig;
      if (v === 0 || !isFinite(v)) return '0 ' + unit;
      var a = Math.abs(v), P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p']];
      for (var i = 0; i < P.length; i++) {
        if (a >= P[i][0] * 0.9995 || i === P.length - 1) {
          var x = v / P[i][0], s = x.toPrecision(dig);
          if (s.indexOf('e') >= 0) s = (+s).toString();
          return s.replace('-', '−') + ' ' + P[i][1] + unit;
        }
      }
    }
    function sgnW(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + si(Math.abs(v), 'W'); }

    /* ── 벡터 ── */
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

    /* ── 그리기 도구 ── */
    function arrow(x1, y1, x2, y2, col, w) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
      if (L < 2) return;
      var ux = dx / L, uy = dy / L, hs = Math.min(9, 3 + L * 0.35);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * hs * 0.8, y2 - uy * hs * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hs - uy * hs * 0.55, y2 - uy * hs + ux * hs * 0.55);
      ctx.lineTo(x2 - ux * hs + uy * hs * 0.55, y2 - uy * hs - ux * hs * 0.55); ctx.closePath(); ctx.fill();
    }
    function sym(x, y, r, col, out, T) {   // ⊙(out) / ⊗
      if (r < 1.2) return;
      ctx.lineWidth = 1.5; ctx.strokeStyle = col; ctx.fillStyle = T.figPanel;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      if (out) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(1.3, r * 0.28), 0, 2 * Math.PI); ctx.fill(); }
      else { var d = r * 0.62; ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x - d, y + d); ctx.lineTo(x + d, y - d); ctx.stroke(); }
    }
    function label(txt, x, y, col, align, T, bold) {
      ctx.font = (bold ? '600 ' : '') + '13px ' + T.fontBody; ctx.textAlign = align || 'left'; ctx.fillStyle = col;
      ctx.fillText(txt, x, y);
    }
    function legend(T) {
      var y = 18, x = 12;
      [['E', T.figRed], ['B', T.figBlue], ['S', T.figGreen]].forEach(function (k, i) {
        ctx.fillStyle = k[1]; ctx.fillRect(x + i * 46, y - 9, 12, 4);
        label(k[0], x + i * 46 + 16, y, k[1], 'left', T, true);
      });
    }
    // 단면 좌표계: 화면 오른쪽 = right3, 화면 위 = up3, 화면 밖 = right3 × up3
    function frame(right3, up3) { return { r: right3, u: up3, o: cross(right3, up3) }; }
    function toScreen(F, v) { return [dot(v, F.r), -dot(v, F.u), dot(v, F.o)]; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      legend(T);
      if (st.scene === 'wire') drawWire(T, w, h);
      else if (st.scene === 'cap') drawCap(T, w, h);
      else drawSol(T, w, h);
    }

    /* ── (가) 저항선: 축 = z(화면 오른쪽), 단면의 위 = ŝ 방향 ── */
    function drawWire(T, w, h) {
      var I = st.I, R = st.R, V = I * R, E = V / WL;
      var Bs = function (s) { return s <= WA ? MU0 * I * s / (2 * Math.PI * WA * WA) : MU0 * I / (2 * Math.PI * s); };
      var Ssz = function (s) { return E * Bs(s) / MU0; };
      var F = frame([0, 0, 1], [0, 1, 0]);      // z 오른쪽, y 위
      var y0 = h / 2 + 8, A = Math.min((h - 70) / 3.7, w * 0.13), x0 = 24, x1 = w - 24;
      // 도선
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5;
      ctx.fillRect(x0, y0 - A, x1 - x0, 2 * A); ctx.strokeRect(x0, y0 - A, x1 - x0, 2 * A);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke(); ctx.setLineDash([]);
      label('전류 I →', x1 - 4, y0 + A + 18, T.figInk, 'right', T, true);
      label('저항선 단면(축을 품은 면)', x0, h - 8, T.figMuted, 'left', T);
      // 기준 크기(조작 범위의 최댓값)
      var Imax = 6, Rmax = 60, Eref = Imax * Rmax / WL, Bref = MU0 * Imax / (2 * Math.PI * WA), Sref = Eref * Bref / MU0;
      var ncol = Math.max(6, Math.floor((x1 - x0) / 70)); ncol -= ncol % 3;
      var dx = (x1 - x0) / ncol, Lmax = Math.min(dx * 0.8, A * 0.62);
      var rows = [0.3, 0.65, 1.0, 1.45];
      for (var c = 0; c < ncol; c++) {
        var xc = x0 + (c + 0.5) * dx, kind = c % 3;
        rows.forEach(function (f) {
          [1, -1].forEach(function (sg) {
            var s = f * WA, up = [0, sg, 0];          // 그 점의 ŝ (단면 위·아래)
            var yc = y0 - sg * f * A;
            if (kind === 0) {   // E: +z
              var L = Lmax * E / Eref;
              arrow(xc - L / 2, yc, xc + L / 2, yc, T.figRed, 2);
            } else if (kind === 1) {  // B ∝ ẑ × ŝ
              var b = cross([0, 0, 1], up), sc = toScreen(F, b);
              sym(xc, yc, 2 + 9 * Bs(s) / Bref, T.figBlue, sc[2] > 0, T);
            } else {   // S = E × B
              var sv = cross([0, 0, 1], cross([0, 0, 1], up)), q = toScreen(F, sv);
              var L2 = Lmax * Ssz(s) / Sref;
              arrow(xc - q[0] * L2 / 2, yc - q[1] * L2 / 2, xc + q[0] * L2 / 2, yc + q[1] * L2 / 2, T.figGreen, 2.4);
            }
          });
        });
      }
      var Ssurf = Ssz(WA), Pin = Ssurf * 2 * Math.PI * WA * WL;
      setRo('E = ', si(E, 'V/m'), 'B(표면) = ', si(Bs(WA), 'T'), 'S(표면) = ', si(Ssurf, 'W/m²') + ' (축을 향해 안쪽)');
      rP.set(sgnW(Pin));
      rQ.set(' 비교: I²R = ' + si(I * I * R, 'W'));
    }

    /* ── (나) 축전기: 축 = z(화면 위), 아래판 +, 위판 − ── */
    function drawCap(T, w, h) {
      var V = st.cV, I = st.cI, E = V / CD, sgn = st.charging ? 1 : -1;
      var dEdt = sgn * I / (EPS0 * Math.PI * CR * CR);       // ∂E/∂t
      var Bphi = function (s) { return MU0 * EPS0 * s / 2 * dEdt; };   // B_φ (부호 포함)
      var F = frame([1, 0, 0], [0, 0, 1]);      // x 오른쪽, z 위, 화면 밖 = −ŷ
      var cx = w / 2, Rp = Math.min(w * 0.36, 330), yT = 70, yB = h - 62;
      if (w < 560) { yT = 78; yB = h - 70; }
      var th = 8;
      // 도선과 전류
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, 24); ctx.lineTo(cx, yT - th); ctx.moveTo(cx, yB + th); ctx.lineTo(cx, h - 6); ctx.stroke();
      if (I > 0) {
        if (sgn > 0) { arrow(cx, h - 10, cx, yB + th + 6, T.figInk, 3); arrow(cx, yT - th - 6, cx, 26, T.figInk, 3); }
        else { arrow(cx, yB + th + 6, cx, h - 10, T.figInk, 3); arrow(cx, 26, cx, yT - th - 6, T.figInk, 3); }
      }
      label('I', cx + 10, h - 16, T.figInk, 'left', T, true);
      // 판
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.fillRect(cx - Rp, yT - th, 2 * Rp, th); ctx.strokeRect(cx - Rp, yT - th, 2 * Rp, th);
      ctx.fillStyle = T.figSoftRed;
      ctx.fillRect(cx - Rp, yB, 2 * Rp, th); ctx.strokeRect(cx - Rp, yB, 2 * Rp, th);
      var nq = Math.round(10 * V / VMAX);
      for (var k = 0; k < nq; k++) {
        var xq = cx - Rp + (k + 0.5) * 2 * Rp / nq;
        if (Math.abs(xq - cx) < 10) continue;
        label('−', xq, yT - th - 4, T.figBlue, 'center', T, true);
        label('+', xq, yB + th + 14, T.figRed, 'center', T, true);
      }
      label('−Q', cx - Rp - 6, yT, T.figBlue, 'right', T, true);
      label('+Q', cx - Rp - 6, yB + 8, T.figRed, 'right', T, true);
      // 기준 크기
      var Eref = VMAX / CD, Bref = MU0 * 0.1 / (2 * Math.PI * CR), Sref = Eref * MU0 * Math.max(I, 0.01) / (2 * Math.PI * CR) / MU0;   // S는 현재 전류에서 V = 200 V일 때를 기준으로
      var gap = yB - yT, nc = 5, Lmax = Math.min(Rp / nc * 0.85, 60);
      for (var side = -1; side <= 1; side += 2) {
        for (var j = 1; j <= nc; j++) {
          var f = j / nc, s = f * CR, xc = cx + side * f * Rp;
          var shat = [side, 0, 0];
          // E (위쪽) — 세로 화살표, 크기 비례
          var Le = (gap - 16) * E / Eref;
          arrow(xc - side * 14, yB - 6, xc - side * 14, yB - 6 - Le, T.figRed, 1.8);
          // B = B_φ φ̂, φ̂ = ẑ × ŝ
          var bvec = cross([0, 0, 1], shat).map(function (c) { return c * Bphi(s); });
          var bs = toScreen(F, bvec), bmag = Math.abs(Bphi(s));
          sym(xc, yT + gap * 0.3, 2 + 9 * bmag / Bref, T.figBlue, bs[2] > 0, T);
          // S = E × B / μ0
          var svec = cross([0, 0, E], bvec).map(function (c) { return c / MU0; });
          var ss = toScreen(F, svec), smag = Math.hypot(ss[0], ss[1]);
          if (smag > 0) {
            var L = Lmax * smag / Sref, ux = ss[0] / smag;
            arrow(xc - ux * L / 2, yT + gap * 0.62, xc + ux * L / 2, yT + gap * 0.62, T.figGreen, 2.4);
          }
        }
      }
      ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, yT + 2); ctx.lineTo(cx, yB - 2); ctx.stroke(); ctx.setLineDash([]);
      label((st.charging ? '충전 중' : '방전 중') + ' · t = ' + (st.t * 1e9).toFixed(0) + ' ns', w - 12, 18, T.figInk, 'right', T, true);
      label('측면 단면(간격 과장)', w - 12, h - 8, T.figMuted, 'right', T);
      var BR = Math.abs(Bphi(CR)), SR_ = E * BR / MU0, Pin = (st.charging ? 1 : -1) * SR_ * 2 * Math.PI * CR * CD;
      setRo('V = ', si(V, 'V'), 'E = ', si(E, 'V/m'), 'S(가장자리) = ', si(SR_, 'W/m²') + (V > 0 ? (st.charging ? ' (안쪽)' : ' (바깥쪽)') : ''), 'B(가장자리) = ' + si(BR, 'T'));
      rP.set(sgnW(Pin));
      rQ.set(' 비교: d(½CV²)/dt = ' + sgnW((st.charging ? 1 : -1) * V * I));
    }

    /* ── (다) 솔레노이드: 축 = z(화면 오른쪽) ── */
    function drawSol(T, w, h) {
      var I = st.sI, dI = st.sdI, B = MU0 * SN * I;
      var Ephi = function (s) { return -s / 2 * MU0 * SN * dI; };   // E_φ (부호 포함)
      var F = frame([0, 0, 1], [0, 1, 0]);
      var y0 = h / 2 + 8, A = Math.min((h - 90) / 2.4, w * 0.2), x0 = 30, x1 = w - 30;
      // 감은 도선: 위쪽 벽(ŝ = +y)과 아래쪽 벽, 전류 방향 φ̂ = ẑ × ŝ
      var nw = Math.floor((x1 - x0) / 26);
      [1, -1].forEach(function (sg) {
        var yw = y0 - sg * A;
        var cur = toScreen(F, cross([0, 0, 1], [0, sg, 0]));
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, yw); ctx.lineTo(x1, yw); ctx.stroke();
        for (var k = 0; k < nw; k++) sym(x0 + (k + 0.5) * (x1 - x0) / nw, yw, I > 0 ? 6 : 1, T.figInk, cur[2] > 0, T);
      });
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke(); ctx.setLineDash([]);
      var Bref = MU0 * SN * 5, Eref = SR / 2 * MU0 * SN * 200, Sref = Eref * Bref / MU0;
      var ncol = Math.max(6, Math.floor((x1 - x0) / 70)); ncol -= ncol % 3;
      var dx = (x1 - x0) / ncol, Lmax = Math.min(dx * 0.8, A * 0.4);
      var rows = [0.25, 0.55, 0.85];
      for (var c = 0; c < ncol; c++) {
        var xc = x0 + (c + 0.5) * dx, kind = c % 3;
        rows.forEach(function (f) {
          [1, -1].forEach(function (sg) {
            var s = f * SR, shat = [0, sg, 0], yc = y0 - sg * f * A;
            var evec = cross([0, 0, 1], shat).map(function (q) { return q * Ephi(s); });
            if (kind === 0) {   // B: +z
              var L = Lmax * B / Bref; arrow(xc - L / 2, yc, xc + L / 2, yc, T.figBlue, 2);
            } else if (kind === 1) {   // E (φ 방향, 단면에 수직)
              var es = toScreen(F, evec);
              sym(xc, yc, 2 + 9 * Math.abs(Ephi(s)) / Eref, T.figRed, es[2] > 0, T);
            } else {   // S = E × B / μ0
              var svec = cross(evec, [0, 0, B]).map(function (q) { return q / MU0; });
              var ss = toScreen(F, svec), sm = Math.hypot(ss[0], ss[1]);
              if (sm > 0) { var L2 = Lmax * sm / Sref, uy = ss[1] / sm; arrow(xc, yc - uy * L2 / 2, xc, yc + uy * L2 / 2, T.figGreen, 2.4); }
            }
          });
        });
      }
      label('솔레노이드 단면(축을 품은 면) · 감은 도선 ⊙ ⊗', x0, h - 8, T.figMuted, 'left', T);
      var ER = Math.abs(Ephi(SR)), SRv = ER * B / MU0, Pin = SN * SN * MU0 * SR * I * dI / 2 * 2 * Math.PI * SR * SLEN;
      setRo('B = ', si(B, 'T'), 'E(옆면) = ', si(ER, 'V/m'), 'S(옆면) = ', si(SRv, 'W/m²') + (I * dI > 0 ? ' (안쪽)' : I * dI < 0 ? ' (바깥쪽)' : ''));
      rP.set(sgnW(Pin));
      rQ.set(' 비교: d(½LI²)/dt = LI·dI/dt = ' + sgnW(SL * I * dI));
    }
    function setRo(a1, a2, b1, b2, c1, c2, extra) {
      rA.set(a1 + a2); rB.set(b1 + b2); rC.set(c1 + c2 + (extra ? ' · ' + extra : ''));
    }

    sync();
    draw();
    api.onResize(draw);
  },
});
