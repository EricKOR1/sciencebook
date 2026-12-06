# 고전역학 7. 강체의 운동 — 관성 텐서와 오일러 방정식으로 읽는 팽이·위성·행성의 회전
<!-- prev: cmech-6, uphy-4, umath-5, umath-9 -->
<!-- next: cmech-8 -->

> [!NOTE]
> **이 단원의 범위**
> - 강체의 자유도(6개)와 각속도 벡터, 강체 위 점의 속도 $\mathbf{v} = \mathbf{V} + \boldsymbol{\omega}\times\mathbf{r}$
> - 관성 텐서의 계산, 텐서 꼴의 평행축 정리, 주축과 주 관성 모멘트(대각화)
> - 각운동량 $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 와 회전 운동 에너지, $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 가 나란하지 않은 회전과 베어링이 받는 토크
> - 오일러 각과 각속도의 성분, 오일러 방정식
> - 힘을 받지 않는 대칭 팽이의 세차(몸체 원뿔과 공간 원뿔, 지구의 챈들러 요동)
> - 회전 안정성과 중간 축 정리, 에너지 소산과 최대 축 규칙
> - 무거운 대칭 팽이의 라그랑지안: 정상 세차, 장동, 잠자는 팽이, 자이로스코프

**학습 목표**

1. 강체의 자유도를 세고, 강체 위 모든 점의 속도가 한 점의 속도와 하나의 각속도 벡터 $\boldsymbol{\omega}$ 로 정해짐을 보일 수 있다.
2. 질점계와 연속체의 관성 텐서를 정의에서 적분으로 계산하고, 텐서 꼴의 평행축 정리로 기준점을 옮길 수 있다.
3. 관성 텐서의 고유값 문제를 풀어 주축과 주 관성 모멘트를 구하고, 대칭성으로 주축을 알아보며 강체를 구형·대칭·비대칭 팽이로 분류할 수 있다.
4. $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 와 $T = \tfrac12\boldsymbol{\omega}\cdot\mathsf{I}\boldsymbol{\omega}$ 로 각운동량과 에너지를 계산하고, $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 가 나란하지 않을 때 회전축이 받는 토크를 구할 수 있다.
5. 오일러 각으로 강체의 자세와 각속도를 나타내고, 회전 기준틀의 시간 미분에서 오일러 방정식을 유도하여 힘을 받지 않는 대칭 팽이와 지구의 자유 세차에 적용할 수 있다.
6. 오일러 방정식을 선형화하여 중간 축 정리를 증명하고, 에너지 타원면과 각운동량 구로 회전의 안정성을 그림으로 설명할 수 있다.
7. 무거운 대칭 팽이의 라그랑지안에서 보존량과 유효 퍼텐셜을 얻어 정상 세차·장동·잠자는 팽이의 조건을 구하고, 자이로스코프의 동작을 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 스칼라 관성 모멘트와 $\tau = I\alpha$, 자이로스코프 세차의 어림식(일반물리학 4), 질량 중심 분해(고전역학 6), 회전 기준틀의 시간 미분(고전역학 5) |
| STEP 2. 기초 다지기 | 벡터 삼중곱과 지표 표기, 실대칭 행렬의 대각화, 회전 기준틀의 시간 미분, 2계 텐서의 변환 |
| STEP 3. 핵심 개념 | 자유도와 각속도 → 관성 텐서 → 평행축 정리 → 주축 → $\mathbf{L}$·$T$ → 오일러 각 → 오일러 방정식 → 자유 대칭 팽이 → 중간 축 정리 → 무거운 팽이 → 자이로스코프 |
| STEP 4. 오개념 바로잡기 | "각운동량은 언제나 회전축 방향이다", "팽이는 회전이 중력을 이겨서 서 있다" 같은 착각 |
| STEP 5. 대학원·연구로 | 양자 회전자의 에너지 준위, 쿼터니언과 기하학적 위상(떨어지는 고양이) |
| STEP 6. 생활·산업·진로 | 위성 자세 제어, 지구 회전의 정밀 측정, 회전 기계의 밸런싱, 관성 항법 |

---

## 🗺️ 단원 들어가기

스마트폰을 손에 들고 세 방향으로 차례로 던져 올리며 돌려 보자(푹신한 침대 위에서). 화면에 수직인 축(가장 '무거운' 축)과 긴 변 축(가장 '가벼운' 축)으로 돌리면 전화기는 얌전히 같은 축으로 돌다가 떨어진다. 그런데 짧은 변 축으로 돌리면, 아무리 조심해도 전화기가 한 바퀴 도는 사이에 화면이 뒤집혀 떨어진다. 손이 서툴러서가 아니다. 1985년 우주 정거장에서 한 우주인이 나비 너트가 저절로 뒤집히기를 반복하는 것을 보고 놀랐던 것과 같은 현상이며, 뉴턴 역학만으로 정확히 예측된다.

일반물리학에서는 회전을 거의 언제나 **고정된 축** 하나로 다뤘다. 그때 관성 모멘트는 숫자 하나 $I$ 였고, $L = I\omega$ 와 $\tau = I\alpha$ 는 직선 운동의 $p = mv$, $F = ma$ 와 꼭 닮았다. 자이로스코프의 세차도 "토크가 $\mathbf{L}$ 의 방향을 옆으로 돌린다"는 어림으로 설명했다. 그러나 축이 고정되어 있지 않으면 사정이 달라진다. 비대칭인 물체는 각운동량이 회전축과 다른 방향을 가리키고, 그래서 외부 토크가 없어도 회전축 자체가 몸체 안에서 움직인다. 지구의 자전축이 지표면에 대해 약 14개월 주기로 몇 m씩 원을 그리는 것, 미식축구공이 회전하며 흔들리는 것, 미국의 첫 인공위성이 궤도에 오른 뒤 얼마 지나지 않아 긴 축으로 돌던 회전을 잃고 옆으로 굴러 버린 것이 모두 이 '축이 고정되지 않은 회전'의 결과이다.

이 단원에서는 관성을 3×3 행렬, 곧 **관성 텐서**로 다룬다. 그 행렬을 대각화하면 물체마다 고유한 세 축(주축)이 나오고, 회전 기준틀의 시간 미분을 거쳐 **오일러 방정식**이라는 세 개의 비선형 미분방정식이 나온다. 이 방정식으로 자유 회전의 안정성(앞의 전화기 실험)을 증명하고, 라그랑주 역학으로 무거운 팽이의 세차와 장동까지 풀어 본다.

```mermaid
flowchart LR
    A["강체의 자유도<br/>병진 3 + 회전 3"] --> B["각속도 벡터<br/>v = V + ω×r"]
    B --> C["관성 텐서<br/>L = Iω"]
    C --> D["평행축 정리<br/>기준점 옮기기"]
    C --> E["주축과 주 관성 모멘트<br/>대각화"]
    E --> F["회전 에너지와 L<br/>L와 ω가 어긋남"]
    B --> G["오일러 각<br/>자세의 좌표"]
    E --> H["오일러 방정식<br/>몸체 기준틀"]
    H --> I["자유 대칭 팽이<br/>챈들러 요동"]
    H --> J["중간 축 정리<br/>회전 안정성"]
    G --> K["무거운 대칭 팽이<br/>세차·장동"]
    K --> L["자이로스코프"]
    J --> M["다음 단원<br/>결합 진동과 파동"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것(앞 단원에서는 여기까지) | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「회전 운동과 각운동량」 | 고정축 회전, 스칼라 관성 모멘트 $I = \int r_\perp^2\,dm$, 평행축 정리 $I = I_\text{cm} + Md^2$, $\tau = I\alpha$, 각운동량 보존, 자이로스코프의 세차 $\Omega = Mgr/I\omega$(정성), 관성 텐서 맛보기 | 관성을 **텐서**로 다루고 텐서 꼴의 평행축 정리를 증명한다. 축이 자유로운 회전을 오일러 방정식으로 풀고, 세차 어림식이 무거운 팽이의 정확한 풀이의 '느린 세차' 극한임을 보인다 |
| 수학 도구 「선형대수」 | 고유값·고유벡터, 실대칭 행렬은 실수 고유값과 직교하는 고유벡터를 가지며 직교 행렬로 대각화된다 | 관성 텐서를 대각화해 **주축**을 구한다. 겹친 고유값(대칭 팽이)에서 주축 선택의 자유를 해석한다 |
| 수학 도구 「변분법과 텐서」 | 회전 행렬과 직교 변환, 지표 표기와 레비-치비타 기호, 2계 텐서의 변환 $\mathsf{I}' = \mathsf{R}\mathsf{I}\mathsf{R}^{\mathsf{T}}$, 주축 변환 | 변환 성질은 결과만 쓰고, 실제 물체(정육면체·판·분자)의 관성 텐서 **계산**과 회전의 **운동**에 분량을 쓴다 |
| 고전역학 「비관성 기준틀」 | 회전 기준틀에서의 시간 미분 $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}$, 원심력·코리올리 힘 | 이 관계를 **몸체에 붙은 기준틀**의 각운동량에 적용해 오일러 방정식을 얻는다 |
| 고전역학 「다입자계와 충돌·산란」 | 질량 중심 운동과 상대 운동의 분해: $\mathbf{L} = \mathbf{R}\times\mathbf{P} + \mathbf{L}'$, $T = \tfrac12MV^2 + T'$(운동 에너지 $T$ 는 일반물리학의 $K$ 와 같은 양), 질량 중심에 대해서도 $d\mathbf{L}'/dt = \boldsymbol{\tau}'_\text{외부}$ | 강체는 '입자 사이 거리가 고정된 다입자계'이다. 질량 중심에 대한 $\mathbf{L}'$ 과 $T'$ 이 회전 하나로 정리되어 $\mathsf{I}\boldsymbol{\omega}$, $\tfrac12\boldsymbol{\omega}\cdot\mathsf{I}\boldsymbol{\omega}$ 가 된다 |
| 고전역학 「변분 원리와 라그랑주 역학」 | 일반화 좌표, 순환 좌표와 보존되는 일반화 운동량, 에너지 보존 | 오일러 각을 일반화 좌표로 삼아 무거운 팽이의 라그랑지안을 쓰고 두 순환 좌표로 문제를 1차원으로 줄인다 |

### 준비 운동 (사전 진단)

**Q1.** 질량 $M$, 길이 $\ell$ 인 가는 막대의 질량 중심을 지나며 막대에 수직인 축에 대한 관성 모멘트는 $M\ell^2/12$ 이다. 막대의 한쪽 끝을 지나는 평행한 축에 대한 관성 모멘트는?

**Q2.** 행렬 $\begin{pmatrix} 3 & 1\\ 1 & 3\end{pmatrix}$ 의 고유값과 고유벡터를 구하시오.

**Q3.** 일정한 각속도 $\boldsymbol{\omega}$ 로 도는 기준틀에 붙어 있는(그 틀에서 보면 멈춰 있는) 벡터 $\mathbf{A}$ 는 관성 기준틀에서 보면 어떻게 변하는가? $d\mathbf{A}/dt$ 를 식으로 쓰시오.

**Q4.** 축이 수평인 자이로스코프의 세차 각속도 $\Omega = Mgr/(I\omega)$ 에서, 회전 각속도 $\omega$ 를 절반으로 줄이면 $\Omega$ 는 어떻게 되는가? 이 어림식이 맞으려면 어떤 조건이 필요한가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $M\ell^2/12 + M(\ell/2)^2 = M\ell^2/3$. 평행축 정리이다. 이 단원에서는 이 식을 9개 성분 모두에 대한 식으로 넓힌다.

**Q2.** 특성 방정식 $(3-\lambda)^2 - 1 = 0$ 에서 $\lambda = 4$ (고유벡터 $(1,1)/\sqrt2$), $\lambda = 2$ (고유벡터 $(1,-1)/\sqrt2$). 실대칭 행렬이라 두 고유벡터가 직교한다.

**Q3.** $d\mathbf{A}/dt = \boldsymbol{\omega}\times\mathbf{A}$. 크기는 그대로이고 방향만 $\boldsymbol{\omega}$ 둘레로 돈다. 회전 틀에서도 변하면 그 변화율을 더한다.

**Q4.** 2배가 된다. 회전 각운동량 $I\omega$ 가 세차 운동 자체가 만드는 각운동량보다 훨씬 클 때(빠른 팽이)만 맞는 어림식이다. ⑩에서 이 조건을 정확히 따진다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 벡터 삼중곱과 지표 표기 — 관성 텐서가 나오는 계산

관성 텐서는 $\mathbf{r}\times(\boldsymbol{\omega}\times\mathbf{r})$ 를 정리하는 데서 나온다. 벡터 삼중곱 공식

$$
\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}\,(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}\,(\mathbf{a}\cdot\mathbf{b})
$$

에 $\mathbf{a} = \mathbf{c} = \mathbf{r}$, $\mathbf{b} = \boldsymbol{\omega}$ 를 넣으면 $\mathbf{r}\times(\boldsymbol{\omega}\times\mathbf{r}) = r^2\boldsymbol{\omega} - \mathbf{r}\,(\mathbf{r}\cdot\boldsymbol{\omega})$ 이다. 이것을 성분으로 쓰면 지표 표기(수학 도구 「변분법과 텐서」의 합 규약: 같은 지표가 두 번 나오면 1부터 3까지 더한다)가 편하다.

$$
\begin{aligned} \big[\mathbf{r}\times(\boldsymbol{\omega}\times\mathbf{r})\big]_i &= r^2\omega_i - x_i x_j\omega_j\\ &= \left(r^2\delta_{ij} - x_ix_j\right)\omega_j \end{aligned}
$$

여기서 크로네커 델타 $\delta_{ij}$ 를 써서 $\omega_i = \delta_{ij}\omega_j$ 로 바꾼 것이 핵심 요령이다. 오른쪽 괄호가 관성 텐서의 '재료'이다.

#### 디딤 예제 1 — 삼중곱을 성분으로 확인하기

$\mathbf{r} = (1, 2, 0)$, $\boldsymbol{\omega} = (0, 0, 3)$ 일 때 $\mathbf{r}\times(\boldsymbol{\omega}\times\mathbf{r})$ 를 직접 계산과 공식으로 구하시오.

**풀이** 직접: $\boldsymbol{\omega}\times\mathbf{r} = (0\cdot0 - 3\cdot2,\ 3\cdot1 - 0\cdot0,\ 0) = (-6, 3, 0)$, $\mathbf{r}\times(-6,3,0) = (2\cdot0 - 0\cdot3,\ 0\cdot(-6) - 1\cdot0,\ 1\cdot3 - 2\cdot(-6)) = (0, 0, 15)$.
공식: $r^2 = 5$, $\mathbf{r}\cdot\boldsymbol{\omega} = 0$ 이므로 $5\boldsymbol{\omega} - \mathbf{0} = (0,0,15)$. 같다. $\boldsymbol{\omega}$ 에 수직인 평면에 놓인 질점은 각운동량이 $\boldsymbol{\omega}$ 와 나란하다. 어긋남은 $\mathbf{r}\cdot\boldsymbol{\omega} \ne 0$ 인 질점에서 생긴다.

### 디딤돌 2. 실대칭 행렬의 대각화 — 주축을 찾는 도구

수학 도구 「선형대수」에서 익힌 결과를 정리한다. 실대칭 행렬 $\mathsf{A}$ ($A_{ij} = A_{ji}$)는

- 고유값이 모두 실수이고,
- 서로 다른 고유값의 고유벡터는 직교하며, 고유값이 겹치면 그 고유 공간 안에서 직교하는 벡터를 마음대로 고를 수 있고,
- 정규 직교 고유벡터를 열로 모은 직교 행렬 $\mathsf{Q}$ 로 $\mathsf{Q}^{\mathsf{T}}\mathsf{A}\mathsf{Q} = \mathrm{diag}(\lambda_1, \lambda_2, \lambda_3)$ 로 대각화된다.

또 대각합과 행렬식은 기저를 바꿔도 변하지 않으므로 $\mathrm{tr}\,\mathsf{A} = \lambda_1+\lambda_2+\lambda_3$, $\det\mathsf{A} = \lambda_1\lambda_2\lambda_3$ 이다. 고유값을 구한 뒤 이 두 식으로 검산하는 습관을 들이자.

#### 디딤 예제 2 — 3×3 대칭 행렬

$\mathsf{A} = \begin{pmatrix} 2 & -1 & 0\\ -1 & 2 & 0\\ 0 & 0 & 4\end{pmatrix}$ 의 고유값과 고유벡터를 구하시오.

**풀이** 셋째 행·열이 나머지와 섞이지 않으므로 $\hat{\mathbf{z}}$ 가 고유벡터이고 고유값은 4이다. 남은 2×2 부분은 $(2-\lambda)^2 - 1 = 0$ 에서 $\lambda = 1$ (고유벡터 $(1,1,0)/\sqrt2$), $\lambda = 3$ ($(1,-1,0)/\sqrt2$). 검산: $1+3+4 = 8 = \mathrm{tr}\,\mathsf{A}$, $1\cdot3\cdot4 = 12 = \det\mathsf{A} = 4(4-1)$. **블록으로 갈라지는 행렬은 블록마다 따로 대각화한다**는 것이 대칭성 있는 물체의 관성 텐서에서 늘 쓰는 요령이다.

### 디딤돌 3. 회전 기준틀의 시간 미분 — 몸체에 올라타서 보기

고전역학 「비관성 기준틀」에서 유도한 관계를 쓴다. 그 단원의 '회전' 기준틀을 강체에 붙이면 '몸체' 기준틀이 된다. 각속도 $\boldsymbol{\omega}$ 로 도는 몸체 기준틀에서 본 변화율을 $(d\mathbf{A}/dt)_\text{몸체}$ 라 하면, 관성 기준틀(공간)에서 본 변화율은

$$
\left(\frac{d\mathbf{A}}{dt}\right)_\text{공간} = \left(\frac{d\mathbf{A}}{dt}\right)_\text{몸체} + \boldsymbol{\omega}\times\mathbf{A}
$$

이다. 기저 벡터 $\hat{\mathbf{e}}_i$ 가 몸체와 함께 돌아 $d\hat{\mathbf{e}}_i/dt = \boldsymbol{\omega}\times\hat{\mathbf{e}}_i$ 이고, $\mathbf{A} = A_i\hat{\mathbf{e}}_i$ 를 미분하면 $\dot A_i\hat{\mathbf{e}}_i + A_i\,\boldsymbol{\omega}\times\hat{\mathbf{e}}_i$ 가 되는 것이 이 식의 전부이다. 이 식은 $\boldsymbol{\omega}$ 가 시간에 따라 변해도 그 순간의 $\boldsymbol{\omega}$ 로 성립한다. 특히 $\mathbf{A} = \boldsymbol{\omega}$ 이면 $\boldsymbol{\omega}\times\boldsymbol{\omega} = 0$ 이라 **각가속도는 어느 틀에서 보아도 같다.**

#### 디딤 예제 3 — 회전하는 원판 위 화살표

수평면에서 $\Omega = 2.0\ \mathrm{rad/s}$ 로 도는 원판 위에, 원판에 대해 멈춰 있는 길이 0.50 m 의 수평 화살표가 있다. 공간에서 본 화살표 끝의 변화율의 크기는?

**풀이** 몸체에서의 변화율이 0이므로 $\lvert d\mathbf{A}/dt\rvert = \lvert\boldsymbol{\Omega}\times\mathbf{A}\rvert = 2.0\times0.50 = 1.0\ \mathrm{m/s}$. 방향은 화살표에 수직인 수평 방향이다. 단원 끝의 오일러 방정식에서 $\mathbf{A}$ 자리에 각운동량 $\mathbf{L}$ 이 들어간다.

### 디딤돌 4. 2계 텐서의 변환 — 좌표축을 돌리면 성분이 어떻게 바뀌나

수학 도구 「변분법과 텐서」에서 정리한 대로, 좌표축을 직교 행렬 $\mathsf{R}$ 로 돌리면 벡터의 성분은 $v'_i = R_{ij}v_j$, 2계 텐서의 성분은

$$
T'_{ij} = R_{ik}R_{jl}T_{kl}, \qquad \mathsf{T}' = \mathsf{R}\,\mathsf{T}\,\mathsf{R}^{\mathsf{T}}
$$

로 바뀐다. 물리 법칙 $L_i = I_{ij}\omega_j$ 가 어느 좌표계에서나 같은 꼴을 가지려면 $\mathsf{I}$ 가 바로 이렇게 변환되어야 한다. 대각화는 '$\mathsf{T}'$ 이 대각이 되는 $\mathsf{R}$ 을 고르는 일'이다.

#### 디딤 예제 4 — 축을 45° 돌리기

$xy$ 평면에서 $\mathsf{T} = \begin{pmatrix} 2 & -1\\ -1 & 2\end{pmatrix}$ 이다. 축을 $z$ 축 둘레로 $45^\circ$ 돌린 좌표계 ($\mathsf{R} = \tfrac{1}{\sqrt2}\begin{pmatrix} 1 & 1\\ -1 & 1\end{pmatrix}$)에서 성분을 구하시오.

**풀이** $\mathsf{R}\mathsf{T} = \tfrac{1}{\sqrt2}\begin{pmatrix} 1 & 1\\ -3 & 3\end{pmatrix}$, $\mathsf{R}\mathsf{T}\mathsf{R}^{\mathsf{T}} = \tfrac12\begin{pmatrix} 1 & 1\\ -3 & 3\end{pmatrix}\begin{pmatrix} 1 & -1\\ 1 & 1\end{pmatrix} = \begin{pmatrix} 1 & 0\\ 0 & 3\end{pmatrix}$. 새 축 $x'$ 은 원래의 $(1,1)/\sqrt2$ 방향이다. 디딤 예제 2의 고유값·고유벡터와 같은 결과로, 대각화가 곧 '좌표축 돌리기'임을 보여 준다.

---

## STEP 3. 📘 핵심 개념

### ① 강체의 자유도와 각속도 벡터

#### 강체란 무엇이고 자유도는 몇 개인가

**강체(rigid body)** 는 어떤 운동을 해도 모든 입자 사이의 거리가 변하지 않는 물체의 이상화이다. 실제 물체는 조금씩 변형되지만, 변형에 드는 시간 규모와 에너지가 관심 있는 운동보다 훨씬 작거나 크면 강체로 다룰 수 있다(지구는 하루 자전에는 강체로, 챈들러 요동의 주기에는 탄성체로 보아야 한다는 것을 ⑧에서 본다).

$N$ 개의 입자는 $3N$ 개의 좌표를 갖지만, 강체에서는 이 좌표가 거의 모두 구속된다. 일직선 위에 있지 않은 세 점 A, B, C 의 위치를 정하면 나머지 점의 위치는 이 세 점까지의 거리로 모두 정해진다. 세 점의 좌표 9개에 거리 조건 $\overline{AB}, \overline{BC}, \overline{CA}$ = 일정 3개가 걸리므로 **강체의 자유도는 6** 이다. 보통 질량 중심의 위치 3개와 자세를 정하는 각 3개로 나눈다.

자세의 세 각은 몸체에 붙인 직교 좌표축(**몸체 축**) $\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3$ 이 공간 축 $\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}}$ 에 대해 어떻게 돌아가 있는지를 나타낸다. 그 관계는 회전 행렬 $\mathsf{R}$ (9개 성분)로 쓰는데, 직교 조건 $\mathsf{R}^{\mathsf{T}}\mathsf{R} = \mathsf{1}$ 이 독립 조건 6개를 주어 독립 변수는 3개가 남는다. 이 셋을 고르는 표준 방법이 ⑥의 **오일러 각**이다.

#### 각속도 벡터는 하나뿐이다

**샬 정리(Chasles' theorem)**: 강체의 임의의 변위는 한 점의 평행 이동과 그 점을 지나는 축 둘레의 회전의 합으로 나타낼 수 있다. 짧은 시간 $dt$ 동안의 변위에 이것을 적용하면, 기준점 A 의 속도를 $\mathbf{V}_A$ 라 할 때 강체 위의 모든 점 P 의 속도는

$$
\mathbf{v}_P = \mathbf{V}_A + \boldsymbol{\omega}\times\mathbf{r}_{AP}
$$

이다. 이 식이 강체 운동학의 전부이다. 그런데 기준점을 다른 점 B 로 바꾸면 각속도가 달라지지 않을까? $\mathbf{v}_P = \mathbf{V}_B + \boldsymbol{\omega}'\times\mathbf{r}_{BP}$ 라 하고, $\mathbf{V}_B = \mathbf{V}_A + \boldsymbol{\omega}\times\mathbf{r}_{AB}$, $\mathbf{r}_{AP} = \mathbf{r}_{AB} + \mathbf{r}_{BP}$ 를 넣으면

$$
\begin{aligned}
\mathbf{V}_A + \boldsymbol{\omega}\times\mathbf{r}_{AB} + \boldsymbol{\omega}\times\mathbf{r}_{BP} &= \mathbf{V}_A + \boldsymbol{\omega}\times\mathbf{r}_{AB} + \boldsymbol{\omega}'\times\mathbf{r}_{BP}\\
\Rightarrow\ (\boldsymbol{\omega} - \boldsymbol{\omega}')\times\mathbf{r}_{BP} &= 0
\end{aligned}
$$

가 모든 P 에 대해 성립해야 하므로 $\boldsymbol{\omega}' = \boldsymbol{\omega}$ 이다. **기준점은 마음대로 골라도 각속도 벡터는 하나로 정해진다.** 그래서 '강체의 각속도'라는 말이 뜻을 갖는다. 바뀌는 것은 기준점의 속도뿐이다.

#### 각속도는 더할 수 있지만 유한 회전은 더할 수 없다

책을 $x$ 축 둘레로 $90^\circ$ 돌린 다음 $y$ 축 둘레로 $90^\circ$ 돌린 결과와, 순서를 바꾼 결과는 다르다(직접 해 보자). 유한 회전은 교환되지 않으므로 '회전각 벡터'는 벡터가 아니다. 그러나 아주 작은 회전 $d\boldsymbol{\phi}$ 는 $\mathbf{r} \to \mathbf{r} + d\boldsymbol{\phi}\times\mathbf{r}$ 이고, 두 개를 잇따라 하면 2차 항을 버린 범위에서

$$
\mathbf{r} \to \mathbf{r} + (d\boldsymbol{\phi}_1 + d\boldsymbol{\phi}_2)\times\mathbf{r}
$$

로 순서와 무관하다. 따라서 $\boldsymbol{\omega} = d\boldsymbol{\phi}/dt$ 는 진짜 벡터이고, 여러 회전이 겹친 운동의 각속도는 **벡터 합**이다. 굴러가며 방향을 트는 바퀴, 세차하며 도는 팽이의 각속도를 이렇게 구한다.

<!-- 그림 요청: 유한 회전의 비교환성. 직육면체 책(앞표지에 "A" 글자) 두 줄 그림. 윗줄: 처음 → x축 둘레 +90° → y축 둘레 +90°. 아랫줄: 처음 → y축 둘레 +90° → x축 둘레 +90°. 오른쪽 끝의 최종 자세가 서로 다름(표지 "A" 의 방향이 다르게 보임)을 표시. 공간 축 x(오른쪽), y(안쪽), z(위)를 각 칸 왼쪽 아래에 작게 그린다. -->

#### 예제 1 — 굽은 길을 도는 자동차 바퀴의 각속도

반지름 0.30 m 의 바퀴를 단 자동차가 반지름 50 m 의 굽은 길을 20 m/s 로 돈다(위에서 보아 시계 반대 방향). 바퀴의 각속도 벡터의 크기와, 그것이 수평 바퀴축에서 기울어진 각을 구하시오.

**풀이**
① 바퀴는 차축 둘레로 $\omega_s = v/R = 20/0.30 = 66.7\ \mathrm{rad/s}$ 로 돈다(수평 방향).
② 차 전체가 연직축 둘레로 $\Omega = v/\rho = 20/50 = 0.40\ \mathrm{rad/s}$ 로 방향을 튼다(연직 위 방향).
③ 각속도는 벡터 합이다. 두 성분이 수직이므로 $\lvert\boldsymbol{\omega}\rvert = \sqrt{66.7^2 + 0.40^2} = 66.67\ \mathrm{rad/s}$, 기울기 $\arctan(0.40/66.7) = 0.34^\circ$.

**점검** $\Omega \ll \omega_s$ 이므로 크기는 거의 그대로이고 방향만 조금 기운다. 그러나 이 작은 연직 성분이 바퀴의 큰 각운동량 $I\omega_s$ 의 **방향**을 계속 돌리므로, 차축은 $\Omega\,I\omega_s$ 크기의 토크를 바퀴에 주어야 한다(⑪의 자이로 토크).

#### ✔ 바로 확인

1. (O/X) 강체의 각속도는 기준점을 질량 중심으로 잡느냐 한 꼭짓점으로 잡느냐에 따라 달라진다.
2. 빈칸: 일직선 위에 있지 않은 세 점의 좌표 9개에 거리 조건 3개가 걸리므로 강체의 자유도는 (    )이다.
3. 미끄러지지 않고 구르는 바퀴(반지름 $R$, 질량 중심 속도 $V$)의 맨 위 점의 속도를 $\mathbf{v} = \mathbf{V} + \boldsymbol{\omega}\times\mathbf{r}$ 로 구하시오.

<details>
<summary>정답</summary>

1. X — 기준점의 속도만 달라지고 $\boldsymbol{\omega}$ 는 하나로 정해진다.
2. 6 — 병진 3 + 회전 3.
3. $2V$ (앞쪽) — $\lvert\boldsymbol{\omega}\times\mathbf{r}\rvert = (V/R)R = V$ 가 맨 위에서 $\mathbf{V}$ 와 같은 방향이다.

</details>

### ② 관성 텐서 — 관성은 숫자가 아니라 행렬이다

#### 각운동량에서 관성 텐서로

강체 위의 한 점 O 를 고정점(또는 질량 중심)으로 잡고, O 에 대한 각운동량을 구하자. O 에서 질점 $\alpha$ 까지의 위치를 $\mathbf{r}_\alpha$ 라 하면 O 에 대한 속도는 $\boldsymbol{\omega}\times\mathbf{r}_\alpha$ 이므로

$$
\mathbf{L} = \sum_\alpha m_\alpha\,\mathbf{r}_\alpha\times(\boldsymbol{\omega}\times\mathbf{r}_\alpha)
$$

이다. 디딤돌 1의 삼중곱 공식으로 성분을 쓰면

$$
L_i = \sum_\alpha m_\alpha\left(r_\alpha^2\delta_{ij} - x_{\alpha i}x_{\alpha j}\right)\omega_j \equiv I_{ij}\,\omega_j
$$

이 된다. 계수 9개의 묶음

$$
\begin{aligned} I_{ij} &= \sum_\alpha m_\alpha\left(r_\alpha^2\delta_{ij} - x_{\alpha i}x_{\alpha j}\right)\\ \Longrightarrow\ I_{ij} &= \int\left(r^2\delta_{ij} - x_ix_j\right)\rho\,dV \end{aligned}
$$

를 O 에 대한 **관성 텐서(inertia tensor)** $\mathsf{I}$ 라 하고, $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 로 쓴다. 행렬로 펼치면

$$
\mathsf{I} = \begin{pmatrix}
\int(y^2+z^2)\,dm & -\int xy\,dm & -\int xz\,dm\\
-\int xy\,dm & \int(z^2+x^2)\,dm & -\int yz\,dm\\
-\int xz\,dm & -\int yz\,dm & \int(x^2+y^2)\,dm
\end{pmatrix}
$$

이다. 대각 성분 $I_{xx} = \int(y^2+z^2)\,dm$ 은 $x$ 축까지 거리의 제곱을 더한 것, 곧 일반물리학에서 배운 $x$ 축에 대한 **관성 모멘트**이다. 비대각 성분의 음수 $-I_{xy} = \int xy\,dm$ 은 **관성곱(product of inertia)** 이라 한다(비대각 성분 $I_{xy}$ 자체를 관성곱이라 부르는 책도 있다. 수학 도구 「변분법과 텐서」가 그렇게 썼으니 부호에 주의한다. 텐서 성분 $I_{xy} = -\int xy\,dm$ 은 어느 쪽이든 같다). 관성곱은 질량이 $xy$ 평면의 1·3사분면과 2·4사분면 가운데 어느 쪽에 치우쳤는지를 잰다. 대칭인 물체를 대칭면에 맞춰 놓으면 $xy$ 의 양수 기여와 음수 기여가 상쇄되어 관성곱이 0이 된다.

몇 가지 성질을 정리한다.

| 성질 | 내용 | 까닭 |
|---|---|---|
| 대칭성 | $I_{ij} = I_{ji}$ | 정의에서 $x_ix_j = x_jx_i$ |
| 양의 정부호 | 대각 성분 > 0, 고유값 ≥ 0 | 거리 제곱의 합 |
| 삼각 부등식 | $I_{xx} + I_{yy} \ge I_{zz}$ | $I_{xx}+I_{yy}-I_{zz} = 2\int z^2\,dm \ge 0$ |
| 판의 수직축 정리 | 얇은 판($z = 0$)에서 $I_{zz} = I_{xx} + I_{yy}$ | 위 식에서 $z = 0$ |
| 기준점 의존 | O 를 바꾸면 성분이 바뀐다 | ③의 평행축 정리 |
| 좌표축 의존 | 축을 돌리면 $\mathsf{I}' = \mathsf{R}\mathsf{I}\mathsf{R}^{\mathsf{T}}$ | 디딤돌 4 |

> [!IMPORTANT]
> $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 는 $\mathbf{L}$ 의 각 성분이 $\boldsymbol{\omega}$ 의 **세 성분 모두**에 의존한다는 뜻이다. $z$ 축 둘레로만 돌아도($\boldsymbol{\omega} = \omega\hat{\mathbf{z}}$) $L_x = I_{xz}\omega$, $L_y = I_{yz}\omega$ 가 0이 아닐 수 있다. 일반물리학의 $L = I\omega$ 는 회전축이 주축(④)일 때의 특수한 경우이다.

#### 예제 2 — 균일한 정육면체의 꼭짓점에 대한 관성 텐서

질량 $M$, 한 변 $a$ 인 균일한 정육면체가 $0 \le x, y, z \le a$ 를 차지한다. 원점(꼭짓점)에 대한 관성 텐서를 구하시오. $M = 0.80\ \mathrm{kg}$, $a = 0.10\ \mathrm{m}$ 이면 각 성분은 얼마인가?

**풀이**
① 밀도 $\rho = M/a^3$. 대각 성분은
$$
\begin{aligned} I_{xx} &= \rho\int_0^a\!\!\int_0^a\!\!\int_0^a (y^2+z^2)\,dx\,dy\,dz\\ &= \rho\cdot a\cdot 2\cdot\frac{a^3}{3}\cdot a = \frac23Ma^2 \end{aligned}
$$
($\int_0^a\!\int_0^a y^2\,dy\,dz = a^4/3$ 이고 $z^2$ 항도 같다.)
② 관성곱은
$$
\begin{aligned} I_{xy} &= -\rho\int_0^a\!\!\int_0^a\!\!\int_0^a xy\,dx\,dy\,dz\\ &= -\rho\cdot\frac{a^2}{2}\cdot\frac{a^2}{2}\cdot a = -\frac14Ma^2 \end{aligned}
$$
③ 대칭성으로 세 축이 같은 역할을 하므로
$$
\mathsf{I} = Ma^2\begin{pmatrix} 2/3 & -1/4 & -1/4\\ -1/4 & 2/3 & -1/4\\ -1/4 & -1/4 & 2/3\end{pmatrix}
$$
④ $Ma^2 = 8.0\times10^{-3}\ \mathrm{kg\cdot m^2}$ 이므로 대각 성분 $5.33\times10^{-3}$, 비대각 성분 $-2.00\times10^{-3}\ \mathrm{kg\cdot m^2}$.

**점검** 대각 성분 $\tfrac23Ma^2$ 은 모서리를 축으로 하는 관성 모멘트이다. 질량 중심 축에 대한 $\tfrac16Ma^2$ 에 평행축 정리($d^2 = a^2/2$)를 쓴 $\tfrac16 + \tfrac12 = \tfrac23$ 과 맞는다. 비대각 성분이 0이 아닌 것은 질량이 모두 제1팔분공간에 몰려 $xy > 0$ 인 쪽에만 있기 때문이다.

<!-- 그림 요청: 정육면체(한 변 a)를 원점 꼭짓점 O 에 두고 x, y, z 축을 세 모서리 방향으로 그린 등각 투영도. 원점에서 맞은편 꼭짓점 (a,a,a) 로 가는 몸체 대각선을 점선으로, 원점에서 x축 모서리 방향을 굵은 화살표 ω 로 표시. 옆에 관성 텐서 행렬 Ma²[[2/3,−1/4,−1/4],[−1/4,2/3,−1/4],[−1/4,−1/4,2/3]] 을 적는다. -->

#### ✔ 바로 확인

1. (O/X) 관성 텐서의 대각 성분은 음수가 될 수 있다.
2. 빈칸: $xy$ 평면에 놓인 얇은 판에서 $I_{zz} = $ (    ) $+$ (    ).
3. 질량 $m$ 인 질점 하나가 $(0, b, b)$ 에 있다. 원점에 대한 $I_{xx}$ 와 $I_{yz}$ 는?

<details>
<summary>정답</summary>

1. X — 거리 제곱의 적분이므로 언제나 양수이다(비대각 성분은 음수·양수 모두 가능).
2. $I_{xx}$, $I_{yy}$ — 수직축 정리.
3. $I_{xx} = m(b^2+b^2) = 2mb^2$, $I_{yz} = -m\,b\cdot b = -mb^2$.

</details>

### ③ 평행축 정리 — 기준점을 옮기는 법

관성 텐서는 기준점에 따라 달라진다. 질량 중심 C 에 대한 관성 텐서 $I^\text{cm}_{ij}$ 를 알 때, C 에서 $\mathbf{d}$ 만큼 떨어진 점 O 에 대한 텐서를 구하자. O 에서 본 위치는 $\mathbf{r}_\alpha = \mathbf{d} + \mathbf{r}'_\alpha$ ($\mathbf{r}'_\alpha$ 는 C 에서 본 위치)이고, 질량 중심의 정의에서 $\sum_\alpha m_\alpha\mathbf{r}'_\alpha = 0$ 이다.

$$
\begin{aligned}
I_{ij} &= \sum_\alpha m_\alpha\Big[(\mathbf{d}+\mathbf{r}'_\alpha)^2\delta_{ij}\\ &\qquad - (d_i + x'_{\alpha i})(d_j + x'_{\alpha j})\Big]\\
&= I^\text{cm}_{ij} + M\left(d^2\delta_{ij} - d_id_j\right)\\ &\quad + 2\delta_{ij}\,\mathbf{d}\cdot\textstyle\sum_\alpha m_\alpha\mathbf{r}'_\alpha\\ &\quad - d_i\textstyle\sum_\alpha m_\alpha x'_{\alpha j} - d_j\textstyle\sum_\alpha m_\alpha x'_{\alpha i}
\end{aligned}
$$

마지막 두 줄은 질량 중심의 정의 $\sum_\alpha m_\alpha\mathbf{r}'_\alpha = 0$ 때문에 모두 0이다. 따라서

$$
\boxed{\,I_{ij}(\mathrm{O}) = I^\text{cm}_{ij} + M\left(d^2\delta_{ij} - d_id_j\right)\,}
$$

이다. 둘째 항은 질량 $M$ 이 모두 질량 중심에 모인 질점 하나의 관성 텐서이다. 대각 성분만 보면 $I_{xx} = I^\text{cm}_{xx} + M(d_y^2 + d_z^2)$ 로 일반물리학의 평행축 정리와 같고, 새로 생긴 것은 **관성곱의 이동** $I_{xy} = I^\text{cm}_{xy} - Md_xd_y$ 이다. 정육면체에 적용하면 $I^\text{cm} = \tfrac16Ma^2\,\mathsf{1}$, $\mathbf{d} = (a/2, a/2, a/2)$ 에서 대각 $\tfrac16 + \tfrac12 = \tfrac23$, 비대각 $0 - \tfrac14 = -\tfrac14$ (단위 $Ma^2$)로 예제 2를 적분 없이 다시 얻는다.

> [!WARNING]
> 평행축 정리는 **질량 중심**과 다른 점 사이에서만 이 꼴이다. 질량 중심이 아닌 두 점 A, B 사이를 옮길 때는 A → C → B 로 두 번 쓴다. A 에서 B 로 바로 $M(d^2\delta_{ij} - d_id_j)$ 를 더하면 틀린다.

#### 예제 3 — 원기둥의 밑면 가장자리에 대한 관성 텐서

질량 2.0 kg, 반지름 $R = 0.050\ \mathrm{m}$, 높이 $h = 0.20\ \mathrm{m}$ 인 균일한 원기둥의 대칭축을 $z$ 축으로 잡는다. 질량 중심에 대한 주 관성 모멘트는 $I_1 = I_2 = \tfrac{1}{12}M(3R^2 + h^2)$, $I_3 = \tfrac12MR^2$ 이다. 밑면 가장자리의 점 O (질량 중심에서 $\mathbf{d} = (R, 0, -h/2)$)에 대한 관성 텐서를 구하시오.

**풀이**
① $I_1 = \tfrac{1}{12}(2.0)(3\times0.0025 + 0.040) = 7.92\times10^{-3}$, $I_3 = \tfrac12(2.0)(0.0025) = 2.50\times10^{-3}\ \mathrm{kg\cdot m^2}$.
② $d^2 = 0.0025 + 0.010 = 0.0125\ \mathrm{m^2}$. 이동 항 $M(d^2\delta_{ij} - d_id_j)$ 는
$$
\begin{aligned} M\left(d^2\delta_{ij} - d_id_j\right) &= 2.0\begin{pmatrix} 0.0100 & 0 & 0.0050\\ 0 & 0.0125 & 0\\ 0.0050 & 0 & 0.0025\end{pmatrix}\\ &= \begin{pmatrix} 0.020 & 0 & 0.010\\ 0 & 0.025 & 0\\ 0.010 & 0 & 0.005\end{pmatrix} \end{aligned}
$$
(대각은 $d^2 - d_i^2$: $0.0125-0.0025$, $0.0125$, $0.0125-0.0100$. 비대각은 $-d_xd_z = -(0.050)(-0.10) = +0.0050$)
③ 더하면 (단위 $\mathrm{kg\cdot m^2}$)
$$
\mathsf{I}(\mathrm{O}) = \begin{pmatrix} 0.0279 & 0 & 0.0100\\ 0 & 0.0329 & 0\\ 0.0100 & 0 & 0.0075\end{pmatrix}
$$

**점검** $\mathbf{d}$ 가 $xz$ 평면에 있으므로 $y$ 와 섞이는 관성곱은 0이고, $y$ 축은 여전히 주축이다. $xz$ 블록은 비대각 성분이 있어 축을 기울여야 대각이 된다(④의 연습 문제로 남긴다). 원기둥을 밑면 가장자리로 세워 굴리는 동전 돌리기에서 이 텐서가 쓰인다.

#### ✔ 바로 확인

1. (O/X) 평행축 정리에 따르면 질량 중심을 지나는 축에 대한 관성 모멘트가 같은 방향의 모든 평행한 축 가운데 가장 작다.
2. 질량 중심에 대한 관성곱이 모두 0인 물체를 $\mathbf{d} = (d, d, 0)$ 인 점으로 옮기면 $I_{xy}$ 는?
3. 질량 $M$, 반지름 $R$ 인 균일한 구의 표면 위 한 점(질량 중심에서 $+z$ 방향)에 대한 관성 텐서는?

<details>
<summary>정답</summary>

1. O — 대각 성분에 더해지는 $M(d^2 - d_i^2) \ge 0$ 이다.
2. $-Md^2$
3. $\mathrm{diag}\left(\tfrac75, \tfrac75, \tfrac25\right)MR^2$ — $\tfrac25MR^2\mathsf{1} + M(R^2\mathsf{1} - R^2\hat{\mathbf{z}}\hat{\mathbf{z}})$.

</details>

### ④ 주축과 주 관성 모멘트 — 관성 텐서의 대각화

#### 고유값 문제로서의 주축

관성 텐서는 실대칭 행렬이므로(디딤돌 2) 언제나 직교하는 세 고유벡터를 가진다.

$$
\mathsf{I}\,\hat{\mathbf{e}}_k = I_k\,\hat{\mathbf{e}}_k \qquad (k = 1, 2, 3), \qquad \det(\mathsf{I} - \lambda\mathsf{1}) = 0
$$

이 세 방향을 **주축(principal axes)**, 고유값 $I_1, I_2, I_3$ 을 **주 관성 모멘트(principal moments of inertia)** 라 한다. 주축을 좌표축으로 잡으면(디딤돌 4의 축 돌리기) 관성 텐서는 대각이 되고 관성곱이 모두 사라진다.

$$
\begin{aligned} \mathsf{I} &= \begin{pmatrix} I_1 & 0 & 0\\ 0 & I_2 & 0\\ 0 & 0 & I_3\end{pmatrix}\\ \mathbf{L} &= I_1\omega_1\hat{\mathbf{e}}_1 + I_2\omega_2\hat{\mathbf{e}}_2 + I_3\omega_3\hat{\mathbf{e}}_3 \end{aligned}
$$

물리적 뜻은 분명하다. **주축 둘레로 돌 때, 그리고 그때만 $\mathbf{L}$ 이 $\boldsymbol{\omega}$ 와 나란하다.** 주축이 몸체에 붙어 있으므로 몸체 축을 주축으로 잡으면 $\mathsf{I}$ 가 시간에 따라 변하지 않는 상수 대각 행렬이 된다. 이것이 ⑦에서 오일러 방정식을 몸체 기준틀에서 쓰는 까닭이다. (텐서의 변환 성질과 주축 변환의 일반론은 수학 도구 「변분법과 텐서」에서 다룬다.)

#### 대칭성으로 주축 알아보기

계산하기 전에 대칭성으로 주축을 찾을 수 있는 경우가 많다.

- 물체가 어떤 평면에 대해 거울 대칭이면 그 평면에 **수직인 방향이 주축**이다(그 평면을 $xy$ 로 잡으면 $z \to -z$ 대칭으로 $I_{xz} = I_{yz} = 0$).
- 물체가 어떤 축 둘레로 $360^\circ/n$ ($n \ge 2$) 회전 대칭이면 그 축이 주축이고, $n \ge 3$ 이면 그 축에 수직인 모든 방향이 같은 주 관성 모멘트를 갖는다(축퇴).

주 관성 모멘트가 겹치는 정도로 강체를 분류한다.

| 분류 | 주 관성 모멘트 | 예 | 주축의 선택 |
|---|---|---|---|
| 구형 팽이(spherical top) | $I_1 = I_2 = I_3$ | 균일한 구·정육면체(질량 중심), 메테인 분자 | 어느 방향이든 주축 |
| 대칭 팽이(symmetric top) | $I_1 = I_2 \ne I_3$ | 원판, 원기둥, 팽이, 지구, 암모니아 분자 | 대칭축 + 수직 평면 안의 아무 두 방향 |
| 비대칭 팽이(asymmetric top) | 모두 다름 | 책, 스마트폰, 물 분자 | 세 축이 하나로 정해짐 |
| 회전자(rotor) | $I_3 = 0$, $I_1 = I_2$ | 이원자·선형 분자(질점 모형) | 분자축 + 수직 방향 |

대칭 팽이에서 $I_3 > I_1$ 이면 **납작한(oblate)** 팽이(원판, 지구), $I_3 < I_1$ 이면 **길쭉한(prolate)** 팽이(미식축구공, 연필)라 한다. 정육면체가 질량 중심에 대해 구형 팽이라는 것은 의외일 수 있는데, $\mathrm{tr}$ 만으로 정해지는 $\tfrac16Ma^2\mathsf{1}$ 에서 확인된다. 세 4중 대칭축을 가진 물체의 관성 텐서는 단위 행렬의 상수배일 수밖에 없다.

#### 예제 4 — 정육면체 꼭짓점에 대한 주축

예제 2의 관성 텐서를 대각화하시오.

**풀이**
① $\mathsf{I} = Ma^2\left(\tfrac{11}{12}\mathsf{1} - \tfrac14\mathsf{J}\right)$ 로 쓸 수 있다. 여기서 $\mathsf{J}$ 는 모든 성분이 1인 행렬이다(대각: $\tfrac{11}{12} - \tfrac14 = \tfrac23$).
② $\mathsf{J}$ 의 고유값은 $(1,1,1)/\sqrt3$ 방향으로 3, 그에 수직인 평면의 모든 벡터에 대해 0이다.
③ 따라서 몸체 대각선 방향 $\hat{\mathbf{e}}_1 = (1,1,1)/\sqrt3$ 에서 $I_1 = Ma^2\left(\tfrac{11}{12} - \tfrac34\right) = \tfrac16Ma^2$, 대각선에 수직인 평면의 모든 방향에서 $I_2 = I_3 = \tfrac{11}{12}Ma^2$.
④ 검산: $\tfrac16 + \tfrac{11}{12} + \tfrac{11}{12} = 2 = 3\times\tfrac23$ (대각합).

**해석** 꼭짓점에 대해서는 정육면체가 몸체 대각선을 대칭축으로 하는 **대칭 팽이**이다(대각선 둘레의 $120^\circ$ 회전 대칭). 대각선 둘레의 관성 모멘트 $\tfrac16Ma^2$ 이 질량 중심 축의 값과 같은 것은 그 대각선이 질량 중심을 지나기 때문이다(평행축 정리에서 $d_\perp = 0$). 겹친 고유값 때문에 대각선에 수직인 두 주축은 마음대로 고를 수 있다. 예컨대 $(1,-1,0)/\sqrt2$ 와 $(1,1,-2)/\sqrt6$ 이다.

#### 예제 5 — 물 분자의 주 관성 모멘트

물 분자의 평형 구조는 O–H 결합 길이 0.9572 Å, H–O–H 각 104.52° 이다. 원자 질량 H 1.008 u, O 15.999 u 로 질량 중심에 대한 주 관성 모멘트를 $\mathrm{u\cdot Å^2}$ 단위로 구하시오.

**풀이**
① 분자를 $xy$ 평면에, 이등분선을 $y$ 축에 놓는다. O 를 원점에 두면 H 는 $(\pm0.9572\sin52.26^\circ,\ 0.9572\cos52.26^\circ) = (\pm0.7570,\ 0.5859)\ \mathrm{Å}$.
② 질량 중심: $y_\text{cm} = \dfrac{2(1.008)(0.5859)}{18.015} = 0.0656\ \mathrm{Å}$. 질량 중심에서 본 좌표는 O $(0, -0.0656)$, H $(\pm0.7570, 0.5203)$.
③ 거울면이 둘(분자 평면인 $xy$ 평면, 이등분선을 품고 분자 평면에 수직인 $yz$ 평면) 있으므로 $x$, $y$, $z$ 가 모두 주축이다.
$I_{xx} = \sum m y^2 = 15.999(0.0656)^2 + 2(1.008)(0.5203)^2 = 0.615$
$I_{yy} = \sum m x^2 = 2(1.008)(0.7570)^2 = 1.155$
$I_{zz} = I_{xx} + I_{yy} = 1.770\ \mathrm{u\cdot Å^2}$ (평면 분자의 수직축 정리)

**점검** 세 값이 모두 달라 물은 비대칭 팽이이다. 회전 상수 $B = h/(8\pi^2cI)$ 로 바꾸면 약 27.4, 14.6, 9.5 $\mathrm{cm^{-1}}$ 로, 분광학으로 잰 값(약 27.9, 14.5, 9.3 $\mathrm{cm^{-1}}$)과 몇 % 안에서 맞는다(측정값은 진동의 평균 효과를 포함한다). 물리화학 「분광학」의 회전 스펙트럼이 바로 이 세 숫자로 정해진다.

<!-- 그림 요청: 물 분자의 주축. 분자 평면을 지면으로, O(빨강 큰 원)와 H 두 개(흰 작은 원), 결합 길이 0.9572 Å, 결합각 104.52° 표시. 질량 중심(O 에서 이등분선 위로 0.066 Å, 작은 십자)을 원점으로 a축(분자 평면 안에서 이등분선에 수직인 수평 방향, 가장 작은 I = 0.615 u·Å²), b축(이등분선 방향, 위쪽, I = 1.155), c축(지면에 수직, 점으로 표시, I = 1.770)을 그린다. -->

#### ✔ 바로 확인

1. (O/X) 관성 텐서의 대각 성분 가운데 가장 큰 값이 언제나 가장 큰 주 관성 모멘트이다.
2. 빈칸: $I_1 = I_2 \ne I_3$ 인 강체를 (    ) 팽이라 하며, $I_3 > I_1$ 이면 (    ) 모양이다.
3. 정사면체 모양의 메테인 분자는 어떤 팽이로 분류되는가?

<details>
<summary>정답</summary>

1. X — 대각 성분은 주 관성 모멘트의 가중 평균이다. 가장 큰 주 관성 모멘트는 모든 대각 성분보다 크거나 같다(예제 4: 대각 $\tfrac23$, 최대 고유값 $\tfrac{11}{12}$).
2. 대칭, 납작한(oblate)
3. 구형 팽이 — 3중 대칭축이 여러 개라 관성 텐서가 단위 행렬의 상수배이다.

</details>

### ⑤ 각운동량과 회전 운동 에너지 — $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 가 어긋날 때

#### 회전 운동 에너지

고정점 O (또는 질량 중심)에 대한 회전 운동 에너지는

$$
\begin{aligned} T &= \frac12\sum_\alpha m_\alpha\lvert\boldsymbol{\omega}\times\mathbf{r}_\alpha\rvert^2\\ &= \frac12\sum_\alpha m_\alpha\left(r_\alpha^2\omega^2 - (\mathbf{r}_\alpha\cdot\boldsymbol{\omega})^2\right)\\ &= \frac12\,\omega_iI_{ij}\omega_j \end{aligned}
$$

이다. 둘째 등호는 $\lvert\mathbf{a}\times\mathbf{b}\rvert^2 = a^2b^2 - (\mathbf{a}\cdot\mathbf{b})^2$ 이다. 따라서

$$
\begin{aligned} T &= \frac12\,\boldsymbol{\omega}\cdot\mathsf{I}\boldsymbol{\omega} = \frac12\,\boldsymbol{\omega}\cdot\mathbf{L}\\ &= \frac12\left(I_1\omega_1^2 + I_2\omega_2^2 + I_3\omega_3^2\right) \end{aligned}
$$

이고, 마지막 식은 주축 성분으로 쓴 것이다. 회전축 방향의 단위 벡터를 $\hat{\mathbf{n}}$ 이라 하면 $T = \tfrac12(\hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}})\omega^2$ 이므로, $\hat{\mathbf{n}}$ 축에 대한 관성 모멘트는 $I_{\hat{n}} = \hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}} = I_1n_1^2 + I_2n_2^2 + I_3n_3^2$ 이다. 관성 텐서를 알면 **임의 방향의 축에 대한 관성 모멘트**를 바로 얻는다. 강체가 질량 중심 운동도 하면 고전역학 「다입자계와 충돌·산란」의 분해대로 $T = \tfrac12MV^2 + \tfrac12\boldsymbol{\omega}\cdot\mathsf{I}_\text{cm}\boldsymbol{\omega}$ 이다.

#### $\mathbf{L}$ 이 $\boldsymbol{\omega}$ 와 나란하지 않으면

$\mathbf{L} = (I_1\omega_1, I_2\omega_2, I_3\omega_3)$ 은 $\boldsymbol{\omega}$ 의 각 성분에 다른 가중치를 곱한 것이므로, 주 관성 모멘트가 다르면 일반적으로 $\boldsymbol{\omega}$ 쪽에서 큰 $I$ 의 축 쪽으로 기운다. 이때 강체를 고정축 둘레로 일정한 $\boldsymbol{\omega}$ 로 돌리면, 몸체에 붙은 $\mathbf{L}$ 이 $\boldsymbol{\omega}$ 둘레를 따라 돈다. $\mathbf{L}$ 은 몸체 안에서는 멈춰 있으므로 디딤돌 3에서

$$
\boldsymbol{\tau} = \left(\frac{d\mathbf{L}}{dt}\right)_\text{공간} = \boldsymbol{\omega}\times\mathbf{L}
$$

의 토크가 끊임없이 필요하다. 이 토크는 회전축을 받치는 베어링이 준다. 바꿔 말해 베어링은 반작용으로 $-\boldsymbol{\tau}$ 를 받으며, 이 힘의 방향이 몸체와 함께 돌아 진동을 만든다. 이것이 **동적 불균형(dynamic imbalance)** 이다. 질량 중심이 축 위에 있어도(정적 균형) 관성곱이 0이 아니면 생긴다.

<!-- 그림 요청: 기울어진 아령. 연직 회전축(z축, ω 화살표 위쪽)에 질량 없는 막대의 중점이 붙어 있고, 막대(길이 2b, 양 끝에 질량 m 인 공)가 축과 각 α 를 이룬다. 막대에 수직이면서 z축과 막대가 이루는 평면 안에 있는 방향으로 L 화살표(축에서 90°−α 기울어짐)를 그린다. 축의 위·아래 베어링(간격 d)에서 축에 수평으로 작용하는 힘 F 와 −F 를 표시하고, "L 과 막대가 함께 z축 둘레를 돈다"는 휘어진 화살표를 덧붙인다. -->

#### 예제 6 — 모서리를 축으로 도는 정육면체

예제 2의 정육면체($M = 0.80\ \mathrm{kg}$, $a = 0.10\ \mathrm{m}$)가 $x$ 축 모서리를 축으로 $\omega = 10\ \mathrm{rad/s}$ 로 돈다. $\mathbf{L}$, $\mathbf{L}$ 과 회전축 사이의 각, 회전 운동 에너지를 구하시오.

**풀이**
① $\mathbf{L} = \mathsf{I}\boldsymbol{\omega} = Ma^2\omega\left(\tfrac23, -\tfrac14, -\tfrac14\right) = (5.33, -2.00, -2.00)\times10^{-2}\ \mathrm{kg\cdot m^2/s}$.
② $\cos\theta = \dfrac{L_x}{\lvert\mathbf{L}\rvert} = \dfrac{2/3}{\sqrt{(2/3)^2 + 2(1/4)^2}} = 0.883$, $\theta = 27.9^\circ$.
③ $T = \tfrac12\omega L_x = \tfrac12(10)(0.0533) = 0.267\ \mathrm{J}$ ($= \tfrac12 I_{xx}\omega^2$).

**해석** 에너지는 $x$ 축에 대한 관성 모멘트 하나로 계산되지만, 각운동량은 축에서 28° 나 기울어 있다. $\mathbf{L}$ 이 축 둘레로 돌므로 베어링은 $\lvert\boldsymbol{\omega}\times\mathbf{L}\rvert = 10\times\sqrt{0.02^2+0.02^2} = 0.28\ \mathrm{N\cdot m}$ 의 토크를 계속 주어야 한다.

#### 예제 7 — 기울어진 아령과 베어링 힘

질량 0.50 kg 인 공 두 개가 길이 0.40 m 인 가벼운 막대의 양 끝에 붙어 있고($b = 0.20\ \mathrm{m}$), 막대의 중점이 연직 회전축에 고정되어 막대가 축과 $30^\circ$ 를 이룬다. 축이 $20\ \mathrm{rad/s}$ 로 돌 때 $\mathbf{L}$ 의 크기와 방향, 필요한 토크, 간격 0.20 m 인 두 베어링이 받는 힘을 구하시오.

**풀이**
① 막대 방향을 $\hat{\mathbf{n}}$ 이라 하면 각 공의 $\mathbf{r} = \pm b\hat{\mathbf{n}}$ 이고 $\mathbf{L} = 2mb^2\left[\boldsymbol{\omega} - (\boldsymbol{\omega}\cdot\hat{\mathbf{n}})\hat{\mathbf{n}}\right]$ 이다. 괄호는 $\boldsymbol{\omega}$ 의 막대에 수직인 성분이므로 $\mathbf{L}$ 은 **막대에 수직**이고 크기는 $2mb^2\omega\sin30^\circ = 2(0.50)(0.040)(20)(0.5) = 0.40\ \mathrm{kg\cdot m^2/s}$.
② $\mathbf{L}$ 은 축과 $60^\circ$ 를 이룬다. 축 방향 성분 $L\sin30^\circ = 0.20$, 수평 성분 $L\cos30^\circ = 0.346\ \mathrm{kg\cdot m^2/s}$.
③ 수평 성분이 $\omega$ 로 돌므로 $\tau = \omega L_\perp = 20\times0.346 = 6.93\ \mathrm{N\cdot m}$ ($= mb^2\omega^2\sin2\alpha$).
④ 두 베어링이 크기가 같고 방향이 반대인 수평 힘으로 짝힘을 만들므로 $F = \tau/d = 6.93/0.20 = 34.6\ \mathrm{N}$.

**점검** $\alpha = 0$ (막대가 축 위)이거나 $\alpha = 90^\circ$ (막대가 축에 수직, 주축)이면 $\sin2\alpha = 0$ 으로 토크가 사라진다. 공 하나의 무게(4.9 N)의 7배나 되는 힘이 매초 3바퀴씩 방향을 바꾸며 베어링을 흔든다. 공 하나하나의 구심력을 직접 더해도 같은 결과가 나온다(두 공의 구심력이 짝힘을 이룬다).

#### ✔ 바로 확인

1. (O/X) 회전축이 주축이 아니면 일정한 각속도로 돌리는 데도 토크가 필요하다.
2. 주 관성 모멘트 $I_1 = 1$, $I_2 = 2$, $I_3 = 3$ (단위 $10^{-2}\ \mathrm{kg\cdot m^2}$)인 강체가 $\boldsymbol{\omega} = (1, 0, 1)\ \mathrm{rad/s}$ 로 돌 때 회전 운동 에너지는?
3. 빈칸: 방향 $\hat{\mathbf{n}}$ 인 축에 대한 관성 모멘트는 $I_{\hat{n}} = $ (    ) 이다.

<details>
<summary>정답</summary>

1. O — $\boldsymbol{\tau} = \boldsymbol{\omega}\times\mathbf{L} \ne 0$.
2. $\tfrac12(1\cdot1 + 3\cdot1)\times10^{-2} = 0.020\ \mathrm{J}$
3. $\hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}}$ (주축 성분으로 $I_1n_1^2 + I_2n_2^2 + I_3n_3^2$)

</details>

### ⑥ 오일러 각 — 자세를 나타내는 세 좌표

#### 세 번의 회전으로 자세 정하기

공간 축 $(\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}})$ 과 같은 방향에서 출발한 몸체 축을 다음 세 번의 회전으로 원하는 자세에 놓는다(이 책에서는 역학에서 흔히 쓰는 $z$–$x$–$z$ 규약을 쓴다).

1. $\hat{\mathbf{z}}$ 둘레로 각 $\phi$ 만큼 돌린다. 이때 돌아간 $x$ 축을 **교선(line of nodes)** $\hat{\mathbf{N}}$ 이라 한다.
2. 교선 $\hat{\mathbf{N}}$ 둘레로 각 $\theta$ 만큼 돌린다. 몸체의 3축이 연직에서 $\theta$ 만큼 기운다.
3. 새 3축 $\hat{\mathbf{e}}_3$ 둘레로 각 $\psi$ 만큼 돌린다.

팽이로 말하면 $\theta$ 는 축이 연직에서 기운 각(**기울기**), $\phi$ 는 축이 연직선 둘레를 도는 각(**세차각**), $\psi$ 는 팽이가 자기 축 둘레로 도는 각(**자전각**)이다. 수학 도구 「변분법과 텐서」의 축을 돌리는(수동) 회전 행렬로 쓰면, 공간 성분을 몸체 성분으로 바꾸는 행렬은 $\mathsf{A} = \mathsf{R}_z(\psi)\mathsf{R}_x(\theta)\mathsf{R}_z(\phi)$ (먼저 한 회전이 오른쪽)이고, 몸체 성분을 공간 성분으로 바꾸는 행렬은 그 전치 $\mathsf{A}^{\mathsf{T}}$ 이다. $\theta = 0$ 이면 $\phi$ 와 $\psi$ 가 같은 축 둘레의 회전이 되어 둘을 구별할 수 없다(합 $\phi + \psi$ 만 정해진다). 이렇게 좌표가 하나 사라지는 특이점을 **짐벌 잠금(gimbal lock)** 이라 하며, 비행 제어와 컴퓨터 그래픽스에서 쿼터니언을 쓰는 까닭이 된다(STEP 5).

<!-- 그림 요청: z–x–z 오일러 각. 공간 축 x, y, z(검정 가는 선)와 몸체 축 e1, e2, e3(파랑 굵은 선)을 같은 원점에 그린 3차원 그림. xy 평면과 e1e2 평면이 만나는 교선 N(초록 점선)을 표시. φ: x축에서 N까지 xy 평면 안의 호, θ: z축에서 e3까지의 호, ψ: N에서 e1까지 e1e2 평면 안의 호. 각속도 성분 φ̇(z축 방향), θ̇(N 방향), ψ̇(e3 방향) 세 화살표를 각각 다른 색으로 덧그린다. -->

#### 각속도를 오일러 각으로

각속도는 벡터 합이므로(①) 세 회전의 각속도를 더하면 된다.

$$
\boldsymbol{\omega} = \dot\phi\,\hat{\mathbf{z}} + \dot\theta\,\hat{\mathbf{N}} + \dot\psi\,\hat{\mathbf{e}}_3
$$

이것을 몸체 축 성분으로 옮기자. 교선 $\hat{\mathbf{N}}$ 은 $\hat{\mathbf{e}}_1\hat{\mathbf{e}}_2$ 평면 안에 있고 $\hat{\mathbf{e}}_1$ 과 각 $\psi$ 를 이루므로 $\hat{\mathbf{N}} = \cos\psi\,\hat{\mathbf{e}}_1 - \sin\psi\,\hat{\mathbf{e}}_2$ 이다. $\hat{\mathbf{z}}$ 는 $\hat{\mathbf{e}}_3$ 과 각 $\theta$ 를 이루고, 수평 성분 $\sin\theta$ 는 $\hat{\mathbf{N}}$ 에 수직인 방향, 곧 $\sin\psi\,\hat{\mathbf{e}}_1 + \cos\psi\,\hat{\mathbf{e}}_2$ 방향이다. 따라서 $\hat{\mathbf{z}} = \sin\theta\sin\psi\,\hat{\mathbf{e}}_1 + \sin\theta\cos\psi\,\hat{\mathbf{e}}_2 + \cos\theta\,\hat{\mathbf{e}}_3$ 이고

$$
\begin{aligned}
\omega_1 &= \dot\phi\sin\theta\sin\psi + \dot\theta\cos\psi\\
\omega_2 &= \dot\phi\sin\theta\cos\psi - \dot\theta\sin\psi\\
\omega_3 &= \dot\phi\cos\theta + \dot\psi
\end{aligned}
$$

이다. (회전 행렬로 반대칭 행렬 $\mathsf{A}\dot{\mathsf{A}}^{\mathsf{T}}$ 을 계산해 성분을 읽어도 같은 결과가 나온다. 검산 스크립트로 확인할 수 있다.)

대칭 팽이 ($I_1 = I_2$)에서는 $\omega_1^2 + \omega_2^2 = \dot\phi^2\sin^2\theta + \dot\theta^2$ 으로 $\psi$ 가 사라진다. 그래서 회전 운동 에너지는

$$
\begin{aligned} T &= \frac12I_1\left(\dot\theta^2 + \dot\phi^2\sin^2\theta\right)\\ &\quad + \frac12I_3\left(\dot\psi + \dot\phi\cos\theta\right)^2 \end{aligned}
$$

이 된다. $\psi$ 가 들어 있지 않다는 것(순환 좌표)이 ⑩에서 무거운 팽이를 풀 수 있게 해 주는 열쇠이다.

#### 예제 8 — 오일러 각 속도에서 각속도와 에너지로

대칭 팽이가 순간적으로 $\theta = 60^\circ$, $\psi = 30^\circ$, $\dot\phi = 2.0$, $\dot\theta = 0$, $\dot\psi = 10.0\ \mathrm{rad/s}$ 이다. $I_1 = 2.0\times10^{-3}$, $I_3 = 3.0\times10^{-3}\ \mathrm{kg\cdot m^2}$ 일 때 몸체 성분의 각속도, $\lvert\boldsymbol{\omega}\rvert$, 회전 운동 에너지를 구하시오.

**풀이**
① $\omega_1 = 2.0\sin60^\circ\sin30^\circ = 0.866$, $\omega_2 = 2.0\sin60^\circ\cos30^\circ = 1.50$, $\omega_3 = 2.0\cos60^\circ + 10.0 = 11.0\ \mathrm{rad/s}$.
② $\lvert\boldsymbol{\omega}\rvert = \sqrt{0.866^2 + 1.50^2 + 11.0^2} = 11.14\ \mathrm{rad/s}$.
③ $T = \tfrac12(2.0\times10^{-3})(0.75 + 2.25) + \tfrac12(3.0\times10^{-3})(121) = 0.0030 + 0.1815 = 0.185\ \mathrm{J}$.

**점검** $\dot\theta = 0$ 이면 $\boldsymbol{\omega} = \dot\phi\hat{\mathbf{z}} + \dot\psi\hat{\mathbf{e}}_3$ 이고 두 벡터가 $60^\circ$ 를 이루므로 $\lvert\boldsymbol{\omega}\rvert^2 = \dot\phi^2 + \dot\psi^2 + 2\dot\phi\dot\psi\cos\theta = 4 + 100 + 20 = 124$, $\lvert\boldsymbol{\omega}\rvert = 11.14$ 로 일치한다. $\omega_3$ 이 $\dot\psi$ 와 다르다는 데 주의하자. 몸체 축 둘레의 각속도에는 세차가 보탠 $\dot\phi\cos\theta$ 가 들어 있다.

#### ✔ 바로 확인

1. (O/X) $\omega_3$ (몸체 3축 성분의 각속도)는 언제나 $\dot\psi$ 와 같다.
2. 빈칸: $\theta = 0$ 에서 $\phi$ 와 $\psi$ 를 구별할 수 없는 현상을 (    )이라 한다.
3. 팽이가 기울기를 유지한 채($\dot\theta = 0$) 자전 없이($\dot\psi = 0$) 세차만 한다면 몸체 성분의 각속도의 크기는?

<details>
<summary>정답</summary>

1. X — $\omega_3 = \dot\psi + \dot\phi\cos\theta$.
2. 짐벌 잠금
3. $\lvert\dot\phi\rvert$ — $\boldsymbol{\omega} = \dot\phi\hat{\mathbf{z}}$ 뿐이다.

</details>

### ⑦ 오일러 방정식 — 몸체 기준틀에서 쓴 회전의 운동 방정식

#### 유도

고정점 또는 질량 중심에 대해 $(d\mathbf{L}/dt)_\text{공간} = \boldsymbol{\tau}$ 이다(고전역학 「다입자계와 충돌·산란」). 공간 축에서 이 식을 쓰면 몸체가 돌 때마다 $\mathsf{I}$ 의 성분이 바뀌어 불편하다. 그래서 **몸체에 붙은 주축 기준틀**로 옮긴다. 디딤돌 3에서

$$
\boldsymbol{\tau} = \left(\frac{d\mathbf{L}}{dt}\right)_\text{몸체} + \boldsymbol{\omega}\times\mathbf{L}
$$

이고, 몸체 주축에서 $\mathbf{L} = (I_1\omega_1, I_2\omega_2, I_3\omega_3)$, $I_k$ 는 상수이므로 $(d\mathbf{L}/dt)_\text{몸체} = (I_1\dot\omega_1, I_2\dot\omega_2, I_3\dot\omega_3)$ 이다. 벡터곱의 1성분은 $(\boldsymbol{\omega}\times\mathbf{L})_1 = \omega_2L_3 - \omega_3L_2 = (I_3 - I_2)\omega_2\omega_3$ 이다. 세 성분을 모두 쓰면

$$
\boxed{
\begin{aligned}
I_1\dot\omega_1 - (I_2 - I_3)\,\omega_2\omega_3 &= \tau_1\\
I_2\dot\omega_2 - (I_3 - I_1)\,\omega_3\omega_1 &= \tau_2\\
I_3\dot\omega_3 - (I_1 - I_2)\,\omega_1\omega_2 &= \tau_3
\end{aligned}}
$$

이다. 이것이 **오일러 방정식(Euler's equations)** 이다. 첨자는 $1 \to 2 \to 3 \to 1$ 로 돌려 가며 쓴다. 여기서 $\omega_i$ 와 $\tau_i$ 는 모두 **몸체 축 성분**이다.

<!-- 그림 요청: 오일러 방정식의 뜻. 비대칭 강체(감자 모양)에 몸체 주축 e1, e2, e3(파랑)을 그리고, 같은 원점에서 ω(초록)와 L = (I1ω1, I2ω2, I3ω3)(빨강)를 서로 다른 방향으로 그린다. L 끝에서 ω × L(주황 화살표)을 L 에 수직으로 표시하고 "토크가 0이어도 몸체에서 본 L 은 −ω × L 로 변한다"는 설명을 붙인다. -->

몇 가지를 짚어 두자.

- 고정축 회전($\omega_1 = \omega_2 = 0$)이면 셋째 식이 $I_3\dot\omega_3 = \tau_3$, 곧 일반물리학의 $\tau = I\alpha$ 가 된다. 그러나 첫째·둘째 식은 $\omega_1 = \omega_2 = 0$ 을 유지하려면 $\tau_1 = \tau_2 = 0$ 이어야 함을 말할 뿐, 축이 주축이 아니면 이 결론이 깨진다(⑤의 베어링 토크).
- $\omega_2\omega_3$ 같은 곱 때문에 **비선형** 연립 미분방정식이다. 일반 해는 타원 함수로 쓰이며, 이 단원에서는 대칭 팽이(⑧)와 선형화(⑨)로 핵심을 뽑는다.
- 이 식은 라그랑주 방정식에서도 얻을 수 있다. 오일러 각을 일반화 좌표로 쓰고 $\psi$ 에 대한 방정식을 정리하면 셋째 식이 나온다(문제로 남긴다).

#### 토크가 없을 때의 두 보존량

$\boldsymbol{\tau} = 0$ 이면 각 식에 $I_k\omega_k$ 를 곱해 더하자.

$$
\begin{aligned} \sum_k I_k^2\omega_k\dot\omega_k &= \omega_1\omega_2\omega_3\big[I_1(I_2 - I_3) + I_2(I_3 - I_1)\\ &\qquad\qquad + I_3(I_1 - I_2)\big] = 0 \end{aligned}
$$

이므로 $L^2 = \sum_k I_k^2\omega_k^2$ 이 보존된다. 대신 $\omega_k$ 를 곱해 더하면 대괄호가 $(I_2 - I_3) + (I_3 - I_1) + (I_1 - I_2) = 0$ 이 되어 $2T = \sum_k I_k\omega_k^2$ 가 보존된다. 공간에서 $\mathbf{L}$ 은 벡터 전체가 보존되지만, 몸체에서 보면 $\mathbf{L}$ 의 **크기만** 보존되고 방향은 몸체에 대해 움직인다. 이 두 보존량이 ⑨의 안정성 그림의 재료이다.

#### 예제 9 — 회전하는 우주선의 감속

주 관성 모멘트가 $I_1 = I_2 = 800$, $I_3 = 1200\ \mathrm{kg\cdot m^2}$ 인 우주선이 3축 둘레로만 $\omega_3 = 0.50\ \mathrm{rad/s}$ 로 돈다. 추력기로 3축 방향 토크 $\tau_3 = -6.0\ \mathrm{N\cdot m}$ 를 가하면 회전이 멈출 때까지 몇 초 걸리는가? 그동안 $\omega_1$, $\omega_2$ 는 어떻게 되는가?

**풀이**
① 처음에 $\omega_1 = \omega_2 = 0$ 이고 $\tau_1 = \tau_2 = 0$ 이므로 첫째·둘째 식에서 $\dot\omega_1 = \dot\omega_2 = 0$, 계속 0이다.
② 셋째 식 $I_3\dot\omega_3 = \tau_3 - (I_1 - I_2)\omega_1\omega_2 = \tau_3$. 따라서 $\dot\omega_3 = -6.0/1200 = -5.0\times10^{-3}\ \mathrm{rad/s^2}$.
③ 멈추는 시간 $t = 0.50/5.0\times10^{-3} = 100\ \mathrm{s}$.

**점검** 주축 둘레의 회전에 그 축 방향 토크만 주면 오일러 방정식이 $\tau = I\alpha$ 로 돌아간다. 추력기가 조금 비뚤어져 $\tau_1$ 이 생기면 $\omega_1$ 이 생기고, 그러면 둘째 식의 $(I_3 - I_1)\omega_3\omega_1$ 항이 $\omega_2$ 를 키워 축이 흔들리기 시작한다. 자세 제어가 세 축을 함께 다뤄야 하는 까닭이다.

#### ✔ 바로 확인

1. (O/X) 오일러 방정식의 $\omega_i$ 와 $\tau_i$ 는 공간에 고정된 축의 성분이다.
2. 빈칸: 토크가 없는 자유 회전에서는 회전 운동 에너지와 (    )의 크기가 보존된다.
3. 구형 팽이 ($I_1 = I_2 = I_3$)에 대한 자유 회전의 오일러 방정식은 어떻게 되며, 그 해는?

<details>
<summary>정답</summary>

1. X — 몸체에 붙은 주축의 성분이다.
2. 각운동량 — $L^2 = \sum I_k^2\omega_k^2$.
3. $I\dot\omega_k = 0$ — $\boldsymbol{\omega}$ 가 몸체에 대해(그리고 $\mathbf{L} = I\boldsymbol{\omega}$ 이므로 공간에 대해서도) 일정하다.

</details>

### ⑧ 힘을 받지 않는 대칭 팽이 — 세차와 지구의 챈들러 요동

#### 몸체에서 본 운동

대칭 팽이 $I_1 = I_2$ 의 자유 회전($\boldsymbol{\tau} = 0$)에서 셋째 오일러 방정식은 $I_3\dot\omega_3 = 0$, 곧 **$\omega_3$ 이 일정**하다. 나머지 두 식은

$$
\dot\omega_1 = -\Omega_b\,\omega_2, \qquad \dot\omega_2 = \Omega_b\,\omega_1, \qquad \Omega_b \equiv \frac{I_3 - I_1}{I_1}\,\omega_3
$$

가 되고, 해는 $\omega_1 = \omega_\perp\cos\Omega_bt$, $\omega_2 = \omega_\perp\sin\Omega_bt$ ($\omega_\perp$ 상수)이다. 몸체에 올라탄 관찰자가 보면 각속도 벡터가 대칭축 둘레로 일정한 각을 유지한 채 각속도 $\Omega_b$ 로 원뿔을 그린다. 이것을 **몸체 원뿔(body cone)** 이라 한다. 납작한 팽이($I_3 > I_1$)는 $\Omega_b$ 가 $\omega_3$ 과 같은 방향, 길쭉한 팽이는 반대 방향이다.

#### 공간에서 본 운동

공간에서는 $\mathbf{L}$ 이 고정된 벡터이다. $\mathbf{L} = I_1\boldsymbol{\omega}_\perp + I_3\omega_3\hat{\mathbf{e}}_3$ 이므로 $\mathbf{L}$, $\boldsymbol{\omega}$, $\hat{\mathbf{e}}_3$ 은 **한 평면 위**에 있다. $\hat{\mathbf{e}}_3$ 이 $\mathbf{L}$ 과 이루는 각 $\theta$ 와 $\boldsymbol{\omega}$ 와 이루는 각 $\alpha$ 는

$$
\begin{aligned} \tan\theta &= \frac{I_1\omega_\perp}{I_3\omega_3}, \qquad \tan\alpha = \frac{\omega_\perp}{\omega_3}\\ \Rightarrow\ \tan\theta &= \frac{I_1}{I_3}\tan\alpha \end{aligned}
$$

로 일정하다. 따라서 공간에서 보면 대칭축과 $\boldsymbol{\omega}$ 가 함께 고정된 $\mathbf{L}$ 둘레를 돈다. 그 빠르기는 오일러 각으로 구한다. $\mathbf{L}$ 을 공간 $z$ 축으로 잡으면 $\theta$ 가 일정하므로 $\dot\theta = 0$ 이고, $\mathbf{L}$ 의 몸체 성분은 $L\hat{\mathbf{z}}$ 의 성분, 곧 $L_1 = L\sin\theta\sin\psi$ 이다. 이것이 $I_1\omega_1 = I_1\dot\phi\sin\theta\sin\psi$ 와 같아야 하므로

$$
\begin{aligned} \dot\phi &= \frac{L}{I_1}\\ \dot\psi &= \omega_3 - \dot\phi\cos\theta\\ &= \omega_3 - \frac{I_3\omega_3}{I_1} = -\Omega_b \end{aligned}
$$

이다(마지막 줄에서 $L\cos\theta = I_3\omega_3$ 을 썼다). 대칭축이 $\mathbf{L}$ 둘레를 도는 공간 세차의 각속도는 $L/I_1$ 이고, 몸체 안에서 본 각속도 벡터의 회전은 $-\dot\psi = \Omega_b$ 와 맞는다.

이 운동은 기하학적으로 **몸체 원뿔이 공간 원뿔 위를 미끄러지지 않고 구르는 것**으로 그릴 수 있다. $\boldsymbol{\omega}$ 를 축으로 하는 순간 회전에서 $\boldsymbol{\omega}$ 위의 점들은 멈춰 있으므로, 두 원뿔이 맞닿은 선(순간 회전축)이 정지해 있는 구름 조건과 같다. 납작한 팽이에서는 몸체 원뿔이 공간 원뿔을 감싸고 돌며, 길쭉한 팽이에서는 몸체 원뿔이 공간 원뿔 바깥에서 구른다.

<!-- 그림 요청: 몸체 원뿔과 공간 원뿔(두 칸). 왼쪽 "길쭉한 팽이(I3 < I1)": 연직 위로 고정된 L(빨강), L 둘레의 좁은 공간 원뿔(회색, 고정), 대칭축 e3(파랑)을 축으로 하는 몸체 원뿔(하늘색)이 공간 원뿔 바깥에 맞닿아 구른다. 맞닿은 선 위에 ω(초록)를 그리고, 각 θ(L과 e3 사이)와 α(ω와 e3 사이)를 표시하며 ω가 L과 e3 사이에 있게 그린다(α < θ). 오른쪽 "납작한 팽이(I3 > I1)": 몸체 원뿔(넓음)이 좁은 공간 원뿔을 안에 품고 구르며, L이 ω와 e3 사이에 있다(θ < α). -->

#### 예제 10 — 지구의 자유 세차와 챈들러 요동

지구는 적도가 부푼 납작한 대칭 팽이로, 주 관성 모멘트의 비가 $(C - A)/A \approx 0.00328$ 이다($C = I_3$, $A = I_1$). 자전축(각속도 벡터)이 대칭축에서 조금 어긋나 있을 때, 지표면에서 본 자전축의 원운동 주기를 구하시오. 실제로 관측되는 주기는 약 433일이다. 차이의 까닭은?

**풀이**
① 지표면은 몸체 기준틀이므로 몸체 원뿔의 각속도 $\Omega_b = \dfrac{C - A}{A}\,\omega_3$ 를 구하면 된다.
② 주기의 비는 $\dfrac{T_b}{T_\text{자전}} = \dfrac{A}{C - A} = \dfrac{1}{0.00328} = 305$. 자전 주기(항성일, 0.9973일)로 바꾸면 약 304일, 곧 약 10개월이다. 이것을 **오일러 주기**라 한다.
③ 관측된 **챈들러 요동(Chandler wobble)** 의 주기 약 433일은 오일러 주기보다 약 40 % 길다.

**해석** 계산은 지구를 완전한 강체로 가정했다. 실제 지구는 탄성체여서 자전축이 어긋나면 원심력의 분포가 바뀌고 적도 부풂이 새 자전축 쪽으로 일부 따라 움직인다. 그 결과 자전축과 부풂 축의 실질적인 차이가 줄어 $C - A$ 가 작아진 것처럼 행동하고, 주기가 길어진다. 바다와 핵의 유체 효과도 기여한다. 챈들러 요동의 크기는 극에서 수 m 정도(약 0.1~0.3″)로, 우주 측지 관측으로 꾸준히 측정된다. 또 감쇠하지 않고 유지되는 것은 대기·해양의 압력 변화가 계속 들뜨게 하기 때문으로 여겨진다. 강체 이론의 '실패'가 오히려 지구 내부의 탄성을 재는 도구가 된 예이다.

#### 예제 11 — 던진 접시의 흔들림

얇은 원판(대칭축에 대해 $I_3 = 2I_1$)을 자기 축 둘레로 초당 5바퀴 돌려 던졌는데, 대칭축이 각운동량에서 $5^\circ$ 기울어 흔들린다. 공간에서 본 흔들림(대칭축의 세차)의 빠르기와 몸체에 대한 자전의 빠르기를 비교하시오.

**풀이**
① $L\cos\theta = I_3\omega_3$ 이므로 $\dot\phi = \dfrac{L}{I_1} = \dfrac{I_3\omega_3}{I_1\cos\theta} = \dfrac{2\omega_3}{\cos5^\circ} \approx 2.008\,\omega_3$.
② 몸체가 교선에 대해 도는 빠르기 $\dot\psi = \omega_3 - \dot\phi\cos\theta = \omega_3 - 2\omega_3 = -\omega_3$.
③ $\omega_3 = 2\pi\times5 = 31.4\ \mathrm{rad/s}$ 이면 흔들림은 초당 약 10.0번, 자전에 해당하는 $\lvert\dot\psi\rvert$ 는 초당 5바퀴(방향은 반대).

**점검** 납작한 원판에서 흔들림이 자전보다 **두 배 빠르다**는 결과이다. 원판 가장자리에 무늬를 그려 던져 보면, 흔들림이 두 번 일어나는 동안 무늬는 (흔들림에 대해) 한 바퀴 돈다. 기울기가 작으면 결과가 기울기와 거의 무관하다는 것도 식에서 읽힌다.

#### ✔ 바로 확인

1. (O/X) 힘을 받지 않는 대칭 팽이에서 $\mathbf{L}$, $\boldsymbol{\omega}$, 대칭축은 늘 한 평면 위에 있다.
2. 길쭉한 팽이($I_3 = 0.50I_1$)가 $\omega_3$ 으로 자유 회전할 때 몸체에서 본 $\boldsymbol{\omega}$ 의 회전 각속도 $\Omega_b$ 는?
3. 지구가 지금보다 덜 납작해져 $(C - A)/A$ 가 절반이 되면 오일러 주기는 어떻게 되는가?

<details>
<summary>정답</summary>

1. O — $\mathbf{L} = I_1\boldsymbol{\omega}_\perp + I_3\omega_3\hat{\mathbf{e}}_3$ 이 $\boldsymbol{\omega}$ 와 $\hat{\mathbf{e}}_3$ 의 일차 결합이다.
2. $-0.50\,\omega_3$ — 자전과 반대 방향으로 돈다.
3. 2배(약 610일)가 된다 — $T_b \propto A/(C - A)$.

</details>

### ⑨ 회전 안정성 — 중간 축 정리

#### 선형화로 증명하기

주 관성 모멘트가 모두 다른 비대칭 팽이가 1축 둘레로 $\omega_1 = \Omega$ 로 돌다가, 작은 흔들림 $\omega_2$, $\omega_3$ ($\ll \Omega$)이 생겼다고 하자. 자유 회전의 오일러 방정식에서 작은 양의 곱 $\omega_2\omega_3$ 을 버리면 $\dot\omega_1 \approx 0$ 이므로 $\omega_1 \approx \Omega$ 가 유지되고

$$
I_2\dot\omega_2 = (I_3 - I_1)\,\Omega\,\omega_3, \qquad I_3\dot\omega_3 = (I_1 - I_2)\,\Omega\,\omega_2
$$

이다. 첫 식을 한 번 더 미분하고 둘째 식을 넣으면

$$
\ddot\omega_2 = \frac{(I_3 - I_1)(I_1 - I_2)}{I_2I_3}\,\Omega^2\,\omega_2 \equiv k\,\Omega^2\,\omega_2
$$

를 얻는다. 결과는 계수 $k$ 의 부호로 갈린다.

| 1축이 | $(I_3 - I_1)(I_1 - I_2)$ | 해 | 회전 |
|---|---|---|---|
| 가장 큰 축 ($I_1 > I_2, I_3$) | 음수 | $\omega_2 \propto \cos(\sqrt{-k}\,\Omega t)$ | 안정(작은 흔들림이 진동만 함) |
| 가장 작은 축 ($I_1 < I_2, I_3$) | 음수 | 진동 | 안정 |
| 중간 축 ($I_3 < I_1 < I_2$ 등) | 양수 | $\omega_2 \propto e^{\sqrt{k}\,\Omega t}$ | **불안정**(흔들림이 지수적으로 자람) |

이것이 **중간 축 정리(intermediate axis theorem)**, 또는 테니스 라켓 정리이다. 들어가기의 스마트폰 실험, 우주인이 본 나비 너트(이 이름을 따 **자니베코프 효과**라고도 한다)가 이 불안정성이다. 선형화는 흔들림이 작을 때만 맞으므로 지수적 성장은 곧 멈추고, 실제로는 물체가 거의 반 바퀴 뒤집혔다가 다시 돌아오는 운동을 주기적으로 되풀이한다.

#### 에너지 타원면과 각운동량 구 — 그림으로 보기

선형화 없이도 ⑦의 두 보존량으로 전체 운동을 그릴 수 있다. 몸체에서 본 $\mathbf{L} = (L_1, L_2, L_3)$ 은 두 조건

$$
\begin{aligned} &L_1^2 + L_2^2 + L_3^2 = L^2 &&(\text{구})\\ &\frac{L_1^2}{I_1} + \frac{L_2^2}{I_2} + \frac{L_3^2}{I_3} = 2T &&(\text{타원면}) \end{aligned}
$$

을 동시에 만족해야 하므로, 구와 타원면이 만나는 곡선 위를 따라 움직인다. $I_1 < I_2 < I_3$ 이라 하면 타원면의 반지름은 $\sqrt{2TI_k}$ 로 3축 방향이 가장 길고 1축 방향이 가장 짧다. 반지름 $L$ 인 구가 타원면과 만나려면 $2TI_1 \le L^2 \le 2TI_3$ 이어야 한다.

- 가장 큰 축과 가장 작은 축 근처에서는 교선이 그 축을 감싸는 **작은 닫힌 고리**가 된다. 조금 흔들려도 $\mathbf{L}$ 은 그 축 근처를 맴돈다(안정).
- 중간 축(2축)에서는 $L^2 = 2TI_2$ 일 때 교선이 2축 끝에서 X 자로 엇갈리는 두 개의 큰 원이 된다(**분리선**). 2축 근처에서 출발한 $\mathbf{L}$ 은 분리선을 따라 반대편 $-$2축 근처까지 멀리 돌아간다. 이것이 '뒤집힘'이다.

판단 기준을 하나로 쓰면 $D \equiv L^2/2T$ 를 $I_2$ 와 비교하는 것이다. $D > I_2$ 이면 $\mathbf{L}$ 이 가장 큰 축 둘레를, $D < I_2$ 이면 가장 작은 축 둘레를 돈다.

<!-- 그림 요청: 몸체 기준틀의 L 궤적(폴호드). I1 : I2 : I3 = 1 : 2 : 3 인 비대칭 팽이에 대해, 반지름 1인 각운동량 구 위에 에너지 타원면과의 교선들을 그린 3차원 그림. 1축(가장 작은 I) 끝과 3축(가장 큰 I) 끝 주위에는 동심의 작은 닫힌 고리 3~4개, 2축(중간) 끝에서 X 자로 엇갈리는 분리선(빨강 굵은 선)을 그린다. 세 축에 1, 2, 3 이름표와 "안정", "안정", "불안정" 표시. -->

<!-- 시뮬레이션 요청: (3D) 자유 회전하는 비대칭 강체와 중간 축 불안정. 직육면체(세 변의 길이를 슬라이더로 조절, 기본 24×17×3 cm 책 모양)를 공간에 띄워 오일러 방정식(RK4)으로 자유 회전시킨다. 처음 회전축을 가장 큰 축·중간 축·가장 작은 축 가운데 고르고 작은 흔들림(0.1~5 %)을 슬라이더로 준다. 오른쪽 작은 창에 몸체 기준틀의 L 끝점 궤적을 각운동량 구 위에 그리고(분리선 표시), 아래에 ω1, ω2, ω3 의 시간 그래프를 보여 준다. L 화살표는 공간에 고정되어 있음을 표시하고, T 와 L² 값을 실시간으로 띄워 보존을 확인하게 한다. -->

#### 예제 12 — 책은 왜 뒤집히는가

질량 0.60 kg, 크기 24 cm × 17 cm × 3.0 cm 인 책을 균일한 직육면체로 본다. 세 주 관성 모멘트를 구하고, 중간 축 둘레로 초당 2바퀴 돌려 던졌을 때 흔들림이 $e$ 배로 자라는 시간과, 처음 $10^{-3}$ 인 상대 흔들림이 1 정도로 자라는 시간을 어림하시오.

**풀이**
① 직육면체의 주 관성 모멘트는 $\tfrac{1}{12}M(\text{나머지 두 변의 제곱의 합})$ 이다.
$I_\text{큰} = \tfrac{1}{12}(0.60)(0.24^2 + 0.17^2) = 4.33\times10^{-3}$ (표지에 수직인 축)
$I_\text{중} = \tfrac{1}{12}(0.60)(0.24^2 + 0.030^2) = 2.93\times10^{-3}$ (17 cm 변에 나란한 축)
$I_\text{작} = \tfrac{1}{12}(0.60)(0.17^2 + 0.030^2) = 1.49\times10^{-3}\ \mathrm{kg\cdot m^2}$ (24 cm 변에 나란한 축)
② 성장률 $\lambda = \Omega\sqrt{\dfrac{(I_\text{큰} - I_\text{중})(I_\text{중} - I_\text{작})}{I_\text{큰}I_\text{작}}} = (4\pi)\sqrt{\dfrac{(1.40)(1.44)}{(4.33)(1.49)}} = 12.57\times0.558 = 7.0\ \mathrm{s^{-1}}$.
③ $e$ 배 시간 $1/\lambda = 0.14\ \mathrm{s}$, $10^{-3} \to 1$ 에는 $\ln(10^3)/\lambda = 6.9/7.0 \approx 1.0\ \mathrm{s}$.

**점검** 공중에 떠 있는 시간이 1초 안팎이므로, 손으로 아무리 정확히 던져도($10^{-3}$ 의 흔들림은 매우 정확한 것이다) 착지 전에 뒤집힌다. 같은 각속도로 가장 큰 축·가장 작은 축 둘레로 돌리면 흔들림은 각각 약 12, 7 rad/s 의 진동수로 진동할 뿐 자라지 않는다.

#### 에너지 소산과 최대 축 규칙

실제 물체는 완전한 강체가 아니어서 흔들릴 때마다 내부 마찰로 에너지를 잃는다. 외부 토크가 없으면 $L$ 은 그대로이므로, 회전 운동 에너지 $T = L^2/2I$ 가 줄어드는 방향은 $I$ 가 **커지는** 쪽, 곧 가장 큰 주축 둘레의 회전이다. 같은 $L$ 에서 $T$ 가 최소인 상태가 가장 큰 축 둘레의 회전이므로, 에너지를 잃는 물체는 결국 **가장 큰 축 둘레로 돌게 된다(최대 축 규칙)**. 길쭉한 몸체를 긴 축(가장 작은 $I$) 둘레로 돌려 안정시키려 했던 1958년의 미국 첫 인공위성은, 유연한 안테나의 에너지 소산 때문에 궤도에 오른 뒤 곧 옆으로 구르는 회전으로 바뀌었다. 이 일 이후 스핀 안정 위성은 납작하게 설계하거나 능동 제어를 쓴다.

#### ✔ 바로 확인

1. (O/X) 완전한 강체가 가장 작은 주축 둘레로 자유 회전하는 것은 불안정하다.
2. 주 관성 모멘트가 1 : 2 : 3 인 강체에서 $L^2/2T = 2.5$ (같은 단위)이면 $\mathbf{L}$ 은 어느 축 둘레를 맴도는가?
3. 빈칸: 외부 토크 없이 에너지를 잃는 회전체는 결국 주 관성 모멘트가 가장 (    ) 축 둘레로 돈다.

<details>
<summary>정답</summary>

1. X — 완전한 강체에서는 가장 큰 축과 가장 작은 축이 모두 안정하고 중간 축만 불안정하다(에너지 소산이 있으면 가장 작은 축도 결국 불안정해진다).
2. 가장 큰 축(3축) — $D = 2.5 > I_2 = 2$.
3. 큰 — 같은 $L$ 에서 $T = L^2/2I$ 가 최소이다.

</details>

### ⑩ 무거운 대칭 팽이 — 세차와 장동

#### 라그랑지안과 두 순환 좌표

이제 중력을 받는 대칭 팽이를 보자. 팽이의 뾰족한 끝 O 가 바닥의 한 점에 고정되어 미끄러지지 않고, 질량 중심이 대칭축 위로 O 에서 $\ell$ 만큼 떨어져 있다. 주 관성 모멘트는 고정점 O 에 대한 값으로 $I_1 = I_2$ (평행축 정리로 $I_1 = I_1^\text{cm} + M\ell^2$), $I_3$ 이다. 오일러 각 $(\phi, \theta, \psi)$ 를 일반화 좌표로 쓰면 ⑥의 운동 에너지와 퍼텐셜 에너지 $U = M g\ell\cos\theta$ 에서

$$
\begin{aligned} \mathcal{L} &= \frac12I_1\left(\dot\theta^2 + \dot\phi^2\sin^2\theta\right)\\ &\quad + \frac12I_3\left(\dot\psi + \dot\phi\cos\theta\right)^2 - Mg\ell\cos\theta \end{aligned}
$$

이다. $\phi$ 와 $\psi$ 가 $\mathcal{L}$ 에 나타나지 않으므로(순환 좌표, 고전역학 「변분 원리와 라그랑주 역학」) 두 일반화 운동량이 보존된다.

$$
\begin{aligned}
p_\psi &= \frac{\partial\mathcal{L}}{\partial\dot\psi} = I_3\left(\dot\psi + \dot\phi\cos\theta\right)\\ &= I_3\omega_3 \equiv I_1a\\
p_\phi &= \frac{\partial\mathcal{L}}{\partial\dot\phi}\\ &= I_1\dot\phi\sin^2\theta + I_3\omega_3\cos\theta \equiv I_1b
\end{aligned}
$$

$p_\psi$ 는 대칭축 방향의 각운동량 $L_3$, $p_\phi$ 는 연직 방향의 각운동량 $L_z$ 이다. 중력의 토크가 수평이고 대칭축에도 수직이어서 두 성분을 바꾸지 못하기 때문이다. 상수를 $I_1$ 로 나눠 $a$, $b$ (단위 $\mathrm{s^{-1}}$)로 쓰면 식이 깔끔해진다. 셋째 보존량은 에너지

$$
\begin{aligned} E &= \frac12I_1\left(\dot\theta^2 + \dot\phi^2\sin^2\theta\right)\\ &\quad + \frac12I_3\omega_3^2 + Mg\ell\cos\theta \end{aligned}
$$

이다.

#### 1차원 문제로 줄이기 — 유효 퍼텐셜

$p_\phi$ 의 식에서 $\dot\phi = \dfrac{b - a\cos\theta}{\sin^2\theta}$ 이다. 이것을 에너지에 넣고 상수 $\tfrac12I_3\omega_3^2$ 를 옮기면

$$
\begin{aligned} E' &\equiv E - \frac12I_3\omega_3^2 = \frac12I_1\dot\theta^2 + U_\text{eff}(\theta)\\ U_\text{eff}(\theta) &\equiv \frac{I_1}{2}\frac{(b - a\cos\theta)^2}{\sin^2\theta} + Mg\ell\cos\theta \end{aligned}
$$

이 되어, 기울기 $\theta$ 만의 1차원 운동이 된다(고전역학 「중심력과 궤도 운동」의 유효 퍼텐셜과 같은 방법이다). $U_\text{eff}$ 는 $\theta \to 0$, $\pi$ 에서 무한대로 커지는 골짜기 모양이므로 $\theta$ 는 두 전환점 $\theta_1 \le \theta \le \theta_2$ 사이를 오간다. 이 오르내림이 **장동(nutation)** 이고, 그동안 $\dot\phi$ 로 축이 연직선 둘레를 도는 것이 **세차(precession)** 이다. $u = \cos\theta$ 로 바꾸면

$$
\begin{aligned} \dot u^2 &= f(u) \equiv (1 - u^2)(\alpha - \beta u) - (b - au)^2\\ \alpha &= \frac{2E'}{I_1}, \qquad \beta = \frac{2Mg\ell}{I_1} \end{aligned}
$$

인 3차식이 되고, 전환점은 $f(u) = 0$ 의 근 가운데 $[-1, 1]$ 안에 있는 두 근 $u_2 \le u_1$ 이다.

<!-- 그림 요청: 무거운 팽이의 유효 퍼텐셜 그래프. 가로축 θ(5°~60°), 세로축 U_eff(mJ, 16~45). 곡선 U_eff(θ) = (I1/2)(b − a cosθ)²/sin²θ + Mgℓ cosθ, 매개변수 I1 = 6.34×10⁻⁵ kg·m², a = 44.4 s⁻¹, b = a cos20°, Mgℓ = 0.01764 N·m(예제 13의 팽이를 ω3 = 150 rad/s 로 돌려 θ0 = 20° 에서 가만히 놓은 경우). 수평선 E′ = 16.58 mJ 를 긋고 곡선과 만나는 두 전환점 θ1 = 20.0°, θ2 = 29.3° 에 점선과 이름표, 최솟값(θ ≈ 24.3°, 16.37 mJ, 정상 세차의 기울기)에 점을 찍는다. 양 끝(θ → 0°)에서 곡선이 가파르게 올라감(5° 에서 약 43.8 mJ)을 보인다. -->

장동하는 동안 대칭축 끝이 단위 구 위에 그리는 자취는 $\dot\phi \propto b - au$ 의 부호에 따라 세 가지이다. $b - au$ 가 $u_2$ 와 $u_1$ 사이에서 부호를 바꾸지 않으면 **물결 모양**, 한쪽 끝에서 부호가 바뀌면 **고리 모양**, 정확히 위쪽 전환점에서 0이 되면 **뾰족점(커스프) 모양**이다. 기울인 팽이를 세차 없이 가만히 놓으면 마지막 경우가 된다.

<!-- 그림 요청: 무거운 대칭 팽이의 장동 자취 세 가지(세 칸). 각 칸은 대칭축 끝점이 그리는 곡선을 위에서 비스듬히 본 단위 구의 띠 위에 그린다: θ1 = 30°(위 경계 원)와 θ2 = 40°(아래 경계 원) 사이를 오르내리며 세차 방향(반시계)으로 나아가는 곡선. (가) 물결 모양: 두 원 사이를 매끄럽게 오르내림. (나) 고리 모양: 위 경계 근처에서 뒤로 돌아가는 작은 고리. (다) 뾰족점 모양: 위 경계에서 순간 정지하는 뾰족점. 각 칸 아래에 "b − a cosθ 의 부호가 바뀌지 않음 / 바뀜 / 위 전환점에서 0" 이라 적는다. -->

#### 정상 세차

장동 없이 $\theta = \theta_0$ 를 유지하며 일정한 $\dot\phi = \Omega$ 로 세차하는 **정상 세차(steady precession)** 의 조건은 $\theta$ 에 대한 라그랑주 방정식에 $\ddot\theta = 0$ 을 넣어 얻는다.

$$
\begin{aligned} I_1\ddot\theta &= I_1\dot\phi^2\sin\theta\cos\theta\\ &\quad - I_3\omega_3\dot\phi\sin\theta + Mg\ell\sin\theta \end{aligned}
$$

에서 $\sin\theta_0 \ne 0$ 이면

$$
\begin{aligned} &I_1\cos\theta_0\,\Omega^2 - I_3\omega_3\,\Omega + Mg\ell = 0\\ &\Omega_\pm = \frac{I_3\omega_3 \pm\sqrt{I_3^2\omega_3^2 - 4I_1Mg\ell\cos\theta_0}}{2I_1\cos\theta_0} \end{aligned}
$$

이다. 실근이 있으려면 ($\theta_0 < 90^\circ$ 일 때) $I_3^2\omega_3^2 \ge 4I_1Mg\ell\cos\theta_0$, 곧 **충분히 빨리 돌아야** 정상 세차가 가능하다. **빠른 팽이**($I_3^2\omega_3^2 \gg 4I_1Mg\ell$)에서 제곱근을 전개하면 두 근은

$$
\Omega_\text{느림} \approx \frac{Mg\ell}{I_3\omega_3}, \qquad \Omega_\text{빠름} \approx \frac{I_3\omega_3}{I_1\cos\theta_0}
$$

이다. 느린 세차는 일반물리학의 어림식 $\Omega = Mgr/(I\omega)$ 그 자체이며, 기울기 $\theta_0$ 와 무관하다. 빠른 세차는 중력이 거의 상관없는 운동으로, ⑧의 자유 세차 $L/I_1$ 과 같은 꼴이다. 보통 팽이에서 보는 것은 느린 세차이다.

#### 장동의 어림 — 가만히 놓은 빠른 팽이

빠르게 도는 팽이를 기울기 $\theta_0$ 에서 세차 없이($\dot\theta = \dot\phi = 0$) 놓아 보자. 그러면 $b = au_0$, $\alpha = \beta u_0$ ($u_0 = \cos\theta_0$)이고

$$
f(u) = (u_0 - u)\left[\beta(1 - u^2) - a^2(u_0 - u)\right]
$$

이므로 한 전환점은 $u_0$ 자신(위쪽), 다른 하나는 대괄호가 0인 곳이다. $a$ 가 크면 $u_0 - u \approx \beta\sin^2\theta_0/a^2$ 로 작고, 이를 각으로 바꾸면 ($du = -\sin\theta\,d\theta$)

$$
\Delta\theta \approx \frac{\beta\sin\theta_0}{a^2} = \frac{2I_1Mg\ell\sin\theta_0}{(I_3\omega_3)^2}
$$

이다. 팽이는 처음에 조금 '떨어졌다가' 다시 올라오기를 진동수

$$
\omega_\text{장동} \approx a = \frac{I_3\omega_3}{I_1}
$$

로 되풀이하고, 그동안 세차 각속도는 0과 $2Mg\ell/(I_3\omega_3)$ 사이를 오가 **평균적으로 느린 세차 $Mg\ell/(I_3\omega_3)$** 가 된다. 빨리 돌수록 장동은 빠르고($\propto\omega_3$) 작아져($\propto1/\omega_3^2$) 눈에 띄지 않는다. 실제 팽이에서는 바닥과의 마찰이 이 작은 장동을 빠르게 감쇠시켜 정상 세차만 남긴다.

<!-- 시뮬레이션 요청: (3D) 무거운 대칭 팽이의 세차와 장동. 고정점 위에 원판 팽이를 그리고 라그랑주 방정식(또는 오일러 각에 대한 운동 방정식)을 수치 적분한다. 슬라이더: 자전 각속도 ω3(50~600 rad/s), 처음 기울기 θ0(5°~80°), 처음 세차 각속도 φ̇0(−2배 ~ +2배의 느린 세차값), M g ℓ, I3/I1. 기본값은 예제 13의 팽이(I1 = 6.34×10⁻⁵ kg·m², I3 = 1.875×10⁻⁵ kg·m², Mgℓ = 0.01764 N·m, ω3 = 300 rad/s, θ0 = 20°, φ̇0 = 0)로 둔다. 잠자는 팽이를 보이는 '똑바로 세우기' 단추는 θ0 = 0.5° 로 놓는다. 대칭축 끝점의 자취를 남겨 물결·고리·뾰족점 모양이 바뀌는 것을 보여 주고, 옆 그래프에 U_eff(θ)와 에너지 E′ 수평선(전환점 θ1, θ2 표시), θ(t)·φ̇(t) 그래프를 함께 그린다. '정상 세차로 놓기' 단추는 Ω₋ 와 Ω₊ 를 계산해 초기값으로 넣고, ω3 를 줄여 잠자는 팽이 조건 I3²ω3² = 4I1Mgℓ 아래로 내려가면 똑바로 선 팽이가 쓰러지는 것을 보여 준다. -->

#### 잠자는 팽이

똑바로 선 팽이($\theta = 0$)가 흔들리지 않고 도는 것을 **잠자는 팽이(sleeping top)** 라 한다. $\theta = 0$ 근처에서는 $u = 1$ 이 $f(u)$ 의 근이 되어야 하므로 $b = a$, $\alpha = \beta$ 이고, $f(u) = (1 - u)^2\left[\beta(1 + u) - a^2\right]$ 이다. $u$ 가 1보다 조금 작은 곳에서 대괄호가 음수이면($\beta\cdot2 < a^2$) $f < 0$ 이라 $u$ 가 1에서 벗어날 수 없다(안정). 따라서 안정 조건은

$$
a^2 > 2\beta \quad\Longleftrightarrow\quad I_3^2\omega_3^2 > 4I_1Mg\ell
$$

이다. 마찰로 $\omega_3$ 이 이 값 아래로 줄어들면 팽이가 '잠에서 깨어' 비틀거리기 시작한다.

#### 예제 13 — 장난감 팽이의 세차와 장동

질량 0.060 kg, 반지름 2.5 cm 인 얇은 원판이 가벼운 굴대에 꽂혀, 원판 중심이 바닥의 접촉점에서 $\ell = 3.0\ \mathrm{cm}$ 위에 있다. 팽이가 $\omega_3 = 300\ \mathrm{rad/s}$ 로 돌며 $\theta_0 = 20^\circ$ 기울어 있다. (1) $I_3$, $I_1$ (2) 느린 세차와 빠른 세차의 어림값과 정확한 값 (3) 가만히 놓았을 때의 장동 진동수와 진폭을 구하시오.

**풀이**
(1) $I_3 = \tfrac12MR^2 = \tfrac12(0.060)(0.025)^2 = 1.875\times10^{-5}\ \mathrm{kg\cdot m^2}$. 고정점에 대해 $I_1 = \tfrac14MR^2 + M\ell^2 = 9.38\times10^{-6} + 5.40\times10^{-5} = 6.34\times10^{-5}\ \mathrm{kg\cdot m^2}$.
(2) $Mg\ell = 0.060\times9.80\times0.030 = 0.01764\ \mathrm{N\cdot m}$, $I_3\omega_3 = 5.63\times10^{-3}\ \mathrm{kg\cdot m^2/s}$.
느린 세차 어림 $\Omega \approx 0.01764/5.63\times10^{-3} = 3.14\ \mathrm{rad/s}$ (주기 약 2.0 s), 빠른 세차 어림 $\Omega \approx 5.63\times10^{-3}/(6.34\times10^{-5}\times\cos20^\circ) = 94.5\ \mathrm{rad/s}$.
정확한 근: $6.34\times10^{-5}(0.940)\Omega^2 - 5.63\times10^{-3}\Omega + 0.01764 = 0$ 에서 $\Omega = 3.25$, $91.2\ \mathrm{rad/s}$.
(3) $\omega_\text{장동} \approx I_3\omega_3/I_1 = 88.8\ \mathrm{rad/s}$ (약 14 Hz), $\Delta\theta \approx \dfrac{2(6.34\times10^{-5})(0.01764)\sin20^\circ}{(5.63\times10^{-3})^2} = 0.024\ \mathrm{rad} \approx 1.4^\circ$.

**점검** 빠른 팽이 조건의 비 $I_3^2\omega_3^2/(4I_1Mg\ell) = 7.1$ 이 1보다 꽤 크므로 어림값과 정확한 값의 차이가 몇 % 이다. 장동은 1.4° 의 떨림이 초당 14번이라 눈으로는 거의 안 보이고, 2초에 한 바퀴 도는 느린 세차만 보인다.

#### 예제 14 — 팽이가 깨어나는 회전 속도

예제 13의 팽이가 똑바로 서서 잠자려면 최소 몇 rad/s(몇 rpm)로 돌아야 하는가?

**풀이** $\omega_3 > \dfrac{2\sqrt{I_1Mg\ell}}{I_3} = \dfrac{2\sqrt{(6.34\times10^{-5})(0.01764)}}{1.875\times10^{-5}} = \dfrac{2(1.058\times10^{-3})}{1.875\times10^{-5}} = 113\ \mathrm{rad/s}$, 약 1080 rpm.

**점검** $\ell$ 이 크면(무게중심이 높으면) $I_1$ 과 $Mg\ell$ 이 함께 커져 더 빨리 돌아야 한다. 무게중심이 낮고 납작한 팽이가 오래 잠자는 까닭이다.

#### ✔ 바로 확인

1. (O/X) 무거운 대칭 팽이에서 연직 방향 각운동량 $L_z$ 와 대칭축 방향 각운동량 $L_3$ 은 모두 보존된다.
2. 빠른 팽이의 느린 세차 각속도는 자전 각속도 $\omega_3$ 를 2배로 하면 몇 배가 되는가? 장동 진폭은?
3. 빈칸: 잠자는 팽이의 안정 조건은 $I_3^2\omega_3^2 > $ (    ) 이다.

<details>
<summary>정답</summary>

1. O — $\phi$, $\psi$ 가 순환 좌표이다.
2. 세차 $\tfrac12$ 배, 장동 진폭 $\tfrac14$ 배.
3. $4I_1Mg\ell$

</details>

### ⑪ 자이로스코프 — 각운동량의 방향을 지키는 장치

#### 자이로 토크

빠르게 도는 회전체의 각운동량 $\mathbf{L} \approx I_3\omega_3\hat{\mathbf{e}}_3$ 의 방향을 각속도 $\boldsymbol{\Omega}$ 로 돌리려면 $\boldsymbol{\tau} = \boldsymbol{\Omega}\times\mathbf{L}$ 의 토크가 필요하다(디딤돌 3). 거꾸로 토크 $\boldsymbol{\tau}$ 를 주면 축은 토크 방향이 아니라 $\mathbf{L}$ 을 $\boldsymbol{\tau}$ 쪽으로 돌리는 방향, 곧 $\boldsymbol{\Omega} = \tau/L$ 로 세차한다. 이 '직각으로 반응하는' 성질이 자이로스코프의 모든 응용을 낳는다.

- **짐벌에 단 자이로스코프**: 마찰 없는 세 겹의 짐벌(고리)에 단 회전자에는 토크가 걸리지 않으므로 $\mathbf{L}$ 이 공간에 대해 방향을 유지한다. 비행기·우주선이 기울어도 회전자의 축은 그대로이므로, 짐벌의 각을 읽으면 자세를 안다(관성 항법).
- **자이로컴퍼스**: 회전자 축을 수평면에 묶어 두면, 지구의 자전 때문에 수평면이 공간에서 돌며 생기는 토크가 축을 지구 자전축의 수평 성분, 곧 진북 쪽으로 정렬시킨다. 자기장을 쓰지 않고 진북을 찾는다.
- **제어 모멘트 자이로**: 우주 정거장은 빠르게 도는 회전자의 축을 모터로 기울여, 그 반작용 토크 $-\boldsymbol{\Omega}\times\mathbf{L}$ 로 연료 없이 자세를 바꾼다.

<!-- 그림 요청: 세 겹 짐벌에 단 자이로스코프. 바깥 고리(받침대에 연직축으로 연결), 가운데 고리(수평축으로 연결), 안쪽 고리 속의 회전자(원판, 회전축 화살표 L)를 등각 투영으로 그린다. 받침대를 기울인 두 번째 그림을 옆에 두어, 받침대와 고리들은 기울었지만 회전자 축 L 의 방향은 처음과 같음을 점선으로 비교한다. -->

#### 예제 15 — 자전거 바퀴를 손으로 돌릴 때

질량 2.0 kg, 반지름 0.33 m 인 자전거 바퀴(질량이 테에 몰려 있다고 본다)의 굴대 양 끝을 두 손으로 잡고 있다. 바퀴가 테 속력 5.0 m/s 로 돌 때, 굴대를 수평면에서 0.50 rad/s 로 돌리려면 손이 어떤 토크를 주어야 하는가?

**풀이**
① $\omega = v/R = 5.0/0.33 = 15.2\ \mathrm{rad/s}$, $I = MR^2 = 0.218\ \mathrm{kg\cdot m^2}$, $L = I\omega = 3.30\ \mathrm{kg\cdot m^2/s}$.
② $\tau = \Omega L = 0.50\times3.30 = 1.65\ \mathrm{N\cdot m}$.
③ 방향: $\boldsymbol{\Omega}$ 는 연직, $\mathbf{L}$ 은 수평이므로 $\boldsymbol{\tau}$ 는 수평이고 $\mathbf{L}$ 에 수직이다. 손은 굴대를 '수평으로 돌리는' 것이 아니라 굴대의 한쪽 끝을 들어 올리고 다른 쪽을 누르는 짝힘을 주어야 한다. 두 손 사이가 0.20 m 이면 각 손의 힘은 약 8 N 이다.

**점검** 바퀴를 돌리지 않을 때는 굴대를 수평으로 돌리는 데 거의 힘이 들지 않는다. 회전하는 바퀴를 들고 방향을 바꿔 보면 손목이 엉뚱한 방향으로 비틀리는 것을 느끼는데, 이것이 1.65 N·m 의 자이로 토크이다. 예제 1의 자동차 바퀴($I \approx 1\ \mathrm{kg\cdot m^2}$ 정도라 하면 $I\omega_s\Omega \approx 27\ \mathrm{N\cdot m}$)도 같은 토크를 차축에 준다.

#### ✔ 바로 확인

1. (O/X) 마찰 없는 짐벌에 단 회전자의 축은 짐벌을 단 받침대를 어떻게 돌려도 공간에 대해 방향을 유지한다.
2. 빈칸: 회전자의 각운동량 $\mathbf{L}$ 을 각속도 $\boldsymbol{\Omega}$ 로 돌리는 데 필요한 토크는 (    )이다.
3. 예제 15에서 바퀴를 두 배 빠르게 돌리면 같은 빠르기로 굴대를 돌리는 데 필요한 토크는?

<details>
<summary>정답</summary>

1. O — 토크가 0이므로 $\mathbf{L}$ 이 보존된다.
2. $\boldsymbol{\Omega}\times\mathbf{L}$
3. 2배($3.3\ \mathrm{N\cdot m}$)

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 각운동량은 언제나 회전축(각속도) 방향이다 | $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 에서 관성곱이 있으면 $\mathbf{L}$ 이 기운다 | 주축 둘레로 돌 때만 $\mathbf{L} \parallel \boldsymbol{\omega}$. 예제 7의 아령은 $\mathbf{L}$ 이 축과 60° 를 이룬다 |
| 질량 중심이 축 위에 있으면 회전체는 진동하지 않는다 | 정적 균형은 1차 모멘트, 동적 균형은 2차 모멘트(관성곱)의 조건이다 | 관성곱이 0이어야(축이 주축이어야) 베어링 토크 $\boldsymbol{\omega}\times\mathbf{L}$ 이 사라진다 |
| 외부 토크가 없으면 회전축은 몸체 안에서 움직이지 않는다 | 보존되는 것은 공간에서의 $\mathbf{L}$ 이다. $\boldsymbol{\omega}$ 는 몸체 안에서 움직일 수 있다 | 자유 대칭 팽이의 $\boldsymbol{\omega}$ 는 몸체 원뿔을 그린다(지구의 챈들러 요동) |
| 오일러 방정식의 $\omega_i$ 는 공간 축 성분이다 | 공간 축에서는 $\mathsf{I}$ 가 시간에 따라 변한다 | 몸체에 붙은 주축 성분으로 써야 $I_k$ 가 상수이다 |
| 가장 큰 축과 가장 작은 축이 안정하므로 어느 쪽으로 돌려도 위성은 안정하다 | 완전한 강체에서만 맞다. 에너지 소산이 있으면 $L$ 고정 아래 $T$ 가 최소인 상태로 간다 | 소산이 있으면 **가장 큰 축**만 안정하다(최대 축 규칙) |
| 팽이가 서 있는 것은 회전이 중력을 상쇄하기 때문이다 | 중력의 토크는 그대로 작용하며 $L_z$, $L_3$ 를 바꾸지 않고 $\mathbf{L}$ 의 수평 방향만 돌린다 | 토크는 세차를 일으킨다. 회전이 느려지면 $I_3^2\omega_3^2 < 4I_1Mg\ell$ 에서 잠자는 팽이가 불안정해진다 |
| 세차 각속도 $Mg\ell/(I_3\omega_3)$ 는 정확한 식이다 | 정상 세차의 2차 방정식에서 빠른 팽이 극한을 취한 근이다 | 정확한 식은 $I_1\cos\theta\,\Omega^2 - I_3\omega_3\Omega + Mg\ell = 0$ 이며, 장동이 있으면 이 값은 평균값이다 |
| $\omega_3 = \dot\psi$ 이다 | 몸체 3축 둘레의 각속도에는 세차의 성분이 섞인다 | $\omega_3 = \dot\psi + \dot\phi\cos\theta$ |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 평가 대상이 아니며, 강체 회전이 양자역학·기하학·공학으로 어떻게 이어지는지 보여 주기 위한 것이다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 해석역학(대학원) | 회전군 SO(3) 위의 운동, 푸아송 괄호로 쓴 오일러 방정식, 코발레프스카야 팽이 같은 적분 가능한 경우의 분류 |
| 분자 분광학 | 비대칭 팽이 분자의 회전 준위와 스펙트럼 해석, 원심 뒤틀림 |
| 천체 역학·측지학 | 지구 회전 변동(극운동, 하루 길이 변화), 행성의 자전축 혼돈 |
| 우주 공학 | 위성 자세 동역학과 제어, 유연 구조물·연료 출렁임의 영향 |
| 컴퓨터 그래픽스·로봇 | 쿼터니언과 회전의 보간, 강체 시뮬레이션의 기하학적 적분법 |

### 맛보기 ① 강체의 양자 회전자

양자역학에서 각운동량의 크기는 $\hbar^2 J(J+1)$ 로 양자화된다(「양자역학」 각운동량 단원). 자유 회전의 에너지 $T = L_1^2/2I_1 + L_2^2/2I_2 + L_3^2/2I_3$ 를 그대로 연산자로 바꾸면 분자의 회전 해밀토니안이 된다. 대칭 팽이($I_1 = I_2$)이면 몸체 축 성분 $L_3 = \hbar K$ 도 양자화되어

$$
\begin{aligned} E_{JK} &= \frac{\hbar^2J(J+1)}{2I_1} + \hbar^2K^2\left(\frac{1}{2I_3} - \frac{1}{2I_1}\right)\\ \lvert K\rvert &\le J \end{aligned}
$$

이다. 고전적인 ⑨의 에너지 타원면과 각운동량 구의 교선(폴호드)은 양자역학에서 회전 준위의 배열로 바뀐다. 비대칭 팽이인 물 분자의 준위는 이 식처럼 닫힌 꼴로 쓸 수 없어 행렬을 대각화해 구하며, 중간 축 근처의 분리선은 준위 간격이 촘촘해지는 곳에 해당한다.

### 맛보기 ② 쿼터니언과 기하학적 위상 — 떨어지는 고양이

오일러 각은 짐벌 잠금이라는 특이점을 가진다. 회전을 4성분 단위 벡터인 **쿼터니언**으로 나타내면 특이점이 없고, 회전의 합성이 곱셈 하나로 된다. 그래서 우주선 자세 계산과 3차원 게임 엔진은 쿼터니언을 쓴다. 또 각운동량이 0인 채로도 몸의 모양을 바꾸는 순서를 잘 고르면 자세를 바꿀 수 있다. 등을 아래로 떨어뜨린 고양이가 발로 착지하는 것이 그 예이며, 모양 공간에서 닫힌 고리를 돌면 자세가 그 고리가 둘러싼 '넓이'만큼 바뀐다는 **기하학적 위상**의 생각으로 설명된다. 우주인이 공중에서 몸을 돌리는 방법, 각운동량 없이 자세를 바꾸는 로봇 설계가 같은 원리를 쓴다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 자세의 기술 | 오일러 각, 회전 행렬 | 쿼터니언, 리 군 SO(3)와 그 리 대수 |
| 자유 회전 | 대칭 팽이 풀이, 선형화한 안정성 | 타원 함수로 쓴 일반 해, 폴호드의 기하, 비선형 안정성 |
| 무거운 팽이 | 대칭 팽이, 빠른 팽이 근사 | 적분 가능한 팽이의 분류, 혼돈 팽이 |
| 지구 회전 | 오일러 주기와 챈들러 요동의 정성적 차이 | 탄성·유체 지구의 회전 이론, 측지 관측 자료 분석 |
| 응용 | 자이로 토크, 최대 축 규칙 | 위성 자세 제어 설계, 유연체 동역학 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 인공위성의 자세 제어

- **원리** 최대 축 규칙(⑨), 자이로 토크(⑪), 오일러 방정식(⑦).
- **어디에 쓰이나** 스핀 안정 위성은 가장 큰 주축 둘레로 돌게 설계하고, 남은 흔들림은 일부러 넣은 감쇠 장치(흔들림 감쇠기)로 없앤다. 3축 안정 위성과 우주 망원경은 반작용 휠의 회전 속도를 바꿔 각운동량을 주고받으며, 무거운 우주 정거장은 제어 모멘트 자이로로 자세를 잡는다. 모든 설계의 출발점은 위성의 관성 텐서이다.

### 사례 2. 지구 회전의 정밀 측정

- **원리** 자유 세차(⑧)와 토크에 의한 세차(문제 17).
- **어디에 쓰이나** 먼 퀘이사를 여러 전파 망원경으로 동시에 관측하는 기법과 위성 항법 관측망은 자전축의 극운동(챈들러 요동과 1년 주기 운동)과 하루 길이의 변화를 매일 측정한다. 이 자료가 없으면 위성 항법의 위치 계산과 우주 탐사선의 궤도 결정이 수 m 씩 틀어진다. 지구 내부의 탄성과 핵·맨틀의 결합을 연구하는 자료로도 쓰인다.

### 사례 3. 회전 기계의 밸런싱

- **원리** 동적 불균형(⑤)과 베어링 토크 $\boldsymbol{\omega}\times\mathbf{L}$.
- **어디에 쓰이나** 자동차 바퀴, 터빈 회전자, 하드 디스크, 원심 분리기는 두 평면에 평형추를 달아 질량 중심과 주축을 모두 회전축에 맞춘다(두 평면 밸런싱). 베어링 힘이 $\omega^2$ 에 비례하므로(예제 7) 빠르게 도는 기계일수록 작은 관성곱도 큰 진동과 피로 파괴를 일으킨다.

### 사례 4. 관성 항법과 자이로 센서

- **원리** 짐벌 자이로스코프(⑪), 회전 기준틀의 시간 미분.
- **어디에 쓰이나** 잠수함·항공기의 관성 항법 장치는 자이로스코프와 가속도계로 위성 신호 없이 위치를 추적한다. 스마트폰과 드론의 자이로 센서는 회전체 대신 진동하는 미세 구조가 받는 코리올리 힘으로 각속도를 잰다. 측정한 각속도를 적분해 자세를 구하는 계산에 이 단원의 오일러 각이나 쿼터니언이 쓰인다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 위성 자세 제어 엔지니어 | 관성 텐서 측정, 자세 동역학 모델링과 제어기 설계 | 항공우주공학과, 기계공학과, 물리학과 |
| 측지·지구물리 연구원 | 지구 회전·극운동 관측 자료 분석 | 지구과학과, 천문학과, 물리학과 |
| 회전 기계 진동 엔지니어 | 터빈·모터의 밸런싱과 진동 진단 | 기계공학과 |
| 항법·센서 개발자 | 관성 측정 장치와 자세 추정 알고리즘 개발 | 전자공학과, 기계공학과, 물리학과 |
| 분자 분광학 연구원 | 회전 스펙트럼으로 분자 구조 결정 | 화학과, 물리학과 |
| 게임·시뮬레이션 물리 엔진 개발자 | 강체 동역학의 수치 적분과 충돌 처리 | 컴퓨터공학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 오일러 방정식을 적분해 중간 축 불안정 보기

**목표** 자유 회전의 오일러 방정식을 수치 적분하여 세 주축 둘레 회전의 안정성을 비교하고, 성장률을 선형화 이론과 비교한다.

**준비물** python(numpy, matplotlib) 또는 스프레드시트

**과정**
1. 예제 12의 책($I = 4.33, 2.93, 1.49\times10^{-3}\ \mathrm{kg\cdot m^2}$)을 쓴다. 중간 축 둘레로 $\Omega = 4\pi\ \mathrm{rad/s}$, 나머지 두 성분에 $10^{-3}\Omega$ 의 흔들림을 준다.
2. 아래 코드(4차 룽게–쿠타법, 시간 간격 $10^{-4}$ s)로 3 s 동안 적분하고 $\omega_1, \omega_2, \omega_3$ 를 그린다.
3. $2T$ 와 $L^2$ 의 상대 변화가 $10^{-8}$ 보다 작은지 확인한다(수치 오차 점검).
4. 처음 회전축을 가장 큰 축, 가장 작은 축으로 바꿔 되풀이한다.
5. 중간 축의 경우 흔들림 성분의 로그를 시간에 대해 그려 처음 직선 구간의 기울기를 이론값 $\lambda = 7.0\ \mathrm{s^{-1}}$ 과 비교한다.

```python
import numpy as np
I = np.array([4.33e-3, 2.93e-3, 1.49e-3])
def f(w):
    return np.array([(I[1]-I[2])*w[1]*w[2]/I[0],
                     (I[2]-I[0])*w[2]*w[0]/I[1],
                     (I[0]-I[1])*w[0]*w[1]/I[2]])
Om, dt = 4*np.pi, 1e-4
w = np.array([1e-3*Om, Om, 1e-3*Om])   # 중간 축(2축) 둘레 회전
out = []
for n in range(30000):
    k1 = f(w); k2 = f(w+dt/2*k1); k3 = f(w+dt/2*k2); k4 = f(w+dt*k3)
    w = w + dt/6*(k1+2*k2+2*k3+k4)
    out.append(w.copy())
out = np.array(out)
print("2T:", np.sum(I*w**2), "L^2:", np.sum((I*w)**2))
```

**결과 기록 표**

| 처음 회전축 | 흔들림의 최대 상대 크기 | 뒤집힘(중간 축 성분의 부호 바뀜) 시각 | 측정한 성장률 또는 진동수 | 이론값 |
|---|---|---|---|---|
| 가장 큰 축 | | | | 진동 약 12 rad/s |
| 중간 축 | | | | 성장 7.0 s⁻¹ |
| 가장 작은 축 | | | | 진동 약 7.1 rad/s |

**생각해 보기**
1. 중간 축 둘레의 회전에서 $\omega_2$ 의 부호는 대략 몇 초마다 바뀌는가? 처음 흔들림을 $10^{-6}$ 으로 줄이면 첫 뒤집힘까지의 시간은 어떻게 변하는가?
2. 오일러법(1차)으로 바꾸면 $2T$ 와 $L^2$ 이 어떻게 되는가? 보존량이 수치 적분의 검사 도구가 되는 까닭을 설명하시오.
3. 각 식의 오른쪽에 $-\gamma(\omega_k - \ldots)$ 꼴의 소산 항을 넣어 $L^2$ 은 지키고 $T$ 만 줄이도록 하면, 가장 작은 축 둘레의 회전이 어떻게 되는지 예측하고 확인해 보자.

### 활동 B. (실험) 스마트폰 자이로 센서로 중간 축 정리 확인하기

**목표** 스마트폰을 던져 돌리며 내장 자이로 센서로 세 축 각속도를 기록하고, 중간 축 둘레 회전의 뒤집힘을 자료로 확인한다.

**준비물** 자이로 센서 자료를 기록·내보낼 수 있는 앱이 깔린 스마트폰, 두꺼운 매트리스나 쿠션, 자, 저울

**과정**
1. 스마트폰의 질량과 세 변의 길이를 재어 균일한 직육면체로 보고 세 주 관성 모멘트를 계산한다. 센서 축이 어느 변과 나란한지 앱의 설명으로 확인한다.
2. 매트리스 위 30 cm 높이에서 전화기를 각 축 둘레로 돌려 위로 살짝 던지고, 매트리스 위에서 받는다. 축마다 5번씩 기록한다.
3. 자료에서 공중에 있던 구간(가속도 센서 값이 거의 0인 구간)만 골라 $\omega_x, \omega_y, \omega_z$ 를 그린다.
4. 중간 축 둘레의 회전에서 그 축 성분의 부호가 바뀌는 시각과, 그동안 다른 두 성분이 커지는 모양을 활동 A의 수치 결과와 비교한다.

**결과 기록 표**

| 던진 축 | 처음 각속도(rad/s) | 공중 시간(s) | 다른 성분의 최대 크기 / 처음 각속도 | 뒤집힘 여부 |
|---|---|---|---|---|
| 가장 큰 축(화면에 수직) | | | | |
| 중간 축(짧은 변) | | | | |
| 가장 작은 축(긴 변) | | | | |

**생각해 보기**
1. 휴대폰 케이스와 카메라 돌출부 때문에 실제 주축이 변과 조금 어긋나 있다면 측정에 어떤 영향을 주는가?
2. 공중 시간 동안 $L^2 = \sum(I_k\omega_k)^2$ 이 일정하게 유지되는가? 일정하지 않다면 무엇 때문인가?

> [!WARNING]
> 반드시 두꺼운 매트리스나 쿠션 위에서, 낮은 높이로 던진다. 딱딱한 바닥이나 얼굴 위로 던지지 않으며, 주변의 깨질 물건을 치운다. 전화기 낙하로 인한 파손은 실험자 책임이므로 보호 케이스를 끼운 채 하는 것이 좋다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 질량 $m$ 인 질점 두 개가 $(a, a, 0)$ 과 $(-a, -a, 0)$ 에 가벼운 막대로 이어져 있다. 원점에 대한 관성 텐서를 쓰고, 주 관성 모멘트와 주축을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathsf{I} = ma^2\begin{pmatrix} 2 & -2 & 0\\ -2 & 2 & 0\\ 0 & 0 & 4\end{pmatrix}$, 주 관성 모멘트 $0$ (막대 방향 $(1,1,0)/\sqrt2$), $4ma^2$ ($(1,-1,0)/\sqrt2$ 와 $\hat{\mathbf{z}}$)

각 질점에서 $r^2 = 2a^2$, $xy = a^2$ 이므로 $I_{xx} = I_{yy} = 2ma^2$, $I_{zz} = 4ma^2$, $I_{xy} = -2ma^2$. $xy$ 블록의 고유값은 $2 \mp 2$. 막대 둘레의 관성 모멘트가 0인 것은 질점이 축 위에 있기 때문이다(회전자). 검산: 대각합 $8ma^2 = 0 + 4 + 4$.

</details>

**2.** 질량 $M$, 반지름 $R$ 인 균일한 구의 표면 위 한 점 P 를 고정점으로 하여 구가 P 를 지나는 접선 방향 축 둘레로 돈다. 이 축에 대한 관성 모멘트를 텐서 꼴의 평행축 정리로 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\tfrac75MR^2$

$\mathbf{d} = R\hat{\mathbf{z}}$ 로 잡으면 $\mathsf{I}(\mathrm{P}) = \tfrac25MR^2\mathsf{1} + MR^2\,\mathrm{diag}(1, 1, 0) = \mathrm{diag}\left(\tfrac75, \tfrac75, \tfrac25\right)MR^2$. 접선 방향은 $x$ 또는 $y$ 이므로 $\tfrac75MR^2$. 구르는 구의 접촉점 축에 대한 관성 모멘트와 같다.

</details>

**3.** 주 관성 모멘트가 $(1, 2, 3)\times10^{-2}\ \mathrm{kg\cdot m^2}$ 인 강체가 몸체 성분 $\boldsymbol{\omega} = (2, 1, 1)\ \mathrm{rad/s}$ 로 돈다. $\mathbf{L}$, 회전 운동 에너지, $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 사이의 각을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathbf{L} = (0.02, 0.02, 0.03)\ \mathrm{kg\cdot m^2/s}$, $T = 0.045\ \mathrm{J}$, 약 $27^\circ$

$T = \tfrac12\boldsymbol{\omega}\cdot\mathbf{L} = \tfrac12(0.04 + 0.02 + 0.03) = 0.045\ \mathrm{J}$. $\cos\theta = \dfrac{0.09}{\sqrt{0.0017}\sqrt6} = 0.891$, $\theta = 27.0^\circ$.

</details>

**4.** 미식축구공을 길쭉한 대칭 팽이($I_3 = 0.60I_1$)로 본다. 대칭축 둘레로 초당 10바퀴 돌며 작게 흔들리도록 던졌을 때 (1) 공에 붙은 기준틀에서 본 $\boldsymbol{\omega}$ 의 회전 빠르기와 방향 (2) 공간에서 본 대칭축의 흔들림 빠르기를 구하시오(흔들림 각은 작다).

<details>
<summary>정답 및 해설</summary>

**정답** (1) 초당 4바퀴, 자전과 반대 방향 (2) 초당 약 6번

(1) $\Omega_b = \dfrac{I_3 - I_1}{I_1}\omega_3 = -0.40\,\omega_3$. (2) $\dot\phi = \dfrac{I_3\omega_3}{I_1\cos\theta} \approx 0.60\,\omega_3$, 초당 약 6번. 접시(예제 11)와 달리 흔들림이 자전보다 느리다.

</details>

**5.** 세 변의 길이가 1 : 2 : 3 인 균일한 직육면체를 자유롭게 돌려 던진다. 어느 변에 나란한 축 둘레의 회전이 불안정한가? 내부 마찰로 에너지를 천천히 잃는다면 결국 어느 축 둘레로 돌게 되는가?

<details>
<summary>정답 및 해설</summary>

**정답** 길이 2인 변에 나란한 축(중간 축)이 불안정하다. 결국 길이 1인 변에 나란한 축(가장 큰 축) 둘레로 돈다.

주 관성 모멘트는 나머지 두 변의 제곱합에 비례하여 길이 1, 2, 3 인 변의 축에 대해 $13 : 10 : 5$ 이다. 중간 값 10의 축이 불안정하다(중간 축 정리). 에너지 소산이 있으면 $L$ 고정 아래 $T = L^2/2I$ 가 최소인 $I = 13$ 의 축으로 간다.

</details>

### 응용

**6.** 질량 $M$, 한 변 $a$ 인 균일한 정사각형 판이 $xy$ 평면의 $0 \le x, y \le a$ 를 차지한다. 꼭짓점(원점)에 대한 관성 텐서와 주 관성 모멘트, 주축을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathsf{I} = Ma^2\begin{pmatrix} 1/3 & -1/4 & 0\\ -1/4 & 1/3 & 0\\ 0 & 0 & 2/3\end{pmatrix}$, 주 관성 모멘트 $\tfrac{1}{12}Ma^2$ (대각선 $(1,1,0)/\sqrt2$), $\tfrac{7}{12}Ma^2$ ($(1,-1,0)/\sqrt2$), $\tfrac23Ma^2$ ($\hat{\mathbf{z}}$)

$I_{xx} = \int y^2\,dm = Ma^2/3$, $I_{xy} = -\int xy\,dm = -Ma^2/4$, 수직축 정리로 $I_{zz} = 2Ma^2/3$. $xy$ 블록의 고유값은 $\tfrac13 \mp \tfrac14$. 꼭짓점을 지나는 대각선은 질량 중심도 지나므로 그 축의 값 $\tfrac{1}{12}Ma^2$ 은 질량 중심 축의 값과 같다.

</details>

**7.** 질량 10 kg, 반지름 0.20 m 인 균일한 원판이 회전축에 끼워졌는데, 원판의 대칭축이 회전축과 $1.0^\circ$ 어긋나 있다(원판 중심은 축 위). 회전축이 100 rad/s 로 돌 때 베어링이 주어야 하는 토크와, 간격 0.30 m 인 두 베어링이 받는 힘의 크기를 구하고 원판의 무게와 비교하시오.

<!-- 그림 요청: 수평 회전축(양 끝 베어링 간격 0.30 m) 가운데에 원판이 끼워져 있는데, 원판 면이 축에 수직인 면에서 1.0° 기울어져 있다(기울기를 과장해서 그림). 원판의 대칭축 e3 와 회전축 ω 사이의 각 δ = 1.0° 를 표시한다. 베어링 힘은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** 약 17 N·m, 약 58 N (무게 98 N 의 약 60 %)

원판의 주 관성 모멘트는 $I_3 = \tfrac12MR^2 = 0.20$, $I_1 = \tfrac14MR^2 = 0.10\ \mathrm{kg\cdot m^2}$. $\boldsymbol{\omega}$ 를 대칭축 방향과 지름 방향으로 나누면 $\omega\cos\delta$, $\omega\sin\delta$ 이고, $\mathbf{L}$ 의 축에 수직인 성분은 $(I_3 - I_1)\omega\sin\delta\cos\delta$ 이다. $\tau = \omega L_\perp = (I_3 - I_1)\omega^2\sin\delta\cos\delta = 0.10\times10^4\times0.01745 = 17.4\ \mathrm{N\cdot m}$, $F = \tau/0.30 = 58\ \mathrm{N}$. 이 힘이 초당 16번 방향을 바꾼다. 1° 의 조립 오차가 무게의 60 % 에 이르는 진동 하중을 만든다.

</details>

**8.** (1) 축이 수평($\theta = 90^\circ$)인 자이로스코프에서 정상 세차의 식이 근 하나 $\Omega = Mg\ell/(I_3\omega_3)$ 만 가짐을 보이시오. 이 값은 어림식이 아니라 정확한가? (2) 질량 0.15 kg, 반지름 3.0 cm 인 원판 회전자가 200 rad/s 로 돌고, 받침점에서 질량 중심까지 4.0 cm 일 때 세차 각속도는? (3) 축이 수평보다 아래로 처진 경우($\theta > 90^\circ$)에는 회전이 아무리 느려도 정상 세차가 가능함을 보이시오.

<!-- 그림 요청: 받침점 O 위에 놓인 원판 자이로스코프. 회전축이 연직선(z축)과 각 θ 를 이루며, 받침점에서 원판 중심까지 거리 ℓ, 원판의 자전 각속도 ω3 화살표(축 방향), 중력 Mg(원판 중심에서 아래로)를 표시. 세 경우를 나란히: θ < 90°(축이 위로 기욺), θ = 90°(수평), θ > 90°(축이 아래로 처짐). 세차 방향이나 세차 각속도는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 정확하다 (2) 4.36 rad/s (3) 판별식이 늘 양수

(1) $I_1\cos\theta\,\Omega^2 - I_3\omega_3\Omega + Mg\ell = 0$ 에서 $\cos90^\circ = 0$ 이므로 1차 방정식이 되어 $\Omega = Mg\ell/(I_3\omega_3)$ 이 정확한 해이다(여기서 $\omega_3$ 은 몸체 3축 성분의 각속도).
(2) $I_3 = \tfrac12(0.15)(0.030)^2 = 6.75\times10^{-5}\ \mathrm{kg\cdot m^2}$, $\Omega = \dfrac{0.15\times9.80\times0.040}{6.75\times10^{-5}\times200} = 4.36\ \mathrm{rad/s}$ (일반물리학 「회전 운동과 각운동량」의 4.4 rad/s 와 같다).
(3) $\cos\theta < 0$ 이면 판별식 $I_3^2\omega_3^2 - 4I_1Mg\ell\cos\theta > 0$ 이다. 두 근의 곱 $Mg\ell/(I_1\cos\theta) < 0$ 이므로 양의 근과 음의 근이 하나씩 있다. $\omega_3 \to 0$ 이면 원뿔 진자처럼 매달려 도는 운동이 된다.

</details>

**9.** 지구를 강체로 보면 $(C - A)/A = 0.00328$ 이다. (1) 오일러 주기를 일 단위로 구하시오(항성일 = 0.9973 일). (2) 관측된 챈들러 주기 433일을 강체 공식으로 설명하려면 $(C - A)/A$ 가 실제로 얼마라야 하는가? (3) 그 값이 실제 값보다 작은 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 304일 (2) 약 0.00230 (3) 서술

(1) $T_b = \dfrac{A}{C - A}\times0.9973 = 305\times0.9973 = 304$ 일.
(2) $(C - A)/A = 0.9973/433 = 2.30\times10^{-3}$ (실제 값의 약 70 %).
(3) 지구가 탄성체여서 자전축이 어긋나면 적도 부풂이 새 축 쪽으로 일부 따라가 부풂의 '실효 어긋남'이 줄어든다. 해양과 유체 핵의 응답도 더해진다. 그래서 강체보다 복원 효과가 약해 주기가 길다.

</details>

### 융합·서술형

**10. [우주 공학]** 길쭉한 위성을 긴 축(주 관성 모멘트 $I_\text{작}$) 둘레로 돌려 안정시키려 했는데, 위성에 달린 유연한 안테나가 흔들리며 에너지를 조금씩 소모한다. 가로축의 주 관성 모멘트는 $I_\text{큰} = 10I_\text{작}$ 이다. (1) 외부 토크가 없을 때 보존되는 양과 줄어드는 양을 쓰시오. (2) 긴 축 회전과 가로축 회전의 회전 운동 에너지 비를 같은 $L$ 에서 구하시오. (3) 이 위성이 결국 어떤 회전을 하게 되는지, 그리고 이를 막는 설계 방법을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathbf{L}$ 보존, $T$ 감소 (2) 10 : 1 (3) 서술

(2) $T = L^2/2I$ 이므로 $T_\text{긴 축}/T_\text{가로축} = I_\text{큰}/I_\text{작} = 10$.
(3) **예시 답안** 에너지가 줄어도 $L$ 은 그대로이므로 위성은 같은 $L$ 에서 에너지가 더 낮은 상태로 옮겨 가야 한다. 가장 낮은 상태는 가장 큰 축 둘레의 회전이므로, 긴 축 회전은 점점 흔들림이 커져 결국 가로축 둘레로 구르는 회전(가로 텀블링)이 된다. 막으려면 위성을 납작하게 만들어 회전축이 가장 큰 축이 되게 하거나, 흔들림을 감지해 바로잡는 능동 제어·감쇠 장치를 단다.

**채점 포인트** ① $L$ 보존과 $T$ 감소의 구별 ② $T = L^2/2I$ 로 에너지 비 계산 ③ 최대 축 규칙으로 결론 ④ 설계 대책

</details>

**11. [화학 연계]** 메테인($\mathrm{CH_4}$), 암모니아($\mathrm{NH_3}$), 벤젠($\mathrm{C_6H_6}$), 물($\mathrm{H_2O}$), 이산화 탄소($\mathrm{CO_2}$)를 구형 팽이·대칭 팽이(납작한/길쭉한)·비대칭 팽이·회전자로 분류하고, 분자 대칭으로 근거를 대시오. 회전 스펙트럼이 가장 단순한 분자와 가장 복잡한 분자는?

<details>
<summary>정답 및 해설</summary>

**정답** 메테인 구형 팽이, 암모니아 대칭 팽이(납작한: 3중 축 둘레의 관성 모멘트가 더 크다), 벤젠 대칭 팽이(납작한), 물 비대칭 팽이, 이산화 탄소 회전자

메테인은 3중 대칭축이 여러 개라 관성 텐서가 단위 행렬의 상수배이다. 암모니아는 3중 축 하나($n \ge 3$ 이면 수직 방향이 축퇴), 벤젠은 6중 축에 원자가 평면에 있어 수직축 정리로 $I_3 = 2I_1$ 인 납작한 팽이이다. 물은 2중 축뿐이라 세 값이 모두 다르다(예제 5). 선형 분자 $\mathrm{CO_2}$ 는 분자축 둘레의 관성 모멘트가 (핵을 질점으로 보면) 0이다.
가장 단순: 회전자 $\mathrm{CO_2}$ (준위가 $J$ 하나로 정해짐, 다만 쌍극자 모멘트가 없어 순수 회전 흡수 스펙트럼은 나타나지 않고 라만으로 본다). 쌍극자가 있는 것 가운데 가장 복잡: 비대칭 팽이 $\mathrm{H_2O}$.

**채점 포인트** ① 대칭축의 차수로 축퇴 판단 ② 평면 분자에 수직축 정리 적용 ③ 분류에 따른 스펙트럼 복잡도 비교

</details>

**12. [생활·물리 연계]** 자전거(사람 포함 80 kg, 질량 중심 높이 1.0 m)가 5.0 m/s 로 반지름 10 m 의 곡선을 돈다. 두 바퀴는 각각 질량 2.0 kg, 반지름 0.33 m 의 테로 본다. (1) 기울지 않고 돌기 위해 필요한 몸의 기울기 각을 구하시오. (2) 그 기울기에서 중력이 접지선 둘레로 만드는 토크와, 두 바퀴의 방향을 바꾸는 데 드는 자이로 토크를 비교하시오. (3) "자전거가 넘어지지 않는 것은 바퀴의 자이로 효과 때문이다"라는 주장을 평가하시오.

<!-- 그림 요청: 곡선을 도는 자전거를 뒤에서 본 그림. 자전거와 사람이 연직에서 각 θ 만큼 곡선 안쪽으로 기울어 있고, 질량 중심(지면에서 높이 1.0 m)에 중력 mg 를 아래로 표시, 접지점과 곡선 중심 방향(반지름 10 m)을 화살표로 표시. 바퀴의 회전 방향만 작은 휘어진 화살표로 그리고, 기울기 값과 토크는 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 14° (2) 중력 토크 약 190 N·m, 자이로 토크 약 3.3 N·m (3) 서술

(1) $\tan\theta = v^2/(g\rho) = 25/98 = 0.255$, $\theta = 14.3^\circ$.
(2) 중력 토크 $mgh\sin\theta = 80\times9.80\times1.0\times0.247 = 194\ \mathrm{N\cdot m}$. 자이로 토크는 바퀴 하나에 $\Omega L = (0.50)(0.218\times15.2) = 1.65$, 두 바퀴 합 $3.3\ \mathrm{N\cdot m}$ 으로 약 2 % 이다.
(3) **예시 답안** 보통 속력에서 자이로 토크는 기울기를 정하는 중력·원심력 토크의 몇 % 에 불과하므로 주된 원인이 아니다. 자전거가 균형을 잡는 것은 넘어지려는 쪽으로 앞바퀴를 틀어 바퀴를 몸 아래로 가져오는 조향(사람의 조작과 앞포크의 기하학적 설계)이 주 역할을 하고, 자이로 효과는 조향을 거드는 작은 기여를 한다.

**채점 포인트** ① 기울기 각 계산 ② 두 토크의 크기 비교 ③ 주장의 정량적 평가와 다른 기작의 제시

</details>

### 실력 다지기

**13.** 예제 2의 정육면체(꼭짓점 고정)가 (1) 몸체 대각선 $(1,1,1)/\sqrt3$ 방향 (2) 면 대각선 $(1,1,0)/\sqrt2$ 방향 둘레로 각속도 $\omega$ 로 돈다. 각각 $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 사이의 각, 그 축에 대한 관성 모멘트를 구하고, 어느 경우에 베어링 토크가 필요한지 말하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0°, $\tfrac16Ma^2$, 토크 불필요 (2) 약 40°, $\tfrac{5}{12}Ma^2$, 토크 필요

(1) 몸체 대각선은 주축(예제 4)이라 $\mathbf{L} = \tfrac16Ma^2\boldsymbol{\omega}$.
(2) $\mathsf{I}(1,1,0)/\sqrt2 = Ma^2\left(\tfrac{5}{12}, \tfrac{5}{12}, -\tfrac12\right)/\sqrt2$. $I_{\hat n} = \hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}} = \tfrac12\left(\tfrac{5}{12} + \tfrac{5}{12}\right) = \tfrac{5}{12}Ma^2$. $\lvert\mathbf{L}\rvert = \dfrac{\sqrt{86}}{12\sqrt2}Ma^2\omega = 0.546\,Ma^2\omega$ 이므로 $\cos\theta = \dfrac{\mathbf{L}\cdot\hat{\mathbf{n}}}{\lvert\mathbf{L}\rvert} = \dfrac{5/12}{0.546} = 0.763$, $\theta = 40.3^\circ$. 주축이 아니므로 $\boldsymbol{\omega}\times\mathbf{L} \ne 0$ 의 토크가 필요하다.

</details>

**14.** 주 관성 모멘트가 $I_1 = 1$, $I_2 = 2$, $I_3 = 3$ (같은 단위)인 강체가 다음 처음 각속도로 자유 회전을 시작한다. 각 경우 $D = L^2/2T$ 를 구하고, $\mathbf{L}$ 이 몸체에서 어느 축 둘레를 맴도는지 판정하시오. (가) $(0.2, 1.0, 0.3)$ (나) $(0.3, 0.2, 1.0)$ (다) $(1.0, 0.3, 0.2)$

<details>
<summary>정답 및 해설</summary>

**정답** (가) $D = 2.10$, 3축 (나) $D = 2.92$, 3축 (다) $D = 1.32$, 1축

(가) $L^2 = 0.04 + 4 + 0.81 = 4.85$, $2T = 0.04 + 2 + 0.27 = 2.31$, $D = 2.10 > I_2$. 처음에는 거의 2축 둘레로 돌지만 분리선의 3축 쪽에 있어 3축 둘레를 크게 돌며 2축 방향 성분이 부호를 바꾼다(뒤집힘).
(나) $L^2 = 0.09 + 0.16 + 9 = 9.25$, $2T = 0.09 + 0.08 + 3 = 3.17$, $D = 2.92$ 로 $I_3 = 3$ 에 가깝다. 3축 근처의 작은 고리.
(다) $L^2 = 1 + 0.36 + 0.36 = 1.72$, $2T = 1 + 0.18 + 0.12 = 1.30$, $D = 1.32 < I_2$. 1축 근처.
$I_1 \le D \le I_3$ 이 늘 성립하는지도 확인하자.

</details>

**15.** 질량 0.10 kg, 반지름 3.0 cm 의 얇은 원판 팽이의 원판 중심이 고정점에서 4.0 cm 위에 있다. 400 rad/s 로 돌려 $\theta_0 = 30^\circ$ 에서 세차 없이 가만히 놓았다. 빠른 팽이 근사로 (1) 장동의 진동수와 진폭 (2) 평균 세차 각속도와 세차 각속도의 최댓값을 구하고 (3) 이 근사가 타당한지 점검하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 98.6 rad/s(약 15.7 Hz), 약 1.3° (2) 평균 2.18 rad/s, 최대 4.36 rad/s (3) 비 11 ≫ 1 로 타당

$I_3 = \tfrac12(0.10)(0.030)^2 = 4.50\times10^{-5}$, $I_1 = \tfrac14(0.10)(0.030)^2 + 0.10(0.040)^2 = 1.825\times10^{-4}\ \mathrm{kg\cdot m^2}$, $Mg\ell = 0.0392\ \mathrm{N\cdot m}$, $I_3\omega_3 = 0.0180$.
(1) $\omega_\text{장동} = 0.0180/1.825\times10^{-4} = 98.6\ \mathrm{rad/s}$. $\Delta\theta = \dfrac{2(1.825\times10^{-4})(0.0392)(0.5)}{0.0180^2} = 0.0221\ \mathrm{rad} = 1.27^\circ$.
(2) 평균 $Mg\ell/(I_3\omega_3) = 2.18\ \mathrm{rad/s}$, 최대는 그 2배.
(3) $I_3^2\omega_3^2/(4I_1Mg\ell) = 3.24\times10^{-4}/2.86\times10^{-5} = 11.3$. 축은 위쪽 전환점에서 순간 정지하는 뾰족점 모양의 자취를 그린다.

</details>

**16.** 오일러 각을 일반화 좌표로 쓰는 라그랑주 방정식에서 $\psi$ 에 대한 방정식이 셋째 오일러 방정식 $I_3\dot\omega_3 - (I_1 - I_2)\omega_1\omega_2 = \tau_3$ 이 됨을 보이시오. (힌트: ⑥의 식에서 $\partial\omega_1/\partial\psi = \omega_2$, $\partial\omega_2/\partial\psi = -\omega_1$, $\partial\omega_3/\partial\dot\psi = 1$ 이고, $\psi$ 에 짝지어진 일반화 힘은 $\tau_3$ 이다.)

<details>
<summary>정답 및 해설</summary>

**정답** 아래 유도

$T = \tfrac12(I_1\omega_1^2 + I_2\omega_2^2 + I_3\omega_3^2)$. $\omega_1$, $\omega_2$ 는 $\dot\psi$ 를 포함하지 않으므로 $\partial T/\partial\dot\psi = I_3\omega_3$. $\partial T/\partial\psi = I_1\omega_1\omega_2 + I_2\omega_2(-\omega_1) = (I_1 - I_2)\omega_1\omega_2$. 라그랑주 방정식 $\dfrac{d}{dt}\dfrac{\partial T}{\partial\dot\psi} - \dfrac{\partial T}{\partial\psi} = Q_\psi = \tau_3$ 에 넣으면 $I_3\dot\omega_3 - (I_1 - I_2)\omega_1\omega_2 = \tau_3$. 나머지 두 식은 몸체 축의 이름을 돌려 같은 결론을 얻는다. 몸체 기준틀의 벡터 방법(⑦)과 변분 원리가 같은 운동 방정식을 준다.

</details>

### 도전

**17. [지구 자전축의 세차]** 적도가 부푼 지구에 태양이 주는 평균 토크는 $\tau = \dfrac{3GM_\odot}{2r^3}(C - A)\sin\varepsilon\cos\varepsilon$ ($r$: 태양까지 거리, $\varepsilon = 23.44^\circ$: 자전축 기울기)이다. 달에 대해서도 같은 꼴이다. (1) 자전 각운동량 $C\omega$ 가 이 토크로 세차하는 각속도가 $\Omega = \dfrac{3GM}{2r^3\omega}\dfrac{C - A}{C}\cos\varepsilon$ 임을 보이시오. (2) $GM_\odot/r^3 = n_\odot^2$ ($n_\odot$: 지구의 공전 각속도), 달에 대해서는 $GM_\text{달}/r^3 = n_\text{달}^2\,\dfrac{m_\text{달}}{M_\text{지구} + m_\text{달}}$ 을 써서 태양과 달에 의한 세차를 각각 ″/년 단위로 구하고, 세차 주기를 구하시오. ($\omega = 7.292\times10^{-5}\ \mathrm{rad/s}$, $(C - A)/C = 0.003273$, 1년 $= 3.156\times10^7\ \mathrm{s}$, 항성월 27.32일, $m_\text{달}/M_\text{지구} = 1/81.30$) (3) 일반물리학에서 이 세차를 약 2만 6천 년 주기라 했다. 계산과 비교하고, 계산에서 무시한 것을 하나 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) 태양 약 15.9″/년, 달 약 34.6″/년, 합 약 50.6″/년, 주기 약 25,600년 (3) 서술

(1) 토크는 $\mathbf{L}$ 에 수직이고 크기 $\tau$ 이다. $\mathbf{L}$ 의 수평 성분 $C\omega\sin\varepsilon$ 이 세차 각속도 $\Omega$ 로 돌므로 $\tau = \Omega\,C\omega\sin\varepsilon$ (⑪의 $\boldsymbol{\Omega}\times\mathbf{L}$). 정리하면 주어진 식이다.
(2) $n_\odot = 2\pi/3.156\times10^7 = 1.991\times10^{-7}\ \mathrm{s^{-1}}$. $\Omega_\odot = \dfrac{1.5(1.991\times10^{-7})^2}{7.292\times10^{-5}}(0.003273)(0.9175) = 2.45\times10^{-12}\ \mathrm{rad/s}$, 1년에 $7.73\times10^{-5}\ \mathrm{rad} = 15.9''$.
$n_\text{달} = 2\pi/(27.32\times86400) = 2.662\times10^{-6}\ \mathrm{s^{-1}}$, 질량 인자 $1/82.30$. $\Omega_\text{달} = \Omega_\odot\times\dfrac{(2.662\times10^{-6})^2}{(1.991\times10^{-7})^2}\times\dfrac{1}{82.30} = 2.17\,\Omega_\odot$, 약 34.6″/년.
합 50.6″/년, 주기 $360\times3600/50.6 = 2.56\times10^4$ 년.
(3) **예시 답안** 관측값(약 50.3″/년, 약 2만 6천 년)과 1 % 안에서 맞는다. 계산은 궤도를 원으로, 토크를 공전 주기에 걸쳐 평균하고, 달 궤도면이 황도면에서 약 5° 기운 것과 그 궤도면의 18.6년 세차(이것이 지구 자전축의 장동을 만든다)를 무시했다.

**채점 포인트** ① $\tau = \Omega L\sin\varepsilon$ 의 기하 ② 태양·달 각각의 수치 ③ 달이 태양의 약 2배임을 확인 ④ 근사의 한계 지적

</details>

**18. [수치 계산의 오류 찾기]** 한 학생이 활동 A의 코드를 쓰면서 셋째 식을 `(I[1]-I[0])*w[0]*w[1]/I[2]` 로 잘못 입력했다. (1) 올바른 오일러 방정식에서 $dT/dt = 0$ 임을 보이시오. (2) 잘못된 코드에서는 $dT/dt$ 가 어떻게 되는가? 이 오류가 보존량 점검으로 드러나는 까닭을 설명하시오. (3) 중간 축 둘레의 회전으로 시험했다면 흔들림 성장률은 어떻게 잘못 나오는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) $dT/dt = 2(I_2 - I_1)\omega_1\omega_2\omega_3 \ne 0$ (3) 성장 대신 진동이 나온다

(1) $\dot T = \sum I_k\omega_k\dot\omega_k = \omega_1\omega_2\omega_3[(I_2 - I_3) + (I_3 - I_1) + (I_1 - I_2)] = 0$.
(2) 셋째 항의 부호가 바뀌면 대괄호가 $(I_2 - I_3) + (I_3 - I_1) - (I_1 - I_2) = 2(I_2 - I_1)$ 이 되어 $\dot T = 2(I_2 - I_1)\omega_1\omega_2\omega_3$ 이다. 일반적으로 0이 아니므로 $T$ 와 $L^2$ 이 수치 오차($10^{-8}$)보다 훨씬 크게 변한다. 시간 간격을 줄여도 변화가 사라지지 않으면 적분법의 오차가 아니라 식의 오류이다.
(3) 2축 둘레의 선형화 식 $\ddot\omega_1 = k\,\Omega^2\omega_1$ 에서 올바른 계수 $k = \dfrac{(I_2 - I_3)(I_1 - I_2)}{I_1I_3}$ 가 잘못된 코드에서는 $\dfrac{(I_2 - I_3)(I_2 - I_1)}{I_1I_3}$ 이 되어 부호가 바뀐다. 책에서는 $(I_2 - I_3) > 0$, $(I_1 - I_2) > 0$ 이므로 계수가 음수가 되어 흔들림이 자라지 않고 진동한다. 실험(활동 B)과 정반대이다.

**채점 포인트** ① 순환 대칭으로 $\dot T = 0$ 증명 ② 오류가 만드는 $\dot T$ 의 식 ③ 시간 간격을 바꿔 적분 오차와 식 오류를 구별 ④ 선형화 계수의 부호 변화

</details>

**19. [실험 설계]** 모양이 불규칙한 부품의 질량 중심에 대한 관성 텐서를 비틀림 진자(비틀림 상수 $\kappa$, 주기 $P = 2\pi\sqrt{I/\kappa}$)로 재려 한다. (1) 텐서의 독립 성분은 몇 개이며, 서로 다른 몇 개의 축에 대해 관성 모멘트를 재야 하는가? 축 $\hat{\mathbf{n}}$ 에 대해 잰 값이 $I_{\hat n} = \hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}}$ 임을 이용하시오. (2) 몸체 좌표 $x, y, z$ 축과 $(\hat{\mathbf{x}} + \hat{\mathbf{y}})/\sqrt2$, $(\hat{\mathbf{y}} + \hat{\mathbf{z}})/\sqrt2$, $(\hat{\mathbf{z}} + \hat{\mathbf{x}})/\sqrt2$ 축에 대해 잰 값(모의 자료, 단위 $10^{-3}\ \mathrm{kg\cdot m^2}$)이 4.0, 5.0, 6.0, 3.5, 5.5, 5.5 이다. 관성 텐서를 구하시오. (3) 주 관성 모멘트를 구하고 대각합·행렬식으로 검산하시오. (4) 부품을 고정하는 받침의 관성 모멘트를 빼지 않으면 어떤 성분이 어떻게 틀리는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 6개, 6개 축 (2) $\mathsf{I} = \begin{pmatrix} 4.0 & -1.0 & 0.5\\ -1.0 & 5.0 & 0\\ 0.5 & 0 & 6.0\end{pmatrix}$ (3) 3.31, 5.50, 6.19 (4) 서술

(1) 대칭 행렬이라 독립 성분은 6개이고, 한 축의 측정이 일차 방정식 하나를 주므로 6개의 독립된 축이 필요하다.
(2) $(\hat{\mathbf{x}} + \hat{\mathbf{y}})/\sqrt2$ 에 대해 $I_{\hat n} = \tfrac12(I_{xx} + I_{yy}) + I_{xy}$ 이므로 $I_{xy} = 3.5 - 4.5 = -1.0$, 같은 방법으로 $I_{yz} = 5.5 - 5.5 = 0$, $I_{zx} = 5.5 - 5.0 = 0.5$.
(3) $(-1, 2, 1)$ 을 넣으면 $\mathsf{I}(-1,2,1) = (-5.5, 11, 5.5)$ 이므로 5.5 가 고유값이다. 특성 방정식을 $(\lambda - 5.5)(\lambda^2 - 9.5\lambda + 20.5) = 0$ 으로 인수분해하면 $\lambda = 3.31, 6.19$. 검산: 합 15.0 = 대각합, 곱 $5.5\times20.5 = 112.75 = \det\mathsf{I}$.
(4) 받침의 관성 모멘트가 모든 측정값에 같은 양 $I_0$ 로 더해진다면 대각 성분은 $I_0$ 만큼 커지지만, 관성곱은 $I_{\hat n} - \tfrac12(I_{xx} + I_{yy})$ 에서 $I_0$ 가 상쇄되어 영향을 받지 않는다. 따라서 주축 방향은 그대로이고 주 관성 모멘트만 모두 $I_0$ 만큼 커진다. 받침만 따로 재어 빼거나 무게가 다른 기준 물체로 $\kappa$ 와 $I_0$ 를 함께 보정한다.

**채점 포인트** ① 독립 성분 수와 측정 축 수 ② 대각선 축 측정으로 관성곱 계산 ③ 고유값과 불변량 검산 ④ 계통 오차가 대각 성분에만 들어가는 까닭

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **강체**의 자유도는 6(병진 3 + 회전 3)이고, 모든 점의 속도는 $\mathbf{v} = \mathbf{V}_A + \boldsymbol{\omega}\times\mathbf{r}_{AP}$ 이다. 각속도 벡터는 기준점과 무관하게 하나이며, 무한소 회전이 교환되므로 벡터로 더할 수 있다.
- **관성 텐서** $I_{ij} = \int(r^2\delta_{ij} - x_ix_j)\,dm$ 는 실대칭 행렬이고 $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ 이다. 대각 성분은 관성 모멘트, 비대각 성분은 관성곱의 음수이다.
- **평행축 정리**: $I_{ij}(\mathrm{O}) = I^\text{cm}_{ij} + M(d^2\delta_{ij} - d_id_j)$. 질량 중심과 다른 점 사이에서만 이 꼴이다.
- 관성 텐서를 대각화하면 **주축**과 **주 관성 모멘트**가 나온다. 대칭면의 법선과 회전 대칭축은 주축이다. 구형·대칭(납작한/길쭉한)·비대칭 팽이로 분류한다.
- $T = \tfrac12\boldsymbol{\omega}\cdot\mathsf{I}\boldsymbol{\omega} = \tfrac12\sum I_k\omega_k^2$. 주축이 아닌 축으로 돌리면 $\mathbf{L}$ 이 기울어 베어링이 $\boldsymbol{\tau} = \boldsymbol{\omega}\times\mathbf{L}$ 을 주어야 한다(동적 불균형).
- **오일러 각** $(\phi, \theta, \psi)$ 로 자세를 나타내며 $\omega_3 = \dot\psi + \dot\phi\cos\theta$ 등이다. $\theta = 0$ 에서 짐벌 잠금이 생긴다.
- **오일러 방정식** $I_1\dot\omega_1 - (I_2 - I_3)\omega_2\omega_3 = \tau_1$ (순환)은 몸체 주축에서 쓴 $d\mathbf{L}/dt = \boldsymbol{\tau}$ 이다. 자유 회전에서는 $T$ 와 $L^2$ 이 보존된다.
- **자유 대칭 팽이**: 몸체에서 $\boldsymbol{\omega}$ 가 $\Omega_b = (I_3 - I_1)\omega_3/I_1$ 로 돌고, 공간에서 대칭축이 $\mathbf{L}$ 둘레를 $L/I_1$ 로 돈다. 지구의 오일러 주기 약 304일, 탄성 때문에 실제 챈들러 요동은 약 433일이다.
- **중간 축 정리**: 가장 큰 축·가장 작은 축 둘레의 회전은 안정, 중간 축은 불안정하다. 에너지 소산이 있으면 가장 큰 축만 안정하다.
- **무거운 대칭 팽이**: $L_z$, $L_3$, $E$ 보존으로 $\theta$ 만의 유효 퍼텐셜 문제가 된다. 빠른 팽이의 느린 세차 $Mg\ell/(I_3\omega_3)$, 장동 진동수 $I_3\omega_3/I_1$, 잠자는 팽이 조건 $I_3^2\omega_3^2 > 4I_1Mg\ell$.

| 주요 식 | 쓰임 |
|---|---|
| $I_{ij} = \int(r^2\delta_{ij} - x_ix_j)\,dm$, $\mathbf{L} = \mathsf{I}\boldsymbol{\omega}$ | 관성 텐서와 각운동량 |
| $I_{ij}(\mathrm{O}) = I^\text{cm}_{ij} + M(d^2\delta_{ij} - d_id_j)$ | 평행축 정리 |
| $\mathsf{I}\hat{\mathbf{e}}_k = I_k\hat{\mathbf{e}}_k$, $I_{\hat n} = \hat{\mathbf{n}}\cdot\mathsf{I}\hat{\mathbf{n}}$ | 주축, 임의 축의 관성 모멘트 |
| $T = \tfrac12\sum_k I_k\omega_k^2$, $\boldsymbol{\tau} = \boldsymbol{\omega}\times\mathbf{L}$ | 회전 에너지, 고정축의 베어링 토크 |
| $\omega_3 = \dot\psi + \dot\phi\cos\theta$ (외 2개) | 오일러 각의 각속도 |
| $I_1\dot\omega_1 - (I_2 - I_3)\omega_2\omega_3 = \tau_1$ (순환) | 오일러 방정식 |
| $\Omega_b = \dfrac{I_3 - I_1}{I_1}\omega_3$, $\dot\phi = \dfrac{L}{I_1}$ | 자유 대칭 팽이의 세차 |
| $\ddot\omega_2 = \dfrac{(I_3 - I_1)(I_1 - I_2)}{I_2I_3}\Omega^2\omega_2$ | 회전 안정성(중간 축 정리) |
| $I_1\cos\theta\,\Omega^2 - I_3\omega_3\Omega + Mg\ell = 0$ | 무거운 팽이의 정상 세차 |
| $\omega_\text{장동} \approx I_3\omega_3/I_1$, $\Delta\theta \approx 2I_1Mg\ell\sin\theta_0/(I_3\omega_3)^2$ | 빠른 팽이의 장동 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 강체(rigid body) | 입자 사이 거리가 변하지 않는 물체의 이상화, 자유도 6 |
| 각속도 벡터 | 강체 전체의 순간 회전을 나타내는 하나의 벡터, 기준점과 무관 |
| 관성 텐서(inertia tensor) | $\mathbf{L}$ 과 $\boldsymbol{\omega}$ 를 잇는 3×3 실대칭 행렬 $I_{ij}$ |
| 관성곱(product of inertia) | 관성 텐서 비대각 성분의 음수 $\int x_ix_j\,dm$ |
| 주축(principal axes) | 관성 텐서의 고유벡터 방향, 이 축 둘레로 돌 때만 $\mathbf{L} \parallel \boldsymbol{\omega}$ |
| 주 관성 모멘트 | 관성 텐서의 고유값 $I_1, I_2, I_3$ |
| 대칭 팽이 | 두 주 관성 모멘트가 같은 강체(납작한·길쭉한) |
| 동적 불균형 | 회전축이 주축이 아니어서 베어링에 회전하는 토크가 걸리는 상태 |
| 오일러 각 | 자세를 정하는 세 각(세차각 $\phi$, 기울기 $\theta$, 자전각 $\psi$) |
| 짐벌 잠금 | $\theta = 0$ 에서 두 오일러 각을 구별할 수 없게 되는 특이점 |
| 오일러 방정식 | 몸체 주축 기준틀에서 쓴 강체 회전의 운동 방정식 |
| 몸체 원뿔·공간 원뿔 | 자유 대칭 팽이에서 $\boldsymbol{\omega}$ 가 몸체와 공간에서 그리는 원뿔 |
| 챈들러 요동 | 지구 자전축이 지표에 대해 약 433일 주기로 도는 자유 세차 |
| 중간 축 정리 | 주 관성 모멘트가 중간인 축 둘레의 자유 회전은 불안정하다는 정리 |
| 장동(nutation) | 무거운 팽이의 기울기 $\theta$ 가 두 전환점 사이를 오르내리는 운동 |
| 잠자는 팽이 | 똑바로 서서 흔들림 없이 도는 팽이, $I_3^2\omega_3^2 > 4I_1Mg\ell$ 일 때 안정 |

### 다음 단원으로

⑨에서 중간 축 둘레의 작은 흔들림을 선형화하자 $\ddot\omega_2 = k\Omega^2\omega_2$ 꼴이 나왔고, $k < 0$ 이면 흔들림이 진동했다. 강체의 회전에 국한되지 않고, 안정한 평형 근처의 **작은 진동**은 언제나 이렇게 선형 방정식으로 줄어든다. 자유도가 여럿이면 질량 행렬과 힘 상수 행렬이 나타나고, 그 문제를 푸는 도구는 이 단원에서 관성 텐서에 썼던 바로 그 **고유값 문제와 대각화**이다. 다음 단원 「결합 진동과 파동」에서는 이중 진자와 분자 진동의 기준 진동 방식을 구하고, 진동자의 수를 무한히 늘려 줄의 파동 방정식에 이른다.
