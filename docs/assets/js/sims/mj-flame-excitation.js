/* 분석화학 8 원자 분광법: 불꽃 온도와 들뜬 원자의 분율 — 방출 신호와 흡수 신호의 흔들림 비교 */
Sims.register('mj-flame-excitation', {
  title: '불꽃 온도와 들뜬 원자의 분율 — 방출은 흔들리고 흡수는 버틴다',
  caption: '원소와 불꽃 온도 T₀, 온도 요동 폭 ΔT를 바꾸어 보자. 왼쪽은 바닥·들뜬 준위의 원자(들뜬 원자는 확대 배율로 표시), 오른쪽은 온도가 T₀ ± ΔT로 흔들릴 때 방출 신호(∝ N*)와 흡수 신호(∝ N₀)의 상대 변화(%)를 같은 눈금으로 그린 것이다. ' +
    'Na, 2300 K, ΔT = 20 K이면 T₀ + ΔT에서 방출이 +9.6 % 커지지만 흡수(바닥 상태 원자 수)는 약 0.0007 %만 줄어든다(예제 1). ' +
    '두 준위만 생각한 볼츠만 분포 N*/N₀ = (g*/g₀)exp(−hc/λk_BT)로 계산했고, 이온화·화합물 생성·자체 흡수는 무시했다. 온도 요동은 사인 모양으로 가정했다.',
  init: function (api) {
    var h = 6.626e-34, c = 2.998e8, k = 1.381e-23;
    var EL = [
      { n: 'Na', lam: 589.3, g: 3 }, { n: 'K', lam: 766.5, g: 2 }, { n: 'Ca', lam: 422.7, g: 3 },
      { n: 'Cu', lam: 324.8, g: 2 }, { n: 'Zn', lam: 213.86, g: 3 }];
    var st = { el: 0, T: 2300, dT: 20, t: 0 };
    function ratio(e, T) { return e.g * Math.exp(-h * c / (e.lam * 1e-9) / (k * T)); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.5; }, label: '준위의 원자 점과 신호의 시간 그래프' });
    var ctx = cv.ctx;
    var rR = api.readout('N*/N₀ (T₀) '), rE = api.readout('T₀+ΔT에서 방출 '), rA = api.readout('T₀+ΔT에서 흡수 '), rS = api.readout('1 K당 방출 변화 ');
    var g = api.group();
    var btns = EL.map(function (e, i) {
      return api.button(e.n + ' ' + e.lam.toFixed(1).replace('213.9', '213.9') + ' nm', function () { st.el = i; btns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); },
        { parent: g, toggle: true, pressed: i === 0 });
    });
    api.slider({ id: 'mj-flame-excitation-T', label: '불꽃·플라스마 온도 T₀', min: 1800, max: 8000, step: 10, value: st.T,
      format: function (v) { return v.toFixed(0) + ' K'; }, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: 'mj-flame-excitation-dT', label: '온도 요동 폭 ±ΔT', min: 0, max: 30, step: 1, value: st.dT,
      format: function (v) { return '±' + v.toFixed(0) + ' K'; }, onInput: function (v) { st.dT = v; draw(); } });
    var play = api.button('일시 정지', function (b) { if (L.playing || L.wanted) { L.pause(); b.textContent = '재생'; } else { L.play(); b.textContent = '일시 정지'; } });

    function fmtE(v) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e += 1; }
      return m.toFixed(1) + '×10' + String(e).replace('-', '−').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).replace('−', '⁻');
    }
    function pct(v, d) { var s = (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d) + ' %'; return s; }
    var dots = [];
    for (var i = 0; i < 400; i++) dots.push([Math.random(), Math.random()]);

    function draw() {
      var T = api.tokens(), w = cv.w, H = cv.h, e = EL[st.el];
      ctx.clearRect(0, 0, w, H);
      var narrow = w < 560;
      var r0 = ratio(e, st.T), rp = ratio(e, st.T + st.dT);
      var emi = (rp / r0 - 1) * 100;
      var f0 = 1 / (1 + r0), fp = 1 / (1 + rp), ab = (fp / f0 - 1) * 100;
      rR.set(fmtE(r0)); rE.set(pct(emi, 2)); rA.set(pct(ab, Math.abs(ab) < 0.01 ? 5 : 3));
      rS.set((h * c / (e.lam * 1e-9) / (k * st.T * st.T) * 100).toFixed(2) + ' %/K');
      // 왼쪽(또는 위): 준위
      var px0 = 14, py0 = 14, pw = narrow ? w - 28 : w * 0.38, ph = narrow ? H * 0.42 : H - 28;
      ctx.font = '13px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      var yU = py0 + ph * 0.28, yL = py0 + ph * 0.80, xa = px0 + 56, xb = px0 + pw - 6;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xa, yU); ctx.lineTo(xb, yU); ctx.moveTo(xa, yL); ctx.lineTo(xb, yL); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
      ctx.fillText('들뜬', xa - 6, yU + 4); ctx.fillText('바닥', xa - 6, yL + 4);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
      ctx.fillText((1239.84 / e.lam).toFixed(2) + ' eV', xa - 6, yU + 20); ctx.fillText('0 eV', xa - 6, yL + 20);
      // 바닥 원자 점
      var N = 300;
      ctx.fillStyle = T.figBlue;
      for (var i = 0; i < N; i++) {
        var x = xa + 4 + dots[i][0] * (xb - xa - 8), y = yL - 6 - dots[i][1] * (yL - yU) * 0.32;
        ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.3); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // 들뜬 원자: 확대 배율
      var Tn = st.T + st.dT * Math.sin(st.t * 2 * Math.PI * 0.6);
      var rn = ratio(e, Tn);
      var expo = Math.ceil(Math.log10(8 / (N * rn)));
      if (expo < 0) expo = 0;
      var mag = Math.pow(10, expo), nEx = N * rn * mag / (1 + rn);
      var nShow = Math.min(60, Math.round(nEx));
      ctx.fillStyle = T.figRed;
      for (var j = 0; j < nShow; j++) {
        var x2 = xa + 4 + dots[(j * 7 + 13) % 400][0] * (xb - xa - 8), y2 = yU - 6 - dots[(j * 11 + 5) % 400][1] * (yL - yU) * 0.22;
        ctx.beginPath(); ctx.arc(x2, y2, 3, 0, 6.3); ctx.fill();
      }
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText(expo > 0 ? '들뜬 원자: ×10' + String(expo).replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }) + ' 확대해 표시' : '들뜬 원자(확대 없음)', xa, py0 + 12);
      ctx.fillStyle = T.figBlue;
      ctx.fillText('바닥 상태 원자 ' + N + '개(점)', xa, yL + 34);
      ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody;
      ctx.fillText(e.n + ' ' + e.lam + ' nm, g*/g₀ = ' + e.g + ', 지금 T = ' + Tn.toFixed(0) + ' K', px0, py0 + ph + (narrow ? 4 : 0) - 2);
      // 오른쪽(또는 아래): 신호 그래프
      var gx0 = narrow ? 56 : w * 0.38 + 70, gx1 = w - 14;
      var gy0 = narrow ? H * 0.47 + 10 : 20, gy1 = H - 40;
      var amp = Math.max(Math.abs(emi), 0.5) * 1.25;
      var half = (gy1 - gy0 - 16) / 2;
      [['방출 신호 ∝ N*', 0, T.figRed], ['흡수 신호 ∝ N₀', 1, T.figBlue]].forEach(function (p) {
        var top = gy0 + p[1] * (half + 16), mid = top + half / 2;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        ctx.strokeRect(gx0, top, gx1 - gx0, half);
        ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figLine;
        ctx.beginPath(); ctx.moveTo(gx0, mid); ctx.lineTo(gx1, mid); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('+' + amp.toFixed(1) + '%', gx0 - 4, top + 10); ctx.fillText('0', gx0 - 4, mid + 4); ctx.fillText('−' + amp.toFixed(1) + '%', gx0 - 4, top + half - 2);
        ctx.fillStyle = p[2]; ctx.textAlign = 'left'; ctx.font = '13px ' + T.fontBody;
        ctx.fillText(p[0], gx0 + 6, top + 16);
        ctx.strokeStyle = p[2]; ctx.lineWidth = 2; ctx.beginPath();
        for (var s = 0; s <= 200; s++) {
          var tt = st.t - 4 + 4 * s / 200;
          var Tx = st.T + st.dT * Math.sin(tt * 2 * Math.PI * 0.6), rx = ratio(e, Tx);
          var v = p[1] === 0 ? (rx / r0 - 1) * 100 : ((1 / (1 + rx)) / f0 - 1) * 100;
          var X = gx0 + (gx1 - gx0) * s / 200, Y = mid - v / amp * (half / 2);
          if (s) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
        }
        ctx.stroke();
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('시간 →  (두 그래프는 같은 % 눈금)', (gx0 + gx1) / 2, gy1 + 20);
    }
    var L = api.loop(function (dt) { st.t += dt; draw(); });
    if (api.reduced) play.textContent = '재생';
    api.onResize(draw);
    draw();
  },
});
