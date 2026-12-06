# 전자기학 6. 전자기 유도와 맥스웰 방정식 — 변하는 장이 서로를 낳으며 전기역학이 완성되다
<!-- prev: emag-5, uphy-10 -->
<!-- next: emag-7 -->

> [!NOTE]
> **이 단원의 범위**
> - 옴 법칙의 장 표현 $\mathbf{J} = \sigma\mathbf{f}$, 기전력의 정의, 도체 속 자유 전하의 이완
> - 운동 기전력과 선속 규칙(움직이는 회로에 대한 증명과 적용 한계)
> - 패러데이 법칙의 적분형·미분형, 유도 전기장의 계산($-\partial\mathbf{B}/\partial t$ 를 원천으로, $-\partial\mathbf{A}/\partial t$ 로), 렌츠 법칙
> - 자체·상호 인덕턴스와 노이만 공식, 자기장의 에너지 $\frac{1}{2}\int\mathbf{A}\cdot\mathbf{J}\,d\tau = \frac{1}{2\mu_0}\int B^2\,d\tau$
> - 변위 전류와 앙페르–맥스웰 법칙(연속 방정식과의 모순을 푸는 항)
> - 맥스웰 방정식의 완성: 진공 속의 꼴, 물질 속의 꼴(분극 전류, $\mathbf{D}$·$\mathbf{H}$), 시간에 따라 변하는 장의 경계 조건
> - 준정적 근사와 회로: RL·RLC 과도 현상, 복소 임피던스, 결합 회로(변압기)

**학습 목표**

1. 옴 법칙을 $\mathbf{J} = \sigma(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 로 쓰고, 기전력을 $\oint\mathbf{f}\cdot d\mathbf{l}$ 로 정의하며, 도체 속 자유 전하가 $\varepsilon/\sigma$ 의 시간으로 사라지는 까닭을 유도할 수 있다.
2. 움직이는 회로에서 선속 규칙 $\mathcal{E} = -d\Phi/dt$ 를 로런츠 힘으로부터 증명하고, 선속 규칙을 쓸 수 없는 경우를 판별할 수 있다.
3. 패러데이 법칙을 미분형 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ 로 쓰고, 대칭성·앙페르 법칙과의 유비·벡터 퍼텐셜을 이용해 유도 전기장을 계산할 수 있다.
4. 노이만 공식으로 상호 인덕턴스의 대칭성 $M_{12} = M_{21}$ 을 보이고, 여러 배치의 인덕턴스를 선속 방법과 에너지 방법으로 구할 수 있다.
5. 연속 방정식과의 모순에서 변위 전류를 이끌어 내고, 물질 속 맥스웰 방정식과 시간에 따라 변하는 장의 경계 조건 네 가지를 유도할 수 있다.
6. 준정적 근사의 조건을 크기 어림으로 판단하고, RL·RLC 회로의 과도 응답과 결합 회로의 복소 임피던스를 계산할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 일반물리학의 패러데이 법칙·인덕턴스·변위 전류(적분형), 전자기학 1~5의 정적인 장과 경계 조건 |
| STEP 2. 기초 다지기 | 스토크스 정리와 움직이는 면의 선속 미분, 벡터 퍼텐셜과 선속, 복소 지수로 푸는 선형 미분방정식 |
| STEP 3. 핵심 개념 | 옴 법칙·기전력 → 운동 기전력·선속 규칙 → 패러데이 법칙·유도 전기장 → 인덕턴스·노이만 공식 → 자기 에너지 → 변위 전류 → 맥스웰 방정식(진공·물질) → 경계 조건 → 준정적 회로의 과도 현상 → 교류와 결합 회로 |
| STEP 4. 오개념 바로잡기 | "유도 전기장에도 전위가 있다", "선속 규칙은 언제나 성립한다", "$M_{12} \ne M_{21}$ 일 수 있다" 같은 착각 |
| STEP 5. 대학원·연구로 | 자기 홀극과 맥스웰 방정식의 대칭, 이상 자기유체역학의 선속 동결 |
| STEP 6. 생활·산업·진로 | 변압기와 무선 전력 전송, 유도 가열, 베타트론과 전류 센서, 지자기 유도 전류 |

---

## 🗺️ 단원 들어가기

전자기학 1~5에서 다룬 장은 모두 **시간에 따라 변하지 않았다.** 정지한 전하는 회전이 없는 전기장($\nabla\times\mathbf{E} = 0$)을, 일정한 전류는 발산이 없는 자기장($\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$)을 만들었고, 두 장은 서로 아무 상관이 없었다. 전기장과 자기장은 별개의 두 이론이었다.

1831년 패러데이(Faraday)는 자석을 코일에 넣고 빼는 순간에만 검류계 바늘이 움직인다는 것을 발견했다. **변하는 자기장이 전기장을 만든다.** 30여 년 뒤 맥스웰(Maxwell)은 앙페르 법칙이 전하 보존과 모순된다는 것을 알아채고 항 하나를 더했다. **변하는 전기장이 자기장을 만든다.** 이 두 발견으로 전기와 자기는 하나의 장, 전자기장이 되었고, 네 개의 미분방정식이 고전 전자기 현상 전체를 담게 되었다.

일반물리학 「전자기 유도와 전자기파」에서는 이 법칙들을 대칭성이 높은 배치에 적분형으로 적용했다. 이 단원에서는 같은 법칙을 **공간의 한 점에서 성립하는 미분형**으로 다시 쓰고, 그 결과를 끝까지 따라간다. 유도 전기장은 어떻게 계산하는가? 선속 규칙은 왜 성립하며 언제 무너지는가? 두 코일의 상호 인덕턴스는 왜 어느 쪽에서 재도 같은가? 자기 에너지는 어디에 저장되는가? 물질 속에서, 그리고 두 물질의 경계에서 맥스웰 방정식은 어떤 꼴인가? 그리고 이 모든 것이 언제 우리가 아는 '회로'로 줄어드는가?

```mermaid
flowchart LR
    A["옴 법칙과 기전력<br/>J = σf"] --> B["운동 기전력<br/>선속 규칙"]
    B --> C["패러데이 법칙<br/>∇×E = −∂B/∂t"]
    C --> D["유도 전기장의 계산<br/>E = −∂A/∂t"]
    C --> E["인덕턴스<br/>노이만 공식"]
    E --> F["자기장의 에너지<br/>B²/2μ₀"]
    C --> G["변위 전류<br/>앙페르–맥스웰 법칙"]
    G --> H["맥스웰 방정식<br/>진공·물질 속"]
    H --> I["경계 조건"]
    H --> J["준정적 근사<br/>RL·RLC·임피던스"]
    H --> K["다음 단원<br/>포인팅 정리"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전류·회로와 자기장」 | 전류 밀도, 옴 법칙의 미시적 모형($\sigma = ne^2\tau/m$), 기전력과 키르히호프 법칙, RC 회로 | 옴 법칙을 장의 식 $\mathbf{J} = \sigma\mathbf{f}$ 로, 기전력을 힘의 선적분으로 정의, 도체 속 전하의 이완 |
| 일반물리학 「전자기 유도와 전자기파」 | $\mathcal{E} = -d\Phi_B/dt$, 운동 기전력 $BLv$, 유도 전기장(대칭인 경우), 인덕턴스 $L = N\Phi/I$, $u_B = B^2/2\mu_0$, RLC 회로, 변위 전류(적분형) | 선속 규칙의 일반 증명과 한계, 미분형 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, 노이만 공식, 에너지를 장의 적분으로 유도, 미분형 앙페르–맥스웰 법칙 |
| 전자기학 1 「정전기학」 | $\nabla\times\mathbf{E} = 0$, 전위, 경계에서 $E_\parallel$ 연속·$E_\perp$ 가 $\sigma/\varepsilon_0$ 만큼 불연속 | 시간 변화가 있으면 $\nabla\times\mathbf{E} \ne 0$, 전위만으로는 $\mathbf{E}$ 를 쓸 수 없다($\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$) |
| 전자기학 3 「물질 속의 전기장」 | 편극 $\mathbf{P}$, 속박 전하, $\mathbf{D}$ 와 경계 조건 | 편극이 변하면 흐르는 **분극 전류** $\partial\mathbf{P}/\partial t$, 물질 속 앙페르–맥스웰 법칙 |
| 전자기학 4 「정자기학」 | 연속 방정식, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$, 벡터 퍼텐셜 $\mathbf{A}$ | 정자기 앙페르 법칙과 연속 방정식의 모순, 선속 $= \oint\mathbf{A}\cdot d\mathbf{l}$ 로 노이만 공식 유도 |
| 전자기학 5 「물질 속의 자기장」 | 자기화 $\mathbf{M}$, 속박 전류, 보조장 $\mathbf{H}$ 와 경계 조건 | 네 경계 조건을 시간에 따라 변하는 장으로 일반화, 선형 매질의 자기 에너지 $\frac{1}{2}\int\mathbf{B}\cdot\mathbf{H}\,d\tau$ |
| 수학 도구 3·4·6 | 스토크스 정리·발산 정리, 1·2계 선형 미분방정식, 위상자와 복소 임피던스 | 적분형 ↔ 미분형 변환, 회로의 과도 응답, 결합 회로의 반사 임피던스 |

> [!NOTE]
> 이 단원에서는 기전력을 $\mathcal{E}$ 로 쓴다. 그리스 문자 $\varepsilon$ 은 유전율($\varepsilon_0$, $\varepsilon$)에 쓰기 때문이다. 자기 선속은 $\Phi$(필요하면 $\Phi_B$), 전기 선속은 $\Phi_E$ 로 쓴다.

### 준비 운동 (사전 진단)

**Q1.** 반지름 $R$ 인 긴 솔레노이드 속 균일한 자기장이 $dB/dt$ 로 변한다. 솔레노이드 **바깥** $s > R$ 에서 유도 전기장의 세기는 얼마인가? 그곳의 자기장은 0인데 왜 전기장이 있는가?

**Q2.** 정전기학의 전기장에 대해 $\oint\mathbf{E}\cdot d\mathbf{l} = 0$ 이다. 이것이 유도 전기장에도 성립한다면 발전기는 왜 작동할 수 없는가?

**Q3.** $\nabla\cdot(\nabla\times\mathbf{F}) = 0$ 은 모든 벡터장에 대해 성립한다. 정자기학의 $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ 의 양변에 발산을 취하면 $\mathbf{J}$ 에 대해 무엇을 요구하는가? 충전 중인 축전기에서 이 요구는 맞는가?

**Q4.** 자체 인덕턴스 $L = 2.0\ \mathrm{mH}$ 인 코일에 $3.0\ \mathrm{A}$ 가 흐른다. 저장된 자기 에너지는?

<details>
<summary>정답 및 해설</summary>

**Q1.** $E\cdot2\pi s = \pi R^2\,\lvert dB/dt\rvert$ 에서 $E = \dfrac{R^2}{2s}\left\lvert\dfrac{dB}{dt}\right\rvert$. 유도 전기장을 정하는 것은 그 점의 $\mathbf{B}$ 가 아니라 경로가 감싼 선속의 변화이다. 미분형으로 보면 바깥에서 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t = 0$ 이지만, 회전이 0인 장도 원천(여기서는 안쪽의 $\partial\mathbf{B}/\partial t$)이 다른 곳에 있으면 0이 아닐 수 있다. 정자기학에서 도선 바깥의 $\mathbf{B}$ 와 같은 구조이다(STEP 3 ③).

**Q2.** 기전력은 회로를 한 바퀴 돌며 단위 전하가 받는 일이다. 이 일이 언제나 0이라면 전하를 회로 둘레로 계속 밀어 줄 수 없다. 패러데이 법칙은 $\oint\mathbf{E}\cdot d\mathbf{l} = -d\Phi/dt \ne 0$ 이라는 것, 곧 유도 전기장이 보존장이 아니라는 것을 말한다.

**Q3.** $\nabla\cdot\mathbf{J} = 0$. 정상 전류에서는 맞지만 충전 중인 축전기 판에서는 전하가 쌓이므로 연속 방정식 $\nabla\cdot\mathbf{J} = -\partial\rho/\partial t \ne 0$ 이다. 이 모순을 푸는 것이 변위 전류이다(STEP 3 ⑥).

**Q4.** $W = \frac{1}{2}LI^2 = \frac{1}{2}(2.0\times10^{-3})(3.0)^2 = 9.0\times10^{-3}\ \mathrm{J}$.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 스토크스 정리와 움직이는 면의 선속

수학 도구 3 「스토크스 정리」에서 익힌 대로, 닫힌 곡선 $\mathcal{P}$ 를 경계로 하는 아무 면 $\mathcal{S}$ 에 대해

$$
\oint_\mathcal{P}\mathbf{F}\cdot d\mathbf{l} = \int_\mathcal{S}(\nabla\times\mathbf{F})\cdot d\mathbf{a}
$$

이다. 면과 경로의 방향은 오른손 규칙으로 묶는다(네 손가락이 경로를 따라 돌면 엄지가 $d\mathbf{a}$ 방향). 이 단원에서 적분형 법칙을 미분형으로 바꿀 때마다 이 정리를 쓴다. "경로가 같으면 어떤 면을 골라도 결과가 같다"는 사실은 $\nabla\cdot(\nabla\times\mathbf{F}) = 0$ 과 같은 말이다. 두 면을 합치면 닫힌 면이 되고, 발산 정리로 그 위의 선속은 $\int\nabla\cdot(\nabla\times\mathbf{F})\,d\tau = 0$ 이기 때문이다.

선속 $\Phi = \int_\mathcal{S}\mathbf{B}\cdot d\mathbf{a}$ 가 시간에 따라 변하는 길은 두 가지이다. **장이 변하거나**, **면(경로)이 움직이거나**. 둘을 합친 결과가 다음 식이다(경로의 각 점이 속도 $\mathbf{v}$ 로 움직이고, $\nabla\cdot\mathbf{B} = 0$ 인 경우).

$$
\frac{d\Phi}{dt} = \int_\mathcal{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{a} - \oint_\mathcal{P}(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}
$$

둘째 항은 STEP 3 ②에서 유도한다. 식의 뜻은 간단하다. 경로가 움직이면 시간 $dt$ 동안 경로가 쓸고 지나간 띠 모양의 면만큼 선속이 더해진다.

**예제 0** 균일한 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$(일정) 속에서 $xy$ 평면의 직사각형 회로 한 변(길이 $h$)이 $+x$ 방향으로 속력 $v$ 로 움직인다. 위 식의 둘째 항으로 $d\Phi/dt$ 를 구하라. 회로는 위에서 볼 때 시계 반대 방향으로 돈다.

**풀이** 움직이는 변은 오른쪽 변이고 시계 반대 방향 경로에서 $d\mathbf{l} = +\hat{\mathbf{y}}\,dl$ 이다. $\mathbf{v}\times\mathbf{B} = vB(\hat{\mathbf{x}}\times\hat{\mathbf{z}}) = -vB\hat{\mathbf{y}}$ 이므로 $\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l} = -vBh$, 따라서 $d\Phi/dt = +Bhv$. 넓이가 $hv$ 의 비율로 늘어나니 당연한 결과이다.

### 디딤돌 2. 벡터 퍼텐셜과 선속

전자기학 4에서 $\nabla\cdot\mathbf{B} = 0$ 이므로 $\mathbf{B} = \nabla\times\mathbf{A}$ 로 쓸 수 있었다. 스토크스 정리를 쓰면 선속은 경계를 따라 $\mathbf{A}$ 를 한 바퀴 적분한 것이다.

$$
\Phi = \int_\mathcal{S}(\nabla\times\mathbf{A})\cdot d\mathbf{a} = \oint_\mathcal{P}\mathbf{A}\cdot d\mathbf{l}
$$

**면이 필요 없다**는 점이 중요하다. 노이만 공식(STEP 3 ④)과 자기 에너지의 $\frac{1}{2}\oint\mathbf{A}\cdot I\,d\mathbf{l}$ 표현(⑤)이 이 식에서 나온다. 쿨롱 게이지($\nabla\cdot\mathbf{A} = 0$)에서 전류 분포가 만드는 벡터 퍼텐셜은

$$
\begin{aligned}
\mathbf{A}(\mathbf{r}) &= \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert}\,d\tau' \\
\mathbf{A}(\mathbf{r}) &= \frac{\mu_0 I}{4\pi}\oint\frac{d\mathbf{l}'}{\lvert\mathbf{r} - \mathbf{r}'\rvert}\quad(\text{가는 도선})
\end{aligned}
$$

이다.

**예제 0′** 반지름 $R$ 인 긴 솔레노이드 속 자기장이 $B\hat{\mathbf{z}}$ 이다. 축에서 $s$ 떨어진 곳의 $\mathbf{A}$ 를 대칭성과 $\Phi = \oint\mathbf{A}\cdot d\mathbf{l}$ 로 구하라.

**풀이** 대칭성으로 $\mathbf{A} = A(s)\hat{\boldsymbol{\phi}}$ 이다. 반지름 $s$ 인 원에 대해 $A\cdot2\pi s = \Phi(s)$ 이므로 안($s < R$)에서 $A = Bs/2$, 밖($s > R$)에서 $A = BR^2/2s$. 밖에서 $\mathbf{B} = 0$ 이지만 $\mathbf{A} \ne 0$ 이다. STEP 1 준비 운동 Q1의 유도 전기장과 **꼴이 똑같다**는 데 주목하자. 그 까닭이 STEP 3 ③의 $\mathbf{E} = -\partial\mathbf{A}/\partial t$ 이다.

### 디딤돌 3. 복소 지수로 푸는 선형 미분방정식

수학 도구 4 「상수 계수 2계 선형 동차 방정식」과 수학 도구 6 「진동의 복소 표현」의 결과를 회로에 쓸 수 있게 정리해 두자.

| 방정식 | 해 | 회로에서 |
|---|---|---|
| $\dot{x} + x/\tau = 0$ | $x = x_0e^{-t/\tau}$ | RL 회로의 전류($\tau = L/R$), 도체 속 전하($\tau = \varepsilon/\sigma$) |
| $\ddot{x} + 2\gamma\dot{x} + \omega_0^2x = 0$ | $\gamma < \omega_0$: $x = Ae^{-\gamma t}\cos(\omega_\mathrm{d}t + \delta)$, $\omega_\mathrm{d} = \sqrt{\omega_0^2 - \gamma^2}$ | RLC 회로의 전하($\gamma = R/2L$, $\omega_0 = 1/\sqrt{LC}$) |
| 위와 같고 구동항 $\mathrm{Re}(F_0e^{i\omega t})$ | 정상 상태 $x = \mathrm{Re}(\tilde{x}e^{i\omega t})$, $\tilde{x} = \dfrac{F_0}{\omega_0^2 - \omega^2 + 2i\gamma\omega}$ | 교류 응답, 임피던스 |

시간 의존을 $e^{i\omega t}$ 로 두면 $d/dt \to i\omega$ 가 되어 미분방정식이 대수 방정식이 된다. 이 단원은 수학 도구 6, 일반물리학 「전자기 유도와 전자기파」와 같이 $e^{i\omega t}$ 를 쓰고(임피던스 $Z_L = i\omega L$), 허수 단위는 $i$ 로 쓴다(전기공학에서는 $j$ 를 쓴다). (전자기파를 다루는 「전자기파」에서는 물리학 관례인 $e^{-i\omega t}$ 를 쓰는 경우가 많다. 두 관례는 $i \to -i$ 로 바뀔 뿐 물리량은 같다.)

**예제 0″** $\ddot{q} + 2\gamma\dot{q} + \omega_0^2 q = 0$ 에서 $\gamma = 0.10\,\omega_0$ 이다. 한 주기가 지날 때 진폭과 에너지는 각각 몇 배가 되는가?

**풀이** 주기 $T = 2\pi/\omega_\mathrm{d}$, $\omega_\mathrm{d} = \omega_0\sqrt{1 - 0.01} = 0.995\,\omega_0$. 진폭은 $e^{-\gamma T} = e^{-2\pi(0.10)/0.995} = e^{-0.6315} \approx 0.53$ 배, 에너지는 진폭의 제곱에 비례하므로 $e^{-2\gamma T} \approx 0.28$ 배이다. 이 수치는 STEP 3 ⑨의 예제 15에서 다시 나온다.

---

## STEP 3. 📘 핵심 개념

### ① 옴 법칙과 기전력

#### 옴 법칙을 장으로 쓰기

전류 밀도 $\mathbf{J}$ 는 전하가 받는 단위 전하당 힘 $\mathbf{f}$ 에 비례한다는 것이 대부분의 도체에서 실험적으로 잘 맞는다.

$$
\mathbf{J} = \sigma\mathbf{f} = \sigma(\mathbf{E} + \mathbf{v}\times\mathbf{B})
$$

$\sigma$ 는 **전기 전도도**(conductivity), 그 역수 $\rho_r = 1/\sigma$ 는 비저항이다(전하 밀도 $\rho$ 와 섞이지 않게 아래 첨자를 붙인다). 도체 속 전하의 유동 속도는 매우 작으므로(구리에서 $\mathrm{mm/s}$ 이하) 정지한 도체에서는 $\mathbf{v}\times\mathbf{B}$ 항을 무시하고 $\mathbf{J} = \sigma\mathbf{E}$ 로 쓴다. 이것이 미시적 꼴의 **옴 법칙**이다. 일반물리학 「전류·회로와 자기장」의 드루데 모형 $\sigma = ne^2\tau/m$ 이 이 비례 관계의 근거였다.

정전기학에서는 "도체 속 전기장은 0"이었다. 지금은 도선 속에 $\mathbf{E} = \mathbf{J}/\sigma$ 가 있다. 모순이 아니다. 정전기 평형은 전류가 없는 상태이고, 전류가 흐르는 도체는 평형이 아니다. 다만 구리처럼 $\sigma$ 가 매우 크면 큰 전류에도 $\mathbf{E}$ 는 작다(문제 2).

#### 도체 속 자유 전하는 왜 표면으로 가는가

옴 법칙을 따르는 균일한 도체($\sigma$, $\varepsilon$ 일정) 내부에 자유 전하 밀도 $\rho_f$ 가 있다고 하자. 연속 방정식 $\nabla\cdot\mathbf{J}_f = -\partial\rho_f/\partial t$ 와 가우스 법칙 $\nabla\cdot\mathbf{D} = \rho_f$($\mathbf{D} = \varepsilon\mathbf{E}$)를 함께 쓰면

$$
\begin{aligned}
\frac{\partial\rho_f}{\partial t} &= -\nabla\cdot(\sigma\mathbf{E}) = -\frac{\sigma}{\varepsilon}\nabla\cdot\mathbf{D} = -\frac{\sigma}{\varepsilon}\rho_f \\
\rho_f(t) &= \rho_f(0)\,e^{-t/\tau_\mathrm{c}}, \qquad \tau_\mathrm{c} = \frac{\varepsilon}{\sigma}
\end{aligned}
$$

내부 전하는 지수적으로 사라지고 표면에 모인다. 구리($\sigma = 5.96\times10^7\ \mathrm{S/m}$)에 $\varepsilon \approx \varepsilon_0$ 을 넣으면 $\tau_\mathrm{c} \approx 1.5\times10^{-19}\ \mathrm{s}$ 이다. 이 값은 전자의 평균 충돌 시간(약 $2.5\times10^{-14}\ \mathrm{s}$)보다 훨씬 짧아서 옴 법칙의 전제(충돌이 충분히 잦다)가 깨지므로 실제 이완은 충돌 시간 정도로 일어나지만, "좋은 도체의 내부 전하는 사실상 즉시 사라진다"는 결론은 그대로이다. 순수한 물이나 절연체에서는 $\tau_\mathrm{c}$ 가 마이크로초에서 수 시간에 이른다.

#### 기전력 — 회로를 도는 힘의 일

회로에서 전하를 밀어 주는 힘은 두 가지이다. 전지·발전기 같은 **원천의 힘** $\mathbf{f}_s$(화학적·역학적·자기적)와, 회로 곳곳에 쌓인 전하가 만드는 정전기장 $\mathbf{E}$ 이다. 단위 전하당 힘을 회로 한 바퀴에 대해 선적분한 것을 **기전력**(electromotive force)이라 한다.

$$
\mathcal{E} = \oint\mathbf{f}\cdot d\mathbf{l} = \oint\mathbf{f}_s\cdot d\mathbf{l} \qquad \left(\oint\mathbf{E}_\text{정전}\cdot d\mathbf{l} = 0\right)
$$

정전기장은 한 바퀴 일이 0이므로 기전력에 기여하지 않는다. 그 역할은 **전류를 고르게 하는 것**이다. 회로의 어느 부분에 전하가 쌓이면 그 전하의 장이 앞쪽은 늦추고 뒤쪽은 밀어, 정상 상태에서는 회로 어디서나 같은 전류가 흐르게 된다. 이상적인 전지(내부 저항 0) 안에서는 알짜 힘이 0이므로 $\mathbf{f}_s = -\mathbf{E}$ 이고, 두 극의 전위차가 기전력과 같다. 이름과 달리 기전력은 힘이 아니라 **단위 전하당 일**(단위 V)이다.

<!-- 그림 요청: 전지와 저항으로 된 닫힌 회로에서 두 종류의 힘. 직사각형 회로: 왼쪽 변에 전지(+극 위), 오른쪽 변에 저항, 위아래 변은 도선. 회로를 따라 단위 전하당 힘을 두 색 화살표로 표시: (1) 원천의 힘 f_s 는 전지 내부에만 있고 −극에서 +극 방향(위쪽), (2) 정전기장 E 는 전지 내부에서는 f_s 와 반대(아래쪽)로 같은 크기, 저항 속에서는 전류 방향(아래쪽)으로 크게, 도선 속에서는 아주 작게. 도선 표면 곳곳에 쌓인 표면 전하를 + 와 − 기호로(+극 쪽 도선에 +, −극 쪽 도선에 −, 저항 양 끝에서 밀도가 가장 크게) 그린다. 이름표 "∮E·dl = 0", "∮f_s·dl = 𝓔". -->

#### 예제 1 — 동축 케이블의 누설 저항과 $RC = \varepsilon/\sigma$

안쪽 도체 반지름 $a = 0.50\ \mathrm{mm}$, 바깥 도체 안쪽 반지름 $b = 2.0\ \mathrm{mm}$, 길이 $\ell = 100\ \mathrm{m}$ 인 동축 케이블의 두 도체 사이를 유전 상수 $\varepsilon_r = 2.25$, 전도도 $\sigma = 1.0\times10^{-12}\ \mathrm{S/m}$ 인 절연체가 채우고 있다(값은 계산을 위한 설정이다). (1) 두 도체 사이의 누설 저항, (2) 전기 용량을 구하고, (3) $RC$ 가 배치와 상관없이 $\varepsilon/\sigma$ 임을 보여라.

**풀이**
(1) 안쪽 도체에서 바깥으로 전류 $I$ 가 지름 방향으로 퍼진다. 반지름 $s$ 에서 $J = I/(2\pi s\ell)$, $E = J/\sigma$ 이므로

$$
\begin{aligned}
V &= \int_a^b\frac{I}{2\pi\sigma\ell s}\,ds = \frac{I\ln(b/a)}{2\pi\sigma\ell} \\
R &= \frac{\ln(b/a)}{2\pi\sigma\ell}
\end{aligned}
$$

$R = \dfrac{\ln 4}{2\pi(1.0\times10^{-12})(100)} = 2.2\times10^9\ \Omega$.
(2) 전자기학 1에서와 같이 $C = \dfrac{2\pi\varepsilon\ell}{\ln(b/a)} = \dfrac{2\pi(2.25)(8.854\times10^{-12})(100)}{1.386} = 9.0\times10^{-9}\ \mathrm{F}$.
(3) $RC = \varepsilon/\sigma = (2.25)(8.854\times10^{-12})/(1.0\times10^{-12}) = 19.9\ \mathrm{s}$. 일반적으로 두 전극 사이에서 $I = \oint\sigma\mathbf{E}\cdot d\mathbf{a}$, $Q = \oint\varepsilon\mathbf{E}\cdot d\mathbf{a}$ 이고 두 적분은 같은 면 위의 같은 $\mathbf{E}$ 에 대한 것이므로 $Q/I = \varepsilon/\sigma$ 이다. 따라서 $RC = (V/I)(Q/V) = \varepsilon/\sigma$ 는 모양에 무관하다.
- 점검: 충전한 케이블을 떼어 두면 전하가 약 20 s 의 시간 상수로 새어 나간다. 이것은 위에서 구한 $\tau_\mathrm{c} = \varepsilon/\sigma$ 와 같은 양이다. 내부 전하의 이완과 축전기의 방전이 같은 물리라는 뜻이다.

> [!TIP]
> 전도와 전기 용량 문제는 같은 수학이다. 정전기 문제의 $\varepsilon$ 을 $\sigma$ 로, $Q$ 를 $I$ 로 바꾸면 저항 문제가 된다. 땅에 박은 접지 전극의 저항, 뇌파 전극의 저항을 구할 때 이 유비를 쓴다.

#### ✔ 바로 확인

1. (O/X) 기전력은 단위 전하가 받는 힘이므로 단위가 N/C 이다.
2. 빈칸: 균일한 옴 도체 내부의 자유 전하는 시간 상수 (    )로 지수적으로 줄어든다.
3. 전류가 흐르는 도선 속에 전기장이 있다. 정전기학의 "도체 속 $\mathbf{E} = 0$"과 모순되지 않는 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 기전력은 회로 한 바퀴에 대한 단위 전하당 **일**이며 단위는 V 이다.
2. $\varepsilon/\sigma$
3. $\mathbf{E} = 0$ 은 전류가 없는 정전기 평형의 조건이고, 전류가 흐르는 도체는 평형 상태가 아니므로 $\mathbf{E} = \mathbf{J}/\sigma$ 가 있어야 한다.

</details>

### ② 운동 기전력과 선속 규칙

#### 자기력은 일을 하지 않는데 기전력은 어디서 오는가

균일한 자기장 속에서 도체 막대가 레일 위를 움직이면 막대 속 전하가 로런츠 힘 $q\mathbf{v}\times\mathbf{B}$ 를 받아 기전력 $\mathcal{E} = Bhv$ 가 생긴다(일반물리학 「전자기 유도와 전자기파」). 그런데 자기력은 언제나 속도에 수직이어서 일을 하지 않는다. 그렇다면 전하를 회로 둘레로 미는 일은 누가 하는가?

전류가 흐르기 시작하면 전하의 속도는 막대의 속도 $\mathbf{v}$ 와 막대를 따라 흐르는 유동 속도 $\mathbf{u}$ 의 합 $\mathbf{w} = \mathbf{v} + \mathbf{u}$ 이다. 자기력 $q\mathbf{w}\times\mathbf{B}$ 는 $\mathbf{w}$ 에 수직이므로 비스듬하다. 막대 방향 성분 $qvB$ 가 전하를 막대를 따라 밀고, 동시에 막대 방향과 수직인 성분 $quB$ 가 막대의 운동을 거스른다. 막대를 등속으로 끌기 위해 외부에서 가하는 힘이 바로 이 저항을 이긴다. 결국 **일을 하는 것은 막대를 끄는 손**이고, 자기력은 그 일을 막대 방향에서 회로 방향으로 '돌려 주는' 역할만 한다. 단위 전하당 일을 계산하면 손이 한 일이 정확히 $\mathcal{E}$ 이다.

<!-- 그림 요청: 운동 기전력에서 힘의 분해. xy 평면, 종이를 뚫고 나오는 균일 자기장 B(점 기호 ⊙ 격자). 레일 사이의 수직(y 방향) 막대가 +x 방향 속도 v 로 움직인다. 막대 속 양전하 한 개에 대해 막대의 속도 v(+x), 막대를 따라 흐르는 유동 속도 u(−y, 유도 전류 방향), 합속도 w = v + u(오른쪽 아래 대각선) 화살표를 그린다. 자기력 F = qw×B 를 w 에 수직인 화살표(왼쪽 아래 방향)로 그리고, 이를 −y 방향 성분 qvB(전류를 미는 성분)와 −x 방향 성분 quB(막대의 운동을 거스르는 성분)로 분해해 점선으로 나타낸다. 막대를 +x 로 끄는 외력(단위 전하당 uB) 화살표를 함께 그린다. 이름표: "자기력은 w 에 수직 → 알짜 일 0", "손이 한 일 = 전하가 회로를 돌며 받은 일". -->

#### 선속 규칙의 증명

모양과 위치가 시간에 따라 변하는 임의의 회로가 **시간에 따라 변하지 않는** 자기장 속에서 움직인다고 하자. 회로의 각 점은 속도 $\mathbf{v}$ 로 움직인다. 시간 $dt$ 동안 회로의 선소 $d\mathbf{l}$ 은 넓이 $d\mathbf{a} = (\mathbf{v}\,dt)\times d\mathbf{l}$ 인 작은 평행사변형을 쓸고 지나가고, 이 띠를 지나는 선속만큼 회로의 선속이 늘어난다.

$$
\begin{aligned}
d\Phi &= \oint\mathbf{B}\cdot(\mathbf{v}\,dt\times d\mathbf{l}) \\
\frac{d\Phi}{dt} &= \oint\mathbf{B}\cdot(\mathbf{v}\times d\mathbf{l}) = -\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}
\end{aligned}
$$

둘째 줄에서 스칼라 삼중곱의 순환 $\mathbf{B}\cdot(\mathbf{v}\times d\mathbf{l}) = d\mathbf{l}\cdot(\mathbf{B}\times\mathbf{v})$ 를 썼다. 띠의 방향 $\mathbf{v}\,dt\times d\mathbf{l}$ 은 회로 면의 방향(오른손 규칙)과 맞게 잡힌다. 예제 0의 오른쪽 변에서는 $\hat{\mathbf{x}}\times\hat{\mathbf{y}} = +\hat{\mathbf{z}}$ 로, 넓이가 느는 쪽이다. (처음 면과 나중 면, 그리고 띠가 닫힌 면을 이루고 그 위의 선속이 $\nabla\cdot\mathbf{B} = 0$ 때문에 0이라는 것이 이 계산의 근거이다.) 한편 회로를 따라 단위 전하가 받는 자기력의 일, 곧 운동 기전력은 $\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}$ 이다. 따라서

$$
\mathcal{E} = -\frac{d\Phi}{dt}
$$

이것이 **선속 규칙**(flux rule)이다. 여기서 쓴 것은 로런츠 힘뿐이다. 자기장이 일정한 한, 선속 규칙은 새로운 법칙이 아니라 로런츠 힘의 결과이다. (전류가 흐를 때 전하의 속도는 $\mathbf{v} + \mathbf{u}$ 이지만 $\mathbf{u}$ 는 $d\mathbf{l}$ 에 나란하므로 $(\mathbf{u}\times\mathbf{B})\cdot d\mathbf{l} = 0$ 이 되어 결과에 기여하지 않는다.)

#### 예제 2 — 패러데이 원판 발전기

반지름 $a = 0.15\ \mathrm{m}$ 인 구리 원판이 원판에 수직인 균일한 자기장 $B = 0.50\ \mathrm{T}$ 속에서 축을 중심으로 매초 50회 돈다. 축과 원판 가장자리에 미끄럼 접점(브러시)을 대어 외부 회로를 연결했다. (1) 기전력, (2) 회로 전체 저항이 $0.010\ \Omega$ 일 때 전류와 원판을 돌리는 데 필요한 토크를 구하라.

**풀이**
(1) 원판에서 축과 가장자리 사이의 지름 방향 선을 따라 $\lvert\mathbf{v}\times\mathbf{B}\rvert = \omega sB$ 이므로

$$
\begin{aligned}
\mathcal{E} &= \int_0^a\omega Bs\,ds = \frac{1}{2}\omega Ba^2 \\
&= \tfrac{1}{2}(314.2)(0.50)(0.15)^2 = 1.77\ \mathrm{V}
\end{aligned}
$$

(2) $I = 1.77/0.010 = 177\ \mathrm{A}$. 전류가 지름 방향으로 흐르면 반지름 $s$ 의 선소 $ds$ 가 받는 힘 $IB\,ds$ 가 회전 반대 방향 토크 $IBs\,ds$ 를 만든다. $\tau = \int_0^a IBs\,ds = \frac{1}{2}IBa^2 = 0.99\ \mathrm{N\cdot m}$. 점검: $\tau\omega = 0.99\times314.2 = 312\ \mathrm{W} = \mathcal{E}I$. 기계적 일률이 전기적 일률과 같다.
- 의미: 이런 **단극 발전기**(homopolar generator)는 전압은 낮지만 매우 큰 전류를 낼 수 있다.

<!-- 그림 요청: 패러데이 원판 발전기. 비스듬한 투시도로 수평 구리 원판(반지름 a)과 수직 회전축, 원판에 수직인 위쪽 방향 균일 자기장 B(여러 개의 평행 화살표), 각속도 ω(축 둘레 회전 화살표, 위에서 볼 때 시계 반대 방향 — 이때 v×B 는 바깥쪽). 축에 닿는 브러시와 원판 가장자리에 닿는 브러시를 외부 저항 R 로 연결한다. 원판 위 반지름 방향 선(축 → 가장자리)을 따라 전류 I 화살표와, 반지름 s 위치의 전하가 받는 v×B(지름 방향) 화살표를 하나 그린다. 이름표 "𝓔 = ½ωBa²". -->

> [!WARNING]
> **선속 규칙을 쓸 수 없는 경우** 패러데이 원판에서 '회로'를 어떻게 잡아야 선속이 변하는가? 원판의 전류 경로는 원판에 고정되어 돌지 않고 늘 축과 브러시를 잇는 선 근처를 지나며, 그 경로가 감싼 선속은 변하지 않는다. 그런데도 기전력은 있다. 반대로 두 도체판을 맞대고 접점만 바꾸어 회로가 감싼 선속을 갑자기 바꾸어도 물질이 움직이지 않으면 기전력은 생기지 않는다. 회로를 이루는 **물질**이 어떻게 움직이는지 분명하지 않을 때(미끄럼 접점, 넓은 도체판) 선속 규칙은 애매하거나 틀린다. 그때는 언제나 성립하는 두 식 — 로런츠 힘 $\mathbf{f} = \mathbf{E} + \mathbf{v}\times\mathbf{B}$ 와 패러데이 법칙 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ — 로 돌아가 물질의 각 부분이 받는 힘을 적분한다.

#### 예제 3 — 균일하지 않은 장 속의 고리

$\mathbf{B} = kx\,\hat{\mathbf{z}}$($k = 2.0\ \mathrm{T/m}$, 시간에 일정)인 영역에서 변의 길이가 $h = 0.10\ \mathrm{m}$($y$ 방향), $w = 0.050\ \mathrm{m}$($x$ 방향)인 직사각형 고리가 $+x$ 방향으로 $v = 3.0\ \mathrm{m/s}$ 로 움직인다. 기전력을 (1) 로런츠 힘으로, (2) 선속 규칙으로 구하라.

**풀이**
(1) 위아래 변에서는 $\mathbf{v}\times\mathbf{B}$ 가 변에 수직이라 기여가 없다. 앞변($x + w$)과 뒷변($x$)의 기여가 반대 방향이므로 $\mathcal{E} = vh[B(x + w) - B(x)] = vhkw = (3.0)(0.10)(2.0)(0.050) = 0.030\ \mathrm{V}$.
(2) $\Phi = h\int_x^{x+w}kx'\,dx' = hk\left(wx + \frac{w^2}{2}\right)$, $\dfrac{d\Phi}{dt} = hkwv$. 같은 값이다. 장이 센 쪽 변이 더 큰 기전력을 만들어 그 차이가 남는다. 균일한 장에서 평행 이동하면 두 변의 기여가 상쇄되어 기전력이 0이다.

#### ✔ 바로 확인

1. (O/X) 운동 기전력에서 전하를 회로 둘레로 미는 일은 자기력이 한다.
2. 선속 규칙의 증명에서 쓴 두 가지는 로런츠 힘과 (    )이다.
3. 예제 2의 원판을 매초 100회 돌리면 기전력은 몇 V 인가?

<details>
<summary>정답</summary>

1. X — 자기력은 알짜 일을 하지 않는다. 막대(원판)를 움직이는 외력이 일을 하고 자기력은 그 방향을 바꾸어 줄 뿐이다.
2. $\nabla\cdot\mathbf{B} = 0$ (닫힌 면을 지나는 자기 선속은 0)
3. $\mathcal{E} \propto \omega$ 이므로 $3.53\ \mathrm{V}$.

</details>

### ③ 패러데이 법칙과 유도 전기장

#### 적분형에서 미분형으로

자석을 움직이든 코일을 움직이든 상대 운동이 같으면 같은 기전력이 생긴다. 패러데이는 회로가 정지하고 **자기장이 변할 때**에도 기전력이 $-d\Phi/dt$ 라는 것을 실험으로 확인했다. 이때 정지한 전하에는 자기력이 작용하지 않으므로, 전하를 미는 것은 전기장이어야 한다.

$$
\begin{aligned}
\oint_\mathcal{P}\mathbf{E}\cdot d\mathbf{l} &= -\frac{d}{dt}\int_\mathcal{S}\mathbf{B}\cdot d\mathbf{a} \\
&= -\int_\mathcal{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{a}
\end{aligned}
$$

(경로와 면이 고정되어 있으므로 시간 미분을 적분 안으로 넣었다.) 왼쪽에 스토크스 정리를 쓰면 모든 면 $\mathcal{S}$ 에 대해 $\int(\nabla\times\mathbf{E} + \partial\mathbf{B}/\partial t)\cdot d\mathbf{a} = 0$ 이고, 면이 임의이므로 피적분 함수가 0이다.

$$
\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}
$$

이것이 미분형 **패러데이 법칙**이다. 정전기의 $\nabla\times\mathbf{E} = 0$ 은 이 식에서 $\partial\mathbf{B}/\partial t = 0$ 인 특수한 경우이다.

> [!IMPORTANT]
> **하나의 법칙, 두 개의 원인** 움직이는 회로의 기전력(②)은 로런츠 힘에서, 정지한 회로의 기전력은 유도 전기장에서 나온다. 둘이 같은 식 $\mathcal{E} = -d\Phi/dt$ 로 묶이는 것은 우연처럼 보였고, 아인슈타인은 이 '비대칭'을 특수 상대성 이론의 출발점으로 삼았다. 한 관찰자에게 자기력인 것이 다른 관찰자에게는 전기력이다. 이 이야기는 「전기역학과 상대성 이론」에서 완성된다. 두 경우를 함께 쓰면, 움직이는 회로가 변하는 장 속에 있을 때 $\mathcal{E} = \oint(\mathbf{E} + \mathbf{v}\times\mathbf{B})\cdot d\mathbf{l} = -d\Phi/dt$ 이다(STEP 2 디딤돌 1의 식과 패러데이 법칙을 합친 결과).

#### 렌츠 법칙 — 부호가 말하는 것

음의 부호는 유도 전류가 **선속의 변화를 방해하는 방향**으로 흐른다는 뜻이다(**렌츠 법칙**, Lenz's law). 부호가 반대라면 선속이 조금만 늘어도 유도 전류가 선속을 더 늘리고, 그것이 다시 전류를 키워 에너지가 저절로 불어날 것이다. 렌츠 법칙은 에너지 보존과 안정성의 요구이다. 저항이 0인 초전도 고리에서는 이 '방해'가 완벽해서, 고리를 지나는 선속이 일정하게 유지된다($\mathcal{E} = IR = 0 \Rightarrow d\Phi/dt = 0$). 문제 18에서 이 성질로 초전도 고리와 자석 사이의 반발력을 계산한다.

#### 유도 전기장의 계산 ① — 앙페르 법칙과의 유비

전하가 없는 곳에서 유도 전기장은 다음 두 식을 만족한다.

$$
\nabla\cdot\mathbf{E} = 0, \qquad \nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}
$$

이것은 정자기학의 $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ 와 **수학적으로 같은 꼴**이다. $\mu_0\mathbf{J}$ 자리에 $-\partial\mathbf{B}/\partial t$ 를 놓으면 된다. 그러므로 정자기학에서 쓴 기법을 모두 그대로 쓸 수 있다.

| 정자기학 | 유도 전기장 |
|---|---|
| 원천: $\mu_0\mathbf{J}$ | 원천: $-\partial\mathbf{B}/\partial t$ |
| 앙페르 고리: $\oint\mathbf{B}\cdot d\mathbf{l} = \mu_0I_\text{안}$ | 패러데이 고리: $\oint\mathbf{E}\cdot d\mathbf{l} = -d\Phi/dt$ |
| 비오–사바르: $\mathbf{B} = \dfrac{\mu_0}{4\pi}\displaystyle\int\frac{\mathbf{J}\times\hat{\boldsymbol{\mathcal{R}}}}{\mathcal{R}^2}d\tau'$ | $\mathbf{E} = -\dfrac{1}{4\pi}\dfrac{\partial}{\partial t}\displaystyle\int\frac{\mathbf{B}\times\hat{\boldsymbol{\mathcal{R}}}}{\mathcal{R}^2}d\tau'$ |
| 긴 직선 전류 둘레의 원형 $\mathbf{B}$ | 긴 솔레노이드 둘레의 원형 $\mathbf{E}$ |

여기서 $\boldsymbol{\mathcal{R}} = \mathbf{r} - \mathbf{r}'$ 은 원천점에서 관측점으로 가는 분리 벡터이다(「정전기학」과 같은 표기). 대칭성이 높으면 앙페르 고리처럼 패러데이 고리를 잡아 바로 풀고(준비 운동 Q1), 그렇지 않으면 비오–사바르 꼴의 적분을 한다.

<!-- 시뮬레이션 요청: 솔레노이드의 유도 전기장과 경로 의존 선적분(2D). 화면 가운데 반지름 a 인 솔레노이드 단면(자기장 B(t) 가 종이를 뚫고 나옴). 조작 변수: dB/dt(−1 ~ +1 T/s, 부호 포함), 솔레노이드 반지름 a, 사용자가 마우스로 그리는 닫힌 경로(원, 사각형, 솔레노이드를 감싸거나 감싸지 않는 임의 곡선). 보여 줄 것: (1) 유도 전기장 E(s) 의 장선(동심원)과 화살표 크기(안쪽 ∝ s, 바깥 ∝ 1/s), (2) 그린 경로를 따라 계산한 ∮E·dl 의 값과 −dΦ/dt(경로가 감싼 선속의 변화율)를 나란히 표시해 항상 같음을 확인, (3) 경로 위 두 점 P, Q 를 찍으면 경로의 두 갈래를 따른 ∫E·dl 값이 서로 다르게 나오는 것(전위차가 정의되지 않음)을 보여 준다. 문항 10의 두 전압계 상황과 연결된다. -->

> [!WARNING]
> 유비에는 숨은 가정이 있다. 비오–사바르 꼴의 적분은 정자기학의 결과를 빌린 것이므로 $\partial\mathbf{B}/\partial t$ 가 천천히 변해서 장이 빛의 속력으로 퍼지는 시간(지연)을 무시할 수 있을 때만 맞다. 이것이 **준정적 근사**이다(⑨). 빠르게 변하는 장에서는 「퍼텐셜과 복사」의 지연 퍼텐셜이 필요하다.

#### 유도 전기장의 계산 ② — 벡터 퍼텐셜에서

$\mathbf{B} = \nabla\times\mathbf{A}$ 를 패러데이 법칙에 넣으면 $\nabla\times(\mathbf{E} + \partial\mathbf{A}/\partial t) = 0$ 이다. 회전이 없는 장은 어떤 스칼라 함수의 기울기로 쓸 수 있으므로(수학 도구 3 「보존력과 퍼텐셜」)

$$
\mathbf{E} = -\nabla V - \frac{\partial\mathbf{A}}{\partial t}
$$

전하가 만든 부분이 $-\nabla V$, 변하는 전류가 만든 부분이 $-\partial\mathbf{A}/\partial t$ 이다. 전하가 없고 쿨롱 게이지인 준정적 상황에서는 $\mathbf{E} = -\partial\mathbf{A}/\partial t$ 만 남는다. STEP 2 예제 0′의 솔레노이드 $\mathbf{A}$ 를 시간 미분하면 준비 운동 Q1의 유도 전기장이 바로 나온다. 이 표현은 「퍼텐셜과 복사」의 출발점이기도 하다.

#### 예제 4 — 전류가 변하는 긴 직선 도선 둘레의 유도 전기장

$z$ 축을 따라 놓인 매우 긴 직선 도선의 전류 $I(t)$ 가 천천히 변한다. (1) 유도 전기장을 구하라. (2) $dI/dt = 1.0\times10^6\ \mathrm{A/s}$ 일 때 도선에서 $1.0\ \mathrm{cm}$ 와 $10\ \mathrm{cm}$ 떨어진 두 점의 $E_z$ 차이를 구하라.

**풀이**
(1) 무한 직선 전류의 벡터 퍼텐셜은 $\mathbf{A} = -\dfrac{\mu_0I}{2\pi}\ln\dfrac{s}{s_0}\,\hat{\mathbf{z}}$ 이다($s_0$ 은 기준 거리, 전자기학 4). 따라서

$$
\mathbf{E} = -\frac{\partial\mathbf{A}}{\partial t} = \frac{\mu_0}{2\pi}\frac{dI}{dt}\ln\frac{s}{s_0}\,\hat{\mathbf{z}}
$$

검산: $(\nabla\times\mathbf{E})_\phi = -\partial E_z/\partial s = -\dfrac{\mu_0}{2\pi s}\dfrac{dI}{dt} = -\dfrac{\partial B_\phi}{\partial t}$ 로 패러데이 법칙을 만족한다. 전기장은 도선에 나란하고, 전류가 늘어날 때 먼 곳일수록 $+z$ 성분이 커진다(가까운 곳은 상대적으로 $-z$, 곧 전류를 막는 방향).
(2) $\Delta E_z = \dfrac{\mu_0}{2\pi}\dfrac{dI}{dt}\ln 10 = (2.0\times10^{-7})(1.0\times10^6)(2.303) = 0.46\ \mathrm{V/m}$.
- 점검: $s \to \infty$ 에서 $E$ 가 로그로 발산하는 것은 '무한히 긴 도선의 전류가 온 우주에서 동시에 변한다'는 비물리적 가정 때문이다. 실제 도선은 길이가 유한하고 귀환 도선이 있으며, 먼 곳에서는 준정적 근사가 무너진다.

<!-- 그림 요청: 패러데이 고리로 E_z 를 구하는 직사각형 경로. 왼쪽에 z 축 방향 직선 도선(전류 I 위쪽, dI/dt > 0 표시), 오른쪽 sz 평면에 직사각형 경로: 안쪽 수직변 s = s₁, 바깥 수직변 s = s₂, 높이 ℓ. 경로를 지나는 자기장 B_φ 는 종이에 들어가는 방향(⊗)으로 표시하고 크기가 1/s 로 줄어들도록 기호 크기를 줄인다. 두 수직변 위에 E_z 화살표: 바깥 변의 화살표가 안쪽 변보다 더 큰 +z 값을 가지도록(차이가 중요) 그린다. 이름표: "ΔE_z·ℓ = (μ₀ℓ/2π)(dI/dt) ln(s₂/s₁)". -->

#### 예제 5 — 베타트론 조건

**베타트론**(betatron)은 진공관 속 반지름 $R$ 인 원 궤도의 전자를 유도 전기장으로 가속하고, 같은 자기장으로 궤도를 붙잡아 두는 가속기이다. (1) 궤도 반지름이 일정하려면 궤도 위의 자기장 $B_\text{궤도}$ 와 궤도 안쪽 평균 자기장 $\bar{B} = \Phi/\pi R^2$ 사이에 어떤 관계가 필요한지 유도하라. (2) $R = 0.40\ \mathrm{m}$, $B_\text{궤도}$ 가 $60\ \mathrm{Hz}$ 교류의 4분의 1주기 동안 0에서 $0.40\ \mathrm{T}$ 까지 (평균적으로 일정한 비율로) 오른다. 한 바퀴에 얻는 에너지, 최종 운동 에너지, 대략의 회전 수를 구하라.

**풀이**
(1) 원 궤도를 따라 유도 전기장은 $E\cdot2\pi R = d\Phi/dt$ 이고, 전자의 운동량은 접선 방향으로 $dp/dt = eE = \dfrac{e}{2\pi R}\dfrac{d\Phi}{dt}$ 만큼 변한다(이 식은 상대론적 운동량에도 그대로 성립한다). 궤도 반지름이 $R$ 로 일정하려면 $p = eRB_\text{궤도}$ 여야 하고, 시간에 대해 미분하면 $dp/dt = eR\,dB_\text{궤도}/dt$. 두 식을 같게 놓고 0부터 적분하면

$$
\Phi = 2\pi R^2B_\text{궤도} \quad\Longleftrightarrow\quad B_\text{궤도} = \frac{1}{2}\bar{B}
$$

궤도 위의 장은 궤도 안 평균 장의 절반이어야 한다(**베타트론 조건**). 그래서 베타트론의 자극은 가운데가 더 볼록하게 깎여 있다.
(2) $dB_\text{궤도}/dt = 0.40/(4.17\times10^{-3}\ \mathrm{s}) = 96\ \mathrm{T/s}$. 한 바퀴에 얻는 에너지는 $e\,d\Phi/dt = e\cdot2\pi R^2\,dB_\text{궤도}/dt = e(2\pi)(0.16)(96)\ \mathrm{V} = 96.5\ \mathrm{eV}$. 최종 운동량 $p = eRB = 2.56\times10^{-20}\ \mathrm{kg\cdot m/s}$, $pc = 48.0\ \mathrm{MeV}$. 운동 에너지는 $\sqrt{(pc)^2 + (m_ec^2)^2} - m_ec^2 = \sqrt{48.0^2 + 0.511^2} - 0.511 = 47.5\ \mathrm{MeV}$. 회전 수는 약 $47.5\times10^6/96.5 \approx 4.9\times10^5$ 바퀴.
- 점검: 한 바퀴 약 2.5 m 이므로 전자는 약 4 ms 동안 1000 km 넘게 달린다. 거의 빛의 속력이므로 $4.9\times10^5\times2.51\ \mathrm{m}/c \approx 4.1\ \mathrm{ms}$ 로 4분의 1주기와 맞는다. 궤도 위의 유도 전기장은 $96.5\ \mathrm{V}/2.51\ \mathrm{m} \approx 38\ \mathrm{V/m}$ 에 불과하다. 작은 장을 수십만 번 되풀이해 쓰는 것이 원형 가속기의 원리이다.

<!-- 그림 요청: 베타트론의 단면과 장 분포. 위: 원통 대칭 전자석의 단면(위아래 자극, 가운데가 볼록하게 나온 자극면), 자극 사이 도넛 모양 진공관 속 전자 궤도(반지름 R). 아래: 가로축 s/R(0 ~ 1.1), 세로축 B_z/B₀ 그래프, 곡선 B_z = B₀(1.5 − (s/R)²). 이 곡선은 0 ~ R 원판 평균이 B̄ = 1.0B₀, s = R 에서 B_궤도 = 0.5B₀ 이다. 수평 점선 두 개(1.0B₀ 에 "B̄", 0.5B₀ 에 "B_궤도 = B̄/2")와 s = R 수직 점선을 표시한다. 궤도 위 유도 전기장 E 를 궤도 접선 방향 화살표로 표시. -->

#### ✔ 바로 확인

1. (O/X) 유도 전기장이 있는 곳에서도 전기장은 언제나 어떤 스칼라 함수의 기울기로 쓸 수 있다.
2. 빈칸: 전하가 없는 곳에서 유도 전기장의 식은 정자기학의 식에서 $\mu_0\mathbf{J}$ 를 (    )로 바꾼 것과 같다.
3. 베타트론에서 궤도 위의 자기장은 궤도 안 평균 자기장의 몇 배여야 하는가?

<details>
<summary>정답</summary>

1. X — $\nabla\times\mathbf{E} \ne 0$ 이므로 기울기만으로는 쓸 수 없다. 일반적으로 $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$.
2. $-\partial\mathbf{B}/\partial t$
3. $\frac{1}{2}$ 배

</details>

### ④ 자체·상호 인덕턴스와 노이만 공식

#### 노이만 공식의 유도

두 개의 가는 도선 고리 1, 2가 있다. 고리 1에 전류 $I_1$ 이 흐르면 비오–사바르 법칙에 따라 $\mathbf{B}_1 \propto I_1$ 이고, 고리 2를 지나는 선속 $\Phi_2$ 도 $I_1$ 에 비례한다. 비례 상수를 **상호 인덕턴스**(mutual inductance) $M_{21}$ 이라 한다: $\Phi_2 = M_{21}I_1$. 이 상수를 계산하는 가장 깔끔한 길은 STEP 2 디딤돌 2의 $\Phi = \oint\mathbf{A}\cdot d\mathbf{l}$ 이다. 고리 1이 만드는 벡터 퍼텐셜

$$
\mathbf{A}_1(\mathbf{r}) = \frac{\mu_0I_1}{4\pi}\oint_1\frac{d\mathbf{l}_1}{\lvert\mathbf{r} - \mathbf{r}_1\rvert}
$$

을 고리 2를 따라 적분하면

$$
\begin{aligned}
\Phi_2 &= \oint_2\mathbf{A}_1\cdot d\mathbf{l}_2 \\
&= \frac{\mu_0I_1}{4\pi}\oint_1\oint_2\frac{d\mathbf{l}_1\cdot d\mathbf{l}_2}{\lvert\mathbf{r}_2 - \mathbf{r}_1\rvert}
\end{aligned}
$$

이므로

$$
M_{21} = \frac{\mu_0}{4\pi}\oint_1\oint_2\frac{d\mathbf{l}_1\cdot d\mathbf{l}_2}{\lvert\mathbf{r}_2 - \mathbf{r}_1\rvert}
$$

이것이 **노이만 공식**(Neumann formula)이다. 이 식에서 두 가지를 바로 읽을 수 있다.

1. $M$ 은 **기하학적 양**이다. 두 고리의 모양·크기·상대 위치만으로 정해지고 전류와 무관하다(단위 H = Wb/A, 진공의 경우).
2. 피적분 함수가 1과 2에 대해 대칭이므로 $M_{21} = M_{12} \equiv M$ 이다. **고리 1에 전류 $I$ 를 흘려 고리 2를 지나는 선속은, 같은 전류를 고리 2에 흘려 고리 1을 지나는 선속과 같다.** 모양이 아무리 달라도 그렇다.

같은 식을 한 고리에 대해 쓰면(두 선소가 모두 같은 고리) **자체 인덕턴스** $L$ 이 나온다. 다만 가는 도선에서는 $\mathbf{r}_1 \to \mathbf{r}_2$ 일 때 적분이 로그로 발산하므로, 도선의 굵기를 고려해야 유한한 값이 나온다. 그래서 자체 인덕턴스는 보통 노이만 공식 대신 선속 방법 $L = N\Phi/I$ 이나 에너지 방법 $L = 2W/I^2$(⑤)으로 구한다.

변하는 전류는 패러데이 법칙에 따라 기전력을 유도한다.

$$
\mathcal{E}_2 = -M\frac{dI_1}{dt}, \qquad \mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M\frac{dI_2}{dt}
$$

자체 유도 기전력은 렌츠 법칙에 따라 전류의 변화를 거스르므로 **역기전력**(back emf)이라 부른다.

#### 예제 6 — 큰 고리와 작은 고리: 어느 쪽으로 계산해도 같다

반지름 $a = 10\ \mathrm{cm}$ 인 원형 고리의 중심에 반지름 $b = 1.0\ \mathrm{cm}$ 인 작은 고리가 같은 평면, 같은 중심으로 놓여 있다($b \ll a$). (1) 큰 고리에 전류를 흘려 작은 고리의 선속으로 $M$ 을 구하라. (2) 작은 고리에 전류를 흘려 큰 고리의 선속으로 $M$ 을 구하고 (1)과 비교하라. (3) 큰 고리의 전류가 $1.0\times10^5\ \mathrm{A/s}$ 로 변할 때 작은 고리의 기전력은?

**풀이**
(1) 큰 고리 중심의 자기장 $\mu_0I/2a$ 가 작은 고리 안에서 거의 균일하므로 $\Phi_\text{작은} = \dfrac{\mu_0I}{2a}\pi b^2$, $M = \dfrac{\mu_0\pi b^2}{2a}$.
(2) 작은 고리는 자기 쌍극자 $m = I\pi b^2$ 이다. 쌍극자의 장으로 큰 고리를 지나는 선속을 구하려면 면적분이 까다롭지만, 쌍극자의 벡터 퍼텐셜 $\mathbf{A} = \dfrac{\mu_0m\sin\theta}{4\pi r^2}\hat{\boldsymbol{\phi}}$(전자기학 4)를 큰 고리($r = a$, $\theta = \pi/2$)를 따라 적분하면 한 줄이다.

$$
\begin{aligned}
\Phi_\text{큰} &= \oint\mathbf{A}\cdot d\mathbf{l} = \frac{\mu_0m}{4\pi a^2}(2\pi a) \\
&= \frac{\mu_0\pi b^2}{2a}I
\end{aligned}
$$

(1)과 같다. 노이만 공식의 대칭성이 실제 계산에서 확인된다.
(3) $M = \dfrac{(4\pi\times10^{-7})\pi(0.010)^2}{2(0.10)} = 1.97\times10^{-9}\ \mathrm{H}$, $\lvert\mathcal{E}\rvert = M\lvert dI/dt\rvert = 2.0\times10^{-4}\ \mathrm{V}$.
- 점검: (2)의 결과는 작은 고리의 쌍극자장이 큰 고리 **안쪽** 평면을 지나는 알짜 선속이다. 쌍극자의 자기력선은 닫혀 있어서, 작은 고리 속으로 올라간 선속 가운데 큰 고리 안쪽에서 되돌아 내려오지 않은 몫이 큰 고리 바깥에서 내려온다. 큰 고리 안쪽의 알짜 선속은 바깥에서 내려오는 선속과 크기가 같다.

#### 예제 7 — 직선 도선과 직사각형 고리

무한히 긴 직선 도선과 같은 평면에 변의 길이가 $h = 0.20\ \mathrm{m}$(도선에 나란), $w = 0.10\ \mathrm{m}$ 인 직사각형 고리가 있고, 가까운 변이 도선에서 $d = 0.050\ \mathrm{m}$ 떨어져 있다. (1) $M$ 을 구하라. (2) 도선에 진폭 $10\ \mathrm{A}$, $60\ \mathrm{Hz}$ 교류가 흐를 때 고리의 기전력 진폭은?

**풀이**
(1) $\Phi = \int_d^{d+w}\dfrac{\mu_0I}{2\pi s}h\,ds = \dfrac{\mu_0Ih}{2\pi}\ln\dfrac{d + w}{d}$ 이므로 $M = \dfrac{\mu_0h}{2\pi}\ln\dfrac{d + w}{d} = (2.0\times10^{-7})(0.20)\ln 3 = 4.39\times10^{-8}\ \mathrm{H}$.
(2) $\mathcal{E}_0 = M\omega I_0 = (4.39\times10^{-8})(377)(10) = 1.66\times10^{-4}\ \mathrm{V}$.
- 점검: 도선이 고리에 가까워지면($d \to 0$) $M$ 이 로그로 커진다. 귀환 도선이 멀리 있다고 가정했으므로 정확히는 "도선–귀환 도선이 이루는 큰 고리와 작은 고리의 $M$"이다. 노이만 공식은 닫힌 고리에 대한 식이기 때문이다. 송전선 옆 울타리나 통신선에 유도되는 잡음을 이렇게 어림한다.

<!-- 그림 요청: 노이만 공식의 기하. 3차원 투시도에 모양이 다른 두 닫힌 고리(고리 1: 기울어진 타원형, 고리 2: 불규칙한 닫힌 곡선)를 그린다. 고리 1 위의 점 r₁ 과 선소 dl₁(접선 화살표), 고리 2 위의 점 r₂ 와 선소 dl₂(접선 화살표), 두 점을 잇는 거리 |r₂ − r₁| 을 점선으로 표시한다. 식 이름표 "M = (μ₀/4π) ∮∮ dl₁·dl₂ / |r₂ − r₁|", "1 ↔ 2 를 바꾸어도 같다 → M₁₂ = M₂₁". -->

#### 결합 계수

두 코일이 선속을 얼마나 공유하는지는 **결합 계수**(coupling coefficient) $k = M/\sqrt{L_1L_2}$ 로 나타낸다. ⑤에서 에너지가 음수가 될 수 없다는 조건으로 $0 \le \lvert k\rvert \le 1$ 임을 보인다. 철심 변압기는 $k$ 가 1에 매우 가깝고(약 0.99 이상), 공기 중에 떨어진 무선 충전 코일은 $k$ 가 0.1~0.5 정도이다.

#### ✔ 바로 확인

1. (O/X) 작은 고리와 큰 고리 사이의 상호 인덕턴스는 큰 고리에 전류를 흘렸을 때가 더 크다.
2. 빈칸: 노이만 공식은 선속을 (    )의 선적분으로 쓴 식에서 나온다.
3. 가는 도선 고리의 자체 인덕턴스를 노이만 공식으로 구하면 어떤 문제가 생기는가?

<details>
<summary>정답</summary>

1. X — 노이만 공식이 대칭이므로 $M_{12} = M_{21}$ 이다(예제 6).
2. 벡터 퍼텐셜 $\mathbf{A}$ ($\Phi = \oint\mathbf{A}\cdot d\mathbf{l}$)
3. 두 선소가 같은 점에 다가갈 때 $1/\lvert\mathbf{r}_1 - \mathbf{r}_2\rvert$ 이 발산해 적분이 무한대가 된다. 도선의 굵기를 고려해야 한다.

</details>

### ⑤ 자기장의 에너지

#### 회로에 전류를 세우는 일

자체 인덕턴스 $L$ 인 회로의 전류를 0에서 $I$ 까지 늘리려면 역기전력 $-L\,dI/dt$ 를 거슬러 일을 해야 한다. 단위 전하당 일이 $L\,dI/dt$ 이고 시간 $dt$ 동안 $I\,dt$ 의 전하가 지나가므로

$$
dW = L\frac{dI}{dt}I\,dt = LI\,dI, \qquad W = \frac{1}{2}LI^2
$$

이 일은 열로 사라지지 않고(저항의 열은 따로 계산한다) 전류를 끄면 다시 돌려받는다. 어디에 저장되는가?

#### 장의 에너지로 바꾸기

$LI = \Phi = \oint\mathbf{A}\cdot d\mathbf{l}$ 이므로 $W = \frac{1}{2}I\oint\mathbf{A}\cdot d\mathbf{l} = \frac{1}{2}\oint(\mathbf{A}\cdot\mathbf{I})\,dl$ 이다. 부피 전류로 일반화하면($\mathbf{I}\,dl \to \mathbf{J}\,d\tau$)

$$
W = \frac{1}{2}\int\mathbf{A}\cdot\mathbf{J}\,d\tau
$$

이다. 정전기 에너지 $\frac{1}{2}\int\rho V\,d\tau$(전자기학 1)와 짝을 이루는 식이다. 여기에 앙페르 법칙 $\mathbf{J} = (\nabla\times\mathbf{B})/\mu_0$ 를 넣고 곱의 규칙 $\nabla\cdot(\mathbf{A}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{A}) - \mathbf{A}\cdot(\nabla\times\mathbf{B})$ 를 쓰면

$$
\begin{aligned}
W &= \frac{1}{2\mu_0}\int\mathbf{A}\cdot(\nabla\times\mathbf{B})\,d\tau \\
&= \frac{1}{2\mu_0}\left[\int B^2\,d\tau - \oint_\mathcal{S}(\mathbf{A}\times\mathbf{B})\cdot d\mathbf{a}\right]
\end{aligned}
$$

적분 영역은 전류를 모두 포함하기만 하면 얼마든지 넓혀도 된다(전류가 없는 곳에서 $\mathbf{J} = 0$). 영역을 무한히 넓히면 먼 곳에서 $A \sim 1/r^2$, $B \sim 1/r^3$(쌍극자)이므로 표면 적분은 $r^2/r^5 \to 0$ 이고

$$
W = \frac{1}{2\mu_0}\int_\text{모든 공간}B^2\,d\tau, \qquad u_B = \frac{B^2}{2\mu_0}
$$

에너지가 **장 속에 단위 부피당 $B^2/2\mu_0$ 로 저장된다**고 볼 수 있다. 두 표현($\frac{1}{2}\int\mathbf{A}\cdot\mathbf{J}$ 와 $\frac{1}{2\mu_0}\int B^2$)은 전체 값이 같을 뿐, '에너지가 전류 있는 곳에 있는가, 장 있는 곳에 있는가'는 정자기학만으로는 가를 수 없다. 장의 관점이 옳다는 것은 장이 에너지를 싣고 빈 공간을 건너는 전자기파가 보여 주며, 이 에너지의 흐름은 다음 단원 「전자기장의 보존 법칙」의 포인팅 정리로 다룬다.

선형 자성 매질에서는 같은 계산을 자유 전류와 $\nabla\times\mathbf{H} = \mathbf{J}_f$ 로 하면 $W = \frac{1}{2}\int\mathbf{B}\cdot\mathbf{H}\,d\tau$ 가 된다(이력이 있는 강자성체에서는 에너지가 경로에 의존하므로 이 식을 쓸 수 없고, 한 번 순환할 때 이력 곡선의 넓이만큼 열로 잃는다 — 전자기학 5).

#### 여러 회로의 에너지와 $\lvert M\rvert \le \sqrt{L_1L_2}$

두 회로의 전류를 차례로 세워 보자. 먼저 $I_1$ 을 세우는 데 $\frac{1}{2}L_1I_1^2$, 다음 $I_1$ 을 유지하며 $I_2$ 를 세우는 데 $\frac{1}{2}L_2I_2^2$ 과 함께, 회로 1에 유도되는 기전력 $-M\,dI_2/dt$ 를 거슬러 $I_1$ 을 유지하는 일 $MI_1I_2$ 가 든다.

$$
W = \frac{1}{2}L_1I_1^2 + MI_1I_2 + \frac{1}{2}L_2I_2^2
$$

순서를 바꾸어도 결과는 같아야 하므로(에너지는 최종 상태로 정해진다) 이것도 $M_{12} = M_{21}$ 의 또 다른 증명이다. 그런데 $W = \frac{1}{2\mu_0}\int B^2\,d\tau \ge 0$ 은 어떤 $I_1$, $I_2$ 에 대해서도 음수가 될 수 없다. $W$ 는 $I_1/I_2$ 의 이차식이므로 판별식이 0 이하여야 하고

$$
M^2 \le L_1L_2 \quad\Longleftrightarrow\quad \lvert k\rvert \le 1
$$

이다. $k = \pm 1$ 은 두 코일의 모든 선속이 공유되는 이상적인 경우이다.

#### 예제 8 — 사각 단면 토로이드: 선속 방법과 에너지 방법

안쪽 반지름 $a = 4.0\ \mathrm{cm}$, 바깥 반지름 $b = 6.0\ \mathrm{cm}$, 높이 $h = 2.0\ \mathrm{cm}$ 인 사각 단면 토로이드에 도선이 $N = 500$ 회 감겨 있다. (1) 앙페르 법칙으로 내부 자기장을 구하고 선속 방법으로 $L$ 을 구하라. (2) $I = 2.0\ \mathrm{A}$ 일 때 $\frac{1}{2\mu_0}\int B^2\,d\tau$ 를 계산해 $\frac{1}{2}LI^2$ 과 비교하라.

**풀이**
(1) 반지름 $s$ 인 원형 앙페르 고리에서 $B = \dfrac{\mu_0NI}{2\pi s}$($a < s < b$, 바깥은 0). 한 회의 선속은 $\displaystyle\int_a^b\frac{\mu_0NI}{2\pi s}h\,ds = \frac{\mu_0NIh}{2\pi}\ln\frac{b}{a}$ 이고 $N$ 회 감겼으므로

$$
\begin{aligned}
L &= \frac{\mu_0N^2h}{2\pi}\ln\frac{b}{a} \\
&= (2.0\times10^{-7})(500)^2(0.020)\ln 1.5 = 4.05\times10^{-4}\ \mathrm{H}
\end{aligned}
$$

(2) 부피 요소 $d\tau = 2\pi sh\,ds$ 로 적분하면

$$
\begin{aligned}
W &= \int_a^b\frac{1}{2\mu_0}\left(\frac{\mu_0NI}{2\pi s}\right)^2 2\pi sh\,ds \\
&= \frac{\mu_0N^2I^2h}{4\pi}\ln\frac{b}{a}
\end{aligned}
$$

$= 8.11\times10^{-4}\ \mathrm{J}$ 이고, $\frac{1}{2}LI^2 = \frac{1}{2}(4.05\times10^{-4})(2.0)^2 = 8.11\times10^{-4}\ \mathrm{J}$ 과 같다.

#### 예제 9 — 동축 케이블의 단위 길이당 인덕턴스

반지름 $a = 0.50\ \mathrm{mm}$ 인 속이 찬 안쪽 도선에 전류 $I$ 가 단면 전체에 고르게 흐르고, 반지름 $b = 2.0\ \mathrm{mm}$ 인 얇은 바깥 원통으로 돌아온다. 에너지 방법으로 단위 길이당 인덕턴스를 구하라.

**풀이** 앙페르 법칙으로 $s < a$ 에서 $B = \dfrac{\mu_0Is}{2\pi a^2}$, $a < s < b$ 에서 $B = \dfrac{\mu_0I}{2\pi s}$, $s > b$ 에서 0. 길이 $\ell$ 의 에너지는

$$
\begin{aligned}
W &= \frac{\ell}{2\mu_0}\int_0^a\left(\frac{\mu_0Is}{2\pi a^2}\right)^2 2\pi s\,ds \\
&\quad + \frac{\ell}{2\mu_0}\int_a^b\left(\frac{\mu_0I}{2\pi s}\right)^2 2\pi s\,ds \\
&= \frac{\mu_0I^2\ell}{4\pi}\left[\frac{1}{4} + \ln\frac{b}{a}\right]
\end{aligned}
$$

$W = \frac{1}{2}LI^2$ 에서

$$
\begin{aligned}
\frac{L}{\ell} &= \frac{\mu_0}{8\pi} + \frac{\mu_0}{2\pi}\ln\frac{b}{a} \\
&= (0.50 + 2.77)\times10^{-7} = 3.27\times10^{-7}\ \mathrm{H/m}
\end{aligned}
$$

- 의미: 첫째 항 $\mu_0/8\pi$ 는 도선 **내부**의 자기장 에너지에서 온 것으로, 선속 방법으로는 '어떤 면을 지나는 선속인가'가 애매해서 얻기 어렵다. 에너지 방법의 장점이다. 다만 진동수가 높아지면 전류가 도선 표면으로 몰려(표피 효과, 「전자기파」) 내부 항이 사라지고 $L/\ell \to (\mu_0/2\pi)\ln(b/a)$ 가 된다.

<!-- 그림 요청: 예제 9 동축 케이블의 자기장 분포. 왼쪽: 동축 케이블 단면(속이 찬 안쪽 도선 반지름 a = 0.50 mm, 얇은 바깥 원통 반지름 b = 2.0 mm), 안쪽 전류 ⊙, 바깥 전류 ⊗, 동심원 자기장선. 오른쪽: 가로축 s(0 ~ 3.0 mm), 세로축 B/B_a(B_a = μ₀I/2πa) 그래프. 0 < s < a 에서 직선 s/a(0 → 1), a < s < b 에서 a/s(1 → 0.25), s > b 에서 0. s = a, s = b 에 수직 점선과 이름표. 두 구간 아래 넓이에 "내부 에너지 → μ₀/8π", "도체 사이 에너지 → (μ₀/2π)ln(b/a)" 이름표. -->

#### ✔ 바로 확인

1. 빈칸: 자기장의 에너지 밀도는 진공에서 (    )이다.
2. (O/X) $L_1 = 4\ \mathrm{mH}$, $L_2 = 1\ \mathrm{mH}$ 인 두 코일의 상호 인덕턴스가 $3\ \mathrm{mH}$ 일 수 있다.
3. $W = \frac{1}{2}\int\mathbf{A}\cdot\mathbf{J}\,d\tau$ 를 $\frac{1}{2\mu_0}\int B^2\,d\tau$ 로 바꿀 때 사라지는 표면 적분은 왜 0이 되는가?

<details>
<summary>정답</summary>

1. $B^2/2\mu_0$
2. X — $\sqrt{L_1L_2} = 2\ \mathrm{mH}$ 이므로 $\lvert M\rvert \le 2\ \mathrm{mH}$ 이다.
3. 먼 곳에서 $A \sim 1/r^2$, $B \sim 1/r^3$ 으로 줄고 넓이는 $r^2$ 으로만 늘어나므로 적분이 $1/r^3 \to 0$ 으로 사라진다.

</details>

### ⑥ 변위 전류와 앙페르–맥스웰 법칙

#### 앙페르 법칙의 모순을 미분형으로 보기

지금까지 모은 장의 법칙은 다음 넷이다.

$$
\begin{aligned}
\nabla\cdot\mathbf{E} &= \frac{\rho}{\varepsilon_0}, & \nabla\times\mathbf{E} &= -\frac{\partial\mathbf{B}}{\partial t}, \\
\nabla\cdot\mathbf{B} &= 0, & \nabla\times\mathbf{B} &= \mu_0\mathbf{J}
\end{aligned}
$$

회전의 발산은 언제나 0이다. 둘째 식(패러데이 법칙)의 양변에 발산을 취하면 $0 = -\partial(\nabla\cdot\mathbf{B})/\partial t$ 로 셋째 식과 잘 맞는다. 그런데 넷째 식에 발산을 취하면

$$
\nabla\cdot(\nabla\times\mathbf{B}) = 0 = \mu_0\nabla\cdot\mathbf{J}
$$

이 되어, $\nabla\cdot\mathbf{J} = 0$ 을 요구한다. 그러나 전하 보존(연속 방정식)은 $\nabla\cdot\mathbf{J} = -\partial\rho/\partial t$ 이다. 전하 밀도가 변하는 곳(충전 중인 축전기 판, 방전되는 구)에서 정자기학의 앙페르 법칙은 전하 보존과 **모순**된다. 일반물리학에서 같은 경로에 서로 다른 면을 잡았을 때 답이 달라졌던 것이 바로 이 모순의 적분형 얼굴이다.

#### 맥스웰의 수정

가우스 법칙으로 $\rho = \varepsilon_0\nabla\cdot\mathbf{E}$ 이므로 연속 방정식은

$$
\begin{aligned}
\nabla\cdot\mathbf{J} &= -\frac{\partial\rho}{\partial t} = -\nabla\cdot\left(\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}\right) \\
&\Longrightarrow\ \nabla\cdot\left(\mathbf{J} + \varepsilon_0\frac{\partial\mathbf{E}}{\partial t}\right) = 0
\end{aligned}
$$

이다. $\mathbf{J}$ 자체는 발산이 0이 아니지만 $\mathbf{J} + \varepsilon_0\,\partial\mathbf{E}/\partial t$ 는 언제나 발산이 0이다. 그러니 앙페르 법칙의 원천을 이것으로 바꾸면 모순이 사라진다.

$$
\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}
$$

이것이 **앙페르–맥스웰 법칙**이고, 더해진 $\mathbf{J}_d = \varepsilon_0\,\partial\mathbf{E}/\partial t$ 를 **변위 전류** 밀도(displacement current)라 한다. 이름과 달리 진공에서 이것은 전하의 움직임이 아니라 **전기장의 변화**이다. 맥스웰이 이 항을 더할 때 실험적 근거는 없었다. 정상적인 실험 규모에서 이 항은 너무 작아 보이지 않기 때문이다(아래 예제). 그 정당성은 이 항이 예언한 전자기파가 빛의 속력으로 퍼진다는 것, 그리고 1880년대 말 헤르츠(Hertz)의 전자기파 실험으로 확인되었다.

> [!IMPORTANT]
> 패러데이 법칙과 앙페르–맥스웰 법칙은 이제 짝을 이룬다. $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, $\nabla\times\mathbf{B} = \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$(원천이 없을 때). 부호가 하나 다르다는 것이 파동을 만든다. 부호가 같았다면 장은 진동하지 않고 지수적으로 불어나거나 줄었을 것이다. 파동 방정식의 유도는 「전자기파」에서 한다.

#### 예제 10 — 변위 전류는 언제 중요한가

전도도 $\sigma$, 유전율 $\varepsilon$ 인 매질에 각진동수 $\omega$ 로 진동하는 장 $\mathbf{E} = \mathbf{E}_0\cos\omega t$ 가 있다. (1) 변위 전류와 전도 전류의 진폭 비를 구하라. (2) 구리($\sigma = 5.96\times10^7\ \mathrm{S/m}$, $\varepsilon \approx \varepsilon_0$)에서 $1\ \mathrm{GHz}$ 일 때의 비를 구하라. (3) 바닷물($\sigma \approx 4\ \mathrm{S/m}$, $\varepsilon_r \approx 80$)에서 두 전류가 같아지는 진동수를 어림하라.

**풀이**
(1) $J_c = \sigma E_0$, $J_d = \varepsilon\omega E_0$(물질 속에서는 $\varepsilon_0$ 대신 $\varepsilon$, ⑦)이므로 $J_d/J_c = \omega\varepsilon/\sigma = \omega\tau_\mathrm{c}$. 진동 주기와 ①의 전하 이완 시간의 비이다.
(2) $\sigma/(\omega\varepsilon_0) = \dfrac{5.96\times10^7}{2\pi(10^9)(8.854\times10^{-12})} = 1.1\times10^9$. 변위 전류는 전도 전류의 10억분의 1이다.
(3) $f = \dfrac{\sigma}{2\pi\varepsilon_r\varepsilon_0} = \dfrac{4}{2\pi(80)(8.854\times10^{-12})} \approx 9\times10^8\ \mathrm{Hz}$, 약 1 GHz.
- 의미: 금속에서는 가시광선 진동수 가까이 가기 전까지 변위 전류를 무시해도 된다. 바닷물은 약 1 GHz 아래에서는 도체처럼, 그 위에서는 손실 많은 유전체처럼 행동한다(실제로는 $\varepsilon_r$ 도 진동수에 따라 변하므로 어림값이다). 잠수함과의 통신에 아주 낮은 진동수의 전파를 쓰는 까닭이 「전자기파」의 표피 깊이로 이어진다.

#### 예제 11 — 전하가 새어 나가는 구: 전류는 있는데 자기장은 없다

전도도 $\sigma$, 유전율 $\varepsilon$ 인 매질 한가운데 작은 도체 공에 전하 $Q_0$ 을 주었다. 전하가 지름 방향으로 새어 나가는 동안 (1) 공의 전하 $Q(t)$, (2) 주변의 자기장을 구하라. (3) 순수한 물($\sigma \approx 5.5\times10^{-6}\ \mathrm{S/m}$, $\varepsilon_r \approx 80$)이면 시간 상수는?

**풀이**
(1) 반지름 $r$ 인 구면에서 $E = Q/(4\pi\varepsilon r^2)$, 나가는 전류 $I = 4\pi r^2\sigma E = \sigma Q/\varepsilon$. $dQ/dt = -I$ 이므로 $Q = Q_0e^{-\sigma t/\varepsilon}$.
(2) 전도 전류 밀도 $\sigma\mathbf{E}$ 와 변위 전류 밀도 $\varepsilon\,\partial\mathbf{E}/\partial t = \dfrac{\dot{Q}}{4\pi r^2}\hat{\mathbf{r}} = -\sigma\mathbf{E}$ 가 모든 점에서 정확히 상쇄된다. 원천이 0이므로 $\mathbf{B} = 0$ 이다. (대칭성으로도 알 수 있다. 구대칭인 자기장은 $B_r(r)\hat{\mathbf{r}}$ 꼴뿐인데 $\nabla\cdot\mathbf{B} = 0$ 이면 $B_r \propto 1/r^2$ 이고, 이것은 자기 홀극의 장이므로 0이어야 한다.) 변위 전류를 빼고 정자기 앙페르 법칙만 쓰면 지름 방향 전류가 자기장을 만든다는 엉뚱한 결론에 이를 것이다.
(3) $\tau = \varepsilon/\sigma = (80)(8.854\times10^{-12})/(5.5\times10^{-6}) = 1.3\times10^{-4}\ \mathrm{s}$.

<!-- 그림 요청: 전하가 새어 나가는 구 주변의 전류. 가운데 작은 공(+Q, 점점 줄어듦), 바깥으로 뻗는 지름 방향 화살표 8개를 두 겹으로 그린다: 실선 화살표(빨강 계열) "전도 전류 σE" 는 바깥 방향, 점선 화살표(파랑 계열) "변위 전류 ε∂E/∂t" 는 같은 위치에서 같은 길이로 안쪽 방향. 아래에 "합 = 0 → B = 0" 이름표. 오른쪽 작은 그래프: 가로축 t(0 ~ 4τ), 세로축 Q/Q₀, 곡선 e^(−t/τ). -->

#### ✔ 바로 확인

1. (O/X) 진공에서 변위 전류는 전하가 공간을 가로질러 움직이는 것이다.
2. 빈칸: $\mathbf{J} + \varepsilon_0\,\partial\mathbf{E}/\partial t$ 의 발산이 언제나 0인 것은 연속 방정식과 (    ) 법칙을 함께 쓴 결과이다.
3. 구리에서 $60\ \mathrm{Hz}$ 일 때 변위 전류와 전도 전류의 비는 대략 몇 자릿수인가?

<details>
<summary>정답</summary>

1. X — 진공의 변위 전류는 전기장의 시간 변화이다(물질 속에서는 일부가 속박 전하의 움직임인 분극 전류이다, ⑦).
2. 가우스
3. $\omega\varepsilon_0/\sigma = 377\times8.854\times10^{-12}/5.96\times10^7 \approx 6\times10^{-17}$, 약 $10^{-16}$ 이다.

</details>

### ⑦ 맥스웰 방정식 — 진공 속과 물질 속

#### 진공 속의 맥스웰 방정식

변위 전류를 더하면 전자기장의 법칙이 완성된다.

| 이름 | 미분형 | 적분형 |
|---|---|---|
| 가우스 법칙 | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ | $\oint\mathbf{E}\cdot d\mathbf{a} = Q_\text{안}/\varepsilon_0$ |
| 자기 가우스 법칙 | $\nabla\cdot\mathbf{B} = 0$ | $\oint\mathbf{B}\cdot d\mathbf{a} = 0$ |
| 패러데이 법칙 | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | $\oint\mathbf{E}\cdot d\mathbf{l} = -d\Phi/dt$ |
| 앙페르–맥스웰 법칙 | $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$ | $\oint\mathbf{B}\cdot d\mathbf{l} = \mu_0I_\text{안} + \mu_0\varepsilon_0\,d\Phi_E/dt$ |

여기에 로런츠 힘 $\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 를 더하면, 고전 전기역학의 내용 전부가 된다. 장은 전하와 전류에서 생기고(맥스웰 방정식), 전하는 장에 의해 움직인다(로런츠 힘).

**방정식의 수와 미지수** $\mathbf{E}$, $\mathbf{B}$ 의 성분은 6개인데 방정식은 성분으로 8개(스칼라 2 + 벡터 2)이다. 너무 많은가? 그렇지 않다. 두 발산 식은 사실상 **초기 조건**이다. 회전 식 두 개의 발산을 취하면 $\partial(\nabla\cdot\mathbf{B})/\partial t = 0$ 과, 연속 방정식을 쓰면 $\partial(\nabla\cdot\mathbf{E} - \rho/\varepsilon_0)/\partial t = 0$ 이 나온다. 처음에 발산 식이 성립하면 회전 식이 그것을 영원히 유지해 준다. 장의 시간 변화를 정하는 것은 회전 식 6개이다. 이 정합성이 성립하려면 전하 보존이 필요하다. 변위 전류를 더한 것이 곧 전하 보존을 장의 방정식에 심은 일이다(문제 11).

#### 물질 속의 맥스웰 방정식

물질 속에서는 원자·분자에 속박된 전하와 전류가 생긴다. 전자기학 3·5에서 정적인 경우를 다루었다.

- 편극 $\mathbf{P}$ 에서 속박 전하 $\rho_b = -\nabla\cdot\mathbf{P}$
- 자기화 $\mathbf{M}$ 에서 속박 전류 $\mathbf{J}_b = \nabla\times\mathbf{M}$

장이 시간에 따라 변하면 하나가 더 생긴다. 편극이 변하면 속박 전하가 실제로 움직이기 때문이다. 단위 넓이의 편극 물질 조각 양 끝에 $\pm\sigma_b = \pm P$ 가 있고, $P$ 가 늘면 그만큼 전하가 조각을 가로질러 이동했다는 뜻이다. 이 **분극 전류**(polarization current) 밀도는

$$
\begin{aligned}
\mathbf{J}_p &= \frac{\partial\mathbf{P}}{\partial t}, \\
\nabla\cdot\mathbf{J}_p &= \nabla\cdot\frac{\partial\mathbf{P}}{\partial t} = -\frac{\partial\rho_b}{\partial t}
\end{aligned}
$$

이다. 속박 전하의 연속 방정식을 정확히 만족한다. (자기화 전류 $\nabla\times\mathbf{M}$ 은 발산이 0이므로 전하를 쌓지 않는다.)

<!-- 그림 요청: 분극 전류의 원리. 두 장면을 나란히. 왼쪽(시각 t): 유전체 막대 속 분자 쌍극자(작은 타원 안에 −, + 가 짧게 떨어짐)가 오른쪽을 향해 조금 정렬, 막대 왼쪽 끝 면에 −σ_b, 오른쪽 끝 면에 +σ_b(기호 몇 개). 오른쪽(시각 t + dt, 전기장이 더 커짐): 쌍극자가 더 길게 늘어나고 양 끝 면의 기호가 늘어남. 아래에 + 전하가 오른쪽으로, − 전하가 왼쪽으로 조금씩 이동한 것을 작은 화살표로 표시하고 "J_p = ∂P/∂t" 이름표. 외부 전기장 E 는 오른쪽 방향 화살표. -->

이제 전체 전하와 전류를 자유 부분과 속박 부분으로 나눈다.

$$
\rho = \rho_f - \nabla\cdot\mathbf{P}, \qquad \mathbf{J} = \mathbf{J}_f + \nabla\times\mathbf{M} + \frac{\partial\mathbf{P}}{\partial t}
$$

가우스 법칙에 넣으면 $\nabla\cdot(\varepsilon_0\mathbf{E} + \mathbf{P}) = \rho_f$, 곧 $\nabla\cdot\mathbf{D} = \rho_f$(전자기학 3과 같다). 앙페르–맥스웰 법칙에 넣으면

$$
\begin{aligned}
\nabla\times\mathbf{B} &= \mu_0\left(\mathbf{J}_f + \nabla\times\mathbf{M} + \frac{\partial\mathbf{P}}{\partial t}\right) + \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t} \\
\nabla\times\left(\frac{\mathbf{B}}{\mu_0} - \mathbf{M}\right) &= \mathbf{J}_f + \frac{\partial}{\partial t}(\varepsilon_0\mathbf{E} + \mathbf{P})
\end{aligned}
$$

곧 $\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$ 이다. 정리하면

| 물질 속 맥스웰 방정식 | 미분형 | 적분형 |
|---|---|---|
| 가우스 법칙 | $\nabla\cdot\mathbf{D} = \rho_f$ | $\oint\mathbf{D}\cdot d\mathbf{a} = Q_{f,\text{안}}$ |
| 자기 가우스 법칙 | $\nabla\cdot\mathbf{B} = 0$ | $\oint\mathbf{B}\cdot d\mathbf{a} = 0$ |
| 패러데이 법칙 | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | $\oint\mathbf{E}\cdot d\mathbf{l} = -d\Phi/dt$ |
| 앙페르–맥스웰 법칙 | $\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$ | $\oint\mathbf{H}\cdot d\mathbf{l} = I_{f,\text{안}} + d\Phi_D/dt$ |

$\mathbf{E}$·$\mathbf{B}$ 와 $\mathbf{D}$·$\mathbf{H}$ 가 섞여 있으므로 이 식들은 **구성 관계식**(constitutive relation)과 함께 써야 닫힌다. 선형·등방 매질에서는

$$
\mathbf{D} = \varepsilon\mathbf{E}, \qquad \mathbf{H} = \frac{1}{\mu}\mathbf{B}, \qquad \mathbf{J}_f = \sigma\mathbf{E}
$$

이다. 물질 속 변위 전류 $\partial\mathbf{D}/\partial t = \varepsilon_0\,\partial\mathbf{E}/\partial t + \partial\mathbf{P}/\partial t$ 는 진공 부분과 분극 전류의 합이다. 유전체 속의 변위 전류는 **일부가 진짜 전하의 움직임**이다.

> [!NOTE]
> 물질 속 꼴은 새로운 물리가 아니라 같은 진공 방정식을 다시 쓴 것이다. 원자 크기보다 큰 부피에서 평균한 거시적 장을 다룰 때, 속박 전하·전류를 일일이 셀 필요 없이 $\mathbf{P}$, $\mathbf{M}$ 에 감추는 회계 방법이다. 진동수가 높아지면 $\mathbf{P}$ 가 $\mathbf{E}$ 를 즉시 따라가지 못해 $\varepsilon$ 이 진동수에 의존하게 된다(분산, 「전자기파」).

#### 예제 12 — 유전체 축전기 속의 분극 전류

넓이 $A = 1.0\ \mathrm{cm^2}$, 간격 $d = 1.0\ \mathrm{mm}$ 인 원형 평행판 축전기에 유전 상수 $\varepsilon_r = 4.0$ 인 유전체가 채워져 있고, 진폭 $10\ \mathrm{V}$, $1.0\ \mathrm{MHz}$ 의 교류 전압이 걸려 있다. (1) 도선 전류의 진폭, (2) 판 사이 변위 전류 중 분극 전류가 차지하는 비율, (3) 판 가장자리(유전체 속)에서 $H$ 의 진폭을 구하라.

**풀이**
(1) $C = \varepsilon_r\varepsilon_0A/d = 3.54\times10^{-12}\ \mathrm{F}$, $I_0 = \omega CV_0 = (2\pi\times10^6)(3.54\times10^{-12})(10) = 2.2\times10^{-4}\ \mathrm{A}$.
(2) $\partial\mathbf{D}/\partial t = \varepsilon_0\,\partial\mathbf{E}/\partial t + \partial\mathbf{P}/\partial t$ 이고 $\mathbf{P} = (\varepsilon_r - 1)\varepsilon_0\mathbf{E}$ 이므로 분극 전류의 비율은 $(\varepsilon_r - 1)/\varepsilon_r = 75\ \%$.
(3) 판의 반지름 $R = \sqrt{A/\pi} = 5.64\ \mathrm{mm}$. 반지름 $R$ 인 고리 안의 $d\Phi_D/dt$ 는 전체 변위 전류 $= I_0$ 이므로(가장자리 효과 무시) $H = I_0/2\pi R = 6.3\times10^{-3}\ \mathrm{A/m}$.
- 점검: $H$ 는 자유 전류와 $\partial\mathbf{D}/\partial t$ 만으로 정해지므로 유전체가 있어도 같은 도선 전류에 대해 같은 값이다. 유전체는 같은 전압에서 도선 전류를 4배로 늘릴 뿐이다.

#### ✔ 바로 확인

1. 빈칸: 편극이 시간에 따라 변할 때 흐르는 속박 전하의 전류 밀도는 (    )이다.
2. (O/X) 맥스웰 방정식은 미지수 6개에 방정식 8개이므로 일반적으로 해가 없다.
3. 물질 속 앙페르–맥스웰 법칙의 오른쪽에 들어가는 전류는 자유 전류와 무엇인가?

<details>
<summary>정답</summary>

1. $\partial\mathbf{P}/\partial t$ (분극 전류)
2. X — 두 발산 식은 회전 식이 시간이 지나도 유지해 주는 초기 조건의 구실을 하므로 서로 모순되지 않는다(전하 보존이 전제).
3. $\partial\mathbf{D}/\partial t$ (진공 변위 전류 + 분극 전류)

</details>

### ⑧ 시간에 따라 변하는 장의 경계 조건

두 매질 1, 2의 경계면에서 장이 어떻게 이어지는지는 적분형 방정식을 경계를 걸치는 아주 얇은 상자와 좁은 고리에 적용해 얻는다. $\hat{\mathbf{n}}$ 은 매질 1에서 2로 향하는 법선이다. (전자기학 3·4에서는 법선이 향하는 쪽, 곧 '위'를 매질 1로 불러 $D_1^\perp - D_2^\perp = \sigma_f$ 처럼 썼다. 번호만 바뀌었을 뿐 같은 조건이다.)

<!-- 그림 요청: 경계 조건 유도용 두 도형. 수평 경계면(위: 매질 2, 아래: 매질 1), 법선 n̂ 은 1 → 2 로 위쪽. 왼쪽: 경계를 걸치는 납작한 원통(알약 상자), 윗면·아랫면 넓이 A, 높이 ε → 0, 윗면에 D₂, 아랫면에 D₁ 화살표, 경계면 위 자유 표면 전하 σ_f 를 + 기호로. 오른쪽: 경계를 걸치는 좁은 직사각형 고리, 가로 길이 ℓ, 세로 높이 ε → 0, 위 변에 E₂∥, 아래 변에 E₁∥(반대 방향으로 도는 경로 화살표), 고리 면을 지나는 표면 전류 K_f 를 고리 면에 수직(종이를 뚫는 ⊙)으로 표시. 이름표 "ε → 0 이면 고리를 지나는 ∂B/∂t·넓이, ∂D/∂t·넓이 → 0". -->

**발산 식 — 납작한 상자** 상자의 높이를 0으로 줄이면 옆면의 기여가 사라지고 윗면과 아랫면만 남는다. $\oint\mathbf{D}\cdot d\mathbf{a} = Q_{f,\text{안}}$ 에서 $(D_2^\perp - D_1^\perp)A = \sigma_fA$, $\oint\mathbf{B}\cdot d\mathbf{a} = 0$ 에서 $B_2^\perp - B_1^\perp = 0$.

**회전 식 — 좁은 고리** 고리의 높이를 0으로 줄이면 고리가 감싼 넓이가 0이 되어 $d\Phi/dt$ 와 $d\Phi_D/dt$ 가 사라진다. **시간 미분 항은 장이 아무리 빨리 변해도 넓이와 함께 0으로 간다.** 남는 것은 경계면을 흐르는 표면 전류뿐이다. 패러데이 법칙에서 $E_2^\parallel - E_1^\parallel = 0$, 앙페르–맥스웰 법칙에서 고리를 지나는 자유 표면 전류 $K_f$ 만큼 $H^\parallel$ 이 뛴다.

| 일반적인 꼴 | 선형 매질의 꼴 |
|---|---|
| $D_2^\perp - D_1^\perp = \sigma_f$ | $\varepsilon_2E_2^\perp - \varepsilon_1E_1^\perp = \sigma_f$ |
| $B_2^\perp - B_1^\perp = 0$ | $B_2^\perp = B_1^\perp$ |
| $\mathbf{E}_2^\parallel - \mathbf{E}_1^\parallel = 0$ | $\mathbf{E}_2^\parallel = \mathbf{E}_1^\parallel$ |
| $\mathbf{H}_2^\parallel - \mathbf{H}_1^\parallel = \mathbf{K}_f\times\hat{\mathbf{n}}$ | $\dfrac{1}{\mu_2}\mathbf{B}_2^\parallel - \dfrac{1}{\mu_1}\mathbf{B}_1^\parallel = \mathbf{K}_f\times\hat{\mathbf{n}}$ |

전자기학 1·3·5에서 정적인 장에 대해 따로따로 얻은 조건이 **시간에 따라 변하는 장에서도 그대로** 성립한다는 것이 이 소절의 결론이다. 「전자기파」에서 반사·투과 계수(프레넬 식)를 구할 때 이 네 조건을 쓴다.

> [!TIP]
> **완전 도체의 경계** $\sigma \to \infty$ 인 도체 속에서는 유한한 전류를 위해 $\mathbf{E} = 0$ 이어야 하고, 패러데이 법칙으로 $\partial\mathbf{B}/\partial t = 0$ 이다(진동하는 장이라면 $\mathbf{B} = 0$). 그러면 바깥 표면에서 $E^\parallel = 0$ 이고, 진동하는 장에서는 $B^\perp = 0$ 이며, $E^\perp$ 와 $B^\parallel$ 은 표면 전하와 표면 전류가 맞춘다. 도파관과 공동 공진기의 출발 조건이다.

#### 예제 13 — 경계에서 꺾이는 장선

(1) 공기 중의 전기장 $E_1 = 1000\ \mathrm{V/m}$ 가 법선과 $40°$ 를 이루며 유리($\varepsilon_r = 5.0$, 자유 표면 전하 없음)로 들어간다. 유리 속 전기장의 크기와 법선과 이루는 각, 경계면의 속박 표면 전하 밀도를 구하라. (2) 투자율 $\mu_r = 1000$ 인 철 속 자기장선이 법선과 $89°$ 를 이루며 경계에 닿는다(자유 표면 전류 없음). 공기 쪽 자기장선과 법선이 이루는 각은?

**풀이**
(1) $E^\parallel = 1000\sin 40° = 643\ \mathrm{V/m}$ 는 연속이고, $D^\perp$ 연속에서 $E_2^\perp = E_1\cos 40°/\varepsilon_r = 766/5.0 = 153\ \mathrm{V/m}$. 따라서 $E_2 = \sqrt{643^2 + 153^2} = 661\ \mathrm{V/m}$, $\tan\theta_2 = \varepsilon_r\tan\theta_1$ 에서 $\theta_2 = 76.6°$. 속박 표면 전하는 $E^\perp$ 의 불연속에서 $\sigma_b = \varepsilon_0(E_2^\perp - E_1^\perp) = -(1 - 1/\varepsilon_r)\varepsilon_0E_1\cos 40° = -5.4\times10^{-9}\ \mathrm{C/m^2}$.
(2) 같은 방법으로 $\tan\theta_\text{공기} = \tan\theta_\text{철}/\mu_r = \tan 89°/1000 = 0.0573$, $\theta_\text{공기} = 3.3°$. (전자기학 5에서 정자기장으로 본 계산을 되짚은 것이다. 진동하는 장에서도 같은 결과가 나온다.)
- 의미: 철 속에서는 경계에 거의 나란히 달리던 자기장선이 공기로 나올 때 거의 수직으로 나온다. 투자율이 큰 철은 자기장의 '도체'처럼 행동한다. 전동기와 변압기 철심이 자기장선을 가두어 끌고 다니는 것(전자기학 5의 자기 회로)이 이 경계 조건 때문이다.

#### ✔ 바로 확인

1. (O/X) 장이 빠르게 진동하면 $E^\parallel$ 의 연속 조건에 $\partial\mathbf{B}/\partial t$ 에 의한 보정이 붙는다.
2. 빈칸: 자유 표면 전류가 없을 때 경계면에서 연속인 자기장의 성분은 $B^\perp$ 와 (    )이다.
3. 완전 도체 바깥 표면에서 0이 되는 성분 두 가지는?

<details>
<summary>정답</summary>

1. X — 고리의 넓이가 0으로 가므로 시간 미분 항은 사라진다. 경계 조건은 정적인 경우와 같다.
2. $H^\parallel$
3. $E^\parallel$ 과 $B^\perp$

</details>

### ⑨ 준정적 근사와 회로의 과도 현상

#### 회로 이론은 맥스웰 방정식의 근사이다

회로 이론은 장을 잊고 전압과 전류만 다룬다. 이것이 정당하려면 회로 전체에서 장의 변화가 '동시에' 일어난다고 볼 수 있어야 한다. 장의 변화는 빛의 속력 $c$ 로 퍼지므로, 회로의 크기 $\ell$ 을 건너는 시간 $\ell/c$ 가 신호의 변화 시간(주기 $T$)보다 훨씬 짧아야 한다.

$$
\frac{\ell}{c} \ll T \quad\Longleftrightarrow\quad \ell \ll \lambda = \frac{c}{f}
$$

이 조건에서 성립하는 근사가 **준정적 근사**(quasistatic approximation)이다. 장은 매 순간 그 순간의 전하·전류가 만드는 정적인 장과 같다고 보고(쿨롱·비오–사바르 법칙을 그대로 쓴다), 유도 기전력은 인덕터에, 변위 전류는 축전기 안에, 전하 축적은 축전기 판에만 있다고 본다. $60\ \mathrm{Hz}$ 의 파장은 5000 km 이므로 전력망을 뺀 거의 모든 회로가 준정적이지만, $1\ \mathrm{GHz}$ 의 파장은 30 cm 여서 휴대 전화 기판의 배선은 「전자기파」의 전송선으로 다루어야 한다.

#### 키르히호프 전압 법칙을 패러데이 법칙에서

저항 $R$, 인덕터 $L$, 축전기 $C$, 기전력 $\mathcal{E}(t)$ 인 전원이 직렬로 연결된 회로를 도선을 따라 한 바퀴 도는 경로로 패러데이 법칙을 적용하자. 인덕터의 선속은 경로가 코일을 따라 감기면서 생기는 $\Phi = LI$ 이다.

$$
\oint\mathbf{E}\cdot d\mathbf{l} = -\frac{d\Phi}{dt} = -L\frac{dI}{dt}
$$

왼쪽은 도선(저항이 0이면 $\mathbf{E} = 0$), 저항($IR$), 축전기 판 사이($Q/C$), 전원 내부($-\mathcal{E}$)의 기여의 합이다. 정리하면

$$
\mathcal{E}(t) - L\frac{dI}{dt} = IR + \frac{Q}{C}, \qquad I = \frac{dQ}{dt}
$$

이것이 회로 이론의 '전압 강하 $L\,dI/dt$'의 정체이다. 엄밀히는 회로를 따라 $\oint\mathbf{E}\cdot d\mathbf{l} \ne 0$ 이므로 두 점 사이의 '전압'은 경로에 따라 다르다(문제 10). 회로 이론은 변하는 선속을 모두 인덕터 속에 가두고, 인덕터 바깥에서 경로를 잡기로 약속한 것이다.

#### RL 회로 — 전류의 관성과 에너지 수지

전원 $\mathcal{E}_0$ 을 $t = 0$ 에 연결하면 $L\dot{I} + RI = \mathcal{E}_0$ 에서 $I = (\mathcal{E}_0/R)(1 - e^{-t/\tau})$, $\tau = L/R$. 전류 $I_0$ 이 흐르던 회로에서 전원을 빼고 저항으로만 닫으면 $I = I_0e^{-t/\tau}$ 이고, 저항이 낸 열은

$$
\int_0^\infty I^2R\,dt = I_0^2R\frac{\tau}{2} = \frac{1}{2}LI_0^2
$$

로, 처음 자기장에 저장된 에너지와 정확히 같다.

#### 예제 14 — 인덕터의 전류를 갑자기 끊을 때

$L = 0.50\ \mathrm{H}$ 인 전자석에 $I_0 = 2.0\ \mathrm{A}$ 가 흐른다. 스위치를 열자 코일 양 끝 사이에 남은 경로는 내부 저항 $10\ \mathrm{k\Omega}$ 인 전압계뿐이다. (1) 스위치를 연 직후 전압계에 걸리는 전압, (2) 시간 상수, (3) 전압계에서 소모되는 에너지를 구하라.

**풀이**
(1) 인덕터의 전류는 순간적으로 바뀔 수 없으므로($L\,dI/dt$ 가 무한대가 될 수 없다) 직후에도 $2.0\ \mathrm{A}$ 가 전압계로 흐른다. $V = I_0R = 2.0\times10^4\ \mathrm{V}$.
(2) $\tau = L/R = 0.50/10^4 = 50\ \mu\mathrm{s}$.
(3) $\frac{1}{2}LI_0^2 = 1.0\ \mathrm{J}$ 이 $50\ \mu\mathrm{s}$ 정도 사이에 전압계에서 열로 바뀐다.
- 의미: 12 V 회로에서도 인덕터를 갑자기 끊으면 전원 전압보다 훨씬 높은(수백 V 이상) '유도 킥'이 생겨 스위치 접점에 불꽃이 튀고 전자 소자가 망가진다. 그래서 계전기 코일에는 역방향 다이오드를 나란히 달아 전류가 돌 길을 만들어 준다. 자동차 점화 코일은 거꾸로 이 현상을 이용해 점화 플러그에 고전압을 만든다.

#### RLC 회로의 과도 응답

전원 없이 $L\ddot{Q} + R\dot{Q} + Q/C = 0$ 이고, $\gamma = R/2L$, $\omega_0 = 1/\sqrt{LC}$ 로 쓰면 STEP 2 디딤돌 3의 감쇠 진동 방정식이다.

| 경우 | 조건 | 해의 모양 |
|---|---|---|
| 약감쇠 | $R < 2\sqrt{L/C}$ | $Q = Q_0e^{-\gamma t}\cos(\omega_\mathrm{d}t + \delta)$, $\omega_\mathrm{d} = \sqrt{\omega_0^2 - \gamma^2}$ |
| 임계 감쇠 | $R = 2\sqrt{L/C}$ | $Q = (A + Bt)e^{-\gamma t}$ — 진동 없이 가장 빨리 0으로 |
| 과감쇠 | $R > 2\sqrt{L/C}$ | 두 지수 함수의 합, 느리게 0으로 |

에너지는 축전기의 전기 에너지 $Q^2/2C$ 와 인덕터의 자기 에너지 $LI^2/2$ 사이를 오가며 저항에서 줄어든다. **품질 인자** $Q_\mathrm{f} = \omega_0L/R$(전하 $Q$ 와 섞이지 않게 아래 첨자를 붙인다)는 한 라디안 진동하는 동안 잃는 에너지 비율의 역수로, 약감쇠일 때 한 주기에 에너지가 $e^{-2\pi/Q_\mathrm{f}}$ 배 정도로 준다. 같은 방정식이 고전역학 「진동」의 감쇠 진동자에 그대로 대응한다($L \leftrightarrow m$, $R \leftrightarrow b$, $1/C \leftrightarrow k$).

<!-- 그림 요청: 직렬 RLC 회로 방전의 세 경우. 가로축 t(0 ~ 2.0 ms), 세로축 축전기 전압 V_C(V), 처음 V_C = 10 V, 전류 0. L = 10 mH, C = 1.0 μF 로 고정하고 세 곡선: R = 20 Ω(약감쇠, ω_d = 9950 rad/s 로 진동하며 포락선 10e^(−1000t)), R = 200 Ω(임계 감쇠, 10(1 + γt)e^(−γt), γ = 1.0×10⁴ s⁻¹), R = 600 Ω(과감쇠, 두 지수 함수의 합, 느리게 0으로). 각 곡선에 R 값과 경우 이름을 붙이고, 약감쇠 곡선의 포락선을 점선으로 그린다. -->

#### 예제 15 — RLC 회로의 방전

$L = 10\ \mathrm{mH}$, $C = 1.0\ \mu\mathrm{F}$, $R = 20\ \Omega$ 이 직렬로 연결된 회로에서 $10\ \mathrm{V}$ 로 충전된 축전기를 $t = 0$ 에 방전시킨다. (1) $\omega_0$, $\gamma$, $\omega_\mathrm{d}$, $Q_\mathrm{f}$ 를 구하라. (2) 한 주기 뒤 축전기 전압의 최댓값과 남은 에너지 비율은? (3) 임계 감쇠가 되는 저항은?

**풀이**
(1) $\omega_0 = 1/\sqrt{(10^{-2})(10^{-6})} = 1.0\times10^4\ \mathrm{rad/s}$, $\gamma = R/2L = 1.0\times10^3\ \mathrm{s^{-1}}$, $\omega_\mathrm{d} = \sqrt{10^8 - 10^6} = 9.95\times10^3\ \mathrm{rad/s}$, $Q_\mathrm{f} = \omega_0L/R = 5.0$.
(2) $T = 2\pi/\omega_\mathrm{d} = 0.631\ \mathrm{ms}$. 진폭은 $e^{-\gamma T} = 0.53$ 배이므로 약 $5.3\ \mathrm{V}$, 에너지는 $e^{-2\gamma T} = 0.28$ 배. ($\gamma = 0.10\,\omega_0$ 이므로 STEP 2 예제 0″과 같은 수치이다.)
(3) $R_\mathrm{c} = 2\sqrt{L/C} = 2\sqrt{10^4} = 200\ \Omega$.
- 점검: $Q_\mathrm{f} = 5$ 이면 $e^{-2\pi/5} = 0.28$ 로 (2)와 맞는다.

#### ✔ 바로 확인

1. 크기 $30\ \mathrm{cm}$ 인 회로를 $100\ \mathrm{MHz}$ 로 구동한다. 준정적 근사를 써도 되는가?
2. (O/X) RL 회로에서 전원을 뺀 뒤 저항에서 나는 열의 합은 $\frac{1}{2}LI_0^2$ 이다.
3. 빈칸: 직렬 RLC 회로가 임계 감쇠가 되는 저항은 (    )이다.

<details>
<summary>정답</summary>

1. 아니다. 파장이 3 m 로 회로 크기의 10배에 불과해 위상 지연을 무시할 수 없다($\ell \ll \lambda$ 가 충분히 성립하지 않는다).
2. O
3. $2\sqrt{L/C}$

</details>

### ⑩ 교류 회로와 결합 회로 — 복소 임피던스

#### 임피던스

정상 상태의 교류에서는 모든 양을 $\tilde{X}e^{i\omega t}$ 의 실수부로 쓰면 $d/dt \to i\omega$ 이다(수학 도구 6 「진동의 복소 표현」). 각 소자의 전압과 전류의 비 $Z = \tilde{V}/\tilde{I}$ 가 **복소 임피던스**(impedance)이다.

$$
Z_R = R, \qquad Z_L = i\omega L, \qquad Z_C = \frac{1}{i\omega C}
$$

임피던스는 저항처럼 직렬·병렬로 합성하고, 평균 전력은 $\bar{P} = \frac{1}{2}\mathrm{Re}(\tilde{V}\tilde{I}^*) = \frac{1}{2}\lvert\tilde{I}\rvert^2\mathrm{Re}\,Z$ 이다. 직렬 RLC의 $Z = R + i(\omega L - 1/\omega C)$ 는 $\omega = \omega_0$ 에서 실수 $R$ 이 되어 전류가 최대가 되고(공명), 전력이 절반이 되는 두 진동수의 간격(띠너비)은 $\Delta\omega = R/L = \omega_0/Q_\mathrm{f}$ 이다. 일반물리학에서 페이저로 구한 결과들이 모두 여기에 들어 있다. 공명 곡선은 일반물리학의 시뮬레이션에서 직접 확인할 수 있으므로, 여기서는 상호 인덕턴스가 들어간 회로로 나아가자.

#### 결합 회로와 변압기

상호 인덕턴스 $M$ 으로 결합된 두 회로(1차: 전원 $\tilde{V}_1$ 과 $L_1$, 2차: $L_2$ 와 부하 $Z_\text{부하}$)의 방정식은 ④의 기전력에서

$$
\begin{aligned}
\tilde{V}_1 &= i\omega L_1\tilde{I}_1 + i\omega M\tilde{I}_2 \\
0 &= i\omega M\tilde{I}_1 + (i\omega L_2 + Z_\text{부하})\tilde{I}_2
\end{aligned}
$$

(전류의 방향은 두 코일의 선속이 서로 더해지도록 잡았다. 회로도의 **점 표시 관례**로 말하면 두 전류가 모두 점 찍힌 끝으로 들어가는 방향을 양으로 잡은 것이고, 이때 $M > 0$ 이다. 한 코일의 기준 방향을 뒤집으면 $M$ 항의 부호가 바뀐다. 아래 입력 임피던스에는 $M^2$ 만 들어가므로 이 선택과 무관하다.) 둘째 식으로 $\tilde{I}_2$ 를 없애면 1차 쪽에서 본 입력 임피던스는

$$
Z_\text{입력} = \frac{\tilde{V}_1}{\tilde{I}_1} = i\omega L_1 + \frac{\omega^2M^2}{i\omega L_2 + Z_\text{부하}}
$$

이다. 둘째 항이 2차 회로가 1차 쪽에 '비쳐 보이는' **반사 임피던스**이다. 이상적인 결합($k = 1$, $M^2 = L_1L_2$)이고 $\omega L_2 \gg \lvert Z_\text{부하}\rvert$ 이면 $Z_\text{입력} \to (L_1/L_2)Z_\text{부하}$ 이다. 같은 철심에 감은 코일의 인덕턴스는 감은 수의 제곱에 비례하므로 $L_1/L_2 = (N_1/N_2)^2$ 이고, 이것이 이상 변압기의 **임피던스 변환** $Z_\text{입력} = (N_1/N_2)^2Z_\text{부하}$ 이다. 같은 계산에서 전압비의 크기 $\lvert\tilde{V}_2/\tilde{V}_1\rvert = N_2/N_1$ 도 나온다(위상의 부호는 감은 방향과 전류의 기준 방향에 따라 정해진다).

#### 예제 16 — 실제 변압기의 입력 임피던스

$L_1 = 4.0\ \mathrm{H}$, $L_2 = 0.040\ \mathrm{H}$ 인 두 코일이 결합 계수 $k$ 로 결합되어 있고, 2차에 $1.0\ \Omega$ 의 저항이 연결되어 있다. $60\ \mathrm{Hz}$ 에서 (1) $k = 1$, (2) $k = 0.99$ 일 때 입력 임피던스를 구하고, 이상 변압기의 값과 비교하라.

**풀이** $\omega = 377\ \mathrm{rad/s}$, $\omega L_1 = 1508\ \Omega$, $\omega L_2 = 15.08\ \Omega$. 감은 수 비는 $\sqrt{L_1/L_2} = 10$ 이므로 이상 변압기라면 $Z_\text{입력} = 100\ \Omega$ 이다.
(1) $M = 0.400\ \mathrm{H}$, $\omega M = 150.8\ \Omega$. $Z_\text{입력} = 1508i + \dfrac{(150.8)^2}{1.0 + 15.08i} = (99.6 + 6.6i)\ \Omega$. 이상값에 가깝다. 작은 허수부는 $\omega L_2$ 가 $R$ 의 15배 정도로 '충분히 크지' 않아서 남는 철심 자화 전류의 몫이다.
(2) $M = 0.396\ \mathrm{H}$ 이면 $Z_\text{입력} = (97.6 + 36.5i)\ \Omega$, 크기 $104\ \Omega$, 위상 $20°$.
- 의미: 결합 계수가 1%만 줄어도 리액턴스가 다섯 배 넘게 커진다. 공유되지 않는 '누설 선속'이 1차·2차 각각에 직렬 인덕턴스처럼 붙기 때문이다. 대형 변압기에서 $k$ 를 0.99 이상으로 만드는 까닭이고, 거꾸로 $k$ 가 작은 무선 충전에서는 두 코일에 축전기를 달아 같은 진동수로 공명시켜 이 리액턴스를 상쇄한다.

<!-- 시뮬레이션 요청: 상호 인덕턴스로 결합된 두 LC(RLC) 회로. 조작 변수: 결합 계수 k(0 ~ 0.6), 두 회로의 공명 진동수 비 f₂/f₁(0.8 ~ 1.2), 각 회로의 저항(품질 인자 Q 5 ~ 200), 부하 저항. 보여 줄 것: (1) 1차 회로만 처음에 충전했을 때 두 회로의 전류 I₁(t), I₂(t) 와 에너지가 맥놀이처럼 오가는 모습(오가는 주기 ≈ 2π/(kω₀)), (2) 진동수에 따른 2차 부하 전력 곡선 — k 가 커지면 하나의 봉우리가 ω₀/√(1 ± k) 두 봉우리로 갈라지는 모습, (3) 화면 한쪽에 두 코일 그림과 공유 선속을 k 에 비례하는 선 개수로 표시. 무선 전력 전송의 '공명 결합'을 직접 조작해 보게 한다. 이미 있는 u-rlc-resonance(단일 RLC 공명)와 달리 결합(k)에 의한 진동수 갈라짐과 에너지 전달이 핵심이다. -->

#### ✔ 바로 확인

1. 빈칸: 인덕터의 복소 임피던스는 (    )이다.
2. 감은 수 비가 $N_1 : N_2 = 20 : 1$ 인 이상 변압기의 2차에 $8\ \Omega$ 스피커를 연결하면 1차 쪽에서 본 임피던스는?
3. (O/X) 결합 계수가 1보다 작으면 공유되지 않는 선속이 직렬 인덕턴스처럼 행동한다.

<details>
<summary>정답</summary>

1. $i\omega L$
2. $(20)^2\times8 = 3200\ \Omega$
3. O

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 유도 전기장도 전위의 기울기로 쓸 수 있다 | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t \ne 0$ 인 장은 기울기가 될 수 없다 | $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$. 변하는 선속을 감싼 회로에서 두 점 사이 '전압'은 경로에 따라 다르다 |
| 선속 규칙 $\mathcal{E} = -d\Phi/dt$ 는 어떤 경우에도 쓸 수 있다 | 회로를 이루는 물질의 경로가 분명하지 않으면(미끄럼 접점, 넓은 원판) 어떤 '회로'의 선속인지 정할 수 없다 | 로런츠 힘과 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ 가 언제나 옳은 출발점이다 |
| 운동 기전력의 에너지는 자기력이 공급한다 | 자기력은 속도에 수직이라 일을 하지 않는다 | 도체를 움직이는 외력이 일을 하고, 자기력은 그 일을 전류 방향으로 돌려 준다 |
| 큰 고리에서 작은 고리로의 $M$ 과 반대 방향의 $M$ 은 다르다 | 노이만 공식은 두 고리에 대해 대칭이다 | $M_{12} = M_{21}$. 계산하기 쉬운 쪽을 고르면 된다 |
| 변위 전류는 전하가 판 사이를 건너가는 것이다 | 진공의 변위 전류 $\varepsilon_0\,\partial\mathbf{E}/\partial t$ 에는 움직이는 전하가 없다 | 진공에서는 장의 변화, 유전체에서는 일부가 속박 전하의 분극 전류 $\partial\mathbf{P}/\partial t$ 이다 |
| 장이 빠르게 변하면 경계 조건이 정적인 경우와 달라진다 | 경계 고리의 넓이가 0으로 가면 시간 미분 항도 사라진다 | 네 경계 조건은 시간에 따라 변하는 장에서도 그대로이다 |
| 준정적 근사에서는 변위 전류가 어디서나 0이다 | 축전기 판 사이에서는 변위 전류가 전도 전류를 이어 준다 | 준정적 근사는 변위 전류가 **만드는 자기장의 지연과 복사**를 무시할 뿐, 축전기 속 변위 전류는 남는다 |
| 자기 에너지 $\frac{1}{2}LI^2$ 은 도선 속에 저장된다 | $\frac{1}{2\mu_0}\int B^2\,d\tau$ 는 장이 있는 모든 곳에서 적분한다 | 에너지는 장 속에 $u_B = B^2/2\mu_0$ 로 분포한다(토로이드는 코일 속 공간, 동축선은 두 도체 사이) |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원에서 완성한 맥스웰 방정식이 더 깊은 물리에서 어떤 모습으로 나타나는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 고급 전기역학 | 가우스 단위계와 SI 단위계의 변환, 그린 함수로 푸는 시간 의존 맥스웰 방정식, 자기 홀극과 쌍대성 |
| 플라스마 물리·천체물리 | 자기유체역학(MHD), 선속 동결, 자기 재결합, 다이너모 이론(지구·태양 자기장의 기원) |
| 양자 전기역학·양자장론 | 게이지 대칭에서 맥스웰 방정식 유도, 아하로노프–봄 효과(벡터 퍼텐셜의 물리적 의미) |
| 계산 전자기학 | 유한 차분 시간 영역(FDTD)법, 유한 요소법으로 맥스웰 방정식 풀기 |
| 응집 물질 물리 | 초전도체의 선속 양자화, 메타 물질(음의 굴절률), 위상 절연체의 축 전기역학 |

### 맛보기 ① 자기 홀극과 맥스웰 방정식의 대칭

진공에서 원천이 없으면 맥스웰 방정식은 $\mathbf{E} \to c\mathbf{B}$, $c\mathbf{B} \to -\mathbf{E}$ 로 바꾸어도 모양이 그대로이다(**쌍대성**). 이 대칭을 깨는 것은 자기 가우스 법칙의 0, 곧 **자기 홀극**(magnetic monopole)이 없다는 사실이다. 홀극의 자하 밀도 $\rho_m$ 과 자하 전류 $\mathbf{J}_m$ 이 있다면

$$
\nabla\cdot\mathbf{B} = \mu_0\rho_m, \qquad \nabla\times\mathbf{E} = -\mu_0\mathbf{J}_m - \frac{\partial\mathbf{B}}{\partial t}
$$

로 고쳐져 완전히 대칭이 된다. 디랙(Dirac)은 홀극이 우주에 하나라도 있으면 양자역학의 정합성 때문에 **전하가 양자화되어야 한다**는 것을 보였다. 대통일 이론들은 초기 우주에서 홀극이 생겼다고 예언하지만, 지금까지의 탐색에서는 발견되지 않았다. 고체 속 스핀 얼음에서는 홀극처럼 행동하는 들뜸이 관찰되어 연구되고 있다.

### 맛보기 ② 이상 자기유체역학의 선속 동결

전도성 유체(플라스마, 액체 금속)가 속도 $\mathbf{v}$ 로 흐르면 옴 법칙은 $\mathbf{J} = \sigma(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 이다(STEP 3 ①). 변위 전류를 무시하고($\nabla\times\mathbf{B} = \mu_0\mathbf{J}$) 패러데이 법칙에 넣으면

$$
\frac{\partial\mathbf{B}}{\partial t} = \nabla\times(\mathbf{v}\times\mathbf{B}) + \frac{1}{\mu_0\sigma}\nabla^2\mathbf{B}
$$

(**유도 방정식**)을 얻는다. 첫째 항은 흐름이 자기장선을 끌고 가는 효과, 둘째 항은 확산이다. 두 항의 비 $R_m = \mu_0\sigma vL$(자기 레이놀즈 수)이 매우 큰 태양 대기나 은하에서는 확산을 무시할 수 있고, 유체와 함께 움직이는 모든 고리의 선속이 일정하다. ②의 선속 규칙에서 $\mathcal{E} = 0$ 인 경우와 같다. 자기장선이 유체에 '얼어붙어' 함께 움직이고 꼬이며, 그 꼬임이 갑자기 풀리는 **자기 재결합**이 태양 플레어의 에너지원이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 맥스웰 방정식 | 진공·선형 매질, 준정적 근사 | 비선형·비등방 매질, 완전한 시간 의존 해, 공변 형식 |
| 유도 | 대칭성이 높은 배치의 유도 전기장 | 자기유체역학, 다이너모, 재결합 |
| 인덕턴스 | 노이만 공식, 단순한 배치 | 수치 계산(경계 요소법), 초전도 회로의 운동 인덕턴스 |
| 퍼텐셜 | $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ | 게이지 이론, 아하로노프–봄 효과 |
| 회로 | 집중 소자, RLC, 결합 회로 | 분포 소자, 전송선·도파관, 양자 회로(초전도 큐비트) |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 변압기와 무선 전력 전송

- **원리** 상호 인덕턴스와 반사 임피던스(⑩), 결합 계수와 누설 인덕턴스(예제 16).
- **어디에 쓰이나** 전력망의 변압기는 얇은 규소 강판 철심으로 $k \approx 1$ 을 만들고 맴돌이 전류 손실을 줄인다. 스마트폰 무선 충전과 전기차 무선 충전은 $k$ 가 작은 대신 1차·2차를 같은 진동수로 공명시켜 전력을 보낸다. 거리가 멀어지면 $M$ 이 거리의 세제곱에 반비례해 급격히 줄어든다(문제 17).

### 사례 2. 유도 가열과 맴돌이 전류 제동

- **원리** 변하는 자기장이 도체 속에 유도 전기장을 만들고, 그 전기장이 맴돌이 전류와 줄 열을 낳는다(③, 예제 10의 $J = \sigma E$).
- **어디에 쓰이나** 인덕션 레인지(수십 kHz), 금속 용해로, 반도체 결정 성장로의 유도 가열. 열차·놀이 기구의 맴돌이 전류 제동은 렌츠 법칙으로 마찰 없이 속도를 줄인다.

### 사례 3. 베타트론과 전류 센서

- **원리** 유도 전기장에 의한 가속과 베타트론 조건(예제 5), 상호 인덕턴스로 전류를 재는 원리(예제 7).
- **어디에 쓰이나** 베타트론은 20세기 중반 의료·산업용 X선원으로 쓰였다. 오늘날 전류 측정에 쓰는 로고스키 코일과 전류 변압기는 도선을 감싼 코일에 유도되는 기전력 $M\,dI/dt$ 로 수천 A 의 전류를 회로를 끊지 않고 잰다.

### 사례 4. 지자기 유도 전류와 우주 기상

- **원리** 태양 폭풍으로 지구 자기장이 빠르게 변하면 지표에 유도 전기장(수 V/km 정도)이 생기고, 긴 송전선과 파이프라인이 거대한 '회로'가 된다.
- **어디에 쓰이나** 1989년 캐나다 퀘벡 대정전은 이런 지자기 유도 전류가 변압기를 손상시켜 일어났다. 전력 회사와 우주 기상 기관은 지자기 변화를 감시해 송전망을 보호한다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 전력 시스템 엔지니어 | 변압기·송전망 설계, 과도 현상과 낙뢰 보호 | 전기공학과, 물리학과 |
| 전자기 적합성(EMC) 엔지니어 | 회로 사이의 유도 결합과 잡음 억제 | 전자공학과, 전파공학과 |
| 가속기 물리학자 | 가속 공동, 자석 설계, 빔 동역학 | 물리학과, 원자핵공학과 |
| 플라스마·핵융합 연구원 | 토카막의 유도 전류 구동, 자기 가둠 | 물리학과, 원자핵공학과 |
| 의료 영상 연구원 | MRI 경사 자장 코일의 유도 효과, RF 코일 설계 | 의공학과, 물리학과 |
| 우주 기상 연구원 | 지자기 폭풍 예보, 유도 전류 위험 평가 | 천문우주학과, 지구과학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 노이만 공식을 수치 적분으로 계산하기

**목표** 같은 축 위에 놓인 두 원형 고리(반지름 $a$, $b$, 중심 거리 $z$)의 상호 인덕턴스를 노이만 공식의 이중 적분으로 직접 계산하고, 멀리 떨어진 경우의 쌍극자 근사와 비교한다.

**준비** python(numpy, scipy) 또는 스프레드시트

**과정**
1. 두 고리 위의 점을 각도 $\phi_1$, $\phi_2$ 로 나타내면 $d\mathbf{l}_1\cdot d\mathbf{l}_2 = ab\cos(\phi_1 - \phi_2)\,d\phi_1d\phi_2$, $\lvert\mathbf{r}_2 - \mathbf{r}_1\rvert = \sqrt{a^2 + b^2 + z^2 - 2ab\cos(\phi_1 - \phi_2)}$ 임을 확인한다.
2. 피적분 함수가 $\phi = \phi_1 - \phi_2$ 에만 의존하므로 이중 적분이 다음 단일 적분이 됨을 보인다.
$$
M = \frac{\mu_0ab}{2}\int_0^{2\pi}\frac{\cos\phi\,d\phi}{\sqrt{a^2 + b^2 + z^2 - 2ab\cos\phi}}
$$
3. $a = b = 5.0\ \mathrm{cm}$ 로 두고 $z = 5, 10, 20, 50\ \mathrm{cm}$ 에서 사다리꼴 공식(점 1000개)이나 `scipy.integrate.quad` 로 $M$ 을 계산한다. 예시 코드의 뼈대:
```python
import numpy as np
from scipy.integrate import quad
mu0 = 4e-7*np.pi
def M(a, b, z):
    f = lambda p: np.cos(p)/np.sqrt(a*a + b*b + z*z - 2*a*b*np.cos(p))
    return mu0*a*b/2*quad(f, 0, 2*np.pi)[0]
```
4. 쌍극자 근사 $M_\text{쌍극자} = \dfrac{\mu_0\pi a^2b^2}{2z^3}$ 과 비교해 표를 채운다.
5. (더 해 보기) 계산을 $a$ 와 $b$ 를 바꾸어 되풀이해 $M_{12} = M_{21}$ 을 수치로 확인한다.

**결과 기록**

| $z$ (cm) | $M$ 수치 적분 (nH) | $M_\text{쌍극자}$ (nH) | 비 $M/M_\text{쌍극자}$ |
|---|---|---|---|
| 5 | | | |
| 10 | | | |
| 20 | | | |
| 50 | | | |

**생각해 보기**
1. 비가 1에 다가가는 거리는 고리 반지름의 몇 배인가? 무선 충전 패드의 코일 간격과 비교해 보자.
2. $z \to 0$, $a = b$ 이면 적분이 발산한다. 물리적으로 어떤 상황이며, 실제 도선에서는 무엇이 발산을 막는가?

### 활동 B. (실험) 두 코일의 상호 인덕턴스와 거리의 관계

**목표** 함수 발생기로 1차 코일에 교류를 흘리고 2차 코일의 유도 기전력을 재어, $M$ 이 거리에 따라 어떻게 줄어드는지 확인한다.

**준비물** 같은 축에 놓을 수 있는 원형 코일 2개(지름 약 5 cm, 수십~수백 회), 함수 발생기, 오실로스코프(2채널), $10\ \Omega$ 정도의 전류 감지 저항, 자, 비자성 받침대

**과정**
1. 1차 코일에 전류 감지 저항을 직렬로 연결하고 함수 발생기로 10~50 kHz 의 사인파를 흘린다. 저항 양 끝 전압으로 전류 진폭 $I_0$ 을 구한다.
2. 2차 코일을 오실로스코프에 직접 연결해 기전력 진폭 $\mathcal{E}_0$ 을 잰다. $M = \mathcal{E}_0/(\omega I_0)$.
3. 두 코일 중심 거리 $z$ 를 1 cm 부터 15 cm 까지 바꾸며 반복한다.
4. 두 코일의 역할을 바꾸어(2차에 전류, 1차에서 측정) 같은 거리에서 $M$ 을 비교한다.
5. $\log M$ – $\log z$ 그래프를 그려 먼 거리에서의 기울기를 구하고 활동 A의 계산과 비교한다.

**생각해 보기**
1. 먼 거리의 기울기가 $-3$ 에 가까운 까닭을 쌍극자장으로 설명해 보자.
2. 진동수를 너무 높이면(수 MHz) 측정한 $M$ 이 진동수에 따라 변하기 시작한다. 코일의 도선 사이 전기 용량과 준정적 근사를 써서 설명해 보자.
3. 과정 4에서 두 값이 다르게 나왔다면 어떤 실험적 원인을 의심할 수 있는가?

> [!WARNING]
> **안전 수칙** 함수 발생기와 오실로스코프는 접지 단자를 같은 쪽에 연결해 접지 고리가 생기지 않게 한다. 전력 증폭기를 써서 큰 전류를 흘릴 때는 코일이 뜨거워질 수 있으므로 수 분마다 온도를 확인한다. 인덕턴스가 큰 코일에 직류를 흘리다 갑자기 끊으면 높은 유도 전압이 생기므로(예제 14) 연결을 바꿀 때는 출력을 먼저 끈다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 원점 근처의 영역에서 자기장이 $\mathbf{B} = B_0(t/\tau)\hat{\mathbf{z}}$ 로 균일하게 늘어난다. (1) $\mathbf{E}_1 = \dfrac{B_0}{2\tau}(y\hat{\mathbf{x}} - x\hat{\mathbf{y}})$ 가 패러데이 법칙을 만족함을 보이시오. (2) $\mathbf{E}_2 = \dfrac{B_0}{\tau}y\hat{\mathbf{x}}$ 도 만족하는가? (3) 실제 유도 전기장을 하나로 정하려면 무엇이 더 필요한가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 만족한다 (2) 만족한다 (3) 대칭성·경계 조건(원천의 배치)

(1) $(\nabla\times\mathbf{E}_1)_z = \partial_xE_y - \partial_yE_x = -\dfrac{B_0}{2\tau} - \dfrac{B_0}{2\tau} = -\dfrac{B_0}{\tau} = -\dfrac{\partial B_z}{\partial t}$.
(2) $(\nabla\times\mathbf{E}_2)_z = 0 - \dfrac{B_0}{\tau} = -\dfrac{B_0}{\tau}$. 역시 만족한다. 두 장의 차이 $\mathbf{E}_2 - \mathbf{E}_1 = \dfrac{B_0}{2\tau}(y\hat{\mathbf{x}} + x\hat{\mathbf{y}}) = \nabla\left(\dfrac{B_0xy}{2\tau}\right)$ 는 회전이 없는 기울기 장이다.
(3) 회전만으로는 장이 정해지지 않는다. 발산($\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$)과 경계 조건(예: 원통 대칭인 솔레노이드라면 $\mathbf{E}$ 는 원을 따라 돈다 → $\mathbf{E}_1$)이 있어야 한다. 헬름홀츠 정리의 내용이다. $\mathbf{E}_2$ 는 같은 자기장에 바깥 전하가 만든 장이 더해진 경우이다.

</details>

**2.** 지름 $1.0\ \mathrm{mm}$ 인 구리 도선($\sigma = 5.96\times10^7\ \mathrm{S/m}$)에 $3.0\ \mathrm{A}$ 가 흐른다. 도선 속 전기장의 세기와, 도선 $10\ \mathrm{m}$ 의 양 끝 전위차를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E = 6.4\times10^{-2}\ \mathrm{V/m}$, $\Delta V = 0.64\ \mathrm{V}$

$J = I/\pi r^2 = 3.0/[\pi(5.0\times10^{-4})^2] = 3.82\times10^6\ \mathrm{A/m^2}$, $E = J/\sigma = 6.41\times10^{-2}\ \mathrm{V/m}$, $\Delta V = E\ell = 0.64\ \mathrm{V}$. 이 전기장은 회로 곳곳 표면에 쌓인 전하가 만든다(①).

</details>

**3.** 단위 길이당 $n_2 = 2000$ 회 감긴 긴 솔레노이드 속에 반지름 $R_1 = 1.0\ \mathrm{cm}$, $N_1 = 100$ 회인 짧은 코일이 같은 축으로 들어 있다. 상호 인덕턴스를 구하시오. 짧은 코일에 전류를 흘려 긴 솔레노이드의 선속을 구하는 것이 왜 어려우며, 그래도 답이 같은 까닭은?

<details>
<summary>정답 및 해설</summary>

**정답** $M = 7.9\times10^{-5}\ \mathrm{H}$

긴 솔레노이드의 장 $\mu_0n_2I$ 가 짧은 코일을 지나는 선속은 $N_1\mu_0n_2I\pi R_1^2$ 이므로 $M = \mu_0n_2N_1\pi R_1^2 = (4\pi\times10^{-7})(2000)(100)\pi(1.0\times10^{-4}) = 7.90\times10^{-5}\ \mathrm{H}$. 반대 방향은 짧은 코일이 만드는 복잡한 장이 솔레노이드의 각 고리를 지나는 선속을 모두 더해야 해서 어렵다. 노이만 공식의 대칭성 때문에 결과는 같다.

</details>

**4.** 평면 $z = 0$ 에 $\mathbf{K}_f = 50\hat{\mathbf{x}}\ \mathrm{A/m}$ 의 표면 전류가 흐르고 양쪽은 진공이다. (1) 경계 조건으로 $z = 0$ 바로 위와 바로 아래의 $\mathbf{B}$ 의 차이(크기와 방향)를 구하시오. (2) 네 경계 조건 가운데 이 판에서 불연속인 성분은 어느 것인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathbf{B}_\text{위} - \mathbf{B}_\text{아래} = \mu_0\mathbf{K}_f\times\hat{\mathbf{z}} = -6.3\times10^{-5}\hat{\mathbf{y}}\ \mathrm{T}$ (2) 나란한 자기장 성분 $B_y$

(1) $\hat{\mathbf{n}} = \hat{\mathbf{z}}$(아래 → 위), $\hat{\mathbf{x}}\times\hat{\mathbf{z}} = -\hat{\mathbf{y}}$, 크기 $\mu_0K = 6.28\times10^{-5}\ \mathrm{T}$. 실제로 무한 면전류의 장은 위에서 $-\frac{1}{2}\mu_0K\hat{\mathbf{y}}$, 아래에서 $+\frac{1}{2}\mu_0K\hat{\mathbf{y}}$ 로(전자기학 4) 차이가 맞다.
(2) 표면 전하가 없으므로 $E^\perp$, $E^\parallel$, $B^\perp$ 은 연속이고, $B^\parallel$(여기서는 $B_y$)만 $\mu_0K$ 만큼 뛴다.

</details>

**5.** MRI 장치의 $3.0\ \mathrm{T}$ 자기장이 지름 $0.60\ \mathrm{m}$, 길이 $1.5\ \mathrm{m}$ 인 원통 속에 균일하게 있다고 어림하자. 자기 에너지 밀도와 원통 속 에너지를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $u_B = 3.6\times10^6\ \mathrm{J/m^3}$, $W \approx 1.5\ \mathrm{MJ}$

$u_B = B^2/2\mu_0 = 9.0/(2\times1.257\times10^{-6}) = 3.58\times10^6\ \mathrm{J/m^3}$. 부피 $\pi(0.30)^2(1.5) = 0.424\ \mathrm{m^3}$ 이므로 $W = 1.52\times10^6\ \mathrm{J}$. 바깥으로 새는 장까지 포함하면 실제 값은 이보다 크다. 초전도 자석이 갑자기 상전도 상태로 바뀌면(퀜치) 이 에너지가 짧은 시간에 열로 바뀌므로 안전 장치가 필요하다.

</details>

### 응용

**6.** 자기 쌍극자 모멘트 $m = 1.0\ \mathrm{A\cdot m^2}$ 인 작은 자석이 반지름 $b = 1.0\ \mathrm{cm}$ 인 도선 고리의 축을 따라 축 방향을 향한 채 $v = 1.0\ \mathrm{m/s}$ 로 일정하게 지나간다. (1) 자석이 고리 중심에서 $z$ 에 있을 때 고리의 선속이 $\Phi = \dfrac{\mu_0mb^2}{2(b^2 + z^2)^{3/2}}$ 임을 노이만 공식의 대칭성으로 설명하시오. (2) 기전력의 크기가 최대인 위치와 그 값을 구하시오. (3) 자석이 아주 먼 곳에서 고리 중심까지 오는 동안 기전력의 시간 적분은?

<!-- 그림 요청: 문항 6의 배치. z 축을 따라 놓인 수평 원형 고리(반지름 b, 중심 원점)와 축 위 z 위치의 작은 막대자석(N 극이 +z 를 향함), 자석의 속도 v 화살표(−z 방향, 고리 쪽으로). 자석과 고리 중심 사이 거리 z 를 치수선으로 표시. -->

<details>
<summary>정답 및 해설</summary>

**정답** (2) $z = \pm b/2$ 에서 $5.4\ \mathrm{mV}$ (3) $6.3\times10^{-5}\ \mathrm{V\cdot s}$

(1) 고리에 전류 $I$ 를 흘렸을 때 축 위 $z$ 의 장은 $B_z = \dfrac{\mu_0Ib^2}{2(b^2 + z^2)^{3/2}}$ 이고, 작은 고리(자석)의 선속은 $B_z\cdot$(유효 넓이)이다. 쌍극자 $m$ 을 넓이 $A$, 전류 $I'$ 인 작은 고리로 보면 $M = B_zA/I$ 이고, 대칭성으로 자석이 고리에 만드는 선속은 $MI' = \dfrac{\mu_0b^2}{2(b^2 + z^2)^{3/2}}I'A$, $I'A = m$.
(2) $\lvert\mathcal{E}\rvert = \left\lvert\dfrac{d\Phi}{dz}\right\rvert v = \dfrac{3\mu_0mb^2zv}{2(b^2 + z^2)^{5/2}}$. $z/(b^2 + z^2)^{5/2}$ 를 미분해 0으로 놓으면 $b^2 + z^2 - 5z^2 = 0$, $z = b/2$. 대입하면 $\lvert\mathcal{E}\rvert_\text{max} = 5.40\times10^{-3}\ \mathrm{V}$.
(3) $\int\mathcal{E}\,dt = -\Delta\Phi$ 이므로 크기는 $\Phi(0) = \mu_0m/2b = 6.28\times10^{-5}\ \mathrm{Wb}$. 속력과 무관하다. 빠르게 지나가면 기전력이 크고 짧을 뿐 넓이는 같다.

</details>

**7.** 반지름 $a = 0.50\ \mathrm{mm}$ 인 평행한 두 긴 도선이 중심 간격 $d = 5.0\ \mathrm{mm}$ 로 놓여 서로 반대 방향 전류를 나른다(쌍선). 도선 내부의 장을 무시하고 $d \gg a$ 로 어림해 단위 길이당 자체 인덕턴스를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $L/\ell \approx \dfrac{\mu_0}{\pi}\ln\dfrac{d}{a} = 9.2\times10^{-7}\ \mathrm{H/m}$

두 도선 사이 평면에서 각 도선의 장은 같은 방향으로 더해진다. 길이 $\ell$ 의 사각형(두 도선 사이 너비 $d - 2a$ 정도)을 지나는 선속은 $\Phi = 2\displaystyle\int_a^{d-a}\frac{\mu_0I}{2\pi s}\ell\,ds = \frac{\mu_0I\ell}{\pi}\ln\frac{d - a}{a}$. $d \gg a$ 이면 $\ln(d/a)$ 로 어림해 $L/\ell = (4\times10^{-7})\ln 10 = 9.2\times10^{-7}\ \mathrm{H/m}$. ($\ln 9$ 로 계산하면 $8.8\times10^{-7}$ 이다.) 도선 내부의 장을 포함하면 두 도선에 대해 $2\times\mu_0/8\pi = 1.0\times10^{-7}\ \mathrm{H/m}$ 이 더해진다(예제 9와 같은 방법).

</details>

**8.** 크기 $50\ \mathrm{cm}$ 인 회로를 (1) $60\ \mathrm{Hz}$, (2) $100\ \mathrm{MHz}$, (3) $1\ \mathrm{GHz}$ 로 구동한다. 각 경우 파장을 구하고 준정적 근사를 쓸 수 있는지 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 5000 km — 쓸 수 있다 (2) 3.0 m — 경계(위상 지연이 수십 도) (3) 0.30 m — 쓸 수 없다

$\lambda = c/f$. (2)는 $\ell/\lambda \approx 0.17$ 이므로 회로를 가로지르는 위상 지연이 약 $60°$ 로 무시할 수 없다. (3)은 회로가 파장보다 커서 전송선·안테나로 다뤄야 한다.

</details>

**9.** 직렬 RLC 회로에서 $R = 10\ \Omega$, $L = 2.0\ \mathrm{mH}$, $C = 50\ \mathrm{nF}$ 이고 진폭 $5.0\ \mathrm{V}$ 의 교류로 구동한다. (1) 공명 진동수, (2) 품질 인자와 띠너비(Hz), (3) 공명에서 축전기 전압의 진폭을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $15.9\ \mathrm{kHz}$ (2) $Q_\mathrm{f} = 20$, $\Delta f = 796\ \mathrm{Hz}$ (3) $100\ \mathrm{V}$

(1) $\omega_0 = 1/\sqrt{LC} = 1.0\times10^5\ \mathrm{rad/s}$, $f_0 = 15.9\ \mathrm{kHz}$. (2) $Q_\mathrm{f} = \omega_0L/R = 20$, $\Delta\omega = R/L = 5000\ \mathrm{rad/s}$, $\Delta f = 796\ \mathrm{Hz}$. (3) 공명에서 $I_0 = V_0/R = 0.50\ \mathrm{A}$, $V_C = I_0/(\omega_0C) = 0.50/(10^5\times5\times10^{-8}) = 100\ \mathrm{V} = Q_\mathrm{f}V_0$. 전원 전압의 20배가 축전기에 걸린다. 공명 회로의 부품 내압을 고를 때 주의할 점이다.

</details>

### 융합·서술형

**10.** 긴 솔레노이드를 둥글게 감싸는 고리가 저항 $R_1 = 100\ \Omega$ 과 $R_2 = 900\ \Omega$ 두 개로 이루어져 있고, 두 저항의 연결점 P, Q에 이상적인 전압계 두 개가 연결되어 있다. 전압계 V₁ 의 도선은 $R_1$ 쪽으로, V₂ 의 도선은 $R_2$ 쪽으로 늘어져 있어 둘 다 솔레노이드를 감싸지 않는다. 솔레노이드 선속이 $d\Phi/dt = 1.0\ \mathrm{V}$ 로 변할 때 (1) 고리의 전류, (2) 두 전압계의 읽음을 구하고, (3) 같은 두 점 P, Q에 연결한 두 전압계가 서로 다른 값을 읽는 까닭을 맥스웰 방정식으로 서술하시오.

<!-- 그림 요청: 문항 10의 회로. 가운데 원형 단면의 솔레노이드(⊙ 표시, 선속 Φ 증가). 이를 둘러싼 원형 고리: 왼쪽 반원에 저항 R₁ = 100 Ω, 오른쪽 반원에 저항 R₂ = 900 Ω, 위 연결점 P, 아래 연결점 Q. 전압계 V₁ 은 고리 왼쪽 바깥에 놓이고 P, Q 에서 왼쪽으로 도선이 뻗는다. 전압계 V₂ 는 고리 오른쪽 바깥에 놓이고 P, Q 에서 오른쪽으로 도선이 뻗는다. 두 전압계 회로 모두 솔레노이드를 감싸지 않음을 분명히 그린다. 값(읽음)은 표시하지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.0\ \mathrm{mA}$ (2) V₁: $0.10\ \mathrm{V}$, V₂: $0.90\ \mathrm{V}$(두 계기의 단자를 같은 방향으로 연결하면 부호가 반대) (3) 아래

(1) 고리 한 바퀴의 기전력이 $1.0\ \mathrm{V}$ 이므로 $I = 1.0/(100 + 900) = 1.0\ \mathrm{mA}$.
(2) V₁ 과 $R_1$ 이 이루는 고리는 변하는 선속을 감싸지 않으므로 그 고리에서 $\oint\mathbf{E}\cdot d\mathbf{l} = 0$ 이고, 전압계는 $R_1$ 양 끝의 $IR_1 = 0.10\ \mathrm{V}$ 를 읽는다. 같은 이유로 V₂ 는 $IR_2 = 0.90\ \mathrm{V}$ 를 읽는다. P → Q 방향으로 보면 $R_1$ 을 지나는 쪽과 $R_2$ 를 지나는 쪽에서 전류의 방향이 반대이므로 같은 극성으로 연결한 두 계기의 부호는 반대이다.
(3) 패러데이 법칙에서 $\nabla\times\mathbf{E} \ne 0$ 인 영역(솔레노이드)을 감싸는 경로와 감싸지 않는 경로는 선적분이 다르다. 전압계가 재는 것은 계기 도선을 포함한 경로를 따른 $\int\mathbf{E}\cdot d\mathbf{l}$ 이고, 두 경로 사이에 변하는 선속이 끼어 있으므로 값이 다르다. 'P와 Q 사이의 전위차'라는 양 자체가 정의되지 않는다.

**채점 포인트** ① 전류 1.0 mA ② 각 계기의 읽음이 자기 쪽 저항의 전압 강하임을 경로 논증으로 보임 ③ 유도 전기장이 비보존장이어서 전위차가 경로에 의존한다는 결론

</details>

**11.** 앙페르–맥스웰 법칙에 변위 전류 항이 없다고 하자. (1) 이때 맥스웰 방정식이 전하 보존과 어떻게 충돌하는지 보이시오. (2) 변위 전류를 넣은 맥스웰 방정식에서 연속 방정식이 **유도됨**을 보이고, 이것이 "발산 식은 초기 조건"이라는 말과 어떻게 이어지는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** (1) $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ 에 발산을 취하면 $\nabla\cdot\mathbf{J} = 0$ 이 강요된다. 전하가 쌓이거나 줄어드는 곳($\partial\rho/\partial t \ne 0$)에서 연속 방정식 $\nabla\cdot\mathbf{J} = -\partial\rho/\partial t$ 와 모순이다. 축전기 충전처럼 흔한 상황을 법칙이 금지하게 된다.
(2) $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$ 의 발산은 $0 = \mu_0\nabla\cdot\mathbf{J} + \mu_0\varepsilon_0\,\partial(\nabla\cdot\mathbf{E})/\partial t$ 이고, 가우스 법칙 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ 를 쓰면 $\nabla\cdot\mathbf{J} + \partial\rho/\partial t = 0$ 이다. 거꾸로 전하가 보존된다고 하면, 이 식은 $\partial(\nabla\cdot\mathbf{E} - \rho/\varepsilon_0)/\partial t = 0$ 을 뜻한다. 처음 한 순간 가우스 법칙이 성립하면 회전 식이 그것을 계속 유지한다. 그래서 장의 시간 변화를 정하는 것은 두 회전 식이고, 두 발산 식은 초기 조건의 구실을 한다.

**채점 포인트** ① 회전의 발산이 0이라는 항등식 사용 ② 가우스 법칙과 결합해 연속 방정식 도출 ③ 발산 식이 시간에 따라 보존된다는 논리(초기 조건)

</details>

**12.** 초전도 고리 위에 자석을 떨어뜨리면 자석이 고리 위에 떠 있을 수 있다. 렌츠 법칙과 "초전도 고리를 지나는 선속은 일정하다"는 성질로 이 현상을 설명하고, 같은 고리가 보통 구리로 되어 있으면 어떻게 달라지는지 에너지의 관점에서 서술하시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** 초전도 고리는 $R = 0$ 이므로 $\mathcal{E} = -d\Phi/dt = IR = 0$, 곧 선속이 처음 값(0)으로 유지된다. 자석이 다가와 바깥 선속이 늘면 고리에 반대 방향 전류가 흘러 선속을 정확히 상쇄하고, 이 전류는 자석과 반대 극성의 쌍극자처럼 작용해 자석을 밀어낸다. 반발력은 자석이 가까울수록 커지므로 중력과 같아지는 높이에서 자석이 뜬다. 전류는 저항이 없어 줄어들지 않고 에너지는 고리의 자기장에 저장된다. 구리 고리에서는 유도 전류가 $IR$ 로 열을 내며 줄어들므로 자석이 움직이는 동안에만 제동력이 작용한다. 자석은 천천히 떨어지다가 결국 고리 위에 내려앉고, 줄어든 퍼텐셜 에너지는 열로 바뀐다.

**채점 포인트** ① $R = 0$ 이면 선속 일정 ② 유도 전류의 방향과 반발 ③ 구리에서는 저항 손실로 정지 상태에서 힘이 사라짐(에너지가 열로)

</details>

### 실력 다지기

**13.** 예제 1·9의 동축 케이블($a = 0.50\ \mathrm{mm}$, $b = 2.0\ \mathrm{mm}$)에 폴리에틸렌($\varepsilon_r = 2.25$, $\mu_r = 1$)이 채워져 있다. 높은 진동수에서 내부 인덕턴스를 무시하고 (1) 단위 길이당 인덕턴스 $L'$ 과 전기 용량 $C'$, (2) $1/\sqrt{L'C'}$, (3) $\sqrt{L'/C'}$ 를 구하시오. (2)의 값이 뜻하는 것을 추측해 보시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $L' = 2.77\times10^{-7}\ \mathrm{H/m}$, $C' = 9.03\times10^{-11}\ \mathrm{F/m}$ (2) $2.0\times10^8\ \mathrm{m/s}$ (3) $55\ \Omega$

(1) $L' = \dfrac{\mu_0}{2\pi}\ln\dfrac{b}{a}$, $C' = \dfrac{2\pi\varepsilon_r\varepsilon_0}{\ln(b/a)}$. (2) $L'C' = \mu_0\varepsilon_r\varepsilon_0$ 로 로그가 상쇄되어 $1/\sqrt{L'C'} = c/\sqrt{\varepsilon_r} = c/1.5 = 2.0\times10^8\ \mathrm{m/s}$. 배치와 무관하게 매질 속 빛의 속력이 나온다. 케이블을 따라 신호가 이 속력으로 전파된다는 뜻이며, 「전자기파」의 전송선(동축선) 이론에서 확인한다. (3) $\sqrt{L'/C'} = 55\ \Omega$ 은 이 케이블의 **특성 임피던스**로, 실제 동축 케이블의 50 Ω, 75 Ω 규격과 같은 크기이다.

</details>

**14.** 두 코일의 자체 인덕턴스가 $L_1 = 4.0\ \mathrm{mH}$, $L_2 = 9.0\ \mathrm{mH}$ 이다. 두 코일을 직렬로 연결해 전체 인덕턴스를 재었더니, 한 방향으로 연결하면 $19\ \mathrm{mH}$, 한쪽 코일의 연결을 뒤집으면 $7.0\ \mathrm{mH}$ 였다. (1) $M$ 과 결합 계수 $k$ 를 구하시오. (2) 이 두 코일로 만들 수 있는 직렬 인덕턴스의 이론적 최댓값과 최솟값은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $M = 3.0\ \mathrm{mH}$, $k = 0.50$ (2) $25\ \mathrm{mH}$, $1.0\ \mathrm{mH}$

(1) 직렬 연결에서 같은 전류 $I$ 가 흐르면 에너지 $W = \frac{1}{2}(L_1 + L_2 \pm 2M)I^2$ 이므로 $L_\pm = L_1 + L_2 \pm 2M$. $L_+ - L_- = 4M = 12\ \mathrm{mH}$, $M = 3.0\ \mathrm{mH}$. $k = 3.0/\sqrt{36} = 0.50$.
(2) $\lvert M\rvert \le \sqrt{L_1L_2} = 6.0\ \mathrm{mH}$ 이므로 $L_\pm$ 는 $13 \pm 12$, 곧 최대 $25\ \mathrm{mH}$, 최소 $1.0\ \mathrm{mH}$($= (\sqrt{L_1} - \sqrt{L_2})^2$). 최솟값도 음수가 될 수 없다는 것이 $W \ge 0$ 의 결과이다.

</details>

**15.** 인덕턴스 $L = 50\ \mathrm{mH}$ 인 코일과 미지의 축전기·저항으로 된 직렬 RLC 회로를 방전시키며 축전기 전압을 기록했더니(모의 자료), 같은 부호의 연속한 최댓값이 $10.0\ \mathrm{V}$, $6.0\ \mathrm{V}$, $3.6\ \mathrm{V}$ 이고 그 시간 간격이 $2.0\ \mathrm{ms}$ 였다. 회로의 저항 $R$, 전기 용량 $C$, 품질 인자를 구하시오.

<!-- 그림 요청: 문항 15의 모의 자료 그래프. 가로축 시간 t(0 ~ 6 ms), 세로축 축전기 전압 V_C(−10 ~ 10 V). 감쇠 진동 곡선 V = 10 e^(−γt) cos(2πt/T), T = 2.0 ms, 연속한 양의 최댓값이 t = 0, 2, 4 ms 에서 10.0, 6.0, 3.6 V 가 되도록 그리고, 세 최댓값에 점과 수치 이름표를 단다. 감쇠 포락선(점선)도 함께. -->

<details>
<summary>정답 및 해설</summary>

**정답** $R = 26\ \Omega$, $C = 2.0\ \mu\mathrm{F}$, $Q_\mathrm{f} \approx 6.2$

연속한 최댓값의 비가 $0.60 = e^{-\gamma T}$ 이므로 $\gamma = \ln(1/0.6)/T = 0.511/0.0020 = 255\ \mathrm{s^{-1}}$, $R = 2L\gamma = 25.5\ \Omega$. $\omega_\mathrm{d} = 2\pi/T = 3142\ \mathrm{rad/s}$, $\omega_0^2 = \omega_\mathrm{d}^2 + \gamma^2 = 9.935\times10^6\ \mathrm{s^{-2}}$, $C = 1/(L\omega_0^2) = 2.01\times10^{-6}\ \mathrm{F}$. $Q_\mathrm{f} = \omega_0L/R = 3152\times0.050/25.5 = 6.2$. 감쇠가 약해 $\omega_0 \approx \omega_\mathrm{d}$ 로 계산해도 $C$ 는 0.7% 밖에 다르지 않다.

</details>

**16.** 평행판 축전기의 판 사이에 두께 $1.0\ \mathrm{mm}$ 인 두 층이 겹쳐 있다. 층 1은 $\varepsilon_1 = 2\varepsilon_0$, $\sigma_1 = 1.0\times10^{-10}\ \mathrm{S/m}$, 층 2는 $\varepsilon_2 = 4\varepsilon_0$, $\sigma_2 = 1.0\times10^{-10}\ \mathrm{S/m}$ 이다. 두 판 사이에 $100\ \mathrm{V}$ 를 걸고 오래 기다린 정상 상태에서 (1) 각 층의 전기장, (2) 두 층의 경계면에 쌓인 자유 표면 전하 밀도를 구하시오. (3) 경계면에 자유 전하가 쌓이지 않을 조건은?

<!-- 그림 요청: 문항 16의 배치. 위아래 평행판(위 +, 아래 −, 전압 100 V), 판 사이 두 층: 위층 "층 1: ε₁ = 2ε₀, σ₁, 두께 1.0 mm", 아래층 "층 2: ε₂ = 4ε₀, σ₂, 두께 1.0 mm". 층 경계면을 굵은 점선으로 표시하고 "σ_f = ?" 이름표. 전류 J 를 아래로 향한 화살표로 두 층에 하나씩. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $E_1 = E_2 = 5.0\times10^4\ \mathrm{V/m}$ (2) $8.9\times10^{-7}\ \mathrm{C/m^2}$ (3) $\varepsilon_1/\sigma_1 = \varepsilon_2/\sigma_2$

(1) 정상 상태에서는 경계면에 전하가 더 쌓이지 않으므로 $J$ 가 연속이다: $\sigma_1E_1 = \sigma_2E_2$. 여기서 $\sigma_1 = \sigma_2$ 이므로 $E_1 = E_2$, $E_1d + E_2d = 100\ \mathrm{V}$ 에서 $E = 5.0\times10^4\ \mathrm{V/m}$.
(2) 경계 조건 $D_2^\perp - D_1^\perp = \sigma_f$ 에서($\hat{\mathbf{n}}$ 은 층 1 → 층 2, 전기장 방향) $\sigma_f = (\varepsilon_2 - \varepsilon_1)E = 2\varepsilon_0(5.0\times10^4) = 8.9\times10^{-7}\ \mathrm{C/m^2}$.
(3) 일반적으로 $\sigma_f = \varepsilon_2E_2 - \varepsilon_1E_1 = J(\varepsilon_2/\sigma_2 - \varepsilon_1/\sigma_1)$ 이므로 두 층의 전하 이완 시간 $\varepsilon/\sigma$ 가 같아야 한다. 이 조건이 깨지면 전압을 건 직후(유전체처럼 $D$ 연속)와 정상 상태(도체처럼 $J$ 연속)의 장 분포가 달라지고, 그 사이에 경계면 전하가 쌓이며 느린 충전 전류가 흐른다(맥스웰–바그너 효과).

</details>

### 도전

**17.** 활동 A의 단일 적분 $M = \dfrac{\mu_0ab}{2}\displaystyle\int_0^{2\pi}\frac{\cos\phi\,d\phi}{\sqrt{a^2 + b^2 + z^2 - 2ab\cos\phi}}$ 에서 출발하여, $z \gg a, b$ 일 때 $M \approx \dfrac{\mu_0\pi a^2b^2}{2z^3}$ 임을 유도하시오. 또 $a = b = 5.0\ \mathrm{cm}$, $z = 20\ \mathrm{cm}$ 에서 수치 적분값은 $1.30\times10^{-9}\ \mathrm{H}$ 이다. 근사값과의 차이가 몇 %인지 구하고, 차이의 주된 원인을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 근사값 $1.54\times10^{-9}\ \mathrm{H}$, 수치값보다 약 19% 크다.

$D^2 = a^2 + b^2 + z^2$, $x = 2ab\cos\phi/D^2$ 로 두면 $(D^2 - 2ab\cos\phi)^{-1/2} = D^{-1}(1 - x)^{-1/2} = D^{-1}(1 + \frac{1}{2}x + \frac{3}{8}x^2 + \cdots)$. $\int_0^{2\pi}\cos\phi\,d\phi = 0$, $\int_0^{2\pi}\cos^2\phi\,d\phi = \pi$, $\int_0^{2\pi}\cos^3\phi\,d\phi = 0$ 이므로 첫 기여는 $\frac{1}{2}x$ 항에서 온다.

$$
M \approx \frac{\mu_0ab}{2D}\cdot\frac{ab}{D^2}\pi = \frac{\mu_0\pi a^2b^2}{2D^3}
$$

$z \gg a, b$ 이면 $D \approx z$ 이므로 $M \approx \mu_0\pi a^2b^2/2z^3$(두 쌍극자 사이의 결과와 같다). 수치로 $\mu_0\pi(0.05)^4/[2(0.2)^3] = 1.54\times10^{-9}\ \mathrm{H}$, $1.54/1.30 = 1.19$. 차이의 주된 원인은 (가) $D^3 = (z^2 + a^2 + b^2)^{3/2}$ 을 $z^3$ 으로 바꾼 것 — 이것만 고쳐도 $1.54\times(0.04/0.045)^{3/2} = 1.29\times10^{-9}$ 로 거의 맞는다 — 과 (나) 버린 고차 항($x^3$ 항, 사중극자 수준의 보정)이다.

**채점 포인트** ① $(1 - x)^{-1/2}$ 전개와 홀수 차 코사인 적분이 0임을 사용 ② $\pi a^2b^2/2D^3$ 도출과 $D \to z$ 극한 ③ 오차 원인으로 $D$ 와 $z$ 의 차이를 정량적으로 짚음

</details>

**18.** 반지름 $b = 1.0\ \mathrm{cm}$, 자체 인덕턴스 $L = 5.0\times10^{-8}\ \mathrm{H}$ 인 초전도 고리가 처음에 전류 없이 놓여 있다. 쌍극자 모멘트 $m = 1.0\ \mathrm{A\cdot m^2}$ 인 자석을 고리의 축을 따라 아주 먼 곳에서 고리 중심으로부터 $z = 1.0\ \mathrm{cm}$ 까지 천천히 가져온다. (1) 고리에 흐르는 전류, (2) 자석을 가져오는 데 필요한 일, (3) 그 위치에서 자석이 받는 힘의 크기를 구하시오(문항 6의 $\Phi(z)$ 를 쓴다).

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 $4.4\times10^2\ \mathrm{A}$ (2) $4.9\times10^{-3}\ \mathrm{J}$ (3) 약 $1.5\ \mathrm{N}$(반발)

(1) 바깥 선속 $\Phi_\text{자석} = \dfrac{\mu_0mb^2}{2(b^2 + z^2)^{3/2}} = 2.22\times10^{-5}\ \mathrm{Wb}$. 전체 선속 $\Phi_\text{자석} + LI = 0$ 이 유지되므로 $I = -\Phi_\text{자석}/L = -444\ \mathrm{A}$(바깥 선속을 상쇄하는 방향).
(2) 고리 전류 $I$ 가 자석 자리에 만드는 장은 $B_\text{고리} = \dfrac{\mu_0Ib^2}{2(b^2 + z^2)^{3/2}}$ 이므로 $mB_\text{고리} = I\Phi_\text{자석}(z)$ 이다(노이만 공식의 대칭성, 문항 6). 쌍극자가 받는 힘 $F = \partial(mB_\text{고리})/\partial z$ 에 $I = -\Phi_\text{자석}/L$ 을 넣으면

$$
F(z) = I\frac{d\Phi_\text{자석}}{dz} = -\frac{\Phi_\text{자석}}{L}\frac{d\Phi_\text{자석}}{dz}
$$

이다. 자석을 천천히 옮기는 외력은 $-F$ 이므로 한 일은

$$
W = -\int_\infty^z F\,dz' = \frac{\Phi_\text{자석}(z)^2}{2L} = 4.9\times10^{-3}\ \mathrm{J}
$$

로, 고리에 저장된 자기 에너지 $\frac{1}{2}LI^2$ 과 같다. 저항이 없으므로 외부가 한 일이 열로 새지 않고 고리의 전류로 저장된 것이다.
(3) $\dfrac{d\Phi_\text{자석}}{dz} = -\dfrac{3\mu_0mb^2z}{2(b^2 + z^2)^{5/2}} = -3.33\times10^{-3}\ \mathrm{Wb/m}$ 이므로 $F = (2.22\times10^{-5}/5.0\times10^{-8})(3.33\times10^{-3}) = 1.48\ \mathrm{N}$, $+z$ 방향(밀어냄).
- 점검: 문항 12의 정성적 설명이 정량적으로 확인된다. 질량 약 150 g 인 물체의 무게와 맞먹는 힘이다.

**채점 포인트** ① 선속 보존으로 전류 결정 ② 힘을 적분한 일이 고리의 자기 에너지 $\Phi^2/2L$ 과 같음을 보임 ③ 힘의 크기와 방향(반발)을 밝힘

</details>

**19.** 평행판 축전기 사이의 변위 전류가 만드는 자기장을 직접 재는 실험을 설계하려 한다. 판 반지름 $R = 10\ \mathrm{cm}$, 충전 전류 진폭 $I_0 = 0.10\ \mathrm{A}$, 진동수 $100\ \mathrm{kHz}$ 이다. (1) 판 가장자리 바로 안쪽에서 $B$ 의 진폭을 어림하고, (2) 넓이 $1.0\ \mathrm{cm^2}$, 100회 감은 탐지 코일로 잴 때의 기전력 진폭을 구하시오. (3) 측정한 신호가 정말 변위 전류 때문인지 확인하려면 어떤 대조 실험과 오차 요인을 고려해야 하는지 두 가지 이상 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2.0\times10^{-7}\ \mathrm{T}$ (2) $1.3\ \mathrm{mV}$ (3) 아래

(1) 판 가장자리 안쪽 고리가 감싸는 변위 전류는 거의 $I_0$ 이므로 $B = \mu_0I_0/2\pi R = (2\times10^{-7})(0.10)/(0.10) = 2.0\times10^{-7}\ \mathrm{T}$.
(2) $\mathcal{E}_0 = NA\omega B = (100)(1.0\times10^{-4})(2\pi\times10^5)(2.0\times10^{-7}) = 1.3\times10^{-3}\ \mathrm{V}$. 오실로스코프로 충분히 잴 수 있다.
(3) 예시: ① **도선 전류의 장과 구별** — 판에 연결된 도선의 전류도 같은 크기의 자기장을 만든다. 도선을 판의 축을 따라 멀리서 들어오게 하고, 탐지 코일을 판 사이 중간 높이에 두어 도선 장의 기여를 비오–사바르로 계산해 빼거나, 판 바깥 같은 거리에서 잰 값과 비교한다. ② **반지름 의존성 확인** — 판 사이에서 $B \propto r$($r < R$), 바깥에서 $B \propto 1/r$ 이 되는지 여러 위치에서 잰다. 변위 전류가 판 넓이에 고르게 퍼져 있다는 증거가 된다. ③ **전기적 결합 제거** — 탐지 코일이 판 사이의 강한 교류 전기장과 정전 용량으로 결합해 가짜 신호를 낼 수 있다. 코일에 전기 차폐(한쪽이 트인 금속 덮개)를 씌우고, 코일을 180° 뒤집었을 때 신호의 부호가 바뀌는지(자기 신호) 확인한다. ④ 진동수를 바꾸며 $\mathcal{E}_0 \propto \omega I_0$ 인지 확인한다.

**채점 포인트** ① 앙페르–맥스웰 법칙으로 $B$ 어림 ② 탐지 코일 기전력의 정량 계산 ③ 도선의 장·전기적 결합 같은 오차 요인과 그것을 가르는 대조 실험을 구체적으로 제시

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **옴 법칙** $\mathbf{J} = \sigma(\mathbf{E} + \mathbf{v}\times\mathbf{B})$. 균일한 도체 속 자유 전하는 $\tau_\mathrm{c} = \varepsilon/\sigma$ 로 사라지고, 어떤 두 전극 배치에서나 $RC = \varepsilon/\sigma$ 이다. **기전력**은 회로 한 바퀴의 단위 전하당 일 $\oint\mathbf{f}\cdot d\mathbf{l}$ 이다.
- 일정한 자기장 속에서 움직이는 회로의 **선속 규칙** $\mathcal{E} = -d\Phi/dt$ 는 로런츠 힘과 $\nabla\cdot\mathbf{B} = 0$ 의 결과이다. 일은 외력이 하고, 물질의 경로가 분명하지 않으면 선속 규칙은 쓸 수 없다.
- **패러데이 법칙** $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$. 유도 전기장은 $-\partial\mathbf{B}/\partial t$ 를 원천으로 하는 '정자기학 문제'로 풀거나 $\mathbf{E} = -\partial\mathbf{A}/\partial t$ 로 구한다. 일반적으로 $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ 이다.
- **노이만 공식** $M = \frac{\mu_0}{4\pi}\oint\oint d\mathbf{l}_1\cdot d\mathbf{l}_2/\lvert\mathbf{r}_2 - \mathbf{r}_1\rvert$ 에서 $M_{12} = M_{21}$ 이 나온다. 자체 인덕턴스는 선속 방법이나 에너지 방법으로 구한다.
- **자기 에너지** $W = \frac{1}{2}LI^2 = \frac{1}{2}\int\mathbf{A}\cdot\mathbf{J}\,d\tau = \frac{1}{2\mu_0}\int B^2\,d\tau$. 에너지가 음수일 수 없다는 조건에서 $\lvert M\rvert \le \sqrt{L_1L_2}$ 이다.
- 정자기 앙페르 법칙은 연속 방정식과 모순된다. **변위 전류** $\varepsilon_0\,\partial\mathbf{E}/\partial t$ 를 더한 **앙페르–맥스웰 법칙**이 전하 보존을 장의 방정식에 심는다.
- **맥스웰 방정식**의 회전 식 두 개가 장의 시간 변화를 정하고, 발산 식 두 개는 초기 조건의 구실을 한다. 물질 속에서는 분극 전류 $\partial\mathbf{P}/\partial t$ 를 포함해 $\nabla\cdot\mathbf{D} = \rho_f$, $\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$ 가 된다.
- **경계 조건** $D^\perp$ 는 $\sigma_f$ 만큼, $H^\parallel$ 은 $K_f$ 만큼 뛰고 $B^\perp$, $E^\parallel$ 은 연속이다. 시간에 따라 변하는 장에서도 그대로이다.
- **준정적 근사**($\ell \ll \lambda$)에서 맥스웰 방정식은 회로 방정식 $\mathcal{E} - L\dot{I} = IR + Q/C$ 가 된다. RL은 $\tau = L/R$, RLC는 $\gamma = R/2L$, $\omega_0 = 1/\sqrt{LC}$, $Q_\mathrm{f} = \omega_0L/R$ 로 감쇠 진동한다.
- 교류에서는 $Z_L = i\omega L$, $Z_C = 1/i\omega C$ 이고, 결합 회로의 반사 임피던스 $\omega^2M^2/(i\omega L_2 + Z_\text{부하})$ 가 이상 변압기의 $(N_1/N_2)^2Z_\text{부하}$ 로 이어진다.

**주요 식 정리**

| 내용 | 식 |
|---|---|
| 옴 법칙, 전하 이완 | $\mathbf{J} = \sigma\mathbf{f}$, $\rho_f \propto e^{-\sigma t/\varepsilon}$ |
| 운동 기전력, 선속 규칙 | $\mathcal{E} = \oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l} = -d\Phi/dt$ |
| 패러데이 법칙 | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, $\mathbf{E} = -\nabla V - \partial\mathbf{A}/\partial t$ |
| 노이만 공식 | $M = \dfrac{\mu_0}{4\pi}\displaystyle\oint\oint\frac{d\mathbf{l}_1\cdot d\mathbf{l}_2}{\lvert\mathbf{r}_2 - \mathbf{r}_1\rvert}$ |
| 자기 에너지 | $W = \frac{1}{2}LI^2 = \frac{1}{2\mu_0}\int B^2\,d\tau$, 선형 매질 $\frac{1}{2}\int\mathbf{B}\cdot\mathbf{H}\,d\tau$ |
| 두 회로의 에너지 | $W = \frac{1}{2}L_1I_1^2 + MI_1I_2 + \frac{1}{2}L_2I_2^2$, $\lvert M\rvert \le \sqrt{L_1L_2}$ |
| 앙페르–맥스웰 법칙 | $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$ |
| 물질 속 | $\nabla\cdot\mathbf{D} = \rho_f$, $\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$, $\mathbf{J}_p = \partial\mathbf{P}/\partial t$ |
| 경계 조건 | $D_2^\perp - D_1^\perp = \sigma_f$, $B^\perp$ 연속, $E^\parallel$ 연속, $\mathbf{H}_2^\parallel - \mathbf{H}_1^\parallel = \mathbf{K}_f\times\hat{\mathbf{n}}$ |
| 준정적 조건, 회로 | $\ell \ll c/f$, $L\ddot{Q} + R\dot{Q} + Q/C = \mathcal{E}(t)$ |
| 임피던스, 결합 회로 | $Z_L = i\omega L$, $Z_C = 1/i\omega C$, $Z_\text{입력} = i\omega L_1 + \dfrac{\omega^2M^2}{i\omega L_2 + Z_\text{부하}}$ |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 전기 전도도 | 전류 밀도와 단위 전하당 힘의 비례 상수 $\sigma$, $\mathbf{J} = \sigma\mathbf{f}$ |
| 기전력 | 회로를 한 바퀴 돌 때 단위 전하가 원천의 힘에게서 받는 일 |
| 운동 기전력 | 자기장 속에서 도체가 움직일 때 로런츠 힘으로 생기는 기전력 |
| 선속 규칙 | 회로의 기전력이 회로를 지나는 자기 선속의 변화율의 음수라는 규칙 |
| 유도 전기장 | 변하는 자기장이 만드는, 회전이 0이 아닌 전기장 |
| 렌츠 법칙 | 유도 전류는 선속의 변화를 방해하는 방향으로 흐른다는 법칙 |
| 상호 인덕턴스 | 한 회로의 전류와 그것이 다른 회로에 만드는 선속의 비 $M$ |
| 노이만 공식 | 두 고리의 모양과 배치로 상호 인덕턴스를 주는 이중 선적분 |
| 결합 계수 | 두 코일이 선속을 공유하는 정도 $k = M/\sqrt{L_1L_2}$ |
| 자기 에너지 밀도 | 자기장 속 단위 부피당 에너지 $B^2/2\mu_0$ |
| 변위 전류 | 앙페르 법칙에 더해진 전기장 변화 항 $\varepsilon_0\,\partial\mathbf{E}/\partial t$ (물질 속은 $\partial\mathbf{D}/\partial t$) |
| 분극 전류 | 편극이 변할 때 속박 전하가 움직여 생기는 전류 $\partial\mathbf{P}/\partial t$ |
| 구성 관계식 | $\mathbf{D}$, $\mathbf{H}$, $\mathbf{J}$ 를 $\mathbf{E}$, $\mathbf{B}$ 로 잇는 물질의 식 |
| 준정적 근사 | 회로 크기가 파장보다 훨씬 작아 장의 지연을 무시하는 근사 |
| 품질 인자 | 진동하는 회로의 에너지 손실이 얼마나 작은지 나타내는 수 $Q_\mathrm{f} = \omega_0L/R$ |
| 반사 임피던스 | 결합된 2차 회로가 1차 쪽 임피던스에 더하는 항 |

### 다음 단원으로

이 단원에서 맥스웰 방정식이 완성되었다. 전하와 전류가 장을 만들고, 변하는 장이 서로를 낳는다. 그렇다면 장은 단순한 계산 도구인가, 아니면 실재하는 물리적 대상인가? 다음 단원 「전자기장의 보존 법칙」에서는 맥스웰 방정식에서 **에너지 보존**(포인팅 정리)과 **운동량 보존**(맥스웰 변형력 텐서)을 이끌어 내어, 장이 에너지와 운동량을 싣고 흐른다는 것을 보인다. 이 단원의 $u_B = B^2/2\mu_0$ 가 전기 에너지 밀도와 짝을 이루어 흐르기 시작하고, 그 흐름이 빈 공간을 건너는 것이 「전자기파」이다.
