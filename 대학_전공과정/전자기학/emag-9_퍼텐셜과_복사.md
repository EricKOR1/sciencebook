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
\begin{aligned}
&\nabla^2V = -\frac{\rho}{\varepsilon_0} \\
&\Longrightarrow\ V(\mathbf{r}, t) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}', t)}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'
\end{aligned}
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
> 같은 방식으로 장을 '지연시켜' $\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}', t_r)\,\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}d\tau'$ 로 쓰면 **틀린다**. 지연 퍼텐셜을 미분하면 $t_r$ 의 미분에서 $\dot\rho$, $\dot{\mathbf{J}}$ 를 담은 항이 더 나온다(이 항들을 모두 적은 것을 제피멘코(Jefimenko) 식이라 한다). 그 추가 항이 $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 로 줄어드는 복사장이다. 퍼텐셜은 단순히 지연시켜도 되지만 장은 그렇지 않다.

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

### ④ 움직이는 점전하 — 리에나르–비헤르트 퍼텐셜

전하 $q$ 가 궤적 $\mathbf{w}(t)$ 를 따라 움직인다(속도 $\mathbf{v} = \dot{\mathbf{w}}$, $\boldsymbol{\beta} = \mathbf{v}/c$). 관측점 $\mathbf{r}$ 에서 시각 $t$ 에 '보이는' 전하의 위치는 빛이 출발한 **지연 위치** $\mathbf{r}' = \mathbf{w}(t_r)$ 이고, $t_r$ 은

$$
c\,(t - t_r) = \lvert\mathbf{r} - \mathbf{w}(t_r)\rvert
$$

로 정해진다. 전하가 빛보다 느리면($v < c$) 이 식의 근은 **하나뿐**이다. 왼쪽은 $t_r$ 이 줄면 기울기 $c$ 로 커지고, 오른쪽은 그보다 느리게($v$ 이하로) 변하기 때문이다. 관측자는 매 순간 전하를 딱 한 곳에서만 본다. 이 소절에서 $\hat{\mathbf{n}} = (\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 는 지연 위치에서 관측점을 향하는 단위 벡터이고, 모든 양($\mathbf{r}'$, $\boldsymbol{\beta}$)은 $t_r$ 에서 잰다.

#### 유도 — 델타 함수의 기울기 인수

점전하의 밀도 $\rho(\mathbf{r}', t') = q\,\delta^3(\mathbf{r}' - \mathbf{w}(t'))$ 를 지연 퍼텐셜에 넣는다. 지연 조건을 시간 델타 함수로 따로 떼어 쓰면

$$
\begin{aligned}
V &= \frac{1}{4\pi\varepsilon_0}\int\!\!\int\frac{\rho(\mathbf{r}', t')}{\lvert\mathbf{r}-\mathbf{r}'\rvert} \\
&\qquad\times\delta\!\left(t' - t + \frac{\lvert\mathbf{r}-\mathbf{r}'\rvert}{c}\right)d\tau'\,dt' \\
&= \frac{q}{4\pi\varepsilon_0}\int\frac{\delta\big(f(t')\big)}{\lvert\mathbf{r} - \mathbf{w}(t')\rvert}\,dt'
\end{aligned}
$$

이다. 둘째 줄은 공간 적분을 먼저 해서 $\mathbf{r}' \to \mathbf{w}(t')$ 로 바꾼 것이고, $f(t') = t' - t + \lvert\mathbf{r} - \mathbf{w}(t')\rvert/c$ 이다. $f$ 의 근은 $t_r$ 하나이며 기울기는

$$
f'(t_r) = 1 + \frac{1}{c}\frac{d}{dt'}\lvert\mathbf{r}-\mathbf{w}\rvert = 1 - \hat{\mathbf{n}}\cdot\boldsymbol{\beta} \equiv \kappa
$$

이다($\lvert\mathbf{r}-\mathbf{w}\rvert$ 의 시간 변화율은 $-\hat{\mathbf{n}}\cdot\mathbf{v}$). 디딤돌 1 에 따라

$$
\boxed{\;
\begin{aligned}
V(\mathbf{r}, t) &= \frac{q}{4\pi\varepsilon_0}\,\frac{1}{\kappa\,\lvert\mathbf{r}-\mathbf{r}'\rvert} \\
\mathbf{A}(\mathbf{r}, t) &= \frac{\mathbf{v}}{c^2}\,V(\mathbf{r}, t)
\end{aligned}\;}
$$

이다($\mathbf{J} = \rho\mathbf{v}$ 이므로 $\mathbf{A}$ 는 같은 계산에 $\mu_0\mathbf{v}$ 가 곱해진다). 이것이 **리에나르–비헤르트 퍼텐셜(Liénard–Wiechert potential)** 이다.

#### 인수 $\kappa$ 의 뜻

$\kappa = 1 - \hat{\mathbf{n}}\cdot\boldsymbol{\beta}$ 는 상대론적 효과가 아니라 **기하학적** 효과이다. 크기가 있는 전하 덩어리가 관측자를 향해 다가오면, 수렴하는 빛 구면이 덩어리의 뒤쪽을 지날 때와 앞쪽을 지날 때 사이에 덩어리가 앞으로 움직이므로, 구면이 덩어리를 '쓸고 지나가는' 시간이 길어져 실제보다 큰 부피를 보게 된다. 그 비율이 $1/\kappa$ 이다. 다가오는 전하($\hat{\mathbf{n}}\cdot\boldsymbol{\beta} > 0$)의 퍼텐셜은 커지고 멀어지는 전하는 작아진다. 점전하의 극한을 취해도 이 인수는 남는다.

<!-- 그림 요청: 리에나르–비헤르트 기하. x 축을 따라 +x 방향으로 움직이는 전하의 궤적(점선)과 세 위치: 지연 위치 r' = w(t_r)(속이 빈 원), 현재 위치 w(t)(속이 찬 원), 그 사이 거리 v(t − t_r) 표시. 관측점 r(별표)과 지연 위치를 잇는 선분에 "|r − r'| = c(t − t_r)", 단위 벡터 n̂ 화살표, 속도 β 화살표, n̂ 와 β 사이 각 표시. 관측점과 현재 위치를 잇는 점선도 그린다. -->

#### 예제 4 — 지나가는 전하의 지연 위치와 퍼텐셜

양성자가 $\beta = 0.60$ 으로 $x$ 축을 따라 움직이며 $t = 0$ 에 원점을 지난다. 관측점은 $(0, d, 0)$, $d = 3.0\ \mathrm{cm}$ 이다. (1) $t = 0$ 에 관측점이 '보는' 지연 시각과 지연 위치를 구하시오. (2) $\kappa$ 와 $V$ 를 구하고 정지한 양성자의 전위와 비교하시오. (3) $\mathbf{A}$ 를 구하시오.

**풀이**
(1) $c(0 - t_r) = \sqrt{(vt_r)^2 + d^2}$ 를 제곱하면 $c^2t_r^2(1 - \beta^2) = d^2$, $t_r = -\gamma d/c$ ($\gamma = 1.25$). $t_r = -1.25\times0.030/2.998\times10^8 = -1.25\times10^{-10}\ \mathrm{s}$, 지연 위치 $x' = vt_r = -\beta\gamma d = -0.75d = -2.25\ \mathrm{cm}$.
(2) $\lvert\mathbf{r}-\mathbf{r}'\rvert = \sqrt{(0.75d)^2 + d^2} = 1.25d$, $\hat{\mathbf{n}} = (0.60, 0.80, 0)$, $\hat{\mathbf{n}}\cdot\boldsymbol{\beta} = 0.36$, $\kappa = 0.64$. $\kappa\lvert\mathbf{r}-\mathbf{r}'\rvert = 0.80d$ 이므로

$$
\begin{aligned}
V &= \frac{e}{4\pi\varepsilon_0(0.80d)} = \gamma\,\frac{e}{4\pi\varepsilon_0d} \\
&= 6.0\times10^{-8}\ \mathrm{V}
\end{aligned}
$$

정지한 양성자($4.8\times10^{-8}\ \mathrm{V}$)의 $\gamma = 1.25$ 배이다.
(3) $\mathbf{A} = (\mathbf{v}/c^2)V = (\beta V/c)\hat{\mathbf{x}} = 1.2\times10^{-16}\ \mathrm{V\cdot s/m}\ \hat{\mathbf{x}}$.

**점검** $\beta \to 0$ 이면 $t_r \to -d/c$, $V \to e/(4\pi\varepsilon_0 d)$ 로 쿨롱 전위 ✓. 지연 거리는 $d$ 보다 길지만($1.25d$) 다가오는 전하의 $\kappa < 1$ 이 그것을 넘어서서 결과는 오히려 커졌다.

#### ✔ 바로 확인

1. (O/X) 빛보다 느린 전하는 한 관측점에서 매 순간 두 곳 이상에 보일 수 있다.
2. 관측점에서 정면으로 멀어지는($\hat{\mathbf{n}}\cdot\boldsymbol{\beta} = -\beta$) 전하의 $\kappa$ 는?
3. 리에나르–비헤르트의 $\mathbf{A}$ 와 $V$ 의 관계를 쓰시오.

<details>
<summary>정답</summary>

1. X — $v < c$ 이면 지연 조건의 근이 하나뿐이다.
2. $1 + \beta$ — 퍼텐셜이 정지 전하보다 작아진다.
3. $\mathbf{A} = \mathbf{v}V/c^2$ ($\mathbf{v}$ 는 지연 시각의 속도)

</details>

### ⑤ 움직이는 점전하의 장 — 속도장과 가속도장

#### 미분의 뼈대

$\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 를 계산할 때 어려운 점은 $V$, $\mathbf{A}$ 가 $\mathbf{r}$, $t$ 에 직접 의존할 뿐 아니라 $t_r(\mathbf{r}, t)$ 를 통해서도 의존한다는 것이다. 필요한 미분 두 개는 지연 조건 $c(t - t_r) = \lvert\mathbf{r} - \mathbf{w}(t_r)\rvert$ 를 미분해 얻는다.

- $t$ 로 미분: $c(1 - \partial_tt_r) = -\hat{\mathbf{n}}\cdot\mathbf{v}\,\partial_tt_r$ 이므로 $\dfrac{\partial t_r}{\partial t} = \dfrac{1}{\kappa}$.
- 기울기: $-c\nabla t_r = \hat{\mathbf{n}} - (\hat{\mathbf{n}}\cdot\mathbf{v})\nabla t_r$ 이므로 $\nabla t_r = -\dfrac{\hat{\mathbf{n}}}{c\kappa}$.

첫 식은 '관측 시간 $dt$ 동안 원천 시간은 $dt/\kappa$ 흐른다'는 뜻으로, 다가오는 원천의 변화가 압축되어 보이는 도플러 효과의 근원이다.

이제 분모를 $s \equiv \kappa\lvert\mathbf{r}-\mathbf{r}'\rvert = \lvert\mathbf{r}-\mathbf{r}'\rvert - (\mathbf{r}-\mathbf{r}')\cdot\boldsymbol{\beta}$ 로 줄여 쓰면 $V = q/4\pi\varepsilon_0s$, $\mathbf{A} = \mathbf{v}V/c^2$ 이다. 두 식과 연쇄 법칙에서 $\nabla\lvert\mathbf{r}-\mathbf{r}'\rvert = -c\nabla t_r = \hat{\mathbf{n}}/\kappa$, $\partial_t\lvert\mathbf{r}-\mathbf{r}'\rvert = c(1 - 1/\kappa)$, $\partial_t\mathbf{v}(t_r) = \mathbf{a}/\kappa$ 이고, $(\mathbf{r}-\mathbf{r}')\cdot\boldsymbol{\beta}$ 를 미분할 때 $\boldsymbol{\beta}(t_r)$ 의 미분에서 $\mathbf{a}$ 가 들어온다. $\eta \equiv (\mathbf{r}-\mathbf{r}')\cdot\mathbf{a}/c^2$ 로 두고 정리하면

$$
\begin{aligned}
\nabla s &= \frac{(1 - \beta^2 + \eta)\,\hat{\mathbf{n}} - \kappa\boldsymbol{\beta}}{\kappa} \\
\frac{1}{c}\frac{\partial s}{\partial t} &= \frac{\beta^2 - \hat{\mathbf{n}}\cdot\boldsymbol{\beta} - \eta}{\kappa}
\end{aligned}
$$

이다. $-\nabla V = q\nabla s/4\pi\varepsilon_0s^2$ 와 $-\partial_t\mathbf{A} = \dfrac{q}{4\pi\varepsilon_0s^2}\Big[\boldsymbol{\beta}\,\dfrac{1}{c}\dfrac{\partial s}{\partial t} - \dfrac{s\,\mathbf{a}}{c^2\kappa}\Big]$ 를 더하면, $-\kappa\boldsymbol{\beta} - (\hat{\mathbf{n}}\cdot\boldsymbol{\beta})\boldsymbol{\beta} = -\boldsymbol{\beta}$ 덕분에 괄호가 $(\hat{\mathbf{n}} - \boldsymbol{\beta})$ 로 묶인다.

$$
\begin{aligned}
\mathbf{E} &= \frac{q}{4\pi\varepsilon_0\kappa s^2}\Big[(1 - \beta^2)(\hat{\mathbf{n}} - \boldsymbol{\beta}) \\
&\quad + \frac{\lvert\mathbf{r}-\mathbf{r}'\rvert}{c^2}\big\{(\hat{\mathbf{n}}\cdot\mathbf{a})(\hat{\mathbf{n}} - \boldsymbol{\beta}) - \kappa\,\mathbf{a}\big\}\Big]
\end{aligned}
$$

중괄호는 BAC−CAB 항등식으로 $\hat{\mathbf{n}}\times\big((\hat{\mathbf{n}} - \boldsymbol{\beta})\times\mathbf{a}\big)$ 와 같고($\hat{\mathbf{n}}\cdot(\hat{\mathbf{n}} - \boldsymbol{\beta}) = \kappa$), $s^2 = \kappa^2\lvert\mathbf{r}-\mathbf{r}'\rvert^2$ 이므로 다음 결과에 이른다.

$$
\begin{aligned}
\mathbf{E} &= \frac{q}{4\pi\varepsilon_0}\left[\frac{(\hat{\mathbf{n}} - \boldsymbol{\beta})(1 - \beta^2)}{\kappa^3\lvert\mathbf{r}-\mathbf{r}'\rvert^2}\right. \\
&\qquad\left. + \frac{\hat{\mathbf{n}}\times\big((\hat{\mathbf{n}} - \boldsymbol{\beta})\times\dot{\boldsymbol{\beta}}\big)}{c\,\kappa^3\lvert\mathbf{r}-\mathbf{r}'\rvert}\right]_{t_r} \\
\mathbf{B} &= \frac{1}{c}\,\hat{\mathbf{n}}\times\mathbf{E}
\end{aligned}
$$

($\dot{\boldsymbol{\beta}} = \mathbf{a}/c$.) 자기장은 언제나 지연 방향 $\hat{\mathbf{n}}$ 과 전기장에 수직이다. 이 식을 임의의 궤적에서 퍼텐셜의 수치 미분과 비교해 보면 유효 숫자 여섯 자리까지 일치한다(탐구 활동 A 의 '생각해 보기').

#### 두 부분 — 거리 의존이 다르다

| | 첫째 항: **속도장** | 둘째 항: **가속도장** |
|---|---|---|
| 무엇에 의존 | $\boldsymbol{\beta}$ 만 | $\dot{\boldsymbol{\beta}}$ 에 비례 |
| 거리 의존 | $1/\lvert\mathbf{r}-\mathbf{r}'\rvert^2$ | $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ |
| 방향 | $\hat{\mathbf{n}} - \boldsymbol{\beta}$ | $\hat{\mathbf{n}}$ 에 수직(가로) |
| 정지 극한 | 쿨롱 장 | 0 |

반지름 $R$ 인 큰 구면을 지나는 에너지 선속 $\oint\mathbf{S}\cdot d\mathbf{a} \sim R^2\cdot E^2$ 을 생각하자. 속도장끼리의 곱은 $R^2/R^4 \to 0$, 속도장과 가속도장의 곱도 $R^2/R^3 \to 0$ 이다. **가속도장끼리의 곱만** $R^2/R^2$ 로 거리에 무관한 값이 남는다. 무한히 먼 곳까지 빠져나가 돌아오지 않는 에너지, 곧 **복사(radiation)** 는 가속도장에서만 나온다. 등속 운동하는 전하는 복사하지 않는다. 등속 운동하는 전하는 정지한 기준틀로 옮겨 보면 쿨롱 장만 있으므로 당연한 결론이다.

#### 등속 운동하는 전하의 장 — 결과와 뜻

$\dot{\boldsymbol{\beta}} = 0$ 이면 속도장만 남는다. $\hat{\mathbf{n}} - \boldsymbol{\beta}$ 에 $\lvert\mathbf{r}-\mathbf{r}'\rvert$ 를 곱하면 $(\mathbf{r} - \mathbf{r}') - \mathbf{v}(t - t_r) = \mathbf{r} - \mathbf{w}(t)$, 곧 **현재 위치**에서 관측점으로 가는 벡터 $\mathbf{R}_0$ 이다. 지연 위치로 계산했는데 장은 전하가 '지금' 있는 곳에서 곧게 뻗어 나온다. 이를 현재 위치로 정리한 결과는

$$
\mathbf{E} = \frac{q}{4\pi\varepsilon_0}\,\frac{1 - \beta^2}{\left(1 - \beta^2\sin^2\psi\right)^{3/2}}\,\frac{\hat{\mathbf{R}}_0}{R_0^2}
$$

이다($\psi$ 는 $\mathbf{R}_0$ 과 $\mathbf{v}$ 사이의 각). 진행 방향($\psi = 0$)에서는 쿨롱 장의 $1/\gamma^2$ 배로 약해지고, 옆($\psi = 90^\circ$)에서는 $\gamma$ 배로 세진다. 빠른 전하의 장선은 진행 방향에 수직인 얇은 원반으로 납작해진다. 이 결과를 로런츠 변환으로 다시 얻고 자기장 $\mathbf{B} = \mathbf{v}\times\mathbf{E}/c^2$ 의 상대론적 뜻을 밝히는 일은 「전자기학 10」에서 한다.

<!-- 그림 요청: 등속 운동하는 양전하의 전기장선(현재 위치에서 곧게 뻗는 지름 방향 선 16개). 세 패널: β = 0(고르게 퍼짐), β = 0.6, β = 0.9. 장선의 밀도는 각 ψ 방향의 장 세기 (1 − β²)/(1 − β² sin²ψ)^{3/2} 에 비례하도록 배치(β = 0.9 에서 진행 방향 ±x 근처는 매우 성기고 ψ = 90° 근처에 몰림). 각 패널 아래에 "앞쪽: 1/γ², 옆: γ" 의 값(β=0.6: 0.64, 1.25 / β=0.9: 0.19, 2.29)을 적고 속도 화살표를 +x 로. -->

#### 장선의 꺾임 — 복사를 눈으로 보기

등속으로 움직이던 전하가 시각 0 부터 짧은 시간 $\Delta t$ 동안 감속해 멈췄다고 하자. 시각 $T$ 에 반지름 $c(T - \Delta t)$ 안쪽에는 '멈췄다'는 소식이 도착해 장선이 정지한 위치에서 뻗어 나온다. 반지름 $cT$ 바깥은 아직 소식이 닿지 않아 장선이 '계속 움직였다면 있었을' 위치에서 뻗는다. 장선은 끊어질 수 없으므로(가우스 법칙) 두 구면 사이의 두께 $c\Delta t$ 인 껍질에서 장선이 옆으로 **꺾인다**. 꺾인 부분의 가로 성분은 껍질이 커질수록 지름 성분보다 천천히 줄어($1/r$ 대 $1/r^2$) 먼 곳에서는 장이 거의 가로가 된다. 이 바깥으로 퍼지는 가로 장의 껍질이 복사 펄스이다. ⑧에서 이 그림을 정량화하면 라머 공식이 나온다.

<!-- 그림 요청: 장선 꺾임(톰슨 그림). 처음에 +x 로 v = 0.5c 로 움직이던 양전하가 원점 근처에서 짧은 시간 Δt 에 멈춘 뒤 시각 T 의 모습. 정지 위치 O 를 중심으로 반지름 c(T − Δt) 인 안쪽 원(점선)과, '계속 움직였다면 있었을 위치' O′(x = vT, 속이 빈 원)을 중심으로 하는 반지름 cT 의 바깥 원(점선). 안쪽 원 안에서는 O 에서 뻗는 지름 방향 장선 12개, 바깥 원 밖에서는 O′ 에서 뻗는 장선(β=0.5 로 약간 납작), 두 원 사이 껍질에서 같은 번호의 장선을 이어 옆으로 크게 꺾인 선분. 껍질에 "두께 cΔt, 가로 장 ∝ 1/r" 라벨. -->

<!-- 시뮬레이션 요청: 가속 전하의 장선 꺾임과 복사(2D, 애니메이션). 전하 하나의 운동을 세 가지 중에서 고른다 — (가) 정지 → 짧은 시간 Δt 에 속도 v 까지 가속, (나) 속도 v 로 운동 → Δt 동안 감속해 정지, (다) x 축 위 사인 진동(진폭 A, 주기 T). 조작 변수: v/c(0 ~ 0.9), Δt(0.05 ~ 1, 화면 시간 단위), 진동 진폭과 주기, 장선 개수(8 ~ 32), 재생 속도. 보여 줄 것: 매 순간 장선(지연 위치 기준으로 계산한 리에나르–비헤르트 전기장을 따라 그린 선), 바깥으로 속력 c 로 퍼지는 꺾임 껍질, 화면의 한 탐침 점에서 E 의 지름 성분과 가로 성분의 시간 그래프(가로 성분이 1/r, 지름 성분이 1/r² 로 줄어듦을 탐침 거리 슬라이더로 비교). 진동 모드에서는 쌍극자 복사처럼 진동 축 방향으로 꺾임이 생기지 않음을 확인할 수 있게 한다. -->

#### 예제 5 — 빠른 양성자 옆을 지나는 전기장

(1) 예제 4 에서 $t = 0$ 의 속도장 방향이 현재 위치(원점)에서 관측점을 향함을 확인하고, 크기를 구하시오. (2) $\beta = 0.99$ 인 양성자의 장은 진행 방향과 옆에서 각각 쿨롱 장의 몇 배인가? (3) 옆 방향 장이 그 최대값의 절반 이상인 각 범위를 어림하시오.

**풀이**
(1) $\hat{\mathbf{n}} - \boldsymbol{\beta} = (0.60 - 0.60,\ 0.80) = (0, 0.80)$ 으로 $+y$, 곧 원점에서 관측점 쪽이다 ✓. 크기는 $\dfrac{e}{4\pi\varepsilon_0}\dfrac{0.80\times0.64}{0.64^3(1.25d)^2} = 1.25\,\dfrac{e}{4\pi\varepsilon_0d^2}$, 곧 $\gamma$ 배이다(위 공식에서 $\psi = 90^\circ$).
(2) $\gamma = 1/\sqrt{1 - 0.9801} = 7.09$. 옆: $\gamma = 7.09$ 배, 앞: $1/\gamma^2 = 0.0199$ 배.
(3) $(1 - \beta^2)/(1 - \beta^2\sin^2\psi)^{3/2}$ 이 $\psi = 90^\circ$ 값의 절반이 되는 각을 수치로 풀면 $\psi = 90^\circ \pm 6.3^\circ$ 이다. 크기 어림으로는 $1/\gamma = 0.14\ \mathrm{rad} = 8^\circ$.

**점검** 장선은 폭이 약 $1/\gamma$ 인 원반에 몰린다. 고에너지 양성자가 옆을 지나는 원자에 주는 전기장은 시간 폭 약 $b/(\gamma v)$($b$: 거리)의 짧고 센 펄스이며, 이 펄스를 가상 광자의 다발로 보는 방법이 입자 물리의 '등가 광자 근사'이다.

#### ✔ 바로 확인

1. 복사를 만드는 것은 속도장인가, 가속도장인가? 그 근거가 되는 거리 의존은?
2. (O/X) 등속 운동하는 전하의 전기장은 지연 위치에서 뻗어 나온다.
3. $\beta \to 0$ 에서 가속도장의 크기는 $q$, $a$, 거리 $r$, 각 $\theta$ 로 어떻게 쓰이는가?

<details>
<summary>정답</summary>

1. 가속도장 — $1/r$ 로 줄어 $r^2E^2$ 이 거리에 무관하다.
2. X — 현재 위치에서 곧게 뻗어 나온다(지연 위치로 계산했지만 결과가 그렇다).
3. $\dfrac{qa\sin\theta}{4\pi\varepsilon_0c^2r}$ ($\theta$: $\mathbf{a}$ 와 $\hat{\mathbf{n}}$ 사이 각)

</details>

### ⑥ 전기 쌍극자 복사

#### 모형과 세 가지 근사

$z$ 축 위 $\pm d/2$ 에 놓인 두 금속 공이 가는 도선으로 이어져 있고, 전하가 $\pm q(t) = \pm q_0\cos\omega t$ 로 오간다. 쌍극자 모멘트는 $\mathbf{p}(t) = p_0\cos\omega t\,\hat{\mathbf{z}}$ ($p_0 = q_0d$), 도선의 전류는 $I(t) = \dot{q} = -q_0\omega\sin\omega t$ 이다. 다음 세 조건을 둔다.

| 근사 | 조건 | 쓰는 곳 |
|---|---|---|
| ① 원천이 작다 | $d \ll r$ | 분모의 거리를 $r$ 로 |
| ② 원천이 파장보다 작다 | $d \ll \lambda$ ($\omega d/c \ll 1$) | 위상 차이 $\omega d\cos\theta/2c$ 를 1차까지만 |
| ③ 복사 구역 | $r \gg \lambda$ ($kr \gg 1$) | $1/r$ 항만 남김(디딤돌 3) |

#### 퍼텐셜

두 전하에서 관측점까지의 거리는 디딤돌 2 로 $r \mp (d/2)\cos\theta$ 이다. 지연 퍼텐셜에서 $t_0 = t - r/c$ 로 두고 ①·②로 전개하면

$$
\begin{aligned}
V &\approx \frac{p_0\cos\theta}{4\pi\varepsilon_0r}\left[-\frac{\omega}{c}\sin\omega t_0 + \frac{1}{r}\cos\omega t_0\right]
\end{aligned}
$$

이다. $\omega \to 0$ 이면 정적 쌍극자 전위 $p_0\cos\theta/(4\pi\varepsilon_0r^2)$ 로 돌아가고, ③에서는 첫째 항만 남는다. 벡터 퍼텐셜은 도선 전류에서 오는데, 도선 길이 $d$ 가 작으므로 ①·②에서 곧바로

$$
\mathbf{A} \approx \frac{\mu_0}{4\pi r}I(t_0)\,d\,\hat{\mathbf{z}} = -\frac{\mu_0p_0\omega}{4\pi r}\sin\omega t_0\,\hat{\mathbf{z}}
$$

이다.

#### 장

③에 따라 위상($t_0 = t - r/c$)만 미분한다. $-\nabla V$ 의 지름 성분과 $-\partial\mathbf{A}/\partial t$ 의 지름 성분($\hat{\mathbf{z}} = \cos\theta\,\hat{\mathbf{r}} - \sin\theta\,\hat{\boldsymbol{\theta}}$)이 정확히 상쇄되어 가로 성분만 남는다.

$$
\begin{aligned}
\mathbf{E} &= -\frac{\mu_0p_0\omega^2}{4\pi}\,\frac{\sin\theta}{r}\,\cos\omega\!\left(t - \frac{r}{c}\right)\hat{\boldsymbol{\theta}} \\
\mathbf{B} &= -\frac{\mu_0p_0\omega^2}{4\pi c}\,\frac{\sin\theta}{r}\,\cos\omega\!\left(t - \frac{r}{c}\right)\hat{\boldsymbol{\phi}}
\end{aligned}
$$

($\mathbf{B} = \nabla\times\mathbf{A} \approx (\partial A_z/\partial r)\,\hat{\mathbf{r}}\times\hat{\mathbf{z}}$.) 지름 방향으로 나아가는 구면파이고, $\mathbf{E}\perp\mathbf{B}\perp\hat{\mathbf{r}}$, $E = cB$ 로 먼 곳에서는 국소적으로 평면파와 같다. 임의의 시간 의존에 대해서는 $\mathbf{p}$ 의 둘째 도함수로

$$
\mathbf{E}(\mathbf{r}, t) = \frac{\mu_0}{4\pi r}\Big[\hat{\mathbf{r}}\times\big(\hat{\mathbf{r}}\times\ddot{\mathbf{p}}\big)\Big]_{t - r/c}
$$

로 쓸 수 있다($\hat{\mathbf{r}}\times(\hat{\mathbf{r}}\times\hat{\mathbf{z}}) = \sin\theta\,\hat{\boldsymbol{\theta}}$ 로 위 결과와 같다). 복사장은 $\ddot{\mathbf{p}}$ 의 '시선에 수직인 성분'이다.

<!-- 그림 요청: 전기 쌍극자 복사의 좌표와 장. z 축을 따라 놓인 짧은 쌍극자(+q 와 −q 공, 도선), 관측점까지 r, 극각 θ. 관측점에서 세 단위 벡터 r̂(바깥), θ̂(θ 가 커지는 방향, 남쪽), φ̂(지면 밖으로, ⊙ 기호). E 화살표는 θ̂ 축 위, B 화살표는 φ̂ 축 위에 그리고, 진행 방향 r̂ 에 "S = E × B/μ₀" 라벨. 아래에 근사 조건 "d ≪ λ ≪ r" 를 적는다. -->

#### 각 분포와 전체 일률

$$
\begin{aligned}
\mathbf{S} &= \frac{\mathbf{E}\times\mathbf{B}}{\mu_0} = \frac{\mu_0}{c}\left[\frac{p_0\omega^2\sin\theta}{4\pi r}\cos\omega t_0\right]^2\hat{\mathbf{r}} \\
\langle\mathbf{S}\rangle &= \frac{\mu_0p_0^2\omega^4}{32\pi^2c}\,\frac{\sin^2\theta}{r^2}\,\hat{\mathbf{r}}
\end{aligned}
$$

세기는 쌍극자 축($\theta = 0, \pi$)에서 0이고 적도면에서 가장 크다. **쌍극자는 자기 축 방향으로 복사하지 않는다.** 전자기학 8 에서 브루스터 각을 설명할 때 빌려 쓴 사실이 이것이다. 디딤돌 4 의 $\oint\sin^2\theta\,d\Omega = 8\pi/3$ 로 적분하면

$$
\langle P\rangle = \frac{\mu_0p_0^2\omega^4}{12\pi c}, \qquad P(t) = \frac{\mu_0\,\ddot{p}^{\,2}}{6\pi c}\ (\text{일반})
$$

이다. 일률은 **진동수의 네제곱**에 비례한다. 진동수를 두 배로 올리면 같은 쌍극자가 16 배의 일률을 낸다. 하늘이 파란 까닭(⑪)과 짧은 안테나가 비효율적인 까닭(⑩)이 모두 여기에 있다.

<!-- 그림 요청: 쌍극자 복사의 각 분포. 왼쪽: 극좌표 그림(세로축이 쌍극자 축 z), r(θ) = sin²θ 인 '8 자를 옆으로 누인' 두 엽, θ = 45°, 60°, 90° 에서 상대 세기 0.50, 0.75, 1 을 눈금으로 표시. 오른쪽: 같은 분포를 z 축 둘레로 돌린 3D 도넛(토러스 모양, 축 방향에 구멍) — 반투명 표면, z 축 화살표. -->

<!-- 시뮬레이션 요청: 쌍극자 복사 무늬와 선형 안테나(2D, 애니메이션). 탭 1 — 진동하는 전기 쌍극자의 전기장선: 지연 퍼텐셜로 계산한 근접장·중간 구역·복사 구역 전체를 보여 주고, 보이는 영역의 반지름을 0.2λ ~ 3λ 로 바꾸는 슬라이더, 시간 재생/정지, 한 주기를 8 단계로 넘기는 버튼. 장선이 쌍극자 근처에서 닫힌 고리로 떨어져 나가 λ/2 간격으로 바깥으로 퍼지는 모습과 축 방향에는 장선이 없음을 보인다. 탭 2 — 중앙 급전 선형 안테나: 길이 L/λ(0.05 ~ 1.5) 슬라이더, 전류 분포 I(z) = I₀ sin k(L/2 − |z|) 그림, 복사 무늬 극좌표 그래프와 그 값(복사 저항 R, 지향성 D)을 표시. 짧은 쌍극자 sin²θ 와 겹쳐 비교하는 토글. -->

#### 예제 6 — 헤르츠형 쌍극자

간격 $d = 0.20\ \mathrm{m}$ 인 두 공에 전하가 진폭 $q_0 = 2.0\ \mathrm{nC}$, 진동수 $75\ \mathrm{MHz}$ 로 오간다. (1) 세 근사가 성립하는 거리 범위를 판단하시오. (2) 평균 복사 일률을 구하시오. (3) 적도면 $100\ \mathrm{m}$ 에서 전기장 진폭과 세기를 구하시오.

**풀이**
(1) $\lambda = c/f = 4.0\ \mathrm{m}$, $d/\lambda = 0.05$ 로 ②는 성립한다. ③은 $r \gg \lambda/2\pi = 0.64\ \mathrm{m}$, 넉넉히 수 m 이상이면 복사 구역이다.
(2) $p_0 = 4.0\times10^{-10}\ \mathrm{C\cdot m}$, $\omega = 4.71\times10^8\ \mathrm{rad/s}$.

$$
\begin{aligned}
\langle P\rangle &= \frac{(4\pi\times10^{-7})(4.0\times10^{-10})^2(4.71\times10^8)^4}{12\pi(2.998\times10^8)} \\
&= 0.88\ \mathrm{W}
\end{aligned}
$$

(3) $E_0 = \dfrac{\mu_0p_0\omega^2}{4\pi r} = 8.9\times10^{-2}\ \mathrm{V/m}$, $I = E_0^2/(2Z_0) = 1.05\times10^{-5}\ \mathrm{W/m^2}$ ($Z_0 = \mu_0c = 376.7\ \Omega$).

**점검** 고르게 퍼진다면 $\langle P\rangle/4\pi r^2 = 7.0\times10^{-6}\ \mathrm{W/m^2}$ 인데 적도면의 값은 그 1.5 배이다(디딤돌 4) ✓. 도선 전류 진폭 $I_0 = q_0\omega = 0.94\ \mathrm{A}$ 로 쓰면 $\langle P\rangle = \tfrac12I_0^2R$ 에서 $R = 2.0\ \Omega$ 이다. 이 '복사 저항'은 ⑩의 주제이다.

#### ✔ 바로 확인

1. 전기 쌍극자 복사의 세기가 0인 방향은?
2. 진동수를 3 배로 하면 같은 진폭의 쌍극자가 내는 일률은 몇 배인가?
3. (O/X) 복사 구역에서 $\mathbf{E}$ 는 $\hat{\boldsymbol{\theta}}$ 방향, $\mathbf{B}$ 는 $\hat{\boldsymbol{\phi}}$ 방향이다.

<details>
<summary>정답</summary>

1. 쌍극자 축 방향($\theta = 0, \pi$)
2. $3^4 = 81$ 배
3. O

</details>

### ⑦ 자기 쌍극자 복사

반지름 $b$ 인 도선 고리($xy$ 평면, 중심이 원점)에 교류 $I(t) = I_0\cos\omega t$ 가 흐른다. 고리는 전체적으로 중성이므로 $V = 0$ 이고, 자기 쌍극자 모멘트는 $\mathbf{m}(t) = m_0\cos\omega t\,\hat{\mathbf{z}}$, $m_0 = \pi b^2I_0$ 이다(전자기학 4 '자기 쌍극자').

#### 유도의 뼈대

$\mathbf{A}$ 의 지연 적분에서 고리 요소까지의 거리는 $r - b\sin\theta\cos\phi'$ 이다(디딤돌 2). 전기 쌍극자와 같은 세 근사($b \ll r$, $b \ll \lambda$, $r \gg \lambda$)로 $\cos\omega(t - R/c)$ 와 $1/R$ 을 1차까지 전개하면, $\phi'$ 적분에서 0차 항은 고리를 한 바퀴 돌며 상쇄되고($\oint d\mathbf{l}' = 0$) $\cos\phi'$ 에 비례하는 1차 항만 남는다. 복사 구역에서 살아남는 것은 위상 전개에서 온 항이다.

$$
\mathbf{A} = -\frac{\mu_0m_0\omega}{4\pi c}\,\frac{\sin\theta}{r}\,\sin\omega\!\left(t - \frac{r}{c}\right)\hat{\boldsymbol{\phi}}
$$

$\mathbf{E} = -\partial\mathbf{A}/\partial t$, $\mathbf{B} = \nabla\times\mathbf{A}$ 에서 위상만 미분하면

$$
\begin{aligned}
\mathbf{E} &= \frac{\mu_0m_0\omega^2}{4\pi c}\,\frac{\sin\theta}{r}\cos\omega t_0\,\hat{\boldsymbol{\phi}} \\
\mathbf{B} &= -\frac{\mu_0m_0\omega^2}{4\pi c^2}\,\frac{\sin\theta}{r}\cos\omega t_0\,\hat{\boldsymbol{\theta}}
\end{aligned}
$$

이다. 전기 쌍극자와 비교하면 $\mathbf{E}$ 와 $c\mathbf{B}$ 의 역할이 바뀌고 $p_0 \to m_0/c$ 로 바뀌었다(**쌍대성**). 각 분포는 똑같이 $\sin^2\theta$ 이고

$$
\langle P\rangle = \frac{\mu_0m_0^2\omega^4}{12\pi c^3}, \qquad P(t) = \frac{\mu_0\,\ddot{m}^{\,2}}{6\pi c^3}
$$

이다. 같은 무늬에서 두 복사를 가르는 것은 **편광**이다. 전기 쌍극자의 $\mathbf{E}$ 는 축을 포함하는 평면(자오면) 안에, 자기 쌍극자의 $\mathbf{E}$ 는 축 둘레 방향($\hat{\boldsymbol{\phi}}$)에 있다.

<!-- 그림 요청: 자기 쌍극자 복사. xy 평면의 원형 고리(반지름 b, 전류 I 방향 화살표), z 축 방향의 m 화살표. 관측점에서 E 화살표를 φ̂ 방향(고리 전류와 나란한 방향), B 화살표를 θ̂ 방향으로 그리고, 옆에 ⑥ 그림과 같은 시점의 전기 쌍극자 장(E 가 θ̂, B 가 φ̂)을 작게 놓아 "E 와 cB 의 역할 교환" 을 대비. -->

#### 예제 7 — 작은 고리 안테나와 짧은 막대 안테나

$30\ \mathrm{MHz}$ 에서 (1) 반지름 $b = 5.0\ \mathrm{cm}$ 고리에 진폭 $I_0$ 의 전류가 흐를 때 복사 저항 $R = 2\langle P\rangle/I_0^2$ 을 구하시오. (2) 길이 $\ell = 2b = 10\ \mathrm{cm}$ 인 짧은 쌍극자에 같은 진폭의 고른 전류가 흐를 때와 비교하시오.

**풀이**
(1) $m_0 = \pi b^2I_0$, $Z_0 = \mu_0c$, $k = \omega/c$ 로 정리하면

$$
R = \frac{\mu_0\pi^2b^4\omega^4}{6\pi c^3} = \frac{\pi Z_0}{6}(kb)^4
$$

$kb = 2\pi b/\lambda = C/\lambda$ (둘레/파장) $= 0.0314$ 이므로 $R = 197\,(C/\lambda)^4 = 1.9\times10^{-4}\ \Omega$.
(2) 짧은 쌍극자는 $p_0 = I_0\ell/\omega$ 이므로 $R = \tfrac{2\pi}{3}Z_0(\ell/\lambda)^2 = 789\,(\ell/\lambda)^2 = 7.9\times10^{-2}\ \Omega$. 같은 크기와 전류에서 막대가 고리보다 약 410 배 잘 복사한다.

**점검** 두 일률의 비는 $(m_0/p_0c)^2 \sim (kb)^2$ 정도로, 원천이 파장보다 작을수록 자기 쌍극자 복사가 더 약하다. 그래서 작은 고리는 송신에는 비효율적이지만, 대신 전기장보다 자기장에 결합하므로 잡음이 적은 수신 안테나·방향 탐지에 쓰인다.

#### ✔ 바로 확인

1. (O/X) 자기 쌍극자 복사의 각 분포는 전기 쌍극자와 같은 $\sin^2\theta$ 이다.
2. 자기 쌍극자 복사에서 전기장의 방향은?
3. 같은 원자 안에서 자기 쌍극자 전이가 전기 쌍극자 전이보다 훨씬 약한 까닭을 한 줄로 쓰시오.

<details>
<summary>정답</summary>

1. O
2. $\hat{\boldsymbol{\phi}}$ (축 둘레 방향)
3. 일률이 $m^2/c^2$ 에 비례하는데 원자에서 $m/c$ 는 $p$ 보다 미세 구조 상수 정도($\sim\alpha$)만큼 작다(문제 7).

</details>

### ⑧ 가속 전하의 복사 — 라머 공식

#### 느린 전하

$\beta \ll 1$ 이면 ⑤의 가속도장에서 $\boldsymbol{\beta}$ 를 버리고 $\kappa \approx 1$ 로 둔다.

$$
\mathbf{E}_\text{rad} = \frac{q}{4\pi\varepsilon_0c^2r}\,\hat{\mathbf{n}}\times(\hat{\mathbf{n}}\times\mathbf{a}), \qquad \mathbf{B}_\text{rad} = \frac{1}{c}\hat{\mathbf{n}}\times\mathbf{E}_\text{rad}
$$

크기는 $E_\text{rad} = qa\sin\theta/(4\pi\varepsilon_0c^2r)$ ($\theta$: $\mathbf{a}$ 와 $\hat{\mathbf{n}}$ 사이 각)이다. 포인팅 벡터와 일률은

$$
\begin{aligned}
\frac{dP}{d\Omega} &= r^2\,\frac{E_\text{rad}^2}{\mu_0c} = \frac{\mu_0q^2a^2}{16\pi^2c}\sin^2\theta \\
P &= \frac{\mu_0q^2a^2}{6\pi c} = \frac{q^2a^2}{6\pi\varepsilon_0c^3}
\end{aligned}
$$

이다. 이것이 **라머 공식(Larmor formula)** 이다. 점전하는 $\mathbf{p} = q\mathbf{w}$ 인 쌍극자이고 $\ddot{\mathbf{p}} = q\mathbf{a}$ 이므로 ⑥의 $P = \mu_0\ddot{p}^2/6\pi c$ 와 같은 식이다. 일률은 가속도의 제곱에 비례하고 가속도의 방향(부호)과 무관하다. 가속하든 감속하든 복사한다. 장선 꺾임 그림(⑤)으로도 같은 결과가 나온다. 꺾인 껍질에서 가로 성분과 지름 성분의 비가 $a\,t\sin\theta/c$ ($t = r/c$)이므로 가로 장이 $(q/4\pi\varepsilon_0r^2)(ar\sin\theta/c^2)$, 곧 위의 $E_\text{rad}$ 가 된다.

#### 빠른 전하 — 리에나르 공식과 앞쪽 빔

$\beta$ 를 남겨 두고 같은 계산을 하면(전하가 **내보낸** 시간 기준의 일률)

$$
P = \frac{\mu_0q^2\gamma^6}{6\pi c}\left(a^2 - \frac{\lvert\mathbf{v}\times\mathbf{a}\rvert^2}{c^2}\right)
$$

이다(**리에나르 공식**). 두 경우가 중요하다.

| 운동 | $\mathbf{a}$ 와 $\mathbf{v}$ | 일률 | 예 |
|---|---|---|---|
| 직선 가속·감속 | 나란 | $\dfrac{\mu_0q^2}{6\pi c}\gamma^6a^2$ | 선형 가속기, 제동 복사 |
| 원운동 | 수직 | $\dfrac{\mu_0q^2}{6\pi c}\gamma^4a^2$ | 싱크로트론 |

각 분포는 $\kappa^{-5}$ 인수 때문에 진행 방향으로 쏠린다. $\beta \to 1$ 이면 복사의 대부분이 반각 약 $1/\gamma$ 인 앞쪽 원뿔 안에 몰린다. 느린 전하의 '도넛'($\sin^2\theta$)이 빠른 전하에서는 '서치라이트'가 된다.

<!-- 그림 요청: 가속 전하의 복사 각 분포(극좌표, 각 그림을 1 로 규격화). 위 줄: a ∥ v (진행 방향 +x), β = 0, 0.5, 0.9 — β = 0 은 x 축을 따라 0 인 도넛 단면(sin²θ), β 가 커지면 두 엽이 앞쪽으로 접혀 세기 최대 방향 θ_max = arccos[(√(1 + 15β²) − 1)/3β] 에 몰림(β = 0.5 에서 38°, β = 0.9 에서 13°). 아래 줄: a ⊥ v (v 는 +x, a 는 +y), β = 0, 0.5, 0.9 — 앞쪽 원뿔 반각 약 1/γ(β = 0.9 에서 약 25°). 분포 식: dP/dΩ ∝ |n̂ × ((n̂ − β) × β̇)|²/κ⁵. -->

#### 예제 8 — 고전 원자의 붕괴

수소 원자의 전자가 반지름 $a_0 = 0.5292\ \text{Å}$ 의 원 궤도를 돈다고 하자. (1) 라머 공식으로 복사 일률을 구하시오. (2) 한 바퀴 동안 잃는 에너지는 결합 에너지 13.6 eV 의 몇 배인가? (3) 궤도가 천천히 줄어든다고 보고, 전자가 핵에 떨어지는 시간을 구하시오.

**풀이**
(1) $a = \dfrac{e^2}{4\pi\varepsilon_0m_ea_0^2} = 9.04\times10^{22}\ \mathrm{m/s^2}$, $P = \dfrac{e^2a^2}{6\pi\varepsilon_0c^3} = 4.7\times10^{-8}\ \mathrm{W}$.
(2) 주기 $T = 2\pi a_0/v = 1.52\times10^{-16}\ \mathrm{s}$ ($v = 2.19\times10^6\ \mathrm{m/s}$), $PT = 4.4\times10^{-5}\ \mathrm{eV}$, 결합 에너지의 $3.3\times10^{-6}$ 배. 한 바퀴에는 거의 변하지 않으므로 '천천히 줄어든다'는 가정이 맞다.
(3) $E = -e^2/(8\pi\varepsilon_0r)$, $dE/dt = -P$ 에서 고전 전자 반지름 $r_e = e^2/(4\pi\varepsilon_0m_ec^2) = 2.818\times10^{-15}\ \mathrm{m}$ 으로 정리하면 $\dfrac{dr}{dt} = -\dfrac{4r_e^2c}{3r^2}$ 이다. 적분하면

$$
t_\text{붕괴} = \frac{a_0^3}{4r_e^2c} = 1.6\times10^{-11}\ \mathrm{s}
$$

**점검** 원자는 고전 전자기학으로는 수십 피코초 만에 무너진다. 실제 원자가 안정한 것은 바닥 상태에서 더 내려갈 상태가 없다는 양자역학의 결론이다(물리화학 7). 그래도 들뜬 상태가 빛을 내는 빠르기는 이 고전 계산과 크기가 통한다(⑫).

#### ✔ 바로 확인

1. 가속도가 두 배가 되면 라머 일률은 몇 배인가?
2. (O/X) 감속하는 전하는 에너지를 흡수하므로 복사하지 않는다.
3. 같은 크기의 힘이 작용할 때 $\gamma \gg 1$ 인 전하의 복사가 더 큰 쪽은 직선 가속인가, 원운동인가?

<details>
<summary>정답</summary>

1. 4 배
2. X — 일률은 $a^2$ 에 비례해 방향과 무관하다.
3. 원운동 — 직선에서는 $\mathbf{F} = \gamma^3m\mathbf{a}$ 라서 $P \propto \gamma^6a^2 = F^2/m^2$ 이지만, 원운동에서는 $F = \gamma ma$ 라서 $P \propto \gamma^4a^2 = \gamma^2F^2/m^2$ 이다.

</details>

### ⑨ 제동 복사와 싱크로트론 복사

#### 제동 복사

빠른 전자가 물질 속 원자핵 근처를 지나며 쿨롱 힘으로 휘거나 감속할 때 내는 복사가 **제동 복사(bremsstrahlung, 독일어로 '브레이크 복사')** 이다. 짧은 충돌 동안의 가속도가 넓은 진동수 범위의 펄스를 만들므로 스펙트럼은 연속이고, 광자 하나의 에너지는 전자의 운동 에너지 $eV$ 를 넘을 수 없어 가장 짧은 파장 $\lambda_\text{min} = hc/eV$ 이 있다(100 kV 관에서 12.4 pm). 핵(전하 $Ze$) 근처에서 받는 가속도가 $Zeq/m$ 에 비례하므로 라머 일률은 $Z^2q^4/m^2$ 에 비례한다. 같은 조건에서 양성자는 전자보다 $(1836)^2$ 배 적게 복사하고, 무거운 원소의 과녁일수록 많이 복사한다. 의료용 X선관은 텅스텐 과녁에서 이 복사를 쓰는데, 전자의 운동 에너지 가운데 X선으로 나오는 것은 100 kV 에서 약 1 % 뿐이고 나머지는 열이 된다. 그래서 과녁을 회전시키고 냉각한다.

#### 싱크로트론 복사

자기장 속에서 원운동(반지름 $\rho$)하는 전하는 $a = v^2/\rho$ 이고 $\mathbf{a}\perp\mathbf{v}$ 이므로

$$
P = \frac{q^2c}{6\pi\varepsilon_0}\,\frac{\beta^4\gamma^4}{\rho^2}
$$

을 낸다. 한 바퀴($2\pi\rho/v$) 동안 잃는 에너지는

$$
\Delta E = \frac{q^2\beta^3\gamma^4}{3\varepsilon_0\rho}
$$

이다. 같은 에너지에서 $\gamma = E/mc^2$ 이므로 손실은 질량의 네제곱에 반비례한다. 전자는 양성자보다 $(1836)^4 \approx 10^{13}$ 배 많이 잃는다. 복사는 접선 방향 폭 $1/\gamma$ 인 원뿔로 나가므로 관측자는 전자가 자기를 향할 때마다 아주 짧은 섬광을 본다. 섬광의 길이가 약 $\rho/(c\gamma^3)$ 이어서 스펙트럼은 특성 진동수 $\omega_c = \tfrac32\gamma^3c/\rho$ 근처까지 넓게 퍼진다. 수 GeV 전자 고리에서 $\hbar\omega_c$ 는 수 keV 로, X선 영역의 밝고 편광된 빛이 나온다(STEP 6 의 방사광 가속기).

<!-- 그림 요청: 싱크로트론 복사. 위에서 본 원형 궤도(반지름 ρ)와 궤도 위 전자 한 점, 속도는 접선 방향. 전자에서 접선 방향으로 나가는 좁은 원뿔(반각 1/γ, 과장해서 10° 로)과, 멀리 놓인 관측자(눈 기호). 오른쪽 작은 그래프: 관측자가 받는 전기장의 시간 변화 — 회전 주기 2πρ/v 마다 반복되는 아주 좁은 펄스(폭 ~ρ/cγ³), 가로축 시간. -->

#### 예제 9 — 전자 고리와 양성자 고리

(1) 휨 반지름 약 3.1 km 인 고리에서 100 GeV 전자가 한 바퀴에 잃는 에너지를 구하시오. (2) 휨 반지름 2.8 km 인 고리의 7 TeV 양성자는? (3) (2)의 고리에 7 TeV 전자를 넣는다면?

**풀이** $\beta \approx 1$, $\gamma = E/mc^2$.
(1) $\gamma = 100/0.000511 = 1.96\times10^5$. $\Delta E = \dfrac{e^2\gamma^4}{3\varepsilon_0\rho} = 2.9\ \mathrm{GeV}$, 에너지의 약 3 %.
(2) $\gamma = 7000/0.938 = 7.46\times10^3$, $\Delta E = 6.7\ \mathrm{keV}$, 에너지의 $10^{-9}$ 배.
(3) $\gamma = 1.37\times10^7$, $\Delta E \approx 7.6\times10^4\ \mathrm{TeV}$ — 한 바퀴도 돌 수 없다.

**점검** 실제로 휨 반지름 약 3.1 km 의 전자–양전자 충돌기는 약 100 GeV 에서 바퀴마다 약 3 GeV 를 잃었고, 이 손실을 고주파 공동으로 채우는 것이 에너지의 한계를 정했다. 그 뒤 같은 터널에는 양성자 충돌기가 들어섰다. 전자로 더 높은 에너지에 가려면 고리를 훨씬 크게 하거나 직선(선형 충돌기)으로 가야 한다.

#### 예제 10 — 선형 가속기의 제동 복사는 무시해도 되는가

전기장 $20\ \mathrm{MV/m}$ 로 전자를 직선 가속한다. 복사 일률과 전자가 얻는 일률의 비를 구하시오.

**풀이** 직선에서 $F = dp/dt = \gamma^3m_ea$ 이므로 $\gamma^6a^2 = F^2/m_e^2$, $P = \mu_0e^2F^2/(6\pi cm_e^2)$. 얻는 일률은 $Fv \approx Fc$. 비는

$$
\begin{aligned}
\frac{P}{Fc} &= \frac{2}{3}\,\frac{r_eF}{m_ec^2} \\
&= \frac{2}{3}\cdot\frac{(2.818\times10^{-15})(2.0\times10^7\ \mathrm{eV/m})}{0.511\times10^6\ \mathrm{eV}} \\
&= 7\times10^{-14}
\end{aligned}
$$

**점검** 직선 가속에서 $\gamma^6$ 은 '같은 힘에 대해' 커지는 것이 아니라 같은 가속도에 대해서이다. 같은 힘이면 복사는 에너지와 무관하다. 비가 1 이 되려면 고전 전자 반지름만큼의 거리에서 정지 에너지만큼을 얻는 엄청난 장($\sim10^{20}\ \mathrm{V/m}$)이 필요하다.

#### ✔ 바로 확인

1. 같은 고리·같은 에너지에서 뮤온($m_\mu \approx 207m_e$)의 싱크로트론 손실은 전자의 몇 배인가?
2. X선관 스펙트럼에 가장 짧은 파장이 있는 까닭은?
3. (O/X) 싱크로트론 복사는 궤도면 위의 관측자에게 고르게 이어지는 빛으로 보인다.

<details>
<summary>정답</summary>

1. $(1/207)^4 \approx 5\times10^{-10}$ 배
2. 광자 하나의 에너지가 전자의 운동 에너지 $eV$ 를 넘을 수 없어서($\lambda_\text{min} = hc/eV$)
3. X — 폭 $1/\gamma$ 인 원뿔이 관측자를 스칠 때마다 짧은 섬광으로 보인다.

</details>

### ⑩ 안테나 — 짧은 쌍극자에서 반파장 쌍극자로

**안테나(antenna)** 는 도선 위의 교류 전류를 복사로 바꾸는(또는 그 반대의) 장치이다. 송신기에서 보면 안테나는 복사로 일률을 '소모'하는 저항처럼 보이고, 그 값을 **복사 저항(radiation resistance)** $R_\text{rad} = 2\langle P\rangle/I_0^2$ 로 정의한다($I_0$: 기준점 전류의 진폭).

#### 짧은 쌍극자

길이 $\ell \ll \lambda$ 의 도선에 고른 전류 $I_0\cos\omega t$ 가 흐르면 $\dot{p} = I\ell$ 이므로 $p_0 = I_0\ell/\omega$ 이다. ⑥의 일률에 넣으면

$$
R_\text{rad} = \frac{2\pi}{3}Z_0\left(\frac{\ell}{\lambda}\right)^2 \approx 789\left(\frac{\ell}{\lambda}\right)^2\ \Omega
$$

이다. 실제 중앙 급전 짧은 안테나는 양 끝에서 전류가 0이 되어 전류 분포가 삼각형이므로 평균 전류가 절반, 일률은 $1/4$ 인 $197(\ell/\lambda)^2\ \Omega$ 이다(문제 12). $\ell = \lambda/20$ 이면 0.5 Ω 정도로, 도선의 옴 저항과 비슷해져 효율이 크게 떨어진다.

#### 반파장 쌍극자

길이가 $\lambda/2$ 인 중앙 급전 안테나에서는 도선이 공진기 노릇을 하여 전류가 정상파 $I(z) = I_0\cos kz$ ($\lvert z\rvert \le \lambda/4$)로 분포한다. 각 요소 $I(z)\,dz$ 를 짧은 쌍극자로 보고 복사장을 겹친다. 요소에서 관측점까지 거리는 $r - z\cos\theta$ 이므로 위상만 $e^{-ikz\cos\theta}$ 로 달라진다. 짧은 쌍극자의 복사장(복소 표현) $d\tilde{E}_\theta = -\dfrac{iZ_0k\,I(z)\,dz}{4\pi r}\sin\theta\,e^{i(kr - \omega t)}$ 를 적분하면

$$
\begin{aligned}
\int_{-\lambda/4}^{\lambda/4}\cos kz\,e^{-ikz\cos\theta}dz &= \frac{2}{k}\,\frac{\cos\!\left(\frac{\pi}{2}\cos\theta\right)}{\sin^2\theta} \\
\tilde{E}_\theta &= -\frac{iZ_0I_0}{2\pi r}\,\frac{\cos\!\left(\frac{\pi}{2}\cos\theta\right)}{\sin\theta}\,e^{i(kr - \omega t)}
\end{aligned}
$$

이다. 세기 $\lvert\tilde{E}_\theta\rvert^2/2Z_0$ 를 온 방향으로 적분하면

$$
\begin{aligned}
\langle P\rangle &= \frac{Z_0I_0^2}{4\pi}\int_0^\pi\frac{\cos^2\!\left(\frac{\pi}{2}\cos\theta\right)}{\sin\theta}d\theta \\
&= \frac{Z_0I_0^2}{4\pi}(1.219) \\
R_\text{rad} &= \frac{1.219\,Z_0}{2\pi} = 73.1\ \Omega
\end{aligned}
$$

이다(적분은 수치로 계산한다. 탐구 활동 A). 무늬는 짧은 쌍극자의 $\sin^2\theta$ 와 비슷하지만 조금 더 적도 쪽으로 모인다. 최대 세기는 같은 일률을 고르게 낼 때의 1.64 배(**지향성** 1.64, 2.15 dBi)로 짧은 쌍극자의 1.5 보다 약간 크다. 73 Ω 은 흔한 75 Ω·50 Ω 급전선과 임피던스가 잘 맞는다. 이것이 반파장 쌍극자가 널리 쓰이는 실용적 이유이다.

<!-- 그림 요청: 반파장 쌍극자. 왼쪽: 길이 λ/2 의 세로 도선(가운데 급전 틈과 급전선), 도선 옆에 전류 진폭 분포 I(z) = I₀ cos kz(가운데 최대, 양 끝 0)를 곡선으로. 오른쪽: 극좌표 복사 무늬 비교 — 실선 [cos((π/2)cos θ)/sin θ]², 점선 sin²θ, 둘 다 θ = 90° 에서 1 로 규격화. θ = 45° 에서 각각 0.39, 0.50 으로 실선이 더 좁음을 눈금으로 표시. -->

안테나는 받을 때도 같은 무늬를 가진다(**상호성**). 송신 무늬에서 세기가 0인 방향에서 온 전파는 수신하지도 못한다. 같은 원리로 여러 안테나에 위상을 조절한 전류를 흘리면 복사가 겹쳐 원하는 방향으로 빔을 모을 수 있다(위상 배열 안테나, STEP 6).

#### 예제 11 — FM 대역 반파장 안테나

$100\ \mathrm{MHz}$ 반파장 쌍극자에 평균 1.0 kW 를 넣는다(손실 무시). (1) 안테나 길이와 급전 전류 진폭, (2) 적도 방향 10 km 에서의 전기장 진폭과 세기를 구하시오.

**풀이**
(1) $\lambda = 3.0\ \mathrm{m}$, 길이 1.5 m. $I_0 = \sqrt{2P/R} = \sqrt{2000/73.1} = 5.2\ \mathrm{A}$.
(2) $\theta = 90^\circ$ 에서 $E_0 = \dfrac{Z_0I_0}{2\pi r} = \dfrac{376.7\times5.23}{2\pi\times10^4} = 3.1\times10^{-2}\ \mathrm{V/m}$, $I = E_0^2/2Z_0 = 1.3\times10^{-6}\ \mathrm{W/m^2}$.

**점검** 고르게 퍼질 때의 $P/4\pi r^2 = 8.0\times10^{-7}\ \mathrm{W/m^2}$ 에 지향성 1.64 를 곱하면 같은 값 ✓. 31 mV/m 는 FM 수신기가 깨끗이 받기에 넉넉한 세기이다. 실제 방송 안테나는 반파장 쌍극자 여러 개를 수직으로 쌓아 빔을 지평선 쪽으로 더 모은다.

#### ✔ 바로 확인

1. 반파장 쌍극자의 복사 저항은 약 몇 Ω 인가?
2. (O/X) 짧은 쌍극자의 길이를 절반으로 줄이면 같은 전류에서 복사 일률은 절반이 된다.
3. 지향성 1.64 의 뜻을 한 줄로 쓰시오.

<details>
<summary>정답</summary>

1. 73 Ω
2. X — $(\ell/\lambda)^2$ 에 비례하므로 1/4 이 된다.
3. 가장 센 방향의 세기가 같은 일률을 모든 방향에 고르게 낼 때의 1.64 배이다.

</details>

### ⑪ 레일리 산란과 하늘의 색

햇빛이 공기 분자를 비추면 분자 속 전자가 빛의 전기장에 흔들려 진동하는 쌍극자가 되고, 이 쌍극자가 사방으로 다시 복사한다. 이것이 **산란(scattering)** 이다. 전자기학 8 의 로런츠 진동자와 이 단원의 쌍극자 복사를 이으면 산란이 정량적으로 나온다.

#### 산란 단면적

전자 하나의 유도 쌍극자 진폭은 전자기학 8 '로런츠 진동자 모형'에서

$$
\tilde{p} = q\tilde{x} = \frac{q^2/m}{\omega_0^2 - \omega^2 - i\Gamma\omega}\,\tilde{E}_0
$$

이다. ⑥의 $\langle P\rangle = \mu_0\lvert\tilde{p}\rvert^2\omega^4/12\pi c$ 를 입사 세기 $I = \tfrac12c\varepsilon_0E_0^2$ 로 나눈 값, 곧 입사 빛에서 산란으로 빼낸 일률을 넓이로 나타낸 것이 **산란 단면적** $\sigma$ 이다.

$$
\sigma(\omega) = \frac{8\pi}{3}r_e^2\,\frac{\omega^4}{(\omega_0^2 - \omega^2)^2 + \Gamma^2\omega^2}
$$

($r_e = \mu_0q^2/4\pi m$ 은 고전 전자 반지름, 전자이면 $2.818\times10^{-15}\ \mathrm{m}$.) 세 영역이 있다.

| 영역 | $\sigma$ | 이름과 예 |
|---|---|---|
| $\omega \ll \omega_0$ | $\dfrac{8\pi}{3}r_e^2\left(\dfrac{\omega}{\omega_0}\right)^4$ | **레일리 산란**: 가시광선과 공기 분자 |
| $\omega \approx \omega_0$ | 크게 커짐(폭 $\Gamma$) | 공명 형광: 나트륨 증기와 노란빛 |
| $\omega \gg \omega_0$ | $\sigma_T = \dfrac{8\pi}{3}r_e^2 = 6.65\times10^{-29}\ \mathrm{m^2}$ | **톰슨 산란**: 자유 전자와 X선 |

레일리 영역에서는 전자의 진폭이 진동수와 거의 무관하지만 가속도가 $\omega^2$ 에 비례하므로 일률이 $\omega^4$, 곧 $\lambda^{-4}$ 에 비례한다. 분자의 분극률을 부피 단위 $\alpha' = \alpha/4\pi\varepsilon_0$ 로 쓰면 $\sigma = \tfrac{8\pi}{3}k^4\alpha'^2$ 이고, 묽은 기체의 굴절률 $n - 1 = 2\pi N\alpha'$ 로 $\alpha'$ 을 잴 수 있다.

<!-- 그림 요청: 로런츠 모형의 산란 단면적. 양대수 그래프, 가로축 ω/ω₀ (0.01 ~ 100), 세로축 σ/σ_T (10⁻⁸ ~ 10³). 곡선 σ/σ_T = x⁴/((1 − x²)² + (Γ/ω₀)²x²), Γ/ω₀ = 0.05. 왼쪽에 기울기 4 의 직선 구간 "레일리 ∝ ω⁴", x = 1 의 날카로운 봉우리 "공명", 오른쪽에 σ/σ_T = 1 로 평평한 구간 "톰슨". 가시광선 영역(공기의 ω₀ 를 약 8 eV 로 잡으면 x ≈ 0.2 ~ 0.4)을 음영으로 표시. -->

#### 하늘은 왜 파랗고 노을은 왜 붉은가

- **색**: 450 nm(파랑)는 650 nm(빨강)보다 $(650/450)^4 = 4.4$ 배 강하게 산란된다. 낮에 태양이 아닌 하늘을 보면 산란된 빛만 보이므로 파랗다. 보라(400 nm)는 더 강하게 산란되지만 햇빛 스펙트럼에 보라가 적고 눈의 감도가 낮아 하늘은 보라가 아니라 파랗게 보인다.
- **노을**: 빛이 대기를 지나며 산란으로 잃는 비율은 $e^{-N\sigma L}$ 이다. 해가 지평선 근처에 있으면 대기를 지나는 길이 수십 배 길어져 파란빛은 거의 다 빠지고 붉은빛이 남는다.
- **편광**: 햇빛 진행 방향에 수직인 방향($90^\circ$ 산란)으로 보면, 유도 쌍극자 가운데 시선 방향 성분은 그쪽으로 복사하지 못하므로(쌍극자는 축 방향으로 복사하지 않는다) 산란광이 선편광된다. 편광 선글라스를 돌리면 태양에서 $90^\circ$ 떨어진 하늘이 가장 크게 어두워진다.
- **구름**: 물방울은 파장보다 훨씬 커서 레일리 근사가 맞지 않고, 산란이 파장에 거의 무관해 흰색이다.

<!-- 그림 요청: 하늘의 색과 편광의 기하. 왼쪽 위에서 오는 햇빛(비편광, 진행 방향에 수직인 두 화살표로 표시)이 공기 분자(점)에 닿고, 분자에서 (가) 햇빛 진행 방향 앞쪽(편광되지 않음), (나) 90° 옆쪽으로 관측자(눈 기호)를 향하는 산란광 — 진동 방향이 산란면에 수직인 한 화살표만 남음(선편광). 오른쪽 아래 작은 그림: 둥근 지구와 얇은 대기층, 정오의 짧은 빛길과 해 질 녘 지평선을 스치는 긴 빛길을 비교(길이 비 약 38 배라고 적음). -->

#### 예제 12 — 공기의 레일리 산란

0 ℃, 1 atm 공기에서 $N = 2.687\times10^{25}\ \mathrm{m^{-3}}$, 가시광선에서 $n - 1 = 2.9\times10^{-4}$ 이다. (1) 분자 하나의 $\alpha'$ 과 550 nm 의 $\sigma$ 를 구하시오. (2) 지표 위 공기 기둥의 분자 수는 단위 넓이당 $2.15\times10^{29}\ \mathrm{m^{-2}}$ 이다. 천정에서 오는 450 nm 와 650 nm 햇빛 가운데 대기를 지나 살아남는 비율을 구하시오. (3) 지평선 근처(빛길 38 배)에서는?

**풀이**
(1) $\alpha' = \dfrac{n - 1}{2\pi N} = 1.72\times10^{-30}\ \mathrm{m^3}$ (질소 분자의 분극률과 맞는다). $k = 2\pi/550\ \mathrm{nm} = 1.14\times10^7\ \mathrm{m^{-1}}$, $\sigma = \tfrac{8\pi}{3}k^4\alpha'^2 = 4.2\times10^{-31}\ \mathrm{m^2}$.
(2) $\sigma \propto \lambda^{-4}$ 로 $\sigma(450) = 9.4\times10^{-31}$, $\sigma(650) = 2.2\times10^{-31}\ \mathrm{m^2}$. 광학 깊이 $\tau = N_\text{기둥}\sigma = 0.20$, $0.046$. 살아남는 비율 $e^{-\tau} = 0.82$, $0.95$.
(3) $e^{-38\times0.20} = 5\times10^{-4}$, $e^{-38\times0.046} = 0.17$. 파랑은 사실상 사라지고 빨강은 17 % 남는다.

**점검** 550 nm 의 광학 깊이 0.090 은 실측값(약 0.1)과 크기가 맞는다(분자의 비등방성 보정을 넣으면 조금 커진다). 낮의 태양이 약간 노랗고 해 질 녘 태양이 붉은 것이 정량적으로 설명된다. 실제 노을에는 먼지·에어로졸의 산란이 더해진다.

#### ✔ 바로 확인

1. 400 nm 빛은 700 nm 빛보다 레일리 산란이 몇 배 강한가?
2. 톰슨 단면적이 진동수와 무관한 까닭을 로런츠 모형으로 한 줄로 쓰시오.
3. (O/X) 태양에서 $90^\circ$ 떨어진 하늘의 빛은 거의 편광되어 있지 않다.

<details>
<summary>정답</summary>

1. $(700/400)^4 = 9.4$ 배
2. $\omega \gg \omega_0$ 이면 되돌림 힘을 무시할 수 있어 가속도가 $qE/m$ 로 진동수와 무관하기 때문이다.
3. X — 가장 강하게 선편광되어 있다.

</details>

### ⑫ 복사 반작용 (맛보기)

복사하는 전하는 에너지를 잃으므로 무언가가 전하를 늦추어야 한다. 이 힘이 **복사 반작용(radiation reaction)** 이다. 주기 운동 한 주기 동안 이 힘이 한 일이 라머 일률로 잃은 에너지와 같다고 요구하고 부분 적분하면($\int a^2dt = -\int\dot{\mathbf{a}}\cdot\mathbf{v}\,dt$, 경계항은 주기성으로 0)

$$
\mathbf{F}_\text{rad} = \frac{\mu_0q^2}{6\pi c}\,\dot{\mathbf{a}} = m\tau\,\dot{\mathbf{a}}, \qquad \tau = \frac{\mu_0q^2}{6\pi mc} = \frac{2r_e}{3c}
$$

를 얻는다(**아브라함–로런츠 식**). 전자에서 $\tau = 6.26\times10^{-24}\ \mathrm{s}$ 로, 빛이 고전 전자 반지름을 지나는 시간 정도이다. 이 식에는 외력이 없어도 가속도가 $e^{t/\tau}$ 로 커지는 폭주 해와, 힘이 작용하기 $\tau$ 전부터 움직이기 시작하는 '선행 가속'이 있어, $10^{-23}$ s 와 $10^{-15}$ m 규모에서는 고전 전자기학이 스스로 모순에 부딪힘을 보여 준다. 그 규모에서는 양자 전기역학이 필요하다. 그러나 운동이 이 시간 규모보다 훨씬 느리면 섭동으로 쓸 수 있다. 진동자($x \propto e^{-i\omega t}$)에서 $\dot{\mathbf{a}} = -\omega^2\mathbf{v}$ 이므로 복사 반작용은 감쇠력 $-m\tau\omega^2\mathbf{v}$ 와 같다. 전자기학 8 의 감쇠율 $\Gamma$ 가운데 복사가 기여하는 몫이 $\Gamma_\text{rad} = \tau\omega_0^2$ 이다.

#### 예제 13 — 고전 진동자의 수명과 자연 선폭

파장 600 nm 로 진동하는 고전 전자 진동자에서 (1) 에너지 감쇠율 $\Gamma_\text{rad}$ 와 수명 $1/\Gamma_\text{rad}$, (2) 선폭을 파장으로 나타낸 $\Delta\lambda$ 를 구하시오.

**풀이**
(1) $\omega_0 = 2\pi c/\lambda = 3.14\times10^{15}\ \mathrm{rad/s}$, $\Gamma_\text{rad} = \tau\omega_0^2 = 6.2\times10^7\ \mathrm{s^{-1}}$, 수명 16 ns.
(2) $\Delta\omega = \Gamma$ 이므로 $\Delta\lambda = \dfrac{\lambda^2}{2\pi c}\Gamma = 2\pi c\tau = \dfrac{4\pi}{3}r_e = 1.2\times10^{-5}\ \mathrm{nm}$ — 파장에 무관하다.

**점검** 나트륨 D 선(589 nm)의 들뜬 상태 수명은 약 16 ns 로, 고전 계산과 크기가 같다. 양자역학에서는 이 고전 값에 진동자 세기가 곱해진 형태로 자발 방출률이 나온다(「양자역학 11」).

#### ✔ 바로 확인

1. 전자의 $\tau$ 를 고전 전자 반지름과 $c$ 로 쓰시오.
2. 진동자에서 복사 반작용은 어떤 꼴의 힘과 같은 효과를 내는가?
3. (O/X) 고전 진동자의 자연 선폭은 파장으로 나타내면 파장에 무관하다.

<details>
<summary>정답</summary>

1. $\tau = 2r_e/3c$
2. 속도에 비례하는 감쇠력($-m\tau\omega_0^2\mathbf{v}$)
3. O — $\Delta\lambda = 4\pi r_e/3$

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 쿨롱 게이지에서는 전위가 순간적으로 변하므로 신호가 빛보다 빨리 간다 | $V$ 는 관측량이 아니다 | 관측되는 $\mathbf{E}$, $\mathbf{B}$ 는 어느 게이지에서나 같고, 빛의 속력으로 전해진다 |
| 지연 퍼텐셜처럼 쿨롱 장도 $\rho(\mathbf{r}', t_r)$ 로 바꾸면 시간에 따라 변하는 전기장이 된다 | 지연 퍼텐셜을 미분할 때 $t_r$ 의 미분에서 항이 더 생긴다 | 퍼텐셜만 단순 지연된다. 장에는 $\dot\rho$, $\dot{\mathbf{J}}$ 항(복사장)이 더해진다 |
| 등속 운동하는 전하도 장이 변하므로 복사한다 | 장은 함께 움직일 뿐 $1/r$ 성분이 없다 | 복사는 가속도장에서만 나온다. 정지 기준틀에서는 쿨롱 장뿐이다 |
| 움직이는 전하의 전기장은 지연 위치에서 뻗어 나온다 | 속도장의 방향은 $\hat{\mathbf{n}} - \boldsymbol{\beta}$ 이다 | 등속 운동이면 정확히 **현재 위치**에서 뻗는다. 가속하면 그 '외삽된 위치'에서 뻗는다 |
| 쌍극자는 모든 방향으로 고르게 복사한다 | 복사장은 $\ddot{\mathbf{p}}$ 의 시선에 수직인 성분이다 | 세기는 $\sin^2\theta$, 축 방향은 0이다. 브루스터 각과 하늘의 편광이 이 결과이다 |
| 복사 저항은 도선의 옴 저항이다 | 열이 아니라 먼 곳으로 나가는 에너지를 나타낸다 | $R_\text{rad} = 2\langle P\rangle/I_0^2$ 은 전원이 보는 '등가 저항'이다. 짧은 안테나는 옴 저항이 복사 저항보다 커 효율이 낮다 |
| 하늘이 파란 것은 공기가 파란빛을 흡수·방출하기 때문이다 | 공기 분자의 공명은 자외선에 있다 | 공명보다 훨씬 낮은 진동수의 비공명 산란(레일리, $\lambda^{-4}$)이다 |
| 입자 에너지가 같으면 양성자 고리도 전자 고리만큼 복사한다 | $\gamma = E/mc^2$ 이 질량에 따라 다르다 | 손실은 $m^{-4}$ 에 비례해 양성자가 전자보다 약 $10^{13}$ 배 작다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 지연 퍼텐셜과 복사가 상대론적 형식과 양자론으로 어떻게 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 대학원 전자기학 | 다중극 복사의 구면 조화 함수 전개, 회절의 벡터 이론, 싱크로트론 스펙트럼의 정확한 계산(베셀 함수) |
| 가속기·방사광 물리 | 언듈레이터와 자유 전자 레이저, 빔 냉각과 평형 방출도 |
| 양자 전기역학 | 자발 방출과 램 이동, 전자의 질량 재규격화(복사 반작용의 양자판) |
| 천체물리학 | 펄서의 자기 쌍극자 복사, 활동 은하핵 제트의 싱크로트론·역콤프턴 복사, 중력파의 사중극자 복사 |
| 대기 과학·원격 탐사 | 미 산란과 에어로졸, 위성 라이다, 편광 원격 탐사 |

### 맛보기 ① 4-퍼텐셜과 공변 꼴의 리에나르 공식

로런츠 게이지에서 $V$ 와 $\mathbf{A}$ 가 같은 꼴의 방정식을 따른 것은 우연이 아니다. 고전역학 10 의 4-벡터 표기(계량 부호 $(+,-,-,-)$)로 $A^\mu = (V/c, \mathbf{A})$, $J^\mu = (c\rho, \mathbf{J})$ 로 묶으면 로런츠 게이지와 퍼텐셜 방정식은

$$
\partial_\mu A^\mu = 0, \qquad \partial_\nu\partial^\nu A^\mu = \mu_0J^\mu
$$

두 줄이 된다. 리에나르 공식도 고유 시간 $\tau_0$ 에 대한 4-운동량의 변화율로

$$
P = -\frac{\mu_0q^2}{6\pi m^2c}\,\frac{dp_\mu}{d\tau_0}\frac{dp^\mu}{d\tau_0}
$$

로 쓰이며, 오른쪽이 로런츠 불변량이므로 복사 일률이 모든 관성 기준틀에서 같다는 사실이 드러난다. 정지 기준틀의 라머 공식 하나만 알면 이 불변성으로 모든 속력의 공식이 따라 나온다. 4-퍼텐셜과 전자기장 텐서는 「전자기학 10」에서 본격적으로 다룬다.

### 맛보기 ② 고전 복사와 양자 자발 방출

들뜬 원자가 광자를 내는 비율은 양자 전기역학에서 $A_{21} = \dfrac{\omega^3\lvert\mathbf{d}_{21}\rvert^2}{3\pi\varepsilon_0\hbar c^3}$ 이다($\mathbf{d}_{21}$: 전이 쌍극자). 이것은 ⑥의 쌍극자 일률 $\mu_0p_0^2\omega^4/12\pi c$ 에 $p_0 = 2\lvert\mathbf{d}_{21}\rvert$ 를 넣고 광자 에너지 $\hbar\omega$ 로 나눈 것과 똑같다. 고전 복사 이론이 양자 전이율의 '골격'을 이미 담고 있는 셈이다. 차이는 바닥 상태에서는 내려갈 곳이 없어 복사가 멈춘다는 점이다(「양자역학 11」).

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 퍼텐셜 | 쿨롱·로런츠 게이지, 지연 퍼텐셜 | 4-퍼텐셜, 게이지 장 이론, 양자화 |
| 복사 원천 | 전기·자기 쌍극자, 점전하 | 임의 차수 다중극, 공동·도파관 속 원천, 플라스마 복사 |
| 가속기 복사 | 라머·리에나르 일률, 손실 | 싱크로트론 스펙트럼, 언듈레이터, 자유 전자 레이저 |
| 산란 | 레일리·톰슨 | 미 산란, 콤프턴 산란, 다중 산란과 복사 전달 |
| 복사 반작용 | 아브라함–로런츠 맛보기 | 로런츠–디랙 식, 양자 전기역학의 재규격화 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 방송·휴대 전화 안테나와 위상 배열

- **원리** 반파장 쌍극자의 복사 저항과 지향성(⑩), 여러 쌍극자 복사장의 겹침.
- **어디에 쓰이나** FM 방송탑은 반파장 쌍극자를 수직으로 여러 단 쌓아 복사를 지평선 쪽으로 모은다. 휴대 전화 기지국과 5G 장비, 기상 레이더는 수십~수백 개의 소자에 위상을 조절한 전류를 흘려 빔을 전자적으로 움직이는 위상 배열 안테나를 쓴다. 스마트폰 안에는 파장보다 작은 안테나가 여러 개 들어 있어, 짧은 안테나의 낮은 복사 저항을 정합 회로로 보정한다.

### 사례 2. 방사광 가속기와 자유 전자 레이저

- **원리** 싱크로트론 복사의 $\gamma^4$ 일률, 폭 $1/\gamma$ 의 빔, 특성 진동수 $\gamma^3c/\rho$ (⑨).
- **어디에 쓰이나** 수 GeV 전자 저장 고리의 휨 자석과, 자석을 번갈아 배열해 전자를 좌우로 흔드는 언듈레이터에서 나오는 밝은 X선으로 단백질 구조, 반도체 소자, 배터리 재료를 원자 수준에서 본다. 입자 물리에서 '손실'이던 복사가 이곳에서는 목적이다.

### 사례 3. 의료용 X선관과 방사선 치료

- **원리** 제동 복사의 연속 스펙트럼과 $\lambda_\text{min} = hc/eV$, $Z^2$ 의존(⑨).
- **어디에 쓰이나** 진단용 X선관은 텅스텐 과녁에 수십~100 kV 전자를 부딪쳐 X선을 만들고, 방사선 치료용 선형 가속기는 MeV 전자로 더 투과력 있는 제동 복사를 만든다. 에너지 대부분이 열이 되므로 과녁의 회전·냉각이 장치 설계의 핵심이다.

### 사례 4. 대기 광학과 위성 원격 탐사

- **원리** 레일리 산란의 $\lambda^{-4}$, 산란광의 편광(⑪).
- **어디에 쓰이나** 위성 영상에서 대기가 더한 파란 산란광(대기 경로 복사)을 빼는 '대기 보정'이 모든 지표 관측의 첫 단계이다. 사진가는 편광 필터로 태양과 $90^\circ$ 방향의 하늘을 어둡게 하고, 라이다는 레이저의 산란 신호로 에어로졸과 구름의 높이를 잰다.

### 관련 진로

| 분야 | 하는 일 | 이 단원과의 연결 |
|---|---|---|
| 안테나·RF 엔지니어 | 통신·레이더 안테나 설계, 전자파 적합성 시험 | 복사 무늬, 복사 저항, 위상 배열 |
| 가속기·방사광 물리학자 | 저장 고리·언듈레이터 설계, 빔 진단 | 싱크로트론 손실과 스펙트럼 |
| 의학 물리학자 | X선 영상·방사선 치료 장비의 선량 계산 | 제동 복사 |
| 대기 과학자·원격 탐사 연구원 | 위성 자료 처리, 에어로졸·기후 연구 | 레일리 산란, 편광 |
| 천체물리학자 | 펄서·활동 은하핵의 복사 해석 | 자기 쌍극자 복사, 싱크로트론 복사 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 선형 안테나의 복사 무늬와 복사 저항

**목표** 중앙 급전 선형 안테나의 복사장을 수치 적분으로 구하고, 길이에 따라 복사 무늬와 복사 저항이 어떻게 바뀌는지 본다.

**준비물** python(numpy, scipy)이 있는 컴퓨터

**과정**
1. 길이 $L$ 인 중앙 급전 안테나의 전류를 $I(z) = I_0\sin k(L/2 - \lvert z\rvert)$ 로 둔다(양 끝에서 0인 정상파. $L = \lambda/2$ 이면 ⑩의 $\cos kz$ 이다).
2. ⑩처럼 요소 쌍극자를 겹치면 $\lvert\tilde{E}_\theta\rvert = \dfrac{Z_0I_0}{2\pi r}\,\dfrac{\lvert\cos(\frac{kL}{2}\cos\theta) - \cos\frac{kL}{2}\rvert}{\sin\theta}$ 임을 확인한다.
3. `scipy.integrate.quad` 로 $\langle P\rangle$ 를 적분해 정상파 진폭 $I_0$ 기준의 $R = 2\langle P\rangle/I_0^2$ 을 구하고, 무늬를 극좌표로 그린다($L \ge \lambda/2$ 이면 $I_0$ 은 도선 위 전류의 최댓값이다).
4. $L < \lambda/2$ 이면 급전점 전류는 $I_0\sin(kL/2)$ 이다. $L/\lambda = 0.1$ 의 결과를 급전점 기준 $R/\sin^2(kL/2)$ 로 바꾸어 짧은 쌍극자(삼각형 전류)의 공식 $197(L/\lambda)^2\ \Omega$ 와 비교한다.

**결과 기록**

| $L/\lambda$ | 0.1 | 0.5 | 1.0 | 1.5 |
|---|---|---|---|---|
| $R$ (Ω, $I_0$ 기준) | | | | |
| 무늬의 특징(엽의 수, 최대 방향) | | | | |

(참고값: 0.19, 73.1, 199, 105 Ω. $L/\lambda = 0.1$ 을 급전점 기준으로 바꾸면 2.0 Ω 으로 $197\times0.01 = 1.97\ \Omega$ 과 맞는다.)

**생각해 보기**
1. $L = \lambda$ 일 때 급전점의 전류는 얼마인가? 급전점에서 본 입력 저항은 어떻게 되겠는가?
2. $L = 1.5\lambda$ 에서 적도면($\theta = 90^\circ$)의 세기가 최대가 아닌 까닭을 요소들의 위상으로 설명하시오.
3. 같은 방법으로 ⑤의 리에나르–비헤르트 장을 확인해 보자. 임의의 궤적 $\mathbf{w}(t)$ 에 대해 지연 시각을 근 찾기로 구하고, 퍼텐셜을 중심 차분으로 미분한 장과 ⑤의 공식을 비교하라.

### 활동 B. (실험) 수조 속의 하늘 — 레일리 산란의 색과 편광

**목표** 미세 입자를 넣은 물에서 산란광의 색과 편광을 관찰하고 쌍극자 복사로 설명한다.

**준비물** 길이 30 cm 이상의 투명 수조, 물, 우유(또는 무지방 분유) 몇 방울이나 묽은 티오황산 나트륨 용액과 묽은 염산(황 콜로이드를 천천히 만든다), 밝은 백색 LED 손전등, 편광판 2장, 흰 종이 스크린

**과정**
1. 수조에 물을 채우고 우유를 한두 방울씩 넣어 젓는다. 손전등을 수조 한쪽 끝에서 길이 방향으로 비춘다.
2. 수조 옆($90^\circ$)에서 빛줄기의 색을 보고, 반대쪽 끝의 스크린에 비친 빛의 색을 본다. 우유를 더 넣으며 변화를 기록한다.
3. 옆에서 볼 때 편광판을 눈앞에서 돌려 가장 밝은 방향과 가장 어두운 방향을 찾는다. 손전등 앞에 편광판을 하나 더 두고, 입사광의 편광 방향을 바꾸며 위쪽과 옆쪽에서 본 밝기를 비교한다.

| 우유 양 | 옆에서 본 색 | 스크린의 색 | 편광판을 돌릴 때 밝기 변화 |
|---|---|---|---|
| 1 방울 | | | |
| 3 방울 | | | |
| 10 방울 | | | |

**생각해 보기**
1. 옆에서 본 빛이 푸르스름하고 스크린의 빛이 노르스름해지는 까닭을 ⑪의 $\lambda^{-4}$ 로 설명하시오.
2. 입사광을 연직으로 편광시키면 위에서 볼 때 빛줄기가 거의 보이지 않는다. 유도 쌍극자의 방향과 복사의 각 분포로 설명하시오.
3. 우유를 많이 넣으면 옆에서 본 빛도 하얘지는 까닭은? (여러 번 산란, 입자 크기)

**안전 수칙** 황 콜로이드를 만들 때는 보안경과 장갑을 끼고, 환기가 되는 곳에서 묽은 용액(0.1 mol/L 이하)만 쓴다. 이산화 황 냄새가 나면 실험을 멈추고 환기한다. 손전등이나 레이저 빛을 눈에 직접 비추지 않는다. 수조 둘레의 물기를 닦아 전기 기구에 닿지 않게 한다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 진공에서 $V = 0$, $\mathbf{A} = A_0\sin(kx - \omega t)\,\hat{\mathbf{y}}$ 이고 $A_0 = 2.0\times10^{-8}\ \mathrm{V\cdot s/m}$, $f = 1.0\ \mathrm{GHz}$ 이다. (1) 이 퍼텐셜은 쿨롱 게이지와 로런츠 게이지를 만족하는가? (2) $\mathbf{E}$, $\mathbf{B}$ 의 방향과 진폭을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 둘 다 만족한다. (2) $\mathbf{E} \parallel \hat{\mathbf{y}}$, $126\ \mathrm{V/m}$; $\mathbf{B} \parallel \hat{\mathbf{z}}$, $4.2\times10^{-7}\ \mathrm{T}$

(1) $\nabla\cdot\mathbf{A} = \partial A_y/\partial y = 0$, $V = 0$ 이므로 두 조건이 모두 0 이다. (2) $\mathbf{E} = -\partial\mathbf{A}/\partial t = A_0\omega\cos(kx - \omega t)\hat{\mathbf{y}}$, $E_0 = (2.0\times10^{-8})(6.28\times10^9) = 126\ \mathrm{V/m}$. $\mathbf{B} = (\partial A_y/\partial x)\hat{\mathbf{z}} = A_0k\cos(kx - \omega t)\hat{\mathbf{z}}$, $k = \omega/c = 20.9\ \mathrm{m^{-1}}$, $B_0 = 4.2\times10^{-7}\ \mathrm{T}$. $E_0/B_0 = c$ 이고 $\mathbf{E}\times\mathbf{B} \parallel +\hat{\mathbf{x}}$ 이다.

</details>

**2.** 진동수 1.0 MHz 인 AM 송신 안테나가 있다. (1) 파장과 '근접장–복사 구역'의 경계 규모 $\lambda/2\pi$ 를 구하시오. (2) 20 m 와 10 km 지점은 각각 어느 구역인가? (3) 10 km 지점의 장은 안테나 전류의 몇 μs 전 상태를 반영하는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 300 m, 48 m (2) 20 m: 근접장, 10 km: 복사 구역 (3) 33.4 μs

(2) $kr = 0.42$ 와 $209$. 20 m 에서는 $1/r^2$, $1/r^3$ 항이 우세하다. (3) $10^4/2.998\times10^8 = 3.34\times10^{-5}\ \mathrm{s}$.

</details>

**3.** 진동하는 전기 쌍극자에 대해 (1) 진폭은 그대로 두고 진동수를 두 배로 하면 일률은 몇 배인가? (2) $\theta = 30^\circ$ 방향의 세기는 최대 세기의 몇 배인가? (3) 전체 일률 가운데 $60^\circ \le \theta \le 120^\circ$ 로 나가는 비율은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 16 배 (2) 0.25 배 (3) 68.75 %

(1) $\omega^4$. (2) $\sin^230^\circ = 0.25$. (3) $\int_{\pi/3}^{2\pi/3}\sin^3\theta\,d\theta = 2\left(\tfrac12 - \tfrac{1}{24}\right) = 0.9167$, $0.9167/(4/3) = 0.6875$.

</details>

**4.** 자기장 1.0 T 속에서 전자가 속력 $1.0\times10^6\ \mathrm{m/s}$ 로 원운동한다. (1) 라머 일률을 구하시오. (2) 운동 에너지가 $e^{-t/\tau_K}$ 로 줄어듦을 보이고 $\tau_K$ 를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.8\times10^{-19}\ \mathrm{W}$ (2) $\tau_K = 2.6\ \mathrm{s}$

(1) $\omega_c = eB/m_e = 1.76\times10^{11}\ \mathrm{s^{-1}}$, $a = \omega_cv = 1.76\times10^{17}\ \mathrm{m/s^2}$, $P = e^2a^2/(6\pi\varepsilon_0c^3) = 1.77\times10^{-19}\ \mathrm{W}$. (2) $P = \dfrac{e^2\omega_c^2}{6\pi\varepsilon_0c^3}v^2 = \dfrac{e^2\omega_c^2}{3\pi\varepsilon_0m_ec^3}K$ 이므로 $dK/dt = -K/\tau_K$, $\tau_K = \dfrac{3\pi\varepsilon_0m_e^3c^3}{e^4B^2} = 2.6\ \mathrm{s}$. 반지름도 줄어들 뿐 진동수는 그대로이다. 이 '사이클로트론 냉각'은 자기장의 제곱에 비례해 빨라진다.

</details>

**5.** 433 MHz 무선 장치에 반파장 쌍극자를 단다. (1) 안테나 길이, (2) 평균 10 mW 를 내보내는 데 필요한 급전 전류 진폭을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.35 m (2) 17 mA

(1) $\lambda = 0.692\ \mathrm{m}$, $\lambda/2 = 0.346\ \mathrm{m}$. (2) $I_0 = \sqrt{2(0.010)/73.1} = 0.0165\ \mathrm{A}$.

</details>

### 응용

**6.** 전하가 $\beta = 0.50$ 으로 움직인다. 지연 위치에서 같은 거리 $d$ 만큼 떨어진 두 관측점 A(전하가 다가오는 쪽, $\hat{\mathbf{n}} \parallel \boldsymbol{\beta}$)와 B(멀어지는 쪽)에서 (1) 전위를 정지 전하의 $q/(4\pi\varepsilon_0d)$ 와 비교하시오. (2) A 와 B 의 전위 비를 구하고, 그 까닭을 '빛 구면이 전하를 쓸고 지나가는 시간'으로 설명하시오.

<!-- 그림 요청: 문제 6. +x 로 움직이는 전하의 지연 위치(속이 빈 원)와 속도 화살표, 그 오른쪽 거리 d 에 관측점 A, 왼쪽 거리 d 에 관측점 B. 거리 d 만 표시하고 전위 값은 쓰지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) A: 2 배, B: 0.67 배 (2) 3

(1) A: $\kappa = 1 - 0.5 = 0.5$, B: $\kappa = 1.5$. $V = q/(4\pi\varepsilon_0\kappa d)$. (2) $1.5/0.5 = 3$. A 쪽으로 수렴하는 빛 구면과 전하가 같은 방향으로 움직이므로 구면이 전하를 지나는 데 더 오래 걸려 전하를 '더 많이' 보고, B 쪽은 반대이다. 이 비대칭은 $\beta$ 의 1차 효과로 상대론과 무관하다.

</details>

**7.** 원자의 전기 쌍극자 모멘트를 $p \sim ea_0$, 자기 쌍극자 모멘트를 $m \sim \mu_\mathrm{B} = e\hbar/2m_e$ 로 어림하자. 같은 진동수에서 자기 쌍극자 복사와 전기 쌍극자 복사의 일률 비 $(m/pc)^2$ 를 미세 구조 상수 $\alpha$ 로 나타내고 값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $(\alpha/2)^2 \approx 1.3\times10^{-5}$

$\dfrac{m}{pc} = \dfrac{\hbar}{2m_eca_0}$ 이고 $a_0 = \dfrac{\hbar}{m_ec\alpha}$ 이므로 $\dfrac{m}{pc} = \dfrac{\alpha}{2}$. 비는 $(1/274)^2 = 1.3\times10^{-5}$. 그래서 전기 쌍극자 전이가 금지된 경우에만 자기 쌍극자 전이(예: 성간 수소의 21 cm 선)가 보인다.

</details>

**8.** 휨 반지름 10 m 인 3.0 GeV 전자 저장 고리에 전류 0.40 A 의 전자 빔이 돈다. (1) 전자 하나가 한 바퀴에 잃는 에너지, (2) 고주파 공동이 빔에 공급해야 하는 일률, (3) 특성 광자 에너지 $\hbar\omega_c$ 를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.72 MeV (2) 약 290 kW (3) 6.0 keV

(1) $\gamma = 3000/0.511 = 5.87\times10^3$, $\Delta E = e^2\gamma^4/(3\varepsilon_0\rho) = 7.2\times10^5\ \mathrm{eV}$. (2) 초당 한 점을 지나는 전자 수는 $I/e$, 각 전자가 바퀴마다 $\Delta E$ 를 잃으므로(바퀴당 한 번 지남) $P = (\Delta E/e)I = 0.716\ \mathrm{MV}\times0.40\ \mathrm{A} = 2.9\times10^5\ \mathrm{W}$. (3) $\hbar\omega_c = \tfrac32\hbar\gamma^3c/\rho = 6.0\ \mathrm{keV}$ — X선 영역이다.

</details>

**9.** 예제 12 의 광학 깊이 $\tau(450\ \mathrm{nm}) = 0.20$, $\tau(650\ \mathrm{nm}) = 0.046$ 을 쓰자. 대기를 평평한 층으로 보면 천정각 $z$ 에서 빛길은 $1/\cos z$ 배이다. (1) $z = 80^\circ$ 에서 두 파장의 투과율을 구하시오. (2) 빨강/파랑 투과율 비를 천정($z = 0$)과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.32, 0.77 (2) 2.4 (천정에서는 1.17)

(1) $1/\cos80^\circ = 5.76$. $e^{-0.20\times5.76} = 0.32$, $e^{-0.046\times5.76} = 0.77$. (2) $0.767/0.316 = 2.4$, 천정에서는 $0.955/0.817 = 1.17$. 해가 낮을수록 붉어진다. 지평선 근처에서는 평평한 층 근사가 무너지고(빛길이 약 38 배에서 멈춘다) 굴절도 더해진다.

</details>

### 융합·서술형

**10.** 전자기학 8 에서 브루스터 각은 $\theta_I + \theta_T = 90^\circ$ 일 때 나타났다. 반사광이 굴절된 매질 속 원자들의 유도 쌍극자가 다시 복사한 빛이라는 관점에서, p 편광은 이 각에서 반사되지 않고 s 편광은 반사되는 까닭을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 매질 2 속의 굴절파 전기장이 원자의 전자를 흔들어 유도 쌍극자를 만들고, 반사파는 이 쌍극자들이 경계 바깥으로 낸 복사의 합이다. p 편광에서는 유도 쌍극자가 굴절파의 전기장 방향, 곧 입사면 안에서 굴절 방향에 수직이다. $\theta_I + \theta_T = 90^\circ$ 이면 반사 방향이 굴절 방향과 수직이므로 쌍극자가 반사 방향과 나란해진다. 쌍극자는 자기 축 방향으로 복사하지 않으므로($\sin^2\theta = 0$) 반사파가 없다. s 편광의 쌍극자는 입사면에 수직이어서 반사 방향과 늘 $90^\circ$ 를 이루므로 복사가 있다.

**채점 포인트** ① 반사파를 유도 쌍극자의 재복사로 봄 ② p 편광 쌍극자의 방향 ③ 브루스터 조건에서 쌍극자 축과 반사 방향이 나란 ④ $\sin^2\theta$ 무늬로 s 편광과 대비

</details>

**11.** 한 학생이 "쿨롱 게이지에서 $V$ 는 전하 분포를 따라 순간적으로 변하므로, 멀리 있는 전하를 흔들어 신호를 빛보다 빨리 보낼 수 있다"고 주장한다. 이 주장의 잘못을 게이지 불변성, 관측 가능한 양, 맥스웰 방정식의 파동 꼴을 들어 반박하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 신호는 관측 가능한 장 $\mathbf{E}$, $\mathbf{B}$ 나 그것이 전하에 주는 힘으로만 받는다. $V$ 와 $\mathbf{A}$ 는 게이지 변환으로 바꿀 수 있는 보조량이고 측정되지 않는다. 장은 어느 게이지에서 계산해도 같으므로, 로런츠 게이지에서 계산한 장과 같아야 한다. 로런츠 게이지의 퍼텐셜은 지연 퍼텐셜이므로 장도 지연 시각의 원천으로 정해져 속력 $c$ 로 전해진다. 쿨롱 게이지의 순간적인 $V$ 는 $-\nabla V$ 와 $-\partial\mathbf{A}/\partial t$ 의 순간적인 부분이 서로 상쇄되어 장에는 남지 않는다. 또 맥스웰 방정식에서 직접 장의 파동 방정식(전자기학 8)을 얻을 수 있으므로 장의 변화는 빛의 속력보다 빨리 퍼질 수 없다.

**채점 포인트** ① 관측량은 장이라는 점 ② 게이지 불변성으로 두 게이지의 장이 같음 ③ 순간적 부분의 상쇄 또는 장의 파동 방정식 ④ 결론: 인과율 유지

</details>

### 실력 다지기

**12.** 길이 $\ell \ll \lambda$ 인 중앙 급전 짧은 안테나의 전류가 급전점에서 $I_0$, 양 끝에서 0 인 삼각형 분포이다. (1) 복사 저항이 고른 전류일 때의 1/4 인 $20\pi^2(\ell/\lambda)^2\ \Omega$ 임을 보이시오. (2) 1.0 MHz 에서 $\ell = 2.0\ \mathrm{m}$ 인 안테나의 복사 저항과, 도선·접지의 손실 저항이 2.0 Ω 일 때의 효율을 구하시오.

<!-- 그림 요청: 문제 12. 길이 ℓ 의 세로 도선과 가운데 급전 틈, 옆에 전류 분포(가운데 I₀, 양 끝 0 인 삼각형). 축에 ℓ, I₀ 만 표시한다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) $8.8\times10^{-3}\ \Omega$, 0.44 %

(1) $\ell \ll \lambda$ 이면 모든 요소의 위상이 같으므로 복사장은 $\int I(z)\,dz$ 에 비례한다. 삼각형 분포의 적분은 $I_0\ell/2$ 로 고른 전류의 절반이므로 일률은 1/4, $R = \tfrac14\cdot\tfrac{2\pi}{3}Z_0(\ell/\lambda)^2 = \tfrac{\pi Z_0}{6}(\ell/\lambda)^2$, $Z_0 = 120\pi\ \Omega$ 로 두면 $20\pi^2(\ell/\lambda)^2$. (2) $\lambda = 300\ \mathrm{m}$, $R = 197.4\times(2/300)^2 = 8.8\times10^{-3}\ \Omega$. 효율 $R/(R + R_\text{손실}) = 0.0044$. 중파 방송국이 높이 100 m 이상의 탑을 안테나로 쓰는 까닭이다.

</details>

**13.** 비편광 햇빛이 공기 분자에 산란된다. 산란각 $\Theta$ 는 입사 방향과 산란 방향 사이의 각이다. (1) 산란광의 세기가 $1 + \cos^2\Theta$ 에 비례함을 보이시오. (2) 편광도 $(I_\perp - I_\parallel)/(I_\perp + I_\parallel)$ 를 $\Theta$ 로 쓰고 $\Theta = 60^\circ$ 에서 값을 구하시오. (3) $\Theta = 60^\circ$ 의 세기는 $90^\circ$ 의 몇 배인가?

<!-- 그림 요청: 문제 13. 왼쪽에서 오는 비편광 햇빛(진행 방향 화살표), 가운데 분자(점), 분자에서 산란 방향으로 뻗은 화살표와 입사 방향 사이의 각 Θ. 산란면(지면)과 그에 수직인 방향을 나타내는 두 기호(⊥, ∥)만 표시하고 세기·편광도 값은 쓰지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) $\sin^2\Theta/(1 + \cos^2\Theta)$, 0.60 (3) 1.25 배

(1) 비편광 빛을 산란면에 수직인 성분과 나란한 성분으로 나눈다(세기 반반). 수직 성분이 만든 쌍극자는 산란 방향과 늘 $90^\circ$ 이므로 세기 1, 나란한 성분의 쌍극자와 산란 방향 사이 각은 $90^\circ - \Theta$ 이므로 세기 $\sin^2(90^\circ - \Theta) = \cos^2\Theta$. 합은 $1 + \cos^2\Theta$ (상수배 제외). (2) $(1 - \cos^2\Theta)/(1 + \cos^2\Theta)$, $\Theta = 60^\circ$: $0.75/1.25 = 0.60$. (3) $1.25/1 = 1.25$.

</details>

**14.** 별이 내는 빛은 주위의 이온화된 수소(전자와 양성자)를 바깥으로 민다. 전자 하나가 받는 복사력은 톰슨 단면적으로 $L\sigma_T/(4\pi r^2c)$ 이다(전자기학 7 의 흡수면 복사압). 전자와 양성자는 전기력으로 붙어 함께 움직이고, 중력은 주로 양성자가 받는다. (1) 복사력이 중력과 같아지는 광도(에딩턴 광도)를 구하는 식을 세우시오. (2) 태양 질량($1.989\times10^{30}\ \mathrm{kg}$)에 대해 값을 구하고 태양 광도 $3.83\times10^{26}\ \mathrm{W}$ 와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $L_\text{Edd} = 4\pi GMm_pc/\sigma_T$ (2) $1.3\times10^{31}\ \mathrm{W}$, 태양 광도의 약 $3.3\times10^4$ 배

(1) $\dfrac{L\sigma_T}{4\pi r^2c} = \dfrac{GMm_p}{r^2}$ 에서 $r$ 이 지워진다. 양성자의 톰슨 단면적은 $(m_e/m_p)^2$ 배로 작아 무시한다. (2) $L = 4\pi(6.674\times10^{-11})(1.989\times10^{30})(1.673\times10^{-27})(2.998\times10^8)/(6.65\times10^{-29}) = 1.26\times10^{31}\ \mathrm{W}$. 이보다 밝은 천체는 바깥층을 날려 보낸다. 블랙홀로 떨어지는 물질이 낼 수 있는 광도의 상한 어림으로 쓰인다.

</details>

**15.** 크기 $p_0$ 인 전기 쌍극자가 $xy$ 평면에서 각속도 $\omega$ 로 돈다: $\mathbf{p} = p_0(\cos\omega t\,\hat{\mathbf{x}} + \sin\omega t\,\hat{\mathbf{y}})$. (1) 이것을 위상이 $90^\circ$ 다른 두 직선 쌍극자의 합으로 보고 전체 일률을 구하시오. (2) 세기의 각 분포가 $1 + \cos^2\theta$ 에 비례함을 보이시오. (3) 회전축 방향과 회전면 방향에서 본 빛의 편광은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mu_0p_0^2\omega^4/6\pi c$ (2) 풀이 참고 (3) 축 방향: 원편광, 회전면 방향: 선편광

(1) 두 쌍극자의 복사는 위상이 $90^\circ$ 달라 시간 평균에서 간섭 항이 0이므로 일률이 더해진다: $2\times\mu_0p_0^2\omega^4/12\pi c$. (2) 방향 $\hat{\mathbf{n}}$ 에서 각 쌍극자의 세기는 $1 - n_x^2$, $1 - n_y^2$ 에 비례하고, 합은 $2 - (n_x^2 + n_y^2) = 2 - \sin^2\theta = 1 + \cos^2\theta$. (3) 축 방향에서는 같은 크기의 두 수직 성분이 $90^\circ$ 어긋나 원편광, 회전면 위에서는 시선에 수직인 성분 하나만 남아 선편광이다.

</details>

### 도전

**16.** 게 성운 펄서는 자전 주기 $P_s = 33.1\ \mathrm{ms}$, 주기 증가율 $\dot{P}_s = 4.21\times10^{-13}$, 관성 모멘트 약 $1.0\times10^{38}\ \mathrm{kg\cdot m^2}$ 이다. (1) 회전 에너지가 줄어드는 일률 $L = -dE_\text{rot}/dt$ 를 구하시오. (2) 이 일률이 모두 자전축에 수직인 자기 쌍극자 $\mathbf{m}$ 의 회전에서 나오는 복사라고 보고(문제 15 의 결과를 자기 쌍극자에 옮겨 쓴다) $m$ 을 구하시오. (3) 반지름 10 km 인 중성자별 적도 표면의 자기장 $B = \mu_0m/4\pi R^3$ 을 어림하시오. (4) 회전 진동수의 파장 $2\pi c/\Omega$ 와 별의 크기를 비교해 쌍극자 근사가 타당한지 판단하시오.

<!-- 그림 요청: 문제 16. 자전축(세로)을 가진 중성자별(구), 자기 쌍극자 m 이 자전축에 수직으로 기울어 별과 함께 돈다. 회전 방향 화살표 Ω 와 반지름 R 만 표시한다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $4.6\times10^{31}\ \mathrm{W}$ (2) $3.8\times10^{27}\ \mathrm{A\cdot m^2}$ (3) 약 $4\times10^8\ \mathrm{T}$ (4) 파장 약 $10^4\ \mathrm{km}$ 로 별보다 훨씬 커서 타당하다.

(1) $E_\text{rot} = \tfrac12I\Omega^2$, $\Omega = 2\pi/P_s$ 이므로 $L = I\Omega\lvert\dot\Omega\rvert = 4\pi^2I\dot{P}_s/P_s^3 = 4.6\times10^{31}\ \mathrm{W}$. (2) 회전하는 자기 쌍극자의 일률은 문제 15 처럼 두 배: $L = \mu_0m^2\Omega^4/6\pi c^3$. $\Omega = 190\ \mathrm{s^{-1}}$ 이므로 $m = \sqrt{6\pi c^3L/\mu_0\Omega^4} = 3.8\times10^{27}\ \mathrm{A\cdot m^2}$. (3) $B = 10^{-7}\times3.8\times10^{27}/10^{12} = 3.8\times10^8\ \mathrm{T}$. (4) $2\pi c/\Omega = 9.9\times10^6\ \mathrm{m}$ 로 별(10 km)의 약 1000 배이다.

**채점 포인트** ① 회전 에너지 감소율 ② 회전 쌍극자의 일률(두 배) ③ 표면 자기장 어림 ④ 원천 크기 ≪ 파장의 근사 조건 확인

</details>

**17.** 한 학생이 반파장 쌍극자의 복사 저항을 짧은 쌍극자 공식 $789(\ell/\lambda)^2$ 에 $\ell = \lambda/2$ 를 넣어 197 Ω 이라고 구했다. 다른 학생은 삼각형 전류 공식으로 49 Ω 을 얻었다. (1) 두 계산이 어떤 가정을 어겼는지 지적하시오. (2) 바른 값 73 Ω 이 두 값 사이에 있는 까닭을 전류 분포로 설명하시오. (3) 이 차이를 실험으로 확인할 방법을 하나 제안하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\ell \ll \lambda$ (모든 요소의 위상이 같다) 가정, 그리고 첫 계산은 고른 전류 가정 (2) 풀이 참고 (3) 풀이 참고

(1) 짧은 쌍극자 공식은 요소 사이의 위상 차 $k z\cos\theta$ 를 무시했다. $\ell = \lambda/2$ 에서는 이 위상 차가 최대 $\pi/2$ 로 무시할 수 없다. 첫 학생은 또 양 끝에서 0 이어야 할 전류를 고르다고 보았다. (2) 실제 분포 $\cos kz$ 의 평균은 $2/\pi = 0.64$ 로, 고른 전류(1)와 삼각형(0.5) 사이에 있다. 위상 차를 무시하면 $(0.64)^2\times197 = 80\ \Omega$ 쯤이 되고, 비스듬한 방향에서 위상 차가 복사를 조금 줄여 73 Ω 이 된다. (3) 안테나 분석기(벡터 회로망 분석기)로 공진 진동수에서 급전점 입력 임피던스의 실수부를 재거나, 같은 송신 전력에서 먼 거리의 장 세기를 짧은 쌍극자와 비교한다.

**채점 포인트** ① 위상 차 무시 가정의 위반 ② 전류 분포 가정의 차이 ③ 평균 전류로 본 크기 비교 ④ 측정량이 분명한 실험 제안

</details>

**18.** 예제 3 의 면전류가 $0 \le t \le T$ 동안만 흐르고 꺼진다. (1) $z > 0$ 에서 $\mathbf{E}(z, t)$ 를 구하고 그 모양을 설명하시오. (2) $K_0 = 10\ \mathrm{A/m}$, $T = 1.0\ \mu\mathrm{s}$ 일 때 단위 넓이당 복사된 전체 에너지를 구하고, 전원이 한 일과 비교하시오. (3) 펄스가 지나간 뒤 면 근처에 정자기장이 남지 않는 까닭을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $z/c < t < z/c + T$ 에서 $\mathbf{E} = -\tfrac12\mu_0cK_0\hat{\mathbf{x}}$, 그 밖에서 0 (2) $1.9\times10^{-2}\ \mathrm{J/m^2}$, 같다 (3) 풀이 참고

(1) 선형성에 따라 켠 전류와 $T$ 뒤에 켠 $-K_0$ 의 합이다. 폭 $cT = 300\ \mathrm{m}$ 의 사각 펄스가 양쪽으로 속력 $c$ 로 나아간다($\mathbf{B} = -\tfrac12\mu_0K_0\hat{\mathbf{y}}$ 가 함께 있다). (2) 양쪽 펄스의 에너지: $2\times\dfrac{E^2}{\mu_0c}T = \tfrac12\mu_0cK_0^2T = (1884)(10)(1.0\times10^{-6}) = 1.9\times10^{-2}\ \mathrm{J/m^2}$. 전원의 일 $\lvert E\rvert K_0T$ 와 같다. (3) 전류가 꺼진 뒤의 장은 전류가 없다는 정보가 도착한 곳($\lvert z\rvert < c(t - T)$)에서 0 이다. 정자기장은 전류가 계속 흐를 때만 있고, 켜고 끈 효과는 모두 펄스가 되어 떠난다.

**채점 포인트** ① 중첩으로 펄스 구성 ② 펄스 에너지 계산과 에너지 보존 확인 ③ 인과적 정보 도착으로 장이 사라짐을 설명

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- $\mathbf{B} = \nabla\times\mathbf{A}$, $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 로 쓰면 동차 맥스웰 방정식은 저절로 만족되고, 남은 두 방정식이 $V$, $\mathbf{A}$ 의 방정식이 된다.
- 게이지 변환 $\mathbf{A} \to \mathbf{A} + \nabla\lambda$, $V \to V - \partial\lambda/\partial t$ 는 장을 바꾸지 않는다. 쿨롱 게이지는 $V$ 가 순간적(푸아송), 로런츠 게이지는 네 성분 모두 $\Box^2V = -\rho/\varepsilon_0$, $\Box^2\mathbf{A} = -\mu_0\mathbf{J}$ 를 따른다.
- 지연 퍼텐셜은 원천을 지연 시각 $t_r = t - \lvert\mathbf{r}-\mathbf{r}'\rvert/c$ 에서 읽은 쿨롱 꼴 적분이다. 전하 보존이 로런츠 게이지를 보장한다. 장은 단순히 지연시키면 안 된다.
- 점전하의 리에나르–비헤르트 퍼텐셜 $V = q/[4\pi\varepsilon_0\kappa\lvert\mathbf{r}-\mathbf{r}'\rvert]$, $\mathbf{A} = \mathbf{v}V/c^2$ 의 $\kappa = 1 - \hat{\mathbf{n}}\cdot\boldsymbol{\beta}$ 는 델타 함수의 기울기 인수이다.
- 움직이는 전하의 장은 $1/r^2$ 의 속도장과 $1/r$ 의 가속도장으로 나뉜다. 복사는 가속도장에서만 나온다. 등속 전하의 장은 현재 위치에서 뻗고 옆 방향으로 $\gamma$ 배 세진다.
- 전기 쌍극자 복사($d \ll \lambda \ll r$): $\mathbf{E} \parallel \hat{\boldsymbol{\theta}}$, 세기 $\propto\sin^2\theta/r^2$, $\langle P\rangle = \mu_0p_0^2\omega^4/12\pi c$. 자기 쌍극자는 같은 무늬에 $\mathbf{E} \parallel \hat{\boldsymbol{\phi}}$, $\langle P\rangle = \mu_0m_0^2\omega^4/12\pi c^3$.
- 라머 공식 $P = \mu_0q^2a^2/6\pi c$, 리에나르 일반화에서 직선 가속은 $\gamma^6a^2$, 원운동은 $\gamma^4a^2$. 싱크로트론 손실은 바퀴당 $q^2\beta^3\gamma^4/3\varepsilon_0\rho$ 로 질량의 네제곱에 반비례한다.
- 안테나의 복사 저항: 짧은 쌍극자 $789(\ell/\lambda)^2\ \Omega$(삼각 전류면 $197(\ell/\lambda)^2$), 반파장 쌍극자 73 Ω, 지향성 1.64.
- 묶인 전자의 유도 쌍극자가 산란을 만든다: $\sigma = \tfrac{8\pi}{3}r_e^2\omega^4/[(\omega_0^2 - \omega^2)^2 + \Gamma^2\omega^2]$. 레일리 영역의 $\lambda^{-4}$ 가 파란 하늘·붉은 노을·$90^\circ$ 편광을, $\omega \gg \omega_0$ 의 톰슨 단면적이 자유 전자 산란을 준다.
- 복사 반작용 $\mathbf{F} = m\tau\dot{\mathbf{a}}$, $\tau = 2r_e/3c = 6.26\times10^{-24}\ \mathrm{s}$ 는 진동자에 감쇠율 $\tau\omega_0^2$ 를 준다.

| 주요 식 | 쓰임 |
|---|---|
| $\Box^2V = -\rho/\varepsilon_0$, $\Box^2\mathbf{A} = -\mu_0\mathbf{J}$, $\nabla\cdot\mathbf{A} + c^{-2}\dot{V} = 0$ | 로런츠 게이지의 퍼텐셜 방정식 |
| $V = \dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\dfrac{\rho(\mathbf{r}', t_r)}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'$ | 지연 퍼텐셜 |
| $V = \dfrac{q}{4\pi\varepsilon_0\kappa\lvert\mathbf{r}-\mathbf{r}'\rvert}$, $\mathbf{A} = \dfrac{\mathbf{v}}{c^2}V$ | 리에나르–비헤르트 퍼텐셜 |
| $\mathbf{E}_\text{rad} = \dfrac{\mu_0}{4\pi r}\hat{\mathbf{r}}\times(\hat{\mathbf{r}}\times\ddot{\mathbf{p}})$ | 쌍극자 복사장 |
| $P = \dfrac{\mu_0\ddot{p}^2}{6\pi c}$, $P = \dfrac{\mu_0\ddot{m}^2}{6\pi c^3}$ | 전기·자기 쌍극자 일률 |
| $P = \dfrac{\mu_0q^2a^2}{6\pi c}$ | 라머 공식 |
| $\Delta E = \dfrac{q^2\beta^3\gamma^4}{3\varepsilon_0\rho}$ | 싱크로트론 손실(바퀴당) |
| $R_\text{rad} = \frac{2\pi}{3}Z_0(\ell/\lambda)^2$; 73 Ω | 짧은·반파장 쌍극자 |
| $\sigma = \tfrac{8\pi}{3}k^4\alpha'^2$, $\sigma_T = \tfrac{8\pi}{3}r_e^2$ | 레일리·톰슨 산란 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 게이지 변환 | 장을 바꾸지 않는 퍼텐셜의 변환 $\mathbf{A} \to \mathbf{A} + \nabla\lambda$, $V \to V - \partial_t\lambda$ |
| 로런츠 게이지 | $\nabla\cdot\mathbf{A} + c^{-2}\partial_tV = 0$ 으로 고른 게이지 |
| 지연 시각 | 원천을 떠난 빛이 관측점에 도착하는 데 걸린 시간만큼 앞선 시각 $t - \lvert\mathbf{r}-\mathbf{r}'\rvert/c$ |
| 지연 퍼텐셜 | 원천을 지연 시각에서 계산한 퍼텐셜 |
| 리에나르–비헤르트 퍼텐셜 | 임의로 움직이는 점전하의 정확한 퍼텐셜 |
| 속도장·가속도장 | 움직이는 전하의 장 가운데 $1/r^2$ 로 줄어드는 부분과 가속도에 비례해 $1/r$ 로 줄어드는 부분 |
| 복사 | 무한히 먼 곳까지 빠져나가 돌아오지 않는 전자기 에너지 |
| 복사 구역 | 원천에서 파장보다 훨씬 먼($kr \gg 1$) 영역 |
| 라머 공식 | 느린 가속 전하의 복사 일률 $\mu_0q^2a^2/6\pi c$ |
| 제동 복사 | 전하가 다른 전하의 장에서 감속·편향될 때 내는 연속 복사 |
| 싱크로트론 복사 | 빠른 전하가 자기장 속에서 원운동하며 앞쪽 좁은 원뿔로 내는 복사 |
| 복사 저항 | 안테나가 복사로 내는 일률을 급전 전류로 나타낸 등가 저항 |
| 지향성 | 가장 센 방향의 세기와 고르게 낼 때의 세기의 비 |
| 레일리 산란 | 파장보다 작은 입자의 비공명 산란, $\lambda^{-4}$ 에 비례 |
| 톰슨 산란 | 자유 전자의 진동수 무관 산란, 단면적 $\tfrac{8\pi}{3}r_e^2$ |
| 복사 반작용 | 복사하는 전하가 자기 복사장에서 받는 되먹임 힘 |

### 다음 단원으로

이 단원에서 퍼텐셜 $V$ 와 $\mathbf{A}$ 는 로런츠 게이지에서 똑같은 파동 방정식을 따랐고, 움직이는 전하의 장에는 $\gamma$ 가 자연스럽게 나타났으며, 복사 일률은 모든 관성 기준틀에서 같았다. 이것은 전자기학이 처음부터 특수 상대성 이론과 맞물려 있다는 신호이다. 「전자기학 10. 전기역학과 상대성 이론」에서는 $V/c$ 와 $\mathbf{A}$ 를 4-퍼텐셜로, $\mathbf{E}$ 와 $\mathbf{B}$ 를 하나의 전자기장 텐서로 묶어 맥스웰 방정식을 공변 꼴로 쓰고, 이 단원에서 결과만 본 등속 전하의 장을 로런츠 변환으로 다시 얻는다. 한편 고전 쌍극자 복사는 「양자역학 11」의 자발 방출과 아인슈타인 계수로 이어진다.
