/* 식물생리학 5 ⑦: 운하화 모형의 세포 격자(20×30)
   세포 i 의 옥신 a_i. 이웃 세포 사이 면마다 방향 있는 수송 능력 P(i→j) 가 있다.
   면을 지나는 알짜 흐름  J(i→j) = (P(i→j) + D + b_아래)·a_i − (P(j→i) + D)·a_j     (b_아래 는 아래쪽 면에만 더하는 약한 기저 극성)
   수송 능력의 변화       dP(i→j)/dt = α·max(J,0)^n − β·P(i→j),   0 ≤ P ≤ P_max
   위쪽 공급원 세포에 일정한 속도로 옥신을 넣고, 맨 아래 줄(수용부)은 a = 0. 상처 칸의 세포는 흐름에서 빠진다.
   오일러 적분, Δt = 0.9/(4(P_max + D + b)) — 안정 조건 안. 시간은 상대 단위. */
Sims.register('mj-canalization-grid', {
  title: '운하화 모형 — 흐름이 수송 능력을 키우면 통로가 생긴다',
  caption: '위쪽 공급원에서 아래쪽 수용부로 흐르는 옥신이, 각 세포 면의 수송 능력(PIN)을 dP/dt = αJⁿ − βP 로 키운다. ' +
    '되먹임 지수 n 을 1 로 두고 「다시 시작」하면 흐름이 여러 줄의 세포에 퍼진 채 남고(가장 센 세포의 몫이 절반에 못 미침), n 을 1 보다 크게 하면 몇 줄의 세포로 흐름이 모여 좁은 통로가 생긴다. ' +
    '통로가 생긴 뒤 「상처 내기」를 누르면 끊긴 통로가 상처를 돌아 새로 이어지는지 보자(관다발 재생). ' +
    '격자는 20×30 세포, 옥신과 시간은 상대 단위이며, 아래쪽 면에 약한 기저 극성을 두고 수송 능력에 상한(5)을 둔 단순 모형이다(세포 분화·확산의 세부는 넣지 않았다).',
  init: function (api) {
    var W = 20, H = 30, D = 0.02, BIAS = 0.05, PMAX = 5, P0 = 0.1;
    var DT = 0.9 / (4 * (PMAX + D + BIAS));
    var st = { n: 2, al: 1, be: 0.1, src: 1 };
    var a, Pd, Pu, Pr, Pl, Fv, Fh, alive, t, wounded, seed;

    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function idx(r, c) { return r * W + c; }
    function reset() {
      seed = 12345;
      a = new Float64Array(W * H);
      Pd = new Float64Array(W * H); Pu = new Float64Array(W * H);   // 아래 면: 세포 (r,c) → (r+1,c)
      Pr = new Float64Array(W * H); Pl = new Float64Array(W * H);   // 오른쪽 면: (r,c) → (r,c+1)
      for (var i = 0; i < W * H; i++) {
        Pd[i] = P0 * (1 + 0.1 * rnd()); Pu[i] = P0 * (1 + 0.1 * rnd());
        Pr[i] = P0 * (1 + 0.1 * rnd()); Pl[i] = P0 * (1 + 0.1 * rnd());
      }
      Fv = new Float64Array(W * H); Fh = new Float64Array(W * H);
      alive = new Uint8Array(W * H); for (i = 0; i < W * H; i++) alive[i] = 1;
      t = 0; wounded = false; hist = [];
      bWound.textContent = '상처 내기';
    }
    function sources() { return st.src === 1 ? [10] : [5, 14]; }

    function step() {
      var r, c, i, j, F, da = new Float64Array(W * H);
      for (r = 0; r < H - 1; r++) for (c = 0; c < W; c++) {
        i = idx(r, c); j = i + W;
        F = (alive[i] && alive[j]) ? (Pd[i] + D + BIAS) * a[i] - (Pu[i] + D) * a[j] : 0;
        Fv[i] = F; da[i] -= F; da[j] += F;
      }
      for (r = 0; r < H; r++) for (c = 0; c < W - 1; c++) {
        i = idx(r, c); j = i + 1;
        F = (alive[i] && alive[j]) ? (Pr[i] + D) * a[i] - (Pl[i] + D) * a[j] : 0;
        Fh[i] = F; da[i] -= F; da[j] += F;
      }
      var s = sources();
      s.forEach(function (cc) { da[idx(0, cc)] += 1 / s.length; });
      for (i = 0; i < W * H; i++) a[i] += DT * da[i];
      for (c = 0; c < W; c++) a[idx(H - 1, c)] = 0;
      for (i = 0; i < W * H; i++) {
        if (!alive[i]) a[i] = 0;
        Pd[i] = upd(Pd[i], Fv[i]); Pu[i] = upd(Pu[i], -Fv[i]);
        Pr[i] = upd(Pr[i], Fh[i]); Pl[i] = upd(Pl[i], -Fh[i]);
      }
      t += DT;
    }
    function upd(P, F) {
      var g = F > 0 ? st.al * Math.pow(F, st.n) : 0;
      P += DT * (g - st.be * P);
      return P < 0 ? 0 : (P > PMAX ? PMAX : P);
    }

    /* 가운데 줄(위에서 20번째 면)의 흐름 분포 */
    var ROW = 20, hist = [];
    function profile() {
      var tot = 0, mx = 0, prof = [];
      for (var c = 0; c < W; c++) { var v = Math.max(0, Fv[idx(ROW, c)]); prof.push(v); tot += v; if (v > mx) mx = v; }
      var wide = 0; prof.forEach(function (v) { if (tot > 0 && v > 0.1 * tot) wide++; });
      return { prof: prof, tot: tot, share: tot > 0 ? mx / tot : 0, wide: wide };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.78; },
      label: '세포 20×30 격자에서 옥신 흐름의 세기와 세포 아래쪽 면의 수송 능력, 그리고 가운데 줄의 흐름 분포' });
    var ctx = cv.ctx;

    var sN = api.slider({ id: 'mj-canalization-grid-n', label: '되먹임 지수 n', min: 0.5, max: 3, step: 0.1, value: st.n,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.n = v; } });
    api.slider({ id: 'mj-canalization-grid-alpha', label: '강화 계수 α', min: 0.2, max: 3, step: 0.1, value: st.al,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.al = v; } });
    api.slider({ id: 'mj-canalization-grid-beta', label: '소멸 계수 β', min: 0.02, max: 0.3, step: 0.01, value: st.be,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.be = v; } });
    var g = api.group();
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g, primary: true });
    api.button('다시 시작', function () { reset(); if (api.reduced) runTo(250); draw(); }, { parent: g });
    var bSrc = api.button('공급원 2개로', function () {
      st.src = st.src === 1 ? 2 : 1; bSrc.textContent = st.src === 1 ? '공급원 2개로' : '공급원 1개로';
      reset(); if (api.reduced) runTo(250); draw();
    }, { parent: g });
    var bWound = api.button('상처 내기', function () {
      wounded = !wounded;
      for (var r = 14; r <= 15; r++) for (var c = 7; c <= 12; c++) alive[idx(r, c)] = wounded ? 0 : 1;
      bWound.textContent = wounded ? '상처 지우기' : '상처 내기';
      if (api.reduced) runTo(t + 250);
      draw();
    }, { parent: g });

    var rT = api.readout('시간 (상대)');
    var rS = api.readout('가운데 줄에서 가장 센 세포의 몫');
    var rW = api.readout('흐름의 10 % 넘게 나르는 세포 수');

    function runTo(T) { while (t < T) step(); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var gw = narrow ? w - 20 : w * 0.52, cs = Math.min(gw / W, (narrow ? h * 0.66 : h - 40) / H);
      var gx = narrow ? (w - cs * W) / 2 : 14, gy = 26;
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('공급원(잎) ↓', gx, 16);
      var fmax = 1;
      for (var r = 0; r < H; r++) for (var c = 0; c < W; c++) {
        var i = idx(r, c), x = gx + c * cs, y = gy + r * cs;
        if (!alive[i]) {
          ctx.fillStyle = T.figMuted; ctx.fillRect(x, y, cs, cs);
          ctx.strokeStyle = T.figPaper; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cs, y + cs); ctx.moveTo(x + cs, y); ctx.lineTo(x, y + cs); ctx.stroke();
          continue;
        }
        var out = Math.max(0, Fv[i]) + Math.max(0, i - W >= 0 ? -Fv[i - W] : 0) + Math.abs(Fh[i]) + (c > 0 ? Math.abs(Fh[i - 1]) : 0);
        var k = Math.min(1, Math.sqrt(out / fmax));
        ctx.fillStyle = r === H - 1 ? T.figSoftBlue : T.figPaper; ctx.fillRect(x, y, cs, cs);
        ctx.globalAlpha = 0.9 * k; ctx.fillStyle = T.figAccent; ctx.fillRect(x, y, cs, cs); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.strokeRect(x, y, cs, cs);
        if (r < H - 1) {
          var pw = Pd[i] / PMAX;
          if (pw > 0.05) { ctx.fillStyle = T.figAmber; ctx.fillRect(x + cs * (0.5 - 0.45 * pw), y + cs - 1 - 2.5 * pw, cs * 0.9 * pw, 1 + 2.5 * pw); }
        }
      }
      sources().forEach(function (cc) {
        ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.arc(gx + (cc + 0.5) * cs, gy - 4, 4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'left';
      ctx.fillText('수용부', gx, gy + H * cs + 14);
      // 가운데 줄 표시
      ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(gx - 4, gy + (ROW + 1) * cs); ctx.lineTo(gx + W * cs + 4, gy + (ROW + 1) * cs); ctx.stroke(); ctx.setLineDash([]);

      // 오른쪽(또는 아래): 흐름 분포 막대
      var p = profile();
      var bx, by, bw, bh;
      if (narrow) { bx = 36; by = gy + H * cs + 40; bw = w - 50; bh = h - by - 30; }
      else { bx = gx + W * cs + 50; by = 40; bw = w - bx - 14; bh = h * 0.5; }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('빨간 점선 줄의 흐름 분포', bx, by - 12);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.stroke();
      var bwid = bw / W;
      p.prof.forEach(function (v, c) {
        var hh = p.tot > 0 ? v / p.tot * bh : 0;
        ctx.fillStyle = T.figAccent; ctx.fillRect(bx + c * bwid + 1, by + bh - hh, bwid - 2, hh);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      ctx.fillText('1.0', bx - 4, by + 4); ctx.fillText('0', bx - 4, by + bh + 4);
      ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('세포 열 (왼쪽 → 오른쪽)', bx + bw / 2, by + bh + 16);
      ctx.save(); ctx.translate(bx - 24, by + bh / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('전체 흐름 중 몫', 0, 0); ctx.restore();
      if (!narrow) {
        // 범례
        var ly = by + bh + 44;
        ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figAccent; ctx.fillRect(bx, ly - 9, 14, 10);
        ctx.fillStyle = T.figInk; ctx.fillText('세포를 지나는 흐름(진할수록 셈)', bx + 20, ly);
        ctx.fillStyle = T.figAmber; ctx.fillRect(bx, ly + 12, 14, 3);
        ctx.fillStyle = T.figInk; ctx.fillText('아래쪽 면의 수송 능력 P(PIN)', bx + 20, ly + 18);
        ctx.fillStyle = T.figMuted; ctx.fillRect(bx, ly + 28, 14, 10);
        ctx.fillStyle = T.figInk; ctx.fillText('상처(세포 제거)', bx + 20, ly + 37);
        ctx.fillStyle = T.figMuted;
        ctx.fillText('n = ' + st.n.toFixed(1) + (st.n > 1 ? '  (n > 1: 되먹임이 초선형)' : '  (n ≤ 1)'), bx, ly + 62);
      }
      rT.set(t.toFixed(0));
      rS.set(Math.round(p.share * 100) + ' %');
      rW.set(p.wide + ' 개');
    }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      for (var k = 0; k < 110; k++) step();
      draw();
      if (t > 3000) { loop.pause(); bPlay.textContent = '재생'; }
    });
    api.onResize(draw);
    api.onTheme(draw);
    reset();
    if (api.reduced) { runTo(250); bPlay.textContent = '재생'; }
    draw();
  },
});
