# 전자기학 9. 퍼텐셜과 복사 — 가속하는 전하가 빛을 낳는 과정
<!-- prev: emag-8, umath-10 -->
<!-- next: emag-10 -->

> [!NOTE]
> **이 단원의 범위**
> - 스칼라·벡터 퍼텐셜로 쓴 맥스웰 방정식, 게이지 변환(쿨롱 게이지·로런츠 게이지)
> - 지연 퍼텐셜과 지연 시각
> - 움직이는 점전하: 리에나르–비헤르트 퍼텐셜과 장(속도장·가속도장), 등속 운동하는 전하의 장(결과와 뜻)
> - 전기 쌍극자 복사(복사 구역 근사, 각 분포, 전체 일률)와 자기 쌍극자 복사
> - 가속 전하의 복사: 라머 공식과 리에나르 일반화, 제동 복사, 싱크로트론 복사
> - 안테나(짧은 쌍극자, 반파장 쌍극자)와 복사 저항
> - 레일리 산란과 하늘의 색·편광, 톰슨 산란, 복사 반작용(맛보기)

**학습 목표**

1. 맥스웰 방정식을 퍼텐셜 $V$, $\mathbf{A}$ 로 다시 쓰고, 게이지 변환의 자유를 이용해 쿨롱 게이지와 로런츠 게이지의 퍼텐셜 방정식을 유도할 수 있다.
2. 파동 방정식의 지연 그린 함수에서 지연 퍼텐셜을 얻고, 지연 시각 $t_r = t - \lvert\mathbf{r}-\mathbf{r}'\rvert/c$ 의 뜻을 인과율로 설명할 수 있다.
3. 점전하의 리에나르–비헤르트 퍼텐셜을 델타 함수 적분으로 유도하고, 장을 $1/r^2$ 의 속도장과 $1/r$ 의 가속도장으로 나누어 복사의 기원을 설명할 수 있다.
4. 진동하는 전기·자기 쌍극자의 복사장을 근사 조건과 함께 유도하고, 각 분포와 전체 일률을 계산할 수 있다.
5. 라머 공식과 리에나르 공식으로 제동 복사·싱크로트론 복사의 일률을 어림하고, 가속기 설계에 주는 제약을 정량적으로 설명할 수 있다.
6. 짧은 쌍극자와 반파장 쌍극자 안테나의 복사 무늬와 복사 저항을 계산할 수 있다.
7. 로런츠 진동자 모형의 유도 쌍극자로 산란 단면적을 구해 레일리 산란·톰슨 산란을 유도하고, 하늘의 색과 편광, 노을을 정량적으로 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 일반물리학의 전자기파, 벡터 퍼텐셜과 게이지(전자기학 4), $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$(전자기학 6), 포인팅 정리(전자기학 7), 로런츠 모형(전자기학 8), 지연 그린 함수(수학 도구 10) |
| STEP 2. 기초 다지기 | 함수를 넣은 델타 함수, 먼 곳에서 본 거리의 전개, 구면 좌표 단위 벡터, 입체각 적분 |
| STEP 3. 핵심 개념 | 퍼텐셜 방정식 → 게이지 → 지연 퍼텐셜 → 리에나르–비헤르트 → 속도장·가속도장 → 전기 쌍극자 → 자기 쌍극자 → 라머 공식 → 제동·싱크로트론 → 안테나 → 레일리 산란 → 복사 반작용 |
| STEP 4. 오개념 바로잡기 | "쿨롱 게이지에서는 신호가 순간적으로 간다", "등속 운동하는 전하도 복사한다" 같은 착각 |
| STEP 5. 대학원·연구로 | 공변 꼴의 리에나르 공식과 4-퍼텐셜, 양자 전기역학의 자발 방출과 고전 복사 |
| STEP 6. 생활·산업·진로 | 방송·휴대 전화 안테나, 방사광 가속기, 의료용 X선관, 대기 광학과 원격 탐사 |

---

## 🗺️ 단원 들어가기

「전자기학 8. 전자기파」에서는 전자기파가 이미 있다고 보고 그것이 진공과 물질, 경계와 관 속을 어떻게 나아가는지를 계산했다. 그러면 전자기파는 **어디서** 생겨나는가? 방송국 송신탑에서는 교류 전류가 안테나를 오르내리고, X선관에서는 고속 전자가 텅스텐 과녁에 부딪혀 급히 멈추며, 방사광 가속기에서는 빛에 가까운 속력의 전자가 자석 사이에서 휘어진다. 세 경우 모두에서 빛이 나온다. 공통점은 **전하가 가속한다**는 것이다.

이 단원은 이 사실을 맥스웰 방정식에서 직접 끌어낸다. 길은 이렇다. 먼저 장 대신 퍼텐셜 $V$, $\mathbf{A}$ 로 맥스웰 방정식을 다시 쓰면, 알맞은 게이지에서 네 방정식이 원천이 있는 파동 방정식 네 개로 정리된다. 수학 도구 10 에서 구한 지연 그린 함수가 그 해를 준다(**지연 퍼텐셜**). 이것을 점전하 하나에 적용하면 움직이는 전하의 장이 정확히 나오고, 그 장은 거리에 따라 $1/r^2$ 로 줄어드는 부분과 $1/r$ 로 줄어드는 부분으로 갈린다. $1/r$ 부분만이 무한히 먼 곳까지 에너지를 나를 수 있으며, 그 크기는 **가속도**에 비례한다. 복사의 정체가 이것이다.

여기서 나오는 결과는 놀랄 만큼 넓게 쓰인다. 같은 식 하나(라머 공식)가 안테나의 복사 저항, 원자 모형이 고전 물리로는 안정할 수 없는 까닭, 전자 가속기의 크기를 정하는 싱크로트론 손실, 그리고 **하늘이 파랗고 노을이 붉은 까닭**을 설명한다.

```mermaid
flowchart LR
    A["맥스웰 방정식<br/>장 E, B"] --> B["퍼텐셜 V, A<br/>게이지 선택"]
    B --> C["로런츠 게이지<br/>파동 방정식 4개"]
    C --> D["지연 퍼텐셜<br/>지연 시각 t_r"]
    D --> E["리에나르–비헤르트<br/>점전하"]
    E --> F["속도장 1/r²<br/>가속도장 1/r"]
    F --> G["라머 공식<br/>P ∝ q²a²"]
    D --> H["쌍극자 복사<br/>전기·자기"]
    G --> I["제동 복사<br/>싱크로트론"]
    H --> J["안테나<br/>복사 저항"]
    H --> K["레일리 산란<br/>하늘의 색"]
    G --> L["복사 반작용"]
    E --> M["전자기학 10<br/>상대성 이론"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전자기 유도와 전자기파」 '전자기파' | 1차원 평면파, $E = cB$, 포인팅 벡터와 세기, 헤르츠가 전기 불꽃 회로로 전자기파를 만들었다는 사실 | 전자기파를 **만드는** 과정을 계산한다. 진동하는 쌍극자와 가속하는 전하의 복사장과 일률 |
| 전자기학 4 「정자기학」 '벡터 퍼텐셜과 게이지 자유', '자기 쌍극자' | $\mathbf{B} = \nabla\times\mathbf{A}$, 게이지 변환 $\mathbf{A} \to \mathbf{A} + \nabla\lambda$, 쿨롱 게이지에서 $\nabla^2\mathbf{A} = -\mu_0\mathbf{J}$, 자기 쌍극자 모멘트 $\mathbf{m} = I\mathbf{a}$ | 시간에 따라 변하는 장에서 게이지 변환이 $V$ 까지 바꾸고, 로런츠 게이지가 등장한다. 시간에 따라 변하는 $\mathbf{m}$ 의 복사 |
| 전자기학 2 「전위를 구하는 방법」 '다중극 전개' | 전기 쌍극자의 전위 $V = \mathbf{p}\cdot\hat{\mathbf{r}}/(4\pi\varepsilon_0r^2)$ | 쌍극자가 진동하면 $1/r$ 로 줄어드는 새 항이 생긴다 |
| 전자기학 6 「전자기 유도와 맥스웰 방정식」 '패러데이 법칙과 유도 전기장', '준정적 근사' | $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$, 준정적 근사는 지연을 무시할 때만 맞다 | 지연을 정확히 넣은 퍼텐셜(지연 퍼텐셜)로 준정적 근사를 넘어선다 |
| 전자기학 7 「전자기장의 보존 법칙」 '포인팅 정리' | $\mathbf{S} = \mathbf{E}\times\mathbf{B}/\mu_0$, 닫힌 면을 지나는 에너지 흐름 | 큰 구면을 지나는 $\mathbf{S}$ 의 선속으로 복사 일률을 정의한다 |
| 전자기학 8 「전자기파」 '로런츠 진동자 모형', '브루스터 각' | 묶인 전자의 감쇠 진동자 모형 $\tilde{x} = (q/m)\tilde{E}/(\omega_0^2 - \omega^2 - i\Gamma\omega)$, 브루스터 각에서 "쌍극자는 자기 축 방향으로 복사하지 않는다"를 빌려 씀 | 진동하는 전자가 다시 내는 복사가 산란이다. 레일리 산란과 톰슨 산란을 유도하고, 빌려 쓴 사실을 증명한다 |
| 수학 도구 10 「복소 함수와 적분 변환」 ⑧ '그린 함수 Ⅱ' | $(\nabla^2 - c^{-2}\partial_t^2)G = -\delta^3(\mathbf{r})\delta(t)$ 의 해 $G = \delta(t - r/c)/4\pi r$, 지연 해와 앞선 해 | 그 해를 전하·전류 분포에 적용해 지연 퍼텐셜을 쓴다 |
| 고전역학 10 「특수 상대성 이론」 | 로런츠 인자 $\gamma = 1/\sqrt{1 - \beta^2}$, $\beta = v/c$ | 빠른 전하의 복사가 $\gamma^4$, $\gamma^6$ 으로 커지고 앞쪽으로 몰린다 |

> [!NOTE]
> **이 단원의 기호** 일률(단위 시간에 내보내는 에너지)은 기울임 $P$ 로 쓴다. 편극 $\mathbf{P}$(굵은 글씨)는 이 단원에 나오지 않는다. 전기 쌍극자 모멘트는 $\mathbf{p}$, 자기 쌍극자 모멘트는 $\mathbf{m}$, 부피 요소는 $d\tau$ 이다. 분리 벡터는 글자를 붙이지 않고 $\mathbf{r}-\mathbf{r}'$(원천점 $\mathbf{r}'$ → 관측점 $\mathbf{r}$)로 쓴다. $\gamma$ 는 로런츠 인자이며 회로의 감쇠 $\gamma = R/2L$ 과 다르다. 물질의 감쇠율은 전자기학 8 처럼 $\Gamma$ 이다. 복소 표현의 시간 인자는 전자기학 8 과 같은 $e^{-i\omega t}$ 이다.

### 준비 운동 (사전 진단)

**Q1.** 전기 쌍극자 $\mathbf{p} = p\hat{\mathbf{z}}$ 의 전위는 거리에 따라 어떻게 줄어드는가? 이 전위에서 나온 전기장으로 계산한 포인팅 벡터가 반지름 $r$ 인 구면을 지나는 선속은 $r \to \infty$ 에서 어떻게 되는가?

**Q2.** 시간에 따라 변하는 장에서 $\mathbf{E} = -\nabla V$ 만으로는 왜 부족한가? 맥스웰 방정식 하나를 들어 설명하시오.

**Q3.** 지구에서 3.84×10⁸ m 떨어진 달 위의 관측자가 '지금' 느끼는 지구 전하의 전기장은 지구의 몇 초 전 상태로 정해지는가?

**Q4.** 로런츠 진동자 모형에서 $\omega \ll \omega_0$ 이면 전자의 변위 진폭은 구동 진동수에 어떻게 의존하는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $V \propto 1/r^2$, $E \propto 1/r^3$. 정적인 장에는 $\mathbf{B} = 0$ 이므로 $\mathbf{S} = 0$ 이고, 설령 $B$ 가 있더라도 $S \propto 1/r^6$ 같은 빠른 감소로는 $4\pi r^2 S \to 0$ 이다. 먼 곳까지 에너지를 나르려면 $E$, $B$ 가 $1/r$ 로 줄어야 한다(STEP 3 ⑤).

**Q2.** 패러데이 법칙 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ 에서 $\mathbf{B}$ 가 변하면 $\nabla\times\mathbf{E} \ne 0$ 인데, 기울기의 회전은 언제나 0이다. 그래서 $-\partial\mathbf{A}/\partial t$ 항이 필요하다(전자기학 6).

**Q3.** $3.84\times10^8/(2.998\times10^8) = 1.28\ \mathrm{s}$ 전.

**Q4.** $\tilde{x} \approx (q/m)\tilde{E}/\omega_0^2$ 로 진동수와 거의 무관하다. 그런데 복사는 가속도($\omega^2x$)로 정해지므로 산란은 $\omega^4$ 에 비례하게 된다(STEP 3 ⑪).

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 함수를 넣은 델타 함수

수학 도구 8 '디랙 델타 함수'에서 익힌 $\delta(t)$ 의 인수 자리에 함수 $f(t)$ 가 들어가면, $f$ 의 근 $t_i$ 마다 기여가 생기고 기울기로 나누어진다.

$$
\delta\big(f(t)\big) = \sum_i\frac{\delta(t - t_i)}{\lvert f'(t_i)\rvert}
$$

근 근처에서 $f(t) \approx f'(t_i)(t - t_i)$ 이고 $\delta(ax) = \delta(x)/\lvert a\rvert$ 이기 때문이다. ④에서 점전하의 퍼텐셜을 구할 때 이 인수 $1/\lvert f'\rvert$ 가 리에나르–비헤르트 퍼텐셜의 핵심 인수가 된다.

**예** $\displaystyle\int_0^\infty\delta(3t - 6)\,t^2\,dt = \frac{2^2}{3} = \frac{4}{3}$.

### 디딤돌 2. 먼 곳에서 본 거리

원천이 원점 근처($\lvert\mathbf{r}'\rvert \ll r$)에 몰려 있을 때, 관측점까지의 거리를 $r'/r$ 의 1차까지 전개하면

$$
\lvert\mathbf{r}-\mathbf{r}'\rvert = \sqrt{r^2 - 2\mathbf{r}\cdot\mathbf{r}' + r'^2} \approx r - \hat{\mathbf{r}}\cdot\mathbf{r}'
$$

이다. 거리가 분모에 있을 때는 $1/\lvert\mathbf{r}-\mathbf{r}'\rvert \approx 1/r$ 로 충분하지만, **위상** $\omega\lvert\mathbf{r}-\mathbf{r}'\rvert/c$ 속에서는 $\omega\,\hat{\mathbf{r}}\cdot\mathbf{r}'/c$ 가 1 보다 작다는 보장이 따로 필요하다. 원천 크기 $d$ 가 파장보다 훨씬 작아야($d \ll \lambda$) 그 항을 버릴 수 있다. 이 구별이 ⑥의 세 근사를 낳는다.

**예** $\mathbf{r}' = (d/2)\hat{\mathbf{z}}$ 이면 $\lvert\mathbf{r}-\mathbf{r}'\rvert \approx r - (d/2)\cos\theta$.

### 디딤돌 3. 구면 좌표의 단위 벡터와 '위상 미분'

복사 문제에서는 $z$ 축 방향 벡터를 구면 좌표 성분으로 바꾸는 일이 잦다.

$$
\hat{\mathbf{z}} = \cos\theta\,\hat{\mathbf{r}} - \sin\theta\,\hat{\boldsymbol{\theta}}
$$

또 $f(t - r/c)/r$ 꼴의 함수를 $r$ 로 미분하면 $-\dot{f}/(cr) - f/r^2$ 이 된다. 먼 곳에서는 위상을 미분한 첫 항이 $\omega r/c = kr$ 배만큼 크므로, $1/r$ 장을 구할 때는 **위상만 미분**하면 된다. 이것을 '복사 구역 근사'라 부른다.

**예** $\hat{\mathbf{r}}\times\hat{\mathbf{z}} = -\sin\theta\,\hat{\boldsymbol{\phi}}$ ($\hat{\mathbf{r}}\times\hat{\boldsymbol{\theta}} = \hat{\boldsymbol{\phi}}$ 를 쓴다).

### 디딤돌 4. 입체각 적분

복사 일률은 $dP/d\Omega$ 를 온 방향으로 적분해 얻는다. 쌍극자 복사에 늘 나오는 적분 둘:

$$
\begin{aligned}
\int_0^\pi\sin^3\theta\,d\theta &= \frac{4}{3} \\
\oint\sin^2\theta\,d\Omega &= 2\pi\cdot\frac{4}{3} = \frac{8\pi}{3}
\end{aligned}
$$

($\sin^3\theta = \sin\theta(1 - \cos^2\theta)$, $u = \cos\theta$ 로 치환.) 고르게 퍼지면 $4\pi$ 인데 $8\pi/3$ 이므로, 쌍극자 복사의 최대 세기는 같은 일률을 고르게 낼 때의 $4\pi/(8\pi/3) = 1.5$ 배이다.

**예** $60^\circ \le \theta \le 120^\circ$ 사이로 나가는 비율: $\int_{60^\circ}^{120^\circ}\sin^3\theta\,d\theta \big/ (4/3) = 0.6875$.

---

## STEP 3. 📘 핵심 개념

### ① 퍼텐셜로 쓴 맥스웰 방정식

맥스웰 방정식은 장 $\mathbf{E}$, $\mathbf{B}$ 의 성분 여섯 개에 대한 1계 방정식 여덟 개이다. 그런데 그 가운데 두 개(동차 방정식)는 퍼텐셜을 도입하는 순간 저절로 풀린다. 그러고 나면 남은 미지 함수는 네 개($V$ 와 $\mathbf{A}$ 의 세 성분)뿐이다.

#### 동차 방정식 두 개는 공짜로 만족된다

$\nabla\cdot\mathbf{B} = 0$ 이므로 $\mathbf{B} = \nabla\times\mathbf{A}$ 로 쓸 수 있다(전자기학 4 '벡터 퍼텐셜과 게이지 자유'). 이것을 패러데이 법칙에 넣으면 $\nabla\times(\mathbf{E} + \partial\mathbf{A}/\partial t) = 0$ 이므로 괄호 속은 어떤 스칼라의 기울기이다(전자기학 6 '유도 전기장의 계산 ②').

$$
\mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{E} = -\nabla V - \frac{\partial\mathbf{A}}{\partial t}
$$

어떤 $V$, $\mathbf{A}$ 를 골라도 이 두 식으로 만든 장은 $\nabla\cdot\mathbf{B} = 0$ 과 패러데이 법칙을 **항등적으로** 만족한다. 발산의 회전·기울기의 회전이 0이라는 항등식 덕분이다.

#### 원천이 있는 두 방정식

나머지 두 방정식에 위 표현을 넣는다. 가우스 법칙 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ 은

$$
\nabla^2V + \frac{\partial}{\partial t}(\nabla\cdot\mathbf{A}) = -\frac{\rho}{\varepsilon_0}
$$

가 된다. 앙페르–맥스웰 법칙 $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$ 의 왼쪽에 회전의 회전 항등식(전자기학 8 디딤돌 1)을 쓰고 오른쪽에 $\mathbf{E}$ 를 넣으면

$$
\begin{aligned}
\nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A} &= \mu_0\mathbf{J} - \mu_0\varepsilon_0\nabla\frac{\partial V}{\partial t} \\
&\quad - \mu_0\varepsilon_0\frac{\partial^2\mathbf{A}}{\partial t^2}
\end{aligned}
$$

이고, 정리하면

$$
\begin{aligned}
&\left(\nabla^2 - \frac{1}{c^2}\frac{\partial^2}{\partial t^2}\right)\mathbf{A} \\
&\quad - \nabla\left(\nabla\cdot\mathbf{A} + \frac{1}{c^2}\frac{\partial V}{\partial t}\right) = -\mu_0\mathbf{J}
\end{aligned}
$$

이다($\mu_0\varepsilon_0 = 1/c^2$). 맥스웰 방정식의 모든 내용이 이 두 식에 들어 있다. 다만 두 식이 $V$ 와 $\mathbf{A}$ 를 뒤섞고 있어 그대로는 풀기 어렵다. 다음 소절의 게이지 선택이 이 엉킴을 푼다.

> [!TIP]
> 💡 **왜 퍼텐셜인가** 장 여섯 성분 대신 퍼텐셜 네 성분으로 일하면 미지수가 줄 뿐 아니라, 원천($\rho$, $\mathbf{J}$)에서 퍼텐셜로 가는 길이 정전기의 쿨롱 적분과 똑같은 '적분 공식'이 된다(③). 장은 마지막에 미분해서 얻는다. 양자역학에서는 해밀토니안에 $\mathbf{E}$, $\mathbf{B}$ 가 아니라 $V$, $\mathbf{A}$ 가 들어가므로 퍼텐셜이 더욱 근본적이다.

#### 예제 1 — 평면파를 퍼텐셜로

$V = 0$, $\mathbf{A} = A_0\sin(kz - \omega t)\,\hat{\mathbf{x}}$ 인 퍼텐셜이 진공(원천 없음)에 있다. $A_0 = 1.0\times10^{-13}\ \mathrm{V\cdot s/m}$, $\lambda = 600\ \mathrm{nm}$ 이다. (1) $\mathbf{E}$, $\mathbf{B}$ 를 구하시오. (2) 원천이 있는 두 방정식이 요구하는 조건을 구하시오. (3) 전기장 진폭과 세기를 구하시오.

**풀이**
(1) $\mathbf{E} = -\partial\mathbf{A}/\partial t = A_0\omega\cos(kz - \omega t)\,\hat{\mathbf{x}}$. $\mathbf{B} = \nabla\times\mathbf{A} = (\partial A_x/\partial z)\,\hat{\mathbf{y}} = A_0k\cos(kz - \omega t)\,\hat{\mathbf{y}}$.
(2) $\nabla\cdot\mathbf{A} = \partial A_x/\partial x = 0$ 이고 $V = 0$ 이므로 첫 방정식은 자동으로 만족된다. 둘째 방정식의 괄호도 0이므로 $(\nabla^2 - c^{-2}\partial_t^2)\mathbf{A} = (-k^2 + \omega^2/c^2)\mathbf{A} = 0$, 곧 $\omega = ck$ 이어야 한다.
(3) $\omega = 2\pi c/\lambda = 3.14\times10^{15}\ \mathrm{rad/s}$, $E_0 = A_0\omega = 314\ \mathrm{V/m}$, $B_0 = A_0k = 1.05\times10^{-6}\ \mathrm{T}$, $I = \tfrac12c\varepsilon_0E_0^2 = 131\ \mathrm{W/m^2}$.

**점검** $E_0/B_0 = \omega/k = c$ ✓, $\mathbf{E}\times\mathbf{B} \parallel +\hat{\mathbf{z}}$ 로 진행 방향과 맞다. 평면파는 $V = 0$ 으로도 완전히 기술된다. 장은 가로이고 $\mathbf{A}$ 도 가로이다.

#### ✔ 바로 확인

1. (O/X) 어떤 $V$, $\mathbf{A}$ 를 골라도 $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$, $\mathbf{B} = \nabla\times\mathbf{A}$ 는 패러데이 법칙을 만족한다.
2. 빈칸: 퍼텐셜로 쓴 가우스 법칙은 $\nabla^2V + \partial(\ \ \ \ )/\partial t = -\rho/\varepsilon_0$ 이다.
3. 예제 1 에서 $A_0$ 을 두 배로 하면 세기는 몇 배가 되는가?

<details>
<summary>정답</summary>

1. O — $\nabla\times(-\nabla V) = 0$ 이고 $\nabla\times(-\partial\mathbf{A}/\partial t) = -\partial\mathbf{B}/\partial t$.
2. $\nabla\cdot\mathbf{A}$
3. 4 배 — 세기는 $A_0^2$ 에 비례한다.

</details>

### ② 게이지 변환 — 쿨롱 게이지와 로런츠 게이지

#### 같은 장을 주는 퍼텐셜은 무수히 많다

임의의 스칼라 함수 $\lambda(\mathbf{r}, t)$ 로

$$
\mathbf{A}' = \mathbf{A} + \nabla\lambda, \qquad V' = V - \frac{\partial\lambda}{\partial t}
$$

로 바꾸면 $\nabla\times\mathbf{A}' = \nabla\times\mathbf{A}$ 이고, $-\nabla V' - \partial\mathbf{A}'/\partial t = -\nabla V + \nabla\dot\lambda - \partial\mathbf{A}/\partial t - \nabla\dot\lambda$ 로 전기장도 그대로이다. 이것이 **게이지 변환(gauge transformation)** 이다. 정자기학에서는 $\mathbf{A}$ 만 바뀌었지만, 시간에 따라 변하는 장에서는 $\mathbf{A}$ 를 바꾼 대가로 $V$ 도 함께 바꿔야 한다. 역으로 같은 장을 주는 두 퍼텐셜 쌍은 언제나 이런 $\lambda$ 로 이어진다. 이 자유를 써서 $\nabla\cdot\mathbf{A}$ 를 마음대로 정할 수 있다.

#### 쿨롱 게이지 $\nabla\cdot\mathbf{A} = 0$

전자기학 4 의 선택이다. 첫 방정식이 푸아송 방정식이 된다.

$$
\nabla^2V = -\frac{\rho}{\varepsilon_0} \quad\Longrightarrow\quad V(\mathbf{r}, t) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}', t)}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'
$$

전위는 **같은 시각** $t$ 의 전하 분포로 정해진다. 멀리서 전하를 움직이면 $V$ 가 그 순간 온 우주에서 바뀐다. 이것이 인과율에 어긋나지 않는 까닭은 $V$ 가 측정량이 아니기 때문이다. 둘째 방정식에는 $\nabla(\partial V/\partial t)$ 가 남아 $\mathbf{A}$ 의 원천 노릇을 하고, $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 에서 순간적인 부분이 정확히 상쇄되어 관측되는 장은 빛의 속력으로 전해진다. 쿨롱 게이지는 원천이 없거나 느리게 움직이는 문제(원자 물리, 양자 광학)에서 편하다.

#### 로런츠 게이지 $\nabla\cdot\mathbf{A} + \dfrac{1}{c^2}\dfrac{\partial V}{\partial t} = 0$

둘째 방정식의 괄호를 0으로 두는 선택이다. 그러면 첫 방정식의 $\partial(\nabla\cdot\mathbf{A})/\partial t$ 도 $-c^{-2}\partial^2V/\partial t^2$ 가 되어, 두 방정식이 **똑같은 꼴**로 갈라진다. 달랑베르 연산자 $\Box^2 \equiv \nabla^2 - \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}$ 를 쓰면

$$
\Box^2V = -\frac{\rho}{\varepsilon_0}, \qquad \Box^2\mathbf{A} = -\mu_0\mathbf{J}
$$

네 성분 모두 원천이 있는 파동 방정식(수학 도구 8 의 파동 방정식에 원천을 더한 것)을 따른다. $V$ 와 $\mathbf{A}$ 가 같은 대접을 받는다는 것은 둘이 상대성 이론에서 하나의 4-벡터로 묶인다는 신호이다(「전자기학 10」). 이 단원은 앞으로 로런츠 게이지를 쓴다(덴마크의 로렌즈(Lorenz)가 먼저 썼으므로 '로렌즈 게이지'라고도 한다).

로런츠 게이지를 만족하는 퍼텐셜은 언제나 찾을 수 있다. 주어진 퍼텐셜이 $\nabla\cdot\mathbf{A} + c^{-2}\dot{V} = f$ 이면 $\Box^2\lambda = -f$ 를 푸는 $\lambda$ 로 게이지 변환하면 된다. 그러고도 $\Box^2\lambda = 0$ 인 $\lambda$ 만큼의 자유가 남는다.

| 게이지 | 조건 | $V$ 의 방정식 | 쓰임 |
|---|---|---|---|
| 쿨롱 | $\nabla\cdot\mathbf{A} = 0$ | $\nabla^2V = -\rho/\varepsilon_0$ (순간적) | 정자기학, 원자·양자 광학 |
| 로런츠 | $\nabla\cdot\mathbf{A} + c^{-2}\dot{V} = 0$ | $\Box^2V = -\rho/\varepsilon_0$ (지연) | 복사, 상대성 이론 |
| 시간 게이지 | $V = 0$ | (없음) | 평면파(예제 1), 플라스마 |

#### 예제 2 — 정지한 점전하를 $V = 0$ 으로 쓰기

원점에 정지한 점전하의 $V = q/(4\pi\varepsilon_0r)$, $\mathbf{A} = 0$ 을 게이지 변환해 $V' = 0$ 으로 만드시오. (1) $\lambda$ 와 $\mathbf{A}'$ 을 구하시오. (2) 새 퍼텐셜에서 장을 계산해 확인하시오. (3) 새 퍼텐셜은 로런츠 게이지를 만족하는가?

**풀이**
(1) $V' = V - \partial\lambda/\partial t = 0$ 이려면 $\lambda = \dfrac{qt}{4\pi\varepsilon_0r}$ (더할 수 있는 시간 무관 함수는 0으로 둔다). $\mathbf{A}' = \nabla\lambda = -\dfrac{qt}{4\pi\varepsilon_0r^2}\hat{\mathbf{r}}$.
(2) $\mathbf{E} = -\partial\mathbf{A}'/\partial t = \dfrac{q}{4\pi\varepsilon_0r^2}\hat{\mathbf{r}}$ ✓. $\mathbf{A}'$ 은 지름 방향이고 $r$ 에만 의존하므로 $\nabla\times\mathbf{A}' = 0$ ✓.
(3) $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$ (전자기학 1)이므로 $\nabla\cdot\mathbf{A}' + c^{-2}\dot{V}' = -qt\,\delta^3(\mathbf{r})/\varepsilon_0$ 이다. 원점에서 0이 아니므로 로런츠 게이지가 아니다.

**점검** 시간이 지날수록 커지는 $\mathbf{A}'$ 이 정적인 전기장을 만든다. 퍼텐셜이 시간에 따라 변한다고 해서 물리가 변하는 것은 아니다. 게이지를 고르는 기준은 계산의 편리함뿐이다.

#### ✔ 바로 확인

1. (O/X) 게이지 변환을 하면 전기장은 변하지 않지만 자기장은 변할 수 있다.
2. 빈칸: 로런츠 게이지에서 $V$ 와 $\mathbf{A}$ 의 각 성분은 원천이 있는 (    ) 방정식을 따른다.
3. 쿨롱 게이지에서 $V$ 가 순간적으로 변하는데도 인과율이 깨지지 않는 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 두 장 모두 변하지 않는다.
2. 파동(달랑베르)
3. $V$ 는 관측량이 아니고, 관측되는 $\mathbf{E}$ 에서는 $\mathbf{A}$ 의 기여가 순간적인 부분을 상쇄해 장의 변화가 빛의 속력으로 전해지기 때문이다.

</details>

### ③ 지연 퍼텐셜

#### 그린 함수에서 바로

로런츠 게이지의 방정식은 수학 도구 10 ⑧ 에서 푼 꼴 $(\nabla^2 - c^{-2}\partial_t^2)\psi = -s$ 이다(그 단원의 부호 약속: 파동 방정식의 그린 함수는 $-\delta$ 를 원천으로 둔다). 거기서 얻은 지연 그린 함수 $G = \delta(t - R/c)/4\pi R$ 을 겹치면 $s = \rho/\varepsilon_0$, $s = \mu_0J_i$ 에 대해

$$
\begin{aligned}
V(\mathbf{r}, t) &= \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}', t_r)}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau' \\
\mathbf{A}(\mathbf{r}, t) &= \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}', t_r)}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'
\end{aligned}
$$

이다. 여기서 **지연 시각(retarded time)** 은

$$
t_r = t - \frac{\lvert\mathbf{r}-\mathbf{r}'\rvert}{c}
$$

이다. 정전기의 쿨롱 적분, 정자기의 $\mathbf{A}$ 적분과 모양이 같고, 원천을 '지금'이 아니라 빛이 $\mathbf{r}'$ 에서 $\mathbf{r}$ 까지 오는 시간만큼 **앞선 과거**에서 읽는다는 점만 다르다. 이것이 **지연 퍼텐셜(retarded potential)** 이다. 원천 점마다 지연이 다르므로, 관측점은 같은 순간이 아니라 '자기를 향해 수렴하는 빛의 구면'이 지나간 시각들의 원천을 모아 본다.

<!-- 그림 요청: 지연 시각의 기하. 왼쪽: 원천 분포(회색 얼룩)와 관측점 r(검은 점). 관측점을 중심으로 반지름이 줄어드는 동심원 3개(과거 광원뿔의 단면, 화살표로 관측점을 향해 수렴)를 그리고, 원천 안의 두 점 r'₁, r'₂ 에 각각 "t_r = t − |r − r'₁|/c", "t_r = t − |r − r'₂|/c" 라벨. 오른쪽: 시공간 도표(가로축 x, 세로축 ct), 관측 사건 (x, ct) 에서 아래로 그은 45° 의 과거 광원뿔 두 선과, 원천의 세계선(세로선)이 광원뿔과 만나는 점을 '지연 사건'으로 표시. -->

#### 지연 퍼텐셜이 정말 해인가

미분 연산자가 $t_r$ 을 통해서도 $\mathbf{r}$ 에 의존하므로 대입해 확인하는 것은 조심해야 한다. 그린 함수로 얻었으니 해인 것은 보장되고, 남은 질문은 이 해가 **로런츠 게이지 조건**을 만족하는가이다. $\nabla\cdot\mathbf{A}$ 를 계산할 때 $\mathbf{J}(\mathbf{r}', t_r)$ 의 미분을 $\nabla'$ 으로 옮기고 부분 적분하면 $\nabla'\cdot\mathbf{J} + \partial\rho/\partial t$ 가 나타나는데, 연속 방정식(전자기학 7) 때문에 이것이 0이다. 곧 **전하 보존이 지연 퍼텐셜을 로런츠 게이지에 붙들어 둔다.** 반대로 전하가 보존되지 않는 '원천'(예: 갑자기 나타나는 점전하)을 넣으면 맥스웰 방정식 자체가 모순이 된다.

> [!WARNING]
> 같은 방식으로 장을 '지연시켜' $\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}', t_r)\,\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}d\tau'$ 로 쓰면 **틀린다**. 지연 퍼텐셜을 미분하면 $t_r$ 의 미분에서 $\dot\rho$, $\dot{\mathbf{J}}$ 를 담은 항이 더 나온다(이 항들을 모두 적은 것을 제피메코 식이라 한다). 그 추가 항이 $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 로 줄어드는 복사장이다. 퍼텐셜은 단순히 지연시켜도 되지만 장은 그렇지 않다.

정적인 원천이면 $t_r$ 이 의미를 잃어 정전기·정자기의 결과로 돌아가고, 원천이 천천히 변해 원천 크기를 빛이 지나는 시간 동안 거의 변하지 않으면 지연을 무시한 준정적 근사(전자기학 6)가 된다.

#### 예제 3 — 갑자기 켠 면전류

$xy$ 평면 전체에 면전류 $\mathbf{K} = K_0\,\Theta(t)\,\hat{\mathbf{x}}$ 가 $t = 0$ 에 갑자기 흐르기 시작한다($\Theta$ 는 계단 함수). (1) 지연 퍼텐셜로 $\mathbf{A}(z, t)$ 를 구하시오. (2) $\mathbf{E}$, $\mathbf{B}$ 를 구하시오. (3) $K_0 = 10\ \mathrm{A/m}$ 일 때 장의 크기와, 면전류에 단위 넓이당 공급해야 하는 일률을 구하시오.

**풀이**
(1) 평면 위 전하 밀도는 0 이므로 $V = 0$. 관측점 $(0, 0, z)$ 에서 반지름 $s$ 인 고리까지 거리는 $R = \sqrt{s^2 + z^2}$ 이고, 그 고리의 전류가 '켜져 보이는' 조건은 $t - R/c > 0$, 곧 $s < \sqrt{c^2t^2 - z^2}$ 이다.

$$
\begin{aligned}
\mathbf{A} &= \frac{\mu_0K_0}{4\pi}\hat{\mathbf{x}}\int_0^{\sqrt{c^2t^2 - z^2}}\frac{2\pi s\,ds}{\sqrt{s^2 + z^2}} \\
&= \frac{\mu_0K_0}{2}\left(ct - \lvert z\rvert\right)\hat{\mathbf{x}} \qquad (ct > \lvert z\rvert)
\end{aligned}
$$

$ct < \lvert z\rvert$ 에서는 $\mathbf{A} = 0$ 이다.
(2) $ct > \lvert z\rvert$ 에서 $\mathbf{E} = -\partial\mathbf{A}/\partial t = -\dfrac{\mu_0cK_0}{2}\hat{\mathbf{x}}$, $\mathbf{B} = \dfrac{\partial A_x}{\partial z}\hat{\mathbf{y}} = \mp\dfrac{\mu_0K_0}{2}\hat{\mathbf{y}}$ ($z \gtrless 0$). 장은 면에서 양쪽으로 속력 $c$ 로 퍼져 나가는 앞면 뒤에만 있다.
(3) $E = \tfrac12\mu_0cK_0 = (188.4\ \Omega)(10\ \mathrm{A/m}) = 1.88\times10^3\ \mathrm{V/m}$, $B = \tfrac12\mu_0K_0 = 6.28\times10^{-6}\ \mathrm{T}$. 전기장이 전류와 반대 방향이므로 전원은 전류를 밀며 $\lvert\mathbf{E}\cdot\mathbf{K}\rvert = \tfrac12\mu_0cK_0^2 = 1.88\times10^4\ \mathrm{W/m^2}$ 의 일률을 공급해야 한다.

**점검** $z > 0$ 쪽 $\mathbf{S} = \mathbf{E}\times\mathbf{B}/\mu_0 = (-\hat{\mathbf{x}})\times(-\hat{\mathbf{y}})\,EB/\mu_0 = +\hat{\mathbf{z}}\,(9.42\times10^3\ \mathrm{W/m^2})$ 로 면에서 멀어지고, 양쪽을 더하면 공급 일률과 같다 ✓. 정자기학의 면전류 장 $B = \mu_0K/2$ 가 앞면 뒤에서 그대로 재현되지만, 그와 함께 **영원히 남는 전기장**이 있다. 무한 평면 전류는 양쪽으로 평면파를 끝없이 내보내며, $E/K = \mu_0c/2 = Z_0/2$ 가 이 '평면 안테나'의 복사 저항(단위 정사각형당)이다.

<!-- 그림 요청: 예제 3 의 장. 가로축 z(−2ct₀ ~ +2ct₀), 세로축 장의 크기. 시각 t₀ 에서 E_x 는 |z| < ct₀ 에서 −μ₀cK₀/2 인 평평한 고원, 바깥에서 0(계단 모양). B_y 는 0 < z < ct₀ 에서 −μ₀K₀/2, −ct₀ < z < 0 에서 +μ₀K₀/2(부호가 바뀌는 계단). z = ±ct₀ 의 앞면에 "속력 c 로 진행" 화살표, 위쪽에 xy 평면의 면전류 K(+x 방향 화살표)를 단면으로 표시. -->

#### ✔ 바로 확인

1. 관측점에서 10 m 떨어진 원천 요소의 지연은 몇 ns 인가?
2. (O/X) 쿨롱 법칙의 $\rho(\mathbf{r}')$ 를 $\rho(\mathbf{r}', t_r)$ 로 바꾸기만 하면 시간에 따라 변하는 전기장을 얻는다.
3. 빈칸: 지연 퍼텐셜이 로런츠 게이지를 만족하는 것은 (    ) 방정식 덕분이다.

<details>
<summary>정답</summary>

1. $10/2.998\times10^8 = 33.4\ \mathrm{ns}$
2. X — 퍼텐셜에서는 맞지만 장에서는 $\dot\rho$, $\dot{\mathbf{J}}$ 항이 빠져 틀린다.
3. 연속(전하 보존)

</details>

