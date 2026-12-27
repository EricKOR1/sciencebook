/* 구조지질학 8 신장 분지(⑨): 늘어남 인자·처음 지각 두께·채우는 물질·시간을 바꾸며 처음 침강과 열 침강을 본다 */
Sims.register('mj-rift-basin', {
  title: '신장 분지 만들기 — 단번에 한 번, 식으면서 또 한 번 가라앉는다',
  caption: '왼쪽은 늘어나기 전과 지금의 기둥이다. 지금 기둥의 폭은 β 배로 늘고 지각의 두께는 1/β 로 준다. 시간을 흐르게 하면 올라왔던 연약권이 식어 맨틀 암석권으로 돌아오며 땅이 더 가라앉는다. 예제 11(β = 2, 지각 35 km, 물)은 처음 2.59 km, 다 식은 뒤 3.94 km 이다. 처음 지각을 약 9.4 km 보다 얇게 하면 늘어난 직후 오히려 솟는다. ' +
    '층마다 밀도를 하나로 둔 근사 — 본디 매켄지 모형보다 처음 침강은 크고 열 침강은 작다. 맨틀 암석권의 처음 두께는 85 km 로 고정했고, 퇴적층의 다짐은 넣지 않았다. 솟은 땅은 물이나 퇴적물이 덮지 않는 것으로 셈한다.',
  init: function (api) {
    var ID = 'mj-rift-basin', RA = 3250, RC = 2800, RL = 3300, HL = 85, YR = 3.156e7;
    var FILL = { w: { n: '물', r: 1030 }, s: { n: '퇴적물', r: 2300 } };
    var auto = false, st = { b: 2, h: 35, f: 'w', t: 0 }, B0 = { b: 2, h: 35, f: 'w' };
    function tau(s) { var L = (s.h + HL) * 1e3; return L * L / (Math.PI * Math.PI * 1e-6) / YR / 1e6; }        // 백만 년
    function dep(s, t) {   // t<0 이면 다 식은 뒤. 아래로 내려간 깊이(km), 음이면 솟음
      var q = 1 - 1 / s.b, d = q * ((RA - RC) * s.h - (RL - RA) * HL + (RL - RA) * (s.h + HL) * (t < 0 ? 1 : 1 - Math.exp(-t / tau(s))));
      return d >= 0 ? d / (RA - FILL[s.f].r) : d / RA;
    }
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.9 : 0.62; },
      label: '왼쪽은 늘어나기 전과 지금의 암석권 기둥, 오른쪽은 시간에 따른 침강 깊이 그래프이다. 깊이는 아래로 커진다.'
    });
    var ctx = cv.ctx;
    var rI = api.readout('처음 침강 '), rT = api.readout('열 침강(지금까지) '), rN = api.readout('지금 깊이 '), rA = api.readout('다 식은 뒤 '), rU = api.readout('식는 시간 눈금 τ ');
    var sB = api.slider({ id: ID + '-beta', label: '늘어난 정도 β', min: 1, max: 5, step: 0.05, value: 2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.b = v; draw(); } });
    var sH = api.slider({ id: ID + '-crust', label: '처음 지각 두께', min: 5, max: 45, step: 0.5, value: 35, format: function (v) { return v.toFixed(1) + ' km'; }, onInput: function (v) { st.h = v; draw(); } });
    var sT = api.slider({ id: ID + '-time', label: '늘어난 뒤의 시간', min: 0, max: 200, step: 1, value: 0, format: function (v) { return v + '백만 년'; }, onInput: function (v) { if (auto) return; stop(); st.t = v; draw(); } });
    var g = api.group(), fb = {};
    Object.keys(FILL).forEach(function (k) {
      fb[k] = api.button(FILL[k].n + '이 채운다', function () { setF(k); draw(); }, { toggle: true, pressed: k === 'w', parent: g });
    });
    function setF(k) { st.f = k; Object.keys(fb).forEach(function (q) { fb[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); }); }
    var play = api.button('시간 흐르기', function () {
      if (loop.playing) { stop(); return; }
      if (api.reduced) { st.t = 200; sT.set(200); draw(); return; }
      if (st.t >= 200) st.t = 0;
      play.textContent = '멈추기'; loop.play();
    }, { primary: true });
    api.button('예제 11 값으로', function () { stop(); st = { b: 2, h: 35, f: 'w', t: 0 }; setF('w'); sB.set(2); sH.set(35); sT.set(0); draw(); });
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.t = Math.min(200, st.t + dt * 25); auto = true; sT.set(Math.round(st.t)); auto = false; draw(); if (st.t >= 200) stop();
    });
    loop.pause();
    function stop() { loop.pause(); if (play) play.textContent = '시간 흐르기'; }

    function km(v) { return Math.abs(v) < 0.005 ? '0 km' : Math.abs(v).toFixed(2) + ' km ' + (v > 0 ? '내려감' : '솟음'); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      var A = small ? { x: 34, y: 58, w: w - 44, h: h * 0.42 } : { x: 38, y: 58, w: w * 0.44 - 38, h: h - 118 };
      var G = small ? { x: 42, y: h * 0.42 + 128, w: w - 56, h: h - (h * 0.42 + 128) - 86 } : { x: w * 0.44 + 56, y: 58, w: w - (w * 0.44 + 56) - 14, h: h - 142 };
      function lab(s, x, y, al, col, bold, halo) {
        ctx.font = (bold ? 'bold ' : '') + '12px ' + t.fontBody; ctx.textAlign = al || 'left';
        if (halo !== false) { ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); } ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y);
      }
      lab(small ? '층마다 밀도를 하나로 둔 근사 — 본디 매켄지 모형보다' : '층마다 밀도를 하나로 둔 근사 — 본디 매켄지 모형보다 처음 침강은 크고 열 침강은 작다', 8, h - (small ? 26 : 12), 'left', t.figMuted);
      if (small) lab('처음 침강은 크고 열 침강은 작다', 8, h - 10, 'left', t.figMuted);
      /* ── 기둥 ── */
      var ZB = 150, Z0 = -4, YZ = function (z) { return A.y + (z - Z0) / (ZB - Z0) * A.h; };
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(A.x, YZ(0)); ctx.lineTo(A.x, YZ(ZB)); ctx.stroke();
      for (var z = 0; z <= 150; z += 30) { ctx.lineWidth = 1.1; ctx.strokeStyle = t.figInk; ctx.beginPath(); ctx.moveTo(A.x - 4, YZ(z)); ctx.lineTo(A.x, YZ(z)); ctx.stroke(); lab(String(z), A.x - 7, YZ(z), 'right'); }
      lab('깊이 (km)', 4, A.y - 20, 'left');
      var q = 1 - 1 / st.b, now = dep(st, st.t), neu = (st.h + HL) * q * (1 - Math.exp(-st.t / tau(st)));
      var w0 = (A.w - 26) / 6.15, x1 = A.x + 10, x2 = x1 + w0 + 16;
      function col(x, cw, top, list) {
        var zz = top;
        list.forEach(function (o) {
          var th = o[0] === null ? ZB - zz : o[0]; if (th <= 0) return;
          ctx.fillStyle = o[1]; ctx.fillRect(x, YZ(zz), cw, YZ(zz + th) - YZ(zz)); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(x, YZ(zz), cw, YZ(zz + th) - YZ(zz));
          if (o[2] && YZ(zz + th) - YZ(zz) > 13) { ctx.font = '12px ' + t.fontBody; if (ctx.measureText(o[2]).width < cw - 6) lab(o[2], x + cw / 2, YZ(zz + th / 2), 'center', null, false, false); else lab(o[2], x + cw + 5, YZ(zz + th / 2), 'left'); }
          zz += th;
        });
      }
      col(x1, w0, 0, [[st.h, t.figSoftGreen], [HL, t.figSoftViolet], [null, t.figSoftAmber]]);
      var fillc = st.f === 'w' ? t.figBlue : t.figAmber;
      col(x2, w0 * st.b, Math.min(0, now), [[Math.max(0, now), fillc], [st.h / st.b, t.figSoftGreen, '지각 ' + (st.h / st.b).toFixed(1) + ' km'], [HL / st.b, t.figSoftViolet, '남은 ' + (HL / st.b).toFixed(1) + ' km'], [neu, t.figSoftTeal, '새로 생긴 ' + neu.toFixed(1) + ' km'], [null, t.figSoftAmber, '연약권']]);
      ctx.setLineDash([5, 4]); ctx.lineWidth = 1; ctx.strokeStyle = t.figMuted; ctx.beginPath(); ctx.moveTo(A.x, YZ(0)); ctx.lineTo(A.x + A.w, YZ(0)); ctx.stroke(); ctx.setLineDash([]);
      lab('처음', x1 + w0 / 2, YZ(-4) - 11, 'center', null, true); lab('지금: 폭 ' + st.b.toFixed(2) + '배', x2 + Math.max(w0 * st.b / 2, 42), YZ(-4) - 11, 'center', null, true);
      /* 층 이름과 밀도 */
      var ky = A.y + A.h + (small ? 18 : 16), kx = 8, LG = [['지각 2800', t.figSoftGreen], ['맨틀 암석권 3300', t.figSoftViolet], ['연약권 3250', t.figSoftAmber]];
      LG.forEach(function (o) { ctx.fillStyle = o[1]; ctx.fillRect(kx, ky - 6, 12, 12); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(kx, ky - 6, 12, 12); lab(o[0], kx + 16, ky); ctx.font = '12px ' + t.fontBody; kx += 26 + ctx.measureText(o[0]).width; });
      lab('kg/m³', 8, ky + 17, 'left', t.figMuted); ctx.fillStyle = fillc; ctx.fillRect(56, ky + 11, 12, 12); ctx.strokeRect(56, ky + 11, 12, 12); lab(FILL[st.f].n + ' ' + FILL[st.f].r, 72, ky + 17); ctx.lineWidth = 1; ctx.fillStyle = t.figSoftTeal; ctx.fillRect(154, ky + 11, 12, 12); ctx.strokeStyle = t.figInk; ctx.strokeRect(154, ky + 11, 12, 12); lab('식어서 새로 생긴 몫 3300', 170, ky + 17);
      /* ── 침강 곡선 ── */
      var Si = dep(st, 0), Sf = dep(st, -1), mx = Math.max(Sf, dep(B0, -1), 0) * 1.08;
      var ymax = [5, 10, 15, 20, 25].filter(function (a) { return a >= mx; })[0], ymin = Si < -0.005 ? -1 : 0, stp = ymax <= 5 ? 1 : ymax <= 10 ? 2 : 5;
      var GX = function (a) { return G.x + a / 200 * G.w; }, GY = function (d) { return G.y + (d - ymin) / (ymax - ymin) * G.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h); ctx.lineWidth = 0.6;
      for (var d = ymin; d <= ymax + 1e-9; d += (d < 0 ? 1 : stp)) { ctx.lineWidth = 0.6; ctx.strokeStyle = t.figLine; ctx.beginPath(); ctx.moveTo(G.x, GY(d)); ctx.lineTo(G.x + G.w, GY(d)); ctx.stroke(); lab(String(d).replace('-', '−'), G.x - 6, GY(d), 'right'); }
      for (var a = 0; a <= 200; a += 50) { ctx.lineWidth = 0.6; ctx.strokeStyle = t.figLine; ctx.beginPath(); ctx.moveTo(GX(a), G.y); ctx.lineTo(GX(a), G.y + G.h); ctx.stroke(); lab(String(a), GX(a), G.y + G.h + 13, 'center'); }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(G.x, G.y, G.w, G.h);
      if (ymin < 0) { ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(G.x, GY(0)); ctx.lineTo(G.x + G.w, GY(0)); ctx.stroke(); lab('0 보다 위: 솟음', G.x + G.w - 6, GY(-0.5), 'right', t.figRed); }
      lab('시간 (백만 년)', G.x + G.w / 2, G.y + G.h + 30, 'center'); lab('침강 깊이 (km, 아래로 커진다)', G.x - 30, G.y - 20, 'left');
      function curve(s, colr, lw, dash, to) {
        ctx.beginPath(); ctx.moveTo(GX(0), GY(0)); for (var k = 0; k <= 200; k++) { var tt = to * k / 200; ctx.lineTo(GX(tt), GY(dep(s, tt))); }
        ctx.strokeStyle = colr; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
      }
      curve(B0, t.figMuted, 1.5, [6, 5], 200); curve(st, t.figRed, 1.4, [2, 3], 200); curve(st, t.figRed, 3.4, [], st.t);
      ctx.beginPath(); ctx.arc(GX(st.t), GY(now), 5.5, 0, 6.2832); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke();
      if (Math.abs(Si) > 0.05) lab(Si > 0 ? '처음 침강' : '처음에 솟음', GX(0) + 8, GY(Si) + (Si > 0 ? -11 : -9), 'left', t.figRed, true);
      lab('파선: 예제 11 의 분지', G.x + G.w - 6, G.y + G.h - 11, 'right', t.figMuted);
      rI.set(km(Si)); rT.set(km(now - Si)); rN.set(km(now)); rA.set(km(Sf)); rU.set(tau(st).toFixed(1) + '백만 년');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
