/* 생화학 10: 지방산 β 산화 수지 계산기 — 바퀴마다 사슬을 두 탄소씩 줄이며 FADH2·NADH·아세틸-CoA, 이성질화 효소·2,4-다이엔오일-CoA 환원 효소(NADPH), 퍼옥시좀 첫 산화(H2O2), 홀수 사슬의 프로피오닐-CoA 를 장부에 적는다 */
Sims.register('mj-beta-oxidation-ledger', {
  title: 'β 산화 ATP 장부 계산기',
  caption: '탄소 수와 cis 이중 결합의 Δ 번호를 넣으면 β 산화를 한 바퀴씩 돌려 장부를 만든다. 홀수 자리 이중 결합은 Δ³ 에 이르렀을 때 엔오일-CoA 이성질화 효소가 고쳐 그 바퀴의 FADH₂ 가 생기지 않고(−1.5), 짝수 자리 이중 결합은 Δ⁴ 에 이르렀을 때 2,4-다이엔오일-CoA 환원 효소가 NADPH 1개를 쓴다(이 책의 관례대로 NADPH = NADH 와 같은 ATP 값, 기본 −2.5). 활성화는 ATP 2당량(−2), 아세틸-CoA 1개는 시트르산 회로에서 NADH 3 + FADH₂ 1 + GTP 1(기본 10 ATP). 홀수 사슬은 마지막에 프로피오닐-CoA 가 남아 석시닐-CoA 로 가는 데 ATP 1개를 쓰고, 석시닐-CoA → 옥살아세트산(GTP 1, FADH₂ 1, NADH 1)까지 세거나, 옥살아세트산 → PEP → 피루브산 → 아세틸-CoA → 완전 산화까지 셀 수 있다. 퍼옥시좀 단계를 켜면 C₂₂ 이상 사슬의 첫 바퀴 산화를 아실-CoA 산화 효소가 맡아 그 전자가 H₂O₂ 로 가므로 ATP 가 되지 않는다(나머지는 미토콘드리아와 같다고 가정). P/O 비는 2.5·1.5(이 책) 또는 옛 관례 3·2 로 바꿀 수 있다.',
  init: function (api) {
    var PRE = [
      ['팔미트산 16:0', 16, []], ['스테아르산 18:0', 18, []], ['올레산 18:1', 18, [9]], ['리놀레산 18:2', 18, [9, 12]],
      ['아라키돈산 20:4', 20, [5, 8, 11, 14]], ['DHA 22:6', 22, [4, 7, 10, 13, 16, 19]], ['C17:0', 17, []]];
    var st = { n: 16, d: [], po: 0, perox: false, full: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.42; }, label: 'β 산화 바퀴마다 누적되는 ATP 막대그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('합계  '), rC = api.readout('ATP/C  ');
    var box = document.createElement('div');
    box.style.cssText = 'overflow:auto;max-height:340px;margin-top:8px;border:1px solid var(--fig-line);border-radius:6px';
    api.stage.appendChild(box);
    var gP = api.group();
    var pb = PRE.map(function (p) {
      return api.button(p[0], function () { setPreset(p); }, { toggle: true, pressed: p[0] === '팔미트산 16:0', parent: gP });
    });
    var sN = api.slider({ id: 'mj-beta-oxidation-ledger-n', label: '탄소 수', min: 4, max: 26, step: 1, value: st.n,
      format: function (v) { return 'C' + v; }, onInput: function (v) { st.n = v; clean(); mark(); draw(); } });
    var gD = api.group();
    var lab = document.createElement('label'); lab.textContent = 'cis 이중 결합 Δ 번호(쉼표로) ';
    var inp = document.createElement('input'); inp.type = 'text'; inp.id = 'mj-beta-oxidation-ledger-delta'; inp.size = 18;
    inp.setAttribute('aria-label', '이중 결합 위치'); inp.style.fontFamily = 'inherit'; inp.style.fontSize = '1em';
    lab.appendChild(inp); gD.appendChild(lab);
    inp.addEventListener('input', function () { st.d = parse(inp.value); mark(); draw(); });
    var gO = api.group();
    var bPO = api.button('P/O 2.5 · 1.5', function (b) { st.po = 1 - st.po; b.textContent = st.po ? 'P/O 3 · 2 (옛 관례)' : 'P/O 2.5 · 1.5'; b.setAttribute('aria-pressed', String(!!st.po)); draw(); }, { toggle: true, pressed: false, parent: gO });
    var bPx = api.button('퍼옥시좀 첫 산화 (C₂₂ 이상)', function (b) { st.perox = !st.perox; b.setAttribute('aria-pressed', String(st.perox)); draw(); }, { toggle: true, pressed: false, parent: gO });
    var bFull = api.button('홀수 사슬: 옥살아세트산까지', function (b) { st.full = !st.full; b.textContent = st.full ? '홀수 사슬: 완전 산화' : '홀수 사슬: 옥살아세트산까지'; b.setAttribute('aria-pressed', String(st.full)); draw(); }, { toggle: true, pressed: false, parent: gO });

    function parse(s) {
      var a = (s || '').split(/[^0-9]+/).filter(Boolean).map(Number);
      var out = [];
      a.sort(function (x, y) { return x - y; }).forEach(function (k) { if (out.indexOf(k) < 0) out.push(k); });
      return out;
    }
    function clean() { st.d = st.d.filter(function (k) { return k >= 3 && k <= st.n - 1; }); }
    function setPreset(p) { st.n = p[1]; st.d = p[2].slice(); sN.set(p[1]); inp.value = p[2].join(', '); st.perox = false; bPx.setAttribute('aria-pressed', 'false'); mark(); draw(); }
    function mark() {
      var key = st.n + ':' + st.d.join(',');
      pb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(PRE[i][1] + ':' + PRE[i][2].join(',') === key)); });
    }
    // 장부 계산
    function ledger() {
      var V = st.po ? { N: 3, F: 2, A: 12 } : { N: 2.5, F: 1.5, A: 10 };
      var bad = [], d = [];
      st.d.forEach(function (k) {
        if (k < 3 || k > st.n - 1) bad.push('Δ' + k + ' 은 3 ~ ' + (st.n - 1) + ' 밖');
        else if (d.length && k - d[d.length - 1] < 2) bad.push('Δ' + d[d.length - 1] + ', Δ' + k + ' 은 이웃해 있을 수 없음');
        else d.push(k);
      });
      var rows = [], L = st.n, cyc = 0, tot = -2, cum = [-2];
      var pos = d.slice(); // 현재 카복실 끝 기준 위치
      var nIso = 0, nRed = 0, nPx = 0;
      while (L >= 4 && !(L % 2 === 1 && L < 5)) {
        cyc++;
        var r = { c: cyc, from: L, to: L - 2, F: 1, N: 1, P: 0, ac: 1, note: [] };
        var i3 = pos.indexOf(3), i4 = pos.indexOf(4);
        if (i3 >= 0) { r.F = 0; r.note.push('이성질화 효소 (cis-Δ³ → trans-Δ²)'); nIso++; pos.splice(i3, 1); }
        else if (i4 >= 0) { r.P = 1; r.note.push('2,4-다이엔오일-CoA 환원 효소 (NADPH) + 이성질화 효소'); nRed++; pos.splice(i4, 1); }
        if (st.perox && st.n >= 22 && cyc === 1 && r.F) { r.F = 0; r.px = 1; nPx++; r.note.push('퍼옥시좀 아실-CoA 산화 효소 → H₂O₂'); }
        var last = (L === 4) || (L === 5);
        if (L === 4) { r.ac = 2; r.to = 0; r.note.push('마지막 바퀴: 아세틸-CoA 2개'); }
        if (L === 5) { r.ac = 1; r.to = 3; r.prop = 1; r.note.push('마지막 바퀴: 아세틸-CoA + 프로피오닐-CoA'); }
        r.atp = r.F * V.F + r.N * V.N - r.P * V.N + r.ac * V.A;
        tot += r.atp; cum.push(tot);
        rows.push(r);
        pos = pos.map(function (k) { return k - 2; }).filter(function (k) { return k >= 3; });
        L -= 2;
        if (last) break;
      }
      var prop = null;
      if (st.n % 2 === 1) {
        var toOAA = -1 + 1 + V.F + V.N;           // 카복실화(−1 ATP), 석시닐-CoA → 석신산(GTP), → 푸마르산(FADH2), 말산 → OAA(NADH)
        var full = -1 + 1 + V.N + V.A;            // OAA → PEP(−GTP) → 피루브산(+ATP) → 아세틸-CoA(NADH) → 시트르산 회로
        prop = { oaa: toOAA, full: full, atp: toOAA + (st.full ? full : 0) };
        tot += prop.atp; cum.push(tot);
      }
      return { V: V, rows: rows, prop: prop, tot: tot, cum: cum, bad: bad, nIso: nIso, nRed: nRed, nPx: nPx, d: d };
    }
    function f(x) { return (Math.round(x * 10) / 10).toString(); }
    function table(R) {
      var th = 'padding:4px 8px;text-align:right;border-bottom:1px solid var(--fig-line);white-space:nowrap;color:var(--fig-ink)';
      var td = 'padding:3px 8px;text-align:right;white-space:nowrap;color:var(--fig-ink)';
      var h = '<table style="border-collapse:collapse;font-size:13px;width:100%">';
      h += '<tr><th style="' + th + '">바퀴</th><th style="' + th + '">사슬</th><th style="' + th + '">FADH₂</th><th style="' + th + '">NADH</th><th style="' + th + '">NADPH</th><th style="' + th + '">아세틸-CoA</th><th style="' + th + '">ATP</th><th style="' + th + ';text-align:left">비고</th></tr>';
      h += '<tr><td style="' + td + '">활성화</td><td style="' + td + '">C' + st.n + '</td><td style="' + td + '"></td><td style="' + td + '"></td><td style="' + td + '"></td><td style="' + td + '"></td><td style="' + td + '">−2</td><td style="' + td + ';text-align:left">ATP → AMP + 2Pᵢ</td></tr>';
      R.rows.forEach(function (r) {
        var col = r.F ? '' : ';color:var(--fig-red)';
        h += '<tr><td style="' + td + '">' + r.c + '</td><td style="' + td + '">C' + r.from + ' → ' + (r.prop ? 'C3' : (r.to ? 'C' + r.to : '—')) + '</td>' +
          '<td style="' + td + col + '">' + (r.px ? 'H₂O₂' : r.F) + '</td><td style="' + td + '">' + r.N + '</td>' +
          '<td style="' + td + (r.P ? ';color:var(--fig-red)' : '') + '">' + (r.P ? '−1' : '') + '</td><td style="' + td + '">' + r.ac + '</td>' +
          '<td style="' + td + '">' + f(r.atp) + '</td><td style="' + td + ';text-align:left;color:var(--fig-muted)">' + r.note.join(' · ') + '</td></tr>';
      });
      if (R.prop) {
        h += '<tr><td style="' + td + '">C₃</td><td style="' + td + '">프로피오닐-CoA</td><td style="' + td + '" colspan="4"></td><td style="' + td + '">' + f(R.prop.oaa) + '</td><td style="' + td + ';text-align:left;color:var(--fig-muted)">카복실화 ATP −1 → 석시닐-CoA → 옥살아세트산 (GTP, FADH₂, NADH)</td></tr>';
        if (st.full) h += '<tr><td style="' + td + '"></td><td style="' + td + '">옥살아세트산</td><td style="' + td + '" colspan="4"></td><td style="' + td + '">' + f(R.prop.full) + '</td><td style="' + td + ';text-align:left;color:var(--fig-muted)">→ PEP(−GTP) → 피루브산(+ATP) → 아세틸-CoA(NADH) → 시트르산 회로</td></tr>';
      }
      h += '<tr><td style="' + td + ';font-weight:700" colspan="6">합계</td><td style="' + td + ';font-weight:700">' + f(R.tot) + '</td><td style="' + td + '"></td></tr></table>';
      box.innerHTML = h;
    }
    function draw() {
      clean();
      var R = ledger(), T = api.tokens(), w = cv.w, h = cv.h;
      table(R);
      ctx.clearRect(0, 0, w, h);
      var L = 50, Rr = w - 14, Tp = 30, B = h - 40;
      var bars = R.cum, n = bars.length, top = Math.max(20, Math.ceil(Math.max.apply(null, bars) / 20) * 20), bot = -10;
      var Y = function (v) { return Tp + (top - v) / (top - bot) * (B - Tp); };
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      var step = top > 100 ? 20 : 10;
      for (var v = 0; v <= top; v += step) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(Rr, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(String(v), L - 5, Y(v) + 4); }
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(Rr, Y(0)); ctx.stroke();
      var bw = (Rr - L) / n;
      bars.forEach(function (v, i) {
        var x = L + i * bw + bw * 0.15, ww = bw * 0.7;
        var isProp = R.prop && i === n - 1, isAct = i === 0;
        var r = R.rows[i - 1];
        ctx.fillStyle = isAct ? T.figRed : isProp ? T.figViolet : (r && (!r.F || r.P)) ? T.figAmber : T.figBlue;
        var y0 = Y(Math.max(0, v)), y1 = Y(Math.min(0, v));
        ctx.fillRect(x, y0, ww, Math.max(1, y1 - y0));
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = (bw < 22 ? 9 : 11) + 'px ' + T.fontBody;
        ctx.fillText(isAct ? '활성' : isProp ? 'C₃' : String(i), x + ww / 2, B + 14);
      });
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(w < 560 ? '누적 ATP (바퀴마다 더함)' : '누적 ATP (바퀴마다 그 바퀴의 FADH₂·NADH 와 떨어진 아세틸-CoA 의 시트르산 회로 몫을 더함)', L, 16);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('바퀴', (L + Rr) / 2, B + 30);
      var lx = L + 6, ly = Tp + 8;
      [[T.figBlue, '보통 바퀴'], [T.figAmber, '이중 결합 처리·퍼옥시좀'], [T.figViolet, '프로피오닐-CoA']].forEach(function (e, k) {
        ctx.fillStyle = e[0]; ctx.fillRect(lx, ly + k * 16, 10, 10); ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(e[1], lx + 14, ly + 9 + k * 16);
      });
      var lab = 'C' + st.n + (R.d.length ? ':' + R.d.length + ' Δ' + R.d.join(',') : ':0');
      rT.set(lab + ' → ' + f(R.tot) + ' ATP' + (R.bad.length ? ' (무시: ' + R.bad.join('; ') + ')' : '') + (st.po ? ' [P/O 3·2]' : ''));
      rC.set(f(R.tot / st.n) + ' · 홀수 자리 보정 ' + R.nIso + ' · 짝수 자리 보정(NADPH) ' + R.nRed + (R.nPx ? ' · 퍼옥시좀 H₂O₂ ' + R.nPx : ''));
    }
    api.onResize(draw);
    setPreset(PRE[0]);
  },
});
