/* 양자역학 4 조화 진동자와 연산자 방법: 결맞는 상태의 왕복(위상 공간의 불확정성 원판, 푸아송 분포), 수 상태 중첩의 출렁임과 ⟨x⟩(t) 의 고전 궤도, 질량을 키울 때의 고전 극한 */
Sims.register('mj-coherent-state', {
  title: '결맞는 상태와 중첩 상태의 시간 변화 — 고전 궤도를 따라가는 ⟨x⟩',
  caption: '① 결맞는 상태: |α| 와 처음 위상 φ₀ 을 바꾸어 보자. 포물선 퍼텐셜 속 |Ψ(ξ,t)|²(회색 채움)는 모양을 바꾸지 않고 진폭 √2|α| 로 왕복하고, 오른쪽 위상 공간에서는 반지름 1/√2 인 불확정성 원판이 원 궤도를 시계 방향으로 돈다. 아래 막대는 수 상태 분포 P(n) 으로 평균 |α|² 의 푸아송 분포이다. ② 수 상태 중첩: c₀~c₄ (t = 0 에서 실수, 자동으로 정규화)를 정하면 분포가 폭을 바꾸며 출렁이지만, 오른쪽의 ⟨ξ⟩(t)(파랑)는 같은 처음 위치·운동량에서 출발한 고전 궤도(검은 점선)와 언제나 겹친다. 주황 곡선은 폭 σ_ξ(t) 이다. ③ 질량 키우기: 진폭 A 를 그대로 두고 질량을 10배씩 늘리면 x₀ ∝ m^(−1/2) 이 줄어 원판이 궤도에 비해 점점 작아진다(σ_x/A = 1/(2|α|)). 단위는 ξ = x/x₀, ⟨p⟩x₀/ħ, 시간은 ωt. 각 상태의 시간 변화는 수 상태 성분에 e^(−i(n+½)ωt) 를 곱해 정확히 계산했다.',
  init: function (api) {
    var st = { mode: 1, amp: 2, ph: 0, c: [1, 1, 0, 0, 0], k: 0, t: 0 };
    var SQ2 = Math.SQRT2;
    function psi(n, y) {
      var p0 = Math.pow(Math.PI, -0.25) * Math.exp(-y * y / 2), p1 = SQ2 * y * p0;
      if (n === 0) return p0;
      for (var j = 1; j < n; j++) { var p2 = Math.sqrt(2 / (j + 1)) * y * p1 - Math.sqrt(j / (j + 1)) * p0; p0 = p1; p1 = p2; }
      return p1;
    }
    function lgam(z) {   // Lanczos, z > 0
      var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      z -= 1; var x = c[0]; for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
      var t = z + g + 0.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
    }
    function sub(n) { return String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }); }
    function fmt(x, d) { return (Math.abs(x) < 5e-13 ? 0 : x).toFixed(d == null ? 2 : d).replace('-', '−'); }
    function sci(x) {
      if (x === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e <= 3) return fmt(x, x >= 100 ? 0 : 2);
      var m = x / Math.pow(10, e); return m.toFixed(2) + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; });
    }
    function normC() { var s = 0; st.c.forEach(function (v) { s += v * v; }); s = Math.sqrt(s) || 1; return st.c.map(function (v) { return v / s; }); }
    function alphaAbs() { return st.mode === 3 ? 2 * Math.pow(10, st.k / 2) : st.amp; }
    // ⟨a⟩, ⟨a²⟩, ⟨N⟩ (시각 t)
    function moments(t) {
      if (st.mode !== 2) {
        var A = alphaAbs(), ph = st.mode === 1 ? st.ph : 0, re = A * Math.cos(ph - t), im = A * Math.sin(ph - t);
        return { ar: re, ai: im, a2r: re * re - im * im, N: A * A };
      }
      var c = normC(), ar = 0, ai = 0, a2r = 0, N = 0, n;
      for (n = 0; n < 5; n++) N += n * c[n] * c[n];
      for (n = 0; n < 4; n++) { var v = c[n] * c[n + 1] * Math.sqrt(n + 1); ar += v * Math.cos(t); ai -= v * Math.sin(t); }
      for (n = 0; n < 3; n++) a2r += c[n] * c[n + 2] * Math.sqrt((n + 1) * (n + 2)) * Math.cos(2 * t);
      return { ar: ar, ai: ai, a2r: a2r, N: N };
    }
    function stats(t) {
      var m = moments(t), xm = SQ2 * m.ar, pm = SQ2 * m.ai;
      var x2 = 0.5 * (2 * m.a2r + 2 * m.N + 1), p2 = 0.5 * (-2 * m.a2r + 2 * m.N + 1);
      return { x: xm, p: pm, sx: Math.sqrt(Math.max(x2 - xm * xm, 0)), sp: Math.sqrt(Math.max(p2 - pm * pm, 0)) };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '퍼텐셜 속 확률 밀도, 위상 공간 또는 시간 그래프, 수 상태 분포' });
    var ctx = cv.ctx;
    var rA = api.readout('⟨n⟩ '), rX = api.readout('⟨ξ⟩ '), rS = api.readout('σ_ξ '), rU = api.readout('σ_xσ_p '), rT = api.readout('ωt ');

    var gM = api.group();
    var mBtns = [['① 결맞는 상태', 1], ['② 수 상태 중첩', 2], ['③ 질량 키우기', 3]].map(function (d) {
      return api.button(d[0], function () { setMode(d[1]); }, { toggle: true, pressed: d[1] === 1, parent: gM });
    });
    var sAmp = api.slider({ id: 'mj-coherent-state-amp', label: '|α|', min: 0, max: 4, step: 0.05, value: st.amp, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.amp = v; draw(); } });
    var sPh = api.slider({ id: 'mj-coherent-state-ph', label: '처음 위상 φ₀', min: 0, max: 360, step: 5, value: 0, format: function (v) { return v + '°'; }, onInput: function (v) { st.ph = v * Math.PI / 180; st.t = 0; draw(); } });
    var sC = [0, 1, 2, 3, 4].map(function (n) {
      return api.slider({ id: 'mj-coherent-state-c' + n, label: 'c' + sub(n) + ' (정규화 전)', min: 0, max: 1, step: 0.05, value: st.c[n], format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.c[n] = v; if (st.c.every(function (q) { return q === 0; })) st.c[0] = 0.05; draw(); } });
    });
    var sK = api.slider({ id: 'mj-coherent-state-mass', label: '질량 m/m₀ = 10^', min: 0, max: 8, step: 1, value: 0, format: function (v) { return String(v); }, onInput: function (v) { st.k = v; draw(); } });
    var gP = api.group();
    var preset1 = api.button('예제 6 (α = 2)', function () { sAmp.set(2); sPh.set(0); st.t = 0; draw(); }, { parent: gP });
    var preset2 = api.button('예제 5 (|0⟩+|1⟩)/√2', function () { [1, 1, 0, 0, 0].forEach(function (v, n) { sC[n].set(v); }); st.t = 0; draw(); }, { parent: gP });
    var preset3 = api.button('(|0⟩+|2⟩)/√2', function () { [1, 0, 1, 0, 0].forEach(function (v, n) { sC[n].set(v); }); st.t = 0; draw(); }, { parent: gP });
    var gT = api.group();
    var playBtn = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); } else { loop.play(); } syncPlay(); }, { primary: true, parent: gT });
    api.button('한 걸음 (ωt + π/8)', function () { st.t += Math.PI / 8; draw(); }, { parent: gT });
    api.button('ωt = 0 으로', function () { st.t = 0; draw(); }, { parent: gT });
    function show(s, on) { s.input.parentNode.style.display = on ? '' : 'none'; }
    function setMode(m) {
      st.mode = m; st.t = 0;
      mBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i + 1 === m ? 'true' : 'false'); });
      show(sAmp, m === 1); show(sPh, m === 1); sC.forEach(function (s) { show(s, m === 2); }); show(sK, m === 3);
      preset1.style.display = m === 1 ? '' : 'none'; preset2.style.display = m === 2 ? '' : 'none'; preset3.style.display = m === 2 ? '' : 'none';
      draw();
    }
    function syncPlay() { playBtn.textContent = loop.wanted ? '멈춤' : '재생'; }

    function txt(s, x, y, col, size, align, bold) {
      ctx.fillStyle = col; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y);
    }
    function frame(P, T) { ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, t = st.t;
      ctx.clearRect(0, 0, w, h);
      var Pp, Pq, Pb;   // 퍼텐셜, 위상 공간(또는 시간 그래프), 막대
      if (narrow) {
        Pp = { x: 34, y: 18, w: w - 44, h: h * 0.30 };
        Pq = { x: 34, y: Pp.y + Pp.h + 34, w: w - 44, h: h * 0.34 };
        Pb = { x: 34, y: Pq.y + Pq.h + 34, w: w - 44, h: h - (Pq.y + Pq.h + 34) - 26 };
      } else {
        Pp = { x: 40, y: 18, w: w * 0.58 - 50, h: h * 0.58 };
        Pq = { x: w * 0.58 + 30, y: 18, w: w * 0.42 - 44, h: h * 0.58 };
        Pb = { x: 40, y: Pp.y + Pp.h + 40, w: w - 54, h: h - (Pp.y + Pp.h + 40) - 26 };
      }
      if (st.mode === 2) Pq.w = Pq.w; else { var s = Math.min(Pq.w, Pq.h); Pq.x += (Pq.w - s) / 2; Pq.w = Pq.h = s; }
      var S = stats(t), A = alphaAbs();
      // ── 퍼텐셜과 |Ψ|²
      frame(Pp, T);
      var scaleA = st.mode === 3, R, unit;
      if (scaleA) { R = 1.6; unit = SQ2 * A; } else { R = st.mode === 1 ? Math.max(5, SQ2 * A + 3) : 6; unit = 1; }
      var sx = function (u) { return Pp.x + (u + R) / (2 * R) * Pp.w; };
      var NS = 360, i, u, xs = [], ys = [], ymax = 0;
      var c = normC();
      var us = [];
      for (i = 0; i <= NS; i++) us.push(-R + 2 * R * i / NS);
      if (st.mode !== 2) {   // 좁은 묶음도 놓치지 않게 중심 둘레를 잘게
        var su0 = 1 / SQ2 / unit, uc = S.x / unit;
        for (i = 0; i <= 120; i++) { var uu = uc + su0 * (-6 + 12 * i / 120); if (uu > -R && uu < R) us.push(uu); }
        us.sort(function (p, q) { return p - q; });
      }
      NS = us.length - 1;
      for (i = 0; i <= NS; i++) {
        u = us[i]; var xi = u * unit, r;
        if (st.mode === 2) {
          var re = 0, im = 0;
          for (var n = 0; n < 5; n++) { if (!c[n]) continue; var pv = c[n] * psi(n, xi); re += pv * Math.cos(n * t); im -= pv * Math.sin(n * t); }
          r = re * re + im * im;
        } else r = Math.exp(-(xi - S.x) * (xi - S.x)) / Math.sqrt(Math.PI) * unit;   // 단위 A 로 그릴 때는 밀도에 A 를 곱한다
        xs.push(u); ys.push(r); if (r > ymax) ymax = r;
      }
      var top = scaleA ? Math.max(ymax, 1e-9) * 1.15 : 0.8;
      var sy = function (v) { return Pp.y + Pp.h - v / top * (Pp.h - 4); };
      // 포물선(모식, 눈금 생략)
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.beginPath();
      for (i = 0; i <= 120; i++) { u = -R + 2 * R * i / 120; var vv = u * u / (R * R) * top; if (i) ctx.lineTo(sx(u), sy(vv)); else ctx.moveTo(sx(u), sy(vv)); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(sx(-R), sy(0));
      for (i = 0; i <= NS; i++) ctx.lineTo(sx(xs[i]), sy(ys[i]));
      ctx.lineTo(sx(R), sy(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath();
      for (i = 0; i <= NS; i++) { if (i) ctx.lineTo(sx(xs[i]), sy(ys[i])); else ctx.moveTo(sx(xs[i]), sy(ys[i])); }
      ctx.stroke();
      var xc = S.x / unit;
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(sx(xc), sy(0), 5, 0, 7); ctx.fill();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var stp = scaleA ? 0.5 : (R > 7 ? 2 : 1);
      for (var tk = -Math.floor(R / stp) * stp; tk <= R + 1e-9; tk += stp) ctx.fillText(fmt(tk, scaleA ? 1 : 0), sx(tk), Pp.y + Pp.h + 13);
      txt(scaleA ? 'x / A (진폭 단위)' : 'ξ = x/x₀', Pp.x + Pp.w - 2, Pp.y + Pp.h + 27, T.figInk, 12, 'right');
      txt('|Ψ(ξ,t)|²' + (scaleA ? ' (세로 크기 맞춤)' : ''), Pp.x + 6, Pp.y + 15, T.figInk, 12, 'left', true);
      txt('점선: 퍼텐셜 (눈금 생략)', Pp.x + 6, Pp.y + 30, T.figMuted, 11);
      txt('● 중심 ⟨ξ⟩', Pp.x + Pp.w - 6, Pp.y + 15, T.figBlue, 11, 'right');

      // ── 위상 공간 / 시간 그래프
      frame(Pq, T);
      if (st.mode !== 2) {
        var Rq = scaleA ? 1.4 : Math.max(3, SQ2 * A + 1.4), su = scaleA ? 1 / (SQ2 * A) : 1;
        var qx = function (v) { return Pq.x + (v * su + Rq) / (2 * Rq) * Pq.w; }, qy = function (v) { return Pq.y + Pq.h - (v * su + Rq) / (2 * Rq) * Pq.h; };
        ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(Pq.x, qy(0)); ctx.lineTo(Pq.x + Pq.w, qy(0)); ctx.moveTo(qx(0), Pq.y); ctx.lineTo(qx(0), Pq.y + Pq.h); ctx.stroke();
        var ro = SQ2 * A, pxR = ro * su / (2 * Rq) * Pq.w;
        ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(qx(0), qy(0), pxR, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        // 시계 방향 표시
        if (pxR > 20) {
          var a0 = Math.PI / 4; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(qx(0), qy(0), pxR + 9, -a0 - 0.5, -a0 + 0.1); ctx.stroke();
          var ex = qx(0) + (pxR + 9) * Math.cos(-a0 + 0.1), ey = qy(0) + (pxR + 9) * Math.sin(-a0 + 0.1);
          ctx.fillStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(ex - 4, ey - 6); ctx.lineTo(ex + 6, ey + 1); ctx.lineTo(ex - 6, ey + 4); ctx.closePath(); ctx.fill();
        }
        var rd = Math.max(1 / SQ2 * su / (2 * Rq) * Pq.w, 1.2);
        ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(qx(S.x), qy(S.p), rd, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(qx(S.x), qy(S.p), 2.2, 0, 7); ctx.fill();
        txt('위상 공간', Pq.x + 6, Pq.y + 15, T.figInk, 12, 'left', true);
        txt(scaleA ? '가로 ⟨x⟩/A, 세로 ⟨p⟩/(mωA)' : '가로 ⟨ξ⟩, 세로 ⟨p⟩x₀/ħ', Pq.x + 6, Pq.y + Pq.h - 6, T.figMuted, 11);
        txt('원판 반지름: ' + (scaleA ? 'σ_x/A = ' + sci(1 / (2 * A)) : '1/√2'), narrow ? Pq.x + Pq.w / 2 : Pq.x + Pq.w - 6, narrow ? Pq.y + Pq.h + 16 : Pq.y + 15, T.figBlue, 11, narrow ? 'center' : 'right');
      } else {
        // ⟨ξ⟩(t), 고전 궤도, σ_ξ(t) — 한 주기
        var S0 = stats(0), Ymax = 0, k, tt, NT = 200, qs = [];
        for (k = 0; k <= NT; k++) { tt = 2 * Math.PI * k / NT; var sk = stats(tt); qs.push(sk); Ymax = Math.max(Ymax, Math.abs(sk.x), sk.sx); }
        Ymax = Math.max(1.2, Ymax) * 1.4;   // 위쪽 이름표 자리를 비운다
        var gx = function (v) { return Pq.x + v / (2 * Math.PI) * Pq.w; }, gy = function (v) { return Pq.y + Pq.h / 2 - v / Ymax * (Pq.h / 2 - 8); };
        ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(Pq.x, gy(0)); ctx.lineTo(Pq.x + Pq.w, gy(0)); ctx.stroke();
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.beginPath();
        for (k = 0; k <= NT; k++) { if (k) ctx.lineTo(gx(2 * Math.PI * k / NT), gy(qs[k].sx)); else ctx.moveTo(gx(0), gy(qs[0].sx)); }
        ctx.stroke();
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 3.2; ctx.beginPath();
        for (k = 0; k <= NT; k++) { if (k) ctx.lineTo(gx(2 * Math.PI * k / NT), gy(qs[k].x)); else ctx.moveTo(gx(0), gy(qs[0].x)); }
        ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
        for (k = 0; k <= NT; k++) { tt = 2 * Math.PI * k / NT; var xcl = S0.x * Math.cos(tt) + S0.p * Math.sin(tt); if (k) ctx.lineTo(gx(tt), gy(xcl)); else ctx.moveTo(gx(tt), gy(xcl)); }
        ctx.stroke(); ctx.setLineDash([]);
        var tm = ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(gx(tm), Pq.y); ctx.lineTo(gx(tm), Pq.y + Pq.h); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ['0', 'π/2', 'π', '3π/2', '2π'].forEach(function (l, j) { ctx.fillText(l, gx(j * Math.PI / 2), Pq.y + Pq.h + 13); });
        txt('ωt', Pq.x + Pq.w - 2, Pq.y + Pq.h + 27, T.figInk, 12, 'right');
        txt('⟨ξ⟩(t)', Pq.x + 6, Pq.y + 15, T.figBlue, 12, 'left', true);
        txt('고전 궤도 (점선)', Pq.x + 60, Pq.y + 15, T.figInk, 11);
        txt('σ_ξ(t)', Pq.x + 6, Pq.y + 30, T.figAmber, 12, 'left', true);
      }

      // ── 수 상태 분포
      frame(Pb, T);
      var mean, sd, nlo, nhi, Pn = function () { return 0; };
      if (st.mode === 2) { nlo = 0; nhi = 6; Pn = function (n) { return n < 5 ? c[n] * c[n] : 0; }; mean = moments(0).N; }
      else {
        mean = A * A; sd = A;
        nlo = Math.max(0, Math.floor(mean - 4.5 * sd - 1)); nhi = Math.max(nlo + 10, Math.ceil(mean + 4.5 * sd + 1));
        Pn = function (n) { return mean === 0 ? (n === 0 ? 1 : 0) : Math.exp(-mean + n * Math.log(mean) - lgam(n + 1)); };
      }
      var pmax = 0, nn; for (nn = nlo; nn <= nhi; nn++) pmax = Math.max(pmax, Pn(nn));
      pmax *= 1.15;
      var bx = function (v) { return Pb.x + 6 + (v - nlo + 0.5) / (nhi - nlo + 1) * (Pb.w - 12); }, byy = function (v) { return Pb.y + Pb.h - v / pmax * (Pb.h - (narrow ? 36 : 22)); };
      var nb = nhi - nlo + 1, bwid = (Pb.w - 12) / nb;
      if (nb <= 70) {
        ctx.fillStyle = T.figBlue;
        for (nn = nlo; nn <= nhi; nn++) { var pv2 = Pn(nn); ctx.fillRect(bx(nn) - bwid * 0.38, byy(pv2), bwid * 0.76, Pb.y + Pb.h - byy(pv2)); }
      } else {
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
        for (i = 0; i <= 240; i++) { var nv = Math.round(nlo + (nhi - nlo) * i / 240); if (i) ctx.lineTo(bx(nv), byy(Pn(nv))); else ctx.moveTo(bx(nv), byy(Pn(nv))); }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx(mean), Pb.y + 18); ctx.lineTo(bx(mean), Pb.y + Pb.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var lstep = Math.max(1, Math.ceil(nb / 12)); if (lstep > 1) { var p10 = Math.pow(10, Math.floor(Math.log10(lstep))); lstep = Math.ceil(lstep / p10) * p10; }
      if (nb > 70) { [Math.round(mean - 3 * sd), Math.round(mean), Math.round(mean + 3 * sd)].forEach(function (v, j) { ctx.fillText(j === 1 ? sci(v) : (j ? '+3σₙ' : '−3σₙ'), bx(v), Pb.y + Pb.h + 13); }); }
      else for (nn = Math.ceil(nlo / lstep) * lstep; nn <= nhi; nn += lstep) ctx.fillText(String(nn), bx(nn), Pb.y + Pb.h + 13);
      txt('수 상태 분포 P(n) = |⟨n|Ψ⟩|²' + (st.mode === 2 ? '' : ' — 푸아송'), Pb.x + 6, Pb.y + 14, T.figInk, 12, 'left', true);
      txt('빨간 점선: 평균 ⟨n⟩ = ' + sci(mean), narrow ? Pb.x + 6 : Pb.x + Pb.w - 6, narrow ? Pb.y + 29 : Pb.y + 14, T.figRed, 11, narrow ? 'left' : 'right');

      rA.set(sci(mean) + (st.mode !== 2 ? ' (= |α|²)' : ''));
      rX.set(st.mode === 3 ? fmt(S.x / (SQ2 * A)) + 'A' : fmt(S.x));
      rS.set(fmt(S.sx, 3));
      rU.set(fmt(S.sx * S.sp, 3) + ' ħ');
      rT.set(fmt(((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / Math.PI, 2) + 'π');
    }
    var loop = api.loop(function (dt) { st.t += dt * 1.2; draw(); });
    if (api.reduced) loop.pause();
    setMode(1);
    syncPlay();
    api.onResize(draw);
  },
});
