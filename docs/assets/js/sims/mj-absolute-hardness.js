/* 무기화학 5: 절대 굳기와 전자 이동 계산기 — χ = (I + A)/2, η = (I − A)/2, ΔN = (χA − χB)/[2(ηA + ηB)] */
Sims.register('mj-absolute-hardness', {
  title: '절대 굳기와 전자 이동 — 두 포물선의 합이 가장 낮은 곳',
  caption: '산(금속 양이온)과 염기(할로젠 원자)를 고르거나 산의 I, A를 직접 바꾸어 보자. 왼쪽 그래프는 전자 ΔN개가 염기에서 산으로 옮겨 갈 때 산의 에너지 E_A = μ_AΔN + η_AΔN²(호박색), 염기의 에너지 E_B = −μ_BΔN + η_BΔN²(파랑)과 그 합(보라)이며, 합의 극소가 ΔN = (χ_A − χ_B)/[2(η_A + η_B)], ΔE = −(χ_A − χ_B)²/[4(η_A + η_B)]이다(μ = −χ = −(I + A)/2, η = (I − A)/2). 오른쪽 막대는 선택한 산과 비교할 산 각각에서 F와 I에 대한 ΔE와 그 비 ΔE(I)/ΔE(F)이다. 무른 산일수록 무른 I를 더 강하게 선호한다. 값은 본문 ⑪의 표에서 가져왔다.',
  init: function (api) {
    var ACIDS = { 'Al³⁺': [120.0, 28.4], 'Li⁺': [75.6, 5.39], 'Mg²⁺': [80.1, 15.0], 'Na⁺': [47.3, 5.14], 'Ca²⁺': [50.9, 11.9], 'Zn²⁺': [39.7, 18.0], 'Hg²⁺': [34.2, 18.8], 'Ag⁺': [21.5, 7.58], 'Cu⁺': [20.3, 7.73] };
    var BASES = { 'F': [17.42, 3.40], 'Cl': [12.97, 3.61], 'Br': [11.81, 3.36], 'I': [10.45, 3.06] };
    var st = { acid: 'Ag⁺', I: 21.5, A: 7.58, base: 'I', cmp: 'Na⁺' };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.52; }, label: '산과 염기의 에너지–전자 이동 포물선과 합의 극소, F와 I에 대한 안정화 비교 막대' });
    var ctx = cv.ctx;
    var warn = api.el('p', 'sim-caption', '⚠ 이 계산은 전하 이동(공유) 항만 다룬다. 클로프만 식의 정전기 항(작은 굳은 이온끼리의 쿨롱 인력)은 빠져 있으므로, 굳은–굳은 짝의 안정성(예: LiF)은 이것만으로 설명되지 않는다.');
    warn.style.fontWeight = '600'; api.stage.appendChild(warn);
    function select(id, label, opts, val, onChange) {
      var lab = api.el('label'); lab.setAttribute('for', id);
      lab.appendChild(api.el('span', null, label + ' '));
      var sel = api.el('select'); sel.id = id;
      opts.forEach(function (k) { var o = api.el('option', null, k); o.value = k; if (k === val) o.selected = true; sel.appendChild(o); });
      sel.addEventListener('change', function () { onChange(sel.value); });
      lab.appendChild(sel); api.controls.appendChild(lab); return sel;
    }
    var acidKeys = Object.keys(ACIDS).concat(['직접 정한 값']);
    var selA = select('mj-absolute-hardness-acid', '산', acidKeys, st.acid, function (v) {
      if (v === '직접 정한 값') { st.acid = v; draw(); return; }
      st.acid = v; lock = true; sI.set(ACIDS[v][0]); sAa.set(ACIDS[v][1]); lock = false; draw();
    });
    select('mj-absolute-hardness-base', '염기', Object.keys(BASES), st.base, function (v) { st.base = v; draw(); });
    select('mj-absolute-hardness-cmp', '비교할 산', Object.keys(ACIDS), st.cmp, function (v) { st.cmp = v; draw(); });
    var lock = false;
    function custom() { if (!lock) { st.acid = '직접 정한 값'; selA.value = '직접 정한 값'; } }
    var sI = api.slider({ id: 'mj-absolute-hardness-i', label: '산의 I', min: 5, max: 130, step: 0.1, value: st.I, format: function (v) { return v.toFixed(1) + ' eV'; }, onInput: function (v) { st.I = Math.max(v, st.A + 0.2); custom(); draw(); } });
    var sAa = api.slider({ id: 'mj-absolute-hardness-a', label: '산의 A', min: 0, max: 40, step: 0.01, value: st.A, format: function (v) { return v.toFixed(2) + ' eV'; }, onInput: function (v) { st.A = Math.min(v, st.I - 0.2); custom(); draw(); } });
    var rC = api.readout('χ_A, η_A '), rB = api.readout('χ_B, η_B '), rN = api.readout('ΔN '), rE = api.readout('ΔE ');
    function par(I, A) { return { chi: (I + A) / 2, eta: (I - A) / 2 }; }
    function pair(a, b) { var dN = (a.chi - b.chi) / (2 * (a.eta + b.eta)); return { dN: dN, dE: -Math.pow(a.chi - b.chi, 2) / (4 * (a.eta + b.eta)) }; }
    function f2(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var a = par(st.I, st.A), bb = BASES[st.base], b = par(bb[0], bb[1]), p = pair(a, b);
      var narrow = w < 560, gw = narrow ? w : w * 0.6, gh = narrow ? h * 0.58 : h;
      // 그래프
      var L = 54, R = gw - 14, Tp = 26, B = gh - 40;
      var EA = function (n) { return -a.chi * n + a.eta * n * n; }, EB = function (n) { return b.chi * n + b.eta * n * n; };
      var xs = [], k; for (k = 0; k <= 100; k++) xs.push(k / 100);
      var all = []; xs.forEach(function (n) { all.push(EA(n), EB(n), EA(n) + EB(n)); });
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
      lo = Math.min(lo, p.dE * 1.2); var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
      var sx = function (n) { return L + n * (R - L); }, sy = function (e) { return B - (e - lo) / (hi - lo) * (B - Tp); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      var step = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4))); if ((hi - lo) / step > 8) step *= 2; if ((hi - lo) / step > 8) step *= 2.5;
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var e = Math.ceil(lo / step) * step; e <= hi; e += step) { ctx.strokeStyle = Math.abs(e) < 1e-9 ? T.figMuted : T.figLine; ctx.setLineDash(Math.abs(e) < 1e-9 ? [] : [3, 4]); ctx.beginPath(); ctx.moveTo(L, sy(e)); ctx.lineTo(R, sy(e)); ctx.stroke(); ctx.fillText(f2(e, step < 1 ? 1 : 0), L - 5, sy(e) + 4); }
      ctx.setLineDash([]); ctx.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (n) { ctx.fillText(String(n), sx(n), B + 15); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('ΔN (염기 → 산으로 옮겨 간 전자 수)', (L + R) / 2, B + 32);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('E (eV)', 0, 0); ctx.restore();
      function curve(fn, col, wd) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); xs.forEach(function (n, i) { var X = sx(n), Y = sy(fn(n)); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke(); }
      curve(EA, T.figAmber, 2.2); curve(EB, T.figBlue, 2.2); curve(function (n) { return EA(n) + EB(n); }, T.figViolet, 3);
      if (p.dN >= 0 && p.dN <= 1) {
        var X = sx(p.dN), Y = sy(p.dE);
        ctx.strokeStyle = T.figViolet; ctx.setLineDash([4, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, B); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X, Y, 5, 0, 7); ctx.fill();
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        var lab = '극소: ΔN = ' + p.dN.toFixed(3) + ', ΔE = ' + f2(p.dE, 2) + ' eV', tw = ctx.measureText(lab).width;
        var tx = Math.max(L + 4, Math.min(X + 8, R - 4 - tw));
        ctx.fillText(lab, tx, Math.min(Y + 18, B - 6));
      }
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figAmber; ctx.fillText('산 ' + st.acid.replace('직접 정한 값', '(직접)') + ': E_A', L + 6, Tp + 15);
      ctx.fillStyle = T.figBlue; ctx.fillText('염기 ' + st.base + ': E_B', L + 6, Tp + 31);
      ctx.fillStyle = T.figViolet; ctx.fillText('합 E_A + E_B', L + 6, Tp + 47);
      // 막대 패널
      var px = narrow ? 0 : gw, py = narrow ? gh : 0, pw = narrow ? w : w - gw, ph = narrow ? h - gh : h;
      var bx = px + 18, bw = pw - 36;
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('F와 I에 대한 ΔE (공유 항)', bx, py + 22);
      var rows = [[st.acid === '직접 정한 값' ? '직접 정한 산' : st.acid, a], [st.cmp, par(ACIDS[st.cmp][0], ACIDS[st.cmp][1])]];
      var F_ = par(17.42, 3.40), I_ = par(10.45, 3.06);
      var vals = rows.map(function (r) { return [pair(r[1], F_).dE, pair(r[1], I_).dE]; });
      var mx = 0; vals.forEach(function (v) { mx = Math.max(mx, -v[0], -v[1]); });
      var rowH = Math.min(80, (ph - 40) / 2);
      rows.forEach(function (r, i) {
        var y0 = py + 40 + i * rowH;
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        var ratio = vals[i][1] / vals[i][0];
        ctx.fillText(r[0] + ' (η = ' + r[1].eta.toFixed(1) + ')   I/F 비 ' + ratio.toFixed(2), bx, y0);
        [['F', vals[i][0], T.figBlue], ['I', vals[i][1], T.figAmber]].forEach(function (q, j) {
          var yy = y0 + 8 + j * 20, len = (-q[1]) / mx * (bw - 80);
          ctx.fillStyle = q[2]; ctx.fillRect(bx + 18, yy, Math.max(1, len), 14);
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.fillText(q[0], bx, yy + 11);
          ctx.fillText(f2(q[1], 2) + ' eV', bx + 24 + Math.max(1, len), yy + 11);
        });
      });
      rC.set(a.chi.toFixed(2) + ', ' + a.eta.toFixed(2) + ' eV'); rB.set(b.chi.toFixed(2) + ', ' + b.eta.toFixed(2) + ' eV');
      rN.set(p.dN.toFixed(3) + ' e'); rE.set(f2(p.dE, 3) + ' eV');
    }
    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
