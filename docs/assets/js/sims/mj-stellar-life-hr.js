/* 천문·천체물리학 5: 별의 일생 — H–R도의 자취, 속의 단면, 세 시계 */
Sims.register('mj-stellar-life-hr', {
  title: '별의 일생 — H–R도와 속, 그리고 세 시계',
  caption: '질량을 고르고 진행 막대를 밀어 보자. 왼쪽 H–R도는 왼쪽이 뜨겁고 위가 밝다. 중심핵이 수축할 때 별이 어느 쪽으로 가는지, 그때 어느 시계로 가고 있는지를 함께 본다. 막대는 단계마다 같은 길이를 주었으므로 실제 시간에 비례하지 않는다. 태양질량 1 의 자취는 본문 표의 점을 이었고 그 사이의 모양은 모식이다. 5 와 15 의 자취는 본문의 값(수명, 광도, 마지막 질량)에 맞춘 모식이며, 본문에 없는 단계의 길이는 대략의 대표값이다. 중심핵 질량도 표와 식에 없는 구간은 어림이고, 적색 거성 가지에서는 본문의 광도식을 거꾸로 풀어 얻는다(태양질량의 0.2 아래는 식의 범위를 벗어난 어림). 단면의 층 두께도 비례가 아니다. 반지름은 광도와 유효 온도에서, 세 시계는 본문의 식에서 셈한다. 핵 시계는 지금의 질량 10 % 가 수소로 탄다고 본 눈금이라 실제로 남은 시간이 아니다. 15 태양질량 별의 질량 손실은 넣지 않았다.',
  init: function (api) {
    var TSUN = 5772, YR = 3.156e7;
    function radius(L, T) { return Math.sqrt(L) * Math.pow(TSUN / T, 2); }
    function tDyn(M, R) { return 1593 * Math.sqrt(R * R * R / M); }               // 초 — 태양 √(R³/GM) = 1593 s(27분)
    function tKH(M, R, L) { return 3.14e7 * M * M / (R * L); }                    // 년 — 태양 GM²/RL = 3.14e7 년
    function tNuc(M, L) { return 1.0e10 * M / L; }                                // 년 (f = 0.1)
    function rgbCore(L) { return Math.pow(L / 2.3e5, 1 / 6); }                    // 적색 거성: L = 2.3e5 Mc^6
    // 층: [이름, 바깥 반지름(0~1), 종류]  종류: conv 대류, rad 복사, shell 연소 껍질, burn 연소 중심, core 타지 않는 중심핵
    var IN = {
      ms1: [['대류층', 1, 'conv'], ['복사층', 0.72, 'rad'], ['수소 연소', 0.28, 'burn']],
      msH: [['복사층', 1, 'rad'], ['수소 연소(대류)', 0.36, 'burnconv']],
      sg: [['대류 외피', 1, 'conv'], ['복사층', 0.68, 'rad'], ['수소 껍질', 0.36, 'shell'], ['헬륨 중심핵', 0.26, 'core']],
      rgb: [['대류 외피', 1, 'conv'], ['수소 껍질', 0.34, 'shell'], ['축퇴한 헬륨핵', 0.24, 'core']],
      gap: [['외피', 1, 'rad'], ['수소 껍질', 0.40, 'shell'], ['수축하는 헬륨핵', 0.28, 'core']],
      he: [['외피', 1, 'conv'], ['수소 껍질', 0.50, 'shell'], ['헬륨층', 0.42, 'rad'], ['헬륨 연소', 0.24, 'burnconv']],
      agb: [['대류 외피', 1, 'conv'], ['수소 껍질', 0.46, 'shell'], ['사이 층', 0.38, 'rad'], ['헬륨 껍질', 0.31, 'shell'], ['축퇴한 탄소·산소핵', 0.23, 'core']],
      pn: [['얇은 외피', 1, 'rad'], ['수소 껍질', 0.90, 'shell'], ['탄소·산소핵', 0.80, 'core']],
      wd: [['수소·헬륨의 얇은 겉', 1, 'rad'], ['탄소·산소(축퇴)', 0.93, 'core']],
      c: [['대류 외피', 1, 'conv'], ['수소 껍질', 0.56, 'shell'], ['헬륨층', 0.49, 'rad'], ['헬륨 껍질', 0.37, 'shell'], ['탄소 연소', 0.28, 'burnconv']],
      adv: [['대류 외피', 1, 'conv'], ['수소·헬륨 껍질', 0.60, 'shell'], ['탄소·산소', 0.50, 'rad'], ['산소·네온·마그네슘', 0.37, 'rad2'], ['중심 연소', 0.23, 'burnconv']],
      fe: [['대류 외피', 1, 'conv'], ['수소·헬륨 껍질', 0.60, 'shell'], ['탄소·산소', 0.51, 'rad'], ['산소·네온·마그네슘', 0.41, 'rad2'], ['규소 껍질', 0.30, 'shell'], ['철 중심핵', 0.21, 'core']],
    };
    // 단계: 이름, 걸리는 시간, 시계(0 동역학, 1 열, 2 핵, 3 바람), 속, 중심핵 이름, 길의 점 [T, L, M, Mc]
    var STARS = {
      1: [
        { n: '주계열', t: '약 100억 년', k: 2, i: 'ms1', c: '헬륨', p: [[5600, 0.70, 1, 0], [5772, 1, 1, 0.03], [5750, 1.8, 1, 0.10]] },
        { n: '준거성', t: '약 16억 년', k: 2, i: 'sg', c: '헬륨', p: [[5750, 1.8, 1, 0.10], [5400, 2.05, 1, 0.13], [4900, 2.2, 1, 0.146]] },
        { n: '적색 거성 가지', t: '약 6억 년', k: 2, i: 'rgb', c: '헬륨', rgb: true, p: [[4900, 2.2, 1, 0], [4740, 5, 1, 0], [4450, 50, 0.98, 0], [3960, 400, 0.95, 0], [3560, 1200, 0.92, 0], [3100, 2500, 0.90, 0]] },
        { n: '헬륨 섬광 뒤의 이동', t: '아주 짧다', k: 1, i: 'he', c: '헬륨', dash: true, p: [[3100, 2500, 0.9, 0.47], [3700, 1200, 0.9, 0.47], [4140, 400, 0.9, 0.47], [4470, 130, 0.9, 0.47], [4700, 50, 0.9, 0.47]] },
        { n: '중심 헬륨 연소', t: '약 1억 년', k: 2, i: 'he', c: '헬륨', p: [[4700, 50, 0.9, 0.47], [4700, 50, 0.9, 0.48]] },
        { n: '점근 거성 가지', t: '1000만 년대', k: 3, i: 'agb', c: '탄소·산소', p: [[4700, 50, 0.9, 0.48], [4590, 180, 0.88, 0.50], [4350, 600, 0.85, 0.515], [3990, 1400, 0.78, 0.53], [3300, 4000, 0.60, 0.54]] },
        { n: '행성상 성운의 중심별', t: '약 1만 년', k: 5, i: 'pn', c: '탄소·산소', p: [[3300, 4000, 0.541, 0.54], [10000, 4200, 0.541, 0.54], [40000, 4100, 0.541, 0.54], [100000, 3900, 0.541, 0.54], [130000, 900, 0.54, 0.54], [95000, 12.4, 0.54, 0.54]] },
        { n: '백색 왜성의 냉각', t: '수십억 년 넘게', k: 1, i: 'wd', c: '탄소·산소', wd: true, p: [[95000, 12.4, 0.54, 0.54], [30000, 0.1234, 0.54, 0.54], [9600, 0.00129, 0.54, 0.54]] },
      ],
      5: [
        { n: '주계열', t: '약 9400만 년', k: 2, i: 'msH', c: '헬륨', p: [[17000, 550, 5, 0], [16000, 760, 5, 0.1], [14600, 1000, 5, 0.3]] },
        { n: '중심 수소 고갈(갈고리)', t: '짧다', k: 1, i: 'gap', c: '헬륨', p: [[14600, 1000, 5, 0.3], [15400, 1180, 5, 0.34], [14000, 1230, 5, 0.39]] },
        { n: '헤르츠스프룽 간극', t: '수십만 년', k: 1, i: 'gap', c: '헬륨', p: [[14000, 1230, 5, 0.39], [9000, 1120, 5, 0.45], [6000, 850, 5, 0.5], [4900, 700, 5, 0.52]] },
        { n: '적색 거성 가지', t: '짧다', k: 1, i: 'sg', c: '헬륨', p: [[4900, 700, 5, 0.52], [4650, 850, 5, 0.55], [4250, 1550, 5, 0.6]] },
        { n: '조용한 점화와 청색 고리', t: '약 2000만 년', k: 2, i: 'he', c: '헬륨', p: [[4250, 1550, 5, 0.6], [4600, 950, 5, 0.65], [6000, 1200, 5, 0.75], [8000, 2000, 5, 0.9], [6500, 2600, 4.95, 1.0], [4500, 2500, 4.9, 1.05]] },
        { n: '점근 거성 가지', t: '100만 년대', k: 3, i: 'agb', c: '탄소·산소', p: [[4500, 2500, 4.9, 0.85], [4000, 7000, 4.8, 0.88], [3500, 16000, 4, 0.92], [3200, 24800, 1.6, 0.94]] },
        { n: '행성상 성운의 중심별', t: '1만 년보다 짧다', k: 5, i: 'pn', c: '탄소·산소', p: [[3200, 24800, 0.941, 0.94], [20000, 25000, 0.941, 0.94], [120000, 24000, 0.941, 0.94], [165000, 4000, 0.94, 0.94], [120000, 14.5, 0.94, 0.94]] },
        { n: '백색 왜성의 냉각', t: '수십억 년 넘게', k: 1, i: 'wd', c: '탄소·산소', wd: true, p: [[120000, 14.5, 0.94, 0.94], [35000, 0.1049, 0.94, 0.94], [11500, 0.00122, 0.94, 0.94]] },
      ],
      15: [
        { n: '주계열', t: '약 1100만 년', k: 2, i: 'msH', c: '헬륨', p: [[30700, 20000, 15, 0], [29000, 28000, 15, 1], [25000, 40000, 15, 2.5]] },
        { n: '간극을 지나는 중', t: '수만 년', k: 1, i: 'gap', c: '헬륨', p: [[25000, 40000, 15, 2.5], [12000, 43000, 15, 2.7], [5000, 41000, 15, 2.9], [3800, 41000, 15, 3]] },
        { n: '헬륨 연소', t: '약 200만 년', k: 2, i: 'he', c: '헬륨', p: [[3800, 41000, 15, 3], [3650, 52000, 15, 3.6], [3463, 83000, 15, 4]] },
        { n: '탄소 연소', t: '약 2000년', k: 4, i: 'c', c: '탄소·산소', p: [[3463, 83000, 15, 2.5], [3463, 83000, 15, 2.5]] },
        { n: '네온 연소', t: '약 0.7년', k: 4, i: 'adv', c: '산소·네온·마그네슘', p: [[3463, 87000, 15, 2], [3463, 87000, 15, 2]] },
        { n: '산소 연소', t: '약 2.6년', k: 4, i: 'adv', c: '산소·네온·마그네슘', p: [[3463, 87000, 15, 1.8], [3463, 87000, 15, 1.8]] },
        { n: '규소 연소', t: '약 18일', k: 4, i: 'adv', c: '규소·황', p: [[3463, 87000, 15, 1.5], [3463, 87000, 15, 1.5]] },
        { n: '철 중심핵의 붕괴', t: '몇 분의 1초', k: 0, i: 'fe', c: '철', p: [[3463, 87000, 15, 1.4], [3463, 87000, 15, 1.4]] },
      ],
    };
    var CLOCK = ['동역학의 시계', '열의 시계', '핵의 시계', '바람과 껍질 연소의 경주', '핵의 시계(중성미자가 재촉한다)', '핵의 시계(얇게 남은 외피를 껍질이 태운다)'];
    var st = { m: 1, u: 0, lines: true, acc: 0 };
    function at(m, u) {
      var S = STARS[m], k = Math.min(S.length - 1, Math.floor(u)), s = S[k], f = Math.min(1, u - k), n = s.p.length - 1;
      var q = Math.min(n - 1, Math.floor(f * n)), g = f * n - q, a = s.p[q], b = s.p[q + 1];
      var T = Math.exp(Math.log(a[0]) + g * Math.log(b[0] / a[0])), L = Math.exp(Math.log(a[1]) + g * Math.log(b[1] / a[1]));
      var M = a[2] + g * (b[2] - a[2]), Mc = s.rgb ? rgbCore(L) : a[3] + g * (b[3] - a[3]), R = radius(L, T);
      return { k: k, s: s, T: T, L: L, M: M, Mc: Mc, R: R, dyn: tDyn(M, R), kh: tKH(M, R, L), nuc: tNuc(M, L) };
    }
    function sig(v) { return v >= 100 ? String(Math.round(+v.toPrecision(2))) : String(+v.toPrecision(2)); }
    function fmtYr(y) {
      if (y >= 1e12) return sig(y / 1e12) + '조 년';
      if (y >= 1e8) return sig(y / 1e8) + '억 년';
      if (y >= 1e4) return sig(y / 1e4) + '만 년';
      return sig(y) + '년';
    }
    function fmtS(s) { return s < 90 ? sig(s) + '초' : s < 3600 ? sig(s / 60) + '분' : s < 129600 ? sig(s / 3600) + '시간' : s < 2 * YR ? sig(s / 86400) + '일' : fmtYr(s / YR); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.80; }, label: '별의 H–R도 자취, 속의 단면, 세 시간 규모' }), ctx = cv.ctx;
    var rS = api.readout('단계'), rT = api.readout('이 단계의 길이'), rL = api.readout('광도'), rR = api.readout('반지름'), rTe = api.readout('유효 온도'), rC = api.readout('중심핵'), rK = api.readout('지금 가고 있는 시계');
    var g = api.group(), ms = [1, 5, 15];
    var mb = ms.map(function (m) { return api.button(m + ' M⊙', function () { stop(); st.m = m; mb.forEach(function (b, i) { b.setAttribute('aria-pressed', ms[i] === m ? 'true' : 'false'); }); sl.set(0); }, { toggle: true, pressed: m === 1, parent: g }); });
    var sl = api.slider({ id: 'mj-stellar-life-hr-u', label: '진행', min: 0, max: 8, step: 0.01, value: 0, format: function (v) { return Math.min(8, Math.floor(v) + 1) + ' / 8단계'; }, onInput: function (v) { st.u = v; if (!st.auto) stop(); draw(); } });
    var play = api.button('재생', function () {
      if (api.reduced) { var n = Math.floor(st.u + 1e-9) + 1; sl.set(n > 7 ? (st.u >= 8 ? 0 : 8) : n); return; }
      if (loop.wanted) { stop(); return; }
      if (st.u >= 8) sl.set(0);
      st.acc = st.u; loop.play(); play.textContent = '멈춤';
    }, { primary: true });
    if (api.reduced) play.textContent = '다음 단계';
    api.button('반지름이 같은 선', function (b) { st.lines = !st.lines; b.setAttribute('aria-pressed', st.lines ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true });
    var loop = api.loop(function (dt) {
      st.acc += dt * 0.35;                       // 슬라이더의 눈금 반올림과 따로 센다
      if (st.acc >= 8) { st.acc = 8; }
      st.auto = true; sl.set(st.acc); st.auto = false;
      if (st.acc >= 8) stop();
    });
    loop.pause();
    function stop() { if (loop.wanted) loop.pause(); if (!api.reduced && play) play.textContent = '재생'; }

    function txt(T, s, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left'; if (o.h) { ctx.strokeStyle = T.figPanel; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560, o = at(st.m, st.u);
      ctx.clearRect(0, 0, w, h);
      var hr = nar ? [0, 0, w, h * 0.42] : [0, 0, w * 0.55, h * 0.74], inr = nar ? [0, h * 0.43, w, h * 0.36] : [w * 0.57, 0, w * 0.43, h * 0.74], ck = nar ? [0, h * 0.80, w, h * 0.20] : [0, h * 0.77, w, h * 0.23];
      drawHR(T, hr, o); drawIn(T, inr, o); drawClock(T, ck, o);
      rS.set(o.s.n); rT.set(o.s.t); rL.set(sig(o.L) + ' L⊙'); rR.set(sig(o.R) + ' R⊙'); rTe.set(Math.round(o.T / 10) * 10 + ' K');
      rC.set(o.Mc < 0.02 ? '아직 작다' : o.s.c + ' 약 ' + o.Mc.toFixed(o.Mc >= 1 ? 1 : 2) + ' M⊙'); rK.set(CLOCK[o.s.k] + (o.s.i === 'fe' ? '(중심핵만의 시계는 1초 안쪽)' : ''));
    }
    function drawHR(T, r, o) {
      var x0 = r[0] + 44, x1 = r[0] + r[2] - 10, y0 = r[1] + 12, y1 = r[1] + r[3] - 38, TA = 220000, TB = 2400, LA = -3.2, LB = 5.4;
      var X = function (t) { return x0 + Math.log(t / TA) / Math.log(TB / TA) * (x1 - x0); }, Y = function (l) { return y1 - (Math.log10(l) - LA) / (LB - LA) * (y1 - y0); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      [-2, 0, 2, 4].forEach(function (k) { var y = Y(Math.pow(10, k)); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.globalAlpha = 1; txt(T, ['0.01', '1', '100', '10⁴'][(k + 2) / 2], x0 - 5, y + 4, { a: 'right', z: 11, c: T.figMuted }); });
      [100000, 30000, 10000, 5000, 3000].forEach(function (t) { var x = X(t); ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.globalAlpha = 1; txt(T, t >= 10000 ? t / 10000 + '만' : String(t), x, y1 + 14, { a: 'center', z: 11, c: T.figMuted }); });
      txt(T, '유효 온도 (K) — 왼쪽이 뜨겁다', (x0 + x1) / 2, y1 + 31, { a: 'center' });
      ctx.save(); ctx.translate(r[0] + 11, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt(T, '광도 (L⊙) — 위가 밝다', 0, 0, { a: 'center' }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      if (st.lines) [0.01, 1, 100].forEach(function (R) {
        ctx.setLineDash([2, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath();
        [TA, TB].forEach(function (t, i) { ctx[i ? 'lineTo' : 'moveTo'](X(t), Y(R * R * Math.pow(t / TSUN, 4))); }); ctx.stroke(); ctx.setLineDash([]);
        var tl = R === 0.01 ? 45000 : R === 1 ? 20000 : 5600, l = R * R * Math.pow(tl / TSUN, 4); txt(T, R + ' R⊙', X(tl) + (R === 100 ? -6 : 5), Y(l) + (R === 100 ? 4 : -5), { a: R === 100 ? 'right' : 'left', z: 11, c: T.figMuted, h: 1 });
      });
      // 영년 주계열
      var Z = [[3250, 0.005], [3450, 0.011], [3800, 0.04], [5000, 0.27], [5600, 0.70], [7100, 4.7], [8900, 16], [12200, 80], [17000, 550], [24800, 4000], [30700, 20000], [37500, 80000]];
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 5; ctx.globalAlpha = 0.6; ctx.beginPath(); Z.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); ctx.stroke(); ctx.globalAlpha = 1;
      txt(T, '영년 주계열', X(12200) - 8, Y(40), { a: 'right', z: 11, c: T.figMuted, h: 1 });
      STARS[st.m].forEach(function (s, k) {
        [0, 1].forEach(function (pass) {
          ctx.beginPath(); var m = 40, moved = false;
          for (var i = 0; i <= m; i++) { var u = k + i / m * 0.99999; if (pass && u > st.u) break; var q = at(st.m, u); ctx[moved ? 'lineTo' : 'moveTo'](X(q.T), Y(q.L)); moved = true; }
          ctx.strokeStyle = pass ? T.figAccent : T.figMuted; ctx.lineWidth = pass ? 2.6 : 1.2; ctx.setLineDash(s.dash ? [3, 4] : []); ctx.stroke(); ctx.setLineDash([]);
        });
      });
      ctx.beginPath(); ctx.arc(X(o.T), Y(o.L), 7, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = T.figInk; ctx.stroke();
      ctx.restore();
      var rt = X(o.T) < (x0 + x1) / 2; txt(T, o.s.n, X(o.T) + (rt ? 12 : -12), Y(o.L) + (Y(o.L) > y1 - 24 ? -12 : 20), { a: rt ? 'left' : 'right', b: 1, z: 13, h: 1 });
    }
    var KIND = { conv: 'figSoftRed', rad: 'figPanel', rad2: 'figSoftGreen', shell: 'figSoftAmber', burn: 'figSoftAmber', burnconv: 'figSoftAmber', core: 'figSoftBlue' }, EDGE = { conv: 'figRed', rad: 'figMuted', rad2: 'figGreen', shell: 'figAmber', burn: 'figAmber', burnconv: 'figAmber', core: 'figBlue' };
    function drawIn(T, r, o) {
      var L = IN[o.s.i], n = L.length, A = Math.min(r[3] - 62, r[2] - 148), cx = r[0] + 8, cy = r[1] + 34 + A;
      txt(T, '속의 단면 — 왼쪽 아래 모서리가 중심', r[0] + 8, r[1] + 20, { b: 1 });
      L.forEach(function (l, i) {
        var R = A * l[1], rin = i < n - 1 ? A * L[i + 1][1] : 0;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2, 0); ctx.closePath(); ctx.fillStyle = T[KIND[l[2]]]; ctx.fill(); ctx.strokeStyle = T[EDGE[l[2]]]; ctx.lineWidth = l[2] === 'shell' ? 2.4 : 1.4; ctx.stroke();
        if (l[2] === 'conv' || l[2] === 'burnconv') {       // 대류: 도는 화살표
          var c = l[2] === 'conv' ? Math.max(2, Math.round((R + rin) * 0.5 * 1.57 / Math.max(26, (R - rin) * 0.9))) : 1;
          for (var j = 0; j < c; j++) { var a = -(j + 0.5) / c * Math.PI / 2, rr = c === 1 ? R * 0.58 : (R + rin) / 2, q = Math.min((R - rin) * 0.28, 15); swirl(cx + rr * Math.cos(a), cy + rr * Math.sin(a), q, T[EDGE[l[2]]], j % 2 ? -1 : 1); }
        }
        if (l[2] === 'shell' || l[2] === 'burn') {          // 연소: 빗금
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, 0); ctx.lineTo(cx + rin, cy); ctx.arc(cx, cy, rin, 0, -Math.PI / 2, true); ctx.closePath(); ctx.clip(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.beginPath();
          for (var d = -A; d < A; d += 6) { ctx.moveTo(cx + d, cy); ctx.lineTo(cx + d + A, cy - A); } ctx.stroke(); ctx.restore();
        }
      });
      var lx = cx + A + 12, top = cy - A + 14, gap = n > 1 ? Math.min(44, (A - 26) / (n - 1)) : 0;
      L.forEach(function (l, i) {
        var R = A * l[1], rin = i < n - 1 ? A * L[i + 1][1] : 0, rm = rin ? (R + rin) / 2 : R * 0.6, a = (0.80 - 0.62 * i / Math.max(1, n - 1)) * 1.0, px = cx + rm * Math.cos(a), py = cy - rm * Math.sin(a), y = top + i * gap;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx - 3, y - 4); ctx.stroke(); ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 7); ctx.fillStyle = T.figInk; ctx.fill(); txt(T, l[0], lx, y, { z: 12 });
      });
      txt(T, '빗금: 타는 곳 · 도는 화살표: 대류 · 두께는 비례 아님', r[0] + 8, cy + 20, { z: 11, c: T.figMuted });
    }
    function swirl(x, y, q, c, s) {
      if (q < 3) return; ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, q, 0.3, 5.4, false); ctx.stroke(); var a = s > 0 ? 5.4 : 0.3, t = a + s * Math.PI / 2, ex = x + q * Math.cos(a), ey = y + q * Math.sin(a);
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(ex + 5 * Math.cos(t), ey + 5 * Math.sin(t)); ctx.lineTo(ex + 4 * Math.cos(t + 2.3), ey + 4 * Math.sin(t + 2.3)); ctx.lineTo(ex + 4 * Math.cos(t - 2.3), ey + 4 * Math.sin(t - 2.3)); ctx.fill();
    }
    function drawClock(T, r, o) {
      var nar = r[2] < 560, x0 = r[0] + (nar ? 8 : 12), x1 = r[0] + r[2] - 12, top = r[1] + 16, rows = [['동역학 t_dyn', o.dyn, fmtS(o.dyn) + (o.s.i === 'fe' ? ' (별 전체)' : ''), 0], ['열 t_KH', o.kh * YR, fmtYr(o.kh), 1], ['핵 t_nuc', o.nuc * YR, o.s.wd ? '연료 없음' : fmtYr(o.nuc) + (/^(he|agb|c|adv|fe)$/.test(o.s.i) ? ' (수소로 셈)' : ''), 2]], bx = x0 + (nar ? 84 : 96), X = function (s) { return bx + Math.log10(Math.max(s, 1)) / 19.5 * (x1 - bx - 84); }, dh = (r[3] - 42) / 3;
      var act = o.s.k >= 4 ? 2 : o.s.k;
      [[1, '1초'], [3600, '1시간'], [YR, '1년'], [1e4 * YR, '1만 년'], [1e8 * YR, '1억 년'], [1e12 * YR, '1조 년']].filter(function (t, i) { return !nar || i % 2 === 0 || i === 5; }).filter(function (t, i) { return !nar || i !== 2; }).forEach(function (t) { var x = X(t[0]); ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.6; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, top - 6); ctx.lineTo(x, top + 3 * dh); ctx.stroke(); ctx.globalAlpha = 1; txt(T, t[1], x, top + 3 * dh + 14, { a: 'center', z: 11, c: T.figMuted }); });
      rows.forEach(function (q, i) {
        var y = top + i * dh, on = act === q[3] || (act === 3 && i === 2); txt(T, (on ? '▶ ' : '') + q[0], x0, y + dh * 0.5 + 2, { b: on, z: 12 });
        if (!(i === 2 && o.s.wd)) { var x = X(q[1]); ctx.fillStyle = on ? T.figSoftAmber : T.figSoftBlue; ctx.strokeStyle = on ? T.figAmber : T.figBlue; ctx.lineWidth = on ? 2 : 1; ctx.beginPath(); ctx.rect(bx, y + 2, Math.max(2, x - bx), dh - 8); ctx.fill(); ctx.stroke(); txt(T, q[2], x + 6, y + dh * 0.5 + 2, { b: on, h: 1 }); } else txt(T, q[2], bx + 6, y + dh * 0.5 + 2);
      });
    }
    api.onResize(draw); draw();
  },
});
