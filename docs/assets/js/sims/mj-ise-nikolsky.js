/* 분석화학 5: 이온 선택성 전극의 니콜스키–아이젠만 응답 탐색기 — 검정 곡선, 검출 한계, 방해에 의한 오차 */
Sims.register('mj-ise-nikolsky', {
  title: '이온 선택성 전극 응답 탐색기(니콜스키–아이젠만 식)',
  caption: '분석 이온의 전하, 방해 이온의 전하·활동도, 선택 계수를 바꾸어 보자. 파란 곡선은 E = 상수 + (β·59.16/z_A) log(a_A + k·a_X^(z_A/z_X)), 회색 점선은 방해가 없을 때의 네른스트 직선이다. 낮은 활동도에서 곡선이 평평해지는 바닥은 방해 이온만의 응답(k·a_X^(z_A/z_X))이고, 네른스트 직선과 이 수평선이 만나는 a_A = k·a_X^(z_A/z_X)를 검출 한계로 표시한다. 측정점 슬라이더로 고른 활동도에서 겉보기 활동도의 상대 오차(%)를 읽을 수 있다. 25 ℃, 상수는 0 mV로 두었고 방해 이온은 한 가지, 분석 이온과 같은 부호의 전하로 가정했다.',
  init: function (api) {
    var st = { zA: 1, beta: 1, zXm: 1, logaX: -0.85, logk: -4, loga: -2.4 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.55; }, label: '로그 활동도에 대한 전극 전위의 곡선' });
    var ctx = cv.ctx;
    var rEq = api.readout('응답 식  '), rLim = api.readout('검출 한계  '), rErr = api.readout('고른 점  ');
    var gz = api.group();
    var lz = document.createElement('span'); lz.textContent = '분석 이온 z_A: '; lz.style.fontSize = '0.9em'; gz.appendChild(lz);
    var zs = [1, 2, -1, -2];
    var bz = zs.map(function (z) {
      return api.button((z > 0 ? '+' : '−') + Math.abs(z), function () { st.zA = z; sync(); draw(); }, { toggle: true, pressed: z === st.zA, parent: gz });
    });
    var gx = api.group();
    var lx = document.createElement('span'); lx.textContent = '방해 이온 |z_X|: '; lx.style.fontSize = '0.9em'; gx.appendChild(lx);
    var bx = [1, 2].map(function (z) {
      return api.button(String(z), function () { st.zXm = z; sync(); draw(); }, { toggle: true, pressed: z === st.zXm, parent: gx });
    });
    function sync() {
      bz.forEach(function (b, i) { b.setAttribute('aria-pressed', String(zs[i] === st.zA)); });
      bx.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 1 === st.zXm)); });
    }
    function sup(v) { return v.toFixed(1).replace('-', '−'); }
    function sup2(v) { return v.toFixed(2).replace('-', '−'); }
    var sk = api.slider({ id: 'mj-ise-nikolsky-k', label: '선택 계수 k_A,X = 10^', min: -6, max: 0, step: 0.1, value: st.logk, format: sup, onInput: function (v) { st.logk = v; draw(); } });
    var sx = api.slider({ id: 'mj-ise-nikolsky-ax', label: '방해 이온 활동도 a_X = 10^', min: -5, max: 0, step: 0.001, value: st.logaX, format: function (v) { return sup2(v) + ' (' + fmtA(Math.pow(10, v)) + ')'; }, onInput: function (v) { st.logaX = v; draw(); } });
    api.slider({ id: 'mj-ise-nikolsky-beta', label: '기울기 효율 β', min: 0.9, max: 1.0, step: 0.005, value: st.beta, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.beta = v; draw(); } });
    var sa = api.slider({ id: 'mj-ise-nikolsky-pt', label: '측정점 log a_A', min: -7, max: 0, step: 0.001, value: st.loga, format: function (v) { return sup2(v) + ' (' + fmtA(Math.pow(10, v)) + ')'; }, onInput: function (v) { st.loga = v; draw(); } });
    api.button('예제 6 조건(혈청 K⁺)', function () {
      st.zA = 1; st.zXm = 1; sync();
      sk.set(-4); sx.set(Math.log10(0.140)); sa.set(Math.log10(0.0040));
    });
    function fmtA(a) {
      if (a >= 0.01) return a.toPrecision(3);
      var e = Math.floor(Math.log10(a)), m = a / Math.pow(10, e);
      return m.toFixed(2) + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; });
    }
    function interf() {   // k·a_X^(z_A/z_X)
      var zX = st.zXm * (st.zA > 0 ? 1 : -1);
      return Math.pow(10, st.logk) * Math.pow(Math.pow(10, st.logaX), st.zA / zX);
    }
    function S() { return st.beta * 59.16 / st.zA; }
    function E(la) { return S() * Math.log10(Math.pow(10, la) + interf()); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var L = narrow ? 52 : 64, R = w - (narrow ? 12 : 22), Tp = 22, B = h - 46;
      var xmin = -7, xmax = 0;
      var Sv = S(), ys = [S() * xmin, S() * xmax, E(xmin), E(xmax)];
      var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
      var step = Math.abs(Sv) > 40 ? 100 : 50;
      ymin = Math.floor(ymin / step) * step; ymax = Math.ceil(ymax / step) * step;
      if (ymax - ymin < 2 * step) ymax = ymin + 2 * step;
      var X = function (v) { return L + (v - xmin) / (xmax - xmin) * (R - L); };
      var Y = function (v) { return B - (v - ymin) / (ymax - ymin) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      for (var x = xmin; x <= xmax; x++) {
        ctx.beginPath(); ctx.moveTo(X(x), Tp); ctx.lineTo(X(x), B); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillText(String(x).replace('-', '−'), X(x), B + 14);
      }
      for (var y = ymin; y <= ymax + 1e-9; y += step) {
        ctx.beginPath(); ctx.moveTo(L, Y(y)); ctx.lineTo(R, Y(y)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText((y > 0 ? '+' : '') + String(y).replace('-', '−'), L - 5, Y(y) + 4);
      }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('log a_A (분석 이온의 활동도)', (L + R) / 2, B + 32);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('E (mV)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
      var I = interf(), lI = Math.log10(I);
      // 네른스트 직선, 바닥 수평선
      ctx.setLineDash([6, 5]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(X(xmin), Y(Sv * xmin)); ctx.lineTo(X(xmax), Y(Sv * xmax)); ctx.stroke();
      ctx.strokeStyle = T.figAmber;
      ctx.beginPath(); ctx.moveTo(X(xmin), Y(Sv * lI)); ctx.lineTo(X(xmax), Y(Sv * lI)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 3; ctx.beginPath();
      for (var i = 0; i <= 300; i++) { var la = xmin + (xmax - xmin) * i / 300; if (i) ctx.lineTo(X(la), Y(E(la))); else ctx.moveTo(X(la), Y(E(la))); }
      ctx.stroke();
      ctx.restore();
      // 검출 한계
      var inRange = lI >= xmin && lI <= xmax;
      if (inRange) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(lI), Y(Sv * lI), 6, 0, 7); ctx.fill();
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = lI < -3.5 ? 'left' : 'right';
        ctx.fillText('검출 한계 log a = ' + lI.toFixed(2).replace('-', '−'), X(lI) + (lI < -3.5 ? 10 : -10), Y(Sv * lI) + (Sv > 0 ? 18 : -10));
      }
      // 측정점
      var la0 = st.loga, Ep = E(la0);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(X(la0), Tp); ctx.lineTo(X(la0), B); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(X(la0), Y(Ep), 6, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lg = [[T.figAccent, '니콜스키–아이젠만 곡선', false], [T.figMuted, '이상적 네른스트 직선', true], [T.figAmber, '방해 이온만의 응답(바닥)', true]];
      var lx0 = Sv > 0 ? L + 10 : R - (narrow ? 170 : 190), ly0 = Tp + 16;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(lx0 - 4, ly0 - 12, narrow ? 172 : 186, 52); ctx.globalAlpha = 1;
      lg.forEach(function (g, k) {
        ctx.strokeStyle = g[0]; ctx.lineWidth = g[2] ? 1.5 : 3; ctx.setLineDash(g[2] ? [6, 5] : []);
        ctx.beginPath(); ctx.moveTo(lx0, ly0 + k * 16 - 4); ctx.lineTo(lx0 + 22, ly0 + k * 16 - 4); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(g[1], lx0 + 28, ly0 + k * 16);
      });
      var zX = st.zXm * (st.zA > 0 ? 1 : -1);
      rEq.set('기울기 ' + Sv.toFixed(2).replace('-', '−') + ' mV/자릿수, 지수 z_A/z_X = ' + (st.zA / zX).toString().replace('-', '−') + ', k·a_X^(z_A/z_X) = ' + fmtA(I));
      rLim.set(inRange ? 'a_A ≈ ' + fmtA(I) + ' (log ' + lI.toFixed(2).replace('-', '−') + ')' : 'a_A ≈ ' + fmtA(I) + ' (그래프 범위 밖)');
      var a0 = Math.pow(10, la0), err = I / a0 * 100;
      rErr.set('a_A = ' + fmtA(a0) + ', E = ' + (Ep > 0 ? '+' : '') + Ep.toFixed(1).replace('-', '−') + ' mV, 겉보기 ' + fmtA(a0 + I) + ' → 오차 +' + (err >= 100 ? err.toFixed(0) : err >= 1 ? err.toFixed(2) : err.toPrecision(2)) + ' %');
    }
    api.onResize(draw);
    draw();
  },
});
