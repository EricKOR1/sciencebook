/* 고체물리학 7 고체의 자성: 스핀파 사슬 (3D) — 강자성·반강자성 사슬의 세차하는 스핀, 분산 곡선 위의 점, 한 스핀 기울임의 퍼짐, 블로흐 T^{3/2} */
(function () {
  var TAU = 2 * Math.PI, D2R = Math.PI / 180, N = 24, ZETA32 = 2.6124;
  function wFM(ka) { return 1 - Math.cos(ka); }            // ħω / (4|J_ex|S)
  function wAF(ka) { return Math.abs(Math.sin(ka)); }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  // 고전 운동 방정식 ħ dS_p/dt = 2J_ex S_p × (S_p−1 + S_p+1) 를 단위 벡터 s 와 시간 단위 ħ/(4|J_ex|S) 로 쓰면
  // ds_p/dt′ = (sgn J_ex / 2) s_p × (s_{p−1} + s_{p+1}). 주기 경계.
  function deriv(s, sg) {
    var d = [];
    for (var p = 0; p < N; p++) {
      var a = s[(p + N - 1) % N], b = s[(p + 1) % N], c = cross(s[p], [a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
      d.push([0.5 * sg * c[0], 0.5 * sg * c[1], 0.5 * sg * c[2]]);
    }
    return d;
  }
  function add(s, d, h) { return s.map(function (v, i) { return [v[0] + h * d[i][0], v[1] + h * d[i][1], v[2] + h * d[i][2]]; }); }
  function rk4(s, h, sg) {
    var k1 = deriv(s, sg), k2 = deriv(add(s, k1, h / 2), sg), k3 = deriv(add(s, k2, h / 2), sg), k4 = deriv(add(s, k3, h), sg);
    return s.map(function (v, i) {
      var r = [0, 1, 2].map(function (j) { return v[j] + h / 6 * (k1[i][j] + 2 * k2[i][j] + 2 * k3[i][j] + k4[i][j]); });
      var n = Math.hypot(r[0], r[1], r[2]); return [r[0] / n, r[1] / n, r[2] / n];
    });
  }
  function planeWave(afm, ka, al, t) {   // 작은 진폭의 해석해. φ_p = p·ka − ω t′ (+z 에서 보아 시계 방향)
    var s = [], w = afm ? wAF(ka) : wFM(ka), u = 1, v = 1;
    if (afm) { v = -Math.cos(ka) / (1 + Math.abs(Math.sin(ka))); var m = Math.max(1, Math.abs(v)); u = 1 / m; v = v / m; }
    var A = Math.sin(al);
    for (var p = 0; p < N; p++) {
      var ph = p * ka - w * t, B = (!afm || p % 2 === 0) ? A * u : A * v, zs = (!afm || p % 2 === 0) ? 1 : -1;
      s.push([B * Math.cos(ph), B * Math.sin(ph), zs * Math.sqrt(Math.max(0, 1 - B * B))]);
    }
    return s;
  }
  function bloch(t) { return (ZETA32 / 0.5) * Math.pow(t * 3 / (4 * Math.PI), 1.5); }   // ΔM/M(0), S = 1/2 단순 입방, t = T/T_C(평균장)

  Sims.register('mj-spin-wave-chain', {
    title: '스핀파 사슬 — 세차하는 스핀과 분산, 마그논이 줄이는 자기화',
    caption: '스핀 24 개의 사슬(주기 경계)에서 각 스핀이 이웃의 교환장 둘레를 세차한다. 파수 ka 를 바꾸면 이웃 사이의 세차 위상차가 ka 가 되고, 분산 그래프의 점(ħω/(4|J_ex|S))이 강자성 1 − cos ka 또는 반강자성 |sin ka| 곡선을 따라 움직인다. 반강자성으로 바꾸면 짝수 자리(A)는 +z, 홀수 자리(B)는 −z 둘레를 돌고 두 부분 격자의 진폭이 문제 18 의 비 v/u = −cos ka/(1 + |sin ka|) 로 달라진다. 화면의 스핀은 작은 진폭의 해석해(φ_p = pka − ωt, +z 에서 보아 시계 방향)이고, \'한 스핀만 기울이기\'는 같은 운동 방정식 ħ dS_p/dt = 2J_ex S_p × (S_p−1 + S_p+1) 를 4차 룽게–쿠타법으로 풀어 기울어짐이 사슬을 따라 퍼지는 모습을 보인다. 화살표는 스핀 방향이다(전자의 자기 모멘트는 반대). 온도 슬라이더와 M(T)/M(0) 그래프는 같은 J_ex 의 3차원 단순 입방 강자성체(S = 1/2)로 셈한 블로흐 법칙 ΔM/M(0) = (ζ(3/2)/S)(k_BT/8πJ_exS)³ᐟ² 과 마그논 수를 보여 주며, 낮은 온도(T/T_C ≲ 0.5)에서만 맞는 근사이다. 1차원 사슬 자체는 머민–바그너 정리 때문에 유한 온도에서 질서가 없다.',
    init: function (api) {
      var P = { ka: 0.5, al: 22 * D2R, afm: false, speed: 1, T: 0.2, packet: false };
      var st = { t: 0, s: null, playing: !api.reduced };
      function sg() { return P.afm ? -1 : 1; }
      function resetPacket() {
        st.t = 0;
        st.s = [];
        for (var p = 0; p < N; p++) st.s.push([0, 0, P.afm && p % 2 ? -1 : 1]);
        var c = 6, z = st.s[c][2];
        st.s[c] = [Math.sin(P.al * 1.6), 0, z * Math.cos(P.al * 1.6)];
      }
      function spins() { return P.packet ? st.s : planeWave(P.afm, P.ka, P.al, st.t); }
      // 3D: 물리 (x 사슬, y, z 세차축) → 장면 (x, z, y)
      var dx = 0.26, x0 = -(N - 1) * dx / 2, Ls = 0.95;
      function sc(p) { return [p[0], p[2] - 0.45, -p[1]]; }
      var S3 = api.scene3d({
        yaw: 0.42, pitch: 0.3, dist: 16, scale: 0.19,
        aspect: function (w) { return w < 560 ? 0.5 : 0.45; },   // 좁은 화면에서 높이를 줄여(단위 길이 ∝ min(w, 1.25h)) 사슬 양 끝이 잘리지 않게
        label: '스핀 24 개의 사슬에서 각 스핀이 원뿔 위를 세차하는 모습',
        draw: function (g, T) {
          var s = spins();
          g.line(sc([x0 - 0.3, 0, 0]), sc([-x0 + 0.5, 0, 0]), T.figMuted, { width: 1 });
          g.text(sc([-x0 + 0.65, 0, 0]), 'x', { color: T.figMuted, size: 13 });
          var tips = [];
          for (var p = 0; p < N; p++) {
            var b = [x0 + p * dx, 0, 0], v = s[p], tip = [b[0] + Ls * v[0], Ls * v[1], Ls * v[2]];
            var up = v[2] >= 0, col = up ? T.figBlue : T.figRed;
            if (!P.packet && Math.hypot(v[0], v[1]) > 1e-3) g.circle(sc([b[0], 0, Ls * v[2]]), Ls * Math.hypot(v[0], v[1]), [0, 1, 0], T.figLine, { width: 0.8, dash: [2, 3] });
            g.arrow(sc(b), sc(tip), col, { width: 2.2, head: 7 });
            g.sphere(sc(b), 0.035, T.figInk, { flat: true });
            tips.push(sc(tip));
          }
          if (!P.afm) g.path(tips, T.figViolet, { width: 1.4 });
          g.arrow(sc([x0 - 0.3, 0, 0]), sc([x0 - 0.3, 0, 1.25]), T.figMuted, { width: 1.2, head: 7 });
          g.text(sc([x0 - 0.3, 0, 1.4]), 'z', { color: T.figMuted, size: 13 });
        },
      });
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.34; }, label: '분산 곡선 위의 현재 점과 온도에 따른 자기화' });
      var ctx = cv.ctx;
      function axes(T, x0_, y0, w, h, xl, yl, xt, yt) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0_, y0); ctx.lineTo(x0_, y0 + h); ctx.lineTo(x0_ + w, y0 + h); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        xl.forEach(function (q) { ctx.fillText(q[1], x0_ + q[0] * w, y0 + h + 3); });
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        yl.forEach(function (q) { ctx.fillText(q[1], x0_ - 4, y0 + h - q[0] * h); });
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xt, x0_ + w / 2, y0 + h + 17);
        ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(yt, x0_ + 2, y0 - 8);
      }
      function curve(f, X, Y, n, a, b) { ctx.beginPath(); for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; if (i) ctx.lineTo(X(x), Y(f(x))); else ctx.moveTo(X(x), Y(f(x))); } ctx.stroke(); }
      function drawDisp(T, x0_, y0, w, h) {
        axes(T, x0_, y0, w, h, [[0, '0'], [0.5, 'π/2'], [1, 'π']], [[0, '0'], [0.5, '1'], [1, '2']], 'ka', 'ħω / (4|J_ex|S)');
        var X = function (k) { return x0_ + k / Math.PI * w; }, Y = function (v) { return y0 + h - v / 2 * h; };
        ctx.lineWidth = P.afm ? 1.4 : 2.4; ctx.strokeStyle = T.figBlue; ctx.globalAlpha = P.afm ? 0.45 : 1; curve(wFM, X, Y, 120, 0, Math.PI);
        ctx.lineWidth = P.afm ? 2.4 : 1.4; ctx.strokeStyle = T.figRed; ctx.globalAlpha = P.afm ? 1 : 0.45; curve(wAF, X, Y, 120, 0, Math.PI); ctx.globalAlpha = 1;
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figBlue; ctx.fillText('강자성', x0_ + w - 4, Y(1.85));
        ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.fillText('반강자성', X(0.82 * Math.PI), Y(0.72));
        if (!P.packet) {
          var wv = P.afm ? wAF(P.ka) : wFM(P.ka);
          ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(X(P.ka), Y(wv), 6, 0, TAU); ctx.fill(); ctx.stroke();
        }
      }
      function drawM(T, x0_, y0, w, h) {
        axes(T, x0_, y0, w, h, [[0, '0'], [0.5, '0.25'], [1, '0.5']], [[0, '0.7'], [0.5, '0.85'], [1, '1']], 'T / T_C (평균장)', 'M(T) / M(0)');   // T/T_C = 0.5 에서 0.78 까지 내려가므로 0.7 부터
        if (P.afm) { ctx.fillStyle = T.figMuted; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('강자성에서만 그린다', x0_ + w / 2, y0 + h / 2); return; }
        var X = function (t) { return x0_ + t / 0.5 * w; }, Y = function (m) { return y0 + h - (m - 0.7) / 0.3 * h; };
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; curve(function (t) { return 1 - bloch(t); }, X, Y, 100, 0, 0.5);
        var m = 1 - bloch(P.T);
        ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X(P.T), Y(m), 6, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('블로흐 법칙: 1 − M/M(0) ∝ T³ᐟ²', x0_ + 8, Y(0.76));
      }
      function draw2d() {
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        if (w < 560) { drawDisp(T, 44, 26, w - 64, h / 2 - 66); drawM(T, 44, h / 2 + 26, w - 64, h / 2 - 66); }
        else { drawDisp(T, 52, 26, w / 2 - 80, h - 70); drawM(T, w / 2 + 52, 26, w / 2 - 80, h - 70); }
      }
      api.onResize(draw2d);
      var rL = api.readout('파장 λ '), rPh = api.readout('이웃 위상차 '), rW = api.readout('ħω/(4|J_ex|S) '), rTp = api.readout('세차 주기 '), rN = api.readout('마그논 수/스핀 '), rM = api.readout('M/M(0) ');
      function show() {
        var w = P.afm ? wAF(P.ka) : wFM(P.ka);
        if (P.packet) { rL.set('— (파동 묶음)'); rPh.set('—'); rW.set('—'); rTp.set('t = ' + st.t.toFixed(1) + ' ħ/(4|J_ex|S)'); }
        else {
          rL.set(P.ka < 1e-9 ? '∞ (고른 회전)' : (TAU / P.ka).toFixed(1) + ' a');
          rPh.set((P.ka / D2R).toFixed(1) + '°');
          rW.set(w.toFixed(3));
          rTp.set(w < 1e-9 ? '∞ (ω = 0)' : (TAU / w).toFixed(1) + ' ħ/(4|J_ex|S)');
        }
        if (P.afm) { rN.set('—'); rM.set('—'); }
        else { var d = bloch(P.T); rN.set((0.5 * d).toFixed(4)); rM.set((1 - d).toFixed(4)); }
      }
      S3.onFrame(function (dt) {
        if (!st.playing) return;
        var h = dt * 1.6 * P.speed;   // 화면 1 초 = 1.6 P.speed (ħ/(4|J_ex|S)) — 세차를 눈으로 따라갈 수 있게 느리게
        if (P.packet) {
          var n = Math.max(1, Math.ceil(h / 0.02));
          for (var i = 0; i < n; i++) st.s = rk4(st.s, h / n, sg());
          if (st.t > 60) resetPacket();
        }
        st.t += h; show(); S3.redraw();
      });
      var sK = api.slider({ id: 'mj-swc-ka', label: '파수 ka', min: 0, max: 3.15, step: 0.05, value: P.ka, format: function (v) { return v.toFixed(2) + ' (' + (v / D2R).toFixed(0) + '°)'; },
        onInput: function (v) { P.ka = Math.min(v, Math.PI); show(); S3.redraw(); draw2d(); } });
      api.slider({ id: 'mj-swc-al', label: '세차 진폭(원뿔 반각)', min: 5, max: 40, step: 1, value: 22, format: function (v) { return v + '°'; },
        onInput: function (v) { P.al = v * D2R; if (P.packet) resetPacket(); S3.redraw(); } });
      var sT = api.slider({ id: 'mj-swc-t', label: '온도 T/T_C (3차원 강자성으로 셈)', min: 0, max: 0.5, step: 0.01, value: P.T, format: function (v) { return v.toFixed(2); },
        onInput: function (v) { P.T = v; show(); draw2d(); } });
      var gJ = api.group();
      var bF = api.button('강자성 (J_ex > 0)', function () { setAF(false); }, { toggle: true, pressed: true, parent: gJ });
      var bA = api.button('반강자성 (J_ex < 0)', function () { setAF(true); }, { toggle: true, parent: gJ });
      var bP = api.button('한 스핀만 기울이기 (파동 묶음)', function () {
        P.packet = !P.packet; bP.setAttribute('aria-pressed', P.packet ? 'true' : 'false');
        st.t = 0; if (P.packet) resetPacket(); show(); S3.redraw(); draw2d();
      }, { toggle: true, parent: gJ });
      function setAF(a) {
        P.afm = a; bF.setAttribute('aria-pressed', a ? 'false' : 'true'); bA.setAttribute('aria-pressed', a ? 'true' : 'false');
        st.t = 0; if (P.packet) resetPacket(); show(); S3.redraw(); draw2d();
      }
      var gP = api.group();
      var pb = api.button('멈춤', function () { st.playing = !st.playing; pb.setAttribute('aria-pressed', st.playing ? 'false' : 'true'); }, { toggle: true, parent: gP, pressed: api.reduced });
      var spb = [[0.4, '느리게'], [1, '보통'], [2.5, '빠르게']].map(function (m, i) {
        return api.button(m[1], function () { P.speed = m[0]; spb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); }, { toggle: true, pressed: i === 1, parent: gP });
      });
      show(); S3.redraw(); draw2d();
    },
    _test: { planeWave: planeWave, rk4: rk4, wFM: wFM, wAF: wAF, bloch: bloch, N: N },
  });
})();
