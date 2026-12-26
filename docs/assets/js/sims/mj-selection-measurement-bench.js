/* 진화생물학 1 ⑧·⑨: 선택 재기 실험대 — 참값 β·γ 를 정해 표본을 뽑고, S·i·β·γ 와 다중 회귀 β = P⁻¹S 를 되추정해 본다.
   용어: fitness = 적응도. 난수 씨앗은 고정하고 '다시 뽑기'로만 바꾼다. */
Sims.register('mj-selection-measurement-bench', {
  title: '선택 재기 실험대 — S 와 β 는 같은 것을 말하지 않는다',
  caption: '적응도 함수의 1차 계수 β 와 2차 계수 γ, 두 번째 형질과의 상관 r 과 그 형질에 걸린 β₂, 표본 크기를 바꿔 가며 자료를 뽑고, 그 자료에서 선택 차 S 와 선택 기울기를 되추정한다. 상관을 크게 하고 β₂ 를 β 와 반대로 두면 S 의 부호와 직접 선택의 부호가 갈라지는 일을 볼 수 있다. 「다시 뽑기」는 같은 참값에서 표본만 새로 뽑는다. 단순화: 형질은 평균 10.0, 표준편차 1.0 인 정규 분포로 고정했고, 자손 수는 평균이 적응도에 비례하는 푸아송 난수로, 적응도 함수는 2차까지만 쓰고 음수가 되지 않도록 아래를 0.02 로 자른다. 그 자름은 함수를 아래쪽에서 위로 휘게 하므로, β 나 γ 를 크게 하면 추정한 γ 가 참값보다 양수 쪽으로 치우친다(참값 γ = 0 에 β = 1.0 을 주면 추정값이 +0.2 안팎까지 올라간다). 적응도를 0 아래로 내려보내지 않으려고 둔 이 실험대의 장치 때문이지, 선택 기울기를 재는 방법 자체의 한계가 아니다.',
  init: function (api) {
    var MU = 10.0, SD = 1.0, LAM = 4.0;
    var st = { b1: 0.30, g1: 0.00, r: 0.60, b2: 0.00, n: 120, seed: 20260101 };
    var data = null;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.45 : 0.68; },
      label: '위: 형질 분포와 적응도 함수. 아래: 형질과 상대 적응도의 산점도와 맞춘 2차 곡선',
    });
    var ctx = cv.ctx;

    var rMean = api.readout('선택 전 → 뒤 평균');
    var rVar = api.readout('선택 전 → 뒤 분산');
    var rS = api.readout('선택 차 S');
    var rI = api.readout('선택 강도 i');
    var rB = api.readout('추정한 β (한 형질)');
    var rG = api.readout('추정한 γ');
    var rSv = api.readout('두 형질의 S');
    var rBv = api.readout('β = P⁻¹S');

    api.slider({ id: 'mj-smb-b1', label: '참값 β (1차)', min: -1, max: 1, step: 0.05, value: st.b1,
      format: function (v) { return v.toFixed(2) + ' /단위'; },
      onInput: function (v) { st.b1 = v; sample(); } });
    api.slider({ id: 'mj-smb-g1', label: '참값 γ (2차)', min: -1, max: 1, step: 0.05, value: st.g1,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.g1 = v; sample(); } });
    api.slider({ id: 'mj-smb-r', label: '두 형질의 상관 r', min: -0.95, max: 0.95, step: 0.05, value: st.r,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.r = v; sample(); } });
    api.slider({ id: 'mj-smb-b2', label: '형질 2 에 걸린 β₂', min: -1, max: 1, step: 0.05, value: st.b2,
      format: function (v) { return v.toFixed(2) + ' /단위'; },
      onInput: function (v) { st.b2 = v; sample(); } });
    api.slider({ id: 'mj-smb-n', label: '표본 크기 n', min: 20, max: 500, step: 10, value: st.n,
      format: function (v) { return v.toFixed(0) + ' 개체'; },
      onInput: function (v) { st.n = Math.round(v); sample(); } });
    api.button('다시 뽑기', function () { st.seed = (st.seed * 1664525 + 1013904223) >>> 0; sample(); }, { primary: true });

    /* ── 난수: 씨앗 고정 ── */
    function mulberry(s) {
      return function () {
        s |= 0; s = s + 0x6D2B79F5 | 0;
        var t = Math.imul(s ^ s >>> 15, 1 | s);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    function normal(R) { var u = R() || 1e-12, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function poisson(R, lam) {                       // 작은 평균이면 곱셈법으로 충분하다
      var L = Math.exp(-lam), k = 0, p = 1;
      do { k++; p *= R(); } while (p > L);
      return k - 1;
    }

    /* ── 참 적응도 함수(형질 2 는 평균에 있다고 보았을 때) ── */
    function wTrue(z1, z2) {
      var d1 = z1 - MU, d2 = z2 - MU;
      return Math.max(0.02, 1 + st.b1 * d1 + 0.5 * st.g1 * d1 * d1 + st.b2 * d2);
    }

    function sample() {
      var R = mulberry(st.seed), n = st.n, i;
      var z1 = new Float64Array(n), z2 = new Float64Array(n), off = new Float64Array(n);
      var rr = st.r, s2 = Math.sqrt(Math.max(0, 1 - rr * rr));
      for (i = 0; i < n; i++) {
        var a = normal(R), b = normal(R);
        z1[i] = MU + SD * a;
        z2[i] = MU + SD * (rr * a + s2 * b);
      }
      for (i = 0; i < n; i++) off[i] = poisson(R, LAM * wTrue(z1[i], z2[i]));
      var tot = 0; for (i = 0; i < n; i++) tot += off[i];
      var w = new Float64Array(n);
      if (tot > 0) { var ob = tot / n; for (i = 0; i < n; i++) w[i] = off[i] / ob; }
      data = { z1: z1, z2: z2, off: off, w: w, n: n, tot: tot };
      analyse(); draw();
    }

    function mean(a) { var s = 0, i; for (i = 0; i < a.length; i++) s += a[i]; return s / a.length; }
    function cov(a, b) {
      var ma = mean(a), mb = mean(b), s = 0, i;
      for (i = 0; i < a.length; i++) s += (a[i] - ma) * (b[i] - mb);
      return s / a.length;
    }

    function analyse() {
      var d = data, n = d.n, i;
      var m1 = mean(d.z1), v1 = cov(d.z1, d.z1);
      var S1 = cov(d.w, d.z1), S2 = cov(d.w, d.z2);
      var bHat = v1 > 0 ? S1 / v1 : 0;
      // 선택 뒤(자손 수로 가중한) 평균과 분산
      var ms = m1, vs = v1;
      if (d.tot > 0) {
        var s = 0; for (i = 0; i < n; i++) s += d.off[i] * d.z1[i];
        ms = s / d.tot;
        var q = 0; for (i = 0; i < n; i++) q += d.off[i] * (d.z1[i] - ms) * (d.z1[i] - ms);
        vs = q / d.tot;
      }
      // w 를 (z−z̄) 와 (z−z̄)² 에 회귀 → γ̂ (2차 계수는 2×회귀계수)
      var x1 = new Float64Array(n), x2 = new Float64Array(n);
      for (i = 0; i < n; i++) { var dz = d.z1[i] - m1; x1[i] = dz; x2[i] = dz * dz; }
      var a11 = cov(x1, x1), a12 = cov(x1, x2), a22 = cov(x2, x2);
      var c1 = cov(d.w, x1), c2 = cov(d.w, x2);
      var det = a11 * a22 - a12 * a12;
      var q2 = Math.abs(det) > 1e-12 ? (a11 * c2 - a12 * c1) / det : 0;
      var q1 = Math.abs(det) > 1e-12 ? (a22 * c1 - a12 * c2) / det : 0;
      // 두 형질 다중 회귀 β = P⁻¹S
      var p11 = cov(d.z1, d.z1), p22 = cov(d.z2, d.z2), p12 = cov(d.z1, d.z2);
      var dp = p11 * p22 - p12 * p12;
      var mb1 = 0, mb2 = 0;
      if (Math.abs(dp) > 1e-10) { mb1 = (p22 * S1 - p12 * S2) / dp; mb2 = (p11 * S2 - p12 * S1) / dp; }
      d.est = { m1: m1, v1: v1, ms: ms, vs: vs, S1: S1, S2: S2, b: bHat,
        g: 2 * q2, lin: q1, mb1: mb1, mb2: mb2, sd: Math.sqrt(v1) };

      rMean.set(m1.toFixed(2) + ' → ' + ms.toFixed(2));
      rVar.set(v1.toFixed(3) + ' → ' + vs.toFixed(3));
      rS.set(S1.toFixed(3));
      rI.set((d.est.sd > 0 ? S1 / d.est.sd : 0).toFixed(3));
      rB.set(bHat.toFixed(3) + ' /단위');
      rG.set((2 * q2).toFixed(3));
      rSv.set('(' + S1.toFixed(3) + ', ' + S2.toFixed(3) + ')');
      rBv.set('(' + mb1.toFixed(3) + ', ' + mb2.toFixed(3) + ')');
    }

    /* ── 그리기 ── */
    function panels() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return { top: { x: 46, y: 24, w: w - 62, h: h * 0.40 },
          bot: { x: 46, y: h * 0.56, w: w - 62, h: h * 0.36 } };
      }
      return { top: { x: 52, y: 24, w: w - 108, h: h * 0.38 },
        bot: { x: 52, y: h * 0.56, w: w - 108, h: h * 0.34 } };
    }
    function axis(T, r, xlab, ylab) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.fillText(xlab, r.x + r.w / 2, r.y + r.h + 26);
      ctx.textAlign = 'left'; ctx.fillText(ylab, r.x - 4, r.y - 8);
    }
    function zx(r, z) { return r.x + r.w * (z - (MU - 3 * SD)) / (6 * SD); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, P = panels(), d = data;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '11px ' + T.fontBody;

      /* 위: 형질 분포 + 적응도 함수 */
      var r = P.top;
      axis(T, r, '형질 z', '상대 빈도 / 적응도 w');
      var i, zmin = MU - 3 * SD, zmax = MU + 3 * SD;
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (i = 0; i <= 6; i++) {
        var zv = zmin + i * SD, px = zx(r, zv);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, r.y + r.h); ctx.lineTo(px, r.y + r.h + 4); ctx.stroke();
        ctx.fillText(zv.toFixed(0), px, r.y + r.h + 16);
      }
      // 적응도 함수 (오른쪽 눈금 0~2)
      var wmaxAx = 2.2;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      var y1 = r.y + r.h * (1 - 1 / wmaxAx);
      ctx.beginPath(); ctx.moveTo(r.x, y1); ctx.lineTo(r.x + r.w, y1); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('w = 1', r.x + r.w - 2, y1 - 4);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (i = 0; i <= 120; i++) {
        var z = zmin + (zmax - zmin) * i / 120, wv = wTrue(z, MU);
        var py = r.y + r.h * (1 - Math.min(wv, wmaxAx) / wmaxAx);
        if (i === 0) ctx.moveTo(zx(r, z), py); else ctx.lineTo(zx(r, z), py);
      }
      ctx.stroke();
      // 선택 전 분포(실선)와 선택 뒤 분포(채움)
      var bins = 24, cnt = new Float64Array(bins), sel = new Float64Array(bins);
      for (i = 0; i < d.n; i++) {
        var k = Math.floor((d.z1[i] - zmin) / (zmax - zmin) * bins);
        if (k < 0 || k >= bins) continue;
        cnt[k] += 1; sel[k] += d.off[i];
      }
      var cmax = 0, smax = 0;
      for (i = 0; i < bins; i++) { if (cnt[i] > cmax) cmax = cnt[i]; if (sel[i] > smax) smax = sel[i]; }
      var scale = Math.max(cmax, 1);
      var sscale = Math.max(smax, 1);
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.85;
      for (i = 0; i < bins; i++) {
        var bw = r.w / bins, bx = r.x + i * bw;
        var hh = (sel[i] / sscale) * r.h * 0.62;
        ctx.fillRect(bx + 0.5, r.y + r.h - hh, bw - 1, hh);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i < bins; i++) {
        var bx2 = r.x + (i + 0.5) * r.w / bins;
        var py2 = r.y + r.h - (cnt[i] / scale) * r.h * 0.62;
        if (i === 0) ctx.moveTo(bx2, py2); else ctx.lineTo(bx2, py2);
      }
      ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('실선 = 선택 전 분포', r.x + 6, r.y + 12);
      ctx.fillStyle = T.figAmber; ctx.fillText('채움 = 자손 수로 가중한 선택 뒤 분포', r.x + 6, r.y + 26);
      ctx.fillStyle = T.figBlue; ctx.fillText('굵은 곡선 = 참 적응도 함수', r.x + 6, r.y + 40);

      /* 아래: 산점도 + 맞춘 2차 곡선 */
      var q = P.bot;
      axis(T, q, '형질 z', '상대 적응도 w');
      var wtop = 3.0;
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (i = 0; i <= 6; i++) {
        var zv2 = zmin + i * SD, px2 = zx(q, zv2);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px2, q.y + q.h); ctx.lineTo(px2, q.y + q.h + 4); ctx.stroke();
        ctx.fillText(zv2.toFixed(0), px2, q.y + q.h + 16);
      }
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      for (i = 0; i <= 3; i++) {
        var wv2 = i, py3 = q.y + q.h * (1 - wv2 / wtop);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(q.x - 4, py3); ctx.lineTo(q.x, py3); ctx.stroke();
        ctx.fillText(String(i), q.x - 6, py3 + 4);
      }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      var yw1 = q.y + q.h * (1 - 1 / wtop);
      ctx.beginPath(); ctx.moveTo(q.x, yw1); ctx.lineTo(q.x + q.w, yw1); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.globalAlpha = 0.6;
      for (i = 0; i < d.n; i++) {
        var pxx = zx(q, d.z1[i]), pyy = q.y + q.h * (1 - Math.min(d.w[i], wtop) / wtop);
        if (pxx < q.x || pxx > q.x + q.w) continue;
        ctx.beginPath(); ctx.arc(pxx, pyy, d.n > 240 ? 2 : 3, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // 맞춘 2차 곡선: w = 1 + lin·dz + q2·dz²  (q2 = γ̂/2)
      var e = d.est;
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.4; ctx.beginPath();
      for (i = 0; i <= 120; i++) {
        var zz = zmin + (zmax - zmin) * i / 120, dz = zz - e.m1;
        var wf = 1 + e.lin * dz + (e.g / 2) * dz * dz;
        var pyf = q.y + q.h * (1 - Math.min(Math.max(wf, 0), wtop) / wtop);
        if (i === 0) ctx.moveTo(zx(q, zz), pyf); else ctx.lineTo(zx(q, zz), pyf);
      }
      ctx.stroke();
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'left';
      ctx.fillText('자료에 맞춘 2차 곡선 (추정값)', q.x + 6, q.y + 12);
      ctx.fillStyle = T.figMuted;
      ctx.fillText(w < 560 ? '점 하나가 개체 하나' : '점 하나가 개체 하나 — 표본이 작을수록 추정값이 흔들린다',
        q.x + 6, q.y + 26);
    }

    api.onResize(draw);
    api.onTheme(draw);
    sample();
  },
});
