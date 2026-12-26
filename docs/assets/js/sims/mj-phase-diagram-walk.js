/* 광물·암석학 5 ③④⑤ 상태도 위를 걷는 냉각 경로: 공융계(투휘석–회장석)·고용체계(사장석)·포정계(고토감람석–규소)에서
   전체 조성과 냉각 진행을 바꾸며 연결선과 지렛대 규칙으로 각 상의 무게 분율을 세고, 평형 결정과 분별 결정의 길이
   갈라지는 것을 보여 준다 */
Sims.register('mj-phase-diagram-walk', {
  title: '상태도 위를 걷기 — 연결선과 지렛대 규칙으로 세는 냉각 경로',
  caption: '탭으로 세 가지 상태도를 고르고, 「전체 조성」으로 세로선을 옮긴 뒤 「냉각 진행」을 밀어 보자. 상태도 위에 지금 온도의 가로선과 연결선이 그려지고, 오른쪽 막대가 지렛대 규칙으로 센 각 상의 무게 분율(합 100 %)을 보여 준다. 공융점·포정점에서는 진행을 밀어도 온도가 멈춘 채 분율만 바뀐다 — 그 구간의 길이는 그때 남아 있던 액체의 양에 비례한다. 「분별 결정」으로 바꾸면 고용체계에서는 액체가 액상선 끝까지 내려가고 결정에 누대가 남으며, 포정계에서는 액체가 포정점을 지나 공융점까지 간다. 냉각 진행은 시간이 아니라 「빼낸 열」의 어림이며(결정화 잠열을 온도 300 ℃ 에 해당하는 양으로 잡았다), 액상선·고상선 값은 단원 본문의 표를 단조 3차로 이은 것이다. 포정계의 전체 조성은 두 액체 영역이 시작되는 SiO₂ 72 % 까지만 고를 수 있다.',
  init: function (api) {

    /* ── 단조 3차 보간(Fritsch–Carlson) ── */
    function pchip(xs, ys) {
      var n = xs.length, h = [], d = [], m = [], i;
      for (i = 0; i < n - 1; i++) { h.push(xs[i + 1] - xs[i]); d.push((ys[i + 1] - ys[i]) / h[i]); }
      m[0] = d[0]; m[n - 1] = d[n - 2];
      for (i = 1; i < n - 1; i++) {
        if (d[i - 1] * d[i] <= 0) m[i] = 0;
        else {
          var w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
          m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
        }
      }
      return function (x) {
        if (x <= xs[0]) return ys[0] + m[0] * (x - xs[0]);
        if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1]);
        var j = 0; while (j < n - 2 && x > xs[j + 1]) j++;
        var t = (x - xs[j]) / h[j], t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * ys[j] + (t3 - 2 * t2 + t) * h[j] * m[j]
          + (-2 * t3 + 3 * t2) * ys[j + 1] + (t3 - t2) * h[j] * m[j + 1];
      };
    }
    function invMono(f, lo, hi, T) {   /* f 가 단조인 구간에서 f(x) = T 를 푼다 */
      var a = lo, b = hi, fa = f(lo), k, m, fm;
      for (k = 0; k < 50; k++) {
        m = (a + b) / 2; fm = f(m);
        if ((fm - T) * (fa - T) > 0) { a = m; fa = fm; } else b = m;
      }
      return (a + b) / 2;
    }

    var LAT = 300;   /* 잠열을 '온도 몇 ℃ 분'으로 환산한 어림값 */

    /* ───────── 계 1. 투휘석–회장석 공융계 ───────── */
    var dianL = pchip([0, 20, 42], [1392, 1335, 1274]);
    var dianR = pchip([42, 55, 70, 85, 100], [1274, 1340, 1400, 1480, 1553]);
    function dianLiq(an) { return an <= 42 ? dianL(an) : dianR(an); }

    /* ───────── 계 2. 사장석 고용체계 ───────── */
    var plagLq = pchip([0, 5, 12, 20, 30, 40, 52, 64, 78, 100],
      [1118, 1150, 1200, 1250, 1300, 1350, 1400, 1450, 1500, 1553]);
    var plagSd = pchip([0, 17, 35, 51, 52, 65, 76, 84, 90, 95, 100],
      [1118, 1150, 1200, 1250, 1254, 1300, 1350, 1400, 1450, 1500, 1553]);
    function plagSolOf(T) { return invMono(plagSd, 0, 100, T); }
    function plagLiqOf(T) { return invMono(plagLq, 0, 100, T); }

    /* ───────── 계 3. 고토감람석–규소 포정계 ───────── */
    var FO = 42.7, EN = 59.8, PER = 61.0, EUT = 65.0, SIL = 100;
    var TPER = 1557, TEUT = 1543;
    var foLq = pchip([42.7, 50, 55, 59.8, 61], [1890, 1700, 1620, 1575, 1557]);
    /* 크리스토발라이트 액상선: 65 → 72 % 로 올라간 뒤, 72~99 % 는 두 액체 영역의 아래 경계(1 695 ℃ 수평선), 100 % 에서 1 723 ℃ */
    var MONO = 72, TMONO = 1695;
    var crUp = pchip([65, 68, 72], [1543, 1620, 1695]);
    function crLq(x) {
      if (x <= MONO) return crUp(x);
      if (x <= 99) return TMONO;
      return TMONO + (1723 - TMONO) * (x - 99);
    }
    function periLiq(x) {
      if (x <= PER) return foLq(x);
      if (x <= EUT) return TPER + (TEUT - TPER) * (x - PER) / (EUT - PER);
      return crLq(x);
    }

    /* ── 공통: 경로(segment) 만들기 ───────────────────────────
       각 segment: { w: 무게, f: function(u) -> { T, parts:[{k,frac}], xl, note } }  */

    function segLinearT(T0, T1, mk) {
      return { w: Math.max(T0 - T1, 0.001), f: function (u) { return mk(T0 + (T1 - T0) * u); } };
    }

    function buildDian(z, mode) {
      var segs = [], TL = dianLiq(z), left = z < 42;
      var fLe;   /* 공융 직전 액체 분율 */
      if (left) fLe = z / 42; else fLe = (100 - z) / (100 - 42);
      segs.push(segLinearT(1600, TL, function (T) {
        return { T: T, parts: [{ k: 'L', frac: 1 }], xl: z, note: '액체만' };
      }));
      segs.push(segLinearT(TL, 1274, function (T) {
        var xl = left ? invMono(dianL, 0, 42, T) : invMono(dianR, 42, 100, T);
        var fs = left ? (xl - z) / xl : (z - xl) / (100 - xl);
        fs = Math.min(Math.max(fs, 0), 1);
        return {
          T: T, xl: xl,
          parts: left ? [{ k: 'L', frac: 1 - fs }, { k: 'Di', frac: fs }]
            : [{ k: 'L', frac: 1 - fs }, { k: 'An', frac: fs }],
          note: (left ? '투휘석' : '회장석') + ' 정출' + (mode === 'fr' ? ' — 분별이어도 액체의 길은 같다' : '')
        };
      }));
      segs[1].w += LAT * (1 - fLe);
      segs.push({
        w: LAT * fLe + 0.001, f: function (u) {
          var fl = fLe * (1 - u), done = fLe * u;
          var an = done * 0.42, di = done * 0.58;
          var p = left ? [{ k: 'L', frac: fl }, { k: 'Di', frac: (1 - fLe) + di }, { k: 'An', frac: an }]
            : [{ k: 'L', frac: fl }, { k: 'Di', frac: di }, { k: 'An', frac: (1 - fLe) + an }];
          return { T: 1274, parts: p, xl: 42, note: '공융 — 온도가 멈춘다' };
        }
      });
      segs.push(segLinearT(1274, 1190, function (T) {
        return {
          T: T, xl: null, note: '다 굳음',
          parts: [{ k: 'Di', frac: (100 - z) / 100 }, { k: 'An', frac: z / 100 }]
        };
      }));
      return segs;
    }

    function buildPlag(z, mode) {
      var segs = [], TL = plagLq(z);
      segs.push(segLinearT(1600, TL, function (T) {
        return { T: T, parts: [{ k: 'L', frac: 1 }], xl: z, xs: null, note: '액체만' };
      }));
      if (mode === 'eq') {
        var TS = plagSd(z);
        segs.push(segLinearT(TL, TS, function (T) {
          var xl = plagLiqOf(T), xs = plagSolOf(T);
          var fs = (z - xl) / Math.max(xs - xl, 1e-6);
          fs = Math.min(Math.max(fs, 0), 1);
          return {
            T: T, xl: xl, xs: xs, note: '사장석 정출 — 고체 조성도 함께 바뀐다',
            parts: [{ k: 'L', frac: 1 - fs }, { k: 'Pl', frac: fs }]
          };
        }));
        segs[1].w += LAT;
        segs.push(segLinearT(TS, 1100, function (T) {
          return { T: T, xl: null, xs: z, note: '균질한 사장석 하나', parts: [{ k: 'Pl', frac: 1 }] };
        }));
      } else {
        /* 분별: 레일리 적분 — dF/F = dxl/(xs(xl) − xl) */
        var tab = [], xl = z, F = 1, step = 0.1, zon = [];
        while (xl > 0.3 && F > 1e-4) {
          var T = plagLq(xl), xs = plagSolOf(T);
          tab.push({ xl: xl, F: F, T: T, xs: xs });
          zon.push({ xs: xs, dm: F * step / Math.max(xs - xl, 1e-6) });
          F *= Math.exp(-step / Math.max(xs - xl, 1e-6));
          xl -= step;
        }
        tab.push({ xl: 0.3, F: F, T: plagLq(0.3), xs: plagSolOf(plagLq(0.3)) });
        segs.push({
          w: (TL - 1118) + LAT, f: function (u) {
            var i = Math.min(tab.length - 1, Math.floor(u * (tab.length - 1)));
            var r = tab[i], fs = 1 - r.F;
            return {
              T: r.T, xl: r.xl, xs: r.xs, zon: zon.slice(0, i + 1),
              note: '분별 — 치워진 결정은 더 반응하지 않는다',
              parts: [{ k: 'L', frac: r.F }, { k: 'Pl', frac: fs }]
            };
          }
        });
        segs.push(segLinearT(1118, 1085, function (T) {
          return { T: T, xl: null, xs: null, zon: zon, note: '누대 구조가 남는다', parts: [{ k: 'Pl', frac: 1 }] };
        }));
      }
      return segs;
    }

    function buildPeri(z, mode) {
      var segs = [], TL = periLiq(z);
      segs.push(segLinearT(1950, TL, function (T) {
        return { T: T, parts: [{ k: 'L', frac: 1 }], xl: z, note: '액체만' };
      }));
      if (z < PER) {
        /* 1차 정출 = 고토감람석 */
        segs.push(segLinearT(TL, TPER, function (T) {
          var xl = invMono(foLq, FO, PER, T);
          var fs = (xl - z) / Math.max(xl - FO, 1e-6);
          fs = Math.min(Math.max(fs, 0), 1);
          return {
            T: T, xl: xl, note: '고토감람석 정출',
            parts: [{ k: 'L', frac: 1 - fs }, { k: 'Fo', frac: fs }]
          };
        }));
        var fLp = (z - FO) / (PER - FO);          /* 포정 직전 액체 */
        var fFp = 1 - fLp;
        segs[1].w += LAT * fFp;
        if (mode === 'eq') {
          /* 포정 반응: a Fo + b L -> En,  a = (PER-EN)/(PER-FO), b = 1-a */
          var a = (PER - EN) / (PER - FO), b = 1 - a;
          var limL = fLp / b, limF = fFp / a;       /* 만들 수 있는 En 의 양 */
          var enMax = Math.min(limL, limF);
          var liquidFirst = limL <= limF;
          segs.push({
            w: LAT * Math.min(fLp, enMax * b) + 0.001, f: function (u) {
              var en = enMax * u;
              var p = [{ k: 'L', frac: fLp - en * b }, { k: 'Fo', frac: fFp - en * a }, { k: 'En', frac: en }];
              return { T: TPER, xl: PER, parts: p, note: '포정 반응 — 온도가 멈춘다' };
            }
          });
          if (liquidFirst) {
            segs.push(segLinearT(TPER, 1490, function (T) {
              var x = (z - FO) / (EN - FO);
              return { T: T, xl: null, note: '다 굳음', parts: [{ k: 'Fo', frac: 1 - x }, { k: 'En', frac: x }] };
            }));
            return segs;
          }
          /* 고토감람석이 먼저 소모 → 액체가 공융점으로 */
          segs.push(segLinearT(TPER, TEUT, function (T) {
            var xl = PER + (EUT - PER) * (TPER - T) / (TPER - TEUT);
            var fl = (z - EN) / Math.max(xl - EN, 1e-6);
            fl = Math.min(Math.max(fl, 0), 1);
            return { T: T, xl: xl, note: '완화휘석 정출', parts: [{ k: 'L', frac: fl }, { k: 'En', frac: 1 - fl }] };
          }));
          pushEutEn(segs, z);
          return segs;
        }
        /* 분별: 포정 반응이 일어나지 못한다 */
        segs.push(segLinearT(TPER, TEUT, function (T) {
          var xl = PER + (EUT - PER) * (TPER - T) / (TPER - TEUT);
          var fl = fLp * (PER - EN) / Math.max(xl - EN, 1e-6);
          fl = Math.min(Math.max(fl, 0), fLp);
          return {
            T: T, xl: xl, note: '격리된 고토감람석 — 액체가 포정점을 지나간다',
            parts: [{ k: 'L', frac: fl }, { k: 'Fo', frac: fFp }, { k: 'En', frac: Math.max(fLp - fl, 0) }]
          };
        }));
        pushEutEn(segs, z, fFp, fLp * (PER - EN) / (EUT - EN));
        return segs;
      }
      if (z < EUT) {
        /* 1차 정출 = 완화휘석 */
        segs.push(segLinearT(TL, TEUT, function (T) {
          var xl = PER + (EUT - PER) * (TPER - T) / (TPER - TEUT);
          var fl = (z - EN) / Math.max(xl - EN, 1e-6);
          fl = Math.min(Math.max(fl, 0), 1);
          return { T: T, xl: xl, note: '완화휘석 정출', parts: [{ k: 'L', frac: fl }, { k: 'En', frac: 1 - fl }] };
        }));
        pushEutEn(segs, z);
        return segs;
      }
      /* 1차 정출 = 크리스토발라이트 */
      segs.push(segLinearT(TL, TEUT, function (T) {
        var xl = invMono(crUp, EUT, MONO, T);
        var fl = (SIL - z) / Math.max(SIL - xl, 1e-6);
        fl = Math.min(Math.max(fl, 0), 1);
        return {
          T: T, xl: xl, note: '크리스토발라이트 정출',
          parts: [{ k: 'L', frac: fl }, { k: 'Cr', frac: 1 - fl }]
        };
      }));
      pushEutEn(segs, z);
      return segs;

      function pushEutEn(sg, zz, fo0, fl0) {
        fo0 = fo0 || 0;
        var fl = (fl0 === undefined) ? null : fl0;
        var en0 = 0, cr0 = 0;
        if (fl === null) {
          /* 공융에 닿았을 때 남은 액체 분율 */
          if (zz < EN) fl = 0;
          else if (zz <= EUT) { fl = (zz - EN) / (EUT - EN); en0 = 1 - fl; }
          else { fl = (SIL - zz) / (SIL - EUT); cr0 = 1 - fl; }
        } else { en0 = 1 - fo0 - fl; }
        var rEn = (SIL - EUT) / (SIL - EN), rCr = 1 - rEn;
        sg.push({
          w: LAT * fl + 0.001, f: function (u) {
            var done = fl * u;
            return {
              T: TEUT, xl: EUT, note: '공융 — 온도가 멈춘다',
              parts: [{ k: 'L', frac: fl - done }, { k: 'Fo', frac: fo0 },
              { k: 'En', frac: en0 + done * rEn }, { k: 'Cr', frac: cr0 + done * rCr }]
            };
          }
        });
        sg.push(segLinearT(TEUT, 1490, function (T) {
          return {
            T: T, xl: null, note: '다 굳음',
            parts: [{ k: 'Fo', frac: fo0 }, { k: 'En', frac: en0 + fl * rEn },
            { k: 'Cr', frac: cr0 + fl * rCr }]
          };
        }));
      }
    }

    /* ── 계 정의 ── */
    var SYS = {
      dian: {
        name: '투휘석–회장석 (공융계)', xlab: '회장석 An (무게 %)', x0: 0, x1: 100,
        t0: 1150, t1: 1600, zmin: 4, zmax: 96, zstep: 1, zfmt: function (v) { return 'An ' + v.toFixed(0); },
        left: '투휘석 Di 100', right: '회장석 An 100', build: buildDian, frac: false
      },
      plag: {
        name: '사장석 (고용체계)', xlab: '회장석 An (무게 %)', x0: 0, x1: 100,
        t0: 1050, t1: 1600, zmin: 5, zmax: 95, zstep: 1, zfmt: function (v) { return 'An ' + v.toFixed(0); },
        left: '조장석 Ab 100', right: '회장석 An 100', build: buildPlag, frac: true
      },
      peri: {
        name: '고토감람석–규소 (포정계)', xlab: 'SiO₂ (무게 %)', x0: 40, x1: 100,
        t0: 1450, t1: 1950, zmin: 44, zmax: 72, zstep: 0.5, zfmt: function (v) { return v.toFixed(1) + ' %'; },
        left: '', right: '', build: buildPeri, frac: true
      }
    };
    var PH = {
      L: { nm: '액체', col: 'figRed' }, Di: { nm: '투휘석', col: 'figTeal' },
      An: { nm: '회장석', col: 'figViolet' }, Pl: { nm: '사장석', col: 'figBlue' },
      Fo: { nm: '고토감람석', col: 'figTeal' }, En: { nm: '완화휘석', col: 'figViolet' },
      Cr: { nm: '크리스토발라이트', col: 'figAmber' }
    };

    var st = { sys: 'dian', z: 33, p: 0.45, mode: 'eq' };
    var segs = null, totW = 1;

    function rebuild() {
      segs = SYS[st.sys].build(st.z, st.mode);
      totW = 0;
      for (var i = 0; i < segs.length; i++) totW += segs[i].w;
    }
    function current() {
      var x = st.p * totW, i;
      for (i = 0; i < segs.length; i++) {
        if (x <= segs[i].w || i === segs.length - 1) return segs[i].f(Math.min(1, x / segs[i].w));
        x -= segs[i].w;
      }
      return segs[0].f(0);
    }

    /* ── 화면 ── */
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.45 : 0.56; },
      label: '상태도 위의 전체 조성선·온도선·연결선과 각 상의 무게 분율 막대'
    });
    var ctx = cv.ctx;

    var tabs = api.group();
    var tabBtn = {};
    ['dian', 'plag', 'peri'].forEach(function (k) {
      tabBtn[k] = api.button(SYS[k].name, function () {
        st.sys = k;
        var S = SYS[k];
        zs.input.min = S.zmin; zs.input.max = S.zmax; zs.input.step = S.zstep;
        zs.set((k === 'dian') ? 33 : (k === 'plag' ? 44 : 52));
        syncTabs();
      }, { toggle: true, parent: tabs });
    });
    function syncTabs() {
      ['dian', 'plag', 'peri'].forEach(function (k) {
        tabBtn[k].setAttribute('aria-pressed', st.sys === k ? 'true' : 'false');
      });
      mBtn.textContent = st.mode === 'eq' ? '평형 결정 → 분별 결정으로' : '분별 결정 → 평형 결정으로';
    }

    var zs = api.slider({
      id: 'pdw-z', label: '전체 조성', min: 4, max: 96, step: 1, value: st.z,
      format: function (v) { return SYS[st.sys].zfmt(+v); },
      onInput: function (v) { st.z = +v; rebuild(); draw(); }
    });
    api.slider({
      id: 'pdw-p', label: '냉각 진행', min: 0, max: 1, step: 0.002, value: st.p,
      format: function (v) { return (v * 100).toFixed(0) + ' %'; },
      onInput: function (v) { st.p = +v; draw(); }
    });
    var mBtn = api.button('평형 결정 → 분별 결정으로', function () {
      st.mode = st.mode === 'eq' ? 'fr' : 'eq';
      rebuild(); syncTabs(); draw();
    });

    var rT = api.readout('온도 ');
    var rL = api.readout('액체 조성 ');
    var rM = api.readout('지금 ');
    var rF = api.readout('분율 ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return {
          d: { x: 58, y: 24, w: w - 80, h: h * 0.55 - 60 },
          b: { x: 44, y: h * 0.63, w: w - 150, h: h * 0.33 }, narrow: true
        };
      }
      var dw = w * 0.60;
      return {
        d: { x: 60, y: 24, w: dw - 104, h: h - 76 },
        b: { x: dw + 30, y: 34, w: w - dw - 62, h: h - 150 }, narrow: false
      };
    }

    function draw() {
      var T = api.tokens(), S = SYS[st.sys], cur = current(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.font = '12px system-ui, sans-serif';
      ctx.textBaseline = 'middle';

      /* ── 상태도 ── */
      var A = L.d;
      function X(v) { return A.x + (v - S.x0) / (S.x1 - S.x0) * A.w; }
      function Y(t) { return A.y + A.h - (t - S.t0) / (S.t1 - S.t0) * A.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var xstep = (S.x1 - S.x0) > 70 ? 20 : 10;
      for (var v = S.x0; v <= S.x1 + 0.01; v += xstep) {
        ctx.beginPath(); ctx.moveTo(X(v), A.y + A.h); ctx.lineTo(X(v), A.y + A.h + 4); ctx.stroke();
        ctx.fillText(String(Math.round(v)), X(v), A.y + A.h + 14);
      }
      ctx.fillText(S.xlab, A.x + A.w / 2, A.y + A.h + 30);
      ctx.textAlign = 'right';
      var tstep = (S.t1 - S.t0) > 400 ? 100 : 100;
      for (var t = Math.ceil(S.t0 / tstep) * tstep; t <= S.t1; t += tstep) {
        ctx.beginPath(); ctx.moveTo(A.x - 4, Y(t)); ctx.lineTo(A.x, Y(t)); ctx.stroke();
        ctx.fillText(String(t), A.x - 6, Y(t));
      }
      ctx.save(); ctx.translate(A.x - 48, A.y + A.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText('온도 (℃)', 0, 0); ctx.restore();

      function curve(f, a, b, col, wid, dash) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wid || 2.4;
        if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        for (var i = 0; i <= 120; i++) {
          var x = a + (b - a) * i / 120, y = Y(f(x));
          if (i === 0) ctx.moveTo(X(x), y); else ctx.lineTo(X(x), y);
        }
        ctx.stroke(); ctx.restore();
      }
      function hline(t, a, b, col, wid) {
        ctx.strokeStyle = col; ctx.lineWidth = wid || 2;
        ctx.beginPath(); ctx.moveTo(X(a), Y(t)); ctx.lineTo(X(b), Y(t)); ctx.stroke();
      }
      if (st.sys === 'dian') {
        curve(dianL, 0, 42, T.figTeal); curve(dianR, 42, 100, T.figViolet);
        hline(1274, 0, 100, T.figInk, 2.2);
      } else if (st.sys === 'plag') {
        curve(plagLq, 0, 100, T.figRed); curve(plagSd, 0, 100, T.figBlue);
      } else {
        curve(foLq, FO, PER, T.figTeal);
        hline(TPER, FO, PER, T.figInk, 2.2);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(X(PER), Y(TPER)); ctx.lineTo(X(EUT), Y(TEUT)); ctx.stroke();
        curve(crUp, EUT, MONO, T.figAmber);
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(X(MONO), Y(TMONO)); ctx.lineTo(X(99), Y(TMONO)); ctx.lineTo(X(SIL), Y(1723)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('두 액체', X(86), Y(TMONO) - 10);
        hline(TEUT, EN, SIL, T.figInk, 2.2);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; ctx.setLineDash([2, 4]);
        [FO, EN].forEach(function (p) {
          ctx.beginPath(); ctx.moveTo(X(p), A.y); ctx.lineTo(X(p), A.y + A.h); ctx.stroke();
        });
        ctx.restore();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        ctx.fillText('Fo', X(FO), A.y + 10); ctx.fillText('En', X(EN), A.y + 10);
      }

      /* 전체 조성 세로선 */
      ctx.save(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(X(st.z), A.y); ctx.lineTo(X(st.z), A.y + A.h); ctx.stroke(); ctx.restore();

      /* 온도 가로선 */
      ctx.save(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(A.x, Y(cur.T)); ctx.lineTo(A.x + A.w, Y(cur.T)); ctx.stroke(); ctx.restore();

      /* 연결선 */
      var ends = [];
      if (cur.xl !== null && cur.xl !== undefined) ends.push([cur.xl, T.figRed]);
      if (st.sys === 'plag') { if (cur.xs !== null && cur.xs !== undefined) ends.push([cur.xs, T.figBlue]); }
      else if (cur.note === '액체만') { /* 상이 하나뿐이면 연결선이 없다 */ }
      else if (st.sys === 'dian') { if (cur.xl !== null && cur.xl !== undefined) ends.push([st.z < 42 ? 0 : 100, T.figBlue]); }
      else if (cur.xl !== null && cur.xl !== undefined) {
        if (cur.xl <= PER && st.z < PER) ends.push([FO, T.figTeal]);
        else if (cur.xl <= EUT) ends.push([EN, T.figViolet]);
        else ends.push([SIL, T.figAmber]);
      }
      if (ends.length === 2) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(ends[0][0]), Y(cur.T)); ctx.lineTo(X(ends[1][0]), Y(cur.T)); ctx.stroke();
      }
      ends.forEach(function (e) {
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = e[1]; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(X(e[0]), Y(cur.T), 5, 0, 6.2832); ctx.fill(); ctx.stroke();
      });
      /* 받침점 */
      ctx.fillStyle = T.figAmber;
      ctx.beginPath(); ctx.moveTo(X(st.z), Y(cur.T) + 4);
      ctx.lineTo(X(st.z) - 6, Y(cur.T) + 16); ctx.lineTo(X(st.z) + 6, Y(cur.T) + 16);
      ctx.closePath(); ctx.fill();

      if (S.left) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
        ctx.fillText(S.left, A.x, A.y + A.h + 44);
        ctx.textAlign = 'right'; ctx.fillText(S.right, A.x + A.w, A.y + A.h + 44);
      }

      /* ── 분율 막대 ── */
      var B = L.b;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(B.x, B.y, B.w, B.h);
      var y = B.y + B.h, order = ['Cr', 'Di', 'An', 'Pl', 'Fo', 'En', 'L'], acc = {};
      cur.parts.forEach(function (p) { acc[p.k] = (acc[p.k] || 0) + p.frac; });
      ctx.textAlign = 'left';
      order.forEach(function (k) {
        var fr = acc[k] || 0;
        if (fr <= 0.0005) return;
        var hh = fr * B.h;
        ctx.fillStyle = T[PH[k].col]; ctx.globalAlpha = 0.82;
        ctx.fillRect(B.x + 1, y - hh, B.w - 2, hh);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = T[PH[k].col]; ctx.lineWidth = 1.4;
        ctx.strokeRect(B.x + 1, y - hh, B.w - 2, hh);
        if (hh > 15) {
          ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
          ctx.fillText(PH[k].nm + ' ' + (fr * 100).toFixed(1) + ' %', B.x + B.w / 2, y - hh / 2);
          ctx.restore();
        }
        y -= hh;
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('무게 분율 (합 100 %)', B.x + B.w / 2, B.y - 14);

      /* 누대 구조 */
      if (st.sys === 'plag' && st.mode === 'fr' && cur.zon && cur.zon.length > 1) {
        /* 넓은 화면: 막대 아래, 좁은 화면: 막대 오른쪽 */
        var cx = L.narrow ? B.x + B.w + 54 : B.x + B.w / 2, cy = L.narrow ? B.y + B.h / 2 - 16 : B.y + B.h + 46;
        var R = L.narrow ? 24 : Math.min(26, B.w / 2.6);
        var tot = 0; cur.zon.forEach(function (q) { tot += q.dm; });
        var cum = 0, rings = Math.min(6, cur.zon.length);
        ctx.fillStyle = T.figSoftBlue;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill();
        for (var i = 1; i <= rings; i++) {
          var kk = Math.round(cur.zon.length * i / rings) - 1;
          cum = 0;
          for (var j = 0; j <= kk; j++) cum += cur.zon[j].dm;
          var rr = R * Math.sqrt(cum / Math.max(tot, 1e-9));
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.2832); ctx.stroke();
        }
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        if (L.narrow) {
          ctx.fillText('누대: 핵 An ' + cur.zon[0].xs.toFixed(0), cx, cy + R + 14);
          ctx.fillText('가장자리 An ' + cur.zon[cur.zon.length - 1].xs.toFixed(0), cx, cy + R + 30);
        } else {
          ctx.fillText('누대: 핵 An ' + cur.zon[0].xs.toFixed(0)
            + ' → 가장자리 An ' + cur.zon[cur.zon.length - 1].xs.toFixed(0), cx, cy + R + 14);
        }
      }

      /* 읽기 값 */
      rT.set(cur.T.toFixed(0) + ' ℃');
      rL.set(cur.xl === null || cur.xl === undefined ? '액체 없음' :
        (st.sys === 'peri' ? 'SiO₂ ' + cur.xl.toFixed(1) + ' %' : 'An ' + cur.xl.toFixed(0)));
      rM.set(cur.note);
      var txt = [];
      order.forEach(function (k) { if ((acc[k] || 0) > 0.0005) txt.push(PH[k].nm + ' ' + ((acc[k]) * 100).toFixed(1) + ' %'); });
      rF.set(txt.join(' · '));
    }

    rebuild(); syncTabs();
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
