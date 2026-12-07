/* 고전역학 5 비관성 기준틀: 푸코 진자 — 위도에 따라 진동면이 Ω sin λ 로 도는 모습(위에서 본 2D) */
Sims.register('mj-foucault-pendulum', {
  title: '푸코 진자 — 위도에 따라 진동면이 도는 빠르기',
  caption: '위도 λ와 진자 길이 L을 정하고 시간 배속을 올려 보자. 위에서 내려다본 추의 궤적(최근 진동 12회)과 진동면 방향(보라 점선)이 북반구에서는 시계 방향, 남반구에서는 반시계 방향으로 돌고, 적도에서는 돌지 않는다. 오른쪽 그림처럼 진동면을 돌리는 것은 자전 각속도의 국소 연직 성분 Ω sin λ뿐이다. 실제 회전은 진동 한 번에 10⁻⁴ rad 정도로 느리므로, \'자전 과장\' 배율을 올리면 Ω를 그만큼 키워 장미꼴 궤적이 보이게 한다(판독값은 모두 실제 Ω로 계산한 값이고, 화면의 궤적과 진동면만 과장 배율만큼 빨리 돈다). \'관성 기준틀\' 화면은 지역 연직 둘레의 회전을 되돌려, 진동면이 거의 고정되어 보이는 모습을 보여 준다. 작은 진폭의 진자 방정식 η̈ + 2iΩ_z η̇ + ω₀²η = 0(Ω_z = Ω sin λ)의 정확한 해 η = e^(−iΩ_z t)(Ae^(iω′t) + Be^(−iω′t))를 그대로 계산하며, 공기 저항과 진폭 감소는 무시한다.',
  init: function (api) {
    var OM = 7.292e-5, G = 9.80, SID = 86164.1;
    var st = { lat: 37.57, L: 20, spd: 3, exa: 0, push: false, inertial: false, t: 0, playing: false };
    var D2R = Math.PI / 180;
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function par() {
      var Oz = OM * Math.pow(10, st.exa) * Math.sin(st.lat * D2R), w0 = Math.sqrt(G / st.L), wp = Math.sqrt(w0 * w0 + Oz * Oz);
      var A, B;   // 복소수 [re, im]
      if (!st.push) { A = [(1 + Oz / wp) / 2, 0]; B = [(1 - Oz / wp) / 2, 0]; }
      else { var v0 = w0; A = [0, -v0 / (2 * wp)]; B = [0, v0 / (2 * wp)]; }
      return { Oz: Oz, w0: w0, wp: wp, A: A, B: B };
    }
    function cm(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function ex(th) { return [Math.cos(th), Math.sin(th)]; }
    function eta(p, t, inertial) {
      var tl = cm(p.A, ex(p.wp * t)), tr = cm(p.B, ex(-p.wp * t));
      var s = [tl[0] + tr[0], tl[1] + tr[1]];
      return inertial ? s : cm(ex(-p.Oz * t), s);
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.6; }, label: '위에서 본 푸코 진자 추의 궤적과 진동면 방향, 위도와 자전축 그림' });
    var ctx = cv.ctx;
    var rP = api.readout('진동 주기 '), rR = api.readout('진동면 회전 각속도 Ω sin λ '), rF = api.readout('회전 주기 '), rA = api.readout('경과 시간 · 돈 각 ');
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { m: { x: 0, y: 0, s: w }, g: { x: 0, y: w, w: w, h: h - w } };
      var s = Math.min(h, w * 0.6); return { m: { x: 0, y: (h - s) / 2, s: s }, g: { x: s, y: 0, w: w - s, h: h } };
    }
    function arrowTo(x1, y1, x2, y2, col, lw) {
      var a = Math.atan2(y2 - y1, x2 - x1), hd = 9;
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - 0.4), y2 - hd * Math.sin(a - 0.4)); ctx.lineTo(x2 - hd * Math.cos(a + 0.4), y2 - hd * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function draw() {
      var T = api.tokens(), Ly = layout(), M = Ly.m, Gp = Ly.g, p = par();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var cx = M.x + M.s / 2, cy = M.y + M.s / 2, R = M.s / 2 - 40;
      ctx.fillStyle = T.figPanel; ctx.fillRect(M.x + 3, M.y + 3, M.s - 6, M.s - 6);
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.08, 0, 7); ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke();
      // 방위
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('북', cx + 14, cy - R * 1.08 + 16); ctx.fillText('남', cx + 14, cy + R * 1.08 - 8);
      ctx.textAlign = 'left'; ctx.fillText('동', cx + R * 1.08 + 5, cy + 4); ctx.textAlign = 'right'; ctx.fillText('서', cx - R * 1.08 - 5, cy + 4);
      // 처음 진동 방향(동서)
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx - R * 1.08, cy); ctx.lineTo(cx + R * 1.08, cy); ctx.stroke(); ctx.setLineDash([]);
      // 궤적: 최근 진동 12회
      var Tw = 2 * Math.PI / p.w0, t1 = st.t, t0 = Math.max(0, t1 - 12 * Tw), N = 720;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.1; ctx.beginPath();
      for (var i = 0; i <= N; i++) {
        var t = t0 + (t1 - t0) * i / N, e = eta(p, t, st.inertial);
        var X = cx + e[0] * R, Y = cy - e[1] * R;
        if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      }
      ctx.stroke();
      // 진동면 방향
      var ang = st.inertial ? 0 : -p.Oz * st.t;
      ctx.setLineDash([8, 5]); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - R * 1.08 * Math.cos(ang), cy + R * 1.08 * Math.sin(ang)); ctx.lineTo(cx + R * 1.08 * Math.cos(ang), cy - R * 1.08 * Math.sin(ang)); ctx.stroke(); ctx.setLineDash([]);
      // 돈 각의 호
      if (!st.inertial && Math.abs(ang) > 0.01) {
        var a = Math.max(-2 * Math.PI, Math.min(2 * Math.PI, ang));
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.8; ctx.beginPath();
        ctx.arc(cx, cy, R * 0.3, Math.min(0, -a), Math.max(0, -a)); ctx.stroke();
        var hx = cx + R * 0.3 * Math.cos(-a), hy = cy + R * 0.3 * Math.sin(-a), tg = -a + (a < 0 ? Math.PI / 2 : -Math.PI / 2);
        arrowTo(hx - 6 * Math.cos(tg), hy - 6 * Math.sin(tg), hx, hy, T.figRed, 1.8);
      }
      // 추
      var e1 = eta(p, st.t, st.inertial);
      ctx.beginPath(); ctx.arc(cx + e1[0] * R, cy - e1[1] * R, 7, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(st.inertial ? '관성 기준틀(지역 연직 둘레 회전을 뺌)' : '지표 기준틀(위에서 본 모습)', M.x + 10, M.y + 17);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figViolet;
      ctx.fillText('보라 점선: 진동면', M.x + 10, M.y + M.s - 12);
      if (st.exa > 0) { ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('자전 ' + Math.round(Math.pow(10, st.exa)) + '배 과장', M.x + M.s - 10, M.y + M.s - 12); }
      // 오른쪽(아래): 위도와 Ω 의 성분
      if (Gp.h > 80 && Gp.w > 120) {
        var gx = Gp.x + Gp.w * 0.45, gy = Gp.y + Gp.h * 0.55, gr = Math.min(Gp.w * 0.3, Gp.h * 0.3);
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx - gr - 10, gy); ctx.lineTo(gx + gr + 10, gy); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(gx, gy + gr + 8); ctx.lineTo(gx, gy - gr); ctx.stroke();
        arrowTo(gx, gy - gr, gx, gy - gr - 34, T.figInk, 2.2);
        ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('Ω', gx + 6, gy - gr - 22);
        var la = st.lat * D2R, px = gx + gr * Math.cos(la), py = gy - gr * Math.sin(la);
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
        // P 에서 국소 연직(바깥)과 Ω 의 연직 성분
        var L0 = gr * 0.75, comp = Math.sin(la) * L0;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + L0 * Math.cos(la), py - L0 * Math.sin(la)); ctx.stroke();
        if (Math.abs(comp) > 2) arrowTo(px, py, px + comp * Math.cos(la), py - comp * Math.sin(la), T.figRed, 2.6);
        ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = 'left';
        ctx.fillText('Ω sin λ = ' + fmt(Math.sin(la), 3) + ' Ω', Gp.x + 10, Gp.y + Gp.h - 14);
        ctx.fillStyle = T.figMuted; ctx.fillText('빨강: 국소 연직 성분', Gp.x + 10, Gp.y + Gp.h - 32);
        ctx.fillStyle = T.figInk; ctx.fillText('위도 λ = ' + fmt(st.lat, 2) + '°', Gp.x + 10, Gp.y + 20);
      }
      // 판독값(실제 Ω 로)
      var Ozr = OM * Math.sin(st.lat * D2R);
      rP.set((2 * Math.PI / p.w0).toFixed(2) + ' s');
      rR.set(fmt(Ozr * 3600 / D2R, 2) + '°/h' + (Math.abs(Ozr) < 1e-12 ? '' : Ozr > 0 ? ' (시계)' : ' (반시계)'));
      rF.set(Math.abs(Ozr) < 1e-12 ? '돌지 않음' : (SID / 3600 / Math.abs(Math.sin(st.lat * D2R))).toFixed(1) + ' h(항성일/|sin λ|)');
      var turned = -Ozr * st.t / D2R;   // 판독값은 실제 Ω 로(화면의 진동면만 과장)
      rA.set((st.t / 3600).toFixed(2) + ' h · ' + fmt(Math.abs(turned) % 360, 1) + '°' + (Math.abs(turned) < 0.05 ? '' : turned < 0 ? ' 시계' : ' 반시계') + (st.exa > 0 && Math.abs(turned) >= 0.05 ? ' (화면은 ' + Math.round(Math.pow(10, st.exa)) + '배)' : ''));
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.t += Math.min(dt, 0.1) * Math.pow(10, st.spd); draw();
    });
    function restart() { st.t = 0; draw(); }
    function fmtPow(v) { var x = Math.pow(10, v); return (x < 10 ? x.toFixed(1) : Math.round(x)) + '배'; }
    var sLat = api.slider({ id: 'mj-foucault-pendulum-lat', label: '위도 λ', min: -90, max: 90, step: 0.01, value: 37.57, format: function (v) { return fmt(Math.abs(v), 2) + '°' + (v > 0 ? 'N' : v < 0 ? 'S' : ''); }, onInput: function (v) { st.lat = v; restart(); } });
    var sL = api.slider({ id: 'mj-foucault-pendulum-L', label: '진자 길이 L', min: 5, max: 70, step: 1, value: 20, format: function (v) { return v + ' m'; }, onInput: function (v) { st.L = v; restart(); } });
    var sS = api.slider({ id: 'mj-foucault-pendulum-spd', label: '시간 배속', min: 0, max: 4, step: 0.1, value: 3, format: fmtPow, onInput: function (v) { st.spd = v; } });
    var sE = api.slider({ id: 'mj-foucault-pendulum-exa', label: '자전 과장(설명용)', min: 0, max: 3, step: 0.1, value: 0, format: fmtPow, onInput: function (v) { st.exa = v; restart(); } });
    var bGo = api.button('움직이기', function () {
      if (api.reduced) { st.t += 3600; draw(); return; }
      st.playing = !st.playing;
      if (st.playing) { loop.play(); bGo.textContent = '멈추기'; } else { loop.pause(); bGo.textContent = '움직이기'; }
    }, { primary: true });
    api.button('처음으로', restart);
    var g = api.group();
    var bPush = api.button('중심에서 밀기', function () { st.push = !st.push; bPush.setAttribute('aria-pressed', st.push ? 'true' : 'false'); restart(); }, { toggle: true, parent: g });
    var bIn = api.button('관성 기준틀', function () { st.inertial = !st.inertial; bIn.setAttribute('aria-pressed', st.inertial ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
    var g2 = api.group();
    api.button('예제 8 조건', function () { sLat.set(37.57); sL.set(20); }, { parent: g2 });
    api.button('북극', function () { sLat.set(90); }, { parent: g2 });
    api.button('적도', function () { sLat.set(0); }, { parent: g2 });
    api.button('37.57°S', function () { sLat.set(-37.57); }, { parent: g2 });
    api.onResize(draw);
    // 첫 화면: 자전 과장 30배로 진동 12회가 지난 모습
    sE.set(Math.log10(30)); st.t = 12 * 2 * Math.PI / Math.sqrt(G / st.L);
    if (api.reduced) st.t = 40 * 2 * Math.PI / Math.sqrt(G / st.L);
    if (api.reduced) loop.pause(); else { st.playing = true; bGo.textContent = '멈추기'; }
    draw();
    window.__mjFP = { st: st, par: par, eta: eta, draw: draw, sLat: sLat, sL: sL, sS: sS, sE: sE };
  },
});
