/* 광물·암석학 8 — 섭입한 대륙 지각의 에클로자이트화와 부력 */
Sims.register('mj-eclogite-buoyancy', {
  title: '에클로자이트화와 부력 — 어디까지 반응하면 가라앉는가',
  caption: '에클로자이트가 된 부피 분율 f 와 두 밀도를 바꿔 보자. 평균 밀도 ρ = (1−f)·ρ(지각) + f·ρ(에클로자이트)가 둘레 맨틀의 밀도를 넘는 순간 부력의 방향이 뒤집힌다. 기본값(지각 2.75, 맨틀 3.30, 에클로자이트 3.50 g/cm³)에서 부력이 0이 되는 분율은 약 0.73(0.55/0.75 = 0.733)이다. 「부력이 0 이 되는 f 로 맞추기」를 누르면 막대 끝이 기준선에 정확히 닿고 조각이 멈춘다. 지각의 처음 밀도는 대륙 지각(2.6~2.8)에서 해양 지각(약 3.0)까지 바꿀 수 있다. 오른쪽 어림 속도는 지름 10 km 덩어리가 점성 10²⁰ Pa·s 의 맨틀 속을 움직인다고 본 스토크스 어림이며, 실제 되돌아옴은 섭입 통로의 흐름과 변형이 함께 정한다. 밀도는 예제 12 의 모형 값이다.',
  init: function (api) {
    var RHO_ECL = 3.50;
    var state = { f: 0.30, rc: 2.75, rm: 3.30 };

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.30 : 0.58; },
      label: '평균 밀도 막대와 맨틀 밀도 기준선, 그리고 깊이 단면 위 지각 조각의 움직임',
    });
    var ctx = cv.ctx;

    var rAvg = api.readout('평균 밀도');
    var rState = api.readout('부력의 방향');
    var rFc = api.readout('부력이 0 이 되는 분율');
    var rV = api.readout('어림 속도');

    var sF = api.slider({
      id: 'mj-ecl-f', label: '에클로자이트화된 부피 분율 f', min: 0, max: 1, step: 0.001, value: state.f,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { state.f = v; upd(); },
    });
    api.button('부력이 0 이 되는 f 로 맞추기', function () {
      var fc = fCrit();
      if (fc === null || fc < 0 || fc > 1) return;
      sF.set(Math.round(fc * 1000) / 1000); state.f = fc; upd();
    });
    api.slider({
      id: 'mj-ecl-rc', label: '지각의 처음 밀도', min: 2.6, max: 3.0, step: 0.01, value: state.rc,
      format: function (v) { return v.toFixed(2) + ' g/cm³'; },
      onInput: function (v) { state.rc = v; upd(); },
    });
    api.slider({
      id: 'mj-ecl-rm', label: '둘레 맨틀의 밀도', min: 3.2, max: 3.4, step: 0.01, value: state.rm,
      format: function (v) { return v.toFixed(2) + ' g/cm³'; },
      onInput: function (v) { state.rm = v; upd(); },
    });

    function rhoAvg() { return (1 - state.f) * state.rc + state.f * RHO_ECL; }
    function fCrit() {
      if (RHO_ECL <= state.rc) return null;
      return (state.rm - state.rc) / (RHO_ECL - state.rc);
    }
    /* 부력의 방향: +1 가라앉음, −1 떠오름, 0 중립. 중립 판정을 먼저 한다 */
    function dir() {
      /* 읽은값이 소수 셋째 자리까지이므로, 그 자리에서 맨틀 밀도와 같으면 중립으로 본다 */
      var d = rhoAvg() - state.rm;
      if (Math.abs(d) < 6e-4) return 0;
      return d > 0 ? 1 : -1;
    }
    function speed() {
      /* 스토크스 어림: v = 2 Δρ g a² / (9 η), a = 5 km, η = 1e20 Pa·s */
      var dr = (rhoAvg() - state.rm) * 1000;      /* kg/m³ */
      var v = 2 * dr * 9.81 * Math.pow(5000, 2) / (9 * 1e20);   /* m/s */
      return v * 3.156e7 * 100;                   /* cm/yr */
    }

    function geom() {
      var w = cv.w, h = cv.h, stacked = w < 620;
      return stacked
        ? { bar: { x: 10, y: 6, w: w - 20, h: 214 }, sec: { x: 10, y: 222, w: w - 20, h: h - 228 },
            stacked: true }
        : { bar: { x: 8, y: 10, w: w * 0.50 - 16, h: h - 20 },
            sec: { x: w * 0.52, y: 10, w: w * 0.48 - 16, h: h - 20 }, stacked: false };
    }

    function draw() {
      var T = api.tokens(), g = geom();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.textBaseline = 'middle';
      drawBar(T, g.bar);
      drawSection(T, g.sec);
    }

    function drawBar(T, b) {
      var lo = 2.5, hi = 3.6;
      var x0 = b.x + 18, x1 = b.x + b.w - 18;
      function X(r) { return x0 + (r - lo) / (hi - lo) * (x1 - x0); }
      var top0 = b.y + Math.max(6, (b.h - 206) / 2);
      var yb = top0 + 56, bh = 32;
      ctx.font = '13px ' + (T.fontBody || 'sans-serif');
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('평균 밀도 (g/cm\u00b3)', b.x + 18, top0 + 12);

      /* 눈금 */
      ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      for (var r = 2.6; r <= 3.601; r += 0.2) {
        ctx.beginPath(); ctx.moveTo(X(r), yb + bh + 4); ctx.lineTo(X(r), yb + bh + 10); ctx.stroke();
        ctx.fillText(r.toFixed(1), X(r), yb + bh + 22);
      }

      /* 막대 */
      var ra = rhoAvg(), dd = dir(), sink = dd > 0;
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(x0, yb, x1 - x0, bh); ctx.fill(); ctx.stroke();
      ctx.fillStyle = dd === 0 ? T.figSoftAmber : (sink ? T.figSoftRed : T.figSoftBlue);
      ctx.strokeStyle = dd === 0 ? T.figInk : (sink ? T.figRed : T.figBlue); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(x0, yb, Math.max(2, X(ra) - x0), bh); ctx.fill(); ctx.stroke();

      /* 맨틀 기준선 */
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(X(state.rm), yb - 22); ctx.lineTo(X(state.rm), yb + bh + 2); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.fillText('맨틀 ' + state.rm.toFixed(2), X(state.rm), yb - 30);

      /* 양 끝 표시 */
      ctx.fillStyle = T.figMuted; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
      ctx.textAlign = 'center';
      ctx.fillText('지각 ' + state.rc.toFixed(2), X(state.rc), yb + bh + 40);
      ctx.textAlign = 'right';
      ctx.fillText('에클로자이트 ' + RHO_ECL.toFixed(2), x1, yb + bh + 40);

      /* 판정 */
      ctx.textAlign = 'left';
      ctx.font = '15px ' + (T.fontBody || 'sans-serif');
      ctx.fillStyle = dd === 0 ? T.figInk : (sink ? T.figRed : T.figBlue);
      ctx.fillText(dd === 0 ? '중립 (부력 0)' : (sink ? '가라앉음' : '떠오름'), b.x + 18, yb + bh + 66);
      ctx.font = '12.5px ' + (T.fontBody || 'sans-serif');
      ctx.fillStyle = T.figInk;
      ctx.fillText('\u03c1 = (1 \u2212 f)\u00b7' + state.rc.toFixed(2) + ' + f\u00b7' + RHO_ECL.toFixed(2)
        + ' = ' + ra.toFixed(3), b.x + 18, yb + bh + 90);
      var fc = fCrit();
      ctx.fillText('부력이 0 이 되는 f = '
        + (fc === null ? '없음' : fc.toFixed(3) + ' (약 ' + fc.toFixed(2) + ')'),
        b.x + 18, yb + bh + 110);
    }

    function drawSection(T, b) {
      var top = b.y + 26, bot = b.y + b.h - 34, Dmax = 150;
      function Y(d) { return top + d / Dmax * (bot - top); }
      ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(b.x + 44, top, b.w - 60, bot - top); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var d = 0; d <= 150; d += 50) {
        ctx.beginPath(); ctx.moveTo(b.x + 38, Y(d)); ctx.lineTo(b.x + 44, Y(d));
        ctx.strokeStyle = T.figLine; ctx.stroke();
        ctx.fillText(String(d), b.x + 34, Y(d));
      }
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('깊이 (km)', b.x + 6, top - 14);

      /* 기준 깊이 */
      [[100, '코에사이트', 'figBlue'], [130, '다이아몬드', 'figViolet']].forEach(function (q) {
        ctx.save(); ctx.strokeStyle = T[q[2]]; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(b.x + 44, Y(q[0])); ctx.lineTo(b.x + b.w - 16, Y(q[0])); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = T[q[2]]; ctx.textAlign = 'right'; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
        ctx.fillText(q[1] + ' 안정', b.x + b.w - 20, Y(q[0]) - 9);
      });

      /* 지각 조각 — 깊이 100 km 에 둔다 */
      var cx = b.x + (b.w - 16 + 44) / 2, cy = Y(100);
      var dd = dir(), sink = dd > 0;
      ctx.fillStyle = dd === 0 ? T.figSoftAmber : (sink ? T.figSoftRed : T.figSoftBlue);
      ctx.strokeStyle = dd === 0 ? T.figInk : (sink ? T.figRed : T.figBlue); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.rect(cx - 34, cy - 15, 68, 30); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
      ctx.fillText('지각 조각', cx, cy);

      /* 화살표 — 중립이면 그리지 않는다 */
      if (dd === 0) {
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '12px ' + (T.fontBody || 'sans-serif');
        ctx.fillText('0.00 cm/년 \u2014 멈춤 (중립)', cx, cy - 28);
        ctx.fillStyle = T.figMuted; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
        ctx.fillText('스토크스 어림 (지름 10 km, 점성 10²⁰ Pa·s)', cx, bot + 18);
        return;
      }
      var v = speed(), up = v < 0;
      var len = Math.min(60, 14 + Math.abs(v) * 16);
      var ya = up ? cy - 20 : cy + 20, yb2 = up ? cy - 20 - len : cy + 20 + len;
      ctx.save();
      ctx.strokeStyle = up ? T.figBlue : T.figRed; ctx.fillStyle = up ? T.figBlue : T.figRed;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, ya); ctx.lineTo(cx, yb2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, yb2 + (up ? -8 : 8));
      ctx.lineTo(cx - 7, yb2); ctx.lineTo(cx + 7, yb2);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '12px ' + (T.fontBody || 'sans-serif');
      ctx.fillText(Math.abs(v).toFixed(2) + ' cm/년 ' + (up ? '위로' : '아래로'),
        cx, up ? yb2 - 16 : yb2 + 18);
      ctx.fillStyle = T.figMuted; ctx.font = '11.5px ' + (T.fontBody || 'sans-serif');
      ctx.fillText('스토크스 어림 (지름 10 km, 점성 10²⁰ Pa·s)', cx, bot + 18);
    }

    function upd() {
      var ra = rhoAvg(), fc = fCrit();
      rAvg.set(ra.toFixed(3) + ' g/cm³');
      var dd = dir();
      rState.set(dd === 0 ? '0 (중립)' : (dd > 0 ? '아래로 (가라앉음)' : '위로 (떠오름)'));
      rFc.set(fc === null ? '없음' : fc.toFixed(3) + ' (약 ' + fc.toFixed(2) + ')');
      rV.set(dd === 0 ? '0.00 cm/년 (멈춤)' : Math.abs(speed()).toFixed(2) + ' cm/년 ' + (dd > 0 ? '아래로' : '위로'));
      draw();
    }

    api.onResize(draw);
    api.onTheme(draw);
    upd();
  },
});
