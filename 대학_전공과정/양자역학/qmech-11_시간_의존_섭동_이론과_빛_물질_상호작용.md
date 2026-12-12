# 양자역학 11. 시간 의존 섭동 이론과 빛–물질 상호작용 — 흔들리는 장이 상태를 옮기는 규칙, 그리고 원자가 저절로 빛을 내는 까닭
<!-- prev: qmech-10, qmech-7, pchem-10, emag-9 -->
<!-- next: qmech-12 -->

> [!NOTE]
> **이 단원의 범위**
> - 시간에 따라 변하는 해밀토니안과 계수의 운동 방정식, 2준위계의 엄밀해: 회전파 근사와 라비 진동(스핀 자기 공명과의 대응)
> - 1차 시간 의존 섭동 이론, 사인꼴 섭동과 공명 전이($\mathrm{sinc}^2$ 꼴의 선, 에너지–시간 폭), 섭동 이론이 깨지는 조건
> - 전기 쌍극자 근사, 비결맞는 빛에 의한 흡수와 유도 방출(방향·편광 평균의 1/3), 아인슈타인 $B$ 계수
> - 자발 방출과 아인슈타인의 열평형 논증, $A=\omega_0^3\lvert\boldsymbol{\wp}\rvert^2/3\pi\varepsilon_0\hbar c^3$, 고전 쌍극자 복사와의 대응, 광자로 본 자발 방출(맛보기)
> - 들뜬 상태의 수명과 자연 선폭: 수소 2p → 1s 의 수명 1.6 ns, 가지 비율, 로런츠 선 모양
> - 선택 규칙의 정리(반전성·각운동량·스핀)와 2s 준안정 상태, 고차 다중극 전이의 크기
> - 페르미 황금률과 연속 상태로의 전이(광이온화·광전 효과 맛보기)
> - 단열 근사와 기하학적 위상(베리 위상): 천천히 도는 자기장을 따라가는 스핀, 입체각의 절반 / 갑작스러운 변화 근사(문제)

**학습 목표**

1. 시간에 따라 변하는 섭동이 있을 때 비섭동 고유 상태의 계수 $c_n(t)$ 가 따르는 연립 방정식을 유도하고, 2준위계에 회전파 근사를 써서 라비 공식을 얻으며, 양자역학 7 의 스핀 자기 공명과 항목별로 대응시킬 수 있다.
2. 1차 시간 의존 섭동 이론으로 전이 진폭을 행렬 원소의 푸리에 성분으로 쓰고, 펄스 섭동의 단열 극한과 갑작스러운 극한을 해석할 수 있다.
3. 사인꼴 섭동의 전이 확률 $\sin^2[(\omega_0-\omega)t/2]/(\omega_0-\omega)^2$ 를 유도하여 공명 폭과 에너지–시간 관계를 읽고, 엄밀해와 비교해 섭동 이론이 깨지는 조건을 정량적으로 말할 수 있다.
4. 전기 쌍극자 근사에서 비결맞는 빛에 의한 흡수·유도 방출률을 유도하고(방향·편광 평균 1/3), 아인슈타인의 열평형 논증으로 자발 방출 계수 $A$ 를 구할 수 있다.
5. 수소 2p, 3s, 3p, 3d 상태의 자발 방출률·수명·가지 비율·자연 선폭을 계산하고, 고전 쌍극자 복사(전자기학 9)와의 대응을 설명할 수 있다.
6. 선택 규칙을 반전성·각운동량·스핀으로 정리하여 준안정 상태가 생기는 까닭을 설명하고, 페르미 황금률로 연속 상태로의 전이율을 계산할 수 있다.
7. 단열 정리를 서술하고, 천천히 도는 자기장을 따라가는 스핀이 얻는 기하학적 위상이 입체각의 절반임을 유도할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 2준위 진동과 시간 전개(양자역학 3), 광자 맛보기(양자역학 4), 선택 규칙(양자역학 6), 라비 진동(양자역학 7), 시간 무관 섭동(양자역학 9), 아인슈타인 계수·선폭(물리화학 10), 세기와 쌍극자 복사(전자기학 8·9) |
| STEP 2. 기초 다지기 | $\sin^2(xt/2)/x^2$ 와 델타 함수, 빠르게 도는 위상의 적분, 방향 평균 1/3, 스펙트럼 에너지 밀도 |
| STEP 3. 핵심 개념 | 계수의 운동 방정식 → 라비 진동 → 1차 섭동 이론 → 사인꼴 섭동과 공명 → 쌍극자 근사와 흡수·유도 방출 → 자발 방출 → 수명과 선폭 → 선택 규칙 → 황금률 → 단열 근사와 베리 위상 |
| STEP 4. 오개념 바로잡기 | "섭동 이론의 전이 확률은 시간에 비례해 끝없이 커진다", "자발 방출은 고전 전자기학으로 설명된다", "선택 규칙을 어기면 전이가 전혀 없다" 같은 착각 |
| STEP 5. 대학원·연구로 | 양자 전기역학의 자발 방출과 램 이동, 공동 속 원자(퍼셀 효과), 열린 양자계의 주 방정식 |
| STEP 6. 생활·산업·진로 | 원자시계와 라비·램지 분광, 레이저 냉각, 형광 표지와 FRET, 위상 큐비트와 기하학적 게이트 |

---

## 🗺️ 단원 들어가기

지금까지 이 과목의 문제는 거의 모두 **정상 상태**를 구하는 일이었다. 우물, 진동자, 수소 원자의 고유 상태는 확률 분포가 시간에 따라 변하지 않는다. 그렇다면 수소 원자는 왜 2p 상태에 머물지 않고 약 1.6 ns 만에 빛을 내며 1s 로 떨어지는가? 해밀토니안이 시간에 무관하면 고유 상태는 영원히 고유 상태이다. 무언가가 해밀토니안을 **시간에 따라** 흔들어야 한다.

가장 흔한 '흔드는 것'은 빛이다. 진동하는 전기장이 원자의 전하를 흔들면, 원자는 아래 상태와 위 상태의 중첩이 되고 그 중첩의 비율이 시간에 따라 바뀐다. 장이 세고 진동수가 정확히 맞으면 원자는 두 상태 사이를 규칙적으로 오가고(**라비 진동**), 장이 약하면 위 상태로 옮겨 갈 확률이 아주 조금 생긴다(**섭동 이론**). 빛이 여러 진동수가 섞인 비결맞는 빛이면 그 작은 확률이 시간에 비례해 쌓여 일정한 **전이율**이 된다. 물리화학 「분자 분광학」에서 결과만 받아 쓴 아인슈타인 $B$ 계수가 바로 이 전이율이다.

그런데 빛이 전혀 없어도 들뜬 원자는 빛을 낸다. 1917년 아인슈타인은 원자의 세부를 몰라도 **열평형**만 요구하면 이 자발 방출의 세기가 흡수의 세기로 정해짐을 보였다. 이 단원은 그 논증을 따라가 수소 2p 의 수명을 직접 계산하고, 왜 2s 는 그보다 1억 배 가까이 오래 사는지(선택 규칙), 들뜬 상태가 연속 상태로 빠져나갈 때의 일반 규칙(페르미 황금률)이 무엇인지 차례로 본다. 마지막으로 해밀토니안을 **아주 천천히** 바꾸는 반대 극한에서, 상태가 제자리로 돌아와도 지울 수 없는 위상이 남는다는 사실(베리 위상)을 맛본다.

```mermaid
flowchart LR
    A["시간에 따라 변하는 H′(t)"] --> B["계수의 운동 방정식<br/>c_a, c_b"]
    B --> C["2준위 엄밀해<br/>라비 진동"]
    B --> D["1차 섭동 이론<br/>c_b ∝ ∫H′e^(iω₀t)dt"]
    C -->|"약한 장의 극한"| E["사인꼴 섭동<br/>sinc² 공명"]
    D --> E
    E --> F["비결맞는 빛<br/>흡수·유도 방출 B"]
    F --> G["열평형 논증<br/>자발 방출 A"]
    G --> H["수명·자연 선폭<br/>수소 2p 1.6 ns"]
    F --> I["선택 규칙<br/>2s 준안정"]
    E --> J["페르미 황금률<br/>연속 상태"]
    A --> K["느린 변화<br/>단열 정리"]
    K --> L["베리 위상<br/>입체각의 절반"]
    J --> M["다음 단원<br/>산란 이론"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 양자역학 「양자역학의 형식 체계」 '2준위계의 행렬 역학', '에너지–시간 불확정성', 맛보기 '상호작용 묘사' | 정적 결합 $A$ 에 의한 진동 $P_{1\to2}=\sin^22\theta\,\sin^2(\Delta E\,t/2\hbar)$, 시간 전개 연산자, 폭–수명 관계 | 바깥에서 **진동하는** 결합에 의한 전이, 상호작용 묘사의 1차 항이 섭동 이론임을 확인 |
| 양자역학 「조화 진동자와 연산자 방법」 '포논과 광자 맛보기', '갑자기 켠 전기장' | 전자기장의 방식 = 진동자, 진공 요동, $\bar n=1/(e^{\hbar\omega/k_\mathrm{B}T}-1)$ | 펄스 전기장이 진동자를 들뜨게 하는 확률, 자발 방출의 '+1' 이 진공 요동임 |
| 양자역학 「3차원 문제와 수소 원자」 '스펙트럼과 선택 규칙' | $\Delta l=\pm1$, $\Delta m=0,\pm1$ 의 유도, $\langle100\vert z\vert210\rangle=0.745\,a_0$, 2s 의 준안정성(결과) | 그 행렬 원소로 2p 의 수명을 계산, 스핀·다중극까지 넣은 선택 규칙 정리 |
| 양자역학 「스핀과 각운동량의 덧셈」 '자기 공명과 라비 진동' | 회전 틀에서 정확히 푼 스핀 1/2 의 라비 공식, 어긋남 $\Delta=\omega-\omega_0$, $\pi$ 펄스 | 같은 수학을 전기 쌍극자로 결합한 **일반 2준위계**에 쓰고, 회전파 근사의 뜻을 밝힘 |
| 양자역학 「시간 무관 섭동 이론」 | $\hat H=\hat H^0+\hat H'$, $E_n^{(1)}=H'_{nn}$, 상태 보정의 에너지 분모 | 시간 의존 섭동에서는 에너지 분모 대신 **시간 적분**이 나온다 |
| 물리화학 「분자 분광학」 '빛과 물질의 상호작용', '선 너비' | 세 과정과 아인슈타인 계수, $B=\lvert\mu_{fi}\rvert^2/6\varepsilon_0\hbar^2$ (결과), $A/B=8\pi h\nu^3/c^3$, 자연·도플러·충돌 넓어짐 | $B$ 와 $A$ 를 슈뢰딩거 방정식에서 유도, 수명과 로런츠 선 모양을 진폭의 감쇠에서 유도 |
| 전자기학 「전자기파」 '에너지·운동량 수송과 세기' | $u=\varepsilon_0E^2$, 세기 $I=\tfrac12c\varepsilon_0E_0^2$ | 빛의 세기를 전이율로 바꾸는 다리 |
| 전자기학 「퍼텐셜과 복사」 '전기 쌍극자 복사', '복사 반작용' | $\langle P\rangle=\mu_0p_0^2\omega^4/12\pi c$, 고전 진동자의 수명 | 자발 방출률 $\times\hbar\omega_0$ 와 고전 일률의 대응, 진동자 세기 |

기호를 맞춰 두자. 물리화학 10 의 두 준위 1·2 는 이 단원의 $\lvert a\rangle$(아래)·$\lvert b\rangle$(위)이고, 그 단원의 전이 쌍극자 모멘트 $\mu_{fi}$ 는 이 단원의 $\boldsymbol{\wp}$ 이다. 전기 쌍극자 모멘트 연산자를 $\hat{\mathbf p}$ 로 쓰면 운동량과 겹치므로, 이 단원에서는 쌍극자 연산자를 $q\hat{\mathbf r}$ 로 풀어 쓰고 그 행렬 원소만 $\boldsymbol{\wp}$ 로 쓴다. 빛의 전기장은 에너지 $E_a$, $E_b$ 와 헷갈리지 않게 「시간 무관 섭동 이론」처럼 $\boldsymbol{\mathcal E}$, 그 진폭은 $\mathcal E_0$ 으로 쓴다(전자기학의 $\mathbf E$, $E_0$ 과 같은 양).

### 준비 운동 (사전 진단)

**Q1.** $\hat H$ 가 시간에 무관할 때 $\Psi(0)=c_a\psi_a+c_b\psi_b$ 이면 $\Psi(t)$ 는? 이때 $\lvert c_b\rvert^2$ 은 시간에 따라 변하는가?

**Q2.** 평면파 빛의 전기장 진폭이 $\mathcal E_0=1.0\times10^3\ \mathrm{V/m}$ 일 때 세기 $I$ 와 시간 평균 에너지 밀도 $\langle u\rangle$ 를 구하시오.

**Q3.** $\int_{-\infty}^{\infty}\dfrac{\sin^2x}{x^2}dx=\pi$ 를 쓰면 $\displaystyle\int_{-\infty}^{\infty}\frac{\sin^2(xt/2)}{x^2}dx$ 는 얼마인가?

**Q4.** 수소 2p 와 1s 사이의 전이 쌍극자 $\lvert\langle100\vert z\vert210\rangle\rvert=0.745\,a_0$ 이다. 이것을 $\mathrm{C\cdot m}$ 단위의 쌍극자 모멘트로 바꾸시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $\Psi(t)=c_a\psi_ae^{-iE_at/\hbar}+c_b\psi_be^{-iE_bt/\hbar}$. 계수의 크기는 변하지 않는다. 위상만 돌 뿐 '전이'는 없다. 전이에는 시간에 따라 변하는 섭동이 필요하다.

**Q2.** $I=\tfrac12c\varepsilon_0\mathcal E_0^2=\tfrac12(2.998\times10^8)(8.854\times10^{-12})(10^6)=1.33\times10^3\ \mathrm{W/m^2}$, $\langle u\rangle=I/c=4.43\times10^{-6}\ \mathrm{J/m^3}$.

**Q3.** $y=xt/2$ 로 바꾸면 $dx=2dy/t$, $x^2=4y^2/t^2$ 이므로 $\dfrac{t}{2}\displaystyle\int\frac{\sin^2y}{y^2}dy=\frac{\pi t}{2}$. 시간에 비례한다. ⑤·⑨에서 전이율이 일정해지는 까닭이다.

**Q4.** $e\times0.745a_0=1.602\times10^{-19}\times0.745\times0.5292\times10^{-10}=6.32\times10^{-30}\ \mathrm{C\cdot m}$ (약 1.9 D).

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. $\sin^2(xt/2)/x^2$ — 시간이 길수록 좁고 높아지는 봉우리

이 단원에서 가장 자주 만나는 함수는

$$
F_t(x)=\frac{\sin^2(xt/2)}{x^2}
$$

이다($x$ 는 진동수의 어긋남, $t$ 는 시간). 성질은 세 가지이다. (1) $x\to0$ 에서 봉우리 높이는 $t^2/4$ 이다. (2) 처음 0 이 되는 곳은 $x=\pm2\pi/t$ 이므로 봉우리의 폭은 $1/t$ 에 비례한다. (3) 넓이는 Q3 에서 구한 대로 $\pi t/2$ 이다. 높이는 $t^2$, 폭은 $1/t$ 로 변하므로 $t$ 가 커질수록 봉우리는 넓이 $\pi t/2$ 를 유지하며 바늘처럼 좁아진다. 그래서 수학 도구 6 과 양자역학 3 의 디딤돌 '디랙 델타 함수'에서 익힌 극한으로

$$
\frac{\sin^2(xt/2)}{x^2}\;\xrightarrow{\;t\to\infty\;}\;\frac{\pi t}{2}\,\delta(x)
$$

로 쓸 수 있다. '넓은 범위의 $x$ 에 대해 적분할 때'라는 조건이 붙는다는 점을 기억하자.

<!-- 그림 요청: 함수 F_t(x) = sin²(xt/2)/x² 를 세 시간에 겹쳐 그린 그래프. 가로축 x (−3 ~ 3, 단위 임의의 진동수), 세로축 F_t (0 ~ 6.5). t = 2 (봉우리 높이 1, 첫 0 x = ±π), t = 3 (높이 2.25, 첫 0 ±2.09), t = 5 (높이 6.25, 첫 0 ±1.26) 세 곡선. 곡선 아래 넓이가 πt/2 (3.14, 4.71, 7.85) 임을 범례에 적고, t = 5 곡선에 반치 전폭 5.57/t = 1.11 을 양쪽 화살표로 표시. -->

#### 디딤 예제 1 — 반치 전폭

$F_t(x)$ 가 봉우리 높이의 절반이 되는 $x$ 를 구하시오($\sin^2y/y^2=1/2$ 의 해는 $y=1.392$).

**풀이** $y=xt/2$ 로 두면 $F_t=\tfrac{t^2}{4}\,\sin^2y/y^2$ 이다. 절반이 되는 $y=1.392$ 에서 $x=2y/t=2.78/t$ 이므로 반치 전폭은 $\Delta x_\text{FWHM}=5.57/t$, 진동수로 $\Delta\nu=0.886/t$ 이다. 1 μs 동안 쪼인 빛이 가려낼 수 있는 진동수 폭은 약 0.89 MHz 이다.

### 디딤돌 2. 빠르게 도는 위상의 적분 — 회전파 근사의 수학

$\displaystyle\int_0^te^{i\Omega' t'}dt'=\frac{e^{i\Omega' t}-1}{i\Omega'}$ 의 크기는 $\Omega'$ 이 클수록 $2/\lvert\Omega'\rvert$ 이하로 작아진다. 피적분 함수가 빠르게 돌면 양과 음이 상쇄되기 때문이다. 시간 의존 섭동 이론에는 $e^{i(\omega_0-\omega)t}$ 와 $e^{i(\omega_0+\omega)t}$ 두 항이 함께 나온다. 공명 근처($\omega\approx\omega_0$)에서 앞의 것은 거의 멈춰 있고 뒤의 것은 $2\omega_0$ 로 빨리 돈다. 두 적분의 크기 비는 대략 $\lvert\omega_0-\omega\rvert/(\omega_0+\omega)$ 이다. 광학 전이에서 $\omega_0\sim10^{15}\ \mathrm{s^{-1}}$, 어긋남이 $10^{8}\ \mathrm{s^{-1}}$ 정도이면 비는 $10^{-7}$ 이다. 빠른 항을 버리는 것이 **회전파 근사**(rotating-wave approximation, RWA)이다.

#### 디딤 예제 2 — 버린 항의 크기

$\omega_0=2\pi\times500\ \mathrm{MHz}$ (NMR), 어긋남 $\omega-\omega_0=2\pi\times10\ \mathrm{kHz}$ 일 때 두 항의 크기 비를 어림하시오.

**풀이** $\lvert\omega_0-\omega\rvert/(\omega_0+\omega)\approx10^4/(10^9)=1\times10^{-5}$. 라디오파에서도 빠른 항은 무시할 만하다. 다만 구동이 아주 세서 라비 진동수가 $\omega_0$ 에 가까워지면 버린 항이 공명 진동수를 높은 쪽으로 조금 옮긴다(블로흐–지게르트 이동, STEP 5).

### 디딤돌 3. 방향 평균 — $\langle\cos^2\theta\rangle=1/3$

단위 벡터 $\hat{\mathbf n}$ 이 모든 방향을 고르게 가리킬 때, 고정된 벡터 $\mathbf a$ 와의 스칼라곱 제곱의 평균은

$$
\begin{aligned}
\big\langle(\mathbf a\cdot\hat{\mathbf n})^2\big\rangle&=\lvert\mathbf a\rvert^2\langle\cos^2\theta\rangle\\
&=\lvert\mathbf a\rvert^2\,\frac{1}{4\pi}\int_0^{2\pi}\!\!\int_0^\pi\cos^2\theta\sin\theta\,d\theta\,d\phi\\
&=\frac{\lvert\mathbf a\rvert^2}{3}
\end{aligned}
$$

이다. 더 빠른 길도 있다. $\langle n_x^2\rangle=\langle n_y^2\rangle=\langle n_z^2\rangle$ 이고 셋의 합이 1 이므로 각각 1/3 이다. 복소 벡터이면 $\lvert\mathbf a\cdot\hat{\mathbf n}\rvert^2$ 의 평균이 $\lvert\mathbf a\rvert^2/3$ 이다($\lvert\mathbf a\rvert^2=\mathbf a^*\cdot\mathbf a$).

#### 디딤 예제 3 — 진동하는 쌍극자를 비추는 무작위 편광

선편광된 빛이 무작위 방향으로 놓인 분자들을 비춘다. 편광 방향과 분자 쌍극자 사이의 각을 $\theta$ 라 할 때 $\cos^2\theta$ 의 평균과, 모든 분자가 편광 방향으로 줄 서 있을 때보다 흡수가 몇 배인지 구하시오.

**풀이** 흡수는 $\lvert\boldsymbol{\wp}\cdot\hat{\mathbf n}\rvert^2$ 에 비례하므로 평균은 $1/3$ 배이다. 줄 세운 분자는 무작위 분자보다 3 배 잘 흡수한다(편광 흡수 분광, 늘린 고분자 필름의 이색성).

### 디딤돌 4. 스펙트럼 에너지 밀도 — $\rho(\omega)$ 와 $\rho(\nu)$

여러 진동수가 섞인 빛의 에너지 밀도는 진동수마다의 몫을 더한 것이다.

$$
u=\int_0^\infty\rho(\omega)\,d\omega=\int_0^\infty\rho(\nu)\,d\nu,\qquad \rho(\omega)=\frac{\rho(\nu)}{2\pi}
$$

$\rho(\omega)$ 는 **단위 각진동수당** 에너지 밀도($\mathrm{J\,s/m^3}$)이다. 같은 에너지를 $d\omega=2\pi\,d\nu$ 의 폭에 나누어 담으므로 값이 $2\pi$ 배 작다. 평면파 묶음의 세기는 $I=cu$ 이므로 단위 진동수당 세기는 $I_\nu=c\rho(\nu)$ 이다. 이 단원은 $\rho(\omega)$ 를 쓴다(물리화학 10 은 $\rho(\nu)$ 를 썼다). 계수의 정의도 그에 따라 $2\pi$ 만큼 다르다(⑤).

#### 디딤 예제 4 — 열복사의 스펙트럼 밀도

플랑크 분포를 $\rho(\nu)=\dfrac{8\pi h\nu^3}{c^3}\dfrac{1}{e^{h\nu/k_\mathrm{B}T}-1}$ 로 쓸 때 $\rho(\omega)$ 를 $\hbar$, $\omega$ 로 쓰시오.

**풀이** $\nu=\omega/2\pi$, $h=2\pi\hbar$ 를 넣으면 $8\pi h\nu^3/c^3=8\pi(2\pi\hbar)\omega^3/(8\pi^3c^3)=2\hbar\omega^3/(\pi c^3)$ 이고, $2\pi$ 로 나누어

$$
\rho(\omega)=\frac{\hbar\omega^3}{\pi^2c^3}\,\frac{1}{e^{\hbar\omega/k_\mathrm{B}T}-1}
$$

이다. 플랑크 분포 자체의 유도는 「보스 기체와 복사」의 몫이고, 이 단원은 이 결과만 쓴다.

---

## STEP 3. 📘 핵심 개념

### ① 시간에 따라 변하는 해밀토니안 — 계수의 운동 방정식

#### 정상 상태로 펼치고 계수를 움직이기

$\hat H^0$ 의 고유 상태 $\psi_n$ 과 에너지 $E_n$ 을 안다고 하자. 여기에 시간에 따라 변하는 섭동 $\hat H'(t)$ 가 더해진다($\hat H=\hat H^0+\hat H'(t)$). $\hat H^0$ 의 고유 상태는 여전히 완전한 기저이므로 어느 순간의 상태든

$$
\Psi(t)=\sum_nc_n(t)\,\psi_n\,e^{-iE_nt/\hbar}
$$

로 쓸 수 있다. 위상 인자 $e^{-iE_nt/\hbar}$ 를 미리 떼어 둔 것이 요점이다. 섭동이 없으면 $c_n$ 은 상수이고, 섭동이 있을 때 $c_n$ 이 변하는 것은 오로지 $\hat H'$ 때문이다. $\lvert c_n(t)\rvert^2$ 이 그 순간 $\hat H^0$ 의 에너지를 재어 $E_n$ 을 얻을 확률이다.

이것을 $i\hbar\,\partial\Psi/\partial t=(\hat H^0+\hat H')\Psi$ 에 넣자. 왼쪽에서 $e^{-iE_nt/\hbar}$ 를 미분한 항은 오른쪽의 $\hat H^0\psi_n=E_n\psi_n$ 항과 정확히 지워지고

$$
i\hbar\sum_n\dot c_n\,\psi_n\,e^{-iE_nt/\hbar}=\sum_nc_n\,\hat H'\psi_n\,e^{-iE_nt/\hbar}
$$

만 남는다. 양쪽에 $\psi_m^*$ 를 곱해 적분하면(정규 직교성) 다음의 **계수의 운동 방정식**을 얻는다.

> [!IMPORTANT]
> **시간 의존 섭동의 기본 방정식(근사 없음)**
> $$
> i\hbar\,\dot c_m(t)=\sum_nH'_{mn}(t)\,e^{i\omega_{mn}t}\,c_n(t),
> \qquad \omega_{mn}=\frac{E_m-E_n}{\hbar}
> $$

$H'_{mn}=\langle m\vert\hat H'\vert n\rangle$ 이다. 아직 아무 근사도 하지 않았다. 이 식은 양자역학 3 의 맛보기에서 본 **상호작용 묘사**의 슈뢰딩거 방정식이다. $\hat H^0$ 이 만드는 빠른 위상 회전은 기저에 맡기고, 느린 변화만 계수에 남긴 것이다.

#### 두 준위만 남기면

빛이 두 준위 $\lvert a\rangle$ (아래)·$\lvert b\rangle$ (위) 사이의 간격에 맞을 때는 나머지 준위를 무시할 수 있다. 전이 진동수 $\omega_0=(E_b-E_a)/\hbar>0$ 으로 쓰면

$$
\begin{aligned}
\Psi(t)&=c_a(t)\,\psi_ae^{-iE_at/\hbar}+c_b(t)\,\psi_be^{-iE_bt/\hbar}\\
i\hbar\,\dot c_a&=H'_{aa}c_a+H'_{ab}\,e^{-i\omega_0t}\,c_b\\
i\hbar\,\dot c_b&=H'_{ba}\,e^{+i\omega_0t}\,c_a+H'_{bb}c_b
\end{aligned}
$$

이다. 원자와 빛의 전기 쌍극자 결합에서는 대각 원소가 0 이다($H'_{aa}=H'_{bb}=0$). 쌍극자 연산자 $q\hat{\mathbf r}$ 은 반전에서 부호가 바뀌는 홀함수이므로, 반전성이 정해진 상태의 기댓값 $\langle a\vert\hat{\mathbf r}\vert a\rangle$ 은 0 이기 때문이다(물리화학 10 디딤돌 '홀함수의 적분과 직교성'). 이 단원에서는 특별히 말하지 않으면 대각 원소를 0 으로 둔다. 남는 것은 두 상태를 잇는 비대각 원소뿐이고, $\hat H'$ 이 에르미트이므로 $H'_{ab}=(H'_{ba})^*$ 이다.

#### 예제 1 — 확률 보존과 대각 원소의 역할

두 준위 식에서 (1) $\hat H'$ 이 에르미트이면 $\lvert c_a\rvert^2+\lvert c_b\rvert^2$ 이 시간에 따라 변하지 않음을 보이시오. (2) 섭동이 대각 원소만 가질 때($H'_{ab}=0$, $H'_{aa}=H'_{bb}=\varepsilon$ 로 일정) 전이가 일어나는가?

**풀이**
(1) $\dfrac{d}{dt}\lvert c_b\rvert^2=\dot c_b^*c_b+c_b^*\dot c_b$ 에 식을 넣으면 대각 항은 $(i/\hbar)(H'^*_{bb}-H'_{bb})\lvert c_b\rvert^2=0$ 으로 사라지고(대각 원소는 실수), 비대각 항에서
$\dfrac{d}{dt}\lvert c_b\rvert^2=\dfrac{2}{\hbar}\,\mathrm{Im}\big(c_b^*H'_{ba}e^{i\omega_0t}c_a\big)$ 가 남는다. 같은 계산으로 $\dfrac{d}{dt}\lvert c_a\rvert^2=\dfrac{2}{\hbar}\mathrm{Im}\big(c_a^*H'_{ab}e^{-i\omega_0t}c_b\big)$ 이고, $H'_{ab}=(H'_{ba})^*$ 이므로 괄호 안은 서로 켤레이다. 허수부의 부호가 반대여서 합의 변화율은 0 이다.
(2) $i\hbar\dot c_n=\varepsilon c_n$ 에서 $c_n(t)=c_n(0)e^{-i\varepsilon t/\hbar}$. 크기는 그대로이고 위상만 돈다. 두 준위를 똑같이 들어 올리는 섭동은 전이를 만들지 않는다. **전이를 만드는 것은 비대각 행렬 원소이다.**

#### ✔ 바로 확인

1. (O/X) 계수의 운동 방정식 $i\hbar\dot c_m=\sum_nH'_{mn}e^{i\omega_{mn}t}c_n$ 은 섭동이 약할 때만 성립한다.
2. 빈칸: 원자의 전기 쌍극자 결합에서 $H'_{aa}=0$ 인 까닭은 $\hat{\mathbf r}$ 이 반전에 대해 (    )함수이기 때문이다.
3. $\Psi=c_a\psi_ae^{-iE_at/\hbar}+c_b\psi_be^{-iE_bt/\hbar}$ 에서 $\lvert c_b\rvert^2$ 은 무엇을 잴 확률인가?

<details>
<summary>정답</summary>

1. X — 근사 없이 성립한다. 근사는 이 식을 푸는 단계에서 한다.
2. 홀
3. $\hat H^0$ 의 에너지를 재어 $E_b$ 를 얻을 확률(위 준위에 있을 확률).

</details>

### ② 2준위계의 엄밀해 — 회전파 근사와 라비 진동

#### 진동하는 전기장과 쌍극자 행렬 원소

원자가 선편광된 단색광 $\boldsymbol{\mathcal E}=\mathcal E_0\hat{\boldsymbol\varepsilon}\cos\omega t$ 를 받는다($\hat{\boldsymbol\varepsilon}$ 은 편광 방향의 단위 벡터). 빛의 파장이 원자보다 훨씬 길다는 **전기 쌍극자 근사**(⑤에서 따진다)에서 섭동은 전하 $q$ 의 쌍극자 에너지이다.

$$
\begin{aligned}
\hat H'(t)&=-q\,\hat{\mathbf r}\cdot\boldsymbol{\mathcal E}\\
&=-q\,\mathcal E_0\,\hat{\boldsymbol\varepsilon}\cdot\hat{\mathbf r}\,\cos\omega t
\end{aligned}
$$

두 상태를 잇는 쌍극자 행렬 원소를

$$
\boldsymbol{\wp}\equiv q\,\langle b\vert\hat{\mathbf r}\vert a\rangle
$$

로 정의하고 이 단원 끝까지 이 기호를 쓴다(전자이면 $q=-e$). 그러면 $H'_{ba}=V_{ba}\cos\omega t$, $V_{ba}=-\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\,\mathcal E_0$ 이다.

#### 회전파 근사

$\cos\omega t=\tfrac12(e^{i\omega t}+e^{-i\omega t})$ 로 풀어 $b$ 의 식에 넣으면

$$
\dot c_b=-\frac{i}{2\hbar}V_{ba}\Big[e^{i(\omega_0+\omega)t}+e^{i(\omega_0-\omega)t}\Big]c_a
$$

이다. 공명 근처에서 $e^{i(\omega_0+\omega)t}$ 는 $2\omega_0$ 로 빨리 돌아 디딤돌 2 처럼 거의 기여하지 않는다. 이 항을 버리는 것이 회전파 근사이다. **어긋남**(detuning)을

$$
\Delta\equiv\omega-\omega_0
$$

로 정의하면(양자역학 7 과 같은 부호: 빛의 진동수가 전이 진동수보다 높으면 $\Delta>0$) 두 식은

$$
\begin{aligned}
\dot c_a&=-\frac{i}{2\hbar}V_{ab}\,e^{+i\Delta t}\,c_b\\
\dot c_b&=-\frac{i}{2\hbar}V_{ba}\,e^{-i\Delta t}\,c_a
\end{aligned}
$$

이 된다. 계수가 시간에 직접 의존하지만 그 의존은 느린 $e^{\pm i\Delta t}$ 뿐이다.

<!-- 그림 요청: 2준위계와 구동 빛의 준위 도식. 아래 가로선 |a⟩ (E_a), 위 가로선 |b⟩ (E_b), 그 사이 간격에 양쪽 화살표 "ħω₀". 왼쪽 옆에 위쪽으로 향하는 물결선 화살표 "ħω" 를 그리되 끝이 |b⟩ 보다 약간 위의 점선(가상 준위)에 닿게 하고, 점선과 |b⟩ 사이를 "ħΔ = ħ(ω − ω₀) > 0" 로 표시. 오른쪽에 "Ω: 결합 세기(라비 진동수)" 라는 이름표와 |a⟩–|b⟩ 를 잇는 양쪽 곡선 화살표. -->

#### 엄밀해

둘째 식을 미분하고 첫째 식으로 $\dot c_a$ 를 지우면, $\lvert V_{ba}\rvert^2=\hbar^2\Omega^2$ 으로 쓸 때

$$
\begin{aligned}
&\ddot c_b+i\Delta\,\dot c_b+\frac{\Omega^2}{4}c_b=0,\\
&\Omega\equiv\frac{\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert \mathcal E_0}{\hbar}
\end{aligned}
$$

이다. $\Omega$ 가 **라비 진동수**(Rabi frequency)이다. 상수 계수 2계 방정식이므로(수학 도구 4) $c_b\propto e^{\lambda t}$ 를 넣으면 $\lambda=\tfrac{i}{2}(-\Delta\pm W)$ 이고

$$
W\equiv\sqrt{\Omega^2+\Delta^2}
$$

를 **일반화된 라비 진동수**라 한다(「스핀과 각운동량의 덧셈」 '자기 공명과 라비 진동'의 $W$ 와 같은 양, 같은 기호). 처음 조건 $c_a(0)=1$, $c_b(0)=0$ 에서 $c_b(0)=0$ 은 두 해를 빼서 사인으로 만들고, $\dot c_b(0)=-iV_{ba}/2\hbar$ 가 계수를 정한다.

$$
\begin{aligned}
c_b(t)&=-\,\frac{iV_{ba}}{\hbar W}\,e^{-i\Delta t/2}\sin\frac{Wt}{2}\\
c_a(t)&=e^{i\Delta t/2}\Big[\cos\frac{Wt}{2}-\frac{i\Delta}{W}\sin\frac{Wt}{2}\Big]
\end{aligned}
$$

(둘째 식은 첫째 식을 $\dot c_b$ 식에 넣어 얻는다. $\lvert c_a\rvert^2+\lvert c_b\rvert^2=1$ 을 확인할 수 있다.) 위 준위에 있을 확률은

> [!IMPORTANT]
> **라비 공식(회전파 근사의 엄밀해)**
> $$
> P_{a\to b}(t)=\frac{\Omega^2}{\Omega^2+\Delta^2}\,\sin^2\!\frac{Wt}{2},
> \qquad W=\sqrt{\Omega^2+\Delta^2}
> $$

이다. 공명($\Delta=0$)에서는 확률이 0 과 1 사이를 진동수 $\Omega$ 로 완전히 오간다. $\Omega t=\pi$ 인 펄스(**$\pi$ 펄스**)는 원자를 위 준위로 확실히 옮기고, $\Omega t=\pi/2$ 인 펄스는 같은 비율의 중첩을 만든다. 어긋나면 진동은 빨라지지만($W>\Omega$) 진폭이 $\Omega^2/(\Omega^2+\Delta^2)$ 로 줄어 끝까지 옮겨 가지 못한다. 진폭이 절반이 되는 어긋남이 $\lvert\Delta\rvert=\Omega$ 이므로 **센 빛은 넓은 진동수 범위에서 원자를 움직인다**(세기 넓어짐, power broadening).

<!-- 그림 요청: 라비 진동 곡선. 가로축 Ωt (0 ~ 4π, 눈금 π 마다), 세로축 P_{a→b}(0 ~ 1). 세 곡선: Δ = 0 (실선, sin²(Ωt/2), Ωt = π 에서 1), Δ = Ω (파선, ½ sin²(√2 Ωt/2), 최댓값 0.5, 첫 봉우리 Ωt = π/√2 ≈ 2.22), Δ = 2Ω (점선, 0.2 sin²(√5 Ωt/2), 최댓값 0.2, 첫 봉우리 Ωt = π/√5 ≈ 1.40). Ωt = π 와 π/2 에 세로 보조선과 "π 펄스", "π/2 펄스" 이름표. 오른쪽 작은 칸에 진폭 Ω²/(Ω² + Δ²) 을 Δ/Ω (−4 ~ 4) 에 대해 그린 로런츠 모양 곡선(반치 전폭 2Ω). -->

#### 양자역학 7 의 스핀 문제와 수학이 같다

양자역학 7 '자기 공명과 라비 진동'은 자기장 $B_0\hat{\mathbf z}$ 속 스핀에 회전 자기장을 걸고, 회전 틀로 옮겨 같은 공식을 얻었다. 어느 2준위계든 회전파 근사를 하면 해밀토니안이 회전 틀에서 시간에 무관한 2×2 행렬이 되고, 모든 2×2 에르미트 행렬은 '가짜 스핀'이 '가짜 자기장'을 받는 꼴($a_0+\mathbf a\cdot\boldsymbol\sigma$, 양자역학 7 '파울리 행렬과 스피너')이기 때문이다. 위의 $c_b$ 에 $e^{i\Delta t/2}$, $c_a$ 에 $e^{-i\Delta t/2}$ 를 곱한 것이 회전 틀의 진폭이다.

| 일반 2준위계 (이 단원) | 스핀 1/2 의 자기 공명 (양자역학 7) |
|---|---|
| 아래·위 준위 $\lvert a\rangle$, $\lvert b\rangle$ | 에너지가 낮은·높은 스핀 상태(양성자는 $\lvert\uparrow\rangle$, $\lvert\downarrow\rangle$) |
| 전이 진동수 $\omega_0=(E_b-E_a)/\hbar$ | 라모어 진동수의 크기 $\lvert\omega_0\rvert=\lvert\gamma\rvert B_0$ |
| 결합 $-q\hat{\mathbf r}\cdot\boldsymbol{\mathcal E}(t)$, 행렬 원소 $\boldsymbol{\wp}$ | 결합 $-\gamma\hat{\mathbf S}\cdot\mathbf B_1(t)$, 행렬 원소 $\gamma\hbar B_1/2$ |
| 선편광 $\cos\omega t$ 의 한쪽 회전 성분만 남김(RWA) | 회전 자기장(선진동 자기장이면 같은 근사) |
| $\Omega=\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert \mathcal E_0/\hbar$ | $\Omega=\lvert\gamma\rvert B_1$ ($B_1$: 회전 자기장의 세기) |
| 어긋남 $\Delta=\omega-\omega_0$ | 같다(회전 틀에 남는 세차) |
| 상태 $(c_a,c_b)$ 의 블로흐 벡터 | 스핀 기댓값 $\langle\hat{\mathbf S}\rangle$ 의 방향 |
| $\pi$ 펄스: 흡수로 위 준위에 | $\pi$ 펄스: 스핀 뒤집기 |

두 경우 모두 $\Omega$ 는 '회전하는 성분이 만드는 비대각 행렬 원소의 크기의 2 배'를 $\hbar$ 로 나눈 것이다. 선편광 전기장 $\mathcal E_0\cos\omega t$ 는 세기 $\mathcal E_0/2$ 인 두 회전 성분의 합이고, 그 한쪽의 행렬 원소 $\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert \mathcal E_0/2$ 의 2 배가 $\hbar\Omega$ 이다. 그래서 원자 시계의 마이크로파 펄스, 이온 덫 큐비트의 레이저 펄스, MRI 의 라디오파 펄스가 모두 같은 '펄스 각' $\Omega t$ 의 말로 설계된다.

#### 예제 2 — 루비듐 원자의 라비 진동수와 $\pi$ 펄스

루비듐 원자의 780 nm 공명 전이를 2준위계로 보고, 쌍극자 행렬 원소가 편광과 나란하며 $\lvert\boldsymbol{\wp}\rvert=2.99\,ea_0$ 라 하자(측정된 수명 약 26 ns 를 ⑥의 $A$ 식에 넣어 거꾸로 구한 2준위 모형의 값. 실제 원자의 초미세 준위 구조는 무시한다). 세기 $I=10\ \mathrm{mW/cm^2}$ 의 공명 레이저에서 (1) 전기장 진폭 (2) 라비 진동수 $\Omega/2\pi$ (3) $\pi$ 펄스의 길이를 구하시오. (4) 위 준위의 수명이 약 26 ns 일 때 라비 진동을 몇 번이나 볼 수 있겠는가?

**풀이**
(1) $I=100\ \mathrm{W/m^2}$, $\mathcal E_0=\sqrt{2I/c\varepsilon_0}=\sqrt{2\times100/(2.998\times10^8\times8.854\times10^{-12})}=274\ \mathrm{V/m}$.
(2) $\lvert\boldsymbol{\wp}\rvert=2.99\times1.602\times10^{-19}\times5.292\times10^{-11}=2.54\times10^{-29}\ \mathrm{C\cdot m}$,
$\Omega=\lvert\boldsymbol{\wp}\rvert \mathcal E_0/\hbar=2.54\times10^{-29}\times274/1.055\times10^{-34}=6.60\times10^7\ \mathrm{s^{-1}}$, $\Omega/2\pi=10.5\ \mathrm{MHz}$.
(3) $t_\pi=\pi/\Omega=47.6\ \mathrm{ns}$.
(4) $\pi$ 펄스가 수명보다 길다. 한 번 뒤집히는 동안 들뜬 원자의 상당수가 이미 자발 방출로 돌아오므로 진동은 한두 번 만에 흐려진다. 세기를 100 배(1 W/cm²)로 올리면 $\Omega\propto\sqrt I$ 로 10 배가 되어 $t_\pi=4.8\ \mathrm{ns}$, 수명 동안 대여섯 번 오가는 진동을 볼 수 있다.

**점검** 차원: $[\wp \mathcal E_0/\hbar]=\mathrm{C\cdot m\cdot V/m/(J\cdot s)}=\mathrm{s^{-1}}$. $\Omega\propto\sqrt I$ 이므로 확률이 아니라 **진폭**이 세기의 제곱근에 비례한다는 점이 섭동 이론(전이 확률 $\propto I$)과 다르다.

#### 예제 3 — 어긋난 구동

라비 진동수 $\Omega/2\pi=5.0\ \mathrm{MHz}$ 의 빛을 $\Delta/2\pi=12\ \mathrm{MHz}$ 어긋나게 쪼였다. (1) $W/2\pi$ (2) 위 준위 확률의 최댓값 (3) 처음 최댓값에 이르는 시각을 구하시오.

**풀이**
(1) $W/2\pi=\sqrt{5^2+12^2}=13\ \mathrm{MHz}$.
(2) $\Omega^2/W^2=25/169=0.148$.
(3) $Wt/2=\pi/2$ 에서 $t=\pi/W=1/(2\times13\ \mathrm{MHz})=38.5\ \mathrm{ns}$.

**의미** 어긋남이 라비 진동수의 2.4 배이면 원자는 15 % 까지만 올라갔다가 돌아온다. 공명에서 $\pi$ 펄스였던 길이($t_\pi=100\ \mathrm{ns}$)를 그대로 쓰면 $P=0.148\sin^2(1.30\pi)=0.10$ 이다. 펄스 길이와 진동수의 정밀한 맞춤이 큐비트 조작의 기본인 까닭이다.

#### ✔ 바로 확인

1. (O/X) 공명에서 쪼인 빛의 세기를 4 배로 하면 라비 진동수는 4 배가 된다.
2. 빈칸: 어긋남이 $\Delta=\Omega$ 이면 위 준위 확률의 최댓값은 (    )이다.
3. 회전파 근사에서 버리는 항은 어떤 진동수로 도는가?
4. $\Omega/2\pi=2.0\ \mathrm{MHz}$ 일 때 $\pi/2$ 펄스의 길이는?

<details>
<summary>정답</summary>

1. X — $\Omega\propto \mathcal E_0\propto\sqrt I$ 이므로 2 배.
2. 0.5
3. $\omega_0+\omega\approx2\omega_0$
4. $\Omega t=\pi/2$ 에서 $t=1/(4\times2.0\ \mathrm{MHz})=125\ \mathrm{ns}$.

</details>

### ③ 1차 시간 의존 섭동 이론

#### 0차를 넣어 1차를 얻는다

라비 공식처럼 정확히 풀리는 경우는 드물다. 준위가 여럿이거나 섭동이 사인꼴이 아니면 섭동이 약하다는 점을 써서 차례로 근사한다. 처음에 원자가 $\lvert a\rangle$ 에 있다고 하자($c_a(0)=1$, 나머지 0). 섭동이 약하면 짧은 동안 계수는 처음 값에서 거의 변하지 않으므로, 기본 방정식의 오른쪽에 **0차 값** $c_a=1$, $c_{n\ne a}=0$ 을 넣는다. 그러면 오른쪽이 아는 함수가 되어 바로 적분된다.

$$
\begin{aligned}
&\boxed{\;c_b^{(1)}(t)=-\frac{i}{\hbar}\int_0^tH'_{ba}(t')\,e^{i\omega_0t'}\,dt'\;}\\
&\omega_0=\frac{E_b-E_a}{\hbar}
\end{aligned}
$$

(여기서 $b$ 는 $a$ 아닌 어느 상태든 된다.) 이 결과를 다시 오른쪽에 넣으면 2차 보정이 나오고, 그것은 중간 상태 $n$ 을 거치는 $a\to n\to b$ 의 합이 된다(양자역학 3 의 다이슨 급수). 이 단원에서는 1차까지 쓰고, 2차가 중요해지는 경우(1차가 0 인 2s 의 두 광자 붕괴)만 ⑧에서 말로 다룬다.

**적용 조건**은 $\lvert c_b^{(1)}\rvert^2\ll1$ 이다. 이 조건이 깨지면 $c_a$ 가 1 에서 눈에 띄게 줄어 0차 값을 넣은 것이 정당하지 않다. ④에서 이 조건을 엄밀해와 비교해 정량화한다.

#### 전이 진폭은 섭동의 푸리에 성분이다

섭동이 유한한 시간 동안만 작용하면 적분 구간을 $-\infty$ 에서 $\infty$ 로 넓힐 수 있다.

$$
c_b(\infty)=-\frac{i}{\hbar}\int_{-\infty}^{\infty}H'_{ba}(t)\,e^{i\omega_0t}\,dt=-\frac{i}{\hbar}\,\tilde H'_{ba}(\omega_0)
$$

이 단원의 푸리에 변환은 물리학 영역의 약속 $\tilde f(\omega)=\int f(t)e^{+i\omega t}dt$ 를 따른다. **전이 진폭은 섭동이 전이 진동수 $\omega_0$ 에서 가진 푸리에 성분**이다. 여기서 두 극한이 바로 읽힌다.

| 섭동이 작용하는 시간 $\tau$ | 푸리에 성분 $\tilde H'_{ba}(\omega_0)$ | 결과 |
|---|---|---|
| 아주 느림($\omega_0\tau\gg1$) | 매끈한 펄스는 높은 진동수 성분이 거의 없다(가우스 펄스는 $e^{-\omega_0^2\tau^2/4}$) | 전이가 거의 없다. 상태가 변하는 해밀토니안을 따라간다(**단열 극한**, ⑩) |
| 아주 빠름($\omega_0\tau\ll1$) | $e^{i\omega_0t}\approx1$ 이므로 $\int H'_{ba}dt$ | 위상이 돌 틈이 없어 '충격'만 남는다(**갑작스러운 극한**) |
| 사인꼴로 오래 작용 | 진동수 $\omega$ 에 몰린 성분 | $\omega\approx\omega_0$ 일 때만 큰 전이(**공명**, ④) |

#### 시간 무관 섭동 이론과의 관계

크기가 일정한 섭동 $H'_{ba}=V_{ba}$ 를 $t=0$ 에 켜면

$$
c_b^{(1)}(t)=-\frac{V_{ba}}{\hbar\omega_0}\big(e^{i\omega_0t}-1\big)
=\frac{V_{ba}}{E_a-E_b}\,e^{i\omega_0t}-\frac{V_{ba}}{E_a-E_b}
$$

이다. 첫째 항에 기저의 위상 $e^{-iE_bt/\hbar}$ 를 곱하면 $\dfrac{V_{ba}}{E_a-E_b}\,\psi_b\,e^{-iE_at/\hbar}$ 가 되어 $\lvert a\rangle$ 과 **같은 위상으로** 움직인다. 그 계수는 「시간 무관 섭동 이론」의 1차 파동 함수 보정 계수 $H'_{ba}/(E_a-E_b)$ 그대로이다. 섭동이 켜진 뒤의 새 고유 상태 $\lvert a\rangle+\frac{V_{ba}}{E_a-E_b}\lvert b\rangle$ 에는 $\lvert b\rangle$ 이 그만큼 섞여 있기 때문이다. 둘째 항(계수가 시간에 무관한 부분)은 $\psi_be^{-iE_bt/\hbar}$, 곧 $\lvert b\rangle$ 자신의 위상으로 도는 성분으로, 갑자기 켰기 때문에 생긴 출렁임이다. 섭동을 천천히 켜면($V_{ba}e^{\eta t}$, $\eta\to0^+$) 이 항은 사라지고 첫째 항만 남는다. 확률 $\lvert c_b\rvert^2=4\lvert V_{ba}\rvert^2\sin^2(\omega_0t/2)/(\hbar\omega_0)^2$ 은 쌓이지 않고 오르내릴 뿐이다. 이것은 양자역학 3 의 정적 결합 진동 공식에서 $A\ll\delta$ 인 극한과 같다(문제 1).

#### 예제 4 — 덫 속 이온을 두드리는 전기장 펄스

진동수 $\omega=2\pi\times1.0\ \mathrm{MHz}$ 의 조화 덫에 바닥 상태로 갇힌 $^{40}\mathrm{Ca}^+$ 이온($m=40\ \mathrm{u}$, 전하 $e$)에 가우스 모양의 떠도는 전기장 펄스 $\mathcal E(t)=\mathcal E_0e^{-t^2/\tau^2}$ ($\mathcal E_0=0.010\ \mathrm{V/m}$, 덫 축 방향)가 지나간다. (1) 1차 섭동 이론으로 $P_{0\to1}$ 의 식을 구하시오. (2) $\tau=0.10$, $0.50$, $2.0\ \mathrm{\mu s}$ 일 때 값을 구하고, $P_{0\to1}$ 이 가장 큰 $\tau$ 를 구하시오. (3) $P_{0\to2}$ 는 1차에서 얼마인가?

**풀이**
(1) $\hat H'=-e\mathcal E(t)\hat x$ 이고 양자역학 4 에서 $\langle1\vert\hat x\vert0\rangle=x_0/\sqrt2=\sqrt{\hbar/2m\omega}$ 이다. 가우스 적분 $\int e^{-t^2/\tau^2}e^{i\omega t}dt=\sqrt\pi\,\tau\,e^{-\omega^2\tau^2/4}$ 를 쓰면

$$
\begin{aligned}
c_1&=\frac{i}{\hbar}\,e\mathcal E_0\sqrt{\frac{\hbar}{2m\omega}}\,\sqrt\pi\,\tau\,e^{-\omega^2\tau^2/4}\\
P_{0\to1}&=\frac{\pi e^2\mathcal E_0^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2/2}
\end{aligned}
$$

(2) $m=6.64\times10^{-26}\ \mathrm{kg}$, $\omega=6.28\times10^6\ \mathrm{s^{-1}}$ 를 넣으면 $\tau=0.10\ \mathrm{\mu s}$ ($\omega\tau=0.63$): $7.5\times10^{-4}$, $\tau=0.50\ \mathrm{\mu s}$ ($\omega\tau=3.1$): $1.6\times10^{-4}$, $\tau=2.0\ \mathrm{\mu s}$ ($\omega\tau=12.6$): $2\times10^{-35}$. $\tau^2e^{-\omega^2\tau^2/2}$ 을 미분해 0 으로 두면 $\omega\tau=\sqrt2$, 곧 $\tau=0.23\ \mathrm{\mu s}$ 에서 최대 $1.7\times10^{-3}$ 이다.
(3) $\langle2\vert\hat x\vert0\rangle=0$ 이므로 1차에서 0 이다(선택 규칙 $\Delta n=\pm1$). 2차에서야 $\lvert c_1\rvert^4$ 정도의 크기로 나타난다.

**점검과 의미** 모든 확률이 $10^{-3}$ 이하이므로 1차 근사가 정당하다. 진동 주기(1 μs)보다 훨씬 느린 펄스는 이온을 거의 들뜨게 하지 못한다(단열 극한, 지수적으로 작다). 아주 짧은 펄스($\omega\tau\ll1$)에서는 $P_{0\to1}\to(e\mathcal E_0\sqrt\pi\tau)^2/2m\hbar\omega=p^2/2m\hbar\omega$ 인데, $p=\int e\mathcal E\,dt$ 는 이온이 받은 충격량이다. 양자역학 4 '결맞는 상태'에서 충격량 $p$ 를 받은 바닥 상태는 $\lvert\alpha\rvert^2=p^2/2m\hbar\omega$ 인 결맞는 상태가 되고, 그 $n=1$ 확률은 $\lvert\alpha\rvert^2e^{-\lvert\alpha\rvert^2}\approx\lvert\alpha\rvert^2$ 이다. 두 방법이 맞아떨어진다.

<!-- 그림 요청: 예제 4 의 결과. 가로축 ωτ (0 ~ 5), 세로축 P_{0→1}/P_max (0 ~ 1). 곡선 (ωτ)² e^{−(ωτ)²/2} / (2/e) (봉우리 ωτ = √2 ≈ 1.41 에서 1). 왼쪽 영역(ωτ ≲ 0.5)에 "갑작스러운 극한: P ∝ 충격량²", 오른쪽 영역(ωτ ≳ 3)에 "단열 극한: 지수적으로 작다" 이름표. 위쪽 작은 그림으로 ωτ = 0.3, 1.4, 4 인 세 가우스 펄스 𝓔(t) 모양을 진동 주기 2π/ω 와 같은 시간 축에 겹쳐 그린다. -->

#### ✔ 바로 확인

1. (O/X) 1차 섭동 이론의 전이 진폭은 섭동의 행렬 원소를 전이 진동수에서 푸리에 변환한 것에 비례한다.
2. 빈칸: 진동 주기보다 아주 느리게 켜고 끄는 섭동은 전이를 거의 일으키지 않는다. 이것을 (    ) 극한이라 한다.
3. 일정한 섭동을 갑자기 켰을 때 $c_b^{(1)}$ 가운데 $e^{i\omega_0t}$ 로 도는 부분(처음 상태 $\lvert a\rangle$ 과 같은 위상으로 움직이는 부분)의 계수는 어느 단원의 어떤 양과 같은가?

<details>
<summary>정답</summary>

1. O — $c_b(\infty)=-(i/\hbar)\tilde H'_{ba}(\omega_0)$.
2. 단열
3. 「시간 무관 섭동 이론」의 1차 상태 보정 계수 $H'_{ba}/(E_a-E_b)$.

</details>

### ④ 사인꼴 섭동과 공명 전이 — 언제 섭동 이론이 깨지는가

#### $\mathrm{sinc}^2$ 꼴의 전이 확률

이제 ②의 사인꼴 섭동 $H'_{ba}=V_{ba}\cos\omega t$ 를 1차 공식에 넣는다.

$$
\begin{aligned}
c_b^{(1)}&=-\frac{iV_{ba}}{2\hbar}\int_0^t\Big[e^{i(\omega_0+\omega)t'}+e^{i(\omega_0-\omega)t'}\Big]dt'\\
&=-\frac{V_{ba}}{2\hbar}\Big[\frac{e^{i(\omega_0+\omega)t}-1}{\omega_0+\omega}+\frac{e^{i(\omega_0-\omega)t}-1}{\omega_0-\omega}\Big]
\end{aligned}
$$

공명 근처에서 둘째 항의 분모가 작아 첫째 항을 압도한다(회전파 근사와 같은 판단). 둘째 항만 남기고 $\lvert e^{ix}-1\rvert^2=4\sin^2(x/2)$ 를 쓰면

> [!IMPORTANT]
> **사인꼴 섭동의 1차 전이 확률**
> $$
> P_{a\to b}(t)\approx\frac{\lvert V_{ba}\rvert^2}{\hbar^2}\,\frac{\sin^2[(\omega_0-\omega)t/2]}{(\omega_0-\omega)^2}
> $$

이다. 디딤돌 1 의 함수 $F_t(\omega_0-\omega)$ 에 $\Omega^2=\lvert V_{ba}\rvert^2/\hbar^2$ 를 곱한 꼴이다. 읽을 거리는 셋이다.

1. **공명**: 확률은 $\omega=\omega_0$ 에서 가장 크고, 높이 $\Omega^2t^2/4$ 는 시간의 제곱으로 자란다.
2. **선 폭과 에너지–시간 관계**: 봉우리의 첫 0 은 $\lvert\omega-\omega_0\rvert=2\pi/t$ 이다. 빛을 $t$ 동안 쪼이면 진동수를 $\delta\omega\sim2\pi/t$, 곧 에너지를 $\delta E\cdot t\sim h$ 정도로만 가려낼 수 있다. 양자역학 3 '에너지–시간 불확정성'의 한 모습이다(그 소절의 만델스탐–탐 관계에서처럼 여기의 $t$ 도 연산자가 아니라 주어진 시간 간격이다). 이것은 원자의 성질이 아니라 **측정 시간**의 성질이다(빠른 원자가 빔을 지나는 시간이 선을 넓히는 '통과 시간 넓어짐').
3. **에너지 보존이 아니다**: 어긋난 빛($\omega\ne\omega_0$)에도 확률이 0 이 아니다. 짧은 시간에는 에너지가 맞지 않는 전이도 잠시 일어난다. 시간이 길어지면 봉우리 밖의 확률은 $1/(\omega_0-\omega)^2$ 로 묶인 채 출렁이고, 봉우리 안의 확률만 자라 결국 에너지 보존을 회복한다.

#### 엄밀해와 겹쳐 보기

같은 문제의 엄밀해(라비 공식)를 $\Omega\ll\lvert\Delta\rvert$ 또는 $\Omega t\ll1$ 로 전개하면

$$
\begin{aligned}
&\frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\frac{\sqrt{\Omega^2+\Delta^2}\,t}{2}\\
&\quad\longrightarrow\;\Omega^2\,\frac{\sin^2(\Delta t/2)}{\Delta^2}
\end{aligned}
$$

로 섭동 결과가 된다($\Delta^2=(\omega_0-\omega)^2$). 거꾸로 어디서 어긋나는지도 보인다.

| 상황 | 섭동 결과 | 엄밀해 | 판정 |
|---|---|---|---|
| 공명, $\Omega t\ll1$ | $\Omega^2t^2/4$ | $\sin^2(\Omega t/2)$ | 맞음 |
| 공명, $\Omega t=\pi$ | $\pi^2/4=2.47$ | 1 | 확률이 1 을 넘는 엉터리 |
| 어긋남 $\lvert\Delta\rvert\gg\Omega$, 아무 $t$ | 최대 $\Omega^2/\Delta^2$ | 최대 $\Omega^2/(\Omega^2+\Delta^2)$ | 언제나 맞음(진동수가 조금 다를 뿐) |

결론은 간단하다. **섭동 이론은 $P\ll1$ 인 동안만 맞고, 공명에서는 $\Omega t\lesssim1$ 까지만 쓸 수 있다.** 섭동 이론은 '아래 준위가 비어 가는 것'(되돌아오는 흐름)을 모르기 때문이다. 그런데도 1차 결과가 쓸모 있는 것은, 실제 빛은 단색이 아니고 원자는 오래 결맞음을 유지하지 못해서 진폭이 쌓이기 전에 위상이 흐트러지기 때문이다. 그때는 ⑤처럼 확률이 아닌 **전이율**이 의미를 가진다.

<!-- 시뮬레이션 요청: "언제 섭동 이론이 깨지는가" 비교 도구(2D 그래프). 조작: 라비 진동수 Ω (0.01 ~ 3, 임의의 진동수 단위), 어긋남 Δ (−10 ~ 10), 시간 창 t_max (1 ~ 50). 왼쪽 그래프: 가로축 시간 t, 세로축 P_{a→b}(t). 엄밀해 Ω²/(Ω² + Δ²) sin²(√(Ω² + Δ²) t/2) (실선)와 1차 섭동 결과 Ω² sin²(Δt/2)/Δ² (Δ = 0 이면 Ω²t²/4, 점선)를 겹쳐 그리고, 두 곡선의 상대 차이가 10 % 를 넘는 첫 시각에 세로선과 "섭동 이론 깨짐" 표시. 오른쪽 그래프: 고정한 시각 t 에서 가로축 Δ 에 대한 P (엄밀해 실선, 섭동 sinc² 점선) — Ω 를 키우면 봉우리가 넓어지고(세기 넓어짐) 높이가 1 에서 멈추는 반면 섭동 곡선은 계속 높아진다. 숫자 판: Ωt, Ω/|Δ|, 두 결과의 비. 이미 있는 mj-time-freq-uncertainty(펄스 모양과 스펙트럼 폭), 양자역학 3 의 2준위 진동과 회피 교차(mj-two-level-oscillation), 양자역학 7 이 요청한 블로흐 구 위의 세차·라비 진동과 달리, 라비 진동 자체가 아니라 **1차 섭동 근사가 깨지는 지점**(두 곡선이 갈라지는 Ωt ≈ 1, P ≈ 0.25)에 초점을 둔다. 블로흐 구는 그리지 않는다. -->

#### 예제 5 — 섭동 이론은 몇 나노초까지 믿을 수 있나

예제 2 의 루비듐 원자($\Omega/2\pi=10.5\ \mathrm{MHz}$)를 공명에서 쪼인다. (1) 섭동 결과가 엄밀해보다 10 % 크게 되는 시각을 구하시오($x^2/4=1.1\sin^2(x/2)$ 의 해는 $x=1.06$). 그때의 확률은? (2) 같은 세기로 $\Delta=10\,\Omega$ 어긋나게 쪼일 때 두 방법이 주는 최대 확률을 비교하시오.

**풀이**
(1) $\Omega t=1.06$ 에서 $t=1.06/(2\pi\times10.5\times10^6)=16\ \mathrm{ns}$. 엄밀해의 확률은 $\sin^2(0.53)=0.26$ 이다. 위 준위 확률이 약 1/4 을 넘으면 1차 근사의 오차가 10 % 를 넘는다.
(2) 섭동: $\Omega^2/\Delta^2=0.0100$. 엄밀해: $1/101=0.0099$. 1 % 차이이다. 진동 주기도 $2\pi/\lvert\Delta\rvert$ 와 $2\pi/W$ 로 0.5 % 다를 뿐이다.

**의미** 어긋난 약한 빛에 대해서는 섭동 이론이 아무리 오래 쪼여도 맞다. 공명에 맞춘 센 빛에서만 위험하다.

#### 예제 6 — 1 μs 펄스가 가려내는 진동수

공명 진동수를 모르는 전이에 길이 $t=1.0\ \mathrm{\mu s}$ 의 약한 펄스를 쪼이며 진동수를 훑는다. (1) 들뜬 확률이 봉우리의 절반 이상인 진동수 폭(반치 전폭)과 첫 0 의 위치를 구하시오. (2) 펄스를 10 μs 로 늘리면 봉우리 높이와 폭은 각각 몇 배가 되는가?

**풀이**
(1) 디딤 예제 1 에서 반치 전폭 $\Delta\nu=0.886/t=0.89\ \mathrm{MHz}$, 첫 0 은 공명에서 $\pm1/t=\pm1.0\ \mathrm{MHz}$.
(2) 높이 $\Omega^2t^2/4$ 는 100 배, 폭은 1/10. 넓이는 10 배로 $t$ 에 비례한다(넓이 $\pi t/2$). 다만 높이가 100 배가 되면 $\Omega t\lesssim1$ 을 지키도록 세기를 줄여야 한다.

#### ✔ 바로 확인

1. (O/X) 공명에서 1차 섭동 이론의 전이 확률은 $t^2$ 으로 끝없이 커질 수 있다.
2. 빈칸: 전이 확률 봉우리의 첫 0 은 $\lvert\omega-\omega_0\rvert=(\quad)$ 이다.
3. 섭동 결과와 엄밀해가 아무리 긴 시간에도 잘 맞는 조건은?

<details>
<summary>정답</summary>

1. X — 식은 그렇지만 $P\ll1$ 을 넘으면 근사가 깨진다. 엄밀해는 1 을 넘지 않는다.
2. $2\pi/t$
3. 어긋남이 라비 진동수보다 훨씬 클 때($\lvert\Delta\rvert\gg\Omega$).

</details>

### ⑤ 전자기파에 의한 흡수와 유도 방출 — 전기 쌍극자 근사

#### 전기 쌍극자 근사의 근거

진행하는 빛의 장은 $\boldsymbol{\mathcal E}=\mathcal E_0\hat{\boldsymbol\varepsilon}\cos(\mathbf k\cdot\mathbf r-\omega t)$ 이다. 원자 크기 $a\approx0.1\ \mathrm{nm}$ 위에서 위상 $\mathbf k\cdot\mathbf r$ 의 변화는 $2\pi a/\lambda$ 인데, 가시광선($\lambda\approx500\ \mathrm{nm}$)에서 약 $10^{-3}$ 이다. 그래서 원자핵 위치를 원점으로 잡고 $\cos(\mathbf k\cdot\mathbf r-\omega t)\approx\cos\omega t$ 로 둔다. 원자 전체가 **균일하게 진동하는 전기장**을 받는다는 이 근사가 **전기 쌍극자 근사**이고, 섭동은 ②의 $\hat H'=-q\hat{\mathbf r}\cdot\boldsymbol{\mathcal E}$ 이다. 빛의 자기장이 주는 힘은 전기력의 $v/c\sim\alpha\approx1/137$ 배라서 따로 버린다. 버린 $\mathbf k\cdot\mathbf r$ 의 1차 항이 자기 쌍극자·전기 사중극자 전이를 만들며, 그 세기는 쌍극자 전이의 $(ka)^2\sim10^{-6}$ 배 정도이다(⑧).

#### 비결맞는 빛 — 진폭이 아니라 확률을 더한다

햇빛이나 램프 빛은 넓은 진동수 범위에 걸쳐 있고, 진동수 성분들의 위상이 서로 무작위이다. 각 성분이 만드는 진폭을 더한 뒤 제곱하면 서로 다른 성분 사이의 간섭 항이 생기지만, 위상이 무작위이므로 평균하면 0 이 된다. 결국 **성분마다의 확률을 더하면** 된다. 진동수 폭 $d\omega$ 에 든 빛의 시간 평균 에너지 밀도는 $\rho(\omega)d\omega$ 이고, 단색광에서 $\langle u\rangle=\tfrac12\varepsilon_0\mathcal E_0^2$ (전자기학 8 '에너지·운동량 수송과 세기')이므로 $\mathcal E_0^2\to(2/\varepsilon_0)\rho(\omega)d\omega$ 로 바꾸어 ④의 결과를 더한다.

$$
\begin{aligned}
P_{a\to b}(t)&=\frac{2\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert^2}{\varepsilon_0\hbar^2}\\
&\quad\times\int\rho(\omega)\,\frac{\sin^2[(\omega_0-\omega)t/2]}{(\omega_0-\omega)^2}\,d\omega\\
&\approx\frac{2\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert^2}{\varepsilon_0\hbar^2}\,\rho(\omega_0)\cdot\frac{\pi t}{2}
\end{aligned}
$$

둘째 줄은 $\rho(\omega)$ 가 봉우리 폭($\sim2\pi/t$)보다 훨씬 넓은 범위에서 거의 일정하다고 보고 디딤돌 1 의 넓이 $\pi t/2$ 를 쓴 것이다. 확률이 **시간에 비례**한다. 봉우리의 높이는 $t^2$ 으로 자라지만 폭이 $1/t$ 로 좁아져 넓이가 $t$ 로만 늘기 때문이다. 단위 시간당 확률, 곧 **전이율**이 일정해진다.

$$
\begin{aligned}
R_{a\to b}&=\frac{dP_{a\to b}}{dt}\\
&=\frac{\pi}{\varepsilon_0\hbar^2}\,\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert^2\,\rho(\omega_0)
\end{aligned}
$$

마지막으로 빛이 모든 방향에서 오고 편광도 무작위이면(열복사, 기체 속 무작위 방향의 원자) 디딤돌 3 의 평균 $\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert^2\to\lvert\boldsymbol{\wp}\rvert^2/3$ 을 쓴다.

> [!IMPORTANT]
> **흡수율과 아인슈타인 $B$ 계수(전기 쌍극자 근사)**
> $$
> R_{a\to b}=B_{ab}\,\rho(\omega_0),
> \qquad B_{ab}=\frac{\pi\lvert\boldsymbol{\wp}\rvert^2}{3\varepsilon_0\hbar^2}
> $$
> 여기서 $\rho(\omega)$ 는 단위 각진동수당 에너지 밀도이다. 물리화학 10 처럼 $\rho(\nu)$ 로 정의하면 $B^{(\nu)}=B_{ab}/2\pi=\lvert\boldsymbol{\wp}\rvert^2/6\varepsilon_0\hbar^2$ 이고, 전이율 $B_{ab}\rho(\omega_0)=B^{(\nu)}\rho(\nu_0)$ 은 같다.

#### 유도 방출 — 같은 계수, 같은 광자

처음에 원자가 위 준위 $\lvert b\rangle$ 에 있으면 같은 계산에서 $\omega_0$ 의 부호만 바뀐다. 이번에는 $e^{-i(\omega_0-\omega)t}$ 항이 공명 항이 되고, 행렬 원소의 크기는 $\lvert H'_{ab}\rvert=\lvert H'_{ba}\rvert$ 로 같다. 그러므로

$$
R_{b\to a}=B_{ba}\,\rho(\omega_0),\qquad B_{ba}=B_{ab}
$$

이다(두 준위의 축퇴도가 $g_a$, $g_b$ 이면 $g_aB_{ab}=g_bB_{ba}$). 빛이 원자를 아래로 내려 보내는 이 과정이 **유도 방출**(stimulated emission)이다. 원자가 잃은 에너지 $\hbar\omega_0$ 는 쪼인 빛에 더해진다. 진동하는 장이 원자의 쌍극자를 **그 장과 같은 진동수·위상으로** 흔들고, 그 쌍극자가 내는 복사가 원래 빛과 같은 방향·편광·위상으로 겹쳐 빛을 키우기 때문이다. 광자의 말로 하면 유도 방출로 생긴 광자는 들어온 광자와 같은 방식(진동수·방향·편광·위상)에 들어간다. 흡수와 유도 방출의 계수가 같으므로, 빛만 쪼여서는 위 준위 원자가 아래 준위보다 많아질 수 없다. 밀도 반전을 만들어 이 증폭을 쓰는 레이저의 비율 방정식은 「레이저와 현대 광학」에서 다룬다.

<!-- 그림 요청: 두 준위 사이의 세 과정 도식. 세 칸을 나란히: (가) 흡수 — 아래 준위 a 의 점(원자)과 들어오는 물결선 화살표 ħω₀ 하나, 위 준위 b 로 올라가는 위 화살표. (나) 유도 방출 — b 의 점, 들어오는 물결선 하나, 나가는 물결선 두 개가 같은 방향·같은 위상으로 나란히(마루를 맞춰 그림), 아래 화살표. (다) 자발 방출 — b 의 점, 들어오는 빛 없음, 무작위 방향(비스듬히)으로 나가는 물결선 하나. 각 칸 아래에 비율 "B_{ab} ρ(ω₀)", "B_{ba} ρ(ω₀)", "A" 를 적는다. 물리화학 10 의 그림과 구별되도록 (나)에서 두 광자의 위상이 맞는 것을 강조한다. -->

#### 예제 7 — 넓은 띠의 빛으로 루비듐 원자를 들뜨게 하기

예제 2 의 루비듐 전이($\lvert\boldsymbol{\wp}\rvert=2.54\times10^{-29}\ \mathrm{C\cdot m}$, 수명 약 26 ns)를 단위 진동수당 세기 $I_\nu=1.0\ \mathrm{mW\,cm^{-2}\,GHz^{-1}}$ 인 넓은 띠 광원으로 무작위 방향에서 비춘다. (1) 흡수율 $R_{a\to b}$ (2) 자발 방출률 $A=1/\tau$ 와의 비를 구하시오.

**풀이**
(1) $I_\nu=10\ \mathrm{W\,m^{-2}}/10^9\ \mathrm{Hz}=1.0\times10^{-8}\ \mathrm{W\,m^{-2}\,Hz^{-1}}$, $\rho(\nu)=I_\nu/c=3.3\times10^{-17}\ \mathrm{J\,s\,m^{-3}}$. $B^{(\nu)}=\lvert\boldsymbol{\wp}\rvert^2/6\varepsilon_0\hbar^2=(2.54\times10^{-29})^2/(6\times8.854\times10^{-12}\times(1.055\times10^{-34})^2)=1.09\times10^{21}\ \mathrm{m^3\,J^{-1}\,s^{-2}}$. $R=B^{(\nu)}\rho(\nu)=3.6\times10^4\ \mathrm{s^{-1}}$. ($\rho(\omega)=\rho(\nu)/2\pi$ 와 $B_{ab}=2\pi B^{(\nu)}$ 로 계산해도 같다.)
(2) $A=1/26\ \mathrm{ns}=3.8\times10^7\ \mathrm{s^{-1}}$ 이므로 $R/A=1\times10^{-3}$.

**의미** 원자는 평균 28 μs 에 한 번 들뜨고 26 ns 만에 돌아온다. 위 준위에 있는 비율은 약 $R/A=0.1\ \%$ 이다. 반면 예제 2 의 레이저는 세기 10 mW/cm² 전체를 원자 선폭(약 6 MHz) 안에 몰아넣어 라비 진동수가 $A$ 보다 커지므로, 원자를 위 준위로 통째로 옮길 수 있다. 넓은 띠의 빛은 에너지 대부분이 선폭 밖에 있어 쓰이지 않는다.

#### ✔ 바로 확인

1. (O/X) 비결맞는 빛에서는 진동수 성분마다의 전이 확률을 더한다.
2. 빈칸: 무작위 방향·편광의 빛에 대해 $\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert^2$ 의 평균은 (    ) 이다.
3. $B$ 계수를 $\rho(\nu)$ 기준으로 정의한 값은 $\rho(\omega)$ 기준 값의 몇 배인가?
4. 유도 방출로 생긴 광자는 들어온 광자와 무엇이 같은가?

<details>
<summary>정답</summary>

1. O — 위상이 무작위라 간섭 항이 평균 0 이다.
2. $\lvert\boldsymbol{\wp}\rvert^2/3$
3. $1/2\pi$ 배
4. 진동수·진행 방향·편광·위상(같은 방식).

</details>

### ⑥ 자발 방출과 아인슈타인의 논증

#### 빛이 없어도 내려온다

⑤까지의 이론에서 빛이 없으면($\rho=0$) 들뜬 원자는 영원히 들떠 있다. 원자의 해밀토니안만 양자화하고 빛은 고전적인 장으로 둔 이론(반고전 이론)의 한계이다. 그러나 실제 들뜬 원자는 어두운 곳에서도 빛을 낸다. 1917년 아인슈타인은 이 **자발 방출**(spontaneous emission)의 비율 $A$ 를, 원자의 구조를 전혀 몰라도 열평형만으로 정할 수 있음을 보였다.

#### 열평형 논증

같은 원자 $N$ 개가 온도 $T$ 의 공동 속에서 열복사와 평형을 이루고 있다. 아래·위 준위의 원자 수를 $N_a$, $N_b$ 라 하면

$$
\frac{dN_b}{dt}=N_aB_{ab}\rho(\omega_0)-N_bB_{ba}\rho(\omega_0)-N_bA
$$

이다. 평형에서는 이것이 0 이고, 원자는 볼츠만 분포 $N_b/N_a=e^{-\hbar\omega_0/k_\mathrm{B}T}$ 를 따른다(축퇴 없음). $\rho$ 에 대해 풀면

$$
\rho(\omega_0)=\frac{A}{B_{ab}\,e^{\hbar\omega_0/k_\mathrm{B}T}-B_{ba}}
$$

이다. 이것이 모든 온도에서 디딤 예제 4 의 플랑크 분포 $\rho(\omega)=\dfrac{\hbar\omega^3}{\pi^2c^3}\dfrac{1}{e^{\hbar\omega/k_\mathrm{B}T}-1}$ 와 같아야 한다. 높은 온도에서 $\rho\to\infty$ 가 되려면 분모의 두 계수가 같아야 하고($B_{ab}=B_{ba}$ — ⑤의 결과를 다시 얻는다), 그다음 분자를 맞추면

$$
\frac{A}{B_{ba}}=\frac{\hbar\omega_0^3}{\pi^2c^3}
$$

이다. 계수 $A$, $B$ 는 원자의 성질이므로 평형이 아닐 때도 그대로 쓴다. ⑤의 $B_{ba}$ 를 넣으면

> [!IMPORTANT]
> **자발 방출률(전기 쌍극자 전이)**
> $$
> A=\frac{\omega_0^3\,\lvert\boldsymbol{\wp}\rvert^2}{3\pi\varepsilon_0\hbar c^3},
> \qquad \boldsymbol{\wp}=q\langle b\vert\hat{\mathbf r}\vert a\rangle
> $$
> 위 준위 아래에 여러 상태 $a$ 가 있으면 $A$ 는 각 아래 상태로 가는 비율의 합이다.

진동수의 세제곱이 붙는다. 같은 크기의 쌍극자라면 가시광선 전이(500 nm)는 라디오파 전이(500 MHz)보다 약 $10^{18}$ 배 빨리 붕괴한다(물리화학 10 예제 1). 이 비율을 모두 합친 것이 '들뜬 상태가 평균 얼마나 사는가'를 정한다(⑦).

#### 유도 대 자발 — 방식 하나당 광자 수

유도 방출률과 자발 방출률의 비는 플랑크 분포의 둘째 인자 그대로이다.

$$
\frac{B_{ba}\rho(\omega_0)}{A}=\frac{1}{e^{\hbar\omega_0/k_\mathrm{B}T}-1}=\bar n(\omega_0)
$$

양자역학 4 '포논과 광자 맛보기'에서 본 것처럼 $\bar n$ 은 진동수 $\omega_0$ 인 **빛의 방식 하나에 든 평균 광자 수**이다. 그러면 전체 방출률은 $A(\bar n+1)$ 이고, 흡수율은 $A\bar n$ 이다. 방출에만 붙는 '+1' 이 자발 방출이다.

이 '+1' 은 빛을 양자화하면 저절로 나온다. 빛의 방식 하나는 진동자이고, 원자가 광자 하나를 내놓는 행렬 원소에는 $\hat a^\dagger\lvert n\rangle=\sqrt{n+1}\lvert n+1\rangle$ 이, 흡수에는 $\hat a\lvert n\rangle=\sqrt n\lvert n-1\rangle$ 이 들어간다. 제곱하면 방출은 $n+1$, 흡수는 $n$ 에 비례한다. 광자가 하나도 없는 진공($n=0$)에서도 방출의 '1' 이 남는데, 이것이 양자역학 4 의 **진공 요동**이 원자를 흔드는 효과이다. 진공 요동의 장 세기와 방식의 수(⑨의 상태 밀도)를 써서 페르미 황금률로 계산하면 위의 $A$ 가 인수 하나 틀리지 않고 나온다. 아인슈타인은 광자 이론 없이 열역학으로 그 답을 미리 얻은 것이다(이 계산의 전 과정은 STEP 5 의 양자 전기역학 몫이다).

#### 고전 쌍극자 복사와의 대응

전자기학 9 '전기 쌍극자 복사'에서 진폭 $p_0$ 로 진동하는 쌍극자의 평균 일률은 $\langle P\rangle=\mu_0p_0^2\omega^4/12\pi c$ 였다. 자발 방출로 원자가 내는 일률 $\hbar\omega_0A$ 와 비교하면($\mu_0=1/\varepsilon_0c^2$)

$$
\begin{aligned}
\hbar\omega_0A&=\frac{\omega_0^4\lvert\boldsymbol{\wp}\rvert^2}{3\pi\varepsilon_0c^3}\\
&=\frac{\mu_0\,(2\lvert\boldsymbol{\wp}\rvert)^2\,\omega_0^4}{12\pi c}
\end{aligned}
$$

이다. **진폭 $2\lvert\boldsymbol{\wp}\rvert$ 로 진동하는 고전 쌍극자의 일률과 같다.** 실제로 $c_a\psi_a+c_b\psi_b$ 꼴의 중첩 상태에서 쌍극자 기댓값은 $\langle q\hat{\mathbf r}\rangle=2\,\mathrm{Re}\big(c_a^*c_b\,\boldsymbol{\wp}\,e^{-i\omega_0t}\big)$ 로 진동수 $\omega_0$ 의 진동을 하고(진폭 $2\lvert c_ac_b\rvert\lvert\boldsymbol{\wp}\rvert$), 이 진동하는 전하 분포가 고전적으로 복사한다는 그림은 크기를 잘 맞힌다. 그러나 순수한 $\lvert b\rangle$ 에서는 $c_a=0$ 이라 쌍극자가 진동하지 않으므로, 고전 그림은 붕괴를 **시작**시키지 못한다. 시작을 거는 것이 진공 요동이다.

전자기학 9 '복사 반작용'의 고전 진동자 감쇠율 $\Gamma_\mathrm{cl}=e^2\omega_0^2/6\pi\varepsilon_0m_ec^3$ (그 단원의 $\Gamma_\text{rad}$ 와 같은 양)과 비교하는 방법도 있다. 흡수 $a\to b$ 의 **진동자 세기**(oscillator strength) $f_{ab}=\dfrac{2m_e\omega_0}{3\hbar}\sum_b\lvert\langle b\vert\hat{\mathbf r}\vert a\rangle\rvert^2$ 를 정의하면 $A=3(g_a/g_b)f_{ab}\Gamma_\mathrm{cl}$ 로 쓸 수 있다(문제 11). '양자 원자는 고전 진동자 몇 개 분의 세기로 빛과 결합하는가'를 나타내는 수로, 수소 1s → 2p 는 $f=0.416$ 이다.

#### 예제 8 — 실온의 열복사가 리드베리 원자를 흔든다

수소 원자의 $n=51\to50$ 전이(리드베리 원자)와 라이먼 α 전이(2p → 1s, 10.2 eV)에 대해 300 K 에서 유도 방출률과 자발 방출률의 비를 구하시오.

**풀이**
$n=51\to50$: $\hbar\omega_0=13.61\ \mathrm{eV}\times(1/50^2-1/51^2)=2.11\times10^{-4}\ \mathrm{eV}$, 진동수 $51\ \mathrm{GHz}$. $k_\mathrm{B}T=0.0259\ \mathrm{eV}$ 이므로 $\hbar\omega_0/k_\mathrm{B}T=8.2\times10^{-3}$, $\bar n=1/(e^{0.0082}-1)=1.2\times10^2$.
라이먼 α: $\hbar\omega_0/k_\mathrm{B}T=10.2/0.0259=394$, $\bar n=e^{-394}\approx10^{-171}$.

**의미** 실온의 열복사는 광학 전이에는 아무 영향이 없지만, 높이 들뜬 리드베리 원자의 이웃 준위 사이 전이(마이크로파)에서는 유도 방출과 흡수를 자발 방출보다 100 배 넘게 키운다. 리드베리 원자로 양자 컴퓨터를 만드는 실험에서 장치를 차갑게 식히는 까닭의 하나이다. 4 K 에서는 $\bar n=1.2$ 로 줄어든다.

#### ✔ 바로 확인

1. (O/X) 아인슈타인의 논증은 열평형을 썼으므로 그 결과 $A$ 는 열평형에서만 성립한다.
2. 빈칸: 자발 방출률은 전이 진동수의 (    )제곱과 쌍극자 행렬 원소의 (    )제곱에 비례한다.
3. 방식 하나에 평균 $\bar n$ 개의 광자가 있을 때 방출률과 흡수률의 비는?
4. 순수한 위 상태 $\lvert b\rangle$ 의 쌍극자 기댓값은 얼마인가?

<details>
<summary>정답</summary>

1. X — $A$, $B$ 는 원자의 성질이므로 평형이 아닐 때도 쓴다.
2. 세, 두
3. $(\bar n+1)/\bar n$
4. 0 — 반전성 때문에 $\langle b\vert\hat{\mathbf r}\vert b\rangle=0$. 진동하는 쌍극자는 중첩 상태에서만 생긴다.

</details>

### ⑦ 들뜬 상태의 수명과 자연 선폭 — 수소 2p → 1s

#### 지수 붕괴와 가지 비율

빛이 없는 곳에서 위 준위 원자 $N_b$ 개는 $dN_b/dt=-AN_b$ 를 따르므로 $N_b(t)=N_b(0)e^{-t/\tau}$ 이다. **수명** $\tau$ 는 아래로 가는 모든 길의 비율을 더한 것의 역수이다.

$$
\tau=\frac{1}{A},\qquad A=\sum_iA_i,\qquad \text{가지 비율}=\frac{A_i}{A}
$$

원자 하나로 보면 '언제 떨어질지'는 정해져 있지 않고, 단위 시간당 떨어질 확률 $A$ 만 정해져 있다. 어떤 원자가 이미 1 ns 를 버텼다고 해서 그 뒤에 더 빨리 떨어지지는 않는다(지수 분포의 '기억 없음').

#### 예제 9 — 수소 2p 의 수명 1.6 ns

수소 원자 2p 상태의 자발 방출률과 수명, 자연 선폭을 구하시오. 「3차원 문제와 수소 원자」 예제 12 에서 $\lvert\langle100\vert z\vert210\rangle\rvert=\dfrac{128\sqrt2}{243}a_0=0.745\,a_0$ 이다.

**풀이**
식 세우기: 2p 아래에는 1s 하나뿐이다. $m=0$ 상태에서 $\langle100\vert\hat{\mathbf r}\vert210\rangle$ 은 $z$ 성분만 있으므로 $\lvert\boldsymbol{\wp}\rvert=0.745\,ea_0$ 이다($m=\pm1$ 에서는 $x$, $y$ 성분이 복소 벡터를 이루지만 $\lvert\boldsymbol{\wp}\rvert^2$ 은 같다. 회전 대칭으로 수명은 $m$ 에 무관해야 한다).
대입: $\lvert\boldsymbol{\wp}\rvert=0.745\times1.602\times10^{-19}\times0.5292\times10^{-10}=6.32\times10^{-30}\ \mathrm{C\cdot m}$, $\omega_0=10.20\ \mathrm{eV}/\hbar=1.550\times10^{16}\ \mathrm{s^{-1}}$.

$$
\begin{aligned}
A&=\frac{\omega_0^3\lvert\boldsymbol{\wp}\rvert^2}{3\pi\varepsilon_0\hbar c^3}
=\frac{(3.73\times10^{48})(3.99\times10^{-59})}{2.37\times10^{-19}}\\
&=6.27\times10^8\ \mathrm{s^{-1}}
\end{aligned}
$$

$\tau=1/A=1.60\ \mathrm{ns}$. 자연 선폭(아래 로런츠 선 모양의 반치 전폭)은 $\Delta\nu=A/2\pi=99.8\ \mathrm{MHz}\approx100\ \mathrm{MHz}$.

**점검** 측정값 1.60 ns 와 맞는다(환산 질량 보정은 0.1 % 정도). 차원: $[\omega^3\wp^2/\varepsilon_0\hbar c^3]=\mathrm{s^{-3}C^2m^2}/(\mathrm{C^2J^{-1}m^{-1}\cdot J\,s\cdot m^3s^{-3}})=\mathrm{s^{-1}}$. 크기 어림: $A$ 는 대략 $\alpha^3\omega_0$ 에 수 인자를 곱한 크기라서 $\omega_0\tau=2.5\times10^7$, 곧 빛이 약 400만 번 진동하는 동안 원자가 들뜬 채 머문다. 원자가 빛을 낼 때 '천천히' 내는 까닭은 $\alpha$ 가 작기 때문이다.

#### 예제 10 — 3p 상태는 어디로, 얼마나 빨리

수소 3p 상태는 1s(라이먼 β, 102.6 nm)와 2s(발머 α, 656 nm)로 떨어질 수 있다. 지름 적분 $\int R_{10}R_{31}r^3dr=\tfrac{27\sqrt6}{128}a_0=0.517\,a_0$, $\int R_{20}R_{31}r^3dr=\tfrac{27648\sqrt3}{15625}a_0=3.065\,a_0$ 이고, p → s 전이의 각 인자는 $\lvert\boldsymbol{\wp}\rvert^2=e^2(\text{지름 적분})^2/3$ 을 준다(예제 9 와 같은 계산). 두 비율, 수명, 가지 비율을 구하시오.

**풀이**
3p → 1s: $\lvert\boldsymbol{\wp}\rvert^2/e^2a_0^2=0.517^2/3=0.0890$, $\hbar\omega_0=12.09\ \mathrm{eV}$ → $A_1=1.67\times10^8\ \mathrm{s^{-1}}$.
3p → 2s: $3.065^2/3=3.13$, $\hbar\omega_0=1.89\ \mathrm{eV}$ → $A_2=2.25\times10^7\ \mathrm{s^{-1}}$.
$\tau=1/(A_1+A_2)=5.27\ \mathrm{ns}$, 1s 로 가는 가지 비율 88 %.

**의미** 3p → 2s 의 쌍극자 제곱은 35 배 크지만 진동수의 세제곱이 $(12.09/1.89)^3=262$ 배 불리하여 결국 라이먼 β 가 이긴다. 2s 로 간 12 % 는 거기서 오래 머문다(⑧).

<!-- 그림 요청: 수소 n = 1~3 의 붕괴 도식. 열 s, p, d 에 준위 가로선(1s −13.6 eV, 2s·2p −3.40 eV, 3s·3p·3d −1.51 eV). 화살표와 비율: 2p → 1s "6.27×10⁸ s⁻¹ (121.6 nm)", 3p → 1s "1.67×10⁸ s⁻¹ (102.6 nm)", 3p → 2s "2.25×10⁷ s⁻¹ (656 nm)", 3s → 2p 와 3d → 2p 는 값 없이 화살표만 그리고 "문제 13" 이라고 적는다(그 비율과 수명은 문제 13 의 답이다). 각 준위 옆에 수명: 2p 1.60 ns, 3p 5.27 ns, 2s "약 0.12 s (두 광자)" — 3s·3d 옆은 비워 둔다. 2s → 1s 는 붉은 점선 화살표에 "두 광자". 화살표 굵기는 비율의 로그에 비례(값 없는 두 화살표는 가는 선). -->

#### 로런츠 선 모양 — 수명이 짧을수록 선이 넓다

들뜬 원자 하나의 진폭은 $c_b(t)=e^{-At/2}$ 로 줄어든다(확률이 $e^{-At}$ 이므로 진폭은 그 절반의 비율). 그동안 원자가 내는 빛의 전기장도 $t>0$ 에서 $e^{-At/2}e^{-i\omega_0t}$ 꼴로 감쇠하는 진동이다. 이 파동열에 든 진동수 성분은 푸리에 변환(이 단원의 약속 $e^{+i\omega t}$)으로

$$
\tilde E(\omega)\propto\int_0^\infty e^{-At/2}e^{i(\omega-\omega_0)t}dt=\frac{1}{A/2-i(\omega-\omega_0)}
$$

이고, 스펙트럼의 세기는 그 크기 제곱이다. 넓이를 1 로 맞추면

> [!IMPORTANT]
> **자연 선 모양(로런츠 함수)**
> $$
> \mathcal{L}(\omega)=\frac{1}{2\pi}\,\frac{\Gamma}{(\omega-\omega_0)^2+(\Gamma/2)^2},
> \qquad \Gamma=A=\frac1\tau
> $$
> 반치 전폭은 각진동수로 $\Gamma$, 진동수로 $\Delta\nu=1/2\pi\tau$ 이다.

물리화학 10 '선 너비'에서 결과로 받은 $\delta E=\hbar/\tau$ 가 이것이다.

<!-- 그림 요청: 지수 붕괴와 로런츠 선 모양의 짝. 왼쪽 칸: 가로축 t/τ (0 ~ 5), 세로축 위 준위 확률 e^{−t/τ} (실선)와 방출 전기장의 포락선 e^{−t/2τ} (파선), 그 안에 감쇠하는 진동 Re[e^{−t/2τ}e^{−iω₀t}] (가는 선, 진동 여러 번). 오른쪽 칸: 가로축 (ω − ω₀)τ (−5 ~ 5), 세로축 L(ω)/L(ω₀) (0 ~ 1), 로런츠 곡선 1/(1 + 4(ω − ω₀)²τ²), 반치 전폭 1 (곧 Γ = 1/τ) 을 양쪽 화살표로. 같은 반치 전폭의 가우스 곡선을 점선으로 겹쳐 로런츠의 긴 꼬리를 비교. -->

아래 준위도 수명이 유한하면(예: 3s → 2p 선) 두 준위의 폭이 더해져 $\Gamma=\Gamma_a+\Gamma_b$ 이다. ④의 $\mathrm{sinc}^2$ 폭은 **측정 시간**이, 로런츠 폭은 **상태의 수명**이 정한다는 점을 구별하자. 들뜬 원자 무리의 지수 붕괴 곡선과 그 원자들이 낸 빛의 스펙트럼은 서로의 푸리에 짝이다.

<!-- 시뮬레이션 요청: "수명 ↔ 선폭" 들뜬 원자 무리 실험실(2D). 조작: 수명 τ (0.5 ~ 50 ns, 로그 슬라이더), 원자 수 N (10 ~ 2000), "펄스로 들뜨게 하기" 단추, 아래 준위 수명 켜기/끄기(켜면 Γ = 1/τ_b + 1/τ_a). 왼쪽: 원자를 점으로 그린 상자에서 각 원자가 확률 Δt/τ 로 무작위 순간에 깜박이며 광자(작은 물결선)를 무작위 방향으로 내고 회색으로 바뀐다. 가운데: 남은 들뜬 원자 수의 시간 그래프(계단, 로그 눈금 전환 가능)와 이론 곡선 N e^{−t/τ}. 오른쪽: 내보낸 광자의 진동수 히스토그램이 쌓이며 로런츠 함수(반치 전폭 1/2πτ, MHz 로 표시)에 다가가는 모습. 각 광자 진동수는 로런츠 분포에서 뽑는다. 수명을 줄이면 붕괴가 빨라지고 히스토그램이 넓어짐을 동시에 보인다. ④의 섭동–엄밀해 비교 도구나 양자역학 7 의 라비 진동 시뮬레이션과 달리 구동하는 빛 없이 무작위 자발 붕괴와 선 모양의 푸리에 짝 관계에 초점을 둔다. -->

#### ✔ 바로 확인

1. (O/X) 이미 2 ns 동안 붕괴하지 않은 2p 원자는 다음 1 ns 안에 붕괴할 확률이 처음보다 크다.
2. 수명 1.6 ns 인 상태의 자연 선폭(Hz)은?
3. 빈칸: 자발 방출로 생긴 선의 모양은 (    ) 함수이고, 반치 전폭은 각진동수로 (    ) 이다.

<details>
<summary>정답</summary>

1. X — 지수 붕괴에는 기억이 없다.
2. $1/(2\pi\times1.6\ \mathrm{ns})\approx99\ \mathrm{MHz}$
3. 로런츠, $1/\tau$ (= $A$)

</details>

### ⑧ 선택 규칙 — 왜 2s 는 준안정인가

#### 규칙의 정리

전기 쌍극자(E1) 전이가 일어나려면 $\boldsymbol{\wp}=q\langle b\vert\hat{\mathbf r}\vert a\rangle\ne0$ 이어야 한다. 「3차원 문제와 수소 원자」 '스펙트럼과 선택 규칙'이 각 적분에서 유도한 규칙과, 이 단원에서 덧붙이는 규칙을 한 표에 모으자.

| 규칙 | 까닭 |
|---|---|
| 반전성이 바뀐다 | $\hat{\mathbf r}$ 은 반전에서 홀함수 |
| $\Delta l=\pm1$ (한 전자), $\Delta m_l=0,\pm1$ | $\hat{\mathbf r}$ 은 $l=1$ 짜리 각 함수, 광자의 각운동량은 1 |
| $\Delta j=0,\pm1$ ($0\to0$ 금지) | 각운동량 덧셈(양자역학 7)과 같은 삼각형 조건 |
| $\Delta S=0$, $\Delta m_s=0$ | $\hat{\mathbf r}$ 은 스핀에 작용하지 않고, 스핀 상태는 서로 직교 |
| $\Delta n$ 제한 없음 | 지름 적분은 대개 0 이 아니고 세기만 정한다 |

스핀 규칙 때문에 헬륨의 삼중항(오르토) 상태는 단일항 바닥 상태로 쌍극자 전이를 할 수 없고, 분자의 삼중항에서 나오는 인광은 스핀–궤도 결합이 상태를 조금 섞어 줄 때만 느리게 일어난다(물리화학 10 '들뜬 상태의 운명 — 형광과 인광').

#### '금지'는 0 이 아니라 '훨씬 느림'이다

E1 이 금지되어도 전기 쌍극자 근사에서 버린 항들이 남아 있다. ⑤의 $e^{i\mathbf k\cdot\mathbf r}=1+i\mathbf k\cdot\mathbf r+\cdots$ 의 둘째 항이 **자기 쌍극자(M1)·전기 사중극자(E2) 전이**를 만들고, 그 비율은 E1 의 대략 $(ka)^2\sim(\alpha Z)^2$ 배 이하이다. 이것도 0 이면 2차 섭동 이론의 **두 광자 방출**이 남는다. 중간 상태 $n$ 을 '거치는' 진폭의 합으로, 광자 둘이 에너지를 나누어 가진다.

#### 수소 2s 의 경우

2s 아래에 있는 상태는 1s 와 2p 이다.

- **2s → 1s, 한 광자 E1**: $\Delta l=0$, 반전성 같음 → 금지. M1 은 지름 함수가 직교해 비상대론에서 0 이고 상대론적 보정으로만 아주 작게 남는다. E2 는 $\Delta l=0$ 이라도 $0\to0$ 이라 안 된다.
- **2s → 2p, E1 허용**: 그러나 2s 와 2p 는 거의 축퇴되어 있다(램 이동으로 $2s_{1/2}$ 가 $2p_{1/2}$ 보다 약 1.06 GHz 높을 뿐). $A\propto\omega_0^3$ 이므로 이 길은 사실상 막혀 있다(예제 11).
- **2s → 1s, 두 광자**: 남은 주된 길. 비율 약 $8\ \mathrm{s^{-1}}$, 수명 약 0.12 s.

그래서 2s 의 수명은 2p 의 약 $10^8$ 배이고, 이런 상태를 **준안정 상태**라 한다. 하지만 작은 전기장을 걸면 슈타르크 효과(「시간 무관 섭동 이론」)로 2s 에 2p 가 섞여 곧바로 라이먼 α 를 내며 떨어진다(**전기장 담금질**). 기체 방전이나 별 대기 속 충돌도 같은 일을 한다.

#### 예제 11 — 2s → 2p 전이는 왜 쓸모없는가

$\langle210\vert z\vert200\rangle=-3a_0$ 이고, 2s 에서 2p 의 세 $m$ 상태로 가는 쌍극자 제곱의 합은 $\sum\lvert\boldsymbol{\wp}\rvert^2=27e^2a_0^2$ 이다. 전이 진동수를 램 이동 $1.06\ \mathrm{GHz}$ 로 잡고 비율을 어림하시오.

**풀이** $\omega_0=2\pi\times1.06\times10^9=6.65\times10^9\ \mathrm{s^{-1}}$, $\sum\lvert\boldsymbol{\wp}\rvert^2=27\times(8.48\times10^{-30})^2=1.94\times10^{-57}\ \mathrm{C^2m^2}$.

$$
A\approx\frac{(6.65\times10^9)^3(1.94\times10^{-57})}{2.37\times10^{-19}}\approx2\times10^{-9}\ \mathrm{s^{-1}}
$$

수명이 10 년 정도이다.

**의미** 쌍극자 행렬 원소는 2p → 1s 보다 7 배 크지만, 진동수가 약 $4\times10^{-7}$ 배라 세제곱에서 약 $10^{-19}$ 배를 잃는다. (실제로는 $2p_{3/2}$ 가 2s 보다 위에 있어 일부 상태로만 갈 수 있으므로 더 작다. 크기만 본 어림이다.) 두 광자 붕괴(8 s⁻¹)가 이 길보다 $10^9$ 배 빠르다.

#### ✔ 바로 확인

1. 다음 중 수소에서 E1 으로 1s 로 바로 떨어질 수 있는 것을 모두 고르시오. (가) 2s (나) 3p (다) 3d (라) 4p
2. (O/X) 헬륨의 $1s2s\ {}^3S_1$ 상태는 바닥 상태 ${}^1S_0$ 로 쌍극자 전이를 할 수 없다.
3. 빈칸: E1 금지 전이를 일으키는 M1·E2 전이의 세기는 E1 의 대략 (    ) 배 이하이다.

<details>
<summary>정답</summary>

1. (나), (라)
2. O — $\Delta S\ne0$ 이고 $\Delta l=0$ (반전성이 같다)이다. 실제 수명은 약 2 시간으로 아주 길다.
3. $(ka)^2$ (또는 $\alpha^2$ 정도)

</details>

### ⑨ 페르미 황금률 — 연속 상태로의 전이

#### 나중 상태가 연속이면

지금까지 나중 상태는 하나였다. 원자를 이온화하는 빛(광이온화), 고체 속 전자의 산란, 들뜬 원자가 무수한 빛의 방식으로 광자를 내는 일에서는 **나중 상태가 연속적으로** 늘어서 있다. 에너지 $E$ 근처 폭 $dE$ 에 든 나중 상태의 수를 $g(E)\,dE$ 로 쓰자. $g(E)$ 가 **상태 밀도**이다(빛의 에너지 밀도 $\rho(\omega)$ 와 구별하려고 $g$ 를 쓴다. 통계물리의 $g(\varepsilon)$ 과 같은 뜻이다).

일정한 섭동 $V$ 를 $t=0$ 에 켜면 ③에서 상태 $f$ 로 갈 확률은 $\dfrac{\lvert V_{fi}\rvert^2}{\hbar^2}\cdot\dfrac{4\sin^2(\omega_{fi}t/2)}{\omega_{fi}^2}$ 이다. 이것을 나중 상태에 대해 더하면

$$
\begin{aligned}
P(t)&=\int\lvert V_{fi}\rvert^2\,\frac{4\sin^2[(E_f-E_i)t/2\hbar]}{(E_f-E_i)^2}\,g(E_f)\,dE_f\\
&\approx\lvert V_{fi}\rvert^2g(E_i)\cdot\frac{2\pi t}{\hbar}
\end{aligned}
$$

이다(디딤돌 1 의 넓이를 에너지 변수로 쓴 것: $\int4\sin^2(xt/2\hbar)/x^2\,dx=2\pi t/\hbar$). ⑤의 비결맞는 빛과 똑같이, 봉우리가 좁아지며 넓이만 $t$ 로 자라므로 확률이 시간에 비례한다.

<!-- 그림 요청: 띄엄띄엄한 처음 상태와 연속 상태. 왼쪽에 처음 상태 |i⟩ 의 짧은 가로선(에너지 E_i), 오른쪽에 아주 촘촘한 가로선 다발(간격 δ, 위아래로 길게 이어짐, "상태 밀도 g(E) = 1/δ" 이름표). |i⟩ 와 같은 높이 근처의 선들을 진하게 칠하고 그 폭을 "≈ 2πħ/t" 로 표시, |i⟩ 에서 그 선들로 가는 여러 개의 가는 화살표 "V_fi". 아래 작은 그래프: 가로축 시간, 세로축 처음 상태에 남을 확률, e^{−Rt} 곡선과 "R = (2π/ħ)|V_fi|² g" 라벨. -->

> [!IMPORTANT]
> **페르미 황금률**
> $$
> R_{i\to f}=\frac{2\pi}{\hbar}\,\lvert V_{fi}\rvert^2\,g(E_f)\Big|_{E_f=E_i}
> $$
> 사인꼴 섭동 $\hat H'=\hat V\cos\omega t$ 의 흡수 쪽이면 $V_{fi}\to V_{fi}/2$, $E_f=E_i+\hbar\omega$ 로 바꾼다.

**적용 조건**은 두 가지 시간 사이의 창이다. (1) $t$ 가 충분히 길어 봉우리 폭 $2\pi\hbar/t$ 가 $\lvert V_{fi}\rvert^2g$ 가 변하는 에너지 범위보다 훨씬 좁아야 한다. (2) 나중 상태가 띄엄띄엄(간격 $\delta$) 있다면 봉우리 폭이 간격보다 넓어야, 곧 $t\ll2\pi\hbar/\delta$ 이어야 '연속'으로 볼 수 있다. 처음 상태가 비어 가는 효과까지 넣으면(위그너–바이스코프) 확률은 $e^{-Rt}$ 로 지수 붕괴하고, 처음 상태의 에너지는 폭 $\hbar R$ 의 로런츠 모양으로 퍼진다. ⑦의 자발 방출이 바로 이 그림이다.

#### 광이온화와 광전 효과 맛보기

수소 1s 원자에 $\hbar\omega>13.6\ \mathrm{eV}$ 의 빛을 쪼이면 전자는 운동 에너지 $\hbar\omega-13.6\ \mathrm{eV}$ 의 자유 상태로 간다. 자유 전자 상태(상자 부피 $\mathcal V$, 스핀 제외)의 밀도는 $N(E)=\mathcal Vk^3/6\pi^2$ 을 미분해

$$
g(E)=\frac{\mathcal V\,m_e\sqrt{2m_eE}}{2\pi^2\hbar^3}\propto\sqrt E
$$

이다. 행렬 원소 $\langle\mathbf k\vert\hat{\mathbf r}\vert1s\rangle$ 까지 계산하면 문턱에서의 흡수 단면적이 약 $6\times10^{-18}\ \mathrm{cm^2}$ 이고 진동수가 높아지면 대략 $\omega^{-3}$ 으로 줄어든다(계산은 STEP 5 수준). 이 결과는 놀라운 점을 하나 알려 준다. 빛을 **고전적 파동**으로 두고 원자만 양자화해도 문턱 진동수, 세기에 비례하는 전자 수, 지연 없는 방출이라는 광전 효과의 특징이 모두 나온다. 광전 효과 자체는 광자의 '증명'이 아니며, 광자가 꼭 필요한 것은 자발 방출(⑥)이나 광자 하나씩의 상관 측정 같은 현상이다.

#### 예제 12 — 띄엄띄엄한 '연속' 상태로 새어 나가기

양자점 하나의 들뜬 준위가 근처 도선의 준위들(간격 $\delta=0.10\ \mu\mathrm{eV}$, 거의 고르게 분포)과 각각 $v=0.10\ \mu\mathrm{eV}$ 로 결합한다. (1) 황금률의 붕괴율과 수명 (2) 황금률이 맞으려면 관측 시간이 얼마보다 짧아야 하는가?

**풀이**
(1) $g=1/\delta$ 이므로 $\hbar R=2\pi v^2/\delta=2\pi(0.10)^2/0.10\ \mu\mathrm{eV}=0.63\ \mu\mathrm{eV}$, $1/R=\hbar/(0.63\ \mu\mathrm{eV})=1.05\ \mathrm{ns}$.
(2) $t\ll2\pi\hbar/\delta=41\ \mathrm{ns}$. 이보다 오래 보면 띄엄띄엄한 준위의 위상이 다시 맞아 확률이 돌아오는 '되살아남'이 생긴다. 붕괴 폭 $\hbar R=6.3\delta$ 가 간격보다 넓으므로 1 ns 안팎의 지수 붕괴는 잘 보인다.

**점검** $\hbar R/\delta=2\pi(v/\delta)^2$ 이므로 $v\ll\delta/\sqrt{2\pi}$ 이면 폭이 간격보다 좁아져 '연속'이 아니게 된다. 그때는 두세 준위 사이의 라비 진동처럼 행동한다.

#### ✔ 바로 확인

1. (O/X) 황금률의 전이율은 $\lvert V_{fi}\rvert^2$ 과 나중 상태의 밀도의 곱에 비례한다.
2. 3차원 자유 전자의 상태 밀도는 에너지의 몇 제곱에 비례하는가?
3. (O/X) 광전 효과의 문턱 진동수는 빛을 양자화해야만 설명된다.

<details>
<summary>정답</summary>

1. O
2. $E^{1/2}$
3. X — 원자만 양자화한 황금률 계산으로도 나온다.

</details>

### ⑩ 단열 근사와 기하학적 위상 (맛보기)

#### 단열 정리

이번에는 반대 극한이다. 해밀토니안이 매개변수 $\mathbf R(t)$(자기장의 방향, 우물의 너비, 분자의 핵 위치)를 통해 **아주 천천히** 바뀐다. 순간마다의 고유 상태 $\hat H(\mathbf R)\lvert n(\mathbf R)\rangle=E_n(\mathbf R)\lvert n(\mathbf R)\rangle$ 를 생각하면 **단열 정리**(adiabatic theorem)는 다음과 같다.

> 처음에 $n$ 번째 고유 상태에 있던 계는, 변화가 충분히 느리고 준위가 다른 준위와 겹치지 않으면, 내내 **순간의 $n$ 번째 고유 상태**에 머문다.

근거는 ③의 표에 이미 있다. 순간 고유 상태로 계수를 펼치면 다른 상태 $m$ 으로 가는 결합은 $\langle m\vert\dot n\rangle=\langle m\vert\partial_t\hat H\vert n\rangle/(E_n-E_m)$ 이고, 이 결합이 위상 $e^{i(E_m-E_n)t/\hbar}$ 와 함께 적분된다. 결합이 느리게 변하면 빠르게 도는 위상 때문에 적분이 상쇄된다. 조건은

$$
\hbar\,\big\lvert\langle m\vert\partial_t\hat H\vert n\rangle\big\rvert\ll(E_n-E_m)^2
$$

이다. 말로는 '해밀토니안이 바뀌는 시간이 $\hbar/(\text{준위 간격})$ 보다 훨씬 길다'이다. 예제 4 의 느린 펄스($\omega\tau\gg1$)가 이온을 들뜨게 하지 못한 것, 양자역학 7 의 스핀이 천천히 기우는 자기장을 따라가는 것이 이 정리의 예이다.

#### 돌아와도 남는 위상

고유 상태에 머문다 해도 위상은 쌓인다. 상태를 $\Psi(t)=e^{i\theta_n(t)}e^{i\gamma_n(t)}\lvert n(\mathbf R(t))\rangle$ 로 쓰고 슈뢰딩거 방정식에 넣어 $\langle n\vert$ 를 곱하면

$$
\begin{aligned}
\theta_n(t)&=-\frac1\hbar\int_0^tE_n(t')\,dt'\quad(\text{동역학적 위상})\\
\dot\gamma_n&=i\,\langle n\vert\nabla_{\mathbf R}n\rangle\cdot\dot{\mathbf R}
\end{aligned}
$$

이다. 둘째 위상은 $dt$ 가 지워져 **경로에만** 의존한다. 매개변수가 닫힌 고리 $C$ 를 한 바퀴 돌아 해밀토니안이 처음과 같아지면

$$
\gamma_n(C)=i\oint_C\langle n\vert\nabla_{\mathbf R}n\rangle\cdot d\mathbf R
$$

이 남는다. 이것이 **기하학적 위상**, 곧 **베리 위상**(Berry phase)이다. 고유 상태의 위상을 다르게 고르면($\lvert n\rangle\to e^{i\chi(\mathbf R)}\lvert n\rangle$) 적분은 $\oint\nabla\chi\cdot d\mathbf R=2\pi\times$정수만 바뀌므로, 닫힌 고리의 베리 위상은 $2\pi$ 의 정수배를 빼면 물리적으로 정해진 양이다.

#### 천천히 도는 자기장을 따라가는 스핀

크기 $B$ 인 자기장이 $z$ 축과 각 $\theta$ 를 유지하며 방위각 $\phi$ 를 천천히 한 바퀴 돈다. 양자역학 7 '임의 방향의 스핀 측정'에서 장 방향 $\hat{\mathbf n}(\theta,\phi)$ 으로 '위'인 스피너는

$$
\chi_+(\theta,\phi)=\begin{pmatrix}\cos(\theta/2)\\ e^{i\phi}\sin(\theta/2)\end{pmatrix}
$$

이다. $\theta$ 는 고정이므로 $\phi$ 미분만 필요하다. $\chi_+^\dagger\,\partial_\phi\chi_+=i\sin^2(\theta/2)$ 이므로

$$
\begin{aligned}
\gamma_+&=i\int_0^{2\pi}i\sin^2\frac\theta2\,d\phi=-2\pi\sin^2\frac\theta2\\
&=-\pi(1-\cos\theta)=-\frac12\,\Omega_\text{입체}
\end{aligned}
$$

이다. $\Omega_\text{입체}=2\pi(1-\cos\theta)$ 는 장의 방향이 단위 구 위에 그린 원뿔이 감싼 **입체각**이다(라비 진동수 $\Omega$ 와 다른 양). **스핀 1/2 의 베리 위상은 자기장 방향이 그린 고리의 입체각의 절반**이고(장 방향으로 '아래'인 상태는 $+\Omega_\text{입체}/2$), 장의 세기, 도는 빠르기, 고리의 모양에는 무관하다. 자기 양자수 $m$ 인 스핀이면 $-m\,\Omega_\text{입체}$ 이다(문제 17). 동역학적 위상은 도는 시간에 비례하므로, 두 위상은 한 바퀴 시간을 바꿔 가며 재어 구별한다.

<!-- 그림 요청: 베리 위상의 기하. 단위 구(반투명) 위에 z 축과 극각 θ = 60° 로 기운 자기장 방향 화살표 B̂, 그 끝이 그리는 위도선 원(굵은 선, 방위각 화살표 "φ: 0 → 2π, 천천히"). 원 위쪽 극관 부분을 연한 색으로 칠하고 "입체각 Ω_입체 = 2π(1 − cos θ) = π" 라벨. 구 옆에 스핀 화살표가 B̂ 를 따라가는 모습 세 개(φ = 0, 2π/3, 4π/3). 아래에 "γ₊ = −Ω_입체/2 = −π/2" 라고 적는다. -->

#### 예제 13 — 60° 원뿔을 도는 장 속의 전자 스핀

크기 $B=10\ \mathrm{mT}$ 인 자기장이 $z$ 축과 $60^\circ$ 를 이루며 $z$ 축 둘레를 한 바퀴 돈다. (1) 장 방향을 따라가는 스핀 상태의 베리 위상 (2) 단열 근사가 성립하려면 한 바퀴 시간 $T$ 가 얼마보다 훨씬 길어야 하는가?

**풀이**
(1) $\Omega_\text{입체}=2\pi(1-\cos60^\circ)=\pi$, $\gamma=-\pi/2$ (장 방향으로 '아래'인 상태는 $+\pi/2$, 두 상태의 상대 위상은 $\pi$).
(2) 준위 간격은 라모어 진동수 $\lvert\omega_0\rvert=\lvert\gamma_e\rvert B=1.76\times10^{11}\times0.010=1.76\times10^9\ \mathrm{s^{-1}}$ 이다. 장 방향이 도는 각속도 $2\pi/T$ 가 이보다 훨씬 작아야 하므로 $T\gg2\pi/(1.76\times10^9\ \mathrm{s^{-1}})=3.6\ \mathrm{ns}$. 1 μs 쯤이면 충분하다.

**의미** 두 상태의 중첩을 만들어 장을 돌리면, 상대 위상에 동역학적 몫(시간에 비례)과 기하학적 몫 $\pi$ 가 더해진다. 중성자 간섭계와 NMR 에서 이 기하학적 몫이 입체각에 따라 바뀌는 것이 실제로 측정되었다. 장을 갑자기 돌리면(갑작스러운 극한) 스핀은 따라가지 못하고 처음 방향에 남아 새 장 둘레를 세차한다(문제 16 의 갑작스러운 근사와 같은 생각).

#### ✔ 바로 확인

1. (O/X) 베리 위상은 자기장을 천천히 돌릴수록 커진다.
2. 장 방향이 $z$ 축과 $90^\circ$ 를 이루며 한 바퀴 돌 때, 따라가는 스핀 1/2 의 베리 위상은?
3. 빈칸: 단열 정리가 성립하려면 해밀토니안이 바뀌는 시간이 $\hbar/$(    ) 보다 훨씬 길어야 한다.

<details>
<summary>정답</summary>

1. X — 경로(입체각)에만 의존하고 빠르기에는 무관하다. 시간에 비례하는 것은 동역학적 위상이다.
2. $\Omega_\text{입체}=2\pi$ 이므로 $-\pi$
3. 준위 간격

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 공명에서 전이 확률은 $\Omega^2t^2/4$ 로 끝없이 커진다 | 1차 근사는 $P\ll1$ 일 때만 맞다 | 엄밀해는 라비 진동 $\sin^2(\Omega t/2)$ 이고 1 을 넘지 않는다 |
| 비결맞는 빛의 전이율이 일정한 것은 원자가 확률적으로 행동하기 때문이다 | 단색광에서는 확률이 $t^2$ 이나 진동으로 자란다 | 진동수 성분마다의 확률을 더하면 넓이가 $t$ 로만 늘어 율이 일정해진다 |
| 빛을 아주 세게 쪼이면 위 준위 원자를 더 많게 만들 수 있다 | $B_{ab}=B_{ba}$ 이다 | 비결맞는 빛으로는 같아지는 데까지만 간다. 밀도 반전에는 다른 준위가 필요하다(광학 6). 단, 결맞는 $\pi$ 펄스는 순간적으로 원자를 위로 옮긴다 |
| 자발 방출은 고전 전자기학의 쌍극자 복사로 설명된다 | 순수한 위 상태는 진동하는 쌍극자가 없다 | 크기는 진폭 $2\lvert\boldsymbol{\wp}\rvert$ 의 고전 복사와 맞지만, 붕괴를 시작시키는 것은 진공 요동('+1')이다 |
| 선택 규칙을 어기는 전이는 전혀 일어나지 않는다 | E1 근사에서 버린 항과 2차 과정이 남는다 | M1·E2 는 $(ka)^2$ 배쯤, 두 광자는 더 느리게 일어난다. 2s 의 수명 0.12 s |
| 자연 선폭과 $\mathrm{sinc}^2$ 폭은 같은 것이다 | 원인이 다르다 | $\mathrm{sinc}^2$ 폭은 측정(빛 쪼임) 시간, 로런츠 폭은 상태의 수명이 정한다 |
| 베리 위상은 오래 걸릴수록 커진다 | 시간에 비례하는 것은 동역학적 위상이다 | 베리 위상은 매개변수 공간의 경로(스핀이면 입체각의 절반)에만 의존한다 |
| 광전 효과는 광자가 있다는 결정적 증거이다 | 고전 빛 + 양자 원자로도 문턱과 즉시 방출이 나온다 | 광자가 꼭 필요한 현상은 자발 방출, 광자 하나씩의 반뭉침 같은 것이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 빛과 원자의 상호작용이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 양자 광학 | 빛의 양자화, 제인스–커밍스 모형(광자 하나와 원자의 라비 진동), 광자 통계 |
| 양자 전기역학 | 자발 방출의 완전한 계산, 램 이동, 전자의 이상 자기 모멘트 |
| 열린 양자계 | 밀도 행렬과 주 방정식, 광학 블로흐 방정식(라비 진동 + 감쇠) |
| 원자·분자 물리 | 다광자 이온화, 강한 장 물리, 원자 시계와 정밀 분광 |
| 응집 물질·위상 물리 | 베리 곡률, 양자 홀 효과의 위상 불변량, 단열 펌핑 |

### 맛보기 ① 공동 속 원자 — 자발 방출은 바꿀 수 있다

⑥에서 자발 방출률은 '빛의 방식이 얼마나 많은가'(상태 밀도)에 비례했다. 그렇다면 원자를 작은 거울 공동에 넣어 방식의 밀도를 바꾸면 자발 방출도 바뀌어야 한다. 실제로 공동이 원자 전이에 맞으면 방출이 빨라지고(퍼셀 효과), 어긋나면 느려진다. 공동이 아주 좋으면 원자가 낸 광자가 빠져나가기 전에 다시 흡수되어, 진공 속 광자 하나와 원자가 라비 진동을 한다(**진공 라비 진동**). 자발 방출이 원자 혼자의 성질이 아니라 원자와 진공의 공동 작품임을 보여 주는 실험이다.

### 맛보기 ② 광학 블로흐 방정식

②의 라비 진동과 ⑦의 자발 방출을 한꺼번에 다루려면 순수한 상태 대신 밀도 행렬을 쓴다. 그 운동 방정식(광학 블로흐 방정식)은 양자역학 7 의 스핀 세차 방정식에 감쇠 항을 붙인 꼴이고, 정상 상태에서 위 준위 확률이 $\tfrac12\,s/(1+s)$ ($s=2\Omega^2/A^2$, 공명) 로 포화되는 것, 선폭이 $A\sqrt{1+s}$ 로 넓어지는 것(세기 넓어짐)을 준다. 레이저 냉각과 원자 시계 설계의 기본 도구이다. 아주 센 장에서는 회전파 근사에서 버린 항이 공명 진동수를 높은 쪽으로 $\Omega^2/4\omega_0$ 정도 옮기는데(블로흐–지게르트 이동, 「스핀과 각운동량의 덧셈」 '자기 공명과 라비 진동'), 초전도 큐비트처럼 결합이 센 계에서 측정된다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 빛 | 고전 장 + 열평형 논증, 광자 맛보기 | 양자화된 장, 결맞는·압착 상태의 빛 |
| 전이 | 1차 섭동, 라비 공식, 황금률 | 다이슨 급수, 다광자 과정, 강한 장 |
| 감쇠 | 지수 붕괴, 로런츠 선 | 주 방정식, 비마르코프 동역학, 퍼셀 효과 |
| 위상 | 스핀의 베리 위상 | 베리 곡률, 천 수, 위상 물질 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 원자시계 — 라비 분광에서 램지 분광으로

- **원리** ④의 $\mathrm{sinc}^2$ 폭은 쪼임 시간에 반비례한다. 세슘 원자의 9.19 GHz 초미세 전이에 마이크로파 $\pi/2$ 펄스를 두 번, 긴 시간 간격을 두고 쪼이면(램지 방법) 간격에 반비례하는 좁은 무늬를 얻는다.
- **어디에 쓰이나** 초(s)의 정의, 위성 항법(GPS), 통신망의 시각 동기. 광학 전이를 쓰는 광 시계는 $10^{-18}$ 수준의 정확도에 이르렀다.

### 사례 2. 레이저 냉각과 원자 덫

- **원리** 원자가 광자를 흡수할 때 받는 운동량은 한 방향이고, 자발 방출로 내는 광자는 무작위 방향이다. 수명이 수십 ns 인 전이는 초당 $10^7$ 번 이 과정을 되풀이해 원자를 세게 민다. 원자 쪽으로 오는 빛을 공명보다 조금 낮게($\Delta<0$) 맞추면 마주 오는 원자만 도플러 효과로 공명해 느려진다.
- **어디에 쓰이나** μK 까지 식힌 원자로 원자시계, 원자 간섭계 중력계, 보스–아인슈타인 응축 실험을 한다.

### 사례 3. 형광 표지와 FRET

- **원리** 형광 분자의 들뜬 상태 수명(수 ns)과 방출 스펙트럼은 쌍극자 전이의 세기로 정해진다. 가까이 있는 두 분자 사이에서는 쌍극자–쌍극자 결합으로 에너지가 빛 없이 옮겨 가며, 그 비율이 거리의 6제곱에 반비례한다(황금률로 유도된다).
- **어디에 쓰이나** 단백질 접힘·결합을 nm 단위로 재는 '분자 자', 형광 수명 영상 현미경.

### 사례 4. 큐비트 조작과 기하학적 게이트

- **원리** 이온 덫·초전도·중성 원자 큐비트는 모두 2준위계이고, $\pi$·$\pi/2$ 펄스(②)가 기본 논리 게이트이다. 경로에만 의존하는 베리 위상(⑩)을 쓰면 펄스 세기의 오차에 덜 민감한 게이트를 만들 수 있다.
- **어디에 쓰이나** 양자 컴퓨터, 양자 센서(NV 중심 자기장 센서).

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 원자·광 물리 연구원 | 레이저 냉각, 원자시계, 정밀 분광 | 물리학과 |
| 양자 컴퓨팅 엔지니어 | 큐비트 펄스 설계와 오류 보정 | 물리학과, 전자공학과 |
| 레이저·광학 엔지니어 | 레이저 광원·광증폭기 개발 | 광공학과, 물리학과 |
| 생물물리·영상 연구원 | 형광 현미경, FRET, 단분자 측정 | 물리학과, 생명과학과 |
| 천체 분광학자 | 별·성간 기체의 선 세기와 선폭으로 온도·밀도 추정 | 천문학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 회전파 근사·섭동 이론·엄밀한 수치해 비교

**목표** 두 준위의 계수 방정식을 회전파 근사 없이 수치로 풀어, 라비 공식과 1차 섭동 결과가 언제 맞고 언제 어긋나는지 확인한다. 회전파 근사 자체가 깨지는 센 구동(블로흐–지게르트 이동)은 「스핀과 각운동량의 덧셈」 탐구 활동 A 에서 다뤘으므로, 여기서는 수치해를 기준으로 **1차 섭동 이론이 깨지는 지점**에 초점을 둔다.

**준비물** python(numpy, scipy)

**과정**
1. 단위를 $\omega_0=1$ 로 두고, 회전파 근사 없는 식 $\dot c_a=-i\Omega\cos(\omega t)e^{-i\omega_0t}c_b$, $\dot c_b=-i\Omega\cos(\omega t)e^{i\omega_0t}c_a$ 를 `scipy.integrate.solve_ivp` 로 푼다(실수부·허수부를 나눠 4개의 실수 변수로).
2. $\Omega=0.02$, $\omega=1$ (공명)로 $t=0\sim3\pi/\Omega$ 동안 $\lvert c_b\rvert^2$ 을 그리고, 라비 공식 $\sin^2(\Omega t/2)$ 와 섭동 결과 $\Omega^2t^2/4$ 를 겹친다.
3. $\Delta=\omega-\omega_0=0.05$, $0.1$ 로 바꾸어 되풀이한다.
4. $\Omega=0.002$, $0.005$, $0.02$ 에서 공명으로 풀어, 섭동 결과가 수치해보다 10 % 커지는 시각 $t_{10}$ 과 그때의 $\lvert c_b\rvert^2$ 을 구한다. $\Omega$ 가 작을수록 $\Omega t_{10}$ 이 예제 5 의 1.06 에 다가감을 확인한다($\Omega=0.02$ 에서는 $2\omega_0$ 잔물결 때문에 0.98 쯤으로 조금 일찍 넘는다).

**결과 기록**

| $\Omega$ | $\Delta$ | 수치해 최댓값 | 라비 공식 최댓값 | 섭동 결과 10 % 오차 시각 | 비고 |
|---|---|---|---|---|---|
| 0.02 | 0 | | 1 | | |
| 0.02 | 0.05 | | | | |
| 0.002 | 0 | | 1 | | |
| 0.005 | 0 | | 1 | | |

<!-- 그림 요청: 활동 A 의 예상 결과(Ω = 0.02, Δ = 0). 가로축 Ωt (0 ~ 3π), 세로축 |c_b|² (0 ~ 1.2). 라비 공식 sin²(Ωt/2) (실선), 수치해(점, 실선과 겹치되 2ω₀ 진동수의 아주 작은 잔물결), 섭동 결과 (Ωt)²/4 (점선, Ωt = 2 에서 1 에 닿고 그 뒤 위로 벗어남). Ωt = 1.06 에 세로 보조선 "10 % 오차". -->

**생각해 보기**
1. 2에서 수치해에 보이는 작은 잔물결의 진동수는 얼마이고, 회전파 근사에서 버린 어떤 항에서 오는가?
2. 4에서 $\Omega t_{10}$ 이 거의 일정한 까닭을 전개 $\sin^2(x/2)\approx x^2/4-x^4/48$ 로 설명해 보자. 어긋난 경우($\Delta=0.05$)에는 왜 오래 지나도 10 % 오차에 이르지 않는가?

### 활동 B. (계산 실습) 띄엄띄엄한 연속 상태와 황금률 — 지수 붕괴와 되살아남

**목표** 한 상태가 고른 간격의 많은 상태와 결합한 행렬을 대각화하여, 황금률의 지수 붕괴, 로런츠 선 모양, 유한한 간격 때문에 생기는 되살아남을 본다.

**준비물** python(numpy)

**과정**
1. $\hbar=1$ 로 두고 크기 $N+1$ ($N=2001$) 의 해밀토니안을 만든다. 0번 상태의 에너지는 0, 나머지는 $E_k=k\delta$ ($k=-1000\ldots1000$, $\delta=0.01$, 띠 전체 너비 $N\delta=20$), 0번과 각 $k$ 상태 사이의 결합은 $v$ 이다. 이 단위에서 황금률의 붕괴율은 $\Gamma=2\pi v^2g=2\pi v^2/\delta$ ($g=1/\delta$) 이다.
2. `np.linalg.eigh` 로 대각화하고, 0번 상태에서 출발한 생존 확률 $P_0(t)=\big\lvert\sum_j\lvert\langle j\vert0\rangle\rvert^2e^{-i\varepsilon_jt}\big\rvert^2$ 을 $t=0\sim1.5\times2\pi/\delta$ 에서 그린다(시간 간격은 0.05 이하).
3. $v=0.01$, $0.02$, $0.03$, $0.05$ 에서 $\ln P_0$ 를 $t$ 에 대해 직선 맞춤하여 기울기의 부호를 바꾼 값을 붕괴율로 삼고 $2\pi v^2/\delta$ 와 비교한다. **맞춤 구간은 $0.5/\Gamma\le t\le3/\Gamma$** 로 잡는다. 이보다 이른 때($t\lesssim1/(\text{띠 반너비})$ 의 처음 몇 단위 시간)는 확률이 $1-v^2Nt^2$ 꼴로 줄어드는 제곱 구간과 띠 끝이 만드는 잔물결이 섞여 기울기가 흔들리고, 되살아남($t\approx2\pi/\delta$)이 시작되기 훨씬 전이어야 하기 때문이다. 이 구간에서 수치 붕괴율은 황금률 값과 2 % 안쪽($v=0.05$ 에서는 약 5 %)으로 맞는다. 띠를 좁게($N=401$) 잡으면 붕괴 폭이 띠 너비에 견줄 만해져 5~10 % 이상 어긋난다.
4. 고유값 $\varepsilon_j$ 에 대해 무게 $\lvert\langle j\vert0\rangle\rvert^2$ 의 막대그래프를 그리고, 폭 $2\pi v^2/\delta$ 의 로런츠 함수와 겹친다.

**결과 기록**

| $v$ | 수치 붕괴율 | $2\pi v^2/\delta$ | 되살아나는 시각 | $2\pi/\delta$ |
|---|---|---|---|---|
| 0.01 | | 0.0628 | | 628 |
| 0.02 | | 0.251 | | 628 |
| 0.03 | | 0.565 | | 628 |
| 0.05 | | 1.571 | | 628 |

**생각해 보기**
1. 되살아남이 $t=2\pi/\delta$ 에서 일어나는 까닭을 고른 간격의 위상으로 설명해 보자. 진짜 연속 상태에서는 왜 없는가?
2. $v=0.05$ 에서 붕괴 폭 $\Gamma$ 가 에너지 띠 전체 너비($N\delta=20$)에 비해 무시할 만한지 따져 보자. $N=401$ (띠 너비 4)로 줄여 같은 계산을 하면 붕괴율이 어떻게 달라지는가? 띠 끝 효과가 언제 나타날지 예상해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 크기가 일정한 실수 결합 $V$ 를 $t=0$ 에 켠 2준위계($H'_{ab}=H'_{ba}=V$, 대각 원소 0)에서 (1) 1차 섭동 이론의 $P_{a\to b}(t)$ 를 구하고 (2) 양자역학 3 의 정적 결합 공식 $P=\dfrac{A^2}{\delta^2+A^2}\sin^2\dfrac{\sqrt{\delta^2+A^2}\,t}{\hbar}$ 에서 어떤 극한과 같은지 밝히시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $P=\dfrac{4V^2}{\hbar^2\omega_0^2}\sin^2\dfrac{\omega_0t}{2}$ (2) $A=V$, $\delta=\hbar\omega_0/2$ 로 두고 $V\ll\delta$ 인 극한

(1) ③의 식 $c_b^{(1)}=-\dfrac{V}{\hbar\omega_0}(e^{i\omega_0t}-1)$ 의 크기 제곱. (2) $\sqrt{\delta^2+A^2}\approx\delta$ 이면 $\dfrac{V^2}{\delta^2}\sin^2\dfrac{\delta t}{\hbar}=\dfrac{4V^2}{\hbar^2\omega_0^2}\sin^2\dfrac{\omega_0t}{2}$. 확률은 쌓이지 않고 작게 출렁인다.

</details>

**2.** 라비 진동수와 어긋남이 모두 $2\pi\times2.0\ \mathrm{MHz}$ 이다. $W/2\pi$, 위 준위 확률의 최댓값, 처음 최댓값에 이르는 시각을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $2.83\ \mathrm{MHz}$, 0.50, 177 ns

$W=\sqrt2\,\Omega$. 최댓값 $\Omega^2/W^2=1/2$. $t=\pi/W=1/(2\times2.83\ \mathrm{MHz})=177\ \mathrm{ns}$.

</details>

**3.** 어떤 전이의 쌍극자 행렬 원소가 다른 전이의 2 배이고 전이 진동수는 절반이다. 자발 방출률과 수명은 각각 몇 배인가? 흡수의 $B$ 계수는?

<details>
<summary>정답 및 해설</summary>

**정답** $A$ 는 1/2 배, 수명 2 배, $B$ 는 4 배

$A\propto\omega_0^3\lvert\boldsymbol{\wp}\rvert^2=(1/8)(4)=1/2$. $B\propto\lvert\boldsymbol{\wp}\rvert^2$ 이고 진동수에 무관하다.

</details>

**4.** 수소에서 다음 전이 가운데 전기 쌍극자 허용인 것을 모두 고르고, 금지된 것은 그 까닭을 쓰시오. (가) 3d → 1s (나) 3d → 2p (다) 4f → 2s (라) 4s → 3p (마) 2p → 2s (같은 $n$)

<details>
<summary>정답 및 해설</summary>

**정답** (나), (라), (마)

(가) $\Delta l=-2$ (다) $\Delta l=-3$ 으로 금지. (마)는 규칙상 허용이지만 2s 와 2p 의 에너지 차가 램 이동 정도로 아주 작아 비율은 무시할 만하다(예제 11).

</details>

**5.** 수소 3p 의 수명은 5.27 ns 이다. (1) 이 상태에서 나오는 선의 자연 선폭(Hz)을 구하시오(아래 준위의 폭은 무시). (2) 선 중심에서 60 MHz 떨어진 곳의 세기는 중심의 몇 배인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 30.2 MHz (2) 0.060

(1) $\Delta\nu=1/2\pi\tau=30.2\ \mathrm{MHz}$. (2) 로런츠 함수에서 $\dfrac{1}{1+(2\times60/30.2)^2}=0.060$. 가우스 모양이면 거의 0 일 거리에서도 6 % 가 남는다(긴 꼬리).

</details>

### 응용

**6.** 예제 4 의 가우스 펄스에서 (1) $P_{0\to1}$ 이 최대인 $\omega\tau$ 를 유도하고, (2) $\omega\tau=2$ 일 때 값이 최댓값의 몇 배인지 구하시오. (3) 펄스 대신 같은 $\mathcal E_0$ 의 계단 모양 전기장을 갑자기 켜고 그대로 두면, 오랜 시간 뒤 $P_{0\to1}$ 의 시간 평균은 얼마인가? (양자역학 4 '균일한 전기장 속의 진동자' 참고)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\omega\tau=\sqrt2$ (2) 0.74 배 (3) $\overline{P}=\dfrac{e^2\mathcal E_0^2}{m\hbar\omega^3}$ 정도(1차)

(1) $x^2e^{-x^2/2}$ 를 미분: $2x-x^3=0$. (2) $\dfrac{4e^{-2}}{2e^{-1}}=2e^{-1}=0.74$. (3) 1차 섭동: $c_1=-\dfrac{V_{10}}{\hbar\omega}(e^{i\omega t}-1)$, $V_{10}=-e\mathcal E_0x_0/\sqrt2$. $\lvert c_1\rvert^2=\dfrac{4V_{10}^2}{\hbar^2\omega^2}\sin^2\dfrac{\omega t}{2}$ 의 평균은 $\dfrac{2V_{10}^2}{\hbar^2\omega^2}=\dfrac{e^2\mathcal E_0^2x_0^2}{\hbar^2\omega^2}=\dfrac{e^2\mathcal E_0^2}{m\hbar\omega^3}$. 이것은 '옮겨진 바닥 상태'의 기준에서 본 결맞는 상태가 원래 바닥 상태 기준으로 출렁이는 것이다(양자역학 4).

</details>

**7.** 수소의 라이먼 α 전이에서 열복사 속 유도 방출률이 자발 방출률과 같아지는 온도를 구하시오. 태양 표면(약 5800 K)에서 그 비는 얼마인가?

<details>
<summary>정답 및 해설</summary>

**정답** $1.7\times10^5\ \mathrm{K}$, 약 $1\times10^{-9}$

$\bar n=1$ 이면 $e^{\hbar\omega_0/k_\mathrm{B}T}=2$, $T=\hbar\omega_0/(k_\mathrm{B}\ln2)=10.2\times1.602\times10^{-19}/(1.381\times10^{-23}\times0.693)=1.7\times10^5\ \mathrm{K}$. 5800 K 에서 $\bar n=e^{-20.4}=1.4\times10^{-9}$. 광학 전이에서는 별 표면에서도 자발 방출이 지배한다.

</details>

**8.** 공명에서 세기가 시간에 따라 변하는 펄스 $\Omega(t)$ (실수)를 쪼인다. (1) 회전파 근사의 식이 $c_b(t)=-i\sin[\theta(t)/2]$, $\theta(t)=\int_{-\infty}^t\Omega\,dt'$ 로 풀림을 보이시오. (2) $\Omega(t)=\Omega_0e^{-t^2/T^2}$, $T=10\ \mathrm{ns}$ 인 펄스가 $\pi$ 펄스가 되는 $\Omega_0$ 를 구하시오. (3) 이 펄스를 1차 섭동 이론으로 계산하면 확률이 얼마로 나오는가?

<details>
<summary>정답 및 해설</summary>

**정답** (2) $1.77\times10^8\ \mathrm{s^{-1}}$ (3) $\pi^2/4=2.47$ (엉터리)

(1) $\Delta=0$ 이면 $\dot c_a=-\tfrac i2\Omega c_b$, $\dot c_b=-\tfrac i2\Omega c_a$. $c_a=\cos(\theta/2)$, $c_b=-i\sin(\theta/2)$ 를 넣으면 $\dot\theta=\Omega$ 로 만족한다. 확률은 펄스 모양과 상관없이 **펄스 넓이** $\theta$ 만으로 정해진다. (2) $\sqrt\pi\,\Omega_0T=\pi$ 에서 $\Omega_0=\sqrt\pi/T=1.77\times10^8\ \mathrm{s^{-1}}$. (3) 1차: $\lvert c_b\rvert^2=\theta^2/4=\pi^2/4$. 확률이 1 을 넘으므로 이 세기에서는 섭동 이론을 쓸 수 없다.

</details>

**9.** 부피 $1.0\ \mathrm{cm^3}$ 상자 속 자유 전자(스핀 제외)의 상태 밀도를 운동 에너지 1.0 eV 에서 구하시오($\mathrm{eV^{-1}}$ 단위). 이 값이 광이온화의 황금률에서 '연속 상태'로 다룰 근거가 되는 까닭을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $3.4\times10^{21}\ \mathrm{eV^{-1}}$

$g=\mathcal Vm_e\sqrt{2m_eE}/2\pi^2\hbar^3=2.1\times10^{40}\ \mathrm{J^{-1}}=3.4\times10^{21}\ \mathrm{eV^{-1}}$. 준위 간격이 $3\times10^{-22}\ \mathrm{eV}$ 로, 되살아남 시간 $2\pi\hbar/\delta$ 가 수 초 이상이 되어 실험의 어떤 시간보다 길고, 봉우리 폭($\sim\hbar/t$)에 엄청난 수의 상태가 든다. 상자 부피는 결과에서 지워진다(행렬 원소의 정규화 인자 $1/\mathcal V$ 와 상쇄).

</details>

### 융합·서술형

**10.** "원자만 양자화하고 빛을 고전적인 장으로 둔 이론으로는 어두운 곳에서 들뜬 원자가 빛을 내는 것을 설명할 수 없다." 이 주장을 (1) 계수의 운동 방정식 (2) 쌍극자 기댓값 (3) 방출률 $A(\bar n+1)$ 의 세 관점에서 논하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** (1) $\boldsymbol{\mathcal E}=0$ 이면 $\hat H'=0$ 이고 $\dot c_n=0$ 이므로 $\lvert b\rangle$ 은 영원히 남는다. (2) 순수한 $\lvert b\rangle$ 의 쌍극자 기댓값은 반전성 때문에 0 이어서 고전적으로 복사할 원천도 없다. 중첩 상태가 되면 진폭 $2\lvert c_ac_b\rvert\lvert\boldsymbol{\wp}\rvert$ 로 진동하고 그 고전 복사는 크기가 맞지만, 처음의 중첩을 만들 무언가가 필요하다. (3) 빛을 양자화하면 방출 행렬 원소에 $\sqrt{n+1}$ 이 들어가 $n=0$ 에서도 비율 $A$ 가 남는다. 이것이 진공 요동의 효과이고, 아인슈타인의 열평형 논증은 바로 이 '+1' 이 있어야 플랑크 분포와 맞는다는 것을 보였다.

**채점 포인트** ① 장이 없으면 계수가 변하지 않음 ② 정상 상태의 쌍극자 기댓값 0 과 중첩의 진동 ③ $\sqrt{n+1}$ 과 진공 요동 ④ 아인슈타인 논증과의 연결

</details>

**11.** 전자기학 9 의 고전 전자 진동자는 에너지 감쇠율 $\Gamma_\mathrm{cl}=e^2\omega_0^2/6\pi\varepsilon_0m_ec^3$ 을 가진다. (1) $A=3(g_a/g_b)f_{ab}\Gamma_\mathrm{cl}$ 을 ⑥의 진동자 세기 정의와 $A$ 의 식에서 보이시오($g_a\sum_b=g_b\sum_a$ 를 쓴다). (2) 수소 라이먼 α 에서 $\Gamma_\mathrm{cl}$ 을 계산하고 $f=0.416$, $g_a=1$, $g_b=3$ 으로 $A$ 를 구해 예제 9 와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (2) $\Gamma_\mathrm{cl}=1.51\times10^9\ \mathrm{s^{-1}}$, $A=0.416\Gamma_\mathrm{cl}=6.27\times10^8\ \mathrm{s^{-1}}$ (예제 9 와 같다)

(1) 위 상태 하나에서 $A=\dfrac{\omega_0^3e^2}{3\pi\varepsilon_0\hbar c^3}\sum_a\lvert\mathbf r_{ab}\rvert^2$. 모든 상태 쌍의 합에서 $g_b\sum_a\lvert\mathbf r\rvert^2=g_a\sum_b\lvert\mathbf r\rvert^2=g_a\dfrac{3\hbar}{2m_e\omega_0}f_{ab}$. 넣으면 $A=\dfrac{g_a}{g_b}f_{ab}\dfrac{e^2\omega_0^2}{2\pi\varepsilon_0m_ec^3}=3\dfrac{g_a}{g_b}f_{ab}\Gamma_\mathrm{cl}$. (2) $\omega_0=1.550\times10^{16}\ \mathrm{s^{-1}}$ 를 넣는다. 양자 원자의 방출은 고전 진동자보다 약하다 — 흡수 세기를 이웃 전이들이 나누어 가지기 때문이다(모든 전이의 $f$ 의 합은 1, 토머스–라이헤–쿤 합 규칙).

**채점 포인트** ① 축퇴 합의 바꿈 ② 인수 3 과 $g$ 비 ③ 수치 대입과 예제 9 와의 일치 ④ $f<1$ 의 해석

</details>

**12.** 두 준위만 가진 원자 기체에 아무리 센 비결맞는 빛을 쪼여도 빛을 증폭할 수 없는 까닭을 $B_{ab}=B_{ba}$ 로 설명하고, 유도 방출이 '빛을 키운다'는 말이 무엇을 뜻하는지(광자의 방식) 쓰시오. 레이저가 셋째 준위를 쓰는 까닭을 한 문장으로 덧붙이시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 지나가는 빛의 알짜 변화율은 $(N_b-N_a)B\rho$ 에 비례한다. 빛이 세지면 위로 가는 흐름과 아래로 오는 흐름이 함께 커져 $N_b\to N_a$ 로 다가갈 뿐 $N_b>N_a$ 가 되지 않으므로 알짜 흡수가 0 에 가까워질 뿐(포화) 증폭이 되지 않는다. 유도 방출로 생긴 광자는 들어온 광자와 같은 진동수·방향·편광·위상의 방식에 더해지므로, $N_b>N_a$ 이면 같은 빛이 결맞게 커진다. 레이저는 다른 준위를 거쳐 위 준위를 채우고 아래 준위를 비워 밀도 반전을 만든다(비율 방정식은 광학 6).

**채점 포인트** ① 알짜율 $(N_b-N_a)B\rho$ ② 포화와 반전 불가 ③ 같은 방식의 광자 ④ 셋째 준위의 역할

</details>

### 실력 다지기

**13.** 수소의 3s 와 3d 는 모두 2p 로만 떨어진다. 지름 적분은 $\int R_{21}R_{30}r^3dr=0.938\,a_0$, $\int R_{21}R_{32}r^3dr=4.748\,a_0$ 이다. 각 인자는 위 상태 하나에서 아래 준위의 모든 $m$ 으로의 합을 취하면 s → p 가 1, d → p 가 2/5 이다. 두 상태의 자발 방출률과 수명을 구하고, 발머 α 선을 이루는 세 전이(3s → 2p, 3p → 2s, 3d → 2p) 가운데 어느 상태의 수명이 가장 긴지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 3s: $6.3\times10^6\ \mathrm{s^{-1}}$, 158 ns. 3d: $6.5\times10^7\ \mathrm{s^{-1}}$, 15.5 ns. 3s 가 가장 길다(3p 5.27 ns).

$\hbar\omega_0=1.89\ \mathrm{eV}$ ($\omega_0=2.87\times10^{15}\ \mathrm{s^{-1}}$). 3s: $\sum\lvert\boldsymbol{\wp}\rvert^2=0.938^2e^2a_0^2=0.880\,e^2a_0^2$. 3d: $\tfrac25\times4.748^2=9.02\,e^2a_0^2$. $A=\omega_0^3\sum\lvert\boldsymbol{\wp}\rvert^2/(3\pi\varepsilon_0\hbar c^3)$ 에 넣는다. 3s 는 아래로 갈 길이 하나뿐이고 지름 적분도 작아 오래 산다.

<!-- 그림 요청: 문제 13 의 해설용(정답 안). 예제 10 의 붕괴 도식(수소 n = 1~3, 열 s·p·d)과 같은 틀에 모든 값을 채운 완성판: 2p → 1s "6.27×10⁸ s⁻¹", 3p → 1s "1.67×10⁸ s⁻¹", 3p → 2s "2.25×10⁷ s⁻¹", 3s → 2p "6.3×10⁶ s⁻¹", 3d → 2p "6.5×10⁷ s⁻¹", 수명 2p 1.60 ns, 3p 5.27 ns, 3s 158 ns, 3d 15.5 ns, 2s 약 0.12 s. 발머 α 를 이루는 세 화살표(3s → 2p, 3p → 2s, 3d → 2p)는 같은 색으로 묶는다. -->

</details>

**14.** 어떤 원자의 라비 진동을 측정했더니(모의 자료) 위 준위 확률이 0 과 0.64 사이를 주기 50 ns 로 오갔다. (1) $W$, $\Omega$, $\lvert\Delta\rvert$ 를 각각 $2\pi\times$MHz 로 구하시오. (2) 이 자료만으로 $\Delta$ 의 부호를 알 수 있는가? 알아내려면 어떻게 하면 되는가?

<!-- 그림 요청: 문제 14 의 모의 자료. 가로축 시간 0 ~ 150 ns, 세로축 위 준위 확률 0 ~ 1. 0.64 sin²(πt/50 ns) 를 따르는 점 30 개(작은 흩어짐 ±0.03)와 매끈한 맞춤 곡선. 봉우리(25, 75, 125 ns) 위치에 눈금. 정답 값(Ω, Δ)은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $W/2\pi=20\ \mathrm{MHz}$, $\Omega/2\pi=16\ \mathrm{MHz}$, $\lvert\Delta\rvert/2\pi=12\ \mathrm{MHz}$ (2) 알 수 없다

(1) 확률의 주기는 $2\pi/W=50\ \mathrm{ns}$ ($\sin^2$ 의 주기). $\Omega^2/W^2=0.64$ 에서 $\Omega=0.8W$, $\lvert\Delta\rvert=0.6W$. (2) 라비 공식은 $\Delta^2$ 만 포함한다. 레이저 진동수를 조금 올려 보아 진폭이 커지면(공명에 다가가면) $\Delta<0$ 이었다.

</details>

**15.** 루비듐 원자 빔(속력 약 300 m/s)이 지름 1.0 mm 의 약한 공명 레이저 빔을 수직으로 지난다. (1) 통과 시간 넓어짐(반치 전폭)을 구하고 (2) 자연 선폭(수명 약 26 ns)과 비교하시오. (3) 어느 쪽이 관측 선폭을 정하는가?

<!-- 그림 요청: 문제 15 의 장치 개략도. 왼쪽 오븐에서 오른쪽으로 나가는 원자 빔(점들의 흐름, 화살표 "v ≈ 300 m/s"), 가운데에서 위아래로 지나는 레이저 빔(붉은 띠, 지름 "d = 1.0 mm"), 교차 영역 옆에 형광 검출기(렌즈와 광검출기). 통과 시간·선폭 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.27 MHz (2) 자연 선폭 6.1 MHz (3) 자연 선폭

(1) 통과 시간 $t=3.3\ \mathrm{\mu s}$, 디딤 예제 1 의 $0.886/t=0.27\ \mathrm{MHz}$. (2) $1/2\pi\tau=6.1\ \mathrm{MHz}$. (3) 원자가 빔 안에 있는 동안 수명의 100 배 이상을 지내므로 $\mathrm{sinc}^2$ 폭은 묻힌다. 반대로 수명이 긴 시계 전이(초미세 전이 등)에서는 통과 시간이 선폭을 정해, 원자시계는 쪼임 시간을 늘리려 애쓴다.

</details>

**16. [갑작스러운 변화 근사]** 삼중 수소 원자($^3\mathrm{H}$, 전자는 1s)의 핵이 베타 붕괴로 $^3\mathrm{He}^+$ 가 된다. 붕괴는 전자의 궤도 운동보다 훨씬 빨라서 전자의 파동 함수는 그 순간 그대로이다. 새 핵($Z=2$) 둘레의 (1) 1s (2) 2s 에서 전자를 발견할 확률을 구하시오. ($\psi_{1s}^{(Z)}=\sqrt{Z^3/\pi a_0^3}\,e^{-Zr/a_0}$, $\psi_{2s}^{(Z)}=\sqrt{Z^3/8\pi a_0^3}\,(1-Zr/2a_0)e^{-Zr/2a_0}$)

<!-- 그림 요청: 문제 16 의 상황. 가로축 r/a₀ (0 ~ 6), 세로축 지름 확률 밀도 r²|ψ|² (임의 단위). 붕괴 직전 전자의 분포 Z = 1 의 1s: 4r²e^{−2r} (실선, 봉우리 r = 1)와, 비교용으로 Z = 2 의 1s 분포 32r²e^{−4r} (점선, 봉우리 r = 0.5)만 그린다. 위쪽에 "³H → ³He⁺ + e⁻ + ν̄" 와 "핵 전하 Z: 1 → 2 (순간)" 이름표. 겹침 확률 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $512/729=0.702$ (2) $1/4$

(1) $\langle1s^{(2)}\vert1s^{(1)}\rangle=\dfrac{\sqrt8}{\pi a_0^3}\displaystyle\int e^{-3r/a_0}4\pi r^2dr=\dfrac{\sqrt8\cdot4\cdot2}{27}=\left(\dfrac{2\sqrt2}{3}\right)^3$, 제곱 $512/729$. (2) $Z=2$ 의 2s 는 $\tfrac{1}{\sqrt\pi a_0^{3/2}}(1-r/a_0)e^{-r/a_0}$ 이고 겹침 적분 $\dfrac{4}{a_0^3}\displaystyle\int(1-r/a_0)e^{-2r/a_0}r^2dr=4\left(\dfrac14-\dfrac38\right)=-\dfrac12$, 제곱 $1/4$. 나머지 약 5 % 는 더 높은 상태와 이온화로 간다. 갑작스러운 근사는 ③의 표에서 '아주 빠름' 극한의 정확한 판이다(상태가 변할 틈이 없다).

**채점 포인트** ① 파동 함수가 그대로라는 가정 ② 겹침 적분 계산 ③ 확률의 합이 1 보다 작음의 해석

</details>

### 도전

**17. [스핀 1 의 베리 위상과 간섭]** (1) 장 방향 $\hat{\mathbf n}(\theta,\phi)$ 으로 $m=+1$ 인 스핀 1 상태 $\big(\cos^2\tfrac\theta2,\ \sqrt2e^{i\phi}\sin\tfrac\theta2\cos\tfrac\theta2,\ e^{2i\phi}\sin^2\tfrac\theta2\big)$ 의 베리 위상이 $-\Omega_\text{입체}$ 임을 보이시오. (2) 스핀 1/2 원자 빔을 둘로 나누어 한쪽은 $\theta=60^\circ$, 다른 쪽은 $\theta=120^\circ$ 의 원뿔을 따라 장을 단열적으로 돌린 뒤 합친다. 두 경로의 장 세기와 시간이 같다면 기하학적 위상차는 얼마인가? 이 간섭 실험이 동역학적 위상과 기하학적 위상을 구별하는 원리를 설명하시오.

<!-- 그림 요청: 문제 17 (2) 의 간섭 실험 개념도. 왼쪽 빔 가르개에서 원자 빔이 위·아래 두 경로로 나뉘고 오른쪽에서 다시 합쳐져 검출기로. 위 경로 옆에 작은 단위 구와 θ = 60° 원뿔(자기장 방향이 도는 위도선), 아래 경로 옆에 θ = 120° 원뿔을 그린다. 두 경로에 "같은 |B|, 같은 시간" 이름표. 위상차 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\chi^\dagger\partial_\phi\chi=i\big(2\sin^2\tfrac\theta2\cos^2\tfrac\theta2+2\sin^4\tfrac\theta2\big)=2i\sin^2\tfrac\theta2$, $\gamma=i\cdot2\pi\cdot2i\sin^2\tfrac\theta2=-2\pi(1-\cos\theta)=-\Omega_\text{입체}$ (2) $\pi$

(2) $\Omega_\text{입체}$ 는 $\pi$ 와 $3\pi$ 이므로 $\gamma=-\pi/2$ 와 $-3\pi/2$, 차이 $\pi$. 장 세기와 시간이 같아 동역학적 위상 $-E t/\hbar$ 는 두 경로에서 같으므로 간섭 무늬에는 기하학적 위상차만 남아 밝은 무늬가 어두운 무늬로 바뀐다. 한 바퀴 시간을 바꾸어 무늬가 그대로이면 그 위상이 기하학적이라는 확인이 된다.

**채점 포인트** ① 스피너 미분과 확률 가중 합 ② 입체각 계산 ③ 동역학적 위상의 상쇄 조건 ④ 시간 의존성으로 구별하는 실험 논리

</details>

**18. [오류 찾기와 실험 설계]** 학생이 "루비듐 원자에 공명 레이저를 $t=\pi/\Omega$ 동안 쪼이면 1차 섭동 이론으로 $P=\Omega^2t^2/4=\pi^2/4$ 이므로 원자가 확실히 들뜬다"고 썼다. (1) 무엇이 틀렸는지 쓰고 바른 결과를 쓰시오. (2) 수명 약 26 ns 인 이 전이에서 깨끗한 $\pi$ 펄스(펄스 길이가 수명의 1/20 이하)를 만들려면 레이저 세기가 얼마 이상이어야 하는가? 예제 2 의 값($10\ \mathrm{mW/cm^2}$ 에서 $\Omega=6.60\times10^7\ \mathrm{s^{-1}}$)을 쓰시오. (3) 이 세기에서 회전파 근사는 여전히 좋은가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 섭동 이론의 적용 범위 밖, 바른 값 $P=1$ (2) 약 $13\ \mathrm{W/cm^2}$ (3) 좋다

(1) $P\ll1$ 의 조건을 어겼고 확률이 1 을 넘는 값이 나왔다. 라비 공식 $\sin^2(\pi/2)=1$ 이 바른 결과이다(우연히 결론은 맞지만 수치는 틀렸다). (2) $t_\pi=\pi/\Omega\le26.2/20\ \mathrm{ns}=1.31\ \mathrm{ns}$ → $\Omega\ge2.40\times10^9\ \mathrm{s^{-1}}$. $I\propto\Omega^2$ 이므로 $I\ge10\ \mathrm{mW/cm^2}\times(2.40\times10^9/6.60\times10^7)^2=13\ \mathrm{W/cm^2}$. (3) $\omega_0=2.42\times10^{15}\ \mathrm{s^{-1}}$ 에 비해 $\Omega/\omega_0\sim10^{-6}$ 이므로 블로흐–지게르트 이동 $\Omega^2/4\omega_0\approx600\ \mathrm{s^{-1}}$ 은 무시할 만하다.

**채점 포인트** ① 섭동 이론의 조건 위반 지적 ② 라비 공식으로 바른 값 ③ $\Omega\propto\sqrt I$ 를 써서 세기 계산 ④ 회전파 근사의 정량 점검

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 시간에 따라 변하는 섭동이 있으면 $\Psi=\sum c_n\psi_ne^{-iE_nt/\hbar}$ 의 계수가 $i\hbar\dot c_m=\sum_nH'_{mn}e^{i\omega_{mn}t}c_n$ 을 따른다(근사 없음). 전이를 만드는 것은 비대각 행렬 원소이다.
- 사인꼴 구동의 2준위계는 회전파 근사에서 정확히 풀려 라비 공식 $P=\dfrac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\dfrac{Wt}{2}$ 가 된다. 스핀 자기 공명(양자역학 7)과 수학이 같다.
- 1차 섭동 이론의 전이 진폭은 섭동의 전이 진동수 성분 $-(i/\hbar)\tilde H'_{ba}(\omega_0)$ 이다. 느린 섭동은 단열 극한, 빠른 섭동은 갑작스러운 극한을 준다.
- 사인꼴 섭동의 확률은 $\Omega^2\sin^2[(\omega_0-\omega)t/2]/(\omega_0-\omega)^2$: 공명 폭 $\sim2\pi/t$ (에너지–시간), $P\ll1$ (공명에서 $\Omega t\lesssim1$) 일 때만 맞는다.
- 비결맞는 빛에서는 확률을 더해 전이율이 일정해진다: $R=B\rho(\omega_0)$, $B=\pi\lvert\boldsymbol{\wp}\rvert^2/3\varepsilon_0\hbar^2$ (방향·편광 평균 1/3, $\rho(\omega)$ 기준). 흡수와 유도 방출의 계수는 같다.
- 열평형 논증에서 $A/B=\hbar\omega_0^3/\pi^2c^3$, $A=\omega_0^3\lvert\boldsymbol{\wp}\rvert^2/3\pi\varepsilon_0\hbar c^3$. 유도/자발 = $\bar n$, 방출 $\propto\bar n+1$ ('+1' 은 진공 요동).
- 수소 2p → 1s: $A=6.27\times10^8\ \mathrm{s^{-1}}$, $\tau=1.60\ \mathrm{ns}$, 자연 선폭 100 MHz. 선 모양은 반치 전폭 $1/\tau$ 의 로런츠 함수이다.
- E1 선택 규칙: 반전성 바뀜, $\Delta l=\pm1$, $\Delta m=0,\pm1$, $\Delta S=0$. 2s 는 E1 으로 갈 곳이 없어 두 광자로 약 0.12 s 만에 붕괴하는 준안정 상태이다.
- 페르미 황금률 $R=(2\pi/\hbar)\lvert V_{fi}\rvert^2g(E_f)$ 는 연속 상태로의 전이율이며, 처음 상태는 지수 붕괴한다.
- 단열 변화에서 계는 순간 고유 상태를 따라가며 기하학적 위상을 얻는다. 스핀 1/2 은 입체각의 절반 $\mp\Omega_\text{입체}/2$.

| 주요 식 | 쓰임 |
|---|---|
| $c_b^{(1)}=-\dfrac{i}{\hbar}\displaystyle\int_0^tH'_{ba}e^{i\omega_0t'}dt'$ | 1차 전이 진폭 |
| $\Omega=\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert \mathcal E_0/\hbar$, $W=\sqrt{\Omega^2+\Delta^2}$ | 라비 진동 |
| $P\approx\Omega^2\dfrac{\sin^2[(\omega_0-\omega)t/2]}{(\omega_0-\omega)^2}$ | 약한 사인꼴 섭동 |
| $B_{ab}=B_{ba}=\dfrac{\pi\lvert\boldsymbol{\wp}\rvert^2}{3\varepsilon_0\hbar^2}$ ($\rho(\omega)$ 기준; $\rho(\nu)$ 기준은 $1/2\pi$ 배) | 흡수·유도 방출 |
| $A=\dfrac{\omega_0^3\lvert\boldsymbol{\wp}\rvert^2}{3\pi\varepsilon_0\hbar c^3}$, $\tau=1/\sum A_i$ | 자발 방출, 수명 |
| $\mathcal{L}(\omega)=\dfrac{\Gamma/2\pi}{(\omega-\omega_0)^2+\Gamma^2/4}$, $\Gamma=1/\tau$ | 자연 선 모양 |
| $R=\dfrac{2\pi}{\hbar}\lvert V_{fi}\rvert^2g(E_f)$ | 페르미 황금률 |
| $\gamma_n=i\oint\langle n\vert\nabla_{\mathbf R}n\rangle\cdot d\mathbf R$ | 베리 위상 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 시간 의존 섭동 이론 | 시간에 따라 변하는 작은 섭동에 의한 계수의 변화를 차수별로 구하는 방법 |
| 라비 진동(Rabi oscillation) | 진동하는 장 속 2준위계가 두 상태 사이를 주기적으로 오가는 것 |
| 라비 진동수 $\Omega$ | 공명에서 그 진동의 각진동수, $\lvert\boldsymbol{\wp}\cdot\hat{\boldsymbol\varepsilon}\rvert \mathcal E_0/\hbar$ |
| 어긋남(detuning) $\Delta$ | 구동 진동수와 전이 진동수의 차 $\omega-\omega_0$ |
| 회전파 근사 | $\omega_0+\omega$ 로 빨리 도는 항을 버리는 근사 |
| $\pi$ 펄스 | 펄스 넓이 $\int\Omega dt=\pi$ 인 펄스, 아래 상태를 위 상태로 완전히 옮긴다 |
| 전기 쌍극자 근사 | 원자 위에서 빛의 전기장이 균일하다고 보고 $-q\mathbf r\cdot\boldsymbol{\mathcal E}$ 만 남기는 근사 |
| 쌍극자 행렬 원소 $\boldsymbol{\wp}$ | $q\langle b\vert\hat{\mathbf r}\vert a\rangle$, 전이 쌍극자 모멘트 |
| 유도 방출 | 빛이 위 상태 원자를 아래로 내리며 같은 방식의 광자를 더하는 과정 |
| 자발 방출 | 빛이 없어도 일어나는 방출, 진공 요동의 효과 |
| 아인슈타인 계수 $A$, $B$ | 자발 방출률과, 흡수·유도 방출률을 스펙트럼 에너지 밀도로 나눈 값 |
| 자연 선폭 | 들뜬 상태의 유한한 수명이 만드는 로런츠 선의 폭 $1/2\pi\tau$ |
| 진동자 세기 | 양자 전이가 고전 전자 진동자 몇 개 분의 세기로 빛과 결합하는지 나타내는 수 |
| 준안정 상태 | 쌍극자 전이가 금지되어 수명이 아주 긴 들뜬 상태(수소 2s) |
| 페르미 황금률 | 연속 상태로의 전이율 $(2\pi/\hbar)\lvert V_{fi}\rvert^2g(E_f)$ |
| 단열 정리 | 충분히 느린 변화에서 계가 순간 고유 상태를 따라간다는 정리 |
| 베리 위상 | 매개변수가 닫힌 고리를 돌 때 경로에만 의존해 남는 기하학적 위상 |

### 다음 단원으로

이 단원은 처음 상태와 나중 상태가 모두 **에너지 고유 상태**인 전이를 다뤘고, 나중 상태가 연속일 때 페르미 황금률을 얻었다. 다음 단원 「산란 이론과 양자역학의 기초 문제」에서는 그 연속 상태 자체가 주인공이 된다. 들어오는 평면파가 퍼텐셜에 부딪혀 나가는 구면파의 세기를 산란 진폭과 미분 단면적으로 나타내고, 황금률을 평면파 상태 사이에 쓰면 그대로 **보른 근사**가 된다는 것을 보게 된다. 이어서 두 입자의 얽힘과 측정의 문제로, 양자역학의 기초를 다시 묻는다.
