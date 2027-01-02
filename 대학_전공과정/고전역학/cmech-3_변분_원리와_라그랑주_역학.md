# 고전역학 3. 변분 원리와 라그랑주 역학 — 힘 대신 하나의 함수로 운동을 쓰다
<!-- prev: cmech-2, umath-1, umath-9 -->
<!-- next: cmech-4 -->

> [!NOTE]
> **이 단원의 범위**
> - 일반화 좌표와 자유도, 홀로노믹·비홀로노믹 구속 조건, 배위 공간
> - 해밀턴 원리: 작용 $S = \int \mathcal{L}\,dt$ 와 정류 조건, 라그랑지안 $\mathcal{L} = T - U$
> - 라그랑주 방정식의 유도(해밀턴 원리와 달랑베르 원리 두 길)와 뉴턴 방정식과의 같음, 일반화 힘
> - 풀이 예: 단진자, 애트우드 기계, 움직이는 받침점의 진자, 구면 진자, 회전하는 고리 위의 구슬, 이중 진자
> - 일반화 운동량과 순환 좌표, 에너지 함수와 그 보존 조건
> - 라그랑주 미정 승수로 구속력 구하기
> - 속도 의존 퍼텐셜: 전자기장 속 전하의 라그랑지안, 정준 운동량과 게이지 변환
> - 대칭과 보존(뇌터 정리의 생각): 병진–운동량, 회전–각운동량, 시간–에너지

**학습 목표**

1. 계의 자유도를 세고, 홀로노믹 구속 조건을 녹여 넣은 일반화 좌표를 골라 운동 에너지와 퍼텐셜 에너지를 일반화 좌표와 일반화 속도로 쓸 수 있다.
2. 해밀턴 원리(작용의 정류)를 설명하고, 변분법의 결과로부터 라그랑주 방정식을 얻으며, 직교 좌표에서 이것이 뉴턴 제2법칙과 같음을 보일 수 있다.
3. 뉴턴 법칙과 가상 일의 원리(달랑베르 원리)로부터 라그랑주 방정식을 유도하고, 퍼텐셜로 쓸 수 없는 힘을 일반화 힘으로 넣을 수 있다.
4. 단진자·애트우드 기계·움직이는 받침점의 진자·구면 진자·회전하는 고리 위의 구슬·이중 진자의 운동 방정식을 세우고, 평형점과 작은 진동의 진동수를 구할 수 있다.
5. 일반화 운동량과 순환 좌표, 에너지 함수 $h$ 를 정의하고, $h$ 가 보존되는 조건과 $h$ 가 역학적 에너지와 같아지는 조건을 가를 수 있다.
6. 라그랑주 미정 승수로 구속력(수직 항력, 장력, 마찰력)을 계산할 수 있다.
7. 전자기장 속 전하의 라그랑지안에서 로런츠 힘을 유도하고, 연속 대칭과 보존량을 뇌터 정리의 생각으로 짝지을 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 자유 물체 도형과 미지의 구속력, 에너지 보존, 1차원 퍼텐셜과 작은 진동(고전역학 1·2), 라그랑주 승수(수학 도구 1), 변분법(수학 도구 9) |
| STEP 2. 기초 다지기 | 시간에 대한 전미분과 연쇄 법칙, 오일러–라그랑주 방정식 되짚기, 곡선 좌표의 속도 제곱, 평형점 둘레의 테일러 전개 |
| STEP 3. 핵심 개념 | 일반화 좌표 → 해밀턴 원리 → 라그랑주 방정식 → 풀이 예 Ⅰ·Ⅱ → 일반화 운동량과 보존 → 미정 승수와 구속력 → 전자기장 속 전하 → 대칭과 보존 |
| STEP 4. 오개념 바로잡기 | "라그랑지안은 에너지이다", "작용은 늘 최소이다", "일반화 운동량은 언제나 $m\mathbf{v}$ 이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 파인먼의 경로 적분과 고전 극한, 장의 라그랑지안 밀도 |
| STEP 6. 생활·산업·진로 | 로봇 팔 제어, 다물체 동역학 시뮬레이션, 원심 조속기, 가속기·플라스마의 입자 운동 |

---

## 🗺️ 단원 들어가기

천장에 매단 진자의 줄 끝에 또 하나의 진자를 매달아 보자. 뉴턴 법칙으로 이 이중 진자를 풀려면 두 추에 걸리는 힘을 모두 그려야 한다. 중력은 쉽다. 그런데 두 줄의 장력은 크기도 방향도 시시각각 바뀌고, 그 값은 운동을 풀어야 비로소 알 수 있다. 우리가 알고 싶은 것은 두 추가 어떻게 움직이느냐인데, 식을 세우는 순간부터 **알고 싶지도 않은 미지수**(장력)가 끼어든다.

18세기의 라그랑주(Lagrange)는 다른 길을 냈다. 줄이 하는 일은 "추와 받침점 사이의 거리를 일정하게 붙들어 두는 것"뿐이다. 그렇다면 처음부터 그 거리가 일정하다는 사실을 **좌표에 녹여 넣으면**(각 $\theta_1$, $\theta_2$ 만 쓰면) 장력은 식에 아예 나타나지 않는다. 그리고 힘의 벡터 대신 운동 에너지 $T$(일반물리학에서 $K$ 로 쓴 것)와 퍼텐셜 에너지 $U$ 라는 **스칼라 두 개**만 쓰면, 어떤 좌표를 고르든 같은 꼴의 방정식이 나온다. 이 방정식의 뿌리에는 더 놀라운 원리가 있다. 해밀턴(Hamilton)이 정리한 대로, 자연은 가능한 모든 경로 가운데 **작용**이라는 하나의 수를 정류(stationary)로 만드는 경로를 따른다.

이 단원은 역학을 처음부터 다시 쓴다. 결과는 뉴턴 역학과 같지만, 언어가 바뀌면 보이는 것이 달라진다. 구속이 많은 계(진자, 도르래, 회전하는 장치)를 손쉽게 풀고, 보존 법칙이 **대칭**에서 나온다는 것을 보며(뇌터 정리), 전자기장 속 전하처럼 힘이 속도에 의존하는 계까지 같은 틀에 담는다. 이 언어는 다음 단원 「중심력과 궤도 운동」뿐 아니라 해밀턴 역학, 양자역학, 장의 이론까지 이어지는 물리학의 공용어이다.

```mermaid
flowchart LR
    A["구속 조건<br/>자유도 세기"] --> B["일반화 좌표<br/>q₁, q₂, …"]
    B --> C["라그랑지안<br/>ℒ = T − U"]
    C --> D["해밀턴 원리<br/>δS = 0"]
    D --> E["라그랑주 방정식<br/>∂ℒ/∂q 와 ∂ℒ/∂q̇ 의 식"]
    F["뉴턴 법칙<br/>달랑베르 원리"] --> E
    E --> G["풀이 예<br/>진자·도르래·고리"]
    E --> H["일반화 운동량<br/>순환 좌표"]
    E --> I["미정 승수<br/>구속력"]
    C --> J["속도 의존 퍼텐셜<br/>전자기장 속 전하"]
    H --> K["뇌터 정리<br/>대칭 ↔ 보존"]
    K --> L["다음 단원<br/>중심력과 궤도"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「뉴턴 법칙과 그 응용」 | 자유 물체 도형, 수직 항력·장력은 운동을 풀어야 알 수 있는 미지의 힘 | 구속력을 식에서 지우는 일반화 좌표, 필요할 때만 미정 승수로 구속력을 되살린다 |
| 일반물리학 「일·에너지와 운동량」 | 보존력과 퍼텐셜 에너지, 역학적 에너지 보존, 보존 법칙과 대칭의 짧은 소개 | $\mathcal{L} = T - U$ 하나로 운동 방정식과 보존 법칙을 함께 얻는다. 대칭과 보존을 뇌터 정리로 정확히 짝짓는다 |
| 일반물리학 「회전 운동과 각운동량」·「중력·진동·유체」 | 관성 모멘트, 굴림 조건, 단진자의 작은 진동 $T = 2\pi\sqrt{\ell/g}$ | 굴림 조건을 구속식으로, 큰 진폭·움직이는 받침점·구면 진자까지 같은 방법으로 |
| 고전역학 「뉴턴 역학과 운동 방정식의 풀이」 | 운동 방정식을 미분방정식으로 풀기, 1차원 퍼텐셜에서 평형과 안정성, 작은 진동의 진동수 $\omega^2 = U''(x_0)/m$ | 여러 자유도의 운동 방정식을 기계적으로 세우고, 유효 퍼텐셜로 평형과 안정성을 판정한다 |
| 고전역학 「진동」 | 단순 조화·감쇠·강제 진동, 비선형 진동 맛보기(큰 진폭의 진자) | 진동하는 계의 운동 방정식을 라그랑지안에서 얻는다. 여러 자유도의 작은 진동 일반 이론은 「결합 진동과 파동」에서 |
| 수학 도구 1 「미분과 편미분」 | 편미분과 연쇄 법칙, 라그랑주 승수법 | $\partial \mathcal{L}/\partial \dot{q}$ 처럼 $q$ 와 $\dot{q}$ 를 독립 변수로 보는 편미분, 구속력을 주는 미정 승수 |
| 수학 도구 9 「변분법과 텐서」 | 범함수의 변분, 오일러–라그랑주 방정식, 최속 강하선 | 같은 방정식을 시간에 대한 적분인 작용에 적용 → 역학의 운동 방정식 |
| 일반물리학 「전류·회로와 자기장」 | 로런츠 힘 $\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ | 스칼라·벡터 퍼텐셜로 쓴 속도 의존 퍼텐셜, 정준 운동량 $m\mathbf{v} + q\mathbf{A}$ |

### 준비 운동 (사전 진단)

**Q1.** 길이 $\ell$ 인 가벼운 막대 끝의 추가 수직면에서 진동한다. 추의 위치를 $(x, y)$ 로 쓰면 변수가 2개이다. 이 계의 자유도는 몇이며, 어떤 하나의 변수로 위치를 완전히 정할 수 있는가?

**Q2.** 함수 $f(x, y) = x^2 y$ 에서 $x$ 와 $y$ 가 모두 시간 $t$ 의 함수일 때 $df/dt$ 를 쓰시오.

**Q3.** 1차원 퍼텐셜 $U(x) = U_0(x^4/a^4 - 2x^2/a^2)$ 의 평형점을 모두 찾고, 안정한 평형점 근처의 작은 진동의 각진동수를 구하시오(질량 $m$).

**Q4.** 함수 $f(x, y) = xy$ 를 제약 $x + y = 10$ 아래에서 최대로 만드는 점을 라그랑주 승수법으로 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** 자유도 1. 구속 조건 $x^2 + y^2 = \ell^2$ 이 변수 하나를 없앤다. 받침점에서 잰 연직 아래 방향과 막대가 이루는 각 $\theta$ 하나로 $x = \ell\sin\theta$, $y = -\ell\cos\theta$ 가 정해진다.

**Q2.** $\dfrac{df}{dt} = \dfrac{\partial f}{\partial x}\dot{x} + \dfrac{\partial f}{\partial y}\dot{y} = 2xy\,\dot{x} + x^2\dot{y}$. 수학 도구 1 '연쇄 법칙'의 꼴 그대로이다. STEP 2 디딤돌 1에서 이 계산을 라그랑지안에 쓴다.

**Q3.** $U'(x) = U_0(4x^3/a^4 - 4x/a^2) = 0$ 에서 $x = 0, \pm a$. $U''(x) = U_0(12x^2/a^4 - 4/a^2)$ 이므로 $U''(0) = -4U_0/a^2 < 0$(불안정), $U''(\pm a) = 8U_0/a^2 > 0$(안정). 작은 진동의 각진동수는 $\omega = \sqrt{U''(a)/m} = \sqrt{8U_0/(ma^2)}$ (고전역학 「뉴턴 역학과 운동 방정식의 풀이」의 방법).

**Q4.** $\nabla f = \lambda\nabla g$ 에서 $y = \lambda$, $x = \lambda$, 따라서 $x = y = 5$, 최댓값 25. 승수 $\lambda = 5$ 는 제약의 상수(10)를 조금 바꿀 때 최댓값이 바뀌는 비율 $df_\text{max}/dc$ 이다. STEP 3 ⑦에서 이 승수가 **구속력**이 된다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. $q$ 와 $\dot{q}$ 를 따로 보는 편미분, 그리고 시간에 대한 전미분

라그랑지안은 좌표 $q$, 속도 $\dot{q}$, 시간 $t$ 의 함수 $\mathcal{L}(q, \dot{q}, t)$ 이다. 여기서 가장 먼저 익숙해져야 할 약속이 있다. **편미분할 때는 $q$ 와 $\dot{q}$ 를 서로 독립인 변수로 본다.** 실제 운동에서는 $\dot{q}$ 가 $q(t)$ 의 도함수이지만, $\mathcal{L}$ 이라는 '함수의 모양'을 따질 때는 위치와 속도를 아무렇게나 따로 줄 수 있는 두 입력으로 본다(초기 조건으로 위치와 속도를 따로 정할 수 있는 것과 같다).

| 라그랑지안 | $\partial \mathcal{L}/\partial q$ | $\partial \mathcal{L}/\partial \dot{q}$ |
|---|---|---|
| $\frac12 m\dot{x}^2 - \frac12 kx^2$ | $-kx$ | $m\dot{x}$ |
| $\frac12 m\ell^2\dot{\theta}^2 + mg\ell\cos\theta$ | $-mg\ell\sin\theta$ | $m\ell^2\dot{\theta}$ |
| $\frac12 m(\dot{r}^2 + r^2\dot{\phi}^2)$ | $\partial/\partial r$: $mr\dot{\phi}^2$ | $\partial/\partial\dot{\phi}$: $mr^2\dot{\phi}$ |

그다음에는 이 편미분을 **실제 경로를 따라** 시간으로 미분한다. 이때는 $q$ 와 $\dot{q}$ 가 모두 $t$ 의 함수이므로 연쇄 법칙(수학 도구 1 '연쇄 법칙과 순환 관계')을 쓴다. 예를 들어 $\partial \mathcal{L}/\partial\dot{\phi} = mr^2\dot{\phi}$ 이면

$$
\frac{d}{dt}\left(mr^2\dot{\phi}\right) = 2mr\dot{r}\dot{\phi} + mr^2\ddot{\phi}
$$

이다. 일반적으로 함수 $F(q, \dot{q}, t)$ 의 시간 전미분은

$$
\frac{dF}{dt} = \frac{\partial F}{\partial q}\dot{q} + \frac{\partial F}{\partial \dot{q}}\ddot{q} + \frac{\partial F}{\partial t}
$$

이다. 마지막 항 $\partial F/\partial t$ 는 **$t$ 가 식에 드러나게 들어 있을 때만** 생긴다. ⑥에서 에너지 보존의 조건을 따질 때 이 구별이 결정적이다.

> [!TIP]
> 💡 **요령** — $\partial \mathcal{L}/\partial\dot{q}$ 를 구할 때 "$\dot{q}$ 를 보통 문자 $v$ 로 바꿔 놓고 $v$ 로 미분한다"고 생각하면 헷갈리지 않는다. 미분이 끝나면 $v$ 를 다시 $\dot{q}$ 로 돌려놓고 시간 미분을 한다.

#### 보기 1 — 편미분과 전미분 연습

$\mathcal{L} = \frac12 m(\dot{r}^2 + r^2\dot{\phi}^2) - U(r)$ 에서 $\dfrac{d}{dt}\dfrac{\partial \mathcal{L}}{\partial \dot{r}} - \dfrac{\partial \mathcal{L}}{\partial r}$ 를 계산하시오.

**풀이** $\partial \mathcal{L}/\partial\dot{r} = m\dot{r}$ 이므로 그 시간 미분은 $m\ddot{r}$. $\partial \mathcal{L}/\partial r = mr\dot{\phi}^2 - U'(r)$. 따라서 결과는 $m\ddot{r} - mr\dot{\phi}^2 + U'(r)$ 이다. 이것을 0으로 놓은 식이 지름 방향 운동 방정식이며, $mr\dot{\phi}^2$ 는 극좌표의 구심 가속도 항이다(일반물리학 「운동의 기술」의 극좌표 가속도와 같다). 이 식을 써서 궤도를 푸는 일은 다음 단원 「중심력과 궤도 운동」의 몫이다.

### 디딤돌 2. 오일러–라그랑주 방정식 되짚기 — 수학 도구 9에서 가져올 결과

수학 도구 9 「변분법과 텐서」에서 익힌 결과를 한 문단으로 정리한다. 함수 $y(x)$ 를 넣으면 수 하나를 내놓는 **범함수(functional)** $J[y] = \int_{x_1}^{x_2} f(y, y', x)\,dx$ 가 있을 때, 양 끝값 $y(x_1)$, $y(x_2)$ 를 고정한 채 $y$ 를 $y + \delta y$ 로 조금 바꾸면 $J$ 의 1차 변화는 부분 적분 뒤 $\delta J = \int [\partial f/\partial y - (d/dx)(\partial f/\partial y')]\,\delta y\,dx$ 가 된다(끝점에서 $\delta y = 0$ 이라 경계항이 사라진다). 임의의 $\delta y$ 에 대해 $\delta J = 0$ 이려면 괄호가 모든 점에서 0이어야 하므로 **오일러–라그랑주 방정식** $\dfrac{d}{dx}\dfrac{\partial f}{\partial y'} - \dfrac{\partial f}{\partial y} = 0$ 이 나온다. 함수가 여럿이면 각각에 대해 한 식씩 성립하고, $f$ 가 $x$ 를 드러나게 포함하지 않으면 제1적분 $y'\,\partial f/\partial y' - f =$ 일정(벨트라미 항등식)이 있다. 최단 경로·최속 강하선·현수선은 모두 이 방정식의 풀이였다.

| 수학 도구 9 (기하 문제) | 이 단원 (역학) |
|---|---|
| 독립 변수 $x$ | 시간 $t$ |
| 미지 함수 $y(x)$ | 일반화 좌표 $q_j(t)$ |
| 피적분 함수 $f(y, y', x)$ | 라그랑지안 $\mathcal{L}(q, \dot{q}, t)$ |
| 범함수 $J[y]$ | 작용 $S[q]$ |
| 오일러–라그랑주 방정식 | 라그랑주 방정식(운동 방정식) |
| 벨트라미 항등식 | 에너지 함수 $h$ 의 보존(⑥) |

#### 보기 2 — 평면의 최단 경로를 한 줄로

$f = \sqrt{1 + y'^2}$ (곡선의 길이)에 오일러–라그랑주 방정식을 쓰면 어떤 곡선이 나오는가?

**풀이** $\partial f/\partial y = 0$ 이므로 $\partial f/\partial y' = y'/\sqrt{1 + y'^2} =$ 일정, 따라서 $y' =$ 일정, 곧 직선이다. $f$ 에 $y$ 가 없으면 $\partial f/\partial y'$ 가 보존된다는 이 구조가 ⑥의 **순환 좌표와 일반화 운동량 보존**의 원형이다.

### 디딤돌 3. 곡선 좌표에서 속도의 제곱

라그랑지안을 쓰는 일의 절반은 운동 에너지 $T = \frac12 m v^2$ 를 일반화 좌표로 쓰는 것이다. 가장 확실한 방법은 직교 좌표를 일반화 좌표의 함수로 쓰고 시간으로 미분해 제곱하는 것이다.

| 좌표계 | 직교 좌표와의 관계 | $v^2$ |
|---|---|---|
| 평면 극좌표 $(r, \phi)$ | $x = r\cos\phi$, $y = r\sin\phi$ | $\dot{r}^2 + r^2\dot{\phi}^2$ |
| 원통 좌표 $(\rho, \phi, z)$ | 위 + $z$ | $\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2$ |
| 구면 좌표 $(r, \theta, \phi)$ | $x = r\sin\theta\cos\phi$, $y = r\sin\theta\sin\phi$, $z = r\cos\theta$ | $\dot{r}^2 + r^2\dot{\theta}^2 + r^2\sin^2\theta\,\dot{\phi}^2$ |

각 항은 "척도 인자 × 좌표 변화율"의 제곱이다($r\dot{\theta}$ 는 반지름 $r$ 인 원을 따라 도는 속력). 곡선 좌표의 척도 인자는 수학 도구 9에서, 극좌표의 속도는 일반물리학 「운동의 기술」에서 익혔다.

> [!WARNING]
> **운동 에너지는 반드시 관성 기준틀에서 잰 속도로 쓴다.** 회전하는 고리 위의 구슬(⑤)처럼 좌표가 움직이는 물체에 붙어 있어도, $v^2$ 에는 그 물체가 움직이는 속도까지 포함해야 한다. 좌표는 아무것이나 골라도 되지만 $T$ 는 관성계의 $T$ 여야 한다.

### 디딤돌 4. 평형점 둘레의 테일러 전개 — 작은 진동의 진동수

라그랑주 방정식은 대개 비선형이다. 평형점 $q_0$ 둘레의 작은 진동만 알고 싶으면 $q = q_0 + \eta$ 로 놓고 $\eta$ 의 1차까지만 남긴다(수학 도구 2 '테일러 급수와 근사'). 운동 방정식이 $\ddot{q} = F(q)$ 꼴이면

$$
\ddot{\eta} \approx F'(q_0)\,\eta, \qquad \omega^2 = -F'(q_0)
$$

이고, $F'(q_0) < 0$ 이면 안정(진동), $F'(q_0) > 0$ 이면 불안정(지수적으로 벗어남)이다. 자주 쓰는 전개는 $\sin\eta \approx \eta$, $\cos\eta \approx 1 - \eta^2/2$, $\sin(\theta_0 + \eta) \approx \sin\theta_0 + \eta\cos\theta_0$ 이다. 여러 자유도의 작은 진동을 행렬로 한꺼번에 다루는 일반 이론은 「결합 진동과 파동」에서 다룬다.

---

## STEP 3. 📘 핵심 개념

### ① 일반화 좌표와 자유도 — 구속 조건을 좌표에 녹이기

입자 $N$ 개의 위치를 모두 정하려면 직교 좌표 $3N$ 개가 필요하다. 그러나 실제 계에는 대개 **구속 조건(constraint)** 이 있다. 진자의 추는 받침점에서 늘 같은 거리에 있고, 강체의 두 점 사이 거리는 변하지 않으며, 구슬은 철사를 벗어나지 못한다. 구속 조건이 좌표 사이의 등식

$$
f(\mathbf{r}_1, \mathbf{r}_2, \dots, \mathbf{r}_N, t) = 0
$$

으로 쓰이면 **홀로노믹 구속 조건(holonomic constraint)** 이라 한다. 이런 등식이 $k$ 개 있으면 독립인 좌표는

$$
n = 3N - k
$$

개만 남고, 이 $n$ 을 계의 **자유도(degrees of freedom)** 라 한다. 남은 $n$ 개의 독립 변수 $q_1, \dots, q_n$ 을 **일반화 좌표(generalized coordinates)** 라 한다. 일반화 좌표는 길이일 필요가 없다. 각, 호의 길이, 두 물체의 상대 거리, 무엇이든 계의 배치를 하나도 빠짐없이, 겹치지 않게 정하기만 하면 된다. 모든 입자의 위치가 일반화 좌표(와 시간)의 함수로 쓰인다.

$$
\mathbf{r}_i = \mathbf{r}_i(q_1, \dots, q_n, t)
$$

$n$ 개의 일반화 좌표가 만드는 $n$ 차원 공간을 **배위 공간(configuration space)** 이라 한다. 계의 운동은 배위 공간 속의 곡선 $q(t)$ 하나로 그려진다. 이중 진자는 두 추가 3차원에서 움직이지만, 배위 공간에서는 $(\theta_1, \theta_2)$ 평면(정확히는 도넛 면) 위의 점 하나가 움직이는 것이다.

<!-- fig:cmech-3-configuration-space -->

#### 구속 조건의 분류

| 구분 | 뜻 | 예 |
|---|---|---|
| 홀로노믹, 시간 무관(scleronomic) | 좌표 사이 등식, $t$ 가 없음 | 단진자 $x^2 + y^2 = \ell^2$, 강체의 거리 고정 |
| 홀로노믹, 시간 의존(rheonomic) | 등식에 $t$ 가 드러나게 있음 | 받침점이 $x_s(t)$ 로 움직이는 진자, 일정한 각속도로 도는 고리 위의 구슬 |
| 비홀로노믹: 부등식 | $f \ge 0$ 꼴 | 반구 위에서 미끄러지는 물체 $r \ge R$ (떨어져 나갈 수 있다) |
| 비홀로노믹: 적분할 수 없는 속도 조건 | 속도 사이의 관계가 좌표 사이의 등식으로 바뀌지 않음 | 평면 위를 미끄럼 없이 굴러가는 세운 동전 |

굴러가는 동전이 왜 특별한지 보자. 세운 동전의 배치는 접점의 위치 $(x, y)$, 굴러가는 방향 $\psi$, 동전이 제 축으로 돈 각 $\phi$ 의 네 변수로 정해진다. 미끄럼이 없다는 조건은 $\dot{x} = R\dot{\phi}\cos\psi$, $\dot{y} = R\dot{\phi}\sin\psi$ 로 **속도**를 묶는다. 그런데 동전을 적당히 굴리고 방향을 틀면 네 변수의 어떤 조합에도 도달할 수 있다(주차할 때 차를 앞뒤로 움직여 옆으로 옮기는 것과 같다). 그러니 좌표 사이의 등식으로는 바꿀 수 없고, 좌표 수를 줄일 수도 없다. 이런 구속은 ⑦의 미정 승수로 다룬다.

<!-- fig:cmech-3-rolling-coin -->

#### 예제 1 — 자유도 세기와 일반화 좌표 고르기

다음 계의 자유도를 세고 알맞은 일반화 좌표를 고르시오. (1) 한 수직면에서 움직이는 이중 진자(가벼운 막대 두 개) (2) 반지름 $R$ 인 매끄러운 구 면 위에 붙어 움직이는 입자 (3) 공간에서 자유롭게 움직이는 가는 막대(강체) (4) 연직축 둘레로 일정한 각속도 $\omega$ 로 도는 원형 고리에 꿰인 구슬

**풀이**
(1) 입자 2개가 평면에 있으므로 좌표 4개, 막대 길이 고정 2개 → 자유도 2. 각 막대가 연직선과 이루는 각 $\theta_1$, $\theta_2$.
(2) 좌표 3개, 구속 $r = R$ 1개 → 자유도 2. 구면 좌표의 $\theta$, $\phi$.
(3) 양 끝 입자 2개의 좌표 6개, 길이 고정 1개 → 자유도 5. 질량 중심 $(X, Y, Z)$ 와 막대의 방향 $(\theta, \phi)$. (두께가 있는 강체는 제 축 둘레의 회전이 더해져 6. 「강체의 운동」에서 다룬다.)
(4) 구슬은 고리 위에 있어야 하고($r = R$, 구속 1개), 고리 평면 안에 있어야 한다(방위각 $\phi = \omega t$, 구속 1개). 자유도 $3 - 2 = 1$. 고리 맨 아래에서 잰 각 $\theta$ 하나. 두 번째 구속식에 $t$ 가 들어 있으므로 시간 의존 구속이다.

**의미** 일반화 좌표는 구속 조건을 **자동으로 만족**하도록 고른다. 그러면 구속을 유지하는 힘(장력, 수직 항력)은 운동 방정식에 나타나지 않는다. 대신 그 힘의 크기를 알고 싶으면 ⑦의 방법이 필요하다.

> [!TIP]
> 💡 **요령** — 일반화 좌표를 고를 때는 ① 구속을 저절로 만족하고 ② 퍼텐셜 에너지가 간단해지며 ③ 가능하면 라그랑지안에 드러나지 않는 좌표(순환 좌표, ⑥)가 생기게 고른다. 경사면 위 물체라면 수평·연직보다 '경사면을 따라 잰 거리'가 낫다.

#### ✔ 바로 확인

1. 3차원 공간에서 길이가 고정된 가벼운 막대로 이어진 두 입자(아령)의 자유도는?
2. (O/X) 일반화 좌표는 반드시 길이의 차원을 가져야 한다.
3. 빈칸: 구속식에 시간 $t$ 가 드러나게 들어 있는 홀로노믹 구속의 예로, 받침점이 정해진 방식으로 (    ) 진자를 들 수 있다.
4. 고르기: 다음 중 비홀로노믹 구속을 고르시오. (가) 단진자의 줄 길이 고정 (나) 미끄럼 없이 굴러가는 세운 동전 (다) 반구 위에 놓였다가 미끄러져 떨어지는 물체

<details>
<summary>정답</summary>

1. 5 — 좌표 6개에서 거리 고정 1개를 뺀다.
2. X — 각, 넓이, 무엇이든 배치를 빠짐없이 정하는 독립 변수면 된다.
3. 움직이는 — 예: $x_s(t) = A\cos\Omega t$.
4. (나), (다) — (나)는 적분할 수 없는 속도 조건, (다)는 부등식 $r \ge R$ 이다.

</details>

### ② 해밀턴 원리 — 실제 경로는 작용을 정류로 만든다

공을 위로 던져 2초 뒤 같은 높이에서 받는다고 하자. 처음과 나중의 위치와 시각을 고정하면 공이 그 사이에 지날 수 있는 경로는 무수히 많다(곧장 올라갔다 내려오는 것, 잠시 머뭇거리다 급히 오르는 것, …). 자연은 그중 하나만 고른다. 무엇을 기준으로 고르는가?

각 경로 $q(t)$ 에 대해 다음 수를 정의한다.

$$
S[q] = \int_{t_1}^{t_2} \mathcal{L}(q, \dot{q}, t)\,dt, \qquad \mathcal{L} = T - U
$$

$\mathcal{L}$ 을 **라그랑지안(Lagrangian)**, $S$ 를 **작용(action)** 이라 한다. 작용의 단위는 에너지 × 시간 $= \mathrm{J\cdot s}$ 로, 플랑크 상수와 같다(STEP 5에서 이 일치가 우연이 아님을 본다).

> [!IMPORTANT]
> **해밀턴 원리(Hamilton's principle)** — 1830년대에 해밀턴이 이 꼴로 정리했다.
> 처음 배치 $q(t_1)$ 과 나중 배치 $q(t_2)$ 를 고정할 때, 계가 실제로 지나는 경로는 작용 $S$ 를 **정류**로 만드는 경로이다.
> $$
> \delta S = \delta\int_{t_1}^{t_2} \mathcal{L}\,dt = 0
> $$

'정류'란 경로를 아주 조금($\delta q$) 바꾸었을 때 $S$ 의 1차 변화가 0이라는 뜻이다. 함수의 극값에서 $f'(x) = 0$ 인 것과 같다. 대개는 최소이지만 늘 그렇지는 않다(도전 문제 16). 그래서 흔히 부르는 '최소 작용의 원리'보다 '정류 작용의 원리'가 정확한 이름이다.

<!-- fig:cmech-3-varied-path -->

#### 왜 $T - U$ 인가 — 줄다리기로 보는 직관

$S = \int (T - U)\,dt$ 를 작게 하려면 두 가지가 서로 다툰다.

| 작게 할 것 | 그러려면 | 던진 공에서는 |
|---|---|---|
| $\int T\,dt$ | 속력을 고르게, 되도록 느리게 한다(정해진 시간에 정해진 거리를 가는 가장 '싼' 방법은 등속 운동) | 처음에 빨리 올라가고 나중에 빨리 내려오면 $T$ 의 대가를 치른다 |
| $-\int U\,dt$ | 퍼텐셜이 높은 곳에 오래 머무른다 | 높은 곳($U$ 가 큰 곳)에 오래 머무르고 싶다 |

퍼텐셜이 없으면($U = 0$) 첫째 요구만 남아 실제로 등속 직선 운동이 나온다(관성의 법칙). 던진 공이 높은 곳에 오래 머무르려면 그렇게 빨리 오르내려야 하므로 두 요구가 다툰다. 둘이 정확히 균형을 이루는 경로가 포물선이다. 아래 예제에서 이것을 직접 계산한다.

#### 예제 2 — 던진 공의 작용을 계산해 보기

질량 $m = 1.00\ \mathrm{kg}$ 인 공이 $t = 0$ 에 높이 $y = 0$ 에서 출발해 $T = 2.00\ \mathrm{s}$ 뒤 다시 $y = 0$ 으로 돌아온다($g = 9.80\ \mathrm{m/s^2}$). 시험 경로를 $y(t) = a\,t(T - t)$ 로 놓고 작용 $S(a)$ 를 구한 뒤, $S$ 를 정류로 만드는 $a$ 를 찾으시오.

**풀이**
① 라그랑지안: $\mathcal{L} = \frac12 m\dot{y}^2 - mgy$, $\dot{y} = a(T - 2t)$.
② 적분: $\displaystyle\int_0^T \tfrac12 m a^2 (T - 2t)^2\,dt = \frac{ma^2T^3}{6}$, $\displaystyle\int_0^T mga\,t(T - t)\,dt = \frac{mgaT^3}{6}$.

$$
S(a) = \frac{mT^3}{6}\,a\,(a - g)
$$

③ 정류 조건: $dS/da = (mT^3/6)(2a - g) = 0$ 에서 $a = g/2$. 이때 $y = \frac{g}{2}t(T - t) = \frac{gT}{2}t - \frac12 gt^2$ 로, 처음 속도 $gT/2 = 9.80\ \mathrm{m/s}$ 로 던진 등가속도 운동과 정확히 같다.
④ 수치: $S(g/2) = -\dfrac{mgT^3 \cdot g}{24} = -\dfrac{1.00 \times 9.80^2 \times 8.00}{24} = -32.0\ \mathrm{J\cdot s}$. 비교로 $a = g/4$(덜 높이 던짐)이면 $-24.0\ \mathrm{J\cdot s}$, $a = 0$(바닥에 가만히)이나 $a = g$(두 배 높이)이면 $0$ 이다.

**점검** 실제 경로에 사인꼴 변형 $\varepsilon\sin(\pi t/T)$ 를 더해 계산하면 $S = -32.0 + 1.23\,\varepsilon^2\ (\mathrm{J\cdot s},\ \varepsilon$ 은 m 단위$)$ 로, $\varepsilon$ 의 **1차 항이 없다**. 1차 항이 없다는 것이 '정류'의 뜻이다. 이 경우는 2차 항이 양수라 최소이기도 하다.

<!-- fig:cmech-3-ball-action -->

#### 해밀턴 원리에서 라그랑주 방정식으로

STEP 2 디딤돌 2의 결과를 그대로 옮기면 된다. 자유도 $n$ 인 계에서 홀로노믹 구속을 녹여 넣은 일반화 좌표 $q_1, \dots, q_n$ 은 서로 **독립**이므로, 각각을 따로 변분할 수 있다. 경로를 $q_j(t) \to q_j(t) + \delta q_j(t)$ (끝점에서 $\delta q_j = 0$)로 바꾸면

$$
\begin{aligned}
\delta S &= \int_{t_1}^{t_2}\sum_j\left(\frac{\partial \mathcal{L}}{\partial q_j}\delta q_j\right. \\ &\qquad\left. + \frac{\partial \mathcal{L}}{\partial \dot{q}_j}\delta\dot{q}_j\right)dt \\
&= \int_{t_1}^{t_2}\sum_j\left(\frac{\partial \mathcal{L}}{\partial q_j}\right. \\ &\qquad\left. - \frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_j}\right)\delta q_j\,dt
\end{aligned}
$$

이다. 둘째 줄은 $\delta\dot{q}_j = (d/dt)\delta q_j$ 를 써서 부분 적분하고, 끝점에서 사라지는 경계항 $[\,(\partial \mathcal{L}/\partial\dot{q}_j)\delta q_j\,]_{t_1}^{t_2} = 0$ 을 버린 것이다. $\delta q_j$ 들을 서로 독립으로 아무렇게나 고를 수 있으므로 각 괄호가 0이어야 한다.

$$
\boxed{\;\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_j} - \frac{\partial \mathcal{L}}{\partial q_j} = 0, \qquad j = 1, \dots, n\;}
$$

이것이 **라그랑주 방정식(Lagrange's equations)** 이다(수학에서는 오일러–라그랑주 방정식). 자유도마다 2계 미분방정식이 하나씩 나오고, 처음 위치와 속도 $2n$ 개를 주면 운동이 정해진다.

> [!WARNING]
> 이 유도에서 "각 괄호가 0"이라는 결론은 $\delta q_j$ 들이 **독립**일 때만 쓸 수 있다. 일반화 좌표 사이에 아직 구속이 남아 있으면(비홀로노믹 구속, 또는 일부러 녹이지 않은 구속) $\delta q_j$ 들이 묶여 있으므로 ⑦의 미정 승수가 필요하다.

<!-- sim:mj-action-explorer -->

#### ✔ 바로 확인

1. 작용의 SI 단위는?
2. (O/X) 해밀턴 원리에서 실제 경로는 언제나 작용이 가장 작은 경로이다.
3. 퍼텐셜이 없는 자유 입자에 해밀턴 원리를 쓰면 어떤 운동이 나오는가?
4. 예제 2에서 $T = 1.00\ \mathrm{s}$ 로 바꾸면 실제 경로의 작용 $S = -mg^2T^3/24$ 는 몇 $\mathrm{J\cdot s}$ 인가? ($m = 1.00\ \mathrm{kg}$)

<details>
<summary>정답</summary>

1. $\mathrm{J\cdot s}$ — 에너지 × 시간, 플랑크 상수와 같은 단위이다.
2. X — 정류(1차 변화 0)일 뿐이다. 시간 간격이 길면 안장점이 될 수 있다(도전 문제 16).
3. 등속 직선 운동 — $\mathcal{L} = \frac12 m\dot{x}^2$ 에서 $m\ddot{x} = 0$.
4. $-4.00\ \mathrm{J\cdot s}$ — $9.80^2 \times 1.00/24 = 4.00$.

</details>

### ③ 라그랑주 방정식과 뉴턴 방정식 — 같은 물리, 다른 언어

#### 직교 좌표에서는 뉴턴 제2법칙 그 자체이다

입자 하나가 보존력장 $U(x, y, z)$ 속에 있으면 $\mathcal{L} = \frac12 m(\dot{x}^2 + \dot{y}^2 + \dot{z}^2) - U$ 이다. $x$ 에 대한 라그랑주 방정식은

$$
\begin{aligned}
&\frac{d}{dt}(m\dot{x}) - \left(-\frac{\partial U}{\partial x}\right) = 0 \\
&\Longrightarrow\; m\ddot{x} = -\frac{\partial U}{\partial x} = F_x
\end{aligned}
$$

로, 뉴턴 제2법칙이다. $\partial \mathcal{L}/\partial\dot{x} = m\dot{x}$ 는 운동량, $\partial \mathcal{L}/\partial x$ 는 힘이다. 라그랑주 방정식은 "운동량의 시간 변화율 = 힘"을 일반화 좌표로 옮긴 것이다.

그런데 작용 $S$ 는 경로에 수 하나를 대응시키는 양이어서, 그 경로를 어떤 좌표로 표시하든 값이 같다. 따라서 **$\delta S = 0$ 이라는 조건은 좌표에 무관**하고, 직교 좌표에서 뉴턴 법칙과 같은 라그랑주 방정식은 극좌표·구면 좌표·각·호의 길이 등 **어떤 일반화 좌표에서도 같은 꼴**로 성립한다. 뉴턴 방정식은 좌표를 바꿀 때마다 가속도 성분을 새로 계산해야 하지만(극좌표의 $\ddot{r} - r\dot{\phi}^2$ 처럼), 라그랑주 방정식은 $T$ 와 $U$ 만 새 좌표로 쓰면 나머지는 기계적으로 따라 나온다.

#### 두 번째 길 — 뉴턴 법칙에서 출발하는 유도(달랑베르 원리)

해밀턴 원리를 공리로 받아들이지 않고, 뉴턴 법칙에서 라그랑주 방정식을 끌어낼 수도 있다. 이 유도는 구속력이 왜 사라지는지, 퍼텐셜이 없는 힘은 어떻게 넣는지를 보여 준다.

**가정** 입자 $i$ 에 걸리는 힘을 주어진 힘 $\mathbf{F}_i$(중력, 용수철 힘, 마찰 등)와 구속력 $\mathbf{f}_i$(장력, 수직 항력)로 나눈다. 구속을 깨지 않는 상상의 순간 변위를 **가상 변위** $\delta\mathbf{r}_i$ 라 하고(시간은 멈춘 채), **이상적인 구속력은 가상 변위에 대해 일을 하지 않는다**고 가정한다: $\sum_i \mathbf{f}_i\cdot\delta\mathbf{r}_i = 0$. (매끄러운 면의 수직 항력은 면을 따라가는 변위에 수직이고, 줄의 장력은 줄 길이를 지키는 변위에 수직이다. 미끄럼 없는 굴림의 마찰력은 접점이 움직이지 않아 일을 하지 않는다.)

<!-- fig:cmech-3-virtual-displacement -->

**1단계 — 달랑베르 원리.** 뉴턴 법칙 $m_i\ddot{\mathbf{r}}_i = \mathbf{F}_i + \mathbf{f}_i$ 에 $\delta\mathbf{r}_i$ 를 내적해 더하면 구속력이 사라진다.

$$
\sum_i \left(\mathbf{F}_i - m_i\ddot{\mathbf{r}}_i\right)\cdot\delta\mathbf{r}_i = 0
$$

**2단계 — 일반화 좌표로 옮기기.** $\mathbf{r}_i = \mathbf{r}_i(q, t)$ 이므로 $\delta\mathbf{r}_i = \sum_j (\partial\mathbf{r}_i/\partial q_j)\,\delta q_j$ (가상 변위는 시간을 멈추므로 $\partial/\partial t$ 항이 없다). 주어진 힘의 항은

$$
\begin{aligned} \sum_i \mathbf{F}_i\cdot\delta\mathbf{r}_i &= \sum_j Q_j\,\delta q_j \\ Q_j &\equiv \sum_i \mathbf{F}_i\cdot\frac{\partial\mathbf{r}_i}{\partial q_j} \end{aligned}
$$

가 된다. $Q_j$ 를 **일반화 힘(generalized force)** 이라 한다. $q_j$ 가 각이면 $Q_j$ 는 토크, 길이면 힘이다. 어느 경우든 $Q_j\,\delta q_j$ 는 일이다.

**3단계 — 두 항등식.** 속도는 $\dot{\mathbf{r}}_i = \sum_j (\partial\mathbf{r}_i/\partial q_j)\dot{q}_j + \partial\mathbf{r}_i/\partial t$ 이므로 $\dot{q}_j$ 에 대해 일차식이고

$$
\begin{aligned} &\text{(가)}\ \ \frac{\partial\dot{\mathbf{r}}_i}{\partial\dot{q}_j} = \frac{\partial\mathbf{r}_i}{\partial q_j} \\ &\text{(나)}\ \ \frac{d}{dt}\frac{\partial\mathbf{r}_i}{\partial q_j} = \frac{\partial\dot{\mathbf{r}}_i}{\partial q_j} \end{aligned}
$$

이다. (가)는 "분자와 분모의 점을 함께 지운다", (나)는 "시간 미분과 $q_j$ 편미분의 순서를 바꾼다"(수학 도구 1 '교차 미분의 같음')는 뜻이다.

**4단계 — 관성 항을 $T$ 로.** 곱의 미분과 두 항등식으로

$$
\begin{aligned}
\sum_i m_i\ddot{\mathbf{r}}_i\cdot\frac{\partial\mathbf{r}_i}{\partial q_j}
&= \frac{d}{dt}\sum_i m_i\dot{\mathbf{r}}_i\cdot\frac{\partial\dot{\mathbf{r}}_i}{\partial\dot{q}_j} \\ &\quad - \sum_i m_i\dot{\mathbf{r}}_i\cdot\frac{\partial\dot{\mathbf{r}}_i}{\partial q_j} \\
&= \frac{d}{dt}\frac{\partial T}{\partial\dot{q}_j} - \frac{\partial T}{\partial q_j}
\end{aligned}
$$

이다($T = \sum_i \frac12 m_i\dot{\mathbf{r}}_i^2$ 이므로 $\partial T/\partial\dot{q}_j = \sum_i m_i\dot{\mathbf{r}}_i\cdot\partial\dot{\mathbf{r}}_i/\partial\dot{q}_j$).

**5단계 — 결론.** 1단계 식은 $\sum_j\left[\,Q_j - \dfrac{d}{dt}\dfrac{\partial T}{\partial\dot{q}_j} + \dfrac{\partial T}{\partial q_j}\right]\delta q_j = 0$ 이 되고, $\delta q_j$ 가 독립이므로

$$
\frac{d}{dt}\frac{\partial T}{\partial\dot{q}_j} - \frac{\partial T}{\partial q_j} = Q_j
$$

이다. 주어진 힘이 퍼텐셜에서 나오면 $Q_j = -\partial U/\partial q_j$ 이고, $U$ 는 $\dot{q}$ 에 무관하므로 $\mathcal{L} = T - U$ 로 묶어 해밀턴 원리의 결과와 같은 라그랑주 방정식을 얻는다. 퍼텐셜로 쓸 수 없는 힘(마찰, 공기 저항, 손으로 미는 힘)이 섞여 있으면 그 부분만 일반화 힘 $Q_j'$ 로 남긴다.

$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial\dot{q}_j} - \frac{\partial \mathcal{L}}{\partial q_j} = Q_j'
$$

다섯 단계의 뼈대는 이렇다.

| 단계 | 하는 일 | 쓰는 것 | 얻는 것 |
|---|---|---|---|
| 1 | 뉴턴 법칙에 $\delta\mathbf{r}_i$ 를 내적해 더한다 | 이상적인 구속력은 가상 일을 하지 않는다 | 구속력이 없는 식(달랑베르 원리) |
| 2 | $\delta\mathbf{r}_i$ 를 $\delta q_j$ 로 옮긴다 | $\mathbf{r}_i = \mathbf{r}_i(q, t)$, 시간은 멈춘 채 | 일반화 힘 $Q_j$ |
| 3 | 속도를 $\dot{q}_j$ 의 일차식으로 쓴다 | 미분 순서 바꾸기 | 두 항등식 (가), (나) |
| 4 | 관성 항을 $T$ 로 묶는다 | 곱의 미분, (가), (나) | $\dfrac{d}{dt}\dfrac{\partial T}{\partial\dot{q}_j} - \dfrac{\partial T}{\partial q_j}$ |
| 5 | $\delta q_j$ 의 계수를 0으로 놓는다 | $\delta q_j$ 가 독립(홀로노믹) | $Q_j$ 가 오른쪽에 놓인 라그랑주 방정식 |

**적용 한계** 이 유도는 ① 구속력이 가상 일을 하지 않는다(미끄럼 마찰이 있는 면은 예외: 마찰력은 주어진 힘 쪽으로 옮겨야 한다) ② 일반화 좌표가 독립이다(홀로노믹)라는 두 가정에 기대고 있다.

#### 예제 3 — 마찰이 있는 경사면: 일반화 힘 넣기

경사각 $\alpha = 30.0^\circ$ 인 고정된 경사면에서 질량 $m$ 인 상자가 미끄러져 내려간다. 운동 마찰 계수는 $\mu = 0.200$ 이다. 경사면을 따라 아래쪽으로 잰 거리 $s$ 를 일반화 좌표로 하여 가속도를 구하시오.

**풀이**
① $T = \frac12 m\dot{s}^2$, $U = -mgs\sin\alpha$ (내려갈수록 낮아짐) → $\mathcal{L} = \frac12 m\dot{s}^2 + mgs\sin\alpha$.
② 마찰력은 퍼텐셜이 없으므로 일반화 힘으로: 크기 $\mu N = \mu mg\cos\alpha$ 이고 $s$ 가 커지는 쪽의 반대이므로 $Q_s' = -\mu mg\cos\alpha$ (상자가 내려가는 동안).
③ 라그랑주 방정식: $m\ddot{s} - mg\sin\alpha = -\mu mg\cos\alpha$.

$$
\begin{aligned}
\ddot{s} &= g(\sin\alpha - \mu\cos\alpha) \\
&= 9.80\,(0.500 - 0.200 \times 0.866) = 3.20\ \mathrm{m/s^2}
\end{aligned}
$$

**점검** $\mu = 0$ 이면 $g\sin\alpha$, $\alpha = 90^\circ$ 이면 자유 낙하 $g$ 로 맞는 극한을 준다. 다만 여기서는 수직 항력 $N = mg\cos\alpha$ 를 경사면에 수직한 방향의 힘 균형에서 따로 가져왔다. 수직 항력 자체를 라그랑주 형식 안에서 구하는 방법은 ⑦에서 다룬다.

#### 라그랑지안은 하나로 정해지지 않는다

$\mathcal{L}$ 에 좌표와 시간의 임의의 함수 $F(q, t)$ 의 시간 전미분을 더해도 운동 방정식은 바뀌지 않는다.

$$
\begin{aligned} &\mathcal{L}' = \mathcal{L} + \frac{dF(q, t)}{dt} \\ &\Longrightarrow\; S' = S + F(q_2, t_2) - F(q_1, t_1) \end{aligned}
$$

끝점이 고정되어 있으므로 더해진 부분은 상수이고 $\delta S' = \delta S$ 이다. 또 $\mathcal{L}$ 에 상수를 곱하거나 더해도 같다. 이 자유가 ⑧에서 전자기장의 **게이지 변환**으로 다시 나타난다.

| 비교 | 뉴턴 역학 | 라그랑주 역학 |
|---|---|---|
| 기본 양 | 벡터(힘, 가속도) | 스칼라($T$, $U$, $\mathcal{L}$) |
| 구속력 | 미지수로 식에 들어온다 | 일반화 좌표를 쓰면 사라진다(필요하면 ⑦) |
| 좌표 바꾸기 | 가속도 성분을 새로 계산 | $T$, $U$ 만 새로 쓰면 된다 |
| 보존 법칙 | 계마다 따로 찾는다 | 순환 좌표·대칭에서 바로 읽는다(⑥, ⑨) |
| 마찰·저항 | 자연스럽게 넣는다 | 일반화 힘 $Q_j'$ 로 따로 넣는다 |

#### ✔ 바로 확인

1. 직교 좌표의 자유 입자에서 $\partial \mathcal{L}/\partial\dot{x}$ 는 어떤 물리량인가?
2. (O/X) 이상적인 구속력은 가상 변위에 대해 일을 하지 않는다.
3. 일반화 좌표가 각 $\theta$ 이면 일반화 힘 $Q_\theta$ 는 어떤 물리량인가?
4. 예제 3에서 $\mu = 0.100$ 이면 가속도는? ($\alpha = 30.0^\circ$)

<details>
<summary>정답</summary>

1. 운동량 $m\dot{x}$.
2. O — 그래서 달랑베르 원리에서 구속력이 사라진다.
3. 토크 — $Q_\theta\,\delta\theta$ 가 일이므로 단위가 $\mathrm{N\cdot m}$.
4. $4.05\ \mathrm{m/s^2}$ — $9.80(0.500 - 0.0866)$.

</details>

### ④ 풀이 예 Ⅰ — 단진자, 애트우드 기계, 움직이는 받침점의 진자

라그랑주 방정식으로 문제를 푸는 순서는 언제나 같다.

> [!IMPORTANT]
> **라그랑주 역학의 풀이 절차**
> 1. 자유도를 세고 일반화 좌표 $q_j$ 를 고른다(구속을 저절로 만족하게).
> 2. 각 입자의 위치를 $q_j$ (와 $t$)로 쓰고, 미분해 **관성계의** 속도 제곱을 구한다 → $T$.
> 3. $U$ 를 $q_j$ 로 쓴다. 퍼텐셜이 없는 힘은 일반화 힘 $Q_j'$ 로 따로 둔다.
> 4. $\mathcal{L} = T - U$ 를 만들고 좌표마다 라그랑주 방정식을 쓴다.
> 5. 평형점, 작은 진동, 보존량을 찾고 극한·차원으로 점검한다.

#### 단진자

추의 위치는 $(\ell\sin\theta, -\ell\cos\theta)$, 속력은 $\ell\dot{\theta}$ 이다.

$$
\mathcal{L} = \frac12 m\ell^2\dot{\theta}^2 + mg\ell\cos\theta
\;\Longrightarrow\;
m\ell^2\ddot{\theta} = -mg\ell\sin\theta
$$

$\ell\ddot{\theta} = -g\sin\theta$ 로, 작은 각이면 $\omega_0 = \sqrt{g/\ell}$ 인 단순 조화 진동이다. 장력은 한 번도 나오지 않았다. 식의 왼쪽 $m\ell^2\ddot{\theta}$ 는 '관성 모멘트 × 각가속도', 오른쪽은 중력의 토크로, 일반물리학 「회전 운동과 각운동량」의 $\tau = I\alpha$ 가 저절로 나왔다. 큰 진폭에서 주기가 길어지는 것은 고전역학 「진동」의 비선형 진동에서 다루었다.

#### 애트우드 기계

질량 $m_1$, $m_2$ 가 반지름 $R$, 관성 모멘트 $I$ 인 도르래에 걸린 늘어나지 않는 줄의 양 끝에 매달려 있다. 줄이 미끄러지지 않으면 자유도는 1이다. $m_1$ 이 내려간 거리를 $x$ 로 잡으면 $m_2$ 는 $x$ 만큼 올라가고, 도르래는 $x/R$ 만큼 돈다.

$$
\begin{aligned}
T &= \tfrac12(m_1 + m_2)\dot{x}^2 + \tfrac12 I\left(\dot{x}/R\right)^2 \\
U &= -m_1 g x + m_2 g x
\end{aligned}
$$

$$
\left(m_1 + m_2 + \frac{I}{R^2}\right)\ddot{x} = (m_1 - m_2)g
$$

'유효 질량' $m_1 + m_2 + I/R^2$ 를 '알짜 중력' $(m_1 - m_2)g$ 가 가속하는 꼴이다. 뉴턴 법칙으로 풀 때는 두 줄의 장력과 도르래의 토크로 식 세 개를 세워 장력을 지워야 했다.

<!-- fig:cmech-3-atwood -->

#### 예제 4 — 도르래의 관성까지 넣은 애트우드 기계

$m_1 = 3.00\ \mathrm{kg}$, $m_2 = 2.00\ \mathrm{kg}$ 이 질량 $M = 1.00\ \mathrm{kg}$ 인 균일한 원판 도르래($I = \frac12 MR^2$)에 걸려 있다. 가속도와 두 줄의 장력을 구하시오.

**풀이**
① 라그랑주 방정식에서 $\ddot{x} = \dfrac{(m_1 - m_2)g}{m_1 + m_2 + M/2} = \dfrac{1.00 \times 9.80}{5.50} = 1.78\ \mathrm{m/s^2}$.
② 장력은 라그랑주 방정식에 나오지 않으므로, 가속도를 안 뒤 각 물체에 뉴턴 법칙을 쓴다(일반물리학에서는 장력을 $T$ 로 썼지만, 이 과목에서는 $T$ 가 운동 에너지이므로 장력을 $\tau$ 로 쓴다): $\tau_1 = m_1(g - \ddot{x}) = 24.1\ \mathrm{N}$, $\tau_2 = m_2(g + \ddot{x}) = 23.2\ \mathrm{N}$.

**점검** $M \to 0$ 이면 일반물리학의 결과 $(m_1 - m_2)g/(m_1 + m_2) = 1.96\ \mathrm{m/s^2}$ 이고 장력이 같아진다. 도르래가 무거우면 두 장력의 차 $(\tau_1 - \tau_2)R = I\ddot{x}/R$ 가 도르래를 돌린다. 수치로 $0.89\ \mathrm{N} \times R = \frac12(1.00)R^2 \times 1.78/R$ 로 맞는다.

#### 움직이는 받침점의 진자

받침점이 정해진 방식으로 $(x_s(t), y_s(t))$ 를 따라 움직인다(시간 의존 구속). 추의 위치는 $x = x_s + \ell\sin\theta$, $y = y_s - \ell\cos\theta$ 이므로

$$
\begin{aligned}
T &= \tfrac12 m\left[(\dot{x}_s + \ell\dot{\theta}\cos\theta)^2 + (\dot{y}_s + \ell\dot{\theta}\sin\theta)^2\right] \\
U &= mg\,(y_s - \ell\cos\theta)
\end{aligned}
$$

이다. 라그랑주 방정식을 정리하면(받침점의 운동만으로 정해지는 항은 $\theta$ 에 무관해 떨어진다)

$$
\ell\ddot{\theta} = -(g + \ddot{y}_s)\sin\theta - \ddot{x}_s\cos\theta
$$

이다. 받침점의 가속도가 중력에 섞여 들어간 꼴이다.

| 받침점의 운동 | 운동 방정식 | 결과 |
|---|---|---|
| 위로 등가속도 $a$ (엘리베이터) | $\ell\ddot{\theta} = -(g + a)\sin\theta$ | $\omega_0 = \sqrt{(g + a)/\ell}$, 유효 중력 $g + a$ |
| 수평으로 등가속도 $A$ | $\ell\ddot{\theta} = -g\sin\theta - A\cos\theta$ | 뒤로 기운 평형 $\tan\theta_0 = -A/g$ |
| 수평 진동 $x_s = d\cos\Omega t$ | 작은 $\theta$: $\ddot{\theta} + \omega_0^2\theta = (d\Omega^2/\ell)\cos\Omega t$ | 강제 진동, $\Omega = \omega_0$ 에서 공명(고전역학 「진동」) |
| 연직 진동 $y_s = d\cos\Omega t$ | 유효 중력이 주기적으로 바뀜 | 매개 공명, 빠른 진동이면 거꾸로 선 진자가 안정(STEP 5) |

<!-- fig:cmech-3-accelerating-pendulum -->

#### 예제 5 — 가속하는 차 안의 진자

수평으로 $A = 3.00\ \mathrm{m/s^2}$ 의 일정한 가속도로 달리는 차의 천장에 길이 $\ell = 1.00\ \mathrm{m}$ 인 진자가 매달려 있다. (1) 평형 각 (2) 평형 둘레의 작은 진동의 주기를 구하시오.

**풀이**
(1) $\ddot{\theta} = 0$ 이면 $\tan\theta_0 = -A/g = -0.306$, $\theta_0 = -17.0^\circ$. 진행 방향의 **뒤쪽**으로 $17.0^\circ$ 기운다.
(2) $\theta = \theta_0 + \eta$ 로 놓고 1차까지 전개하면(디딤돌 4) $\ell\ddot{\eta} = -(g\cos\theta_0 - A\sin\theta_0)\eta$. $\cos\theta_0 = g/\sqrt{g^2 + A^2}$, $\sin\theta_0 = -A/\sqrt{g^2 + A^2}$ 를 넣으면

$$
\begin{aligned}
\omega^2 &= \frac{\sqrt{g^2 + A^2}}{\ell} = 10.25\ \mathrm{s^{-2}} \\
\omega &= 3.20\ \mathrm{rad/s}, \qquad T = 1.96\ \mathrm{s}
\end{aligned}
$$

정지한 차의 $2.01\ \mathrm{s}$ 보다 조금 짧다.

**의미** 진자는 '유효 중력' $\mathbf{g}_\text{eff} = \mathbf{g} - \mathbf{A}$ (크기 $\sqrt{g^2 + A^2}$, 뒤로 기운 방향) 속에 있는 것처럼 움직인다. 가속 기준틀의 관성력(「비관성 기준틀」에서 다룬다)을 따로 도입하지 않고도, 관성계의 $T$ 를 정직하게 쓰기만 하면 같은 결과가 나온다.

#### ✔ 바로 확인

1. 단진자의 라그랑주 방정식 $m\ell^2\ddot{\theta} = -mg\ell\sin\theta$ 의 양변은 각각 어떤 물리량인가?
2. 예제 4에서 도르래 질량을 $M = 2.00\ \mathrm{kg}$ 으로 바꾸면 가속도는?
3. 위로 $2.0\ \mathrm{m/s^2}$ 으로 가속하는 엘리베이터 안에서 길이 $0.80\ \mathrm{m}$ 인 진자의 작은 진동 주기는?
4. (O/X) 받침점이 수평으로 진동하는 진자는 작은 각에서 강제 조화 진동자와 같은 방정식을 따른다.

<details>
<summary>정답</summary>

1. 왼쪽: 관성 모멘트 × 각가속도(각운동량의 변화율), 오른쪽: 중력의 토크.
2. $1.63\ \mathrm{m/s^2}$ — $9.80/(5.00 + 1.00)$.
3. $1.64\ \mathrm{s}$ — $2\pi\sqrt{0.80/11.8}$.
4. O — 구동 진폭은 $d\Omega^2/\ell$ 이다.

</details>

### ⑤ 풀이 예 Ⅱ — 구면 진자, 회전하는 고리 위의 구슬, 이중 진자

#### 구면 진자

진자가 한 평면에 묶이지 않고 어느 방향으로든 흔들릴 수 있으면 자유도는 2이다. 연직 아래에서 잰 극각 $\theta$ 와 방위각 $\phi$ 를 쓰면(디딤돌 3의 구면 좌표, $r = \ell$ 고정, 아래쪽을 기준으로 잡아 $z = -\ell\cos\theta$)

$$
\mathcal{L} = \frac12 m\ell^2\left(\dot{\theta}^2 + \sin^2\theta\,\dot{\phi}^2\right) + mg\ell\cos\theta
$$

$$
\begin{aligned}
\theta:&\quad \ell\ddot{\theta} = \ell\sin\theta\cos\theta\,\dot{\phi}^2 - g\sin\theta \\
\phi:&\quad \frac{d}{dt}\left(m\ell^2\sin^2\theta\,\dot{\phi}\right) = 0
\end{aligned}
$$

이다. 두 번째 식은 $\mathcal{L}$ 에 $\phi$ 가 없기 때문에 생긴 보존 법칙으로, $p_\phi = m\ell^2\sin^2\theta\,\dot{\phi}$ 는 연직축 둘레의 각운동량이다(⑥). 첫 식의 $\sin\theta\cos\theta\,\dot{\phi}^2$ 항은 방위 방향 회전이 만드는 '원심' 효과이다.

**원뿔 진자** $\theta = \theta_0$ 로 일정하게 도는 운동은 첫 식에서 $\ddot{\theta} = 0$ 으로 놓아 $\dot{\phi}_0^2 = g/(\ell\cos\theta_0)$ 이다(일반물리학 「뉴턴 법칙과 그 응용」의 원뿔 진자와 같다).

**원뿔 진자 둘레의 작은 진동** $p_\phi$ 를 고정하면 $\theta$ 만의 1차원 문제가 된다. 계산은 네 걸음이다.

| 순서 | 하는 일 | 얻는 식 |
|---|---|---|
| 1 | 고정한 $p_\phi = m\ell^2\sin^2\theta_0\,\dot{\phi}_0$ 로 $\dot{\phi}$ 를 쓴다 | $\dot{\phi} = \dfrac{p_\phi}{m\ell^2\sin^2\theta} = \dfrac{\sin^2\theta_0}{\sin^2\theta}\,\dot{\phi}_0$ |
| 2 | 첫 식에 넣어 $\ddot{\theta} = F(\theta)$ 꼴로 만든다 | $F(\theta) = \dot{\phi}_0^2\sin^4\theta_0\,\dfrac{\cos\theta}{\sin^3\theta} - \dfrac{g}{\ell}\sin\theta$ |
| 3 | $\theta = \theta_0 + \eta$ 로 전개하는 데(디딤돌 4) 필요한 미분을 한다 | $\dfrac{d}{d\theta}\dfrac{\cos\theta}{\sin^3\theta} = -\dfrac{\sin^2\theta + 3\cos^2\theta}{\sin^4\theta}$ |
| 4 | 원뿔 진자 조건 $g/\ell = \dot{\phi}_0^2\cos\theta_0$ 을 넣는다 | $-F'(\theta_0) = \dot{\phi}_0^2(\sin^2\theta_0 + 3\cos^2\theta_0) + \dot{\phi}_0^2\cos^2\theta_0$ |

이 $-F'(\theta_0)$ 이 작은 진동의 각진동수의 제곱 $\Omega^2$ 이므로(디딤돌 4)

$$
\Omega^2 = \dot{\phi}_0^2\left(1 + 3\cos^2\theta_0\right)
$$

이다. $\theta$ 의 진동수 $\Omega$ 와 방위각 회전수 $\dot{\phi}_0$ 의 비가 일반적으로 유리수가 아니므로 궤적은 닫히지 않고, 타원이 조금씩 돌아가는 꽃잎 무늬(로제트)를 그린다.

<!-- fig:cmech-3-spherical-pendulum -->

#### 예제 6 — 원뿔 진자와 그 흔들림

길이 $\ell = 1.00\ \mathrm{m}$ 인 구면 진자가 $\theta_0 = 30.0^\circ$ 로 원뿔 운동을 한다. (1) 한 바퀴 도는 시간 (2) 이 운동을 살짝 건드렸을 때 $\theta$ 가 흔들리는 각진동수와, 한 번 흔들리는 동안 방위각이 도는 각을 구하시오.

**풀이**
(1) $\dot{\phi}_0 = \sqrt{g/(\ell\cos\theta_0)} = \sqrt{9.80/0.866} = 3.36\ \mathrm{rad/s}$, 주기 $2\pi/\dot{\phi}_0 = 1.87\ \mathrm{s}$.
(2) $\Omega = \dot{\phi}_0\sqrt{1 + 3(0.750)} = 3.36 \times 1.80 = 6.06\ \mathrm{rad/s}$. $\theta$ 가 한 번 흔들리는 시간 $2\pi/\Omega$ 동안 방위각은 $2\pi\,\dot{\phi}_0/\Omega = 360^\circ/1.80 = 200^\circ$ 돈다.

**점검** $\theta_0 \to 0$ 이면 $\Omega \to 2\dot{\phi}_0$ 이고 $\dot{\phi}_0 \to \omega_0 = \sqrt{g/\ell}$ 이다. 작은 각의 구면 진자는 2차원 등방 조화 진동자이고, 그 궤도는 중심이 받침점 바로 아래인 타원이어서 지름 방향 거리가 한 바퀴에 두 번 진동한다(고전역학 「진동」의 2차원 진동). 맞는 극한이다.

#### 회전하는 고리 위의 구슬

반지름 $R$ 인 원형 고리가 연직 지름을 축으로 일정한 각속도 $\omega$ 로 돈다(모터가 돌린다). 고리에 꿰인 질량 $m$ 인 구슬이 마찰 없이 미끄러진다. 고리 맨 아래에서 잰 각 $\theta$ 가 유일한 일반화 좌표이다(예제 1 (4)). 구슬의 관성계 속도는 고리를 따라가는 성분 $R\dot{\theta}$ 와 고리와 함께 도는 성분 $R\sin\theta\,\omega$ 가 서로 수직이므로

$$
\mathcal{L} = \frac12 mR^2\left(\dot{\theta}^2 + \omega^2\sin^2\theta\right) + mgR\cos\theta
$$

$$
\ddot{\theta} = \left(\omega^2\cos\theta - \frac{g}{R}\right)\sin\theta
$$

이다. 평형점($\ddot{\theta} = 0$)은 $\sin\theta = 0$ 인 맨 아래($\theta = 0$)와 맨 위($\theta = \pi$), 그리고

$$
\cos\theta_0 = \frac{g}{R\omega^2} \quad (\omega > \omega_c \equiv \sqrt{g/R}\ \text{일 때만})
$$

인 한 쌍의 점 $\pm\theta_0$ 이다. 디딤돌 4로 안정성을 따지면

| 평형점 | $\omega < \omega_c$ | $\omega > \omega_c$ |
|---|---|---|
| 맨 아래 $\theta = 0$ | 안정, $\omega_\text{진동}^2 = g/R - \omega^2$ | 불안정 |
| 옆 $\pm\theta_0$ | 없음 | 안정, $\omega_\text{진동}^2 = \omega^2\sin^2\theta_0 = \omega^2 - \dfrac{g^2}{R^2\omega^2}$ |
| 맨 위 $\theta = \pi$ | 불안정 | 불안정 |

이다. 회전이 느릴 때는 구슬이 맨 아래에 머문다. $\omega$ 가 임계값 $\omega_c$ 를 넘는 순간 맨 아래가 불안정해지고 안정한 평형점이 둘로 갈라져 구슬은 둘 중 하나로 올라간다. 계의 대칭($\theta \to -\theta$)은 그대로인데 실제 상태가 한쪽을 고르는 이 현상을 **갈래질(bifurcation)** 또는 대칭 깨짐이라 한다. 고리를 돌리는 장치는 증기 기관의 원심 조속기와 같은 원리이다(STEP 6).

<!-- fig:cmech-3-rotating-hoop -->

#### 예제 7 — 고리 위 구슬의 평형과 진동

$R = 0.100\ \mathrm{m}$ 인 고리가 $\omega = 15.0\ \mathrm{rad/s}$ 로 돈다. (1) 임계 각속도 $\omega_c$ (rpm으로도) (2) 구슬의 안정한 평형 각 (3) 그 둘레의 작은 진동의 각진동수를 구하시오.

**풀이**
(1) $\omega_c = \sqrt{9.80/0.100} = 9.90\ \mathrm{rad/s} = 94.5\ \mathrm{rpm}$.
(2) $\cos\theta_0 = 9.80/(0.100 \times 225) = 0.436$, $\theta_0 = \pm 64.2^\circ$.
(3) $\omega_\text{진동} = \omega\sin\theta_0 = 15.0 \times 0.900 = 13.5\ \mathrm{rad/s}$.

**점검** $\omega \to \omega_c^+$ 이면 $\theta_0 \to 0$, $\omega_\text{진동} \to 0$ 이다. 갈래질 점에서는 되돌리는 힘이 사라져 진동이 한없이 느려진다(임계 느려짐). $\omega \to \infty$ 이면 $\theta_0 \to 90^\circ$ 로, 구슬이 고리의 가장 바깥쪽으로 밀려난다.

<!-- sim:mj-hoop-bead-bifurcation -->

#### 이중 진자

길이 $\ell_1$, $\ell_2$ 인 가벼운 막대 두 개와 추 $m_1$, $m_2$ 로 된 평면 이중 진자에서, 각 막대가 연직 아래와 이루는 각 $\theta_1$, $\theta_2$ 를 쓴다. 추 2의 속도는 추 1의 속도 $\ell_1\dot{\theta}_1$ 과 추 1에 대한 상대 속도 $\ell_2\dot{\theta}_2$ 의 벡터 합이고, 두 벡터 사이의 각이 $\theta_1 - \theta_2$ 이므로 $v_2^2 = \ell_1^2\dot{\theta}_1^2 + \ell_2^2\dot{\theta}_2^2 + 2\ell_1\ell_2\dot{\theta}_1\dot{\theta}_2\cos(\theta_1 - \theta_2)$ 이다.

$$
\begin{aligned}
\mathcal{L} ={}& \tfrac12(m_1 + m_2)\ell_1^2\dot{\theta}_1^2 + \tfrac12 m_2\ell_2^2\dot{\theta}_2^2 \\
&+ m_2\ell_1\ell_2\dot{\theta}_1\dot{\theta}_2\cos(\theta_1 - \theta_2) \\
&+ (m_1 + m_2)g\ell_1\cos\theta_1 + m_2 g\ell_2\cos\theta_2
\end{aligned}
$$

라그랑주 방정식은

$$
\begin{aligned}
&(m_1 + m_2)\ell_1\ddot{\theta}_1 + m_2\ell_2\left[\ddot{\theta}_2\cos(\theta_1 - \theta_2) + \dot{\theta}_2^2\sin(\theta_1 - \theta_2)\right] \\
&\qquad = -(m_1 + m_2)g\sin\theta_1 \\
&\ell_2\ddot{\theta}_2 + \ell_1\left[\ddot{\theta}_1\cos(\theta_1 - \theta_2) - \dot{\theta}_1^2\sin(\theta_1 - \theta_2)\right] = -g\sin\theta_2
\end{aligned}
$$

이다. 뉴턴 법칙으로 같은 식을 얻으려면 두 막대의 장력(또는 힘)을 미지수로 넣고 네 개의 성분 방정식에서 지워야 한다. 라그랑지안으로는 몇 줄이면 된다.

작은 각에서 $m_1 = m_2$, $\ell_1 = \ell_2 = \ell$ 이면 이 식을 선형화해 두 개의 기준 진동수 $\omega^2 = (2 \mp \sqrt{2})\,g/\ell$ 을 얻는다($\omega = 0.765\sqrt{g/\ell}$ 인 같은 방향 흔들림과 $1.85\sqrt{g/\ell}$ 인 엇갈린 흔들림). 이 값을 구하는 일반적인 방법(질량 행렬과 힘 상수 행렬)은 「결합 진동과 파동」에서 다룬다. 진폭이 크면 운동은 처음 조건에 극도로 민감한 혼돈 운동이 되며, 이것은 「해밀턴 역학과 비선형 동역학」의 주제이다.

<!-- fig:cmech-3-double-pendulum -->

#### ✔ 바로 확인

1. 구면 진자의 라그랑지안에 $\phi$ 가 없다는 사실에서 얻는 보존량을 식으로 쓰시오.
2. 반지름 $0.20\ \mathrm{m}$ 인 고리의 임계 각속도 $\omega_c$ 는?
3. (O/X) 회전하는 고리 위의 구슬에서 $\omega > \omega_c$ 이면 맨 아래 평형점이 불안정해진다.
4. 같은 두 진자로 된 이중 진자의 작은 진동 기준 진동수 두 개의 비는 얼마인가?

<details>
<summary>정답</summary>

1. $p_\phi = m\ell^2\sin^2\theta\,\dot{\phi} =$ 일정(연직축 둘레의 각운동량).
2. $7.0\ \mathrm{rad/s}$ — $\sqrt{9.80/0.20}$.
3. O — 맨 아래의 $\omega_\text{진동}^2 = g/R - \omega^2$ 가 음수가 된다.
4. 약 2.41 — $\sqrt{(2 + \sqrt{2})/(2 - \sqrt{2})} = 1 + \sqrt{2}$.

</details>

### ⑥ 일반화 운동량과 순환 좌표, 에너지 함수

#### 일반화 운동량과 순환 좌표

좌표 $q_j$ 에 짝지어진 **일반화 운동량(generalized momentum)** 또는 정준 운동량을 다음과 같이 정의한다.

$$
p_j \equiv \frac{\partial \mathcal{L}}{\partial\dot{q}_j}
$$

그러면 라그랑주 방정식은 $\dot{p}_j = \partial \mathcal{L}/\partial q_j$ 로, "일반화 운동량의 변화율 = 넓은 뜻의 일반화 힘"이 된다(③의 $Q_j = -\partial U/\partial q_j$ 에 원심 항 같은 운동 에너지의 몫 $\partial T/\partial q_j$ 가 더해진 것이다). 만약 $\mathcal{L}$ 에 어떤 좌표 $q_k$ 가 **드러나게 들어 있지 않으면**(그 속도 $\dot{q}_k$ 는 들어 있어도 된다) 그 좌표를 **순환 좌표(cyclic coordinate)** 또는 무시할 수 있는 좌표라 하고

$$
\frac{\partial \mathcal{L}}{\partial q_k} = 0 \;\Longrightarrow\; p_k = \text{일정}
$$

이다. 보존 법칙을 찾으려고 애쓸 필요 없이, 라그랑지안을 **보기만 하면** 보존량이 나온다(디딤돌 2 보기 2의 구조).

| 계와 좌표 | 순환 좌표 | 보존되는 $p_k$ | 물리적 뜻 |
|---|---|---|---|
| 자유 입자, 직교 좌표 | $x$ | $m\dot{x}$ | 선운동량 |
| 구면 진자 | $\phi$ | $m\ell^2\sin^2\theta\,\dot{\phi}$ | 연직축 둘레의 각운동량 |
| 중심력 $U(r)$, 평면 극좌표 | $\phi$ | $mr^2\dot{\phi}$ | 각운동량(「중심력과 궤도 운동」의 출발점) |
| 매끄러운 바닥 위의 쐐기와 블록 | 쐐기 위치 $X$ | 계의 수평 운동량 | 수평 방향으로 외력이 없다 |
| 균일한 자기장 속 전하(⑧) | $\phi$ | $m\rho^2\dot{\phi} + \frac12 qB\rho^2$ | 운동 각운동량과 다른 정준 각운동량 |

일반화 운동량은 차원도 뜻도 좌표에 따라 다르다. $q$ 가 길이면 운동량($\mathrm{kg\cdot m/s}$), 각이면 각운동량($\mathrm{J\cdot s}$)이고, 전자기장 속에서는 $m\mathbf{v}$ 와 아예 다르다.

<!-- fig:cmech-3-wedge-block -->

#### 예제 8 — 미끄러지는 쐐기 위의 블록

매끄러운 수평 바닥 위에 질량 $M = 4.00\ \mathrm{kg}$, 경사각 $\alpha = 30.0^\circ$ 인 쐐기가 놓여 있고, 그 매끄러운 빗면에서 질량 $m = 1.00\ \mathrm{kg}$ 인 블록이 미끄러져 내려간다. 쐐기의 가속도와 블록의 (쐐기에 대한) 가속도를 구하시오.

**풀이**
① 일반화 좌표: 쐐기의 수평 위치 $X$, 빗면을 따라 아래로 잰 블록의 거리 $s$. 블록의 위치는 $(X + s\cos\alpha,\ -s\sin\alpha)$.
② $\mathcal{L} = \frac12 M\dot{X}^2 + \frac12 m\left(\dot{X}^2 + 2\dot{X}\dot{s}\cos\alpha + \dot{s}^2\right) + mgs\sin\alpha$.
③ $X$ 는 순환 좌표: $p_X = (M + m)\dot{X} + m\dot{s}\cos\alpha =$ 일정 → $(M + m)\ddot{X} = -m\ddot{s}\cos\alpha$.
④ $s$ 의 방정식: $m\ddot{s} + m\ddot{X}\cos\alpha = mg\sin\alpha$.
⑤ 두 식을 연립하면

$$
\begin{aligned} \ddot{s} &= \frac{(M + m)g\sin\alpha}{M + m\sin^2\alpha} \\ \ddot{X} &= -\frac{mg\sin\alpha\cos\alpha}{M + m\sin^2\alpha} \end{aligned}
$$

수치: $\ddot{s} = 5.00 \times 9.80 \times 0.500/4.25 = 5.76\ \mathrm{m/s^2}$, $\ddot{X} = -4.244/4.25 = -0.998\ \mathrm{m/s^2}$ (블록이 미끄러지는 수평 방향의 반대로).

**점검** $M \to \infty$ 이면 $\ddot{s} \to g\sin\alpha$, $\ddot{X} \to 0$ 으로 고정 빗면이 된다. 블록의 수평 가속도 $\ddot{X} + \ddot{s}\cos\alpha = 3.99\ \mathrm{m/s^2}$ 와 쐐기의 것을 질량으로 가중하면 $4.00(-0.998) + 1.00(3.99) \approx 0$ 으로 수평 운동량 보존과 맞는다. 뉴턴 법칙으로 풀면 미지의 수직 항력(이 경우 $7.99\ \mathrm{N}$, 고정 빗면의 $mg\cos\alpha = 8.49\ \mathrm{N}$ 보다 작다)을 함께 풀어야 한다.

#### 에너지 함수와 그 보존

라그랑지안이 시간을 드러나게 포함하지 않을 때 보존되는 양을 찾자. **에너지 함수(energy function)** 를

$$
\begin{aligned} h &\equiv \sum_j \dot{q}_j\frac{\partial \mathcal{L}}{\partial\dot{q}_j} - \mathcal{L} \\ &= \sum_j p_j\dot{q}_j - \mathcal{L} \end{aligned}
$$

로 정의한다. 시간으로 미분하고(디딤돌 1의 전미분) 라그랑주 방정식 $\dot{p}_j = \partial \mathcal{L}/\partial q_j$ 를 쓰면

$$
\begin{aligned}
\frac{dh}{dt} &= \sum_j\left(\dot{p}_j\dot{q}_j + p_j\ddot{q}_j\right) \\ &\quad - \sum_j\left(\frac{\partial \mathcal{L}}{\partial q_j}\dot{q}_j + p_j\ddot{q}_j\right) - \frac{\partial \mathcal{L}}{\partial t} \\
&= -\frac{\partial \mathcal{L}}{\partial t}
\end{aligned}
$$

이다. 따라서 **$\mathcal{L}$ 이 $t$ 를 드러나게 포함하지 않으면 $h$ 는 보존된다.** 이것은 디딤돌 2의 벨트라미 항등식과 같은 구조이다.

$h$ 는 언제 역학적 에너지 $E = T + U$ 와 같은가? 구속이 시간에 무관하면 $\mathbf{r}_i = \mathbf{r}_i(q)$ 이고 $T$ 는 일반화 속도의 **2차 동차식** $T = \frac12\sum_{jk} M_{jk}(q)\dot{q}_j\dot{q}_k$ 이다. 동차 함수에 대한 오일러 정리로 $\sum_j \dot{q}_j\,\partial T/\partial\dot{q}_j = 2T$ 이고, $U$ 가 속도에 무관하면

$$
h = 2T - (T - U) = T + U = E
$$

이다. 두 조건은 서로 다르다.

| 조건 | 결과 |
|---|---|
| $\partial \mathcal{L}/\partial t = 0$ | $h$ 가 보존된다 |
| 구속이 시간 무관 + $U$ 가 속도 무관 | $h = T + U$ |
| 둘 다 | 역학적 에너지 보존 |

회전하는 고리 위의 구슬은 첫째 조건만 만족한다. $\mathcal{L}$ 에 $t$ 가 없으므로

$$
h = \frac12 mR^2\dot{\theta}^2 - \frac12 mR^2\omega^2\sin^2\theta - mgR\cos\theta
$$

가 보존된다. 그런데 $E = \frac12 mR^2(\dot{\theta}^2 + \omega^2\sin^2\theta) - mgR\cos\theta$ 와는 $mR^2\omega^2\sin^2\theta$ 만큼 다르며, $E$ 는 보존되지 않는다. 구슬이 바깥으로 나가면 각운동량이 커지는데, 고리를 일정한 각속도로 유지하려면 모터가 토크를 걸어 일을 해야 하기 때문이다(도전 문제 17). 거꾸로 $h = E$ 이지만 둘 다 보존되지 않는 계도 있다. 단진자까지 세 경우를 나란히 놓으면 이렇다.

| 계 | $h$ | $h$ 와 $E$ | $E$ |
|---|---|---|---|
| 단진자(받침점 고정) | 보존된다 | 같다 | 보존된다 |
| 일정한 각속도로 도는 고리 위의 구슬 | 보존된다 | 다르다 | 보존되지 않는다 |
| 시간에 의존하는 퍼텐셜(예: 세기가 변하는 외부 장) 속의 입자 | 보존되지 않는다 | 같다 | 보존되지 않는다 |

$h$ 를 $q$ 와 $p$ 의 함수로 다시 쓴 것이 해밀토니안이며, 「해밀턴 역학과 비선형 동역학」의 출발점이다.

#### ✔ 바로 확인

1. $\mathcal{L} = \frac12 m(\dot{x}^2 + \dot{y}^2) - mgy$ 에서 순환 좌표와 보존되는 일반화 운동량은?
2. (O/X) $\mathcal{L}$ 이 시간을 드러나게 포함하지 않으면 언제나 $T + U$ 가 보존된다.
3. 예제 8에서 처음에 모두 정지해 있었다면, 블록이 빗면을 따라 $0.50\ \mathrm{m/s}$ 로 미끄러질 때 쐐기의 속력은?
4. 빈칸: $T$ 가 일반화 속도의 2차 (    )식이면 $\sum_j\dot{q}_j\,\partial T/\partial\dot{q}_j = 2T$ 이다.

<details>
<summary>정답</summary>

1. $x$, $p_x = m\dot{x}$ — 수평 방향으로 힘이 없다.
2. X — $h$ 가 보존될 뿐이다. 회전 고리처럼 구속이 시간에 의존하면 $h \ne T + U$ 이다.
3. $0.087\ \mathrm{m/s}$ — $p_X = 0$ 에서 $\dot{X} = -m\dot{s}\cos\alpha/(M + m) = -0.433/5.00$.
4. 동차 — 오일러의 동차 함수 정리.

</details>

### ⑦ 라그랑주 미정 승수와 구속력

일반화 좌표로 구속을 녹이면 구속력이 사라진다. 장점이지만, 줄이 끊어지지 않을지, 물체가 면에서 떨어지지 않을지 알고 싶을 때는 구속력이 필요하다. 그럴 때는 **구속을 일부러 녹이지 않고** 좌표를 하나 더 쓴 뒤, 구속식을 라그랑주 승수(수학 도구 1 '라그랑주 승수법')로 붙인다.

좌표 $q_1, \dots, q_n$ 사이에 구속식 $g(q, t) = 0$ 이 있으면 $\delta q_j$ 들은 $\sum_j (\partial g/\partial q_j)\delta q_j = 0$ 으로 묶여 있어 ②의 결론("각 괄호가 0")을 쓸 수 없다. 대신 $\delta S = 0$ 에 $\lambda(t)\sum_j(\partial g/\partial q_j)\delta q_j = 0$ 을 더하고, 묶이지 않은 것처럼 각 계수를 0으로 놓도록 $\lambda$ 를 고른다(제약 있는 극값과 같은 논리).

$$
\begin{aligned} &\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial\dot{q}_j} - \frac{\partial \mathcal{L}}{\partial q_j} = \lambda\frac{\partial g}{\partial q_j} \\ &g(q, t) = 0 \end{aligned}
$$

미지수 $q_1, \dots, q_n, \lambda$ 가 $n + 1$ 개, 식도 $n + 1$ 개이다. ③의 달랑베르 유도와 견주면 오른쪽 $Q_j^\text{구속} = \lambda\,\partial g/\partial q_j$ 가 바로 **구속력의 일반화 힘**이다. 구속식이 $\sum_j a_j\dot{q}_j + a_t = 0$ 꼴의 속도 조건(비홀로노믹, 굴러가는 동전)이면 $\partial g/\partial q_j$ 자리에 $a_j$ 를 넣으면 된다. 구속식을 거리 차원으로 쓰면 $\lambda$ 는 힘, 각 차원이면 토크가 된다.

주어진 힘이 모두 퍼텐셜에서 나올 때, 구속을 다루는 두 방법을 견주면 이렇다.

| 무엇 | 구속을 좌표에 녹인다(①) | 녹이지 않고 승수를 붙인다 |
|---|---|---|
| 좌표 | 구속을 저절로 만족하는 독립 좌표 | 구속식 $g(q, t) = 0$ 으로 묶인 좌표 |
| 방정식의 오른쪽 | $0$ | $\lambda\,\partial g/\partial q_j$ |
| 구속력 | 식에 나타나지 않는다 | $\lambda$ 와 함께 구해진다 |

#### 예제 9 — 반구에서 미끄러져 떨어지는 물체

반지름 $R$ 인 매끄러운 반구의 꼭대기에서 작은 물체가 거의 정지 상태로 미끄러지기 시작한다. 수직 항력을 각 $\theta$(꼭대기에서 잰 각)의 함수로 구하고, 물체가 면에서 떨어지는 각을 구하시오.

**풀이**
① 구속을 녹이지 않고 극좌표 $(r, \theta)$ 를 쓴다. 구속식 $g = r - R = 0$.
② $\mathcal{L} = \frac12 m(\dot{r}^2 + r^2\dot{\theta}^2) - mgr\cos\theta$.
③ 승수를 붙인 방정식:

$$
\begin{aligned}
r:&\quad m\ddot{r} - mr\dot{\theta}^2 + mg\cos\theta = \lambda \\
\theta:&\quad \frac{d}{dt}(mr^2\dot{\theta}) - mgr\sin\theta = 0
\end{aligned}
$$

④ $r = R$ 을 넣으면 $\lambda = mg\cos\theta - mR\dot{\theta}^2$. $\partial g/\partial r = 1$ 이므로 $\lambda$ 는 지름 바깥 방향의 구속력, 곧 수직 항력 $N$ 이다.
⑤ $\theta$ 식에 $\dot{\theta}$ 를 곱해 적분하면(에너지 보존) $R\dot{\theta}^2 = 2g(1 - \cos\theta)$. 따라서

$$
N = mg\,(3\cos\theta - 2)
$$

⑥ 면은 밀 수만 있고 당길 수는 없다($N \ge 0$, 부등식 구속). $N = 0$ 이 되는 $\cos\theta = 2/3$, 곧 $\theta = 48.2^\circ$ 에서 물체가 면을 떠난다. 그 뒤로는 구속이 없어지고 포물선 운동이 이어진다.

**점검** $\theta = 0$ 에서 $N = mg$ (정지한 물체), 차원은 힘이다. 떨어지는 각은 $m$, $g$, $R$ 에 무관하다.

<!-- fig:cmech-3-hemisphere-normal -->

#### 예제 10 — 경사면을 굴러 내려가는 원판: 마찰력 구하기

질량 $m$, 반지름 $R$, 관성 모멘트 $I = \frac12 mR^2$ 인 원판이 경사각 $\alpha$ 인 빗면을 미끄럼 없이 굴러 내려간다. 가속도와 정지 마찰력, 미끄러지지 않기 위한 최소 정지 마찰 계수를 구하시오. ($\alpha = 30.0^\circ$)

**풀이**
① 좌표: 빗면을 따라 내려간 거리 $x$, 회전각 $\phi$. 구속(굴림 조건) $g = x - R\phi = 0$.
② $\mathcal{L} = \frac12 m\dot{x}^2 + \frac12 I\dot{\phi}^2 + mgx\sin\alpha$.
③ $x$: $m\ddot{x} - mg\sin\alpha = \lambda$, $\phi$: $I\ddot{\phi} = -\lambda R$.
④ $\ddot{\phi} = \ddot{x}/R$ 를 넣으면 $\lambda = -I\ddot{x}/R^2$, 그리고

$$
\begin{aligned}
\ddot{x} &= \frac{g\sin\alpha}{1 + I/mR^2} \\
&= \frac23 g\sin\alpha = 3.27\ \mathrm{m/s^2}
\end{aligned}
$$

⑤ $x$ 방향 구속력 $\lambda = -\frac13 mg\sin\alpha$ 는 빗면 위쪽을 향하는 정지 마찰력이다: $f = \frac13 mg\sin\alpha$. 필요한 마찰 계수는 $\mu_\text{min} = f/(mg\cos\alpha) = \frac13\tan\alpha = 0.192$.

**점검** 고리($I = mR^2$)면 $\ddot{x} = \frac12 g\sin\alpha = 2.45\ \mathrm{m/s^2}$, 속이 찬 구($I = \frac25 mR^2$)면 $3.50\ \mathrm{m/s^2}$ 로 일반물리학 「회전 운동과 각운동량」의 굴림 경주 결과와 같다. 정지 마찰력은 접점이 미끄러지지 않으므로 일을 하지 않는다(이상적 구속력).

<!-- fig:cmech-3-constraint-forces -->

두 예제에서 승수가 어떤 구속력이 되었는지 모으면 이렇다.

| 구속식 | 방정식 | 오른쪽의 일반화 힘 | 뜻 |
|---|---|---|---|
| $r - R = 0$ (예제 9) | $r$ | $\lambda = mg(3\cos\theta - 2)$ | 지름 바깥 방향의 수직 항력 |
| $x - R\phi = 0$ (예제 10) | $x$ | $\lambda = -\frac13 mg\sin\alpha$ | 빗면 위쪽을 향하는 정지 마찰력 |
| 위와 같음 | $\phi$ | $-\lambda R = \frac13 mgR\sin\alpha$ | 원판을 돌리는 마찰력의 토크 |

#### ✔ 바로 확인

1. 구속식을 길이 차원으로 쓰면 라그랑주 승수 $\lambda$ 의 차원은?
2. 예제 9의 결과로, 반구 꼭대기에서 $\theta = 30^\circ$ 인 곳의 수직 항력은 $mg$ 의 몇 배인가?
3. (O/X) 미정 승수법은 미끄럼 없이 굴러가는 동전 같은 비홀로노믹 구속에도 쓸 수 있다.
4. 단진자에서 줄을 녹이지 않고 $(r, \theta)$ 와 구속 $r = \ell$ 을 쓰면, $\lambda$ 는 어떤 힘이 되는가?

<details>
<summary>정답</summary>

1. 힘 — $\lambda\,\partial g/\partial q_j$ 가 일반화 힘이고 $\partial g/\partial q_j$ 가 무차원이 된다.
2. 약 0.60배 — $3\cos 30^\circ - 2 = 0.598$.
3. O — 속도 구속식의 계수 $a_j$ 를 $\partial g/\partial q_j$ 자리에 넣는다.
4. 장력(의 음수) — $\lambda = -m\ell\dot{\theta}^2 - mg\cos\theta$ 로 지름 안쪽으로 당기는 장력 $\tau = m\ell\dot{\theta}^2 + mg\cos\theta$ 이다(여기서 $\theta$ 는 연직 아래에서 잰 각).

</details>

### ⑧ 속도 의존 퍼텐셜 — 전자기장 속 전하의 라그랑지안

로런츠 힘 $\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 는 속도에 의존하므로 $-\nabla U$ 로 쓸 수 없다. 그래도 라그랑주 형식에 넣을 수 있다. 전기장과 자기장을 전위(스칼라 퍼텐셜) $V$ 와 벡터 퍼텐셜 $\mathbf{A}$ 로 쓰면($\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$, $\mathbf{B} = \nabla\times\mathbf{A}$; 벡터 퍼텐셜은 「정자기학」에서 자세히 다룬다. 이 단원에서 $V$ 는 이 소절과 문제 10의 전위에만 쓰고, 퍼텐셜 에너지는 $U$ 이다)

$$
\mathcal{L} = \frac12 m v^2 - qV(\mathbf{r}, t) + q\,\mathbf{v}\cdot\mathbf{A}(\mathbf{r}, t)
$$

가 올바른 라그랑지안이다. $U = qV - q\,\mathbf{v}\cdot\mathbf{A}$ 를 **속도 의존 퍼텐셜**이라 하며 $\mathcal{L} = T - U$ 이다.

**유도(로런츠 힘이 나옴을 확인).** 성분 $x_i$ 와 합 규약(같은 첨자 $j$ 가 두 번 나오면 1부터 3까지 더함; 수학 도구 9 '지표 표기')을 쓴다.

$$
\frac{\partial \mathcal{L}}{\partial\dot{x}_i} = m\dot{x}_i + qA_i, \qquad
\frac{\partial \mathcal{L}}{\partial x_i} = -q\,\partial_i V + q\,\dot{x}_j\,\partial_i A_j
$$

$A_i$ 는 입자 위치에서의 값이므로 그 시간 미분은 $dA_i/dt = \partial_t A_i + \dot{x}_j\partial_j A_i$ 이다. 라그랑주 방정식은

$$
\begin{aligned}
m\ddot{x}_i &= q\left(-\partial_i V - \partial_t A_i\right) \\ &\quad + q\,\dot{x}_j\left(\partial_i A_j - \partial_j A_i\right) \\
&= qE_i + q\left[\mathbf{v}\times(\nabla\times\mathbf{A})\right]_i
\end{aligned}
$$

이다. 둘째 줄은 벡터 항등식 $[\mathbf{v}\times(\nabla\times\mathbf{A})]_i = v_j\partial_i A_j - v_j\partial_j A_i$ 를 쓴 것이다. $\nabla\times\mathbf{A} = \mathbf{B}$ 이므로 정확히 로런츠 힘이다.

**정준 운동량.** 일반화 운동량은 이제

$$
\mathbf{p} = \frac{\partial \mathcal{L}}{\partial\mathbf{v}} = m\mathbf{v} + q\mathbf{A}
$$

로 운동 운동량 $m\mathbf{v}$ 와 다르다. 양자역학에서 전하의 운동량 연산자 $-i\hbar\nabla$ 가 가리키는 것은 이 정준 운동량이며, 자기장 속 해밀토니안이 $(\hat{\mathbf{p}} - q\mathbf{A})^2/2m$ 꼴이 되는 까닭이다.

**게이지 변환.** 임의의 함수 $\chi(\mathbf{r}, t)$ 로 $V \to V - \partial\chi/\partial t$, $\mathbf{A} \to \mathbf{A} + \nabla\chi$ 로 바꾸어도 $\mathbf{E}$, $\mathbf{B}$ 는 그대로이다. 라그랑지안은

$$
\begin{aligned} \mathcal{L} &\to \mathcal{L} + q\left(\frac{\partial\chi}{\partial t} + \mathbf{v}\cdot\nabla\chi\right) \\ &= \mathcal{L} + q\frac{d\chi}{dt} \end{aligned}
$$

로 시간 전미분만큼 바뀌므로(③) 운동 방정식이 같다. 게이지를 바꿀 때 달라지는 것과 그대로인 것을 가르면 이렇다.

| 양 | 변환 뒤 | 바뀌는가 |
|---|---|---|
| $\mathcal{L}$ | $\mathcal{L} + q\,d\chi/dt$ | 바뀐다(운동 방정식은 같다) |
| 정준 운동량 $\mathbf{p} = m\mathbf{v} + q\mathbf{A}$ | $\mathbf{p} + q\nabla\chi$ ($\mathbf{A}$ 의 변환을 넣은 것) | 바뀐다 |
| $\mathbf{E}$, $\mathbf{B}$, $m\mathbf{v}$ | 그대로 | 바뀌지 않는다 |

측정되는 것은 게이지에 무관한 양이다.

#### 예제 11 — 균일한 자기장 속의 전하: 정준 각운동량

$z$ 방향의 균일한 자기장 $B$ 속에서 전하 $q$, 질량 $m$ 인 입자가 움직인다. 대칭 게이지 $\mathbf{A} = \frac12\mathbf{B}\times\mathbf{r}$ (원통 좌표에서 $A_\phi = \frac12 B\rho$)를 써서 (1) 라그랑지안과 보존되는 정준 각운동량을 구하고 (2) 축을 중심으로 하는 원운동의 각진동수를 구하시오. (3) $B = 1.00\ \mathrm{T}$ 에서 전자와 양성자의 사이클로트론 진동수를 구하시오.

**풀이**
(1) $\mathbf{v}\cdot\mathbf{A} = (\rho\dot{\phi})(\frac12 B\rho)$ 이므로

$$
\mathcal{L} = \frac12 m\left(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2\right) + \frac12 qB\rho^2\dot{\phi}
$$

$\phi$ 와 $z$ 가 순환 좌표: $p_\phi = m\rho^2\dot{\phi} + \frac12 qB\rho^2$, $p_z = m\dot{z}$ 가 보존된다. $p_\phi$ 는 운동 각운동량 $m\rho^2\dot{\phi}$ 에 자기장 항이 더해진 **정준 각운동량**이다.
(2) $\rho$ 방정식: $m\ddot{\rho} = m\rho\dot{\phi}^2 + qB\rho\dot{\phi}$. $\rho$ 가 일정하면 $\dot{\phi}(m\dot{\phi} + qB) = 0$ 에서 $\dot{\phi} = -qB/m$. 크기 $\omega_c = \lvert q\rvert B/m$, 양전하는 $z$ 축을 내려다볼 때 시계 방향으로 돈다.
(3) 전자: $\omega_c = (1.602\times10^{-19})(1.00)/(9.109\times10^{-31}) = 1.76\times10^{11}\ \mathrm{rad/s}$, $f = 28.0\ \mathrm{GHz}$. 양성자: $\omega_c = 9.58\times10^{7}\ \mathrm{rad/s}$, $f = 15.2\ \mathrm{MHz}$.

**점검** 일반물리학의 결과 $\omega = qB/m$ 과 같고, 반지름과 무관하다. 전자 사이클로트론 공명의 28 GHz/T 는 플라스마 가열에 쓰는 마이크로파 대역이다.

<!-- fig:cmech-3-vector-potential -->

#### ✔ 바로 확인

1. 전자기장 속 전하의 정준 운동량을 쓰시오.
2. (O/X) 게이지 변환을 하면 라그랑지안이 바뀌므로 입자의 궤적도 바뀐다.
3. $B = 0.500\ \mathrm{T}$ 에서 양성자의 사이클로트론 진동수 $f$ 는?
4. 빈칸: 전하의 라그랑지안에서 자기장의 효과는 속도에 (    )인 항 $q\,\mathbf{v}\cdot\mathbf{A}$ 로 들어간다.

<details>
<summary>정답</summary>

1. $\mathbf{p} = m\mathbf{v} + q\mathbf{A}$.
2. X — $\mathcal{L}$ 이 시간 전미분 $q\,d\chi/dt$ 만큼 바뀌어 운동 방정식은 같다.
3. $7.62\ \mathrm{MHz}$ — $f \propto B$ 이므로 15.2 MHz 의 절반.
4. 일차(선형) — 그래서 $h = T + qV$ 가 되고 자기력은 일을 하지 않는다.

</details>

### ⑨ 대칭과 보존 — 뇌터 정리의 생각

⑥의 순환 좌표는 더 깊은 원리의 특별한 경우이다. $\mathcal{L}$ 에 $x$ 가 없다는 것은 계 전체를 $x$ 방향으로 옮겨도 $\mathcal{L}$ 이 변하지 않는다는 뜻, 곧 **대칭**이다. 1918년 뇌터(Noether)가 일반적으로 증명한 대로, 운동 방정식을 바꾸지 않는 연속 대칭마다 보존량이 하나씩 있다.

**정리(역학 판).** 좌표를 $q_j \to q_j + \varepsilon K_j(q)$ ($\varepsilon$ 은 작은 상수)로 바꾸었을 때 $\mathcal{L}$ 이 1차까지 변하지 않으면

$$
Q = \sum_j p_j K_j = \sum_j\frac{\partial \mathcal{L}}{\partial\dot{q}_j}K_j
$$

가 보존된다.

**증명.** 변환에서 $\dot{q}_j \to \dot{q}_j + \varepsilon\dot{K}_j$ 이므로, 라그랑주 방정식 $\partial \mathcal{L}/\partial q_j = \dot{p}_j$ 를 써서

$$
\begin{aligned}
0 = \delta \mathcal{L} &= \varepsilon\sum_j\left(\frac{\partial \mathcal{L}}{\partial q_j}K_j + p_j\dot{K}_j\right) \\
&= \varepsilon\sum_j\left(\dot{p}_jK_j + p_j\dot{K}_j\right) = \varepsilon\frac{dQ}{dt}
\end{aligned}
$$

이다. ($\mathcal{L}$ 이 시간 전미분 $\varepsilon\,dF/dt$ 만큼 바뀌는 경우까지 넓히면 $Q - F$ 가 보존된다.)

| 대칭(변환) | $K$ | 보존량 |
|---|---|---|
| 공간 병진: 모든 입자를 $\hat{\mathbf{n}}$ 방향으로 $\varepsilon$ 만큼 | $\delta\mathbf{r}_i = \varepsilon\hat{\mathbf{n}}$ | $\hat{\mathbf{n}}\cdot\sum_i\mathbf{p}_i$: 그 방향의 총운동량 |
| 회전: $\hat{\mathbf{n}}$ 축 둘레로 각 $\varepsilon$ 만큼 | $\delta\mathbf{r}_i = \varepsilon\,\hat{\mathbf{n}}\times\mathbf{r}_i$ | $\hat{\mathbf{n}}\cdot\sum_i\mathbf{r}_i\times\mathbf{p}_i$: 그 축 둘레의 각운동량 |
| 시간 병진: $t \to t + \varepsilon$ | ($\partial \mathcal{L}/\partial t = 0$) | 에너지 함수 $h$ (⑥) |

회전의 경우를 확인해 보자. $\sum_i\mathbf{p}_i\cdot(\hat{\mathbf{n}}\times\mathbf{r}_i) = \hat{\mathbf{n}}\cdot\sum_i(\mathbf{r}_i\times\mathbf{p}_i)$ 이다(스칼라 삼중곱의 순환). 시간 병진은 좌표 변환이 아니라서 위의 꼴에 바로 들어가지 않지만, ⑥에서 $dh/dt = -\partial \mathcal{L}/\partial t$ 로 같은 결론을 얻었다. 일반물리학에서 "운동량 보존은 작용·반작용 덕분"이라고 배운 것의 더 깊은 이유는 **공간이 균일하다**(어디서나 물리 법칙이 같다)는 데 있다. 마찬가지로 각운동량 보존은 공간이 등방적이라는 것, 에너지 보존은 시간이 균일하다는 것의 표현이다.

#### 예제 12 — 어떤 양이 보존되는가?

질량 $m_1$, $m_2$ 인 두 입자가 거리에만 의존하는 퍼텐셜 에너지 $U_{12}(\lvert\mathbf{r}_1 - \mathbf{r}_2\rvert)$ 로 상호작용하며 균일한 중력장($-z$ 방향) 속에 있다.

$$
\begin{aligned} \mathcal{L} ={}& \sum_{i=1}^{2}\left(\tfrac12 m_i\dot{\mathbf{r}}_i^2 - m_i g z_i\right) \\ &- U_{12}(\lvert\mathbf{r}_1 - \mathbf{r}_2\rvert) \end{aligned}
$$

총운동량과 총각운동량의 어느 성분, 그리고 에너지가 보존되는지 대칭으로 판정하시오.

**풀이**
① 두 입자를 함께 $x$ 나 $y$ 방향으로 옮기면 $\lvert\mathbf{r}_1 - \mathbf{r}_2\rvert$ 도 $z_i$ 도 그대로이다 → $P_x$, $P_y$ 보존. $z$ 방향으로 옮기면 $-\sum m_i g z_i$ 가 바뀐다 → $P_z$ 는 보존되지 않는다(실제로 $\dot{P}_z = -(m_1 + m_2)g$).
② 연직축($z$) 둘레로 돌리면 $z_i$ 와 거리 모두 그대로 → $L_z$ 보존. 수평축 둘레로 돌리면 $z_i$ 가 바뀐다 → $L_x$, $L_y$ 는 보존되지 않는다.
③ $\mathcal{L}$ 에 $t$ 가 없고, 구속이 없으며 퍼텐셜이 속도에 무관하므로 $h = T + \sum_i m_i g z_i + U_{12}$ 가 보존된다.

**의미** 보존량은 계가 가진 대칭의 '목록'이다. 중력이 $z$ 방향을 특별하게 만들어 대칭을 깨뜨린 만큼 보존량이 줄었다. 그래서 문제를 풀 때 가장 먼저 대칭을 찾는다. 다음 단원 「중심력과 궤도 운동」은 회전 대칭(각운동량 보존)과 시간 대칭(에너지 보존) 두 개만으로 행성 궤도를 완전히 푼다.

#### ✔ 바로 확인

1. $z$ 방향의 균일한 자기장을 $\mathbf{A} = (-By, 0, 0)$ 으로 나타내면, 보존되는 정준 운동량 성분은 무엇이며 그 식은?
2. (O/X) 계의 라그랑지안이 어떤 축 둘레의 회전에 대해 변하지 않으면 그 축 둘레의 각운동량이 보존된다.
3. 빈칸: 에너지 보존과 짝을 이루는 대칭은 (    ) 병진 대칭이다.

<details>
<summary>정답</summary>

1. $p_x = m\dot{x} - qBy$ — $\mathcal{L}$ 에 $x$ 가 없다(이 게이지에서는 $x$ 방향 병진이 대칭). 이것이 일정하다는 것은 원운동의 중심의 $y$ 좌표가 일정하다는 뜻이다.
2. O — 뇌터 정리의 회전 판.
3. 시간 — $\partial \mathcal{L}/\partial t = 0$ 이면 $h$ 가 보존된다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 라그랑지안은 계의 에너지이다 | $\mathcal{L} = T - U$ 이고, 에너지는 $T + U$ 이다. 부호 하나 차이로 운동 방정식의 부호가 뒤집힌다 | 에너지에 해당하는 것은 에너지 함수 $h = \sum p_j\dot{q}_j - \mathcal{L}$ 이며, 조건이 맞을 때만 $T + U$ 와 같다 |
| 작용은 언제나 최소이다 | 1차 변화가 0인 정류 조건만 요구된다. 조화 진동자에서 시간 간격이 반주기보다 길면 작용이 줄어드는 변형 방향이 생긴다 | '정류 작용의 원리'. 짧은 시간 간격에서는 최소이다 |
| 일반화 운동량은 언제나 $m\mathbf{v}$ 이다 | $p_j = \partial \mathcal{L}/\partial\dot{q}_j$ 는 좌표에 따라 각운동량이 되기도 하고, 자기장 속에서는 $m\mathbf{v} + q\mathbf{A}$ 가 된다 | 정의 $\partial \mathcal{L}/\partial\dot{q}_j$ 로 계산한다 |
| 회전 장치에 붙인 좌표를 쓰면 $T$ 도 그 장치 기준으로 쓴다 | 라그랑주 방정식은 관성계의 $T$ 에서 유도되었다. 고리와 함께 도는 속도 성분 $R\omega\sin\theta$ 를 빠뜨리면 갈래질이 사라진다 | 좌표는 무엇이든 되지만 $v^2$ 은 관성계의 속도로 쓴다 |
| $\mathcal{L}$ 에 $t$ 가 없으면 역학적 에너지가 보존된다 | 보존되는 것은 $h$ 이다. 구속이 시간에 의존하면 $h \ne T + U$ 이고 $T + U$ 는 변한다(고리 위 구슬) | $\partial \mathcal{L}/\partial t = 0$ → $h$ 보존, 시간 무관 구속 + 속도 무관 퍼텐셜 → $h = E$ |
| 라그랑주 역학으로는 구속력을 구할 수 없다 | 구속을 녹이지 않고 미정 승수를 붙이면 구속력이 $\lambda\,\partial g/\partial q_j$ 로 나온다 | 필요한 구속력만 골라서 되살릴 수 있다 |
| 마찰력도 적당한 퍼텐셜로 $\mathcal{L}$ 에 넣으면 된다 | 운동 마찰은 속도 방향에 반대이고 에너지를 흩어 버려 어떤 $U(q)$ 로도 쓸 수 없다 | 일반화 힘 $Q_j'$ 로 방정식 오른쪽에 넣는다(점성 저항은 레일리 소산 함수로도 다룬다) |
| 비홀로노믹 구속도 좌표를 줄여 없앨 수 있다 | 굴러가는 동전의 속도 조건은 좌표 사이의 등식으로 적분되지 않는다 | 좌표 수는 그대로 두고 미정 승수로 다룬다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 변분 원리가 현대 물리학 전체의 공용어가 된 모습을 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 대학원 고전역학 | 정준 변환과 해밀턴–야코비 이론, 작용–각 변수, 미분 기하로 쓴 역학(심플렉틱 구조) |
| 양자장론 | 장의 라그랑지안 밀도, 경로 적분, 게이지 대칭과 상호작용, 뇌터 정리로 얻는 보존 전류 |
| 일반 상대성 이론 | 자유 낙하하는 입자의 경로 = 고유 시간을 정류로 만드는 측지선, 아인슈타인–힐베르트 작용 |
| 제어 공학·로봇 공학 | 최적 제어(폰트랴긴 최대 원리), 다물체 동역학의 라그랑주 방정식 |
| 계산 물리 | 변분 적분법: 이산화한 작용을 정류로 만들어 장시간 에너지 오차가 쌓이지 않는 수치 적분 |

### 맛보기 ① 경로 적분 — 왜 고전 입자는 작용이 정류인 경로를 따르는가

파인먼(Feynman)의 양자역학에서 입자는 한 경로만 가지 않는다. 처음 점에서 나중 점으로 가는 **모든 경로**가 위상 인자 $e^{iS[q]/\hbar}$ 를 하나씩 가지고 기여하며, 그 합이 확률 진폭이다. 거시적 물체에서는 $S \gg \hbar$ 이어서 경로를 조금만 바꾸어도 위상이 크게 돌아 이웃 경로들의 기여가 서로 상쇄된다. 상쇄되지 않고 살아남는 것은 경로를 바꾸어도 $S$ 가 1차로 변하지 않는 곳, 곧 $\delta S = 0$ 인 고전 경로 근처뿐이다(정류 위상 근사). 해밀턴 원리는 양자역학의 고전 극한이며, 작용의 단위가 플랑크 상수와 같은 것은 그래서 우연이 아니다. 예제 2의 공은 $S \approx 32\ \mathrm{J\cdot s} \approx 3\times10^{35}\hbar$ 이다.

### 맛보기 ② 장의 라그랑지안 — 줄에서 전자기장까지

입자 대신 연속적으로 분포한 장 $u(x, t)$ (예: 줄의 변위)를 다루면 라그랑지안이 공간 적분 $\mathcal{L} = \int\mathscr{L}\,dx$ 가 되고, $\mathscr{L}$ 을 **라그랑지안 밀도**(단위 길이당 라그랑지안)라 한다. 장력 $\tau$, 선밀도 $\mu$ 인 줄이면 $\mathscr{L} = \frac12\mu u_t^2 - \frac12\tau u_x^2$ 이고, 작용 $\iint\mathscr{L}\,dx\,dt$ 의 정류 조건에서 파동 방정식 $\mu u_{tt} = \tau u_{xx}$ 가 나온다(줄의 파동은 「결합 진동과 파동」). 같은 방식으로 전자기장의 라그랑지안 밀도에서 맥스웰 방정식이, 전자의 장에서 디랙 방정식이 나온다. 현대 물리학의 이론은 대개 "라그랑지안 밀도 하나를 적는 것"으로 정의된다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 기본 원리 | 해밀턴 원리, 라그랑주 방정식 | 경로 적분, 작용의 기하학적 구조 |
| 대상 | 유한 자유도의 입자·강체 | 장(연속 무한 자유도), 상대론적 계 |
| 대칭 | 병진·회전·시간 병진 → 운동량·각운동량·에너지 | 게이지 대칭 → 상호작용과 보존 전류, 자발적 대칭 깨짐 |
| 구속 | 홀로노믹, 미정 승수 | 비홀로노믹 계의 기하학, 디랙의 구속 해석 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 로봇 팔의 제어

- **원리** 관절 각을 일반화 좌표로 쓴 라그랑주 방정식은 언제나 $\mathsf{M}(q)\ddot{q} + \mathbf{C}(q, \dot{q}) + \mathbf{G}(q) = \boldsymbol{\tau}$ 꼴이 된다. 질량 행렬 $\mathsf{M}$ 은 $T$ 에서, 중력 항 $\mathbf{G}$ 는 $U$ 에서, 원심·코리올리 항 $\mathbf{C}$ 는 $\mathsf{M}$ 의 좌표 의존에서 나온다. 2관절 로봇 팔은 이 단원의 이중 진자와 같은 구조이다.
- **어디에 쓰이나** 산업용 로봇은 이 식으로 원하는 궤적에 필요한 관절 토크를 미리 계산해 넣고(계산 토크 제어), 남은 오차만 되먹임으로 고친다.

### 사례 2. 다물체 동역학 시뮬레이션

- **원리** 일반화 좌표와 미정 승수로 구속된 강체 수십~수백 개의 운동 방정식을 자동으로 세운다.
- **어디에 쓰이나** 자동차 서스펜션 설계, 착륙 장치, 인체 보행 분석, 영화·게임의 물리 엔진. 관절은 구속식, 접촉은 부등식 구속으로 넣는다.

### 사례 3. 원심 조속기와 회전 기계

- **원리** 회전하는 고리 위의 구슬(⑤)처럼, 축을 따라 도는 추는 각속도가 커질수록 바깥으로 올라간다($\cos\theta_0 = g/\ell\omega^2$).
- **어디에 쓰이나** 증기 기관 시대의 원심 조속기는 추가 올라가는 높이로 밸브를 조여 회전 속도를 일정하게 유지했다(융합 문제 12). 오늘날 회전 기계의 안정성 해석, 원심 클러치에도 같은 식이 쓰인다.

### 사례 4. 가속기와 플라스마 속의 입자 운동

- **원리** 전자기장 속 전하의 라그랑지안(⑧), 정준 운동량 보존, 사이클로트론 진동수.
- **어디에 쓰이나** 사이클로트론·싱크로트론의 궤도 설계, 핵융합 장치에서 전자 사이클로트론 공명 가열(28 GHz/T), 자기장 속 입자의 표류 계산.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 로봇·제어 엔지니어 | 로봇 팔·드론의 동역학 모델과 제어기 설계 | 기계공학과, 전기전자공학과, 물리학과 |
| 차량·항공 동역학 엔지니어 | 다물체 동역학 시뮬레이션, 진동·안정성 해석 | 기계공학과, 항공우주공학과 |
| 가속기·플라스마 물리학자 | 빔 궤도 설계, 플라스마 가열·가둠 | 물리학과, 원자핵공학과 |
| 이론 물리학자 | 라그랑지안으로 새 이론 세우기, 대칭과 보존 법칙 연구 | 물리학과 |
| 계산 과학자 | 변분 적분법, 분자 동역학, 물리 엔진 개발 | 물리학과, 컴퓨터공학과, 응용수학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 작용을 직접 줄여 궤적 찾기

**목표** 운동 방정식을 풀지 않고, 이산화한 작용을 수치적으로 최소화하여 실제 궤적이 나오는지 확인한다.

**준비물** python(numpy, scipy) 또는 스프레드시트(해 찾기 기능)

**과정**
1. 시간 구간 $[0, T]$ 를 $N = 50$ 칸으로 나누고 $\Delta t = T/N$ 로 둔다. 끝점 $q_0$, $q_N$ 은 고정하고 중간값 $q_1, \dots, q_{N-1}$ 을 변수로 둔다.
2. 이산 작용을 $S \approx \sum_{k=0}^{N-1}\left[\frac12 m\left(\frac{q_{k+1} - q_k}{\Delta t}\right)^2 - U\!\left(\frac{q_k + q_{k+1}}{2}\right)\right]\Delta t$ 로 계산하는 함수를 만든다.
3. 자유 낙하($U = mgq$, $m = 1\ \mathrm{kg}$, $T = 2\ \mathrm{s}$, $q_0 = q_N = 0$)에서 처음 추측을 모두 0으로 두고 `scipy.optimize.minimize` 로 $S$ 를 최소화한다. 결과를 $\frac{g}{2}t(T - t)$ 와 비교한다.
4. 조화 진동자($U = \frac12 m\omega^2 q^2$, $\omega = 2\pi\ \mathrm{rad/s}$, $q_0 = 0$, $q_N = 0.1\ \mathrm{m}$)에서 $T = 0.30\ \mathrm{s}$ 와 $T = 0.80\ \mathrm{s}$ 로 반복한다.
5. 각 경우 찾은 경로의 작용과, 정확한 해 $q = q_N\sin\omega t/\sin\omega T$ 의 작용을 표에 적는다.

**결과 기록**

| 계 | $T$ (s) | 최소화가 수렴했나? | 찾은 $S$ (J·s) | 정확한 해의 $S$ (J·s) | 최대 편차 (m) |
|---|---|---|---|---|---|
| 자유 낙하 | 2.00 | | | | |
| 조화 진동자 | 0.30 | | | | |
| 조화 진동자 | 0.80 | | | | |

**생각해 보기**
1. 조화 진동자에서 $T = 0.80\ \mathrm{s}$ (반주기 $0.50\ \mathrm{s}$ 보다 김)이면 최소화가 어떻게 되는가? 도전 문제 16의 결과로 설명해 보자.
2. 최소화 대신 $\partial S/\partial q_k = 0$ 을 직접 풀면 어떤 점화식이 나오는가? 그것이 운동 방정식의 어떤 수치 해법(베를레법)과 같은지 비교해 보자.

### 활동 B. (실험) 회전하는 고리 위의 구슬로 갈래질 관찰하기

**목표** 회전 각속도에 따른 구슬의 평형 각을 측정하여 $\cos\theta_0 = g/R\omega^2$ 를 확인하고 임계 각속도를 구한다.

**준비물** 반지름 10~15 cm 의 단단한 철사 고리(연직 지름을 축으로 고정), 고리에 꿰는 구슬(구멍이 매끄러운 것), 속도 조절이 되는 소형 모터(또는 회전 속도를 조절할 수 있는 회전 받침), 스마트폰(고속 촬영과 회전 속도 측정용 앱 또는 회전축에 붙인 표시), 각도기 눈금을 인쇄해 붙인 뒷판, 투명 보호 덮개

**과정**
1. 고리를 모터 축에 단단히 고정하고 투명 보호 덮개를 씌운다.
2. 회전 속도를 아주 낮은 값에서 시작해 조금씩 올리며, 각 속도에서 구슬이 자리 잡을 때까지 기다린다(작은 마찰이 진동을 가라앉힌다).
3. 스마트폰 고속 촬영으로 회전 주기(표시가 한 바퀴 도는 시간)와 구슬의 평형 각을 읽는다. 5~6개 속도에서 반복한다.
4. $\cos\theta_0$ 를 $1/\omega^2$ 에 대해 그리고, 원점을 지나는 직선의 기울기로 $g/R$ 을 구한다. 구슬이 맨 아래를 떠나기 시작하는 각속도를 $\omega_c$ 와 비교한다.

**결과 기록**

| 회차 | 회전 주기 (s) | $\omega$ (rad/s) | $\theta_0$ (°) | $\cos\theta_0$ | $1/\omega^2$ (s²) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

**생각해 보기**
1. 구슬과 철사 사이의 마찰이 있으면 평형 각이 한 값이 아니라 범위로 나타난다. 속도를 올릴 때와 내릴 때의 각이 다르다면 그 까닭은?
2. $\omega$ 가 $\omega_c$ 에 가까울 때 구슬이 자리 잡는 데 시간이 오래 걸리는 까닭을 예제 7의 '임계 느려짐'으로 설명해 보자.

> [!WARNING]
> **안전 수칙** 회전하는 고리와 축에 손·머리카락·옷자락이 닿지 않게 하고, 반드시 투명 덮개를 씌운다. 회전 속도는 300 rpm 이하로 제한하고, 구슬이 빠져 튀어 나가지 않도록 고리의 이음매를 확인한다. 보안경을 쓴다. 모터의 전원은 실험자가 바로 끌 수 있는 곳에 둔다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음 계의 자유도를 쓰시오. (1) 고정된 나선형 철사에 꿰인 구슬 (2) 공간에서 어느 방향으로든 흔들릴 수 있는 이중 진자(가벼운 막대 두 개) (3) 평면 위를 미끄럼 없이 굴러가는 세운 동전(배치를 정하는 좌표 수와, 독립적으로 줄 수 있는 속도의 수를 각각)

<details>
<summary>정답 및 해설</summary>

**정답** (1) 1 (2) 4 (3) 배치 좌표 4개, 독립 속도 2개

(1) 좌표 3개에서 철사의 두 구속식(곡선은 면 두 개의 교선)을 빼 1. 철사를 따라 잰 길이 하나면 된다.
(2) 좌표 6개, 막대 길이 고정 2개 → 4. 각 막대의 구면 좌표 $(\theta_1, \phi_1, \theta_2, \phi_2)$.
(3) $(x, y, \psi, \phi)$ 4개는 줄일 수 없지만(비홀로노믹), 미끄럼 없음의 속도 조건 2개 때문에 독립적으로 줄 수 있는 속도는 굴리는 빠르기 $\dot{\phi}$ 와 방향 트는 빠르기 $\dot{\psi}$ 두 개이다.

</details>

**2.** 용수철 상수 $k = 40.0\ \mathrm{N/m}$ 인 용수철에 질량 $m = 0.200\ \mathrm{kg}$ 인 물체가 연직으로 매달려 있다. 용수철이 늘어나지 않은 위치에서 아래로 잰 변위를 $z$ 라 할 때 라그랑지안과 운동 방정식을 쓰고, 평형 위치와 진동의 각진동수를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathcal{L} = \frac12 m\dot{z}^2 - \frac12 kz^2 + mgz$, $m\ddot{z} = -kz + mg$, 평형 $z_0 = 0.0490\ \mathrm{m}$, $\omega = 14.1\ \mathrm{rad/s}$

중력 퍼텐셜은 아래로 갈수록 낮아지므로 $U = \frac12 kz^2 - mgz$. 평형 $z_0 = mg/k = 0.200 \times 9.80/40.0 = 0.0490\ \mathrm{m}$. $z = z_0 + \eta$ 로 놓으면 $m\ddot{\eta} = -k\eta$ 로 중력이 사라지고 $\omega = \sqrt{k/m} = 14.1\ \mathrm{rad/s}$. 중력은 평형점만 옮기고 진동수는 바꾸지 않는다.

</details>

**3.** 원통 좌표 $(\rho, \phi, z)$ 에서 퍼텐셜이 $U(\rho)$ 뿐인 입자의 라그랑지안을 쓰고, 순환 좌표와 보존되는 일반화 운동량을 모두 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathcal{L} = \frac12 m(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2) - U(\rho)$, 순환 좌표 $\phi$, $z$; $p_\phi = m\rho^2\dot{\phi}$, $p_z = m\dot{z}$

$\mathcal{L}$ 이 $t$ 도 포함하지 않고 구속이 없으므로 에너지 $h = T + U$ 도 보존된다. 퍼텐셜이 $z$ 축 둘레 회전과 $z$ 방향 병진에 대해 대칭이라는 것(⑨)의 표현이다.

</details>

**4.** 길이 $\ell = 0.500\ \mathrm{m}$, 추의 질량 $m = 0.300\ \mathrm{kg}$ 인 단진자가 최저점을 각속도 $\dot{\theta} = 2.00\ \mathrm{rad/s}$ 로 지난다. (1) 일반화 운동량 $p_\theta$ 의 값과 단위, 물리적 뜻을 쓰시오. (2) 작은 진동의 주기를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.150\ \mathrm{J\cdot s}$, 받침점에 대한 각운동량 (2) $1.42\ \mathrm{s}$

(1) $p_\theta = \partial \mathcal{L}/\partial\dot{\theta} = m\ell^2\dot{\theta} = 0.300 \times 0.250 \times 2.00 = 0.150\ \mathrm{kg\cdot m^2/s}$ ($= \mathrm{J\cdot s}$). $\theta$ 가 각이므로 짝지은 운동량은 각운동량이다. $\mathcal{L}$ 에 $\theta$ 가 있으므로($\cos\theta$) 보존되지는 않는다.
(2) $T = 2\pi\sqrt{\ell/g} = 2\pi\sqrt{0.500/9.80} = 1.42\ \mathrm{s}$.

</details>

**5.** 자유도 1인 계의 라그랑지안 $\mathcal{L}(q, \dot{q}, t)$ 에 임의의 함수 $F(q, t)$ 의 시간 전미분을 더한 $\mathcal{L}' = \mathcal{L} + dF/dt$ 가 같은 운동 방정식을 줌을, 해밀턴 원리를 쓰지 않고 라그랑주 방정식에 직접 넣어 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** 더해진 항의 라그랑주 표현이 항등적으로 0이다.

$G \equiv dF/dt = F_q\dot{q} + F_t$ ($F_q = \partial F/\partial q$, $F_t = \partial F/\partial t$). $\partial G/\partial\dot{q} = F_q$ 이므로 $\dfrac{d}{dt}\dfrac{\partial G}{\partial\dot{q}} = F_{qq}\dot{q} + F_{qt}$. 한편 $\partial G/\partial q = F_{qq}\dot{q} + F_{tq}$. 교차 미분이 같으므로($F_{qt} = F_{tq}$, 수학 도구 1) 둘의 차는 0이다. 따라서 $\mathcal{L}'$ 의 라그랑주 방정식은 $\mathcal{L}$ 의 것과 같다.

</details>

### 응용

**6.** 용수철 상수 $k$, 자연 길이 $\ell_0$ 인 용수철 끝에 질량 $m$ 인 추가 달려 한 연직면에서 흔들리는 '용수철 진자'가 있다. 받침점에서 추까지의 거리 $r$ 과 연직 아래에서 잰 각 $\theta$ 를 일반화 좌표로 하여 라그랑지안과 두 운동 방정식을 쓰고, 각 항의 물리적 뜻을 설명하시오.

<!-- fig:cmech-3-q-spring-pendulum -->

<details>
<summary>정답 및 해설</summary>

**정답** $\mathcal{L} = \frac12 m(\dot{r}^2 + r^2\dot{\theta}^2) - \frac12 k(r - \ell_0)^2 + mgr\cos\theta$

$$
\begin{aligned}
r:&\quad m\ddot{r} = mr\dot{\theta}^2 - k(r - \ell_0) + mg\cos\theta \\
\theta:&\quad \frac{d}{dt}\left(mr^2\dot{\theta}\right) = -mgr\sin\theta
\end{aligned}
$$

$r$ 식: 지름 방향 가속도 $=$ 구심 가속도 항 $r\dot{\theta}^2$ (원운동이 용수철을 늘림) $+$ 용수철 복원력 $+$ 중력의 지름 성분. $\theta$ 식: 받침점에 대한 각운동량의 변화율 $=$ 중력의 토크. 두 식은 $r\dot{\theta}^2$ 와 $r^2$ 을 통해 묶여 있어 지름 진동과 흔들림이 에너지를 주고받는다. $r$ 을 $\ell$ 로 고정하면 단진자로 돌아간다.

</details>

**7.** 위로 일정한 가속도 $a$ 로 올라가는 엘리베이터의 천장에 길이 $\ell$ 인 진자가 매달려 있다. 받침점의 높이를 $y_s = \frac12 at^2$ 로 두고 라그랑지안에서 운동 방정식을 유도하여 작은 진동의 주기를 구하시오. $a = 2.00\ \mathrm{m/s^2}$, $\ell = 0.800\ \mathrm{m}$ 일 때의 값과, 줄이 끊어져 엘리베이터가 자유 낙하할 때($a = -g$) 진자가 어떻게 되는지도 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $T = 2\pi\sqrt{\ell/(g + a)} = 1.64\ \mathrm{s}$; 자유 낙하하면 복원력이 사라져 진동하지 않는다.

추의 위치 $(\ell\sin\theta,\ y_s - \ell\cos\theta)$, $\dot{y}_s = at$.
$\mathcal{L} = \frac12 m\left[\ell^2\dot{\theta}^2 + 2at\,\ell\dot{\theta}\sin\theta + a^2t^2\right] - mg\left(\frac12 at^2 - \ell\cos\theta\right)$.
$\partial \mathcal{L}/\partial\dot{\theta} = m\ell^2\dot{\theta} + mat\ell\sin\theta$, 그 시간 미분 $m\ell^2\ddot{\theta} + ma\ell\sin\theta + mat\ell\dot{\theta}\cos\theta$. $\partial \mathcal{L}/\partial\theta = mat\ell\dot{\theta}\cos\theta - mg\ell\sin\theta$. 따라서 $\ell\ddot{\theta} = -(g + a)\sin\theta$ ($t$ 를 포함한 항은 상쇄된다).
$T = 2\pi\sqrt{0.800/11.8} = 1.64\ \mathrm{s}$ (정지 시 $1.80\ \mathrm{s}$). $a = -g$ 이면 $\ddot{\theta} = 0$: 추는 처음 각속도 그대로 받침점 둘레를 돌거나 정지해 있다(무중력 상태).

</details>

**8.** 질량 $0.500\ \mathrm{kg}$, 반지름 $R$ 인 얇은 고리($I = mR^2$)가 경사각 $20.0^\circ$ 인 빗면을 미끄럼 없이 굴러 내려간다. 라그랑주 미정 승수로 (1) 가속도 (2) 정지 마찰력 (3) 미끄러지지 않기 위한 최소 정지 마찰 계수를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.68\ \mathrm{m/s^2}$ (2) $0.838\ \mathrm{N}$ (빗면 위쪽) (3) $0.182$

예제 10과 같이 $g = x - R\phi = 0$, $m\ddot{x} - mg\sin\alpha = \lambda$, $I\ddot{\phi} = -\lambda R$. $\lambda = -I\ddot{x}/R^2 = -m\ddot{x}$ 이므로 $2m\ddot{x} = mg\sin\alpha$.
(1) $\ddot{x} = \frac12 g\sin 20.0^\circ = 1.68\ \mathrm{m/s^2}$
(2) $f = -\lambda = \frac12 mg\sin\alpha = 0.838\ \mathrm{N}$
(3) $\mu_\text{min} = f/(mg\cos\alpha) = \frac12\tan 20.0^\circ = 0.182$
관성 모멘트가 클수록 회전에 몫을 더 떼어 주어 가속도가 작고, 필요한 마찰이 크다.

</details>

**9.** 꼭짓점이 아래를 향하고 축이 연직인 매끄러운 원뿔 면(반꼭지각 $\alpha$, 원뿔 면 위의 점은 $\rho = z\tan\alpha$) 안쪽에서 입자가 미끄러진다. (1) 높이 $z$ 와 방위각 $\phi$ 로 라그랑지안을 쓰고 보존량을 모두 찾으시오. (2) 높이 $z_0$ 에서 원운동할 조건을 구하시오. (3) 이 원운동 둘레의 작은 진동의 각진동수가 $\omega^2 = 3g\cos^2\alpha/z_0$ 임을 이용해, $\alpha = 30.0^\circ$, $z_0 = 0.200\ \mathrm{m}$ 일 때 $\dot{\phi}_0$ 와 $\omega$ 를 구하고 궤도가 닫히는지 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $p_\phi = mz^2\tan^2\alpha\,\dot{\phi}$, $h = E$ (2) $\dot{\phi}_0^2 = g/(z_0\tan^2\alpha)$ (3) $\dot{\phi}_0 = 12.1\ \mathrm{rad/s}$, $\omega = 10.5\ \mathrm{rad/s}$, 닫히지 않는다.

(1) $v^2 = \dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2 = \dot{z}^2/\cos^2\alpha + z^2\tan^2\alpha\,\dot{\phi}^2$. $\mathcal{L} = \frac12 m(\dot{z}^2/\cos^2\alpha + z^2\tan^2\alpha\,\dot{\phi}^2) - mgz$. $\phi$ 가 순환 좌표, $t$ 가 없고 구속이 시간 무관이므로 $E$ 도 보존.
(2) $z$ 방정식 $\ddot{z}/\cos^2\alpha = z\tan^2\alpha\,\dot{\phi}^2 - g$ 에서 $\ddot{z} = 0$.
(3) $\dot{\phi}_0 = \sqrt{9.80/(0.200/3)} = 12.1\ \mathrm{rad/s}$, $\omega = \sqrt{3 \times 9.80 \times 0.750/0.200} = 10.5\ \mathrm{rad/s}$. 비 $\omega/\dot{\phi}_0 = 0.866$ 이 유리수가 아니므로 높이가 한 번 흔들릴 때 방위각이 $360^\circ/0.866 = 416^\circ$ 돌아, 궤도가 조금씩 돌아가며 닫히지 않는다. 닫힌 궤도의 조건은 「중심력과 궤도 운동」에서 다시 만난다.

</details>

### 융합·서술형

**10. [전자기학 연계]** $x$ 방향의 균일한 전기장 $E$ 와 $z$ 방향의 균일한 자기장 $B$ 가 함께 있다. 전위를 $V = -Ex$, 벡터 퍼텐셜을 $\mathbf{A} = (0, Bx, 0)$ 으로 잡아 (1) 라그랑지안을 쓰고 보존되는 정준 운동량을 찾으시오. (2) 입자가 평균적으로 일정한 속도로 표류함을 보이고 그 속도를 구하시오. (3) $E = 1.0\times10^3\ \mathrm{V/m}$, $B = 0.010\ \mathrm{T}$ 일 때 표류 속력을 구하고, 이 결과가 전하의 부호·질량과 무관한 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $p_y = m\dot{y} + qBx$ (2) $\mathbf{v}_d = -(E/B)\hat{\mathbf{y}}$ (3) $1.0\times10^5\ \mathrm{m/s}$

(1) $\nabla\times\mathbf{A} = (\partial A_y/\partial x)\hat{\mathbf{z}} = B\hat{\mathbf{z}}$ 로 맞다. $\mathcal{L} = \frac12 m(\dot{x}^2 + \dot{y}^2 + \dot{z}^2) + qEx + qBx\dot{y}$. $y$, $z$ 가 순환 좌표: $p_y = m\dot{y} + qBx$, $p_z = m\dot{z}$.
(2) $x$ 방정식: $m\ddot{x} = qE + qB\dot{y}$. $\dot{y} = (p_y - qBx)/m$ 를 넣으면 $m\ddot{x} = qE + (qB/m)(p_y - qBx)$ 로, $x$ 는 사이클로트론 진동수 $\omega_c = \lvert q\rvert B/m$ 로 어떤 중심 둘레를 진동한다. 그 중심($\ddot{x} = 0$)에서 $\dot{y} = -E/B$ 이고, 한 주기 평균한 $\dot{y}$ 도 이 값이다. 곧 $\mathbf{v}_d = \mathbf{E}\times\mathbf{B}/B^2 = -(E/B)\hat{\mathbf{y}}$.
(3) $v_d = 1.0\times10^3/0.010 = 1.0\times10^5\ \mathrm{m/s}$. **예시 답안** 표류 조건은 전기력과 자기력이 평균적으로 상쇄되는 $q\mathbf{E} + q\mathbf{v}_d\times\mathbf{B} = 0$ 이고, 양변의 $q$ 가 약분되며 $m$ 은 처음부터 들어 있지 않다. 따라서 전자와 이온이 같은 방향·같은 속도로 표류해 전류를 만들지 않는다(플라스마 전체가 함께 움직인다).

**채점 포인트** ① 순환 좌표 $y$ 와 $p_y$ ② 진동 중심에서 $\dot{y} = -E/B$ ③ 수치 ④ $q$, $m$ 이 약분되는 까닭

</details>

**11. [광학 연계]** 빛이 굴절률 $n_1$ 인 매질의 점 A에서 경계면을 지나 굴절률 $n_2$ 인 매질의 점 B로 간다. 페르마 원리("빛은 걸리는 시간이 정류인 경로를 따른다")에서 굴절 법칙을 유도하고, 해밀턴 원리와 무엇이 닮았고 무엇이 다른지 서술하시오.

<!-- fig:cmech-3-q-fermat-refraction -->

<details>
<summary>정답 및 해설</summary>

**정답** $n_1\sin\theta_1 = n_2\sin\theta_2$

경계면 위의 통과점을 $x$ 라 하면 걸리는 시간 $t(x) = \dfrac{n_1}{c}\sqrt{a^2 + x^2} + \dfrac{n_2}{c}\sqrt{b^2 + (d - x)^2}$. $dt/dx = 0$ 에서 $n_1\dfrac{x}{\sqrt{a^2 + x^2}} = n_2\dfrac{d - x}{\sqrt{b^2 + (d - x)^2}}$, 곧 $n_1\sin\theta_1 = n_2\sin\theta_2$.
**예시 답안** 닮은 점: 둘 다 양 끝을 고정하고 경로에 대응시킨 적분량(시간 $\int n\,ds/c$, 작용 $\int \mathcal{L}\,dt$)이 정류인 경로를 실제 경로로 고른다. 굴절률이 연속적으로 변하면 오일러–라그랑주 방정식으로 광선 경로를 구하는 방법도 같다. 다른 점: 페르마 원리는 경로의 모양만 묻고(빛의 속력은 매질이 정함) 시간 자체를 정류로 만들지만, 해밀턴 원리는 처음·나중 **시각**까지 고정하고 $T - U$ 의 시간 적분을 정류로 만든다. 역학에서 페르마 원리에 대응하는 것은 에너지를 고정하고 $\int p\,ds$ 를 정류로 만드는 모페르튀이의 원리이다. 두 원리는 파동의 위상이 정류인 곳에서 광선(입자 경로)이 나온다는 같은 뿌리를 가진다(STEP 5 맛보기 ①).

**채점 포인트** ① $t(x)$ 를 세우고 미분 ② 굴절 법칙 ③ 닮은 점(정류 원리, 끝점 고정) ④ 다른 점(시간 고정 여부, 적분량)

</details>

**12. [공학 연계]** 증기 기관의 원심 조속기는 연직 회전축의 한 점에 길이 $\ell = 0.250\ \mathrm{m}$ 인 가벼운 팔로 매단 추가 축과 함께 도는 장치이다. (1) 팔이 연직선과 이루는 평형 각을 회전 속도의 함수로 구하고, 90 rpm 과 120 rpm 에서의 값을 구하시오. (2) 팔이 벌어지기 시작하는 최소 회전 속도(rpm)를 구하시오. (3) 추의 높이를 증기 밸브와 연결하면 회전 속도가 일정하게 유지되는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\cos\theta_0 = g/\ell\omega^2$; 90 rpm: $63.8^\circ$, 120 rpm: $75.6^\circ$ (2) 59.8 rpm (3) 서술

(1) 추는 축 위의 한 점에 매달려 축과 함께 도므로, 라그랑지안은 회전하는 고리 위의 구슬과 같은 꼴 $\mathcal{L} = \frac12 m\ell^2(\dot{\theta}^2 + \omega^2\sin^2\theta) + mg\ell\cos\theta$ 이다. 평형 $\cos\theta_0 = g/(\ell\omega^2)$. 90 rpm $= 9.42\ \mathrm{rad/s}$: $\cos\theta_0 = 0.441$, $63.8^\circ$. 120 rpm $= 12.6\ \mathrm{rad/s}$: $\cos\theta_0 = 0.248$, $75.6^\circ$.
(2) $\omega_c = \sqrt{g/\ell} = 6.26\ \mathrm{rad/s} = 59.8\ \mathrm{rpm}$.
(3) **예시 답안** 기관이 빨라지면 추가 더 높이 올라가 밸브를 좁혀 증기 공급을 줄이고, 느려지면 추가 내려가 밸브를 연다. 평형 각이 각속도의 단조 증가 함수이므로 추의 높이가 회전 속도를 재는 '센서' 겸 '구동기'가 되어 음의 되먹임을 만든다. 갈래질 위쪽의 안정한 평형만 쓰므로 작동 범위는 $\omega > \omega_c$ 이다.

**채점 포인트** ① 회전 고리와 같은 라그랑지안 ② 두 각의 계산 ③ $\omega_c$ ④ 음의 되먹임 설명

</details>

### 실력 다지기

**13.** 그림(④의 그림 오른쪽)과 같은 이중 애트우드 기계에서 $m_1 = 4.00\ \mathrm{kg}$, $m_2 = 1.00\ \mathrm{kg}$, $m_3 = 2.00\ \mathrm{kg}$ 이고 도르래와 줄의 질량은 무시한다. $m_1$ 이 내려간 거리 $x$ 와, 움직도르래에 대해 $m_2$ 가 내려간 거리 $y$ 를 일반화 좌표로 하여 세 물체의 가속도와 위쪽 줄의 장력을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $m_1$: $1.96\ \mathrm{m/s^2}$ 아래로, $m_2$: $5.88\ \mathrm{m/s^2}$ 위로, $m_3$: $1.96\ \mathrm{m/s^2}$ 아래로; 장력 $31.4\ \mathrm{N}$

아래 방향을 양으로, 움직도르래는 $-x$, $m_2$ 는 $-x + y$, $m_3$ 는 $-x - y$ 만큼 움직인다.
$\mathcal{L} = \frac12 m_1\dot{x}^2 + \frac12 m_2(\dot{y} - \dot{x})^2 + \frac12 m_3(\dot{x} + \dot{y})^2 + g\left[m_1x + m_2(y - x) - m_3(x + y)\right]$
$x$: $(m_1 + m_2 + m_3)\ddot{x} + (m_3 - m_2)\ddot{y} = (m_1 - m_2 - m_3)g$ → $7\ddot{x} + \ddot{y} = g$
$y$: $(m_3 - m_2)\ddot{x} + (m_2 + m_3)\ddot{y} = (m_2 - m_3)g$ → $\ddot{x} + 3\ddot{y} = -g$
풀면 $\ddot{x} = 0.200g = 1.96\ \mathrm{m/s^2}$, $\ddot{y} = -0.400g = -3.92\ \mathrm{m/s^2}$. $m_2$: $\ddot{y} - \ddot{x} = -5.88$ (위로), $m_3$: $-\ddot{x} - \ddot{y} = +1.96$ (아래로).
장력: $m_1(g - \ddot{x}) = 4.00 \times 7.84 = 31.4\ \mathrm{N}$. (점검: 아래쪽 줄 장력 $15.7\ \mathrm{N}$ 으로 $m_2$: $1.00 \times 9.80 - 15.7 = -5.88$ 이 맞다.)

</details>

**14. [자료 해석]** 활동 B의 장치로 얻은 모의 자료이다(고리 반지름은 모른다고 하자).

| $\omega$ (rad/s) | 9.0 | 10.0 | 11.0 | 12.0 | 14.0 |
|---|---|---|---|---|---|
| $\theta_0$ (°) | 37 | 48 | 57 | 63 | 70 |

(1) $\cos\theta_0$ 를 $1/\omega^2$ 에 대해 그릴 때 기대되는 모양과 기울기의 뜻을 쓰시오. (2) 원점을 지나는 직선으로 맞추어 고리의 반지름을 구하시오. (3) 임계 각속도를 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 원점을 지나는 직선, 기울기 $g/R$ (2) 약 $0.15\ \mathrm{m}$ (3) 약 $8.1\ \mathrm{rad/s}$

<!-- fig:cmech-3-q-hoop-data-fit -->

(1) $\cos\theta_0 = (g/R)(1/\omega^2)$ 이므로 원점을 지나는 직선이고 기울기가 $g/R$.
(2) $\cos\theta_0$: 0.799, 0.669, 0.545, 0.454, 0.342; $1/\omega^2$: 0.01235, 0.01000, 0.00826, 0.00694, 0.00510 $\mathrm{s^2}$. 원점을 지나는 최소 제곱 기울기 $= \sum xy/\sum x^2 \approx 65.7\ \mathrm{s^{-2}}$, $R = 9.80/65.7 = 0.149 \approx 0.15\ \mathrm{m}$.
(3) $\cos\theta_0 = 1$ 이 되는 $\omega_c = \sqrt{65.7} = 8.1\ \mathrm{rad/s}$.
절편을 허용해 맞추면 절편이 약 0.015 로 0에 가깝고 $R \approx 0.153\ \mathrm{m}$ 이다. 측정 각의 오차(약 $\pm 1^\circ$)를 생각하면 두 값은 같은 결과이다.

</details>

**15. [두 단계 계산]** $z$ 방향의 균일한 자기장 $B = 1.00\times10^{-3}\ \mathrm{T}$ 속에서, 전자가 $z$ 축 위의 한 점에서 축에 수직하게 속력 $v = 1.00\times10^6\ \mathrm{m/s}$ 로 출발한다. 예제 11의 라그랑지안을 써서 (1) 정준 각운동량 $p_\phi$ 의 값과, 그로부터 $\dot{\phi}$ 를 구하시오. (2) 에너지 보존을 함께 써서 전자가 축에서 가장 멀어지는 거리 $\rho_\text{max}$ 를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $p_\phi = 0$, $\dot{\phi} = -qB/2m$ (일정) (2) $\rho_\text{max} = 2v/\omega_c = 1.14\times10^{-2}\ \mathrm{m}$

(1) 출발점이 축 위($\rho = 0$)이므로 $p_\phi = m\rho^2\dot{\phi} + \frac12 qB\rho^2 = 0$, 이후 계속 0. 따라서 $\dot{\phi} = -qB/(2m) = \pm\omega_c/2$ 로 일정하다($\rho \ne 0$ 일 때).
(2) 자기력은 일을 하지 않으므로 $\frac12 m(\dot{\rho}^2 + \rho^2\dot{\phi}^2) = \frac12 mv^2$ 이고 $\dot{\rho}^2 = v^2 - \rho^2\omega_c^2/4$. $\dot{\rho} = 0$ 인 $\rho_\text{max} = 2v/\omega_c$.
$\omega_c = eB/m_e = 1.76\times10^{8}\ \mathrm{rad/s}$, $\rho_\text{max} = 2 \times 10^6/1.76\times10^8 = 1.14\times10^{-2}\ \mathrm{m}$.
**해석** 사이클로트론 반지름 $r_c = v/\omega_c = 5.69\ \mathrm{mm}$ 인 원이 축을 지나므로 축에서 가장 먼 거리는 지름 $2r_c$ 이다. 정준 각운동량이 0이어도 운동 각운동량 $m\rho^2\dot{\phi}$ 는 0이 아니다.

</details>

### 도전

**16. [작용은 늘 최소인가]** 각진동수 $\omega$ 인 조화 진동자($\mathcal{L} = \frac12 m\dot{x}^2 - \frac12 m\omega^2x^2$)의 실제 경로 $x_0(t)$ 에, 양 끝($t = 0$, $T$)에서 0인 변형 $\delta x = \varepsilon\sin(\pi t/T)$ 를 더한다. (1) 작용의 변화가 정확히 $\Delta S = \dfrac{m\varepsilon^2 T}{4}\left[\left(\dfrac{\pi}{T}\right)^2 - \omega^2\right]$ 임을 보이시오(1차 항이 없는 까닭도 쓰시오). (2) $m = 1.00\ \mathrm{kg}$, $\omega = 2\pi\ \mathrm{rad/s}$, $\varepsilon = 0.0100\ \mathrm{m}$ 일 때 $T = 0.400\ \mathrm{s}$ 와 $0.800\ \mathrm{s}$ 에서 $\Delta S$ 를 구하시오. (3) 실제 경로가 작용의 최소가 아니게 되는 조건을 진동 주기로 말하고, 활동 A의 수치 최소화에서 무엇이 관찰될지 예측하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 증명 (2) $+2.22\times10^{-4}\ \mathrm{J\cdot s}$, $-4.81\times10^{-4}\ \mathrm{J\cdot s}$ (3) $T >$ 반주기

(1) $\mathcal{L}$ 이 $x$, $\dot{x}$ 의 2차식이므로 $S[x_0 + \delta x] = S[x_0] + (\text{1차 항}) + S_2[\delta x]$ 가 정확하다. 1차 항은 $\int(m\dot{x}_0\delta\dot{x} - m\omega^2x_0\delta x)\,dt$ 이고, 부분 적분하면 $-\int m(\ddot{x}_0 + \omega^2x_0)\delta x\,dt = 0$ (실제 경로가 운동 방정식을 만족하고 끝점에서 $\delta x = 0$). 남는 것은
$S_2 = \int_0^T\left(\frac12 m\,\delta\dot{x}^2 - \frac12 m\omega^2\delta x^2\right)dt = \frac12 m\varepsilon^2\left[\frac{\pi^2}{T^2}\cdot\frac{T}{2} - \omega^2\frac{T}{2}\right] = \frac{m\varepsilon^2T}{4}\left[\frac{\pi^2}{T^2} - \omega^2\right]$.
(2) $T = 0.400$: $\frac{1.00\times10^{-4}\times0.400}{4}(61.7 - 39.5) = +2.22\times10^{-4}$. $T = 0.800$: $\frac{1.00\times10^{-4}\times0.800}{4}(15.4 - 39.5) = -4.81\times10^{-4}$.
(3) $T > \pi/\omega$, 곧 시간 간격이 반주기($0.500\ \mathrm{s}$)보다 길면 $\Delta S < 0$ 인 변형이 있어 실제 경로는 최소가 아닌 안장점이다(여전히 정류이다). 활동 A에서 $T = 0.80\ \mathrm{s}$ 로 최소화하면 이 방향으로 작용이 한없이 줄어 수렴하지 않는다(경로가 발산). 수치 최소화 대신 $\partial S/\partial q_k = 0$ 을 풀면 여전히 실제 경로가 나온다.

**채점 포인트** ① 2차식이라 전개가 정확함 ② 1차 항이 운동 방정식 때문에 0 ③ 적분 계산과 수치 ④ 반주기 조건과 안장점(정류는 유지)의 해석

</details>

**17. [오류 찾기]** 반지름 $R = 0.100\ \mathrm{m}$ 인 고리가 $\omega = 15.0\ \mathrm{rad/s}$ 로 돌고, 질량 $m = 10.0\ \mathrm{g}$ 인 구슬이 맨 아래에서 아주 작은 교란으로 출발한다. 한 학생이 이렇게 썼다. "관성계의 역학적 에너지 $E = \frac12 mR^2(\dot{\theta}^2 + \omega^2\sin^2\theta) - mgR\cos\theta$ 가 보존된다. 출발할 때 $E = -mgR$ 이므로, 구슬이 $\dot{\theta} = 0$ 으로 멈추는 각에서는 $\frac12 R\omega^2\sin^2\theta = g(\cos\theta - 1)$ 이다. 왼쪽은 0 이상, 오른쪽은 0 이하이므로 $\theta = 0$ 뿐이다. 따라서 구슬은 맨 아래를 떠나지 못한다." (1) 이 추론의 오류를 찾으시오. (2) 올바른 보존량으로 구슬이 올라가는 최대 각을 구하시오. (3) 구슬이 맨 아래에서 최대 각까지 가는 동안 모터가 한 일을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $E$ 는 보존되지 않는다(보존되는 것은 $h$) (2) $97.4^\circ$ (3) $0.0221\ \mathrm{J}$

(1) 구속($\phi = \omega t$)이 시간에 의존하므로 $h \ne E$ 이고, 고리를 일정한 각속도로 유지하는 모터가 구슬에 일을 하므로 $E$ 는 보존되지 않는다. $\partial \mathcal{L}/\partial t = 0$ 이므로 보존되는 것은 $h = \frac12 mR^2\dot{\theta}^2 - \frac12 mR^2\omega^2\sin^2\theta - mgR\cos\theta$ 이다(⑥). 또 $\omega = 15.0 > \omega_c = 9.90\ \mathrm{rad/s}$ 이므로 맨 아래는 불안정 평형이라 구슬이 떠나는 것이 맞다.
(2) $h(0) = -mgR$. $\dot{\theta} = 0$ 인 각에서 $-\frac12 R\omega^2\sin^2\theta - g\cos\theta = -g$ → $\frac12 R\omega^2(1 - \cos\theta)(1 + \cos\theta) = g(1 - \cos\theta)$ → $\cos\theta_\text{max} = \dfrac{2g}{R\omega^2} - 1 = 2(0.436) - 1 = -0.129$, $\theta_\text{max} = 97.4^\circ$. 구슬은 $0$ 과 $97.4^\circ$ 사이를 오가며 그 가운데 평형점 $64.2^\circ$ (예제 7) 둘레를 크게 진동한다.
(3) $h$ 가 일정하므로 $\Delta E = \Delta(E - h) = \Delta(mR^2\omega^2\sin^2\theta) = (0.0100)(0.0100)(225)(1 - 0.129^2) = 0.0221\ \mathrm{J}$. 이것이 모터가 한 일이다. 구슬이 바깥으로 나가며 연직축 둘레의 각운동량 $mR^2\omega\sin^2\theta$ 가 커지는데, 그 증가분을 모터의 토크가 공급한다($W = \omega\,\Delta L_z$ 로도 같은 값).

**채점 포인트** ① 시간 의존 구속 → $E$ 비보존, $h$ 보존 ② $h$ 로 $\cos\theta_\text{max}$ 유도 ③ 수치 ④ 모터의 일을 $E - h$ 의 변화로 계산

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 홀로노믹 구속 $k$ 개가 있는 $N$ 입자계의 자유도는 $3N - k$ 이며, 구속을 저절로 만족하는 **일반화 좌표**를 쓰면 구속력이 식에서 사라진다. 비홀로노믹 구속(부등식, 적분할 수 없는 속도 조건)은 좌표를 줄이지 못한다.
- **해밀턴 원리**: 끝점의 배치와 시각을 고정할 때 실제 경로는 작용 $S = \int \mathcal{L}\,dt$, $\mathcal{L} = T - U$ 를 정류로 만든다(늘 최소인 것은 아니다).
- 변분법의 결과로 **라그랑주 방정식** $\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial\dot{q}_j} = \frac{\partial \mathcal{L}}{\partial q_j}$ 을 얻는다. 직교 좌표에서는 뉴턴 제2법칙이고, 작용이 좌표에 무관하므로 어떤 좌표에서도 같은 꼴이다.
- 달랑베르 원리(구속력은 가상 일을 하지 않는다)로 뉴턴 법칙에서도 같은 방정식이 나오며, 퍼텐셜이 없는 힘은 일반화 힘 $Q_j'$ 로 넣는다.
- 풀이 절차: 좌표 고르기 → 관성계의 $T$ → $U$ → $\mathcal{L}$ → 방정식 → 평형·작은 진동·보존량. 움직이는 받침점은 유효 중력을, 회전하는 고리는 $\omega_c = \sqrt{g/R}$ 에서의 갈래질을 준다.
- **일반화 운동량** $p_j = \partial \mathcal{L}/\partial\dot{q}_j$. 순환 좌표의 $p_j$ 는 보존된다. $\partial \mathcal{L}/\partial t = 0$ 이면 **에너지 함수** $h = \sum p_j\dot{q}_j - \mathcal{L}$ 이 보존되고, 구속이 시간 무관하고 퍼텐셜이 속도 무관할 때 $h = T + U$ 이다.
- **미정 승수**: 구속식 $g = 0$ 을 남겨 두면 $\lambda\,\partial g/\partial q_j$ 가 구속력의 일반화 힘으로 나온다(수직 항력, 장력, 굴림 마찰).
- 전하의 라그랑지안 $\mathcal{L} = \frac12 mv^2 - qV + q\mathbf{v}\cdot\mathbf{A}$ 에서 로런츠 힘이 나온다. 정준 운동량은 $m\mathbf{v} + q\mathbf{A}$, 게이지 변환은 $\mathcal{L}$ 에 시간 전미분을 더할 뿐이다.
- **뇌터 정리의 생각**: $\mathcal{L}$ 을 바꾸지 않는 연속 대칭마다 보존량 $\sum p_jK_j$ 가 있다. 공간 병진 → 운동량, 회전 → 각운동량, 시간 병진 → 에너지.

| 주요 식 | 쓰임 |
|---|---|
| $S = \int_{t_1}^{t_2}\mathcal{L}\,dt$, $\delta S = 0$ | 해밀턴 원리 |
| $\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial\dot{q}_j} - \frac{\partial \mathcal{L}}{\partial q_j} = Q_j'$ | 라그랑주 방정식(비보존력 포함) |
| $Q_j = \sum_i\mathbf{F}_i\cdot\partial\mathbf{r}_i/\partial q_j$ | 일반화 힘 |
| $p_j = \partial \mathcal{L}/\partial\dot{q}_j$ | 일반화 운동량, 순환 좌표면 보존 |
| $h = \sum_j p_j\dot{q}_j - \mathcal{L}$, $dh/dt = -\partial \mathcal{L}/\partial t$ | 에너지 함수 |
| $\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial\dot{q}_j} - \frac{\partial \mathcal{L}}{\partial q_j} = \lambda\frac{\partial g}{\partial q_j}$ | 미정 승수와 구속력 |
| $\mathcal{L} = \frac12 mv^2 - qV + q\mathbf{v}\cdot\mathbf{A}$ | 전자기장 속 전하 |
| $Q = \sum_j p_jK_j$ | 뇌터 보존량 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 홀로노믹 구속 조건 | 좌표(와 시간) 사이의 등식으로 쓰이는 구속. 독립 좌표의 수를 줄인다 |
| 비홀로노믹 구속 조건 | 부등식이나 적분할 수 없는 속도 조건으로 주어지는 구속 |
| 자유도 | 계의 배치를 정하는 데 필요한 독립 좌표의 수 |
| 일반화 좌표(generalized coordinates) | 구속을 만족하며 배치를 빠짐없이 정하는 독립 변수 $q_j$ |
| 배위 공간 | 일반화 좌표들이 만드는 공간. 운동은 그 속의 곡선이다 |
| 라그랑지안(Lagrangian) | $\mathcal{L} = T - U$ ($U$ 가 속도 의존 퍼텐셜일 수도 있다) |
| 작용(action) | 경로를 따라 라그랑지안을 시간 적분한 양 $S$, 단위 $\mathrm{J\cdot s}$ |
| 해밀턴 원리 | 실제 경로는 끝점을 고정한 작용을 정류로 만든다는 원리 |
| 라그랑주 방정식 | 작용의 정류 조건에서 나오는 운동 방정식 |
| 일반화 힘 | 가상 일 $\sum Q_j\delta q_j$ 를 주는 힘의 성분 $Q_j$ |
| 일반화 운동량(정준 운동량) | $p_j = \partial \mathcal{L}/\partial\dot{q}_j$ |
| 순환 좌표(cyclic coordinate) | 라그랑지안에 드러나게 들어 있지 않은 좌표. 짝지은 운동량이 보존된다 |
| 에너지 함수 | $h = \sum p_j\dot{q}_j - \mathcal{L}$. $\mathcal{L}$ 이 시간을 드러나게 포함하지 않으면 보존 |
| 라그랑주 미정 승수 | 구속식을 붙이는 승수 $\lambda$. 구속력을 준다 |
| 게이지 변환 | 장은 그대로 두고 $V$, $\mathbf{A}$ 를 바꾸는 변환. $\mathcal{L}$ 에 시간 전미분을 더한다 |
| 뇌터 정리 | 연속 대칭마다 보존량이 있다는 정리 |

### 다음 단원으로

라그랑지안에서 순환 좌표를 찾으면 보존량이 나오고, 보존량이 많으면 운동을 적분하기 쉬워진다. 그 위력이 가장 잘 드러나는 곳이 행성의 운동이다. 다음 단원 「중심력과 궤도 운동」에서는 두 물체의 라그랑지안을 질량 중심과 상대 좌표로 나누어 환산 질량 문제로 바꾸고, 회전 대칭에서 나오는 각운동량 $p_\phi = \mu r^2\dot{\phi}$ 와 에너지 함수 $h$ 두 개의 보존량만으로 유효 퍼텐셜을 세워 궤도를 분류하며, 케플러의 세 법칙을 유도한다.
