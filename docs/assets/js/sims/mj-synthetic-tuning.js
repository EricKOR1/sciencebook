/* 지구물리학 9 ⑧⑨: 네 층에서 합성 기록 만들기 — 임피던스, 반사 계수, 합성곱, 조율 */
(function () {
  'use strict';
  function ricker(t, f) { var a = Math.PI * f * t; a *= a; return a > 40 ? 0 : (1 - 2 * a) * Math.exp(-a); }
  /* layers: [{rho g/cm³, V km/s}] × 4, b2·b3: 둘째·셋째 층의 두께(m). 깊이·시간은 둘째 층의 꼭대기에서 잰다 */
  function model(layers, b2, b3) {
    var Z = layers.map(function (l) { return l.rho * l.V; }), R = [0, 1, 2].map(function (i) { return (Z[i + 1] - Z[i]) / (Z[i + 1] + Z[i]); });
    var t2 = 2 * b2 / (layers[1].V * 1000), t3 = t2 + 2 * b3 / (layers[2].V * 1000);
    return { Z: Z, R: R, t: [0, t2, t3], z: [0, b2, b2 + b3] };
  }
  function synth(m, f, t) { return m.R[0] * ricker(t - m.t[0], f) + m.R[1] * ricker(t - m.t[1], f) + m.R[2] * ricker(t - m.t[2], f); }
  function maxAmp(m, f, n) { var a = -0.8 / f, b = m.t[2] + 0.8 / f, k, M = 0; n = n || Math.ceil((b - a) * f * 60); for (k = 0; k <= n; k++) M = Math.max(M, Math.abs(synth(m, f, a + (b - a) * k / n))); return M; }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { model: model, synth: synth, maxAmp: maxAmp }; return; }

  Sims.register('mj-synthetic-tuning', {
    title: '합성 기록 만들기 — 층, 반사 계수, 그리고 조율',
    caption: '층을 골라 속도와 밀도를 바꾸면 임피던스 계단, 반사 계수, 합성 기록이 차례로 따라 바뀐다. 처음 값은 예제 9 의 네 층이다. 「둘째 층만 다른 땅」을 누르면 위아래 반사가 크기는 같고 부호가 반대가 되어 쐐기 그림의 조율을 볼 수 있다. 둘째 층의 두께를 줄여 가며 봉우리와 골의 간격이 언제부터 줄지 않는지 본다. 파는 연직으로만 오가고, 파형은 변하지 않으며, 투과하며 잃는 몫과 층 안의 여러 번 반사는 무시한 합성곱 모형이다. 파형은 리커 파형이라 진폭이 가장 큰 두께가 Λ/4(사인파의 어림)보다 조금 얇다.',
    init: function (api) {
      var EX9 = [{ rho: 2.30, V: 2.50 }, { rho: 2.20, V: 3.00 }, { rho: 2.60, V: 4.50 }, { rho: 2.40, V: 2.80 }], WED = [{ rho: 2.10, V: 2.20 }, { rho: 2.30, V: 2.40 }, { rho: 2.10, V: 2.20 }, { rho: 2.10, V: 2.20 }];
      var st = { L: clone(EX9), k: 1, b2: 12, b3: 9, f: 30, flip: false }, ID = 'mj-synthetic-tuning-', NAME = ['첫째', '둘째', '셋째', '넷째'];
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.86; }, label: '위 칸은 왼쪽부터 깊이의 임피던스, 시간의 임피던스, 반사 계수, 합성 기록. 아래 칸은 둘째 층의 두께에 따른 최대 진폭' }), ctx = cv.ctx;
      var rZ = api.readout('임피던스 Z (10⁶ kg/(m²·s)) '), rR = api.readout('반사 계수 R '), rL = api.readout('고른 층 '), rJ = api.readout('고른 층의 위아래 '), rA = api.readout('최대 진폭 ');
      function clone(a) { return a.map(function (l) { return { rho: l.rho, V: l.V }; }); }
      function sg(v, d) { var e = 0.5 * Math.pow(10, -d); return (v < -e ? '−' : v > e ? '+' : '') + Math.abs(v).toFixed(d); }
      var g1 = api.group(), lb = NAME.map(function (n, i) { return api.button(n + ' 층', function () { pick(i); }, { toggle: true, pressed: i === 1, parent: g1 }); });
      var sV = api.slider({ id: ID + 'v', label: '고른 층의 속도', min: 1.5, max: 6, step: 0.05, value: 3, format: function (v) { return v.toFixed(2) + ' km/s'; }, onInput: function (v) { st.L[st.k].V = v; draw(); } });
      var sD = api.slider({ id: ID + 'rho', label: '고른 층의 밀도', min: 1.8, max: 2.9, step: 0.01, value: 2.2, format: function (v) { return v.toFixed(2) + ' g/cm³'; }, onInput: function (v) { st.L[st.k].rho = v; draw(); } });
      var s2 = api.slider({ id: ID + 'b2', label: '둘째 층의 두께', min: 0, max: 100, step: 0.2, value: st.b2, format: function (v) { return v.toFixed(1) + ' m'; }, onInput: function (v) { st.b2 = v; draw(); } });
      var s3 = api.slider({ id: ID + 'b3', label: '셋째 층의 두께', min: 0, max: 100, step: 0.2, value: st.b3, format: function (v) { return v.toFixed(1) + ' m'; }, onInput: function (v) { st.b3 = v; draw(); } });
      var sf = api.slider({ id: ID + 'f', label: '파형의 주파수', min: 10, max: 100, step: 1, value: st.f, format: function (v) { return v.toFixed(0) + ' Hz'; }, onInput: function (v) { st.f = v; draw(); } });
      var g2 = api.group();
      api.button('예제 9의 네 층', function () { load(EX9, 12, 9); }, { parent: g2 }); api.button('둘째 층만 다른 땅', function () { load(WED, 40, 20); }, { parent: g2 });
      api.button('극성 약속 뒤집기', function (b) { st.flip = !st.flip; b.setAttribute('aria-pressed', st.flip ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: g2 });
      function pick(i) { st.k = i; lb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); var l = st.L[i], r = l.rho; sV.set(l.V); sD.set(r); draw(); }
      function load(a, b2, b3) { st.L = clone(a); s2.set(b2); s3.set(b3); sf.set(30); pick(1); }

      function draw() {
        var m = model(st.L, st.b2, st.b3), A = maxAmp(m, st.f), k = st.k, b = k === 1 ? st.b2 : st.b3, q = st.L[k].V * 1000 / 4 / st.f;
        rZ.set(m.Z.map(function (z) { return z.toFixed(2); }).join(' / ')); rR.set(m.R.map(function (r) { return sg(r, 3); }).join(' / '));
        var mid = k === 1 || k === 2;
        rL.set(NAME[k] + ' 층, Λ/4 = ' + q.toFixed(1) + ' m' + (mid ? ', 두께는 Λ/4 의 ' + (b / q).toFixed(2) + '배' : ''));
        rJ.set(!mid ? '두께를 정하지 않은 층' : b === 0 ? '두께 0 (층이 없음)' : Math.min(Math.abs(m.R[k - 1]), Math.abs(m.R[k])) < 0.0005 ? '한쪽 경계에 반사가 없음 (R = 0)' : b >= q ? '갈라져 보임 (두께 ≥ Λ/4)' : '한 파형으로 붙음 (두께 < Λ/4)');
        rA.set(A.toFixed(3) + (Math.abs(m.R[0]) > 0.0005 ? ' (첫 경계 |R| 의 ' + (A / Math.abs(m.R[0])).toFixed(2) + '배)' : ''));

        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560; ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = small ? 34 : 50, R = w - 8, top = 48, botH = h * (small ? 0.25 : 0.27), bot = h - botH - 40, tg = small ? 34 : 46, gap = small ? 6 : 14, pw = (R - L - tg - 2 * gap) / 4;
        var zMax = Math.max(60, m.z[2] + 40), tPad = Math.max(0.03, 0.9 / st.f), tMax = m.t[2] + tPad;
        var X = [L, L + pw + tg, L + 2 * pw + tg + gap, L + 3 * pw + tg + 2 * gap], zy = function (z) { return top + (z + 40) / (zMax + 40) * (bot - top); }, ty = function (t) { return top + (t + tPad) / (tMax + tPad) * (bot - top); };
        var zm = Math.max(10, Math.ceil(Math.max.apply(null, m.Z)) + 1), zmin = Math.max(0, Math.floor(Math.min.apply(null, m.Z)) - 1), rm = Math.max(0.1, Math.max.apply(null, m.R.map(Math.abs)), A) * 1.15;
        ['임피던스', '임피던스', '반사 계수', '합성 기록'].forEach(function (n, i) {
          ctx.fillStyle = T.figPanel; ctx.fillRect(X[i], top, pw, bot - top); ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.strokeRect(X[i], top, pw, bot - top);
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '600 ' + (small ? 11 : 13) + 'px ' + T.fontBody; ctx.fillText(n, X[i] + pw / 2, top - 32); ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
          ctx.fillText(['깊이 축', '시간 축', '오른쪽이 +', st.flip ? '뒤집은 약속' : '봉우리가 +'][i], X[i] + pw / 2, top - 18);
          if (i < 2) { ctx.textAlign = 'left'; ctx.fillText(String(zmin), X[i], top - 5); ctx.textAlign = 'right'; ctx.fillText(String(zm), X[i] + pw, top - 5); } else ctx.fillText('0', X[i] + pw / 2, top - 5);
        });
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        var zs = zMax > 150 ? 50 : 20, z; for (z = -Math.floor(39 / zs) * zs; z <= zMax; z += zs) { ctx.strokeStyle = T.rule; seg(X[0], zy(z), X[0] + pw, zy(z)); ctx.fillText(String(z).replace('-', '−'), X[0] - 4, zy(z) + 4); }
        var span = (tMax + tPad) * 1000, ts = span > 260 ? 50 : span > 90 ? 20 : 10, t; for (t = -Math.floor(tPad * 1000 / ts) * ts; t <= tMax * 1000; t += ts) { ctx.fillText(String(t).replace('-', '−'), X[1] - 4, ty(t / 1000) + 4); ctx.strokeStyle = T.rule; for (var i = 1; i < 4; i++) seg(X[i], ty(t / 1000), X[i] + pw, ty(t / 1000)); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        vtext(small ? '깊이 (m)' : '둘째 층 꼭대기에서 잰 깊이 (m, 아래로 증가)', 11, (top + bot) / 2); vtext(small ? '왕복 시간 (ms)' : '왕복 시간 (ms, 아래로 증가)', X[1] - (small ? 25 : 34), (top + bot) / 2);
        // 경계선
        ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.strokeStyle = T.figLine; for (i = 0; i < 3; i++) { seg(X[0], zy(m.z[i]), X[0] + pw, zy(m.z[i])); for (var c = 1; c < 4; c++) seg(X[c], ty(m.t[i]), X[c] + pw, ty(m.t[i])); } ctx.setLineDash([]);
        var ix = function (c, v) { return X[c] + (v - zmin) / (zm - zmin) * pw; };
        [[0, zy, m.z, -40, zMax], [1, ty, m.t, -tPad, tMax]].forEach(function (a) {
          var e = [a[3]].concat(a[2], [a[4]]), p = []; for (var j = 0; j < 4; j++) p.push([ix(a[0], m.Z[j]), a[1](e[j])], [ix(a[0], m.Z[j]), a[1](e[j + 1])]);
          ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X[a[0]] + 1, a[1](e[st.k]), pw - 2, a[1](e[st.k + 1]) - a[1](e[st.k])); line(p, T.figBlue, 2.4);
        });
        var c2 = X[2] + pw / 2, c3 = X[3] + pw / 2, gn = pw / 2 / rm;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; seg(c2, top, c2, bot);
        m.R.forEach(function (r, j) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 5; seg(c2, ty(m.t[j]), c2 + r * gn, ty(m.t[j])); });
        var n = Math.round(bot - top), pts = [], s = st.flip ? -1 : 1; for (i = 0; i <= n; i++) pts.push([c3 + s * gn * synth(m, st.f, -tPad + (tMax + tPad) * i / n), top + i]);
        ctx.beginPath(); ctx.moveTo(c3, top); pts.forEach(function (p) { ctx.lineTo(Math.max(p[0], c3), p[1]); }); ctx.lineTo(c3, bot); ctx.closePath(); ctx.fillStyle = T.figBlue; ctx.fill(); line(pts, T.figInk, 1.5);
        // 아래 칸: 조율 곡선
        var bt = bot + 46, bb = h - 34, cur = [], ym = 0.02; for (i = 0; i <= 100; i++) { var a = maxAmp(model(st.L, i, st.b3), st.f, 260); cur.push(a); ym = Math.max(ym, a * 1.15); }
        var bx = function (v) { return L + v / 100 * (R - L - 6); }, ay = function (v) { return bb - v / ym * (bb - bt); }, sp = ym > 0.5 ? 0.2 : ym > 0.22 ? 0.1 : ym > 0.08 ? 0.05 : 0.01;
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, bt, R - L, bb - bt); ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 1;
        for (var y = 0; y <= ym; y += sp) { ctx.strokeStyle = T.rule; seg(L, ay(y), R, ay(y)); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(y.toFixed(2), L - 4, ay(y) + 4); }
        ctx.textAlign = 'center'; for (i = 0; i <= 100; i += 20) ctx.fillText(String(i), Math.min(bx(i), R - 10), bb + 14);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('둘째 층의 두께 (m)', (L + R) / 2, h - 5); ctx.textAlign = 'left'; ctx.fillText('합성 기록의 최대 진폭 (셋째 층의 두께는 그대로)', small ? 4 : L, bt - 8, w - 8);
        line(cur.map(function (v, j) { return [bx(j), ay(v)]; }), T.figBlue, 2.4);
        var q2 = st.L[1].V * 250 / st.f; if (q2 <= 100) { ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.setLineDash([7, 4]); seg(bx(q2), bt, bx(q2), bb); ctx.setLineDash([]); ctx.fillStyle = T.figInk; ctx.textAlign = q2 > 80 ? 'right' : 'left'; ctx.fillText('Λ/4 = ' + q2.toFixed(1) + ' m', bx(q2) + (q2 > 80 ? -5 : 5), bb - 7); }
        ctx.beginPath(); ctx.arc(bx(st.b2), ay(A), 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.stroke();
      }
      function vtext(s, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); ctx.fillText(s, 0, 0); ctx.restore(); }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function line(p, c, lw) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); }
      api.onResize(draw); draw();
    },
  });
})();
