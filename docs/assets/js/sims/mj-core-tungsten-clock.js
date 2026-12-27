/* 지구화학 4 ⑭: 핵이 생긴 때와 맨틀의 텅스텐 — 단번에 평형을 이루는 모형 */
(function () {
  'use strict';
  var LAM = 7.79e-8, HF0 = 1.02e-4, QC = 1.2, W0 = 0.865, OBS = 1.9, M = 1e6;     // λ(¹⁸²Hf) /년, 처음 ¹⁸²Hf/¹⁸⁰Hf, 콘드라이트의 ¹⁸⁰Hf/¹⁸⁴W, ¹⁸²W/¹⁸⁴W, 관측값
  function hf(t) { return HF0 * Math.exp(-LAM * t * M); }                          // t: 첫 고체 뒤 앞으로 잰 시간(백만 년)
  function dEps(t, tc, q) { return t < tc ? 0 : (hf(tc) - hf(t)) * (q - QC) / W0 * 1e4; }
  function now(tc, q) { return hf(tc) * (q - QC) / W0 * 1e4; }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { hf: hf, dEps: dEps, now: now }; return; }

  var ID = 'mj-core-tungsten-clock', TM = 160;
  Sims.register(ID, {
    title: '핵 형성과 텅스텐 — 이른 핵일수록 맨틀에 흔적을 크게 남긴다',
    caption: '핵이 생긴 때를 옮기며 맨틀의 곡선이 어디까지 오르는지 보자. 핵이 생기기 전에는 맨틀과 콘드라이트가 같은 비로 자라 차이가 0 이다. 핵이 W 를 데려간 뒤에는 그때 남아 있던 ¹⁸²Hf 만큼만 차이가 벌어진다. 늦을수록 남은 ¹⁸²Hf 가 적어 차이가 0 으로 간다. 두 막대를 함께 움직여 관측값의 가로 점선에 맞는 짝이 하나가 아님도 확인해 보자. 핵이 단번에 생기고 맨틀 전체의 W 가 금속과 평형을 이루었다고 본 모형이다. 여러 번의 충돌로 자란 실제 지구에서는 답이 달라진다. 세로축은 콘드라이트를 0 으로 놓았고, 아래 칸의 세로 눈금은 값에 맞추어 바뀐다.',
    init: function (api) {
      var S = { tc: 10, q: 20 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.7; }, label: '위 칸은 하프늄 182 의 붕괴, 아래 칸은 맨틀과 콘드라이트의 텅스텐 동위 원소 차이' }), ctx = cv.ctx;
      var rH = api.readout('핵이 생길 때 남은 ¹⁸²Hf '), rN = api.readout('지금의 차이 Δε(W) '), rC = api.readout('관측값 1.9 와 견주면 ');
      api.slider({ id: ID + '-tc', label: '핵이 생긴 때 (첫 고체 뒤)', min: 0, max: 100, step: 1, value: S.tc, format: function (v) { return v === 0 ? '0년' : v === 100 ? '1억 년' : v * 100 + '만 년'; }, onInput: function (v) { S.tc = v; draw(); } });
      api.slider({ id: ID + '-q', label: '맨틀의 ¹⁸⁰Hf/¹⁸⁴W', min: 10, max: 40, step: 0.5, value: S.q, format: function (v) { return v.toFixed(1) + ' (콘드라이트 1.2)'; }, onInput: function (v) { S.q = v; draw(); } });
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, n = now(S.tc, S.q), small = w < 560, k;
        rH.set((hf(S.tc) / HF0 * 100).toFixed(hf(S.tc) / HF0 < 0.01 ? 2 : 1) + ' %'); rN.set('+' + n.toFixed(n < 1 ? 2 : 1));
        rC.set(Math.abs(n - OBS) < 0.06 ? '거의 같다' : n > OBS ? '더 크다 (이 모형에서는 핵이 너무 이르다)' : '더 작다 (이 모형에서는 핵이 너무 늦다)');
        ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = 48, R = w - (small ? 46 : 62), h1 = (h - 104) * 0.36, a = { y: 24, h: h1 }, b = { y: 24 + h1 + 34, h: h - 104 - h1 };
        var ym = [3, 6, 12, 25, 50].filter(function (v) { return v >= n * 1.08; })[0], ys = { 3: 1, 6: 2, 12: 4, 25: 5, 50: 10 }[ym], lo = -0.06 * ym;
        var X = function (t) { return L + (R - L) * t / TM; }, Y1 = function (v) { return a.y + a.h * (1 - v / 1.1); }, Y2 = function (v) { return b.y + b.h * (1 - (v - lo) / (ym - lo)); };
        [a, b].forEach(function (r) { ctx.fillStyle = T.figPanel; ctx.fillRect(L, r.y, R - L, r.h); });
        ctx.font = '11px ' + T.fontBody; ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted;
        ctx.textAlign = 'center'; for (k = 0; k <= TM; k += small ? 40 : 20) { seg(X(k), a.y, X(k), a.y + a.h); seg(X(k), b.y, X(k), b.y + b.h); ctx.fillText(String(k), X(k), b.y + b.h + 14); }
        ctx.textAlign = 'right'; [0, 0.5, 1].forEach(function (v) { seg(L, Y1(v), R, Y1(v)); ctx.fillText(v.toFixed(1), L - 5, Y1(v) + 4); });
        for (k = 0; k <= ym; k += ys) { seg(L, Y2(k), R, Y2(k)); ctx.fillText((k ? '+' : '') + k, L - 5, Y2(k) + 4); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; [a, b].forEach(function (r) { ctx.strokeRect(L, r.y, R - L, r.h); });
        // 붕괴 곡선: 핵이 생긴 뒤에 붕괴할 몫을 칠한다
        ctx.beginPath(); ctx.moveTo(X(S.tc), Y1(0)); for (k = S.tc; k <= TM; k += 1) ctx.lineTo(X(k), Y1(hf(k) / 1e-4)); ctx.lineTo(X(TM), Y1(0)); ctx.closePath(); ctx.fillStyle = T.figSoftAmber; ctx.fill();
        curve(function (t) { return Y1(hf(t) / 1e-4); }, 0, T.figAmber, 2.4);
        // 핵이 생긴 때
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); seg(X(S.tc), a.y, X(S.tc), b.y + b.h); ctx.setLineDash([]);
        dot(X(S.tc), Y1(hf(S.tc) / 1e-4), T.figAmber);
        // 차이
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([8, 5]); seg(L, Y2(OBS), R, Y2(OBS)); ctx.setLineDash([]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; seg(L, Y2(0), R, Y2(0));
        curve(function (t) { return Y2(dEps(t, S.tc, S.q)); }, 0, T.figBlue, 3);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 4; seg(R + 2, Y2(n), R + 14, Y2(n));
        lab('지금', R + 16, Y2(n) + 4, 'left');
        lab(small ? '¹⁸²Hf/¹⁸⁰Hf (×10⁻⁴)' : '¹⁸²Hf/¹⁸⁰Hf (×10⁻⁴) — 핵이 생긴 뒤 붕괴할 몫을 칠했다', L, a.y - 8, 'left');
        lab('콘드라이트와의 차이 Δε(W) (만분율)', L, b.y - 8, 'left');
        lab('첫 고체 뒤 흐른 시간 (백만 년)', (L + R) / 2, b.y + b.h + 32, 'center');
        lab('핵이 생김', X(S.tc) + (S.tc > 80 ? -6 : 6), a.y + 15, S.tc > 80 ? 'right' : 'left');
        lab('관측값 +1.9', R - 6, Y2(OBS) + (Math.abs(n - OBS) < 0.12 * ym && n > OBS ? 15 : -7), 'right');
        lab('콘드라이트 (0)', L + 6 + (S.tc < 40 ? X(S.tc) - L : 0), Y2(0) - 6, 'left');
        var tl = S.tc + 14; if (n > 0.12 * ym) lab('맨틀', X(tl) + 8, Y2(dEps(tl, S.tc, S.q)) + 16, 'left');
        function lab(t, x, y, al) { ctx.font = '12px ' + T.fontBody; ctx.textAlign = al; ctx.lineWidth = 3.5; ctx.strokeStyle = T.figPanel; ctx.strokeText(t, x, y); ctx.fillStyle = T.figInk; ctx.fillText(t, x, y); }
        function curve(f, t0, c, lw) { ctx.beginPath(); for (var i = 0; i <= 640; i++) { var t = t0 + (TM - t0) * i / 640; if (i) ctx.lineTo(X(t), f(t)); else ctx.moveTo(X(t), f(t)); } ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); }
        function dot(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke(); }
      }
      function seg(p, q, r, s) { ctx.beginPath(); ctx.moveTo(p, q); ctx.lineTo(r, s); ctx.stroke(); }
      api.onResize(draw); draw();
    },
  });
})();
