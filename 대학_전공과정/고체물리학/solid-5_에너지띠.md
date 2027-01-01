# 고체물리학 5. 에너지띠 — 주기 퍼텐셜이 전자를 띠로 묶고, 채움이 금속과 절연체를 가른다
<!-- prev: solid-4, qmech-8, pchem-9 -->
<!-- next: solid-6 -->

> [!NOTE]
> **이 단원의 범위**
> - 주기 퍼텐셜과 블로흐 정리, 결정 운동량 $\hbar\mathbf{k}$, 주기 경계 조건과 띠 하나의 상태 수
> - 빈 격자 띠와 중심 방정식, 거의 자유로운 전자 모형: 두 파동 근사로 얻는 띠틈 $2\lvert U_\mathbf{G}\rvert$, 정상파와 브래그 반사
> - 꽉 묶음 근사: 1차원 사슬, 정사각 격자(페르미 면과 판 호브 특이점), 입방 격자의 띠 너비, 그래핀의 두 띠
> - 띠 채움과 금속·절연체·반도체·반금속, 모트 절연체(띠 이론의 한계), 페르미 면(하비슨 작도, 구리의 목)
> - 준고전 동역학: 군속도, 유효 질량 텐서, 꽉 찬 띠와 양공, 블로흐 진동, 자기장 속 궤도와 사이클로트론 질량
> - 띠 구조의 측정: 사이클로트론 공명, 드하스–판알펜 효과, 각분해 광전자 분광(개관)

**학습 목표**

1. 블로흐 정리와 주기 경계 조건으로 결정 운동량 $\hbar\mathbf{k}$ 의 뜻($\mathbf{k}$ 와 $\mathbf{k}+\mathbf{G}$ 의 동등성)과 띠 하나에 들어가는 전자 수 $2N$ 을 설명할 수 있다.
2. 중심 방정식을 세우고 두 파동 근사로 영역 경계의 띠틈 $2\lvert U_\mathbf{G}\rvert$ 와 틈 근처의 분산·유효 질량을 유도하며, 두 정상파의 전하 분포로 띠틈을 해석할 수 있다.
3. 꽉 묶음 근사로 1차원 사슬·정사각 격자·입방 격자의 $\varepsilon(\mathbf{k})$ 와 띠 너비를 구하고, 휘켈 이론의 $\alpha + 2\beta\cos ka$ 와 같은 식임을 보일 수 있다.
4. 단위 세포당 전자 수와 띠의 겹침으로 금속·절연체·반도체·반금속을 판정하고, 2차원 자유 전자 원으로 페르미 면을 작도할 수 있다.
5. $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$ 와 $\hbar\,d\mathbf{k}/dt = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 로 띠 속 전자의 운동을 기술하고, 양공의 전하·질량·속도를 차근차근 끌어내 양의 홀 계수를 설명할 수 있다.
6. 블로흐 진동의 주기 $h/eEa$ 를 구하고 보통 금속에서 보이지 않는 까닭을 산란 시간과 비교해 설명할 수 있다.
7. 사이클로트론 질량 $m_c = (\hbar^2/2\pi)\,\partial A/\partial\varepsilon$ 을 유도하고, 사이클로트론 공명·드하스–판알펜 진동·광전자 분광 자료에서 유효 질량과 페르미 면 단면적을 읽어 낼 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 양자역학의 블로흐 정리와 디랙 빗, 축퇴 섭동론, 물리화학의 휘켈 사슬, 역격자와 브릴루앙 영역, 자유 전자 모형의 한계 |
| STEP 2. 기초 다지기 | 주기 함수의 푸리에 급수, 2×2 에르미트 행렬의 고유값, 최근접 이웃 격자 합, 등에너지선과 기울기 |
| STEP 3. 핵심 개념 | 블로흐 정리 → 빈 격자와 중심 방정식 → 두 파동 근사의 띠틈 → 정상파와 브래그 반사 → 꽉 묶음 사슬 → 2·3차원 꽉 묶음과 그래핀 → 띠 채움 → 페르미 면 → 군속도와 유효 질량 → 양공 → 블로흐 진동 → 자기장 속 궤도와 사이클로트론 공명 → 드하스–판알펜과 광전자 분광 |
| STEP 4. 오개념 바로잡기 | "결정 운동량은 전자의 운동량이다", "양공은 양전하를 띤 입자가 실제로 있는 것이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 베리 곡률과 이상 속도, 제너 터널링과 에사키–추 음미분 저항 |
| STEP 6. 생활·산업·진로 | 변형 실리콘 트랜지스터, 광전자 분광으로 찾는 신물질, 초격자 테라헤르츠 소자, 광격자 원자로 재는 미세 구조 상수 |

---

## 🗺️ 단원 들어가기

앞 단원 「금속의 자유 전자 모형」은 이온을 지우고 전자 기체만 남겨 금속의 많은 성질을 맞혔다. 그러나 세 가지 질문이 남았다. 첫째, 상온의 구리에서 전자는 원자 수십 개를, 액체 헬륨 온도의 순수한 구리에서는 원자 수만 개를 지나도록 부딪히지 않는다. 이온이 빽빽하게 늘어선 결정 속에서 어떻게 그럴 수 있는가? 둘째, 베릴륨과 센 자기장 속의 알루미늄은 홀 계수가 **양수**이다. 전류를 나르는 것이 음전하 전자뿐인데 어떻게 양의 운반자처럼 보이는가? 셋째, 다이아몬드와 구리는 둘 다 원자가 전자를 내놓은 결정인데, 하나는 $10^{20}$ 배 넘게 전기를 못 통한다. 자유 전자 모형은 절연체의 존재 자체를 설명하지 못한다. 세 질문의 답은 하나이다. 결정 속 전자는 **주기 퍼텐셜** 속을 움직이고, 그 고유 상태는 흩어지지 않는 블로흐 파동이며, 에너지는 허용된 **띠**와 금지된 **띠틈**으로 나뉜다. 띠가 어떻게 채워지는지가 금속과 절연체를 가르고, 띠의 휘어진 모양이 전자에게 음수일 수도 있는 **유효 질량**을 준다. 꽉 찬 띠에서 전자 하나가 빠진 자리는 양의 전하와 양의 질량을 가진 **양공**처럼 움직인다. 이 단원은 띠를 두 극한에서 만든다. 퍼텐셜이 약하면 자유 전자의 포물선이 영역 경계에서 갈라지고(거의 자유로운 전자), 원자 오비탈이 단단히 묶여 있으면 고립 준위가 이웃과의 터널링으로 넓어진다(꽉 묶음). 실제 고체는 그 사이 어딘가에 있지만, 두 극한이 주는 그림은 놀랄 만큼 쓸모가 많다. 이어서 띠 속 전자가 전기장·자기장에서 어떻게 움직이는지(준고전 동역학) 보고, 그 운동을 이용해 띠 구조와 페르미 면을 **실험으로 재는** 방법으로 마무리한다.

```mermaid
flowchart LR
    A["주기 퍼텐셜<br/>블로흐 정리"] --> B["빈 격자 띠<br/>접힌 포물선"]
    B --> C["거의 자유로운 전자<br/>띠틈 2|U_G|"]
    A --> D["꽉 묶음<br/>ε₀ − 2t cos ka"]
    C --> E["띠 채움<br/>금속·절연체·반금속"]
    D --> E
    E --> F["페르미 면<br/>하비슨 작도"]
    C --> G["준고전 동역학<br/>군속도·유효 질량"]
    D --> G
    G --> H["양공<br/>양의 홀 계수"]
    G --> I["블로흐 진동"]
    G --> J["자기장 속 궤도<br/>사이클로트론 질량"]
    F --> K["측정<br/>dHvA·ARPES"]
    J --> K
    E --> L["다음 단원<br/>반도체"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「현대 물리」 ⑨ '고체의 에너지띠와 반도체' | 원자 $N$ 개가 모이면 준위가 띠로 넓어지고 띠틈이 남는다, 도체·반도체·절연체의 띠 그림 | 띠가 **왜** 생기는지를 주기 퍼텐셜에서 유도하고, 띠의 모양 $\varepsilon(\mathbf{k})$ 로 속도·유효 질량까지 계산 |
| 양자역학 「동일 입자」 ⑨ '주기 퍼텐셜과 블로흐 정리', ⑩ '디랙 빗 모형' | 병진 연산자로 증명한 블로흐 정리, 주기 경계 조건과 띠 하나의 $2N$ 자리, 디랙 빗의 띠 조건 $\cos qa = \cos ka + \beta\sin ka/ka$ | 블로흐 파수 $q$ 를 $\mathbf{k}$ 로 쓰고 3차원으로, 디랙 빗이라는 특수한 퍼텐셜 대신 **임의의** 약한 퍼텐셜(중심 방정식)과 강한 퍼텐셜(꽉 묶음)의 두 극한 |
| 양자역학 「시간 무관 섭동 이론」 ⑤ '축퇴 섭동 이론' | 축퇴 부분 공간에서 섭동 행렬을 대각화한다, 2×2 준위 반발 | 영역 경계에서 축퇴한 두 평면파를 2×2 행렬로 섞어 띠틈 $2\lvert U_\mathbf{G}\rvert$ 를 얻는다 |
| 물리화학 「다전자 원자와 화학 결합」 ⑫ '휘켈 근사', 무기화학 「고체의 구조와 에너지」 ⑧ '띠 이론' | 고리 $N$ 개의 휘켈 준위 $\alpha + 2\beta\cos(2\pi j/N)$, 사슬이 길어지면 폭 $4\lvert\beta\rvert$ 의 띠 | 같은 식을 꽉 묶음 $\varepsilon_0 - 2t\cos ka$ 로 다시 얻고, 2·3차원 격자·페르미 면·유효 질량으로 확장 |
| 고체물리학 「결정 구조와 역격자」 ⑤~⑦ | 역격자 $\mathbf{G}$, 브릴루앙 영역, 라우에 조건 $2\mathbf{k}\cdot\mathbf{G} = G^2$ | 영역 경계 = 전자파가 브래그 반사되는 면 = 띠틈이 열리는 곳 |
| 고체물리학 「격자 진동과 포논」 ②·③ | 포논에서 $q$ 와 $q + G$ 는 같은 운동, 영역 경계의 정상파와 군속도 0 | 전자에게도 같은 일이 일어난다. 단 전자는 페르미온이라 띠를 **채우는** 방식이 물성을 정한다 |
| 고체물리학 「금속의 자유 전자 모형」 | 페르미 구, $\sigma = ne^2\tau/m$, 홀 계수 $-1/ne$, 평균 자유 거리, 모형의 한계(양의 홀 계수, 절연체) | 블로흐 상태는 흩어지지 않는다, $m \to m^*$, 양공으로 본 양의 홀 계수, 띠 채움으로 본 절연체 |

### 준비 운동 (사전 진단)

**Q1.** 1차원 격자(격자 상수 $a$)에서 파수 $k = 1.3\times(2\pi/a)$ 와 같은 상태를 첫째 브릴루앙 영역 $-\pi/a < k \le \pi/a$ 안에서 고르시오.

**Q2.** 2×2 행렬 $\begin{pmatrix}E_0 & \Delta\\ \Delta & E_0\end{pmatrix}$ ($\Delta$ 는 실수)의 고유값과, 두 고유값의 차를 쓰시오.

**Q3.** 물리화학의 휘켈 근사에서 고리 모양 탄소 6개(벤젠)의 π 준위는 $\alpha + 2\beta\cos(2\pi j/6)$ 이다. $\beta < 0$ 일 때 가장 낮은 준위와 가장 높은 준위의 차를 $\lvert\beta\rvert$ 로 쓰시오.

**Q4.** 자유 전자 모형에서 홀 계수는 $R_\mathrm{H} = -1/ne$ 이다. 이 식대로라면 홀 계수의 부호는 어떤 금속에서든 무엇이어야 하는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $k = 0.3\times(2\pi/a) = 0.6\pi/a$. 역격자 벡터 $2\pi/a$ 하나를 빼면 영역 안에 들어온다. $e^{ikna}$ 는 $k$ 에 $2\pi/a$ 를 더해도 모든 격자점에서 같은 값이기 때문이다.

**Q2.** $E_0 \pm \Delta$, 차는 $2\lvert\Delta\rvert$. 같은 에너지의 두 상태가 $\Delta$ 로 섞이면 $2\lvert\Delta\rvert$ 만큼 벌어진다. ③에서 이것이 띠틈이 된다.

**Q3.** $j = 0$ 이 $\alpha + 2\beta$ (가장 낮음), $j = 3$ 이 $\alpha - 2\beta$ (가장 높음)이므로 차는 $4\lvert\beta\rvert$. 고리를 아무리 키워도 준위는 이 폭 안에 머문다 — 띠 너비이다.

**Q4.** 언제나 음수. 실측에서 양수가 나오는 금속(베릴륨, 센 자기장의 알루미늄)이 있다는 것이 자유 전자 모형의 한계였고, ⑩에서 답한다.

</details>

---

## STEP 2. 🧱 기초 다지기

이 단원의 기호를 먼저 정한다.

| 기호 | 뜻 | 덧붙임 |
|---|---|---|
| $\varepsilon_n(\mathbf{k})$ | 한 전자의 띠 에너지 | $n$ 은 띠 번호, 혼동이 없으면 생략 |
| $U(\mathbf{r})$, $U_\mathbf{G}$ | 결정 속 전자가 느끼는 퍼텐셜 에너지와 그 푸리에 성분 | $U(\mathbf{r})$ 는 양자역학 「동일 입자」의 $V(x)$ 와 같은 것 |
| $\varepsilon^0_\mathbf{k}$ | 자유 전자 에너지 | $\varepsilon^0_\mathbf{k} = \hbar^2k^2/2m_e$ |
| $t$ | 꽉 묶음의 **건너뛰기 적분**(hopping integral) | 시간도 $t$ 이지만, 두 뜻이 한 식에 함께 나오는 곳(블로흐 진동)에서는 띠 너비 $W = 4t$ 로 바꿔 써서 겹치지 않게 한다 |

전기장은 굵은 $\mathbf{E}$, 띠틈은 $E_g$ 이다. 수치 계산에는 $\hbar^2/2m_e = 0.03810\ \mathrm{eV\cdot nm^2}$, $\hbar = 6.582\times10^{-16}\ \mathrm{eV\cdot s}$ 를 자주 쓴다.

### 디딤돌 1. 주기 함수의 푸리에 급수 — 역격자 위의 전개

수학 도구 「푸리에 해석」의 푸리에 급수와 「결정 구조와 역격자」 디딤돌 2를 그대로 쓴다. 격자 주기를 가진 함수는 역격자 벡터 $\mathbf{G}$ 의 평면파로만 전개된다.

$$
\begin{aligned}
U(\mathbf{r}) &= \sum_\mathbf{G} U_\mathbf{G}\,e^{i\mathbf{G}\cdot\mathbf{r}},\\
U_\mathbf{G} &= \frac{1}{V_c}\int_\text{세포} U(\mathbf{r})\,e^{-i\mathbf{G}\cdot\mathbf{r}}\,dV
\end{aligned}
$$

$U$ 가 실수이면 $U_{-\mathbf{G}} = U_\mathbf{G}^*$ 이고, 결정에 반전 대칭이 있으면 $U_\mathbf{G}$ 는 실수이다. 평균값 $U_0$ 은 에너지의 기준을 옮길 뿐이므로 보통 0으로 놓는다.

#### 디딤 예제 1 — 코사인 제곱 퍼텐셜

1차원 퍼텐셜 $U(x) = -U_1\cos^2(\pi x/a)$ ($U_1 > 0$, 이온이 $x = 0, \pm a, \dots$ 에 있다)의 푸리에 성분을 구하시오.

**풀이** $\cos^2\theta = \tfrac12 + \tfrac14(e^{2i\theta} + e^{-2i\theta})$ 이고 $G = 2\pi/a$ 이므로 $U(x) = -\tfrac{U_1}{2} - \tfrac{U_1}{4}(e^{iGx} + e^{-iGx})$. 따라서 $U_0 = -U_1/2$, $U_{\pm G} = -U_1/4$, 나머지는 0이다. 이온 자리에서 끌어당기는 퍼텐셜은 $U_G < 0$ 이 된다. 이 부호가 ④에서 어느 정상파가 아래로 가는지를 정한다.

### 디딤돌 2. 2×2 에르미트 행렬의 고유값

에르미트 행렬 $\begin{pmatrix}a & c\\ c^* & b\end{pmatrix}$ 의 고유값은 특성 방정식 $(a - \lambda)(b - \lambda) - \lvert c\rvert^2 = 0$ 에서

$$
\lambda_\pm = \frac{a + b}{2} \pm \sqrt{\left(\frac{a - b}{2}\right)^2 + \lvert c\rvert^2}
$$

이다. $\lvert a - b\rvert \gg \lvert c\rvert$ 이면 $\lambda_+ \approx a + \lvert c\rvert^2/(a - b)$ (비축퇴 2차 섭동), $a = b$ 이면 $\lambda_\pm = a \pm \lvert c\rvert$ (축퇴 섭동, 간격 $2\lvert c\rvert$)이다. 양자역학 「시간 무관 섭동 이론」 디딤돌 2와 같은 식이다.

#### 디딤 예제 2 — 섞임이 만드는 반발

$a = 2.00\ \mathrm{eV}$, $b = 2.10\ \mathrm{eV}$, $\lvert c\rvert = 0.30\ \mathrm{eV}$ 일 때 두 고유값을 구하시오.

**풀이** 평균 2.05 eV, $\sqrt{0.05^2 + 0.30^2} = 0.304\ \mathrm{eV}$ 이므로 $\lambda_\pm = 2.354,\ 1.746\ \mathrm{eV}$. 처음 간격 0.10 eV 가 0.61 eV 로 벌어졌다. 섞임이 간격보다 크면 간격은 거의 $2\lvert c\rvert$ 로 정해진다.

### 디딤돌 3. 최근접 이웃 격자 합

꽉 묶음 근사에서는 최근접 이웃 벡터 $\boldsymbol{\delta}$ 에 대한 합 $\gamma(\mathbf{k}) = \sum_{\boldsymbol\delta} e^{i\mathbf{k}\cdot\boldsymbol{\delta}}$ 이 늘 나온다. $\boldsymbol\delta$ 와 $-\boldsymbol\delta$ 가 짝으로 있으면 $e^{i\theta} + e^{-i\theta} = 2\cos\theta$ 로 묶여 실수가 된다.

| 격자 (이웃 수 $z$) | 최근접 이웃 $\boldsymbol\delta$ | $\gamma(\mathbf{k})$ |
|---|---|---|
| 1차원 사슬 (2) | $\pm a$ | $2\cos ka$ |
| 정사각 (4) | $(\pm a, 0), (0, \pm a)$ | $2(\cos k_xa + \cos k_ya)$ |
| 단순 입방 (6) | $\pm a\hat{\mathbf{x}}, \pm a\hat{\mathbf{y}}, \pm a\hat{\mathbf{z}}$ | $2(\cos k_xa + \cos k_ya + \cos k_za)$ |
| 체심 입방 (8) | $\tfrac a2(\pm1, \pm1, \pm1)$ | $8\cos\tfrac{k_xa}{2}\cos\tfrac{k_ya}{2}\cos\tfrac{k_za}{2}$ |
| 면심 입방 (12) | $\tfrac a2(\pm1, \pm1, 0)$ 등 | $4\big(\cos\tfrac{k_xa}{2}\cos\tfrac{k_ya}{2} + \cos\tfrac{k_ya}{2}\cos\tfrac{k_za}{2} + \cos\tfrac{k_za}{2}\cos\tfrac{k_xa}{2}\big)$ |

(입방 격자의 $a$ 는 관용 단위 세포의 모서리이다.) $\mathbf{k} = 0$ 에서는 모든 항이 1이 되어 $\gamma(0) = z$ 이다.

#### 디딤 예제 3 — 체심 입방의 곱 꼴

**풀이** 체심 입방의 합이 곱 꼴이 되는 것은 이웃 $(s_1, s_2, s_3)a/2$ ($s_i = \pm1$)의 세 부호를 서로 독립으로 고를 수 있어 $\sum e^{i(s_1k_x + s_2k_y + s_3k_z)a/2} = \prod_j 2\cos(k_ja/2)$ 로 갈라지기 때문이다.

### 디딤돌 4. 등에너지선과 기울기, 넓이의 미분

$\mathbf{k}$ 공간에서 $\varepsilon(\mathbf{k}) = $ 일정인 곡선(3차원에서는 곡면)을 **등에너지선**이라 한다. 수학 도구 「다변수 미분」에서 본 대로 기울기 $\nabla_\mathbf{k}\varepsilon$ 는 등에너지선에 **수직**이고 에너지가 커지는 쪽을 향한다. ⑨에서 이것이 전자의 속도 방향이 된다. 2차원에서 등에너지선 $\varepsilon$ 이 둘러싼 넓이를 $A(\varepsilon)$ 라 하자. 에너지를 $d\varepsilon$ 만큼 올리면 곡선은 각 점에서 수직으로 $d\varepsilon/\lvert\nabla_\mathbf{k}\varepsilon\rvert$ 만큼 밀려나므로

$$
\frac{dA}{d\varepsilon} = \oint \frac{dk}{\lvert\nabla_\mathbf{k}\varepsilon\rvert}
$$

($dk$ 는 곡선을 따른 길이 요소)이다. ⑫의 사이클로트론 질량이 바로 이 적분이다.

#### 디딤 예제 4 — 자유 전자의 원

$\varepsilon = \hbar^2k^2/2m_e$ 에서 $dA/d\varepsilon$ 을 두 방법으로 구하시오.

**풀이** 직접: $A = \pi k^2 = 2\pi m_e\varepsilon/\hbar^2$ 이므로 $dA/d\varepsilon = 2\pi m_e/\hbar^2$. 적분: $\lvert\nabla\varepsilon\rvert = \hbar^2k/m_e$ 가 원 위에서 일정하므로 $\oint dk/\lvert\nabla\varepsilon\rvert = 2\pi k\cdot m_e/\hbar^2k = 2\pi m_e/\hbar^2$. 두 값이 같고, 에너지에 무관하다(2차원 자유 전자의 상태 밀도가 일정한 것과 같은 사실이다).

---

## STEP 3. 📘 핵심 개념

### ① 블로흐 정리와 결정 운동량

#### 블로흐 정리 — 되짚기와 3차원

양자역학 「동일 입자」 ⑨에서 병진 연산자 $\hat T_\mathbf{R}\psi(\mathbf{r}) = \psi(\mathbf{r} + \mathbf{R})$ 가 해밀토니안과 교환하고($U(\mathbf{r} + \mathbf{R}) = U(\mathbf{r})$), 유니터리이므로 고유값이 $e^{i\theta}$ 꼴이라는 데서 블로흐 정리를 증명하였다. 3차원에서는 서로 다른 $\mathbf{R}$ 의 병진이 서로 교환하고 $\hat T_{\mathbf{R}_1}\hat T_{\mathbf{R}_2} = \hat T_{\mathbf{R}_1 + \mathbf{R}_2}$ 이므로, 고유값이 $c(\mathbf{R}_1)c(\mathbf{R}_2) = c(\mathbf{R}_1 + \mathbf{R}_2)$ 를 만족해야 한다. 이 곱셈 규칙을 만족하는 크기 1의 함수는 $c(\mathbf{R}) = e^{i\mathbf{k}\cdot\mathbf{R}}$ 꼴뿐이다.

> [!IMPORTANT]
> **블로흐 정리** 주기 퍼텐셜 속 한 전자의 에너지 고유 상태는 띠 번호 $n$ 과 파수 벡터 $\mathbf{k}$ 로 이름 붙일 수 있고
> $$
> \begin{aligned}
> \psi_{n\mathbf{k}}(\mathbf{r}) &= e^{i\mathbf{k}\cdot\mathbf{r}}\,u_{n\mathbf{k}}(\mathbf{r}),\\
> u_{n\mathbf{k}}(\mathbf{r} + \mathbf{R}) &= u_{n\mathbf{k}}(\mathbf{r})
> \end{aligned}
> $$
> 이다. 같은 말로 $\psi_{n\mathbf{k}}(\mathbf{r} + \mathbf{R}) = e^{i\mathbf{k}\cdot\mathbf{R}}\psi_{n\mathbf{k}}(\mathbf{r})$.

양자역학 8에서는 이 파수를 $q$ 로 썼다. 이 단원부터는 고체물리학의 관례대로 $\mathbf{k}$ 로 쓴다. $\lvert\psi\rvert^2 = \lvert u\rvert^2$ 이 격자 주기 함수이므로 블로흐 상태는 **결정 전체에 고르게 퍼진 정상 상태**이다. 이것이 「금속의 자유 전자 모형」이 남긴 첫 질문의 답이다. 완전한 주기 격자 속에서 전자는 이온에 '부딪히지' 않는다. 이온의 퍼텐셜은 이미 $u_{n\mathbf{k}}$ 의 모양에 녹아 있다. 저항은 주기성을 깨는 것(포논, 불순물, 결함, 표면)이 블로흐 상태 사이를 옮겨 놓을 때만 생긴다.

<!-- fig:solid-5-bloch-function -->

#### 결정 운동량 — 운동량이 아니다

$\hbar\mathbf{k}$ 를 **결정 운동량**(crystal momentum)이라 한다. 운동량과 닮은 점과 다른 점을 분명히 하자.

| 성질 | 운동량 $\mathbf{p}$ (자유 전자) | 결정 운동량 $\hbar\mathbf{k}$ (블로흐 전자) |
|---|---|---|
| 상태와의 관계 | $\psi$ 는 $\hat{\mathbf{p}}$ 의 고유 상태, 고유값 $\hbar\mathbf{k}$ | $\psi_{n\mathbf{k}}$ 는 $\hat{\mathbf{p}}$ 의 고유 상태가 **아니다** ($u_{n\mathbf{k}}$ 가 상수가 아니므로) |
| 값의 유일성 | 하나로 정해진다 | $\mathbf{k}$ 와 $\mathbf{k} + \mathbf{G}$ 는 같은 상태를 나타낸다 |
| 보존 법칙의 근거 | 연속 병진 대칭 | 격자 병진 대칭(이산) — 그래서 $\hbar\mathbf{G}$ 만큼은 보존되지 않아도 된다 |
| 바깥 힘에 대한 반응 | $d\mathbf{p}/dt = \mathbf{F}_\text{전체}$ | $\hbar\,d\mathbf{k}/dt = \mathbf{F}_\text{바깥}$ (격자의 힘은 빠진다, ⑨) |

$\mathbf{k}$ 와 $\mathbf{k} + \mathbf{G}$ 가 같은 상태라는 것은 이렇게 본다. $\psi_{n\mathbf{k}} = e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}$ 를 $e^{i(\mathbf{k} + \mathbf{G})\cdot\mathbf{r}}\big[e^{-i\mathbf{G}\cdot\mathbf{r}}u_{n\mathbf{k}}\big]$ 로 다시 쓸 수 있고, 괄호 안도 격자 주기 함수이다. 따라서 같은 함수를 $\mathbf{k} + \mathbf{G}$ 의 블로흐 함수로도 볼 수 있다. 이름표가 하나로 정해지지 않으므로 보통 $\mathbf{k}$ 를 **첫째 브릴루앙 영역** 안에서 고르고, 대신 각 $\mathbf{k}$ 에 띠 번호 $n$ 을 붙인다. $\mathbf{k}$ 를 쓰는 방식에는 세 가지가 있다.

| 영역 보기 | 방법 | 쓰임 |
|---|---|---|
| 확장 영역(extended zone) | $n$ 번째 띠를 $n$ 번째 브릴루앙 영역에 그린다 | 자유 전자와 비교하기 쉽다(하비슨 작도, ⑧) |
| 환원 영역(reduced zone) | 모든 띠를 첫째 영역 안에 겹쳐 그린다 | 띠 구조 그림의 표준. 수직 광학 전이가 보인다 |
| 주기 영역(periodic zone) | 각 띠를 역격자 주기로 되풀이해 그린다 | 페르미 면의 연결(열린 궤도)과 준고전 운동(⑪)을 볼 때 |

결정 운동량의 보존은 **$\hbar\mathbf{G}$ 를 빼고** 성립한다. 전자가 포논을 흡수하면 $\mathbf{k}' = \mathbf{k} + \mathbf{q} + \mathbf{G}$ 이다. $\mathbf{G} \ne 0$ 인 과정이 「격자 진동과 포논」의 움클라프 과정이고, X선 회절의 라우에 조건 $\mathbf{k}' = \mathbf{k} + \mathbf{G}$ 도 같은 규칙이다(결정 전체가 $\hbar\mathbf{G}$ 를 받아 간다).

#### 주기 경계 조건과 띠 하나의 상태 수

모서리가 $N_1\mathbf{a}_1$, $N_2\mathbf{a}_2$, $N_3\mathbf{a}_3$ 인 결정(기본 단위 세포 $N = N_1N_2N_3$ 개)에 주기 경계 조건 $\psi(\mathbf{r} + N_i\mathbf{a}_i) = \psi(\mathbf{r})$ 을 걸면 $e^{iN_i\mathbf{k}\cdot\mathbf{a}_i} = 1$, 곧

$$
\mathbf{k} = \frac{m_1}{N_1}\mathbf{b}_1 + \frac{m_2}{N_2}\mathbf{b}_2 + \frac{m_3}{N_3}\mathbf{b}_3\quad(m_i\ \text{정수})
$$

이다. 허용되는 $\mathbf{k}$ 한 점이 차지하는 부피는 $(2\pi)^3/V$ ($V$ 는 결정의 부피)이고, 첫째 영역의 부피는 $(2\pi)^3/V_c$ 이므로 영역 안에는 정확히 $V/V_c = N$ 개의 $\mathbf{k}$ 가 있다. 스핀 두 방향을 넣으면

$$
\text{띠 하나의 전자 자리} = 2N
$$

(기본 단위 세포당 2개)이다. 이 '세포당 2개'가 ⑦의 띠 채움 규칙의 바탕이다.

#### 예제 1 — 나트륨의 $\mathbf{k}$ 점과 페르미 구

나트륨은 체심 입방(관용 격자 상수 $a = 0.429\ \mathrm{nm}$, 기본 단위 세포에 원자 1개, 원자당 전도 전자 1개)이다. (1) 한 변 1.00 mm 인 정육면체 결정에서 띠 하나의 $\mathbf{k}$ 점 수와 이웃 $\mathbf{k}$ 점 사이 간격을 구하시오. (2) 자유 전자 페르미 구의 반지름 $k_\mathrm{F}$ 와, 원점 $\Gamma$ 에서 가장 가까운 영역 경계면(N 점, 거리 $\sqrt2\pi/a$)까지의 거리를 비교하시오.

**풀이**
(1) 기본 단위 세포의 부피는 $a^3/2 = 3.95\times10^{-29}\ \mathrm{m^3}$ 이므로 $N = (1.00\times10^{-3})^3/3.95\times10^{-29} = 2.53\times10^{19}$. $\mathbf{k}$ 점 간격은 각 방향으로 $2\pi/L = 2\pi/(1.00\times10^{-3}\ \mathrm{m}) = 6.28\times10^3\ \mathrm{m^{-1}}$ 로, 영역의 크기($\sim10^{10}\ \mathrm{m^{-1}}$)에 비하면 사실상 연속이다.
(2) 전자 밀도 $n = 2/a^3$ 이므로 $k_\mathrm{F} = (3\pi^2n)^{1/3} = (6\pi^2)^{1/3}/a = 3.898/a = 9.09\ \mathrm{nm^{-1}}$. 영역 경계까지는 $\sqrt2\pi/a = 4.443/a = 10.36\ \mathrm{nm^{-1}}$. 비는 $0.877$ 이다.

**점검** 비 $(6\pi^2)^{1/3}/\sqrt2\pi$ 에는 $a$ 가 없다. 원자가 전자 1개인 체심 입방 금속은 모두 페르미 구가 영역 경계에서 12 % 떨어져 있다. **의미** 페르미 구가 영역 경계에 닿지 않으므로, 띠틈이 열리는 경계 근처의 전자가 페르미 면에 거의 없다. 알칼리 금속이 자유 전자 모형과 잘 맞는 까닭이다. 페르미 구의 부피는 영역 부피의 정확히 절반이다(세포당 전자 1개 = 띠 하나의 절반).

#### ✔ 바로 확인

1. (O/X) 블로흐 상태 $\psi_{n\mathbf{k}}$ 는 운동량 연산자의 고유 상태이며 고유값이 $\hbar\mathbf{k}$ 이다.
2. 빈칸: 원자 $N$ 개, 기본 단위 세포에 원자가 2개 있는 결정에서 띠 하나에 들어가는 전자의 최대 수는 (    )개이다.
3. 1차원 격자에서 $k = -0.8\pi/a$ 와 같은 상태를 $0 \le k < 2\pi/a$ 범위에서 고르시오.

<details>
<summary>정답</summary>

1. X — $u_{n\mathbf{k}}$ 가 상수가 아니므로 $\hat{\mathbf{p}}$ 의 고유 상태가 아니다. $\hbar\mathbf{k}$ 는 $\hbar\mathbf{G}$ 만큼 정해지지 않는 결정 운동량이다.
2. $N$ — 세포가 $N/2$ 개이므로 $2\times N/2 = N$.
3. $1.2\pi/a$ — $2\pi/a$ 를 더한다.

</details>

### ② 빈 격자 띠와 중심 방정식

#### 퍼텐셜을 0으로 줄이면 — 접힌 포물선

퍼텐셜을 한없이 약하게 만든 극한을 **빈 격자**(empty lattice)라 한다. 전자는 자유 전자 $\varepsilon = \hbar^2k^2/2m_e$ 이지만, 격자의 주기만은 '기억'하여 상태를 환원 영역에 옮겨 그린다. 확장 영역의 파수 $\mathbf{k}'$ 를 $\mathbf{k}' = \mathbf{k} - \mathbf{G}$ ($\mathbf{k}$ 는 첫째 영역)로 쓰면

$$
\varepsilon_\mathbf{G}(\mathbf{k}) = \frac{\hbar^2\lvert\mathbf{k} - \mathbf{G}\rvert^2}{2m_e}
$$

이다. 서로 다른 $\mathbf{G}$ 가 서로 다른 띠를 준다. 1차원에서 이것은 자유 전자 포물선을 $2\pi/a$ 간격으로 잘라 첫째 영역 안으로 접어 넣은 모양이다. 영역 경계 $k = \pm\pi/a$ 와 중심 $k = 0$ 에서 서로 다른 포물선이 만나 **축퇴**한다. 퍼텐셜을 켜면 바로 이 교차점에서 일이 벌어진다.

<!-- fig:solid-5-empty-lattice-zones -->

#### 예제 2 — 빈 격자의 에너지 사다리

격자 상수 $a = 0.400\ \mathrm{nm}$ 인 1차원 빈 격자에서 (1) $k = \pi/a$ 와 (2) $k = 0$ 에서의 가장 낮은 에너지 세 개를 구하고, 각 에너지의 축퇴도를 쓰시오. (3) 2차원 정사각 빈 격자(같은 $a$)의 $\Gamma$ 점에서 둘째로 낮은 에너지와 축퇴도를 구하시오.

**풀이** $E_1 \equiv \dfrac{\hbar^2}{2m_e}\left(\dfrac{\pi}{a}\right)^2 = 0.03810\times\left(\dfrac{\pi}{0.400}\right)^2 = 2.350\ \mathrm{eV}$ 로 놓는다.
(1) $k = \pi/a$ 에서 $\lvert k - G\rvert = \pi/a, \pi/a\ (G = 2\pi/a), 3\pi/a, 3\pi/a, 5\pi/a, \dots$ 이므로 $\varepsilon = E_1,\ 9E_1,\ 25E_1 = 2.35,\ 21.15,\ 58.75\ \mathrm{eV}$, 모두 2겹 축퇴이다.
(2) $k = 0$ 에서 $\lvert G\rvert = 0, 2\pi/a, 4\pi/a$ 이므로 $\varepsilon = 0$ (1겹), $4E_1 = 9.40\ \mathrm{eV}$ (2겹), $16E_1 = 37.6\ \mathrm{eV}$ (2겹).
(3) $\mathbf{G} = (2\pi/a)(\pm1, 0), (2\pi/a)(0, \pm1)$ 의 4개가 같은 $\lvert\mathbf{G}\rvert$ 를 가지므로 $\varepsilon = 4E_1 = 9.40\ \mathrm{eV}$, 4겹 축퇴이다.

**의미** 축퇴는 대칭이 높은 점에 몰려 있다. 2·3차원에서는 축퇴가 더 높아(면심 입방의 $\Gamma$ 점에서 둘째 준위는 $\mathbf{G}$ 가 $\{111\}$ 꼴인 8겹), 퍼텐셜이 이 축퇴를 어떻게 푸는지가 실제 띠 구조의 모양을 정한다.

#### 중심 방정식

이제 퍼텐셜을 켠다. 주기 경계 조건을 만족하는 평면파 $e^{i\mathbf{q}\cdot\mathbf{r}}$ 들은 완전한 기저이므로 임의의 파동 함수를 그것으로 전개할 수 있다. 블로흐 정리에 따르면 한 $\mathbf{k}$ 의 고유 상태에는 $\mathbf{q} = \mathbf{k} - \mathbf{G}$ 인 평면파만 들어간다(그래야 $e^{-i\mathbf{k}\cdot\mathbf{r}}\psi$ 가 격자 주기 함수가 된다).

$$
\psi_\mathbf{k}(\mathbf{r}) = \sum_\mathbf{G} C_{\mathbf{k} - \mathbf{G}}\,e^{i(\mathbf{k} - \mathbf{G})\cdot\mathbf{r}}
$$

**1단계 — 대입.** 슈뢰딩거 방정식 $\big[-\tfrac{\hbar^2}{2m_e}\nabla^2 + U(\mathbf{r})\big]\psi = \varepsilon\psi$ 에 이 전개와 디딤돌 1의 $U = \sum_{\mathbf{G}'}U_{\mathbf{G}'}e^{i\mathbf{G}'\cdot\mathbf{r}}$ 을 넣으면

$$
\begin{aligned}
&\sum_\mathbf{G}\varepsilon^0_{\mathbf{k} - \mathbf{G}}C_{\mathbf{k} - \mathbf{G}}e^{i(\mathbf{k} - \mathbf{G})\cdot\mathbf{r}}\\
&\quad + \sum_{\mathbf{G}, \mathbf{G}'}U_{\mathbf{G}'}C_{\mathbf{k} - \mathbf{G}}e^{i(\mathbf{k} - \mathbf{G} + \mathbf{G}')\cdot\mathbf{r}}\\
&= \varepsilon\sum_\mathbf{G}C_{\mathbf{k} - \mathbf{G}}e^{i(\mathbf{k} - \mathbf{G})\cdot\mathbf{r}}
\end{aligned}
$$

이다. **2단계 — 같은 평면파끼리 모은다.** 서로 다른 평면파는 일차 독립이므로 $e^{i(\mathbf{k} - \mathbf{G})\cdot\mathbf{r}}$ 의 계수가 양변에서 같아야 한다. 둘째 항에서 이 평면파는 $\mathbf{G}'' \equiv \mathbf{G} + \mathbf{G}'$ 인 항(이름을 바꿔 $C_{\mathbf{k} - \mathbf{G}''}$ 와 $U_{\mathbf{G}'' - \mathbf{G}}$)에서 나온다. 따라서

$$
\boxed{\;\big(\varepsilon^0_{\mathbf{k} - \mathbf{G}} - \varepsilon\big)C_{\mathbf{k} - \mathbf{G}} + \sum_{\mathbf{G}'}U_{\mathbf{G}' - \mathbf{G}}\,C_{\mathbf{k} - \mathbf{G}'} = 0\;}
$$

이것을 **중심 방정식**(central equation)이라 한다. 모든 $\mathbf{G}$ 에 대해 하나씩 있는 연립 일차 방정식이며, 행렬로 쓰면 대각선에 자유 전자 에너지 $\varepsilon^0_{\mathbf{k} - \mathbf{G}}$, 비대각선에 퍼텐셜의 푸리에 성분이 놓인 에르미트 행렬의 고유값 문제이다. **3단계 — 무엇을 알려 주나.** 퍼텐셜은 $\mathbf{k}$ 를 역격자 벡터만큼 다른 평면파끼리만 섞는다. 그래서 $\mathbf{k}$ 마다 따로 풀 수 있고(이것이 블로흐 정리의 내용이다), 고유값이 여러 개 나와 띠 번호 $n$ 이 붙는다. $U_\mathbf{G}$ 가 작으면 대부분의 $\mathbf{k}$ 에서 섞임은 2차 효과(디딤돌 2의 $\lvert c\rvert^2/(a - b)$)에 그치고, **대각 원소 두 개가 같아지는 곳**에서만 1차 효과가 된다. 다음 소절에서 그곳을 푼다.

<!-- fig:solid-5-plane-wave-mixing -->

> [!TIP]
> 💡 **행렬의 크기** 실제 계산에서는 $\lvert\mathbf{k} - \mathbf{G}\rvert$ 가 작은 평면파 수십~수백 개로 행렬을 잘라 대각화한다(탐구 활동 A). 이온 심 근처에서 진동이 심한 실제 퍼텐셜은 평면파가 너무 많이 필요하므로, 연구에서는 이온 심의 효과를 부드러운 **유사 퍼텐셜**(pseudopotential)로 바꿔 쓴다. 단순 금속의 유사 퍼텐셜 성분이 1 eV 안팎으로 작다는 것이 거의 자유로운 전자 모형이 잘 맞는 근거이다.

#### ✔ 바로 확인

1. (O/X) 중심 방정식에서 퍼텐셜은 파수가 역격자 벡터만큼 다른 평면파끼리만 섞는다.
2. 1차원 빈 격자에서 $k = \pi/2a$ 의 가장 낮은 두 에너지를 $E_1 = \hbar^2(\pi/a)^2/2m_e$ 단위로 쓰시오.
3. 빈칸: 빈 격자의 띠는 자유 전자 포물선을 역격자 벡터만큼 옮겨 (    ) 영역에 겹쳐 그린 것이다.

<details>
<summary>정답</summary>

1. O — 퍼텐셜의 푸리에 성분이 역격자 벡터에만 있기 때문이다.
2. $E_1/4$ 과 $9E_1/4$ — $\lvert k\rvert = \pi/2a$, $\lvert k - 2\pi/a\rvert = 3\pi/2a$.
3. 환원(첫째 브릴루앙)

</details>

### ③ 거의 자유로운 전자 — 두 파동 근사와 띠틈 $2\lvert U_\mathbf{G}\rvert$

#### 축퇴하는 곳에서 두 파동만 남긴다

$\varepsilon^0_\mathbf{k} = \varepsilon^0_{\mathbf{k} - \mathbf{G}}$ 이려면 $k^2 = \lvert\mathbf{k} - \mathbf{G}\rvert^2$, 곧

$$
2\mathbf{k}\cdot\mathbf{G} = G^2
$$

이어야 한다. 「결정 구조와 역격자」 ⑥에서 본 브릴루앙 영역 경계면의 식, ⑦의 라우에 조건과 **같은 식**이다. 영역 경계 근처에서는 $C_\mathbf{k}$ 와 $C_{\mathbf{k} - \mathbf{G}}$ 두 계수만 크고 나머지는 $U/(\text{큰 에너지 차})$ 정도로 작다. 이 둘만 남기는 것이 **두 파동 근사**이다. 중심 방정식의 $\mathbf{G} = 0$ 줄과 $\mathbf{G}$ 줄에서 ($U_0 = 0$)

$$
\begin{pmatrix}\varepsilon^0_\mathbf{k} & U_\mathbf{G}\\ U_\mathbf{G}^* & \varepsilon^0_{\mathbf{k} - \mathbf{G}}\end{pmatrix}\begin{pmatrix}C_\mathbf{k}\\ C_{\mathbf{k} - \mathbf{G}}\end{pmatrix} = \varepsilon\begin{pmatrix}C_\mathbf{k}\\ C_{\mathbf{k} - \mathbf{G}}\end{pmatrix}
$$

이다($U_{-\mathbf{G}} = U_\mathbf{G}^*$). 디딤돌 2에 따라

$$
\varepsilon_\pm(\mathbf{k}) = \frac{\varepsilon^0_\mathbf{k} + \varepsilon^0_{\mathbf{k} - \mathbf{G}}}{2} \pm \sqrt{\left(\frac{\varepsilon^0_\mathbf{k} - \varepsilon^0_{\mathbf{k} - \mathbf{G}}}{2}\right)^2 + \lvert U_\mathbf{G}\rvert^2}
$$

이다. 이것은 양자역학 「시간 무관 섭동 이론」 ⑤의 축퇴 섭동론 그 자체이다. 축퇴한 두 평면파 $\lvert\mathbf{k}\rangle$, $\lvert\mathbf{k} - \mathbf{G}\rangle$ 의 부분 공간에서 섭동 $U$ 의 행렬을 대각화하였다. **영역 경계 위에서**($\varepsilon^0_\mathbf{k} = \varepsilon^0_{\mathbf{k} - \mathbf{G}}$) 두 에너지는 $\varepsilon^0_\mathbf{k} \pm \lvert U_\mathbf{G}\rvert$ 이므로

$$
\boxed{\;E_g = 2\lvert U_\mathbf{G}\rvert\;}
$$

의 띠틈이 열린다. 경계에서 멀어지면 제곱근 속 첫 항이 커져 $\varepsilon_\pm$ 는 다시 자유 전자 포물선에 붙는다. 띠틈의 크기는 퍼텐셜의 **그 역격자 벡터 성분** 하나로 정해진다. 1차원에서 $k = \pi/a$ 의 틈은 $U_{2\pi/a}$ 가, $k = 2\pi/a$ 의 틈은 $U_{4\pi/a}$ 가 연다. 양자역학 8의 디랙 빗은 모든 $U_G$ 가 같은($U_G = \alpha/a$) 특별한 경우였다. 실제로 약한 빗($\beta \ll 1$)에서 첫째 틈은 $2\alpha/a$ 로 이 식과 맞는다.

#### 틈 근처의 분산과 유효 질량

1차원에서 $G = 2\pi/a$, 경계 $k = G/2 = \pi/a$ 로부터 $\kappa$ 만큼 벗어난 $k = G/2 + \kappa$ 를 보자. $E_1 \equiv \varepsilon^0_{G/2} = \hbar^2G^2/8m_e$ 로 쓰면

$$
\begin{aligned}
\frac{\varepsilon^0_k + \varepsilon^0_{k - G}}{2} &= E_1 + \frac{\hbar^2\kappa^2}{2m_e},\\
\frac{\varepsilon^0_k - \varepsilon^0_{k - G}}{2} &= \frac{\hbar^2G\kappa}{2m_e}
\end{aligned}
$$

이고, 둘째 식의 제곱은 $4E_1\cdot\hbar^2\kappa^2/2m_e$ 이다. $\lvert\kappa\rvert$ 가 작아 $4E_1\hbar^2\kappa^2/2m_e \ll \lvert U\rvert^2$ 이면 제곱근을 전개하여

$$
\varepsilon_\pm(\kappa) \approx E_1 \pm \lvert U_G\rvert + \frac{\hbar^2\kappa^2}{2m_e}\left(1 \pm \frac{2E_1}{\lvert U_G\rvert}\right)
$$

를 얻는다. 틈 위아래의 띠는 둘 다 $\kappa$ 에 대해 포물선이지만 곡률이 다르다. 포물선 $\hbar^2\kappa^2/2m^*$ 의 꼴로 맞추면

$$
\frac{m^*_\pm}{m_e} = \frac{1}{1 \pm 2E_1/\lvert U_G\rvert}
$$

이다. 틈을 사이에 둔 두 띠의 가장자리를 나란히 놓으면 이렇다.

| 띠 가장자리 | 에너지 | $m^*/m_e$ | 보통의 경우 $\lvert U_G\rvert \ll E_1$ |
|---|---|---|---|
| 위 띠의 바닥 | $E_1 + \lvert U_G\rvert$ | $1/(1 + 2E_1/\lvert U_G\rvert)$ | $m^* \approx m_e\lvert U_G\rvert/2E_1$, **아주 가볍다** |
| 아래 띠의 꼭대기 | $E_1 - \lvert U_G\rvert$ | $1/(1 - 2E_1/\lvert U_G\rvert)$ | $m^* \approx -m_e\lvert U_G\rvert/2E_1$, **음의 질량**이다 |

<!-- fig:solid-5-gap-edge-parabolas -->

띠틈이 좁을수록 틈 가장자리의 유효 질량이 작다. 좁은 틈 반도체 안티모니화 인듐(InSb, 띠틈 약 0.17 eV)의 전도띠 유효 질량이 약 $0.014m_e$ 로 아주 작은 것도 같은 원리(틈을 사이에 둔 두 띠의 섞임)에서 나온다.

#### 예제 3 — 영역 경계의 띠틈과 유효 질량

1차원 결정($a = 0.400\ \mathrm{nm}$)에서 퍼텐셜 성분이 $U_{2\pi/a} = -0.300\ \mathrm{eV}$ 이다. (1) 첫째 띠틈과 그 위치(에너지 범위)를 구하시오. (2) 틈 위 띠 바닥과 틈 아래 띠 꼭대기의 유효 질량을 구하시오. (3) 두 파동 근사가 성립하는 조건 $\lvert U\rvert \ll$ (무엇)을 이 결정에서 확인하시오.

**풀이**
(1) 예제 2에서 $E_1 = 2.350\ \mathrm{eV}$ 이므로 $E_g = 2\lvert U\rvert = 0.600\ \mathrm{eV}$, 틈은 $2.050 \sim 2.650\ \mathrm{eV}$ 이다.
(2) $2E_1/\lvert U\rvert = 4.700/0.300 = 15.67$. 위 띠: $m^*/m_e = 1/16.67 = 0.0600$. 아래 띠: $m^*/m_e = 1/(1 - 15.67) = -0.0682$.
(3) 버린 평면파 가운데 가장 가까운 것은 $k = \pi/a$ 에서 $\lvert k - G\rvert = 3\pi/a$ 인 것으로 에너지 $9E_1 = 21.2\ \mathrm{eV}$ 이다. 섞임의 크기 $\lvert U\rvert^2/(9E_1 - E_1) = 0.09/18.8 = 0.005\ \mathrm{eV}$ 로 틈 0.6 eV 에 비해 무시할 수 있다.

**점검** 2×2 행렬을 수치로 미분해도 $m^*/m_e = 0.0600$, $-0.0682$ 가 나온다. $U \to 0$ 이면 $m^* \to 0$ 이 되는데, 이것은 틈이 닫히며 곡률이 무한히 커지는 것(두 포물선이 꺾여 만나는 점)이지 질량이 사라지는 것이 아니다. 전개가 맞는 $\kappa$ 범위도 함께 0으로 줄어든다. **의미** 틈 0.6 eV 하나가 틈 가장자리 전자를 자유 전자보다 16배 넘게 '가볍게' 만든다. 유효 질량은 입자의 성질이 아니라 **띠의 곡률**이다.

#### ✔ 바로 확인

1. (O/X) 두 파동 근사에서 영역 경계의 띠틈은 퍼텐셜의 평균값 $U_0$ 의 두 배이다.
2. 1차원 결정에서 $k = 2\pi/a$ 의 띠틈을 정하는 푸리에 성분은 무엇인가?
3. 예제 3의 결정에서 $U$ 를 $-0.150\ \mathrm{eV}$ 로 줄이면 틈 위 띠 바닥의 유효 질량은 대략 몇 $m_e$ 인가?

<details>
<summary>정답</summary>

1. X — $2\lvert U_\mathbf{G}\rvert$, 그 경계에 해당하는 역격자 벡터의 성분이다. $U_0$ 은 모든 에너지를 함께 옮길 뿐이다.
2. $U_{4\pi/a}$ — $k = 2\pi/a$ 와 $k - 4\pi/a = -2\pi/a$ 가 축퇴하므로 $G = 4\pi/a$ 성분이 둘을 섞는다.
3. 약 $0.031m_e$ — $1/(1 + 4.700/0.150) = 1/32.3$.

</details>

### ④ 띠틈의 물리적 그림 — 두 정상파와 브래그 반사

#### 경계 위의 고유 상태는 정상파이다

영역 경계 $k = \pi/a$ 에서 두 파동 행렬은 $\begin{pmatrix}E_1 & U_G\\ U_G & E_1\end{pmatrix}$ 이다(반전 대칭이 있어 $U_G$ 가 실수인 경우). 고유 벡터는 $C_k = \pm C_{k - G}$ 이므로 고유 상태는 $e^{i\pi x/a}$ 와 $e^{-i\pi x/a}$ 를 같은 크기로 더하거나 뺀 **정상파**이다.

$$
\psi_c(x) = \sqrt{\tfrac{2}{L}}\cos\frac{\pi x}{a},\qquad \psi_s(x) = \sqrt{\tfrac{2}{L}}\sin\frac{\pi x}{a}
$$

$\lvert\psi_c\rvert^2 \propto \cos^2(\pi x/a)$ 는 이온 자리 $x = 0, \pm a, \dots$ 에 전하를 모으고, $\lvert\psi_s\rvert^2 \propto \sin^2(\pi x/a)$ 는 이온 사이 $x = \pm a/2, \dots$ 에 모은다. 퍼텐셜 $U(x) = 2U_G\cos(2\pi x/a)$ 의 기댓값을 구하면 ($\cos^2\theta\cos2\theta$ 의 한 주기 평균은 $\tfrac14$)

$$
\begin{aligned}
\langle\psi_c\vert U\vert\psi_c\rangle &= \frac{2}{a}\int_0^a 2U_G\cos^2\frac{\pi x}{a}\cos\frac{2\pi x}{a}\,dx\\
&= +U_G,\qquad \langle\psi_s\vert U\vert\psi_s\rangle = -U_G
\end{aligned}
$$

이다. 두 정상파의 운동 에너지는 똑같이 $E_1$ 이므로 에너지 차는 오직 **퍼텐셜 에너지의 차** $2\lvert U_G\rvert$ 이다. 이온이 전자를 끌어당길 때($U_G < 0$, 디딤 예제 1) 경계의 두 정상파를 견주면 이렇다.

| 파동 | 전하가 모이는 곳 | 퍼텐셜 에너지 | 경계에서의 에너지와 자리 |
|---|---|---|---|
| $\psi_c$ | 이온 위 | $U_G = -\lvert U_G\rvert$ | $E_1 - \lvert U_G\rvert$, 아래 띠의 꼭대기 |
| $\psi_s$ | 이온 사이 | $-U_G = +\lvert U_G\rvert$ | $E_1 + \lvert U_G\rvert$, 위 띠의 바닥 |

진행파 $e^{\pm i\pi x/a}$ 는 전하를 고르게 퍼뜨려 퍼텐셜의 굴곡을 '평균'으로만 느끼지만, 경계에서는 그런 진행파가 정상 상태가 될 수 없고 둘 중 하나의 정상파여야 한다. 그 사이의 에너지에는 상태가 없다 — 이것이 띠틈이다.

<!-- fig:solid-5-standing-waves -->

#### 브래그 반사로 본 띠틈

$k = \pi/a$ 인 전자의 드브로이 파장은 $\lambda = 2a$ 이다. 이것은 원자 간격 $a$ 의 1차원 격자에서 수직 입사($\theta = 90°$)의 브래그 조건 $2a\sin\theta = n\lambda$ ($n = 1$)과 정확히 같다. 오른쪽으로 가는 파동이 이온마다 조금씩 반사되는데, 이 파장에서는 반사파들이 모두 같은 위상으로 더해져 왼쪽으로 가는 파동을 강하게 만든다. 그러면 오른쪽·왼쪽 파동이 같은 크기로 섞여 정상파가 된다. 3차원에서도 영역 경계면은 「결정 구조와 역격자」의 라우에 조건 $2\mathbf{k}\cdot\mathbf{G} = G^2$ 을 만족하는 면, 곧 **결정 속 전자파가 브래그 반사되는 파수**의 자리이다.

| 보는 방식 | 띠틈이 생기는 까닭 |
|---|---|
| 파동 | 경계에서 브래그 반사 → 진행파가 정상파로 바뀐다 → 정상파 둘의 퍼텐셜 에너지가 다르다 |
| 섭동 | 경계에서 축퇴한 평면파 둘을 $U_\mathbf{G}$ 가 섞는다 → 준위 반발 $2\lvert U_\mathbf{G}\rvert$ |
| 속도 | 경계에서 $d\varepsilon/dk = 0$ (군속도 0) → 정상파는 에너지를 나르지 않는다(⑨) |

「격자 진동과 포논」에서 영역 경계의 포논이 정상파(군속도 0)였던 것과 같은 현상이다. 다만 단원자 사슬의 포논에는 '틈'이 없었다. 원자가 하나뿐이라 영역 경계에서 진동 방식이 하나뿐이기 때문이다. 이원자 사슬에서 두 원자의 질량이 다르면 음향·광학 가지 사이에 틈이 열렸다 — 질량의 주기적 변조가 전자에게는 퍼텐셜의 주기적 변조에 해당한다.

#### 2·3차원에서 틈이 '모든 방향에서' 열리는가

틈은 모든 영역 경계면에서 열리지만, 경계면마다 그 위치의 에너지가 다르다. 한 방향에서 둘째 띠의 바닥이 다른 방향에서 첫째 띠의 꼭대기보다 **낮으면** 두 띠가 에너지에서 겹치고, 결정 전체로는 틈이 없다. 퍼텐셜이 약할수록 겹치기 쉽다. 다음 예제가 그 조건을 계산한다.

#### 예제 4 — 정사각 격자에서 띠가 겹치는 조건

2차원 정사각 격자(격자 상수 $a$)의 약한 퍼텐셜이 최근접 역격자 벡터 $(2\pi/a)(\pm1, 0), (0, \pm1)$ 성분 $U_{10} < 0$ 만 갖는다고 하자. $E_1 = \hbar^2(\pi/a)^2/2m_e$ 이다. (1) 둘째 띠의 바닥(X 점, 변의 가운데 $(\pi/a, 0)$)과 (2) 첫째 띠의 꼭대기(M 점, 꼭짓점 $(\pi/a, \pi/a)$)의 에너지를 구하고, (3) 두 띠가 겹칠 조건을 구하시오.

**풀이**
(1) X 점에서는 $\mathbf{k}$ 와 $\mathbf{k} - (2\pi/a, 0)$ 의 두 평면파가 $E_1$ 로 축퇴한다. 두 파동 근사로 $E_1 \pm \lvert U_{10}\rvert$ 이므로 둘째 띠의 바닥은 $E_1 + \lvert U_{10}\rvert$.
(2) M 점에서는 $\mathbf{k} - \mathbf{G}$ 가 네 꼭짓점 $(\pm\pi/a, \pm\pi/a)$ 인 평면파 넷이 $2E_1$ 로 축퇴한다. 4×4 행렬에서 이웃 꼭짓점(차이가 $(2\pi/a)(1, 0)$ 꼴)끼리만 $U_{10}$ 으로 이어지고 대각선 꼭짓점끼리는 0이다. 네 계수가 모두 같은 조합은 이웃 둘과 섞여 $2E_1 + 2U_{10} = 2E_1 - 2\lvert U_{10}\rvert$ 로 가장 낮다. 이것이 첫째 띠의 꼭대기이다.
(3) 겹침 조건: $E_1 + \lvert U_{10}\rvert < 2E_1 - 2\lvert U_{10}\rvert$, 곧 $\lvert U_{10}\rvert < E_1/3$.

**점검** 평면파 49개로 중심 방정식을 수치로 풀면 겹침이 사라지는 경계가 $\lvert U_{10}\rvert \approx 0.345E_1$ 로, 어림과 맞는다. $U \to 0$ 이면 X 점 $E_1$ 과 M 점 $2E_1$ 의 자유 전자 값으로 돌아가 크게 겹친다. **의미** 퍼텐셜이 약하면 틈이 방향마다 다른 에너지에서 열려 **전체 띠틈은 생기지 않는다.** 원자당 전자 2개인 결정이 띠를 꼭 채우고도 금속일 수 있는 까닭이며(⑦의 2가 금속), 반대로 절연체가 되려면 퍼텐셜이 충분히 세야 한다.

<!-- sim:mj-nfe-tight-binding -->

#### ✔ 바로 확인

1. (O/X) 영역 경계에서 이온 위에 전하를 모은 정상파는 언제나 에너지가 더 높다.
2. 1차원 격자(격자 상수 $a$)에서 첫째 띠틈 근처 전자의 드브로이 파장은 얼마인가?
3. 빈칸: 2차원·3차원에서 퍼텐셜이 약하면 서로 다른 방향의 띠가 에너지에서 (    ) 전체 띠틈이 생기지 않을 수 있다.

<details>
<summary>정답</summary>

1. X — 이온이 전자를 끌어당기면($U_G < 0$) 이온 위에 모인 $\psi_c$ 가 **낮다**. 높고 낮음은 $U_G$ 의 부호가 정한다.
2. $2a$ — $k = \pi/a$ 이므로 $\lambda = 2\pi/k = 2a$, 수직 입사의 브래그 조건이다.
3. 겹쳐

</details>

### ⑤ 꽉 묶음 근사 Ⅰ — 1차원 사슬과 휘켈 사슬

#### 반대쪽 극한에서 출발한다

이번에는 원자가 서로 멀리 떨어져 있어 각 원자의 오비탈 $\phi(x)$ (에너지 $\varepsilon_\text{at}$)이 거의 그대로 남는 경우를 보자. 원자 $N$ 개가 따로 있으면 준위 $\varepsilon_\text{at}$ 이 $N$ 겹 축퇴해 있다. 원자를 가까이 가져오면 이웃 오비탈의 꼬리가 겹치며 이 축퇴가 풀린다. 출발점은 원자 오비탈의 선형 결합(LCAO)이다. 블로흐 정리를 만족하도록 위상을 붙인 **블로흐 합**

$$
\psi_k(x) = \frac{1}{\sqrt{N}}\sum_{j}e^{ikja}\,\phi(x - ja)
$$

을 시험 함수로 쓴다. $\psi_k(x + a) = e^{ika}\psi_k(x)$ 가 바로 확인된다(합의 첨자를 하나 옮기면 된다). 이것을 **꽉 묶음 근사**(tight-binding approximation)라 한다.

#### 에너지의 유도

해밀토니안을 '원자 $j$ 의 해밀토니안 + 나머지 원자들의 퍼텐셜'로 나누면 $\hat H\phi_j = [\varepsilon_\text{at} + \Delta U_j(x)]\phi_j$ 이다. 여기서 $\phi_j \equiv \phi(x - ja)$, $\Delta U_j = \sum_{l\ne j}U_\text{at}(x - la)$ 이다. 이웃 오비탈의 겹침 $\int\phi_0\phi_1\,dx$ 를 무시하면(휘켈 근사의 $S_{rs} = \delta_{rs}$ 와 같은 단순화) $\langle\psi_k\vert\psi_k\rangle = 1$ 이고

$$
\begin{aligned}
\varepsilon(k) &= \langle\psi_k\vert\hat H\vert\psi_k\rangle = \frac{1}{N}\sum_{j, l}e^{ik(l - j)a}\langle\phi_j\vert\hat H\vert\phi_l\rangle\\
&= \sum_{m}e^{ikma}\langle\phi_0\vert\hat H\vert\phi_m\rangle
\end{aligned}
$$

이다(병진 대칭 때문에 행렬 원소가 $m = l - j$ 에만 의존하므로 $j$ 에 대한 합이 $N$ 을 지운다). 최근접 이웃($m = \pm1$)까지만 남기고 두 적분을 정의한다.

$$
\varepsilon_0 \equiv \varepsilon_\text{at} + \langle\phi_0\vert\Delta U_0\vert\phi_0\rangle,\qquad t \equiv -\langle\phi_0\vert\Delta U_1\vert\phi_1\rangle
$$

$\varepsilon_0$ 은 이웃 원자의 퍼텐셜이 준위를 조금 내린 원자 준위이고, $t$ 가 **건너뛰기 적분**이다. 그러면

$$
\boxed{\;\varepsilon(k) = \varepsilon_0 - 2t\cos ka\;}
$$

이다. $s$ 오비탈에서는 $\phi$ 가 어디서나 양수이고 $\Delta U < 0$ (끌림)이므로 $t > 0$ 이다.

| 성질 | 값 | 뜻 |
|---|---|---|
| 띠 바닥 ($k = 0$) | $\varepsilon_0 - 2t$ | 모든 오비탈이 같은 위상 — 완전 결합 |
| 띠 꼭대기 ($k = \pi/a$) | $\varepsilon_0 + 2t$ | 이웃끼리 위상이 번갈아 바뀜 — 완전 반결합 |
| 띠 너비 | $W = 4t$ | 이웃 수 2 × 2$t$ |
| 바닥의 유효 질량 | $m^* = \hbar^2/2ta^2$ | $\cos ka \approx 1 - k^2a^2/2$ 에서 $\varepsilon \approx \varepsilon_0 - 2t + tk^2a^2$ |
| 꼭대기의 유효 질량 | $-\hbar^2/2ta^2$ | 음의 질량 |

$t$ 는 이웃 오비탈의 겹침에 비례하므로 원자 사이 거리가 늘면 지수적으로 줄어든다. 원자가 멀면 띠가 좁아져 원자 준위로 돌아가고, 가까우면 띠가 넓어져 다른 오비탈에서 나온 띠와 겹치기 시작한다. 퍼진 $s$·$p$ 오비탈의 띠는 수~십수 eV 로 넓고, 이온 심 가까이 웅크린 $3d$ 오비탈의 띠는 수 eV, $4f$ 는 그보다 훨씬 좁다. 좁은 띠는 무거운 유효 질량을 뜻한다. 사슬 방향을 향한 $p$ 오비탈($p_\sigma$)은 이웃과 마주 보는 로브의 부호가 반대여서 $t < 0$ 이 되고, 띠가 뒤집혀 $k = \pi/a$ 가 바닥이 된다.

#### 휘켈 사슬과 같은 식이다

물리화학 「다전자 원자와 화학 결합」 ⑫의 휘켈 근사에서 고리 $N$ 개의 준위는 $\alpha + 2\beta\cos(2\pi j/N)$ 이었다. 주기 경계 조건을 건 사슬의 허용 파수 $k = 2\pi j/Na$ 를 꽉 묶음 식에 넣으면 $\varepsilon_0 - 2t\cos(2\pi j/N)$ 이므로 두 식은

$$
\alpha \;\leftrightarrow\; \varepsilon_0,\qquad \beta \;\leftrightarrow\; -t
$$

로 바꾸면 **똑같다.** 두 말을 짝지으면 이렇다.

| 견줄 것 | 휘켈 사슬 | 꽉 묶음 사슬 |
|---|---|---|
| 원자 준위 | 쿨롱 적분 $\alpha$ | $\varepsilon_0$ |
| 이웃 사이의 적분 | 공명 적분 $\beta$ (음수) | $-t$ (건너뛰기 적분 $t$ 는 양수) |
| 사슬을 늘렸을 때 띠의 폭 | $4\lvert\beta\rvert$ (무기화학 「고체의 구조와 에너지」 ⑧) | $W = 4t$ |

벤젠은 $N = 6$ 인 고리 결정이다. 화학자가 '분자 오비탈이 늘어나 띠가 된다'고 말하는 것과 물리학자가 '블로흐 합의 에너지'라고 말하는 것은 같은 계산이다.

#### 예제 5 — 띠 너비에서 건너뛰기 적분과 유효 질량으로

원자 간격 $a = 0.250\ \mathrm{nm}$ 인 1차원 사슬에서 $s$ 띠의 너비를 3.00 eV 로 재었다. (1) $t$ 를 구하시오. (2) 띠 바닥과 꼭대기의 유효 질량을 구하시오. (3) 원자당 전자가 1개일 때 페르미 준위는 띠의 어디에 있는가?

**풀이**
(1) $W = 4t$ 에서 $t = 0.750\ \mathrm{eV}$.
(2) $m^*/m_e = \dfrac{\hbar^2/2m_e}{ta^2} = \dfrac{0.03810\ \mathrm{eV\cdot nm^2}}{0.750\ \mathrm{eV}\times(0.250\ \mathrm{nm})^2} = 0.813$. 꼭대기는 $-0.813m_e$.
(3) 띠 하나에 $2N$ 자리, 전자는 $N$ 개이므로 절반이 찬다. $\cos ka$ 가 $\pm k$ 에 대칭이므로 $\lvert k\rvert < \pi/2a$ 가 차고, 페르미 준위는 $\varepsilon_0 - 2t\cos(\pi/2) = \varepsilon_0$, 띠의 한가운데이다.

**점검** 차원: $\hbar^2/(ta^2)$ 은 (에너지·길이²)·질량/(에너지·길이²) = 질량. $t \to 0$ 이면 $m^* \to \infty$ — 고립 원자의 전자는 이웃으로 옮겨 가지 못한다. **의미** 3 eV 너비의 띠는 자유 전자와 비슷한 무게를 준다. 같은 간격에서 띠 너비가 0.3 eV 인 $d$ 띠라면 유효 질량은 약 $8m_e$ 가 되어, 「금속의 자유 전자 모형」에서 본 전이 금속의 큰 전자 열용량 계수와 이어진다.

#### ✔ 바로 확인

1. (O/X) 꽉 묶음 근사에서 $s$ 띠의 바닥은 모든 원자 오비탈이 같은 위상으로 더해진 상태이다.
2. 휘켈 사슬의 $\beta = -2.4\ \mathrm{eV}$ 를 꽉 묶음의 $t$ 로 옮기면 띠 너비는?
3. 빈칸: 원자 사이 거리가 늘면 건너뛰기 적분 $t$ 는 (    )적으로 줄고, 띠 바닥의 유효 질량은 (    )진다.

<details>
<summary>정답</summary>

1. O — $k = 0$ 에서 $e^{ikja} = 1$ 이다.
2. 9.6 eV — $t = -\beta = 2.4\ \mathrm{eV}$, $W = 4t$.
3. 지수, 커(무거워)

</details>

### ⑥ 꽉 묶음 근사 Ⅱ — 정사각 격자, 입방 격자, 그래핀

#### 정사각 격자 — 등에너지선과 반 채움의 정사각형

⑤의 유도에서 합 $\sum_m e^{ikma}$ 를 최근접 이웃 벡터의 합으로 바꾸기만 하면 어느 격자든 같은 꼴이 나온다.

$$
\varepsilon(\mathbf{k}) = \varepsilon_0 - t\sum_{\boldsymbol\delta}e^{i\mathbf{k}\cdot\boldsymbol\delta} = \varepsilon_0 - t\,\gamma(\mathbf{k})
$$

디딤돌 3의 표에서 정사각 격자는

$$
\varepsilon(\mathbf{k}) = \varepsilon_0 - 2t\,(\cos k_xa + \cos k_ya)
$$

이다. 대칭점의 값은 $\Gamma$ $(0, 0)$ 에서 $\varepsilon_0 - 4t$ (바닥), X $(\pi/a, 0)$ 에서 $\varepsilon_0$, M $(\pi/a, \pi/a)$ 에서 $\varepsilon_0 + 4t$ (꼭대기)로, 띠 너비는 $8t$ 이다. 등에너지선은 세 무리로 나뉜다.

- **바닥 근처**($\varepsilon \approx \varepsilon_0 - 4t$): $\varepsilon \approx \varepsilon_0 - 4t + ta^2(k_x^2 + k_y^2)$ 이므로 **원**이다. 유효 질량 $\hbar^2/2ta^2$ 의 자유 전자처럼 보인다.
- **한가운데**($\varepsilon = \varepsilon_0$): $\cos k_xa = -\cos k_ya$, 곧 $\lvert k_x\rvert + \lvert k_y\rvert = \pi/a$ 인 **정사각형**이다. 꼭짓점이 X 점에 있고 넓이가 영역의 정확히 절반이므로, 세포당 전자 1개(반 채움)의 페르미 면이다. 정사각형의 마주 보는 변이 한 벡터 $(\pi/a, \pi/a)$ 로 통째로 포개지는 이 성질(**포개짐**, nesting)은 반 채움 정사각 격자를 자기적·전하적 불안정성(스핀·전하 밀도파, 대학원 주제)에 취약하게 만든다.
- **꼭대기 근처**: M 점을 둘러싼 원. 위로 볼록한 띠의 꼭대기이므로 음의 질량이다(⑩의 양공).

X 점은 $k_x$ 방향으로는 극대, $k_y$ 방향으로는 극소인 **안장점**이다. 안장점에서 $\lvert\nabla_\mathbf{k}\varepsilon\rvert = 0$ 이므로 그 에너지 근처의 상태가 몰리고, 상태 밀도가 발산한다. 이것을 **판 호브 특이점**(van Hove singularity)이라 한다. 2차원 안장점의 발산은 로그 꼴로, 정사각 격자에서는 띠 한가운데 근처에서 (스핀 하나, 격자점 하나당)

$$
g(\varepsilon) \approx \frac{1}{2\pi^2t}\ln\frac{16t}{\lvert\varepsilon - \varepsilon_0\rvert}
$$

이다(탐구 활동 B에서 수치로 확인한다). 3차원에서는 안장점이 상태 밀도에 발산 대신 꺾임($\sqrt{\lvert\varepsilon - \varepsilon_c\rvert}$ 꼴)을 만든다. 상태 밀도의 특이점은 광학 흡수 스펙트럼의 봉우리로 나타나 띠 구조를 읽는 실마리가 된다.

<!-- fig:solid-5-square-tb -->

#### 입방 격자의 띠 너비

| 격자 | $\varepsilon(\mathbf{k}) - \varepsilon_0$ | 바닥 | 꼭대기 | 띠 너비 |
|---|---|---|---|---|
| 단순 입방 ($z = 6$) | $-2t(\cos k_xa + \cos k_ya + \cos k_za)$ | $-6t$ ($\Gamma$) | $+6t$ (R) | $12t = 2zt$ |
| 체심 입방 ($z = 8$) | $-8t\cos\tfrac{k_xa}{2}\cos\tfrac{k_ya}{2}\cos\tfrac{k_za}{2}$ | $-8t$ ($\Gamma$) | $+8t$ (H) | $16t = 2zt$ |
| 면심 입방 ($z = 12$) | $-4t\big(\cos\tfrac{k_xa}{2}\cos\tfrac{k_ya}{2} + \cdots\big)$ | $-12t$ ($\Gamma$) | $+4t$ (X, W) | $16t < 2zt$ |

바닥은 언제나 $\varepsilon_0 - zt$ (모든 이웃과 같은 위상)이다. 꼭대기가 $\varepsilon_0 + zt$ 가 되려면 **모든** 이웃 쌍의 위상이 반대여야 하는데, 이것은 격자를 두 부분 격자로 나눠 이웃이 늘 다른 부분 격자에 있을 때만 가능하다. 단순 입방과 체심 입방은 그렇게 나뉘어 너비가 정확히 $2zt$ 이다. 면심 입방은 이웃 셋이 서로 이웃인 삼각형을 이루어 셋 모두의 위상을 서로 반대로 할 수 없으므로(쩔쩔맴, frustration) 꼭대기가 $+4t$ 에 그친다. 그래서 '띠 너비 ≈ $2zt$'는 이웃이 많을수록 띠가 넓다는 **크기 어림**으로 쓰고, 정확한 값은 격자마다 계산한다. 세 입방 격자 모두 바닥 근처는 $\varepsilon \approx \varepsilon_\text{바닥} + ta^2k^2$ 로 유효 질량 $\hbar^2/2ta^2$ 의 등방 포물선이다.

#### 그래핀 — 두 띠와 디랙 점

그래핀은 탄소 원자가 벌집 모양으로 놓인 2차원 결정으로, 기본 단위 세포에 원자가 2개(부분 격자 A, B) 있다. 각 탄소의 $2p_z$ 오비탈 하나씩으로 블로흐 합을 두 개 만들면 2×2 행렬 $\begin{pmatrix}\varepsilon_0 & -tf(\mathbf{k})\\ -tf^*(\mathbf{k}) & \varepsilon_0\end{pmatrix}$ 가 되고($f = \sum_{\boldsymbol\delta}e^{i\mathbf{k}\cdot\boldsymbol\delta}$, A 에서 B 로 가는 이웃 3개의 합), 두 띠

$$
\varepsilon_\pm(\mathbf{k}) = \varepsilon_0 \pm t\,\lvert f(\mathbf{k})\rvert
$$

를 얻는다. $\lvert f\rvert$ 는 $\Gamma$ 에서 3, 육각형 영역의 꼭짓점 K, K′ 에서 0이므로 두 띠는 $\pm3t$ 범위에 걸치고 K 점에서 **만난다.** 탄소마다 π 전자가 1개이므로 아래 띠가 꼭 차고, 페르미 준위가 정확히 이 접점에 놓인다. 접점 근처에서 $\lvert f\rvert$ 는 K 로부터의 거리 $q$ 에 비례하여

$$
\varepsilon_\pm \approx \varepsilon_0 \pm \hbar v_\mathrm{F}\,q,\qquad v_\mathrm{F} = \frac{3ta_\text{CC}}{2\hbar}
$$

의 원뿔이 된다($a_\text{CC} = 0.142\ \mathrm{nm}$ 는 탄소–탄소 거리). 질량 없는 상대론적 입자의 분산 $E = cp$ 와 같은 꼴이어서 K 점을 **디랙 점**이라 한다. $t \approx 2.8\ \mathrm{eV}$ 를 넣으면 $v_\mathrm{F} \approx 0.9\times10^6\ \mathrm{m/s}$ 로 빛의 속력의 약 1/300 이다. 그래핀의 양자 홀 효과와 위상적 성질은 「초전도와 응집 물질의 새 주제」에서 다룬다.

<!-- fig:solid-5-graphene-bands -->

#### 예제 6 — 반 채움 정사각 격자

$t = 0.40\ \mathrm{eV}$, $a = 0.385\ \mathrm{nm}$ 인 정사각 격자 꽉 묶음 띠가 세포당 전자 1개로 채워져 있다. (1) 띠 너비와 바닥의 유효 질량을 구하시오. (2) 페르미 면 위의 점 $(\pi/2a, \pi/2a)$ 에서 속도 $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$ (⑨)의 크기와 방향을 구하시오. (3) 페르미 면의 꼭짓점 X 점에서 속도는 얼마인가?

**풀이**
(1) $W = 8t = 3.20\ \mathrm{eV}$, $m^*/m_e = 0.03810/(0.40\times0.385^2) = 0.643$.
(2) $\nabla_\mathbf{k}\varepsilon = 2ta(\sin k_xa, \sin k_ya) = 2ta(1, 1)$ 이므로 $\lvert\mathbf{v}\rvert = \sqrt2\cdot2ta/\hbar = \sqrt2\times\dfrac{2(0.40\ \mathrm{eV})(0.385\times10^{-9}\ \mathrm{m})}{6.582\times10^{-16}\ \mathrm{eV\cdot s}} = 6.6\times10^5\ \mathrm{m/s}$. 방향은 $(1, 1)$, 정사각형 변에 수직이다.
(3) X 점 $(\pi/a, 0)$ 에서 $\sin\pi = \sin0 = 0$ 이므로 $\mathbf{v} = 0$.

**점검** 디딤돌 4대로 속도는 등에너지선에 수직이다. 페르미 면 위에서도 속도가 0인 점(X)이 있다는 것은 자유 전자 모형에서는 있을 수 없는 일로, 판 호브 특이점이 바로 이 점이다. **의미** 이 매개변수는 구리 산화물 고온 초전도체의 $\mathrm{CuO_2}$ 면을 흉내 낸 값이다(실제 $t$ 는 약 0.4 eV). 이 물질들의 모체는 반 채움인데도 금속이 아니라 절연체여서, ⑦의 모트 절연체로 이어진다.

#### ✔ 바로 확인

1. (O/X) 정사각 격자 꽉 묶음 띠의 반 채움 페르미 면은 원이다.
2. 단순 입방 격자의 꽉 묶음 $s$ 띠에서 $t = 0.50\ \mathrm{eV}$ 이면 띠 너비는?
3. 빈칸: 그래핀의 두 띠는 영역의 꼭짓점 (    ) 점에서 만나며, 그 근처에서 에너지는 파수에 (    )한다.

<details>
<summary>정답</summary>

1. X — 꼭짓점이 X 점에 있는 정사각형 $\lvert k_x\rvert + \lvert k_y\rvert = \pi/a$ 이다. 원은 띠 바닥 근처에서만 좋은 근사이다.
2. 6.0 eV — $12t$.
3. K(디랙), 비례 — $\varepsilon - \varepsilon_0 = \pm\hbar v_\mathrm{F}q$.

</details>

### ⑦ 띠 채움 — 금속, 절연체, 반도체, 반금속

#### 세포당 전자 수의 홀짝

①에서 띠 하나는 기본 단위 세포당 전자 2개를 담는다. 띠들이 에너지에서 겹치지 않는다면 결론은 단순하다.

| 기본 단위 세포당 원자가 전자 수 | 바닥 상태 | 판정 |
|---|---|---|
| 홀수 | 맨 위 띠가 반쯤 찬다 | **언제나 금속**(띠 이론 안에서) |
| 짝수, 띠가 겹치지 않음 | 띠 몇 개가 꽉 차고 그 위는 비어 있다 | 절연체(틈이 작으면 반도체) |
| 짝수, 띠가 겹침 | 아래 띠 일부가 비고 위 띠 일부가 찬다 | 금속(겹침이 아주 작으면 반금속) |

꽉 찬 띠는 전류를 나르지 못한다(⑩). 전기장이 전자를 가속하려면 페르미 준위 바로 위에 빈 상태가 있어야 하는데, 꽉 찬 띠의 전자는 다음 띠까지 $E_g$ 를 건너야 하기 때문이다. 이것이 자유 전자 모형이 설명하지 못한 절연체의 정체이다.

- **알칼리 금속**(원자당 1개, 세포당 원자 1개)과 **귀금속**(구리·은·금의 $4s$·$5s$·$6s$ 전자 1개)은 홀수이므로 금속이다. 알루미늄(3개)도 홀수이다.
- **2가 금속**(마그네슘·칼슘·아연 등): 짝수인데 금속이다. 예제 4처럼 영역 경계의 틈이 방향마다 다른 에너지에 열려, 첫째 띠의 모서리가 비고 둘째 띠의 일부가 찬다. 양자역학 「동일 입자」 ⑩에서 맛본 결론의 3차원 근거이다. 육방 조밀 마그네슘은 기본 단위 세포에 원자가 2개라 세포당 4개인데, 역시 띠가 겹쳐 금속이다.
- **공유 결합 결정**: 다이아몬드 구조의 탄소·규소·저마늄은 세포당 원자 2개 × 4 = 8개. $sp^3$ 결합성 띠 4개가 꽉 차고 반결합성 띠와의 사이에 틈이 열린다. 염화 나트륨도 세포당 $1 + 7 = 8$ 개로 염소의 $3p$ 띠가 꽉 차는 절연체이다.
- **반금속**(semimetal): 짝수이면서 두 띠가 **아주 조금**(수십 meV) 겹쳐, 아래 띠 꼭대기의 양공과 위 띠 바닥의 전자가 같은 수만큼 생긴다. 비스무트(세포당 원자 2개, 전자 10개)는 운반자가 원자 약 $10^5$ 개당 1개, 흑연은 약 $10^4$ 개당 1개 정도이다. 운반자는 적지만 유효 질량이 작고 이동도가 커서 큰 자기 저항과 뚜렷한 양자 진동(⑬)을 보인다.

<!-- fig:solid-5-band-filling -->

#### 띠틈으로 본 반도체와 절연체

반도체와 절연체는 원리가 같고 틈의 크기만 다르다. 상온 열에너지 $k_\mathrm{B}T = 0.0259\ \mathrm{eV}$ 에 비해 틈이 몇 배 정도면 들뜬 운반자가 쓸모 있을 만큼 생기는 **반도체**, 수십 배 이상이면 **절연체**라 부른다.

| 물질 | 구조 | $E_g$ (eV, 상온, 약) | 틈의 종류 | 분류 |
|---|---|---|---|---|
| 저마늄 Ge | 다이아몬드 | 0.66 | 간접 | 반도체 |
| 규소 Si | 다이아몬드 | 1.12 | 간접 | 반도체 |
| 갈륨 비소 GaAs | 섬아연석 | 1.42 | 직접 | 반도체 |
| 안티모니화 인듐 InSb | 섬아연석 | 0.17 | 직접 | 좁은 틈 반도체 |
| 질화 갈륨 GaN | 우르차이트 | 3.4 | 직접 | 넓은 틈 반도체 |
| 다이아몬드 C | 다이아몬드 | 5.5 | 간접 | 절연체 |
| 염화 나트륨 NaCl | 염화 나트륨 | 8.5 | 직접 | 절연체 |

직접·간접 틈(전도띠 바닥과 원자가띠 꼭대기가 같은 $\mathbf{k}$ 에 있는가)과 운반자 농도의 통계, 도핑은 「반도체」에서 다룬다.

#### 띠 이론의 한계 — 모트 절연체

띠 이론은 전자 하나가 다른 전자들의 **평균** 퍼텐셜 속에서 움직인다고 본다. 산화 코발트(CoO)는 세포당 전자가 35개로 홀수이므로 띠 이론으로는 금속이어야 하지만 실제로는 틈이 수 eV 인 절연체이고, 구리 산화물 초전도체의 모체 $\mathrm{La_2CuO_4}$ 도 홀수인데 절연체이다. 좁은 $d$ 띠에서는 전자가 이웃 원자로 건너가 한 원자에 두 전자가 모일 때의 쿨롱 반발 $U_\text{H}$ (허버드 에너지, 수 eV)가 건너뛰기로 얻는 운동 에너지(띠 너비 $W$ 정도)보다 크다. 그러면 전자는 원자마다 하나씩 '갇혀' 움직이지 못한다. 이렇게 전자 사이 상호작용 때문에 생기는 절연체를 **모트 절연체**(Mott insulator)라 한다. 홀짝 규칙은 상호작용이 약할 때의 규칙이며, 강한 상관 전자계는 대학원 응집 물질 물리의 중심 주제이다.

#### 예제 7 — 홀짝 규칙과 열 들뜸

(1) 다음 결정의 기본 단위 세포당 원자가 전자 수를 세고 띠 이론의 예측과 실제를 비교하시오: 칼륨(체심 입방), 아연(육방 조밀), 저마늄(다이아몬드), 갈륨 비소(섬아연석). (2) 300 K 에서 볼츠만 인자 $e^{-E_g/2k_\mathrm{B}T}$ 를 저마늄·규소·다이아몬드에 대해 구하시오. (이 인자가 진성 운반자 농도의 온도 의존을 정한다는 것은 「반도체」에서 유도한다.)

**풀이**
(1) 칼륨 1(홀수) → 금속, 실제 금속. 아연은 세포당 원자 2개 × $4s^2$ 2개 = 4(짝수) → 띠 이론만으로는 결정 못 함, 실제는 띠가 겹친 금속. 저마늄 2 × 4 = 8, 갈륨 비소 $3 + 5 = 8$ (짝수) → 틈이 있으면 절연체·반도체, 실제 반도체.
(2) $2k_\mathrm{B}T = 0.0517\ \mathrm{eV}$. 저마늄 $e^{-0.66/0.0517} = 2.9\times10^{-6}$, 규소 $e^{-1.12/0.0517} = 3.9\times10^{-10}$, 다이아몬드 $e^{-5.5/0.0517} = 6\times10^{-47}$.

**의미** 틈이 5배 커지면 들뜬 운반자는 $10^{37}$ 배 줄어든다. 다이아몬드 $1\ \mathrm{cm^3}$ 에는 원자가 약 $10^{23}$ 개 있으므로 열로 들뜬 전자는 사실상 하나도 없다. '반도체'와 '절연체'의 경계는 원리의 차이가 아니라 지수 함수가 만드는 정도의 차이이다.

#### ✔ 바로 확인

1. (O/X) 기본 단위 세포당 원자가 전자 수가 짝수인 결정은 모두 절연체이다.
2. 다이아몬드 구조 규소의 기본 단위 세포에 든 원자가 전자는 몇 개이고, 꽉 차는 띠는 몇 개인가?
3. 빈칸: 띠 이론으로는 금속이어야 하지만 전자 사이 쿨롱 반발 때문에 절연체가 된 물질을 (    ) 절연체라 한다.

<details>
<summary>정답</summary>

1. X — 띠가 겹치면 금속(마그네슘·아연)이나 반금속(비스무트)이 된다. 홀수이면 금속이라는 쪽만 띠 이론에서 확실하다.
2. 8개, 4개 — 띠 하나가 세포당 2개를 담는다.
3. 모트

</details>

### ⑧ 페르미 면 — 하비슨 작도와 구리의 목

#### 페르미 면은 금속의 얼굴이다

바닥 상태에서 찬 상태와 빈 상태를 가르는 $\mathbf{k}$ 공간의 면 $\varepsilon_n(\mathbf{k}) = \varepsilon_\mathrm{F}$ 를 **페르미 면**이라 한다. 「금속의 자유 전자 모형」에서 본 대로 수송·열용량·자기 응답은 모두 페르미 면 근처 전자가 정하므로, 페르미 면의 모양을 아는 것이 금속을 아는 것이다. 띠가 꽉 차거나 비어 있는 절연체에는 페르미 면이 없다.

#### 하비슨 작도 — 자유 전자 원을 영역에 나누기

퍼텐셜이 약하면 페르미 면은 자유 전자의 원(3차원에서는 구)에서 크게 벗어나지 않는다. 2차원 정사각 격자에서 세포당 전자가 $Z$ 개이면 $2\times\pi k_\mathrm{F}^2/(2\pi)^2 = Z/a^2$ 에서

$$
k_\mathrm{F}a = \sqrt{2\pi Z}
$$

이다. 이 원을 확장 영역의 브릴루앙 영역 그림 위에 그리면, 원 안에서 $n$ 번째 영역에 놓인 조각이 $n$ 번째 띠의 찬 부분이다. 각 조각을 역격자 벡터만큼 옮겨 첫째 영역에 모으면 환원 영역의 페르미 면이 된다. 같은 말로, 첫째 영역의 점 $\mathbf{k}$ 가 **모든 역격자점을 중심으로 그린 반지름 $k_\mathrm{F}$ 의 원 가운데 $n$ 개 이상의 안쪽에 있으면** $n$ 번째 띠의 그 상태가 찬다. 이것이 **하비슨 작도**(Harrison construction)이다.

| $Z$ | $k_\mathrm{F}a$ | 변의 가운데($\pi$)·꼭짓점($\sqrt2\pi = 4.443$)과 비교 | 페르미 면 |
|---|---|---|---|
| 1 | 2.507 | 경계에 닿지 않음 | 첫째 띠 안의 원 하나 |
| 2 | 3.545 | 변은 넘고 꼭짓점에는 못 미침 | 첫째 띠의 꼭짓점 근처가 빔(양공 주머니), 둘째 띠의 변 근처가 참(전자 주머니) |
| 3 | 4.342 | 아직 꼭짓점에 못 미침 | 첫째 띠의 꼭짓점이 여전히 조금 빔 |
| 4 | 5.013 | 꼭짓점도 넘음 | 첫째 띠 꽉 참, 둘째·셋째 띠와 꼭짓점 너머의 넷째 띠에 조각 |

약한 퍼텐셜을 켜면 페르미 면이 영역 경계를 지나는 곳에서 틈이 열려, 조각들이 경계에서 끊어지고 날카로운 모서리가 둥글어진다. 경계 위에서는 군속도의 경계 수직 성분이 0(④의 정상파)이므로 **페르미 면은 영역 경계와 수직으로 만난다.**

<!-- fig:solid-5-harrison-z2 -->

#### 구리의 목

구리는 면심 입방, 원자가 전자 1개이다. 자유 전자 구의 반지름은 $k_\mathrm{F}a = (12\pi^2)^{1/3} = 4.911$ 이고, 첫째 영역(깎은 팔면체)에서 원점에 가장 가까운 면은 [111] 방향의 육각형 면(L 점, 거리 $\sqrt3\pi/a = 5.441/a$)이다. 비가 0.902 로 예제 1의 나트륨(0.877)보다 경계에 바짝 붙어 있다. 실제 구리에서는 $3d$ 띠와의 섞임으로 퍼텐셜의 효과가 커서, 구가 [111] 방향으로 부풀어 육각형 면에 **닿는다.** 닿은 자리에서 페르미 면은 면과 수직으로 만나 옆 영역의 구와 가는 관으로 이어진다. 이 관을 **목**(neck)이라 한다. 주기 영역으로 그리면 구리의 페르미 면은 목으로 서로 연결된 구들의 그물이 되고, 그 위에는 결정 밖으로 끝없이 이어지는 **열린 궤도**가 생긴다(⑫). 목의 단면적은 배(belly) 단면적의 약 1/27 로, 드하스–판알펜 진동에서 두 진동수로 나타난다(⑬).

<!-- fig:solid-5-copper-fermi-surface -->

#### 예제 8 — 2차원 격자의 띠 겹침과 구리의 페르미 구

(1) 정사각 격자(세포당 전자 $Z = 2$)를 빈 격자로 보면 몇 번째 띠까지 전자가 들어가는가? 첫째 띠가 꽉 차지 않는 까닭을 수치로 보이시오. (2) 구리의 자유 전자 페르미 구 반지름을 구하고($a = 0.3615\ \mathrm{nm}$), 영역 경계의 L 점·X 점까지 거리와 비교하시오.

**풀이**
(1) $k_\mathrm{F}a = \sqrt{4\pi} = 3.545$. 변의 가운데까지는 $\pi = 3.142$ 이므로 원이 경계를 넘어 둘째 띠에 전자가 들어가고, 셋째 영역의 가장 가까운 점(꼭짓점 너머, 거리 $\sqrt2\pi = 4.443$ 이상)에는 못 미치므로 셋째 띠는 비어 있다. 첫째 영역의 꼭짓점(4.443)이 원 밖에 있으므로 첫째 띠는 꽉 차지 않는다.
(2) $k_\mathrm{F} = 4.911/0.3615\ \mathrm{nm} = 13.58\ \mathrm{nm^{-1}}$. L 점까지 $\sqrt3\pi/a = 15.05\ \mathrm{nm^{-1}}$ (비 0.902), X 점(정사각형 면, $2\pi/a$)까지 $17.38\ \mathrm{nm^{-1}}$ (비 0.781).

**의미** (1)에서 띠를 '정확히 꽉 채울' 만큼 전자가 있어도 원은 영역의 모양(정사각형)을 따르지 않으므로, 퍼텐셜이 약하면 두 띠에 나뉘어 들어간다 — 2가 금속의 그림이다. (2)에서 구리의 페르미 구는 L 방향으로 경계에 10 % 거리까지 다가가 있으므로 작은 퍼텐셜로도 닿을 수 있지만, X 방향으로는 22 % 떨어져 있어 거의 구로 남는다.

#### ✔ 바로 확인

1. (O/X) 퍼텐셜이 약한 금속의 페르미 면은 영역 경계와 비스듬하게 만나도 된다.
2. 정사각 격자에서 세포당 전자가 3개일 때 자유 전자 원의 반지름 $k_\mathrm{F}a$ 는?
3. 빈칸: 구리의 페르미 면은 [111] 방향으로 영역 경계에 닿아 이웃 영역과 이어지는데, 이 이음 부분을 (    )이라 한다.

<details>
<summary>정답</summary>

1. X — 경계 위에서 군속도의 수직 성분이 0이므로 페르미 면은 경계와 수직으로 만난다.
2. 4.342 — $\sqrt{6\pi}$. 꼭짓점(4.443)에 아직 못 미친다.
3. 목(neck)

</details>

### ⑨ 준고전 동역학 Ⅰ — 군속도와 유효 질량 텐서

#### 띠 속 전자의 속도

블로흐 상태 하나는 결정 전체에 퍼져 있으므로 '어디 있는가'를 말하려면 $\mathbf{k}_0$ 근처의 블로흐 상태를 모은 **파동 묶음**을 만든다. 묶음의 폭이 격자 상수보다 훨씬 크면(곧 $\Delta k$ 가 영역 크기보다 훨씬 작으면), 「파동」에서 본 군속도의 논리 그대로 묶음의 중심은

$$
\boxed{\;\mathbf{v}_n(\mathbf{k}) = \frac{1}{\hbar}\nabla_\mathbf{k}\,\varepsilon_n(\mathbf{k})\;}
$$

로 움직인다($\omega = \varepsilon/\hbar$). 같은 결과를 기댓값으로도 얻는다. $\psi = e^{i\mathbf{k}\cdot\mathbf{r}}u_\mathbf{k}$ 를 넣으면 $u_\mathbf{k}$ 는 해밀토니안 $\hat H_\mathbf{k} = (\hat{\mathbf{p}} + \hbar\mathbf{k})^2/2m_e + U$ 의 고유 함수이다. 헬만–파인먼 정리($\partial\varepsilon/\partial\lambda = \langle\partial\hat H/\partial\lambda\rangle$)를 $\lambda = \mathbf{k}$ 에 쓰면

$$
\nabla_\mathbf{k}\varepsilon = \Big\langle u_\mathbf{k}\Big\vert\frac{\hbar(\hat{\mathbf{p}} + \hbar\mathbf{k})}{m_e}\Big\vert u_\mathbf{k}\Big\rangle = \frac{\hbar}{m_e}\langle\psi_\mathbf{k}\vert\hat{\mathbf{p}}\vert\psi_\mathbf{k}\rangle
$$

이다. 블로흐 상태의 평균 운동량은 $\hbar\mathbf{k}$ 가 아니라 $m_e\nabla_\mathbf{k}\varepsilon/\hbar$ 이다. 블로흐 상태는 정상 상태이므로 이 속도가 시간이 지나도 줄지 않는다 — 완전한 결정에서 전류가 저항 없이 흐른다는 ①의 결론을 속도로 다시 말한 것이다.

#### 바깥 힘에 대한 운동 방정식

약한 바깥 전기장 $\mathbf{E}$ 가 전자에 힘 $\mathbf{F} = -e\mathbf{E}$ 를 준다고 하자. 시간 $dt$ 동안 장이 전자에 하는 일 $\mathbf{F}\cdot\mathbf{v}\,dt$ 는 띠 에너지의 증가 $d\varepsilon = \nabla_\mathbf{k}\varepsilon\cdot d\mathbf{k} = \hbar\mathbf{v}\cdot d\mathbf{k}$ 와 같아야 하므로 $\hbar\mathbf{v}\cdot d\mathbf{k}/dt = \mathbf{F}\cdot\mathbf{v}$ 이고, 모든 $\mathbf{v}$ 방향에 대해 성립하려면 $\hbar\,d\mathbf{k}/dt = \mathbf{F}$ 이다. 자기장의 로런츠 힘은 일을 하지 않아 이 논리로는 정해지지 않지만, 더 엄밀한 이론이 같은 꼴을 준다. 그래서

$$
\boxed{\;\hbar\frac{d\mathbf{k}}{dt} = -e\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right),\qquad \frac{d\mathbf{r}}{dt} = \mathbf{v}_n(\mathbf{k})\;}
$$

이다. 이것이 **준고전 운동 방정식**이다. 오른쪽에는 **바깥** 힘만 있다. 이온의 주기 퍼텐셜이 주는 엄청난 힘은 이미 $\varepsilon_n(\mathbf{k})$ 의 모양에 들어 있다. 전자는 띠 번호 $n$ 을 바꾸지 않는다고 가정하며, 이 가정은 $eEa \ll E_g^2/\varepsilon_\mathrm{F}$, $\hbar\omega_c \ll E_g^2/\varepsilon_\mathrm{F}$ 일 때 성립한다(어기면 띠 사이를 건너는 제너 터널링·자기 파괴가 일어난다, STEP 5). 보통 금속에서 이 조건은 아주 넉넉히 만족된다.

#### 유효 질량 텐서

가속도는 $\dfrac{dv_i}{dt} = \dfrac{1}{\hbar}\sum_j\dfrac{\partial^2\varepsilon}{\partial k_i\partial k_j}\dfrac{dk_j}{dt}$ 이므로 $\hbar\,d\mathbf{k}/dt = \mathbf{F}$ 를 넣어

$$
\begin{aligned}
\frac{dv_i}{dt} &= \sum_j\big(M^{*-1}\big)_{ij}F_j,\\
\big(M^{*-1}\big)_{ij} &= \frac{1}{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\,\partial k_j}
\end{aligned}
$$

이다. $M^{*-1}$ 을 **역유효 질량 텐서**라 한다. 자유 전자에서는 $\delta_{ij}/m_e$ 로 돌아간다. 띠의 곡률이 방향마다 다르면 가속도가 힘과 다른 방향을 향할 수 있고, 곡률이 음수인 방향에서는 힘의 반대로 가속된다. 규소 전도띠의 골짜기는 회전 타원체여서 주축 방향 질량 $m_l$ 과 수직 방향 질량 $m_t$ 이 다르다(⑫).

<!-- fig:solid-5-mass-tensor -->

이 소절에서 나온 속도·운동량·운동 방정식을 쓰임과 조건으로 나누면 이렇다.

| 식 | 주는 것 | 조건·주의 |
|---|---|---|
| $\mathbf{v}_n = \nabla_\mathbf{k}\varepsilon_n/\hbar$ | 파동 묶음 중심의 속도 | 묶음의 폭이 격자 상수보다 훨씬 클 때 |
| $\langle\hat{\mathbf{p}}\rangle = m_e\nabla_\mathbf{k}\varepsilon/\hbar$ | 블로흐 상태의 평균 운동량 | $\hbar\mathbf{k}$ 가 아니다 |
| $\hbar\,d\mathbf{k}/dt = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ | $\mathbf{k}$ 의 시간 변화 | **바깥** 힘만 넣는다. 띠 번호가 바뀌지 않아야 한다($eEa \ll E_g^2/\varepsilon_\mathrm{F}$, $\hbar\omega_c \ll E_g^2/\varepsilon_\mathrm{F}$) |

#### 예제 9 — 사슬 속 전자의 속도와 질량

예제 5의 사슬($t = 0.750\ \mathrm{eV}$, $a = 0.250\ \mathrm{nm}$)에서 (1) $v(k)$ 와 최대 속력, (2) $m^*(k)$ 를 구하고 질량이 무한대가 되는 $k$ 를 쓰시오. (3) 정사각 격자 꽉 묶음 띠의 X 점 $(\pi/a, 0)$ 에서 역유효 질량 텐서를 구하시오.

**풀이**
(1) $v = \dfrac{1}{\hbar}\dfrac{d\varepsilon}{dk} = \dfrac{2ta}{\hbar}\sin ka$. 최대는 $k = \pi/2a$ 에서 $\dfrac{2(0.750)(0.250\times10^{-9})}{6.582\times10^{-16}} = 5.70\times10^5\ \mathrm{m/s}$.
(2) $\dfrac{1}{m^*} = \dfrac{1}{\hbar^2}\dfrac{d^2\varepsilon}{dk^2} = \dfrac{2ta^2\cos ka}{\hbar^2}$ 이므로 $m^* = \dfrac{0.813m_e}{\cos ka}$. $k = \pm\pi/2a$ (변곡점)에서 무한대, 그 바깥에서 음수.
(3) $\partial^2\varepsilon/\partial k_x^2 = 2ta^2\cos k_xa = -2ta^2$, $\partial^2\varepsilon/\partial k_y^2 = 2ta^2\cos k_ya = +2ta^2$, 비대각 0. 따라서 $M^{*-1} = \dfrac{2ta^2}{\hbar^2}\begin{pmatrix}-1 & 0\\ 0 & 1\end{pmatrix}$ — 한 방향은 음, 한 방향은 양의 질량이다.

**점검** 최대 속력은 이 사슬의 자유 전자 페르미 속도와 같은 자릿수($10^5 \sim 10^6\ \mathrm{m/s}$)이다. 질량의 발산은 '속도가 가장 빠른 점에서는 힘을 주어도 속도가 변하지 않는다'는 뜻이다. **의미** 일정한 힘을 받는 전자는 $k$ 가 고르게 늘어나며 속도가 커지다가($m^* > 0$), 변곡점을 지나면 같은 힘을 받으면서도 느려진다($m^* < 0$). 이 이상한 운동이 ⑪의 블로흐 진동이다.

<!-- fig:solid-5-tb-velocity-mass -->

#### ✔ 바로 확인

1. (O/X) 준고전 운동 방정식 $\hbar\,d\mathbf{k}/dt = \mathbf{F}$ 의 $\mathbf{F}$ 에는 이온이 주는 주기 퍼텐셜의 힘도 포함된다.
2. 블로흐 상태의 평균 운동량 $\langle\hat{\mathbf{p}}\rangle$ 를 $\varepsilon(\mathbf{k})$ 로 쓰시오.
3. 빈칸: 역유효 질량 텐서는 띠 에너지의 $\mathbf{k}$ 에 대한 (    ) 도함수를 $\hbar^2$ 으로 나눈 것이다.

<details>
<summary>정답</summary>

1. X — 바깥 힘만 들어간다. 격자의 힘은 $\varepsilon_n(\mathbf{k})$ 의 모양에 이미 들어 있다.
2. $\langle\hat{\mathbf{p}}\rangle = (m_e/\hbar)\nabla_\mathbf{k}\varepsilon$ — $\hbar\mathbf{k}$ 가 아니다.
3. 2계(이계)

</details>

### ⑩ 준고전 동역학 Ⅱ — 꽉 찬 띠와 양공

#### 꽉 찬 띠는 전류를 나르지 않는다

띠의 모든 상태가 찼을 때 전류 밀도는 (스핀 2, 부피 $V$)

$$
\begin{aligned}
\mathbf{j} &= -\frac{2e}{V}\sum_{\mathbf{k}\in\text{영역}}\mathbf{v}(\mathbf{k})\\
&= -2e\int_\text{영역}\frac{d^3k}{(2\pi)^3}\,\frac{1}{\hbar}\nabla_\mathbf{k}\varepsilon(\mathbf{k}) = 0
\end{aligned}
$$

이다. $\varepsilon(\mathbf{k})$ 는 역격자 주기 함수이므로 그 기울기를 한 주기(영역) 전체에서 적분하면 0이다(1차원이면 $\int_{-\pi/a}^{\pi/a}d\varepsilon = \varepsilon(\pi/a) - \varepsilon(-\pi/a) = 0$). 전기장을 걸어도 모든 $\mathbf{k}$ 가 함께 밀리며 영역 밖으로 나간 상태가 반대편으로 다시 들어오므로 '꽉 찬' 모습이 변하지 않는다. 절연체가 전류를 못 나르는 까닭이다.

#### 양공 — 빠진 전자 하나를 차근차근

이제 꽉 찬 띠에서 $\mathbf{k}_e$ 의 전자 하나만 빠졌다고 하자. 이 계를 '양공 하나'로 기술할 수 있음을 다섯 단계로 보인다. 띠는 $\varepsilon(-\mathbf{k}) = \varepsilon(\mathbf{k})$ 를 만족한다고 둔다(시간 반전 대칭).

**① 전류.** 찬 상태의 합 = (전체) − (빠진 것)이므로 $\mathbf{j} = -\frac{e}{V}\big[\sum_\text{전체}\mathbf{v} - \mathbf{v}(\mathbf{k}_e)\big] = +\frac{e}{V}\mathbf{v}(\mathbf{k}_e)$. 속도 $\mathbf{v}(\mathbf{k}_e)$ 로 움직이는 **양전하 $+e$** 하나의 전류와 같다.

**② 파수.** 꽉 찬 띠의 결정 운동량 합은 0이므로, 남은 전자들의 합은 $-\mathbf{k}_e$ 이다. 양공의 파수를 $\mathbf{k}_h = -\mathbf{k}_e$ 로 정한다.

**③ 에너지.** 띠 꼭대기 근처에서 전자를 빼려면 더 깊은(낮은) 자리일수록 에너지가 많이 든다. 양공의 에너지를 $\varepsilon_h(\mathbf{k}_h) = -\varepsilon(\mathbf{k}_e)$ 로 정하면, 양공은 띠를 **거꾸로 뒤집은** 띠에 사는 셈이고 아래로 내려갈수록 에너지가 높다.

**④ 속도.** $\mathbf{v}_h = \frac{1}{\hbar}\nabla_{\mathbf{k}_h}\varepsilon_h(\mathbf{k}_h) = -\frac{1}{\hbar}\nabla\varepsilon(\mathbf{k}_h) = -\mathbf{v}(-\mathbf{k}_e) = \mathbf{v}(\mathbf{k}_e)$. 양공은 빠진 전자가 갔을 속도로 움직인다(①과 맞는다).

**⑤ 운동 방정식과 질량.** 빈자리도 찬 전자들과 똑같이 $\hbar\,d\mathbf{k}_e/dt = -e(\mathbf{E} + \mathbf{v}_e\times\mathbf{B})$ 로 움직인다. $\mathbf{k}_h = -\mathbf{k}_e$, $\mathbf{v}_h = \mathbf{v}_e$ 를 넣으면

$$
\hbar\frac{d\mathbf{k}_h}{dt} = +e\left(\mathbf{E} + \mathbf{v}_h\times\mathbf{B}\right)
$$

로 **양전하**의 운동 방정식이 된다. 질량은 $\varepsilon_h = -\varepsilon$ 의 곡률에서 $m_h^* = -m_e^*(\mathbf{k}_e)$ 이다. 띠 꼭대기에서 전자의 유효 질량은 음수이므로 양공의 질량은 **양수**이다.

| 양 | 빠진 전자 | 양공 |
|---|---|---|
| 파수 | $\mathbf{k}_e$ | $\mathbf{k}_h = -\mathbf{k}_e$ |
| 에너지 | $\varepsilon(\mathbf{k}_e)$ | $-\varepsilon(\mathbf{k}_e)$ |
| 속도 | $\mathbf{v}(\mathbf{k}_e)$ | $\mathbf{v}_h = \mathbf{v}(\mathbf{k}_e)$ (같다) |
| 전하 | $-e$ | $+e$ |
| 유효 질량(띠 꼭대기) | $m_e^* < 0$ | $m_h^* = -m_e^* > 0$ |

양공은 '양전하를 띤 실제 입자'가 아니라, 거의 꽉 찬 띠의 집단 운동을 빈자리 하나로 요약한 **준입자**이다. 그래도 전류·홀 효과·사이클로트론 운동에서는 전하 $+e$, 질량 $m_h^* > 0$ 인 입자와 구별할 수 없다.

<!-- fig:solid-5-hole-concept -->

#### 양의 홀 계수 — 「금속의 자유 전자 모형」에 답하기

홀 계수는 운반자가 무엇인지에 따라 이렇게 달라진다($n$, $p$ 는 전자와 양공의 농도이고, 둘이 함께 있을 때는 $n_e$, $n_h$ 로 적는다).

| 운반자 | 조건·까닭 | $R_\mathrm{H}$ |
|---|---|---|
| 전자 | 자유 전자 모형 | $-1/ne$ |
| 양공 | 홀 전압의 부호가 바뀐다 | $+1/pe$ |
| 전자와 양공이 함께 | 자기장이 아주 세서 모든 궤도가 닫힌 채 여러 바퀴 도는($\omega_c\tau \gg 1$) 극한, 이동도와 무관 | $1/[(n_h - n_e)e]$ 에 다가간다 |

셋째 줄은 ⑫의 궤도가 전자 궤도인지 양공 궤도인지 세는 것과 같다. 베릴륨·마그네슘·인듐처럼 홀 계수가 양수인 금속, 센 자기장에서 부호가 바뀌는 알루미늄이 이렇게 설명된다.

#### 예제 10 — 빠진 전자 하나와 알루미늄의 홀 계수

(1) 예제 5의 사슬($t = 0.750\ \mathrm{eV}$, $a = 0.250\ \mathrm{nm}$)이 꽉 찼는데 $k_e = 0.9\pi/a$ 의 전자 하나가 빠졌다. 양공의 파수·속도·유효 질량을 구하시오. (2) 알루미늄(밀도 $2.70\ \mathrm{g/cm^3}$, 몰질량 26.98 g/mol, 원자당 전자 3개)의 페르미 면은 둘째 띠의 양공 면과 셋째 띠의 작은 전자 주머니로 이루어지며, $n_h - n_e$ 가 원자당 1개이다. 센 자기장의 홀 계수를 구하고 자유 전자 값과 비교하시오.

**풀이**
(1) $k_h = -0.9\pi/a$. $v_h = v(k_e) = (2ta/\hbar)\sin(0.9\pi) = 5.70\times10^5\times0.309 = 1.76\times10^5\ \mathrm{m/s}$ (양의 방향). $m_e^* = 0.813m_e/\cos(0.9\pi) = -0.855m_e$ 이므로 $m_h^* = +0.855m_e$.
(2) $n_\text{at} = \dfrac{2.70\times10^3}{26.98\times10^{-3}}\times6.022\times10^{23} = 6.03\times10^{28}\ \mathrm{m^{-3}}$. $R_\mathrm{H} = +\dfrac{1}{n_\text{at}e} = +1.04\times10^{-10}\ \mathrm{m^3/C}$. 자유 전자 값은 $-1/(3n_\text{at}e) = -3.45\times10^{-11}\ \mathrm{m^3/C}$.

**의미** 부호도 크기도 다르다. 실측 센 자기장 값은 약 $+1\times10^{-10}\ \mathrm{m^3/C}$ 으로 띠 이론과 맞는다. 자유 전자 모형이 실패한 까닭은 전자의 수를 잘못 센 것이 아니라, 둘째 띠의 페르미 면이 **양공 면**(띠가 대부분 차서 빈자리가 운반자인 면)이라는 것을 몰랐기 때문이다.

#### ✔ 바로 확인

1. (O/X) 양공의 속도는 빠진 전자가 가졌을 속도와 크기가 같고 방향이 반대이다.
2. 빈칸: 띠 꼭대기 근처 양공의 유효 질량은 같은 자리 전자의 유효 질량의 (    )이다.
3. 꽉 찬 띠의 전류가 0인 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 방향까지 같다($\mathbf{v}_h = \mathbf{v}(\mathbf{k}_e)$). 파수만 반대이다.
2. 부호를 바꾼 값($m_h^* = -m_e^*$) — 꼭대기에서 $m_e^* < 0$ 이므로 양공 질량은 양수이다.
3. $\varepsilon(\mathbf{k})$ 가 영역의 주기 함수여서 그 기울기(속도)를 영역 전체에서 더하면 0이기 때문이다.

</details>

### ⑪ 블로흐 진동 — 일정한 전기장 속의 왕복 운동

산란이 전혀 없는 결정에 일정한 전기장 $\mathbf{E} = E\hat{\mathbf{x}}$ 를 걸자(1차원 띠, 격자 상수 $a$). 준고전 방정식에서 $k$ 는 시간에 비례해 고르게 변한다.

$$
k(t) = k_0 - \frac{eE}{\hbar}t
$$

$k$ 가 영역 경계 $-\pi/a$ 에 이르면 $+\pi/a$ 로 다시 나타난다(같은 상태이다). 따라서 운동은 $k$ 가 $2\pi/a$ 를 지나는 시간을 주기로 되풀이된다.

$$
\boxed{\;T_B = \frac{2\pi/a}{eE/\hbar} = \frac{h}{eEa}\;},\qquad \omega_B = \frac{eEa}{\hbar}
$$

실공간 위치는 $dx/dt = v = \frac{1}{\hbar}\frac{d\varepsilon}{dk}$ 와 $dk/dt = -eE/\hbar$ 에서 $dx = -d\varepsilon/eE$ 이므로

$$
x(t) - x_0 = -\frac{\varepsilon(k(t)) - \varepsilon(k_0)}{eE}
$$

이다. 전자는 전기장 방향으로 끝없이 가속되는 것이 아니라, 띠 너비 $W$ 를 $eE$ 로 나눈 길이 $L = W/eE$ 안에서 **왕복한다.** 꽉 묶음 띠($W = 4t$)라면 $x(t) = x_0 - \frac{W}{2eE}\big[\cos k_0a - \cos(k_0a - \omega_Bt)\big]$ 의 진동이다. 에너지로 보면, 전기장 반대 방향으로 $L$ 만큼 움직인 전자는 전기적 위치 에너지 $eEL = W$ 를 잃은 만큼 띠 에너지를 얻었지만 그것이 띠의 꼭대기라 더 올라갈 상태가 없어 브래그 반사로 되돌아온다.

<!-- fig:solid-5-bloch-oscillation -->

#### 왜 보통 금속에서는 보이지 않는가

진동이 보이려면 산란되기 전에 위상이 적어도 1 rad 쯤은 돌아야 한다($\omega_B\tau \gtrsim 1$). 한 주기를 온전히 보려면 $T_B \lesssim \tau$ 여야 한다. 보통 금속에서는 이 조건이 터무니없이 어긋난다. 산란이 $k$ 를 되돌려 놓으면 전자는 띠 바닥 근처의 작은 $k$ 범위만 오가며 평균적으로 일정한 속도로 **표류**한다. 이것이 옴 법칙이다. 블로흐 진동을 보는 방법은 두 가지이다.

| 방법 | 쓰는 격자 | 보이는 진동 |
|---|---|---|
| 격자 상수를 키운다 | **반도체 초격자**: 두 반도체를 수~수십 nm 주기로 번갈아 쌓은 주기 $d$ 의 인공 격자. 폭이 수~수십 meV 인 좁은 '작은 띠'(miniband)를 만든다 | $T_B = h/eEd$ 가 $d$ 에 반비례해 짧아지므로 피코초 안에 일어나고, 테라헤르츠 복사로 관측된다 |
| 산란을 없앤다 | **광격자**: 레이저의 정상파로 만든 격자. 여기에 가둔 극저온 원자는 충돌이 거의 없다 | 중력만으로 수 ms 주기의 진동이 수천 번 이어진다 |

<!-- sim:mj-bloch-oscillation -->

#### 예제 11 — 세 가지 격자의 블로흐 주기

(1) 구리($a = 0.3615\ \mathrm{nm}$)에 꽤 센 전기장 $1.0\times10^4\ \mathrm{V/m}$ 를 걸 때 $T_B$ 를 구하고 상온 이완 시간(약 $2.5\times10^{-14}\ \mathrm{s}$)과 비교하시오. (2) 주기 $d = 10.0\ \mathrm{nm}$, 작은 띠 너비 $W = 20\ \mathrm{meV}$ 인 초격자에 $1.0\times10^6\ \mathrm{V/m}$ ($10\ \mathrm{kV/cm}$)를 걸 때 $T_B$, 진동수, 왕복 길이를 구하시오. (3) 파장 532 nm 레이저의 정상파 광격자(주기 $\lambda/2$)에 갇힌 ⁸⁷Rb 원자(질량 86.91 u)가 중력 $mg$ 를 받을 때 $T_B$ 를 구하시오.

**풀이**
(1) $T_B = \dfrac{h}{eEa} = \dfrac{4.136\times10^{-15}\ \mathrm{eV\cdot s}}{(1.0\times10^4\ \mathrm{V/m})(3.615\times10^{-10}\ \mathrm{m})} = 1.1\times10^{-9}\ \mathrm{s}$. $T_B/\tau \approx 5\times10^4$ — 한 주기 동안 수만 번 산란된다.
(2) $eEd = 0.010\ \mathrm{eV}$ 이므로 $T_B = 4.136\times10^{-15}/0.010 = 4.1\times10^{-13}\ \mathrm{s}$, $f = 2.4\ \mathrm{THz}$. $L = W/eE = 0.020\ \mathrm{V}/1.0\times10^6\ \mathrm{V/m} = 20\ \mathrm{nm}$ (주기 2개).
(3) 원자에는 전하 대신 힘 $F = mg$ 를 쓴다: $T_B = h/(mg\,d)$. $m = 1.443\times10^{-25}\ \mathrm{kg}$, $d = 266\ \mathrm{nm}$ 이므로 $T_B = \dfrac{6.626\times10^{-34}}{(1.443\times10^{-25})(9.80)(2.66\times10^{-7})} = 1.8\times10^{-3}\ \mathrm{s}$.

**의미** 초격자의 $T_B$ 는 (1)의 금속보다 약 3000 배 짧고, 저온 초격자의 산란 시간(약 $10^{-13}$ s 이상)과 견줄 만하다. 광격자 원자는 산란이 거의 없어 진동을 수 초 동안 볼 수 있다. 블로흐 진동은 '띠 속 전자는 일정한 힘에 왕복한다'는 준고전 동역학의 가장 극적인 예언이다.

#### ✔ 바로 확인

1. (O/X) 산란이 없는 완전한 결정에 일정한 전기장을 걸면 전자는 한없이 가속된다.
2. 격자 상수를 2배로 하고 전기장을 그대로 두면 블로흐 주기는 몇 배가 되는가?
3. 빈칸: 보통 금속에서 블로흐 진동이 보이지 않는 것은 블로흐 주기가 (    ) 시간보다 훨씬 길기 때문이다.

<details>
<summary>정답</summary>

1. X — $k$ 가 영역을 한 바퀴 돌며 속도가 오르내려 실공간에서 왕복한다(블로흐 진동).
2. $\tfrac12$ 배 — $T_B = h/eEa$.
3. 산란(이완)

</details>

### ⑫ 자기장 속의 궤도와 사이클로트론 공명

#### $\mathbf{k}$ 공간의 궤도

전기장 없이 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$ 만 있으면 $\hbar\,d\mathbf{k}/dt = -e\mathbf{v}\times\mathbf{B}$ 이다. $d\mathbf{k}/dt$ 는 $\mathbf{B}$ 에도, $\mathbf{v} \propto \nabla_\mathbf{k}\varepsilon$ 에도 수직이므로 두 가지가 보존된다. $k_z$ 가 일정하고, $d\varepsilon/dt = \nabla_\mathbf{k}\varepsilon\cdot d\mathbf{k}/dt = 0$ 이므로 에너지가 일정하다. 따라서 전자는 **등에너지면과 $\mathbf{B}$ 에 수직한 평면이 만나는 곡선** 위를 돈다. 전자 궤도(안쪽이 낮은 에너지)와 양공 궤도(안쪽이 높은 에너지)는 도는 방향이 반대이다. 구리처럼 페르미 면이 이어진 금속에서는 주기 영역을 따라 끝없이 이어지는 **열린 궤도**도 생기며, 이것이 센 자기장에서 사라지지 않는 큰 자기 저항을 만든다. 실공간 궤도는 운동 방정식의 $\mathbf{B}$ 에 수직한 성분 $\hbar\,d\mathbf{k}_\perp/dt = -e\,(d\mathbf{r}_\perp/dt)\times\mathbf{B}$ 를 적분하면 얻는다. $\hat{\mathbf{z}}$ 와 벡터곱을 하면

$$
\mathbf{r}_\perp(t) - \mathbf{r}_\perp(0) = -\frac{\hbar}{eB}\,\hat{\mathbf{z}}\times\big[\mathbf{k}(t) - \mathbf{k}(0)\big]
$$

이다. 실공간 궤도의 $\mathbf{B}$ 에 수직한 투영은 $\mathbf{k}$ 공간 궤도를 ($\mathbf{B}$ 쪽에서 보아) 시계 방향으로 90° 돌리고 $\hbar/eB$ 배 한 모양이다. 1 T 에서 $\hbar/eB = 6.6\times10^{-16}\ \mathrm{m^2}$ 이므로, $10^{10}\ \mathrm{m^{-1}}$ 크기의 $\mathbf{k}$ 궤도는 약 $7\ \mathrm{\mu m}$ 의 실공간 궤도가 된다.

<!-- fig:solid-5-magnetic-orbits -->

#### 사이클로트론 질량

한 바퀴 도는 데 걸리는 시간을 구하자. $\lvert d\mathbf{k}/dt\rvert = (e/\hbar)\lvert\mathbf{v}_\perp\rvert B = (eB/\hbar^2)\lvert\nabla_\perp\varepsilon\rvert$ ($\nabla_\perp\varepsilon$ 는 궤도 평면 안의 기울기 성분)이므로

$$
T = \oint\frac{dk}{\lvert d\mathbf{k}/dt\rvert} = \frac{\hbar^2}{eB}\oint\frac{dk}{\lvert\nabla_\perp\varepsilon\rvert} = \frac{\hbar^2}{eB}\frac{\partial A(\varepsilon, k_z)}{\partial\varepsilon}
$$

이다. 마지막 등호가 디딤돌 4이다. $A$ 는 궤도가 둘러싼 넓이이다. 자유 전자의 $\omega_c = eB/m_e$ 와 같은 꼴 $\omega_c = 2\pi/T = eB/m_c$ 로 쓰면

$$
\boxed{\;m_c = \frac{\hbar^2}{2\pi}\frac{\partial A}{\partial\varepsilon}\;}
$$

을 얻는다. 이것을 **사이클로트론 질량**이라 한다. 자유 전자이면 디딤 예제 4에서 $m_c = m_e$ 로 돌아간다. 유효 질량이 방향마다 다른 띠라면 $m_c$ 는 궤도에 따라, 곧 자기장 방향에 따라 달라진다. 주축 질량이 $m_t, m_t, m_l$ 인 회전 타원체 골짜기에서 자기장이 긴 축과 각 $\theta$ 를 이루면

$$
m_c(\theta) = m_t\sqrt{\frac{m_l}{m_l\cos^2\theta + m_t\sin^2\theta}}
$$

이다($\theta = 0$ 이면 $m_t$, $\theta = 90°$ 이면 $\sqrt{m_tm_l}$. 유도는 문제 16).

#### 사이클로트론 공명 — 유효 질량을 직접 재기

시료에 자기장을 걸고 마이크로파를 비추면, 진동수가 $\omega_c = eB/m_c$ 와 같을 때 운반자가 에너지를 흡수한다. 공명이 날카로우려면 한 바퀴를 도는 동안 산란되지 않아야 하므로($\omega_c\tau \gg 1$), 순수한 결정을 액체 헬륨 온도로 식혀 잰다. 반도체에서는 그 온도에서 운반자가 없으므로 빛을 비춰 전자와 양공을 만든다.

| 결정 | 전도띠 골짜기 | 전자 $m_l$, $m_t$ (약, $m_e$ 단위) | 양공(무거운·가벼운, 약) |
|---|---|---|---|
| 규소 | ⟨100⟩ 방향 6개 | 0.92, 0.19 | 0.5, 0.16 |
| 저마늄 | ⟨111⟩ 방향 L 점(4개) | 1.6, 0.082 | 0.3, 0.044 |

1950년대에 이 측정으로 규소·저마늄의 전도띠가 영역 중심이 아니라 여러 개의 타원체 골짜기로 되어 있다는 것이 밝혀졌다. 같은 방향의 자기장에서도 골짜기마다 $\theta$ 가 달라 공명선이 여러 개로 갈라지기 때문이다. 양공에서는 무겁고 가벼운 두 띠의 공명이 따로 보인다. 금속에서는 마이크로파가 표피 깊이까지만 들어가므로 자기장을 표면에 나란히 거는 특수한 배치를 쓴다.

#### 예제 12 — 규소의 사이클로트론 공명

규소 전자($m_l = 0.92m_e$, $m_t = 0.19m_e$)에 진동수 24 GHz 의 마이크로파를 비추고 자기장을 [100] 방향으로 건다. 공명 자기장을 모두 구하시오.

**풀이** [100] 에 나란한 골짜기 2개는 $\theta = 0$ 으로 $m_c = 0.19m_e$, 수직인 골짜기 4개는 $\theta = 90°$ 로 $m_c = \sqrt{0.19\times0.92}\,m_e = 0.418m_e$. 공명 자기장 $B = 2\pi fm_c/e$:

$$
\begin{aligned}
B_1 &= \frac{2\pi(24\times10^9)(0.19)(9.109\times10^{-31})}{1.602\times10^{-19}}\\
&= 0.163\ \mathrm{T},\\
B_2 &= 0.163\times\frac{0.418}{0.19} = 0.358\ \mathrm{T}
\end{aligned}
$$

**점검** 흡수 세기는 골짜기 수에 비례하므로 $B_2$ 의 선이 $B_1$ 의 약 2배이다. 자기장을 [111] 로 돌리면 여섯 골짜기가 모두 $\cos^2\theta = 1/3$ 이 되어 선이 하나($m_c = 0.277m_e$, 0.24 T)로 합쳐진다. **의미** 자유 전자라면 24 GHz 의 공명은 0.86 T 에서 일어난다. 규소에서는 그보다 훨씬 낮은 자기장에서 두 선으로 나뉜다. 공명선의 위치와 갈라짐이 띠 구조의 '지문'이다.

#### ✔ 바로 확인

1. (O/X) 자기장 속 블로흐 전자는 $\mathbf{k}$ 공간에서 에너지가 일정한 곡선을 따라 움직인다.
2. 자유 전자에서 $A(\varepsilon) = 2\pi m_e\varepsilon/\hbar^2$ 일 때 사이클로트론 질량은?
3. 빈칸: 사이클로트론 공명이 날카로우려면 $\omega_c\tau$ 가 1보다 훨씬 (    )야 한다.

<details>
<summary>정답</summary>

1. O — 로런츠 힘은 일을 하지 않으므로 에너지와 $k_\parallel$ 이 보존된다.
2. $m_e$ — $m_c = (\hbar^2/2\pi)(2\pi m_e/\hbar^2)$.
3. 커

</details>

### ⑬ 페르미 면을 재는 법 — 드하스–판알펜 효과와 광전자 분광

#### 드하스–판알펜 진동

순수한 금속을 수 K 로 식히고 센 자기장을 걸면, 자기화가 자기장의 역수 $1/B$ 에 대해 **주기적으로** 진동한다. 이것을 **드하스–판알펜 효과**(de Haas–van Alphen effect)라 한다. 원인은 궤도 운동의 양자화이다. 보어–조머펠트 양자화를 ⑫의 궤도에 적용하면, $\mathbf{k}$ 공간 궤도가 둘러쌀 수 있는 넓이는 띄엄띄엄한 값으로 제한된다(온사거의 결과. $n = 0, 1, 2, \dots$, $\gamma$ 는 0과 1 사이의 상수).

$$
A_n = \left(n + \gamma\right)\frac{2\pi eB}{\hbar}
$$

자유 전자에서 이것은 자기장 속 전자의 양자화된 준위(란다우 준위, 「초전도와 응집 물질의 새 주제」 ⑬)와 같은 내용이다. 허용된 상태들은 $\mathbf{B}$ 방향의 관(tube) 위에 놓이고, $B$ 가 커지면 관이 굵어진다. 관 하나가 페르미 면 밖으로 빠져나갈 때마다 자유 에너지가 출렁이는데, 이웃한 두 관이 같은 페르미 면 단면 $A_\mathrm{F}$ 를 지나는 조건 $A_\mathrm{F} = (n + \gamma)2\pi eB_n/\hbar = (n + 1 + \gamma)2\pi eB_{n+1}/\hbar$ 에서

$$
\boxed{\;\Delta\!\left(\frac{1}{B}\right) = \frac{2\pi e}{\hbar A_\text{ext}} = \frac{1}{F}\;}
$$

를 얻는다. $F \equiv \hbar A_\text{ext}/2\pi e$ 를 진동의 **진동수**(단위 T)라 한다. 페르미 면의 단면은 $k_z$ 마다 다르지만, 여러 단면에서 오는 진동은 위상이 달라 서로 지워지고 단면적이 $k_z$ 에 대해 **극값**(최대·최소)인 곳만 살아남는다. 그래서 측정되는 것은 자기장에 수직한 **극값 단면적** $A_\text{ext}$ 이다. 자기장 방향을 돌려 가며 $A_\text{ext}$ 를 재면 페르미 면의 모양을 3차원으로 재구성할 수 있다. 진폭이 온도에 따라 줄어드는 정도에서는 사이클로트론 질량 $m_c$ 도 얻는다. 진동이 보이려면 $\hbar\omega_c \gtrsim k_\mathrm{B}T$ (준위가 열로 흐려지지 않음)와 $\omega_c\tau \gtrsim 1$ (궤도를 한 바퀴 돎)이 필요하다. 저항에서 보이는 같은 진동을 **슈브니코프–드하스 효과**라 한다.

<!-- fig:solid-5-dhva-principle -->

#### 광전자 분광 — 찬 띠를 직접 그리기

**각분해 광전자 분광**(ARPES)은 광전 효과를 이용해 찬 상태의 $\varepsilon(\mathbf{k})$ 를 직접 잰다. 진동수 $\nu$ 인 빛(자외선·연X선)을 깨끗한 결정 표면에 비추고, 튀어나온 전자의 운동 에너지 $E_\text{kin}$ 과 방출 각 $\theta$ 를 잰다. 에너지 보존과, 표면에 나란한 방향의 병진 대칭에 따른 $\mathbf{k}_\parallel$ 보존에서

$$
\lvert E_B\rvert = h\nu - \phi - E_\text{kin},\qquad \hbar k_\parallel = \sqrt{2m_eE_\text{kin}}\,\sin\theta
$$

이다($E_B$ 는 페르미 준위에서 잰 결합 에너지, $\phi$ 는 일함수). 각과 에너지를 함께 훑으면 $E_B(\mathbf{k}_\parallel)$, 곧 찬 띠의 분산이 그대로 그려지고, $E_B = 0$ 의 세기 지도는 페르미 면의 단면이 된다. 표면에 수직한 $k_\perp$ 는 표면에서 보존되지 않아 빛의 에너지를 바꿔 가며 따로 구한다. 전자가 고체에서 빠져나올 수 있는 깊이가 1 nm 안팎이어서 표면에 아주 민감하므로 초고진공에서 새로 쪼갠 표면을 쓴다. 그래핀의 디랙 원뿔, 고온 초전도체의 페르미 면, 위상 절연체의 표면 상태가 이 방법으로 '눈으로' 확인되었다.

<!-- fig:solid-5-arpes -->

띠와 페르미 면을 재는 세 방법(⑫·⑬)을 견주면 이렇다.

| 방법 | 재는 것과 식 | 얻는 것 | 필요한 조건 |
|---|---|---|---|
| 사이클로트론 공명 | 마이크로파를 흡수하는 자기장, $\omega_c = eB/m_c$ | 사이클로트론 질량 $m_c$ | 순수한 결정, 액체 헬륨 온도, $\omega_c\tau \gg 1$ |
| 드하스–판알펜 효과 | 자기화가 진동하는 $1/B$ 의 주기, $\Delta(1/B) = 2\pi e/\hbar A_\text{ext}$ | 극값 단면적 $A_\text{ext}$, 진폭의 온도 변화에서 $m_c$ | 순수한 금속, 수 K, 센 자기장, $\hbar\omega_c \gtrsim k_\mathrm{B}T$, $\omega_c\tau \gtrsim 1$ |
| 각분해 광전자 분광 | 광전자의 $E_\text{kin}$ 과 $\theta$, $\lvert E_B\rvert = h\nu - \phi - E_\text{kin}$, $\hbar k_\parallel = \sqrt{2m_eE_\text{kin}}\sin\theta$ | 찬 띠의 $E_B(\mathbf{k}_\parallel)$, $E_B = 0$ 의 세기 지도에서 페르미 면의 단면 | 초고진공, 새로 쪼갠 표면 |

#### 예제 13 — 구리의 드하스–판알펜 진동수와 광전자의 $k_\parallel$

(1) 구리의 자유 전자 페르미 구(예제 8, $k_\mathrm{F} = 13.58\ \mathrm{nm^{-1}}$)의 극값 단면적과 진동수 $F$ 를 구하고, 10 T 근처에서 진동 한 주기에 해당하는 자기장 간격 $\Delta B$ 를 구하시오. 목 궤도의 단면적이 배의 약 1/27 이면 그 진동수는? (2) 헬륨 방전등($h\nu = 21.2\ \mathrm{eV}$)으로 일함수 4.5 eV 인 시료를 쬐어 결합 에너지 0.5 eV 인 상태에서 나온 전자를 $\theta = 20°$ 에서 검출하였다. $k_\parallel$ 을 구하시오.

**풀이**
(1) $A = \pi k_\mathrm{F}^2 = \pi(1.358\times10^{10})^2 = 5.80\times10^{20}\ \mathrm{m^{-2}}$. $F = \dfrac{\hbar A}{2\pi e} = \dfrac{(1.055\times10^{-34})(5.80\times10^{20})}{2\pi(1.602\times10^{-19})} = 6.1\times10^4\ \mathrm{T}$. $\Delta(1/B) = 1/F$ 이므로 $\Delta B \approx B^2/F = 100/6.1\times10^4 = 1.6\times10^{-3}\ \mathrm{T}$. 목 궤도는 $F/27 \approx 2.2\times10^3\ \mathrm{T}$.
(2) $E_\text{kin} = 21.2 - 4.5 - 0.5 = 16.2\ \mathrm{eV}$. $k_\parallel = \dfrac{\sqrt{2m_eE_\text{kin}}}{\hbar}\sin\theta = (0.5123\ \mathrm{\mathring{A}^{-1}})\sqrt{16.2}\times\sin20° = 0.705\ \mathrm{\mathring{A}^{-1}}$.

**점검** 실측한 구리의 배 진동수도 약 $6\times10^4\ \mathrm{T}$ 로 자유 전자 어림과 몇 % 안에서 맞는다. (2)의 $k_\parallel$ 은 격자 상수 3.6 Å 인 결정의 영역 경계 $\pi/a = 0.87\ \mathrm{\mathring{A}^{-1}}$ 보다 조금 작다. 각을 수십 도 훑으면 영역 전체를 볼 수 있다는 뜻이다. **의미** 10 T 에서 자기장을 1.6 mT 바꿀 때마다 한 번 진동하므로 아주 고른 자기장과 정밀한 측정이 필요하지만, 진동수 하나가 페르미 면 단면적을 0.1 % 정밀도로 알려 준다. 페르미 면의 모양 대부분이 이렇게 측정되었다.

#### ✔ 바로 확인

1. (O/X) 드하스–판알펜 진동은 자기장 $B$ 에 대해 일정한 간격으로 되풀이된다.
2. 빈칸: 드하스–판알펜 진동의 주기가 알려 주는 것은 자기장에 수직한 페르미 면의 (    ) 단면적이다.
3. 각분해 광전자 분광에서 보존되는 운동량 성분은 무엇이고, 그 까닭은?

<details>
<summary>정답</summary>

1. X — $1/B$ 에 대해 주기적이다.
2. 극값(최대·최소)
3. 표면에 나란한 성분 $\mathbf{k}_\parallel$ — 표면에 나란한 방향으로는 병진 대칭이 남아 있기 때문이다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 결정 운동량 $\hbar\mathbf{k}$ 는 전자의 운동량이다 | 블로흐 상태는 $\hat{\mathbf{p}}$ 의 고유 상태가 아니고, $\mathbf{k}$ 는 $\mathbf{G}$ 만큼 정해지지 않는다 | $\langle\hat{\mathbf{p}}\rangle = m_e\nabla_\mathbf{k}\varepsilon/\hbar$. $\hbar\mathbf{k}$ 는 바깥 힘에만 반응하는 '이름표'이다(①, ⑨) |
| 전자는 이온에 부딪혀 저항이 생긴다 | 완전한 주기 격자의 블로흐 상태는 정상 상태이다 | 저항은 주기성을 깨는 포논·불순물·결함에서 생긴다(①) |
| 원자당 전자가 짝수인 결정은 절연체이다 | 세포당 원자 수를 빠뜨렸거나, 띠의 겹침을 무시했다 | 세포당 짝수는 필요조건일 뿐이다. 마그네슘·아연은 띠가 겹쳐 금속, 비스무트는 반금속(⑦) |
| 유효 질량은 전자의 실제 질량이 바뀐 것이며 언제나 양수이다 | 유효 질량은 띠의 곡률로 정의된 양이다 | 방향마다 다를 수 있고(텐서), 띠 꼭대기에서는 음수이다(③, ⑨) |
| 양공은 빠진 전자와 반대 방향으로 움직인다 | 파수의 부호와 속도의 부호를 섞었다 | $\mathbf{k}_h = -\mathbf{k}_e$ 이지만 $\mathbf{v}_h = \mathbf{v}(\mathbf{k}_e)$ 로 속도는 같다. 전하 $+e$, 질량 $-m_e^*$ (⑩) |
| 띠틈은 퍼텐셜이 아주 세야만 열린다 | 약한 퍼텐셜도 영역 경계의 축퇴를 1차로 푼다 | 틈은 $2\lvert U_\mathbf{G}\rvert$ 로 퍼텐셜에 비례해 곧바로 열린다. 다만 2·3차원에서 **전체** 틈이 생기려면 충분히 세야 한다(③, ④) |
| 일정한 전기장 속 전자는 한없이 가속된다 | 띠의 에너지는 위로 막혀 있다 | 산란이 없으면 블로흐 진동, 산란이 잦으면 일정한 표류(⑪) |
| 드하스–판알펜 진동은 페르미 면의 부피를 준다 | 위상이 다른 단면들의 기여는 지워진다 | 자기장에 수직한 **극값 단면적**을 준다(⑬) |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다.

### 대학원 과목·연구 분야와의 연결

| 대학원 과목·분야 | 이어지는 내용 |
|---|---|
| 고급 고체물리·응집 물질 이론 | 와니어 함수, $\mathbf{k}\cdot\mathbf{p}$ 이론, 스핀–궤도 결합이 있는 띠, 군론으로 본 띠의 축퇴 |
| 전자 구조 계산 | 밀도 범함수 이론과 유사 퍼텐셜·평면파 계산, 준입자 보정 |
| 위상 물질 | 베리 위상과 체른 수, 위상 절연체·바일 반금속(「초전도와 응집 물질의 새 주제」 맛보기의 다음 단계) |
| 강한 상관 전자계 | 허버드 모형, 모트 전이, 무거운 페르미온, 고온 초전도 |

### 맛보기 ① 베리 곡률과 이상 속도

⑨의 $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$ 는 완전하지 않다. 블로흐 함수 $u_{n\mathbf{k}}$ 가 $\mathbf{k}$ 에 따라 '비틀리는' 정도를 나타내는 **베리 곡률** $\boldsymbol{\Omega}_n(\mathbf{k})$ 가 있으면 속도에 $-\dot{\mathbf{k}}\times\boldsymbol{\Omega}_n$ 이 더해진다. 전기장만 걸어도 전기장에 수직한 속도가 생겨, 자기장 없이도 홀 전압이 나타날 수 있다(이상 홀 효과). 시간 반전과 반전 대칭이 모두 있으면 $\boldsymbol\Omega = 0$ 이라 이 단원에서는 보이지 않았다. 영역 전체에서 베리 곡률을 적분한 값은 정수(체른 수)여서 양자 홀 효과의 정수가 여기서 나온다.

### 맛보기 ② 제너 터널링과 에사키–추 음미분 저항

전기장이 아주 세면 전자가 블로흐 진동 대신 띠틈을 터널링해 위 띠로 건너간다(**제너 터널링**). 확률은 대략 $\exp(-\text{상수}\times E_g^{3/2}\sqrt{m^*}/\hbar eE)$ 로 틈이 작고 전기장이 셀수록 커지며, 제너 다이오드의 원리가 된다. 한편 산란 시간 $\tau$ 가 있는 작은 띠에서 표류 속도를 계산하면 $v_d \propto \omega_B\tau/[1 + (\omega_B\tau)^2]$ 이다. $\omega_B\tau > 1$ 이면 전기장을 키울수록 전류가 **줄어드는** 음미분 저항이 생기며(에사키–추), 이것이 초격자 발진기의 원리이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 띠 계산 | 두 파동 근사, 최근접 꽉 묶음 | 평면파·유사 퍼텐셜·밀도 범함수 계산 |
| 전자의 운동 | $\mathbf{v} = \nabla\varepsilon/\hbar$, $\hbar\dot{\mathbf{k}} = \mathbf{F}$ | 베리 곡률의 이상 속도, 볼츠만 수송 방정식 |
| 상호작용 | 평균장 속의 한 전자 | 페르미 액체, 모트·허버드 물리, 준입자 수명 |
| 측정 | 사이클로트론 공명, 드하스–판알펜, 광전자 분광 개관 | 리프시츠–코세비치 해석, 스핀 분해·시간 분해 광전자 분광 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 연구·산업 사례

| 사례 | 원리 | 어디에 쓰이나 |
|---|---|---|
| 변형 실리콘 트랜지스터 | 규소 전도띠의 여섯 골짜기는 유효 질량이 방향마다 다르다(⑫). 결정을 살짝 늘이거나 누르면 골짜기 에너지가 갈라져 가벼운 골짜기에 전자가 몰린다 | 최신 트랜지스터 채널에 1 % 안팎의 변형을 걸어 이동도를 높인다. 띠 구조가 소자 설계의 매개변수가 되었다 |
| 광전자 분광으로 찾는 신물질 | ARPES는 찬 띠의 $\varepsilon(\mathbf{k})$ 와 페르미 면을 직접 그린다(⑬) | 그래핀의 디랙 원뿔, 위상 절연체의 표면 상태, 고온 초전도체의 틈을 확인. 방사광 가속기 빔라인이 양자 물질 연구의 핵심 장비이다 |
| 초격자와 테라헤르츠 소자 | 주기 수 nm 의 초격자가 좁은 작은 띠를 만들어 블로흐 진동을 테라헤르츠로 끌어내린다(⑪) | 양자 우물 부띠(subband) 사이 전이를 쓰는 양자 폭포 레이저는 중적외선~테라헤르츠 광원으로 기체 분석·보안 검색에 쓰인다 |
| 광격자 원자로 재는 미세 구조 상수 | 광격자 속 원자는 블로흐 진동 한 번마다 정확히 $2\hbar k_\text{L}$ ($k_\text{L}$ 은 레이저 파수)의 운동량을 받는다 | 수백 번의 블로흐 진동으로 루비듐 원자의 $h/m_\text{Rb}$ 를 재어 미세 구조 상수를 $10^{-10}$ 수준으로 결정하였다. 정밀 중력 측정에도 쓰인다 |

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 반도체 소자 연구원 | 띠 구조·유효 질량을 고려한 채널 소재·변형 설계 | 물리학과, 전자공학과, 재료공학과 |
| 계산 재료 과학자 | 밀도 범함수 계산으로 새 물질의 띠 구조·페르미 면 예측 | 물리학과, 화학과, 재료공학과 |
| 양자 기술 연구원 | 광격자 원자 시계·원자 간섭계·양자 시뮬레이터 | 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 중심 방정식을 대각화하여 두 극한 잇기

**목표** 평면파 기저로 1차원 띠 구조를 계산하고, 두 파동 근사(③)와 꽉 묶음 근사(⑤)가 각각 맞는 범위를 확인한다.

**준비물** python(numpy, matplotlib) 또는 행렬 대각화가 되는 계산 도구

**과정**
1. 단위를 $a = 1$, $E_1 = \hbar^2(\pi/a)^2/2m_e = 1$ 로 둔다. 평면파 $G_m = 2\pi m$ ($m = -10, \dots, 10$)로 21×21 행렬을 만든다. 대각 원소는 $(k - G_m)^2/\pi^2$, $\lvert m - m'\rvert = 1$ 인 비대각 원소는 $U$ 이다($U(x) = 2U\cos 2\pi x$).
2. $k$ 를 $-\pi$ 에서 $\pi$ 까지 200 점으로 나누어 `numpy.linalg.eigvalsh` 로 고유값을 구하고, 아래 띠 4개를 그린다.
3. $U = -0.1, -0.3, -1, -3, -10$ 에 대해 첫째 띠틈(수치)과 $2\lvert U\rvert$ 를 비교하고, 첫째 띠의 너비를 기록한다.
4. $\lvert U\rvert$ 가 큰 경우 첫째 띠를 $\varepsilon_0 - 2t\cos k$ 꼴에 맞추어 $t$ 를 구하고, $U$ 가 커질수록 $t$ 가 어떻게 줄어드는지 본다.

**결과 기록**

| $U$ ($E_1$ 단위) | 첫째 띠틈(수치) | $2\lvert U\rvert$ | 첫째 띠 너비 | 코사인 맞춤의 $t$ |
|---|---|---|---|---|
| −0.1 | | | | |
| −1 | | | | |
| −10 | | | | |

**생각해 보기**
1. 두 파동 근사의 틈 $2\lvert U\rvert$ 는 $\lvert U\rvert$ 가 $E_1$ 의 몇 배쯤일 때부터 어긋나는가? 버린 평면파로 설명하고, 퍼텐셜이 아주 센 극한에서 띠가 좁아지는 모습을 '이웃 우물 사이의 터널링'으로 설명해 보자.

### 활동 B. (계산 실습) 정사각 격자의 상태 밀도와 사이클로트론 질량

**목표** 꽉 묶음 정사각 격자의 판 호브 특이점과, 사이클로트론 질량이 전자 궤도와 양공 궤도에서 부호를 바꾸는 것을 수치로 확인한다.

**과정**
1. $t = 1$, $a = 1$ 로 두고 영역을 $400\times400$ 점으로 나누어 $\varepsilon = -2(\cos k_x + \cos k_y)$ 를 계산한다. 히스토그램으로 상태 밀도를 그리고 $\varepsilon = 0$ 근처를 $\frac{1}{2\pi^2}\ln(16/\lvert\varepsilon\rvert)$ 와 비교한다.
2. 각 에너지 $\varepsilon$ 에서 $\varepsilon(\mathbf{k}) < \varepsilon$ 인 점의 비율로 넓이 $A(\varepsilon)$ 를 구한다.
3. 수치 미분으로 $m_c \propto dA/d\varepsilon$ 을 구해 $\varepsilon$ 에 대해 그린다. ($\Gamma$ 를 둘러싼 전자 궤도와 M 을 둘러싼 양공 궤도를 구별하려면 $\varepsilon > 0$ 에서는 빈 넓이 $A_h = (2\pi)^2 - A$ 를 쓴다.)

**결과 기록**

| $\varepsilon/t$ | $-3.5$ | $-2$ | $-0.5$ | $+0.5$ | $+2$ | $+3.5$ |
|---|---|---|---|---|---|---|
| $m_c/(\hbar^2/2ta^2)$ | | | | | | |

**생각해 보기**
1. 띠 바닥과 꼭대기 근처에서 $m_c$ 는 ⑥의 유효 질량과 맞는가? $\varepsilon \to 0$ 에서 $m_c$ 가 어떻게 되는지 판 호브 특이점과 관련지어 설명해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 원자 2000개가 간격 $a = 0.50\ \mathrm{nm}$ 로 고리를 이룬 1차원 결정이 있다. (1) 허용되는 $k$ 의 간격과 첫째 영역 안의 $k$ 개수, (2) $k = 2.6\pi/a$ 와 같은 상태의 첫째 영역 파수, (3) 띠 하나에 들어가는 전자 수를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $6.28\times10^{-3}\ \mathrm{nm^{-1}}$, 2000개 (2) $0.6\pi/a$ (3) 4000개

(1) 주기 경계 조건 $e^{ikNa} = 1$ 에서 $\Delta k = 2\pi/Na = 2\pi/(1000\ \mathrm{nm})$. 영역 너비 $2\pi/a$ 를 나누면 $N = 2000$ 개. (2) $2\pi/a$ 를 뺀다. (3) 스핀 2 × 2000.

</details>

**2.** 1차원 결정의 영역 경계 $k = \pi/a$ 에서 띠틈 0.80 eV 를 재었다. (1) 두 파동 근사로 $\lvert U_{2\pi/a}\rvert$ 를 구하시오. (2) 이온이 전자를 끌어당길 때 틈 아래 띠 꼭대기의 상태는 전하를 어디에 모으는가? (3) 틈 가운데의 에너지는 자유 전자 에너지 $E_1$ 과 어떤 관계인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.40 eV (2) 이온 위 (3) 같다

(1) $E_g = 2\lvert U\rvert$. (2) $U_G < 0$ 이면 $\cos(\pi x/a)$ 정상파가 $\langle U\rangle = U_G < 0$ 으로 낮다. (3) 두 에너지가 $E_1 \pm \lvert U\rvert$ 이므로 틈의 가운데가 $E_1$ 이다(평균 퍼텐셜 $U_0 = 0$ 으로 둔 경우).

</details>

**3.** 간격 $a = 0.30\ \mathrm{nm}$ 인 사슬의 꽉 묶음 $s$ 띠 너비가 2.4 eV 이다. 건너뛰기 적분, 띠 바닥의 유효 질량, 최대 군속도를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $t = 0.60\ \mathrm{eV}$, $m^* = 0.71m_e$, $v_\text{max} = 5.5\times10^5\ \mathrm{m/s}$

$t = W/4$. $m^*/m_e = 0.03810/(0.60\times0.30^2) = 0.706$. $v_\text{max} = 2ta/\hbar = 2(0.60)(0.30\times10^{-9})/6.582\times10^{-16} = 5.47\times10^5\ \mathrm{m/s}$ ($k = \pi/2a$).

</details>

**4.** 기본 단위 세포당 원자가 전자 수를 세어 띠 이론이 '반드시 금속'이라고 말할 수 있는 것을 모두 고르시오. (가) 리튬(체심 입방) (나) 베릴륨(육방 조밀) (다) 갈륨 비소(섬아연석) (라) 알루미늄(면심 입방) (마) 비스무트(세포당 원자 2개)

<details>
<summary>정답 및 해설</summary>

**정답** (가), (라)

리튬 1, 알루미늄 3 으로 홀수이다. 베릴륨 4, 갈륨 비소 8, 비스무트 10 은 짝수여서 띠의 겹침을 따져야 한다. 실제로 베릴륨은 금속, 비스무트는 반금속, 갈륨 비소는 반도체이다.

</details>

**5.** 예제 5의 사슬($t = 0.750\ \mathrm{eV}$, $a = 0.250\ \mathrm{nm}$)이 꽉 찼는데 $k_e = 0.8\pi/a$ 의 전자가 하나 빠졌다. 양공의 파수, 속도, 유효 질량, 전하를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $k_h = -0.8\pi/a$, $v_h = +3.3\times10^5\ \mathrm{m/s}$, $m_h^* = +1.00m_e$, $+e$

$v_h = v(k_e) = (2ta/\hbar)\sin(0.8\pi) = 5.70\times10^5\times0.588$. $m_e^* = 0.813m_e/\cos(0.8\pi) = -1.00m_e$ 이므로 $m_h^* = +1.00m_e$.

</details>

### 응용

**6.** 정사각 격자 꽉 묶음 띠($t = 0.30\ \mathrm{eV}$, $a = 0.40\ \mathrm{nm}$)에 대하여 (1) 그림의 $\Gamma$, X, M 점의 에너지($\varepsilon_0$ 기준)와 띠 너비, (2) $\Gamma$ 점과 M 점의 유효 질량, (3) X 점의 역유효 질량 텐서를 구하시오.

<!-- fig:solid-5-q-square-bz -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-1.20$, $0$, $+1.20\ \mathrm{eV}$, 너비 2.40 eV (2) $\Gamma$: $+0.79m_e$, M: $-0.79m_e$ (3) $\frac{2ta^2}{\hbar^2}\mathrm{diag}(-1, +1)$

(1) $-4t$, $0$, $+4t$. (2) $m^* = \hbar^2/2ta^2 = 0.03810/(0.30\times0.16)\,m_e = 0.794m_e$, M 에서는 곡률이 반대. (3) 예제 9와 같다 — 안장점.

</details>

**7.** 주기 6.0 nm, 작은 띠 너비 30 meV 인 초격자에 $5.0\ \mathrm{kV/cm}$ 의 전기장을 건다. (1) 블로흐 주기와 진동수, (2) 실공간 왕복 길이, (3) 산란 시간이 0.50 ps 일 때 $\omega_B\tau$ 를 구하고 진동을 관측할 수 있는지 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 1.4 ps, 0.73 THz (2) 60 nm (3) 2.3, 관측할 수 있다(한 주기가 채 못 되어 잦아드는, 감쇠가 심한 진동)

(1) $eEd = (5.0\times10^5)(6.0\times10^{-9})\ \mathrm{eV} = 3.0\ \mathrm{meV}$, $T_B = 4.136\times10^{-15}/0.0030 = 1.38\times10^{-12}\ \mathrm{s}$. (2) $W/eE = 0.030/5.0\times10^5\ \mathrm{m} = 60\ \mathrm{nm}$ (주기 10개). (3) $\omega_B\tau = 2\pi\tau/T_B = 2.28 > 1$. 다만 $\tau/T_B = 0.36$ 이라 산란 전에 한 주기를 다 돌지는 못한다.

</details>

**8.** 규소 전자($m_l = 0.92m_e$, $m_t = 0.19m_e$)의 사이클로트론 공명을 24 GHz 에서 재는데 자기장을 [110] 방향으로 건다. 골짜기마다 $\theta$ 를 구하고 공명선의 수, 공명 자기장, 세기의 비를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 두 선: 0.21 T (골짜기 4개), 0.36 T (골짜기 2개), 세기 비 약 2 : 1

[100]·[010] 골짜기(4개)는 $\cos\theta = 1/\sqrt2$ 로 $m_c = 0.19\sqrt{0.92/(0.46 + 0.095)} = 0.245m_e$, [001] 골짜기(2개)는 $\theta = 90°$ 로 $m_c = 0.418m_e$. $B = 2\pi fm_c/e$ 에서 0.210 T, 0.358 T.

</details>

**9.** 은 단결정의 드하스–판알펜 측정에서 [111] 방향 자기장의 가장 큰 진동 성분(배 궤도)이 $1/B$ 가 $0.100000$ 에서 $0.100213\ \mathrm{T^{-1}}$ 로 바뀌는 동안 정확히 10번 진동하였다(모의 자료, 아래 그림). (1) 진동수 $F$ 와 극값 단면적을 구하시오. (2) 자유 전자 모형(면심 입방, $a = 0.4086\ \mathrm{nm}$, 원자가 전자 1개)의 값과 비교하시오.

<!-- fig:solid-5-q-dhva-data -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $F = 4.69\times10^4\ \mathrm{T}$, $A = 4.48\times10^{20}\ \mathrm{m^{-2}}$ (2) 자유 전자 값 $4.54\times10^{20}\ \mathrm{m^{-2}}$ 보다 약 1 % 작다

(1) $\Delta(1/B) = 2.13\times10^{-5}\ \mathrm{T^{-1}}$, $F = 1/\Delta(1/B)$. $A = 2\pi eF/\hbar = 2\pi(1.602\times10^{-19})(4.69\times10^4)/1.055\times10^{-34}$. (2) $k_\mathrm{F} = (12\pi^2)^{1/3}/a = 12.02\ \mathrm{nm^{-1}}$, $\pi k_\mathrm{F}^2 = 4.54\times10^{20}\ \mathrm{m^{-2}}$. 은의 배 궤도는 거의 자유 전자 구이다.

</details>

### 융합·서술형

**10. [물리화학 연계]** 폴리아세틸렌은 탄소 사슬에 π 전자가 탄소마다 1개씩 있다. (1) 모든 결합이 같다면(휘켈 $\beta$ 하나) 띠 이론은 이 사슬을 금속으로 예측함을 보이시오. (2) 실제로는 단일·이중 결합이 번갈아 건너뛰기 적분이 $t_1 = 2.8\ \mathrm{eV}$, $t_2 = 2.1\ \mathrm{eV}$ (모형 값)로 교대한다. 단위 세포가 탄소 2개가 될 때 두 띠가 $\varepsilon = \pm\lvert t_1 + t_2e^{iKb}\rvert$ ($b$ 는 새 주기, $\varepsilon_0 = 0$)임을 이용해 띠틈을 구하고 흡수 끝 파장을 어림하시오. (3) 물리화학 「다전자 원자와 화학 결합」에서 긴 폴리엔의 흡수 파장이 한없이 길어지지 않은 까닭과 연결하여 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 반 채움 (2) $E_g = 2\lvert t_1 - t_2\rvert = 1.4\ \mathrm{eV}$, 약 890 nm (3) 서술

(1) 세포당 전자 1개(홀수)이므로 띠가 반만 차고 페르미 준위가 띠 한가운데에 있다 — 금속.
(2) 세포당 전자 2개가 되어 아래 띠가 꽉 찬다. $\lvert t_1 + t_2e^{iKb}\rvert$ 의 최솟값은 $Kb = \pi$ 에서 $\lvert t_1 - t_2\rvert = 0.70\ \mathrm{eV}$ 이므로 두 띠 사이 틈은 1.40 eV, $\lambda = 1240/1.40 = 886\ \mathrm{nm}$.
(3) **예시 답안** 휘켈 근사에서 사슬이 길어지면 HOMO–LUMO 간격이 0으로 가지만, 실제로는 결합 교대가 단위 세포를 두 배로 만들어 영역 경계에 틈 $2\lvert t_1 - t_2\rvert$ 를 연다. 그래서 긴 폴리엔의 흡수 파장은 유한한 값에 머문다. 반 채움 1차원 금속이 격자를 스스로 일그러뜨려 절연체가 되는 이 현상을 파이얼스 불안정성이라 한다.

**채점 포인트** ① 홀짝으로 금속 판정 ② 세포 배가와 틈 $2\lvert t_1 - t_2\rvert$ 계산 ③ 휘켈의 결합 교대와의 연결

</details>

**11. [수송 연계]** 「금속의 자유 전자 모형」은 액체 헬륨 온도의 순수한 구리에서 전자가 원자 수만 개를 지나도록 부딪히지 않는다는 것을 설명하지 못했다. 블로흐 정리로 이 사실을 설명하고, 실제 금속의 비저항이 '온도에 비례하는 부분 + 온도에 무관한 부분'으로 나뉘는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 서술

**예시 답안** 완전한 주기 격자에서 전자의 고유 상태는 블로흐 상태 $e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}$ 로, 이온의 퍼텐셜이 이미 들어간 정상 상태이다. 따라서 주기적으로 늘어선 이온 자체는 전자를 흩지 않으며, 전자는 군속도 $\nabla_\mathbf{k}\varepsilon/\hbar$ 로 영원히 움직인다. 흩어짐은 주기성을 깨는 것에서만 생긴다. 열로 생긴 격자 진동(포논)은 높은 온도에서 그 수가 온도에 비례하므로 비저항의 온도 비례 부분을 만들고, 불순물과 결함은 온도와 무관한 잔류 비저항을 만든다. 두 기여가 독립이면 흩어짐 비율이 더해진다(매티슨 규칙). 순수한 구리를 식히면 포논이 사라지고 불순물이 적어 평균 자유 거리가 원자 간격의 수만 배까지 길어진다.

**채점 포인트** ① 블로흐 상태는 주기 퍼텐셜에서 흩어지지 않음 ② 흩어짐의 원인 = 주기성의 깨짐 ③ 포논(온도 의존)과 불순물(잔류)의 분리

</details>

### 실력 다지기

**12.** 정사각 격자에서 세포당 전자가 3개이다. 빈 격자 근사로 (1) $k_\mathrm{F}a$ 를 구하고, (2) 몇 번째 띠까지 전자가 들어가는지, 각 띠의 페르미 면이 전자 면인지 양공 면인지 판정하시오. (3) 첫째 띠의 빈 부분 넓이가 영역의 0.1 % 라면 둘째 띠의 찬 부분은 영역의 몇 % 인가? 아래 그림은 확장 영역의 경계이다.

<!-- fig:solid-5-q-zones-extended -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 4.342 (2) 첫째·둘째 띠. 첫째 띠는 꼭짓점 근처의 작은 양공 면, 둘째 띠는 전자 면 (3) 약 50.1 %

(1) $\sqrt{6\pi}$. (2) 변의 가운데 $\pi = 3.14$ 는 넘고, 첫째 영역의 꼭짓점 $\sqrt2\pi = 4.443$ (셋째 영역이 시작하는 가장 가까운 점)에는 못 미친다. 셋째 띠는 비고, 첫째 띠는 꼭짓점 근처에 작은 빈 주머니가 남는다(M 점을 둘러싼 양공 면). 둘째 띠는 일부만 차서 전자 면이다. (3) 전체 찬 넓이는 세포당 전자 3개 = 영역의 1.5 배. 첫째 띠가 99.9 % 이므로 둘째 띠는 $150 - 99.9 = 50.1\ \%$.

</details>

**13.** 면심 입방 격자의 꽉 묶음 $s$ 띠 $\varepsilon = \varepsilon_0 - 4t\big(\cos\tfrac{k_xa}{2}\cos\tfrac{k_ya}{2} + \cos\tfrac{k_ya}{2}\cos\tfrac{k_za}{2} + \cos\tfrac{k_za}{2}\cos\tfrac{k_xa}{2}\big)$ 에서 (1) $\Gamma$, X $\tfrac{2\pi}{a}(1, 0, 0)$, L $\tfrac{2\pi}{a}(\tfrac12, \tfrac12, \tfrac12)$, W $\tfrac{2\pi}{a}(1, \tfrac12, 0)$ 의 에너지를 구하고, (2) 띠 너비를 $2zt$ 와 비교하여 차이의 까닭을 서술하시오. (3) 띠 바닥의 유효 질량을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\varepsilon_0 - 12t$, $\varepsilon_0 + 4t$, $\varepsilon_0$, $\varepsilon_0 + 4t$ (2) $16t < 24t$ (3) $\hbar^2/2ta^2$

(1) X: 코사인이 $(-1, 1, 1)$ 이라 괄호는 $-1 + 1 - 1 = -1$. L: 모두 $\cos(\pi/2) = 0$. W: $(-1, 0, 1)$ 이라 $0 + 0 - 1 = -1$. (2) 꼭대기가 $+12t$ 가 되려면 12 이웃 모두와 위상이 반대여야 하는데, 면심 입방에서는 서로 이웃인 세 원자가 삼각형을 이루어 셋이 서로 반대 위상일 수 없다(쩔쩔맴). (3) $\cos x \approx 1 - x^2/2$ 로 전개하면 $\varepsilon \approx \varepsilon_0 - 12t + ta^2k^2$.

</details>

**14.** 어떤 금속의 [100] 방향 띠를 헬륨 방전등($h\nu = 21.2\ \mathrm{eV}$, 일함수 4.5 eV)으로 각분해 광전자 분광하여 다음 모의 자료를 얻었다(아래 그림은 측정 배치). 각 점의 $k_\parallel$ 과 $E_B$ 를 구하고, 띠 $E_B(k) = -E_0 + \hbar^2k^2/2m^*$ 에 맞추어 $E_0$, $m^*$, 페르미 파수 $k_\mathrm{F}$ 를 구하시오.

| 방출 각 $\theta$ | 0° | 4° | 8° | 12° |
|---|---|---|---|---|
| $E_\text{kin}$ (eV) | 15.700 | 15.764 | 15.958 | 16.287 |

<!-- fig:solid-5-q-arpes-setup -->

<details>
<summary>정답 및 해설</summary>

**정답** $E_0 = 1.00\ \mathrm{eV}$, $m^* \approx 1.2m_e$, $k_\mathrm{F} \approx 0.56\ \mathrm{\mathring{A}^{-1}}$

$E_B = E_\text{kin} - (h\nu - \phi) = E_\text{kin} - 16.7$: $-1.000, -0.936, -0.742, -0.413\ \mathrm{eV}$. $k_\parallel = 0.5123\sqrt{E_\text{kin}}\sin\theta$: $0, 0.142, 0.285, 0.430\ \mathrm{\mathring{A}^{-1}}$. $\theta = 0$ 에서 $E_0 = 1.00\ \mathrm{eV}$. $E_B + E_0 = \hbar^2k^2/2m^*$ 에서 $m^*/m_e = 0.03810k^2/(E_B + E_0)$ ($k$ 는 nm⁻¹): 12° 점에서 $0.03810\times18.48/0.587 = 1.20$, 다른 점도 1.2. $k_\mathrm{F} = \sqrt{E_0m^*/(\hbar^2/2m_e)} = \sqrt{1.00\times1.2/0.03810} = 5.6\ \mathrm{nm^{-1}}$. 페르미 준위를 지나는 방출 각은 약 15.5°이다.

</details>

### 도전

**15. [실험 설계·오류 찾기]** 흑연 시료가 반금속인지 띠틈이 아주 좁은 반도체인지 가리려 한다. 한 학생이 "흑연은 원자당 전자 4개로 짝수이므로 절연체이고, 상온에서 전기가 통하는 것은 불순물 때문"이라고 썼다. (1) 학생의 논리에서 잘못된 곳 두 가지를 지적하시오. (2) 두 가능성을 가릴 실험 두 가지와 각 경우 예상되는 결과를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 서술

(1) 첫째, 홀짝은 **기본 단위 세포**당 전자 수로 세어야 하고(흑연은 세포당 원자 4개, 전자 16개), 짝수라는 것은 절연체의 필요조건일 뿐이다. 띠가 겹치면 짝수여도 금속·반금속이다. 둘째, 불순물만으로 상온 전도를 설명하려면 그 농도와 온도 의존을 확인해야 하는데, 이를 따지지 않았다.
(2) **예시 답안** ① 비저항의 온도 의존: 반도체라면 저온으로 갈수록 운반자가 $e^{-E_g/2k_\mathrm{B}T}$ 로 사라져 비저항이 지수적으로 커지고, 반금속이라면 운반자 수가 거의 일정해 저온에서도 유한하다(포논이 줄어 오히려 작아질 수 있다). ② 저온 양자 진동(슈브니코프–드하스·드하스–판알펜): 반금속이면 0 K 근처에서도 전자·양공 주머니의 작은 페르미 면이 있어 $1/B$ 주기 진동이 두 진동수로 보이고, 반도체라면 페르미 면이 없어 진동이 없다. (홀 계수의 자기장 의존으로 전자·양공 두 운반자를 확인하거나, 광전자 분광으로 띠의 겹침을 직접 볼 수도 있다.)

**채점 포인트** ① 기본 단위 세포 기준의 홀짝 ② 짝수는 필요조건, 띠 겹침 ③ 온도 의존으로 가르는 논리 ④ 페르미 면의 유무를 재는 실험

</details>

**16. [유도]** 회전 타원체 골짜기 $\varepsilon = \dfrac{\hbar^2(k_x^2 + k_y^2)}{2m_t} + \dfrac{\hbar^2k_z^2}{2m_l}$ 에 자기장이 $z$ 축과 각 $\theta$ 를 이루며 걸려 있다(아래 그림). (1) $\theta = 0$ 과 $90°$ 에서 $m_c = (\hbar^2/2\pi)\partial A/\partial\varepsilon$ 을 직접 계산하시오. (2) 일반 $\theta$ 에서 $m_c = m_t\sqrt{m_l/(m_l\cos^2\theta + m_t\sin^2\theta)}$ 임을 보이시오. (3) 저마늄($m_l = 1.6m_e$, $m_t = 0.082m_e$, 골짜기는 ⟨111⟩ 방향)에서 자기장이 [111] 일 때 나타나는 공명선의 사이클로트론 질량을 구하시오.

<!-- fig:solid-5-q-ellipsoid-section -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $m_t$, $\sqrt{m_tm_l}$ (2) 유도 (3) $0.082m_e$ (골짜기 하나), $0.21m_e$ (나머지 셋)

(1) $\theta = 0$: 단면은 반지름 $\sqrt{2m_t\varepsilon}/\hbar$ 인 원, $A = 2\pi m_t\varepsilon/\hbar^2$ 이므로 $m_c = m_t$. $\theta = 90°$ (자기장이 $x$ 방향): $k_y$–$k_z$ 단면은 반축 $\sqrt{2m_t\varepsilon}/\hbar$, $\sqrt{2m_l\varepsilon}/\hbar$ 인 타원, $A = 2\pi\sqrt{m_tm_l}\,\varepsilon/\hbar^2$.
(2) 등에너지면은 $\mathbf{k}^\mathsf{T}M^{-1}\mathbf{k} = 2\varepsilon/\hbar^2$ ($M = \mathrm{diag}(m_t, m_t, m_l)$). 자기장에 수직한 평면의 정규 직교 기저 $\hat{\mathbf{u}} = (\cos\theta, 0, -\sin\theta)$, $\hat{\mathbf{y}}$ 로 쓰면 단면의 2차 형식은 $Q = \mathrm{diag}\big(\cos^2\theta/m_t + \sin^2\theta/m_l,\ 1/m_t\big)$ 이고, 타원 $\mathbf{x}^\mathsf{T}Q\mathbf{x} = 2\varepsilon/\hbar^2$ 의 넓이는 $A = 2\pi\varepsilon/(\hbar^2\sqrt{\det Q})$. 따라서 $m_c = 1/\sqrt{\det Q} = \Big[\dfrac{1}{m_t}\Big(\dfrac{\cos^2\theta}{m_t} + \dfrac{\sin^2\theta}{m_l}\Big)\Big]^{-1/2} = m_t\sqrt{\dfrac{m_l}{m_l\cos^2\theta + m_t\sin^2\theta}}$.
(3) [111] 골짜기는 $\theta = 0$ 으로 $m_c = m_t = 0.082m_e$. 나머지 세 골짜기는 $\cos\theta = 1/3$ 이므로 $m_c = 0.082\sqrt{1.6/(1.6/9 + 0.082\times8/9)} = 0.21m_e$.

**채점 포인트** ① 극한에서의 원·타원 넓이 ② 단면의 2차 형식과 넓이 공식 ③ 일반식의 정리 ④ ⟨111⟩ 골짜기들의 각 계산

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **블로흐 정리**: 주기 퍼텐셜의 고유 상태는 $\psi_{n\mathbf{k}} = e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}$. $\hbar\mathbf{k}$ 는 운동량이 아닌 결정 운동량이고 $\mathbf{k} \equiv \mathbf{k} + \mathbf{G}$. 띠 하나는 기본 단위 세포당 전자 2개를 담는다.
- **중심 방정식**은 $\mathbf{G}$ 만큼 다른 평면파를 $U_\mathbf{G}$ 로 섞는다. 영역 경계($2\mathbf{k}\cdot\mathbf{G} = G^2$, 브래그 조건)의 축퇴를 두 파동 근사로 풀면 **띠틈 $2\lvert U_\mathbf{G}\rvert$**, 틈 가장자리의 작은 유효 질량 $m^*/m_e = 1/(1 \pm 2E_1/\lvert U\rvert)$.
- 경계의 두 고유 상태는 이온 위·사이에 전하를 모은 **정상파**이며, 퍼텐셜 에너지 차가 띠틈이다.
- **꽉 묶음**: $\varepsilon = \varepsilon_0 - t\sum_{\boldsymbol\delta}e^{i\mathbf{k}\cdot\boldsymbol\delta}$. 사슬 $\varepsilon_0 - 2t\cos ka$ (휘켈 $\alpha + 2\beta\cos ka$), 정사각 격자 너비 $8t$·반 채움 정사각형 페르미 면·판 호브 특이점, 입방 격자 너비 $12t$, $16t$, $16t$, 그래핀의 디랙 원뿔.
- **띠 채움**: 세포당 전자 홀수 → 금속, 짝수 → 절연체·반도체이거나 띠가 겹쳐 금속·반금속. 상관이 센 좁은 띠는 모트 절연체가 될 수 있다.
- **페르미 면**: 하비슨 작도로 자유 전자 구를 영역에 나눈다. 경계와 수직으로 만나며, 구리는 L 방향으로 목이 생긴다.
- **준고전 동역학**: $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$, $\hbar\dot{\mathbf{k}} = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$, 역유효 질량 텐서 $\hbar^{-2}\partial^2\varepsilon/\partial k_i\partial k_j$.
- 꽉 찬 띠는 전류 0. **양공**: $\mathbf{k}_h = -\mathbf{k}_e$, $\mathbf{v}_h = \mathbf{v}_e$, 전하 $+e$, $m_h^* = -m_e^*$ — 양의 홀 계수의 정체.
- **블로흐 진동** $T_B = h/eEa$, 왕복 길이 $W/eE$ — 금속에서는 산란에 묻히고 초격자·광격자에서 보인다.
- 자기장 속 궤도의 **사이클로트론 질량** $m_c = (\hbar^2/2\pi)\partial A/\partial\varepsilon$ (사이클로트론 공명), **드하스–판알펜** $\Delta(1/B) = 2\pi e/\hbar A_\text{ext}$, **ARPES** 는 $E_B(\mathbf{k}_\parallel)$ 를 직접 그린다.

| 주요 식 | 쓰임 |
|---|---|
| $\big(\varepsilon^0_{\mathbf{k} - \mathbf{G}} - \varepsilon\big)C_{\mathbf{k} - \mathbf{G}} + \sum_{\mathbf{G}'}U_{\mathbf{G}' - \mathbf{G}}C_{\mathbf{k} - \mathbf{G}'} = 0$ | 중심 방정식 |
| $E_g = 2\lvert U_\mathbf{G}\rvert$ | 거의 자유로운 전자의 띠틈 |
| $\varepsilon = \varepsilon_0 - 2t\cos ka$, $m^* = \hbar^2/2ta^2$ | 꽉 묶음 사슬 |
| $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$, $\hbar\dot{\mathbf{k}} = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ | 준고전 운동 |
| $(M^{*-1})_{ij} = \hbar^{-2}\partial^2\varepsilon/\partial k_i\partial k_j$ | 유효 질량 텐서 |
| $T_B = h/eEa$ | 블로흐 진동 주기 |
| $m_c = (\hbar^2/2\pi)\,\partial A/\partial\varepsilon$ | 사이클로트론 질량 |
| $\Delta(1/B) = 2\pi e/\hbar A_\text{ext}$ | 드하스–판알펜 주기 |
| $\lvert E_B\rvert = h\nu - \phi - E_\text{kin}$, $\hbar k_\parallel = \sqrt{2m_eE_\text{kin}}\sin\theta$ | 광전자 분광 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 블로흐 정리 | 주기 퍼텐셜의 고유 상태는 평면파 × 격자 주기 함수 꼴이다 |
| 결정 운동량 | $\hbar\mathbf{k}$. 역격자 벡터만큼 정해지지 않으며 바깥 힘에만 반응한다 |
| 빈 격자 | 퍼텐셜을 0으로 줄이되 격자 주기만 남긴 모형, 접힌 포물선 띠 |
| 중심 방정식 | 블로흐 상태의 평면파 계수에 대한 연립 방정식 |
| 거의 자유로운 전자 모형 | 약한 주기 퍼텐셜을 섭동으로 다루는 띠 모형 |
| 띠틈(band gap) | 결정 속에 정상 상태가 없는 에너지 구간 $E_g$ |
| 꽉 묶음 근사 | 원자 오비탈의 블로흐 합으로 띠를 만드는 근사 |
| 건너뛰기 적분 | 이웃 원자 오비탈 사이의 해밀토니안 행렬 원소 $-t$ |
| 판 호브 특이점 | $\nabla_\mathbf{k}\varepsilon = 0$ 인 점에서 생기는 상태 밀도의 특이점 |
| 반금속(semimetal) | 두 띠가 조금 겹쳐 전자와 양공이 적게 있는 물질 |
| 모트 절연체 | 전자 사이 반발 때문에 띠 이론의 예측과 달리 절연체가 된 물질 |
| 페르미 면 | 바닥 상태에서 찬 상태와 빈 상태를 가르는 $\mathbf{k}$ 공간의 면 |
| 유효 질량 텐서 | 띠의 곡률로 정한 가속도와 힘의 비례 관계 |
| 양공(hole) | 거의 꽉 찬 띠의 빈자리를 전하 $+e$ 의 준입자로 본 것 |
| 블로흐 진동 | 일정한 힘 속에서 띠 속 전자가 하는 주기 $h/eEa$ 의 왕복 운동 |
| 사이클로트론 질량 | 자기장 속 궤도 주기로 정한 질량 $(\hbar^2/2\pi)\partial A/\partial\varepsilon$ |

### 다음 단원으로

이 단원에서 띠틈의 크기가 반도체와 절연체를 가르고, 띠 가장자리의 전자와 양공이 유효 질량을 가진 운반자로 움직인다는 것을 보았다. 다음 단원 「반도체」에서는 규소·저마늄·갈륨 비소의 실제 띠 구조(직접·간접 띠틈)에서 출발해, 띠 가장자리의 상태 밀도와 페르미–디랙 분포로 운반자 농도를 계산하고, 도핑으로 페르미 준위를 움직여 pn 접합·발광 다이오드·트랜지스터를 만드는 데까지 나아간다.
