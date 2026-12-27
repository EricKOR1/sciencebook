/* 광물·암석학 7 변성상 계열(⑨): P–T 평면 위를 걷는 지온 기울기 — 겉보기 지온 기울기·지각 밀도·최대 깊이를 바꾸며 경로가 지나는 변성상의 차례와 계열, 판 환경을 읽는다 */
Sims.register('mj-facies-geotherm-walk', {
  title: 'P–T 평면 위를 걷는 지온 기울기',
  caption: '변성상 구역도 위에 겉보기 지온 기울기가 그리는 직선 경로를 얹었다. 막대로 기울기(5~70 ℃/km)와 지각 밀도, 최대 깊이를 바꾸면 경로가 다시 그려지고, 경로가 지나는 변성상의 차례와 계열 이름, 그에 해당하는 판 환경이 오른쪽 칸에 나온다. ' +
    '기울기를 10 ℃/km 가까이 내렸다가 50 ℃/km 위로 올려 보면 같은 깊이에서도 지나는 변성상이 통째로 바뀐다. 밀도를 키우면 같은 깊이의 압력이 커져 경로가 더 서고, 오른쪽 깊이 눈금도 함께 바뀐다. ' +
    '단순화: 지온은 깊이에 정비례한다고 보았고(실제 지온 곡선은 위로 볼록하다), 압력은 암석 기둥의 무게 P = ρgz 로만 구했다. 구역의 범위는 본문 표의 어림값이다. 구역의 경계는 선이 아니라 폭이 있는 전이대여서 구역 사이를 띄워 그렸고, 그 틈에 들어간 구간과 구역의 모서리만 스치는 짧은 구간은 차례에서 뺐다. 용융 개시선은 물이 포화된 화강암질 조성의 것이다.',
  init: function (api) {
    /* 구역의 범위는 본문 ⑧ 표의 온도·압력 어림값 그대로다(그림 7-8 과 같은 다각형·같은 색). 표의 범위 사이에 남는 틈은 전이대다. */
    var FAC = [
      { k: 'diag', n: '속성 작용', f: 'fig-paper', s: 'fig-line', p: [[0, 0], [100, 0], [100, 0.30], [0, 0.30]] },
      { k: 'ze', n: '비석상', f: 'fig-soft-teal', s: 'fig-teal', lp: [163, 0.15], p: [[100, 0], [250, 0], [250, 0.20], [200, 0.30], [100, 0.30]] },
      { k: 'pp', n: '프레나이트–펌펠리아이트상', f: 'fig-soft-red', s: 'fig-red', p: [[250, 0.20], [300, 0.20], [300, 0.40], [200, 0.40], [200, 0.30]] },
      { k: 'hf', n: '혼펠스상', f: 'fig-soft-violet', s: 'fig-violet', lp: [600, 0.10], p: [[400, 0], [800, 0], [800, 0.20], [400, 0.20]] },
      { k: 'sa', n: '새니디나이트상', f: 'fig-soft-teal', s: 'fig-teal', p: [[800, 0], [1000, 0], [1000, 0.20], [800, 0.20]] },
      { k: 'gs', n: '녹색 편암상', ln: ['녹색', '편암상'], f: 'fig-soft-green', s: 'fig-green', lp: [425, 0.48], p: [[350, 0.20], [500, 0.20], [500, 0.80], [450, 0.80], [350, 0.72]] },
      { k: 'am', n: '각섬암상', f: 'fig-soft-amber', s: 'fig-amber', lp: [600, 0.90], p: [[500, 0.30], [700, 0.30], [700, 1.30], [500, 1.22]] },
      { k: 'gr', n: '백립암상', f: 'fig-soft-red', s: 'fig-red', lp: [850, 0.86], p: [[700, 0.40], [1000, 0.40], [1000, 1.42], [700, 1.30]] },
      { k: 'bs', n: '청색 편암상', f: 'fig-soft-blue', s: 'fig-blue', lp: [325, 1.40], p: [[200, 0.60], [450, 0.80], [450, 2.0], [200, 2.0]] },
      { k: 'ec', n: '에클로자이트상', f: 'fig-soft-violet', s: 'fig-violet', lp: [815, 1.60], p: [[450, 1.20], [1000, 1.42], [1000, 2.0], [450, 2.0]] }
    ];
    var TMAX = 1000, PMAX = 2.0;
    var st = { grad: 30, rho: 2800, zmax: 30 };

    /* 물 포화 화강암질 용융 개시선: 0.3 GPa 에서 680 ℃, 1.0 GPa 에서 650 ℃ */
    function solidusT(P) { return 632.857 + 18.857 / (P + 0.1); }
    function pressureGPa(z) { return st.rho * 9.8 * z * 1e3 / 1e9; }   /* z[km] -> GPa */
    function depthKm(P) { return P * 1e9 / (st.rho * 9.8) / 1e3; }

    function inPoly(pt, poly) {
      var x = pt[0], y = pt[1], inside = false, i, j;
      for (i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
      }
      return inside;
    }
    function facAt(T, P) {
      for (var i = 0; i < FAC.length; i++) if (inPoly([T, P], FAC[i].p)) return FAC[i];
      return null;
    }

    /* 경로가 지나는 변성상의 차례 — 그림(1000 ℃, 2.0 GPa) 밖으로 나간 뒤는 세지 않는다.
       구역의 모서리만 스치는 짧은 구간(그림 대각선의 약 3 % 미만)은 차례에서 뺀다. */
    function walk() {
      var runs = [], seq = [], melt = null, N = 1400, i, cur = null;
      for (i = 0; i <= N; i++) {
        var z = st.zmax * i / N;
        var P = pressureGPa(z), T = st.grad * z;
        if (T > TMAX || P > PMAX) break;
        if (melt === null && T >= solidusT(P)) melt = { z: z, T: T, P: P };
        var f = facAt(T, P);
        if (f && cur && cur.f.k === f.k) { cur.T1 = T; cur.P1 = P; }
        else if (f) { cur = { f: f, T0: T, P0: P, T1: T, P1: P, first: i === 0 }; runs.push(cur); }
        else cur = null;
      }
      runs.forEach(function (r, j) {
        var len = Math.hypot((r.T1 - r.T0) / TMAX, (r.P1 - r.P0) / PMAX);
        var open = j === runs.length - 1 && cur === r;       /* 경로 끝이 이 구역 안에 있으면 짧아도 센다 */
        if (len < 0.03 && !open && !r.first) return;
        if (!seq.length || seq[seq.length - 1].k !== r.f.k) seq.push(r.f);
      });
      return { seq: seq, melt: melt };
    }
    function series() {
      var g = st.grad;
      if (g <= 12) return ['고압형', '섭입대의 해구 쪽'];
      if (g < 18) return ['고압형과 중압형 사이', '섭입대 안쪽, 두꺼워진 지각의 찬 부분'];
      if (g <= 32) return ['중압형(바로우형)', '대륙 충돌대, 두꺼워진 지각'];
      if (g < 35) return ['중압형과 저압형 사이', '충돌대 가장자리, 관입체가 더해진 지각'];
      return ['저압형(버컨형)', '호상 열도, 열곡, 관입체가 많은 지각'];
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.56 : 0.56; },
      label: '왼쪽은 온도 0~1000 ℃, 압력 0~2.0 GPa 의 변성상 구역도이고 오른쪽에 깊이 눈금이 있다. 원점에서 뻗는 직선이 지금 지온 기울기의 경로이며, 옆 칸에 그 경로가 지나는 변성상의 차례가 적힌다.'
    });
    var ctx = cv.ctx;
    var rEnd = api.readout('경로 끝 ');
    var rSer = api.readout('계열 ');
    var rEnv = api.readout('판 환경 ');
    var rMelt = api.readout('부분 용융 ');

    api.slider({
      id: 'mj-facies-geotherm-walk-grad', label: '겉보기 지온 기울기', min: 5, max: 70, step: 1, value: st.grad,
      format: function (v) { return v + ' ℃/km'; },
      onInput: function (v) { st.grad = v; draw(); }
    });
    api.slider({
      id: 'mj-facies-geotherm-walk-rho', label: '지각 밀도', min: 2700, max: 3300, step: 25, value: st.rho,
      format: function (v) { return v + ' kg/m³'; },
      onInput: function (v) { st.rho = v; draw(); }
    });
    api.slider({
      id: 'mj-facies-geotherm-walk-zmax', label: '최대 깊이', min: 5, max: 70, step: 1, value: st.zmax,
      format: function (v) { return v + ' km'; },
      onInput: function (v) { st.zmax = v; draw(); }
    });

    function inset(pts, d, X, Y) {
      var n = pts.length, i, cx = 0, cy = 0, lines = [], out = [];
      var q = pts.map(function (p) { return [X(p[0]), Y(p[1])]; });
      for (i = 0; i < n; i++) { cx += q[i][0] / n; cy += q[i][1] / n; }
      for (i = 0; i < n; i++) {
        var a = q[i], b = q[(i + 1) % n];
        var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-9;
        var nx = -dy / L, ny = dx / L;
        var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        if ((cx - mx) * nx + (cy - my) * ny < 0) { nx = -nx; ny = -ny; }
        lines.push([a[0] + nx * d, a[1] + ny * d, b[0] + nx * d, b[1] + ny * d]);
      }
      for (i = 0; i < n; i++) {
        var p1 = lines[(i - 1 + n) % n], p2 = lines[i];
        var den = (p1[2] - p1[0]) * (p2[3] - p2[1]) - (p1[3] - p1[1]) * (p2[2] - p2[0]);
        if (Math.abs(den) < 1e-9) { out.push([p2[0], p2[1]]); continue; }
        var t = ((p2[0] - p1[0]) * (p2[3] - p2[1]) - (p2[1] - p1[1]) * (p2[2] - p2[0])) / den;
        out.push([p1[0] + t * (p1[2] - p1[0]), p1[1] + t * (p1[3] - p1[1])]);
      }
      return out;
    }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h;
      var tall = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + t.fontBody;
      var px0 = 36, px1 = tall ? w - 52 : Math.round(w * 0.56) - 52;
      var py0 = 14, py1 = (tall ? Math.round(h * 0.54) : h) - 34;
      var X = function (T) { return px0 + T / TMAX * (px1 - px0); };
      var Y = function (P) { return py1 - Math.min(P, PMAX) / PMAX * (py1 - py0); };

      /* 바탕 */
      ctx.fillStyle = t.figPanel || t.paper; ctx.fillRect(px0, py0, px1 - px0, py1 - py0);
      /* 변성상 구역 — 경계는 전이대여서 서로 띄워 그린다 */
      FAC.forEach(function (f) {
        var q = inset(f.p, 2.2, X, Y), i;
        ctx.beginPath();
        for (i = 0; i < q.length; i++) ctx[i ? 'lineTo' : 'moveTo'](q[i][0], q[i][1]);
        ctx.closePath();
        ctx.fillStyle = t[f.f.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })];
        ctx.fill();
        ctx.strokeStyle = t[f.s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })];
        ctx.lineWidth = 1; ctx.stroke();
      });
      /* 용융 개시선 */
      ctx.beginPath();
      for (var P = 0; P <= PMAX + 1e-9; P += 0.02) {
        var Ts = solidusT(P);
        if (P === 0) ctx.moveTo(X(Ts), Y(P)); else ctx.lineTo(X(Ts), Y(P));
      }
      ctx.strokeStyle = t.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '11px ' + t.fontBody; ctx.fillStyle = t.figRed;
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('용융 개시선', X(solidusT(1.84)) + 6, Y(1.84));

      /* 축 */
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(px0, py1); ctx.lineTo(px1, py1); ctx.stroke();
      ctx.fillStyle = t.figInk; ctx.font = '11px ' + t.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var T2 = 0; T2 <= TMAX; T2 += 200) {
        ctx.beginPath(); ctx.moveTo(X(T2), py1); ctx.lineTo(X(T2), py1 + 4); ctx.stroke();
        ctx.fillText(String(T2), X(T2), py1 + 6);
      }
      ctx.fillText('온도 (℃)', (px0 + px1) / 2, py1 + 20);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var P2 = 0; P2 <= PMAX; P2 += 0.5) {
        ctx.beginPath(); ctx.moveTo(px0 - 4, Y(P2)); ctx.lineTo(px0, Y(P2)); ctx.stroke();
        ctx.fillText(P2.toFixed(1), px0 - 6, Y(P2));
      }
      ctx.save(); ctx.translate(11, (py0 + py1) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('압력 (GPa)', 0, 0); ctx.restore();
      /* 오른쪽 깊이 눈금 — 지금 밀도로 환산한 값 */
      ctx.strokeStyle = t.figMuted; ctx.beginPath(); ctx.moveTo(px1, py0); ctx.lineTo(px1, py1); ctx.stroke();
      ctx.fillStyle = t.figMuted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      for (var zk = 0; zk <= 75; zk += 15) {
        var Pz = pressureGPa(zk);
        if (Pz > PMAX) break;
        ctx.beginPath(); ctx.moveTo(px1, Y(Pz)); ctx.lineTo(px1 + 4, Y(Pz)); ctx.stroke();
        ctx.fillText(String(zk), px1 + 6, Y(Pz));
      }
      ctx.save(); ctx.translate(px1 + 42, (py0 + py1) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('깊이 (km)', 0, 0); ctx.restore();

      /* 경로 */
      var r = walk();
      var Pend = pressureGPa(st.zmax), Tend = st.grad * st.zmax;
      var over = Pend > PMAX || Tend > TMAX;
      var tc = Math.min(1, Math.min(PMAX / (Pend || 1e-9), TMAX / (Tend || 1e-9)));
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(Tend * tc), Y(Pend * tc));
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(X(Tend * tc), Y(Pend * tc), 5, 0, 6.2832);
      ctx.fillStyle = over ? t.figAmber : t.figInk; ctx.fill();
      ctx.strokeStyle = t.figPaper; ctx.lineWidth = 1.4; ctx.stroke();
      if (r.melt) {
        var mx2 = X(r.melt.T), my2 = Y(Math.min(r.melt.P, PMAX));
        ctx.beginPath(); ctx.arc(mx2, my2, 6, 0, 6.2832);
        ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.2; ctx.stroke();
      }

      /* 넓은 구역에만 이름 — 경로를 그린 뒤에, 바탕색 테를 둘러 적는다(경로에 가리지 않게) */
      if (px1 - px0 > 230) {
        ctx.font = '11px ' + t.fontBody;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        FAC.forEach(function (f) {
          if (!f.lp) return;
          var ls = f.ln || [f.n], j;
          for (j = 0; j < ls.length; j++) {
            var lx = X(f.lp[0]), ly = Y(f.lp[1]) + (j - (ls.length - 1) / 2) * 13;
            ctx.strokeStyle = t.figPanel || t.paper; ctx.lineWidth = 3.5; ctx.strokeText(ls[j], lx, ly);
            ctx.fillStyle = t.figInk; ctx.fillText(ls[j], lx, ly);
          }
        });
      }

      /* 옆 칸(또는 아래 칸) */
      var bx = tall ? 8 : Math.round(w * 0.56) + 6;
      var by = tall ? Math.round(h * 0.54) + 6 : py0 + 2;
      var bw = tall ? w - 16 : w - bx - 6;
      ctx.fillStyle = t.figPanel || t.surface;
      ctx.fillRect(bx, by, bw, (tall ? h - by - 2 : py1 - by + 20));
      ctx.strokeStyle = t.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, bw, (tall ? h - by - 2 : py1 - by + 20));
      var yy = by + 16, lh = tall ? 17 : 19;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 12px ' + t.fontBody; ctx.fillStyle = t.figInk;
      ctx.fillText('지나는 변성상의 차례', bx + 10, yy); yy += lh + 2;
      ctx.font = '12px ' + t.fontBody;
      if (!r.seq.length) {
        ctx.fillStyle = t.figMuted; ctx.fillText('(전이대만 지난다)', bx + 10, yy); yy += lh;
      }
      r.seq.forEach(function (f, i) {
        ctx.fillStyle = t[f.f.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })];
        ctx.fillRect(bx + 10, yy - 5, 10, 10);
        ctx.strokeStyle = t[f.s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })];
        ctx.lineWidth = 1; ctx.strokeRect(bx + 10, yy - 5, 10, 10);
        ctx.fillStyle = t.figInk;
        ctx.fillText((i ? '→ ' : '') + f.n, bx + 26, yy);
        yy += lh;
      });
      yy += 6;
      var ser = series();
      ctx.font = 'bold 12px ' + t.fontBody; ctx.fillStyle = t.figInk;
      ctx.fillText('계열 ' + ser[0], bx + 10, yy); yy += lh;
      ctx.font = '12px ' + t.fontBody; ctx.fillStyle = t.figMuted;
      wrapText(ser[1], bx + 10, yy, bw - 20, lh);
      yy += lh * (wrapText(ser[1], bx + 10, yy, bw - 20, lh, true)) + 4;
      if (r.melt) {
        ctx.fillStyle = t.figRed; ctx.font = 'bold 12px ' + t.fontBody;
        ctx.fillText('부분 용융 시작 — 깊이 ' + r.melt.z.toFixed(0) + ' km', bx + 10, yy);
        yy += lh;
      }
      if (over) {
        ctx.fillStyle = t.figAmber; ctx.font = '12px ' + t.fontBody;
        ctx.fillText('경로 끝이 그림 밖으로 나간다', bx + 10, yy);
      }

      /* 읽을 값 */
      rEnd.set('깊이 ' + st.zmax + ' km · ' + Pend.toFixed(2) + ' GPa · ' + Math.round(Tend) + ' ℃');
      rSer.set(ser[0]);
      rEnv.set(ser[1]);
      rMelt.set(r.melt ? '깊이 약 ' + r.melt.z.toFixed(0) + ' km(' + Math.round(r.melt.T) + ' ℃)부터' : '없음');

      function wrapText(s, x, y, maxw, lineh, countOnly) {
        var words = s.split(' '), line = '', n = 1;
        for (var i = 0; i < words.length; i++) {
          var test = line ? line + ' ' + words[i] : words[i];
          if (ctx.measureText(test).width > maxw && line) {
            if (!countOnly) ctx.fillText(line, x, y);
            y += lineh; line = words[i]; n++;
          } else line = test;
        }
        if (!countOnly) ctx.fillText(line, x, y);
        return n;
      }
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
