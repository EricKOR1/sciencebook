/* 전자기학 5 물질 속의 자기장: 격자 모형으로 보는 자구와 이력 고리 (무작위장 이징 모형 + 고정 장벽 + 반자기화 장) */
Sims.register('mj-hysteresis-domains', {
  title: '자구의 움직임과 이력 고리 — 격자 모형',
  caption: '48×48 격자의 각 칸은 +1(빨강, H 의 + 방향) 또는 −1(파랑)의 자기 모멘트이다. 이웃끼리 나란하려는 결합(J), 칸마다 다른 작은 무작위 장, '
    + '뒤집힐 때 넘어야 하는 고정 장벽(결함에 의한 자벽 고정), 전체 자기화에 비례해 거꾸로 걸리는 반자기화 장을 넣고, 온도에 따라 확률적으로 뒤집는다(무작위장 이징 모형의 몬테카를로 계산). '
    + '고정 장벽을 작게 하면 연자성, 크게 하면 경자성 재료처럼 행동한다(보자력·잔류 자기화·고리 넓이가 커진다). 온도가 퀴리 온도를 넘으면 자구가 사라지고 고리가 닫힌다(상자성). '
    + '온도 눈금의 1 은 순수 2차원 이징 모형의 임계 온도(2.27 J)이고, 무작위 장 때문에 고리는 그보다 조금 낮은 온도에서 거의 닫힌다. H 를 유한한 빠르기로 바꾸므로 그 위에서도 아주 가는 고리가 남을 수 있다. '
    + '그래프 위를 끌면 H 를 손으로 정할 수 있다. 실제 재료의 결정 이방성, 자기 쌍극자 상호작용, 3차원 구조는 생략한 모형이므로 단위는 모두 모형 단위(H 는 J 단위, M 은 포화값 1)이다.',
  init: function (api) {
    var N = 48, n = N * N, s = new Int8Array(n), hr = new Float32Array(n), b0 = new Float32Array(n);
    var st = { p: 0.2, t: 0.3, A: 5, P: 360, H: 0, ph: 0, manual: false, m: 0 };
    var J = 1, Nd = 3, HMAX = 8, SPF = 2;
    var trace = [], cyc = null, last = { Mr: null, Hc: null, area: null };

    function rnd() { return Math.random(); }
    function reset() {
      // 무작위 장, 고정 장벽(지수 분포), 자기화되지 않은 자구(매끈한 잡음을 문턱 처리)
      for (var i = 0; i < n; i++) { hr[i] = (rnd() * 2 - 1) * 0.8; b0[i] = -Math.log(1 - rnd() * 0.999); }
      var G = 7, g = [];
      for (var a = 0; a <= G; a++) { g.push([]); for (var c = 0; c <= G; c++) g[a].push(rnd() * 2 - 1); }
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var fx = x / N * G, fy = y / N * G, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
        var val = g[iy][ix] * (1 - u) * (1 - v) + g[iy][ix + 1] * u * (1 - v) + g[iy + 1][ix] * (1 - u) * v + g[iy + 1][ix + 1] * u * v;
        s[x + y * N] = val >= 0 ? 1 : -1;
      }
      st.m = 0; for (i = 0; i < n; i++) st.m += s[i];
      st.H = 0; st.ph = 0; st.manual = false;
      for (var k = 0; k < 3; k++) sweep(0, true);
      trace = []; cyc = null; last = { Mr: null, Hc: null, area: null };
      trace.push([st.H, st.m / n]);
    }
    function sweep(H, cold) {
      var T = cold ? 0 : st.t * 2.269, bs = st.p * Math.sqrt(Math.max(0, 1 - st.t));
      for (var k = 0; k < n; k++) {
        var i = (rnd() * n) | 0, x = i % N, y = (i / N) | 0;
        var sn = s[(x + 1) % N + y * N] + s[(x + N - 1) % N + y * N] + s[x + ((y + 1) % N) * N] + s[x + ((y + N - 1) % N) * N];
        var dE = 2 * s[i] * (J * sn + H - Nd * st.m / n + hr[i]) + bs * b0[i];
        if (dE <= 0 || (T > 0 && rnd() < Math.exp(-dE / T))) { s[i] = -s[i]; st.m += 2 * s[i]; }
      }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.5; }, label: '자구 격자와 M–H 고리' });
    var ctx = cv.ctx;
    var off = document.createElement('canvas'); off.width = N; off.height = N;
    var octx = off.getContext('2d'), img = octx.createImageData(N, N);

    var rH = api.readout('H ');
    var rM = api.readout('M/Mₛ ');
    var rMr = api.readout('잔류 Mᵣ ');
    var rHc = api.readout('보자력 Hc ');
    var rA = api.readout('고리 넓이 ∮M dH ');

    var gb = api.group();
    var bPlay = api.button(api.reduced ? '재생' : '일시 정지', function () { if (L.wanted) L.pause(); else { if (st.manual) st.manual = false; L.play(); } bPlay.textContent = L.wanted ? '일시 정지' : '재생'; }, { parent: gb, primary: true });
    api.button('처음 상태로(자기화 안 됨)', function () { reset(); draw(); }, { parent: gb });
    var bSoft = api.button('연자성', function () { slP.set(0.1); }, { parent: gb });
    var bHard = api.button('경자성', function () { slP.set(3.5); }, { parent: gb });
    var slP = api.slider({ id: 'mj-hysteresis-domains-pin', label: '고정 장벽(결함) 세기', min: 0, max: 5, step: 0.05, value: st.p,
      format: function (v) { return v.toFixed(2) + ' J'; }, onInput: function (v) { st.p = v; restartCycle(); } });
    api.slider({ id: 'mj-hysteresis-domains-t', label: '온도 (퀴리 온도의 몇 배)', min: 0.05, max: 1.5, step: 0.01, value: st.t,
      format: function (v) { return v.toFixed(2) + (v >= 1 ? ' (퀴리 온도 위)' : ''); }, onInput: function (v) { st.t = v; restartCycle(); } });
    api.slider({ id: 'mj-hysteresis-domains-amp', label: 'H 진폭', min: 0.5, max: HMAX, step: 0.1, value: st.A,
      format: function (v) { return v.toFixed(1) + ' J'; }, onInput: function (v) { st.A = v; restartCycle(); } });
    api.slider({ id: 'mj-hysteresis-domains-per', label: '한 주기의 길이', min: 120, max: 960, step: 20, value: st.P,
      format: function (v) { return v + ' 단계'; }, onInput: function (v) { st.P = v; restartCycle(); } });
    function restartCycle() { cyc = null; last = { Mr: null, Hc: null, area: null }; if (!L.wanted) draw(); }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var side = Math.min(w - 16, h * 0.5);
        return { lx: (w - side) / 2, ly: 8, side: side, px: 50, py: side + 28, pw: w - 66, ph: h - side - 70 };
      }
      var sd = h - 16;
      return { lx: 8, ly: 8, side: sd, px: sd + 70, py: 14, pw: w - sd - 84, ph: h - 56 };
    }

    function step() {
      var pPrev = st.ph;
      for (var k = 0; k < SPF; k++) {
        var Hp = st.H, mp = st.m / n;
        if (!st.manual) { st.ph += 1 / st.P; st.H = st.A * Math.sin(2 * Math.PI * st.ph); }
        sweep(st.H, false);
        var mm = st.m / n;
        trace.push([st.H, mm]);
        if (trace.length > 2400) trace.splice(0, trace.length - 2400);
        if (!st.manual) {
          // 한 주기 통계: 위상이 정수를 지날 때 끊는다
          if (Math.floor(st.ph) !== Math.floor(st.ph - 1 / st.P)) {
            if (cyc && cyc.n > st.P * 0.95) {
              last = { Mr: cyc.Mr.length ? avg(cyc.Mr) : null, Hc: cyc.Hc.length ? avg(cyc.Hc) : null, area: Math.abs(cyc.area) };
            }
            cyc = { Mr: [], Hc: [], area: 0, n: 0 };
          }
          if (cyc) {
            cyc.n++;
            if ((Hp < 0) !== (st.H < 0)) cyc.Mr.push(Math.abs(mm));
            if ((mp < 0) !== (mm < 0) && Math.abs(st.H) > 1e-9) cyc.Hc.push(Math.abs(st.H));
            cyc.area += 0.5 * (mm + mp) * (st.H - Hp);
          }
        }
      }
      return pPrev;
    }
    function avg(a) { var t = 0; a.forEach(function (x) { t += x; }); return t / a.length; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, Lo = layout();
      ctx.clearRect(0, 0, w, h);
      // 격자
      var cp = parse(T.figRed), cn = parse(T.figBlue), bg = parse(T.figPaper);
      for (var i = 0; i < n; i++) {
        var c = s[i] > 0 ? cp : cn, k = 4 * i;
        img.data[k] = mix(c[0], bg[0]); img.data[k + 1] = mix(c[1], bg[1]); img.data[k + 2] = mix(c[2], bg[2]); img.data[k + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, Lo.lx, Lo.ly, Lo.side, Lo.side);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(Lo.lx, Lo.ly, Lo.side, Lo.side);
      // 그래프
      var px = Lo.px, py = Lo.py, pw = Lo.pw, ph = Lo.ph;
      function GX(H) { return px + (H + HMAX) / (2 * HMAX) * pw; }
      function GY(m) { return py + (1.15 - m) / 2.3 * ph; }
      ctx.font = '13px ' + T.fontBody;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(px, py, pw, ph);
      ctx.beginPath(); ctx.moveTo(GX(-HMAX), GY(0)); ctx.lineTo(GX(HMAX), GY(0)); ctx.moveTo(GX(0), GY(1.15)); ctx.lineTo(GX(0), GY(-1.15));
      ctx.moveTo(GX(-HMAX), GY(1)); ctx.lineTo(GX(HMAX), GY(1)); ctx.moveTo(GX(-HMAX), GY(-1)); ctx.lineTo(GX(HMAX), GY(-1));
      ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('+1', px - 6, GY(1) + 4); ctx.fillText('0', px - 6, GY(0) + 4); ctx.fillText('−1', px - 6, GY(-1) + 4);
      ctx.textAlign = 'center';
      [-HMAX, -4, 0, 4, HMAX].forEach(function (v) { ctx.fillText(v === 0 ? '0' : (v < 0 ? '−' : '') + Math.abs(v), GX(v), py + ph + 16); });
      ctx.fillStyle = T.figInk;
      ctx.fillText('H (J 단위)', px + pw / 2, py + ph + 34);
      ctx.save(); ctx.translate(px - 30, py + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('M / Mₛ', 0, 0); ctx.restore();
      // 궤적
      if (trace.length > 1) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6; ctx.beginPath();
        for (i = 0; i < trace.length; i++) { var q = trace[i]; if (i) ctx.lineTo(GX(q[0]), GY(q[1])); else ctx.moveTo(GX(q[0]), GY(q[1])); }
        ctx.stroke();
      }
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(GX(st.H), GY(st.m / n), 5, 0, 7); ctx.fill();
      // H 화살표(격자 아래쪽 안내)
      ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(Lo.lx + 4, Lo.ly + 4, 118, 20); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('H = ' + (st.H < 0 ? '−' : '') + Math.abs(st.H).toFixed(2) + (st.manual ? ' (손)' : ''), Lo.lx + 8, Lo.ly + 19);
      if (st.t >= 1) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('퀴리 온도 위: 자발 자기화 없음', px + pw - 6, py + 18); }

      rH.set((st.H < 0 ? '−' : '') + Math.abs(st.H).toFixed(2));
      rM.set((st.m < 0 ? '−' : '') + Math.abs(st.m / n).toFixed(2));
      rMr.set(last.Mr == null ? '한 주기 뒤' : last.Mr.toFixed(2));
      rHc.set(last.Hc == null ? '한 주기 뒤' : last.Hc.toFixed(2));
      rA.set(last.area == null ? '한 주기 뒤' : last.area.toFixed(2));
    }
    function mix(a, b) { return Math.round(a * 0.62 + b * 0.38); }
    var pcache = {};
    function parse(col) {
      if (pcache[col]) return pcache[col];
      var t = document.createElement('canvas').getContext('2d'); t.fillStyle = col; var v = t.fillStyle, r;
      if (v[0] === '#') r = [parseInt(v.substr(1, 2), 16), parseInt(v.substr(3, 2), 16), parseInt(v.substr(5, 2), 16)];
      else { var m = v.match(/[\d.]+/g); r = [+m[0], +m[1], +m[2]]; }
      pcache[col] = r; return r;
    }

    // 그래프를 끌어 H 정하기
    var dragging = false;
    function setFromPointer(e) {
      var Lo = layout(), r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (!dragging && (x < Lo.px || x > Lo.px + Lo.pw || y < Lo.py || y > Lo.py + Lo.ph)) return false;
      st.manual = true; cyc = null;
      st.H = Math.max(-HMAX, Math.min(HMAX, ((x - Lo.px) / Lo.pw) * 2 * HMAX - HMAX));
      if (!L.wanted) { for (var k = 0; k < 6; k++) step(); draw(); }
      return true;
    }
    cv.canvas.addEventListener('pointerdown', function (e) { if (setFromPointer(e)) { dragging = true; cv.canvas.setPointerCapture(e.pointerId); e.preventDefault(); } });
    cv.canvas.addEventListener('pointermove', function (e) { if (dragging) setFromPointer(e); });
    cv.canvas.addEventListener('pointerup', function () { dragging = false; });
    cv.canvas.addEventListener('pointercancel', function () { dragging = false; });
    cv.canvas.style.touchAction = 'pan-y';
    var gm = api.group();
    api.button('사인 모양 H 로 돌아가기', function () {
      if (!st.manual) return;
      st.manual = false; st.ph = Math.asin(Math.max(-1, Math.min(1, st.H / st.A))) / (2 * Math.PI); cyc = null;
      if (!L.wanted) { L.play(); bPlay.textContent = '일시 정지'; }
    }, { parent: gm });

    var L = api.loop(function () { step(); draw(); });
    reset();
    api.onTheme(function () { pcache = {}; draw(); });
    api.onResize(draw);
    draw();
  },
});
