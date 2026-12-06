# 전자기학 1. 정전기학 — 쿨롱 법칙에서 장의 미분 방정식으로
<!-- prev: uphy-8, umath-3, umath-8 -->
<!-- next: emag-2 -->

> [!NOTE]
> **이 단원의 범위**
> - 쿨롱 법칙과 중첩 원리, 연속 전하 분포(선·면·부피 전하)의 전기장
> - 디랙 델타 함수와 점전하: $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$
> - 전기장의 발산과 회전: 가우스 법칙(적분형·미분형)과 $\nabla\times\mathbf{E} = 0$
> - 전위, 푸아송 방정식과 라플라스 방정식
> - 경계면에서의 조건(전기장의 불연속과 전위의 연속)
> - 정전기 에너지: 전하 배치에 드는 일, 장의 에너지 밀도
> - 도체: 정전 평형의 성질, 유도 전하, 표면이 받는 힘, 전기 용량

**학습 목표**

1. 쿨롱 법칙과 중첩 원리로 선·면·부피 전하 분포의 전기장을 적분해 구하고, 결과를 극한(먼 곳, 무한히 긴 분포)과 차원으로 점검할 수 있다.
2. 디랙 델타 함수로 점전하·선전하·면전하를 전하 밀도로 나타내고, $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$을 유도할 수 있다.
3. 쿨롱 법칙에서 출발해 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$와 $\nabla\times\mathbf{E} = 0$을 유도하고, 적분형과 미분형 가우스 법칙을 상황에 맞게 골라 쓸 수 있다.
4. 전위를 정의하고 $\rho$, $\mathbf{E}$, $V$ 세 양을 서로 바꾸는 여섯 가지 관계(적분과 미분)를 쓰며, 푸아송 방정식을 1차원 문제(반도체 접합 등)에 적용할 수 있다.
5. 면전하가 있는 경계에서 전기장과 전위가 따르는 조건을 유도하고 적용할 수 있다.
6. 전하 배치의 일 $W = \frac{1}{2}\int\rho V\,d\tau$와 장의 에너지 $W = \frac{\varepsilon_0}{2}\int E^2\,d\tau$가 같음을 보이고, 원자핵·이온 결정 같은 실제 계의 정전기 에너지를 어림할 수 있다.
7. 정전 평형 도체의 성질을 장의 방정식으로 증명하고, 유도 전하·표면이 받는 힘·전기 용량을 계산할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 과목 길잡이(적분형 법칙 → 미분형 장 방정식), 일반물리학의 쿨롱·가우스 법칙과 전위, 수학 도구의 발산·회전 정리와 델타 함수 |
| STEP 2. 기초 다지기 | 분리 벡터와 원천점·관측점, 발산·회전과 두 적분 정리, 3차원 델타 함수 |
| STEP 3. 핵심 개념 | 쿨롱 법칙과 연속 분포 → 델타 함수와 점전하 → 가우스 법칙 → 회전 → 전위 → 푸아송·라플라스 방정식 → 경계 조건 → 전하 배치의 일 → 장의 에너지 → 도체 → 표면의 힘 → 전기 용량 |
| STEP 4. 오개념 바로잡기 | "가우스 법칙으로 언제나 전기장을 구할 수 있다", "정전기 에너지는 중첩된다", "도체 표면의 전하는 $\sigma/\varepsilon_0$의 장을 느낀다" 같은 착각 |
| STEP 5. 대학원·연구로 | 점전하의 자체 에너지와 고전 전자 반지름, 디바이 차폐와 푸아송–볼츠만 방정식 |
| STEP 6. 생활·산업·진로 | 반도체 접합, 정전 척과 MEMS 구동기, 정전 집진기, 이온 트랩 |

---

## 🗺️ 단원 들어가기

일반물리학에서 우리는 전기장을 '적분'으로 다루었다. 가우스 법칙은 닫힌 곡면 전체의 선속을, 전위차는 경로 전체의 선적분을 말했다. 이 말투는 대칭이 높은 문제를 단숨에 풀어 주지만, 한 가지를 감춘다. **전기장은 공간의 각 점에서 무엇을 하는가?** 곡면 전체가 아니라 바로 이 점에서, 전기장은 주변의 전하와 어떻게 묶여 있는가?

전자기학은 이 질문에 네 개의 **미분 방정식**으로 답한다. 맥스웰 방정식이다. 이 과목 전체는 그 네 식을 하나씩 세우고 푸는 여정이다. 이 단원은 그중 정지한 전하에 해당하는 두 식부터 세운다.

$$
\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}, \qquad \nabla\times\mathbf{E} = 0
$$

첫 식은 "전기장선은 양전하에서 솟아나 음전하로 빨려 든다", 둘째 식은 "정전기장은 소용돌이치지 않는다"를 한 점의 언어로 말한다. 두 식에서 전위와 **푸아송 방정식** $\nabla^2V = -\rho/\varepsilon_0$이 나오고, 정전기학의 거의 모든 문제는 "주어진 전하와 경계 조건에서 이 방정식을 푸는 일"로 바뀐다. 반도체 접합의 공핍층, 원자핵의 쿨롱 에너지, 정전 척이 웨이퍼를 붙드는 힘이 모두 이 틀에서 계산된다.

```mermaid
flowchart LR
    A["쿨롱 법칙<br/>중첩 원리"] --> B["연속 분포의<br/>전기장 적분"]
    A --> C["델타 함수<br/>점전하의 발산"]
    C --> D["가우스 법칙<br/>∇·E = ρ/ε₀"]
    A --> E["회전 없음<br/>∇×E = 0"]
    E --> F["전위<br/>E = −∇V"]
    D --> G["푸아송 방정식<br/>∇²V = −ρ/ε₀"]
    F --> G
    D --> H["경계 조건<br/>면전하에서의 불연속"]
    F --> I["정전기 에너지<br/>½∫ρV, ½ε₀∫E²"]
    H --> J["도체<br/>유도 전하·압력·용량"]
    I --> J
    G --> K["다음 단원<br/>라플라스 방정식 풀기"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 과목 길잡이 — 적분형 법칙에서 미분형 장 방정식으로

일반물리학의 전자기 법칙 네 가지(가우스 법칙, 자기 홀극이 없음, 패러데이 법칙, 앙페르 법칙)는 모두 **적분형**이었다. 수학 도구 3 '발산 정리'와 '스토크스 정리'를 쓰면 각 법칙은 한 점에서 성립하는 **미분형**으로 바뀐다. 이 과목의 단원들은 다음 순서로 그 네 식을 완성하고, 그 결과(전자기파, 복사, 상대성 이론)를 따라간다.

| 단원 | 세우는 식 | 핵심 질문 |
|---|---|---|
| 전자기학 1~3 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{E} = 0$ (물질 속에서는 $\nabla\cdot\mathbf{D} = \rho_f$) | 정지한 전하는 어떤 장을 만드는가 |
| 전자기학 4~5 | $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ | 정상 전류는 어떤 장을 만드는가 |
| 전자기학 6 | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, 변위 전류 | 시간에 따라 변하면 무엇이 달라지는가 |
| 전자기학 7~10 | 보존 법칙, 파동, 복사, 공변 형식 | 장은 에너지와 운동량을 나르는 실체인가 |

이 단원의 $\nabla\times\mathbf{E} = 0$은 정전기에서만 맞는 식이다. 전자기학 6에서 오른쪽에 $-\partial\mathbf{B}/\partial t$가 붙는다. 그러니 이 단원에서 $\nabla\times\mathbf{E} = 0$에 기대어 얻는 결과(전위의 존재, 경로 무관성)는 **정적인 경우에 한정된다**는 점을 기억해 두자.

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전기장과 전위」 '연속 전하 분포의 전기장' | 막대·고리·원판의 축 위 전기장을 $dq$ 적분으로 | 원천점과 관측점을 구별하는 **분리 벡터**로 임의 분포의 일반식 $\mathbf{E}(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}')(\mathbf{r} - \mathbf{r}')/\lvert\mathbf{r} - \mathbf{r}'\rvert^3\,d\tau'$ |
| 일반물리학 「전기장과 전위」 '가우스 법칙', '도체의 정전 평형' | 적분형 가우스 법칙과 세 가지 대칭, 도체의 네 가지 성질 | 쿨롱 법칙에서 **미분형** $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$를 유도, 도체의 성질을 장의 방정식으로 **증명** |
| 일반물리학 「전기장과 전위」 '전위', '축전기' | $\Delta V = -\int\mathbf{E}\cdot d\mathbf{s}$, $\mathbf{E} = -\nabla V$, $W = \sum kq_iq_j/r_{ij}$, $u = \frac{1}{2}\varepsilon_0E^2$ | 전위의 존재를 $\nabla\times\mathbf{E} = 0$에서 **증명**, 푸아송 방정식, $u = \frac{1}{2}\varepsilon_0E^2$를 $\frac{1}{2}\int\rho V$에서 **유도**하고 자체 에너지 문제를 짚는다 |
| 수학 도구 3 「벡터와 벡터 미적분」 '발산', '회전', '발산 정리', '스토크스 정리', '보존력과 퍼텐셜' | $\nabla\cdot$, $\nabla\times$의 계산, 두 적분 정리, $\nabla^2(1/r) = 0$ ($r \ne 0$)과 원점의 점 원천 | 두 정리를 써서 적분형 ↔ 미분형을 오가고, 원점의 점 원천을 델타 함수로 정확히 다룬다 |
| 수학 도구 8 「편미분방정식과 특수 함수」 '디랙 델타 함수', '라플라스 방정식' | $\delta(x)$의 정의와 거르기 성질, $\delta^3(\mathbf{r})$, 라플라스 방정식의 경계값 문제 | 점전하의 밀도 $\rho = q\,\delta^3(\mathbf{r} - \mathbf{r}_0)$, 푸아송 방정식의 해를 쿨롱 적분으로. 라플라스 방정식을 **푸는 방법**은 다음 단원 |

### 준비 운동 (사전 진단)

**Q1.** 반지름 $R$인 구에 전하 $Q$가 고르게 퍼져 있다. 중심에서 $r < R$인 곳의 전기장 크기를 가우스 법칙으로 쓰시오.

**Q2.** $\mathbf{F} = (x^2,\ 2y,\ -z)$의 발산과 회전을 구하시오.

**Q3.** $\displaystyle\int_{-\infty}^{\infty}(x^2 + 3)\,\delta(x - 2)\,dx$와 $\displaystyle\int_{-1}^{1}\cos x\,\delta(x - 5)\,dx$를 계산하시오.

**Q4.** 전위가 $V(x, y) = 3x^2y\ (\mathrm{V})$($x$, $y$는 m)로 주어질 때 점 $(1, 2)$에서 전기장 벡터를 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Qr}{R^3}$. 반지름 $r$인 가우스 구면 안의 전하가 $Q(r/R)^3$이기 때문이다. STEP 3 ③에서 같은 결과를 미분형 가우스 법칙으로도 얻는다.

**Q2.** $\nabla\cdot\mathbf{F} = 2x + 2 - 1 = 2x + 1$, $\nabla\times\mathbf{F} = 0$ (각 성분이 자기 변수에만 의존하므로 교차 미분이 모두 0이다).

**Q3.** $2^2 + 3 = 7$. 둘째는 $x = 5$가 적분 구간 $[-1, 1]$ 밖이므로 0.

**Q4.** $\mathbf{E} = -\nabla V = -(6xy,\ 3x^2) = (-12,\ -3)\ \mathrm{V/m}$.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 원천점과 관측점 — 분리 벡터

연속 분포를 다룰 때는 위치가 두 종류이다. 전하가 있는 **원천점** $\mathbf{r}'$(프라임을 붙인다)과 장을 재는 **관측점** $\mathbf{r}$이다. 원천점에서 관측점을 향하는 벡터 $\mathbf{r} - \mathbf{r}'$를 **분리 벡터**라 한다. 이 과목에서는 분리 벡터에 따로 글자를 붙이지 않고 늘 $\mathbf{r} - \mathbf{r}'$로 쓴다(반지름 $R$ 같은 다른 기호와 섞이지 않게). 그 크기는 $\lvert\mathbf{r} - \mathbf{r}'\rvert = \sqrt{(x - x')^2 + (y - y')^2 + (z - z')^2}$, 단위 벡터는 $(\mathbf{r} - \mathbf{r}')/\lvert\mathbf{r} - \mathbf{r}'\rvert$이다.

적분 변수는 원천점 좌표 $(x', y', z')$이고, 관측점 좌표는 적분하는 동안 상수이다. $\nabla$는 특별히 밝히지 않으면 **관측점 좌표**에 대한 미분이다. 수학 도구 3 '기울기'에서 익힌 $\nabla(1/r) = -\hat{\mathbf{r}}/r^2$을 원점이 $\mathbf{r}'$인 경우로 옮기면

$$
\begin{aligned}
\nabla\frac{1}{\lvert\mathbf{r} - \mathbf{r}'\rvert} &= -\frac{\mathbf{r} - \mathbf{r}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3} \\
\nabla'\frac{1}{\lvert\mathbf{r} - \mathbf{r}'\rvert} &= +\frac{\mathbf{r} - \mathbf{r}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3}
\end{aligned}
$$

원천점 좌표로 미분하는 $\nabla'$는 부호가 반대이다. $\lvert\mathbf{r} - \mathbf{r}'\rvert$가 $\mathbf{r}$과 $\mathbf{r}'$의 차에만 의존하기 때문이다.

#### 예제 1 — 분리 벡터 계산

원천점 $\mathbf{r}' = (1, 0, 2)\ \mathrm{m}$에 점전하 $q = 4.0\ \mathrm{nC}$이 있다. 관측점 $\mathbf{r} = (4, 4, 2)\ \mathrm{m}$에서 분리 벡터와 그 단위 벡터, 전기장 벡터를 구하시오.

**풀이**
$\mathbf{r} - \mathbf{r}' = (3, 4, 0)\ \mathrm{m}$, $\lvert\mathbf{r} - \mathbf{r}'\rvert = 5\ \mathrm{m}$, 단위 벡터 $(0.6, 0.8, 0)$.
$E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{\lvert\mathbf{r} - \mathbf{r}'\rvert^2} = \dfrac{8.988\times10^9\times4.0\times10^{-9}}{25} = 1.44\ \mathrm{V/m}$이므로 $\mathbf{E} = (0.863,\ 1.15,\ 0)\ \mathrm{V/m}$.

**점검** 전기장이 원천점에서 관측점 쪽(양전하에서 멀어지는 쪽)을 향하고, 크기는 거리의 제곱에 반비례한다. 원천점과 관측점을 바꾸어 쓰면 방향이 거꾸로 나오니, 분리 벡터 $\mathbf{r} - \mathbf{r}'$은 늘 '원천 → 관측'이다.

### 디딤돌 2. 발산·회전과 두 적분 정리

수학 도구 3에서 익힌 것을 장의 언어로 정리한다. 미소 부피 $d\tau$(부피 요소, 전위 $V$와 섞이지 않게 이 과목에서는 $d\tau$로 쓴다)와 면 요소 $d\mathbf{a}$(바깥 방향 법선)를 쓴다.

| 연산·정리 | 식 | 장에 대해 말해 주는 것 |
|---|---|---|
| 발산 | $\nabla\cdot\mathbf{E} = \dfrac{\partial E_x}{\partial x} + \dfrac{\partial E_y}{\partial y} + \dfrac{\partial E_z}{\partial z}$ | 그 점에서 장선이 솟아나는 정도 |
| 회전 | $\nabla\times\mathbf{E}$ ($z$ 성분 $\partial_xE_y - \partial_yE_x$) | 그 점 주위로 장이 소용돌이치는 정도 |
| 발산 정리 | $\displaystyle\oint_S\mathbf{E}\cdot d\mathbf{a} = \int_V(\nabla\cdot\mathbf{E})\,d\tau$ | 곡면의 선속 = 안쪽 솟아남의 합 |
| 스토크스 정리 | $\displaystyle\oint_C\mathbf{E}\cdot d\mathbf{l} = \int_S(\nabla\times\mathbf{E})\cdot d\mathbf{a}$ | 고리의 순환 = 안쪽 소용돌이의 합 |
| 구면 좌표의 발산 | $\nabla\cdot\mathbf{E} = \dfrac{1}{r^2}\dfrac{\partial(r^2E_r)}{\partial r} + \dfrac{1}{r\sin\theta}\dfrac{\partial(\sin\theta\,E_\theta)}{\partial\theta} + \dfrac{1}{r\sin\theta}\dfrac{\partial E_\phi}{\partial\phi}$ | 구 대칭 문제에서 첫 항만 남는다 |
| 원통 좌표의 발산 | $\nabla\cdot\mathbf{E} = \dfrac{1}{s}\dfrac{\partial(sE_s)}{\partial s} + \dfrac{1}{s}\dfrac{\partial E_\phi}{\partial\phi} + \dfrac{\partial E_z}{\partial z}$ | 원통 대칭 문제에서 첫 항만 남는다 |

"어떤 영역에서나 $\int_V f\,d\tau = 0$이면 모든 점에서 $f = 0$"이라는 논리(수학 도구 3 '발산 정리'의 쓰임)가 적분형을 미분형으로 바꾸는 열쇠이다.

#### 예제 2 — 구면 좌표의 발산

$\mathbf{E} = E_0\left(\dfrac{r}{a}\right)^n\hat{\mathbf{r}}$의 발산을 구하시오. $n$이 얼마일 때 원점 밖에서 발산이 0인가?

**풀이** $r^2E_r = E_0r^{n+2}/a^n$이므로

$$
\nabla\cdot\mathbf{E} = \frac{1}{r^2}\frac{d}{dr}\left(\frac{E_0r^{n+2}}{a^n}\right) = (n + 2)\frac{E_0}{a}\left(\frac{r}{a}\right)^{n-1}
$$

$n = -2$, 즉 역제곱 장일 때만 원점 밖의 발산이 0이다. $n = 1$(균일하게 대전된 구의 내부 장)이면 발산이 $3E_0/a$로 일정하다. 전하 밀도가 일정하다는 뜻이며 STEP 3 ③에서 다시 만난다.

### 디딤돌 3. 3차원 델타 함수

수학 도구 8 '디랙 델타 함수'에서 익힌 $\delta(x)$를 세 방향으로 곱한 것이 3차원 델타 함수이다.

$$
\begin{aligned} \delta^3(\mathbf{r} - \mathbf{r}_0) &= \delta(x - x_0)\delta(y - y_0)\delta(z - z_0) \\ \int_{\text{전체}}\delta^3(\mathbf{r} - \mathbf{r}_0)\,d\tau &= 1 \end{aligned}
$$

$$
\int_V f(\mathbf{r})\,\delta^3(\mathbf{r} - \mathbf{r}_0)\,d\tau = \begin{cases} f(\mathbf{r}_0) & (\mathbf{r}_0 \in V) \\ 0 & (\mathbf{r}_0 \notin V) \end{cases}
$$

$\delta^3$의 단위는 $\mathrm{m^{-3}}$(부피의 역수)이다. 그래서 $q\,\delta^3(\mathbf{r} - \mathbf{r}_0)$는 단위가 $\mathrm{C/m^3}$인 **전하 밀도**가 된다. 점전하·선전하·면전하를 모두 하나의 $\rho$로 쓸 수 있다는 것이 이 함수의 쓸모이다(STEP 3 ②).

#### 예제 3 — 3차원 거르기

(1) $\displaystyle\int_{\text{전체}}(x^2 + yz)\,\delta^3(\mathbf{r} - \mathbf{a})\,d\tau$, $\mathbf{a} = (1, 2, 3)$ (2) 한 변이 2인 정육면체($-1 \le x, y, z \le 1$)에서 $\displaystyle\int r^2\,\delta^3(\mathbf{r} - \mathbf{b})\,d\tau$, $\mathbf{b} = (0.5, 0.5, 0.5)$와 $\mathbf{b} = (2, 0, 0)$의 경우.

**풀이**
(1) $\mathbf{r} = \mathbf{a}$의 값: $1 + 2\times3 = 7$.
(2) $\mathbf{b} = (0.5, 0.5, 0.5)$는 정육면체 안에 있으므로 $r^2 = 0.75$. $\mathbf{b} = (2, 0, 0)$은 밖이므로 0.

---

## STEP 3. 📘 핵심 개념

### ① 쿨롱 법칙과 연속 전하 분포의 전기장

#### 출발점: 두 실험 사실

정전기학 전체는 두 실험 사실 위에 선다.

1. **쿨롱 법칙** — 원점에 정지한 점전하 $q$가 $\mathbf{r}$에 있는 시험 전하 $Q$에 주는 힘은 $\mathbf{F} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{qQ}{r^2}\hat{\mathbf{r}}$이다. 거리의 지수 2는 실험으로 매우 높은 정밀도까지 확인되었다(STEP 5).
2. **중첩 원리(superposition principle)** — 여러 전하가 $Q$에 주는 힘은 각 전하가 혼자 있을 때 주는 힘의 벡터합이다. 두 전하 사이의 힘은 제3의 전하가 있어도 바뀌지 않는다.

시험 전하로 나눈 $\mathbf{E} = \mathbf{F}/Q$가 **전기장**이다. 중첩 원리 덕분에 $\mathbf{E}$는 원천 전하들만의 함수가 되고, 전하 분포가 연속이면 합이 적분이 된다.

$$
\begin{aligned} \mathbf{E}(\mathbf{r}) &= \frac{1}{4\pi\varepsilon_0}\int\frac{\mathbf{r} - \mathbf{r}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3}\,dq' \\
dq' &= \begin{cases} \lambda(\mathbf{r}')\,dl' & \text{선전하} \\ \sigma(\mathbf{r}')\,da' & \text{면전하} \\ \rho(\mathbf{r}')\,d\tau' & \text{부피 전하} \end{cases} \end{aligned}
$$

분리 벡터의 방향이 적분 변수 $\mathbf{r}'$에 따라 바뀌므로, 실제 계산은 **성분별로** 한다. 단위 벡터 $\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}}$는 상수이므로 적분 밖으로 꺼낼 수 있지만, $\hat{\mathbf{r}}$, $\hat{\boldsymbol{\theta}}$ 같은 곡선 좌표의 단위 벡터는 위치에 따라 바뀌므로 적분 밖으로 꺼내면 안 된다.

> [!TIP]
> 💡 **계산 순서** — ① 원천점 $\mathbf{r}'$과 관측점 $\mathbf{r}$을 좌표로 쓴다 → ② $\mathbf{r} - \mathbf{r}'$과 $\lvert\mathbf{r} - \mathbf{r}'\rvert$을 쓴다 → ③ 대칭으로 사라지는 성분을 먼저 지운다 → ④ 남은 성분을 직교 성분으로 적분한다 → ⑤ 먼 곳 극한(점전하처럼 보이는가)과 가까운 곳 극한(무한 분포처럼 보이는가)으로 점검한다.

#### 예제 4 — 유한한 선전하: 두 극한이 하나의 식에

길이 $2L$인 곧은 선분에 전하 $Q$가 고르게 퍼져 있다($\lambda = Q/2L$). 선분의 수직 이등분선 위, 선분에서 거리 $z$인 점의 전기장을 구하시오. 또 $L = 0.50\ \mathrm{m}$, $Q = 10\ \mathrm{nC}$일 때 $z = 0.10\ \mathrm{m}$에서의 값을 무한 직선 근사와 비교하시오.

<!-- 그림 요청: 유한 선전하의 전기장 계산 도식. x축 위 −L에서 +L까지 굵은 선분(선전하 λ), 원점 O. z축 위 관측점 P(0, 0, z). 선분 위 임의의 원천점 x′에서 P로 향하는 분리 벡터 r − r′(길이 √(z²+x′²))를 화살표로, x′ 지점의 미소 길이 dx′ 표시. x′와 −x′에 있는 두 원천점이 P에 만드는 dE 벡터 두 개를 그려 x 성분은 상쇄되고 z 성분만 남음을 보인다. 각 θ(분리 벡터가 z축과 이루는 각) 표시. -->

**풀이**
① 원천점 $\mathbf{r}' = (x', 0, 0)$, 관측점 $\mathbf{r} = (0, 0, z)$, $\mathbf{r} - \mathbf{r}' = (-x', 0, z)$, $\lvert\mathbf{r} - \mathbf{r}'\rvert = \sqrt{z^2 + x'^2}$.
② $x'$과 $-x'$의 기여는 $x$ 성분이 서로 지워진다. $z$ 성분만 남는다.

$$
\begin{aligned} E_z &= \frac{1}{4\pi\varepsilon_0}\int_{-L}^{L}\frac{\lambda\,z}{(z^2 + x'^2)^{3/2}}\,dx' \\ &= \frac{1}{4\pi\varepsilon_0}\frac{2\lambda L}{z\sqrt{z^2 + L^2}} \end{aligned}
$$

(적분 $\int dx'/(z^2 + x'^2)^{3/2} = x'/(z^2\sqrt{z^2 + x'^2})$을 썼다.)

③ **극한 점검**
- $z \gg L$: $\sqrt{z^2 + L^2} \to z$이므로 $E_z \to \dfrac{1}{4\pi\varepsilon_0}\dfrac{2\lambda L}{z^2} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{z^2}$ — 멀리서는 점전하.
- $L \gg z$: $E_z \to \dfrac{1}{4\pi\varepsilon_0}\dfrac{2\lambda}{z} = \dfrac{\lambda}{2\pi\varepsilon_0z}$ — 가까이서는 무한 직선.

④ 수치: $\lambda = 1.0\times10^{-8}\ \mathrm{C/m}$이므로

$$
\begin{aligned} E_z &= \frac{(8.988\times10^9)(2)(1.0\times10^{-8})(0.50)}{0.10\sqrt{0.010 + 0.25}} \\ &= 1.76\times10^3\ \mathrm{V/m} \end{aligned}
$$

무한 직선 근사는 $\lambda/2\pi\varepsilon_0z = 1.80\times10^3\ \mathrm{V/m}$로, 차이는 약 2 %이다. 비율은 $L/\sqrt{z^2 + L^2} = 0.981$이다.

**의미** 하나의 정확한 식이 두 근사를 모두 품고 있다. "언제 무한 직선으로 보아도 되는가?"라는 질문에 $z/L$의 크기로 답할 수 있다. $z/L = 0.2$이면 2 %의 오차이다.

#### 예제 5 — 구 껍질의 전기장을 직접 적분하기

반지름 $R$인 구 껍질에 면전하 $\sigma$가 고르게 퍼져 있다. 중심에서 거리 $z$인 점의 전기장을 쿨롱 적분으로 구하시오(가우스 법칙을 쓰지 않는다).

<!-- 그림 요청: 구 껍질의 직접 적분 도식. 원점을 중심으로 반지름 R인 구 껍질(단면 원), z축 위 관측점 P(0, 0, z)는 껍질 밖(z > R)에 둔다. 껍질 위 원천점(극각 θ′)에서 P로 향하는 분리 벡터 r − r′, 같은 θ′의 고리 띠(폭 R dθ′, 반지름 R sinθ′)를 음영으로 표시. |r − r′|² = R² + z² − 2Rz cosθ′ 를 이름표로. 고리 띠의 기여는 대칭으로 z 성분만 남음을 작은 화살표로. -->

**풀이**
관측점을 $z$축 위에 둔다. 원천점 $\mathbf{r}' = R(\sin\theta'\cos\phi', \sin\theta'\sin\phi', \cos\theta')$, $da' = R^2\sin\theta'\,d\theta'\,d\phi'$이다. 대칭으로 $x$, $y$ 성분은 사라지고, $\lvert\mathbf{r} - \mathbf{r}'\rvert^2 = R^2 + z^2 - 2Rz\cos\theta'$, 분리 벡터의 $z$ 성분은 $z - R\cos\theta'$이다.

$$
\begin{aligned} E_z = \frac{\sigma R^2}{4\pi\varepsilon_0}&\int_0^{2\pi}\!\!d\phi' \\ \times&\int_0^{\pi}\frac{(z - R\cos\theta')\sin\theta'}{(R^2 + z^2 - 2Rz\cos\theta')^{3/2}}\,d\theta' \end{aligned}
$$

$u = \cos\theta'$로 바꾸면 안쪽 적분은 $\displaystyle\int_{-1}^{1}\frac{z - Ru}{(R^2 + z^2 - 2Rzu)^{3/2}}du$이고, 원시 함수는 $\dfrac{zu - R}{z^2\sqrt{R^2 + z^2 - 2Rzu}}$이다(미분해 확인할 수 있다). 양 끝값을 넣으면

$$
\begin{aligned} \int_{-1}^{1}(\cdots)\,du &= \frac{1}{z^2}\left[\frac{z - R}{\lvert z - R\rvert} + 1\right] \\ &= \begin{cases} 2/z^2 & (z > R) \\ 0 & (z < R) \end{cases} \end{aligned}
$$

$u = 1$의 제곱근이 $\sqrt{(z - R)^2} = \lvert z - R\rvert$라는 점이 결과를 둘로 가른다. 따라서

$$
\begin{aligned} E_z &= \frac{\sigma R^2\cdot2\pi}{4\pi\varepsilon_0}\cdot\frac{2}{z^2} = \frac{1}{4\pi\varepsilon_0}\frac{Q}{z^2} && (z > R) \\ E_z &= 0 && (z < R) \end{aligned}
$$

($Q = 4\pi R^2\sigma$.)

**의미** 뉴턴이 중력에서 증명한 껍질 정리를 전기에서 다시 얻었다. 껍질 안에서 전기장이 0인 것은 가까운 쪽 전하(적지만 가깝다)와 먼 쪽 전하(많지만 멀다)의 기여가 **역제곱 법칙일 때만** 정확히 상쇄되기 때문이다. 같은 결과를 ③에서 가우스 법칙으로 한 줄에 얻는다. 가우스 법칙은 이런 적분의 지름길이다.

#### ✔ 바로 확인

1. (O/X) 연속 분포의 전기장을 적분할 때 구면 좌표의 단위 벡터 $\hat{\mathbf{r}}'$을 적분 밖으로 꺼내도 된다.
2. 빈칸: 분리 벡터 $\mathbf{r} - \mathbf{r}'$은 (    )점에서 (    )점을 향한다.
3. 예제 4의 결과에서 $z = L$일 때 전기장은 무한 직선 근사의 몇 배인가?

<details>
<summary>정답</summary>

1. X — $\hat{\mathbf{r}}'$은 원천점의 위치에 따라 방향이 바뀐다. 직교 단위 벡터로 바꾸어 성분별로 적분한다.
2. 원천, 관측 — 관측점 $\mathbf{r}$에서 원천점 $\mathbf{r}'$을 뺀 벡터이다.
3. $1/\sqrt{2} \approx 0.71$배 — 비율 $L/\sqrt{z^2 + L^2}$에 $z = L$을 넣는다.

</details>

### ② 디랙 델타 함수와 점전하

#### 역제곱 장의 수수께끼

디딤돌 2의 예제 2에서 $\hat{\mathbf{r}}/r^2$의 발산은 원점 밖에서 0이었다. 그런데 원점을 감싸는 반지름 $R$인 구면의 선속을 직접 계산하면

$$
\oint\frac{\hat{\mathbf{r}}}{r^2}\cdot d\mathbf{a} = \int\frac{1}{R^2}\,R^2\sin\theta\,d\theta\,d\phi = 4\pi
$$

로 0이 아니다. 발산 정리가 성립하려면 원점에서 $\nabla\cdot(\hat{\mathbf{r}}/r^2)$의 부피 적분이 $4\pi$여야 한다. 원점 밖에서는 0이고, 원점이 포함된 부피에 대해서는 적분이 $4\pi$인 '함수'. 바로 $4\pi\delta^3(\mathbf{r})$이다.

> [!IMPORTANT]
> **점 원천의 발산**
> $$\begin{aligned} \nabla\cdot\frac{\hat{\mathbf{r}}}{r^2} &= 4\pi\delta^3(\mathbf{r}) \\ \nabla\cdot\frac{\mathbf{r} - \mathbf{r}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3} &= 4\pi\delta^3(\mathbf{r} - \mathbf{r}') \end{aligned}$$
> $\hat{\mathbf{r}}/r^2 = -\nabla(1/r)$이므로 같은 말을 $\nabla^2\dfrac{1}{r} = -4\pi\delta^3(\mathbf{r})$로 쓸 수 있다(수학 도구 3 '라플라시안'에서 예고한 식).

**좀 더 엄밀한 확인.** 원점의 특이점을 없앤 매끄러운 장 $\mathbf{F}_\epsilon = \mathbf{r}/(r^2 + \epsilon^2)^{3/2}$을 생각하자. $\epsilon \to 0$에서 $\hat{\mathbf{r}}/r^2$이 된다. 구면 좌표의 발산은

$$
\nabla\cdot\mathbf{F}_\epsilon = \frac{1}{r^2}\frac{d}{dr}\frac{r^3}{(r^2 + \epsilon^2)^{3/2}} = \frac{3\epsilon^2}{(r^2 + \epsilon^2)^{5/2}}
$$

이다. 이 함수는 $r \gg \epsilon$에서 $3\epsilon^2/r^5 \to 0$, $r = 0$에서 $3/\epsilon^3 \to \infty$이고, 전체 공간 적분은 $\epsilon$과 관계없이

$$
\int_0^\infty\frac{3\epsilon^2}{(r^2 + \epsilon^2)^{5/2}}\,4\pi r^2\,dr = 4\pi
$$

이다($r = \epsilon\tan\alpha$로 치환하면 $4\pi\int_0^{\pi/2}3\sin^2\alpha\cos\alpha\,d\alpha = 4\pi$). 넓이를 유지한 채 폭이 0으로 줄어드는 봉우리, 수학 도구 8에서 본 델타 함수의 극한 그림 그대로이다.

<!-- 그림 요청: 매끄럽게 만든 점 원천의 발산 함수 f(r) = 3ε²/(r²+ε²)^(5/2) 를 4πr² f(r) 꼴로 그린 그래프. 가로축 r/ε 대신 실제 r(0~3, 단위 임의), 세로축 4πr²f(r). ε = 1, 0.5, 0.25 세 곡선을 겹쳐 그리고, 세 곡선 아래 넓이가 모두 4π 임을 이름표로. ε가 작아질수록 봉우리가 r = 0 쪽으로 좁고 높아짐을 보인다. -->

#### 모든 전하를 하나의 $\rho$로

델타 함수 덕분에 점·선·면 전하도 부피 전하 밀도 $\rho$로 쓸 수 있다. 그러면 ③의 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ 하나로 모든 경우를 다룬다.

| 전하 분포 | 전하 밀도 $\rho(\mathbf{r})$ | 확인: $\int\rho\,d\tau$ |
|---|---|---|
| $\mathbf{r}_0$의 점전하 $q$ | $q\,\delta^3(\mathbf{r} - \mathbf{r}_0)$ | $q$ |
| $z$축 위의 선전하 $\lambda$ | $\lambda\,\delta(x)\,\delta(y)$ | 길이 $L$당 $\lambda L$ |
| $xy$ 평면의 면전하 $\sigma$ | $\sigma\,\delta(z)$ | 넓이 $A$당 $\sigma A$ |
| 반지름 $R$인 구 껍질의 면전하 $\sigma$ | $\sigma\,\delta(r - R)$ | $4\pi R^2\sigma$ |
| 수소 원자(바닥 상태) | $e\,\delta^3(\mathbf{r}) - \dfrac{e}{\pi a_0^3}e^{-2r/a_0}$ | $e - e = 0$ |

마지막 줄의 전자 구름 밀도는 1s 오비탈의 확률 밀도 $\lvert\psi_{1s}\rvert^2 = e^{-2r/a_0}/\pi a_0^3$에 $-e$를 곱한 것이다(물리화학 「진동·회전 운동과 수소 원자」). 원자핵은 원자 크기에 비하면 점이므로 델타 함수로 쓴다.

#### 예제 6 — 델타 함수가 든 적분

(1) 반지름 $R$인 구 $V$에서 $\displaystyle\int_V(r^2 + 2)\,\nabla\cdot\frac{\hat{\mathbf{r}}}{r^2}\,d\tau$를 계산하시오.
(2) 같은 적분을 부분 적분 공식 $\int_V f\,\nabla\cdot\mathbf{A}\,d\tau = \oint_S f\,\mathbf{A}\cdot d\mathbf{a} - \int_V\mathbf{A}\cdot\nabla f\,d\tau$로 다시 계산해 일치함을 보이시오.
(3) 표의 수소 원자 전하 밀도에서 전자 구름의 전하를 직접 적분해 $-e$가 됨을 확인하시오.

**풀이**
(1) $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$이므로 원점의 값만 남는다: $4\pi(0 + 2) = 8\pi$.
(2) 표면항: $r = R$에서 $f\,\mathbf{A}\cdot d\mathbf{a} = (R^2 + 2)\dfrac{1}{R^2}R^2\sin\theta\,d\theta\,d\phi$이므로 $4\pi(R^2 + 2)$. 부피항: $\nabla f = 2r\hat{\mathbf{r}}$, $\mathbf{A}\cdot\nabla f = 2/r$이므로 $\displaystyle\int_0^R\frac{2}{r}4\pi r^2\,dr = 4\pi R^2$. 차: $4\pi(R^2 + 2) - 4\pi R^2 = 8\pi$. 일치한다.
(3) $\displaystyle-\frac{e}{\pi a_0^3}\int_0^\infty e^{-2r/a_0}4\pi r^2\,dr = -\frac{4e}{a_0^3}\cdot2\left(\frac{a_0}{2}\right)^3 = -e$ ($\int_0^\infty r^2e^{-r/b}dr = 2b^3$, $b = a_0/2$).

**의미** (2)는 델타 함수를 '믿지 않고' 평범한 미적분만으로 같은 답을 얻는 방법이다. 델타 함수는 원점의 특이점을 정직하게 기록하는 장부이다.

#### ✔ 바로 확인

1. (O/X) $\nabla\cdot(\hat{\mathbf{r}}/r^2)$은 모든 점에서 0이다.
2. 빈칸: $\nabla^2(1/\lvert\mathbf{r} - \mathbf{r}'\rvert) = (\quad)\,\delta^3(\mathbf{r} - \mathbf{r}')$
3. $x = a$인 평면에 고르게 퍼진 면전하 $\sigma$를 부피 전하 밀도로 쓰시오.
4. 점 $(0, 0, 3)$에 있는 점전하 $q$의 $\rho$를 반지름 2인 원점 중심 구에 대해 적분하면?

<details>
<summary>정답</summary>

1. X — 원점 밖에서만 0이고, 원점에서 $4\pi\delta^3(\mathbf{r})$이다.
2. $-4\pi$
3. $\rho = \sigma\,\delta(x - a)$
4. 0 — 점 $(0, 0, 3)$은 반지름 2인 구 밖에 있다.

</details>

### ③ 전기장의 발산 — 가우스 법칙의 적분형과 미분형

#### 쿨롱 법칙에서 미분형 가우스 법칙으로

①의 쿨롱 적분에 관측점 좌표에 대한 발산을 취한다. $\nabla$는 $\mathbf{r}$에만 작용하므로 원천점 적분 안으로 들어간다.

$$
\begin{aligned} \nabla\cdot\mathbf{E}(\mathbf{r}) &= \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}')\,\nabla\cdot\frac{\mathbf{r} - \mathbf{r}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3}\,d\tau' \\
&= \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}')\,4\pi\delta^3(\mathbf{r} - \mathbf{r}')\,d\tau' \end{aligned}
$$

거르기 성질로 $\mathbf{r}' = \mathbf{r}$의 값만 남는다.

> [!IMPORTANT]
> **가우스 법칙(Gauss's law)**
> $$\begin{aligned} \text{미분형: }& \nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0} \\ \text{적분형: }& \oint_S\mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{안}}}{\varepsilon_0} \end{aligned}$$
> 미분형을 임의의 부피 $V$에 대해 적분하고 발산 정리를 쓰면 적분형이 된다. 거꾸로 적분형이 **모든** 부피에서 성립하면 미분형이 나온다.

유도 과정에서 쓴 것은 ① 쿨롱 법칙의 역제곱 꼴 ② 중첩 원리 두 가지뿐이다. 그래서 가우스 법칙은 쿨롱 법칙과 같은 내용을 다른 말투로 쓴 것이지 새로운 법칙이 아니다. 다만 미분형은 **국소적**이다. 한 점의 발산은 그 점의 전하 밀도에만 의존하고, 멀리 있는 전하는 그 점에서 장선을 솟게도 빨아들이게도 하지 않는다. 멀리 있는 전하가 그 점의 $\mathbf{E}$에는 기여하지만 $\nabla\cdot\mathbf{E}$에는 기여하지 않는 것이다.

> [!WARNING]
> **가우스 법칙만으로는 장이 정해지지 않는다.** 벡터장은 발산과 회전을 모두 알고, 무한히 먼 곳에서 장이 충분히 빨리 0으로 간다는 조건까지 있어야 정해진다(헬름홀츠 정리). 일반물리학에서 대칭이 높을 때만 가우스 법칙으로 장을 '구할' 수 있었던 까닭은 대칭이 회전과 방향에 대한 정보를 대신 채워 주었기 때문이다.

#### 대칭 문제를 미분 방정식으로 풀기

구 대칭이면 $\mathbf{E} = E(r)\hat{\mathbf{r}}$이고, 디딤돌 2의 구면 좌표 발산에서

$$
\begin{aligned} &\frac{1}{r^2}\frac{d}{dr}\left(r^2E\right) = \frac{\rho(r)}{\varepsilon_0} \\ \Longrightarrow\quad &r^2E(r) = \frac{1}{\varepsilon_0}\int_0^r\rho(r')\,r'^2\,dr' + C \end{aligned}
$$

원점에서 $E$가 유한하려면(원점에 점전하가 없으면) $C = 0$이다. 그러면 $4\pi r^2E = Q_{\text{안}}/\varepsilon_0$, 적분형과 같은 결과가 나온다. 적분 상수 $C$가 바로 원점의 점전하 $q = 4\pi\varepsilon_0C$에 해당한다. 미분 방정식은 원점의 델타 함수를 '못 보고', 그 정보는 경계 조건으로 들어온다.

| 대칭 | 미분형 가우스 법칙 | 일반해 |
|---|---|---|
| 구 ($\mathbf{E} = E(r)\hat{\mathbf{r}}$) | $\dfrac{1}{r^2}\dfrac{d(r^2E)}{dr} = \dfrac{\rho}{\varepsilon_0}$ | $E = \dfrac{1}{\varepsilon_0r^2}\displaystyle\int_0^r\rho r'^2dr' + \dfrac{C}{r^2}$ |
| 원통 ($\mathbf{E} = E(s)\hat{\mathbf{s}}$) | $\dfrac{1}{s}\dfrac{d(sE)}{ds} = \dfrac{\rho}{\varepsilon_0}$ | $E = \dfrac{1}{\varepsilon_0s}\displaystyle\int_0^s\rho s'ds' + \dfrac{C}{s}$ |
| 평면 ($\mathbf{E} = E(z)\hat{\mathbf{z}}$) | $\dfrac{dE}{dz} = \dfrac{\rho}{\varepsilon_0}$ | $E = \dfrac{1}{\varepsilon_0}\displaystyle\int_0^z\rho\,dz' + C$ |

#### 예제 7 — 수소 원자 속의 전기장

바닥 상태 수소 원자의 전하 밀도는 ②의 표와 같다. (1) 중심에서 거리 $r$인 곳의 전기장을 구하시오. (2) $r = a_0$와 $r = 3a_0$에서 전기장을 계산하고, 양성자만 있을 때와 비교하시오. ($a_0 = 0.5292\ \text{Å}$, $\frac{1}{4\pi\varepsilon_0}\frac{e}{a_0^2} = 5.141\times10^{11}\ \mathrm{V/m}$)

**풀이**
(1) 구 대칭이므로 가우스 구면 안의 알짜 전하를 구한다. $x = r/a_0$로 두면 전자 구름 중 반지름 $r$ 안에 든 몫은

$$
\int_0^r\frac{e^{-2r'/a_0}}{\pi a_0^3}4\pi r'^2\,dr' = 1 - e^{-2x}\left(1 + 2x + 2x^2\right)
$$

이다(부분 적분 두 번, 또는 $\int_0^X u^2e^{-u}du = 2 - e^{-X}(X^2 + 2X + 2)$에 $u = 2r'/a_0$). 양성자 $+e$를 더하면

$$
\begin{aligned} Q_{\text{안}}(r) &= e\,e^{-2x}\left(1 + 2x + 2x^2\right) \\ \mathbf{E} &= \frac{1}{4\pi\varepsilon_0}\frac{Q_{\text{안}}(r)}{r^2}\hat{\mathbf{r}} \end{aligned}
$$

(2) 양성자만의 장을 $E_p = (5.141\times10^{11}\ \mathrm{V/m})/x^2$이라 하면

| $r$ | $Q_{\text{안}}/e$ | $E$ (V/m) | $E_p$ (V/m) | $E/E_p$ |
|---|---|---|---|---|
| $a_0$ | $5e^{-2} = 0.677$ | $3.48\times10^{11}$ | $5.14\times10^{11}$ | 0.68 |
| $3a_0$ | $25e^{-6} = 0.0620$ | $3.54\times10^{9}$ | $5.71\times10^{10}$ | 0.062 |

**점검·의미** $r \to 0$이면 $Q_{\text{안}} \to e$로 양성자의 장이 되고, $r \to \infty$이면 $Q_{\text{안}}$이 지수적으로 0이 된다. 중성 원자 밖의 전기장은 역제곱이 아니라 **지수적으로** 사라진다. 전자 구름이 핵을 '가려막는다'(차폐)는 말의 정량적 뜻이다. 그래도 $r = a_0$의 장은 약 $3\times10^{11}\ \mathrm{V/m}$로, 평평한 전극 사이에서 만들 수 있는 정전기장(진공에서도 대략 $10^{7}\sim10^8\ \mathrm{V/m}$가 한계)보다 수천 배 이상 크다. 보통의 전극으로 원자를 이온화하기 어려운 까닭이다. 원자를 장으로 이온화하는 전계 이온 현미경은 아주 뾰족한 바늘 끝(⑩)에 장을 몰아 $10^{10}\ \mathrm{V/m}$ 규모를 얻는다.

<!-- 그림 요청: 수소 원자 바닥 상태의 전기장 그래프. 가로축 r/a₀ (0~4), 세로축 E/(e/4πε₀a₀²) (로그 눈금 10⁻³~10²). 두 곡선: 양성자만의 장 1/x² (점선), 전자 구름까지 포함한 장 e^(−2x)(1+2x+2x²)/x² (실선). x = 1에서 실선 값 0.677, 점선 값 1; x = 3에서 실선 0.0069, 점선 0.111 을 점으로 표시. 실선이 x가 커질수록 점선 아래로 지수적으로 떨어짐을 보인다. -->

#### ✔ 바로 확인

1. (O/X) 어떤 점에서 $\nabla\cdot\mathbf{E} = 0$이면 그 점의 전기장은 0이다.
2. 반지름 $a$인 긴 원통 안에서 전기장이 $\mathbf{E} = E_0(s/a)^2\hat{\mathbf{s}}$이다. 원통 안의 전하 밀도 $\rho(s)$는?
3. 빈칸: 구 대칭 문제의 미분형 가우스 법칙을 풀 때 생기는 적분 상수 $C/r^2$ 항은 원점에 놓인 (    )의 장이다.

<details>
<summary>정답</summary>

1. X — 그 점에 전하가 없다는 뜻일 뿐이다. 멀리 있는 전하의 장은 0이 아니어도 발산이 0이다.
2. $\rho = \dfrac{\varepsilon_0}{s}\dfrac{d}{ds}\left(\dfrac{E_0s^3}{a^2}\right) = \dfrac{3\varepsilon_0E_0s}{a^2}$
3. 점전하 — $q = 4\pi\varepsilon_0C$.

</details>

### ④ 전기장의 회전 — $\nabla\times\mathbf{E} = 0$과 경로 무관성

#### 쿨롱 장에는 소용돌이가 없다

디딤돌 1의 $(\mathbf{r} - \mathbf{r}')/\lvert\mathbf{r} - \mathbf{r}'\rvert^3 = -\nabla(1/\lvert\mathbf{r} - \mathbf{r}'\rvert)$을 쿨롱 적분에 넣고, $\nabla$를 적분 밖으로 꺼낸다.

$$
\mathbf{E}(\mathbf{r}) = -\nabla\left[\frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert}\,d\tau'\right]
$$

정전기장은 어떤 스칼라 함수의 기울기이다. 기울기의 회전은 늘 0이므로(수학 도구 3 '회전'의 항등식 $\nabla\times\nabla f = 0$)

> [!IMPORTANT]
> **정전기장의 회전**
> $$\nabla\times\mathbf{E} = 0, \qquad \oint_C\mathbf{E}\cdot d\mathbf{l} = 0\ \ (\text{스토크스})$$
> 정지한 전하가 만드는 전기장은 어떤 닫힌 경로를 따라 돌아도 순환이 0이다. 따라서 두 점 사이의 선적분 $\int_a^b\mathbf{E}\cdot d\mathbf{l}$은 경로에 무관하다.

이 성질 역시 쿨롱 장의 **방향**(중심력, 지름 방향)에서 나온다. 역제곱이 아니어도 중심을 향하는 지름 방향 장이기만 하면 회전이 0이다. 반면 가우스 법칙의 발산은 **거리 의존성**(역제곱)에서 나왔다. 정전기학의 두 방정식은 쿨롱 법칙의 두 특징을 하나씩 나누어 맡는다.

| 쿨롱 법칙의 특징 | 맡는 방정식 | 깨지면 |
|---|---|---|
| 지름 방향(중심력) | $\nabla\times\mathbf{E} = 0$ | 소용돌이 장이 생긴다 — 시간에 따라 변하는 자기장이 만드는 유도 전기장(전자기학 6) |
| 역제곱 거리 의존 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ | 빈 공간에서도 장선이 생기거나 사라진다 — 광자에 질량이 있다면 일어날 일(STEP 5) |

#### 예제 8 — 정전기장일 수 있는가?

$c$를 상수라 할 때 다음 두 장 가운데 정전기장일 수 있는 것을 고르고, 그 장의 전위와 그 장을 만드는 전하 밀도를 구하시오.
(가) $\mathbf{E}_1 = c\left[y^2\,\hat{\mathbf{x}} + (2xy + z^2)\,\hat{\mathbf{y}} + 2yz\,\hat{\mathbf{z}}\right]$ (나) $\mathbf{E}_2 = c\left[xy\,\hat{\mathbf{x}} + 2yz\,\hat{\mathbf{y}} + 3xz\,\hat{\mathbf{z}}\right]$

**풀이**
회전을 계산한다.

$$
\begin{aligned} \nabla\times\mathbf{E}_1 &= c\left(2z - 2z,\ 0 - 0,\ 2y - 2y\right) = 0 \\ \nabla\times\mathbf{E}_2 &= c\left(-2y,\ -3z,\ -x\right) \ne 0 \end{aligned}
$$

(나)는 회전이 0이 아니므로 어떤 정전하 배치로도 만들 수 없다. (가)만 정전기장일 수 있다.
전위: $-\partial V/\partial x = cy^2$에서 $V = -cxy^2 + g(y, z)$. $-\partial V/\partial y = 2cxy - \partial g/\partial y = c(2xy + z^2)$에서 $g = -cyz^2 + h(z)$. $-\partial V/\partial z = 2cyz - h'(z) = 2cyz$에서 $h$는 상수이다.

$$
V = -c\left(xy^2 + yz^2\right) + \text{상수}
$$

전하 밀도: $\rho = \varepsilon_0\nabla\cdot\mathbf{E}_1 = \varepsilon_0c(0 + 2x + 2y) = 2\varepsilon_0c(x + y)$.

**의미** 회전은 '정전기장 자격 시험'이고, 발산은 '원천 찾기'이다. (나)와 같은 장도 자연에 있을 수 있다. 다만 그것은 정지한 전하가 아니라 시간에 따라 변하는 자기장이 만든 것이어야 한다.

#### ✔ 바로 확인

1. (O/X) 정전기장에서 한 점에서 출발해 닫힌 경로를 돌아오면 시험 전하가 받은 일은 경로에 따라 다를 수 있다.
2. $\mathbf{E} = k(y\,\hat{\mathbf{x}} - x\,\hat{\mathbf{y}})$의 회전을 구하고, 정전기장일 수 있는지 답하시오.
3. 빈칸: 정전기장의 회전이 0인 것은 쿨롱 힘이 (    ) 방향이기 때문이다.

<details>
<summary>정답</summary>

1. X — 순환이 0이므로 닫힌 경로의 일은 언제나 0이다.
2. $\nabla\times\mathbf{E} = k(0, 0, -1 - 1) = -2k\hat{\mathbf{z}} \ne 0$ — 정전기장일 수 없다.
3. 지름(중심) — 중심력은 $-\nabla$(스칼라)로 쓸 수 있다.

</details>

### ⑤ 전위 — 벡터장을 스칼라 하나로

#### 정의와 기준점

$\nabla\times\mathbf{E} = 0$이므로 선적분이 경로에 무관하다. 기준점 $\mathcal{O}$를 하나 정하면 각 점에 값 하나를 매길 수 있다.

$$
\begin{aligned} V(\mathbf{r}) &= -\int_{\mathcal{O}}^{\mathbf{r}}\mathbf{E}\cdot d\mathbf{l} \\ V(\mathbf{b}) - V(\mathbf{a}) &= -\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l} \end{aligned}
$$

수학 도구 3 '기울기'의 기본 정리 $\int_a^b\nabla V\cdot d\mathbf{l} = V(\mathbf{b}) - V(\mathbf{a})$와 비교하면 $\mathbf{E} = -\nabla V$이다. 기준점을 바꾸면 $V$ 전체에 상수가 더해질 뿐 $\mathbf{E}$는 바뀌지 않는다. 물리적 의미가 있는 것은 **전위차**이다.

세 성분을 가진 벡터장이 함수 하나로 요약된다는 것은 놀라운 일이다. 그 대가는 $\nabla\times\mathbf{E} = 0$이라는 제약이다. $\mathbf{E}$의 세 성분은 서로 독립이 아니다($\partial E_x/\partial y = \partial E_y/\partial x$ 등).

#### 전하 분포에서 전위로

④에서 얻은 꼴이 그대로 전위의 적분식이다(기준점이 무한히 먼 곳).

$$
V(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert}\,d\tau'
$$

벡터 적분($\mathbf{E}$) 대신 스칼라 적분 하나만 하면 되므로 대개 훨씬 쉽다. 단 이 식은 **전하가 유한한 영역에 있을 때만** 쓸 수 있다. 무한히 긴 선전하처럼 전하가 무한히 퍼져 있으면 적분이 발산한다. 그때는 기준점을 유한한 곳에 두고 정의식(선적분)으로 돌아간다.

$\rho$, $\mathbf{E}$, $V$ 세 양은 다음 여섯 관계로 서로 오간다. 정전기학의 지도이다.

| 출발 → 도착 | 관계 |
|---|---|
| $\rho \to \mathbf{E}$ | $\mathbf{E} = \dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\frac{\rho\,(\mathbf{r} - \mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3}d\tau'$ |
| $\mathbf{E} \to \rho$ | $\rho = \varepsilon_0\nabla\cdot\mathbf{E}$ (그리고 $\nabla\times\mathbf{E} = 0$) |
| $\rho \to V$ | $V = \dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\frac{\rho}{\lvert\mathbf{r} - \mathbf{r}'\rvert}d\tau'$ |
| $V \to \rho$ | $\nabla^2V = -\rho/\varepsilon_0$ (푸아송 방정식, ⑥) |
| $\mathbf{E} \to V$ | $V = -\displaystyle\int_{\mathcal{O}}^{\mathbf{r}}\mathbf{E}\cdot d\mathbf{l}$ |
| $V \to \mathbf{E}$ | $\mathbf{E} = -\nabla V$ |

<!-- 그림 요청: 정전기학의 세 기본량 삼각형 도식. 세 꼭짓점에 ρ(위), E(왼쪽 아래), V(오른쪽 아래)를 두고, 각 변에 양방향 화살표 한 쌍씩 모두 여섯 개. 화살표 이름표: ρ→E "쿨롱 적분 (1/4πε₀)∫ρ(r − r′)/|r − r′|³ dτ′", E→ρ "ρ = ε₀∇·E, ∇×E = 0", ρ→V "(1/4πε₀)∫ρ/|r − r′| dτ′", V→ρ "∇²V = −ρ/ε₀", E→V "V = −∫E·dl", V→E "E = −∇V". 적분 관계는 파란색, 미분 관계는 주황색으로 구분. -->

#### 예제 9 — 균일하게 대전된 구의 전위

반지름 $R$인 절연체 구에 전하 $Q$가 고르게 퍼져 있다. (1) 구 안팎의 전위를 구하시오(기준점: 무한히 먼 곳). (2) $R = 0.15\ \mathrm{m}$, $Q = 50\ \mathrm{nC}$일 때 표면과 중심의 전위를 구하시오.

**풀이**
(1) ③의 결과: 밖은 $E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{r^2}$, 안은 $E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Qr}{R^3}$. 무한히 먼 곳에서 지름 방향으로 들어오는 경로를 잡는다.
$r \ge R$: $V = -\displaystyle\int_\infty^r\frac{Q}{4\pi\varepsilon_0r'^2}dr' = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r}$
$r < R$: 구 밖 구간과 구 안 구간을 나누어 적분한다.

$$
\begin{aligned} V(r) &= -\int_\infty^R\frac{Q\,dr'}{4\pi\varepsilon_0r'^2} - \int_R^r\frac{Qr'\,dr'}{4\pi\varepsilon_0R^3} \\ &= \frac{1}{4\pi\varepsilon_0}\frac{Q}{2R}\left(3 - \frac{r^2}{R^2}\right) \end{aligned}
$$

(2) $V(R) = \dfrac{(8.988\times10^9)(5.0\times10^{-8})}{0.15} = 3.00\times10^3\ \mathrm{V}$, $V(0) = \dfrac{3}{2}V(R) = 4.49\times10^3\ \mathrm{V}$.

**점검** $r = R$에서 두 식이 같은 값 $Q/4\pi\varepsilon_0R$을 준다(전위는 연속, ⑦). 안쪽 식을 미분하면 $-dV/dr = Qr/4\pi\varepsilon_0R^3$으로 안쪽 장이 다시 나온다. 흔한 실수는 구 안의 전위를 $-\int_\infty^r$(안쪽 장)으로 한 번에 적분하는 것이다. 장의 식이 구간마다 다르면 적분도 구간마다 나누어야 한다.

#### 예제 10 — 무한히 긴 선전하: 무한대를 기준점으로 쓸 수 없을 때

선전하 밀도 $\lambda$인 무한히 긴 직선에서 거리 $s$인 곳의 전위를 구하시오.

**풀이** $\mathbf{E} = \dfrac{\lambda}{2\pi\varepsilon_0s}\hat{\mathbf{s}}$이다. 기준점을 무한히 먼 곳에 두면 $-\int_\infty^s\frac{\lambda}{2\pi\varepsilon_0s'}ds' = -\frac{\lambda}{2\pi\varepsilon_0}[\ln s - \ln\infty]$로 발산한다. 기준점을 거리 $a$인 곳에 둔다.

$$
V(s) = -\int_a^s\frac{\lambda}{2\pi\varepsilon_0s'}\,ds' = -\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{s}{a}
$$

$a$를 바꾸면 상수만 달라진다. 두 점의 전위차 $V(s_1) - V(s_2) = \frac{\lambda}{2\pi\varepsilon_0}\ln(s_2/s_1)$는 $a$와 무관하다. 동축 케이블의 전기 용량(⑫)이 바로 이 로그에서 나온다.

#### ✔ 바로 확인

1. (O/X) 전위의 기준점을 바꾸면 전기장도 바뀐다.
2. 빈칸: 전위의 적분식 $V = \frac{1}{4\pi\varepsilon_0}\int\rho/\lvert\mathbf{r} - \mathbf{r}'\rvert\,d\tau'$은 전하가 (    ) 영역에 있을 때만 쓸 수 있다.
3. 예제 9의 구에서 중심과 표면 사이의 전위차는 $Q/4\pi\varepsilon_0R$의 몇 배인가?

<details>
<summary>정답</summary>

1. X — 전위 전체에 상수가 더해질 뿐이고, 기울기인 전기장은 그대로이다.
2. 유한한 — 무한히 퍼진 분포는 기준점을 유한한 곳에 둔다.
3. $\frac{1}{2}$배 — $V(0) - V(R) = \frac{3}{2} - 1$.

</details>

### ⑥ 푸아송 방정식과 라플라스 방정식

#### 유도

$\mathbf{E} = -\nabla V$를 가우스 법칙 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$에 넣는다. 회전 방정식은 $\mathbf{E} = -\nabla V$로 쓰는 순간 저절로 만족된다.

> [!IMPORTANT]
> $$\begin{aligned} \nabla^2V &= -\frac{\rho}{\varepsilon_0} \\ \nabla^2V &= 0\ \ (\rho = 0\text{인 곳}) \end{aligned}$$
> 위 식이 **푸아송 방정식(Poisson's equation)**, 전하가 없는 곳에서 성립하는 아래 식이 **라플라스 방정식(Laplace's equation)** 이다.

두 개의 벡터 미분 방정식(발산·회전)이 스칼라 2계 편미분 방정식 하나로 줄었다. 정전기학의 문제는 결국 "주어진 $\rho$와 경계 조건에서 푸아송 방정식을 푸는 것"이다.

**쿨롱 적분은 푸아송 방정식의 해이다.** ⑤의 $V = \frac{1}{4\pi\varepsilon_0}\int\rho/\lvert\mathbf{r} - \mathbf{r}'\rvert\,d\tau'$에 라플라시안을 취하면 ②의 $\nabla^2(1/\lvert\mathbf{r} - \mathbf{r}'\rvert) = -4\pi\delta^3(\mathbf{r} - \mathbf{r}')$에 의해

$$
\begin{aligned} \nabla^2V &= \frac{1}{4\pi\varepsilon_0}\int\rho(\mathbf{r}')\left[-4\pi\delta^3(\mathbf{r} - \mathbf{r}')\right]d\tau' \\ &= -\frac{\rho(\mathbf{r})}{\varepsilon_0} \end{aligned}
$$

이다. 점전하의 전위 $1/(4\pi\varepsilon_0\lvert\mathbf{r} - \mathbf{r}'\rvert)$은 '한 점에 놓인 단위 원천에 대한 응답'이고, 임의의 분포는 그 응답을 겹친 것이다. 이런 응답 함수를 **그린 함수(Green's function)** 라 한다(수학 도구 「복소 함수와 적분 변환」).

#### 라플라스 방정식 — 전하가 없는 곳

문제의 많은 부분은 전하가 도체 표면 같은 경계에만 있고, 그 사이 공간은 비어 있다. 그 공간에서는 라플라스 방정식을 경계 조건과 함께 풀어야 한다. 1차원에서는 $d^2V/dx^2 = 0$이므로 해는 직선 $V = ax + b$뿐이고, 양 끝의 전위 두 개가 해를 완전히 정한다(평행판 축전기 내부). 2·3차원 라플라스 방정식의 성질(평균값 성질, 극값이 없음, 해의 유일성)과 푸는 방법(영상 전하, 변수 분리, 다중극 전개)은 다음 단원 「전위를 구하는 방법」에서 본격적으로 다룬다. 여기서는 푸아송 방정식을 직접 적분할 수 있는 1차원 문제를 하나 푼다.

#### 예제 11 — p-n 접합의 공핍층

규소의 p형 영역($x < 0$, 받개 농도 $N_A$)과 n형 영역($x > 0$, 주개 농도 $N_D$)이 맞닿으면, 경계 근처의 운반자가 서로 확산해 사라지고 이온화된 불순물만 남는 **공핍층**이 생긴다. 공핍 근사에서 전하 밀도는

$$
\rho(x) = \begin{cases} -eN_A & (-x_p < x < 0) \\ +eN_D & (0 < x < x_n) \\ 0 & (\text{그 밖}) \end{cases}
$$

이고, 공핍층 밖에서는 전기장이 0이다. (1) 전하 중성 조건을 쓰고, $E(x)$와 $V(x)$를 구하시오. (2) 접합 양쪽의 전위차(내장 전위)가 $V_{bi}$일 때 공핍층 폭 $W = x_p + x_n$을 구하시오. (3) $N_A = N_D = 1.0\times10^{22}\ \mathrm{m^{-3}}$($10^{16}\ \mathrm{cm^{-3}}$), $V_{bi} = 0.70\ \mathrm{V}$일 때 $W$와 최대 전기장을 계산하시오. 규소 속에서는 $\varepsilon_0$ 대신 $\varepsilon = 11.7\varepsilon_0$를 쓴다(물질 속 전기장의 이 보정은 「물질 속의 전기장」에서 다룬다).

**풀이**
(1) 공핍층 밖에서 $E = 0$이 되려면 공핍층 전체의 알짜 전하가 0이어야 한다: $N_Ax_p = N_Dx_n$. 1차원 가우스 법칙 $dE/dx = \rho/\varepsilon$를 $x = -x_p$($E = 0$)에서 적분하면

$$
\begin{aligned} E(x) &= -\frac{eN_A}{\varepsilon}(x + x_p) && (-x_p < x < 0) \\ E(x) &= -\frac{eN_D}{\varepsilon}(x_n - x) && (0 < x < x_n) \end{aligned}
$$

전기장은 $-x$ 방향(n형의 양전하에서 p형의 음전하 쪽)이고, 크기는 $x = 0$에서 최대 $E_{\max} = eN_Ax_p/\varepsilon = eN_Dx_n/\varepsilon$이다. $V = -\int E\,dx$이므로 $V$는 두 조각의 포물선이며, n형 쪽이 높다.

(2) 전위차는 $E(x)$ 그래프(삼각형)의 넓이이다.

$$
V_{bi} = \frac{1}{2}E_{\max}W, \qquad x_n = \frac{N_A}{N_A + N_D}W
$$

$E_{\max} = \dfrac{eN_DN_A}{\varepsilon(N_A + N_D)}W$를 넣어 정리하면

$$
W = \sqrt{\frac{2\varepsilon V_{bi}}{e}\cdot\frac{N_A + N_D}{N_AN_D}}
$$

(3) $\varepsilon = 11.7\times8.854\times10^{-12} = 1.036\times10^{-10}\ \mathrm{F/m}$,

$$
\begin{aligned} W &= \sqrt{\frac{2(1.036\times10^{-10})(0.70)}{1.602\times10^{-19}}\cdot\frac{2.0\times10^{22}}{1.0\times10^{44}}} \\ &= 4.3\times10^{-7}\ \mathrm{m} = 0.43\ \mu\mathrm{m} \end{aligned}
$$

$E_{\max} = 2V_{bi}/W = 3.3\times10^6\ \mathrm{V/m}$.

**점검·의미** 차원: $\varepsilon V/(eN)$의 단위는 $(\mathrm{C/(V\cdot m)})\cdot\mathrm{V}/(\mathrm{C\cdot m^{-3}}) = \mathrm{m^2}$, 제곱근이 길이이다. 공핍층 폭은 $N^{-1/2}$에 비례해 도핑이 진할수록 얇아진다. 한쪽 도핑이 훨씬 진하면($N_A \gg N_D$) 공핍층은 거의 다 연한 쪽(n형)으로 뻗는다. 0.7 V의 작은 전위차가 0.4 μm에 몰려 있어 전기장이 공기의 절연 파괴 세기(약 $3\times10^6\ \mathrm{V/m}$)와 맞먹는다. 다이오드의 정류, 태양 전지의 전하 분리, 트랜지스터의 동작이 모두 이 공핍층의 전기장에서 시작한다.

<!-- 그림 요청: p-n 접합 공핍층의 세 그래프를 위아래로 정렬(가로축 x 공통, −0.3 μm ~ +0.3 μm, 접합면 x = 0 점선). 위: ρ(x) 직사각형 두 개, −x_p = −0.213 μm ~ 0에서 −eN_A, 0 ~ x_n = 0.213 μm에서 +eN_D (N_A = N_D = 1.0×10²² m⁻³). 가운데: E(x) 아래로 볼록한 삼각형(값은 음수), x = 0에서 최솟값 −3.3×10⁶ V/m, 양 끝 ±0.213 μm에서 0. 아래: V(x) 두 포물선이 이어진 S자 곡선, p쪽 0 V에서 n쪽 0.70 V까지 증가, x = 0에서 0.35 V. 왼쪽에 'p형', 오른쪽에 'n형' 이름표. -->

<!-- 시뮬레이션 요청: 1차원 푸아송 방정식 탐색기(2D 그래프) — p-n 접합. 조작 변수: 받개 농도 N_A와 주개 농도 N_D(각각 10²⁰~10²⁴ m⁻³, 로그 슬라이더), 내장 전위에 더하는 역방향 전압 V_R(0~10 V), 상대 유전율(규소 11.7 / 저마늄 16.0 / 갈륨 비소 12.9 선택). 보여 줄 것: ρ(x), E(x), V(x) 세 그래프가 실시간으로 바뀌고, 공핍층 폭 W = √(2ε(V_bi+V_R)(N_A+N_D)/(eN_AN_D)), x_n, x_p, 최대 전기장 값을 숫자로 표시. 한쪽 도핑을 크게 하면 공핍층이 반대쪽으로 쏠리는 것, 역방향 전압을 키우면 W가 √V로 넓어지는 것을 확인하게 한다. 내장 전위 V_bi 는 0.70 V 고정. -->

#### ✔ 바로 확인

1. (O/X) 라플라스 방정식은 전하가 없는 곳에서만 성립한다.
2. 전위가 $V = V_0x^2/d^2$(1차원)인 영역의 전하 밀도는?
3. 예제 11에서 $N_A = N_D$를 모두 4배로 늘리면 공핍층 폭은 몇 배가 되는가?

<details>
<summary>정답</summary>

1. O — 전하가 있으면 푸아송 방정식이다.
2. $\rho = -\varepsilon_0\dfrac{d^2V}{dx^2} = -\dfrac{2\varepsilon_0V_0}{d^2}$ (일정)
3. $\frac{1}{2}$배 — $W \propto N^{-1/2}$ (내장 전위가 같다고 볼 때).

</details>

### ⑦ 경계면에서의 조건

#### 면전하를 건너면 무엇이 끊기는가

면전하 $\sigma$가 있는 곡면을 생각하자. 곡면의 한 점에서 바깥(위쪽) 법선을 $\hat{\mathbf{n}}$이라 한다.

**① 법선 성분 — 납작한 상자.** 곡면을 위아래로 감싸는 아주 얇은 상자(밑넓이 $A$, 두께 $\epsilon \to 0$)에 적분형 가우스 법칙을 쓴다. 옆면의 선속은 두께와 함께 0이 되고, 위아래 면만 남는다.

$$
\left(E^\perp_{\text{위}} - E^\perp_{\text{아래}}\right)A = \frac{\sigma A}{\varepsilon_0} \quad\Longrightarrow\quad E^\perp_{\text{위}} - E^\perp_{\text{아래}} = \frac{\sigma}{\varepsilon_0}
$$

**② 접선 성분 — 가는 고리.** 곡면을 가로지르는 직사각형 고리(길이 $l$, 높이 $\epsilon \to 0$)에서 $\oint\mathbf{E}\cdot d\mathbf{l} = 0$이다. 짧은 변의 기여는 사라지고 $\left(E^\parallel_{\text{위}} - E^\parallel_{\text{아래}}\right)l = 0$이다.

<!-- 그림 요청: 경계 조건 유도 도식 두 칸. 왼쪽: 면전하 σ가 있는 수평 곡면(살짝 휘어진 띠), 그 위아래로 걸친 납작한 원통 상자(밑넓이 A, 두께 ε), 위쪽 면에 E_위, 아래쪽 면에 E_아래 화살표와 법선 n̂(위쪽). 오른쪽: 같은 곡면을 가로지르는 가는 직사각형 고리(길이 l, 높이 ε), 위 변에 E∥_위, 아래 변에 E∥_아래, 고리를 도는 방향 화살표. 두 칸 모두 'ε → 0' 이름표. -->

두 결과를 하나로 묶으면

> [!IMPORTANT]
> **정전기장의 경계 조건**
> $$\begin{aligned} &\mathbf{E}_{\text{위}} - \mathbf{E}_{\text{아래}} = \frac{\sigma}{\varepsilon_0}\hat{\mathbf{n}}, \qquad V_{\text{위}} = V_{\text{아래}} \\ &\frac{\partial V_{\text{위}}}{\partial n} - \frac{\partial V_{\text{아래}}}{\partial n} = -\frac{\sigma}{\varepsilon_0} \end{aligned}$$
> 전기장은 면전하를 지날 때 법선 성분만 $\sigma/\varepsilon_0$만큼 뛰고, 전위는 연속이며(두 점의 거리가 0으로 가면 $-\int\mathbf{E}\cdot d\mathbf{l} \to 0$), 전위의 법선 기울기가 뛴다.

예제 5의 구 껍질에서 $r = R$의 장은 안쪽 0에서 바깥쪽 $\sigma/\varepsilon_0$로 뛰었다. 정확히 이 조건이다. 전위는 껍질 안에서 일정한 값 $Q/4\pi\varepsilon_0R$이고 바깥에서 $Q/4\pi\varepsilon_0r$이어서 $r = R$에서 이어진다. 부피 전하는 두께 0에 유한한 전하를 담지 못하므로, 부피 전하만 있는 곳에서는 $\mathbf{E}$ 전체가 연속이다(예제 9의 구 표면).

#### 예제 12 — 면전하를 지나며 꺾이는 전기장

$xy$ 평면에 면전하 $\sigma = +3.0\ \mu\mathrm{C/m^2}$가 있다. 평면 바로 위($z = 0^+$)에서 잰 전기장이 $\mathbf{E}_{\text{위}} = (3.0\times10^4,\ 0,\ 5.0\times10^5)\ \mathrm{V/m}$이다. 평면 바로 아래의 전기장과, 위아래에서 전기장이 법선과 이루는 각을 구하시오.

**풀이** 접선 성분은 그대로, 법선 성분은 $\sigma/\varepsilon_0 = 3.0\times10^{-6}/8.854\times10^{-12} = 3.39\times10^5\ \mathrm{V/m}$만큼 작아진다.

$$
\begin{aligned} \mathbf{E}_{\text{아래}} &= (3.0\times10^4,\ 0,\ 5.0\times10^5 - 3.39\times10^5) \\ &= (3.0\times10^4,\ 0,\ 1.61\times10^5)\ \mathrm{V/m} \end{aligned}
$$

법선과의 각: 위 $\tan^{-1}(0.30/5.0) = 3.4^\circ$, 아래 $\tan^{-1}(0.30/1.61) = 10.5^\circ$.

**의미** 면전하는 전기장선을 '꺾는다'. 양의 면전하는 위로 나가는 장선을 보태므로 위쪽 법선 성분이 더 크다. 유전체 경계에서 장선이 꺾이는 현상(「물질 속의 전기장」)도 같은 조건에 속박 전하를 넣어 설명한다.

#### ✔ 바로 확인

1. (O/X) 면전하가 있는 곳에서는 전위도 불연속이다.
2. 무한 평면의 면전하 $\sigma$가 만드는 장 $\pm\sigma/2\varepsilon_0$가 경계 조건을 만족함을 확인하시오.
3. 빈칸: 정전기장의 (    ) 성분은 어떤 경계에서도 연속이다.

<details>
<summary>정답</summary>

1. X — 전위는 연속이고, 그 법선 기울기(전기장의 법선 성분)가 불연속이다.
2. 위 $+\sigma/2\varepsilon_0$, 아래 $-\sigma/2\varepsilon_0$이므로 차가 $\sigma/\varepsilon_0$이다.
3. 접선 — $\oint\mathbf{E}\cdot d\mathbf{l} = 0$에서 나온다.

</details>

### ⑧ 정전기 에너지 Ⅰ — 전하 배치에 드는 일

#### 하나씩 가져오기

전하가 하나도 없는 공간에 점전하를 무한히 먼 곳에서 하나씩 천천히(운동 에너지 없이) 가져온다. 첫째 $q_1$은 일이 들지 않는다. 둘째 $q_2$는 $q_1$의 전위를 거슬러야 하므로 $q_2V_1(\mathbf{r}_2) = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r_{12}}$의 일이 든다. 셋째는 앞의 둘 모두와의 항을 보탠다. $n$개를 모두 모으면

$$
W = \frac{1}{4\pi\varepsilon_0}\sum_{i<j}\frac{q_iq_j}{r_{ij}} = \frac{1}{2}\sum_{i=1}^{n}q_iV(\mathbf{r}_i)
$$

둘째 꼴은 모든 쌍을 두 번 센 뒤 2로 나눈 것이다. $V(\mathbf{r}_i)$는 **$q_i$ 자신을 뺀** 나머지 전하들이 $\mathbf{r}_i$에 만드는 전위이다. 이 일은 모은 순서와 경로에 무관하다(전기장이 보존력이므로). 전하를 다시 흩어 놓으면 같은 에너지를 되돌려 받는다.

연속 분포로 넘어가면 합이 적분이 된다.

$$
W = \frac{1}{2}\int\rho(\mathbf{r})\,V(\mathbf{r})\,d\tau
$$

#### 예제 13 — 정사각형 배치와 1차원 이온 사슬

(1) 한 변 $a = 0.10\ \mathrm{m}$인 정사각형의 꼭짓점에 $+q, -q, +q, -q$($q = 2.0\ \mathrm{nC}$)를 번갈아 놓는 데 드는 일을 구하시오.
(2) 양이온 $+e$와 음이온 $-e$가 간격 $d$로 번갈아 놓인 무한히 긴 1차원 사슬이 있다. 이온 쌍 하나당 정전기 에너지를 구하고, $d = 0.282\ \mathrm{nm}$(염화 나트륨의 이웃 이온 거리)일 때 eV로 계산하시오. ($e^2/4\pi\varepsilon_0 = 1.440\ \mathrm{eV\cdot nm}$)

**풀이**
(1) 이웃한 쌍 4개(거리 $a$, 부호 반대), 대각선 쌍 2개(거리 $\sqrt{2}a$, 부호 같음).

$$
\begin{aligned} W &= \frac{q^2}{4\pi\varepsilon_0a}\left(-4 + \frac{2}{\sqrt{2}}\right) \\ &= \frac{(8.988\times10^9)(4.0\times10^{-18})}{0.10}(-2.586) \\ &= -9.3\times10^{-7}\ \mathrm{J} \end{aligned}
$$

(2) 한 이온이 나머지 모든 이온에게서 받는 전위 에너지는, 좌우 대칭이므로

$$
\begin{aligned} q_iV_i &= -\frac{e^2}{4\pi\varepsilon_0d}\cdot2\left(1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots\right) \\ &= -\frac{e^2}{4\pi\varepsilon_0d}\cdot2\ln2 \end{aligned}
$$

($\ln(1 + x)$의 테일러 급수에 $x = 1$, 수학 도구 2 '테일러 급수'). 이온 $2N$개의 전체 에너지는 $W = \frac{1}{2}\sum q_iV_i = \frac{1}{2}(2N)(q_iV_i)$이므로 이온 쌍($N$개) 하나당 $-2\ln2\cdot e^2/4\pi\varepsilon_0d$이다.

$$
\frac{W}{N} = -2\ln 2\times\frac{1.440\ \mathrm{eV\cdot nm}}{0.282\ \mathrm{nm}} = -7.08\ \mathrm{eV}
$$

**의미** $2\ln2 = 1.386$을 1차원 사슬의 **마델룽 상수**라 한다. 3차원 염화 나트륨 결정에서는 이 값이 약 1.748로 커져 이온 쌍당 약 $-8.9\ \mathrm{eV}$이다(무기화학 「고체의 구조와 에너지」의 격자 에너지). 실제 격자 에너지가 이보다 작은 까닭은 이온이 너무 가까워지면 작용하는 반발(전자 구름의 겹침)이 빠졌기 때문이다. $\frac{1}{2}$을 잊으면 모든 쌍을 두 번 세어 답이 두 배가 된다.

#### ✔ 바로 확인

1. (O/X) 전하 배치의 에너지는 전하를 가져오는 순서에 따라 달라진다.
2. 빈칸: $W = \frac{1}{2}\sum q_iV(\mathbf{r}_i)$의 $\frac{1}{2}$은 각 쌍을 (    ) 세는 것을 바로잡는다.
3. 두 점전하 $+q$와 $-q$가 거리 $d$만큼 떨어져 있다. 거리를 $2d$로 벌리는 데 외부가 해야 할 일은?

<details>
<summary>정답</summary>

1. X — 정전기력이 보존력이므로 최종 배치로만 정해진다.
2. 두 번
3. $+\dfrac{q^2}{8\pi\varepsilon_0d}$ — $W$가 $-\frac{q^2}{4\pi\varepsilon_0d}$에서 $-\frac{q^2}{8\pi\varepsilon_0d}$로 커진다.

</details>

### ⑨ 정전기 에너지 Ⅱ — 장에 저장된 에너지

#### $\frac{1}{2}\int\rho V$에서 $\frac{\varepsilon_0}{2}\int E^2$으로

가우스 법칙으로 $\rho = \varepsilon_0\nabla\cdot\mathbf{E}$를 넣고, 곱의 발산 $\nabla\cdot(V\mathbf{E}) = V\nabla\cdot\mathbf{E} + \mathbf{E}\cdot\nabla V$로 부분 적분한다.

$$
\begin{aligned} W &= \frac{\varepsilon_0}{2}\int_V(\nabla\cdot\mathbf{E})V\,d\tau \\ &= \frac{\varepsilon_0}{2}\left[\oint_SV\mathbf{E}\cdot d\mathbf{a} - \int_V\mathbf{E}\cdot\nabla V\,d\tau\right] \\ &= \frac{\varepsilon_0}{2}\left[\oint_SV\mathbf{E}\cdot d\mathbf{a} + \int_VE^2\,d\tau\right] \end{aligned}
$$

적분 영역은 전하를 모두 담기만 하면 얼마든지 크게 잡아도 된다(밖에서는 $\rho = 0$이라 왼쪽이 바뀌지 않는다). 반지름 $r$인 큰 구면을 잡으면 멀리서 $V \sim 1/r$, $E \sim 1/r^2$, 넓이 $\sim r^2$이므로 표면항은 $1/r$로 사라진다.

> [!IMPORTANT]
> **장의 에너지**
> $$\begin{aligned} W &= \frac{\varepsilon_0}{2}\int_{\text{전체 공간}}E^2\,d\tau \\ u &= \frac{\varepsilon_0}{2}E^2\ \ (\text{에너지 밀도}) \end{aligned}$$

일반물리학에서 평행판 축전기로 얻은 $u = \frac{1}{2}\varepsilon_0E^2$이 어떤 전하 분포에서나 성립하는 일반식이었던 것이다. 같은 에너지를 "전하가 있는 곳의 $\rho V$"로 셀 수도 있고, "장이 있는 모든 곳의 $E^2$"으로 셀 수도 있다. 정전기학에서는 두 셈이 같은 값을 주므로 어느 쪽이 '진짜 에너지가 있는 곳'인지 가릴 수 없다. 전자기파가 빈 공간으로 에너지를 나르는 것을 보면(「전자기장의 보존 법칙」) 장 쪽의 해석이 옳다.

#### 두 식의 미묘한 차이

| 질문 | $\frac{1}{2}\sum q_iV_i$ (점전하) | $\frac{\varepsilon_0}{2}\int E^2$ |
|---|---|---|
| 점전하 하나의 에너지 | 0 (자기 자신은 빼므로) | 무한대 ($\int(1/r^4)r^2dr$이 원점에서 발산) |
| 부호 | 음수일 수 있다 | 언제나 양수 |
| 무엇을 세는가 | 점전하들 사이의 **상호작용 에너지**만 | 각 전하를 만드는 데 든 **자체 에너지**까지 |

연속 분포의 $\frac{1}{2}\int\rho V$는 자체 에너지까지 센다. 점전하의 합에서 빠진 무한대가 바로 점전하를 '만드는' 데 드는 에너지이다(STEP 5).

**에너지는 중첩되지 않는다.** 두 분포의 장이 $\mathbf{E}_1$, $\mathbf{E}_2$이면

$$
\begin{aligned} W &= \frac{\varepsilon_0}{2}\int(\mathbf{E}_1 + \mathbf{E}_2)^2d\tau \\ &= W_1 + W_2 + \varepsilon_0\int\mathbf{E}_1\cdot\mathbf{E}_2\,d\tau \end{aligned}
$$

마지막 교차 항이 두 분포 사이의 상호작용 에너지이다. 장은 중첩되지만, 장의 제곱인 에너지는 중첩되지 않는다.

<!-- 시뮬레이션 요청: 정전기 에너지 밀도 지도(2D) — 평면 위 두 점전하. 조작 변수: 두 전하의 크기와 부호(각각 −3 ~ +3 단위, 0.5 간격), 간격(드래그로 이동). 보여 줄 것: ① 전체 에너지 밀도 ε₀E²/2 색 지도(로그 색 눈금) ② 교차 항 ε₀E₁·E₂ 색 지도(양수 빨강, 음수 파랑) 를 전환해 보기, ③ 교차 항을 공간 전체(3차원)에서 수치 적분한 값과 q₁q₂/(4πε₀d) 를 나란히 숫자로 표시해 같아짐을 확인. 같은 부호면 두 전하 사이에서 교차 항이 음수, 바깥에서 양수가 되는 것과 부호를 바꾸면 뒤집히는 것을 보게 한다. -->

#### 예제 14 — 균일한 구의 자체 에너지와 우라늄 핵의 쿨롱 에너지

(1) 반지름 $R$, 전하 $Q$인 균일한 구의 정전기 에너지를 $\frac{1}{2}\int\rho V$와 $\frac{\varepsilon_0}{2}\int E^2$ 두 방법으로 구하시오. (2) 우라늄-238 핵($Z = 92$)을 반지름 $R = 1.2A^{1/3}\ \mathrm{fm}$인 균일한 구로 보고 쿨롱 에너지를 MeV로 어림하시오. ($e^2/4\pi\varepsilon_0 = 1.440\ \mathrm{MeV\cdot fm}$)

**풀이**
(1) **방법 1** $\rho = 3Q/4\pi R^3$, 예제 9의 $V = \frac{Q}{8\pi\varepsilon_0R}(3 - r^2/R^2)$.

$$
\begin{aligned} W &= \frac{1}{2}\int_0^R\rho\,\frac{Q}{8\pi\varepsilon_0R}\left(3 - \frac{r^2}{R^2}\right)4\pi r^2\,dr \\ &= \frac{3Q^2}{16\pi\varepsilon_0R^4}\int_0^R\left(3r^2 - \frac{r^4}{R^2}\right)dr \\ &= \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0R} \end{aligned}
$$

**방법 2** 안은 $E = \frac{Qr}{4\pi\varepsilon_0R^3}$, 밖은 $E = \frac{Q}{4\pi\varepsilon_0r^2}$.

$$
\begin{aligned} W &= \frac{\varepsilon_0}{2}\left(\frac{Q}{4\pi\varepsilon_0}\right)^2 4\pi\left[\int_0^R\frac{r^4}{R^6}dr + \int_R^\infty\frac{dr}{r^2}\right] \\ &= \frac{Q^2}{8\pi\varepsilon_0}\left[\frac{1}{5R} + \frac{1}{R}\right] = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0R} \end{aligned}
$$

두 방법이 일치한다. 방법 2에서 에너지의 $\frac{5}{6}$은 구 **바깥**의 장에 있다. 방법 1에서는 같은 에너지를 구 안에서만 셌다.

(2) $R = 1.2\times238^{1/3} = 7.44\ \mathrm{fm}$.

$$
\begin{aligned} W &= \frac{3}{5}\frac{Z^2e^2}{4\pi\varepsilon_0R} = 0.6\times\frac{92^2\times1.440\ \mathrm{MeV\cdot fm}}{7.44\ \mathrm{fm}} \\ &\approx 9.8\times10^2\ \mathrm{MeV} \end{aligned}
$$

**의미** 약 1 GeV이다. 우라늄-238 핵의 전체 결합 에너지(약 1.80 GeV)의 절반을 넘는 크기로, 양성자들의 쿨롱 반발이 무거운 핵을 불안정하게 만들어 알파 붕괴와 핵분열을 일으키는 원동력이 된다. 핵물리의 반실험 질량 공식에 있는 쿨롱 항 $a_CZ(Z-1)/A^{1/3}$(양성자가 자기 자신과 상호작용하지 않도록 $Z^2$를 $Z(Z-1)$로 고친 것)의 계수 $a_C \approx 0.6\times1.440/1.2 = 0.72\ \mathrm{MeV}$가 바로 이 계산에서 나온다(「핵·입자물리학」에서 다룬다).

#### ✔ 바로 확인

1. (O/X) 정전기 에너지 밀도 $\frac{\varepsilon_0}{2}E^2$은 음수가 될 수 없다.
2. 반지름 $R$인 구 껍질에 전하 $Q$가 있다. 장의 에너지를 구하시오.
3. 두 전하 분포의 장을 겹칠 때 전체 에너지가 $W_1 + W_2$보다 작아질 수 있는가?

<details>
<summary>정답</summary>

1. O — 그래서 $\frac{1}{2}\sum q_iV_i$가 음수일 때와의 차이는 자체 에너지에 있다.
2. $\dfrac{Q^2}{8\pi\varepsilon_0R}$ — 껍질 안은 $E = 0$, 밖의 적분 $\frac{\varepsilon_0}{2}\int_R^\infty\left(\frac{Q}{4\pi\varepsilon_0r^2}\right)^24\pi r^2dr$.
3. 그렇다 — 교차 항 $\varepsilon_0\int\mathbf{E}_1\cdot\mathbf{E}_2\,d\tau$가 음수이면(예: 반대 부호 전하) 작아진다.

</details>

### ⑩ 도체 — 정전 평형의 성질과 유도 전하

#### 성질을 장의 방정식으로 증명하기

**도체(conductor)** 는 전하가 자유롭게 움직일 수 있는 물질이다. 전하가 움직임을 멈춘 **정전 평형**에서는 다음이 모두 성립한다.

| 성질 | 근거 |
|---|---|
| (가) 도체 내부에서 $\mathbf{E} = 0$ | 0이 아니면 자유 전하가 움직인다. 바깥 장을 넣으면 전하가 재배치되어 안쪽 장을 지울 때까지 움직이며, 금속에서는 이 과정이 사실상 순간적으로 끝난다 |
| (나) 내부에서 $\rho = 0$ | (가)와 $\rho = \varepsilon_0\nabla\cdot\mathbf{E}$ |
| (다) 알짜 전하는 표면에만 | (나)의 결과. 남는 자리는 표면뿐이다 |
| (라) 도체 전체가 등전위 | (가)와 $V(\mathbf{b}) - V(\mathbf{a}) = -\int\mathbf{E}\cdot d\mathbf{l} = 0$ |
| (마) 바로 바깥의 장은 표면에 수직이고 $\mathbf{E} = \dfrac{\sigma}{\varepsilon_0}\hat{\mathbf{n}}$ | ⑦의 경계 조건에 안쪽 $\mathbf{E} = 0$을 넣는다. 접선 성분은 안쪽(0)과 같아야 한다 |

(마)를 전위로 쓰면 $\sigma = -\varepsilon_0\,\partial V/\partial n$이다. 도체 문제의 전략은 "도체 표면이 등전위면이 되도록 라플라스 방정식을 풀고, 법선 기울기로 표면 전하를 얻는 것"이다. 실제로 그렇게 푸는 방법은 다음 단원의 몫이다.

#### 빈 공간과 유도 전하

도체 안에 빈 공간이 있고 그 안에 전하 $q$가 있다고 하자. 빈 공간을 감싸되 도체 속을 지나는 가우스 곡면에서 $\mathbf{E} = 0$이므로 선속이 0, 따라서 빈 공간 벽에는 정확히 $-q$의 **유도 전하**가 생긴다. 도체가 중성이면 바깥 표면에 $+q$가 생긴다. 빈 공간에 전하가 없으면 벽의 전하도, 빈 공간의 장도 0이다. 벽 위에 $+$와 $-$가 나뉘어 있다고 가정하면 $+$에서 $-$로 가는 장선을 빈 공간 속에서 잡아 도체 속으로 닫는 고리를 만들 수 있는데, 그 순환이 0이 아니게 되어 $\nabla\times\mathbf{E} = 0$에 어긋나기 때문이다. 이것이 **패러데이 상자**의 원리이다. 바깥에서 무슨 일이 있어도 닫힌 도체 껍질 안의 빈 공간은 정전기장으로부터 차폐된다.

#### 예제 15 — 빈 공간 속의 점전하

반지름 $b = 0.12\ \mathrm{m}$인 중성 도체 구 속에 모양이 불규칙한 빈 공간이 있고, 그 안에 $q = 5.0\ \mathrm{nC}$이 중심에서 벗어난 자리에 있다. (1) 빈 공간 벽과 바깥 표면의 유도 전하를 구하시오. (2) 바깥 표면의 전하는 어떻게 분포하는가? (3) 중심에서 $r = 0.30\ \mathrm{m}$의 전기장과 도체의 전위를 구하시오.

<!-- 그림 요청: 빈 공간이 있는 도체 구의 단면. 반지름 b인 회색 도체 원 안에 감자 모양의 흰 빈 공간을 중심에서 왼쪽 위로 치우치게 그리고, 그 안의 한쪽 구석에 점전하 +q. 빈 공간 벽에는 +q 쪽이 촘촘한 음전하 기호(−)들, 바깥 표면에는 고르게 퍼진 양전하 기호(+)들. 도체 속을 지나며 빈 공간을 감싸는 점선 가우스 곡면 표시. 도체 밖에는 중심에서 고르게 뻗어 나가는 지름 방향 장선 8개. -->

**풀이**
(1) 빈 공간 벽에 $-q = -5.0\ \mathrm{nC}$, 바깥 표면에 $+5.0\ \mathrm{nC}$.
(2) **고르게** 분포한다. 도체 속($\mathbf{E} = 0$)이 빈 공간 쪽의 정보를 완전히 가로막으므로, 바깥 표면의 전하는 "도체 밖이 등전위 구면 하나로 둘러싸인" 상황만 느낀다. 구면 위에 고르게 퍼지는 것이 그 조건을 만족하는 유일한 배치이다(유일성은 다음 단원에서 증명한다). 빈 공간 벽의 $-q$는 $q$ 쪽으로 몰려 불균일하게 분포한다.
(3) 밖의 장은 중심에 $q$가 있을 때와 같다.

$$
\begin{aligned} E(0.30\ \mathrm{m}) &= \frac{(8.988\times10^9)(5.0\times10^{-9})}{0.30^2} \\ &= 5.0\times10^2\ \mathrm{V/m} \\ V_{\text{도체}} &= \frac{(8.988\times10^9)(5.0\times10^{-9})}{0.12} \\ &= 3.7\times10^2\ \mathrm{V} \end{aligned}
$$

**의미** 바깥에서는 빈 공간의 모양도, 전하의 자리도 알 수 없다. 전하량만 '새어 나온다'.

#### ✔ 바로 확인

1. (O/X) 정전 평형인 도체의 표면 전하 밀도는 어디서나 같다.
2. 빈칸: 도체 표면 바로 밖의 전기장은 (    )에 수직이고 크기는 (    )이다.
3. 중성 도체 껍질 안의 빈 공간에 $-2q$를 넣었다. 바깥 표면의 전하는?

<details>
<summary>정답</summary>

1. X — 전위가 같을 뿐이다. 뾰족하거나 바깥 전하에 가까운 곳에 몰린다.
2. 표면, $\sigma/\varepsilon_0$
3. $-2q$ — 벽에 $+2q$가 유도되고, 중성을 지키려 바깥 표면에 $-2q$가 남는다.

</details>

### ⑪ 도체 표면이 받는 힘 — 정전기 압력

표면 전하는 전기장 속에 있으므로 힘을 받는다. 그런데 표면에서 장은 안쪽 $\mathbf{E}_{\text{아래}}$와 바깥쪽 $\mathbf{E}_{\text{위}}$로 불연속이다. 어느 값을 써야 할까?

면전하의 작은 조각을 떼어 생각하자. 조각 바로 위아래의 장은 '조각 자신의 장'($\pm\frac{\sigma}{2\varepsilon_0}\hat{\mathbf{n}}$, 아주 가까이에서는 무한 평면처럼 보인다)과 '나머지 모든 전하의 장' $\mathbf{E}_{\text{나머지}}$의 합이다. 조각은 자기 자신에게 힘을 줄 수 없으므로 힘을 주는 것은 $\mathbf{E}_{\text{나머지}}$뿐이다.

$$
\begin{aligned} \mathbf{E}_{\text{위}} &= \mathbf{E}_{\text{나머지}} + \frac{\sigma}{2\varepsilon_0}\hat{\mathbf{n}} \\ \mathbf{E}_{\text{아래}} &= \mathbf{E}_{\text{나머지}} - \frac{\sigma}{2\varepsilon_0}\hat{\mathbf{n}} \\ \Longrightarrow\ \mathbf{E}_{\text{나머지}} &= \frac{1}{2}\left(\mathbf{E}_{\text{위}} + \mathbf{E}_{\text{아래}}\right) \end{aligned}
$$

<!-- 그림 요청: 면전하가 받는 힘의 도식. 수평한 도체 표면(아래쪽 회색이 도체 내부)의 작은 조각(진하게 칠한 원판, 면전하 σ). 조각 바로 위에 '조각 자신의 장' σ/2ε₀ 위쪽 화살표, 바로 아래에 σ/2ε₀ 아래쪽 화살표, 조각 위치에 '나머지 전하의 장' E_나머지 = σ/2ε₀ 위쪽 화살표. 그 결과 위쪽 합 σ/ε₀, 아래쪽(도체 내부) 합 0 을 이름표로. 조각이 받는 힘 f = σ²/2ε₀ 를 바깥쪽 굵은 화살표로. -->

단위 넓이당 힘은 $\mathbf{f} = \sigma\mathbf{E}_{\text{평균}}$이다. 도체에서는 안쪽 장이 0이므로 $\mathbf{E}_{\text{평균}} = \frac{\sigma}{2\varepsilon_0}\hat{\mathbf{n}}$이고

> [!IMPORTANT]
> **도체 표면의 정전기 압력**
> $$\mathbf{f} = \frac{\sigma^2}{2\varepsilon_0}\hat{\mathbf{n}}, \qquad p = \frac{\varepsilon_0}{2}E^2$$
> 여기서 $E$는 표면 바로 밖의 전기장, $p$는 압력이다.
> 전하의 부호와 관계없이 언제나 **바깥쪽**으로 당긴다. 압력의 크기는 바로 밖의 에너지 밀도와 같다.

압력이 에너지 밀도와 같은 것은 우연이 아니다. 표면을 바깥으로 $dx$만큼 밀면(전하 고정) 장이 있던 부피 $A\,dx$가 도체 속으로 들어가 장 에너지 $\frac{\varepsilon_0}{2}E^2A\,dx$가 사라지고, 그만큼이 표면을 미는 일 $pA\,dx$가 된다.

#### 예제 16 — 반데그라프 발전기의 둥근 머리

반지름 $R = 0.20\ \mathrm{m}$인 도체 구의 표면 전기장이 공기의 절연 파괴 세기 $3.0\times10^6\ \mathrm{V/m}$에 이르렀다. 표면 전하 밀도, 전체 전하, 전위, 표면의 정전기 압력과 북반구 쪽 반구 전체가 위로 당겨지는 힘을 구하시오.

**풀이**
$\sigma = \varepsilon_0E = 2.66\times10^{-5}\ \mathrm{C/m^2}$, $Q = 4\pi R^2\sigma = 1.34\times10^{-5}\ \mathrm{C}$, $V = ER = 6.0\times10^5\ \mathrm{V}$.
$p = \frac{\varepsilon_0}{2}E^2 = \frac{1}{2}(8.854\times10^{-12})(9.0\times10^{12}) = 39.8\ \mathrm{Pa}$.
반구의 각 조각이 받는 힘의 $z$ 성분 $p\cos\theta\,da$를 더하면, 반구를 적도면에 투영한 넓이 $\pi R^2$에 $p$를 곱한 것과 같다: $F = p\pi R^2 = 5.0\ \mathrm{N}$.

**의미** 압력은 대기압의 약 $4\times10^{-4}$배로 작다. 정전기 압력이 문제가 되는 것은 아주 센 장(정전 척, MEMS)이나 아주 가벼운 막(대전된 비눗방울, 액체 표면에서 이온 빔을 뽑는 전기 분무) 쪽이다.

#### ✔ 바로 확인

1. (O/X) 음으로 대전된 도체의 표면은 안쪽으로 당겨진다.
2. 빈칸: 면전하가 받는 힘을 계산할 때는 표면 위아래 전기장의 (    )을 쓴다.
3. 도체 표면 바로 밖의 전기장이 2배가 되면 정전기 압력은 몇 배인가?

<details>
<summary>정답</summary>

1. X — $\sigma^2$에 비례하므로 부호와 관계없이 바깥쪽이다.
2. 평균 — 조각 자신의 장을 빼면 평균이 남는다.
3. 4배

</details>

### ⑫ 전기 용량

#### 정의와 계산 순서

두 도체에 $+Q$와 $-Q$를 주면 두 도체의 전위차 $\Delta V$는 $Q$에 비례한다(장의 방정식이 선형이므로 $Q$를 2배로 하면 모든 곳의 장과 전위가 2배). 비례 상수를 **전기 용량(capacitance)** 이라 한다.

$$
C = \frac{Q}{\Delta V} \qquad (\text{단위: F} = \mathrm{C/V})
$$

$C$는 도체의 모양·크기·배치만으로 정해지는 기하학적 양이다. 계산 순서는 ① $\pm Q$를 주고 → ② 두 도체 사이의 $\mathbf{E}$를 가우스 법칙으로 → ③ $\Delta V = -\int\mathbf{E}\cdot d\mathbf{l}$ → ④ $C = Q/\Delta V$. 일반물리학에서 평행판($\varepsilon_0A/d$), 원통($2\pi\varepsilon_0L/\ln(b/a)$)을 이 순서로 구했다. 동심 구(반지름 $a < b$)도 같은 방법으로 $C = 4\pi\varepsilon_0\dfrac{ab}{b - a}$이며, $b \to \infty$이면 고립된 구의 $C = 4\pi\varepsilon_0a$가 된다.

도체가 셋 이상이면 각 도체의 전하가 모든 도체의 전위에 선형으로 의존한다: $Q_i = \sum_jC_{ij}V_j$. 계수 $C_{ij}$를 **용량 계수**라 하며, 집적 회로의 배선 사이 '기생 용량' 계산이 이런 행렬 문제이다.

#### 에너지와 힘

축전기의 에너지는 장의 에너지와 같다: $W = \dfrac{Q^2}{2C} = \dfrac{1}{2}C(\Delta V)^2$. 도체 하나를 $dx$만큼 움직일 때 받는 힘은 에너지로 구한다.

$$
F_x = -\left(\frac{\partial W}{\partial x}\right)_Q = +\left(\frac{\partial W}{\partial x}\right)_{\Delta V}
$$

전하가 고정되면(고립) 힘이 한 일만큼 장 에너지가 준다. 전위차가 고정되면(전지 연결) 전지가 $\Delta V\,dQ = 2\,dW$의 일을 해 주어 그 절반은 장 에너지를 늘리고 절반은 역학적 일이 된다. 그래서 부호가 반대로 보이지만 두 식은 **같은 힘**을 준다.

#### 예제 17 — 동축 케이블과 지구

(1) 안쪽 도선 반지름 $a = 0.50\ \mathrm{mm}$, 바깥 도체 안쪽 반지름 $b = 1.75\ \mathrm{mm}$인 동축 케이블(사이는 공기)의 단위 길이당 전기 용량을 구하시오. (2) 지구(반지름 $6.371\times10^6\ \mathrm{m}$)를 고립된 도체 구로 볼 때 전기 용량은?

**풀이**
<!-- 그림 요청: 동축 케이블 단면. 가운데 반지름 a = 0.50 mm인 도선(+λ), 바깥 반지름 b = 1.75 mm인 원통 도체의 안쪽 면(−λ), 사이는 공기. a, b를 화살표로 표시하고, 도선에서 바깥 도체로 뻗는 지름 방향 장선 8개와 그 사이의 동심원 등전위선 3개를 그린다. -->

(1) 예제 10의 로그 전위차에서 $\dfrac{C}{L} = \dfrac{2\pi\varepsilon_0}{\ln(b/a)} = \dfrac{2\pi(8.854\times10^{-12})}{\ln3.5} = 4.4\times10^{-11}\ \mathrm{F/m} = 44\ \mathrm{pF/m}$.
(2) $C = 4\pi\varepsilon_0R = 4\pi(8.854\times10^{-12})(6.371\times10^6) = 7.1\times10^{-4}\ \mathrm{F} \approx 710\ \mu\mathrm{F}$.

**의미** 행성만 한 도체 구의 용량이 손바닥만 한 전해 축전기와 비슷하다. 용량은 크기에 '선형으로'만 커지므로, 큰 용량은 넓은 판을 아주 가깝게 두어 얻는다($\varepsilon_0A/d$). 실제 케이블은 절연체를 채워 용량이 그 유전 상수배가 된다(「물질 속의 전기장」).

#### 예제 18 — 평행판 사이의 힘

넓이 $A = 0.010\ \mathrm{m^2}$, 간격 $d = 1.0\ \mathrm{mm}$인 평행판 축전기에 전위차 $100\ \mathrm{V}$를 걸었다. 두 판이 서로 당기는 힘을 에너지 방법과 ⑪의 압력 두 가지로 구하시오.

**풀이**
에너지: $W = \frac{1}{2}CV^2$, $C = \varepsilon_0A/x$. 전위차 고정에서 $F_x = +\dfrac{\partial}{\partial x}\left(\dfrac{\varepsilon_0AV^2}{2x}\right) = -\dfrac{\varepsilon_0AV^2}{2x^2}$ (음수: 간격을 줄이는 쪽, 즉 인력).

$$
\begin{aligned} \lvert F\rvert &= \frac{(8.854\times10^{-12})(0.010)(100)^2}{2(1.0\times10^{-3})^2} \\ &= 4.4\times10^{-4}\ \mathrm{N} \end{aligned}
$$

압력: $E = V/d = 1.0\times10^5\ \mathrm{V/m}$, $p = \frac{\varepsilon_0}{2}E^2 = 0.0443\ \mathrm{Pa}$, $F = pA = 4.4\times10^{-4}\ \mathrm{N}$. 일치한다.

#### ✔ 바로 확인

1. (O/X) 축전기에 걸린 전위차를 2배로 하면 전기 용량도 2배가 된다.
2. 반지름 $1.0\ \mathrm{cm}$인 고립된 도체 구의 전기 용량은 몇 pF인가?
3. 빈칸: 전위차를 고정한 채 판을 움직이면 전지가 한 일의 (    )이 역학적 일이 된다.

<details>
<summary>정답</summary>

1. X — $C$는 기하학적 양이다. $Q$가 2배가 된다.
2. 약 1.1 pF — $4\pi\varepsilon_0(0.010)$.
3. 절반

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 가우스 법칙으로 언제나 전기장을 구할 수 있다 | 가우스 법칙은 늘 성립하지만 선속(적분) 하나만 알려 준다 | 장을 정하려면 발산·회전과 무한대의 경계 조건이 모두 필요하다. 대칭이 높을 때만 선속에서 $E$를 꺼낼 수 있다 |
| $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 0$이므로 점전하 장의 발산은 0이다 | 원점의 특이점을 무시했다 | $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$. 원점을 감싸는 선속은 $4\pi$이다 |
| 전위가 0인 곳은 전기장도 0이다 | 전위의 값은 기준점에 따라 바뀌고, 전기장은 기울기이다 | 두 같은 크기 반대 부호 전하의 가운데는 $V = 0$이지만 $E \ne 0$. 반대로 대전된 껍질 안은 $E = 0$이지만 $V \ne 0$ |
| 정전기 에너지도 장처럼 중첩된다 | 에너지는 장의 제곱이다 | $W = W_1 + W_2 + \varepsilon_0\int\mathbf{E}_1\cdot\mathbf{E}_2\,d\tau$. 교차 항이 상호작용 에너지이다 |
| $\frac{1}{2}\sum q_iV_i$와 $\frac{\varepsilon_0}{2}\int E^2$은 점전하에서도 같다 | 앞의 것은 자체 에너지를 빼고, 뒤의 것은 넣는다 | 점전하 배치의 상호작용 에너지는 음수일 수 있지만 장 에너지는 늘 양수이고 점전하에서 발산한다 |
| 도체 표면 전하는 바로 밖의 장 $\sigma/\varepsilon_0$로 힘을 받는다 | 자기 자신의 장까지 넣었다 | 위아래 장의 평균 $\sigma/2\varepsilon_0$로 받으므로 압력은 $\sigma^2/2\varepsilon_0$ |
| 도체 표면은 등전위이므로 표면 전하도 고르다 | 등전위와 균일한 $\sigma$는 다른 조건이다 | $\sigma = -\varepsilon_0\partial V/\partial n$은 곡률과 주변 전하에 따라 달라진다 |
| $\nabla\times\mathbf{E} = 0$은 어떤 전기장에서나 성립한다 | 정전기장에서 유도한 식이다 | 자기장이 변하면 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$(전자기학 6). 그때는 전위만으로 장을 쓸 수 없다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 개념이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 고급 전자기학 | 그린 함수와 경계값 문제의 일반 이론, 디리클레·노이만 그린 함수, 다중극의 구면 텐서 표현 |
| 양자 전기역학 | 전자의 자체 에너지 발산과 재규격화, 진공 편극으로 인한 쿨롱 법칙의 짧은 거리 보정 |
| 플라스마 물리·전기화학 | 디바이 차폐, 푸아송–볼츠만 방정식, 전극 표면의 전기 이중층 |
| 전산 전자기학 | 유한 요소법·경계 요소법으로 복잡한 전극의 전위와 용량 계산(반도체 설계, 고전압 기기) |
| 반도체 소자 물리 | 푸아송 방정식과 운반자 수송 방정식의 연립(드리프트–확산 모형), MOS 축전기 |

### 맛보기 ① 점전하의 자체 에너지와 고전 전자 반지름

⑨에서 점전하의 장 에너지는 무한대였다. 전자를 반지름 $r$인 구 껍질로 보면 장 에너지는 $e^2/8\pi\varepsilon_0r$이다. 이것이 정지 에너지 $m_ec^2$보다 클 수 없다고 보면 대략 $r \gtrsim e^2/(4\pi\varepsilon_0m_ec^2) = 1.440\ \mathrm{eV\cdot nm}/0.511\ \mathrm{MeV} \approx 2.8\ \mathrm{fm}$이다(이 값을 **고전 전자 반지름**이라 한다. 앞의 수 인자는 모형에 따라 다르다). 그러나 산란 실험은 전자에 이 크기의 구조가 없음을 보여 준다. 고전 전자기학 안에서는 풀리지 않는 이 모순을 양자 전기역학은 '관측되는 질량 안에 무한대를 흡수시키는' 재규격화로 처리한다. 고전론의 가장 깊은 틈이 가장 정밀한 이론으로 이어진 사례이다.

쿨롱 법칙의 지수가 정확히 2라는 것도 검증할 대상이다. 지수를 $2 + \epsilon$으로 두면 대전된 도체 껍질 안의 장이 0이 아니게 된다. 동심 도체 껍질 실험으로 $\lvert\epsilon\rvert$는 약 $10^{-16}$ 수준까지 0으로 확인되었다. 이것은 광자의 질량이 0이라는 것에 대한 시험이기도 하다.

### 맛보기 ② 디바이 차폐 — 푸아송–볼츠만 방정식

전해질 용액이나 플라스마에 전하 $q$를 넣으면 주변 이온이 볼츠만 분포로 재배치된다. 농도 $n_0$인 1가 양·음이온이 있으면 $\rho = n_0e\left(e^{-eV/k_\mathrm{B}T} - e^{+eV/k_\mathrm{B}T}\right)$이고, 이것을 푸아송 방정식에 넣은 것이 **푸아송–볼츠만 방정식**이다. $eV \ll k_\mathrm{B}T$로 선형화하면

$$
\begin{aligned} \nabla^2V &= \frac{V}{\lambda_D^2} - \frac{q}{\varepsilon_0}\delta^3(\mathbf{r}), \qquad \lambda_D = \sqrt{\frac{\varepsilon_0k_\mathrm{B}T}{2n_0e^2}} \\ V(r) &= \frac{q}{4\pi\varepsilon_0}\frac{e^{-r/\lambda_D}}{r} \end{aligned}
$$

(용액에서는 $\varepsilon_0$를 물의 유전율로 바꾼다.) 전위가 디바이 길이 $\lambda_D$ 너머에서 지수적으로 사라진다. 예제 7의 수소 원자에서 전자 구름이 핵을 가렸듯, 움직이는 이온 구름이 전하를 가린다. 분석화학의 활동도 계수(디바이–휘켈 이론)와 콜로이드의 안정성이 이 식에서 나온다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 장 방정식 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{E} = 0$ | 그린 함수에 의한 일반해, 경계값 문제의 존재·유일성 |
| 점전하 | 델타 함수로 표현, 자체 에너지는 빼고 계산 | 자체 에너지의 발산과 재규격화 |
| 전하 분포 | 주어진 $\rho$ | 전위에 따라 스스로 정해지는 $\rho$ (푸아송–볼츠만, 반도체 방정식) |
| 계산 방법 | 대칭과 직접 적분 | 유한 요소법, 경계 요소법, 다중극 고속 알고리즘 |
| 단위계 | SI ($\varepsilon_0$) | 가우스 단위계에서는 $\nabla\cdot\mathbf{E} = 4\pi\rho$로 $\varepsilon_0$가 사라진다(이론 물리 문헌에서 자주 쓰인다) |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 반도체 접합과 MOS 구조 — 푸아송 방정식의 산업

- **원리** 예제 11의 공핍층 계산(푸아송 방정식), 축전기의 전기 용량.
- **어디에 쓰이나** 다이오드·태양 전지·이미지 센서는 p-n 접합의 내장 전기장으로 전자와 양공을 나눈다. 트랜지스터의 게이트는 얇은 절연막을 사이에 둔 축전기로, 게이트 전압이 만든 장이 반도체 표면의 전하를 끌어모아 통로를 연다. 소자 설계 프로그램은 수많은 격자점에서 푸아송 방정식을 푼다.

### 사례 2. 정전 척과 MEMS 구동기 — 정전기 압력의 활용

- **원리** ⑪의 정전기 압력 $\frac{\varepsilon_0}{2}E^2$와 ⑫의 에너지 방법.
- **어디에 쓰이나** 반도체 공정 장비는 진공 속에서 웨이퍼를 붙잡기 위해 얇은 절연층을 사이에 둔 정전 척을 쓴다. 간격이 마이크로미터 규모이면 수백 V로도 $10^7\ \mathrm{V/m}$ 이상의 장을 만들어 수백 Pa 이상의 압력을 얻는다. 스마트폰의 가속도계·자이로스코프 속 빗살 구조(MEMS)는 미세한 간격의 전기 용량 변화로 움직임을 읽고, 정전기력으로 진동을 일으킨다.

### 사례 3. 정전 집진기와 코로나 방전

- **원리** 도체의 뾰족한 곳에서 커지는 전기장(⑩), 전기장 속 하전 입자의 힘.
- **어디에 쓰이나** 가는 방전선에 높은 전압을 걸면 주변 공기가 이온화되고(코로나), 그 이온이 연기·먼지 입자에 붙어 입자를 대전시킨다. 대전된 입자는 접지된 판 쪽으로 끌려가 모인다. 발전소·제철소의 배기가스 정화와 실내 공기 청정에 쓰인다.

### 사례 4. 이온 트랩 — 언쇼 정리를 우회하기

- **원리** 정전기장만으로는 전하를 안정하게 가둘 수 없다는 언쇼 정리(개념 확인 문제 16).
- **어디에 쓰이나** 그래서 이온 트랩은 진동하는 전기장(폴 트랩)이나 자기장(페닝 트랩)을 함께 쓴다. 이온 한 개를 가두어 원자시계, 정밀 질량 분석, 양자 컴퓨터의 큐비트로 쓴다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 반도체 소자 엔지니어 | 접합·트랜지스터 구조의 전기장 설계와 시뮬레이션 | 물리학과, 전자공학과, 재료공학과 |
| 전력·고전압 엔지니어 | 절연 설계, 전계 집중과 방전 억제 | 전기공학과 |
| MEMS·센서 연구원 | 정전 구동기·용량형 센서 설계 | 기계공학과, 전자공학과, 물리학과 |
| 원자·이온 트랩 연구원 | 이온 포획, 정밀 측정, 양자 정보 실험 | 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 쿨롱 적분을 수치로 더하고 가우스 법칙을 확인하기

**목표** 연속 분포를 작은 점전하로 쪼개 쿨롱 법칙으로 더하는 일이 해석적 결과와 맞는지, 선속이 곡면 모양과 전하 위치에 무관한지 직접 확인한다.

**준비물** python(numpy) 또는 스프레드시트

**과정**
1. 반지름 $R = 1$인 원판(면전하 $\sigma = 1$, $\frac{1}{4\pi\varepsilon_0} = 1$인 단위계)을 반지름 방향 $N_r$개, 각 방향 $N_\phi$개의 작은 조각으로 나누고, 각 조각을 넓이 $s\,\Delta s\,\Delta\phi$에 해당하는 점전하로 바꾼다.
2. 축 위 $z = 0.1, 0.5, 1, 2, 5$에서 모든 조각의 장을 벡터로 더해 $E_z$를 구하고, 해석해 $E_z = 2\pi\sigma\left(1 - z/\sqrt{z^2 + R^2}\right)$과 비교한다.
3. $N_r = N_\phi = 10, 40, 160$으로 바꾸며 상대 오차가 어떻게 줄어드는지 기록한다.
4. 한 변 2인 정육면체(중심이 원점) 안의 점 $(0.3, -0.5, 0.7)$에 점전하 $q = 1$을 놓고, 여섯 면을 각각 $M \times M$ 격자로 나누어 $\mathbf{E}\cdot\hat{\mathbf{n}}\,\Delta a$를 더한다. 결과를 $4\pi q$와 비교한다. 전하를 정육면체 밖 $(1.5, 0, 0)$으로 옮겨 다시 계산한다.

<!-- 그림 요청: 활동 A의 원판 분할 도식. 원판을 동심원 고리와 방사선으로 나눈 격자(N_r = 6, N_φ = 16 정도로 예시), 한 조각(s, s+Δs, φ, φ+Δφ)을 진하게 칠하고 그 중심에 점전하 기호. 원판 축 위 z 거리의 관측점 P와, 그 조각에서 P로 향하는 분리 벡터 화살표. -->

**결과 기록**

| $z$ | 수치 합 ($N = 40$) | 해석해 | 상대 오차 |
|---|---|---|---|
| 0.1 | | | |
| 1 | | | |
| 5 | | | |

**생각해 보기**
1. $z$가 작을수록 같은 $N$에서 오차가 커지는 까닭은? (관측점이 조각에 가까우면 '점전하' 근사가 나빠진다.)
2. 정육면체의 선속은 전하가 안에 있을 때와 밖에 있을 때 각각 얼마였는가? 면 하나하나의 선속은 전하 위치에 따라 바뀌는데도 합은 바뀌지 않는 까닭을 ③의 미분형 가우스 법칙으로 설명해 보자.

### 활동 B. (실험) 평행판 축전기의 전기 용량과 가장자리 효과

**목표** 간격에 따른 전기 용량을 재어 $C = \varepsilon_0A/d$를 확인하고, 기울기에서 $\varepsilon_0$를 얻으며, 가장자리 효과가 커지는 조건을 찾는다.

**준비물** 정사각형 알루미늄 판 두 장(한 변 20 cm, 평평한 것), 두께를 아는 절연 간격자(아크릴 조각 또는 종이 묶음, 0.5~5 mm), LCR 미터(또는 용량 측정 기능이 있는 멀티미터), 차폐 측정 도선, 버니어 캘리퍼스

**과정**
1. 두 판을 측정 도선과 함께 놓고, 판을 멀리 떼었을 때의 '도선 용량' $C_0$를 먼저 잰다.
2. 판 네 귀퉁이에 같은 두께의 간격자를 끼우고 간격 $d$를 캘리퍼스로 확인한 뒤 $C$를 잰다. $d$를 6~8단계로 바꾼다.
3. $C - C_0$를 $1/d$에 대해 그리고, 작은 $d$ 쪽 직선 구간의 기울기 $= \varepsilon_0A$에서 $\varepsilon_0$를 구한다.
4. $d$가 판의 크기에 비해 커질 때(예: 수 cm) 직선에서 벗어나는 정도를 기록한다.

**결과 기록**

| $d$ (mm) | $1/d$ ($\mathrm{m^{-1}}$) | $C$ (pF) | $C - C_0$ (pF) | $\varepsilon_0A/d$ (pF) |
|---|---|---|---|---|
| | | | | |

**생각해 보기**
1. 큰 $d$에서 측정값이 $\varepsilon_0A/d$보다 커지는 까닭을 판 가장자리 밖으로 휘어 나가는 장선으로 설명해 보자.
2. 간격자(아크릴)가 판 사이의 일부를 차지한다. 이 때문에 $\varepsilon_0$가 크게 나오는가, 작게 나오는가?

> [!WARNING]
> **안전 수칙** 이 실험은 LCR 미터의 낮은 측정 전압만 쓴다. 고전압 전원을 연결하지 않는다. 알루미늄 판의 모서리는 날카로우므로 장갑을 끼거나 모서리를 테이프로 감싼다. 판 사이에 손가락이 끼지 않게 판을 내려놓는다.

---

## ✅ 개념 확인 문제

상수: $\varepsilon_0 = 8.854\times10^{-12}\ \mathrm{F/m}$, $\frac{1}{4\pi\varepsilon_0} = 8.988\times10^9\ \mathrm{N\cdot m^2/C^2}$, $e = 1.602\times10^{-19}\ \mathrm{C}$.

### 기본

**1.** 다음 적분을 계산하시오. (1) $\displaystyle\int_{\text{전체}}(3x^2 - 2y + z)\,\delta^3(\mathbf{r} - \mathbf{a})\,d\tau$, $\mathbf{a} = (1, 2, -1)$ (2) 한 변이 1이고 중심이 원점인 정육면체에서 $\displaystyle\int r^2\,\delta^3(\mathbf{r} - \mathbf{b})\,d\tau$, $\mathbf{b} = (1, 1, 1)$

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-2$ (2) 0

(1) $3(1)^2 - 2(2) + (-1) = -2$. (2) 정육면체는 $-\frac{1}{2} \le x, y, z \le \frac{1}{2}$이므로 $\mathbf{b}$가 밖에 있다.

</details>

**2.** 전하가 없는 영역의 전위로 $V = V_0(x^2 - y^2)/a^2$이 가능한지 판정하고, 전기장을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 가능하다. $\mathbf{E} = -\dfrac{2V_0}{a^2}(x,\ -y,\ 0)$

$\nabla^2V = (2 - 2)V_0/a^2 = 0$이므로 라플라스 방정식을 만족한다. $\mathbf{E} = -\nabla V$. 이 전위는 사중극 렌즈(이온 광학)의 전위와 같은 꼴이다.

</details>

**3.** 반지름 $R$인 무한히 긴 원통에 전하 밀도 $\rho = \rho_0s/R$($s$: 축에서의 거리)이 있다. 원통 안팎의 전기장을 구하고 $s = R$에서 연속임을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 안: $E = \dfrac{\rho_0s^2}{3\varepsilon_0R}$, 밖: $E = \dfrac{\rho_0R^2}{3\varepsilon_0s}$ (방향 $\hat{\mathbf{s}}$)

원통 대칭 가우스 법칙 $\frac{1}{s}\frac{d(sE)}{ds} = \rho/\varepsilon_0$에서 $sE = \frac{1}{\varepsilon_0}\int_0^s\frac{\rho_0s'^2}{R}ds' = \frac{\rho_0s^3}{3\varepsilon_0R}$. 밖에서는 $sE$가 $s = R$의 값 $\rho_0R^2/3\varepsilon_0$로 일정하다. 두 식 모두 $s = R$에서 $\rho_0R/3\varepsilon_0$이다(면전하가 없으므로 연속).

</details>

**4.** 대전된 도체 표면 바로 밖의 전기장이 바깥쪽으로 $2.0\times10^4\ \mathrm{V/m}$이다. 표면 전하 밀도와 표면의 정전기 압력을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\sigma = 1.8\times10^{-7}\ \mathrm{C/m^2}$, $p = 1.8\times10^{-3}\ \mathrm{Pa}$

$\sigma = \varepsilon_0E = 1.77\times10^{-7}\ \mathrm{C/m^2}$, $p = \frac{\varepsilon_0}{2}E^2 = 1.77\times10^{-3}\ \mathrm{Pa}$ (바깥쪽).

</details>

**5.** 한 변 $0.10\ \mathrm{m}$인 정삼각형의 꼭짓점에 $+1.0\ \mathrm{nC}$, $+1.0\ \mathrm{nC}$, $-1.0\ \mathrm{nC}$을 놓는 데 드는 일을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $-9.0\times10^{-8}\ \mathrm{J}$

$W = \frac{q^2}{4\pi\varepsilon_0a}(1 - 1 - 1) = -\frac{(8.988\times10^9)(1.0\times10^{-18})}{0.10} = -8.99\times10^{-8}\ \mathrm{J}$. 음수이므로 흩어 놓으려면 외부가 일을 해야 한다.

</details>

### 응용

**6.** 반지름 $R$인 고리에 전하 $Q$가 고르게 있다. (1) 축 위 거리 $z$인 점의 전위를 적분으로 구하고, (2) 그것을 미분해 전기장을 구하시오. (3) 축 위에서 전기장이 가장 센 곳은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $V = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{\sqrt{z^2 + R^2}}$ (2) $E_z = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Qz}{(z^2 + R^2)^{3/2}}$ (3) $z = \pm R/\sqrt{2}$

(1) 고리의 모든 원천점이 관측점에서 같은 거리 $\sqrt{z^2 + R^2}$에 있으므로 $\int dq/\lvert\mathbf{r} - \mathbf{r}'\rvert = Q/\sqrt{z^2 + R^2}$. 스칼라 적분이라 성분을 따질 필요가 없다. (2) $E_z = -\partial V/\partial z$. 축 위의 $V(z)$만으로는 $E_x$, $E_y$를 구할 수 없지만 대칭으로 0이다. (3) $\frac{d}{dz}\frac{z}{(z^2 + R^2)^{3/2}} = \frac{R^2 - 2z^2}{(z^2 + R^2)^{5/2}} = 0$.

</details>

**7.** 반지름 $R$인 구 안에서 전기장이 $\mathbf{E} = E_0(r/R)^3\hat{\mathbf{r}}$이다. (1) 구 안의 전하 밀도를 구하시오. (2) 전체 전하를 구하고, 구 밖의 전기장이 $E_0R^2/r^2$임을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\rho = \dfrac{5\varepsilon_0E_0r^2}{R^3}$ (2) $Q = 4\pi\varepsilon_0E_0R^2$

(1) $\rho = \varepsilon_0\frac{1}{r^2}\frac{d}{dr}\left(\frac{E_0r^5}{R^3}\right) = \frac{5\varepsilon_0E_0r^2}{R^3}$. (2) $Q = \int_0^R\rho\,4\pi r^2dr = 4\pi\varepsilon_0E_0R^2$. 밖에서 $E = \frac{Q}{4\pi\varepsilon_0r^2} = \frac{E_0R^2}{r^2}$이고, $r = R$에서 안쪽 값 $E_0$과 이어진다.

</details>

**8.** 반지름 $a = 5.0\ \mathrm{cm}$인 도체 구와 같은 중심의 얇은 도체 껍질(반지름 $b = 6.0\ \mathrm{cm}$)에 $\pm10\ \mathrm{nC}$을 주었다. (1) 전기 용량과 전위차를 구하시오. (2) 두 도체 사이 장의 에너지를 $\frac{\varepsilon_0}{2}\int E^2d\tau$로 계산해 $Q^2/2C$와 같음을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $C = 33\ \mathrm{pF}$, $\Delta V = 3.0\times10^2\ \mathrm{V}$ (2) $W = 1.5\ \mu\mathrm{J}$

(1) $C = 4\pi\varepsilon_0\frac{ab}{b - a} = \frac{0.050\times0.060}{8.988\times10^9\times0.010} = 3.34\times10^{-11}\ \mathrm{F}$, $\Delta V = Q/C = 300\ \mathrm{V}$.
(2) 사이의 장 $E = \frac{Q}{4\pi\varepsilon_0r^2}$이므로 $W = \frac{\varepsilon_0}{2}\int_a^b\left(\frac{Q}{4\pi\varepsilon_0r^2}\right)^24\pi r^2dr = \frac{Q^2}{8\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right) = 1.50\times10^{-6}\ \mathrm{J}$. $Q^2/2C = (10^{-8})^2/(2\times3.34\times10^{-11}) = 1.50\times10^{-6}\ \mathrm{J}$. 같다.

</details>

**9.** 반지름 $a = 5.0\ \mathrm{cm}$인 도체 구에 $+4.0\ \mathrm{nC}$이 있고, 같은 중심의 두꺼운 도체 껍질(안쪽 반지름 $b = 10\ \mathrm{cm}$, 바깥 반지름 $c = 12\ \mathrm{cm}$)에 $-1.0\ \mathrm{nC}$이 있다. (1) 세 표면의 전하를 구하시오. (2) 껍질과 안쪽 구의 전위를 구하시오.

<!-- 그림 요청: 동심 도체 문제의 단면. 가운데 반지름 a = 5.0 cm인 회색 도체 구(+4.0 nC 표기), 그 바깥에 안쪽 반지름 b = 10 cm, 바깥 반지름 c = 12 cm인 회색 두꺼운 도체 껍질(−1.0 nC 표기). 반지름 a, b, c를 화살표로 표시. 표면 전하는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 구 표면 $+4.0\ \mathrm{nC}$, 껍질 안쪽 면 $-4.0\ \mathrm{nC}$, 껍질 바깥 면 $+3.0\ \mathrm{nC}$ (2) $V_{\text{껍질}} = 2.2\times10^2\ \mathrm{V}$, $V_{\text{구}} = 5.8\times10^2\ \mathrm{V}$

(1) 껍질 속($b < r < c$)에서 $E = 0$이므로 그 안의 가우스 구면이 품는 전하가 0: 안쪽 면 $-4.0$. 나머지 $-1.0 - (-4.0) = +3.0$이 바깥 면.
(2) 밖의 장은 알짜 $+3.0\ \mathrm{nC}$의 장이므로 $V_{\text{껍질}} = \frac{(8.988\times10^9)(3.0\times10^{-9})}{0.12} = 225\ \mathrm{V}$. 구와 껍질 사이의 장은 $+4.0\ \mathrm{nC}$의 장이므로 $V_{\text{구}} = 225 + (8.988\times10^9)(4.0\times10^{-9})\left(\frac{1}{0.05} - \frac{1}{0.10}\right) = 225 + 360 = 584\ \mathrm{V}$.

</details>

### 융합·서술형

**10. [원자 물리 연계]** 바닥 상태 수소 원자의 전하 밀도(STEP 3 ②)를 쓴다. ($\frac{e^2}{4\pi\varepsilon_0a_0} = 27.21\ \mathrm{eV}$) (1) 양성자와 전자 구름 사이의 정전기 상호작용 에너지를 구하시오. (2) 전자 구름 자신의 정전기 자체 에너지는 $\frac{5}{16}\frac{e^2}{4\pi\varepsilon_0a_0}$이다. eV로 계산하시오. (3) 수소 원자의 에너지 $-13.6\ \mathrm{eV}$를 계산할 때 (2)를 넣지 않는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-27.2\ \mathrm{eV}$ (2) $8.50\ \mathrm{eV}$ (3) 서술

(1) 양성자(점전하) $+e$가 전자 구름의 전위 안에 있으므로 $W_{\text{상호}} = \int\rho_{\text{구름}}\frac{e}{4\pi\varepsilon_0r}d\tau = -\frac{e^2}{4\pi\varepsilon_0}\left\langle\frac{1}{r}\right\rangle$. $\langle1/r\rangle = \int_0^\infty\frac{1}{r}\frac{e^{-2r/a_0}}{\pi a_0^3}4\pi r^2dr = \frac{4}{a_0^3}\left(\frac{a_0}{2}\right)^2 = \frac{1}{a_0}$이므로 $W_{\text{상호}} = -27.2\ \mathrm{eV}$. (전체 에너지 $-13.6\ \mathrm{eV}$는 여기에 운동 에너지 $+13.6\ \mathrm{eV}$를 더한 것이다. 비리얼 관계.)
(2) $\frac{5}{16}\times27.21 = 8.50\ \mathrm{eV}$ (구름만의 장으로 $\frac{\varepsilon_0}{2}\int E^2d\tau$를 계산하면 이 값이 나온다).
(3) **예시 답안** 전자 구름은 전하가 실제로 퍼져 있는 것이 아니라 **전자 하나**가 어디서 발견될지에 대한 확률 분포이다. 전자는 자기 자신에게 힘을 주지 않으므로, 확률 분포의 한 부분이 다른 부분을 밀어내는 자체 에너지는 물리적으로 존재하지 않는다. 고전적인 연속 분포 $\frac{1}{2}\int\rho V$를 양자 상태의 확률 밀도에 그대로 쓰면 이런 가짜 '자기 상호작용'이 생긴다. 반면 헬륨처럼 전자가 둘이면 서로 다른 전자 사이의 반발 $\frac{5}{8}Z\frac{e^2}{4\pi\varepsilon_0a_0}$은 실제로 있다.

**채점 포인트** ① $\langle1/r\rangle = 1/a_0$의 적분 ② 자체 에너지 수치 ③ 확률 분포와 실제 전하 분포의 구별, 자기 상호작용이 없다는 논리

</details>

**11. [지구과학 연계]** 맑은 날 지표 근처의 대기 전기장은 연직 아래 방향으로 약 $120\ \mathrm{V/m}$이고, 높이 $1.0\ \mathrm{km}$에서는 약 $40\ \mathrm{V/m}$(아래 방향)로 줄어든다. (1) 지표면의 전하 밀도와, 지구 전체에 같다고 볼 때 지구의 전체 전하를 구하시오(지구 반지름 $6.371\times10^6\ \mathrm{m}$). (2) 지표에서 1 km 높이까지 공기의 평균 전하 밀도와, 그것이 기본 전하 몇 개/$\mathrm{m^3}$의 알짜 양이온에 해당하는지 구하시오. (3) 지구 전체의 전하는 크지만 대기 중 알짜 이온 밀도는 공기 분자 수(약 $2.5\times10^{25}\ \mathrm{m^{-3}}$)에 비해 극히 작다는 결과가 말해 주는 것을 서술하시오.

<!-- 그림 요청: 맑은 날 대기 전기장 모식도. 아래에 지표면(가로 띠), 위로 높이축 z(0 ~ 1.0 km). z = 0 에 길이가 긴 아래쪽 화살표 '120 V/m', z = 1.0 km 에 짧은 아래쪽 화살표 '40 V/m'. 그 사이 공기층은 옅게 칠하고 '평균 전하 밀도 ρ = ?' 이름표. 지표면 위에는 부호를 표시하지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sigma \approx -1.1\times10^{-9}\ \mathrm{C/m^2}$, $Q \approx -5.4\times10^5\ \mathrm{C}$ (2) $\rho \approx +7.1\times10^{-13}\ \mathrm{C/m^3}$, 약 $4.4\times10^6\ \mathrm{m^{-3}}$ (3) 서술

(1) 지표를 도체로 보면 $\sigma = \varepsilon_0E_\perp$. 바깥(위) 방향 성분이 $-120\ \mathrm{V/m}$이므로 $\sigma = -1.06\times10^{-9}\ \mathrm{C/m^2}$. $Q = 4\pi R^2\sigma = -5.4\times10^5\ \mathrm{C}$.
(2) 1차원 가우스 법칙 $dE_z/dz = \rho/\varepsilon_0$: $E_z$가 $-120$에서 $-40\ \mathrm{V/m}$로 변하므로 $\rho = \varepsilon_0\frac{80}{1000} = 7.1\times10^{-13}\ \mathrm{C/m^3}$, $\rho/e = 4.4\times10^6\ \mathrm{m^{-3}}$.
(3) **예시 답안** 공기 분자 $10^{19}$개 가운데 하나꼴로 알짜 양이온이 남아도 100 V/m 규모의 장이 생긴다. 쿨롱 힘은 매우 세서 물질은 거의 완벽하게 중성을 유지하며, 아주 작은 전하 불균형으로도 큰 전기장이 만들어진다. 지구 전하는 뇌우가 음전하를 지표로 내려보내고, 맑은 날 영역의 약한 전도 전류가 그것을 되돌리는 전 지구 회로로 유지된다고 알려져 있다.

**채점 포인트** ① 경계 조건으로 $\sigma$의 부호와 크기 ② 미분형 가우스 법칙으로 $\rho$ ③ 중성의 정밀함과 쿨롱 힘의 세기를 연결

</details>

### 실력 다지기

**12.** 반지름 $R$인 구에 전하 밀도 $\rho = \rho_0(1 - r/R)$이 있다. (1) 전체 전하 (2) 구 안의 전기장 (3) 전기장이 가장 센 반지름과, 그 값이 표면 값의 몇 배인지 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $Q = \frac{\pi\rho_0R^3}{3}$ (2) $E = \frac{\rho_0}{\varepsilon_0}\left(\frac{r}{3} - \frac{r^2}{4R}\right)$ (3) $r = \frac{2R}{3}$, $\frac{4}{3}$배

(1) $4\pi\rho_0\int_0^R(r^2 - r^3/R)dr = 4\pi\rho_0R^3\left(\frac{1}{3} - \frac{1}{4}\right)$. (2) $r^2E = \frac{\rho_0}{\varepsilon_0}\left(\frac{r^3}{3} - \frac{r^4}{4R}\right)$. (3) $\frac{dE}{dr} = \frac{\rho_0}{\varepsilon_0}\left(\frac{1}{3} - \frac{r}{2R}\right) = 0$. $E_{\max} = \frac{\rho_0R}{9\varepsilon_0}$, 표면 $E(R) = \frac{\rho_0R}{12\varepsilon_0}$ (밖의 $Q/4\pi\varepsilon_0R^2$과 같다). 비 $12/9 = 4/3$. 밀도가 바깥으로 갈수록 줄면 장의 최댓값이 표면보다 안쪽에 생긴다.

</details>

**13.** 1차원 문제에서 전위가 다음과 같다($A = 1.0\times10^4\ \mathrm{V/m^2}$, $d = 0.010\ \mathrm{m}$, $B = 300\ \mathrm{V/m}$).

$$
V(x) = \begin{cases} 0 & (x \le 0) \\ -Ax^2 & (0 \le x \le d) \\ -Ad^2 - B(x - d) & (x \ge d) \end{cases}
$$

(1) 각 구간의 전하 밀도 (2) $x = 0$과 $x = d$의 면전하 밀도를 구하고, (3) 전하의 총량이 $x > d$의 전기장과 맞는지 확인하시오.

<!-- 그림 요청: 문항 13의 전위 그래프. 가로축 x(−0.005 ~ 0.025 m), 세로축 V(−6 ~ +0.5 V). x ≤ 0 에서 V = 0 수평선, 0 ≤ x ≤ 0.010 에서 V = −1.0×10⁴ x² 포물선(x = 0.010 에서 −1.0 V), x ≥ 0.010 에서 기울기 −300 V/m 직선(x = 0.025 에서 −5.5 V). x = 0, x = d = 0.010 m 에 점선 세로선. 꺾임점 표시만 하고 전하는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0 < x < d$에서 $\rho = 2\varepsilon_0A = 1.8\times10^{-7}\ \mathrm{C/m^3}$, 그 밖은 0 (2) $x = 0$: 0, $x = d$: $\sigma = 8.9\times10^{-10}\ \mathrm{C/m^2}$ (3) 맞다

(1) $\rho = -\varepsilon_0V''$. (2) $E_x = -V'$: $x = 0$ 양쪽 모두 0이므로 $\sigma = 0$. $x = d$에서 왼쪽 $2Ad = 200\ \mathrm{V/m}$, 오른쪽 $B = 300\ \mathrm{V/m}$이므로 $\sigma = \varepsilon_0(300 - 200) = 8.85\times10^{-10}\ \mathrm{C/m^2}$ (전위는 이어지지만 기울기가 꺾인다).
(3) 단위 넓이당 전하 $\rho d + \sigma = \varepsilon_0(200 + 100)\ \mathrm{V/m}$. 왼쪽 장이 0이므로 오른쪽 장은 $(\rho d + \sigma)/\varepsilon_0 = 300\ \mathrm{V/m} = B$. 일치한다.

</details>

**14.** 반지름 $a = 0.10\ \mathrm{m}$인 구 껍질에 $+Q$, 같은 중심의 반지름 $b = 0.20\ \mathrm{m}$인 구 껍질에 $-Q$가 있다($Q = 2.0\ \mathrm{nC}$). (1) 각 껍질의 자체 에너지와 두 껍질의 상호작용 에너지를 구하고, 합이 장 에너지 $\frac{Q^2}{8\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right)$와 같음을 보이시오. (2) 바깥 껍질도 $+Q$이면 전체 에너지는?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 자체 $1.80\times10^{-7}\ \mathrm{J}$, $0.90\times10^{-7}\ \mathrm{J}$, 상호작용 $-1.80\times10^{-7}\ \mathrm{J}$, 합 $9.0\times10^{-8}\ \mathrm{J}$ (2) $4.5\times10^{-7}\ \mathrm{J}$

(1) 자체 에너지 $\frac{Q^2}{8\pi\varepsilon_0a} = 1.80\times10^{-7}$, $\frac{Q^2}{8\pi\varepsilon_0b} = 0.90\times10^{-7}$. 상호작용은 바깥 껍질의 전하가 안쪽 껍질의 전위 $\frac{Q}{4\pi\varepsilon_0b}$ 속에 있으므로 $-\frac{Q^2}{4\pi\varepsilon_0b} = -1.80\times10^{-7}$. 합 $0.90\times10^{-7}\ \mathrm{J}$은 $\frac{Q^2}{8\pi\varepsilon_0}(10 - 5) = 8.99\times10^{-8}\ \mathrm{J}$과 같다(장이 두 껍질 사이에만 있다).
(2) 상호작용의 부호가 바뀌어 $1.80 + 0.90 + 1.80 = 4.49\times10^{-7}\ \mathrm{J}$. 에너지가 중첩되지 않음을 보여 준다.

</details>

**15.** 바깥 도체의 안쪽 반지름이 $b = 5.0\ \mathrm{mm}$로 정해진 동축 케이블(공기 절연)에 전위차 $V$를 건다. (1) 가장 센 전기장은 어디서 생기며 크기는? (2) $b$와 $V$가 정해졌을 때 그 최대 전기장을 가장 작게 하는 안쪽 반지름 $a$를 구하시오. (3) 공기의 절연 파괴 세기 $3.0\times10^6\ \mathrm{V/m}$를 넘지 않고 걸 수 있는 최대 전위차는?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 안쪽 도선 표면, $E(a) = \frac{V}{a\ln(b/a)}$ (2) $a = b/e = 1.84\ \mathrm{mm}$ (3) 약 5.5 kV

(1) $E = \frac{\lambda}{2\pi\varepsilon_0s}$, $V = \frac{\lambda}{2\pi\varepsilon_0}\ln(b/a)$에서 $E(s) = \frac{V}{s\ln(b/a)}$로 $s = a$에서 최대.
(2) $f(a) = a\ln(b/a)$를 최대로: $f' = \ln(b/a) - 1 = 0$, $a = b/e$. 도선이 너무 가늘면 표면 장이 몰리고, 너무 굵으면 간격이 좁아진다.
(3) $a = b/e$에서 $E_{\max} = eV/b$이므로 $V_{\max} = \frac{(3.0\times10^6)(5.0\times10^{-3})}{2.718} = 5.5\times10^3\ \mathrm{V}$.

</details>

### 도전

**16. [증명]** (1) 전하가 없는 영역의 한 점 $P$에서 점전하 $q > 0$이 정전기력만으로 **안정한** 평형을 이룬다고 가정하자. 안정하다면 $P$에서 조금 벗어난 모든 점에서 힘이 $P$ 쪽을 향해야 한다. 이 가정이 가우스 법칙과 모순됨을 보이시오(언쇼 정리). (2) 이 결과는 고전적인 '정지한 점전하들로 된 원자'에 대해 무엇을 말하는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 증명 (2) 정지한 전하의 정전기적 평형만으로는 안정한 물질을 설명할 수 없다.

(1) $P$를 감싸는 작은 구면을 잡으면, 가정에 따라 구면 위 모든 점에서 $q\mathbf{E}$가 $P$ 쪽, 즉 $\mathbf{E}$가 안쪽을 향한다. 그러면 $\oint\mathbf{E}\cdot d\mathbf{a} < 0$이다. 그런데 $q$ 자신을 뺀 다른 전하들이 만드는 장(시험 전하가 느끼는 장)은 이 구 안에 원천이 없으므로 가우스 법칙에 의해 $\oint\mathbf{E}\cdot d\mathbf{a} = 0$이다. 모순이다. 같은 논리로 $q < 0$도 안 된다.
(2) **예시 답안** 전하들이 정지한 채 전기력만으로 안정하게 배치된 원자 모형(톰슨식 정적 배치 등)은 불가능하다. 원자의 안정성에는 전자의 운동(그리고 궁극적으로 양자역학)이 필요하다. 이온 트랩이 진동 전기장이나 자기장을 쓰는 까닭도 이 정리이다.

**채점 포인트** ① 안정 평형 → 장이 안쪽 → 선속 음수 ② 시험 전하 자신을 뺀 장의 원천이 없음 → 선속 0 ③ 원자·이온 트랩에 대한 해석

</details>

**17. [MEMS 설계]** 넓이 $A$인 움직이는 판이 용수철(상수 $k$)에 매달려 고정판과 간격 $d$로 떨어져 있다. 두 판 사이에 전위차 $V$를 걸면 판이 $x$만큼 다가간다. (1) 평형 조건을 쓰고, 전압을 높이다 보면 $x = d/3$에서 평형이 사라짐(끌려 붙음, pull-in)을 보이시오. (2) 끌려 붙음 전압 $V_{\text{pi}} = \sqrt{8kd^3/27\varepsilon_0A}$를 유도하고, $k = 1.0\ \mathrm{N/m}$, $d = 2.0\ \mu\mathrm{m}$, $A = (100\ \mu\mathrm{m})^2$일 때 값을 구하시오. (가장자리 효과는 무시한다.)

<!-- 그림 요청: 정전 구동기 모형. 아래에 고정된 도체 판(접지), 위에 넓이 A인 움직이는 도체 판이 천장에 용수철(상수 k)로 매달려 있다. 전압이 없을 때의 간격 d, 판이 내려온 변위 x를 화살표로 표시. 두 판 사이에 전원 V를 연결. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 증명 (2) $V_{\text{pi}} \approx 5.2\ \mathrm{V}$

(1) 간격 $d - x$에서 정전기 인력은 예제 18과 같이 $F_e = \frac{\varepsilon_0AV^2}{2(d - x)^2}$, 평형은 $kx = \frac{\varepsilon_0AV^2}{2(d - x)^2}$, 즉 $V^2 = \frac{2kx(d - x)^2}{\varepsilon_0A}$. 오른쪽 $g(x) = x(d - x)^2$은 $0 < x < d$에서 $g'(x) = (d - x)(d - 3x) = 0$인 $x = d/3$에서 최대이다. $V$가 그 최댓값에 해당하는 값을 넘으면 평형 해가 없다. 또 $x > d/3$의 해는 불안정하다: 알짜 힘 $F_e - kx$의 $x$에 대한 기울기 $\frac{\varepsilon_0AV^2}{(d - x)^3} - k$에 평형 조건을 넣으면 $k\left(\frac{2x}{d - x} - 1\right)$로, $x > d/3$에서 양수(벗어나면 더 벗어나는 쪽)이다.
(2) $V_{\text{pi}}^2 = \frac{2k}{\varepsilon_0A}\cdot\frac{d}{3}\cdot\frac{4d^2}{9} = \frac{8kd^3}{27\varepsilon_0A}$. 수치: $\sqrt{\frac{8(1.0)(8.0\times10^{-18})}{27(8.854\times10^{-12})(1.0\times10^{-8})}} = 5.2\ \mathrm{V}$.

**채점 포인트** ① 평형 식 ② $g(x)$의 최대 또는 안정성 조건으로 $d/3$ ③ $V_{\text{pi}}$ 식과 수치 ④ 정전기력이 $1/(d - x)^2$로 용수철보다 빨리 커진다는 해석

</details>

**18. [실험 설계·오차 분석]** 평행판의 인력을 저울로 재어 $\varepsilon_0$를 구한다. 넓이 $A = 0.0100\ \mathrm{m^2}$, 간격 $d = 2.00\ \mathrm{mm}$, 전위차 $V = 1000\ \mathrm{V}$에서 측정한 힘은 $F = 1.12\times10^{-2}\ \mathrm{N}$이었다. (1) $\varepsilon_0$를 구하시오. (2) 상대 불확도가 $d$ 1 %, $F$ 1 %, $V$ 0.2 %, $A$ 0.4 %일 때 $\varepsilon_0$의 불확도를 구하고 가장 큰 기여를 쓰시오. (3) 결과가 참값보다 약간 큰 계통 오차의 원인 하나와 그 해결책을 제안하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $8.96\times10^{-12}\ \mathrm{F/m}$ (2) 약 2.3 %($\pm0.21\times10^{-12}$), 간격 $d$ (3) 가장자리 효과 → 보호 고리

(1) $F = \frac{\varepsilon_0AV^2}{2d^2}$에서 $\varepsilon_0 = \frac{2Fd^2}{AV^2} = \frac{2(1.12\times10^{-2})(4.00\times10^{-6})}{(0.0100)(1.00\times10^6)} = 8.96\times10^{-12}\ \mathrm{F/m}$.
(2) 곱셈 꼴의 오차 전파(수학 도구 7 '측정의 불확도와 오차 전파'): $\sqrt{(2\times1)^2 + 1^2 + (2\times0.2)^2 + 0.4^2}\ \% = 2.3\ \%$. 제곱으로 들어가는 $d$의 기여(2 %)가 가장 크다. 참값 $8.854\times10^{-12}$은 불확도 범위 안에 있다.
(3) **예시 답안** 판 가장자리 밖으로 휘어 나가는 장선 때문에 실제 유효 넓이가 $A$보다 크고, 힘이 이상적인 값보다 커져 $\varepsilon_0$가 크게 나온다. 움직이는 판을 같은 전위의 고정된 고리(보호 고리)로 둘러싸 측정 판 위의 장을 균일하게 만들면 가장자리 효과가 측정 판 밖으로 밀려난다. 그 밖에 판이 평행하지 않은 경우($1/d^2$의 평균이 커진다)나 간격을 실제보다 크게 잰 경우($\varepsilon_0 \propto d^2$)도 같은 방향의 오차를 준다.

**채점 포인트** ① 식 변형과 수치 ② 지수가 2인 변수의 기여를 2배로 ③ 오차의 방향과 원인의 연결 ④ 구체적 해결책

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 정전기학은 **쿨롱 법칙**과 **중첩 원리** 위에 선다. 연속 분포의 장은 분리 벡터 $\mathbf{r} - \mathbf{r}'$로 $\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\int\rho\,(\mathbf{r} - \mathbf{r}')/\lvert\mathbf{r} - \mathbf{r}'\rvert^3\,d\tau'$를 성분별로 적분하고, 먼 곳·가까운 곳 극한으로 점검한다.
- $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$. 델타 함수로 점·선·면 전하를 모두 부피 전하 밀도로 쓴다.
- 쿨롱 법칙의 역제곱 꼴에서 **가우스 법칙** $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, 지름 방향 꼴에서 $\nabla\times\mathbf{E} = 0$이 나온다. 적분형과 미분형은 발산·스토크스 정리로 오간다.
- $\nabla\times\mathbf{E} = 0$이므로 **전위** $V = -\int\mathbf{E}\cdot d\mathbf{l}$이 존재하고 $\mathbf{E} = -\nabla V$. 전하가 유한한 영역에 있으면 $V = \frac{1}{4\pi\varepsilon_0}\int\rho/\lvert\mathbf{r} - \mathbf{r}'\rvert\,d\tau'$.
- **푸아송 방정식** $\nabla^2V = -\rho/\varepsilon_0$, 전하가 없는 곳은 **라플라스 방정식** $\nabla^2V = 0$. 쿨롱 적분은 푸아송 방정식의 해이다.
- 면전하를 건너면 $\mathbf{E}_{\text{위}} - \mathbf{E}_{\text{아래}} = (\sigma/\varepsilon_0)\hat{\mathbf{n}}$: 법선 성분만 뛰고 접선 성분과 전위는 연속이다.
- 정전기 에너지 $W = \frac{1}{2}\sum q_iV_i = \frac{1}{2}\int\rho V\,d\tau = \frac{\varepsilon_0}{2}\int E^2\,d\tau$. 점전하의 합은 자체 에너지를 빼고, 장 에너지는 넣는다. 에너지는 중첩되지 않는다.
- 정전 평형 도체: 내부 $\mathbf{E} = 0$, $\rho = 0$, 전하는 표면에, 전체가 등전위, 바로 밖 $\mathbf{E} = (\sigma/\varepsilon_0)\hat{\mathbf{n}}$. 빈 공간 속 전하 $q$는 벽에 $-q$를 유도하고, 닫힌 도체는 빈 공간을 차폐한다.
- 표면 전하는 위아래 장의 평균으로 힘을 받아 **정전기 압력** $p = \sigma^2/2\varepsilon_0 = \frac{\varepsilon_0}{2}E^2$로 바깥쪽으로 당겨진다.
- **전기 용량** $C = Q/\Delta V$는 기하학적 양이며, 힘은 $F = -(\partial W/\partial x)_Q = +(\partial W/\partial x)_V$로 구한다.

| 주제 | 식 |
|---|---|
| 쿨롱 적분 | $\mathbf{E} = \dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\frac{\rho\,(\mathbf{r} - \mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert^3}d\tau'$, $V = \dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\frac{\rho}{\lvert\mathbf{r} - \mathbf{r}'\rvert}d\tau'$ |
| 점 원천 | $\nabla\cdot(\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$, $\nabla^2(1/r) = -4\pi\delta^3(\mathbf{r})$ |
| 장 방정식 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{E} = 0$, $\nabla^2V = -\rho/\varepsilon_0$ |
| 경계 조건 | $\mathbf{E}_{\text{위}} - \mathbf{E}_{\text{아래}} = (\sigma/\varepsilon_0)\hat{\mathbf{n}}$, $V$ 연속 |
| 에너지 | $W = \frac{1}{2}\int\rho V\,d\tau = \frac{\varepsilon_0}{2}\int E^2d\tau$, 균일한 구 $\frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0R}$ |
| 도체 | $\sigma = \varepsilon_0E = -\varepsilon_0\partial V/\partial n$, $p = \frac{\varepsilon_0}{2}E^2$ |
| 전기 용량 | 동심 구 $4\pi\varepsilon_0\frac{ab}{b - a}$, 동축 $\frac{2\pi\varepsilon_0L}{\ln(b/a)}$, $W = \frac{Q^2}{2C}$ |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 중첩 원리 | 여러 전하의 힘(장)은 각 전하가 혼자 줄 때의 벡터합이다 |
| 분리 벡터 | 원천점 $\mathbf{r}'$에서 관측점 $\mathbf{r}$을 향하는 벡터 $\mathbf{r} - \mathbf{r}'$ |
| 디랙 델타 함수 | 한 점 밖에서 0이고 적분이 1인 일반화된 함수. 점전하의 밀도 $q\,\delta^3(\mathbf{r} - \mathbf{r}_0)$ |
| 가우스 법칙 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ (적분형: 닫힌 곡면의 선속 $= Q_{\text{안}}/\varepsilon_0$) |
| 헬름홀츠 정리 | 벡터장은 발산·회전과 무한대의 경계 조건으로 정해진다 |
| 전위 | $\mathbf{E} = -\nabla V$를 만족하는 스칼라 함수. 기준점에 따라 상수만큼 다르다 |
| 푸아송 방정식 | $\nabla^2V = -\rho/\varepsilon_0$ |
| 라플라스 방정식 | 전하가 없는 곳의 $\nabla^2V = 0$ |
| 그린 함수 | 한 점 원천에 대한 응답. 정전기에서는 $1/(4\pi\varepsilon_0\lvert\mathbf{r} - \mathbf{r}'\rvert)$ |
| 공핍층 | p-n 접합에서 운반자가 사라지고 이온화된 불순물만 남은 영역 |
| 마델룽 상수 | 이온 결정의 정전기 에너지를 $e^2/4\pi\varepsilon_0d$ 단위로 나타낸 수(1차원 사슬 $2\ln2$) |
| 자체 에너지 | 한 전하 분포를 모으는 데 드는 정전기 에너지. 점전하에서는 발산한다 |
| 유도 전하 | 바깥 전하의 영향으로 도체 표면에 재배치된 전하 |
| 패러데이 상자 | 닫힌 도체 껍질이 안쪽 빈 공간을 바깥 정전기장으로부터 차폐하는 것 |
| 정전기 압력 | 도체 표면이 받는 단위 넓이당 바깥쪽 힘 $\frac{\varepsilon_0}{2}E^2$ |
| 전기 용량 | 두 도체의 $Q/\Delta V$. 모양과 배치만으로 정해진다 |

### 다음 단원으로

이 단원에서 정전기학의 문제는 "푸아송 방정식을 경계 조건과 함께 푸는 일"로 정리되었다. 그러나 실제 문제에서는 전하 분포를 미리 알지 못하는 경우가 많다. 접지된 도체판 옆에 점전하를 놓으면 판에 유도되는 전하는 장을 알아야 구할 수 있고, 장은 그 전하를 알아야 구할 수 있다. 다음 단원 「전위를 구하는 방법」에서는 라플라스 방정식의 해가 경계 조건으로 **유일하게** 정해진다는 정리를 세우고, 그 정리를 무기로 영상 전하법, 변수 분리법(푸리에 급수와 르장드르 다항식), 다중극 전개, 그리고 컴퓨터로 푸는 이완법까지 익힌다.
