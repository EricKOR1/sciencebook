/* 생태학 7 ⑦~⑨ 전달 효율·피라미드 실험대: 소비·동화·생산 세 효율을 따로 돌려 전달 효율 TE 를 만들고,
   생산량 피라미드와 생물량 피라미드를 나란히 세워 생물량 쪽만 뒤집히는 조건(회전 시간 비 > 1/TE)을 보이며,
   꼭대기 포식자 한 마리를 떠받치는 데 드는 넓이가 TE 에 얼마나 민감한지 기록 그래프로 쌓는다. */
Sims.register('mj-trophic-pyramid-bench', {
  title: '전달 효율 실험대 — 피라미드는 왜 뒤집히는가',
  caption: '효율 세 가지를 따로 움직여 보자. 소비 효율은 아래 단계가 만든 것 가운데 입으로 들어간 몫, 동화 효율은 먹은 것 가운데 창자를 넘은 몫, 생산 효율은 동화한 것 가운데 호흡으로 타지 않고 몸에 남은 몫이며, 셋을 곱한 것이 전달 효율이다. 왼쪽 두 피라미드에서 생산량 쪽은 결코 뒤집히지 않지만, 생물량 쪽은 위 단계의 회전 시간이 아래 단계보다 1/전달 효율 배보다 더 길어지면 뒤집힌다 — 「회전 시간 비」를 키워 확인해 보자. 오른쪽은 「기록」을 누를 때마다 전달 효율과 「꼭대기 포식자 한 마리에 필요한 넓이」를 한 점씩 쌓는 빈 그래프다. 가정: 각 단계가 정상 상태이고, 전달 효율은 모든 단계에서 같으며, 포식자 한 마리가 해마다 2.0 kg C 를 생산한다고 본다. 피라미드 칸의 가로 길이는 각 피라미드 안에서 값의 로그에 비례하게 그렸으므로 칸끼리 길이를 직접 견주면 안 된다. 실제 생태계에서 세 효율은 단계마다 다르고, 분해자로 가는 몫은 여기에 그리지 않았다.',
  init: function (api) {
    var P = { npp: 1000, ce: 0.25, ae: 0.55, pe: 0.20, T1: 20, m: 12 };
    var NEED = 2000; // g C/yr, 꼭대기 포식자 한 마리
    var recs = [];

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.70 : 0.48; },
      label: '생산량 피라미드, 생물량 피라미드, 그리고 전달 효율에 따른 필요 넓이 기록',
    });
    var ctx = cv.ctx;

    function sl(id, label, min, max, step, value, fmt, set) {
      return api.slider({
        id: 'mj-tpb-' + id, label: label, min: min, max: max, step: step, value: value,
        format: fmt, onInput: function (v) { set(v); draw(); readouts(); },
      });
    }
    function pc(v) { return (v * 100).toFixed(0) + ' %'; }
    var sN = sl('npp', '생산자 생산량 NPP', 100, 3000, 50, 1000, function (v) { return v + ' g C/(m²·yr)'; }, function (v) { P.npp = v; });
    var sC = sl('ce', '소비 효율 (먹힌 몫)', 0.01, 0.9, 0.01, 0.25, pc, function (v) { P.ce = v; });
    var sA = sl('ae', '동화 효율 (흡수한 몫)', 0.1, 0.95, 0.01, 0.55, pc, function (v) { P.ae = v; });
    var sP = sl('pe', '생산 효율 (몸에 남은 몫)', 0.02, 0.6, 0.01, 0.20, pc, function (v) { P.pe = v; });
    var sT = sl('t1', '생산자 회전 시간', 2, 400, 2, 20, function (v) { return v + ' 일'; }, function (v) { P.T1 = v; });
    var sM = sl('m', '단계마다 회전 시간 비', 1, 60, 1, 12, function (v) { return v + ' 배'; }, function (v) { P.m = v; });

    var g1 = api.group();
    api.button('육상 초식', function () { setAll(500, 0.03, 0.40, 0.35, 180, 3); }, { parent: g1 });
    api.button('외양 플랑크톤', function () { setAll(140, 0.40, 0.70, 0.30, 4, 10); }, { parent: g1 });
    api.button('전달 효율 10 %', function () { setAll(500, 0.50, 0.50, 0.40, 20, 12); }, { parent: g1 });
    var g2 = api.group();
    api.button('기록', function () {
      var te = TE();
      for (var i = 0; i < recs.length; i++) if (Math.abs(recs[i].te - te) < 1e-9) { recs[i].area = area(); draw(); return; }
      recs.push({ te: te, area: area() }); draw(); readouts();
    }, { parent: g2, primary: true });
    api.button('기록 지우기', function () { recs = []; draw(); readouts(); }, { parent: g2 });
    api.button('처음으로', function () { setAll(1000, 0.25, 0.55, 0.20, 20, 12); }, { parent: g2 });

    function setAll(n, c, a, p, t, m) {
      sN.set(n); sC.set(c); sA.set(a); sP.set(p); sT.set(t); sM.set(m);
      draw(); readouts();
    }

    function TE() { return P.ce * P.ae * P.pe; }
    function prods() {
      var te = TE(), out = [P.npp];
      for (var i = 1; i < 4; i++) out.push(out[i - 1] * te);
      return out;
    }
    function turns() { var out = [P.T1 / 365]; for (var i = 1; i < 4; i++) out.push(out[i - 1] * P.m); return out; }
    function bios() { var p = prods(), t = turns(); return p.map(function (v, i) { return v * t[i]; }); }
    function area() { return NEED / prods()[3]; }
    var SUP = { '0': '\u2070', '1': '\u00b9', '2': '\u00b2', '3': '\u00b3', '4': '\u2074', '5': '\u2075', '6': '\u2076', '7': '\u2077', '8': '\u2078', '9': '\u2079', '-': '\u207b' };
    function sci(v) {
      var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
      var ex = String(e).split('').map(function (c) { return SUP[c] || c; }).join('');
      return m.toFixed(2) + '\u00d710' + ex;
    }
    function fsig(v) {
      var a = Math.abs(v);
      if (a >= 1e5 || (a > 0 && a < 1e-3)) return sci(v);
      if (a >= 100) return v.toFixed(0);
      if (a >= 10) return v.toFixed(1);
      if (a >= 1) return v.toFixed(2);
      if (a >= 0.01) return v.toFixed(3);
      return a === 0 ? '0' : v.toFixed(4);
    }
    function farea(v) {
      if (v >= 1e12) return sci(v / 1e6) + ' km²';
      if (v >= 1e6) return (v / 1e6).toFixed(2) + ' km²';
      if (v >= 1e4) return (v / 1e4).toFixed(2) + ' ha';
      return v.toFixed(0) + ' m²';
    }

    var rTE = api.readout('전달 효율 ');
    var rP = api.readout('생산량 ');
    var rB = api.readout('생물량 ');
    var rI = api.readout('뒤집힘 ');
    var rA = api.readout('필요 넓이 ');

    function readouts() {
      var te = TE(), p = prods(), b = bios(), t = turns();
      rTE.set((te >= 1e-4 ? (te * 100).toFixed(2) : sci(te * 100)) + ' % = ' + pc(P.ce) + ' × ' + pc(P.ae) + ' × ' + pc(P.pe)
        + ' · 뒤집힘 문턱 회전 시간 비 ' + (1 / te).toFixed(1) + ' 배');
      rP.set(p.map(function (v) { return fsig(v); }).join(' → ') + ' g C/(m²·yr)');
      rB.set(b.map(function (v) { return fsig(v); }).join(' → ') + ' g C/m² (회전 시간 ' + t.map(function (v) { return (v * 365).toFixed(0); }).join('·') + '일)');
      var inv = P.m > 1 / te;
      rI.set(inv ? '생물량 피라미드가 뒤집혔다 (회전 시간 비 ' + P.m + ' > ' + (1 / te).toFixed(1) + ')'
        : '두 피라미드 모두 정상형 (회전 시간 비 ' + P.m + ' ≤ ' + (1 / te).toFixed(1) + ')');
      rA.set('꼭대기 포식자 한 마리(해마다 2.0 kg C)에 ' + farea(area()) + ' · 기록 ' + recs.length + '개');
    }

    function layout(w, h) {
      if (w < 620) return { py: { x: 6, y: 4, w: w - 12, h: h * 0.54 }, g: { x: 70, y: h * 0.66, w: w - 92, h: h * 0.26 } };
      return { py: { x: 6, y: 4, w: w * 0.56, h: h - 10 }, g: { x: w * 0.56 + 76, y: 30, w: w * 0.44 - 96, h: h - 86 } };
    }

    function pyramid(T, R, vals, title, unit, cols) {
      var n = vals.length, mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      var lo = Math.log10(Math.max(mn, mx * 1e-7)), hi = Math.log10(mx);
      var bh = Math.min((R.h - 56) / n - 10, 36), gap = 10;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(title, R.x + 42 + (R.w - 42) / 2, R.y);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(unit, R.x + 42 + (R.w - 42) / 2, R.y + 15);
      var ix = R.x + 42, iw = R.w - 42, cx = ix + iw / 2, y0 = R.y + 34;
      for (var i = n - 1; i >= 0; i--) {
        var f = hi > lo ? (Math.log10(Math.max(vals[i], mx * 1e-7)) - lo) / (hi - lo) : 1;
        var bw = Math.max(iw * 0.12, iw * (0.16 + 0.82 * f));
        var y = y0 + (n - 1 - i) * (bh + gap);
        ctx.fillStyle = cols[i][1]; ctx.fillRect(cx - bw / 2, y, bw, bh);
        ctx.strokeStyle = cols[i][0]; ctx.lineWidth = 1.6; ctx.strokeRect(cx - bw / 2, y, bw, bh);
        ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'middle';
        var lab = fsig(vals[i]);
        if (ctx.measureText(lab).width + 10 <= bw) {
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText(lab, cx, y + bh / 2);
        } else {
          ctx.fillStyle = T.figMuted;
          var tw = ctx.measureText(lab).width;
          if (cx + bw / 2 + 5 + tw <= R.x + R.w) { ctx.textAlign = 'left'; ctx.fillText(lab, cx + bw / 2 + 5, y + bh / 2); }
          else { ctx.textAlign = 'right'; ctx.fillText(lab, cx - bw / 2 - 5, y + bh / 2); }
        }
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        ctx.fillText(i === 0 ? '생산자' : '단계 ' + (i + 1), R.x + 38, y + bh / 2);
      }
    }

    function drawPy(T, R) {
      var half = R.w / 2 - 6;
      var cols = [[T.figGreen, T.figSoftGreen], [T.figBlue, T.figSoftBlue], [T.figAmber, T.figSoftAmber], [T.figViolet, T.figSoftViolet]];
      pyramid(T, { x: R.x, y: R.y, w: half, h: R.h }, prods(), '생산량 피라미드', 'g C/(m²·yr)', cols);
      pyramid(T, { x: R.x + half + 12, y: R.y, w: half, h: R.h }, bios(), '생물량 피라미드', 'g C/m²', cols);
      var inv = P.m > 1 / TE();
      ctx.fillStyle = inv ? T.figRed : T.figMuted;
      ctx.font = (inv ? '600 ' : '') + '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      var narrow = R.w < 460;
      ctx.fillText(inv ? (narrow ? '생물량 피라미드가 뒤집혔다' : '생물량 피라미드가 뒤집혔다 — 위가 오래 살고 천천히 돌기 때문이다')
        : (narrow ? '회전 시간 비 > ' + (1 / TE()).toFixed(1) + '배 면 오른쪽이 뒤집힌다'
          : '회전 시간 비를 1/전달 효율 (' + (1 / TE()).toFixed(1) + '배) 보다 크게 하면 오른쪽이 뒤집힌다'),
        R.x + R.w / 2, R.y + R.h - 14);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(narrow ? '가로 길이는 각 피라미드 안에서 값의 로그에 비례' : '칸의 가로 길이는 각 피라미드 안에서 값의 로그에 비례한다', R.x + R.w / 2, R.y + R.h);
    }

    function drawGraph(T, R) {
      var xlo = -3, xhi = 0;              // log10(전달 효율)
      var ylo = 2, yhi = 9;               // log10(넓이 / m²)
      function X(v) { return R.x + (Math.log10(v) - xlo) / (xhi - xlo) * R.w; }
      function Y(v) { return R.y + R.h - (Math.log10(v) - ylo) / (yhi - ylo) * R.h; }
      ctx.fillStyle = T.figPaper; ctx.fillRect(R.x, R.y, R.w, R.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      var i;
      for (i = xlo; i <= xhi; i++) { ctx.beginPath(); ctx.moveTo(X(Math.pow(10, i)), R.y); ctx.lineTo(X(Math.pow(10, i)), R.y + R.h); ctx.stroke(); }
      for (i = ylo; i <= yhi; i++) { ctx.beginPath(); ctx.moveTo(R.x, Y(Math.pow(10, i))); ctx.lineTo(R.x + R.w, Y(Math.pow(10, i))); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (i = xlo; i <= xhi; i++) ctx.fillText((Math.pow(10, i) * 100).toFixed(i <= -2 ? 1 : 0) + ' %', X(Math.pow(10, i)), R.y + R.h + 4);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      var names = ['100 m²', '1000 m²', '1 ha', '10 ha', '1 km²', '10 km²', '100 km²', '1000 km²'];
      for (i = ylo; i <= yhi; i++) ctx.fillText(names[i - ylo], R.x - 5, Y(Math.pow(10, i)));
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('전달 효율 (로그 눈금)', R.x + R.w / 2, R.y + R.h + 22);
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('세로: 필요 넓이 (로그 눈금)', R.x - 56, R.y - 8);
      if (!recs.length) {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('「기록」을 누르면 점이 쌓인다', R.x + R.w / 2, R.y + R.h * 0.5);
      }
      var sorted = recs.slice().sort(function (a, b) { return a.te - b.te; });
      if (sorted.length > 1) {
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.6; ctx.beginPath();
        sorted.forEach(function (r, j) { var x = X(r.te), y = Y(r.area); if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      sorted.forEach(function (r) {
        var x = X(r.te), y = Y(r.area);
        if (x < R.x - 2 || x > R.x + R.w + 2 || y < R.y - 2 || y > R.y + R.h + 2) return;
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill();
      });
      // 지금 값
      var cx = X(TE()), cy = Y(area());
      if (cx >= R.x && cx <= R.x + R.w && cy >= R.y && cy <= R.y + R.h) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 2 * Math.PI); ctx.stroke();
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
        ctx.fillText('지금', cx + 8, cy - 4);
      }
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var L = layout(w, h);
      drawPy(T, L.py);
      drawGraph(T, L.g);
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw(); readouts();
  },
});
