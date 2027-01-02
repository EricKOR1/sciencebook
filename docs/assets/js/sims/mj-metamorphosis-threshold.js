/* devbio-7 ①·② 변태 반응 순서 실험대 — 같은 혈액, 조직마다 다른 국소 농도와 문턱 */
Sims.register('mj-metamorphosis-threshold', {
  title: '변태 반응 순서 실험대 — 국소 배수와 문턱이 순서를 만든다',
  caption: '혈중 갑상샘 호르몬의 시간 경과(바닥값·절정 최고값·절정의 폭)와, 조직 세 개의 국소 배수 r ' +
    '(제2형 대 제3형 탈아이오딘화 효소의 비), 반포화 농도 K, 힐 계수 n 을 바꿔 보자. ' +
    '조직 단추로 고른 조직의 r·K·n 이 아래 세 슬라이더에 걸린다. ' +
    '위 화면은 혈중 농도와 세 조직의 국소 농도, 아래 화면은 점유율 θ = cⁿ/(Kⁿ + cⁿ) 과 ' +
    '문턱(θ = 0.5)을 넘는 시각이다. 같은 혈액을 쓰면서도 r 와 K 만 달라지면 반응 ‘순서’가 뒤바뀐다. ' +
    '‘본문의 보기 값’ 단추를 누르면 예제 1 의 조건이 그대로 걸리고, 거기서 ‘제3형 스위치’까지 끄면 ' +
    '꼬리에 해당하는 조직은 끝내 문턱을 넘지 못한다(예제 1 ⑶ 의 상황). ' +
    '가정: 국소 농도를 c = r·c(혈중) 으로 단순화했고(효소 반응의 시간 지연과 호르몬 운반 단백질은 넣지 않았다), ' +
    '혈중 곡선은 절정 하나짜리 종 모양이며, 스위치는 혈중 농도가 절정의 70 %를 넘는 순간 r 를 1.0 으로 ' +
    '바꾸는 것으로 모사했다. 모두 설명을 위한 모형이며 실제 종의 측정값이 아니다.',
  init: function (api) {
    var ID = 'mj-meta-thr', TEND = 40, TP = 26;
    var st = {
      base: 0.20, peak: 3.0, wid: 10,
      sel: 0,
      tis: [
        { nm: '뒷다리싹', r: 2.0, K: 1.5, n: 3, col: 'figAmber' },
        { nm: '피부', r: 1.2, K: 1.5, n: 3, col: 'figBlue' },
        { nm: '꼬리', r: 0.4, K: 1.5, n: 3, col: 'figGreen' }
      ],
      sw: true
    };

    function sigma() { return st.wid / 1.6651; }
    function blood(t) {
      var s = sigma();
      return st.base + (st.peak - st.base) * Math.exp(-Math.pow((t - TP) / s, 2));
    }
    function tSwitch() {                       // 혈중 농도가 절정의 70 % 를 넘는 시각
      var s = sigma(), f = 0.70;
      var d = (st.peak - st.base) * f - (st.base * 0 );
      var y = st.base + (st.peak - st.base) * f;
      var u = (y - st.base) / (st.peak - st.base);
      return TP - s * Math.sqrt(-Math.log(u));
    }
    function rAt(i, t) {
      if (i === 2 && st.sw) return t >= tSwitch() ? 1.0 : st.tis[2].r;
      return st.tis[i].r;
    }
    function theta(i, t) {
      var c = rAt(i, t) * blood(t), T2 = st.tis[i];
      var a = Math.pow(c, T2.n), b = Math.pow(T2.K, T2.n);
      return a / (a + b);
    }
    function crossing(i) {                     // 점유율이 0.5 를 처음 넘는 시각
      var prev = theta(i, 0);
      if (prev >= 0.5) return 0;
      for (var t = 0.05; t <= TEND; t += 0.05) {
        var v = theta(i, t);
        if (prev < 0.5 && v >= 0.5) return t - 0.05 + 0.05 * (0.5 - prev) / (v - prev);
        prev = v;
      }
      return null;
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.78; },
      label: '위 화면은 혈중 농도와 세 조직의 국소 농도 곡선, 아래 화면은 세 조직의 점유율 곡선과 문턱을 넘는 시각'
    });
    var ctx = cv.ctx, T;

    var rOrder = api.readout('반응 순서');
    function ga(w) {                           // 받침에 맞춘 조사
      var c = w.charCodeAt(w.length - 1) - 0xac00;
      return (c >= 0 && c < 11172 && c % 28 === 0) ? '가' : '이';
    }
    var rOut = st.tis.map(function (x) { return api.readout(x.nm + ga(x.nm) + ' 문턱을 넘는 시각'); });

    var sBase = api.slider({ id: ID + '-base', label: '혈중 바닥값', min: 0.05, max: 0.5, step: 0.01, value: st.base,
      format: function (v) { return v.toFixed(2) + ' nM'; }, onInput: function (v) { st.base = v; redraw(); } });
    var sPeak = api.slider({ id: ID + '-peak', label: '절정 최고값', min: 1, max: 10, step: 0.1, value: st.peak,
      format: function (v) { return v.toFixed(1) + ' nM'; }, onInput: function (v) { st.peak = v; redraw(); } });
    var sWid = api.slider({ id: ID + '-wid', label: '절정의 폭', min: 2, max: 20, step: 0.5, value: st.wid,
      format: function (v) { return v.toFixed(1) + ' 일'; }, onInput: function (v) { st.wid = v; redraw(); } });

    var g = api.group();
    var tb = st.tis.map(function (x, i) {
      return api.button(x.nm, function () { st.sel = i; syncSel(); redraw(); },
        { toggle: true, pressed: i === 0, parent: g });
    });
    var sR = api.slider({ id: ID + '-r', label: '고른 조직의 국소 배수 r', min: 0.05, max: 5, step: 0.05, value: st.tis[0].r,
      format: function (v) { return v.toFixed(2) + ' 배'; },
      onInput: function (v) { st.tis[st.sel].r = v; redraw(); } });
    var sK = api.slider({ id: ID + '-k', label: '고른 조직의 반포화 농도 K', min: 0.2, max: 5, step: 0.05, value: st.tis[0].K,
      format: function (v) { return v.toFixed(2) + ' nM'; },
      onInput: function (v) { st.tis[st.sel].K = v; redraw(); } });
    var sN = api.slider({ id: ID + '-n', label: '고른 조직의 힐 계수 n', min: 1, max: 6, step: 1, value: st.tis[0].n,
      format: function (v) { return String(Math.round(v)); },
      onInput: function (v) { st.tis[st.sel].n = Math.round(v); redraw(); } });

    var g2 = api.group();
    var bSw = api.button('제3형 스위치(꼬리)', function () {
      st.sw = !st.sw; bSw.setAttribute('aria-pressed', st.sw ? 'true' : 'false'); redraw();
    }, { toggle: true, pressed: true, parent: g2 });
    api.button('본문의 보기 값', function () {
      st.base = 0.20; st.peak = 4.0; st.wid = 10;
      st.tis[0].r = 3.0; st.tis[1].r = 1.0; st.tis[2].r = 0.2;
      st.tis.forEach(function (x) { x.K = 1.0; x.n = 2; });
      st.sw = true; bSw.setAttribute('aria-pressed', 'true');
      sBase.set(st.base); sPeak.set(st.peak); sWid.set(st.wid); syncSel(); redraw();
    }, { parent: g2 });

    function syncSel() {
      tb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.sel ? 'true' : 'false'); });
      var x = st.tis[st.sel];
      sR.set(x.r); sK.set(x.K); sN.set(x.n);
    }

    // ── 그리기 ──
    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function plot(fn, box, ymax, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 2;
      for (var i = 0; i <= 400; i++) {
        var t = TEND * i / 400, x = box.L + (t / TEND) * (box.R - box.L);
        var y = box.B - Math.min(1, fn(t) / ymax) * (box.B - box.T);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function frame(box, ymax, ylab, ticks) {
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      ticks.forEach(function (v) {
        var y = box.B - (v / ymax) * (box.B - box.T);
        seg(box.L, y, box.R, y, T.rule, 1, [3, 4]);
        txt(v >= 10 ? String(v) : String(v), box.L - 6, y + 4, { a: 'right', c: T.figMuted, z: 11 });
      });
      seg(box.L, box.B, box.R, box.B, T.figMuted, 1.4);
      seg(box.L, box.B, box.L, box.T, T.figMuted, 1.4);
      for (var d = 0; d <= TEND; d += 10) {
        var x = box.L + (d / TEND) * (box.R - box.L);
        seg(x, box.B, x, box.B + 4, T.figMuted, 1.2);
        txt(String(d), x, box.B + 17, { a: 'center', c: T.figMuted, z: 11 });
      }
      txt(ylab, box.L, box.T - 8, { a: 'start', c: T.figInk, z: 11 });
    }
    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var padL = 44, padR = narrow ? 10 : 120;
      var topBox = { L: padL, R: w - padR, T: 34, B: h * 0.47 - 24 };
      var botBox = { L: padL, R: w - padR, T: h * 0.52, B: h - 34 };

      // 위: 농도
      var ymax = st.peak;
      for (var i = 0; i < 3; i++) {
        for (var k = 0; k <= 40; k++) { var t = TEND * k / 40; ymax = Math.max(ymax, rAt(i, t) * blood(t)); }
      }
      ymax = Math.ceil(ymax / 2) * 2;
      var tick = [];
      for (var vv = 0; vv <= ymax + 1e-9; vv += ymax / 4) tick.push(Math.round(vv * 10) / 10);
      frame(topBox, ymax, '농도 (nM)', tick);
      plot(blood, topBox, ymax, T.figInk, 2.6, [7, 4]);
      st.tis.forEach(function (x, i) {
        plot(function (t) { return rAt(i, t) * blood(t); }, topBox, ymax, T[x.col], 2.2);
      });
      txt('혈중 (점선)', topBox.R - 4, topBox.T + 12, { a: 'right', c: T.figInk, z: 11, b: true });

      // 아래: 점유율
      frame(botBox, 1, '점유율 θ', [0, 0.25, 0.5, 0.75, 1]);
      var y5 = botBox.B - 0.5 * (botBox.B - botBox.T);
      seg(botBox.L, y5, botBox.R, y5, T.figRed, 1.6, [6, 4]);
      txt('문턱 0.5', botBox.R - 4, y5 - 6, { a: 'right', c: T.figRed, z: 11 });
      st.tis.forEach(function (x, i) {
        plot(function (t) { return theta(i, t); }, botBox, 1, T[x.col], 2.4);
        var tc = crossing(i);
        if (tc !== null) {
          var xx = botBox.L + (tc / TEND) * (botBox.R - botBox.L);
          seg(xx, botBox.B, xx, botBox.T, T[x.col], 1.2, [4, 4]);
          txt(tc.toFixed(1) + '일', xx + 3, botBox.T + 12 + i * 16, { c: T[x.col], z: 11, b: true });
        }
      });
      txt('변태 진행 시간 (일)', (botBox.L + botBox.R) / 2, botBox.B + 30, { a: 'center', c: T.figInk, z: 12 });

      // 범례
      if (!narrow) {
        var lx = w - padR + 8, ly = topBox.T + 30;
        st.tis.forEach(function (x, i) {
          seg(lx, ly + i * 20 - 4, lx + 18, ly + i * 20 - 4, T[x.col], 3);
          txt(x.nm + ' (r = ' + x.r.toFixed(2) + (i === 2 && st.sw ? ' → 1.00' : '') + ')', lx, ly + i * 20 + 12, { c: T.figInk, z: 11 });
        });
        txt(st.sw ? '스위치 켜짐' : '스위치 꺼짐', lx, ly + 86, { c: st.sw ? T.figGreen : T.figRed, z: 11, b: true });
      }
    }
    function redraw() {
      var ord = st.tis.map(function (x, i) { return { nm: x.nm, t: crossing(i) }; });
      ord.forEach(function (o, i) { rOut[i].set(o.t === null ? '문턱을 넘지 못함' : (o.t === 0 ? '처음부터 문턱 위' : o.t.toFixed(1) + ' 일')); });
      var done = ord.filter(function (o) { return o.t !== null; }).sort(function (a, b) { return a.t - b.t; });
      rOrder.set(done.length ? done.map(function (o) { return o.nm; }).join(' → ') : '아무 조직도 넘지 못함');
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    syncSel(); redraw();
  }
});
