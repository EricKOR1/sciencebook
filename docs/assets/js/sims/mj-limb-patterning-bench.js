/* 발생생물학 6 사지 패턴화 실험대: 정단 외배엽 능선과 극성화 활성대를 떼고 옮겨 심어 누적 노출량 D 가 만드는 손가락 차례를 본다 */
Sims.register('mj-limb-patterning-bench', {
  title: '사지 패턴화 실험대 — 누적 노출량이 손가락을 정한다',
  caption: '사지싹을 24시간 동안 길러 본다. 정단 외배엽 능선이 있는 동안에만 싹이 길어지고 극성화 활성대가 Shh 를 낸다. ' +
    '앞뒤 자리마다 누적 노출량 D = Σ C·Δt 가 쌓이고, D 가 100·40·10 nM·h 의 문턱을 넘는 곳에서 손가락 4·3·2 가 나온다(농도만이 아니라 농도×시간이다). ' +
    '능선을 일찍 떼면 원위 쪽 마디가 없어지고, 구슬로 FGF 를 대어 주면 다시 자란다. 극성화 활성대를 앞쪽에 옮겨 심으면 거울상 차례가 나오고, ' +
    '등쪽 외배엽을 떼면 Wnt7a 가 없어져 Shh 가 약해진다. 아래의 뼈 그림과 D 곡선은 기르기 전에는 비어 있다. ' +
    '값은 설명용 어림값이고 특정 종의 측정값이 아니다.',
  init: function (api) {
    var D0 = { ta: 25, tz: 25, gp: 100, gs: 0 };
    var P = { ta: D0.ta, tz: D0.tz, gp: D0.gp, gs: D0.gs };
    var W = 800, LAM = 100, AMP = 10, TEND = 24, NG = 101;
    var S, loop, TK, noDorsal = false, bead = false, bD = null, bB = null;
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.62 : 0.62; },
      label: '왼쪽은 위에서 본 사지싹과 앞뒤 자리에 따른 누적 노출량 곡선, 오른쪽은 그 결과로 만들어진 뼈대와 손가락 번호',
    });
    var ctx = cv.ctx;
    var rT = api.readout('지난 시간  '), rF = api.readout('FGF 공급  '),
        rS = api.readout('만들어진 마디  '), rD = api.readout('손가락 차례  '), rM = api.readout('가장 큰 D  ');

    function newRun() {
      var d = new Float64Array(NG);
      return { t: 0, pd: 0, D: d, done: false, started: false };
    }
    function fgfOn(t) { return t < P.ta || bead; }
    function step(dt) {
      var t = S.t, on = fgfOn(t);
      if (on) S.pd = Math.min(TEND, S.pd + dt);
      var nat = (on && t < P.tz) ? AMP * (noDorsal ? 0.35 : 1) : 0;
      var gr = (on && P.gs > 0) ? AMP * (P.gs / 100) : 0;
      var xg = (1 - P.gp / 100) * W;
      for (var i = 0; i < NG; i++) {
        var x = i / (NG - 1) * W, c = 0;
        if (nat) c += nat * Math.exp(-(W - x) / LAM);
        if (gr) c += gr * Math.exp(-Math.abs(x - xg) / LAM);
        S.D[i] += c * dt;
      }
      S.t += dt;
      S.started = true;
      if (S.t >= TEND) { S.t = TEND; S.done = true; }
    }
    function idOf(d) { return d >= 100 ? 4 : d >= 40 ? 3 : d >= 10 ? 2 : 0; }
    function digits() {
      if (S.pd < 14) return [];
      var out = [], cur = 0, a = 0, i;
      for (i = 0; i < NG; i++) {
        var k = idOf(S.D[i]);
        if (k !== cur) { if (cur) out.push({ id: cur, a: a, b: i - 1 }); cur = k; a = i; }
      }
      if (cur) out.push({ id: cur, a: a, b: NG - 1 });
      return out;
    }
    function segs() {
      var s = [];
      if (S.pd > 0.5) s.push('위팔');
      if (S.pd >= 6) s.push('아래팔');
      if (S.pd >= 14) s.push('손');
      return s;
    }
    function txt(s, x, y, col, al, bold, size) {
      ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + TK.fontBody;
      ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function bud(T, bx, by, bw, bh) {
      var on = fgfOn(S.t), grow = 0.42 + 0.58 * (S.pd / TEND);
      var dw = bw * grow;
      var rxE = Math.min(dw * 0.5, bh * 0.58), cxE = bx + dw - rxE, cyE = by + bh / 2;
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by); ctx.lineTo(cxE, by);
      ctx.ellipse(cxE, cyE, rxE, bh / 2, 0, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(bx, by + bh); ctx.closePath();
      ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 4.5;
      if (!on) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(cxE, cyE, rxE, bh / 2, 0, -Math.PI / 2.35, Math.PI / 2.35);
      ctx.stroke(); ctx.setLineDash([]);
      txt(on ? '정단 외배엽 능선' : '능선 없음', bx + dw + 7, by + bh * 0.5 + 4, T.figRed, 'left', true, 11);
      if (bead) {
        ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(bx + dw - 12, by + bh * 0.5, 7, 0, 6.2832); ctx.globalAlpha = 0.6; ctx.fill();
        ctx.globalAlpha = 1; ctx.stroke();
        txt('FGF 구슬', bx + dw + 7, by + bh * 0.5 + 20, T.figAmber, 'left', false, 11);
      }
      var natOn = fgfOn(S.t) && S.t < P.tz;
      ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4;
      ctx.globalAlpha = natOn ? 0.55 : 0.12;
      ctx.beginPath(); ctx.ellipse(bx + dw * 0.26, by + bh * 0.84, 15, 8, 0, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1; ctx.stroke();
      txt(natOn ? '본래 ZPA' : 'ZPA 떼어 냄', bx + dw * 0.26, by + bh + 16, natOn ? T.figBlue : T.figMuted, 'center', false, 11);
      if (P.gs > 0) {
        var yg = by + bh * (1 - P.gp / 100) * 0.92 + bh * 0.04;
        ctx.globalAlpha = 0.55; ctx.fillStyle = T.figBlue;
        ctx.beginPath(); ctx.ellipse(bx + dw * 0.26, yg, 15, 8, 0, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figBlue; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
        txt('옮겨 심은 ZPA', bx + dw * 0.26 + 20, yg + 4, T.figBlue, 'left', false, 11);
      }
      txt('앞', bx - 6, by + 10, T.figMuted, 'right', false, 11);
      txt('뒤', bx - 6, by + bh, T.figMuted, 'right', false, 11);
    }
    function draw() {
      var T = TK = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var lw = narrow ? w : w * 0.54;
      // 싹
      var bx = narrow ? 42 : 50, by = 34, bh = narrow ? 78 : 112, bw = lw - bx - (narrow ? 86 : 96);
      bud(T, bx, by, bw, bh);
      // D 곡선
      var cx0 = narrow ? 48 : 52, cy0 = by + bh + 44, cw = lw - cx0 - (narrow ? 16 : 28);
      var ch = narrow ? 104 : h - cy0 - 36;
      var DMAX = 280;
      var CX = function (x) { return cx0 + x / W * cw; };
      var CY = function (d) { return cy0 + ch - Math.min(DMAX, d) / DMAX * ch; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0, 10, 40, 100, 200].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(cx0, CY(v)); ctx.lineTo(cx0 + cw, CY(v)); ctx.stroke();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(cx0, cy0, cw, ch);
      [[100, '4'], [40, '3'], [10, '2']].forEach(function (q) {
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx0, CY(q[0])); ctx.lineTo(cx0 + cw, CY(q[0])); ctx.stroke(); ctx.setLineDash([]);
        txt(q[0] + ' nM·h', cx0 - 5, CY(q[0]) + 4, T.figMuted, 'right', false, 10);
      });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i < NG; i++) {
        var x = i / (NG - 1) * W, X2 = CX(x), Y2 = CY(S.D[i]);
        if (i === 0) ctx.moveTo(X2, Y2); else ctx.lineTo(X2, Y2);
      }
      ctx.stroke();
      txt('앞', cx0, cy0 + ch + 15, T.figMuted, 'center', false, 11);
      txt('뒤', cx0 + cw, cy0 + ch + 15, T.figMuted, 'center', false, 11);
      txt('앞뒤 자리(뒤 끝이 ZPA, 폭 800 µm) 와 누적 노출량 D (nM·h)', cx0 + cw / 2, cy0 + ch + 29, T.figMuted, 'center', false, 11);
      if (!S.started) txt('아직 기르지 않았다', cx0 + cw / 2, cy0 + ch / 2, T.figMuted, 'center', false, 12);

      // 뼈대
      var rx, ry, rw, rh;
      if (narrow) { rx = 8; ry = cy0 + ch + 50; rw = w - 16; rh = h - ry - 12; }
      else {
        rx = lw + 6; ry = 34; rw = w - rx - 16; rh = h - 60;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(lw, 24); ctx.lineTo(lw, h - 16); ctx.stroke();
      }
      txt('만들어진 뼈대', rx + rw / 2, ry - 6, T.figInk, 'center', true, 12);
      var sg = segs(), dg = digits();
      if (!S.started) { txt('기르기를 누르면 여기에 결과가 나온다', rx + rw / 2, ry + rh / 2, T.figMuted, 'center', false, 12); return finish(); }
      var ox = rx + 20, oy = ry + 20, ch2 = rh - 52, mid = oy + ch2 * 0.5;
      ctx.lineCap = 'round';
      if (sg.indexOf('위팔') >= 0) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.moveTo(ox, mid); ctx.lineTo(ox + 50, mid); ctx.stroke();
        txt('위팔', ox + 25, oy + ch2 + 14, T.figMuted, 'center', false, 11);
      }
      if (sg.indexOf('아래팔') >= 0) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(ox + 54, mid - ch2 * 0.07); ctx.lineTo(ox + 98, mid - ch2 * 0.15); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox + 54, mid + ch2 * 0.07); ctx.lineTo(ox + 98, mid + ch2 * 0.15); ctx.stroke();
        txt('아래팔', ox + 76, oy + ch2 + 14, T.figMuted, 'center', false, 11);
      }
      if (sg.indexOf('손') >= 0) {
        if (!dg.length) txt('손가락이 생기지 않았다', ox + 112, mid, T.figMuted, 'left', false, 12);
        var n = dg.length, hx = ox + 106, rr = narrow ? 9 : 11;
        for (var j = 0; j < n; j++) {
          var fy = oy + ch2 * (0.08 + 0.84 * (n === 1 ? 0.5 : j / (n - 1)));
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(hx, fy); ctx.lineTo(hx + 38, fy); ctx.stroke();
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(hx + 52, fy, rr, 0, 6.2832); ctx.fill(); ctx.stroke();
          txt(String(dg[j].id), hx + 52, fy + 4, T.figBlue, 'center', true, 12);
        }
        txt('앞', hx + 52, oy + 2, T.figMuted, 'center', false, 10);
        txt('손가락 번호', hx + 52, oy + ch2 + 14, T.figMuted, 'center', false, 11);
      } else if (S.done) {
        txt('손까지 자라지 못했다', ox + 112, mid, T.figMuted, 'left', false, 12);
      }
      ctx.lineCap = 'butt';
      if (noDorsal) txt('등쪽 외배엽 없음 — Wnt7a 가 없어 Shh 가 약하다', rx + rw / 2, ry + rh + 2, T.figRed, 'center', false, 11);
      return finish();

      function finish() {
        var dgs = digits(), str = dgs.length ? dgs.map(function (q) { return q.id; }).join('–') : (S.pd >= 14 ? '없음' : '아직 손이 없다');
        var mx = 0;
        for (var i2 = 0; i2 < NG; i2++) if (S.D[i2] > mx) mx = S.D[i2];
        rT.set(S.t.toFixed(1) + ' 시간' + (S.done ? ' (끝)' : ''));
        rF.set(fgfOn(S.t) ? (bead && S.t >= P.ta ? '구슬에서' : '능선에서') : '없음 — 자람이 멎었다');
        rS.set(segs().join(' · ') || '아직 없음');
        rD.set(str);
        rM.set(mx.toFixed(0) + ' nM·h');
      }
    }
    function fast() { while (!S.done) step(0.05); draw(); }
    function restart() { S = newRun(); draw(); }

    var SD = {};
    SD.ta = api.slider({ id: 'mj-limb-patterning-bench-ta', label: '정단 외배엽 능선을 떼는 시각', min: 0, max: 25, step: 1, value: P.ta,
      format: function (v) { return v >= 25 ? '떼지 않음' : v + ' 시간'; }, onInput: function (v) { P.ta = v; restart(); } });
    SD.tz = api.slider({ id: 'mj-limb-patterning-bench-tz', label: '본래 ZPA 를 떼는 시각', min: 0, max: 25, step: 1, value: P.tz,
      format: function (v) { return v >= 25 ? '떼지 않음' : v + ' 시간'; }, onInput: function (v) { P.tz = v; restart(); } });
    SD.gp = api.slider({ id: 'mj-limb-patterning-bench-gp', label: '옮겨 심는 자리 (뒤 0 % → 앞 100 %)', min: 0, max: 100, step: 5, value: P.gp,
      format: function (v) { return v + ' %'; }, onInput: function (v) { P.gp = v; restart(); } });
    SD.gs = api.slider({ id: 'mj-limb-patterning-bench-gs', label: '옮겨 심는 ZPA 의 세포 수', min: 0, max: 200, step: 10, value: P.gs,
      format: function (v) { return v === 0 ? '이식 없음' : v + ' %'; }, onInput: function (v) { P.gs = v; restart(); } });

    var g = api.group();
    api.button('기르기 / 멈춤', function () { if (loop.playing) loop.pause(); else if (!S.done) loop.play(); }, { primary: true, parent: g });
    api.button('처음으로', function () { loop.pause(); restart(); }, { parent: g });
    api.button('24시간 빨리 감기', function () { loop.pause(); fast(); }, { parent: g });
    bD = api.button('등쪽 외배엽 제거', function (b) {
      noDorsal = !noDorsal; b.setAttribute('aria-pressed', noDorsal ? 'true' : 'false');
      b.textContent = noDorsal ? '등쪽 외배엽 되돌리기' : '등쪽 외배엽 제거';
      restart();
    }, { toggle: true, parent: g });
    bB = api.button('FGF 구슬 놓기', function (b) {
      bead = !bead; b.setAttribute('aria-pressed', bead ? 'true' : 'false');
      b.textContent = bead ? '구슬 치우기' : 'FGF 구슬 놓기';
      restart();
    }, { toggle: true, parent: g });
    api.button('기본값으로', function () {
      noDorsal = false; bead = false;
      bD.setAttribute('aria-pressed', 'false'); bD.textContent = '등쪽 외배엽 제거';
      bB.setAttribute('aria-pressed', 'false'); bB.textContent = 'FGF 구슬 놓기';
      SD.ta.set(D0.ta); SD.tz.set(D0.tz); SD.gp.set(D0.gp); SD.gs.set(D0.gs);
    }, { parent: g });

    loop = api.loop(function (dt) {
      var n = Math.min(0.05, dt) * 6 / 0.05;
      for (var i = 0; i < n && !S.done; i++) step(0.05);
      draw();
      if (S.done) loop.pause();
    });
    api.onResize(draw); api.onTheme(draw);
    S = newRun();
    if (api.reduced) fast();
    draw();
  },
});
