# 전자기학 10. 전기역학과 상대성 이론 — 전기장과 자기장은 한 텐서의 두 얼굴
<!-- prev: emag-9, cmech-10, umath-9, emag-4, emag-6 -->
<!-- next: qmech-1, optics-1 -->

> [!NOTE]
> **이 단원의 범위**
> - 맥스웰 방정식과 로런츠 불변성: 갈릴레이 변환과의 충돌, 전하의 불변성
> - 자기 현상의 상대론적 해석: 전류가 흐르는 도선 옆을 움직이는 전하
> - 전기장·자기장의 변환 법칙, 등속 운동하는 점전하의 장(납작해진 장선)
> - 4-전류와 4-퍼텐셜, 전자기장 텐서 $F^{\mu\nu}$ 와 그 쌍대 텐서
> - 공변 꼴의 맥스웰 방정식 $\partial_\mu F^{\mu\nu} = \mu_0 J^\nu$ 와 로런츠 힘 $dp^\mu/d\tau = qF^{\mu\nu}U_\nu$
> - 장의 두 불변량 $E^2 - c^2B^2$, $\mathbf{E}\cdot\mathbf{B}$ 와 그 쓰임
> - 상대론적 입자의 전자기장 속 운동: 사이클로트론 진동수 $qB/\gamma m$, 자기 강성, $\mathbf{E}\times\mathbf{B}$ 표류와 $E > cB$ 인 경우, 싱크로트론과 선형 가속기

**학습 목표**

1. 맥스웰 방정식이 갈릴레이 변환에서는 꼴이 바뀌고 로런츠 변환에서는 바뀌지 않음을 보이고, 전하가 로런츠 불변량이라는 실험적 근거를 설명할 수 있다.
2. 전류가 흐르는 중성 도선 옆을 움직이는 전하가 받는 자기력을, 전하의 정지 기준틀에서 본 전기력과 힘의 변환으로 다시 얻을 수 있다.
3. 로런츠 힘과 힘의 변환에서 전기장·자기장의 변환 법칙을 유도하고, 등속 운동하는 점전하의 장과 $\mathbf{E}\times\mathbf{B}$ 표류 기준틀에 적용할 수 있다.
4. 4-퍼텐셜 $A^\mu = (V/c, \mathbf{A})$ 에서 전자기장 텐서 $F^{\mu\nu}$ 의 성분을 계산하고, 텐서 변환으로 장의 변환 법칙을 다시 얻을 수 있다.
5. 공변 꼴의 맥스웰 방정식과 로런츠 힘을 성분으로 풀어 3차원 꼴과 같음을 확인하고, 전하 보존과 게이지 불변성이 그 구조에서 나옴을 설명할 수 있다.
6. 장의 두 불변량으로 "자기장만 있는 기준틀", "전기장만 있는 기준틀", "$\mathbf{E}\parallel\mathbf{B}$ 인 기준틀"이 있는지 판정하고 그 기준틀을 찾을 수 있다.
7. 상대론적 입자의 사이클로트론 운동, 교차장 속 운동, 직선 가속을 풀어 사이클로트론·싱크로트론·선형 가속기의 설계 수치를 어림할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 로런츠 변환·4-벡터·상대론적 힘(고전역학 10), 텐서와 민코프스키 계량(수학 도구 9), 로런츠 힘과 교차장(전자기학 4), 맥스웰 방정식(전자기학 6), 퍼텐셜과 게이지(전자기학 9) |
| STEP 2. 기초 다지기 | 4-기울기와 달랑베르 연산자, 반대칭 텐서와 축벡터, 힘의 변환 |
| STEP 3. 핵심 개념 | 로런츠 불변성 → 자기력의 상대론적 기원 → 장의 변환 → 움직이는 점전하 → 4-전류·4-퍼텐셜 → 장 텐서 → 공변 맥스웰 방정식 → 공변 로런츠 힘 → 불변량 → 사이클로트론·싱크로트론 → 교차장 → 선형 가속 |
| STEP 4. 오개념 바로잡기 | "자기장은 상대론적 효과이므로 없어도 된다", "움직이는 전하의 장은 지연 위치를 가리킨다" 같은 착각 |
| STEP 5. 대학원·연구로 | 에너지–운동량 텐서와 라그랑지안 밀도, 등가 광자 방법 |
| STEP 6. 생활·산업·진로 | 대형 강입자 충돌기의 자석, 방사광 가속기, 의료용 선형 가속기, 홀 추력기 |

---

## 🗺️ 단원 들어가기

1905년 아인슈타인의 논문 「움직이는 물체의 전기역학에 대하여」는 시간과 공간 이야기로 시작하지 않는다. 첫 문단은 자석과 도선 고리의 이야기이다. 자석을 고리 쪽으로 움직이면 자석 둘레에 유도 전기장이 생기고 그것이 고리 속 전자를 민다. 고리를 자석 쪽으로 움직이면 전기장은 없고 고리 속 전자가 자기장 속을 움직여 로런츠 힘을 받는다. 설명은 전혀 다른데 고리에 흐르는 전류는 **정확히 같다**. 상대 운동만이 중요한 현상에 대해 이론이 "누가 정말 움직이는가"를 따지는 두 가지 설명을 내놓는 것은 이상하다는 것이 그 논문의 출발점이었다.

전자기학 6 에서 우리는 이 두 설명을 '선속 규칙'이라는 한 식으로 묶었다. 그러나 왜 그래야 하는지는 묻지 않았다. 이 단원에서 답이 나온다. 전기장과 자기장은 따로따로의 두 장이 아니라 하나의 4차원 텐서 $F^{\mu\nu}$ 의 성분이고, 관찰자가 움직이면 4-벡터의 시간 성분과 공간 성분이 섞이듯 전기장과 자기장이 섞인다. 자석 옆의 정지한 관찰자가 '자기장'이라고 부르는 것의 일부를, 고리와 함께 움직이는 관찰자는 '전기장'이라고 부른다.

이 관점은 계산의 도구이기도 하다. 빠르게 지나가는 양성자의 장은 쿨롱 장을 로런츠 변환하기만 하면 얻어진다. 전류가 흐르는 도선이 옆을 지나는 전하를 끌어당기는 힘은 초속 1 mm 도 안 되는 전자의 표류 속도가 만든 $10^{-14}$ 정도의 전하 밀도 차이로 설명된다. 대형 강입자 충돌기가 왜 8 T 의 자석을, 전자 가속기가 왜 수 km 의 직선 터널을 필요로 하는지도 이 단원의 식 몇 줄로 계산된다.

```mermaid
flowchart LR
    A["고전역학 10<br/>로런츠 변환·4-벡터"] --> B["맥스웰 방정식의<br/>로런츠 불변성"]
    B --> C["자기력의<br/>상대론적 기원"]
    C --> D["장의 변환 법칙"]
    D --> E["움직이는 점전하의 장<br/>납작한 장선"]
    B --> F["4-전류·4-퍼텐셜"]
    F --> G["전자기장 텐서<br/>F^μν"]
    G --> H["공변 맥스웰 방정식<br/>∂_μF^μν = μ₀J^ν"]
    G --> I["공변 로런츠 힘"]
    G --> J["장의 불변량"]
    I --> K["사이클로트론·싱크로트론"]
    J --> L["E×B 표류와 E > cB"]
    K --> M["양자역학 1·광학 1"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「현대 물리」 | 두 가설, 로런츠 변환의 결과, 시간 팽창·길이 수축, $E^2 = (pc)^2 + (mc^2)^2$ | 상대론이 전자기학에서 태어났다는 것을 장의 변환으로 확인한다 |
| 고전역학 10 「특수 상대성 이론」 | 로런츠 변환 행렬 $\Lambda^\mu{}_\nu$, 신속도, 4-속도 $U^\mu = \gamma_u(c, \mathbf{u})$, 4-운동량 $p^\mu = (E/c, \mathbf{p})$, 민코프스키 힘 $K^\mu = dp^\mu/d\tau$, 쌍곡선 운동 | 전자기력이 민코프스키 힘의 한 예이고, 그 꼴이 $qF^{\mu\nu}U_\nu$ 임을 보인다 |
| 수학 도구 9 「변분법과 텐서」 '지표 표기', '스칼라·벡터·2계 텐서', '4-벡터와 민코프스키 계량' | 합 규약, 레비-치비타 기호, 2계 텐서의 변환 $T' = RTR^\mathsf{T}$, 계량 $\eta_{\mu\nu}$ | 4차원 2계 반대칭 텐서 $F^{\mu\nu}$ 와 그 변환 $F' = \Lambda F\Lambda^\mathsf{T}$ |
| 전자기학 4 「정자기학」 '로런츠 힘과 사이클로트론 운동', '교차한 전기장과 자기장' | $\mathbf{F} = q(\mathbf{E} + \mathbf{u}\times\mathbf{B})$, $\omega_c = qB/m$, 표류 속도 $\mathbf{E}\times\mathbf{B}/B^2$, "$E > cB$ 이면 이 풀이가 성립하지 않는다" | 상대론적 운동 방정식으로 다시 풀고, $E > cB$ 인 경우의 운동을 구한다 |
| 전자기학 6 「전자기 유도와 맥스웰 방정식」 | 미분형 맥스웰 방정식, 운동 기전력과 선속 규칙 | 맥스웰 방정식을 두 줄의 텐서 방정식으로 쓰고, 운동 기전력과 유도 기전력이 한 현상임을 보인다 |
| 전자기학 7 「전자기장의 보존 법칙」 | 연속 방정식, 맥스웰 변형력 텐서, 에너지–운동량 텐서 맛보기 | 연속 방정식이 $\partial_\mu J^\mu = 0$ 이라는 4차원 발산식이 된다 |
| 전자기학 9 「퍼텐셜과 복사」 | 게이지 변환, 로런츠 게이지, 지연 퍼텐셜, 리에나르–비헤르트 퍼텐셜과 장, 라머 공식 | 로런츠 게이지가 공변 조건 $\partial_\mu A^\mu = 0$ 임을 보이고, 등속 점전하의 장을 지연 퍼텐셜 없이 장의 변환만으로 얻는다 |

### 준비 운동 (사전 진단)

**Q1.** 고전역학 10 의 표준 배치($S'$ 이 $S$ 에 대해 $+x$ 방향으로 $v$)에서 4-벡터 $A^\mu = (A^0, A^1, A^2, A^3)$ 의 변환을 쓰시오.

**Q2.** 4-운동량 $p^\mu = (E/c, \mathbf{p})$ 의 불변량은 무엇이며, 계량 $(+,-,-,-)$ 에서 $p_\mu$ 의 성분은?

**Q3.** 전자기학 4 의 결과에 따르면 $\mathbf{E} = E\hat{\mathbf{y}}$, $\mathbf{B} = B\hat{\mathbf{z}}$ 인 교차장 속 하전 입자의 표류 속도는 무엇인가? 그 속도로 움직이는 기준틀에서 전기장은 어떻게 보일 것이라 짐작하는가?

**Q4.** 전자기학 9 의 로런츠 게이지 조건을 $V$ 와 $\mathbf{A}$ 로 쓰시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $A'^0 = \gamma(A^0 - \beta A^1)$, $A'^1 = \gamma(A^1 - \beta A^0)$, $A'^2 = A^2$, $A'^3 = A^3$. $(ct, x)$ 와 똑같이 바뀐다.

**Q2.** $p_\mu p^\mu = E^2/c^2 - p^2 = m^2c^2$. $p_\mu = (E/c, -\mathbf{p})$.

**Q3.** $\mathbf{v}_d = \mathbf{E}\times\mathbf{B}/B^2 = (E/B)\hat{\mathbf{x}}$. 그 기준틀에서 입자는 순수한 원운동을 하므로 전기장이 없어 보일 것이다(③에서 $E' = 0$ 을 확인한다).

**Q4.** $\nabla\cdot\mathbf{A} + \dfrac{1}{c^2}\dfrac{\partial V}{\partial t} = 0$.

</details>

---

## STEP 2. 🧱 기초 다지기

> [!NOTE]
> **이 단원의 기호** 기준틀 $S'$ 의 속도는 $\mathbf{v}$ ($\beta = v/c$, $\gamma = 1/\sqrt{1-\beta^2}$), 입자의 속도는 $\mathbf{u}$ ($\gamma_u$)로 구별한다. 운동 에너지는 전자기학 4 처럼 $K$ 이다. **$\tau$ 는 고유 시간**이다. 전자기학의 다른 단원에서 부피 요소로 쓴 $d\tau$ 와 겹치므로, 이 단원에서는 부피 요소를 $d^3r$ 로 쓴다. 계량은 $\eta_{\mu\nu} = \mathrm{diag}(1,-1,-1,-1)$, $x^\mu = (ct, \mathbf{r})$ 이다.

### 디딤돌 1. 4-기울기와 달랑베르 연산자

스칼라장 $f(x)$ 의 변화 $df = \dfrac{\partial f}{\partial x^\mu}dx^\mu$ 는 불변량이고 $dx^\mu$ 는 위 지표 4-벡터이므로, $\partial f/\partial x^\mu$ 는 **아래 지표** 4-벡터처럼 바뀐다. 그래서

$$
\begin{aligned}
\partial_\mu &\equiv \frac{\partial}{\partial x^\mu} = \left(\frac{1}{c}\frac{\partial}{\partial t},\ \nabla\right) \\
\partial^\mu &= \eta^{\mu\nu}\partial_\nu = \left(\frac{1}{c}\frac{\partial}{\partial t},\ -\nabla\right)
\end{aligned}
$$

로 쓴다. 위치는 위 지표인데 미분은 아래 지표라는 점, 그래서 공간 성분의 부호가 $x_\mu$ 와 반대라는 점에 주의한다. 4-벡터 $A^\mu$ 의 **4-발산** $\partial_\mu A^\mu = \frac{1}{c}\partial_t A^0 + \nabla\cdot\mathbf{A}$ 는 불변량이고, 두 번 미분해 만든

$$
\Box \equiv \partial_\mu\partial^\mu = \frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2
$$

를 **달랑베르 연산자**(d'Alembertian)라 한다. 전자기학 8·9 의 파동 방정식이 $\Box f = 0$ 꼴이었다. (부호를 반대로 정의하는 교재도 있다.)

**예** 평면파 $f = e^{-ik_\mu x^\mu}$, $k^\mu = (\omega/c, \mathbf{k})$ 이면 $k_\mu x^\mu = \omega t - \mathbf{k}\cdot\mathbf{r}$ 이고 $\partial_\mu f = -ik_\mu f$, $\Box f = -k_\mu k^\mu f = -(\omega^2/c^2 - k^2)f$. 빛의 분산 관계 $\omega = ck$ 는 "$k^\mu$ 가 빛꼴 4-벡터($k^2 = 0$)"와 같은 말이다.

### 디딤돌 2. 반대칭 텐서와 축벡터

2계 텐서 $T^{ij}$ 가 $T^{ji} = -T^{ij}$ 이면 **반대칭**이다. 3차원 반대칭 텐서는 독립 성분이 3개($T^{12}$, $T^{23}$, $T^{31}$)뿐이라 하나의 벡터로 적을 수 있다. 수학 도구 9 '레비-치비타 기호'의 $\varepsilon_{ijk}$ 를 쓰면

$$
T^{ij} = \varepsilon_{ijk}b_k \quad\Longleftrightarrow\quad b_k = \frac{1}{2}\varepsilon_{ijk}T^{ij}
$$

이다. 예를 들어 $\partial_iA_j - \partial_jA_i = \varepsilon_{ijk}(\nabla\times\mathbf{A})_k$ 이므로 회전은 사실 반대칭 텐서이다. 이런 '벡터'는 거울 반사에서 보통 벡터와 다르게 바뀌므로 **축벡터**(유사 벡터)라 한다. 자기장이 축벡터라는 것은 오른손 규칙이 들어 있다는 뜻이다. 4차원 반대칭 텐서는 독립 성분이 $4\cdot3/2 = 6$ 개이다. 3개는 '시간–공간' 성분 $F^{0i}$, 3개는 '공간–공간' 성분 $F^{ij}$ 이다. 전기장 3성분과 자기장 3성분, 모두 6개와 수가 맞는다.

**예** $\mathbf{A} = (-By/2,\ Bx/2,\ 0)$ 이면 $\partial_xA_y - \partial_yA_x = B/2 + B/2 = B = \varepsilon_{123}(\nabla\times\mathbf{A})_3$ 이다.

2계 텐서는 지표마다 변환 행렬을 하나씩 곱해 바뀐다. 행렬로 쓰면

$$
F'^{\mu\nu} = \Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta F^{\alpha\beta} \quad\Longleftrightarrow\quad F' = \Lambda F\Lambda^\mathsf{T}
$$

이고(수학 도구 9 의 $T' = RTR^\mathsf{T}$ 와 같은 꼴), 반대칭성은 변환 뒤에도 유지된다. 표준 배치의 부스트 행렬은 다음과 같다.

$$
\Lambda^\mu{}_\nu =
\begin{pmatrix}
\gamma & -\gamma\beta & 0 & 0 \\
-\gamma\beta & \gamma & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{pmatrix}
$$

### 디딤돌 3. 힘의 변환 — 순간 정지한 입자

고전역학 10 '상대론적 힘'에서 민코프스키 힘 $K^\mu = dp^\mu/d\tau = \gamma_u(\mathbf{F}\cdot\mathbf{u}/c,\ \mathbf{F})$ 가 4-벡터임을 보았다. 입자가 $S'$ 에서 **순간적으로 정지**해 있다면($\mathbf{u} = \mathbf{v}$) 두 기준틀의 힘 사이에 간단한 관계가 생긴다. $S'$ 에서는 $K'^\mu = (0, \mathbf{F}')$ 이고, $S$ 에서는 $K^\mu = \gamma(\mathbf{F}\cdot\mathbf{v}/c,\ \mathbf{F})$ 이다. $K^\mu$ 를 부스트하면 ($\mathbf{F}\cdot\mathbf{v} = F_\parallel v$)

$$
\begin{aligned}
F'_\parallel &= \gamma\left(\gamma F_\parallel - \beta\,\gamma\frac{F_\parallel v}{c}\right) = \gamma^2(1-\beta^2)F_\parallel = F_\parallel \\
\mathbf{F}'_\perp &= \gamma\,\mathbf{F}_\perp
\end{aligned}
$$

이다. **운동 방향의 힘은 같고, 가로 방향의 힘은 입자의 정지 기준틀에서 $\gamma$ 배 크다.** 가로 방향 운동량은 변하지 않는데($p_\perp = p'_\perp$) 정지 기준틀의 시간이 $\gamma$ 배 빨리 흐르기 때문이라고 기억하면 된다.

**예** $S'$ 에 정지한 전하가 $S'$ 에서 $y'$ 방향으로 $1.0\times10^{-15}\ \mathrm{N}$ 의 힘을 받는다. $S'$ 이 $\beta = 0.80$ 으로 움직이면 $S$ 에서 잰 힘은 $1.0\times10^{-15}/1.667 = 6.0\times10^{-16}\ \mathrm{N}$ 이다.

---

## STEP 3. 📘 핵심 개념

### ① 맥스웰 방정식과 로런츠 불변성

#### 갈릴레이 변환은 파동 방정식을 바꾼다

고전역학 10 의 첫 소절에서 "맥스웰 전자기학은 갈릴레이 변환에서 불변이 아니다"라는 말을 결론으로 받았다. 여기서는 그것을 직접 계산한다. 전하가 없는 진공에서 맥스웰 방정식은 전자기학 8 의 파동 방정식을 낳고, 그 속력 $c = 1/\sqrt{\mu_0\varepsilon_0}$ 에는 기준틀을 가리키는 것이 아무것도 없다. 갈릴레이 변환 $x' = x - vt$, $t' = t$ 에서 연쇄 법칙(수학 도구 1)으로

$$
\frac{\partial}{\partial t} = \frac{\partial}{\partial t'} - v\frac{\partial}{\partial x'}, \qquad \frac{\partial}{\partial x} = \frac{\partial}{\partial x'}
$$

이므로 1차원 파동 연산자는

$$
\begin{aligned}
&\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \frac{\partial^2}{\partial x^2} \\
&= \frac{1}{c^2}\frac{\partial^2}{\partial t'^2} - \frac{2v}{c^2}\frac{\partial^2}{\partial t'\partial x'} - \left(1 - \frac{v^2}{c^2}\right)\frac{\partial^2}{\partial x'^2}
\end{aligned}
$$

로 바뀐다. $S'$ 의 관찰자에게 빛의 방정식은 꼴이 달라지고, 그 해는 $+x'$ 쪽으로 $c - v$, $-x'$ 쪽으로 $c + v$ 의 속력을 가진다. 갈릴레이 변환을 믿는다면 맥스웰 방정식은 '에테르에 정지한 기준틀'에서만 성립해야 하고, 마이컬슨–몰리 실험(고전역학 10)은 그 기준틀을 찾지 못했다.

#### 로런츠 변환에서는 바뀌지 않는다

디딤돌 1 에서 $\partial_\mu$ 가 4-벡터이므로 $\Box = \partial_\mu\partial^\mu$ 는 불변량이었다. 따라서 진공의 파동 방정식 $\Box\mathbf{E} = 0$ 은 로런츠 변환에서 꼴이 그대로이다(예제 1 에서 손으로 확인한다). 그러나 이것만으로는 부족하다. 맥스웰 방정식 전체가 로런츠 불변이려면

1. 원천 $\rho$, $\mathbf{J}$ 가 정해진 방식으로 바뀌어야 하고(⑤: 4-전류),
2. 장 $\mathbf{E}$, $\mathbf{B}$ 가 정해진 방식으로 바뀌어야 하며(③·⑥: 장의 변환, 장 텐서),
3. 그 결과 네 방정식이 새 기준틀에서도 같은 꼴이 되어야 한다(⑦).

이 단원은 이 세 가지를 차례로 확인한다. 역사적으로는 로런츠와 푸앵카레가 맥스웰 방정식을 불변으로 두는 변환을 먼저 찾았고, 아인슈타인이 그것을 시간과 공간의 성질로 다시 읽었다. 상대론은 전자기학을 고친 것이 아니라 **전자기학이 이미 상대론적**이었음을 밝힌 것이다.

#### 전하는 불변량이다

출발 가정 하나를 더 밝혀 둔다. **전하량은 기준틀과 무관하다.** 전하는 연속 방정식(전자기학 7)으로 보존되는 양이고, 어떤 면을 지나는 전하를 세는 일은 사건을 세는 일이므로 관찰자에 따라 달라질 까닭이 없다. 실험적 근거는 원자의 중성이다. 수소 분자 속 전자와 헬륨 원자 속 전자는 속력 분포가 크게 다르고, 무거운 원자의 안쪽 전자는 광속의 상당한 비율로 움직이지만, 원자와 분자는 아주 높은 정밀도로 중성이다. 전하가 속력에 따라 조금이라도 변한다면 금속을 가열하기만 해도(전자의 평균 운동 에너지가 바뀌므로) 대전될 것이다. 이 가정은 ②에서 곧바로 쓰인다. 바뀌는 것은 전하량이 아니라 **전하 밀도**이다. 같은 전하가 길이 수축된 부피에 들어 있으면 밀도는 $\gamma$ 배가 된다.

#### 예제 1 — 파동 연산자를 직접 변환하기

1차원 로런츠 변환 $t' = \gamma(t - vx/c^2)$, $x' = \gamma(x - vt)$ 에서 $\dfrac{1}{c^2}\partial_t^2 - \partial_x^2 = \dfrac{1}{c^2}\partial_{t'}^2 - \partial_{x'}^2$ 임을 보이시오. 또 $v = 30\ \mathrm{km/s}$ (지구 공전 속력)일 때 갈릴레이 변환에서 생기는 교차항의 상대적 크기 $2v/c$ 를 구하시오.

**풀이**
1. 연쇄 법칙: $\partial_t = \gamma\partial_{t'} - \gamma v\partial_{x'}$, $\partial_x = -\gamma\dfrac{v}{c^2}\partial_{t'} + \gamma\partial_{x'}$.
2. 제곱해 빼면

$$
\begin{aligned}
&\frac{\gamma^2}{c^2}\left(\partial_{t'} - v\partial_{x'}\right)^2 - \gamma^2\left(\partial_{x'} - \frac{v}{c^2}\partial_{t'}\right)^2 \\
&= \gamma^2\left(1 - \frac{v^2}{c^2}\right)\left(\frac{1}{c^2}\partial_{t'}^2 - \partial_{x'}^2\right)
\end{aligned}
$$

교차항 $\mp\dfrac{2\gamma^2v}{c^2}\partial_{t'}\partial_{x'}$ 은 두 괄호에서 정확히 지워진다. $\gamma^2(1 - v^2/c^2) = 1$ 이므로 증명이 끝난다.
3. 갈릴레이 변환의 교차항을 $\partial_{t'}^2/c^2$ 항과 비교하면, $\partial_{t'} \sim \omega$, $\partial_{x'} \sim k = \omega/c$ 이므로 비는 $2v/c = 2\times3.0\times10^4/2.998\times10^8 = 2.0\times10^{-4}$ 이다.

**점검** $v \to 0$ 이면 두 변환이 모두 항등 변환이다. $2\times10^{-4}$ 은 마이컬슨–몰리 간섭계가 충분히 잴 수 있는 1차 효과의 크기이다(실제 간섭계가 잰 것은 왕복 경로의 2차 효과 $v^2/c^2 \sim 10^{-8}$ 이었다).

#### ✔ 바로 확인

1. (O/X) 진공의 파동 방정식은 갈릴레이 변환에서 꼴이 바뀐다.
2. 빈칸: 맥스웰 방정식이 로런츠 불변이 되려면 전하 밀도와 전류 밀도가 함께 (    )를 이루어야 한다.
3. (O/X) 전하가 불변량이므로 전하 밀도도 모든 기준틀에서 같다.

<details>
<summary>정답</summary>

1. O — 교차항 $-2v\,\partial_{t'}\partial_{x'}/c^2$ 이 생긴다.
2. 4-벡터(4-전류)
3. X — 전하를 담은 부피가 길이 수축하므로 밀도는 바뀐다.

</details>

### ② 자기 현상의 상대론적 해석 — 도선 옆을 움직이는 전하

#### 문제 설정

곧은 도선에 전류 $I$ 가 $+x$ 방향으로 흐른다. 도선 속 양이온은 실험실 기준틀 $S$ 에 정지해 있고 선전하 밀도가 $+\lambda$ 이다. 전도 전자는 $-x$ 방향으로 표류 속력 $v$ 로 움직이고 선전하 밀도가 $-\lambda$ 이다. 그래서 $S$ 에서 도선은 **중성**이고 $I = \lambda v$ 이다. 도선에서 거리 $s$ 떨어진 곳에서 양전하 $q$ 가 도선에 나란히 $+x$ 방향으로 속력 $u$ 로 움직인다.

$S$ 에서 도선은 중성이므로 전기력은 없고, 앙페르 법칙의 자기장 $B = \mu_0I/2\pi s$ 가 만드는 자기력

$$
F = quB = \frac{\mu_0 q u I}{2\pi s} \quad(\text{도선 쪽으로})
$$

만 있다. 이제 전하와 함께 움직이는 기준틀 $S'$ 에서 같은 상황을 보자. 거기서 전하는 정지해 있으므로 **자기력은 0** 이다. 그런데도 전하가 도선 쪽으로 끌려간다는 사실은 기준틀과 무관해야 한다. 무엇이 끄는가?

<!-- 그림 요청: 두 기준틀에서 본 전류 도선과 시험 전하(위아래 두 칸). 위 칸 "실험실 S": 수평 도선 안에 양이온(+, 간격 넓게 고르게 6개, 정지)과 전자(−, 같은 간격 6개, 왼쪽 화살표 "표류 속력 v"), 도선 위쪽 거리 s 에 양전하 q 와 오른쪽 화살표 u, 전류 I 오른쪽 화살표, "λ₊ = λ, λ₋ = −λ, 알짜 0", 전하에 아래쪽 화살표 "자기력 quB". 아래 칸 "전하의 기준틀 S′": 양이온은 왼쪽 화살표 u 로 움직이고 간격이 조금 좁게(γ_u λ), 전자는 왼쪽으로 더 빠르게 움직이고 간격이 더 좁게(−γ_u λ(1 + uv/c²)), 전하 q 는 정지, "알짜 λ′ < 0", 전하에 아래쪽 화살표 "전기력 qE′". 간격 차이는 과장해서 그리되 "실제 비는 10⁻¹⁴ 정도" 라는 메모를 넣는다. -->

#### 전하의 기준틀에서 본 밀도

①의 '전하 불변'과 길이 수축만 쓴다. 선전하 밀도는 '전하 ÷ 길이'이므로, 정지 기준틀의 밀도가 $\lambda_0$ 인 전하열이 속력 $w$ 로 움직이면 밀도는 $\gamma_w\lambda_0$ 이다.

- **양이온**: $S$ 에서 정지해 있으므로 $\lambda_0 = \lambda$. $S'$ 에서는 속력 $u$ 로 움직이므로 $\lambda'_+ = \gamma_u\lambda$.
- **전자**: $S$ 에서 속력 $v$ 로 움직이며 밀도가 $-\lambda$ 이므로 정지 밀도는 $-\lambda/\gamma_v$. $S'$ 에서 전자의 속력은 속도 덧셈(고전역학 10)으로 $w = (v + u)/(1 + uv/c^2)$ 이고, 그 로런츠 인자는 $\gamma_w = \gamma_u\gamma_v(1 + uv/c^2)$ 이다(직접 확인해 보자). 따라서 $\lambda'_- = -\gamma_u\lambda(1 + uv/c^2)$.

두 밀도를 더하면

$$
\lambda' = \lambda'_+ + \lambda'_- = -\gamma_u\lambda\frac{uv}{c^2} = -\gamma_u\frac{uI}{c^2}
$$

이다. **$S$ 에서 중성인 도선이 $S'$ 에서는 음으로 대전되어 있다.** 양전하는 이 선전하의 전기장 $E' = \lvert\lambda'\rvert/2\pi\varepsilon_0s$ 에 끌린다.

$$
F' = qE' = \frac{q\gamma_u uI}{2\pi\varepsilon_0c^2s} = \gamma_u\frac{\mu_0 quI}{2\pi s}
$$

($1/\varepsilon_0c^2 = \mu_0$.) 마지막으로 디딤돌 3 의 힘의 변환을 쓴다. 전하는 $S'$ 에서 정지해 있고 힘은 운동에 수직이므로 $F = F'/\gamma_u$ 이다.

$$
F = \frac{\mu_0 quI}{2\pi s}
$$

$S$ 에서 계산한 자기력과 **정확히 같다.** $S$ 의 관찰자가 '자기력'이라 부르는 것을 $S'$ 의 관찰자는 '전기력'이라 부른다. 쿨롱 법칙, 전하의 불변성, 특수 상대론만으로 자기력이 나온 것이다.

> [!IMPORTANT]
> 자기 효과는 전기 효과보다 $uv/c^2$ 배 작다. 표류 속력 $v$ 는 초속 1 mm 도 안 되므로 이 비는 터무니없이 작다. 그런데도 전동기를 돌릴 만큼 자기력이 센 까닭은 도선 속 전자의 전하 밀도 $\lambda$ 가 엄청나게 크고, 양이온의 전하가 그것을 거의 완벽하게 상쇄해 **전기 효과를 0 으로 만들어 주기** 때문이다. 상쇄되고 남은 $10^{-14}$ 의 찌꺼기가 우리가 보는 자기력이다.

#### 예제 2 — 구리 도선의 숨은 전하

단면적 $1.0\ \mathrm{mm^2}$ 인 구리 도선(전도 전자 밀도 $n = 8.5\times10^{28}\ \mathrm{m^{-3}}$)에 $10\ \mathrm{A}$ 가 흐른다. 도선에서 $1.0\ \mathrm{cm}$ 떨어진 곳에서 전자 하나가 전류 방향으로 $u = 1.0\times10^6\ \mathrm{m/s}$ 로 움직인다. (1) 표류 속력과 전도 전자의 선전하 밀도 크기 $\lambda$ 를 구하시오. (2) 시험 전자의 기준틀에서 도선의 알짜 선전하 밀도와 전기장을 구하시오. (3) 실험실에서 계산한 자기력과 비교하시오.

**풀이**
1. $v = I/(neA) = 10/(8.5\times10^{28}\times1.602\times10^{-19}\times1.0\times10^{-6}) = 7.3\times10^{-4}\ \mathrm{m/s}$, $\lambda = neA = 1.36\times10^{4}\ \mathrm{C/m}$.
2. $\gamma_u \approx 1$ 이므로 $\lvert\lambda'\rvert = \lambda uv/c^2 = 1.36\times10^4\times\dfrac{1.0\times10^6\times7.3\times10^{-4}}{(2.998\times10^8)^2} = 1.1\times10^{-10}\ \mathrm{C/m}$. 상대적인 크기는 $uv/c^2 = 8.2\times10^{-15}$ 이다. 전기장은 $E' = \lvert\lambda'\rvert/(2\pi\varepsilon_0 s) = 2.0\times10^2\ \mathrm{V/m}$.
3. $F' = eE' = 3.2\times10^{-17}\ \mathrm{N}$. 실험실의 자기력은 $e u\mu_0I/(2\pi s) = 1.602\times10^{-19}\times10^6\times(2\times10^{-7}\times10/0.010) = 3.2\times10^{-17}\ \mathrm{N}$ 으로 같다.

**점검** 시험 전하가 음전하이고 전류 방향(전자 표류의 반대)으로 움직이므로, $S$ 에서 $q\mathbf{u}\times\mathbf{B}$ 는 도선에서 **멀어지는** 쪽이다. $S'$ 에서 도선은 음으로 대전되어 음전하를 밀어낸다. 방향도 맞는다. $10^{-14}$ 의 밀도 차이가 $200\ \mathrm{V/m}$ 의 전기장을 만든다는 것이 이 계산의 핵심이다.

#### ✔ 바로 확인

1. (O/X) 실험실에서 중성인 전류 도선은 모든 관성 기준틀에서 중성이다.
2. 위 설정에서 시험 전하가 도선에 대해 정지해 있으면($u = 0$) $S'$ 에서 알짜 선전하 밀도는?
3. 빈칸: 가로 방향의 힘은 입자의 정지 기준틀에서 잰 값이 실험실 값의 (    ) 배이다.

<details>
<summary>정답</summary>

1. X — 이온과 전자의 속력이 달라 길이 수축의 정도가 달라진다.
2. 0 — $S' = S$ 이고 정지한 전하는 자기력도 받지 않는다.
3. $\gamma_u$

</details>

### ③ 전기장·자기장의 변환 법칙

#### 유도 — 로런츠 힘이 모든 기준틀에서 성립한다면

②는 특별한 배치였다. 일반적인 변환 법칙을 얻기 위해 다음을 가정한다. **로런츠 힘 $\mathbf{F} = q(\mathbf{E} + \mathbf{u}\times\mathbf{B})$, $\mathbf{F} = d\mathbf{p}/dt$ 는 모든 관성 기준틀에서 같은 꼴로 성립한다**(상대성 원리). $S$ 에서 장이 $\mathbf{E}$, $\mathbf{B}$ 이고, $S'$ 은 $S$ 에 대해 속도 $\mathbf{v}$ 로 움직인다.

**1단계: $\mathbf{E}'$.** $S'$ 에 순간 정지한 시험 전하를 생각한다. $S'$ 에서는 정지해 있으므로 $\mathbf{F}' = q\mathbf{E}'$ 이고, $S$ 에서는 속도 $\mathbf{v}$ 로 움직이므로 $\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 이다. 디딤돌 3 의 힘의 변환($F'_\parallel = F_\parallel$, $\mathbf{F}'_\perp = \gamma\mathbf{F}_\perp$)에 넣고, $\mathbf{v}\times\mathbf{B}$ 가 $\mathbf{v}$ 에 수직임을 쓰면

$$
\mathbf{E}'_\parallel = \mathbf{E}_\parallel, \qquad \mathbf{E}'_\perp = \gamma\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right)_\perp
$$

**2단계: $\mathbf{B}'_\perp$.** 상대성 원리에 따라 역변환은 $\mathbf{v} \to -\mathbf{v}$ 로 얻는다: $\mathbf{E}_\perp = \gamma(\mathbf{E}' - \mathbf{v}\times\mathbf{B}')_\perp$. 1단계의 $\mathbf{E}'_\perp$ 를 넣어 $\mathbf{v}\times\mathbf{B}'_\perp$ 에 대해 풀면

$$
\mathbf{v}\times\mathbf{B}'_\perp = \gamma\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right)_\perp - \frac{1}{\gamma}\mathbf{E}_\perp
$$

이다. 양변에 다시 $\mathbf{v}\times$ 를 취하고 $\mathbf{v}\times(\mathbf{v}\times\mathbf{X}_\perp) = -v^2\mathbf{X}_\perp$, $\gamma - 1/\gamma = \gamma\beta^2$ 을 쓰면

$$
\begin{aligned}
-v^2\mathbf{B}'_\perp &= \gamma\beta^2\,\mathbf{v}\times\mathbf{E} - \gamma v^2\mathbf{B}_\perp \\
\Rightarrow\ \mathbf{B}'_\perp &= \gamma\left(\mathbf{B} - \frac{\mathbf{v}\times\mathbf{E}}{c^2}\right)_\perp
\end{aligned}
$$

**3단계: $\mathbf{B}'_\parallel$.** 운동 방향을 축으로 하는 긴 솔레노이드를 생각한다. 축 방향 자기장은 $B = \mu_0nI$ 이다. 축을 따라 움직이는 관찰자에게 감은 수 밀도 $n$ 은 길이 수축으로 $\gamma$ 배, 전류 $I$(단위 시간에 한 단면을 지나는 전하)는 시간 팽창으로 $1/\gamma$ 배가 되어 곱은 그대로이다. 따라서 $\mathbf{B}'_\parallel = \mathbf{B}_\parallel$.

정리하면 **장의 변환 법칙**은

$$
\begin{aligned}
\mathbf{E}'_\parallel &= \mathbf{E}_\parallel, \qquad \mathbf{E}'_\perp = \gamma\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right)_\perp \\
\mathbf{B}'_\parallel &= \mathbf{B}_\parallel, \qquad \mathbf{B}'_\perp = \gamma\left(\mathbf{B} - \frac{\mathbf{v}\times\mathbf{E}}{c^2}\right)_\perp
\end{aligned}
$$

이다. 표준 배치($\mathbf{v} = v\hat{\mathbf{x}}$)에서 성분으로 쓰면 다음 표와 같다. ⑥에서 장 텐서를 변환해 같은 결과를 다시 얻는다(sympy 로 검산한 결과가 일치한다).

| 성분 | 변환 |
|---|---|
| $x$ | $E'_x = E_x$, $\quad B'_x = B_x$ |
| $y$ | $E'_y = \gamma(E_y - vB_z)$, $\quad B'_y = \gamma(B_y + vE_z/c^2)$ |
| $z$ | $E'_z = \gamma(E_z + vB_y)$, $\quad B'_z = \gamma(B_z - vE_y/c^2)$ |

> [!TIP]
> 💡 **요령** — $\mathbf{E}$ 와 $c\mathbf{B}$ 를 같은 단위로 놓으면 두 식이 거의 대칭이다. "$\mathbf{E} \to c\mathbf{B}$, $c\mathbf{B} \to -\mathbf{E}$ 로 바꾸면 한 식에서 다른 식이 나온다"고 외운다. 운동 방향 성분은 변하지 않고, 가로 성분은 $\gamma$ 배 되면서 상대편 장과 섞인다.

#### 낮은 속력의 극한과 '자석과 도체'

$v \ll c$ 이면 $\gamma \approx 1$ 이고 $v/c^2$ 항을 버릴 수 있어

$$
\mathbf{E}' \approx \mathbf{E} + \mathbf{v}\times\mathbf{B}, \qquad \mathbf{B}' \approx \mathbf{B} - \frac{\mathbf{v}\times\mathbf{E}}{c^2}
$$

이다. 첫 식이 단원 들어가기의 수수께끼를 푼다. 자석의 기준틀($\mathbf{E} = 0$)에서 고리 속 전자가 받는 '자기력' $q\mathbf{v}\times\mathbf{B}$ 는, 고리의 기준틀에서는 전기장 $\mathbf{E}' = \mathbf{v}\times\mathbf{B}$ 가 주는 힘이다. 전자기학 6 의 운동 기전력 $\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}$ 과 유도 기전력 $\oint\mathbf{E}'\cdot d\mathbf{l}$ 은 한 현상을 두 기준틀에서 본 것이다. 둘째 식의 $\mathbf{v}\times\mathbf{E}/c^2$ 는 움직이는 전하가 만드는 자기장의 씨앗이다(④).

#### 예제 3 — 움직이는 대전 평면

$S$ 에서 정지한 무한 평면($xz$ 평면)이 면전하 밀도 $\sigma_0$ 를 가진다. $S'$ 은 $+x$ 방향으로 $v$ 로 움직인다. (1) 변환 법칙으로 $S'$ 에서의 장을 구하시오. (2) $S'$ 에서 직접 계산한 장(면전하와 면전류의 장)과 비교하시오. (3) $\sigma_0 = 1.0\ \mu\mathrm{C/m^2}$, $\beta = 0.60$ 일 때 평면 위쪽($y > 0$)의 $E'$, $B'$ 을 구하시오.

**풀이**
1. $S$ 에서 평면 위쪽의 장은 $\mathbf{E} = \dfrac{\sigma_0}{2\varepsilon_0}\hat{\mathbf{y}}$, $\mathbf{B} = 0$. $\mathbf{E}$ 는 $\mathbf{v}$ 에 수직이므로 $\mathbf{E}' = \gamma\dfrac{\sigma_0}{2\varepsilon_0}\hat{\mathbf{y}}$, $\mathbf{B}' = -\gamma\dfrac{\mathbf{v}\times\mathbf{E}}{c^2} = -\gamma\dfrac{v\sigma_0}{2\varepsilon_0c^2}\hat{\mathbf{z}}$.
2. $S'$ 에서 평면은 $-x$ 방향으로 $v$ 로 움직이며 길이 수축으로 면전하 밀도가 $\sigma' = \gamma\sigma_0$ 이고, 면전류 $\mathbf{K}' = -\sigma'v\hat{\mathbf{x}}$ 가 흐른다. 전기장은 $\sigma'/2\varepsilon_0 = \gamma\sigma_0/2\varepsilon_0$ 로 같다. 면전류의 자기장 크기는 $\mu_0K'/2 = \mu_0\gamma\sigma_0 v/2 = \gamma v\sigma_0/(2\varepsilon_0c^2)$ 이고, 방향은 전자기학 4 의 면전류 결과($\mathbf{B} = \frac{\mu_0}{2}\mathbf{K}\times\hat{\mathbf{n}}$, $\hat{\mathbf{n}}$ 은 면에서 관측점 쪽)로 $\frac{\mu_0}{2}(-K'\hat{\mathbf{x}})\times\hat{\mathbf{y}} = -\frac{\mu_0K'}{2}\hat{\mathbf{z}}$ 이다. 크기와 방향 모두 일치한다.
3. $\gamma = 1.25$, $E' = 1.25\times\dfrac{1.0\times10^{-6}}{2\times8.854\times10^{-12}} = 7.1\times10^4\ \mathrm{V/m}$, $B' = \beta E'/c = 0.60\times7.06\times10^4/2.998\times10^8 = 1.4\times10^{-4}\ \mathrm{T}$.

**점검** $B' = \beta E'/c$, 곧 $c B' < E'$ 이다. 정지한 전하만 있는 기준틀이 존재하면 다른 모든 기준틀에서 $cB < E$ 이다(⑨의 불변량). $\beta \to 0$ 이면 $B' \to 0$.

#### 예제 4 — 교차장의 표류 기준틀

$S$ 에서 $\mathbf{E} = E\hat{\mathbf{y}}$, $\mathbf{B} = B\hat{\mathbf{z}}$ 이고 $E < cB$ 이다. (1) $\mathbf{v} = (E/B)\hat{\mathbf{x}}$ 로 움직이는 기준틀의 장을 구하시오. (2) 전자기학 4 예제 2 의 $E = 1.00\times10^4\ \mathrm{V/m}$, $B = 0.0100\ \mathrm{T}$ 에서 $\beta$ 와 $B'/B$ 를 구하시오.

**풀이**
1. 표의 $y$ 성분: $E'_y = \gamma(E - vB) = 0$. $z$ 성분: $B'_z = \gamma(B - vE/c^2) = \gamma B\left(1 - \dfrac{E^2}{c^2B^2}\right) = \gamma B(1 - \beta^2) = \dfrac{B}{\gamma}$. 나머지 성분은 0 이다. 따라서 $\mathbf{E}' = 0$, $B' = B\sqrt{1 - E^2/c^2B^2} = \sqrt{B^2 - E^2/c^2}$.
2. $\beta = 1.00\times10^6/2.998\times10^8 = 3.34\times10^{-3}$, $B'/B = \sqrt{1 - \beta^2} = 1 - 5.6\times10^{-6}$.

**점검** 이 기준틀에는 자기장만 있으므로 입자는 순수한 원운동을 한다. 전자기학 4 에서 '전기장의 효과가 사라지는 기준틀'로 옮긴 것은 이 변환의 저속 극한이었다. $E \to cB$ 이면 $v \to c$ 이고 그런 기준틀은 없다(⑪).

#### ✔ 바로 확인

1. (O/X) 운동 방향에 나란한 전기장 성분은 기준틀이 바뀌어도 변하지 않는다.
2. $S$ 에서 $\mathbf{E} = 0$, $\mathbf{B} = B\hat{\mathbf{z}}$ 이면 $+x$ 방향으로 $v$ 로 움직이는 기준틀의 전기장은?
3. $v \ll c$ 일 때 움직이는 도체 속 전하가 느끼는 전기장을 $\mathbf{E}$, $\mathbf{B}$, $\mathbf{v}$ 로 쓰시오.

<details>
<summary>정답</summary>

1. O
2. $\mathbf{E}' = \gamma\,\mathbf{v}\times\mathbf{B} = -\gamma vB\hat{\mathbf{y}}$
3. $\mathbf{E} + \mathbf{v}\times\mathbf{B}$ — 운동 기전력의 근원

</details>

### ④ 등속 운동하는 점전하의 장

#### 쿨롱 장을 변환하기

점전하 $q$ 가 $S$ 에서 $+x$ 방향으로 일정한 속력 $v$ 로 움직이고 $t = 0$ 에 원점을 지난다. 전하의 정지 기준틀 $S'$ 에서 장은 쿨롱 장뿐이다.

$$
\mathbf{E}' = \frac{q}{4\pi\varepsilon_0}\frac{\mathbf{r}'}{r'^3}, \qquad \mathbf{B}' = 0
$$

$S$ 는 $S'$ 에 대해 $-x$ 방향으로 움직이므로, ③의 변환에서 $\mathbf{v} \to -\mathbf{v}$ 로 바꿔 쓰면 $E_x = E'_x$, $\mathbf{E}_\perp = \gamma\mathbf{E}'_\perp$, $\mathbf{B} = \gamma\,\mathbf{v}\times\mathbf{E}'_\perp/c^2$ 이다. $S$ 의 시각 $t = 0$ 에 관측점 $\mathbf{R} = (x, y, z)$ 의 좌표는 $S'$ 에서 $x' = \gamma x$, $y' = y$, $z' = z$ 이다. 그러면

$$
E_x = \frac{q}{4\pi\varepsilon_0}\frac{\gamma x}{r'^3}, \qquad E_y = \gamma\frac{q}{4\pi\varepsilon_0}\frac{y}{r'^3}, \qquad E_z = \gamma\frac{q}{4\pi\varepsilon_0}\frac{z}{r'^3}
$$

로 세 성분이 모두 $\gamma\mathbf{R}/r'^3$ 에 비례한다. **전기장은 전하의 현재 위치에서 곧게 뻗어 나온다.** $\mathbf{R}$ 과 운동 방향 사이의 각을 $\theta$ 라 하면 $r'^2 = \gamma^2x^2 + y^2 + z^2 = \gamma^2R^2(1 - \beta^2\sin^2\theta)$ 이므로

$$
\begin{aligned}
\mathbf{E} &= \frac{q}{4\pi\varepsilon_0}\frac{1 - \beta^2}{(1 - \beta^2\sin^2\theta)^{3/2}}\frac{\hat{\mathbf{R}}}{R^2} \\
\mathbf{B} &= \frac{1}{c^2}\mathbf{v}\times\mathbf{E}
\end{aligned}
$$

이다. 시각이 $t$ 이면 $\mathbf{R}$ 을 현재 위치에서 잰 벡터 $\mathbf{r} - \mathbf{v}t$ 로 바꾼다.

전자기학 「퍼텐셜과 복사」에서 리에나르–비헤르트 장의 속도장을 등속 운동에 적용하면 같은 결과가 나온다. 그 계산은 지연 시각의 위치에서 출발하지만, 등속 운동이면 지연 위치에서 출발한 빛이 도착하는 동안 전하가 정확히 '현재 위치'로 옮겨 가므로 결과가 현재 위치를 가리킨다. 여기서는 지연 퍼텐셜 없이 변환만으로 같은 답을 얻었다.

<!-- 그림 요청: 등속 운동하는 점전하의 전기장선 세 칸(β = 0, 0.6, 0.95). 각 칸에서 전하는 중앙에 있고 오른쪽 화살표 v, 장선 16개를 전하에서 방사형으로 그리되 장선의 각 간격은 장선 밀도가 E ∝ (1−β²)/(1−β²sin²θ)^{3/2} 에 비례하도록 정한다(β = 0.95 에서는 운동 방향 근처에 장선이 거의 없고 수직 방향 ±20° 안에 몰린다). 각 칸 아래에 "앞쪽 E/E₀ = 1−β² (1, 0.64, 0.0975)", "옆쪽 E/E₀ = γ (1, 1.25, 3.20)". 자기장은 운동 축을 감는 원(오른손 규칙, 양전하)으로 β = 0.6 칸에만 점선 원 3개로 표시한다. -->

#### 납작해진 장

- 운동 방향($\theta = 0, \pi$): $E = (1 - \beta^2)\,E_\text{쿨롱} = E_\text{쿨롱}/\gamma^2$.
- 수직 방향($\theta = \pi/2$): $E = \gamma\,E_\text{쿨롱}$.

$\gamma \gg 1$ 이면 장은 운동에 수직인 얇은 원판(**팬케이크**)에 모이고, 그 각 폭은 약 $1/\gamma$ 이다. 그래도 가우스 법칙은 그대로 성립한다. 반지름 $R$ 인 구면을 지나는 선속은

$$
\oint\mathbf{E}\cdot d\mathbf{a} = \frac{q}{4\pi\varepsilon_0}\,2\pi\int_0^\pi\frac{(1 - \beta^2)\sin\theta}{(1 - \beta^2\sin^2\theta)^{3/2}}\,d\theta = \frac{q}{\varepsilon_0}
$$

이다(적분은 $\beta$ 에 무관하게 2 이다. 문제 15). 장선이 앞뒤에서 옆으로 몰릴 뿐 그 총수는 그대로이다.

낮은 속력에서 $\mathbf{B} = \dfrac{\mu_0}{4\pi}\dfrac{q\mathbf{v}\times\hat{\mathbf{R}}}{R^2}$ 이고, 이것은 전자기학 4 의 비오–사바르 법칙을 점전하에 적용한 꼴이다. 그 법칙은 정상 전류에만 성립했는데, 등속 점전하에서는 $1/\gamma^2$ 차수까지 맞고 그 너머는 위의 정확한 식이 바로잡는다.

<!-- 시뮬레이션 요청: 등속 운동하는 점전하의 장(2D 단면, 운동 축을 포함하는 평면). 조작 변수: 속력 β(0 ~ 0.99 슬라이더), 전하 부호(+/−), 표시 방식(장선 / 화살표 격자 / |E| 색지도), 관측점 하나를 끌어 놓기. 화면: 전하가 화면 중앙에 고정되고(전하의 '현재 위치') 장선이 β 에 따라 수직 방향으로 몰리는 모습, 자기장 B = v×E/c² 의 크기를 운동 축을 감는 방향 기호(⊙·⊗)와 색으로 함께 표시, 관측점에서 E 와 cB 의 크기와 각 θ 읽기 값, 앞쪽과 옆쪽의 E/E_쿨롱 값(1/γ², γ), 구면 선속이 늘 q/ε₀ 임을 보이는 막대. 보조 모드: 전하가 화면을 가로질러 지나갈 때 고정된 관측점(충격 매개변수 b)에서 잰 E_⊥(t) 와 E_∥(t) 그래프(펄스 폭 b/γv 가 γ 에 따라 좁아짐). 고전역학 10 의 mj-spacetime-diagram, mj-twin-signals(시공간 도표)와 겹치지 않는 장 시각화이다. -->

#### 예제 5 — 대형 강입자 충돌기의 양성자가 지나갈 때

에너지 $7.0\ \mathrm{TeV}$ 인 양성자($m_pc^2 = 938.3\ \mathrm{MeV}$)가 직선으로 지나간다. 궤도에서 $b = 1.0\ \mathrm{mm}$ 떨어진 점에서 (1) 양성자가 가장 가까울 때의 전기장과 자기장, (2) 장이 큰 값을 유지하는 시간 규모 $b/(\gamma c)$, (3) 같은 거리의 운동 방향 앞쪽 장과 옆쪽 장의 비를 구하시오.

**풀이**
1. $\gamma = 7.0\times10^{12}/938.3\times10^6 = 7.46\times10^3$. 쿨롱 장 $e/(4\pi\varepsilon_0b^2) = 8.988\times10^9\times1.602\times10^{-19}/(1.0\times10^{-3})^2 = 1.44\times10^{-3}\ \mathrm{V/m}$, 옆쪽 장은 $\gamma$ 배인 $10.7\ \mathrm{V/m}$, $B = \beta E/c = 3.6\times10^{-8}\ \mathrm{T}$.
2. 관측점에서 본 장은 전하가 $\lvert x\rvert \lesssim b/\gamma$ 안에 있을 때만 크므로 $\Delta t \sim b/(\gamma c) = 1.0\times10^{-3}/(7.46\times10^3\times2.998\times10^8) = 4.5\times10^{-16}\ \mathrm{s}$.
3. 앞쪽/옆쪽 $= (1/\gamma^2)/\gamma = 1/\gamma^3 = 2.4\times10^{-12}$.

**점검** $E = cB$ 에 가깝고($\beta \approx 1$) $\mathbf{E}\perp\mathbf{B}$ 이며 $10^{-16}\ \mathrm{s}$ 짜리 펄스이므로, 관측점에서 이 장은 지나가는 **전자기파 펄스**처럼 보인다. 빠른 전하를 '광자 구름'으로 보는 등가 광자 방법(STEP 5)의 출발점이다.

#### ✔ 바로 확인

1. (O/X) 등속 운동하는 점전하의 전기장은 전하의 지연 위치(빛이 출발한 위치)를 향한다.
2. $\beta = 0.80$ 인 전하의 옆쪽 장은 같은 거리의 정지 쿨롱 장의 몇 배인가?
3. 빈칸: 빠른 전하의 장은 운동에 수직인 방향으로 각 폭 약 (    ) 안에 몰린다.

<details>
<summary>정답</summary>

1. X — 현재 위치에서 곧게 뻗어 나온다(등속 운동일 때).
2. $\gamma = 1.67$ 배
3. $1/\gamma$

</details>

### ⑤ 4-전류와 4-퍼텐셜

#### 4-전류

정지 기준틀에서 전하 밀도가 $\rho_0$ 인 전하 구름이 속도 $\mathbf{u}$ 로 움직인다. ①의 논리(전하 불변, 부피의 길이 수축)로 $\rho = \gamma_u\rho_0$ 이고 전류 밀도는 $\mathbf{J} = \rho\mathbf{u} = \gamma_u\rho_0\mathbf{u}$ 이다. 두 식을 4-속도 $U^\mu = \gamma_u(c, \mathbf{u})$ 로 묶으면

$$
J^\mu \equiv \rho_0U^\mu = (c\rho,\ \mathbf{J})
$$

이다. $\rho_0$ 은 불변량이고 $U^\mu$ 는 4-벡터이므로 $J^\mu$ 는 4-벡터, **4-전류**(four-current)이다. 여러 성분(이온과 전자처럼)이 섞여 있어도 각각의 4-전류를 더하면 되므로 결론은 같다. 변환은 $(ct, x)$ 와 같다.

$$
c\rho' = \gamma(c\rho - \beta J_x), \qquad J'_x = \gamma(J_x - \beta c\rho)
$$

②의 결과가 한 줄에 나온다. 도선에서 $\rho = 0$, $J_x = I/A$ 이면 $\rho' = -\gamma vI/(c^2A)$ 이다. 전자기학 7 의 연속 방정식은 4-발산이 0 이라는 불변식이 된다.

$$
\partial_\mu J^\mu = \frac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0
$$

불변량 $J_\mu J^\mu = c^2\rho_0^2$ 은 전하 구름의 정지 밀도를 준다. 중성 도선처럼 $\rho = 0$, $\mathbf{J} \ne 0$ 이면 $J^2 < 0$(공간꼴)이어서 전하 밀도가 0 이 되는 기준틀은 있어도 전류가 0 이 되는 기준틀은 없다.

#### 4-퍼텐셜과 로런츠 게이지

전자기학 「퍼텐셜과 복사」에서 로런츠 게이지의 퍼텐셜은 두 파동 방정식

$$
\Box V = \frac{\rho}{\varepsilon_0}, \qquad \Box\mathbf{A} = \mu_0\mathbf{J}
$$

을 만족했다. 첫 식을 $c$ 로 나누면 $\Box(V/c) = \mu_0(c\rho)$ ($1/\varepsilon_0c = \mu_0c$)이므로, 두 식은 하나로 묶인다.

$$
A^\mu \equiv \left(\frac{V}{c},\ \mathbf{A}\right), \qquad \Box A^\mu = \mu_0J^\mu
$$

$\Box$ 는 불변 연산자, $J^\mu$ 는 4-벡터이므로 $A^\mu$ 도 4-벡터인 **4-퍼텐셜**이다. 로런츠 게이지 조건 역시 불변식이다.

$$
\partial_\mu A^\mu = \frac{1}{c^2}\frac{\partial V}{\partial t} + \nabla\cdot\mathbf{A} = 0
$$

로런츠 게이지가 '로런츠'라는 이름에 걸맞게 모든 관성 기준틀에서 같은 조건인 까닭이다(이름은 덴마크의 로렌츠(Lorenz)에서 왔다는 지적이 있지만 이 책은 앞 단원과 같은 이름을 쓴다). 쿨롱 게이지 $\nabla\cdot\mathbf{A} = 0$ 은 3차원 발산만 보므로 한 기준틀에서 정한 조건이 다른 기준틀에서는 깨진다.

#### 예제 6 — 움직이는 점전하의 퍼텐셜

전하 $q$ 가 $+x$ 방향으로 $v$ 로 움직인다. (1) 정지 기준틀의 쿨롱 퍼텐셜을 4-퍼텐셜로 변환해 $S$ 의 $V$, $\mathbf{A}$ 를 구하시오. (2) 이 퍼텐셜이 로런츠 게이지 조건을 만족함을 보이시오.

**풀이**
1. 정지 기준틀에서 $A'^\mu = \left(\dfrac{q}{4\pi\varepsilon_0cr'},\ \mathbf{0}\right)$. $S$ 로의 변환(속도 $-v$)은 $A^0 = \gamma A'^0$, $A^1 = \gamma\beta A'^0$ 이므로

$$
V = \frac{\gamma q}{4\pi\varepsilon_0 r'}, \qquad \mathbf{A} = \frac{\mathbf{v}}{c^2}V
$$

이고 $r' = \sqrt{\gamma^2(x - vt)^2 + y^2 + z^2}$ 이다.
2. $V$ 는 $x - vt$ 의 함수이므로 $\partial V/\partial t = -v\,\partial V/\partial x$. $\nabla\cdot\mathbf{A} = \dfrac{v}{c^2}\dfrac{\partial V}{\partial x}$. 둘을 넣으면 $\dfrac{1}{c^2}\left(-v\dfrac{\partial V}{\partial x}\right) + \dfrac{v}{c^2}\dfrac{\partial V}{\partial x} = 0$.

**점검** $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 를 계산하면 ④의 장이 나온다(검산 스크립트에서 확인). 전자기학 「퍼텐셜과 복사」의 리에나르–비헤르트 퍼텐셜을 등속 운동에 적용한 결과와 같다. $\mathbf{A} = \mathbf{v}V/c^2$ 은 4-속도에 나란한 4-퍼텐셜, 곧 $A^\mu \propto U^\mu$ 라는 뜻이다.

#### ✔ 바로 확인

1. 정지 전하 밀도 $\rho_0$ 인 구름이 $\beta = 0.60$ 으로 움직일 때 $\rho$ 와 $J$ 는?
2. (O/X) 쿨롱 게이지 조건은 모든 관성 기준틀에서 성립한다.
3. 빈칸: 4-퍼텐셜은 $A^\mu = (\quad,\ \mathbf{A})$ 이다.

<details>
<summary>정답</summary>

1. $\rho = 1.25\rho_0$, $J = 1.25\rho_0\times0.60c = 0.75\rho_0c$
2. X — 로런츠 게이지만 불변 조건이다.
3. $V/c$

</details>

### ⑥ 전자기장 텐서

#### 퍼텐셜에서 텐서로

$\mathbf{B} = \nabla\times\mathbf{A}$, $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 를 4-퍼텐셜로 쓰려면, 두 4-벡터 $\partial^\mu$ 와 $A^\nu$ 로 만든 반대칭 조합이 필요하다. 디딤돌 2 에서 회전이 반대칭 텐서였다는 것을 떠올리면 자연스러운 후보는

$$
F^{\mu\nu} \equiv \partial^\mu A^\nu - \partial^\nu A^\mu
$$

이다. 4-벡터 둘의 곱이므로 2계 텐서이고 반대칭이다. 성분을 직접 계산한다($\partial^0 = \frac{1}{c}\partial_t$, $\partial^i = -\partial_i$).

- **시간–공간 성분** $F^{0i} = \dfrac{1}{c}\dfrac{\partial A_i}{\partial t} - \left(-\partial_i\dfrac{V}{c}\right) = \dfrac{1}{c}\left(\partial_iV + \dfrac{\partial A_i}{\partial t}\right) = -\dfrac{E_i}{c}$
- **공간–공간 성분** $F^{ij} = -\partial_iA_j + \partial_jA_i = -\varepsilon_{ijk}B_k$ (디딤돌 2)

여기서 $A_i$ 는 3차원 벡터 $\mathbf{A}$ 의 직교 성분이다(4차원 아래 지표가 아니다). 행렬로 쓰면 ($\mu$ 가 행, $\nu$ 가 열)

$$
F^{\mu\nu} =
\begin{pmatrix}
0 & -E_x/c & -E_y/c & -E_z/c \\
E_x/c & 0 & -B_z & B_y \\
E_y/c & B_z & 0 & -B_x \\
E_z/c & -B_y & B_x & 0
\end{pmatrix}
$$

이다. 이것이 **전자기장 텐서**(electromagnetic field tensor)이다. 첫 행·첫 열에 전기장이, 오른쪽 아래 3×3 블록에 자기장이 들어 있다. 지표를 둘 다 내리면($F_{\mu\nu} = \eta_{\mu\alpha}\eta_{\nu\beta}F^{\alpha\beta}$) 시간–공간 성분의 부호만 바뀌어 $F_{0i} = +E_i/c$, $F_{ij} = F^{ij}$ 이다. sympy 로 $F^{\mu\nu}$ 를 $V$, $\mathbf{A}$ 의 임의 함수에서 계산해 위 행렬과 같음을 확인하였다.

> [!WARNING]
> 성분의 부호는 계량 부호, $F^{\mu\nu}$ 의 정의 순서, $x^0 = ct$ 의 선택에 따라 교재마다 다르다. 다른 책의 식을 옮겨 올 때는 그 책의 약속을 먼저 확인한다. 이 책은 $(+,-,-,-)$, $F^{\mu\nu} = \partial^\mu A^\nu - \partial^\nu A^\mu$ 이다.

#### 장의 변환 법칙 다시 얻기

2계 텐서이므로 $F' = \Lambda F\Lambda^\mathsf{T}$ 이다. 표준 배치의 $\Lambda$ 로 몇 성분을 계산해 보자. $\Lambda$ 는 0·1 행만 섞으므로

$$
\begin{aligned}
F'^{01} &= \gamma^2(F^{01} + \beta^2F^{10}) = \gamma^2(1 - \beta^2)F^{01} \\
F'^{02} &= \gamma(F^{02} - \beta F^{12}) \\
F'^{12} &= \gamma(F^{12} - \beta F^{02})
\end{aligned}
$$

이다. 첫 줄은 $E'_x = E_x$. 둘째 줄에 성분을 넣으면 $-E'_y/c = \gamma(-E_y/c + \beta B_z)$, 곧 $E'_y = \gamma(E_y - vB_z)$. 셋째 줄은 $-B'_z = \gamma(-B_z + \beta E_y/c)$, 곧 $B'_z = \gamma(B_z - vE_y/c^2)$. ③의 표와 같다. 나머지 성분도 마찬가지이다. ③에서는 로런츠 힘의 불변성을 가정해 변환을 얻었고, 여기서는 $A^\mu$ 가 4-벡터라는 사실에서 얻었다. 두 길이 같은 결과에 이른다.

**기억법** 4-벡터의 시간 성분과 $x$ 성분이 섞이듯, 텐서에서는 '0 지표와 1 지표'가 섞인다. $F^{01}$($E_x$)과 $F^{23}$($B_x$)은 섞일 상대가 자기 자신뿐이라 변하지 않고, $F^{02}$($E_y$)는 $F^{12}$($B_z$)와, $F^{03}$($E_z$)은 $F^{13}$($B_y$)과 짝지어 섞인다.

#### 쌍대 텐서

$\mathbf{E}/c \to \mathbf{B}$, $\mathbf{B} \to -\mathbf{E}/c$ 로 바꾼 텐서를 **쌍대 텐서**(dual tensor) $G^{\mu\nu}$ 라 한다.

$$
G^{\mu\nu} =
\begin{pmatrix}
0 & -B_x & -B_y & -B_z \\
B_x & 0 & E_z/c & -E_y/c \\
B_y & -E_z/c & 0 & E_x/c \\
B_z & E_y/c & -E_x/c & 0
\end{pmatrix}
$$

4차원 레비-치비타 기호($\varepsilon^{0123} = +1$, 지표 두 개를 바꿀 때마다 부호가 바뀜)로는 $G^{\mu\nu} = \frac{1}{2}\varepsilon^{\mu\nu\alpha\beta}F_{\alpha\beta}$ 이다(sympy 로 확인). ③의 요령 "$\mathbf{E} \to c\mathbf{B}$, $c\mathbf{B} \to -\mathbf{E}$"가 바로 이 쌍대성이다.

#### 예제 7 — 텐서로 장 변환하기

$S$ 에서 $\mathbf{E} = 4.0\times10^5\ \mathrm{V/m}\ \hat{\mathbf{y}}$, $\mathbf{B} = 2.0\ \mathrm{mT}\ \hat{\mathbf{z}}$ 이다. $\beta = 0.60$ 으로 $+x$ 방향으로 움직이는 $S'$ 에서 장을 구하고, $E^2 - c^2B^2$ 이 두 기준틀에서 같은지 확인하시오.

**풀이**
1. $\gamma = 1.25$, $v = 0.60c = 1.80\times10^8\ \mathrm{m/s}$. $F'^{02}$ 에서 $E'_y = \gamma(E_y - vB_z) = 1.25(4.0\times10^5 - 1.80\times10^8\times2.0\times10^{-3}) = 5.0\times10^4\ \mathrm{V/m}$.
2. $F'^{12}$ 에서 $B'_z = \gamma(B_z - vE_y/c^2) = 1.25\left(2.0\times10^{-3} - \dfrac{0.60\times4.0\times10^5}{2.998\times10^8}\right) = 1.50\times10^{-3}\ \mathrm{T}$.
3. $S$: $E^2 - c^2B^2 = 1.60\times10^{11} - (5.996\times10^5)^2 = -2.00\times10^{11}\ \mathrm{V^2/m^2}$. $S'$: $(5.0\times10^4)^2 - (2.998\times10^8\times1.499\times10^{-3})^2 = 2.5\times10^9 - 2.02\times10^{11} = -2.00\times10^{11}\ \mathrm{V^2/m^2}$.

**점검** 전기장은 8 분의 1 로 줄고 자기장은 4 분의 3 으로 줄었지만 $E^2 - c^2B^2$ 은 그대로이다. 이 기준틀은 ④의 '표류 기준틀'($\beta = E/cB = 0.667$)에 가까워 전기장이 거의 사라졌다. ⑨에서 이 불변성을 일반적으로 보인다.

#### ✔ 바로 확인

1. $F^{\mu\nu}$ 의 독립 성분은 몇 개인가?
2. $F^{03}$ 과 $F^{31}$ 을 장의 성분으로 쓰시오.
3. (O/X) 표준 배치의 부스트에서 $F^{23}$ 은 변하지 않는다.

<details>
<summary>정답</summary>

1. 6 개 — 반대칭 4×4 행렬
2. $F^{03} = -E_z/c$, $F^{31} = -\varepsilon_{31k}B_k = -B_y$
3. O — $B'_x = B_x$

</details>

### ⑦ 공변 꼴의 맥스웰 방정식

#### 비균질 방정식: $\partial_\mu F^{\mu\nu} = \mu_0 J^\nu$

텐서의 4-발산 $\partial_\mu F^{\mu\nu}$ 는 4-벡터이고 원천 $J^\nu$ 도 4-벡터이다. 둘을 같다고 놓은

$$
\partial_\mu F^{\mu\nu} = \mu_0 J^\nu
$$

를 성분으로 풀어 보자.

- **$\nu = 0$**: $\partial_iF^{i0} = \partial_i(E_i/c) = \mu_0c\rho$ 이므로 $\nabla\cdot\mathbf{E} = \mu_0c^2\rho = \rho/\varepsilon_0$. **가우스 법칙**이다.
- **$\nu = 1$**: $\partial_0F^{01} + \partial_2F^{21} + \partial_3F^{31} = -\dfrac{1}{c^2}\dfrac{\partial E_x}{\partial t} + \dfrac{\partial B_z}{\partial y} - \dfrac{\partial B_y}{\partial z} = \mu_0J_x$. 곧 $(\nabla\times\mathbf{B})_x = \mu_0J_x + \mu_0\varepsilon_0\,\partial E_x/\partial t$, **앙페르–맥스웰 법칙**의 $x$ 성분이다. $\nu = 2, 3$ 도 같다.

#### 균질 방정식: $\partial_\mu G^{\mu\nu} = 0$

쌍대 텐서로 같은 계산을 하면

- **$\nu = 0$**: $\partial_iG^{i0} = \nabla\cdot\mathbf{B} = 0$.
- **$\nu = 1$**: $\dfrac{1}{c}\left(-\dfrac{\partial B_x}{\partial t} + \dfrac{\partial E_y}{\partial z} - \dfrac{\partial E_z}{\partial y}\right) = 0$, 곧 $(\nabla\times\mathbf{E})_x = -\partial B_x/\partial t$, **패러데이 법칙**이다.

네 맥스웰 방정식이 두 줄의 텐서 방정식이 되었다(sympy 로 네 성분씩 모두 확인). 각 식의 양변이 같은 종류의 텐서이므로 **한 기준틀에서 성립하면 모든 관성 기준틀에서 성립한다.** ①에서 남겨 둔 숙제가 이것으로 끝난다.

| 3차원 꼴 | 공변 꼴 |
|---|---|
| $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{B} - \mu_0\varepsilon_0\partial_t\mathbf{E} = \mu_0\mathbf{J}$ | $\partial_\mu F^{\mu\nu} = \mu_0J^\nu$ |
| $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{E} + \partial_t\mathbf{B} = 0$ | $\partial_\mu G^{\mu\nu} = 0$ |
| $\partial_t\rho + \nabla\cdot\mathbf{J} = 0$ | $\partial_\nu J^\nu = 0$ |
| $\mathbf{B} = \nabla\times\mathbf{A}$, $\mathbf{E} = -\nabla V - \partial_t\mathbf{A}$ | $F^{\mu\nu} = \partial^\mu A^\nu - \partial^\nu A^\mu$ |
| 게이지 변환 $V \to V - \partial_t\lambda$, $\mathbf{A} \to \mathbf{A} + \nabla\lambda$ | $A^\mu \to A^\mu - \partial^\mu\lambda$ |

#### 구조에서 나오는 세 가지

1. **전하 보존**. $\partial_\nu\partial_\mu F^{\mu\nu}$ 는 대칭인 $\partial_\nu\partial_\mu$ 와 반대칭인 $F^{\mu\nu}$ 의 완전 축약이므로 0 이다. 따라서 $\partial_\nu J^\nu = 0$ 이 맥스웰 방정식에서 저절로 나온다(전자기학 7 의 3차원 증명과 같은 내용).
2. **균질 방정식은 퍼텐셜이 있으면 저절로 성립한다**. $F$ 를 $\partial A$ 로 쓰면 $\partial_\mu G^{\mu\nu} = \frac{1}{2}\varepsilon^{\nu\mu\alpha\beta}\partial_\mu(\partial_\alpha A_\beta - \partial_\beta A_\alpha) = 0$ (반대칭 $\varepsilon$ 과 대칭 $\partial_\mu\partial_\alpha$ 의 축약). 3차원의 '회전의 발산 = 0', '기울기의 회전 = 0' 이 한 식이 되었다.
3. **게이지 불변성과 로런츠 게이지**. $A^\mu \to A^\mu - \partial^\mu\lambda$ 이면 $F^{\mu\nu}$ 에 $-\partial^\mu\partial^\nu\lambda + \partial^\nu\partial^\mu\lambda = 0$ 이 더해질 뿐이다. 비균질 방정식에 $F = \partial A - \partial A$ 를 넣으면

$$
\Box A^\nu - \partial^\nu(\partial_\mu A^\mu) = \mu_0J^\nu
$$

이고(sympy 로 확인), 로런츠 게이지 $\partial_\mu A^\mu = 0$ 을 고르면 ⑤의 $\Box A^\nu = \mu_0J^\nu$ 가 된다. 전자기학 「퍼텐셜과 복사」의 지연 퍼텐셜은 이 방정식의 해이다.

#### ✔ 바로 확인

1. $\partial_\mu F^{\mu\nu} = \mu_0J^\nu$ 의 $\nu = 0$ 성분은 어떤 법칙인가?
2. (O/X) 공변 꼴의 맥스웰 방정식에서 전하 보존은 따로 가정해야 한다.
3. 패러데이 법칙과 $\nabla\cdot\mathbf{B} = 0$ 을 함께 담은 공변 방정식을 쓰시오.

<details>
<summary>정답</summary>

1. 가우스 법칙
2. X — $F^{\mu\nu}$ 의 반대칭성에서 저절로 나온다.
3. $\partial_\mu G^{\mu\nu} = 0$

</details>

### ⑧ 공변 꼴의 로런츠 힘

#### $dp^\mu/d\tau = qF^{\mu\nu}U_\nu$

장이 전하를 움직이는 법칙도 4차원 꼴로 쓸 수 있다. 4-운동량의 고유 시간 변화율 $dp^\mu/d\tau$ 는 4-벡터이고, 전하 $q$ (불변량)와 장 $F^{\mu\nu}$ 와 입자의 4-속도 $U_\nu$ 로 만들 수 있는 가장 단순한 4-벡터는 $qF^{\mu\nu}U_\nu$ 이다.

$$
\frac{dp^\mu}{d\tau} = qF^{\mu\nu}U_\nu, \qquad U_\nu = \gamma_u(c,\ -\mathbf{u})
$$

성분을 풀어 확인한다.

- **공간 성분($\mu = i$)**: $q\left[F^{i0}U_0 + F^{ij}U_j\right] = q\gamma_u\left[E_i + \varepsilon_{ijk}u_jB_k\right] = q\gamma_u(\mathbf{E} + \mathbf{u}\times\mathbf{B})_i$. 왼쪽은 $d\mathbf{p}/d\tau = \gamma_u\,d\mathbf{p}/dt$ 이므로 $d\mathbf{p}/dt = q(\mathbf{E} + \mathbf{u}\times\mathbf{B})$, 상대론적 운동량 $\mathbf{p} = \gamma_um\mathbf{u}$ 에 대한 **로런츠 힘**이다.
- **시간 성분($\mu = 0$)**: $qF^{0j}U_j = q(-E_j/c)(-\gamma_uu_j) = q\gamma_u\mathbf{E}\cdot\mathbf{u}/c$. 왼쪽은 $\dfrac{d}{d\tau}\dfrac{E}{c} = \dfrac{\gamma_u}{c}\dfrac{dE}{dt}$ 이므로 $dE/dt = q\mathbf{E}\cdot\mathbf{u}$. **일률 식**이며, 자기장이 일을 하지 않는다는 전자기학 4 의 결론이 들어 있다.

(sympy 로 $qF^{\mu\nu}U_\nu$ 의 네 성분을 계산해 확인하였다. 여기서 $E$ 는 입자 에너지, $E_j$ 는 전기장 성분이다.) 이 식이 로런츠 힘의 '정의'로서 모든 기준틀에서 성립하므로, ③에서 가정으로 썼던 "로런츠 힘이 모든 기준틀에서 같은 꼴"이 텐서 구조로 정당화된다.

$F^{\mu\nu}$ 가 반대칭이므로 $U_\mu\,dp^\mu/d\tau = qF^{\mu\nu}U_\mu U_\nu = 0$ 이다. 고전역학 10 에서 본 대로 4-가속도는 4-속도에 '수직'이어야 하고($U^2 = c^2$ 이 일정하므로), 전자기력은 이 조건을 자동으로 만족한다. **전자기력은 입자의 정지 질량을 바꾸지 않는다.**

> [!NOTE]
> **라그랑지안과 작용** 고전역학 3 '속도 의존 퍼텐셜'의 전하의 라그랑지안 $\mathcal{L} = -mc^2/\gamma_u - qV + q\mathbf{u}\cdot\mathbf{A}$ 를 시간으로 적분한 작용은 $S = -mc\int d\tau - q\int A_\mu\,dx^\mu$ 로, 두 항이 모두 불변량이다. 공변 로런츠 힘은 이 작용의 오일러–라그랑주 방정식이다. 일반화 운동량은 $\mathbf{p} + q\mathbf{A}$ 이며, 이것이 양자역학에서 $\mathbf{p} \to \mathbf{p} - q\mathbf{A}$ 로 들어간다.

#### 힘 밀도

전하 구름이면 $q U_\nu$ 를 $J_\nu$ 로 바꾼 $f^\mu = F^{\mu\nu}J_\nu$ 가 단위 부피당 4-힘이다. 공간 성분은 $\rho\mathbf{E} + \mathbf{J}\times\mathbf{B}$, 시간 성분은 $\mathbf{J}\cdot\mathbf{E}/c$ 로, 전자기학 7 의 운동량·에너지 보존 식에 나온 힘 밀도와 일률 밀도이다.

#### ✔ 바로 확인

1. (O/X) $dp^\mu/d\tau = qF^{\mu\nu}U_\nu$ 의 시간 성분은 전기장이 하는 일률을 준다.
2. 전자기력이 정지 질량을 바꾸지 않는 까닭을 $F^{\mu\nu}$ 의 성질로 한 줄로 쓰시오.
3. 빈칸: 전하 밀도·전류 밀도에 작용하는 힘 밀도 4-벡터는 $f^\mu = (\qquad)$ 이다.

<details>
<summary>정답</summary>

1. O — $dE/dt = q\mathbf{E}\cdot\mathbf{u}$
2. 반대칭이므로 $U_\mu F^{\mu\nu}U_\nu = 0$, 곧 $d(U^2)/d\tau = 0$.
3. $F^{\mu\nu}J_\nu$

</details>

### ⑨ 장의 불변량

#### 두 불변량

4-벡터에서 $A_\mu A^\mu$ 가 불변량이었듯, 텐서에서도 지표를 모두 축약하면 불변량이 된다.

$$
\begin{aligned}
F_{\mu\nu}F^{\mu\nu} &= 2\left(B^2 - \frac{E^2}{c^2}\right) \\
F_{\mu\nu}G^{\mu\nu} &= -\frac{4}{c}\,\mathbf{E}\cdot\mathbf{B}
\end{aligned}
$$

(sympy 로 계산하였다.) 그러므로 **$E^2 - c^2B^2$ 과 $\mathbf{E}\cdot\mathbf{B}$ 는 모든 관성 기준틀에서 같다.** 임의의 장과 임의 방향의 부스트에 대해 수치로 확인한 결과도 소수점 끝자리까지 같았다(검산 스크립트). 이 두 불변량만으로 다음이 결정된다.

| 불변량 | 결론 |
|---|---|
| $\mathbf{E}\cdot\mathbf{B} = 0$, $E < cB$ | 전기장이 0 인 기준틀이 있다($B' = \sqrt{B^2 - E^2/c^2}$) |
| $\mathbf{E}\cdot\mathbf{B} = 0$, $E > cB$ | 자기장이 0 인 기준틀이 있다($E' = \sqrt{E^2 - c^2B^2}$) |
| $\mathbf{E}\cdot\mathbf{B} = 0$, $E = cB$ | 모든 기준틀에서 $E = cB$, $\mathbf{E}\perp\mathbf{B}$ (평면파와 같은 '빛꼴' 장) |
| $\mathbf{E}\cdot\mathbf{B} \ne 0$ | 어떤 기준틀에서도 $\mathbf{E}$ 나 $\mathbf{B}$ 가 0 이 될 수 없다. 대신 $\mathbf{E}\parallel\mathbf{B}$ 인 기준틀이 있다 |

- 한 기준틀에서 수직인 두 장은 모든 기준틀에서 수직이다($\mathbf{E}\cdot\mathbf{B} = 0$ 유지).
- 전기장만 있는 정전기 배치(정지 전하)는 어느 기준틀에서 보아도 $E > cB$ 이고, 정자기 배치(정상 전류만, 알짜 전하 0)는 $E < cB$ 이다.
- 진공 속 평면파는 두 불변량이 모두 0 이어서, 어떤 기준틀로도 '빛이 아닌 것'으로 바꿀 수 없다. 빛을 따라잡아도 장이 정지해 보이지 않는다(아인슈타인의 16 세 때 질문).

#### $\mathbf{E}\parallel\mathbf{B}$ 인 기준틀 찾기

$\mathbf{E}\times\mathbf{B} \ne 0$ 이면 그 방향으로 움직이는 기준틀을 찾는다. 속도 $\mathbf{v} \parallel \mathbf{E}\times\mathbf{B}$ 는 두 장에 모두 수직이므로 두 장이 가로 성분만 갖고, 변환 뒤 $\mathbf{E}'\times\mathbf{B}' = 0$ 을 요구하면

$$
\frac{\beta}{1 + \beta^2} = \frac{c\,\lvert\mathbf{E}\times\mathbf{B}\rvert}{E^2 + c^2B^2}
$$

이다. 오른쪽은 전자기학 7 의 '운동량 밀도 × $c$ ÷ 에너지 밀도', 곧 $c\,g/u$ 이며 늘 $\frac{1}{2}$ 이하이다. 따라서 $\beta < 1$ 인 근이 늘 있다.

#### 예제 8 — 장을 나란하게 만드는 기준틀

$\mathbf{E} = 3.00\times10^5\ \mathrm{V/m}\ \hat{\mathbf{x}}$, $\mathbf{B} = 1.00\ \mathrm{mT}\ (\hat{\mathbf{x}} + \hat{\mathbf{y}})$ 이다. (1) 두 불변량을 구하고 어떤 기준틀이 가능한지 판정하시오. (2) $\mathbf{E}'\parallel\mathbf{B}'$ 인 기준틀의 속도를 구하시오. (3) 그 기준틀의 $E'$, $B'$ 를 구하고 불변량을 확인하시오.

**풀이**
1. $\mathbf{E}\cdot\mathbf{B} = 3.00\times10^5\times1.00\times10^{-3} = 300\ \mathrm{V\cdot T/m} \ne 0$ 이므로 장 하나를 없앨 수는 없다. $E^2 - c^2B^2 = 9.00\times10^{10} - (2.998\times10^5)^2\times2 = -8.98\times10^{10}\ \mathrm{V^2/m^2}$.
2. $\mathbf{E}\times\mathbf{B} = 300\,\hat{\mathbf{z}}$, $c\lvert\mathbf{E}\times\mathbf{B}\rvert/(E^2 + c^2B^2) = 8.994\times10^{10}/2.698\times10^{11} = 0.3334$. $\beta^2 - 3.000\beta + 1 = 0$ 의 작은 근 $\beta = 0.382$, $+z$ 방향.
3. $\gamma = 1.082$. 변환하면 $\mathbf{E}' = (2.01\times10^5,\ 1.24\times10^5,\ 0)\ \mathrm{V/m}$, $\mathbf{B}' = (1.08,\ 0.668,\ 0)\ \mathrm{mT}$ 로 둘의 성분 비가 같다(나란하다). $E' = 2.36\times10^5\ \mathrm{V/m}$, $B' = 1.27\ \mathrm{mT}$, $E'B' = 300$, $E'^2 - c^2B'^2 = -8.98\times10^{10}$ 으로 불변량이 그대로이다.

**점검** $\mathbf{E}\parallel\mathbf{B}$ 기준틀에서 $E'B' = \mathbf{E}\cdot\mathbf{B}$, $E'^2 - c^2B'^2$ 이 불변량이므로 $E'$, $B'$ 는 두 불변량만으로 정해진다(그 기준틀에서 장의 '정규형'). 나란한 방향으로 더 부스트해도 두 장은 바뀌지 않으므로 그런 기준틀은 무수히 많다.

#### ✔ 바로 확인

1. (O/X) 어떤 기준틀에서 $\mathbf{E}\perp\mathbf{B}$ 이면 모든 기준틀에서 $\mathbf{E}\perp\mathbf{B}$ 이다.
2. 정지한 점전하의 장을 어떤 기준틀에서 보아도 $cB < E$ 인 까닭은?
3. $\mathbf{E}\cdot\mathbf{B} \ne 0$ 인 장에서 자기장이 0 인 기준틀이 있는가?

<details>
<summary>정답</summary>

1. O — $\mathbf{E}\cdot\mathbf{B}$ 가 불변량
2. 정지 기준틀에서 $E^2 - c^2B^2 = E^2 > 0$ 이고 이 값이 불변이므로
3. 없다 — 있다면 그 기준틀에서 $\mathbf{E}\cdot\mathbf{B} = 0$ 이 되어 불변성에 어긋난다.

</details>

### ⑩ 균일한 자기장 속의 상대론적 입자 — 사이클로트론과 싱크로트론

#### 사이클로트론 진동수와 자기 강성

$\mathbf{E} = 0$ 이면 ⑧의 시간 성분에서 $E$ 와 $\gamma_u$ 가 일정하다. 공간 성분은 $\gamma_um\,d\mathbf{u}/dt = q\mathbf{u}\times\mathbf{B}$ 로, 전자기학 4 의 식에서 $m$ 을 $\gamma_um$ 으로 바꾼 것이다. 따라서

$$
\omega = \frac{qB}{\gamma_um}, \qquad r = \frac{\gamma_umu_\perp}{\lvert q\rvert B} = \frac{p_\perp}{\lvert q\rvert B}
$$

이다. 공변 꼴에서도 같은 결론이 나온다. $dU^\mu/d\tau = (q/m)F^\mu{}_\nu U^\nu$ 에서 $F^\mu{}_\nu$ 는 자기장만 있을 때 $xy$ 공간의 회전 생성원이고, 4-속도는 **고유 시간**에 대해 비상대론적 진동수 $qB/m$ 으로 돈다(문제 16). 실험실 시간으로는 $d\tau = dt/\gamma_u$ 이므로 $qB/\gamma_um$ 이다.

반지름 식을 뒤집으면 $B r = p/q$ 이다. 이 곱 **자기 강성**(magnetic rigidity) $B\rho$ 는 원하는 운동량의 입자를 반지름 $\rho$ 로 휘는 데 필요한 장을 정한다. 단전하 입자에 대해

$$
B\rho\ [\mathrm{T\cdot m}] = 3.336\ p\ [\mathrm{GeV}/c]
$$

이다($1\ \mathrm{GeV}/c$ 의 운동량을 $e$ 로 나눈 값 $10^9/c$).

<!-- 그림 요청: 운동 에너지에 따른 사이클로트론 진동수 그래프. 가로축 운동 에너지 K(0 ~ 2000 MeV, 로그 눈금 아님), 세로축 f/f₀ = 1/γ = mc²/(mc² + K)(0 ~ 1). 양성자 곡선(mc² = 938.3 MeV) 하나를 실선으로, K = 9.48 MeV 에서 f/f₀ = 0.990(1 % 감소) 점과 K = 938.3 MeV 에서 0.5 점을 표시. 작은 삽입 그래프에 전자 곡선(mc² = 0.511 MeV, 가로축 0 ~ 2 MeV)과 K = 5.16 keV 의 1 % 점. -->

#### 사이클로트론의 한계와 싱크로트론

고정된 교류 진동수로 가속하는 사이클로트론은 '진동수가 에너지와 무관하다'는 비상대론적 성질에 기대므로 $\gamma$ 가 커지면 입자가 가속 전압과 박자를 잃는다. 해결책은 두 가지이다.

- **싱크로사이클로트론**: 입자 묶음이 가속되는 동안 교류 진동수를 $qB/\gamma m$ 에 맞춰 낮춘다.
- **싱크로트론**: 반지름 $\rho$ 를 고정하고 자기장을 운동량에 비례해 올린다($B = p/q\rho$). 가속 공동의 진동수는 회전 진동수 $\beta c/2\pi R$ ($R$ 은 평균 반지름)에 맞춘다. 입자가 $\beta \approx 1$ 이 되면 회전 진동수는 거의 일정하다.

#### 예제 9 — 사이클로트론의 한계와 대형 강입자 충돌기의 자석

(1) 양성자와 전자의 회전 진동수가 비상대론적 값보다 1 % 줄어드는 운동 에너지를 구하시오. (2) 대형 강입자 충돌기는 둘레 $26.66\ \mathrm{km}$ 이고, 휘는 자석 구간의 곡률 반지름이 $2804\ \mathrm{m}$ 이다. $7.0\ \mathrm{TeV}$ 양성자에 필요한 자기장과, 주입 에너지 $450\ \mathrm{GeV}$ 에서의 자기장을 구하시오. (3) 자석 속에서의 $\omega/2\pi$ 와 실제 회전 진동수 $c/26.66\ \mathrm{km}$ 를 비교하고 차이를 설명하시오.

**풀이**
1. $1/\gamma = 0.99$ 이면 $K = (\gamma - 1)mc^2 = 0.0101mc^2$: 양성자 $9.5\ \mathrm{MeV}$, 전자 $5.2\ \mathrm{keV}$.
2. $p \approx E/c$ 이므로 $B = 3.336\times7000/2804 = 8.33\ \mathrm{T}$, 주입 때는 $3.336\times450/2804 = 0.535\ \mathrm{T}$. 가속하는 동안 자기장을 약 16 배 올린다.
3. $\gamma = 7.46\times10^3$, $\omega/2\pi = eB/(2\pi\gamma m_p) = 17.0\ \mathrm{kHz}$. 실제 회전 진동수는 $2.998\times10^8/26\,660 = 11.25\ \mathrm{kHz}$ 이다. 비 $0.661$ 은 $2\pi\times2804/26\,660 = 0.661$ 과 같다. 둘레의 약 3 분의 2 만 휘는 자석이고 나머지는 직선 구간(가속 공동, 검출기, 집속 자석)이기 때문이다.

**점검** 전자 사이클로트론은 수 keV 에서 이미 박자를 잃으므로 쓸모가 없고, 전자는 처음부터 선형 가속기나 싱크로트론으로 가속한다. 8.33 T 는 초전도 자석이라야 낼 수 있는 값으로, 충돌기의 최고 에너지는 결국 터널 둘레와 자석 기술이 정한다.

#### ✔ 바로 확인

1. (O/X) 균일한 자기장 속 상대론적 입자의 회전 진동수는 에너지가 커질수록 줄어든다.
2. 운동량 $1.0\ \mathrm{GeV}/c$ 인 양성자를 $1.0\ \mathrm{T}$ 로 휠 때 곡률 반지름은?
3. 싱크로트론에서 입자가 가속되는 동안 반지름을 일정하게 두려면 무엇을 바꾸는가?

<details>
<summary>정답</summary>

1. O — $\omega = qB/\gamma_um$
2. $3.3\ \mathrm{m}$ — $B\rho = 3.336\ \mathrm{T\cdot m}$
3. 자기장을 운동량에 비례해 올린다(가속 진동수도 맞춘다).

</details>

### ⑪ 교차장 속의 상대론적 운동 — $\mathbf{E}\times\mathbf{B}$ 표류와 $E > cB$

$\mathbf{E}\perp\mathbf{B}$ 인 균일한 장에서 운동 방정식을 직접 푸는 대신, ⑨의 불변량으로 장이 단순해지는 기준틀로 옮겨 푼다.

**(가) $E < cB$**: 예제 4 의 표류 기준틀 $\mathbf{v}_d = \mathbf{E}\times\mathbf{B}/B^2$ 에서 $\mathbf{E}' = 0$, $B' = B/\gamma_d$ 이다. 거기서 입자는 일정한 속력으로 원운동을 하고, 실험실에서는 그 원운동을 로런츠 변환한 궤도가 속도 $\mathbf{v}_d$ 로 흘러간다. 전자기학 4 의 '표류 속도 $E/B$'는 상대론에서도 **정확한 결과**이다. 다만 궤도는 사이클로이드에서 조금 찌그러진다(표류 방향으로 길이 수축되고 시간 팽창으로 주기가 늘어난다).

**(나) $E > cB$**: 표류 속도 $E/B$ 가 빛보다 빠르므로 그런 기준틀은 없다. 대신 $\mathbf{v} = c^2\,\mathbf{E}\times\mathbf{B}/E^2$ (크기 $c\cdot cB/E < c$)로 움직이는 기준틀에서는

$$
\mathbf{B}' = 0, \qquad E' = \sqrt{E^2 - c^2B^2}
$$

이다(변환 식에 넣어 $\mathbf{v}\times\mathbf{E} = c^2\mathbf{B}$ 를 쓰면 확인된다). 그 기준틀에서 입자는 균일한 전기장만 받아 ⑫의 쌍곡선 운동을 하며 **에너지가 한없이 커진다.** 자기장이 입자를 가두지 못한다.

**(다) $E = cB$**: 어느 쪽 기준틀도 없다. 입자는 끝없이 가속되며 운동 방향이 점점 $\mathbf{E}\times\mathbf{B}$ 쪽으로 기울어 그 방향으로 빛에 가까운 속력으로 날아간다. 평면파 속 자유 전자가 이런 장을 만난다.

<!-- 그림 요청: 처음에 정지한 전자의 교차장 궤도, 세 칸(E = E ŷ, B = 0.0100 T ẑ, 원점에서 출발. 전자이므로 전기력은 −ŷ 쪽이고 표류는 +x 쪽). 상대론적 운동 방정식을 수치 적분해 그린다. ① E = 1.00×10⁶ V/m(E/cB = 0.334): 가로축 x 0 ~ 1.0 m, 세로축 y −15 ~ 0 cm, 깊이 12.8 cm·한 주기에 x 로 약 0.43 m 나아가는 사이클로이드 비슷한 곡선 두 주기. ② E = 2.50×10⁶ V/m(E/cB = 0.834): x 0 ~ 12 m, y −1.0 ~ 0 m, 깊이 약 0.93 m·한 주기에 약 5.3 m 나아가며 바닥 쪽이 더 넓게 찌그러진 곡선 두 주기. ③ E = 3.60×10⁶ V/m(E/cB = 1.20): x 0 ~ 4 m, y −6 ~ 0 m, 처음 30 ns 동안 되돌아오지 않고 −y 와 +x 쪽으로 벌어지며 달아나는 곡선. 각 칸 위에 E/cB 값 표기. -->

#### 예제 10 — 교차장 속 전자 두 경우

(1) $E = 1.00\times10^6\ \mathrm{V/m}$, $B = 1.00\times10^{-2}\ \mathrm{T}$ 의 교차장에서 정지 상태로 출발한 전자에 대해 표류 속력, 표류 기준틀의 자기장과 회전 반지름, 전자가 전기장 방향으로 움직이는 최대 거리와 최대 운동 에너지를 구하시오. 비상대론적 결과와 비교하시오. (2) $E = 3.0\times10^6\ \mathrm{V/m}$, $B = 5.0\times10^{-3}\ \mathrm{T}$ 이면 어떤 기준틀이 있는가?

**풀이**
1. $v_d = E/B = 1.00\times10^8\ \mathrm{m/s}$, $\beta_d = 0.334$, $\gamma_d = 1.061$, $B' = B/\gamma_d = 9.43\ \mathrm{mT}$. 표류 기준틀에서 전자는 처음에 속력 $v_d$ 로 움직이므로 회전 반지름은 $r' = \gamma_dm_ev_d/(eB') = \gamma_d^2m_ev_d/(eB) = 6.40\ \mathrm{cm}$. 가로 거리는 변환에서 변하지 않으므로 최대 거리는 $2r' = 12.8\ \mathrm{cm}$. 그 점에서 전자는 표류 기준틀에서 $+v_d$ 로 움직이므로 실험실 속력은 속도 덧셈으로 $2v_d/(1 + \beta_d^2)$ 이고, $\gamma = \gamma_d^2(1 + \beta_d^2) = 1.250$, $K = 0.250\times511\ \mathrm{keV} = 128\ \mathrm{keV}$.
2. 비상대론적 결과(전자기학 4): 바퀴 반지름 $a = m_eE/(eB^2) = 5.69\ \mathrm{cm}$, 최대 거리 $2a = 11.4\ \mathrm{cm}$, $K_\text{최대} = 2m_ev_d^2 = 114\ \mathrm{keV}$.
3. (2) $cB = 1.50\times10^6\ \mathrm{V/m} < E$ 이므로 자기장이 0 인 기준틀이 있다. 그 속력은 $c\cdot cB/E = 0.500c$, 그 기준틀의 전기장은 $\sqrt{E^2 - c^2B^2} = 2.6\times10^6\ \mathrm{V/m}$ 이다. 전자는 갇히지 않고 계속 가속된다.

**점검** 에너지 보존: 전기장이 한 일 $eE\cdot2r' = 1.00\times10^6\times0.128\ \mathrm{eV} = 128\ \mathrm{keV}$ 로 (1)의 값과 같다. $\beta_d = 1/3$ 에서 상대론적 보정은 약 12 % 이다.

#### ✔ 바로 확인

1. (O/X) 상대론에서도 $E < cB$ 인 교차장의 표류 속도는 정확히 $\mathbf{E}\times\mathbf{B}/B^2$ 이다.
2. $E > cB$ 인 교차장에서 자기장이 사라지는 기준틀의 속력을 쓰시오.
3. $E = 2cB$ 인 교차장에 놓인 전자는 갇히는가?

<details>
<summary>정답</summary>

1. O
2. $c^2B/E$ ($\mathbf{E}\times\mathbf{B}$ 방향)
3. 갇히지 않는다 — 그 기준틀에서 전기장만 남아 계속 가속된다.

</details>

### ⑫ 직선 가속과 가속기의 선택

#### 균일한 전기장 속의 직선 운동

$\mathbf{E} = E\hat{\mathbf{x}}$ 에서 정지 상태로 출발한 입자는 $dp/dt = qE$ 로 일정한 힘을 받는다. 고전역학 10 '상대론적 힘과 일정한 가속도 운동'의 쌍곡선 운동에 $g = qE/m$ 을 넣으면 된다.

$$
p = qEt, \qquad K = qEx, \qquad x = \frac{mc^2}{qE}\left[\sqrt{1 + \left(\frac{qEt}{mc}\right)^2} - 1\right]
$$

**에너지 증가는 속력과 무관하게 '전기장 × 간 거리'** 로 정해진다. 공변 꼴로 보면 $dU^\mu/d\tau = (q/m)F^\mu{}_\nu U^\nu$ 에서 $F^\mu{}_\nu$ 는 $(t, x)$ 평면의 '쌍곡 회전' 생성원이고, 4-속도는 $U^0 = c\cosh(qE\tau/mc)$ 로 신속도가 고유 시간에 비례해 자란다(문제 16). 전자는 $1\ \mathrm{MeV}$ 남짓만 얻어도 $\beta > 0.9$ 가 되어 그 뒤로는 속력이 거의 변하지 않으므로, **선형 가속기**(linac)의 가속 공동을 같은 간격으로 늘어놓고 같은 진동수로 구동할 수 있다.

나란한 $\mathbf{E}$ 와 $\mathbf{B}$ 가 함께 있으면($\mathbf{E}\cdot\mathbf{B} \ne 0$ 인 경우의 정규형) 장 방향의 운동은 위와 같고 가로 방향으로는 원운동을 하는데, $\gamma_u$ 가 커지므로 회전이 점점 느려지는 나선이 된다(문제 12).

#### 원형이냐 직선이냐 — 싱크로트론 복사

원 궤도를 도는 전하는 가속도 $u^2/\rho$ 를 가지므로 복사한다. 전자기학 「퍼텐셜과 복사」의 라머 공식을 상대론적으로 확장한 결과(리에나르 공식)를 한 바퀴에 걸쳐 적분하면, 전하 $e$ 인 입자가 한 바퀴에 잃는 에너지는

$$
U_0 = \frac{e^2\beta^3\gamma^4}{3\varepsilon_0\rho}
$$

이다. 같은 에너지라면 $\gamma^4 \propto 1/m^4$ 이므로 전자는 양성자보다 $(m_p/m_e)^4 \approx 1.1\times10^{13}$ 배 많이 잃는다. 전자에 대해 수치를 넣으면 $U_0\ [\mathrm{keV}] = 88.5\,E^4\ [\mathrm{GeV}]/\rho\ [\mathrm{m}]$ 이다.

#### 예제 11 — 선형 가속기와 원형 가속기

(1) 길이 약 $3.2\ \mathrm{km}$ 의 선형 가속기가 전자를 $50\ \mathrm{GeV}$ 까지 가속했다. 평균 가속 기울기와, 출발 뒤 $1.0\ \mathrm{m}$ 를 지났을 때 전자의 $\beta$ 를 구하시오. (2) 곡률 반지름 약 $3.1\ \mathrm{km}$ 의 전자–양전자 충돌기에서 $104.5\ \mathrm{GeV}$ 전자가 한 바퀴에 잃는 에너지를 구하시오. (3) 대형 강입자 충돌기($\rho = 2804\ \mathrm{m}$)의 $7.0\ \mathrm{TeV}$ 양성자는 한 바퀴에 얼마를 잃는가?

**풀이**
1. 기울기 $\approx 50\ \mathrm{GeV}/3.2\ \mathrm{km} = 16\ \mathrm{MeV/m}$. $1.0\ \mathrm{m}$ 뒤 $K = 16\ \mathrm{MeV}$, $\gamma = 1 + 16/0.511 = 32$, $\beta = \sqrt{1 - 1/\gamma^2} = 0.9995$.
2. $U_0 = 88.5\times104.5^4/3096\ \mathrm{keV} = 3.4\times10^6\ \mathrm{keV} = 3.4\ \mathrm{GeV}$. 빔 에너지의 약 3 % 를 매 바퀴 가속 공동이 메워 주어야 한다.
3. $\gamma = 7.46\times10^3$, $U_0 = e^2\gamma^4/(3\varepsilon_0\rho) = 6.7\ \mathrm{keV}$. 7 TeV 에 비하면 $10^{-9}$ 정도이다.

**점검** 전자 원형 가속기는 약 100 GeV 에서 복사 손실이 감당하기 어려워진다. 그래서 더 높은 에너지의 전자 충돌기는 선형으로 계획되고, 양성자는 원형으로 가되 자석의 세기(⑩)가 한계가 된다. 거꾸로 이 복사는 방사광 가속기에서 밝은 X선 광원으로 쓰인다(STEP 6).

#### ✔ 바로 확인

1. (O/X) 균일한 전기장 속에서 거리 $L$ 을 가는 동안 전하가 얻는 에너지 $qEL$ 은 처음 속력이 빠를수록 작다.
2. 같은 에너지·같은 반지름에서 전자와 양성자의 싱크로트론 복사 손실의 비는 대략 얼마인가?
3. 빈칸: 일정한 전기장 속에서 직선으로 가속되는 입자의 신속도는 (    )에 비례한다.

<details>
<summary>정답</summary>

1. X — 속력과 무관하게 $qEL$ 이다.
2. $(m_p/m_e)^4 \approx 10^{13}$
3. 고유 시간

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 자기장은 상대론적 효과일 뿐이므로 전기장만 있으면 된다 | 여러 전하가 서로 다른 속도로 움직이면 모두를 정지시키는 기준틀이 없다. 불변량 $E^2 - c^2B^2 < 0$ 인 장에서는 $\mathbf{B}$ 를 없앨 수 없다 | 전기장과 자기장은 한 텐서의 성분이다. 어느 것도 다른 것으로 완전히 바꿀 수는 없다 |
| 중성 도선은 어느 기준틀에서나 중성이다 | 이온과 전자의 속력이 달라 길이 수축이 다르다 | 움직이는 관찰자에게 전류 도선은 $\rho' = -\gamma vJ/c^2$ 로 대전되어 있다 |
| 전하도 속력에 따라 변한다 | 전하가 변하면 원자가 중성일 수 없고 가열한 금속이 대전된다 | 전하는 불변량이고, 바뀌는 것은 전하 **밀도**($\gamma$ 배)이다 |
| 움직이는 전하의 전기장은 빛이 출발한 지연 위치를 향한다 | 리에나르–비헤르트 장의 속도장은 등속 운동이면 현재 위치를 향한다 | 등속 점전하의 장은 현재 위치에서 곧게 뻗고, 수직 방향으로 몰린다 |
| $\mathbf{E}$ 는 4-벡터의 공간 성분이다 | 변환에서 $\mathbf{B}$ 와 섞이므로 4-벡터 $(\phi, \mathbf{E})$ 같은 꼴로는 바뀌지 않는다 | $\mathbf{E}/c$ 는 $F^{0i}$ 성분이고, 4-벡터는 $A^\mu$, $J^\mu$ 이다 |
| 빠른 입자의 사이클로트론 진동수가 줄어드는 것은 '질량이 커지기' 때문이다 | 이 책은 불변 질량만 쓴다. 줄어드는 것은 $\omega = qB/\gamma_um$ 의 $\gamma_u$ 때문이다 | 운동량 $\gamma_um\mathbf{u}$ 가 커져 같은 힘으로 덜 휜다. 고유 시간에 대한 진동수는 $qB/m$ 그대로이다 |
| 교차장에서 입자는 늘 $E/B$ 로 표류한다 | $E \ge cB$ 이면 그런 기준틀이 없다 | $E > cB$ 이면 자기장이 사라지는 기준틀에서 끝없이 가속된다 |
| 쿨롱 게이지와 로런츠 게이지는 똑같이 좋은 선택이다 | 계산의 편의는 문제마다 다르지만, 기준틀과 무관한 조건은 $\partial_\mu A^\mu = 0$ 뿐이다 | 공변 계산(복사, 양자 전기역학)에는 로런츠 게이지를 쓴다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 텐서 형식이 장의 역학 전체로 어떻게 확장되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 주제 |
|---|---|
| 대학원 전자기학 | 에너지–운동량 텐서, 복사 반작용(아브라함–로런츠–디랙 방정식), 가우스 단위계와 자연 단위계 |
| 양자장 이론 | 라그랑지안 밀도에서 맥스웰 방정식, 게이지 대칭과 양자 전기역학 |
| 가속기 물리 | 빔 광학, 싱크로트론 진동, 자유 전자 레이저 |
| 고에너지 천체물리 | 펄서 자기권의 $\mathbf{E}\cdot\mathbf{B} \ne 0$ 영역과 입자 가속, 상대론적 제트 |
| 일반 상대론 | 휘어진 시공간의 맥스웰 방정식, 블랙홀 자기권 |

### 맛보기 ① 라그랑지안 밀도와 에너지–운동량 텐서

맥스웰 방정식 전체는 라그랑지안 밀도

$$
\mathscr{L} = -\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu} - J_\mu A^\mu
$$

를 시공간 부피에 대해 적분한 작용의 변분에서 나온다($A^\mu$ 를 장 변수로 보고 오일러–라그랑주 방정식을 쓰면 $\partial_\mu F^{\mu\nu} = \mu_0J^\nu$). 첫 항은 ⑨의 불변량 $\frac{1}{2\mu_0}(E^2/c^2 - B^2)$, 곧 $\frac{1}{2}\varepsilon_0E^2 - \frac{1}{2\mu_0}B^2$ 이다. 전자기학 7 의 맛보기에서 본 에너지–운동량 텐서는

$$
T^{\mu\nu} = \frac{1}{\mu_0}\left(F^{\mu\alpha}F_\alpha{}^\nu + \frac{1}{4}\eta^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\right)
$$

로 쓰이며, 대각합이 0 이고 $\partial_\mu T^{\mu\nu} = -F^{\nu\alpha}J_\alpha$ 가 포인팅 정리와 운동량 보존을 한꺼번에 담는다(이 책과 부호 약속이 다른 교재가 많다).

### 맛보기 ② 등가 광자 방법

예제 5 에서 빠른 전하의 장이 관측점에서는 짧은 전자기파 펄스로 보였다. 이 펄스를 푸리에 분해하면(수학 도구 6) 진동수 약 $\gamma v/b$ 까지 퍼진 '가상 광자'의 흐름이 된다. 바이츠제커–윌리엄스 방법은 빠른 전하끼리의 충돌을 이 가상 광자와 표적의 반응으로 계산한다. 무거운 원자핵 두 개가 스쳐 지나가며 서로의 광자 구름이 충돌해 입자를 만드는 '초주변 충돌'이 실제로 관측된다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 장의 표현 | $F^{\mu\nu}$, 쌍대 텐서, 두 불변량 | 미분 형식 $dF = 0$, $d{\star}F = \mu_0{\star}J$, 게이지 장의 접속 |
| 운동 방정식 | 외부 장 속 점전하 | 복사 반작용, 자체 장과 질량 재규격화 |
| 보존 법칙 | 4-전류 보존 | 에너지–운동량 텐서, 뇌터 정리 |
| 응용 | 사이클로트론·교차장·선형 가속 | 빔 역학, 플라스마의 상대론적 파동 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 대형 강입자 충돌기의 초전도 자석

- **원리** 자기 강성 $B\rho = p/q$(⑩), 싱크로트론 복사가 작은 양성자.
- **어디에 쓰이나** 둘레 약 27 km 의 고리에 1200 개 남짓의 초전도 쌍극 자석이 약 1.9 K 에서 8 T 정도의 장을 만든다. 주입부터 최고 에너지까지 자기장을 운동량에 맞춰 올리는 것이 싱크로트론의 원리 그대로이다. 더 높은 에너지를 원하면 터널을 키우거나 더 센 자석(니오븀–주석 선재, 고온 초전도체)을 개발해야 한다.

### 사례 2. 방사광 가속기 — 버려지던 복사를 쓰다

- **원리** 원 궤도 전자의 싱크로트론 복사(⑫), 빠른 전하의 장이 앞쪽 $1/\gamma$ 각에 몰리는 성질(④와 같은 원리).
- **어디에 쓰이나** 수 GeV 전자를 저장 고리에 돌리며 휨 자석과 언듈레이터에서 나오는 강한 X선으로 단백질 구조, 배터리 소재, 반도체 결함을 본다. 우리나라 포항에도 방사광 가속기가 있으며, 선형 가속기 끝에 언듈레이터를 단 X선 자유 전자 레이저는 펨토초 X선 펄스를 낸다.

### 사례 3. 의료용 선형 가속기

- **원리** 전자는 몇 MeV 만에 $\beta \approx 1$ 이 되므로 같은 간격의 가속 공동으로 가속할 수 있다(⑫).
- **어디에 쓰이나** 병원의 방사선 치료기는 1 m 남짓의 도파관 속 마이크로파로 전자를 수 MeV~20 MeV 정도로 가속해 그대로 쓰거나, 금속 표적에 부딪혀 제동 X선을 만든다. 휨 자석으로 빔을 환자 쪽으로 돌리는 데에도 자기 강성 계산이 쓰인다.

### 사례 4. 홀 추력기와 마그네트론 — 교차장의 공학

- **원리** $\mathbf{E}\times\mathbf{B}$ 표류는 전하·질량과 무관하지만 회전 반지름은 질량에 비례한다(⑪, 전자기학 4).
- **어디에 쓰이나** 홀 추력기는 반지름 방향 자기장으로 전자만 표류 궤도에 가두고 무거운 이온은 전기장으로 뽑아내 인공위성을 민다. 전자레인지의 마그네트론도 교차장 속 전자의 표류 운동을 쓴다. 장치 설계에서 $E \ll cB$ 조건이 늘 만족되는지 확인하는 것이 출발점이다.

### 관련 진로

| 분야 | 하는 일 | 이 단원과의 연결 |
|---|---|---|
| 가속기 물리학자·공학자 | 가속기 격자·자석·가속 공동 설계 | 자기 강성, 싱크로트론 복사, 선형 가속 |
| 의학 물리학자 | 방사선 치료기 운용, 선량 계산 | 의료용 선형 가속기 |
| 플라스마·우주 추진 연구원 | 핵융합 장치, 전기 추진기 | 교차장 표류, 장의 변환 |
| 입자·핵물리학자 | 충돌 실험, 검출기의 자기 분광기 | 4-벡터, 운동량 측정 |
| 이론 물리학자 | 장 이론, 천체 자기권 | 공변 형식, 불변량 |
