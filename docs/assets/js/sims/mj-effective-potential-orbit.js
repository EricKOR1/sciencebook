/* 고전역학 4 중심력과 궤도 운동: 유효 퍼텐셜과 궤도 모양 — 힘 법칙과 각운동량이 U_eff의 모양을, U_eff가 궤도를 정한다 */
Sims.register('mj-effective-potential-orbit', {
  title: '유효 퍼텐셜과 궤도 — 힘 법칙과 각운동량 L이 궤도를 정한다',
  caption: '힘 법칙을 고르고 각운동량 L과 에너지 E를 바꾸어 보자. 왼쪽은 U_eff(r) = U(r) + L²/2μr²(굵은 선)와 에너지 수평선이고, 오른쪽은 같은 순간의 평면 궤도이다. 두 패널의 점선(전환점 r_근·r_원)은 같은 r이다. 「극소에 맞추기」를 누르면 원 궤도, 「극대에 맞추기」(유카와나 m > 2인 거듭제곱)를 누른 뒤 「흔들기」를 누르면 불안정한 원 궤도에서 떨어지거나 달아나는 모습을 볼 수 있다. 근점에서 원점까지 도는 각(근점 사이 각)을 재어 거의 원 궤도의 근사 π/β와 비교한다. 단위는 μ = 1, 모든 힘의 세기를 r = 1에서 f = 1이 되게 맞추었고(L = 1이면 극소가 r = 1), 유카와 퍼텐셜은 λ = 1로 두었다. 지름 방향 운동은 4차 룽게–쿠타법으로 적분하며 중심에 가까울수록 시간 간격을 줄인다(각운동량은 정확히 보존).',
  init: function (api) {
    var FORCES = {
      kep: { name: '역제곱 −k/r', U: function (r) { return -1 / r; }, dU: function (r) { return 1 / (r * r); } },
      har: { name: '조화 kr²/2', U: function (r) { return 0.5 * r * r; }, dU: function (r) { return r; } },
      pow: { name: '거듭제곱 −k/rᵐ', U: function (r) { return -Math.pow(r, -st.m) / st.m; }, dU: function (r) { return Math.pow(r, -st.m - 1); } },
      yuk: { name: '유카와 −k e^(−r/λ)/r', U: function (r) { return -YA * Math.exp(-r) / r; }, dU: function (r) { return YA * Math.exp(-r) * (1 / (r * r) + 1 / r); } },
    };
    var YA = Math.E / 2;                 // 유카와: f(1) = 1 이 되게
    var RV = 4, RMIN = 0.04, RMAX = 7;   // 보기 범위, 멈춤 조건
    var st = { key: 'kep', m: 1.5, L: 1, E: -0.3, start: 'min', r: 1, vr: 0, ph: 0, t: 0, trail: [], ev: [], status: '', aps: [], playing: false };
    function U(r) { return FORCES[st.key].U(r); }
    function f(r) { return FORCES[st.key].dU(r); }
    function Ueff(r) { return U(r) + st.L * st.L / (2 * r * r); }
    function dUeff(r) { return f(r) - st.L * st.L / (r * r * r); }
    // U_eff 의 극값(극소·극대) 찾기
    function extrema() {
      var out = { min: null, max: null }, n = 600, prev = dUeff(0.05), pr = 0.05;
      for (var i = 1; i <= n; i++) {
        var r = 0.05 * Math.pow(RV * 1.6 / 0.05, i / n), d = dUeff(r);
        if (prev * d < 0) {
          var a = pr, b = r, fa = prev;
          for (var k = 0; k < 60; k++) { var c = (a + b) / 2, fc = dUeff(c); if (fa * fc <= 0) b = c; else { a = c; fa = fc; } }
          var rc = (a + b) / 2;
          if (prev < 0 && d > 0) { if (!out.min) out.min = rc; } else if (!out.max) out.max = rc;
        }
        prev = d; pr = r;
      }
      return out;
    }
    function startR() {
      var x = extrema();
      if (st.start === 'max' && x.max && x.max < RV) return x.max;
      if (x.min && x.min > 0.1 && x.min < RV) return x.min;
      if (x.max && x.max < RV) return x.max;
      return 1;
    }
    // E − U_eff = 0 인 전환점: 출발점에서 안쪽·바깥쪽으로
    function turning(rs) {
      var res = { in: null, out: null };
      function search(dir) {
        var r = rs, step = 1.01, prev = st.E - Ueff(r);
        for (var i = 0; i < 900; i++) {
          var r2 = dir < 0 ? r / step : r * step;
          if (r2 < 0.02 || r2 > 60) return null;
          var g = st.E - Ueff(r2);
          if (g < 0 && prev >= 0) {
            var a = r, b = r2;
            for (var k = 0; k < 60; k++) { var c = (a + b) / 2; if (st.E - Ueff(c) >= 0) a = c; else b = c; }
            return (a + b) / 2;
          }
          prev = g; r = r2;
        }
        return null;
      }
      res.in = search(-1); res.out = search(1);
      return res;
    }
    function eRange() {
      var rs = startR(), lo = Ueff(rs), x = extrema(), span;
      if (st.key === 'har') span = 3;
      else if (x.min && x.max) span = Math.max(Ueff(x.max) - lo + 0.25, 0.4);
      else span = Math.max(Math.abs(lo) + 0.35, 0.5);
      return [lo, lo + span];
    }
    function rhs(r, vr) { return -f(r) + st.L * st.L / (r * r * r); }
    function step(h) {
      var r = st.r, v = st.vr, L = st.L;
      var k1r = v, k1v = rhs(r, v), k1p = L / (r * r);
      var r2 = r + 0.5 * h * k1r, v2 = v + 0.5 * h * k1v; var k2r = v2, k2v = rhs(r2, v2), k2p = L / (r2 * r2);
      var r3 = r + 0.5 * h * k2r, v3 = v + 0.5 * h * k2v; var k3r = v3, k3v = rhs(r3, v3), k3p = L / (r3 * r3);
      var r4 = r + h * k3r, v4 = v + h * k3v; var k4r = v4, k4v = rhs(r4, v4), k4p = L / (r4 * r4);
      var nr = r + h / 6 * (k1r + 2 * k2r + 2 * k3r + k4r), nv = v + h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      var np = st.ph + h / 6 * (k1p + 2 * k2p + 2 * k3p + k4p);
      if ((st.vr < 0 && nv >= 0) || (st.vr > 0 && nv <= 0)) {
        var tp = st.tp || {};
        if (tp.in && tp.out && tp.out - tp.in > 1e-3) {
          var fr = st.vr / (st.vr - nv);
          st.ev.push({ ph: st.ph + fr * (np - st.ph), peri: st.vr < 0, r: st.r + fr * (nr - st.r) });
          if (st.ev.length > 400) st.ev.shift();
        }
      }
      st.r = nr; st.vr = nv; st.ph = np; st.t += h;
    }
    function advance(T) {
      var done = 0, n = 0;
      while (done < T && n < 20000 && !st.status) {
        var h = Math.min(0.004 * Math.pow(Math.max(st.r, 0.05), 1.5), 0.01, T - done);
        step(h); done += h; n++;
        if (n % 4 === 0) { st.trail.push([st.r * Math.cos(st.ph), st.r * Math.sin(st.ph)]); if (st.trail.length > 6000) st.trail.shift(); }
        if (st.r < RMIN) st.status = '중심으로 떨어짐';
        else if (st.r > RMAX) st.status = '멀리 달아남';
      }
    }
    function reset() {
      var rs = startR();
      st.r = rs; st.ph = 0; st.t = 0; st.trail = []; st.ev = []; st.status = '';
      var ke = st.E - Ueff(rs); st.vr = ke > 0 ? Math.sqrt(2 * ke) : 0;
      st.E0 = st.E; st.rs = rs; st.tp = turning(rs);
      if (api.reduced) { advance(60); }
      draw();
    }
    function energy() { return 0.5 * st.vr * st.vr + Ueff(st.r); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.52; }, label: '왼쪽 유효 퍼텐셜 곡선과 에너지, 오른쪽 평면 궤도' });
    var ctx = cv.ctx;
    var rTP = api.readout('전환점 r_근 / r_원 '), rAps = api.readout('근점 사이 각(측정 / 근사 π/β) '), rSt = api.readout('궤도 '), rE = api.readout('에너지 보존 오차 ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var gh = h * 0.44; return { g: { x: 46, y: 40, w: w - 58, h: gh - 72 }, o: { x: 0, y: gh + 6, w: w, h: h - gh - 6 } }; }
      return { g: { x: 52, y: 42, w: w * 0.5 - 70, h: h - 84 }, o: { x: w * 0.5, y: 0, w: w * 0.5, h: h } };
    }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d == null ? 3 : d); }
    function draw() {
      var T = api.tokens(), Ly = layout(), G = Ly.g, O = Ly.o;
      ctx.clearRect(0, 0, cv.w, cv.h);
      // ── 유효 퍼텐셜 그래프
      var er = eRange(), x = extrema();
      var ylo = Math.min(er[0], x.min ? Ueff(x.min) : er[0]) - 0.15 * (er[1] - er[0] + 0.3);
      var yhi = er[1] + 0.25 * (er[1] - er[0] + 0.3);
      if (st.key !== 'har') yhi = Math.max(yhi, 0.15);
      var gx = function (r) { return G.x + r / RV * G.w; }, gy = function (u) { return G.y + (yhi - u) / (yhi - ylo) * G.h; };
      ctx.fillStyle = T.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(G.x, G.y + G.h); ctx.lineTo(G.x + G.w, G.y + G.h); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var k = 0; k <= RV; k++) ctx.fillText(String(k), gx(k), G.y + G.h + 14);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('r', G.x + G.w / 2, G.y + G.h + 30);
      ctx.save(); ctx.translate(G.x - 32, G.y + G.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('에너지', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(G.x, G.y, G.w, G.h); ctx.clip();
      if (ylo < 0 && yhi > 0) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(G.x, gy(0)); ctx.lineTo(G.x + G.w, gy(0)); ctx.stroke(); }
      function plot(fn, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
        var first = true;
        for (var i = 0; i <= 400; i++) {
          var r = 0.02 + (RV - 0.02) * i / 400, u = fn(r);
          var yy = Math.max(Math.min(gy(u), G.y + G.h + 400), G.y - 400);
          if (first) { ctx.moveTo(gx(r), yy); first = false; } else ctx.lineTo(gx(r), yy);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      plot(U, T.figBlue, 1.4, [3, 4]);
      plot(function (r) { return st.L * st.L / (2 * r * r); }, T.figRed, 1.4, [3, 4]);
      plot(Ueff, T.figViolet, 3);
      // 에너지 수평선과 허용 구간
      var E = st.E;
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(G.x, gy(E)); ctx.lineTo(G.x + G.w, gy(E)); ctx.stroke(); ctx.setLineDash([]);
      var tp = st.tp || {}; var a0 = tp.in || 0, a1 = tp.out || RV * 2;
      ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(gx(a0), gy(E)); ctx.lineTo(gx(Math.min(a1, RV)), gy(E)); ctx.stroke();
      [tp.in, tp.out].forEach(function (rv) {
        if (rv == null || rv > RV) return;
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(gx(rv), gy(E)); ctx.lineTo(gx(rv), G.y + G.h); ctx.stroke(); ctx.setLineDash([]);
      });
      // 극값 표시
      if (x.min && x.min < RV) { ctx.beginPath(); ctx.arc(gx(x.min), gy(Ueff(x.min)), 4, 0, 7); ctx.fillStyle = T.figViolet; ctx.fill(); }
      if (x.max && x.max < RV) { ctx.beginPath(); ctx.arc(gx(x.max), gy(Ueff(x.max)), 4.5, 0, 7); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.stroke(); }
      // 현재 r
      ctx.beginPath(); ctx.arc(gx(st.r), gy(E), 6.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figViolet; ctx.fillText('U_eff', G.x, G.y - 24);
      ctx.fillStyle = T.figBlue; ctx.fillText('U(r) 점선', G.x + 46, G.y - 24);
      ctx.fillStyle = T.figRed; ctx.fillText('L²/2μr² 점선', G.x + 118, G.y - 24);
      ctx.fillStyle = T.figGreen; ctx.fillText('E = ' + fmt(E, 3) + ' (굵은 부분: 갈 수 있는 r)', G.x, G.y - 8);
      if (ylo < 0 && yhi > 0) { ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('0', G.x - 4, gy(0) + 4); ctx.textAlign = 'left'; }
      // ── 궤도
      var cx = O.x + O.w / 2, cy = O.y + O.h / 2, sc = Math.min(O.w, O.h) / 2 / (RV * 1.02);
      ctx.fillStyle = T.figPanel; ctx.fillRect(O.x + 6, O.y + 6, O.w - 12, O.h - 12);
      ctx.save(); ctx.beginPath(); ctx.rect(O.x + 6, O.y + 6, O.w - 12, O.h - 12); ctx.clip();
      [tp.in, tp.out].forEach(function (rv) {
        if (rv == null) return;
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(cx, cy, rv * sc, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
      st.trail.forEach(function (p, i) { var X = cx + p[0] * sc, Y = cy - p[1] * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      st.ev.forEach(function (e) {
        var X = cx + e.r * Math.cos(e.ph) * sc, Y = cy - e.r * Math.sin(e.ph) * sc;
        ctx.beginPath(); ctx.arc(X, Y, 3.5, 0, 7); ctx.fillStyle = e.peri ? T.figRed : T.figAmber; ctx.fill();
      });
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
      var px = cx + st.r * Math.cos(st.ph) * sc, py = cy - st.r * Math.sin(st.ph) * sc;
      ctx.beginPath(); ctx.arc(px, py, 6.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('궤도 (점선 원: 전환점, 빨강 점: 근점, 주황 점: 원점)', O.x + 12, O.y + O.h - 14);
      // 읽기 값
      rTP.set((tp.in ? tp.in.toFixed(3) : '–') + ' / ' + (tp.out && tp.out < 50 ? tp.out.toFixed(3) : '없음(무한히 멀리)'));
      var peri = st.ev.filter(function (e) { return e.peri; }), apo = st.ev.filter(function (e) { return !e.peri; });
      var meas = '–';
      if (st.ev.length >= 2) {
        var d = 0, c = 0;
        for (var i = 1; i < st.ev.length; i++) if (st.ev[i].peri !== st.ev[i - 1].peri) { d += st.ev[i].ph - st.ev[i - 1].ph; c++; }
        if (c) meas = (d / c * 180 / Math.PI).toFixed(1) + '°';
      }
      var th = '–';
      if (x.min) { var hh = 1e-4 * x.min, dl = (Math.log(f(x.min + hh)) - Math.log(f(x.min - hh))) / (Math.log(x.min + hh) - Math.log(x.min - hh)), b2 = 3 + dl; if (b2 > 0) th = (180 / Math.sqrt(b2)).toFixed(1) + '°'; }
      rAps.set(meas + ' / ' + th);
      var kind = st.status || (tp.out && tp.out < 50 ? (tp.out - tp.in < 1e-3 ? '원' : '속박(두 전환점 사이)') : '비속박');
      if (!st.status && st.tp && st.tp.out && st.tp.in && Math.abs(st.tp.out - st.tp.in) < 2e-3) kind = '원 궤도';
      rSt.set(kind);
      var dE = energy() - st.E0; rE.set((Math.abs(dE) < 5e-10 ? '0' : dE.toExponential(1).replace('-', '−')));
    }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      advance(dt * 2.2); draw();
      if (st.status) { loop.pause(); st.playing = false; bPlay.textContent = '다시 출발'; }
    });

    var g1 = api.group();
    var keys = ['kep', 'har', 'pow', 'yuk'];
    var fb = keys.map(function (k) { return api.button(FORCES[k].name, function () { setForce(k); }, { toggle: true, pressed: k === 'kep', parent: g1 }); });
    var sM = api.slider({ id: 'mj-effective-potential-orbit-m', label: '지수 m (거듭제곱)', min: 0.5, max: 2.5, step: 0.05, value: 1.5, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.m = v; refresh(); } });
    var sL = api.slider({ id: 'mj-effective-potential-orbit-l', label: '각운동량 L', min: 0.6, max: 1.4, step: 0.01, value: 1, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.L = v; refresh(); } });
    var sE = api.slider({ id: 'mj-effective-potential-orbit-e', label: '에너지 E', min: -0.5, max: 0.4, step: 0.001, value: -0.3, format: function (v) { return fmt(v, 3); },
      onInput: function (v) { st.E = v; reset(); } });
    var g2 = api.group();
    api.button('극소에 맞추기(원 궤도)', function () { st.start = 'min'; var x = extrema(); if (x.min) { setERange(); sE.set(Ueff(startR())); } }, { parent: g2 });
    var bMax = api.button('극대에 맞추기', function () { var x = extrema(); if (x.max && x.max < RV) { st.start = 'max'; setERange(); sE.set(Ueff(x.max)); } }, { parent: g2 });
    api.button('흔들기', function () { st.vr += (st.vr >= 0 ? 0.03 : -0.03); st.E0 = energy(); st.E = st.E0; st.tp = turning(st.r); if (!st.playing && !api.reduced) togglePlay(); else draw(); }, { parent: g2 });
    api.button('예제 4 조건', function () { setForce('yuk'); sL.set(1); st.start = 'min'; setERange(); sE.set(Ueff(1) + 0.001); }, { parent: g2 });
    var bPlay = api.button('움직이기', togglePlay, { primary: true });
    function togglePlay() {
      if (st.status) { reset(); }
      if (api.reduced) { advance(30); draw(); return; }
      st.playing = !st.playing;
      if (st.playing) { loop.play(); bPlay.textContent = '멈추기'; } else { loop.pause(); bPlay.textContent = '움직이기'; }
    }
    function setERange() {
      var er = eRange(); sE.input.min = er[0]; sE.input.max = er[1];
      var v = Math.max(er[0], Math.min(er[1], st.E)); st.E = v; sE.input.value = v;
    }
    function refresh() { setERange(); sE.set(st.E); }
    function setForce(k) {
      st.key = k; st.start = 'min';
      fb.forEach(function (b, i) { b.setAttribute('aria-pressed', keys[i] === k ? 'true' : 'false'); });
      sM.input.disabled = k !== 'pow';
      var er = eRange();
      st.E = k === 'har' ? er[0] + 0.5 : er[0] + 0.4 * (Math.min(er[1], er[0] + 0.5) - er[0]);
      refresh();
    }
    sM.input.disabled = true;
    api.onResize(draw);
    setERange(); sE.set(-0.3);
    if (!api.reduced) { advance(14); draw(); }
  },
});
