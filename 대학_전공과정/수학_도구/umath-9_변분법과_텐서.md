# 수학 도구 9. 변분법과 텐서 — 가장 좋은 길을 고르는 법, 좌표를 바꿔도 변하지 않는 것
<!-- prev: umath-1, umath-3, umath-5 -->
<!-- next: umath-10, cmech-3, cmech-7 -->

> [!NOTE]
> **이 단원의 범위**
> - 범함수와 변분, 오일러–라그랑주 방정식: 최단 경로, 최속 강하선, 비누막(현수면), 페르마 원리
> - 구속 조건이 있는 변분: 라그랑주 승수, 등주 문제, 현수선(매달린 사슬)
> - 좌표 변환과 직교 변환: 회전 행렬, 성분의 변환
> - 지표 표기와 합 규약, 크로네커 델타와 레비-치비타 기호로 벡터 항등식 증명하기
> - 스칼라·벡터·2계 텐서의 변환 성질, 대칭·반대칭 분해, 축벡터
> - 텐서의 예와 주축 변환: 관성 텐서, 변형력·변형 텐서, 유전율·전도도 텐서
> - 곡선 좌표계의 기울기·발산·회전(척도 인자), 4-벡터와 민코프스키 계량 맛보기

**학습 목표**

1. 함수에 수를 대응시키는 범함수를 세우고, 변분을 계산해 오일러–라그랑주 방정식을 유도할 수 있다.
2. 피적분 함수에 독립 변수가 드러나지 않을 때 쓰는 벨트라미 항등식으로 최속 강하선·비누막·광선의 경로를 구할 수 있다.
3. 라그랑주 승수를 써서 길이·넓이 같은 적분 구속 조건이 있는 변분 문제(등주 문제, 현수선)를 풀고 승수의 뜻을 해석할 수 있다.
4. 회전 행렬로 벡터 성분을 변환하고, 지표 표기와 $\delta_{ij}$, $\varepsilon_{ijk}$로 벡터 항등식을 몇 줄 만에 증명할 수 있다.
5. 스칼라·벡터·2계 텐서를 변환 성질로 정의하고, 관성·변형력·전도도 텐서의 주축과 주값을 구해 물리적으로 해석할 수 있다.
6. 척도 인자로 곡선 좌표계의 기울기·발산·회전·라플라시안을 쓰고, 4-벡터의 불변 간격을 회전의 불변 길이와 견주어 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 라그랑주 승수, 벡터곱과 척도 인자, 회전 행렬과 대각화, 관성 텐서 맛보기, 로런츠 변환 |
| STEP 2. 기초 다지기 | 1차 근사와 부분 적분, 제약 최적화, 직교 행렬, 벡터곱의 성분 |
| STEP 3. 핵심 개념 | 범함수와 오일러–라그랑주 방정식 → 고전 문제 → 구속 조건 → 회전 행렬 → 지표 표기 → 텐서의 변환 → 관성 텐서 → 변형력·전도도 텐서 → 곡선 좌표 → 4-벡터 |
| STEP 4. 오개념 바로잡기 | "변분은 미분과 같다", "행렬이면 다 텐서다", "$\mathbf{L}$은 늘 $\boldsymbol{\omega}$와 나란하다" 같은 착각 |
| STEP 5. 더 깊은 수학 | 변분의 직접 방법, 일반 좌표의 텐서와 공변 미분, 미분 형식 |
| STEP 6. 이 도구가 쓰이는 전공 단원 | 라그랑주 역학, 강체, 전자기장의 보존 법칙, 상대성 이론, 양자역학의 변분 원리 |

---

## 🗺️ 단원 들어가기

해변의 구조 요원이 물에 빠진 사람을 구하러 갈 때 일직선으로 뛰어들지 않는다. 모래 위를 조금 더 달린 뒤 물에 들어가는 편이 빠르기 때문이다. 빛도 똑같이 행동한다. 여러 경로 가운데 **걸리는 시간이 가장 짧은 경로**를 고른다(일반물리학 「빛과 광학」의 페르마 원리). 그때는 꺾이는 점 하나의 위치 $x$만 바꾸면 되었으므로 보통의 미분 $dt/dx = 0$으로 충분했다. 그런데 공기의 굴절률이 높이에 따라 조금씩 변하면 빛은 꺾이는 대신 **휘어진다.** 이제 바꿔 볼 것은 수 하나가 아니라 **곡선 전체**이다. 곡선 하나에 시간이라는 수 하나를 대응시키고, 그 수가 가장 작은 곡선을 찾는 수학이 **변분법**이다. 역학 전체가 이 생각 위에 다시 세워진다(고전역학 「변분 원리와 라그랑주 역학」).

이 단원의 둘째 주제는 **좌표를 바꿔도 변하지 않는 것**이다. 책상 위의 화살표는 $x$축을 어디로 잡든 같은 화살표이지만, 그 성분 $(A_x, A_y, A_z)$는 축을 돌리면 바뀐다. 물리 법칙은 우리가 고른 축과 무관해야 하므로, 성분이 **어떤 규칙으로** 바뀌는지가 곧 그 양의 정체가 된다. 벡터보다 한 단계 복잡한 양, 즉 벡터를 받아 다른 방향의 벡터를 내놓는 양이 **텐서**이다. 팽이를 돌리는 축과 각운동량의 방향이 어긋나는 것, 결정에 전기장을 걸었는데 전류가 비스듬히 흐르는 것, 암석 속 단층면이 받는 힘이 모두 텐서의 언어로 쓰인다.

```mermaid
flowchart LR
    A["범함수<br/>곡선 → 수"] --> B["변분<br/>y → y + εη"]
    B --> C["오일러–라그랑주<br/>방정식"]
    C --> D["벨트라미 항등식<br/>최속 강하선·비누막"]
    C --> E["라그랑주 승수<br/>등주 문제·현수선"]
    C --> F["해밀턴 원리<br/>라그랑주 역학"]
    G["좌표 회전<br/>직교 행렬"] --> H["지표 표기<br/>δ와 ε"]
    H --> I["변환 성질로<br/>스칼라·벡터·텐서"]
    I --> J["주축 변환<br/>관성·변형력·전도도"]
    I --> K["곡선 좌표<br/>척도 인자"]
    I --> L["4-벡터<br/>민코프스키 계량"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 수학 도구 1 「미분과 편미분」 | 극값 조건 $\nabla f = 0$, 라그랑주 승수법 $\nabla f = \lambda\nabla g$와 승수의 뜻 $\lambda = df^*/dc$ | 변수가 몇 개가 아니라 **함수 전체**인 극값 문제(변분), 적분으로 주어진 구속 조건의 승수 |
| 수학 도구 2 「적분과 급수」 | 부분 적분, 테일러 1차 근사, 선적분으로 잰 곡선의 길이 | 변분 계산의 두 기술: 1차 근사로 $\delta J$를 만들고 부분 적분으로 $\eta'$을 $\eta$로 옮긴다 |
| 수학 도구 3 「벡터와 벡터 미적분」 | 벡터곱·삼중곱, 기울기·발산·회전, 구면 좌표의 척도 인자 $(1, r, r\sin\theta)$ | 레비-치비타 기호로 항등식 증명, **일반 직교 곡선 좌표**의 발산·회전 공식 |
| 수학 도구 5 「선형대수」 | 직교 행렬 $Q^\mathrm{T}Q = I$, 닮음 변환 $Q^\mathrm{T}AQ$, 대칭 행렬의 대각화와 주축, 첨자와 크로네커 델타 | 행렬을 '변환 규칙을 가진 양'으로 다시 보기 — 텐서. 회전을 성분 규칙 $T'_{ij} = R_{ik}R_{jl}T_{kl}$로 |
| 일반물리학 「회전 운동과 각운동량」 | $L = I\omega$, 관성 모멘트, STEP 5 맛보기의 관성 텐서 | $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$를 지표 표기로 유도하고 주축을 구함 |
| 일반물리학 「빛과 광학」, 「현대 물리」 | 페르마 원리로 스넬 법칙 유도, 로런츠 변환 | 굴절률이 연속으로 변하는 매질의 광선(변분), 로런츠 변환을 '시공간의 회전'으로 |

### 준비 운동 (사전 진단)

**Q1.** 곡선 $y = x^2$의 $x = 0$부터 $x = 1$까지의 길이를 적분식으로 쓰시오(계산은 하지 않아도 된다).

**Q2.** 둘레가 $\ell$로 정해진 직사각형 가운데 넓이가 가장 큰 것을 라그랑주 승수법으로 구하고, 승수 $\lambda$의 값을 쓰시오.

**Q3.** 좌표축을 $z$축 둘레로 $90^\circ$ 돌렸다(새 $x'$축이 옛 $y$축 방향). 옛 성분이 $(A_x, A_y) = (3, 4)$인 벡터의 새 성분은?

**Q4.** $\mathbf{A} = (1, 2, 0)$, $\mathbf{B} = (0, 1, 3)$일 때 $\mathbf{A}\times\mathbf{B}$와 $\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B})$를 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $s = \displaystyle\int_0^1\sqrt{1 + (dy/dx)^2}\,dx = \int_0^1\sqrt{1 + 4x^2}\,dx$ (값은 약 1.479). 길이 요소 $ds = \sqrt{dx^2 + dy^2}$이 이 단원 첫 범함수의 재료이다.

**Q2.** $f = xy$, $g = 2x + 2y = \ell$. $y = 2\lambda$, $x = 2\lambda$에서 $x = y = \ell/4$(정사각형), $\lambda = \ell/8$. 확인: $f^* = \ell^2/16$이므로 $df^*/d\ell = \ell/8 = \lambda$이다.

**Q3.** $(A_{x'}, A_{y'}) = (4, -3)$. 새 $x'$축(옛 $y$ 방향)으로의 성분은 $A_y = 4$, 새 $y'$축(옛 $-x$ 방향)으로의 성분은 $-A_x = -3$이다. 길이 5는 그대로이다.

**Q4.** $\mathbf{A}\times\mathbf{B} = (2\cdot3 - 0\cdot1,\ 0\cdot0 - 1\cdot3,\ 1\cdot1 - 2\cdot0) = (6, -3, 1)$. $\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B}) = 6 - 6 + 0 = 0$. 벡터곱은 두 벡터에 모두 수직이다(STEP 3 ⑤에서 $\varepsilon_{ijk}$로 한 줄에 증명한다).

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 1차 근사와 부분 적분 — 변분 계산의 두 연장

변분 계산은 두 단계뿐이다. 첫째, 함수를 아주 조금 바꿨을 때 피적분 함수의 변화를 **1차까지 근사**한다(수학 도구 2 '테일러 급수와 근사'). 여러 변수 함수 $F(x, y, z)$에서 $y \to y + \epsilon a$, $z \to z + \epsilon b$이면

$$
F(x, y + \epsilon a, z + \epsilon b) \approx F + \epsilon\left(a\frac{\partial F}{\partial y} + b\frac{\partial F}{\partial z}\right)
$$

이다. 둘째, 도함수가 붙은 항을 **부분 적분**으로 옮긴다. 양 끝에서 0인 함수 $\eta(x)$에 대해

$$
\begin{aligned}\int_a^b g\,\eta'\,dx &= \big[g\,\eta\big]_a^b - \int_a^b g'\,\eta\,dx \\
&= -\int_a^b g'(x)\,\eta(x)\,dx\end{aligned}
$$

경계 항이 사라지는 것은 $\eta(a) = \eta(b) = 0$이기 때문이다. 이 한 줄이 오일러–라그랑주 방정식의 핵심 단계가 된다(STEP 3 ①).

**짧은 예** $F = \sqrt{1 + p^2}$를 $p = 1$ 근처에서 1차 근사하면 $\partial F/\partial p = p/\sqrt{1 + p^2} = 1/\sqrt2$이므로 $F(1 + \epsilon h) \approx \sqrt2 + \epsilon h/\sqrt2$이다.

### 디딤돌 2. 제약이 있는 최적화 — 라그랑주 승수 되짚기

수학 도구 1 '라그랑주 승수법'에서 제약 $g = c$ 아래 $f$의 극값은 $\mathcal{L} = f - \lambda(g - c)$의 극값으로 구했다. 극값에서 $f$의 등고선이 제약 곡선에 접하고, 승수는 $\lambda = df^*/dc$, 곧 '제약을 한 단위 늦출 때 최적값의 변화'였다. STEP 3 ③에서는 $f$와 $g$가 모두 **적분**(넓이, 길이)인 경우로 같은 방법을 옮긴다.

**짧은 예** 겉넓이가 $S$로 정해진 상자 가운데 부피가 가장 큰 것: $f = xyz$, $g = 2(xy + yz + zx)$에서 $yz = 2\lambda(y + z)$ 등 세 식을 견주면 $x = y = z$(정육면체)이다.

### 디딤돌 3. 직교 행렬과 대각화

수학 도구 5 '직교·유니터리 변환'에서 $Q^\mathrm{T}Q = I$인 행렬은 길이와 각을 보존하며 $\det Q = \pm1$이었다. 새 정규 직교 기저 벡터를 열로 놓은 $Q$로 성분은 $\mathbf{x}' = Q^\mathrm{T}\mathbf{x}$, 행렬은 $A' = Q^\mathrm{T}AQ$로 바뀌고, 대칭 행렬은 알맞은 $Q$로 대각화되었다(주축 변환). 이 단원에서는 $R = Q^\mathrm{T}$로 놓아 성분 변환을 $\mathbf{x}' = R\mathbf{x}$로 쓴다. 그러면 행렬의 변환은 $A' = RAR^\mathrm{T}$이다.

**짧은 예** $z$축 둘레의 회전 $R = \begin{pmatrix}\cos\theta & \sin\theta \\ -\sin\theta & \cos\theta\end{pmatrix}$에서 $RR^\mathrm{T}$의 $(1,1)$ 성분은 $\cos^2\theta + \sin^2\theta = 1$, $(1,2)$ 성분은 $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$이다.

### 디딤돌 4. 벡터곱의 성분과 회전의 모양

수학 도구 3 '벡터 연산 요약'의 벡터곱은 순환 규칙으로 기억했다.

$$
\begin{aligned}(\mathbf{A}\times\mathbf{B})_x &= A_yB_z - A_zB_y \\
(\mathbf{A}\times\mathbf{B})_y &= A_zB_x - A_xB_z \\
(\mathbf{A}\times\mathbf{B})_z &= A_xB_y - A_yB_x\end{aligned}
$$

$x \to y \to z \to x$ 순서로 돌린 항은 $+$, 거꾸로 돈 항은 $-$이다. STEP 3 ⑤의 레비-치비타 기호는 이 '순환이면 $+$, 거꾸로면 $-$, 겹치면 0'을 숫자 하나로 담은 것이다. 강체가 각속도 $\boldsymbol{\omega}$로 돌 때 각 점의 속도 $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$, 토크 $\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F}$, 로런츠 힘 $q\mathbf{v}\times\mathbf{B}$가 모두 이 꼴이다.

**짧은 예** $\boldsymbol{\omega} = (0, 0, 2)\ \mathrm{rad/s}$, $\mathbf{r} = (3, 0, 1)\ \mathrm{m}$이면 $\mathbf{v} = (0\cdot1 - 2\cdot0,\ 2\cdot3 - 0\cdot1,\ 0) = (0, 6, 0)\ \mathrm{m/s}$이다. 회전축에서 $3\ \mathrm{m}$ 떨어진 점이 $\omega r = 6\ \mathrm{m/s}$로 원을 그린다.

---

## STEP 3. 📘 핵심 개념

### ① 범함수와 변분 — 오일러–라그랑주 방정식

#### 함수에 수를 대응시키는 규칙

보통의 함수 $f(x)$는 수 $x$에 수를 대응시킨다. 반면 곡선 $y(x)$ **전체**에 수 하나를 대응시키는 규칙을 **범함수(functional)** 라 하고 $J[y]$처럼 대괄호로 쓴다. 과학에서 만나는 범함수는 거의 다 다음 꼴이다.

$$
J[y] = \int_a^b F\big(x,\ y(x),\ y'(x)\big)\,dx
$$

| 문제 | 범함수 | $F(x, y, y')$ |
|---|---|---|
| 두 점을 잇는 가장 짧은 곡선 | 길이 $\int ds$ | $\sqrt{1 + y'^2}$ |
| 가장 빨리 미끄러져 내려가는 곡선 | 시간 $\int ds/v$ | $\sqrt{1 + y'^2}/\sqrt{2gy}$ |
| 넓이가 가장 작은 회전면(비누막) | 넓이 $2\pi\int r\,ds$ | $y\sqrt{1 + y'^2}$ |
| 굴절률 $n(y)$인 매질의 광선 | 광학 거리 $\int n\,ds$ | $n(y)\sqrt{1 + y'^2}$ |
| 입자의 운동(해밀턴 원리) | 작용 $\int \mathcal{L}\,dt$ | $\tfrac12m\dot{x}^2 - U(x)$ |

마지막 줄은 독립 변수가 시간 $t$이고 함수가 $x(t)$인 같은 꼴이다. 변분법의 결과는 이름만 바꾸어 역학에 그대로 쓰인다.

#### 변분 — 곡선 전체를 조금 흔들기

양 끝 $y(a) = y_a$, $y(b) = y_b$가 정해져 있고, $y(x)$가 $J$를 극값으로 만드는 곡선이라 하자. 양 끝에서 0인 임의의 함수 $\eta(x)$와 작은 수 $\epsilon$으로 이웃 곡선 $Y(x) = y(x) + \epsilon\,\eta(x)$를 만든다. 양 끝이 고정되어 있으므로 $Y$도 같은 두 점을 지난다. 이렇게 하면 $J[Y]$는 **보통의 함수** $J(\epsilon)$가 되고, $y$가 극값 곡선이라는 말은 "$\epsilon = 0$에서 $dJ/d\epsilon = 0$"이라는 말이 된다. 곡선의 무한 개 자유도를 $\epsilon$ 하나로 줄인 셈이다. 이때 1차 변화 $\delta J \equiv \epsilon\,(dJ/d\epsilon)_{\epsilon = 0}$를 **변분(variation)** 이라 한다.

<!-- 그림 요청: 변분의 뜻. 왼쪽 패널: 가로축 x(a에서 b까지), 세로축 y. 두 끝점 (a, y_a), (b, y_b)를 굵은 점으로 표시하고, 실선 곡선 y(x)(극값 곡선)와 점선 곡선 y(x) + εη(x) 두 개(ε > 0, ε < 0)를 그린다. 아래쪽에 작은 보조 그래프로 양 끝에서 0인 η(x) = sin(π(x − a)/(b − a))를 그린다. 이름표 "y(x)", "y + εη", "η(x)", "양 끝 고정". 오른쪽 패널: 가로축 ε(−0.2~0.2), 세로축 J(ε). 예제 1의 값으로 J(0) = 1.4142, J(±0.1) = 1.4231, J(±0.2) = 1.4509를 지나는 아래로 볼록한 곡선, ε = 0에서 기울기 0인 접선(수평 점선). -->

#### 오일러–라그랑주 방정식의 유도

**가정**: $F$는 세 변수에 대해 충분히 매끄럽고, 양 끝은 고정되어 있다.

**1단계 — 1차 근사.** 디딤돌 1처럼 $y \to y + \epsilon\eta$, $y' \to y' + \epsilon\eta'$이므로

$$
J(\epsilon) \approx J(0) + \epsilon\int_a^b\left(\frac{\partial F}{\partial y}\,\eta + \frac{\partial F}{\partial y'}\,\eta'\right)dx
$$

여기서 $\partial F/\partial y'$는 $y'$를 하나의 독립 변수로 보고 한 편미분이다.

**2단계 — 부분 적분.** 둘째 항의 $\eta'$을 $\eta$로 옮긴다. 경계 항 $[(\partial F/\partial y')\eta]_a^b$는 $\eta(a) = \eta(b) = 0$이라 사라진다.

$$
\left.\frac{dJ}{d\epsilon}\right|_0 = \int_a^b\left[\frac{\partial F}{\partial y} - \frac{d}{dx}\!\left(\frac{\partial F}{\partial y'}\right)\right]\eta(x)\,dx
$$

**3단계 — 모든 $\eta$에 대해 0.** 이 적분은 양 끝에서 0인 **모든** $\eta$에 대해 0이어야 한다. 대괄호 안이 어느 점 $x_0$에서 양수라면, $x_0$ 근처에서만 양수이고 나머지에서 0인 작은 혹 모양 $\eta$를 골라 적분을 양수로 만들 수 있다. 따라서 대괄호 안은 모든 점에서 0이다(변분법의 기본 보조정리).

$$
\boxed{\;\frac{\partial F}{\partial y} - \frac{d}{dx}\!\left(\frac{\partial F}{\partial y'}\right) = 0\;}
$$

이것이 **오일러–라그랑주 방정식(Euler–Lagrange equation)** 이다. 범함수의 극값 문제가 $y(x)$에 대한 **2계 상미분방정식**으로 바뀌었고, 두 끝점 조건이 적분 상수 두 개를 정한다. 여기서 $d/dx$는 $y$, $y'$이 모두 $x$의 함수임을 고려한 **전미분**이다.

> [!IMPORTANT]
> **적용 한계와 주의**
> - 오일러–라그랑주 방정식은 극값의 **필요조건**(정류 조건)이다. 최소인지, 최대인지, 안장점인지는 2차 변분을 따로 따져야 한다. 길이·시간·넓이처럼 아래로 끝없이 내려갈 수 없는 양에서는 대개 최소이다.
> - 한쪽 끝이 자유로우면 경계 항이 남아 그 끝에서 $\partial F/\partial y' = 0$(**자연 경계 조건**)이 더 붙는다.
> - 함수가 여러 개 $y_1(x), y_2(x), \dots$이면 각각을 따로 흔들 수 있으므로 함수마다 방정식이 하나씩 생긴다.

#### 짧은 적용 — 해밀턴 원리와 뉴턴 방정식

독립 변수를 $t$, 함수를 $x(t)$, $F$를 라그랑지안 $\mathcal{L} = \tfrac12m\dot{x}^2 - U(x)$(운동 에너지 − 퍼텐셜 에너지)로 바꾸면 $\partial\mathcal{L}/\partial x = -U'(x)$, $\partial\mathcal{L}/\partial\dot{x} = m\dot{x}$이므로 오일러–라그랑주 방정식은

$$
-U'(x) - \frac{d}{dt}(m\dot{x}) = 0 \quad\Longleftrightarrow\quad m\ddot{x} = -\frac{dU}{dx}
$$

곧 뉴턴의 운동 방정식이다. "실제 운동은 작용 $\int\mathcal{L}\,dt$를 정류로 만드는 경로"라는 **해밀턴 원리**와 일반화 좌표·구속력·대칭과 보존 법칙은 고전역학 「변분 원리와 라그랑주 역학」에서 본격적으로 다룬다. 여기서는 그 수학적 엔진이 방금 유도한 식이라는 것만 확인해 둔다.

#### 예제 1 — 평면의 최단 경로와 이웃 곡선

(1) 평면 위 두 점을 잇는 가장 짧은 곡선이 직선임을 오일러–라그랑주 방정식으로 보이시오.
(2) 점 $(0, 0)$과 $(1, 1)$을 잇는 직선 $y = x$에 $\eta = \sin\pi x$를 더한 이웃 곡선 $y = x + \epsilon\sin\pi x$의 길이를 $J(\epsilon)$라 하자. $J(0)$, $J(\pm0.1)$을 구하고(수치 적분으로 $J(\pm0.1) = 1.4231$), $\epsilon$의 2차 근사 $J \approx J(0) + \tfrac12J''(0)\epsilon^2$과 견주시오.

**풀이**
(1) $F = \sqrt{1 + y'^2}$에는 $y$가 없으므로 $\partial F/\partial y = 0$이고, 방정식은 $\dfrac{d}{dx}\dfrac{y'}{\sqrt{1 + y'^2}} = 0$이다. 따라서 $y'/\sqrt{1 + y'^2}$이 상수, 곧 $y'$이 상수이고 $y = mx + k$(직선)이다. 두 끝점이 $m$, $k$를 정한다.
(2) $J(0) = \sqrt2 = 1.4142$. 2차 변분은 $\sqrt{1 + (1 + \epsilon h)^2}$를 $\epsilon$으로 두 번 미분해 $\epsilon = 0$을 넣은 $h^2/(1 + 1)^{3/2}$를 적분한 것이다($h = \eta' = \pi\cos\pi x$).

$$
J''(0) = \int_0^1\frac{\pi^2\cos^2\pi x}{2\sqrt2}\,dx = \frac{\pi^2}{4\sqrt2} = 1.745
$$

따라서 $J(\pm0.1) \approx 1.4142 + \tfrac12(1.745)(0.01) = 1.4229$로, 수치 적분값 1.4231과 잘 맞는다.

**의미** $\epsilon$의 부호와 상관없이 길이가 늘어난다. 1차 변화가 0이고(정류) 2차 변화가 양수이므로 직선은 극소이다. 이웃 곡선이 직선에서 10 % 벗어나도 길이는 0.6 %만 늘어난다. 극값 근처에서 범함수는 아주 '평평'하므로, 대충 그린 시험 곡선으로도 최솟값을 꽤 정확히 어림할 수 있다. 이 성질이 양자역학의 변분 원리(문제 16)를 쓸모 있게 만든다.

#### ✔ 바로 확인

1. (O/X) 범함수 $J[y]$는 수 $x$를 받아 수를 내놓는다.
2. 오일러–라그랑주 방정식을 유도할 때 부분 적분의 경계 항이 사라지는 까닭은?
3. $F = y'^2 + y^2$의 오일러–라그랑주 방정식을 쓰시오.
4. 빈칸: 오일러–라그랑주 방정식은 극값의 (    )조건이며, 최소인지는 2차 변분으로 판정한다.

<details>
<summary>정답</summary>

1. X — 함수(곡선) 전체를 받아 수 하나를 내놓는다.
2. 양 끝이 고정되어 있어 $\eta(a) = \eta(b) = 0$이기 때문이다.
3. $2y - \dfrac{d}{dx}(2y') = 0$, 곧 $y'' = y$.
4. 필요(정류)

</details>

### ② 고전 문제 — 벨트라미 항등식, 최속 강하선, 비누막, 광선

#### 독립 변수가 숨어 있으면 — 벨트라미 항등식

①의 방정식은 2계이지만, $F$에 특정 변수가 없으면 한 번 적분한 1계 식(**첫 적분**)을 바로 얻는다.

| $F$에 없는 변수 | 첫 적분 | 이유 |
|---|---|---|
| $y$ | $\dfrac{\partial F}{\partial y'} = \text{일정}$ | 방정식이 $\dfrac{d}{dx}\dfrac{\partial F}{\partial y'} = 0$이 된다 |
| $x$ | $F - y'\dfrac{\partial F}{\partial y'} = \text{일정}$ | 아래 계산(**벨트라미 항등식**) |

둘째 줄을 확인하자. $F = F(y, y')$이면 $\dfrac{dF}{dx} = \dfrac{\partial F}{\partial y}y' + \dfrac{\partial F}{\partial y'}y''$이다. 그러면

$$
\frac{d}{dx}\!\left(F - y'\frac{\partial F}{\partial y'}\right) = y'\left[\frac{\partial F}{\partial y} - \frac{d}{dx}\frac{\partial F}{\partial y'}\right] = 0
$$

이다($\partial F/\partial y'\cdot y''$ 항이 상쇄된다). 역학에서 $\mathcal{L}$에 $t$가 드러나지 않을 때 이 양이 (부호를 바꾼) **에너지**가 되고, $\mathcal{L}$에 어떤 좌표가 없을 때 첫째 줄의 양이 **보존되는 운동량**이 된다. 대칭과 보존의 관계(뇌터 정리)의 씨앗이 이 표 안에 있다.

#### 최속 강하선 — 가장 빨리 미끄러져 내려가는 곡선

마찰 없는 철사를 따라 구슬이 정지 상태에서 미끄러져 내려간다. 어떤 모양일 때 아래쪽 점에 가장 빨리 닿는가? 1696년 요한 베르누이(Johann Bernoulli)가 낸 이 문제가 변분법의 출발점이 되었다.

**모형** 출발점을 원점, $y$축을 **아래쪽**으로 잡는다. 에너지 보존으로 깊이 $y$에서 속력은 $v = \sqrt{2gy}$이다. 걸리는 시간은

$$
T[y] = \int\frac{ds}{v} = \int_0^{x_1}\frac{\sqrt{1 + y'^2}}{\sqrt{2gy}}\,dx
$$

**풀이** $F$에 $x$가 없으므로 벨트라미 항등식을 쓴다. $\partial F/\partial y' = y'/\big(\sqrt{2gy}\sqrt{1 + y'^2}\big)$이므로

$$
\begin{aligned}F - y'\frac{\partial F}{\partial y'} &= \frac{1}{\sqrt{2gy}\,\sqrt{1 + y'^2}} = \text{일정} \\
\Longrightarrow\quad y\,(1 + y'^2) &= 2a\end{aligned}
$$

($2a$는 상수). 이 미분방정식은 매개변수 $\theta$로 풀린다.

$$
x = a(\theta - \sin\theta), \qquad y = a(1 - \cos\theta)
$$

검산: $y' = \dfrac{dy/d\theta}{dx/d\theta} = \dfrac{\sin\theta}{1 - \cos\theta}$이므로 $1 + y'^2 = \dfrac{2}{1 - \cos\theta}$이고, $y(1 + y'^2) = 2a$이다. 이 곡선은 반지름 $a$인 바퀴가 천장을 따라 굴러갈 때 테두리의 한 점이 그리는 **사이클로이드(cycloid)** 를 뒤집은 것이다. 이 곡선은 **최속 강하선(brachistochrone)** 이라 불린다.

**걸리는 시간** 사이클로이드 위에서 $ds = a\sqrt{2(1 - \cos\theta)}\,d\theta$, $v = \sqrt{2ga(1 - \cos\theta)}$이므로 $ds/v = \sqrt{a/g}\,d\theta$로 $\theta$에 무관하게 일정하다. 맨 아래($\theta = \pi$)까지

$$
T = \pi\sqrt{\frac{a}{g}}
$$

이다. 놀랍게도 사이클로이드 위의 **어느 점에서 놓아도** 맨 아래까지 같은 시간이 걸린다(**등시 곡선**, tautochrone). 하위헌스(Huygens)가 진폭과 무관한 주기를 가진 진자시계를 만들려고 이 성질을 썼다.

<!-- 그림 요청: 최속 강하선 비교. 가로축 x(0~1.6 m, 오른쪽), 세로축 y는 아래쪽이 양(0~1.1 m, 아래로 증가하도록 축을 뒤집어 표시). a = 0.50 m. 출발점 A(0, 0), 도착점 B(πa, 2a) = (1.571, 1.000)을 굵은 점으로. 세 곡선: (1) 직선 AB(회색), (2) 사이클로이드 x = a(θ − sin θ), y = a(1 − cos θ), θ = 0~π(파란 굵은 선), (3) A와 B를 지나고 B에서 수평 접선을 갖는 포물선 y = 2a[1 − (1 − x/πa)²](주황). 위쪽에 천장선 y = 0을 따라 반지름 a인 바퀴가 굴러가며 점 P가 사이클로이드를 그리는 모습을 반투명 원 2~3개로 함께 그린다(뒤집힌 모습이므로 바퀴는 천장선 아래쪽에 붙어 굴러간다). 이름표 "직선 0.84 s", "사이클로이드 0.71 s", "포물선". -->

<!-- 시뮬레이션 요청: 최속 강하선 경주. 출발점과 도착점(가로 거리 L, 낙차 H를 슬라이더로 조절, 기본 L = 1.57 m, H = 1.00 m)을 잇는 여러 미끄럼틀(직선, 원호, 포물선, 사이클로이드, 사용자가 점 3~5개를 끌어 만든 곡선)에서 마찰 없이 구슬을 동시에 굴려 실시간 경주를 보여 주고, 각 곡선의 도착 시간을 표로 표시한다(g = 9.80 m/s²). 사이클로이드 위의 서로 다른 높이에서 구슬 여러 개를 동시에 놓으면 맨 아래에 동시에 닿는 '등시성' 모드를 둔다. 도착점이 사이클로이드의 최저점보다 오른쪽에 있으면(L/H > π/2) 최속 강하선이 한 번 내려갔다가 올라온다는 것도 보이게 한다. -->

#### 예제 2 — 최속 강하선과 직선의 경주

$a = 0.50\ \mathrm{m}$인 사이클로이드의 맨 아래 점 $B(\pi a, 2a) = (1.571\ \mathrm{m}, 1.000\ \mathrm{m}$ 아래$)$까지 (1) 사이클로이드 철사, (2) 직선 철사로 구슬이 정지 상태에서 미끄러져 내려가는 시간을 구하시오($g = 9.80\ \mathrm{m/s^2}$).

**풀이**
(1) $T = \pi\sqrt{a/g} = \pi\sqrt{0.50/9.80} = 0.710\ \mathrm{s}$
(2) 직선의 길이 $\ell = a\sqrt{\pi^2 + 4} = 1.862\ \mathrm{m}$, 기울기 방향 가속도 $g\sin\alpha = g\cdot2a/\ell$로 일정하다. $\ell = \tfrac12(g\sin\alpha)T^2$에서

$$
\begin{aligned}T &= \sqrt{\frac{2\ell}{g\sin\alpha}} = \sqrt{\frac{\ell^2}{ga}} \\
&= \sqrt{\pi^2 + 4}\,\sqrt{\frac{a}{g}} = 0.841\ \mathrm{s}\end{aligned}
$$

**의미** 길이가 가장 짧은 직선이 18 % 더 느리다. 사이클로이드는 처음에 수직으로 떨어져 속력을 빨리 얻은 뒤, 길어진 경로를 빠른 속력으로 지나간다. 두 시간의 비 $\sqrt{\pi^2 + 4}/\pi = 1.185$는 $a$와 $g$에 무관하다. 차원 점검: $\sqrt{a/g}$의 단위는 $\sqrt{\mathrm{m}/(\mathrm{m/s^2})} = \mathrm{s}$이다.

#### 비누막 — 넓이가 가장 작은 회전면

같은 축 위에 반지름 $R$인 철사 고리 두 개를 거리 $2h$만큼 떨어뜨려 비눗물에서 꺼내면 둘 사이에 허리가 잘록한 막이 생긴다. 표면 장력 때문에 막은 **넓이가 가장 작은** 모양을 고른다. 축을 $z$, 막의 반지름을 $r(z)$라 하면 넓이는

$$
A[r] = 2\pi\int_{-h}^{h} r\sqrt{1 + r'^2}\,dz
$$

$F = r\sqrt{1 + r'^2}$에 $z$가 없으므로 벨트라미 항등식에서

$$
\begin{aligned}F - r'\frac{\partial F}{\partial r'} &= \frac{r}{\sqrt{1 + r'^2}} = c \\
\Longrightarrow\quad r(z) &= c\cosh\frac{z}{c}\end{aligned}
$$

이다(대칭이므로 허리를 $z = 0$에 둔다. $r' = \sqrt{r^2/c^2 - 1}$을 적분하면 된다). 이 회전면을 **현수면(catenoid)** 이라 하고, 허리 반지름이 $c$이다. 고리 조건 $R = c\cosh(h/c)$가 $c$를 정한다.

#### 예제 3 — 두 고리 사이의 비누막

반지름 $R = 10\ \mathrm{cm}$인 고리 두 개가 $2h = 10\ \mathrm{cm}$ 떨어져 있다. (1) $R = c\cosh(h/c)$를 만족하는 $c$를 모두 구하시오. (2) 각 해의 막 넓이를 두 고리를 따로 막는 원판 두 장의 넓이 $2\pi R^2$과 견주어, 실제로 생기는 막을 고르시오.

**풀이**
(1) $u = h/c$로 두면 $\cosh u/u = R/h = 2.0$이다. 함수 $\cosh u/u$는 $u = 1.200$에서 최솟값 1.509를 가지므로 해가 두 개 있다. 수치로 풀면 $c = 8.48\ \mathrm{cm}$(허리가 굵은 막)와 $c = 2.35\ \mathrm{cm}$(허리가 가는 막)이다.
(2) 넓이 $A = 2\pi\int_{-h}^{h}c\cosh^2(z/c)\,dz = \pi c\,[2h + c\sinh(2h/c)]$에 넣으면 $c = 8.48\ \mathrm{cm}$: $A = 0.0599\ \mathrm{m^2}$, $c = 2.35\ \mathrm{cm}$: $A = 0.0685\ \mathrm{m^2}$, 원판 두 장: $2\pi(0.10)^2 = 0.0628\ \mathrm{m^2}$. 넓이가 가장 작은 **굵은 허리의 현수면**이 생긴다.

**의미** 가는 허리의 해는 오일러–라그랑주 방정식을 만족하지만 넓이가 극소가 아니라 안장점이어서 조금만 흔들려도 무너진다(정류 ≠ 최소). 고리를 더 떼어 $h/R > 1/1.509 = 0.663$이 되면 해가 아예 없어져 막이 터지고 원판 두 장으로 갈라진다(문제 12).

<!-- 그림 요청: 두 고리 사이의 비누막. 왼쪽: 같은 축(z, 가로) 위의 반지름 R = 10 cm 고리 두 개(z = ±5 cm)와 그 사이의 현수면 r = c cosh(z/c)를 c = 8.48 cm(실선, "안정: 넓이 0.0599 m²")와 c = 2.35 cm(점선, "불안정: 0.0685 m²")로 축을 포함한 단면 곡선으로 그린다. 오른쪽: 가로축 u = h/c(0.3~3), 세로축 cosh u / u(0~5) 그래프. 최솟값 점 (1.200, 1.509) 표시, 수평선 R/h = 2.0과의 두 교점(u = 0.590, u = 2.127) 표시, 이름표 "해가 없는 영역 R/h < 1.509". -->

#### 페르마 원리 — 휘어지는 빛

굴절률이 높이 $y$에만 의존하는 매질(층층이 쌓인 대기, 온도가 다른 물층)에서 빛이 지나는 경로는 광학 거리 $\int n(y)\,ds$를 정류로 만든다. $F = n(y)\sqrt{1 + y'^2}$에 $x$가 없으므로

$$
\frac{n(y)}{\sqrt{1 + y'^2}} = \text{일정}
$$

광선과 연직선(층에 수직인 방향) 사이의 각을 $\theta$라 하면 $1/\sqrt{1 + y'^2} = \sin\theta$이므로 $n(y)\sin\theta = \text{일정}$, 곧 **연속으로 이어진 스넬 법칙**이다. 일반물리학 「빛과 광학」에서는 경계 하나에서 미분 한 번으로 얻었던 결과가, 층이 연속으로 변할 때도 그대로 성립한다. 뜨거운 도로 위의 신기루는 아래로 갈수록 $n$이 작아져 $\sin\theta$가 커지다가 1에 닿는 높이에서 빛이 되돌아 올라오는 현상이다.

#### 여러 독립 변수 — 장의 변분

함수가 $u(x, y)$처럼 여러 변수에 의존하면 범함수는 넓이 적분이 되고, 같은 유도(부분 적분을 $x$, $y$ 각각에 한 번씩)로

$$
\frac{\partial F}{\partial u} - \frac{\partial}{\partial x}\frac{\partial F}{\partial u_x} - \frac{\partial}{\partial y}\frac{\partial F}{\partial u_y} = 0
$$

을 얻는다. 예를 들어 $F = \tfrac12\lvert\nabla u\rvert^2$이면 $u_{xx} + u_{yy} = 0$, 곧 수학 도구 8의 **라플라스 방정식**이다. 전하가 없는 영역에서 경계의 전위가 정해져 있으면, 정전기장은 장의 에너지 $\tfrac{\varepsilon_0}{2}\int\lvert\nabla V\rvert^2d\tau$($V$는 전위, $d\tau$는 부피 요소)를 최소로 하는 전위 분포이고, 기울기가 작은 비누막의 높이도 라플라스 방정식을 따른다. 장의 라그랑지안에서 맥스웰 방정식을 얻는 길이 여기서 출발한다.

#### ✔ 바로 확인

1. $F(y, y')$에 $x$가 드러나지 않을 때 보존되는 양을 쓰시오.
2. (O/X) 최속 강하선 위에서는 출발 높이와 상관없이 맨 아래까지 걸리는 시간이 같다.
3. 사이클로이드의 매개변수 $a$가 4배가 되면 맨 아래까지 걸리는 시간은 몇 배가 되는가?
4. 굴절률이 높이에만 의존하는 매질에서 광선을 따라 일정한 양은?

<details>
<summary>정답</summary>

1. $F - y'\,\partial F/\partial y'$ (벨트라미 항등식)
2. O — 등시 곡선의 성질. 맨 아래까지 $\pi\sqrt{a/g}$.
3. 2배 — $T \propto \sqrt{a}$.
4. $n(y)\sin\theta$ ($\theta$는 층에 수직인 방향과 광선 사이의 각)

</details>

### ③ 구속 조건이 있는 변분 — 등주 문제와 현수선

#### 적분 구속 조건과 라그랑주 승수

길이가 정해진 끈으로 가장 넓은 땅을 둘러싸려면? 길이가 정해진 사슬은 어떤 모양으로 늘어지는가? 이런 문제에서는 범함수 $J[y] = \int F\,dx$를 극값으로 만들되, 다른 범함수 $K[y] = \int G\,dx$가 정해진 값 $\ell$을 가져야 한다. 디딤돌 2의 생각을 그대로 옮기면, 구속 조건을 지키는 방향으로만 흔들 때 $\delta J = 0$이라는 조건은 다음과 같다.

> [!IMPORTANT]
> **구속 조건이 있는 변분**: $K[y] = \int G\,dx = \ell$ 아래에서 $J[y] = \int F\,dx$의 극값 곡선은, 상수 $\lambda$를 하나 두어 만든 $H = F - \lambda G$에 대한 오일러–라그랑주 방정식을 만족한다.
> $$
> \frac{\partial H}{\partial y} - \frac{d}{dx}\frac{\partial H}{\partial y'} = 0, \qquad H = F - \lambda G
> $$
> 해에 들어 있는 적분 상수 둘과 $\lambda$ 하나, 모두 셋을 두 끝점 조건과 구속 조건 $K = \ell$이 정한다.

**왜 그런가(뼈대)** 구속 조건을 지키며 흔들려면 함수 하나로는 부족하다. $\eta_1$으로 흔들어 $K$가 바뀌면 $\eta_2$로 되돌려야 하므로 이웃 곡선을 $y + \epsilon_1\eta_1 + \epsilon_2\eta_2$로 잡는다. 그러면 $J(\epsilon_1, \epsilon_2)$를 $K(\epsilon_1, \epsilon_2) = \ell$ 아래에서 극값으로 만드는 **보통의** 라그랑주 승수 문제가 되고, $\partial(J - \lambda K)/\partial\epsilon_1 = 0$에서 ①의 계산을 거치면 $\eta_1$이 임의이므로 위 식이 나온다. 승수의 뜻도 수학 도구 1과 같다. $\lambda = dJ^*/d\ell$, 곧 구속값을 조금 늘릴 때 최적값이 늘어나는 비율이다.

#### 등주 문제 — 둘레가 정해지면 원

둘레가 정해진 닫힌 곡선 가운데 넓이가 가장 큰 것이 원이라는 사실은 고대부터 알려져 있었다(**등주 문제**, isoperimetric problem). 곡선의 한 조각을 $y(x)$로 쓰면 넓이 $\int y\,dx$를 길이 $\int\sqrt{1 + y'^2}\,dx = \ell$ 아래에서 최대로 해야 한다. $H = y - \lambda\sqrt{1 + y'^2}$에는 $x$가 없으므로 벨트라미 항등식에서

$$
H - y'\frac{\partial H}{\partial y'} = y - \frac{\lambda}{\sqrt{1 + y'^2}} = C
$$

이를 정리하면 $(y - C)^2(1 + y'^2) = \lambda^2$이고, 적분하면

$$
(x - x_0)^2 + (y - C)^2 = \lambda^2
$$

곧 **반지름이 $\lambda$인 원**이다. 승수가 원의 반지름이라는 결과는 $\lambda = dA^*/d\ell$로 확인된다. 반지름 $\rho$인 원은 $A = \ell^2/4\pi$이므로 $dA/d\ell = \ell/2\pi = \rho$이다. 둘레를 $d\ell$만큼 늘리면 넓이가 $\rho\,d\ell$만큼 는다는, 그림으로도 당연한 사실이다.

#### 현수선 — 매달린 사슬

길이 $\ell$, 단위 길이당 질량 $\mu$인 균일한 사슬의 두 끝을 매달면 사슬은 중력 퍼텐셜 에너지가 가장 작은 모양이 된다. $y$축을 위로 잡으면

$$
\begin{gathered}U[y] = \mu g\int y\sqrt{1 + y'^2}\,dx \\ \text{구속:}\ \int\sqrt{1 + y'^2}\,dx = \ell\end{gathered}
$$

$H = (y - \lambda)\sqrt{1 + y'^2}$로 놓으면($\mu g$는 승수에 흡수한다) 비누막과 꼴이 같다. 벨트라미 항등식에서 $(y - \lambda)/\sqrt{1 + y'^2} = c$이고

$$
\boxed{\;y = \lambda + c\cosh\frac{x - x_0}{c}\;}
$$

이 곡선이 **현수선(catenary)** 이다. 상수 $c$에는 물리적 뜻이 있다. 사슬 조각의 힘 평형에서 장력의 수평 성분 $T_0$은 어디서나 같고, $c = T_0/(\mu g)$이다. 갈릴레이는 매달린 사슬이 포물선이라고 생각했지만, 포물선은 처짐이 작을 때의 근사일 뿐이다($\cosh u \approx 1 + u^2/2$). 하중이 사슬 길이가 아니라 **수평 거리**에 고르게 걸리는 현수교의 주 케이블은 실제로 포물선이 된다.

<!-- 그림 요청: 현수선과 포물선 비교. 가로축 x(−5~5 m), 세로축 y(m). 같은 높이의 두 기둥(x = ±5 m, 꼭대기 y = 0)에 길이 12 m 사슬을 매단 현수선 y = c[cosh(x/c) − cosh(5/c)], c = 4.695 m(실선, 최저점 y = −2.92 m)과, 같은 두 끝을 지나고 길이가 12 m인 포물선 y = 2.963[(x/5)² − 1](점선, 최저점 −2.96 m)을 겹쳐 그린다. 최저점과 기둥 끝에서 장력 벡터를 화살표로: 최저점 T₀ = 92 N(수평), 기둥 끝 T = 149 N(접선 방향, 수평과 52°). 이름표 "현수선 y = λ + c cosh(x/c)", "포물선 근사". -->

#### 예제 4 — 늘어진 사슬의 처짐과 장력

수평 거리 $10\ \mathrm{m}$ 떨어진 같은 높이의 두 기둥에 길이 $12\ \mathrm{m}$, 단위 길이당 질량 $2.0\ \mathrm{kg/m}$인 사슬을 매달았다. (1) 상수 $c$와 처짐(최저점의 깊이)을 구하시오. (2) 최저점과 기둥에서의 장력을 구하시오($g = 9.80\ \mathrm{m/s^2}$).

**풀이**
(1) 대칭이므로 최저점을 $x = 0$에 둔다. 길이 $\int_{-5}^{5}\cosh(x/c)\,dx = 2c\sinh(5/c) = 12$를 수치로 풀면 $c = 4.695\ \mathrm{m}$. 처짐 $= c[\cosh(5/c) - 1] = 4.695\times(1.623 - 1) = 2.92\ \mathrm{m}$.
(2) 최저점 장력(수평) $T_0 = \mu gc = 2.0\times9.80\times4.695 = 92.0\ \mathrm{N}$. 기둥에서 장력의 연직 성분 $T_0\sinh(5/c) = 117.6\ \mathrm{N}$은 사슬 절반의 무게 $2.0\times9.80\times6 = 117.6\ \mathrm{N}$과 정확히 같다. 전체 장력 $T = T_0\cosh(5/c) = 149\ \mathrm{N}$, 수평과 이루는 각 $\arctan[\sinh(5/c)] = 52^\circ$.

**의미** 연직 성분이 반쪽 무게와 같다는 것은 힘의 평형으로 바로 예상되는 결과로, 변분의 답을 검산해 준다. 길이가 같은 포물선을 그리면 처짐이 2.96 m, 기둥에서의 기울기가 $50^\circ$로 현수선과 조금 다르다. 처짐이 작다고 보고 만든 길이 공식 $\ell \approx D + 8s^2/3D$로 처짐을 어림하면 2.74 m로 6 % 작게 나온다. 처짐이 경간의 30 %나 되면 '처짐이 작다'는 근사가 맞지 않는다.

#### ✔ 바로 확인

1. 구속 조건 $\int G\,dx = \ell$ 아래 $\int F\,dx$의 극값 곡선은 어떤 함수에 대한 오일러–라그랑주 방정식을 만족하는가?
2. 등주 문제에서 라그랑주 승수 $\lambda$는 기하학적으로 무엇인가?
3. (O/X) 균일한 사슬이 자기 무게로 늘어진 모양은 정확히 포물선이다.
4. 현수선 $y = c\cosh(x/c)$에서 $c$를 장력과 무게로 나타내시오.

<details>
<summary>정답</summary>

1. $H = F - \lambda G$
2. 원의 반지름 — $\lambda = dA^*/d\ell$.
3. X — 현수선($\cosh$)이다. 포물선은 처짐이 작을 때의 근사이거나, 하중이 수평으로 고르게 분포할 때의 모양이다.
4. $c = T_0/(\mu g)$ — 수평 장력 ÷ 단위 길이당 무게.

</details>

### ④ 좌표 변환과 직교 변환 — 회전 행렬

#### 같은 화살표, 다른 성분

이제 둘째 주제로 넘어간다. 벡터 $\mathbf{A}$를 직교 좌표의 단위 벡터 $\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3$로 쓰면 $\mathbf{A} = A_1\hat{\mathbf{e}}_1 + A_2\hat{\mathbf{e}}_2 + A_3\hat{\mathbf{e}}_3$이다(이 단원에서는 $x, y, z$를 $1, 2, 3$으로도 쓴다). 좌표축을 돌려 새 단위 벡터 $\hat{\mathbf{e}}'_i$를 잡아도 화살표 $\mathbf{A}$는 그대로이고, 새 성분은 새 축으로의 투영이다.

$$
A'_i = \hat{\mathbf{e}}'_i\cdot\mathbf{A} = \sum_{j}\big(\hat{\mathbf{e}}'_i\cdot\hat{\mathbf{e}}_j\big)A_j \equiv \sum_j R_{ij}A_j
$$

행렬 원소 $R_{ij} = \hat{\mathbf{e}}'_i\cdot\hat{\mathbf{e}}_j$는 새 $i$축과 옛 $j$축 사이 각의 코사인(**방향 코사인**)이다. $R$의 $i$행은 새 단위 벡터 $\hat{\mathbf{e}}'_i$의 옛 성분이다. $z$축 둘레로 축을 각 $\theta$만큼 돌리면($x$에서 $y$ 쪽으로)

$$
R_z(\theta) = \begin{pmatrix}\cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix}
$$

이다. 준비 운동 Q3은 $\theta = 90^\circ$인 경우였다.

<!-- 그림 요청: 좌표축의 회전(수동 변환). 같은 원점에서 검은 축 x, y와 θ = 30°만큼 반시계 방향으로 돌린 파란 축 x′, y′를 그린다. 고정된 빨간 화살표 A = (3, 4)(길이 5)를 그리고, 검은 축으로의 투영(3, 4)과 파란 축으로의 투영(4.60, 1.96)을 각각 점선 수선으로 표시한다. 각 θ를 x축과 x′축 사이에 호로 표시. 이름표 "화살표는 그대로, 성분만 바뀐다", "A′₁ = A₁cos θ + A₂sin θ". -->

#### 직교 조건 — 길이를 지키는 변환

새 축들도 서로 수직인 단위 벡터이므로 $\hat{\mathbf{e}}'_i\cdot\hat{\mathbf{e}}'_k = \delta_{ik}$이다. 이를 옛 성분으로 쓰면 $\sum_jR_{ij}R_{kj} = \delta_{ik}$, 곧

$$
RR^\mathrm{T} = R^\mathrm{T}R = I, \qquad R^{-1} = R^\mathrm{T}
$$

이다(수학 도구 5의 직교 행렬). 그래서 $\sum_iA'_iA'_i = \sum_iA_iA_i$, 길이가 보존된다. 행렬식은 $\det R = \pm1$이고, $+1$이면 **고유 회전**, $-1$이면 거울 반사가 섞인 변환(반전 $R = -I$ 등)이다. 3차원 회전은 회전축 방향(2개)과 각(1개), 모두 세 개의 매개변수로 정해진다. 직교 조건 $RR^\mathrm{T} = I$가 행렬 원소 9개에 6개의 조건을 걸기 때문이다.

| 변환 | 행렬 | $\det$ |
|---|---|---|
| $z$축 둘레 회전 | $R_z(\theta)$ | $+1$ |
| $x$축 둘레 회전 | $\begin{pmatrix}1 & 0 & 0 \\ 0 & \cos\theta & \sin\theta \\ 0 & -\sin\theta & \cos\theta\end{pmatrix}$ | $+1$ |
| $xy$ 평면 거울 반사 | $\mathrm{diag}(1, 1, -1)$ | $-1$ |
| 반전(공간 뒤집기) | $\mathrm{diag}(-1, -1, -1)$ | $-1$ |

> [!WARNING]
> **능동 변환과 수동 변환** — 이 단원의 $R$은 **축을 돌리는**(수동, passive) 변환이다. 축을 $+\theta$ 돌리는 것은 축을 고정하고 벡터를 $-\theta$ 돌리는 것(능동, active)과 성분이 같다. 그래서 벡터를 $+\theta$ 돌리는 행렬은 $R^\mathrm{T}$이다. 수학 도구 5 '행렬과 선형 변환'의 회전 행렬은 능동 변환으로 썼으므로 사인의 부호가 반대이다. 두 관례가 섞이면 회전 방향이 뒤집히니, 문제마다 어느 쪽인지 먼저 밝힌다.

#### 아주 작은 회전 — 벡터곱이 나오는 곳

능동 회전을 아주 작은 각 $\delta\phi$로 하면 $\cos\delta\phi \approx 1$, $\sin\delta\phi \approx \delta\phi$이다. $z$축 둘레로 위치 벡터 $\mathbf{r}$을 돌리면 $\delta\mathbf{r} = \delta\phi(-y, x, 0)$인데, 이것은 $\delta\boldsymbol{\phi} = \delta\phi\,\hat{\mathbf{z}}$와의 벡터곱 $\delta\boldsymbol{\phi}\times\mathbf{r}$과 같다. 일반적으로

$$
\delta\mathbf{r} = \delta\boldsymbol{\phi}\times\mathbf{r} \qquad\Longrightarrow\qquad \mathbf{v} = \frac{d\mathbf{r}}{dt} = \boldsymbol{\omega}\times\mathbf{r}
$$

이다. 큰 회전은 순서를 바꾸면 결과가 다르지만(수학 도구 5 예제 3), 아주 작은 회전은 1차 근사에서 순서와 무관하게 **벡터처럼 더해진다**. 그래서 유한한 회전각은 벡터가 아니지만 각속도 $\boldsymbol{\omega}$는 벡터이다.

#### 예제 5 — 빗면 좌표로 바꾸기

경사각 $25^\circ$인 빗면 위의 물체를 다룰 때 $x'$축을 빗면 위쪽 방향, $y'$축을 빗면에 수직인 위쪽 방향으로 잡는다. 이는 수평–연직 축 $(x, y)$를 $\theta = 25^\circ$ 돌린 것이다. (1) 중력 가속도 $\mathbf{g} = (0, -9.80)\ \mathrm{m/s^2}$의 새 성분을 구하시오. (2) 옛 좌표에서 $(3.0, 4.0)\ \mathrm{N}$인 힘의 성분을 $30^\circ$ 돌린 축에서 구하고, 크기가 보존됨을 확인하시오.

**풀이**
(1) $g'_1 = \cos25^\circ\cdot0 + \sin25^\circ\cdot(-9.80) = -4.14\ \mathrm{m/s^2}$, $g'_2 = -\sin25^\circ\cdot0 + \cos25^\circ\cdot(-9.80) = -8.88\ \mathrm{m/s^2}$. 빗면 아래쪽으로 $g\sin\theta$, 빗면 속으로 $g\cos\theta$라는 익숙한 결과이다.
(2) $F'_1 = 3.0\cos30^\circ + 4.0\sin30^\circ = 4.60\ \mathrm{N}$, $F'_2 = -3.0\sin30^\circ + 4.0\cos30^\circ = 1.96\ \mathrm{N}$. $\sqrt{4.60^2 + 1.96^2} = 5.00\ \mathrm{N}$로 크기가 같다.

**의미** 축을 문제에 맞게 고르면 식이 짧아진다. 일반물리학에서 빗면 문제마다 '중력을 분해'한 것이 바로 회전 행렬의 계산이었다. 물리 법칙 $\mathbf{F} = m\mathbf{a}$는 양변이 같은 규칙으로 바뀌므로 어느 축에서도 같은 꼴을 유지한다.

#### ✔ 바로 확인

1. 회전 행렬의 원소 $R_{ij}$는 기하학적으로 무엇인가?
2. (O/X) 직교 행렬의 역행렬은 전치 행렬이다.
3. 반전 $\mathbf{r} \to -\mathbf{r}$을 나타내는 행렬의 행렬식은?
4. $z$축 둘레로 $\boldsymbol{\omega} = (0, 0, 3)\ \mathrm{rad/s}$로 도는 강체에서 $\mathbf{r} = (0, 2, 0)\ \mathrm{m}$인 점의 속도는?

<details>
<summary>정답</summary>

1. 새 $i$축과 옛 $j$축 사이 각의 코사인(방향 코사인) $\hat{\mathbf{e}}'_i\cdot\hat{\mathbf{e}}_j$
2. O — $R^\mathrm{T}R = I$.
3. $-1$
4. $\boldsymbol{\omega}\times\mathbf{r} = (0\cdot0 - 3\cdot2,\ 3\cdot0 - 0\cdot0,\ 0) = (-6, 0, 0)\ \mathrm{m/s}$

</details>

### ⑤ 지표 표기와 합 규약 — 크로네커 델타와 레비-치비타 기호

#### 합 기호를 지우는 약속

④의 $A'_i = \sum_jR_{ij}A_j$처럼 성분 계산에는 합 기호가 끝없이 나온다. 아인슈타인(Einstein)은 다음 약속으로 이를 지웠다.

> [!IMPORTANT]
> **합 규약(summation convention)**: 한 항 안에서 **두 번 나오는 지표**는 1부터 3까지 더한 것으로 본다. 두 번 나와 더해지는 지표를 **가짜 지표**(이름을 바꿔도 된다), 한 번 나오는 지표를 **자유 지표**(등식 양변에 똑같이 있어야 한다)라 한다. 한 항에 같은 지표가 **세 번 이상** 나오면 잘못 쓴 식이다.

| 지표 표기 | 뜻 |
|---|---|
| $A_iB_i$ | $\mathbf{A}\cdot\mathbf{B} = A_1B_1 + A_2B_2 + A_3B_3$ |
| $A'_i = R_{ij}A_j$ | 성분 변환(자유 지표 $i$, 가짜 지표 $j$) |
| $(AB)_{ik} = A_{ij}B_{jk}$ | 행렬 곱 |
| $T_{ii}$ | 대각합 $\mathrm{tr}\,T$ |
| $\partial_i \equiv \partial/\partial x_i$ | $\nabla$의 $i$ 성분, $\partial_i\phi = (\nabla\phi)_i$, $\partial_iA_i = \nabla\cdot\mathbf{A}$ |

#### 크로네커 델타 — 지표를 바꿔 치기

$\delta_{ij}$는 $i = j$이면 1, 아니면 0이다(단위 행렬의 원소). 합 규약 아래에서 $\delta_{ij}A_j = A_i$, 곧 $\delta$는 **가짜 지표를 다른 이름으로 바꿔 치는** 역할을 한다. 자주 쓰는 결과는 $\delta_{ii} = 3$, $\partial_jx_i = \delta_{ij}$, 직교 조건 $R_{ij}R_{kj} = \delta_{ik}$이다.

#### 레비-치비타 기호 — 벡터곱과 행렬식

**레비-치비타 기호(Levi-Civita symbol)** $\varepsilon_{ijk}$는 다음과 같이 정한다.

$$
\varepsilon_{ijk} = \begin{cases} +1 & (ijk) = (123), (231), (312) \ \text{(순환)} \\ -1 & (ijk) = (132), (213), (321) \ \text{(거꾸로)} \\ 0 & \text{지표 두 개 이상이 같을 때} \end{cases}
$$

두 지표를 맞바꾸면 부호가 바뀐다(**완전 반대칭**). 27개 원소 가운데 0이 아닌 것은 6개뿐이다. 이 기호 하나로

$$
\begin{aligned}(\mathbf{A}\times\mathbf{B})_i &= \varepsilon_{ijk}A_jB_k \\
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) &= \varepsilon_{ijk}A_iB_jC_k \\
(\nabla\times\mathbf{A})_i &= \varepsilon_{ijk}\partial_jA_k\end{aligned}
$$

를 쓸 수 있고, $3\times3$ 행렬의 행렬식은 $\det M = \varepsilon_{ijk}M_{1i}M_{2j}M_{3k}$이다. 예를 들어 $i = 1$이면 0이 아닌 항은 $\varepsilon_{123}A_2B_3 + \varepsilon_{132}A_3B_2 = A_2B_3 - A_3B_2$로 디딤돌 4의 $x$ 성분과 같다.

<!-- 그림 요청: 레비-치비타 기호의 기억 도식. 원 둘레에 숫자 1, 2, 3을 시계 반대 방향으로 120° 간격으로 배치. 바깥쪽에 시계 반대 방향 화살표 원호(1→2→3→1)와 이름표 "순환: ε = +1 (123, 231, 312)", 안쪽에 시계 방향 화살표 원호와 "거꾸로: ε = −1 (132, 213, 321)". 아래에 작은 글씨로 "같은 숫자가 겹치면 ε = 0". -->

#### 가장 쓸모 있는 항등식 — $\varepsilon\varepsilon$ 축약

벡터 항등식 증명의 거의 전부가 다음 한 식으로 해결된다.

$$
\boxed{\;\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}\;}
$$

**왜 그런가** 왼쪽은 $i$에 대해 더한 것이다. $j = k$이거나 $m = n$이면 양변이 모두 0이다. $j \ne k$이면 $i$는 남은 하나의 값으로 정해지고, 0이 아니려면 $\{m, n\}$이 $\{j, k\}$와 같은 쌍이어야 한다. $(m, n) = (j, k)$이면 같은 순열의 부호를 두 번 곱하므로 $+1$, $(m, n) = (k, j)$이면 $-1$이다. 오른쪽도 정확히 그렇다. 한 번 더 축약하면 $\varepsilon_{ijk}\varepsilon_{ijn} = 2\delta_{kn}$, $\varepsilon_{ijk}\varepsilon_{ijk} = 6$이다.

**증명 1 — 삼중 벡터곱(BAC–CAB 규칙)**

$$
\begin{aligned}
[\mathbf{A}\times(\mathbf{B}\times\mathbf{C})]_i &= \varepsilon_{ijk}A_j\,\varepsilon_{kmn}B_mC_n \\ &= \varepsilon_{kij}\varepsilon_{kmn}A_jB_mC_n \\
&= (\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm})A_jB_mC_n \\
&= B_i(A_jC_j) - C_i(A_jB_j)
\end{aligned}
$$

곧 $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$이다. 첫 줄에서 $\varepsilon_{ijk} = \varepsilon_{kij}$(순환 이동은 부호를 바꾸지 않는다)를 썼다.

**증명 2 — 회전의 발산은 0**: $\nabla\cdot(\nabla\times\mathbf{A}) = \partial_i\varepsilon_{ijk}\partial_jA_k = \varepsilon_{ijk}\partial_i\partial_jA_k$이다. $\partial_i\partial_j$는 $i$, $j$에 대칭(교차 미분의 같음, 수학 도구 1)이고 $\varepsilon_{ijk}$는 반대칭이므로 합이 0이다. **대칭인 것과 반대칭인 것을 같은 두 지표로 축약하면 언제나 0**이다. $\nabla\times(\nabla\phi) = 0$도 같은 이유이다.

**증명 3 — 회전의 회전**: $[\nabla\times(\nabla\times\mathbf{A})]_i = \varepsilon_{kij}\varepsilon_{kmn}\partial_j\partial_mA_n = \partial_i(\partial_nA_n) - \partial_j\partial_jA_i$, 곧

$$
\nabla\times(\nabla\times\mathbf{A}) = \nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}
$$

이다. 진공의 맥스웰 방정식에서 전자기파의 파동 방정식을 얻을 때 쓰는 식이다(전자기학 「전자기파」).

| 자주 쓰는 항등식 | 지표 표기 증명의 핵심 |
|---|---|
| $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A})$ | $\varepsilon_{ijk}$의 순환 대칭 |
| $(\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C})$ | $\varepsilon\varepsilon$ 축약 |
| $\nabla\times(\phi\mathbf{A}) = \phi\nabla\times\mathbf{A} + \nabla\phi\times\mathbf{A}$ | 곱의 미분 |
| $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$ | 곱의 미분 + 순환 대칭(문제 14) |
| $\nabla\times(\mathbf{A}\times\mathbf{B}) = \mathbf{A}(\nabla\cdot\mathbf{B}) - \mathbf{B}(\nabla\cdot\mathbf{A}) + (\mathbf{B}\cdot\nabla)\mathbf{A} - (\mathbf{A}\cdot\nabla)\mathbf{B}$ | $\varepsilon\varepsilon$ 축약 + 곱의 미분 |

#### 예제 6 — 강체 회전의 속도장

일정한 각속도 $\boldsymbol{\omega}$로 도는 강체(또는 통째로 도는 물)의 속도장 $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$에 대하여 (1) $\nabla\cdot\mathbf{v} = 0$, (2) $\nabla\times\mathbf{v} = 2\boldsymbol{\omega}$임을 지표 표기로 보이시오. (3) $\omega = 7.3\times10^{-5}\ \mathrm{rad/s}$(지구 자전)일 때 $\lvert\nabla\times\mathbf{v}\rvert$를 구하시오.

**풀이** $v_k = \varepsilon_{kmn}\omega_mx_n$이고 $\omega_m$은 상수, $\partial_jx_n = \delta_{jn}$이다.
(1) $\partial_kv_k = \varepsilon_{kmn}\omega_m\delta_{kn} = \varepsilon_{kmk}\omega_m = 0$ (같은 지표가 겹친다).
(2) $(\nabla\times\mathbf{v})_i = \varepsilon_{ijk}\partial_jv_k = \varepsilon_{ijk}\varepsilon_{kmn}\omega_m\delta_{jn} = \varepsilon_{kij}\varepsilon_{kmj}\omega_m = 2\delta_{im}\omega_m = 2\omega_i$
(3) $2\omega = 1.46\times10^{-4}\ \mathrm{s^{-1}}$

**의미** 회전(curl)이라는 이름 그대로, 통째로 도는 흐름의 회전은 각속도의 **두 배**이다. 거꾸로 말하면 유체의 국소 회전 속도는 $\tfrac12\nabla\times\mathbf{v}$이다(⑥의 예제 7). 지구와 함께 도는 대기는 정지해 보여도 관성 기준틀에서는 소용돌이도 $2\boldsymbol{\omega}$를 지니며, 이것이 대기·해양의 큰 흐름에서 코리올리 효과의 바탕이 된다.

#### ✔ 바로 확인

1. $\delta_{ij}\delta_{jk}\delta_{ki}$의 값은?
2. (O/X) $A_iB_iC_i$는 올바른 지표 표기이다.
3. $\varepsilon_{ijk}\varepsilon_{ijk}$의 값은?
4. 대칭 텐서 $S_{ij}$와 반대칭 기호 $\varepsilon_{ijk}$의 축약 $\varepsilon_{ijk}S_{ij}$는?

<details>
<summary>정답</summary>

1. 3 — $\delta_{ij}\delta_{jk} = \delta_{ik}$, 다시 $\delta_{ik}\delta_{ki} = \delta_{ii} = 3$.
2. X — 같은 지표가 세 번 나온다. 뜻하는 바가 $\sum_iA_iB_iC_i$라면 합 기호를 따로 써야 한다.
3. 6
4. 0 — 대칭과 반대칭의 축약.

</details>

### ⑥ 스칼라·벡터·2계 텐서 — 변환 성질로 정의하기

#### 변환 규칙이 정체를 정한다

물리량을 "좌표축을 돌릴 때 성분이 어떻게 바뀌는가"로 분류한다. $R$을 회전 행렬이라 하면

| 종류 | 성분 수 | 변환 규칙 | 예 |
|---|---|---|---|
| **스칼라**(0계 텐서) | 1 | $\phi' = \phi$ | 질량, 온도, 에너지, $\mathbf{A}\cdot\mathbf{B}$ |
| **벡터**(1계 텐서) | 3 | $A'_i = R_{ij}A_j$ | 위치, 속도, 힘, 전기장 |
| **2계 텐서** | 9 | $T'_{ij} = R_{ik}R_{jl}T_{kl}$ | 관성 텐서, 변형력, 전도도, 편극률 |
| $n$계 텐서 | $3^n$ | 지표마다 $R$ 하나씩 | 탄성 계수 $C_{ijkl}$(4계) |

2계 텐서의 규칙을 행렬로 쓰면 $\mathsf{T}' = R\,\mathsf{T}R^\mathrm{T}$이며, 수학 도구 5의 닮음 변환 $Q^\mathrm{T}AQ$와 같은 것이다($R = Q^\mathrm{T}$). 같은 대상을 다른 기저에서 본 것이므로, 대각합 $T_{ii}$, 행렬식, 고유값은 어느 축에서나 같은 **불변량**이다.

**텐서가 필요한 까닭** 두 벡터 사이의 선형 관계 $b_i = T_{ij}a_j$가 모든 좌표계에서 같은 꼴로 성립해야 한다고 하자. 새 축에서 $b'_i = R_{ij}b_j = R_{ij}T_{jl}a_l$이고, $a_l = R_{kl}a'_k$($R^{-1} = R^\mathrm{T}$)를 넣으면 $b'_i = (R_{ij}R_{kl}T_{jl})\,a'_k$이다. 괄호 안이 정확히 2계 텐서의 변환 규칙이다. 곧 **벡터를 벡터로 보내는 선형 관계의 계수는 저절로 2계 텐서가 된다**(몫 규칙). 반대로 두 벡터의 성분을 곱한 $a_ib_j$(**텐서곱**)도 2계 텐서이고, 지표 두 개를 같게 놓고 더하면(**축약**) 계수가 2 줄어든다. $a_ib_i$가 스칼라인 까닭이다.

> [!WARNING]
> **숫자를 행렬 모양으로 늘어놓았다고 텐서는 아니다.** 예를 들어 한 학급 학생 세 명의 키·몸무게·나이를 $3\times3$ 표로 만들어도 좌표축과 아무 관계가 없으므로 텐서가 아니다. 텐서인지는 **축을 돌릴 때 위의 규칙대로 바뀌는가**로만 판정한다.

#### 대칭·반대칭 분해와 축벡터

어떤 2계 텐서든 대칭 부분과 반대칭 부분으로 나뉜다.

$$
T_{ij} = \underbrace{\tfrac12(T_{ij} + T_{ji})}_{S_{ij}\ (6\text{개})} + \underbrace{\tfrac12(T_{ij} - T_{ji})}_{A_{ij}\ (3\text{개})}
$$

이 분해는 회전해도 섞이지 않는다(대칭인 것은 돌려도 대칭이다). 3차원의 반대칭 텐서는 독립 성분이 3개뿐이어서 벡터 하나와 짝을 이룬다. $A_{ij} = -\varepsilon_{ijk}w_k$로 놓으면

$$
A_{ij}a_j = -\varepsilon_{ijk}w_ka_j = (\mathbf{w}\times\mathbf{a})_i
$$

곧 반대칭 텐서가 벡터에 작용하는 것은 어떤 벡터 $\mathbf{w}$와의 벡터곱이다. 각속도, 각운동량, 자기장처럼 벡터곱으로 정의되는 양은 사실 반대칭 텐서의 다른 모습이다.

**거울에 비추면 드러나는 차이** 반전 $R = -I$에서 위치 $\mathbf{r}$과 운동량 $\mathbf{p}$는 부호가 바뀌지만, $\mathbf{L} = \mathbf{r}\times\mathbf{p}$는 $(-\mathbf{r})\times(-\mathbf{p}) = \mathbf{L}$로 바뀌지 않는다. 이런 양을 **축벡터(axial vector)** 또는 유사 벡터라 하고, 보통 벡터를 **극성 벡터(polar vector)** 라 한다. 축벡터는 $\det R = -1$인 변환에서 $a'_i = (\det R)R_{ij}a_j$로 부호가 하나 더 붙는다. $\varepsilon_{ijk}$가 거울 변환에서 부호를 바꾸는 양(유사 텐서)이기 때문이다. 각속도·토크·자기장이 축벡터이고, 축벡터와 극성 벡터의 스칼라곱(예: $\mathbf{E}\cdot\mathbf{B}$)은 거울 변환에서 부호가 바뀌는 **유사 스칼라**이다.

<!-- 그림 요청: 극성 벡터와 축벡터의 거울 변환. 가운데에 연직 거울면(xz 평면, 반투명 회색 판). 왼쪽: 원점에서 오른쪽 위로 향하는 위치 벡터 r(파랑)과 그 끝에서 거울과 평행하지 않은 방향의 운동량 p(초록), 그리고 r × p 방향의 L(빨강, 오른손 규칙으로 위쪽). 오른쪽(거울상): r과 p는 거울에 비친 그대로 그리고(거울에 수직인 y 성분만 뒤집힘), 거울상의 r′ × p′로 계산한 L′(빨강)을 그린다. 강조 문구 "L을 그냥 거울에 비춘 화살표(점선)와 r′ × p′로 계산한 L′(실선)는 방향이 반대 — 축벡터". 회전하는 팽이 하나를 L 옆에 작게 그려 거울상에서 도는 방향이 뒤집히는 것도 보여 준다. -->

**등방 텐서** 어떤 회전에도 성분이 변하지 않는 텐서는 2계에서는 $\delta_{ij}$의 상수배뿐이다(3계에서는 $\varepsilon_{ijk}$). 그래서 방향성이 없는(등방) 물질의 전도도는 $\sigma_{ij} = \sigma\delta_{ij}$, 정지한 유체의 변형력은 $\sigma_{ij} = -p\,\delta_{ij}$로 수 하나에 묶인다. 방향마다 성질이 다른 결정이나 흐르는 유체에서만 텐서의 나머지 성분이 살아난다.

#### 예제 7 — 전단 흐름 = 늘림 + 회전

강물이나 두 판 사이 점성 유체에서 흔한 **전단 흐름** $\mathbf{v} = (\gamma y, 0, 0)$ ($\gamma$는 상수)을 생각하자. 속도 기울기 텐서 $G_{ij} = \partial_jv_i$에 대하여 (1) $G$를 대칭 부분 $S$(변형 속도)와 반대칭 부분 $A$로 나누고, $A$에 대응하는 벡터 $\mathbf{w}$를 구하시오. (2) 축을 $45^\circ$ 돌린 좌표에서 $S$의 성분을 구하고 그 뜻을 해석하시오.

**풀이**
(1) 0이 아닌 성분은 $G_{12} = \partial v_1/\partial y = \gamma$ 하나이다.

$$
\begin{gathered}S = \begin{pmatrix}0 & \gamma/2 & 0 \\ \gamma/2 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix} \\ A = \begin{pmatrix}0 & \gamma/2 & 0 \\ -\gamma/2 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix}\end{gathered}
$$

$A_{12} = -\varepsilon_{123}w_3 = -w_3 = \gamma/2$에서 $\mathbf{w} = (0, 0, -\gamma/2)$. 이는 $\tfrac12\nabla\times\mathbf{v} = \tfrac12(0, 0, -\gamma)$와 같다. 예제 6처럼 반대칭 부분은 **국소 회전 속도**이다.
(2) $R = R_z(45^\circ)$로 $S' = RSR^\mathrm{T}$를 계산하면 ($c = s = 1/\sqrt2$)

$$
\begin{aligned}S'_{11} &= 2cs\,S_{12} = \frac{\gamma}{2} \\
S'_{22} &= -2cs\,S_{12} = -\frac{\gamma}{2} \\
S'_{12} &= (c^2 - s^2)S_{12} = 0\end{aligned}
$$

**의미** 전단 흐름 속의 작은 유체 덩어리는 $45^\circ$ 방향으로는 늘어나고 $135^\circ$ 방향으로는 줄어들면서(대칭 부분, 주축에서 대각), 동시에 각속도 $\gamma/2$로 시계 방향으로 돈다(반대칭 부분). 물속에 떨어뜨린 잉크 방울이 비스듬히 늘어나며 도는 모습이 바로 이 분해이다. 점성 응력은 대칭 부분 $S$에만 비례한다. 통째로 도는 것만으로는 유체에 마찰이 생기지 않기 때문이다.

<!-- 그림 요청: 전단 흐름의 분해. 세 패널을 '=' 와 '+' 로 잇는다. (가) 전단 흐름 v = (γy, 0): y = −1~1 범위의 수평 화살표들(위로 갈수록 오른쪽으로 길게, 아래는 왼쪽으로)과 처음 정사각형 유체 조각이 평행사변형으로 기울어진 모습. (나) 대칭 부분(순수 변형): 45° 방향으로 바깥을 향하고 135° 방향으로 안을 향하는 화살표 장(쌍곡선 흐름 v = (γ/2)(y, x))과 정사각형이 45° 방향으로 늘어난 마름모. (다) 반대칭 부분(회전): 시계 방향으로 도는 강체 회전 화살표 장 v = (γ/2)(y, −x)와 같은 크기로 돌기만 한 정사각형. 각 패널 아래 이름표 "∂v_i/∂x_j", "S: 늘림", "A: 회전, w = −(γ/2)ẑ". -->

#### ✔ 바로 확인

1. 2계 텐서의 변환 규칙을 행렬 꼴로 쓰시오.
2. (O/X) 두 벡터 사이의 선형 관계의 계수 $T_{ij}$는 2계 텐서이다.
3. 반전 $\mathbf{r} \to -\mathbf{r}$에서 부호가 바뀌지 않는 것을 모두 고르시오: 속도, 각운동량, 전기장, 자기장
4. 3차원 2계 텐서의 대칭 부분과 반대칭 부분의 독립 성분 수는?

<details>
<summary>정답</summary>

1. $\mathsf{T}' = R\,\mathsf{T}R^\mathrm{T}$
2. O — 몫 규칙.
3. 각운동량, 자기장 — 축벡터이다. 자기장은 $q\mathbf{v}\times\mathbf{B}$가 극성 벡터인 힘이 되도록 축벡터여야 한다.
4. 6개, 3개

</details>

### ⑦ 텐서의 예 Ⅰ — 관성 텐서와 주축

#### $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$의 유도

일반물리학에서는 고정된 축 둘레의 회전만 다루어 $L = I\omega$로 충분했다. 축이 고정되지 않은 강체에서는 질점 $m_\alpha$(위치 $\mathbf{r}_\alpha$, 속도 $\boldsymbol{\omega}\times\mathbf{r}_\alpha$)의 각운동량을 모두 더해야 한다. ⑤의 BAC–CAB 규칙을 쓰면

$$
\begin{aligned}\mathbf{L} &= \sum_\alpha m_\alpha\,\mathbf{r}_\alpha\times(\boldsymbol{\omega}\times\mathbf{r}_\alpha) \\
&= \sum_\alpha m_\alpha\big[r_\alpha^2\boldsymbol{\omega} - (\mathbf{r}_\alpha\cdot\boldsymbol{\omega})\,\mathbf{r}_\alpha\big]\end{aligned}
$$

이다. 성분으로 쓰고 $\omega_i = \delta_{ij}\omega_j$로 지표를 맞추면 $L_i = I_{ij}\omega_j$이고

$$
\boxed{\begin{aligned}I_{ij} &= \sum_\alpha m_\alpha\big(r_\alpha^2\,\delta_{ij} - x_{\alpha i}\,x_{\alpha j}\big) \\
\text{또는}\quad I_{ij} &= \int\rho\,(r^2\delta_{ij} - x_ix_j)\,dV\end{aligned}}
$$

이다. 이것이 **관성 텐서(inertia tensor)** 이다. 대각 성분 $I_{11} = \sum m(y^2 + z^2)$은 익숙한 '$x$축에 대한 관성 모멘트'이고, 비대각 성분은 $I_{12} = -\sum mxy$이고, 부호를 뗀 $\sum mxy$를 **관성곱(product of inertia)** 이라 한다(비대각 성분은 관성곱의 음수). 회전 운동 에너지도 같은 항등식으로

$$
\begin{aligned}K &= \tfrac12\sum_\alpha m_\alpha\lvert\boldsymbol{\omega}\times\mathbf{r}_\alpha\rvert^2 \\
&= \tfrac12\,\omega_iI_{ij}\omega_j = \tfrac12\,\boldsymbol{\omega}\cdot\mathbf{L}\end{aligned}
$$

이다(이 단원은 일반물리학처럼 운동 에너지를 $K$로 쓴다. 고전역학 과목에서는 $T$로 쓴다). $I_{ij}$는 몫 규칙(⑥)에 따라 2계 텐서이고, 정의에서 보듯 **대칭**이다.

#### 주축 — $\mathbf{L}$이 $\boldsymbol{\omega}$와 나란한 방향

대칭 텐서는 직교 변환으로 대각화되므로(수학 도구 5 '대칭 행렬과 에르미트 행렬'), 서로 수직인 세 방향 — **주축(principal axes)** — 에서

$$
\begin{aligned}\mathsf{I} &= \begin{pmatrix}I_1 & 0 & 0 \\ 0 & I_2 & 0 \\ 0 & 0 & I_3\end{pmatrix} \\
\mathbf{L} &= (I_1\omega_1,\ I_2\omega_2,\ I_3\omega_3) \\
K &= \tfrac12(I_1\omega_1^2 + I_2\omega_2^2 + I_3\omega_3^2)\end{aligned}
$$

가 된다. 고유값 $I_1, I_2, I_3$을 **주 관성 모멘트**라 한다. 고유벡터 방향으로 돌릴 때만 $\mathbf{L} \parallel \boldsymbol{\omega}$이고, 그 밖의 방향으로 돌리면 $\mathbf{L}$이 회전축에서 벗어나 축을 붙잡아 두는 토크가 필요하다. 바퀴의 '휠 밸런싱'이 회전축을 주축에 맞추는 작업이다. 물체에 대칭축이 있으면 그 축은 주축이다(대칭 조작 아래 $\mathsf{I}$가 변하지 않아야 하기 때문). 평행축 정리, 오일러 각과 오일러 방정식, 팽이의 세차는 고전역학 「강체의 운동」에서 다룬다.

#### 예제 8 — 꼭짓점을 축으로 도는 정육면체

질량 $M = 1.0\ \mathrm{kg}$, 한 변 $a = 0.10\ \mathrm{m}$인 균일한 정육면체의 한 꼭짓점을 원점으로, 세 모서리를 $x$, $y$, $z$축으로 잡는다. (1) 관성 텐서를 구하시오. (2) 주 관성 모멘트와 주축을 구하시오. (3) 모서리($x$축) 둘레로 $\omega = 10\ \mathrm{rad/s}$로 돌릴 때 $\mathbf{L}$과 $\mathbf{L}$이 $\boldsymbol{\omega}$와 이루는 각을 구하시오.

**풀이**
(1) $\rho = M/a^3$. $I_{11} = \rho\int_0^a\!\!\int_0^a\!\!\int_0^a(y^2 + z^2)\,dx\,dy\,dz = \rho\cdot a\cdot2\cdot\dfrac{a^3}{3}\cdot a = \dfrac23Ma^2$. $I_{12} = -\rho\int xy\,dV = -\rho\cdot\dfrac{a^2}{2}\cdot\dfrac{a^2}{2}\cdot a = -\dfrac14Ma^2$. 대칭성으로

$$
\mathsf{I} = Ma^2\begin{pmatrix}2/3 & -1/4 & -1/4 \\ -1/4 & 2/3 & -1/4 \\ -1/4 & -1/4 & 2/3\end{pmatrix}
$$

(2) 이 행렬은 $\tfrac{11}{12}I - \tfrac14\,\mathsf{J}$꼴이다($\mathsf{J}$는 모든 원소가 1인 행렬). $\mathsf{J}$의 고유값은 대각선 방향 $(1, 1, 1)$에서 3, 그에 수직인 평면에서 0이므로, 주 관성 모멘트는 대각선 방향 $I_1 = (\tfrac{11}{12} - \tfrac34)Ma^2 = \tfrac16Ma^2 = 1.7\times10^{-3}\ \mathrm{kg\cdot m^2}$, 그에 수직인 임의의 두 방향 $I_2 = I_3 = \tfrac{11}{12}Ma^2 = 9.2\times10^{-3}\ \mathrm{kg\cdot m^2}$이다.
(3) $\mathbf{L} = \mathsf{I}\boldsymbol{\omega} = Ma^2\omega\,(2/3, -1/4, -1/4) = (0.0667, -0.0250, -0.0250)\ \mathrm{kg\cdot m^2/s}$, $\lvert\mathbf{L}\rvert = 0.0755\ \mathrm{kg\cdot m^2/s}$. $\cos\theta = L_x/\lvert\mathbf{L}\rvert = 0.883$, $\theta = 28^\circ$.

**의미** 정육면체를 모서리로 돌리면 각운동량이 축에서 $28^\circ$ 벗어나므로, 축받이가 계속 토크를 주어야 한다. 대각선 둘레의 관성 모멘트 $\tfrac16Ma^2$은 중심을 지나는 축에 대한 값과 같은데, 대각선이 중심을 지나고 정육면체의 관성 텐서가 중심에서 등방($\tfrac16Ma^2\,\delta_{ij}$)이기 때문이다. 검산: 대각합 $3\times\tfrac23 = 2 = \tfrac16 + 2\times\tfrac{11}{12}$로 불변이다.

<!-- 그림 요청: 꼭짓점을 축으로 도는 정육면체. 원점 O의 꼭짓점에서 세 모서리를 x, y, z축으로 하는 정육면체(한 변 a)를 투시도로 그린다. x축 방향의 ω(검은 굵은 화살표)와, 그 끝에서 갈라지는 L = Ma²ω(2/3, −1/4, −1/4)(빨간 화살표, x축과 28°)을 그리고 사잇각을 호로 표시. 몸체 대각선 O에서 (a, a, a) 방향을 점선으로 그리고 "주축 I₁ = Ma²/6", 그에 수직인 평면을 반투명 원판으로 "I₂ = I₃ = 11Ma²/12". -->

#### ✔ 바로 확인

1. 관성 텐서의 대각 성분 $I_{33}$을 질점들의 좌표로 쓰시오.
2. (O/X) 관성 텐서는 언제나 대칭이므로 서로 수직인 주축 세 개가 있다.
3. 회전축이 주축이 아닐 때 $\mathbf{L}$과 $\boldsymbol{\omega}$의 관계는?
4. 질량 $m$인 두 질점이 $(\pm d, 0, 0)$에 있다. $I_{11}$, $I_{22}$는?

<details>
<summary>정답</summary>

1. $I_{33} = \sum m(x^2 + y^2)$
2. O
3. 나란하지 않다. 회전축을 유지하려면 토크가 필요하다.
4. $I_{11} = 0$, $I_{22} = 2md^2$ — 질점이 $x$축 위에 있으면 $x$축에 대한 관성 모멘트는 0이다.

</details>

### ⑧ 텐서의 예 Ⅱ — 변형력·변형 텐서, 유전율·전도도 텐서

#### 변형력 텐서 — 면의 방향에 따라 다른 힘

연속체(고체·유체) 속에 작은 면을 상상하면, 면 바깥쪽 물질이 안쪽 물질에 단위 넓이당 힘 $\mathbf{t}$(**견인력**, traction)를 미친다. $\mathbf{t}$는 면의 방향 $\hat{\mathbf{n}}$에 따라 달라지고, 그 관계는 선형이다(코시, Cauchy). 몫 규칙에 따라 계수는 2계 텐서이다.

$$
t_i = \sigma_{ij}\,n_j
$$

$\sigma_{ij}$를 **변형력 텐서**(응력 텐서, stress tensor)라 하며 단위는 $\mathrm{Pa}$이다. $\sigma_{ij}$는 '법선이 $j$ 방향인 면에 작용하는 힘의 $i$ 성분'이다. 대각 성분은 면을 수직으로 당기거나 누르는 **법선 변형력**, 비대각 성분은 면을 따라 미는 **전단 변형력**이다. 작은 정육면체 조각이 돌기 시작하지 않으려면(알짜 토크 0) $\sigma_{ij} = \sigma_{ji}$이어야 하므로 대칭이다. 그래서 주축(**주 변형력** 방향)에서는 전단 변형력이 모두 사라진다. 정지한 유체에서는 어느 면에나 압력이 수직으로만 작용하므로 등방 텐서 $\sigma_{ij} = -p\,\delta_{ij}$이다(누르는 쪽을 음으로 쓴다).

<!-- 그림 요청: 견인력과 변형력 텐서. 왼쪽: 연속체 속의 작은 정육면체 조각. 법선이 +x인 면에 화살표 σ₁₁(면에 수직), σ₂₁, σ₃₁(면을 따라)을, 법선이 +y인 면에 σ₁₂, σ₂₂, σ₃₂를, 법선이 +z인 면에 σ₁₃, σ₂₃, σ₃₃를 그린다(σ_ij: j는 면의 법선, i는 힘의 방향). 오른쪽: 기울어진 면(법선 n̂)에 작용하는 견인력 t = σn̂을 그리고, 이를 법선 성분 σ_n = t·n̂(면에 수직)과 전단 성분 τ(면을 따라)로 분해한다. -->

#### 변형 텐서 — 늘어남과 찌그러짐

물체의 각 점이 $\mathbf{u}(\mathbf{r})$만큼 옮겨졌다고 하자(**변위장**). 이웃한 두 점 사이 거리의 변화는 변위 기울기 $\partial_ju_i$로 정해지는데, ⑥처럼 이를 나누면 반대칭 부분은 통째로 도는 것(모양 변화 없음)이고 대칭 부분

$$
\varepsilon_{ij} = \tfrac12\left(\partial_ju_i + \partial_iu_j\right)
$$

만 실제 변형을 나타낸다. 이것이 **변형 텐서**(변형률 텐서, strain tensor)이며 차원이 없다. 대각 성분은 각 방향의 늘어난 비율, 비대각 성분은 원래 직각이던 두 선 사이 각이 줄어든 양의 절반이다. 대각합 $\varepsilon_{ii}$는 부피 변화율 $\Delta V/V$이다. 탄성 영역에서 변형력과 변형은 선형으로 이어진다($\sigma_{ij} = C_{ijkl}\varepsilon_{kl}$, 4계 텐서). 등방 물질에서는 등방 텐서가 $\delta$의 곱뿐이므로 상수 두 개(라메 상수 $\lambda_\mathrm{L}$, $\mu_\mathrm{L}$)로 줄어든다: $\sigma_{ij} = \lambda_\mathrm{L}\varepsilon_{kk}\delta_{ij} + 2\mu_\mathrm{L}\varepsilon_{ij}$. 지진파의 P파·S파 속력이 이 두 상수로 정해진다.

#### 유전율·전도도 텐서 — 전기장과 다른 쪽으로 흐르는 전류

등방 물질에서는 $\mathbf{J} = \sigma\mathbf{E}$, $\mathbf{D} = \varepsilon\mathbf{E}$이지만, 원자 배열에 방향성이 있는 결정에서는

$$
J_i = \sigma_{ij}E_j, \qquad D_i = \varepsilon_{ij}E_j
$$

로 **전도도 텐서**와 **유전율 텐서**가 필요하다(여기의 $\varepsilon_{ij}$는 유전율이고 레비-치비타 기호가 아니다). 두 텐서는 (자기장이 없으면) 대칭이고, 결정의 대칭이 모양을 정한다.

| 결정의 대칭 | 주축에서의 모양 | 예 |
|---|---|---|
| 입방정 | $\sigma\,\delta_{ij}$ (등방) | 구리, 실리콘, 소금 |
| 정방정·육방정·삼방정(일축성) | $\mathrm{diag}(\sigma_\perp, \sigma_\perp, \sigma_\parallel)$ | 흑연, 방해석, 석영 |
| 사방정 이하 | 세 주값이 모두 다름 | 운모 등 |

전기장이 주축 방향이 아니면 전류는 전기장과 다른 방향으로 흐른다. 유전율 텐서가 등방이 아니면 빛의 편광 방향에 따라 굴절률이 달라져 상이 두 개로 보이는 **복굴절**이 생긴다(광학 「빛의 파동성과 편광」). 줄 가열 $\mathbf{J}\cdot\mathbf{E} = \sigma_{ij}E_iE_j$에는 대칭 부분만 기여한다. 자기장 속에서는 전도도에 반대칭 부분이 생기는데, 이것이 홀 효과이다(문제 11).

#### 2차원 텐서의 회전과 모어 원

$xy$ 평면 안의 대칭 텐서를 각 $\theta$만큼 돌린 축에서 보면, $\mathsf{T}' = R\mathsf{T}R^\mathrm{T}$를 배각 공식으로 정리해

$$
\begin{aligned}
T'_{11} &= \tfrac12(T_{11} + T_{22}) + \tfrac12(T_{11} - T_{22})\cos2\theta \\ &\quad + T_{12}\sin2\theta \\
T'_{12} &= -\tfrac12(T_{11} - T_{22})\sin2\theta + T_{12}\cos2\theta
\end{aligned}
$$

을 얻는다. 점 $(T'_{11}, T'_{12})$는 $\theta$가 변할 때 중심 $\tfrac12(T_{11} + T_{22})$, 반지름 $\sqrt{\tfrac14(T_{11} - T_{22})^2 + T_{12}^2}$인 원 위를 각 $2\theta$로 돈다(**모어 원**, Mohr's circle). 원이 가로축과 만나는 두 점이 주값이고, 주축의 각은 $\tan2\theta_\mathrm{p} = 2T_{12}/(T_{11} - T_{22})$이다. 예제 7의 $45^\circ$가 이 식의 $T_{11} = T_{22}$인 경우이다.

<!-- 시뮬레이션 요청: 2차원 대칭 텐서의 회전과 모어 원. 사용자가 T₁₁, T₂₂, T₁₂(각 −100~100, 단위는 변형력이면 MPa, 전도도면 임의 단위)를 슬라이더로 정하고, 좌표축 회전각 θ(0~180°)를 돌린다. 왼쪽 창: 돌아가는 x′, y′축과 정사각형 요소, 각 면에 법선·전단 성분 화살표(크기 비례). 가운데 창: 모어 원(가로축 T′₁₁, 세로축 T′₁₂), 현재 θ에 해당하는 점이 2θ로 원을 도는 모습, 주값 두 점 강조. 오른쪽 창: 단위 원 위를 도는 입력 벡터 a와 출력 벡터 Ta를 함께 그려 출력이 타원을 그리고, a가 주축에 올 때만 a와 Ta가 나란해짐을 보인다. -->

#### 예제 9 — 기울어진 면의 법선·전단 변형력

암석 속 한 점의 변형력 텐서가 다음과 같다(MPa, 누르는 쪽이 음).

$$
\sigma = \begin{pmatrix}-40 & 10 & 0 \\ 10 & -20 & 0 \\ 0 & 0 & -30\end{pmatrix}
$$

법선이 $\hat{\mathbf{n}} = (1, 1, 0)/\sqrt2$인 면에 대하여 (1) 견인력 $\mathbf{t}$, (2) 법선 성분 $\sigma_n$과 전단 성분의 크기 $\tau$, (3) 주 변형력을 구하시오.

**풀이**
(1) $\mathbf{t} = \sigma\hat{\mathbf{n}} = \tfrac{1}{\sqrt2}(-40 + 10,\ 10 - 20,\ 0) = (-21.2,\ -7.07,\ 0)\ \mathrm{MPa}$
(2) $\sigma_n = \mathbf{t}\cdot\hat{\mathbf{n}} = \tfrac12(-30 - 10) = -20\ \mathrm{MPa}$(누름). $\lvert\mathbf{t}\rvert^2 = 500$이므로 $\tau = \sqrt{500 - 400} = 10\ \mathrm{MPa}$.
(3) $z$는 이미 분리되어 $-30\ \mathrm{MPa}$. $xy$ 블록의 고유값은 $-30 \pm\sqrt{10^2 + 10^2} = -30 \pm 14.1$, 곧 $-44.1$, $-15.9\ \mathrm{MPa}$. 가장 센 압축 $-44.1\ \mathrm{MPa}$의 방향은 $\tan2\theta_\mathrm{p} = 2(10)/(-40 + 20) = -1$에서 $x$축으로부터 $-22.5^\circ$이다.

**의미** 같은 점이라도 면을 어떻게 잡느냐에 따라 누르는 힘과 미끄러뜨리는 힘의 비가 달라진다. 단층이 미끄러질지는 전단 성분과 법선 성분의 비로 정해지므로(문제 10), 지질학자와 토목 기술자는 변형력을 텐서로 다룬다. 대각합 $-90\ \mathrm{MPa}$은 주값의 합 $-44.1 - 15.9 - 30$과 같다.

#### 예제 10 — 층상 결정 속의 전류 방향

층 방향($a$축)의 전도도가 $\sigma_a = 4.0\times10^4\ \mathrm{S/m}$, 층에 수직인 방향($c$축)의 전도도가 $\sigma_c = 1.0\times10^4\ \mathrm{S/m}$인 층상 결정(모의 값)이 있다. $ac$ 평면 안에서 $a$축과 $30^\circ$ 방향으로 $E = 100\ \mathrm{V/m}$를 걸었다. (1) 전류 밀도 $\mathbf{J}$의 크기와 방향, (2) $\mathbf{J}$와 $\mathbf{E}$ 사이의 각, (3) 단위 부피당 줄 가열을 구하시오.

**풀이**
(1) 주축 $(a, c)$에서 $\mathbf{E} = 100(\cos30^\circ, \sin30^\circ) = (86.6,\ 50.0)\ \mathrm{V/m}$. $\mathbf{J} = (\sigma_aE_a,\ \sigma_cE_c) = (3.46\times10^6,\ 5.0\times10^5)\ \mathrm{A/m^2}$. $\lvert\mathbf{J}\rvert = 3.5\times10^6\ \mathrm{A/m^2}$, 방향은 $a$축에서 $\arctan(0.50/3.46) = 8.2^\circ$.
(2) $30^\circ - 8.2^\circ = 21.8^\circ$
(3) $\mathbf{J}\cdot\mathbf{E} = \sigma_aE_a^2 + \sigma_cE_c^2 = 3.0\times10^8 + 0.25\times10^8 = 3.25\times10^8\ \mathrm{W/m^3}$

**의미** 전류는 잘 흐르는 방향(층 방향) 쪽으로 끌려간다. 등방 물질의 '전류는 전기장 방향'이라는 직관은 전도도 텐서가 $\delta_{ij}$에 비례할 때만 맞다. 반도체 소자를 만들 때 웨이퍼의 결정 방위를 정해 자르는 까닭 가운데 하나가 이런 방향 의존성이다.

#### ✔ 바로 확인

1. $\sigma_{12}$는 어떤 면에 작용하는 어느 방향의 힘인가?
2. (O/X) 정지한 물속의 변형력 텐서는 $-p\,\delta_{ij}$이다.
3. 변위장 $\mathbf{u} = (\alpha x, 0, 0)$의 변형 텐서와 부피 변화율은?
4. 입방정 결정의 전도도 텐서는 어떤 꼴인가?

<details>
<summary>정답</summary>

1. 법선이 $y$ 방향인 면에 작용하는 힘의 $x$ 성분(전단 변형력)
2. O
3. $\varepsilon_{11} = \alpha$, 나머지 0. $\Delta V/V = \alpha$.
4. $\sigma\,\delta_{ij}$ — 등방이다.

</details>

### ⑨ 곡선 좌표계의 기울기·발산·회전 — 척도 인자

#### 척도 인자로 모든 직교 곡선 좌표를 한꺼번에

수학 도구 3에서 구면 좌표의 기울기와 라플라시안을 '실제로 움직인 길이'로 얻었다. 이를 일반화하자. 좌표 $(u_1, u_2, u_3)$의 좌표선이 어디서나 서로 수직이면(**직교 곡선 좌표**), 좌표 하나만 $du_i$ 바꿀 때 움직이는 길이는 $h_i\,du_i$이고

$$
ds^2 = h_1^2du_1^2 + h_2^2du_2^2 + h_3^2du_3^2, \qquad h_i = \left\lvert\frac{\partial\mathbf{r}}{\partial u_i}\right\rvert
$$

이다. $h_i$가 **척도 인자(scale factor)** 이다. 예를 들어 구면 좌표에서 $\partial\mathbf{r}/\partial\theta = r(\cos\theta\cos\phi,\ \cos\theta\sin\phi,\ -\sin\theta)$의 크기가 $r$이므로 $h_\theta = r$이다.

| 좌표계 | $(u_1, u_2, u_3)$ | $(h_1, h_2, h_3)$ | 부피 요소 $h_1h_2h_3\,du_1du_2du_3$ |
|---|---|---|---|
| 직교 | $(x, y, z)$ | $(1, 1, 1)$ | $dx\,dy\,dz$ |
| 원통 | $(s, \phi, z)$ | $(1, s, 1)$ | $s\,ds\,d\phi\,dz$ |
| 구면 | $(r, \theta, \phi)$ | $(1, r, r\sin\theta)$ | $r^2\sin\theta\,dr\,d\theta\,d\phi$ |

#### 일반 공식

> [!IMPORTANT]
> **직교 곡선 좌표의 미분 연산** ($\partial_i = \partial/\partial u_i$, $\hat{\mathbf{e}}_i$는 $u_i$가 늘어나는 방향의 단위 벡터)
> $$
> \nabla f = \sum_i\frac{1}{h_i}\frac{\partial f}{\partial u_i}\,\hat{\mathbf{e}}_i
> $$
> $$
> \begin{aligned}\nabla\cdot\mathbf{A} &= \frac{1}{h_1h_2h_3}\big[\partial_1(h_2h_3A_1) \\ &\quad + \partial_2(h_3h_1A_2) + \partial_3(h_1h_2A_3)\big]\end{aligned}
> $$
> $$
> \nabla\times\mathbf{A} = \frac{1}{h_1h_2h_3}\begin{vmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_1 & \partial_2 & \partial_3 \\ h_1A_1 & h_2A_2 & h_3A_3 \end{vmatrix}
> $$
> $$
> \nabla^2 f = \frac{1}{h_1h_2h_3}\sum_i\partial_i\!\left(\frac{h_1h_2h_3}{h_i^2}\,\partial_if\right)
> $$

**발산의 유도(뼈대)** 발산은 '작은 부피에서 나가는 선속 ÷ 부피'이다(수학 도구 3 '발산'). 변의 길이가 $h_1du_1$, $h_2du_2$, $h_3du_3$인 작은 상자를 잡자. $u_1$ 방향으로 마주 보는 두 면의 넓이는 $h_2h_3\,du_2du_3$인데, 이 넓이 자체가 $u_1$에 따라 변한다(구면 좌표에서 $r$이 커지면 껍질이 넓어진다). 그래서 두 면을 지나는 알짜 선속은 $A_1$의 차이가 아니라 $(h_2h_3A_1)$의 차이 $\partial_1(h_2h_3A_1)\,du_1du_2du_3$이다. 세 방향을 더해 부피 $h_1h_2h_3\,du_1du_2du_3$으로 나누면 위의 식이다. 회전은 같은 생각을 스토크스 정리의 작은 고리에 적용한 것이고, 라플라시안은 $\nabla\cdot\nabla f$이다. 구면 좌표에 넣으면 수학 도구 8 STEP 2 표의 라플라시안이 그대로 나온다.

<!-- 그림 요청: 직교 곡선 좌표의 부피 요소. 구면 좌표를 예로, 점 (r, θ, φ)에서 r, θ, φ를 각각 dr, dθ, dφ만큼 늘려 만든 휘어진 작은 상자를 그린다. 세 변에 "h₁du₁ = dr", "h₂du₂ = r dθ", "h₃du₃ = r sin θ dφ"를 표시하고, 세 단위 벡터 r̂, θ̂, φ̂를 상자의 한 꼭짓점에서 서로 수직으로 그린다. r 방향으로 마주 보는 안쪽 면과 바깥쪽 면을 색칠하고 "넓이 r² sin θ dθ dφ — 바깥 면이 더 넓다"고 적는다. -->

#### 단위 벡터도 움직인다

곡선 좌표의 단위 벡터는 점마다 방향이 다르므로, 움직이는 입자의 속도·가속도를 쓸 때 단위 벡터의 시간 미분이 생긴다. 평면 극좌표에서 $\hat{\mathbf{r}} = (\cos\theta, \sin\theta)$, $\hat{\boldsymbol{\theta}} = (-\sin\theta, \cos\theta)$를 미분하면 $\dot{\hat{\mathbf{r}}} = \dot\theta\,\hat{\boldsymbol{\theta}}$, $\dot{\hat{\boldsymbol{\theta}}} = -\dot\theta\,\hat{\mathbf{r}}$이다. 따라서 $\mathbf{r} = r\hat{\mathbf{r}}$에서

$$
\begin{gathered}\mathbf{v} = \dot r\,\hat{\mathbf{r}} + r\dot\theta\,\hat{\boldsymbol{\theta}} \\ \mathbf{a} = (\ddot r - r\dot\theta^2)\,\hat{\mathbf{r}} + (r\ddot\theta + 2\dot r\dot\theta)\,\hat{\boldsymbol{\theta}}\end{gathered}
$$

$-r\dot\theta^2$은 구심 가속도, $2\dot r\dot\theta$는 코리올리 항의 뿌리이다. 이 식은 고전역학 「중심력과 궤도 운동」과 「비관성 기준틀」에서 바로 쓰인다.

#### 예제 11 — 자기 쌍극자의 벡터 퍼텐셜에서 자기장으로

원점에 놓인 자기 쌍극자 $\mathbf{m} = m\hat{\mathbf{z}}$의 벡터 퍼텐셜은 $\mathbf{A} = \dfrac{\mu_0m}{4\pi}\dfrac{\sin\theta}{r^2}\,\hat{\boldsymbol{\phi}}$이다. (1) 구면 좌표의 회전 공식으로 $\mathbf{B} = \nabla\times\mathbf{A}$를 구하시오. (2) $\nabla\cdot\mathbf{B} = 0$임을 확인하시오. (3) 지구 자기장을 쌍극자로 보고 적도 지표에서 $B \approx 3.1\times10^{-5}\ \mathrm{T}$일 때, 극 지표에서의 세기를 어림하시오.

**풀이** $k = \mu_0m/4\pi$로 두면 $A_\phi = k\sin\theta/r^2$만 0이 아니고, 이것은 $\phi$에 무관하다.
(1) 회전의 행렬식을 전개하면($h = (1, r, r\sin\theta)$)

$$
\begin{aligned}
B_r &= \frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\big(\sin\theta\,A_\phi\big) \\
&= \frac{1}{r\sin\theta}\cdot\frac{2k\sin\theta\cos\theta}{r^2} = \frac{2k\cos\theta}{r^3} \\
B_\theta &= -\frac{1}{r}\frac{\partial}{\partial r}\big(rA_\phi\big) \\
&= -\frac{1}{r}\cdot\left(-\frac{k\sin\theta}{r^2}\right) = \frac{k\sin\theta}{r^3}
\end{aligned}
$$

곧 $\mathbf{B} = \dfrac{\mu_0m}{4\pi r^3}\big(2\cos\theta\,\hat{\mathbf{r}} + \sin\theta\,\hat{\boldsymbol{\theta}}\big)$이다.
(2) $\nabla\cdot\mathbf{B} = \dfrac{1}{r^2}\partial_r(r^2B_r) + \dfrac{1}{r\sin\theta}\partial_\theta(\sin\theta B_\theta) = \dfrac{-2k\cos\theta}{r^4} + \dfrac{2k\cos\theta}{r^4} = 0$
(3) 적도($\theta = 90^\circ$)에서 $B = k/R^3$, 극($\theta = 0$)에서 $B = 2k/R^3$이므로 약 $6.2\times10^{-5}\ \mathrm{T}$.

**의미** 직교 좌표로 계산하면 몇 쪽이 걸릴 일이 척도 인자 공식으로 몇 줄에 끝난다. 극에서 적도의 두 배라는 결과는 실제 지구 자기장의 대략적인 분포와 맞는다(실제 값은 쌍극자에서 조금 벗어난다). 이 쌍극자장 공식은 전기 쌍극자의 장과 같은 꼴이다(전자기학 「정자기학」).

#### ✔ 바로 확인

1. 평면 극좌표 $(r, \theta)$의 척도 인자를 쓰시오.
2. 원통 좌표에서 $\mathbf{v} = \omega s\,\hat{\boldsymbol{\phi}}$(강체 회전)의 $(\nabla\times\mathbf{v})_z$를 구하시오.
3. (O/X) 구면 좌표의 발산에서 지름 항이 $\partial A_r/\partial r$이 아니라 $\frac{1}{r^2}\partial_r(r^2A_r)$인 까닭은 껍질의 넓이가 $r$에 따라 커지기 때문이다.
4. 등속 원운동($\dot r = 0$, $\dot\theta = \omega$ 일정)에서 가속도는?

<details>
<summary>정답</summary>

1. $(1, r)$
2. $\dfrac{1}{s}\dfrac{\partial}{\partial s}(s\cdot\omega s) = 2\omega$ — 예제 6과 같다.
3. O
4. $\mathbf{a} = -r\omega^2\hat{\mathbf{r}}$ (구심 가속도)

</details>

### ⑩ 4-벡터와 민코프스키 계량 맛보기

#### 회전이 길이를 지키듯, 로런츠 변환은 간격을 지킨다

일반물리학 「현대 물리」의 로런츠 변환을 시간 좌표 $x^0 = ct$와 함께 쓰면($\beta = v/c$, $\gamma = 1/\sqrt{1 - \beta^2}$)

$$
ct' = \gamma(ct - \beta x), \qquad x' = \gamma(x - \beta\,ct)
$$

이다. 이 변환으로 $x^2 + y^2$이 아니라 $s^2 = (ct)^2 - x^2 - y^2 - z^2$이 보존된다(직접 넣어 보면 $\gamma^2(1 - \beta^2) = 1$ 덕분에 확인된다). 회전이 '길이'를 지키는 변환이었듯, 로런츠 변환은 이 **불변 간격**을 지키는 변환이다. 닮음은 더 깊다. $\gamma = \cosh\phi$, $\gamma\beta = \sinh\phi$로 놓으면($\cosh^2 - \sinh^2 = 1$)

$$
\begin{gathered}\begin{pmatrix}ct' \\ x'\end{pmatrix} = \begin{pmatrix}\cosh\phi & -\sinh\phi \\ -\sinh\phi & \cosh\phi\end{pmatrix}\begin{pmatrix}ct \\ x\end{pmatrix} \\ \tanh\phi = \beta\end{gathered}
$$

로 회전 행렬에서 삼각 함수를 쌍곡선 함수로 바꾼 꼴이다. $\phi$를 **신속도(rapidity)** 라 한다. 같은 방향의 두 회전각이 더해지듯 같은 방향의 두 로런츠 변환은 신속도가 더해진다(문제 15).

#### 계량과 위·아래 지표

시공간의 점(사건)을 **4-벡터** $x^\mu = (x^0, x^1, x^2, x^3) = (ct, x, y, z)$로 쓰고(그리스 문자 지표는 0~3), **민코프스키 계량(Minkowski metric)**

$$
\eta_{\mu\nu} = \mathrm{diag}(1, -1, -1, -1)
$$

을 도입하면 불변 간격은 $s^2 = \eta_{\mu\nu}x^\mu x^\nu$이다(위 지표와 아래 지표가 짝지어 반복되면 0~3에 대해 더한다). 계량으로 지표를 내린 $x_\mu = \eta_{\mu\nu}x^\nu = (ct, -x, -y, -z)$를 쓰면 $s^2 = x_\mu x^\mu$로 3차원의 $A_iA_i$와 같은 모양이 된다. 3차원 회전의 조건 $R^\mathrm{T}R = I$에 대응하는 로런츠 변환의 조건은 $\Lambda^\mathrm{T}\eta\Lambda = \eta$이다. 계량이 단위 행렬이 아니므로 위 지표(반변)와 아래 지표(공변)를 구별해야 한다는 점이 3차원과 다르다(부호를 $(-1, 1, 1, 1)$로 잡는 교재도 있다).

| | 3차원 회전 | 로런츠 변환 |
|---|---|---|
| 지키는 양 | $x^2 + y^2 + z^2$ | $(ct)^2 - x^2 - y^2 - z^2$ |
| 계량 | $\delta_{ij}$ | $\eta_{\mu\nu} = \mathrm{diag}(1, -1, -1, -1)$ |
| 변환 조건 | $R^\mathrm{T}R = I$ | $\Lambda^\mathrm{T}\eta\Lambda = \eta$ |
| 매개변수 | 회전각 $\theta$ | 신속도 $\phi$ ($\tanh\phi = \beta$) |
| 불변량의 예 | 길이, $\mathbf{A}\cdot\mathbf{B}$ | 고유 시간, $p_\mu p^\mu = m^2c^2$ |

**4-벡터의 예** 같은 규칙으로 바뀌는 네 성분 묶음은 모두 4-벡터이다. 4-운동량 $p^\mu = (E/c, \mathbf{p})$의 불변량 $p_\mu p^\mu = E^2/c^2 - p^2 = m^2c^2$에서 $E^2 = (pc)^2 + (mc^2)^2$이 나오고, 전하 밀도와 전류 밀도는 4-전류 $(c\rho, \mathbf{J})$, 전기장과 자기장은 함께 2계 반대칭 텐서 $F^{\mu\nu}$를 이룬다. 자세한 것은 고전역학 「특수 상대성 이론」과 전자기학 「전기역학과 상대성 이론」에서 다룬다.

#### 예제 12 — 두 기준틀에서 본 같은 사건

기준틀 S에서 원점의 사건 O와 사건 P$(ct, x) = (5.0\ \mathrm{m},\ 3.0\ \mathrm{m})$가 있다. S에 대해 $+x$ 방향으로 $v = 0.60c$로 움직이는 기준틀 S′에서 (1) P의 좌표를 구하고, (2) 두 기준틀에서 $s^2$이 같음을 확인하시오. (3) 이 변환의 신속도를 구하시오.

**풀이**
(1) $\gamma = 1/\sqrt{1 - 0.36} = 1.25$. $ct' = 1.25(5.0 - 0.60\times3.0) = 4.0\ \mathrm{m}$, $x' = 1.25(3.0 - 0.60\times5.0) = 0$.
(2) S: $s^2 = 25 - 9 = 16\ \mathrm{m^2}$, S′: $s^2 = 16 - 0 = 16\ \mathrm{m^2}$.
(3) $\phi = \tanh^{-1}0.60 = \tfrac12\ln\dfrac{1.60}{0.40} = \ln2 = 0.693$

**의미** S′에서 P는 O와 같은 장소($x' = 0$)에서 일어나므로, S′의 시계가 잰 $ct' = 4.0\ \mathrm{m}$($t' = 13\ \mathrm{ns}$)가 두 사건 사이의 **고유 시간**이고 이는 곧 $\sqrt{s^2}$이다. $s^2 > 0$(시간꼴)이면 두 사건을 같은 장소에서 일어나게 하는 기준틀이 있고, $s^2 < 0$(공간꼴)이면 어느 기준틀에서도 한쪽이 다른 쪽의 원인이 될 수 없다(문제 5).

<!-- 그림 요청: 민코프스키 시공간 도표. 가로축 x(−1~7 m), 세로축 ct(−1~7 m), 같은 눈금. 45° 점선으로 빛원뿔 ct = ±x. S′의 축: ct′축은 기울기 1/β = 1.67인 직선 ct = x/0.6, x′축은 기울기 β = 0.6인 직선 ct = 0.6x(둘 다 파란색). 사건 P(x = 3, ct = 5)를 빨간 점으로 찍고, P가 ct′축 위에 있음을 보인다. 원점을 지나는 쌍곡선 (ct)² − x² = 16(오른쪽 위 가지, 회색)을 그리고 ct축과 (0, 4), ct′축과 P에서 만나는 것을 표시. 이름표 "불변 간격 s² = 16 m²", "빛원뿔". -->

#### ✔ 바로 확인

1. 민코프스키 계량 $\eta_{\mu\nu}$를 쓰시오.
2. (O/X) 4-벡터 $x^\mu = (ct, \mathbf{r})$의 아래 지표 성분은 $x_\mu = (ct, -\mathbf{r})$이다.
3. $\beta = 0.80$인 변환의 $\gamma$와 신속도는?
4. 에너지 $E$, 운동량 $p$인 입자의 $p_\mu p^\mu$는 무엇과 같은가?

<details>
<summary>정답</summary>

1. $\mathrm{diag}(1, -1, -1, -1)$
2. O
3. $\gamma = 1/0.6 = 1.67$, $\phi = \tfrac12\ln(1.8/0.2) = \ln3 = 1.10$
4. $m^2c^2$ (정지 질량의 제곱 × $c^2$), 기준틀과 무관하다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 오일러–라그랑주 방정식의 해는 언제나 최솟값이다 | 정류 조건일 뿐이다. 예제 3의 가는 허리 현수면은 방정식을 만족하지만 안장점이다 | 1차 변분 0은 필요조건이다. 최소인지는 2차 변분이나 이웃 곡선과의 비교로 따진다 |
| 가장 짧은 길이 가장 빠른 길이다 | 속력이 경로를 따라 변하면 시간 $\int ds/v$는 길이와 다른 범함수이다 | 최속 강하선(사이클로이드)이 직선보다 18 % 빠르다(예제 2). 빛도 시간이 정류인 경로로 휜다 |
| $\partial F/\partial y'$를 계산할 때 $y'$이 $y$에 의존하니 함께 미분해야 한다 | 변분에서는 $x$, $y$, $y'$을 $F$의 **독립된 세 변수**로 놓고 편미분한다 | 의존성은 그다음의 전미분 $d/dx$에서 한꺼번에 고려된다 |
| 숫자를 $3\times3$으로 늘어놓으면 2계 텐서이다 | 텐서는 모양이 아니라 **변환 규칙**으로 정의된다 | 축을 돌릴 때 $T'_{ij} = R_{ik}R_{jl}T_{kl}$로 바뀌는 양만 텐서이다(⑥) |
| 각운동량은 언제나 회전축 방향이다 | $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$에서 관성곱이 0이 아니면 방향이 어긋난다 | 주축으로 돌 때만 $\mathbf{L} \parallel \boldsymbol{\omega}$이다(예제 8: $28^\circ$ 어긋남) |
| 각속도·자기장도 위치처럼 거울에 비친 대로 바뀐다 | 벡터곱으로 정의된 양은 반전에서 부호가 바뀌지 않는다 | 축벡터는 $\det R = -1$인 변환에서 부호가 하나 더 붙는다 |
| 곡선 좌표에서도 $\nabla\cdot\mathbf{A} = \partial_rA_r + \partial_\theta A_\theta + \partial_\phi A_\phi$이다 | 단위 벡터가 점마다 바뀌고 면의 넓이가 좌표에 따라 변하는 것을 빠뜨렸다 | 척도 인자를 넣은 공식을 쓴다: $\frac{1}{h_1h_2h_3}\sum\partial_i(\cdots A_i)$ |
| 4차원에서도 $x^\mu x^\mu$가 불변 길이이다 | 시간 성분과 공간 성분의 부호가 반대여야 로런츠 변환에 불변이다 | 계량을 넣은 $\eta_{\mu\nu}x^\mu x^\nu = x_\mu x^\mu$가 불변이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 더 깊은 수학(변분학·미분 기하학·연속체 역학)에서 이 단원의 도구가 어떻게 일반화되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 변분학·최적 제어 | 2차 변분과 야코비 조건, 직접 방법(해의 존재), 폰트랴긴 최대 원리, 유한 요소법의 변분 정식화 |
| 미분 기하학·일반 상대성 이론 | 일반 좌표의 계량 $g_{\mu\nu}$, 공변 미분과 크리스토펠 기호, 측지선, 곡률 텐서와 아인슈타인 방정식 |
| 연속체 역학·지구물리 | 큰 변형의 변형 텐서, 이방성 탄성 텐서 $C_{ijkl}$, 지진파 이방성, 유체의 나비에–스토크스 방정식 |
| 장론·입자물리 | 장의 라그랑지안 밀도, 뇌터 정리와 보존류, 게이지 대칭 |
| 재료 과학·결정 물리 | 결정 대칭과 물성 텐서의 모양(노이만 원리), 압전·광탄성 텐서 |

### 맛보기 ① 측지선 — 휜 공간의 '직선'

곡면 위에서 두 점을 잇는 가장 짧은 곡선을 **측지선(geodesic)** 이라 한다. 일반 좌표에서 $ds^2 = g_{ij}\,du^idu^j$로 쓰고 길이 $\int\sqrt{g_{ij}\dot u^i\dot u^j}\,d\lambda$에 오일러–라그랑주 방정식을 적용하면 측지선 방정식 $\ddot u^k + \Gamma^k_{ij}\dot u^i\dot u^j = 0$이 나온다($\Gamma$는 계량의 도함수로 만든 크리스토펠 기호). 구면의 측지선은 대원이고(비행기 항로), 원통의 측지선은 나선이다(문제 6). 일반 상대성 이론에서는 중력이 시공간의 계량을 휘게 하고, 자유 낙하하는 물체가 그 계량의 측지선을 따라 움직인다. ⑩의 $\eta_{\mu\nu}$가 휘어진 $g_{\mu\nu}$로 바뀌는 것이다.

### 맛보기 ② 미분 형식 — 기울기·회전·발산은 하나의 연산

$\nabla\times(\nabla\phi) = 0$과 $\nabla\cdot(\nabla\times\mathbf{A}) = 0$은 ⑤에서 '대칭과 반대칭의 축약'으로 증명했다. 미분 형식의 언어에서는 세 연산이 모두 외미분 $d$ 하나이고, 두 항등식은 $d^2 = 0$이라는 한 문장이 된다. 수학 도구 3의 발산 정리와 스토크스 정리도 $\int_M d\omega = \int_{\partial M}\omega$ 하나로 합쳐지고, 척도 인자 공식은 좌표에 무관한 '호지 별' 연산으로 바뀐다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 변분 | 오일러–라그랑주 방정식, 첫 적분, 적분 구속 | 2차 변분, 직접 방법, 장의 변분과 뇌터 정리 |
| 텐서 | 직교 좌표의 회전, 2계 텐서의 주축 | 일반 좌표의 공변·반변 텐서, 공변 미분, 곡률 |
| 곡선 좌표 | 직교 곡선 좌표의 척도 인자 공식 | 비직교 좌표, 계량 텐서, 미분 형식 |
| 시공간 | 민코프스키 계량, 4-벡터의 불변량 | 휘어진 시공간, 아인슈타인 방정식 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 이 도구가 쓰이는 전공 단원

| 전공 단원 | 이 단원의 어느 도구가 쓰이나 |
|---|---|
| 고전역학 「변분 원리와 라그랑주 역학」 | 오일러–라그랑주 방정식(①), 첫 적분과 보존량(②), 라그랑주 미정 승수와 구속력(③) |
| 고전역학 「강체의 운동」 | 관성 텐서와 주축(⑦), 회전 행렬과 아주 작은 회전(④) |
| 고전역학 「중심력과 궤도 운동」, 「비관성 기준틀」 | 극좌표의 속도·가속도(⑨), $\boldsymbol{\omega}\times\mathbf{r}$(④, ⑤) |
| 고전역학 「특수 상대성 이론」, 전자기학 「전기역학과 상대성 이론」 | 4-벡터, 민코프스키 계량, 신속도(⑩), 반대칭 텐서(⑥) |
| 전자기학 「전자기장의 보존 법칙」 | 지표 표기로 포인팅 정리 유도(⑤, 문제 14), 맥스웰 변형력 텐서(⑧) |
| 전자기학 「정자기학」·「물질 속의 전기장」, 광학 「빛의 파동성과 편광」 | 곡선 좌표의 회전(⑨), 유전율 텐서와 복굴절(⑧) |
| 양자역학 「변분 원리와 WKB 근사」 | 구속 조건이 있는 변분과 레일리 몫(③, 문제 16) |

### 연구·산업 사례

| 사례 | 원리 | 어디에 쓰이나 |
|---|---|---|
| 우주선 궤도 최적화 | 연료나 시간을 범함수로 두고 구속 조건 아래 변분(①, ③) | 행성 탐사선의 궤도 설계, 로켓 발사 경로, 로봇 팔의 움직임 계획 |
| 경량 구조와 막 건축 | 최소 넓이 곡면·현수선(②, ③). 압축만 받는 아치는 현수선을 뒤집은 모양이다 | 텐트형 지붕, 비누막 모형을 이용한 형태 찾기, 석조 아치와 쉘 구조 |
| 지각 변형력 측정과 유발 지진 | 변형력 텐서와 단층면의 법선·전단 성분(⑧, 문제 10) | 시추공 자료로 주 변형력 방향을 구하고, 지열·폐수 주입이 단층을 미끄러뜨릴 위험을 평가 |
| 확산 텐서 영상(DTI) | 물 분자 확산 계수를 대칭 텐서로 재고 주축을 구함(⑥, ⑦) | 뇌 신경 섬유 다발의 방향을 주축으로 추적해 수술 계획과 뇌 연구에 쓴다 |

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 이론·계산 물리학자 | 라그랑지안에서 운동 방정식 유도, 텐서 계산 | 물리학과, 천문학과 |
| 항공우주·로봇 공학자 | 궤도·경로 최적화, 강체 자세 제어 | 항공우주공학과, 기계공학과 |
| 구조·지반 공학자, 지구물리학자 | 변형력·변형 해석, 단층과 지진 위험 평가 | 토목공학과, 지구환경과학과 |
| 의료 영상 연구원 | 확산 텐서 영상 분석 | 의공학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (스프레드시트 실습) 최속 강하선을 '직접' 찾기 — 꺾은선 곡선의 시간 최소화

**목표** 오일러–라그랑주 방정식을 쓰지 않고, 곡선을 꺾은선으로 근사한 뒤 걸리는 시간을 최소로 만드는 꼭짓점 높이를 스프레드시트의 최적화 기능(해 찾기)으로 구해 사이클로이드와 비교한다. 변분 문제가 '변수가 많은 보통의 최적화 문제'의 극한임을 체험한다.

**준비물** 해 찾기 기능이 있는 스프레드시트, 예제 2의 조건($a = 0.50\ \mathrm{m}$, 출발 $(0, 0)$, 도착 $(1.571, 1.000)$, $y$는 아래쪽이 양, $g = 9.80\ \mathrm{m/s^2}$)

**과정**
1. A열에 $x_k = k\,\Delta x$ ($k = 0, \dots, 10$, $\Delta x = 0.1571\ \mathrm{m}$)를 넣는다. B열에 꼭짓점 깊이 $y_k$를 넣되, 처음에는 직선 $y_k = x_k/1.571$로 둔다($y_0 = 0$, $y_{10} = 1.000$은 고정).
2. 한 마디 $[x_k, x_{k+1}]$에서 구슬은 일정한 가속도로 움직이므로 걸리는 시간은 $\Delta t_k = \dfrac{2\,\ell_k}{v_k + v_{k+1}}$이다($\ell_k$는 마디 길이, $v_k = \sqrt{2gy_k}$). C열에 $\Delta t_k$를 계산하고 합계 $T$를 구한다. (첫 마디는 $v_0 = 0$이어도 이 식이 그대로 맞다.)
3. 직선일 때 $T$가 예제 2의 0.841 s와 같은지 확인한다.
4. 해 찾기로 $y_1, \dots, y_9$를 바꾸어 $T$를 최소화한다.
5. 같은 $x_k$에서 사이클로이드의 깊이(매개변수 $\theta$를 $x = a(\theta - \sin\theta)$에서 수치로 풀어 $y = a(1 - \cos\theta)$)를 D열에 계산해 B열과 겹쳐 그린다.

<!-- 그림 요청: 활동 A의 결과 예시. 가로축 x(0~1.6 m), 세로축 깊이 y(0~1.1 m, 아래쪽이 양으로 뒤집은 축). 직선(회색 점선, T = 0.841 s), 해 찾기로 최적화한 10마디 꺾은선(주황 꺾은선과 꼭짓점 점), 사이클로이드(파란 실선, T = 0.710 s)를 겹쳐 그린다. 꺾은선의 T 값은 비워 두고 "학생이 구한 값"이라고 적는다. -->

**결과 기록**

| 곡선 | 걸리는 시간 $T$ (s) | 사이클로이드와의 차이 (%) |
|---|---|---|
| 직선(처음 값) | | |
| 최적화한 10마디 꺾은선 | | |
| 사이클로이드(해석해) | 0.710 | 0 |

**생각해 보기**
1. 마디 수를 5, 10, 20으로 늘리면 최솟값 $T$는 어떻게 변하는가? 늘 사이클로이드의 값보다 큰 까닭은?
2. 최적화된 꼭짓점들이 출발점 근처에서 거의 수직으로 떨어지는 까닭을 에너지 보존으로 설명해 보자.

### 활동 B. (손 계산·스프레드시트) 물 분자의 관성 텐서와 주축

**목표** 임의로 잡은 축에서 물 분자의 관성 텐서를 계산해 대각화하고, 주 관성 모멘트가 축을 잡는 방법과 무관함을 확인한다.

**과정**
1. 물 분자를 $xy$ 평면에 두고, 질량 중심을 원점으로 한 원자 좌표를 쓴다($\mathrm{O{-}H}$ 0.9572 Å, $\angle\mathrm{HOH} = 104.52^\circ$, 질량 O 15.995 u, H 1.008 u). 대칭축을 $y$축에 두면 O는 $(0, -0.0656)$, H는 $(\pm0.7570, 0.5203)$ Å이다.
2. 좌표축을 $z$축 둘레로 $30^\circ$ 돌린(④의 수동 변환 $R_z(30^\circ)$) 새 축에서 원자 좌표를 계산한다.
3. 돌린 좌표에서 $I_{ij} = \sum m(r^2\delta_{ij} - x_ix_j)$를 표로 계산하고, $xy$ 블록의 고유값을 2차 방정식으로 구한다.
4. 돌리기 전 좌표에서도 같은 계산을 해 비교한다.

**결과 기록**

| 양 | 돌리기 전 | $30^\circ$ 돌린 축 | 참고값 |
|---|---|---|---|
| $I_{xx}$, $I_{yy}$, $I_{xy}$ (u·Å²) | | | 돌린 축: 0.750, 1.020, 0.234 |
| 주 관성 모멘트 (u·Å²) | | | 0.615, 1.155, 1.770 |
| 대각합 (u·Å²) | | | 3.539 |

**생각해 보기**
1. $I_{zz}$가 다른 두 주값의 합과 같은 까닭은? (평면 물체의 수직축 정리)
2. 세 주값이 모두 다르므로 물은 비대칭 팽이 분자이다. 이것이 물의 회전 스펙트럼을 복잡하게 만드는 까닭을 물리화학 「분자 분광학」에서 찾아보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 범함수 $J[y] = \displaystyle\int_0^1(y'^2 + 2y)\,dx$, $y(0) = y(1) = 0$의 극값 곡선을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $y = \tfrac12(x^2 - x)$

$\partial F/\partial y = 2$, $\partial F/\partial y' = 2y'$이므로 $2 - 2y'' = 0$, $y'' = 1$. $y = \tfrac12x^2 + Bx + C$에 끝점 조건을 넣으면 $C = 0$, $B = -\tfrac12$이다.

</details>

**2.** 합 규약으로 다음을 간단히 하시오. (1) $\delta_{ij}A_iB_j$ (2) $\varepsilon_{ijk}\delta_{jk}$ (3) $\varepsilon_{ijk}\varepsilon_{ljk}$ (4) $\varepsilon_{ijk}A_iA_jB_k$

<details>
<summary>정답 및 해설</summary>

**정답** (1) $A_iB_i = \mathbf{A}\cdot\mathbf{B}$ (2) 0 (3) $2\delta_{il}$ (4) 0

(2) $\varepsilon_{ijj} = 0$. (3) $\varepsilon_{ijk} = \varepsilon_{jki}$로 바꾸어 $\varepsilon\varepsilon$ 축약을 쓰면 $\varepsilon_{jki}\varepsilon_{jkl} = \delta_{kk}\delta_{il} - \delta_{kl}\delta_{ik} = 3\delta_{il} - \delta_{il} = 2\delta_{il}$. (4) $A_iA_j$는 $i$, $j$에 대칭이므로 $\varepsilon_{ijk}$와의 축약이 0, 곧 $\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B}) = 0$이다.

</details>

**3.** 좌표축을 $z$축 둘레로 $60^\circ$ 돌렸다. (1) 옛 성분이 $(2, 0, 1)$인 벡터의 새 성분을 구하시오. (2) 길이가 보존됨을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $(1.00, -1.73, 1.00)$ (2) $\sqrt5$로 같다

(1) $A'_1 = 2\cos60^\circ = 1$, $A'_2 = -2\sin60^\circ = -\sqrt3$, $A'_3 = 1$. (2) $1 + 3 + 1 = 5 = 4 + 0 + 1$.

</details>

**4.** 원통 좌표의 척도 인자를 써서 (1) $\nabla\cdot(s\,\hat{\mathbf{s}})$, (2) $\nabla\cdot\hat{\boldsymbol{\phi}}$, (3) $\nabla^2(\ln s)$ ($s > 0$)를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 2 (2) 0 (3) 0

(1) $\frac{1}{s}\partial_s(s\cdot s) = 2$ (2) $\frac{1}{s}\partial_\phi(1) = 0$ (3) $\frac{1}{s}\partial_s(s\cdot\frac1s) = 0$. $\ln s$는 무한 직선 전하의 전위꼴로, 전하 없는 곳에서 라플라스 방정식을 만족한다.

</details>

**5.** 기준틀 S에서 두 사건이 시간 간격 $\Delta t = 2.0\ \mu\mathrm{s}$, 거리 $\Delta x = 900\ \mathrm{m}$만큼 떨어져 일어났다. (1) 불변 간격 $s^2$을 구하시오($c = 2.998\times10^8\ \mathrm{m/s}$). (2) 한 사건이 다른 사건의 원인이 될 수 있는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $s^2 = -4.5\times10^5\ \mathrm{m^2}$ (2) 될 수 없다

(1) $c\Delta t = 599.6\ \mathrm{m}$, $s^2 = 599.6^2 - 900^2 = -4.50\times10^5\ \mathrm{m^2}$. (2) $s^2 < 0$(공간꼴)이므로 빛조차 그 시간에 그 거리를 갈 수 없다. 어떤 기준틀에서는 두 사건이 동시이거나 순서가 뒤바뀐다.

</details>

### 응용

**6.** 반지름 $4.0\ \mathrm{cm}$, 높이 $12\ \mathrm{cm}$인 원통 캔의 옆면 위에서, 개미가 바닥 가장자리의 한 점에서 꼭대기 가장자리의 반대편(방위각 $180^\circ$) 점까지 옆면만 따라 기어간다. (1) 경로를 $z(\phi)$로 놓아 길이 범함수를 세우고, 극값 곡선이 나선임을 보이시오. (2) 최단 경로의 길이를 구하시오.

<!-- 그림 요청: 반지름 4.0 cm, 높이 12 cm 원통 캔의 투시도. 바닥 가장자리의 점 A와, 꼭대기 가장자리에서 방위각이 180° 떨어진 반대편의 점 B를 표시하고 원통 좌표 φ, z의 방향을 화살표로 표시한다. 경로는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) 약 17.4 cm

(1) $ds^2 = R^2d\phi^2 + dz^2$이므로 $\ell = \int\sqrt{R^2 + z'^2}\,d\phi$. $F$에 $z$가 없어 $z'/\sqrt{R^2 + z'^2}$이 일정, 곧 $z'$이 일정하다. $z = k\phi$ — 나선이다.
(2) 옆면을 펼치면 나선은 가로 $\pi R = 12.57\ \mathrm{cm}$, 세로 $12\ \mathrm{cm}$인 직각삼각형의 빗변이다. $\ell = \sqrt{12^2 + 12.57^2} = 17.4\ \mathrm{cm}$. 원통은 펼쳐도 길이가 변하지 않는 곡면이라 측지선이 펼친 평면의 직선이 된다.

</details>

**7.** 길이 $100\ \mathrm{m}$인 울타리와 곧은 담장으로 가장 넓은 땅을 둘러싸려 한다(담장 쪽에는 울타리가 필요 없다). (1) 변분으로 울타리 모양을 정하고 넓이를 구하시오. (2) $25\ \mathrm{m}\times50\ \mathrm{m}$ 직사각형과 비교하고, 라그랑주 승수의 값을 해석하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 반원, 약 $1.59\times10^3\ \mathrm{m^2}$ (2) 직사각형 $1250\ \mathrm{m^2}$보다 27 % 넓다, $\lambda = 31.8\ \mathrm{m}$

(1) ③의 등주 문제와 같은 $H = y - \lambda\sqrt{1 + y'^2}$이므로 울타리는 원호이다. 담장에 대칭으로 비추면 둘레 $200\ \mathrm{m}$의 닫힌 곡선이 되어 원이 최적이므로, 울타리는 담장에 중심을 둔 반원이다. $\pi\rho = 100$에서 $\rho = 31.8\ \mathrm{m}$, $A = \tfrac12\pi\rho^2 = \ell^2/2\pi = 1.59\times10^3\ \mathrm{m^2}$.
(2) $\lambda = \rho = 31.8\ \mathrm{m}$. $dA/d\ell = \ell/\pi = 31.8\ \mathrm{m}$이므로, 울타리를 1 m 늘리면 넓이가 약 $32\ \mathrm{m^2}$ 는다.

</details>

**8.** 질량 $0.50\ \mathrm{kg}$인 두 질점이 가벼운 막대 양 끝 $\pm(0.20, 0, 0.10)\ \mathrm{m}$에 붙어 있고, 막대 가운데가 원점이다. (1) 관성 텐서를 구하시오. (2) $z$축 둘레로 $\omega = 5.0\ \mathrm{rad/s}$로 돌릴 때 $\mathbf{L}$과, $\mathbf{L}$이 회전축과 이루는 각을 구하시오. (3) 주 관성 모멘트와 주축을 구하시오.

<!-- 그림 요청: 원점을 중심으로 하는 가벼운 막대의 양 끝 (0.20, 0, 0.10) m와 (−0.20, 0, −0.10) m에 질량 0.50 kg인 공 두 개가 달린 아령. x, y, z축을 그리고 막대가 xz 평면 안에서 x축과 비스듬함을 보이며, z축 둘레의 회전 화살표 ω를 표시한다. L 벡터는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathsf{I} = \begin{pmatrix}0.010 & 0 & -0.020 \\ 0 & 0.050 & 0 \\ -0.020 & 0 & 0.040\end{pmatrix}\ \mathrm{kg\cdot m^2}$ (2) $\mathbf{L} = (-0.10, 0, 0.20)\ \mathrm{kg\cdot m^2/s}$, $27^\circ$ (3) 막대 방향 0, 그에 수직인 모든 방향 $0.050\ \mathrm{kg\cdot m^2}$

(1) $r^2 = 0.050\ \mathrm{m^2}$, 두 질점이 같은 기여를 한다. $I_{11} = 2(0.5)(0.050 - 0.040) = 0.010$, $I_{22} = 2(0.5)(0.050) = 0.050$, $I_{33} = 2(0.5)(0.050 - 0.010) = 0.040$, $I_{13} = -2(0.5)(0.20)(0.10) = -0.020$.
(2) $\mathbf{L} = 5.0\times(-0.020, 0, 0.040)$. $\cos\theta = 0.20/\sqrt{0.01 + 0.04} = 0.894$, $\theta = 26.6^\circ$.
(3) 막대 위 질점들은 막대 방향 $(2, 0, 1)/\sqrt5$에 대해 관성 모멘트가 0이고, 막대에 수직인 축에 대해서는 $2m\lvert\mathbf{r}\rvert^2 = 0.050$이다. 관성 텐서 행렬의 고유값 계산($\det = 0$, 대각합 $0.10 = 0 + 0.05 + 0.05$)과 맞는다.

</details>

**9.** (1) 무한 직선 전하의 전기장 $\mathbf{E} = \dfrac{\lambda}{2\pi\varepsilon_0s}\hat{\mathbf{s}}$ ($s > 0$)와 (2) 전하 밀도 $\rho$가 균일한 무한 원통 안의 장 $\mathbf{E} = \dfrac{\rho s}{2\varepsilon_0}\hat{\mathbf{s}}$의 발산과 회전을 원통 좌표로 구하고, 가우스 법칙 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\nabla\cdot\mathbf{E} = 0$, $\nabla\times\mathbf{E} = 0$ (2) $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{E} = 0$

(1) $\frac1s\partial_s\!\left(s\cdot\frac{\lambda}{2\pi\varepsilon_0s}\right) = 0$ — 전하가 없는 곳이다. (2) $\frac1s\partial_s\!\left(\frac{\rho s^2}{2\varepsilon_0}\right) = \frac{\rho}{\varepsilon_0}$로 가우스 법칙과 일치한다. 두 경우 모두 $E_s$만 있고 $s$에만 의존하므로 회전 공식의 모든 항이 0이다.

</details>

### 융합·서술형

**10. [지구과학 연계 — 단층과 유발 지진]** 어느 지역의 수평면 안 주 변형력이 $\sigma_1 = -100\ \mathrm{MPa}$($x$ 방향), $\sigma_2 = -40\ \mathrm{MPa}$($y$ 방향)이다(누름이 음). 연직 단층면의 법선이 $x$축과 각 $\theta$를 이룬다. 단층은 $\lvert\tau\rvert > \mu\lvert\sigma_n\rvert$일 때 미끄러지며, 마찰 계수는 $\mu = 0.6$이다. (1) $\theta = 30^\circ$인 면의 $\sigma_n$, $\tau$를 구하고 미끄러지는지 판단하시오. (2) $\lvert\tau/\sigma_n\rvert$가 최대인 $\theta$와 그 값을 구하시오. (3) 지하에 물을 주입해 공극 압력 $p = 20\ \mathrm{MPa}$가 생기면 유효 변형력이 $\sigma_i + p$가 된다. 단층이 미끄러질 수 있는지 판단하고, 유체 주입이 지진을 일으킬 수 있는 까닭을 서술하시오.

<!-- 그림 요청: 수평면을 위에서 본 정사각형 암석 요소. x 방향 두 면에 크기 100 MPa의 누르는 화살표 σ₁, y 방향 두 면에 40 MPa의 누르는 화살표 σ₂. 요소를 가로지르는 연직 단층면(직선)과 그 법선 n̂을 그리고 n̂과 x축 사이의 각 θ를 표시한다. 법선·전단 성분의 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sigma_n = -85\ \mathrm{MPa}$, $\lvert\tau\rvert = 26\ \mathrm{MPa}$, 비 0.31 — 미끄러지지 않는다 (2) $\theta = 57.7^\circ$, 0.47 (3) 최대 비 0.75 > 0.6 — 미끄러질 수 있다

(1) $\hat{\mathbf{n}} = (\cos\theta, \sin\theta)$이므로 $\sigma_n = \sigma_1\cos^2\theta + \sigma_2\sin^2\theta = -75 - 10 = -85\ \mathrm{MPa}$, $\lvert\tau\rvert = \lvert\sigma_1 - \sigma_2\rvert\sin\theta\cos\theta = 60\times0.433 = 26.0\ \mathrm{MPa}$. $26.0/85 = 0.31 < 0.6$.
(2) $a = 100$, $b = 40$, $t = \tan\theta$로 두면 비는 $(a - b)t/(a + bt^2)$이고, $t = \sqrt{a/b}$에서 최대 $\dfrac{a - b}{2\sqrt{ab}} = \dfrac{60}{2\sqrt{4000}} = 0.47$. $\theta = \arctan\sqrt{2.5} = 57.7^\circ$. 어느 면도 $0.6$에 못 미쳐 단층은 안정하다.
(3) **예시 답안** 유효 주 변형력은 $-80$, $-20\ \mathrm{MPa}$가 되어 최대 비가 $\dfrac{60}{2\sqrt{1600}} = 0.75 > 0.6$이다($\theta = 63.4^\circ$ 근처의 면). 공극 압력은 전단 성분($\sigma_1 - \sigma_2$의 차이)은 그대로 두고 면을 누르는 힘만 줄여, 마찰로 붙잡혀 있던 단층을 미끄러지게 할 수 있다. 실제로 지열 발전·폐수 지하 주입 지역에서 유발 지진이 보고되는 까닭이 이것이며, 주입 전에 주 변형력의 크기와 방향, 단층의 방향을 텐서로 평가해야 한다.

**채점 포인트** ① 견인력의 법선·전단 성분 공식 ② 비의 최댓값을 미분(또는 $\tan\theta$ 치환)으로 구함 ③ 공극 압력이 법선 성분만 줄인다는 해석 ④ 미끄러짐 판정과 유발 지진의 연결

</details>

**11. [물리 연계 — 홀 효과와 반대칭 전도도]** 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$ 속에서 전하 $q$, 질량 $m$인 운반자가 운동 방정식 $m\dot{\mathbf{v}} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B}) - m\mathbf{v}/\tau$를 따른다(드루드 모형). (1) 정상 상태에서 $xy$ 평면의 전도도 텐서가 $\sigma = \dfrac{\sigma_0}{1 + b^2}\begin{pmatrix}1 & b \\ -b & 1\end{pmatrix}$ ($\sigma_0 = nq^2\tau/m$, $b = qB\tau/m$)임을 보이시오. (2) 이 텐서를 대칭·반대칭 부분으로 나누고, 반대칭 부분이 만드는 전류를 벡터곱으로 쓰시오. (3) 반대칭 부분이 줄 가열에 기여하지 않는 까닭과, 반대칭 성분이 자기장(축벡터)과 짝을 이루는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) $\mathbf{J}_\text{반대칭} = \dfrac{\sigma_0b}{1 + b^2}\,\mathbf{E}\times\hat{\mathbf{z}}$ (3) 서술

(1) $\dot{\mathbf{v}} = 0$이면 $\mathbf{v} = \mu(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ ($\mu = q\tau/m$). 성분으로 $v_x - bv_y = \mu E_x$, $bv_x + v_y = \mu E_y$이고, 풀면 $v_x = \mu(E_x + bE_y)/(1 + b^2)$, $v_y = \mu(E_y - bE_x)/(1 + b^2)$. $\mathbf{J} = nq\mathbf{v}$에서 주어진 텐서를 얻는다.
(2) 대칭 부분 $\dfrac{\sigma_0}{1 + b^2}\delta_{ij}$, 반대칭 부분 $\dfrac{\sigma_0b}{1 + b^2}\begin{pmatrix}0 & 1 \\ -1 & 0\end{pmatrix}$. 반대칭 부분이 만드는 전류는 $\dfrac{\sigma_0b}{1 + b^2}(E_y, -E_x) = \dfrac{\sigma_0b}{1 + b^2}\,\mathbf{E}\times\hat{\mathbf{z}}$로 전기장에 수직이다(⑥의 $A_{ij}a_j = (\mathbf{w}\times\mathbf{a})_i$).
(3) **예시 답안** 줄 가열 $\mathbf{J}\cdot\mathbf{E} = \sigma_{ij}E_iE_j$에서 $E_iE_j$는 대칭이므로 반대칭 부분과의 축약은 0이다. 곧 홀 전류는 전기장에 수직이라 일을 하지 않는다. 반대칭 2계 텐서는 3차원에서 축벡터 하나와 같으므로, 등방 물질에 반대칭 성분이 생기려면 방향을 정해 주는 축벡터가 필요하며 그것이 $\mathbf{B}$이다. $b \propto B$이므로 $B \to -B$이면 반대칭 부분의 부호가 바뀐다(대칭 부분은 $B^2$에만 의존한다). 이 반대칭 부분이 홀 전압을 만들고, $b$의 부호로 운반자 전하의 부호(전자·양공)를 알 수 있다.

**채점 포인트** ① 정상 상태 연립 방정식 풀이 ② 대칭·반대칭 분해와 벡터곱 표현 ③ 대칭–반대칭 축약 0으로 줄 가열 논증 ④ 반대칭 텐서–축벡터 대응과 $B$ 부호 의존성

</details>

### 실력 다지기

**12.** 반지름 $R = 5.0\ \mathrm{cm}$인 두 고리 사이에 비누막(현수면 $r = c\cosh(z/c)$)을 만들고 고리 사이 거리 $2h$를 천천히 늘린다. (1) 함수 $\cosh u/u$의 최솟값 1.509($u = 1.200$)를 이용해 막이 존재할 수 있는 최대 거리를 구하시오. (2) $2h = 6.0\ \mathrm{cm}$일 때 안정한 막의 $c$를 구하고(수치로 $c$ 두 개는 3.73 cm, 1.76 cm), 그 넓이를 원판 두 장의 넓이와 비교해 해석하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 6.6 cm (2) $c = 3.73\ \mathrm{cm}$, 넓이 약 $175\ \mathrm{cm^2}$ > 원판 $157\ \mathrm{cm^2}$

(1) $R = c\cosh(h/c)$에서 $R/h = \cosh u/u \ge 1.509$이므로 $h \le R/1.509 = 3.31\ \mathrm{cm}$, $2h \le 6.6\ \mathrm{cm}$.
(2) 허리가 굵은 $c = 3.73\ \mathrm{cm}$가 안정한 쪽이다(예제 3). $A = \pi c[2h + c\sinh(2h/c)] = 175\ \mathrm{cm^2}$, 원판 두 장 $2\pi R^2 = 157\ \mathrm{cm^2}$. 현수면이 넓이의 **국소** 극소이지만 전체 최소는 아니다. 현수면의 넓이가 원판 두 장과 같아지는 거리(골트슈미트 한계)는 $h/R \approx 0.528$, 곧 $2h \approx 5.3\ \mathrm{cm}$이고, $5.3\ \mathrm{cm} < 2h < 6.6\ \mathrm{cm}$에서 현수면은 이처럼 준안정하다. 막은 작은 흔들림에는 버티지만, 큰 교란을 받으면 넓이가 더 작은 원판 두 장으로 갈라질 수 있는 준안정 상태이다.

</details>

**13. [자료 해석]** 이방성 결정 판의 $xy$ 평면 전도도를 재려고, 판 위에서 방향 $\theta$로 전기장을 걸고 그 방향의 전류 성분 $\sigma(\theta) = \hat{\mathbf{n}}\cdot\sigma\hat{\mathbf{n}}$을 쟀다(단위 $10^4\ \mathrm{S/m}$).

| $\theta$ | $0^\circ$ | $45^\circ$ | $90^\circ$ |
|---|---|---|---|
| $\sigma(\theta)$ | 3.0 | 3.0 | 2.0 |

(1) $\sigma(\theta) = \sigma_{xx}\cos^2\theta + \sigma_{yy}\sin^2\theta + 2\sigma_{xy}\sin\theta\cos\theta$임을 보이고 $\sigma_{xx}$, $\sigma_{yy}$, $\sigma_{xy}$를 구하시오. (2) 주 전도도와 주축의 방향을 구하시오.

<!-- 그림 요청: 정사각형 결정 판을 위에서 본 모습. x, y축과 판 위에 θ = 0°, 45°, 90° 방향으로 그은 측정 방향 화살표 세 개(각각 전기장 E의 방향)를 그리고, 각 화살표 옆에 θ 값만 적는다. 주축은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sigma_{xx} = 3.0$, $\sigma_{yy} = 2.0$, $\sigma_{xy} = 0.50$ (2) $3.21$, $1.79\ (\times10^4\ \mathrm{S/m})$, 큰 값의 주축은 $x$축에서 $22.5^\circ$

(1) $\hat{\mathbf{n}} = (\cos\theta, \sin\theta)$를 $n_i\sigma_{ij}n_j$에 넣으면 주어진 식이다(대칭 텐서). $\theta = 0$, $90^\circ$에서 $\sigma_{xx}$, $\sigma_{yy}$를, $45^\circ$에서 $\tfrac12(3.0 + 2.0) + \sigma_{xy} = 3.0$으로 $\sigma_{xy} = 0.50$을 얻는다.
(2) 모어 원의 중심 2.5, 반지름 $\sqrt{0.5^2 + 0.5^2} = 0.707$이므로 주값 $3.21$, $1.79$. $\tan2\theta_\mathrm{p} = 2(0.5)/(3.0 - 2.0) = 1$, $\theta_\mathrm{p} = 22.5^\circ$. 세 방향의 측정만으로 2차원 대칭 텐서(독립 성분 3개)가 완전히 정해진다.

</details>

**14.** (1) 지표 표기로 $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$를 증명하시오. (2) 이 항등식에 진공의 패러데이 법칙 $\nabla\times\mathbf{E} = -\partial_t\mathbf{B}$와 앙페르–맥스웰 법칙 $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\partial_t\mathbf{E}$를 넣어 $\nabla\cdot(\mathbf{E}\times\mathbf{B})/\mu_0$를 정리하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) $\dfrac{1}{\mu_0}\nabla\cdot(\mathbf{E}\times\mathbf{B}) = -\dfrac{\partial}{\partial t}\left(\dfrac{\varepsilon_0E^2}{2} + \dfrac{B^2}{2\mu_0}\right) - \mathbf{J}\cdot\mathbf{E}$

(1) $\partial_i(\varepsilon_{ijk}A_jB_k) = \varepsilon_{ijk}(\partial_iA_j)B_k + \varepsilon_{ijk}A_j(\partial_iB_k)$. 첫 항은 $B_k\varepsilon_{kij}\partial_iA_j = \mathbf{B}\cdot(\nabla\times\mathbf{A})$, 둘째 항은 $\varepsilon_{ijk} = -\varepsilon_{jik}$이므로 $-A_j\varepsilon_{jik}\partial_iB_k = -\mathbf{A}\cdot(\nabla\times\mathbf{B})$.
(2) $\mathbf{B}\cdot(\nabla\times\mathbf{E}) = -\mathbf{B}\cdot\partial_t\mathbf{B} = -\partial_t(B^2/2)$, $\mathbf{E}\cdot(\nabla\times\mathbf{B}) = \mu_0\mathbf{J}\cdot\mathbf{E} + \mu_0\varepsilon_0\partial_t(E^2/2)$. 빼고 $\mu_0$로 나누면 정답의 식이다. 이것이 에너지 보존을 나타내는 포인팅 정리이며, 그 물리적 해석은 전자기학 「전자기장의 보존 법칙」에서 다룬다.

</details>

**15.** 우주선 A가 지구에 대해 $0.60c$로, 우주선 B가 A에 대해 같은 방향으로 $0.60c$로 움직인다. (1) 두 변환의 신속도를 더해 지구에 대한 B의 속력을 구하시오. (2) 상대론적 속도 덧셈 $\dfrac{u + v}{1 + uv/c^2}$와 비교하시오. (3) 신속도는 더해지는데 속력은 더해지지 않는 까닭을 회전과 견주어 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $15c/17 = 0.882c$ (2) 같다 (3) 서술

(1) $\phi = \ln2$씩이므로 합 $2\ln2 = \ln4$. $\beta = \tanh(\ln4) = \dfrac{4 - 1/4}{4 + 1/4} = \dfrac{15}{17} = 0.882$.
(2) $1.20/1.36 = 0.882$로 같다. $\tanh$의 덧셈 정리 $\tanh(\phi_1 + \phi_2) = \dfrac{\tanh\phi_1 + \tanh\phi_2}{1 + \tanh\phi_1\tanh\phi_2}$가 곧 속도 덧셈 공식이다.
(3) 같은 축 둘레의 두 회전은 각이 더해지지만 기울기 $\tan\theta$는 더해지지 않는다. 로런츠 변환은 신속도에 대한 '쌍곡선 회전'이므로 신속도가 더해지고, 속력 $\beta = \tanh\phi$는 $\phi$가 아무리 커도 1을 넘지 못한다.

</details>

### 도전

**16. [유도 — 구속 조건이 있는 변분과 양자역학]** 길이 $L$인 상자에서 $\psi(0) = \psi(L) = 0$인 실함수 $\psi$에 대해, 규격화 구속 $\int_0^L\psi^2dx = 1$ 아래 범함수 $J[\psi] = \int_0^L\psi'^2dx$를 최소로 하려 한다. (1) 라그랑주 승수 $\lambda$로 $\psi'' + \lambda\psi = 0$을 유도하고, 가능한 $\lambda$ 가운데 $J$의 최솟값과 그 함수를 구하시오. (2) 시험 함수 $\psi = x(L - x)$(규격화 전)에 대해 레일리 몫 $\int\psi'^2dx/\int\psi^2dx$를 계산해 (1)과 비교하시오. (3) $\hbar^2/2m$을 곱하면 $J$가 운동 에너지의 기댓값이 됨을 이용해, 길이 1.0 nm인 상자 속 전자의 바닥 상태 에너지($0.376\ \mathrm{eV}$)를 (2)의 시험 함수가 몇 eV로 어림하는지 구하고, 그 결과가 늘 정확한 값보다 큰 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $J_\text{min} = \pi^2/L^2$, $\psi = \sqrt{2/L}\sin(\pi x/L)$ (2) $10/L^2$ (1.3 % 큼) (3) 0.381 eV

(1) $H = \psi'^2 - \lambda\psi^2$에서 $-2\lambda\psi - 2\psi'' = 0$. 경계 조건으로 $\lambda_n = (n\pi/L)^2$, $\psi_n \propto \sin(n\pi x/L)$. 이 해에서 부분 적분하면 $J = \int\psi'^2 = -\int\psi\psi'' = \lambda\int\psi^2 = \lambda$이므로 승수가 곧 $J$의 값이고, 최솟값은 $n = 1$의 $\pi^2/L^2$이다.
(2) $\int_0^L(L - 2x)^2dx = L^3/3$, $\int_0^Lx^2(L - x)^2dx = L^5/30$. 몫 $= 10/L^2 = 1.013\,\pi^2/L^2$.
(3) $E \approx 0.376\times10/\pi^2 = 0.381\ \mathrm{eV}$. **예시 답안** 임의의 시험 함수는 고유 함수들의 겹침 $\sum c_n\psi_n$으로 쓸 수 있고, 그 몫은 $\sum\lvert c_n\rvert^2\lambda_n/\sum\lvert c_n\rvert^2$이다. 모든 $\lambda_n \ge \lambda_1$이므로 몫은 언제나 $\lambda_1$ 이상이며, 시험 함수가 바닥 상태에 가까울수록(예제 1처럼 극값 근처에서 범함수가 평평하므로) 오차가 2차로 작아진다. 이것이 양자역학 변분 원리의 수학적 뿌리이다.

**채점 포인트** ① 승수를 넣은 오일러–라그랑주 방정식 유도 ② 승수 = 고유값 = $J$의 값 확인 ③ 두 적분의 정확한 계산 ④ 고유 함수 전개로 상한임을 논증

</details>

**17. [오류 찾기]** 한 학생이 $\lvert\mathbf{A}\times\mathbf{B}\rvert^2 = A^2B^2 - (\mathbf{A}\cdot\mathbf{B})^2$을 다음과 같이 '증명'했다.

> ㉠ $\lvert\mathbf{A}\times\mathbf{B}\rvert^2 = \varepsilon_{ijk}A_jB_k\,\varepsilon_{ijk}A_jB_k$
> ㉡ $= (\delta_{jj}\delta_{kk} - \delta_{jk}\delta_{kj})A_jB_kA_jB_k$
> ㉢ $= (9 - 3)A_jB_kA_jB_k = 6A^2B^2$

(1) ㉠~㉢에서 잘못된 곳을 모두 찾고 이유를 쓰시오. (2) 올바른 증명을 쓰시오. (3) 결과를 써서 $\mathbf{L} = \mathbf{r}\times\mathbf{p}$에 대해 $L^2 = r^2p^2 - (\mathbf{r}\cdot\mathbf{p})^2$을 쓰고, 원운동에서 $L = rp$가 되는 조건을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) ㉠에서 가짜 지표를 다시 썼다, ㉡ ㉢은 그 결과 뜻이 없다 (2) 풀이 참고 (3) $\mathbf{r}\cdot\mathbf{p} = 0$

(1) ㉠: 두 인수에 같은 이름의 가짜 지표 $j$, $k$를 써서 한 항에 같은 지표가 네 번 나온다. 두 번째 인수의 가짜 지표는 다른 이름($m$, $n$)이어야 한다. ㉡: $\varepsilon\varepsilon$ 축약 공식의 지표 배치를 맞추지 않고 대입했고, ㉢: $\delta_{jj}\delta_{kk} = 9$는 맞지만 남은 $A_jB_kA_jB_k$는 정의되지 않은 식이며 결과 $6A^2B^2$은 $\mathbf{A} \parallel \mathbf{B}$일 때도 0이 아니므로 틀렸음이 분명하다.
(2) $\lvert\mathbf{A}\times\mathbf{B}\rvert^2 = \varepsilon_{ijk}A_jB_k\,\varepsilon_{imn}A_mB_n = (\delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km})A_jB_kA_mB_n = A_jA_jB_kB_k - A_jB_jA_kB_k = A^2B^2 - (\mathbf{A}\cdot\mathbf{B})^2$.
(3) $L^2 = r^2p^2 - (\mathbf{r}\cdot\mathbf{p})^2$. 원점을 중심으로 한 원운동에서는 속도가 늘 지름 방향에 수직이라 $\mathbf{r}\cdot\mathbf{p} = 0$이므로 $L = rp$이다. 지름 방향 운동량 $p_r = \mathbf{r}\cdot\mathbf{p}/r$이 있으면 $p^2 = p_r^2 + L^2/r^2$로 나뉘며, 이 분해가 중심력 문제의 유효 퍼텐셜 $L^2/2mr^2$의 출발점이다.

**채점 포인트** ① 가짜 지표 중복의 오류 지적 ② 결과의 극한 점검($\mathbf{A} \parallel \mathbf{B}$)으로 모순 확인 ③ 지표를 새로 붙인 올바른 $\varepsilon\varepsilon$ 축약 ④ 각운동량에 적용하고 $p_r$ 분해 해석

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **범함수** $J[y] = \int F(x, y, y')\,dx$의 극값 곡선은 $y \to y + \epsilon\eta$로 흔들어 $dJ/d\epsilon = 0$으로 찾고, 1차 근사와 부분 적분으로 **오일러–라그랑주 방정식** $\partial F/\partial y - \frac{d}{dx}(\partial F/\partial y') = 0$을 얻는다. 이것은 정류 조건(필요조건)이다.
- $F$에 $y$가 없으면 $\partial F/\partial y'$이, $x$가 없으면 $F - y'\partial F/\partial y'$이(**벨트라미 항등식**) 일정하다. 역학에서는 각각 보존되는 운동량과 에너지가 된다.
- **최속 강하선**은 사이클로이드(등시 곡선, $T = \pi\sqrt{a/g}$), **비누막**은 현수면 $r = c\cosh(z/c)$, 층상 매질의 광선은 $n\sin\theta = \text{일정}$을 따른다.
- 적분 구속 $\int G\,dx = \ell$이 있으면 $H = F - \lambda G$의 방정식을 푼다. 등주 문제의 답은 반지름 $\lambda$인 원, 매달린 사슬은 **현수선** $y = \lambda + c\cosh(x/c)$이다. $\lambda = dJ^*/d\ell$이다.
- 좌표축의 회전은 직교 행렬 $R$($R_{ij} = \hat{\mathbf{e}}'_i\cdot\hat{\mathbf{e}}_j$, $RR^\mathrm{T} = I$)로 쓰고, 아주 작은 회전은 $\delta\mathbf{r} = \delta\boldsymbol{\phi}\times\mathbf{r}$이다.
- **합 규약**과 $\delta_{ij}$, $\varepsilon_{ijk}$, 그리고 $\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}$로 벡터 항등식을 몇 줄에 증명한다. 대칭과 반대칭의 축약은 0이다.
- 물리량은 **변환 규칙**으로 분류한다: 스칼라 $\phi' = \phi$, 벡터 $A'_i = R_{ij}A_j$, 2계 텐서 $T'_{ij} = R_{ik}R_{jl}T_{kl}$. 반대칭 텐서는 **축벡터**와 짝을 이룬다.
- 대칭 텐서는 **주축**에서 대각이 된다. 관성 텐서 $I_{ij} = \sum m(r^2\delta_{ij} - x_ix_j)$, 변형력 $t_i = \sigma_{ij}n_j$, 변형 $\varepsilon_{ij} = \frac12(\partial_ju_i + \partial_iu_j)$, 전도도 $J_i = \sigma_{ij}E_j$가 모두 그렇다.
- 직교 곡선 좌표의 기울기·발산·회전·라플라시안은 **척도 인자** $h_i$로 한꺼번에 쓰며, 면의 넓이가 좌표에 따라 변하는 효과가 $h$의 곱으로 들어간다.
- 로런츠 변환은 불변 간격 $s^2 = \eta_{\mu\nu}x^\mu x^\nu$를 지키는 '쌍곡선 회전'이며, 신속도 $\phi$($\tanh\phi = \beta$)가 더해진다.

| 주요 식 | 쓰임 |
|---|---|
| $\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\dfrac{\partial F}{\partial y'} = 0$, $F - y'\dfrac{\partial F}{\partial y'} = \text{일정}$ | 변분 문제 |
| $x = a(\theta - \sin\theta)$, $y = a(1 - \cos\theta)$, $T = \pi\sqrt{a/g}$ | 최속 강하선 |
| $r = c\cosh(z/c)$, $y = \lambda + c\cosh(x/c)$, $c = T_0/\mu g$ | 비누막, 현수선 |
| $H = F - \lambda G$, $\lambda = dJ^*/d\ell$ | 구속 조건이 있는 변분 |
| $A'_i = R_{ij}A_j$, $T'_{ij} = R_{ik}R_{jl}T_{kl}$, $RR^\mathrm{T} = I$ | 좌표 변환 |
| $(\mathbf{A}\times\mathbf{B})_i = \varepsilon_{ijk}A_jB_k$, $\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}$ | 벡터 항등식 |
| $I_{ij} = \sum m(r^2\delta_{ij} - x_ix_j)$, $L_i = I_{ij}\omega_j$, $K = \tfrac12\omega_iI_{ij}\omega_j$ | 관성 텐서 |
| $t_i = \sigma_{ij}n_j$, $\tan2\theta_\mathrm{p} = \dfrac{2T_{12}}{T_{11} - T_{22}}$ | 변형력, 2차원 주축 |
| $\nabla\cdot\mathbf{A} = \dfrac{1}{h_1h_2h_3}\sum_i\partial_i\!\left(\dfrac{h_1h_2h_3}{h_i}A_i\right)$ | 곡선 좌표 |
| $s^2 = (ct)^2 - \lvert\mathbf{r}\rvert^2$, $\eta_{\mu\nu} = \mathrm{diag}(1, -1, -1, -1)$ | 4-벡터 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 범함수 | 함수(곡선) 전체에 수 하나를 대응시키는 규칙 $J[y]$ |
| 변분 | 함수를 $\epsilon\eta$만큼 흔들 때 범함수의 1차 변화 |
| 오일러–라그랑주 방정식 | 범함수가 정류일 조건을 나타내는 미분방정식 |
| 벨트라미 항등식 | $F$에 독립 변수가 없을 때 $F - y'\partial F/\partial y'$이 일정하다는 첫 적분 |
| 최속 강하선 | 중력 아래 가장 빨리 미끄러져 내려가는 곡선, 사이클로이드 |
| 현수선·현수면 | 매달린 사슬의 모양 $\cosh$, 그것을 돌린 최소 넓이 곡면 |
| 등주 문제 | 둘레가 정해진 곡선 가운데 넓이가 최대인 것을 찾는 문제 |
| 직교 변환(회전 행렬) | 길이와 각을 보존하는 좌표 변환, $RR^\mathrm{T} = I$ |
| 합 규약 | 한 항에 두 번 나온 지표는 더한다는 약속 |
| 레비-치비타 기호 | 순환이면 $+1$, 거꾸로면 $-1$, 겹치면 0인 완전 반대칭 기호 $\varepsilon_{ijk}$ |
| 2계 텐서 | 축을 돌릴 때 $T'_{ij} = R_{ik}R_{jl}T_{kl}$로 바뀌는 9성분 양 |
| 축벡터 | 벡터곱으로 정의되어 거울 변환에서 부호가 하나 더 붙는 벡터(각속도, 자기장) |
| 주축 | 대칭 텐서가 대각이 되는 서로 수직인 세 방향 |
| 관성 텐서 | 각속도를 각운동량으로 보내는 2계 텐서 |
| 변형력·변형 텐서 | 면의 방향에 따른 단위 넓이당 힘 / 변위 기울기의 대칭 부분 |
| 척도 인자 | 곡선 좌표 하나를 $du_i$ 바꿀 때 움직이는 길이의 계수 $h_i$ |

### 다음 단원으로

다음 단원 수학 도구 10 「복소 함수와 적분 변환」에서는 복소 해석으로 어려운 적분을 풀고, 그린 함수로 '델타 함수에 대한 응답'을 모아 선형 방정식을 푸는 법을 익힌다. 이 단원의 변분법은 고전역학 「변분 원리와 라그랑주 역학」에서 해밀턴 원리로 역학 전체를 다시 세우는 엔진이 되고, 관성 텐서와 회전 행렬은 「강체의 운동」에서 팽이와 자이로스코프를 푸는 언어가 된다. 지표 표기와 4-벡터는 전자기학의 보존 법칙과 상대론적 전기역학에서 맥스웰 방정식을 가장 짧게 쓰는 방법으로 다시 만난다.
