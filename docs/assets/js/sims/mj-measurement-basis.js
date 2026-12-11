/* 양자역학 3 측정 가설: 편광 상태 켓을 정하고 측정 기저(HV·DA·RL·임의 각 θ)를 골라 보른 확률, 한 번 측정의 무너짐, 1000번 측정의 히스토그램, 세 편광자 실험을 본다 */
Sims.register('mj-measurement-basis', {
  title: '상태 켓, 측정 기저, 무너짐 — 편광 광자 측정 실험실',
  caption: '편광각 α와 상대 위상 χ로 상태 |ψ⟩ = cos α|H⟩ + e^{iχ} sin α|V⟩ 를 정하고 측정 기저를 고른 뒤 \'한 번 측정\'을 눌러 보자. 결과는 보른 확률 |⟨a_n|ψ⟩|² 에 따라 무작위로 나오고, 상태는 그 기저 켓으로 바뀐다(왼쪽 그림이 바뀐다). 그다음 기저를 바꿔 다시 재면 처음 상태와 다른 분포가 나온다. \'1000번 측정\'은 같은 상태로 준비한 1000개 계를 재서 막대(이론 확률) 옆에 빈도를 쌓는다. \'세 편광자 1000개\'는 |H⟩ 광자 1000개를 45° 편광자와 90° 편광자에 차례로 보내 끝까지 통과한 비율을 센다. 왼쪽 그림은 전기장 끝이 그리는 자취(빛이 보는 사람 쪽으로 다가올 때, 시간 인자 e^{−iωt})이다. 이상적인 편광자와 검출기를 가정했다.',
  init: function (api) {
    var D2R = Math.PI / 180;
    // 복소수 [re, im]
    function cm(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function cj(a) { return [a[0], -a[1]]; }
    function ab2(a) { return a[0] * a[0] + a[1] * a[1]; }
    function ex(t) { return [Math.cos(t), Math.sin(t)]; }
    var st = { al: 30, chi: 0, basis: 'HV', th: 30, psi: null, counts: null, total: 0, last: -1, chain: null, anim: null, log: [] };
    function ketFrom(al, chi) { return [[Math.cos(al * D2R), 0], cm([Math.sin(al * D2R), 0], ex(chi * D2R))]; }
    function bases() {
      var s = Math.SQRT1_2, t = st.th * D2R;
      return {
        HV: { names: ['H', 'V'], k: [[[1, 0], [0, 0]], [[0, 0], [1, 0]]], ang: [0, 90] },
        DA: { names: ['D', 'A'], k: [[[s, 0], [s, 0]], [[s, 0], [-s, 0]]], ang: [45, -45] },
        RL: { names: ['R', 'L'], k: [[[s, 0], [0, s]], [[s, 0], [0, -s]]], ang: null },
        TH: { names: ['θ', 'θ+90°'], k: [[[Math.cos(t), 0], [Math.sin(t), 0]], [[-Math.sin(t), 0], [Math.cos(t), 0]]], ang: [st.th, st.th + 90] },
      };
    }
    function amp(b, psi) { // ⟨b|ψ⟩
      var r = cm(cj(b[0]), psi[0]), q = cm(cj(b[1]), psi[1]);
      return [r[0] + q[0], r[1] + q[1]];
    }
    function probs(psi) { var B = bases()[st.basis]; return [ab2(amp(B.k[0], psi)), ab2(amp(B.k[1], psi))]; }
    // 켓 → (α, χ): 전체 위상을 떼어 cos α ≥ 0 실수로
    function toAngles(k) {
      var a0 = Math.sqrt(ab2(k[0])), a1 = Math.sqrt(ab2(k[1]));
      var al = Math.atan2(a1, a0) / D2R;
      var chi = a1 < 1e-9 || a0 < 1e-9 ? 0 : (Math.atan2(k[1][1], k[1][0]) - Math.atan2(k[0][1], k[0][0])) / D2R;
      if (a0 < 1e-9) chi = 0;
      chi = ((chi % 360) + 360) % 360;
      return [al, chi];
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.5; }, label: '편광 상태와 측정 확률' });
    var ctx = cv.ctx;
    var rS = api.readout('상태 성분 (H, V)');
    var rP = api.readout('보른 확률');
    var rN = api.readout('측정');

    var sA = api.slider({ id: 'mj-measurement-basis-al', label: '편광각 α', min: 0, max: 180, step: 1, value: st.al,
      format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.al = v; setState(); } });
    var sC = api.slider({ id: 'mj-measurement-basis-chi', label: '상대 위상 χ', min: 0, max: 360, step: 1, value: st.chi,
      format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.chi = v; setState(); } });
    var g = api.group();
    var keys = ['HV', 'DA', 'RL', 'TH'], labels = ['HV 기저', 'DA 기저', 'RL 기저', '각 θ 기저'];
    var bb = keys.map(function (k, i) {
      return api.button(labels[i], function () { st.basis = k; resetCounts(); sync(); draw(); }, { toggle: true, pressed: k === st.basis, parent: g });
    });
    var sT = api.slider({ id: 'mj-measurement-basis-th', label: '기저 각 θ', min: 0, max: 180, step: 1, value: st.th,
      format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.th = v; if (st.basis === 'TH') { resetCounts(); draw(); } } });
    var g2 = api.group();
    api.button('한 번 측정', measureOnce, { primary: true, parent: g2 });
    api.button('1000번 측정', measureMany, { parent: g2 });
    api.button('세 편광자 1000개', threePol, { parent: g2 });
    api.button('|H⟩ 준비', function () { sA.set(0); sC.set(0); st.log = []; }, { parent: g2 });

    function sync() { bb.forEach(function (b, i) { b.setAttribute('aria-pressed', keys[i] === st.basis ? 'true' : 'false'); }); }
    function resetCounts() { st.counts = null; st.total = 0; st.chain = null; }
    function setState() { st.psi = ketFrom(st.al, st.chi); st.last = -1; resetCounts(); draw(); }

    function pick(p) { return Math.random() < p[0] ? 0 : 1; }
    function measureOnce() {
      var p = probs(st.psi), r = pick(p), B = bases()[st.basis];
      var target = B.k[r];
      st.log.push((st.basis === 'TH' ? 'θ' + st.th + '°: ' : '') + '|' + B.names[r] + '⟩');
      if (st.log.length > 5) st.log.shift();
      var from = st.psi;
      // 전체 위상 맞추기: target 에 ⟨target|from⟩ 의 위상을 곱해 from 쪽으로
      var o = amp(target, from), n = Math.sqrt(ab2(o)) || 1, ph = [o[0] / n, o[1] / n];
      var to = [cm(target[0], ph), cm(target[1], ph)];
      var ang = toAngles(target);
      var after = function () {
        st.anim = null;
        st.al = ang[0]; st.chi = ang[1];
        sA.input.value = Math.round(ang[0]); sC.input.value = Math.round(ang[1]);
        sA.input.dispatchEvent(new Event('input')); sC.input.dispatchEvent(new Event('input'));
        st.psi = target; st.last = r; resetCounts(); draw();
      };
      if (api.reduced) { after(); return; }
      st.anim = { from: from, to: to, t: 0, r: r, done: after };
      loop.play();
    }
    function measureMany() {
      var p = probs(st.psi), c = [0, 0];
      for (var i = 0; i < 1000; i++) c[pick(p)]++;
      st.counts = c; st.total = 1000; st.chain = null; draw();
    }
    function threePol() {
      sA.set(0); sC.set(0);
      var c = [0, 0, 0]; // 통과, 45°에서 흡수, 90°에서 흡수
      for (var i = 0; i < 1000; i++) {
        if (Math.random() >= 0.5) { c[1]++; continue; }      // |⟨D|H⟩|² = 1/2
        if (Math.random() < 0.5) c[0]++; else c[2]++;         // |⟨V|D⟩|² = 1/2
      }
      st.chain = c; st.counts = null; draw();
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0) || !st.anim) { loop.pause(); return; }
      st.anim.t += dt / 0.6;
      if (st.anim.t >= 1) { st.anim.done(); loop.pause(); return; }
      draw();
    });
    loop.pause();

    function curPsi() {
      if (!st.anim) return st.psi;
      var s = st.anim.t, s2 = s * s * (3 - 2 * s), a = st.anim.from, b = st.anim.to;
      var v = [[a[0][0] * (1 - s2) + b[0][0] * s2, a[0][1] * (1 - s2) + b[0][1] * s2], [a[1][0] * (1 - s2) + b[1][0] * s2, a[1][1] * (1 - s2) + b[1][1] * s2]];
      var n = Math.sqrt(ab2(v[0]) + ab2(v[1])) || 1;
      return [[v[0][0] / n, v[0][1] / n], [v[1][0] / n, v[1][1] / n]];
    }
    function fmtC(c) {
      var m = Math.sqrt(ab2(c)); if (m < 5e-4) return '0';
      var ph = Math.atan2(c[1], c[0]) / D2R; if (Math.abs(ph) < 0.5) return m.toFixed(3);
      return m.toFixed(3) + '∠' + ph.toFixed(0).replace('-', '−') + '°';
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var psi = curPsi(), B = bases()[st.basis];
      // 왼쪽(또는 위): 편광 자취
      var L = narrow ? { x: 0, y: 0, w: w, h: h * 0.5 } : { x: 0, y: 0, w: w * 0.42, h: h };
      var cx = L.x + L.w / 2, cy = L.y + L.h / 2 + 8, R = Math.min(L.w, L.h) * 0.36;
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('상태 |ψ⟩ 의 전기장 자취', L.x + 8, L.y + 18);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - R - 14, cy); ctx.lineTo(cx + R + 14, cy); ctx.moveTo(cx, cy - R - 14); ctx.lineTo(cx, cy + R + 14); ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('H', cx + R + 4, cy - 6); ctx.fillText('V', cx + 6, cy - R - 4);
      // 측정 기저 축(선형 기저)
      if (B.ang) {
        B.ang.forEach(function (a, i) {
          var u = Math.cos(a * D2R), v = Math.sin(a * D2R);
          ctx.strokeStyle = i === 0 ? T.figTeal : T.figAmber; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(cx - u * (R + 10), cy + v * (R + 10)); ctx.lineTo(cx + u * (R + 10), cy - v * (R + 10)); ctx.stroke();
          ctx.setLineDash([]); ctx.fillStyle = ctx.strokeStyle; ctx.font = '600 12px ' + T.fontBody;
          ctx.fillText('|' + B.names[i] + '⟩', cx + u * (R + 12) + 2, cy - v * (R + 12) + (v < 0 ? 12 : -2));
        });
      }
      // 자취
      var mH = Math.sqrt(ab2(psi[0])), pH = Math.atan2(psi[0][1], psi[0][0]);
      var mV = Math.sqrt(ab2(psi[1])), pV = Math.atan2(psi[1][1], psi[1][0]);
      function E(t) { return [mH * Math.cos(pH - t), mV * Math.cos(pV - t)]; }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var e = E(i / 120 * 2 * Math.PI); var X = cx + e[0] * R, Y = cy - e[1] * R; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke();
      // 회전 방향 화살촉
      var e1 = E(0.9), e2 = E(1.05), lin = Math.abs(Math.sin(pV - pH)) < 0.02 || mH < 0.02 || mV < 0.02;
      if (!lin) {
        var x1 = cx + e1[0] * R, y1 = cy - e1[1] * R, x2 = cx + e2[0] * R, y2 = cy - e2[1] * R, an = Math.atan2(y2 - y1, x2 - x1);
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.moveTo(x2 + 9 * Math.cos(an), y2 + 9 * Math.sin(an));
        ctx.lineTo(x2 + 7 * Math.cos(an + 2.4), y2 + 7 * Math.sin(an + 2.4)); ctx.lineTo(x2 + 7 * Math.cos(an - 2.4), y2 + 7 * Math.sin(an - 2.4)); ctx.fill();
      } else {
        ctx.fillStyle = T.figRed; [0, Math.PI].forEach(function (t) { var e = E(t); ctx.beginPath(); ctx.arc(cx + e[0] * R, cy - e[1] * R, 3.5, 0, 7); ctx.fill(); });
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(lin ? '선형 편광' : (Math.sin(pV - pH) > 0 ? '반시계 방향으로 돈다' : '시계 방향으로 돈다'), cx, L.y + L.h - 6);
      if (st.anim) { ctx.fillStyle = T.figAccent; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('무너지는 중 → |' + B.names[st.anim.r] + '⟩', cx, L.y + 38); }
      else if (st.last >= 0) { ctx.fillStyle = T.figAccent; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('측정 결과 |' + B.names[st.last] + '⟩ — 상태가 이 켓이 됨', cx, L.y + 38); }

      // 오른쪽(또는 아래): 막대
      var Rg = narrow ? { x: 10, y: h * 0.5 + 10, w: w - 20, h: h * 0.5 - 20 } : { x: w * 0.45, y: 10, w: w * 0.53, h: h - 20 };
      var base = Rg.y + Rg.h - 34, top = Rg.y + 36, H = base - top;
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Rg.x, base); ctx.lineTo(Rg.x + Rg.w, base); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (v) { var y = base - v * H; ctx.fillText(v.toFixed(1), Rg.x + 26, y + 4); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(Rg.x + 30, y); ctx.lineTo(Rg.x + Rg.w, y); ctx.stroke(); ctx.setLineDash([]); });
      var x0 = Rg.x + 40, W = Rg.w - 44;
      if (st.chain) {
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText('|H⟩ 광자 1000개 → 45° 편광자 → 90° 편광자', Rg.x, Rg.y + 16);
        var nm = ['끝까지 통과', '45°에서 흡수', '90°에서 흡수'], th = [0.25, 0.5, 0.25], cols = [T.figGreen, T.figMuted, T.figMuted];
        for (var k = 0; k < 3; k++) {
          var bx = x0 + W * (k + 0.5) / 3, bw = Math.min(46, W / 8);
          ctx.fillStyle = cols[k]; ctx.globalAlpha = 0.85; ctx.fillRect(bx - bw / 2, base - st.chain[k] / 1000 * H, bw, st.chain[k] / 1000 * H); ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figInk; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(bx - bw, base - th[k] * H); ctx.lineTo(bx + bw, base - th[k] * H); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
          ctx.fillText(nm[k], bx, base + 16); ctx.fillText(st.chain[k] + '개', bx, base - st.chain[k] / 1000 * H - 6);
        }
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('점선: 이론 확률', Rg.x + Rg.w - 90, Rg.y + 32);
      } else {
        var p = probs(psi);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText((st.basis === 'TH' ? 'θ = ' + st.th + '° 기저' : st.basis + ' 기저') + '의 확률 |⟨a_n|ψ⟩|²' + (st.total ? ' 와 빈도' : ''), Rg.x, Rg.y + 16);
        for (var j = 0; j < 2; j++) {
          var cxb = x0 + W * (j + 0.5) / 2, bw2 = Math.min(56, W / 7);
          ctx.fillStyle = j === 0 ? T.figTeal : T.figAmber; ctx.globalAlpha = 0.9;
          ctx.fillRect(cxb - bw2 - 3, base - p[j] * H, bw2, p[j] * H); ctx.globalAlpha = 1;
          if (st.total) {
            var f = st.counts[j] / st.total;
            ctx.fillStyle = T.figSoftViolet; ctx.fillRect(cxb + 3, base - f * H, bw2, f * H);
            ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.strokeRect(cxb + 3, base - f * H, bw2, f * H);
            ctx.fillStyle = T.figViolet; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontMono;
            ctx.fillText(st.counts[j], cxb + 3 + bw2 / 2, base - f * H - 6);
          }
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontMono;
          ctx.fillText(p[j].toFixed(3), cxb - 3 - bw2 / 2, base - p[j] * H - 6);
          ctx.font = '600 13px ' + T.fontBody; ctx.fillText('|' + B.names[j] + '⟩', cxb, base + 18);
        }
        if (st.total) { ctx.fillStyle = T.figViolet; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('보라: 1000번 측정 빈도', Rg.x + Rg.w, Rg.y + 32); }
      }
      if (st.log.length) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody; ctx.fillText('최근 결과: ' + st.log.join(' → '), Rg.x, Rg.y + Rg.h - 2); }
      rS.set(fmtC(psi[0]) + ', ' + fmtC(psi[1]));
      var pp = probs(psi);
      rP.set(st.chain ? '1/2 × 1/2' : 'P(' + B.names[0] + ') = ' + pp[0].toFixed(3) + ', P(' + B.names[1] + ') = ' + pp[1].toFixed(3));
      rN.set(st.chain ? '끝까지 통과 ' + st.chain[0] + ' / 1000' : st.total ? B.names[0] + ' ' + st.counts[0] + ', ' + B.names[1] + ' ' + st.counts[1] : (st.last >= 0 ? '1번 (결과 |' + B.names[st.last] + '⟩)' : '아직 없음'));
    }
    api.onResize(draw);
    st.psi = ketFrom(st.al, st.chi);
    sync(); draw();
  },
});
