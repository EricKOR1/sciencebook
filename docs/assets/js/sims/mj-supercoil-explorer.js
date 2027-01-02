/* 생화학 6: 초나선 탐색기 — 닫힌 고리 DNA의 Lk = Tw + Wr 분배, 플렉토넴(교차 수 ≈ |Wr|), ΔG ≈ (1100RT/n)ΔLk², 위상 이성질화 효소의 한 걸음 */
Sims.register('mj-supercoil-explorer', {
  title: '초나선 탐색기 — Lk = Tw + Wr와 위상 이성질화 효소의 한 걸음',
  caption: '고리 DNA의 길이 n과 초나선 밀도 σ를 정하면 연결수 Lk(정수)가 정해지고, ΔLk = Lk − Lk₀(Lk₀ = n/10.5)가 꼬임 변화 ΔTw와 비틀림 Wr로 나뉜다. ' +
    '여기서는 통상의 어림대로 Wr ≈ 0.7 ΔLk, ΔTw ≈ 0.3 ΔLk로 나누었다(실제 비율은 염 농도·단백질 결합에 따라 달라진다). 입체 모형은 이중 나선의 축만 굵은 관으로 그린 모식도로, 두 팔이 서로 감긴 교차 수를 |Wr|에 맞춘 플렉토넴으로 그렸다(조밀하게 감긴 플렉토넴에서 교차 하나가 Wr 약 ∓1에 해당한다는 통상의 어림; 음성 초나선은 오른손 감김, 양성은 왼손 감김; 40개 넘는 교차는 40개로 줄여 그렸다). ' +
    '오른쪽(좁은 화면에서는 아래) 그래프는 초나선 자유 에너지 ΔG/RT ≈ (1100/n)ΔLk²(37 ℃, RT = 2.58 kJ/mol)이다. Ⅰ형 단추는 한 가닥을 끊어 ΔLk를 1만큼, Ⅱ형은 두 가닥을 끊어 2만큼 Lk₀ 쪽으로 옮기고(이완), 자이레이스는 ATP를 써서 ΔLk를 2만큼 음수 쪽으로 옮긴다. 걸음마다 풀리거나 들어간 에너지를 보여 준다. ' +
    '사전 설정은 예제 5(5250 bp, σ = −0.060)와 문제 6(6000 bp, σ = −0.05)이다. 끌어서 모형을 돌려 볼 수 있다.',
  init: function (api) {
    var RT = 8.314e-3 * 310.15;
    var st = { n: 5250, Lk: 470, wrShow: 0, wrFrom: 0, wrTo: 0, t: 1, cut: false, last: null };
    function Lk0() { return st.n / 10.5; }
    function dLk() { return st.Lk - Lk0(); }
    function G(d) { return 1100 / st.n * d * d; }
    function wrOf(d) { return 0.7 * d; }
    // 플렉토넴: x 방향 두 팔이 Phi 만큼 서로 감긴 닫힌 곡선(Phi > 0 이면 오른손 감김 → Wr < 0)
    function plecto(L, r, Phi, N) {
      var w = Phi / (2 * L), pts = [], na = Math.round(N * 0.4), nc = Math.round(N * 0.1), k, x, a, c, s;
      for (k = 0; k < na; k++) { x = -L + 2 * L * k / na; pts.push([x, r * Math.cos(w * x), r * Math.sin(w * x)]); }
      c = Math.cos(w * L); s = Math.sin(w * L);
      for (k = 0; k < nc; k++) { a = Math.PI * k / nc; pts.push([L + r * Math.sin(a), r * Math.cos(a) * c, r * Math.cos(a) * s]); }
      for (k = 0; k < na; k++) { x = L - 2 * L * k / na; pts.push([x, -r * Math.cos(w * x), -r * Math.sin(w * x)]); }
      c = Math.cos(-w * L); s = Math.sin(-w * L);
      for (k = 0; k < nc; k++) { a = Math.PI * k / nc; pts.push([-L - r * Math.sin(a), -r * Math.cos(a) * c, -r * Math.cos(a) * s]); }
      return pts;
    }
    function shape() {
      var wr = st.wrShow, m = Math.min(Math.abs(wr), 40);
      var L = 1.7 + 0.9 * Math.min(1, st.n / 12000);
      var r = m < 0.5 ? 1.15 : Math.min(1.15, 0.8 * L / m + 0.04);   // 교차 사이 간격에 비해 가늘게 감아야 Wr ≈ −교차 수
      return plecto(L, r, -Math.PI * m * (wr < 0 ? -1 : 1), 1400);
    }
    var S = api.scene3d({
      yaw: 0.25, pitch: 0.35, dist: 12, scale: 0.19,
      aspect: function (w) { return w < 560 ? 1.55 : 0.6; },
      label: '고리 DNA 축의 플렉토넴 모형과 초나선 자유 에너지 그래프',
      draw: function (g, T, Sc) {
        var small = Sc && Sc.w < 560, Lx = 1.7 + 0.9 * Math.min(1, st.n / 12000), ox = small ? 0 : -1.5, oy = small ? 1.45 : 0, k = small ? 0.72 : Math.min(0.82, 1.7 / (Lx + 0.1));
        var P = shape().map(function (p) { return [p[0] * k + ox, p[1] * k + oy, p[2] * k]; });
        var col = dLk() < -0.5 ? T.figBlue : (dLk() > 0.5 ? T.figRed : T.figTeal);
        g.path(P, col, { width: small ? 5 : 6, closed: true });
        if (st.cut) {
          var e = P[Math.round(P.length * 0.45)];
          g.sphere(e, 0.13, T.figAmber, { outline: true });
          g.text([e[0] - 0.2, e[1] + 0.45, e[2]], '끊고 → 통과 → 이음', { size: 12, color: T.figAmber, bold: true, align: 'right' });
        }
      },
      overlay: function (ctx, T, Sc) {
        var w = Sc.w, h = Sc.h, small = w < 560;
        var x0 = small ? 14 : w * 0.6, y0 = small ? h * 0.5 : 18, gw = small ? w - 28 : w * 0.4 - 16;
        var d = dLk(), wr = wrOf(d), tw = st.Lk - wr;
        ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
        ctx.fillText('n = ' + st.n + ' bp,  Lk₀ = ' + Lk0().toFixed(1), x0, y0);
        ctx.fillText('Lk = ' + st.Lk + ' = Tw ' + tw.toFixed(1) + ' + Wr ' + fmt(wr), x0, y0 + 20);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText('ΔLk = ' + fmt(d) + ',  σ = ' + fmt3(d / Lk0()) + '  (ΔTw ' + fmt(0.3 * d) + ', Wr ' + fmt(wr) + ')', x0, y0 + 40);
        // ΔG 그래프
        var gx = x0 + 40, gy = y0 + 64, gh = small ? h * 0.5 - 170 : h - 64 - 112, gwid = gw - 48;
        var M = Math.max(10, Math.ceil(Math.abs(d) * 1.25 / 5) * 5), Gmax = 1100 / st.n * M * M;
        var X = function (v) { return gx + (v + M) / (2 * M) * gwid; }, Y = function (v) { return gy + gh - v / Gmax * gh; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gwid, gh);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var v = -M + 2 * M * i / 120; if (i) ctx.lineTo(X(v), Y(G(v))); else ctx.moveTo(X(v), Y(G(v))); }
        ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        [-M, 0, M].forEach(function (v) { ctx.fillText(String(v), X(v), gy + gh + 11); });
        ctx.fillText('ΔLk', gx + gwid / 2, gy + gh + 25);
        ctx.textAlign = 'right'; ctx.fillText('0', gx - 4, gy + gh); ctx.fillText(Gmax.toFixed(0), gx - 4, gy + 4);
        ctx.save(); ctx.translate(x0 + 6, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('ΔG / RT', 0, 0); ctx.restore();
        if (st.last) {
          ctx.fillStyle = T.figMuted; ctx.beginPath(); ctx.arc(X(st.last.from), Y(G(st.last.from)), 4, 0, 7); ctx.fill();
        }
        var pc = d < -0.5 ? T.figBlue : (d > 0.5 ? T.figRed : T.figTeal);
        ctx.fillStyle = pc; ctx.beginPath(); ctx.arc(X(d), Y(G(d)), 5.5, 0, 7); ctx.fill();
        ctx.textAlign = d > 0 ? 'right' : 'left'; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText(G(d).toFixed(1) + ' RT', X(d) + (d > 0 ? -9 : 9), Y(G(d)) - 2);
        ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
        var ly = gy + gh + 44;
        ctx.fillText('ΔG ≈ ' + G(d).toFixed(1) + ' RT = ' + (G(d) * RT).toFixed(0) + ' kJ/mol', x0, ly);
        if (st.last) {
          var dE = G(st.last.from) - G(st.last.to);
          ctx.fillStyle = dE >= 0 ? T.figGreen : T.figAmber; ctx.font = '600 12px ' + T.fontBody;
          ctx.fillText(st.last.name + ': ΔLk ' + fmt(st.last.from) + ' → ' + fmt(st.last.to), x0, ly + 20);
          if (st.last.to !== st.last.from) ctx.fillText((dE >= 0 ? '풀린 에너지 ' : '들어간 에너지 ') + Math.abs(dE).toFixed(1) + ' RT ≈ ' + Math.abs(dE * RT).toFixed(0) + ' kJ/mol', x0, ly + 38);
        }
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        var hand = d < -0.5 ? '음성 초나선: 오른손 감김 플렉토넴' : (d > 0.5 ? '양성 초나선: 왼손 감김 플렉토넴' : '거의 이완된 고리 (Wr ≈ 0)');
        ctx.fillText(hand + ' · 교차 ' + Math.round(Math.min(Math.abs(st.wrShow), 40)) + '개', small ? 14 : 14, small ? h * 0.47 : h - 14);
      },
    });
    function fmt(v) { return (v < -0.05 ? '−' : (v > 0.05 ? '+' : '')) + Math.abs(v).toFixed(1); }
    function fmt3(v) { return (v < -0.0005 ? '−' : (v > 0.0005 ? '+' : '')) + Math.abs(v).toFixed(3); }
    var rLk = api.readout('Lk  '), rD = api.readout('ΔLk  '), rG = api.readout('ΔG  ');
    var lock = false;
    var sN = api.slider({ id: 'mj-supercoil-explorer-n', label: '길이 n', min: 1050, max: 12000, step: 50, value: st.n,
      format: function (v) { return v.toFixed(0) + ' bp'; },
      onInput: function (v) { if (lock) return; var sg = dLk() / Lk0(); st.n = v; st.Lk = Math.round(Lk0() * (1 + sg)); after(null, true); } });
    var sSig = api.slider({ id: 'mj-supercoil-explorer-sigma', label: '초나선 밀도 σ', min: -0.1, max: 0.06, step: 0.001, value: -0.06,
      format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(3); },
      onInput: function (v) { if (lock) return; st.Lk = Math.round(Lk0() * (1 + v)); after(null, true); } });
    var gb = api.group();
    function step(kind) { return function () {
      var d = dLk(), from = d, to;
      if (kind === 'gyr') to = d - 2;
      else {
        var k = kind === 'I' ? 1 : 2;
        if (Math.abs(d) < 0.5 || (k === 2 && Math.abs(d) < 1)) { st.last = { name: (kind === 'I' ? 'Ⅰ형' : 'Ⅱ형') + ' — 이미 거의 이완됨', from: d, to: d }; S.redraw(); return; }
        to = d - k * Math.sign(d);
      }
      st.Lk = Math.round(st.Lk + (to - from));
      after({ name: kind === 'I' ? 'Ⅰ형 한 걸음' : (kind === 'II' ? 'Ⅱ형 한 걸음' : '자이레이스'), from: from, to: dLk() }, false);
    }; }
    api.button('Ⅰ형 (ΔLk ±1, 이완)', step('I'), { primary: true, parent: gb });
    api.button('Ⅱ형 (ΔLk ±2, 이완)', step('II'), { parent: gb });
    api.button('자이레이스 (ΔLk −2, ATP)', step('gyr'), { parent: gb });
    var gp = api.group();
    function preset(n0, sg) { return function () { var n = n0 || st.n; lock = true; sN.set(n); sSig.set(sg); lock = false; st.n = n; st.Lk = Math.round(Lk0() * (1 + sg)); st.last = null; after(null, true); }; }
    api.button('예제 5: 5250 bp, σ −0.060', preset(5250, -0.06), { parent: gp });
    api.button('문제 6: 6000 bp, σ −0.05', preset(6000, -0.05), { parent: gp });
    api.button('이완 (σ = 0)', preset(0, 0), { parent: gp });
    var loop = api.loop(function (dt) {
      st.t = Math.min(1, st.t + dt / 1.1);
      var e = st.t < 0.5 ? 2 * st.t * st.t : 1 - Math.pow(-2 * st.t + 2, 2) / 2;
      st.wrShow = st.wrFrom + (st.wrTo - st.wrFrom) * e;
      st.cut = st.t < 0.85;
      if (st.t >= 1) { st.cut = false; loop.pause(); }
      S.redraw();
    });
    loop.pause();
    function after(last, jump) {
      if (last) st.last = last;
      var wr = wrOf(dLk());
      if (jump || api.reduced || !last) { st.wrShow = wr; st.t = 1; st.cut = false; S.redraw(); }
      else { st.wrFrom = st.wrShow; st.wrTo = wr; st.t = 0; loop.play(); }
      lock = true; sSig.set(Math.max(-0.1, Math.min(0.06, dLk() / Lk0()))); lock = false;
      rLk.set(st.Lk + '  (Lk₀ = ' + Lk0().toFixed(1) + ')');
      rD.set(fmt(dLk()) + '  (σ = ' + fmt3(dLk() / Lk0()) + ')');
      rG.set(G(dLk()).toFixed(1) + ' RT ≈ ' + (G(dLk()) * RT).toFixed(0) + ' kJ/mol');
    }
    if (api.onTheme) api.onTheme(function () { S.redraw(); });
    after(null, true);
  },
});
