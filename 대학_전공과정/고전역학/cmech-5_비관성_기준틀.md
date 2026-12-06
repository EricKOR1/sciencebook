# 고전역학 5. 비관성 기준틀 — 도는 지구 위에서 뉴턴 법칙을 다시 쓰다
<!-- prev: cmech-4, uphy-2, uphy-4, uearth-6, uearth-8 -->
<!-- next: cmech-6 -->

> [!NOTE]
> **이 단원의 범위**
> - 가속하는 기준틀과 관성력(병진 가속 기준틀, 등가 원리의 실마리)
> - 회전 기준틀에서의 시간 미분 $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}$, 원심력·코리올리 힘·오일러 힘의 유도(뉴턴 방법과 라그랑지안 방법)
> - 지구 위의 운동: 유효 중력과 연직선의 편향, 낙하체의 동쪽 편향, 포사체의 편향, 푸코 진자
> - 대기·해양의 큰 규모 흐름과 코리올리 힘: 코리올리 매개변수, 로스비 수, 지균풍(지형류), 관성 진동
> - 조석을 만드는 힘: 자유 낙하하는 기준틀, 조석 퍼텐셜과 평형 조석
> - 제한 삼체 문제와 라그랑주 점(맛보기): 회전 기준틀의 유효 퍼텐셜, $L_1$–$L_5$

**학습 목표**

1. 병진 가속하는 기준틀에서 관성력 $-m\mathbf{A}$ 를 도입해 운동 방정식을 세우고, 관성 기준틀의 설명과 같은 결과를 주는지 확인할 수 있다.
2. 회전하는 기저 벡터의 시간 미분에서 출발해 $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}$ 를 증명하고, 이를 두 번 적용해 원심력·코리올리 힘·오일러 힘을 유도할 수 있다.
3. 지구 표면의 지역 좌표계(동·북·위)에서 코리올리 가속도의 성분을 쓰고, 유효 중력·연직선의 편향·낙하체와 포사체의 편향을 섭동 방법으로 계산할 수 있다.
4. 푸코 진자의 운동 방정식을 복소 변수로 풀어 진동면의 회전 각속도 $\Omega\sin\lambda$ 를 유도하고, 위도에 따른 회전 주기를 계산할 수 있다.
5. 로스비 수로 코리올리 힘이 지배하는 규모를 판단하고, 지균풍(지형류)과 관성 진동을 회전 기준틀의 운동 방정식에서 유도할 수 있다.
6. 자유 낙하하는 지구 기준틀에서 조석 가속도와 조석 퍼텐셜을 테일러 전개로 유도하고, 평형 조석의 높이를 어림할 수 있다.
7. 회전 기준틀의 유효 퍼텐셜로 제한 삼체 문제의 라그랑주 점을 찾고, 태양–지구 $L_1$·$L_2$ 의 거리를 어림할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 관성력·원심력(일반물리학), 전향력과 지균풍(일반지구과학), 기조력, 중심력 궤도(고전역학 4) |
| STEP 2. 기초 다지기 | 벡터 삼중곱, 미소 회전 $d\mathbf{A} = d\boldsymbol{\phi}\times\mathbf{A}$, 지역 좌표계와 위도, 결합 1계 방정식의 복소수 풀이 |
| STEP 3. 핵심 개념 | 병진 가속 기준틀 → 회전 기준틀의 시간 미분 → 세 관성력 → 유효 중력 → 낙하체 → 포사체 → 푸코 진자 → 지균풍과 관성 진동 → 조석 → 라그랑주 점 |
| STEP 4. 오개념 바로잡기 | "원심력이 바깥으로 민다", "욕조 소용돌이는 자전 탓", "먼 쪽 조석은 지구 자전의 원심력 때문" 같은 착각 |
| STEP 5. 대학원·연구로 | 지구 유체역학(β 평면과 로스비파), 푸코 진자의 기하학적 위상, 사냑 효과와 일반 상대성의 등가 원리 |
| STEP 6. 생활·산업·진로 | 진동형 자이로 센서, 코리올리 질량 유량계, 라그랑주 점의 우주 망원경, 수치 날씨 예보 |

---

## 🗺️ 단원 들어가기

고등학교와 일반지구과학에서 우리는 "북반구에서 움직이는 물체는 오른쪽으로 휜다"는 **전향력**을 결과로 받아들였다. 바람이 등압선과 나란히 부는 지균풍, 해류가 바람의 오른쪽으로 흐르는 에크만 수송, 태풍이 반시계 방향으로 도는 까닭이 모두 이 한 문장에서 나왔다. 그런데 그 힘은 정확히 어디서 오는가? 왜 크기가 $2\Omega v\sin\lambda$ 이고, 왜 **2** 가 붙는가? 연직으로 떨어지는 돌에도 작용하는가?

이 단원은 그 물음에 답한다. 출발점은 단 하나의 수학적 사실, 곧 "도는 좌표축에서 잰 벡터의 변화율은 고정된 좌표축에서 잰 변화율과 $\boldsymbol{\omega}\times\mathbf{A}$ 만큼 다르다"는 것이다. 이 식을 위치에 한 번, 속도에 또 한 번 적용하면 원심력·코리올리 힘·오일러 힘이 저절로 튀어나온다. 그러고 나면 정량적인 질문에 답할 수 있다. 100 m 탑에서 떨어뜨린 공은 동쪽으로 몇 mm 비켜 떨어지는가? 서울에 세운 푸코 진자의 진동면은 하루에 몇 도 도는가? 바다의 관성 진동은 왜 '진자의 날'의 절반 주기를 가지는가? 그리고 같은 '기준틀 바꾸기'의 생각으로 밀물과 썰물의 힘, 우주 망원경을 세워 두는 라그랑주 점까지 한 줄로 꿴다.

```mermaid
flowchart LR
    A["관성 기준틀<br/>뉴턴 법칙"] --> B["병진 가속 기준틀<br/>관성력 −mA"]
    A --> C["회전 기준틀<br/>시간 미분 공식"]
    C --> D["원심력·코리올리 힘<br/>오일러 힘"]
    D --> E["지구 위의 운동<br/>유효 중력, 낙하체, 포사체"]
    D --> F["푸코 진자<br/>Ω sin λ"]
    D --> G["대기·해양<br/>지균풍, 관성 진동"]
    B --> H["자유 낙하 기준틀<br/>조석 퍼텐셜"]
    D --> I["공전하는 기준틀<br/>라그랑주 점"]
    H --> J["다음 단원<br/>다입자계와 질량 중심"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「뉴턴 법칙과 그 응용」 '비관성 기준틀과 관성력' | 가속 기준틀의 관성력 $-m\mathbf{A}$, 원심력 $mr\omega^2$, 코리올리 힘의 크기 $2m\omega v'$ 와 방향(결과만) | 회전 기준틀의 시간 미분으로 세 관성력을 **유도**, 벡터식 $-2m\boldsymbol{\omega}\times\mathbf{v}'$, 오일러 힘 |
| 일반물리학 「회전 운동과 각운동량」 | 각속도 벡터, $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$, 구심 가속도 | 임의의 벡터 $\mathbf{A}$ 에 대한 $\boldsymbol{\omega}\times\mathbf{A}$ 규칙, 기저 벡터의 회전 |
| 일반지구과학 「대기의 운동과 날씨」 | 전향 가속도 $-2\boldsymbol{\Omega}\times\mathbf{v}$, $f = 2\Omega\sin\lambda$, 로스비 수, 지균풍·경도풍, 관성 주기 $2\pi/f$ | $f$ 가 왜 $\sin\lambda$ 를 가지는지(지역 좌표계의 성분), 관성 진동의 엄밀해, 연직 성분(외트뵈시 효과)과 낙하체 |
| 일반지구과학 「해양」 | 에크만 수송, 지형류, 기조력 $2GMR/d^3$ 의 유도(지구 중심과 표면의 인력 차) | 자유 낙하하는 기준틀로 본 조석, **조석 퍼텐셜** $\propto r^2P_2(\cos\theta)$, 평형 조석의 높이 |
| 고전역학 「중심력과 궤도 운동」 | 두 물체 문제, 환산 질량, 원 궤도의 각속도 $\Omega^2 = G(M_1+M_2)/d^3$ | 함께 도는 기준틀에서 본 제3의 작은 물체: 유효 퍼텐셜과 라그랑주 점 |
| 고전역학 「변분 원리와 라그랑주 역학」 | 라그랑지안, 회전하는 고리 위의 구슬, 속도 의존 퍼텐셜 | 회전 기준틀의 라그랑지안 $\tfrac12 m\lvert\mathbf{v}'+\boldsymbol{\omega}\times\mathbf{r}\rvert^2 - U$ 와 코리올리 항 = 자기력과 같은 꼴 |

### 준비 운동 (사전 진단)

**Q1.** 가속도 $2.0\ \mathrm{m/s^2}$ 로 출발하는 버스 손잡이에 매달린 끈은 연직선에서 몇 도 기울어지는가? 버스 안 사람과 길가 사람이 각각 어떻게 설명하는지 한 문장씩 쓰시오. ($g = 9.80\ \mathrm{m/s^2}$)

**Q2.** $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$ 를 스칼라곱으로 풀어 쓰시오. 이를 이용해 $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$ 가 회전축을 향하는 벡터임을 보이시오.

**Q3.** 지구 자전 각속도 $\Omega$ 를 항성일(23시간 56분 4초)로 구하시오. 태양일(24시간)로 구한 값과 몇 % 다른가?

**Q4.** 일반지구과학에서 북반구 위도 37°의 코리올리 매개변수는 $f \approx 0.88\times10^{-4}\ \mathrm{s^{-1}}$ 이었다. 같은 속력으로 움직여도 적도에서는 수평 방향의 전향 효과가 0인 까닭을 '자전축과 지표의 방향'으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $\theta = \arctan(2.0/9.80) = 11.5^\circ$. 길가 사람(관성 기준틀): 장력의 수평 성분이 손잡이를 버스와 함께 가속시킨다. 버스 안 사람(가속 기준틀): 중력·장력에 뒤쪽 관성력 $m\times2.0$ 이 더해져 균형을 이룬다.

**Q2.** $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}(\mathbf{a}\cdot\mathbf{b})$. 따라서 $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) = \boldsymbol{\omega}(\boldsymbol{\omega}\cdot\mathbf{r}) - \omega^2\mathbf{r} = -\omega^2\mathbf{r}_\perp$. 여기서 $\mathbf{r}_\perp$ 는 $\mathbf{r}$ 에서 회전축 방향 성분을 뺀, 축에서 물체로 향하는 수직 벡터이다. 앞에 음의 부호가 있으므로 축을 향한다(구심 가속도).

**Q3.** 항성일 $= 86164\ \mathrm{s}$, $\Omega = 2\pi/86164 = 7.292\times10^{-5}\ \mathrm{s^{-1}}$. 태양일로는 $7.272\times10^{-5}\ \mathrm{s^{-1}}$ 로 약 0.27 % 작다. 지구는 1년에 공전 때문에 한 바퀴를 '덜' 보이므로, 별에 대해 도는 각속도(항성일)가 참 자전 각속도이다.

**Q4.** 적도에서는 자전축(남북 방향)이 지표와 나란하다. 코리올리 가속도 $-2\boldsymbol{\Omega}\times\mathbf{v}$ 는 $\boldsymbol{\Omega}$ 의 국소 연직 성분 $\Omega\sin\lambda$ 만 수평 운동을 수평으로 휘게 하는데, 적도에서는 이 성분이 0이다(수평 성분 $\Omega\cos\lambda$ 는 연직 방향 힘을 만든다). STEP 3 ④에서 성분으로 보인다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 벡터 삼중곱 — 관성력을 정리하는 열쇠

수학 도구 3 '벡터 연산 요약'에서 익힌 벡터곱의 성질 가운데 이 단원에서 거듭 쓰는 것은 다음 둘이다.

$$
\begin{aligned}
&\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}(\mathbf{a}\cdot\mathbf{b})\\
&\mathbf{a}\cdot(\mathbf{a}\times\mathbf{b}) = 0
\end{aligned}
$$

첫째 식(흔히 'BAC–CAB 규칙')은 원심 항 $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$ 을 축에 수직한 성분으로 바꾸고, 둘째 식은 코리올리 힘이 속도에 수직이라 **일을 하지 않는다**는 것을 한 줄로 보여 준다.

| 식 | 뜻 | 이 단원의 쓰임 |
|---|---|---|
| $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) = -\omega^2\mathbf{r}_\perp$ | 축을 향하는 크기 $\omega^2 r_\perp$ 의 벡터 | 원심력 $= +m\omega^2\mathbf{r}_\perp$ |
| $\lvert\boldsymbol{\omega}\times\mathbf{r}\rvert^2 = \omega^2r^2 - (\boldsymbol{\omega}\cdot\mathbf{r})^2 = \omega^2r_\perp^2$ | 축에서의 거리 제곱 | 원심 퍼텐셜 $-\tfrac12 m\omega^2 r_\perp^2$ |
| $\mathbf{v}\cdot(\boldsymbol{\omega}\times\mathbf{v}) = 0$ | 코리올리 힘은 속도에 수직 | 회전 기준틀의 에너지 보존(야코비 적분) |

**예** $\boldsymbol{\omega} = \omega\hat{\mathbf{z}}$, $\mathbf{r} = (x, y, z)$ 이면 $\boldsymbol{\omega}\times\mathbf{r} = \omega(-y, x, 0)$, $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) = -\omega^2(x, y, 0)$. $z$ 성분은 사라지고 $xy$ 평면에서 원점을 향한다. 앞의 표 첫 줄과 같다.

### 디딤돌 2. 미소 회전 — $d\mathbf{A} = d\boldsymbol{\phi}\times\mathbf{A}$

크기가 변하지 않는 벡터 $\mathbf{A}$ 가 단위 벡터 $\hat{\mathbf{n}}$ 둘레로 작은 각 $d\phi$ 만큼 돌면, 끝점은 반지름 $A\sin\theta$($\theta$ 는 $\mathbf{A}$ 와 축 사이 각)인 원 위를 호 길이 $A\sin\theta\,d\phi$ 만큼 움직인다. 방향은 축과 $\mathbf{A}$ 에 모두 수직이므로

$$
d\mathbf{A} = d\phi\,\hat{\mathbf{n}}\times\mathbf{A} \equiv d\boldsymbol{\phi}\times\mathbf{A}
$$

이다. 시간 $dt$ 로 나누면 각속도 $\boldsymbol{\omega} = d\boldsymbol{\phi}/dt$ 로 도는 벡터의 변화율 $d\mathbf{A}/dt = \boldsymbol{\omega}\times\mathbf{A}$ 를 얻는다. 일반물리학 「회전 운동과 각운동량」의 $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$ 은 이 식을 $\mathbf{A} = \mathbf{r}$ 에 적용한 특수한 경우이다.

<!-- 그림 요청: 미소 회전의 기하. 원점에서 뻗은 단위 벡터 n̂(회전축, 위쪽 연직)과, 축과 각 θ를 이루는 벡터 A. A의 끝점이 그리는 원(반지름 A sin θ, 축에 수직한 평면)을 점선으로 그리고, 작은 각 dφ만큼 돌아간 새 벡터 A + dA, 그리고 원의 접선 방향을 향하는 짧은 화살표 dA를 표시한다. 이름표: "n̂", "A", "θ", "dφ", "A sin θ", "dA = dφ n̂ × A". -->

> [!TIP]
> 💡 **요령** — 유한한 회전은 순서를 바꾸면 결과가 달라지지만(책을 x축으로 90° 돌린 뒤 z축으로 90° 돌리는 것과 그 반대 순서를 비교해 보라), **미소 회전은 더할 수 있다**: $d\boldsymbol{\phi}_1\times\mathbf{A} + d\boldsymbol{\phi}_2\times\mathbf{A}$ 에서 $d\phi^2$ 항을 버리면 순서와 무관하다. 그래서 각속도는 진짜 벡터처럼 더할 수 있다. 이 사실은 「강체의 운동」에서 각속도를 성분으로 나눌 때 다시 쓴다.

### 디딤돌 3. 지역 좌표계와 위도 — $\boldsymbol{\Omega}$ 를 동·북·위로 나누기

지구 표면의 한 지점에서 실험할 때는 **동쪽**($\hat{\mathbf{x}}$), **북쪽**($\hat{\mathbf{y}}$), **위쪽**(국소 연직, $\hat{\mathbf{z}}$)을 축으로 하는 지역 좌표계가 편하다. 위도를 $\lambda$ 라 하자(일반지구과학 단원에서는 $\varphi$ 로 썼다). 자전 각속도 벡터 $\boldsymbol{\Omega}$ 는 남극에서 북극을 향하며 지구 중심을 지나는데, 위도 $\lambda$ 인 지점에서 보면 북쪽 수평선 위로 각 $\lambda$ 만큼 들려 있다(북극성의 고도가 그 지점의 위도와 같은 것과 같은 이유이다). 벡터는 평행 이동해도 같으므로

$$
\boldsymbol{\Omega} = \Omega\left(0,\ \cos\lambda,\ \sin\lambda\right)\qquad(\text{동, 북, 위})
$$

이다. 북극($\lambda = 90^\circ$)에서는 순전히 위쪽, 적도에서는 순전히 북쪽, 남반구($\lambda < 0$)에서는 연직 성분이 아래쪽이다.

<!-- 그림 요청: 지구 단면(자오면) 그림. 지구 중심 O, 자전축(남극→북극, 위쪽 화살표 Ω), 북반구 위도 λ = 40°인 지표 점 P. P에서 국소 연직(지구 중심 반대쪽, ẑ)과 북쪽 수평(ŷ, 지표에 접하며 북극 쪽) 화살표를 그리고, P에 평행 이동한 Ω 화살표를 ŷ와 각 λ를 이루도록 그린다. Ω를 ŷ 방향 성분 Ω cos λ와 ẑ 방향 성분 Ω sin λ로 나눈 점선 성분 화살표. 이름표: "적도면", "λ", "Ω cos λ", "Ω sin λ", "동쪽 x̂는 지면을 뚫고 나오는 방향(⊙)". -->

| 위치 | $\Omega_\text{북}$ | $\Omega_\text{위}$ | 수평 운동이 수평으로 휘는 정도($\propto\Omega_\text{위}$) |
|---|---|---|---|
| 북극 | 0 | $\Omega$ | 최대, 오른쪽 |
| 서울(약 37.6°N) | $0.79\,\Omega$ | $0.61\,\Omega$ | 극의 61 %, 오른쪽 |
| 적도 | $\Omega$ | 0 | 없음 |
| 남반구 30°S | $0.87\,\Omega$ | $-0.50\,\Omega$ | 극의 50 %, 왼쪽 |

### 디딤돌 4. 결합된 1계 방정식을 복소수 하나로 — $w = u + iv$

회전 기준틀의 수평 운동에서는 다음 꼴의 결합 방정식이 반복해 나온다(수학 도구 4 '연립 1계 방정식').

$$
\dot{u} = f v, \qquad \dot{v} = -f u
$$

복소 변수 $w = u + iv$ 를 만들면 $\dot{w} = fv - ifu = -if(u + iv)$, 곧 $\dot{w} = -ifw$ 하나로 줄고, 해는 $w(t) = w_0e^{-ift}$ 이다. 복소 평면에서 크기를 유지한 채 **시계 방향**(위에서 볼 때)으로 각속도 $f$ 로 도는 벡터이다(수학 도구 6 '오일러 공식').

**예** $f = 1.0\times10^{-4}\ \mathrm{s^{-1}}$, 처음에 동쪽으로 $u_0 = 0.10\ \mathrm{m/s}$ 이면 $w = 0.10\,e^{-ift}$. 4분의 1 주기 $t = \pi/(2f) = 1.57\times10^4\ \mathrm{s}$(약 4.4시간) 뒤에 $w = -0.10i$, 곧 남쪽으로 $0.10\ \mathrm{m/s}$ 이다. 동쪽 → 남쪽은 오른쪽으로 꺾인 것이다. 이 계산이 STEP 3 ⑧의 관성 진동이며, 같은 요령이 ⑦의 푸코 진자에서 2계 방정식으로 다시 나온다.

---

## STEP 3. 📘 핵심 개념

### ① 병진 가속 기준틀과 관성력

관성 기준틀 $S$ 에서 뉴턴 제2법칙은 $m\ddot{\mathbf{r}} = \mathbf{F}$ 이다. 여기서 $\mathbf{F}$ 는 다른 물체가 주는 **실제 힘**(중력, 수직 항력, 장력, 전자기력)의 합이다. 이제 원점이 $S$ 에 대해 $\mathbf{R}(t)$ 에 있고 축의 방향은 바뀌지 않는(회전하지 않는) 기준틀 $S'$ 를 생각하자. 같은 입자의 위치는

$$
\mathbf{r} = \mathbf{R}(t) + \mathbf{r}'
$$

이고, 축이 돌지 않으므로 성분별로 두 번 미분하면 $\ddot{\mathbf{r}} = \ddot{\mathbf{R}} + \ddot{\mathbf{r}}'$ 이다. $\mathbf{A} \equiv \ddot{\mathbf{R}}$ 를 기준틀의 가속도라 하면

$$
m\ddot{\mathbf{r}}' = \mathbf{F} - m\mathbf{A}
$$

$S'$ 에서도 뉴턴 법칙을 그대로 쓰되, 실제 힘에 **관성력** $\mathbf{F}_\text{관성} = -m\mathbf{A}$ 를 더하면 된다. 관성력은 다음 세 성질로 실제 힘과 구별된다.

| 성질 | 실제 힘 | 관성력 $-m\mathbf{A}$ |
|---|---|---|
| 힘을 주는 물체 | 있다 | 없다(기준틀을 고른 결과) |
| 제3법칙의 반작용 | 있다 | 없다 |
| 질량 의존 | 힘마다 다르다(전기력은 전하에 비례) | 언제나 관성 질량에 비례 |
| 기준틀을 바꾸면 | 그대로이다 | 사라지거나 바뀐다 |

$A = \mathbf{0}$ 이면($\mathbf{R}$ 이 등속 운동) 관성력이 없다. 이것이 고전역학 「뉴턴 역학과 운동 방정식의 풀이」의 **갈릴레이 변환**으로 이어진 관성 기준틀들의 동등성이다.

#### 관성력과 중력 — 등가 원리의 실마리

균일한 중력장 $\mathbf{g}$ 안에서 가속도 $\mathbf{A}$ 로 움직이는 기준틀에서는

$$
\begin{aligned}
m\ddot{\mathbf{r}}' &= m\mathbf{g} - m\mathbf{A} + \mathbf{F}_\text{기타}\\
&= m\mathbf{g}_\text{유효} + \mathbf{F}_\text{기타}, \qquad \mathbf{g}_\text{유효} = \mathbf{g} - \mathbf{A}
\end{aligned}
$$

중력과 관성력이 모두 질량에 비례하므로 둘은 **하나의 유효 중력**으로 합쳐진다. 특히 자유 낙하하는 기준틀($\mathbf{A} = \mathbf{g}$)에서는 $\mathbf{g}_\text{유효} = \mathbf{0}$ 이어서, 국제 우주 정거장 안의 우주인은 중력이 '없는' 것처럼 떠다닌다. 정거장 고도(약 400 km)의 중력은 지표의 약 89 %나 되는데도 그렇다. 중력과 관성력을 국소적으로 구별할 수 없다는 이 관찰을 원리로 삼은 것이 일반 상대성 이론의 **등가 원리**(equivalence principle)이다(STEP 5). 단, 균일하지 않은 중력장에서는 자유 낙하 기준틀에서도 위치에 따라 남는 힘이 있다. 이것이 ⑨의 **조석력**이다.

#### 예제 1 — 가속하는 열차 안의 진자

수평 직선 선로에서 일정한 가속도 $a = 2.0\ \mathrm{m/s^2}$ 로 출발하는 열차 천장에 길이 $L = 1.00\ \mathrm{m}$ 인 단진자가 매달려 있다. (1) 열차 안에서 본 진자의 평형 위치를 구하시오. (2) 평형 위치 둘레의 작은 진동의 주기를 구하고, 정지한 열차에서의 주기와 비교하시오. ($g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) 열차 기준틀에서 유효 중력은 $\mathbf{g}_\text{유효} = \mathbf{g} - \mathbf{A}$ 로, 연직 아래 $g$ 와 뒤쪽 $a$ 를 합친 것이다. 진자는 이 방향을 '아래'로 삼아 매달리므로 연직선에서 뒤쪽으로
$\theta_0 = \arctan(a/g) = \arctan(2.0/9.80) = 11.5^\circ$ 기운다.
(2) 유효 중력장 안의 진자는 보통 진자와 똑같이 움직이되 $g$ 대신 $g_\text{유효} = \sqrt{g^2 + a^2} = \sqrt{9.80^2 + 2.0^2} = 10.00\ \mathrm{m/s^2}$ 를 쓴다.
$T = 2\pi\sqrt{L/g_\text{유효}} = 2\pi\sqrt{1.00/10.00} = 1.987\ \mathrm{s}$. 정지한 열차에서는 $2\pi\sqrt{1.00/9.80} = 2.007\ \mathrm{s}$ 이다.

**점검** $a \to 0$ 이면 $\theta_0 \to 0$, $T \to 2\pi\sqrt{L/g}$ 로 돌아간다. 차원: $\sqrt{L/g}$ 는 시간.
**의미** 주기가 1 % 짧아진다. 관성 기준틀에서 같은 결과를 얻으려면 장력과 중력이 진자를 열차와 함께 가속시키는 조건을 세우고, 그 둘레의 작은 변위를 따져야 한다. 가속 기준틀은 이 계산을 '$g$ 를 바꾸는' 한 단계로 줄인다.

#### ✔ 바로 확인

1. (O/X) 관성력에도 뉴턴 제3법칙의 반작용이 있다.
2. 빈칸: 자유 낙하하는 기준틀에서 균일한 중력장의 유효 중력은 (    )이다.
3. 위로 $3.0\ \mathrm{m/s^2}$ 로 가속하는 엘리베이터 안에서 체중계에 선 60.0 kg인 사람의 눈금(N)은? ($g = 9.80\ \mathrm{m/s^2}$)

<details>
<summary>정답</summary>

1. X — 관성력을 주는 물체가 없으므로 반작용도 없다.
2. 0 — $\mathbf{g}_\text{유효} = \mathbf{g} - \mathbf{A}$ 에서 $\mathbf{A} = \mathbf{g}$.
3. 768 N — $g_\text{유효} = 9.80 + 3.0 = 12.8\ \mathrm{m/s^2}$, $60.0\times12.8 = 768\ \mathrm{N}$.

</details>

### ② 회전 기준틀에서의 시간 미분

이제 원점은 같고 축이 각속도 $\boldsymbol{\omega}(t)$ 로 도는 기준틀 $S'$ 를 생각하자. $S'$ 의 단위 벡터를 $\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3$ 라 하면, 어떤 벡터든

$$
\mathbf{A} = A_1\hat{\mathbf{e}}_1 + A_2\hat{\mathbf{e}}_2 + A_3\hat{\mathbf{e}}_3
$$

로 쓸 수 있다. $S'$ 의 관찰자는 자기 축이 고정되어 있다고 여기므로, 그가 재는 변화율은 성분의 변화율뿐이다.

$$
\left(\frac{d\mathbf{A}}{dt}\right)_\text{회전} \equiv \sum_i \dot{A}_i\,\hat{\mathbf{e}}_i
$$

그러나 관성 기준틀 $S$ 에서 보면 단위 벡터 자체가 돈다. 각 단위 벡터는 길이가 변하지 않는 벡터이므로 디딤돌 2에 따라 $d\hat{\mathbf{e}}_i/dt = \boldsymbol{\omega}\times\hat{\mathbf{e}}_i$ 이다. 곱의 미분 법칙으로

$$
\begin{aligned}
\left(\frac{d\mathbf{A}}{dt}\right)_\text{관성}
&= \sum_i \dot{A}_i\,\hat{\mathbf{e}}_i + \sum_i A_i\,\frac{d\hat{\mathbf{e}}_i}{dt}\\
&= \left(\frac{d\mathbf{A}}{dt}\right)_\text{회전} + \boldsymbol{\omega}\times\sum_i A_i\hat{\mathbf{e}}_i
\end{aligned}
$$

곧

$$
\boxed{\left(\frac{d\mathbf{A}}{dt}\right)_\text{관성} = \left(\frac{d\mathbf{A}}{dt}\right)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}}
$$

이 공식은 $\mathbf{A}$ 가 무엇이든(위치, 속도, 각운동량, 자기 모멘트) 성립하는 **연산자 항등식**이다. 두 가지 점검을 해 보자. $\mathbf{A}$ 가 회전 기준틀에 고정되어 있으면 $(d\mathbf{A}/dt)_\text{회전} = 0$ 이고 $(d\mathbf{A}/dt)_\text{관성} = \boldsymbol{\omega}\times\mathbf{A}$ 로 디딤돌 2와 같다. $\mathbf{A} = \boldsymbol{\omega}$ 로 놓으면 $\boldsymbol{\omega}\times\boldsymbol{\omega} = 0$ 이어서 두 기준틀에서 잰 각가속도 $\dot{\boldsymbol{\omega}}$ 가 같다. 그래서 $\dot{\boldsymbol{\omega}}$ 는 어느 기준틀의 미분인지 밝히지 않아도 된다.

#### 가속도의 변환 — 공식을 두 번 쓰기

위치 $\mathbf{r}$ 에 공식을 적용하면 속도의 관계가 나온다. 회전 기준틀에서 잰 속도를 $\mathbf{v}' \equiv (d\mathbf{r}/dt)_\text{회전}$ 라 하면

$$
\mathbf{v} = \mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}
$$

이 식 전체에 공식을 한 번 더 적용한다. 왼쪽은 관성 가속도 $\mathbf{a}$ 이다.

$$
\begin{aligned}
\mathbf{a} &= \left(\frac{d}{dt}\right)_\text{회전}\!\left(\mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}\right)\\
&\quad + \boldsymbol{\omega}\times\left(\mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}\right)\\
&= \mathbf{a}' + \dot{\boldsymbol{\omega}}\times\mathbf{r} + \boldsymbol{\omega}\times\mathbf{v}'\\
&\quad + \boldsymbol{\omega}\times\mathbf{v}' + \boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})
\end{aligned}
$$

여기서 $\mathbf{a}' \equiv (d\mathbf{v}'/dt)_\text{회전}$ 는 회전 기준틀에서 잰 가속도이다. 정리하면

$$
\begin{aligned}
\mathbf{a} = \mathbf{a}' &+ 2\boldsymbol{\omega}\times\mathbf{v}'\\
&+ \boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) + \dot{\boldsymbol{\omega}}\times\mathbf{r}
\end{aligned}
$$

**$2$ 의 기원**이 보인다. $\boldsymbol{\omega}\times\mathbf{v}'$ 하나는 '회전 기준틀에서 움직이는 속도 $\mathbf{v}'$ 자체가 관성 기준틀에서는 돌아가는 것'에서, 다른 하나는 '위치가 바뀌면 $\boldsymbol{\omega}\times\mathbf{r}$(기준틀이 그 자리에서 가지는 속도)이 바뀌는 것'에서 온다. 두 효과가 같은 크기로 더해진다.

#### 회전 기준틀의 운동 방정식

$m\mathbf{a} = \mathbf{F}$ 에 넣고 $m\mathbf{a}'$ 만 왼쪽에 남기면, 원점까지 가속도 $\mathbf{A}_0$ 로 움직이는 일반적인 경우(①의 결과를 더한다)에

$$
\boxed{\begin{aligned}
m\mathbf{a}' = \mathbf{F} &- m\mathbf{A}_0 - 2m\boldsymbol{\omega}\times\mathbf{v}'\\
&- m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) - m\dot{\boldsymbol{\omega}}\times\mathbf{r}
\end{aligned}}
$$

| 항 | 이름 | 언제 나타나나 | 크기·방향 |
|---|---|---|---|
| $-m\mathbf{A}_0$ | 병진 관성력 | 원점이 가속할 때 | 원점 가속도의 반대 |
| $-2m\boldsymbol{\omega}\times\mathbf{v}'$ | **코리올리 힘**(Coriolis force) | 회전 기준틀에서 **움직일 때** | $2m\omega v'_\perp$, 속도와 축에 수직 |
| $-m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$ | **원심력**(centrifugal force) | 언제나(축에서 떨어져 있으면) | $m\omega^2r_\perp$, 축에서 바깥쪽 |
| $-m\dot{\boldsymbol{\omega}}\times\mathbf{r}$ | **오일러 힘**(Euler force, 방위각 힘) | 회전이 빨라지거나 느려질 때 | $m\dot{\omega}r_\perp$, 회전의 반대 방향(빨라질 때) |

<!-- 그림 요청: 반시계 방향으로 각속도 ω(지면 밖으로 나오는 ⊙ 화살표)로 도는 원판의 위에서 본 그림. 원판 위의 점 P(중심에서 거리 r)에 세 관성력 화살표: 원심력(중심에서 바깥쪽 지름 방향, "mω²r"), 오일러 힘(ω̇ > 0일 때 회전과 반대인 시계 방향 접선 방향, "−m ω̇ × r"), 그리고 P가 바깥쪽 지름 방향 속도 v′(파란 화살표)로 움직일 때의 코리올리 힘(v′의 오른쪽 직각, 즉 시계 방향 접선, "−2m ω × v′"). 원판 가장자리에 반시계 회전 화살표. 세 힘은 색을 달리한다. -->

#### 라그랑지안으로 본 같은 결과

고전역학 「변분 원리와 라그랑주 역학」의 방법으로도 같은 식이 나온다. 일정한 $\boldsymbol{\omega}$ 로 도는 기준틀의 좌표 $\mathbf{r}$ 과 속도 $\mathbf{v}'$ 를 일반화 좌표·속도로 쓰면, 운동 에너지는 관성 속도 $\mathbf{v} = \mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}$ 로 써야 하므로

$$
\begin{aligned}
\mathcal{L} &= \tfrac12 m\lvert\mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}\rvert^2 - U(\mathbf{r})\\
&= \tfrac12 mv'^2 + m\mathbf{v}'\cdot(\boldsymbol{\omega}\times\mathbf{r}) + \tfrac12 m\lvert\boldsymbol{\omega}\times\mathbf{r}\rvert^2 - U
\end{aligned}
$$

이다. 일반화 운동량은 $\mathbf{p} = \partial \mathcal{L}/\partial\mathbf{v}' = m\mathbf{v}' + m\boldsymbol{\omega}\times\mathbf{r}$ 로, 사실 관성 기준틀의 운동량 $m\mathbf{v}$ 이다. 오일러–라그랑주 방정식을 성분으로 계산하면(문제 16에서 확인한다)

$$
m\dot{\mathbf{v}}' = -\nabla U - 2m\boldsymbol{\omega}\times\mathbf{v}' - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})
$$

로 위의 결과($\dot{\boldsymbol{\omega}} = 0$, $\mathbf{A}_0 = 0$)와 같다. 라그랑지안을 보면 구조가 더 잘 보인다. 둘째 항 $m\mathbf{v}'\cdot(\boldsymbol{\omega}\times\mathbf{r})$ 은 전하 $q$ 의 라그랑지안 $q\mathbf{v}\cdot\mathbf{A}_\text{벡터 퍼텐셜}$ 과 같은 꼴이다. 벡터 퍼텐셜을 $\tfrac{m}{q}\boldsymbol{\omega}\times\mathbf{r}$ 로 놓으면 그 회전은 $\nabla\times(\boldsymbol{\omega}\times\mathbf{r}) = 2\boldsymbol{\omega}$ 이므로, 코리올리 힘은 '자기장 $\mathbf{B} = 2m\boldsymbol{\omega}/q$ 속의 로런츠 힘'과 똑같이 행동한다. 셋째 항은 **원심 퍼텐셜** $U_\text{원심} = -\tfrac12 m\omega^2 r_\perp^2$ 를 준다.

> [!IMPORTANT]
> **코리올리 힘 ↔ 자기력.** 둘 다 속도에 수직이라 일을 하지 않고, 자유 입자를 원운동시킨다. 자기장 속 전하의 사이클로트론 진동수가 $qB/m$ 이듯, 회전 기준틀에서 코리올리 힘만 받는 입자는 각진동수 $2\omega$ 로 원을 그린다(지구 대기에서는 $2\Omega\sin\lambda = f$, ⑧의 관성 진동). 이 대응은 자기장 속 원자를 회전 기준틀로 바꿔 보는 라머 정리와, 차가운 원자 기체를 돌려 양자 홀 상태를 흉내 내는 연구에서 실제로 쓰인다.

#### 예제 2 — 회전목마 위를 걷는 사람

반지름 4.0 m인 회전목마가 일정한 각속도 $\omega = 0.50\ \mathrm{rad/s}$ 로 반시계 방향(위에서 볼 때)으로 돈다. 질량 60 kg인 사람이 중심에서 3.0 m인 곳에서 회전목마에 대해 바깥쪽 지름 방향으로 $1.2\ \mathrm{m/s}$ 로 걷고 있다. (1) 회전목마 기준틀에서 사람에게 작용하는 관성력을 모두 구하시오. (2) 사람이 이 걸음을 일정하게 유지하려면 바닥의 마찰력이 어느 방향으로 얼마나 필요한가?

**풀이**
(1) $\dot{\omega} = 0$ 이므로 오일러 힘은 없다.
원심력: $m\omega^2r = 60\times0.50^2\times3.0 = 45\ \mathrm{N}$, 바깥쪽 지름 방향.
코리올리 힘: $\boldsymbol{\omega} = \omega\hat{\mathbf{z}}$, $\mathbf{v}' = u\hat{\mathbf{r}}$ 이면 $-2m\boldsymbol{\omega}\times\mathbf{v}' = -2m\omega u\,\hat{\mathbf{z}}\times\hat{\mathbf{r}} = -2m\omega u\,\hat{\boldsymbol{\theta}}$. 크기 $2\times60\times0.50\times1.2 = 72\ \mathrm{N}$, 방향은 $-\hat{\boldsymbol{\theta}}$(회전과 반대, 진행 방향의 오른쪽).
(2) 회전 기준틀에서 $\mathbf{a}' = 0$ 이려면 실제 힘(마찰력)이 관성력의 합을 상쇄해야 한다. 마찰력 $= 45\ \mathrm{N}$(안쪽) $+ 72\ \mathrm{N}$(회전 방향, $+\hat{\boldsymbol{\theta}}$). 크기 $\sqrt{45^2 + 72^2} = 85\ \mathrm{N}$.

**관성 기준틀로 점검** 극좌표 가속도(일반물리학 「운동의 기술」)는 $\mathbf{a} = (\ddot{r} - r\dot{\theta}^2)\hat{\mathbf{r}} + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\hat{\boldsymbol{\theta}}$ 이다. $\ddot{r} = 0$, $\dot{\theta} = \omega$, $\ddot{\theta} = 0$, $\dot{r} = u$ 를 넣으면 $\mathbf{a} = -r\omega^2\hat{\mathbf{r}} + 2u\omega\hat{\boldsymbol{\theta}}$, $m\mathbf{a} = (-45\hat{\mathbf{r}} + 72\hat{\boldsymbol{\theta}})\ \mathrm{N}$ 으로 마찰력과 일치한다. 관성 기준틀의 '$2\dot{r}\dot{\theta}$ 항'이 회전 기준틀의 코리올리 힘이다.
**의미** 바깥으로 걸을수록 각운동량 $mr^2\omega$ 가 커져야 하므로 회전 방향의 토크가 필요하다. 회전목마 위에서 바깥으로 걸을 때 몸이 회전 반대쪽(오른쪽)으로 쏠리는 느낌이 바로 이것이다.

#### ✔ 바로 확인

1. (O/X) 회전 기준틀에 대해 정지한 물체에는 코리올리 힘이 작용하지 않는다.
2. 빈칸: $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + (\qquad)$
3. 회전 기준틀의 가속도 변환식에서 코리올리 항 앞에 붙는 수 2는 어떤 두 효과의 합인가?

<details>
<summary>정답</summary>

1. O — $\mathbf{v}' = 0$ 이면 $-2m\boldsymbol{\omega}\times\mathbf{v}' = 0$. 원심력만 남는다.
2. $\boldsymbol{\omega}\times\mathbf{A}$
3. 회전 기준틀의 속도 $\mathbf{v}'$ 가 관성 기준틀에서 돌아가는 효과와, 위치가 바뀌어 기준틀 속도 $\boldsymbol{\omega}\times\mathbf{r}$ 이 달라지는 효과가 각각 $\boldsymbol{\omega}\times\mathbf{v}'$ 씩 기여한다.

</details>

### ③ 세 관성력의 성질과 회전 원판 위의 운동

#### 원심력은 퍼텐셜을 가진다

일정한 $\boldsymbol{\omega}$ 에서 원심력 $m\omega^2\mathbf{r}_\perp$ 는 $U_\text{원심} = -\tfrac12 m\omega^2r_\perp^2$ 의 음의 기울기이다(축을 $z$ 로 잡으면 $-\nabla(-\tfrac12 m\omega^2(x^2+y^2)) = m\omega^2(x, y, 0)$). 그래서 회전 기준틀에서는 실제 퍼텐셜과 합친 **유효 퍼텐셜** $U_\text{유효} = U + U_\text{원심}$ 을 쓸 수 있다. 물을 담은 원통을 돌리면 수면이 포물면 $z = \omega^2r^2/2g$ 가 되는 것은, 수면이 유효 퍼텐셜 $mgz - \tfrac12 m\omega^2r^2$ 의 등퍼텐셜면이기 때문이다.

#### 코리올리 힘은 일을 하지 않는다 — 야코비 적분

코리올리 힘은 $\mathbf{v}'$ 에 수직이므로 $\mathbf{v}'\cdot(-2m\boldsymbol{\omega}\times\mathbf{v}') = 0$ 이다. 일정한 $\boldsymbol{\omega}$ 에서 운동 방정식에 $\mathbf{v}'$ 를 스칼라곱하면

$$
\frac{d}{dt}\left(\tfrac12 mv'^2 + U - \tfrac12 m\omega^2r_\perp^2\right) = 0
$$

이 보존량을 **야코비 적분**(Jacobi integral)이라 한다. 관성 기준틀의 에너지 $E$ 와는 $E_\text{야코비} = E - \boldsymbol{\omega}\cdot\mathbf{L}$ 의 관계가 있다(라그랑지안에서 르장드르 변환으로 얻는 회전 기준틀의 '해밀토니안'이다). 회전 기준틀에서는 운동 에너지와 유효 퍼텐셜의 합이 보존되므로, 입자는 $U_\text{유효} \le E_\text{야코비}$ 인 영역에만 갈 수 있다. ⑩의 라그랑주 점은 이 유효 퍼텐셜의 평형점이다.

#### 오일러 힘 — 회전이 빨라지는 동안만

오일러 힘 $-m\dot{\boldsymbol{\omega}}\times\mathbf{r}$ 은 회전 기준틀이 각가속할 때만 나타난다. 버스가 회전하면서 커브에 들어설 때, 또는 정지한 원판이 돌기 시작할 때 원판 위 물체가 '뒤로 밀리는' 느낌이 그것이다. 관성 기준틀에서 보면 물체는 그 자리에 머물려 하고 원판이 그 아래에서 앞으로 가속해 나가는 것이다. 원심 퍼텐셜과 달리 오일러 힘은 시간에 따라 변하는 회전에서만 생기며 일반적으로 퍼텐셜로 쓸 수 없다(닫힌 원을 한 바퀴 돌면 일이 0이 아니다).

#### 회전 원판 위의 자유 입자

마찰 없는 회전 원판(각속도 $\omega$, 반시계) 위의 얼음 퍽은 실제로는 아무 수평 힘도 받지 않으므로 관성 기준틀에서 **등속 직선 운동**을 한다. 원판 위 관찰자는 이 운동을 관성 직선 경로를 시간에 따라 $-\omega t$ 만큼 돌린 곡선으로 본다. 복소 좌표 $\zeta = x + iy$ 로 쓰면

$$
\begin{aligned}
\zeta_\text{관성}(t) &= \zeta_0 + V t\\
\zeta'(t) &= e^{-i\omega t}\zeta_\text{관성}(t) = e^{-i\omega t}(\zeta_0 + Vt)
\end{aligned}
$$

이다($V$ 는 관성 속도를 복소수로 쓴 것). 중심에서 출발하면($\zeta_0 = 0$) 회전 기준틀의 궤적은 $\zeta' = Vte^{-i\omega t}$, 곧 시계 방향으로 감기는 **아르키메데스 나선**이다. 짧은 시간에는 $e^{-i\omega t} \approx 1 - i\omega t$ 이므로 $\zeta' \approx Vt - i\omega Vt^2$, 진행 방향의 오른쪽으로 $\omega Vt^2$ 만큼 휜다. 이것은 코리올리 가속도 $2\omega V$ 로 등가속도 운동한 변위 $\tfrac12(2\omega V)t^2$ 와 정확히 같다.

<!-- 그림 요청: 두 칸 그림. 왼쪽 "관성 기준틀": 반시계로 도는 원판(반지름 2.0 m, 회전 화살표)과 중심 O에서 오른쪽(+x)으로 곧게 뻗은 퍽의 직선 경로(빨간 실선, 0~2 s, 0.5 s마다 점). 오른쪽 "원판 기준틀": 같은 운동을 ζ′ = t·e^(−i·0.5·t) (m, t는 0~2 s, V = 1.0 m/s)로 그린 시계 방향으로 휘는 나선 곡선(빨간 실선, 같은 시각에 점), 그리고 비교용으로 처음 방향의 직선(회색 점선). t = 2 s에서 퍽이 가장자리에 닿는 점이 처음 방향에서 시계 방향으로 57° 돌아가 있음을 각도 호로 표시. 축: x′, y′ (m), 범위 −2.2~2.2. -->

#### 예제 3 — 회전 원판에서 퍽 밀기

반지름 2.0 m인 마찰 없는 원판이 $\omega = 0.50\ \mathrm{rad/s}$ 로 반시계 방향으로 돈다. 원판 중심에 서 있는(중심에서는 원판 속도가 0) 사람이 원판의 한 표시선을 겨냥해 퍽을 원판에 대해 $1.0\ \mathrm{m/s}$ 로 민다. (1) 퍽이 가장자리에 닿는 데 걸리는 시간과, 그때 표시선에서 벗어난 각과 호의 길이를 구하시오. (2) 이 편향을 코리올리 가속도로 어림한 값과 비교하시오.

**풀이**
(1) 중심에서는 $\boldsymbol{\omega}\times\mathbf{r} = 0$ 이므로 관성 속도도 $1.0\ \mathrm{m/s}$ 이고, 관성 기준틀에서 직선으로 반지름 2.0 m를 가는 데 $t = 2.0\ \mathrm{s}$ 걸린다. 그동안 표시선은 $\omega t = 1.0\ \mathrm{rad} = 57^\circ$ 반시계 방향으로 돌아가 버렸다. 원판에서 보면 퍽은 표시선에서 시계 방향(오른쪽)으로 $57^\circ$, 호 길이로 $R\omega t = 2.0\times1.0 = 2.0\ \mathrm{m}$ 벗어난 곳에 닿는다.
(2) 코리올리 가속도 크기 $2\omega V = 2\times0.50\times1.0 = 1.0\ \mathrm{m/s^2}$ 를 일정하다고 보면 옆 변위는 $\tfrac12\times1.0\times2.0^2 = 2.0\ \mathrm{m}$ 이다.

**점검** 이렇게 잘 맞는 것은 지름 방향 속도가 일정해 옆 변위가 정확히 $r\cdot\omega t = V\omega t^2$ 이기 때문이다. 다만 회전 기준틀에서 속력은 일정하지 않다: 원심력이 일을 해서 가장자리에서 $\lvert\mathbf{v}'\rvert = \sqrt{V^2 + (\omega R)^2} = \sqrt{1 + 1} = 1.41\ \mathrm{m/s}$ 이다(야코비 적분: $\tfrac12v'^2 - \tfrac12\omega^2r^2$ 일정).
**의미** 회전목마 위에서 공 던지기를 해 보면 '겨냥한 곳의 오른쪽으로' 날아간다. 공은 똑바로 갔고 목마가 돌았을 뿐이다.

<!-- 시뮬레이션 요청: (2D) 회전 원판 위의 운동을 관성 기준틀과 원판 기준틀에서 나란히 보기. 조작 변수: 원판 각속도 ω(−1.0~1.0 rad/s, 음수는 시계 방향), 퍽의 발사 위치(중심~가장자리, 반지름 2 m 원판), 원판에 대한 발사 속력(0.2~2.0 m/s)과 방향(0~360°), '원판 기준틀 관찰자도 원판과 함께 돈다'는 표시 토글, 마찰 없음/약한 마찰 선택. 보여 줄 것: 두 화면에 같은 퍽의 궤적(관성 기준틀에서는 직선, 원판 기준틀에서는 휘는 곡선), 원판 기준틀 화면에 원심력·코리올리 힘 화살표(크기 비례), 판독값: 경과 시간, 관성 속력과 원판 기준틀 속력, 야코비 적분 ½v′² − ½ω²r²(일정함 확인). 기존 지구 규모 시뮬레이션(coriolis-globe, u-gradient-wind, u-ekman, u-sea-breeze)과 달리 실험실 규모의 회전 원판에서 관성력의 기원을 보여 주는 것이 목적이다. -->

#### 예제 4 — 돌기 시작하는 원판 위의 동전

정지한 턴테이블이 일정한 각가속도 $\alpha = 2.0\ \mathrm{rad/s^2}$ 로 돌기 시작한다. 중심에서 $r = 0.10\ \mathrm{m}$ 인 곳에 놓인 동전과 판 사이의 정지 마찰 계수는 $\mu_s = 0.40$ 이다. (1) 동전이 미끄러지기 시작하는 순간의 각속도와 시각을 구하시오. (2) 그 순간 정지 마찰력은 지름 방향 안쪽에서 몇 도 기울어 있는가? ($g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) 원판 기준틀에서 동전은 정지해 있으므로 코리올리 힘은 없고, 원심력 $m\omega^2r$(바깥쪽)과 오일러 힘 $m\alpha r$(회전 반대 방향 접선)을 정지 마찰력이 상쇄해야 한다. 두 힘은 서로 수직이므로
$f = m r\sqrt{\omega^4 + \alpha^2} \le \mu_s mg$.
미끄러지는 순간 $(r\omega^2)^2 = (\mu_s g)^2 - (r\alpha)^2 = 3.92^2 - 0.20^2$, $r\omega^2 = 3.915\ \mathrm{m/s^2}$,
$\omega = \sqrt{3.915/0.10} = 6.26\ \mathrm{rad/s}$, $t = \omega/\alpha = 3.13\ \mathrm{s}$.
(2) 마찰력은 안쪽 성분 $r\omega^2$ 와 회전 방향 성분 $r\alpha$ 를 가지므로 안쪽 지름 방향에서 회전 방향으로 $\arctan(0.20/3.915) = 2.9^\circ$ 기울어 있다.

**점검** $\alpha \to 0$ 이면 익숙한 조건 $r\omega^2 = \mu_s g$ 로 돌아간다. $r\alpha > \mu_s g$ 이면(여기서는 $\alpha > 39\ \mathrm{rad/s^2}$) 출발하자마자 미끄러진다.
**의미** 처음에는 오일러 힘만 있다가 원판이 빨라질수록 원심력이 지배한다. 관성 기준틀에서는 같은 결과를 "동전의 가속도에 접선 성분 $r\alpha$ 와 구심 성분 $r\omega^2$ 가 있고, 둘 다 마찰력이 공급한다"로 얻는다.

> [!TIP]
> 💡 **요령** — 관성력 문제는 언제나 두 기준틀로 풀어 보고 맞춰 보는 습관을 들이자. 회전 기준틀은 '정지 상태'나 '천천히 변하는 상태'를 다룰 때, 관성 기준틀은 '실제 힘만 따로 볼 때' 편하다. 답은 반드시 같아야 한다.

#### ✔ 바로 확인

1. (O/X) 일정하게 도는 기준틀에서 코리올리 힘은 입자의 회전 기준틀 운동 에너지를 바꾸지 못한다.
2. 각속도 $\omega$ 로 도는 원통 속 물의 수면 모양을 식으로 쓰시오.
3. 회전 원판 위의 마찰 없는 퍽이 원판 기준틀에서 그리는 곡선이 관성 기준틀에서는 무엇인가?

<details>
<summary>정답</summary>

1. O — 속도에 수직이므로 일을 하지 않는다. 회전 기준틀의 운동 에너지를 바꾸는 것은 원심력(과 실제 힘)이다.
2. $z = \omega^2r^2/2g + z_0$ — 유효 퍼텐셜 $gz - \tfrac12\omega^2r^2$ 의 등퍼텐셜면.
3. 등속 직선 운동 — 수평 방향의 실제 힘이 없기 때문이다.

</details>

### ④ 지구 위의 운동 방정식과 유효 중력

지구는 거의 일정한 각속도 $\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$ 로 돈다. 지구 중심을 원점으로 하는 회전 기준틀에서 질량 $m$ 인 물체의 운동 방정식은 ②에서 $\dot{\boldsymbol{\Omega}} \approx 0$ 으로 놓은 것이다(지구 중심의 공전 가속도는 ⑨에서 따로 다룬다).

$$
m\mathbf{a}' = m\mathbf{g}_0(\mathbf{r}) + \mathbf{F}_\text{기타} - 2m\boldsymbol{\Omega}\times\mathbf{v}' - m\boldsymbol{\Omega}\times(\boldsymbol{\Omega}\times\mathbf{r})
$$

여기서 $\mathbf{g}_0 = -GM_\oplus\hat{\mathbf{r}}/r^2$ 은 순수한 만유인력 가속도이다. 원심 항은 위치에만 의존하므로 중력과 합쳐 **유효 중력**(effective gravity)으로 정의한다.

$$
\mathbf{g} \equiv \mathbf{g}_0 - \boldsymbol{\Omega}\times(\boldsymbol{\Omega}\times\mathbf{r}) = \mathbf{g}_0 + \Omega^2\mathbf{r}_\perp
$$

우리가 실험실에서 재는 '중력 가속도'와 추를 매단 실이 가리키는 '연직선'은 모두 $\mathbf{g}_0$ 이 아니라 이 $\mathbf{g}$ 이다. 결국 지표 근처의 운동 방정식은

$$
\boxed{\mathbf{a}' = \mathbf{g} - 2\boldsymbol{\Omega}\times\mathbf{v}' + \mathbf{F}_\text{기타}/m}
$$

로, 코리올리 항만 새로 따지면 된다.

#### 연직선의 편향과 $g$ 의 위도 의존

지표의 위도 $\lambda$ 인 점에서 축까지 거리는 $R\cos\lambda$ 이므로 원심 가속도의 크기는 $\Omega^2R\cos\lambda$ 이다. 이것을 지역 연직(지구 중심 반대) 성분과 수평(적도 쪽, 곧 남쪽) 성분으로 나누면

$$
\text{위쪽 성분: } \Omega^2R\cos^2\lambda, \qquad \text{남쪽 성분: } \Omega^2R\cos\lambda\sin\lambda
$$

$\Omega^2R = (7.292\times10^{-5})^2\times6.371\times10^6 = 0.0339\ \mathrm{m/s^2}$ 로 $g$ 의 0.35 %이다. 위쪽 성분은 $g$ 를 줄이고(적도에서 $0.034\ \mathrm{m/s^2}$, 극에서 0), 남쪽 성분은 연직선을 지구 중심 방향에서 적도 쪽으로 기울인다. 기운 각은 작은 각 근사로

$$
\alpha \approx \frac{\Omega^2R\sin\lambda\cos\lambda}{g} = \frac{\Omega^2R}{2g}\sin2\lambda
$$

이며 $\lambda = 45^\circ$ 에서 최대 $\alpha_\text{max} = 0.0339/(2\times9.80) = 1.73\times10^{-3}\ \mathrm{rad} \approx 0.10^\circ$ 이다.

| 위도 | 원심 가속도의 위쪽 성분($\mathrm{m/s^2}$) | 연직선 편향 $\alpha$ |
|---|---|---|
| 0°(적도) | 0.0339 | 0 |
| 30° | 0.0254 | 5.1′ |
| 45° | 0.0169 | 5.9′ |
| 60° | 0.0085 | 5.1′ |
| 90°(극) | 0 | 0 |

실제로 측정되는 해면의 $g$ 는 적도 약 $9.780\ \mathrm{m/s^2}$, 극 약 $9.832\ \mathrm{m/s^2}$ 로 차이가 약 $0.052\ \mathrm{m/s^2}$ 이다. 자전의 원심 효과($0.034$)가 그 대부분을 설명하고, 나머지는 지구가 적도 쪽으로 부푼 모양(적도 반지름이 극 반지름보다 약 21 km 크다) 때문이다. 그 부푼 모양 자체도 자전의 결과이다. 오랜 시간에 걸쳐 지구는 유체처럼 유효 퍼텐셜의 등퍼텐셜면 모양을 갖추었고, 그래서 해수면(지오이드)은 어디서나 유효 중력 $\mathbf{g}$ 에 수직이다.

<!-- 그림 요청: 자오면 단면의 지구(원으로 그리되 설명용으로 원심 효과는 과장). 북위 45°의 지표 점 P에서 세 가속도 벡터: 지구 중심을 향하는 g₀(검정, 길게), 자전축에서 수직으로 바깥(축에 수직, 수평 방향 바깥쪽)을 향하는 원심 가속도 Ω²R cos λ(빨강, 과장해 길게), 두 벡터의 합인 유효 중력 g(파랑). g가 지구 중심 방향에서 적도 쪽으로 각 α만큼 기울어 있음을 표시. 자전축과 Ω 화살표, 적도면 점선, 각 λ 표시. 캡션 메모: "실제 α는 약 0.1°이며 그림은 과장". -->

#### 지역 좌표계에서 코리올리 가속도의 성분

디딤돌 3의 $\boldsymbol{\Omega} = \Omega(0, \cos\lambda, \sin\lambda)$ 와 $\mathbf{v}' = (v_x, v_y, v_z)$(동, 북, 위)의 벡터곱을 행렬식으로 계산하면

$$
\boldsymbol{\Omega}\times\mathbf{v}' = \Omega\begin{vmatrix}\hat{\mathbf{x}} & \hat{\mathbf{y}} & \hat{\mathbf{z}}\\ 0 & \cos\lambda & \sin\lambda\\ v_x & v_y & v_z\end{vmatrix}
$$

이므로, 코리올리 가속도 $-2\boldsymbol{\Omega}\times\mathbf{v}'$ 의 성분은

$$
\begin{aligned}
a_x^\text{cor} &= 2\Omega\,(v_y\sin\lambda - v_z\cos\lambda)\\
a_y^\text{cor} &= -2\Omega\,v_x\sin\lambda\\
a_z^\text{cor} &= 2\Omega\,v_x\cos\lambda
\end{aligned}
$$

이 세 줄이 지구 위 관성력 문제의 전부이다. 읽어 보자.

| 항 | 뜻 | 대표적 현상 |
|---|---|---|
| $2\Omega\sin\lambda\,(v_y, -v_x)$ | 수평 속도를 오른쪽 직각으로 돌리는 수평 가속도, 크기 $fv_h$ | 지균풍, 관성 진동, 포사체의 오른쪽 편향, 푸코 진자 |
| $-2\Omega\cos\lambda\,v_z$ (동쪽 성분) | 내려가는 물체($v_z<0$)를 동쪽으로 | 낙하체의 동쪽 편향 |
| $2\Omega\cos\lambda\,v_x$ (위쪽 성분) | 동쪽으로 가는 물체를 가볍게 | **외트뵈시 효과**(Eötvös effect): 동쪽으로 항해하는 배의 겉보기 무게 감소 |

**일반지구과학의 $f$ 는 여기서 나온다.** 첫 줄에서 수평 속도만 남기면 $\mathbf{a}_h^\text{cor} = -f\hat{\mathbf{z}}\times\mathbf{v}_h$, $f = 2\Omega\sin\lambda$ 이다. 대기와 바다처럼 얇은 층의 흐름은 연직 속도가 수평 속도보다 수천 배 작고, 연직 성분의 코리올리 가속도($\sim 10^{-3}\ \mathrm{m/s^2}$)는 $g$ 에 비하면 무시할 만하므로 수평 방정식의 $f$ 항만 남는다. 이것을 **전통 근사**(traditional approximation)라 부른다.

#### 예제 5 — 서울 근처의 유효 중력

위도 37°의 해면에서 (1) 원심 가속도의 크기와 연직·수평 성분, (2) 연직선이 지구 중심 방향에서 기운 각(분 단위)을 구하시오. (3) 이곳에서 동쪽으로 $10\ \mathrm{m/s}$(36 km/h)로 달리는 배 위에서 질량 1000 kg인 화물의 겉보기 무게는 정지했을 때보다 얼마나 작아지는가? ($\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$, $R = 6.371\times10^6\ \mathrm{m}$, $g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) $\Omega^2R\cos\lambda = 0.0339\times\cos37^\circ = 0.0271\ \mathrm{m/s^2}$. 연직 성분 $0.0271\cos37^\circ = 0.0216\ \mathrm{m/s^2}$, 수평(남쪽) 성분 $0.0271\sin37^\circ = 0.0163\ \mathrm{m/s^2}$.
(2) $\alpha \approx 0.0163/9.80 = 1.66\times10^{-3}\ \mathrm{rad} = 5.7'$(분).
(3) 외트뵈시 효과: 위쪽 코리올리 가속도 $2\Omega v_x\cos\lambda = 2\times7.292\times10^{-5}\times10\times\cos37^\circ = 1.16\times10^{-3}\ \mathrm{m/s^2}$. 겉보기 무게 감소 $= 1000\times1.16\times10^{-3} = 1.2\ \mathrm{N}$(무게의 약 0.012 %).

**점검** 차원: $\Omega^2R$ 과 $\Omega v$ 는 모두 가속도. 극에서는 $\cos\lambda = 0$ 이므로 두 효과 모두 사라진다.
**의미** 연직선의 기울기 6′는 정밀 측량에서 반드시 보정하는 크기이고, 외트뵈시 효과는 배나 항공기에서 중력을 재는 해양 중력 탐사에서 보정해야 하는 가장 큰 항이다. 서쪽으로 달리면 거꾸로 무거워진다.

#### ✔ 바로 확인

1. (O/X) 실에 매단 추가 가리키는 연직선은 지구 중심을 정확히 향한다.
2. 빈칸: 지역 좌표계에서 수평 운동을 수평으로 휘게 하는 것은 $\boldsymbol{\Omega}$ 의 (    ) 성분 $\Omega\sin\lambda$ 이다.
3. 연직선의 편향각이 가장 큰 위도는?

<details>
<summary>정답</summary>

1. X — 원심력 때문에 적도 쪽으로 최대 약 0.1° 기운다(지구 모양의 효과도 있다).
2. 연직(위쪽)
3. 45° — $\alpha \propto \sin2\lambda$.

</details>

### ⑤ 낙하체의 동쪽 편향

높이 $h$ 에서 가만히 놓은 물체는 연직선을 따라 떨어지지 않는다. ④의 성분식에서 처음 속도가 0이면, 0차 근사(코리올리 항이 없을 때)의 운동은 $v_z = -gt$, $v_x = v_y = 0$ 이다. 코리올리 가속도는 $\Omega$ 에 비례하는 작은 양이므로, 그 안의 속도에는 0차 해를 넣어도 $\Omega$ 의 1차까지 정확하다(**섭동 방법**: $\Omega t \ll 1$ 이면 $\Omega^2$ 항은 $\Omega t$ 배만큼 더 작다).

$$
\ddot{x} = -2\Omega\cos\lambda\,v_z = 2\Omega g\cos\lambda\,t, \qquad \ddot{y} = 0 + O(\Omega^2)
$$

처음 조건 $x(0) = \dot{x}(0) = 0$ 으로 두 번 적분하면

$$
x(t) = \tfrac13\Omega g\cos\lambda\,t^3
$$

떨어지는 시간 $t = \sqrt{2h/g}$ 를 넣으면 착지점의 동쪽 편향은

$$
\boxed{\Delta x_\text{동} = \frac13\,\Omega\cos\lambda\sqrt{\frac{8h^3}{g}}}
$$

이다. 북반구·남반구 모두 **동쪽**이다($\cos\lambda > 0$). 높이의 $3/2$ 제곱에 비례하므로 높이가 10배이면 편향은 약 32배가 된다.

#### 관성 기준틀로 본 같은 현상 — 각운동량

관성 기준틀에서 보면 탑 꼭대기(축에서 거리 $(R+h)\cos\lambda$)는 지면(거리 $R\cos\lambda$)보다 동쪽으로 $\Omega h\cos\lambda$ 만큼 빨리 움직인다. 물체는 놓이는 순간 이 여분의 동쪽 속도를 가지고 떨어지므로 동쪽으로 앞서 나간다. 그러나 "여분 속도 × 시간"으로 어림한 $\Omega h t\cos\lambda$ 는 정답의 $3/2$ 배이다. 이 어림은 반지름이 다른 두 점의 선속도를 비교했다는 데 함정이 있다. 놓는 순간 물체의 **각속도**는 지구와 같아서 처음에는 앞서 나가지 않는다. 떨어지며 축에 가까워지면 각운동량 보존 때문에 각속도가 $\Omega$ 보다 커지고, 그 초과분은 떨어진 거리에 비례해 0에서부터 커진다. 이것을 시간에 대해 적분하면 정확히 $\tfrac13\Omega g\cos\lambda\,t^3$ 이 된다(실제 동쪽 상대 속도는 $\Omega gt^2\cos\lambda$ 로, 0에서 시작해 착지 때 $2\Omega h\cos\lambda$ 가 된다). 회전 기준틀의 계산이 이 미묘한 부분을 자동으로 처리한다.

> [!NOTE]
> $\Omega$ 의 2차까지 계산하면 북반구에서 아주 작은 **남쪽** 편향도 생긴다($h = 100\ \mathrm{m}$ 에서 수 μm, 곧 $10^{-2}\ \mathrm{mm}$ 이하). 또 유효 중력 $\mathbf{g}$ 의 방향이 높이에 따라 조금씩 다른 효과도 같은 차수여서, 이 값은 실험으로 가려내기 어렵다. 동쪽 편향은 19세기에 광산의 깊은 수직갱과 높은 탑에서 측정되어 지구 자전의 실험적 증거가 되었다.

#### 예제 6 — 100 m 탑에서 떨어뜨린 공

위도 37.5°에서 높이 100 m인 탑 꼭대기에서 공을 가만히 놓는다(공기 저항 무시). (1) 착지점의 동쪽 편향을 구하시오. (2) 같은 곳에서 1000 m 높이(초고층 건물 수준이라 가정)라면? ($\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$, $g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) $t = \sqrt{2\times100/9.80} = 4.52\ \mathrm{s}$.
$\Delta x = \tfrac13\Omega g\cos\lambda\,t^3 = \tfrac13\times7.292\times10^{-5}\times9.80\times0.7934\times4.52^3 = 1.74\times10^{-2}\ \mathrm{m} = 17\ \mathrm{mm}$.
(2) $h^{3/2}$ 에 비례하므로 $17.4\ \mathrm{mm}\times10^{1.5} = 0.55\ \mathrm{m}$.

**점검** 섭동 조건 $\Omega t = 7.3\times10^{-5}\times4.5 = 3.3\times10^{-4} \ll 1$ 이 잘 성립한다. 운동 방정식을 수치 적분해도(탐구 활동 A의 방법) 1 % 안에서 같은 값을 준다.
**의미** 편향 17 mm는 공기 흐름이나 공의 회전이 주는 효과보다 작기 쉬워서, 실제 실험은 바람이 없는 깊은 수직갱에서, 추를 매단 실을 태워 끊는 식으로 처음 속도를 0에 가깝게 만들어 수행되었다.

#### ✔ 바로 확인

1. (O/X) 남반구에서는 낙하체가 서쪽으로 편향된다.
2. 떨어지는 높이가 4배가 되면 동쪽 편향은 몇 배가 되는가?
3. 적도와 극 가운데 동쪽 편향이 0인 곳은?

<details>
<summary>정답</summary>

1. X — $\cos\lambda > 0$ 이므로 남반구에서도 동쪽이다.
2. 8배 — $h^{3/2}$ 에 비례.
3. 극 — $\cos90^\circ = 0$. 극에서는 연직 낙하 방향이 자전축과 나란해 $\boldsymbol{\Omega}\times\mathbf{v}' = 0$ 이다.

</details>

### ⑥ 포사체의 편향

수평으로 멀리 나는 포사체에는 코리올리 가속도의 수평 성분 $-f\hat{\mathbf{z}}\times\mathbf{v}_h$ 가 비행 내내 작용한다. 비행 시간 $T$ 동안 수평 속력 $v_h$ 가 거의 일정하다면, 진행 방향의 오른쪽(북반구)으로 가속도 $fv_h$ 를 받아

$$
\Delta_\text{오른쪽} \approx \tfrac12 fv_hT^2 = \Omega\sin\lambda\,DT \qquad (D = v_hT\ \text{는 사거리})
$$

만큼 비켜 떨어진다. 이 항은 발사 방향과 무관하게 언제나 오른쪽이다. 여기에 연직 속도가 만드는 동서 방향 항($-2\Omega\cos\lambda\,v_z$, ⑤와 같은 항)이 더해진다. 올라가는 동안은 서쪽, 내려오는 동안은 동쪽으로 밀린다.

#### 북쪽으로 쏜 포탄 — 두 항을 함께

발사 속력 $v_0$, 앙각 $\alpha$ 로 북쪽을 향해 쏘면 0차 해는 $v_y = v_0\cos\alpha$, $v_z = v_0\sin\alpha - gt$, $v_x = 0$ 이다. 동쪽 성분의 1차 방정식은

$$
\ddot{x} = 2\Omega\left[v_0\cos\alpha\sin\lambda - (v_0\sin\alpha - gt)\cos\lambda\right]
$$

두 번 적분하면

$$
x(t) = \Omega v_0\cos\alpha\sin\lambda\,t^2 - \Omega\cos\lambda\left(v_0\sin\alpha\,t^2 - \tfrac13 gt^3\right)
$$

비행 시간 $T = 2v_0\sin\alpha/g$ 를 넣고 $gT = 2v_0\sin\alpha$ 를 쓰면

$$
x(T) = \Omega\sin\lambda\,DT - \tfrac13\Omega\cos\lambda\,v_0\sin\alpha\,T^2
$$

첫 항은 수평 운동의 오른쪽(동쪽) 편향, 둘째 항은 연직 운동이 남기는 알짜 서쪽 편향이다. 연직 운동이 대칭인데도 알짜 효과가 서쪽인 것은, 올라갈 때 얻은 서쪽 속도가 내려오는 동안 동쪽 가속으로 서서히 되돌려질 뿐이어서 그동안 이미 서쪽으로 움직였기 때문이다.

<!-- 그림 요청: 지역 좌표계(동 x, 북 y, 위 z)의 3차원 투시도. 원점에서 북쪽(+y)으로 쏜 포물선 궤적(코리올리 없을 때, 회색 점선)과 코리올리를 넣은 궤적(빨간 실선, 동쪽으로 과장되게 휘어 착지). 착지점 근처를 위에서 본 작은 삽입 그림: 원래 착지점 O′과 실제 착지점 P 사이의 동쪽 변위를 두 화살표로 분해 — "수평 운동에 의한 오른쪽 편향 Ω sin λ·D·T"(동쪽, 긴 화살표)와 "연직 운동에 의한 서쪽 편향 −(1/3)Ω cos λ v₀ sin α T²"(서쪽, 짧은 화살표), 합 화살표. 축 이름표와 '편향은 과장'이라는 메모. -->

#### 예제 7 — 북쪽으로 쏜 포탄의 편향

위도 37°N에서 포탄을 속력 $300\ \mathrm{m/s}$, 앙각 45°로 정북을 향해 쏜다(공기 저항 무시). (1) 비행 시간과 사거리를 구하시오. (2) 착지점이 동쪽으로 얼마나 비켜나는지 두 항으로 나누어 구하시오. ($\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$, $g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) $T = 2v_0\sin\alpha/g = 2\times300\times0.7071/9.80 = 43.3\ \mathrm{s}$, $D = v_0\cos\alpha\,T = 212.1\times43.3 = 9.18\times10^3\ \mathrm{m}$.
(2) 수평 항: $\Omega\sin\lambda\,DT = 7.292\times10^{-5}\times0.6018\times9184\times43.29 = 17.4\ \mathrm{m}$(동쪽).
연직 항: $\tfrac13\Omega\cos\lambda\,v_0\sin\alpha\,T^2 = \tfrac13\times7.292\times10^{-5}\times0.7986\times212.1\times43.29^2 = 7.7\ \mathrm{m}$(서쪽).
알짜 편향: $17.4 - 7.7 = 9.7\ \mathrm{m}$ 동쪽.

**점검** 이 운동 방정식을 섭동 없이 수치 적분하면 동쪽 9.73 m로 일치한다. 사거리에 대한 비는 $9.7/9180 \approx 0.1\ \%$ 이다.
**의미** 9 km 거리에서 10 m는 무시할 수 없는 크기이다. 실제 장거리 포격에서는 공기 저항이 비행 시간과 궤적을 크게 바꾸므로 사격 제원표에 코리올리 보정이 수치 계산으로 들어간다. 같은 효과가 장거리 저격과 대륙 간 미사일의 유도에도 고려된다.

#### ✔ 바로 확인

1. (O/X) 북반구에서 동쪽으로 쏜 포탄도 수평 운동에 의한 편향은 진행 방향의 오른쪽(남쪽)이다.
2. 연직으로 위로 던졌다가 같은 높이로 돌아온 물체는 동쪽과 서쪽 가운데 어느 쪽에 떨어지는가?
3. 수평 편향 $\Omega\sin\lambda\,DT$ 에서 사거리를 고정하고 비행 시간을 2배로 늘리면(높은 앙각) 수평 편향은 몇 배인가?

<details>
<summary>정답</summary>

1. O — 수평 성분 $-f\hat{\mathbf{z}}\times\mathbf{v}_h$ 는 방향과 무관하게 오른쪽이다.
2. 서쪽 — 올라가는 동안 얻은 서쪽 속도가 내려오는 동안 서서히 상쇄될 뿐이다. 알짜 $-\tfrac43\Omega\cos\lambda\,v_0^3/g^2$(기본 문제 3).
3. 2배

</details>

### ⑦ 푸코 진자

1851년 푸코(Foucault)는 파리 팡테옹의 둥근 천장에 길이 약 67 m, 추의 질량 약 28 kg인 진자를 매달아, 진동면이 몇 시간에 걸쳐 눈에 띄게 도는 것을 보였다. 별을 보지 않고 실험실 안에서 지구의 자전을 보인 첫 실험이다.

#### 운동 방정식

길이 $L$ 인 진자의 추가 작은 진폭으로 흔들릴 때 추는 거의 수평면 $(x, y)$ 안에서 움직이고, 연직 속도는 수평 속도에 비해 진폭/길이 비만큼 작다. 장력의 수평 성분은 $-(g/L)(x, y)$ 이다. ④의 성분식에서 수평 코리올리 항만 남기면($\Omega_z \equiv \Omega\sin\lambda$)

$$
\begin{aligned}
\ddot{x} &= -\omega_0^2x + 2\Omega_z\dot{y}\\
\ddot{y} &= -\omega_0^2y - 2\Omega_z\dot{x}
\end{aligned}
\qquad \left(\omega_0^2 = \frac{g}{L}\right)
$$

#### 복소 변수로 풀기

디딤돌 4처럼 $\eta = x + iy$ 를 만든다. 둘째 식에 $i$ 를 곱해 첫째 식에 더하면 $2\Omega_z(\dot{y} - i\dot{x}) = -2i\Omega_z(\dot{x} + i\dot{y})$ 이므로

$$
\ddot{\eta} + 2i\Omega_z\dot{\eta} + \omega_0^2\eta = 0
$$

$\eta = e^{st}$ 를 넣은 특성 방정식 $s^2 + 2i\Omega_zs + \omega_0^2 = 0$ 의 근은 $s = -i\Omega_z \pm i\omega'$, $\omega' = \sqrt{\omega_0^2 + \Omega_z^2}$ 이다. 따라서

$$
\eta(t) = e^{-i\Omega_zt}\left(Ae^{i\omega't} + Be^{-i\omega't}\right)
$$

괄호 안은 진동수 $\omega' \approx \omega_0$ 인 보통의 2차원 진자 운동이다($\Omega_z/\omega_0 \sim 10^{-4}$ 이라 $\omega'$ 과 $\omega_0$ 은 사실상 같다). 앞의 인자 $e^{-i\Omega_zt}$ 는 그 운동 전체를 **시계 방향으로 각속도 $\Omega_z$ 로 돌린다.** 정지 상태에서 $x = a$ 로 놓으면 $A + B = a$, $\dot{\eta}(0) = 0$ 에서 $A - B = a\Omega_z/\omega'$ 이 되어, 괄호 안은 폭이 진폭의 $10^{-4}$ 배 정도인 아주 가는 타원, 곧 거의 직선 진동이다. 결론은

$$
\boxed{\begin{aligned}
&\text{진동면의 회전 각속도} = \Omega\sin\lambda\\
&T_\text{푸코} = \frac{2\pi}{\Omega\sin\lambda} = \frac{\text{항성일}}{\sin\lambda}
\end{aligned}}
$$

북반구에서는 위에서 볼 때 시계 방향, 남반구에서는 반시계 방향으로 돈다.

#### 왜 $\sin\lambda$ 인가 — 극과 적도에서 생각하기

북극에 매단 진자는 관성 기준틀에서 진동면을 유지하고(진동면을 돌릴 토크가 없다), 그 아래에서 지구가 반시계 방향으로 하루에 한 바퀴 돈다. 지구 위 관찰자는 진동면이 시계 방향으로 항성일마다 한 바퀴 도는 것을 본다. 적도에서는 진자가 지역 연직 둘레로 도는 지구의 회전 성분이 0이므로 진동면이 돌지 않는다. 그 사이에서는 지역 연직 둘레의 회전 성분 $\Omega\sin\lambda$ 만이 진동면을 돌린다. 수평 성분 $\Omega\cos\lambda$ 는 연직 방향의 힘(장력에 흡수됨)만 만든다.

| 장소 | 위도 | $T_\text{푸코}$ | 1시간당 회전각 |
|---|---|---|---|
| 북극 | 90° | 23.93시간 | 15.04° |
| 파리 | 48.85° | 31.8시간 | 11.3° |
| 서울 | 37.57° | 39.3시간 | 9.17° |
| 부산 | 35.1° | 41.6시간 | 8.65° |
| 적도 | 0° | 무한대 | 0 |

<!-- 그림 요청: 위에서 내려다본 푸코 진자 추의 궤적(장미꼴). 식 η(t) = e^(−iΩz t)·a·cos(ω₀t)에서 설명용으로 Ωz/ω₀ = 0.02로 과장해, 진폭 a = 1(무차원), t를 0부터 진동 12회까지 그린 곡선. 진동면이 시계 방향으로 조금씩 도는 모습이 보이도록 하고, 처음 진동 방향(가로축)과 12회 뒤 진동 방향을 점선 직선으로 표시하며 그 사이 각에 "Ωz·t" 이름표. 축: x(동), y(북), 범위 −1.1~1.1. 캡션 메모: "실제 Ωz/ω₀는 약 10⁻⁴". -->

#### 예제 8 — 서울의 푸코 진자

서울(37.57°N)의 과학관에 길이 $L = 20.0\ \mathrm{m}$ 인 푸코 진자를 설치하고 진폭 3.0 m로 흔든다. (1) 진자의 주기와 진동면의 회전 주기를 구하시오. (2) 한 시간 뒤 추가 진폭의 끝에 이르는 점은 처음 위치에서 호 길이로 얼마나 옮겨 가 있는가? (3) 한 주기(왕복 한 번) 동안의 옮겨감은? ($g = 9.80\ \mathrm{m/s^2}$, 항성일 23.934시간)

**풀이**
(1) $T = 2\pi\sqrt{L/g} = 2\pi\sqrt{20.0/9.80} = 8.98\ \mathrm{s}$. $T_\text{푸코} = 23.934/\sin37.57^\circ = 23.934/0.6098 = 39.3\ \mathrm{h}$.
(2) 1시간당 회전각 $360^\circ/39.25 = 9.17^\circ = 0.160\ \mathrm{rad}$, 호 길이 $3.0\times0.160 = 0.48\ \mathrm{m}$.
(3) 한 주기의 회전각 $\Omega\sin\lambda\,T = 7.292\times10^{-5}\times0.6098\times8.98 = 3.99\times10^{-4}\ \mathrm{rad}$, 호 길이 $3.0\times3.99\times10^{-4} = 1.2\times10^{-3}\ \mathrm{m} = 1.2\ \mathrm{mm}$.

**점검** $\omega_0 = \sqrt{9.80/20.0} = 0.700\ \mathrm{rad/s}$, $\Omega_z/\omega_0 = 4.45\times10^{-5}/0.700 = 6.4\times10^{-5}$ 이므로 근사 $\omega' \approx \omega_0$ 이 매우 정확하다.
**의미** 한 번 흔들 때마다 1 mm 남짓 옮겨 가므로, 과학관에서는 원형으로 세운 작은 말뚝을 추가 차례로 쓰러뜨리게 해 자전을 보여 준다. 실제 진자에서는 공기 저항으로 진폭이 줄고, 매다는 점의 비대칭 때문에 생기는 타원 운동이 진동면을 따로 돌리기 쉬워서(타원 세차), 진폭을 유지하는 장치와 대칭적인 매달기가 중요하다.

<!-- 시뮬레이션 요청: (3D 또는 위에서 본 2D) 푸코 진자. 조작 변수: 위도 λ(−90°~90°), 진자 길이 L(5~70 m), 시간 배속(1~10000배), '자전 각속도 과장' 배율(설명용, 1~1000배), 시작 방법(정지 상태에서 놓기/중심에서 밀기). 보여 줄 것: 지표 기준틀에서 본 추의 궤적(장미꼴 또는 별 모양)과 진동면 방향 화살표, 같은 운동을 관성 기준틀(별에 고정)에서 본 화면 토글, 판독값: 진동 주기, 진동면 회전 각속도 Ω sin λ, 회전 주기(항성일/sin λ), 경과 시간 동안 돈 각도. 남반구에서 회전 방향이 반대가 되고 적도에서 0이 됨이 드러나게. 기존 coriolis-globe(지구 위 물체의 경로)와 겹치지 않도록 진자에 집중한다. -->

#### ✔ 바로 확인

1. (O/X) 남극에서 푸코 진자의 진동면은 위에서 볼 때 반시계 방향으로 하루(항성일)에 한 바퀴 돈다.
2. 위도 30°에서 푸코 진자의 회전 주기는 몇 시간인가? (항성일 23.93시간)
3. 푸코 진자의 회전 주기는 진자의 길이에 의존하는가?

<details>
<summary>정답</summary>

1. O — 남극에서 지구는 위(남극 상공)에서 볼 때 시계 방향으로 돌므로 진동면은 반시계 방향으로 돌아 보인다.
2. 47.9시간 — $23.93/\sin30^\circ$.
3. 의존하지 않는다 — $\Omega\sin\lambda$ 만으로 정해진다(길이는 진동 주기만 정한다).

</details>

### ⑧ 대기·해양의 큰 규모 흐름 — 지균풍과 관성 진동

공기나 바닷물 한 덩어리(단위 질량)에 대해 ④의 운동 방정식을 쓰면, 실제 힘으로 압력 경도력 $-\nabla p/\rho$ 와 마찰이 들어간다. 연직 방향은 정역학 평형이 매우 좋은 근사이고(일반지구과학 「대기의 구조와 에너지·수분」), 전통 근사로 수평 방정식만 남기면

$$
\begin{aligned}
\frac{D\mathbf{v}_h}{Dt} &= -\frac{1}{\rho}\nabla_h p - f\hat{\mathbf{z}}\times\mathbf{v}_h + \mathbf{F}_\text{마찰}\\
f &= 2\Omega\sin\lambda
\end{aligned}
$$

이다($D/Dt$ 는 유체 덩어리를 따라가며 잰 변화율). 일반지구과학 「대기의 운동과 날씨」에서 이 식을 결과로 받아들였다면, 이제 각 항의 출처를 안다. 압력 경도력은 실제 힘, $f$ 항은 회전 기준틀의 코리올리 힘, 그리고 원심력은 이미 유효 중력 $\mathbf{g}$ 안에 들어가 연직 방정식으로 갔다.

#### 언제 코리올리 항이 이기는가 — 로스비 수

흐름의 대표 속력을 $U$, 수평 규모를 $L$ 이라 하면 가속 항은 $U^2/L$, 코리올리 항은 $fU$ 정도이다. 그 비가 **로스비 수**(Rossby number) $Ro = U/fL$ 이다. 회전 기준틀에서 유체 덩어리가 규모 $L$ 을 지나는 시간 $L/U$ 과 회전 시간 $1/f$ 의 비이기도 하다. $Ro \ll 1$ — 지나가는 데 며칠 걸리는 흐름 — 이면 코리올리 항이 지배한다. 중위도 고·저기압($U \sim 10\ \mathrm{m/s}$, $L \sim 1000\ \mathrm{km}$)은 $Ro \approx 0.1$, 욕조 배수구는 $Ro \sim 10^4$ 이다.

#### 지균풍 — 압력 경도력과 코리올리 힘의 균형

$Ro \ll 1$ 이고 마찰이 없으면(지상 약 1 km 위의 자유 대기, 바다의 에크만 층 아래) 왼쪽 가속 항을 버릴 수 있다.

$$
f\hat{\mathbf{z}}\times\mathbf{v}_g = -\frac{1}{\rho}\nabla_h p
$$

양변에 왼쪽에서 $\hat{\mathbf{z}}\times$ 를 곱하고, 수평 벡터에 대해 $\hat{\mathbf{z}}\times(\hat{\mathbf{z}}\times\mathbf{v}) = -\mathbf{v}$ 인 것(디딤돌 1)을 쓰면

$$
\boxed{\mathbf{v}_g = \frac{1}{\rho f}\,\hat{\mathbf{z}}\times\nabla_h p}
$$

를 얻는다. 지균풍은 **등압선과 나란하며** 크기는 $\lvert\nabla p\rvert/\rho f$, 북반구에서 저기압을 왼쪽에 두고 분다($\nabla p$ 를 반시계로 90° 돌린 방향). 바다에서는 해수면 높이 $\eta$ 의 경사가 압력 경도를 만들어 $\nabla_h p/\rho = g\nabla\eta$ 이므로 지형류(geostrophic current) $\mathbf{v}_g = (g/f)\hat{\mathbf{z}}\times\nabla\eta$ 가 된다.

이 균형은 '정지'가 아니라 **흐름이 등압선을 따라가는 정상 상태**이다. 압력 경도력은 공기를 저기압 쪽으로 밀지만, 공기가 움직이기 시작하면 코리올리 힘이 그것을 오른쪽으로 꺾어 결국 등압선과 나란히 흐르게 한다. 회전하지 않는 세계에서는 고기압의 공기가 곧바로 저기압으로 흘러 몇 시간 만에 기압 차를 지워 버리겠지만, 회전하는 지구에서는 기압 계가 며칠씩 유지된다. 일기도의 고기압·저기압이 오래 사는 것이 코리올리 힘 덕분이다.

#### 예제 9 — 해수면 경사로 해류 속력 구하기

위도 35°N의 강한 서안 경계류를 가로질러 100 km 사이에서 해수면 높이가 1.0 m 차이 난다(인공위성 고도계 자료로 얻을 수 있는 크기이다). (1) 지형류 속력을 구하시오. (2) 해수면이 높은 쪽은 흐름의 오른쪽인가 왼쪽인가? (3) 이 흐름의 로스비 수를 구해 지형류 근사가 타당한지 판단하시오. ($\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$, $g = 9.80\ \mathrm{m/s^2}$)

**풀이**
(1) $f = 2\Omega\sin35^\circ = 8.37\times10^{-5}\ \mathrm{s^{-1}}$, $v_g = \dfrac{g}{f}\dfrac{\Delta\eta}{\Delta x} = \dfrac{9.80\times1.0}{8.37\times10^{-5}\times1.0\times10^5} = 1.2\ \mathrm{m/s}$.
(2) $\mathbf{v}_g \propto \hat{\mathbf{z}}\times\nabla\eta$ 는 $\nabla\eta$(높은 쪽)를 반시계로 90° 돌린 방향이다. 흐름 방향에서 보면 높은 쪽은 **오른쪽**이다(북반구).
(3) $Ro = U/fL = 1.2/(8.37\times10^{-5}\times1.0\times10^5) = 0.14$. 1보다 충분히 작아 근사가 대체로 타당하다(정밀하게는 곡률·가속 효과가 10 % 정도 들어간다).

**점검** 차원: $g\Delta\eta/(f\Delta x)$ 는 $(\mathrm{m/s^2})/\mathrm{s^{-1}} = \mathrm{m/s}$. 적도에서 $f \to 0$ 이면 식이 깨진다(지형류 근사가 성립하지 않는다).
**의미** 강한 서안 경계류의 실제 표층 속력은 $1\sim2\ \mathrm{m/s}$ 이다. 해수면 높이 1 m라는, 배 위에서는 전혀 느낄 수 없는 경사가 바다에서 가장 강한 흐름을 지탱한다.

#### 관성 진동 — 코리올리 힘만 받는 흐름

압력 경도와 마찰이 모두 없어지면(예: 폭풍이 지나간 직후의 바다 표층) 남는 것은 코리올리 항뿐이다.

$$
\dot{u} = fv, \qquad \dot{v} = -fu
$$

디딤돌 4에 따라 $w = u + iv = Ve^{-ift}$: 속력 $V$ 는 일정하고 방향만 각속도 $f$ 로 시계 방향(북반구)으로 돈다. 위치 $\zeta = x + iy$ 는 $\dot{\zeta} = w$ 를 적분해

$$
\zeta(t) = \zeta_c + \frac{iV}{f}e^{-ift}
$$

곧 반지름 $V/f$ 인 원 위를 주기

$$
T_\text{관성} = \frac{2\pi}{f} = \frac{2\pi}{2\Omega\sin\lambda} = \frac{\text{항성일}}{2\sin\lambda}
$$

로 시계 방향으로 돈다. 이것이 **관성 진동**(inertial oscillation)이며, 그 원을 관성 원이라 한다. 해양 표층의 부표 궤적에서 위도에 맞는 주기의 고리 모양이 실제로 관측된다.

> [!IMPORTANT]
> **관성 주기는 푸코 주기의 절반이다.** 푸코 진자의 진동면은 $\Omega\sin\lambda$ 로 돌지만, 자유롭게 움직이는 물체의 속도 벡터는 그 두 배인 $2\Omega\sin\lambda$ 로 돈다. 진자는 복원력이 매 순간 추를 붙잡아 '진동면'이라는 축 방향만 따라 도는 것이고, 자유 입자는 코리올리 힘만으로 원운동하는 것이다(②의 자기력 대응에서 사이클로트론 진동수 $2\omega$). 위도 30°에서 관성 주기는 약 24시간, 푸코 주기는 약 48시간이다.

#### 왜 원판 위의 퍽과 다른가

③의 평평한 회전 원판 위 퍽은 나선을 그리며 바깥으로 날아갔는데, 지구 표면의 '자유로운' 물 덩어리는 제자리에서 원을 그린다. 차이는 원심력에 있다. 지구는 유효 퍼텐셜의 등퍼텐셜면 모양으로 부풀어 있어서, 해수면을 따라 움직이는 물 덩어리에는 원심력의 수평 성분이 중력의 수평 성분과 정확히 상쇄되어 남지 않는다(④). 실험실에서도 원판을 평평하게 하지 않고 회전에 맞춘 포물면 $z = \omega^2r^2/2g$ 로 깎으면, 그 위의 마찰 없는 퍽은 회전 기준틀에서 각진동수 $2\omega$ 의 관성 원을 그린다. 대기·해양 교육용 '포물면 회전 탁자'가 이 원리를 쓴다.

<!-- 그림 요청: 북반구 위도 45°의 관성 진동. 위에서 내려다본 수평면(x 동, y 북, 단위 km)에 반지름 1.94 km의 원 궤적을 그리고, t = 0에 동쪽으로 0.20 m/s로 움직이는 점에서 시작해 시계 방향으로 도는 화살표, 1/4 주기마다(약 4.2시간) 속도 벡터(동→남→서→북)를 원 위에 표시. 원의 중심과 반지름 "V/f". 축 범위 −3~3 km. 옆에 작은 대비 그림: 같은 위도의 푸코 진자 진동면이 같은 시간 동안 도는 각(관성 진동의 절반)을 부채꼴로. -->

#### 예제 10 — 위도 45°의 관성 원

폭풍이 지나간 뒤 위도 45°N 해양 표층의 물이 $0.20\ \mathrm{m/s}$ 로 동쪽으로 흐르다가 바람이 갑자기 멎었다. 마찰과 압력 경도를 무시할 때 (1) 관성 주기와 관성 원의 반지름을 구하시오. (2) 4.2시간 뒤 흐름의 방향은? (3) 같은 장소의 푸코 진자 회전 주기와 비교하시오.

**풀이**
(1) $f = 2\times7.292\times10^{-5}\times\sin45^\circ = 1.031\times10^{-4}\ \mathrm{s^{-1}}$. $T = 2\pi/f = 6.09\times10^4\ \mathrm{s} = 16.9\ \mathrm{h}$. 반지름 $V/f = 0.20/1.031\times10^{-4} = 1.9\times10^3\ \mathrm{m}$.
(2) 4.2시간은 약 1/4 주기이므로 속도가 시계 방향으로 90° 돌아 **남쪽**을 향한다.
(3) $T_\text{푸코} = 23.93/\sin45^\circ = 33.8\ \mathrm{h}$, 관성 주기의 정확히 2배이다.

**점검** $Ro = V/(f\cdot V/f) = 1$: 관성 원은 정의상 로스비 수가 1인 운동이다. 극에서 $T = 12$ 시간(항성일의 절반), 적도로 갈수록 길어진다.
**의미** 관성 진동은 해양 혼합층에서 가장 흔한 진동 가운데 하나로, 위도마다 다른 주기 덕분에 조석(약 12.4시간)과 구별된다. 위도 약 74.5°에서는 관성 주기가 반일주조 주기와 거의 같아진다.

#### ✔ 바로 확인

1. (O/X) 지균풍은 등압선을 가로질러 고기압에서 저기압으로 분다.
2. 빈칸: 관성 진동의 주기는 $2\pi/f$ 이며, 이는 같은 위도의 푸코 진자 회전 주기의 (    )이다.
3. 위도 30°에서 관성 주기는 약 몇 시간인가? (항성일 23.93시간)

<details>
<summary>정답</summary>

1. X — 등압선과 나란히 분다(마찰이 있는 지상에서만 저기압 쪽으로 비스듬히 분다).
2. 절반
3. 약 23.9시간 — $23.93/(2\sin30^\circ)$.

</details>

### ⑨ 조석을 만드는 힘 — 자유 낙하하는 지구 기준틀

조석은 회전 기준틀이 아니라 **병진 가속 기준틀**(①)의 문제이다. 지구 중심은 달의 인력을 받아 지구–달의 공통 질량 중심 둘레를 돈다(고전역학 「중심력과 궤도 운동」). 지구 중심에 원점을 두고 축 방향은 별에 고정한 기준틀 $S'$ 는 회전하지 않지만, 달 쪽으로 가속도 $\mathbf{A} = GM\hat{\mathbf{d}}/d^2$ 로 자유 낙하한다($M$ 은 달의 질량, $\mathbf{d}$ 는 지구 중심에서 달까지의 벡터). 이 기준틀에서 지구 위 위치 $\mathbf{r}$ 에 있는 물질이 받는 달의 영향은

$$
\mathbf{a}_\text{조석}(\mathbf{r}) = \mathbf{g}_\text{달}(\mathbf{r}) - \mathbf{g}_\text{달}(\mathbf{0})
$$

실제 인력에서 관성력 $-\mathbf{A} = -\mathbf{g}_\text{달}(\mathbf{0})$ 을 더한 것이다. 지구 중심에서는 정확히 0이고, 떨어진 곳에서는 인력의 **차이**만 남는다. 이것이 ①에서 예고한 '자유 낙하 기준틀에서도 지울 수 없는 힘'이다.

#### 조석 퍼텐셜의 유도

달의 퍼텐셜(단위 질량당) $\Phi_\text{달}(\mathbf{r}) = -GM/\lvert\mathbf{d} - \mathbf{r}\rvert$ 를 $r/d$ 로 전개하자. $\mathbf{r}$ 과 $\mathbf{d}$ 사이 각을 $\theta$ 라 하면, 수학 도구 8 '르장드르 다항식과 구면 조화 함수'에서 본 전개에 의해

$$
\frac{1}{\lvert\mathbf{d} - \mathbf{r}\rvert} = \frac{1}{d}\sum_{n=0}^{\infty}\left(\frac{r}{d}\right)^nP_n(\cos\theta)
$$

이다. 관성력 $-\mathbf{A}$ 의 퍼텐셜은 $+\mathbf{A}\cdot\mathbf{r} = (GM/d^2)\,r\cos\theta$ 이다. 이 둘을 더하면

$$
\begin{aligned}
\Phi_\text{조석} &= -\frac{GM}{d} - \frac{GM}{d^2}r\cos\theta - \frac{GMr^2}{d^3}P_2(\cos\theta)\\
&\quad - \cdots + \frac{GM}{d^2}r\cos\theta\\
&= -\frac{GMr^2}{d^3}P_2(\cos\theta) + O\!\left(\frac{r^3}{d^4}\right) + \text{상수}
\end{aligned}
$$

$n = 1$ 항(균일한 인력)은 관성력과 **정확히 상쇄**된다. 남는 첫 항이 **조석 퍼텐셜**이며 $P_2(\cos\theta) = \tfrac12(3\cos^2\theta - 1)$ 이다. 기울기를 취하면 조석 가속도의 성분은

$$
a_r = \frac{GMr}{d^3}\left(3\cos^2\theta - 1\right), \qquad a_\theta = -\frac{3GMr}{d^3}\sin\theta\cos\theta
$$

$\theta = 0$(달 쪽)과 $\theta = 180^\circ$(반대쪽)에서는 바깥으로 $2GMr/d^3$, $\theta = 90^\circ$ 에서는 안쪽으로 $GMr/d^3$ 이다. 일반지구과학 「해양」에서 지구 중심과 표면의 인력 차로 구한 $2GMR/d^3$ 이 $\theta = 0$ 의 값이다. 반대쪽이 부풀어 오르는 것은 그곳의 달 인력이 지구 중심보다 **약해서** 중심만큼 달 쪽으로 '떨어지지' 않기 때문이다.

<!-- 그림 요청: 지구(원, 반지름 R)와 오른쪽 멀리 달 방향 화살표. 지구 표면 위 30° 간격 12개 점에서 조석 가속도 벡터 a = (GMR/d³)[(3cos²θ − 1) r̂ − 3 sin θ cos θ θ̂]를 화살표로 그린다(θ는 달 방향에서 잰 각). 달 쪽과 반대쪽은 바깥 방향으로 길이 2, θ = 90°, 270°는 안쪽으로 길이 1, 45° 부근은 표면에 거의 나란한(달 쪽 또는 반대쪽 극을 향하는) 화살표. 그 위에 평형 조석의 등퍼텐셜면(과장한 타원, 달 방향으로 길게)을 점선으로. 이름표: "달 쪽", "반대쪽", "2GMR/d³", "GMR/d³". -->

#### 평형 조석의 높이

바다가 조석 퍼텐셜에 곧바로 따른다고 보는 **평형 조석**에서는, 해수면이 지구 중력과 조석을 합친 퍼텐셜의 등퍼텐셜면이 된다. 해수면 높이의 변화 $h$ 에 대해 $gh + \Phi_\text{조석}(R, \theta) = $ 일정이므로, $g = GM_\oplus/R^2$ 을 써서

$$
h(\theta) = \frac{GMR^2}{gd^3}P_2(\cos\theta) = \frac{M}{M_\oplus}\left(\frac{R}{d}\right)^3R\,P_2(\cos\theta) + \text{상수}
$$

$P_2$ 는 $-\tfrac12$ 에서 $1$ 사이를 오가므로 최고–최저 차(조차)는 $\tfrac32(M/M_\oplus)(R/d)^3R$ 이다. 지구가 자전하며 두 부풂 아래를 지나가므로 한 지점에서는 하루(태음일 약 24시간 50분)에 만조가 두 번 온다. **조석의 원인은 자전이 아니다.** 자전은 지점을 부풂 아래로 지나가게 하는 역할만 한다. 실제 바다의 조석은 대륙에 막히고 바닷물의 관성 때문에 공명이 일어나 평형 조석과 매우 다르다(만이나 해협에서 수 m~십여 m).

#### 예제 11 — 달과 태양의 평형 조석

달($M = 7.35\times10^{22}\ \mathrm{kg}$, $d = 3.844\times10^8\ \mathrm{m}$)과 태양($M = 1.989\times10^{30}\ \mathrm{kg}$, $d = 1.496\times10^{11}\ \mathrm{m}$)에 대해 (1) 달 쪽 지표의 조석 가속도 $2GMR/d^3$ 를 구해 $g$ 와 비교하고, (2) 평형 조석의 조차를 구하시오. (3) 사리 때와 조금 때의 평형 조차는? ($G = 6.674\times10^{-11}\ \mathrm{N\cdot m^2/kg^2}$, $M_\oplus = 5.972\times10^{24}\ \mathrm{kg}$, $R = 6.371\times10^6\ \mathrm{m}$)

**풀이**
(1) 달: $2\times6.674\times10^{-11}\times7.35\times10^{22}\times6.371\times10^6/(3.844\times10^8)^3 = 1.10\times10^{-6}\ \mathrm{m/s^2}$, $g$ 의 $1.1\times10^{-7}$ 배. 태양: $5.05\times10^{-7}\ \mathrm{m/s^2}$. 비는 $2.18$ 로 달이 크다.
(2) 달: $\tfrac32\times\dfrac{7.35\times10^{22}}{5.972\times10^{24}}\times\left(\dfrac{6.371\times10^6}{3.844\times10^8}\right)^3\times6.371\times10^6 = 0.54\ \mathrm{m}$. 태양: $0.25\ \mathrm{m}$.
(3) 사리(삭·망, 같은 방향): $0.54 + 0.25 = 0.78\ \mathrm{m}$. 조금(상현·하현, 직각): 한 부풂의 꼭대기가 다른 부풂의 골에 겹치므로 $0.54 - 0.25 = 0.29\ \mathrm{m}$.

**점검** 태양의 인력은 지구 중심에서 달의 약 180배($5.9\times10^{-3}$ 대 $3.3\times10^{-5}\ \mathrm{m/s^2}$)인데 조석은 달의 절반 이하이다. 조석은 $M/d^3$ 에 비례하기 때문이다.
**의미** 지구 반지름의 $10^{-7}$ 배라는 아주 작은 변형이지만, 수평 성분이 바다 전체에 작용하며 대양 규모의 흐름을 만든다. 같은 조석 퍼텐셜이 고체 지구도 수십 cm 변형시키고(지구 조석), 달의 자전을 공전에 묶었다(조석 고정).

#### ✔ 바로 확인

1. (O/X) 달 반대쪽의 조석 부풂은 지구 자전의 원심력 때문에 생긴다.
2. 빈칸: 조석 퍼텐셜은 $r^2$ 와 르장드르 다항식 (    )에 비례한다.
3. 달까지의 거리가 10 % 줄면 조석 가속도는 약 몇 배가 되는가?

<details>
<summary>정답</summary>

1. X — 자유 낙하하는 지구 기준틀에서 달 인력이 지구 중심보다 약한 것(관성력이 이기는 것)이 원인이다. 자전과 무관하게 생긴다.
2. $P_2(\cos\theta)$
3. 약 1.37배 — $(1/0.9)^3$.

</details>

### ⑩ 제한 삼체 문제와 라그랑주 점 (맛보기)

질량 $M_1$, $M_2$ 인 두 천체가 거리 $d$ 를 두고 공통 질량 중심 둘레를 원 궤도로 돈다(각속도 $\Omega^2 = G(M_1 + M_2)/d^3$, 고전역학 「중심력과 궤도 운동」). 여기에 두 천체에 영향을 주지 못할 만큼 가벼운 셋째 물체(위성, 소행성)를 넣은 것을 **제한 삼체 문제**(restricted three-body problem)라 한다. 관성 기준틀에서는 두 천체가 계속 움직여 퍼텐셜이 시간에 따라 변하지만, **두 천체와 함께 도는 기준틀**에서는 두 천체가 정지해 있고 문제가 시간에 무관해진다. 셋째 물체의 운동 방정식(단위 질량당)은

$$
\begin{aligned}
\mathbf{a}' &= -\nabla\Phi_\text{유효} - 2\boldsymbol{\Omega}\times\mathbf{v}'\\
\Phi_\text{유효} &= -\frac{GM_1}{r_1} - \frac{GM_2}{r_2} - \frac12\Omega^2\left(x^2 + y^2\right)
\end{aligned}
$$

이다($r_1$, $r_2$ 는 두 천체까지의 거리, 원점은 질량 중심). ③의 야코비 적분 $C_J = \tfrac12v'^2 + \Phi_\text{유효}$ 가 보존되어, 셋째 물체는 $\Phi_\text{유효} \le C_J$ 인 영역에 갇힌다.

#### 다섯 개의 평형점

$\nabla\Phi_\text{유효} = 0$ 인 점에서는 회전 기준틀에서 정지할 수 있다($\mathbf{v}' = 0$ 이면 코리올리 힘도 0). 그런 점이 다섯 개 있으며 **라그랑주 점**(Lagrange points) $L_1$–$L_5$ 라 한다. 세 점($L_1$, $L_2$, $L_3$)은 두 천체를 잇는 직선 위에, 두 점($L_4$, $L_5$)은 두 천체와 정삼각형을 이루는 꼭짓점에 있다.

$M_2 \ll M_1$ 일 때 $M_2$ 가까이의 $L_1$(안쪽), $L_2$(바깥쪽)의 위치는 ⑨의 조석 생각으로 어림할 수 있다. $M_2$ 에서 $M_1$ 반대쪽으로 작은 거리 $s$ 떨어진 점을 함께 도는 기준틀에서 보면, $M_1$ 의 조석 가속도 $2GM_1s/d^3$(⑨)과 원심력의 차이 $\Omega^2s \approx GM_1s/d^3$ 이 합쳐 바깥으로 $3GM_1s/d^3$ 이 작용한다. 이것이 $M_2$ 의 인력 $GM_2/s^2$ 과 같아지는 곳이

$$
\frac{3GM_1s}{d^3} = \frac{GM_2}{s^2}\quad\Longrightarrow\quad s \approx d\left(\frac{M_2}{3M_1}\right)^{1/3}
$$

이다. 이 거리를 **힐 반지름**(Hill radius)이라 하며, 대략 $M_2$ 의 중력이 $M_1$ 의 조석을 이기고 위성을 붙잡아 둘 수 있는 범위이다.

#### 안정성 — 코리올리 힘이 꼭대기를 붙잡는다

$L_1$, $L_2$, $L_3$ 는 유효 퍼텐셜의 안장점이어서 불안정하다. 그곳의 우주선은 몇 주~몇 달마다 작은 궤도 수정을 해야 한다. 놀라운 것은 $L_4$, $L_5$ 이다. 그곳은 유효 퍼텐셜의 **꼭대기(극대점)** 인데도, $M_1/M_2 > 24.96$ 이면 선형 안정하다. 꼭대기에서 굴러 내려가려는 물체를 코리올리 힘이 옆으로 꺾어 그 둘레를 돌게 만들기 때문이다(STEP 5). 태양–목성의 $L_4$, $L_5$ 둘레에는 실제로 수천 개의 **트로이 소행성군**이 모여 있다.

<!-- 그림 요청: 회전 기준틀의 유효 퍼텐셜 Φ = −(1−μ)/r₁ − μ/r₂ − (x² + y²)/2 (단위: G(M₁+M₂) = d = Ω = 1)의 등고선도, 설명용으로 μ = M₂/(M₁+M₂) = 0.1. M₁은 (−μ, 0), M₂는 (1−μ, 0)에 점으로 표시. 축 x, y 범위 −1.6~1.6. 등고선 약 15개, 다섯 라그랑주 점 L₁(두 천체 사이, x ≈ 0.61), L₂(M₂ 바깥, x ≈ 1.26), L₃(M₁ 반대쪽, x ≈ −1.04), L₄(정삼각형 꼭짓점 (0.4, 0.866)), L₅((0.4, −0.866))를 표시하고 이름표. L₁ 높이의 등고선(8자 모양)은 굵게. 범례: "L₁·L₂·L₃: 안장점, L₄·L₅: 극대점(M₁/M₂ > 약 25이면 코리올리 힘으로 안정. 그림의 μ = 0.1은 설명용이며 이 값에서는 불안정)". -->

#### 예제 12 — 태양–지구와 지구–달의 $L_1$

(1) 태양–지구계의 $L_1$, $L_2$ 가 지구에서 떨어진 거리를 힐 반지름으로 어림하시오. (2) 지구–달계의 $L_1$ 이 달에서 떨어진 거리는? ($M_\odot = 1.989\times10^{30}\ \mathrm{kg}$, $M_\oplus = 5.972\times10^{24}\ \mathrm{kg}$, $M_\text{달} = 7.35\times10^{22}\ \mathrm{kg}$, 태양–지구 거리 $1.496\times10^{11}\ \mathrm{m}$, 지구–달 거리 $3.844\times10^8\ \mathrm{m}$)

**풀이**
(1) $s \approx 1.496\times10^{11}\times\left(\dfrac{5.972\times10^{24}}{3\times1.989\times10^{30}}\right)^{1/3} = 1.496\times10^{11}\times(1.001\times10^{-6})^{1/3} = 1.50\times10^9\ \mathrm{m}$, 약 150만 km(달까지 거리의 약 4배).
(2) $s \approx 3.844\times10^8\times\left(\dfrac{7.35\times10^{22}}{3\times5.972\times10^{24}}\right)^{1/3} = 3.844\times10^8\times0.160 = 6.1\times10^7\ \mathrm{m}$, 약 6만 km.

**점검** 평형 조건을 근사 없이 수치로 풀면 태양–지구의 $L_1$ 은 지구에서 $1.491\times10^9\ \mathrm{m}$, $L_2$ 는 $1.501\times10^9\ \mathrm{m}$ 로 1 % 안에서 맞는다. 지구–달의 $L_1$ 은 $5.8\times10^7\ \mathrm{m}$ 로 약 6 % 차이가 난다. 질량비가 덜 극단적이어서($M_2/M_1 \approx 0.012$) $s/d \approx 0.16$ 이 아주 작지 않기 때문이다.
**의미** 태양–지구 $L_1$ 에는 태양을 늘 정면으로 보는 태양 관측 위성(SOHO 등)이, $L_2$ 에는 태양·지구·달을 늘 등 뒤에 두어 차갑게 유지해야 하는 적외선 우주 망원경(제임스 웹 우주 망원경)이 있다. 실제로는 그 점 둘레의 큰 궤도(헤일로 궤도)를 돈다.

#### ✔ 바로 확인

1. (O/X) 라그랑주 점은 관성 기준틀에서 셋째 물체가 정지해 있는 점이다.
2. 빈칸: $M_2 \ll M_1$ 일 때 $L_1$·$L_2$ 와 $M_2$ 사이 거리는 $d(M_2/3M_1)^{(\quad)}$ 이다.
3. $L_4$, $L_5$ 가 퍼텐셜의 극대점인데도 안정할 수 있게 해 주는 힘은?

<details>
<summary>정답</summary>

1. X — 두 천체와 **함께 도는** 기준틀에서 정지한 점이다. 관성 기준틀에서는 두 천체와 같은 주기로 원운동한다.
2. $1/3$
3. 코리올리 힘

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 줄을 끊으면 원심력 때문에 공이 바깥으로 날아간다 | 관성 기준틀의 자유 물체 도형에 관성력을 그려 넣었다 | 관성 기준틀에서 공은 접선 방향으로 직진한다. 원심력은 회전 기준틀에서만 쓰는 항이다 |
| 코리올리 힘은 수평으로 움직이는 물체에만 작용한다 | 일반지구과학의 수평 성분 $fv$ 만 기억했다 | $-2m\boldsymbol{\Omega}\times\mathbf{v}'$ 는 연직 운동에도 작용한다. 낙하체의 동쪽 편향, 외트뵈시 효과가 그 예이다 |
| 적도에서는 코리올리 힘이 0이다 | $f = 2\Omega\sin\lambda = 0$ 을 힘 전체가 0이라고 읽었다 | 적도에서 사라지는 것은 수평 운동을 수평으로 휘게 하는 성분뿐이다. 동서 운동은 연직 힘을, 연직 운동은 동서 힘을 받는다 |
| 북반구 욕조의 배수 소용돌이는 지구 자전 때문에 반시계 방향이다 | 규모를 따지지 않았다 | $Ro \sim 10^4$ 로 코리올리 효과는 남은 물의 회전보다 훨씬 작다. 아주 조심스럽게 준비한 실험에서만 자전의 효과가 보인다 |
| 달 반대쪽 조석 부풂은 지구 자전의 원심력 때문이다 | 조석과 자전을 같은 회전으로 혼동했다 | 자유 낙하하는 지구 기준틀에서 달 인력이 중심보다 약한 결과이다. 자전하지 않는 지구에도 두 부풂이 생긴다 |
| 푸코 진자의 진동면은 어디서나 하루에 한 바퀴 돈다 | 극의 결과를 일반화했다 | 회전 주기는 항성일/$\sin\lambda$ 이다. 서울에서 약 39시간, 적도에서는 돌지 않는다 |
| 관성력은 '가짜'이므로 실제 효과가 없다 | 관성력이 기준틀에 따라 다르다는 것을 '효과가 없다'로 오해했다 | 회전 기준틀에서 관찰하고 측정하는 한 관성력은 측정 가능한 결과(연직선 편향, 해류의 방향)를 정확히 준다. 다만 반작용과 근원 물체가 없다 |
| $L_4$, $L_5$ 는 퍼텐셜의 꼭대기이므로 반드시 불안정하다 | 퍼텐셜만 보고 속도 의존 힘을 빠뜨렸다 | 코리올리 힘이 굴러 내려가는 운동을 옆으로 꺾어 묶어 둔다. 질량비가 약 25보다 크면 안정하다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 관성력이 지구 유체역학, 기하학적 위상, 일반 상대성 이론으로 어떻게 확장되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 지구 유체역학 | 준지균 방정식, 퍼텐셜 소용돌이도 보존, β 평면과 로스비파, 테일러–프라우드먼 정리, 에크만 경계층 이론 |
| 천체역학 | 제한 삼체 문제의 야코비 상수와 힐 영역, 헤일로 궤도 설계, 공명과 카오스(키르크우드 간극) |
| 일반 상대성 이론 | 등가 원리, 국소 관성 기준틀, 조석 텐서와 측지선 편차, 회전하는 질량의 기준틀 끌림 |
| 양자역학·원자 물리 | 회전 기준틀의 해밀토니안 $H - \boldsymbol{\omega}\cdot\mathbf{L}$, 라머 정리, 회전하는 보스–아인슈타인 응축의 양자 소용돌이 |
| 기하학적 위상 | 평행 이동과 홀로노미, 베리 위상, 푸코 진자와 스핀의 대응 |
| 정밀 측정 | 사냑 간섭계와 링 레이저 자이로, 원자 간섭계 자이로스코프 |

### 맛보기 ① β 평면과 로스비파 — $f$ 가 위도에 따라 변하면

⑧에서는 $f$ 를 일정하다고 보았다. 실제로는 북쪽으로 갈수록 커지며, 기준 위도 근처에서 $f \approx f_0 + \beta y$, $\beta = 2\Omega\cos\lambda_0/R$ 로 근사한다(**β 평면**). 이 작은 변화 때문에 대기와 바다에는 서쪽으로만 위상이 진행하는 거대한 파동, **로스비파**(Rossby wave)가 생긴다. 소용돌이도 $\zeta$ 와 $f$ 의 합인 '절대 소용돌이도'가 보존되는데, 유체 덩어리가 북쪽으로 가면 $f$ 가 커지므로 $\zeta$ 가 줄어 되돌아오는 복원력이 생기기 때문이다. 분산 관계는

$$
\omega = -\frac{\beta k_x}{k^2 + 1/L_\text{변형}^2}
$$

로, 위상 속도는 늘 서쪽이다. 중위도 편서풍대의 사행(제트류의 굽이)과, 대양의 서쪽 경계에 해류가 몰리는 서안 강화가 모두 이 β 효과의 결과이다.

### 맛보기 ② 푸코 진자의 기하학적 위상

푸코 진자의 진동면이 하루 동안 도는 각은 $2\pi\sin\lambda$ 이다. 이것을 다르게 볼 수 있다. 관성 기준틀에서 진자의 매다는 점은 하루에 위도선을 따라 한 바퀴 돌고, 진동면은 국소 수평면 안에서 '돌리지 않고' 옮겨진다(**평행 이동**). 구면 위에서 닫힌 곡선을 따라 벡터를 평행 이동하면, 돌아왔을 때 벡터는 곡선이 둘러싼 입체각 $\Omega_\text{입체}$ 만큼 돌아 있다. 위도 $\lambda$ 의 위도선이 북극 쪽으로 둘러싼 입체각은 $2\pi(1 - \sin\lambda)$ 이다. 관성 기준틀에 대해 진동면이 이만큼 '뒤처지고', 지구가 $2\pi$ 돌았으므로, 지구에 대해서는 $2\pi - 2\pi(1 - \sin\lambda) = 2\pi\sin\lambda$ 돈다. 결과가 진자의 동역학(길이, 질량)과 무관하고 **경로의 기하**에만 의존한다는 점에서, 이것은 양자역학에서 스핀이나 파동 함수가 매개변수 공간을 한 바퀴 돌 때 얻는 **베리 위상**(Berry phase)과 같은 구조이다.

### 맛보기 ③ 사냑 효과와 등가 원리

회전하는 고리를 따라 빛을 양방향으로 보내면, 회전 방향으로 도는 빛이 약간 늦게 돌아온다. 둘러싼 넓이 $A$, 각속도 $\Omega$ 일 때 도착 시간 차는 $\Delta t = 4A\Omega/c^2$ 이다(**사냑 효과**, Sagnac effect). 넓이 $1\ \mathrm{m^2}$ 인 고리에서 지구 자전이 주는 $\Delta t$ 는 약 $3\times10^{-21}\ \mathrm{s}$ 에 불과하지만, 고리 안에서 레이저를 공진시키면 두 방향 빛의 진동수 차이로 읽을 수 있어 항공기·잠수함의 관성 항법에 쓰이는 **링 레이저 자이로**가 된다. 회전은 이렇게 '바깥을 보지 않고도' 절대적으로 잴 수 있다. 반면 ①의 등가 원리에 따르면 균일한 가속은 국소적으로 중력과 구별할 수 없다. 남는 것은 조석력(⑨)뿐이며, 일반 상대성 이론에서 이것은 시공간 곡률의 직접적인 표현(측지선 편차)이 된다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 회전 기준틀 | 일정한 $\boldsymbol{\omega}$, 세 관성력, 섭동 풀이 | 회전 기준틀의 해밀턴 역학, 일반 좌표 변환과 접속 |
| 지구 위의 운동 | 낙하체·포사체·푸코 진자의 1차 섭동 | 2차 효과, 지구 모양·중력 이상의 보정, 정밀 관성 항법 |
| 대기·해양 | 지균풍, 관성 진동, $f$ 일정 | β 평면, 로스비파, 준지균 이론, 수치 예보 모형 |
| 조석 | 조석 퍼텐셜의 $P_2$ 항, 평형 조석 | 동역학적 조석 이론(라플라스 조석 방정식), 조석 마찰과 달의 후퇴 |
| 삼체 문제 | 라그랑주 점의 위치, 힐 반지름 | 선형 안정성 분석, 헤일로 궤도, 카오스와 수치 천체역학 |
| 관성력의 의미 | 기준틀 바꾸기의 결과 | 등가 원리, 국소 관성 기준틀, 기준틀 끌림 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 진동형 자이로 센서 — 스마트폰 속의 코리올리 힘

- **원리** 미세 가공한 실리콘 구조물을 한 방향($x$)으로 빠르게 진동시킨다. 기기가 $z$ 축 둘레로 각속도 $\Omega$ 로 돌면 진동하는 질량에 코리올리 힘 $-2m\boldsymbol{\Omega}\times\mathbf{v}$ 가 $y$ 방향으로 작용해, 진동 속도에 비례하는 $y$ 방향의 작은 진동이 생긴다. 이 변위를 정전 용량 변화로 읽으면 각속도를 얻는다(②의 결과를 그대로 쓴다).
- **어디에 쓰이나** 스마트폰의 화면 회전과 손떨림 보정, 자동차의 전자식 주행 안정 장치, 드론과 로봇의 자세 제어, 가상 현실 헤드셋의 머리 추적.

### 사례 2. 코리올리 질량 유량계

- **원리** 유체가 흐르는 관을 진동시키면, 관 안에서 움직이는 유체가 받는 코리올리 힘이 관의 입구 쪽과 출구 쪽을 반대 방향으로 비튼다. 비틀림(두 지점 진동의 위상차)은 **질량 유량**에 비례한다(코리올리 힘 $\propto m\mathbf{v}$).
- **어디에 쓰이나** 밀도나 온도가 변해도 질량 유량을 직접 재므로 석유·가스의 거래 계량, 화학·식품 공정, 의약품 생산의 정밀 배합에 쓰인다.

### 사례 3. 라그랑주 점의 우주 망원경과 인공 중력

- **원리** 태양–지구 $L_2$ 는 회전 기준틀의 유효 퍼텐셜의 평형점이어서 지구와 같은 주기로 태양을 돌 수 있다. 다만 안장점이라 불안정하므로 작은 연료로 가끔 궤도를 고쳐야 한다(⑩). 회전 우주 정거장은 원심력(회전 기준틀) 또는 바닥의 수직 항력(관성 기준틀)으로 중력을 흉내 낸다.
- **어디에 쓰이나** 적외선 우주 망원경은 $L_2$ 에서 태양·지구·달을 한쪽에 두고 차양 하나로 가린다. 인공 중력 설계에서는 머리와 발의 원심 가속도 차와, 고개를 돌릴 때의 코리올리 효과가 멀미를 일으키지 않도록 반지름을 크게(각속도를 작게) 잡는 것이 핵심 과제이다.

### 사례 4. 수치 날씨 예보와 해양 관측

- **원리** 날씨와 해류의 예측 모형은 회전 기준틀의 유체 운동 방정식(⑧)을 격자 위에서 푼다. 지균 균형과 관성 진동, 로스비파가 모형이 올바르게 재현해야 할 기본 운동이다.
- **어디에 쓰이나** 기상청의 수치 예보, 태풍 진로 예측, 해양 위성 고도계로 해수면 높이를 재서 지형류(예제 9)를 계산하는 해류 감시, 기름 유출이나 해양 쓰레기의 표류 예측.

### 관련 전공과 진로

| 분야 | 하는 일 | 이 단원과의 연결 |
|---|---|---|
| 대기과학·기상학 | 수치 예보 모형 개발, 기후 모형 | 지균풍, 로스비 수, 회전 기준틀의 유체 방정식 |
| 해양물리학 | 해류·조석 관측과 모델링 | 지형류, 관성 진동, 조석 퍼텐셜 |
| 항공우주공학 | 궤도 설계, 관성 항법 | 라그랑주 점, 코리올리 보정, 자이로스코프 |
| 측지학·지구물리학 | 중력 측정, 지오이드 결정 | 유효 중력, 연직선 편향, 외트뵈시 보정 |
| MEMS·센서 공학 | 자이로·가속도 센서 설계 | 진동 구조물의 코리올리 결합 |
| 천체물리학 | 쌍성·행성계 동역학 | 제한 삼체 문제, 힐 반지름, 조석 상호작용 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 회전 기준틀의 운동 방정식을 수치로 풀기 — 낙하체와 푸코 진자

**목표** 지역 좌표계의 운동 방정식 $\mathbf{a}' = \mathbf{g} - 2\boldsymbol{\Omega}\times\mathbf{v}'$ 를 수치 적분해 ⑤의 섭동 결과와 ⑦의 회전 각속도를 확인한다.

**준비물** python(numpy, matplotlib) 또는 스프레드시트

**과정**
1. 상태 벡터 $(x, y, z, v_x, v_y, v_z)$ 에 대해 도함수를 돌려주는 함수를 만든다. 코리올리 가속도는 `-2*np.cross(W, v)`, `W = Om*np.array([0, cos(lam), sin(lam)])` 로 쓴다.
2. 4차 룽게–쿠타법(고전역학 「뉴턴 역학과 운동 방정식의 풀이」의 수치 풀이를 확장)으로 $h = 100\ \mathrm{m}$, $\lambda = 37.5^\circ$ 에서 정지 상태로 놓은 물체를 $z = 0$ 이 될 때까지 적분한다. 시간 간격 $\Delta t = 10^{-3}\ \mathrm{s}$.
3. 착지점의 $x$ 를 $\tfrac13\Omega\cos\lambda\sqrt{8h^3/g}$ 와 비교한다. $h$ 를 25, 50, 100, 200, 400 m로 바꾸어 $\log\Delta x$–$\log h$ 그래프의 기울기를 구한다.
4. 푸코 진자: 수평 방정식 $\ddot{x} = -\omega_0^2x + 2\Omega_z\dot{y}$, $\ddot{y} = -\omega_0^2y - 2\Omega_z\dot{x}$ 를 적분한다. 실제 값으로는 회전이 너무 느리므로 $\Omega_z/\omega_0 = 0.01$ 로 과장하고, 진동 50회 동안 각 진동의 최대 변위 지점의 방위각을 기록한다.
5. 방위각–시간 그래프의 기울기를 $-\Omega_z$ 와 비교한다.

```python
import numpy as np
Om, g, lam = 7.292e-5, 9.80, np.radians(37.5)
W = Om*np.array([0, np.cos(lam), np.sin(lam)])
def f(s):
    v = s[3:]
    return np.r_[v, np.array([0, 0, -g]) - 2*np.cross(W, v)]
def rk4(s, dt):
    k1 = f(s); k2 = f(s + dt/2*k1); k3 = f(s + dt/2*k2); k4 = f(s + dt*k3)
    return s + dt/6*(k1 + 2*k2 + 2*k3 + k4)
s, dt = np.array([0, 0, 100.0, 0, 0, 0]), 1e-3
while s[2] > 0:
    s = rk4(s, dt)
print("동쪽 편향(m):", s[0])
```

**결과 기록 표**

| $h$ (m) | 수치 $\Delta x$ (mm) | 섭동식 (mm) | 상대 차이 |
|---|---|---|---|
| 25 | | | |
| 100 | | | |
| 400 | | | |

**생각해 보기**
1. $\log\Delta x$–$\log h$ 의 기울기가 1.5에 가까운 까닭을 식으로 설명하시오.
2. 마지막 단계의 시간 간격 때문에 $z$ 가 0을 약간 지나쳐 멈춘다. 착지 시각을 선형 보간으로 보정하면 결과가 얼마나 바뀌는가?
3. 푸코 진자에서 $\Omega_z/\omega_0$ 를 0.1까지 키우면 궤적이 어떻게 달라지는가? 근사 $\omega' \approx \omega_0$ 의 한계를 논의하시오.

### 활동 B. (실험) 회전 원판 위에서 관성력 보기

**목표** 회전 원판 위에서 굴린 구슬의 궤적을 원판에 고정한 카메라와 바깥에 고정한 카메라로 동시에 찍어, 한쪽에서는 거의 직선, 다른 쪽에서는 휘어진 곡선임을 확인하고 편향을 예제 3의 식과 비교한다.

**준비물** 속도 조절이 되는 턴테이블(또는 회전 의자 위에 고정한 지름 약 60 cm의 매끈한 판), 쇠구슬이나 탁구공, 경사로(짧은 홈통), 스마트폰 2대(하나는 판 중심 위에 판과 함께 돌도록 고정, 하나는 천장이나 삼각대에 고정), 영상 분석 프로그램, 판 위에 그은 기준선

**과정**
1. 판을 일정한 각속도로 돌리고(예: 20~40 rpm), 바깥 카메라 영상에서 표시점이 한 바퀴 도는 시간으로 $\omega$ 를 잰다.
2. 판 중심 근처에 고정한 경사로로 구슬을 일정한 속력(판에 대해)으로 기준선을 따라 굴린다. 경사로 출구에서의 속력은 영상의 처음 몇 프레임에서 잰다.
3. 두 영상에서 구슬 위치를 프레임마다 기록한다. 바깥 영상의 궤적을 직선 맞춤하고, 판 영상에서 가장자리에 닿을 때 기준선에서 벗어난 각을 잰다.
4. 측정한 각을 $\omega t$($t$ 는 가장자리까지 가는 시간)와 비교한다. $\omega$ 를 세 가지로 바꾸어 반복한다.

**결과 기록 표**

| $\omega$ (rad/s) | 구슬 속력 (m/s) | 가장자리 도달 시간 $t$ (s) | 측정 편향각 | $\omega t$ |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

**생각해 보기**
1. 구슬이 판 위를 구르면 마찰이 판의 속도를 조금씩 구슬에 전달한다. 이 효과는 측정 편향각을 $\omega t$ 보다 크게 만드는가, 작게 만드는가?
2. 바깥 영상의 궤적이 완전한 직선에서 벗어난 정도로 1번의 효과를 어림해 보시오.
3. 판 기준틀 영상에서 구슬의 속력은 시간에 따라 어떻게 변하는가? 야코비 적분으로 설명하시오.

> [!WARNING]
> **안전 수칙** — 회전하는 판에 손이나 머리카락, 옷자락, 끈이 끼이지 않도록 긴 머리는 묶고 소매를 걷는다. 회전 속도는 40 rpm 이하로 하고, 스마트폰과 경사로는 테이프와 클램프로 단단히 고정해 회전 중 튕겨 나가지 않게 한다. 쇠구슬은 판 밖으로 날아갈 수 있으므로 판 둘레에 낮은 울타리를 두고 보호 안경을 쓴다. 회전 의자를 쓸 때는 사람이 앉지 않는다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음 상황에서 지정한 기준틀의 관찰자가 운동 방정식에 넣어야 하는 관성력(병진 관성력, 원심력, 코리올리 힘, 오일러 힘)을 모두 쓰시오.
(1) 일정한 속력으로 커브를 도는 버스 안에서, 바닥에 놓인 채 정지한 가방 (버스 기준틀)
(2) 같은 버스 안에서 통로를 따라 앞으로 걸어가는 승객 (버스 기준틀)
(3) 돌기 시작하는 회전 원판 위에 정지한 동전 (원판 기준틀)
(4) 지구 위 실험실에서 정지한 추 (지구 기준틀)

<details>
<summary>정답 및 해설</summary>

**정답** (1) 원심력 (2) 원심력, 코리올리 힘 (3) 원심력, 오일러 힘 (4) 원심력(유효 중력에 포함)

일정한 속력으로 커브를 도는 버스는 (원점을 커브의 중심에 둔) 일정한 각속도의 회전 기준틀로 볼 수 있다. 정지한 물체에는 코리올리 힘이 없고(1, 3, 4), 각속도가 변할 때만 오일러 힘이 있다(3). (4)의 원심력은 보통 유효 중력 $\mathbf{g}$ 에 넣어 따로 쓰지 않는다. (1)·(2)를 커브 중심이 아니라 버스에 원점을 둔 기준틀로 보면 '원점의 병진 가속에 의한 관성력 + 회전'으로 나눌 수도 있으며 결과는 같다.

</details>

**2.** 반지름 100 m인 원통형 우주 정거장의 바깥 벽에서 $9.80\ \mathrm{m/s^2}$ 의 인공 중력을 얻으려 한다. (1) 필요한 각속도(rad/s와 분당 회전수)를 구하시오. (2) 벽 위에서 회전 방향으로 $1.0\ \mathrm{m/s}$ 로 걷는 사람이 받는 코리올리 가속도의 크기와 방향을 구하고, 인공 중력과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.313\ \mathrm{rad/s}$, 약 3.0 rpm (2) $0.63\ \mathrm{m/s^2}$, 바깥쪽(바닥 쪽), 인공 중력의 약 6.4 %

(1) $\omega^2R = g$ 에서 $\omega = \sqrt{9.80/100} = 0.313\ \mathrm{rad/s}$, $0.313\times60/2\pi = 2.99\ \mathrm{rpm}$.
(2) $2\omega v = 2\times0.313\times1.0 = 0.63\ \mathrm{m/s^2}$. 회전 방향의 속도 $\mathbf{v}' = v\hat{\boldsymbol{\theta}}$ 에 대해 $-2\boldsymbol{\omega}\times\mathbf{v}' = -2\omega v\,\hat{\mathbf{z}}\times\hat{\boldsymbol{\theta}} = +2\omega v\,\hat{\mathbf{r}}$, 곧 바깥쪽이다. 회전 방향으로 걸으면 더 무거워지고 반대로 걸으면 가벼워진다. 관성 기준틀에서는 회전 방향으로 걸을 때 실제 속력 $\omega R + v$ 가 커져 필요한 구심력이 커진 것으로 설명된다.

</details>

**3.** 위도 37.5°에서 공을 연직 위로 $20\ \mathrm{m/s}$ 로 던졌다. 공이 던진 높이로 돌아올 때 던진 지점에서 어느 쪽으로 얼마나 떨어지는지 1차 섭동으로 구하시오. ($\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$, $g = 9.80\ \mathrm{m/s^2}$, 공기 저항 무시)

<details>
<summary>정답 및 해설</summary>

**정답** 서쪽으로 약 6.4 mm

0차 해 $v_z = v_0 - gt$ 를 넣으면 $\ddot{x} = -2\Omega\cos\lambda\,(v_0 - gt)$, 적분하면 $x = -\Omega\cos\lambda\left(v_0t^2 - \tfrac13 gt^3\right)$. $T = 2v_0/g$ 에서
$x(T) = -\Omega\cos\lambda\left(\dfrac{4v_0^3}{g^2} - \dfrac{8v_0^3}{3g^2}\right) = -\dfrac43\,\Omega\cos\lambda\,\dfrac{v_0^3}{g^2}$
$= -\tfrac43\times7.292\times10^{-5}\times0.7934\times8000/96.04 = -6.4\times10^{-3}\ \mathrm{m}$. 올라가는 동안 얻은 서쪽 속도가 내려오는 동안 0으로 되돌아갈 뿐이므로 알짜 변위는 서쪽이다(수치 적분 결과도 −6.43 mm).

</details>

**4.** 어느 도시의 푸코 진자 진동면이 1시간에 12.0° 돈다. 이 도시의 위도를 구하시오. (극에서는 1시간에 15.04°)

<details>
<summary>정답 및 해설</summary>

**정답** 약 52.9°

회전 각속도는 $\Omega\sin\lambda$ 이므로 $\sin\lambda = 12.0/15.04 = 0.798$, $\lambda = 52.9^\circ$. 북반구라면 위에서 볼 때 시계 방향, 남반구라면 반시계 방향으로 돈다.

</details>

**5.** 위도 40°N의 지상 일기도에서 등압선이 300 km 간격으로 4 hPa씩 차이 난다. 공기 밀도가 $1.2\ \mathrm{kg/m^3}$ 일 때 지균풍의 속력을 구하고, 저기압이 바람의 어느 쪽에 있는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 $12\ \mathrm{m/s}$, 저기압은 왼쪽

$f = 2\times7.292\times10^{-5}\times\sin40^\circ = 9.37\times10^{-5}\ \mathrm{s^{-1}}$, $v_g = \dfrac{\Delta p}{\rho f\Delta n} = \dfrac{400}{1.2\times9.37\times10^{-5}\times3.0\times10^5} = 11.9\ \mathrm{m/s}$. $\mathbf{v}_g \propto \hat{\mathbf{z}}\times\nabla p$ 이므로 고기압이 오른쪽, 저기압이 왼쪽이다(북반구, 바이스 발롯 법칙). 실제 지상 바람은 마찰 때문에 이보다 약하고 저기압 쪽으로 비스듬히 분다.

</details>

### 응용

**6.** 반지름 10.0 cm인 원통형 그릇에 물을 담아 연직축 둘레로 초당 2.00회전시킨다. 물이 그릇과 함께 굳은 물체처럼 돌 때 (1) 가장자리와 중심의 수면 높이 차, (2) 가장자리에서 수면이 수평과 이루는 각을 구하시오. ($g = 9.80\ \mathrm{m/s^2}$)

<!-- 그림 요청: 연직축 둘레로 도는 원통형 그릇(반지름 10.0 cm)의 단면. 물의 수면은 가운데가 오목한 곡선(모양만, 수치 없이), 축 위의 ω 회전 화살표, 가장자리 수면 위의 물 한 덩어리에 작용하는 중력 mg(아래)과 원심력(바깥, 회전 기준틀) 화살표, 수면에 접선 하나를 그리고 수평과의 각 θ를 "?"로 표시. 높이 차는 "Δz = ?"로 표시. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $8.06\ \mathrm{cm}$ (2) $58.2^\circ$

회전 기준틀에서 수면은 유효 퍼텐셜 $gz - \tfrac12\omega^2r^2$ 의 등퍼텐셜면 $z = \omega^2r^2/2g + z_0$ 이다. $\omega = 2\pi\times2.00 = 12.57\ \mathrm{rad/s}$.
(1) $\Delta z = \omega^2R^2/2g = 158.0\times0.0100/19.6 = 0.0806\ \mathrm{m}$.
(2) $\tan\theta = dz/dr = \omega^2R/g = 158.0\times0.100/9.80 = 1.61$, $\theta = 58.2^\circ$. 이 기울기는 수면이 유효 중력(중력 + 원심력)에 수직이라는 조건과 같다.

</details>

**7.** 위도 37°N에서 질량 $4.0\times10^5\ \mathrm{kg}$ 인 고속 열차가 $300\ \mathrm{km/h}$ 로 정북을 향해 달린다. 코리올리 힘의 수평 성분 크기를 구하고, 이 힘을 받치는 것은 동쪽과 서쪽 가운데 어느 쪽 레일인지 쓰시오. 남쪽으로 달릴 때는 어떻게 되는가?

<details>
<summary>정답 및 해설</summary>

**정답** 약 $2.9\times10^3\ \mathrm{N}$, 동쪽 레일(남행이면 서쪽 레일)

$v = 83.3\ \mathrm{m/s}$, $f = 8.78\times10^{-5}\ \mathrm{s^{-1}}$, $F = mfv = 4.0\times10^5\times8.78\times10^{-5}\times83.3 = 2.9\times10^3\ \mathrm{N}$. 코리올리 힘은 진행 방향의 오른쪽, 곧 동쪽으로 열차를 밀므로 동쪽 레일이 서쪽으로 받쳐 준다. 열차 무게($3.9\times10^6\ \mathrm{N}$)의 약 0.07 %로, 바퀴와 레일의 마모에 미세한 비대칭을 줄 수 있는 정도이다. 남쪽으로 달리면 오른쪽이 서쪽이므로 서쪽 레일이 받친다.

</details>

**8.** 행성(반지름 $R_p$, 평균 밀도 $\rho_p$) 둘레를 거리 $d$ 에서 도는, 자체 중력만으로 뭉친 작은 위성(밀도 $\rho_s$)을 생각한다. 위성 표면에서 행성 쪽을 향한 지점의 돌멩이에 대해 행성의 조석 가속도 $2GM_pr/d^3$ 이 위성의 표면 중력 $Gm/r^2$ 보다 커지면 돌멩이가 떨어져 나간다고 보자($r$ 은 위성 반지름, 위성의 자전은 무시). (1) 이 일이 일어나는 거리가 $d = R_p(2\rho_p/\rho_s)^{1/3}$ 임을 보이시오. (2) 토성($R_p = 6.03\times10^7\ \mathrm{m}$, $\rho_p = 687\ \mathrm{kg/m^3}$) 둘레의 얼음 위성($\rho_s = 900\ \mathrm{kg/m^3}$)에 대해 계산하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) 약 $6.9\times10^7\ \mathrm{m}$($1.15R_p$)

(1) $M_p = \tfrac43\pi R_p^3\rho_p$, $m = \tfrac43\pi r^3\rho_s$ 를 넣으면 $2GM_pr/d^3 = Gm/r^2$ 에서 $2R_p^3\rho_p/d^3 = \rho_s$, 곧 $d = R_p(2\rho_p/\rho_s)^{1/3}$. 위성의 크기 $r$ 이 사라지는 것이 핵심이다.
(2) $d = 6.03\times10^7\times(2\times687/900)^{1/3} = 6.03\times10^7\times1.151 = 6.9\times10^7\ \mathrm{m}$.
이 단순한 어림은 위성의 동기 자전(원심력)과 유체 변형을 무시한다. 이를 넣은 **로슈 한계**는 유체 위성에 대해 약 $2.44R_p(\rho_p/\rho_s)^{1/3}$, 토성–얼음이면 약 $2.2R_p$ 로 더 멀다. 토성의 주요 고리가 대체로 이 안쪽에 있다.

</details>

**9.** 어떤 해역에 띄운 표류 부표의 궤적에서 주기 14.0시간의 시계 방향 고리가 뚜렷하게 보였다. 이것이 관성 진동이라면 부표는 어느 반구의 몇 도 위도에 있는가? (항성일 23.93시간)

<details>
<summary>정답 및 해설</summary>

**정답** 북반구 약 58.7°

$T = \text{항성일}/(2\sin\lambda)$ 에서 $\sin\lambda = 23.93/(2\times14.0) = 0.855$, $\lambda = 58.7^\circ$. 시계 방향 회전은 북반구의 관성 진동이다(남반구는 반시계). 조석(반일주조 12.42시간)과 혼동하지 않으려면 위도에 따라 주기가 달라지는지, 회전 방향이 한쪽으로만 도는지를 확인한다.

</details>

### 융합·서술형

**10. [지구과학 연계]** 북반구의 태풍(열대 저기압)은 위에서 볼 때 반시계 방향으로 돌고, 적도에서 위도 약 5° 이내에서는 거의 생기지 않는다. 두 사실을 압력 경도력과 코리올리 힘으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** 저기압 중심으로 압력 경도력이 공기를 끌어들이면, 들어오는 공기는 코리올리 힘에 의해 진행 방향의 오른쪽으로 휜다. 사방에서 중심을 향하던 공기가 모두 오른쪽으로 비켜 가므로 중심 둘레를 반시계 방향으로 돌게 된다(남반구에서는 왼쪽으로 휘어 시계 방향). 이렇게 회전이 생기면 압력 경도력(안쪽)과 코리올리 힘·원심력(바깥쪽)이 균형을 이루는 경도풍이 되어 소용돌이가 유지된다. 적도 근처에서는 $f = 2\Omega\sin\lambda$ 가 0에 가까워 수평 수렴이 회전으로 바뀌지 않고 기압 차가 곧 메워지므로 저기압이 조직화되지 못한다. 위도 5°에서도 $f$ 는 위도 30°의 약 6분의 1이다.

**채점 포인트** ① 수렴하는 공기가 오른쪽으로 휜다는 것을 회전 방향과 연결 ② 균형(경도풍)으로 회전 유지를 설명 ③ 적도에서 $f \to 0$ 이라 회전이 생기지 않음을 $\sin\lambda$ 로 설명

</details>

**11. [측지학 연계]** 위도 37°N 상공에서 항공기가 $250\ \mathrm{m/s}$ 로 정동쪽을 향해 날며 중력계로 중력을 잰다. (1) 코리올리 가속도의 연직 성분을 구하시오. (2) 지구 곡면을 따라 도는 운동 자체의 구심 가속도 $v^2/R$ 도 겉보기 중력을 줄인다. 그 크기를 구하고 합을 쓰시오. (3) 지하 구조를 알아내는 데 쓰는 중력 이상은 보통 $10^{-5}\sim10^{-3}\ \mathrm{m/s^2}$ 이다. 이 보정을 해야 하는 까닭과, 속도 측정의 오차가 왜 중요한지 서술하시오. ($R = 6.371\times10^6\ \mathrm{m}$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2.91\times10^{-2}\ \mathrm{m/s^2}$(위쪽) (2) $9.8\times10^{-3}\ \mathrm{m/s^2}$, 합 약 $3.9\times10^{-2}\ \mathrm{m/s^2}$ (3) 서술

(1) $2\Omega v\cos\lambda = 2\times7.292\times10^{-5}\times250\times0.7986 = 2.91\times10^{-2}\ \mathrm{m/s^2}$. 동쪽으로 날면 위쪽(겉보기 중력 감소), 서쪽이면 아래쪽.
(2) $v^2/R = 250^2/6.371\times10^6 = 9.81\times10^{-3}\ \mathrm{m/s^2}$. 합(외트뵈시 보정) $\approx 3.9\times10^{-2}\ \mathrm{m/s^2}$.
(3) 보정량이 찾으려는 이상값보다 수십~수천 배 크므로 빼지 않으면 측정이 무의미하다. 보정이 $v$ 에 비례하므로 속력 오차 $1\ \mathrm{m/s}$ 만으로 약 $1.9\times10^{-4}\ \mathrm{m/s^2}$(보정량을 $v$ 로 미분한 $2\Omega\cos\lambda + 2v/R = 1.17\times10^{-4} + 7.8\times10^{-5}$ 에 1 m/s를 곱한 값)의 오차가 생긴다. 그래서 항공 중력 탐사는 위성 항법으로 속도를 정밀하게 재며 진행한다.

**채점 포인트** ① 연직 성분 $2\Omega v\cos\lambda$ 와 방향 ② $v^2/R$ 항과 합 ③ 이상값과의 크기 비교 ④ 속도 오차의 전파

</details>

**12.** 예제 3의 퍽(관성 속력 $1.0\ \mathrm{m/s}$, $\omega = 0.50\ \mathrm{rad/s}$, 중심에서 출발)에 대해 (1) 관성 기준틀과 원판 기준틀에서 단위 질량당 운동 에너지가 출발 때와 가장자리($r = 2.0\ \mathrm{m}$)에서 각각 얼마인지 구하시오. (2) 원판 기준틀의 운동 에너지가 변한 까닭을 일-에너지 정리로 설명하고, 코리올리 힘은 왜 기여하지 않는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 관성: $0.50 \to 0.50\ \mathrm{J/kg}$, 원판: $0.50 \to 1.00\ \mathrm{J/kg}$ (2) 서술

(1) 관성 기준틀에서는 힘이 없으므로 $\tfrac12(1.0)^2 = 0.50\ \mathrm{J/kg}$ 그대로이다. 원판 기준틀에서 가장자리 속도는 $\mathbf{v}' = \mathbf{v} - \boldsymbol{\omega}\times\mathbf{r}$, 지름 성분 1.0, 방위 성분 $-\omega r = -1.0$ 이므로 $\tfrac12(1.0^2 + 1.0^2) = 1.00\ \mathrm{J/kg}$.
(2) 원판 기준틀에서 원심력이 한 일 $\int_0^R\omega^2r\,dr = \tfrac12\omega^2R^2 = 0.50\ \mathrm{J/kg}$ 이 운동 에너지 증가와 같다(야코비 적분 $\tfrac12v'^2 - \tfrac12\omega^2r^2$ 일정). 코리올리 힘은 언제나 $\mathbf{v}'$ 에 수직이라 일을 하지 않는다. 운동 에너지는 기준틀마다 다른 양이며, 각 기준틀 안에서 일-에너지 정리가 성립한다.

**채점 포인트** ① 두 기준틀의 속도 변환 ② 원심력의 일 계산 ③ 코리올리 힘이 일을 하지 않는 이유

</details>

### 실력 다지기

**13. [자료 해석]** 아래 그림은 어느 바다에서 바람이 멎은 뒤 표류 부표의 위치를 1시간마다 찍은 것이다(모의 자료). 궤적은 거의 원형 고리를 그리며 서서히 남서쪽으로 이동했고, 고리의 반지름은 약 2.5 km, 한 바퀴 도는 데 약 15.0시간 걸렸으며 북반구였다. (1) 코리올리 매개변수와 위도를 구하시오. (2) 관성 진동의 속력을 구하시오. (3) 고리 중심이 남서쪽으로 천천히 옮겨 가는 까닭으로 생각할 수 있는 것을 쓰시오.

<!-- 그림 요청: 모의 부표 궤적. x(동), y(북) 축(단위 km, 범위 x −12~4, y −12~4). 반지름 2.5 km의 시계 방향 고리 4개가 이어지며 중심이 (0, 0)에서 (−8, −8) km 쪽으로 일정하게 이동하는 트로코이드 곡선(점 간격 1시간, 한 고리당 15개 점). 시작점에 "t = 0", 끝점에 "t = 60 h" 이름표. 회전 방향 화살표. 반지름이나 주기 수치는 그림에 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $f = 1.16\times10^{-4}\ \mathrm{s^{-1}}$, 약 52.9°N (2) 약 $0.29\ \mathrm{m/s}$ (3) 서술

(1) $f = 2\pi/T = 2\pi/(15.0\times3600) = 1.164\times10^{-4}\ \mathrm{s^{-1}}$, $\sin\lambda = f/2\Omega = 0.798$, $\lambda = 52.9^\circ$.
(2) 관성 원의 반지름이 $V/f$ 이므로 $V = fr = 1.164\times10^{-4}\times2500 = 0.29\ \mathrm{m/s}$.
(3) 관성 진동 위에 평균 해류(지형류 등)가 겹쳐 있다. 위치 $\zeta = \zeta_c(t) + (iV/f)e^{-ift}$ 에서 $\zeta_c$ 가 평균 흐름을 따라 움직인다. 이 예에서는 약 $8\sqrt2\ \mathrm{km}/60\ \mathrm{h} \approx 0.05\ \mathrm{m/s}$ 의 남서쪽 평균 흐름이다(β 효과에 의한 표류일 수도 있다).

</details>

**14.** 예제 8의 푸코 진자를 정지 상태에서 $x = a$ 로 놓았다. (1) ⑦의 해에서 $A - B = a\Omega_z/\omega'$ 임을 보이시오. (2) 괄호 안 운동(회전하는 기준틀에서 본 운동)은 장반경 $a$, 단반경 $b = a\Omega_z/\omega'$ 인 타원임을 보이고, $a = 3.0\ \mathrm{m}$ 일 때 $b$ 를 구하시오. (3) 이 타원을 도는 방향은 진동면의 회전 방향과 같은가?

<details>
<summary>정답 및 해설</summary>

**정답** (1)·(2) 풀이 참고, $b \approx 0.19\ \mathrm{mm}$ (3) 반대(반시계)

(1) $\eta(0) = A + B = a$. $\dot{\eta} = -i\Omega_z\eta + e^{-i\Omega_zt}\,i\omega'(Ae^{i\omega't} - Be^{-i\omega't})$ 이므로 $\dot{\eta}(0) = -i\Omega_za + i\omega'(A - B) = 0$, $A - B = a\Omega_z/\omega'$.
(2) $\tilde{\eta} = Ae^{i\omega't} + Be^{-i\omega't} = (A + B)\cos\omega't + i(A - B)\sin\omega't = a\cos\omega't + ib\sin\omega't$. 실수부·허수부가 장반경 $a$, 단반경 $b$ 인 타원이다. $b = 3.0\times4.45\times10^{-5}/0.700 = 1.9\times10^{-4}\ \mathrm{m}$.
(3) $\tilde{\eta}$ 는 $\omega't$ 가 늘 때 $x$ 축에서 $+y$ 쪽으로 도는 반시계 방향이다. 진동면은 시계 방향으로 돈다. 추는 '돌아가는 바닥에서 보면 반대로 조금 도는' 것이다. 실제 진자에서는 매다는 점의 비대칭이 이보다 큰 타원을 만들 수 있어 오차의 원인이 된다.

</details>

**15.** (1) 질량 $1.898\times10^{27}\ \mathrm{kg}$ 인 목성형 행성이 태양과 같은 별($1.989\times10^{30}\ \mathrm{kg}$) 둘레를 0.050 AU 거리에서 돈다. 이 행성의 힐 반지름을 구하고 행성 반지름($7.0\times10^7\ \mathrm{m}$)과 비교하시오. (2) 지구의 힐 반지름은 달의 궤도 반지름의 몇 배인가? (예제 12 참고, $1\ \mathrm{AU} = 1.496\times10^{11}\ \mathrm{m}$) (3) 두 결과로 '가까운 궤도의 거대 행성은 큰 위성계를 거느리기 어렵다'는 주장을 평가하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $5.1\times10^8\ \mathrm{m}$, 행성 반지름의 약 7.3배 (2) 약 3.9배 (3) 서술

(1) $r_H = 0.050\times1.496\times10^{11}\times\left(\dfrac{1.898\times10^{27}}{3\times1.989\times10^{30}}\right)^{1/3} = 7.48\times10^9\times0.0683 = 5.1\times10^8\ \mathrm{m}$, $5.1\times10^8/7.0\times10^7 = 7.3$.
(2) $1.50\times10^9/3.844\times10^8 = 3.9$.
(3) 위성이 오래 안정하게 머무는 범위는 힐 반지름의 대략 절반 이하로 알려져 있다. 가까운 궤도의 거대 행성은 그 범위가 행성 반지름의 몇 배에 불과해 위성이 들어설 자리가 좁고, 행성의 조석이 위성 궤도를 바꾸기도 쉽다. 반면 지구는 달 궤도의 약 4배까지 영향권을 가진다. 주장은 타당한 경향이다.

</details>

**16.** 일정한 각속도 $\boldsymbol{\omega} = \omega\hat{\mathbf{z}}$ 로 도는 평면 위 입자의 라그랑지안 $\mathcal{L} = \tfrac12 m\left[(\dot{x} - \omega y)^2 + (\dot{y} + \omega x)^2\right] - U(x, y)$ 에서 출발해 (1) $x$ 에 대한 오일러–라그랑주 방정식을 유도하시오. (2) 결과의 각 항을 원심력·코리올리 힘·실제 힘으로 구별하고, ②의 벡터식과 같음을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $m\ddot{x} = -\partial U/\partial x + 2m\omega\dot{y} + m\omega^2x$

(1) 이 라그랑지안은 $\tfrac12 m\lvert\mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}\rvert^2 - U$ 를 성분으로 쓴 것이다($\boldsymbol{\omega}\times\mathbf{r} = \omega(-y, x)$). $\partial \mathcal{L}/\partial\dot{x} = m(\dot{x} - \omega y)$, 시간 미분 $m(\ddot{x} - \omega\dot{y})$. $\partial \mathcal{L}/\partial x = m\omega(\dot{y} + \omega x) - \partial U/\partial x$. 오일러–라그랑주 방정식 $m(\ddot{x} - \omega\dot{y}) = m\omega\dot{y} + m\omega^2x - \partial U/\partial x$ 를 정리하면 위의 답이다.
(2) $m\omega^2x$ 는 원심력의 $x$ 성분, $2m\omega\dot{y}$ 는 코리올리 힘 $-2m\boldsymbol{\omega}\times\mathbf{v}'$ 의 $x$ 성분($-2m\omega(\hat{\mathbf{z}}\times\mathbf{v}')_x = -2m\omega(-\dot{y}) = 2m\omega\dot{y}$), $-\partial U/\partial x$ 는 실제 힘이다. $y$ 방정식도 같은 방법으로 $m\ddot{y} = -\partial U/\partial y - 2m\omega\dot{x} + m\omega^2y$ 가 되어 ②의 결과와 일치한다. 코리올리 항의 2는 $\partial \mathcal{L}/\partial\dot{x}$ 의 시간 미분과 $\partial \mathcal{L}/\partial x$ 에서 하나씩 나온다.

</details>

### 도전

**17. [모형 세우기]** 위도 45°N에서 폭 1.0 km의 강이 평균 $2.0\ \mathrm{m/s}$ 로 정북을 향해 흐른다. (1) 정상 상태에서 강물이 옆으로 밀리지 않으려면 수면이 기울어야 한다. 어느 쪽 둑이 얼마나 높은가? (2) 이 강이 반지름 2.0 km로 굽이칠 때 굽이가 만드는 원심 효과와 크기를 비교하시오. (3) "북반구 강은 코리올리 힘 때문에 오른쪽 둑이 더 깎인다"는 주장을 검증하려면 어떤 자료를 어떻게 모아야 할지 설계하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 동쪽(오른쪽) 둑이 약 2.1 cm 높다 (2) 굽이 효과가 약 10배 크다 (3) 서술

(1) 지형류와 같은 균형: 수면 경사가 만드는 압력 경도력 $g\,\Delta h/W$ 가 코리올리 힘 $fv$(오른쪽, 동쪽)와 균형을 이루어야 하므로 동쪽이 높다. $f = 1.031\times10^{-4}\ \mathrm{s^{-1}}$, 경사 $fv/g = 2.1\times10^{-5}$, $\Delta h = 2.1\times10^{-5}\times1000 = 2.1\times10^{-2}\ \mathrm{m}$.

<!-- 그림 요청: (풀이용) 북쪽으로 흐르는 강의 동서 단면. 하류 쪽(북쪽)을 바라본 시점으로 왼쪽이 서쪽 둑, 오른쪽이 동쪽 둑. 수면은 동쪽이 높게 아주 약간 기울어진 직선(과장), 높이 차 "Δh ≈ 2.1 cm", 폭 "1.0 km". 수면 근처 물 덩어리에 코리올리 힘 fv(동쪽 화살표)와 수면 경사가 만드는 압력 경도력 g Δh/W(서쪽 화살표)가 같은 길이로 균형. 흐름 방향은 지면 안쪽(⊗, 북쪽)으로 표시. -->

(2) 굽이의 구심 가속도 $v^2/r = 4.0/2000 = 2.0\times10^{-3}\ \mathrm{m/s^2}$, 코리올리 $fv = 2.1\times10^{-4}\ \mathrm{m/s^2}$. 굽이 효과가 약 10배이다.
(3) 예: 지질·유량 조건이 비슷한 북반구와 남반구의 곧은 강 구간을 여럿 골라, 오랜 기간의 둑 침식률(위성 영상·측량)을 오른쪽·왼쪽으로 나누어 비교한다. 같은 위도대의 남북으로 흐르는 구간과 동서로 흐르는 구간도 비교한다(수평 효과는 방향과 무관해야 한다). 굽이 반지름, 유속, 둑의 재질을 공변수로 넣어 통계적으로 처리해야 하며, (2)처럼 굽이 효과가 훨씬 크므로 굽이 구간은 빼거나 보정한다. 반구에 따라 침식이 반대쪽으로 치우치는지가 핵심 판별 기준이다.

**채점 포인트** ① 압력 경도–코리올리 균형으로 경사 방향과 크기 ② 굽이 원심 효과와 정량 비교 ③ 대조군(남반구, 방향)과 공변수를 갖춘 설계 ④ 효과가 작아 통계가 필요함을 인식

</details>

**18. [처음 보는 상황]** 반지름 $R = 100\ \mathrm{m}$ 인 회전 우주 정거장(바깥 벽에서 $g_\text{유효} = 9.80\ \mathrm{m/s^2}$)에서, 바닥에 선 사람이 1.8 m 높이(중심에서 98.2 m)에서 공을 가만히 놓는다. (1) 관성 기준틀에서 공의 운동을 쓰고, 바닥에 닿는 시간과 바로 아래 바닥 지점에서 벗어난 거리·방향을 정확히 구하시오. (2) 정거장 기준틀의 코리올리 힘으로 1차 어림한 값과 비교하시오. (3) 지구에서는 같은 높이에서 떨어뜨려도 편향이 $10^{-5}\ \mathrm{m}$ 정도인데 여기서는 왜 큰가?

<!-- 그림 요청: 회전 우주 정거장 단면(원, 반지름 R = 100 m, 반시계 회전 화살표 ω). 바닥(원 둘레) 위에 선 사람, 머리 높이(중심에서 r₀ = 98.2 m)의 공 위치 P. 관성 기준틀에서 P에서 회전 방향 접선으로 뻗은 직선 경로(점선)가 원 둘레와 만나는 점 Q를 표시하고, 같은 시간 동안 사람의 발이 이동하는 원호를 화살표로 그린다. 착지 위치와 발 위치의 차이는 "?"로 둔다. 비율은 설명용으로 과장 가능. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.614 s 뒤, 회전 반대 방향으로 약 23 cm (2) 약 22.8 cm (3) 서술

(1) $\omega = \sqrt{9.80/100} = 0.313\ \mathrm{rad/s}$. 놓는 순간 공의 관성 속도는 접선 방향 $\omega r_0 = 30.7\ \mathrm{m/s}$ 이고, 이후 힘이 없으므로 직선 운동한다. 벽까지의 직선 거리 $\ell = \sqrt{R^2 - r_0^2} = \sqrt{100^2 - 98.2^2} = 18.9\ \mathrm{m}$, 시간 $t = \ell/\omega r_0 = 0.614\ \mathrm{s}$. 공이 중심에서 본 각 $\arctan(\ell/r_0) = 0.1900\ \mathrm{rad}$ 을 가는 동안 바닥은 $\omega t = 0.1923\ \mathrm{rad}$ 돈다. 차이 $-0.0023\ \mathrm{rad}\times100\ \mathrm{m} = -0.23\ \mathrm{m}$, 곧 발보다 **회전 반대쪽**으로 23 cm 뒤에 떨어진다.
(2) 정거장 기준틀에서 '아래'(바깥) 방향 속도 $v_r \approx g_\text{유효}t$ 에 대한 코리올리 가속도 $2\omega v_r$ 은 회전 반대 방향이다. $\Delta = \tfrac13\omega g_\text{유효}t^3$, $t = \sqrt{2h/g_\text{유효}} = 0.606\ \mathrm{s}$ 를 넣으면 $\tfrac13\times0.313\times9.80\times0.606^3 = 0.228\ \mathrm{m}$. 정확한 값과 약 2 % 차이이다(1차 어림이 $\omega t \approx 0.19$ 를 작다고 본 것).
(3) 편향은 $\omega$ 에 비례하는데, 같은 $g$ 를 작은 반지름으로 만들려면 $\omega = \sqrt{g/R}$ 이 지구 자전보다 수천 배 커야 한다($0.313$ 대 $7.3\times10^{-5}\ \mathrm{s^{-1}}$). 작은 정거장에서는 공 받기, 물 따르기 같은 일상 동작이 눈에 띄게 '휘어진다'.

**채점 포인트** ① 관성 기준틀의 직선 운동과 바닥 회전각 비교 ② 편향 방향(회전 반대) ③ 코리올리 1차 어림과 비교 ④ $\omega$ 의 크기 차이로 해석

</details>

**19. [실험 설계·오차 분석]** 위도 37.5°의 깊이 50 m 수직갱에서 낙하체의 동쪽 편향을 측정하려 한다. (1) 예상 편향을 구하시오. (2) 놓는 장치가 매번 표준 편차 $0.5\ \mathrm{mm/s}$ 의 무작위 수평 속도를 준다면, 착지점의 흩어짐(표준 편차)은 얼마인가? 평균 편향을 $\pm0.2\ \mathrm{mm}$(표준 오차)로 얻으려면 몇 번 떨어뜨려야 하는가? (3) 편향의 기준점은 갱 꼭대기에서 늘어뜨린 추의 실(연직선)이 바닥에 닿는 점으로 잡는다. 지구 중심 방향으로 기준을 잡으면 안 되는 까닭과, 갱 안에 공기 흐름이 있을 때 생기는 문제와 대책을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 6.2 mm (2) 약 1.6 mm, 약 64번 (3) 서술

(1) $t = \sqrt{2\times50/9.80} = 3.19\ \mathrm{s}$, $\Delta x = \tfrac13\times7.292\times10^{-5}\times9.80\times0.7934\times3.19^3 = 6.2\times10^{-3}\ \mathrm{m}$.
(2) $\sigma_x = \sigma_vt = 0.5\times10^{-3}\times3.19 = 1.6\times10^{-3}\ \mathrm{m}$. 평균의 표준 오차는 $\sigma_x/\sqrt{N}$ 이므로 $N = (1.6/0.2)^2 \approx 64$.
(3) ⑤의 편향 식은 유효 중력 $\mathbf{g}$(원심력 포함) 방향을 '연직'으로 놓고 유도했다. 지구 중심 방향은 이 위도에서 이와 약 0.1°($1.7\times10^{-3}\ \mathrm{rad}$) 다르며, 50 m에서 약 8 cm로 측정하려는 편향보다 훨씬 크다. 추의 실은 바로 그 $\mathbf{g}$ 방향을 준다. 공기 흐름은 공에 수평 끌림힘을 주어 체계 오차를 만든다. 갱을 덮어 흐름을 막고, 무겁고 매끈한 공을 쓰고, 공기 흐름을 따로 재거나 공을 놓는 방향을 바꾸어 가며 측정해 흐름의 영향이 평균으로 사라지는지 확인한다.

**채점 포인트** ① 편향 계산 ② 무작위 오차와 $\sqrt{N}$ 규칙 ③ 기준을 유효 중력의 연직선으로 잡는 이유 ④ 체계 오차(공기 흐름)의 판별과 대책

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 병진 가속도 $\mathbf{A}$ 인 기준틀에서는 실제 힘에 **관성력** $-m\mathbf{A}$ 를 더하면 뉴턴 법칙을 그대로 쓸 수 있다. 관성력은 질량에 비례해 중력과 합쳐지며(유효 중력 $\mathbf{g} - \mathbf{A}$), 자유 낙하 기준틀에서는 균일한 중력이 지워진다(등가 원리의 실마리).
- 회전 기준틀의 기본 공식 $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}$ 는 기저 벡터의 회전 $d\hat{\mathbf{e}}_i/dt = \boldsymbol{\omega}\times\hat{\mathbf{e}}_i$ 에서 나온다.
- 공식을 두 번 쓰면 $m\mathbf{a}' = \mathbf{F} - 2m\boldsymbol{\omega}\times\mathbf{v}' - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) - m\dot{\boldsymbol{\omega}}\times\mathbf{r}$: 코리올리 힘·원심력·오일러 힘. 라그랑지안 $\tfrac12m\lvert\mathbf{v}' + \boldsymbol{\omega}\times\mathbf{r}\rvert^2 - U$ 로도 같은 식이 나온다.
- 원심력은 퍼텐셜 $-\tfrac12m\omega^2r_\perp^2$ 을 가지고, 코리올리 힘은 일을 하지 않아(자기력과 같은 구조) 회전 기준틀에서 **야코비 적분**이 보존된다.
- 지구에서는 원심력을 만유인력과 합친 **유효 중력**이 연직선과 $g$ 를 정한다. 연직선은 최대 약 0.1°(위도 45°) 기운다. 지역 좌표계(동·북·위)에서 코리올리 가속도는 $2\Omega(v_y\sin\lambda - v_z\cos\lambda,\ -v_x\sin\lambda,\ v_x\cos\lambda)$ 이다.
- 낙하체는 동쪽으로 $\tfrac13\Omega\cos\lambda\sqrt{8h^3/g}$ 편향되고(100 m에서 약 2 cm), 수평으로 나는 포사체는 북반구에서 오른쪽으로 약 $\Omega\sin\lambda\,DT$ 편향된다.
- **푸코 진자**의 진동면은 $\Omega\sin\lambda$ 로 돌아(북반구 시계 방향) 주기가 항성일$/\sin\lambda$ 이다. 서울에서 약 39시간.
- 큰 규모의 대기·해양 흐름($Ro = U/fL \ll 1$)에서는 압력 경도력과 코리올리 힘이 균형을 이루는 **지균풍(지형류)** $\mathbf{v}_g = \hat{\mathbf{z}}\times\nabla p/\rho f$ 가 되고, 힘이 없으면 주기 $2\pi/f$ 의 **관성 진동**(푸코 주기의 절반)을 한다.
- 조석은 자유 낙하하는 지구 기준틀에 남는 인력의 **차이**이다. 조석 퍼텐셜 $-\dfrac{GMr^2}{d^3}P_2(\cos\theta)$ 에서 평형 조차 $\tfrac32(M/M_\oplus)(R/d)^3R$(달 0.54 m, 태양 0.25 m)가 나온다.
- 함께 도는 기준틀의 유효 퍼텐셜에는 다섯 **라그랑주 점**이 있다. $L_1$·$L_2$ 는 힐 반지름 $d(M_2/3M_1)^{1/3}$ 거리의 안장점이고, $L_4$·$L_5$ 는 퍼텐셜의 꼭대기지만 코리올리 힘 덕분에 질량비가 약 25보다 크면 안정하다.

| 주요 식 | 쓰임 |
|---|---|
| $m\ddot{\mathbf{r}}' = \mathbf{F} - m\mathbf{A}$ | 병진 가속 기준틀 |
| $(d\mathbf{A}/dt)_\text{관성} = (d\mathbf{A}/dt)_\text{회전} + \boldsymbol{\omega}\times\mathbf{A}$ | 회전 기준틀의 시간 미분 |
| $\mathbf{a} = \mathbf{a}' + 2\boldsymbol{\omega}\times\mathbf{v}' + \boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r}) + \dot{\boldsymbol{\omega}}\times\mathbf{r}$ | 가속도의 변환, 세 관성력 |
| $\tfrac12v'^2 + U/m - \tfrac12\omega^2r_\perp^2 = $ 일정 | 야코비 적분 |
| $\alpha \approx (\Omega^2R/2g)\sin2\lambda$ | 연직선의 편향 |
| $\Delta x = \tfrac13\Omega\cos\lambda\sqrt{8h^3/g}$ | 낙하체의 동쪽 편향 |
| $T_\text{푸코} = 2\pi/(\Omega\sin\lambda)$ | 푸코 진자 |
| $\mathbf{v}_g = \hat{\mathbf{z}}\times\nabla p/(\rho f)$, $f = 2\Omega\sin\lambda$ | 지균풍·지형류 |
| $T_\text{관성} = 2\pi/f$, 반지름 $V/f$ | 관성 진동 |
| $\Phi_\text{조석} = -(GMr^2/d^3)P_2(\cos\theta)$ | 조석 퍼텐셜 |
| $r_H = d(M_2/3M_1)^{1/3}$ | 힐 반지름, $L_1$·$L_2$ 의 위치 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 관성력(inertial force) | 비관성 기준틀에서 뉴턴 법칙을 쓰기 위해 더하는, 근원 물체와 반작용이 없는 질량 비례 항 |
| 회전 기준틀 | 관성 기준틀에 대해 축이 각속도 $\boldsymbol{\omega}$ 로 도는 기준틀 |
| 원심력(centrifugal force) | $-m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$, 회전축에서 바깥쪽으로 향하는 관성력 |
| 코리올리 힘(Coriolis force) | $-2m\boldsymbol{\omega}\times\mathbf{v}'$, 회전 기준틀에서 움직이는 물체의 속도에 수직인 관성력 |
| 오일러 힘(Euler force) | $-m\dot{\boldsymbol{\omega}}\times\mathbf{r}$, 회전이 각가속할 때 나타나는 관성력 |
| 야코비 적분(Jacobi integral) | 일정하게 도는 기준틀에서 보존되는 $\tfrac12mv'^2 + U - \tfrac12m\omega^2r_\perp^2$ |
| 유효 중력 | 만유인력과 원심력(또는 병진 관성력)을 합친 겉보기 중력, 연직선의 방향을 정한다 |
| 외트뵈시 효과(Eötvös effect) | 동서로 움직이는 물체의 겉보기 무게가 코리올리 힘의 연직 성분으로 달라지는 현상 |
| 푸코 진자(Foucault pendulum) | 진동면이 $\Omega\sin\lambda$ 로 돌아 지구 자전을 보여 주는 긴 진자 |
| 코리올리 매개변수 | $f = 2\Omega\sin\lambda$, 수평 운동을 휘게 하는 자전의 국소 연직 성분의 2배 |
| 로스비 수(Rossby number) | $Ro = U/fL$, 가속 항과 코리올리 항의 비 |
| 지균풍·지형류 | 압력 경도력과 코리올리 힘이 균형을 이루어 등압선(등수위선)과 나란히 부는 바람·흐르는 해류 |
| 관성 진동(inertial oscillation) | 코리올리 힘만 받아 주기 $2\pi/f$ 로 원을 그리는 운동 |
| 조석 퍼텐셜 | 자유 낙하 기준틀에 남는 외부 천체 퍼텐셜의 2차 항, $\propto r^2P_2(\cos\theta)/d^3$ |
| 평형 조석 | 바다가 조석 퍼텐셜에 즉시 따른다고 가정한 해수면 모양 |
| 라그랑주 점(Lagrange points) | 제한 삼체 문제에서 함께 도는 기준틀의 유효 퍼텐셜이 평형을 이루는 다섯 점 |

### 다음 단원으로

이 단원에서는 한 입자를 여러 기준틀에서 보았다. 다음 단원 「다입자계와 충돌·산란」에서는 입자가 여럿인 계로 나아가, 그 가운데 특별한 기준틀인 **질량 중심 기준틀**을 고른다. 외력이 없으면 질량 중심은 등속 운동하므로 이 기준틀은 관성 기준틀이고, 계의 운동량·각운동량·운동 에너지가 '질량 중심의 운동 + 질량 중심에 대한 운동'으로 깔끔하게 나뉜다. ⑨의 조석에서 지구–달계의 질량 중심 둘레 운동을 쓴 것처럼, 충돌과 산란 문제도 질량 중심 기준틀에서 풀고 실험실 기준틀로 옮기면 훨씬 간단해진다.
