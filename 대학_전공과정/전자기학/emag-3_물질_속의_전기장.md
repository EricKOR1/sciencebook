# 전자기학 3. 물질 속의 전기장 — 원자 하나의 작은 치우침이 모여 거시적인 장을 바꾸다
<!-- prev: emag-2, uphy-8, uchem-6, umath-8 -->
<!-- next: emag-4 -->

> [!NOTE]
> **이 단원의 범위**
> - 유도 쌍극자와 분극률, 극성 분자의 정렬(쌍극자가 받는 토크·힘, 열평형에서의 평균 정렬)
> - 편극 $\mathbf{P}$ 와 속박 전하($\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$, $\rho_b = -\nabla\cdot\mathbf{P}$)의 유도와 물리적 뜻
> - 전기 변위 $\mathbf{D}$ 와 물질 속의 가우스 법칙, 유전체 경계면의 경계 조건
> - 선형 유전체(감수율·유전율·유전 상수)와 유전체가 있는 경계값 문제(균일한 장 속의 유전체 구)
> - 유전체계의 에너지 $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ 와 유전체가 받는 힘
> - 미시와 거시의 연결: 국소장, 클라우지우스–모소티 관계, 랑주뱅(–디바이) 식

**학습 목표**

1. 균일한 전자구름 모형으로 원자의 분극률을 유도하고, 실제 원자·분자의 분극률 값으로 유도 쌍극자의 크기와 선형 응답이 성립하는 범위를 어림할 수 있다.
2. 극성 분자가 받는 토크·힘을 계산하고, 볼츠만 분포로 평균 정렬을 구해 랑주뱅 함수와 그 고온 극한 $p^2E/3k_\mathrm{B}T$ 를 유도할 수 있다.
3. 편극된 물체의 전위로부터 속박 전하 $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$, $\rho_b = -\nabla\cdot\mathbf{P}$ 를 유도하고, 균일하게 편극된 구의 장을 구할 수 있다.
4. 전기 변위 $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$ 로 가우스 법칙을 다시 쓰고, $\mathbf{D}$ 가 자유 전하만으로 정해지지 않는 경우를 구별하며, 유전체 경계면의 경계 조건을 유도·적용할 수 있다.
5. 선형 유전체에서 축전기·동축선·점전하 문제를 풀고, 변수 분리법으로 균일한 장 속 유전체 구의 경계값 문제를 풀 수 있다.
6. 유전체계의 에너지 $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ 를 유도하고, 에너지 방법으로 유전체가 받는 힘을 구할 수 있다.
7. 국소장으로 클라우지우스–모소티 관계와 랑주뱅–디바이 식을 유도하고, 측정한 유전 상수에서 분자의 분극률과 쌍극자 모멘트를 끌어낼 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 유전 상수 $\kappa$ 와 축전기(일반물리학 8), 분자의 쌍극자 모멘트와 편극성(일반화학), 쌍극자의 전위와 르장드르 전개(전자기학 2) |
| STEP 2. 기초 다지기 | 쌍극자의 전위·전기장(좌표에 매이지 않는 꼴), 발산 정리와 곱의 발산, $\sigma_0\cos\theta$ 껍질의 장, 볼츠만 평균 |
| STEP 3. 핵심 개념 | 분극률 → 극성 분자의 정렬 → 편극과 속박 전하 → $\mathbf{D}$ 와 가우스 법칙 → 경계 조건 → 선형 유전체 → 유전체 구 → 에너지와 힘 → 클라우지우스–모소티·랑주뱅–디바이 |
| STEP 4. 오개념 바로잡기 | "$\mathbf{D}$ 는 자유 전하만으로 정해진다", "속박 전하는 가짜 전하다", "유전체 속에서는 언제나 $E = E_0/\kappa$" 같은 착각 |
| STEP 5. 대학원·연구로 | 온사거 반작용장, 강유전체의 란다우 이론, 분극률의 양자역학적 계산 |
| STEP 6. 생활·산업·진로 | 고유전율 게이트 절연막, 유전 영동, 일렉트릿 마이크, 용매의 유전 상수와 화학 |

---

## 🗺️ 단원 들어가기

플라스틱 빗을 머리카락에 문지른 뒤 종잇조각에 가까이 가져가면 종이가 끌려온다. 종이는 전하를 띠지 않았다. 그런데도 힘을 받는 것은 빗의 전기장이 종이 속 분자들의 전하를 아주 조금씩 치우치게 만들고, 그 치우침이 모두 같은 방향으로 늘어서기 때문이다. 수도꼭지에서 가늘게 흐르는 물줄기가 대전된 풍선 쪽으로 휘는 것도, 물이 소금을 녹이는 것도, 적층 세라믹 축전기가 손톱만 한 크기에 마이크로패럿을 담는 것도 같은 현상의 다른 얼굴이다.

일반물리학 「전기장과 전위」에서 우리는 이 현상을 숫자 하나, 유전 상수 $\kappa$ 로 요약했다. "판 사이를 유전체로 채우면 용량이 $\kappa$ 배가 된다." 그러나 이 요약은 몇 가지 질문에 답하지 못한다. 유전체가 판 사이를 **일부만** 채우면? 유전체가 공 모양이면 그 안의 장은 얼마인가? 유전 상수는 왜 물질마다 다르고, 왜 물은 80 이나 되는데 같은 크기의 분자인 메테인 액체는 2 도 안 되는가? $\kappa$ 는 분자 하나의 성질과 어떻게 이어지는가?

이 단원은 이 질문들에 전자기학의 언어로 답한다. 먼저 분자 하나가 장 속에서 쌍극자가 되는 방식(유도 쌍극자와 극성 분자의 정렬)을 보고, 그 쌍극자들의 밀도인 **편극** $\mathbf{P}$ 가 만드는 장이 표면과 내부의 **속박 전하**가 만드는 장과 똑같다는 것을 유도한다. 그다음 자유 전하만 따라가게 해 주는 보조장 $\mathbf{D}$ 를 도입하고, 경계 조건을 세워 전자기학 2 에서 익힌 경계값 문제의 기술을 유전체로 넓힌다. 마지막으로 거꾸로 거시적인 유전 상수에서 분자의 분극률과 쌍극자 모멘트를 읽어 내는 다리, 클라우지우스–모소티 관계와 랑주뱅–디바이 식을 놓는다.

```mermaid
flowchart LR
    A["원자·분자<br/>유도 쌍극자 p = αE"] --> C["편극 P<br/>단위 부피당 쌍극자"]
    B["극성 분자<br/>열평형 정렬 p²E/3kT"] --> C
    C --> D["속박 전하<br/>σb = P·n, ρb = −∇·P"]
    D --> E["전기 변위 D<br/>∇·D = ρf"]
    E --> F["경계 조건<br/>D⊥ 와 E∥"]
    E --> G["선형 유전체<br/>D = εE"]
    F --> H["경계값 문제<br/>유전체 구"]
    G --> H
    G --> I["에너지와 힘<br/>½∫D·E dτ"]
    C --> J["국소장<br/>클라우지우스–모소티"]
    A --> J
    B --> J
    I --> K["다음 단원<br/>정자기학"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전기장과 전위」 '유전체' | 판 사이를 가득 채우면 $C = \kappa C_0$, 속박 전하가 내부 장을 $E_0/\kappa$ 로 줄인다(정성적), $\oint\kappa\mathbf{E}\cdot d\mathbf{A} = q_\text{자유}/\varepsilon_0$, 전지를 뗐을 때·붙였을 때의 에너지 | 속박 전하를 $\mathbf{P}$ 로 **유도**, $\mathbf{D}$ 와 경계 조건으로 '일부만 채운' 경우와 곡면 유전체까지, $E_0/\kappa$ 가 성립하지 않는 경우(유전체 구는 $3E_0/(\varepsilon_r+2)$) |
| 일반물리학 「전기장과 전위」 '전기 쌍극자' | $\mathbf{p} = q\mathbf{d}$, 토크 $\mathbf{p}\times\mathbf{E}$, 에너지 $-\mathbf{p}\cdot\mathbf{E}$, 물 분자의 $pE \ll k_\mathrm{B}T$ | 불균일한 장 속의 힘 $(\mathbf{p}\cdot\nabla)\mathbf{E}$, 볼츠만 평균으로 정렬 정도를 **계산**(랑주뱅 함수) |
| 일반화학 「분자 간 힘과 액체·고체·용액」 | 쌍극자 모멘트(D 단위), 전자구름이 일그러지는 정도인 편극성(분극률), 분산력, 물의 큰 유전 상수가 이온을 녹인다 | 분극률 $\alpha$ 의 SI 정의와 원자 모형, 분극률·쌍극자 모멘트로 유전 상수를 **예측**(클라우지우스–모소티, 디바이 식) |
| 전자기학 1 「정전기학」 | 가우스 법칙의 미분형, 면전하에서 $E_\perp$ 의 불연속 $\sigma/\varepsilon_0$, 정전기 에너지 $\tfrac{\varepsilon_0}{2}\int E^2 d\tau$, 도체 | 같은 경계 조건을 자유 전하·속박 전하로 나누어 $\mathbf{D}$ 와 $\mathbf{E}$ 로 다시 씀, 에너지는 $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ |
| 전자기학 2 「전위를 구하는 방법」 | 구면 좌표 변수 분리(르장드르 다항식), 균일한 장 속의 도체 구, 다중극 전개와 쌍극자의 전위·전기장, 유일성 정리 | 같은 방법으로 유전체 구·구 모양 빈 구멍, 편극된 물체의 전위를 쌍극자 전위의 적분으로 |
| 수학 도구 3·8 | 발산 정리, 곱의 미분 $\nabla\cdot(f\mathbf{A})$, 르장드르 다항식의 직교성 | 속박 전하의 유도, 유전체 경계값 문제 |

### 준비 운동 (사전 진단)

**Q1.** 쌍극자 모멘트 $\mathbf{p} = p\hat{\mathbf{z}}$ 인 점쌍극자가 원점에 있다. 멀리 떨어진 점 $(r, \theta)$ 의 전위를 쓰시오.

**Q2.** 면전하 밀도 $\sigma$ 인 곡면을 가로지를 때 전기장의 법선 성분과 접선 성분은 각각 어떻게 변하는가?

**Q3.** 평행판 축전기를 충전해 전지를 뗀 뒤 판 사이를 $\kappa = 3$ 인 유전체로 가득 채웠다. 판 사이 전기장과 저장 에너지는 각각 몇 배가 되는가?

**Q4.** 확률 밀도가 $e^{-\beta U(\theta)}$ 에 비례할 때 평균 $\langle\cos\theta\rangle$ 를 구하는 적분식을 쓰시오(입체각 요소를 빠뜨리지 말 것).

<details>
<summary>정답 및 해설</summary>

**Q1.** $V = \dfrac{1}{4\pi\varepsilon_0}\dfrac{p\cos\theta}{r^2}$. 전자기학 2 의 다중극 전개에서 쌍극자 항이다.

**Q2.** 법선 성분은 $\sigma/\varepsilon_0$ 만큼 불연속, 접선 성분은 연속이다($\nabla\times\mathbf{E} = 0$ 에서). 이 단원 ⑤에서 $\sigma$ 를 자유 전하와 속박 전하로 나누어 다시 쓴다.

**Q3.** 전하가 일정하므로 전기장은 $\tfrac{1}{3}$ 배, 에너지 $Q^2/2C$ 도 $\tfrac{1}{3}$ 배. 줄어든 에너지는 유전체를 끌어당기는 일로 갔다(⑧에서 계산한다).

**Q4.** $\langle\cos\theta\rangle = \dfrac{\int_0^\pi \cos\theta\, e^{-\beta U(\theta)}\sin\theta\,d\theta}{\int_0^\pi e^{-\beta U(\theta)}\sin\theta\,d\theta}$. 방향의 분포이므로 $\sin\theta\,d\theta\,d\phi$ 로 적분해야 한다(STEP 2 디딤돌 4).

</details>

---

## STEP 2. 🧱 기초 다지기

이 단원에서는 부피 요소를 $d\tau$, 넓이 요소를 $da$ 로 쓴다($dV$ 는 전위 $V$ 와 헷갈리기 때문이다). 장을 구하는 점은 $\mathbf{r}$, 원천(전하·쌍극자)이 있는 점은 $\mathbf{r}'$ 이다.

### 디딤돌 1. 쌍극자의 전위와 전기장 — 좌표에 매이지 않는 꼴

전자기학 2 에서 원점에 놓인 점쌍극자 $\mathbf{p}$ 의 전위와 전기장을 구했다. 이 단원에서는 쌍극자가 아무 곳 $\mathbf{r}'$ 에 있고 방향도 제각각이므로, 좌표계에 매이지 않는 꼴로 써 둔다.

$$
V(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\frac{\mathbf{p}\cdot(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}
$$

$$
\mathbf{E}(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0 r^3}\left[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{p}\right] \quad (\mathbf{r}'=0)
$$

둘째 식을 $\mathbf{p} = p\hat{\mathbf{z}}$ 에 적용하면 $E_r = 2p\cos\theta/(4\pi\varepsilon_0 r^3)$, $E_\theta = p\sin\theta/(4\pi\varepsilon_0 r^3)$ 로 전자기학 2 의 결과와 같다. 축 위($\theta = 0$)의 장은 수직이등분면 위($\theta = \pi/2$)의 2 배이고 방향은 반대이다.

한 가지 더 기억할 것이 있다. 첫째 식의 분수는 원천 좌표에 대한 기울기로 쓸 수 있다.

$$
\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3} = \nabla'\!\left(\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\right)
$$

($\nabla'$ 은 $\mathbf{r}'$ 에 대한 미분.) 이 항등식이 ③에서 속박 전하를 끌어내는 열쇠이다.

#### 예제 1 — 축 위와 옆의 장 비교

$p = 6.2\times10^{-30}\ \mathrm{C\cdot m}$(물 분자)인 쌍극자에서 1.0 nm 떨어진 점의 전기장을 (1) 쌍극자 축 위, (2) 수직이등분면 위에서 구하시오.

**풀이**
- 식 세우기: 축 위 $E = 2p/(4\pi\varepsilon_0 r^3)$, 이등분면 $E = p/(4\pi\varepsilon_0 r^3)$.
- 대입: $p/(4\pi\varepsilon_0 r^3) = 8.988\times10^9\times6.2\times10^{-30}/10^{-27} = 5.6\times10^7\ \mathrm{V/m}$.
- (1) $1.1\times10^8\ \mathrm{V/m}$, $\mathbf{p}$ 와 같은 방향 (2) $5.6\times10^7\ \mathrm{V/m}$, $\mathbf{p}$ 와 반대 방향.
- **의미** 이웃 분자 하나가 만드는 장이 실험실의 강한 장(약 $10^6\ \mathrm{V/m}$)보다 두 자릿수 크다. ⑨에서 "분자가 실제로 느끼는 장"을 따로 따져야 하는 까닭이다.

### 디딤돌 2. 발산 정리와 곱의 발산 — 부분 적분의 3차원판

수학 도구 3 '발산 정리'와 '발산'에서 익힌 두 식을 함께 쓴다.

$$
\nabla\cdot(f\mathbf{A}) = f\,\nabla\cdot\mathbf{A} + \mathbf{A}\cdot\nabla f, \qquad \int_{\mathcal{V}}\nabla\cdot\mathbf{A}\,d\tau = \oint_{\mathcal{S}}\mathbf{A}\cdot d\mathbf{a}
$$

둘을 합치면 '부피 적분 속의 $\mathbf{A}\cdot\nabla f$' 를 '표면 항 − 부피 항'으로 옮길 수 있다.

$$
\int_{\mathcal{V}}\mathbf{A}\cdot\nabla f\,d\tau = \oint_{\mathcal{S}} f\mathbf{A}\cdot d\mathbf{a} - \int_{\mathcal{V}} f\,\nabla\cdot\mathbf{A}\,d\tau
$$

1차원의 부분 적분 $\int u\,dv = [uv] - \int v\,du$ 와 똑같은 구조이다. 표면 항은 '경계에서의 값', 부피 항은 '안에서의 변화'를 센다. ③에서 $\mathbf{A} = \mathbf{P}$, $f = 1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 로 놓으면 표면 항이 면 속박 전하, 부피 항이 부피 속박 전하가 된다.

### 디딤돌 3. $\sigma_0\cos\theta$ 껍질의 장 — 르장드르 전개 한 줄

반지름 $R$ 인 구면에 $\sigma(\theta) = \sigma_0\cos\theta$ 의 전하가 붙어 있다(전자기학 2 의 문제에서 한 번 풀어 보았다). 이 분포는 이 단원에서 세 번(균일하게 편극된 구, 유전체 구, 국소장) 나온다.

구 안팎에는 전하가 없으므로 라플라스 방정식이 성립하고, 축대칭 해는 전자기학 2 의 르장드르 전개 $V = \sum_l (A_l r^l + B_l r^{-(l+1)})P_l(\cos\theta)$ 이다. 안쪽은 원점에서 유한해야 하므로 $r^l$ 항만, 바깥은 무한대에서 0 이어야 하므로 $r^{-(l+1)}$ 항만 남는다. 경계 조건은 ① $r = R$ 에서 전위가 연속, ② 법선 장의 불연속 $-\partial V_\text{밖}/\partial r + \partial V_\text{안}/\partial r = \sigma/\varepsilon_0$ 이다. $\sigma$ 가 $P_1(\cos\theta) = \cos\theta$ 하나뿐이므로 르장드르 다항식의 직교성(수학 도구 8 '르장드르 다항식과 구면 조화 함수')에 의해 $l = 1$ 항만 살아남는다.

$$
\begin{aligned}
&V_\text{안} = A r\cos\theta, \qquad V_\text{밖} = \frac{B\cos\theta}{r^2},\\
&AR = \frac{B}{R^2}, \qquad \frac{2B}{R^3} + A = \frac{\sigma_0}{\varepsilon_0}
\end{aligned}
$$

풀면 $A = \sigma_0/3\varepsilon_0$, $B = \sigma_0R^3/3\varepsilon_0$ 이다.

$$
\boxed{\begin{aligned}
&\mathbf{E}_\text{안} = -\frac{\sigma_0}{3\varepsilon_0}\hat{\mathbf{z}}\ (\text{균일}),\\
&V_\text{밖} = \frac{1}{4\pi\varepsilon_0}\frac{p_\text{유효}\cos\theta}{r^2},\ \ p_\text{유효} = \frac{4\pi}{3}R^3\sigma_0
\end{aligned}}
$$

구 안의 장은 **균일**하고 위쪽(+전하) 반구에서 아래쪽(−전하) 반구로 향한다. 바깥은 **정확히** 점쌍극자의 장이다. 전자기학 2 의 균일한 장 속 도체 구에서 유도 전하가 $3\varepsilon_0E_0\cos\theta$ 였고 그것이 안쪽에 $-E_0$ 를 만들어 외부 장을 지웠던 것과 같은 계산이다($\sigma_0 = 3\varepsilon_0E_0$ 을 넣어 보라).

### 디딤돌 4. 볼츠만 평균 — 방향에 대한 평균

온도 $T$ 의 열평형에서 에너지 $U$ 인 상태의 확률은 $e^{-U/k_\mathrm{B}T}$ 에 비례한다(물리화학 11 '볼츠만 분포'). 방향을 나타내는 변수 $(\theta,\phi)$ 에 대한 평균은 **입체각** $d\Omega = \sin\theta\,d\theta\,d\phi$ 로 가중해야 한다. 아무 장이 없을 때 방향이 고르게 퍼진 상태가 '$\theta$ 가 고르게 퍼진' 상태가 아니라 '구면 위에 고르게 퍼진' 상태이기 때문이다. $\theta = 90^\circ$ 근처의 띠가 극 근처보다 넓으니 그쪽 방향이 더 많다.

$$
\langle f\rangle = \frac{\int f(\theta)\,e^{-U(\theta)/k_\mathrm{B}T}\,d\Omega}{\int e^{-U(\theta)/k_\mathrm{B}T}\,d\Omega}
$$

장이 없을 때 $\langle\cos\theta\rangle = 0$, $\langle\cos^2\theta\rangle = \tfrac{1}{3}$ 이다. 이 $\tfrac{1}{3}$ 이 ②와 ⑨에 나오는 $p^2/3k_\mathrm{B}T$ 의 3 이다.

> [!TIP]
> 💡 **요령** — $u = \cos\theta$ 로 치환하면 $\sin\theta\,d\theta = -du$ 이고 적분 구간이 $[-1, 1]$ 이 된다. 방향 평균은 거의 언제나 이 치환 한 번으로 $u$ 에 대한 1차원 적분이 된다. 예를 들어 $\langle\cos^2\theta\rangle = \tfrac{1}{2}\int_{-1}^{1}u^2\,du = \tfrac{1}{3}$.

---

## STEP 3. 📘 핵심 개념

### ① 유도 쌍극자와 분극률

중성 원자를 전기장 $\mathbf{E}$ 속에 놓으면 양전하인 핵은 장 방향으로, 음전하인 전자구름은 반대 방향으로 끌려 둘의 중심이 조금 어긋난다. 어긋난 중심은 쌍극자 모멘트를 만들고, 장이 약하면 그 크기는 장에 비례한다.

$$
\mathbf{p} = \alpha\mathbf{E}
$$

비례 상수 $\alpha$ 를 **분극률(polarizability)** 이라 한다(일반화학에서는 '편극성'이라 불렀다). SI 단위는 $\mathrm{C\cdot m^2/V}$ 이고, 흔히 $\alpha/4\pi\varepsilon_0$ 을 쓰는데 이것은 **부피**의 차원을 가진다. 그래서 분극률을 "Å³" 로 적는 표가 많다.

#### 유도 — 균일한 전자구름 모형

가장 간단한 모형을 세우자. 원자를 점전하 $+q$ 인 핵과, 반지름 $a$ 의 공 안에 고르게 퍼진 전하 $-q$ 의 전자구름으로 본다.

1. **가정** 장 $\mathbf{E}$ 를 걸면 전자구름은 모양을 유지한 채 통째로 움직이고, 핵이 구름 중심에서 $\mathbf{d}$ 만큼 어긋난 곳에서 멈춘다($d \ll a$).
2. **구름이 핵 자리에 만드는 장** 고르게 대전된 공 안에서 중심으로부터 거리 $d$ 인 점의 장은 가우스 법칙으로 $E_\text{구름} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{qd}{a^3}$ 이고 중심을 향한다(구름은 음전하이므로 핵을 중심 쪽으로 끌어당긴다).
3. **평형** 핵이 받는 힘이 0 이므로 $E = E_\text{구름}$, 즉 $qd = 4\pi\varepsilon_0 a^3 E$.
4. **결과** $p = qd$ 이므로

$$
\alpha = 4\pi\varepsilon_0 a^3, \qquad \frac{\alpha}{4\pi\varepsilon_0} = a^3
$$

분극률은 대략 **원자의 부피**이다. 전자기학 2 에서 원자를 '반지름 $R$ 인 도체 구'로 어림해 얻은 $\alpha = 4\pi\varepsilon_0R^3$ 과도 같은 꼴이다. 큰 원자일수록, 바깥 전자를 느슨하게 잡을수록 분극률이 크다는 일반화학의 정성적 규칙이 이 식에 담겨 있다. 수소 원자에 $a = a_0$ 를 넣으면 $\alpha/4\pi\varepsilon_0 = a_0^3 = 0.148\ \text{Å}^3$ 인데, 양자역학으로 정확히 계산한 값은 $\tfrac{9}{2}a_0^3 = 0.667\ \text{Å}^3$ 이다. 모형이 4.5 배나 작게 주는 것은 실제 전자구름이 가장자리로 갈수록 옅어져 바깥 부분이 더 쉽게 밀리기 때문이다. 그래도 크기의 자릿수와 '부피에 비례한다'는 경향은 맞는다.

<!-- 그림 요청: 균일한 전자구름 모형. 왼쪽: 장이 없을 때 반지름 a 인 회색 공(전자구름, −q) 중심에 빨간 점(핵, +q). 오른쪽: 오른쪽을 향하는 균일한 외부 장 E(화살표 3개)가 걸렸을 때 공은 왼쪽으로, 핵은 오른쪽으로 옮겨 핵이 공 중심에서 d 만큼 오른쪽에 있다. 공 중심과 핵 사이에 d 를 표시하고, 핵에 작용하는 두 힘(외부 장에 의한 qE 는 오른쪽, 구름에 의한 힘은 왼쪽 중심 방향)을 같은 길이의 화살표로 그린다. 아래에 p = qd 화살표(−에서 + 방향, 오른쪽). -->

| 원자·분자 | $\alpha/4\pi\varepsilon_0$ (Å³, 약) | 비고 |
|---|---|---|
| H | 0.667 | 정확한 값 $\tfrac{9}{2}a_0^3$ |
| He | 0.205 | 전자를 가장 꽉 잡는 원자 |
| Ne | 0.40 | |
| Ar | 1.64 | |
| Xe | 4.0 | 전자 수가 많고 큼 |
| Na | 24 | 바깥 3s 전자 하나가 느슨함 |
| $\mathrm{H_2O}$ | 1.45 | 극성 분자이지만 전자 분극률은 작다 |
| $\mathrm{CO_2}$ | 2.9 | 축 방향 분극률이 더 큼 |
| $\mathrm{CCl_4}$ | 11 | |

알칼리 원자 Na 의 분극률이 같은 주기의 Ar 보다 열 배 넘게 큰 것은 이온화 에너지가 작아(5.1 eV 대 15.8 eV) 바깥 전자가 쉽게 밀리기 때문이다.

#### 선형 응답은 언제 성립하나

$\mathbf{p} = \alpha\mathbf{E}$ 는 외부 장이 원자 안의 장보다 훨씬 약할 때의 첫째 근사이다. 원자 안의 장의 크기는 핵이 보어 반지름에서 만드는 장이다.

$$
E_\text{원자} \sim \frac{e}{4\pi\varepsilon_0 a_0^2} \approx 5.1\times10^{11}\ \mathrm{V/m}
$$

공기가 절연 파괴되는 장(약 $3\times10^6\ \mathrm{V/m}$)이나 고체 절연체의 한계(약 $10^8\ \mathrm{V/m}$)는 이보다 수천~수십만 배 약하다. 그래서 정전기학에서 만나는 거의 모든 경우에 선형 응답은 아주 좋은 근사이다. 비선형 응답은 펄스 레이저 빛처럼 장이 대략 $10^8\ \mathrm{V/m}$ 를 넘을 때 측정할 만큼 나타나고(비선형 광학), 장이 $E_\text{원자}$ 에 다가가면 선형 근사가 아예 무너진다.

#### 분자의 분극률은 텐서이다

원자는 공 모양이라 어느 방향으로 장을 걸어도 같은 정도로 분극되지만, 분자는 그렇지 않다. $\mathrm{CO_2}$ 처럼 길쭉한 분자는 축 방향으로 전자가 더 쉽게 밀린다. 이때 $\mathbf{p}$ 와 $\mathbf{E}$ 는 나란하지 않을 수 있고, 관계는 성분으로

$$
p_i = \sum_j \alpha_{ij}E_j
$$

가 된다. $\alpha_{ij}$ 를 **분극률 텐서**라 한다. 대칭 텐서이므로(수학 도구 5 '대칭 행렬과 에르미트 행렬') 알맞은 축(분자의 주축)을 잡으면 대각 성분 $\alpha_{\parallel}$, $\alpha_\perp$ 만 남는다. 기체나 액체처럼 분자가 무작위로 놓이면 평균 분극률 $\bar{\alpha} = \tfrac{1}{3}(\alpha_{xx} + \alpha_{yy} + \alpha_{zz})$ 만 거시적으로 드러난다. 결정처럼 분자가 한 방향으로 늘어선 물질에서는 텐서 성질이 거시적인 이방성(방향에 따라 다른 유전율, 빛의 복굴절)으로 나타난다.

#### 예제 2 — 수소 원자는 얼마나 늘어나나

수소 원자($\alpha/4\pi\varepsilon_0 = 0.667\ \text{Å}^3$)를 $1.0\times10^7\ \mathrm{V/m}$ 의 장에 놓았다. (1) 유도 쌍극자 모멘트, (2) 핵과 전자구름 중심의 어긋남 $d$ 를 구하고 $a_0$ 와 비교하시오. ($4\pi\varepsilon_0 = 1.113\times10^{-10}\ \mathrm{C^2/(N\cdot m^2)}$)

**풀이**
- (1) $\alpha = 1.113\times10^{-10}\times0.667\times10^{-30} = 7.42\times10^{-41}\ \mathrm{C\cdot m^2/V}$. $p = \alpha E = 7.4\times10^{-34}\ \mathrm{C\cdot m}$.
- (2) $d = p/e = 7.42\times10^{-34}/1.602\times10^{-19} = 4.6\times10^{-15}\ \mathrm{m}$. $d/a_0 = 8.8\times10^{-5}$.
- **점검** 차원: $[\alpha/4\pi\varepsilon_0] = \mathrm{m^3}$ 이므로 $p = 4\pi\varepsilon_0(\alpha/4\pi\varepsilon_0)E$ 의 단위는 $\mathrm{(C^2/N\cdot m^2)\cdot m^3\cdot N/C = C\cdot m}$. 크기: 어긋남이 원자 크기의 1 만분의 1 에 못 미치고 양성자 반지름(약 1 fm)의 몇 배에 불과하다. 이 작은 치우침이 $10^{28}$ 개쯤 모여 거시적인 효과를 만든다.

#### ✔ 바로 확인

1. (O/X) 분극률 $\alpha/4\pi\varepsilon_0$ 은 부피의 차원을 가진다.
2. 빈칸: 균일한 전자구름 모형에서 반지름 $a$ 인 원자의 분극률은 $\alpha = (\qquad)$ 이다.
3. Ar 원자와 Na 원자 중 분극률이 큰 것과 그 까닭은?

<details>
<summary>정답</summary>

1. O — $\alpha = 4\pi\varepsilon_0 a^3$ 꼴이다.
2. $4\pi\varepsilon_0 a^3$
3. Na — 이온화 에너지가 작아 바깥 3s 전자가 쉽게 밀린다(약 24 Å³ 대 1.6 Å³).

</details>

### ② 극성 분자의 정렬

물·염화 수소·암모니아처럼 장이 없어도 영구 쌍극자 모멘트 $\mathbf{p}_0$ 를 가진 분자를 **극성 분자(polar molecule)** 라 한다. 이런 분자는 장 속에서 유도 쌍극자와 별개로 **방향을 돌려** 장에 맞추려 한다. 일반물리학에서 균일한 장 속의 쌍극자가 받는 토크와 에너지를 배웠다.

$$
\mathbf{N} = \mathbf{p}\times\mathbf{E}, \qquad U = -\mathbf{p}\cdot\mathbf{E}
$$

(토크를 이 단원에서는 $\mathbf{N}$ 으로 쓴다. $\boldsymbol{\tau}$ 는 부피 요소와 헷갈린다.)

#### 불균일한 장 속의 힘

장이 균일하면 $+q$ 와 $-q$ 가 받는 힘이 상쇄되어 알짜 힘이 없다. 장이 불균일하면 두 전하가 느끼는 장이 조금 달라 알짜 힘이 남는다. $-q$ 가 $\mathbf{r}$, $+q$ 가 $\mathbf{r}+\mathbf{d}$ 에 있으면

$$
\mathbf{F} = q[\mathbf{E}(\mathbf{r}+\mathbf{d}) - \mathbf{E}(\mathbf{r})] \approx q(\mathbf{d}\cdot\nabla)\mathbf{E} = (\mathbf{p}\cdot\nabla)\mathbf{E}
$$

(근사 기호 $\approx$ 는 다변수 테일러 전개의 1차 항, 수학 도구 1.) 정전기장은 $\nabla\times\mathbf{E} = 0$ 이므로 고정된 쌍극자에 대해 $(\mathbf{p}\cdot\nabla)\mathbf{E} = \nabla(\mathbf{p}\cdot\mathbf{E})$ 로 쓸 수 있고, 이는 $\mathbf{F} = -\nabla U$ 와 같은 말이다. 장에 나란히 선 쌍극자는 $U = -pE$ 가 작아지는 쪽, 즉 **장이 센 쪽으로** 끌려간다. 대전된 빗이 종이를 끌고, 물줄기가 대전체 쪽으로 휘는 것이 이 힘이다(빗의 전하 부호와 상관없이 언제나 끌린다).

#### 예제 3 — 이온 곁의 물 분자

진공 속에서 $\mathrm{Na^+}$ 이온의 중심으로부터 0.40 nm 떨어진 곳에 물 분자($p = 6.2\times10^{-30}\ \mathrm{C\cdot m}$)가 이온을 등지고(쌍극자가 바깥을 향하게) 있다. (1) 그 자리의 장, (2) 쌍극자의 퍼텐셜 에너지(eV)를 구하고 300 K 의 $k_\mathrm{B}T$ 와 비교하시오. (3) 물 분자가 받는 힘의 크기와 방향은? (4) 같은 물 분자가 $1.0\times10^6\ \mathrm{V/m}$ 의 실험실 장 속에 있을 때 $pE/k_\mathrm{B}T$ 는?

**풀이**
- (1) $E = \dfrac{e}{4\pi\varepsilon_0 r^2}$. $e^2/4\pi\varepsilon_0 = 1.440\ \mathrm{eV\cdot nm}$ 이므로 $E = 1.440/0.40^2\ \mathrm{V/nm} = 9.0\ \mathrm{V/nm} = 9.0\times10^9\ \mathrm{V/m}$.
- (2) $U = -pE = -5.6\times10^{-20}\ \mathrm{J} = -0.35\ \mathrm{eV}$. $k_\mathrm{B}T = 0.0259\ \mathrm{eV}$ 이므로 $\lvert U\rvert/k_\mathrm{B}T \approx 13$.
- (3) $\mathbf{p}$ 가 $\hat{\mathbf{r}}$ 방향이므로 $F_r = p\,\dfrac{\partial E_r}{\partial r} = -\dfrac{2pe}{4\pi\varepsilon_0 r^3} = -2.8\times10^{-10}\ \mathrm{N}$. 이온 쪽으로 끌린다.
- (4) $pE/k_\mathrm{B}T = 6.2\times10^{-24}/4.14\times10^{-21} = 1.5\times10^{-3}$.
- **의미** 이온 바로 곁에서는 정렬 에너지가 열에너지의 10 배를 넘어 물 분자가 거의 완전히 정렬한다(수화 껍질). 반면 실험실의 장에서는 정렬 에너지가 열에너지의 1000 분의 1 수준이라 아주 조금만 정렬한다. 아래에서 이 두 극한을 하나의 함수로 잇는다.

<!-- 그림 요청: 이온 곁의 극성 분자. 왼쪽에 +전하 Na⁺ 이온(빨간 원), 오른쪽으로 0.40 nm 떨어진 곳에 물 분자(산소 큰 원, 수소 작은 원 2개, 수소가 이온 반대쪽)와 쌍극자 화살표 p(이온에서 멀어지는 방향). 이온에서 방사형으로 뻗는 장선 6개, 장선 간격이 바깥으로 갈수록 넓어지게. 물 분자에 작용하는 알짜 힘 F 를 이온 쪽을 향하는 화살표로. 아래에 작은 그래프: 가로축 r(0.3~1.0 nm), 세로축 E (V/nm, 0~16), 곡선 E = 1.44/r², r = 0.40 nm 에서 E = 9.0 V/nm 점 표시. -->

#### 열평형에서의 평균 정렬 — 랑주뱅 함수의 유도

이제 $N$ 개의 극성 분자가 온도 $T$ 의 기체를 이루고 장 $\mathbf{E} = E\hat{\mathbf{z}}$ 가 걸려 있다. 분자 사이의 상호작용은 무시한다(묽은 기체).

1. **에너지** 장과 각 $\theta$ 를 이룬 분자의 에너지는 $U = -p_0E\cos\theta$.
2. **분포** 방향의 확률은 $e^{-U/k_\mathrm{B}T}\,d\Omega$ 에 비례한다(디딤돌 4). $x \equiv p_0E/k_\mathrm{B}T$ 로 놓는다.
3. **평균** $u = \cos\theta$ 로 치환하면

$$
\begin{aligned}
\langle\cos\theta\rangle &= \frac{\int_{-1}^{1}u\,e^{xu}\,du}{\int_{-1}^{1}e^{xu}\,du} = \frac{d}{dx}\ln\!\left(\int_{-1}^{1}e^{xu}\,du\right)\\
&= \frac{d}{dx}\ln\!\left(\frac{2\sinh x}{x}\right)
\end{aligned}
$$

4. **결과** 미분하면

$$
\langle\cos\theta\rangle = \coth x - \frac{1}{x} \equiv L(x)
$$

$L(x)$ 를 **랑주뱅 함수(Langevin function)** 라 한다(랑주뱅(Langevin)이 상자성 기체의 자기화를 다루며 처음 얻었다). 장 방향의 평균 쌍극자 모멘트는 $\langle p_z\rangle = p_0L(x)$ 이다.

5. **두 극한** $x \gg 1$(강한 장·저온)이면 $\coth x \to 1$ 이라 $L \to 1 - 1/x \to 1$: 모든 분자가 장 방향으로 늘어선 **포화**. $x \ll 1$ 이면 테일러 전개 $\coth x = 1/x + x/3 - x^3/45 + \cdots$ 에서

$$
L(x) \approx \frac{x}{3} \quad\Rightarrow\quad \langle p_z\rangle = \frac{p_0^2}{3k_\mathrm{B}T}E
$$

약한 장에서는 극성 분자도 **선형**으로 응답하고, 그 '배향 분극률'은 $p_0^2/3k_\mathrm{B}T$ 이다. 분모의 3 은 디딤돌 4 의 $\langle\cos^2\theta\rangle = 1/3$ 에서 왔다($e^{xu} \approx 1 + xu$ 로 전개하면 $\langle u\rangle \approx x\langle u^2\rangle_0 = x/3$). 온도가 높을수록 열운동이 정렬을 흩트리므로 $1/T$ 에 비례한다. 이것이 전자 분극률(온도에 거의 무관)과 배향 분극(온도에 반비례)을 실험으로 가르는 열쇠이며 ⑨에서 다시 쓴다.

<!-- 그림 요청: 랑주뱅 함수 그래프. 가로축 x = p₀E/k_BT (0~10), 세로축 ⟨cosθ⟩ (0~1). 실선 L(x) = coth x − 1/x, 점선 직선 x/3 (x 가 0~3 인 구간만), 가로 점선 L = 1(포화). 표시할 점: x = 1 에서 L = 0.313, x = 1.80 에서 L = 0.50, x = 13.5 에서 L = 0.926(그래프 범위 밖이면 화살표로 '수화 껍질 x ≈ 13'이라 적는다). 원점 근처를 확대한 작은 창에 x = 0.0015 에서 L ≈ 0.0005 표시('실험실의 장'). -->

<!-- 시뮬레이션 요청: 극성 분자 기체의 정렬. 2D 상자(또는 3D 구면 위의 점) 속 쌍극자 화살표 200개가 열운동으로 무작위로 돌고, 위쪽 방향의 장 E 슬라이더(0~최대)와 온도 T 슬라이더(50~1000 K)를 바꾸면 화살표 분포가 장 쪽으로 쏠린다. 오른쪽 그래프에 x = p₀E/k_BT 에 대한 랑주뱅 함수 곡선을 그리고, 현재 시뮬레이션의 평균 cosθ 를 점으로 찍어 곡선과 비교한다. 쌍극자 모멘트 p₀ 는 1~5 D 에서 고를 수 있게 한다. 표본 평균은 볼츠만 가중 몬테카를로로 구한다. -->

#### 예제 4 — 정렬 정도 계산

예제 3 의 두 상황에서 $\langle\cos\theta\rangle$ 를 구하시오.

**풀이**
- 수화 껍질: $x = 13.5$. $\coth 13.5 = 1.0000$ 이므로 $L = 1 - 1/13.5 = 0.926$. 쌍극자의 평균 방향 성분이 최댓값의 93 % 이다.
- 실험실의 장: $x = 1.50\times10^{-3}$. $L \approx x/3 = 5.0\times10^{-4}$. 분자 2000 개 중 '1 개 몫'만 정렬한 셈이다.
- **점검** 둘째 경우 다음 항 $x^3/45 \approx 7\times10^{-11}$ 은 첫째 항에 비해 $10^{-7}$ 배로, 선형 근사가 극히 정확하다.

#### ✔ 바로 확인

1. (O/X) 균일한 장 속의 쌍극자는 토크도 힘도 받지 않는다.
2. 빈칸: 약한 장에서 극성 분자 하나의 평균 쌍극자 모멘트는 $\langle p_z\rangle = (\qquad)E$ 이다.
3. 대전된 막대를 가는 물줄기에 가까이 하면 막대의 전하 부호와 상관없이 물줄기가 막대 쪽으로 휜다. 그 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 알짜 힘은 0 이지만 $\mathbf{p}\times\mathbf{E}$ 의 토크는 받는다.
2. $p_0^2/3k_\mathrm{B}T$
3. 물 분자가 장 방향으로 정렬(편극)하면 $U = -\mathbf{p}\cdot\mathbf{E}$ 가 장이 센 곳에서 더 낮아지므로, 장의 부호와 관계없이 장이 센 쪽(막대 쪽)으로 힘 $\nabla(\mathbf{p}\cdot\mathbf{E})$ 를 받는다.

</details>

### ③ 편극 $\mathbf{P}$ 와 속박 전하

#### 편극 — 단위 부피당 쌍극자 모멘트

거시적인 물체 속에는 분자가 $10^{28}\ \mathrm{m^{-3}}$ 쯤 들어 있다. 분자 하나하나의 쌍극자를 따라갈 수는 없으므로, 분자 수천 개를 담을 만큼 크지만 거시적으로는 점으로 볼 만큼 작은 부피 $\Delta\tau$ 를 잡아 그 안의 쌍극자를 더한다.

$$
\mathbf{P} \equiv \frac{1}{\Delta\tau}\sum_{\Delta\tau\ \text{안}}\mathbf{p}_i = N\langle\mathbf{p}\rangle
$$

$\mathbf{P}$ 를 **편극(polarization)** 이라 한다($N$ 은 분자의 수밀도). 단위는 $\mathrm{C\cdot m/m^3 = C/m^2}$, 면전하 밀도와 같다. 이 일치는 우연이 아니며 곧 그 까닭이 드러난다. (일반물리학 「전기장과 전위」에서 유전체를 '분극시킨다'고 쓴 바로 그 현상의 양이다. 빛의 진동 방향을 뜻하는 '편광'과 구별한다.)

어떤 물질이 편극되는 방식은 크게 셋이다. ① **전자 편극** 모든 원자·분자에서 전자구름이 핵에 대해 밀린다(①). ② **배향 편극** 극성 분자가 장 쪽으로 돈다(②). ③ **이온 편극** 이온 결정에서 양이온과 음이온의 부분 격자가 서로 반대로 조금 밀린다. 어느 경우든 거시적으로는 $\mathbf{P}$ 하나로 요약된다.

#### 유도 — 편극된 물체의 전위

편극 $\mathbf{P}(\mathbf{r}')$ 를 가진 물체(부피 $\mathcal{V}$, 표면 $\mathcal{S}$)가 바깥 점 $\mathbf{r}$ 에 만드는 전위를 구하자.

1. **작은 조각의 기여** 부피 $d\tau'$ 의 쌍극자 모멘트는 $\mathbf{P}\,d\tau'$ 이므로, 디딤돌 1 의 쌍극자 전위에 의해

$$
dV = \frac{1}{4\pi\varepsilon_0}\frac{\mathbf{P}(\mathbf{r}')\cdot(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\,d\tau'
$$

2. **기울기로 바꾸기** 디딤돌 1 의 항등식으로 분수를 $\nabla'(1/\lvert\mathbf{r}-\mathbf{r}'\rvert)$ 로 바꾸면

$$
V(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\int_{\mathcal{V}}\mathbf{P}\cdot\nabla'\!\left(\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\right)d\tau'
$$

3. **부분 적분** 디딤돌 2 의 식에서 $\mathbf{A} = \mathbf{P}$, $f = 1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 로 놓으면

$$
\begin{aligned}
V(\mathbf{r}) &= \frac{1}{4\pi\varepsilon_0}\oint_{\mathcal{S}}\frac{\mathbf{P}\cdot\hat{\mathbf{n}}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,da'\\
&\quad + \frac{1}{4\pi\varepsilon_0}\int_{\mathcal{V}}\frac{-\nabla'\cdot\mathbf{P}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,d\tau'
\end{aligned}
$$

4. **읽기** 첫째 항은 면전하 밀도 $\sigma_b$ 인 표면 전하의 전위, 둘째 항은 부피 전하 밀도 $\rho_b$ 의 전위와 꼴이 똑같다.

$$
\boxed{\ \sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}, \qquad \rho_b = -\nabla\cdot\mathbf{P}\ }
$$

($\hat{\mathbf{n}}$ 은 표면의 바깥 법선.) 이 둘을 **속박 전하(bound charge)** 라 한다. 편극된 물체의 장을 구하는 문제는 "쌍극자 $10^{28}$ 개의 장을 더하라"에서 "**이 두 전하 분포의 쿨롱 장을 구하라**"로 바뀌었다. 이제부터는 전자기학 1·2 의 모든 기술을 그대로 쓸 수 있다.

> [!NOTE]
> 위 유도는 물체 **바깥**의 점을 다뤘다. 물체 안의 점에서는 분자 바로 곁의 장이 원자 규모로 들쭉날쭉하므로, 미시적인 장을 분자 수천 개 규모의 부피에서 평균한 **거시적인 장**을 쓴다. 평균을 꼼꼼히 따지면 물체 안의 거시적인 장도 같은 $\sigma_b$, $\rho_b$ 가 만드는 장과 같다. 이 단원에서 물질 속의 $\mathbf{E}$ 는 언제나 이 거시적인 장이다. 분자 하나가 느끼는 장은 이것과 다르며, ⑨에서 따로 구한다.

#### 속박 전하의 물리적 뜻

속박 전하는 계산의 편의를 위한 가짜가 아니라 **실제로 그 자리에 쌓인 전하**이다.

- **면 속박 전하** 편극이 균일한 막대를 생각하자. 쌍극자들이 머리와 꼬리를 맞대고 사슬처럼 늘어서면 안쪽에서는 한 쌍극자의 $+$ 끝과 다음 쌍극자의 $-$ 끝이 겹쳐 상쇄된다. 상쇄되지 않고 남는 것은 사슬의 양 끝, 즉 표면뿐이다. 쌍극자 하나가 전하 $q$, 길이 $d$ 이고 단면 $A$ 에 사슬이 빽빽하면, 끝면에 남는 전하는 $\sigma = (\text{사슬 수})q/A$ 이고 $P = (\text{사슬 수})qd/(Ad) $ 이므로 $\sigma = P$ 이다. 끝면이 비스듬하면 같은 전하가 더 넓은 면에 퍼지므로 $\sigma = P\cos\theta = \mathbf{P}\cdot\hat{\mathbf{n}}$ 이다. 편극의 단위가 $\mathrm{C/m^2}$ 인 까닭이 이것이다.
- **부피 속박 전하** 편극이 고르지 않으면 안쪽에서도 상쇄가 완전하지 않다. 어떤 작은 부피에서 $\mathbf{P}$ 가 바깥으로 '솟아나면'(발산이 양이면) 그 부피에서 $+$ 끝이 빠져나가고 $-$ 끝이 남아 음전하가 생긴다. 그래서 $\rho_b = -\nabla\cdot\mathbf{P}$ 이다.

<!-- 그림 요청: 속박 전하가 생기는 모습. 왼쪽: 직육면체 유전체 속에 오른쪽을 향하는 작은 쌍극자(타원 안에 왼쪽 −, 오른쪽 +)를 가로 5열 × 세로 4행으로 머리–꼬리가 맞닿게 배치. 안쪽의 맞닿은 +와 −를 점선 원으로 묶어 '상쇄', 오른쪽 끝면에 + 기호 줄, 왼쪽 끝면에 − 기호 줄을 강조하고 'σb = +P', 'σb = −P' 라 적는다. 위에 큰 화살표 P(오른쪽). 오른쪽: 쌍극자가 오른쪽으로 갈수록 커지는(편극이 고르지 않은) 경우 한 줄을 그려, 이웃한 + 와 − 가 완전히 상쇄되지 않아 안쪽에 음전하가 조금씩 남는 것을 작은 − 기호로 표시하고 'ρb = −∇·P' 라 적는다. -->

**전하 보존 점검** 중성인 유전체 전체의 속박 전하는 0 이어야 한다. 발산 정리로

$$
Q_b = \oint_{\mathcal{S}}\mathbf{P}\cdot d\mathbf{a} + \int_{\mathcal{V}}(-\nabla\cdot\mathbf{P})\,d\tau = 0
$$

이 정확히 성립한다. 속박 전하는 새로 생긴 전하가 아니라 원래 있던 전하가 제자리에서 조금 밀린 결과이기 때문이다.

#### 균일하게 편극된 구

반지름 $R$ 인 구가 균일한 편극 $\mathbf{P} = P\hat{\mathbf{z}}$ 를 가진다(외부 장 없이 편극이 '얼어붙은' 물질을 **일렉트릿(electret)** 이라 한다). $\nabla\cdot\mathbf{P} = 0$ 이므로 $\rho_b = 0$, 표면에는 $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{r}} = P\cos\theta$. 이것은 디딤돌 3 의 분포 그대로이다($\sigma_0 = P$).

$$
\mathbf{E}_\text{안} = -\frac{\mathbf{P}}{3\varepsilon_0}, \qquad \text{밖: 쌍극자 } \mathbf{p} = \frac{4\pi}{3}R^3\mathbf{P}\ \text{의 장}
$$

구 안의 장은 균일하고 편극과 **반대** 방향이다. 이렇게 편극이 스스로 만들어 자기 자신을 약하게 하는 장을 **탈편극장(depolarizing field)** 이라 한다. 바깥의 쌍극자 모멘트가 '총 쌍극자 모멘트 = 편극 × 부피'인 것은 당연해 보이지만, 바깥 장이 정확히 점쌍극자 장이라는 것(사중극자 이상의 항이 하나도 없다는 것)은 구의 특별한 성질이다.

**다른 유도(겹친 두 공)** 전하 밀도 $+\rho$ 와 $-\rho$ 로 고르게 대전된 두 공이 $\mathbf{d}$ 만큼 어긋나 겹쳐 있다고 보자. 겹친 부분은 중성이고, 위·아래 가장자리에 얇은 초승달 모양의 $+$, $-$ 전하가 남는다. 이것이 바로 $\sigma_b = P\cos\theta$ 이다($P = \rho d$). 고르게 대전된 공 안의 장은 $\rho\mathbf{r}/3\varepsilon_0$ 이므로, 두 공의 장을 더하면

$$
\begin{aligned}
\mathbf{E} &= \frac{\rho\mathbf{r}_+}{3\varepsilon_0} - \frac{\rho\mathbf{r}_-}{3\varepsilon_0}\\
&= -\frac{\rho\mathbf{d}}{3\varepsilon_0} = -\frac{\mathbf{P}}{3\varepsilon_0}
\end{aligned}
$$

($\mathbf{r}_\pm$ 는 각 공의 중심에서 본 위치로, $\mathbf{r}_+ - \mathbf{r}_- = -\mathbf{d}$.) 르장드르 전개 없이 같은 결과를 얻는다.

<!-- 그림 요청: 균일하게 편극된 구의 두 가지 그림. 왼쪽: 반지름 R 인 구, 위쪽 방향의 큰 화살표 P. 표면 위쪽 반구에 + 기호(극에서 가장 촘촘하고 적도로 갈수록 성기게), 아래쪽 반구에 − 기호, 적도에는 전하 없음. 'σb = P cosθ' 표시. 구 안에는 아래쪽을 향하는 균일한 평행 장선 5개('E = −P/3ε₀'), 구 밖에는 점쌍극자 모양의 장선(위 극에서 나와 바깥을 돌아 아래 극으로 들어가는 고리 4개). 오른쪽: 거의 겹친 두 공(+ρ 공은 d 만큼 위로, −ρ 공은 아래로 어긋남), 겹친 부분은 흰색 '중성', 위쪽 초승달은 빨강(+), 아래쪽 초승달은 파랑(−). -->

#### 예제 5 — 일렉트릿 공의 장

반지름 1.0 cm 인 일렉트릿 공이 균일한 편극 $P = 1.0\times10^{-5}\ \mathrm{C/m^2}$ 를 가진다. (1) 공 안의 장, (2) 총 쌍극자 모멘트, (3) 공의 중심에서 축 방향으로 10 cm 떨어진 점의 장을 구하시오.

**풀이**
- (1) $E_\text{안} = P/3\varepsilon_0 = 1.0\times10^{-5}/(3\times8.854\times10^{-12}) = 3.8\times10^5\ \mathrm{V/m}$, $\mathbf{P}$ 와 반대 방향.
- (2) $p = \tfrac{4}{3}\pi R^3P = \tfrac{4}{3}\pi(0.010)^3(1.0\times10^{-5}) = 4.2\times10^{-11}\ \mathrm{C\cdot m}$.
- (3) 축 위: $E = \dfrac{2p}{4\pi\varepsilon_0 r^3} = \dfrac{2\times8.988\times10^9\times4.19\times10^{-11}}{(0.10)^3} = 7.5\times10^2\ \mathrm{V/m}$.
- **점검** 표면 바로 바깥 극($r = R$)에서 쌍극자 장은 $2p/(4\pi\varepsilon_0R^3) = 2P/3\varepsilon_0$, 바로 안쪽은 $-P/3\varepsilon_0$. 차이 $P/\varepsilon_0 = \sigma_b/\varepsilon_0$ 로 면전하의 경계 조건을 만족한다.

#### ✔ 바로 확인

1. 빈칸: 편극의 SI 단위는 (    )이고, 이는 면전하 밀도의 단위와 같다.
2. 편극이 $\mathbf{P} = k\mathbf{r}$($k$ 는 상수)인 반지름 $R$ 의 공에서 $\rho_b$ 와 $\sigma_b$ 를 구하시오.
3. (O/X) 균일하게 편극된 구 안의 장은 편극과 같은 방향이다.
4. 물 분자($p = 6.2\times10^{-30}\ \mathrm{C\cdot m}$, $N = 3.34\times10^{28}\ \mathrm{m^{-3}}$)가 모두 완전히 정렬했다고 할 때의 편극은?

<details>
<summary>정답</summary>

1. $\mathrm{C/m^2}$
2. $\rho_b = -\nabla\cdot(k\mathbf{r}) = -3k$, $\sigma_b = kR$. 총량 $-3k\cdot\tfrac{4}{3}\pi R^3 + kR\cdot4\pi R^2 = 0$.
3. X — 반대 방향 $-\mathbf{P}/3\varepsilon_0$ (탈편극장).
4. $P = Np = 0.21\ \mathrm{C/m^2}$. 실제 물의 편극은 보통의 장에서 이보다 훨씬 작다(②의 $x \ll 1$).

</details>

### ④ 전기 변위 $\mathbf{D}$ 와 물질 속의 가우스 법칙

#### 자유 전하와 속박 전하

유전체가 있는 계의 전하는 두 종류로 나눌 수 있다. **속박 전하** $\rho_b$ 는 편극의 결과로 생긴 전하, **자유 전하(free charge)** $\rho_f$ 는 그 밖의 모든 전하이다. 도체의 전도 전자, 축전기 판에 실어 준 전하, 유전체 속에 박아 넣은 이온이 자유 전하이다. 이름과 달리 '자유'가 움직일 수 있다는 뜻은 아니며, 우리가 **조절하고 아는** 전하라는 뜻에 가깝다.

가우스 법칙의 미분형(전자기학 1)은 **모든** 전하에 대해 성립한다.

$$
\varepsilon_0\nabla\cdot\mathbf{E} = \rho = \rho_f + \rho_b = \rho_f - \nabla\cdot\mathbf{P}
$$

$\mathbf{P}$ 항을 왼쪽으로 옮기면 $\nabla\cdot(\varepsilon_0\mathbf{E} + \mathbf{P}) = \rho_f$ 이다. 괄호 속의 장을

$$
\boxed{\ \mathbf{D} \equiv \varepsilon_0\mathbf{E} + \mathbf{P}\ }
$$

라 놓고 **전기 변위(electric displacement)** 라 부른다. 그러면

$$
\nabla\cdot\mathbf{D} = \rho_f, \qquad \oint_{\mathcal{S}}\mathbf{D}\cdot d\mathbf{a} = Q_{f,\text{안}}
$$

이것이 **물질 속의 가우스 법칙**이다. 일반물리학에서 쓴 $\oint\kappa\mathbf{E}\cdot d\mathbf{A} = q_\text{자유}/\varepsilon_0$ 는 이 식에 선형 유전체의 관계(⑥)를 넣은 특별한 경우이다. 단위는 $\mathbf{P}$ 와 같은 $\mathrm{C/m^2}$ 이다.

> [!IMPORTANT]
> 가우스 법칙의 쓸모는 **대칭**이 있을 때 생긴다. 구·원통·평면 대칭이 있으면 자유 전하만 보고 $\mathbf{D}$ 를 바로 구한 뒤, 물질의 성질로 $\mathbf{E}$ 와 $\mathbf{P}$ 를 얻는다. 속박 전하를 몰라도 되는 것이 장점이다.

#### $\mathbf{D}$ 는 자유 전하만으로 정해지지 않는다

$\nabla\cdot\mathbf{D} = \rho_f$ 는 쿨롱 법칙의 발산 $\varepsilon_0\nabla\cdot\mathbf{E} = \rho$ 와 꼴이 같다. 그래서 "$\mathbf{D}$ 는 자유 전하가 만드는 장, 즉 $\mathbf{D} = \tfrac{1}{4\pi}\int\rho_f\hat{\mathbf{r}}/r^2\,d\tau$ 이다"라고 생각하기 쉽다. 이것은 틀렸다. 벡터장은 발산과 회전이 **모두** 주어져야 정해진다(수학 도구 3 맛보기 '헬름홀츠 분해'). $\mathbf{E}$ 는 정전기에서 $\nabla\times\mathbf{E} = 0$ 이지만

$$
\nabla\times\mathbf{D} = \varepsilon_0\nabla\times\mathbf{E} + \nabla\times\mathbf{P} = \nabla\times\mathbf{P}
$$

는 일반적으로 0 이 아니다. $\mathbf{D}$ 에 대한 '쿨롱 법칙'은 없으며, $\mathbf{D}$ 의 퍼텐셜도 일반적으로 없다. 대칭(구·원통·평면)이 있거나 공간 전체가 한 가지 선형 유전체로 채워진 경우에만 $\nabla\times\mathbf{P} = 0$ 이 되어 $\mathbf{D}$ 가 자유 전하만으로 정해진다.

#### 예제 6 — 자유 전하가 없는데 $\mathbf{D} \ne 0$

일렉트릿 두 개가 있다. 하나는 두께에 비해 아주 넓은 원판으로 판에 **수직**으로 편극되었고, 다른 하나는 굵기에 비해 아주 긴 막대로 **길이 방향**으로 편극되었다. 둘 다 $P = 1.0\times10^{-5}\ \mathrm{C/m^2}$ 이고 자유 전하는 없다. 각각의 중심에서 $\mathbf{E}$ 와 $\mathbf{D}$ 를 구하시오.

**풀이**
- **원판** 속박 전하는 넓은 두 면의 $\sigma_b = \pm P$ 뿐이다. 넓은 평행판 축전기와 같으므로 안쪽 장은 $\mathbf{E} = -\mathbf{P}/\varepsilon_0$, 크기 $1.0\times10^{-5}/8.854\times10^{-12} = 1.1\times10^6\ \mathrm{V/m}$. 그러면 $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P} = 0$.
- **막대** 속박 전하는 멀리 떨어진 작은 두 끝면에만 있으므로 가운데의 장은 거의 0 이다. $\mathbf{E} \approx 0$, $\mathbf{D} \approx \mathbf{P}$, 크기 $1.0\times10^{-5}\ \mathrm{C/m^2}$.
- **의미** 둘 다 자유 전하가 0 인데 $\mathbf{D}$ 는 한쪽은 0, 다른 쪽은 $\mathbf{P}$ 이다. $\mathbf{D}$ 는 자유 전하만으로 정해지지 않는다. 막대의 경우 $\mathbf{D}$ 의 선은 막대 안에서 끝면을 지나 밖으로 이어지는데, 끝면에서 $\mathbf{P}$ 가 갑자기 0 이 되어 $\nabla\times\mathbf{P} \ne 0$ 인 자리가 모서리를 따라 생긴다.

<!-- 그림 요청: 두 일렉트릿의 E 와 D 비교(단면도). 위: 얇고 넓은 원판(가로로 긴 직사각형), 위쪽 방향 편극 P(위쪽 화살표 3개), 윗면 +, 아랫면 − 줄. 판 안의 E 선은 아래쪽을 향하는 평행선 4개, D 는 '0' 이라 적는다. 아래: 세로로 긴 막대(길이가 굵기의 10배), 위쪽 방향 P, 위 끝면 +, 아래 끝면 −. 막대 가운데에서 E ≈ 0, D 선은 위쪽을 향하는 평행선 3개가 막대 안을 지나 위 끝면 밖으로 나가 바깥을 돌아 아래 끝면으로 들어오는 닫힌 고리로 그린다. 두 그림 옆에 'ρf = 0' 표시. -->

#### ✔ 바로 확인

1. 빈칸: $\nabla\cdot\mathbf{D} = (\qquad)$.
2. (O/X) $\mathbf{D}$ 는 언제나 자유 전하의 분포만으로 정해진다.
3. 반지름 $a$ 인 도체 공에 자유 전하 $Q$ 가 있고 그 둘레를 유전체가 감싸고 있다. 중심에서 $r$ 인 곳($r > a$)의 $D$ 는?

<details>
<summary>정답</summary>

1. $\rho_f$ (자유 전하 밀도)
2. X — $\nabla\times\mathbf{D} = \nabla\times\mathbf{P}$ 가 0 이 아니면 안 된다(예제 6). 구·원통·평면 대칭에서만 자유 전하로 정해진다.
3. $D = Q/4\pi r^2$ — 구대칭이므로 유전체의 종류와 무관하다.

</details>

### ⑤ 유전체 경계면에서의 경계 조건

서로 다른 두 물질(아래 1, 위 2)이 맞닿은 면에서 장이 어떻게 이어지는지 알아야 경계값 문제를 풀 수 있다. 면의 법선 $\hat{\mathbf{n}}$ 은 1 에서 2 로(아래에서 위로) 향한다. 전자기학 1 의 '위·아래'로 쓴 경계 조건에서 아래를 1, 위를 2 라 부른 것이다.

**법선 성분** 경계면을 감싸는 납작한 상자(가우스 상자)에 $\oint\mathbf{D}\cdot d\mathbf{a} = Q_f$ 를 적용한다. 상자의 높이를 0 으로 줄이면 옆면의 기여가 사라지고

$$
D_2^\perp - D_1^\perp = \sigma_f
$$

**접선 성분** 경계면을 가로지르는 납작한 직사각형 고리에 $\oint\mathbf{E}\cdot d\mathbf{l} = 0$ 을 적용하면

$$
\mathbf{E}_1^\parallel = \mathbf{E}_2^\parallel
$$

두 조건을 정리하면 다음과 같다. $\mathbf{E}$ 와 $\mathbf{D}$ 의 역할이 엇갈린다는 점이 핵심이다.

| 장 | 법선 성분 | 접선 성분 |
|---|---|---|
| $\mathbf{E}$ | $\varepsilon_0(E_2^\perp - E_1^\perp) = \sigma_f + \sigma_b$ (모든 전하) | 연속 |
| $\mathbf{D}$ | $D_2^\perp - D_1^\perp = \sigma_f$ (자유 전하만) | $\mathbf{D}_2^\parallel - \mathbf{D}_1^\parallel = \mathbf{P}_2^\parallel - \mathbf{P}_1^\parallel$ |
| $\mathbf{P}$ | $-(P_2^\perp - P_1^\perp) = \sigma_b$ | — |

($\mathbf{P}$ 행: 물질 1 의 바깥 법선은 $+\hat{\mathbf{n}}$, 물질 2 의 바깥 법선은 $-\hat{\mathbf{n}}$ 이므로 $\sigma_b = P_1^\perp - P_2^\perp$.) 전위로 쓰면 ① $V_1 = V_2$(전위는 연속, 접선 성분 조건과 같은 말), ② $\varepsilon_2\dfrac{\partial V_2}{\partial n} - \varepsilon_1\dfrac{\partial V_1}{\partial n} = -\sigma_f$ 이다($E^\perp = -\partial V/\partial n$, $\varepsilon$ 은 ⑥의 유전율). 경계값 문제에서는 이 전위 꼴이 가장 쓰기 편하다.

<!-- 그림 요청: 유전체 경계면의 경계 조건 유도. 가로 경계면 아래쪽은 '물질 1'(옅은 노랑), 위쪽은 '물질 2'(옅은 파랑). 법선 n̂ 은 아래(1)에서 위(2)로. 왼쪽: 경계면을 가로지르는 납작한 원통형 가우스 상자(높이 ε → 0), 윗면에 D₂, 아랫면에 D₁ 화살표, 'D₂⊥ − D₁⊥ = σf'. 오른쪽: 경계면을 가로지르는 납작한 직사각형 고리(가로 길이 l, 세로 높이 → 0), 고리 위 변에 E₂∥, 아래 변에 E₁∥ 화살표(반대 방향으로 도는 방향 표시), 'E₁∥ = E₂∥'. -->

#### 장선의 굴절

경계면에 자유 전하가 없고($\sigma_f = 0$) 두 물질이 선형 유전체이면(⑥, $\mathbf{D} = \varepsilon\mathbf{E}$) 장선은 경계에서 꺾인다. 법선과 이루는 각을 $\theta_1$, $\theta_2$ 라 하면 $E_1\sin\theta_1 = E_2\sin\theta_2$ (접선 연속), $\varepsilon_1E_1\cos\theta_1 = \varepsilon_2E_2\cos\theta_2$ (법선 $D$ 연속). 나누면

$$
\frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}
$$

유전율이 큰 물질 쪽에서 장선이 법선에서 **멀어진다**(면에 더 눕는다). 장선은 유전율이 큰 물질 속을 지나기를 '좋아하는' 셈이다. 빛의 굴절(스넬 법칙, 사인의 비)과 꼴이 비슷하지만 다른 법칙이니 섞지 않는다.

<!-- 그림 요청: 장선의 굴절. 가로 경계면, 아래쪽 유리(εr = 5.0, 옅은 회색), 위쪽 공기(εr = 1). 아래쪽에서 법선과 60°를 이루며 경계로 들어오는 장선 3개가 경계에서 꺾여 위쪽에서는 법선과 19°를 이룬다. 각 θ_유리 = 60°, θ_공기 = 19° 를 호로 표시하고, 위쪽 장선 간격을 아래쪽보다 좁게 그려 공기 쪽 장이 더 셈을 보인다. 경계면에 작은 + 기호 줄과 'σb' 표시. -->

#### 예제 7 — 유리에서 공기로 나오는 장

유리판($\varepsilon_r = 5.0$) 안에서 장의 크기가 $1000\ \mathrm{V/m}$ 이고 유리–공기 경계면의 법선과 $60^\circ$ 를 이룬다. 경계면에 자유 전하는 없다. 공기 쪽 장의 크기와 방향, 경계면의 속박 전하 밀도를 구하시오.

**풀이**
- 접선 성분: $E_\parallel = 1000\sin60^\circ = 866\ \mathrm{V/m}$ (양쪽 같음).
- 법선 성분: 유리 쪽 $E_{g\perp} = 1000\cos60^\circ = 500\ \mathrm{V/m}$. $D_\perp$ 연속이므로 공기 쪽 $E_{a\perp} = \varepsilon_r E_{g\perp} = 2500\ \mathrm{V/m}$.
- 공기 쪽 장: $E_a = \sqrt{866^2 + 2500^2} = 2.6\times10^3\ \mathrm{V/m}$, 법선과의 각 $\arctan(866/2500) = 19^\circ$. 굴절 법칙 $\tan60^\circ/\tan\theta_a = 5.0$ 으로도 같은 각을 얻는다.
- 속박 전하: $\sigma_b = \varepsilon_0(E_{a\perp} - E_{g\perp}) = 8.854\times10^{-12}\times2000 = 1.8\times10^{-8}\ \mathrm{C/m^2}$. 유리의 편극 $P_\perp = \varepsilon_0(\varepsilon_r - 1)E_{g\perp}$ 와 같다($\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$).

#### ✔ 바로 확인

1. 빈칸: 자유 전하가 없는 유전체 경계면에서 연속인 것은 $\mathbf{E}$ 의 (    ) 성분과 $\mathbf{D}$ 의 (    ) 성분이다.
2. (O/X) 유전체 경계면에서 전위는 불연속일 수 있다.
3. 물($\varepsilon_r = 80$) 속에서 경계면에 수직으로 $10\ \mathrm{V/m}$ 인 장이 공기로 나온다. 자유 전하가 없을 때 공기 쪽 장은?

<details>
<summary>정답</summary>

1. 접선, 법선
2. X — 접선 성분 $\mathbf{E}$ 가 유한하므로 전위는 연속이다(전기 이중층처럼 쌍극자 층이 있는 특별한 경우만 예외).
3. $800\ \mathrm{V/m}$ — $D_\perp$ 연속: $80\times10 = 1\times E$.

</details>

### ⑥ 선형 유전체 — 감수율·유전율·유전 상수

①·②에서 분자 하나의 응답은 약한 장에서 장에 비례했다. 그러면 편극도 장에 비례한다.

$$
\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}
$$

무차원 비례 상수 $\chi_e$ 를 **전기 감수율(electric susceptibility)** 이라 하고, 이 관계를 따르는 물질을 **선형 유전체(linear dielectric)** 라 한다. 여기서 $\mathbf{E}$ 는 외부 장이 아니라 **편극 자신이 만든 장까지 포함한 전체 거시 장**이다. 그러면

$$
\mathbf{D} = \varepsilon_0(1+\chi_e)\mathbf{E} \equiv \varepsilon\mathbf{E}, \qquad \varepsilon = \varepsilon_0\varepsilon_r, \quad \varepsilon_r = 1 + \chi_e
$$

$\varepsilon$ 를 **유전율(permittivity)**, $\varepsilon_r$ 를 **비유전율** 또는 **유전 상수(dielectric constant)** 라 한다. 일반물리학의 $\kappa$ 가 바로 $\varepsilon_r$ 이다. 진공은 $\chi_e = 0$, $\varepsilon_r = 1$ 이다.

| 물질 (상온, 정적 값) | $\varepsilon_r$ (약) | 주된 편극 |
|---|---|---|
| 공기 (1 atm) | 1.0006 | 전자 |
| 아르곤 기체 (0 ℃, 1 atm) | 1.0005 | 전자 |
| 폴리에틸렌 | 2.3 | 전자 |
| 사염화 탄소(액체) | 2.2 | 전자 |
| 유리 | 4~10 | 전자 + 이온 |
| 이산화 규소($\mathrm{SiO_2}$, 박막) | 3.9 | 전자 + 이온 |
| 메탄올 | 33 | 배향 |
| 물 (25 ℃) | 78 | 배향 |
| 타이타늄산 바륨 계열 | 수백~수천 | 이온(강유전체) |

> [!WARNING]
> 선형 관계에는 한계가 있다. ① 장이 아주 세면 비선형이 된다. ② **강유전체**(타이타늄산 바륨 등)와 일렉트릿은 장이 없어도 편극이 남고 이력 현상을 보이므로 $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$ 를 쓸 수 없다. ③ 결정은 방향마다 응답이 달라 $\chi_e$ 가 텐서가 된다($P_i = \varepsilon_0\sum_j\chi_{ij}E_j$). ④ 표의 값은 **정적(직류)** 값이다. 장이 빠르게 진동하면 배향 편극이 따라가지 못해 값이 달라지는데, 유전율의 진동수 의존(분산)은 전자기학 8 「전자기파」에서 다룬다.

#### 선형 유전체에서 일이 쉬워지는 경우와 아닌 경우

$\mathbf{D} = \varepsilon\mathbf{E}$ 이니 $\nabla\times\mathbf{D} = 0$ 이고 $\mathbf{D}$ 가 자유 전하만으로 정해질 것 같지만, 그렇지 않다. $\varepsilon$ 이 곳마다 다르면 $\nabla\times(\varepsilon\mathbf{E}) = \nabla\varepsilon\times\mathbf{E} + \varepsilon\nabla\times\mathbf{E} = \nabla\varepsilon\times\mathbf{E}$ 가 유전체의 경계에서 0 이 아니다. 유전체가 공간 일부만 채우면 여전히 경계값 문제를 풀어야 한다(⑦).

**공간 전체가 한 가지 선형 유전체로 채워진 경우**에는 $\nabla\times\mathbf{D} = 0$ 이 어디서나 성립하므로 $\mathbf{D}$ 는 자유 전하만으로 정해지는 '쿨롱 장'이고

$$
\mathbf{E} = \frac{1}{\varepsilon_r}\mathbf{E}_\text{진공}
$$

이 된다. 일반물리학에서 배운 "유전체 속의 장은 $1/\kappa$ 로 줄어든다"는 이 특별한 경우의 결과이다. 균일한 선형 유전체 **안쪽**의 부피 속박 전하도 정해진다.

$$
\begin{aligned}
\rho_b &= -\nabla\cdot\mathbf{P} = -\nabla\cdot\left(\frac{\chi_e}{1+\chi_e}\mathbf{D}\right)\\
&= -\frac{\chi_e}{1+\chi_e}\rho_f
\end{aligned}
$$

자유 전하가 없는 곳에는 부피 속박 전하도 없고, 속박 전하는 표면과 자유 전하 바로 곁에만 생긴다.

#### 예제 8 — 반만 채운 축전기

넓이 $A = 1.0\times10^{-2}\ \mathrm{m^2}$, 간격 $d = 2.0\ \mathrm{mm}$ 인 평행판 축전기의 아래쪽 절반($t = 1.0\ \mathrm{mm}$)을 $\varepsilon_r = 4.0$ 인 판으로 채우고 $100\ \mathrm{V}$ 를 걸었다. (1) 판의 자유 전하 밀도, (2) 공기층과 유전체층의 장, (3) 전기 용량, (4) 유전체 표면의 속박 전하 밀도를 구하시오.

**풀이**
- **모형** 평면 대칭이므로 $D = \sigma_f$ 가 두 층에서 같다(경계면에 자유 전하 없음). 공기층 $E_a = \sigma_f/\varepsilon_0$, 유전체층 $E_s = \sigma_f/\varepsilon_0\varepsilon_r$.
- (1) $V = E_a(d-t) + E_st = \dfrac{\sigma_f}{\varepsilon_0}\left(d - t + \dfrac{t}{\varepsilon_r}\right)$ 이므로 $\sigma_f = \dfrac{8.854\times10^{-12}\times100}{1.0\times10^{-3} + 0.25\times10^{-3}} = 7.1\times10^{-7}\ \mathrm{C/m^2}$.
- (2) $E_a = 8.0\times10^4\ \mathrm{V/m}$, $E_s = 2.0\times10^4\ \mathrm{V/m}$.
- (3) $C = \sigma_fA/V = \dfrac{\varepsilon_0A}{d - t + t/\varepsilon_r} = 71\ \mathrm{pF}$ (비어 있을 때 44 pF 의 1.6 배).
- (4) $\sigma_b = P = \varepsilon_0(\varepsilon_r - 1)E_s = \sigma_f(1 - 1/\varepsilon_r) = 5.3\times10^{-7}\ \mathrm{C/m^2}$. 위판 쪽 유전체 면(위판에 가까운 면)에는 위판 전하와 반대 부호가 생긴다.
- **점검** $t \to d$ 이면 $C \to \varepsilon_r\varepsilon_0A/d$, $t \to 0$ 이면 $C \to \varepsilon_0A/d$. 두 축전기의 직렬 연결 $1/C = (d-t)/\varepsilon_0A + t/\varepsilon_0\varepsilon_rA$ 과 같다.

<!-- 그림 요청: 반만 채운 평행판 축전기의 단면. 위판(+σf, 빨간 + 줄)과 아래판(−σf, 파란 − 줄), 간격 d = 2.0 mm. 아래쪽 절반 t = 1.0 mm 에 유전체(εr = 4.0, 옅은 초록). 유전체 윗면에 작은 − 줄(σb), 아랫면에 작은 + 줄. 장선: 공기층에 아래쪽 화살표 8개(촘촘), 유전체층에 2개(성기게)로 E 가 4배 차이 나게. 오른쪽에 D 화살표는 두 층에서 같은 길이로 하나씩. 옆에 높이에 따른 전위 V(y) 그래프: 아래판 0 V, 유전체 위 경계 20 V, 위판 100 V 를 꺾인 직선으로. -->

#### 예제 9 — 물속의 이온

$\mathrm{Na^+}$ 와 $\mathrm{Cl^-}$ 의 중심 사이 거리가 0.28 nm 일 때 (1) 진공에서의 쿨롱 에너지, (2) 물($\varepsilon_r = 80$)을 연속 매질로 보았을 때의 에너지를 구하고 25 ℃ 의 $k_\mathrm{B}T$ 와 비교하시오. (3) 물속 $\mathrm{Na^+}$ 이온을 감싸는 속박 전하는 얼마인가?

**풀이**
- (1) $U = -\dfrac{e^2}{4\pi\varepsilon_0 r} = -\dfrac{1.440}{0.28}\ \mathrm{eV} = -5.1\ \mathrm{eV}$.
- (2) $-5.14/80 = -0.064\ \mathrm{eV}$. $k_\mathrm{B}T = 0.0257\ \mathrm{eV}$ 이므로 열에너지의 약 2.5 배에 불과하다. 진공에서는 열에너지의 200 배였던 결합이 물속에서는 열운동으로 쉽게 끊어진다. 소금이 물에 녹는 까닭이다.
- (3) 점전하 곁의 속박 전하는 $-\dfrac{\chi_e}{1+\chi_e}q = -\dfrac{79}{80}e$. 이온을 감싼 물 분자들이 정렬해 전하의 98.8 % 를 가린다. 바깥에서 보이는 알짜 전하는 $e/80$ 이다.
- **한계** 이온 반지름 규모에서 물을 연속 매질로 보는 것은 거친 근사이다. 이온 바로 곁의 물 분자는 이미 포화에 가깝게 정렬해 있어(예제 4) 국소적인 $\varepsilon_r$ 은 80 보다 훨씬 작다. 정확한 값은 분자 수준의 계산이 필요하지만, "물속에서 이온 사이의 힘이 수십 배 약해진다"는 결론은 옳다.

#### ✔ 바로 확인

1. 빈칸: $\varepsilon_r = 1 + (\qquad)$.
2. (O/X) 유전체가 공간 일부만 채워도 그 안의 장은 언제나 진공일 때의 $1/\varepsilon_r$ 이다.
3. 균일한 선형 유전체($\varepsilon_r = 5$) 속에 자유 전하 밀도 $\rho_f$ 가 있다. 같은 곳의 $\rho_b$ 는?

<details>
<summary>정답</summary>

1. $\chi_e$ (전기 감수율)
2. X — 공간 전체를 채우거나 대칭이 맞을 때만 성립한다. 예제 8 의 공기층 장은 오히려 비어 있을 때($5.0\times10^4\ \mathrm{V/m}$)보다 세다.
3. $-\tfrac{4}{5}\rho_f$

</details>

### ⑦ 유전체가 있는 경계값 문제 — 균일한 장 속의 유전체 구

유전율 $\varepsilon = \varepsilon_r\varepsilon_0$ 인 반지름 $R$ 의 공을 균일한 장 $\mathbf{E}_0 = E_0\hat{\mathbf{z}}$ 속에 놓았다. 공은 편극되고, 그 속박 전하가 공 안팎의 장을 바꾼다. 그런데 편극은 **바뀐** 장에 비례하므로 "장 → 편극 → 장 → …" 이 맞물린다. 이 자기 일관성 문제를 한 번에 푸는 것이 경계값 문제이다.

**1. 방정식** 공 안팎 모두 자유 전하가 없고 각 영역은 균일한 선형 유전체이므로 부피 속박 전하도 없다(⑥). 따라서 양쪽 모두 $\nabla^2V = 0$.

**2. 일반해** 축대칭이므로 르장드르 전개(전자기학 2)를 쓴다. 안쪽은 원점에서 유한, 바깥은 멀리서 균일한 장 $V \to -E_0r\cos\theta$ 로 가야 한다.

$$
V_\text{안} = \sum_l A_l r^l P_l(\cos\theta), \qquad V_\text{밖} = -E_0r\cos\theta + \sum_l \frac{B_l}{r^{l+1}}P_l(\cos\theta)
$$

**3. 경계 조건** $r = R$ 에서 (가) 전위 연속, (나) 자유 전하가 없으므로 $D_\perp$ 연속: $\varepsilon_r\,\partial V_\text{안}/\partial r = \partial V_\text{밖}/\partial r$.

**4. $l \ne 1$ 항** 외부 장에는 $P_1$ 성분만 있으므로 르장드르 다항식의 직교성에 의해 $l \ne 1$ 에서는 $A_lR^l = B_l/R^{l+1}$ 과 $\varepsilon_r lA_lR^{l-1} = -(l+1)B_l/R^{l+2}$ 가 함께 성립해야 한다. 첫째 식의 $B_l = A_lR^{2l+1}$ 을 둘째 식에 넣으면 $(\varepsilon_rl + l + 1)A_lR^{l-1} = 0$ 이다. 괄호는 양수 $\varepsilon_r$ 와 $l \ge 0$ 에서 언제나 양수이므로($l = 0$ 이어도 1) $A_l = 0$, 따라서 $B_l = 0$.

**5. $l = 1$ 항** $A \equiv A_1$, $B \equiv B_1$ 로 쓰면

$$
AR = -E_0R + \frac{B}{R^2}, \qquad \varepsilon_rA = -E_0 - \frac{2B}{R^3}
$$

풀면

$$
A = -\frac{3E_0}{\varepsilon_r + 2}, \qquad B = \frac{\varepsilon_r - 1}{\varepsilon_r + 2}E_0R^3
$$

**6. 결과**

$$
\boxed{\begin{aligned}
&\mathbf{E}_\text{안} = \frac{3}{\varepsilon_r + 2}\mathbf{E}_0 \ (\text{균일}),\\
&\mathbf{P} = 3\varepsilon_0\frac{\varepsilon_r - 1}{\varepsilon_r + 2}\mathbf{E}_0
\end{aligned}}
$$

공 안의 장은 균일하고 외부 장보다 약하다. 바깥은 원래의 균일한 장에 쌍극자 $\mathbf{p} = 4\pi\varepsilon_0\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}R^3\mathbf{E}_0 = \tfrac{4}{3}\pi R^3\mathbf{P}$ 의 장이 더해진 것이다. 표면의 속박 전하는 $\sigma_b = P\cos\theta$.

**7. 점검**
- **자기 일관성** 공은 균일하게 편극되었으므로 ③에 의해 탈편극장 $-\mathbf{P}/3\varepsilon_0$ 를 만든다. 그러면 $\mathbf{E}_\text{안} = \mathbf{E}_0 - \mathbf{P}/3\varepsilon_0$ 이고, $\mathbf{P} = \varepsilon_0(\varepsilon_r - 1)\mathbf{E}_\text{안}$ 을 넣으면 $\mathbf{E}_\text{안}(1 + (\varepsilon_r - 1)/3) = \mathbf{E}_0$, 즉 같은 결과가 나온다. 경계값 문제를 풀지 않고도 '구는 균일하게 편극된다'는 것만 알면 답을 얻는 지름길이다.
- **극한** $\varepsilon_r \to 1$: $\mathbf{E}_\text{안} \to \mathbf{E}_0$, $\mathbf{P} \to 0$ (공이 없는 것과 같다). $\varepsilon_r \to \infty$: $\mathbf{E}_\text{안} \to 0$, $B \to E_0R^3$ — 전자기학 2 의 **도체 구**와 똑같다. 도체는 '유전율이 무한대인 유전체'처럼 행동한다.
- **안쪽 장이 $E_0/\varepsilon_r$ 이 아니다** 물방울($\varepsilon_r = 80$)이면 $3/82 = 0.037$ 배로, $1/80 = 0.0125$ 배와 세 배쯤 다르다. 판 사이를 가득 채운 축전기와 달리, 공의 속박 전하는 외부 장을 다 가리지 못한다.

<!-- 그림 요청: 균일한 장 속의 유전체 구(εr = 4) 단면. 왼쪽 그림 'E 선': 아래에서 위로 향하는 균일한 장선 9개가 구에 가까워지면서 구를 피해 옆으로 벌어지고, 구 안에서는 평행한 장선 5개(외부보다 성기게, 세기 E₀/2 = 3/(4+2)E₀ 라 적는다), 구 표면 위쪽 반구에 + 기호, 아래쪽 반구에 − 기호(σb = P cosθ). 오른쪽 그림 'D 선': 같은 배치에서 D 선은 바깥에서 구 쪽으로 모여들어 구 안에서 외부보다 촘촘한 평행선(D_안 = 2ε₀E₀)으로, D 선은 끊기지 않고 구를 관통한다. 두 그림 모두 구 반지름 R, 외부 장 E₀ 표시. -->

<!-- 시뮬레이션 요청: 균일한 장 속의 유전체 구(2D 단면). 슬라이더: 비유전율 εr (1~100, 로그 눈금), 모드 전환(유전체 구 / 유전체 속의 구 모양 빈 구멍). 표시 전환: E 선 / D 선 / 등전위선 / 표면 속박 전하(σb = P cosθ 를 색으로). 해석해(안쪽 E = 3E₀/(εr+2), 빈 구멍은 3εrE₀/(2εr+1))를 써서 장선을 그리고, 화면 구석에 안쪽 장 / E₀ 와 극 바로 바깥의 장 / E₀ 값을 실시간으로 표시한다. εr 를 크게 하면 도체 구의 결과로 다가가는 것을 볼 수 있게 한다. -->

#### 예제 10 — 유리 구슬과 물방울

$E_0 = 1.0\times10^5\ \mathrm{V/m}$ 의 균일한 장 속에 유리 구슬($\varepsilon_r = 5.0$)과 물방울($\varepsilon_r = 80$)이 있다. 각각에 대해 (1) 안쪽 장, (2) 표면 속박 전하 밀도의 최댓값, (3) 극($\theta = 0$) 바로 바깥의 장을 구하시오.

**풀이**
- (1) 유리 $3E_0/7 = 4.3\times10^4\ \mathrm{V/m}$, 물 $3E_0/82 = 3.7\times10^3\ \mathrm{V/m}$.
- (2) $\sigma_{b,\max} = P = 3\varepsilon_0\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}E_0$: 유리 $1.5\times10^{-6}\ \mathrm{C/m^2}$, 물 $2.6\times10^{-6}\ \mathrm{C/m^2}$.
- (3) 극 바로 바깥은 법선 방향이고 $D_\perp$ 연속이므로 $E_\text{밖} = \varepsilon_rE_\text{안} = \dfrac{3\varepsilon_r}{\varepsilon_r + 2}E_0$: 유리 $2.1E_0 = 2.1\times10^5\ \mathrm{V/m}$, 물 $2.9E_0 = 2.9\times10^5\ \mathrm{V/m}$.
- **의미** 유전율이 큰 물체 근처, 특히 극에서는 외부 장이 최대 3 배까지 세진다($\varepsilon_r \to \infty$ 에서 $3E_0$). 뇌운 속의 물방울이나 고전압 설비 위의 빗방울 끝에서 방전이 먼저 일어나는 까닭이다.

> [!TIP]
> 💡 **반대 문제 — 유전체 속의 구 모양 빈 구멍** 같은 방법으로 유전율 $\varepsilon_r$ 인 물질 속(멀리서 장 $\mathbf{E}_0$)에 뚫린 공 모양 빈 구멍 안의 장을 구하면 $\mathbf{E}_\text{구멍} = \dfrac{3\varepsilon_r}{2\varepsilon_r + 1}\mathbf{E}_0$ 로 $E_0$ 보다 **세다**. 경계 조건에서 $\varepsilon_r$ 의 자리만 바뀐 결과이다. 절연체 속 작은 기포에 장이 몰려 그곳부터 부분 방전이 시작되는 것이 고전압 절연의 고질적인 문제이다.

#### ✔ 바로 확인

1. 빈칸: 균일한 장 $E_0$ 속 유전체 구($\varepsilon_r$) 안의 장은 (    ) 이다.
2. (O/X) 유전체 구 안의 장은 공 안의 위치에 따라 달라진다.
3. $\varepsilon_r \to \infty$ 인 구는 무엇과 같아지는가?

<details>
<summary>정답</summary>

1. $3E_0/(\varepsilon_r + 2)$
2. X — 균일하다. 구가 균일하게 편극되기 때문이다.
3. 도체 구 — 안쪽 장 0, 표면 전하 $3\varepsilon_0E_0\cos\theta$.

</details>

### ⑧ 유전체계의 에너지와 유전체가 받는 힘

#### 에너지 $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ 의 유도

전자기학 1 에서 전하 배치의 에너지를 $W = \tfrac{\varepsilon_0}{2}\int E^2d\tau$ 로 구했다. 유전체가 있으면 이 식을 그대로 쓸 수 없다. 우리가 조절하는 것은 **자유 전하**뿐이고, 자유 전하를 옮길 때 유전체는 저절로 편극되며 그 편극에도 에너지가 든다.

1. **작은 단계** 자유 전하 분포를 $\delta\rho_f$ 만큼 늘린다. 그 전하를 무한대에서 가져오는 데 드는 일은 $\delta W = \int\delta\rho_f\,V\,d\tau$.
2. **$\mathbf{D}$ 로 바꾸기** $\delta\rho_f = \nabla\cdot(\delta\mathbf{D})$ 이므로 $\delta W = \int V\,\nabla\cdot(\delta\mathbf{D})\,d\tau$.
3. **부분 적분** 디딤돌 2 에서 $\int V\nabla\cdot(\delta\mathbf{D})\,d\tau = \oint V\delta\mathbf{D}\cdot d\mathbf{a} - \int\delta\mathbf{D}\cdot\nabla V\,d\tau$. 적분 영역을 온 공간으로 넓히면 표면 항은 0 으로 간다($V\,\delta D \sim 1/r^3$, 넓이 $\sim r^2$). $-\nabla V = \mathbf{E}$ 이므로

$$
\delta W = \int\mathbf{E}\cdot\delta\mathbf{D}\,d\tau
$$

4. **선형 유전체** $\mathbf{D} = \varepsilon\mathbf{E}$ 이면 $\mathbf{E}\cdot\delta\mathbf{D} = \varepsilon\mathbf{E}\cdot\delta\mathbf{E} = \tfrac{1}{2}\delta(\varepsilon E^2) = \tfrac{1}{2}\delta(\mathbf{D}\cdot\mathbf{E})$. 0 에서 최종 상태까지 더하면

$$
\boxed{\ W = \frac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau\ }
$$

이 식과 $\tfrac{\varepsilon_0}{2}\int E^2d\tau$ 의 차이 $\tfrac{1}{2}\int\mathbf{P}\cdot\mathbf{E}\,d\tau$ 는 분자 속의 전하를 제자리에서 밀어 두는 데 저장된 에너지, 비유하면 쌍극자마다 달린 **용수철의 퍼텐셜 에너지**이다. 균일한 전자구름 모형에서 핵을 $d$ 만큼 미는 복원력은 $qE_\text{구름} = (q^2/4\pi\varepsilon_0a^3)d$ 로 정말 용수철과 같은 꼴이다. $\tfrac{\varepsilon_0}{2}\int E^2$ 는 모든 전하(자유 + 속박)를 하나씩 모으는 일이고, $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}$ 는 '자유 전하를 모으는 일 + 편극의 용수철 에너지', 즉 우리가 실제로 해 주어야 하는 일이다.

#### 예제 11 — 에너지는 어디에 저장되나

예제 8 의 축전기(71 pF, 100 V)에 대해 (1) $\tfrac{1}{2}CV^2$, (2) 층별 $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$, (3) 유전체층에서 $\tfrac{\varepsilon_0}{2}\int E^2d\tau$ 와의 차이를 구하시오.

**풀이**
- (1) $W = \tfrac{1}{2}(70.8\times10^{-12})(100)^2 = 3.54\times10^{-7}\ \mathrm{J}$.
- (2) 공기층: $\tfrac{1}{2}\varepsilon_0E_a^2\cdot A(d-t) = \tfrac{1}{2}(8.854\times10^{-12})(8.0\times10^4)^2(1.0\times10^{-5}) = 2.83\times10^{-7}\ \mathrm{J}$. 유전체층: $\tfrac{1}{2}DE_s\cdot At = \tfrac{1}{2}(7.08\times10^{-7})(2.0\times10^4)(1.0\times10^{-5}) = 7.08\times10^{-8}\ \mathrm{J}$. 합 $3.54\times10^{-7}\ \mathrm{J}$ 로 (1)과 같다.
- (3) $\tfrac{\varepsilon_0}{2}E_s^2\cdot At = 1.77\times10^{-8}\ \mathrm{J}$. 차이 $5.31\times10^{-8}\ \mathrm{J} = \tfrac{1}{2}PE_s\cdot At$ 가 편극의 '용수철'에 저장된 에너지이다.
- **의미** 같은 두께인데도 에너지의 80 % 가 공기층에 있다. 장이 센 곳에 에너지가 몰린다. 유전체의 절연 내력이 커도 얇은 공기층이 함께 있으면 먼저 공기층이 절연 파괴되는 까닭이다.

#### 유전체가 받는 힘 — 에너지 방법

일반물리학에서 유전체 판은 축전기 판 사이로 **끌려 들어간다**고 했다. 그 힘을 구하자. 힘의 직접적인 원인은 판 가장자리의 **삐져나온 장(fringing field)** 이 유전체 끝의 속박 전하를 끌어당기는 것인데, 이 장을 정확히 계산하기는 어렵다. 에너지 방법은 이 어려움을 피한다.

넓이 $w\times l$ 인 평행판(간격 $d$) 사이에 유전 상수 $\varepsilon_r$ 인 판이 길이 $x$ 만큼 들어가 있다. 두 부분이 병렬이므로

$$
C(x) = \frac{\varepsilon_0w}{d}\left[l + (\varepsilon_r - 1)x\right] = \frac{\varepsilon_0w}{d}(l + \chi_ex)
$$

**전하 $Q$ 가 일정할 때**(전지를 뗐을 때) 유전체를 천천히 $dx$ 만큼 옮기려면 전기력 $F$ 와 맞서는 힘 $-F$ 를 가해야 하므로, 내가 하는 일 $-F\,dx$ 가 에너지 증가 $dW$ 와 같다($F$ 는 전기력, 안쪽이 $+x$. 바깥으로 당기면 $dx < 0$). $W = Q^2/2C$ 이므로

$$
\begin{aligned}
F &= -\frac{dW}{dx}\bigg\rvert_Q = \frac{Q^2}{2C^2}\frac{dC}{dx}\\
&= \frac{1}{2}V^2\frac{dC}{dx} = \frac{\varepsilon_0\chi_ewV^2}{2d}
\end{aligned}
$$

$dC/dx > 0$ 이므로 $F > 0$, 판은 안쪽으로 끌린다.

**전압 $V$ 가 일정할 때**(전지를 붙였을 때)는 $W = \tfrac{1}{2}CV^2$ 이 판이 들어갈수록 **커진다.** 그렇다고 힘이 반대가 되지는 않는다. 전지가 전하 $V\,dC$ 를 밀어 넣으며 일 $V^2dC$ 를 하고, 그 절반이 축전기 에너지($\tfrac{1}{2}V^2dC$), 나머지 절반이 역학적 일 $F\,dx$ 가 된다. 그래서 $F = +\tfrac{1}{2}V^2\,dC/dx$ 로 같은 힘이다. 힘은 그 순간의 장과 전하 배치로 정해지므로 어느 쪽으로 계산해도 같아야 하고, $W$ 의 부호를 따질 때 전지가 한 일을 빠뜨리지 않는 것이 핵심이다.

<!-- 그림 요청: 축전기 판 사이로 일부 들어간 유전체 판. 가로로 긴 두 평행판(길이 l, 간격 d), 왼쪽에서 유전체 판이 x 만큼 들어와 있다. 판 사이 장선은 세로 평행선, 오른쪽 판 끝과 유전체 오른쪽 끝(판 안쪽) 근처에서는 장선이 휘어 바깥으로 불룩한 삐져나온 장을 이룬다. 유전체 판의 왼쪽 끝 근처(판 바깥 가장자리)에서 휘어진 장선이 유전체 표면의 속박 전하(윗면 −, 아랫면 +)를 비스듬히 지나며, 그 장의 수평 성분이 유전체를 오른쪽(안쪽)으로 끄는 힘 F 를 굵은 화살표로 표시. 위에 '−x 방향 바깥, +x 방향 안쪽' 축. -->

#### 예제 12 — 판 사이로 솟아오르는 기름

간격 $d = 1.0\ \mathrm{mm}$ 인 두 수직 평행판의 아랫부분을 절연유($\varepsilon_r = 2.2$, 밀도 $870\ \mathrm{kg/m^3}$)에 담그고 $5.0\ \mathrm{kV}$ 를 걸었다. 기름은 판 사이에서 얼마나 높이 올라가는가? (모세관 효과는 무시)

**풀이**
- **모형** 기름은 위 문단의 유전체 판과 같다. 판의 폭을 $w$ 라 하면 위쪽으로 끄는 힘 $F = \varepsilon_0\chi_ewV^2/2d$ 가 올라온 기름 기둥의 무게 $\rho g(wd)h$ 와 균형을 이룬다.
- **식** $h = \dfrac{\varepsilon_0\chi_eV^2}{2\rho gd^2}$. 폭 $w$ 가 지워진다.
- **대입** $h = \dfrac{8.854\times10^{-12}\times1.2\times(5.0\times10^3)^2}{2\times870\times9.80\times(1.0\times10^{-3})^2} = 1.6\times10^{-2}\ \mathrm{m}$, 약 1.6 cm.
- **점검** 판 사이 장은 $V/d = 5.0\ \mathrm{MV/m}$ 로 공기의 절연 파괴 장보다 세지만 기름 속(위쪽 공기층과 판 가장자리는 주의)에서는 견딘다. $h \propto V^2/d^2 = E^2$ 이므로 장의 에너지 밀도 차이 $\tfrac{1}{2}(\varepsilon - \varepsilon_0)E^2$ 이 단위 부피당 중력 퍼텐셜 에너지 $\rho gh$ 와 맞먹는다는 뜻이다. 실제로 유전체 액체의 유전율을 재는 방법 가운데 하나이다.

#### ✔ 바로 확인

1. 빈칸: 선형 유전체계의 정전기 에너지는 $W = \tfrac{1}{2}\int(\qquad)\,d\tau$ 이다.
2. (O/X) 전지를 연결한 채 유전체 판을 넣으면 축전기 에너지가 늘어나므로 판은 밀려 나간다.
3. $\tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ 와 $\tfrac{\varepsilon_0}{2}\int E^2d\tau$ 의 차이는 무엇의 에너지인가?

<details>
<summary>정답</summary>

1. $\mathbf{D}\cdot\mathbf{E}$
2. X — 전지가 한 일의 절반이 역학적 일이 되어 판은 끌려 들어간다. 힘은 $Q$ 일정일 때와 같다.
3. 편극된 분자 속 전하를 제자리에서 밀어 둔 '용수철'의 에너지 $\tfrac{1}{2}\int\mathbf{P}\cdot\mathbf{E}\,d\tau$.

</details>

### ⑨ 미시와 거시의 연결 — 클라우지우스–모소티 관계와 랑주뱅–디바이 식

이제 ①·②의 분자 하나의 성질($\alpha$, $p_0$)과 ⑥의 거시적인 $\varepsilon_r$ 을 잇는다. 묽은 기체라면 간단하다. 분자 하나가 $\alpha E$ 의 쌍극자를 가지므로 $P = N\alpha E$, 즉 $\chi_e = N\alpha/\varepsilon_0$ 이다. 그러나 밀한 물질에서는 문제가 생긴다.

#### 국소장 — 분자가 실제로 느끼는 장

분자의 쌍극자를 만드는 장은 거시적인 장 $\mathbf{E}$ 가 아니라 **그 분자 자신을 뺀 나머지 모든 전하**가 그 자리에 만드는 장이다. 이것을 **국소장(local field)** $\mathbf{E}_\text{국소}$ 라 한다. 로런츠(Lorentz)의 방법으로 구하자.

1. **가상의 공 파내기** 분자를 중심으로 분자 간격보다 훨씬 큰(그러나 거시적으로는 작은) 공을 그린다. 국소장 = (공 바깥의 물질이 만드는 장) + (공 안의 다른 분자들이 만드는 장).
2. **공 바깥의 기여** 공을 파낸 물질은 '전체 물질'에서 '균일하게 편극된 공'을 뺀 것이다. 전체 물질의 장은 $\mathbf{E}$, 균일하게 편극된 공이 자기 안에 만드는 장은 $-\mathbf{P}/3\varepsilon_0$ (③)이므로 공 바깥의 기여는 $\mathbf{E} - (-\mathbf{P}/3\varepsilon_0) = \mathbf{E} + \mathbf{P}/3\varepsilon_0$.
3. **공 안의 기여** 공 안의 이웃 쌍극자들이 중심에 만드는 장은 배치에 따라 다르다. 입방 격자나 무작위로 퍼진 등방적 배치에서는 대칭에 의해 서로 상쇄되어 0 이다.
4. **결과**

$$
\mathbf{E}_\text{국소} = \mathbf{E} + \frac{\mathbf{P}}{3\varepsilon_0}
$$

국소장은 거시 장보다 세다. 이웃 분자들이 같은 방향으로 편극되어 서로를 거든다.

<!-- 그림 요청: 로런츠의 국소장 유도. 오른쪽을 향하는 거시 장 E 와 편극 P 를 가진 유전체(작은 쌍극자 화살표가 격자 모양으로 촘촘히 배열). 가운데 분자 하나(진하게)를 중심으로 점선 공을 그린다. 공 표면 안쪽 면에 왼쪽 반구 +, 오른쪽 반구 − 기호(파낸 구멍 벽의 속박 전하: 구멍 쪽에서 본 σ = −P cosθ). 공 안의 이웃 쌍극자 몇 개는 옅게 그리고 '대칭이면 합 0', 구멍 벽 전하가 중심에 만드는 장 +P/3ε₀ 를 오른쪽 화살표로. 아래에 'E_국소 = E + P/3ε₀'. -->

#### 클라우지우스–모소티 관계

비극성 분자로 된 등방적 물질에서 분자의 쌍극자는 $\alpha\mathbf{E}_\text{국소}$ 이다.

$$
\mathbf{P} = N\alpha\left(\mathbf{E} + \frac{\mathbf{P}}{3\varepsilon_0}\right) \quad\Rightarrow\quad \mathbf{P} = \frac{N\alpha}{1 - N\alpha/3\varepsilon_0}\mathbf{E}
$$

$\chi_e = \dfrac{N\alpha/\varepsilon_0}{1 - N\alpha/3\varepsilon_0}$ 를 $\varepsilon_r = 1 + \chi_e$ 에 넣어 정리하면

$$
\boxed{\ \frac{\varepsilon_r - 1}{\varepsilon_r + 2} = \frac{N\alpha}{3\varepsilon_0}\ }
$$

이것이 **클라우지우스–모소티 관계(Clausius–Mossotti relation)** 이다. 왼쪽은 거시적인 측정값, 오른쪽은 분자의 성질과 수밀도이다. 묽은 기체($N\alpha/\varepsilon_0 \ll 1$)에서는 $\varepsilon_r \approx 1 + N\alpha/\varepsilon_0$ 로 국소장 보정이 사라진다. 양변에 몰 질량/밀도를 곱한 $\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}\dfrac{M}{\rho} = \dfrac{N_\mathrm{A}\alpha}{3\varepsilon_0}$ 를 **몰 분극**이라 하며, 같은 물질의 기체와 액체에서 거의 같은 값이 나온다. 빛의 진동수에서는 $\varepsilon_r$ 대신 굴절률의 제곱 $n^2$ 이 들어가는 같은 꼴의 식(로런츠–로렌츠 식)이 되는데, 이것은 분산을 다루는 전자기학 8 의 몫이다.

#### 예제 13 — 아르곤의 기체와 액체

아르곤의 분극률은 $\alpha/4\pi\varepsilon_0 = 1.64\ \text{Å}^3$ 이다. (1) 0 ℃, 1 atm 기체($N = 2.687\times10^{25}\ \mathrm{m^{-3}}$)와 (2) 액체 아르곤(밀도 $1.40\ \mathrm{g/cm^3}$, 몰 질량 39.95 g/mol)의 유전 상수를 예측하시오.

**풀이**
- 편리한 꼴: $\dfrac{N\alpha}{3\varepsilon_0} = \dfrac{4\pi}{3}N\left(\dfrac{\alpha}{4\pi\varepsilon_0}\right)$.
- (1) 기체: $N\alpha/\varepsilon_0 = 4\pi\times2.687\times10^{25}\times1.64\times10^{-30} = 5.5\times10^{-4}$. $\varepsilon_r = 1.00055$. (측정값은 약 1.0005 로 잘 맞는다.)
- (2) 액체: $N = \dfrac{1.40\times10^3}{0.03995}\times6.022\times10^{23} = 2.11\times10^{28}\ \mathrm{m^{-3}}$. $y \equiv N\alpha/3\varepsilon_0 = \tfrac{4\pi}{3}\times2.11\times10^{28}\times1.64\times10^{-30} = 0.145$. $\varepsilon_r = \dfrac{1 + 2y}{1 - y} = 1.51$.
- **비교** 국소장을 무시하면 $\varepsilon_r = 1 + 3y = 1.43$ 이 된다. 액체 아르곤의 측정값(약 1.5)은 클라우지우스–모소티 쪽과 맞는다. 밀도가 기체의 약 800 배인 액체에서는 국소장 보정이 5 % 쯤의 차이를 만든다.

#### 랑주뱅–디바이 식 — 극성 분자까지

극성 분자로 된 기체에서는 전자 분극(①)과 배향 분극(②)이 함께 일어난다. 약한 장에서 분자 하나의 평균 쌍극자는

$$
\langle\mathbf{p}\rangle = \left(\alpha + \frac{p_0^2}{3k_\mathrm{B}T}\right)\mathbf{E}_\text{국소}
$$

이므로 클라우지우스–모소티 관계에서 $\alpha$ 를 괄호 속 유효 분극률로 바꾼다.

$$
\boxed{\ \frac{\varepsilon_r - 1}{\varepsilon_r + 2} = \frac{N}{3\varepsilon_0}\left(\alpha + \frac{p_0^2}{3k_\mathrm{B}T}\right)\ }
$$

이것이 **랑주뱅–디바이 식(Langevin–Debye equation)** 이다(디바이(Debye)가 극성 분자의 유전 상수를 이 식으로 설명했다). 유효 분극률을 $1/T$ 에 대해 그리면 직선이 되며, **절편이 전자 분극률 $\alpha$, 기울기가 $p_0^2/3k_\mathrm{B}$** 이다. 이 '디바이 도시'는 분자의 쌍극자 모멘트를 재는 고전적인 방법이었다. 비극성 분자는 기울기가 0 인 수평선이다.

#### 예제 14 — 디바이 도시로 쌍극자 모멘트 구하기

염화 수소 기체의 유전 상수를 여러 온도에서 재어 분자 하나의 유효 분극률 $\alpha_\text{유효}/4\pi\varepsilon_0$ 을 구했다(**모의 자료**).

| $T$ (K) | 250 | 300 | 350 | 400 | 450 |
|---|---|---|---|---|---|
| $\alpha_\text{유효}/4\pi\varepsilon_0$ (Å³) | 13.89 | 12.02 | 10.68 | 9.67 | 8.89 |

(1) 전자 분극률과 (2) 쌍극자 모멘트(D 단위, $1\ \mathrm{D} = 3.336\times10^{-30}\ \mathrm{C\cdot m}$)를 구하시오.

**풀이**
- **모형** $\dfrac{\alpha_\text{유효}}{4\pi\varepsilon_0} = \dfrac{\alpha}{4\pi\varepsilon_0} + \dfrac{p_0^2}{3k_\mathrm{B}(4\pi\varepsilon_0)}\cdot\dfrac{1}{T}$: $1/T$ 에 대한 직선.
- **직선 맞춤** 다섯 점에 최소 제곱 직선을 맞추면 기울기 $2.81\times10^3\ \text{Å}^3\cdot\mathrm{K}$, 절편 $2.64\ \text{Å}^3$. (양 끝 두 점만으로도 기울기 $\dfrac{13.89 - 8.89}{1/250 - 1/450} = 2.81\times10^3$ 이다.)
- (1) $\alpha/4\pi\varepsilon_0 \approx 2.6\ \text{Å}^3$.
- (2) $p_0^2 = 3k_\mathrm{B}(4\pi\varepsilon_0)\times(\text{기울기}) = 3\times1.381\times10^{-23}\times1.113\times10^{-10}\times2.81\times10^{3}\times10^{-30}$, $p_0 = 3.6\times10^{-30}\ \mathrm{C\cdot m} = 1.08\ \mathrm{D}$.
- **점검** 300 K 에서 배향 부분($12.02 - 2.64 = 9.4\ \text{Å}^3$)이 전자 부분의 3.5 배이다. 극성 기체의 유전 상수는 주로 배향 분극에서 온다. 구한 $p_0$ 는 일반화학에서 본 HCl 의 쌍극자 모멘트(약 1.1 D)와 맞는다.

<!-- 그림 요청: 디바이 도시. 가로축 1/T (단위 10⁻³ K⁻¹, 0~4.5), 세로축 α_유효/4πε₀ (Å³, 0~16). 예제 14 의 다섯 점(1/T = 4.00, 3.33, 2.86, 2.50, 2.22 에서 13.89, 12.02, 10.68, 9.67, 8.89)을 검은 원으로, 맞춘 직선 y = 2.64 + 2.81·(1000/T) 를 1/T = 0 까지 연장해 절편 2.64 를 표시. 비교용으로 비극성 분자(예: 절편 2.6 인 수평 점선)를 함께 그리고 '비극성: 기울기 0' 이라 적는다. -->

> [!NOTE]
> 클라우지우스–모소티와 랑주뱅–디바이 식은 기체와 비극성 액체에서는 잘 맞지만 **극성 액체**에서는 크게 어긋난다. 물에 그대로 넣으면 오른쪽이 1 을 넘어 $\varepsilon_r$ 이 무한대 또는 음수가 되는 엉뚱한 답이 나온다(문제 17). 극성 분자 사이의 강한 상호작용과 수소 결합 때문에 '이웃의 기여가 상쇄된다'는 가정이 깨지기 때문이며, 이를 고친 이론은 STEP 5 에서 소개한다.

#### ✔ 바로 확인

1. 빈칸: 등방적 물질에서 국소장은 $\mathbf{E}_\text{국소} = \mathbf{E} + (\qquad)$ 이다.
2. (O/X) 비극성 기체의 유전 상수는 온도에 따라 거의 변하지 않는다(밀도가 일정할 때).
3. 디바이 도시에서 기울기와 절편은 각각 무엇을 알려 주는가?

<details>
<summary>정답</summary>

1. $\mathbf{P}/3\varepsilon_0$
2. O — 전자 분극률은 온도에 거의 무관하다. 배향 분극이 없다.
3. 기울기 $\propto p_0^2$ (영구 쌍극자 모멘트), 절편 = 전자 분극률 $\alpha$.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| $\nabla\cdot\mathbf{D} = \rho_f$ 이므로 $\mathbf{D}$ 는 자유 전하만으로 정해진다 | 벡터장은 발산과 회전이 함께 정한다. $\nabla\times\mathbf{D} = \nabla\times\mathbf{P}$ 는 유전체 경계에서 0 이 아니다 | 대칭(구·원통·평면)이 있거나 공간 전체가 한 유전체일 때만 자유 전하로 정해진다. 자유 전하가 0 인 일렉트릿도 $\mathbf{D} \ne 0$ 일 수 있다(예제 6) |
| 속박 전하는 계산을 위한 가짜 전하이다 | 쌍극자 사슬의 끝과 고르지 않은 편극에서 상쇄되지 않고 남은 **실제** 전하이다 | 속박 전하도 쿨롱 장을 만들고 힘을 받는다. 다만 원래 있던 전하가 제자리에서 밀린 것이라 총합은 0 이다 |
| 유전체 속의 장은 언제나 진공일 때의 $1/\varepsilon_r$ 이다 | 공간 전체를 채운 경우의 결과일 뿐이다 | 유전체 구 안은 $3E_0/(\varepsilon_r+2)$, 반만 채운 축전기의 공기층은 오히려 세진다(예제 8, 10) |
| $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$ 의 $\mathbf{E}$ 는 걸어 준 외부 장이다 | 편극은 자기 자신이 만든 장(탈편극장)까지 포함한 전체 장에 응답한다 | 그래서 경계값 문제가 '자기 일관성' 문제가 된다. 구는 $\mathbf{E}_0 - \mathbf{P}/3\varepsilon_0$ 에 응답한다 |
| 분자가 느끼는 장은 거시적인 장 $\mathbf{E}$ 와 같다 | 거시 장은 분자 수천 개 규모의 평균이고, 분자 자신의 기여까지 들어 있다 | 분자는 국소장 $\mathbf{E} + \mathbf{P}/3\varepsilon_0$ 을 느낀다(등방적 물질). 밀한 물질에서 클라우지우스–모소티 보정이 필요한 까닭이다 |
| 전지를 붙인 채 유전체를 넣으면 축전기 에너지가 늘어나므로 유전체는 밀려 나간다 | 전지가 한 일 $V^2dC$ 를 빠뜨렸다 | 그 절반이 축전기 에너지, 절반이 역학적 일이다. 힘은 전하 일정일 때와 같고 언제나 안쪽으로 끈다 |
| 유전율이 큰 물질 속에서는 장선이 법선 쪽으로 꺾인다 | $\tan\theta_1/\tan\theta_2 = \varepsilon_1/\varepsilon_2$ 를 거꾸로 읽었다 | 유전율이 큰 쪽에서 장선이 법선에서 멀어져 면에 눕는다(예제 7) |
| 극성 분자는 장 속에서 거의 모두 장 방향으로 늘어선다 | 보통의 장에서 $p_0E/k_\mathrm{B}T \sim 10^{-3}$ 이다 | 평균 정렬은 $x/3$, 분자 수천 개 중 하나 몫이다. 포화는 이온 곁처럼 장이 $10^9\ \mathrm{V/m}$ 를 넘는 곳에서만 일어난다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 국소장과 선형 응답이 연구에서 어떻게 고쳐지고 일반화되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 응집 물질 물리 | 강유전체·압전체의 상전이, 유전 함수 $\varepsilon(\mathbf{k}, \omega)$ 와 가리기(screening), 포논과 이온 편극 |
| 고급 양자역학·양자 화학 | 2차 섭동 이론으로 분극률 계산, 반데르발스 힘(분산력)의 유도 |
| 통계역학·액체 이론 | 극성 액체의 유전 상수(온사거·커크우드 이론), 분자 동역학으로 쌍극자 요동에서 $\varepsilon_r$ 계산 |
| 전기화학·생물물리 | 연속 용매 모형(본 식, 푸아송–볼츠만 방정식), 단백질 내부의 유효 유전율 |
| 전기 재료·소자 공학 | 고유전율 박막, 유전 손실과 절연 파괴, 메타 물질 |

### 맛보기 ① 국소장 이론의 한계와 온사거의 반작용장

클라우지우스–모소티 관계에 극성 분자를 넣으면 $N\alpha_\text{유효}/3\varepsilon_0 \to 1$ 에서 $\varepsilon_r$ 이 발산한다. 국소장이 편극을 키우고, 커진 편극이 다시 국소장을 키우는 되먹임이 끝없이 커지는 셈이다(이른바 '편극 파국'). 물에서는 오른쪽이 4 를 넘어 이 이론이 완전히 무너진다. 온사거(Onsager)는 분자를 빈 구멍 속의 쌍극자로 보고, 쌍극자가 주위 유전체를 편극시켜 되돌려 받는 **반작용장**은 쌍극자와 늘 나란해 정렬에 기여하지 않는다는 점을 지적했다. 이 보정으로 발산이 사라지고, 커크우드(Kirkwood)는 이웃 분자 방향의 상관(수소 결합)을 나타내는 인자를 더해 물의 $\varepsilon_r \approx 80$ 을 설명했다. 오늘날에는 분자 동역학 시뮬레이션에서 계 전체의 쌍극자 요동 $\langle M^2\rangle$ 으로 유전 상수를 직접 계산한다.

### 맛보기 ② 강유전체와 란다우 이론

편극 파국이 진짜로 일어나는 물질이 있다. 타이타늄산 바륨은 약 120 ℃ 아래에서 장이 없어도 편극이 생긴다(자발 편극). 란다우(Landau)는 자유 에너지를 편극의 거듭제곱으로 전개했다.

$$
F(P) = F_0 + \frac{a}{2}(T - T_c)P^2 + \frac{b}{4}P^4 - EP \qquad (a, b > 0)
$$

$T > T_c$ 에서는 $P = 0$ 이 최소이고 약한 장에서 $\chi \propto 1/(T - T_c)$ (퀴리–바이스 법칙)로 $T_c$ 에 다가갈수록 유전 상수가 치솟는다. $T < T_c$ 에서는 $P = \pm\sqrt{a(T_c - T)/b}$ 두 곳이 최소가 되어 자발 편극과 이력 현상이 나타난다. 적층 세라믹 축전기의 거대한 유전 상수, 강유전체 메모리, 압전 소자가 모두 이 근처의 물리를 쓴다. 강자성체의 평균장 이론(전자기학 5, 고체물리학 7)과 수학적으로 같은 구조이다.

### 맛보기 ③ 분극률의 양자역학적 계산

①에서 균일한 전자구름 모형은 수소의 분극률을 4.5 배 작게 주었다. 양자역학에서 장 $E$ 에 의한 에너지 이동의 2차 섭동항이 $-\tfrac{1}{2}\alpha E^2$ 이고, 그로부터

$$
\alpha = 2\sum_{n \ne 0}\frac{\lvert\langle n|\hat{d}_z|0\rangle\rvert^2}{E_n - E_0}
$$

($\hat{d}_z = -ez$ 는 쌍극자 연산자)를 얻는다. 들뜬 상태가 가깝고 전이 쌍극자가 클수록 분극률이 크다. 알칼리 원자의 큰 분극률은 바닥 상태 바로 위의 p 상태가 가깝기 때문이다. 이 식에서 장의 진동수를 살리면 분산이 나오고, 두 분자의 요동 쌍극자를 함께 다루면 분산력($1/r^6$)이 유도된다.

> 참고로 가우스 단위계에서는 $\mathbf{D} = \mathbf{E} + 4\pi\mathbf{P}$, $\nabla\cdot\mathbf{D} = 4\pi\rho_f$, $\varepsilon_r = 1 + 4\pi\chi_e$ 로 쓰며, 분극률은 처음부터 부피 단위(cm³)로 나온다. SI 의 $\alpha/4\pi\varepsilon_0$ 이 바로 가우스 단위의 분극률이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 분극률 | 전자구름 모형, $\alpha/4\pi\varepsilon_0 \sim a^3$ | 섭동 이론, 진동수 의존 $\alpha(\omega)$, 텐서와 초분극률 |
| 국소장 | 로런츠 국소장, 클라우지우스–모소티 | 온사거·커크우드 이론, 쌍극자 요동 공식 |
| 매질 | 선형·등방·정적 | 비선형, 이방성 텐서, 진동수·파수 의존 $\varepsilon(\mathbf{k},\omega)$ |
| 질서 | 일렉트릿(얼어붙은 편극) | 강유전 상전이, 란다우 이론, 자구 |
| 응용 계산 | 구·평판·동축선의 해석해, 간단한 이완법 | 유한 요소법, 연속 용매 모형, 제일원리 계산 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 고유전율 게이트 절연막

- **원리** 트랜지스터의 게이트는 얇은 절연막을 사이에 둔 축전기이다. 단위 넓이당 용량 $\varepsilon_0\varepsilon_r/t$ 가 클수록 적은 전압으로 채널의 전하를 많이 끌어모은다.
- **어디에 쓰이나** 이산화 규소($\varepsilon_r = 3.9$)를 1 nm 남짓까지 얇게 하자 전자가 절연막을 **터널링**해 새는 전류가 감당할 수 없게 되었다. 그래서 하프늄 산화물처럼 유전 상수가 큰(약 20~25) 물질로 바꾸어, 같은 용량을 몇 배 두꺼운 막으로 얻는다(문제 11). 터널링 확률은 두께에 지수적으로 줄어들기 때문이다.

### 사례 2. 유전 영동 — 전하 없는 입자를 장으로 고르기

- **원리** 불균일한 장 속의 편극된 물체는 장이 센 쪽 또는 약한 쪽으로 힘을 받는다(②). 매질(유전율 $\varepsilon_m$) 속 반지름 $R$ 인 공이 받는 힘은 ⑦의 결과를 써서 $\mathbf{F} = 2\pi\varepsilon_mR^3K\nabla(E^2)$, $K = \dfrac{\varepsilon_p - \varepsilon_m}{\varepsilon_p + 2\varepsilon_m}$ 이다. $K$ 는 유전체 구 문제에 나온 바로 그 인자이다.
- **어디에 쓰이나** $K$ 의 부호에 따라 입자가 장이 센 전극 쪽으로 가거나(양의 유전 영동) 밀려나므로, 미세 유체 칩에서 살아 있는 세포와 죽은 세포, 암세포와 정상 세포를 전하를 띠게 하지 않고 가른다. 실제로는 교류 장을 쓰고 진동수를 바꿔 $K$ 의 부호를 조절한다.

### 사례 3. 일렉트릿 마이크

- **원리** 편극이나 전하가 얼어붙은 일렉트릿 막(③)은 외부 전원 없이 영구적인 장을 만든다. 소리가 막을 흔들면 맞은편 전극과의 간격이 바뀌어 유도 전하가 변하고, 이것이 전기 신호가 된다.
- **어디에 쓰이나** 값싸고 작아 전화기·보청기·노트북의 마이크로 오랫동안 널리 쓰였다. 같은 원리를 미세 가공한 MEMS 마이크가 뒤를 잇고 있다.

### 사례 4. 용매의 유전 상수와 화학

- **원리** 반지름 $a$, 전하 $q$ 인 이온을 진공에서 유전체 속으로 옮길 때의 자유 에너지 변화(본(Born) 모형)는 ⑧의 에너지로 $\Delta G = -\dfrac{q^2}{8\pi\varepsilon_0a}\left(1 - \dfrac{1}{\varepsilon_r}\right)$ 이다. 유전 상수가 큰 용매일수록 이온을 안정하게 한다.
- **어디에 쓰이나** 물(78)·다이메틸 설폭사이드(약 47)·아세토나이트릴(약 37)처럼 유전 상수가 큰 용매는 이온 반응과 전해질에, 헥세인(약 1.9)처럼 작은 용매는 비극성 반응에 쓴다. 리튬 이온 전지의 전해액은 유전 상수가 큰 탄산 에틸렌과 점성이 낮은 선형 탄산염을 섞어 이온 해리와 이동도를 함께 맞춘다(문제 10).

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 반도체 소자·공정 엔지니어 | 게이트 절연막·메모리 축전기의 유전체 설계와 신뢰성 평가 | 물리학, 전자공학, 재료공학 |
| 전자 세라믹·부품 연구원 | 적층 세라믹 축전기, 강유전·압전 소재 개발 | 재료공학, 세라믹공학, 물리학 |
| 고전압·전력 설비 엔지니어 | 케이블·변압기 절연 설계, 부분 방전 진단 | 전기공학, 물리학 |
| 바이오 MEMS 연구원 | 유전 영동 세포 분리, 전기 임피던스 바이오 센서 | 바이오공학, 기계공학, 물리학 |
| 계산 화학·생물물리 연구원 | 연속 용매 모형, 분자 시뮬레이션으로 유전 성질 계산 | 화학, 물리학, 생명과학 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 이완법으로 유전체 원통 속의 장 구하기

**목표** 유전율이 곳마다 다른 2차원 격자에서 $\nabla\cdot(\varepsilon\nabla V) = 0$ 을 이완법으로 풀어, 균일한 장 속 유전체 원통 안의 장을 해석해와 비교한다. (원통 좌표에서 ⑦과 같은 방법으로 풀면 안쪽 장은 $\dfrac{2}{\varepsilon_r + 1}E_0$ 로 균일하다.)

**준비물** python(numpy)이 설치된 컴퓨터

**원리** 격자 간격을 1 로 두고 점 $(i,j)$ 를 감싼 작은 상자에서 $\oint\mathbf{D}\cdot d\mathbf{a} = 0$ 을 쓰면, 이웃 네 점과의 '면'의 유전율 $\varepsilon_{i\pm1/2,j}$, $\varepsilon_{i,j\pm1/2}$ (두 점의 평균)를 가중치로 한 가중 평균이 된다. 전자기학 2 의 이완법에서 유전율이 모두 같으면 단순 평균으로 돌아간다.

$$
\begin{aligned}
V_{i,j} &= N_{i,j}/S_{i,j},\\
N_{i,j} &= \varepsilon_{i+\frac12,j}V_{i+1,j} + \varepsilon_{i-\frac12,j}V_{i-1,j}\\
&\quad + \varepsilon_{i,j+\frac12}V_{i,j+1} + \varepsilon_{i,j-\frac12}V_{i,j-1},\\
S_{i,j} &= \varepsilon_{i+\frac12,j} + \varepsilon_{i-\frac12,j} + \varepsilon_{i,j+\frac12} + \varepsilon_{i,j-\frac12}
\end{aligned}
$$

**과정**
1. 아래 코드를 실행한다. 가장자리 전위는 균일한 장의 값 $-E_0x$ 로 고정하고, 반지름 12 칸 안쪽에 $\varepsilon_r$ 를 준다.

```python
import numpy as np
n, R, er, E0 = 121, 12, 4.0, 1.0
x = np.arange(n) - n//2
X, Y = np.meshgrid(x, x, indexing="ij")
eps = np.where(X**2 + Y**2 < R**2, er, 1.0)
V = -E0 * X.astype(float)                  # 처음 추측: 균일한 장
ex = 0.5*(eps[1:, :] + eps[:-1, :])        # x 방향 면의 유전율
ey = 0.5*(eps[:, 1:] + eps[:, :-1])        # y 방향 면의 유전율
for it in range(20000):
    num = (ex[1:, 1:-1]*V[2:, 1:-1] + ex[:-1, 1:-1]*V[:-2, 1:-1]
         + ey[1:-1, 1:]*V[1:-1, 2:] + ey[1:-1, :-1]*V[1:-1, :-2])
    den = ex[1:, 1:-1] + ex[:-1, 1:-1] + ey[1:-1, 1:] + ey[1:-1, :-1]
    new = num/den
    change = np.max(np.abs(new - V[1:-1, 1:-1]))
    V[1:-1, 1:-1] = new
    if change < 1e-6:
        break
c = n//2
print("E_in/E0 =", -(V[c+3, c] - V[c-3, c])/6, "이론:", 2/(er + 1))
```

2. $\varepsilon_r$ 를 2, 4, 10, 80 으로 바꾸어 안쪽 장을 기록한다(위 설정에서 $\varepsilon_r = 4$ 이면 약 0.41 이 나온다).
3. $n$ 을 241 로 키워(시간이 더 걸린다) 차이가 줄어드는지 본다.
4. (선택) `matplotlib` 의 `contour` 로 등전위선을 그리고, 원통 경계에서 등전위선이 꺾이는 모습을 굴절 법칙과 비교한다.

**결과 기록**

| $\varepsilon_r$ | 계산한 $E_\text{안}/E_0$ ($n = 121$) | 이론 $2/(\varepsilon_r+1)$ | 상대 차이 (%) |
|---|---|---|---|
| 2 | | 0.667 | |
| 4 | | 0.400 | |
| 10 | | 0.182 | |
| 80 | | 0.0247 | |

**생각해 보기**
1. 계산값이 이론값보다 조금 큰 까닭을 '가장자리를 균일한 장의 값으로 고정한 것'과 '원을 계단 모양으로 근사한 것'으로 나누어 설명해 보자.
2. 원통의 결과 $2/(\varepsilon_r+1)$ 와 구의 결과 $3/(\varepsilon_r+2)$ 가 다른 까닭을 탈편극장의 크기(원통은 $-\mathbf{P}/2\varepsilon_0$, 구는 $-\mathbf{P}/3\varepsilon_0$)로 설명해 보자.
3. 원통 대신 원통 모양 빈 구멍(바깥이 유전체)을 계산하면 안쪽 장이 커지는지 확인해 보자.

### 활동 B. (실험) 축전기로 플라스틱의 유전 상수 재기

**목표** 평행판 축전기의 전기 용량을 재어 플라스틱 판의 유전 상수를 구하고, 판을 일부만 넣었을 때 용량이 들어간 길이에 비례함을 확인한다.

**준비물** 전기 용량을 잴 수 있는 디지털 멀티미터(LCR 미터), 알루미늄 판 두 장(약 15 cm × 15 cm, 평평한 것), 두께가 같은 아크릴 또는 폴리카보네이트 판 여러 장(두께 1~3 mm), 같은 두께의 작은 절연 받침(간격 유지용), 자, 버니어 캘리퍼스

**과정**
1. 플라스틱 판 한 장의 두께 $t$ 를 캘리퍼스로 여러 곳 재어 평균한다.
2. 알루미늄 판 사이에 플라스틱 판을 끼우고 위에 책을 올려 고르게 누른 뒤 용량 $C$ 를 잰다. 판을 빼고 같은 간격을 받침으로 유지했을 때의 용량 $C_0$ 도 잰다(측정기 선의 용량은 판을 떼어 낸 상태의 값을 빼서 보정한다).
3. 플라스틱 판을 1, 2, 3, 4 장으로 늘려 가며 $C$ 를 잰다.
4. 간격을 판 한 장 두께로 유지한 채 플라스틱 판을 옆에서 0, 1/4, 1/2, 3/4, 전부 밀어 넣으며 $C$ 를 잰다.

**결과 기록**

| 플라스틱 판 수 | 전체 두께 $t$ (mm) | $C$ (pF) | $1/C$ (pF⁻¹) |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

| 들어간 비율 $x/l$ | 0 | 0.25 | 0.50 | 0.75 | 1 |
|---|---|---|---|---|---|
| $C$ (pF) | | | | | |

**생각해 보기**
1. $1/C$ 를 $t$ 에 대해 그리면 직선이 되는가? 기울기로 $\varepsilon_r$ 를 구하고, 절편이 0 이 아니라면 무엇을 뜻하는지(판과 플라스틱 사이의 얇은 공기층) 생각해 보자(문제 16).
2. 일부만 넣었을 때 $C$ 가 $x$ 에 대해 직선인지 확인하고, 그 기울기로 ⑧의 유전체가 받는 힘을 어림해 보자(전압 10 V 를 걸었다고 하자).
3. 판 가장자리의 삐져나온 장은 측정값을 크게 하는가, 작게 하는가?

> [!WARNING]
> **안전 수칙** 이 실험은 측정기가 내는 작은 신호만 쓴다. 정확도를 높이겠다고 고전압 전원을 연결하지 않는다(판 사이의 공기가 절연 파괴되고 감전 위험이 있다). 알루미늄 판의 모서리는 날카로우므로 테이프로 감싼다. 측정 전후에 두 판을 손으로 동시에 짚지 않도록 하고, 판을 이전 실험에서 충전한 적이 있다면 도선으로 두 판을 이어 방전시킨 뒤 다룬다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 제논 원자의 분극률은 $\alpha/4\pi\varepsilon_0 = 4.04\ \text{Å}^3$ 이다. (1) SI 단위의 $\alpha$, (2) $1.0\times10^6\ \mathrm{V/m}$ 의 장에서 유도 쌍극자 모멘트를 구하시오. (3) 전자 54 개 전체가 한 덩어리로 움직인다고 보면 전자구름의 중심은 핵에서 얼마나 어긋나는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $4.5\times10^{-40}\ \mathrm{C\cdot m^2/V}$ (2) $4.5\times10^{-34}\ \mathrm{C\cdot m}$ (3) $5.2\times10^{-17}\ \mathrm{m}$

(1) $\alpha = 1.113\times10^{-10}\times4.04\times10^{-30} = 4.50\times10^{-40}$. (2) $p = \alpha E$. (3) $d = p/(54e) = 4.50\times10^{-34}/(54\times1.602\times10^{-19}) = 5.2\times10^{-17}\ \mathrm{m}$. 실제로는 바깥 전자가 주로 밀리지만, 어떤 경우든 원자 크기보다 수백만 배 작은 치우침이다.

</details>

**2.** 반지름 $R$, 길이 $L$ 인 원기둥(축은 $z$ 축, $0 \le z \le L$)의 편극이 다음과 같을 때 속박 전하($\rho_b$, 윗면·아랫면·옆면의 $\sigma_b$)를 구하고 총합이 0 인지 확인하시오. (1) $\mathbf{P} = P_0\hat{\mathbf{z}}$ (2) $\mathbf{P} = P_0(z/L)\hat{\mathbf{z}}$

<!-- 그림 요청: z 축을 따라 세운 원기둥(반지름 R, 아랫면 z = 0, 윗면 z = L). 위쪽을 향하는 편극 P 화살표만 그리고 윗면·아랫면·옆면에 각각 '윗면', '아랫면', '옆면' 이름표와 바깥 법선 n̂ 화살표를 그린다. 속박 전하는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\rho_b = 0$, 윗면 $+P_0$, 아랫면 $-P_0$, 옆면 0 (2) $\rho_b = -P_0/L$, 윗면 $+P_0$, 아랫면 0, 옆면 0

(1) 균일하므로 발산 0. 윗면 $\hat{\mathbf{n}} = \hat{\mathbf{z}}$, 아랫면 $-\hat{\mathbf{z}}$, 옆면은 $\hat{\mathbf{n}}\perp\hat{\mathbf{z}}$. 총합 $P_0\pi R^2 - P_0\pi R^2 = 0$.
(2) $\rho_b = -\partial P_z/\partial z = -P_0/L$. 아랫면은 $P(0) = 0$. 총합 $-\dfrac{P_0}{L}\pi R^2L + P_0\pi R^2 = 0$.

</details>

**3.** 반지름 $a = 1.0\ \mathrm{cm}$ 인 도체 공에 자유 전하 $Q = 1.0\ \mathrm{nC}$ 이 있고, $a < r < b$ ($b = 2.0\ \mathrm{cm}$)를 $\varepsilon_r = 3.0$ 인 유전체 껍질이 감싼다. (1) 각 영역의 $D$, $E$ 를 구하시오. (2) $r = a$ 와 $r = b$ 의 면 속박 전하 밀도와 $\rho_b$ 를 구하고 총 속박 전하가 0 임을 확인하시오. (3) 도체 공의 전위를 구하고 유전체가 없을 때와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $D = Q/4\pi r^2$ ($r > a$); $E = Q/4\pi\varepsilon_0\varepsilon_rr^2$ (껍질), $Q/4\pi\varepsilon_0r^2$ ($r > b$) (2) $\sigma_b(a) = -5.3\times10^{-7}$, $\sigma_b(b) = +1.3\times10^{-7}\ \mathrm{C/m^2}$, $\rho_b = 0$ (3) 599 V (없으면 899 V)

(1) 구대칭이므로 가우스 법칙으로 $D$. 껍질 안쪽 면 $E = 8.988\times10^9\times10^{-9}/(3.0\times10^{-4}) = 3.0\times10^4\ \mathrm{V/m}$.
(2) $P = \varepsilon_0\chi_eE = \dfrac{\varepsilon_r - 1}{\varepsilon_r}\dfrac{Q}{4\pi r^2}$. $r = a$ 에서 바깥 법선은 $-\hat{\mathbf{r}}$: $\sigma_b = -\dfrac{2}{3}\dfrac{10^{-9}}{4\pi(0.01)^2} = -5.3\times10^{-7}$. $r = b$: $+\dfrac{2}{3}\dfrac{10^{-9}}{4\pi(0.02)^2} = +1.3\times10^{-7}$. $P \propto 1/r^2$ 이므로 $\nabla\cdot\mathbf{P} = 0$. 총합: $-\tfrac{2}{3}Q + \tfrac{2}{3}Q = 0$.
(3) $V = \dfrac{Q}{4\pi\varepsilon_0b} + \dfrac{Q}{4\pi\varepsilon_0\varepsilon_r}\left(\dfrac{1}{a} - \dfrac{1}{b}\right) = 449 + 150 = 599\ \mathrm{V}$. 유전체가 없으면 $Q/4\pi\varepsilon_0a = 899\ \mathrm{V}$. 안쪽 면의 음의 속박 전하가 도체 전하를 일부 가린다.

</details>

**4.** 공기 속에서 크기 $200\ \mathrm{V/m}$ 인 장이 플라스틱 면($\varepsilon_r = 3.0$, 자유 전하 없음)에 법선과 $45^\circ$ 로 들어간다. 플라스틱 속 장의 크기와 법선과 이루는 각을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $149\ \mathrm{V/m}$, $71.6^\circ$

접선 $200\sin45^\circ = 141.4$ (연속). 법선은 $D$ 연속: $141.4/3.0 = 47.1$. 크기 $\sqrt{141.4^2 + 47.1^2} = 149\ \mathrm{V/m}$, 각 $\arctan(141.4/47.1) = 71.6^\circ$. $\tan\theta_2 = 3\tan45^\circ$ 와 맞는다. 유전율이 큰 쪽에서 법선에서 멀어진다.

</details>

**5.** 질소 분자의 분극률 $\alpha/4\pi\varepsilon_0 = 1.74\ \text{Å}^3$ 으로 0 ℃, 1 atm 질소 기체($N = 2.687\times10^{25}\ \mathrm{m^{-3}}$)의 유전 상수를 예측하시오. 이 경우 국소장 보정이 필요한가?

<details>
<summary>정답 및 해설</summary>

**정답** $\varepsilon_r \approx 1.00059$, 보정은 무시할 만하다.

$\chi_e = 4\pi N(\alpha/4\pi\varepsilon_0) = 4\pi\times2.687\times10^{25}\times1.74\times10^{-30} = 5.9\times10^{-4}$. 클라우지우스–모소티의 보정은 $\chi_e$ 를 상대적으로 약 $\chi_e/3 \approx 2\times10^{-4}$ 만큼 바꿀 뿐이라 무시할 수 있다.

</details>

### 응용

**6.** 가로·세로 5.0 cm 인 정사각형 평행판(간격 1.0 mm) 사이로 $\varepsilon_r = 3.0$ 인 판이 길이 $x$ 만큼 들어가 있고 200 V 가 유지된다. (1) $x = 0$, 2.0 cm, 5.0 cm 일 때의 용량, (2) 판을 끌어당기는 힘을 구하시오. (3) 힘은 $x$ 에 따라 달라지는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 22 pF, 40 pF, 66 pF (2) $1.8\times10^{-5}\ \mathrm{N}$ (3) 달라지지 않는다(판이 완전히 들어가기 전까지).

(1) $C = \dfrac{\varepsilon_0w}{d}[l + (\varepsilon_r - 1)x] = 4.427\times10^{-10}\times(0.05 + 2x)$: 22.1, 39.8, 66.4 pF.
(2) $F = \tfrac{1}{2}V^2\,dC/dx = \dfrac{\varepsilon_0\chi_ewV^2}{2d} = \dfrac{8.854\times10^{-12}\times2.0\times0.05\times4.0\times10^4}{2\times10^{-3}} = 1.8\times10^{-5}\ \mathrm{N}$.
(3) $C$ 가 $x$ 에 대해 직선이므로 일정. 힘은 판 끝 근처의 삐져나온 장이 만드는데, 그 모양은 판이 어디 있든 같기 때문이다.

</details>

**7.** 맑은 날 지표 근처의 대기 전기장은 약 $100\ \mathrm{V/m}$ 이지만 뇌운 아래에서는 훨씬 세다. 물방울($\varepsilon_r = 80$)의 극 바로 바깥 장이 공기의 절연 파괴 장($3.0\times10^6\ \mathrm{V/m}$)에 이르려면 바깥 장 $E_0$ 가 얼마여야 하는가? 물방울을 공으로 본다.

<details>
<summary>정답 및 해설</summary>

**정답** 약 $1.0\times10^6\ \mathrm{V/m}$

극 바로 바깥 장은 $\dfrac{3\varepsilon_r}{\varepsilon_r + 2}E_0 = 2.93E_0$ (예제 10). $E_0 = 3.0\times10^6/2.93 = 1.0\times10^6\ \mathrm{V/m}$. 실제로는 물방울이 장 방향으로 길쭉해지면 끝의 장이 더 세져 이보다 약한 장에서도 방전이 시작될 수 있다.

</details>

**8.** 암모니아 기체의 유효 분극률 $\alpha_\text{유효}/4\pi\varepsilon_0$ 을 300 K 와 400 K 에서 재어 각각 19.61 Å³ 와 15.26 Å³ 를 얻었다(**모의 자료**). 전자 분극률과 쌍극자 모멘트(D)를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\alpha/4\pi\varepsilon_0 \approx 2.2\ \text{Å}^3$, $p_0 \approx 1.47\ \mathrm{D}$

기울기 $= \dfrac{19.61 - 15.26}{1/300 - 1/400} = 5.22\times10^3\ \text{Å}^3\cdot\mathrm{K}$. 절편 $= 19.61 - 5220/300 = 2.21\ \text{Å}^3$. $p_0 = \sqrt{3k_\mathrm{B}(4\pi\varepsilon_0)\times5.22\times10^{-27}} = \sqrt{3\times1.381\times10^{-23}\times1.113\times10^{-10}\times5.22\times10^{-27}} = 4.91\times10^{-30}\ \mathrm{C\cdot m} = 1.47\ \mathrm{D}$.

</details>

**9.** 300 K 의 수증기 분자($p_0 = 6.2\times10^{-30}\ \mathrm{C\cdot m}$)가 평균적으로 $\langle\cos\theta\rangle = 0.50$ 만큼 정렬하려면 장이 얼마나 세야 하는가? ($L(x) = 0.50$ 의 해는 $x = 1.80$) 이 결과로 기체 유전체에서 배향 분극의 포화를 보기 어려운 까닭을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 $1.2\times10^9\ \mathrm{V/m}$

$E = xk_\mathrm{B}T/p_0 = 1.80\times4.14\times10^{-21}/6.2\times10^{-30} = 1.2\times10^9\ \mathrm{V/m}$. 공기의 절연 파괴 장보다 400 배, 좋은 고체 절연체의 한계보다도 열 배 넘게 세다. 기체는 그 전에 방전하므로 정적인 장으로 포화에 이르기 어렵다. 포화는 이온 곁처럼 원자 규모의 장에서만 일어난다.

</details>

### 융합·서술형

**10. [화학 연계]** 두 1가 이온의 쿨롱 에너지가 열에너지 $k_\mathrm{B}T$ 와 같아지는 거리 $l_\mathrm{B} = \dfrac{e^2}{4\pi\varepsilon_0\varepsilon_rk_\mathrm{B}T}$ 를 비에룸 길이라 한다. (1) 25 ℃ 의 물($\varepsilon_r = 78.4$)과 헥세인($\varepsilon_r = 1.89$)에서 $l_\mathrm{B}$ 를 구하시오. (2) 이 값으로 염화 나트륨이 물에는 잘 녹아 이온으로 해리되지만 헥세인에는 거의 녹지 않는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 물 0.71 nm, 헥세인 30 nm (2) 서술

(1) $e^2/4\pi\varepsilon_0 = 1.440\ \mathrm{eV\cdot nm}$, $k_\mathrm{B}T = 0.02569\ \mathrm{eV}$: 물 $1.440/(78.4\times0.02569) = 0.71\ \mathrm{nm}$, 헥세인 $1.440/(1.89\times0.02569) = 29.7\ \mathrm{nm}$.
(2) **예시 답안** 물에서는 두 이온이 이온 지름의 두세 배(약 0.7 nm)만 떨어져도 끌림이 열운동보다 약해져, 이온이 흩어진 상태가 엔트로피 면에서 유리하다. 물 분자가 이온 둘레에서 정렬해 전하를 가리기 때문이다. 헥세인은 무극성이라 배향 분극이 없고 $\varepsilon_r$ 이 작아, 30 nm 떨어져도 끌림이 열운동을 이긴다. 이온은 짝을 이루거나 결정으로 남는다.

**채점 포인트** ① 두 용매의 $l_\mathrm{B}$ 계산 ② $l_\mathrm{B}$ 와 이온 크기 비교로 해리 판단 ③ 물의 큰 $\varepsilon_r$ 이 배향 분극(가리기)에서 온다는 설명

</details>

**11. [공학 연계]** 이산화 규소 게이트 절연막($\varepsilon_r = 3.9$)의 두께가 1.2 nm 이다. (1) 단위 넓이당 용량($\mu\mathrm{F/cm^2}$)을 구하시오. (2) 같은 용량을 하프늄 산화물($\varepsilon_r \approx 25$)로 얻으려면 막이 몇 nm 이어야 하는가? (3) 이렇게 바꾸면 무엇이 좋아지는지 터널링과 관련지어 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2.9\ \mu\mathrm{F/cm^2}$ (2) 약 7.7 nm (3) 서술

(1) $C/A = \varepsilon_0\varepsilon_r/t = 8.854\times10^{-12}\times3.9/1.2\times10^{-9} = 2.88\times10^{-2}\ \mathrm{F/m^2} = 2.9\ \mu\mathrm{F/cm^2}$.
(2) $t' = t\times25/3.9 = 7.7\ \mathrm{nm}$.
(3) **예시 답안** 장벽을 지나는 터널링 확률은 장벽 두께에 지수적으로 줄어든다(물리화학 7). 같은 용량을 여섯 배 넘게 두꺼운 막으로 얻으므로 새는 전류가 여러 자릿수 줄어든다. 대신 고유전율 물질은 띠틈이 작은 경향이 있고 실리콘과의 계면 품질이 나빠 별도의 계면층과 공정 개발이 필요하다.

**채점 포인트** ① 용량 계산과 단위 변환 ② 두께가 $\varepsilon_r$ 에 비례함 ③ 터널링의 두께 의존(지수)으로 누설 감소 설명

</details>

### 실력 다지기

**12.** 동축 케이블의 안쪽 도체 반지름 $a = 1.0\ \mathrm{mm}$, 바깥 도체 안쪽 반지름 $b = 4.0\ \mathrm{mm}$ 이다. 사이를 $a < s < c$ ($c = 2.0\ \mathrm{mm}$)는 $\varepsilon_{r1} = 4.0$, $c < s < b$ 는 $\varepsilon_{r2} = 2.0$ 인 절연체로 채우고 10 kV 를 걸었다. (1) 단위 길이당 전하와 용량, (2) 각 층에서 가장 센 장, (3) $s = c$ 경계면의 알짜 속박 전하 밀도를 구하시오. (4) 한 가지 절연체만 쓸 때보다 무엇이 나아졌는가?

<!-- 그림 요청: 동축 케이블 단면. 가운데 안쪽 도체(반지름 a = 1.0 mm), 그 둘레 고리 모양 절연층 1(a~c, c = 2.0 mm, εr = 4.0, 진한 색), 그 바깥 절연층 2(c~b, b = 4.0 mm, εr = 2.0, 옅은 색), 바깥 도체(b). 반지름 a, c, b 를 치수선으로 표시하고 두 도체 사이에 10 kV. 장선이나 전하는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.07\times10^{-6}\ \mathrm{C/m}$, 107 pF/m (2) 두 층 모두 $4.8\ \mathrm{MV/m}$ (3) $+2.1\times10^{-5}\ \mathrm{C/m^2}$ (4) 최대 장이 7.2 MV/m 에서 4.8 MV/m 로 줄었다.

(1) $D = \lambda/2\pi s$, $V = \dfrac{\lambda}{2\pi\varepsilon_0}\left[\dfrac{\ln(c/a)}{\varepsilon_{r1}} + \dfrac{\ln(b/c)}{\varepsilon_{r2}}\right] = \dfrac{\lambda}{2\pi\varepsilon_0}(0.1733 + 0.3466)$. $\lambda = 10^4\times2\pi\varepsilon_0/0.5199 = 1.07\times10^{-6}\ \mathrm{C/m}$, $C/L = \lambda/V = 107\ \mathrm{pF/m}$.
(2) 각 층 안쪽 면: $E_1(a) = \dfrac{\lambda}{2\pi\varepsilon_0\varepsilon_{r1}a} = 4.8\times10^6$, $E_2(c) = \dfrac{\lambda}{2\pi\varepsilon_0\varepsilon_{r2}c} = 4.8\times10^6\ \mathrm{V/m}$. $\varepsilon_{r1}a = \varepsilon_{r2}c$ 이어서 같다.
(3) 층 1 바깥 면 $+P_1$, 층 2 안쪽 면 $-P_2$: $\sigma_b = \dfrac{\lambda}{2\pi c}\left[(1 - \tfrac{1}{4}) - (1 - \tfrac{1}{2})\right] = \dfrac{1.07\times10^{-6}}{2\pi\times0.002}\times0.25 = 2.1\times10^{-5}\ \mathrm{C/m^2}$. 경계를 지나며 $E$ 가 커지는 것($\varepsilon_0\Delta E_\perp = \sigma_b$)과 맞는다.
(4) 한 가지 절연체만 쓰면 $E_{\max} = V/(a\ln(b/a)) = 7.2\ \mathrm{MV/m}$ ($\varepsilon_r$ 과 무관). 장이 센 안쪽에 유전율이 큰 층을 두어 장을 고르게 나누는 '등급 절연'이다.

</details>

**13.** 액체 사염화 탄소(밀도 $1.594\ \mathrm{g/cm^3}$, 몰 질량 153.8 g/mol, $\alpha/4\pi\varepsilon_0 = 11.2\ \text{Å}^3$)의 유전 상수를 (1) 클라우지우스–모소티 관계로, (2) 국소장을 무시하고 예측하시오. 측정값이 약 2.24 일 때 어느 쪽이 맞는가? (3) 이 액체의 유전 상수가 온도에 따라 어떻게 변할지(밀도 변화만 고려) 예측하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 2.24 (2) 1.88 (3) 온도가 오르면 밀도가 줄어 조금 작아진다.

$N = 1594/0.1538\times6.022\times10^{23} = 6.24\times10^{27}\ \mathrm{m^{-3}}$, $y = \tfrac{4\pi}{3}N(\alpha/4\pi\varepsilon_0) = 0.293$.
(1) $\varepsilon_r = (1 + 2y)/(1 - y) = 2.24$ (2) $1 + 3y = 1.88$. 측정값과 맞는 것은 (1)이다. 비극성 액체에서 국소장 보정이 20 % 가까운 차이를 만든다.
(3) $\mathrm{CCl_4}$ 는 정사면체 대칭이라 영구 쌍극자가 없어 배향 분극의 $1/T$ 항이 없다. 남는 온도 의존은 $N$ 을 통한 것뿐이다.

</details>

**14.** 빈 상태의 용량이 20 pF 인 평행판 축전기를 $\varepsilon_r = 4.0$ 인 유전체로 가득 채우고 100 V 로 충전했다. 유전체를 완전히 빼낼 때 (1) 전지를 떼어 놓은 경우와 (2) 전지를 연결한 경우 각각 축전기 에너지의 변화, 전지가 한 일, 내가 한 역학적 일을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $+1.2\ \mu\mathrm{J}$, 0, $+1.2\ \mu\mathrm{J}$ (2) $-0.30\ \mu\mathrm{J}$, $-0.60\ \mu\mathrm{J}$, $+0.30\ \mu\mathrm{J}$

처음 $C_1 = 80\ \mathrm{pF}$, $Q = 8.0\ \mathrm{nC}$, $W_1 = \tfrac{1}{2}C_1V^2 = 0.40\ \mu\mathrm{J}$.
(1) $Q$ 일정: $W_2 = Q^2/2C_0 = 1.6\ \mu\mathrm{J}$ (전압 400 V). 늘어난 $1.2\ \mu\mathrm{J}$ 은 모두 내가 유전체를 끌어당기는 힘을 이기며 한 일이다.
(2) $V$ 일정: $W_2 = \tfrac{1}{2}C_0V^2 = 0.10\ \mu\mathrm{J}$, 변화 $-0.30\ \mu\mathrm{J}$. 전하가 6.0 nC 전지로 되돌아가므로 전지가 한 일 $= \Delta Q\cdot V = -0.60\ \mu\mathrm{J}$ (전지가 충전됨). 에너지 보존 $\Delta W = W_\text{전지} + W_\text{나}$ 에서 $W_\text{나} = -0.30 + 0.60 = +0.30\ \mu\mathrm{J}$. 두 경우 모두 내가 양의 일을 한다. 유전체는 언제나 안쪽으로 끌리기 때문이다.

</details>

### 도전

**15.** 진공 속 점전하 $q$ 가 반무한 선형 유전체($z < 0$, 비유전율 $\varepsilon_r$)의 평평한 표면에서 $d$ 만큼 떨어진 $z = d$ 에 있다. (1) 진공 쪽 전위를 '$q$ + $(0, 0, -d)$ 의 영상 전하 $q'$', 유전체 쪽 전위를 '$(0, 0, d)$ 의 전하 $q''$ 하나'의 전위로 놓고 경계 조건에서 $q' = -\dfrac{\varepsilon_r - 1}{\varepsilon_r + 1}q$, $q'' = \dfrac{2q}{\varepsilon_r + 1}$ 임을 보이시오. (2) 전하가 받는 힘을 구하시오. (3) 액체 헬륨($\varepsilon_r = 1.057$) 표면 위의 전자는 이 영상 힘에 붙잡혀 표면에 수직한 방향으로 수소 원자와 같은 꼴의 준위를 가진다. 퍼텐셜 $-\Lambda e^2/(4\pi\varepsilon_0z)$ 의 $\Lambda$ 를 구하고, 바닥 준위의 결합 에너지를 어림하시오(수소의 $13.61\ \mathrm{eV}$ 에서 $e^2$ 를 $\Lambda e^2$ 로 바꾼다).

<!-- 그림 요청: 아래 절반은 유전체(z < 0, εr, 옅은 파랑), 위 절반은 진공. 위쪽 z = d 에 점전하 q(빨간 점), 표면과의 거리 d 를 치수선으로 표시. z 축과 표면(z = 0) 표시. 영상 전하나 장선은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) $F = \dfrac{\varepsilon_r - 1}{\varepsilon_r + 1}\dfrac{q^2}{4\pi\varepsilon_0(2d)^2}$, 표면 쪽으로 (3) $\Lambda = 6.9\times10^{-3}$, 약 0.65 meV

(1) $z = 0$ 에서 $q$ 와 영상까지의 거리는 같다($R$). 전위 연속: $q + q' = q''$. $D_z$ 연속: $\partial(1/R_1)/\partial z = d/R^3$, $\partial(1/R_2)/\partial z = -d/R^3$ 이므로 $\varepsilon_0(q - q') = \varepsilon_r\varepsilon_0q''$. 두 식을 더하면 $2q = (1 + \varepsilon_r)q''$, 그로부터 $q'$.
(2) 진공 쪽 장은 $q$ 와 $q'$ 의 장이므로 $q$ 가 받는 힘은 $qq'/4\pi\varepsilon_0(2d)^2$. $qq' < 0$ 이므로 전하의 부호와 상관없이 끌린다. $\varepsilon_r \to \infty$ 에서 접지 도체 평면의 결과(전자기학 2)가 된다.
(3) 퍼텐셜 에너지는 힘을 적분해 $U = -\dfrac{\varepsilon_r - 1}{4(\varepsilon_r + 1)}\dfrac{e^2}{4\pi\varepsilon_0z}$ (영상 전하와의 쿨롱 에너지의 절반). $\Lambda = 0.057/(4\times2.057) = 6.93\times10^{-3}$. 결합 에너지 $\approx 13.61\ \mathrm{eV}\times\Lambda^2 = 6.5\times10^{-4}\ \mathrm{eV} = 0.65\ \mathrm{meV}$. 특성 길이는 $a_0/\Lambda \approx 7.6\ \mathrm{nm}$ 로 원자보다 훨씬 크고, 결합 에너지는 약 7.6 K 의 $k_\mathrm{B}T$ 에 해당한다.

**채점 포인트** ① 두 경계 조건을 바르게 세움 ② $q'$, $q''$ 풀이와 $\varepsilon_r \to 1$, $\infty$ 극한 점검 ③ 힘의 방향(언제나 인력) ④ $\Lambda$ 와 결합 에너지의 수치·크기 해석

</details>

**16. [실험 설계·오차 분석]** 활동 B 처럼 두께 $t = 1.00\ \mathrm{mm}$ 인 플라스틱 판($\varepsilon_r = 3.0$)을 금속판 사이에 끼워 유전 상수를 재는데, 판이 완전히 평평하지 않아 평균 $\delta = 0.020\ \mathrm{mm}$ 의 공기층이 남는다. (1) $C = \varepsilon_r\varepsilon_0A/t$ 로 계산한 '겉보기' 유전 상수와 그 오차를 구하시오. (2) 공기층의 영향을 없애는 측정·분석 방법을 제안하시오. (3) 판 가장자리의 삐져나온 장은 겉보기 유전 상수를 어느 쪽으로 치우치게 하는가?

<!-- 그림 요청: 측정 장치 단면. 위아래 금속판(넓이 A), 사이에 두께 t 인 플라스틱 판, 플라스틱 판과 위 금속판 사이에 아주 얇은 공기층 δ 를 과장해서 그린다. 두 금속판에 LCR 미터를 연결. 치수 t, δ 표시. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 2.83, 약 −5.7 % (2) 여러 두께로 $1/C$–$t$ 직선 (3) 대체로 크게(빈 판 보정 방식에 따라 다름)

(1) 직렬 두 층: $C = \dfrac{\varepsilon_0A}{t/\varepsilon_r + \delta}$. 겉보기 값 $\varepsilon_\text{겉} = \dfrac{t}{t/\varepsilon_r + \delta} = \dfrac{1.00}{0.333 + 0.020} = 2.83$. 공기층은 두께의 2 % 인데 오차는 약 6 % 이다. 공기층의 장이 플라스틱 속보다 $\varepsilon_r$ 배 세서 전압을 크게 나눠 갖기 때문이다.
(2) **예시 답안** 판을 1~4 장 겹쳐 $1/C = \dfrac{1}{\varepsilon_0A}\left(\dfrac{t}{\varepsilon_r} + \delta\right)$ 를 $t$ 에 대해 그리면 기울기가 $1/\varepsilon_0A\varepsilon_r$ 로 $\delta$ 와 무관하다(단, 겹친 판 사이마다 공기층이 새로 생기면 그만큼 기울기에 섞이므로 판을 고르게 눌러 겹친다). 또는 금속을 판 표면에 직접 증착하거나 전도성 페이스트로 붙여 공기층을 없앤다. 가장자리 효과는 보호 고리 전극으로 줄인다.
(3) 삐져나온 장은 판 바깥의 공간까지 용량에 보태므로, 이상적인 $\varepsilon_0A/t$ 를 기준으로 쓰면 겉보기 값이 커진다. 같은 간격의 빈 축전기를 실제로 재어 비($C/C_0$)를 쓰면 상당 부분 상쇄된다.

**채점 포인트** ① 직렬 모형으로 겉보기 값 계산 ② 오차가 공기층 비율보다 $\varepsilon_r$ 배 가까이 증폭되는 까닭 ③ $\delta$ 에 무관한 분석(기울기) 또는 공기층 제거 방법 ④ 가장자리 효과의 방향과 보정

</details>

**17.** 물(25 ℃)을 극성 분자의 '묽은 기체'처럼 보고 랑주뱅–디바이 식을 적용해 보자. $N = 3.34\times10^{28}\ \mathrm{m^{-3}}$, $\alpha/4\pi\varepsilon_0 = 1.45\ \text{Å}^3$, $p_0 = 6.2\times10^{-30}\ \mathrm{C\cdot m}$ 이다. (1) 배향 분극률 $p_0^2/(3k_\mathrm{B}T\cdot4\pi\varepsilon_0)$ 를 Å³ 단위로 구하시오. (2) 전자 분극만 고려한 클라우지우스–모소티 예측값을 구하시오. (3) 배향 분극까지 넣으면 어떤 일이 생기는가? 이 결과가 뜻하는 바와, 실제 물의 $\varepsilon_r \approx 78$ 을 설명하려면 무엇을 고쳐야 하는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 28 Å³ (2) 약 1.76 (3) $N\alpha_\text{유효}/3\varepsilon_0 \approx 4.1 > 1$ 이 되어 식이 성립하지 않는다.

(1) $\dfrac{(6.2\times10^{-30})^2}{3\times1.381\times10^{-23}\times298\times1.113\times10^{-10}} = 2.8\times10^{-29}\ \mathrm{m^3} = 28\ \text{Å}^3$. 전자 분극률의 약 20 배이다.
(2) $y = \tfrac{4\pi}{3}\times3.34\times10^{28}\times1.45\times10^{-30} = 0.203$, $\varepsilon_r = (1 + 2y)/(1 - y) = 1.76$. 이것은 물의 굴절률의 제곱($1.33^2 \approx 1.77$)과 비슷하다. 빛의 진동수에서는 배향 분극이 따라가지 못하기 때문이다(전자기학 8).
(3) $y = \tfrac{4\pi}{3}N(1.45 + 28.0)\times10^{-30} = 4.1$. 클라우지우스–모소티 식의 왼쪽 $(\varepsilon_r - 1)/(\varepsilon_r + 2)$ 는 양수 $\varepsilon_r$ 에 대해 1 보다 작아야 하므로 해가 없다(편극 파국). **예시 답안** 로런츠 국소장은 '이웃 분자의 기여가 상쇄된다', '분자는 국소장 속에서 독립적으로 정렬한다'는 가정에 기댄다. 극성 액체에서는 ① 분자의 쌍극자가 주위를 편극시켜 되돌려 받는 반작용장이 정렬에 기여하지 않는데도 국소장에 포함되어 되먹임을 과장하고, ② 수소 결합으로 이웃 분자의 방향이 서로 묶여 있다. 반작용장을 빼는 온사거 이론과 방향 상관을 넣는 커크우드 이론이 이를 고친다(STEP 5).

**채점 포인트** ① 배향 분극률 계산 ② 전자 분극만의 예측과 $n^2$ 비교 ③ $y > 1$ 이면 해가 없음을 지적 ④ 국소장 가정이 극성 액체에서 깨지는 까닭과 고친 이론

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 원자·분자는 장 속에서 **유도 쌍극자** $\mathbf{p} = \alpha\mathbf{E}$ 를 가진다. 균일한 전자구름 모형에서 $\alpha = 4\pi\varepsilon_0a^3$, 즉 분극률은 대략 원자의 부피이다. 외부 장이 원자 안의 장($\sim5\times10^{11}\ \mathrm{V/m}$)보다 훨씬 약해 선형 응답이 잘 맞는다.
- **극성 분자**는 토크 $\mathbf{p}\times\mathbf{E}$, 불균일한 장에서 힘 $(\mathbf{p}\cdot\nabla)\mathbf{E}$ 를 받는다. 열평형 정렬은 랑주뱅 함수 $L(x) = \coth x - 1/x$ 이고, 약한 장에서 배향 분극률은 $p_0^2/3k_\mathrm{B}T$ 이다.
- **편극** $\mathbf{P}$ (단위 부피당 쌍극자)의 장은 **속박 전하** $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$, $\rho_b = -\nabla\cdot\mathbf{P}$ 의 장과 같다. 균일하게 편극된 구 안의 장은 $-\mathbf{P}/3\varepsilon_0$, 바깥은 쌍극자 $\tfrac{4}{3}\pi R^3\mathbf{P}$ 의 장이다.
- **전기 변위** $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$ 는 $\nabla\cdot\mathbf{D} = \rho_f$ 를 만족하지만 $\nabla\times\mathbf{D} = \nabla\times\mathbf{P}$ 라서 자유 전하만으로 정해지지는 않는다. 대칭이 있을 때 가우스 법칙으로 쓴다.
- **경계 조건**($\hat{\mathbf{n}}$: 1 → 2): $D_2^\perp - D_1^\perp = \sigma_f$, $\mathbf{E}^\parallel$ 연속. 장선은 $\tan\theta_1/\tan\theta_2 = \varepsilon_1/\varepsilon_2$ 로 꺾인다.
- **선형 유전체**: $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$, $\mathbf{D} = \varepsilon\mathbf{E}$, $\varepsilon_r = 1 + \chi_e$. 공간 전체를 채울 때만 장이 $1/\varepsilon_r$ 로 줄고, 균일한 유전체 속 $\rho_b = -\chi_e\rho_f/(1+\chi_e)$.
- **유전체 구**: 균일한 장 속에서 안쪽 장 $3\mathbf{E}_0/(\varepsilon_r + 2)$, $\varepsilon_r \to \infty$ 이면 도체 구. 구 모양 빈 구멍 안은 $3\varepsilon_r\mathbf{E}_0/(2\varepsilon_r + 1)$.
- **에너지** $W = \tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$ 는 자유 전하를 모으는 일과 편극의 '용수철' 에너지를 합친 것이다. 유전체는 장이 센 곳으로 끌리고, 힘은 $F = \tfrac{1}{2}V^2\,dC/dx$ (전하·전압 어느 조건에서도 같다).
- **국소장** $\mathbf{E} + \mathbf{P}/3\varepsilon_0$ 에서 **클라우지우스–모소티** $(\varepsilon_r - 1)/(\varepsilon_r + 2) = N\alpha/3\varepsilon_0$, 극성 분자는 **랑주뱅–디바이** $\alpha \to \alpha + p_0^2/3k_\mathrm{B}T$. 디바이 도시의 절편·기울기로 $\alpha$ 와 $p_0$ 를 얻는다. 극성 액체에서는 이 근사가 무너진다.

| 주요 식 | 쓰임 |
|---|---|
| $\mathbf{p} = \alpha\mathbf{E}$, $\alpha = 4\pi\varepsilon_0a^3$ | 유도 쌍극자, 전자구름 모형 |
| $\langle\cos\theta\rangle = L(x) \approx x/3$, $x = p_0E/k_\mathrm{B}T$ | 극성 분자의 정렬 |
| $\sigma_b = \mathbf{P}\cdot\hat{\mathbf{n}}$, $\rho_b = -\nabla\cdot\mathbf{P}$ | 속박 전하 |
| $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$, $\nabla\cdot\mathbf{D} = \rho_f$ | 물질 속의 가우스 법칙 |
| $D_2^\perp - D_1^\perp = \sigma_f$, $\mathbf{E}_1^\parallel = \mathbf{E}_2^\parallel$ | 경계 조건($\hat{\mathbf{n}}$: 1 → 2) |
| $\mathbf{D} = \varepsilon\mathbf{E}$, $\varepsilon_r = 1 + \chi_e$ | 선형 유전체 |
| $\mathbf{E}_\text{안} = 3\mathbf{E}_0/(\varepsilon_r + 2)$ | 균일한 장 속의 유전체 구 |
| $W = \tfrac{1}{2}\int\mathbf{D}\cdot\mathbf{E}\,d\tau$, $F = \tfrac{1}{2}V^2\,dC/dx$ | 에너지와 힘 |
| $\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2} = \dfrac{N}{3\varepsilon_0}\left(\alpha + \dfrac{p_0^2}{3k_\mathrm{B}T}\right)$ | 클라우지우스–모소티, 랑주뱅–디바이 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 분극률(polarizability) | 유도 쌍극자와 장의 비례 상수 $\alpha$. $\alpha/4\pi\varepsilon_0$ 은 부피의 차원 |
| 극성 분자 | 장이 없어도 영구 쌍극자 모멘트를 가진 분자 |
| 랑주뱅 함수 | 열평형에서 쌍극자의 평균 정렬 $\coth x - 1/x$ |
| 편극(polarization) | 단위 부피당 쌍극자 모멘트 $\mathbf{P}$ (빛의 '편광'과 구별) |
| 속박 전하(bound charge) | 편극 때문에 표면($\mathbf{P}\cdot\hat{\mathbf{n}}$)과 내부($-\nabla\cdot\mathbf{P}$)에 남는 실제 전하 |
| 자유 전하(free charge) | 속박 전하가 아닌 모든 전하. 도체 전하, 실어 준 전하 |
| 탈편극장 | 편극이 스스로 만들어 자신을 약하게 하는 장(구는 $-\mathbf{P}/3\varepsilon_0$) |
| 일렉트릿(electret) | 외부 장 없이 편극이 얼어붙은 물질 |
| 전기 변위(electric displacement) | $\mathbf{D} = \varepsilon_0\mathbf{E} + \mathbf{P}$, 발산이 자유 전하 밀도 |
| 전기 감수율 | 선형 유전체에서 $\mathbf{P} = \varepsilon_0\chi_e\mathbf{E}$ 의 $\chi_e$ |
| 유전율·유전 상수 | $\varepsilon = \varepsilon_0(1 + \chi_e)$, $\varepsilon_r = \varepsilon/\varepsilon_0$ (일반물리학의 $\kappa$) |
| 국소장(local field) | 분자 자신을 뺀 나머지 전하가 분자 자리에 만드는 장 |
| 클라우지우스–모소티 관계 | $(\varepsilon_r - 1)/(\varepsilon_r + 2) = N\alpha/3\varepsilon_0$ |
| 랑주뱅–디바이 식 | 클라우지우스–모소티에 배향 분극률 $p_0^2/3k_\mathrm{B}T$ 를 더한 식 |
| 강유전체 | 장이 없어도 자발 편극을 가지고 이력 현상을 보이는 물질 |

### 다음 단원으로

이 단원에서 전하는 모두 정지해 있었다. 전하가 움직이면, 즉 전류가 흐르면 전기장 말고 또 하나의 장, **자기장**이 생긴다. 다음 단원 「정자기학」에서는 로런츠 힘과 비오–사바르 법칙에서 출발해 $\nabla\cdot\mathbf{B} = 0$ 과 앙페르 법칙, 벡터 퍼텐셜, 자기 쌍극자까지를 이 단원과 나란한 구조로 세운다. 그리고 전자기학 5 「물질 속의 자기장」에서 이 단원의 이야기가 거의 그대로 되풀이된다. 편극 $\mathbf{P}$ 와 속박 전하 대신 자기화 $\mathbf{M}$ 과 속박 전류, $\mathbf{D}$ 대신 보조장 $\mathbf{H}$, 랑주뱅 함수는 상자성의 자기화로, 강유전체는 강자성체로 이어진다. 이 단원의 구조를 잘 익혀 두면 자성체는 '이미 본 이야기'로 읽힌다.
