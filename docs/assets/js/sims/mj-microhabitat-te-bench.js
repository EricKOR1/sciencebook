/* 생태학 1 ④: 미소 서식지 작용 온도 실험대 — 난수를 쓰지 않는 결정론적 계산이다.
   하루의 기온   Ta(t) = 27 + ΔT + 7·cos(2π(t − 15)/24)              (최저 새벽, 최고 오후 3시)
   일사량        S(t)  = Smax·max(0, sin(π(t − 6)/12))                 (맑은 날 1000, 흐린 날 350 W/m²)
   순 복사 흡수  양지 Rnet″ = 0.9·S·0.7,  그늘 = 0.15 × 양지,  굴 = 0   (탐구 활동 B 의 어림)
   대류 계수     h = 5.5·√(u/d)                                        (원기둥 강제 대류 어림)
   작용 온도     Te = Ta + Rnet″/h,  굴은 하루 평균 기온으로 둔다
   선호 체온 32~38 °C, CTmax 43 °C. 세 자리 가운데 하나라도 선호 범위에 들면 그 시각은 활동 가능이다. */
Sims.register('mj-microhabitat-te-bench', {
  title: '미소 서식지 작용 온도 실험대 — 자리를 고르면 체온을 고른다',
  caption: '바위(양지)·관목 그늘·굴의 작용 온도를 Te = Ta + Rnet″/h 로 계산해 온도계로 보여 준다. 시각을 옮기면 동물 아이콘이 선호 범위(32~38 °C)에 드는 자리로 옮겨 가고, ' +
    '어느 자리도 들지 않으면 동물이 가운데로 물러나며, 아래 띠그래프에 그 시각이 과열 회피인지 저온 비활동인지, 아니면 세 자리가 선호 범위를 비껴 걸쳐 그 사이의 자리라야 가능한 때인지 표시된다. ' +
    '몸 지름을 키우면 h 가 작아져 양지가 급격히 뜨거워지고, 바람을 세게 하면 Te 가 기온에 가까워진다. 「기온 올림」을 +3 °C 로 올려 하루의 활동 가능 구간이 어떻게 줄어드는지 보자. ' +
    '순 복사 흡수는 흡수율 0.9·투영 면적 비 0.7 로, 그늘은 양지의 15 %, 굴은 하루 평균 기온으로 둔 어림이며, 몸 전체를 하나의 온도로 보고 증발 냉각과 열용량에 따른 지연은 넣지 않았다. ' +
    'h ≈ 5.5√(u/d) 는 원기둥에 대한 강제 대류 어림으로 문헌값이 4~6 에 걸치고 몸 모양에 따라 달라진다.',
  init: function (api) {
    var LO = 32, HI = 38, CTMAX = 43;
    var st = { dT: 0, u: 0.6, d: 0.06, t: 11, clear: true };

    function Ta(t) { return 27 + st.dT + 7 * Math.cos(2 * Math.PI * (t - 15) / 24); }
    function S(t) { var s = Math.sin(Math.PI * (t - 6) / 12); return s > 0 ? (st.clear ? 1000 : 350) * s : 0; }
    function hc() { return 5.5 * Math.sqrt(st.u / st.d); }
    function tes(t) {
      var sun = 0.9 * S(t) * 0.7, h = hc();
      return [Ta(t) + sun / h, Ta(t) + 0.15 * sun / h, 27 + st.dT];
    }
    function pick(v) {
      var i, best = -1;
      for (i = 0; i < 3; i++) if (v[i] >= LO && v[i] <= HI) { best = i; break; }
      return best;
    }
    function kind(t) {
      var v = tes(t), p = pick(v);
      if (p >= 0) return 1;                       /* 활동 가능 */
      var mn = Math.min(v[0], v[1], v[2]), mx = Math.max(v[0], v[1], v[2]);
      if (mn > HI) return 2;                      /* 세 자리 모두 너무 뜨겁다 — 과열 회피 */
      if (mx < LO) return 0;                      /* 세 자리 모두 너무 차다 */
      return 3;                                   /* 한쪽은 덥고 한쪽은 차다 — 세 자리로는 못 맞춘다 */
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.66; },
      label: '바위·관목 그늘·굴의 작용 온도를 온도계로 보이고, 아래 띠그래프에 하루 24시간의 활동 가능·과열 회피·저온 비활동 시간을 표시한다' });
    var ctx = cv.ctx;

    api.slider({ id: 'mj-microhabitat-te-bench-time', label: '시각 (h)', min: 0, max: 24, step: 0.25, value: st.t,
      format: function (v) { return v.toFixed(2).replace(/\.00$/, '') + ' 시'; }, onInput: function (v) { st.t = v; draw(); } });
    api.slider({ id: 'mj-microhabitat-te-bench-dt', label: '기온 올림 ΔT (°C)', min: -2, max: 8, step: 0.5, value: st.dT,
      format: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1); }, onInput: function (v) { st.dT = v; draw(); } });
    api.slider({ id: 'mj-microhabitat-te-bench-u', label: '풍속 u (m/s)', min: 0.05, max: 5, step: 0.05, value: st.u,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.u = v; draw(); } });
    api.slider({ id: 'mj-microhabitat-te-bench-d', label: '몸 지름 d (m)', min: 0.01, max: 0.5, step: 0.01, value: st.d,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; draw(); } });
    var bSky = api.button('하늘: 맑음', function () {
      st.clear = !st.clear; bSky.textContent = '하늘: ' + (st.clear ? '맑음' : '흐림'); draw();
    }, { primary: true });

    var rA = api.readout('기온과 일사량');
    var rH = api.readout('대류 계수 h (W/(m²·°C))');
    var rP = api.readout('지금 머물 수 있는 자리');
    var rT = api.readout('하루 활동 가능 시간');

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var bandH = 66, sceneH = h - bandH - 28;
      scene(T, 8, 6, w - 16, sceneH, narrow);
      band(T, 8, sceneH + 16, w - 16, bandH);
      var v = tes(st.t), p = pick(v), i, cnt = 0;
      for (i = 0; i < 96; i++) if (kind(i / 4) === 1) cnt++;
      rA.set('기온 ' + Ta(st.t).toFixed(1) + ' °C · 일사량 ' + Math.round(S(st.t)) + ' W/m²');
      rH.set(hc().toFixed(1) + (hc() < 4 ? '  — 강제 대류 어림이 쓸 수 있는 범위보다 작다(실제로는 자연 대류가 바닥을 만들어 Te 가 이만큼 오르지 않는다)' : ''));
      var kn = kind(st.t);
      rP.set(p < 0 ? ['없음 — 세 자리 모두 너무 차다', '', '없음 — 세 자리 모두 너무 뜨겁다', '없음 — 한쪽은 덥고 한쪽은 차다(사이 자리라야 가능)'][kn]
        : ['양지 바위', '관목 그늘', '굴속'][p] + ' (Te ' + v[p].toFixed(1) + ' °C)');
      rT.set((cnt / 4).toFixed(1) + ' 시간 / 24 시간');
    }

    /* ── 풍경과 온도계 ── */
    function scene(T, x0, y0, w, h, narrow) {
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.4; ctx.fillRect(x0, y0, w, h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
      var v = tes(st.t), p = pick(v);
      var gy = y0 + h * 0.52, sw = w / 3;
      /* 해 */
      var day = S(st.t) > 0;
      var sx = x0 + w * (0.12 + 0.76 * Math.min(1, Math.max(0, (st.t - 6) / 12)));
      var sy = y0 + h * 0.26 - (day ? h * 0.15 * Math.sin(Math.PI * (st.t - 6) / 12) : -h * 0.08);
      ctx.beginPath(); ctx.arc(sx, sy, 11, 0, 2 * Math.PI);
      ctx.fillStyle = day ? T.figSoftAmber : T.figPanel; ctx.fill();
      ctx.strokeStyle = day ? T.figAmber : T.figMuted; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText(day ? (st.clear ? '맑음' : '흐림') : '밤', sx, sy - 16);
      /* 지면 */
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0 + 6, gy); ctx.lineTo(x0 + w - 6, gy); ctx.stroke();
      var names = ['양지 바위', '관목 그늘', '굴속'];
      for (var i = 0; i < 3; i++) {
        var cx = x0 + sw * (i + 0.5);
        /* 자리 그림 */
        ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.35;
        if (i === 0) { ctx.beginPath(); ctx.moveTo(cx - 34, gy); ctx.lineTo(cx - 22, gy - 20); ctx.lineTo(cx + 22, gy - 20); ctx.lineTo(cx + 34, gy); ctx.closePath(); ctx.fill(); }
        if (i === 1) {
          ctx.globalAlpha = 1; ctx.fillStyle = T.figSoftGreen;
          ctx.beginPath(); ctx.arc(cx, gy - 34, 24, Math.PI, 2 * Math.PI); ctx.fill();
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.4; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, gy - 34); ctx.lineTo(cx, gy); ctx.stroke();
        }
        if (i === 2) {
          ctx.globalAlpha = 1; ctx.fillStyle = T.figPanel;
          ctx.beginPath(); ctx.arc(cx, gy + 16, 20, Math.PI, 2 * Math.PI, true); ctx.fill();
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.stroke();
        }
        ctx.globalAlpha = 1;
        /* 온도계 */
        var th = Math.min(80, h * 0.26), tx = cx, ty = y0 + h - 62 - Math.min(80, h * 0.26);
        var lo = 10, hi = 70, val = Math.max(lo, Math.min(hi, v[i]));
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2;
        roundRect(tx - 8, ty, 16, th, 8); ctx.fill(); ctx.stroke();
        var fh = th * (val - lo) / (hi - lo);
        var col = v[i] > CTMAX ? T.figRed : (v[i] >= LO && v[i] <= HI ? T.figGreen : T.figBlue);
        ctx.fillStyle = col; roundRect(tx - 5, ty + th - fh, 10, fh, 5); ctx.fill();
        ctx.beginPath(); ctx.arc(tx, ty + th + 8, 9, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill();
        ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(v[i].toFixed(1) + ' °C', tx, ty - 6);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText(names[i], tx, ty + th + 27);
        if (v[i] > CTMAX) { ctx.fillStyle = T.figRed; ctx.font = '600 11px ' + T.fontBody; ctx.fillText('CTmax 넘음', tx, ty + th + 41); }
        /* 동물 아이콘 */
        if (p === i) animal(T, cx, gy - 8, true);
      }
      if (p < 0) {
        animal(T, x0 + w / 2, gy - 8, false);
        ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('활동 불가 — 어느 자리도 선호 범위에 들지 않는다', x0 + w / 2, gy - 74);
      }
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('선호 체온 32~38 °C · CTmax 43 °C · 굴은 하루 평균 기온으로 둔다', x0 + 8, y0 + h - 7);
    }

    function animal(T, x, y, ok) {
      ctx.fillStyle = ok ? T.figSoftGreen : T.figPanel;
      ctx.strokeStyle = ok ? T.figGreen : T.figMuted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(x, y, 18, 7.5, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x - 19, y - 3, 7, 5.5, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 17, y); ctx.lineTo(x + 32, y - 4); ctx.stroke();
      ctx.beginPath(); ctx.arc(x - 21, y - 4, 1.3, 0, 2 * Math.PI); ctx.fillStyle = ok ? T.figGreen : T.figMuted; ctx.fill();
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }

    /* ── 하루 24시간 띠그래프 ── */
    function band(T, x0, y0, w, h) {
      var L = x0 + 6, R = x0 + w - 6, by = y0 + 16, bh = 18;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText('하루 24시간', L, y0 + 10);
      var cols = [T.figBlue, T.figGreen, T.figRed, T.figViolet], labs = ['저온 비활동', '활동 가능', '과열 회피', '사이 자리 필요'];
      for (var i = 0; i < 96; i++) {
        var k = kind(i / 4);
        ctx.fillStyle = cols[k]; ctx.globalAlpha = 0.85;
        ctx.fillRect(L + (R - L) * i / 96, by, (R - L) / 96 + 0.6, bh);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, by, R - L, bh);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      [0, 6, 12, 18, 24].forEach(function (t) {
        ctx.fillStyle = T.figMuted;
        ctx.fillText(String(t), L + (R - L) * t / 24, by + bh + 13);
      });
      /* 현재 시각 표시 */
      var cx = L + (R - L) * st.t / 24;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, by - 5); ctx.lineTo(cx, by + bh + 3); ctx.stroke();
      /* 범례 */
      ctx.textAlign = 'left';
      var step = Math.min(104, (R - L) / 4), lx = L + Math.max(0, (R - L - step * 4) / 2);
      for (var j = 0; j < 4; j++) {
        ctx.fillStyle = cols[j]; ctx.globalAlpha = 0.85; ctx.fillRect(lx, by + bh + 19, 12, 9); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figMuted; ctx.fillText(labs[j], lx + 16, by + bh + 28);
        lx += step;
      }
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
