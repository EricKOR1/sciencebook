/* devbio-1 ⑬⑭ 모르포겐 기울기와 문턱 읽기 — 기울기의 모양, 두 문턱이 만드는 세 띠, 비례 조절 */
Sims.register('mj-morphogen-flag', {
  title: '모르포겐 기울기와 문턱 읽기 — 세 띠는 어떻게 정해지나',
  caption: '확산 계수 D 와 분해 반감기가 길이 상수 λ = √(D/k) 를 정하고, 공급 세기가 곡선의 높이를 정한다. ' +
    '두 문턱(θ₁ = 0.25, θ₂ = 0.03125, 공급이 1배일 때의 C₀ 에 대한 값으로 고정)이 세포 줄을 파랑·하양·빨강 세 띠로 나눈다. ' +
    '공급만 바꾸면 두 경계가 나란히 λ ln2 씩 움직여 가운데 띠의 폭 λ ln(θ₁/θ₂) 는 그대로이고, 분해나 확산을 바꾸면 무늬가 통째로 눌리거나 늘어난다. ' +
    '배아 길이 L 을 바꿔 보면 λ 가 고정일 때 세 띠의 비율이 깨지고, ‘λ ∝ L’ 단추를 켜면 비율이 되돌아온다. ' +
    '잡음 슬라이더는 Δx = λ |δC/C| 를 눈으로 확인하는 정도까지만 쓴다 — 잡음과 위치 정밀도를 본격적으로 다루는 것은 발생생물학 4 의 기울기 읽기 실험대다. ' +
    '가정: 1차원 정상 상태, 1차 분해, 균일한 조직, 세포 지름 10 µm. 세포는 자기 자리의 농도만 보고 문턱과 견준다(이웃 M 개의 평균은 독립 측정으로 본다).',
  init: function (api) {
    var ID = 'mj-mflag';
    var DEF = { D: 2.0, th: 20, s: 1.0, L: 300, noise: 0, M: 1, scale: false };
    var st = { D: DEF.D, th: DEF.th, s: DEF.s, L: DEF.L, noise: DEF.noise, M: DEF.M, scale: DEF.scale };
    var TH1 = 0.25, TH2 = 1 / 32, CELL = 10, L0 = 250;
    var jitter = null;                    // 100회 재기 결과(누르기 전에는 비어 있다)

    function kdec() { return Math.LN2 / (st.th * 60); }
    function lamRaw() { return Math.sqrt(st.D / kdec()); }
    function lam() { return st.scale ? lamRaw() * st.L / L0 : lamRaw(); }
    function conc(x) { return st.s * Math.exp(-x / lam()); }
    function bound(th) { var x = lam() * Math.log(st.s / th); return x; }

    // 고정 씨앗 난수 — 같은 설정이면 늘 같은 그림
    function rng(seed) {
      var a = seed >>> 0;
      return function () { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
    }
    function gauss(r) {
      var u = Math.max(r(), 1e-9), v = r();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    function colorOf(c) { return c >= TH1 ? 0 : (c >= TH2 ? 1 : 2); }
    function strip(r) {                   // 세포 칸마다 읽은 색(0 파랑 1 하양 2 빨강)
      var n = Math.round(st.L / CELL), out = [];
      for (var i = 0; i < n; i++) {
        var c = conc((i + 0.5) * CELL);
        if (st.noise > 0) c *= (1 + st.noise * gauss(r) / Math.sqrt(st.M));
        out.push(colorOf(c));
      }
      return out;
    }
    function firstOf(col, s) { for (var i = 0; i < s.length; i++) { if (s[i] === col) return i; } return s.length; }
    function runJitter() {                // 경계 떨림 100회
      var r = rng(20261225), b1 = [], b2 = [];
      for (var t = 0; t < 100; t++) { var s = strip(r); b1.push(firstOf(1, s)); b2.push(firstOf(2, s)); }
      function sd(a) {
        var m = a.reduce(function (p, q) { return p + q; }, 0) / a.length;
        var v = a.reduce(function (p, q) { return p + (q - m) * (q - m); }, 0) / a.length;
        return { m: m, sd: Math.sqrt(v) };
      }
      jitter = { b1: sd(b1), b2: sd(b2) };
    }

    var can = api.canvas({
      aspect: function (w) { return w < 560 ? 1.65 : 0.80; },
      label: '위는 농도 곡선과 두 문턱, 가운데는 세포 줄을 칠한 세 띠, 아래는 세 띠의 상대 비율 막대',
    });
    var ctx = can.ctx, T, NARROW = false;
    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function band(i) { return [T.figBlue, T.figPanel, T.figRed][i]; }

    function pCurve(b) {
      var LX = st.L, HI = Math.max(1.05, st.s * 1.05);
      var X = function (x) { return b.x + b.w * x / LX; };
      var Y = function (c) { return b.y + b.h - b.h * c / HI; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      // 눈금
      var dx = LX <= 200 ? 50 : 100;
      for (var x = 0; x <= LX + 0.1; x += dx) {
        seg(X(x), b.y + b.h, X(x), b.y + b.h + 5, T.figInk, 1);
        txt(String(Math.round(x)), X(x), b.y + b.h + 18, { a: 'center', z: 11, c: T.figMuted });
      }
      txt('위치 x (µm)', b.x + b.w / 2, b.y + b.h + 34, { a: 'center', z: 12 });
      var dc = HI <= 1.2 ? 0.25 : (HI <= 2.6 ? 0.5 : 1);
      for (var c = 0; c <= HI; c += dc) {
        seg(b.x - 5, Y(c), b.x, Y(c), T.figInk, 1);
        txt(dc < 1 ? c.toFixed(2) : c.toFixed(0), b.x - 8, Y(c) + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      txt('농도 (공급 1배일 때의 C₀ = 1)', b.x, b.y - 8, { z: 12 });
      // 잡음 띠
      if (st.noise > 0) {
        var d = st.noise / Math.sqrt(st.M);
        ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.22; ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var xx = LX * i / 120; ctx.lineTo(X(xx), Y(Math.min(conc(xx) * (1 + d), HI))); }
        for (var j = 120; j >= 0; j--) { var x2 = LX * j / 120; ctx.lineTo(X(x2), Y(conc(x2) * (1 - d))); }
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      // 문턱
      [[TH1, 'θ₁ = 0.25', T.figRed, -5], [TH2, 'θ₂ = 0.031', T.figGreen, 13]].forEach(function (p) {
        seg(b.x, Y(p[0]), b.x + b.w, Y(p[0]), p[2], 1.3, [6, 4]);
        txt(p[1], b.x + b.w - 4, Y(p[0]) + p[3], { a: 'right', z: 11, b: 1, c: p[2] });
      });
      // 곡선
      ctx.beginPath(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6;
      for (var m = 0; m <= 240; m++) { var xv = LX * m / 240; var yv = Y(Math.min(conc(xv), HI)); if (m) ctx.lineTo(X(xv), yv); else ctx.moveTo(X(xv), yv); }
      ctx.stroke();
      // 경계 수선
      [[bound(TH1), T.figRed], [bound(TH2), T.figGreen]].forEach(function (p) {
        if (p[0] > 0 && p[0] < LX) { seg(X(p[0]), b.y, X(p[0]), b.y + b.h, p[1], 1.1, [3, 3]); }
      });
      txt('λ = ' + lam().toFixed(1) + ' µm', b.x + 8, b.y + 18, { b: 1, z: 13, c: T.figBlue });
      if (st.scale) txt('λ ∝ L 켜짐', b.x + 8, b.y + 36, { z: 11, c: T.figGreen });
    }

    function pStrip(b) {
      var r = rng(20261225), s = strip(r), n = s.length, cw = b.w / n;
      for (var i = 0; i < n; i++) {
        ctx.fillStyle = band(s[i]); ctx.globalAlpha = s[i] === 1 ? 1 : 0.55;
        ctx.fillRect(b.x + i * cw, b.y, cw, b.h); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.strokeRect(b.x + i * cw, b.y, cw, b.h);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      txt('세포 줄 (한 칸 10 µm, ' + n + '칸)', b.x, b.y - 7, { z: 12 });
      // 경계 떨림
      if (jitter) {
        [[jitter.b1, T.figRed], [jitter.b2, T.figGreen]].forEach(function (p) {
          var m = p[0].m * cw, w = Math.max(p[0].sd * 2 * cw, 1.5);
          ctx.fillStyle = p[1]; ctx.globalAlpha = 0.55;
          ctx.fillRect(b.x + m - w / 2, b.y + b.h + 4, w, 7); ctx.globalAlpha = 1;
        });
        txt('경계가 흔들린 범위(±1 표준 편차)', b.x, b.y + b.h + 26, { z: 11, c: T.figMuted });
      } else {
        txt(NARROW ? '‘경계 떨림 100회 재기’를 누르면 그려진다'
                   : '‘경계 떨림 100회 재기’를 누르면 흔들린 범위가 여기에 그려진다',
            b.x, b.y + b.h + 22, { z: 11, c: T.figMuted });
      }
    }

    function pRatio(b) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      txt('세 띠의 상대 비율 (%)', b.x, b.y - 8, { z: 12 });
      // 경계가 줄 밖으로 나가면 줄의 끝으로 자른다(공급이 약하면 x₁ 이 음수가 된다)
      var x1 = Math.min(Math.max(bound(TH1), 0), st.L), x2 = Math.min(Math.max(bound(TH2), x1), st.L);
      var now = [x1 / st.L, (x2 - x1) / st.L, (st.L - x2) / st.L];
      // 견줄 기준: 같은 D·k·공급으로 길이만 250 µm 인 배아(λ 는 비례 조절하지 않은 값)
      var rx1 = Math.min(Math.max(lamRaw() * Math.log(st.s / TH1), 0), L0);
      var rx2 = Math.min(Math.max(lamRaw() * Math.log(st.s / TH2), rx1), L0);
      var ref = [rx1 / L0, (rx2 - rx1) / L0, (L0 - rx2) / L0];
      var rows = [['지금 설정 (L = ' + st.L + ' µm)', now, 1],
                  [NARROW ? '견줄 기준 — 같은 설정, L = 250' : '견줄 기준 — 같은 설정으로 L = 250 µm 인 배아', ref, 0]];
      rows.forEach(function (row, ri) {
        var y = b.y + 26 + ri * 54, h = 24, x = b.x + 16, w = b.w - 32;
        txt(row[0], x, y - 6, { z: 11, c: T.figMuted });
        var acc = 0;
        row[1].forEach(function (v, i) {
          var ww = Math.max(w * Math.max(v, 0), 0);
          ctx.fillStyle = band(i); ctx.globalAlpha = i === 1 ? 1 : 0.55;
          ctx.fillRect(x + acc, y, ww, h); ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.strokeRect(x + acc, y, ww, h);
          if (ww > 30) txt(Math.round(v * 100) + ' %', x + acc + ww / 2, y + 16, { a: 'center', z: 11 });
          acc += ww;
        });
      });
      txt(NARROW ? 'λ 가 고정이면 L 을 키울 때 비율이 깨진다'
                 : 'λ 가 고정이면 L 을 키울 때 앞 띠의 몫이 줄고, ‘λ ∝ L’ 을 켜면 비율이 되돌아온다.',
          b.x + 16, b.y + b.h - 10, { z: 11, c: T.figMuted });
    }

    function draw() {
      T = api.tokens(); var w = can.w, h = can.h; ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      NARROW = w < 560;
      var left = NARROW ? 44 : 56, right = NARROW ? 10 : 16;
      var cw = w - left - right;
      var ch = Math.round((h - 170) * 0.56);
      pCurve({ x: left, y: 26, w: cw, h: ch });
      var sy0 = 26 + ch + 58, ry0 = sy0 + 26 + 60;
      pStrip({ x: left, y: sy0, w: cw, h: 26 });
      pRatio({ x: left, y: ry0, w: cw, h: h - ry0 - 8 });
    }

    var r1 = api.readout('길이 상수 λ '), r2 = api.readout('경계 x₁ / x₂ '), r3 = api.readout('가운데 띠 폭 '),
        r4 = api.readout('세 띠의 칸 수 '), r5 = api.readout('예측 Δx (= λ δC/C ÷ √M) '), r6 = api.readout('잰 경계 떨림 ');
    function show() {
      var x1 = bound(TH1), x2 = bound(TH2), s = strip(rng(20261225));
      var cnt = [0, 0, 0]; s.forEach(function (v) { cnt[v]++; });
      r1.set(lam().toFixed(1) + ' µm' + (st.scale ? ' (λ ∝ L 적용, 계산값 ' + lamRaw().toFixed(1) + ')' : ''));
      r2.set(x1.toFixed(1) + ' / ' + x2.toFixed(1) + ' µm'
             + (x1 < 0 || x1 > st.L ? ' (x₁ 은 줄 밖)' : '') + (x2 > st.L ? ' (x₂ 는 줄 밖)' : ''));
      r3.set((x2 - x1).toFixed(1) + ' µm = λ ln8');
      r4.set(cnt[0] + ' / ' + cnt[1] + ' / ' + cnt[2] + ' 칸');
      r5.set(st.noise > 0 ? (lam() * st.noise / Math.sqrt(st.M)).toFixed(1) + ' µm ('
             + (lam() * st.noise / Math.sqrt(st.M) / CELL).toFixed(2) + '칸)' : '잡음 0');
      r6.set(jitter ? (jitter.b1.sd.toFixed(2) + ' / ' + jitter.b2.sd.toFixed(2) + ' 칸 (표준 편차)') : '—');
    }
    function all() { show(); draw(); }

    var H = {};
    function sl(id, label, min, max, step, v, fmt, fn) {
      H[id] = api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step,
                           value: v, format: fmt, onInput: fn });
    }
    sl('d', '확산 계수 D', -1, 1, 0.02, Math.log10(st.D),
       function (v) { return Math.pow(10, v).toFixed(2) + ' µm²/s'; },
       function (v) { st.D = Math.pow(10, v); jitter = null; all(); });
    sl('t', '분해 반감기', Math.log10(5), Math.log10(240), 0.01, Math.log10(st.th),
       function (v) { var m = Math.pow(10, v); return m >= 60 ? (m / 60).toFixed(1) + '시간' : m.toFixed(0) + '분'; },
       function (v) { st.th = Math.pow(10, v); jitter = null; all(); });
    sl('s', '공급 세기 C₀', 0.2, 5, 0.1, st.s, function (v) { return v.toFixed(1) + '배'; },
       function (v) { st.s = v; jitter = null; all(); });
    sl('l', '배아 길이 L', 100, 500, 10, st.L, function (v) { return v + ' µm'; },
       function (v) { st.L = v; jitter = null; all(); });
    sl('n', '농도 측정의 상대 잡음', 0, 30, 1, st.noise * 100, function (v) { return v + ' %'; },
       function (v) { st.noise = v / 100; jitter = null; all(); });
    sl('m', '평균 내는 이웃 세포 수 M', 1, 25, 1, st.M, function (v) { return v + '개'; },
       function (v) { st.M = v; jitter = null; all(); });

    var g = api.group(), tog;
    api.button('경계 떨림 100회 재기', function () {
      if (st.noise === 0) { jitter = null; r6.set('잡음을 0 보다 크게 해야 떨린다'); draw(); return; }
      runJitter(); all();
    }, { primary: true, parent: g });
    tog = api.button('λ ∝ L 켜기 / 끄기', function (b) {
      st.scale = !st.scale; b.setAttribute('aria-pressed', st.scale ? 'true' : 'false');
      jitter = null; all();
    }, { toggle: true, parent: g });
    api.button('기준 보기(λ = 51 µm)', function () { set({ D: 1.0, th: 30, s: 1.0, L: 250, noise: 0, M: 1 }); }, { parent: g });
    api.button('처음으로', function () {
      st.scale = false; if (tog) tog.setAttribute('aria-pressed', 'false'); set({ D: DEF.D, th: DEF.th, s: DEF.s, L: DEF.L, noise: DEF.noise, M: DEF.M }); }, { parent: g });

    function set(o) {
      Object.keys(o).forEach(function (kk) { st[kk] = o[kk]; });
      [['d', Math.log10(st.D)], ['t', Math.log10(st.th)], ['s', st.s], ['l', st.L],
       ['n', st.noise * 100], ['m', st.M]].forEach(function (p) { if (H[p[0]]) H[p[0]].set(p[1]); });
      // 슬라이더가 제 눈금으로 끌어당긴 값을 되돌린다 — 단추가 약속한 값이 그대로 나와야 한다
      Object.keys(o).forEach(function (kk) { st[kk] = o[kk]; });
      jitter = null; all();
    }
    api.onResize(draw); api.onTheme(draw);
    all();
  },
});
