/* devbio-7 ⑪ 줄기세포 자기 재생 균형 탐색기 — p = q 와 되먹임이 만드는 정상 상태 */
Sims.register('mj-stem-renewal-balance', {
  title: '줄기세포 자기 재생 균형 탐색기 — 되먹임은 균형점을 만든다',
  caption: 'dS/dt = νS(p − q), dD/dt = νS(1 + q − p) − δD 를 730일까지 풀어 그린다. ' +
    '대칭 자기 재생 확률 p, 대칭 분화 확률 q, 분열 간격(1/ν), 분화 세포 수명(1/δ), 처음 줄기세포 수를 ' +
    '바꿔 보자. 되먹임을 끄면 p 와 q 가 조금만 달라도 S 가 지수적으로 불어나거나 사라지고, ' +
    '되먹임 p = p0/(1 + D/K) 를 켜면 처음 값이 100배 달라도 같은 정상 상태로 모인다. ' +
    '‘교란’을 켜면 400일째에 분화 세포를 절반 제거해 회복 과정을 볼 수 있다. ' +
    '아래 화면은 그때그때의 p 와 q 값이다. ' +
    '가정: 평균만 다루는 결정론 모형이라 줄기세포 수가 적을 때의 확률적 요동(중립 부동)은 들어 있지 않고, ' +
    '분열 간격·수명은 지수 분포의 평균으로 보았다. 세포 수는 임의 단위이며 특정 조직의 실측값이 아니다. ' +
    '되먹임 세기는 약함 K = 2000, 강함 K = 714 로 두었다.',
  init: function (api) {
    var ID = 'mj-stem-bal', TEND = 730, DT = 0.25;
    var st = { p: 0.26, q: 0.25, tdiv: 3.0, life: 20, S0: 50, fb: 0, pert: false };
    var KS = [0, 2000, 714];

    function nu() { return 1 / st.tdiv; }
    function del() { return 1 / st.life; }
    function pOf(D) { return st.fb ? st.p / (1 + D / KS[st.fb]) : st.p; }

    function run() {
      var S = st.S0, D = (nu() / del()) * st.S0, out = [], n = Math.round(TEND / DT);
      out.push({ t: 0, S: S, D: D, p: pOf(D) });
      for (var i = 1; i <= n; i++) {
        var t = i * DT;
        // 4차 룽게–쿠타
        var f = function (s, d) {
          var p = pOf(d);
          return [nu() * s * (p - st.q), nu() * s * (1 + st.q - p) - del() * d];
        };
        var k1 = f(S, D);
        var k2 = f(S + DT / 2 * k1[0], D + DT / 2 * k1[1]);
        var k3 = f(S + DT / 2 * k2[0], D + DT / 2 * k2[1]);
        var k4 = f(S + DT * k3[0], D + DT * k3[1]);
        S += DT / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
        D += DT / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        if (S < 1e-6) S = 1e-6;
        if (D < 1e-6) D = 1e-6;
        if (!(S < 1e30)) S = 1e30;          // 넘침(되먹임 없이 폭주)을 눈금 밖 값으로 묶는다
        if (!(D < 1e30)) D = 1e30;
        if (st.pert && Math.abs(t - 400) < DT / 2) D *= 0.5;
        out.push({ t: t, S: S, D: D, p: pOf(D) });
      }
      return out;
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.8; },
      label: '위 화면은 줄기세포 수와 분화 세포 수의 시간 곡선(로그 눈금), 아래 화면은 그때그때의 p 와 q 값'
    });
    var ctx = cv.ctx, T;

    var rRatio = api.readout('D*/S = ν/δ');
    var rEnd = api.readout('730일째 S');
    var rEndD = api.readout('730일째 D');
    var rSS = api.readout('되먹임의 정상 상태');

    var sP = api.slider({ id: ID + '-p', label: '대칭 자기 재생 확률 p (되먹임에서는 p0)', min: 0, max: 0.5, step: 0.005, value: st.p,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.p = v; redraw(); } });
    var sQ = api.slider({ id: ID + '-q', label: '대칭 분화 확률 q', min: 0, max: 0.5, step: 0.005, value: st.q,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.q = v; redraw(); } });
    var sT = api.slider({ id: ID + '-t', label: '분열 간격', min: 0.5, max: 10, step: 0.1, value: st.tdiv,
      format: function (v) { return v.toFixed(1) + ' 일'; }, onInput: function (v) { st.tdiv = v; redraw(); } });
    var sL = api.slider({ id: ID + '-l', label: '분화 세포 수명', min: 5, max: 60, step: 1, value: st.life,
      format: function (v) { return v.toFixed(0) + ' 일'; }, onInput: function (v) { st.life = v; redraw(); } });
    var sS = api.slider({ id: ID + '-s', label: '처음 줄기세포 수', min: 1, max: 100, step: 1, value: st.S0,
      format: function (v) { return v.toFixed(0) + ' 개'; }, onInput: function (v) { st.S0 = v; redraw(); } });

    var g = api.group();
    var fbb = ['끔', '약함', '강함'].map(function (nm, i) {
      return api.button('되먹임 ' + nm, function () {
        st.fb = i; fbb.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); });
        redraw();
      }, { toggle: true, pressed: i === 0, parent: g });
    });
    var g2 = api.group();
    var bP = api.button('교란 (400일째 분화 세포 절반 제거)', function () {
      st.pert = !st.pert; bP.setAttribute('aria-pressed', st.pert ? 'true' : 'false'); redraw();
    }, { toggle: true, pressed: false, parent: g2 });

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function p10(e) { return '10' + String(e).split('').map(function (c) { return SUP[+c]; }).join(''); }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var data = run();
      var padL = 48, padR = narrow ? 12 : 116;
      var A = { L: padL, R: w - padR, T: 24, B: h * 0.60 - 22 };
      var Bx = { L: padL, R: w - padR, T: h * 0.66, B: h - 34 };
      var LO = -1, HI = 6;                                  // 로그 눈금 범위
      var ly = function (v) {
        var y = A.B - (Math.log(Math.max(v, 1e-6)) / Math.LN10 - LO) / (HI - LO) * (A.B - A.T);
        return Math.max(A.T, Math.min(A.B, y));          // 눈금 밖으로 삐져나가지 않게
      };
      var lx = function (t) { return A.L + t / TEND * (A.R - A.L); };
      for (var e = LO; e <= HI; e++) {
        seg(A.L, ly(Math.pow(10, e)), A.R, ly(Math.pow(10, e)), T.rule, 1, [3, 4]);
        txt(e < 0 ? '0.1' : p10(e), A.L - 6, ly(Math.pow(10, e)) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      seg(A.L, A.B, A.R, A.B, T.figMuted, 1.4); seg(A.L, A.B, A.L, A.T, T.figMuted, 1.4);
      for (var d = 0; d <= TEND; d += 182.5) {
        seg(lx(d), A.B, lx(d), A.B + 4, T.figMuted, 1.2);
        txt(String(Math.round(d)), lx(d), A.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      txt('세포 수 (로그 눈금)', A.L, A.T - 8, { a: 'start', c: T.figInk, z: 11 });
      [['S', 'figBlue', 2.6], ['D', 'figAmber', 2.2]].forEach(function (c) {
        ctx.beginPath(); ctx.strokeStyle = T[c[1]]; ctx.lineWidth = c[2];
        data.forEach(function (o, i) {
          var x = lx(o.t), y = ly(o[c[0]]);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
      });
      if (st.fb) {
        var Dss = KS[st.fb] * (st.p / st.q - 1);
        if (isFinite(Dss) && Dss > 0) {
          seg(A.L, ly(Dss), A.R, ly(Dss), T.figGreen, 1.4, [6, 4]);
          txt('정상 상태 D', A.R - 4, ly(Dss) - 5, { a: 'right', c: T.figGreen, z: 11 });
        }
      }
      if (st.pert) {
        seg(lx(400), A.T, lx(400), A.B, T.figRed, 1.2, [4, 4]);
        txt('교란', lx(400) + 3, A.T + 12, { c: T.figRed, z: 11, b: true });
      }
      txt('줄기세포 S', A.L + 6, A.T + 12, { c: T.figBlue, z: 11, b: true });
      txt('분화 세포 D', A.L + 6, A.T + 28, { c: T.figAmber, z: 11, b: true });

      // 아래: p 와 q
      var py = function (v) { return Bx.B - v / 0.5 * (Bx.B - Bx.T); };
      [0, 0.25, 0.5].forEach(function (v) {
        seg(Bx.L, py(v), Bx.R, py(v), T.rule, 1, [3, 4]);
        txt(v.toFixed(2), Bx.L - 6, py(v) + 4, { a: 'right', c: T.figMuted, z: 11 });
      });
      seg(Bx.L, Bx.B, Bx.R, Bx.B, T.figMuted, 1.4); seg(Bx.L, Bx.B, Bx.L, Bx.T, T.figMuted, 1.4);
      for (var d2 = 0; d2 <= TEND; d2 += 182.5) {
        seg(Bx.L + d2 / TEND * (Bx.R - Bx.L), Bx.B, Bx.L + d2 / TEND * (Bx.R - Bx.L), Bx.B + 4, T.figMuted, 1.2);
        txt(String(Math.round(d2)), Bx.L + d2 / TEND * (Bx.R - Bx.L), Bx.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      seg(Bx.L, py(st.q), Bx.R, py(st.q), T.figTeal, 2.0, [7, 4]);
      ctx.beginPath(); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4;
      data.forEach(function (o, i) {
        var x = Bx.L + o.t / TEND * (Bx.R - Bx.L), y = py(o.p);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      txt('p (실선)', Bx.L + 6, Bx.T + 12, { c: T.figViolet, z: 11, b: true });
      txt('q (점선)', Bx.L + 70, Bx.T + 12, { c: T.figTeal, z: 11, b: true });
      txt('시간 (일)', (Bx.L + Bx.R) / 2, Bx.B + 30, { a: 'center', c: T.figInk, z: 12 });

      if (!narrow) {
        var gx = w - padR + 8;
        txt('ν = ' + nu().toFixed(3) + '/일', gx, A.T + 14, { c: T.figMuted, z: 11 });
        txt('δ = ' + del().toFixed(3) + '/일', gx, A.T + 32, { c: T.figMuted, z: 11 });
        txt(st.fb ? 'K = ' + KS[st.fb] : '되먹임 없음', gx, A.T + 50, { c: T.figMuted, z: 11 });
        txt('p − q = ' + (st.p - st.q).toFixed(3), gx, A.T + 68, { c: T.figInk, z: 11, b: true });
      }
    }
    function num(v) {
      if (v >= 1e9) return p10(Math.floor(Math.log(v) / Math.LN10)) + ' 쯤';
      if (v >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      if (v >= 10) return v.toFixed(0);
      return v.toFixed(2);
    }
    function cnt(v) {                        // 세포 수 읽기값(사라짐·폭주까지 글로 쓴다)
      if (!(v > 0.01)) return '거의 사라짐';
      if (v >= 1e9) return p10(Math.floor(Math.log(v) / Math.LN10)) + ' 개가 넘음';
      return num(v) + ' 개';
    }
    function redraw() {
      var data = run(), last = data[data.length - 1];
      rRatio.set((st.life / st.tdiv).toFixed(2) + ' 배');
      rEnd.set(cnt(last.S));
      rEndD.set(cnt(last.D));
      if (st.fb) {
        var Dss = st.q > 0 ? KS[st.fb] * (st.p / st.q - 1) : Infinity;
        rSS.set(!isFinite(Dss) || Dss <= 0 ? '없음 (p0 ≤ q)'
          : 'D = ' + num(Dss) + ', S = ' + num(Dss * del() / nu()));
      } else {
        rSS.set('되먹임 꺼짐');
      }
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    redraw();
  }
});
