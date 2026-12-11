/* 전자기학 9 퍼텐셜과 복사: 가속·감속·진동하는 점전하의 전기장선 — 리에나르–비헤르트 장을 따라 그린 장선, 속력 c 로 퍼지는 꺾임 껍질, 탐침 점의 지름·가로 성분 */
Sims.register('mj-radiation-kink', {
  title: '가속하는 전하의 장선 꺾임과 복사 펄스',
  caption: '운동을 (가) 가속, (나) 감속, (다) 진동 가운데 고르고 재생해 보자. 장선은 매 순간 각 점의 지연 시각을 풀어 계산한 리에나르–비헤르트 전기장을 따라 그린 것이다. 가속·감속이 일어나는 Δt 동안의 소식이 두께 cΔt 의 껍질(주황 점선 사이)로 속력 c 로 퍼지며, 그 속에서 장선이 옆으로 꺾인다. 진행 축 방향의 장선은 꺾이지 않는다(그쪽으로는 복사하지 않는다). '
    + '오른쪽 그래프는 탐침 점(전하가 가속하는 곳에서 축에 수직으로 거리 r)의 E 를 지름 성분(탐침 방향)과 가로 성분으로 나눈 것이다. 탐침 거리를 바꾸면 펄스의 가로 성분은 1/r, 지름 성분은 1/r² 로 줄어든다(아래 읽기 값의 곱을 비교). 단위는 c = 1, q/4πε₀ = 1, 길이는 화면의 칸. 가속도는 시작과 끝이 매끈한 꼴 a ∝ 1 − cos(2πt/Δt) 로 두었다. 등속 상태의 장선이 옆으로 납작해지는 모습은 덤이다.',
  init: function (api) {
    var TWO_PI = 2 * Math.PI;
    var st = { mode: 'dec', V: 0.6, Dt: 0.25, A: 0.4, Tp: 5, N: 16, speed: 1, rp: 4, t: -0.5 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.6; }, label: '움직이는 전하의 전기장선과 탐침 점의 전기장 그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('시각 t ');
    var rTr = api.readout('펄스 가로 성분 최대 × r ');
    var rRd = api.readout('지름 성분 × r² ');

    var gM = api.group();
    var bm = {};
    [['acc', '(가) 가속'], ['dec', '(나) 감속'], ['osc', '(다) 진동']].forEach(function (m) {
      bm[m[0]] = api.button(m[1], function () { setMode(m[0]); }, { toggle: true, pressed: m[0] === st.mode, parent: gM });
    });
    var bPlay = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: gM });
    api.button('처음부터', function () { st.t = st.mode === 'osc' ? 0 : -0.5; hist(); draw(); }, { parent: gM });
    api.button('시간 +0.5', function () { loop.pause(); bPlay.textContent = '재생'; advance(0.5); draw(); }, { parent: gM });

    var sV = api.slider({ id: 'mj-radiation-kink-v', label: '속력 v/c', min: 0, max: 0.9, step: 0.01, value: st.V, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.V = v; changed(); } });
    var sDt = api.slider({ id: 'mj-radiation-kink-dt', label: '가속 시간 Δt', min: 0.05, max: 1, step: 0.01, value: st.Dt, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Dt = v; changed(); } });
    var sA = api.slider({ id: 'mj-radiation-kink-a', label: '진동 진폭 A', min: 0.1, max: 1.5, step: 0.05, value: st.A, format: function (v) { return v.toFixed(2) + ' 칸'; }, onInput: function (v) { st.A = v; changed(); } });
    var sTp = api.slider({ id: 'mj-radiation-kink-tp', label: '진동 주기 T', min: 1, max: 8, step: 0.1, value: st.Tp, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Tp = v; changed(); } });
    api.slider({ id: 'mj-radiation-kink-n', label: '장선 개수', min: 8, max: 32, step: 2, value: st.N, onInput: function (v) { st.N = v; draw(); } });
    api.slider({ id: 'mj-radiation-kink-sp', label: '재생 속도', min: 0.25, max: 2, step: 0.25, value: st.speed, format: function (v) { return v + '×'; }, onInput: function (v) { st.speed = v; } });
    api.slider({ id: 'mj-radiation-kink-rp', label: '탐침 거리 r', min: 1.5, max: 7, step: 0.1, value: st.rp, format: function (v) { return v.toFixed(1) + ' 칸'; }, onInput: function (v) { st.rp = v; hist(); draw(); } });
    function lab(s) { return s.input.parentNode; }
    function setMode(m) {
      st.mode = m;
      for (var k in bm) bm[k].setAttribute('aria-pressed', k === m ? 'true' : 'false');
      lab(sV).style.display = m === 'osc' ? 'none' : ''; lab(sDt).style.display = m === 'osc' ? 'none' : '';
      lab(sA).style.display = m === 'osc' ? '' : 'none'; lab(sTp).style.display = m === 'osc' ? '' : 'none';
      st.t = m === 'osc' ? 0 : -0.5;
      if (api.reduced) st.t = m === 'osc' ? 6 : 4;
      changed();
    }
    function changed() { hist(); draw(); }

    // ── 궤적 (x 축 위). 반환: [x, v, a]
    var X0 = -3;          // (가) 의 출발점
    function omega() { return TWO_PI / st.Tp; }
    function Aeff() { return Math.min(st.A, 0.9 / omega()); }   // 최고 속력 0.9c 로 제한
    function traj(t) {
      var V = st.V, D = st.Dt, u, s;
      if (st.mode === 'osc') { var w = omega(), A = Aeff(); return [A * Math.sin(w * t), A * w * Math.cos(w * t), -A * w * w * Math.sin(w * t)]; }
      if (st.mode === 'acc') {
        if (t <= 0) return [X0, 0, 0];
        if (t >= D) return [X0 + V * D / 2 + V * (t - D), V, 0];
        u = t / D;
        return [X0 + V * D * (u * u / 2 + (Math.cos(TWO_PI * u) - 1) / (4 * Math.PI * Math.PI)), V * (u - Math.sin(TWO_PI * u) / TWO_PI), V / D * (1 - Math.cos(TWO_PI * u))];
      }
      var xs = -V * D / 2;   // (나): x = 0 에서 멈춤
      if (t <= 0) return [xs + V * t, V, 0];
      if (t >= D) return [0, 0, 0];
      u = t / D;
      return [xs + V * D * (u - u * u / 2 + (1 - Math.cos(TWO_PI * u)) / (4 * Math.PI * Math.PI)), V * (1 - u + Math.sin(TWO_PI * u) / TWO_PI), -V / D * (1 - Math.cos(TWO_PI * u))];
    }
    function eventX() { return st.mode === 'acc' ? X0 : (st.mode === 'dec' ? -st.V * st.Dt / 2 : 0); }

    // 지연 시각: t − tr = |r − w(tr)|
    function tret(X, Y, t) {
      var w = traj(t), tr = t - Math.hypot(X - w[0], Y), i, g, R, n;
      for (i = 0; i < 40; i++) {
        w = traj(tr); R = Math.hypot(X - w[0], Y); g = t - tr - R;
        if (Math.abs(g) < 1e-11) break;
        n = (X - w[0]) / R;
        tr = tr + g / (1 - n * w[1]);
      }
      return tr;
    }
    // 리에나르–비헤르트 전기장 (q/4πε0 = 1, c = 1)
    function field(X, Y, t) {
      var tr = tret(X, Y, t), w = traj(tr), Rx = X - w[0], Ry = Y, R = Math.hypot(Rx, Ry);
      var nx = Rx / R, ny = Ry / R, b = w[1], bd = w[2];
      var kap = 1 - nx * b, k3 = kap * kap * kap;
      var ux = nx - b, uy = ny;
      var cz = -uy * bd;              // u × bd (bd 는 x 성분만): z 성분 = u_x·0 − u_y·bd
      var ax = ny * cz, ay = -nx * cz; // n × (0,0,cz)
      var f1 = (1 - b * b) / (k3 * R * R), f2 = 1 / (k3 * R);
      return [ux * f1 + ax * f2, uy * f1 + ay * f2];
    }

    // ── 탐침 그래프
    var H = { ts: [], er: [], et: [], scale: 1, t0: 0, t1: 12 };
    function probeAt(r, t) { var xe = eventX(), e = field(xe, r, t); return [e[1], e[0]]; }   // [지름(+y), 가로(x)]
    function hist() {
      var n = 360, i, t;
      if (st.mode === 'osc') { H.t1 = Math.max(st.t, 12); H.t0 = H.t1 - 12; } else { H.t0 = -1; H.t1 = 12; }
      H.ts = []; H.er = []; H.et = [];
      var mx = 0;
      for (i = 0; i <= n; i++) {
        t = H.t0 + (H.t1 - H.t0) * i / n;
        var e = probeAt(st.rp, t); H.ts.push(t); H.er.push(e[0]); H.et.push(e[1]);
        var e2 = probeAt(1.5, t); mx = Math.max(mx, Math.abs(e2[0]), Math.abs(e2[1]));
      }
      H.scale = mx || 1;
      // 읽기 값
      var tmax = 0, rpre = null;
      for (i = 0; i <= n; i++) {
        tmax = Math.max(tmax, Math.abs(H.et[i]));
        if (st.mode === 'acc' && H.ts[i] < st.rp * 0.95) rpre = H.er[i];                      // 펄스 전: 정지 전하
        if (st.mode === 'dec' && rpre === null && H.ts[i] > st.rp + st.Dt + 0.5) rpre = H.er[i];  // 펄스 뒤: 정지 전하
      }
      if (st.mode === 'osc') { var s = 0; for (i = 0; i <= n; i++) s += H.er[i]; rpre = s / (n + 1); }
      if (rpre === null) rpre = H.er[0];
      rTr.set((tmax * st.rp).toFixed(3) + ' (최대 ' + tmax.toFixed(3) + ')');
      rRd.set((rpre * st.rp * st.rp).toFixed(3) + (st.mode === 'osc' ? ' (시간 평균)' : (st.mode === 'acc' ? ' (펄스 전, 정지 전하)' : ' (펄스 뒤, 정지 전하)')));
    }

    function advance(dt) {
      st.t += dt;
      if (st.mode !== 'osc' && st.t > 12) st.t = -0.5;
      if (st.mode === 'osc') { if (st.t > H.t1) hist(); }
    }
    var loop = api.loop(function (dt) { advance(dt * st.speed); draw(); });
    if (api.reduced) loop.pause();

    // ── 장선 추적
    function traceLine(x0, y0, dir0, t, box) {
      var pts = [[x0, y0]], x = x0, y = y0, h = 0.03, hmin = 0.004, hmax = 0.12, s = 0, n = 0;
      var px = dir0[0], py = dir0[1];
      while (n < 4000) {
        var e = field(x, y, t), m = Math.hypot(e[0], e[1]); if (!(m > 0)) break;
        var k1x = e[0] / m, k1y = e[1] / m;
        if (k1x * px + k1y * py < 0 && n === 0) { k1x = -k1x; k1y = -k1y; }
        var mx = x + 0.5 * h * k1x, my = y + 0.5 * h * k1y;
        var e2 = field(mx, my, t), m2 = Math.hypot(e2[0], e2[1]);
        var k2x = e2[0] / m2, k2y = e2[1] / m2;
        var cosang = k1x * k2x + k1y * k2y;
        if (cosang < 0.985 && h > hmin) { h = Math.max(hmin, h / 2); continue; }
        x += h * k2x; y += h * k2y; s += h; n++;
        pts.push([x, y]); px = k2x; py = k2y;
        if (cosang > 0.9995) h = Math.min(hmax, h * 1.5);
        if (x < box[0] || x > box[1] || y < box[2] || y > box[3]) break;
      }
      return pts;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var F, G;
      if (narrow) { F = { x: 6, y: 6, w: w - 12, h: h * 0.58 }; G = { x: 44, y: h * 0.58 + 34, w: w - 60, h: h * 0.42 - 104 }; }
      else { F = { x: 6, y: 6, w: w * 0.64, h: h - 12 }; G = { x: w * 0.64 + 52, y: 34, w: w * 0.36 - 64, h: h - 92 }; }
      var Yh = narrow ? 5 : 5, sc = F.h / (2 * Yh), Xh = F.w / (2 * sc);
      var cxw = st.mode === 'acc' ? 0.5 : 0;     // 화면 중심의 x
      var box = [cxw - Xh - 0.3, cxw + Xh + 0.3, -Yh - 0.3, Yh + 0.3];
      function P(x, y) { return [F.x + F.w / 2 + (x - cxw) * sc, F.y + F.h / 2 - y * sc]; }
      ctx.fillStyle = T.figPanel; ctx.fillRect(F.x, F.y, F.w, F.h);
      ctx.save(); ctx.beginPath(); ctx.rect(F.x, F.y, F.w, F.h); ctx.clip();
      // 축
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      var a0 = P(box[0], 0), a1 = P(box[1], 0); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
      // 꺾임 껍질 (가)(나)
      var t = st.t;
      if (st.mode !== 'osc' && t > 0) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4;
        var c1 = P(traj(0)[0], 0); ctx.beginPath(); ctx.arc(c1[0], c1[1], t * sc, 0, TWO_PI); ctx.stroke();
        if (t > st.Dt) { var c2 = P(traj(st.Dt)[0], 0); ctx.beginPath(); ctx.arc(c2[0], c2[1], (t - st.Dt) * sc, 0, TWO_PI); ctx.stroke(); }
      }
      ctx.setLineDash([]);
      // 탐침 점
      var pr = P(eventX(), st.rp);
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pr[0], pr[1], 6, 0, TWO_PI); ctx.stroke();
      ctx.fillStyle = T.figTeal; ctx.fillText('탐침', pr[0] + 9, pr[1] + 4);
      // 장선
      var wq = traj(t), b = wq[1], g = 1 / Math.sqrt(1 - b * b), N = st.N, eps = 0.05;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5;
      for (var k = 0; k < N; k++) {
        var ps = TWO_PI * k / N;                         // 순간 정지 기준틀에서 고른 각
        var ang = Math.atan2(g * Math.sin(ps), Math.cos(ps)); // 로런츠 수축: tanψ = γ tanψ′
        var d0 = [Math.cos(ang), Math.sin(ang)];
        var pts = traceLine(wq[0] + eps * d0[0], eps * d0[1], d0, t, box);
        ctx.beginPath();
        var q0 = P(wq[0], 0); ctx.moveTo(q0[0], q0[1]);
        for (var i = 0; i < pts.length; i++) { var q = P(pts[i][0], pts[i][1]); ctx.lineTo(q[0], q[1]); }
        ctx.stroke();
      }
      ctx.restore();
      // 전하
      var qc = P(wq[0], 0);
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(qc[0], qc[1], 7, 0, TWO_PI); ctx.fill();
      ctx.fillStyle = T.figPaper; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('+', qc[0], qc[1] + 4);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(F.x, F.y, F.w, F.h);
      ctx.fillStyle = T.figInk;
      var msg = st.mode === 'osc' ? '진동: 최고 속력 ' + (Aeff() * omega()).toFixed(2) + 'c' + (Aeff() < st.A - 1e-9 ? ' (0.9c 로 제한)' : '') : (t < 0 ? (st.mode === 'acc' ? '정지 상태' : '등속 운동 중') : (t < st.Dt ? (st.mode === 'acc' ? '가속 중' : '감속 중') : (st.mode === 'acc' ? '가속 끝: 등속 운동' : '감속 끝: 정지')));
      var msgT = msg + '   현재 속력 ' + Math.abs(b).toFixed(2) + 'c';
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(F.x + 2, F.y + 2, ctx.measureText(msgT).width + 12, 20); ctx.globalAlpha = 1;   // 장선 위에서도 읽히게
      ctx.fillStyle = T.figInk;
      ctx.fillText(msgT, F.x + 8, F.y + 16);
      // 1칸 눈금
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(F.x + 10, F.y + F.h - 12); ctx.lineTo(F.x + 10 + sc, F.y + F.h - 12); ctx.stroke();
      ctx.fillText('1 칸', F.x + 16 + sc, F.y + F.h - 8);
      // ── 그래프
      ctx.fillStyle = T.figInk; ctx.fillText('탐침 점의 E (가로축: 시간 t)', G.x - 40, G.y - 14);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(G.x, G.y + G.h); ctx.stroke();
      var y0 = G.y + G.h / 2; ctx.beginPath(); ctx.moveTo(G.x, y0); ctx.lineTo(G.x + G.w, y0); ctx.stroke();
      function gx(tt) { return G.x + (tt - H.t0) / (H.t1 - H.t0) * G.w; }
      function gy(v) { return y0 - Math.max(-1.05, Math.min(1.05, v / H.scale)) * G.h / 2; }
      [[H.er, T.figBlue, '지름 성분'], [H.et, T.figRed, '가로 성분']].forEach(function (s, j) {
        ctx.strokeStyle = s[1]; ctx.lineWidth = 2; ctx.beginPath(); var started = false;
        for (var i = 0; i < H.ts.length; i++) { if (H.ts[i] > t) break; var X = gx(H.ts[i]), Y = gy(s[0][i]); if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y); }
        ctx.stroke();
        ctx.fillStyle = s[1]; ctx.fillText(s[2], G.x + 6 + j * 74, G.y + G.h + 34);
      });
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(gx(t), G.y); ctx.lineTo(gx(t), G.y + G.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('0', G.x - 4, y0 + 4);
      ctx.textAlign = 'left'; ctx.fillText('t = ' + H.t0.toFixed(0) + ' … ' + H.t1.toFixed(0), G.x, G.y + G.h + 16);
      ctx.fillText('세로 눈금은 r = 1.5 의 최댓값 기준', G.x, G.y + G.h + 52 > h - 4 ? h - 4 : G.y + G.h + 52);
      rT.set(t.toFixed(2));
    }
    setMode(st.mode);
    api.onResize(draw);
  },
});
