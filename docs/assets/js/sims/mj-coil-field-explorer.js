/* 전자기학 4 정자기학: 코일이 만드는 자기장 탐색기 — 고리 하나, 고리 두 개(헬름홀츠·반헬름홀츠), 유한한 솔레노이드 */
Sims.register('mj-coil-field-explorer', {
  title: '코일이 만드는 자기장 탐색기 — 세기와 균일도',
  caption: '배치를 고르고 간격 d/R 이나 길이 L/R 를 바꿔 보자. 위 화면은 축을 품은 단면에서 비오–사바르 법칙으로 계산한 자기장선(같은 선속 간격의 선이라 촘촘할수록 장이 세다)과 세기 색지도이고, 도선 단면은 ⊙/⊗ 로 표시했다. 아래 그래프는 축 위의 B(z)이며, 균일도는 가운데 |z| ≤ 0.2R 구간에서 B 가 가운데 값과 가장 많이 다른 정도이다. 두 고리를 d = R 로 두면 가운데가 가장 평평해지고(헬름홀츠), 반대 방향 전류이면 가운데 B = 0 에 기울기 dB/dz 가 일정해진다(반헬름홀츠). 고리 장은 타원 적분으로 정확히 계산했고, 솔레노이드의 단면 그림은 고리 여러 개로 나눠 근사했으며 축 위 그래프와 읽기 값은 연속 면전류의 정확한 식이다.',
  init: function (api) {
    var st = { mode: 'two', d: 1.0, anti: false, L: 15 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.78; }, label: '코일 단면의 자기장선과 세기, 축 위 자기장 그래프' });
    var ctx = cv.ctx;

    var g1 = api.group();
    var MODES = [['one', '고리 하나'], ['two', '고리 두 개'], ['sol', '유한한 솔레노이드']];
    var mbtn = MODES.map(function (m) { return api.button(m[1], function () { st.mode = m[0]; sync(); compute(); }, { toggle: true, pressed: st.mode === m[0], parent: g1 }); });
    var bAnti = api.button('반대 방향 전류', function () { st.anti = !st.anti; sync(); compute(); }, { toggle: true, pressed: false, parent: g1 });
    var sD = api.slider({ id: 'mj-coil-field-explorer-d', label: '간격 d/R', min: 0.3, max: 2.0, step: 0.05, value: st.d,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; compute(); } });
    var sL = api.slider({ id: 'mj-coil-field-explorer-l', label: '길이 L/R', min: 0.5, max: 20, step: 0.5, value: st.L,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.L = v; compute(); } });
    var g2 = api.group();
    api.button('헬름홀츠 (d = R)', function () { st.mode = 'two'; st.anti = false; sD.set(1.0); sync(); compute(); }, { parent: g2 });
    api.button('반헬름홀츠 (d = R)', function () { st.mode = 'two'; st.anti = true; sD.set(1.0); sync(); compute(); }, { parent: g2 });
    api.button('예제 5 솔레노이드 (L/R = 15)', function () { st.mode = 'sol'; sL.set(15); sync(); compute(); }, { parent: g2 });

    var rC = api.readout('가운데 B ');
    var rU = api.readout('균일도(|z| ≤ 0.2R 최대 편차) ');
    var rG = api.readout('가운데 dB/dz ');
    var rN = api.readout('그린 고리 수 ');

    function sync() {
      mbtn.forEach(function (b, i) { b.setAttribute('aria-pressed', MODES[i][0] === st.mode ? 'true' : 'false'); });
      bAnti.setAttribute('aria-pressed', st.anti ? 'true' : 'false');
      bAnti.style.display = st.mode === 'two' ? '' : 'none';
      sD.input.parentElement.style.display = st.mode === 'two' ? '' : 'none';
      sL.input.parentElement.style.display = st.mode === 'sol' ? '' : 'none';
    }

    /* 완전 타원 적분(산술–기하 평균), 매개변수 m = k² */
    function ellKE(m) {
      var a = 1, b = Math.sqrt(1 - m), c = Math.sqrt(m), sum = 0.5 * m, pw = 0.5;
      for (var i = 0; i < 30 && Math.abs(c) > 1e-15; i++) {
        var an = (a + b) / 2, bn = Math.sqrt(a * b); c = (a - b) / 2; pw *= 2; sum += pw * c * c; a = an; b = bn;
      }
      var K = Math.PI / (2 * a);
      return [K, K * (1 - sum)];
    }
    /* 반지름 1, 위치 z0, 전류 I 인 고리. 단위: μ0/(2π) 를 뺀 값.  Bz, Bρ, Ψ = ρA_φ */
    function loopField(rho, z, z0, I) {
      var zz = z - z0, r2 = 1 + rho * rho + zz * zz;
      var al2 = r2 - 2 * rho, be2 = r2 + 2 * rho, be = Math.sqrt(be2);
      if (al2 < 1e-10) return [0, 0, 0];
      var m = 1 - al2 / be2, KE = ellKE(m), K = KE[0], E = KE[1];
      // μ0 I/π 를 C 로: Bz = C/(2α²β)[(1 − ρ² − z²)E + α²K]; 여기서는 μ0 I /(2π) 단위 → 2 배
      var Bz = I / (al2 * be) * ((1 - rho * rho - zz * zz) * E + al2 * K);
      var Br = rho > 1e-9 ? I * zz / (al2 * be * rho) * ((r2) * E - al2 * K) : 0;
      // A_φ = (μ0 I/πk) √(1/ρ) [(1 − k²/2)K − E] → μ0 I/(2π) 단위로 2/k …
      var k2 = 4 * rho / ((1 + rho) * (1 + rho) + zz * zz), psi;
      if (k2 < 1e-6) psi = rho * I * Math.PI * Math.pow(k2, 1.5) / 16 / Math.sqrt(Math.max(rho, 1e-12));
      else { var KE2 = ellKE(k2); psi = rho * I * 2 / Math.sqrt(k2) / Math.sqrt(rho) * ((1 - k2 / 2) * KE2[0] - KE2[1]); }
      return [Bz, Br, psi];
    }
    // 축 위의 정확한 B (단위 μ0 I/2R 를 1 로 하는 고리 기준 → 표시 단위는 아래에서)
    function axisLoop(z, z0) { var u = z - z0; return 1 / Math.pow(1 + u * u, 1.5); }

    var S = {};
    function coils() {     // [{z0, I}] , 표시 단위 계수
      if (st.mode === 'one') return { list: [{ z: 0, I: 1 }], unit: 'μ₀NI/R', k: 0.5 };
      if (st.mode === 'two') return { list: [{ z: -st.d / 2, I: st.anti ? -1 : 1 }, { z: st.d / 2, I: 1 }], unit: 'μ₀NI/R', k: 0.5 };
      var n = Math.max(6, Math.min(80, Math.round(st.L * 4))), list = [];
      for (var i = 0; i < n; i++) list.push({ z: -st.L / 2 + st.L * (i + 0.5) / n, I: st.L / n });
      return { list: list, unit: 'μ₀nI', k: 0.5, n: n };
    }
    function axisB(z) {    // 표시 단위
      if (st.mode === 'sol') {
        var a = st.L / 2 - z, b = st.L / 2 + z;
        return 0.5 * (a / Math.sqrt(1 + a * a) + b / Math.sqrt(1 + b * b));
      }
      var C = coils(), s = 0;
      C.list.forEach(function (c) { s += c.I * axisLoop(z, c.z); });
      return 0.5 * s;      // μ0 N I R²/2(R²+u²)^{3/2} → 단위 μ0NI/R 에서 ½
    }

    function compute() {
      var C = coils();
      var zr = st.mode === 'sol' ? Math.max(3, st.L / 2 + 1.6) : Math.max(3, st.d / 2 + 2);
      S.C = C; S.zr = zr;
      // 격자: z ∈ [−zr, zr], ρ ∈ [0, ρr] (ρr 는 그릴 때 화면 비율로)
      var w = cv.w, h = cv.h, topH = Math.round(h * 0.62);
      var rr = zr * (topH - 20) / (w - 20);
      S.rr = rr; S.topH = topH;
      var NX = 170, NY = Math.max(30, Math.round(NX * rr / zr / 2) * 2 + 1);
      NY = Math.min(NY, 121);
      var psi = new Float64Array(NX * NY), mag = new Float64Array(NX * NY);
      for (var j = 0; j < NY; j++) {
        var rho = rr * j / (NY - 1);
        for (var i = 0; i < NX; i++) {
          var z = -zr + 2 * zr * i / (NX - 1), bz = 0, br = 0, ps = 0;
          for (var c = 0; c < C.list.length; c++) { var f = loopField(rho, z, C.list[c].z, C.list[c].I); bz += f[0]; br += f[1]; ps += f[2]; }
          psi[j * NX + i] = ps; mag[j * NX + i] = Math.hypot(bz, br) / (2 * Math.PI);
        }
      }
      S.NX = NX; S.NY = NY; S.psi = psi; S.mag = mag;
      // 선속 간격: 가운데 평면(또는 코일 평면) 안쪽 0.9R 까지의 최대 |Ψ| 의 1/6
      var ref = 0;
      for (j = 0; j < NY; j++) { if (rr * j / (NY - 1) > 0.9) break; for (i = 0; i < NX; i++) ref = Math.max(ref, Math.abs(psi[j * NX + i])); }
      S.dpsi = ref / 6 || 1;
      // 축 위 값
      var b0 = axisB(0), dev = 0;
      for (var k = -40; k <= 40; k++) { var zz = 0.2 * k / 40; dev = Math.max(dev, Math.abs(axisB(zz) - b0)); }
      var h1 = 1e-4, grad = (axisB(h1) - axisB(-h1)) / (2 * h1);
      S.b0 = b0;
      rC.set(Math.abs(b0) < 1e-9 ? '0' : b0.toFixed(4) + ' ' + C.unit);
      rU.set(Math.abs(b0) < 1e-9 ? '가운데가 0 (정의 안 됨)' : (100 * dev / Math.abs(b0)).toFixed(dev / Math.abs(b0) < 0.01 ? 3 : 2) + ' %');
      rG.set(Math.abs(grad) < 1e-6 ? '0' : grad.toFixed(4) + ' ' + C.unit.replace('/R', '/R²').replace('μ₀nI', 'μ₀nI/R'));
      rN.set(st.mode === 'sol' ? C.n + '개(단면 그림용)' : C.list.length + '개');
      draw();
    }

    function draw() {
      if (!S.psi) return;
      var T = api.tokens(), w = cv.w, h = cv.h, topH = S.topH, zr = S.zr, rr = S.rr;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      var sc = (w - 20) / (2 * zr), cx = w / 2, cy = topH / 2;
      var X = function (z) { return cx + z * sc; }, Y = function (r) { return cy - r * sc; };
      // 색지도(로그 눈금, 가운데 값 또는 고리 하나 중심값 기준)
      var ref = Math.abs(S.b0) > 1e-6 ? Math.abs(S.b0) : 0.5;
      var NX = S.NX, NY = S.NY, cw = (w - 20) / (NX - 1), ch = (rr * sc) / (NY - 1);
      ctx.fillStyle = T.figAmber;
      for (var j = 0; j < NY; j++) {
        for (var i = 0; i < NX; i++) {
          var v = S.mag[j * NX + i] / ref, a = Math.max(0, Math.min(1, (Math.log10(v) + 1.5) / 2.0));
          if (a <= 0.01) continue;
          ctx.globalAlpha = 0.42 * a;
          var px = X(-zr + 2 * zr * i / (NX - 1)) - cw / 2, py = Y(rr * j / (NY - 1));
          ctx.fillRect(px, py - ch / 2, cw + 0.6, ch + 0.6);
          ctx.fillRect(px, 2 * cy - py - ch / 2, cw + 0.6, ch + 0.6);
        }
      }
      ctx.globalAlpha = 1;
      // 축
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke(); ctx.setLineDash([]);
      // 장선: Ψ 등고선(마칭 스퀘어)
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4;
      var levels = [];
      for (var k = 1; k <= 14; k++) { levels.push(k * S.dpsi); levels.push(-k * S.dpsi); }
      var heads = [];
      ctx.beginPath();
      levels.forEach(function (lev, li) {
        var cnt = 0;
        for (var j = 0; j < NY - 1; j++) {
          for (var i = 0; i < NX - 1; i++) {
            var p00 = S.psi[j * NX + i] - lev, p10 = S.psi[j * NX + i + 1] - lev, p01 = S.psi[(j + 1) * NX + i] - lev, p11 = S.psi[(j + 1) * NX + i + 1] - lev;
            var pts = [];
            function edge(a, b, xa, ya, xb, yb) { if ((a > 0) !== (b > 0)) { var t = a / (a - b); pts.push([xa + t * (xb - xa), ya + t * (yb - ya)]); } }
            edge(p00, p10, i, j, i + 1, j); edge(p10, p11, i + 1, j, i + 1, j + 1); edge(p11, p01, i + 1, j + 1, i, j + 1); edge(p01, p00, i, j + 1, i, j);
            for (var q = 0; q + 1 < pts.length; q += 2) {
              var z1 = -zr + 2 * zr * pts[q][0] / (NX - 1), r1 = rr * pts[q][1] / (NY - 1);
              var z2 = -zr + 2 * zr * pts[q + 1][0] / (NX - 1), r2 = rr * pts[q + 1][1] / (NY - 1);
              ctx.moveTo(X(z1), Y(r1)); ctx.lineTo(X(z2), Y(r2));
              ctx.moveTo(X(z1), Y(-r1)); ctx.lineTo(X(z2), Y(-r2));
              cnt++;
              if (cnt % 37 === 18) heads.push([(z1 + z2) / 2, (r1 + r2) / 2]);
            }
          }
        }
      });
      ctx.stroke();
      // 축도 장선(가운데 B ≠ 0 일 때)
      if (Math.abs(S.b0) > 1e-6) { ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke(); heads.push([-zr * 0.75, 0]); heads.push([zr * 0.75, 0]); }
      // 화살촉: 그 점의 B 방향
      ctx.fillStyle = T.figBlue;
      heads.forEach(function (p) {
        [1, -1].forEach(function (sg) {
          var bz = 0, br = 0;
          S.C.list.forEach(function (c) { var f = loopField(Math.abs(p[1]), p[0], c.z, c.I); bz += f[0]; br += f[1]; });
          br *= sg;
          if (p[1] === 0 && sg < 0) return;
          var ang = Math.atan2(-br, bz), x = X(p[0]), y = Y(sg * p[1]), hh = 7;
          ctx.beginPath(); ctx.moveTo(x + hh * Math.cos(ang), y + hh * Math.sin(ang));
          ctx.lineTo(x - hh * Math.cos(ang - 0.45), y - hh * Math.sin(ang - 0.45));
          ctx.lineTo(x - hh * Math.cos(ang + 0.45), y - hh * Math.sin(ang + 0.45)); ctx.closePath(); ctx.fill();
        });
      });
      // 도선 단면: 위(ρ = +R) 는 전류가 +이면 ⊙, 아래는 ⊗
      var rad = Math.max(3, Math.min(7, 0.12 * sc));
      S.C.list.forEach(function (c) {
        [1, -1].forEach(function (sg) {
          var x = X(c.z), y = Y(sg), out = (c.I > 0) === (sg > 0);
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); ctx.stroke();
          if (out) { ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(x, y, Math.max(1.2, rad * 0.3), 0, 7); ctx.fill(); }
          else { var d = rad * 0.6; ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); ctx.stroke(); }
        });
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('축을 품은 단면 (가로 z, 세로 ρ) · 색: |B| (로그 눈금)', 10, 14);
      ctx.textAlign = 'right'; ctx.fillText('z', w - 12, cy - 6);
      // 아래 그래프
      var gx0 = 52, gx1 = w - 14, gy0 = topH + 18, gy1 = h - 30;
      var zs = [], bs = [], bmin = 0, bmax = 0;
      for (var k2 = 0; k2 <= 400; k2++) { var z = -zr + 2 * zr * k2 / 400, b = axisB(z); zs.push(z); bs.push(b); bmin = Math.min(bmin, b); bmax = Math.max(bmax, b); }
      var pad = 0.08 * (bmax - bmin || 1); bmax += pad; if (bmin < 0) bmin -= pad;
      var GX = function (z) { return gx0 + (z + zr) / (2 * zr) * (gx1 - gx0); }, GY = function (b) { return gy1 - (b - bmin) / (bmax - bmin) * (gy1 - gy0); };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();
      if (bmin < 0) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(gx0, GY(0)); ctx.lineTo(gx1, GY(0)); ctx.stroke(); }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var stp = zr > 6 ? 2 : 1;
      for (var t = -Math.floor(zr / stp) * stp; t <= zr; t += stp) { ctx.fillText(String(t).replace('-', '−'), GX(t), gy1 + 13); }
      ctx.fillText('z/R', (gx0 + gx1) / 2, h - 4);
      ctx.textAlign = 'right';
      [bmin < 0 ? bmin + pad : 0, bmax - pad].forEach(function (v) { ctx.fillText(v.toFixed(2).replace('-', '−'), gx0 - 4, GY(v) + 4); });
      ctx.save(); ctx.translate(12, (gy0 + gy1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
      ctx.fillText('B (' + S.C.unit + ')', 0, 0); ctx.restore();
      // 균일도 구간
      ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.7; ctx.fillRect(GX(-0.2), gy0, GX(0.2) - GX(-0.2), gy1 - gy0); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      zs.forEach(function (z, i) { if (i) ctx.lineTo(GX(z), GY(bs[i])); else ctx.moveTo(GX(z), GY(bs[i])); }); ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(GX(0), GY(S.b0), 4, 0, 7); ctx.fill();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('축 위 B(z) · 초록 띠: |z| ≤ 0.2R', gx0 + 6, gy0 + 4);
    }

    api.onResize(compute); api.onTheme(draw);
    sync(); compute();
  }
});
