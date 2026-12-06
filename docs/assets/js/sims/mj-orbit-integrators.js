/* 고전역학 1 뉴턴 역학과 운동 방정식의 풀이: 행성 궤도로 비교하는 오일러·오일러–크로머·속도 베를레법 */
Sims.register('mj-orbit-integrators', {
  title: '행성 궤도로 비교하는 적분법 — 에너지가 새는 방법과 묶이는 방법',
  caption: '적분법과 계단 h, 처음 속력 v₀를 고른 뒤 「움직이기」로 수십 바퀴 돌려 보자. 왼쪽(위)은 계산한 궤도와 같은 처음 조건의 정확한 타원(점선), 오른쪽(아래)은 역학적 에너지 E와 각운동량 L의 상대 오차를 시간에 따라 그린 것이다. 오일러법은 궤도가 바깥으로 풀리며 에너지가 계속 늘고, 오일러–크로머법과 속도 베를레법은 타원이 조금씩 돌아갈(세차) 뿐 에너지 오차가 일정한 폭 안에 묶여 있으며 각운동량은 반올림 오차 수준으로 보존된다. 단위는 AU와 년, GM = 4π² AU³/yr²이고 행성은 (1, 0) AU에서 (0, v₀)로 출발한다(태양은 고정, 질량은 1로 둔 단위 질량당 값).',
  init: function (api) {
    var GM = 4 * Math.PI * Math.PI;
    var st = { m: 'E', h: 0.01, v0: 6.28, x: 1, y: 0, vx: 0, vy: 6.28, t: 0, E0: 0, L0: 0, trail: [], hist: [], status: '', laps: 0, ph: 0 };
    function acc(x, y) { var r2 = x * x + y * y, r = Math.sqrt(r2), k = -GM / (r2 * r); return [k * x, k * y]; }
    function en() { return 0.5 * (st.vx * st.vx + st.vy * st.vy) - GM / Math.hypot(st.x, st.y); }
    function am() { return st.x * st.vy - st.y * st.vx; }
    function step(h) {
      var a = acc(st.x, st.y);
      if (st.m === 'E') {
        var nx = st.x + h * st.vx, ny = st.y + h * st.vy;
        st.vx += h * a[0]; st.vy += h * a[1]; st.x = nx; st.y = ny;
      } else if (st.m === 'EC') {
        st.vx += h * a[0]; st.vy += h * a[1]; st.x += h * st.vx; st.y += h * st.vy;
      } else {
        st.x += h * st.vx + 0.5 * h * h * a[0]; st.y += h * st.vy + 0.5 * h * h * a[1];
        var b = acc(st.x, st.y);
        st.vx += 0.5 * h * (a[0] + b[0]); st.vy += 0.5 * h * (a[1] + b[1]);
      }
      st.t += h;
    }
    function period() {   // 처음 조건의 정확한 궤도 주기(속박일 때)
      var a = 1 / (2 - st.v0 * st.v0 / GM); return 2 * Math.PI * Math.sqrt(a * a * a / GM);
    }
    function reset() {
      st.x = 1; st.y = 0; st.vx = 0; st.vy = st.v0; st.t = 0; st.trail = [[1, 0]]; st.hist = [[0, 0, 0]]; st.status = ''; st.laps = 0; st.ph = 0;
      st.E0 = en(); st.L0 = am();
      if (api.reduced) advance(Math.min(20 * period(), 60));
      draw();
    }
    var TMAX = 400;
    function advance(T) {
      var done = 0, n = 0, rec = Math.max(1, Math.round(0.004 / st.h));
      while (done < T - 1e-12 && n < 200000 && !st.status) {
        var px = st.x, py = st.y;
        step(st.h); done += st.h; n++;
        var dph = Math.atan2(px * st.y - py * st.x, px * st.x + py * st.y); st.ph += dph; st.laps = st.ph / (2 * Math.PI);
        if (n % rec === 0) { st.trail.push([st.x, st.y]); if (st.trail.length > 12000) st.trail.splice(0, 2000); }
        if (n % (rec * 4) === 0) { st.hist.push([st.t, (en() - st.E0) / Math.abs(st.E0), (am() - st.L0) / Math.abs(st.L0)]); if (st.hist.length > 6000) st.hist = st.hist.filter(function (q, i) { return i % 2 === 0; }); }
        var r = Math.hypot(st.x, st.y);
        if (r > 40 || en() > 0) st.status = '궤도를 벗어남(에너지가 0보다 커짐)';
        else if (r < 0.01) st.status = '태양에 너무 가까워짐';
        else if (st.t > TMAX) st.status = TMAX + '년에서 멈춤';
      }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.56; }, label: '수치로 계산한 궤도와 정확한 타원, 에너지·각운동량 오차 그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 '), rE = api.readout('ΔE/|E₀| '), rL = api.readout('ΔL/L₀ ');
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function sci(v) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(v))), m = Math.abs(v) / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e += 1; }
      return (v < 0 ? '−' : '') + m.toFixed(1) + '×10' + sup(String(e).replace('-', '−'));
    }
    function sup(s) { var m = { '−': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return s.split('').map(function (c) { return m[c] || c; }).join(''); }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { o: { x: 0, y: 0, w: w, h: w }, g: { x: 74, y: w + 22, w: w - 84, h: h - w - 40 } };
      var ow = Math.min(h, w * 0.5);
      return { o: { x: 0, y: (h - ow) / 2, w: ow, h: ow }, g: { x: ow + 62, y: 18, w: w - ow - 76, h: h - 36 } };
    }
    function draw() {
      var T = api.tokens(), Ly = layout(), O = Ly.o, G = Ly.g;
      ctx.clearRect(0, 0, cv.w, cv.h);
      // 궤도 칸
      var p = st.v0 * st.v0 / GM, e = p - 1;     // r = p / (1 + e cos φ), 출발점이 근점(e>0) 또는 원점(e<0)
      var rmax = e >= 0 ? p / (1 - e) : 1;
      var R = Math.min(Math.max(rmax, 1) * 1.15, 6);
      if (st.trail.length) { st.trail.forEach(function (q) { R = Math.max(R, Math.min(Math.hypot(q[0], q[1]) * 1.05, 12)); }); }
      var cx = O.x + O.w / 2, cy = O.y + O.h / 2, sc = (O.w / 2 - 12) / R;
      ctx.fillStyle = T.figPanel; ctx.fillRect(O.x + 4, O.y + 4, O.w - 8, O.h - 8);
      ctx.save(); ctx.beginPath(); ctx.rect(O.x + 4, O.y + 4, O.w - 8, O.h - 8); ctx.clip();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (var i = 0; i <= 360; i++) { var f = i * Math.PI / 180, r = p / (1 + e * Math.cos(f)), X = cx + r * Math.cos(f) * sc, Y = cy - r * Math.sin(f) * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.setLineDash([]);
      var col = st.m === 'E' ? T.figRed : (st.m === 'EC' ? T.figGreen : T.figBlue);
      ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.85; ctx.beginPath();
      st.trail.forEach(function (q, i) { var X = cx + q[0] * sc, Y = cy - q[1] * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.lineTo(cx + st.x * sc, cy - st.y * sc); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + st.x * sc, cy - st.y * sc, 5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText({ E: '오일러법', EC: '오일러–크로머법', V: '속도 베를레법' }[st.m] + ', h = ' + st.h.toFixed(3) + ' yr', O.x + 12, O.y + 22);
      ctx.fillStyle = T.figMuted; ctx.fillText('점선: 정확한 타원', O.x + 12, O.y + O.h - 14);
      // 1 AU 눈금 막대
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(O.x + O.w - 14 - sc, O.y + O.h - 18); ctx.lineTo(O.x + O.w - 14, O.y + O.h - 18); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText('1 AU', O.x + O.w - 14, O.y + O.h - 24);
      if (st.status) { ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText(st.status, O.x + 12, O.y + 40); }
      // 오차 그래프 두 칸
      var gap = 34, hh = (G.h - gap - 20) / 2;
      var tEnd = Math.max(st.t, 5 * period(), 1);
      [[1, 'ΔE / |E₀|', T.figViolet, G.y + 4], [2, 'ΔL / L₀', T.figTeal, G.y + 4 + hh + gap]].forEach(function (c) {
        var idx = c[0], y0 = c[3], m = 1e-12;
        st.hist.forEach(function (q) { m = Math.max(m, Math.abs(q[idx])); });
        m *= 1.15;
        var X = function (t) { return G.x + t / tEnd * G.w; }, Y = function (v) { return y0 + hh / 2 - v / m * hh / 2; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(G.x, y0, G.w, hh);
        ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(G.x, Y(0)); ctx.lineTo(G.x + G.w, Y(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = c[2]; ctx.lineWidth = 1.6; ctx.beginPath();
        st.hist.forEach(function (q, i) { if (i) ctx.lineTo(X(q[0]), Y(q[idx])); else ctx.moveTo(X(q[0]), Y(q[idx])); });
        ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        ctx.fillText('+' + sci(m), G.x - 4, y0 + 10); ctx.fillText('0', G.x - 4, Y(0) + 4); ctx.fillText('−' + sci(m), G.x - 4, y0 + hh);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = c[2]; ctx.textAlign = 'left'; ctx.fillText(c[1], G.x + 6, y0 + 14);
      });
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('0', G.x, G.y + G.h - 4); ctx.fillText(tEnd.toFixed(1) + ' yr', G.x + G.w - 18, G.y + G.h - 4);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('시간 t', G.x + G.w / 2, G.y + G.h - 4);
      var last = st.hist[st.hist.length - 1];
      rT.set(st.t.toFixed(1) + ' yr (' + Math.floor(Math.abs(st.laps)) + '바퀴)');
      rE.set(sci((en() - st.E0) / Math.abs(st.E0)));
      rL.set(sci((am() - st.L0) / Math.abs(st.L0)));
    }

    var bPlay;
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      advance(dt * Math.max(2, 2.5 * period()) / 1.5); draw();
      if (st.status) { loop.pause(); bPlay.textContent = '처음부터'; }
    });
    loop.pause();
    var g = api.group(), btn = {};
    [['E', '오일러'], ['EC', '오일러–크로머'], ['V', '속도 베를레']].forEach(function (q) {
      btn[q[0]] = api.button(q[1], function () { setM(q[0]); }, { toggle: true, parent: g });
    });
    function setM(m) { st.m = m; Object.keys(btn).forEach(function (k) { btn[k].setAttribute('aria-pressed', k === m ? 'true' : 'false'); }); reset(); }
    var HS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.03, 0.05];
    api.slider({ id: 'mj-orbit-integrators-h', label: '계단 h', min: 0, max: HS.length - 1, step: 1, value: 3, format: function (v) { return HS[v] + ' yr'; },
      onInput: function (v) { st.h = HS[v]; reset(); } });
    api.slider({ id: 'mj-orbit-integrators-v0', label: '처음 속력 v₀', min: 4, max: 8, step: 0.01, value: 6.28, format: function (v) { return v.toFixed(2) + ' AU/yr'; },
      onInput: function (v) { st.v0 = v; reset(); } });
    bPlay = api.button(api.reduced ? '20바퀴 계산' : '움직이기', function () {
      if (st.status) { reset(); }
      if (api.reduced) { advance(Math.min(20 * period(), 60)); draw(); return; }
      if (loop.wanted) { loop.pause(); bPlay.textContent = '움직이기'; } else { loop.play(); bPlay.textContent = '멈추기'; }
    }, { primary: true });
    api.button('처음부터', function () { reset(); });
    api.onResize(draw);
    setM('E');
    if (!api.reduced) { advance(3 * period()); draw(); }
    window.__mjOI = { st: st, advance: advance, reset: reset, setM: setM, en: en, am: am, period: period, draw: draw };
  },
});
