/* 광물·암석학 3 — 중합도 b 가 0에서 4로 커지는 일곱 무리와 전하 셈 */
Sims.register('mj-silicate-polymerization', {
  title: '중합도가 성질을 정한다 — 일곱 무리와 전하 셈',
  caption: '무리를 골라 모형을 끌어 돌려 보자. 테두리를 두른 빨간 공은 이웃과 함께 쓰는 다리 산소, 테두리 없는 주황 공은 한 사면체만 쓰는 끝 산소, 사면체 속의 작은 공은 규소다. 사면체당 다리 산소 b 가 0 → 4 로 커지면 (Si,Al):O 비가 1:4 에서 1:2 로 줄고, 사면체당 남는 음전하 b − 4 가 0 에 가까워져 틈을 메울 양이온이 덜 필요해진다. 아래 막대가 그 양(2가 양이온 몇 개가 필요한가)을 일곱 무리에 걸쳐 견주어 준다. 사면체만 그렸고 양이온과 실제 결정의 비틀림은 생략했으며, 모형 가장자리의 끝 산소는 실제 결정에서는 다음 사면체와 이어진다.',
  init: function (api) {
    var SIO = 1.62, EDGE = SIO * 2 * Math.sqrt(2 / 3);      // Si–O, O–O
    var HAP = EDGE * Math.sqrt(2 / 3), HSI = HAP / 4;

    function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function len(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); }
    function unit(a) { var l = len(a) || 1; return mul(a, 1 / l); }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

    /* 산소를 자리로 합쳐 공유 수를 센다 */
    function Builder() {
      this.O = []; this.tets = []; this.key = {};
    }
    Builder.prototype.o = function (p) {
      var k = p.map(function (v) { return Math.round(v * 50); }).join(',');
      if (this.key[k] == null) { this.key[k] = this.O.length; this.O.push({ p: p, n: 0 }); }
      this.O[this.key[k]].n++;
      return this.key[k];
    };
    Builder.prototype.tet = function (si, os) {
      var self = this;
      this.tets.push({ si: si, o: os.map(function (p) { return self.o(p); }) });
    };

    /* 규소와 이미 정해진 산소 둘로 나머지 산소 둘을 구한다 */
    function completeTwo(si, a, b) {
      var u1 = unit(sub(a, si)), u2 = unit(sub(b, si));
      var s = unit(mul(add(u1, u2), -1));
      var w = unit(cross(u1, u2));
      var c = Math.cos(54.7356 * Math.PI / 180), sn = Math.sin(54.7356 * Math.PI / 180);
      return [add(si, mul(add(mul(s, c), mul(w, sn)), SIO)),
        add(si, mul(add(mul(s, c), mul(w, -sn)), SIO))];
    }

    /* 밑면 정삼각형 셋에서 사면체 하나 */
    function fromBase(p0, p1, p2, up) {
      var c = mul(add(add(p0, p1), p2), 1 / 3);
      var apex = [c[0], c[1] + (up ? HAP : -HAP), c[2]];
      var si = [c[0], c[1] + (up ? HSI : -HSI), c[2]];
      return { si: si, o: [p0, p1, p2, apex] };
    }

    /* 평면 격자(산소 밑면) — 홑사슬·겹사슬·판 */
    function flat(sites) {
      var B = new Builder(), i, j, k, n = sites.length;
      function dd(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
      var P = sites.map(function (p) { return [p[0] * EDGE, 0, p[1] * EDGE]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        if (Math.abs(dd(sites[i], sites[j]) - 1) > 1e-6) continue;
        for (k = j + 1; k < n; k++) {
          if (Math.abs(dd(sites[i], sites[k]) - 1) > 1e-6) continue;
          if (Math.abs(dd(sites[j], sites[k]) - 1) > 1e-6) continue;
          var t = fromBase(P[i], P[j], P[k], true);
          B.tet(t.si, t.o);
        }
      }
      return B;
    }

    function islandModel() {
      var B = new Builder();
      [[-1, 0.6, -1], [1.2, -0.5, -0.9], [-1.1, -0.6, 1.1], [1.0, 0.6, 1.0]].forEach(function (c, ix) {
        var R = EDGE / Math.sqrt(3), up = ix % 2 === 0, o = [];
        for (var q = 0; q < 3; q++) {
          var a = q * 2 * Math.PI / 3 + ix * 0.7;
          o.push([c[0] * EDGE + R * Math.cos(a), c[1] * EDGE - (up ? HSI : -HSI), c[2] * EDGE + R * Math.sin(a)]);
        }
        var base = o.slice();
        var t = fromBase(base[0], base[1], base[2], up);
        B.tet(t.si, t.o);
      });
      return B;
    }

    function soroModel() {
      var B = new Builder(), sh = [0, 0, 0];
      [1, -1].forEach(function (s, ix) {
        var si = [0, s * SIO, 0];
        var u1 = unit(sub(sh, si));
        var w = unit(cross(u1, [1, 0, 0.3]));
        var v = unit(cross(w, u1));
        var c = Math.cos(109.4712 * Math.PI / 180), sn = Math.sin(109.4712 * Math.PI / 180);
        var os = [sh];
        for (var q = 0; q < 3; q++) {
          var a = q * 2 * Math.PI / 3 + (ix ? Math.PI / 3 : 0);
          var d = add(mul(u1, c), mul(add(mul(v, Math.cos(a)), mul(w, Math.sin(a))), sn));
          os.push(add(si, mul(d, SIO)));
        }
        B.tet(si, os);
      });
      return B;
    }

    function ringModel() {
      var B = new Builder(), R = EDGE, k;
      var Bo = [];
      for (k = 0; k < 6; k++) Bo.push([R * Math.cos(k * Math.PI / 3), 0, R * Math.sin(k * Math.PI / 3)]);
      var rsi = R * Math.cos(Math.PI / 6) + Math.sqrt(SIO * SIO - (R / 2) * (R / 2));
      for (k = 0; k < 6; k++) {
        var a1 = Bo[k], a2 = Bo[(k + 1) % 6];
        var th = (k + 0.5) * Math.PI / 3;
        var si = [rsi * Math.cos(th), 0, rsi * Math.sin(th)];
        var rest = completeTwo(si, a1, a2);
        B.tet(si, [a1, a2, rest[0], rest[1]]);
      }
      return B;
    }

    function frameModel() {
      var d = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(unit);
      var sites = [{ p: [0, 0, 0], s: 1, from: -1 }];
      var i, j;
      for (i = 0; i < 4; i++) sites.push({ p: mul(d[i], 2 * SIO), s: -1, from: i });
      var shell1 = sites.slice(1);
      shell1.forEach(function (q) {
        for (j = 0; j < 4; j++) {
          if (j === q.from) continue;
          sites.push({ p: add(q.p, mul(d[j], -2 * SIO)), s: 1, from: j });
        }
      });
      var B = new Builder();
      sites.forEach(function (q) {
        var os = [];
        for (var m = 0; m < 4; m++) os.push(add(q.p, mul(d[m], q.s * SIO)));
        B.tet(q.p, os);
      });
      return B;
    }

    function build(kind) {
      var B, h = Math.sqrt(3) / 2, k, s;
      if (kind === 'island') B = islandModel();
      else if (kind === 'soro') B = soroModel();
      else if (kind === 'ring') B = ringModel();
      else if (kind === 'single') {
        s = []; for (k = 0; k <= 6; k++) s.push([k, 0]);
        for (k = 0; k < 6; k++) s.push([k + 0.5, k % 2 ? h : -h]);
        B = flat(s);
      } else if (kind === 'double') {
        s = []; for (k = 0; k <= 6; k++) { s.push([k, 0]); s.push([k, 2 * h]); }
        for (k = 0; k < 6; k++) { if (k % 2 === 0) { s.push([k + 0.5, -h]); s.push([k + 0.5, 3 * h]); } else s.push([k + 0.5, h]); }
        B = flat(s);
      } else if (kind === 'sheet') {
        s = [];
        [-1, 0, 1, 2, 3, 4].forEach(function (r) {
          if (r % 2 === 0) { for (var q = 0; q <= 6; q++) s.push([q, r * h]); }
          else { var off = ((r % 4) + 4) % 4 === 1 ? 0.5 : 1.5; for (var x = off; x <= 6 + 1e-9; x += 2) s.push([x, r * h]); }
        });
        B = flat(s);
      } else B = frameModel();

      var cx = 0, cy = 0, cz = 0, n = B.O.length;
      B.O.forEach(function (o) { cx += o.p[0]; cy += o.p[1]; cz += o.p[2]; });
      cx /= n; cy /= n; cz /= n;
      var rad = 0;
      B.O.forEach(function (o) { rad = Math.max(rad, Math.hypot(o.p[0] - cx, o.p[1] - cy, o.p[2] - cz)); });
      var f = (B.tets.length <= 2 ? 2.1 : 2.6) / (rad || 1);        // 작은 무리는 앞뒤 원근으로 넘치지 않게
      B.O.forEach(function (o) { o.q = [(o.p[0] - cx) * f, (o.p[1] - cy) * f, (o.p[2] - cz) * f]; });
      B.tets.forEach(function (t) { t.q = [(t.si[0] - cx) * f, (t.si[1] - cy) * f, (t.si[2] - cz) * f]; });
      B.f = f;
      return B;
    }

    var MINUS = '\u2212';
    var info = {
      island: { name: '섬', full: '섬규산염', b: 0, bt: '0', ratio: '1 : 4', unit: '(SiO\u2084)\u2074\u207B', cat: 2.0, ex: '감람석 · 석류석', cl: '없음 · 불량', hd: '6.5~7.5', sg: '3.2~4.7' },
      soro: { name: '조', full: '조규산염', b: 1, bt: '1', ratio: '1 : 3.5', unit: '(Si\u2082O\u2087)\u2076\u207B', cat: 1.5, ex: '녹렴석 · 이극석', cl: '1방향', hd: '녹렴석 6~7', sg: '3.3~3.6' },
      ring: { name: '고리', full: '고리규산염', b: 2, bt: '2 (닫힌 고리)', ratio: '1 : 3', unit: '(Si\u2086O\u2081\u2088)\u00B9\u00B2\u207B', cat: 1.0, ex: '녹주석 · 전기석', cl: '불량', hd: '7~8', sg: '2.6~3.3' },
      single: { name: '홑사슬', full: '홑사슬 규산염', b: 2, bt: '2 (끝없는 사슬)', ratio: '1 : 3', unit: '(SiO\u2083)\u00B2\u207B', cat: 1.0, ex: '휘석', cl: '2방향 87° · 93°', hd: '5~6', sg: '3.2~3.6' },
      double: { name: '겹사슬', full: '겹사슬 규산염', b: 2.5, bt: '2 와 3 (평균 2.5)', ratio: '1 : 2.75', unit: '(Si\u2084O\u2081\u2081)\u2076\u207B', cat: 0.75, ex: '각섬석', cl: '2방향 56° · 124°', hd: '5~6', sg: '2.9~3.6' },
      sheet: { name: '판', full: '판규산염', b: 3, bt: '3', ratio: '1 : 2.5', unit: '(Si\u2082O\u2085)\u00B2\u207B', cat: 0.5, ex: '운모 · 점토 · 활석', cl: '1방향 완전', hd: '1~3', sg: '2.6~3.3' },
      frame: { name: '그물', full: '그물규산염', b: 4, bt: '4', ratio: '1 : 2', unit: 'SiO\u2082', cat: 0.0, ex: '석영 · 장석 · 비석', cl: '석영 없음 · 장석 2방향', hd: '석영 7 · 장석 6~6.5', sg: '2.0~2.8' },
    };
    var order = ['island', 'soro', 'ring', 'single', 'double', 'sheet', 'frame'];
    var state = { kind: 'ring', faces: true };
    var model = build(state.kind);

    var rKind = api.readout('무리 ');
    var rB = api.readout('다리 산소 b ');
    var rRatio = api.readout('(Si,Al) : O ');
    var rUnit = api.readout('기본 단위 ');
    var rCharge = api.readout('사면체당 음전하 ');
    var rCat = api.readout('필요한 2가 양이온 ');
    var rEx = api.readout('대표 광물 ');

    var S = api.scene3d({
      yaw: 0.55, pitch: 0.5, dist: 16, scale: 0.15,
      label: '사면체가 다리 산소를 함께 쓰는 입체 모형',
      draw: function (g, T) {
        if (!model) return;
        var rO = 0.3 * model.f, rS = 0.17 * model.f;
        model.tets.forEach(function (t) {
          var P = t.o.map(function (i) { return model.O[i].q; });
          if (state.faces) {
            [[0, 1, 2], [0, 1, 3], [1, 2, 3], [0, 2, 3]].forEach(function (fa) {
              g.poly([P[fa[0]], P[fa[1]], P[fa[2]]], T.figSoftBlue, { alpha: 0.3 });
            });
          }
          for (var a = 0; a < 4; a++) for (var b = a + 1; b < 4; b++) g.line(P[a], P[b], T.figBlue, { width: 1.3, alpha: 0.85 });
          g.sphere(t.q, rS, T.figBlue);
        });
        /* 다리 산소는 색과 함께 테두리로도 가른다 */
        model.O.forEach(function (o) { g.sphere(o.q, rO, o.n > 1 ? T.figRed : T.figAmber, o.n > 1 ? { outline: true } : {}); });
      },
    });

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 0.62 : 0.34; },
      label: '일곱 무리에서 사면체 하나를 채우는 데 필요한 2가 양이온 수 막대',
    });

    function drawBars() {
      var T = api.tokens(), c = cv.ctx, W = cv.w, H = cv.h;
      c.clearRect(0, 0, W, H);
      c.fillStyle = T.figPaper; c.fillRect(0, 0, W, H);
      c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(0.5, 0.5, W - 1, H - 1);
      c.font = '600 13px ' + T.fontBody;
      c.fillStyle = T.figInk; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.fillText((W < 420 ? '사면체당 2가 양이온 수 = (4 ' : '사면체 하나를 채우는 데 필요한 2가 양이온 수 = (4 ') + MINUS + ' b) / 2', W / 2, 20);
      var pad = 16, top = 32, botLab = 34;
      var bw = (W - pad * 2) / order.length;
      var base = H - botLab, hmax = base - top - 16;
      c.strokeStyle = T.figLine;
      c.beginPath(); c.moveTo(pad, base + 0.5); c.lineTo(W - pad, base + 0.5); c.stroke();
      order.forEach(function (k, i) {
        var I = info[k], on = k === state.kind;
        var x = pad + i * bw + bw * 0.22, w = bw * 0.56;
        var h = (I.cat / 2.0) * hmax;
        c.fillStyle = on ? T.figAccent : T.figSoftBlue;
        c.strokeStyle = on ? T.figAccent : T.figBlue;
        c.lineWidth = on ? 2 : 1.2;
        if (h > 1) { c.fillRect(x, base - h, w, h); c.strokeRect(x, base - h, w, h); }
        else { c.beginPath(); c.moveTo(x, base); c.lineTo(x + w, base); c.stroke(); }
        c.fillStyle = on ? T.figAccent : T.figMuted;
        c.font = (on ? '600 ' : '') + '12px ' + T.fontBody;
        c.textAlign = 'center';
        c.fillText(I.cat.toFixed(2), x + w / 2, base - h - 6);
        c.fillStyle = on ? T.figAccent : T.figInk;
        c.fillText(I.name, x + w / 2, base + 16);
        c.fillStyle = T.figMuted; c.font = '11px ' + T.fontBody;
        c.fillText('b = ' + I.b, x + w / 2, base + 30);
      });
    }

    var grp = api.group();
    var btns = order.map(function (k) {
      return api.button(info[k].name, function () { pick(k); }, { toggle: true, pressed: k === state.kind, parent: grp });
    });
    var fb = api.button('사면체 면 보이기', function () {
      state.faces = !state.faces;
      fb.setAttribute('aria-pressed', state.faces ? 'true' : 'false');
      S.redraw();
    }, { toggle: true, pressed: true });

    function pick(k) {
      state.kind = k; model = build(k);
      btns.forEach(function (b, i) { b.setAttribute('aria-pressed', order[i] === k ? 'true' : 'false'); });
      var I = info[k];
      rKind.set(I.full); rB.set(I.bt); rRatio.set(I.ratio); rUnit.set(I.unit);
      rCharge.set(I.b === 4 ? '0' : MINUS + (4 - I.b));
      rCat.set(I.cat.toFixed(2) + ' 개');
      rEx.set(I.ex + ' (쪼개짐 ' + I.cl + ', 굳기 ' + I.hd + ', 무리의 비중 약 ' + I.sg + ')');
      S.redraw(); drawBars();
    }

    api.onResize(drawBars);
    api.onTheme(drawBars);
    pick(state.kind);
  },
});
