/* 광물·암석학 1 ⑧: 분말 회절 무늬 만들기 — 결정계·격자 상수·격자 중심·파장·결정 크기를 바꾸며
   봉우리 자리(브래그 법칙)·소멸 규칙·봉우리 너비(셰러 식)·지수화(sin²θ 대 h²+k²+l²)를 한 화면에서 본다.
   세기는 다중도만 반영한다(원자 배치·산란 인자·온도 인자는 넣지 않았다).
   검산 스크립트: scratchpad/v-minpet-1/sim_check.py */
(function () {
  var SYS = {
    cubic: { name: '입방', cent: ['P', 'I', 'F'], c: false },
    tetra: { name: '정방', cent: ['P', 'I'], c: true },
    hexa: { name: '육방', cent: ['P'], c: true },
    ortho: { name: '사방', cent: ['P', 'I', 'F', 'C'], c: true },
  };
  var WL = [
    { k: 'Cu', label: 'Cu K\u03b1', lam: 1.5406 },
    { k: 'Co', label: 'Co K\u03b1', lam: 1.7890 },
    { k: 'Mo', label: 'Mo K\u03b1', lam: 0.7107 },
  ];
  var B_INST = 0.08;                 // 기기 자체의 반가폭(°) — 셰러 되풀기에서 빼 준다
  var KSCH = 0.9;

  function allowed(cent, h, k, l) {
    if (cent === 'I') return ((h + k + l) % 2 + 2) % 2 === 0;
    if (cent === 'F') { var e = function (x) { return ((x % 2) + 2) % 2 === 0; }; return (e(h) && e(k) && e(l)) || (!e(h) && !e(k) && !e(l)); }
    if (cent === 'C') return ((h + k) % 2 + 2) % 2 === 0;
    return true;
  }
  function invd2(st, a, b, c, h, k, l) {
    if (st === 'cubic') return (h * h + k * k + l * l) / (a * a);
    if (st === 'tetra') return (h * h + k * k) / (a * a) + l * l / (c * c);
    if (st === 'hexa') return 4 / 3 * (h * h + h * k + k * k) / (a * a) + l * l / (c * c);
    return h * h / (a * a) + k * k / (b * b) + l * l / (c * c);
  }
  /* 분말 봉우리 목록: 같은 d 를 주는 반사를 한 봉우리로 묶고 다중도를 센다 */
  function peaks(st, a, b, c, cent, lam, tmax) {
    /* 지수 범위는 2θ 상한에서 정한다: 1/d ≤ 2 sin(θmax)/λ 이므로 |h| ≤ a·2 sin(θmax)/λ (k, l 도 같다).
       범위를 고정해 두면 큰 세포나 짧은 파장에서 높은 각 봉우리가 빠진다. */
    var smax = 2 * Math.sin(tmax / 2 * Math.PI / 180) / lam;
    var Nh = Math.ceil(a * smax), Nk = Math.ceil(b * smax), Nl = Math.ceil(c * smax);
    var map = {}, h, k, l;
    for (h = -Nh; h <= Nh; h++) for (k = -Nk; k <= Nk; k++) for (l = 0; l <= Nl; l++) {   // l 과 −l 은 d 도 소멸 여부도 같아 한쪽만 돌고 두 번 센다
      if (!h && !k && !l) continue;
      if (!allowed(cent, h, k, l)) continue;
      var q = invd2(st, a, b, c, h, k, l);
      var d = 1 / Math.sqrt(q);
      var s = lam / (2 * d);
      if (s > 1) continue;
      var tt = 2 * Math.asin(s) * 180 / Math.PI;
      if (tt > tmax || tt < 3) continue;
      var key = q.toFixed(7);
      if (!map[key]) map[key] = { d: d, tt: tt, m: 0, idx: null, best: 1e9 };
      map[key].m += l ? 2 : 1;
      var neg = (h < 0 || k < 0) ? 1000 : 0;
      var ord = (h >= k && (st !== 'cubic' || k >= l)) ? 0 : 100;   // 입방이 아니면 l 은 h, k 와 바꿀 수 없다
      var rank = neg + ord + Math.abs(h) + Math.abs(k) + Math.abs(l);
      if (rank < map[key].best) { map[key].best = rank; map[key].idx = [h, k, l]; }
    }
    var out = [];
    for (var key2 in map) out.push(map[key2]);
    out.sort(function (p, q2) { return p.tt - q2.tt; });
    return out;
  }
  function fwhmDeg(D_nm, lam, ttDeg) {
    var th = ttDeg / 2 * Math.PI / 180;
    var bs = KSCH * lam / (D_nm * 10 * Math.cos(th)) * 180 / Math.PI;   // nm → Å
    return Math.sqrt(bs * bs + B_INST * B_INST);
  }
  function fmtIdx(v, st) {
    var q = (st === 'hexa') ? [v[0], v[1], -(v[0] + v[1]), v[2]] : v;
    var wide = q.some(function (x) { return Math.abs(x) > 9; });      // 두 자리 지수가 있으면 띄어 적는다
    return '(' + q.map(function (x) { return x < 0 ? (-x) + '\u0305' : '' + x; }).join(wide ? ' ' : '') + ')';
  }

  window.Sims.register('mj-powder-indexing', {
    title: '분말 회절 무늬 만들기 — 소멸 규칙과 지수화',
    caption: '결정계·격자 상수·격자 중심·파장·결정 크기를 바꾸어 보라. 격자 중심을 바꾸면 봉우리가 통째로 사라지고(계통 소멸), '
      + '결정이 작아지면 봉우리가 넓어지며, 파장을 바꾸면 봉우리는 옮겨 가도 d 값은 그대로다. 아래 칸의 sin\u00b2\u03b8 대 '
      + 'h\u00b2+k\u00b2+l\u00b2 는 입방일 때만 원점을 지나는 직선이 되고, 그 기울기에서 격자 상수를 되찾을 수 있다. '
      + '세기는 다중도(같은 d 를 주는 반사의 수)만 반영했고 원자 배치·산란 인자·온도 인자는 넣지 않았다. 소멸도 격자 중심이 거는 것만 넣었고 나사축·미끄럼면이 거는 것은 넣지 않았다. 기기 자체의 봉우리 폭은 0.08\u00b0 로 두었다.',
    init: function (api) {
      var st = 'cubic', cent = 'F', wl = 0, aA = 4.08, cA = 5.40, Dnm = 200;
      var TMAX = 90;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.30 : 0.80; },
        label: '위 칸은 2θ 에 늘어선 분말 회절 봉우리, 아래 칸은 sin²θ 를 h²+k²+l² 에 대해 찍은 산점도다.' });
      var gSys = api.group(), gCent = api.group(), gWl = api.group();
      var sysBtn = {}, centBtn = {}, wlBtn = {};
      Object.keys(SYS).forEach(function (key) {
        sysBtn[key] = api.button(SYS[key].name, function () { st = key; fixCent(); draw(); },
          { parent: gSys, toggle: true, pressed: key === st });
      });
      ['P', 'I', 'F', 'C'].forEach(function (ck) {
        centBtn[ck] = api.button(ck, function () { if (SYS[st].cent.indexOf(ck) >= 0) { cent = ck; draw(); } },
          { parent: gCent, toggle: true, pressed: ck === cent });
      });
      WL.forEach(function (w, i) {
        wlBtn[i] = api.button(w.label, function () { wl = i; draw(); }, { parent: gWl, toggle: true, pressed: i === wl });
      });
      var sa = api.slider({ id: 'mj-powder-indexing-a', label: 'a (\u00c5)', min: 3, max: 12, step: 0.01, value: aA,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { aA = v; draw(); } });
      var sc = api.slider({ id: 'mj-powder-indexing-c', label: 'c (\u00c5)', min: 3, max: 20, step: 0.01, value: cA,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { cA = v; draw(); } });
      var sd = api.slider({ id: 'mj-powder-indexing-size', label: '결정 크기 (nm)', min: Math.log10(5), max: Math.log10(500) + 1e-6, step: 0.001, value: Math.log10(Dnm),
        format: function (v) { return Math.round(Math.pow(10, v)) + ' nm'; }, onInput: function (v) { Dnm = Math.pow(10, v); draw(); } });
      var roCell = api.readout('세포 ');
      var roSlope = api.readout('기울기에서 되찾은 a ');
      var roSize = api.readout('반가폭에서 되찾은 크기 ');
      var roGone = api.readout('소멸 ');

      function fixCent() {
        if (SYS[st].cent.indexOf(cent) < 0) cent = 'P';
        ['P', 'I', 'F', 'C'].forEach(function (ck) {
          var ok = SYS[st].cent.indexOf(ck) >= 0;
          centBtn[ck].disabled = !ok;
          centBtn[ck].style.opacity = ok ? '' : '0.4';
        });
        sc.input.disabled = !SYS[st].c;
        sc.input.style.opacity = SYS[st].c ? '' : '0.4';
      }
      function press() {
        Object.keys(SYS).forEach(function (k) { sysBtn[k].setAttribute('aria-pressed', k === st ? 'true' : 'false'); });
        ['P', 'I', 'F', 'C'].forEach(function (k) { centBtn[k].setAttribute('aria-pressed', k === cent ? 'true' : 'false'); });
        WL.forEach(function (w, i) { wlBtn[i].setAttribute('aria-pressed', i === wl ? 'true' : 'false'); });
      }

      function draw() {
        fixCent(); press();
        var T = api.tokens(), ctx = cv.ctx, W = cv.w, H = cv.h;
        var lam = WL[wl].lam;
        var a = aA, c = SYS[st].c ? cA : aA, b = st === 'ortho' ? aA * 1.35 : aA;
        ctx.clearRect(0, 0, W, H);
        ctx.font = '12px ' + (T.font || 'sans-serif');
        var pk = peaks(st, a, b, c, cent, lam, TMAX);
        var pkP = peaks(st, a, b, c, 'P', lam, TMAX);

        /* ── 위 칸: 회절 무늬 ── */
        var padL = 50, padR = 12, topY = 24, h1 = Math.round(H * 0.56) - 40, baseY = topY + h1;
        var gw = W - padL - padR;
        function X(tt) { return padL + tt / TMAX * gw; }
        var mmax = 1; pk.forEach(function (p) { if (p.m > mmax) mmax = p.m; });
        // 세기 곡선(가우스 합)
        var prof = new Float64Array(gw + 1), halfPx = TMAX / gw / 2;
        pk.forEach(function (p) {
          var fw = fwhmDeg(Dnm, lam, p.tt), sg = fw / 2.3548;
          var i0 = Math.max(0, Math.floor(X(p.tt) - padL - 6 * sg / TMAX * gw));
          var i1 = Math.min(gw, Math.ceil(X(p.tt) - padL + 6 * sg / TMAX * gw));
          for (var i = i0; i <= i1; i++) {
            /* 화소 하나가 덮는 2θ 구간 안에서 봉우리에 가장 가까운 점의 값을 쓴다.
               화소 한가운데 값만 쓰면 화소보다 좁은 봉우리의 높이가 자리에 따라 들쭉날쭉해진다. */
            var dtt = Math.abs((i / gw) * TMAX - p.tt) - halfPx;
            if (dtt < 0) dtt = 0;
            prof[i] += p.m / mmax * Math.exp(-0.5 * Math.pow(dtt / sg, 2));
          }
        });
        var pmax = 0.0001; for (var i = 0; i <= gw; i++) if (prof[i] > pmax) pmax = prof[i];
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(padL, topY - 4); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        for (var g = 0; g <= TMAX; g += 15) {
          ctx.beginPath(); ctx.moveTo(X(g), baseY); ctx.lineTo(X(g), baseY + 4); ctx.stroke();
          ctx.fillText(String(g), X(g), baseY + 17);
        }
        ctx.fillText('2\u03b8 (\u00b0)   \u2014   ' + WL[wl].label + ' \u03bb = ' + lam.toFixed(4) + ' \u00c5', (padL + W - padR) / 2, baseY + 32);
        // d 눈금(위쪽)
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [8, 4, 3, 2, 1.5, 1.2, 1.0].forEach(function (dv) {
          var s2 = lam / (2 * dv); if (s2 > 1) return;
          var tt = 2 * Math.asin(s2) * 180 / Math.PI; if (tt > TMAX || tt < 3) return;
          ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5;
          ctx.beginPath(); ctx.moveTo(X(tt), topY - 4); ctx.lineTo(X(tt), topY + 2); ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.fillText(dv + '\u00c5', X(tt), topY - 8);
        });
        // 무늬
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
        ctx.beginPath();
        for (var i2 = 0; i2 <= gw; i2++) {
          var y = baseY - (prof[i2] / pmax) * (h1 - 16);
          if (i2 === 0) ctx.moveTo(padL + i2, y); else ctx.lineTo(padL + i2, y);
        }
        ctx.stroke();
        // (hkl) 이름표 — 센 봉우리부터 겹치지 않게
        var lab = pk.slice().sort(function (p, q) { return q.m / Math.pow(q.tt + 8, 0.6) - p.m / Math.pow(p.tt + 8, 0.6); });
        var taken = [];
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        lab.forEach(function (p) {
          var x = X(p.tt);
          if (taken.length >= 9) return;
          var txt = fmtIdx(p.idx, st), hw = Math.max(17, ctx.measureText(txt).width / 2 + 3);
          if (x - hw < padL || x + hw > W - 2) return;
          if (taken.some(function (t) { return Math.abs(t.x - x) < t.hw + hw; })) return;
          taken.push({ x: x, hw: hw });
          var yy = baseY - (p.m / mmax) * (h1 - 16) - 7;
          ctx.fillText(txt, x, Math.max(topY + 12, yy));
        });

        /* ── 아래 칸: 지수화 산점도 ── */
        var top2 = baseY + 48, h2 = H - top2 - 34;
        var padL2 = 50, gw2 = Math.round(gw * (W < 560 ? 0.42 : 0.56));
        var Ns = pk.map(function (p) { return p.idx[0] * p.idx[0] + p.idx[1] * p.idx[1] + p.idx[2] * p.idx[2]; });
        var Nmax = 1; Ns.forEach(function (v) { if (v > Nmax) Nmax = v; });
        var s2max = 0.0001; pk.forEach(function (p) { var s = Math.pow(Math.sin(p.tt / 2 * Math.PI / 180), 2); if (s > s2max) s2max = s; });
        function PX(N) { return padL2 + N / (Nmax * 1.08) * gw2; }
        function PY(s2) { return top2 + h2 - s2 / (s2max * 1.08) * h2; }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL2, top2 + h2); ctx.lineTo(padL2 + gw2 + 10, top2 + h2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(padL2, top2 + h2); ctx.lineTo(padL2, top2 - 4); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('h\u00b2 + k\u00b2 + l\u00b2', padL2 + gw2 / 2, top2 + h2 + 30);
        ctx.save(); ctx.translate(padL2 - 36, top2 + h2 / 2); ctx.rotate(-Math.PI / 2);
        ctx.fillText('sin\u00b2\u03b8', 0, 0); ctx.restore();
        ctx.textAlign = 'right';
        ctx.fillText(s2max.toFixed(2), padL2 - 6, top2 + 10);
        ctx.fillText('0', padL2 - 6, top2 + h2 + 4);
        ctx.textAlign = 'center';
        ctx.fillText('0', padL2, top2 + h2 + 15);
        ctx.fillText(String(Nmax), PX(Nmax), top2 + h2 + 15);
        // 입방이면 최소 제곱 직선(원점 지남)
        var slope = 0, sNN = 0, sNs = 0;
        pk.forEach(function (p, i3) { sNN += Ns[i3] * Ns[i3]; sNs += Ns[i3] * Math.pow(Math.sin(p.tt / 2 * Math.PI / 180), 2); });
        if (sNN > 0) slope = sNs / sNN;
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
        var Nend = slope > 0 ? Math.min(Nmax, s2max * 1.08 / slope) : Nmax;      // 아래 칸 위로 넘어가지 않게 끊는다
        ctx.beginPath(); ctx.moveTo(PX(0), PY(0)); ctx.lineTo(PX(Nend), PY(slope * Nend)); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = T.figBlue;
        pk.forEach(function (p, i4) {
          var s2 = Math.pow(Math.sin(p.tt / 2 * Math.PI / 180), 2);
          ctx.beginPath(); ctx.arc(PX(Ns[i4]), PY(s2), 3.6, 0, 6.2832); ctx.fill();
        });
        // 설명 글 \u2014 좁은 화면에서도 칸을 넘지 않게 잘라 쓴다
        var tx = padL2 + gw2 + 30, availw = padL + gw - tx;
        function fit(str) {
          if (ctx.measureText(str).width <= availw) return str;
          var s = str;
          while (s.length > 1 && ctx.measureText(s + '\u2026').width > availw) s = s.slice(0, -1);
          return s + '\u2026';
        }
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        var aBack = lam / (2 * Math.sqrt(slope));
        if (st === 'cubic') {
          ctx.fillText(fit('입방이면 원점을 지나는 직선'), tx, top2 + 14);
          ctx.fillText(fit('기울기 \u2192 a = ' + aBack.toFixed(3) + ' \u00c5'), tx, top2 + 32);
          roSlope.set(aBack.toFixed(3) + ' \u00c5 (입력 ' + a.toFixed(2) + ')');
        } else {
          ctx.fillText(fit('입방이 아니면 점이'), tx, top2 + 14);
          ctx.fillText(fit('직선에서 흩어진다'), tx, top2 + 32);
          ctx.fillText(fit('\u2014 지수를 못 매긴다'), tx, top2 + 50);
          roSlope.set('입방에서만 뜻이 있다');
        }
        // 소멸된 봉우리 목록
        var gone = [], has = {};
        pk.forEach(function (q) { has[q.tt.toFixed(6)] = 1; });
        pkP.forEach(function (p) { if (!has[p.tt.toFixed(6)]) gone.push(fmtIdx(p.idx, st)); });
        ctx.fillStyle = T.figMuted;
        ctx.fillText(fit('사라진 반사: ' + (gone.length ? gone.join(' ') : '없음')),
          tx, top2 + (st === 'cubic' ? 58 : 76));

        /* ── 읽는 값 ── */
        roCell.set(SYS[st].name + ' ' + cent + ' \u00b7 a = ' + a.toFixed(2)
          + (st === 'ortho' ? ', b = ' + b.toFixed(2) : '')
          + (SYS[st].c ? ', c = ' + c.toFixed(2) : '') + ' \u00c5 \u00b7 봉우리 ' + pk.length + '개');
        roGone.set(gone.length + '개 (P 격자 대비)');
        // 가장 센 봉우리에서 반가폭을 재어 셰러 식을 거꾸로 푼다
        if (pk.length) {
          var big = pk.reduce(function (x, y) { return y.m / Math.pow(y.tt + 8, 0.6) > x.m / Math.pow(x.tt + 8, 0.6) ? y : x; });
          var fw = fwhmDeg(Dnm, lam, big.tt);
          var net = Math.sqrt(Math.max(fw * fw - B_INST * B_INST, 1e-9)) * Math.PI / 180;
          var Dback = KSCH * lam / (net * Math.cos(big.tt / 2 * Math.PI / 180)) / 10;
          roSize.set(fw.toFixed(3) + '\u00b0 \u2192 ' + (Dback > 400 ? '> 400' : Dback.toFixed(0)) + ' nm (입력 ' + Dnm.toFixed(0) + ')');
        }
      }
      api.onResize(draw); api.onTheme(draw); draw();
    },
  });
}());
