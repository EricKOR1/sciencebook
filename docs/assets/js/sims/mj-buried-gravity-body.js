/* 지구물리학 1 ⑨·⑩: 구·수평 원기둥·잘린 판·렌즈의 중력 이상과, 같은 곡선을 내는 다른 물체 */
Sims.register('mj-buried-gravity-body', {
  title: '묻힌 물체의 중력 이상 — 같은 곡선, 다른 땅속',
  caption: '중심 깊이를 늘리면 이상은 낮아지면서 넓어지고, 반지름과 밀도차는 높이만 바꾼다. 밀도차를 음으로 하면 봉우리가 골이 된다. 구에서 「같은 곡선: 밀도차 절반인 큰 구」나 「같은 곡선: 절반 깊이의 렌즈」를 누르면 처음 구의 곡선이 점선으로 남고, 새 물체의 곡선이 그 위에 그대로 겹친다. 중력만으로는 셋을 가를 수 없다. 그 뒤에 조절값을 움직이면 두 곡선이 어떻게 벌어지는지 보인다. ' +
    '지표는 평평하고 둘레의 밀도는 고르며, 중력계가 재는 연직 성분만 셈한다. 원기둥은 지면에 수직으로 끝없이 길고, 판은 얇다고 보아 두께의 한가운데 깊이에 모았다. 렌즈는 위에서 보면 둥글며, 질량을 중심 깊이의 한 면에 모은 것으로 보고 넓이 적분으로 셈했다(두께를 살려 셈하면 처음 값에서 가운데가 2.5 % 커진다).',
  init: function (api) {
    var ID = 'mj-buried-gravity-body', G = 6.674e-11, M = '−', XM = 1500, ZM = 1200, R3 = Math.pow(2, 1 / 3), COS = [];
    for (var jj = 0; jj < 96; jj++) COS.push(Math.cos((jj + 0.5) * Math.PI / 96));
    var KN = { s: '구', c: '수평 원기둥', p: '잘린 판', l: '얇은 렌즈' };
    function base() { return { k: 's', z: 400, R: 200, t: 100, d: 600 }; }
    var st = base(), ghost = null, mimic = false, lock = false, msg = '';
    function mass(s) { return s.k === 'c' ? Math.PI * s.R * s.R * s.d : s.k === 'p' ? s.t * s.d : 4 / 3 * Math.PI * Math.pow(s.R, 3) * s.d; }
    function thick(s, r) { return 2 * Math.pow(s.R, 3) * s.z / (3 * Math.pow(r * r + s.z * s.z, 1.5)); }   // 렌즈의 두께 = σ/Δρ, D = 렌즈 깊이(흉내 낸 구의 깊이는 그 두 배)
    function lens(s, x) {   // σ(r) 를 깐 면의 연직 인력: r = D tan α, u = cos α 로 바꾸어 넓이 적분
      var N = 120, K = 96, D = s.z, sum = 0, i, j;
      for (i = 0; i < N; i++) { var u = (i + 0.5) / N, r = D * Math.sqrt(1 - u * u) / u, a = r * r + x * x + D * D, b = 2 * x * r; for (j = 0; j < K; j++) { var q = a - b * COS[j]; sum += 1 / (q * Math.sqrt(q)); } }
      return G * mass(s) * D * sum / (N * K);
    }
    function g(s, x) {
      var z = s.z, m = mass(s), v = s.k === 's' ? G * m * z / Math.pow(x * x + z * z, 1.5) : s.k === 'c' ? 2 * G * m * z / (x * x + z * z) : s.k === 'p' ? 2 * G * m * (Math.PI / 2 + Math.atan(x / z)) : lens(s, x);
      return v * 1e5;
    }
    function half(s) { return s.k === 's' ? 0.766 * s.z : s.k === 'c' ? s.z : null; }
    function neg(s) { return String(s).replace('-', M); }
    function sup(n) { return '10' + String(n).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); }
    function sci(v) { if (Math.abs(v) < 1e-9) return '0'; var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10 + 1e-12), m = (v / Math.pow(10, e)).toFixed(2); if (Math.abs(+m) >= 10) { e++; m = (v / Math.pow(10, e)).toFixed(2); } return neg(m) + '×' + sup(e); }
    function mg(v) { var s = v.toFixed(Math.abs(v) < 0.1 ? 3 : 2); return /^-?0\.0+$/.test(s) ? '0' : (v > 0 ? '+' : '') + neg(s); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.32 : 0.84; }, label: '위는 측선을 따라 잰 중력 이상, 아래는 묻힌 물체의 단면이다. 단면의 깊이는 아래로 커진다.' });
    var ctx = cv.ctx;
    var rK = api.readout('물체 '), rZ = api.readout('중심 깊이 '), rM = api.readout('남는 질량 '), rP = api.readout('가장 큰 이상 '), rH = api.readout('반폭 '), rT = api.readout('크기 '), rD = api.readout('점선과의 가장 큰 차이 ');
    var g1 = api.group(), kb = {};
    ['s', 'c', 'p', 'l'].forEach(function (k) { kb[k] = api.button(KN[k], function () { st.k = k; mimic = false; msg = ''; fix('z'); sync(); draw(); }, { toggle: true, parent: g1 }); });
    function sl(k, id, label, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: step, value: st[k], format: f, onInput: function (v) { if (lock) return; st[k] = v; mimic = false; msg = ''; fix(k); draw(); } }); }
    var S = {
      z: sl('z', 'depth', '중심 깊이 z', 100, 1000, 5, function (v) { return v + ' m'; }), R: sl('R', 'radius', '반지름 R (구·원기둥, 렌즈는 질량이 같은 구의)', 50, 400, 1, function (v) { return v + ' m'; }),
      t: sl('t', 'thick', '판의 두께', 20, 200, 5, function (v) { return v + ' m'; }), d: sl('d', 'drho', '밀도차 Δρ', -1000, 1000, 10, function (v) { return (v > 0 ? '+' : '') + neg(v) + ' kg/m³'; })
    };
    function sync() { var keep = { z: st.z, R: st.R, t: st.t, d: st.d }; lock = true; Object.keys(S).forEach(function (k) { S[k].set(keep[k]); }); lock = false; Object.keys(keep).forEach(function (k) { st[k] = keep[k]; }); }
    function lim(s) { return s.k === 'l' ? 1.4 * s.z : 0.95 * s.z; }   // 구·원기둥은 R<z, 렌즈는 가운데 두께의 절반<z
    function fix() { if (st.k === 'p' || st.R <= lim(st)) return; st.R = Math.floor(lim(st)); msg = '물체가 땅 밖으로 나오지 않게 반지름을 ' + st.R + ' m 로 줄였다'; sync(); }
    function src() { if (ghost && (mimic || st.k !== 's')) return ghost; if (st.k !== 's') return null; return { k: 's', z: st.z, R: st.R, t: st.t, d: st.d }; }
    function swap(make) {
      var o = src(); if (!o) { msg = '먼저 「구」를 고르고 눌러라'; draw(); return; }
      var n = make(o); if (typeof n === 'string') { msg = n; draw(); return; }
      ghost = { k: 's', z: o.z, R: o.R, t: o.t, d: o.d }; n.t = o.t; st = n; mimic = true; msg = ''; sync(); draw();
    }
    api.button('같은 곡선: 밀도차 절반인 큰 구', function () { swap(function (o) { var R = o.R * R3; return R > 0.95 * o.z || R > 400 ? '반지름이 ' + Math.round(R) + ' m 가 되어 너무 크다. 반지름을 줄이고 다시 눌러라' : { k: 's', z: o.z, R: R, d: o.d / 2 }; }); });
    api.button('같은 곡선: 절반 깊이의 렌즈', function () { swap(function (o) { return o.z < 200 ? '중심 깊이를 200 m 이상으로 하고 다시 눌러라' : o.R > 0.7 * o.z ? '렌즈가 땅 밖으로 나온다. 반지름을 줄이고 다시 눌러라' : { k: 'l', z: o.z / 2, R: o.R, d: o.d }; }); });
    api.button('점선 지우기', function () { ghost = null; mimic = false; msg = ''; draw(); });
    api.button('처음 값으로', function () { st = base(); ghost = null; mimic = false; msg = ''; sync(); draw(); }, { primary: true });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, N = 150, xs = [], c = [], gh = [];
      Object.keys(kb).forEach(function (k) { kb[k].setAttribute('aria-pressed', st.k === k ? 'true' : 'false'); });
      for (i = 0; i <= N; i++) { xs.push(-XM + 2 * XM * i / N); if (st.k === 'l' && i > N / 2) c.push(c[N - i]); else c.push(g(st, xs[i])); if (ghost) gh.push(g(ghost, xs[i])); }
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, cc, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = cc; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      var gw = w - 52 - 14, sh = gw * ZM / (2 * XM), B = { x: 52, y: h - 46 - sh, w: gw, h: sh }, A = { x: 52, y: 32, w: gw, h: h - 46 - sh - 32 - 56 };
      var X = function (x) { return A.x + (x + XM) / (2 * XM) * gw; }, u = gw / (2 * XM), Z = function (z) { return B.y + z * u; };
      var all = c.concat(gh, [0]), hi = Math.max.apply(null, all), lo = Math.min.apply(null, all), sp = Math.max(hi - lo, 0.01); if (hi > 0) hi += sp * 0.16; if (lo < 0) lo -= sp * 0.16; if (hi === lo) hi = 0.01;
      var raw = (hi - lo) / 5, p10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), q = raw / p10, stp = (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p10, dg = Math.max(0, -Math.floor(Math.log(stp) / Math.LN10 + 1e-9));
      var Y = function (v) { return A.y + (hi - v) / (hi - lo) * A.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      lab('중력 이상 (mGal, 위쪽이 양)', 6, 13, 'left', null, true);
      for (i = Math.ceil(lo / stp - 1e-9); i * stp <= hi + 1e-12; i++) { ln(A.x, Y(i * stp), A.x + A.w, Y(i * stp), t.figLine, 0.6); lab(neg((i * stp).toFixed(dg)), A.x - 6, Y(i * stp), 'right', null, false, 11); }
      ln(A.x, Y(0), A.x + A.w, Y(0), t.figInk, 1.5);
      [-1500, -1000, -500, 0, 500, 1000, 1500].forEach(function (x) { ln(X(x), A.y, X(x), A.y + A.h, t.figLine, 0.5); if (!small || x % 1000 === 0) lab(neg(x), X(x), A.y + A.h + 11, 'center', null, false, 11); });
      lab('측선을 따라 잰 거리 x (m)', A.x + A.w / 2, A.y + A.h + 27, 'center');
      function curve(v, cc, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = cc; ctx.lineWidth = lw; ctx.beginPath(); v.forEach(function (y, k) { if (k) ctx.lineTo(X(xs[k]), Y(y)); else ctx.moveTo(X(xs[k]), Y(y)); }); ctx.stroke(); ctx.setLineDash([]); }
      curve(c, t.figBlue, ghost ? 5 : 3); if (ghost) curve(gh, t.figInk, 2, [7, 6]);
      var hf = half(st), top = g(st, 0);
      if (hf !== null && Math.abs(top) > 1e-9 && !ghost) {
        var y5 = Y(top / 2); ln(X(0), y5, X(hf), y5, t.figRed, 2); ln(X(hf), y5, X(hf), Y(0), t.figRed, 1.4, [4, 3]); ctx.fillStyle = t.figRed; ctx.beginPath(); ctx.arc(X(hf), y5, 4.5, 0, 6.29); ctx.fill();
        lab('반폭 ' + Math.round(hf) + ' m', Math.min(X(hf) + 9, A.x + A.w - 78), y5 + (top > 0 ? -9 : 9), 'left', t.figRed, true);
      }
      if (ghost) lab('점선: 처음 구 (깊이 ' + Math.round(ghost.z) + ', 반지름 ' + Math.round(ghost.R) + ', ' + (ghost.d > 0 ? '+' : '') + neg(ghost.d) + ')', A.x + 6, top >= 0 ? A.y + 11 : A.y + A.h - 11, 'left');
      /* 단면 */
      ctx.fillStyle = t.figSoftAmber; ctx.fillRect(B.x, B.y, B.w, B.h); lab('단면 — 깊이 (m, 아래로 커진다)', 6, B.y - 13, 'left', null, true);
      for (i = 0; i <= ZM; i += small ? 400 : 200) { ln(B.x - 4, Z(i), B.x, Z(i), t.figInk, 1); lab(String(i), B.x - 7, Z(i), 'right', null, false, 11); }
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      ctx.fillStyle = st.d >= 0 ? t.figSoftRed : t.figSoftBlue; ctx.strokeStyle = st.d >= 0 ? t.figRed : t.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      if (st.k === 's' || st.k === 'c') ctx.arc(X(0), Z(st.z), st.R * u, 0, 6.29);
      else if (st.k === 'p') ctx.rect(X(0), Z(st.z - st.t / 2), B.w, st.t * u);
      else { for (i = 0; i <= 120; i++) { var x = -XM + 25 * i; ctx.lineTo(X(x), Z(st.z - thick(st, x) / 2)); } for (i = 120; i >= 0; i--) { x = -XM + 25 * i; ctx.lineTo(X(x), Z(st.z + thick(st, x) / 2)); } ctx.closePath(); }
      ctx.fill(); ctx.stroke();
      if (ghost && !(st.k === 's' && Math.abs(st.z - ghost.z) < 1e-6 && Math.abs(st.R - ghost.R) < 1e-6)) { ctx.setLineDash([5, 4]); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(X(0), Z(ghost.z), ghost.R * u, 0, 6.29); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      ln(B.x, B.y, B.x + B.w, B.y, t.figInk, 2.4);
      ctx.fillStyle = t.figInk; ctx.beginPath(); if (st.k !== 'p') { ctx.arc(X(0), Z(st.z), 2.5, 0, 6.29); ctx.fill(); }
      if (msg) lab(msg, w / 2, h - 30, 'center', t.figRed, true, small ? 11 : 12);
      lab(st.k === 'c' ? '원기둥은 지면에 수직으로 끝없이 길다' : st.k === 'p' ? '판은 x > 0 쪽에만 있다' : st.k === 'l' ? '렌즈는 위에서 보면 둥글고, 둘레로 갈수록 얇다' : '구의 질량은 중심에 모인 것과 같다', w / 2, h - 11, 'center', t.figMuted);
      rK.set(KN[st.k]); rZ.set(Math.round(st.z) + ' m'); rM.set(sci(mass(st)) + (st.k === 'c' ? ' kg/m (길이 1 m 마다)' : st.k === 'p' ? ' kg/m² (넓이 1 m² 마다)' : ' kg'));
      rP.set(st.k === 'p' ? mg(2 * Math.PI * G * mass(st) * 1e5) + ' mGal (멀리 오른쪽)' : mg(top) + ' mGal (x = 0)');
      rH.set(hf !== null ? Math.round(hf) + ' m (' + (st.k === 's' ? '0.766z' : 'z') + ')' : st.k === 'p' ? '없음 (계단 모양)' : '표시하지 않음');
      rT.set(st.k === 'p' ? '두께 ' + st.t + ' m' : st.k === 'l' ? '가운데 두께 ' + Math.round(thick(st, 0)) + ' m' : '반지름 ' + Math.round(st.R) + ' m');
      if (ghost) { var md = 0; for (i = 0; i <= N; i++) md = Math.max(md, Math.abs(c[i] - gh[i])); rD.set(md < 0.0005 ? '0.001 mGal 미만 (겹친다)' : md.toFixed(3) + ' mGal'); } else rD.set('—');
    }
    api.onResize(draw); draw();
  }
});
