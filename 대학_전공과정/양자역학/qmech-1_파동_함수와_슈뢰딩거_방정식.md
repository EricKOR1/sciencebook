# 양자역학 1. 파동 함수와 슈뢰딩거 방정식 — 확률은 흐르고, 기댓값은 뉴턴 법칙을 따르며, 파동 묶음은 퍼진다
<!-- prev: uphy-12, pchem-7, umath-6, umath-8 -->
<!-- next: qmech-2 -->

> [!NOTE]
> **이 단원의 범위**
> - 양자 현상의 실험적 근거 되짚기: 전자의 이중 슬릿 간섭, 한 번에 하나씩 쌓이는 무늬
> - 슈뢰딩거 방정식과 파동 함수의 통계적 해석, 정규화와 그 시간 보존
> - 확률 흐름 밀도와 연속 방정식(3차원, 겹친 파동, 속도장으로 읽기)
> - 위치·운동량·에너지의 기댓값과 연산자, 에렌페스트 정리의 증명과 고전 극한
> - 운동량 공간의 파동 함수, 불확정성 원리(파동 묶음과 푸리에 변환의 폭 관계)
> - 변수 분리와 시간 무관 슈뢰딩거 방정식, 정상 상태의 일반 성질, 중첩 상태의 시간 변화
> - 자유 입자: 평면파, 파동 묶음의 군속도와 퍼짐, 가우스 파동 묶음의 시간 변화를 직접 계산하기

**학습 목표**

1. 단일 전자 간섭 실험에서 '확률 진폭을 더한 뒤 제곱한다'는 규칙을 읽어 내고, 전자 빔의 파장·무늬 간격·전자 사이 거리를 계산할 수 있다.
2. 슈뢰딩거 방정식의 선형성·시간 1계성을 근거로 파동 함수의 통계적 해석을 설명하고, 정규화가 시간이 지나도 유지됨을 3차원에서 증명할 수 있다.
3. 확률 흐름 밀도 $\mathbf{j}$ 와 연속 방정식을 유도하고, 평면파·정상파·겹친 파동·구면파의 흐름을 계산하며 $\mathbf{j}=\rho\mathbf{v}$ 의 속도장으로 해석할 수 있다.
4. 기댓값의 시간 미분 공식을 유도해 에렌페스트 정리 $d\langle x\rangle/dt=\langle p\rangle/m$, $d\langle p\rangle/dt=-\langle V'\rangle$ 를 증명하고, 고전 운동과 어긋나는 정도를 묶음의 폭으로 어림할 수 있다.
5. 운동량 공간의 파동 함수 $\phi(p)$ 를 계산해 운동량 측정의 확률 분포를 구하고, 푸리에 폭 관계로 $\sigma_x\sigma_p\ge\hbar/2$ 를 보이며 등호가 가우스 묶음에서만 성립함을 설명할 수 있다.
6. 변수 분리로 정상 상태를 얻고 그 일반 성질(실수 에너지, $E>V_\text{min}$, 일정한 흐름)을 증명하며, 두 정상 상태의 중첩에서 확률 밀도·흐름·기댓값의 시간 변화를 계산할 수 있다.
7. 자유 입자 묶음의 폭이 $\sigma_x^2(t)=\sigma_0^2+2Ct/m+\sigma_p^2t^2/m^2$ 를 따름을 보이고, 가우스 파동 묶음의 $\Psi(x,t)$ 를 직접 적분해 퍼짐 시간과 속도장을 구할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 양자역학 과목 전체의 길잡이, 물질파·슈뢰딩거 방정식·상자 속 입자(일반물리학 12, 물리화학 7), 푸리에 변환(수학 도구 6), 변수 분리(수학 도구 8), 파동 묶음의 퍼짐(고전역학 8), 푸아송 괄호(고전역학 9) |
| STEP 2. 기초 다지기 | 부분 적분과 사라지는 경계항, 복소 계수의 가우스 적분, 푸리에 변환의 약속과 파스발 정리, 교환자 계산 |
| STEP 3. 핵심 개념 | 단일 입자 간섭 → 통계적 해석과 정규화 → 확률 흐름 → 기댓값과 연산자 → 에렌페스트 정리 → 운동량 공간 → 불확정성 → 정상 상태 → 중첩의 시간 변화 → 자유 입자 → 가우스 묶음의 직접 계산 |
| STEP 4. 오개념 바로잡기 | "실수 파동 함수도 흐른다", "에렌페스트 정리면 묶음의 중심은 고전 궤도를 따른다", "퍼지는 묶음은 운동량도 퍼진다" 같은 착각 |
| STEP 5. 대학원·연구로 | 전파 인자와 경로 적분, 확률 흐름으로 그린 평균 궤적과 약한 측정 |
| STEP 6. 생활·산업·진로 | 초저온 원자의 비행 시간 영상, 원자 간섭계, 전자 현미경의 결맞음, 아토초 과학 |

---

## 🗺️ 단원 들어가기

전자 하나를 이중 슬릿으로 보낸다. 화면에는 점이 **하나** 찍힌다. 다음 전자도, 그다음 전자도 점 하나씩이다. 그런데 수만 개가 쌓이면 점들은 간섭 무늬를 그린다. 전자는 한 번에 하나씩 지나갔으므로 전자끼리 간섭한 것이 아니다. 전자 하나하나가 두 길을 함께 '안고' 있었고, 그 결과가 화면 위의 **확률**로 나타난 것이다.

물리화학 「양자역학의 기초」에서 우리는 이 사실에서 출발해 슈뢰딩거 방정식을 세우고, 상자 속 입자와 터널링을 풀었다. 그때의 질문은 주로 "에너지가 얼마인가?"였다. 물리학 전공의 양자역학은 같은 방정식에 **운동**을 묻는다. 확률은 어디에서 어디로 흐르는가? 파동 함수가 퍼져 있는데 왜 큰 물체는 뉴턴 법칙대로 움직이는가? 전자를 좁은 곳에 모아 놓고 놓아주면 얼마나 빨리 퍼지는가? 운동량을 재면 무엇이 나오는가?

이 단원은 이 질문들에 **증명과 계산**으로 답한다. 연속 방정식에서 확률 흐름을, 슈뢰딩거 방정식에서 기댓값의 운동 방정식(에렌페스트 정리)을 이끌어 내고, 위치 공간의 파동 함수를 푸리에 변환해 운동량 공간으로 건너간다. 마지막으로 가우스 파동 묶음의 시간 변화를 처음부터 끝까지 직접 적분해, 전자 묶음이 펨토초 만에 두 배로 퍼지지만 먼지 한 알은 수십만 년이 걸린다는 것을 숫자로 확인한다.

```mermaid
flowchart LR
    A["단일 입자 간섭<br/>확률 진폭"] --> B["슈뢰딩거 방정식<br/>통계적 해석"]
    B --> C["확률 흐름 j<br/>연속 방정식"]
    B --> D["기댓값과 연산자"]
    D --> E["에렌페스트 정리<br/>고전 극한"]
    B --> F["운동량 공간<br/>φ(p)"]
    F --> G["불확정성<br/>푸리에 폭"]
    B --> H["정상 상태<br/>변수 분리"]
    H --> I["중첩의 시간 변화<br/>출렁이는 확률"]
    C --> I
    F --> J["자유 입자<br/>군속도와 퍼짐"]
    G --> J
    J --> K["가우스 묶음<br/>직접 계산"]
    H --> L["다음 단원<br/>1차원 퍼텐셜"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 양자역학 과목의 길잡이 — 물리화학의 양자역학에서 물리학의 양자역학으로

양자역학 과목 열두 단원은 하나의 줄기를 따라간다. **상태를 정하고(파동 함수·켓), 시간에 따라 굴리고(슈뢰딩거 방정식), 측정의 확률을 계산한다.** 앞의 두 단원은 파동 함수의 언어로 이 일을 한다. 이 단원에서 방정식의 일반 성질과 자유 입자를, 「1차원 퍼텐셜 문제」에서 여러 퍼텐셜의 풀이를 다룬다. 「양자역학의 형식 체계」부터는 디랙 표기와 에르미트 연산자의 일반 이론으로 옮겨 가, 조화 진동자·각운동량·수소 원자·스핀을 연산자 대수로 푼다. 뒤의 네 단원은 정확히 풀리지 않는 문제를 다루는 근사법(섭동·변분·WKB)과 빛·산란, 그리고 양자역학의 기초 문제에 이른다.

| 단원 | 묻는 것 | 이 단원과의 관계 |
|---|---|---|
| 1 (이 단원) | 파동 함수는 어떻게 움직이고, 확률은 어떻게 흐르는가 | 출발점 |
| 2 1차원 퍼텐셜 문제 | 우물·장벽·조화 진동자에서 정상 상태는 무엇인가 | ⑧의 정상 상태와 ③의 확률 흐름(반사·투과)을 적용 |
| 3 형식 체계 | 상태와 관측량을 일반적으로 어떻게 다루는가 | ④의 연산자, ⑥의 운동량 표현, ⑦의 불확정성을 일반화 |
| 4 조화 진동자와 연산자 방법 | 사다리 연산자로 무엇을 얻는가 | ⑤의 에렌페스트 정리가 정확해지는 계 |
| 5 각운동량 | 회전의 양자화 | 3차원 연산자의 교환 관계 |
| 6 3차원 문제와 수소 원자 | 중심력 문제를 어떻게 푸는가 | ⑧의 변수 분리를 구면 좌표로 |
| 7 스핀과 각운동량의 덧셈 | 파동 함수 밖의 자유도 | 2성분 상태의 시간 변화(⑨의 일반화) |
| 8 동일 입자 | 같은 입자 여럿의 파동 함수 | 다입자 파동 함수의 대칭 |
| 9 시간 무관 섭동 | 작은 변화에 준위가 어떻게 바뀌는가 | 정상 상태의 근사 |
| 10 변분 원리와 WKB | 정확한 해가 없을 때 | ③의 흐름과 위상으로 본 준고전 근사 |
| 11 시간 의존 섭동과 빛 | 전이는 어떻게 일어나는가 | ⑨의 출렁이는 전하 분포가 빛과 만난다 |
| 12 산란 이론과 기초 문제 | 산란 단면적, 얽힘, 측정 문제 | ③의 확률 흐름으로 단면적을 정의 |

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「현대 물리」 | 드브로이 파장, 불확정성 원리, 슈뢰딩거 방정식과 무한 우물, 터널링 | 방정식의 일반 성질, 3차원 확률 흐름, 기댓값의 운동 방정식 |
| 물리화학 「양자역학의 기초」 | 평면파에서 세운 슈뢰딩거 방정식, 보른 해석과 허용 조건, 1차원 확률 흐름(결과), 연산자·기댓값·가설, 로버트슨 부등식, 상자 속 입자, 터널링 | 정규화 보존의 3차원 증명, 흐름의 속도장 해석, 에렌페스트 정리의 증명, 운동량 공간, 자유 입자 묶음의 정확한 시간 변화 |
| 수학 도구 6 「복소수와 푸리에 해석」 | 푸리에 변환, 가우스 함수의 변환, $\Delta x\,\Delta k\ge\tfrac12$ (결과) | 운동량 공간의 파동 함수, 폭 관계의 증명과 등호 조건 |
| 수학 도구 8 「편미분방정식과 특수 함수」 | 변수 분리, 고유값 문제, 연산자와 교환자, 디랙 델타 함수 | 정상 상태와 일반해, 교환자로 쓰는 기댓값의 시간 미분, 평면파의 델타 정규화 |
| 고전역학 8 「결합 진동과 파동」 | 군속도 $d\omega/dk$, 분산 매질에서 가우스 묶음의 폭 $\sigma_0\sqrt{1+(\beta t/2\sigma_0^2)^2}$ ($\beta=d^2\omega/dk^2$) | 같은 퍼짐을 $\beta=\hbar/m$ 인 물질파에서 직접 적분해 위상·흐름까지 구한다 |
| 고전역학 9 「해밀턴 역학과 비선형 동역학」 | 해밀토니안, $df/dt=\{f,H\}$, 푸아송 괄호와 교환자의 대응 | 기댓값의 운동 방정식 $d\langle Q\rangle/dt=\langle[\hat Q,\hat H]\rangle/i\hbar$ 로 그 대응을 실제로 확인 |

이 과목에서는 물리화학 단원과 같게 퍼텐셜 에너지를 $V(x)$ 로 쓴다. 고전역학 과목의 $U(x)$ 와 같은 양이다(전위가 아니다). 위치·운동량의 퍼짐은 표준 편차 $\sigma_x$, $\sigma_p$ 로 쓰는데(불확정성 $\sigma_x\sigma_p\ge\hbar/2$), 물리화학 7의 $\Delta x$, $\Delta p$ 와 같은 뜻이다.

### 준비 운동 (사전 진단)

**Q1.** 물리화학 7에서 1차원 확률 흐름을 $j=\dfrac{\hbar}{2mi}\left(\Psi^*\dfrac{\partial\Psi}{\partial x}-\Psi\dfrac{\partial\Psi^*}{\partial x}\right)$ 로 썼다. 이것이 $\dfrac{\hbar}{m}\,\mathrm{Im}\!\left(\Psi^*\dfrac{\partial\Psi}{\partial x}\right)$ 와 같음을 보이시오.

**Q2.** $\int_{-\infty}^{\infty}e^{-x^2/2\sigma^2}dx$ 와 $\int_{-\infty}^{\infty}x^2e^{-x^2/2\sigma^2}dx$ 의 값을 쓰시오.

**Q3.** 자유 전자의 분산 관계 $\omega=\hbar k^2/2m$ 에서 위상 속도와 군속도를 $\hbar k/m$ 으로 나타내시오.

**Q4.** 고전역학에서 $\{x,p\}=1$ 이고 $df/dt=\{f,H\}$ 이다. $H=p^2/2m+V(x)$ 일 때 $dx/dt$ 와 $dp/dt$ 를 푸아송 괄호로 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $z=\Psi^*\Psi'$ 이라 하면 $\Psi\Psi^{*\prime}=z^*$ 이다. $z-z^*=2i\,\mathrm{Im}\,z$ 이므로 $\dfrac{\hbar}{2mi}(z-z^*)=\dfrac{\hbar}{m}\mathrm{Im}\,z$.

**Q2.** $\sigma\sqrt{2\pi}$, $\sigma^3\sqrt{2\pi}$ (수학 도구 2의 가우스 적분. STEP 2 디딤돌 2).

**Q3.** $v_p=\omega/k=\hbar k/2m$, $v_g=d\omega/dk=\hbar k/m$. 군속도가 고전 속도 $p/m$ 과 같고 위상 속도는 그 절반이다.

**Q4.** $\dot x=\{x,H\}=\partial H/\partial p=p/m$, $\dot p=\{p,H\}=-\partial H/\partial x=-V'(x)$. ⑤에서 기댓값이 같은 꼴의 식을 따르는 것을 증명한다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 부분 적분과 사라지는 경계항

이 단원의 증명은 거의 모두 한 가지 손놀림으로 이루어진다. 정규화할 수 있는 파동 함수는 $\lvert x\rvert\to\infty$ 에서 0으로 가므로, 부분 적분의 경계항이 사라진다.

$$
\begin{aligned}
\int_{-\infty}^{\infty}f\,g'\,dx&=\Big[fg\Big]_{-\infty}^{\infty}-\int_{-\infty}^{\infty}f'g\,dx\\
&=-\int_{-\infty}^{\infty}f'g\,dx
\end{aligned}
$$

미분을 한 함수에서 다른 함수로 '옮기면' 부호가 바뀐다. 두 번 옮기면 부호가 돌아온다. 3차원에서는 발산 정리(수학 도구 3)가 같은 일을 한다. $\int\nabla\cdot\mathbf{F}\,d^3r=\oint\mathbf{F}\cdot d\mathbf{a}$ 의 면적분이 무한히 먼 곳에서 0이 된다.

#### 디딤 예제 1 — $\int\psi^*\psi'\,dx$ 는 순허수이다

정규화된 $\psi$ 에서 $I=\int\psi^*\psi'\,dx$ 의 실수부가 0임을 보이고, $\langle p\rangle=-i\hbar I$ 가 실수인 까닭을 설명하시오.

**풀이** $I+I^*=\int(\psi^*\psi'+\psi\psi^{*\prime})dx=\int\dfrac{d}{dx}\lvert\psi\rvert^2dx=\Big[\lvert\psi\rvert^2\Big]_{-\infty}^{\infty}=0$. 따라서 $\mathrm{Re}\,I=0$ 이고 $I$ 는 순허수, $-i\hbar I$ 는 실수이다. 운동량 연산자에 붙은 $-i$ 는 바로 이 순허수를 실수로 돌려놓는 인자이다.

### 디딤돌 2. 복소 계수의 가우스 적분

$\mathrm{Re}\,a>0$ 인 복소수 $a$ 와 임의의 복소수 $b$ 에 대해

$$
\int_{-\infty}^{\infty}e^{-ax^2+bx}\,dx=\sqrt{\frac{\pi}{a}}\;e^{b^2/4a}
$$

이다. 지수를 완전제곱 $-a(x-b/2a)^2+b^2/4a$ 로 고치고, 적분 경로를 복소 평면에서 평행 이동해도 값이 같다는 사실(수학 도구 6의 가우스 함수 변환에서 쓴 것)을 쓴다. $\sqrt{a}$ 는 실수부가 양수인 가지를 고른다. 모멘트는 실수 $a$ 에서 $\int x^2e^{-ax^2}dx=\dfrac{1}{2a}\sqrt{\dfrac{\pi}{a}}$ 이다. 표준 편차 $\sigma$ 인 정규 분포로 쓰면 $\int x^2e^{-x^2/2\sigma^2}dx=\sigma^3\sqrt{2\pi}$ 이다.

#### 디딤 예제 2 — 진동하는 가우스 함수의 적분

$\int_{-\infty}^{\infty}e^{-x^2/4\sigma^2}\cos(qx)\,dx$ 를 구하시오.

**풀이** $\cos qx=\mathrm{Re}\,e^{iqx}$ 이므로 $a=1/4\sigma^2$, $b=iq$ 를 넣는다. $\sqrt{\pi/a}=2\sigma\sqrt{\pi}$, $b^2/4a=-q^2\sigma^2$ 이므로 값은 $2\sigma\sqrt{\pi}\,e^{-\sigma^2q^2}$ 이다. 함수가 $x$ 에서 넓을수록($\sigma$ 가 클수록) $q$ 에 대해 빨리 줄어든다. ⑥과 ⑪의 계산은 이 적분의 반복이다.

### 디딤돌 3. 푸리에 변환의 약속과 파스발 정리

공간에 대한 푸리에 변환은 이 책의 물리학 단원 약속대로 $\tilde f(k)=\int f(x)e^{-ikx}dx$, $f(x)=\frac{1}{2\pi}\int\tilde f(k)e^{ikx}dk$ 이다(수학 도구 6과 같은 꼴). 양자역학에서는 $p=\hbar k$ 로 바꾸고 $2\pi$ 를 양쪽에 고르게 나눈 **대칭 꼴**을 쓴다.

$$
\begin{aligned}
\phi(p)&=\frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty}\psi(x)\,e^{-ipx/\hbar}\,dx\\
\psi(x)&=\frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty}\phi(p)\,e^{ipx/\hbar}\,dp
\end{aligned}
$$

이 꼴의 장점은 **파스발(플랑슈렐) 정리**가 상수 없이 성립한다는 것이다.

$$
\int_{-\infty}^{\infty}\lvert\psi(x)\rvert^2dx=\int_{-\infty}^{\infty}\lvert\phi(p)\rvert^2dp
$$

증명에는 디랙 델타 함수의 적분 표현(수학 도구 8)이 쓰인다. $\int e^{i(p-p')x/\hbar}dx=2\pi\hbar\,\delta(p-p')$ 이므로, 역변환을 두 번 넣으면

$$
\begin{aligned}
\int\lvert\psi\rvert^2dx&=\frac{1}{2\pi\hbar}\iint\phi^*(p')\phi(p)\\
&\qquad\times\left[\int e^{i(p-p')x/\hbar}dx\right]dp\,dp'\\
&=\int\lvert\phi\rvert^2dp
\end{aligned}
$$

이다.

#### 디딤 예제 3 — 이동과 위상은 서로 바뀐다

$\psi(x)$ 의 변환이 $\phi(p)$ 일 때 (1) $\psi(x-a)$ 의 변환, (2) $e^{ip_0x/\hbar}\psi(x)$ 의 변환을 구하시오.

**풀이** (1) $x-a=y$ 로 바꾸면 $\frac{1}{\sqrt{2\pi\hbar}}\int\psi(y)e^{-ip(y+a)/\hbar}dy=e^{-ipa/\hbar}\phi(p)$. (2) $\frac{1}{\sqrt{2\pi\hbar}}\int\psi(x)e^{-i(p-p_0)x/\hbar}dx=\phi(p-p_0)$.

**의미** 위치를 옮기면 운동량 분포 $\lvert\phi\rvert^2$ 는 그대로이고 위상만 바뀐다. 파동 함수에 위상 $e^{ip_0x/\hbar}$ 를 곱하면 운동량 분포 전체가 $p_0$ 만큼 옮겨진다. "가만히 있는 묶음"을 "움직이는 묶음"으로 만드는 방법이 바로 이것이다.

### 디딤돌 4. 교환자 계산 — 연산자를 옮기는 규칙

수학 도구 8에서 $[\hat x,\hat p]=i\hbar$ 를 보았다. 이 하나에서 필요한 교환자가 모두 나온다. 쓰는 규칙은 두 가지이다.

$$
\begin{aligned}
[\hat A,\hat B\hat C]&=[\hat A,\hat B]\hat C+\hat B[\hat A,\hat C]\\
[\hat p,f(\hat x)]&=-i\hbar\,f'(\hat x)
\end{aligned}
$$

둘째 식은 시험 함수 $g$ 에 작용시켜 확인한다. $-i\hbar(fg)'+i\hbar fg'=-i\hbar f'g$ 이다.

#### 디딤 예제 4 — 해밀토니안과 위치의 교환자

$\hat H=\hat p^2/2m+V(\hat x)$ 일 때 $[\hat H,\hat x]$ 와 $[\hat H,\hat p]$ 를 구하시오.

**풀이** $V(\hat x)$ 는 $\hat x$ 와 교환한다. $[\hat p^2,\hat x]=\hat p[\hat p,\hat x]+[\hat p,\hat x]\hat p=-2i\hbar\hat p$ 이므로 $[\hat H,\hat x]=-\dfrac{i\hbar}{m}\hat p$. 운동 에너지 항은 $\hat p$ 와 교환하므로 $[\hat H,\hat p]=[V,\hat p]=-[\hat p,V]=i\hbar V'(\hat x)$. 두 결과가 ⑤에서 에렌페스트 정리의 두 식이 된다.

---

## STEP 3. 📘 핵심 개념

### ① 양자 현상의 실험적 근거 — 한 번에 하나씩 쌓이는 간섭 무늬

물리화학 7 '물질파'에서 데이비슨–거머 실험부터 큰 분자의 간섭까지 파동–입자 이중성의 증거를 모았다. 여기서는 그 가운데 이론의 출발점이 되는 하나, **전자를 한 번에 하나씩 보내는 이중 슬릿 실험**을 정량적으로 다시 읽는다.

실험은 이렇다. 전자선 이중 프리즘(가운데 가는 도선에 전압을 걸어 전자선을 둘로 갈라 겹치게 하는 장치)이나 나노 크기의 이중 슬릿에 전자를 보내고, 화면에서 전자 하나하나가 도착한 자리를 기록한다. 결과는 세 가지로 요약된다.

| 관찰 | 읽어 내는 것 |
|---|---|
| 전자는 언제나 화면의 **한 점**에 도착한다. 반쪽 전자는 없다 | 검출은 입자적이다 |
| 점이 찍히는 자리는 매번 다르고 예측할 수 없다 | 이론이 줄 수 있는 것은 **확률 분포**이다 |
| 점이 많이 쌓이면 간섭 무늬가 된다. 전자 사이 간격이 장치 크기보다 훨씬 커도 그렇다 | 간섭은 전자 하나가 두 경로와 하는 것이다 |

<!-- 그림 요청: 전자 하나씩 쌓이는 이중 슬릿 간섭 무늬 네 칸. 가로로 길쭉한 화면(가로축 y를 무늬 간격 Δy 단위로 −2.5Δy~2.5Δy, 세로는 가로의 1/4)에 무작위 점을 찍되, 점의 가로 분포는 cos²(πy/Δy) × exp[−y²/(2·(1.5Δy)²)]에 비례하는 확률을 따르게 한다. 점의 수는 각각 10개, 200개, 3000개, 50000개. 맨 아래에 같은 축의 확률 밀도 곡선을 함께 그리고 이웃한 두 밝은 무늬 사이를 'Δy'로만 표시한다(수치는 적지 않는다). -->

이 세 관찰을 하나로 묶는 규칙이 **확률 진폭의 덧셈**이다. 슬릿 1을 거쳐 화면의 점 $y$ 에 이르는 진폭을 $\Psi_1(y)$, 슬릿 2를 거치는 진폭을 $\Psi_2(y)$ 라 하면, 두 길을 구별할 수 없을 때 도착 확률 밀도는

$$
\begin{aligned}
P(y)&=\lvert\Psi_1+\Psi_2\rvert^2\\
&=\lvert\Psi_1\rvert^2+\lvert\Psi_2\rvert^2+2\,\mathrm{Re}(\Psi_1^*\Psi_2)
\end{aligned}
$$

이다. 마지막 간섭 항이 무늬를 만든다. 어느 슬릿을 지났는지 기록하는 장치를 붙여 두 경로가 **구별 가능**해지면 간섭 항이 사라져 $P=\lvert\Psi_1\rvert^2+\lvert\Psi_2\rvert^2$ 가 된다. 확률을 더하는 것이 아니라 **진폭을 더한 뒤 제곱한다**는 이 규칙이 고전 확률과 양자 확률을 가르는 핵심이다. 진폭을 더할 수 있으려면 진폭이 따르는 운동 방정식이 **선형**이어야 하고, 간섭 항의 부호가 위치에 따라 바뀌려면 진폭이 **위상**을 가져야 한다. ②의 슈뢰딩거 방정식이 이 두 성질을 갖추고 있다.

무늬 간격은 빛의 이중 슬릿과 같은 기하로 정해진다. 슬릿(또는 두 가상 광원) 사이 거리 $d$, 화면까지 거리 $D$, 드브로이 파장 $\lambda$ 에서 $\Delta y=\lambda D/d$ 이다.

#### 예제 1 — 전자 하나씩 쌓이는 간섭 무늬의 크기

$50.0\ \mathrm{kV}$ 로 가속한 전자를 쓴다. 두 가상 광원 사이 거리 $d=1.0\ \mu\mathrm{m}$, 화면까지 $D=1.5\ \mathrm{m}$ 이고, 전자선 전류는 $1.6\times10^{-16}\ \mathrm{A}$ 이다. (1) 상대론 보정을 넣은 드브로이 파장, (2) 무늬 간격, (3) 연이은 두 전자 사이의 평균 거리를 구하시오. ($m_ec^2=511.0\ \mathrm{keV}$)

**풀이**
(1) $pc=\sqrt{K(K+2m_ec^2)}$ 이므로 $p=\sqrt{2m_eK(1+K/2m_ec^2)}$. $K/2m_ec^2=50.0/1022=0.0489$ 이고
$K=50.0\ \mathrm{keV}=8.01\times10^{-15}\ \mathrm{J}$ 을 넣으면 $p=\sqrt{2m_eK\times1.0489}=1.237\times10^{-22}\ \mathrm{kg\cdot m/s}$, $\lambda=h/p=5.36\times10^{-12}\ \mathrm{m}=5.36\ \mathrm{pm}$.
(2) $\Delta y=\lambda D/d=(5.36\times10^{-12})(1.5)/(1.0\times10^{-6})=8.0\times10^{-6}\ \mathrm{m}=8.0\ \mu\mathrm{m}$. (실제 실험은 이 무늬를 전자 렌즈로 확대해 기록한다.)
(3) 초당 전자 수 $I/e=1.0\times10^3\ \mathrm{s^{-1}}$. 전체 에너지 $561\ \mathrm{keV}$, $\gamma=1.098$ 에서 $v=c\sqrt{1-1/\gamma^2}=0.413c=1.24\times10^8\ \mathrm{m/s}$. 평균 거리는 $v/(I/e)=1.2\times10^5\ \mathrm{m}$, 약 $120\ \mathrm{km}$ 이다.

**의미** 한 전자가 화면에 닿을 때 다음 전자는 아직 120 km 뒤에 있다. 장치 안에는 언제나 전자가 많아야 하나이므로, 쌓인 무늬의 간섭 항은 전자끼리의 상호작용이 아니라 각 전자의 $\Psi_1+\Psi_2$ 에서 나온다. **점검**: 비상대론 값 $1.226\ \mathrm{nm}/\sqrt{50000}=5.48\ \mathrm{pm}$ 보다 약 2 % 짧다. 보정 인자 $\sqrt{1.0489}$ 와 맞는다.

> [!TIP]
> 💡 **어림 요령** — 전자 한 개가 '혼자' 지나가는지는 전자 사이 평균 거리 $v e/I$ 를 장치 길이와 비교하면 된다. 전류가 pA($10^{-12}$ A) 이하이면 전자 현미경 크기의 장치에서는 거의 언제나 혼자이다.

#### ✔ 바로 확인

1. (O/X) 이중 슬릿의 간섭 무늬는 두 전자가 서로 간섭해서 생긴다.
2. 빈칸: 두 경로를 구별할 수 없으면 (    )을 더한 뒤 제곱하고, 구별할 수 있으면 (    )을 더한다.
3. 예제 1에서 가속 전압을 4배로 올리면(비상대론 근사) 무늬 간격은 몇 배가 되는가?

<details>
<summary>정답</summary>

1. X — 전자 사이 거리가 장치보다 훨씬 커도 무늬가 생긴다. 간섭은 한 전자의 두 진폭 사이에서 일어난다.
2. 확률 진폭, 확률
3. $\tfrac12$배 — $\lambda\propto1/\sqrt{V}$ 이고 $\Delta y\propto\lambda$.

</details>

### ② 슈뢰딩거 방정식과 파동 함수의 통계적 해석

#### 방정식과 그 구조

질량 $m$ 인 입자가 퍼텐셜 $V(\mathbf{r},t)$ 속에서 움직일 때, 상태는 **파동 함수**(wave function) $\Psi(\mathbf{r},t)$ 로 나타내고 그 시간 변화는 **슈뢰딩거 방정식**이 정한다.

$$
\begin{aligned}
&i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi\\
&\hat H=-\frac{\hbar^2}{2m}\nabla^2+V(\mathbf{r},t)
\end{aligned}
$$

물리화학 7 '슈뢰딩거 방정식'에서 평면파와 $E=p^2/2m+V$ 로부터 이 꼴에 이르는 길을 따라가 보았다. 방정식은 유도되는 것이 아니라 기본 가설이다. 물리학의 눈으로는 이 방정식의 **구조**가 무엇을 보장하는지가 중요하다.

| 구조 | 결과 |
|---|---|
| $\Psi$ 에 대해 선형 | 해의 중첩도 해이다. ①의 진폭 덧셈이 가능하다 |
| 시간에 대해 1계 | 처음 순간의 $\Psi(\mathbf{r},0)$ 하나가 미래 전체를 정한다. 고전역학에서 위치와 속도를 함께 주어야 하는 것과 다르다 |
| 계수에 $i$ 가 있다 | $\Psi$ 는 복소 함수일 수밖에 없다. 실수 해는 일반적으로 없다 |
| $\hat H$ 가 에르미트 | 정규화가 시간이 지나도 유지된다(아래 증명) |
| $V$ 에 상수 $V_0$ 을 더해도 | $\Psi\to\Psi e^{-iV_0t/\hbar}$ 가 될 뿐 확률은 그대로 — 에너지의 기준점은 관측되지 않는다 |

결정론적인 방정식이 확률적인 예측을 주는 까닭은, 방정식이 결정하는 대상이 입자의 위치가 아니라 **확률 진폭**이기 때문이다. 파동 함수의 시간 변화는 완전히 결정론적이고, 확률은 측정에서 들어온다.

#### 통계적 해석과 정규화

**보른 규칙**에 따라 시각 $t$ 에 입자를 부피 요소 $d^3r$ 안에서 발견할 확률은 $\lvert\Psi(\mathbf{r},t)\rvert^2d^3r$ 이다. $\rho(\mathbf{r},t)=\lvert\Psi\rvert^2$ 을 **확률 밀도**라 하고, 입자는 어딘가에 반드시 있으므로 **정규화**(규격화라고도 한다) 조건

$$
\int\lvert\Psi(\mathbf{r},t)\rvert^2d^3r=1
$$

을 붙인다. 3차원에서 $\Psi$ 의 단위는 $\mathrm{m^{-3/2}}$, 1차원에서는 $\mathrm{m^{-1/2}}$ 이다. 허용되는 파동 함수의 조건(단일값, 연속, 제곱 적분 가능)과 전체 위상의 자유는 물리화학 7에서 정리했다.

#### 정규화는 시간이 지나도 유지된다 — 에르미트성의 증명

정규화를 $t=0$ 에 한 번 맞추면 그 뒤에도 맞아야 한다. 그렇지 않으면 통계적 해석이 무너진다. 이것은 슈뢰딩거 방정식이 보장해야 할 성질이다.

**1단계** 방정식과 그 켤레 $-i\hbar\,\partial_t\Psi^*=(\hat H\Psi)^*$ 를 써서

$$
\begin{aligned}
&\frac{d}{dt}\int\Psi^*\Psi\,d^3r\\
&=\frac{1}{i\hbar}\int\Big[\Psi^*(\hat H\Psi)-(\hat H\Psi)^*\Psi\Big]d^3r
\end{aligned}
$$

**2단계** $V$ 가 실수이면 $\Psi^*V\Psi-(V\Psi)^*\Psi=0$ 이다. 운동 에너지 항은 그린 항등식 $f^*\nabla^2g-g\nabla^2f^*=\nabla\cdot(f^*\nabla g-g\nabla f^*)$ 와 발산 정리로 무한히 먼 곳의 면적분이 되어 사라진다(디딤돌 1).

**결과** 임의의 정규화 가능한 $f$, $g$ 에 대해 $\int f^*(\hat Hg)\,d^3r=\int(\hat Hf)^*g\,d^3r$ 이 성립하고(이런 연산자를 **에르미트** 연산자라 한다. 일반 이론은 「양자역학의 형식 체계」), 이 성질 때문에 $\dfrac{d}{dt}\int\lvert\Psi\rvert^2d^3r=0$ 이다.

**적용 한계** $V$ 에 허수부가 있으면 이 증명이 깨진다. 실제로 핵물리에서는 흡수(입자가 다른 통로로 사라지는 것)를 나타내려고 일부러 복소 퍼텐셜을 쓴다(문제 13).

#### 예제 2 — 정규화와 확률

$\psi(x)=Ax\,e^{-x^2/2b^2}$ ($b=0.10\ \mathrm{nm}$)으로 나타내는 1차원 상태가 있다. (1) $A$ 를 구하시오. (2) $\lvert x\rvert<b$ 에서 발견할 확률을 구하시오. (3) 확률 밀도가 가장 큰 자리를 구하시오.

**풀이**
(1) 디딤돌 2에서 $\int x^2e^{-x^2/b^2}dx=\dfrac{\sqrt{\pi}}{2}b^3$ 이므로 $A=\left(\dfrac{2}{\sqrt{\pi}\,b^3}\right)^{1/2}=1.06\times10^{15}\ \mathrm{m^{-3/2}}$.
(2) $u=x/b$ 로 바꾸면 $P=\dfrac{2}{\sqrt{\pi}}\displaystyle\int_{-1}^{1}u^2e^{-u^2}du$. 부분 적분으로 $\int_{-1}^1u^2e^{-u^2}du=-e^{-1}+\frac{\sqrt\pi}{2}\mathrm{erf}(1)$ 이므로 $P=\mathrm{erf}(1)-\dfrac{2}{\sqrt\pi}e^{-1}=0.8427-0.4151=0.428$.
(3) $\rho\propto x^2e^{-x^2/b^2}$ 를 미분해 0으로 두면 $2x(1-x^2/b^2)=0$, 최대는 $x=\pm b=\pm0.10\ \mathrm{nm}$.

**의미** 가장 그럴듯한 자리가 $\pm b$ 인데도 $\lvert x\rvert<b$ 의 확률은 절반에 못 미친다. 분포의 꼬리가 바깥으로 길기 때문이다. 단위 점검: $A^2$ 의 단위 $\mathrm{m^{-3}}$ 에 $x^2$ 의 $\mathrm{m^2}$ 이 곱해져 $\rho$ 는 $\mathrm{m^{-1}}$ 이다.

#### ✔ 바로 확인

1. (O/X) 슈뢰딩거 방정식은 시간에 대해 1계이므로 처음 파동 함수만 주면 미래가 정해진다.
2. 빈칸: 정규화가 시간에 따라 유지되는 것은 해밀토니안이 (    ) 연산자이기 때문이다.
3. 퍼텐셜 전체에 $V_0=2.0\ \mathrm{eV}$ 를 더하면 정상 상태의 확률 밀도는 어떻게 되는가?

<details>
<summary>정답</summary>

1. O — 고전역학과 달리 '처음 속도'를 따로 줄 필요가 없다. 그 정보는 $\Psi$ 의 위상에 들어 있다(⑥·⑦).
2. 에르미트
3. 그대로이다 — 파동 함수에 위상 $e^{-iV_0t/\hbar}$ 가 곱해질 뿐이다.

</details>

### ③ 확률 흐름 밀도와 연속 방정식

②에서 전체 확률이 보존됨을 보였다. 그런데 보존에는 더 강한 꼴이 있다. 전하가 한 곳에서 사라지고 멀리 떨어진 다른 곳에서 동시에 나타나는 일은 없다. 전하는 **흘러서** 옮겨 가고, 이것을 연속 방정식 $\partial\rho_e/\partial t+\nabla\cdot\mathbf{J}=0$ 이 나타낸다. 확률도 그렇다는 것을 보이자.

#### 연속 방정식의 유도

$\rho=\Psi^*\Psi$ 를 시간으로 미분하고 슈뢰딩거 방정식과 그 켤레를 넣으면 $V$ 항은 상쇄되고 라플라시안 항만 남는다.

$$
\begin{aligned}
\frac{\partial\rho}{\partial t}
&=\frac{i\hbar}{2m}\left(\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^*\right)\\
&=\frac{i\hbar}{2m}\nabla\cdot\left(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\right)
\end{aligned}
$$

둘째 줄은 $\nabla\cdot(\Psi^*\nabla\Psi)=\nabla\Psi^*\cdot\nabla\Psi+\Psi^*\nabla^2\Psi$ 에서 첫 항이 켤레 쪽과 상쇄되기 때문이다. 그러므로

> [!IMPORTANT]
> **연속 방정식과 확률 흐름 밀도**
> $$
> \begin{aligned}
> &\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf{j}=0\\
> &\mathbf{j}=\frac{\hbar}{m}\,\mathrm{Im}\left(\Psi^*\nabla\Psi\right)
> \end{aligned}
> $$
> $\mathbf{j}$ 를 **확률 흐름 밀도**(probability current density)라 한다. 3차원에서 단위는 $\mathrm{m^{-2}\,s^{-1}}$ (1차원에서는 $\mathrm{s^{-1}}$).

임의의 영역 $\Omega$ 에 대해 적분하고 발산 정리를 쓰면 $\dfrac{d}{dt}\displaystyle\int_\Omega\rho\,d^3r=-\oint_{\partial\Omega}\mathbf{j}\cdot d\mathbf{a}$ 이다. 영역 안의 확률은 경계를 지나는 흐름만큼만 줄어든다. 1차원에서는 구간 $[a,b]$ 의 확률 변화율이 $j(a)-j(b)$, 즉 들어온 흐름 빼기 나간 흐름이다. 전하 $q$ 인 입자라면 $q\mathbf{j}$ 가 전류 밀도의 기댓값이다.

<!-- 그림 요청: 1차원 연속 방정식의 뜻. 가로축 x, 위 칸에 확률 밀도 곡선 ρ(x)(가우스 모양, 중심 x=0, 표준 편차 1)과 구간 [a,b]=[0.5,1.5]를 옅게 칠한 띠, 아래 칸에 같은 x축의 j(x) = v₀ρ(x) 곡선(t = 0의 최소 불확정 묶음처럼 위상이 kx뿐인 순간에는 j가 ρ에 정확히 비례하는 양의 곡선, v₀ = 1로 둔다). 구간 왼쪽 끝 a에 '들어오는 흐름 j(a)' 화살표, 오른쪽 끝 b에 '나가는 흐름 j(b)' 화살표, 식 dP/dt = j(a) − j(b)를 적는다. -->

#### 흐름을 속도장으로 읽기

파동 함수를 크기와 위상으로 나누어 $\Psi=\sqrt{\rho}\,e^{iS/\hbar}$ ($S$ 는 실수 함수)로 쓰면 $\Psi^*\nabla\Psi=\tfrac12\nabla\rho+\dfrac{i}{\hbar}\rho\nabla S$ 이므로

$$
\begin{aligned}
&\mathbf{j}=\rho\,\frac{\nabla S}{m}\equiv\rho\,\mathbf{v}(\mathbf{r},t)\\
&\mathbf{v}=\frac{\nabla S}{m}
\end{aligned}
$$

이다. 확률은 **위상의 기울기**가 정하는 속도장 $\mathbf{v}$ 를 따라 흐르는 유체처럼 움직인다. 여기서 세 가지가 곧바로 나온다.

| 파동 함수 | 확률 흐름 | 뜻 |
|---|---|---|
| 실수 함수(또는 실수 × 상수 위상) | $\mathbf{j}=0$ | 위상의 기울기가 없으면 흐르지 않는다. 속박 상태의 실수 고유 함수가 이 경우 |
| 평면파 $Ae^{i\mathbf{k}\cdot\mathbf{r}}$ | $\lvert A\rvert^2\hbar\mathbf{k}/m$ | 밀도 × 고전 속도 $\mathbf{p}/m$ |
| $Ae^{ikx}+Be^{-ikx}$ | $\dfrac{\hbar k}{m}(\lvert A\rvert^2-\lvert B\rvert^2)$ | 오른쪽 흐름 빼기 왼쪽 흐름. 간섭 항은 흐름에 들어가지 않는다(예제 4) |
| 구면파 $Ae^{ikr}/r$ | $\dfrac{\hbar k}{m}\dfrac{\lvert A\rvert^2}{r^2}\hat{\mathbf{r}}$ | 구면을 지나는 전체 흐름이 $r$ 에 무관(문제 9) |

평면파 줄의 결과는 「1차원 퍼텐셜 문제」에서 반사·투과 계수를 흐름의 비로 정의하는 근거가 되고, 구면파 줄은 「산란 이론과 양자역학의 기초 문제」에서 단면적을 정의하는 근거가 된다. $\mathbf{v}=\nabla S/m$ 은 고전역학 9 STEP 5의 해밀턴–야코비 방정식에서 운동량이 $\nabla S$ 인 것과 같은 꼴이다.

#### 예제 3 — 전자선의 확률 흐름과 전류 밀도

$100\ \mathrm{eV}$ 전자선이 전류 밀도 $1000\ \mathrm{A/m^2}$ (= $1\ \mathrm{mA/mm^2}$)로 진행한다. 전자선을 평면파 $Ae^{ikx}$ 로 나타내고 $\lvert A\rvert^2$ 을 전자의 수 밀도로 해석할 때 (1) 전자의 속력과 파장, (2) $\lvert A\rvert^2$, (3) 전자 사이의 평균 거리를 구하시오.

**풀이**
(1) $v=\sqrt{2K/m_e}=\sqrt{2(100)(1.602\times10^{-19})/9.109\times10^{-31}}=5.93\times10^6\ \mathrm{m/s}$, $\lambda=h/m_ev=0.123\ \mathrm{nm}$.
(2) 전류 밀도는 $J=e\,j=e\lvert A\rvert^2v$ 이므로 $\lvert A\rvert^2=\dfrac{J}{ev}=\dfrac{1000}{(1.602\times10^{-19})(5.93\times10^6)}=1.05\times10^{15}\ \mathrm{m^{-3}}$.
(3) $n^{-1/3}=(1.05\times10^{15})^{-1/3}=9.8\times10^{-6}\ \mathrm{m}\approx10\ \mu\mathrm{m}$.

**의미** 평면파 하나로 전자 한 개를 나타낼 때는 $\lvert A\rvert^2$ 이 정규화될 수 없지만(⑩), 많은 전자가 같은 상태로 날아가는 빔에서는 '단위 부피당 전자 수'로 읽으면 된다. 전자 사이 거리 $10\ \mu\mathrm{m}$ 는 파장의 약 $8\times10^4$ 배이다. 전자끼리의 쿨롱 상호작용을 무시하고 한 입자의 파동 함수로 빔을 기술해도 되는 까닭이다.

#### 예제 4 — 부분 반사된 파동의 밀도와 흐름

$\psi(x)=e^{ikx}+0.6\,e^{-ikx}$ (정규화 상수는 생략)이다. (1) 확률 밀도의 최댓값과 최솟값의 비, (2) 확률 흐름, (3) 밀도가 최대·최소인 자리에서의 국소 속도 $v=j/\rho$ 를 $\hbar k/m$ 단위로 구하시오.

**풀이**
(1) $\rho=1+0.36+1.2\cos2kx$. 최대 $2.56$, 최소 $0.16$, 비는 $16$.
(2) 위 표의 공식에서 $j=\dfrac{\hbar k}{m}(1-0.36)=0.64\,\dfrac{\hbar k}{m}$. 직접 확인하면 $\psi^*\psi'=ik[0.64+0.6(e^{2ikx}-e^{-2ikx})]=0.64ik-1.2k\sin2kx$ 이다. 간섭 항은 실수부에만 들어가고, 허수부는 $0.64k$ 로 $x$ 에 무관하다.
(3) 밀도 최대에서 $v=0.64/2.56=0.25$, 최소에서 $v=0.64/0.16=4.0$ ($\hbar k/m$ 단위).

**점검** 정상 상태이므로 $\partial\rho/\partial t=0$ 이고, 연속 방정식에 따라 $j$ 는 $x$ 에 무관해야 한다. 결과가 그렇다. 반사가 없으면($0.6\to0$) $j=\hbar k/m$ 으로 돌아온다.

**의미** 흐름은 어디서나 같은데 밀도가 출렁이므로, 밀도가 낮은 곳에서 확률이 '빨리' 지나간다. 좁은 강폭에서 물살이 빨라지는 것과 같다. 국소 속도가 $\hbar k/m$ 의 4배가 된다고 입자가 그 속력으로 측정된다는 뜻은 아니다. 운동량을 재면 $+\hbar k$ 와 $-\hbar k$ 만 나온다(⑥). $\mathbf{v}=\nabla S/m$ 은 확률 유체의 속도이지, 한 번의 측정값이 아니다.

<!-- 그림 요청: 예제 4의 정상파 섞인 진행파. 가로축 kx (0~4π), 위 칸에 ρ(x) = 1.36 + 1.2cos(2kx) 곡선(최대 2.56, 최소 0.16 표시), 가운데 칸에 j = 0.64 (가로 직선, 단위 ħk/m), 아래 칸에 국소 속도 v = j/ρ 곡선(최소 0.25, 최대 4.0 표시). 세 칸의 x축을 맞춘다. -->

#### ✔ 바로 확인

1. (O/X) 실수 파동 함수 $\psi(x)=Ne^{-x^2}$ 의 확률 흐름은 0이다.
2. 1차원에서 구간 $[a,b]$ 의 확률 변화율을 $j$ 로 쓰시오.
3. $\psi=e^{ikx}+e^{-ikx}$ 의 흐름은?
4. 빈칸: $\Psi=\sqrt{\rho}\,e^{iS/\hbar}$ 일 때 확률 유체의 속도장은 $\mathbf{v}=(\quad)$ 이다.

<details>
<summary>정답</summary>

1. O — $\mathrm{Im}(\psi^*\psi')=0$.
2. $\dfrac{dP_{[a,b]}}{dt}=j(a)-j(b)$
3. 0 — 정상파는 오른쪽·왼쪽 흐름이 같다.
4. $\nabla S/m$

</details>

### ④ 기댓값과 연산자 — 위치·운동량·에너지

#### 위치의 기댓값과 운동량 연산자의 정체

같은 상태로 준비한 많은 계에서 위치를 재어 평균하면 **기댓값** $\langle x\rangle=\int x\lvert\Psi\rvert^2dx$ 를 얻는다. 함수 $f(x)$ 의 기댓값도 $\langle f\rangle=\int f(x)\lvert\Psi\rvert^2dx$ 이다. 운동량은 어떻게 평균할까? 물리화학 7에서는 평면파가 $p=\hbar k$ 를 고유값으로 돌려준다는 데서 $\hat p=-i\hbar\,\partial/\partial x$ 를 얻었다. 여기서는 연속 방정식으로 그 연산자를 **이끌어 내 보자.** 고전적으로 $p=m\,dx/dt$ 이므로 $m\,d\langle x\rangle/dt$ 를 계산한다.

$$
\begin{aligned}
m\frac{d\langle x\rangle}{dt}
&=m\int x\frac{\partial\rho}{\partial t}dx=-m\int x\frac{\partial j}{\partial x}dx\\
&=m\int j\,dx=\hbar\,\mathrm{Im}\!\int\Psi^*\frac{\partial\Psi}{\partial x}dx
\end{aligned}
$$

첫 줄에서 연속 방정식을, 둘째 줄에서 부분 적분(경계항 0)을 썼다. 디딤 예제 1에 따라 $\int\Psi^*\Psi'dx$ 는 순허수이므로 $\hbar\,\mathrm{Im}\int\Psi^*\Psi'dx=-i\hbar\int\Psi^*\Psi'dx$ 이다. 따라서

$$
\begin{aligned}
\langle p\rangle&\equiv m\frac{d\langle x\rangle}{dt}\\
&=\int\Psi^*\left(-i\hbar\frac{\partial}{\partial x}\right)\Psi\,dx
\end{aligned}
$$

운동량의 기댓값은 $\Psi^*$ 와 $\Psi$ 사이에 $-i\hbar\,\partial_x$ 를 끼워 적분한 것이다. 확률이 흐르는 정도($\int j\,dx$)가 곧 평균 운동량이다.

#### 일반 규칙과 순서 문제

고전적인 양 $Q(x,p)$ 의 기댓값은 $p$ 를 $\hat p$ 로 바꾼 연산자를 끼워 $\langle Q\rangle=\int\Psi^*\hat Q\Psi\,dx$ 로 계산한다. 다만 $x$ 와 $p$ 의 곱은 순서가 문제된다. $\int\Psi^*(\hat x\hat p-\hat p\hat x)\Psi\,dx=i\hbar$ 이므로 $\langle xp\rangle$ 는 실수가 아니다. 측정값에 대응하는 양은 대칭화한 $\tfrac12(\hat x\hat p+\hat p\hat x)$ 이고, 그 기댓값은 실수이다. ⑩에서 이 양이 묶음의 퍼짐을 정한다.

에너지의 기댓값은 $\langle H\rangle=\langle T\rangle+\langle V\rangle$ 이고, 운동 에너지는 부분 적분으로 늘 쓰기 좋은 꼴로 바꿀 수 있다.

$$
\begin{aligned}
\langle T\rangle&=-\frac{\hbar^2}{2m}\int\Psi^*\Psi''dx\\
&=\frac{\hbar^2}{2m}\int\lvert\Psi'\rvert^2dx\ \ge0
\end{aligned}
$$

| 양 | 위치 공간에서의 계산 | 비고 |
|---|---|---|
| $\langle x^n\rangle$ | $\int x^n\lvert\Psi\rvert^2dx$ | |
| $\langle p\rangle$ | $-i\hbar\int\Psi^*\Psi'dx=m\int j\,dx$ | 실수(디딤 예제 1) |
| $\langle p^2\rangle$ | $\hbar^2\int\lvert\Psi'\rvert^2dx$ | 언제나 $\ge0$ |
| $\langle T\rangle$ | $\langle p^2\rangle/2m$ | |
| 분산 | $\sigma_x^2=\langle x^2\rangle-\langle x\rangle^2$, $\sigma_p^2=\langle p^2\rangle-\langle p\rangle^2$ | ⑦의 불확정성 |

> [!TIP]
> 💡 **요령** — 파동 함수에 뾰족점이 있으면 $\Psi''$ 에 델타 함수가 숨는다. $e^{-\lvert x\rvert/a}$ 는 $x=0$ 에서 $\Psi''$ 이 $-\frac{2}{a}\delta(x)\Psi(0)$ 을 품는다. $\langle p^2\rangle$ 을 $\hbar^2\int\lvert\Psi'\rvert^2dx$ 로 계산하면 이 함정을 피한다.

#### 예제 5 — 움직이는 지수 묶음의 기댓값

$\psi(x)=a^{-1/2}e^{-\lvert x\rvert/a}e^{ik_0x}$ 에서 $\langle x\rangle$, $\langle x^2\rangle$, $\langle p\rangle$, $\langle p^2\rangle$, $\sigma_x\sigma_p$ 를 구하고, 확률 흐름이 어떤 꼴인지 쓰시오.

**풀이**
$\lvert\psi\rvert^2=a^{-1}e^{-2\lvert x\rvert/a}$ 는 짝함수이므로 $\langle x\rangle=0$. $\langle x^2\rangle=\dfrac{2}{a}\displaystyle\int_0^\infty x^2e^{-2x/a}dx=\dfrac{2}{a}\cdot\dfrac{2}{(2/a)^3}=\dfrac{a^2}{2}$.
$\psi'=\left(-\dfrac{\mathrm{sgn}\,x}{a}+ik_0\right)\psi$ 이므로 $\psi^*\psi'=\left(-\dfrac{\mathrm{sgn}\,x}{a}+ik_0\right)\lvert\psi\rvert^2$. 첫 항은 홀함수라 적분이 0이고 $\langle p\rangle=-i\hbar(ik_0)=\hbar k_0$.
$\lvert\psi'\rvert^2=\left(\dfrac{1}{a^2}+k_0^2\right)\lvert\psi\rvert^2$ 이므로 $\langle p^2\rangle=\hbar^2\left(k_0^2+\dfrac{1}{a^2}\right)$, $\sigma_p=\hbar/a$.
$\sigma_x\sigma_p=\dfrac{a}{\sqrt2}\cdot\dfrac{\hbar}{a}=\dfrac{\hbar}{\sqrt2}\approx0.707\hbar$. 흐름은 $j=\dfrac{\hbar}{m}\mathrm{Im}(\psi^*\psi')=\dfrac{\hbar k_0}{m}\lvert\psi\rvert^2$ 이다.

**의미** 실수 함수에 $e^{ik_0x}$ 를 곱하면 모양($\lvert\psi\rvert^2$, $\sigma_x$, $\sigma_p$)은 그대로이고 평균 운동량만 $\hbar k_0$ 가 된다(디딤 예제 3). 이때 확률 유체는 어디서나 같은 속도 $\hbar k_0/m$ 으로 흐른다. 불확정성 곱 $0.707\hbar$ 는 하한 $0.5\hbar$ 보다 크다. 하한을 채우는 모양은 ⑦에서 찾는다.

#### ✔ 바로 확인

1. (O/X) 실수 파동 함수의 $\langle p\rangle$ 은 언제나 0이다.
2. $\psi$ 를 $\psi e^{ik_0x}$ 로 바꾸면 $\langle p^2\rangle$ 은 얼마만큼 변하는가? ($\langle p\rangle$ 이 처음에 0이라 하자.)
3. 빈칸: $\int\Psi^*(\hat x\hat p-\hat p\hat x)\Psi\,dx=(\quad)$.

<details>
<summary>정답</summary>

1. O — $\int\psi\psi'dx=\tfrac12[\psi^2]=0$ 이므로 흐름도 평균 운동량도 없다.
2. $\hbar^2k_0^2$ 만큼 늘어난다 — $\langle p^2\rangle=\sigma_p^2+\langle p\rangle^2$ 에서 $\sigma_p$ 는 그대로.
3. $i\hbar$

</details>

### ⑤ 에렌페스트 정리 — 기댓값은 언제 뉴턴 법칙을 따르는가

#### 기댓값의 시간 미분

시간에 따라 변할 수 있는 연산자 $\hat Q$ 의 기댓값을 미분하고, 슈뢰딩거 방정식 $\partial_t\Psi=\hat H\Psi/i\hbar$ 와 그 켤레를 넣는다.

$$
\begin{aligned}
\frac{d\langle Q\rangle}{dt}
&=\int\left[\frac{\partial\Psi^*}{\partial t}\hat Q\Psi+\Psi^*\hat Q\frac{\partial\Psi}{\partial t}\right]dx\\
&\quad+\left\langle\frac{\partial\hat Q}{\partial t}\right\rangle\\
&=\frac{1}{i\hbar}\int\Big[\Psi^*\hat Q\hat H\Psi-(\hat H\Psi)^*\hat Q\Psi\Big]dx\\
&\quad+\left\langle\frac{\partial\hat Q}{\partial t}\right\rangle
\end{aligned}
$$

②에서 보인 에르미트성 $\int(\hat H\Psi)^*(\hat Q\Psi)dx=\int\Psi^*\hat H\hat Q\Psi\,dx$ 를 쓰면

> [!IMPORTANT]
> **기댓값의 운동 방정식**
> $$
> \frac{d\langle Q\rangle}{dt}=\frac{1}{i\hbar}\big\langle[\hat Q,\hat H]\big\rangle+\left\langle\frac{\partial\hat Q}{\partial t}\right\rangle
> $$

고전역학 9의 $\dfrac{df}{dt}=\{f,H\}+\dfrac{\partial f}{\partial t}$ 와 나란히 놓으면 푸아송 괄호 $\{f,H\}$ 자리에 $[\hat Q,\hat H]/i\hbar$ 가 들어간 꼴이다. 고전역학 9에서 '대응'으로만 보았던 규칙이 기댓값의 운동 방정식에서 실제로 성립한다. 그 결과 $\hat H$ 와 교환하는(그리고 시간을 드러내지 않는) 연산자의 기댓값은 보존된다. 시간에 무관한 $\hat H$ 자신이 그렇다. $\langle H\rangle$ 은 일정하다.

#### 에렌페스트 정리

$\hat Q=\hat x$ 와 $\hat Q=\hat p$ 를 넣고 디딤 예제 4의 교환자 $[\hat x,\hat H]=i\hbar\hat p/m$, $[\hat p,\hat H]=-i\hbar V'(\hat x)$ 를 쓰면

$$
\begin{aligned}
&\frac{d\langle x\rangle}{dt}=\frac{\langle p\rangle}{m}\\
&\frac{d\langle p\rangle}{dt}=-\left\langle\frac{\partial V}{\partial x}\right\rangle
\end{aligned}
$$

이것이 **에렌페스트 정리**(Ehrenfest theorem)이다. 첫 식은 ④에서 연속 방정식으로 이미 보았다. 둘째 식은 "평균 운동량은 평균 힘으로 변한다"이다. 3차원에서는 $d\langle\mathbf{p}\rangle/dt=-\langle\nabla V\rangle$ 이다.

#### 고전 극한 — 평균 힘과 평균 자리의 힘은 다르다

두 식을 합치면 $m\,d^2\langle x\rangle/dt^2=\langle F(x)\rangle$ 이다. 묶음의 중심 $X=\langle x\rangle$ 가 뉴턴 법칙 $m\ddot X=F(X)$ 를 따르려면 $\langle F(x)\rangle=F(\langle x\rangle)$ 이어야 하는데, 일반적으로는 그렇지 않다. $F$ 를 $X$ 둘레로 전개해 평균하면 1차 항은 $\langle x-X\rangle=0$ 으로 사라지고

$$
\langle F(x)\rangle=F(X)+\frac12F''(X)\,\sigma_x^2+\cdots
$$

이다. 따라서

| 경우 | 중심의 운동 |
|---|---|
| $F''=0$: 자유 입자, 균일한 힘, 조화 퍼텐셜 | **정확히** 고전 궤도 — 묶음의 모양과 무관 |
| 묶음의 폭이 힘이 변하는 길이보다 훨씬 작다: $\sigma_x^2\lvert F''\rvert\ll\lvert F\rvert$ | 근사적으로 고전 궤도 |
| 묶음이 퍼져 그 조건이 깨진다, 또는 묶음이 갈라진다(장벽에서 일부 반사) | 중심은 고전 궤도를 따르지 않는다 |

거시적 물체에서 고전역학이 성립하는 까닭은 질량이 커서 묶음이 아주 좁게 유지되기 때문이다(⑪에서 퍼짐 시간을 계산한다). 에렌페스트 정리 자체는 언제나 정확하고, 고전 극한은 그 위에 **폭에 대한 조건**이 붙어야 얻어진다.

정상 상태에서는 모든 기댓값이 일정하므로(⑧) $\langle p\rangle=0$ 이고 $\langle V'\rangle=0$ 이다. 평균적으로 힘이 균형을 이룬다.

#### 예제 6 — 사차 퍼텐셜에서 평균 힘의 양자 보정

$V(x)=\lambda x^4$ ($\lambda>0$) 속에서 중심 $X$, 표준 편차 $\sigma$ 인 가우스 꼴 확률 분포의 묶음을 생각하자. (1) $\langle F\rangle$ 을 정확히 구하시오. (2) $\sigma/X=0.10$, $0.50$ 일 때 $\langle F\rangle/F(X)$ 를 구하시오. (3) 같은 계산을 $V=\tfrac12m\omega^2x^2$ 에 하면?

**풀이**
(1) $F=-4\lambda x^3$. $x=X+u$ ($u$ 는 평균 0, 분산 $\sigma^2$ 인 정규 분포)로 쓰면 $\langle x^3\rangle=X^3+3X\langle u^2\rangle+\langle u^3\rangle=X^3+3X\sigma^2$ (홀수 모멘트는 0). 따라서 $\langle F\rangle=-4\lambda X^3\left(1+3\sigma^2/X^2\right)$. 전개식의 $\tfrac12F''\sigma^2=-12\lambda X\sigma^2$ 와 같다(이 경우 전개가 정확히 끊긴다).
(2) $1+3(0.10)^2=1.03$, $1+3(0.50)^2=1.75$.
(3) $F=-m\omega^2x$ 는 1차 함수이므로 $\langle F\rangle=-m\omega^2X$ 로 보정이 없다.

**의미** 폭이 중심 거리의 10 %이면 평균 힘이 3 % 크다. 묶음의 중심은 고전 입자보다 조금 '더 강한' 복원력을 느껴 더 빨리 진동한다. 조화 진동자에서만 묶음의 중심이 모양과 무관하게 고전 진동을 정확히 따라 하며, 「조화 진동자와 연산자 방법」의 결맞는 상태가 그 극단이다.

<!-- 그림 요청: 에렌페스트 정리의 고전 극한. 가로축 x(−2~2), V(x) = x⁴ 곡선(세로 0~4), 그 위에 중심 X = 1.0, 표준 편차 0.5인 가우스 확률 분포를 V 위에 반투명하게 그린다. 아래 칸에 힘 F(x) = −4x³ 곡선과, X = 1.0에서의 F(X) = −4 (점)과 평균 힘 ⟨F⟩ = −7 (점)을 서로 다른 색으로 표시하고 "⟨F⟩ ≠ F(⟨x⟩)"라고 적는다. -->

#### ✔ 바로 확인

1. (O/X) 에렌페스트 정리에 따르면 묶음의 중심은 언제나 고전 궤도를 따른다.
2. 균일한 중력장($V=mgx$)에서 $\langle x\rangle(t)$ 는 묶음의 모양에 따라 달라지는가?
3. 빈칸: $\hat H$ 가 시간에 무관하면 $d\langle H\rangle/dt=(\quad)$ 이다.

<details>
<summary>정답</summary>

1. X — $\langle F(x)\rangle=F(\langle x\rangle)$ 일 때만 그렇다. 정확히 성립하는 것은 $F$ 가 $x$ 의 1차 함수 이하일 때이다.
2. 달라지지 않는다 — $\langle x\rangle=x_0+v_0t-\tfrac12gt^2$ (힘이 상수).
3. 0 — $[\hat H,\hat H]=0$.

</details>

### ⑥ 운동량 공간의 파동 함수

#### 운동량의 확률 분포

위치를 재면 $\lvert\Psi(x)\rvert^2$ 의 분포를 얻는다. 운동량을 재면 어떤 분포를 얻을까? 운동량 연산자의 고유 함수는 평면파이다. 디딤돌 3의 정규화를 따라

$$
\begin{aligned}
&\psi_p(x)=\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\\
&\hat p\,\psi_p=p\,\psi_p
\end{aligned}
$$

로 두면, 임의의 $\psi$ 는 이 고유 함수들의 '연속 중첩' $\psi(x)=\int\phi(p)\psi_p(x)\,dp$ 로 쓸 수 있고, 그 계수가 푸리에 변환

$$
\begin{aligned}
\phi(p)&=\int\psi_p^*(x)\,\psi(x)\,dx\\
&=\frac{1}{\sqrt{2\pi\hbar}}\int\psi(x)\,e^{-ipx/\hbar}dx
\end{aligned}
$$

이다. 물리화학 7의 전개 $\psi=\sum c_n\varphi_n$ 에서 $\lvert c_n\rvert^2$ 이 측정 확률이었던 것처럼, 연속 고유값에서는 **$\lvert\phi(p)\rvert^2dp$ 가 운동량이 $p$ 와 $p+dp$ 사이로 측정될 확률**이다. 파스발 정리가 $\int\lvert\phi\rvert^2dp=1$ 을 보장한다. $\phi(p)$ 를 **운동량 공간의 파동 함수**라 하고, 시간에 따라 변하면 $\Phi(p,t)$ 로 쓴다. $\psi$ 와 $\phi$ 는 같은 상태를 두 가지 '좌표'로 쓴 것이고 정보의 양은 같다.

두 공간에서 연산자는 서로 자리를 바꾼다. $\hat p\psi=-i\hbar\psi'$ 를 변환하면 부분 적분으로 $p\,\phi(p)$ 가 되고, $x\psi$ 를 변환하면 $i\hbar\,\partial\phi/\partial p$ 가 된다.

| | 위치 공간 $\psi(x)$ | 운동량 공간 $\phi(p)$ |
|---|---|---|
| $\hat x$ | $x$ 곱하기 | $i\hbar\,\partial/\partial p$ |
| $\hat p$ | $-i\hbar\,\partial/\partial x$ | $p$ 곱하기 |
| $\langle p\rangle$ | $-i\hbar\int\psi^*\psi'dx$ | $\int p\lvert\phi\rvert^2dp$ |
| 자유 입자의 $\hat H$ | $-\dfrac{\hbar^2}{2m}\dfrac{\partial^2}{\partial x^2}$ | $\dfrac{p^2}{2m}$ 곱하기 |

마지막 줄이 중요하다. 자유 입자의 슈뢰딩거 방정식은 운동량 공간에서 미분방정식이 아니라 곱셈이 되어 바로 풀린다(⑩). 3차원에서는 $\phi(\mathbf{p})=(2\pi\hbar)^{-3/2}\int\psi(\mathbf{r})e^{-i\mathbf{p}\cdot\mathbf{r}/\hbar}d^3r$ 이다. 원자 속 전자의 운동량 분포는 빠른 전자로 원자의 전자를 때려 내고 두 전자의 운동량을 함께 재는 실험((e,2e) 분광)으로 실제로 측정되며, 수소 바닥 상태의 측정 분포는 이 변환의 예측과 잘 맞는다.

#### 예제 7 — 지수 묶음의 운동량 분포

$\psi(x)=a^{-1/2}e^{-\lvert x\rvert/a}$ 에 대해 (1) $\phi(p)$ 를 구하고 정규화를 확인하시오. (2) 운동량을 쟀을 때 $\lvert p\rvert<\hbar/a$ 일 확률을 구하시오. (3) $a=a_0=0.0529\ \mathrm{nm}$ 인 전자에서 $\hbar/a$ 에 해당하는 속력을 구하시오.

**풀이**
(1) $\displaystyle\int_{-\infty}^{\infty}e^{-\lvert x\rvert/a}e^{-ipx/\hbar}dx=\frac{1}{1/a+ip/\hbar}+\frac{1}{1/a-ip/\hbar}=\frac{2a}{1+(pa/\hbar)^2}$ 이므로
$\phi(p)=\sqrt{\dfrac{2a}{\pi\hbar}}\,\dfrac{1}{1+(pa/\hbar)^2}$. $u=pa/\hbar$ 로 바꾸면 $\int\lvert\phi\rvert^2dp=\dfrac{2}{\pi}\displaystyle\int\frac{du}{(1+u^2)^2}=\frac{2}{\pi}\cdot\frac{\pi}{2}=1$.
(2) $\displaystyle\int\frac{du}{(1+u^2)^2}=\frac{u}{2(1+u^2)}+\frac12\arctan u$ 이므로 $P=\dfrac{2}{\pi}\left[\dfrac14+\dfrac{\pi}{8}\right]\times2=\dfrac12+\dfrac1\pi=0.818$.
(3) $\hbar/a_0=1.055\times10^{-34}/5.292\times10^{-11}=1.99\times10^{-24}\ \mathrm{kg\cdot m/s}$, $v=1.99\times10^{-24}/9.109\times10^{-31}=2.19\times10^6\ \mathrm{m/s}$.

**점검** $\langle p^2\rangle=\int p^2\lvert\phi\rvert^2dp=\dfrac{2}{\pi}\dfrac{\hbar^2}{a^2}\displaystyle\int\frac{u^2du}{(1+u^2)^2}=\frac{\hbar^2}{a^2}$ 로 예제 5($k_0=0$)와 같다. 두 공간의 계산이 일치한다.

**의미** 위치에서 뾰족한 꼭짓점($x=0$)을 가진 함수는 운동량에서 꼬리가 $p^{-2}$ 로 느리게 준다. 날카로운 구조에는 큰 운동량 성분이 필요하다. (3)의 속력은 보어 모형 바닥 궤도의 속력 $\alpha c$ 와 같다. 실제로 수소 1s 오비탈은 3차원의 $e^{-r/a_0}$ 이고, 그 운동량 분포는 $\hbar/a_0$ 규모의 폭을 가진다.

<!-- 그림 요청: 예제 7의 두 공간. 왼쪽 그래프는 ψ(x) = e^{−|x|}(a=1 단위, 가로축 −4~4, x=0에서 뾰족한 꼭짓점), 오른쪽 그래프는 |φ(p)|² = (2/π)/(1+p²)² (ħ/a 단위, 가로축 −4~4, 최댓값 0.637). 오른쪽에 −1<p<1 구간을 칠하고 넓이 0.818을 적는다. 비교용으로 같은 σx를 가진 가우스 함수의 |φ|²를 점선으로 겹친다(σx = 0.707, σp = 0.707). -->

#### ✔ 바로 확인

1. (O/X) $\psi(x)$ 와 $\phi(p)$ 는 서로 다른 상태를 나타낸다.
2. 빈칸: 운동량 공간에서 위치 연산자는 $\hat x=(\quad)$ 이다.
3. $\psi(x)$ 를 $x_0$ 만큼 옮기면 운동량 분포 $\lvert\phi(p)\rvert^2$ 은 어떻게 되는가?

<details>
<summary>정답</summary>

1. X — 같은 상태를 다른 바탕으로 쓴 것이다. 파스발 정리로 확률의 총합도 같다.
2. $i\hbar\,\partial/\partial p$
3. 그대로이다 — 위상 $e^{-ipx_0/\hbar}$ 만 곱해진다(디딤 예제 3).

</details>

### ⑦ 불확정성 원리 — 파동 묶음과 푸리에 폭

수학 도구 6 '불확정 관계'에서 함수와 그 푸리에 변환의 폭이 $\sigma_x\sigma_k\ge\tfrac12$ 를 따른다는 것을 결과로 보았다. 양자역학에서 $p=\hbar k$ 이고 $\lvert\psi\rvert^2$ 과 $\lvert\phi\rvert^2$ 이 각각 위치와 운동량의 확률 분포이므로, 이 수학적 사실이 그대로 물리 법칙이 된다. 여기서는 그 증명을 위치–운동량 쌍에 대해 직접 해 본다(임의의 두 관측량에 대한 일반 증명은 「양자역학의 형식 체계」에서 교환자로 한다).

#### 폭 관계의 증명

**1단계(중심 옮기기)** $\psi(x)$ 대신 $\tilde\psi(x)=e^{-i\langle p\rangle x/\hbar}\psi(x+\langle x\rangle)$ 를 쓰면 위치·운동량 분포가 평행 이동만 하므로 $\sigma_x$, $\sigma_p$ 는 그대로이고 $\langle x\rangle=\langle p\rangle=0$ 이 된다(디딤 예제 3). 그러면

$$
\begin{aligned}
&\sigma_x^2=\int\lvert x\psi\rvert^2dx\\
&\sigma_p^2=\hbar^2\int\lvert\psi'\rvert^2dx
\end{aligned}
$$

**2단계(슈바르츠 부등식)** 함수에 대한 슈바르츠 부등식 $\int\lvert f\rvert^2\int\lvert g\rvert^2\ge\left\lvert\int f^*g\right\rvert^2$ 을 $f=x\psi$, $g=\psi'$ 에 쓰고, 복소수의 크기가 실수부의 크기보다 작지 않음을 쓴다.

$$
\begin{aligned}
\frac{\sigma_x^2\sigma_p^2}{\hbar^2}&\ge\left\lvert\int x\psi^*\psi'dx\right\rvert^2\\
&\ge\left(\mathrm{Re}\int x\psi^*\psi'dx\right)^2
\end{aligned}
$$

**3단계(실수부 계산)** $\mathrm{Re}(\psi^*\psi')=\tfrac12(\lvert\psi\rvert^2)'$ 이므로 부분 적분으로 $\mathrm{Re}\int x\psi^*\psi'dx=\tfrac12\int x(\lvert\psi\rvert^2)'dx=-\tfrac12\int\lvert\psi\rvert^2dx=-\tfrac12$.

**결과**

$$
\boxed{\;\sigma_x\,\sigma_p\ \ge\ \frac{\hbar}{2}\;}
$$

**등호 조건** 2단계의 첫 부등식이 등식이려면 $\psi'=cx\psi$ ($c$ 는 상수), 둘째가 등식이려면 $\int x\psi^*\psi'dx=c\sigma_x^2$ 가 실수, 곧 $c$ 가 실수여야 한다. 정규화할 수 있으려면 $c<0$ 이므로 $\psi\propto e^{-x^2/4\sigma_x^2}$ 이다. 1단계의 이동을 되돌리면 **최소 불확정 상태**는 오직

$$
\psi(x)\propto\exp\!\left[-\frac{(x-x_0)^2}{4\sigma_x^2}+\frac{ip_0x}{\hbar}\right]
$$

뿐이다. 가우스 포락선에 **일정한 파수**의 위상이 곱해진 것이다.

**해석** 이 부등식에는 측정 과정이 들어 있지 않다. 같은 상태로 준비한 계들에서 위치만 잰 분포와 운동량만 잰 분포가, 하나가 다른 하나의 푸리에 변환이라는 이유로 함께 좁을 수 없다는 **상태의 성질**이다. 좁은 묶음을 만들려면 많은 파수의 평면파를 겹쳐야 한다.

#### 위상이 휘면 운동량이 넓어진다 — 처프

가우스 포락선에 $x$ 에 대해 2차인 위상을 곱한 $\psi=(2\pi\sigma^2)^{-1/4}e^{-x^2/4\sigma^2}e^{i\beta x^2}$ 을 생각하자. 국소 파수 $dS/dx\,/\hbar=2\beta x$ 가 자리에 따라 변하는 이런 상태를 **처프**(chirp)된 묶음이라 한다(새소리처럼 높이가 미끄러지는 신호에서 온 말). $\psi'=(-x/2\sigma^2+2i\beta x)\psi$ 이므로

$$
\begin{aligned}
&\sigma_p^2=\hbar^2\left(\frac{1}{4\sigma^2}+4\beta^2\sigma^2\right)\\
&\sigma_x\sigma_p=\frac{\hbar}{2}\sqrt{1+16\beta^2\sigma^4}
\end{aligned}
$$

위치 분포는 같은데 운동량 분포가 넓어져 곱이 하한보다 커진다. 이때 $\tfrac12\langle\hat x\hat p+\hat p\hat x\rangle=2\hbar\beta\sigma^2\ne0$ 이다. 위치와 운동량이 **상관**되어 있다(오른쪽에 있는 부분일수록 운동량이 크다). ⑪에서 퍼지는 자유 묶음이 바로 이런 처프를 스스로 만들어 낸다.

<!-- 그림 요청: 최소 불확정 묶음과 처프 묶음 비교. 위 칸: Re ψ(x) = e^{−x²/4}cos(5x) (가로축 −6~6)과 포락선 ±e^{−x²/4}. 아래 칸: Re ψ(x) = e^{−x²/4}cos(5x + 0.6x²) — 오른쪽으로 갈수록 마루 간격이 좁아지고 왼쪽으로 갈수록 넓어지는 모양, 같은 포락선. 오른쪽에 두 상태의 |φ(k)|²를 겹쳐 그려(가우스, 중심 k=5, 표준 편차 0.5와 0.5√(1+16·0.36)=1.30) 처프 쪽이 넓음을 보인다. -->

#### 예제 8 — 광집게에 잡힌 원자의 운동량 퍼짐

초점이 좁은 레이저 빔(광집게)에 루비듐-87 원자($m=86.91\ \mathrm{u}$) 하나를 가두어 위치의 표준 편차가 $\sigma_x=50\ \mathrm{nm}$ 이다. (1) 속도 퍼짐 $\sigma_v$ 의 최솟값을 구하시오. (2) 이 퍼짐을 $\tfrac12m\sigma_v^2=\tfrac12k_\mathrm{B}T$ 로 온도로 바꾸시오.

**풀이**
(1) $m=86.91\times1.661\times10^{-27}=1.444\times10^{-25}\ \mathrm{kg}$. $\sigma_p\ge\hbar/2\sigma_x=1.055\times10^{-34}/(1.0\times10^{-7})=1.06\times10^{-27}\ \mathrm{kg\cdot m/s}$, $\sigma_v=\sigma_p/m\ge7.3\times10^{-3}\ \mathrm{m/s}=7.3\ \mathrm{mm/s}$.
(2) $T=m\sigma_v^2/k_\mathrm{B}=(1.444\times10^{-25})(7.31\times10^{-3})^2/1.381\times10^{-23}=5.6\times10^{-7}\ \mathrm{K}\approx0.56\ \mu\mathrm{K}$.

**의미** 원자를 50 nm 안에 가두기만 해도 서브 마이크로켈빈 규모의 '온도'에 해당하는 운동을 피할 수 없다. 레이저 냉각으로 수 μK까지 식힌 원자를 광집게에 넣고 더 식히면 이 하한(바닥 상태)에 다가간다. 거꾸로 원자를 더 좁게 가두려면 그만큼 운동량 퍼짐이 커진다. ⑪의 예제 14에서 이 원자를 놓아주었을 때 퍼지는 모습을 계산한다.

#### ✔ 바로 확인

1. (O/X) 불확정성 원리는 측정 기구가 입자를 건드려서 생긴다.
2. 빈칸: $\sigma_x\sigma_p=\hbar/2$ 를 만족하는 상태는 (    ) 포락선에 일정한 파수의 위상을 곱한 것뿐이다.
3. 처프 매개변수 $\beta$ 를 0에서 키우면 $\sigma_x$ 와 $\sigma_p$ 는 각각 어떻게 되는가?

<details>
<summary>정답</summary>

1. X — 유도에 측정이 들어가지 않는다. 위치·운동량 분포가 푸리에 변환 쌍이라는 데서 나온다.
2. 가우스
3. $\sigma_x$ 는 그대로, $\sigma_p$ 는 커진다 — 위상만 바뀌므로 $\lvert\psi\rvert^2$ 은 같다.

</details>

### ⑧ 변수 분리와 정상 상태

#### 분리와 일반해

$V$ 가 시간에 무관하면 $\Psi=\psi(x)e^{-iEt/\hbar}$ 꼴의 해가 있고, $\psi$ 는 **시간 무관 슈뢰딩거 방정식** $\hat H\psi=E\psi$ 를 따른다(물리화학 7 '변수 분리와 정상 상태', 수학 도구 8 '변수 분리법'). 이 해를 **정상 상태**라 한다. 방정식이 선형이므로 정상 상태들의 중첩

$$
\begin{aligned}
&\Psi(x,t)=\sum_nc_n\,\psi_n(x)\,e^{-iE_nt/\hbar}\\
&c_n=\int\psi_n^*(x)\,\Psi(x,0)\,dx
\end{aligned}
$$

도 해이다. 고유 함수 $\psi_n$ 이 정규 직교하고 완비 집합을 이룬다면(구체적인 퍼텐셜에서는 「1차원 퍼텐셜 문제」에서 확인하고, 일반 이론은 「양자역학의 형식 체계」에서 다룬다) **이것이 일반해**이다. 시간 의존 문제를 푸는 절차는 세 걸음이다. ① $\hat H\psi_n=E_n\psi_n$ 을 푼다. ② 처음 상태를 전개해 $c_n$ 을 구한다. ③ 각 항에 $e^{-iE_nt/\hbar}$ 를 붙인다. 에너지 측정에서 $E_n$ 이 나올 확률 $\lvert c_n\rvert^2$ 과 $\langle H\rangle=\sum\lvert c_n\rvert^2E_n$ 은 시간에 무관하다.

#### 정상 상태의 일반 성질

| 성질 | 증명의 뼈대 |
|---|---|
| (가) 에너지 $E$ 는 실수이다 | $E=E_R+i\Gamma$ 이면 $\lvert\Psi\rvert^2\propto e^{2\Gamma t/\hbar}$ 로 정규화가 변해 ②와 모순 |
| (나) 시간을 드러내지 않는 모든 $\hat Q$ 의 기댓값이 일정 | 위상 $e^{\mp iEt/\hbar}$ 가 $\Psi^*$ 와 $\Psi$ 에서 상쇄 |
| (다) $\psi$ 를 실수로 고를 수 있다 | $V$ 가 실수이면 $\psi^*$ 도 같은 $E$ 의 해이므로 $\psi+\psi^*$, $i(\psi-\psi^*)$ 도 해. 축퇴가 없으면 $\psi$ 는 실수 × 상수 위상 |
| (라) $E>V_\text{min}$ | $E=\langle T\rangle+\langle V\rangle$, $\langle T\rangle=\frac{\hbar^2}{2m}\int\lvert\psi'\rvert^2dx>0$, $\langle V\rangle\ge V_\text{min}$ |
| (마) 1차원에서 흐름 $j$ 는 $x$ 에 무관 | $\partial\rho/\partial t=0$ 이므로 연속 방정식에서 $\partial j/\partial x=0$. 정규화 가능한 속박 상태는 $j=0$ |
| (바) $V(-x)=V(x)$ 이면 $\psi$ 를 짝 또는 홀로 고를 수 있다 | $\psi(-x)$ 도 같은 $E$ 의 해이므로 $\psi(x)\pm\psi(-x)$ 로 나눈다 |

(라)는 **바닥 상태 에너지가 퍼텐셜의 최솟값보다 반드시 높다**는 뜻이다. 상자 속 입자와 조화 진동자의 영점 에너지는 이 일반 정리의 예이다. (마)는 「1차원 퍼텐셜 문제」의 산란에서 "왼쪽의 들어온 흐름 − 반사된 흐름 = 오른쪽의 투과된 흐름"이라는 보존 법칙이 된다. (다)·(바)는 「1차원 퍼텐셜 문제」에서 풀이를 단순하게 만든다.

#### 예제 9 — 거꾸로 풀기: 이 함수는 어떤 퍼텐셜의 바닥 상태인가

$\psi(x)=N\,\mathrm{sech}(x/a)$ 가 어떤 퍼텐셜 $V(x)$ ($\lvert x\rvert\to\infty$ 에서 $V\to0$)의 정상 상태라 하자. (1) $V(x)$ 와 $E$ 를 구하시오. (2) $a=0.50\ \mathrm{nm}$ 인 전자에서 $E$ 와 우물 깊이를 eV로 구하시오. (3) 성질 (라)를 확인하시오.

**풀이**
(1) $\dfrac{d}{dx}\mathrm{sech}\,u=-\mathrm{sech}\,u\tanh u\cdot\dfrac1a$, 한 번 더 미분하면 $\psi''=\dfrac{1}{a^2}(\tanh^2u-\mathrm{sech}^2u)\psi=\dfrac{1}{a^2}(1-2\,\mathrm{sech}^2u)\psi$ ($u=x/a$). 시간 무관 방정식을 $V=E+\dfrac{\hbar^2}{2m}\dfrac{\psi''}{\psi}$ 로 고쳐 넣으면
$V(x)=E+\dfrac{\hbar^2}{2ma^2}-\dfrac{\hbar^2}{ma^2}\mathrm{sech}^2\dfrac{x}{a}$. 무한히 먼 곳에서 $V\to0$ 이려면 $E=-\dfrac{\hbar^2}{2ma^2}$ 이고, $V(x)=-\dfrac{\hbar^2}{ma^2}\mathrm{sech}^2\dfrac{x}{a}$.
(2) $\dfrac{\hbar^2}{2m_ea^2}=\dfrac{(1.055\times10^{-34})^2}{2(9.109\times10^{-31})(0.50\times10^{-9})^2}=2.44\times10^{-20}\ \mathrm{J}=0.153\ \mathrm{eV}$. 따라서 $E=-0.153\ \mathrm{eV}$, 우물 깊이 $V(0)=-0.305\ \mathrm{eV}$.
(3) $E-V_\text{min}=0.153\ \mathrm{eV}>0$. 바닥 상태가 우물 바닥보다 우물 깊이의 절반만큼 위에 있다.

**의미** $\psi$ 는 마디가 없고 실수이며(성질 (다)) 짝함수이다(성질 (바)). 마디가 없는 상태는 바닥 상태이다(「1차원 퍼텐셜 문제」에서 마디 수와 준위 순서를 다룬다). 이렇게 '답에서 퍼텐셜을 만드는' 역문제는 정확히 풀리는 퍼텐셜을 찾는 방법으로 쓰이며, 이 $\mathrm{sech}^2$ 우물은 그 대표적인 예이다.

<!-- 그림 요청: 예제 9의 sech² 우물. 가로축 x/a (−5~5), 세로축 에너지(eV, −0.35~0.1). V(x) = −0.305 sech²(x/a) 곡선, E = −0.153 eV의 가로 점선, 그 점선을 기준선으로 ψ(x) = sech(x/a)를 위로 그린다(크기는 임의). 고전 전환점 x = ±a·arcsech(√0.5) = ±0.88a를 표시하고, 전환점 바깥에서도 ψ가 0이 아님을 강조한다. -->

#### ✔ 바로 확인

1. (O/X) 정상 상태에서 입자는 움직이지 않는다.
2. 퍼텐셜의 최솟값이 $-2.0\ \mathrm{eV}$ 인 계에 $E=-2.3\ \mathrm{eV}$ 인 정상 상태가 있을 수 있는가?
3. 빈칸: 처음 상태 $\Psi(x,0)$ 의 전개 계수는 $c_n=(\quad)$ 이다.

<details>
<summary>정답</summary>

1. X — 확률 분포가 변하지 않을 뿐 $\langle T\rangle>0$ 이다.
2. 없다 — 성질 (라) $E>V_\text{min}$.
3. $\int\psi_n^*(x)\Psi(x,0)\,dx$

</details>

### ⑨ 중첩 상태의 시간 변화

정상 상태 하나에서는 아무것도 변하지 않는다. 변화는 **둘 이상의 정상 상태가 섞일 때** 생긴다. 실수 고유 함수 $\psi_1$, $\psi_2$ 의 중첩 $\Psi=c_1\psi_1e^{-iE_1t/\hbar}+c_2\psi_2e^{-iE_2t/\hbar}$ 에서 $c_1^*c_2=\lvert c_1c_2\rvert e^{i\theta}$, $\omega_{21}=(E_2-E_1)/\hbar$ 로 두고 밀도와 흐름을 계산하면

$$
\begin{aligned}
\rho&=\lvert c_1\rvert^2\psi_1^2+\lvert c_2\rvert^2\psi_2^2\\
&\quad+2\lvert c_1c_2\rvert\,\psi_1\psi_2\cos(\omega_{21}t-\theta)\\
j&=\frac{\hbar}{m}\lvert c_1c_2\rvert\,W(x)\sin(\omega_{21}t-\theta)\\
W&=\psi_2\psi_1'-\psi_1\psi_2'
\end{aligned}
$$

이다. 물리화학 7 '겹침 상태의 시간 변화'에서 본 밀도의 출렁임에 **흐름**이 짝을 이룬다. 두 식이 연속 방정식을 만족하는지 확인하자. 시간 무관 방정식에서 $\psi_n''=\frac{2m}{\hbar^2}(V-E_n)\psi_n$ 이므로 $W'=\psi_2\psi_1''-\psi_1\psi_2''=\frac{2m}{\hbar^2}(E_2-E_1)\psi_1\psi_2$, 따라서 $\partial j/\partial x=2\lvert c_1c_2\rvert\omega_{21}\psi_1\psi_2\sin(\omega_{21}t-\theta)=-\partial\rho/\partial t$ 이다.

이 결과에서 세 가지를 읽는다. 첫째, 확률은 보어 진동수 $\omega_{21}$ 로 우물 안을 오가며, 이 출렁임이 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 빛을 흡수·방출하는 진동하는 쌍극자가 된다. 둘째, 에너지 측정 결과는 $E_1$ 또는 $E_2$ 뿐이고 $\langle H\rangle$ 은 일정하다. 셋째, 상태가 '눈에 띄게 변하는' 시간은 주기 $2\pi\hbar/(E_2-E_1)$ 의 규모로, 에너지 퍼짐과 반비례한다. 이 관계는 「양자역학의 형식 체계」에서 에너지–시간 불확정성으로 정식화한다.

<!-- 시뮬레이션 요청: 두 정상 상태 중첩의 시간 변화 — 무한 우물(0<x<a)의 고유 함수 √(2/a)sin(nπx/a)를 쓰고, 두 양자수 n₁, n₂(1~5)와 섞는 비율 |c₂|²(0~1), 상대 위상 θ(0~2π)를 조절한다. 위 창에 ρ(x,t), 가운데 창에 j(x,t)(양수는 오른쪽 화살표 색), 아래 창에 왼쪽 절반의 확률 P_left(t)를 그리고, 그 아래 작은 창에 dP_left/dt와 −j(a/2,t)를 같은 축에 겹쳐 그려 두 곡선이 포개짐(dP_left/dt = −j(a/2,t))을 보인다. 옆에 c₁e^{−iE₁t/ħ}, c₂e^{−iE₂t/ħ}를 복소 평면의 두 회전 화살표로 그려 상대 위상이 돌아가는 모습을 보인다. 두 상태의 우짝성이 같으면(n₁+n₂ 짝수) P_left가 일정함도 확인되게 한다. 시간 단위는 바닥 상태 주기 2πħ/E₁. -->

#### 예제 10 — 우물 속 확률이 오가는 흐름

폭 $a=1.00\ \mathrm{nm}$ 인 무한 우물($0<x<a$, 물리화학 7의 $L$ 에 해당. $\psi_n=\sqrt{2/a}\sin(n\pi x/a)$, $E_n=n^2\pi^2\hbar^2/2ma^2$, 물리화학 7 '1차원 상자 속 입자'의 결과)에 전자가 $\Psi(x,0)=(\psi_1+\psi_2)/\sqrt2$ 로 있다. (1) 왼쪽 절반에서 발견할 확률 $P_\text{L}(t)$, (2) 가운데 $x=a/2$ 의 흐름 $j(a/2,t)$ 를 구하고 $dP_\text{L}/dt=-j(a/2,t)$ 를 확인하시오. (3) 진동 주기와 흐름의 최댓값, 그에 해당하는 전류를 구하시오.

**풀이**
(1) $\displaystyle\int_0^{a/2}\psi_1\psi_2\,dx=\frac{2}{\pi}\int_0^{\pi/2}\sin u\sin2u\,du=\frac{2}{\pi}\cdot\frac23=\frac{4}{3\pi}$ 이고 각 정상 상태는 왼쪽 절반에 $\tfrac12$ 씩 있으므로 $P_\text{L}=\dfrac12+\dfrac{4}{3\pi}\cos\omega_{21}t=0.5+0.424\cos\omega_{21}t$.
(2) $x=a/2$ 에서 $\psi_1=\sqrt{2/a}$, $\psi_1'=0$, $\psi_2=0$, $\psi_2'=-\sqrt{2/a}\,(2\pi/a)$ 이므로 $W=-\psi_1\psi_2'=4\pi/a^2$. $\lvert c_1c_2\rvert=\tfrac12$, $\theta=0$ 에서 $j(a/2,t)=\dfrac{2\pi\hbar}{ma^2}\sin\omega_{21}t$.
확인: $\omega_{21}=3E_1/\hbar=\dfrac{3\pi^2\hbar}{2ma^2}$ 이므로 $\dfrac{dP_\text{L}}{dt}=-\dfrac{4}{3\pi}\cdot\dfrac{3\pi^2\hbar}{2ma^2}\sin\omega_{21}t=-\dfrac{2\pi\hbar}{ma^2}\sin\omega_{21}t$. 일치한다.
(3) $E_1=0.376\ \mathrm{eV}$, $\omega_{21}=1.71\times10^{15}\ \mathrm{s^{-1}}$, 주기 $2\pi/\omega_{21}=3.66\ \mathrm{fs}$. $j_\text{max}=\dfrac{2\pi(1.055\times10^{-34})}{(9.109\times10^{-31})(1.00\times10^{-9})^2}=7.3\times10^{14}\ \mathrm{s^{-1}}$, 전류 $ej_\text{max}=1.2\times10^{-4}\ \mathrm{A}$.

**의미** 전자 하나가 3.7 fs 주기로 우물의 두 반쪽을 오가며, 가운데 단면을 지나는 '확률 전류'는 최대 약 0.12 mA에 해당한다. 확률이 왼쪽에서 사라지는 비율이 가운데를 지나는 흐름과 정확히 같다. 연속 방정식이 우물 안에서 국소적으로 성립하는 모습이다. **점검**: 흐름은 $P_\text{L}$ 이 가장 빨리 변하는 순간($\cos$ 가 0을 지날 때) 최대이고, $P_\text{L}$ 이 최대·최소일 때 0이다.

<!-- 그림 요청: 예제 10의 시간 변화. 위 칸: 무한 우물(0~1 nm) 안의 ρ(x,t)를 t = 0, T/4, T/2, 3T/4 (T = 3.66 fs)의 네 곡선으로 그린다(t=0에서 왼쪽에 몰림, T/2에서 오른쪽에 몰림). 아래 칸: 가로축 t(0~2T), P_L(t) = 0.5 + 0.424cos(2πt/T)(왼쪽 세로축)와 j(a/2,t) = 7.3×10¹⁴ sin(2πt/T) s⁻¹(오른쪽 세로축)를 함께 그린다. -->

#### ✔ 바로 확인

1. (O/X) 두 정상 상태의 중첩에서 에너지를 측정하면 $(E_1+E_2)/2$ 가 나올 수 있다.
2. 무한 우물의 $(\psi_1+\psi_3)/\sqrt2$ 에서 $P_\text{L}(t)$ 는 어떻게 되는가?
3. 빈칸: 중첩 상태의 확률 밀도는 진동수 (    )로 출렁인다.

<details>
<summary>정답</summary>

1. X — 측정값은 $E_1$ 또는 $E_2$ 뿐이다. $(E_1+E_2)/2$ 는 같은 비율일 때의 기댓값이다.
2. $\tfrac12$ 로 일정하다 — $\psi_1$, $\psi_3$ 가 모두 가운데에 대해 대칭이므로 $\int_0^{a/2}\psi_1\psi_3dx=\tfrac12\int_0^a\psi_1\psi_3dx=0$ (직교성). 밀도는 가운데와 가장자리 사이에서 출렁이지만 좌우로는 오가지 않는다.
3. $\omega_{21}=(E_2-E_1)/\hbar$

</details>

### ⑩ 자유 입자 — 평면파, 파동 묶음, 군속도

#### 평면파는 물리적 상태가 아니다

$V=0$ 이면 시간 무관 방정식 $-\frac{\hbar^2}{2m}\psi''=E\psi$ 의 해는 $e^{\pm ikx}$, $E=\hbar^2k^2/2m$ 이고 $k$ 는 연속적인 아무 실수나 된다. 그런데 $\int\lvert e^{ikx}\rvert^2dx$ 는 발산하므로 평면파는 정규화되지 않는다. 자유 입자의 정상 상태는 **물리적으로 실현되는 상태가 아니다**. 대신 서로 다른 평면파 사이의 '직교성'을 디랙 델타 함수로 나타내는 **델타 정규화** $\int\psi_p^*\psi_{p'}dx=\delta(p-p')$ 를 쓴다(⑥의 $\psi_p$). 평면파는 물리적 상태를 만드는 재료이고, 실제 입자는 언제나 평면파를 겹친 **파동 묶음**(wave packet)이다.

#### 운동량 공간에서는 한 줄로 풀린다

⑥의 표에서 자유 입자의 해밀토니안은 운동량 공간에서 $p^2/2m$ 곱하기이므로 $i\hbar\,\partial\Phi/\partial t=\frac{p^2}{2m}\Phi$, 곧

$$
\begin{aligned}
\Phi(p,t)&=\phi(p)\,e^{-ip^2t/2m\hbar}\\
\Psi(x,t)&=\frac{1}{\sqrt{2\pi\hbar}}\int\phi(p)\,e^{i(px-p^2t/2m)/\hbar}\,dp
\end{aligned}
$$

이다. 운동량 분포 $\lvert\Phi(p,t)\rvert^2=\lvert\phi(p)\rvert^2$ 은 **시간에 무관**하다. 힘이 없으니 $\langle p\rangle$ 도 $\sigma_p$ 도 변하지 않는다. 각 운동량 성분의 위상만 $p^2$ 에 비례하는 빠르기로 돌아가고, 이 위상의 어긋남이 위치 공간에서 묶음을 움직이고 퍼뜨린다.

#### 군속도

$\phi(p)$ 가 $p_0$ 근처에 몰려 있으면 적분은 위상 $(px-p^2t/2m)/\hbar$ 가 $p_0$ 근처에서 **정류**하는 곳, 즉 $\partial/\partial p$ 가 0인 $x-p_0t/m=0$ 에서만 크다. 다른 곳에서는 빠르게 도는 위상들이 상쇄된다. 묶음의 중심은 **군속도** $v_g=d\omega/dk=\hbar k_0/m=p_0/m$ 로 움직이고, 마루 하나는 위상 속도 $v_p=\omega/k=v_g/2$ 로 움직인다(고전역학 8 '위상 속도와 군속도, 분산'). 에렌페스트 정리 $d\langle x\rangle/dt=\langle p\rangle/m$ 은 이것을 근사 없이 확인한다.

#### 폭의 정확한 시간 변화 — 모양에 상관없는 결과

⑤의 공식으로 $\langle x^2\rangle$ 을 계산하자. $\hat H=\hat p^2/2m$ 에서 디딤돌 4의 규칙으로 $[\hat x^2,\hat H]=\frac{i\hbar}{m}(\hat x\hat p+\hat p\hat x)$, $[\hat x\hat p+\hat p\hat x,\hat H]=\frac{2i\hbar}{m}\hat p^2$ 이므로

$$
\begin{aligned}
&\frac{d\langle x^2\rangle}{dt}=\frac{\langle xp+px\rangle}{m}\\
&\frac{d\langle xp+px\rangle}{dt}=\frac{2\langle p^2\rangle}{m}
\end{aligned}
$$

이고 $\langle p^2\rangle$ 은 일정하다. 두 번 적분하고 $\langle x\rangle^2=(x_0+\langle p\rangle t/m)^2$ 을 빼면

> [!IMPORTANT]
> **자유 묶음의 폭** (처음 모양과 무관하게 정확함)
> $$
> \begin{aligned}
> &\sigma_x^2(t)=\sigma_0^2+\frac{2C}{m}t+\frac{\sigma_p^2}{m^2}t^2\\
> &C=\tfrac12\langle xp+px\rangle_0-\langle x\rangle_0\langle p\rangle
> \end{aligned}
> $$
> $C$ 는 처음 순간 위치와 운동량의 **공분산**이다.

이 식은 고전적인 입자 구름과 똑같다. 위치 $x_i$, 속도 $v_i$ 로 흩어진 입자들이 $x_i+v_it$ 로 날아가면 분산은 정확히 같은 꼴로 자란다. 양자역학이 더하는 것은 단 하나, **$\sigma_p$ 가 $\hbar/2\sigma_0$ 보다 작을 수 없다**는 것이다(⑦). 그래서 묶음은 아무리 정성껏 준비해도 결국 $\sigma_x\approx\sigma_pt/m$ 로 퍼진다. $C<0$ (뒤쪽이 빠른 처프)이면 묶음은 먼저 좁아졌다가 $t^*=-mC/\sigma_p^2$ 에서 최소 폭 $\sigma_\text{min}^2=\sigma_0^2-C^2/\sigma_p^2$ 에 이른 뒤 퍼진다(문제 14).

<!-- 그림 요청: 자유 묶음의 폭 σx(t). 가로축 t(−4~4, 단위 mσ0/σp), 세로축 σx/σ0(0~5). 세 곡선: C = 0 (σx² = 1 + t², t=0에서 최소 1), C > 0 (σx² = 1 + t + t², t=−0.5에서 최소 0.87, t>0에서는 단조 증가), C < 0 (σx² = 1 − t + t², t=0.5에서 최소 0.87). 점근선 σx = |t| (점선)을 함께 그린다. -->

#### 예제 11 — 모양이 다른 묶음의 퍼짐과 군속도

(1) 처음 상태가 $\psi(x)=a^{-1/2}e^{-\lvert x\rvert/a}$ ($a=0.10\ \mathrm{nm}$)인 자유 전자에서 $\sigma_x$ 가 처음의 두 배가 되는 시간을 구하시오. (2) 같은 포락선에 $e^{ik_0x}$ ($k_0=1.0\times10^{10}\ \mathrm{m^{-1}}$)를 곱하면 그 시간과 묶음 중심의 속력, 마루의 속력은 어떻게 되는가?

**풀이**
(1) 예제 5에서 $\sigma_0=a/\sqrt2=0.0707\ \mathrm{nm}$, $\sigma_p=\hbar/a$. 실수 함수이므로 $\langle xp+px\rangle=0$, $\langle p\rangle=0$ 이고(아래 바로 확인 3) $C=0$. $\sigma_x^2=4\sigma_0^2$ 이 되는 시간은 $\sigma_pt/m=\sqrt3\sigma_0$ 에서
$t=\dfrac{\sqrt3\sigma_0m_ea}{\hbar}=\dfrac{\sqrt3(7.07\times10^{-11})(9.109\times10^{-31})(1.0\times10^{-10})}{1.055\times10^{-34}}=1.06\times10^{-16}\ \mathrm{s}$.
(2) $e^{ik_0x}$ 는 운동량 분포를 옮길 뿐 $\sigma_p$ 와 $C$ 를 바꾸지 않으므로 같은 $0.106\ \mathrm{fs}$. 중심 속력 $v_g=\hbar k_0/m_e=1.16\times10^6\ \mathrm{m/s}$, 마루의 속력 $v_p=v_g/2=5.8\times10^5\ \mathrm{m/s}$.

**의미** 원자 크기로 모은 전자는 0.1 fs 만에 두 배로 퍼진다. 원자 속 전자가 퍼져 나가지 않는 것은 퍼텐셜이 붙잡기 때문이고, 자유로워지면 곧바로 퍼진다. 그동안 묶음 중심은 $v_gt=0.12\ \mathrm{nm}$ 를 간다. 퍼짐 속력 $\sigma_p/m$ 과 중심 속력 $v_g$ 가 같은 규모이다.

#### ✔ 바로 확인

1. (O/X) 자유 입자의 파동 묶음이 퍼지면 운동량 분포도 넓어진다.
2. 빈칸: 자유 입자의 군속도는 위상 속도의 (    )배이다.
3. 실수인 처음 파동 함수에서 $C$ 는 얼마인가?

<details>
<summary>정답</summary>

1. X — $\lvert\Phi(p,t)\rvert^2=\lvert\phi(p)\rvert^2$ 은 변하지 않는다. 퍼지는 것은 위치 분포뿐이다.
2. 2
3. 0 — 실수 $\psi$ 에서 $\int\psi x\psi'dx$ 는 실수이고 $\langle xp\rangle=-i\hbar\int\psi x\psi'dx$ 는 순허수, $\langle px\rangle=\langle xp\rangle^*$ 이므로 합이 0. $\langle p\rangle$ 도 0.

</details>

### ⑪ 가우스 파동 묶음의 시간 변화 — 직접 계산

⑩의 결과는 폭만 알려 준다. 가우스 묶음은 $\Psi(x,t)$ 전체를 닫힌 꼴로 구할 수 있는 거의 유일한 경우이다. 위상과 흐름까지 처음부터 끝까지 계산해 보자.

#### 1단계 — 처음 상태와 운동량 분포

최소 불확정 상태(⑦)에서 출발한다.

$$
\Psi(x,0)=(2\pi\sigma_0^2)^{-1/4}\exp\!\left(-\frac{x^2}{4\sigma_0^2}+ik_0x\right)
$$

디딤돌 2의 적분으로 $\phi(p)=\left(\dfrac{2\sigma_0^2}{\pi\hbar^2}\right)^{1/4}\exp\!\left[-\dfrac{\sigma_0^2(p-\hbar k_0)^2}{\hbar^2}\right]$, 곧 $\lvert\phi\rvert^2$ 은 중심 $\hbar k_0$, 표준 편차 $\sigma_p=\hbar/2\sigma_0$ 인 정규 분포이다.

#### 2단계 — 시간을 붙이고 다시 적분하기

$p=\hbar k$, $k=k_0+q$ 로 두면 지수의 위상은
$kx-\dfrac{\hbar k^2t}{2m}=(k_0x-\omega_0t)+q(x-v_gt)-\dfrac{\hbar t}{2m}q^2$ ($\omega_0=\hbar k_0^2/2m$, $v_g=\hbar k_0/m$) 이다. 운동량 분포의 지수 $-\sigma_0^2q^2$ 과 합치면 $q$ 에 대한 가우스 적분의 계수가 복소수 $\alpha=\sigma_0^2+i\hbar t/2m$ 이 된다.

$$
\begin{aligned}
\Psi(x,t)&=\frac{(8\pi\sigma_0^2)^{1/4}}{2\pi}e^{i(k_0x-\omega_0t)}\\
&\quad\times\int e^{-\alpha q^2+iq(x-v_gt)}dq
\end{aligned}
$$

디딤돌 2를 쓰고 상수를 정리하면

> [!IMPORTANT]
> **자유 가우스 파동 묶음**
> $$
> \begin{aligned}
> \Psi(x,t)&=\frac{(2\pi\sigma_0^2)^{-1/4}}{\sqrt{1+it/\tau}}\,e^{i(k_0x-\omega_0t)}\\
> &\quad\times\exp\!\left[-\frac{(x-v_gt)^2}{4\sigma_0^2(1+it/\tau)}\right]\\
> \tau&=\frac{2m\sigma_0^2}{\hbar}
> \end{aligned}
> $$

$t=0$ 에서 처음 상태로 돌아오는지, 슈뢰딩거 방정식을 만족하는지는 직접 미분해 확인할 수 있다(검산 스크립트로 확인했다). 처음 폭 자리에 **복소수** $\sigma_0^2(1+it/\tau)$ 가 들어간 것이 핵심이다.

#### 3단계 — 읽어 내기

지수의 실수부와 허수부를 나누면 $\dfrac{1}{1+it/\tau}=\dfrac{1-it/\tau}{1+t^2/\tau^2}$ 이므로 다음을 얻는다.

| 양 | 결과 | 뜻 |
|---|---|---|
| 확률 밀도 | $\rho=\dfrac{1}{\sqrt{2\pi}\,\sigma(t)}\exp\!\left[-\dfrac{(x-v_gt)^2}{2\sigma(t)^2}\right]$ | 모양을 유지한 채 넓어지는 정규 분포 |
| 폭 | $\sigma(t)=\sigma_0\sqrt{1+t^2/\tau^2}$ | ⑩의 식에서 $C=0$, 고전역학 8의 $\beta=\hbar/m$ 인 경우와 같다 |
| 위상의 2차 항 | $\dfrac{(x-v_gt)^2}{4\sigma(t)^2}\dfrac{t}{\tau}$ | 퍼지면서 스스로 처프가 생긴다 |
| 속도장 | $v(x,t)=\dfrac{j}{\rho}=v_g+\dfrac{t}{t^2+\tau^2}(x-v_gt)$ | 중심에서 멀수록 빠르다 |
| 불확정성 곱 | $\sigma_x\sigma_p=\dfrac{\hbar}{2}\sqrt{1+t^2/\tau^2}$ | $\sigma_p$ 는 그대로, 처프 때문에 최소가 아니게 된다 |

속도장이 거리에 비례하는 것은 앞쪽 부분이 빠른 운동량 성분, 뒤쪽 부분이 느린 성분으로 **분류되기** 때문이다. 오래 지나면($t\gg\tau$) $v\approx(x-v_gt)/t$ 가 되어, 각 부분이 '출발점에서 그 속도로 날아온 고전 입자'처럼 보인다. 이 극한에서 위치 분포는 운동량 분포를 그대로 옮겨 놓은 모양이 된다(문제 16). **퍼짐 시간** $\tau$ 는 질량에 비례하고 처음 폭의 제곱에 비례한다. $t$ 를 음수로 보내면 묶음은 과거에 더 넓었다. 즉 위상에 거꾸로 된 처프를 미리 넣어 두면 묶음은 시간이 흐르며 **좁아진다**.

<!-- 그림 요청: 자유 가우스 묶음의 시간 변화. 가로축 x(σ0 단위, −5~25), k0σ0 = 3, τ 단위의 시각 t = 0, 1, 2, 3에서 Re Ψ(가는 선)과 |Ψ|²(굵은 선)을 세로로 쌓은 네 칸에 그린다(중심은 v_g t = 6σ0·t/τ에 있다). t = 2 칸에는 국소 파장이 앞쪽(오른쪽)에서 짧고 뒤쪽에서 긴 처프가 보이도록 하고, 그 아래에 속도장 v(x) = v_g + (x − v_g t)·t/(t² + τ²)의 직선을 그린다. -->

<!-- 시뮬레이션 요청: 복소 가우스 파동 묶음 — 처음 폭 σ0, 중심 파수 k0, 처음 처프 β(음수이면 모이는 묶음), 입자(전자·루비듐 원자·C60 분자)를 고르고 재생한다. 위 창에 Re Ψ, Im Ψ, |Ψ|²를 함께 그리고(위상을 색으로 칠한 |Ψ| 막대 표시도 선택), 가운데 창에 확률 흐름 j(x,t)와 속도장 v = j/ρ, 아래 창에 σx(t)와 σp(일정), σxσp(t)/ħ의 그래프를 그린다. 해석해 Ψ(x,t)를 쓰고(β가 있으면 σ0² 자리를 처음 처프를 넣은 복소 폭으로 바꾼다), 퍼짐 시간 τ = 2mσ0²/ħ와 실제 시간(s)을 함께 표시한다. 고전역학 8의 실수 파동 묶음(분산 관계 비교)과 달리 복소 파동 함수의 위상과 확률 흐름을 보는 것이 목적이다. -->

#### 예제 12 — 전자, 풀러렌, 먼지의 퍼짐 시간

다음 가우스 묶음의 퍼짐 시간 $\tau=2m\sigma_0^2/\hbar$ 를 구하시오. (1) 전자, $\sigma_0=0.10\ \mathrm{nm}$ (2) $\mathrm{C_{60}}$ 분자(질량 $1.197\times10^{-24}\ \mathrm{kg}$), $\sigma_0=1.0\ \mathrm{nm}$ (3) 질량 $1\ \mu\mathrm{g}$ 인 먼지 알갱이, $\sigma_0=1.0\ \mu\mathrm{m}$. (1)의 전자는 $1\ \mathrm{ns}$ 뒤에 폭이 얼마인가?

**풀이**
(1) $\tau=\dfrac{2(9.109\times10^{-31})(1.0\times10^{-10})^2}{1.055\times10^{-34}}=1.7\times10^{-16}\ \mathrm{s}$.
(2) $\tau=\dfrac{2(1.197\times10^{-24})(1.0\times10^{-9})^2}{1.055\times10^{-34}}=2.3\times10^{-8}\ \mathrm{s}$.
(3) $\tau=\dfrac{2(1\times10^{-9})(1\times10^{-6})^2}{1.055\times10^{-34}}=1.9\times10^{13}\ \mathrm{s}\approx6\times10^5$ 년.
전자: $t=1\ \mathrm{ns}\gg\tau$ 이므로 $\sigma\approx\sigma_0t/\tau=(1.0\times10^{-10})(10^{-9})/(1.73\times10^{-16})=5.8\times10^{-4}\ \mathrm{m}=0.58\ \mathrm{mm}$.

**의미** 전자 묶음은 펨토초보다 짧은 시간에 퍼지고 1 ns 뒤에는 원자 크기의 수백만 배가 된다. 먼지 알갱이는 우주의 나이에 비하면 짧지만 실험의 시간 규모에서는 영원히 퍼지지 않는다. ⑤의 고전 극한 조건이 거시 물체에서 왜 저절로 지켜지는지를 보여 주는 숫자이다. 다만 실제 물체는 주위의 기체 분자·열복사와 끊임없이 부딪혀 결맞음을 잃으므로, 큰 물체에서 퍼지는 묶음을 보는 일은 이 숫자가 주는 것보다도 어렵다(「산란 이론과 양자역학의 기초 문제」의 결어긋남).

#### 예제 13 — 광집게에서 놓아준 원자

예제 8의 루비듐 원자가 최소 불확정 가우스 상태($\sigma_0=50\ \mathrm{nm}$)에 있을 때 광집게를 끈다(중력은 무시). (1) 퍼짐 시간 $\tau$, (2) $1.0\ \mathrm{ms}$ 뒤의 폭, (3) 그 순간 중심에서 $\sigma(t)$ 만큼 떨어진 곳의 국소 속도를 구하시오.

**풀이**
(1) $\tau=\dfrac{2(1.444\times10^{-25})(5.0\times10^{-8})^2}{1.055\times10^{-34}}=6.8\times10^{-6}\ \mathrm{s}=6.8\ \mu\mathrm{s}$.
(2) $t/\tau=146$ 이므로 $\sigma=\sigma_0\sqrt{1+146^2}=7.3\ \mu\mathrm{m}$.
(3) $v=\dfrac{t}{t^2+\tau^2}\sigma(t)\approx\dfrac{\sigma(t)}{t}=\dfrac{7.3\times10^{-6}}{1.0\times10^{-3}}=7.3\times10^{-3}\ \mathrm{m/s}$.

**점검** (2)는 예제 8의 $\sigma_v t=(7.31\times10^{-3})(1.0\times10^{-3})=7.3\ \mu\mathrm{m}$ 와 같고, (3)은 $\sigma_v$ 와 같다. $t\gg\tau$ 에서 위치 분포가 속도 분포를 $t$ 배 한 것이 되었다. 초저온 원자 실험에서 구름을 놓아준 뒤 사진을 찍어 운동량 분포를 재는 '비행 시간 영상'의 원리이다(STEP 6).

#### ✔ 바로 확인

1. 퍼짐 시간 $\tau$ 는 처음 폭을 두 배로 하면 몇 배가 되는가?
2. (O/X) 퍼지는 동안 가우스 묶음은 최소 불확정 상태를 유지한다.
3. $t\gg\tau$ 에서 중심에서 거리 $s$ 인 곳의 국소 속도는?

<details>
<summary>정답</summary>

1. 4배 — $\tau\propto\sigma_0^2$.
2. X — $\sigma_x\sigma_p=\frac{\hbar}{2}\sqrt{1+t^2/\tau^2}$. 위상에 처프가 생겨 위치와 운동량이 상관된다.
3. $s/t$ — 출발점에서 그 속도로 날아온 것처럼 분류된다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 간섭 무늬는 많은 전자가 서로 간섭해서 생긴다 | 전자 사이 거리가 장치보다 훨씬 커도 무늬가 생긴다 | 각 전자의 두 경로 진폭이 간섭하고, 무늬는 그 확률의 누적이다 |
| 실수 파동 함수도 확률이 흐를 수 있다 | $\mathbf{j}\propto\mathrm{Im}(\Psi^*\nabla\Psi)$ 는 실수 함수에서 0이다 | 흐름은 위상의 기울기 $\nabla S$ 에서만 생긴다 |
| 확률 흐름의 국소 속도 $j/\rho$ 가 측정되는 입자의 속도이다 | 예제 4에서 $j/\rho$ 는 $4\hbar k/m$ 까지 되지만 운동량 측정값은 $\pm\hbar k$ 뿐이다 | $j/\rho$ 는 확률 유체의 속도장이고, 한 번의 측정값은 운동량 고유값이다 |
| 에렌페스트 정리가 있으니 묶음의 중심은 고전 궤도를 따른다 | $\langle F(x)\rangle\ne F(\langle x\rangle)$ | 힘이 $x$ 의 1차 함수이거나 묶음이 충분히 좁을 때만 그렇다 |
| 퍼지는 묶음은 운동량도 퍼지거나 느려진다 | 자유 입자의 $\lvert\Phi(p,t)\rvert^2$ 은 시간에 무관하다 | 위치만 퍼진다. 퍼짐은 이미 있던 운동량 퍼짐이 위치로 드러나는 것이다 |
| 묶음은 언제나 시간이 지날수록 넓어진다 | 위치–운동량 공분산 $C<0$ 이면 먼저 좁아진다 | $\sigma_x^2(t)$ 는 포물선이고 최솟값이 과거에 있을 수도 미래에 있을 수도 있다 |
| 정상 상태의 에너지는 퍼텐셜 바닥과 같을 수 있다 | $\langle T\rangle=\frac{\hbar^2}{2m}\int\lvert\psi'\rvert^2>0$ | $E>V_\text{min}$, 영점 에너지는 피할 수 없다 |
| 두 정상 상태의 중첩도 정상 상태이다 | 상대 위상 $e^{-i\omega_{21}t}$ 가 남아 밀도가 출렁인다 | 중첩은 같은 에너지의 상태끼리일 때만 정상 상태이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 자유 입자 풀이와 확률 흐름이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 고급 양자역학 | 전파 인자와 그린 함수, 경로 적분, 시간 전개 연산자 |
| 원자·분자·광 물리 | 물질파 간섭계, 초저온 원자의 비행 시간 영상, 결맞음 |
| 양자역학의 기초 | 확률 흐름으로 그린 궤적(드브로이–보옴 이론), 약한 측정 |
| 계산 물리·계산 화학 | 시간 의존 슈뢰딩거 방정식의 수치 해법(분할 연산자법), 시간 의존 밀도 범함수 이론 |

### 맛보기 ① 전파 인자와 경로 적분

⑩의 식에 $\phi(p)=\frac{1}{\sqrt{2\pi\hbar}}\int\Psi(x',0)e^{-ipx'/\hbar}dx'$ 를 넣고 $p$ 적분을 먼저 하면(복소 가우스 적분) $\Psi(x,t)=\int K(x,t;x',0)\Psi(x',0)\,dx'$ 이고

$$
K(x,t;x',0)=\sqrt{\frac{m}{2\pi i\hbar t}}\exp\!\left[\frac{im(x-x')^2}{2\hbar t}\right]
$$

이다. $K$ 는 $x'$ 에 놓인 점 입자가 시간 $t$ 뒤에 $x$ 에 있을 진폭, 곧 **전파 인자**이다. 지수 속의 $m(x-x')^2/2t$ 는 $x'$ 에서 $x$ 로 등속 운동하는 고전 경로의 작용 $S=\int\mathcal{L}\,dt$ 와 같다. 파인먼(Feynman)은 이것을 일반화해, 진폭이 **모든 가능한 경로**의 $e^{iS/\hbar}$ 를 더한 것이라는 경로 적분을 세웠다. $\hbar\to0$ 에서는 작용이 정류하는 경로, 곧 고전 경로만 살아남는다(고전역학 3의 해밀턴 원리).

### 맛보기 ② 확률 흐름의 궤적과 약한 측정

③의 속도장 $\mathbf{v}=\mathbf{j}/\rho$ 를 따라 $d\mathbf{x}/dt=\mathbf{v}(\mathbf{x},t)$ 를 적분하면 '궤적'이 그려진다. ⑪의 가우스 묶음에서는 $x(t)=x_0\sqrt{1+t^2/\tau^2}+v_gt$ 로, 처음 자리 $x_0$ 에 따라 궤적이 서로 교차하지 않고 부채꼴로 벌어진다. 드브로이–보옴 이론은 이 궤적을 실재로 보고 처음 자리의 분포가 $\lvert\Psi\rvert^2$ 이라고 가정하여 표준 양자역학과 같은 통계적 예측을 낸다. 해석과 별개로, 이 평균 궤적은 측정 대상이 될 수 있다. 계를 거의 건드리지 않는 **약한 측정**으로 운동량을 재고 나중에 위치로 골라 평균하면 $\mathbf{v}(\mathbf{x})$ 를 얻는데, 2011년에 광자의 이중 슬릿에서 이런 평균 궤적을 재구성한 실험이 보고되었다.

### 학부 vs 대학원·연구

| 구분 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 시간 변화 | 정상 상태 전개, 자유 묶음의 직접 적분 | 전파 인자, 경로 적분, 시간 전개 연산자 |
| 확률 흐름 | 연속 방정식, 반사·투과의 정의 | 궤적 해석, 약한 측정, 자기장 속 흐름(게이지) |
| 묶음의 퍼짐 | 가우스 묶음, 공분산 식 | 결어긋남과 큰 물체의 간섭, 물질파 렌즈 |
| 계산 | 해석해, 짧은 FFT 코드 | 다체 파동 함수의 시간 전개, 대규모 수치 해법 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 초저온 원자의 비행 시간 영상
- **원리** 갇힌 원자 구름을 놓아주고 수~수십 ms 뒤에 그림자 사진을 찍는다. $t\gg\tau$ 에서 위치 분포가 운동량 분포를 $t/m$ 배로 늘린 모양이 되므로(⑪, 문제 16), 사진 한 장이 곧 운동량 분포이다. 구름 폭의 시간 변화 $\sigma^2=\sigma_0^2+\sigma_v^2t^2$ (⑩)에서 온도를 읽는다(탐구 활동 B).
- **어디에 쓰이나** 보스–아인슈타인 응축의 확인(운동량 분포에 날카로운 봉우리가 솟는다), 광격자 속 원자의 결맞음 측정.

### 사례 2. 원자 간섭계
- **원리** 레이저 펄스로 원자의 파동 묶음을 두 운동량 상태로 갈라 다른 길로 보냈다가 다시 합친다(①의 진폭 덧셈). 두 길에서 쌓인 위상 차가 중력·회전에 따라 달라진다.
- **어디에 쓰이나** 정밀 중력계(지하 자원 탐사), 중력 상수 측정, 관성 항법용 자이로스코프.

### 사례 3. 전자 현미경의 결맞음
- **원리** 전자선의 간섭 무늬(예제 1)와 위상 대비 영상은 전자 파동의 결맞음에 달려 있다. 전자원이 작을수록 가로 방향 결맞음이 좋고, 에너지 퍼짐이 작을수록 세로 방향 결맞음이 좋다. 전자 묶음은 펨토초 만에 퍼지므로(예제 12) 초고속 전자 회절에서는 펄스를 다시 압축하는 장치가 필요하다.
- **어디에 쓰이나** 전자 홀로그래피(자기장·전기장 분포 영상), 저온 전자 현미경, 초고속 전자 회절.

### 사례 4. 아토초 과학
- **원리** 두 전자 상태를 짧은 펄스로 함께 들뜨게 하면 ⑨의 중첩이 생겨 전자 밀도가 수 fs 주기로 출렁인다. 아토초($10^{-18}$ s) 펄스로 이 움직임을 찍는다.
- **어디에 쓰이나** 분자 속 전하 이동의 관측, 광전 방출의 시간 지연 측정. 물질 속 전자의 움직임을 보려고 아토초 펄스를 만들어 낸 실험 방법에 2023년 노벨 물리학상이 주어졌다.

### 관련 진로

| 진로 | 하는 일 | 이 단원과의 관계 |
|---|---|---|
| 원자·광 물리 연구자 | 초저온 원자, 원자 시계, 원자 간섭계 | 물질파의 퍼짐과 간섭, 비행 시간 영상 |
| 전자 현미경·분석 기기 엔지니어 | 전자 광학 설계, 영상 해석 | 전자 파동의 결맞음과 간섭 |
| 양자 소자·반도체 연구원 | 양자 우물·나노 소자의 전송 계산 | 확률 흐름과 전류 |
| 계산 물리·계산 화학 연구자 | 시간 의존 슈뢰딩거 방정식의 수치 풀이 | 분할 연산자법, 정규화 보존 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) FFT로 슈뢰딩거 방정식을 풀어 가우스 묶음의 퍼짐 확인하기

**목표** 분할 연산자법으로 시간 의존 슈뢰딩거 방정식을 수치로 풀어 ⑪의 $\sigma(t)$ 와 정규화 보존을 확인하고, 사차 퍼텐셜에서 에렌페스트 정리를 점검한다.

**준비물** python(numpy, matplotlib)

**원리** 아주 짧은 시간 $\Delta t$ 동안 $e^{-i\hat H\Delta t/\hbar}\approx e^{-iV\Delta t/2\hbar}e^{-i\hat T\Delta t/\hbar}e^{-iV\Delta t/2\hbar}$ 로 쪼갠다. 퍼텐셜 단계는 위치 공간에서, 운동 에너지 단계는 운동량 공간에서(⑥의 표처럼 곱셈이 된다) 한다. 각 단계는 절댓값 1인 위상만 곱하므로 정규화가 정확히 보존된다.

```python
import numpy as np
hbar = m = 1.0                                  # ħ = m = 1 단위
N, Lbox = 4096, 400.0
x = np.linspace(-Lbox/2, Lbox/2, N, endpoint=False); dx = x[1] - x[0]
k = 2*np.pi*np.fft.fftfreq(N, d=dx)
s0, k0, dt = 1.0, 2.0, 0.01
psi = (2*np.pi*s0**2)**-0.25*np.exp(-x**2/(4*s0**2) + 1j*k0*x)
V = 0.0*x                                       # 과정 4에서 바꾼다
for n in range(1, 2001):
    psi *= np.exp(-1j*V*dt/(2*hbar))
    psi = np.fft.ifft(np.exp(-1j*hbar*k**2*dt/(2*m))*np.fft.fft(psi))
    psi *= np.exp(-1j*V*dt/(2*hbar))
    if n % 500 == 0:
        rho = abs(psi)**2; xm = np.sum(x*rho)*dx
        print(n*dt, np.sum(rho)*dx, xm, np.sqrt(np.sum((x - xm)**2*rho)*dx))
```

**과정**
1. 코드를 실행해 $t=5,10,15,20$ 에서 정규화, $\langle x\rangle$, $\sigma_x$ 를 기록하고 $v_gt$, $\sigma_0\sqrt{1+t^2/\tau^2}$ ($\tau=2$)와 비교한다.
2. 처음 상태에 $e^{-0.1ix^2}$ 를 곱해(모이는 처프) 다시 실행하고, $\sigma_x$ 가 최소가 되는 시각을 문제 14의 식과 비교한다.
3. 매 단계 $j=\frac{\hbar}{m}\mathrm{Im}(\psi^*\psi')$ 를 `np.gradient` 로 계산해 $\int j\,dx$ 와 $d\langle x\rangle/dt$ 를 비교한다.
4. `V = 0.01*x**4`, `k0 = 0`, 처음 중심을 $x=4$ 로 바꾸고, $d\langle p\rangle/dt$ 와 $-\langle V'\rangle$, 그리고 $-V'(\langle x\rangle)$ 를 함께 그린다.

<!-- 그림 요청: 탐구 활동 A의 예상 결과 두 칸. 왼쪽: 가로축 t(0~20), σx(t)의 수치 결과(점)와 이론 곡선 √(1+t²/4)(선)이 겹친 그래프. 오른쪽: V = 0.01x⁴, 처음 중심 4, 폭 1인 묶음에서 −⟨V′⟩(실선)과 −V′(⟨x⟩)(점선)를 t(0~20)에 대해 그린 그래프 — 두 곡선이 처음에는 거의 같다가 묶음이 퍼지며 어긋나는 모양. -->

**결과 기록**

| $t$ | 정규화 | $\langle x\rangle$ | $v_gt$ | $\sigma_x$ (수치) | $\sigma_x$ (이론) |
|---|---|---|---|---|---|
| 5 | | | | | |
| 10 | | | | | |
| 15 | | | | | |
| 20 | | | | | |

**생각해 보기**
1. 상자 길이 $L_\text{box}$ 가 묶음이 퍼지는 폭보다 작아지면 무슨 일이 생길까? (FFT는 주기 경계 조건을 쓴다.)
2. 과정 4에서 두 힘 곡선이 갈라지기 시작하는 시각을 ⑤의 조건 $\sigma_x^2\lvert F''\rvert\sim\lvert F\rvert$ 로 어림해 보자.

### 활동 B. (자료 분석) 비행 시간 영상으로 원자 구름의 온도 재기

**목표** 놓아준 원자 구름의 폭 자료에 $\sigma^2=\sigma_0^2+\sigma_v^2t^2$ 를 맞추어 온도를 구하고, 이 구름이 최소 불확정 상태와 얼마나 먼지 판단한다.

**자료** 루비듐-87 원자 구름을 놓아준 뒤 시간 $t$ 에 찍은 그림자 사진에서 읽은 가로 폭(표준 편차, 모의 자료)

| $t$ (ms) | 2 | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|
| $\sigma$ ($\mu$m) | 34.8 | 57.3 | 85.7 | 111.8 | 139.1 | 166.8 |

**과정**
1. 스프레드시트에 $t^2$ 과 $\sigma^2$ 열을 만들고, $\sigma^2$ 을 $t^2$ 에 대해 직선 맞춤한다.
2. 기울기에서 $\sigma_v$, 절편에서 $\sigma_0$ 을 구하고 $k_\mathrm{B}T=m\sigma_v^2$ 로 온도를 구한다.
3. $\sigma_0\sigma_p=m\sigma_0\sigma_v$ 를 $\hbar/2$ 와 비교한다.

**결과 기록**

| 기울기 ($\mathrm{m^2/s^2}$) | 절편 ($\mathrm{m^2}$) | $\sigma_v$ | $\sigma_0$ | $T$ | $m\sigma_0\sigma_v/(\hbar/2)$ |
|---|---|---|---|---|---|
| | | | | | |

**생각해 보기**
1. 과정 3의 비가 1보다 수백 배 크게 나온다. 이 구름이 하나의 순수한 파동 묶음이 아니라 여러 상태가 섞인 열적 혼합 상태라는 뜻임을 설명해 보자.
2. ⑩의 식이 이런 혼합 상태에도 그대로 쓰이는 까닭은 무엇일까? (식이 처음 분포의 2차 모멘트만 쓴다는 점을 생각한다.)

---

## ✅ 개념 확인 문제

### 기본

**1.** $\Psi(x,0)=\dfrac{A}{x^2+b^2}$ 이다. (1) 정규화 상수 $A$ 를 구하시오. (2) $\lvert x\rvert<\sqrt3\,b$ 에서 입자를 발견할 확률을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $A=\sqrt{2b^3/\pi}$ (2) $\dfrac23+\dfrac{\sqrt3}{2\pi}=0.942$

(1) $u=x/b$ 로 바꾸면 $\int\dfrac{dx}{(x^2+b^2)^2}=\dfrac{1}{b^3}\int\dfrac{du}{(1+u^2)^2}=\dfrac{\pi}{2b^3}$ 이므로 $A^2=2b^3/\pi$.
(2) $P=\dfrac{2}{\pi}\displaystyle\int_{-\sqrt3}^{\sqrt3}\frac{du}{(1+u^2)^2}=\frac{4}{\pi}\left[\frac{u}{2(1+u^2)}+\frac12\arctan u\right]_0^{\sqrt3}=\frac4\pi\left(\frac{\sqrt3}{8}+\frac\pi6\right)$.

</details>

**2.** $\psi(x)=A(\cos kx+i\alpha\sin kx)$ ($\alpha$ 는 실수)의 확률 흐름을 구하고, $\alpha=1$, $0$, $-1$ 일 때의 뜻을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $j=\dfrac{\hbar k\alpha}{m}\lvert A\rvert^2$

$\psi^*\psi'=\lvert A\rvert^2k(\cos kx-i\alpha\sin kx)(-\sin kx+i\alpha\cos kx)$ 의 허수부는 $\lvert A\rvert^2k\alpha(\cos^2kx+\sin^2kx)=\lvert A\rvert^2k\alpha$. $\alpha=1$ 은 오른쪽으로 가는 평면파 $Ae^{ikx}$, $\alpha=-1$ 은 왼쪽으로 가는 평면파, $\alpha=0$ 은 흐름이 없는 정상파(실수 함수)이다.

</details>

**3.** 전자가 $\psi(x)=(2\pi\sigma^2)^{-1/4}e^{-x^2/4\sigma^2}e^{ik_0x}$ 상태에 있다($\sigma=0.20\ \mathrm{nm}$, $k_0=2.0\times10^{10}\ \mathrm{m^{-1}}$). $\langle p\rangle$ 과 $\langle T\rangle$ (eV)을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\langle p\rangle=2.11\times10^{-24}\ \mathrm{kg\cdot m/s}$, $\langle T\rangle=15.5\ \mathrm{eV}$

$\langle p\rangle=\hbar k_0$. $\langle p^2\rangle=\langle p\rangle^2+\sigma_p^2=\hbar^2(k_0^2+1/4\sigma^2)$ 이므로 $\langle T\rangle=\dfrac{\hbar^2k_0^2}{2m_e}+\dfrac{\hbar^2}{8m_e\sigma^2}=15.25+0.24=15.5\ \mathrm{eV}$. 묶음으로 가두는 데 드는 운동 에너지(0.24 eV)가 덧붙는다.

</details>

**4.** 조화 퍼텐셜 $V=\tfrac12m\omega^2x^2$ 에서 처음 $\langle x\rangle=x_0$, $\langle p\rangle=p_0$ 인 임의의 상태에 대해 $\langle x\rangle(t)$ 를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\langle x\rangle=x_0\cos\omega t+\dfrac{p_0}{m\omega}\sin\omega t$

에렌페스트 정리에서 $d\langle x\rangle/dt=\langle p\rangle/m$, $d\langle p\rangle/dt=-m\omega^2\langle x\rangle$. 힘이 $x$ 의 1차 함수이므로 $\langle V'\rangle=V'(\langle x\rangle)$ 가 정확하고, 두 식은 고전 진동자의 방정식과 같다. 묶음의 모양과 무관하다.

</details>

**5.** 드브로이 파장 $0.50\ \mathrm{nm}$ 인 자유 전자에 대해 (1) 군속도와 위상 속도, (2) 처음 폭 $\sigma_0=1.0\ \mathrm{nm}$ 인 최소 불확정 묶음의 퍼짐 시간과 $1.0\ \mathrm{ps}$ 뒤의 폭을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $v_g=1.46\times10^6\ \mathrm{m/s}$, $v_p=7.3\times10^5\ \mathrm{m/s}$ (2) $\tau=1.7\times10^{-14}\ \mathrm{s}$, $\sigma\approx58\ \mathrm{nm}$

(1) $v_g=h/m_e\lambda=6.626\times10^{-34}/(9.109\times10^{-31}\times0.50\times10^{-9})=1.46\times10^6\ \mathrm{m/s}$, $v_p=v_g/2$.
(2) $\tau=2m_e\sigma_0^2/\hbar=1.73\times10^{-14}\ \mathrm{s}$, $t/\tau=57.9$ 이므로 $\sigma=\sigma_0\sqrt{1+57.9^2}=58\ \mathrm{nm}$.

</details>

### 응용

**6.** 폭 $a=0.50\ \mathrm{nm}$ 인 무한 우물의 전자가 $\Psi(x,0)=\sqrt{0.8}\,\psi_1+\sqrt{0.2}\,\psi_2$ 상태이다. 왼쪽 절반의 확률 $P_\text{L}(t)$ 의 진폭과 주기, 가운데를 지나는 흐름의 최댓값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 진폭 $0.340$, 주기 $0.916\ \mathrm{fs}$, $j_\text{max}=2.3\times10^{15}\ \mathrm{s^{-1}}$

$P_\text{L}=\frac12+2\lvert c_1c_2\rvert\dfrac{4}{3\pi}\cos\omega_{21}t$, $2(0.4)(0.4244)=0.340$. $E_1=\pi^2\hbar^2/2m_ea^2=1.506\ \mathrm{eV}$, 주기 $h/3E_1=0.916\ \mathrm{fs}$. 흐름은 ⑨의 식에서 $W(a/2)=4\pi/a^2$ 이므로 $j_\text{max}=\dfrac{\hbar}{m_e}(0.4)\dfrac{4\pi}{a^2}=2.3\times10^{15}\ \mathrm{s^{-1}}$. 점검: $0.340\,\omega_{21}=0.340\times(2\pi/0.916\ \mathrm{fs})=2.3\times10^{15}\ \mathrm{s^{-1}}$ 로 $dP_\text{L}/dt$ 의 최댓값과 같다.

</details>

**7.** 무한 우물($0<x<a$)의 바닥 상태 $\psi_1=\sqrt{2/a}\sin(\pi x/a)$ 의 운동량 분포 $\lvert\phi_1(p)\rvert^2$ 을 구하고, $p=\pm\pi\hbar/a$ 와 $p=0$ 에서의 값의 비를 구하시오. 고전적으로 '왕복하는 입자의 운동량은 $\pm\pi\hbar/a$ 둘뿐'이라고 예상하는 것과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\lvert\phi_1\rvert^2=\dfrac{4\pi a}{\hbar}\dfrac{\cos^2(pa/2\hbar)}{[\pi^2-(pa/\hbar)^2]^2}$, 비 $\pi^2/16=0.617$

$k=\pi/a$, $q=p/\hbar$ 로 두면 $\int_0^a\sin kx\,e^{-iqx}dx=\dfrac{k(1+e^{-iqa})}{k^2-q^2}$ (적분 안의 함수를 $e^{-iqx}(-iq\sin kx-k\cos kx)/(k^2-q^2)$ 의 도함수로 확인). $\lvert1+e^{-iqa}\rvert^2=4\cos^2(qa/2)$ 이므로 위 식이 된다. $p=0$ 에서 $4a/\pi^3\hbar$, $p\to\pi\hbar/a$ 에서 분모와 분자가 함께 0이 되어 극한 $a/4\pi\hbar$. 비는 $\pi^2/16$.
$\psi_1$ 은 $e^{\pm i\pi x/a}$ 의 합이지만 길이 $a$ 로 잘려 있어 각 성분이 폭 $\sim\hbar/a$ 로 넓어지고, 두 봉우리가 겹쳐 $p=0$ 에서 최대인 하나의 봉우리가 된다. 상태가 높아지면($n$ 이 커지면) $\pm n\pi\hbar/a$ 근처의 두 봉우리가 뚜렷해져 고전적 예상에 다가간다.

<!-- 그림 요청: 문제 7 풀이용 그래프. 가로축 pa/ħ (−4π~4π), 세로축 |φ|²(ħ/a 단위). n=1: (4π)cos²(u/2)/(π²−u²)² 한 봉우리(0에서 최대 4/π³ = 0.129). n=3: 같은 방식의 |φ₃|²로 u = ±3π 근처 두 봉우리. 고전 예상 위치 ±π, ±3π에 세로 점선. -->

</details>

**8.** (1) 에렌페스트 정리를 확장해 $\dfrac{d}{dt}\left\langle\tfrac12(xp+px)\right\rangle=2\langle T\rangle-\langle xV'\rangle$ 임을 보이시오. (2) 정상 상태에서 이 식이 주는 **비리얼 정리**를 쓰고, $V=\lambda x^4$ 에서 $\langle T\rangle$, $\langle V\rangle$ 을 $E$ 로 나타내시오.

<details>
<summary>정답 및 해설</summary>

**정답** (2) $2\langle T\rangle=\langle xV'\rangle$; $\langle T\rangle=\tfrac23E$, $\langle V\rangle=\tfrac13E$

(1) $[\hat x\hat p,\hat H]=[\hat x,\hat H]\hat p+\hat x[\hat p,\hat H]=\dfrac{i\hbar}{m}\hat p^2-i\hbar\hat xV'$. $\hat p\hat x=\hat x\hat p-i\hbar$ 이므로 $\tfrac12(\hat x\hat p+\hat p\hat x)$ 의 교환자도 같다. ⑤의 공식으로 $\dfrac{1}{i\hbar}\langle\cdot\rangle=\langle p^2\rangle/m-\langle xV'\rangle$.
(2) 정상 상태에서 왼쪽이 0이다. $xV'=4\lambda x^4=4V$ 이므로 $\langle T\rangle=2\langle V\rangle$, $E=3\langle V\rangle$. 조화 진동자($xV'=2V$)에서는 $\langle T\rangle=\langle V\rangle=E/2$ 이다.

</details>

**9.** 3차원 구면파 $\psi=A\,e^{ikr}/r$ 의 확률 흐름을 구하고, 반지름 $r$ 인 구면을 지나는 전체 흐름이 $r$ 에 무관함을 보이시오. 이것이 $r>0$ 에서 연속 방정식과 어떻게 맞는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathbf{j}=\dfrac{\hbar k\lvert A\rvert^2}{mr^2}\hat{\mathbf{r}}$, 전체 흐름 $4\pi\hbar k\lvert A\rvert^2/m$

지름 방향 기울기만 있으므로 $\psi^*\partial_r\psi=\lvert A\rvert^2(ik-1/r)/r^2$, 허수부 $\lvert A\rvert^2k/r^2$. 구면 넓이 $4\pi r^2$ 을 곱하면 $r$ 이 사라진다. 정상 상태($\partial\rho/\partial t=0$)이므로 $\nabla\cdot\mathbf{j}=0$ 이어야 하고, $1/r^2$ 장의 발산은 $r>0$ 에서 0이다. 원점에서 나온 확률이 줄지도 늘지도 않고 바깥으로 흘러간다. 산란 단면적을 정의할 때 이 흐름을 쓴다.

</details>

### 융합·서술형

**10.** 슈뢰딩거 방정식이 (가) 시간에 대해 1계이고 (나) 허수 $i$ 를 포함해야 하는 까닭을, 2계 파동 방정식이나 확산 방정식 $\partial\Psi/\partial t=D\,\partial^2\Psi/\partial x^2$ 와 비교하여 서술하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 자유 입자는 $E=p^2/2m$, 즉 $\omega=\hbar k^2/2m$ 을 따라야 한다. 2계 시간 미분의 파동 방정식은 $\omega^2\propto k^2$, 곧 $\omega\propto k$ 를 주어 이 관계와 맞지 않으므로 시간 미분은 1계여야 한다. 그런데 실수 계수의 1계 방정식인 확산 방정식에 $e^{ikx}$ 를 넣으면 $e^{-Dk^2t}$ 로 줄어들 뿐 진동하지 않고, 전체 확률이 보존되지 않는다. 계수에 $i$ 를 넣어야 $e^{-i\omega t}$ 의 진동이 되고, $\hat H$ 의 에르미트성과 함께 $\int\lvert\Psi\rvert^2dx$ 가 보존된다(②). 그 대가로 $\Psi$ 는 복소 함수가 되며, 위상의 기울기가 확률 흐름과 운동량을 나른다(③). 실수 함수는 흐름이 0이므로 진행하는 입자를 나타낼 수 없다.

**채점 포인트** ① $\omega\propto k^2$ 과 2계 방정식의 불일치 ② 확산 방정식은 감쇠하고 확률을 보존하지 않음 ③ $i$ 와 에르미트성으로 정규화 보존 ④ 복소 위상이 흐름·운동량을 나름

</details>

**11.** 에렌페스트 정리로부터 고전역학이 회복되는 조건을 서술하시오. 또 $V=\lambda x^4$ 꼴 덫 안에서 (가) 질량 $1\ \mu\mathrm{g}$ 인 알갱이가 중심에서 $X=10\ \mu\mathrm{m}$ 에 폭 $\sigma=1.0\ \mathrm{nm}$ 로, (나) 전자가 $X=0.10\ \mathrm{nm}$ 에 폭 $\sigma=0.050\ \mathrm{nm}$ 로 있을 때 평균 힘의 상대 보정을 구하고 비교하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 에렌페스트 정리 $m\,d^2\langle x\rangle/dt^2=\langle F\rangle$ 는 언제나 정확하지만, 중심이 고전 궤도를 따르려면 $\langle F(x)\rangle\approx F(\langle x\rangle)$ 이어야 한다. 전개하면 보정은 $\tfrac12F''\sigma_x^2$ 이므로 묶음의 폭이 힘이 눈에 띄게 변하는 길이보다 충분히 작아야 하고, 그 조건이 운동하는 동안 유지되어야 한다(퍼짐 시간 $\tau=2m\sigma^2/\hbar$ 가 관측 시간보다 길어야 한다). 예제 6에서 보정은 $3\sigma^2/X^2$ 이다. (가) $3(10^{-9}/10^{-5})^2=3\times10^{-8}$ — 측정할 수 없을 만큼 작고, 퍼짐 시간도 예제 12에 따라 실험 시간보다 비교할 수 없이 길다. (나) $3(0.5)^2=0.75$ — 평균 힘이 75 % 달라져 '전자의 궤도'라는 고전적 그림이 의미를 잃고, 퍼짐 시간도 $2m_e\sigma^2/\hbar\approx4\times10^{-17}\ \mathrm{s}$ 로 짧다.

**채점 포인트** ① $\langle F(x)\rangle$ 와 $F(\langle x\rangle)$ 의 구별 ② 폭 조건과 1차 함수 힘의 예외 ③ 퍼짐 시간 조건 ④ 두 보정값 $3\times10^{-8}$, $0.75$

</details>

### 실력 다지기

**12.** 어떤 무한 우물 속 전자의 상태가 $c_1\psi_1+c_2\psi_2$ ($c_1$, $c_2$ 는 양의 실수)이다. 수치 계산으로 얻은 왼쪽 절반의 확률이 다음과 같다(모의 자료).

| $t$ (fs) | 0 | 0.3 | 0.6 | 0.9 | 1.2 | 1.5 | 1.8 | 2.1 | 2.4 | 2.7 |
|---|---|---|---|---|---|---|---|---|---|---|
| $P_\text{L}$ | 0.800 | 0.708 | 0.489 | 0.277 | 0.201 | 0.308 | 0.533 | 0.738 | 0.797 | 0.674 |

(1) 진동 주기와 진폭을 읽고, 우물의 폭 $a$ 를 구하시오. (2) $\lvert c_1\rvert^2$ 을 구하시오. 자료만으로 하나로 정해지지 않는다면 무엇을 더 재야 하는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 주기 약 $2.35\ \mathrm{fs}$, 진폭 $0.30$, $a\approx0.80\ \mathrm{nm}$ (2) $0.854$ 또는 $0.146$

(1) 최소(0.20)가 약 1.17 fs, 다음 최대가 약 2.35 fs 이다. $\hbar\omega_{21}=3E_1$ 이므로 $E_1=h/3T=4.136\times10^{-15}\ \mathrm{eV\cdot s}/(3\times2.35\times10^{-15}\ \mathrm{s})=0.587\ \mathrm{eV}$, $a=\pi\hbar/\sqrt{2m_eE_1}=0.80\ \mathrm{nm}$.
(2) 진폭 $2c_1c_2(4/3\pi)=0.30$ 에서 $c_1c_2=0.353$, $c_1^2(1-c_1^2)=0.125$ 이므로 $c_1^2=0.854$ 또는 $0.146$. $P_\text{L}$ 은 $c_1\leftrightarrow c_2$ 를 바꿔도 같으므로 구별되지 않는다. 에너지의 기댓값 $\langle H\rangle=(c_1^2+4c_2^2)E_1$ (0.84 eV 또는 2.09 eV)을 재거나, 에너지 측정을 되풀이해 $E_1$ 이 나오는 비율을 재면 정해진다.

<!-- 그림 요청: 문제 12의 자료 그래프. 가로축 t(0~3 fs), 세로축 P_L(0~1). 표의 10개 점만 찍고(곡선은 그리지 않는다), 가로 점선 0.5를 넣는다. -->

</details>

**13.** 퍼텐셜에 허수부가 있는 $V=V_R(x)-i\Gamma/2$ ($\Gamma>0$ 상수)를 생각하자. (1) 연속 방정식이 $\partial\rho/\partial t+\nabla\cdot\mathbf{j}=-(\Gamma/\hbar)\rho$ 로 바뀜을 보이고, 전체 확률 $N(t)$ 를 구하시오. (2) $\Gamma=1.0\ \mathrm{meV}$ 일 때 확률이 $1/e$ 로 줄어드는 시간을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $N(t)=N(0)e^{-\Gamma t/\hbar}$ (2) $0.66\ \mathrm{ps}$

(1) ③의 유도에서 $V$ 항이 상쇄되지 않고 $\frac{1}{i\hbar}[\Psi^*V\Psi-(V\Psi)^*\Psi]=\frac{1}{i\hbar}(V-V^*)\rho=\frac{1}{i\hbar}(-i\Gamma)\rho=-\frac{\Gamma}{\hbar}\rho$ 가 남는다. 전체를 적분하면 흐름 항이 사라져 $dN/dt=-(\Gamma/\hbar)N$.
(2) $\hbar/\Gamma=1.055\times10^{-34}/1.602\times10^{-22}=6.6\times10^{-13}\ \mathrm{s}$.
허수 퍼텐셜은 입자가 '다른 통로로 빠져나감'(흡수·붕괴)을 나타낸다. 정상 상태의 에너지가 $E-i\Gamma/2$ 가 되어 ⑧의 성질 (가)가 깨지고, 이 상태의 에너지 폭이 $\Gamma$ 이다. 수명 $\hbar/\Gamma$ 와 폭 $\Gamma$ 의 관계는 물리화학 7의 자연 선 너비와 같다.

</details>

**14.** 처음 상태가 $\Psi(x,0)=(2\pi\sigma_0^2)^{-1/4}e^{-x^2/4\sigma_0^2}e^{-i\beta x^2}$ ($\beta>0$)인 자유 입자가 있다. (1) $C$ 와 $\sigma_p$ 를 구하시오. (2) 폭이 최소가 되는 시각 $t^*$ 와 최소 폭 $\sigma_\text{min}$ 을 구하고, 그 순간 $\sigma_\text{min}\sigma_p=\hbar/2$ 임을 보이시오. (3) 전자, $\sigma_0=10\ \mathrm{nm}$, $\beta=1.0\times10^{15}\ \mathrm{m^{-2}}$ 일 때 $t^*$ 와 $\sigma_\text{min}$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $C=-2\hbar\beta\sigma_0^2$, $\sigma_p=\hbar\sqrt{1/4\sigma_0^2+4\beta^2\sigma_0^2}$ (2) $t^*=\dfrac{8m\beta\sigma_0^4}{\hbar(1+16\beta^2\sigma_0^4)}$, $\sigma_\text{min}=\dfrac{\sigma_0}{\sqrt{1+16\beta^2\sigma_0^4}}$ (3) $t^*=0.60\ \mathrm{ps}$, $\sigma_\text{min}=9.3\ \mathrm{nm}$

(1) ⑦의 처프 계산에서 $\beta\to-\beta$. $\tfrac12\langle xp+px\rangle=\hbar\,\mathrm{Re}\!\int x\psi^*(-i\psi')dx=\hbar(-2\beta)\langle x^2\rangle$, $\langle x\rangle=\langle p\rangle=0$.
(2) ⑩의 식에서 $t^*=-mC/\sigma_p^2$, $\sigma_\text{min}^2=\sigma_0^2-C^2/\sigma_p^2=\sigma_0^2\left[1-\dfrac{16\beta^2\sigma_0^4}{1+16\beta^2\sigma_0^4}\right]$. $\sigma_\text{min}^2\sigma_p^2=\dfrac{\sigma_0^2}{1+16\beta^2\sigma_0^4}\cdot\dfrac{\hbar^2(1+16\beta^2\sigma_0^4)}{4\sigma_0^2}=\dfrac{\hbar^2}{4}$.
(3) $16\beta^2\sigma_0^4=0.16$, $t^*=\dfrac{8(9.109\times10^{-31})(10^{15})(10^{-8})^4}{(1.055\times10^{-34})(1.16)}=6.0\times10^{-13}\ \mathrm{s}$, $\sigma_\text{min}=10/\sqrt{1.16}=9.3\ \mathrm{nm}$.
초점에서 처프가 사라지며 최소 불확정 가우스가 된다. 거꾸로 된 처프는 ⑪의 묶음을 시간을 거슬러 돌린 것이다.

</details>

**15.** 삼각형 모양 $\psi(x)=A(1-\lvert x\rvert/a)$ ($\lvert x\rvert<a$, 바깥은 0)에서 $\sigma_x$, $\sigma_p$ 와 곱 $\sigma_x\sigma_p$ 를 구하고, 가우스(0.5ħ)·지수(예제 5, 0.707ħ) 모양과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\sigma_x=a/\sqrt{10}$, $\sigma_p=\sqrt3\,\hbar/a$, $\sigma_x\sigma_p=\sqrt{3/10}\,\hbar=0.548\hbar$

$\int\lvert\psi\rvert^2=\tfrac23A^2a=1$ 에서 $A^2=3/2a$. $\langle x^2\rangle=2A^2\int_0^ax^2(1-x/a)^2dx=2A^2a^3/30=a^2/10$. $\psi'=\mp A/a$ 이므로 $\langle p^2\rangle=\hbar^2\cdot2a\cdot A^2/a^2=3\hbar^2/a^2$ (뾰족점의 델타 함수는 $\int\lvert\psi'\rvert^2$ 꼴에서 문제가 되지 않는다). 곱 $0.548\hbar$ 는 하한에 가깝다. 모양이 가우스에 가까울수록 하한에 다가가고, 꼭짓점이 날카로운 지수 모양은 운동량 꼬리가 길어 곱이 크다.

</details>

### 도전

**16.** (1) 자유 입자에서 충분히 긴 시간 뒤 $\lvert\Psi(x,t)\rvert^2\to\dfrac{m}{t}\left\lvert\phi\!\left(\dfrac{mx}{t}\right)\right\rvert^2$ 이 됨을 보이시오(⑩의 적분에서 위상을 $p$ 에 대한 완전제곱으로 고치고, $\phi(p)$ 가 정류점 둘레에서 천천히 변한다고 본다). '충분히 긴 시간'의 조건을 처음 폭 $\sigma_0$ 로 쓰시오. (2) 처음 상태가 예제 7의 $e^{-\lvert x\rvert/a}$ 인 입자를 놓아주면 먼 훗날 위치 분포는 어떤 모양인가? (3) 이 결과가 비행 시간 영상(STEP 6)의 원리임을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) $px-\dfrac{p^2t}{2m}=-\dfrac{t}{2m}\left(p-\dfrac{mx}{t}\right)^2+\dfrac{mx^2}{2t}$. 지수 $-\dfrac{it}{2m\hbar}(p-p_x)^2$ ($p_x=mx/t$)은 $t$ 가 크면 $p_x$ 둘레 폭 $\sqrt{2m\hbar/t}$ 의 좁은 구간 밖에서 빠르게 진동해 상쇄된다. 이 폭이 $\phi$ 가 변하는 운동량 눈금 $\hbar/\sigma_0$ 보다 훨씬 작으면, 곧 $t\gg m\sigma_0^2/\hbar\sim\tau$ 이면 $\phi(p)\approx\phi(p_x)$ 를 밖으로 꺼낼 수 있다. 남은 프레넬 적분 $\int e^{-it(p-p_x)^2/2m\hbar}dp=\sqrt{2\pi m\hbar/it}$ 를 쓰면 $\Psi\approx\sqrt{\dfrac{m}{it}}\,\phi\!\left(\dfrac{mx}{t}\right)e^{imx^2/2\hbar t}$, 따라서 $\lvert\Psi\rvert^2\approx\dfrac{m}{t}\lvert\phi(mx/t)\rvert^2$. (정규화: $\int\frac{m}{t}\lvert\phi(mx/t)\rvert^2dx=\int\lvert\phi\rvert^2dp=1$.)
(2) $\lvert\phi\rvert^2\propto[1+(pa/\hbar)^2]^{-2}$ 이므로 위치 분포는 $[1+(mxa/\hbar t)^2]^{-2}$ 꼴, 폭은 $\hbar t/ma$ 로 자란다. 처음의 뾰족한 지수 모양이 아니라 운동량 분포의 모양이 나타난다.
(3) 위치 $x$ 에 도착한 부분은 운동량 $mx/t$ 를 가진 성분이다. 그러므로 긴 시간 뒤 사진 한 장의 밀도 분포를 $x\to mx/t$ 로 눈금만 바꾸면 처음 상태의 운동량 분포가 된다. 원자 간섭계·보스–아인슈타인 응축 실험에서 운동량 분포를 이렇게 잰다.

**채점 포인트** ① 완전제곱과 정류점 $p=mx/t$ ② 시간 조건 $t\gg m\sigma_0^2/\hbar$ ③ 인자 $m/t$ 와 정규화 점검 ④ 운동량 분포가 위치로 옮겨진다는 해석

</details>

**17.** 한 학생이 $\hbar=m=1$ 단위에서 격자 간격 $\Delta x=0.1$, 시간 간격 $\Delta t=0.001$ 로 슈뢰딩거 방정식을 **앞쪽 오일러법** $\Psi_{n+1}=\Psi_n-\dfrac{i\Delta t}{\hbar}\hat H\Psi_n$ 으로 풀었더니(운동 에너지 항은 FFT로 정확히 계산했다), 가우스 묶음의 정규화가 몇백 걸음 만에 폭발적으로 커졌다. (1) 에너지 $E$ 인 고유 성분 하나가 한 걸음에 몇 배가 되는지 구하고, 정규화가 커지는 까닭을 설명하시오. (2) 격자가 나타낼 수 있는 가장 큰 파수 $\pi/\Delta x$ 성분에서 그 배수와 100걸음 뒤의 배수를 구하시오. (3) 이 문제를 고치는 방법 두 가지를 제안하고, 각각이 정규화를 보존하는 까닭을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) 고유 성분에 $\hat H\to E$ 이므로 한 걸음에 $g=1-iE\Delta t/\hbar$ 배, $\lvert g\rvert=\sqrt{1+(E\Delta t/\hbar)^2}>1$. 모든 성분이 조금씩 커지므로 정규화가 매 걸음 늘어난다. 정확한 전개 인자 $e^{-iE\Delta t/\hbar}$ 는 크기가 1이다(②의 정규화 보존).
(2) $E_\text{max}=\tfrac12(\pi/0.1)^2=493$, $E\Delta t=0.493$, $\lvert g\rvert=1.115$. 100걸음 뒤 $1.115^{100}\approx5\times10^4$ 배. 처음에 이 성분이 반올림 오차 정도로만 있어도 몇백~몇천 걸음 뒤에는 묶음 전체를 압도한다. (2차 도함수를 3점 차분으로 계산했다면 가장 큰 고유값이 $2/\Delta x^2=200$ 이라 $\lvert g\rvert=1.020$, 100걸음 뒤 약 7배로 자람이 느릴 뿐 결론은 같다.)
(3) ① 크랭크–니컬슨법 $(1+\frac{i\Delta t}{2\hbar}\hat H)\Psi_{n+1}=(1-\frac{i\Delta t}{2\hbar}\hat H)\Psi_n$: 고유 성분의 배수가 $\dfrac{1-iE\Delta t/2\hbar}{1+iE\Delta t/2\hbar}$ 로 크기가 정확히 1이다. ② 분할 연산자법(탐구 활동 A): 위치·운동량 공간에서 각각 크기 1인 위상만 곱한다. 두 방법 모두 $\hat H$ 의 에르미트성을 수치 계산에서도 지키는 '유니터리' 방법이다.

**채점 포인트** ① 증폭 인자 $\lvert1-iE\Delta t/\hbar\rvert>1$ ② 가장 높은 파수 성분이 가장 빨리 자람(수치 값) ③ 크기 1인 전개 인자를 주는 두 방법 ④ 정규화 보존과 에르미트성의 연결

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 전자를 하나씩 보내도 간섭 무늬가 쌓인다. 구별할 수 없는 경로는 **확률 진폭을 더한 뒤 제곱**한다. 이것이 선형이고 위상을 가진 파동 함수를 요구한다.
- 슈뢰딩거 방정식 $i\hbar\,\partial_t\Psi=\hat H\Psi$ 는 선형·시간 1계·복소이다. $\hat H$ 가 에르미트(실수 $V$)이므로 정규화가 시간이 지나도 유지된다.
- 확률은 국소적으로 보존된다: $\partial\rho/\partial t+\nabla\cdot\mathbf{j}=0$, $\mathbf{j}=\frac{\hbar}{m}\mathrm{Im}(\Psi^*\nabla\Psi)=\rho\nabla S/m$. 실수 파동 함수는 흐르지 않고, 반대로 가는 두 평면파의 흐름은 간섭 항 없이 빼진다.
- 기댓값은 $\langle Q\rangle=\int\Psi^*\hat Q\Psi\,dx$, $\hat p=-i\hbar\partial_x$ 이다. $m\,d\langle x\rangle/dt=m\int j\,dx$ 가 운동량 연산자의 꼴을 정해 준다.
- $d\langle Q\rangle/dt=\langle[\hat Q,\hat H]\rangle/i\hbar+\langle\partial_t\hat Q\rangle$ 은 푸아송 괄호 식의 양자판이다. 여기서 **에렌페스트 정리** $d\langle x\rangle/dt=\langle p\rangle/m$, $d\langle p\rangle/dt=-\langle V'\rangle$ 가 나온다. 고전 극한에는 $\langle F(x)\rangle\approx F(\langle x\rangle)$, 곧 좁은 묶음이 필요하다.
- 운동량 공간의 파동 함수 $\phi(p)=(2\pi\hbar)^{-1/2}\int\psi e^{-ipx/\hbar}dx$ 의 $\lvert\phi\rvert^2$ 은 운동량 측정의 확률 밀도이다. 두 공간에서 $\hat x$ 와 $\hat p$ 는 곱셈과 미분의 역할을 바꾼다.
- 푸리에 폭 관계에서 $\sigma_x\sigma_p\ge\hbar/2$ 이고, 등호는 일정한 파수를 가진 가우스 묶음뿐이다. 위상이 휘면(처프) 운동량이 넓어진다.
- 정상 상태 $\psi e^{-iEt/\hbar}$ 의 에너지는 실수이고 $E>V_\text{min}$ 이며, 1차원에서 흐름이 일정하다. 일반해는 $\sum c_n\psi_ne^{-iE_nt/\hbar}$ 이고, 두 상태의 중첩은 밀도와 흐름이 보어 진동수 $\omega_{21}$ 로 함께 출렁인다.
- 자유 입자는 운동량 공간에서 $\Phi=\phi e^{-ip^2t/2m\hbar}$ 로 풀리고, 운동량 분포는 변하지 않는다. 묶음의 폭은 모양과 무관하게 $\sigma_x^2(t)=\sigma_0^2+2Ct/m+\sigma_p^2t^2/m^2$ 이다.
- 가우스 묶음은 복소 폭 $\sigma_0^2(1+it/\tau)$, 퍼짐 시간 $\tau=2m\sigma_0^2/\hbar$ 로 퍼지며 처프와 속도장 $v=v_g+(x-v_gt)t/(t^2+\tau^2)$ 을 스스로 만든다. 오랜 시간 뒤 위치 분포는 운동량 분포의 모양이 된다.

| 주요 식 | 쓰임 |
|---|---|
| $i\hbar\,\partial_t\Psi=\left[-\frac{\hbar^2}{2m}\nabla^2+V\right]\Psi$, $\int\lvert\Psi\rvert^2d^3r=1$ | 운동 방정식과 정규화 |
| $\partial_t\rho+\nabla\cdot\mathbf{j}=0$, $\mathbf{j}=\frac{\hbar}{m}\mathrm{Im}(\Psi^*\nabla\Psi)$ | 확률 흐름, 반사·투과·단면적 |
| $\dfrac{d\langle Q\rangle}{dt}=\dfrac{\langle[\hat Q,\hat H]\rangle}{i\hbar}+\left\langle\dfrac{\partial\hat Q}{\partial t}\right\rangle$ | 기댓값의 운동 방정식 |
| $\dfrac{d\langle x\rangle}{dt}=\dfrac{\langle p\rangle}{m}$, $\dfrac{d\langle p\rangle}{dt}=-\langle V'\rangle$ | 에렌페스트 정리 |
| $\phi(p)=\dfrac{1}{\sqrt{2\pi\hbar}}\displaystyle\int\psi e^{-ipx/\hbar}dx$, $\int\lvert\psi\rvert^2dx=\int\lvert\phi\rvert^2dp$ | 운동량 공간, 파스발 정리 |
| $\sigma_x\sigma_p\ge\hbar/2$ | 불확정성(가우스에서 등호) |
| $\Psi=\sum c_n\psi_ne^{-iE_nt/\hbar}$, $c_n=\int\psi_n^*\Psi(x,0)dx$ | 정상 상태 전개 |
| $\sigma_x^2(t)=\sigma_0^2+2Ct/m+\sigma_p^2t^2/m^2$ | 자유 묶음의 폭 |
| $\sigma(t)=\sigma_0\sqrt{1+t^2/\tau^2}$, $\tau=2m\sigma_0^2/\hbar$ | 가우스 묶음의 퍼짐 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 파동 함수(wave function) | 입자의 상태를 나타내는 복소 함수, 절댓값 제곱이 확률 밀도 |
| 확률 진폭 | 제곱하면 확률이 되는 복소수, 구별할 수 없는 경로끼리 더한다 |
| 정규화(규격화) | 전체 확률이 1이 되도록 파동 함수의 크기를 맞추는 것 |
| 에르미트 연산자 | $\int f^*(\hat Ag)=\int(\hat Af)^*g$ 를 만족하는 연산자, 정규화 보존과 실수 기댓값의 근거 |
| 확률 흐름 밀도(probability current density) | 단위 시간에 단위 넓이를 지나는 확률, $\frac{\hbar}{m}\mathrm{Im}(\Psi^*\nabla\Psi)$ |
| 연속 방정식 | 밀도의 변화율과 흐름의 발산이 상쇄된다는 국소 보존 법칙 |
| 기댓값(expectation value) | 같은 상태를 많이 준비해 같은 측정을 했을 때의 평균 |
| 에렌페스트 정리(Ehrenfest theorem) | 위치·운동량의 기댓값이 따르는 뉴턴 법칙 꼴의 운동 방정식 |
| 운동량 공간의 파동 함수 | 위치 파동 함수의 푸리에 변환 $\phi(p)$, $\lvert\phi\rvert^2$ 이 운동량 분포 |
| 파스발(플랑슈렐) 정리 | 위치 공간과 운동량 공간의 전체 확률이 같다는 정리 |
| 최소 불확정 상태 | $\sigma_x\sigma_p=\hbar/2$ 인 가우스 묶음 |
| 처프(chirp) | 위상이 위치의 2차 함수여서 국소 파수가 자리에 따라 변하는 것 |
| 정상 상태(stationary state) | 확률 분포가 시간에 무관한 에너지 고유 상태 |
| 파동 묶음(wave packet) | 여러 평면파를 겹쳐 공간에 모은 파동 |
| 군속도(group velocity) | 묶음의 중심이 움직이는 속력 $d\omega/dk$, 자유 입자에서 $p/m$ |
| 퍼짐 시간 | 가우스 묶음의 폭이 $\sqrt2$ 배가 되는 시간 $\tau=2m\sigma_0^2/\hbar$ |

### 다음 단원으로

이 단원에서는 슈뢰딩거 방정식의 일반 성질을 세우고 자유 입자를 끝까지 풀었다. 정상 상태가 $E>V_\text{min}$ 을 만족하고, 1차원에서 확률 흐름이 일정하며, 짝 퍼텐셜에서 짝·홀 해로 나눌 수 있다는 것을 증명했지만, 실제로 퍼텐셜이 있을 때 어떤 에너지가 허용되는지는 아직 묻지 않았다. 다음 단원 「1차원 퍼텐셜 문제」에서는 무한·유한 우물, 델타 함수 퍼텐셜, 계단과 장벽, 조화 진동자의 시간 무관 방정식을 직접 풀어 속박 상태의 양자화와 산란 상태의 반사·투과를 구한다. 그때 이 단원의 확률 흐름이 반사·투과 계수를 정의하고, 정상 상태 전개가 우물 속 파동 묶음의 되살아남을 설명한다. 연산자와 운동량 표현, 불확정성의 일반 이론은 「양자역학의 형식 체계」에서 디랙 표기로 다시 정리한다.
