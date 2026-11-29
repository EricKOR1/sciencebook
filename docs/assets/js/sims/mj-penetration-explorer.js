/* 무기화학 1 ② 침투 탐색기
   심부 전자 구름: 각 껍질을 슬레이터 Z_eff의 수소꼴 오비탈로 어림(Li 1s² : 1s 2.70 / Na [Ne] : 1s 10.70, 2s2p 6.85 / K [Ar] : 1s 18.70, 2s2p 14.85, 3s3p 7.75)
   바깥 오비탈: 고른 Z_eff의 수소꼴 R_nl, P(r) = r²R²   (n: Li 2, Na 3, K 4, d는 3d)
   '심부 구름 안' = 심부 전자의 90 %가 들어 있는 반지름 r_c 안쪽에서 바깥 전자를 발견할 확률
   어림 에너지 = −13.6 Z_eff²/n² eV, 실험 결합 에너지는 원고 예제 2·② 표와 표준 분광 자료 */
Sims.register('mj-penetration-explorer', {
  title: '침투 탐색기 — 심부 전자 구름 속으로 얼마나 파고드나',
  caption: '심부 구름(1s², [Ne], [Ar])과 바깥 오비탈(s, p, d)을 고르고 Z_eff 슬라이더를 움직여 보자. 회색 넓이는 심부 전자 구름, 색 곡선은 바깥 전자의 지름 분포, 진하게 칠한 부분은 심부 구름의 90 % 반지름 r_c 안쪽에서 바깥 전자를 발견할 확률이다. ‘실험값에 맞추기’를 누르면 측정한 결합 에너지에서 거꾸로 구한 Z_eff = n√(E/13.6 eV)로 맞춘다. s → p → d로 바꾸면 안쪽 봉우리가 사라져 침투 확률과 실험 Z_eff가 함께 줄고 에너지가 수소꼴(Z_eff = 1)에 가까워진다. 심부 구름은 슬레이터 Z_eff의 수소꼴 오비탈 합으로 어림했고, 바깥 오비탈도 수소꼴로 본 모형이다.',
  init: function (api) {
    var CORES = [
      { name: '1s² (Li)', atom: 'Li', shells: [[1, 0, 2, 2.70]], n: { s: 2, p: 2, d: 3 }, rmax: 14, exp: { s: 5.392, p: 3.544, d: 1.513 } },
      { name: '[Ne] (Na)', atom: 'Na', shells: [[1, 0, 2, 10.70], [2, 0, 2, 6.85], [2, 1, 6, 6.85]], n: { s: 3, p: 3, d: 3 }, rmax: 22, exp: { s: 5.139, p: 3.035, d: 1.522 } },
      { name: '[Ar] (K)', atom: 'K', shells: [[1, 0, 2, 18.70], [2, 0, 2, 14.85], [2, 1, 6, 14.85], [3, 0, 2, 7.75], [3, 1, 6, 7.75]], n: { s: 4, p: 4, d: 3 }, rmax: 30, exp: { s: 4.341, p: 2.73, d: 1.67 } },
    ];
    var LV = { s: 0, p: 1, d: 2 };
    var st = { core: 1, orb: 's', Z: 1.84 };
    function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
    function lag(k, a, x) { if (k === 0) return 1; var p0 = 1, p1 = 1 + a - x; for (var j = 1; j < k; j++) { var p2 = ((2 * j + 1 + a - x) * p1 - (j + a) * p0) / (j + 1); p0 = p1; p1 = p2; } return p1; }
    function Pr(n, l, Z, r) {   // 규격화한 r²R²
      var rho = 2 * Z * r / n, N2 = Math.pow(2 * Z / n, 3) * fact(n - l - 1) / (2 * n * fact(n + l));
      var R = Math.pow(rho, l) * Math.exp(-rho / 2) * lag(n - l - 1, 2 * l + 1, rho);
      return r * r * N2 * R * R;
    }
    var NP = 1200, calc = null;
    function compute() {
      var C = CORES[st.core], n = C.n[st.orb], l = LV[st.orb], rmax = C.rmax, dr = rmax / NP, core = [], out = [], Ne = 0, i;
      C.shells.forEach(function (s) { Ne += s[2]; });
      for (i = 0; i <= NP; i++) {
        var r = i * dr, c = 0;
        C.shells.forEach(function (s) { c += s[2] * Pr(s[0], s[1], s[3], r); });
        core.push(c / Ne); out.push(Pr(n, l, st.Z, r));
      }
      var cum = 0, rc = rmax;
      for (i = 1; i <= NP; i++) { cum += (core[i] + core[i - 1]) / 2 * dr; if (cum >= 0.9) { rc = i * dr; break; } }
      var pin = 0, ic = Math.round(rc / dr);
      for (i = 1; i <= ic; i++) pin += (out[i] + out[i - 1]) / 2 * dr;
      calc = { n: n, l: l, dr: dr, rmax: rmax, core: core, out: out, rc: rc, pin: pin, E: -13.606 * st.Z * st.Z / (n * n), Eexp: -C.exp[st.orb], Zexp: n * Math.sqrt(C.exp[st.orb] / 13.606) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.5; }, label: '심부 전자 구름과 바깥 오비탈의 지름 분포, 오비탈 에너지 막대' });
    var ctx = cv.ctx;
    var rO = api.readout('바깥 오비탈'), rP = api.readout('심부 구름(r < r_c) 안 확률'), rE = api.readout('어림 에너지 −13.6 Z_eff²/n²'), rX = api.readout('실험 결합 에너지 → Z_eff');
    var g1 = api.group(), cb = [];
    CORES.forEach(function (C, k) { cb.push(api.button(C.name, function () { st.core = k; cb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); update(); }, { toggle: true, pressed: k === st.core, parent: g1 })); });
    var g2 = api.group(), ob = [];
    ['s', 'p', 'd'].forEach(function (o) { ob.push(api.button(o === 'd' ? 'nd (3d)' : 'n' + o, function () { st.orb = o; ob.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.o === o ? 'true' : 'false'); }); update(); }, { toggle: true, pressed: o === st.orb, parent: g2 })); ob[ob.length - 1].dataset.o = o; });
    var sl = api.slider({ id: 'mj-penetration-explorer-z', label: '바깥 전자의 Z_eff', min: 1.0, max: 3.0, step: 0.01, value: st.Z, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Z = v; update(); } });
    api.button('실험값에 맞추기', function () { compute(); sl.set(Math.max(1, Math.min(3, +calc.Zexp.toFixed(2)))); }, { primary: true });
    function update() { compute(); draw(); }
    function draw() {
      if (!calc) return;
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, C = calc;
      ctx.clearRect(0, 0, w, h);
      var G = narrow ? { x: 50, y: 14, w: w - 64, h: h * 0.52 } : { x: 56, y: 16, w: w * 0.66 - 56, h: h - 58 };
      var B = narrow ? { x: 60, y: G.y + G.h + 56, w: w - 80, h: h - G.h - 90 } : { x: w * 0.66 + 50, y: 16, w: w * 0.34 - 70, h: h - 58 };
      var pmax = 0, i; for (i = 0; i <= NP; i++) pmax = Math.max(pmax, C.out[i]);
      var cmax = 0; for (i = 0; i <= NP; i++) cmax = Math.max(cmax, C.core[i]);
      var ks = pmax * 1.15 / cmax;   // 심부 구름은 바깥 오비탈의 최댓값 높이에 맞춰 세로를 줄인다
      var X = function (r) { return G.x + r / C.rmax * G.w; }, Y = function (p) { return G.y + G.h - p / (pmax * 1.25) * G.h; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var step = C.rmax > 20 ? 5 : 2;
      for (var r = 0; r <= C.rmax + 1e-9; r += step) { ctx.beginPath(); ctx.moveTo(X(r), G.y); ctx.lineTo(X(r), G.y + G.h); ctx.stroke(); ctx.fillText(String(r), X(r), G.y + G.h + 14); }
      ctx.strokeStyle = T.figMuted; ctx.strokeRect(G.x, G.y, G.w, G.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('r / a₀', G.x + G.w / 2, G.y + G.h + 30);
      ctx.save(); ctx.translate(G.x - 22, G.y + G.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('P(r) (임의 단위)', 0, 0); ctx.restore();
      // 심부 구름
      ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      for (i = 0; i <= NP; i++) ctx.lineTo(X(i * C.dr), Y(Math.min(C.core[i] * ks, pmax * 1.24)));
      ctx.lineTo(X(C.rmax), Y(0)); ctx.closePath(); ctx.globalAlpha = 0.3; ctx.fillStyle = T.figMuted; ctx.fill(); ctx.globalAlpha = 1;
      // r_c
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(X(C.rc), G.y); ctx.lineTo(X(C.rc), G.y + G.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillText('r_c = ' + C.rc.toFixed(2) + ' a₀ (심부 전자 90 %)', X(C.rc) + 5, G.y + 14);
      var col = st.orb === 's' ? T.figBlue : st.orb === 'p' ? T.figAmber : T.figGreen;
      // 침투 넓이
      var ic = Math.round(C.rc / C.dr);
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); for (i = 0; i <= ic; i++) ctx.lineTo(X(i * C.dr), Y(C.out[i])); ctx.lineTo(X(C.rc), Y(0)); ctx.closePath();
      ctx.globalAlpha = 0.55; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath();
      for (i = 0; i <= NP; i++) { var px = X(i * C.dr), py = Y(C.out[i]); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke();
      var nm = C.n + st.orb;
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = col; ctx.fillText(nm + ' (Z_eff = ' + st.Z.toFixed(2) + ')', G.x + G.w - 6, G.y + 16);
      ctx.fillStyle = T.figMuted; ctx.fillText('회색: ' + CORES[st.core].name + ' 심부 구름(세로 축소)', G.x + G.w - 6, G.y + 32);
      ctx.fillStyle = col; ctx.fillText('칠한 넓이: r < r_c 확률 ' + (C.pin * 100).toFixed(1) + ' %', G.x + G.w - 6, G.y + 48);
      // 에너지 막대
      var Emin = -8, EY = function (e) { return B.y + (e / Emin) * B.h; };
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var e = 0; e >= Emin; e -= 2) { ctx.beginPath(); ctx.moveTo(B.x - 4, EY(e)); ctx.lineTo(B.x, EY(e)); ctx.stroke(); ctx.fillText(String(e).replace('-', '−'), B.x - 6, EY(e) + 4); }
      ctx.save(); ctx.translate(B.x - 34, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('에너지 (eV)', 0, 0); ctx.restore();
      var bw = Math.min(46, B.w / 3.4), bx = B.x + B.w * 0.18;
      ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillRect(bx, EY(0), bw, EY(Math.max(C.E, Emin)) - EY(0)); ctx.globalAlpha = 1;
      ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('어림', bx + bw / 2, B.y + B.h + 16);
      ctx.fillText(C.E.toFixed(2), bx + bw / 2, Math.min(EY(Math.max(C.E, Emin)) + 14, B.y + B.h - 4));
      var hx = bx + bw * 1.6;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx, EY(C.Eexp)); ctx.lineTo(hx + bw, EY(C.Eexp)); ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.fillText('실험 ' + C.Eexp.toFixed(2), hx + bw / 2, EY(C.Eexp) + (Math.abs(C.Eexp + 13.606 / (C.n * C.n)) < 0.6 ? 16 : -6));
      var eH = -13.606 / (C.n * C.n);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(bx - 4, EY(eH)); ctx.lineTo(hx + bw + 4, EY(eH)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('수소 n = ' + C.n, hx + bw + 6 > B.x + B.w ? bx : hx + bw + 6, EY(eH) + (hx + bw + 6 > B.x + B.w ? 14 : 4));
      rO.set(nm + ' (n = ' + C.n + ', l = ' + C.l + '), 심부 ' + CORES[st.core].name);
      rP.set((C.pin * 100).toFixed(1) + ' %');
      rE.set(C.E.toFixed(2) + ' eV');
      rX.set(C.Eexp.toFixed(2) + ' eV → Z_eff = ' + C.Zexp.toFixed(2));
    }
    api.onResize(draw);
    update();
  },
});
