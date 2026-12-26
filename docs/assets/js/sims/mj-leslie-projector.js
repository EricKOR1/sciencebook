/* 생태학 2 ⑨ 레슬리 행렬 투영기: 생명표에서 만든 투영 행렬을 되풀이 곱해 안정 연령 분포로 수렴하는 모습과
   으뜸 고윳값 λ, 번식 가치 v, 성분별 탄성도를 함께 본다. 기본값은 예제 8 의 생명표. */
Sims.register('mj-leslie-projector', {
  title: '레슬리 행렬 투영기 — 어떤 연령 분포에서 출발해도 같은 모양으로 수렴한다',
  caption: '슬라이더로 번식 성분 F 와 생존 확률 P 를 바꾸면 으뜸 고윳값 λ, 안정 연령 분포 w, 번식 가치 v, 성분별 탄성도가 곧바로 다시 계산된다. ' +
    '기본값은 예제 8 의 생명표(F1 = 0.60, F2 = F3 = 0.90, P1 = 0.50, P2 = 0.333)이고 출발 벡터는 (100, 0, 0) 이라 처음에는 안정 연령 분포가 아니다 — ' +
    '"한 해 진행"이나 "재생"을 눌러 연령 구성 막대가 점선(안정 분포)으로 다가가는 과정을 보자. 출발 벡터를 바꾸어도 수렴하는 모양과 λ 는 같다. ' +
    '탄성도의 합은 언제나 1 이며, 번식 성분 탄성도의 합은 번식하는 어미의 평균 나이의 역수다. 밀도 의존·환경 변동·수컷은 넣지 않은 결정론적 모형이고, 암컷만 센다.',
  init: function (api) {
    var MAXC = 5, TMAX = 40;
    var DEF_F = [0.60, 0.90, 0.90, 0.90, 0.60];
    var DEF_P = [0.50, 1 / 3, 0.30, 0.20];
    var par = { nc: 3, F: DEF_F.slice(), P: DEF_P.slice(), n0: [100, 0, 0, 0, 0], log: false };
    var tCur = 0, traj = [], ana = null;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.60 : 0.66; },
      label: '왼쪽: 연령 계급별 개체 수의 시간 변화. 오른쪽: 현재 연령 구성 비율과 안정 연령 분포. 아래: 성분별 탄성도 막대',
    });
    var ctx = cv.ctx;
    var rLam = api.readout('λ ');
    var rR = api.readout('r = ln λ ');
    var rW = api.readout('안정 연령 분포 w ');
    var rV = api.readout('번식 가치 v ');
    var rE = api.readout('탄성도 합 ');
    var rT = api.readout('진행 ');

    function f2(v) { return v.toFixed(2); }
    function f3(v) { return v.toFixed(3); }

    /* ── 조작 ───────────────────────────────── */
    var gC = api.group();
    var bN = [];
    [3, 4, 5].forEach(function (k) {
      bN.push(api.button('연령 계급 ' + k + '개', function () {
        par.nc = k;
        par.n0 = [0, 0, 0, 0, 0]; par.n0[0] = 100;
        syncSliders(); reset();
      }, { toggle: true, pressed: k === 3, parent: gC }));
    });

    var sF = [], sP = [];
    for (var i = 0; i < MAXC; i++) {
      (function (i) {
        sF.push(api.slider({
          id: 'mj-leslie-projector-f' + (i + 1), label: '번식 성분 F' + (i + 1),
          min: 0, max: 5, step: 0.01, value: DEF_F[i],
          format: function (v) { return f2(v); },
          onInput: function (v) { par.F[i] = v; recompute(); },
        }));
      })(i);
    }
    for (var j = 0; j < MAXC - 1; j++) {
      (function (j) {
        sP.push(api.slider({
          id: 'mj-leslie-projector-p' + (j + 1), label: '생존 확률 P' + (j + 1),
          min: 0, max: 1, step: 0.001, value: DEF_P[j],
          format: function (v) { return f3(v); },
          onInput: function (v) { par.P[j] = v; recompute(); },
        }));
      })(j);
    }

    var gV = api.group();
    api.button('출발: 어린 개체만', function () { setStart('young'); }, { parent: gV });
    api.button('출발: 늙은 개체만', function () { setStart('old'); }, { parent: gV });
    api.button('출발: 고르게', function () { setStart('even'); }, { parent: gV });

    var gB = api.group();
    var bPlay = api.button('재생', function () {
      if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; }
      else { if (tCur >= TMAX) tCur = 0; loop.play(); bPlay.textContent = '멈춤'; }
    }, { primary: true, parent: gB });
    api.button('한 해 진행', function () { tCur = Math.min(TMAX, tCur + 1); info(); draw(); }, { parent: gB });
    api.button('처음으로', function () { tCur = 0; info(); draw(); }, { parent: gB });
    var bLog = api.button('세로축 로그', function () {
      par.log = !par.log; bLog.setAttribute('aria-pressed', String(par.log)); draw();
    }, { toggle: true, pressed: false, parent: gB });
    api.button('기본값', function () {
      par.nc = 3; par.F = DEF_F.slice(); par.P = DEF_P.slice();
      par.n0 = [100, 0, 0, 0, 0];
      syncSliders(); reset();
    }, { parent: gB });

    function setStart(kind) {
      var n = [0, 0, 0, 0, 0], k;
      if (kind === 'young') { n[0] = 100; }
      else if (kind === 'old') { n[par.nc - 1] = 100; }
      else { for (k = 0; k < par.nc; k++) n[k] = Math.round(100 / par.nc); }
      par.n0 = n; reset();
    }
    function syncSliders() {
      var i, keepF = par.F.slice(), keepP = par.P.slice();   /* set() 은 onInput 을 부르므로 눈금에 걸린 값이 par 로 새는 것을 막는다 */
      for (i = 0; i < MAXC; i++) {
        sF[i].set(par.F[i]);
        sF[i].input.parentNode.style.display = i < par.nc ? '' : 'none';
      }
      for (i = 0; i < MAXC - 1; i++) {
        sP[i].set(par.P[i]);
        sP[i].input.parentNode.style.display = i < par.nc - 1 ? '' : 'none';
      }
      par.F = keepF; par.P = keepP;
      bN.forEach(function (b, k) { b.setAttribute('aria-pressed', String(par.nc === k + 3)); });
    }

    /* ── 모형 ───────────────────────────────── */
    function mul(n) {
      var out = [], i, s = 0;
      for (i = 0; i < par.nc; i++) s += par.F[i] * n[i];
      out.push(s);
      for (i = 1; i < par.nc; i++) out.push(par.P[i - 1] * n[i - 1]);
      return out;
    }
    function mulT(x) {   /* 왼쪽 고유 벡터용: L 의 전치 */
      var out = [], i;
      for (i = 0; i < par.nc; i++) {
        var s = par.F[i] * x[0];
        if (i < par.nc - 1) s += par.P[i] * x[i + 1];
        out.push(s);
      }
      return out;
    }
    function power(fn) {
      var x = [], i, lam = 1;
      for (i = 0; i < par.nc; i++) x.push(1);
      for (var k = 0; k < 4000; k++) {
        var y = fn(x), s = 0;
        for (i = 0; i < par.nc; i++) s += y[i];
        if (!(s > 1e-300)) return null;
        lam = s;
        for (i = 0; i < par.nc; i++) x[i] = y[i] / s;
      }
      return { lam: lam, vec: x };
    }
    function analyse() {
      var R = power(mul), Lf = power(mulT);
      if (!R || !Lf) return null;
      var w = R.vec.slice(), v = Lf.vec.slice(), i, lam = R.lam, dot = 0;
      for (i = 0; i < par.nc; i++) dot += v[i] * w[i];
      var eF = [], eP = [], sum = 0;
      for (i = 0; i < par.nc; i++) {
        var e = par.F[i] * v[0] * w[i] / (lam * dot);
        eF.push(e); sum += e;
      }
      for (i = 0; i < par.nc - 1; i++) {
        var e2 = par.P[i] * v[i + 1] * w[i] / (lam * dot);
        eP.push(e2); sum += e2;
      }
      var vn = v.slice();
      if (vn[0] > 0) for (i = 0; i < par.nc; i++) vn[i] = v[i] / v[0];
      return { lam: lam, w: w, v: vn, eF: eF, eP: eP, sum: sum };
    }
    function build() {
      traj = [par.n0.slice(0, par.nc)];
      for (var t = 0; t < TMAX; t++) traj.push(mul(traj[traj.length - 1]));
      ana = analyse();
    }
    function recompute() { build(); info(); draw(); }
    function reset() { tCur = 0; build(); info(); draw(); }

    function info() {
      if (!ana) {
        rLam.set('0 — 되먹임 고리가 끊겼다');
        rR.set('—'); rW.set('—'); rV.set('—'); rE.set('—'); rT.set('—');
        return;
      }
      rLam.set(ana.lam.toFixed(4));
      rR.set(ana.lam > 0 ? Math.log(ana.lam).toFixed(4) + ' /기간' : '—');
      rW.set('(' + ana.w.map(f3).join(', ') + ')');
      rV.set('(' + ana.v.map(f3).join(', ') + ')');
      var fs = ana.eF.reduce(function (a, b) { return a + b; }, 0);
      rE.set(ana.sum.toFixed(3) + '  (번식 ' + fs.toFixed(3) + ' + 생존 ' + (ana.sum - fs).toFixed(3) + ')');
      var n = traj[tCur], tot = n.reduce(function (a, b) { return a + b; }, 0);
      var dev = 0;
      if (tot > 0 && ana) for (var i = 0; i < par.nc; i++) dev = Math.max(dev, Math.abs(n[i] / tot - ana.w[i]));
      rT.set(tCur + ' 년 — 안정 분포와의 최대 차이 ' + (tot > 0 ? (100 * dev).toFixed(1) + ' %p' : '—'));
    }

    /* ── 그리기 ─────────────────────────────── */
    function classColor(T, i) {
      return [T.figBlue, T.figAmber, T.figGreen, T.figViolet, T.figTeal][i % 5];
    }
    function panel(T, x, y, w, h, title) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(title, x + 8, y + 15);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      var narrow = w < 560;
      var tsR, cpR, elR;
      if (narrow) {
        tsR = [6, 6, w - 12, h * 0.40 - 10];
        cpR = [6, h * 0.40 + 2, w - 12, h * 0.31 - 8];
        elR = [6, h * 0.71 + 4, w - 12, h * 0.29 - 10];
      } else {
        tsR = [6, 6, w * 0.56 - 10, h * 0.62 - 10];
        cpR = [w * 0.57, 6, w * 0.43 - 12, h * 0.62 - 10];
        elR = [6, h * 0.63, w - 12, h * 0.37 - 8];
      }
      drawTS(T, tsR[0], tsR[1], tsR[2], tsR[3]);
      drawComp(T, cpR[0], cpR[1], cpR[2], cpR[3]);
      drawElas(T, elR[0], elR[1], elR[2], elR[3]);
    }
    function drawTS(T, X, Y, W, H) {
      panel(T, X, Y, W, H, '연령 계급별 개체 수');
      var pl = X + 50, pr = X + W - 10, pt = Y + 26, pb = Y + H - 34;
      function fmt(v) {
        if (!isFinite(v)) return '—';
        if (v === 0) return '0';
        var ref = par.log ? v : hi;              /* 로그 눈금은 눈금마다 단위를 따로 고른다 */
        if (ref >= 1e9) return v.toExponential(1);
        var u = ref >= 1e6 ? 1e6 : ref >= 1e4 ? 1e3 : 1, sfx = u === 1e6 ? 'M' : u === 1e3 ? 'k' : '';
        var q = v / u;
        return (u > 1 && q < 100 && q !== Math.round(q) ? q.toFixed(1) : String(Math.round(q))) + sfx;
      }
      var maxV = 1, minV = Infinity, i, t;
      for (t = 0; t <= TMAX; t++) for (i = 0; i < par.nc; i++) {
        maxV = Math.max(maxV, traj[t][i]);
        if (traj[t][i] > 0) minV = Math.min(minV, traj[t][i]);
      }
      if (!isFinite(minV)) minV = 1;
      var lo = par.log ? Math.max(0.5, minV) : 0, hi = maxV * 1.08;
      function px(tt) { return pl + (pr - pl) * tt / TMAX; }
      function py(v) {
        if (par.log) {
          var a = Math.log(Math.max(v, lo)), b0 = Math.log(lo), b1 = Math.log(Math.max(hi, lo * 10));
          return pb - (pb - pt) * (a - b0) / (b1 - b0);
        }
        return pb - (pb - pt) * (v - lo) / (hi - lo);
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'right';
      var ticks = [0, hi / 2, hi], d;
      if (par.log) {                             /* 자릿수 범위에 맞춰 10의 거듭제곱 눈금을 만든다 */
        ticks = [];
        var d0 = Math.ceil(Math.log10(lo)), d1 = Math.floor(Math.log10(hi));
        var st = Math.max(1, Math.ceil((d1 - d0 + 1) / 7));
        for (d = d0; d <= d1; d += st) ticks.push(Math.pow(10, d));
      }
      ticks.forEach(function (v) {
        if (par.log && (v < lo || v > hi * 1.2)) return;
        var yy = py(v);
        if (yy < pt - 2 || yy > pb + 2) return;
        ctx.fillText(fmt(v), pl - 5, yy + 4);
        ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5;
        ctx.beginPath(); ctx.moveTo(pl, yy); ctx.lineTo(pr, yy); ctx.stroke(); ctx.globalAlpha = 1;
      });
      ctx.textAlign = 'center';
      [0, 10, 20, 30, 40].forEach(function (tt) { ctx.fillText(String(tt), px(tt), pb + 15); });
      ctx.fillText('시간 (기간)', (pl + pr) / 2, Y + H - 4);
      for (i = 0; i < par.nc; i++) {
        ctx.strokeStyle = classColor(T, i); ctx.lineWidth = 2.1; ctx.beginPath();
        for (t = 0; t <= TMAX; t++) {
          var v = traj[t][i];
          if (par.log && v <= 0) { ctx.stroke(); ctx.beginPath(); continue; }
          if (t === 0) ctx.moveTo(px(t), py(v)); else ctx.lineTo(px(t), py(v));
        }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px(tCur), pt); ctx.lineTo(px(tCur), pb); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(tCur + ' 년', Math.min(px(tCur) + 5, pr - 34), pt + 24);
    }
    function drawComp(T, X, Y, W, H) {
      panel(T, X, Y, W, H, '연령 구성 비율 (점선 = 안정 연령 분포)');
      var pl = X + 36, pr = X + W - 10, pt = Y + 36, pb = Y + H - 20;
      var n = traj[tCur], tot = 0, i;
      for (i = 0; i < par.nc; i++) tot += n[i];
      var bw = (pr - pl) / par.nc;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      for (i = 0; i < par.nc; i++) {
        var frac = tot > 0 ? n[i] / tot : 0;
        var bx = pl + i * bw + bw * 0.18, bwid = bw * 0.64;
        var bh = (pb - pt) * frac;
        ctx.fillStyle = classColor(T, i); ctx.globalAlpha = 0.55;
        ctx.fillRect(bx, pb - bh, bwid, bh); ctx.globalAlpha = 1;
        ctx.strokeStyle = classColor(T, i); ctx.lineWidth = 1.4;
        ctx.strokeRect(bx, pb - bh, bwid, bh);
        if (ana) {
          var sy = pb - (pb - pt) * ana.w[i];
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(pl + i * bw + bw * 0.06, sy);
          ctx.lineTo(pl + i * bw + bw * 0.94, sy); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.fillStyle = T.figInk;
        ctx.fillText((i + 1) + '살', pl + i * bw + bw / 2, pb + 14);
        ctx.font = '600 11px ' + T.fontBody;
        ctx.fillText((100 * frac).toFixed(0) + '%', pl + i * bw + bw / 2, pb - bh - 4);
        ctx.font = '11px ' + T.fontBody;
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('0', X + 12, pb + 4); ctx.fillText('100%', X + 6, pt + 4);
    }
    function drawElas(T, X, Y, W, H) {
      panel(T, X, Y, W, H, '성분별 탄성도 (합 = 1)');
      if (!ana) return;
      var names = [], vals = [], kinds = [], i;
      for (i = 0; i < par.nc; i++) { names.push('F' + (i + 1)); vals.push(ana.eF[i]); kinds.push(0); }
      for (i = 0; i < par.nc - 1; i++) { names.push('P' + (i + 1)); vals.push(ana.eP[i]); kinds.push(1); }
      var pl = X + 34, pr = X + W - 10, pt = Y + 26, pb = Y + H - 20;
      var mx = Math.max(0.1, Math.max.apply(null, vals)) * 1.25;
      var bw = (pr - pl) / names.length;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      for (i = 0; i < names.length; i++) {
        var bh = (pb - pt) * vals[i] / mx;
        var bx = pl + i * bw + bw * 0.2;
        ctx.fillStyle = kinds[i] ? T.figSoftTeal : T.figSoftAmber;
        ctx.fillRect(bx, pb - bh, bw * 0.6, bh);
        ctx.strokeStyle = kinds[i] ? T.figTeal : T.figAmber; ctx.lineWidth = 1.4;
        ctx.strokeRect(bx, pb - bh, bw * 0.6, bh);
        ctx.fillStyle = T.figInk;
        ctx.fillText(names[i], pl + i * bw + bw / 2, pb + 14);
        ctx.font = '600 11px ' + T.fontBody;
        ctx.fillText(vals[i].toFixed(3), pl + i * bw + bw / 2, pb - bh - 4);
        ctx.font = '11px ' + T.fontBody;
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('0', X + 12, pb + 4);
      ctx.fillText(mx.toFixed(2), X + 4, pt + 6);
    }

    var acc = 0;
    var loop = api.loop(function (dt) {
      acc += dt;
      while (acc > 0.45) {
        acc -= 0.45;
        if (tCur >= TMAX) { loop.pause(); bPlay.textContent = '재생'; break; }
        tCur += 1;
      }
      info(); draw();
    });
    loop.pause();

    api.onResize(draw);
    api.onTheme(draw);
    syncSliders();
    reset();
  },
});
