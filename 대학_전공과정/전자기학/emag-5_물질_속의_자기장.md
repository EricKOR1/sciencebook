# 전자기학 5. 물질 속의 자기장 — 원자 속 작은 전류가 모여 자기화와 보조장 H를 만든다
<!-- prev: emag-4, uphy-9, pchem-8, ichem-8 -->
<!-- next: emag-6 -->

> [!NOTE]
> **이 단원의 범위**
> - 자기 쌍극자가 받는 토크·힘·퍼텐셜 에너지, 라모어 세차 운동
> - 반자성·상자성·강자성의 미시적 기원(고전적 그림): 궤도 전자의 반응, 랑주뱅 함수와 퀴리 법칙, 자발 자기화
> - 자기화 $\mathbf{M}$ 과 속박 전류 $\mathbf{J}_b = \nabla\times\mathbf{M}$, $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$
> - 보조장 $\mathbf{H}$ 와 물질 속의 앙페르 법칙, 자기장의 경계 조건과 장선의 굴절
> - 선형 매질(자기 감수율·투자율), 선형 매질이 받는 힘
> - 경계값 문제: 균일하게 자기화된 구, 균일한 장 속의 선형 자성체 구와 초전도체 구, 반자기화 인자
> - 강자성체의 이력 곡선과 자구, 자기 회로와 영구 자석(맛보기)

**학습 목표**

1. 자기 쌍극자가 받는 토크 $\mathbf{m}\times\mathbf{B}$, 힘 $\nabla(\mathbf{m}\cdot\mathbf{B})$, 에너지 $-\mathbf{m}\cdot\mathbf{B}$ 를 전류 고리에서 유도하고, 각운동량을 가진 쌍극자의 라모어 세차 진동수를 구할 수 있다.
2. 궤도 전자의 반응으로 반자성 감수율을, 랑주뱅 함수로 상자성의 퀴리 법칙을 유도하고, 강자성이 자기 쌍극자 사이의 고전적 상호작용으로는 설명되지 않음을 크기 어림으로 보일 수 있다.
3. 자기화된 물체의 벡터 퍼텐셜에서 속박 전류 $\mathbf{J}_b$, $\mathbf{K}_b$ 를 유도하고, 주어진 $\mathbf{M}$ 에 대해 속박 전류와 자기장을 계산할 수 있다.
4. 보조장 $\mathbf{H}$ 를 정의하여 $\nabla\times\mathbf{H} = \mathbf{J}_f$ 를 얻고, $\mathbf{H}$ 가 자유 전류만으로 정해지지 않는 경우를 $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 으로 판별하며, 경계 조건과 장선의 굴절을 다룰 수 있다.
5. 전자기학 3의 편극·속박 전하·$\mathbf{D}$ 와 이 단원의 자기화·속박 전류·$\mathbf{H}$ 를 대응시켜, 균일하게 자기화된 구와 균일한 장 속의 선형 자성체 구 문제를 풀 수 있다.
6. 이력 곡선에서 잔류 자기장·보자력·손실을 읽고, 자구의 형성과 움직임으로 이력 현상을 설명하며, 자기 회로 식으로 전자석과 영구 자석의 간극 자기장을 어림할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 자성체의 세 종류(고등학교), 전류 고리의 토크와 쌍극자(일반물리학), 궤도·스핀 자기 모멘트(물리화학), 편극과 $\mathbf{D}$(전자기학 3), 벡터 퍼텐셜(전자기학 4) |
| STEP 2. 기초 다지기 | 자기 쌍극자의 퍼텐셜과 장, 곱의 회전과 '회전의 부피 적분' 항등식, 균일하게 편극된 구의 결과 |
| STEP 3. 핵심 개념 | 쌍극자의 토크와 힘 → 자성의 미시적 기원 → 자기화와 속박 전류 → $\mathbf{H}$ 와 앙페르 법칙 → 경계 조건 → 선형 매질 → 자기화된 구 → 이력 곡선과 자구 → 자기 회로와 영구 자석 |
| STEP 4. 오개념 바로잡기 | "$\mathbf{H}$ 가 진짜 자기장이다", "$\nabla\cdot\mathbf{H}$ 는 언제나 0이다", "영구 자석 속의 $\mathbf{H}$ 는 $\mathbf{M}$ 과 같은 방향이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 보어–판레이우언 정리(고전 자성의 불가능성), 초전도체의 런던 방정식 |
| STEP 6. 생활·산업·진로 | MRI와 조영제, 변압기 철심, 영구 자석 모터, 자기 차폐 |

---

## 🗺️ 단원 들어가기

냉장고 문에 붙은 자석은 몇 년이 지나도 떨어지지 않는다. 그런데 그 자석 속에는 전선도, 전지도 없다. 일반물리학에서 자기장은 언제나 **전류**가 만들었다. 그렇다면 영구 자석의 자기장을 만드는 전류는 어디에 있는가?

답은 원자 속에 있다. 원자핵 둘레를 도는 전자와 전자 자신의 스핀은 하나하나가 아주 작은 전류 고리, 즉 **자기 쌍극자**이다. 보통의 물질에서는 이 쌍극자들이 제멋대로 향해 서로 지워지지만, 자기장을 걸면 조금 정렬하거나(상자성), 걸어 준 장에 거슬러 반응하거나(반자성), 철처럼 스스로 한 방향으로 줄지어 거대한 자기장을 만든다(강자성). 1 T가 넘는 자기장을 만드는 네오디뮴 자석 속에서는 $1\ \mathrm{cm^3}$ 마다 약 $10^{22}$ 개의 원자 쌍극자가 같은 방향을 보고 있다.

전자기학 3에서 우리는 똑같은 이야기를 전기장에 대해 했다. 원자 쌍극자가 모인 **편극** $\mathbf{P}$ 는 겉보기에 **속박 전하**처럼 행동했고, 자유 전하만 따로 다루려고 **전기 변위** $\mathbf{D}$ 를 도입했다. 이 단원은 그 이야기를 자기장에 대해 한 번 더 한다. 쌍극자 밀도는 **자기화** $\mathbf{M}$, 그것이 만드는 겉보기 전류는 **속박 전류**, 자유 전류만 따로 다루는 장은 **보조장** $\mathbf{H}$ 이다. 구조는 거의 같지만, 자기에는 홀극이 없고 쌍극자가 '전하 쌍'이 아니라 '전류 고리'라는 차이 때문에 몇 군데에서 부호와 모양이 달라진다. 그 차이를 정확히 짚는 것이 이 단원의 목표이다.

```mermaid
flowchart LR
    A["자기 쌍극자<br/>토크·힘·에너지"] --> B["미시적 기원<br/>반자성·상자성·강자성"]
    B --> C["자기화 M<br/>쌍극자 밀도"]
    C --> D["속박 전류<br/>J_b = ∇×M, K_b = M×n"]
    D --> E["보조장 H<br/>∇×H = J_f"]
    E --> F["경계 조건<br/>장선의 굴절"]
    E --> G["선형 매질<br/>M = χ_m H, B = μH"]
    G --> H["경계값 문제<br/>자기화된 구"]
    B --> I["강자성체<br/>이력 곡선·자구"]
    I --> J["자기 회로<br/>전자석·영구 자석"]
    H --> K["다음 단원<br/>전자기 유도와 맥스웰 방정식"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 고등학교 「전기와 자기」 '자성체의 종류' | 강자성·상자성·반자성의 구별(정성적), 자기 구역, 철의 퀴리 온도 약 770 ℃ | 세 자성의 **감수율 크기와 온도 의존**을 미시 모형으로 유도, 자기 구역(자구)이 생기는 까닭과 이력 곡선 |
| 일반물리학 「전류·회로와 자기장」 ⑨~⑪ | 전류 고리의 토크 $\vec{\tau} = \vec{\mu}\times\vec{B}$, $U = -\vec{\mu}\cdot\vec{B}$, 비오–사바르 법칙, 앙페르 법칙과 솔레노이드 | 불균일한 장에서의 힘 $\nabla(\mathbf{m}\cdot\mathbf{B})$, 물질 속의 앙페르 법칙 $\oint\mathbf{H}\cdot d\mathbf{l} = I_{f}$ |
| 물리화학 「진동·회전 운동과 수소 원자」 | 궤도 자기 모멘트 $\boldsymbol{\mu} = -(e/2m_\mathrm{e})\mathbf{L}$, 보어 마그네톤, 스핀의 $g_\mathrm{e} \approx 2$, 슈테른–게를라흐 실험 | 원자 모멘트가 **많이** 모였을 때의 거시적 반응(자기화) |
| 무기화학 「배위 화학 Ⅱ」 ⑨ | 스핀만의 자기 모멘트, 볼츠만 분포에서 퀴리 법칙 $\chi \propto 1/T$ | 같은 법칙을 고전적 랑주뱅 함수로 유도하고 포화까지 다룸 |
| 전자기학 3 「물질 속의 전기장」 | 편극 $\mathbf{P}$, 속박 전하 $\rho_b = -\nabla\cdot\mathbf{P}$, $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$, $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$, 균일한 장 속의 유전체 구, 랑주뱅–디바이 식 | 모든 것을 자기의 언어로 옮긴다. **대응 표**(④)로 같은 점과 다른 점을 정리 |
| 전자기학 4 「정자기학」 | $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$, 벡터 퍼텐셜, 자기장의 경계 조건, 쌍극자의 벡터 퍼텐셜 | 쌍극자 퍼텐셜을 부피에 대해 더해 속박 전류를 얻고, 경계 조건을 $\mathbf{H}$ 로 다시 씀 |

### 준비 운동 (사전 진단)

**Q1.** 넓이 $2.0\ \mathrm{cm^2}$ 인 고리에 $3.0\ \mathrm{A}$ 가 흐른다. 자기 쌍극자 모멘트의 크기는?

**Q2.** 전자기학 3에서 균일하게 편극된 유전체 막대(편극 $\mathbf{P}$ 가 막대 축 방향)의 속박 전하는 어디에, 어떤 밀도로 생기는가?

**Q3.** 반지름 $r$ 인 원 궤도를 속력 $v$ 로 도는 전자가 만드는 전류와 자기 모멘트의 크기를 쓰시오.

**Q4.** 단위 길이당 감은 수 $n$, 전류 $I$ 인 긴 솔레노이드 안의 자기장은? 앙페르 법칙에서 어떤 닫힌 경로를 쓰는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $m = IA = 3.0\times2.0\times10^{-4} = 6.0\times10^{-4}\ \mathrm{A\cdot m^2}$.

**Q2.** 부피 속에서는 $\rho_b = -\nabla\cdot\mathbf{P} = 0$ 이고, 양 끝면에만 $\sigma_b = \pm P$ 가 생긴다. 이 단원 ③에서는 균일하게 자기화된 막대의 속박 전류가 끝면이 아니라 **옆면**에 생긴다는 것을 보게 된다.

**Q3.** $I = ev/(2\pi r)$, $m = I\pi r^2 = \tfrac12 evr$. 각운동량 $L = m_\mathrm{e}vr$ 로 쓰면 $m = (e/2m_\mathrm{e})L$ 이고, 전자의 전하가 음수라 방향은 $\mathbf{L}$ 과 반대이다.

**Q4.** $B = \mu_0 nI$. 한 변은 솔레노이드 안, 다른 변은 바깥(자기장 ≈ 0)에 있는 직사각형 경로를 쓴다.

</details>

---

## STEP 2. 🧱 기초 다지기

> [!NOTE]
> 이 단원에서는 자기 쌍극자 모멘트를 일반물리학의 $\vec{\mu}$ 대신 $\mathbf{m}$ 으로 쓴다. $\mu$ 는 투자율에 남겨 두기 위해서이다. 원통 좌표의 지름 거리는 $s$, 부피 요소는 $d\tau$ 로 쓴다(전하 밀도 $\rho$ 와 섞이지 않게).

### 디딤돌 1. 자기 쌍극자의 벡터 퍼텐셜과 자기장

전자기학 4의 다중극 전개에서, 크기가 작은 전류 분포를 멀리서 보면 홀극 항은 사라지고($\nabla\cdot\mathbf{B} = 0$) 맨 앞 항이 쌍극자 항이었다. 원점에 놓인 쌍극자 $\mathbf{m}$ 에 대해

$$
\mathbf{A}_\text{dip}(\mathbf{r}) = \frac{\mu_0}{4\pi}\frac{\mathbf{m}\times\hat{\mathbf{r}}}{r^2}
$$

$$
\mathbf{B}_\text{dip}(\mathbf{r}) = \frac{\mu_0}{4\pi r^3}\Big[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{m}\Big]
$$

이다. 쌍극자가 $\mathbf{r}'$ 에 있으면 $\hat{\mathbf{r}}/r^2$ 를 $(\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3$ 로 바꾸면 된다. 이 식이 ③에서 자기화된 물체의 퍼텐셜을 쌓아 올리는 벽돌이다. 자기장의 꼴은 전기 쌍극자 $\mathbf{E}_\text{dip} = \frac{1}{4\pi\varepsilon_0 r^3}[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{p}]$ 와 **바깥에서는** 똑같다. 다른 점은 쌍극자 **안쪽**이다. 전기 쌍극자는 두 전하 사이에서 장이 + 에서 − 로, 곧 $\mathbf{p}$ 와 반대로 향하지만, 전류 고리는 안에서 장이 $\mathbf{m}$ 과 같은 방향이다. 이 차이가 ⑦에서 자기화된 구 안의 $\mathbf{B}$ 가 $+\tfrac23\mu_0\mathbf{M}$ 이 되는(편극된 구의 $-\mathbf{P}/3\varepsilon_0$ 와 부호가 다른) 까닭이다.

**예제 1 — 쌍극자의 극 쪽과 적도 쪽** 지구의 자기 쌍극자 모멘트를 $8.0\times10^{22}\ \mathrm{A\cdot m^2}$, 반지름을 $6.37\times10^6\ \mathrm{m}$ 라 하고 쌍극자 장으로 어림할 때 자극과 자기 적도의 지표 자기장 크기를 구하시오.

**풀이** 극($\hat{\mathbf{r}}\parallel\mathbf{m}$)에서는 $[3\mathbf{m} - \mathbf{m}] = 2\mathbf{m}$, 적도($\hat{\mathbf{r}}\perp\mathbf{m}$)에서는 $-\mathbf{m}$ 이므로

$$
\begin{aligned}
B_\text{극} &= \frac{\mu_0}{4\pi}\frac{2m}{R^3} = 10^{-7}\times\frac{2\times8.0\times10^{22}}{(6.37\times10^6)^3} \\
&= 6.2\times10^{-5}\ \mathrm{T}
\end{aligned}
$$

이고 적도는 그 절반인 $3.1\times10^{-5}\ \mathrm{T}$ 이다. 실제 지표 자기장(약 $25\sim65\ \mu\mathrm{T}$)의 범위와 맞는다. 극에서 두 배인 것은 쌍극자 장의 각도 의존 $\sqrt{1 + 3\cos^2\theta}$ 때문이다.

### 디딤돌 2. 곱의 회전과 '회전의 부피 적분'

수학 도구 3 '회전'과 '발산 정리'에서 익힌 두 식을 쓴다. 스칼라 함수 $f$ 와 벡터장 $\mathbf{v}$ 에 대해

$$
\nabla\times(f\mathbf{v}) = f(\nabla\times\mathbf{v}) - \mathbf{v}\times(\nabla f)
$$

이고, 발산 정리를 $\mathbf{v}\times\mathbf{c}$ ($\mathbf{c}$ 는 임의의 상수 벡터)에 적용하면 다음을 얻는다.

$$
\int_\mathcal{V}(\nabla\times\mathbf{v})\,d\tau = -\oint_\mathcal{S}\mathbf{v}\times d\mathbf{a}
$$

**확인** $\nabla\cdot(\mathbf{v}\times\mathbf{c}) = \mathbf{c}\cdot(\nabla\times\mathbf{v})$ 이므로 $\mathbf{c}\cdot\int(\nabla\times\mathbf{v})\,d\tau = \oint(\mathbf{v}\times\mathbf{c})\cdot d\mathbf{a} = -\mathbf{c}\cdot\oint\mathbf{v}\times d\mathbf{a}$ 이다. $\mathbf{c}$ 가 임의이므로 위 식이 성립한다.

이 두 식은 전자기학 3에서 $\mathbf{P}\cdot\nabla'(1/\lvert\mathbf{r}-\mathbf{r}'\rvert)$ 를 '발산 + 표면 항'으로 나누어 속박 전하를 얻은 계산의 **회전판**이다. 그때 발산이 $\rho_b$ 를, 표면 항이 $\sigma_b$ 를 주었듯이, 이번에는 회전이 $\mathbf{J}_b$ 를, 표면 항이 $\mathbf{K}_b$ 를 준다.

### 디딤돌 3. 균일하게 편극된 구 — 전자기학 3의 결과 빌려 오기

전자기학 3에서 반지름 $R$, 균일한 편극 $\mathbf{P}$ 인 구는 표면에 $\sigma_b = P\cos\theta$ 를 가지며, 그 전위는

$$
V(r,\theta) = \begin{cases} \dfrac{P}{3\varepsilon_0}\,r\cos\theta & (r \le R) \\[2mm] \dfrac{P}{3\varepsilon_0}\dfrac{R^3}{r^2}\cos\theta & (r \ge R) \end{cases}
$$

이었다. 안에서는 균일한 장 $\mathbf{E} = -\mathbf{P}/3\varepsilon_0$, 밖에서는 $\mathbf{p} = \tfrac43\pi R^3\mathbf{P}$ 인 쌍극자의 장이다. ⑦에서는 $\varepsilon_0 \to 1$, $\mathbf{P}\to\mathbf{M}$, $\mathbf{E}\to\mathbf{H}$ 로 바꾼 같은 수학 문제가 그대로 나타난다. 원리는 "같은 방정식, 같은 경계 조건이면 같은 해"라는 유일성 정리(전자기학 2)이다.

---

## STEP 3. 📘 핵심 개념

### ① 자기 쌍극자가 받는 토크와 힘

물질의 자성을 이해하려면 먼저 원자 하나, 즉 작은 전류 고리 하나가 자기장 속에서 어떻게 움직이는지 알아야 한다. 자기장은 쌍극자를 **돌리고**(토크), 장이 불균일하면 **끌거나 민다**(힘).

#### 토크 — 균일한 장 속의 직사각형 고리

변의 길이가 $a$, $b$ 인 직사각형 고리에 전류 $I$ 가 흐르고, 균일한 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$ 속에서 고리면의 법선이 $z$ 축과 각 $\theta$ 를 이룬다고 하자. 길이 $a$ 인 두 변(회전축과 나란한 변)이 받는 힘 $I\mathbf{a}\times\mathbf{B}$ 는 크기 $IaB$ 로 같고 방향이 반대이다. 두 힘은 지레팔 $\tfrac{b}{2}\sin\theta$ 로 같은 방향의 토크를 주므로

$$
\begin{aligned}
N &= 2\cdot IaB\cdot\frac{b}{2}\sin\theta = (Iab)B\sin\theta \\
&\Rightarrow\quad \mathbf{N} = \mathbf{m}\times\mathbf{B}
\end{aligned}
$$

이다(토크는 「물질 속의 전기장」처럼 $\mathbf{N}$ 으로 쓴다. 일반물리학의 $\vec{\tau}$ 와 같은 양이고, $\tau$ 는 부피 요소 $d\tau$ 에 쓴다). 길이 $b$ 인 두 변의 힘은 같은 작용선 위에서 서로 지워진다. 알짜 힘은 $I\oint d\mathbf{l}\times\mathbf{B} = I\left(\oint d\mathbf{l}\right)\times\mathbf{B} = 0$ 이다. 모양이 아무리 복잡한 고리도 작은 직사각형 고리들의 합(이웃한 변의 전류는 지워진다)으로 쪼갤 수 있으므로, 균일한 장에서는 **모든** 전류 고리에 대해 $\mathbf{N} = \mathbf{m}\times\mathbf{B}$, $\mathbf{F} = 0$ 이다.

<!-- 그림 요청: 균일한 자기장 B(+z, 파란 평행 화살표 5개) 속의 직사각형 전류 고리를 비스듬히 본 3차원 그림. 고리 법선(m 방향, 빨간 화살표)이 z축과 각 θ = 35°. 회전축(x축)과 나란한 길이 a인 두 변에 크기가 같고 방향이 반대인 힘 F = IaB (녹색 화살표, 하나는 +y, 다른 하나는 −y), 지레팔 (b/2)sinθ 표시. 길이 b인 두 변의 힘은 같은 선 위에서 반대 방향(회색 화살표). m은 z축에서 +y 쪽으로 기울어진 것으로 그리고, 알짜 토크 N = m × B 는 +x 방향(m을 B 쪽으로 돌리는 방향)으로 보라색 굽은 화살표로. -->

토크가 쌍극자를 $\mathbf{B}$ 쪽으로 돌리므로, 쌍극자를 $\theta$ 만큼 돌려 놓는 데 필요한 일을 퍼텐셜 에너지로 쓸 수 있다.

$$
\begin{aligned}
U(\theta) &= \int_{\pi/2}^{\theta} mB\sin\theta'\,d\theta' \\
&= -mB\cos\theta = -\mathbf{m}\cdot\mathbf{B}
\end{aligned}
$$

$\mathbf{m}\parallel\mathbf{B}$ 일 때 에너지가 가장 낮다. 상자성(②)과 강자성의 정렬은 모두 이 에너지 차이와 열운동의 경쟁이다. (전류를 일정하게 유지하는 전원이 하는 일까지 따지면 미묘한 점이 생기는데, 이것은 「전자기 유도와 맥스웰 방정식」에서 자기 에너지를 다룰 때 정리한다.)

#### 힘 — 불균일한 장 속의 작은 고리

작은 고리(크기가 장이 변하는 거리보다 훨씬 작다)의 중심을 원점에 두고, 고리 위에서 장을 1차까지 전개하자: $B_m(\mathbf{r}) \approx B_m(0) + r_j\,\partial_jB_m$ (같은 첨자는 1~3에 대해 더한다). 상수 항은 위와 같이 알짜 힘을 주지 않으므로

$$
F_l = I\oint\varepsilon_{lim}\,dl_i\,B_m = I\,\varepsilon_{lim}\,(\partial_jB_m)\oint r_j\,dl_i
$$

이다. 고리의 벡터 넓이를 $\mathbf{a}$ 라 하면 $\oint r_j\,dl_i = \varepsilon_{jik}a_k$ 이다(고리가 $xy$ 평면에 있으면 $\oint x\,dy = a_z$, $\oint y\,dx = -a_z$ 인 것을 확인해 보라). 레비–치비타 기호의 축약 $\varepsilon_{lim}\varepsilon_{jik} = \delta_{lj}\delta_{mk} - \delta_{lk}\delta_{mj}$ 를 쓰면

$$
\begin{aligned}
F_l &= I\big(a_m\,\partial_lB_m - a_l\,\partial_mB_m\big) \\
&= \partial_l(\mathbf{m}\cdot\mathbf{B}) - m_l(\nabla\cdot\mathbf{B})
\end{aligned}
$$

이고, $\nabla\cdot\mathbf{B} = 0$ 이므로 둘째 항은 **언제나** 사라진다($\mathbf{m}$ 은 상수로 놓고 미분한다).

$$
\boxed{\mathbf{F} = \nabla(\mathbf{m}\cdot\mathbf{B})}
$$

이것은 $\mathbf{F} = -\nabla U$ 와 같은 말이다. 벡터 항등식 $\nabla(\mathbf{m}\cdot\mathbf{B}) = (\mathbf{m}\cdot\nabla)\mathbf{B} + \mathbf{m}\times(\nabla\times\mathbf{B})$ 에서 보듯, 쌍극자가 놓인 곳에 전류가 없으면($\nabla\times\mathbf{B} = 0$) $(\mathbf{m}\cdot\nabla)\mathbf{B}$ 로 써도 같다. 전기 쌍극자의 힘 $(\mathbf{p}\cdot\nabla)\mathbf{E}$ 와 같은 꼴이다.

> [!IMPORTANT]
> **정렬된 쌍극자는 센 장 쪽으로 끌린다.** $\mathbf{m}\parallel\mathbf{B}$ 이면 $\mathbf{m}\cdot\mathbf{B} = mB$ 이므로 힘은 $B$ 가 커지는 쪽을 향한다. 상자성체·강자성체가 자석에 끌리는 것은 장 방향으로 정렬한 쌍극자가 이 힘을 받기 때문이고, 반자성체가 밀려나는 것은 유도된 쌍극자가 장과 **반대** 방향이기 때문이다(②, ⑥).

<!-- 그림 요청: 막대자석의 N극 위쪽에서 위로 퍼져 나가는 불균일한 자기장선 7개(아래쪽이 촘촘, 위쪽이 성김). 장선 위에 작은 원형 전류 고리(지름은 장선 간격의 절반쯤)를 수평으로 놓고 m을 위쪽(B와 나란함) 빨간 화살표로. 고리 둘레 네 점에서 국소 B 방향(바깥쪽으로 기울어진 화살표)과 각 점의 dF = I dl × B 화살표(모두 비스듬히 아래·바깥쪽: 수평 성분은 고리 중심에서 바깥으로, 연직 성분은 아래로)를 그려, 수평 성분은 지워지고 아래쪽(센 장 쪽) 알짜 힘 F만 남는 것을 굵은 녹색 화살표로 표시. -->

> [!NOTE]
> **자기력은 일을 하지 않는다는데, 자석은 어떻게 쇠를 들어 올리나?** 전자기학 4에서 보았듯이 로런츠 힘의 자기 부분 $q\mathbf{v}\times\mathbf{B}$ 는 일을 하지 않는다. 고리가 장이 센 쪽으로 끌려 움직이면 고리 속 전하의 속도에 고리의 운동 방향 성분이 더해지고, 그 결과 자기력이 고리를 따라 흐르는 전하를 거슬러 미는 성분(유도 기전력)이 생긴다. 고리 전체를 끄는 힘이 하는 일은 정확히 이 '전류를 거스르는' 일과 같아서, 결국 에너지는 전류를 유지하는 쪽(전원, 또는 원자 쌍극자라면 그 내부 에너지)에서 나온다. 자기력은 에너지를 한 형태에서 다른 형태로 옮기는 중개자일 뿐이다. 이 회계는 「전자기 유도와 맥스웰 방정식」에서 유도 기전력으로 완성된다.

#### 라모어 세차 운동 — 각운동량을 가진 쌍극자

원자의 자기 모멘트는 각운동량과 비례한다: $\mathbf{m} = \gamma\mathbf{L}$ ($\gamma$: **자기 회전 비율**(gyromagnetic ratio)). 궤도 전자는 $\gamma = -e/2m_\mathrm{e}$ 였다(물리화학 「진동·회전 운동과 수소 원자」). 토크는 각운동량을 바꾸므로

$$
\begin{aligned}
\frac{d\mathbf{L}}{dt} &= \mathbf{m}\times\mathbf{B} = \gamma\,\mathbf{L}\times\mathbf{B} \\
&= -\gamma\,\mathbf{B}\times\mathbf{L}
\end{aligned}
$$

이다. 이것은 $d\mathbf{L}/dt = \boldsymbol{\omega}\times\mathbf{L}$ 꼴이므로 $\mathbf{L}$ 은 크기와 $\mathbf{B}$ 와의 각을 그대로 둔 채 $\mathbf{B}$ 축 둘레를 각속도 $\boldsymbol{\omega} = -\gamma\mathbf{B}$ 로 돈다. 이것이 **라모어 세차 운동**(Larmor precession)이다. 팽이가 중력 토크를 받아 쓰러지지 않고 도는 것과 같다. 토크는 $\mathbf{m}$ 을 $\mathbf{B}$ 쪽으로 '쓰러뜨리지' 못하고 돌게만 하므로, 실제 정렬은 원자끼리의 충돌·격자 진동이 에너지를 빼앗아 갈 때 일어난다(②의 상자성).

#### 예제 2 — 코일 축 위의 작은 자석이 받는 힘

반지름 $R = 5.0\ \mathrm{cm}$, 감은 수 $N = 100$ 인 원형 코일에 $I = 10\ \mathrm{A}$ 가 흐른다. 자기 모멘트 $m = 0.50\ \mathrm{A\cdot m^2}$ 인 작은 자석을 코일 축 위 $z = R/2$ 인 곳에 코일의 자기장과 같은 방향으로 놓았다. 자석이 받는 힘을 구하시오.

**풀이** 축 위의 자기장은 $B_z(z) = \dfrac{\mu_0NIR^2}{2(R^2+z^2)^{3/2}}$ (일반물리학 「전류·회로와 자기장」 ⑩). 축 위에서는 $\mathbf{m}\cdot\mathbf{B} = mB_z$ 이므로

$$
F_z = m\frac{dB_z}{dz} = -\frac{3\mu_0NIR^2\,m\,z}{2(R^2+z^2)^{5/2}}
$$

$z = R/2 = 0.025\ \mathrm{m}$ 를 넣으면 $dB_z/dz = -0.216\ \mathrm{T/m}$, $F_z = 0.50\times(-0.216) = -0.11\ \mathrm{N}$ 이다.

**점검** 음의 부호는 코일 중심(장이 센 쪽)으로 끌린다는 뜻이다. 장의 기울기 $\lvert dB_z/dz\rvert$ 는 $z = R/2$ 에서 가장 크므로 이 위치에서 힘이 최대이다. 자석을 뒤집으면($\mathbf{m}$ 반대) 같은 크기로 밀려난다. 차원: $\mathrm{A\cdot m^2}\times\mathrm{T/m} = \mathrm{A\cdot m\cdot T} = \mathrm{N}$.

#### 예제 3 — 라모어 진동수: 전자 궤도와 양성자 스핀

(1) $1.0\ \mathrm{T}$ 에서 궤도 전자의 라모어 각진동수와 진동수를 구하시오. (2) 양성자의 자기 회전 비율은 $\gamma_p = 2.675\times10^8\ \mathrm{rad/(s\cdot T)}$ 이다. MRI 장치의 $1.5\ \mathrm{T}$ 에서 양성자 스핀의 세차 진동수는?

**풀이** (1) $\omega_\mathrm{L} = \dfrac{eB}{2m_\mathrm{e}} = \dfrac{1.602\times10^{-19}\times1.0}{2\times9.109\times10^{-31}} = 8.79\times10^{10}\ \mathrm{rad/s}$, $f = \omega_\mathrm{L}/2\pi = 14\ \mathrm{GHz}$.
(2) $f = \gamma_pB/2\pi = 2.675\times10^8\times1.5/2\pi = 63.9\ \mathrm{MHz}$.

**의미** 원자 속 전자의 궤도 진동수(약 $10^{15}\sim10^{16}\ \mathrm{Hz}$)에 비하면 라모어 진동수는 매우 작다. 그래서 ②에서 자기장을 '작은 섭동'으로 다룰 수 있다. 양성자의 세차 진동수는 라디오파 영역이며, MRI는 바로 이 진동수의 전자기파로 양성자 스핀을 흔든다(STEP 6).

#### ✔ 바로 확인

1. (O/X) 균일한 자기장 속의 전류 고리는 알짜 힘을 받지 않지만 토크는 받을 수 있다.
2. 자기 모멘트 $0.20\ \mathrm{A\cdot m^2}$ 인 쌍극자가 $0.50\ \mathrm{T}$ 의 균일한 장과 $90^\circ$ 를 이룰 때 토크의 크기는?
3. 빈칸: 불균일한 장에서 쌍극자가 받는 힘은 $\mathbf{F} = (\qquad)$ 이고, 장과 나란한 쌍극자는 장이 (센 / 약한) 쪽으로 끌린다.
4. 자기 회전 비율 $\gamma$ 인 쌍극자의 라모어 각진동수는 자기장 $B$ 와 어떤 관계인가?

<details>
<summary>정답</summary>

1. O — $\oint d\mathbf{l} = 0$ 이므로 $\mathbf{F} = 0$, 토크는 $\mathbf{m}\times\mathbf{B}$.
2. $0.10\ \mathrm{N\cdot m}$ — $mB\sin90^\circ$.
3. $\nabla(\mathbf{m}\cdot\mathbf{B})$, 센
4. $\omega = \lvert\gamma\rvert B$ — 각운동량의 크기나 기울기와 무관하다.

</details>

### ② 자성의 미시적 기원 — 반자성·상자성·강자성

물질에 자기장을 걸면 원자 쌍극자가 두 가지 방식으로 반응한다. 첫째, 이미 있던 쌍극자가 장 방향으로 **돌아선다**(상자성, 강자성). 둘째, 장이 전자의 궤도 운동을 **바꾸어** 장과 반대 방향의 쌍극자를 새로 만든다(반자성). 이 소절은 두 반응의 크기를 고전적 그림으로 어림한다. (원자 모멘트의 양자역학적 구조 — 훈트 규칙, 랑데 $g$ 인자 — 와 강자성의 원인인 교환 상호작용은 「고체의 자성」에서 다룬다.)

#### 원자의 자기 모멘트 — 크기의 단위

궤도 각운동량은 $\hbar$ 단위로 양자화되므로 궤도 자기 모멘트의 자연스러운 단위는 **보어 마그네톤**이다.

$$
\mu_\mathrm{B} = \frac{e\hbar}{2m_\mathrm{e}} = 9.274\times10^{-24}\ \mathrm{A\cdot m^2}\ (= \mathrm{J/T})
$$

스핀 모멘트도 크기가 약 $1\,\mu_\mathrm{B}$ 이다($g_\mathrm{e} \approx 2$, $s = \tfrac12$). 껍질이 꽉 찬 원자·이온(He, Ne, $\mathrm{Na^+}$, $\mathrm{Cl^-}$)과 대부분의 분자(전자가 모두 짝지어짐)는 궤도·스핀 모멘트가 서로 지워져 영구 모멘트가 0이다. 홀전자를 가진 원자·이온(전이 금속 이온, 희토류 이온)과 일부 분자($\mathrm{O_2}$, $\mathrm{NO}$)는 수 $\mu_\mathrm{B}$ 의 영구 모멘트를 가진다.

#### 반자성 — 모든 물질에 있는 '거스르는' 반응

반지름 $r$ 인 원 궤도를 속력 $v$ 로 도는 전자를 생각하자. 핵의 쿨롱 인력이 구심력이다: $\dfrac{e^2}{4\pi\varepsilon_0r^2} = \dfrac{m_\mathrm{e}v^2}{r}$. 궤도면에 수직으로 자기장 $\mathbf{B}$ 를 걸면 로런츠 힘 $-e\mathbf{v}\times\mathbf{B}$ 가 지름 방향으로 더해진다. 궤도 반지름이 그대로라고 하면(아래 TIP) 속력이 $\bar{v} = v + \Delta v$ 로 바뀌어야 하며, 로런츠 힘이 안쪽을 향하는 경우

$$
\begin{aligned}
&\frac{e^2}{4\pi\varepsilon_0r^2} + e\bar{v}B = \frac{m_\mathrm{e}\bar{v}^2}{r} \\
&\Rightarrow\quad e\bar{v}B = \frac{m_\mathrm{e}}{r}(\bar{v}^2 - v^2) \approx \frac{2m_\mathrm{e}v\,\Delta v}{r}
\end{aligned}
$$

이므로 $\Delta v = \dfrac{erB}{2m_\mathrm{e}}$ 이다. 이때 전자가 도는 방향을 따져 보면 궤도 모멘트는 $\mathbf{B}$ 와 반대 방향이고 속력이 늘어 그 크기가 커진다. 로런츠 힘이 바깥을 향하는 반대 방향 궤도에서는 속력이 줄고, $\mathbf{B}$ 와 나란하던 모멘트가 작아진다. **두 경우 모두 모멘트의 변화는 $\mathbf{B}$ 와 반대**이다.

$$
\Delta\mathbf{m} = -\frac{e\,\Delta v\,r}{2}\hat{\mathbf{B}} = -\frac{e^2r^2}{4m_\mathrm{e}}\mathbf{B}
$$

$\Delta v/r = eB/2m_\mathrm{e}$ 는 바로 ①의 라모어 각진동수이다. 반자성은 "자기장을 걸면 모든 전자 궤도에 라모어 회전이 덧붙고, 그 회전이 만드는 전류가 렌츠 법칙처럼 걸어 준 장을 거스른다"고 요약할 수 있다.

> [!TIP]
> 💡 **속력은 실제로 무엇이 바꾸나?** 자기력은 일을 하지 않으므로 속력을 바꿀 수 없다. 실제로 속력을 바꾸는 것은 자기장을 켜는 동안 생기는 **유도 전기장**이다(「전자기 유도와 맥스웰 방정식」). 그 계산을 해도 같은 $\Delta v = erB/2m_\mathrm{e}$ 가 나오며, 반지름이 그대로라는 가정과도 맞는다. 위의 구심력 계산은 결과를 빠르게 얻는 지름길이다.

<!-- 그림 요청: 두 칸 그림. 왼쪽 칸: 위에서 본 원 궤도(반지름 r, 핵은 가운데 점), 자기장 B는 지면 밖으로(⊙ 기호 여러 개). 전자가 시계 반대 방향으로 돌 때 로런츠 힘 −ev×B가 중심을 향함(녹색 화살표), "v 증가", 궤도 모멘트 m은 지면 안쪽(⊗), Δm도 지면 안쪽 = B와 반대. 오른쪽 칸: 같은 B에서 전자가 시계 방향으로 돌 때 로런츠 힘이 바깥을 향함, "v 감소", m은 지면 밖(⊙)인데 크기가 줄어 Δm은 지면 안쪽 = B와 반대. 두 칸 아래에 "어느 쪽이든 Δm은 B와 반대"라고 적는다. -->

**거시적 감수율** 원자 속 전자의 궤도면은 제멋대로 향하므로, $r^2$ 대신 장에 수직인 평면으로 투영한 $\langle x^2 + y^2\rangle = \tfrac23\langle r^2\rangle$ 를 쓴다(구 대칭인 전자 구름). 단위 부피에 전자가 $n_e$ 개 있으면 자기화(쌍극자 밀도, ③에서 정의)는 $M = -n_e e^2\langle r^2\rangle B/6m_\mathrm{e}$ 이고, $|\chi| \ll 1$ 이면 $B \approx \mu_0H$ 로 놓아 $M = \chi_mH$ (⑥)의 감수율이

$$
\chi_\text{반자성} = -\frac{\mu_0 n_e e^2\langle r^2\rangle}{6m_\mathrm{e}}
$$

이다(**랑주뱅 반자성**). 온도와 무관하며 언제나 음수이다.

#### 예제 4 — 반자성 감수율의 크기 어림

고체에서 전자 수 밀도 $n_e = 3\times10^{29}\ \mathrm{m^{-3}}$ (원자 밀도 $3\times10^{28}$, 원자당 전자 10개쯤), 전자 궤도의 평균 제곱 반지름 $\langle r^2\rangle = (0.5\ \text{Å})^2$ 로 놓고 반자성 감수율을 어림하시오.

**풀이**

$$
\begin{aligned}
\chi &= -\frac{(4\pi\times10^{-7})(3\times10^{29})}{6\times9.109\times10^{-31}} \\
&\quad\times(1.602\times10^{-19})^2(0.5\times10^{-10})^2 \\
&\approx -4\times10^{-6}
\end{aligned}
$$

**점검** 물($-9.0\times10^{-6}$), 구리($-9.7\times10^{-6}$)의 측정값과 크기가 같다. $1\ \mathrm{T}$ 에서 전자 하나의 $\Delta m = e^2\langle r^2\rangle B/4m_\mathrm{e} \approx 1.8\times10^{-29}\ \mathrm{A\cdot m^2}$ 로 보어 마그네톤의 약 $2\times10^{-6}$ 배밖에 안 된다. 반자성이 약한 것은 라모어 진동수가 궤도 진동수보다 훨씬 작기 때문이다.

#### 상자성 — 정렬과 열운동의 경쟁

영구 모멘트 $m$ 을 가진 원자가 단위 부피에 $n$ 개 있고 서로 상호작용하지 않는다고 하자. 장과 각 $\theta$ 를 이루는 원자의 에너지는 $U = -mB\cos\theta$ 이고, 온도 $T$ 에서 그 방향에 있을 확률은 볼츠만 인자 $e^{-U/k_\mathrm{B}T}$ 에 비례한다. 전자기학 3에서 극성 분자의 정렬을 다룰 때와 같은 계산이다. $x = mB/k_\mathrm{B}T$ 로 두면

$$
\begin{aligned}
\langle\cos\theta\rangle &= \frac{\int_0^\pi\cos\theta\,e^{x\cos\theta}\sin\theta\,d\theta}{\int_0^\pi e^{x\cos\theta}\sin\theta\,d\theta} \\
&= \frac{d}{dx}\ln\!\left(\frac{2\sinh x}{x}\right)
\end{aligned}
$$

$$
\langle\cos\theta\rangle = \coth x - \frac{1}{x} \equiv \mathcal{L}(x)
$$

이다(**랑주뱅 함수**. 전자기학 3의 $L(x)$ 와 같은 함수인데, 이 단원에서는 각운동량 $L$ 과 구별하려고 $\mathcal{L}$ 로 쓴다). 자기화는 $M = nm\,\mathcal{L}(x)$ 이다.

- $x \ll 1$ (약한 장, 높은 온도): $\mathcal{L}(x) \approx x/3$ 이므로 $M = \dfrac{nm^2}{3k_\mathrm{B}T}B$. $B \approx \mu_0H$ 로 놓으면 **퀴리 법칙**

$$
\chi_\text{상자성} = \frac{\mu_0nm^2}{3k_\mathrm{B}T} = \frac{C}{T}
$$

- $x \gg 1$ (센 장, 낮은 온도): $\mathcal{L}\to1$, 모든 쌍극자가 정렬하여 **포화 자기화** $M_s = nm$ 에 다가간다.

무기화학 「배위 화학 Ⅱ」에서는 같은 법칙을 양자화된 스핀 준위의 볼츠만 분포로 유도하여 $m^2$ 자리에 $g^2\mu_\mathrm{B}^2S(S+1)$ 이 들어간 식을 얻었다. 고전적 계산은 모멘트의 방향이 연속적이라고 본 극한이며, $x \ll 1$ 에서는 $m^2 \to g^2\mu_\mathrm{B}^2S(S+1)$ 로 바꾸기만 하면 두 결과가 일치한다. 실온에서 $\mu_\mathrm{B}$ 하나가 $1\ \mathrm{T}$ 속에서 갖는 $x$ 는 $\mu_\mathrm{B}B/k_\mathrm{B}T = 2.2\times10^{-3}$ 에 불과하므로, 보통의 실험실 조건은 언제나 퀴리 법칙 영역이다.

<!-- 그림 요청: 랑주뱅 함수 그래프. 가로축 x = mB/k_BT, 범위 0~10. 세로축 M/M_s = L(x) = coth x − 1/x, 범위 0~1. 실선 L(x); 원점에서 출발하는 점선 직선 x/3 (x = 3에서 1에 닿고 거기서 끊음); 수평 점선 L = 1 (포화). 읽을 점: x = 1에서 L = 0.313, x = 3에서 L = 0.672, x = 10에서 L = 0.900. 왼쪽 아래에 "퀴리 법칙 영역(x ≪ 1)", 오른쪽 위에 "포화 영역" 이름표. -->

#### 예제 5 — 산소 기체의 상자성

$\mathrm{O_2}$ 분자는 홀전자 2개($S = 1$)를 가져 유효 모멘트가 $m = 2.83\,\mu_\mathrm{B}$ 이다. $300\ \mathrm{K}$, $1\ \mathrm{atm}$ 의 산소 기체의 자기 감수율을 퀴리 법칙으로 구하고, $1\ \mathrm{T}$ 에서 $x$ 값으로 근사가 성립하는지 확인하시오.

**풀이** 수 밀도 $n = p/k_\mathrm{B}T = 101325/(1.381\times10^{-23}\times300) = 2.45\times10^{25}\ \mathrm{m^{-3}}$. $m = 2.83\times9.274\times10^{-24} = 2.62\times10^{-23}\ \mathrm{A\cdot m^2}$ 이므로

$$
\begin{aligned}
\chi &= \frac{\mu_0nm^2}{3k_\mathrm{B}T} \\
&= \frac{(1.257\times10^{-6})(2.45\times10^{25})(2.62\times10^{-23})^2}{3\times1.381\times10^{-23}\times300} \\
&= 1.7\times10^{-6}
\end{aligned}
$$

$x = mB/k_\mathrm{B}T = 2.62\times10^{-23}/(1.381\times10^{-23}\times300) = 6.3\times10^{-3} \ll 1$ 이므로 퀴리 법칙이 잘 맞는다.

**점검** 측정값(약 $1.9\times10^{-6}$, 상온)과 잘 맞는다. 같은 조건에서 반자성 기여는 기체라 $10^{-9}$ 크기이므로 무시할 수 있다. 반면 액체 산소는 밀도가 약 900배 크고 온도가 낮아 감수율이 $10^{-3}$ 크기가 되어, 자석의 극 사이에 매달린다(문제 10).

#### 강자성 — 저절로 줄을 서는 쌍극자

철·코발트·니켈과 일부 합금·산화물은 외부 장이 없어도 원자 모멘트가 넓은 영역에서 한 방향으로 정렬해 있다(**자발 자기화**). 이 정렬은 **퀴리 온도** $T_\mathrm{C}$ 위에서 사라지며, 그 위에서는 상자성체처럼 행동한다.

| 물질 | $T_\mathrm{C}$ (K, 약) | 상온 포화 자기화 $M_s$ (A/m, 약) | 원자당 모멘트 ($\mu_\mathrm{B}$, 약) |
|---|---|---|---|
| 철 (Fe) | 1043 | $1.7\times10^6$ | 2.2 |
| 코발트 (Co) | 1388 | $1.4\times10^6$ | 1.7 |
| 니켈 (Ni) | 627 | $0.49\times10^6$ | 0.6 |
| 가돌리늄 (Gd) | 293 | (상온 근처에서 사라짐) | 약 7 (저온) |

무엇이 이렇게 강한 정렬을 만드는가? 가장 먼저 떠오르는 후보는 이웃한 원자 쌍극자 사이의 자기적 상호작용이다. 예제 6이 이 후보를 기각한다.

#### 예제 6 — 쌍극자 상호작용으로 강자성을 설명할 수 있는가?

(1) 철의 원자 수 밀도 $8.5\times10^{28}\ \mathrm{m^{-3}}$, 원자당 $2.2\,\mu_\mathrm{B}$ 로 포화 자기화를 구하시오. (2) 이웃 원자 사이의 거리 $a = 2.48\ \text{Å}$ 에서 두 쌍극자의 상호작용 에너지 $U \sim \mu_0m^2/4\pi a^3$ 을 구해 $k_\mathrm{B}T_\mathrm{C}$ 와 비교하시오.

**풀이** (1) $M_s = 8.5\times10^{28}\times2.2\times9.274\times10^{-24} = 1.7\times10^6\ \mathrm{A/m}$ (표의 값과 일치).
(2) $m = 2.04\times10^{-23}\ \mathrm{A\cdot m^2}$ 이므로 $U \sim 10^{-7}\times(2.04\times10^{-23})^2/(2.48\times10^{-10})^3 = 2.7\times10^{-24}\ \mathrm{J} = 1.7\times10^{-5}\ \mathrm{eV}$, 온도로는 $U/k_\mathrm{B} \approx 0.2\ \mathrm{K}$ 이다. 반면 $k_\mathrm{B}T_\mathrm{C} = 0.090\ \mathrm{eV}$ ($1043\ \mathrm{K}$).

**의미** 쌍극자 상호작용은 필요한 것보다 **약 5000배** 약하다. 철의 정렬을 붙드는 것은 자기력이 아니라, 파울리 원리와 전자 사이의 쿨롱 반발이 합쳐진 양자역학적 효과인 **교환 상호작용**이다. 이 단원에서는 강자성을 "자발 자기화를 가진 물질"이라는 현상으로 받아들이고, 그 결과(이력 곡선, 자구, 자기 회로)를 고전 전자기학으로 다룬다. 원인과 퀴리–바이스 법칙은 「고체의 자성」의 몫이다.

| 구분 | 반자성 | 상자성 | 강자성 |
|---|---|---|---|
| 원자의 영구 모멘트 | 없음(있어도 반자성은 늘 함께 있음) | 있음, 서로 독립 | 있음, 강하게 정렬 |
| 감수율의 부호와 크기 | 음수, $10^{-6}\sim10^{-4}$ | 양수, $10^{-6}\sim10^{-3}$ (기체는 작은 쪽) | 양수, $10^{2}\sim10^{5}$ (장에 의존) |
| 온도 의존 | 거의 없음 | $\chi \propto 1/T$ (퀴리 법칙) | $T_\mathrm{C}$ 위에서 상자성 |
| 예(감수율, 상온, 약) | 비스무트 $-1.7\times10^{-4}$, 물 $-9.0\times10^{-6}$, 구리 $-9.7\times10^{-6}$ | 알루미늄 $+2.2\times10^{-5}$, 백금 $+2.7\times10^{-4}$, 산소 기체 $+1.9\times10^{-6}$ | 철, 니켈, 코발트, 페라이트 |

#### ✔ 바로 확인

1. (O/X) 반자성은 영구 자기 모멘트가 없는 물질에만 나타난다.
2. 퀴리 법칙을 따르는 상자성체의 감수율이 $300\ \mathrm{K}$ 에서 $2.0\times10^{-4}$ 이면 $150\ \mathrm{K}$ 에서는?
3. 랑주뱅 함수 $\mathcal{L}(x)$ 의 작은 $x$ 근사와 큰 $x$ 극한값을 쓰시오.
4. 철의 강자성 정렬을 이웃 원자 사이의 자기 쌍극자 상호작용으로 설명할 수 없는 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 모든 전자 궤도가 라모어 회전으로 반응하므로 모든 물질에 있다. 영구 모멘트가 있으면 상자성 기여가 훨씬 커서 가려질 뿐이다.
2. $4.0\times10^{-4}$ — $\chi \propto 1/T$.
3. $\mathcal{L}(x) \approx x/3$, $\mathcal{L}(\infty) = 1$.
4. 쌍극자 상호작용 에너지가 약 $10^{-5}\ \mathrm{eV}$(0.2 K 크기)로 $k_\mathrm{B}T_\mathrm{C} \approx 0.09\ \mathrm{eV}$ 보다 수천 배 작아, 실온의 열운동을 이기지 못한다.

</details>

### ③ 자기화 $\mathbf{M}$ 과 속박 전류

자기장 속의 물질은 원자 쌍극자가 정렬하거나 유도되어 알짜 쌍극자를 가진다. 이 쌍극자를 하나하나 다루는 대신, 크기가 원자보다 훨씬 크고 측정 분해능보다 작은 부피 $\Delta\tau$ 로 평균하여 **자기화**(magnetization)를 정의한다.

$$
\mathbf{M} = \frac{\sum_{\Delta\tau}\mathbf{m}_i}{\Delta\tau} \qquad (\text{단위: } \mathrm{A\cdot m^2/m^3} = \mathrm{A/m})
$$

편극 $\mathbf{P}$ 가 전기 쌍극자 밀도였던 것과 같다. 이제 물음은 "자기화 $\mathbf{M}(\mathbf{r}')$ 를 가진 물체가 바깥(또는 안)의 점 $\mathbf{r}$ 에 만드는 자기장은 무엇인가"이다.

#### 유도 — 쌍극자의 퍼텐셜을 부피에 대해 더하기

부피 요소 $d\tau'$ 의 쌍극자 $\mathbf{M}\,d\tau'$ 가 만드는 벡터 퍼텐셜(디딤돌 1)을 더하고, $\nabla'\dfrac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} = \dfrac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}$ 를 쓰면

$$
\mathbf{A}(\mathbf{r}) = \frac{\mu_0}{4\pi}\int_\mathcal{V}\mathbf{M}(\mathbf{r}')\times\nabla'\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,d\tau'
$$

이다. 디딤돌 2의 곱의 회전 공식에서 $\mathbf{M}\times\nabla'(1/\lvert\mathbf{r}-\mathbf{r}'\rvert) = \dfrac{\nabla'\times\mathbf{M}}{\lvert\mathbf{r}-\mathbf{r}'\rvert} - \nabla'\times\dfrac{\mathbf{M}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}$ 이고, 둘째 항의 부피 적분을 '회전의 부피 적분' 공식으로 표면 적분으로 바꾸면

$$
\begin{aligned}
\mathbf{A}(\mathbf{r}) &= \frac{\mu_0}{4\pi}\int_\mathcal{V}\frac{\nabla'\times\mathbf{M}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,d\tau' \\
&\quad + \frac{\mu_0}{4\pi}\oint_\mathcal{S}\frac{\mathbf{M}\times\hat{\mathbf{n}}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,da'
\end{aligned}
$$

이다. 첫째 항은 부피 전류 밀도 $\mathbf{J}$ 의 퍼텐셜 $\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'$ 과, 둘째 항은 표면 전류 $\mathbf{K}$ 의 퍼텐셜과 꼴이 같다. 따라서 자기화된 물체는 다음 **속박 전류**(bound current)와 똑같은 자기장을 만든다.

$$
\boxed{\mathbf{J}_b = \nabla\times\mathbf{M}, \qquad \mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}}
$$

($\hat{\mathbf{n}}$ 은 표면의 바깥 법선). 전자기학 3의 $\rho_b = -\nabla\cdot\mathbf{P}$, $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$ 과 나란한 결과이다. 발산이 회전으로, 스칼라곱이 벡터곱으로 바뀌었다.

#### 물리적 그림 — 지워지고 남는 고리 전류

균일하게 자기화된 얇은 판을 작은 정육면체 칸으로 나누고, 각 칸의 쌍극자를 칸의 둘레를 도는 전류 $I$ 로 바꾸어 보자. 한 칸의 부피가 $dx\,dy\,dz$, 쌍극자가 $M\,dx\,dy\,dz = I\,dx\,dy$ 이므로 $I = M\,dz$ 이다. 이웃한 두 칸이 맞닿은 벽에서는 두 고리의 전류가 반대 방향으로 흘러 **지워진다.** 지워지지 않는 것은 바깥 둘레의 전류뿐이며, 그것이 $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ (단위 길이당 전류 $I/dz = M$)이다.

자기화가 균일하지 않으면 안쪽 벽에서도 다 지워지지 않는다. $\mathbf{M} = M_z(x)\hat{\mathbf{z}}$ 이면 $x$ 와 $x + dx$ 칸이 맞닿은 벽에서 $+y$ 방향 전류 $M_z(x)\,dz$ 와 $-y$ 방향 전류 $M_z(x+dx)\,dz$ 가 만나 알짜 전류 $-\dfrac{\partial M_z}{\partial x}dx\,dz$ 가 남는다. 이를 넓이 $dx\,dz$ 로 나누면 $J_y = -\partial M_z/\partial x$ 로, 정확히 $(\nabla\times\mathbf{M})_y$ 이다.

<!-- 그림 요청: 두 칸 그림. 왼쪽: 균일하게 자기화된 판(M은 지면 밖, ⊙)을 4×3 개의 정사각형 칸으로 나누고 각 칸에 시계 반대 방향 작은 원형 화살표 전류. 맞닿은 칸 경계에서 두 화살표가 반대 방향이라 지워짐을 회색으로, 바깥 테두리를 따라 남는 전류를 굵은 빨간 화살표(시계 반대 방향)로 표시하고 "K_b = M × n". 오른쪽: 같은 칸 배열에서 M이 오른쪽(+x)으로 갈수록 작아짐(칸 안 화살표 굵기가 왼쪽에서 오른쪽으로 점점 가늘어짐). 칸 경계(세로 벽)마다 왼쪽 칸의 +y 전류가 오른쪽 칸의 −y 전류보다 굵어 남는 알짜 +y 전류를 작은 녹색 화살표로, "J_b = ∇ × M". -->

> [!NOTE]
> **속박 전류는 진짜 전류인가?** 그렇다. 하나의 전자가 원자핵 둘레를 돌거나 스핀을 가지는 것이 만드는 '원자 전류'를 거시적으로 평균한 것이다. 전하가 원자를 떠나 멀리 흐르지는 않지만(그래서 '속박'), 자기장을 만드는 능력은 도선 속의 자유 전류와 똑같다. 속박 전류의 성질 두 가지: $\nabla\cdot\mathbf{J}_b = \nabla\cdot(\nabla\times\mathbf{M}) = 0$ 이므로 어디에도 전하가 쌓이지 않고, 물체 전체를 가로지르는 단면을 지나는 속박 전류(부피 + 표면)의 합은 언제나 0이다.

#### 예제 7 — 두 가지 자기화된 원통의 속박 전류

반지름 $R$ 인 아주 긴 원통이 있다. (1) $\mathbf{M} = M\hat{\mathbf{z}}$ (균일, 축 방향)일 때와 (2) $\mathbf{M} = ks\,\hat{\mathbf{z}}$ ($k$ 는 상수)일 때 속박 전류를 구하고, (2)에서 단면을 가로지르는 속박 전류의 합이 0인지 확인하시오. (3) 네오디뮴 자석의 $M \approx 1.0\times10^6\ \mathrm{A/m}$ 를 같은 효과를 내는 솔레노이드의 $nI$ 로 나타내시오.

**풀이** (1) $\nabla\times\mathbf{M} = 0$ 이므로 $\mathbf{J}_b = 0$. 옆면($\hat{\mathbf{n}} = \hat{\mathbf{s}}$)에서 $\mathbf{K}_b = M\hat{\mathbf{z}}\times\hat{\mathbf{s}} = M\hat{\boldsymbol{\phi}}$, 윗면·아랫면($\hat{\mathbf{n}} = \pm\hat{\mathbf{z}}$)에서는 $\mathbf{K}_b = 0$. 원통 옆면을 감아 도는 표면 전류, 곧 **솔레노이드**와 같다.
(2) 원통 좌표에서 $\nabla\times(M_z(s)\hat{\mathbf{z}}) = -\dfrac{dM_z}{ds}\hat{\boldsymbol{\phi}}$ 이므로 $\mathbf{J}_b = -k\hat{\boldsymbol{\phi}}$. 옆면에서 $\mathbf{K}_b = kR\,\hat{\boldsymbol{\phi}}$. 축을 포함하는 반평면($\phi$ = 일정)을 지나는 단위 길이당 전류는 $\int_0^R(-k)\,ds + kR = -kR + kR = 0$ 이다.
(3) $K_b = M$ 이므로 $nI = 1.0\times10^6\ \mathrm{A/m}$, 예컨대 $1\ \mathrm{mm}$ 마다 한 번 감고 $1000\ \mathrm{A}$ 를 흘리는 솔레노이드와 같다.

**의미** (3)은 영구 자석이 얼마나 '센 전류'를 품고 있는지 보여 준다. 구리 도선으로 같은 솔레노이드를 만들면 열이 나서 금방 녹지만, 원자 전류는 저항이 없어 열을 내지 않는다.

<!-- 그림 요청: 균일하게 자기화된 원통(M은 위쪽 +z, 원통 안 빨간 화살표 여러 개)과 옆면을 감아 도는 표면 전류 K_b = M φ̂ (파란 띠 모양 화살표들, 위에서 보면 시계 반대 방향). 오른쪽에 같은 크기의 솔레노이드(nI = M)를 나란히 그리고 "같은 자기장"이라고 등호로 잇는다. 원통의 윗면·아랫면에는 표면 전류가 없음을 "K_b = 0"으로 표시. -->

#### ✔ 바로 확인

1. 자기화 $\mathbf{M}$ 의 SI 단위는?
2. (O/X) 균일하게 자기화된 물체 내부에는 부피 속박 전류가 없다.
3. 반지름 $R$ 인 공이 균일한 자기화 $M\hat{\mathbf{z}}$ 를 가질 때, 표면 전류 $\mathbf{K}_b$ 를 극각 $\theta$ 로 나타내시오.
4. 빈칸: 전기의 $\rho_b = -\nabla\cdot\mathbf{P}$ 에 대응하는 자기의 식은 (    )이다.

<details>
<summary>정답</summary>

1. $\mathrm{A/m}$ — 쌍극자 모멘트($\mathrm{A\cdot m^2}$)를 부피($\mathrm{m^3}$)로 나눈 것.
2. O — $\nabla\times\mathbf{M} = 0$. 전류는 표면에만 흐른다.
3. $\mathbf{K}_b = M\hat{\mathbf{z}}\times\hat{\mathbf{r}} = M\sin\theta\,\hat{\boldsymbol{\phi}}$ — 적도에서 가장 크고 극에서 0이다(⑦).
4. $\mathbf{J}_b = \nabla\times\mathbf{M}$

</details>

### ④ 보조장 $\mathbf{H}$ 와 물질 속의 앙페르 법칙

물질이 있을 때 전류는 두 가지이다. 도선 속을 흐르는, 우리가 전원으로 조절하는 **자유 전류** $\mathbf{J}_f$ 와 물질의 자기화가 만드는 속박 전류 $\mathbf{J}_b$. 앙페르 법칙은 **모든** 전류에 대해 성립한다.

$$
\frac{1}{\mu_0}\nabla\times\mathbf{B} = \mathbf{J}_f + \mathbf{J}_b = \mathbf{J}_f + \nabla\times\mathbf{M}
$$

두 회전을 한쪽으로 모으면 $\nabla\times\left(\dfrac{\mathbf{B}}{\mu_0} - \mathbf{M}\right) = \mathbf{J}_f$ 이다. 괄호 안의 양을 **보조장**(auxiliary field) $\mathbf{H}$ 라 한다.

$$
\begin{aligned}
&\boxed{\mathbf{H} \equiv \frac{1}{\mu_0}\mathbf{B} - \mathbf{M}} \\
&\nabla\times\mathbf{H} = \mathbf{J}_f, \qquad
\oint\mathbf{H}\cdot d\mathbf{l} = I_{f,\text{enc}}
\end{aligned}
$$

$\mathbf{H}$ 의 단위는 $\mathbf{M}$ 과 같은 $\mathrm{A/m}$ 이다. 실험실에서 우리가 직접 정하는 것은 코일에 흘리는 자유 전류이므로, $\mathbf{H}$ 는 "전원이 정한 장"의 역할을 한다. 전기에서 $\mathbf{D}$ 가 "자유 전하가 정한 장"이었던 것과 같다. 그래서 자성 재료의 특성은 대개 $\mathbf{H}$ 를 가로축에 둔 그래프($B$–$H$ 곡선, ⑧)로 나타낸다.

> [!WARNING]
> **$\mathbf{H}$ 는 자유 전류만으로 정해지지 않는다.** 벡터장은 회전과 발산을 모두 알아야 정해진다(헬름홀츠 정리). $\nabla\cdot\mathbf{B} = 0$ 에서
> $$
> \nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}
> $$
> 이므로, $\mathbf{M}$ 의 발산이 0이 아닌 곳(특히 $\mathbf{M}$ 이 표면을 뚫고 끝나는 곳)이 있으면 $\mathbf{H}$ 는 $\mathbf{J}_f$ 와 비오–사바르 꼴로 계산한 것과 다르다. 앙페르 법칙만으로 $\mathbf{H}$ 를 구할 수 있는 것은 무한 솔레노이드·토로이드·무한 원통처럼 **대칭이 충분하고 $\mathbf{M}$ 이 표면에서 끊기지 않는** 경우뿐이다. 전자기학 3에서 $\nabla\times\mathbf{D} = \nabla\times\mathbf{P}$ 때문에 $\mathbf{D}$ 를 자유 전하만으로 구할 수 없었던 것과 정확히 대응한다.

#### '자기 전하' 그림

$\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 은 전기의 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ 와 꼴이 같다. 그래서 자유 전류가 없는 곳에서는 $\rho_M \equiv -\nabla\cdot\mathbf{M}$, $\sigma_M \equiv \mathbf{M}\cdot\hat{\mathbf{n}}$ 을 '자기 전하'로 보고 $\mathbf{H}$ 를 쿨롱 법칙처럼 계산할 수 있다. 실제 자기 홀극은 (지금까지) 발견되지 않았으므로 이것은 계산을 위한 **가상의 전하**이다. 그래도 그림은 유용하다. 균일하게 자기화된 막대자석의 N극 끝면에는 $+\sigma_M$, S극 끝면에는 $-\sigma_M$ 이 있는 셈이므로, 자석 **안에서** $\mathbf{H}$ 는 N에서 S로, 즉 $\mathbf{M}$ 과 **반대**로 향한다(**반자기화 장**, demagnetizing field — 전자기학 3의 탈편극장에 대응한다). 반면 $\mathbf{B}$ 는 고리처럼 닫혀 자석 안에서 S에서 N으로 향한다.

<!-- 그림 요청: 같은 막대자석(가로로 길이 4, 높이 1, 오른쪽 끝이 N)을 위아래 세 칸에 그린다. (가) M: 자석 안에만 왼쪽→오른쪽 균일한 화살표, 바깥은 0. (나) B: 자석 안에서 왼쪽→오른쪽, 바깥에서 N에서 나와 S로 들어가는 닫힌 고리 장선 8개(연속, 끊김 없음). (다) H: 바깥은 B와 같은 모양, 자석 안에서는 오른쪽(N)→왼쪽(S)으로 향하는 약한 화살표; N 끝면에 '+' 표시(자기 전하 σ_M), S 끝면에 '−' 표시, H 장선이 + 끝면에서 나와 − 끝면으로 들어감(자석 안팎 모두). 세 칸 옆에 B = μ₀(H + M) 표시. -->

#### 예제 8 — $\mathbf{H}$ 로 자기장 구하기

(1) 예제 7(2)의 긴 원통($\mathbf{M} = ks\,\hat{\mathbf{z}}$, 자유 전류 없음)의 안팎에서 $\mathbf{H}$ 와 $\mathbf{B}$ 를 구하고, 속박 전류로 직접 계산한 결과와 비교하시오. (2) 단면 반지름이 작은 토로이드(감은 수 $N$, 전류 $I$)의 속을 어떤 자성 물질로 채웠다. 중심에서 거리 $s$ 인 곳의 $\mathbf{H}$ 는?

**풀이** (1) $\nabla\cdot\mathbf{M} = \partial M_z/\partial z = 0$ 이고 원통이 무한히 길어 표면에서 $\mathbf{M}$ 이 끊기지 않으므로 $\mathbf{H}$ 는 자유 전류만으로 정해진다. 한 변이 원통 안 거리 $s$, 다른 변이 아주 먼 바깥에 있는 직사각형 경로에 $\oint\mathbf{H}\cdot d\mathbf{l} = I_f = 0$ 을 쓰면, 먼 곳에서 $\mathbf{H}\to0$ 이므로 어디서나 $\mathbf{H} = 0$ 이다. 따라서

$$
\begin{aligned}
\mathbf{B} &= \mu_0(\mathbf{H} + \mathbf{M}) = \mu_0ks\,\hat{\mathbf{z}} && (s<R) \\
\mathbf{B} &= 0 && (s>R)
\end{aligned}
$$

**비교** 같은 직사각형 경로에 속박 전류로 앙페르 법칙을 쓰면, 경로 안쪽 변($s$)과 바깥 사이를 지나는 단위 길이당 전류는 부피 전류 $\int_s^R(-k)\,ds' = -k(R-s)$ 와 표면 전류 $kR$ 의 합인 $ks$ 이므로 $B = \mu_0ks$ 이다. 같은 답이다.
(2) 대칭에서 $\mathbf{H} = H(s)\hat{\boldsymbol{\phi}}$, 반지름 $s$ 인 원에서 $H\cdot2\pi s = NI$ 이므로 $H = \dfrac{NI}{2\pi s}$ 로, **속에 무엇을 채웠는지와 무관하다.** $\mathbf{B}$ 는 물질에 따라 달라진다(⑥, 문제 3).

#### 전자기학 3과 나란히 놓기 — 대응 표

| 전기(전자기학 3) | 자기(이 단원) | 같은 점·다른 점 |
|---|---|---|
| 전기 쌍극자 $\mathbf{p}$ (전하 쌍) | 자기 쌍극자 $\mathbf{m}$ (전류 고리) | 바깥 장은 같은 꼴, **안쪽** 장의 방향이 반대 |
| 편극 $\mathbf{P}$ ($\mathrm{C/m^2}$) | 자기화 $\mathbf{M}$ ($\mathrm{A/m}$) | 쌍극자 밀도 |
| $\rho_b = -\nabla\cdot\mathbf{P}$, $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$ | $\mathbf{J}_b = \nabla\times\mathbf{M}$, $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ | 발산 ↔ 회전, 스칼라곱 ↔ 벡터곱 |
| $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$ | $\mathbf{H} = \mathbf{B}/\mu_0 - \mathbf{M}$ | 부호와 상수의 자리가 다르다 |
| $\nabla\cdot\mathbf{D} = \rho_f$ | $\nabla\times\mathbf{H} = \mathbf{J}_f$ | 자유 원천만 남긴 식 |
| $\nabla\times\mathbf{D} = \nabla\times\mathbf{P}$ | $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ | 그래서 보조장은 자유 원천만으로 정해지지 않는다 |
| $D^\perp$ 의 불연속 $= \sigma_f$, $\mathbf{E}^\parallel$ 연속 | $\mathbf{H}^\parallel$ 의 불연속 $= \mathbf{K}_f\times\hat{\mathbf{n}}$, $B^\perp$ 연속 | ⑤ |
| 선형: $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$, $\mathbf{D} = \varepsilon\mathbf{E}$ | 선형: $\mathbf{M} = \chi_m\mathbf{H}$, $\mathbf{B} = \mu\mathbf{H}$ | $\mathbf{P}$ 는 $\mathbf{E}$ 에, $\mathbf{M}$ 은 $\mathbf{H}$ 에 비례(관례) — ⑥ |
| $\chi_e > 0$ 언제나 | $\chi_m$ 은 음수(반자성)도 가능 | 유도 쌍극자의 방향이 다르다 |
| 랑주뱅–디바이 식(극성 분자): $\chi_e$ 의 배향 부분 $\propto 1/T$ | 퀴리 법칙: $\chi_m \propto 1/T$ | 같은 계산(랑주뱅 함수의 작은 $x$ 극한) |
| 균일한 편극 구: $\mathbf{E}_\text{안} = -\mathbf{P}/3\varepsilon_0$ | 균일한 자기화 구: $\mathbf{B}_\text{안} = +\tfrac23\mu_0\mathbf{M}$, $\mathbf{H}_\text{안} = -\mathbf{M}/3$ | ⑦ |
| 유전체 구: $\mathbf{E}_\text{안} = \dfrac{3}{\varepsilon_r+2}\mathbf{E}_0$ | 자성체 구: $\mathbf{B}_\text{안} = \dfrac{3\mu_r}{\mu_r+2}\mathbf{B}_0$ | ⑦ |
| 영구 편극체(일렉트릿) — 드묾 | 영구 자석(강자성체) — 흔함 | 자발 자기화(②) |

> [!TIP]
> 💡 **대응을 기억하는 요령** — 장(場)끼리 짝지으면 $\mathbf{E}\leftrightarrow\mathbf{B}$ (힘을 주는 근본 장), $\mathbf{D}\leftrightarrow\mathbf{H}$ (자유 원천만 보는 보조장)이다. 그런데 **수학적 꼴**만 보면 자유 전류가 없는 곳에서 $\mathbf{H}$ 가 $\mathbf{E}$ 처럼($\nabla\times\mathbf{H} = 0$, 자기 전하 $-\nabla\cdot\mathbf{M}$ 이 원천) 행동한다. ⑦에서 편극된 구의 답을 그대로 빌려 오는 것은 이 '수학적 대응'을 쓰는 것이다. 두 대응을 섞지 않도록 주의하자.

#### ✔ 바로 확인

1. 빈칸: $\mathbf{H} \equiv (\qquad) - \mathbf{M}$, $\oint\mathbf{H}\cdot d\mathbf{l} = (\qquad)$.
2. (O/X) 자유 전류가 전혀 없으면 어디서나 $\mathbf{H} = 0$ 이다.
3. 감은 수 300, 전류 $2.0\ \mathrm{A}$ 인 토로이드의 평균 반지름이 $0.15\ \mathrm{m}$ 이다. 속을 철로 채웠을 때 $H$ 는?
4. 균일하게 자기화된 막대자석 속에서 $\mathbf{H}$ 는 $\mathbf{M}$ 과 같은 방향인가, 반대 방향인가?

<details>
<summary>정답</summary>

1. $\mathbf{B}/\mu_0$, 경로를 지나는 자유 전류 $I_{f,\text{enc}}$
2. X — $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 이 0이 아니면(막대자석의 끝면) $\mathbf{H} \ne 0$ 이다.
3. $H = NI/2\pi s = 600/(2\pi\times0.15) = 637\ \mathrm{A/m}$ — 철과 무관하다.
4. 반대 방향 — N 끝면의 $+\sigma_M$ 에서 S 끝면의 $-\sigma_M$ 으로 향하는 반자기화 장이다.

</details>

### ⑤ 경계 조건과 장선의 굴절

두 물질의 경계면(또는 자기화된 물체의 표면)에서 장이 어떻게 이어지는지 정리하자. 전자기학 4에서 표면 전류 $\mathbf{K}$ 가 흐르는 면을 지날 때 $B^\perp$ 는 연속이고 $\mathbf{B}^\parallel$ 이 $\mu_0\mathbf{K}\times\hat{\mathbf{n}}$ 만큼 뛴다는 것을 보였다. 물질이 있으면 $\mathbf{K}$ 에 속박 표면 전류까지 들어가므로, 자유 전류만으로 쓰려면 $\mathbf{H}$ 로 옮겨야 한다.

**수직 성분** 경계면을 감싸는 얇은 원통(높이 → 0)에 $\oint\mathbf{B}\cdot d\mathbf{a} = 0$ 을 쓰면

$$
\begin{aligned}
&B^\perp_\text{위} - B^\perp_\text{아래} = 0, \\
&H^\perp_\text{위} - H^\perp_\text{아래} = -\left(M^\perp_\text{위} - M^\perp_\text{아래}\right)
\end{aligned}
$$

**나란한 성분** 경계면을 가로지르는 납작한 직사각형 고리(높이 → 0)에 $\oint\mathbf{H}\cdot d\mathbf{l} = I_{f,\text{enc}}$ 를 쓰면, 고리를 지나는 자유 전류는 표면 자유 전류 $\mathbf{K}_f$ 뿐이므로

$$
\mathbf{H}^\parallel_\text{위} - \mathbf{H}^\parallel_\text{아래} = \mathbf{K}_f\times\hat{\mathbf{n}}
$$

이다($\hat{\mathbf{n}}$ 은 '아래'에서 '위'로 향하는 법선). 경계면에 자유 표면 전류가 없으면(대부분의 경우) $\mathbf{H}^\parallel$ 은 연속이다.

<!-- 그림 요청: 수평 경계면(아래: 물질 1, 위: 물질 2), 법선 n은 아래(1)→위(2). 왼쪽에 경계면을 걸치는 납작한 원통(위아래 뚜껑 넓이 A, 높이 ε → 0), 뚜껑을 지나는 B⊥ 화살표. 오른쪽에 경계면을 걸치는 납작한 직사각형 고리(가로 l, 세로 ε → 0), 위·아래 변을 따라 H∥ 화살표, 고리를 뚫는 표면 자유 전류 K_f (지면을 뚫는 ⊙ 기호). 식 B⊥ 연속, H∥(위) − H∥(아래) = K_f × n 을 각 도형 아래에 적는다. -->

#### 선형 매질 사이의 장선의 굴절

두 선형 매질($\mathbf{B} = \mu\mathbf{H}$, ⑥) 사이에 자유 표면 전류가 없을 때, 장선이 법선과 이루는 각을 $\theta_1$, $\theta_2$ 라 하면 $B_1\cos\theta_1 = B_2\cos\theta_2$ ($B^\perp$ 연속), $H_1\sin\theta_1 = H_2\sin\theta_2$ ($H^\parallel$ 연속)이다. 나누면

$$
\frac{\tan\theta_1}{\tan\theta_2} = \frac{\mu_1}{\mu_2}
$$

전자기학 3의 유전체 경계에서 $\tan\theta_1/\tan\theta_2 = \varepsilon_1/\varepsilon_2$ 였던 것과 같다. 투자율이 큰 물질에서 나온 장선은 법선 쪽으로 크게 꺾인다.

#### 예제 9 — 철에서 공기로 나오는 장선

$\mu_r = 1000$ 인 철 속에서 자기장선이 경계면의 법선과 $89^\circ$ 를 이루며(거의 표면과 나란하게) 경계에 다가온다. 공기 쪽에서 장선이 법선과 이루는 각을 구하시오.

**풀이** $\tan\theta_\text{공기} = \tan\theta_\text{철}\cdot\dfrac{\mu_\text{공기}}{\mu_\text{철}} = \dfrac{\tan89^\circ}{1000} = \dfrac{57.3}{1000} = 0.0573$ 이므로 $\theta_\text{공기} = 3.3^\circ$.

**의미** 철 속에서 거의 표면을 따라 흐르던 장선도 공기로 나올 때는 거의 수직으로 나온다. 그래서 전자석의 극 조각(pole piece) 표면은 근사적으로 '자기적 등전위면'이 되고, 철 표면에 수직인 장을 가정하는 자기 회로 계산(⑨)이 잘 맞는다. 고투자율 물질로 만든 상자가 자기장을 가두고 우회시켜 안쪽을 차폐하는 것도 같은 원리이다(STEP 6).

<!-- 그림 요청: 수평 경계면 아래가 철(μ_r = 1000, 회색), 위가 공기. 철 속 장선 3개가 법선과 89°(거의 수평)로 오른쪽 위를 향해 경계에 닿고, 공기 쪽에서 법선과 3.3°로 거의 수직으로 올라가는 모습. 법선(점선)과 두 각 θ_철 = 89°, θ_공기 = 3.3°을 호로 표시. 철 속 장선은 촘촘하게(B가 큼), 공기 쪽은 성기게. -->

#### ✔ 바로 확인

1. (O/X) 두 물질의 경계에서 $\mathbf{B}$ 의 수직 성분은 언제나 연속이다.
2. 자유 표면 전류가 없는 경계에서 연속인 것은 $\mathbf{H}$ 의 (나란한 / 수직) 성분이다.
3. $\mu_{r1} = 1$, $\mu_{r2} = 4$ 인 경계에서 매질 1의 장선이 법선과 $45^\circ$ 를 이루면 매질 2에서는?

<details>
<summary>정답</summary>

1. O — $\nabla\cdot\mathbf{B} = 0$ 의 결과이다.
2. 나란한
3. $\tan\theta_2 = 4\tan45^\circ = 4$, $\theta_2 = 76^\circ$ — 투자율이 큰 쪽에서 장선이 경계면 쪽으로 눕는다.

</details>

### ⑥ 선형 매질 — 자기 감수율과 투자율

반자성체와 상자성체에서는 장이 아주 세지 않으면 자기화가 장에 비례한다. 관례적으로 $\mathbf{H}$ 를 기준으로 쓴다.

$$
\begin{aligned}
\mathbf{M} &= \chi_m\mathbf{H} \\
\mathbf{B} &= \mu_0(\mathbf{H} + \mathbf{M}) \\
&= \mu_0(1+\chi_m)\mathbf{H} \equiv \mu\mathbf{H}
\end{aligned}
$$

$\chi_m$ 은 **자기 감수율**(magnetic susceptibility)로, 단위 부피당 정의한 **부피 감수율**이며 SI 에서 차원이 없다(무기화학 「배위 화학 Ⅱ」의 몰 감수율 $\chi_\mathrm{M}$ 은 이것에 몰 부피를 곱한 것이고, cgs 단위의 부피 감수율은 SI 값의 $1/4\pi$ 이다. 이 단원의 감수율 값은 모두 SI 부피 감수율이다). $\mu = \mu_0(1+\chi_m)$ 은 **투자율**(permeability), $\mu_r = \mu/\mu_0 = 1 + \chi_m$ 은 비투자율이다. 전기에서는 $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$ 처럼 **근본 장** $\mathbf{E}$ 에 비례시켰는데 자기에서는 **보조장** $\mathbf{H}$ 에 비례시킨다. 실험에서 조절하는 것이 $\mathbf{H}$ (코일 전류)이기 때문에 생긴 관례이며, $\lvert\chi_m\rvert \sim 10^{-5}$ 인 물질에서는 $\mathbf{M} \approx \chi_m\mathbf{B}/\mu_0$ 와 구별할 필요가 없다. 강자성체는 $\mathbf{M}$ 이 $\mathbf{H}$ 에 비례하지도 않고 하나의 함수도 아니어서(이력, ⑧) 선형 매질이 **아니다.**

#### 균일한 선형 매질 속의 속박 전류

$\chi_m$ 이 일정한 매질에서는 $\mathbf{J}_b = \nabla\times\mathbf{M} = \chi_m\nabla\times\mathbf{H} = \chi_m\mathbf{J}_f$ 이다. 따라서 자유 전류가 흐르지 않는 곳에는 부피 속박 전류도 없고, 속박 전류는 **표면**과 **자유 전류가 흐르는 곳**에만 있다. 또 $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M} = -\chi_m\nabla\cdot\mathbf{H}$ 이므로 매질 속에서는 $\nabla\cdot\mathbf{H} = 0$ 이다. $\mathbf{H}$ 의 발산은 매질의 경계에만 숨어 있다.

#### 예제 10 — 솔레노이드와 도선을 자성 물질로 채우기

(1) 단위 길이당 감은 수 $n = 1000\ \mathrm{m^{-1}}$, $I = 2.0\ \mathrm{A}$ 인 긴 솔레노이드의 속을 알루미늄($\chi_m = +2.2\times10^{-5}$)과 비스무트($\chi_m = -1.7\times10^{-4}$)로 채웠을 때 자기장의 변화를 구하시오. (2) 반지름 $a$ 인 긴 원통 도선이 선형 물질(감수율 $\chi_m$)로 되어 있고 전류 $I$ 가 단면에 고르게 흐른다. 속박 전류를 모두 구하고 그 합이 0임을 확인하시오.

**풀이** (1) $H = nI = 2000\ \mathrm{A/m}$ 은 채운 물질과 무관하다. $B_0 = \mu_0nI = 2.51\ \mathrm{mT}$ 이고 $B = (1+\chi_m)B_0$ 이므로 $\Delta B = \chi_mB_0$: 알루미늄 $+5.5\times10^{-8}\ \mathrm{T}$ (늘어남), 비스무트 $-4.3\times10^{-7}\ \mathrm{T}$ (줄어듦).
(2) 앙페르 법칙에서 $\mathbf{H} = \dfrac{Is}{2\pi a^2}\hat{\boldsymbol{\phi}}$ ($s<a$). 부피 속박 전류는 $\mathbf{J}_b = \chi_m\mathbf{J}_f = \dfrac{\chi_mI}{\pi a^2}\hat{\mathbf{z}}$ 로 단면 전체에 $\chi_mI$ 가 흐른다. 표면에서 $\mathbf{M} = \chi_m\dfrac{I}{2\pi a}\hat{\boldsymbol{\phi}}$ 이므로 $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{s}} = -\dfrac{\chi_mI}{2\pi a}\hat{\mathbf{z}}$, 둘레 전체에 $-\chi_mI$ 가 흐른다. 합은 0이다.

**의미** (2)에서 바깥의 자기장 $B = \mu_0I/2\pi s$ 는 물질과 무관하고(속박 전류의 합이 0), 안쪽만 $B = \mu Is/2\pi a^2$ 으로 $\mu_r$ 배가 된다. 상자성 도선에서는 전류가 안쪽에 '덤'으로 조금 더 흐르고 표면에서 그만큼 거꾸로 흐르는 셈이다.

#### 선형 매질이 받는 힘 — 반자성 공중 부양

감수율이 작은 물체(부피 $V$)를 불균일한 장에 두면 유도되는 쌍극자는 $\mathbf{m} = \chi_mV\mathbf{H} \approx \chi_mV\mathbf{B}/\mu_0$ 이다. 이 쌍극자는 장과 함께 0에서부터 자라므로, 에너지는 ①의 $-\mathbf{m}\cdot\mathbf{B}$ 가 아니라 장을 0에서 $B$ 까지 키우며 더한 값이다.

$$
\begin{aligned}
U &= -\int_0^B\frac{\chi_mV}{\mu_0}B'\,dB' = -\frac{\chi_mV}{2\mu_0}B^2 \\
\mathbf{F} &= -\nabla U = \frac{\chi_mV}{2\mu_0}\nabla(B^2)
\end{aligned}
$$

상자성체($\chi_m > 0$)는 $B^2$ 이 커지는 쪽으로 끌리고, 반자성체($\chi_m < 0$)는 밀려난다. 반자성체를 위로 미는 힘이 무게와 같아지면 물체가 뜬다.

$$
\begin{aligned}
&\frac{\lvert\chi_m\rvert V}{2\mu_0}\frac{d(B^2)}{dz} = \rho Vg \\
&\Rightarrow\quad B\frac{dB}{dz} = \frac{\mu_0\rho g}{\lvert\chi_m\rvert}
\end{aligned}
$$

부피 $V$ 가 지워지므로 조건은 물질(밀도와 감수율)에만 의존한다.

#### 예제 11 — 개구리를 띄우는 데 필요한 자기장

생물은 대부분 물이다. 물($\rho = 1000\ \mathrm{kg/m^3}$, $\chi_m = -9.0\times10^{-6}$)로 된 물체를 띄우는 데 필요한 $B\,dB/dz$ 를 구하시오. 중심 자기장이 $16\ \mathrm{T}$ 인 자석이라면 필요한 장의 기울기는 대략 얼마인가?

**풀이**

$$
B\frac{dB}{dz} = \frac{(1.257\times10^{-6})(1000)(9.80)}{9.0\times10^{-6}} = 1.37\times10^3\ \mathrm{T^2/m}
$$

$B \approx 16\ \mathrm{T}$ 근처라면 $dB/dz \approx 1370/16 \approx 86\ \mathrm{T/m}$ 가 필요하다.

**점검** 실제로 지름 수 cm 의 구멍을 가진 약 $16\ \mathrm{T}$ 의 강력한 자석으로 살아 있는 개구리를 띄운 실험이 있다. 보통 실험실 전자석($\sim1\ \mathrm{T}$)으로는 $B\,dB/dz$ 가 수십 $\mathrm{T^2/m}$ 를 넘기 어려워, 비스무트나 열분해 흑연(반자성이 특히 큼)처럼 $\lvert\chi_m\rvert$ 이 큰 물질만 영구 자석 위에 띄울 수 있다. 정자기장에서 정지한 물체를 안정하게 띄울 수 없다는 언쇼 정리가 반자성체에는 적용되지 않는다는 점도 흥미롭다(유도된 쌍극자는 $B^2$ 의 **최솟값**으로 가는데, $B^2$ 은 최솟값을 가질 수 있다).

#### ✔ 바로 확인

1. $\chi_m = -1.0\times10^{-5}$ 인 물질의 비투자율은?
2. (O/X) 균일한 선형 자성체 속에서 자유 전류가 없는 곳에는 부피 속박 전류가 없다.
3. 상자성체 구슬은 막대자석의 극 근처에서 어느 쪽으로 힘을 받는가?
4. 강자성체를 선형 매질로 다룰 수 없는 까닭을 한 가지 쓰시오.

<details>
<summary>정답</summary>

1. $\mu_r = 1 + \chi_m = 0.99999$
2. O — $\mathbf{J}_b = \chi_m\mathbf{J}_f = 0$.
3. 극 쪽(장이 센 쪽) — $\mathbf{F} \propto \chi_m\nabla(B^2)$, $\chi_m > 0$.
4. $\mathbf{M}$ 이 $\mathbf{H}$ 에 비례하지 않고(포화), 같은 $\mathbf{H}$ 에서도 이전 이력에 따라 값이 달라진다(이력 현상).

</details>

### ⑦ 경계값 문제 — 균일하게 자기화된 구와 자성체 구

#### 균일하게 자기화된 구

반지름 $R$ 인 구가 균일한 자기화 $\mathbf{M} = M\hat{\mathbf{z}}$ 를 가진다(영구 자석 공). 자유 전류가 어디에도 없으므로 $\nabla\times\mathbf{H} = 0$ 이고, $\mathbf{H}$ 를 **자기 스칼라 퍼텐셜** $W$ 의 기울기로 쓸 수 있다: $\mathbf{H} = -\nabla W$. 그러면 $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 은 $\nabla^2W = \nabla\cdot\mathbf{M}$ 이 되고, 구의 안과 밖에서 $\mathbf{M}$ 이 균일하거나 0이므로 $\nabla^2W = 0$ 이다. 남은 일은 표면의 경계 조건이다.

- $K_f = 0$ 이므로 $\mathbf{H}^\parallel$ 연속 → $W$ 연속: $W_\text{안}(R,\theta) = W_\text{밖}(R,\theta)$
- $B^\perp$ 연속 → $H^\perp + M^\perp$ 연속: $-\dfrac{\partial W_\text{밖}}{\partial r}\Big|_R = -\dfrac{\partial W_\text{안}}{\partial r}\Big|_R + M\cos\theta$

경계 조건이 $\cos\theta$ 하나만 담고 있으므로, 전자기학 2의 변수 분리 해 가운데 $l = 1$ 항만 남는다. 원점에서 유한하고 무한대에서 0이 되는 해는

$$
W_\text{안} = Ar\cos\theta, \qquad W_\text{밖} = \frac{C}{r^2}\cos\theta
$$

이다. 두 경계 조건에서 $AR = C/R^2$, $\dfrac{2C}{R^3} = -A + M$ 이므로 $2A = -A + M$, 곧

$$
A = \frac{M}{3}, \qquad C = \frac{MR^3}{3}
$$

이다. 따라서 구 안에서 $W = \tfrac13Mz$ 이고

$$
\begin{aligned}
\mathbf{H}_\text{안} &= -\frac{1}{3}\mathbf{M} \\
\mathbf{B}_\text{안} &= \mu_0(\mathbf{H}_\text{안} + \mathbf{M}) = \frac{2}{3}\mu_0\mathbf{M}
\end{aligned}
$$

로 **둘 다 균일하다.** 구 밖에서는 $W = \dfrac{m\cos\theta}{4\pi r^2}$ ($m = \tfrac43\pi R^3M$)로, 전기 쌍극자의 전위와 같은 꼴이므로 $\mathbf{B} = \mu_0\mathbf{H}$ 는 정확히 쌍극자 $\mathbf{m} = \tfrac43\pi R^3\mathbf{M}$ 의 장이다.

이 계산은 디딤돌 3의 균일하게 편극된 구 문제와 **글자 하나하나까지 같다**($V\to W$, $P/\varepsilon_0\to M$). 그래서 $\mathbf{H}_\text{안} = -\mathbf{M}/3$ 은 $\mathbf{E}_\text{안} = -\mathbf{P}/3\varepsilon_0$ 의 복사본이다. 그런데 물리적인 장 $\mathbf{B}$ 는 여기에 $\mu_0\mathbf{M}$ 이 더해져 $+\tfrac23\mu_0\mathbf{M}$ 으로 $\mathbf{M}$ 과 **같은 방향**이 된다. 전류 고리 안의 장이 쌍극자와 같은 방향이라는 디딤돌 1의 차이가 여기서 드러난다.

**속박 전류로 확인** 바로 확인 ③의 3번에서 구의 표면 전류는 $\mathbf{K}_b = M\sin\theta\,\hat{\boldsymbol{\phi}}$ 였다. 이것은 표면 전하 $\sigma$ 를 띠고 각속도 $\omega$ 로 도는 구 껍질의 표면 전류 $\sigma\omega R\sin\theta\,\hat{\boldsymbol{\phi}}$ 와 같은 꼴이며, 그 껍질 안의 장은 균일한 $\tfrac23\mu_0\sigma\omega R$ 이다(전자기학 4). $\sigma\omega R \to M$ 으로 바꾸면 $\tfrac23\mu_0M$ 으로 같은 답이다.

<!-- 그림 요청: 두 칸 그림, 같은 원(구의 단면, 반지름 1)과 위쪽(+z) 방향 M. (가) B 장선: 구 안에서 위쪽으로 균일한 평행선 5개(크기 (2/3)μ₀M), 구 밖에서 북극으로 나와 남극으로 들어가는 쌍극자 장선, 모든 장선이 닫힌 고리로 이어짐. (나) H 장선: 구 밖은 B와 같은 모양, 구 안에서는 아래쪽(−z)으로 향하는 균일한 평행선 5개(크기 M/3, 화살표를 짧게); 표면에 자기 전하 σ_M = M cosθ를 북반구 '+', 남반구 '−' 기호로, H 장선이 '+'에서 나와 '−'로 들어감. 두 칸 아래에 B_안 = (2/3)μ₀M, H_안 = −M/3. -->

#### 반자기화 인자

균일하게 자기화된 물체 안의 $\mathbf{H}$ 를 $\mathbf{H}_\text{안} = -N\mathbf{M}$ 으로 쓰고 $N$ 을 **반자기화 인자**(demagnetizing factor)라 한다. 표면의 자기 전하가 만드는 장이므로 모양에 따라 다르다.

| 모양(자기화 방향) | $N$ | $\mathbf{H}_\text{안}$ | $\mathbf{B}_\text{안}$ |
|---|---|---|---|
| 아주 긴 막대(축 방향) | 0 | 0 | $\mu_0\mathbf{M}$ |
| 구 | $1/3$ | $-\mathbf{M}/3$ | $\tfrac23\mu_0\mathbf{M}$ |
| 아주 얇은 판(판에 수직) | 1 | $-\mathbf{M}$ | 0 |

긴 막대는 자기 전하가 멀리 떨어진 두 끝에만 있어 안쪽 $\mathbf{H}$ 가 거의 0이고, 얇은 판은 넓은 두 면의 자기 전하가 평행판 축전기처럼 안쪽에 $-\mathbf{M}$ 의 장을 만든다. (타원체에서는 세 축의 인자를 더하면 1이다.) 영구 자석을 짧고 넓게 만들수록 자기 스스로 만든 반자기화 장이 커져 자기화를 거꾸로 돌리려 하므로, 자석의 재료는 그 장을 버틸 만큼 보자력이 커야 한다(⑧, ⑨).

#### 균일한 장 속의 선형 자성체 구

이번에는 균일한 장 $\mathbf{B}_0 = \mu_0\mathbf{H}_0$ 속에 투자율 $\mu$ 인 선형 물질의 구를 놓는다. 구가 균일하게 자기화된다고 가정하고 모순이 없는지 확인하자. 구 안의 $\mathbf{H}$ 는 걸어 준 장과 구 자신의 반자기화 장의 합이다.

$$
\mathbf{H}_\text{안} = \mathbf{H}_0 - \frac{1}{3}\mathbf{M}, \qquad \mathbf{M} = \chi_m\mathbf{H}_\text{안}
$$

두 식에서 $\mathbf{H}_\text{안} = \dfrac{\mathbf{H}_0}{1 + \chi_m/3}$ 로 균일하므로 가정과 맞는다(유일성 정리에 의해 이것이 유일한 해이다). 그러면

$$
\begin{aligned}
\mathbf{B}_\text{안} &= \mu\mathbf{H}_\text{안} = \frac{3\mu_r}{\mu_r + 2}\mathbf{B}_0 \\
\mathbf{M} &= \frac{3\chi_m}{3 + \chi_m}\mathbf{H}_0
\end{aligned}
$$

이다. 전자기학 3의 유전체 구 $\mathbf{E}_\text{안} = \dfrac{3}{\varepsilon_r+2}\mathbf{E}_0$ 와 비교하면 $\mathbf{H}_\text{안}$ 이 $\mathbf{E}_\text{안}$ 의 자리에 있다($\mathbf{H}_\text{안} = \dfrac{3}{\mu_r+2}\mathbf{H}_0$).

**극한 점검**
- $\mu_r = 1$: $\mathbf{B}_\text{안} = \mathbf{B}_0$ (물질이 없는 것과 같다).
- $\mu_r\to\infty$ (연철): $\mathbf{B}_\text{안}\to3\mathbf{B}_0$. 아무리 투자율이 커도 구 안의 자기장은 3배를 넘지 못한다. 반자기화 장이 자기화를 제한하기 때문이다.
- $\mu_r = 0$ ($\chi_m = -1$, **완전 반자성**): $\mathbf{B}_\text{안} = 0$. 초전도체가 자기장을 밀어내는 마이스너 효과의 거시적 모형이다.

#### 예제 12 — 철 구, 알루미늄 구, 초전도체 구

균일한 장 $B_0 = 0.10\ \mathrm{T}$ 속에 다음 구를 놓았다. (1) $\mu_r = 1000$ 인 철 구 안의 $B$ 와 $M$. (2) 알루미늄 구($\chi_m = 2.2\times10^{-5}$) 안에서 자기장의 상대 변화. (3) 초전도체 구에서 표면 적도의 자기장 크기.

**풀이** (1) $B_\text{안} = \dfrac{3\times1000}{1002}\times0.10 = 0.30\ \mathrm{T}$. $H_0 = B_0/\mu_0 = 7.96\times10^4\ \mathrm{A/m}$ 이므로 $M = \dfrac{3\times999}{1002}H_0 = 2.4\times10^5\ \mathrm{A/m}$.
(2) $\dfrac{B_\text{안}}{B_0} - 1 = \dfrac{3(1+\chi_m)}{3+\chi_m} - 1 = \dfrac{2\chi_m}{3+\chi_m} \approx \dfrac23\chi_m = 1.5\times10^{-5}$.
(3) $\chi_m = -1$ 이면 $\mathbf{H}_\text{안} = \tfrac32\mathbf{H}_0$, $\mathbf{M} = -\tfrac32\mathbf{H}_0$. 바깥의 장은 $\mathbf{B}_0$ 와 쌍극자 $\mathbf{m} = \tfrac43\pi R^3\mathbf{M}$ 의 장의 합이다. 적도($\hat{\mathbf{r}}\perp\mathbf{m}$, $r = R$)에서 쌍극자 장은 $-\dfrac{\mu_0\mathbf{m}}{4\pi R^3} = -\dfrac{\mu_0\mathbf{M}}{3} = +\dfrac12\mathbf{B}_0$ 이므로 전체 $\dfrac32B_0 = 0.15\ \mathrm{T}$ 이다.

**의미** (1) 철 구 안의 $M = 2.4\times10^5\ \mathrm{A/m}$ 는 포화($1.7\times10^6$)보다 작아 선형 근사가 아직 쓸 만하다. (3) 초전도체는 장을 밀어내 옆으로 돌리므로 적도의 장이 1.5배로 세어진다. 초전도체의 임계 자기장을 잴 때 시료 모양을 반드시 고려해야 하는 까닭이다. 극에서는 바깥 장의 수직 성분이 0이 되어($B^\perp$ 연속, 안은 0) 장선이 구를 비켜 간다.

<!-- 그림 요청: 두 칸 그림, 균일한 장 B₀(아래→위로 향하는 수직 평행선 9개)를 배경으로. (가) μ_r = 10인 구(반지름 1): 구 근처 장선이 구 안으로 모여 들어가 구 안에서 촘촘한 평행선(B_안 = 3μ_r/(μ_r+2) B₀ = 2.5 B₀), 구 위아래 바깥에서 다시 퍼짐. (나) 초전도체 구(μ_r = 0): 장선이 구를 비켜 돌아가고 구 안에는 장선 없음, 적도 양옆에서 장선이 촘촘(1.5 B₀ 표시), 극에서 장선이 표면에 닿지 않음. 장선은 밖에서 B = μ₀H = −μ₀∇W, W_밖 = −H₀ r cosθ + (C/r²) cosθ 로 계산: (가) C = (μ_r−1)/(μ_r+2) H₀R³, (나) C = −H₀R³/2. -->

<!-- 시뮬레이션 요청: 균일한 장 속의 선형 자성체 구. 조작 변수: 비투자율 μ_r (0 = 초전도체, 0.5, 1, 2, 10, 100, 1000; 로그 슬라이더), 표시 전환(B 장선 / H 장선 / M 화살표). 보여 줄 것: 구 안팎의 장선 모양, 구 안 B_안/B₀ = 3μ_r/(μ_r+2) 와 H_안/H₀ = 3/(μ_r+2) 의 수치, 적도·극 표면의 장 세기. 비교용으로 '유전체 구(ε_r)' 모드를 두어 E 장선이 H 장선과 같은 모양임을 보여 준다. 2D 단면이면 충분하다. -->

#### ✔ 바로 확인

1. 균일하게 자기화된 구 안의 $\mathbf{B}$ 와 $\mathbf{H}$ 를 $\mathbf{M}$ 으로 쓰시오.
2. (O/X) 투자율이 매우 큰 구를 균일한 장 $\mathbf{B}_0$ 속에 두면 구 안의 자기장이 $\mu_r\mathbf{B}_0$ 에 가까워진다.
3. 아주 얇은 판을 판에 수직으로 균일하게 자기화했다. 판 안의 $\mathbf{B}$ 는?

<details>
<summary>정답</summary>

1. $\mathbf{B} = \tfrac23\mu_0\mathbf{M}$, $\mathbf{H} = -\tfrac13\mathbf{M}$
2. X — $3\mu_r/(\mu_r+2) \to 3$ 이므로 최대 $3\mathbf{B}_0$ 이다.
3. 0 — $N = 1$ 이므로 $\mathbf{H} = -\mathbf{M}$, $\mathbf{B} = \mu_0(\mathbf{H}+\mathbf{M}) = 0$. 판 밖의 $B^\perp$ 도 0이므로 연속 조건과 맞는다.

</details>

### ⑧ 강자성체의 이력 곡선과 자구

#### 이력 곡선 읽기

자기화되지 않은 철 고리를 토로이드 코일 속에 넣고 전류를 늘리면($H = NI/2\pi s$, 예제 8) $B$ 는 처음에 천천히, 이어서 가파르게 늘다가 점점 완만해져 **포화**에 이른다(초기 자기화 곡선). 전류를 줄여 $H = 0$ 으로 돌아와도 $B$ 는 0으로 돌아가지 않고 **잔류 자기장** $B_r$ (remanence)이 남는다. $B$ 를 0으로 만들려면 반대 방향으로 $H = -H_c$ 를 걸어야 하며, 이 $H_c$ 를 **보자력**(coercivity)이라 한다. 반대쪽 포화까지 갔다가 다시 돌아오면 닫힌 고리, **이력 곡선**(hysteresis loop)이 그려진다.

<!-- 그림 요청: 강자성체의 B–H 이력 곡선. 가로축 H (A/m), 범위 −300~+300, 세로축 B (T), 범위 −1.8~+1.8. 원점에서 출발하는 초기 자기화 곡선(점선, S자 모양)이 H = 250에서 B = 1.6 (포화 근처, 점 a)에 닿음. 큰 고리(실선): a → H = 0에서 B_r = +1.2 (점 b) → H = −H_c = −80에서 B = 0 (점 c) → H = −250에서 B = −1.6 (점 d) → H = 0에서 B = −1.2 (점 e) → H = +80에서 B = 0 (점 f) → a. 화살표로 진행 방향(반시계)을 표시. 점 b에 "잔류 자기장 B_r", 점 c에 "보자력 −H_c", 고리 안쪽 넓이에 빗금과 "한 주기 손실 ∮H dB". 이 값들은 모식적 예시이다. -->

이력 곡선에서 다음을 읽는다.

| 읽는 양 | 뜻 | 쓰임 |
|---|---|---|
| 포화 자기장 $B_s$ ($\approx\mu_0M_s$) | 모든 자구가 한 방향으로 정렬했을 때 | 전동기·변압기 철심이 낼 수 있는 최대 자기장 |
| 잔류 자기장 $B_r$ | $H = 0$ 에서 남는 $B$ | 영구 자석의 세기 |
| 보자력 $H_c$ | $B$ 를 0으로 만드는 역방향 $H$ | 자기화를 지키는 '고집' — 연자성/경자성을 가름 |
| 고리의 넓이 $\oint H\,dB$ | 한 주기에 단위 부피당 열로 잃는 에너지 | 철심의 이력 손실 |
| 기울기 $dB/dH$ | 미분 투자율 | 작은 신호에 대한 응답 |

마지막 줄의 손실 식은 코일이 철심을 자기화하는 데 한 일 $dW = \mathbf{H}\cdot d\mathbf{B}$ (단위 부피당)에서 나온다. 이 관계는 패러데이 법칙이 필요하므로 「전자기 유도와 맥스웰 방정식」에서 유도한다. 강자성체의 '투자율' $\mu = B/H$ 는 상수가 아니라 $H$ 와 이력에 따라 수백에서 수십만까지 변하는 값이다.

| 구분 | 연자성 재료(soft) | 경자성 재료(hard) |
|---|---|---|
| 보자력 $H_c$ (약) | $1\sim100\ \mathrm{A/m}$ | $10^4\sim10^6\ \mathrm{A/m}$ |
| 이력 곡선 | 좁고 높다 | 넓고 네모나다 |
| 예 | 연철, 규소 강판, 퍼멀로이, 페라이트 코어 | 네오디뮴 자석($B_r \approx 1.2\sim1.4\ \mathrm{T}$), 페라이트 자석($B_r \approx 0.4\ \mathrm{T}$), 알니코 |
| 쓰임 | 변압기·전동기 철심, 전자석, 자기 차폐 | 영구 자석, (과거의) 자기 기록 매체 |

#### 예제 13 — 변압기 철심의 이력 손실

어떤 규소 강판의 이력 곡선이 $B_r \approx 1.2\ \mathrm{T}$, $H_c \approx 50\ \mathrm{A/m}$ 인 네모난 고리에 가깝다. (1) 한 주기의 손실을 단위 부피당 어림하시오. (2) $60\ \mathrm{Hz}$ 로 쓸 때 철심 $1\ \mathrm{kg}$ 당 손실 일률은? (밀도 $7650\ \mathrm{kg/m^3}$)

**풀이** (1) 고리를 가로 $2H_c$, 세로 $2B_r$ 인 직사각형으로 보면 $\oint H\,dB \approx 4B_rH_c = 4\times1.2\times50 = 240\ \mathrm{J/m^3}$.
(2) $P/V = 240\times60 = 1.44\times10^4\ \mathrm{W/m^3}$, 질량당 $1.44\times10^4/7650 = 1.9\ \mathrm{W/kg}$.

**점검** 실제 변압기 철심의 손실은 이력 손실과 맴돌이 전류 손실을 합해 $1\ \mathrm{W/kg}$ 안팎이다. 직사각형 근사는 실제 고리의 넓이를 다소 크게 잡는다. 100 kg 철심이면 수백 W가 쉬지 않고 열로 나가므로, 보자력이 작은 재료를 고르는 것이 에너지 절약의 핵심이다(STEP 6).

#### 자구 — 왜 생기고 어떻게 움직이나

강자성체의 원자 모멘트는 교환 상호작용(②) 때문에 이웃끼리 나란해지려 한다. 그렇다면 철 조각 전체가 하나의 방향으로 자기화되어야 할 것 같지만, 자기화되지 않은 철도 흔하다. 그 까닭은 균일하게 자기화된 덩어리가 **바깥과 안에 큰 자기장 에너지**를 만들기 때문이다. 장의 에너지 밀도는 $B^2/2\mu_0$ 이고(「전자기 유도와 맥스웰 방정식」), 균일하게 자기화된 물체가 스스로 만드는 장의 에너지는 $\tfrac12\mu_0NM^2V$ 이다(⑦의 반자기화 인자 $N$).

**크기 어림** 한 변 $1\ \mathrm{cm}$ 인 철 정육면체($N \approx 1/3$)가 포화 자기화된 채 하나의 자구라면 장의 에너지는 $\tfrac12\times(1.257\times10^{-6})\times\tfrac13\times(1.7\times10^6)^2\times10^{-6}\ \mathrm{m^3} \approx 0.6\ \mathrm{J}$ 이다. 반면 서로 다른 방향의 영역을 가르는 경계, 곧 **자벽**(domain wall)의 에너지는 철에서 약 $10^{-3}\ \mathrm{J/m^2}$ 크기여서, 정육면체를 가로지르는 자벽 하나의 값은 $10^{-3}\times10^{-4} = 10^{-7}\ \mathrm{J}$ 에 불과하다. 자벽 몇 개를 만들어 바깥 장을 크게 줄이는 편이 압도적으로 유리하다. 그래서 강자성체는 저절로 수 μm ~ mm 크기의 **자구**(magnetic domain)로 나뉘고, 표면에서 장선이 새어 나가지 않도록 삼각형 **닫힘 자구**까지 만든다.

자기화 과정은 자구의 변화로 설명된다.

1. **약한 장 — 자벽의 가역적 이동**: $\mathbf{H}$ 와 가까운 방향의 자구가 자벽을 밀어내며 커진다. 장을 끄면 되돌아온다(초기 투자율).
2. **중간 장 — 자벽의 비가역적 도약**: 결정 결함·불순물이 자벽을 붙잡았다가(고정, pinning) 장이 세지면 갑자기 놓아 준다. 이 도약이 이력과 손실의 원인이며, 코일에 연결한 스피커에서 '지직' 소리로 들린다(**바르크하우젠 효과**).
3. **센 장 — 자기화의 회전**: 자벽이 다 쓸려 나간 뒤 남은 자구의 자기화가 $\mathbf{H}$ 방향으로 돌아서며 포화에 이른다.

장을 꺼도 결함에 붙잡힌 자벽이 제자리로 돌아가지 않으므로 $B_r$ 이 남는다. 결함을 일부러 많이 넣은(또는 자구 하나 크기의 미세 입자로 만든) 재료가 경자성 재료이고, 결함을 없애 자벽이 쉽게 움직이게 한 재료가 연자성 재료이다. 퀴리 온도 위로 가열하면 자발 자기화 자체가 사라지므로, 식으면서 새로 생긴 자구는 제멋대로 향해 자석이 '지워진다'.

<!-- 그림 요청: 네 칸 모식도, 각 칸은 정사각형 강자성체 단면. (가) 하나의 자구: 전체가 위쪽 화살표, 바깥에 큰 쌍극자 장선(에너지 큼). (나) 위·아래 화살표 두 자구: 바깥 장선이 줄어듦. (다) 닫힘 자구: 왼쪽 위로, 오른쪽 아래로 향하는 큰 두 자구와 위쪽 삼각형 자구(오른쪽 방향)·아래쪽 삼각형 자구(왼쪽 방향)로 자기화가 시계 방향 고리를 이루고 바깥 장선 없음. (라) (다)에 오른쪽 방향 H를 걸었을 때 H와 나란한 위쪽 삼각형 자구가 커지고 H와 반대인 아래쪽 삼각형 자구가 줄어들며 자벽이 휘며 이동한 모습(점선은 원래 자벽 위치). 자벽은 굵은 선, 각 칸 아래에 짧은 설명. -->

<!-- 시뮬레이션 요청: 이력 곡선과 자구. 조작 변수: 걸어 주는 H의 진폭과 주기(사인꼴 또는 손으로 끌기), 재료 종류(연자성/경자성 — 자벽 고정 세기 조절), 온도(퀴리 온도에 가까워지면 M_s 감소, 넘으면 상자성). 보여 줄 것: 오른쪽에 B–H(또는 M–H) 곡선이 실시간으로 그려지고, 왼쪽에 2D 격자 자구 그림에서 자벽이 움직이고 걸렸다가 도약하는 모습. B_r, H_c, 고리 넓이(손실)를 수치로 표시. 2D면 충분하다. -->

#### ✔ 바로 확인

1. 빈칸: 이력 곡선에서 $H = 0$ 일 때 남는 자기장을 (    ), $B$ 를 0으로 만드는 역방향 $H$ 의 크기를 (    )이라 한다.
2. 변압기 철심에는 보자력이 (큰 / 작은) 재료가 알맞다.
3. (O/X) 자기화되지 않은 철 조각 속에서는 원자 모멘트들이 제멋대로 향해 있다.
4. 강자성체가 자구로 나뉘는 까닭을 에너지로 한 문장 설명하시오.

<details>
<summary>정답</summary>

1. 잔류 자기장($B_r$), 보자력($H_c$)
2. 작은 — 고리가 좁아 한 주기의 손실 $\oint H\,dB$ 가 작다.
3. X — 각 자구 안에서는 포화 자기화로 정렬해 있고, 자구끼리 방향이 달라 전체 자기화가 0에 가까울 뿐이다.
4. 자벽을 만드는 데 드는 에너지보다 바깥으로 새는 자기장의 에너지를 줄여서 얻는 이득이 훨씬 크기 때문이다.

</details>

### ⑨ 자기 회로와 영구 자석 (맛보기)

#### 간극이 있는 전자석

투자율이 큰 철심은 장선을 거의 다 붙잡아 둔다(⑤). 그래서 철심을 따라 도는 **자기 선속** $\Phi = BA$ 는 전선 속의 전류처럼 경로를 따라 거의 일정하다. 단면적 $A$, 길이 $L$, 비투자율 $\mu_r$ 인 철심 고리에 폭 $g$ 의 공기 간극이 있고, 감은 수 $N$ 인 코일에 전류 $I$ 가 흐른다고 하자. 간극이 좁아 간극의 단면적도 $A$ 로 보면, $B^\perp$ 연속에서 철심과 간극의 $B$ 가 같다. 앙페르 법칙을 철심을 따라 한 바퀴 쓰면

$$
\begin{aligned}
&\oint\mathbf{H}\cdot d\mathbf{l} = \frac{B}{\mu_r\mu_0}L + \frac{B}{\mu_0}g = NI \\
&\Rightarrow\quad B = \frac{\mu_0NI}{L/\mu_r + g}
\end{aligned}
$$

이다. 선속으로 쓰면 $\Phi = \dfrac{NI}{\mathcal{R}_\text{철} + \mathcal{R}_\text{간극}}$, $\mathcal{R} = \dfrac{l}{\mu A}$ 로, 전기 회로의 옴 법칙과 같은 꼴이다.

| 전기 회로 | 자기 회로 |
|---|---|
| 기전력 $\mathcal{E}$ | 기자력 $NI$ |
| 전류 $I$ | 자기 선속 $\Phi$ |
| 저항 $R = l/\sigma A$ | 자기 저항 $\mathcal{R} = l/\mu A$ |
| 직렬 연결: 저항의 합 | 철심과 간극: 자기 저항의 합 |

다만 자기 회로는 근사이다. 도체와 절연체의 전기 전도도 비는 $10^{20}$ 이 넘지만, 철과 공기의 투자율 비는 $10^3\sim10^5$ 에 불과해 선속이 철심 밖으로 조금씩 샌다(누설 선속). 또 철의 $\mu_r$ 은 $B$ 에 따라 변한다(⑧).

#### 예제 14 — 간극이 있는 전자석

평균 길이 $L = 0.30\ \mathrm{m}$, $\mu_r = 2000$ 인 철심에 폭 $g = 1.0\ \mathrm{mm}$ 의 간극이 있다. 감은 수 $N = 500$, 전류 $I = 1.0\ \mathrm{A}$ 일 때 간극의 자기장을 구하고, 자기 저항의 몇 %가 간극에 있는지 구하시오.

**풀이**

$$
\begin{aligned}
B &= \frac{(4\pi\times10^{-7})(500)(1.0)}{0.30/2000 + 1.0\times10^{-3}} \\
&= \frac{6.28\times10^{-4}}{1.15\times10^{-3}} = 0.55\ \mathrm{T}
\end{aligned}
$$

간극이 차지하는 비율은 $1.0\times10^{-3}/1.15\times10^{-3} = 87\ \%$ 이다.

**점검** 길이로는 철심의 $1/300$ 인 간극이 자기 저항의 대부분을 차지한다. 간극이 없다면 식은 $4.2\ \mathrm{T}$ 를 주지만 철은 약 $2\ \mathrm{T}$ 에서 포화하므로 그 값은 나올 수 없다. 간극은 자기장을 꺼내 쓰는 자리이면서 동시에 철심이 포화하지 않게 막아 주는 역할도 한다.

#### 영구 자석과 부하선

이번에는 코일 대신 길이 $L_m$ 인 영구 자석이 간극 $g$ 를 만든다(단면적은 같다고 하자). 자유 전류가 없으므로 $H_mL_m + H_gg = 0$, 곧 $H_m = -\dfrac{g}{L_m}\dfrac{B}{\mu_0}$ 이다. 자석 속의 $\mathbf{H}$ 는 $\mathbf{B}$ 와 **반대** 방향, 이력 곡선의 제2사분면(반자기화 곡선)에서 작동한다. 동작점은 재료의 반자기화 곡선과 이 직선(**부하선**)

$$
B = -\mu_0\frac{L_m}{g}H_m
$$

의 교점이다. 네오디뮴 자석의 반자기화 곡선은 거의 직선 $B \approx B_r + \mu_0H$ 이므로 교점은 $B = \dfrac{B_r}{1 + g/L_m}$ 이다. 간극에 저장되는 장의 에너지는 자석 부피당 $\lvert BH\rvert$ 에 비례하므로, 같은 간극을 만드는 데 필요한 자석의 부피는 $\lvert BH\rvert$ 가 클수록 작다. 그 최댓값 $(BH)_\text{max}$ (**최대 에너지 곱**)이 영구 자석의 성능 지표이며, 직선 반자기화 곡선에서는 $B = B_r/2$ 일 때 $(BH)_\text{max} = B_r^2/4\mu_0$ 이다.

<!-- 그림 요청: 영구 자석의 제2사분면 반자기화 곡선과 부하선. 가로축 H (kA/m), 범위 −1100~0, 세로축 B (T), 범위 0~1.4. 반자기화 직선 B = 1.3 + μ₀H (H = −1035 kA/m에서 B = 0); 원점을 지나는 부하선 두 개: (가) L_m/g = 5 → B = −μ₀·5·H (교점 B = 1.083 T, H = −172 kA/m), (나) L_m/g = 1 → B = −μ₀H (교점 B = 0.65 T, H = −517 kA/m). 교점을 점으로 표시하고 (나)의 교점 옆에 "(BH)_max = 336 kJ/m³". 오른쪽 위 작은 삽입 그림: 자석(길이 L_m)과 철 요크, 간극 g의 개략도. -->

#### 예제 15 — 네오디뮴 자석이 만드는 간극 자기장

$B_r = 1.3\ \mathrm{T}$ 인 네오디뮴 자석(반자기화 곡선 $B = B_r + \mu_0H$)의 길이가 $L_m = 5.0\ \mathrm{mm}$, 간극이 $g = 1.0\ \mathrm{mm}$ 이다(철 요크의 자기 저항과 누설은 무시). (1) 간극의 $B$ 와 자석 속의 $H_m$. (2) 이 재료의 $(BH)_\text{max}$ 와 그것을 얻는 $L_m/g$.

**풀이** (1) $B = \dfrac{1.3}{1 + 1.0/5.0} = 1.08\ \mathrm{T}$, $H_m = -\dfrac{g}{L_m}\dfrac{B}{\mu_0} = -\dfrac{1}{5}\times\dfrac{1.083}{1.257\times10^{-6}} = -1.7\times10^5\ \mathrm{A/m}$.
(2) $(BH)_\text{max} = \dfrac{B_r^2}{4\mu_0} = \dfrac{1.69}{4\times1.257\times10^{-6}} = 3.4\times10^5\ \mathrm{J/m^3}$ ($336\ \mathrm{kJ/m^3}$), $B = B_r/2$ 가 되는 $L_m/g = 1$.

**의미** (1)의 $\lvert BH\rvert = 1.9\times10^5\ \mathrm{J/m^3}$ 는 최댓값의 약 56 %이다. 자석을 간극과 같은 길이로 줄이면 간극 자기장은 $0.65\ \mathrm{T}$ 로 약해지지만 자석 재료는 가장 효율적으로 쓰인다. 실제 네오디뮴 자석의 $(BH)_\text{max}$ 는 약 $200\sim440\ \mathrm{kJ/m^3}$ 이다. 자석 속의 $\lvert H_m\rvert$ 가 보자력에 가까워지면 자석이 스스로 지워지므로, 경자성 재료의 큰 보자력이 필수이다.

#### ✔ 바로 확인

1. 자기 회로에서 전기 회로의 저항에 해당하는 양과 그 식을 쓰시오.
2. (O/X) 간극이 있는 전자석에서 철심의 투자율을 두 배로 늘리면 간극 자기장이 거의 두 배가 된다.
3. 영구 자석이 간극에 자기장을 만들 때 자석 속의 $\mathbf{H}$ 는 $\mathbf{B}$ 와 같은 방향인가?

<details>
<summary>정답</summary>

1. 자기 저항 $\mathcal{R} = l/\mu A$
2. X — 자기 저항의 대부분이 간극에 있으므로 거의 변하지 않는다(예제 14: $L/\mu_r$ 항은 13 %뿐).
3. 아니다 — 자유 전류가 없어 $\oint\mathbf{H}\cdot d\mathbf{l} = 0$ 이므로, 간극의 $\mathbf{H}$ 와 반대 방향(반자기화 상태)이다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| "$\mathbf{H}$ 가 진짜 자기장이고 $\mathbf{B}$ 는 물질이 만든 결과이다" | 전하가 받는 힘 $q\mathbf{v}\times\mathbf{B}$ 와 $\nabla\cdot\mathbf{B} = 0$ 에 들어가는 것은 $\mathbf{B}$ 이다 | $\mathbf{B}$ 가 근본 장, $\mathbf{H}$ 는 자유 전류만 보려고 만든 **보조장**이다 |
| "$\nabla\cdot\mathbf{H}$ 는 언제나 0이다" | $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 이다 | 자기화가 표면에서 끊기는 곳(막대자석 끝면)에 $\mathbf{H}$ 의 원천이 있다. 그래서 $\mathbf{H}$ 는 $\mathbf{J}_f$ 만으로 정해지지 않는다 |
| "영구 자석 속의 $\mathbf{H}$ 는 $\mathbf{M}$ 과 같은 방향이다" | 자유 전류가 없으면 $\oint\mathbf{H}\cdot d\mathbf{l} = 0$ 이고, 바깥에서 N→S 로 가는 $\mathbf{H}$ 는 안에서 되돌아와야 한다 | 자석 속 $\mathbf{H}$ 는 반자기화 장으로 $\mathbf{M}$ 과 **반대**, $\mathbf{B}$ 는 $\mathbf{M}$ 과 같은 방향 |
| "속박 전류는 계산용 가상 전류이다" | 원자 속 전자의 궤도·스핀이 만드는 원자 전류의 평균이다 | 자기장을 만드는 능력은 자유 전류와 똑같다. 가상의 것은 '자기 전하' $\rho_M$, $\sigma_M$ 쪽이다 |
| "반자성은 특별한 물질(비스무트, 초전도체)만의 성질이다" | 라모어 회전은 모든 전자 궤도에 생긴다 | 모든 물질이 반자성 기여를 가지며, 영구 모멘트가 있으면 상자성이 그것을 가릴 뿐이다 |
| "투자율이 큰 물체일수록 안의 자기장을 얼마든지 키울 수 있다" | 반자기화 장이 자기화를 거스른다 | 균일한 장 속 구는 $\mu_r\to\infty$ 에서도 $3B_0$ 가 한계. 장을 키우려면 긴 모양(작은 $N$)이나 닫힌 고리가 필요하다 |
| "퀴리 온도 위에서는 원자의 자기 모멘트가 사라진다" | 원자 모멘트는 그대로 있고 **정렬**이 사라진다 | $T_\mathrm{C}$ 위의 철은 상자성체로, 퀴리 법칙과 비슷한 $1/(T - T_\mathrm{C})$ 꼴 감수율을 보인다(「고체의 자성」) |
| "$\mathbf{M} = \chi_m\mathbf{H}$ 는 $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$ 와 같은 꼴이다" | $\mathbf{P}$ 는 근본 장 $\mathbf{E}$ 에, $\mathbf{M}$ 은 보조장 $\mathbf{H}$ 에 비례시킨 관례의 차이가 있다 | 작은 $\chi_m$ 에서는 차이가 없지만, 대응 관계를 따질 때(④ 표) 섞지 말아야 한다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 고전적 그림이 어디에서 한계에 부딪히는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 고체물리학 「고체의 자성」 | 훈트 규칙과 랑데 $g$ 인자, 파울리 상자성, 교환 상호작용과 평균장 이론, 스핀파 |
| 통계역학 | 이징 모형과 상전이, 임계 지수, 재규격화군 |
| 응집 물질 물리 | 자기 이방성, 자벽 동역학, 스커미온, 양자 스핀 액체 |
| 초전도 | 런던 방정식과 침투 깊이, 제1종·제2종 초전도체와 소용돌이 |
| 스핀트로닉스·자기 공학 | 거대 자기 저항, 스핀 전달 토크, MRAM |
| 고급 전자기학 | 가우스 단위계의 맥스웰 방정식($\mathbf{H}$ 와 $\mathbf{B}$ 가 같은 단위), 텐서 투자율 |

### 맛보기 ① 보어–판레이우언 정리 — 고전 물리학에는 자성이 없다

②에서 반자성과 상자성을 '고전적 그림'으로 설명했지만, 엄밀한 고전 통계역학은 놀라운 결론을 준다. 열평형 상태의 고전적 전하 계에서 분배 함수는 자기장에 의존하지 않는다. 해밀토니안에서 자기장은 $\mathbf{p} - q\mathbf{A}$ 의 꼴로만 들어가므로, 운동량 적분 변수를 $\mathbf{p}' = \mathbf{p} - q\mathbf{A}$ 로 바꾸면 $\mathbf{A}$ 가 사라지기 때문이다. 따라서 평형 자기화는 언제나 0이다(**보어–판레이우언 정리**). 반자성의 고전적 계산은 '궤도 반지름이 고정되어 있다'는, 사실상 양자화를 몰래 들여온 가정에 기대고 있고, 상자성의 랑주뱅 계산은 '크기가 고정된 영구 모멘트'라는 양자적 대상(스핀, 양자화된 궤도)을 처음부터 가정했다. 자유 전자 기체에서는 경계면에서 튕기며 거꾸로 도는 궤도의 전류가 내부 궤도들의 반자성 전류를 정확히 지운다는 것도 알려져 있다. 자성은 본질적으로 양자역학적 현상이며, 이 단원의 식은 그 결과를 고전적 언어로 옮긴 유효 이론이다.

### 맛보기 ② 런던 방정식 — 초전도체는 왜 장을 밀어내나

⑦에서 초전도체를 $\chi_m = -1$ 인 매질로 보았다. 실제로는 표면의 얇은 층에 흐르는 초전류가 장을 가린다. 런던 형제는 초전도 전자 밀도 $n_s$ 에 대해 $\nabla\times\mathbf{J}_s = -\dfrac{n_se^2}{m_\mathrm{e}}\mathbf{B}$ 를 제안했고, 앙페르 법칙과 결합하면 $\nabla^2\mathbf{B} = \mathbf{B}/\lambda_L^2$, $\lambda_L = \sqrt{m_\mathrm{e}/\mu_0n_se^2}$ 를 얻는다. 장은 표면에서 $e^{-x/\lambda_L}$ 로 줄어들며 $\lambda_L$ 은 수십 nm 이다. 이 단원의 '완전 반자성 구'는 $\lambda_L \ll R$ 인 극한이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 원자 모멘트 | 전류 고리, $\mu_\mathrm{B}$ 단위 | 스핀–궤도 결합, 결정장, 랑데 $g$ 인자 |
| 상자성 | 랑주뱅 함수, 퀴리 법칙 | 브릴루앙 함수, 반 블렉 상자성, 파울리 상자성 |
| 강자성 | 자발 자기화를 현상으로 받아들임 | 교환 상호작용, 평균장·이징 모형, 임계 현상 |
| 자구 | 에너지 어림, 자벽 이동 | 미세 자기학(란다우–리프시츠–길버트 방정식) 수치 모사 |
| 매질 | 등방 선형 $\mu$ | 이방성(텐서 $\mu_{ij}$), 진동수 의존 $\mu(\omega)$, 자기 공명 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. MRI — 초전도 자석과 상자성 조영제

- **원리** 양성자 스핀의 라모어 세차(예제 3), 상자성 이온의 큰 자기 모멘트(②).
- **어디에 쓰이나** 병원의 MRI는 초전도 코일로 $1.5\sim3\ \mathrm{T}$ 의 균일한 장을 만들고 $64\sim128\ \mathrm{MHz}$ 의 라디오파로 양성자를 흔든다. 홀전자 7개를 가진 $\mathrm{Gd^{3+}}$ 착물(조영제)은 주변 물 분자의 양성자가 원래 상태로 돌아가는 시간을 크게 줄여 영상의 대비를 높인다. 강자성 금속 물체가 MRI 실 안에서 위험한 까닭은 $\nabla(\mathbf{m}\cdot\mathbf{B})$ 의 힘이 큰 자석 입구에서 엄청나게 커지기 때문이다.

### 사례 2. 변압기와 전동기의 철심 — 손실과의 싸움

- **원리** 연자성 재료의 좁은 이력 곡선(⑧, 예제 13), 자기 회로(⑨).
- **어디에 쓰이나** 전력망의 변압기는 결정 방향을 자기화가 쉬운 축으로 맞춘 방향성 규소 강판이나 비정질 합금을 얇게 겹쳐 철심을 만든다. 얇게 겹치는 것은 맴돌이 전류를 줄이려는 것이고(「전자기 유도와 맥스웰 방정식」), 비정질 합금은 결정 경계가 없어 자벽이 잘 움직여 이력 손실이 작다. 세계의 모든 변압기 손실을 합하면 상당한 전력이므로 철심 재료의 개선은 곧 에너지 절약이다.

### 사례 3. 네오디뮴 자석 — 전기차와 풍력 발전기

- **원리** 큰 $B_r$ 와 보자력, 최대 에너지 곱(예제 15).
- **어디에 쓰이나** Nd–Fe–B 자석은 $(BH)_\text{max}$ 가 페라이트 자석의 열 배 가까이 되어, 같은 출력의 전동기를 훨씬 작고 가볍게 만든다. 다만 온도가 오르면 보자력이 떨어지므로 고온용에는 디스프로슘 같은 희토류를 더하는데, 그 자원 문제 때문에 희토류를 덜 쓰는 자석 연구가 활발하다.

### 사례 4. 자기 차폐 — 뇌의 자기장을 재는 방

- **원리** 고투자율 물질에서 장선이 굴절해 재료 속으로 우회(⑤).
- **어디에 쓰이나** 뇌의 신경 전류가 만드는 자기장은 $10^{-13}\ \mathrm{T}$ 정도로 지구 자기장의 수억분의 1이다. 이를 재는 뇌자도(MEG) 장치는 퍼멀로이 같은 고투자율 합금을 여러 겹 두른 방에 설치한다. 정밀 전자 현미경, 원자 시계, 기초 물리 실험도 같은 원리로 차폐한다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 자성 재료 연구원 | 영구 자석·연자성 재료·자기 기록 매체 개발 | 물리학과, 신소재공학과 |
| 전기 기기 설계 엔지니어 | 전동기·변압기·발전기의 자기 회로 설계와 손실 해석 | 전기공학과, 기계공학과 |
| 의료 영상 물리학자 | MRI 장치의 자석·코일 설계, 조영제 연구 | 물리학과, 의공학과 |
| 응집 물질 물리학자 | 새로운 자성 상태(스핀 액체, 스커미온) 탐구 | 물리학과 |
| 스핀트로닉스 소자 엔지니어 | 자기 메모리(MRAM), 자기 센서 개발 | 전자공학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 막대자석의 자기장과 반자기화 — 속박 전류로 계산하기

**목표** 균일하게 자기화된 원통의 속박 전류가 솔레노이드와 같다는 사실(예제 7)로 유한한 막대자석의 축 위 자기장을 계산하고, 모양에 따라 반자기화 장이 어떻게 달라지는지 확인한다.

**준비물** python(numpy, matplotlib) 또는 스프레드시트

**과정**
1. 반지름 $R$, 길이 $L$, 자기화 $M$ 인 원통의 옆면 전류 $K_b = M$ 은 단위 길이당 $nI = M$ 인 유한 솔레노이드이다. 원통 중심을 원점으로 할 때 축 위의 자기장은 다음과 같다(일반물리학의 원형 고리 자기장을 $z'$ 에 대해 적분한 결과).

$$
\begin{aligned}
B_z(z) = \frac{\mu_0M}{2}\bigg[&\frac{z + L/2}{\sqrt{(z+L/2)^2 + R^2}} \\
&- \frac{z - L/2}{\sqrt{(z-L/2)^2 + R^2}}\bigg]
\end{aligned}
$$

2. $M = 1.0\times10^6\ \mathrm{A/m}$, $R = 5\ \mathrm{mm}$ 로 두고, $L/2R = 0.1,\ 0.5,\ 1,\ 2,\ 5,\ 10$ 에 대해 $-3L \le z \le 3L$ 에서 $B_z(z)$ 를 그린다.
3. 각 경우 중심($z = 0$)의 $B$ 와 $H = B/\mu_0 - M$ 을 계산하고, '축 위 반자기화 인자' $N_\text{중심} = -H/M$ 을 구한다.
4. 자석 밖 먼 곳($z \gg L$)에서 $B_z$ 를 쌍극자 장 $\dfrac{\mu_0}{4\pi}\dfrac{2m}{z^3}$ ($m = M\pi R^2L$)과 비교한다.

```python
import numpy as np
mu0, M, R = 4e-7*np.pi, 1.0e6, 5e-3
def Bz(z, L):
    a, b = z + L/2, z - L/2
    return mu0*M/2*(a/np.sqrt(a**2 + R**2) - b/np.sqrt(b**2 + R**2))
for ratio in [0.1, 0.5, 1, 2, 5, 10]:
    L = ratio*2*R
    B0 = Bz(0.0, L)
    print(ratio, round(B0, 3), round(1 - B0/(mu0*M), 3))
```

**결과 기록**

| $L/2R$ | 중심 $B$ (T) | 중심 $H$ (A/m) | $N_\text{중심}$ | $z = 5L$ 에서 $B$ / 쌍극자 근사 |
|---|---|---|---|---|
| 0.1 | | | | |
| 0.5 | | | | |
| 1 | | | | |
| 2 | | | | |
| 5 | | | | |
| 10 | | | | |

**생각해 보기**
1. $L/2R \to \infty$ 와 $L/2R \to 0$ 에서 $N_\text{중심}$ 이 ⑦의 표(긴 막대 0, 얇은 판 1)와 맞는지 확인하자.
2. $L/2R = 1$ 인 원통의 $N_\text{중심}$ 을 구의 $1/3$ 과 비교하자. 원통 안의 $\mathbf{H}$ 가 균일하지 않다는 것을 $z$ 에 따른 $H$ 그래프로 확인해 보자.
3. 네오디뮴 자석의 보자력이 약 $10^6\ \mathrm{A/m}$ 라면, 어떤 모양의 자석에서 반자기화 장이 보자력에 가까워져 위험한가?

### 활동 B. (실험) 스마트폰 자기 센서로 네오디뮴 자석의 자기 모멘트와 자기화 재기

**목표** 작은 자석이 만드는 축 위 자기장이 거리의 세제곱에 반비례함을 확인하고, 기울기에서 자기 모멘트 $m$ 을, 부피로 나누어 자기화 $M$ 과 $\mu_0M$ 을 구해 판매자가 밝힌 잔류 자기장과 비교한다.

**준비물** 원통형 네오디뮴 자석(지름·두께 수 mm), 스마트폰(자기장 센서 앱), 자, 플라스틱 받침과 나무 막대(쇠붙이 없는 책상), 버니어 캘리퍼스

**과정**
1. 휴대폰의 자기 센서 위치를 찾는다(작은 쇠 클립을 움직이며 값이 가장 크게 변하는 곳).
2. 자석이 없을 때 세 성분의 값(지구 자기장과 주변 바탕)을 기록하고 이후 측정값에서 뺀다.
3. 자석의 축이 센서를 향하도록 나무 막대 위에 놓고, 센서와 자석 중심 사이의 거리 $z$ 를 $4\sim15\ \mathrm{cm}$ 에서 1 cm 간격으로 바꾸며 축 방향 자기장 $B$ 를 기록한다(센서가 포화되면 더 멀리서 시작한다).
4. $\log B$ 와 $\log z$ 를 그려 기울기가 약 −3 인지 확인한다. $B$ 와 $1/z^3$ 를 그린 직선의 기울기 $k$ 에서 $m = 2\pi k/\mu_0$ 를 구한다($B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{z^3}$).
5. 자석의 부피 $V$ 를 재어 $M = m/V$, $\mu_0M$ 을 계산한다.

**결과 기록**

| $z$ (cm) | $B$ (μT, 바탕 뺌) | $1/z^3$ ($\mathrm{m^{-3}}$) | 비고 |
|---|---|---|---|
| 4 | | | |
| 5 | | | |
| ⋮ | | | |
| 15 | | | |

**생각해 보기**
1. 가까운 거리에서 측정값이 쌍극자 근사에서 벗어나는 까닭을 활동 A의 식으로 설명해 보자. 몇 배 거리부터 쌍극자 근사가 1 % 안에 드는가?
2. 구한 $\mu_0M$ 이 판매자가 밝힌 $B_r$ 와 같아야 하는 까닭은 무엇인가? (힌트: 자석이 스스로의 반자기화 장 속에 있어도 네오디뮴 자석의 $M$ 은 거의 변하지 않는다.)
3. 센서 위치의 불확도 $\pm2\ \mathrm{mm}$ 는 $z = 5\ \mathrm{cm}$ 에서 $B$ 에 몇 %의 오차를 주는가?

> [!WARNING]
> **안전 수칙** 네오디뮴 자석 두 개나 자석과 쇠붙이 사이에 손가락이 끼면 다칠 수 있으므로 자석을 한 개씩 다루고 서로 멀리 둔다. 자석은 부서지기 쉬워 부딪치면 날카로운 조각이 튈 수 있으니 보안경을 쓴다. 심장 박동기 등 의료 기기를 쓰는 사람 가까이에서는 실험하지 않는다. 카드·기계식 시계·하드 디스크에 가까이 두지 않으며, 휴대폰에 자석을 직접 붙이지 않는다. 어린이가 삼키지 않도록 보관한다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음 물질을 반자성·상자성·강자성으로 분류하고, 감수율의 부호와 온도 의존을 쓰시오.
(가) 구리 (나) 산소 기체 (다) 니켈(상온) (라) $1000\ \mathrm{K}$ 의 니켈 (마) 물

<details>
<summary>정답 및 해설</summary>

**정답** 반자성: (가), (마) / 상자성: (나), (라) / 강자성: (다)

반자성은 $\chi_m < 0$ 이고 온도와 거의 무관하다. 상자성은 $\chi_m > 0$, 퀴리 법칙에 따라 $1/T$ 로 줄어든다. 니켈은 퀴리 온도(약 627 K) 아래에서 강자성이고, 1000 K 에서는 정렬이 사라진 상자성체이다. 산소 분자는 홀전자 2개를 가진다(예제 5).

</details>

**2.** 반지름 $5.0\ \mathrm{mm}$, 길이 $2.0\ \mathrm{cm}$ 인 원통형 자석이 축 방향으로 균일한 자기화 $M = 1.0\times10^6\ \mathrm{A/m}$ 를 가진다. (1) 부피 속박 전류와 표면 속박 전류를 구하시오. (2) 옆면을 감아 도는 속박 전류의 합은 몇 A인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathbf{J}_b = 0$, 옆면 $\mathbf{K}_b = M\hat{\boldsymbol{\phi}}$ ($1.0\times10^6\ \mathrm{A/m}$), 끝면 0 (2) $2.0\times10^4\ \mathrm{A}$

(1) $\mathbf{M}$ 이 균일하므로 $\nabla\times\mathbf{M} = 0$. 옆면은 $\hat{\mathbf{n}} = \hat{\mathbf{s}}$ 이므로 $\mathbf{K}_b = M\hat{\mathbf{z}}\times\hat{\mathbf{s}} = M\hat{\boldsymbol{\phi}}$, 끝면은 $\hat{\mathbf{n}}\parallel\mathbf{M}$ 이라 0.
(2) $K_bL = 1.0\times10^6\times0.020 = 2.0\times10^4\ \mathrm{A}$. 손톱만 한 자석이 2만 암페어·회의 솔레노이드와 같다.

</details>

**3.** 감은 수 400, 평균 반지름 $0.10\ \mathrm{m}$ 인 토로이드에 $0.50\ \mathrm{A}$ 가 흐르고, 속은 $\mu_r = 600$ 인 선형 물질로 채워져 있다(단면은 작다). $H$, $B$, $M$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $H = 318\ \mathrm{A/m}$, $B = 0.24\ \mathrm{T}$, $M = 1.9\times10^5\ \mathrm{A/m}$

$H = NI/2\pi s = 200/(2\pi\times0.10) = 318\ \mathrm{A/m}$ (물질과 무관). $B = \mu_r\mu_0H = 600\times1.257\times10^{-6}\times318 = 0.240\ \mathrm{T}$. $M = \chi_mH = 599\times318 = 1.9\times10^5\ \mathrm{A/m}$. $B$ 의 대부분(599/600)이 물질의 자기화에서 나온다.

</details>

**4.** 자기 모멘트 $0.20\ \mathrm{A\cdot m^2}$ 인 작은 자석이 $0.50\ \mathrm{T}$ 의 균일한 장과 $60^\circ$ 를 이룬다. (1) 토크의 크기 (2) 퍼텐셜 에너지 (3) 장과 나란한 방향에서 반대 방향으로 천천히 돌리는 데 드는 일 (4) 이 자석이 받는 알짜 힘을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.087\ \mathrm{N\cdot m}$ (2) $-0.050\ \mathrm{J}$ (3) $0.20\ \mathrm{J}$ (4) 0

(1) $N = mB\sin60^\circ = 0.0866\ \mathrm{N\cdot m}$ (2) $U = -mB\cos60^\circ = -0.050\ \mathrm{J}$ (3) $U(180^\circ) - U(0^\circ) = 2mB = 0.20\ \mathrm{J}$ (4) 장이 균일하므로 $\nabla(\mathbf{m}\cdot\mathbf{B}) = 0$.

</details>

**5.** 아래 그림처럼 $\mu_r = 500$ 인 철의 평평한 표면 안쪽에서 자기장 $B_1 = 1.0\ \mathrm{T}$ 가 표면의 법선과 $80^\circ$ 를 이룬다. 표면에 자유 전류는 없다. 표면 바로 바깥(공기)의 자기장의 크기와 법선과 이루는 각을 구하시오.

<!-- 그림 요청: 수평 경계면 아래 철(μ_r = 500, 회색), 위 공기. 철 속 자기장 B₁ = 1.0 T 화살표가 법선(점선)과 80°를 이루며 경계에 닿음. 공기 쪽은 물음표가 붙은 화살표(방향을 정하지 않은 채 짧게)만 그린다. -->

<details>
<summary>정답 및 해설</summary>

**정답** 약 $0.17\ \mathrm{T}$, 법선과 약 $0.65^\circ$

$B^\perp$ 연속: $B_2^\perp = 1.0\cos80^\circ = 0.174\ \mathrm{T}$. $H^\parallel$ 연속: $B_2^\parallel = \mu_0H_1^\parallel = B_1\sin80^\circ/500 = 1.97\times10^{-3}\ \mathrm{T}$. 따라서 $B_2 = \sqrt{0.174^2 + 0.00197^2} = 0.174\ \mathrm{T}$, $\tan\theta_2 = 0.00197/0.174$, $\theta_2 = 0.65^\circ$. 같은 결과를 $\tan\theta_2 = \tan80^\circ/500$ 으로도 얻는다.

</details>

### 응용

**6.** 반지름 $5.0\ \mathrm{mm}$ 인 네오디뮴 공이 균일한 자기화 $M = 1.0\times10^6\ \mathrm{A/m}$ 를 가진다. (1) 공 안의 $B$ 와 $H$ (2) 공의 자기 모멘트 (3) 공의 중심에서 축 위로 $1.0\ \mathrm{cm}$ 떨어진 점의 자기장 (4) 북극 표면 바로 바깥의 자기장을 구하고, 경계 조건으로 결과를 점검하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $B = 0.84\ \mathrm{T}$, $H = -3.3\times10^5\ \mathrm{A/m}$ (2) $0.52\ \mathrm{A\cdot m^2}$ (3) $0.10\ \mathrm{T}$ (4) $0.84\ \mathrm{T}$

(1) $B = \tfrac23\mu_0M = 0.838\ \mathrm{T}$, $H = -M/3$ (방향은 $\mathbf{M}$ 과 반대).
(2) $m = \tfrac43\pi R^3M = \tfrac43\pi(5.0\times10^{-3})^3\times10^6 = 0.524\ \mathrm{A\cdot m^2}$.
(3) 축 위 쌍극자 장(정확함): $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3} = 10^{-7}\times\dfrac{2\times0.524}{(0.010)^3} = 0.105\ \mathrm{T}$.
(4) $r = R$ 이면 $\dfrac{\mu_0}{4\pi}\dfrac{2m}{R^3} = \tfrac23\mu_0M = 0.838\ \mathrm{T}$. 북극에서 법선은 $\hat{\mathbf{z}}$ 이므로 이 값은 $B^\perp$ 이고, 안쪽 $B^\perp = 0.838\ \mathrm{T}$ 와 같아 $B^\perp$ 연속 조건을 만족한다.

</details>

**7.** 어떤 상자성 염($\mathrm{Mn^{2+}}$ 이온, $m = 5.9\,\mu_\mathrm{B}$)의 감수율이 $300\ \mathrm{K}$ 에서 $3.0\times10^{-4}$ 이다. (1) $4.2\ \mathrm{K}$ 에서 퀴리 법칙이 주는 감수율 (2) 이온의 수 밀도 (3) $4.2\ \mathrm{K}$, $5.0\ \mathrm{T}$ 에서 $x = mB/k_\mathrm{B}T$ 를 구하고 (1)의 예측을 그대로 쓸 수 있는지 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2.1\times10^{-2}$ (2) $9.9\times10^{26}\ \mathrm{m^{-3}}$ (3) $x \approx 4.7$, 쓸 수 없다.

(1) $\chi \propto 1/T$: $3.0\times10^{-4}\times300/4.2 = 0.021$.
(2) $n = \dfrac{3k_\mathrm{B}T\chi}{\mu_0m^2} = \dfrac{3\times1.381\times10^{-23}\times300\times3.0\times10^{-4}}{1.257\times10^{-6}\times(5.47\times10^{-23})^2} = 9.9\times10^{26}\ \mathrm{m^{-3}}$.
(3) $x = \dfrac{5.47\times10^{-23}\times5.0}{1.381\times10^{-23}\times4.2} = 4.7$. $x \ll 1$ 이 아니므로 퀴리 법칙(선형 응답)이 깨지고 자기화가 포화에 가까워진다($\mathcal{L}(4.7) \approx 0.79$). 이 영역에서는 감수율보다 $M(B)$ 곡선 전체를 다뤄야 한다(양자적으로는 브릴루앙 함수).

</details>

**8.** 동축 케이블의 안쪽 도체(반지름 $a$)와 바깥 도체(안쪽 반지름 $b$, 두께 무시) 사이가 감수율 $\chi_m$ 인 선형 물질로 채워져 있다. 안쪽 도체에 전류 $I$, 바깥 도체에 $-I$ 가 흐른다. $a < s < b$ 에서 $\mathbf{H}$, $\mathbf{B}$, $\mathbf{M}$ 과 물질의 안쪽·바깥쪽 표면의 속박 전류를 구하고, 그 합을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathbf{H} = \dfrac{I}{2\pi s}\hat{\boldsymbol{\phi}}$, $\mathbf{B} = \dfrac{\mu I}{2\pi s}\hat{\boldsymbol{\phi}}$, $\mathbf{M} = \dfrac{\chi_mI}{2\pi s}\hat{\boldsymbol{\phi}}$, $s = a$ 면에 전체 $+\chi_mI$ ($\hat{\mathbf{z}}$ 방향), $s = b$ 면에 $-\chi_mI$

앙페르 법칙($\oint\mathbf{H}\cdot d\mathbf{l} = I$)으로 $\mathbf{H}$. 물질 속은 $\mathbf{J}_f = 0$ 이므로 $\mathbf{J}_b = 0$ (실제로 $\nabla\times(\hat{\boldsymbol{\phi}}/s) = 0$). 안쪽 표면($\hat{\mathbf{n}} = -\hat{\mathbf{s}}$): $\mathbf{K}_b = \mathbf{M}\times(-\hat{\mathbf{s}}) = \dfrac{\chi_mI}{2\pi a}\hat{\mathbf{z}}$, 둘레를 곱하면 $\chi_mI$. 바깥 표면($\hat{\mathbf{n}} = +\hat{\mathbf{s}}$): $-\dfrac{\chi_mI}{2\pi b}\hat{\mathbf{z}}$, 합 $-\chi_mI$. 속박 전류의 합은 0이다. 안쪽 도체 전류가 $(1+\chi_m)I$ 로 늘어난 것처럼 보여 $B$ 가 $\mu_r$ 배가 된다.

</details>

**9.** 간극이 $2.0\ \mathrm{mm}$ 이고 철 경로가 $0.40\ \mathrm{m}$ ($\mu_r = 4000$)인 전자석에 감은 수 800인 코일이 있다. 간극에 $1.0\ \mathrm{T}$ 를 만들려면 전류가 얼마 필요한가? 자기 저항의 몇 %가 간극에 있는가?

<details>
<summary>정답 및 해설</summary>

**정답** $2.1\ \mathrm{A}$, 약 95 %

$I = \dfrac{B(L/\mu_r + g)}{\mu_0N} = \dfrac{1.0\times(1.0\times10^{-4} + 2.0\times10^{-3})}{1.257\times10^{-6}\times800} = 2.09\ \mathrm{A}$. 간극 비율 $2.0/2.1 = 95\ \%$. $\mu_r$ 을 무한대로 보아도 전류는 5 %밖에 줄지 않는다.

</details>

### 융합·서술형

**10. [화학 연계]** 강한 전자석의 극 사이로 액체 산소를 부으면 극 사이에 매달리고, 물을 부으면 그냥 흘러내린다. (1) 두 현상을 분자의 전자 구조와 ⑥의 힘 식으로 설명하시오. (2) 액체 산소(밀도 $1141\ \mathrm{kg/m^3}$, $\chi_m \approx 4\times10^{-3}$)를 무게에 맞서 붙잡아 두는 데 필요한 $B\,dB/dz$ 를 구해 물을 띄우는 조건(예제 11)과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 서술 (2) 약 $3.5\ \mathrm{T^2/m}$, 물의 약 400분의 1

(1) $\mathrm{O_2}$ 는 분자 오비탈에서 반결합 $\pi^*$ 오비탈에 홀전자 2개가 있어 영구 자기 모멘트를 가진 상자성 분자이다. 액체에서는 밀도가 높고 온도가 낮아(퀴리 법칙) 감수율이 크다. 힘 $\mathbf{F} = \dfrac{\chi_mV}{2\mu_0}\nabla(B^2)$ 는 $\chi_m > 0$ 이면 장이 센 극 사이로 향한다. 물은 모든 전자가 짝지어진 반자성 분자로 $\chi_m < 0$ 이지만 그 크기가 작아 힘이 무게보다 훨씬 작다.
(2) $B\,dB/dz = \dfrac{\mu_0\rho g}{\chi_m} = \dfrac{1.257\times10^{-6}\times1141\times9.80}{4\times10^{-3}} \approx 3.5\ \mathrm{T^2/m}$. 보통 전자석으로 쉽게 얻는 값이다. 물은 $1.37\times10^3\ \mathrm{T^2/m}$ 가 필요해 약 400배 어렵다.

**채점 포인트** ① 홀전자 → 상자성, 짝지은 전자 → 반자성 ② 힘의 방향을 $\chi_m$ 의 부호와 $\nabla(B^2)$ 로 설명 ③ 수치 비교

</details>

**11. [개념 비교]** 영구 자석 바깥의 $\mathbf{H}$ 를 구할 때 '자기 전하' $\sigma_M = \mathbf{M}\cdot\hat{\mathbf{n}}$ 모형과 속박 전류 $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ 모형은 같은 답을 준다. (1) 두 모형이 바깥에서 같은 장을 주는 까닭과 (2) 자석 **안쪽**에서 두 모형이 주는 장이 어떻게 다른지, (3) 실제 자석 속 원자의 자기장을 재는 실험(예: 중성자의 산란)이 어느 모형을 지지하는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 자유 전류가 없는 바깥에서는 $\nabla\times\mathbf{H} = 0$, $\nabla\cdot\mathbf{H} = 0$ 이고 무한대에서 0이므로, 같은 경계 조건이면 해가 유일하다. 두 모형은 바깥에서 같은 쌍극자 분포를 만든다. (2) 자기 전하 모형은 안쪽에서 $\mathbf{H}$ ($\mathbf{M}$ 과 반대, 전기 쌍극자처럼)를 주고, 전류 모형은 $\mathbf{B} = \mu_0(\mathbf{H} + \mathbf{M})$ ($\mathbf{M}$ 과 같은 방향)를 준다. 차이는 정확히 $\mu_0\mathbf{M}$ 이다. (3) 물질 속을 지나는 전하·자기 모멘트가 느끼는 평균 장은 $\mathbf{B}$ 이며, 그 평균값이 $\mathbf{M}$ 과 같은 방향이라는 측정은 원자 쌍극자가 '전류 고리'라는 그림을 지지한다. 자기 전하 모형은 바깥의 $\mathbf{H}$ 를 구하는 계산 도구이다.

**채점 포인트** ① 유일성(같은 방정식, 같은 경계 조건) ② 안쪽 장의 방향 차이와 $\mu_0\mathbf{M}$ ③ 홀극이 없고 $\nabla\cdot\mathbf{B} = 0$ 이므로 물리적 장은 $\mathbf{B}$ 라는 결론

</details>

**12. [지구과학 연계]** 지구 바깥핵은 철–니켈 합금이고 온도가 약 4000 K 이상이다. (1) 지구 자기장이 거대한 영구 자석 때문일 수 없는 까닭을 이 단원의 개념으로 설명하고, (2) 예제 1의 쌍극자 모멘트를 지구 핵(반지름 약 $3.5\times10^6\ \mathrm{m}$)이 균일하게 자기화되어 만든다고 할 때 필요한 $M$ 을 구해 철의 $M_s$ 와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 서술 (2) 약 $450\ \mathrm{A/m}$

(1) 철의 퀴리 온도(1043 K)보다 훨씬 뜨거워 자발 자기화가 없다. 또 액체 상태여서 자구가 고정되지도 않는다. 지구 자기장은 바깥핵의 전도성 유체가 움직이며 전류를 만드는 **다이너모** 작용으로 유지된다고 본다.
(2) $M = \dfrac{m}{\tfrac43\pi R^3} = \dfrac{8.0\times10^{22}}{\tfrac43\pi(3.5\times10^6)^3} = 4.5\times10^2\ \mathrm{A/m}$. 철의 $M_s$ 의 약 4000분의 1에 불과하다. 필요한 자기화 자체는 작지만, 온도 때문에 강자성이 불가능하다는 것이 핵심이다.

**채점 포인트** ① 퀴리 온도 위에서 자발 자기화 소멸 ② 다이너모(움직이는 전도체의 전류) ③ $M = m/V$ 계산과 비교

</details>

### 실력 다지기

**13. [그래프 해석]** 아래는 두 재료 A, B의 이력 곡선에서 읽은 값이다(모의 자료). A: $B_r = 1.30\ \mathrm{T}$, $H_c = 40\ \mathrm{A/m}$ / B: $B_r = 1.20\ \mathrm{T}$, $H_c = 9.0\times10^5\ \mathrm{A/m}$. 두 고리 모두 네모난 꼴에 가깝다.
(1) 어느 재료가 변압기 철심, 어느 재료가 영구 자석에 알맞은가? (2) A로 만든 $10\ \mathrm{kg}$ 철심(밀도 $7650\ \mathrm{kg/m^3}$)을 $50\ \mathrm{Hz}$ 로 자기화할 때 이력 손실 일률을 어림하시오. (3) B를 변압기 철심으로 쓰면 한 주기 손실이 A의 몇 배가 되는가?

<!-- 그림 요청: 두 이력 곡선을 나란히(축 범위가 다름을 강조). 왼쪽 A: 가로축 H −100~100 A/m, 세로축 B −1.6~1.6 T, 좁고 높은 고리(B_r = 1.30 T, H_c = 40 A/m에서 축과 만남). 오른쪽 B: 가로축 H −1.2×10⁶~1.2×10⁶ A/m, 세로축 B −1.6~1.6 T, 넓고 네모난 고리(B_r = 1.20 T, H_c = 9.0×10⁵ A/m). 축과 만나는 점의 값만 표시하고 재료 이름은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) A: 변압기 철심, B: 영구 자석 (2) 약 $14\ \mathrm{W}$ (3) 약 $2\times10^4$ 배

(1) A는 보자력이 작아 쉽게 자기화·반전된다(연자성). B는 보자력이 커서 반자기화 장을 버틴다(경자성).
(2) 한 주기 손실 $\approx 4B_rH_c = 4\times1.30\times40 = 208\ \mathrm{J/m^3}$. 부피 $10/7650 = 1.31\times10^{-3}\ \mathrm{m^3}$ 이므로 $P = 208\times50\times1.31\times10^{-3} = 14\ \mathrm{W}$.
(3) B: $4\times1.20\times9.0\times10^5 = 4.3\times10^6\ \mathrm{J/m^3}$, A의 약 $2.1\times10^4$ 배. (실제로는 변압기 코일 전류로 B를 포화시킬 수조차 없다.)

</details>

**14. [두 단계 계산]** 활동 A의 식으로, 반지름 $R$ 이고 길이 $L = 2R$ 인 원통형 자석(균일한 $\mathbf{M}$, 축 방향)의 중심에서 $B$ 와 $H$ 를 $M$ 으로 나타내고, 같은 부피의 구와 비교하시오. 이 결과로 볼 때 원통 자석을 두께를 줄여 납작하게 만들면 중심의 $H$ 는 어떻게 되는가?

<details>
<summary>정답 및 해설</summary>

**정답** $B = \mu_0M/\sqrt2 \approx 0.71\mu_0M$, $H \approx -0.29M$. 구($B = 0.67\mu_0M$, $H = -0.33M$)와 비슷하다. 납작할수록 $H\to-M$.

$z = 0$ 에서 $B = \dfrac{\mu_0M}{2}\cdot\dfrac{2(L/2)}{\sqrt{(L/2)^2 + R^2}} = \dfrac{\mu_0M\cdot R}{\sqrt{2}R} = \dfrac{\mu_0M}{\sqrt2}$. $H = B/\mu_0 - M = (0.707 - 1)M = -0.293M$. $L \to 0$ 이면 $B\to0$, $H\to-M$ (얇은 판, $N = 1$). 납작한 자석일수록 자기 자신을 반대로 돌리려는 장이 커져 보자력이 큰 재료가 필요하다.

</details>

**15. [극한 해석]** 균일한 장 $\mathbf{B}_0$ 속의 선형 자성체 구에 대하여 (1) $\lvert\chi_m\rvert \ll 1$ 일 때 $B_\text{안}/B_0 \approx 1 + \tfrac23\chi_m$ 임을 보이고, (2) $\mu_r = 10$ 과 $\mu_r = 1000$ 인 구에서 $B_\text{안}/B_0$ 를 비교하여 투자율을 100배 늘려도 안쪽 장이 얼마나 늘어나는지 쓰시오. (3) (2)의 결과가 자기 회로의 '간극' 효과와 어떻게 닮았는지 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 증명 (2) 2.50 → 2.99, 약 20 % 증가 (3) 서술

(1) $\dfrac{3(1+\chi_m)}{3+\chi_m} = (1+\chi_m)(1+\chi_m/3)^{-1} \approx (1+\chi_m)(1-\chi_m/3) \approx 1 + \tfrac23\chi_m$.
(2) $30/12 = 2.50$, $3000/1002 = 2.99$.
(3) 구 밖의 공간이 '자기 저항'처럼 작용한다. 구 안의 자기 저항($\propto 1/\mu_r$)이 아무리 작아져도 바깥 공간(공기)의 자기 저항이 남아 있어 전체가 제한된다. 간극이 있는 전자석에서 철의 $\mu_r$ 을 늘려도 간극이 $B$ 를 정하는 것과 같다(예제 14).

</details>

**16. [미시–거시 연결]** 반지름 $a_0$ 인 궤도의 전자가 $10\ \mathrm{T}$ 에서 얻는 반자성 모멘트 변화 $\Delta m$ 을 보어 마그네톤과 비교하고, 같은 장에서 영구 모멘트 $1\,\mu_\mathrm{B}$ 의 정렬 에너지 $\mu_\mathrm{B}B$ 를 $300\ \mathrm{K}$ 의 $k_\mathrm{B}T$ 와 비교하시오. 상자성 물질에서 반자성 기여를 흔히 무시할 수 있는 까닭을 두 결과로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\Delta m \approx 2.0\times10^{-28}\ \mathrm{A\cdot m^2} \approx 2\times10^{-5}\,\mu_\mathrm{B}$; $\mu_\mathrm{B}B/k_\mathrm{B}T \approx 0.022$

$\Delta m = \dfrac{e^2a_0^2B}{4m_\mathrm{e}} = \dfrac{(1.602\times10^{-19})^2(0.5292\times10^{-10})^2\times10}{4\times9.109\times10^{-31}} = 1.97\times10^{-28}\ \mathrm{A\cdot m^2}$, $\mu_\mathrm{B}$ 의 $2.1\times10^{-5}$ 배. 상자성 원자 하나의 평균 정렬 모멘트는 $m\cdot\tfrac{x}{3} = \mu_\mathrm{B}\times\dfrac{0.022}{3} \approx 7\times10^{-3}\,\mu_\mathrm{B}$ 로, 반자성 모멘트보다 수백 배 크다. 그래서 홀전자가 있는 물질은 상온에서도 상자성이 반자성을 압도한다(정밀 측정에서는 반자성 보정을 따로 한다).

</details>

### 도전

**17. [유도]** 균일하게 자기화된 큰 철 덩어리 속($\mathbf{B} = 1.5\ \mathrm{T}$, $\mathbf{M} = 1.0\times10^6\ \mathrm{A/m}$, 같은 방향) 한가운데에 아주 작은 빈 공간을 판다. 아래 그림의 세 모양일 때 공간 중심의 자기장을 구하시오. (가) $\mathbf{M}$ 과 나란한 가는 바늘 모양 (나) $\mathbf{M}$ 에 수직인 얇은 원판 모양 (다) 구 모양. (빈 공간을 파도 주변의 $\mathbf{M}$ 은 변하지 않는다고 본다.)

<!-- 그림 요청: 큰 직사각형 철 덩어리 단면에 위쪽(+z) 방향 M 화살표를 여러 개 그리고, 서로 멀리 떨어진 세 개의 작은 빈 공간: (가) z축과 나란한 가늘고 긴 바늘, (나) z축에 수직인 얇은 원판(납작한 타원 단면), (다) 작은 원(구). 각 공간에 '?' 표시만 하고 장선은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (가) $0.24\ \mathrm{T}$ ($=\mu_0\mathbf{H}$) (나) $1.5\ \mathrm{T}$ ($=\mathbf{B}$) (다) $0.66\ \mathrm{T}$ ($=\mathbf{B} - \tfrac23\mu_0\mathbf{M}$)

먼저 $H = B/\mu_0 - M = 1.194\times10^6 - 1.0\times10^6 = 1.94\times10^5\ \mathrm{A/m}$.
(가) 바늘의 긴 옆면은 장과 나란하고 자유 전류가 없으므로 $\mathbf{H}^\parallel$ 이 연속: 공간 속 $\mathbf{H} = 1.94\times10^5\ \mathrm{A/m}$, $\mathbf{B} = \mu_0\mathbf{H} = 0.24\ \mathrm{T}$. (끝면의 효과는 바늘이 가늘수록 무시된다.)
(나) 원판의 넓은 면은 장에 수직이므로 $B^\perp$ 연속: 공간 속 $\mathbf{B} = 1.5\ \mathrm{T}$.
(다) 구 모양 공간 = 원래 덩어리 + '자기화 $-\mathbf{M}$ 인 구'의 중첩. 그 구가 안에 만드는 장은 $-\tfrac23\mu_0\mathbf{M}$ 이므로 $\mathbf{B}_\text{공간} = 1.5 - \tfrac23\times1.257\times10^{-6}\times10^6 = 1.5 - 0.84 = 0.66\ \mathrm{T}$. (점검: $\mathbf{H}_\text{공간} = \mathbf{H} + \mathbf{M}/3$, $\mu_0\mathbf{H}_\text{공간} = 0.24 + 0.42 = 0.66\ \mathrm{T}$ 로 일치.)

**채점 포인트** ① $\mathbf{H}$ 계산 ② 바늘은 $\mathbf{H}^\parallel$ 연속, 원판은 $B^\perp$ 연속을 바르게 적용 ③ 구 공간을 반대 자기화 구의 중첩으로 처리 ④ 세 답이 $\mu_0\mathbf{H} < \cdots < \mathbf{B}$ 사이에 놓이는 것을 해석(반자기화 인자 0, 1/3, 1)

</details>

**18. [실험 설계·오차 분석]** 아래 그림의 구이 저울로 물의 감수율을 잰다. 단면적 $A = 1.00\ \mathrm{cm^2}$ 인 긴 유리관에 물을 채워 아래 끝을 전자석의 극 사이($B = 0.800\ \mathrm{T}$)에, 위 끝을 장이 거의 없는 곳에 둔다. 관이 받는 연직 힘은 $F = \dfrac{(\chi - \chi_\text{공기})AB^2}{2\mu_0}$ (아래 방향이 양)이다. 자석을 켜자 저울이 가리키는 질량이 $24.3\ \mathrm{mg}$ 줄었다.
(1) 이 힘의 식을 ⑥의 에너지 $U = -\chi VB^2/2\mu_0$ 에서 유도하시오(관을 $dz$ 만큼 내리는 경우를 생각). (2) $\chi_\text{공기}$ 를 무시할 때와 $\chi_\text{공기} = +3.7\times10^{-7}$ 을 고려할 때 물의 $\chi$ 를 각각 구하시오. (3) 빈 유리관만으로 같은 측정을 하지 않으면 어떤 오차가 생기는가? (4) $B$ 를 측정한 홀 센서가 2 % 크게 읽는다면 $\chi$ 의 오차는?

<!-- 그림 요청: 구이 저울 개략도. 위에 전자 저울(화면에 질량 표시), 저울 아래 고리에 실로 매단 긴 유리관(물로 채움, 단면적 A). 관의 아래 끝은 전자석 두 극(N, S) 사이의 균일한 장 B 영역에, 위 끝은 극에서 멀리 떨어진 곳. 극 사이에 "B", 위 끝 옆에 "B ≈ 0" 표시. 힘의 방향은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) $-9.35\times10^{-6}$, $-9.0\times10^{-6}$ (3) 유리의 반자성이 섞인다 (4) $\lvert\chi\rvert$ 가 약 4 % 작게

(1) 관을 $dz$ 내리면 장 속에 물 기둥 $A\,dz$ 가 새로 들어가고, 그 자리에 있던 공기가 밀려난다. 위 끝은 장 밖이라 변화가 없다. 에너지 변화 $dU = -\dfrac{(\chi - \chi_\text{공기})A\,dz\,B^2}{2\mu_0}$, 아래쪽 힘 $F = -dU/dz = \dfrac{(\chi - \chi_\text{공기})AB^2}{2\mu_0}$. 관의 모양이 중간에서 어떻든 결과는 양 끝의 장에만 의존한다.
(2) 질량 감소는 위쪽 힘 $F = -24.3\times10^{-6}\times9.80 = -2.38\times10^{-4}\ \mathrm{N}$ 을 뜻한다. $\chi - \chi_\text{공기} = \dfrac{2\mu_0F}{AB^2} = \dfrac{2\times1.257\times10^{-6}\times(-2.38\times10^{-4})}{1.00\times10^{-4}\times0.640} = -9.35\times10^{-6}$. 공기를 무시하면 이것이 $\chi$, 고려하면 $\chi = -9.35\times10^{-6} + 3.7\times10^{-7} = -9.0\times10^{-6}$ (약 4 % 차이).
(3) 유리 자체도 반자성이라 관의 몫이 측정값에 더해진다. 빈 관으로 바탕 측정을 해서 빼야 한다.
(4) $\chi \propto 1/B^2$ 이므로 $B$ 를 2 % 크게 읽으면 $\lvert\chi\rvert$ 가 약 4 % 작게 계산된다(크기가 $1/1.02^2 = 0.96$ 배).

**채점 포인트** ① 공기 치환까지 포함한 에너지 변화 유도 ② 부호(질량 감소 = 위쪽 힘 = 반자성) ③ 공기·용기 보정의 필요성 ④ $B^2$ 의존에 따른 오차 전파

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 자기 쌍극자는 균일한 장에서 토크 $\mathbf{m}\times\mathbf{B}$ 만, 불균일한 장에서는 힘 $\nabla(\mathbf{m}\cdot\mathbf{B})$ 도 받으며 에너지는 $-\mathbf{m}\cdot\mathbf{B}$ 이다. 각운동량을 가진 쌍극자는 $\omega = \lvert\gamma\rvert B$ 로 라모어 세차를 한다.
- **반자성**은 라모어 회전이 만드는 장과 반대 방향의 유도 모멘트로, 모든 물질에 있고 $\chi \sim -10^{-5}$, 온도와 무관하다. **상자성**은 영구 모멘트의 열적 정렬로 랑주뱅 함수를 따르며 약한 장에서 퀴리 법칙 $\chi = \mu_0nm^2/3k_\mathrm{B}T$ 이다.
- **강자성**은 자발 자기화를 가진 상태로, 쌍극자 상호작용보다 수천 배 센 교환 상호작용이 원인이다. 퀴리 온도 위에서는 상자성이 된다.
- **자기화** $\mathbf{M}$ (쌍극자 밀도)은 **속박 전류** $\mathbf{J}_b = \nabla\times\mathbf{M}$, $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ 과 같은 자기장을 만든다.
- **보조장** $\mathbf{H} = \mathbf{B}/\mu_0 - \mathbf{M}$ 은 $\nabla\times\mathbf{H} = \mathbf{J}_f$ 를 만족하지만 $\nabla\cdot\mathbf{H} = -\nabla\cdot\mathbf{M}$ 이어서 자유 전류만으로 정해지지 않는다. 영구 자석 속의 $\mathbf{H}$ 는 $\mathbf{M}$ 과 반대이다.
- 경계에서 $B^\perp$ 연속, $\mathbf{H}^\parallel$ 의 불연속 $= \mathbf{K}_f\times\hat{\mathbf{n}}$. 선형 매질 사이에서 $\tan\theta_1/\tan\theta_2 = \mu_1/\mu_2$.
- **선형 매질**: $\mathbf{M} = \chi_m\mathbf{H}$, $\mathbf{B} = \mu\mathbf{H}$, $\mathbf{J}_b = \chi_m\mathbf{J}_f$. 작은 물체가 받는 힘은 $\dfrac{\chi_mV}{2\mu_0}\nabla(B^2)$ 이다.
- 균일하게 자기화된 구: $\mathbf{B}_\text{안} = \tfrac23\mu_0\mathbf{M}$, $\mathbf{H}_\text{안} = -\tfrac13\mathbf{M}$, 바깥은 쌍극자 장. 균일한 장 속 자성체 구: $\mathbf{B}_\text{안} = \dfrac{3\mu_r}{\mu_r+2}\mathbf{B}_0$ (최대 3배, 초전도체는 0).
- 강자성체의 **이력 곡선**에서 잔류 자기장 $B_r$, 보자력 $H_c$, 손실 $\oint H\,dB$ 를 읽는다. 자구는 장의 에너지를 줄이려고 생기며, 자벽의 이동·고정·도약이 이력의 원인이다.
- **자기 회로**: $\Phi = NI/\sum\mathcal{R}$, $\mathcal{R} = l/\mu A$ — 간극이 자기 저항을 지배한다. 영구 자석은 제2사분면의 부하선 교점에서 작동하며 성능 지표는 $(BH)_\text{max}$ 이다.

| 주요 식 | 쓰임 |
|---|---|
| $\mathbf{N} = \mathbf{m}\times\mathbf{B}$, $\mathbf{F} = \nabla(\mathbf{m}\cdot\mathbf{B})$, $U = -\mathbf{m}\cdot\mathbf{B}$ | 쌍극자의 토크·힘·에너지 |
| $\chi_\text{반자성} = -\mu_0n_ee^2\langle r^2\rangle/6m_\mathrm{e}$ | 반자성 어림 |
| $M = nm\,\mathcal{L}(mB/k_\mathrm{B}T)$, $\chi = \mu_0nm^2/3k_\mathrm{B}T$ | 상자성(랑주뱅·퀴리) |
| $\mathbf{J}_b = \nabla\times\mathbf{M}$, $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ | 속박 전류 |
| $\mathbf{H} = \mathbf{B}/\mu_0 - \mathbf{M}$, $\oint\mathbf{H}\cdot d\mathbf{l} = I_{f,\text{enc}}$ | 물질 속의 앙페르 법칙 |
| $B^\perp$ 연속, $\mathbf{H}^\parallel_\text{위} - \mathbf{H}^\parallel_\text{아래} = \mathbf{K}_f\times\hat{\mathbf{n}}$ | 경계 조건 |
| $\mathbf{B} = \mu\mathbf{H}$, $\mu = \mu_0(1+\chi_m)$ | 선형 매질 |
| $\mathbf{H}_\text{안} = -N\mathbf{M}$ (구 $N = \tfrac13$) | 반자기화 |
| $B = \mu_0NI/(L/\mu_r + g)$ | 간극이 있는 전자석 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 자기 쌍극자 모멘트 $\mathbf{m}$ | 전류 고리의 세기와 방향, $\mathbf{m} = I\mathbf{a}$ |
| 라모어 세차 운동 | 토크를 받은 각운동량 벡터가 자기장 축 둘레를 $\lvert\gamma\rvert B$ 로 도는 운동 |
| 보어 마그네톤 | 원자 자기 모멘트의 단위 $e\hbar/2m_\mathrm{e} = 9.274\times10^{-24}\ \mathrm{J/T}$ |
| 반자성 | 걸어 준 장과 반대 방향으로 유도되는 약한 자기화($\chi_m < 0$) |
| 상자성 | 영구 모멘트가 장 방향으로 정렬하는 약한 자기화($\chi_m > 0$, 퀴리 법칙) |
| 강자성 | 교환 상호작용으로 원자 모멘트가 저절로 정렬한 상태(자발 자기화) |
| 랑주뱅 함수 | $\mathcal{L}(x) = \coth x - 1/x$, 열평형에서 쌍극자 정렬의 평균 |
| 자기화 $\mathbf{M}$ | 단위 부피당 자기 쌍극자 모멘트(A/m) |
| 속박 전류 | 자기화가 만드는 겉보기 전류 $\mathbf{J}_b = \nabla\times\mathbf{M}$, $\mathbf{K}_b = \mathbf{M}\times\hat{\mathbf{n}}$ |
| 보조장 $\mathbf{H}$ | $\mathbf{B}/\mu_0 - \mathbf{M}$, 회전이 자유 전류만으로 정해지는 장 |
| 자기 감수율·투자율 | $\mathbf{M} = \chi_m\mathbf{H}$, $\mathbf{B} = \mu\mathbf{H}$ 의 비례 상수 |
| 반자기화 인자 | 균일하게 자기화된 물체 안에서 $\mathbf{H} = -N\mathbf{M}$ 의 $N$ (모양에 따라 0~1) |
| 이력 곡선 | 강자성체의 $B$ 가 $H$ 의 이력에 따라 그리는 닫힌 고리 |
| 잔류 자기장·보자력 | $H = 0$ 에서 남는 $B$, $B = 0$ 으로 만드는 역방향 $H$ |
| 자구·자벽 | 자기화 방향이 같은 영역과 그 경계 |
| 자기 저항 | 자기 회로에서 $\mathcal{R} = l/\mu A$, 선속을 막는 정도 |

### 다음 단원으로

이 단원의 장은 모두 **시간에 따라 변하지 않았다.** 자석을 코일 속으로 밀어 넣거나 철심의 자기화를 50 Hz 로 뒤집으면 무슨 일이 생길까? 변하는 자기 선속은 전기장을 만든다(패러데이 법칙). 다음 단원 「전자기 유도와 맥스웰 방정식」에서는 이 법칙과 변위 전류를 더해 맥스웰 방정식을 완성하고, 이 단원의 $\mathbf{D}$·$\mathbf{H}$ 를 쓴 **물질 속의 맥스웰 방정식**과 그 경계 조건을 정리한다. 이 단원에서 미뤄 둔 두 가지, 자기장의 에너지 $B^2/2\mu_0$ 와 이력 손실 $\oint H\,dB$ 의 유도도 그곳에서 마무리된다.
