/* 생태학 3 생활사와 행동 생태: 매–비둘기 게임의 혼합 ESS — 보수 행렬, 두 기대 보수 직선과 교점, 복제자 동역학의 수렴, 집단 평균 보수 */
Sims.register('mj-hawk-dove-ess', {
  title: '매–비둘기 게임 — 혼합 ESS 와 복제자 동역학',
  caption: '자원 가치 V 와 부상 비용 C 를 바꾸면 보수 행렬이 따라 바뀐다. 왼쪽 칸의 두 직선은 매와 비둘기의 기대 보수이고, 만나는 곳이 혼합 ESS 빈도 p* = V/C 다(V > C 면 교점이 1 밖으로 나가 매가 순수 ESS 가 된다). ' +
    '같은 칸의 굵은 곡선은 집단 평균 보수여서, 평형이 집단 최적과 다르다는 것이 한눈에 보인다. 오른쪽 아래 칸은 복제자 동역학 dp/dt = p(1−p)[E(매) − E(비둘기)] = p(1−p)(V − pC)/2 를 오일러법으로 푼 궤적으로, 「재생」을 눌러야 그려지기 시작한다(처음에는 비어 있다). ' +
    '초기 빈도를 어디에 두어도 같은 곳으로 모이는지 확인해 보자. 요동 크기를 올리면 세대마다 작은 무작위 흔들림이 더해진다(난수의 씨앗은 고정되어 있어 같은 설정이면 같은 궤적이 나온다). ' +
    '가정: 집단이 충분히 크고 만남이 무작위이며, 보수는 적응도 증분으로 더해지고, 싸움의 결과는 두 전략만으로 정해진다.',
  init: function (api) {
    var st = { V: 40, C: 130, p0: 0.80, noise: 0, p: 0.80, t: 0, run: false, seed: 1 };
    var traj = [];
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.62 : 0.60; },
      label: '왼쪽: 매와 비둘기의 기대 보수 직선, 교점, 집단 평균 보수 곡선. 오른쪽 위: 보수 행렬. 오른쪽 아래: 매 빈도의 시간 궤적'
    });
    var ctx = cv.ctx;
    var rP = api.readout('혼합 ESS 빈도 p* '), rE = api.readout('p* 에서의 평균 보수 '),
        rD = api.readout('모두 비둘기일 때 '), rNow = api.readout('지금의 매 빈도 ');

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-hawk-dove-ess-v', label: '자원 가치 V', min: 0, max: 100, step: 1, value: st.V,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.V = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-hawk-dove-ess-c', label: '부상 비용 C', min: 0, max: 200, step: 1, value: st.C,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.C = v; draw(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-hawk-dove-ess-p0', label: '초기 매 빈도', min: 0, max: 1, step: 0.01, value: st.p0,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.p0 = v; reset(); } });
    api.slider({ parent: g2, id: 'mj-hawk-dove-ess-nz', label: '세대당 요동 크기', min: 0, max: 0.08, step: 0.002, value: st.noise,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.noise = v; draw(); } });
    var g3 = api.group();
    var bRun = api.button('재생', function (b) {
      st.run = !st.run;
      if (st.run) { loop.play(); b.textContent = '멈춤'; } else { loop.pause(); b.textContent = '재생'; }
    }, { primary: true, parent: g3 });
    api.button('30세대 진행', function () { step(30); draw(); }, { parent: g3 });
    api.button('처음으로', function () { reset(); }, { parent: g3 });

    /* ── 보수 ── */
    function EH(p) { return p * (st.V - st.C) / 2 + (1 - p) * st.V; }
    function ED(p) { return (1 - p) * st.V / 2; }
    function WB(p) { return p * EH(p) + (1 - p) * ED(p); }
    function pstar() { return st.C > 0 ? st.V / st.C : 1; }

    /* ── 난수(씨앗 고정) ── */
    var s0 = 20251225;
    function rnd() { s0 = (s0 * 48271) % 2147483647; return s0 / 2147483647; }
    function gauss() { var u = rnd() || 1e-12, v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

    var DT = 0.05;          // 세대 단위
    function step(n) {
      for (var i = 0; i < n; i++) {
        var p = st.p;
        p += DT * p * (1 - p) * (st.V - p * st.C) / 2 / Math.max(1, st.C / 4);
        if (st.noise > 0) p += st.noise * Math.sqrt(DT) * gauss() * Math.sqrt(Math.max(0, p * (1 - p)));
        st.p = Math.min(1, Math.max(0, p));
        st.t += DT;
        if (st.t <= 60.0001) traj.push([st.t, st.p]);
      }
      if (st.t > 60) { st.run = false; loop.pause(); bRun.textContent = '재생'; }
    }
    function reset() {
      st.p = st.p0; st.t = 0; traj.length = 0; s0 = 20251225;
      st.run = false; loop.pause(); bRun.textContent = '재생'; draw();
    }
    var loop = api.loop(function (dt) { if (dt > 0) { step(Math.min(8, Math.max(1, Math.round(dt * 90)))); draw(); } });
    loop.pause();

    /* ── 그리기 도구 ── */
    function proj(x0, y0, x1, y1, xa, xb, ya, yb) {
      return {
        X: function (v) { return x0 + (v - xa) / (xb - xa) * (x1 - x0); },
        Y: function (v) { return y0 + (v - ya) / (yb - ya) * (y1 - y0); }
      };
    }
    function dash(T, x1, y1, x2, y2, col) {
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = col || T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    }
    function dot(p, x, y, col, T, r) {
      ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r || 4.5, 0, 6.2832);
      ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.6; ctx.stroke();
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var narrow = W < 560;
      var ps = pstar(), inside = st.C > 0 && st.V < st.C;

      /* ── 보수 직선 칸 ── */
      var lw = narrow ? W : W * 0.50;
      var lh = narrow ? H * 0.42 : H;
      var lo = Math.min(0, Math.min(EH(1), ED(1))), hi = Math.max(st.V, st.V / 2, 1);
      var ya = Math.floor(Math.min(lo, 0) / 10) * 10 - 5, yb = Math.ceil(hi / 10) * 10 + 8;
      var p1 = proj(54, lh - 42, lw - 18, 32, 0, 1, ya, yb);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p1.X(0), p1.Y(ya)); ctx.lineTo(p1.X(0), p1.Y(yb));
      ctx.moveTo(p1.X(0), p1.Y(ya)); ctx.lineTo(p1.X(1), p1.Y(ya)); ctx.stroke();
      ctx.save(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(p1.X(0), p1.Y(0)); ctx.lineTo(p1.X(1), p1.Y(0)); ctx.stroke(); ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p1.X(v), p1.Y(ya)); ctx.lineTo(p1.X(v), p1.Y(ya) + 4); ctx.stroke();
        ctx.fillText(String(v), p1.X(v), p1.Y(ya) + 16);
      });
      ctx.fillText('집단 안 매의 빈도 p', (p1.X(0) + p1.X(1)) / 2, p1.Y(ya) + 32);
      ctx.textAlign = 'right';
      [ya + 5, 0, Math.round(yb - 8)].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p1.X(0) - 4, p1.Y(v)); ctx.lineTo(p1.X(0), p1.Y(v)); ctx.stroke();
        ctx.fillText(String(Math.round(v)), p1.X(0) - 6, p1.Y(v) + 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('기대 보수와 평형', p1.X(0), p1.Y(yb) - 8);
      function seg(fn, col, w, d) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (d) ctx.setLineDash(d);
        ctx.beginPath();
        for (var i = 0; i <= 100; i++) { var x = i / 100; if (i === 0) ctx.moveTo(p1.X(x), p1.Y(fn(x))); else ctx.lineTo(p1.X(x), p1.Y(fn(x))); }
        ctx.stroke(); ctx.restore();
      }
      seg(WB, T.figMuted, 3.2);
      seg(EH, T.figRed, 2.2);
      seg(ED, T.figTeal, 2.2);
      dash(T, p1.X(0), p1.Y(ED(0)), p1.X(1), p1.Y(ED(0)));
      /* 좁은 화면에서는 오른쪽 끝에 두면 p* 이름표와 겹치므로 왼쪽에 붙인다 */
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = narrow ? 'left' : 'right';
      ctx.fillText('모두 비둘기: ' + ED(0).toFixed(1), narrow ? p1.X(0) + 4 : p1.X(1), p1.Y(ED(0)) - (narrow ? 20 : 6));
      ctx.textAlign = 'left'; ctx.font = 'bold 11px ' + T.fontBody;
      function tagbox(T2, x, y, lines, align) {
        var wmax = 0, i;
        for (i = 0; i < lines.length; i++) {
          ctx.font = (lines[i].bold ? 'bold ' : '') + '11px ' + T2.fontBody;
          wmax = Math.max(wmax, ctx.measureText(lines[i].t).width);
        }
        var h = lines.length * 14 + 6;
        var bx = align === 'right' ? x - wmax - 5 : x - 5;
        ctx.save(); ctx.globalAlpha = 0.82; ctx.fillStyle = T2.figPaper;
        ctx.fillRect(bx, y - 13, wmax + 10, h); ctx.restore();
        ctx.textAlign = 'left';
        for (i = 0; i < lines.length; i++) {
          ctx.font = (lines[i].bold ? 'bold ' : '') + '11px ' + T2.fontBody;
          ctx.fillStyle = lines[i].c;
          ctx.fillText(lines[i].t, bx + 5, y + i * 14);
        }
      }
      ctx.fillStyle = T.figRed; ctx.fillText('매', p1.X(0.03), p1.Y(EH(0.03)) - 8);
      ctx.fillStyle = T.figTeal; ctx.fillText('비둘기', p1.X(0.03), p1.Y(ED(0.03)) + 16);
      tagbox(T, p1.X(0.52), p1.Y(WB(0.52)) + 18, [{ t: '집단 평균', c: T.figMuted }], 'left');
      if (inside) {
        dash(T, p1.X(ps), p1.Y(ya), p1.X(ps), p1.Y(EH(ps)), T.figInk);
        dot(p1, ps, EH(ps), T.figInk, T, 5.2);
        var rt = ps > 0.62;
        tagbox(T, p1.X(ps) + (rt ? -9 : 9), p1.Y(EH(ps)) - 14,
               [{ t: 'p* = V/C = ' + ps.toFixed(3), c: T.figInk, bold: true },
                { t: 'ESS 의 평균 보수 ' + WB(ps).toFixed(2), c: T.figMuted }], rt ? 'right' : 'left');
      } else {
        ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(st.C > 0 ? 'V ≥ C — 매가 순수 ESS (p → 1)' : 'C = 0 — 매가 순수 ESS', p1.X(1), p1.Y(yb) + 6);
      }
      dot(p1, st.p, EH(st.p), T.figAmber, T, 4.4);

      /* ── 보수 행렬 ── */
      var rx = narrow ? 16 : lw + 10, ry = narrow ? H * 0.44 : 30;
      var rw = narrow ? W - 32 : W - lw - 26;
      var cwid = Math.min(96, (rw - 70) / 2), rh = 26;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('보수 행렬 (V = ' + st.V + ', C = ' + st.C + ')', rx, ry);
      var tx = rx + 66, ty = ry + 14;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      ctx.fillText('상대: 매', tx + cwid / 2, ty + 15);
      ctx.fillText('상대: 비둘기', tx + cwid * 1.5, ty + 15);
      var cells = [[(st.V - st.C) / 2, st.V], [0, st.V / 2]];
      ['매', '비둘기'].forEach(function (nm, i) {
        ctx.textAlign = 'right'; ctx.fillStyle = i === 0 ? T.figRed : T.figTeal;
        ctx.font = 'bold 11px ' + T.fontBody;
        ctx.fillText(nm, tx - 6, ty + 24 + rh * (i + 1) - 8);
        for (var j = 0; j < 2; j++) {
          var x = tx + cwid * j, y = ty + 22 + rh * i;
          ctx.fillStyle = (i + j) % 2 ? T.figPanel : T.figPaper;
          ctx.fillRect(x, y, cwid, rh);
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, cwid, rh);
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText(cells[i][j].toFixed(1), x + cwid / 2, y + 17);
        }
      });

      /* ── 궤적 칸 ── */
      var tx0 = narrow ? 54 : lw + 44;
      var ty0 = narrow ? H - 40 : H - 42, ty1 = narrow ? H * 0.70 : ry + 132;
      var p2 = proj(tx0, ty0, W - 18, ty1, 0, 60, 0, 1);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p2.X(0), p2.Y(0)); ctx.lineTo(p2.X(0), p2.Y(1));
      ctx.moveTo(p2.X(0), p2.Y(0)); ctx.lineTo(p2.X(60), p2.Y(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 20, 40, 60].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p2.X(v), p2.Y(0)); ctx.lineTo(p2.X(v), p2.Y(0) + 4); ctx.stroke();
        ctx.fillText(String(v), p2.X(v), p2.Y(0) + 16);
      });
      ctx.fillText('세대', (p2.X(0) + p2.X(60)) / 2, p2.Y(0) + 31);
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (v) {
        ctx.beginPath(); ctx.strokeStyle = T.figInk;
        ctx.moveTo(p2.X(0) - 4, p2.Y(v)); ctx.lineTo(p2.X(0), p2.Y(v)); ctx.stroke();
        ctx.fillText(v.toFixed(1), p2.X(0) - 6, p2.Y(v) + 4);
      });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText('매 빈도의 궤적', p2.X(0), p2.Y(1) - 8);
      if (inside) {
        dash(T, p2.X(0), p2.Y(ps), p2.X(60), p2.Y(ps), T.figInk);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('p*', p2.X(60), p2.Y(ps) - 6);
      }
      if (traj.length < 2) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('「재생」을 누르면 궤적이 그려진다', (p2.X(0) + p2.X(60)) / 2, (p2.Y(0) + p2.Y(1)) / 2);
      } else {
        ctx.save(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
        traj.forEach(function (q, i) { if (i === 0) ctx.moveTo(p2.X(q[0]), p2.Y(q[1])); else ctx.lineTo(p2.X(q[0]), p2.Y(q[1])); });
        ctx.stroke(); ctx.restore();
        dot(p2, traj[traj.length - 1][0], traj[traj.length - 1][1], T.figAmber, T, 4.2);
      }

      rP.set(inside ? ps.toFixed(3) : (st.V >= st.C ? '없다 — 매가 순수 ESS' : '—'));
      rE.set(inside ? WB(ps).toFixed(2) : WB(1).toFixed(2) + ' (모두 매)');
      rD.set(ED(0).toFixed(2));
      rNow.set(st.p.toFixed(3) + ' (' + st.t.toFixed(1) + '세대)');
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
