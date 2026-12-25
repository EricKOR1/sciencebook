/* devbio-3 ① 난할·중기 포배 전이 실험대.
   알 하나를 n 번 쪼개면 세포 수 2^n, 세포 지름 d0·2^(−n/3), 막 넓이 합은 처음의 2^(n/3) 배가 된다.
   DNA 양은 2^n 에 비례하고 세포질 총량은 그대로이므로 핵–세포질 비도 2^n 에 비례한다.
   억제 인자가 희석되어 처음 비의 A/a 배에 이르는 난할 횟수 n* 가 MBT 다: 2^n·(배수성/2) ≥ (A/a)·(세포질 비율). */
(function () {
  function mbtN(Aa, ploidy, frac) {
    var x = Aa * frac / (ploidy / 2);
    return Math.max(1, Math.ceil(Math.log(x) / Math.LN2 - 1e-9));
  }
  function cycleMin(k, ns) { return k === 1 ? 90 : (k <= ns ? 30 : 30 + 20 * (k - ns)); }
  function timeTo(n, ns) { var s = 0; for (var k = 1; k <= n; k++) s += cycleMin(k, ns); return s; }
  var core = { mbtN: mbtN, cycleMin: cycleMin, timeTo: timeTo };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-cleavage-mbt-bench', {
    title: '난할과 중기 포배 전이 실험대',
    caption: '알은 커지지 않고 쪼개지기만 한다. 왼쪽 단면에서 세포 수는 2배씩 늘고 세포 지름은 2^(1/3) ≈ 1.26 배씩 줄며, 막 넓이 합은 2^(1/3) 배씩 늘어난다. '
      + '오른쪽 위는 적정 그림이다. 세포 하나당 DNA 양(파랑)이 2배씩 오르다가 억제 인자가 정하는 문턱(붉은 가로선)을 넘는 난할 횟수가 중기 포배 전이(MBT)다. '
      + '문턱은 처음 핵–세포질 비의 몇 배인가(A/a)와 세포질 양이 정하고, 배수성은 한 번에 얼마나 오르는가를 바꾼다. 반수체로 만들면 한 번 더, 4배체로 만들면 한 번 덜 쪼개야 한다는 것을 직접 맞춰 보자. '
      + '오른쪽 아래는 세포 수·세포 지름·막 넓이 합을 같은 로그 축에 겹쳐 그린 것이다. 난황 단추는 난할 양식을 바꾼다. 약단황란에서는 셋째 분할면이 동물극 쪽으로 치우쳐 소할구와 대할구가 생기고, '
      + '단황란(조류·어류)에서는 난황 위의 원반만, 중황란(곤충)에서는 핵만 먼저 나뉜다. 세포 주기 길이는 양서류를 본떠 첫 주기 90분, 그 뒤 30분으로 두었고 MBT 뒤에는 길어지게 했다. 단면은 모식이어서 칸의 배치가 실제 할구 배열과 똑같지는 않다.',
    init: function (api) {
      var T, st = { d0: 1000, frac: 1, aaExp: 11, ploidy: 2, yolk: 'meso', n: 0, acc: 0, run: !api.reduced };
      var c = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.66; }, label: '난할 단면과 핵–세포질 비 적정 그래프' });
      var ctx = c.ctx;
      var rN = api.readout('MBT 가 되는 난할 횟수 n = ');
      var rC = api.readout('그때 세포 수 = ');
      var rD = api.readout('그때 세포 지름 = ');
      var rA = api.readout('막 넓이 합 = 처음의 ');
      var rT = api.readout('걸린 시간 ≈ ');
      function Aa() { return Math.pow(2, st.aaExp); }
      function ns() { return mbtN(Aa(), st.ploidy, st.frac); }
      function nmax() { return Math.max(14, ns() + 3); }

      api.slider({ id: 'mj-cmb-d0', label: '알 지름', min: 60, max: 1500, step: 10, value: st.d0,
        format: function (v) { return v + ' µm'; }, onInput: function (v) { st.d0 = v; show(); } });
      api.slider({ id: 'mj-cmb-frac', label: '세포질 양(온전한 알 대비)', min: 0.25, max: 1, step: 0.05, value: st.frac,
        format: function (v) { return (+v).toFixed(2) + ' 배'; }, onInput: function (v) { st.frac = +v; reset(); } });
      api.slider({ id: 'mj-cmb-aa', label: '문턱 A/a(처음 비의 몇 배)', min: 10, max: 14, step: 1, value: st.aaExp,
        format: function (v) { return Math.pow(2, v) + ' 배'; }, onInput: function (v) { st.aaExp = +v; reset(); } });
      var gY = api.group(), yb = {};
      [['iso', '등황란(성게)'], ['meso', '약단황란(개구리)'], ['telo', '단황란(어류·조류)'], ['centro', '중황란(곤충)']].forEach(function (p) {
        yb[p[0]] = api.button(p[1], function () { st.yolk = p[0]; markY(); reset(); }, { parent: gY, toggle: true, pressed: st.yolk === p[0] });
      });
      function markY() { Object.keys(yb).forEach(function (k) { yb[k].setAttribute('aria-pressed', st.yolk === k ? 'true' : 'false'); }); }
      var gP = api.group(), pb = {};
      [[1, '반수체'], [2, '2배체'], [4, '4배체']].forEach(function (p) {
        pb[p[0]] = api.button(p[1], function () { st.ploidy = p[0]; markP(); reset(); }, { parent: gP, toggle: true, pressed: st.ploidy === p[0] });
      });
      function markP() { Object.keys(pb).forEach(function (k) { pb[k].setAttribute('aria-pressed', st.ploidy === +k ? 'true' : 'false'); }); }
      var gB = api.group();
      api.button('처음부터', function () { reset(); }, { parent: gB });
      var bRun = api.button(st.run ? '멈춤' : '재개', function (b) { st.run = !st.run; b.textContent = st.run ? '멈춤' : '재개'; if (st.run) loop.play(); else loop.pause(); }, { parent: gB });
      api.button('MBT 까지 건너뛰기', function () { st.n = ns(); st.acc = 0; show(); }, { parent: gB, primary: true });

      function reset() { st.n = 0; st.acc = 0; show(); }

      // ── 모식 단면: 칸 나누기
      function regions(n) {
        var rs, k, i, out, r, y, x;
        if (st.yolk === 'telo') rs = [{ x0: -0.72, y0: -0.99, x1: 0.72, y1: -0.62 }];
        else rs = [{ x0: -1, y0: -1, x1: 1, y1: 1 }];
        var yP = st.yolk === 'meso' ? -0.226 : 0;
        for (k = 1; k <= n; k++) {
          out = [];
          for (i = 0; i < rs.length; i++) {
            r = rs[i];
            if (k === 3 && st.yolk !== 'telo') {
              y = yP; if (y <= r.y0 + 0.02 || y >= r.y1 - 0.02) y = (r.y0 + r.y1) / 2;
              out.push({ x0: r.x0, y0: r.y0, x1: r.x1, y1: y }); out.push({ x0: r.x0, y0: y, x1: r.x1, y1: r.y1 });
            } else if (r.x1 - r.x0 >= r.y1 - r.y0) {
              x = (r.x0 + r.x1) / 2;
              out.push({ x0: r.x0, y0: r.y0, x1: x, y1: r.y1 }); out.push({ x0: x, y0: r.y0, x1: r.x1, y1: r.y1 });
            } else {
              y = (r.y0 + r.y1) / 2;
              out.push({ x0: r.x0, y0: r.y0, x1: r.x1, y1: y }); out.push({ x0: r.x0, y0: y, x1: r.x1, y1: r.y1 });
            }
          }
          rs = out;
          if (rs.length > 2048) break;
        }
        return rs;
      }
      function drawEmbryo(x0, y0, w, h) {
        var n = st.n, R = Math.min(w, h) * 0.34, cx = x0 + w / 2, cy = y0 + h * 0.45;
        ctx.save();
        ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
        ctx.fillText(['등황란 — 전할(같게)', '약단황란 — 전할(치우치게)', '단황란 — 부분 할(원반)', '중황란 — 부분 할(겉)'][['iso', 'meso', 'telo', 'centro'].indexOf(st.yolk)], cx, y0 + 16);
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = st.yolk === 'iso' ? T.figSoftBlue : T.figSoftAmber; ctx.fill();
        if (st.yolk === 'centro') {
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
          var cnt = Math.min(Math.pow(2, n), 72), rr = n <= 4 ? 0.14 * n / 4 : Math.min(0.80, 0.14 + 0.165 * (n - 4));
          if (n >= 9) { ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, 0, 7); ctx.strokeStyle = T.figBlue; ctx.lineWidth = Math.max(2, R * 0.09); ctx.stroke(); }
          for (var q = 0; q < cnt; q++) {
            var a = n <= 4 ? q * 2.399963 : (q + 0.5) * 2 * Math.PI / cnt, rad = n <= 4 ? rr * Math.sqrt((q + 0.5) / cnt) : rr;
            ctx.beginPath(); ctx.arc(cx + R * rad * Math.cos(a), cy + R * rad * Math.sin(a), Math.max(1.4, R * 0.03), 0, 7);
            ctx.fillStyle = T.figViolet; ctx.fill();
          }
          ctx.restore();
        } else {
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
          var rs = regions(n);
          ctx.lineWidth = Math.max(0.35, Math.min(1.4, 40 / rs.length + 0.5));
          ctx.strokeStyle = T.figBlue;
          ctx.globalAlpha = rs.length > 512 ? 0.75 : 1;
          for (var i = 0; i < rs.length; i++) {
            var r = rs[i], px = cx + r.x0 * R, py = cy + r.y0 * R, pw = (r.x1 - r.x0) * R, ph = (r.y1 - r.y0) * R;
            ctx.fillStyle = T.figSoftBlue; ctx.fillRect(px, py, pw, ph);
            ctx.strokeRect(px, py, pw, ph);
          }
          ctx.globalAlpha = 1;
          ctx.restore();
        }
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.stroke();
        // 지름 눈금
        var yb2 = cy + R + 20;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx - R, yb2); ctx.lineTo(cx + R, yb2);
        ctx.moveTo(cx - R, yb2 - 4); ctx.lineTo(cx - R, yb2 + 4); ctx.moveTo(cx + R, yb2 - 4); ctx.lineTo(cx + R, yb2 + 4); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('배아 지름 ' + st.d0 + ' µm — 난할 내내 그대로', cx, yb2 + 16);
        ctx.fillStyle = T.figInk; ctx.font = '600 14px ' + T.fontBody;
        var cells = Math.pow(2, n), unit = st.yolk === 'centro' ? '핵 ' : '세포 ';
        ctx.fillText('난할 ' + n + '회 · ' + unit + (cells >= 1e4 ? cells.toExponential(1).replace('e+', '×10^') : cells) + '개', cx, yb2 + 38);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText((part() ? '난할이 일부에서만 일어난다' : '세포 지름 ' + fmt(st.d0 * Math.pow(st.frac, 1 / 3) * Math.pow(2, -n / 3)) + ' µm') + ' · 시각 ' + hm(timeTo(n, ns())), cx, yb2 + 56);
        if (n >= ns()) {
          ctx.fillStyle = T.figRed; ctx.font = '600 13px ' + T.fontBody;
          ctx.fillText('MBT 지남 — 주기가 길어지고 비동시적', cx, yb2 + 76);
        }
        ctx.restore();
      }
      function part() { return st.yolk === 'telo' || st.yolk === 'centro'; }
      function fmt(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2); }
      function hm(m) { var h = Math.floor(m / 60); return (h ? h + '시간 ' : '') + Math.round(m - h * 60) + '분'; }

      // ── 로그 축 그래프 틀
      function frame(x0, y0, w, h, title, dec) {
        ctx.save();
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, w, h);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(title, x0 + 8, y0 + 16);
        ctx.restore();
      }
      function gx(x0, w, n) { return x0 + 34 + (w - 46) * n / nmax(); }
      function gy(y0, h, v, dec) { var e = Math.log(v) / Math.LN10; return y0 + h - 36 - (h - 62) * Math.max(0, Math.min(1, e / dec)); }
      function grid(x0, y0, w, h, dec) {
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        for (var e = 0; e <= dec; e++) {
          var y = gy(y0, h, Math.pow(10, e), dec);
          ctx.beginPath(); ctx.moveTo(x0 + 34, y); ctx.lineTo(x0 + w - 12, y); ctx.stroke();
          ctx.textAlign = 'right'; ctx.fillText(e === 0 ? '1' : '10^' + e, x0 + 30, y + 4);
        }
        ctx.textAlign = 'center';
        for (var n = 0; n <= nmax(); n += 2) ctx.fillText(n, gx(x0, w, n), y0 + h - 20);
        ctx.fillText('난할 횟수 n', x0 + w / 2 + 10, y0 + h - 6);
        ctx.restore();
      }
      function curve(x0, y0, w, h, dec, f, col, dash) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        for (var n = 0; n <= nmax(); n++) { var X = gx(x0, w, n), Y = gy(y0, h, f(n), dec); if (n === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
        ctx.stroke(); ctx.restore();
      }
      function drawTitr(x0, y0, w, h) {
        var dec = 5, N = ns(), A = Aa() * st.frac, pl = st.ploidy / 2;
        frame(x0, y0, w, h, '핵–세포질 비의 적정 — 문턱을 넘는 n 이 MBT', dec);
        grid(x0, y0, w, h, dec);
        ctx.save();
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        var yA = gy(y0, h, A, dec);
        ctx.beginPath(); ctx.moveTo(x0 + 34, yA); ctx.lineTo(x0 + w - 12, yA); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('문턱 ' + Math.round(A) + ' a', x0 + 38, yA - 6 < y0 + 52 ? yA + 17 : yA - 6);
        curve(x0, y0, w, h, dec, function (n) { return Math.pow(2, n) * pl; }, T.figBlue);
        var X = gx(x0, w, N), Y = gy(y0, h, Math.pow(2, N) * pl, dec);
        ctx.beginPath(); ctx.arc(X, Y, 5, 0, 7); ctx.fillStyle = T.figBlue; ctx.fill();
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, y0 + h - 36); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText('n = ' + N, X, y0 + h - 40);
        var Xn = gx(x0, w, st.n);
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(Xn, y0 + 24); ctx.lineTo(Xn, y0 + h - 36); ctx.stroke();
        ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
        var lab = '세포 하나의 DNA 양(처음 a 의 배수)';
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0 + 69, y0 + 24, ctx.measureText(lab).width + 6, 16);
        ctx.fillStyle = T.figBlue; ctx.fillText(lab, x0 + 72, y0 + 36);
        ctx.restore();
      }
      function drawSize(x0, y0, w, h) {
        var dec = 5;
        frame(x0, y0, w, h, '크기 — 세포 수 · 세포 지름 · 막 넓이 합', dec);
        grid(x0, y0, w, h, dec);
        var d0 = st.d0 * Math.pow(st.frac, 1 / 3);
        curve(x0, y0, w, h, dec, function (n) { return Math.pow(2, n); }, T.figBlue);
        curve(x0, y0, w, h, dec, function (n) { return d0 * Math.pow(2, -n / 3); }, T.figRed);
        curve(x0, y0, w, h, dec, function (n) { return Math.pow(2, n / 3); }, T.figGreen);
        var Xn = gx(x0, w, st.n);
        ctx.save(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(Xn, y0 + 24); ctx.lineTo(Xn, y0 + h - 36); ctx.stroke();
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        var items = [[T.figBlue, '세포 수 2^n'], [T.figRed, '세포 지름 µm'], [T.figGreen, '막 넓이 합(배)']];
        var lw = 0;
        for (var k = 0; k < items.length; k++) lw = Math.max(lw, ctx.measureText(items[k][1]).width);
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0 + 53, y0 + 22, lw + 32, items.length * 16 + 2);
        for (var i = 0; i < items.length; i++) {
          ctx.strokeStyle = items[i][0]; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(x0 + 56, y0 + 30 + i * 16); ctx.lineTo(x0 + 76, y0 + 30 + i * 16); ctx.stroke();
          ctx.fillStyle = items[i][0]; ctx.fillText(items[i][1], x0 + 82, y0 + 34 + i * 16);
        }
        ctx.restore();
      }
      function show() {
        T = api.tokens();
        var w = c.w, h = c.h;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
        if (w >= 560) {
          drawEmbryo(0, 0, w * 0.42, h);
          drawTitr(w * 0.44, 4, w * 0.56 - 8, h / 2 - 12);
          drawSize(w * 0.44, h / 2 + 6, w * 0.56 - 8, h / 2 - 20);
        } else {
          drawEmbryo(0, 0, w, h * 0.42);
          drawTitr(2, h * 0.44, w - 4, h * 0.27);
          drawSize(2, h * 0.73, w - 4, h * 0.26);
        }
        var N = ns(), cells = Math.pow(2, N);
        rN.set(N + ' 회');
        rC.set((cells >= 1e4 ? (cells / 1000).toFixed(1) + ' 천' : cells) + ' 개');
        rD.set(part() ? '부분 할 — 해당 없음' : fmt(st.d0 * Math.pow(st.frac, 1 / 3) * Math.pow(2, -N / 3)) + ' µm');
        rA.set(Math.pow(2, N / 3).toFixed(1) + ' 배');
        rT.set(hm(timeTo(N, N)));
      }
      var loop = api.loop(function (dt) {
        if (!st.run) return;
        var N = ns(), last = Math.max(N + 3, 1);
        if (st.n >= last) { st.acc = 0; return; }
        st.acc += dt * 60;                       // 1초 = 60분
        var need = cycleMin(st.n + 1, N);
        if (st.acc >= need) { st.acc -= need; st.n++; }
        show();
      });
      api.onResize(show);
      markY(); markP(); show();
      if (st.run) loop.play();
    }
  });
})();
