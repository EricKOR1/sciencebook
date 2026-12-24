/* immun-2 ⑩·⑪ 보체 대체 경로 표면 증폭 실험대: R = v·η·p(B)/δ 의 문턱 1 과 조절 단백질 */
Sims.register('mj-complement-amplification-bench', {
  title: '보체 대체 경로 실험대 — 표면마다 다른 증폭의 문턱',
  caption: '표면을 고르고 조절 단백질을 켜거나 끈 뒤 ‘공회전 C3b 떨어뜨리기’를 눌러 보자. 문턱 R = 1 을 넘는 표면에서는 C3b 가 지수적으로 덮이고, 넘지 못하면 전환 효소가 곧 꺼진다. 자기 세포에서 브레이크를 하나씩 끄며 R 이 어느 순간 1 을 넘는지 찾아보자 — 기본값에서는 브레이크 하나가 빠져도 문턱을 넘지 못한다. 자기 보호는 여러 장치가 겹쳐 이루는 것이다(예제 9 에서도 인자 H 와 보조 인자가 함께 p(B) 를 0.010 으로 낮춘다). ' +
    '모형: 전환 효소 하나가 1초에 C3 를 v 개 자르고, 그 가운데 비율 η 가 표면에 붙고, 붙은 C3b 가 확률 p(B) 로 새 전환 효소가 되며, 전환 효소는 속도 상수 δ(자연 반감기 90초)로 풀린다. ' +
    'v·η·p(B) 와 조절 인자가 p(B) 를 낮추는 정도, C5 전환 효소와 막 공격 복합체가 생기는 속도, 표면 자리 수(1500)는 모두 문턱의 구조를 보이려고 정한 가상의 값이다. 자리가 차면 증가가 멈추도록 했고 C3 는 고갈되지 않는다고 보았다.',
  init: function (api) {
    var ID = 'mj-complement-amplification-bench';
    var D0 = Math.LN2 / 90, SITES = 1500, TMAX = 600, SEED0 = 12;
    var P0 = 0.30;                                                    // 보호 장치가 없는 표면의 p(B)
    var st = { surf: 'self', H: true, co: true, daf: 10, prop: 1, cd59: true, v: 1.0, eta: 0.08 };
    var S, running = false, trace = [];
    var seed = 20261225;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { return Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); }
    function pois(L) { if (L <= 0) return 0; if (L > 40) return Math.max(0, Math.round(L + Math.sqrt(L) * gauss())); var e = Math.exp(-L), k = 0, p = 1; do { k++; p *= rnd(); } while (p > e); return k - 1; }
    // 인자 H 는 시알산이 있는 표면에만 잘 붙는다. 보조 인자(CD46·CR1)·DAF·CD59 는 자기 세포막에만 있다.
    function pB() { var p = P0; if (st.surf !== 'mic' && st.H) p /= 6; if (st.surf === 'self' && st.co) p /= 5; return p; }
    function delta() { return D0 * (st.surf === 'self' ? st.daf : 1) / st.prop; }
    function R() { return st.v * st.eta * pB() / delta(); }
    function hasMacBlock() { return st.surf === 'self' && st.cd59; }

    function reset() { S = { t: 0, N: 0, C: 0, C5: 0, mac: 0, macF: 0, dots: [], stars: [], pores: [], done: false, on: false }; trace = []; running = false; }
    function pos() { return [rnd(), rnd()]; }
    function sync(list, n, cap) { n = Math.min(cap, Math.round(n)); while (list.length < n) list.push(pos()); while (list.length > n) list.splice(Math.floor(rnd() * list.length), 1); }
    function begin() { reset(); S.on = true; S.C = SEED0 * 2; S.N = SEED0; trace.push([0, S.C]); show(); }
    function step(dt) {
      var free = Math.max(0, 1 - S.C / SITES), d = delta();
      var att = pois(st.v * st.eta * S.N * free * dt);
      var nw = 0, p = pB(); if (att > 60) nw = Math.min(att, pois(att * p)); else for (var i = 0; i < att; i++) if (rnd() < p) nw++;
      var off = Math.min(S.N, pois(S.N * d * dt));
      S.N += nw - off; S.C += att;
      S.C5 = S.N * Math.min(1, S.C / SITES);                            // C3b 가 촘촘할수록 C3b 가 하나 더 붙은 전환 효소가 많다
      S.macF += S.C5 * 0.004 * dt; if (!hasMacBlock()) S.mac = Math.floor(S.macF);
      S.t += dt;
      if (S.t >= TMAX) { S.t = TMAX; S.done = true; }
    }
    function show() { sync(S.dots, S.C, 1500); sync(S.stars, S.N, 260); sync(S.pores, S.mac, 40); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.65 : 0.62; }, label: '표면에 붙은 C3b 와 전환 효소, 시간에 따른 C3b 수, R 과 문턱' });
    var ctx = cv.ctx;
    var rR = api.readout('증폭비 R '), rP = api.readout('p(B) '), rD = api.readout('전환 효소 반감기 '), rN = api.readout('C3b / C3 전환 효소 / C5 전환 효소 '), rM = api.readout('막 공격 복합체 구멍 ');

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var r = R(), i;
      // 표면
      var sx = 6, sy = 26, sw = nar ? w - 12 : w * 0.44, sh = nar ? h * 0.37 : h - 92;
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody;
      ctx.fillText({ mic: '미생물 표면', self: '자기 세포 표면', sia: '시알산을 덮은 미생물 표면' }[st.surf] + ' (위에서 본 모습)', sx, 16);
      ctx.fillStyle = st.surf === 'self' ? T.figSoftAmber : T.figSoftRed; ctx.fillRect(sx, sy, sw, sh); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(sx, sy, sw, sh);
      // 표면의 보호 표지: 시알산(작은 마름모), 막 조절 단백질(짧은 막대)
      if (st.surf !== 'mic') for (i = 0; i < 60; i++) { var gx = sx + 10 + ((i * 0.618034) % 1) * (sw - 20), gy = sy + 8 + ((i * 0.569840) % 1) * (sh - 16); ctx.save(); ctx.translate(gx, gy); ctx.rotate(Math.PI / 4); ctx.fillStyle = T.figGreen; ctx.globalAlpha = 0.55; ctx.fillRect(-2.6, -2.6, 5.2, 5.2); ctx.restore(); }
      function P(p) { return [sx + 7 + p[0] * (sw - 14), sy + 7 + p[1] * (sh - 14)]; }
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.6; S.dots.forEach(function (p) { var q = P(p); ctx.beginPath(); ctx.arc(q[0], q[1], 2.4, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
      S.stars.forEach(function (p) { var q = P(p); star(q[0], q[1], 6.5); });
      S.pores.forEach(function (p) { var q = P(p); ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.6; ctx.stroke(); });
      function star(x, y, a) { ctx.beginPath(); for (var k = 0; k < 10; k++) { var an = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? a * 0.45 : a; ctx.lineTo(x + rr * Math.cos(an), y + rr * Math.sin(an)); } ctx.closePath(); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 0.7; ctx.stroke(); }
      if (!S.on) { ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; var ty = sy + sh / 2; ctx.fillStyle = T.figPanel; ctx.fillRect(sx + sw / 2 - 104, ty - 15, 208, 24); ctx.fillStyle = T.figInk; ctx.fillText('아직 C3b 가 붙지 않았다', sx + sw / 2, ty + 2); }
      // 범례
      var ly = sy + sh + 18, lx = sx + 6; ctx.font = '11.5px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(lx, ly - 4, 3, 0, 7); ctx.fill(); ctx.fillStyle = T.figInk; ctx.fillText('C3b', lx + 8, ly);
      star(lx + 48, ly - 4, 6.5); ctx.fillStyle = T.figInk; ctx.fillText('전환 효소', lx + 58, ly);
      ctx.beginPath(); ctx.arc(lx + 128, ly - 4, 5, 0, 7); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.stroke(); ctx.fillText('막 공격 복합체', lx + 138, ly);
      if (st.surf !== 'mic') { ctx.save(); ctx.translate(lx, ly + 14); ctx.rotate(Math.PI / 4); ctx.fillStyle = T.figGreen; ctx.fillRect(-3, -3, 6, 6); ctx.restore(); ctx.fillStyle = T.figInk; ctx.fillText('시알산(인자 H 가 붙는 자리)', lx + 8, ly + 18); }
      // R 눈금
      var gx0 = nar ? 48 : w * 0.44 + 64, gw = w - gx0 - 12, ry = nar ? ly + 72 : 40;
      function RX(v) { return gx0 + (Math.log10(Math.max(0.001, Math.min(100, v))) + 3) / 5 * gw; }
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('R = v·η·p(B)/δ 의 현재 값 (로그)', gx0 - (nar ? 40 : 0), ry - 22);
      ctx.fillStyle = T.figSoftGreen; ctx.fillRect(gx0, ry, RX(1) - gx0, 18); ctx.fillStyle = T.figSoftRed; ctx.fillRect(RX(1), ry, gx0 + gw - RX(1), 18);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(RX(1), ry - 5); ctx.lineTo(RX(1), ry + 23); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; [0.001, 0.01, 0.1, 1, 10, 100].forEach(function (v) { ctx.fillText(v, RX(v), ry + 35); });
      ctx.fillStyle = T.figInk; ctx.fillText('꺼진다', (gx0 + RX(1)) / 2, ry + 13); ctx.fillText('증폭', (RX(1) + gx0 + gw) / 2, ry + 13);
      ctx.beginPath(); ctx.moveTo(RX(r), ry + 2); ctx.lineTo(RX(r) - 6, ry - 9); ctx.lineTo(RX(r) + 6, ry - 9); ctx.closePath(); ctx.fillStyle = r > 1 ? T.figRed : T.figGreen; ctx.fill();
      // C3b 기록
      var gy0 = ry + 74, gh = h - gy0 - 38;
      function X(t) { return gx0 + t / TMAX * gw; } function Y(c) { return gy0 + gh - Math.log10(Math.max(10, c) / 10) / Math.log10(300) * gh; }
      ctx.textAlign = 'left'; ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('표면에 붙은 C3b 의 누적 수 (로그)', gx0 - (nar ? 40 : 0), gy0 - 8);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx0, gy0, gw, gh); ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      [10, 100, 1000].forEach(function (c) { ctx.textAlign = 'right'; ctx.fillText(c, gx0 - 5, Y(c) + 4); ctx.beginPath(); ctx.moveTo(gx0, Y(c)); ctx.lineTo(gx0 + gw, Y(c)); ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1; });
      ctx.textAlign = 'center'; [0, 2, 4, 6, 8, 10].forEach(function (m) { ctx.fillText(m, X(m * 60), gy0 + gh + 14); }); ctx.fillText('시간 (분)', gx0 + gw / 2, gy0 + gh + 30);
      if (trace.length) { ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath(); trace.forEach(function (p, k) { if (k) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.stroke(); }
      else { ctx.font = '12px ' + T.fontBody; ctx.fillText('단추를 누르면 기록된다', gx0 + gw / 2, gy0 + gh / 2); }
    }
    function stats() {
      var r = R(); rR.set((r >= 0.1 ? r.toFixed(2) : r.toFixed(4)) + (r > 1 ? ' (1 보다 크다)' : ' (1 보다 작다)'));
      rP.set(pB().toFixed(3)); rD.set((Math.LN2 / delta()).toFixed(0) + '초');
      rN.set(S.on ? Math.round(S.C) + ' / ' + S.N + ' / ' + Math.round(S.C5) : '–'); rM.set(hasMacBlock() ? 'CD59 가 C9 중합을 막음' : S.mac + '개');
    }
    function advance(sec) { for (var i = 0; i < sec && !S.done; i++) { step(1); trace.push([S.t, S.C]); } show(); }
    var carry = 0;
    var loop = api.loop(function (dt) {
      if (!running) return;
      carry += dt * 40; var n = Math.floor(carry); carry -= n; if (n) { advance(n); stats(); draw(); } if (S.done) { running = false; loop.pause(); }
    });
    function go() { begin(); if (api.reduced) { advance(TMAX); stats(); draw(); return; } stats(); draw(); running = true; loop.play(); }
    function ch() { reset(); loop.pause(); stats(); draw(); }

    var gS = api.group(), bs = {};
    [['mic', '미생물'], ['self', '자기 세포'], ['sia', '시알산을 덮은 미생물']].forEach(function (k) {
      bs[k[0]] = api.button(k[1], function () { st.surf = k[0]; Object.keys(bs).forEach(function (q) { bs[q].setAttribute('aria-pressed', q === st.surf ? 'true' : 'false'); }); ch(); }, { parent: gS, toggle: true, pressed: k[0] === st.surf });
    });
    var gR = api.group();
    function tg(label, key) { api.button(label, function (b) { st[key] = !st[key]; b.setAttribute('aria-pressed', st[key] ? 'true' : 'false'); ch(); }, { parent: gR, toggle: true, pressed: st[key] }); }
    tg('인자 H', 'H'); tg('CD46·CR1 보조 인자', 'co'); tg('CD59', 'cd59');
    api.slider({ id: ID + '-daf', label: 'DAF 의 해리 가속(자기 세포)', min: 1, max: 20, step: 1, value: st.daf, format: function (v) { return v + '배'; }, onInput: function (v) { st.daf = v; ch(); } });
    api.slider({ id: ID + '-prop', label: '프로퍼딘의 안정화', min: 1, max: 10, step: 0.5, value: st.prop, format: function (v) { return v.toFixed(1) + '배'; }, onInput: function (v) { st.prop = v; ch(); } });
    api.slider({ id: ID + '-v', label: '자르는 속도 v', min: 0.2, max: 3, step: 0.1, value: st.v, format: function (v) { return v.toFixed(1) + ' s⁻¹'; }, onInput: function (v) { st.v = v; ch(); } });
    api.slider({ id: ID + '-eta', label: '표면에 붙는 비율 η', min: 0.01, max: 0.3, step: 0.01, value: st.eta, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.eta = v; ch(); } });
    var gB = api.group();
    api.button('공회전 C3b 떨어뜨리기', go, { parent: gB, primary: true });
    api.button('기록 지우기', ch, { parent: gB });
    api.onResize(draw);
    reset(); stats(); draw();
  },
});
