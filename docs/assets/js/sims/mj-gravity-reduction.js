/* 지구물리학 1 ⑤: 관측 중력에서 자유 공기 이상·부게 이상까지 차례로 쌓는 막대 사다리 */
Sims.register('mj-gravity-reduction', {
  title: '중력 보정 계산대 — 어느 것을 더하고 어느 것을 빼나',
  caption: '관측 중력에서 정규 중력을 뺀 값에서 출발해 보정을 하나씩 쌓는다. 표고를 올리면 자유 공기 보정(위로)과 부게 보정(아래로)이 함께 커지는데, 둘의 비는 부게 밀도가 정한다. 「부호를 뒤집어 보기」를 누르면 자유 공기 보정을 더하지 않고 빼 버렸을 때의 두 이상이 빈 막대로 나란히 선다. 표고가 클수록 터무니없이 벌어진다. ' +
    '정규 중력은 γ = 9.780327(1 + 0.0053024 sin²φ − 0.0000058 sin²2φ), 이 식이 위도 37.00°에서 주는 값(9.79906)은 예제 7 이 준 값(9.79907)보다 약 1 mGal 작다. 처음 화면은 예제 7 의 값을 그대로 쓰고, 위도를 움직이거나 단추를 누르면 식으로 셈한다. 중간값을 반올림하지 않으므로 예제의 손셈과 0.1 mGal 쯤 다를 수 있다. 부게 판은 끝없이 넓은 판(2πGρH)으로 보았다. 자유 공기 보정은 일차 항 0.3086H 만 썼으므로 표고 3 km 에서 약 0.7 mGal 의 이차 항이 빠져 있다. 옆 지형의 모양은 모식도이고, 지형 보정은 값을 직접 넣는다.',
  init: function (api) {
    var ID = 'mj-gravity-reduction', G = 6.674e-11, M = '−';
    function base() { return { g: 9.79658, p: 37, H: 820, r: 2670, tc: 2.3 }; }
    var GEX = 9.79907;   // 예제 7 이 준 정규 중력
    var st = base(), ex = true, flip = false, lock = false;
    function gam(p) { var a = p * Math.PI / 180, s = Math.sin(a), d = Math.sin(2 * a); return 9.780327 * (1 + 0.0053024 * s * s - 0.0000058 * d * d); }
    function calc(s, neg) {
      var o = { gam: ex ? GEX : gam(s.p) }; o.d = (s.g - o.gam) * 1e5; o.fa = 0.3086 * s.H; o.b = 2 * Math.PI * G * s.r * s.H * 1e5;
      o.FA = o.d + (neg ? -o.fa : o.fa); o.B = o.FA - o.b + s.tc; return o;
    }
    function num(v, plus) { var a = Math.abs(v).toFixed(1); return (a === '0.0' ? '' : v < 0 ? M : plus ? '+' : '') + a; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '왼쪽은 해수면과 관측점, 발밑의 판을 그린 단면, 오른쪽은 보정을 차례로 쌓은 막대 사다리이다. 위쪽이 양이다.' });
    var ctx = cv.ctx;
    var rG = api.readout('정규 중력 γ '), rD = api.readout('g − γ '), rF = api.readout('자유 공기 이상 '), rB = api.readout('부게 이상 '), rN = api.readout('부호를 뒤집으면 ');
    function sl(k, id, label, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: step, value: st[k], format: f, onInput: function (v) { if (lock) return; st[k] = v; if (k === 'p') setEx(false); draw(); } }); }
    function setEx(v) { ex = v; if (eb) eb.setAttribute('aria-pressed', v ? 'true' : 'false'); }
    var S = {
      g: sl('g', 'g', '관측 중력 g', 9.76, 9.84, 0.00001, function (v) { return v.toFixed(5) + ' m/s²'; }), p: sl('p', 'lat', '위도 φ', 0, 90, 0.5, function (v) { return v.toFixed(1) + '°'; }),
      H: sl('H', 'height', '표고 H', 0, 4000, 10, function (v) { return v + ' m'; }), r: sl('r', 'rho', '부게 밀도 ρ', 1800, 3000, 10, function (v) { return v + ' kg/m³'; }),
      tc: sl('tc', 'tc', '지형 보정 TC', 0, 30, 0.1, function (v) { return v.toFixed(1) + ' mGal'; })
    };
    var eb = api.button('γ 를 예제 7 의 값으로', function () { if (ex) setEx(false); else { lock = true; st.p = 37; S.p.set(37); lock = false; setEx(true); } draw(); }, { toggle: true, pressed: true });
    var fb = api.button('부호를 뒤집어 보기', function () { flip = !flip; fb.setAttribute('aria-pressed', flip ? 'true' : 'false'); draw(); }, { toggle: true });
    api.button('처음 값으로', function () { st = base(); flip = false; setEx(true); fb.setAttribute('aria-pressed', 'false'); lock = true; Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); lock = false; draw(); }, { primary: true });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, o = calc(st, false), n = calc(st, true), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      function arr(x, y1, y2, c) { var u = y2 < y1 ? -1 : 1; ln(x, y1, x, y2 - u * 6, c, 2.6); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y2); ctx.lineTo(x - 5, y2 - u * 9); ctx.lineTo(x + 5, y2 - u * 9); ctx.closePath(); ctx.fill(); }
      /* 단면 */
      var A = small ? { x: 8, y: 26, w: w - 16, h: h * 0.3 - 26 } : { x: 8, y: 30, w: w * 0.3, h: h - 76 };
      lab('단면 (위쪽이 높다)', A.x, 12, 'left', null, true);
      ctx.fillStyle = t.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      var sea = A.y + A.h * 0.76, px = A.x + A.w * 0.5, top = sea - st.H / 4000 * A.h * 0.5, amp = Math.sqrt(st.tc / 30) * A.h * 0.13;
      function ter(f) { var u = Math.abs(f - 0.5) < 0.09 ? 0 : (Math.abs(f - 0.5) - 0.09) / 0.41; return top - (f > 0.5 ? 1 : -0.75) * amp * Math.pow(Math.sin(Math.PI * u), 2); }
      ctx.fillStyle = t.figSoftAmber; ctx.beginPath(); ctx.moveTo(A.x, A.y + A.h); for (i = 0; i <= 60; i++) ctx.lineTo(A.x + A.w * i / 60, ter(i / 60)); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.closePath(); ctx.fill();
      if (sea - top > 2) { ctx.save(); ctx.beginPath(); ctx.rect(A.x, top, A.w, sea - top); ctx.clip(); for (i = -A.h; i < A.w; i += 12) ln(A.x + i, sea, A.x + i + A.h, sea - A.h, t.figLine, 0.8); ctx.restore(); }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 2.4; ctx.beginPath(); for (i = 0; i <= 60; i++) { if (i) ctx.lineTo(A.x + A.w * i / 60, ter(i / 60)); else ctx.moveTo(A.x, ter(0)); } ctx.stroke();
      ln(A.x, top, A.x + A.w, top, t.figRed, 1.4, [6, 4]); ln(A.x, sea, A.x + A.w, sea, t.figBlue, 2);
      lab('해수면 (지오이드)', A.x + 6, sea + 13, 'left', t.figBlue, true);
      ctx.fillStyle = t.figInk; ctx.beginPath(); ctx.arc(px, top, 5, 0, 6.29); ctx.fill(); lab('관측점', px, top - 14, 'center', null, true);
      if (sea - top > 16) { var hx = A.x + A.w - 16; ln(hx, top, hx, sea, t.figInk, 1.2); ln(hx - 4, top, hx + 4, top, t.figInk, 1.2); ln(hx - 4, sea, hx + 4, sea, t.figInk, 1.2); lab('H = ' + st.H + ' m', hx - 7, (top + sea) / 2, 'right'); }
      else lab('H = ' + st.H + ' m', A.x + A.w - 6, sea + 13, 'right');
      lab('빗금: 부게 보정으로 빼는 판', A.x + 6, A.y + A.h - 9, 'left', null, false, 11);
      /* 사다리 */
      var B = small ? { x: 46, y: h * 0.3 + 44, w: w - 52, h: h * 0.7 - 44 - 74 } : { x: w * 0.3 + 66, y: 34, w: w * 0.7 - 74, h: h - 34 - 74 };
      lab('mGal, 위쪽이 양', B.x - 38, B.y - 20, 'left', null, true);
      var vs = [0, o.d, o.FA, o.FA - o.b, o.B]; if (flip) vs.push(n.FA, n.FA - o.b, n.B);
      var hi = Math.max.apply(null, vs), lo = Math.min.apply(null, vs), sp = Math.max(hi - lo, 20); hi += sp * 0.13; lo -= sp * 0.13;
      var raw = (hi - lo) / 6, p10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), q = raw / p10, stp = (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p10;
      var Y = function (v) { return B.y + (hi - v) / (hi - lo) * B.h; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(B.x, B.y, B.w, B.h);
      for (i = Math.ceil(lo / stp); i * stp <= hi; i++) { ln(B.x, Y(i * stp), B.x + B.w, Y(i * stp), t.figLine, 0.6); lab(String(+(i * stp).toFixed(2)).replace('-', M), B.x - 6, Y(i * stp), 'right', null, false, 11); }
      ln(B.x, Y(0), B.x + B.w, Y(0), t.figInk, 1.6);
      var C = [['g − γ', 0, o.d, 0], ['자유 공기', o.d, o.FA, 1], ['자유 공기', 0, o.FA, 2, '이상'], ['부게', o.FA, o.FA - o.b, 1], ['지형', o.FA - o.b, o.B, 1], ['부게', 0, o.B, 2, '이상']], cw = B.w / 6, bw = cw * (flip ? 0.36 : 0.56);
      var sub = ['', '+0.3086H', '', M + '2πGρH', '+TC', ''], alt = [null, [o.d, n.FA], [0, n.FA], [n.FA, n.FA - o.b], [n.FA - o.b, n.B], [0, n.B]];
      C.forEach(function (c, k) {
        var x = B.x + cw * (k + 0.5) - (flip && k ? cw * 0.2 : 0), y1 = Y(c[1]), y2 = Y(c[2]), yt = Math.min(y1, y2), hh = Math.max(Math.abs(y2 - y1), 1.5), dv = c[2] - c[1];
        ctx.fillStyle = c[3] === 2 ? t.figSoftGreen : c[3] ? (dv >= 0 ? t.figSoftBlue : t.figSoftRed) : t.figSoftAmber; ctx.fillRect(x - bw / 2, yt, bw, hh);
        ctx.strokeStyle = c[3] === 2 ? t.figGreen : c[3] ? (dv >= 0 ? t.figBlue : t.figRed) : t.figInk; ctx.lineWidth = c[3] === 2 ? 2.4 : 1.6; ctx.strokeRect(x - bw / 2, yt, bw, hh);
        if (c[3] === 1 && hh > 14) arr(x, y1, y2, dv >= 0 ? t.figBlue : t.figRed);
        if (k < 5 && !flip) ln(x + bw / 2, y2, x + cw - bw / 2, y2, t.figMuted, 1, [3, 3]);
        var up = c[3] === 1 ? dv >= 0 : c[2] >= 0; lab(num(dv, true), x, y2 + (up ? -10 : 11), 'center', null, true, small ? 11 : 12);
        if (flip && k) {
          var a = alt[k], xx = B.x + cw * (k + 0.5) + cw * 0.22, za = Y(a[0]), zb = Y(a[1]); ctx.setLineDash([4, 3]); ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1.8; ctx.strokeRect(xx - bw / 2, Math.min(za, zb), bw, Math.max(Math.abs(zb - za), 1.5)); ctx.setLineDash([]);
          if (k === 1 && Math.abs(zb - za) > 14) arr(xx, za, zb, t.figMuted);
          if (k === 2 || k === 5) lab(num(a[1], true), xx, zb + (a[1] >= 0 ? -10 : 11), 'center', t.figMuted, true, small ? 11 : 12);
        }
        var cx = B.x + cw * (k + 0.5), yb = B.y + B.h + 14, w2 = c[3] === 1 ? '보정' : (c[4] || '');
        if (small && (k === 1 || k === 2)) ['자유', '공기', k === 1 ? '보정' : '이상'].forEach(function (s, n) { lab(s, cx, yb + 15 * n, 'center', null, k === 2, 11); });
        else { lab(c[0], cx, yb, 'center', null, c[3] === 2, small ? 11 : 12); lab(w2, cx, yb + 15, 'center', null, c[3] === 2, small ? 11 : 12); lab(small && k === 3 ? M + '판' : sub[k], cx, yb + 31, 'center', t.figMuted, false, 11); }
      });
      lab(flip ? '점선의 빈 막대: 자유 공기 보정을 빼 버린 잘못된 셈' : '화살표: 위쪽은 더함, 아래쪽은 뺌', small ? 8 : B.x, h - 10, 'left', t.figMuted);
      rG.set(o.gam.toFixed(5) + ' m/s²' + (ex ? ' (예제 7 의 값)' : ' (식)')); rD.set(num(o.d, true) + ' mGal'); rF.set(num(o.FA, true) + ' mGal'); rB.set(num(o.B, true) + ' mGal');
      rN.set(flip ? '자유 공기 ' + num(n.FA, true) + ', 부게 ' + num(n.B, true) + ' mGal' : '단추를 누르면 보인다');
    }
    api.onResize(draw); draw();
  }
});
