/* 구조지질학 2 취성–연성 전이와 강도 포락선(⑫): 지온 기울기·변형 속도·유체압비·응력 상황·암석을 바꾸며 마찰 직선과 크리프 곡선의 교점이 옮겨 가는 것을 본다 */
Sims.register('mj-strength-envelope', {
  title: '강도 포락선 만들기 — 전이 깊이를 옮겨 보기',
  caption: '점선 둘은 마찰 강도와 크리프 강도, 굵은 실선은 둘 가운데 작은 값인 포락선이고 동그라미가 전이이다. 가는 파선은 견주어 볼 기준 포락선이다. 지온 기울기를 올리거나 변형 속도를 늦추면 크리프 곡선이 올라와 전이가 얕아지고, 유체압비를 올리면 마찰 직선이 누워 전이는 깊어지지만 전체 강도는 줄어든다. ' +
    '전이 깊이는 크게 움직여도, 암석이 같으면 전이 온도는 훨씬 적게 움직이는 것을 확인해 보자. ' +
    '단순화: 실험식을 자연의 변형 속도로 외삽한 값이므로 자릿수와 경향만 읽는다. 밀도는 어느 깊이에서나 2800 kg/m³, 암석도 한 가지로 두었고, 압력 항·압력 용해·저온 소성·녹는 효과는 넣지 않았다.',
  init: function (api) {
    var R = 8.314, G = 9.8, ZM = 50, LH = 1000 / 2800;
    var ROCK = {
      qz: { n: '젖은 석영암', A: 1.1e-4, N: 4, Q: 223e3 },
      fs: { n: '젖은 장석', A: 4.0e2, N: 3, Q: 356e3 },
      ol: { n: '마른 감람석', A: 1.1e5, N: 3.5, Q: 530e3 }
    };
    var MODE = { thr: '옆에서 민다', mid: '중간', nor: '늘어난다' };
    var SV = { thr: 'σᵥ = σ₃', mid: 'σᵥ = σ₂', nor: 'σᵥ = σ₁' };
    function base() { return { g: 25, le: -15, lam: LH, mode: 'mid', rock: 'qz' }; }
    var st = base(), B0 = base();

    function temp(s, z) { return 15 + (s.g - 10) * z + 100 * (1 - Math.exp(-z / 10)); }
    function fric(s, z) {
      var sv = 2800 * G * z * 1e3 / 1e6 * (1 - s.lam);
      return Math.min.apply(null, [[0, 0.85], [50, 0.6]].map(function (p) {
        var C = p[0], m = p[1], q = Math.pow(Math.sqrt(1 + m * m) + m, 2);
        if (s.mode === 'mid') return 2 * Math.sin(Math.atan(m)) * (sv + C / m);
        var v = (q - 1) * sv + 2 * C * Math.sqrt(q);
        return s.mode === 'thr' ? v : v / q;
      }));
    }
    function creep(s, z) {
      var r = ROCK[s.rock];
      return Math.pow(Math.pow(10, s.le) / r.A, 1 / r.N) * Math.exp(r.Q / (r.N * R * (temp(s, z) + 273.15)));
    }
    function env(s, z) { return Math.min(fric(s, z), creep(s, z)); }
    function trans(s) {
      if (fric(s, ZM) < creep(s, ZM)) return null;
      var a = 0, b = ZM, i, m;
      for (i = 0; i < 60; i++) { m = (a + b) / 2; if (fric(s, m) < creep(s, m)) a = m; else b = m; }
      return { z: a, T: temp(s, a), s: fric(s, a) };
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.32 : 0.62; },
      label: '가로축은 차등 응력, 세로축은 아래로 커지는 깊이 0~50 km 이다. 마찰 직선과 크리프 곡선, 둘 가운데 작은 값을 이은 포락선, 전이점이 그려진다.'
    });
    var ctx = cv.ctx;
    var rZ = api.readout('전이 깊이 '), rT = api.readout('전이 온도 '), rS = api.readout('최대 강도 '), rD = api.readout('기준과 견주면 ');

    var sg = api.slider({ id: 'mj-strength-envelope-g', label: '지표의 지온 기울기', min: 15, max: 40, step: 1, value: st.g,
      format: function (v) { return v + ' ℃/km'; }, onInput: function (v) { st.g = v; draw(); } });
    var se = api.slider({ id: 'mj-strength-envelope-e', label: '변형 속도', min: -17, max: -12, step: 0.5, value: st.le,
      format: function (v) {
        var n = Math.floor(v), sup = String(n).replace(/[-\d]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; });
        return (v === n ? '' : '3.2×') + '10' + sup + ' s⁻¹';
      }, onInput: function (v) { st.le = v; draw(); } });
    var sl = api.slider({ id: 'mj-strength-envelope-l', label: '유체압비 λ', min: 0, max: 0.95, step: 0.001, value: 0.357,
      format: function (v) { return v.toFixed(3) + (v < 0.0005 ? ' (마른 암석)' : Math.abs(v - 0.357) < 0.0006 ? ' (정수압)' : v > 0.357 ? ' (과압)' : ''); },
      onInput: function (v) { st.lam = Math.abs(v - 0.357) < 0.0006 ? LH : v; draw(); } });
    var btn = { mode: {}, rock: {} };
    function mark() {
      ['mode', 'rock'].forEach(function (k) {
        Object.keys(btn[k]).forEach(function (v) { btn[k][v].setAttribute('aria-pressed', st[k] === v ? 'true' : 'false'); });
      });
    }
    function group(k, set, nm) {
      var g = api.group();
      Object.keys(set).forEach(function (v) {
        btn[k][v] = api.button(nm(v), function () { st[k] = v; mark(); draw(); }, { toggle: true, pressed: st[k] === v, parent: g });
      });
    }
    group('mode', MODE, function (v) { return MODE[v]; });
    group('rock', ROCK, function (v) { return ROCK[v].n; });
    api.button('기준값으로', function () { st = base(); sg.set(25); se.set(-15); sl.set(0.357); mark(); draw(); });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      var x0 = 44, x1 = w - 50, y0 = 48, y1 = h - (small ? 72 : 34), z, i;
      ctx.clearRect(0, 0, w, h);
      var tr = trans(st), mx = 0;
      for (i = 0; i <= 200; i++) mx = Math.max(mx, env(st, ZM * i / 200));
      if (tr) mx = Math.max(mx, tr.s);
      var AX = [100, 200, 400, 600, 800, 1200, 1600, 2400, 3200], smax = AX.filter(function (a) { return a >= mx * 1.12; })[0] || 3200;
      var X = function (s) { return x0 + s / smax * (x1 - x0); }, Y = function (zz) { return y0 + zz / ZM * (y1 - y0); };
      ctx.fillStyle = t.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.font = '12px ' + t.fontBody; ctx.textBaseline = 'middle';
      ctx.strokeStyle = t.figLine; ctx.lineWidth = 0.5; ctx.fillStyle = t.figInk;
      for (i = 0; i <= 4; i++) {
        var sv = smax * i / 4;
        ctx.beginPath(); ctx.moveTo(X(sv), y0); ctx.lineTo(X(sv), y1); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillText(String(sv), X(sv), y0 - 11);
      }
      for (z = 0; z <= ZM; z += 10) {
        ctx.beginPath(); ctx.moveTo(x0, Y(z)); ctx.lineTo(x1, Y(z)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(String(z), x0 - 6, Y(z));
        ctx.textAlign = 'left'; ctx.fillText(String(Math.round(temp(st, z))), x1 + 6, Y(z));
      }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      ctx.textAlign = 'center'; ctx.fillText('차등 응력 (MPa) — 눈금은 강도에 맞춰 바뀐다', (x0 + x1) / 2, y0 - 32);
      ctx.save(); ctx.translate(10, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('깊이 (km)', 0, 0); ctx.restore();
      ctx.save(); ctx.translate(w - 7, (y0 + y1) / 2); ctx.rotate(Math.PI / 2); ctx.fillText('온도 (℃)', 0, 0); ctx.restore();

      function curve(fn, col, lw, dash) {
        ctx.beginPath(); var on = false;
        for (var k = 0; k <= 700; k++) {
          var zz = ZM * k / 700, s = fn(zz);
          if (s > smax * 1.5) { on = false; continue; }
          ctx[on ? 'lineTo' : 'moveTo'](X(s), Y(zz)); on = true;
        }
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.lineJoin = 'round';
      curve(function (zz) { return env(B0, zz); }, t.figMuted, 1.5, [7, 5]);
      curve(function (zz) { return fric(st, zz); }, t.figBlue, 2, [2, 4]);
      curve(function (zz) { return creep(st, zz); }, t.figRed, 2, [2, 4]);
      curve(function (zz) { return env(st, zz); }, t.figInk, 4, []);
      ctx.restore();

      function lab(s, x, y, col, al, bold) {
        ctx.font = (bold ? 'bold ' : '') + '12px ' + t.fontBody; ctx.textAlign = al; ctx.lineJoin = 'round';
        ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y);
      }
      if (tr) {
        ctx.beginPath(); ctx.arc(X(tr.s), Y(tr.z), 6, 0, 6.2832); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke();
        lab('전이 ' + tr.z.toFixed(1) + ' km, ' + Math.round(tr.T) + ' ℃', x1 - 8, Y(tr.z) + (Y(tr.z) + 40 > y1 ? -26 : 30), t.figInk, 'right', true);
      }
      /* 범례 — 넓은 화면: 오른쪽 아래(전이가 깊어 가리면 오른쪽 위), 좁은 화면: 그래프 아래 두 줄 */
      var L = [['포락선(작은 쪽)', t.figInk, 4, []], ['마찰 강도(' + SV[st.mode] + ')', t.figBlue, 2, [2, 4]], ['크리프 강도(' + ROCK[st.rock].n + ')', t.figRed, 2, [2, 4]], ['기준 포락선', t.figMuted, 1.5, [7, 5]]];
      var lw = 188, lx = x1 - lw - 6, ly = y1 - 4 * 18 - 12;
      if (tr === null || Y(tr.z) + 42 > ly) ly = y0 + 6;
      if (!small) { ctx.globalAlpha = 0.88; ctx.fillStyle = t.figPaper; ctx.fillRect(lx, ly, lw, 80); ctx.globalAlpha = 1; ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(lx, ly, lw, 80); }
      L.forEach(function (o, k) {
        var yy = small ? y1 + 17 + (k >> 1) * 18 : ly + 13 + k * 18, xx = small ? (k % 2 ? w / 2 + 12 : 8) : lx + 8, ll = small ? 20 : 28;
        ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + ll, yy); ctx.strokeStyle = o[1]; ctx.lineWidth = o[2]; ctx.setLineDash(o[3]); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = '12px ' + t.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = t.figInk; ctx.fillText(o[0], xx + ll + 6, yy);
      });
      ctx.font = '12px ' + t.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = t.figMuted;
      ctx.fillText(small ? '실험식의 외삽 — 자릿수와 경향만 읽는다' : '실험식을 자연의 변형 속도로 외삽한 값이다 — 자릿수와 경향만 읽는다', (x0 + x1) / 2, h - 13);

      if (tr) {
        var b = trans(B0), dz = tr.z - b.z;
        rZ.set(tr.z.toFixed(1) + ' km'); rT.set(Math.round(tr.T) + ' ℃'); rS.set(Math.round(tr.s) + ' MPa');
        rD.set(Math.abs(dz) < 0.05 ? '기준과 같은 깊이' : Math.abs(dz).toFixed(1) + ' km ' + (dz > 0 ? '깊다' : '얕다'));
      } else {
        rZ.set('50 km 안에 없음'); rT.set('–'); rS.set('50 km 에서 ' + Math.round(fric(st, ZM)) + ' MPa'); rD.set('훨씬 깊다');
      }
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
