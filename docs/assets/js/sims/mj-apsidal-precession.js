/* 고전역학 4 중심력과 궤도 운동: 힘 법칙 지수 n과 −h/r³ 섭동에 따른 근점 세차(꽃잎꼴 궤도) */
Sims.register('mj-apsidal-precession', {
  title: '근점 세차 — 힘 법칙의 지수 n과 작은 섭동이 궤도를 돌린다',
  caption: '인력 f = k rⁿ의 지수 n과 출발 근점이 원 궤도에서 벗어난 정도를 바꾸며 궤도를 그려 보자. 빨간 점과 선은 근점이며, 근점 사이 각의 측정값을 거의 원 궤도 근사 π/√(n + 3)과 비교한다. n = −2와 n = 1에서만 원에서 많이 벗어나도 궤도가 닫히고(베르트랑 정리), 다른 n에서는 벗어난 정도가 클수록 근사식과의 차이가 커진다. 「−h/r³ 섭동」을 켜면 역제곱 퍼텐셜 −k/r에 일반 상대론형 항 −h/r³을 더하며, 한 바퀴당 근점 이동을 6πh/kp²(여기서 p = L²/μk = 1)과 비교할 수 있다. 단위는 k = μ = L = 1(원 궤도 반지름 1)이고, 4차 룽게–쿠타법으로 적분하며 중심에 가까울수록 시간 간격을 줄인다.',
  init: function (api) {
    var st = { n: -1, dev: 0.1, gr: false, h: 0.003, r: 0.9, vr: 0, ph: 0, t: 0, trail: [], peri: [], apo: [], status: '', playing: false };
    var L = 1;
    function f(r) { return st.gr ? 1 / (r * r) + 3 * st.h / (r * r * r * r) : Math.pow(r, st.n); }
    function U(r) {
      if (st.gr) return -1 / r - st.h / (r * r * r);
      if (Math.abs(st.n + 1) < 1e-9) return Math.log(r);
      return Math.pow(r, st.n + 1) / (st.n + 1);
    }
    function energy() { return 0.5 * st.vr * st.vr + L * L / (2 * st.r * st.r) + U(st.r); }
    function acc(r) { return -f(r) + L * L / (r * r * r); }
    function step(h) {
      var r = st.r, v = st.vr;
      var k1r = v, k1v = acc(r), k1p = L / (r * r);
      var r2 = r + 0.5 * h * k1r, v2 = v + 0.5 * h * k1v, k2r = v2, k2v = acc(r2), k2p = L / (r2 * r2);
      var r3 = r + 0.5 * h * k2r, v3 = v + 0.5 * h * k2v, k3r = v3, k3v = acc(r3), k3p = L / (r3 * r3);
      var r4 = r + h * k3r, v4 = v + h * k3v, k4r = v4, k4v = acc(r4), k4p = L / (r4 * r4);
      var nr = r + h / 6 * (k1r + 2 * k2r + 2 * k3r + k4r), nv = v + h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      var np = st.ph + h / 6 * (k1p + 2 * k2p + 2 * k3p + k4p);
      if (st.dev > 0.004) {
        if (st.vr < 0 && nv >= 0) { var a = st.vr / (st.vr - nv); st.peri.push({ ph: st.ph + a * (np - st.ph), r: r + a * (nr - r) }); }
        else if (st.vr > 0 && nv <= 0) { var b = st.vr / (st.vr - nv); st.apo.push({ ph: st.ph + b * (np - st.ph), r: r + b * (nr - r) }); }
      }
      st.r = nr; st.vr = nv; st.ph = np; st.t += h;
    }
    function advance(T) {
      var done = 0, n = 0;
      while (done < T && n < 40000 && !st.status) {
        var h = Math.min(0.004 * Math.pow(Math.max(st.r, 0.05), 1.5), T - done);
        step(h); done += h; n++;
        if (n % 3 === 0) { st.trail.push([st.r * Math.cos(st.ph), st.r * Math.sin(st.ph)]); if (st.trail.length > 9000) st.trail.shift(); }
        if (st.r > 6) st.status = '속박되지 않음(달아남)';
        else if (st.r < 0.03) st.status = '중심으로 떨어짐';
      }
    }
    function reset() {
      st.r = 1 - st.dev; st.vr = 0; st.ph = 0; st.t = 0; st.trail = []; st.peri = [{ ph: 0, r: st.r }]; st.apo = []; st.status = '';
      if (st.dev <= 0.004) st.peri = [];
      st.E0 = energy();
      if (api.reduced) advance(90);
      draw();
    }
    function theory() {   // 거의 원 궤도의 근점 사이 각(도)
      if (st.gr) {
        // 원 궤도 반지름: L² = r³ f(r) = r + 3h/r
        var r0 = (1 + Math.sqrt(1 - 12 * st.h)) / 2;
        var hh = 1e-5, dl = (Math.log(f(r0 + hh)) - Math.log(f(r0 - hh))) / (Math.log(r0 + hh) - Math.log(r0 - hh));
        return 180 / Math.sqrt(3 + dl);
      }
      return 180 / Math.sqrt(st.n + 3);
    }
    function measured() {
      var ev = st.peri.map(function (e) { return { ph: e.ph, p: 1 }; }).concat(st.apo.map(function (e) { return { ph: e.ph, p: 0 }; }));
      ev.sort(function (a, b) { return a.ph - b.ph; });
      if (ev.length < 2) return null;
      var s = 0; for (var i = 1; i < ev.length; i++) s += ev[i].ph - ev[i - 1].ph;
      return s / (ev.length - 1) * 180 / Math.PI;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.56; }, label: '꽃잎꼴 궤도와 근점, 근점 사이 각 그래프' });
    var ctx = cv.ctx;
    var rM = api.readout('근점 사이 각(측정) '), rT = api.readout('거의 원 근사 '), rD = api.readout('한 바퀴당 근점 이동 '), rE = api.readout('에너지 보존 오차 ');
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { o: { x: 0, y: 0, w: w, h: w }, g: { x: 48, y: w + 22, w: w - 60, h: h - w - 66 } };
      var ow = Math.min(h, w * 0.56);
      return { o: { x: 0, y: (h - ow) / 2, w: ow, h: ow }, g: { x: ow + 56, y: 26, w: w - ow - 72, h: h - 78 } };
    }
    function draw() {
      var T = api.tokens(), Ly = layout(), O = Ly.o, G = Ly.g;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var cx = O.x + O.w / 2, cy = O.y + O.h / 2, R = 1.75, sc = (O.w / 2 - 10) / R;
      ctx.fillStyle = T.figPanel; ctx.fillRect(O.x + 4, O.y + 4, O.w - 8, O.h - 8);
      ctx.save(); ctx.beginPath(); ctx.rect(O.x + 4, O.y + 4, O.w - 8, O.h - 8); ctx.clip();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(cx, cy, sc, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.beginPath();
      st.trail.forEach(function (p, i) { var X = cx + p[0] * sc, Y = cy - p[1] * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      st.peri.forEach(function (e, i) {
        var X = cx + e.r * Math.cos(e.ph) * sc, Y = cy - e.r * Math.sin(e.ph) * sc;
        ctx.strokeStyle = T.figRed; ctx.globalAlpha = 0.6; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X, Y); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(X, Y, i ? 3.8 : 5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
      });
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
      var px = cx + st.r * Math.cos(st.ph) * sc, py = cy - st.r * Math.sin(st.ph) * sc;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(st.gr ? '−k/r − h/r³ (h = ' + st.h.toFixed(4) + ')' : 'f = k rⁿ, n = ' + fmt(st.n, 2), O.x + 12, O.y + 22);
      ctx.fillStyle = T.figMuted; ctx.fillText('점선: 원 궤도(반지름 1)', O.x + 12, O.y + O.h - 14);
      if (st.status) { ctx.fillStyle = T.figRed; ctx.fillText(st.status, O.x + 12, O.y + 40); }
      // 그래프: 근점 사이 각 vs n
      if (G.h > 60) {
        var n0 = -2.9, n1 = 1.5, y0 = 60, y1 = 500;
        var gx = function (n) { return G.x + (n - n0) / (n1 - n0) * G.w; }, gy = function (v) { return G.y + G.h - (Math.log(v) - Math.log(y0)) / (Math.log(y1) - Math.log(y0)) * G.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(G.x, G.y + G.h); ctx.lineTo(G.x + G.w, G.y + G.h); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [-2, -1, 0, 1].forEach(function (n) { ctx.fillText(fmt(n, 0), gx(n), G.y + G.h + 14); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(gx(n), G.y); ctx.lineTo(gx(n), G.y + G.h); ctx.stroke(); ctx.setLineDash([]); });
        ctx.textAlign = 'right';
        [90, 180, 360].forEach(function (v) { ctx.fillText(v + '°', G.x - 4, gy(v) + 4); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(G.x, gy(v)); ctx.lineTo(G.x + G.w, gy(v)); ctx.stroke(); ctx.setLineDash([]); });
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var n = n0 + (n1 - n0) * i / 200, v = 180 / Math.sqrt(n + 3); if (i) ctx.lineTo(gx(n), gy(v)); else ctx.moveTo(gx(n), gy(v)); }
        ctx.stroke();
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText('지수 n', G.x + G.w / 2, G.y + G.h + 30);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figViolet; ctx.fillText('π/√(n+3) (거의 원 근사)', G.x + 8, G.y - 8);
        var m = measured(), nn = st.gr ? -2 : st.n;
        if (m) { ctx.beginPath(); ctx.arc(gx(nn), gy(Math.max(y0, Math.min(y1, m))), 5.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.fillStyle = T.figRed; ctx.fillText('측정', gx(nn) + 8, gy(Math.max(y0, Math.min(y1, m))) + 16); }
      }
      var m2 = measured(), th = theory();
      rM.set(m2 ? m2.toFixed(2) + '°' : (st.dev <= 0.004 ? '원 궤도: 근점 없음' : '–'));
      rT.set(th.toFixed(2) + '°');
      if (st.gr) {
        var d = m2 ? (2 * m2 - 360) : null;
        rD.set((d == null ? '–' : fmt(d, 3) + '°') + ' (6πh = ' + (6 * Math.PI * st.h * 180 / Math.PI).toFixed(3) + '°)');
      } else rD.set(m2 ? fmt(2 * m2 - 360, 2) + '°' : '–');
      var dE = energy() - st.E0; rE.set(Math.abs(dE) < 5e-10 ? '0' : dE.toExponential(1).replace('-', '−'));
    }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      advance(dt * 3); draw();
      if (st.status) { loop.pause(); st.playing = false; bPlay.textContent = '다시 출발'; }
    });
    var sN = api.slider({ id: 'mj-apsidal-precession-n', label: '힘의 지수 n', min: -2.9, max: 1.5, step: 0.05, value: -1, format: function (v) { return fmt(v, 2); },
      onInput: function (v) { st.n = v; reset(); } });
    var sD = api.slider({ id: 'mj-apsidal-precession-dev', label: '출발 근점이 원에서 벗어난 정도', min: 0, max: 0.4, step: 0.01, value: 0.1, format: function (v) { return Math.round(v * 100) + ' % (r = ' + (1 - v).toFixed(2) + ')'; },
      onInput: function (v) { st.dev = v; reset(); } });
    var sH = api.slider({ id: 'mj-apsidal-precession-h', label: '섭동 세기 h', min: 0, max: 0.01, step: 0.0005, value: 0.003, format: function (v) { return v.toFixed(4); },
      onInput: function (v) { st.h = v; reset(); } });
    var g = api.group();
    api.button('n = −2', function () { setGR(false); sN.set(-2); }, { parent: g });
    api.button('n = 1', function () { setGR(false); sN.set(1); }, { parent: g });
    var bGR = api.button('−h/r³ 섭동', function () { setGR(!st.gr); reset(); }, { toggle: true, parent: g });
    var bPlay = api.button('움직이기', function () {
      if (st.status) reset();
      if (api.reduced) { advance(40); draw(); return; }
      st.playing = !st.playing;
      if (st.playing) { loop.play(); bPlay.textContent = '멈추기'; } else { loop.pause(); bPlay.textContent = '움직이기'; }
    }, { primary: true });
    function setGR(on) { st.gr = on; bGR.setAttribute('aria-pressed', on ? 'true' : 'false'); sN.input.disabled = on; sH.input.disabled = !on; }
    setGR(false);
    api.onResize(draw);
    reset();
    if (!api.reduced) advance(25);
    draw();
    window.__mjAP = { st: st, advance: advance, reset: reset, measured: measured, theory: theory, energy: energy, setGR: setGR, sN: sN, sD: sD, sH: sH, draw: draw };
  },
});
