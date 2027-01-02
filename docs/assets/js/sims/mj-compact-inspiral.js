/* 천문·천체물리학 6 ⑬: 줄어드는 궤도와 처프. f^(−8/3) = (256/5) π^(8/3) (G𝓜/c³)^(5/3) τ, a = [GM/(πf)²]^(1/3), h = (4/d)(G𝓜/c²)^(5/3)(πf/c)^(2/3), 위상 = −2(τ/5t_g)^(5/8), 끝 f = 4400/(M1+M2) Hz */
Sims.register('mj-compact-inspiral', {
  title: '두 밀집성의 마지막 순간 — 줄어드는 궤도와 처프',
  caption: '「재생」으로 거리·변형·진동수를 함께 보자. 「지금 곡선 남기기」를 누른 뒤 「처프 질량 고정」을 켜고 M₁ 을 바꾸면, 남겨 둔 곡선과 새 곡선은 어떻게 되는가? 무엇이 달라지는가? ' +
    '본문의 사중극자 어림이고 원 궤도를 정면에서 본다. 적색 편이와 자전은 넣지 않았다. 속이 찬 원은 슈바르츠실트 반지름이므로 중성자별의 실제 크기는 이보다 몇 배 크다. 궤도를 도는 빠르기는 눈에 보이도록 늦추어 그렸고(진동수에 비례), 시간의 배율은 화면에 적었다.',
  init: function (api) {
    var ID = 'mj-compact-inspiral', G = 6.674e-11, C = 2.998e8, MS = 1.99e30, MP = 3.086e22, PI = Math.PI;
    var st = { m1: 30, m2: 20, d: 400, f0: 20, lock: false, last: false, u: 0 }, ref = null, ang = 0.5, run = false;
    function mc(a, b) { return Math.pow(a * b, 0.6) / Math.pow(a + b, 0.2); }
    function tg(a, b) { return G * mc(a, b) * MS / C / C / C; }
    function left(f, a, b) { return 5 / 256 * Math.pow(PI * f, -8 / 3) * Math.pow(tg(a, b), -5 / 3); }
    function freq(tau, a, b) { return Math.pow(256 / 5 * Math.pow(PI, 8 / 3) * Math.pow(tg(a, b), 5 / 3) * tau, -3 / 8); }
    function sep(f, a, b) { return Math.pow(G * (a + b) * MS / (PI * PI * f * f), 1 / 3); }
    function strain(f, a, b, d) { return 4 / (d * MP) * Math.pow(G * mc(a, b) * MS / C / C, 5 / 3) * Math.pow(PI * f / C, 2 / 3); }
    function fend(a, b) { return 4400 / (a + b); }
    function phase(tau, a, b) { return -2 * Math.pow(tau / (5 * tg(a, b)), 5 / 8); }
    api.model = { mc: mc, left: left, freq: freq, sep: sep, strain: strain, fend: fend, phase: phase, st: st };
    function win() {                                    /* 화면에 보이는 구간: 남은 시간 tA → tB */
      var fe = fend(st.m1, st.m2), f0 = Math.min(st.f0, 0.6 * fe), A = left(f0, st.m1, st.m2), B = left(fe, st.m1, st.m2);
      if (st.last) A = Math.min(A, B + 0.2); f0 = freq(A, st.m1, st.m2); return { A: A, B: B, fe: fe, f0: f0, low: f0 < st.f0 - 0.01 };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.62; }, label: '왼쪽은 서로 도는 두 천체, 오른쪽 위는 변형의 파형, 오른쪽 아래는 시간에 따른 중력파 진동수.' }), ctx = cv.ctx;
    var r0 = api.readout('처프 질량 '), r1 = api.readout('진동수 f '), r2 = api.readout('병합까지 남은 시간 '), r3 = api.readout('거리 a '), r4 = api.readout('변형 h '), r5 = api.readout('끝나는 진동수 ');
    var sl = {}, mute = false;
    function ch() { st.u = 0; stop(); draw(); }
    sl.m1 = api.slider({ id: ID + '-m1', label: '질량 M₁', min: 1, max: 60, step: 0.1, value: st.m1, format: function (v) { return v.toFixed(1) + ' 태양 질량'; }, onInput: function (v) {
      if (mute) return; var k = mc(st.m1, st.m2); st.m1 = v; if (st.lock) { st.m2 = partner(k, v); mute = true; sl.m2.set(st.m2); mute = false; } ch(); } });
    sl.m2 = api.slider({ id: ID + '-m2', label: '질량 M₂', min: 1, max: 60, step: 0.1, value: st.m2, format: function (v) { return v.toFixed(1) + ' 태양 질량'; }, onInput: function (v) {
      if (mute) return; var k = mc(st.m1, st.m2); st.m2 = v; if (st.lock) { st.m1 = partner(k, v); mute = true; sl.m1.set(st.m1); mute = false; } ch(); } });
    var msg = '';
    function partner(k, a) { var lo = 1, hi = 60, i, m; msg = ''; if (mc(a, lo) > k || mc(a, hi) < k) { msg = '짝의 질량이 조절 범위를 벗어나 처프 질량이 바뀌었다'; return mc(a, lo) > k ? lo : hi; } for (i = 0; i < 60; i++) { m = (lo + hi) / 2; if (mc(a, m) < k) lo = m; else hi = m; } return lo; }
    sl.d = api.slider({ id: ID + '-d', label: '우리까지의 거리 d', min: 1, max: 3, step: 0.01, value: Math.log10(st.d), format: function (v) { return Math.pow(10, v).toPrecision(2) * 1 + ' Mpc'; }, onInput: function (v) { st.d = Math.pow(10, v).toPrecision(2) * 1; draw(); } });
    sl.f0 = api.slider({ id: ID + '-f0', label: '시작 진동수', min: 20, max: 100, step: 1, value: st.f0, format: function (v) { return v + ' Hz'; }, onInput: function (v) { st.f0 = v; ch(); } });
    var g = api.group(), bp = api.button('재생', function () { if (run) { stop(); draw(); return; } if (st.u >= 1) st.u = 0; run = true; bp.textContent = '멈춤'; lp.play(); }, { primary: true, parent: g });
    api.button('한 걸음', function () { stop(); st.u = st.u >= 1 ? 0 : Math.min(1, st.u + 0.1); ang += 0.7; draw(); }, { parent: g });
    var bl = api.button('마지막 0.2초만', function () { st.last = !st.last; bl.setAttribute('aria-pressed', st.last ? 'true' : 'false'); ch(); }, { toggle: true, parent: g });
    var bk = api.button('처프 질량 고정', function () { st.lock = !st.lock; msg = ''; bk.setAttribute('aria-pressed', st.lock ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
    var br = api.button('지금 곡선 남기기', function () { ref = ref ? null : { a: st.m1, b: st.m2 }; br.textContent = ref ? '남긴 곡선 지우기' : '지금 곡선 남기기'; draw(); }, { parent: g });
    var DUR = 12, lp = api.loop(function (dt) { st.u = Math.min(1, st.u + dt / DUR); var W = win(), f = freq(W.A + (W.B - W.A) * st.u, st.m1, st.m2); ang += dt * 2 * PI * 1.6 * f / W.fe; if (st.u >= 1) stop(); draw(); }); lp.pause();
    function stop() { run = false; bp.textContent = '재생'; if (lp) lp.pause(); }
    function num(v) { return v >= 100 ? v.toFixed(0) : v.toPrecision(3); }
    function draw() {
      var t = api.tokens(), w = cv.w, H = cv.h, sm = w < 560, W = win(), tau = W.A + (W.B - W.A) * st.u, f = freq(tau, st.m1, st.m2), M = st.m1 + st.m2, a = sep(f, st.m1, st.m2);
      ctx.clearRect(0, 0, w, H); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, H); ctx.textBaseline = 'middle'; ctx.setLineDash([]);
      function tx(s, x, y, c, al, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, ds) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(ds || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* 궤도: 처음 거리에 맞춘 축척 */
      var oh = sm ? H * 0.43 : H - 34, ow = sm ? w : w * 0.4, cx = ow / 2, cy = 30 + (oh - 30) / 2, a0 = sep(freq(W.A, st.m1, st.m2), st.m1, st.m2), RS = 2 * G * MS / C / C;
      var sc = (Math.min(ow, oh - 30) / 2 - 22) / Math.max(a0 * st.m2 / M + RS * st.m1, a0 * st.m1 / M + RS * st.m2), ae = sep(W.fe, st.m1, st.m2);
      function ring(r, c, ds, lw) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.setLineDash(ds || []); ctx.strokeStyle = c; ctx.lineWidth = lw || 1; ctx.stroke(); ctx.setLineDash([]); }
      var f1 = st.m2 / M, f2 = st.m1 / M;
      ring(a * f1 * sc, t.figBlue, null, 1); ring(a * f2 * sc, t.figRed, null, 1); ring(ae * f1 * sc, t.figInk, [3, 4], 1.4); ring(ae * f2 * sc, t.figInk, [3, 4], 1.4);
      var co = Math.cos(ang), si = -Math.sin(ang);
      function body(s, fr, m, c, n) { var x = cx + s * a * fr * sc * co, y = cy + s * a * fr * sc * si, r = Math.max(2, RS * m * sc); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#20242c'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); return [x, y, r, n, c]; }
      var q1 = body(1, f1, st.m1, t.figBlue, 'M₁'), q2 = body(-1, f2, st.m2, t.figRed, 'M₂');
      [[q1, 1], [q2, -1]].forEach(function (z) { var q = z[0], r = q[2] + 11; tx(q[3], q[0] + z[1] * co * r, q[1] + z[1] * si * r, q[4], 'center', true); });
      ln([[cx - 4, cy], [cx + 4, cy]], t.figInk, 1.5); ln([[cx, cy - 4], [cx, cy + 4]], t.figInk, 1.5);
      tx('궤도(축척대로)', 10, 14, t.figInk, 'left', true); tx('점선: 끝나는 거리 ' + num(ae / 1000) + ' km 의 두 궤도', 10, sm ? oh + 8 : H - 12, t.figInk, 'left', false, 11);
      /* 그래프 */
      var gx = sm ? 46 : w * 0.4 + 58, gr = w - 14, g1 = sm ? H * 0.43 + 62 : 32, hh = sm ? H * 0.17 : H * 0.34, g2 = sm ? H * 0.43 + 62 + hh + 34 : 32 + hh + 40, h2 = H - g2 - 40;
      function X(ta) { return gx + (gr - gx) * (W.A - ta) / (W.A - W.B * 0); }          /* 오른쪽 끝이 병합(남은 시간 0) */
      var hm = strain(W.fe, st.m1, st.m2, 1), mid = g1 + hh / 2;
      function Yh(v) { return mid - v / hm * hh * 0.46; }
      tx('변형 h(세로 눈금은 상대값)', gx, g1 - 13, t.figInk, 'left', true); ln([[gx, mid], [gr, mid]], t.figLine, 1);
      var N = Math.max(200, Math.round((gr - gx) * 1)), i, ta, fr, E1 = [], E2 = [], wav = [], dt = W.A / N, dense = false, tD = W.B;
      for (i = 0; i <= N; i++) { ta = W.A - i * dt; if (ta < W.B) ta = W.B; fr = freq(ta, st.m1, st.m2); var am = strain(fr, st.m1, st.m2, 1); E1.push([X(ta), Yh(am)]); E2.unshift([X(ta), Yh(-am)]); if (fr * dt > 0.2 && !dense) { dense = true; E1 = E1.slice(-1); E2 = E2.slice(0, 1); tD = ta; } if (ta === W.B) break; }
      if (dense) { ctx.beginPath(); E1.concat(E2).forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = t.figSoftBlue; ctx.fill(); ln(E1, t.figBlue, 1.5); ln(E2, t.figBlue, 1.5); tx('색칠한 띠: 물결이 촘촘한 곳', gr - 8, g1 + hh - 9, t.figInk, 'right', false, 11); }
      if (tD < W.A) { var n2 = N * 6; for (i = 0; i <= n2; i++) { ta = W.A + (tD - W.A) * i / n2; fr = freq(ta, st.m1, st.m2); wav.push([X(ta), Yh(strain(fr, st.m1, st.m2, 1) * Math.cos(phase(ta, st.m1, st.m2)))]); } ln(wav, t.figBlue, 1.3); }
      var fm = W.fe; if (ref) fm = Math.max(fm, fend(ref.a, ref.b)); fm *= 1.12; function Yf(v) { return g2 + h2 * (1 - v / fm); }
      tx('중력파의 진동수 (Hz)', gx, g2 - 13, t.figInk, 'left', true);
      var stp = [5, 10, 20, 50, 100, 200, 500, 1000].filter(function (s) { return fm / s <= 5; })[0]; for (i = 0; i <= fm; i += stp) { ln([[gx, Yf(i)], [gr, Yf(i)]], t.figLine, 0.6); tx(String(i), gx - 9, Yf(i), t.figInk, 'right', false, 11); }
      function fc(A, B, fe) { var te = left(fe, A, B), p = [], k, q; for (k = 0; k <= 400; k++) { q = te + (W.A - te) * Math.pow(1 - k / 400, 3); if (q <= W.A * 1.0001) p.push([X(q), Yf(freq(q, A, B))]); } return p; }
      if (ref && left(fend(ref.a, ref.b), ref.a, ref.b) < W.A) { var rp = fc(ref.a, ref.b, fend(ref.a, ref.b)); ln(rp, t.figInk, 5, [2, 5]); }
      ln(fc(st.m1, st.m2, W.fe), t.figRed, 2.4); ctx.beginPath(); ctx.arc(X(W.B), Yf(W.fe), 4, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2; ctx.stroke();
      ln([[X(tau), g1], [X(tau), g1 + hh]], t.figInk, 1.2); ln([[X(tau), g2], [X(tau), g2 + h2]], t.figInk, 1.2); ctx.beginPath(); ctx.arc(X(tau), Yf(f), 5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      if (ref) tx('굵은 점선: 남긴 곡선(' + ref.a.toFixed(1) + ' + ' + ref.b.toFixed(1) + ')', gx + 8, g2 + 14, t.figInk, 'left', false, 11);
      [[gx, g1, gr - gx, hh], [gx, g2, gr - gx, h2]].forEach(function (b) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(b[0], b[1], b[2], b[3]); });
      for (i = 0; i <= 4; i++) { ta = W.A * (1 - i / 4); tx(i === 4 ? '0' : ta.toPrecision(2) * 1 + '', X(ta), g2 + h2 + 11, t.figInk, i === 4 ? 'right' : i ? 'center' : 'left', false, 11); }
      tx('남은 시간 (s) · 오른쪽 끝이 병합', (gx + gr) / 2, g2 + h2 + 27, t.figInk, 'center', false, 12);
      var sp = (W.A - W.B) / DUR, nx = sm ? w / 2 : ow / 2 + 4, wd = sm ? 99 : 25;
      function wrap(q) { var p = ['']; q.split(' ').forEach(function (v) { var k = p.length - 1; if (!p[k] || (p[k] + ' ' + v).length <= wd) p[k] += (p[k] ? ' ' : '') + v; else p.push(v); }); return p; }
      var top = wrap(st.u >= 1 ? '여기서부터는 일반 상대성 이론의 수치 계산이 필요하다' : W.low ? '시작 진동수를 ' + num(W.f0) + ' Hz 로 낮추었다(끝에 가까워서)' : ''), low = msg ? wrap(msg) : [];
      top.forEach(function (q, k) { if (q) tx(q, nx, 34 + k * 16, t.figInk, 'center', true); });
      low.forEach(function (q, k) { tx(q, nx, sm ? 34 + (top[0] ? top.length : 0) * 16 + k * 16 : H - 14 - (low.length - k) * 16, t.figInk, 'center', true); });
      tx('재생 배율: 실제의 ' + (sp >= 1 ? num(sp) + '배 빠르기' : '1/' + num(1 / sp) + ' 빠르기'), gr, g1 - 13 - (sm ? 16 : 0), t.figInk, 'right', false, 11);
      r0.set(mc(st.m1, st.m2).toPrecision(3) + ' 태양 질량'); r1.set(num(f) + ' Hz'); r2.set(tau >= 1 ? num(tau) + ' s' : num(tau * 1000) + ' ms'); r3.set(num(a / 1000) + ' km');
      var hv = strain(f, st.m1, st.m2, st.d), e = Math.floor(Math.log10(hv)), ms = (hv / Math.pow(10, e)).toFixed(1); if (ms === '10.0') { ms = '1.0'; e++; } r4.set(ms + '×10⁻' + String(-e).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join('')); r5.set('약 ' + num(W.fe) + ' Hz');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
