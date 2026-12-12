/* 양자역학 8 ⑩: 디랙 빗(크로니히–페니 극한) V = αΣδ(x − ja) 의 띠 구조.
   띠 조건 cos qa = f, E > 0: f = cos ka + β sin(ka)/(ka), k = √(2mE)/ħ;  E < 0: f = cosh κa + β sinh(κa)/(κa), κ = √(−2mE)/ħ (k → iκ).
   β = mαa/ħ², E₀ = ħ²/2m_e a² = 0.03814 eV·nm² / a². |f| ≤ 1 인 에너지가 허용 띠, 띠 경계는 이분법으로 구한다.
   왼쪽: 첫째 브릴루앙 영역의 E(q) (qa = ±arccos f)와 접은 자유 전자 포물선 E₀(qa + 2πn)². 오른쪽: f(E) 를 같은 에너지축에 옆으로 눕혀 그림. */
Sims.register('mj-dirac-comb-bands', {
  title: '디랙 빗의 띠 구조 — 띠 조건에서 띠와 띠틈까지',
  caption: '퍼텐셜 세기 β 와 격자 상수 a 를 바꾸어 보자. 오른쪽은 띠 조건의 오른쪽 변 f 를 에너지축에 옆으로 눕혀 그린 것으로, |f| ≤ 1 인 에너지(초록 띠)에만 실수 블로흐 파수 q 가 있다. 왼쪽은 같은 띠를 첫째 브릴루앙 영역(−π/a ~ π/a)의 E(q) 로 그린 것이고, 점선은 브릴루앙 영역 안으로 접은 자유 전자 포물선이다. β = 0 이면 두 그림이 겹치고, β 를 키우면 q = 0, ±π/a 에서 띠틈이 열리며 띠가 좁아진다. β 가 음수(델타 우물의 사슬)이면 E < 0 에 좁은 띠가 생긴다. 1차원, 전자 질량, 델타 함수 장벽(β > 0)·우물(β < 0)의 사슬 모형이다.',
  init: function (api) {
    var HB = 0.03814;               // ħ²/2m_e (eV·nm²)
    var st = { beta: 1.5, a: 0.3 };
    function E0() { return HB / (st.a * st.a); }
    function fE(E) {
      var e0 = E0(), b = st.beta;
      if (Math.abs(E) < 1e-12) return 1 + b;
      if (E > 0) { var z = Math.sqrt(E / e0); return Math.cos(z) + b * Math.sin(z) / z; }
      var y = Math.sqrt(-E / e0); return Math.cosh(y) + b * Math.sinh(y) / y;
    }
    function window_() {
      var e0 = E0(), top = Math.pow(3.2 * Math.PI, 2) * e0, bot = 0;
      if (st.beta < 0) {
        // 가장 낮은 허용 에너지를 찾는다
        var ymax = Math.abs(st.beta) + 4, lo = 0;
        for (var y = ymax; y > 0; y -= 0.002) { var E = -y * y * e0; if (Math.abs(fE(E)) <= 1) { lo = E; break; } }
        bot = Math.min(lo * 1.12, -0.05 * top);
      }
      return [bot, top];
    }
    function bands(Ew) {
      var N = 6000, out = [], cur = null, prevE = Ew[0], prevA = Math.abs(fE(Ew[0])) <= 1;
      function edge(e1, e2) { var a1 = Math.abs(fE(e1)) <= 1; for (var k = 0; k < 50; k++) { var m = (e1 + e2) / 2; if ((Math.abs(fE(m)) <= 1) === a1) e1 = m; else e2 = m; } return (e1 + e2) / 2; }
      if (prevA) cur = { lo: Ew[0], open: true };
      // 띠틈의 한쪽 끝은 늘 ka = nπ 이다. 그 바로 띠틈 쪽(β > 0 위, β < 0 아래)에 표본을 넣어 β 가 아주 작아도 띠틈을 놓치지 않는다.
      var Es = [];
      for (var i = 1; i <= N; i++) Es.push(Ew[0] + (Ew[1] - Ew[0]) * i / N);
      if (st.beta !== 0) for (var n = 1; n <= 4; n++) { var zn = n * Math.PI * (1 + (st.beta > 0 ? 1e-7 : -1e-7)), En = zn * zn * E0(); if (En > Ew[0] && En < Ew[1]) Es.push(En); }
      Es.sort(function (p, q) { return p - q; });
      for (i = 0; i < Es.length; i++) {
        var E = Es[i], A = Math.abs(fE(E)) <= 1;
        if (A !== prevA) {
          var ed = edge(prevE, E);
          if (A) cur = { lo: ed }; else if (cur) { cur.hi = ed; out.push(cur); cur = null; }
        }
        prevA = A; prevE = E;
      }
      if (cur) { cur.hi = Ew[1]; cur.cut = true; out.push(cur); }
      return out;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.6; }, label: '디랙 빗의 E(q) 띠 그림과 띠 조건 함수 f(E)' });
    var ctx = cv.ctx;
    var r1 = api.readout('첫째 띠 '), r2 = api.readout('첫째 띠틈 '), r3 = api.readout('둘째 띠틈 ');
    var sb = api.slider({ id: 'mj-dirac-comb-bands-beta', label: '세기 β', min: -10, max: 10, step: 0.1, value: st.beta,
      format: function (v) { return v.toFixed(1).replace('-', '−'); }, onInput: function (v) { st.beta = v; draw(); } });
    var sa = api.slider({ id: 'mj-dirac-comb-bands-a', label: '격자 상수 a', min: 0.2, max: 0.6, step: 0.01, value: st.a,
      format: function (v) { return v.toFixed(2) + ' nm'; }, onInput: function (v) { st.a = v; draw(); } });
    var g = api.group();
    api.button('β = 0 (자유 전자)', function () { sb.set(0); }, { parent: g });
    api.button('예제 12 조건 (β = 1.5, a = 0.30 nm)', function () { sb.set(1.5); sa.set(0.3); }, { parent: g });

    function lab(T, t, x, y, col, align, size) {
      ctx.fillStyle = col || T.figInk; ctx.textAlign = align || 'left';
      ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(t, x, y);
    }
    function fmt(v) { return (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−'); }
    function niceStep(span) { var s = span / 6, p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var Ew = window_(), Bs = bands(Ew), e0 = E0();
      var top = 26, bot = H - 40, L = 52;
      var Lw = narrow ? (W - L - 16) * 0.55 : (W - L - 30) * 0.58;
      var gx = L + Lw + (narrow ? 14 : 26), Rw = W - gx - 12;
      function Y(E) { return bot - (E - Ew[0]) / (Ew[1] - Ew[0]) * (bot - top); }
      function Xq(qa) { return L + (qa + Math.PI) / (2 * Math.PI) * Lw; }
      var fr = 3.2;
      function Xf(f) { return gx + (f + fr) / (2 * fr) * Rw; }
      // 허용 띠 칠하기
      ctx.fillStyle = T.figSoftGreen;
      Bs.forEach(function (b) { ctx.fillRect(L, Y(b.hi), gx + Rw - L, Y(b.lo) - Y(b.hi)); });
      // 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.strokeRect(L, top, Lw, bot - top); ctx.strokeRect(gx, top, Rw, bot - top);
      var stp = niceStep(Ew[1] - Ew[0]);
      ctx.font = '11px ' + T.fontBody;
      for (var e = Math.ceil(Ew[0] / stp) * stp; e <= Ew[1] + 1e-9; e += stp) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
        ctx.beginPath(); ctx.moveTo(L, Y(e)); ctx.lineTo(L + Lw, Y(e)); ctx.stroke(); ctx.setLineDash([]);
        lab(T, String(Math.round(e * 100) / 100).replace('-', '−'), L - 5, Y(e) + 4, T.figMuted, 'right', 11);
      }
      if (Ew[0] < 0) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(gx + Rw, Y(0)); ctx.stroke(); }
      ctx.save(); ctx.translate(14, (top + bot) / 2); ctx.rotate(-Math.PI / 2); lab(T, '에너지 E (eV)', 0, 0, T.figInk, 'center', 12); ctx.restore();
      [[-Math.PI, '−π/a'], [0, '0'], [Math.PI, 'π/a']].forEach(function (t) { lab(T, t[1], Xq(t[0]), bot + 15, T.figInk, 'center', 11); });
      lab(T, '블로흐 파수 q', L + Lw / 2, bot + 31, T.figInk, 'center', 12);
      [-1, 0, 1].forEach(function (f) { lab(T, String(f).replace('-', '−'), Xf(f), bot + 15, T.figInk, 'center', 11); });
      lab(T, 'f(E)', gx + Rw / 2, bot + 31, T.figInk, 'center', 12);
      // 접은 자유 전자 포물선
      ctx.save(); ctx.beginPath(); ctx.rect(L, top, Lw, bot - top); ctx.clip();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      for (var n = -4; n <= 4; n++) {
        ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var qa = -Math.PI + 2 * Math.PI * i / 120, E = e0 * Math.pow(qa + 2 * Math.PI * n, 2); var yy = Y(E); if (i) ctx.lineTo(Xq(qa), yy); else ctx.moveTo(Xq(qa), yy); }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // E(q) 띠
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4;
      Bs.forEach(function (b) {
        [1, -1].forEach(function (sg) {
          ctx.beginPath();
          for (var i = 0; i <= 300; i++) {
            var E = b.lo + (b.hi - b.lo) * i / 300, f = Math.max(-1, Math.min(1, fE(E))), qa = sg * Math.acos(f);
            if (i) ctx.lineTo(Xq(qa), Y(E)); else ctx.moveTo(Xq(qa), Y(E));
          }
          ctx.stroke();
        });
      });
      ctx.restore();
      // f(E) 곡선
      ctx.save(); ctx.beginPath(); ctx.rect(gx, top, Rw, bot - top); ctx.clip();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      [-1, 1].forEach(function (f) { ctx.beginPath(); ctx.moveTo(Xf(f), top); ctx.lineTo(Xf(f), bot); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.beginPath();
      for (i = 0; i <= 900; i++) { var EE = Ew[0] + (Ew[1] - Ew[0]) * i / 900, fv = Math.max(-fr * 1.5, Math.min(fr * 1.5, fE(EE))); if (i) ctx.lineTo(Xf(fv), Y(EE)); else ctx.moveTo(Xf(fv), Y(EE)); }
      ctx.stroke(); ctx.restore();
      lab(T, narrow ? 'E(q) 띠 · 자유 전자(점선)' : 'E(q) 띠 (실선)  · 접은 자유 전자 (점선)', L + 2, top - 8, T.figInk, 'left', narrow ? 10.5 : 12);
      lab(T, narrow ? 'f' : '띠 조건 f', gx + 2, top - 8, T.figInk, 'left', 12);
      // 읽기 값
      function band(i) { return Bs[i] ? fmt(Bs[i].lo) + ' ~ ' + (Bs[i].cut ? '…' : fmt(Bs[i].hi)) + ' eV' : '—'; }
      function gap(i) { return Bs[i] && Bs[i + 1] && !Bs[i].cut ? fmt(Bs[i + 1].lo - Bs[i].hi) + ' eV' : '—'; }
      r1.set(band(0) + (Bs[0] && Bs[0].cut ? '' : ' (너비 ' + fmt(Bs[0] ? Bs[0].hi - Bs[0].lo : 0) + ' eV)'));
      r2.set(gap(0)); r3.set(gap(1));
    }
    api.onResize(draw);
    draw();
  },
});
