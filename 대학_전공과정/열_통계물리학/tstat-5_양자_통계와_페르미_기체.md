# 열·통계물리학 5. 양자 통계와 페르미 기체 — 한 상태에 하나씩, 금속과 별을 버티는 배타 원리
<!-- prev: tstat-4, qmech-8, pchem-11, tstat-3 -->
<!-- next: tstat-6 -->

> [!NOTE]
> **이 단원의 범위**
> - 구별할 수 없는 입자와 채움수 표현, 큰 바른틀에서 준위마다 깁스 합이 갈라지는 까닭
> - 페르미–디랙 분포와 보스–아인슈타인 분포의 유도, 채움수의 요동, 고전 극한과 양자 농도(첫째 양자 보정)
> - 상태 밀도(1·2·3차원, 상대론적 입자), 비상대론적 이상 기체의 $pV = \tfrac23U$
> - 축퇴 페르미 기체: 페르미 에너지, 바닥 상태 에너지와 축퇴 압력(금속 전자, 액체 헬륨-3 맛보기, 핵물질)
> - 조머펠트 전개, 화학 퍼텐셜의 온도 의존(2차원의 정확한 풀이 포함), 전자 열용량과 조머펠트 계수
> - 응용: 금속 전도 전자의 열용량, 파울리 상자성, 백색 왜성과 찬드라세카르 한계, 중성자별

**학습 목표**

1. 같은 입자 계의 미시 상태를 채움수 $\{n_k\}$로 나타내고, 큰 바른틀 앙상블에서 큰 분배 함수가 준위마다의 깁스 합의 곱으로 갈라지는 까닭을 설명할 수 있다.
2. 한 준위의 깁스 합에서 페르미–디랙 분포와 보스–아인슈타인 분포, 채움수의 요동을 유도하고, $n \ll n_Q$에서 볼츠만 분포로 돌아가는 조건과 첫째 양자 보정의 부호를 계산할 수 있다.
3. $d$차원 상자와 상대론적 입자의 상태 밀도를 유도하고, 상태 밀도의 꼴에서 $pV$와 $U$의 관계를 끌어낼 수 있다.
4. 절대 영도의 페르미 기체에서 $\varepsilon_\mathrm{F}$, 바닥 상태 에너지, 축퇴 압력을 구하고, 금속·액체 헬륨-3·핵물질을 같은 눈금에서 비교할 수 있다.
5. 조머펠트 전개를 유도하고, 이것으로 $\mu(T)$, $U(T)$, 전자 열용량 $C_V = \gamma T$를 구하여 금속의 저온 열용량 자료를 해석할 수 있다.
6. 파울리 상자성의 감수율을 유도하고, 퀴리 법칙과의 차이를 페르미 면 근처 전자만 참여한다는 생각으로 설명할 수 있다.
7. 상대론적 축퇴 압력과 중력의 균형에서 백색 왜성의 질량–반지름 관계와 찬드라세카르 한계를 어림하고, 중성자별의 크기를 어림할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | $n_Q$와 $\mu = k_\mathrm{B}T\ln(n/n_Q)$(열·통계물리학 2·3), 깁스 인자와 $\mathcal{Z}$(열·통계물리학 4), 교환 대칭과 페르미 구(양자역학 8), 물리화학 11의 맛보기 |
| STEP 2. 기초 다지기 | 한 준위의 깁스 합과 로그 미분, 감마 함수와 페르미·보스 적분, 좁은 봉우리 함수 $-\partial\bar n/\partial\varepsilon$의 모멘트 |
| STEP 3. 핵심 개념 | 채움수 표현 → FD·BE 분포 → 고전 극한 → 상태 밀도 → $T = 0$ 페르미 기체 → 조머펠트 전개 → $\mu(T)$와 전자 열용량 → 파울리 상자성 → 백색 왜성 → 중성자별 |
| STEP 4. 오개념 바로잡기 | "페르미 에너지는 화학 퍼텐셜과 언제나 같다", "모든 전도 전자가 열을 받는다", "축퇴 압력은 전자끼리 밀어내는 힘이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 란다우 페르미 액체, 차가운 원자 페르미 기체와 중성자별의 상태 방정식 |
| STEP 6. 생활·산업·진로 | 저온 열용량 측정과 무거운 페르미온, 백색 왜성 우주 연대학, 중성자별 관측, 반도체 2차원 전자 기체 |

---

## 🗺️ 단원 들어가기

상온의 구리 1몰에는 전도 전자가 $6\times10^{23}$개 있다. 이 전자들이 이상 기체처럼 행동한다면 등분배 정리에 따라 열용량에 $\tfrac32R \approx 12.5\ \mathrm{J/(mol\cdot K)}$를 보태야 한다. 그런데 실제로 재 보면 전자의 몫은 그 100분의 1도 되지 않는다. 한편 하늘의 시리우스 옆에는 태양만 한 질량을 지구만 한 공에 눌러 담은 어두운 별, 시리우스 B가 있다. 그 속은 핵융합이 꺼져 열이 식어 가는데도 무너지지 않는다. 금속의 '사라진 열용량'과 '식어도 버티는 별'은 같은 원인에서 나온다. **한 양자 상태에 전자가 둘 이상 들어갈 수 없다**는 파울리 배타 원리이다.

열·통계물리학 3에서는 이상 기체의 분배 함수를 $Z = Z_1^N/N!$로 셌고, 이 셈이 맞으려면 한 입자 상태의 수가 입자 수보다 훨씬 많아야 한다($n \ll n_Q$)고 했다. 금속의 전자는 이 조건을 1000배쯤 어긴다. 이제는 상태를 정직하게 세어야 한다. 그 방법은 의외로 간단하다. 열·통계물리학 4의 끝에서 예고했듯이 **양자 준위 하나를 계로 보고** 깁스 합을 쓰면 된다. 페르미온이면 랭뮤어 자리와 같은 꼴의 페르미–디랙 분포가, 보손이면 등비급수에서 보스–아인슈타인 분포가 나온다.

이 단원은 두 분포를 세운 뒤 페르미 쪽을 끝까지 밀고 간다. 상태 밀도를 세고, 절대 영도의 축퇴 기체를 정리한 다음, **조머펠트 전개**라는 도구 하나로 유한 온도의 화학 퍼텐셜과 열용량을 계산한다. 그 결과로 금속 전자 열용량의 수수께끼를 풀고, 같은 축퇴 압력이 백색 왜성을 떠받치다가 어느 질량에서 무너지는지(찬드라세카르 한계), 그 뒤에 남는 중성자별은 얼마나 작은지를 어림한다. 보손 쪽의 응용(광자, 포논, 응축)은 다음 단원의 몫이다.

```mermaid
flowchart LR
    A["채움수 표현<br/>상태 = {n_k}"] --> B["준위 하나의 깁스 합<br/>𝒵 = Π 𝒵_k"]
    B --> C["페르미–디랙<br/>1/(e^x + 1)"]
    B --> D["보스–아인슈타인<br/>1/(e^x − 1)"]
    C --> E["고전 극한<br/>n ≪ n_Q"]
    D --> E
    C --> F["상태 밀도 g(ε)<br/>1·2·3차원"]
    F --> G["T = 0<br/>ε_F, 축퇴 압력"]
    G --> H["조머펠트 전개<br/>μ(T), C_V = γT"]
    H --> I["금속 전자<br/>파울리 상자성"]
    G --> J["상대론적 축퇴<br/>찬드라세카르 한계"]
    J --> K["중성자별"]
    D --> L["보스 기체와 복사<br/>열·통계물리학 6"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 열·통계물리학 2 「통계역학의 기초: 미시 상태와 엔트로피」 '이상 기체의 겹침수' | 위상 공간 칸 $h^{3N}$, $1/N!$, 자쿠어–테트로데 식, 양자 농도 $n_Q$ | $1/N!$이 근사인 영역($n \gtrsim n_Q$)에서 상태를 채움수로 정확히 센다 |
| 열·통계물리학 3 「바른틀 앙상블과 분배 함수」 '이상 기체의 분배 함수' | $Z = Z_1^N/N!$, $\mu = k_\mathrm{B}T\ln(n/n_Q)$, 이 식은 $n \ll n_Q$에서만 맞는다 | 그 근사가 어떤 셈을 빠뜨렸는지 보이고, 고전 극한의 첫째 보정을 계산한다 |
| 열·통계물리학 4 「큰 바른틀 앙상블과 화학 퍼텐셜」 '깁스 인자와 큰 분배 함수', '양자 통계로 가는 다리' | $e^{-\beta(E - \mu N)}$, $\mathcal{Z}$, $\Phi_G = -k_\mathrm{B}T\ln\mathcal{Z} = -pV$, 랭뮤어 자리 | 한 준위를 계로 보아 FD·BE 분포를 유도하고 $\Phi_G$로 압력을 구한다 |
| 양자역학 8 「동일 입자」 '구별할 수 없는 입자와 교환 연산자', '자유 전자 기체 Ⅰ·Ⅱ' | 보손·페르미온과 스핀–통계 정리, 페르미 구, $E_F$, $\tfrac35NE_F$, 축퇴 압력, 비상대론적 백색 왜성 $R \propto M^{-1/3}$ | $T = 0$ 결과를 큰 바른틀에서 다시 얻고 유한 온도와 상대론으로 넓힌다 |
| 물리화학 11 「통계 열역학」 '병진 분배 함수', 맛보기 '큰 바른틀 앙상블과 양자 통계' | 열적 파장 $\Lambda$, 두 분포의 결과만 소개 | 두 분포를 유도하고 금속·별에 적용한다 |
| 일반물리학 12 「현대 물리」 | 파울리 원리, 고체의 띠(정성적) | 배타 원리가 열용량·자성·별의 구조를 정량적으로 정한다 |
| 수학 도구 2 「적분과 급수」 '적분 기법 요약' | 가우스 적분, 부분 적분, 테일러 급수 | 감마 함수, 페르미·보스 적분, 조머펠트 전개 |

### 준비 운동 (사전 진단)

**Q1.** 300 K, 1 bar의 헬륨 기체에서 $n/n_Q$는 대략 $3\times10^{-6}$이다. 이 값이 작다는 것은 무엇을 뜻하는가? 양자 농도를 열 파장 $\lambda_\mathrm{th}$로 쓰시오.

**Q2.** 열·통계물리학 4에서 내부 상태가 없는 흡착 자리 하나의 깁스 합은 $\mathcal{Z} = 1 + e^{-\beta(\varepsilon - \mu)}$였다. 이 자리가 차 있을 확률 $f$를 쓰고, $\varepsilon = \mu$이면 $f$는 얼마인가?

**Q3.** 전자는 스핀 $\tfrac12$인 페르미온이고 헬륨-4 원자는 보손이다. 헬륨-3 원자는 어느 쪽인가? 근거를 한 줄로 쓰시오.

**Q4.** 양자역학 8에서 자유 전자 기체의 페르미 에너지는 $E_F = \dfrac{\hbar^2}{2m_e}(3\pi^2n)^{2/3}$였다. 전자 수 밀도가 27배가 되면 $E_F$와 축퇴 압력 $\tfrac25nE_F$는 각각 몇 배가 되는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** 원자 하나가 차지하는 부피($1/n$)가 열 파장의 세제곱보다 수십만 배 크다는 뜻이다. 파동 묶음이 겹치지 않으므로 두 원자가 같은 상태에 들어갈 일이 거의 없고, $Z_1^N/N!$ 셈이 맞는다. $n_Q = 1/\lambda_\mathrm{th}^3$, $\lambda_\mathrm{th} = h/\sqrt{2\pi mk_\mathrm{B}T}$.

**Q2.** $f = \dfrac{e^{-\beta(\varepsilon - \mu)}}{1 + e^{-\beta(\varepsilon - \mu)}} = \dfrac{1}{e^{\beta(\varepsilon - \mu)} + 1}$. $\varepsilon = \mu$이면 $1/2$. STEP 3 ②에서 이 식이 그대로 페르미–디랙 분포가 된다.

**Q3.** 페르미온. 양성자 2, 중성자 1, 전자 2로 페르미온이 모두 5개(홀수)이기 때문이다(양자역학 8 '대칭화 가설과 스핀–통계 정리').

**Q4.** $E_F \propto n^{2/3}$이므로 9배, 압력 $\propto n^{5/3}$이므로 243배.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 한 준위의 깁스 합 — 등비급수와 로그 미분

열·통계물리학 4 '로그 미분이 주는 평균과 분산'에서 $Q(\alpha) = \sum_n w_ne^{\alpha n}$이면 $\langle n\rangle = \partial\ln Q/\partial\alpha$, $\langle(\Delta n)^2\rangle = \partial^2\ln Q/\partial\alpha^2$임을 보았다. 한 준위의 깁스 합에서는 $w_n = e^{-n\beta\varepsilon}$, $\alpha = \beta\mu$이고, $x \equiv \beta(\varepsilon - \mu)$로 두면 두 가지 합만 나온다.

$$
\begin{aligned}
n = 0, 1:&\quad \mathcal{Z} = 1 + e^{-x},\\
n = 0, 1, 2, \ldots:&\quad \mathcal{Z} = \sum_{n=0}^\infty e^{-nx} = \frac{1}{1 - e^{-x}}\quad(x > 0).
\end{aligned}
$$

둘째 합은 공비 $e^{-x}$가 1보다 작을 때만 수렴한다. 이 조건이 STEP 3 ②에서 "보손의 화학 퍼텐셜은 가장 낮은 준위보다 낮아야 한다"는 제약이 된다. $\partial/\partial\alpha = -\partial/\partial x$이므로 평균은 $\langle n\rangle = -\partial\ln\mathcal{Z}/\partial x$로 계산한다.

#### 디딤돌 예제 1 — $x = 1$인 준위

$x = \beta(\varepsilon - \mu) = 1$인 준위에 대해 (1) $n = 0, 1$만 허락될 때, (2) $n$에 제한이 없을 때의 평균 채움수를 구하고, (3) 볼츠만 인자 $e^{-x}$와 비교하시오.

**풀이**
(1) $\ln\mathcal{Z} = \ln(1 + e^{-x})$, $\langle n\rangle = \dfrac{e^{-x}}{1 + e^{-x}} = \dfrac{1}{e^x + 1} = \dfrac{1}{e + 1} = 0.269$
(2) $\ln\mathcal{Z} = -\ln(1 - e^{-x})$, $\langle n\rangle = \dfrac{e^{-x}}{1 - e^{-x}} = \dfrac{1}{e^x - 1} = \dfrac{1}{e - 1} = 0.582$
(3) $e^{-1} = 0.368$

**점검** 셋의 순서는 $0.269 < 0.368 < 0.582$이다. 하나만 들어갈 수 있으면 볼츠만 값보다 적게, 여럿이 들어갈 수 있으면 많이 들어간다. 분모의 $+1$, $0$, $-1$ 하나가 이 차이를 만든다.

### 디딤돌 2. 감마 함수와 페르미·보스 적분

상태 밀도가 $\varepsilon$의 거듭제곱이면 입자 수와 에너지는 모두 다음 꼴의 적분이 된다(수학 도구 2 '적분 기법 요약'의 치환과 등비급수 전개).

$$
\int_0^\infty\frac{x^{s-1}}{e^x - 1}\,dx = \Gamma(s)\zeta(s),\qquad
\int_0^\infty\frac{x^{s-1}}{e^x + 1}\,dx = \left(1 - 2^{1-s}\right)\Gamma(s)\zeta(s)
$$

첫 식은 $1/(e^x - 1) = \sum_{l\ge1}e^{-lx}$로 펼쳐 항마다 $\int_0^\infty x^{s-1}e^{-lx}dx = \Gamma(s)/l^s$를 적분하고 $\zeta(s) = \sum_l l^{-s}$로 묶은 것이다. 둘째 식은 $1/(e^x + 1) = \sum_l(-1)^{l+1}e^{-lx}$로 부호가 번갈아 나와 $\zeta(s)$ 대신 $\sum(-1)^{l+1}l^{-s} = (1 - 2^{1-s})\zeta(s)$가 된다. 감마 함수는 $\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}dx$, $\Gamma(s+1) = s\Gamma(s)$, $\Gamma(\tfrac12) = \sqrt\pi$이고, 자주 쓰는 값은 $\zeta(2) = \pi^2/6$, $\zeta(4) = \pi^4/90$이다.

#### 디딤돌 예제 2 — 두 적분 계산

(1) $\displaystyle\int_0^\infty\frac{x\,dx}{e^x + 1}$, (2) $\displaystyle\int_0^\infty x^{1/2}e^{-x}dx$를 구하시오.

**풀이**
(1) $s = 2$: $(1 - 2^{-1})\Gamma(2)\zeta(2) = \tfrac12\cdot1\cdot\dfrac{\pi^2}{6} = \dfrac{\pi^2}{12} = 0.822$
(2) $\Gamma(\tfrac32) = \tfrac12\Gamma(\tfrac12) = \dfrac{\sqrt\pi}{2} = 0.886$

**점검** 수치 적분으로도 0.8225, 0.8862가 나온다. (1)은 STEP 3 ⑥에서 조머펠트 전개의 $\pi^2$이 어디서 오는지 보여 주는 바로 그 적분이다.

### 디딤돌 3. 좁은 봉우리 함수 $-\partial\bar n/\partial\varepsilon$

$f(x) = 1/(e^x + 1)$은 $x = 0$에서 $\tfrac12$을 지나며 1에서 0으로 내려가는 계단을 너비 몇 단위로 무디게 만든 함수이다. 그 도함수에 마이너스를 붙인 것은

$$
-\frac{df}{dx} = \frac{e^x}{(e^x + 1)^2} = f(1 - f) = \frac{1}{4\cosh^2(x/2)}
$$

로, $x = 0$에서 높이 $\tfrac14$인 **짝함수 봉우리**이다. 세 가지 성질이 조머펠트 전개의 전부이다.

$$
\int_{-\infty}^{\infty}\left(-\frac{df}{dx}\right)dx = 1,\qquad
\int_{-\infty}^{\infty}x\left(-\frac{df}{dx}\right)dx = 0,\qquad
\int_{-\infty}^{\infty}x^2\left(-\frac{df}{dx}\right)dx = \frac{\pi^2}{3}
$$

첫째는 $f(-\infty) - f(\infty) = 1$, 둘째는 짝함수이기 때문이다. 셋째는 부분 적분으로 $2\int_{-\infty}^\infty x\,[f(x) - \theta(-x)]\,dx$로 바꾸면 $4\int_0^\infty x/(e^x + 1)\,dx = 4\cdot\pi^2/12$이 되어 디딤돌 예제 2 (1)로 돌아간다. 마찬가지로 넷째 모멘트는 $7\pi^4/15$이다.

#### 디딤돌 예제 3 — 봉우리는 얼마나 좁은가

봉우리 넓이 가운데 $\lvert x\rvert < 2$, $\lvert x\rvert < 4$ 안에 든 비율을 구하시오.

**풀이** $\int_{-a}^{a}(-f')\,dx = f(-a) - f(a) = \tanh(a/2)$이다. $a = 2$: $\tanh1 = 0.762$, $a = 4$: $\tanh2 = 0.964$.

**점검** 넓이의 96 %가 $\pm4k_\mathrm{B}T$ 안에 있다. 금속 전자에서 $k_\mathrm{B}T$(상온 0.026 eV)는 $\varepsilon_\mathrm{F}$(수 eV)의 1 % 정도이므로, 열이 관여하는 곳은 페르미 에너지 근처의 얇은 껍질뿐이다.

<!-- 그림 요청: 두 칸 그래프. 왼쪽: f(x) = 1/(e^x + 1) (가로축 x = −8~8, 세로축 0~1.05), x = 0 에서 0.5 를 지나는 점 표시, 비교용으로 계단 함수 θ(−x) 를 회색 점선. 오른쪽: −df/dx = 1/(4cosh²(x/2)) (같은 가로축, 세로축 0~0.27), 꼭대기 0.25, |x| < 4 구간을 연하게 칠하고 '넓이의 96 %' 이름표, 가로 화살표로 '너비 ~ 몇 k_BT'. -->

---

## STEP 3. 📘 핵심 개념

### ① 구별할 수 없는 입자와 채움수 표현

#### 이름을 붙이지 않고 상태를 적는 법

상호작용하지 않는 같은 입자 $N$개가 상자 속에 있다. 한 입자의 고유 상태(이 단원에서는 **준위** 또는 **한 입자 상태**라 부른다)를 $k = 1, 2, 3, \ldots$로, 그 에너지를 $\varepsilon_k$로 쓰자. 스핀이 있으면 스핀 방향이 다른 것은 다른 준위로 센다. 양자역학 8 '대칭화 가설과 스핀–통계 정리'에 따르면 같은 입자의 상태는 맞바꿈에 대해 대칭(보손)이거나 반대칭(페르미온)이어야 한다. 그러면 "1번 입자는 준위 3에, 2번 입자는 준위 7에"라는 서술은 뜻이 없다. 대칭화된 상태 하나는 **각 준위에 입자가 몇 개 있는가**만으로 완전히 정해진다.

$$
\lvert n_1, n_2, n_3, \ldots\rangle,\qquad
N = \sum_k n_k,\qquad E = \sum_k n_k\varepsilon_k
$$

$n_k$를 준위 $k$의 **채움수(occupation number)** 라 하고, 이렇게 상태를 적는 법을 **채움수 표현**이라 한다. 허락되는 값은 통계가 정한다.

| 입자 | 채움수 $n_k$ | 근거 |
|---|---|---|
| 페르미온(전자, 양성자, 중성자, 헬륨-3) | 0 또는 1 | 반대칭 상태는 같은 준위에 둘이 들어가면 0이 된다(파울리 배타 원리) |
| 보손(광자, 헬륨-4, 포논) | 0, 1, 2, … | 대칭 상태는 몇 개든 허락된다 |
| (가상의) 구별되는 입자 | 0, 1, 2, … 이고, 같은 $\{n_k\}$에 미시 상태가 $N!/\prod_kn_k!$개 | 입자마다 이름이 있으므로 누가 어디 있는지가 다른 상태이다 |

#### $Z_1^N/N!$이 빠뜨린 것

열·통계물리학 3에서 고전 이상 기체를 $Z = Z_1^N/N!$로 셌다. $Z_1^N$을 펼치면 채움수 배치 $\{n_k\}$ 하나가 $N!/\prod_kn_k!$번 나오므로, $N!$로 나눈 셈은 배치마다 무게 $1/\prod_kn_k!$를 준다.

- 모든 $n_k$가 0 또는 1이면 무게가 1로, 보손·페르미온 어느 쪽의 정확한 셈과도 같다.
- 두 입자 이상이 한 준위를 나누는 배치($n_k \ge 2$)에서 무게가 $1/2!$, $1/3!$, …로 줄어든다. 보손은 이 배치에 1을, 페르미온은 0을 주어야 한다.

그래서 $Z_1^N/N!$은 "입자가 준위를 나눠 쓰는 일이 드물 때"만 맞는다. 준위의 수(대략 $Vn_Q$)가 입자 수 $N$보다 훨씬 많아야 한다는 조건, 곧 $n \ll n_Q$이다.

#### 바른틀에서는 어렵고 큰 바른틀에서는 쉽다

채움수로 바른틀 분배 함수를 쓰면 $Z = \sum_{\{n_k\}}e^{-\beta\sum_kn_k\varepsilon_k}$인데, 합에 $\sum_kn_k = N$이라는 **제약**이 걸린다. 이 제약 때문에 준위끼리 서로 얽혀 합이 쉽게 풀리지 않는다. 열·통계물리학 4의 큰 바른틀 앙상블로 가면 제약이 사라진다. 깁스 인자의 지수가 $-\beta\sum_k n_k(\varepsilon_k - \mu)$로 준위마다의 합이 되므로

$$
\begin{aligned}
\mathcal{Z} &= \sum_{n_1}\sum_{n_2}\cdots\,
\prod_k e^{-\beta n_k(\varepsilon_k - \mu)}\\
&= \prod_k\mathcal{Z}_k,\qquad
\mathcal{Z}_k = \sum_{n_k}e^{-\beta n_k(\varepsilon_k - \mu)}
\end{aligned}
$$

로 갈라진다. **준위 하나하나가 같은 저장고(나머지 모든 입자)와 입자를 주고받는 독립된 작은 계**가 된 것이다. 열·통계물리학 4 '앙상블의 같음'에 따라 거시계에서 이렇게 얻은 결과는 $N$을 고정한 바른틀의 결과와 같다. 이것이 양자 이상 기체를 언제나 큰 바른틀에서 다루는 까닭이다.

#### 예제 1 — 두 입자, 세 준위

에너지 $0$, $\varepsilon$, $2\varepsilon$인 준위 세 개(스핀은 생각하지 않는다)에 입자 두 개를 넣는다. 구별되는 입자, 보손, 페르미온 각각에 대해 (1) 미시 상태의 수, (2) 아주 높은 온도에서 두 입자가 같은 준위에 있을 확률, (3) $k_\mathrm{B}T = \varepsilon$에서 그 확률을 구하시오.

**풀이** 두 입자의 준위를 $(a, b)$로 쓰고 에너지 $E = (a + b)\varepsilon$ ($a, b = 0, 1, 2$).
(1) 구별: 순서쌍 $3\times3 = 9$개. 보손: $a \le b$인 쌍 6개. 페르미온: $a < b$인 쌍 3개.
(2) 높은 온도에서는 모든 상태가 같은 확률이다. 같은 준위 상태는 $(0,0)$, $(1,1)$, $(2,2)$의 3개이므로 구별 $3/9 = 1/3$, 보손 $3/6 = 1/2$, 페르미온 0.
(3) 볼츠만 인자 $e^{-(a+b)}$로 무게를 준다.
구별: $Z = (1 + e^{-1} + e^{-2})^2 = 2.260$, 같은 준위 $1 + e^{-2} + e^{-4} = 1.154$ → 0.510
보손: $Z = 1 + e^{-1} + 2e^{-2} + e^{-3} + e^{-4} = 1.707$ → $1.154/1.707 = 0.676$
페르미온: 0

**점검** 보손은 구별되는 입자보다 같은 준위에 더 자주 모이고, 페르미온은 결코 모이지 않는다. 양자역학 8 '교환 힘'에서 본 "보손은 모이고 페르미온은 떨어진다"가 통계에서는 이렇게 나타난다. 평균 에너지도 페르미온($1.42\varepsilon$)이 보손($0.66\varepsilon$)보다 크다. 같은 준위를 쓸 수 없어 위로 밀려 올라가기 때문이다. 이 '밀려 올라간 에너지'가 ⑤의 축퇴 압력이다.

<!-- 그림 요청: 예제 1 의 상태 나열 도식. 세 열(구별되는 입자 / 보손 / 페르미온), 각 열에 준위 세 개(0, ε, 2ε 의 가로선)를 작게 그린 상자들을 늘어놓는다. 구별되는 입자는 빨간 공과 파란 공으로 9칸, 보손은 같은 색 공 두 개로 6칸, 페르미온은 3칸. 두 공이 같은 준위에 있는 칸은 노란 테두리로 강조. 각 열 아래에 '상태 수 9 / 6 / 3'. -->

#### ✔ 바로 확인

1. (O/X) 채움수 표현에서는 어느 입자가 어느 준위에 있는지를 적지 않는다.
2. 빈칸: $Z_1^N/N!$은 두 입자가 한 준위에 있는 배치에 무게 (    )를 준다.
3. 에너지가 같은 준위 4개에 페르미온 2개를 넣는 방법은 몇 가지인가? 보손이면?

<details>
<summary>정답</summary>

1. O — 같은 입자는 이름이 없으므로 준위마다의 개수가 상태의 전부이다.
2. $1/2! = 1/2$ — 보손의 정확한 값은 1, 페르미온은 0이다.
3. 페르미온 $\binom42 = 6$가지, 보손 $\binom{4+2-1}{2} = 10$가지

</details>

### ② 페르미–디랙 분포와 보스–아인슈타인 분포의 유도

#### 한 준위의 깁스 합에서

준위 $k$ 하나를 계로 본 깁스 합은 디딤돌 1의 두 합이다. $x_k = \beta(\varepsilon_k - \mu)$로 두면

$$
\mathcal{Z}_k^\mathrm{FD} = 1 + e^{-x_k},\qquad
\mathcal{Z}_k^\mathrm{BE} = \frac{1}{1 - e^{-x_k}}
$$

이고, 평균 채움수 $\bar n_k = k_\mathrm{B}T\,\partial\ln\mathcal{Z}_k/\partial\mu$는

$$
\boxed{\;\bar n_\mathrm{FD}(\varepsilon) = \frac{1}{e^{\beta(\varepsilon - \mu)} + 1},\qquad
\bar n_\mathrm{BE}(\varepsilon) = \frac{1}{e^{\beta(\varepsilon - \mu)} - 1}\;}
$$

이다. 앞의 것을 **페르미–디랙 분포(Fermi–Dirac distribution)**, 뒤의 것을 **보스–아인슈타인 분포(Bose–Einstein distribution)** 라 한다. 페르미(Fermi)와 디랙(Dirac), 보스(Bose)와 아인슈타인(Einstein)의 이름이 붙었다. 이 식은 '어떤 준위에 입자가 있을 확률'이 아니라 **에너지 $\varepsilon$인 준위 하나에 들어 있는 입자 수의 평균**이다. 페르미온은 $\bar n \le 1$이므로 확률로 읽어도 되지만, 보손의 $\bar n$은 1보다 클 수 있다.

전체 입자 수와 에너지는 준위마다의 평균을 더한다. 큰 퍼텐셜은 $\Phi_G = -k_\mathrm{B}T\sum_k\ln\mathcal{Z}_k$이다.

$$
\begin{aligned}
\langle N\rangle &= \sum_k\bar n(\varepsilon_k),\qquad U = \sum_k\varepsilon_k\,\bar n(\varepsilon_k),\\
\Phi_G &= \mp k_\mathrm{B}T\sum_k\ln\!\left(1 \pm e^{-\beta(\varepsilon_k - \mu)}\right)
\quad(\text{위: FD, 아래: BE})
\end{aligned}
$$

#### 두 분포의 성질

- **페르미–디랙**: $\varepsilon = \mu$에서 정확히 $\tfrac12$이고, $\mu$를 중심으로 $\bar n(\mu + \delta) = 1 - \bar n(\mu - \delta)$의 대칭이 있다. $\mu$보다 $\delta$ 위의 준위가 차 있을 확률은 $\delta$ 아래의 준위가 **비어 있을** 확률과 같다(반도체의 전자와 양공이 같은 꼴로 다뤄지는 까닭). $T \to 0$이면 $\varepsilon < \mu$에서 1, $\varepsilon > \mu$에서 0인 계단이 된다. $\mu$는 어떤 값이든 될 수 있다.
- **보스–아인슈타인**: 모든 준위에서 $\bar n \ge 0$이려면 $\varepsilon_k - \mu > 0$, 곧 **$\mu$는 가장 낮은 준위 $\varepsilon_0$보다 낮아야 한다**. $\mu$가 $\varepsilon_0$에 다가가면 바닥 준위의 채움수가 끝없이 커진다. 이것이 열·통계물리학 6의 보스–아인슈타인 응축이다.
- **볼츠만 극한**: $\beta(\varepsilon - \mu) \gg 1$이면 두 분포 모두 $e^{-\beta(\varepsilon - \mu)}$가 된다(③).

#### 채움수의 요동

디딤돌 1의 둘째 미분 $\langle(\Delta n)^2\rangle = k_\mathrm{B}T\,\partial\bar n/\partial\mu$를 계산하면

$$
\langle(\Delta n)^2\rangle_\mathrm{FD} = \bar n(1 - \bar n),\qquad
\langle(\Delta n)^2\rangle_\mathrm{BE} = \bar n(1 + \bar n)
$$

이다. 페르미온 준위는 동전 던지기(0 아니면 1)이므로 분산이 $\bar n(1 - \bar n)$로, 꽉 찬 준위나 빈 준위는 요동이 없다. 보손 준위는 $\bar n$이 클 때 분산이 $\bar n^2$이 되어 상대 요동이 1이다. 고전적인 푸아송 요동 $\bar n$에 견주어 보손은 '뭉쳐서 오고'(광자 다발 짓기), 페르미온은 '한 줄로 선다'. 열·통계물리학 6의 열복사 요동이 이 $\bar n(1 + \bar n)$에서 나온다.

<!-- 그림 요청: 세 분포를 한 축에 비교하는 그래프. 가로축 x = β(ε − μ), −3~5. 세로축 n̄, 0~2.5. 곡선 셋: 1/(e^x + 1) (실선, 'FD'), e^(−x) (점선, '볼츠만'), 1/(e^x − 1) (파선, 'BE', x > 0 에서만, x → 0 에서 위로 발산). x = 0 에 세로 점선 'ε = μ', FD 곡선 위 (0, 0.5) 점 표시. x = 3 근처에 '세 곡선이 겹침 — 고전 극한' 이름표. -->

#### 예제 2 — 금속 전자와 보손 준위의 채움수

(1) 금속에서 $\mu$보다 $0.10\ \mathrm{eV}$ 위의 준위와 아래의 준위가 300 K에서 전자로 차 있을 확률을 각각 구하시오. (2) 1000 K에서 위쪽 준위의 값은? (3) $\varepsilon - \mu = 0.050\ \mathrm{eV}$인 준위의 300 K 채움수를 FD, BE, 볼츠만으로 비교하시오.

**풀이** $k_\mathrm{B}T = 0.02586\ \mathrm{eV}$ (300 K), $0.08620\ \mathrm{eV}$ (1000 K)
(1) $x = 0.10/0.02586 = 3.867$: $\bar n = 1/(e^{3.867} + 1) = 0.0205$. 아래 준위는 대칭으로 $1 - 0.0205 = 0.9795$
(2) $x = 1.160$: $\bar n = 0.239$
(3) $x = 1.933$: FD $0.126$, 볼츠만 $e^{-1.933} = 0.145$, BE $0.169$

**점검** (1)에서 위 준위의 '찬 확률'과 아래 준위의 '빈 확률'이 같다. (3)의 세 값은 디딤돌 예제 1과 같은 순서이다. $x \approx 2$에서도 세 통계가 15 % 넘게 다르므로, 고전 극한은 $x$가 수 단위보다 클 때에야 좋은 근사이다.

#### ✔ 바로 확인

1. (O/X) 보손 기체의 화학 퍼텐셜은 가장 낮은 한 입자 준위의 에너지보다 클 수 있다.
2. 페르미–디랙 분포에서 $\varepsilon = \mu$인 준위의 평균 채움수와 그 분산은?
3. $\bar n_\mathrm{BE} = 4$인 준위의 채움수 표준 편차는?

<details>
<summary>정답</summary>

1. X — 그러면 그보다 위 일부 준위의 $\bar n$이 음수가 되고 깁스 합이 발산한다. $\mu < \varepsilon_0$.
2. $\tfrac12$, $\tfrac14$ (최대 요동)
3. $\sqrt{4\times5} = 4.47$

</details>

### ③ 고전 극한 — 양자 농도와 첫째 양자 보정

#### 언제 볼츠만 분포로 돌아가는가

$e^{\beta\mu} \ll 1$, 곧 $\mu$가 바닥 준위보다 $k_\mathrm{B}T$의 여러 배 아래에 있으면 모든 준위에서 $\beta(\varepsilon - \mu) \gg 1$이고 두 분포는 $\bar n \approx e^{-\beta(\varepsilon - \mu)}$로 같아진다. 이때 입자 수를 세 보자. 상자 속 자유 입자의 병진 상태에 대해 $\sum_ke^{-\beta\varepsilon_k} = g_sVn_Q$ (스핀 겹침 $g_s = 2s + 1$, 열·통계물리학 3 '이상 기체의 분배 함수')이므로

$$
\langle N\rangle = e^{\beta\mu}\,g_sVn_Q
\quad\Longrightarrow\quad
e^{\beta\mu} = \frac{n}{g_sn_Q},\qquad
\mu = k_\mathrm{B}T\ln\frac{n}{g_sn_Q}
$$

이다. 열·통계물리학 3의 $\mu = k_\mathrm{B}T\ln(n/n_QZ_\text{내부})$와 같은 식이다(스핀 겹침이 $Z_\text{내부}$ 몫이다). 그러므로 고전 극한의 조건 $e^{\beta\mu} \ll 1$은

$$
\boxed{\;\frac{n}{g_sn_Q} = \frac{n\lambda_\mathrm{th}^3}{g_s} \ll 1\;}
$$

이다. 입자 사이 평균 거리 $n^{-1/3}$이 열 파장 $\lambda_\mathrm{th}$보다 훨씬 커서 파동 묶음이 겹치지 않는다는 뜻이다. 이 값이 1에 가까워지거나 넘으면 기체를 **축퇴(degenerate)** 되었다고 한다. 양자역학의 '축퇴(같은 에너지의 여러 상태)'와 낱말이 같지만 뜻이 다르다. 여기서는 '양자 통계가 중요해진 상태'라는 뜻이다.

#### 첫째 양자 보정 — 페르미온은 밀고 보손은 끈다

$e^{\beta\mu}$가 작지만 0은 아닐 때 한 단계 더 나아가 보자. 퓨가시티 $z = e^{\beta\mu}$로 쓰고 $\ln(1 \pm ze^{-\beta\varepsilon})$를 $z$에 대해 둘째 항까지 펼친 뒤 준위 합을 적분으로 바꾸면($\sum_ke^{-l\beta\varepsilon_k} = g_sVn_Q/l^{3/2}$)

$$
\begin{aligned}
\frac{n}{g_sn_Q} &= z \mp \frac{z^2}{2^{3/2}} + \cdots,\\
\frac{p}{g_sn_Qk_\mathrm{B}T} &= z \mp \frac{z^2}{2^{5/2}} + \cdots
\end{aligned}
$$

을 얻는다(위: FD, 아래: BE. 둘째 줄은 $pV = -\Phi_G$에서). 첫 줄을 거꾸로 풀어 $z = y \pm y^2/2^{3/2}$ ($y \equiv n/g_sn_Q$)를 둘째 줄에 넣으면

$$
\boxed{\;\frac{p}{nk_\mathrm{B}T} = 1 \pm \frac{1}{2^{5/2}}\frac{n}{g_sn_Q} + \cdots\;}
$$

이다. 같은 밀도와 온도에서 **페르미 기체의 압력은 고전값보다 크고, 보스 기체는 작다.** 서로 힘이 없는데도 페르미온은 서로 밀어내는 듯이, 보손은 끌어당기는 듯이 행동한다. 열·통계물리학 7의 비리얼 전개 말로 하면 양자 통계가 둘째 비리얼 계수에 $\pm\lambda_\mathrm{th}^3/2^{5/2}g_s$를 보탠 것이다.

#### 예제 3 — 네 계의 축퇴 정도

다음 계의 $n/g_sn_Q$와 압력 보정 $\pm(n/g_sn_Q)/2^{5/2}$를 구하고 고전 기체로 다룰 수 있는지 판정하시오.
(가) 4.2 K, 1 atm의 헬륨-4 기체(이상 기체로 본다, $g_s = 1$) (나) 300 K 나트륨의 전도 전자($n = 2.65\times10^{28}\ \mathrm{m^{-3}}$) (다) 300 K 규소의 전도 전자($n = 1.0\times10^{22}\ \mathrm{m^{-3}}$, 질량은 $m_e$로 어림) (라) 태양 중심의 전자($T \approx 1.6\times10^7\ \mathrm{K}$, $n \approx 6\times10^{31}\ \mathrm{m^{-3}}$)

**풀이** $n_Q = (mk_\mathrm{B}T/2\pi\hbar^2)^{3/2}$
(가) $m = 4.0026\ \mathrm{u}$: $n_Q = 1.30\times10^{28}\ \mathrm{m^{-3}}$, $n = p/k_\mathrm{B}T = 1.75\times10^{27}$ → $0.135$, 보정 $-2.4\,\%$
(나) $n_Q(m_e, 300\ \mathrm K) = 1.25\times10^{25}$ → $n/2n_Q = 1.06\times10^3$, 강하게 축퇴(보정 전개가 무의미하다)
(다) $3.99\times10^{-4}$ → 보정 $+0.007\,\%$, 고전적
(라) $n_Q = 1.54\times10^{32}$ → 약 $0.19$, 보정 약 $+3.4\,\%$

**점검** 같은 전자라도 금속 속에서는 극도로 축퇴되고, 도핑한 반도체에서는 고전적이다. 그래서 반도체의 운반자는 볼츠만 통계로(열·통계물리학 4 '주개 준위의 이온화'), 금속 전자는 페르미 통계로 다룬다. 태양 중심은 뜨겁지만 밀도도 높아서 몇 % 수준의 양자 보정이 별 모형에 들어간다. 극저온 헬륨-4 기체의 $-2.4\,\%$는 보손의 '끌림'이 쌓여 마침내 응축으로 가는 첫 신호이다.

> [!TIP]
> 💡 **어림 요령** — $n/g_sn_Q$는 '열 파장 크기의 상자 하나에 입자가 몇 개 들어 있는가'이다. 1보다 훨씬 작으면 볼츠만, 1 근처면 첫째 보정, 훨씬 크면 완전한 양자 통계를 쓴다. 전자는 가벼워서 $n_Q$가 작으므로 금속 밀도에서는 수천 도에서도 축퇴되어 있다.

#### ✔ 바로 확인

1. (O/X) 고전 극한에서 화학 퍼텐셜은 크게 음수이다.
2. 빈칸: 같은 $n$, $T$에서 이상 페르미 기체의 압력은 고전 이상 기체보다 (크다 / 작다).
3. 온도를 반으로 낮추면 $n/n_Q$는 몇 배가 되는가?

<details>
<summary>정답</summary>

1. O — $e^{\beta\mu} = n/g_sn_Q \ll 1$이므로 $\mu \ll 0$ (에너지 기준은 바닥 준위)
2. 크다 — 보정이 $+\frac{1}{2^{5/2}}\frac{n}{g_sn_Q}$
3. $2^{3/2} = 2.83$배 — $n_Q \propto T^{3/2}$

</details>

### ④ 상태 밀도 — 1·2·3차원과 상대론적 입자

#### 합을 적분으로

거시적인 상자에서는 준위가 아주 촘촘하므로 준위 합을 에너지 적분으로 바꾼다.

$$
\sum_kF(\varepsilon_k) \;\longrightarrow\; \int_0^\infty F(\varepsilon)\,g(\varepsilon)\,d\varepsilon
$$

여기서 **상태 밀도(density of states)** $g(\varepsilon)$는 **계 전체에서 에너지 $\varepsilon$와 $\varepsilon + d\varepsilon$ 사이에 있는 한 입자 상태의 수를 $d\varepsilon$으로 나눈 것이고, 이 단원에서는 스핀 겹침 $g_s$를 포함한다.** (양자역학 8 '자유 전자 기체 Ⅰ'의 $g(E)$는 단위 부피당 값이었다. 이 단원의 $g(\varepsilon)/V$가 그것이다.)

#### $d$차원 상자

한 변 $L$인 $d$차원 상자에 주기 경계 조건을 쓰면 허락된 파수는 $\mathbf{k} = (2\pi/L)(n_1, \ldots, n_d)$로, 파수 공간에서 점 하나가 부피 $(2\pi/L)^d$를 차지한다(양자역학 8 '파수 공간에서 상태 세기'). 크기가 $k$보다 작은 상태의 수는 반지름 $k$인 $d$차원 공의 부피를 칸 부피로 나누고 스핀을 곱한 것이다.

$$
\mathcal{N}(k) = g_s\frac{L^d\,c_dk^d}{(2\pi)^d},\qquad c_1 = 2,\ \ c_2 = \pi,\ \ c_3 = \tfrac43\pi
$$

$c_d$는 단위 공의 부피(1차원은 길이 2인 선분)이다. 비상대론적 입자 $\varepsilon = \hbar^2k^2/2m$이면 $k \propto \varepsilon^{1/2}$이므로 $\mathcal{N} \propto \varepsilon^{d/2}$, 미분하면 $g(\varepsilon) = d\mathcal{N}/d\varepsilon \propto \varepsilon^{d/2 - 1}$이다. 계산하면

$$
\begin{aligned}
g_{1\mathrm{D}}(\varepsilon) &= \frac{g_sL}{2\pi\hbar}\sqrt{\frac{2m}{\varepsilon}},\qquad
g_{2\mathrm{D}}(\varepsilon) = \frac{g_sAm}{2\pi\hbar^2},\\
g_{3\mathrm{D}}(\varepsilon) &= \frac{g_sV}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon
\end{aligned}
$$

이다($A = L^2$, $V = L^3$). 1차원은 바닥에서 $\varepsilon^{-1/2}$로 뾰족하고(반 호브 특이점), 2차원은 **에너지와 무관한 상수**, 3차원은 $\sqrt\varepsilon$로 늘어난다. 이 차이가 ⑦에서 화학 퍼텐셜의 온도 의존을 차원마다 다르게 만든다.

<!-- 그림 요청: 1·2·3차원 상태 밀도를 나란히 그린 세 칸 그래프. 가로축 ε/ε₀ (0~3), 세로축 g(ε) (임의 단위). (가) 1D: g ∝ ε^(−1/2), ε → 0 에서 위로 발산. (나) 2D: 가로 직선(상수). (다) 3D: g ∝ √ε. 각 칸에 ε ≤ 1 부분(채워진 상태, T = 0 에서 ε_F = 1 로 둔 경우)을 칠하고, 위쪽에 해당 차원의 파수 공간 그림(1D: 선 위 두 점 ±k_F, 2D: 반지름 k_F 원, 3D: 구)을 작게 넣는다. -->

#### 상대론적 입자

광자나 아주 빠른 전자처럼 $\varepsilon = \hbar ck$ (정지 에너지를 무시할 수 있는 극상대론적 입자)이면 3차원에서 $\mathcal{N} = g_sVk^3/6\pi^2$에 $k = \varepsilon/\hbar c$를 넣어

$$
g_\text{극상대론}(\varepsilon) = \frac{g_sV}{2\pi^2(\hbar c)^3}\,\varepsilon^2
$$

이다. 일반적인 $\varepsilon = \sqrt{(pc)^2 + (mc^2)^2} - mc^2$에서는 두 극한 사이를 잇는다. 상태 수는 운동량 공간의 부피로 정해지고, 에너지와 운동량의 관계만 달라진다는 점을 기억하자. ⑨에서 이것이 찬드라세카르 한계를 만든다.

#### 상태 밀도의 꼴이 정하는 압력과 에너지의 관계

$g(\varepsilon) = C\varepsilon^{a}$이고 $C \propto V$이면, 큰 퍼텐셜을 부분 적분하여 압력을 에너지로 쓸 수 있다. FD(위 부호)와 BE(아래 부호)를 함께 쓰면

$$
\begin{aligned}
\Phi_G &= \mp k_\mathrm{B}T\int_0^\infty g(\varepsilon)\ln\!\left(1 \pm e^{-\beta(\varepsilon - \mu)}\right)d\varepsilon\\
&= -\frac{1}{a+1}\int_0^\infty\varepsilon\,g(\varepsilon)\,\bar n(\varepsilon)\,d\varepsilon
= -\frac{U}{a+1}
\end{aligned}
$$

이다(경계 항은 0이고, $\ln$의 미분에서 $\bar n$이 나온다). $\Phi_G = -pV$이므로

$$
pV = \frac{U}{a+1}:\qquad
\text{비상대론 3차원 }(a = \tfrac12)\ \ pV = \tfrac23U,\qquad
\text{극상대론 }(a = 2)\ \ pV = \tfrac13U
$$

이다. 이 관계는 온도, 통계(FD·BE·볼츠만)와 무관하고 오직 에너지–운동량 관계와 차원에서 나온다. 고전 기체에서는 $U = \tfrac32Nk_\mathrm{B}T$이므로 $pV = Nk_\mathrm{B}T$가 되고, 광자 기체에서는 열·통계물리학 1의 복사압 $p = u/3$이 된다.

#### 예제 4 — 반도체 이종 접합의 2차원 전자 기체

GaAs/AlGaAs 이종 접합 경계면에 갇힌 전자는 면 안에서만 자유롭게 움직이는 2차원 전자 기체를 이룬다. 유효 질량 $m^* = 0.067m_e$, 면 밀도 $n_{2\mathrm{D}} = 3.0\times10^{15}\ \mathrm{m^{-2}}$일 때 (1) 단위 넓이당 상태 밀도(스핀 포함)를 $\mathrm{eV^{-1}cm^{-2}}$로, (2) $T = 0$의 페르미 에너지와 페르미 온도를, (3) 페르미 파장 $2\pi/k_\mathrm{F}$를 구하시오.

**풀이**
(1) $g/A = m^*/\pi\hbar^2 = \dfrac{0.067\times9.109\times10^{-31}}{\pi(1.055\times10^{-34})^2} = 1.75\times10^{36}\ \mathrm{J^{-1}m^{-2}} = 2.80\times10^{13}\ \mathrm{eV^{-1}cm^{-2}}$
(2) 상태 밀도가 상수이므로 $n_{2\mathrm{D}} = (g/A)\,\varepsilon_\mathrm{F}$: $\varepsilon_\mathrm{F} = 3.0\times10^{15}/1.75\times10^{36} = 1.72\times10^{-21}\ \mathrm{J} = 10.7\ \mathrm{meV}$, $T_\mathrm{F} = \varepsilon_\mathrm{F}/k_\mathrm{B} = 125\ \mathrm{K}$
(3) $n_{2\mathrm{D}} = 2\cdot\pi k_\mathrm{F}^2/(2\pi)^2$에서 $k_\mathrm{F} = \sqrt{2\pi n_{2\mathrm{D}}} = 1.37\times10^8\ \mathrm{m^{-1}}$, $2\pi/k_\mathrm{F} = 46\ \mathrm{nm}$

**점검** 페르미 에너지가 금속보다 수백 배 작아 액체 헬륨 온도(4.2 K)에서는 강하게 축퇴되어 있지만 상온에서는 그렇지 않다(⑦ 예제 8). 페르미 파장이 수십 nm로 길어서, 이 정도 크기의 구조를 만들면 전자의 파동성이 직접 드러난다. 양자 홀 효과 실험이 이런 시료에서 이루어진다.

#### ✔ 바로 확인

1. (O/X) 이 단원의 상태 밀도 $g(\varepsilon)$는 스핀 겹침을 포함한 계 전체의 값이다.
2. 빈칸: 비상대론적 입자의 $d$차원 상태 밀도는 $\varepsilon^{(\quad)}$에 비례한다.
3. 극상대론적 이상 기체에서 $p$와 에너지 밀도 $u = U/V$의 관계는?

<details>
<summary>정답</summary>

1. O
2. $d/2 - 1$
3. $p = u/3$

</details>

### ⑤ 축퇴 페르미 기체 Ⅰ — 절대 영도의 페르미 에너지와 축퇴 압력

#### 계단 분포가 정하는 양들

$T \to 0$이면 페르미–디랙 분포는 $\varepsilon < \mu$에서 1, 위에서 0인 계단이다. 이때의 화학 퍼텐셜을 **페르미 에너지** $\varepsilon_\mathrm{F} \equiv \mu(T = 0)$라 한다(양자역학 8 「동일 입자」의 $E_F$와 같은 양이다). 입자 수와 에너지는

$$
N = \int_0^{\varepsilon_\mathrm{F}}g(\varepsilon)\,d\varepsilon,\qquad
U_0 = \int_0^{\varepsilon_\mathrm{F}}\varepsilon\,g(\varepsilon)\,d\varepsilon
$$

이다. 3차원 비상대론적 기체에서 ④의 $g_{3\mathrm{D}}$를 넣으면 양자역학 8에서 파수 공간의 페르미 구를 세어 얻은 결과가 그대로 나온다.

$$
\begin{aligned}
\varepsilon_\mathrm{F} &= \frac{\hbar^2}{2m}\left(\frac{6\pi^2n}{g_s}\right)^{2/3},\qquad
U_0 = \frac35N\varepsilon_\mathrm{F},\\
g(\varepsilon_\mathrm{F}) &= \frac{3N}{2\varepsilon_\mathrm{F}},\qquad
p_0 = \frac{2}{3}\frac{U_0}{V} = \frac25n\varepsilon_\mathrm{F}
\end{aligned}
$$

전자($g_s = 2$)이면 $(6\pi^2n/g_s)^{2/3} = (3\pi^2n)^{2/3}$이다. 페르미 파수 $k_\mathrm{F}$, 페르미 속도 $v_\mathrm{F} = \hbar k_\mathrm{F}/m$, 페르미 온도 $T_\mathrm{F} = \varepsilon_\mathrm{F}/k_\mathrm{B}$도 함께 쓴다. 양자역학 8에서는 압력을 $-\partial E/\partial V$로 구했는데, 여기서는 ④의 일반 관계 $pV = \tfrac23U$에 $U_0$를 넣었을 뿐이다. 같은 압력이 두 길에서 나온다는 것은 $T = 0$에서 $\Phi_G = U - \mu N$이고 $-pV = \tfrac35N\varepsilon_\mathrm{F} - N\varepsilon_\mathrm{F} = -\tfrac25N\varepsilon_\mathrm{F}$임으로도 확인된다.

$\varepsilon_\mathrm{F}$는 $n$만으로 정해지고 질량에 반비례한다. 그래서 '축퇴되어 있는가'는 $T$와 $T_\mathrm{F}$의 비교 하나로 판정한다. $T \ll T_\mathrm{F}$이면 분포가 거의 계단이고(**강하게 축퇴**), $T \gg T_\mathrm{F}$이면 ③의 고전 기체이다. 두 판정은 같은 것이다. $n/g_sn_Q = \tfrac{4}{3\sqrt\pi}(T_\mathrm{F}/T)^{3/2}$이기 때문이다.

<!-- 그림 요청: 3차원 자유 전자 기체의 g(ε)n̄(ε) 그래프. 가로축 ε/ε_F (0~1.6), 세로축 g(ε)/g(ε_F) (0~1.3). 회색 점선: g(ε) ∝ √ε. 굵은 실선: T = 0 의 g(ε)·θ(ε_F − ε) (ε_F 에서 수직으로 끊김, 아래 칠함). 파란 실선: k_BT = 0.05ε_F 의 g(ε)n̄_FD(ε) (μ ≈ 0.998ε_F). ε_F 바로 아래 빠진 넓이와 바로 위 더해진 넓이를 각각 다른 색으로 칠하고 '들뜬 전자는 폭 ~ k_BT 껍질 안에서만' 이름표. -->

#### 예제 5 — 세 페르미 기체를 한 눈금에

다음 페르미 기체의 $\varepsilon_\mathrm{F}$, $T_\mathrm{F}$, $v_\mathrm{F}$와 $T = 0$의 축퇴 압력을 구하시오. 모두 $g_s = 2$이다.
(가) 나트륨의 전도 전자: $n = 2.65\times10^{28}\ \mathrm{m^{-3}}$
(나) 액체 헬륨-3(맛보기, 자유 페르미 기체로 본다): 밀도 $0.081\ \mathrm{g/cm^3}$, 몰 질량 $3.016\ \mathrm{g/mol}$
(다) 원자핵 속의 중성자: $n = 0.08\ \mathrm{fm^{-3}}$ ($m_n = 1.675\times10^{-27}\ \mathrm{kg}$)

**풀이** $\varepsilon_\mathrm{F} = \dfrac{\hbar^2}{2m}(3\pi^2n)^{2/3}$, $p_0 = \tfrac25n\varepsilon_\mathrm{F}$

| 계 | $n$ ($\mathrm{m^{-3}}$) | $\varepsilon_\mathrm{F}$ | $T_\mathrm{F}$ (K) | $v_\mathrm{F}$ (m/s) | $p_0$ (Pa) |
|---|---|---|---|---|---|
| (가) Na 전자 | $2.65\times10^{28}$ | 3.24 eV | $3.76\times10^4$ | $1.07\times10^6$ | $5.5\times10^9$ |
| (나) 헬륨-3 | $1.62\times10^{28}$ | $4.2\times10^{-4}$ eV | 4.9 | 165 | $4.4\times10^5$ |
| (다) 핵 속 중성자 | $8.0\times10^{43}$ | 36.9 MeV | $4.3\times10^{11}$ | $8.4\times10^7$ | $1.9\times10^{32}$ |

(나)의 $n = (0.081\times10^3/3.016\times10^{-3})\times6.022\times10^{23} = 1.62\times10^{28}\ \mathrm{m^{-3}}$.

**점검** 밀도가 비슷한 (가)와 (나)의 $T_\mathrm{F}$가 7600배 다른 것은 질량비 $m_{\mathrm{He}}/m_e = 5500$에 $n^{2/3}$의 차이가 곱해진 결과이다. 헬륨-3은 원자 사이 상호작용이 강해서 실제로는 유효 질량이 수 배 커지고 $T_\mathrm{F}$가 이 값보다 낮지만, 1 K 아래에서 열용량이 $T$에 비례하는 페르미 액체의 모습을 보인다. (다)의 $v_\mathrm{F}/c = 0.28$은 핵 속 핵자가 광속의 4분의 1 넘게로 움직인다는 뜻이다. 핵·입자물리학의 '페르미 기체 모형'이 이 값을 쓴다. 상온의 금속($T/T_\mathrm{F} \sim 10^{-2}$)과 핵($T/T_\mathrm{F} \sim 0$)은 모두 '차가운' 페르미 기체이다.

#### ✔ 바로 확인

1. (O/X) 페르미 에너지는 온도에 따라 변하는 양이다.
2. $T = 0$ 페르미 기체에서 입자 하나의 평균 에너지는 $\varepsilon_\mathrm{F}$의 몇 배인가? 2차원이면?
3. 질량만 2배인 페르미온 기체(밀도, 스핀 같음)의 $T_\mathrm{F}$는 몇 배인가?

<details>
<summary>정답</summary>

1. X — $\varepsilon_\mathrm{F}$는 $\mu(T=0)$으로 정의한 상수이다. 온도에 따라 변하는 것은 $\mu(T)$이다(⑦).
2. 3차원 $\tfrac35$, 2차원 $\tfrac12$ — 2차원은 상태 밀도가 상수이므로 평균이 가운데이다.
3. $\tfrac12$배

</details>

### ⑥ 조머펠트 전개 — 무딘 계단의 적분을 $k_\mathrm{B}T$의 급수로

#### 풀어야 할 적분

유한 온도에서 $N$과 $U$는 모두 다음 꼴이다.

$$
I = \int_0^\infty\phi(\varepsilon)\,\bar n_\mathrm{FD}(\varepsilon)\,d\varepsilon,
\qquad \phi = g\ \ (N),\quad \phi = \varepsilon g\ \ (U)
$$

$\bar n_\mathrm{FD}$가 계단이면 $I = \int_0^\mu\phi\,d\varepsilon$로 끝난다. $T \ll T_\mathrm{F}$이면 계단이 $\mu$ 근처 폭 몇 $k_\mathrm{B}T$에서만 무뎌져 있으므로, 그 무뎌진 몫을 $k_\mathrm{B}T/\mu$의 거듭제곱으로 계산하면 된다. 조머펠트(Sommerfeld)가 금속 전자에 쓴 방법이다. 뼈대는 세 단계이다.

**1단계 — 부분 적분으로 봉우리를 꺼낸다.** $\Phi(\varepsilon) = \int_0^\varepsilon\phi(\varepsilon')\,d\varepsilon'$로 두면

$$
I = \Big[\Phi\,\bar n\Big]_0^\infty + \int_0^\infty\Phi(\varepsilon)\left(-\frac{\partial\bar n}{\partial\varepsilon}\right)d\varepsilon
$$

이다. $\Phi(0) = 0$이고 $\bar n(\infty) = 0$이므로 경계 항은 사라진다. 계단의 경사 $-\partial\bar n/\partial\varepsilon$는 디딤돌 3의 좁은 봉우리이다(변수 $x = \beta(\varepsilon - \mu)$로 $-\partial\bar n/\partial\varepsilon = \beta\,f(1-f)$).

**2단계 — 봉우리 근처에서 $\Phi$를 테일러 전개한다.** 봉우리가 $\mu$ 근처에만 있으므로

$$
\Phi(\varepsilon) = \Phi(\mu) + \phi(\mu)(\varepsilon - \mu) + \tfrac12\phi'(\mu)(\varepsilon - \mu)^2 + \tfrac16\phi''(\mu)(\varepsilon - \mu)^3 + \cdots
$$

를 넣고, 적분 하한 $\varepsilon = 0$($x = -\beta\mu$)을 $-\infty$로 늘린다. 그 오차는 $e^{-\mu/k_\mathrm{B}T}$ 정도로 어떤 거듭제곱보다도 작다.

**3단계 — 봉우리의 모멘트를 넣는다.** 디딤돌 3에서 넓이 1, 홀수 모멘트 0, 둘째 모멘트 $\pi^2/3$, 넷째 모멘트 $7\pi^4/15$이므로

$$
\boxed{\;\int_0^\infty\phi(\varepsilon)\,\bar n_\mathrm{FD}\,d\varepsilon
= \int_0^\mu\phi\,d\varepsilon + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\phi'(\mu) + \frac{7\pi^4}{360}(k_\mathrm{B}T)^4\phi'''(\mu) + \cdots\;}
$$

이다. 첫 항은 계단 값, 둘째 항이 열적 보정의 주인공이다. 홀수 모멘트가 없으므로 보정은 $T^2$, $T^4$, …으로만 나온다. 둘째 항의 뜻은 그림으로 읽을 수 있다. $\mu$ 아래 폭 $k_\mathrm{B}T$에서 빠진 입자가 $\mu$ 위로 옮겨 가는데, $\phi$가 기울어 있으면($\phi' \ne 0$) 위쪽에 자리가 더 많아 같은 확률로 채워도 개수가 달라진다. 그 차이가 $\phi'\times(\text{폭})^2$에 비례한다.

<!-- 그림 요청: 조머펠트 전개의 뜻을 보이는 도식. 가로축 ε, μ 를 가운데에 둔다. 위 칸: 계단 θ(μ − ε) (회색 점선)와 n̄_FD (실선, k_BT = 0.1μ), μ 아래에서 빠진 부분(파란 칠)과 위에서 더해진 부분(빨간 칠)이 μ 에 대해 점대칭. 아래 칸: 기울어진 φ(ε) (오른쪽으로 올라가는 직선)와 φ(ε)n̄(ε), 같은 두 영역을 칠하면 빨간 넓이가 파란 넓이보다 크다. 이름표 '차이 = (π²/6)(k_BT)²φ′(μ)'. -->

#### 예제 6 — $\phi(\varepsilon) = \varepsilon$이면 전개는 어디서 끝나는가

$\phi = \varepsilon$일 때 정확한 값은 $\int_0^\infty\varepsilon\,\bar n_\mathrm{FD}\,d\varepsilon = -(k_\mathrm{B}T)^2\,\mathrm{Li}_2(-e^{\beta\mu})$이다($\mathrm{Li}_2$는 이중 로그 함수). (1) 조머펠트 전개를 쓰시오. (2) $\beta\mu = 10, 5, 2$에서 전개의 상대 오차를 구하시오. 정확한 값은 $(k_\mathrm{B}T)^2$ 단위로 각각 51.6449, 14.1382, 3.5139이다.

**풀이**
(1) $\phi' = 1$, $\phi''' = 0$이므로 전개는 $\dfrac{\mu^2}{2} + \dfrac{\pi^2}{6}(k_\mathrm{B}T)^2$에서 **끝난다**.
(2) $(k_\mathrm{B}T)^2$ 단위로 $\tfrac12(\beta\mu)^2 + \pi^2/6$은 51.6449, 14.1449, 3.6449. 상대 오차는 $9\times10^{-7}$, $4.8\times10^{-4}$, $3.7\times10^{-2}$.

**점검** 남은 차이는 거듭제곱이 아니라 $e^{-\beta\mu}$로 줄어든다($\beta\mu = 5$에서 $e^{-5} = 0.0067$). 하한을 $-\infty$로 늘린 대가이다. 금속에서는 $\beta\mu \sim 100$이므로 이 오차는 완전히 무시된다. $\beta\mu = 2$처럼 축퇴가 약하면 전개가 듣지 않는다.

#### ✔ 바로 확인

1. (O/X) 조머펠트 전개에는 $k_\mathrm{B}T$의 홀수 거듭제곱 항이 없다.
2. 빈칸: 조머펠트 전개의 $\pi^2/6$은 봉우리 $-\partial\bar n/\partial\varepsilon$의 (    ) 모멘트 $\pi^2/3$의 절반에서 온다.
3. $\phi(\varepsilon) = \varepsilon^{1/2}$일 때 $\int_0^\infty\phi\,\bar n_\mathrm{FD}\,d\varepsilon$의 $T^2$ 보정 항을 쓰시오.

<details>
<summary>정답</summary>

1. O — 봉우리가 짝함수라서 홀수 모멘트가 0이다.
2. 둘째
3. $\dfrac{\pi^2}{6}(k_\mathrm{B}T)^2\cdot\dfrac{1}{2\sqrt\mu}$

</details>

### ⑦ 화학 퍼텐셜의 온도 의존과 전자 열용량

#### $\mu(T)$ — 입자 수를 고정하는 조건

입자 수는 온도가 변해도 그대로이다. 조머펠트 전개를 $\phi = g$에 쓰면

$$
N = \int_0^\mu g\,d\varepsilon + \frac{\pi^2}{6}(k_\mathrm{B}T)^2g'(\mu) = \int_0^{\varepsilon_\mathrm{F}}g\,d\varepsilon
$$

이다. $\mu$가 $\varepsilon_\mathrm{F}$에서 조금만 벗어난다고 보고 $\int_{\varepsilon_\mathrm{F}}^\mu g\,d\varepsilon \approx (\mu - \varepsilon_\mathrm{F})g(\varepsilon_\mathrm{F})$로 쓰면

$$
\mu(T) = \varepsilon_\mathrm{F} - \frac{\pi^2}{6}(k_\mathrm{B}T)^2\frac{g'(\varepsilon_\mathrm{F})}{g(\varepsilon_\mathrm{F})}
$$

이다. 상태 밀도가 위로 갈수록 늘면($g' > 0$) 위에 자리가 많아 들뜬 전자를 받아 주므로, 입자 수를 맞추려면 $\mu$가 내려가야 한다. 3차원 비상대론 기체($g \propto \varepsilon^{1/2}$, $g'/g = 1/2\varepsilon$)이면

$$
\boxed{\;\mu(T) = \varepsilon_\mathrm{F}\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_\mathrm{F}}\right)^2 + \cdots\right]\;}
$$

이다. 2차원에서는 $g' = 0$이므로 $T^2$ 항이 없다(아래 예제 8에서 정확히 확인한다). 1차원은 $g' < 0$이라 $\mu$가 올라간다(문제 16). 온도가 $T_\mathrm{F}$ 정도로 오르면 전개가 깨지고, 더 높은 온도에서 $\mu$는 ③의 고전값 $k_\mathrm{B}T\ln(n/g_sn_Q)$로 이어져 음수가 된다.

#### 에너지와 열용량

$\phi = \varepsilon g$로 전개하고 $\mu$의 이동을 넣는다.

$$
\begin{aligned}
U &= \int_0^\mu\varepsilon g\,d\varepsilon + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\big[g + \varepsilon g'\big]_{\varepsilon_\mathrm{F}}\\
&\approx U_0 + (\mu - \varepsilon_\mathrm{F})\,\varepsilon_\mathrm{F}\,g(\varepsilon_\mathrm{F})
+ \frac{\pi^2}{6}(k_\mathrm{B}T)^2\big[g + \varepsilon_\mathrm{F}g'\big]\\
&= U_0 + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\,g(\varepsilon_\mathrm{F})
\end{aligned}
$$

셋째 줄에서 $\mu$의 이동이 만든 항과 $\varepsilon_\mathrm{F}g'$ 항이 정확히 지워진다. 그래서 결과는 상태 밀도의 꼴에 상관없이 **페르미 에너지에서의 상태 밀도 $g(\varepsilon_\mathrm{F})$ 하나**로만 정해진다. $T$로 미분하면

$$
\boxed{\;C_V = \frac{\pi^2}{3}k_\mathrm{B}^2\,g(\varepsilon_\mathrm{F})\,T \equiv \gamma T\;}
\qquad
\text{3차원 자유 기체: } C_V = \frac{\pi^2}{2}Nk_\mathrm{B}\frac{T}{T_\mathrm{F}}
$$

이다. 비례 계수 $\gamma$를 **조머펠트 계수(Sommerfeld coefficient)** 또는 전자 열용량 계수라 한다(비열비 $\gamma$와는 다른 양이다. 이 단원에서 $\gamma$는 이 뜻으로만 쓴다). 엔트로피도 $S = \int_0^T(C_V/T')\,dT' = \gamma T$로 온도에 비례하며, $T \to 0$에서 0이 되어 열역학 제3법칙을 지킨다. 압력은 $pV = \tfrac23U$에서 $p = p_0[1 + \tfrac{5\pi^2}{12}(T/T_\mathrm{F})^2]$이다.

#### 왜 $T/T_\mathrm{F}$배로 작은가 — 어림으로 보기

전자 $N$개 가운데 열 에너지를 받을 수 있는 것은 위로 빈자리가 있는 전자, 곧 $\varepsilon_\mathrm{F}$ 아래 폭 $k_\mathrm{B}T$ 안에 있는 $g(\varepsilon_\mathrm{F})k_\mathrm{B}T \sim N(T/T_\mathrm{F})$개뿐이다. 이들이 각각 $k_\mathrm{B}T$ 정도를 받으므로 $\Delta U \sim N k_\mathrm{B}T^2/T_\mathrm{F}$, 열용량은 $Nk_\mathrm{B}(T/T_\mathrm{F})$ 정도이다. 깊이 묻힌 대부분의 전자는 위의 준위가 모두 차 있어 꼼짝하지 못한다. 고전 이론이 기대한 $\tfrac32Nk_\mathrm{B}$가 나오지 않는 까닭이 이것이다. 정확한 계수 $\pi^2/2$를 주는 것이 조머펠트 전개의 몫이다.

<!-- 그림 요청: 3차원 자유 페르미 기체의 μ(T)/ε_F 와 C_V/(Nk_B) 를 T/T_F 의 함수로 그린 두 칸 그래프(가로축 T/T_F, 0~2). 왼쪽: 정확한 수치 곡선 μ/ε_F (1 에서 시작해 T/T_F ≈ 0.99 근처에서 0 을 지나 음수로), 조머펠트 근사 1 − (π²/12)(T/T_F)² 를 점선으로, 고전 극한 (T/T_F)ln[(4/3√π)(T_F/T)^(3/2)] 을 파선으로 겹침. 확인용 수치: T/T_F = 0.1 에서 0.992, 0.5 에서 0.743. 오른쪽: C_V/(Nk_B) 정확 곡선(0 에서 시작해 1.5 로 다가감), (π²/2)(T/T_F) 직선(점선), 3/2 가로 점선. -->

#### 예제 7 — 나트륨 전자의 열용량과 화학 퍼텐셜

나트륨($T_\mathrm{F} = 3.76\times10^4\ \mathrm K$, 원자당 전도 전자 1개)에 대해 (1) 자유 전자 모형의 조머펠트 계수 $\gamma$를 $\mathrm{mJ/(mol\cdot K^2)}$로, (2) 300 K의 전자 열용량과 그것이 격자의 뒬롱–프티 값 $3R$의 몇 %인지, (3) 300 K에서 $\mu$가 $\varepsilon_\mathrm{F}$보다 얼마나 낮은지 구하시오.

**풀이**
(1) 1몰이면 $Nk_\mathrm{B} = R$: $\gamma = \dfrac{\pi^2R}{2T_\mathrm{F}} = \dfrac{9.870\times8.314}{2\times3.763\times10^4} = 1.09\times10^{-3}\ \mathrm{J/(mol\cdot K^2)} = 1.09\ \mathrm{mJ/(mol\cdot K^2)}$
(2) $C = \gamma T = 0.327\ \mathrm{J/(mol\cdot K)}$, $3R = 24.9$이므로 1.3 %
(3) $\varepsilon_\mathrm{F} - \mu = \dfrac{\pi^2}{12}\left(\dfrac{300}{3.76\times10^4}\right)^2\times3.24\ \mathrm{eV} = 1.7\times10^{-4}\ \mathrm{eV}$

**점검** 상온에서 전자 열용량은 격자 열용량의 1 % 남짓이어서 보이지 않는다. 그러나 격자 열용량은 저온에서 $T^3$으로 줄어드는데(열·통계물리학 6의 디바이 모형) 전자의 몫은 $T$로만 줄어드므로, 수 K 아래에서는 전자가 이긴다(문제 5, 12). $\mu$의 이동은 $\varepsilon_\mathrm{F}$의 $5\times10^{-5}$로 아주 작다. 그래서 금속에서는 $\mu$와 $\varepsilon_\mathrm{F}$를 흔히 섞어 쓴다.

#### 실제 금속과 비교 — 열적 유효 질량

저온에서 측정한 $\gamma$는 자유 전자 값과 자릿수가 맞지만 조금씩 크다(측정값은 문헌마다 조금 다르므로 '약'으로 적는다).

| 금속 | 원자당 전자 | 자유 전자 $\varepsilon_\mathrm{F}$ (eV) | $\gamma$ 자유 전자 계산 | $\gamma$ 측정(약) | 비 |
|---|---|---|---|---|---|
| Na | 1 | 3.24 | 1.09 | 1.38 | 1.27 |
| K | 1 | 2.12 | 1.67 | 2.08 | 1.25 |
| Cu | 1 | 7.04 | 0.50 | 0.70 | 1.38 |
| Al | 3 | 11.7 | 0.91 | 1.35 | 1.49 |

($\gamma$의 단위는 $\mathrm{mJ/(mol\cdot K^2)}$, 원자 1몰당. Al은 $\gamma = \tfrac{\pi^2}{2}\cdot3R/T_\mathrm{F}$.) $\gamma \propto g(\varepsilon_\mathrm{F}) \propto m$이므로 비 $\gamma_\text{측정}/\gamma_\text{자유}$를 **열적 유효 질량** $m^*_\text{열}/m_e$라 부른다. 띠 구조(격자의 주기 퍼텐셜), 전자–포논 상호작용, 전자끼리의 상호작용이 이 값을 1에서 밀어낸다. 그 내용은 「금속의 자유 전자 모형」과 고체물리학의 뒤 단원에서 다룬다.

#### 예제 8 — 2차원에서는 $\mu(T)$가 정확히 풀린다

④의 2차원 상태 밀도 $g = g_0$ (상수)로 (1) $\mu(T)$의 정확한 식을 구하고, (2) 예제 4의 GaAs 2차원 전자 기체($\varepsilon_\mathrm{F} = 10.7\ \mathrm{meV}$, $T_\mathrm{F} = 125\ \mathrm K$)에서 4.2 K, 77 K, 300 K의 $\mu$를 구하시오. (3) 조머펠트 전개의 결과와 어떻게 맞는가?

**풀이**
(1) $N = g_0\displaystyle\int_0^\infty\frac{d\varepsilon}{e^{\beta(\varepsilon - \mu)} + 1} = g_0k_\mathrm{B}T\ln\!\left(1 + e^{\beta\mu}\right)$이고 $N = g_0\varepsilon_\mathrm{F}$이므로

$$
\mu(T) = k_\mathrm{B}T\ln\!\left(e^{T_\mathrm{F}/T} - 1\right)
$$

(2) $T/T_\mathrm{F} = 0.034$: $\mu = 10.7\ \mathrm{meV}$ ($\varepsilon_\mathrm{F}$와의 차이는 약 $5\times10^{-17}$ eV). $0.62$: $9.26\ \mathrm{meV}$. $2.41$: $-17.2\ \mathrm{meV}$
(3) $T \ll T_\mathrm{F}$이면 $\mu = \varepsilon_\mathrm{F} + k_\mathrm{B}T\ln(1 - e^{-T_\mathrm{F}/T}) \approx \varepsilon_\mathrm{F} - k_\mathrm{B}Te^{-T_\mathrm{F}/T}$로, 보정이 $T$의 어떤 거듭제곱보다도 빨리 사라진다. 조머펠트 전개에서 $g' = g''' = 0$이라 모든 거듭제곱 보정이 0이라는 것과 정확히 맞는다.

**점검** $T \gg T_\mathrm{F}$이면 $\mu \approx k_\mathrm{B}T\ln(T_\mathrm{F}/T)$로 음수가 되며, 2차원 고전 기체의 $k_\mathrm{B}T\ln(n_{2\mathrm{D}}\lambda_\mathrm{th}^2/g_s)$와 같다. $\mu = 0$이 되는 온도는 $e^{T_\mathrm{F}/T} = 2$, 곧 $T = T_\mathrm{F}/\ln2$이다(문제 15).

#### ✔ 바로 확인

1. (O/X) 3차원 자유 전자 기체의 화학 퍼텐셜은 온도가 오르면 조금 내려간다.
2. 빈칸: 전자 열용량은 $C_V = \frac{\pi^2}{3}k_\mathrm{B}^2\,(\quad)\,T$로, 페르미 에너지의 상태 밀도만으로 정해진다.
3. 칼륨($T_\mathrm{F} = 2.46\times10^4\ \mathrm K$)의 자유 전자 $\gamma$는?

<details>
<summary>정답</summary>

1. O — $g' > 0$이기 때문이다.
2. $g(\varepsilon_\mathrm{F})$
3. $\pi^2R/2T_\mathrm{F} = 1.67\ \mathrm{mJ/(mol\cdot K^2)}$

</details>
