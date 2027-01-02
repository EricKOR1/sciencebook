/* 열·통계물리학 6 보스 기체와 복사: 보스–아인슈타인 응축 탐색기 — 바닥 상태 N₀ 를 따로 떼어 보기(균일 상자 / 조화 덫) */
Sims.register('mj-bose-condensation', {
  title: '보스–아인슈타인 응축 탐색기: 바닥 상태가 따로 차오른다',
  caption: '균일 상자와 조화 덫을 골라 온도 T/T_c 를 내려 보자. 왼쪽 준위 사다리는 바닥 상태와 들뜬 준위 몇 개의 상태 하나당 채움수(막대, 로그 눈금)와 화학 퍼텐셜 μ(빨간 선)를 보인다. 세로축은 첫 들뜬 준위 간격 ε₁ 을 단위로 하며 0 위는 선형, 0 아래는 로그 눈금이어서, 온도를 내리면 μ 가 아래에서 올라와 T_c 아래에서 바닥 준위 바로 밑(μ ≈ −k_BT/N₀)에 붙는다. 오른쪽 위는 N₀/N 과 μ/k_BT_c 곡선 위의 현재 점, 오른쪽 아래는 g(ε)n̄(ε) 곡선 아래 넓이(들뜬 입자 N_ex/N)와 따로 세운 N₀ 막대이며, 점선은 들뜬 상태가 담을 수 있는 상한 N(T/T_c)^p (균일 p = 3/2, 덫 p = 3)이다. 덫에서는 비행 시간 뒤 구름의 단면(가우스 + 가운데 봉우리, 개략)도 함께 보인다. 상호작용이 없는 스핀 0 보손(루비듐-87 질량)이고, 상자는 주기 경계 조건, 들뜬 상태는 연속 상태 밀도로 세며 N₀ 는 유한한 N 에서 N = N₀ + N_ex 를 풀어 구한다.',
  init: function (api) {
    var Z32 = 2.612375348685488, Z3 = 1.2020569031595942;
    var hbar = 1.054571817e-34, kB = 1.380649e-23, m = 86.909 * 1.66053907e-27;
    var st = { trap: false, lN: 5, t: 1.5, ln: Math.log10(2.8e19), f: 100 };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.95 : 0.62; }, label: '준위 사다리와 채움수, 응축 분율과 화학 퍼텐셜 곡선, 들뜬 입자 넓이와 바닥 상태 막대' });
    var ctx = cv.ctx;
    var rTc = api.readout('T_c · 지금 T');
    var rN = api.readout('N₀/N · N_ex/N');
    var rM = api.readout('μ/k_BT_c · 첫 들뜬 상태의 채움수');
    var gM = api.group();
    var bBox = api.button('균일 상자', function () { setMode(false); }, { toggle: true, pressed: true, parent: gM });
    var bTrap = api.button('조화 덫', function () { setMode(true); }, { toggle: true, pressed: false, parent: gM });
    api.button('예제 13 조건 (덫, N = 10⁶, 100 Hz, 300 nK)', function () { setMode(true); sN.set(6); sF.set(100); var Tc = tc(); sT.set(300e-9 / Tc); }, { parent: gM });
    var sN = api.slider({ id: 'mj-bose-condensation-n', label: '원자 수 N', min: 3, max: 7, step: 0.01, value: st.lN,
      format: function (v) { var n = Math.pow(10, v); return n.toExponential(1).replace('e+', '×10^'); }, onInput: function (v) { st.lN = v; draw(); } });
    var sD = api.slider({ id: 'mj-bose-condensation-dens', label: '수 밀도 n (상자)', min: 18, max: 21, step: 0.01, value: st.ln,
      format: function (v) { return Math.pow(10, v).toExponential(1).replace('e+', '×10^') + ' m⁻³'; }, onInput: function (v) { st.ln = v; draw(); } });
    var sF = api.slider({ id: 'mj-bose-condensation-f', label: '덫 진동수 ω/2π', min: 10, max: 1000, step: 1, value: st.f,
      format: function (v) { return v + ' Hz'; }, onInput: function (v) { st.f = v; draw(); } });
    var sT = api.slider({ id: 'mj-bose-condensation-t', label: '온도 T/T_c', min: 0.1, max: 3, step: 0.001, value: st.t,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.t = v; draw(); } });
    function setMode(tr) { st.trap = tr; bBox.setAttribute('aria-pressed', tr ? 'false' : 'true'); bTrap.setAttribute('aria-pressed', tr ? 'true' : 'false'); sD.input.disabled = tr; sF.input.disabled = !tr; draw(); }
    sF.input.disabled = true;
    function tc() {
      var N = Math.pow(10, st.lN);
      if (st.trap) return hbar * 2 * Math.PI * st.f / kB * Math.pow(N / Z3, 1 / 3);
      return 2 * Math.PI * hbar * hbar / (m * kB) * Math.pow(Math.pow(10, st.ln) / Z32, 2 / 3);
    }
    // 보스 함수 g_s(e^(−a)), a ≥ 0
    function gser(s, z) { var sum = 0, zk = 1; for (var k = 1; k < 400; k++) { zk *= z; var t = zk / Math.pow(k, s); sum += t; if (t < 1e-15) break; } return sum; }
    function g32(a) { if (a > 0.5) return gser(1.5, Math.exp(-a)); return -3.5449077018 * Math.sqrt(a) + Z32 + 1.4603545088 * a - 0.2078862250 * a * a / 2 + 0.0254852019 * a * a * a / 6 + 0.0085169 * a * a * a * a / 24; }
    function g3(a) { if (a > 1) return gser(3, Math.exp(-a)); if (a === 0) return Z3; return Z3 - 1.6449340668 * a + a * a / 2 * (1.5 - Math.log(a)) + a * a * a / 12 - a * a * a * a / 288; }
    function gs(a) { return st.trap ? g3(a) : g32(a); }
    var p = function () { return st.trap ? 3 : 1.5; }, Zs = function () { return st.trap ? Z3 : Z32; };
    // N = N0(a) + N t^p g_s(a)/ζ(s) 를 a = −μ/k_BT 에 대해 푼다
    function solve(t, N) {
      var cap = N * Math.pow(t, p()) / Zs();
      var f = function (la) { var a = Math.pow(10, la); return 1 / Math.expm1(a) + cap * gs(a) - N; };
      var lo = -14, hi = 2.5;
      for (var i = 0; i < 80; i++) { var mid = (lo + hi) / 2; if (f(mid) > 0) lo = mid; else hi = mid; }
      var a = Math.pow(10, (lo + hi) / 2), N0 = 1 / Math.expm1(a);
      return { a: a, N0: N0, Nex: N - N0, mu: -a * t };
    }
    function eps1() { var N = Math.pow(10, st.lN); return st.trap ? Math.pow(Z3 / N, 1 / 3) : Math.PI * Math.pow(Z32 / N, 2 / 3); } // ε₁/k_BT_c
    var LEV = function () { return st.trap ? [[0, 1], [1, 3], [2, 6], [3, 10], [4, 15]] : [[0, 1], [1, 6], [2, 12], [3, 8], [4, 6]]; };
    function frame(Tk, P, title) { ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.setLineDash([]); ctx.strokeRect(P.x, P.y, P.w, P.h); ctx.fillStyle = Tk.figInk; ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, P.x, P.y - 6); }
    function line(pts, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); pts.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.setLineDash([]); }
    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, nar = w < 640;
      ctx.clearRect(0, 0, w, h);
      var N = Math.pow(10, st.lN), t = st.t, S = solve(t, N), e1 = eps1(), Tc = tc();
      var P1, P2, P3;
      if (nar) { var ph = (h - 120) / 3; P1 = { x: 52, y: 20, w: w - 64, h: ph }; P2 = { x: 52, y: P1.y + ph + 46, w: w - 64, h: ph * 0.95 }; P3 = { x: 16, y: P2.y + ph + 40, w: w - 28, h: ph * 0.9 }; }
      else { var lw = w * 0.36; P1 = { x: 56, y: 22, w: lw - 66, h: h - 50 }; P2 = { x: lw + 40, y: 22, w: w - lw - 52, h: h * 0.42 }; P3 = { x: lw + 10, y: h * 0.42 + 66, w: w - lw - 22, h: h * 0.58 - 92 }; }
      // ── 준위 사다리 (대칭 로그 세로축, 단위 ε₁)
      frame(Tk, P1, '준위와 상태당 채움수 (세로 ε/ε₁)');
      var Ymax = Math.log10(1 + 5), Ymin = -Math.log10(1 + 1e5);
      var yz = P1.y + 8 + (P1.h - 16) * 0.42, EY = function (E) { if (E >= 0) return yz - Math.min(E, 4.6) / 4.6 * (yz - P1.y - 8); return yz + Math.log10(1 - E) / 5 * (P1.y + P1.h - 8 - yz); };
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1;
      [4, 3, 2, 1, 0, -10, -100, -1000, -1e4, -1e5].forEach(function (E) { var y = EY(E); ctx.beginPath(); ctx.moveTo(P1.x, y); ctx.lineTo(P1.x + P1.w, y); ctx.stroke(); ctx.fillText(E <= -1000 ? '−1e' + Math.round(Math.log10(-E)) : String(E).replace('-', '−'), P1.x - 4, y + 4); });
      var bx0 = P1.x + 34, bwm = P1.w - 44, lmax = Math.log10(N) + 0.3, lmin = -2;
      var BW = function (n) { return n <= 0.01 ? 0 : (Math.log10(n) - lmin) / (lmax - lmin) * bwm; };
      LEV().forEach(function (L) {
        var E = L[0] * (st.trap ? 1 : 1), y = EY(st.trap ? L[0] : L[0]);
        // 상자: 준위 ε = (n²) ε₁, n² = 0,1,2,3,4 (주기 경계) / 덫: ε = n ħω
        var x = L[0] * e1 / t, n = L[0] === 0 ? S.N0 : 1 / Math.expm1(S.a + x);
        ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P1.x + 4, y); ctx.lineTo(bx0 - 4, y); ctx.stroke();
        ctx.fillStyle = L[0] === 0 ? Tk.figViolet : Tk.figSoftBlue; ctx.fillRect(bx0, y - 5, BW(n), 10);
        if (L[0] !== 0) { ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 1; ctx.strokeRect(bx0, y - 5, BW(n), 10); }
        ctx.fillStyle = Tk.figInk; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left';
        var lab = (n >= 1e4 ? n.toExponential(1) : n >= 10 ? n.toFixed(0) : n.toFixed(2)) + (L[0] === 0 ? ' = N₀' : ' (×' + L[1] + ')');
        var lx = bx0 + BW(n) + 4, over = lx > P1.x + P1.w - 74; ctx.fillText(lab, over ? bx0 + 2 : lx, over ? y + 17 : y + 4);
      });
      var muE = -S.a * t / e1; // μ/ε₁
      var ym = EY(Math.max(muE, -1e5));
      ctx.strokeStyle = Tk.figRed; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(P1.x, ym); ctx.lineTo(P1.x + P1.w, ym); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = Tk.figRed; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right';
      ctx.fillText('μ = ' + (Math.abs(muE) < 0.01 ? muE.toExponential(1) : muE.toPrecision(3)) + ' ε₁' + (muE < -1e5 ? ' (화면 아래)' : ''), P1.x + P1.w - 4, ym + (muE > -1 ? 31 : 15));
      ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + Tk.fontBody;
      ctx.fillText('세로: 0 위 선형, 0 아래 로그 눈금', P1.x + 4, P1.y + P1.h - 20);
      ctx.fillText('막대 길이: 채움수(로그). ε₁ = ' + (e1 < 0.01 ? e1.toExponential(2) : e1.toFixed(3)) + ' k_BT_c', P1.x + 4, P1.y + P1.h - 6);
      // ── 곡선
      frame(Tk, P2, 'N₀/N (보라)과 μ/k_BT_c (빨강) 대 T/T_c');
      var X = function (v) { return P2.x + v / 3 * P2.w; }, Yf = function (v) { return P2.y + P2.h - (v + 1) / 2.1 * P2.h; };
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = Tk.rule;
      [-1, -0.5, 0, 0.5, 1].forEach(function (v) { var y = Yf(v); ctx.beginPath(); ctx.moveTo(P2.x, y); ctx.lineTo(P2.x + P2.w, y); ctx.stroke(); ctx.fillText(String(v).replace('-', '−'), P2.x - 4, y + 4); });
      ctx.textAlign = 'center'; [0, 1, 2, 3].forEach(function (v) { ctx.fillText(String(v), X(v), P2.y + P2.h + 13); });
      var cN = [], cM = [], cT = [];
      for (var i = 1; i <= 150; i++) { var tt = 0.02 * i, s2 = solve(tt, N); cN.push([X(tt), Yf(s2.N0 / N)]); if (s2.mu >= -1) cM.push([X(tt), Yf(s2.mu)]); cT.push([X(tt), Yf(tt < 1 ? 1 - Math.pow(tt, p()) : 0)]); }
      line(cT, Tk.figMuted, 1.2, [2, 3]); line(cN, Tk.figViolet, 2.4); line(cM, Tk.figRed, 2.2);
      line([[X(1), P2.y], [X(1), P2.y + P2.h]], Tk.figInk, 1, [3, 3]);
      line([[X(t), P2.y], [X(t), P2.y + P2.h]], Tk.figInk, 1.5);
      ctx.fillStyle = Tk.figViolet; ctx.beginPath(); ctx.arc(X(t), Yf(S.N0 / N), 5, 0, 7); ctx.fill();
      if (S.mu >= -1) { ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(X(t), Yf(S.mu), 5, 0, 7); ctx.fill(); }
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'right';
      ctx.fillText('가는 점선: 1 − (T/T_c)' + (st.trap ? '³' : '³ᐟ²') + ' (N → ∞)', P2.x + P2.w - 4, P2.y + 14);
      // ── 넓이와 막대
      frame(Tk, P3, 'g(ε)n̄(ε): 넓이 = N_ex/N, 막대 = N₀/N');
      var sp = st.trap ? 0.42 : 0.62, A = { x: P3.x + 34, y: P3.y + 8, w: P3.w * sp - 40, h: P3.h - 36 };
      var Em = 5 * Math.max(1, Math.ceil(t - 1e-9)), EX = function (e) { return A.x + e / Em * A.w; };
      var dens = function (e) { var x = e / t; var nb = 1 / Math.expm1(S.a + x); return (st.trap ? e * e / (2 * Z3) : Math.sqrt(e) / (0.886226925 * Z32)) * nb; };
      var ymax = 0; for (i = 1; i <= 100; i++) ymax = Math.max(ymax, dens(Em * i / 100)); ymax = Math.max(ymax * 1.1, 0.4);
      var EYd = function (v) { return A.y + A.h - Math.min(v / ymax, 1) * A.h; };
      var pts = [[EX(0), EYd(0)]]; for (i = 1; i <= 120; i++) { var e = Em * i / 120; pts.push([EX(e), EYd(dens(e))]); } pts.push([EX(Em), EYd(0)]);
      ctx.fillStyle = Tk.figSoftTeal; ctx.beginPath(); pts.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill();
      line(pts.slice(1, -1), Tk.figTeal, 2);
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontMono; ctx.textAlign = 'center'; [0, 1, 2, 3, 4, 5].forEach(function (v) { ctx.fillText(String(v * Em / 5), EX(v * Em / 5), A.y + A.h + 13); });
      ctx.fillStyle = Tk.figInk; ctx.font = '11px ' + Tk.fontBody; ctx.fillText('ε/k_BT_c', A.x + A.w / 2, A.y + A.h + 27);
      // 쌓은 막대
      var bxx = A.x + A.w + 26, bww = 26, BY = function (v) { return A.y + A.h - v * A.h; };
      ctx.fillStyle = Tk.figSoftTeal; ctx.fillRect(bxx, BY(S.Nex / N), bww, A.h * S.Nex / N);
      ctx.fillStyle = Tk.figViolet; ctx.fillRect(bxx, BY(1), bww, A.h * S.N0 / N);
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1; ctx.strokeRect(bxx, A.y, bww, A.h);
      var capv = Math.pow(t, p());
      if (capv <= 1) line([[bxx - 6, BY(capv)], [bxx + bww + 6, BY(capv)]], Tk.figRed, 2, [4, 3]);
      ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = Tk.figViolet; ctx.fillText('N₀', bxx + bww + 4, A.y + 10);
      ctx.fillStyle = Tk.figTeal; ctx.fillText('N_ex', bxx + bww + 4, A.y + A.h - 2);
      ctx.fillStyle = Tk.figRed; ctx.fillText(capv <= 1 ? '상한' : '상한 > N', bxx + bww + 4, capv <= 1 ? BY(capv) + 4 : A.y + A.h / 2);
      if (st.trap) {
        var Q = { x: bxx + bww + 60, y: A.y, w: P3.x + P3.w - (bxx + bww + 66), h: A.h };
        if (Q.w > 60) {
          ctx.fillStyle = Tk.figInk; ctx.font = '600 11px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText('비행 시간 뒤 단면 (개략)', Q.x, Q.y + 10);
          var f0 = S.N0 / N, sg = 0.45 * Math.sqrt(Math.min(t, 3)), r = 0.12, prof = [], mx = 0, vals = [];
          for (i = 0; i <= 160; i++) { var u = -1.6 + 3.2 * i / 160, v = (1 - f0) * Math.exp(-u * u / (2 * sg * sg)) / (sg * 2.5066) + f0 * Math.max(0, 1 - u * u / (r * r)) * 3 / (4 * r); vals.push(v); mx = Math.max(mx, v); }
          vals.forEach(function (v, k) { prof.push([Q.x + k / 160 * Q.w, Q.y + Q.h - v / mx * (Q.h - 22)]); });
          line([[Q.x, Q.y + Q.h], [Q.x + Q.w, Q.y + Q.h]], Tk.figInk, 1);
          line(prof, Tk.figViolet, 2);
        }
      }
      // 읽은 값
      var fT = function (T) { return T < 1e-6 ? (T * 1e9).toFixed(1) + ' nK' : T < 1e-3 ? (T * 1e6).toFixed(2) + ' μK' : T.toFixed(3) + ' K'; };
      rTc.set(fT(Tc) + ' · ' + fT(t * Tc));
      rN.set((S.N0 / N).toFixed(4) + ' · ' + (S.Nex / N).toFixed(4));
      var n1 = 1 / Math.expm1(S.a + e1 / t);
      rM.set((S.mu < -0.01 ? S.mu.toFixed(3) : S.mu.toExponential(2)) + ' · ' + (n1 >= 100 ? n1.toFixed(0) : n1.toFixed(3)));
    }
    api.onResize(draw);
    draw();
  },
});
