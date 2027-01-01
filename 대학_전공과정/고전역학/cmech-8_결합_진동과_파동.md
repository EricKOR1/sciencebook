# 고전역학 8. 결합 진동과 파동 — 구슬 두 개의 맥놀이에서 줄의 파동 방정식까지
<!-- prev: cmech-7, uphy-6, umath-5, umath-8 -->
<!-- next: cmech-9 -->

> [!NOTE]
> **이 단원의 범위**
> - 두 결합 진동자: 기준 진동 방식(기준 모드), 맥놀이와 에너지 주고받기
> - 작은 진동의 일반 이론: 라그랑지안의 2차 전개, 질량 행렬·힘 상수 행렬, 일반화 고유값 문제, 기준 좌표
> - 풀이 예: 이중 진자, 선형 삼원자 분자(영 진동수 모드), 결합 진자 사슬
> - $N$개의 구슬이 달린 줄의 고유 모드와 분산 관계, 차단 진동수
> - 연속 극한과 파동 방정식, 라그랑지안 밀도
> - 줄의 진동: 정상파, 초기 조건의 푸리에 전개, 모드별 에너지
> - 위상 속도와 군속도, 분산과 파동 묶음의 퍼짐

**학습 목표**

1. 결합된 두 진동자의 운동 방정식을 라그랑지안에서 세우고, 기준 모드와 맥놀이로 에너지가 두 진동자 사이를 오가는 시간을 계산할 수 있다.
2. 안정한 평형점 근처에서 라그랑지안을 2차까지 전개해 질량 행렬 $\mathsf{M}$ 과 힘 상수 행렬 $\mathsf{K}$ 를 세우고, $\det(\mathsf{K}-\omega^2\mathsf{M})=0$ 을 풀어 진동수와 모드 모양을 구하며, $\omega^2$ 이 실수이고 모드끼리 $\mathsf{M}$-직교함을 증명할 수 있다.
3. 기준 좌표로 라그랑지안을 서로 독립인 조화 진동자의 합으로 바꾸고, 초기 조건을 모드로 분해해 모드별 에너지를 계산할 수 있다.
4. 이중 진자, 선형 삼원자 분자, 결합 진자 사슬의 기준 모드를 구하고, 영 진동수 모드와 불안정 모드의 뜻을 설명할 수 있다.
5. $N$개의 구슬이 달린 줄의 고유 진동수 $\omega_n = 2\omega_0\sin[n\pi/2(N+1)]$ 과 무한 사슬의 분산 관계를 유도하고, 차단 진동수 위에서 파동이 감쇠하는 까닭을 설명할 수 있다.
6. 연속 극한에서 파동 방정식과 라그랑지안 밀도를 얻고, 줄의 초기 조건을 푸리에 급수로 전개해 모드별 진폭과 에너지를 계산할 수 있다.
7. 분산 관계에서 위상 속도와 군속도를 구하고, 분산이 파동 묶음의 이동과 퍼짐에 미치는 영향을 정량적으로 다룰 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 단순 조화 진동과 맥놀이(일반물리학), 줄의 파동 방정식과 정상파, 기준 진동의 고유값 문제(수학 도구 5), 변수 분리(수학 도구 8), 라그랑주 방정식(고전역학 3) |
| STEP 2. 기초 다지기 | 평형점 근처의 2차 전개, 일반화 고유값 문제, 삼각 함수의 합과 복소 지수, 푸리에 사인 급수 |
| STEP 3. 핵심 개념 | 두 결합 진동자 → 작은 진동의 일반 이론 → 기준 좌표 → 이중 진자 → 선형 삼원자 분자 → $N$개의 구슬 → 분산 관계 → 결합 진자 사슬 → 연속 극한 → 줄의 진동 → 위상 속도와 군속도 |
| STEP 4. 오개념 바로잡기 | "기준 모드는 각 물체의 진동이다", "군속도는 언제나 위상 속도보다 작다", "구슬 사슬은 아무 진동수나 전달한다" 같은 착각 |
| STEP 5. 대학원·연구로 | 비선형 격자와 FPUT 문제, 무질서 사슬의 국소화, 장의 양자화 |
| STEP 6. 생활·산업·진로 | 동조 질량 감쇠기, 피아노 줄의 비조화성, 기계식 필터와 음향 메타물질, 전파의 분산 |

---

## 🗺️ 단원 들어가기

같은 높이의 진자 두 개를 가는 실로 이어 매달고, 한쪽만 밀어 보자. 처음에는 밀린 진자만 흔들린다. 그런데 몇 번 흔들리는 사이에 그 진폭이 점점 줄고, 가만히 있던 옆 진자가 대신 흔들리기 시작한다. 얼마 뒤에는 처음 진자가 거의 멈추고 둘째 진자가 다 받아 흔들린다. 그리고 다시 거꾸로. 에너지는 누가 시킨 것도 아닌데 일정한 박자로 두 진자 사이를 오간다.

이 장면은 이 단원 전체의 씨앗이다. 두 진자의 운동은 복잡해 보이지만, 실은 **두 가지 단순한 운동**의 겹침이다. 둘이 함께 같은 쪽으로 흔들리는 운동과, 서로 반대로 흔들리는 운동. 이 둘을 **기준 모드**라 한다. 기준 모드는 각자 정해진 진동수로만 흔들리고, 서로 섞이지 않는다. 두 진동수가 조금 다르기 때문에 겹친 운동에서 맥놀이가 생기고, 그것이 에너지의 주고받기로 보인다.

진자가 셋, 열, 백 개가 되어도 이야기는 같다. 자유도가 $n$ 개면 기준 모드도 $n$ 개이고, 그것을 찾는 일은 행렬 두 개의 **일반화 고유값 문제**가 된다. 같은 방법이 이산화 탄소 분자의 진동, 다리와 건물의 흔들림, 결정 속 원자의 떨림에 그대로 쓰인다. 그리고 구슬의 수를 무한히 늘리고 간격을 0으로 줄이면, 구슬 사슬은 연속적인 줄이 되고 운동 방정식은 **파동 방정식**이 된다. 일반물리학에서 줄의 작은 조각에 뉴턴 법칙을 적용해 얻은 그 식이, 이번에는 '진동자가 무한히 많은 결합 진동'의 극한으로 나온다.

구슬 사슬은 연속적인 줄이 할 수 없는 일도 한다. 아무 진동수나 전달하지 않고, 어떤 진동수 위에서는 파동이 들어가지 못하고 몇 구슬 만에 사라진다. 파동의 속력이 진동수에 따라 달라지는 **분산**이 생기고, 그 결과 파동 묶음은 마루의 속력(위상 속도)과 다른 속력(군속도)으로 움직이며 퍼진다. 이 단원을 마치면 결합 진동을 체계적으로 풀고, 그 극한으로서의 파동과 분산을 하나의 그림으로 이해하게 된다.

```mermaid
flowchart LR
    A["두 결합 진동자<br/>기준 모드와 맥놀이"] --> B["작은 진동의 일반 이론<br/>영년 방정식 det = 0"]
    B --> C["기준 좌표<br/>독립 진동자의 합"]
    C --> D["예: 이중 진자<br/>선형 삼원자 분자"]
    C --> E["N개의 구슬<br/>고유 진동수 N개"]
    E --> F["무한 사슬<br/>분산 관계 ω(k)"]
    F --> G["결합 진자 사슬<br/>통과대와 차단"]
    F --> H["연속 극한<br/>파동 방정식"]
    H --> I["줄의 진동<br/>푸리에 전개와 에너지"]
    F --> J["위상 속도·군속도<br/>분산과 퍼짐"]
    J --> K["다음 단원<br/>해밀턴 역학"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「중력·진동·유체」 | 단순 조화 운동 $\omega=\sqrt{k/m}$, 진자의 $\omega=\sqrt{g/l}$, 에너지 보존 | 여러 진동자가 묶인 계를 기준 모드로 분해, 모드마다 따로 보존되는 에너지 |
| 일반물리학 「파동과 소리」 | 줄의 파동 방정식 $v=\sqrt{\tau/\mu}$, 정상파 $f_n=nv/2L$, 맥놀이, 군속도 맛보기 | 파동 방정식을 구슬 사슬의 **연속 극한**으로 유도, 분산 관계 $\omega(k)$ 에서 군속도를 정량적으로 |
| 수학 도구 「선형대수」 | $\det(K-\omega^2M)=0$, 용수철로 묶인 두 물체($\omega^2=k/m,\,3k/m$), $\mathrm{CO_2}$ 신축 진동의 모양과 파수, 대칭 행렬의 대각화 | 고유값 문제를 **라그랑지안에서** 세우는 일반 절차, $\mathsf{M}$-직교성의 증명, 기준 좌표와 초기값 문제, 영 진동수 모드의 역학적 뜻 |
| 수학 도구 「편미분방정식과 특수 함수」 | 변수 분리, 경계 조건과 고유값 $k_n=n\pi/L$, 사인 함수의 직교성과 전개 | 줄의 초기 조건(뜯기·치기)을 전개해 모드별 진폭과 **에너지**를 계산, 이산 사슬의 고유 모드가 연속 모드로 가는 과정 |
| 고전역학 「진동」 | 조화 진동의 복소 표현, 감쇠·강제 진동, 중첩 원리 | 자유도가 여럿인 진동으로 확장(감쇠는 다루지 않는다) |
| 고전역학 「변분 원리와 라그랑주 역학」 | 일반화 좌표, 오일러–라그랑주 방정식, 이중 진자의 라그랑지안 | 이중 진자의 **작은 진동**을 정확히 풀고, 장(줄)의 라그랑지안 밀도로 확장 |
| 고전역학 「강체의 운동」 | 관성 텐서의 대각화와 주축 | 같은 "대칭 행렬의 주축 찾기"를 두 행렬($\mathsf{M}$, $\mathsf{K}$)에 동시에 적용 |

### 준비 운동 (사전 진단)

**Q1.** 질량 $0.20\ \mathrm{kg}$ 인 물체가 힘상수 $5.0\ \mathrm{N/m}$ 인 용수철에 매달려 진동한다. 각진동수와 주기를 구하시오.

**Q2.** 진동수가 $440\ \mathrm{Hz}$ 와 $443\ \mathrm{Hz}$ 인 두 소리를 함께 들으면 1초에 몇 번 커졌다 작아지는가?

**Q3.** 행렬 $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ 의 고유값과 고유벡터를 구하시오.

**Q4.** 양 끝이 고정된 길이 $L$ 인 줄에서 셋째 모드 $\sin(3\pi x/L)$ 의 마디는 몇 개이며 어디에 있는가? (양 끝 제외)

<details>
<summary>정답 및 해설</summary>

**Q1.** $\omega=\sqrt{5.0/0.20}=5.0\ \mathrm{rad/s}$, $T=2\pi/\omega=1.26\ \mathrm{s}$.

**Q2.** 3번. 맥놀이 진동수는 $\lvert f_1-f_2\rvert=3\ \mathrm{Hz}$ 이다. STEP 3 ①에서 이 3 Hz 가 두 기준 모드의 진동수 차에서 나온다는 것을 보인다.

**Q3.** 고유값 1 (고유벡터 $(1,1)$), 고유값 3 (고유벡터 $(1,-1)$). 대칭 행렬이므로 두 고유벡터가 직교한다.

**Q4.** 2개, $x=L/3$ 과 $x=2L/3$. 일반적으로 $n$ 번째 모드는 양 끝을 빼고 $n-1$ 개의 마디를 가진다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 평형점 근처의 2차 전개 — '작은 진동'의 뜻

고전역학 「뉴턴 역학과 운동 방정식의 풀이」에서 1차원 퍼텐셜 $U(x)$ 의 극소점 $x_0$ 근처 운동은 $U(x)\approx U(x_0)+\frac12U''(x_0)(x-x_0)^2$ 으로 근사되어 각진동수 $\omega=\sqrt{U''(x_0)/m}$ 인 조화 진동이 된다는 것을 보았다. 자유도가 $n$ 개면 같은 일을 다변수 테일러 전개(수학 도구 「적분과 급수」)로 한다. 평형점을 $\mathbf{q}=0$ 으로 잡으면 일차 항은 평형 조건 $\partial U/\partial q_i=0$ 때문에 사라지고

$$
U(\mathbf{q}) \approx U(0) + \frac12\sum_{i,j}K_{ij}\,q_iq_j,
\qquad
K_{ij} = \left.\frac{\partial^2U}{\partial q_i\,\partial q_j}\right|_0
$$

이 남는다. 교차 미분의 순서는 바꿔도 같으므로(수학 도구 「미분과 편미분」) $K_{ij}=K_{ji}$, 즉 **힘 상수 행렬** $\mathsf{K}$ 는 언제나 대칭이다.

'작은'의 뜻은 3차 항이 2차 항보다 무시할 만큼 작다는 것이다. 진자라면 $\cos\theta\approx1-\theta^2/2$ 의 다음 항 $\theta^4/24$ 가 $\theta^2/2$ 의 $\theta^2/12$ 배이므로, $\theta=0.3\ \mathrm{rad}$(약 17°)에서 상대 오차가 1 % 안팎이다.

<!-- fig:cmech-8-quadratic-approx -->

#### 디딤 예제 1 — 두 용수철 사이의 물체

질량 $m$ 인 물체가 수평면에서 두 벽 사이에 힘상수 $k$, 자연 길이 $l_0$ 인 용수철 두 개로 매여 있다. 벽 사이 거리는 $2l$ ($l>l_0$, 용수철이 늘어나 장력 $\tau_0=k(l-l_0)$ 을 받는다. 장력은 일반물리학의 $T$ 대신 $\tau$ 로 쓴다)이다. 물체가 줄에 수직 방향으로 $y$ 만큼 비켜날 때 $U(y)$ 를 2차까지 전개하시오.

**풀이** 각 용수철의 길이는 $\sqrt{l^2+y^2}\approx l+y^2/2l$ 이므로

$$
U = 2\cdot\frac12k\left(\sqrt{l^2+y^2}-l_0\right)^2
\approx k(l-l_0)^2 + k(l-l_0)\frac{y^2}{l} + O(y^4)
$$

따라서 가로 방향의 유효 힘상수는 $2\tau_0/l$ 이다. **의미** 가로 진동의 복원력은 용수철의 힘상수 $k$ 가 아니라 **장력** $\tau_0$ 이 만든다. ⑥에서 구슬이 달린 줄의 퍼텐셜 에너지를 이 방식으로 세운다. ($l=l_0$ 이면 2차 항이 사라져 진동이 비조화적이 된다.)

### 디딤돌 2. 일반화 고유값 문제 $\mathsf{K}\mathbf{a}=\lambda\mathsf{M}\mathbf{a}$

수학 도구 「선형대수」에서는 질량이 모두 같을 때 보통 고유값 문제 $\mathsf{K}\mathbf{a}=\omega^2m\mathbf{a}$ 를, 질량이 다를 때는 질량 가중 좌표로 바꿔 푸는 법을 보았다. 이 단원에서는 질량 행렬이 대각선이 아닌 경우(이중 진자처럼 운동 에너지에 $\dot{q}_1\dot{q}_2$ 항이 있는 경우)까지 다루므로 일반화 고유값 문제를 직접 푼다.

$$
(\mathsf{K}-\lambda\mathsf{M})\mathbf{a}=0
\quad\Longrightarrow\quad
\det(\mathsf{K}-\lambda\mathsf{M})=0
$$

$\mathsf{M}$, $\mathsf{K}$ 가 $n\times n$ 이면 이 행렬식은 $\lambda$ 의 $n$ 차 다항식이고 근이 $n$ 개이다. 각 근을 다시 넣어 $\mathbf{a}$ 의 성분 비를 구한다. 수치 계산에서는 `scipy.linalg.eigh(K, M)` 이 이 문제를 직접 푼다.

#### 디딤 예제 2 — 2×2 일반화 고유값 문제

$\mathsf{K}=\begin{pmatrix}3&-1\\-1&1\end{pmatrix}$, $\mathsf{M}=\begin{pmatrix}2&0\\0&1\end{pmatrix}$ 일 때 $\lambda$ 와 $\mathbf{a}$ 를 구하시오.

**풀이** $\det\begin{pmatrix}3-2\lambda&-1\\-1&1-\lambda\end{pmatrix}=(3-2\lambda)(1-\lambda)-1=2\lambda^2-5\lambda+2=0$ 에서 $\lambda=\frac12,\ 2$. 첫째 행 $(3-2\lambda)a_1=a_2$ 에서 $\lambda=\frac12$ 이면 $\mathbf{a}=(1,2)$, $\lambda=2$ 이면 $\mathbf{a}=(1,-1)$. 두 벡터는 보통의 뜻으로는 직교하지 않지만($1\cdot1+2\cdot(-1)=-1$), $\mathsf{M}$ 을 끼우면 $2\cdot1\cdot1+1\cdot2\cdot(-1)=0$ 으로 직교한다. 이 **$\mathsf{M}$-직교성**을 STEP 3 ②에서 증명한다.

### 디딤돌 3. 삼각 함수의 합과 복소 지수 표현

맥놀이와 파동 묶음은 모두 진동수가 조금 다른 두 진동의 합이다.

$$
\begin{aligned}&\cos\omega_1t+\cos\omega_2t\\&= 2\cos\!\left(\frac{\omega_2-\omega_1}{2}t\right)\cos\!\left(\frac{\omega_1+\omega_2}{2}t\right)\end{aligned}
$$

느리게 변하는 앞의 인수가 **포락선**, 빠른 뒤의 인수가 **반송파**이다. 계산은 고전역학 「진동」에서처럼 복소 지수로 하고 마지막에 실수부를 취하면 편하다. 미분이 곱하기로 바뀌어 선형 미분방정식이 대수 방정식이 되기 때문이다.

| 넣는 해 | 미분이 바뀌는 꼴 | 미분방정식에서 남는 것 |
|---|---|---|
| 진동 $\mathbf{q}=\mathbf{a}e^{i\omega t}$ | $d^2/dt^2\to-\omega^2$ | $\mathsf{M}\ddot{\mathbf{q}}+\mathsf{K}\mathbf{q}=0$ 이 $(\mathsf{K}-\omega^2\mathsf{M})\mathbf{a}=0$ 으로 |
| 진행파 $e^{i(kx-\omega t)}$ | $\partial/\partial x\to ik$, $\partial/\partial t\to-i\omega$ | $\omega$ 와 $k$ 사이의 관계식(⑦) |

### 디딤돌 4. 푸리에 사인 급수 — 줄의 초기 모양 분해

수학 도구 「편미분방정식과 특수 함수」에서 본 대로 $[0,L]$ 에서 양 끝이 0인 함수는 사인 함수로 전개된다.

$$
f(x)=\sum_{n=1}^{\infty}b_n\sin\frac{n\pi x}{L},
\qquad
b_n=\frac{2}{L}\int_0^Lf(x)\sin\frac{n\pi x}{L}\,dx
$$

계수를 꺼내는 근거는 직교성 $\int_0^L\sin(n\pi x/L)\sin(m\pi x/L)\,dx=\frac{L}{2}\delta_{nm}$ 이다. 이 단원에서는 이산 사슬에도 같은 직교성(합으로 된)이 있다는 것을 ⑥에서 보고, ⑩에서 줄의 에너지를 모드별로 나누는 데 이 직교성을 다시 쓴다.

#### 디딤 예제 3 — 삼각형 함수의 전개

$f(x)$ 가 $x=d$ 에서 높이 $h$ 인 꼭짓점을 가진 삼각형(양 끝 0)일 때 $b_n$ 을 구하시오.

**풀이** $0\le x\le d$ 에서 $f=hx/d$, $d\le x\le L$ 에서 $f=h(L-x)/(L-d)$. 두 구간에서 부분 적분하면 $x=d$ 에서의 경계 항이 상쇄되고 남는 항은

$$
b_n=\frac{2hL^2}{n^2\pi^2\,d(L-d)}\sin\frac{n\pi d}{L}
$$

이다(sympy 로 검산). **점검** $d=L/2$ 이면 $b_n=\dfrac{8h}{n^2\pi^2}\sin\dfrac{n\pi}{2}$ 로 짝수 $n$ 이 사라진다. 가운데를 뜯은 줄에서 짝수 배음이 없는 까닭이다(⑩).

---

## STEP 3. 📘 핵심 개념

### ① 두 결합 진동자 — 기준 모드와 맥놀이

길이 $l$, 질량 $m$ 인 같은 진자 두 개의 추를 힘상수 $k$ 인 가벼운 용수철로 잇는다. 진자가 평형일 때 용수철은 자연 길이라 하자. 작은 진동에서 추의 수평 변위를 $x_1$, $x_2$ 로 쓰면($x_i=l\theta_i$) 라그랑지안은

$$
\mathcal{L}=\frac12m\dot{x}_1^2+\frac12m\dot{x}_2^2
-\frac{mg}{2l}\left(x_1^2+x_2^2\right)
-\frac12k(x_2-x_1)^2
$$

이다. 중력 항은 $mgl(1-\cos\theta)\approx\frac12mgl\theta^2=\frac{mg}{2l}x^2$ 에서 왔다. 오일러–라그랑주 방정식은

$$
\begin{aligned}
m\ddot{x}_1 &= -\frac{mg}{l}x_1 + k(x_2-x_1)\\
m\ddot{x}_2 &= -\frac{mg}{l}x_2 - k(x_2-x_1)
\end{aligned}
$$

두 식이 서로의 변수를 품고 있어서(**결합**, coupling) 따로 풀 수 없다.

<!-- fig:cmech-8-coupled-pendulums -->

**결합을 푸는 좌표.** 두 식을 더하고 빼 보자. $X_\pm=x_1\pm x_2$ 로 두면

$$
\ddot{X}_+=-\frac{g}{l}X_+,
\qquad
\ddot{X}_-=-\left(\frac{g}{l}+\frac{2k}{m}\right)X_-
$$

로 결합이 풀린다. 한 좌표만 움직이는 두 운동을 나란히 놓으면 이렇다.

| 움직이는 좌표 | 두 진자 | 용수철 | 각진동수 |
|---|---|---|---|
| $X_+$ 만 ($X_-=0$) | $x_1=x_2$, 함께 흔들린다 | 늘지 않으므로 홀로 있는 진자와 같다 | $\omega_1=\sqrt{g/l}$ |
| $X_-$ 만 ($X_+=0$) | $x_1=-x_2$, 반대로 흔들린다 | 가운데가 움직이지 않으므로 각 추가 길이가 절반인 용수철(힘상수 $2k$)에 매인 것과 같다 | $\omega_2=\sqrt{g/l+2k/m}$ |

이렇게 **모든 좌표가 같은 진동수, 같은 위상(또는 반대 위상)으로 함께 움직이는 운동**을 **기준 진동 방식**(normal mode, 줄여서 **기준 모드**)이라 한다.

#### 맥놀이와 에너지 주고받기

진자 1만 $x_1=A$ 로 당겼다가 가만히 놓으면 $X_+(0)=X_-(0)=A$, 처음 속도는 0이다. 각 기준 좌표는 자기 진동수로 흔들리므로

$$
\begin{aligned}
x_1&=\frac{A}{2}\left(\cos\omega_1t+\cos\omega_2t\right)=A\cos\frac{\Delta\omega\,t}{2}\,\cos\bar{\omega}t\\
x_2&=\frac{A}{2}\left(\cos\omega_1t-\cos\omega_2t\right)=A\sin\frac{\Delta\omega\,t}{2}\,\sin\bar{\omega}t
\end{aligned}
$$

($\Delta\omega=\omega_2-\omega_1$, $\bar{\omega}=(\omega_1+\omega_2)/2$). 두 진자는 빠른 진동수 $\bar{\omega}$ 로 흔들리고, 진폭은 $\cos$ 와 $\sin$ 으로 느리게 바뀐다. 결합이 약하면($k\ll mg/l$) 용수철에 저장된 에너지는 작으므로 각 진자의 에너지는 진폭의 제곱에 비례해

$$
E_1(t)\approx E\cos^2\frac{\Delta\omega\,t}{2},
\qquad
E_2(t)\approx E\sin^2\frac{\Delta\omega\,t}{2}
$$

이다. 에너지가 진자 1에서 진자 2로 **완전히** 넘어가는 데 걸리는 시간은 $\Delta\omega\,t/2=\pi/2$ 에서

$$
t_\text{전달}=\frac{\pi}{\Delta\omega}
$$

이다. 약한 결합에서 $\omega_2=\omega_0\sqrt{1+2k/m\omega_0^2}\approx\omega_0+k/m\omega_0$ ($\omega_0=\sqrt{g/l}$) 이므로 $\Delta\omega\approx k/(m\omega_0)$, 결합이 약할수록 주고받기가 느리다.

> [!IMPORTANT]
> 완전한 전달이 일어나는 것은 두 진자가 **같을 때**뿐이다. 진자의 길이가 다르면 기준 모드가 $(1,\pm1)$ 이 아니어서 한 진자만 당긴 상태가 두 모드에 같은 비율로 나뉘지 않고, 에너지는 일부만 오간다. 서로 공명하는 두 계 사이에서만 에너지가 크게 옮겨 간다는 이 원리는 양자역학의 2준위계(양자역학 「양자역학의 형식 체계」)에서 그대로 다시 나온다.

#### 예제 1 — 결합 진자의 에너지 전달 시간

길이 $0.800\ \mathrm{m}$, 질량 $0.200\ \mathrm{kg}$ 인 두 진자를 $k=0.150\ \mathrm{N/m}$ 인 용수철로 이었다. ($g=9.80\ \mathrm{m/s^2}$)
(1) 두 기준 모드의 각진동수와 주기를 구하시오. (2) 진자 1만 당겼다 놓을 때 에너지가 진자 2로 완전히 옮겨 가는 시간을 구하고, 약한 결합 근사와 비교하시오.

**풀이**
(1) $\omega_1=\sqrt{9.80/0.800}=3.500\ \mathrm{rad/s}$ ($T_1=1.795\ \mathrm{s}$), $\omega_2=\sqrt{12.25+2(0.150)/0.200}=\sqrt{13.75}=3.708\ \mathrm{rad/s}$ ($T_2=1.694\ \mathrm{s}$).
(2) $\Delta\omega=0.208\ \mathrm{rad/s}$, $t_\text{전달}=\pi/0.208=15.1\ \mathrm{s}$. 근사식은 $\Delta\omega\approx k/m\omega_0=0.150/(0.200\times3.500)=0.214\ \mathrm{rad/s}$ 로 3 % 크다.

**점검** $k\to0$ 이면 $\Delta\omega\to0$, $t_\text{전달}\to\infty$ 로 에너지가 영영 넘어가지 않는다. 한 번 전달되는 동안 진자는 $15.1/1.74\approx9$ 번쯤 흔들린다. 이 숫자가 클수록 '느린 포락선 + 빠른 진동'이라는 그림이 잘 맞는다.

<!-- fig:cmech-8-beats-energy -->

#### ✔ 바로 확인

1. (O/X) 결합 진자의 같은 위상 모드의 진동수는 용수철의 힘상수에 의존한다.
2. 빈칸: 진자 1만 당겼다 놓았을 때 에너지가 완전히 넘어가는 시간은 $\pi/(\quad)$ 이다.
3. 예제 1에서 용수철을 $k=0.600\ \mathrm{N/m}$ 로 바꾸면 $\omega_2$ 는?

<details>
<summary>정답</summary>

1. X — 두 추가 같이 움직이면 용수철이 늘지 않으므로 $\omega_1=\sqrt{g/l}$ 이다.
2. $\omega_2-\omega_1$ (두 기준 모드의 각진동수 차)
3. $\sqrt{12.25+6.00}=4.27\ \mathrm{rad/s}$

</details>

### ② 작은 진동의 일반 이론 — 질량 행렬과 힘 상수 행렬

①에서는 운 좋게 더하고 빼는 것만으로 결합이 풀렸다. 자유도가 많거나 대칭이 없으면 그런 요령이 보이지 않는다. 일반 절차를 세우자.

**가정.** 일반화 좌표 $q_1,\dots,q_n$ 으로 기술되는 계가 있고, 구속 조건은 시간에 의존하지 않는다(고전역학 「변분 원리와 라그랑주 역학」의 경우들 대부분). 그러면 운동 에너지(일반물리학의 $K$ 를 이 과목에서는 $T$ 로 쓴다)는 속도의 2차 형식 $T=\frac12\sum_{ij}m_{ij}(\mathbf{q})\dot{q}_i\dot{q}_j$ 이다. $\mathbf{q}=0$ 이 $U$ 의 극소점(안정 평형)이라 하자.

**전개.** 작은 진동에서 $q$ 와 $\dot{q}$ 를 모두 1차 작은 양으로 본다. $T$ 는 이미 $\dot{q}$ 의 2차이므로 $m_{ij}(\mathbf{q})$ 는 평형값 $m_{ij}(0)$ 으로 두면 되고(나머지는 3차 이상), $U$ 는 디딤돌 1처럼 2차까지 전개한다.

$$
\mathcal{L}\approx\frac12\dot{\mathbf{q}}^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}-\frac12\mathbf{q}^{\mathsf{T}}\mathsf{K}\mathbf{q},
\qquad
M_{ij}=m_{ij}(0),\ \ K_{ij}=\left.\frac{\partial^2U}{\partial q_i\partial q_j}\right|_0
$$

$\mathsf{M}$ 을 **질량 행렬**(관성 행렬), $\mathsf{K}$ 를 **힘 상수 행렬**(강성 행렬)이라 한다. 둘 다 대칭이고, 운동 에너지는 움직이기만 하면 양수이므로 $\mathsf{M}$ 은 **양의 정부호**이다($\dot{\mathbf{q}}\neq0$ 이면 $\dot{\mathbf{q}}^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}>0$).

**운동 방정식.** $\partial\mathcal{L}/\partial\dot{q}_i=\sum_jM_{ij}\dot{q}_j$, $\partial\mathcal{L}/\partial q_i=-\sum_jK_{ij}q_j$ 이므로

$$
\mathsf{M}\ddot{\mathbf{q}}+\mathsf{K}\mathbf{q}=0
$$

$n$ 개의 결합된 선형 방정식이다. 모든 좌표가 같은 진동수로 움직이는 해 $\mathbf{q}(t)=\mathbf{a}\,e^{i\omega t}$ (실수부를 취한다)를 찾으면

$$
\boxed{\;(\mathsf{K}-\omega^2\mathsf{M})\,\mathbf{a}=0,\qquad\det(\mathsf{K}-\omega^2\mathsf{M})=0\;}
$$

이 행렬식 조건을 **영년 방정식**(secular equation, 특성 방정식)이라 한다. 근 $\omega_r^2$ ($r=1,\dots,n$)이 기준 모드의 진동수, 대응하는 $\mathbf{a}_r$ 가 모드의 모양이다.

#### 세 가지 성질의 증명

**(가) $\omega^2$ 은 실수이다.** 해가 복소수일 가능성을 열어 두고 $\mathsf{K}\mathbf{a}=\omega^2\mathsf{M}\mathbf{a}$ 의 양변 왼쪽에 $\mathbf{a}^{*\mathsf{T}}$ 를 곱하면 $\mathbf{a}^{*\mathsf{T}}\mathsf{K}\mathbf{a}=\omega^2\,\mathbf{a}^{*\mathsf{T}}\mathsf{M}\mathbf{a}$. 실대칭 행렬 $\mathsf{S}$ 에 대해 $\mathbf{a}^{*\mathsf{T}}\mathsf{S}\mathbf{a}$ 는 켤레를 취해도 같으므로(전치하고 켤레를 취하면 자기 자신) 실수이다. 따라서

$$
\omega^2=\frac{\mathbf{a}^{*\mathsf{T}}\mathsf{K}\mathbf{a}}{\mathbf{a}^{*\mathsf{T}}\mathsf{M}\mathbf{a}}
$$

는 실수이고, 분모는 양수이다. $\mathbf{a}$ 도 실수 벡터로 고를 수 있다.

**(나) 안정 평형이면 $\omega^2>0$.** 극소점에서는 $\mathsf{K}$ 가 양의 정부호이므로 위 식의 분자도 양수이다. 반대로 $\mathsf{K}$ 에 음의 고유 방향이 있으면(안장점, 극대점) 어떤 모드에서 $\omega^2<0$ 이 되어 $e^{i\omega t}$ 가 $e^{\pm\gamma t}$ ($\gamma=\sqrt{-\omega^2}$) 로 바뀐다. 작은 흔들림이 지수적으로 커지므로 평형은 **불안정**하다. 영년 방정식은 진동수뿐 아니라 평형의 안정성도 판정한다.

<!-- fig:cmech-8-omega-squared-sign -->

**(다) 서로 다른 모드는 $\mathsf{M}$-직교한다.** $\mathsf{K}\mathbf{a}_r=\omega_r^2\mathsf{M}\mathbf{a}_r$ 의 왼쪽에 $\mathbf{a}_s^{\mathsf{T}}$, $\mathsf{K}\mathbf{a}_s=\omega_s^2\mathsf{M}\mathbf{a}_s$ 의 왼쪽에 $\mathbf{a}_r^{\mathsf{T}}$ 를 곱해 빼면, $\mathsf{K}$, $\mathsf{M}$ 이 대칭이므로 $\mathbf{a}_s^{\mathsf{T}}\mathsf{K}\mathbf{a}_r=\mathbf{a}_r^{\mathsf{T}}\mathsf{K}\mathbf{a}_s$ 이고

$$
0=(\omega_r^2-\omega_s^2)\,\mathbf{a}_s^{\mathsf{T}}\mathsf{M}\mathbf{a}_r
\quad\Longrightarrow\quad
\mathbf{a}_s^{\mathsf{T}}\mathsf{M}\mathbf{a}_r=0\ \ (\omega_r\neq\omega_s)
$$

이다. 두 모드의 진동수가 같으면(**축퇴**) 그 둘이 펼치는 평면 안에서 $\mathsf{M}$-직교인 두 벡터를 골라 쓰면 된다(그람–슈미트). 이때 $\mathbf{a}_s^{\mathsf{T}}\mathsf{K}\mathbf{a}_r=0$ 도 함께 성립한다.

<!-- fig:cmech-8-m-orthogonality -->

> [!TIP]
> 💡 **요령** — 영년 방정식을 풀기 전에 **대칭**을 먼저 본다. 계가 좌우 대칭이면 모드는 대칭(짝) 모드와 반대칭(홀) 모드로 나뉘므로, 그 모양을 넣어 보면 행렬식을 풀지 않고도 진동수가 나오는 경우가 많다. ①의 $(1,\pm1)$ 이 그 예이다.

#### 예제 2 — 질량이 다른 두 물체

벽–용수철($k$)–물체 1(질량 $m$)–용수철($k$)–물체 2(질량 $2m$)–용수철($k$)–벽이 일직선으로 놓여 있다. 기준 모드의 진동수와 모양을 구하고 $\mathsf{M}$-직교성을 확인하시오.

**풀이** $U=\frac12kx_1^2+\frac12k(x_2-x_1)^2+\frac12kx_2^2$ 에서

$$
\mathsf{K}=k\begin{pmatrix}2&-1\\-1&2\end{pmatrix},
\qquad
\mathsf{M}=m\begin{pmatrix}1&0\\0&2\end{pmatrix}
$$

$\lambda=m\omega^2/k$ 로 두면 $(2-\lambda)(2-2\lambda)-1=2\lambda^2-6\lambda+3=0$, 따라서

$$
\omega^2=\frac{k}{m}\cdot\frac{3\mp\sqrt3}{2}=0.634\,\frac{k}{m},\ \ 2.366\,\frac{k}{m}
$$

첫째 행 $(2-\lambda)a_1=a_2$ 에서 $\mathbf{a}_1=\left(1,\ \frac{1+\sqrt3}{2}\right)=(1,\,1.366)$, $\mathbf{a}_2=\left(1,\ \frac{1-\sqrt3}{2}\right)=(1,\,-0.366)$.
$\mathbf{a}_1^{\mathsf{T}}\mathsf{M}\mathbf{a}_2=m\left[1+2\cdot\frac{(1+\sqrt3)(1-\sqrt3)}{4}\right]=m\left[1+2\cdot\frac{-2}{4}\right]=0$.

**점검** 무거운 물체가 있으므로 두 진동수 모두 같은 질량 $m$ 인 경우($k/m$, $3k/m$)보다 작다. 느린 모드에서는 무거운 물체가 더 크게, 빠른 모드에서는 가벼운 물체가 더 크게 움직인다. 빠른 진동은 가벼운 쪽이 주로 맡는다는 것이 일반적인 경향이다(분자에서 가벼운 수소를 포함한 결합의 신축 진동수가 높은 것이 그 예이다).

#### ✔ 바로 확인

1. (O/X) 질량 행렬은 언제나 대각 행렬이다.
2. 어떤 계의 영년 방정식을 풀었더니 $\omega^2$ 하나가 음수였다. 평형점은 안정한가?
3. 빈칸: 서로 다른 진동수의 두 모드 $\mathbf{a}_r$, $\mathbf{a}_s$ 사이에는 $\mathbf{a}_r^{\mathsf{T}}(\quad)\mathbf{a}_s=0$ 이 성립한다.

<details>
<summary>정답</summary>

1. X — 이중 진자처럼 운동 에너지에 $\dot{q}_1\dot{q}_2$ 항이 있으면 비대각 성분이 생긴다(④).
2. 불안정하다 — 그 모드 방향으로 흔들림이 $e^{\gamma t}$ 로 커진다.
3. $\mathsf{M}$ (그리고 $\mathsf{K}$)

</details>

### ③ 기준 좌표 — 결합을 풀어 주는 좌표

②의 $\mathbf{a}_r$ 를 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r=1$ 이 되게 규격화하고 열로 늘어놓은 행렬을 $\mathsf{A}=(\mathbf{a}_1\ \cdots\ \mathbf{a}_n)$ (**모드 행렬**)이라 하자. $\mathsf{M}$-직교성과 고유값 식을 행렬로 쓰면

$$
\mathsf{A}^{\mathsf{T}}\mathsf{M}\mathsf{A}=\mathsf{1},
\qquad
\mathsf{A}^{\mathsf{T}}\mathsf{K}\mathsf{A}=\mathrm{diag}(\omega_1^2,\dots,\omega_n^2)
$$

이다. 즉 $\mathsf{A}$ 는 **두 대칭 행렬을 동시에 대각화**한다. 이제 새 좌표 $\mathbf{Q}$ 를

$$
\mathbf{q}=\mathsf{A}\mathbf{Q}=\sum_rQ_r\mathbf{a}_r,
\qquad
Q_r=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}
$$

로 정의하면(둘째 식은 첫째 식의 양변에 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}$ 을 곱해 얻는다) 라그랑지안이

$$
\begin{aligned}\mathcal{L}&=\frac12\dot{\mathbf{Q}}^{\mathsf{T}}(\mathsf{A}^{\mathsf{T}}\mathsf{M}\mathsf{A})\dot{\mathbf{Q}}\\&\quad-\frac12\mathbf{Q}^{\mathsf{T}}(\mathsf{A}^{\mathsf{T}}\mathsf{K}\mathsf{A})\mathbf{Q}\\&=\sum_{r=1}^{n}\left(\frac12\dot{Q}_r^2-\frac12\omega_r^2Q_r^2\right)\end{aligned}
$$

가 된다. $Q_r$ 을 **기준 좌표**(normal coordinate)라 한다. 결합된 $n$ 자유도 계가 **서로 독립인 조화 진동자 $n$ 개의 합**으로 바뀌었다. 각 $Q_r$ 은 $\ddot{Q}_r=-\omega_r^2Q_r$ 을 따로 만족하고, 에너지도 모드마다 따로 보존된다.

$$
E=\sum_rE_r,\qquad E_r=\frac12\dot{Q}_r^2+\frac12\omega_r^2Q_r^2
$$

#### 초기값 문제를 푸는 절차

처음 위치와 속도에서 나중 운동을 얻는 계산은 네 단계이다.

| 단계 | 하는 일 | 쓰는 식 |
|---|---|---|
| 1 | $\mathsf{M}$, $\mathsf{K}$ 를 세우고 $\omega_r$, $\mathbf{a}_r$ 를 구한다 | $\det(\mathsf{K}-\omega^2\mathsf{M})=0$, 규격화 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r=1$ |
| 2 | 초기 조건을 모드로 투영한다 | $Q_r(0)=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)$, $\dot{Q}_r(0)=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}(0)$ |
| 3 | 각 모드를 따로 푼다 | $Q_r(t)=Q_r(0)\cos\omega_rt+\dfrac{\dot{Q}_r(0)}{\omega_r}\sin\omega_rt$ |
| 4 | 다시 합친다 | $\mathbf{q}(t)=\sum_rQ_r(t)\mathbf{a}_r$ |

규격화하지 않은 $\mathbf{a}_r$ 를 쓰면 2단계의 투영을 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)/(\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r)$ 로 나누어 계수 $c_r$ ($\mathbf{q}=\sum c_r\mathbf{a}_r$)를 얻는다. 투영에 **$\mathsf{M}$ 을 끼우는 것**을 빠뜨리지 않는 것이 핵심이다. 질량이 다르면 보통의 내적으로는 성분이 바르게 나오지 않는다.

> [!NOTE]
> ①의 $X_\pm=x_1\pm x_2$ 는 규격화만 다를 뿐 기준 좌표이다. $\mathbf{a}_\pm=(1,\pm1)/\sqrt{2m}$ 으로 규격화하면 $Q_\pm=\sqrt{m/2}\,(x_1\pm x_2)$ 이다. 고전역학 「강체의 운동」에서 관성 텐서의 주축을 찾으면 회전 운동 에너지가 $\frac12\sum I_i\omega_i^2$ 로 갈라진 것과 같은 일을, 여기서는 운동 에너지와 퍼텐셜 에너지에 **동시에** 한다.

#### 예제 3 — 한 물체만 당겼을 때 모드별 에너지

예제 2의 계에서 물체 1만 $x_1=d$ 로 당기고(물체 2는 평형 위치) 가만히 놓았다. 처음 에너지가 두 모드에 어떻게 나뉘는가?

**풀이** 처음 에너지는 $E=\frac12\mathbf{q}^{\mathsf{T}}\mathsf{K}\mathbf{q}=\frac12(2k)d^2=kd^2$. 규격화하지 않은 모드로 계수를 구한다.

$$
c_r=\frac{\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)}{\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r}=\frac{md}{m(1+2\alpha_r^2)},
\qquad\alpha_{1,2}=\frac{1\pm\sqrt3}{2}
$$

$1+2\alpha_1^2=3+\sqrt3$, $1+2\alpha_2^2=3-\sqrt3$ 이므로 $c_1=d/(3+\sqrt3)=0.2113\,d$, $c_2=d/(3-\sqrt3)=0.7887\,d$ ($c_1+c_2=d$ 로 처음 변위가 맞는다). 모드 에너지는 $E_r=\frac12c_r^2\omega_r^2(\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r)$ 이므로

$$
E_1=\frac12\cdot\frac{d^2}{(3+\sqrt3)^2}\cdot\frac{3-\sqrt3}{2}\frac{k}{m}\cdot m(3+\sqrt3)=\frac{2-\sqrt3}{4}kd^2=0.067\,kd^2
$$

같은 방법으로 $E_2=\frac{2+\sqrt3}{4}kd^2=0.933\,kd^2$.

**점검** $E_1+E_2=kd^2=E$ 로 에너지가 정확히 나뉜다(교차 항이 없다는 것이 $\mathsf{M}$·$\mathsf{K}$-직교성의 결과이다). 가벼운 물체를 당기는 운동은 가벼운 쪽이 크게 움직이는 빠른 모드와 닮았으므로 에너지의 93 % 가 빠른 모드에 들어간다. 이 계에서는 에너지의 대부분이 한 모드에 있으므로 ①과 같은 뚜렷한 에너지 주고받기는 일어나지 않는다.

#### ✔ 바로 확인

1. (O/X) 기준 좌표로 쓰면 운동 에너지와 퍼텐셜 에너지가 모두 각 모드의 제곱 항의 합이 된다.
2. 빈칸: 초기 변위 $\mathbf{q}(0)$ 에서 규격화된 모드 $r$ 의 기준 좌표는 $Q_r(0)=\mathbf{a}_r^{\mathsf{T}}(\quad)\mathbf{q}(0)$ 이다.
3. 기준 좌표 $Q_r$ 의 에너지 $E_r$ 은 시간에 따라 변하는가?

<details>
<summary>정답</summary>

1. O — 교차 항이 사라진다.
2. $\mathsf{M}$
3. 변하지 않는다 — 각 모드는 독립인 조화 진동자이므로 모드 에너지가 따로 보존된다(작은 진동 근사 안에서).

</details>

### ④ 풀이 예 Ⅰ — 이중 진자

고전역학 「변분 원리와 라그랑주 역학」에서 이중 진자(위 진자: 길이 $l_1$, 추 $m_1$ / 아래 진자: 길이 $l_2$, 추 $m_2$, 연직선에서 잰 각 $\theta_1$, $\theta_2$)의 라그랑지안을 세웠다.

$$
\begin{aligned}
T&=\frac12(m_1+m_2)l_1^2\dot\theta_1^2+\frac12m_2l_2^2\dot\theta_2^2+m_2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)\\
U&=-(m_1+m_2)gl_1\cos\theta_1-m_2gl_2\cos\theta_2
\end{aligned}
$$

이 계의 일반적인 운동은 혼돈적이지만(고전역학 「해밀턴 역학과 비선형 동역학」), 작은 진동은 ②의 절차로 정확히 풀린다. $T$ 에서는 $\cos(\theta_1-\theta_2)\to1$ 로 두고, $U$ 에서는 $\cos\theta\approx1-\theta^2/2$ 로 전개한다.

$$
\mathsf{M}=\begin{pmatrix}(m_1+m_2)l_1^2&m_2l_1l_2\\m_2l_1l_2&m_2l_2^2\end{pmatrix},
\qquad
\mathsf{K}=\begin{pmatrix}(m_1+m_2)gl_1&0\\0&m_2gl_2\end{pmatrix}
$$

이번에는 **질량 행렬에 비대각 성분**이 있고 힘 상수 행렬은 대각이다. 결합이 용수철이 아니라 **관성**(위 추가 움직이면 아래 추의 받침점이 움직인다)을 통해 일어나기 때문이다. 앞에서 다룬 계와 견주면 비대각 성분이 놓인 자리가 다르다.

| 계 (좌표) | 질량 행렬 $\mathsf{M}$ | 힘 상수 행렬 $\mathsf{K}$ | 결합을 만드는 것 |
|---|---|---|---|
| ①의 결합 진자 ($x_1,x_2$) | $\begin{pmatrix}m&0\\0&m\end{pmatrix}$ | $\begin{pmatrix}mg/l+k&-k\\-k&mg/l+k\end{pmatrix}$ | 용수철: $\mathsf{K}$ 의 비대각 성분 |
| 예제 2의 두 물체 ($x_1,x_2$) | $\begin{pmatrix}m&0\\0&2m\end{pmatrix}$ | $\begin{pmatrix}2k&-k\\-k&2k\end{pmatrix}$ | 용수철: $\mathsf{K}$ 의 비대각 성분 |
| 이중 진자 ($\theta_1,\theta_2$) | 비대각 성분 $m_2l_1l_2$ | 대각 행렬 | 관성: $\mathsf{M}$ 의 비대각 성분 |

#### 같은 길이일 때의 일반해

$l_1=l_2=l$ 이면 $s=m_2/(m_1+m_2)$, $\lambda=\omega^2l/g$ 로 두어 영년 방정식이

$$
\det\begin{pmatrix}(m_1+m_2)(1-\lambda)&-m_2\lambda\\-m_2\lambda&m_2(1-\lambda)\end{pmatrix}=0
\ \Longrightarrow\ (1-\lambda)^2=s\lambda^2
$$

이 되고, $1-\lambda=\pm\sqrt{s}\,\lambda$ 에서

$$
\omega_\pm^2=\frac{g}{l}\cdot\frac{1}{1\mp\sqrt{s}},
\qquad
\frac{\theta_2}{\theta_1}=\mp\frac{1}{\sqrt{s}}
$$

이다(둘째 행 $-m_2\lambda\theta_1+m_2(1-\lambda)\theta_2=0$ 에서 $\theta_2/\theta_1=\lambda/(1-\lambda)$). 위쪽 부호(+)가 빠른 모드이다. 아래 부호의 느린 모드는 $\theta_2/\theta_1=+1/\sqrt{s}$ 로 같은 쪽으로 기운다.

**극한 점검.**
- $m_2\ll m_1$ ($s\to0$): $\omega_\pm^2\to g/l$. 가벼운 아래 추는 위 진자를 거의 흔들지 못하고, 두 진자가 같은 진동수의 진자처럼 행동한다(약한 결합의 두 같은 진동자 — ①과 같은 맥놀이가 생긴다).
- $m_2\gg m_1$ ($s\to1$): 느린 모드는 $\omega^2\to g/2l$, 즉 무거운 추가 길이 $2l$ 인 진자처럼 흔들리고 가벼운 가운데 추는 그냥 따라간다. 빠른 모드는 $\omega\to\infty$ 로 가벼운 가운데 추가 팽팽한 두 막대 사이에서 빠르게 떠는 운동이다.

#### 예제 4 — 같은 이중 진자의 기준 모드

$m_1=m_2$, $l_1=l_2=0.50\ \mathrm{m}$ 인 이중 진자에서 (1) 두 모드의 각진동수·주기와 모양을 구하고, (2) 일반적인 작은 진동이 주기 운동인지 판단하시오. (3) 두 추를 어떻게 놓고 가만히 놓으면 한 진동수로만 흔들리는가?

**풀이**
(1) $s=1/2$ 이므로 $\lambda=1/(1\mp1/\sqrt2)=2\mp\sqrt2$ 이다. 이 값은 $\mathsf{K}=mgl\,\mathrm{diag}(2,1)$, $\mathsf{M}=ml^2\begin{pmatrix}2&1\\1&1\end{pmatrix}$ 의 영년 방정식 $\lambda^2-4\lambda+2=0$ 에서 바로 얻을 수도 있다.

| 모드 | $\omega^2/(g/l)$ | $\omega$ (rad/s) | 주기 (s) | $\theta_2/\theta_1$ |
|---|---|---|---|---|
| 느린 모드 | $2-\sqrt2=0.586$ | $3.39$ | $1.85$ | $+\sqrt2$ |
| 빠른 모드 | $2+\sqrt2=3.414$ | $8.18$ | $0.768$ | $-\sqrt2$ |

($g/l=19.6\ \mathrm{s^{-2}}$)
(2) 진동수 비가 $\sqrt{(2+\sqrt2)/(2-\sqrt2)}=1+\sqrt2$ 로 무리수이므로, 두 모드가 함께 들어 있는 운동은 처음 상태로 정확히 돌아오지 않는다(**준주기 운동**). 위상 공간에서 궤적이 원환면을 빽빽하게 채운다(고전역학 「해밀턴 역학과 비선형 동역학」).
(3) $\theta_2=\sqrt2\,\theta_1$ (같은 쪽) 으로 놓으면 느린 모드만, $\theta_2=-\sqrt2\,\theta_1$ 로 놓으면 빠른 모드만 흔들린다.

**점검** 두 진동수는 홑진자 $\sqrt{g/l}=4.43\ \mathrm{rad/s}$ 의 양쪽에 놓인다. 두 모드의 $\mathsf{M}$-직교성: $(1,\sqrt2)\,\mathsf{M}\,(1,-\sqrt2)^{\mathsf{T}}\propto2-\sqrt2+\sqrt2-2=0$.

<!-- fig:cmech-8-double-pendulum-modes -->

#### ✔ 바로 확인

1. (O/X) 이중 진자의 결합은 질량 행렬의 비대각 성분에서 생긴다.
2. 같은 이중 진자의 느린 모드에서 $\theta_2/\theta_1$ 은?
3. 아래 추가 위 추보다 매우 무거우면 느린 모드의 각진동수는 어떻게 되는가?

<details>
<summary>정답</summary>

1. O — 퍼텐셜 에너지에는 $\theta_1\theta_2$ 항이 없다.
2. $+\sqrt2\approx1.41$ — 아래 추가 같은 쪽으로 더 크게 기운다.
3. $\sqrt{g/2l}$ — 길이 $2l$ 인 홑진자와 같다.

</details>

### ⑤ 풀이 예 Ⅱ — 선형 삼원자 분자와 영 진동수 모드

수학 도구 「선형대수」에서 축을 따라서만 움직이는 $\mathrm{A{-}B{-}A}$ 분자(바깥 원자 질량 $m_\mathrm{A}$, 가운데 $m_\mathrm{B}$, 결합 힘상수 $k$)의 세 모드를 구했다. 결과를 되짚으면

| 모드 | $\omega^2$ | 모양 $(x_1,x_2,x_3)$ |
|---|---|---|
| 병진 | $0$ | $(1,1,1)$ |
| 대칭 신축 | $k/m_\mathrm{A}$ | $(-1,0,1)$ |
| 비대칭 신축 | $\dfrac{k}{m_\mathrm{A}}\left(1+\dfrac{2m_\mathrm{A}}{m_\mathrm{B}}\right)$ | $(1,\,-2m_\mathrm{A}/m_\mathrm{B},\,1)$ |

여기서는 이 결과를 역학의 눈으로 다시 읽는다.

**영 진동수 모드는 보존 법칙의 그림자이다.** 퍼텐셜 $U=\frac12k(x_2-x_1)^2+\frac12k(x_3-x_2)^2$ 은 분자 전체를 옮겨도($x_i\to x_i+c$) 변하지 않는다. 그 방향으로는 복원력이 없으므로 $\mathsf{K}(1,1,1)^{\mathsf{T}}=0$, 즉 $\omega^2=0$ 이다. 이 모드의 기준 좌표는 $\ddot{Q}=0$ 을 따라 등속으로 움직인다. 고전역학 「변분 원리와 라그랑주 역학」에서 본 대로 병진 대칭이 있으면 운동량이 보존되는데, 바로 그 보존량이 이 모드의 $\dot{Q}$ 이다. 실제로 진동 모드와 병진 모드의 $\mathsf{M}$-직교성

$$
(1,1,1)\,\mathsf{M}\,\mathbf{a}=m_\mathrm{A}a_1+m_\mathrm{B}a_2+m_\mathrm{A}a_3=0
$$

은 "진동 모드에서는 **질량 중심이 움직이지 않는다**"는 말이다. 비대칭 신축의 가운데 원자 진폭 $-2m_\mathrm{A}/m_\mathrm{B}$ 는 이 조건 하나로 정해진다. 3차원에서는 회전 대칭 때문에 회전 모드도 $\omega=0$ 이 되고, 진동 모드는 선형 분자 $3N-5$ 개, 비선형 분자 $3N-6$ 개만 남는다.

**선형 삼원자 분자의 넷째·다섯째 모드.** $3N-5=4$ 이므로 축 방향 신축 두 개 말고도 모드가 둘 더 있다. 분자가 축에서 휘는 **굽힘 모드**이며, 서로 수직인 두 평면에서 휘는 두 모드는 대칭 때문에 진동수가 같다(②의 **축퇴**). 굽힘의 복원력은 결합 길이가 아니라 결합 각의 변화가 만들므로 신축보다 훨씬 약하고, 진동수도 낮다($\mathrm{CO_2}$ 에서 약 $667\ \mathrm{cm^{-1}}$).

<!-- fig:cmech-8-triatomic-modes -->

#### 예제 5 — 이황화 탄소와 이산화 탄소

(1) $\mathrm{CS_2}$ 의 대칭 신축 파수는 약 $658\ \mathrm{cm^{-1}}$ 이다. 위 모형으로 결합 힘상수와 비대칭 신축 파수를 예측하고 관측값(약 $1535\ \mathrm{cm^{-1}}$)과 비교하시오. ($m_\mathrm{S}=32.06\ \mathrm{u}$, $m_\mathrm{C}=12.011\ \mathrm{u}$, $1\ \mathrm{u}=1.661\times10^{-27}\ \mathrm{kg}$, $c=2.998\times10^{10}\ \mathrm{cm/s}$)
(2) 정지한 $\mathrm{CO_2}$ 분자의 한쪽 산소 원자가 축 방향으로 속력 $v_0$ 를 순간적으로 얻었다(다른 원자는 아직 정지). 이 에너지가 병진·대칭 신축·비대칭 신축에 각각 몇 % 씩 나뉘는가? ($m_\mathrm{O}=15.999\ \mathrm{u}$)

**풀이**
(1) $k=m_\mathrm{S}(2\pi c\tilde\nu_\text{대칭})^2=(32.06\times1.661\times10^{-27})(2\pi\times2.998\times10^{10}\times658)^2=818\ \mathrm{N/m}$.
파수비 $\sqrt{1+2(32.06)/12.011}=\sqrt{6.338}=2.518$ 이므로 비대칭 신축은 $658\times2.518\approx1657\ \mathrm{cm^{-1}}$. 관측값보다 약 8 % 크다.
(2) 처음 속도 $\dot{\mathbf{q}}(0)=(v_0,0,0)$, 에너지 $E=\frac12m_\mathrm{O}v_0^2$. 모드 $r$ 에 들어가는 에너지는 $E_r=\dfrac{\left(\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}(0)\right)^2}{2\,\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r}$ 이다.

| 모드 | $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}(0)$ | $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r$ | $E_r/E$ |
|---|---|---|---|
| 병진 $(1,1,1)$ | $m_\mathrm{O}v_0$ | $2m_\mathrm{O}+m_\mathrm{C}$ | $\dfrac{m_\mathrm{O}}{2m_\mathrm{O}+m_\mathrm{C}}=0.364$ |
| 대칭 $(-1,0,1)$ | $-m_\mathrm{O}v_0$ | $2m_\mathrm{O}$ | $\dfrac12=0.500$ |
| 비대칭 | $m_\mathrm{O}v_0$ | $2m_\mathrm{O}+4m_\mathrm{O}^2/m_\mathrm{C}$ | $\dfrac12-\dfrac{m_\mathrm{O}}{2m_\mathrm{O}+m_\mathrm{C}}=0.136$ |

**점검** 세 몫의 합은 1이다. 병진 몫은 질량 중심 운동 에너지 $\frac12(m_\mathrm{O}v_0)^2/M_\text{전체}$ 와 같아야 하고 실제로 같다(고전역학 「다입자계와 충돌·산란」의 운동 에너지 분해). (1)의 8 % 오차는 수학 도구 「선형대수」의 $\mathrm{CO_2}$ 에서와 같은 원인, 즉 두 결합의 늘어남을 곱한 비대각 힘상수를 무시했기 때문이다. 모형의 **모양**은 대칭만으로 정해지므로 맞고, 진동수는 힘장을 더 정교하게 해야 맞는다.

#### ✔ 바로 확인

1. 원자 4개인 선형 분자(예: 아세틸렌)의 진동 모드는 몇 개인가?
2. (O/X) 진동 모드에서는 분자의 질량 중심이 진동한다.
3. 선형 삼원자 분자의 굽힘 모드 두 개의 진동수가 같은 까닭은?

<details>
<summary>정답</summary>

1. $3\times4-5=7$ 개
2. X — 병진 모드와의 $\mathsf{M}$-직교성 때문에 질량 중심은 움직이지 않는다.
3. 분자 축 둘레의 회전 대칭 때문에 서로 수직인 두 평면에서의 굽힘이 동등하기 때문이다(축퇴).

</details>

### ⑥ $N$개의 구슬이 달린 줄 — 고유 모드

이제 자유도를 늘린다. 질량을 무시할 수 있는 줄에 질량 $m$ 인 구슬 $N$ 개가 간격 $a$ 로 달려 있고, 줄은 장력 $\tau$ 로 당겨져 양 끝(구슬 0과 $N+1$ 의 자리)이 고정되어 있다(장력은 $\tau$ 로 쓴다. 일반물리학에서는 $T$ 로 썼다). 줄의 전체 길이는 $L=(N+1)a$ 이다(라그랑지안은 $\mathcal{L}$). 구슬 $j$ 의 가로 변위를 $y_j$ 라 하자($y_0=y_{N+1}=0$).

<!-- fig:cmech-8-beaded-string -->

**라그랑지안.** 구슬 $j$ 와 $j+1$ 사이 줄 조각의 길이는 $\sqrt{a^2+(y_{j+1}-y_j)^2}\approx a+(y_{j+1}-y_j)^2/2a$ 이다. 디딤 예제 1에서 본 대로, 줄이 늘어나는 동안 장력이 거의 일정하면 퍼텐셜 에너지는 장력 × 늘어난 길이이다.

$$
\mathcal{L}=\sum_{j=1}^{N}\frac12m\dot{y}_j^2-\frac{\tau}{2a}\sum_{j=0}^{N}(y_{j+1}-y_j)^2
$$

$y_j$ 는 합의 두 항 $(y_j-y_{j-1})^2$, $(y_{j+1}-y_j)^2$ 에 들어 있으므로 오일러–라그랑주 방정식은

$$
\ddot{y}_j=\omega_0^2\,(y_{j+1}-2y_j+y_{j-1}),
\qquad
\omega_0^2=\frac{\tau}{ma}
$$

이다. 힘 상수 행렬은 대각선에 $2\tau/a$, 바로 옆 대각선에 $-\tau/a$ 가 놓인 **삼중 대각 행렬**이다. 이웃끼리만 결합하는 모든 사슬이 이 모양을 가진다.

**고유 모드의 유도.** $N$ 이 크면 행렬식을 직접 풀 수 없다. 대신 모양을 짐작한다. 모든 구슬이 같은 진동수로 움직이는 $y_j=A_j\cos\omega t$ 를 넣으면

$$
-\omega^2A_j=\omega_0^2\,(A_{j+1}-2A_j+A_{j-1})
$$

이 식은 $j$ 에 대해 계수가 일정한 **차분 방정식**이다. 미분방정식 $A''=-k^2A$ 의 해가 사인인 것처럼, 시험해 $A_j=\sin(j\theta)$ 를 넣어 보자. $\sin(j+1)\theta+\sin(j-1)\theta=2\sin j\theta\cos\theta$ 이므로

$$
-\omega^2\sin j\theta=\omega_0^2(2\cos\theta-2)\sin j\theta
\ \Longrightarrow\
\omega^2=2\omega_0^2(1-\cos\theta)=4\omega_0^2\sin^2\frac{\theta}{2}
$$

$j$ 가 약분되었으므로 모든 구슬에서 식이 성립한다. 남은 것은 경계 조건이다. $\sin(0\cdot\theta)=0$ 이므로 $y_0=0$ 은 저절로 맞고, $y_{N+1}=0$ 에서 $\sin(N+1)\theta=0$, 즉

$$
\boxed{\;\theta_n=\frac{n\pi}{N+1},\qquad
\omega_n=2\omega_0\sin\frac{n\pi}{2(N+1)},\qquad
A_j^{(n)}=\sin\frac{jn\pi}{N+1}\;}
\qquad(n=1,2,\dots,N)
$$

**왜 $N$ 개뿐인가.** $n=N+1$ 이면 모든 $A_j=\sin(j\pi)=0$ 으로 운동이 없다. $n=N+1+p$ 는 $A_j=\sin(j\pi+jp\pi/(N+1))=(-1)^j\sin(jp\pi/(N+1))$ 이고, $n=2(N+1)-p$ 는 $-\sin(jp\pi/(N+1))$ 이 되어 이미 있는 모드와 같다. 구슬이 $N$ 개면 자유도도 모드도 $N$ 개이다. 줄에서는 무한히 많던 모드가 구슬 사슬에서는 끊긴다. 구슬 자리에서만 값을 보면 짧은 파장의 사인과 긴 파장의 사인이 구별되지 않기 때문이다(디지털 신호 처리의 **에일리어싱**과 같은 현상).

**직교성.** 서로 다른 $n$, $n'$ 에 대해

$$
\sum_{j=1}^{N}\sin\frac{jn\pi}{N+1}\sin\frac{jn'\pi}{N+1}=\frac{N+1}{2}\delta_{nn'}
$$

이 성립한다. 질량이 모두 같아서 $\mathsf{M}=m\mathsf{1}$ 이므로 ②의 $\mathsf{M}$-직교성이 보통의 직교성이 된 것이다. 이 이산 직교성이 ⑩에서 쓸 사인 함수의 적분 직교성의 원형이다.

<!-- fig:cmech-8-beaded-modes -->

#### 예제 6 — 구슬 세 개

장력 $\tau=20.0\ \mathrm{N}$ 으로 당긴 줄에 질량 $10.0\ \mathrm{g}$ 인 구슬 세 개가 $a=0.100\ \mathrm{m}$ 간격으로 달려 있다(양 끝 고정, 전체 길이 $0.400\ \mathrm{m}$). 세 모드의 진동수와 모양을 구하시오.

**풀이** $\omega_0=\sqrt{\tau/ma}=\sqrt{20.0/(0.0100\times0.100)}=141.4\ \mathrm{rad/s}$. $N+1=4$ 이므로 $\omega_n=2\omega_0\sin(n\pi/8)$.

| $n$ | $\omega_n$ (rad/s) | $f_n$ (Hz) | 모양 $(A_1,A_2,A_3)$ |
|---|---|---|---|
| 1 | $2\omega_0\sin22.5^\circ=108.2$ | $17.2$ | $(0.707,\ 1,\ 0.707)$ |
| 2 | $2\omega_0\sin45^\circ=200.0$ | $31.8$ | $(1,\ 0,\ -1)$ |
| 3 | $2\omega_0\sin67.5^\circ=261.3$ | $41.6$ | $(0.707,\ -1,\ 0.707)$ |

**점검** $3\times3$ 행렬 $\omega_0^2\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ 의 고유값 $(2-\sqrt2,\,2,\,2+\sqrt2)\omega_0^2$ 과 일치한다. 진동수 비는 $1:1.85:2.41$ 로 정수비($1:2:3$)가 아니다. 이산 사슬의 배음은 **조화적이지 않다**. 모드 2에서는 가운데 구슬이 마디에 있어 가만히 있고, 줄은 사실상 길이 $0.200\ \mathrm{m}$ 에 구슬 하나인 계 두 개로 나뉜다. 실제로 그 계의 진동수 $\sqrt{2\tau/(m\cdot0.100)}=200\ \mathrm{rad/s}$ 와 같다.

#### ✔ 바로 확인

1. 구슬 $N$ 개 사슬의 가장 높은 모드의 진동수는 $N\to\infty$ 에서 어떤 값에 가까워지는가?
2. (O/X) 구슬 사슬의 고유 진동수는 기본 진동수의 정수배이다.
3. $N=4$ 일 때 가장 낮은 모드의 진동수는 $\omega_0$ 의 몇 배인가?

<details>
<summary>정답</summary>

1. $2\omega_0$ — $\sin[N\pi/2(N+1)]\to1$.
2. X — $\sin$ 의 비이므로 정수배가 아니다. $n\ll N$ 일 때만 근사적으로 정수배이다(⑨).
3. $2\sin(\pi/10)=0.618$ 배

</details>

### ⑦ 무한 사슬의 분산 관계 — 차단 진동수와 브릴루앙 영역

⑥의 모드 $\sin(jn\pi/(N+1))\cos\omega_nt$ 는 오른쪽·왼쪽으로 가는 두 진행파의 합(정상파)이다. 끝이 없는 사슬에서는 진행파 자체가 해가 된다. $y_j=\mathrm{Re}\,[A\,e^{i(kja-\omega t)}]$ 를 운동 방정식에 넣으면 $e^{ika}+e^{-ika}-2=-4\sin^2(ka/2)$ 이므로

$$
\boxed{\;\omega(k)=2\omega_0\left\lvert\sin\frac{ka}{2}\right\rvert\;}
$$

이다. 진동수와 파수 사이의 이런 관계를 **분산 관계**(dispersion relation)라 한다. 유한한 사슬의 모드는 이 곡선 위의 점 $k_n=n\pi/L$ ($L=(N+1)a$) 들이다. 실제로 $\omega(k_n)=2\omega_0\sin[n\pi/2(N+1)]$ 로 ⑥과 같다.

<!-- fig:cmech-8-chain-dispersion -->

<!-- sim:mj-beaded-string -->

**네 가지를 읽는다.**

1. **긴 파장에서는 연속 줄과 같다.** $ka\ll1$ 이면 $\sin(ka/2)\approx ka/2$ 이므로 $\omega\approx a\omega_0k=vk$, 여기서 $v=a\omega_0=\sqrt{\tau a/m}=\sqrt{\tau/\mu}$ ($\mu=m/a$ 는 평균 선밀도)는 일반물리학에서 얻은 줄의 파동 속력이다. 파장이 구슬 간격보다 훨씬 길면 파동은 구슬 하나하나를 '보지 못한다'.
2. **파수에는 중복이 있다.** $k$ 를 $k+2\pi/a$ 로 바꾸면 $e^{ikja}$ 가 $e^{ikja}e^{i2\pi j}=e^{ikja}$ 로 그대로이다. 구슬 자리의 변위는 완전히 같으므로 같은 운동이다. 그래서 $-\pi/a<k\le\pi/a$ 만 생각하면 되고, 이 구간을 고체물리학의 말로 **첫째 브릴루앙 영역**이라 한다.
3. **차단 진동수가 있다.** $\omega$ 의 최댓값은 $\omega_\text{max}=2\omega_0$ 이다. 파장이 가장 짧은 $\lambda=2a$ ($k=\pi/a$) 에서 이웃 구슬이 정확히 반대로 움직이며, 이것보다 '빠른' 진동은 사슬에 없다.
4. **영역 끝에서 파동은 멈춘다.** 위상 속도 $v_p=\omega/k$ 와 군속도 $v_g=d\omega/dk$ (⑪)는

$$
v_p=v\,\frac{\sin(ka/2)}{ka/2},\qquad v_g=v\cos\frac{ka}{2}
$$

이다. $k\to\pi/a$ 에서 $v_g\to0$ 이다. 영역 끝의 파동은 오른쪽·왼쪽 성분이 구별되지 않는 정상파이고, 에너지를 나르지 않는다.

#### 차단 진동수 위에서 사슬을 흔들면

사슬의 한 끝을 $\omega>2\omega_0$ 로 흔들면 어떻게 될까? 실수 $k$ 로는 분산 관계를 만족할 수 없다. 그러나 운동 방정식은 여전히 풀린다. $\theta=ka$ 를 복소수 $\pi+i\kappa a$ 로 두면 $\sin^2(\theta/2)=\cos^2(i\kappa a/2)=\cosh^2(\kappa a/2)$ 이므로

$$
\omega=2\omega_0\cosh\frac{\kappa a}{2},
\qquad
y_j\propto(-1)^je^{-\kappa ja}\cos\omega t
$$

이웃 구슬이 번갈아 반대로 움직이면서 진폭이 구슬마다 $e^{-\kappa a}$ 배로 **줄어든다**. 진행하지 않고 사라지는 이런 파를 **에바네센트파**(evanescent wave, 소멸파)라 한다. 마찰이 없으므로 에너지는 흡수되는 것이 아니라 모두 반사된다. 구슬 사슬은 $2\omega_0$ 아래의 진동만 통과시키는 **저역 통과 필터**이다.

<!-- fig:cmech-8-evanescent -->

> [!NOTE]
> 결정 속 원자의 진동은 이 사슬의 3차원판이다. 원자 간격이 $a\sim0.3\ \mathrm{nm}$ 이면 차단 진동수는 수 THz 이고, 긴 파장 쪽 기울기가 음속이다. 원자 두 종류가 번갈아 놓인 사슬에서는 분산 곡선이 두 갈래(음향 가지·광학 가지)로 갈라지고, 진동의 양자인 포논과 그 열용량이 이어진다. 이 내용은 고체물리학 「격자 진동과 포논」에서 다룬다.

#### 예제 7 — 원자 사슬 모형의 차단 진동수와 음속

질량 $m=4.0\times10^{-26}\ \mathrm{kg}$ (약 24 u)인 원자가 간격 $a=0.30\ \mathrm{nm}$ 로 늘어서고, 이웃 원자 사이를 힘상수 $\kappa_s=10\ \mathrm{N/m}$ 인 용수철로 이은 1차원 모형을 생각한다(세로 진동: 위 식에서 $\tau/a$ 대신 $\kappa_s$, 즉 $\omega_0=\sqrt{\kappa_s/m}$; 값은 어림값이다).
(1) 차단 진동수와 긴 파장의 음속을 구하시오. (2) 파장 $4a$ 인 파의 위상 속도와 군속도를 구하시오. (3) 이 사슬을 $1.2\,\omega_\text{max}$ 로 흔들면 진폭은 원자 하나를 지날 때마다 몇 배가 되는가?

**풀이**
(1) $\omega_0=\sqrt{10/4.0\times10^{-26}}=1.58\times10^{13}\ \mathrm{s^{-1}}$, $\omega_\text{max}=3.16\times10^{13}\ \mathrm{s^{-1}}$ ($f_\text{max}=5.0\ \mathrm{THz}$). 음속 $v=a\omega_0=(0.30\times10^{-9})(1.58\times10^{13})=4.7\ \mathrm{km/s}$.
(2) $ka=\pi/2$: $v_p=v\sin(\pi/4)/(\pi/4)=0.900v=4.3\ \mathrm{km/s}$, $v_g=v\cos(\pi/4)=0.707v=3.4\ \mathrm{km/s}$.
(3) $\cosh(\kappa a/2)=1.2$ 에서 $\kappa a=2\,\mathrm{arccosh}\,1.2=1.24$, 진폭비 $-e^{-1.24}=-0.29$ (부호가 번갈아 바뀐다).

**점검** 차단 진동수 수 THz, 음속 수 km/s 는 실제 고체의 크기와 같은 정도이다. $v_g<v_p<v$ 로 짧은 파장일수록 느리다.

#### ✔ 바로 확인

1. (O/X) 구슬 사슬에서 파수 $k$ 와 $k+2\pi/a$ 인 파는 구슬의 운동이 같다.
2. 분산 관계 $\omega=2\omega_0\lvert\sin(ka/2)\rvert$ 에서 군속도가 0이 되는 $k$ 는?
3. 차단 진동수보다 높은 진동수로 사슬 끝을 흔들 때 이웃 구슬의 위상 관계는?

<details>
<summary>정답</summary>

1. O — 구슬 자리에서 $e^{i2\pi j}=1$ 이므로 구별되지 않는다.
2. $k=\pm\pi/a$ (첫째 브릴루앙 영역의 끝)
3. 이웃 구슬이 반대 위상으로 움직이며, 진폭은 지수적으로 줄어든다.

</details>

### ⑧ 결합 진자 사슬 — 통과대와 두 차단 진동수

①의 결합 진자를 $N$ 개로 늘려, 길이 $l$ 인 같은 진자들을 이웃끼리 힘상수 $k$ 인 용수철로 이은 사슬을 생각한다(진자 간격 $a$). 진자 $j$ 의 수평 변위 $x_j$ 에 대해

$$
\ddot{x}_j=-\omega_p^2x_j+\omega_c^2\,(x_{j+1}-2x_j+x_{j-1}),
\qquad
\omega_p^2=\frac{g}{l},\ \ \omega_c^2=\frac{k}{m}
$$

이다. 구슬 사슬과 다른 점은 모든 진자가 **자기 자리로 돌아가려는 복원력**($-\omega_p^2x_j$)을 따로 가진다는 것이다. 진행파를 넣으면

$$
\omega^2(k)=\omega_p^2+4\omega_c^2\sin^2\frac{ka}{2}
$$

이다. 진동수는 $\omega_p$ (모두가 같이 흔들리는 $k=0$ 모드, 용수철이 늘지 않는다)에서 $\sqrt{\omega_p^2+4\omega_c^2}$ (이웃이 반대로 흔들리는 $k=\pi/a$ 모드) 사이의 **띠**(통과대) 안에만 있다. 띠 밖의 진동수로 흔들면 ⑦처럼 $ka$ 를 복소수로 두어야 식이 풀린다. 그러면 위 식의 $\sin^2(ka/2)$ 가 띠 아래에서는 $-\sinh^2(\kappa a/2)$, 띠 위에서는 $\cosh^2(\kappa a/2)$ 로 바뀐다.

| 흔드는 진동수 | $ka$ | 진동수의 식 | 사슬의 움직임 |
|---|---|---|---|
| 띠 아래 ($\omega<\omega_p$) | $i\kappa a$ | $\omega^2=\omega_p^2-4\omega_c^2\sinh^2(\kappa a/2)$ | 진폭이 같은 부호로 줄어든다 |
| 띠 안 | 실수 | $\omega^2=\omega_p^2+4\omega_c^2\sin^2(ka/2)$ | 진행파가 지나간다 |
| 띠 위 ($\omega>\sqrt{\omega_p^2+4\omega_c^2}$) | $\pi+i\kappa a$ | $\omega^2=\omega_p^2+4\omega_c^2\cosh^2(\kappa a/2)$ | 이웃끼리 부호가 번갈며 진폭이 줄어든다 |

결합 진자 사슬은 **띠 통과 필터**이다. 띠의 너비는 결합의 세기 $\omega_c$ 가 정한다. 결합이 약하면 띠가 좁아져 모든 모드가 거의 $\omega_p$ 근처에 몰린다. ①의 두 모드 $\omega_1=\omega_p$, $\omega_2=\sqrt{\omega_p^2+2\omega_c^2}$ 는 $N=2$ 인 경우이다.

> [!TIP]
> 💡 **비유** — 원자 하나하나가 같은 에너지 준위를 가진 채 가까이 모이면 준위가 띠로 퍼진다(고체물리학 「에너지띠」의 꽉 묶음 근사). 결합 진자 사슬의 띠는 그 고전판이다. 홀로 있는 진동자의 진동수 $\omega_p$ 가 띠의 바닥이 되고, 이웃 결합이 띠의 너비를 만든다.

#### 예제 8 — 진자 사슬 필터

길이 $0.25\ \mathrm{m}$, 추의 질량 $50\ \mathrm{g}$ 인 진자들을 간격 $0.20\ \mathrm{m}$ 로 걸고 $k=0.80\ \mathrm{N/m}$ 인 용수철로 이었다. ($g=9.80\ \mathrm{m/s^2}$)
(1) 통과대의 범위를 구하시오. (2) 첫 진자를 $\omega=5.0\ \mathrm{rad/s}$ 로 흔들면 진폭은 진자마다 몇 배가 되며, 다섯째 뒤에는 처음의 몇 %인가? (3) $\omega=8.0\ \mathrm{rad/s}$ 로 흔들면 파장과 군속도는?

**풀이**
(1) $\omega_p^2=39.2\ \mathrm{s^{-2}}$, $\omega_c^2=16.0\ \mathrm{s^{-2}}$ 이므로 $6.26\ \mathrm{rad/s}\le\omega\le\sqrt{39.2+64.0}=10.16\ \mathrm{rad/s}$.
(2) 띠 아래이다. $\sinh^2(\kappa a/2)=(39.2-25.0)/64.0=0.222$, $\kappa a=2\,\mathrm{arcsinh}(0.471)=0.910$. 진폭비 $e^{-0.910}=0.40$, 다섯 진자 뒤에는 $0.40^5\approx0.011$, 약 1 %.
(3) $\sin^2(ka/2)=(64.0-39.2)/64.0=0.3875$, $ka=1.344$, $\lambda=2\pi a/1.344=4.68a=0.94\ \mathrm{m}$. 분산 관계를 미분하면 $2\omega\,d\omega=2\omega_c^2a\sin(ka)\,dk$ 이므로 $v_g=\omega_c^2a\sin(ka)/\omega=16.0\times0.20\times0.974/8.0=0.39\ \mathrm{m/s}$.

**점검** 띠 아래의 진동은 진자의 자연 진동수보다 느려서, 이웃을 끌어 흔들 만큼의 '여유'가 없다. 띠 가장자리 진동수($\omega\to\omega_p$)에 가까울수록 $\kappa\to0$ 으로 감쇠가 약해진다.

<!-- fig:cmech-8-pendulum-chain-band -->

#### ✔ 바로 확인

1. 결합 진자 사슬에서 가장 낮은 진동수 모드는 어떤 모양인가?
2. (O/X) 결합 진자 사슬은 진동수가 아무리 낮은 진동도 멀리 전달한다.
3. 용수철을 더 약하게 하면 통과대의 너비는 어떻게 되는가?

<details>
<summary>정답</summary>

1. 모든 진자가 같은 위상·같은 진폭으로 흔들리는 $k=0$ 모드($\omega=\omega_p$)
2. X — $\omega_p$ 보다 낮은 진동은 에바네센트파가 되어 지수적으로 줄어든다.
3. 좁아진다 — 띠 너비는 $\sqrt{\omega_p^2+4\omega_c^2}-\omega_p$ 이다.

</details>

### ⑨ 연속 극한과 파동 방정식

이제 구슬 사이 간격 $a$ 를 0으로, 구슬 수를 무한대로 보내되 줄의 선밀도 $\mu=m/a$ 와 길이 $L$ 을 일정하게 둔다. 구슬 번호 $j$ 대신 위치 $x=ja$ 를 쓰고 $y_j(t)\to y(x,t)$ 로 바꾸면, 테일러 전개로

$$
\begin{aligned}y_{j\pm1}&=y\pm a\frac{\partial y}{\partial x}+\frac{a^2}{2}\frac{\partial^2y}{\partial x^2}\pm\cdots\\\Longrightarrow\ \ &y_{j+1}-2y_j+y_{j-1}\\&=a^2\frac{\partial^2y}{\partial x^2}+O(a^4)\end{aligned}
$$

이므로 ⑥의 운동 방정식 $\ddot{y}_j=(\tau/ma)(y_{j+1}-2y_j+y_{j-1})$ 은

$$
\boxed{\;\frac{\partial^2y}{\partial t^2}=\frac{\tau}{\mu}\frac{\partial^2y}{\partial x^2}=v^2\frac{\partial^2y}{\partial x^2}\;}
$$

가 된다. 일반물리학 「파동과 소리」에서 줄의 조각에 뉴턴 법칙을 적용해 얻은 **파동 방정식**이다. 이번에는 "구슬이 무한히 많은 결합 진동"의 극한으로 얻었다. 무시한 $O(a^4)$ 항이 분산의 원인이다. 그 항을 남기면 $\omega^2\approx v^2k^2(1-k^2a^2/12)$ 로, ⑦의 분산 관계를 전개한 것과 같다.

**라그랑지안 밀도.** 라그랑지안도 같은 극한을 취한다. $\sum_j\to\int dx/a$ 이고 $(y_{j+1}-y_j)/a\to\partial y/\partial x$ 이므로

$$
\begin{aligned}\mathcal{L}&=\sum_j\left[\frac12m\dot{y}_j^2-\frac{\tau}{2a}(y_{j+1}-y_j)^2\right]\\&\longrightarrow\int_0^L\left[\frac12\mu\left(\frac{\partial y}{\partial t}\right)^2-\frac12\tau\left(\frac{\partial y}{\partial x}\right)^2\right]dx\end{aligned}
$$

즉 $\mathcal{L}=\int\mathscr{L}\,dx$ 이고, 괄호 안의 $\mathscr{L}=\frac12\mu\dot{y}^2-\frac12\tau y'^2$ 을 **라그랑지안 밀도**라 한다($\dot{y}=\partial y/\partial t$, $y'=\partial y/\partial x$). 작용 $S=\iint\mathscr{L}\,dx\,dt$ 의 정류 조건에서 변분을 $y$ 에 대해 취하면(수학 도구 「변분법과 텐서」의 오일러–라그랑주 방정식을 두 변수로 넓힌 것)

$$
\begin{aligned}&\frac{\partial}{\partial t}\frac{\partial\mathscr{L}}{\partial\dot{y}}+\frac{\partial}{\partial x}\frac{\partial\mathscr{L}}{\partial y'}-\frac{\partial\mathscr{L}}{\partial y}=0\\&\Longrightarrow\ \ \mu\ddot{y}-\tau y''=0\end{aligned}
$$

로 같은 파동 방정식이 나온다. 자유도가 '위치마다 하나씩' 연속적으로 있는 계를 **장**(field)이라 하며, 이 형식은 전자기장과 양자장론까지 그대로 이어진다.

구슬 사슬의 양이 연속 줄에서 무엇으로 바뀌었는지 짝지으면 이렇다.

| 무엇 | 구슬 사슬 | 연속 줄 ($a\to0$, $\mu=m/a$ 일정) |
|---|---|---|
| 자리와 변위 | 번호 $j$, $y_j(t)$ | $x=ja$, $y(x,t)$ |
| 모두 더하기 | $\sum_j$ | $\int dx/a$ |
| 이웃과의 차이 | $(y_{j+1}-y_j)/a$ | $\partial y/\partial x$ |
| 양쪽 이웃과의 차이 | $(y_{j+1}-2y_j+y_{j-1})/a^2$ | $\partial^2y/\partial x^2$ |
| 운동 방정식 | $\ddot{y}_j=\omega_0^2(y_{j+1}-2y_j+y_{j-1})$ | $\ddot{y}=v^2y''$, $v=a\omega_0$ |

**결합 진자 사슬의 연속 극한.** ⑧의 사슬에서는 $\mathscr{L}$ 에 $-\frac12\mu\omega_p^2y^2$ 항이 더해져

$$
\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}-\omega_p^2y,
\qquad
\omega^2=\omega_p^2+v^2k^2
$$

가 된다(⑧의 분산 관계에서 $ka\ll1$, $v=a\omega_c$). 이 꼴을 **클라인–고든 방정식**(Klein–Gordon equation)이라 한다. 상대론적 입자의 $E^2=m^2c^4+p^2c^2$ 와 같은 모양이고, 플라스마 속 전자기파도 같은 분산 관계를 따른다(⑪).

#### 이산 모드는 언제 연속 모드와 같아지는가

$L=(N+1)a$, $v=a\omega_0$ 이므로 연속 줄의 모드 $\omega_n^{\text{연속}}=n\pi v/L$ 과 비교하면

$$
\frac{\omega_n}{\omega_n^{\text{연속}}}=\frac{\sin x_n}{x_n},
\qquad
x_n=\frac{n\pi}{2(N+1)}
$$

이다. $x_n\ll1$ (파장 $2L/n$ 이 간격 $a$ 보다 훨씬 길 때)이면 비가 $1-x_n^2/6$ 으로 1에 가깝다.

#### 예제 9 — 구슬 10개로 줄을 흉내 내면

구슬 10개짜리 사슬로 같은 길이·같은 선밀도($\mu=m/a$)의 연속 줄을 흉내 낸다. 모드 $n=1,2,5,10$ 에서 진동수는 연속 줄보다 몇 % 낮은가?

**풀이** $x_n=n\pi/22$.

| $n$ | $x_n$ | $\sin x_n/x_n$ | 연속 줄보다 낮은 정도 |
|---|---|---|---|
| 1 | 0.143 | 0.9966 | 0.34 % |
| 2 | 0.286 | 0.9865 | 1.4 % |
| 5 | 0.714 | 0.917 | 8.3 % |
| 10 | 1.428 | 0.693 | 31 % |

**점검** 오차는 $x_n^2/6\propto n^2$ 으로 커진다($n=1$: $0.143^2/6=0.0034$). 낮은 모드 몇 개만 중요하면 적은 수의 구슬로도 충분하다. 유한 요소법 같은 수치 계산이 연속체를 점 몇 개로 나누어도 낮은 모드를 잘 맞히는 까닭이고, 높은 모드를 맞히려면 격자를 촘촘히 해야 하는 까닭이다.

<!-- fig:cmech-8-discrete-vs-continuum -->

#### ✔ 바로 확인

1. 빈칸: 구슬 사슬의 연속 극한에서 일정하게 두는 양은 줄의 길이와 (    )이다.
2. 줄의 라그랑지안 밀도 $\mathscr{L}=\frac12\mu\dot{y}^2-\frac12\tau y'^2$ 에서 둘째 항은 무엇을 나타내는가?
3. (O/X) 클라인–고든 방정식을 따르는 파동은 분산이 없다.

<details>
<summary>정답</summary>

1. 선밀도 $\mu=m/a$ (그리고 장력 $\tau$)
2. 줄이 기울어 늘어난 길이에 장력을 곱한 퍼텐셜 에너지(단위 길이당)
3. X — $\omega=\sqrt{\omega_p^2+v^2k^2}$ 이므로 위상 속도가 $k$ 에 의존한다.

</details>

### ⑩ 줄의 진동 — 정상파, 초기 조건의 푸리에 전개, 에너지

양 끝이 고정된 길이 $L$ 인 줄에 변수 분리(수학 도구 「편미분방정식과 특수 함수」)를 적용하면 정상파 $\sin(k_nx)\cos(\omega_nt+\phi_n)$, $k_n=n\pi/L$, $\omega_n=vk_n$ 을 얻고, 일반해는 그 중첩이다.

$$
y(x,t)=\sum_{n=1}^{\infty}\sin\frac{n\pi x}{L}\left(A_n\cos\omega_nt+B_n\sin\omega_nt\right)
$$

$t=0$ 에서 $y(x,0)=\sum A_n\sin(n\pi x/L)$, $\dot{y}(x,0)=\sum\omega_nB_n\sin(n\pi x/L)$ 이므로 계수는 디딤돌 4의 공식으로 정해진다.

$$
A_n=\frac{2}{L}\int_0^Ly(x,0)\sin\frac{n\pi x}{L}dx,
\qquad
B_n=\frac{2}{\omega_nL}\int_0^L\dot{y}(x,0)\sin\frac{n\pi x}{L}dx
$$

이것은 ③의 "초기 조건을 기준 좌표로 투영한다"와 정확히 같은 일이다. 모드 벡터가 사인 함수로, 합이 적분으로 바뀌었을 뿐이다.

| | 일반적인 계(③) | 구슬 사슬(⑥) | 연속 줄 |
|---|---|---|---|
| 모드의 모양 | $\mathbf{a}_r$ (규격화) | $\sin\dfrac{jn\pi}{N+1}$ | $\sin\dfrac{n\pi x}{L}$ |
| 직교성 ($r\ne s$, $n\ne n'$) | $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_s=0$ | $\sum_j\sin\dfrac{jn\pi}{N+1}\sin\dfrac{jn'\pi}{N+1}=0$ | $\int_0^L\sin\dfrac{n\pi x}{L}\sin\dfrac{n'\pi x}{L}\,dx=0$ |
| 처음 변위의 투영 | $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)$ | $\dfrac{2}{N+1}\sum_jy_j(0)\sin\dfrac{jn\pi}{N+1}$ | $\dfrac2L\int_0^Ly(x,0)\sin\dfrac{n\pi x}{L}\,dx$ |

**달랑베르 풀이와 같다.** 처음 속도가 0이면 $\sin(k_nx)\cos(\omega_nt)=\frac12[\sin k_n(x-vt)+\sin k_n(x+vt)]$ 이므로

$$
y(x,t)=\frac12\left[f(x-vt)+f(x+vt)\right]
$$

이다. 여기서 $f$ 는 처음 모양을 $x=0$, $L$ 에 대해 **홀함수로 연장**하고 주기 $2L$ 로 반복한 것이다. 뜯은 줄의 삼각형은 절반 높이의 두 삼각형으로 갈라져 반대 방향으로 달려가고, 고정 끝에서 뒤집혀 반사된다. 시간이 $2L/v$ 지나면 처음 모양으로 돌아온다(기본 주기). 연속 줄의 모드 진동수가 정확히 정수배라서 가능한 일이다.

<!-- fig:cmech-8-plucked-string -->

**에너지는 모드별로 나뉜다.** 줄의 에너지는 라그랑지안 밀도의 두 항으로부터

$$
E=\int_0^L\left[\frac12\mu\left(\frac{\partial y}{\partial t}\right)^2+\frac12\tau\left(\frac{\partial y}{\partial x}\right)^2\right]dx
$$

이다. 전개를 넣으면 $\sin(k_nx)\sin(k_mx)$ 와 $\cos(k_nx)\cos(k_mx)$ 의 적분이 $n\ne m$ 에서 0이므로 교차 항이 모두 사라지고, $\mu\omega_n^2=\tau k_n^2$ 을 쓰면

$$
\boxed{\;E=\sum_nE_n,\qquad E_n=\frac14\mu L\,\omega_n^2\left(A_n^2+B_n^2\right)\;}
$$

이 된다(적분마다 $L/2$, $\cos^2+\sin^2=1$). 모드 하나의 에너지는 시간에 따라 변하지 않는다. ③의 $E=\sum E_r$ 이 연속체에서 다시 나온 것이다.

#### 예제 10 — 기타 줄을 뜯으면 어떤 소리가 나는가

길이 $0.650\ \mathrm{m}$, 장력 $70.0\ \mathrm{N}$ 인 기타 줄의 기본 진동수가 $196\ \mathrm{Hz}$ 이다. 줄의 한끝에서 $L/5$ 되는 곳을 $h=3.0\ \mathrm{mm}$ 들어 올렸다가 놓는다.
(1) 줄의 선밀도를 구하시오. (2) 처음 여섯 모드의 진폭 $A_n$ 을 구하시오. (3) 전체 에너지와 모드별 에너지 비율을 구하시오.

**풀이**
(1) $v=2Lf_1=254.8\ \mathrm{m/s}$, $\mu=\tau/v^2=1.08\ \mathrm{g/m}$.
(2) 처음 속도는 0이므로 $B_n=0$ 이고, 디딤 예제 3에서 $d=L/5$ 를 넣으면 $A_n=\dfrac{25h}{2\pi^2n^2}\sin\dfrac{n\pi}{5}$ 이다.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $A_n$ (mm) | 2.23 | 0.903 | 0.402 | 0.140 | 0 | −0.062 |
| $E_n/E$ | 0.438 | 0.286 | 0.127 | 0.027 | 0 | 0.012 |

(3) 처음 에너지는 늘어난 줄의 퍼텐셜 에너지 $E=\frac12\tau\left(\frac{h^2}{d}+\frac{h^2}{L-d}\right)=\frac{\tau h^2L}{2d(L-d)}=3.03\ \mathrm{mJ}$. $E_n=\frac14\mu L\omega_n^2A_n^2$ 을 정리하면

$$
\frac{E_n}{E}=\frac{2L^2}{\pi^2n^2d(L-d)}\sin^2\frac{n\pi d}{L}=\frac{25}{2\pi^2n^2}\sin^2\frac{n\pi}{5}
$$

이고, 표의 값을 모든 $n$ 에 대해 더하면 1이 된다(python 으로 2000항까지 더해 확인).

**의미** 뜯은 자리($x=L/5$)에 마디가 있는 다섯째·열째… 모드는 전혀 들뜨지 않는다. 뜯는 자리를 브리지 쪽으로 옮기면 $d$ 가 작아져 높은 배음이 강해지고 소리가 날카로워진다. 가운데를 뜯으면($d=L/2$) 짝수 배음이 모두 빠지고 기본 모드가 에너지의 $8/\pi^2=81\%$ 를 가져 부드러운 소리가 난다. 기타 연주자가 손 위치로 음색을 바꾸는 원리이다.

#### ✔ 바로 확인

1. (O/X) 처음 속도가 0인 줄에서는 모든 $B_n=0$ 이다.
2. 줄의 가운데를 뜯으면 어떤 모드들이 빠지는가?
3. 모드 $n$ 의 진폭이 같을 때 그 에너지는 $n$ 에 어떻게 의존하는가?

<details>
<summary>정답</summary>

1. O
2. 짝수 모드 — 가운데가 마디인 모드는 들뜨지 않는다.
3. $E_n\propto\omega_n^2\propto n^2$ — 진폭이 같으면 높은 모드가 훨씬 많은 에너지를 가진다.

</details>

### ⑪ 위상 속도와 군속도, 분산

**위상 속도**는 한 마루(일정한 위상)가 움직이는 속력 $v_p=\omega/k$ 이다. 그런데 실제 신호는 무한히 긴 사인파가 아니라 시작과 끝이 있는 **파동 묶음**이다. 묶음은 어떤 속력으로 움직일까?

**두 파의 합에서 시작한다.** 파수와 진동수가 조금 다른 두 파를 더하면(디딤돌 3)

$$
\begin{aligned}&\cos(k_1x-\omega_1t)+\cos(k_2x-\omega_2t)\\&=2\cos\!\left(\frac{\Delta k}{2}x-\frac{\Delta\omega}{2}t\right)\cos(\bar{k}x-\bar{\omega}t)\end{aligned}
$$

이다. 빠른 반송파는 $\bar{\omega}/\bar{k}$ 로, 느린 포락선은 $\Delta\omega/\Delta k$ 로 움직인다. 두 파가 가까워지면 $\Delta\omega/\Delta k\to d\omega/dk$ 이다.

**일반적인 묶음.** 파수 $k_0$ 근처에 몰린 진폭 $A(k)$ 로 만든 묶음 $y=\int A(k)e^{i(kx-\omega(k)t)}dk$ 에서 $\omega(k)$ 를 $k_0$ 근처에서 전개한다.

$$
\omega(k)\approx\omega_0+v_g\,(k-k_0)+\frac12\beta\,(k-k_0)^2,
\qquad
v_g=\left.\frac{d\omega}{dk}\right|_{k_0},\ \ \beta=\left.\frac{d^2\omega}{dk^2}\right|_{k_0}
$$

$q=k-k_0$ 로 두면

$$
y\approx e^{i(k_0x-\omega_0t)}\int A(k_0+q)\,e^{iq(x-v_gt)}\,e^{-i\beta q^2t/2}\,dq
$$

$\beta$ 항을 무시하면 적분은 $x-v_gt$ 만의 함수, 즉 모양을 유지하며 $v_g$ 로 움직이는 포락선이다. 이 속력

$$
\boxed{\;v_g=\frac{d\omega}{dk}\;}
$$

를 **군속도**(group velocity)라 한다. 에너지와 정보는 포락선을 따라 군속도로 전달된다. ⑦에서 영역 끝($v_g=0$)의 정상파가 에너지를 나르지 않은 것, 에바네센트파가 에너지를 들여보내지 못한 것과 맞아떨어진다.

위상 속도와 군속도를 나란히 놓으면 이렇다.

| | 위상 속도 $v_p$ | 군속도 $v_g$ |
|---|---|---|
| 무엇의 속력인가 | 한 마루(일정한 위상) | 포락선(묶음) |
| 식 | $\omega/k$ | $d\omega/dk$ |
| 두 파의 합에서 | $\bar{\omega}/\bar{k}$ | $\Delta\omega/\Delta k$ |
| 분산 곡선에서 | 원점과 잇는 할선의 기울기 | 접선의 기울기 |
| 에너지와 정보 | 전달되는 속력이 아니다 | 이 속력으로 전달된다 |

위상 속도와 군속도가 다른 매질을 **분산 매질**이라 한다. $v_g=v_p+k\,dv_p/dk$ 이므로 파장이 짧을수록 느린 매질($dv_p/dk<0$)에서는 $v_g<v_p$ (**정상 분산**), 반대이면 $v_g>v_p$ (**이상 분산**)이다.

<!-- fig:cmech-8-normal-anomalous -->

**묶음의 퍼짐.** $\beta\neq0$ 이면 포락선이 퍼진다. 처음 포락선이 가우스 꼴 $e^{-x^2/4\sigma_0^2}$ ($\lvert y\rvert^2$ 의 표준 편차 $\sigma_0$)이면 $A(k_0+q)\propto e^{-\sigma_0^2q^2}$ 이고, 위 적분의 지수가 $-(\sigma_0^2+i\beta t/2)q^2$ 이 되어 가우스 적분(수학 도구 「적분과 급수」) 결과 $\sigma_0^2$ 자리에 복소수 $\sigma_0^2+i\beta t/2$ 가 들어간다. $\lvert y\rvert^2$ 의 폭을 다시 읽으면

$$
\sigma(t)=\sigma_0\sqrt{1+\left(\frac{\beta t}{2\sigma_0^2}\right)^2}
$$

이다. 처음에 좁은 묶음일수록(파수 성분이 넓게 퍼져 있을수록) 빨리 퍼진다. 양자역학의 자유 입자 파동 묶음($\omega=\hbar k^2/2m$, $\beta=\hbar/m$)이 퍼지는 것과 같은 식이다(양자역학 「파동 함수와 슈뢰딩거 방정식」).

| 매질 | 분산 관계 | $v_p$ | $v_g$ | 종류 |
|---|---|---|---|---|
| 줄(연속) | $\omega=vk$ | $v$ | $v$ | 분산 없음 |
| 구슬 사슬 | $\omega=2\omega_0\lvert\sin(ka/2)\rvert$ | $v\dfrac{\sin(ka/2)}{ka/2}$ | $v\cos(ka/2)$ | 정상 ($v_g<v_p$) |
| 강성이 있는 줄 | $\omega^2=v^2k^2+\alpha k^4$ | $\sqrt{v^2+\alpha k^2}$ | $\dfrac{v^2+2\alpha k^2}{\sqrt{v^2+\alpha k^2}}$ | 이상 ($v_g>v_p$) |
| 결합 진자 사슬·플라스마 | $\omega^2=\omega_p^2+v^2k^2$ | $\omega/k>v$ | $v^2k/\omega<v$ | $v_pv_g=v^2$ |
| 깊은 물의 물결파 | $\omega=\sqrt{gk}$ | $\sqrt{g/k}$ | $v_p/2$ | 정상 |

<!-- fig:cmech-8-wave-packet -->

<!-- sim:mj-dispersive-packet -->

#### 예제 11 — 피아노 줄의 비조화성

피아노 줄은 굽힘 강성이 있어 분산 관계가 $\omega^2=v^2k^2+\alpha k^4$ 이다. 양 끝에서 $k_n=n\pi/L$ 이라 하자.
(1) $f_n=nf_0\sqrt{1+Bn^2}$ ($f_0=v/2L$, $B=\alpha\pi^2/v^2L^2$) 임을 보이시오. (2) $B=4.0\times10^{-4}$, $f_0=220\ \mathrm{Hz}$ 일 때 10번째 배음은 기본음의 정확히 10배보다 몇 센트 높은가? (1센트 = 반음의 1/100, 진동수비 $2^{1/1200}$) (3) 10번째 모드에서 $v_g/v_p$ 는?

**풀이**
(1) $\omega_n^2=v^2k_n^2\left(1+\alpha k_n^2/v^2\right)=(n\pi v/L)^2(1+Bn^2)$ 이므로 $f_n=nf_0\sqrt{1+Bn^2}$.
(2) $f_1=220\sqrt{1.0004}=220.04\ \mathrm{Hz}$, $f_{10}=2200\sqrt{1.04}=2243.6\ \mathrm{Hz}$. $f_{10}/10f_1=\sqrt{1.04/1.0004}=1.0196$, $1200\log_2(1.0196)=34$ 센트.
(3) $v_g/v_p=\dfrac{v^2+2\alpha k^2}{v^2+\alpha k^2}=\dfrac{1+2Bn^2}{1+Bn^2}=\dfrac{1.08}{1.04}=1.04$.

**의미** 34센트는 반음의 3분의 1로, 귀로 충분히 들린다. 높은 배음일수록 기본음의 정수배보다 높아지므로, 조율사는 높은 음을 이론값보다 조금 높게 맞춰 낮은 음의 배음과 맥놀이가 생기지 않게 한다(옥타브 늘이기). 고음 현은 길이에 비해 굵어(짧아서) $B$ 가 커서 효과가 더 크다.

#### 예제 12 — 전리층을 지나는 단파

전리층의 플라스마에서 전자기파는 $\omega^2=\omega_p^2+c^2k^2$, $\omega_p^2=n_ee^2/\varepsilon_0m_e$ 를 따른다(전자기학 「전자기파」). 전자 밀도 $n_e=1.0\times10^{12}\ \mathrm{m^{-3}}$ (전리층의 어림값)에서 (1) 플라스마 진동수 $f_p$ 를 구하고, (2) $15\ \mathrm{MHz}$ 전파의 위상 속도와 군속도를 $c$ 단위로 구하시오. (3) $5\ \mathrm{MHz}$ 전파는 어떻게 되는가?

**풀이**
(1) $\omega_p=\sqrt{(1.0\times10^{12})(1.602\times10^{-19})^2/(8.854\times10^{-12}\times9.109\times10^{-31})}=5.64\times10^7\ \mathrm{s^{-1}}$, $f_p=8.98\ \mathrm{MHz}$.
(2) $v_g=c\sqrt{1-(f_p/f)^2}=c\sqrt{1-0.358}=0.80c$, $v_p=c^2/v_g=1.25c$.
(3) $f<f_p$ 이므로 $k$ 가 허수가 되어 에바네센트파가 된다. 전파는 전리층에 들어가지 못하고 반사된다. 단파 방송이 지평선 너머까지 닿는 원리이다.

**점검** $v_p>c$ 이지만 에너지와 신호는 $v_g<c$ 로 가므로 상대성 이론과 어긋나지 않는다. 같은 클라인–고든 꼴인 결합 진자 사슬(⑧, $v=0.80\ \mathrm{m/s}$, $k_0=\pi\ \mathrm{m^{-1}}$)에서는 $\omega=6.75\ \mathrm{s^{-1}}$, $v_p=2.15\ \mathrm{m/s}$, $v_g=0.298\ \mathrm{m/s}$, $\beta=\omega_p^2v^2/\omega^3=0.082\ \mathrm{m^2/s}$ 이다. 폭 $\sigma_0=1.0\ \mathrm{m}$ 인 묶음은 $t=2\sqrt3\,\sigma_0^2/\beta\approx42\ \mathrm{s}$ 뒤에 폭이 두 배가 된다.

#### ✔ 바로 확인

1. 깊은 물의 물결파($\omega=\sqrt{gk}$)에서 파장 $100\ \mathrm{m}$ 인 파의 위상 속도와 군속도는?
2. (O/X) 군속도는 언제나 위상 속도보다 작다.
3. 빈칸: 처음 폭이 좁은 파동 묶음일수록 분산 매질에서 (빨리 / 천천히) 퍼진다.

<details>
<summary>정답</summary>

1. $v_p=\sqrt{g\lambda/2\pi}=12.5\ \mathrm{m/s}$, $v_g=6.2\ \mathrm{m/s}$
2. X — 강성이 있는 줄처럼 이상 분산이면 $v_g>v_p$ 이다.
3. 빨리 — $\sigma(t)$ 식에서 $\beta t/2\sigma_0^2$ 이 $\sigma_0$ 가 작을수록 크다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 기준 모드는 물체 하나하나의 진동이다 | 결합된 계에서 물체 하나만 움직이는 해는 없다 | 기준 모드는 **모든 좌표가 함께** 같은 진동수로 움직이는 집단 운동이다 |
| 모드의 계수는 보통의 내적 $\mathbf{a}_r\cdot\mathbf{q}(0)$ 으로 구한다 | 질량이 다르면 모드끼리 보통의 뜻으로 직교하지 않는다 | $\mathsf{M}$ 을 끼운 내적 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)$ 으로 투영한다 |
| $\omega^2=0$ 이 나오면 계산이 틀린 것이다 | 퍼텐셜이 불변인 방향(병진·회전)에는 복원력이 없다 | 영 진동수 모드는 보존 법칙(운동량·각운동량)에 대응하는 정상적인 해이다 |
| 결합 진자에서 에너지는 늘 완전히 넘어간다 | 완전한 전달은 두 진자가 같아 모드가 $(1,\pm1)$ 일 때뿐이다 | 진자가 다르면(공명에서 벗어나면) 일부만 오간다 |
| 구슬 사슬은 아무 진동수나 전달한다 | 분산 관계의 최댓값이 $2\omega_0$ 이다 | 차단 진동수 위에서는 에바네센트파가 되어 반사된다 |
| 파동 방정식은 어떤 줄에서나 정확하다 | 연속 극한은 파장이 구조의 크기(간격·두께)보다 클 때의 근사이다 | 짧은 파장에서는 분산이 생긴다(구슬 사슬, 강성 있는 줄) |
| 군속도는 언제나 위상 속도보다 작다 | $v_g=v_p+k\,dv_p/dk$ 의 둘째 항은 양수일 수도 있다 | 이상 분산(강성 있는 줄, 표면 장력파)에서는 $v_g>v_p$ |
| 위상 속도가 $c$ 보다 크면 상대성 이론이 깨진다 | 위상 속도로는 신호를 보낼 수 없다 | 에너지와 정보는 군속도($<c$)로 전달된다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 선형 결합 진동이 비선형·무질서·양자의 세계로 어떻게 넓어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 고급 고전역학·연속체 역학 | 장의 라그랑지안, 탄성체·유체의 파동, 에너지–운동량 텐서 |
| 응집 물질 물리 | 3차원 격자 동역학, 포논 분산의 측정, 비조화 포논 상호작용 |
| 양자장론 | 줄의 기준 좌표를 양자화하면 모드마다 조화 진동자가 되고, 그 들뜸이 입자이다 |
| 비선형 동역학 | 비선형 격자의 에너지 공유, 솔리톤, 이산 숨틀(breather) |
| 파동 공학·메타물질 | 주기 구조의 띠틈 설계, 음향·탄성 메타물질, 위상학적 경계 모드 |

### 맛보기 ① 페르미–파스타–울람–칭우 문제

1950년대 초, 페르미(Fermi)와 동료들은 초기 전자 계산기로 이웃끼리 약간 **비선형**인 용수철로 이은 구슬 사슬을 계산했다. 가장 낮은 모드에만 에너지를 넣으면, 비선형 결합 때문에 에너지가 모든 모드로 고르게 퍼져(등분배) 열평형에 이를 것이라 예상했다. 그런데 에너지는 몇 개의 낮은 모드 사이를 오가다가 거의 처음 상태로 **되돌아왔다**. 이 뜻밖의 결과는 연속 극한에서 모양을 유지하며 달리는 고립파(솔리톤)의 발견과 비선형 동역학, 그리고 '언제 계가 열평형에 이르는가'라는 통계역학의 근본 질문으로 이어졌다. 이 단원의 기준 좌표는 선형 근사에서만 서로 독립이다. 3차 이상의 항이 모드 사이에 에너지를 흘리는 통로가 된다.

### 맛보기 ② 무질서한 사슬과 국소화

구슬의 질량이 무작위로 조금씩 다른 사슬을 생각하자. 질량이 고른 사슬의 모드는 사슬 전체에 퍼진 사인파였다. 그런데 무질서가 있으면 1차원 사슬에서는 (거의) 모든 모드가 사슬의 일부에만 갇혀 지수적으로 줄어드는 모양이 된다. 앤더슨(Anderson)이 전자에 대해 제안한 **국소화**의 고전판이다. 국소화된 모드는 에너지를 멀리 나르지 못하므로, 무질서한 고체의 열전도와 빛·소리의 전파에 큰 영향을 준다. 실력 다지기·도전 문제에서 다루는 '불순물 하나가 만드는 국소 모드'가 그 가장 단순한 예이다.

### 학부 vs 대학원·연구

| 학부(이 단원) | 대학원·연구 |
|---|---|
| 2차까지 전개한 선형 결합 진동 | 3·4차 항이 만드는 모드 결합, 에너지 흐름, 솔리톤 |
| 고른 1차원 사슬, 사인파 모드 | 무질서·준주기 사슬, 국소화, 위상학적 경계 모드 |
| 고전적 기준 좌표 | 기준 좌표의 양자화: 포논·광자, 영점 에너지 |
| 줄의 라그랑지안 밀도 | 상대론적 장의 라그랑지안, 대칭과 보존 흐름 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 동조 질량 감쇠기 — 결합 진동으로 건물을 지킨다
- **원리** 건물(큰 진동자)에 진동수를 맞춘 무거운 추(작은 진동자)를 매달면 두 진동자가 결합되어 기준 모드가 둘로 갈라진다. 바람·지진이 건물의 원래 진동수로 흔들 때 에너지가 추 쪽으로 넘어가고(①의 에너지 주고받기), 추에 단 감쇠 장치가 그 에너지를 열로 없앤다.
- **어디에 쓰이나** 초고층 건물 꼭대기의 수백 톤짜리 추, 긴 다리의 케이블, 고층 굴뚝에 쓰인다. 같은 원리로 자동차 엔진·세탁기의 진동을 줄인다.

### 사례 2. 악기 — 뜯는 자리, 치는 자리, 줄의 강성
- **원리** 줄의 음색은 초기 조건이 정하는 모드 진폭(⑩)과 분산(⑪)이 정한다. 뜯는 자리의 마디 모드는 빠지고, 망치로 치는 피아노는 뜯는 기타보다 높은 배음이 강하다. 줄의 강성은 배음을 정수배보다 높인다(예제 11).
- **어디에 쓰이나** 악기 설계, 피아노 조율(옥타브 늘이기), 전자 악기의 물리 모델링 음원.

### 사례 3. 기계식 필터와 음향 메타물질
- **원리** 주기적으로 결합된 진동자 사슬은 통과대와 차단 영역을 가진다(⑦·⑧). 주기와 결합을 설계하면 원하는 진동수 대역만 통과시키거나 막을 수 있다.
- **어디에 쓰이나** 휴대 전화의 미세 기계(MEMS) 공진기 필터, 소음·진동 차단용 음향 메타물질, 지진파를 돌려보내는 구조물 연구.

### 사례 4. 분산과 통신 — 펄스가 퍼지는 문제
- **원리** 분산 매질에서 파동 묶음은 퍼진다(⑪). 광섬유에서는 진동수마다 군속도가 달라 짧은 빛 펄스가 퍼지며 이웃 펄스와 겹치고, 전리층에서는 전파의 군 지연이 진동수에 따라 달라진다.
- **어디에 쓰이나** 광통신의 분산 보상 섬유, 위성 항법(GPS)의 두 주파수 전리층 보정, 펄서 관측에서 성간 전자 밀도 측정(도전 문제).

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 구조·지진 공학자 | 건물·다리의 모드 해석, 감쇠 장치 설계 | 건축공학과, 토목공학과, 기계공학과 |
| 음향·진동 엔지니어 | 악기·스피커·차량의 진동 모드 설계, 소음 저감 | 기계공학과, 물리학과 |
| MEMS·RF 소자 연구원 | 공진기·필터 설계, 결합 공진기의 분산 설계 | 전자공학과, 물리학과 |
| 광통신 연구원 | 광섬유 분산 관리, 펄스 전송 | 전자공학과, 광공학과, 물리학과 |
| 응집 물질·계산 물리 연구자 | 격자 동역학 계산, 포논 분산 측정 | 물리학과, 재료공학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 구슬 사슬을 행렬로 풀고 펄스를 쏘아 보기

**목표** $N$ 개의 구슬 사슬의 힘 상수 행렬을 대각화해 ⑥의 식을 확인하고, 사슬에 펄스를 보내 분산 때문에 모양이 무너지는 것을 수치로 본다.

**준비물** python(numpy, matplotlib) 또는 스프레드시트

**과정**
1. $N=30$, $\omega_0=1$ 로 두고 삼중 대각 행렬 $\mathsf{K}/m$ (대각선 2, 옆 대각선 −1)을 만든다. `numpy.linalg.eigh` 로 고유값을 구해 $\sqrt{\lambda_n}$ 과 $2\sin[n\pi/2(N+1)]$ 을 비교한다.
2. 고유벡터 $n=1,2,15,30$ 을 구슬 번호에 대해 그려 사인 모양과 마디 수를 확인한다.
3. 같은 행렬로 $N=200$ 사슬을 만들고, 왼쪽 끝 가까이에 폭이 구슬 3개쯤인 가우스 모양 변위(처음 속도는 오른쪽으로 가는 파가 되도록 $\dot{y}_j=-v\,\partial y/\partial x$ 의 차분)를 준다.
4. 베를레 적분(고전역학 「뉴턴 역학과 운동 방정식의 풀이」)으로 시간 간격 $\Delta t=0.05/\omega_0$ 로 $t=100/\omega_0$ 까지 적분하며 몇 순간의 모양을 그린다.
5. 펄스 폭을 구슬 10개로 넓혀 다시 하고 비교한다.

<details><summary>결과 예시</summary><!-- fig:cmech-8-pulse-dispersion --></details>

**결과 기록**

| 항목 | 폭 3a 펄스 | 폭 10a 펄스 |
|---|---|---|
| $t=80/\omega_0$ 에서 펄스 앞머리 위치 (구슬 번호) | | |
| 뒤에 끌리는 잔물결의 파장 (a 단위) | | |
| 최대 진폭 / 처음 진폭 | | |

**생각해 보기**
1. 잔물결이 펄스 **뒤에** 끌리는 까닭을 군속도 $v_g=v\cos(ka/2)$ 로 설명해 보자.
2. 폭이 넓은 펄스가 모양을 더 잘 유지하는 까닭을 푸리에 성분의 파수 범위로 설명해 보자.
3. 고유값을 모두 더한 값($\mathsf{K}/m$ 의 대각합 $2N$)과 고유값 합을 비교해 계산을 점검해 보자.

### 활동 B. (실험) 결합 진자의 맥놀이로 결합 세기 재기

**목표** 결합 진자의 두 기준 모드 진동수와 에너지 전달 시간을 측정해 $t_\text{전달}=\pi/(\omega_2-\omega_1)$ 을 확인한다.

**준비물** 같은 진자 두 개(길이 약 0.5~1 m, 추 100~300 g), 가벼운 용수철 또는 두 진자의 실을 잇는 가로 실과 작은 추, 스톱워치 또는 스마트폰 영상 분석 앱, 줄자

**과정**
1. 두 진자를 같은 길이로 맞추고, 용수철을 추 높이(또는 높이 $h$)에 단다.
2. 두 진자를 같은 쪽으로 같은 각(10° 이하)만큼 당겨 놓아 10주기의 시간을 재어 $\omega_1$ 을 구한다.
3. 두 진자를 반대쪽으로 같은 각만큼 당겨 놓아 10주기의 시간을 재어 $\omega_2$ 를 구한다.
4. 한 진자만 당겨 놓고, 그 진자가 처음으로 거의 멈출 때까지의 시간 $t_\text{전달}$ 을 잰다. 세 번 반복해 평균한다.
5. 용수철을 다는 높이를 바꾸어 2~4를 반복한다(받침점에서 거리 $h$ 에 달면 유효 결합이 $(h/l)^2$ 배가 된다).

**결과 기록**

| 결합 높이 $h/l$ | $\omega_1$ (rad/s) | $\omega_2$ (rad/s) | $\pi/(\omega_2-\omega_1)$ (s) | 측정 $t_\text{전달}$ (s) |
|---|---|---|---|---|
| 1.0 | | | | |
| 0.7 | | | | |
| 0.5 | | | | |

**생각해 보기**
1. $\omega_2^2-\omega_1^2$ 이 $(h/l)^2$ 에 비례하는지 그래프로 확인해 보자.
2. 진자 길이를 1 cm 다르게 하면 에너지가 완전히 넘어가는가? 결과를 ①의 [!IMPORTANT] 상자와 비교해 보자.

> [!WARNING]
> 진자는 큰 각으로 휘두르지 않는다(작은 진동 근사도 깨진다). 스탠드는 무게에 맞게 고정하고, 추가 실에서 빠지지 않는지 실험 전에 확인한다. 용수철을 지나치게 늘이면 영구 변형되므로 탄성 한계 안에서 쓴다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 질량 $0.40\ \mathrm{kg}$ 인 두 물체가 그림과 같이 벽–용수철($k=10\ \mathrm{N/m}$)–물체–용수철($k'=2.5\ \mathrm{N/m}$)–물체–용수철($k$)–벽으로 놓여 있다. 두 기준 모드의 각진동수와, 한 물체만 당겼다 놓았을 때 에너지가 다른 물체로 완전히 넘어가는 시간을 구하시오.

<!-- fig:cmech-8-q-two-masses -->

<details>
<summary>정답 및 해설</summary>

**정답** $\omega_1=5.00\ \mathrm{rad/s}$, $\omega_2=6.12\ \mathrm{rad/s}$, $t_\text{전달}=2.80\ \mathrm{s}$

같은 위상 모드에서는 가운데 용수철이 늘지 않으므로 $\omega_1=\sqrt{k/m}=5.00$. 반대 위상 모드에서는 가운데 용수철의 가운데가 고정되므로 각 물체에 $k+2k'$ 이 작용해 $\omega_2=\sqrt{15/0.40}=6.12$. $t_\text{전달}=\pi/(6.12-5.00)=2.80\ \mathrm{s}$.

</details>

**2.** 라그랑지안이 $\mathcal{L}=\frac12m(\dot{x}_1^2+\dot{x}_2^2)-\frac12k(x_1^2+4x_1x_2+x_2^2)$ 인 계에서 $\mathbf{x}=0$ 은 안정한 평형점인가? 모드의 $\omega^2$ 과 모양으로 답하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 불안정하다.

$\mathsf{K}=k\begin{pmatrix}1&2\\2&1\end{pmatrix}$, $\mathsf{M}=m\mathsf{1}$. 고유값은 $3k$ (모양 $(1,1)$)과 $-k$ (모양 $(1,-1)$)이므로 $\omega^2=3k/m$, $-k/m$. 둘째 모드 방향으로는 퍼텐셜이 내리막(안장점)이어서 작은 흔들림이 $e^{\sqrt{k/m}\,t}$ 로 커진다.

</details>

**3.** 양 끝이 고정된 줄에 같은 구슬 4개가 같은 간격으로 달려 있다. 가장 높은 모드와 가장 낮은 모드의 진동수 비를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 3.08

$\omega_n\propto\sin(n\pi/10)$ 이므로 $\sin72^\circ/\sin18^\circ=0.9511/0.3090=3.08$. 연속 줄이면 4이다.

</details>

**4.** 깊은 바다의 물결파는 $\omega=\sqrt{gk}$ 를 따른다. 파장 $50\ \mathrm{m}$ 인 파의 위상 속도와 군속도를 구하시오. ($g=9.80\ \mathrm{m/s^2}$)

<details>
<summary>정답 및 해설</summary>

**정답** $v_p=8.83\ \mathrm{m/s}$, $v_g=4.42\ \mathrm{m/s}$

$v_p=\sqrt{g/k}=\sqrt{g\lambda/2\pi}=8.83$, $v_g=d\omega/dk=\frac12\sqrt{g/k}=v_p/2$.

</details>

**5.** 길이 $0.80\ \mathrm{m}$, 장력 $100\ \mathrm{N}$, 선밀도 $4.0\ \mathrm{g/m}$ 인 줄의 양 끝이 고정되어 있다. 기본 진동수와 셋째 모드의 진동수, 셋째 모드의 마디 위치(양 끝 제외)를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $98.8\ \mathrm{Hz}$, $296\ \mathrm{Hz}$, $x=0.267\ \mathrm{m}$ 와 $0.533\ \mathrm{m}$

$v=\sqrt{\tau/\mu}=158.1\ \mathrm{m/s}$, $f_1=v/2L=98.8\ \mathrm{Hz}$, $f_3=3f_1$. 마디는 $\sin(3\pi x/L)=0$ 인 $x=L/3$, $2L/3$.

</details>

### 응용

**6.** 길이 $1.00\ \mathrm{m}$, 추의 질량 $0.300\ \mathrm{kg}$ 인 같은 진자 두 개를 추끼리 용수철로 이었다. 한 진자만 당겼다 놓았더니 $20.0\ \mathrm{s}$ 뒤에 처음으로 그 진자가 멈추고 다른 진자가 다 받아 흔들렸다. 용수철의 힘상수를 구하고 약한 결합 근사로 얻은 값과 비교하시오. ($g=9.80\ \mathrm{m/s^2}$)

<details>
<summary>정답 및 해설</summary>

**정답** $k=0.151\ \mathrm{N/m}$ (근사 $0.148\ \mathrm{N/m}$)

$\omega_1=\sqrt{9.80}=3.130\ \mathrm{rad/s}$, $\Delta\omega=\pi/20.0=0.1571$, $\omega_2=3.288$. $\omega_2^2-\omega_1^2=2k/m$ 에서 $k=\frac{0.300}{2}(3.288^2-3.130^2)=0.151\ \mathrm{N/m}$. 근사식 $\Delta\omega\approx k/m\omega_1$ 은 $k\approx m\omega_1\Delta\omega=0.148\ \mathrm{N/m}$ 로 약 2 % 작다.

</details>

**7.** 같은 이중 진자($m_1=m_2$, $l_1=l_2=l$)에서 그림과 같이 위 막대는 연직으로 두고 아래 막대만 작은 각 $\theta_0$ 만큼 기울였다가 가만히 놓았다. (1) $\theta_1(t)$, $\theta_2(t)$ 를 구하시오. (2) 처음 에너지는 두 모드에 어떻게 나뉘는가?

<!-- fig:cmech-8-q-double-pendulum -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\theta_1=\dfrac{\theta_0}{2\sqrt2}(\cos\omega_-t-\cos\omega_+t)$, $\theta_2=\dfrac{\theta_0}{2}(\cos\omega_-t+\cos\omega_+t)$ (2) 반반

(1) 모드 $\mathbf{a}_\mp=(1,\pm\sqrt2)$, $\mathsf{M}=ml^2\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $\mathbf{q}(0)=(0,\theta_0)$. $c_r=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}(0)/\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r$ 에서 느린 모드 $c_-=\dfrac{(1+\sqrt2)\theta_0}{4+2\sqrt2}=\dfrac{\theta_0}{2\sqrt2}$, 빠른 모드 $c_+=\dfrac{(1-\sqrt2)\theta_0}{4-2\sqrt2}=-\dfrac{\theta_0}{2\sqrt2}$. $\theta_2=\sqrt2(c_-\cos\omega_-t)-\sqrt2(c_+\cos\omega_+t)$ 로 정리하면 위 식이다. $\omega_\mp^2=(2\mp\sqrt2)g/l$.
(2) $E_r=\frac12c_r^2\omega_r^2\,\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_r$ 은 느린 모드 $\frac12\cdot\frac{\theta_0^2}{8}(2-\sqrt2)(4+2\sqrt2)mgl=\frac14mgl\theta_0^2$, 빠른 모드도 $\frac14mgl\theta_0^2$ 이다. 합 $\frac12mgl\theta_0^2$ 은 아래 추가 올라간 높이 $l(1-\cos\theta_0)$ 의 퍼텐셜 에너지와 같다.

</details>

**8.** 구슬 사슬($\omega_0=\sqrt{\tau/ma}$)의 한쪽 끝 구슬을 각진동수 $2.5\,\omega_0$ 로 흔든다. 진폭은 구슬 하나를 지날 때마다 몇 배가 되는가?

<details>
<summary>정답 및 해설</summary>

**정답** $-1/4$ 배

차단 진동수 $2\omega_0$ 보다 높으므로 $2\omega_0\cosh(\kappa a/2)=2.5\omega_0$, $\cosh(\kappa a/2)=1.25$. $\cosh x=1.25$ 의 해는 $x=\ln2$ ($\frac12(2+\frac12)=1.25$)이므로 $\kappa a=2\ln2$, $e^{-\kappa a}=1/4$. 이웃 구슬은 반대 위상이므로 $-1/4$ 배.

</details>

**9.** 구슬 $N$ 개의 사슬로 연속 줄(같은 길이와 선밀도 $\mu=m/a$)을 흉내 낼 때, 셋째 모드의 진동수가 연속 줄의 값과 1 % 안으로 맞으려면 구슬이 최소 몇 개 있어야 하는가?

<details>
<summary>정답 및 해설</summary>

**정답** 19개

$1-\sin x/x<0.01$, $x=3\pi/2(N+1)$. $x^2/6<0.01$ 에서 $x<0.245$, $N+1>19.2$ 로 어림된다. 정확히 계산하면 $N=18$ 에서 1.02 %, $N=19$ 에서 0.92 % 이므로 19개.

</details>

### 융합·서술형

**10.** 피아노 조율사는 높은 옥타브를 이론적인 진동수비 2보다 조금 넓게 맞춘다. 예제 11의 분산 관계를 써서 그 까닭을 설명하고, $B=4.0\times10^{-4}$ 인 줄에서 둘째·넷째 배음이 기본음의 2배·4배보다 몇 센트 높은지 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 둘째 배음 약 1.0센트, 넷째 배음 약 5.2센트 높다.

줄의 굽힘 강성 때문에 $\omega^2=v^2k^2+\alpha k^4$ 이고, 모드 진동수가 $f_n=nf_0\sqrt{1+Bn^2}$ 으로 정수배보다 높다. 두 음을 함께 울릴 때 아래 음의 배음과 위 음의 기본음이 맞지 않으면 맥놀이가 들리므로, 조율사는 위 음을 아래 음의 실제 배음에 맞춘다. 그래서 옥타브가 2배보다 넓어진다. $f_2/2f_1=\sqrt{1.0016/1.0004}=1.0006$ (1.0센트), $f_4/4f_1=\sqrt{1.0064/1.0004}=1.0030$ (5.2센트).

**채점 포인트** ① 강성이 $k^4$ 항(이상 분산)을 만든다 ② 배음이 정수배보다 높다 ③ 맥놀이를 없애려 위 음을 배음에 맞춘다 ④ 센트 계산

</details>

**11.** 예제 12에서 전파의 위상 속도는 $1.25c$ 였다. (1) 이것이 특수 상대성 이론과 모순되지 않는 까닭을 설명하시오. (2) 전리층 위의 인공위성에서 보낸 짧은 펄스가 지상에 닿는 시간이 진동수에 따라 다른 까닭과, 두 진동수로 이 지연을 보정할 수 있는 원리를 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) 위상 속도는 무한히 긴 단색파에서 한 마루의 속력일 뿐, 그런 파에는 시작과 끝이 없어 신호를 실을 수 없다. 신호는 묶음으로 보내며 묶음과 에너지는 $v_g=c\sqrt{1-\omega_p^2/\omega^2}<c$ 로 간다. $v_pv_g=c^2$ 이다.
(2) $\omega\gg\omega_p$ 이면 $1/v_g\approx(1/c)(1+\omega_p^2/2\omega^2)$ 이므로 추가 지연이 $\propto(\text{경로를 따른 전자 밀도의 적분})/f^2$ 이다. 두 진동수에서 도착 시간 차를 재면 전자 밀도 적분을 구할 수 있고, 그것으로 각 진동수의 지연을 계산해 빼낸다(위성 항법의 두 주파수 보정).

**채점 포인트** ① 단색파는 정보를 나르지 못함 ② 군속도 $<c$ ③ 지연 $\propto1/f^2$ 유도 ④ 두 진동수로 미지수(전자 밀도 적분)를 없애는 원리

</details>

### 실력 다지기

**12.** 질량 $m$ 인 구슬 세 개가 그림과 같이 원형 고리를 따라 미끄러지며, 이웃끼리 힘상수 $k$ 인 용수철 세 개로 이어져 있다(고리를 따라 잰 변위 $s_1,s_2,s_3$). (1) $\mathsf{K}$ 를 쓰고 기준 모드를 구하시오. (2) 이 결과를 구슬 사슬의 분산 관계 $\omega=2\omega_0\lvert\sin(ka/2)\rvert$ 에 주기 경계 조건 $e^{ik\cdot3a}=1$ 을 적용한 것과 비교하고, 축퇴의 뜻을 설명하시오.

<!-- fig:cmech-8-q-ring-beads -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\omega^2=0$ (모양 $(1,1,1)$, 고리 전체의 회전), $\omega^2=3k/m$ (두 겹 축퇴) (2) 같다.

(1) $U=\frac12k[(s_2-s_1)^2+(s_3-s_2)^2+(s_1-s_3)^2]$ 에서 $\mathsf{K}=k\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$. 고유값 $0,\,3k,\,3k$. $\omega^2=3k/m$ 모드는 $(1,1,1)$ 에 직교하는 평면 전체, 예컨대 $(1,-1,0)$ 과 $(1,1,-2)$ 이다.
(2) 주기 조건에서 $k=0,\ \pm2\pi/3a$. $\omega=2\omega_0\lvert\sin(\pm\pi/3)\rvert=\sqrt3\,\omega_0$ ($\omega_0^2=k/m$)로 같은 결과이다. $\pm k$ 는 고리를 반대 방향으로 도는 두 진행파이며, 거울 대칭 때문에 진동수가 같다(축퇴). 그 두 진행파를 더하고 빼면 위의 두 정상파 모드가 된다.

**채점 포인트** ① 순환 구조의 $\mathsf{K}$ ② 영 진동수 모드의 뜻(회전) ③ 주기 경계 조건으로 같은 진동수 ④ 축퇴 = 반대 방향 진행파

</details>

**13.** 길이 $0.480\ \mathrm{m}$ 인 줄에 질량 $5.0\ \mathrm{g}$ 인 구슬 5개를 $a=0.080\ \mathrm{m}$ 간격으로 달고 장력을 걸어, 다섯 모드의 진동수를 다음과 같이 측정했다(모의 자료).

| $n$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f_n$ (Hz) | 14.3 | 27.5 | 39.1 | 47.6 | 53.3 |

(1) 자료가 $f_n\propto n$ 이 아니라 ⑥의 식을 따름을 보이시오. (2) $\omega_0$ 와 장력을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (2) $\omega_0\approx173\ \mathrm{rad/s}$, $\tau\approx12.0\ \mathrm{N}$

(1) $f_n/n$ 은 14.3, 13.8, 13.0, 11.9, 10.7 로 줄어든다. $f_n/\sin(n\pi/12)$ 는 55.3, 55.0, 55.3, 55.0, 55.2 로 일정하다(평균 55.14 Hz, 표준 편차 0.15 Hz).
(2) $f_n=(2\omega_0/2\pi)\sin(n\pi/12)$ 이므로 $\omega_0=\pi\times55.14=173.2\ \mathrm{rad/s}$. $\tau=\omega_0^2ma=(173.2)^2(0.0050)(0.080)=12.0\ \mathrm{N}$.

**채점 포인트** ① $N+1=6$ 으로 $\sin(n\pi/12)$ ② 비가 일정함을 수치로 확인 ③ $\omega_0$ 와 $\tau$ 계산

</details>

**14.** 줄의 한끝에서 $d=L/8$ 인 곳을 (가) 뜯을 때(처음 모양이 삼각형, 처음 속도 0)와 (나) 폭 $w\ll L$ 인 작은 망치로 칠 때(처음 변위 0, $x=d$ 근처의 폭 $w$ 구간만 처음 속도 $u_0$)를 비교한다. 각 경우 $E_3/E_1$ 을 구하고 음색의 차이를 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (가) 0.648 (나) 5.83

(가) 예제 10에서 $E_n\propto\sin^2(n\pi d/L)/n^2$ 이므로 $E_3/E_1=\frac19\cdot\frac{\sin^2(3\pi/8)}{\sin^2(\pi/8)}=\frac19\cdot\frac{0.854}{0.146}=0.648$.
(나) $B_n=\dfrac{2}{\omega_nL}\int\dot{y}(x,0)\sin\dfrac{n\pi x}{L}dx\approx\dfrac{2u_0w}{\omega_nL}\sin\dfrac{n\pi d}{L}$ 이고 $E_n=\frac14\mu L\omega_n^2B_n^2=\dfrac{\mu u_0^2w^2}{L}\sin^2\dfrac{n\pi d}{L}$ 로 $n$ 에 직접 의존하지 않는다. $E_3/E_1=\sin^2(3\pi/8)/\sin^2(\pi/8)=5.83$.
친 줄은 높은 모드에도 에너지가 고르게 들어가($n\sim L/w$ 까지) 소리가 밝고, 뜯은 줄은 $1/n^2$ 로 줄어 부드럽다. 두 경우 모두 $n=8$ (치는 자리에 마디)은 빠진다.

**채점 포인트** ① 뜯기: $A_n\propto1/n^2$ ② 치기: $B_n\propto1/\omega_n$ ③ $E_n\propto\omega_n^2\times$ 진폭² 으로 비교 ④ 음색 해석

</details>

### 도전

**15. [펄서의 분산 측정]** 성간 공간의 희박한 전자 기체도 전파에 대해 $\omega^2=\omega_p^2+c^2k^2$ 를 따른다(성간 $\omega_p/2\pi$ 는 kHz 정도로 관측 진동수보다 훨씬 작다). (1) 거리 $D$ 를 지난 펄스의 도착 시간이 $t\approx\dfrac{D}{c}+\dfrac{e^2}{8\pi^2\varepsilon_0m_ec}\dfrac{\mathrm{DM}}{f^2}$ ($\mathrm{DM}=\int n_e\,dl$)임을 보이시오. (2) $\mathrm{DM}=50\ \mathrm{pc\,cm^{-3}}$ 인 펄서의 펄스가 $1.4\ \mathrm{GHz}$ 와 $0.40\ \mathrm{GHz}$ 에서 도착하는 시간 차를 구하시오. ($1\ \mathrm{pc}=3.086\times10^{16}\ \mathrm{m}$)

<details>
<summary>정답 및 해설</summary>

**정답** (2) 약 $1.19\ \mathrm{s}$ (낮은 진동수가 늦다)

(1) $v_g=c\sqrt{1-\omega_p^2/\omega^2}$ 이고 $\omega_p\ll\omega$ 이므로 $\dfrac{1}{v_g}\approx\dfrac1c\left(1+\dfrac{\omega_p^2}{2\omega^2}\right)$. $t=\int dl/v_g=\dfrac{D}{c}+\dfrac{1}{2c\omega^2}\int\omega_p^2\,dl$, $\omega_p^2=n_ee^2/\varepsilon_0m_e$, $\omega=2\pi f$ 를 넣으면 $\dfrac{e^2}{8\pi^2\varepsilon_0m_ec}\dfrac{\mathrm{DM}}{f^2}$.
(2) 상수는 SI 로 $e^2/(8\pi^2\varepsilon_0m_ec)=1.344\times10^{-7}\ \mathrm{m^2/s}$ 이고, $\mathrm{DM}=50\times3.086\times10^{16}\times10^6=1.54\times10^{24}\ \mathrm{m^{-2}}$. $\Delta t=(1.344\times10^{-7})(1.54\times10^{24})\times\left(\dfrac{1}{(0.40\times10^9)^2}-\dfrac{1}{(1.4\times10^9)^2}\right)=1.19\ \mathrm{s}$.
**점검** $\mathrm{DM}=1\ \mathrm{pc\,cm^{-3}}$, $f=1\ \mathrm{GHz}$ 에서 지연은 $4.15\ \mathrm{ms}$ 로, 전파 천문학에서 쓰는 값과 같다. 거꾸로 $\Delta t$ 를 재면 시선 방향의 전자 수를 알 수 있고, 성간 전자 밀도 모형과 함께 펄서까지의 거리를 어림한다.

**채점 포인트** ① 군속도로 도착 시간 ② $\omega_p\ll\omega$ 전개 ③ $1/f^2$ 의존 ④ 단위 환산과 수치

</details>

**16. [불순물이 만드는 국소 모드]** 질량 $m$, 힘상수 $\kappa_s$ 인 무한 사슬(그림은 가운데 부분, 세로 진동, $\omega_\text{max}=2\sqrt{\kappa_s/m}$)의 한 자리($n=0$)만 질량이 $m'=rm$ ($r<1$)인 가벼운 원자로 바뀌었다. (1) $u_n=(-1)^ne^{-q\lvert n\rvert}\cos\omega t$ 꼴의 모드를 가정해, $n\ne0$ 과 $n=0$ 의 운동 방정식에서 $e^{-q}=\dfrac{r}{2-r}$, $\omega^2=\dfrac{\omega_\text{max}^2}{r(2-r)}$ 을 유도하시오. (2) $r=1/2$ 일 때 $\omega/\omega_\text{max}$ 와 이웃 원자의 진폭비를 구하시오. (3) 무거운 불순물($r>1$)에서는 왜 이런 모드가 없는가?

<!-- fig:cmech-8-q-impurity-chain -->

<details>
<summary>정답 및 해설</summary>

**정답** (2) $\omega/\omega_\text{max}=2/\sqrt3=1.155$, 진폭비 $-1/3$ (3) 해설

(1) $n\ge1$ 에서 $-m\omega^2u_n=\kappa_s(u_{n+1}+u_{n-1}-2u_n)$ 에 넣으면 $u_{n\pm1}=-e^{\mp q}u_n$ 이므로 $m\omega^2=\kappa_s(2+e^q+e^{-q})=2\kappa_s(1+\cosh q)$. $n=0$ 에서는 $-m'\omega^2u_0=\kappa_s(-2e^{-q}-2)u_0$ 이므로 $m'\omega^2=2\kappa_s(1+e^{-q})$. 두 식을 나누고 $y=e^{-q}$, $1+\cosh q=(1+y)^2/2y$ 를 쓰면 $r(1+y)^2/2y=1+y$, 즉 $y=r/(2-r)$. 이를 첫 식에 넣으면 $\omega^2=\dfrac{\kappa_s}{m}\dfrac{(1+y)^2}{y}=\dfrac{4\kappa_s}{m\,r(2-r)}$.
(2) $y=1/3$, $\omega^2=\omega_\text{max}^2/(3/4)$. 201개 사슬을 수치 대각화해도 가장 높은 모드가 $1.1547\,\omega_\text{max}$, 이웃 진폭비 $-0.3333$ 으로 일치한다.
(3) $r>1$ 이면 $y=e^{-q}$ 가 $0<y<1$ 을 만족하지 못한다($1<r<2$ 에서 $y>1$ 로 진폭이 멀어질수록 커져 규격화할 수 없고, $r\ge2$ 에서는 양수 해가 없다). 무거운 원자는 차단 진동수보다 빠르게 떨 수 없으므로 띠 위의 국소 모드를 만들지 못한다(띠 안의 진동과 섞일 뿐이다).

**채점 포인트** ① 두 영역의 운동 방정식 ② $\cosh$ 를 $y$ 로 정리 ③ $y<1$ 조건 = $r<1$ ④ 수치와 해석(에바네센트파로 갇힌 모드)

</details>

**17. [계산의 오류 찾기]** 예제 2의 계(질량 $m$, $2m$, 용수철 세 개 $k$)를 두 학생이 수치로 풀었다.
- 학생 A: "`eigvalsh(K)/m` 으로 $\omega^2=k/m,\ 3k/m$ 을 얻었고, 고유벡터 $(1,1)$, $(1,-1)$ 이 직교하니 맞다."
- 학생 B: "`eig(inv(M) @ K)` 로 $\omega^2=0.634k/m,\ 2.366k/m$ 과 고유벡터 $(1,1.366)$, $(1,-0.366)$ 을 얻었는데, 두 벡터의 내적이 0이 아니어서 계산이 틀렸다."
(1) 각 학생의 잘못을 지적하시오. (2) 올바른 직교성 점검을 하고, 학생 B의 결과가 맞음을 에너지로도 확인하는 방법을 제안하시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) 학생 A 는 질량 행렬을 무시하고 두 물체의 질량이 모두 $m$ 이라고 가정했다. 직교성은 맞지만 다른 계의 답이다. 학생 B 의 고유값과 고유벡터는 옳다. 잘못은 점검에 있다. $\mathsf{M}^{-1}\mathsf{K}$ 는 대칭이 아니므로 고유벡터가 보통의 내적으로 직교할 이유가 없다. 실제 내적은 $1+1.366\times(-0.366)=1-\frac12=0.5$ 이다.
(2) $\mathbf{a}_1^{\mathsf{T}}\mathsf{M}\mathbf{a}_2=m[1\cdot1+2\cdot1.366\cdot(-0.366)]=m(1-1.000)=0$ 으로 $\mathsf{M}$-직교한다. 또 `eigh(K, M)` 처럼 일반화 고유값 문제를 직접 푸는 함수를 쓰면 $\mathsf{A}^{\mathsf{T}}\mathsf{M}\mathsf{A}=\mathsf{1}$ 이 되게 규격화된 결과를 준다. 에너지 점검: 임의의 처음 상태(예: 예제 3)에서 모드 에너지의 합 $\sum E_r$ 이 $\frac12\mathbf{q}^{\mathsf{T}}\mathsf{K}\mathbf{q}+\frac12\dot{\mathbf{q}}^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}$ 와 같은지, 또 운동 방정식을 직접 수치 적분한 $\mathbf{q}(t)$ 와 모드 합이 일치하는지 비교한다.

**채점 포인트** ① A: 질량 행렬 누락 ② B: 비대칭 행렬의 고유벡터는 보통 직교하지 않음 ③ $\mathsf{M}$-내적으로 0 확인 ④ 에너지·직접 적분으로의 교차 점검

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 결합된 두 같은 진동자의 운동은 **기준 모드** 두 개(같은 위상 $\omega_1$, 반대 위상 $\omega_2$)의 겹침이다. 한쪽만 흔들면 맥놀이가 생겨 에너지가 시간 $\pi/(\omega_2-\omega_1)$ 마다 완전히 넘어간다.
- 안정 평형 근처에서 $\mathcal{L}\approx\frac12\dot{\mathbf{q}}^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}-\frac12\mathbf{q}^{\mathsf{T}}\mathsf{K}\mathbf{q}$ 이고, 기준 모드는 $\det(\mathsf{K}-\omega^2\mathsf{M})=0$ 으로 구한다. $\omega^2$ 은 실수이고, 안정하면 양수, 음수이면 불안정이다.
- 서로 다른 모드는 $\mathsf{M}$-직교한다. **기준 좌표** $Q_r=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}$ 로 쓰면 계는 독립인 조화 진동자의 합이 되고 에너지가 모드마다 따로 보존된다.
- 이중 진자는 질량 행렬을 통해 결합되며, 같은 이중 진자의 모드는 $\omega^2=(2\mp\sqrt2)g/l$, $\theta_2/\theta_1=\pm\sqrt2$ 이다.
- 영 진동수 모드는 퍼텐셜이 불변인 방향(병진·회전)이고 보존 법칙에 대응한다. 진동 모드에서는 질량 중심이 움직이지 않는다.
- $N$ 개의 구슬 줄: $\omega_n=2\omega_0\sin[n\pi/2(N+1)]$, 모드 $\sin(jn\pi/(N+1))$. 무한 사슬의 분산 관계 $\omega=2\omega_0\lvert\sin(ka/2)\rvert$ 는 차단 진동수 $2\omega_0$ 을 가지며, 그 위에서는 에바네센트파가 된다.
- 결합 진자 사슬은 $\omega^2=\omega_p^2+4\omega_c^2\sin^2(ka/2)$ 의 통과대를 가지는 띠 통과 필터이다.
- 연속 극한($a\to0$, $\mu=m/a$ 일정)에서 사슬은 파동 방정식 $\ddot{y}=v^2y''$ 과 라그랑지안 밀도 $\mathscr{L}=\frac12\mu\dot{y}^2-\frac12\tau y'^2$ 을 준다.
- 줄의 초기 조건은 사인 급수로 전개되고, 에너지는 $E_n=\frac14\mu L\omega_n^2(A_n^2+B_n^2)$ 로 모드별로 나뉜다. 뜯은 자리의 마디 모드는 들뜨지 않는다.
- 위상 속도 $v_p=\omega/k$, 군속도 $v_g=d\omega/dk$. 에너지와 신호는 군속도로 가고, $d^2\omega/dk^2\ne0$ 이면 묶음이 퍼진다.

| 주요 식 | 쓰임 |
|---|---|
| $\det(\mathsf{K}-\omega^2\mathsf{M})=0$, $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_s=\delta_{rs}$ | 기준 모드와 규격화 |
| $Q_r=\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{q}$, $\mathcal{L}=\sum\frac12(\dot{Q}_r^2-\omega_r^2Q_r^2)$ | 기준 좌표 |
| $t_\text{전달}=\pi/(\omega_2-\omega_1)$, $\Delta\omega\approx k/m\omega_0$ | 결합 진자의 에너지 전달 |
| $\omega_n=2\omega_0\sin\dfrac{n\pi}{2(N+1)}$, $\omega_0^2=\dfrac{\tau}{ma}$ | 구슬 줄의 고유 진동수 |
| $\omega=2\omega_0\lvert\sin(ka/2)\rvert$, $\omega=2\omega_0\cosh(\kappa a/2)$ | 분산 관계, 차단 위 감쇠 |
| $\omega^2=\omega_p^2+4\omega_c^2\sin^2(ka/2)$ | 결합 진자 사슬 |
| $\ddot{y}=(\tau/\mu)y''$, $\mathscr{L}=\frac12\mu\dot{y}^2-\frac12\tau y'^2$ | 연속 극한 |
| $E_n=\frac14\mu L\omega_n^2(A_n^2+B_n^2)$ | 줄의 모드 에너지 |
| $v_g=d\omega/dk$, $\sigma(t)=\sigma_0\sqrt{1+(\beta t/2\sigma_0^2)^2}$ | 군속도, 묶음의 퍼짐 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 기준 진동 방식(기준 모드, normal mode) | 모든 좌표가 같은 진동수로 일정한 비율과 위상을 유지하며 움직이는 집단 운동 |
| 맥놀이(beat) | 진동수가 조금 다른 두 진동이 겹쳐 진폭이 느리게 변하는 현상 |
| 질량 행렬 | 운동 에너지 $\frac12\dot{\mathbf{q}}^{\mathsf{T}}\mathsf{M}\dot{\mathbf{q}}$ 의 계수 행렬, 양의 정부호 대칭 |
| 힘 상수 행렬 | 평형점에서 퍼텐셜의 2계 편미분을 모은 대칭 행렬 |
| 영년 방정식(특성 방정식) | $\det(\mathsf{K}-\omega^2\mathsf{M})=0$ |
| $\mathsf{M}$-직교성 | 서로 다른 모드 사이의 $\mathbf{a}_r^{\mathsf{T}}\mathsf{M}\mathbf{a}_s=0$ |
| 기준 좌표(normal coordinate) | 라그랑지안을 독립 조화 진동자의 합으로 만드는 좌표 |
| 영 진동수 모드 | 복원력이 없는 방향의 운동(병진·회전), $\omega=0$ |
| 축퇴 | 서로 다른 모드의 진동수가 같은 것 |
| 분산 관계(dispersion relation) | 파동의 각진동수와 파수 사이의 관계 $\omega(k)$ |
| 차단 진동수 | 주기 구조가 전달할 수 있는 진동수의 경계 |
| 에바네센트파(소멸파) | 진행하지 않고 지수적으로 줄어드는 파 |
| 브릴루앙 영역 | 서로 다른 운동을 주는 파수의 구간, 1차원에서 $-\pi/a<k\le\pi/a$ |
| 라그랑지안 밀도 | 단위 길이당 라그랑지안, 장의 운동 방정식을 주는 함수 |
| 위상 속도 | 한 마루가 움직이는 속력 $\omega/k$ |
| 군속도(group velocity) | 파동 묶음과 에너지가 움직이는 속력 $d\omega/dk$ |

### 다음 단원으로

이 단원에서는 라그랑지안을 2차까지 전개해 선형 운동 방정식을 얻고, 기준 좌표로 각 모드를 독립된 조화 진동자로 만들었다. 각 진동자는 위상 공간에서 타원을 그리며, 그 넓이(작용)는 모드 에너지를 진동수로 나눈 것에 비례한다. 다음 단원 「해밀턴 역학과 비선형 동역학」에서는 일반화 좌표와 일반화 운동량을 대등하게 다루는 해밀턴 형식으로 넘어가, 위상 공간의 흐름과 리우빌 정리, 작용–각 변수를 세운다. 그리고 이 단원에서 버린 3차 이상의 항이 살아나면 무슨 일이 일어나는지, 즉 구동 감쇠 진자의 주기 배가와 **혼돈**을 만난다. 결정 속 원자의 진동과 그 양자인 포논은 고체물리학 「격자 진동과 포논」에서 이 단원의 분산 관계를 출발점으로 다룬다.
