/* 진화생물학 7 ② — 화석 표본 추출 실험대: 같은 '참 사건'이 표본 추출을 거치면 어떤 모양으로 보이는가.
   난수 씨앗을 고정해 같은 설정이면 같은 결과가 나온다. 첫 화면에는 참 범위만 있고 관찰 쪽은 비어 있다. */
Sims.register('mj-fossil-sampling-bench', {
  title: '화석 표본 추출 실험대 — 동시 멸종이 점진으로 보이는 과정',
  caption: '왼쪽은 분류군의 참 산출 범위, 오른쪽은 구간마다 확률 p 로 발견시켜 얻은 관찰 범위다. 발견 확률 p, 구간 길이, 분류군 수, 참 멸종 양상을 바꾸고 「표본 추출」을 눌러 보라. 「10번 더 돌리기」로 결과가 흩어지는 폭을 띠로 겹쳐 볼 수 있다. 참 멸종 양상을 「동시 멸종」으로 두고 p 를 낮추면 겉보기 멸종 기간이 저절로 늘어난다 — 이것이 시그노–립스 효과다. 가정: 발견은 구간마다 서로 독립이고 확률이 일정하며, 출현 시점은 경계 앞 8 Myr 안에 고르게 흩어져 있다. 난수 씨앗은 고정되어 있다.',
  init: function (api) {
    var SPAN = 8;                       // 경계 앞으로 보여 주는 기간(Myr)
    var PATTERNS = [
      { name: '동시 멸종', key: 'sync', trueDur: 0 },
      { name: '점진 멸종 (경계 앞 2 Myr)', key: 'grad', trueDur: 2 },
      { name: '두 번에 나눈 계단형', key: 'step', trueDur: 1.2 },
    ];
    var st = { p: 0.5, dt: 0.5, n: 60, pat: 0, runs: [], seedBase: 20250101 };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.55 : 0.60; },
      label: '참 산출 범위와 표본 추출로 얻은 관찰 범위, 구간별 마지막 산출 수 막대',
    });
    var ctx = cv.ctx;

    var rP = api.readout('발견 확률 p');
    var rTrue = api.readout('참 멸종 기간');
    var rApp = api.readout('겉보기 멸종 기간');
    var rMiss = api.readout('기록에서 통째로 빠진 분류군');

    api.slider({ id: 'mj-fsb-p', label: '구간당 발견 확률 p', min: 0.05, max: 0.9, step: 0.05, value: st.p,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.p = v; clear(); } });
    api.slider({ id: 'mj-fsb-dt', label: '구간 길이 (Myr)', min: 0.1, max: 5, step: 0.1, value: st.dt,
      format: function (v) { return v.toFixed(1) + ' Myr'; },
      onInput: function (v) { st.dt = v; clear(); } });
    api.slider({ id: 'mj-fsb-n', label: '분류군 수', min: 20, max: 500, step: 10, value: st.n,
      format: function (v) { return v + '개'; },
      onInput: function (v) { st.n = v; clear(); } });
    var g = api.group();
    var pbtn = PATTERNS.map(function (pt, i) {
      return api.button(pt.name, function () { st.pat = i; syncPat(); clear(); },
        { toggle: true, pressed: i === 0, parent: g });
    });
    api.button('표본 추출', function () { addRuns(1); }, { primary: true });
    api.button('10번 더 돌리기', function () { addRuns(10); });
    api.button('비우기', function () { clear(); });

    function syncPat() {
      pbtn.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.pat ? 'true' : 'false'); });
    }
    /* ── 고정 씨앗 난수(mulberry32) ── */
    function rng(seed) {
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function trueRanges(seed) {
      var R = rng(seed), pat = PATTERNS[st.pat], out = [];
      for (var i = 0; i < st.n; i++) {
        var ext;
        if (pat.key === 'sync') ext = 0;
        else if (pat.key === 'grad') ext = -2 * R();
        else ext = (R() < 0.5) ? -1.2 : 0;
        var org = ext - (0.8 + R() * (SPAN - 1.2));
        if (org < -SPAN) org = -SPAN;
        out.push({ org: org, ext: ext });
      }
      return out;
    }
    function sample(tr, seed) {
      var R = rng(seed), nb = Math.ceil(SPAN / st.dt), obs = [], hist = new Array(nb).fill(0), missed = 0;
      for (var i = 0; i < tr.length; i++) {
        var t = tr[i], hits = [];
        for (var k = 0; k < nb; k++) {
          var lo = -SPAN + k * st.dt, hi = lo + st.dt;            // 구간 [lo, hi)
          if (hi <= t.org || lo >= t.ext) continue;                // 그 구간에 살지 않았다
          if (R() < st.p) hits.push(k);
        }
        if (!hits.length) { missed++; obs.push(null); continue; }
        var kf = hits[0], kl = hits[hits.length - 1];
        obs.push({ first: -SPAN + kf * st.dt + st.dt * 0.5, last: -SPAN + kl * st.dt + st.dt * 0.5, kl: kl });
        hist[kl]++;
      }
      var lasts = obs.filter(function (o) { return o; }).map(function (o) { return o.last; }).sort(function (a, b) { return a - b; });
      var app = 0;
      if (lasts.length > 2) {
        var i5 = Math.floor(lasts.length * 0.05), i95 = Math.min(lasts.length - 1, Math.ceil(lasts.length * 0.95) - 1);
        app = lasts[i95] - lasts[i5];
      }
      return { obs: obs, hist: hist, missed: missed, app: app, nb: nb };
    }
    function addRuns(k) {
      for (var i = 0; i < k; i++) {
        var seed = st.seedBase + st.runs.length * 7919;
        var tr = trueRanges(st.seedBase);                 // 참 범위는 설정이 같으면 늘 같다
        st.runs.push(sample(tr, seed));
      }
      draw(); readouts();
    }
    function clear() { st.runs = []; draw(); readouts(); }

    function readouts() {
      var pat = PATTERNS[st.pat];
      rP.set(st.p.toFixed(2) + ' (구간 ' + st.dt.toFixed(1) + ' Myr)');
      rTrue.set(pat.trueDur.toFixed(1) + ' Myr');
      if (!st.runs.length) { rApp.set('— (아직 돌리지 않음)'); rMiss.set('—'); return; }
      var apps = st.runs.map(function (r) { return r.app; });
      var mn = Math.min.apply(null, apps), mx = Math.max.apply(null, apps);
      var av = apps.reduce(function (a, b) { return a + b; }, 0) / apps.length;
      rApp.set(av.toFixed(2) + ' Myr' + (st.runs.length > 1 ? '  (' + mn.toFixed(2) + '~' + mx.toFixed(2) + ', ' + st.runs.length + '번)' : ''));
      var ms = st.runs.map(function (r) { return r.missed; });
      var mav = ms.reduce(function (a, b) { return a + b; }, 0) / ms.length;
      rMiss.set(mav.toFixed(1) + '개 / ' + st.n + '개');
    }

    function box(w, h) {
      if (w < 560) {
        return { tr: { x: 6, y: 20, w: w - 12, h: h * 0.30 },
                 ob: { x: 6, y: h * 0.345 + 20, w: w - 12, h: h * 0.30 },
                 hi: { x: 6, y: h * 0.70 + 20, w: w - 12, h: h * 0.26 } };
      }
      var half = (w - 18) / 2;
      return { tr: { x: 6, y: 20, w: half, h: h - 46 },
               ob: { x: half + 12, y: 20, w: half, h: (h - 56) * 0.58 },
               hi: { x: half + 12, y: 20 + (h - 56) * 0.58 + 22, w: half, h: (h - 56) * 0.42 } };
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, B = box(w, h);
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var tr = trueRanges(st.seedBase);
      drawBars(T, B.tr, tr, null, 'A. 참 산출 범위');
      drawBars(T, B.ob, tr, st.runs.length ? st.runs[st.runs.length - 1] : null, 'B. 관찰 범위 (추출된 것)');
      drawHist(T, B.hi);
    }
    function drawBars(T, r, tr, run, title) {
      ctx.save();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText(title, r.x, r.y - 6);
      ctx.font = '12px ' + T.fontBody;
      var pad = 8, x0 = r.x + pad, x1 = r.x + r.w - pad - 10;
      var toX = function (t) { return x0 + (t + SPAN) / SPAN * (x1 - x0); };
      var show = Math.min(tr.length, 40), pitch = (r.h - 34) / show;
      if (run === null && st.runs.length === 0 && title.charAt(0) === 'B') {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('「표본 추출」을 누르면 여기에 나타납니다', r.x + r.w / 2, r.y + r.h / 2);
        ctx.restore(); return;
      }
      // 구간 눈금
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
      var nb = Math.ceil(SPAN / st.dt);
      if (nb <= 60) {
        for (var k = 0; k <= nb; k++) {
          var xx = toX(-SPAN + k * st.dt);
          if (xx > x1 + 0.5) break;
          ctx.beginPath(); ctx.moveTo(xx, r.y + 12); ctx.lineTo(xx, r.y + r.h - 22); ctx.stroke();
        }
      }
      for (var i = 0; i < show; i++) {
        var t = tr[i], y = r.y + 14 + i * pitch, bh = Math.max(2, pitch - 1.6);
        if (!run) {
          ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.8;
          ctx.fillRect(toX(t.org), y, Math.max(1, toX(t.ext) - toX(t.org)), bh);
          ctx.strokeRect(toX(t.org), y, Math.max(1, toX(t.ext) - toX(t.org)), bh);
        } else {
          var o = run.obs[i];
          if (!o) {
            ctx.strokeStyle = T.figMuted; ctx.lineWidth = 0.8; ctx.setLineDash([2, 3]);
            ctx.beginPath(); ctx.moveTo(toX(t.org), y + bh / 2); ctx.lineTo(toX(t.ext), y + bh / 2); ctx.stroke();
            ctx.setLineDash([]);
          } else {
            ctx.fillStyle = T.figSoftGreen; ctx.strokeStyle = T.figGreen; ctx.lineWidth = 0.8;
            ctx.fillRect(toX(o.first), y, Math.max(1, toX(o.last) - toX(o.first)), bh);
            ctx.strokeRect(toX(o.first), y, Math.max(1, toX(o.last) - toX(o.first)), bh);
            ctx.beginPath(); ctx.arc(toX(o.last), y + bh / 2, Math.min(2.6, bh), 0, 6.2832);
            ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
          }
        }
      }
      // 경계선
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(toX(0), r.y + 10); ctx.lineTo(toX(0), r.y + r.h - 20); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('경계', toX(0) + 10, r.y + r.h - 6);
      ctx.textAlign = 'left';
      ctx.fillText('← 과거 (' + SPAN + ' Myr)', x0, r.y + r.h - 6);
      ctx.restore();
    }
    function drawHist(T, r) {
      ctx.save();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText('C. 구간별 마지막 산출 수 (경계 쪽이 오른쪽)', r.x, r.y - 6);
      ctx.font = '12px ' + T.fontBody;
      if (!st.runs.length) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('아직 비어 있다', r.x + r.w / 2, r.y + r.h / 2);
        ctx.restore(); return;
      }
      var nb = st.runs[0].hist.length, pad = 8;
      var x0 = r.x + pad, x1 = r.x + r.w - pad, y0 = r.y + 14, y1 = r.y + r.h - 16;
      var mx = 1;
      st.runs.forEach(function (run) { run.hist.forEach(function (v) { if (v > mx) mx = v; }); });
      var bw = (x1 - x0) / nb;
      // 여러 번 돌린 결과의 흩어짐 띠
      if (st.runs.length > 1) {
        var lo = [], hi = [];
        for (var k = 0; k < nb; k++) {
          var vs = st.runs.map(function (run) { return run.hist[k] || 0; });
          lo.push(Math.min.apply(null, vs)); hi.push(Math.max.apply(null, vs));
        }
        ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.85;
        ctx.beginPath();
        for (var k2 = 0; k2 < nb; k2++) ctx.lineTo(x0 + (k2 + 0.5) * bw, y1 - hi[k2] / mx * (y1 - y0));
        for (var k3 = nb - 1; k3 >= 0; k3--) ctx.lineTo(x0 + (k3 + 0.5) * bw, y1 - lo[k3] / mx * (y1 - y0));
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      var last = st.runs[st.runs.length - 1].hist;
      ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed; ctx.lineWidth = 1;
      for (var k4 = 0; k4 < nb; k4++) {
        var bh = last[k4] / mx * (y1 - y0);
        if (bh <= 0) continue;
        ctx.fillRect(x0 + k4 * bw + 0.8, y1 - bh, Math.max(1, bw - 1.6), bh);
        ctx.strokeRect(x0 + k4 * bw + 0.8, y1 - bh, Math.max(1, bw - 1.6), bh);
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('가장 높은 칸 = ' + mx + '개' + (st.runs.length > 1 ? ' · 띠 = ' + st.runs.length + '번의 폭' : ''), x1, r.y + r.h - 3);
      ctx.restore();
    }

    api.onResize(draw);
    api.onTheme(draw);
    syncPat(); clear();
  },
});
