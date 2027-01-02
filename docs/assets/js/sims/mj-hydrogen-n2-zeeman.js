/* 양자역학 9 수소 n = 2 의 제이만 효과: |l, mₗ, mₛ⟩ 기저 8개로 미세 구조 + μ_B B(L_z + 2S_z)/ħ 행렬을 만들어 대각화하고,
   자기장을 키우면 좋은 양자수 이름표가 |j, mⱼ⟩ 에서 |mₗ, mₛ⟩ 로 넘어가는 모습을 본다 */
(function () {
  var GAMMA_UEV = 11.33;           // γ = E₂²/2mc² (μeV)
  var K = 5.11;                    // β/γ = 5.11 · (B/1 T), β = μ_B B
  var R13 = Math.sqrt(1 / 3), R23 = Math.sqrt(2 / 3);
  // 기저 |l, mₗ, mₛ⟩
  var basis = [[0, 0, 0.5], [0, 0, -0.5], [1, 1, 0.5], [1, 1, -0.5], [1, 0, 0.5], [1, 0, -0.5], [1, -1, 0.5], [1, -1, -0.5]];
  function bi(l, ml, ms) { for (var i = 0; i < 8; i++) if (basis[i][0] === l && basis[i][1] === ml && basis[i][2] === ms) return i; }
  // |l, j, mⱼ⟩ 를 |mₗ, mₛ⟩ 로 (콘던–쇼틀리 위상)
  var jst = [
    { l: 0, j: 0.5, mj: 0.5, c: [[bi(0, 0, 0.5), 1]] },
    { l: 0, j: 0.5, mj: -0.5, c: [[bi(0, 0, -0.5), 1]] },
    { l: 1, j: 1.5, mj: 1.5, c: [[bi(1, 1, 0.5), 1]] },
    { l: 1, j: 1.5, mj: 0.5, c: [[bi(1, 0, 0.5), R23], [bi(1, 1, -0.5), R13]] },
    { l: 1, j: 1.5, mj: -0.5, c: [[bi(1, 0, -0.5), R23], [bi(1, -1, 0.5), R13]] },
    { l: 1, j: 1.5, mj: -1.5, c: [[bi(1, -1, -0.5), 1]] },
    { l: 1, j: 0.5, mj: 0.5, c: [[bi(1, 0, 0.5), -R13], [bi(1, 1, -0.5), R23]] },
    { l: 1, j: 0.5, mj: -0.5, c: [[bi(1, 0, -0.5), R13], [bi(1, -1, 0.5), -R23]] },
  ];
  function jvec(s) { var v = [0, 0, 0, 0, 0, 0, 0, 0]; s.c.forEach(function (p) { v[p[0]] = p[1]; }); return v; }
  // 8×8 행렬 (γ 단위): 미세 구조(2s₁/₂·2p₁/₂ −5γ, 2p₃/₂ −γ) + b(mₗ + 2mₛ)
  function matrix(b) {
    var M = [], i, j;
    for (i = 0; i < 8; i++) M.push([0, 0, 0, 0, 0, 0, 0, 0]);
    jst.forEach(function (s) { var e = s.j === 0.5 ? -5 : -1, v = jvec(s); for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) M[i][j] += e * v[i] * v[j]; });
    for (i = 0; i < 8; i++) M[i][i] += b * (basis[i][1] + 2 * basis[i][2]);
    return M;
  }
  // 야코비 회전으로 대칭 행렬의 고유값·고유 벡터
  function jacobi(A) {
    var n = A.length, a = A.map(function (r) { return r.slice(); }), V = [], i, j, k, it;
    for (i = 0; i < n; i++) { V.push([]); for (j = 0; j < n; j++) V[i].push(i === j ? 1 : 0); }
    for (it = 0; it < 60; it++) {
      var off = 0; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) off += a[i][j] * a[i][j];
      if (off < 1e-22) break;
      for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) {
        if (Math.abs(a[p][q]) < 1e-14) continue;
        var th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        var c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (k = 0; k < n; k++) { var akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
        for (k = 0; k < n; k++) { var apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
        for (k = 0; k < n; k++) { var vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
      }
    }
    var out = []; for (i = 0; i < n; i++) out.push({ e: a[i][i], v: V.map(function (r) { return r[i]; }) });
    out.sort(function (x, y) { return x.e - y.e; });
    return out;
  }
  // 여덟 상태(B = 0 이름으로 구별). 같은 (l, mⱼ) 덩어리 안에서만 섞이므로 덩어리별로 대각화하고, 덩어리 안에서는 높은 쪽이 j = 3/2.
  var states = [
    { key: 'p+3/2', l: 1, j: 1.5, mj: 1.5, name: '2p₃/₂, mⱼ = +3/2', strong: [1, 0.5], sf: [2, -1] },
    { key: 'p3+1/2', l: 1, j: 1.5, mj: 0.5, name: '2p₃/₂, mⱼ = +1/2', strong: [0, 0.5], sf: [1, -7 / 3] },
    { key: 'p3-1/2', l: 1, j: 1.5, mj: -0.5, name: '2p₃/₂, mⱼ = −1/2', strong: [-1, 0.5], sf: [0, -11 / 3] },
    { key: 'p-3/2', l: 1, j: 1.5, mj: -1.5, name: '2p₃/₂, mⱼ = −3/2', strong: [-1, -0.5], sf: [-2, -1] },
    { key: 's+1/2', l: 0, j: 0.5, mj: 0.5, name: '2s₁/₂, mⱼ = +1/2', strong: [0, 0.5], sf: [1, -5] },
    { key: 'p1+1/2', l: 1, j: 0.5, mj: 0.5, name: '2p₁/₂, mⱼ = +1/2', strong: [1, -0.5], sf: [0, -11 / 3] },
    { key: 'p1-1/2', l: 1, j: 0.5, mj: -0.5, name: '2p₁/₂, mⱼ = −1/2', strong: [0, -0.5], sf: [-1, -7 / 3] },
    { key: 's-1/2', l: 0, j: 0.5, mj: -0.5, name: '2s₁/₂, mⱼ = −1/2', strong: [0, -0.5], sf: [-1, -5] },
  ];
  function gJ(l, j) { return 1 + (j * (j + 1) - l * (l + 1) + 0.75) / (2 * j * (j + 1)); }
  function solveAll(b) {
    var M = matrix(b), res = {};
    var blocks = {};
    basis.forEach(function (q, i) { var key = q[0] + ':' + (q[1] + q[2]); (blocks[key] = blocks[key] || []).push(i); });
    Object.keys(blocks).forEach(function (key) {
      var idx = blocks[key], sub = idx.map(function (i) { return idx.map(function (j) { return M[i][j]; }); });
      var ev = jacobi(sub);
      var l = +key.split(':')[0], mj = +key.split(':')[1];
      ev.forEach(function (r, n) {
        var full = [0, 0, 0, 0, 0, 0, 0, 0]; idx.forEach(function (i, a) { full[i] = r.v[a]; });
        var j = (ev.length === 2 && n === 0) ? 0.5 : (l === 0 ? 0.5 : 1.5);
        states.forEach(function (s) { if (s.l === l && s.mj === mj && s.j === j) res[s.key] = { e: r.e, v: full }; });
      });
    });
    return { M: M, res: res };
  }

  var def = {
    title: '수소 n = 2 의 제이만 효과 — 약한 장에서 파셴–바크까지, 8×8 행렬 대각화',
    caption: '자기장 B 를 키우면 위 그래프의 세로선이 움직이고, 아래 막대가 고른 준위의 고유 벡터를 두 기저로 나눠 보여 준다. 약한 장에서는 |j, mⱼ⟩ 막대 하나가 꽉 차고(좋은 상태), 미세 구조 간격과 제이만 크기가 같아지는 1 T 근처에서 둘로 나뉘며, 센 장에서는 |mₗ, mₛ⟩ 막대 하나가 꽉 찬다 — 좋은 양자수 이름표가 끊김 없이 넘어간다. 같은 mⱼ 의 두 2p 준위는 서로 피해 가고, mⱼ 가 다른 준위는 엇갈린다. 행렬은 |l, mₗ, mₛ⟩ 기저 8개에서 미세 구조(2s₁/₂·2p₁/₂ 는 −5γ, 2p₃/₂ 는 −γ, 클렙슈–고르단 계수로 옮김)와 μ_B B(L_z + 2S_z)/ħ 를 더한 것이고, 같은 (l, mⱼ) 덩어리(가장 큰 것이 2×2)로 나누어 대각화한다. γ = 1.13×10⁻⁵ eV, β = μ_B B = 5.11γ·(B/1 T). \'약한 장 근사 겹치기\'는 랑데 g 인자로 쓴 E_fs + g_J μ_B B mⱼ, \'강한 장 근사 겹치기\'는 μ_B B(mₗ + 2mₛ) + 미세 구조 1차를 점선으로 그린다. 램 이동과 초미세 구조는 넣지 않았다.',
    init: function (api) {
      var st = { s: 0.2, log: false, sel: 1, weak: false, strong: false };
      function Bof(s) { return st.log ? Math.pow(10, -2 + s * Math.log10(500)) : 5 * s; }
      function sOf(B) { return st.log ? (Math.log10(Math.max(B, 0.01)) + 2) / Math.log10(500) : B / 5; }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.64; }, label: '자기장에 따른 n = 2 준위와 고른 준위의 고유 벡터 성분' });
      var ctx = cv.ctx;
      var rB = api.readout('β/γ'), rE = api.readout('고른 준위 E − E₂'), rJ = api.readout('|j, mⱼ⟩ 순도'), rM = api.readout('|mₗ, mₛ⟩ 순도');
      var sB = api.slider({ id: 'mj-hydrogen-n2-zeeman-b', label: '자기장 B', min: 0, max: 1, step: 0.002, value: st.s,
        format: function (v) { var B = Bof(v); return (B < 0.1 ? B.toFixed(3) : B.toFixed(2)) + ' T'; }, onInput: function (v) { st.s = v; draw(); } });
      var sS = api.slider({ id: 'mj-hydrogen-n2-zeeman-sel', label: '고른 준위(B = 0 이름)', min: 0, max: 7, step: 1, value: st.sel,
        format: function (v) { return states[v].name; }, onInput: function (v) { st.sel = v; draw(); } });
      var g = api.group();
      var bLog = api.button('B 로그 눈금', function () { var B = Bof(st.s); st.log = !st.log; bLog.setAttribute('aria-pressed', st.log ? 'true' : 'false'); sB.set(sOf(B)); }, { toggle: true, parent: g });
      var bW = api.button('약한 장 근사 겹치기', function () { st.weak = !st.weak; bW.setAttribute('aria-pressed', st.weak ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
      var bS = api.button('강한 장 근사 겹치기', function () { st.strong = !st.strong; bS.setAttribute('aria-pressed', st.strong ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
      var g2 = api.group();
      api.button('0.1 T (예제 11)', function () { sB.set(sOf(0.1)); }, { parent: g2 });
      api.button('1 T (예제 12)', function () { sB.set(sOf(1)); }, { parent: g2 });
      api.button('5 T', function () { sB.set(sOf(5)); }, { parent: g2 });

      function colOf(T, mj) { return mj === 1.5 ? T.figRed : mj === 0.5 ? T.figAmber : mj === -0.5 ? T.figTeal : T.figBlue; }
      function weakE(s, b) { return (s.j === 0.5 ? -5 : -1) + gJ(s.l, s.j) * s.mj * b; }
      function strongE(s, b) { return s.sf[0] * b + s.sf[1]; }
      function fr(x) { return x === 1.5 ? '+3/2' : x === 0.5 ? '+1/2' : x === -0.5 ? '−1/2' : x === -1.5 ? '−3/2' : x === 1 ? '1' : x === -1 ? '−1' : '0'; }
      function sg(v, d) { return (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d); }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var B = Bof(st.s), b = K * B, cur = solveAll(b), S = states[st.sel], me = cur.res[S.key];
        rB.set((b).toFixed(2));
        rE.set(sg(me.e, 2) + 'γ = ' + sg(me.e * GAMMA_UEV, 1) + ' μeV');
        // 성분
        var jc = jst.filter(function (q) { return q.l === S.l && q.mj === S.mj; }).map(function (q) { var v = jvec(q), d = 0; for (var i = 0; i < 8; i++) d += v[i] * me.v[i]; return { lab: '|' + (q.j === 1.5 ? '3/2' : '1/2') + ', ' + fr(q.mj) + '⟩', p: d * d }; });
        var mc = []; basis.forEach(function (q, i) { if (q[0] === S.l && q[1] + q[2] === S.mj) mc.push({ lab: '|' + fr(q[1]) + ', ' + (q[2] > 0 ? '↑' : '↓') + '⟩', p: me.v[i] * me.v[i] }); });
        var pj = Math.max.apply(null, jc.map(function (q) { return q.p; })), pm = Math.max.apply(null, mc.map(function (q) { return q.p; }));
        rJ.set((pj * 100).toFixed(1) + ' %'); rM.set((pm * 100).toFixed(1) + ' %');
        // 위 그래프
        var P = narrow ? { x: 44, y: 22, w: w - 56, h: h * 0.58 } : { x: 50, y: 22, w: w - 70, h: h * 0.62 };
        var Bmin = st.log ? 0.01 : 0, Bmax = 5;
        var XB = function (BB) { return P.x + (st.log ? (Math.log10(BB) + 2) / Math.log10(500) : BB / 5) * P.w; };
        var ylo = -55, yhi = 52;
        var YE = function (E) { return P.y + P.h - (E - ylo) / (yhi - ylo) * P.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        [-40, -20, 0, 20, 40].forEach(function (t) { ctx.fillText(String(t).replace('-', '−'), P.x - 4, YE(t) + 4); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(P.x, YE(t)); ctx.lineTo(P.x + P.w, YE(t)); ctx.stroke(); });
        ctx.textAlign = 'center';
        (st.log ? [0.01, 0.1, 1, 5] : [0, 1, 2, 3, 4, 5]).forEach(function (t) { ctx.fillText(String(t), XB(t), P.y + P.h + 14); });
        ctx.fillStyle = T.figInk; ctx.fillText('B (T)' + (st.log ? ', 로그 눈금' : ''), P.x + P.w / 2, P.y + P.h + 28);
        ctx.textAlign = 'left'; ctx.fillText('(E − E₂)/γ', P.x, P.y - 7);
        ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
        var NS = 220, pts = [];
        for (var i = 0; i <= NS; i++) { var t = i / NS, BB = st.log ? Math.pow(10, -2 + t * Math.log10(500)) : 5 * t; pts.push([BB, solveAll(K * BB).res]); }
        states.forEach(function (s, n) {
          ctx.strokeStyle = colOf(T, s.mj); ctx.lineWidth = n === st.sel ? 3.4 : 1.6; ctx.setLineDash(s.l === 0 ? [7, 4] : []);
          ctx.beginPath(); pts.forEach(function (p, k) { var y = YE(p[1][s.key].e); if (k) ctx.lineTo(XB(p[0]), y); else ctx.moveTo(XB(p[0]), y); }); ctx.stroke();
          [[st.weak, weakE], [st.strong, strongE]].forEach(function (o, oi) {
            if (!o[0]) return;
            ctx.setLineDash(oi ? [2, 3] : [1, 4]); ctx.lineWidth = 1.3; ctx.strokeStyle = oi ? T.figInk : T.figViolet; ctx.beginPath();
            pts.forEach(function (p, k) { var y = YE(o[1](s, K * p[0])); if (k) ctx.lineTo(XB(p[0]), y); else ctx.moveTo(XB(p[0]), y); }); ctx.stroke();
          });
        });
        ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        var Bfs = 4 / K; ctx.beginPath(); ctx.moveTo(XB(Bfs), P.y); ctx.lineTo(XB(Bfs), P.y + P.h); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(XB(Math.max(B, Bmin)), P.y); ctx.lineTo(XB(Math.max(B, Bmin)), P.y + P.h); ctx.stroke();
        ctx.fillStyle = colOf(T, S.mj); ctx.beginPath(); ctx.arc(XB(Math.max(B, Bmin)), YE(me.e), 5, 0, 7); ctx.fill();
        ctx.restore();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('β = 4γ', XB(Bfs) + 3, P.y + 12);
        // 색 설명
        var ly = P.y + P.h - 8, lx = P.x + 6;
        [['mⱼ +3/2', T.figRed], ['+1/2', T.figAmber], ['−1/2', T.figTeal], ['−3/2', T.figBlue]].forEach(function (q, k) { ctx.fillStyle = q[1]; ctx.fillText(q[0], lx + (k ? 22 + k * 36 : 0), ly); });
        ctx.fillStyle = T.figMuted; ctx.fillText('파선 2s', lx + 170, ly);
        if (st.weak || st.strong) { ctx.textAlign = 'right'; ctx.fillText((st.weak ? '보라 점선: 약한 장 근사  ' : '') + (st.strong ? '검은 점선: 강한 장 근사' : ''), P.x + P.w - 4, narrow ? ly - 14 : ly); }
        // 아래 막대
        var Q = { x: P.x, y: P.y + P.h + 44, w: P.w, h: h - (P.y + P.h + 44) - 8 };
        var half = Q.w / 2 - 10;
        ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText('고른 준위: ' + S.name, Q.x, Q.y);
        [[jc, '|j, mⱼ⟩ 성분 (약한 장의 이름표)', 0, T.figViolet], [mc, '|mₗ, mₛ⟩ 성분 (센 장의 이름표)', half + 20, T.figTeal]].forEach(function (grp) {
          var x0 = Q.x + grp[2], y0 = Q.y + 18, bh = Math.min(20, (Q.h - 30) / 2 - 6);
          ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText(grp[1], x0, y0);
          grp[0].forEach(function (q, k) {
            var yy = y0 + 8 + k * (bh + 8), lw = 62, bw = half - lw - 44;
            ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(q.lab, x0, yy + bh * 0.72);
            ctx.strokeStyle = T.figLine; ctx.strokeRect(x0 + lw, yy, bw, bh);
            ctx.fillStyle = grp[3]; ctx.fillRect(x0 + lw, yy, bw * q.p, bh);
            ctx.fillStyle = T.figInk; ctx.fillText((q.p * 100).toFixed(0) + ' %', x0 + lw + bw + 4, yy + bh * 0.72);
          });
        });
      }
      api.onResize(draw);
      draw();
    },
  };
  def._calc = { solveAll: solveAll, matrix: matrix, states: states, K: K };
  Sims.register('mj-hydrogen-n2-zeeman', def);
})();
