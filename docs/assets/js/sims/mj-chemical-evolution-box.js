/* 천문·천체물리학 9 우리은하와 외부 은하: 은하의 화학 진화 상자(닫힌 상자, 유입, 유출) */
(function () {
  // 처음 기체 1, 별 0, 금속 0. 별이 s 만큼 태어났을 때: dM_g = (q − 1 − η) ds, d(Z M_g) = (y − Z − ηZ) ds
  function gas(s, q, eta) { return 1 + (q - 1 - eta) * s; }
  function fOf(s, q, eta) { var m = gas(s, q, eta); return m / (m + s); }
  function floorF(q, eta) { var a = q - 1 - eta; return a > 0 ? a / (1 + a) : 0; }   // 별이 아무리 늘어도 못 내려가는 f_g
  function sEnd(f, q, eta) { return (1 - f) / (f * (q - eta) - (q - 1 - eta)); }
  function run(y, q, eta, f) {
    var lim = floorF(q, eta), blocked = f < lim + 0.02, ft = blocked ? lim + 0.02 : f, S = sEnd(ft, q, eta), N = 4000, h = S / N, ZM = 0, s = 0, out = [[0, 0]];
    function rate(ss, zm) { return y - (1 + eta) * zm / gas(ss, q, eta); }
    for (var i = 0; i < N; i++) { var a = rate(s, ZM), b = rate(s + h / 2, ZM + h / 2 * a), c = rate(s + h / 2, ZM + h / 2 * b), d = rate(s + h, ZM + h * c); ZM += h / 6 * (a + 2 * b + 2 * c + d); s = (i + 1) * h; out.push([s, ZM / gas(s, q, eta)]); }
    return { tr: out, S: S, f: ft, blocked: blocked, lim: lim, Z: out[N][1] };
  }
  function at(r, s) { var n = r.tr.length - 1, u = Math.max(0, Math.min(1, s / r.S)) * n, i = Math.min(n - 1, Math.floor(u)); return r.tr[i][1] + (r.tr[i + 1][1] - r.tr[i][1]) * (u - i); }
  // 지금까지(s) 태어난 별이 Z/Z_끝 네 칸에 나뉜 몫(끝까지 태어날 별 전체를 1 로)
  function hist(r, s) {
    var e = [0, 1, 2, 3, 4].map(function (k) { if (k === 4) return r.S; var z = r.Z * k / 4, lo = 0, hi = r.tr.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (r.tr[m][1] < z) lo = m; else hi = m; } var A = r.tr[lo], B = r.tr[hi]; return k ? A[0] + (B[0] - A[0]) * (z - A[1]) / (B[1] - A[1]) : 0; });
    return [0, 1, 2, 3].map(function (k) { return Math.max(0, Math.min(s, e[k + 1]) - e[k]) / r.S; });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { run: run, hist: hist, at: at, gas: gas, fOf: fOf };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-chemical-evolution-box', {
    title: '은하의 화학 진화 상자',
    caption: '유입과 유출을 0 으로 두면 닫힌 상자이다. 금속이 적은 별의 몫을 눈여겨보고, 금속 없는 기체를 흘려 넣거나 기체를 내보내며 금속 함량과 별의 분포가 각각 어떻게 바뀌는지 견주어 보자. 양은 모두 처음 기체를 1 로 놓은 값이다. 기체는 늘 고르게 섞이고, 무거운 별은 태어나자마자 금속을 내놓으며, 유입과 유출이 별 탄생에 늘 같은 비로 비례한다고 본다. 나가는 기체의 금속 함량은 상자 안과 같다. 실제 유입의 역사가 이렇게 가지런하다는 뜻은 아니다.',
    init: function (api) {
      var st = { y: 0.01, q: 0.3, e: 0, f: 0.4 }, p = 1, go = false, r, cur;
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 2.35 : 0.66; }, label: '기체와 별과 금속이 든 상자, 금속 함량의 자취, 별의 금속 함량 분포' }), ctx = cv.ctx;
      var rZ = api.readout('끝의 기체 금속 함량 Z'), rC = api.readout('같은 기체의 몫인 닫힌 상자'), rE = api.readout('유효 산출률 Z/ln(1/기체의 몫)'), rL = api.readout('끝값의 ¼ 보다 금속이 적은 별'), rS = api.readout('묶인 별의 질량(처음 기체 = 1)');
      function sl(id, lab, a, b, step, key, f) { api.slider({ id: 'mj-chemical-evolution-box-' + id, label: lab, min: a, max: b, step: step, value: st[key], format: f, onInput: function (v) { st[key] = v; solve(); } }); }
      sl('y', '산출률 y', 0.005, 0.03, 0.001, 'y', function (v) { return v.toFixed(3); });
      sl('in', '들어오는 기체 / 태어나는 별', 0, 1.5, 0.1, 'q', function (v) { return v.toFixed(1); });
      sl('out', '나가는 기체 / 태어나는 별 η', 0, 3, 0.1, 'e', function (v) { return v.toFixed(1); });
      sl('f', '멈출 때의 기체의 몫', 0.05, 0.9, 0.01, 'f', function (v) { return v.toFixed(2); });
      var b = api.button('처음부터 돌려 보기', function () { if (api.reduced) { p = p >= 1 ? 0.25 : Math.min(1, p + 0.25); draw(); return; } if (go) { go = false; } else { if (p >= 1) p = 0; go = true; } sync(); }, { primary: true });
      var loop = api.loop(function (dt) { if (!go) return; p = Math.min(1, p + dt / 5); if (p >= 1) { go = false; sync(); } draw(); }); loop.pause();
      function sync() { b.textContent = api.reduced ? '4분의 1 씩 나아가기' : go ? '멈춤' : p < 1 ? '이어서' : '처음부터 돌려 보기'; if (go) loop.play(); else loop.pause(); }
      function solve() { r = run(st.y, st.q, st.e, st.f); p = 1; go = false; sync(); draw(); }
      function draw() {
        var T = api.tokens(), fb = T.fontBody, w = cv.w, h = cv.h, nar = w < 620, s = p * r.S, Mg = gas(s, st.q, st.e), Z = at(r, s), fg = Mg / (Mg + s);
        var L = nar ? { x: 0, y: 22, w: w, h: w * 0.8 } : { x: 0, y: 22, w: w * 0.45, h: h - 26 };
        var gx = nar ? 50 : L.w + 66, gw = w - gx - 8, gh = nar ? (h - L.y - L.h - 142) / 2 : (h - 28 - 98) / 2, A = { x: gx, y: nar ? L.y + L.h + 38 : 28, w: gw, h: gh }, B = { x: gx, y: A.y + gh + 62, w: gw, h: gh };
        ctx.clearRect(0, 0, w, h);
        function text(t, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + fb; ctx.textAlign = o.a || 'left'; if (o.halo) { ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(t, x, y); }
        function line(x1, y1, x2, y2, c, lw, dash) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
        function flow(x1, y1, x2, y2, rate, c) { if (rate <= 0) { line(x1, y1, x2, y2, T.figMuted, 1, [2, 4]); return; } var lw = 1.5 + rate * 5, a = Math.atan2(y2 - y1, x2 - x1), H = lw + 8; line(x1, y1, x2 - H * 0.8 * Math.cos(a), y2 - H * 0.8 * Math.sin(a), c, lw); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x2, y2); [1, -1].forEach(function (k) { ctx.lineTo(x2 - H * Math.cos(a) - k * (lw / 2 + 4) * Math.sin(a), y2 - H * Math.sin(a) + k * (lw / 2 + 4) * Math.cos(a)); }); ctx.closePath(); ctx.fill(); }
        // ── 상자
        text('상자 안의 기체와 별', 2, 14, { b: 1, s: 12.5 }); ctx.fillStyle = T.figPanel; ctx.fillRect(L.x, L.y, L.w, L.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L.x, L.y, L.w, L.h);
        var bt = L.y + 84, bb = L.y + L.h - 62, BH = bb - bt, x0 = L.x + L.w * 0.07, bw = L.w * 0.86; ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(x0, bt, bw, BH);
        var full = Math.max(1, gas(r.S, st.q, st.e), r.S), uw = bw * 0.27, xg = x0 + bw * 0.1, xs = x0 + bw * 0.63, H = (BH - 30) / full;
        function tank(x, m, c, cs, name) { var hh = m * H; ctx.fillStyle = cs; ctx.fillRect(x, bb - hh, uw, hh); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.strokeRect(x, bb - hh, uw, hh); text(name + ' ' + m.toFixed(2), x + uw / 2, bb - hh - 7, { a: 'center', b: 1, halo: 1 }); }
        tank(xg, Mg, T.figBlue, T.figSoftBlue, '기체'); tank(xs, s, T.figAmber, T.figSoftAmber, '별');
        // 기체 속 금속: 점의 빽빽함이 Z 에 비례
        var hh = Mg * H, n = Math.round(Z / 0.03 * uw * hh / 35), i, gr = 0.75487767, gr2 = 0.56984029; ctx.fillStyle = T.figRed; if (hh > 6) for (i = 1; i <= Math.min(n, 1500); i++) { ctx.beginPath(); ctx.arc(xg + 3 + (i * gr % 1) * (uw - 6), bb - 3 - (i * gr2 % 1) * (hh - 6), 1.5, 0, 7); ctx.fill(); }
        var yy = bb - BH * 0.24; flow(xg + uw + 5, yy, xs - 5, yy, 1, T.figInk); text('별 탄생 1', (xg + uw + xs) / 2, yy - 13, { a: 'center', s: 11.5, halo: 1 });
        flow(xg + uw * 0.3, L.y + 38, xg + uw * 0.3, bt + 14, st.q, T.figBlue); text('유입 ' + st.q.toFixed(1), xg + uw * 0.3, L.y + 28, { a: 'center', b: 1 }); 
        flow(x0 + bw * 0.47, bt + 14, x0 + bw * 0.47, L.y + 38, st.e, T.figRed); text('유출 ' + st.e.toFixed(1), x0 + bw * 0.47, L.y + 28, { a: 'center', b: 1 });
        text('점: 기체 속 금속(빽빽할수록 Z 가 크다)', x0, bb + 20, { s: 11.5, c: T.figMuted }); text('지금 기체의 몫 ' + fg.toFixed(2) + ',  Z = ' + Z.toFixed(4), x0, bb + 40, { b: 1, s: 12.5 });
        if (r.blocked) { text('유입이 많아 기체의 몫이 ' + r.lim.toFixed(2) + ' 아래로', x0 + bw - 4, L.y + 50, { a: 'right', s: 11, c: T.figRed, halo: 1 }); text('내려가지 못한다. ' + r.f.toFixed(2) + ' 에서 멈췄다.', x0 + bw - 4, L.y + 65, { a: 'right', s: 11, c: T.figRed, halo: 1 }); }
        // ── Z – ln(1/f)
        function frame(F, t, xn) { text(t, F.x - 46, F.y - 13, { b: 1, s: 12.5 }); ctx.fillStyle = T.figPanel; ctx.fillRect(F.x, F.y, F.w, F.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(F.x, F.y, F.w, F.h); text(xn, F.x + F.w / 2, F.y + F.h + 32, { a: 'center', s: 11.5, c: T.figMuted }); }
        frame(A, '기체의 금속 함량 Z', 'ln(1/기체의 몫) — 오른쪽일수록 기체가 적다');
        var Xm = Math.max(1, Math.ceil(Math.log(1 / r.f) * 2 + 0.2) / 2), need = Math.max(r.Z, st.y * Math.log(1 / r.f)) * 1.08, top = [0.01, 0.02, 0.04, 0.06, 0.08, 0.1].filter(function (v) { return v >= need; })[0] || 0.1;
        function ax(u) { return A.x + u / Xm * A.w; } function ay(z) { return A.y + A.h - z / top * A.h; }
        for (i = 0; i <= Xm * 2 + 0.01; i++) { if (Xm > 1.6 && i % 2) continue; line(ax(i / 2), A.y, ax(i / 2), A.y + A.h, T.figLine, 0.5); text(Xm > 1.6 ? String(i / 2) : (i / 2).toFixed(1), ax(i / 2), A.y + A.h + 15, { a: 'center', s: 11, c: T.figMuted }); }
        for (i = 0; i <= 4; i++) { line(A.x, ay(top * i / 4), A.x + A.w, ay(top * i / 4), T.figLine, 0.5); text((top * i / 4).toFixed(top < 0.03 ? 4 : 3).replace(/^0\.0+$/, '0'), A.x - 5, ay(top * i / 4) + 4, { a: 'right', s: 11, c: T.figMuted }); }
        ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); line(ax(0), ay(0), ax(Xm), ay(st.y * Xm), T.figMuted, 1.6, [6, 4]);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; ctx.beginPath(); for (i = 0; i <= 300; i++) { var ss = s * i / 300, X = ax(Math.log(1 / fOf(ss, st.q, st.e))), Y = ay(at(r, ss)); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore();
        ctx.beginPath(); ctx.arc(ax(Math.log(1 / fg)), ay(Z), 5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.stroke();
        text('파선: 닫힌 상자', A.x + 6, A.y + 14, { s: 11, c: T.figMuted, halo: 1 }); text('실선: 이 상자', A.x + 6, A.y + 28, { s: 11, c: T.figMuted, halo: 1 });
        // ── 분포
        frame(B, '별의 금속 함량 분포 (전체 별의 %)', '별의 금속 함량 / 끝의 금속 함량');
        var H4 = hist(r, s), Hf = hist(r, r.S), mx = Math.max.apply(null, Hf) * 100, tp = mx > 76 ? 100 : mx > 54 ? 80 : 60; function by(v) { return B.y + B.h - v / tp * B.h; }
        for (i = 0; i <= tp; i += 20) { line(B.x, by(i), B.x + B.w, by(i), T.figLine, 0.5); text(String(i), B.x - 5, by(i) + 4, { a: 'right', s: 11, c: T.figMuted }); }
        H4.forEach(function (v, k) { var x = B.x + B.w * (k + 0.14) / 4, ww = B.w * 0.72 / 4, t = by(v * 100); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x, t, ww, B.y + B.h - t); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8; ctx.strokeRect(x, t, ww, B.y + B.h - t); text(Math.round(v * 100) + ' %', x + ww / 2, t - 6, { a: 'center', b: 1, s: 11.5, halo: 1 }); text(['0~¼', '¼~½', '½~¾', '¾~1'][k], x + ww / 2, B.y + B.h + 15, { a: 'center', s: 11, c: T.figMuted }); });
        rZ.set(r.Z.toFixed(4)); rC.set((st.y * Math.log(1 / r.f)).toFixed(4)); rE.set((r.Z / Math.log(1 / r.f)).toFixed(4)); rL.set(Math.round(Hf[0] * 100) + ' %'); rS.set(r.S.toFixed(2));
      }
      api.onResize(draw); solve();
    },
  });
})();
