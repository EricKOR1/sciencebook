/* devbio-2 ⑩ 다수정 차단의 경쟁: 정자 농도·융합 효율과 빠른·느린 차단이 서는 시각을 바꾸어 한 알의 융합 수와 1000개의 분포를 본다 */
Sims.register('mj-polyspermy-block', {
  title: '다수정 차단의 경쟁 — 빠른 차단이 메우는 빈 시간',
  caption: '정자 농도와 융합 효율을 바꾸어 융합 빈도를 조절하고, ‘빠른 차단 끄기’를 눌러 보자. 빠른 차단을 끄면 겉질 반응이 완성되기까지 수십 초 동안 둘째 정자가 들어올 수 있어 다수정 비율이 크게 오른다. ' +
    '모형: 충돌 빈도는 n σ v(σ 는 지름 100 µm 난자의 단면적, v = 200 µm/s), 충돌은 푸아송 과정이고 첫 융합 확률은 효율 그대로다. 첫 융합 뒤에는 차단 정도 B(t)만큼 융합 확률이 줄어, 빠른 차단은 t_fast 에서 계단으로, 느린 차단은 t_slow 에 걸쳐 S자로 선다(둘 가운데 큰 쪽이 B). ' +
    '막 전위 곡선과 겉질 반응 곡선은 축과 모양만 맞춘 모식이며, 난수 씨앗은 고정되어 있어 같은 설정이면 늘 같은 결과가 나온다. 관찰 창은 첫 충돌부터 180초다.',
  init: function (api) {
    var ID = 'mj-polyspermy-block';
    var SIG = Math.PI * Math.pow(50e-6, 2), VSW = 2e-4, W = 180, NEGG = 1000;
    var st = { lc: 6, eff: 0.1, ltf: 0, ts: 60, fast: true };
    var T, res = null, anim = null, playing = false;

    var SUP = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';
    function sup(n) { n = String(n); var o = ''; for (var i = 0; i < n.length; i++) o += SUP[+n[i]]; return o; }
    function conc(v) {
      var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e);
      return (Math.abs(m - 1) < 0.02 ? '10' + sup(e) : m.toFixed(1) + '\u00d710' + sup(e)) + ' /mL';
    }
    function mkrnd(s) { var seed = s | 0; return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

    // ── 모형 ──
    function tf() { return Math.pow(10, st.ltf); }
    function slowB(t) { var c = 0.583 * st.ts, s = 0.133 * st.ts; return 1 / (1 + Math.exp(-(t - c) / s)); }
    function fastB(t) { return st.fast ? (t >= tf() ? 1 : 0) : 0; }
    function blockB(t) { return Math.max(fastB(t), slowB(t)); }
    function Vmv(t) {
      if (!st.fast) return -70;
      var lr = (Math.log(Math.max(t, 1e-6)) / Math.LN10 - Math.log(tf()) / Math.LN10) / 0.15;
      var ld = (Math.log(Math.max(t, 1e-6)) / Math.LN10 - Math.log(600) / Math.LN10) / 0.12;
      return -70 + 85 / (1 + Math.exp(-lr)) / (1 + Math.exp(ld));
    }
    function rates() { var n = Math.pow(10, st.lc) * 1e6; var C = n * SIG * VSW; return { C: C, R: st.eff * C }; }

    // 알 하나: 충돌 시각과 융합 여부
    function oneEgg(rnd, C) {
      var t = 0, k = 0, t0 = 0, ev = [];
      for (var i = 0; i < 4000; i++) {
        t += -Math.log(1 - rnd()) / C;
        if (t > W) break;
        var p = k === 0 ? st.eff : st.eff * (1 - blockB(t - t0));
        var hit = rnd() < p;
        if (hit) { if (k === 0) t0 = t; k++; }
        ev.push({ t: t, hit: hit });
      }
      return { k: k, t0: t0, ev: ev };
    }
    function solve() {
      var r = rates(), rnd = mkrnd(20261225), bins = [0, 0, 0, 0];
      for (var i = 0; i < NEGG; i++) { var e = oneEgg(rnd, r.C); bins[Math.min(e.k, 3)]++; }
      var show = oneEgg(mkrnd(777), r.C);
      // 차단이 없는 동안 기대되는 추가 융합 수
      var lam = 0, dt = 0.02;
      for (var t = 0; t < 400; t += dt) lam += r.R * (1 - blockB(t)) * dt;
      res = { C: r.C, R: r.R, bins: bins, show: show, lam: lam };
      anim = { t: 0, k: 0, t0: 0, idx: 0 };
    }

    // ── 그리기 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.45 : 0.96; }, label: '난자 하나의 융합 애니메이션, 막 전위와 겉질 반응의 시간 곡선, 난자 1000개의 융합 정자 수 분포' });
    var ctx = cv.ctx;
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function frame(b, title) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); txt(title, b.tx === undefined ? b.x : b.tx, b.y - 8, { b: 1, z: 13 }); }

    function drawEgg(b) {
      frame(b, '난자 하나 — 융합한 정자를 센다');
      var cx = b.x + b.w / 2, cy = b.y + b.h * 0.46, R = Math.min(b.w, b.h) * 0.27;
      var k = anim.k, col = k === 0 ? T.figMuted : (k === 1 ? T.figGreen : T.figRed);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI);
      ctx.fillStyle = col; ctx.globalAlpha = 0.28; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke();
      // 차단 띠(겉질 반응)
      if (k > 0) {
        var bfr = blockB(anim.t - anim.t0);
        ctx.beginPath(); ctx.arc(cx, cy, R + 7, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * bfr);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 5; ctx.stroke();
        txt('차단 ' + Math.round(bfr * 100) + ' %', cx, cy + R + 30, { a: 'center', z: 12, c: T.figAmber });
      }
      // 다가오는 정자
      var ev = res.show.ev, rnd = mkrnd(4242);
      for (var i = 0; i < ev.length; i++) {
        var a = rnd() * 2 * Math.PI, lead = 9 + 7 * rnd();
        var dt = ev[i].t - anim.t;
        if (dt > lead || dt < -1.2) continue;
        var d = R + Math.max(dt, 0) / lead * (Math.min(b.w, b.h) * 0.22);
        var sx = cx + d * Math.cos(a), sy = cy + d * Math.sin(a);
        ctx.beginPath(); ctx.arc(sx, sy, 3.4, 0, 2 * Math.PI);
        ctx.fillStyle = dt <= 0 && ev[i].hit ? T.figRed : T.figBlue; ctx.fill();
        ctx.beginPath(); ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 11 * Math.cos(a), sy + 11 * Math.sin(a));
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.stroke();
      }
      txt('융합한 정자 ' + k + '개', cx, cy - R - 16, { a: 'center', b: 1, z: 14, c: col });
      txt('t = ' + anim.t.toFixed(1) + ' s', b.x + 8, b.y + b.h - 10, { z: 12, c: T.figMuted });
      txt(k >= 2 ? '다수정 — 중심체가 둘이 된다' : (k === 1 ? '정상 수정' : '아직 수정되지 않음'),
        b.x + b.w - 8, b.y + b.h - 10, { a: 'right', z: 12, c: col });
    }

    function drawCurves(b) {
      frame(b, '첫 융합 뒤의 막 전위와 겉질 반응');
      var X = function (t) { return b.x + b.w * (Math.log(Math.max(t, 0.01)) / Math.LN10 + 2) / 5; };
      var YV = function (v) { return b.y + b.h * (20 - v) / 100; };
      var YF = function (p) { return b.y + b.h * (1 - p); };
      for (var e = -2; e <= 3; e++) {
        seg(X(Math.pow(10, e)), b.y, X(Math.pow(10, e)), b.y + b.h, T.figLine, 0.5);
        txt(['0.01', '0.1', '1', '10', '100', '1000'][e + 2], X(Math.pow(10, e)), b.y + b.h + 15, { a: 'center', z: 11, c: T.figMuted });
      }
      for (var v = -80; v <= 20; v += 20) { seg(b.x, YV(v), b.x + b.w, YV(v), T.figLine, 0.35); txt(String(v), b.x - 5, YV(v) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      [0, 0.5, 1].forEach(function (p) { txt(p.toFixed(1), b.x + b.w + 5, YF(p) + 4, { z: 11, c: T.figMuted }); });
      txt('막 전위(mV)', b.x, b.y - 24, { z: 11, c: T.figBlue });
      txt('외포 작용 분율', b.x + b.w, b.y - 24, { a: 'right', z: 11, c: T.figRed });
      txt('첫 융합부터의 시간(s, 로그 눈금)', b.x + b.w / 2, b.y + b.h + 30, { a: 'center', z: 12 });
      ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var t = Math.pow(10, -2 + 5 * i / 200), x = X(t), y = YV(Vmv(t)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.setLineDash([6, 4]);
      for (i = 0; i <= 200; i++) { t = Math.pow(10, -2 + 5 * i / 200); x = X(t); y = YF(slowB(t)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.stroke(); ctx.setLineDash([]);
      if (st.fast) { seg(X(tf()), b.y, X(tf()), b.y + b.h, T.figGreen, 1.6, [5, 4]); txt('t_fast', X(tf()) + 4, b.y + 14, { z: 11, c: T.figGreen }); }
      else txt('빠른 차단 꺼짐 — 막 전위가 뒤집히지 않는다', b.x + 8, b.y + 16, { z: 12, c: T.figMuted });
      seg(X(st.ts), b.y, X(st.ts), b.y + b.h, T.figAmber, 1.6, [5, 4]);
      txt('t_slow', X(st.ts) + 4, b.y + b.h - 8, { z: 11, c: T.figAmber });
    }

    function drawBars(b) {
      frame(b, '난자 ' + NEGG + '개의 융합 정자 수');
      var names = ['0', '1', '2', '3 이상'], cols = [T.figMuted, T.figGreen, T.figRed, T.figRed];
      var bw = b.w / 4;
      for (var i = 0; i < 4; i++) {
        var p = res.bins[i] / NEGG, hh = (b.h - 26) * p;
        ctx.fillStyle = cols[i]; ctx.globalAlpha = i === 3 ? 0.55 : 0.8;
        ctx.fillRect(b.x + i * bw + bw * 0.2, b.y + b.h - hh, bw * 0.6, hh); ctx.globalAlpha = 1;
        txt((p * 100).toFixed(1) + ' %', b.x + i * bw + bw / 2, b.y + b.h - hh - 6, { a: 'center', z: 12 });
        txt(names[i], b.x + i * bw + bw / 2, b.y + b.h + 16, { a: 'center', z: 12 });
      }
      txt('융합한 정자 수', b.x + b.w / 2, b.y + b.h + 32, { a: 'center', z: 12 });
    }

    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      if (w < 560) {
        var u = (h - 200) / 3;
        drawEgg({ x: 8, y: 48, w: w - 16, h: u });
        drawCurves({ x: 36, y: 48 + u + 68, w: w - 56, h: u });
        drawBars({ x: 8, y: 48 + 2 * u + 128, w: w - 16, h: u });
      } else {
        var lw = Math.round(w * 0.42);
        drawEgg({ x: 8, y: 48, w: lw - 16, h: h - 58 });
        var rx = lw + 40, rw = w - rx - 34, hh = (h - 162) / 2;
        drawCurves({ x: rx, y: 76, w: rw, h: hh });
        drawBars({ x: rx, y: 76 + hh + 80, w: rw, h: hh });
      }
    }

    // ── 읽기 값 ──
    var r1 = api.readout('충돌 빈도 n σ v '), r2 = api.readout('융합 빈도 R '), r3 = api.readout('차단이 없는 동안의 기대 추가 융합 '),
      r4 = api.readout('다수정(2 이상) 비율 '), r5 = api.readout('수정된 알 가운데 다수정 ');
    function show() {
      r1.set(res.C.toFixed(3) + ' /s');
      r2.set(res.R.toFixed(3) + ' /s');
      r3.set(res.lam.toFixed(2) + ' 마리');
      var poly = (res.bins[2] + res.bins[3]) / NEGG, fert = (NEGG - res.bins[0]) / NEGG;
      r4.set((poly * 100).toFixed(1) + ' %');
      r5.set(fert > 0 ? (poly / fert * 100).toFixed(1) + ' %' : '수정된 알 없음');
    }
    function upd() { solve(); show(); draw(); }

    api.slider({ id: ID + '-conc', label: '정자 농도', min: 4, max: 7, step: 0.1, value: st.lc, format: conc, onInput: function (v) { st.lc = v; upd(); } });
    api.slider({ id: ID + '-eff', label: '융합 효율', min: 0.01, max: 1, step: 0.01, value: st.eff, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.eff = v; upd(); } });
    api.slider({ id: ID + '-tf', label: '빠른 차단이 서는 시간 t_fast', min: -2, max: 0.477, step: 0.023, value: st.ltf, format: function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(3) : x < 1 ? x.toFixed(2) : x.toFixed(2)) + ' s'; }, onInput: function (v) { st.ltf = v; upd(); } });
    api.slider({ id: ID + '-ts', label: '느린 차단이 완성되는 시간 t_slow', min: 5, max: 120, step: 5, value: st.ts, format: function (v) { return v + ' s'; }, onInput: function (v) { st.ts = v; upd(); } });
    var g = api.group();
    var bt = api.button('빠른 차단 끄기', function () {
      st.fast = !st.fast; bt.textContent = st.fast ? '빠른 차단 끄기' : '빠른 차단 켜기'; upd();
    }, { primary: true, parent: g });
    api.button('처음부터 다시 보기', function () { anim = { t: 0, k: 0, t0: 0, idx: 0 }; if (!api.reduced) { playing = true; loop.play(); } draw(); }, { parent: g });

    // ── 애니메이션 ──
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      anim.t += dt * 20;
      var ev = res.show.ev;
      while (anim.idx < ev.length && ev[anim.idx].t <= anim.t) {
        if (ev[anim.idx].hit) { if (anim.k === 0) anim.t0 = ev[anim.idx].t; anim.k++; }
        anim.idx++;
      }
      if (anim.t >= W) { anim.t = W; loop.pause(); playing = false; }
      draw();
    });
    api.onResize(draw);
    upd();
    if (api.reduced) { anim = { t: W, k: res.show.k, t0: res.show.t0, idx: res.show.ev.length }; draw(); }
    else { playing = true; loop.play(); }
  },
});
