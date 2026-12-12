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
    C --> F["상태 밀도<br/>1·2·3차원"]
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
\boxed{\;
\begin{aligned}
\bar n_\mathrm{FD}(\varepsilon) &= \frac{1}{e^{\beta(\varepsilon - \mu)} + 1},\\
\bar n_\mathrm{BE}(\varepsilon) &= \frac{1}{e^{\beta(\varepsilon - \mu)} - 1}
\end{aligned}\;}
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
\begin{aligned}
\langle N\rangle &= e^{\beta\mu}\,g_sVn_Q,\\
e^{\beta\mu} &= \frac{n}{g_sn_Q},\qquad
\mu = k_\mathrm{B}T\ln\frac{n}{g_sn_Q}
\end{aligned}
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
\begin{aligned}
\mathcal{N}(k) &= g_s\frac{L^d\,c_dk^d}{(2\pi)^d},\\
c_1 = 2,\ \ c_2 &= \pi,\ \ c_3 = \tfrac43\pi
\end{aligned}
$$

$c_d$는 단위 공의 부피(1차원은 길이 2인 선분)이다. 비상대론적 입자 $\varepsilon = \hbar^2k^2/2m$이면 $k \propto \varepsilon^{1/2}$이므로 $\mathcal{N} \propto \varepsilon^{d/2}$, 미분하면 $g(\varepsilon) = d\mathcal{N}/d\varepsilon \propto \varepsilon^{d/2 - 1}$이다. 계산하면

$$
\begin{aligned}
g_{1\mathrm{D}}(\varepsilon) &= \frac{g_sL}{2\pi\hbar}\sqrt{\frac{2m}{\varepsilon}},\\
g_{2\mathrm{D}}(\varepsilon) &= \frac{g_sAm}{2\pi\hbar^2},\\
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
\begin{aligned}
pV &= \frac{U}{a+1},\\
\text{비상대론 3차원 }(a = \tfrac12):&\ \ pV = \tfrac23U,\\
\text{극상대론 }(a = 2):&\ \ pV = \tfrac13U
\end{aligned}
$$

이다. 이 관계는 온도, 통계(FD·BE·볼츠만)와 무관하고 오직 에너지–운동량 관계와 차원에서 나온다. 고전 기체에서는 $U = \tfrac32Nk_\mathrm{B}T$이므로 $pV = Nk_\mathrm{B}T$가 되고, 광자 기체에서는 열·통계물리학 1의 복사압 $p = u/3$이 된다.

#### 예제 4 — 반도체 이종 접합의 2차원 전자 기체

GaAs/AlGaAs 이종 접합 경계면에 갇힌 전자는 면 안에서만 자유롭게 움직이는 2차원 전자 기체를 이룬다. 유효 질량 $m^* = 0.067m_e$, 면 밀도 $n_{2\mathrm{D}} = 3.0\times10^{15}\ \mathrm{m^{-2}}$일 때 (1) 단위 넓이당 상태 밀도(스핀 포함)를 $\mathrm{eV^{-1}cm^{-2}}$로, (2) $T = 0$의 페르미 에너지와 페르미 온도를, (3) 페르미 파장 $2\pi/k_\mathrm{F}$를 구하시오.

**풀이**
(1) $g/A = m^*/\pi\hbar^2$이고 $m^* = 6.10\times10^{-32}\ \mathrm{kg}$를 넣으면 $1.75\times10^{36}\ \mathrm{J^{-1}m^{-2}}$, 곧 $2.80\times10^{13}\ \mathrm{eV^{-1}cm^{-2}}$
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
\varepsilon_\mathrm{F} &= \frac{\hbar^2}{2m}\left(\frac{6\pi^2n}{g_s}\right)^{2/3},\\
U_0 &= \frac35N\varepsilon_\mathrm{F},\qquad
g(\varepsilon_\mathrm{F}) = \frac{3N}{2\varepsilon_\mathrm{F}},\\
p_0 &= \frac{2}{3}\frac{U_0}{V} = \frac25n\varepsilon_\mathrm{F}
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
\boxed{\;
\begin{aligned}
&\int_0^\infty\phi(\varepsilon)\,\bar n_\mathrm{FD}\,d\varepsilon
= \int_0^\mu\phi\,d\varepsilon\\
&\quad + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\phi'(\mu)
+ \frac{7\pi^4}{360}(k_\mathrm{B}T)^4\phi'''(\mu) + \cdots
\end{aligned}\;}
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
&\approx U_0 + (\mu - \varepsilon_\mathrm{F})\,\varepsilon_\mathrm{F}\,g(\varepsilon_\mathrm{F})\\
&\quad + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\big[g + \varepsilon_\mathrm{F}g'\big]\\
&= U_0 + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\,g(\varepsilon_\mathrm{F})
\end{aligned}
$$

셋째 줄에서 $\mu$의 이동이 만든 항과 $\varepsilon_\mathrm{F}g'$ 항이 정확히 지워진다. 그래서 결과는 상태 밀도의 꼴에 상관없이 **페르미 에너지에서의 상태 밀도 $g(\varepsilon_\mathrm{F})$ 하나**로만 정해진다. $T$로 미분하면

$$
\begin{aligned}
&\boxed{\;C_V = \frac{\pi^2}{3}k_\mathrm{B}^2\,g(\varepsilon_\mathrm{F})\,T \equiv \gamma T\;}\\
&\text{3차원 자유 기체: } C_V = \frac{\pi^2}{2}Nk_\mathrm{B}\frac{T}{T_\mathrm{F}}
\end{aligned}
$$

이다. 비례 계수 $\gamma$를 **조머펠트 계수(Sommerfeld coefficient)** 또는 전자 열용량 계수라 한다(비열비 $\gamma$와는 다른 양이다. 이 단원에서 $\gamma$는 이 뜻으로만 쓴다). 엔트로피도 $S = \int_0^T(C_V/T')\,dT' = \gamma T$로 온도에 비례하며, $T \to 0$에서 0이 되어 열역학 제3법칙을 지킨다. 압력은 $pV = \tfrac23U$에서 $p = p_0[1 + \tfrac{5\pi^2}{12}(T/T_\mathrm{F})^2]$이다.

#### 왜 $T/T_\mathrm{F}$배로 작은가 — 어림으로 보기

전자 $N$개 가운데 열 에너지를 받을 수 있는 것은 위로 빈자리가 있는 전자, 곧 $\varepsilon_\mathrm{F}$ 아래 폭 $k_\mathrm{B}T$ 안에 있는 $g(\varepsilon_\mathrm{F})k_\mathrm{B}T \sim N(T/T_\mathrm{F})$개뿐이다. 이들이 각각 $k_\mathrm{B}T$ 정도를 받으므로 $\Delta U \sim N k_\mathrm{B}T^2/T_\mathrm{F}$, 열용량은 $Nk_\mathrm{B}(T/T_\mathrm{F})$ 정도이다. 깊이 묻힌 대부분의 전자는 위의 준위가 모두 차 있어 꼼짝하지 못한다. 고전 이론이 기대한 $\tfrac32Nk_\mathrm{B}$가 나오지 않는 까닭이 이것이다. 정확한 계수 $\pi^2/2$를 주는 것이 조머펠트 전개의 몫이다.

<!-- 그림 요청: 3차원 자유 페르미 기체의 μ(T)/ε_F 와 C_V/(Nk_B) 를 T/T_F 의 함수로 그린 두 칸 그래프(가로축 T/T_F, 0~2). 왼쪽: 정확한 수치 곡선 μ/ε_F (1 에서 시작해 T/T_F ≈ 0.99 근처에서 0 을 지나 음수로), 조머펠트 근사 1 − (π²/12)(T/T_F)² 를 점선으로, 고전 극한 (T/T_F)ln[(4/3√π)(T_F/T)^(3/2)] 을 파선으로 겹침. 확인용 수치: T/T_F = 0.1 에서 0.992, 0.5 에서 0.743. 오른쪽: C_V/(Nk_B) 정확 곡선(0 에서 시작해 1.5 로 다가감), (π²/2)(T/T_F) 직선(점선), 3/2 가로 점선. -->

#### 예제 7 — 나트륨 전자의 열용량과 화학 퍼텐셜

나트륨($T_\mathrm{F} = 3.76\times10^4\ \mathrm K$, 원자당 전도 전자 1개)에 대해 (1) 자유 전자 모형의 조머펠트 계수 $\gamma$를 $\mathrm{mJ/(mol\cdot K^2)}$로, (2) 300 K의 전자 열용량과 그것이 격자의 뒬롱–프티 값 $3R$의 몇 %인지, (3) 300 K에서 $\mu$가 $\varepsilon_\mathrm{F}$보다 얼마나 낮은지 구하시오.

**풀이**
(1) 1몰이면 $Nk_\mathrm{B} = R$: $\gamma = \dfrac{\pi^2R}{2T_\mathrm{F}} = \dfrac{9.870\times8.314}{2\times3.763\times10^4}$, 곧 $\gamma = 1.09\ \mathrm{mJ/(mol\cdot K^2)}$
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

(2) $T/T_\mathrm{F} = 0.034$: $\mu = 10.7\ \mathrm{meV}$ ($\varepsilon_\mathrm{F}$와의 차이는 약 $5\times10^{-17}$ eV). $0.62$: $9.25\ \mathrm{meV}$. $2.40$: 약 $-17\ \mathrm{meV}$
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

### ⑧ 파울리 상자성 — 페르미 면 근처의 스핀만 돌아선다

#### 퀴리 법칙이 금속 전자에서 깨지는 까닭

열·통계물리학 3 '상자성'에서 서로 독립된 자기 모멘트 $\mu_\mathrm{B}$ $n$개(단위 부피당)의 약한 장 감수율은 퀴리 법칙 $\chi = n\mu_0\mu_\mathrm{B}^2/k_\mathrm{B}T$였다. 금속의 전도 전자도 스핀 자기 모멘트 $\mu_\mathrm{B}$를 갖지만, 측정한 스핀 감수율은 이보다 100배쯤 작고 온도에 거의 무관하다. 파울리(Pauli)가 그 까닭을 배타 원리로 설명했다. 스핀을 뒤집으려면 반대 스핀의 빈 준위로 옮겨 가야 하는데, 깊은 곳의 전자는 그 자리가 이미 차 있다.

#### 유도

자기장 $B$ 속에서 자기 모멘트가 장과 나란한 전자(+)는 에너지가 $-\mu_\mathrm{B}B$, 반대인 전자(−)는 $+\mu_\mathrm{B}B$만큼 옮겨 간다. 궤도 운동의 효과는 무시한다. 스핀 방향마다 상태 밀도는 $g/2$이고, 두 무리는 같은 화학 퍼텐셜 $\mu$를 공유한다(스핀을 뒤집어 입자를 주고받으므로). 그러면

$$
\begin{aligned}
N_\pm &= \int\frac{g(\varepsilon)}{2}\,\bar n_\mathrm{FD}(\varepsilon \mp \mu_\mathrm{B}B)\,d\varepsilon\\
&= \int\frac{g(\varepsilon' \pm \mu_\mathrm{B}B)}{2}\,\bar n_\mathrm{FD}(\varepsilon')\,d\varepsilon',\\
N_+ - N_- &\approx \mu_\mathrm{B}B\int g'(\varepsilon')\,\bar n_\mathrm{FD}(\varepsilon')\,d\varepsilon'\\
&\approx \mu_\mathrm{B}B\,g(\varepsilon_\mathrm{F})
\end{aligned}
$$

이다. 마지막 단계는 $T \ll T_\mathrm{F}$에서 $\int g'\bar n\,d\varepsilon \approx \int_0^{\varepsilon_\mathrm{F}}g'\,d\varepsilon = g(\varepsilon_\mathrm{F})$이다($g(0) = 0$). 쉬운 그림으로 말하면, 두 스핀 띠가 $\pm\mu_\mathrm{B}B$만큼 어긋나면 올라간 띠(−)의 꼭대기 두께 $\mu_\mathrm{B}B$ 껍질에 든 전자 $\tfrac12g(\varepsilon_\mathrm{F})\mu_\mathrm{B}B$개가 내려간 띠(+)로 넘어가고, 그 결과 $N_+ - N_- = g(\varepsilon_\mathrm{F})\mu_\mathrm{B}B$가 된다. 전체 자기 모멘트 $\mathcal{M} = \mu_\mathrm{B}(N_+ - N_-)$, 단위 부피당 자기화 $M = \mathcal{M}/V$, 감수율 $\chi = \mu_0M/B$로 쓰면

$$
\begin{aligned}
&\boxed{\;\chi_\mathrm{P} = \mu_0\mu_\mathrm{B}^2\frac{g(\varepsilon_\mathrm{F})}{V} = \frac{3n\mu_0\mu_\mathrm{B}^2}{2\varepsilon_\mathrm{F}}\;}\\
&\frac{\chi_\mathrm{P}}{\chi_\text{퀴리}} = \frac{3}{2}\frac{T}{T_\mathrm{F}}
\end{aligned}
$$

이다. 퀴리 법칙의 $k_\mathrm{B}T$ 자리에 $\tfrac23\varepsilon_\mathrm{F}$가 들어선 꼴이다. 전자 열용량과 같은 이야기이다. 모든 전자가 아니라 페르미 면 근처 $g(\varepsilon_\mathrm{F})\times(\text{에너지 눈금})$개만 반응하므로, 열용량과 파울리 감수율은 **같은 $g(\varepsilon_\mathrm{F})$** 에 비례한다. 둘을 함께 재면 상호작용의 효과를 가려낼 수 있다(STEP 5).

<!-- 그림 요청: 파울리 상자성의 띠 그림. 세로축 에너지 ε, 가로축 상태 밀도. 가운데 세로선을 기준으로 왼쪽에 '모멘트 ↑(장과 나란함)' 상태 밀도 g/2 ∝ √(ε + μ_B B) 를 왼쪽으로, 오른쪽에 '모멘트 ↓' g/2 ∝ √(ε − μ_B B) 를 오른쪽으로 그린다(두 곡선이 2μ_B B 만큼 세로로 어긋남). 공통 화학 퍼텐셜 μ 의 가로 점선까지 두 쪽을 칠하고, 왼쪽이 더 많이 차 있는 띠 모양의 넓이(두께 μ_B B)를 진하게 강조, 이름표 '½g(ε_F)μ_B B 개가 넘어가 N₊ − N₋ = g(ε_F)μ_B B'. 아래에 B = 0 의 대칭 그림을 작게 비교. -->

#### 예제 9 — 나트륨의 파울리 감수율

나트륨($n = 2.65\times10^{28}\ \mathrm{m^{-3}}$, $\varepsilon_\mathrm{F} = 3.24\ \mathrm{eV}$)에 대해 (1) $\chi_\mathrm{P}$, (2) 같은 수의 독립 모멘트가 300 K에서 보일 퀴리 감수율과의 비, (3) $B = 10\ \mathrm T$에서 자기화 $M$과 스핀 편극 $(N_+ - N_-)/N$을 구하시오.

**풀이**
(1) 분자 $3n\mu_0\mu_\mathrm{B}^2 = 3(2.65\times10^{28})(1.257\times10^{-6})(9.274\times10^{-24})^2 = 8.60\times10^{-24}$, 분모 $2\varepsilon_\mathrm{F} = 1.038\times10^{-18}\ \mathrm J$이므로 $\chi_\mathrm{P} = 8.3\times10^{-6}$
(2) $\chi_\text{퀴리} = n\mu_0\mu_\mathrm{B}^2/k_\mathrm{B}T = 6.9\times10^{-4}$, 비 $0.012 = \tfrac32(300/3.76\times10^4)$
(3) $M = \chi_\mathrm{P}B/\mu_0 = 66\ \mathrm{A/m}$, 편극 $\dfrac{\mu_\mathrm{B}Bg(\varepsilon_\mathrm{F})}{N} = \dfrac{3\mu_\mathrm{B}B}{2\varepsilon_\mathrm{F}} = 2.7\times10^{-4}$

**점검** 10 T라는 센 장에서도 전자 1만 개 가운데 3개 정도만 스핀이 정렬한다. $\mu_\mathrm{B}B = 0.58\ \mathrm{meV}$가 $\varepsilon_\mathrm{F}$에 비해 아주 작기 때문이다. 실제 금속에서는 전도 전자의 궤도 운동이 만드는 반자성(자유 전자에서는 $-\tfrac13\chi_\mathrm{P}$, 란다우 반자성)과 이온 심의 반자성이 더해지고, 전자 사이 교환 상호작용이 $\chi_\mathrm{P}$를 키운다. 이 이야기는 「고체의 자성」에서 잇는다.

#### ✔ 바로 확인

1. (O/X) 파울리 상자성 감수율은 퀴리 법칙처럼 $1/T$에 비례한다.
2. 빈칸: $\chi_\mathrm{P}/\chi_\text{퀴리} = \tfrac32(\quad)$
3. 칼륨($n = 1.40\times10^{28}\ \mathrm{m^{-3}}$)의 $\chi_\mathrm{P}$는 나트륨의 몇 배인가? ($\varepsilon_\mathrm{F} \propto n^{2/3}$)

<details>
<summary>정답</summary>

1. X — $T \ll T_\mathrm{F}$에서 거의 온도와 무관하다.
2. $T/T_\mathrm{F}$
3. $\chi_\mathrm{P} \propto n/\varepsilon_\mathrm{F} \propto n^{1/3}$: $(1.40/2.65)^{1/3} = 0.81$배

</details>

### ⑨ 백색 왜성과 찬드라세카르 한계

#### 비상대론적 결과 되짚기

양자역학 8 '자유 전자 기체 Ⅱ'에서 고른 밀도의 공으로 본 백색 왜성의 에너지 $E(R) = A/R^2 - C/R$을 최소로 하여 $R \propto M^{-1/3}$, 태양 질량에서 $R \approx 7\times10^6\ \mathrm m$를 얻었다. 그리고 그때 전자의 $v_\mathrm{F}$가 광속에 가까워 계산이 한계에 와 있음을 보았다. 이제 상대론을 넣는다. 별의 질량은 핵자(양성자·중성자)가 맡고 압력은 전자가 맡는다. 전자 하나당 질량을 $\mu_em_\mathrm{u}$로 쓰면($m_\mathrm{u}$는 원자 질량 단위) 헬륨·탄소·산소처럼 양성자와 중성자 수가 같은 원소는 $\mu_e = 2$이다. 이 $\mu_e$는 화학 퍼텐셜이 아니라 관례로 쓰는 '전자당 평균 분자량'이다.

#### 상대론적 축퇴 전자 기체

$T = 0$에서 전자는 운동량 공간의 페르미 구를 채운다. 상태 수는 운동량 공간의 부피로만 정해지므로 $n = p_\mathrm{F}^3/3\pi^2\hbar^3$은 상대론에서도 그대로이다(여기서 $p_\mathrm{F}$는 페르미 운동량이다). 바뀌는 것은 에너지 $\varepsilon = \sqrt{(pc)^2 + (m_ec^2)^2} - m_ec^2$이다. 상대론 효과가 커지는 기준은 $p_\mathrm{F} = m_ec$, 곧

$$
\begin{aligned}
n_\text{상대론} &= \frac{1}{3\pi^2}\left(\frac{m_ec}{\hbar}\right)^3 = 5.9\times10^{35}\ \mathrm{m^{-3}},\\
\rho &= \mu_em_\mathrm{u}n_\text{상대론} = 1.9\times10^9\ \mathrm{kg/m^3}\ \ (\mu_e = 2)
\end{aligned}
$$

이다. 이보다 훨씬 밀도가 높으면 극상대론적 $\varepsilon \approx pc$이고, ④의 $g \propto \varepsilon^2$에서

$$
\begin{aligned}
\varepsilon_\mathrm{F} &= \hbar c(3\pi^2n)^{1/3},\qquad
U_0 = \frac34N\varepsilon_\mathrm{F},\\
p_0 &= \frac{U_0}{3V} = \frac{\hbar c}{4}(3\pi^2)^{1/3}\,n^{4/3}
\end{aligned}
$$

이다. 압력이 비상대론의 $n^{5/3}$보다 **느리게** $n^{4/3}$으로 커진다. 입자의 속력이 $c$에서 더 커지지 못하니, 눌러서 운동량을 키워도 압력이 예전만큼 빨리 늘지 않는 것이다.

#### 크기 맞추기 — 왜 질량에 상한이 생기는가

별이 버티려면 중심 압력이 위에 쌓인 무게를 받쳐야 한다. 정역학 평형 $dp/dr = -Gm(r)\rho/r^2$의 크기를 어림하면 $p_c \sim GM^2/R^4$이다. 한편 $n \sim M/(\mu_em_\mathrm{u}R^3)$이다.

- 비상대론: $p \propto n^{5/3} \propto M^{5/3}/R^5$을 $GM^2/R^4$과 같게 두면 $R \propto M^{-1/3}$. 무거울수록 작아지지만 언제나 해가 있다.
- 극상대론: $p \propto n^{4/3} \propto M^{4/3}/R^4$. 양변이 **똑같이 $R^{-4}$** 이라 $R$이 지워지고, 균형은 특정한 질량 하나에서만 가능하다.

에너지로 보아도 같다. 극상대론 전자의 에너지와 중력 에너지가 둘 다 $1/R$에 비례하므로(고른 밀도의 공으로 어림)

$$
\begin{aligned}
E(R) &= \frac{1}{R}\left[\frac34\hbar c\left(\frac{9\pi}{4}\right)^{1/3}N^{4/3} - \frac35GM^2\right],\\
N &= \frac{M}{\mu_em_\mathrm{u}}
\end{aligned}
$$

이다. 대괄호가 양수이면(가벼운 별) 별은 팽창해 밀도가 낮아지고, 전자가 비상대론 영역으로 돌아가 $1/R^2$ 항이 되살아나며 평형을 찾는다. 대괄호가 음수이면(무거운 별) $R$을 줄일수록 에너지가 끝없이 내려가므로 **무너진다.** 경계의 질량이 **찬드라세카르 한계(Chandrasekhar limit)** 이다. 찬드라세카르(Chandrasekhar)가 1930년대 초에 계산했다.

#### 정확한 계수 — 렌–엠든 방정식

고른 밀도는 거친 가정이다. 압력이 $p = Kn^{1 + 1/\nu}$ 꼴(폴리트로프)이면 정역학 평형과 질량 연속 방정식이 무차원 **렌–엠든(Lane–Emden) 방정식** 하나로 묶이고, 극상대론은 $\nu = 3$, 비상대론은 $\nu = \tfrac32$이다. $\nu = 3$의 해를 수치로 구하면(탐구 활동 B) 질량이 하나로 정해지고

$$
\begin{aligned}
M_\mathrm{Ch} &= \frac{\sqrt{3\pi}}{2}\,\omega_3\left(\frac{\hbar c}{G}\right)^{3/2}\frac{1}{(\mu_em_\mathrm{u})^2}\\
&\approx \boxed{\;\frac{5.83}{\mu_e^2}\,M_\odot\;}\qquad(\omega_3 = 2.018)
\end{aligned}
$$

이다. $\mu_e = 2$이면 $M_\mathrm{Ch} \approx 1.46\,M_\odot$ ($M_\odot$는 태양 질량 $1.989\times10^{30}\ \mathrm{kg}$)이다. 전자–이온의 쿨롱 상호작용과 일반 상대론의 보정을 넣으면 조금 작아지므로 흔히 **약 $1.4\,M_\odot$** 라 인용한다. 이 질량이 플랑크 상수, 광속, 중력 상수, 핵자 질량만으로 정해진다는 점이 놀랍다. $(\hbar c/G)^{3/2}/m_\mathrm{u}^2 \approx 1.9\,M_\odot$가 '별의 질량 눈금'이다.

중간 밀도까지 정확한 상태 방정식으로 풀면 질량–반지름 관계가 이어진다. 가벼운 쪽은 $R \propto M^{-1/3}$을 따르고, $M_\mathrm{Ch}$에 다가가면 반지름이 0으로 떨어진다. 이 곡선에서 $0.6\,M_\odot$이면 $R \approx 8800\ \mathrm{km}$, $1.0\,M_\odot$이면 $R \approx 5700\ \mathrm{km}$이다(탐구 활동 B).

<!-- 그림 요청: 백색 왜성의 질량–반지름 관계. 가로축 M/M_⊙ (0~1.6), 세로축 R (km, 0~20000). 실선: 상대론적 축퇴 전자 상태 방정식(μ_e = 2)으로 푼 곡선, 확인용 점 (0.11, 18300), (0.51, 9700), (0.6, 8800), (1.0, 5700), (1.10, 5000), (1.39, 2100), (1.45, 680), M = 1.456 에서 R → 0. 점선: 비상대론 렌–엠든 곡선 R = 8880 km × (M/M_⊙)^(−1/3). M = 1.46 에 세로 점선 'M_Ch'. 시리우스 B 위치(약 1.0 M_⊙, 약 5800 km)에 별표. -->

<!-- 시뮬레이션 요청: 백색 왜성의 질량–반지름 관계 탐구기(2D). 조작 변수: 중심 밀도(또는 중심의 p_F/m_ec, 0.1~100, 로그 눈금), μ_e(2.0 / 2.15 철), 상태 방정식 선택(비상대론 / 극상대론 / 정확한 상대론). 보여 줄 것: 별 내부의 밀도·압력 분포(반지름 함수), 현재 별의 (M, R) 점이 질량–반지름 곡선 위를 움직이는 모습, 중심 밀도를 높이면 M 이 M_Ch 로 포화되는 것. 옆에 '전자 에너지 ∝ 1/R² 또는 1/R'과 '중력 ∝ −1/R'의 E(R) 그래프를 같이 띄워, 질량이 M_Ch 를 넘으면 극소가 사라지는 것을 보인다. -->

#### 예제 10 — 시리우스 B는 상대론적인가

시리우스 B는 질량 약 $1.0\,M_\odot$, 반지름 약 $5.8\times10^6\ \mathrm m$이다. $\mu_e = 2$로 (1) 평균 밀도와 전자 수 밀도, (2) $p_\mathrm{F}/m_ec$를 구하고, (3) 비상대론 렌–엠든 결과($8.9\times10^6\ \mathrm m$)와 정확한 상태 방정식 결과($5.7\times10^6\ \mathrm m$) 가운데 어느 것이 관측과 맞는지 판정하시오.

**풀이**
(1) $\bar\rho = M/\tfrac43\pi R^3 = 2.4\times10^9\ \mathrm{kg/m^3}$, $n_e = \bar\rho/2m_\mathrm{u} = 7.3\times10^{35}\ \mathrm{m^{-3}}$
(2) $p_\mathrm{F} = \hbar(3\pi^2n_e)^{1/3}$이므로 $p_\mathrm{F}/m_ec = 1.08$ (중심은 이보다 더 크다)
(3) 평균에서도 $p_\mathrm{F} \approx m_ec$로 상대론 영역이다. 비상대론 결과는 반지름을 50 % 넘게 크게 주고, 상대론을 넣은 결과는 관측과 몇 % 안에서 맞는다.

**점검** 평균 밀도가 앞의 기준 $1.9\times10^9\ \mathrm{kg/m^3}$을 넘는다. 시리우스 B 정도면 이미 찬드라세카르 한계 쪽으로 반쯤 기운 별이다. 이렇게 무거운 백색 왜성이 작다는 관측은 양자 통계가 별의 구조를 정한다는 직접 증거이다.

#### 예제 11 — 고른 밀도 어림과 정확한 계수

(1) 위 $E(R)$의 대괄호가 0이 되는 질량을 $\mu_e = 2$로 구하고, (2) 렌–엠든 결과 $1.46\,M_\odot$와 비교하시오.

**풀이**
(1) $\tfrac34\hbar c(9\pi/4)^{1/3}N^{4/3} = \tfrac35G\mu_e^2m_\mathrm{u}^2N^2$에서

$$
N^{2/3} = \frac54\left(\frac{9\pi}{4}\right)^{1/3}\frac{\hbar c}{G\mu_e^2m_\mathrm{u}^2}
$$

수치를 넣으면 $N = 1.05\times10^{57}$, $M = \mu_em_\mathrm{u}N = 3.47\times10^{30}\ \mathrm{kg} = 1.75\,M_\odot$
(2) 고른 밀도 어림이 20 % 정도 크다.

**점검** 실제 별은 가운데가 진해서 같은 질량에서 중력 에너지가 더 크고, 그만큼 한계가 낮아진다. 그래도 거친 어림이 $(\hbar c/G)^{3/2}/(\mu_em_\mathrm{u})^2$라는 질량 눈금과 그 앞의 계수 크기(1 정도)를 바르게 준다. 차원과 크기를 먼저 잡고 계수는 정밀 계산에 맡기는 것이 물리학의 순서이다.

#### ✔ 바로 확인

1. (O/X) 극상대론적 축퇴 전자 기체의 압력은 $n^{5/3}$에 비례한다.
2. 빈칸: 찬드라세카르 한계는 $\mu_e^{(\quad)}$에 비례한다.
3. 가벼운 백색 왜성의 질량이 $\tfrac18$이 되면 반지름은 몇 배가 되는가?

<details>
<summary>정답</summary>

1. X — $n^{4/3}$이다.
2. $-2$
3. 2배 — $R \propto M^{-1/3}$

</details>

### ⑩ 중성자별 — 전자가 사라지고 중성자가 버틴다

#### 전자 포획과 중성자화

찬드라세카르 한계를 넘은 별의 핵이 무너지면 밀도가 계속 오른다. 전자의 페르미 에너지가 커지면 반응

$$
\mathrm{e}^- + \mathrm{p} \;\to\; \mathrm{n} + \nu_e
$$

이 에너지적으로 가능해진다. 자유 양성자라면 전자의 전체 에너지(정지 에너지 포함)가 $(m_n - m_p)c^2 = 1.293\ \mathrm{MeV}$를 넘을 때이다. 중성자가 다시 베타 붕괴하려 해도 그 전자가 들어갈 빈 준위가 페르미 바다 아래에는 없다. 파울리 원리가 붕괴를 막는 것이다. 이렇게 물질이 대부분 중성자로 바뀌고, 이번에는 **중성자의 축퇴 압력**이 중력을 버틴다. 중성자 하나가 질량과 압력을 함께 맡으므로 ⑨의 식에서 $m_e \to m_n$, $\mu_em_\mathrm{u} \to m_n$으로 바꾸면 된다. 같은 질량이면 반지름은 대략 $(m_e/m_n)\times2^{5/3} \approx 1/600$배로 줄어(양자역학 8 문제 18)(압력을 맡는 입자가 1840배 무겁고, 전자당 질량 $2m_\mathrm{u}$가 중성자당 $m_n$으로 바뀐다), 수천 km가 십여 km가 된다.

#### 예제 12 — 1.4 태양 질량 중성자별: 비상대론 어림은 어디까지 믿을 만한가

양자역학 8 문제 18에서는 백색 왜성 식에서 $m_e \to m_n$, $M/2m_p \to M/m_n$으로 바꾸어, 질량 $1.4\,M_\odot$ ($2.78\times10^{30}\ \mathrm{kg}$)인 비상대론적 축퇴 중성자 기체의 고른 공이 반지름 약 $11\ \mathrm{km}$, 중성자 수 밀도 약 $3.0\times10^{44}\ \mathrm{m^{-3}}$ (원자핵 밀도의 약 2배)임을 얻었다. 이 별에 대해 (1) 중성자의 $\varepsilon_\mathrm{F}$와 입자 하나의 평균 운동 에너지, (2) 같은 $p_\mathrm{F}$에서 상대론적으로 계산한 페르미 면의 운동 에너지 $\sqrt{(p_\mathrm{F}c)^2 + (m_nc^2)^2} - m_nc^2$를 구해 (1)과 비교하고, (3) 표면에서 $GM/Rc^2$을 구하시오. (4) ⑨의 $M_\mathrm{Ch}$ 식에서 $\mu_em_\mathrm{u} \to m_n$으로 바꾼 '중성자의 찬드라세카르 질량'은 얼마인가?

**풀이**
(1) $\varepsilon_\mathrm{F} = \dfrac{\hbar^2}{2m_n}(3\pi^2n)^{2/3} = 88\ \mathrm{MeV}$, 평균 운동 에너지 $\tfrac35\varepsilon_\mathrm{F} = 53\ \mathrm{MeV}$
(2) $p_\mathrm{F}c = \hbar c(3\pi^2n)^{1/3} = 407\ \mathrm{MeV}$, $m_nc^2 = 940\ \mathrm{MeV}$이므로 $\sqrt{407^2 + 940^2} - 940 = 84\ \mathrm{MeV}$. 비상대론 값보다 4 % 남짓 작다($v_\mathrm{F}/c$는 0.43 대신 0.40).
(3) $GM/Rc^2 = 0.19$
(4) $5.83\,(m_\mathrm{u}/m_n)^2\,M_\odot \approx 5.7\,M_\odot$

**점검** 관측으로 어림한 중성자별의 반지름(약 10~13 km)과 자릿수가 맞고, 특수 상대론 보정은 수 % 수준이다. 그러나 이 어림은 두 가지 큰 것을 빠뜨렸다. $GM/Rc^2 \approx 0.2$라 일반 상대론이 필요하고, 핵자 사이의 강한 핵력이 압력을 크게 바꾼다. (4)의 $5.7\,M_\odot$는 뉴턴 중력의 값일 뿐이다. 일반 상대론에서는 압력도 중력의 원천이 되므로, 핵력 없는 이상 중성자 기체의 최대 질량은 약 $0.7\,M_\odot$(오펜하이머–볼코프 한계)로 크게 내려간다. 그런데 관측된 가장 무거운 중성자별은 약 $2\,M_\odot$이다. 핵력의 반발이 상태 방정식을 단단하게 만든다는 뜻이다.

<!-- 그림 요청: 축퇴 천체의 크기 비교 도식(눈금 표시). 왼쪽부터 지구(반지름 6400 km), 백색 왜성(1.0 M_⊙, 약 5700 km, '전자 축퇴 압력'), 중성자별(1.4 M_⊙, 약 12 km, '중성자 축퇴 압력 + 핵력')을 같은 축척으로 그리면 중성자별이 점이 되므로, 중성자별 옆에 확대 상자를 두고 서울 시내 지도 크기(약 20 km)와 비교한다. 각 천체 아래에 평균 밀도(5.5×10³, 약 2×10⁹, 약 5×10¹⁷ kg/m³)를 적는다. -->

#### ✔ 바로 확인

1. (O/X) 중성자별 속에서 중성자가 베타 붕괴하지 않는 것은 붕괴로 나올 전자가 들어갈 빈 준위가 없기 때문이다.
2. 빈칸: 같은 질량이면 비상대론적 축퇴 천체의 반지름은 압력을 맡은 입자의 질량에 (    )한다.
3. 예제 5 (다)의 핵 속 중성자($\varepsilon_\mathrm{F} = 36.9\ \mathrm{MeV}$)에서 중성자 하나의 평균 운동 에너지는 몇 MeV인가?

<details>
<summary>정답</summary>

1. O — 파울리 차단이다.
2. 반비례 — $R \propto \hbar^2/(Gm\,\cdots)$, 압력을 맡는 입자 질량 $m$에 반비례
3. $\tfrac35\times36.9 = 22\ \mathrm{MeV}$

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 페르미 에너지와 화학 퍼텐셜은 언제나 같은 양이다 | $\varepsilon_\mathrm{F}$는 $T = 0$의 $\mu$로 정의한 상수이다 | $\mu(T)$는 온도에 따라 변한다(3차원에서 $T^2$로 조금 내려가고, $T \gtrsim T_\mathrm{F}$에서는 음수). 금속에서는 차이가 $10^{-4}$ 정도라 섞어 쓸 뿐이다 |
| 페르미–디랙 분포는 입자가 에너지 $\varepsilon$를 가질 확률이다 | $\bar n(\varepsilon)$는 에너지 $\varepsilon$인 **준위 하나**의 평균 채움수이다 | 에너지 분포는 $g(\varepsilon)\bar n(\varepsilon)$이다. 상태 밀도를 곱하지 않으면 입자 수와 에너지를 틀린다 |
| 금속의 모든 전도 전자가 온도를 올리면 열 에너지를 받는다 | 깊은 준위의 전자는 위 준위가 차 있어 들뜰 수 없다 | 페르미 면 근처 폭 $k_\mathrm{B}T$의 전자만 참여한다. 그래서 $C_V \propto T/T_\mathrm{F}$이고 상온에서 고전값의 1 % 남짓이다 |
| 축퇴 압력은 전자끼리의 전기적 반발이 만든다 | 상호작용이 없는 이상 기체에서도 생긴다 | 파울리 원리 때문에 높은 운동량 상태를 채워야 해서 생기는 운동 에너지의 압력이다. 온도가 0이어도 남는다 |
| 보스–아인슈타인 분포에서는 $\mu$가 아무 값이나 될 수 있다 | $\mu > \varepsilon_0$이면 $\bar n < 0$인 준위가 생긴다 | 보손은 $\mu < \varepsilon_0$이어야 한다. 페르미온에는 이런 제약이 없다 |
| 밀도만 높으면 언제나 양자 기체이다 | 판정 기준은 $n/n_Q$로, 온도와 질량이 함께 들어간다 | 태양 중심은 밀도가 물의 150배쯤이지만 뜨거워서 약하게만 축퇴되어 있고, 반도체 전자는 묽어서 고전적이다 |
| 백색 왜성은 무거울수록 크다 | 보통의 별·행성과 반대이다 | 축퇴 압력을 키우려면 밀도를 올려야 하므로 $R \propto M^{-1/3}$, 그리고 $M_\mathrm{Ch}$에서 $R \to 0$ |
| 전자 열용량의 조머펠트 계수 $\gamma$와 비열비 $\gamma$는 관련된 양이다 | 같은 글자를 쓸 뿐이다 | 조머펠트 계수는 $C_V = \gamma T$의 계수(단위 $\mathrm{J/(mol\cdot K^2)}$), 비열비는 $C_p/C_V$(단위 없음)이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 이상 페르미 기체가 상호작용하는 실제 계에서 어떻게 살아남고 어디서 무너지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 고급 통계역학·다체 이론 | 제2 양자화로 쓴 큰 바른틀, 그린 함수와 온도 그린 함수, 란다우 페르미 액체 이론 |
| 응집 물질 물리 | 무거운 페르미온 화합물, 금속–절연체 전이, 초전도(쿠퍼 쌍)와 페르미 면의 불안정성 |
| 원자·분자·광 물리 | 차가운 원자 페르미 기체, 페시바흐 공명으로 조절하는 상호작용, BEC–BCS 건넘 |
| 천체 물리 | 백색 왜성의 냉각과 결정화, 중성자별 상태 방정식, 중력파로 재는 조석 변형 |
| 핵물리 | 핵물질의 상태 방정식, 핵의 페르미 기체 모형과 대칭 에너지 |

### 맛보기 ① 란다우 페르미 액체 — 상호작용해도 $C_V \propto T$인 까닭

액체 헬륨-3에서 원자끼리의 상호작용 에너지는 $k_\mathrm{B}T_\mathrm{F}$와 비슷하게 크다. 그런데도 1 K 아래에서 열용량은 $T$에 비례하고 감수율은 온도에 무관하다. 란다우(Landau)는 상호작용을 천천히 켜면 페르미 면 근처의 들뜬 상태가 '옷을 입은 입자', 곧 **준입자**로 하나씩 이어진다고 보았다. 준입자는 유효 질량 $m^*$를 갖고, 페르미 면에 가까울수록 수명이 $1/(\varepsilon - \mu)^2$로 길어져 잘 정의된다. 그래서 이 단원의 식이 $m \to m^*$로 바뀌어 그대로 살아남는다. 열용량은 $m^*$를, 파울리 감수율은 $m^*$와 스핀 상호작용 인자를 함께 재므로, 둘의 비(윌슨 비)가 상호작용의 세기를 알려 준다. 헬륨-3에서 $m^*/m$은 압력에 따라 약 3~6이다.

### 맛보기 ② 차가운 원자 페르미 기체와 중성자별

리튬-6이나 칼륨-40 원자를 레이저와 자기장으로 가두어 $T/T_\mathrm{F} \approx 0.1$까지 식히면, 이 단원의 이상 페르미 기체를 실험실에서 그대로 볼 수 있다. 자기장으로 원자 사이 산란 길이를 조절하면(페시바흐 공명) 상호작용을 0에서 '가능한 가장 센' 값(유니터리 극한)까지 바꿀 수 있는데, 유니터리 극한의 기체는 남은 길이 눈금이 $k_\mathrm{F}^{-1}$뿐이라 에너지가 $\xi\cdot\tfrac35N\varepsilon_\mathrm{F}$ ($\xi \approx 0.37$, 베르치 매개변수) 꼴이 된다. 중성자별 바깥 껍질의 묽은 중성자 물질도 산란 길이가 매우 커서 이 극한에 가깝다. 온도가 수백 nK인 원자 구름이 페르미 온도 약 $10^{11}$ K의 별 속 물질을 흉내 내는 것이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 페르미 기체 | 이상 기체, 자유 입자 상태 밀도 | 준입자와 페르미 액체, 띠 구조와 실제 페르미 면 |
| 유한 온도 | 조머펠트 전개의 $T^2$ 항 | 비페르미 액체($C/T \propto \ln T$), 양자 임계점 |
| 자성 | 파울리 감수율 | 스토너 강자성, 스핀 요동, 윌슨 비 |
| 축퇴 별 | 고른 공·폴리트로프, 찬드라세카르 한계 | 일반 상대론의 TOV 방정식, 핵력을 넣은 상태 방정식, 초유체 중성자 |
| 실험 | 저온 열용량의 $\gamma$ | 양자 진동(드하스–판알펜)으로 페르미 면 지도 그리기, 원자 기체 영상 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 저온 열용량 측정 — 페르미 면을 '무게'로 재기

- **원리** $C/T = \gamma + AT^2$을 $T^2$에 대해 그리면 절편이 $\gamma \propto g(\varepsilon_\mathrm{F}) \propto m^*$, 기울기가 격자의 디바이 몫이다. 상태 밀도를 재는 가장 직접적인 방법이다.
- **어디에 쓰이나** 희토류·악티늄족 화합물 가운데 $\gamma$가 보통 금속의 수백~수천 배에 이르는 '무거운 페르미온' 물질이 이렇게 발견되었다. 새 초전도체와 양자 물질 연구에서 시료를 받으면 가장 먼저 하는 측정 가운데 하나이다.

### 사례 2. 백색 왜성 우주 연대학

- **원리** 백색 왜성은 핵융합 없이 남은 열을 내보내며 식는다. 열을 지닌 것은 주로 이온이고(전자는 축퇴되어 열용량이 작다), 열을 표면까지 잘 나르는 것은 축퇴 전자이다. 냉각 이론으로 광도에서 나이를 읽는다.
- **어디에 쓰이나** 가장 어두운(가장 오래 식은) 백색 왜성의 광도로 우리 은하 원반과 구상 성단의 나이를 어림한다. 내부가 결정화하며 내놓는 숨은열이 냉각을 늦추는 효과가 위성 관측 자료에서 확인되었다.

### 사례 3. 중성자별과 중력파 — 핵물질의 상태 방정식 재기

- **원리** 중성자별의 반지름과 최대 질량은 핵밀도 근처 물질의 압력–밀도 관계로 정해진다(⑩).
- **어디에 쓰이나** 1967년 전파 펄서가 발견되어 중성자별이 실제로 있음이 밝혀졌다. 2017년에는 두 중성자별의 충돌이 중력파와 빛으로 함께 관측되어, 충돌 직전 별이 조석으로 얼마나 찌그러지는지에서 반지름과 상태 방정식을 제한하게 되었다. 무거운 원소(금, 백금 등)의 일부가 이런 충돌에서 만들어진다는 증거도 얻었다.

### 사례 4. 2차원 전자 기체 소자

- **원리** 반도체 이종 접합의 2차원 전자 기체는 상태 밀도가 상수이고 $\varepsilon_\mathrm{F}$가 수~수십 meV이다(예제 4, 8). 게이트 전압으로 밀도와 $\varepsilon_\mathrm{F}$를 직접 조절할 수 있다.
- **어디에 쓰이나** 고주파 저잡음 트랜지스터(HEMT)는 이 전자 기체의 높은 이동도를 써서 위성 통신·전파 망원경 수신기에 들어간다. 극저온에서는 양자 홀 효과로 전기 저항의 표준을 만든다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 응집 물질 실험 물리학자 | 저온 열용량·자화율 측정, 새 양자 물질의 전자 상태 연구 | 물리학과, 재료공학과 |
| 반도체 소자 연구원 | 2차원 전자 기체·고이동도 트랜지스터 설계 | 전자공학과, 물리학과 |
| 천체 물리학자 | 백색 왜성·중성자별 모형, 중력파 자료 해석 | 천문학과, 물리학과 |
| 원자 물리 실험가 | 차가운 원자 페르미 기체로 다체 문제 시늉내기 | 물리학과, 광학공학 |
| 핵물리 연구원 | 핵물질 상태 방정식, 중이온 충돌 실험 | 물리학과, 원자핵공학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 페르미 기체의 $\mu(T)$와 $C_V(T)$를 수치로 풀고 조머펠트 전개와 맞대기

**목표** 3차원 이상 페르미 기체에서 입자 수 조건을 수치로 풀어 $\mu(T)$와 $C_V(T)$를 $T/T_\mathrm{F} = 0.02$부터 1까지 구하고, 조머펠트 전개가 어느 온도까지 믿을 만한지 확인한다.

**준비물** python(numpy, scipy)이 있는 컴퓨터

**과정**
1. 단위를 $\varepsilon_\mathrm{F} = 1$, $k_\mathrm{B}T = t$로 잡는다. $g \propto \sqrt\varepsilon$이면 $T = 0$에서 $\int_0^1\sqrt\varepsilon\,d\varepsilon = 2/3$이므로, 각 $t$에서 $\int_0^\infty\sqrt\varepsilon\,\bar n\,d\varepsilon = 2/3$을 만족하는 $\mu$를 찾는다.
2. 그 $\mu$로 입자당 에너지 $U/N\varepsilon_\mathrm{F}$를 계산하고, $t$를 조금 바꾼 두 값의 차로 $C_V/Nk_\mathrm{B}$를 얻는다.

```python
import numpy as np
from scipy.integrate import quad
from scipy.optimize import brentq
fd = lambda x: 0.5*(1 - np.tanh(x/2))          # 넘침 없는 1/(e^x+1)
def N_of(mu, t):
    top = max(mu, 0) + 40*t
    return quad(lambda e: np.sqrt(e)*fd((e-mu)/t), 0, top, limit=200)[0]
def U_of(mu, t):
    top = max(mu, 0) + 40*t
    return quad(lambda e: e**1.5*fd((e-mu)/t), 0, top, limit=200)[0]/(2/3)
mu_of = lambda t: brentq(lambda m: N_of(m, t) - 2/3, -10, 2)
for t in [0.02, 0.05, 0.1, 0.2, 0.5, 1.0]:
    h = 1e-3*t
    C = (U_of(mu_of(t+h), t+h) - U_of(mu_of(t-h), t-h))/(2*h)
    print(t, mu_of(t), 1 - np.pi**2/12*t**2, C, np.pi**2/2*t)
```

**결과 기록**

| $T/T_\mathrm{F}$ | $\mu/\varepsilon_\mathrm{F}$ (수치) | $1 - \frac{\pi^2}{12}(T/T_\mathrm{F})^2$ | $C_V/Nk_\mathrm{B}$ (수치) | $\frac{\pi^2}{2}T/T_\mathrm{F}$ |
|---|---|---|---|---|
| 0.02 | | | | |
| 0.1 | | | | |
| 0.2 | | | | |
| 0.5 | | | | |
| 1.0 | | | | |

**생각해 보기**
1. $\mu$의 조머펠트 식과 수치의 차이가 1 %를 넘는 온도와, $C_V$의 차이가 5 %를 넘는 온도를 각각 찾자. 왜 $C_V$가 먼저 어긋나는가? (힌트: $C_V$의 다음 항은 $T^3$이다.)
2. $T/T_\mathrm{F} = 1$에서 $\mu$가 거의 0이 되는 것을 ③의 고전 극한 식 $k_\mathrm{B}T\ln(n/g_sn_Q)$와 STEP 3 ⑤의 $n/g_sn_Q = \frac{4}{3\sqrt\pi}(T_\mathrm{F}/T)^{3/2}$로 설명해 보자.
3. 나트륨의 상온은 $T/T_\mathrm{F}$가 얼마인가? 표의 어느 줄보다도 왼쪽이라는 것이 금속 전자에 조머펠트 전개를 마음 놓고 쓰는 근거임을 확인하자.

<!-- 시뮬레이션 요청: 세 통계 비교기(2D). 조작 변수: 온도 k_BT/ε₀ (0.01~3), 화학 퍼텐셜 μ/ε₀ (−3~2, 보손은 μ < 0 에서만 허용되게 자동 제한), 상태 밀도 차원 d = 1, 2, 3 선택, '입자 수 고정' 체크 상자(켜면 온도를 바꿀 때 μ 가 자동으로 다시 계산되어 g(ε)n̄(ε) 의 넓이가 일정하게 유지됨). 위 칸: n̄_FD, n̄_BE, 볼츠만 e^(−β(ε−μ)) 세 곡선을 같은 축(가로 ε/ε₀ 0~5)에 그림. 아래 칸: 선택한 분포 하나의 g(ε)n̄(ε) 를 칠한 넓이로 보이고, 숫자로 N, U/N, μ 를 표시. 낮은 온도에서 FD 가 계단으로, 높은 온도에서 셋이 겹치는 것, 2차원에서 μ(T) 가 거의 평평하다가 T ≈ T_F 근처에서 떨어지는 것을 볼 수 있게 한다. -->

### 활동 B. (계산 실습) 상대론적 축퇴 전자로 백색 왜성의 질량–반지름 곡선 그리기

**목표** 정확한 상대론적 축퇴 전자 기체의 상태 방정식으로 정역학 평형을 적분해 백색 왜성의 질량–반지름 관계를 얻고, 중심 밀도를 높여도 질량이 찬드라세카르 한계에서 멈추는 것을 확인한다.

**준비물** python(numpy, scipy)이 있는 컴퓨터

**과정**
1. 페르미 운동량을 $x = p_\mathrm{F}/m_ec$로 쓰면 $n = x^3/(3\pi^2\lambda_\mathrm{C}^3)$ ($\lambda_\mathrm{C} = \hbar/m_ec$)이고, $T = 0$의 압력은 $dp/dx = \dfrac{m_ec^2}{3\pi^2\lambda_\mathrm{C}^3}\dfrac{x^4}{\sqrt{1 + x^2}}$를 만족한다(입자 하나가 상태 방정식에 보태는 몫 $\tfrac13pv$를 페르미 구에서 더한 것).
2. 중심에서 $x = x_c$로 시작해 $dp/dr = -Gm\rho/r^2$, $dm/dr = 4\pi r^2\rho$ ($\rho = \mu_em_\mathrm{u}n$)를 $x$가 0이 될 때까지 적분한다.

```python
import numpy as np
from scipy.integrate import solve_ivp
hb, c, G, me, u, Msun, mue = 1.055e-34, 2.998e8, 6.674e-11, 9.109e-31, 1.661e-27, 1.989e30, 2.0
lam = hb/(me*c); n0 = 1/(3*np.pi**2*lam**3); A = me*c**2*n0
def rhs(r, y):
    x, m = y
    rho = mue*u*n0*max(x, 0)**3
    return [-G*m*rho/r**2/(A*x**4/np.sqrt(1 + x*x)), 4*np.pi*r**2*rho]
def star(xc):
    surf = lambda r, y: y[0] - 1e-4; surf.terminal = True
    s = solve_ivp(rhs, [1.0, 1e8], [xc, 0.0], events=surf, rtol=1e-8, atol=[1e-10, 1e10])
    return s.t[-1]/1e3, s.y[1, -1]/Msun          # 반지름(km), 질량(태양 질량)
for xc in [0.1, 0.3, 1, 3, 10, 30, 100]:
    print(xc, star(xc))
```

**결과 기록**

| $x_c$ | 0.1 | 0.3 | 1 | 3 | 10 | 30 | 100 |
|---|---|---|---|---|---|---|---|
| $R$ (km) | | | | | | | |
| $M/M_\odot$ | | | | | | | |

**생각해 보기**
1. $x_c \ll 1$인 두 점으로 $\log R$–$\log M$의 기울기를 구해 $-1/3$에 가까운지 보자.
2. $x_c$를 키울 때 $M$이 다가가는 값을 ⑨의 $5.83/\mu_e^2\,M_\odot$와 비교하자.
3. `mue = 56/26`(철 핵)으로 바꾸면 한계 질량은 어떻게 되는가? 백색 왜성 대부분이 탄소·산소로 되어 있다는 것과 함께 생각해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 어떤 금속에서 화학 퍼텐셜보다 $3k_\mathrm{B}T$ 위에 있는 준위와 $3k_\mathrm{B}T$ 아래에 있는 준위가 전자로 차 있을 확률을 각각 구하시오. 두 값의 합은 얼마이고, 그 까닭은?

<details>
<summary>정답 및 해설</summary>

**정답** 0.0474, 0.9526, 합 1

$1/(e^3 + 1) = 0.0474$, $1/(e^{-3} + 1) = 0.9526$. 페르미–디랙 분포는 $\mu$에 대해 $\bar n(\mu + \delta) = 1 - \bar n(\mu - \delta)$의 대칭을 가지므로 합이 정확히 1이다. 위 준위의 '찬 확률'과 아래 준위의 '빈 확률'(양공이 있을 확률)이 같다.

</details>

**2.** 옳으면 O, 틀리면 X를 쓰시오.
(1) 페르미온 준위의 채움수 분산은 $\bar n = \tfrac12$일 때 가장 크다.
(2) $n/g_sn_Q \ll 1$이면 페르미 기체와 보스 기체의 압력은 같은 밀도·온도의 고전 기체와 거의 같다.
(3) 3차원 자유 전자 기체의 $T = 0$ 축퇴 압력은 $\tfrac23$ 곱하기 에너지 밀도이다.
(4) 전자 열용량은 $T \to 0$에서 $T^3$에 비례해 사라진다.

<details>
<summary>정답 및 해설</summary>

**정답** (1) O (2) O (3) O (4) X

(1) $\bar n(1 - \bar n)$의 최댓값은 $\bar n = \tfrac12$에서 $\tfrac14$. (2) 양자 보정이 $\pm(n/g_sn_Q)/2^{5/2}$로 작다. (3) $pV = \tfrac23U$. (4) 전자 열용량은 $\gamma T$로 $T$에 비례한다. $T^3$은 격자(디바이)의 몫이다.

</details>

**3.** 알루미늄은 원자당 전도 전자 3개를 내놓고 자유 전자 모형의 페르미 에너지는 11.7 eV이다. 원자 하나당, 단위 에너지(eV)당 페르미 에너지에서의 상태 수 $g(\varepsilon_\mathrm{F})$를 구하시오(스핀 포함).

<details>
<summary>정답 및 해설</summary>

**정답** 약 $0.385\ \mathrm{eV^{-1}}$ (원자당)

$g(\varepsilon_\mathrm{F}) = 3N/2\varepsilon_\mathrm{F}$이고 원자당 $N = 3$이므로 $3\times3/(2\times11.7\ \mathrm{eV}) = 0.385\ \mathrm{eV^{-1}}$. 이 값 하나가 전자 열용량과 파울리 감수율을 함께 정한다.

</details>

**4.** 예제 4의 GaAs 2차원 전자 기체($m^* = 0.067m_e$)에서 게이트 전압으로 면 밀도를 $5.0\times10^{15}\ \mathrm{m^{-2}}$로 올렸다. 새 페르미 에너지와 페르미 온도는?

<details>
<summary>정답 및 해설</summary>

**정답** $17.9\ \mathrm{meV}$, $207\ \mathrm K$

2차원 상태 밀도는 상수이므로 $\varepsilon_\mathrm{F} = n_{2\mathrm{D}}\pi\hbar^2/m^*$로 밀도에 정비례한다: $10.7\ \mathrm{meV}\times5.0/3.0 = 17.9\ \mathrm{meV}$, $T_\mathrm{F} = 207\ \mathrm K$. 3차원이었다면 $n^{2/3}$에 비례했을 것이다.

</details>

**5.** 구리의 저온 열용량은 $C = \gamma T + AT^3$으로 나타난다. $\gamma \approx 0.695\ \mathrm{mJ/(mol\cdot K^2)}$, 디바이 온도 약 343 K에서 $A = \dfrac{12\pi^4R}{5\Theta_\mathrm{D}^3}$이다. (1) 10 K에서 두 항을 비교하고, (2) 두 항이 같아지는 온도를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 전자 $6.95\ \mathrm{mJ/(mol\cdot K)}$, 격자 $48\ \mathrm{mJ/(mol\cdot K)}$ (2) 약 3.8 K

$A = 12\pi^4(8.314)/(5\times343^3) = 4.82\times10^{-5}\ \mathrm{J/(mol\cdot K^4)}$. (1) $\gamma T = 6.95\times10^{-3}$, $AT^3 = 4.82\times10^{-2}$. (2) $T^* = \sqrt{\gamma/A} = \sqrt{0.695/0.0482} = 3.8\ \mathrm K$. 이보다 낮은 온도에서는 전자가 열용량을 주도한다. $T^3$ 법칙의 유도는 열·통계물리학 6의 몫이다.

</details>

### 응용

**6.** (1) 보스–아인슈타인 분포에서 평균 채움수가 $\bar n = 10$인 준위의 채움수 표준 편차와 상대 요동을 구하시오. (2) 같은 평균을 갖는 푸아송 분포(고전 입자)의 상대 요동과 비교하고, 그 차이를 '입자가 뭉쳐서 온다'는 말로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sqrt{110} = 10.5$, 1.05 (2) 푸아송은 $1/\sqrt{10} = 0.32$

$\langle(\Delta n)^2\rangle = \bar n(1 + \bar n) = 110$. 고전 분산 $\bar n$에 $\bar n^2$이 더해진 것으로, 보손이 이미 많이 있는 준위로 더 잘 들어가므로(예제 1에서 보손이 같은 준위에 모일 확률이 컸던 것) 채움수가 크게 출렁인다. 열복사의 세기 요동이 이 꼴이다(열·통계물리학 6).

</details>

**7.** 알루미늄($\varepsilon_\mathrm{F} = 11.7\ \mathrm{eV}$, $T_\mathrm{F} = 1.355\times10^5\ \mathrm K$, 원자당 전자 3개)을 녹는점 바로 아래인 900 K로 데웠다. (1) $\mu$가 $\varepsilon_\mathrm{F}$에서 얼마나(상대값과 eV) 내려가는가? (2) 자유 전자 모형의 전자 열용량은 원자 1몰당 얼마인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $3.6\times10^{-5}$, $4.2\times10^{-4}\ \mathrm{eV}$ (2) $0.82\ \mathrm{J/(mol\cdot K)}$

(1) $\frac{\pi^2}{12}(900/1.355\times10^5)^2 = 3.6\times10^{-5}$, 곱하기 11.7 eV. (2) 전자 3몰이므로 $C = \frac{\pi^2}{2}(3R)\frac{T}{T_\mathrm{F}} = 4.935\times24.94\times6.64\times10^{-3} = 0.82\ \mathrm{J/(mol\cdot K)}$. 녹는점 근처에서도 격자 $3R = 24.9$의 3 % 정도이다.

</details>

**8.** 칼륨($n = 1.40\times10^{28}\ \mathrm{m^{-3}}$)과 나트륨($n = 2.65\times10^{28}\ \mathrm{m^{-3}}$)의 자유 전자 파울리 감수율의 비 $\chi_\mathrm{K}/\chi_\mathrm{Na}$와 조머펠트 계수의 비(원자 1몰당) $\gamma_\mathrm{K}/\gamma_\mathrm{Na}$를 구하시오. 두 비가 다른 까닭은?

<details>
<summary>정답 및 해설</summary>

**정답** $\chi$의 비 0.81, $\gamma$의 비 1.53

$\chi_\mathrm{P} = \mu_0\mu_\mathrm{B}^2g(\varepsilon_\mathrm{F})/V \propto n/\varepsilon_\mathrm{F} \propto n^{1/3}$: $(1.40/2.65)^{1/3} = 0.81$. 원자 1몰당 $\gamma \propto g(\varepsilon_\mathrm{F})/N \propto 1/\varepsilon_\mathrm{F} \propto n^{-2/3}$: $(2.65/1.40)^{2/3} = 1.53$. 감수율은 **단위 부피당**, 열용량은 **원자 1몰당**으로 잰 양이라서 같은 $g(\varepsilon_\mathrm{F})$에 다른 정규화가 붙는다.

</details>

**9.** 폭이 아주 좁은 GaAs 양자 선 속 전자는 1차원 자유 기체로 볼 수 있다($m^* = 0.067m_e$, 스핀 2). 선 밀도가 $n_{1\mathrm{D}} = 5.0\times10^7\ \mathrm{m^{-1}}$일 때 $k_\mathrm{F}$, $\varepsilon_\mathrm{F}$, $T_\mathrm{F}$를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $k_\mathrm{F} = 7.85\times10^7\ \mathrm{m^{-1}}$, $\varepsilon_\mathrm{F} = 3.5\ \mathrm{meV}$, $T_\mathrm{F} = 41\ \mathrm K$

1차원에서 $\lvert k\rvert < k_\mathrm{F}$인 상태는 길이 $L$당 $2\times2k_\mathrm{F}L/2\pi$개(스핀 2)이므로 $k_\mathrm{F} = \pi n_{1\mathrm{D}}/2$. $\varepsilon_\mathrm{F} = \hbar^2k_\mathrm{F}^2/2m^* = 5.62\times10^{-22}\ \mathrm J = 3.5\ \mathrm{meV}$.

</details>

### 융합·서술형

**10.** 20세기 초 고전 전자론으로 금속을 설명하던 사람들은 "금속에 자유 전자가 원자당 하나씩 있다면 열용량이 원자당 $\tfrac32k_\mathrm{B}$만큼 커야 하는데 왜 측정되지 않는가?"라는 문제에 부딪혔다. 이 단원의 내용으로 이 수수께끼를 풀어 설명하시오. 상온 구리($T_\mathrm{F} \approx 8.2\times10^4\ \mathrm K$)의 수치를 하나 넣으시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 전자는 페르미온이라 한 준위에 하나씩(스핀까지 둘씩) 채워진다. 금속 전자의 밀도에서는 $T_\mathrm{F}$가 수만 K이므로 상온에서도 분포가 거의 계단이다. 열을 받아 위로 올라가려면 빈 준위가 있어야 하는데, 페르미 에너지보다 훨씬 아래의 전자는 위 준위가 모두 차 있어 움직일 수 없다. 들뜰 수 있는 것은 $\varepsilon_\mathrm{F}$ 근처 폭 $k_\mathrm{B}T$ 안의 전자, 전체의 $T/T_\mathrm{F}$ 정도뿐이다. 조머펠트 전개의 결과 $C_V = \frac{\pi^2}{2}Nk_\mathrm{B}(T/T_\mathrm{F})$에 구리 값을 넣으면 300 K에서 $4.93\times(300/8.2\times10^4) = 0.018$, 곧 원자당 $0.018k_\mathrm{B}$로 고전값 $1.5k_\mathrm{B}$의 약 1.2 %이다. 격자 열용량 $3k_\mathrm{B}$에 묻혀 보이지 않는다.

**채점 포인트** ① 파울리 원리와 페르미–디랙 분포를 근거로 듦 ② $T \ll T_\mathrm{F}$라서 계단에 가깝다는 점 ③ 페르미 면 근처 $T/T_\mathrm{F}$ 비율만 참여한다는 어림 ④ 수치로 1 % 정도임을 보임

</details>

**11.** "백색 왜성은 무거울수록 작고, 어떤 질량을 넘으면 존재할 수 없다." 이 두 문장을 축퇴 압력과 중력의 크기 비교로 설명하시오. 상대론이 어디서 결정적인 구실을 하는지 밝히시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 중심 압력이 받쳐야 할 무게는 $p_c \sim GM^2/R^4$이다. 비상대론적 축퇴 압력은 $n^{5/3} \propto M^{5/3}/R^5$이어서 둘을 같게 두면 $R \propto M^{-1/3}$이다. 무거운 별을 버티려면 압력이 커야 하고 축퇴 압력은 밀도로만 커지므로 별이 작아진다. 밀도가 높아져 $p_\mathrm{F} \gtrsim m_ec$가 되면 전자의 속력이 $c$에 묶여 압력이 $n^{4/3} \propto M^{4/3}/R^4$로 약해진다. 이제 압력과 무게가 똑같이 $R^{-4}$로 변하므로 줄어들어도 압력이 무게를 따라잡지 못한다. 균형은 한 질량에서만 가능하고, 그보다 무거우면 수축할수록 오히려 더 불리해져 무너진다. 이 질량이 찬드라세카르 한계 $\approx 5.83/\mu_e^2\,M_\odot \approx 1.4\,M_\odot$이다.

**채점 포인트** ① $p_c \sim GM^2/R^4$의 어림 ② 비상대론에서 $R \propto M^{-1/3}$ 유도 ③ 상대론에서 $n^{4/3}$이 되어 $R$이 지워지는 논리 ④ 한계 질량과 그 크기

</details>

### 실력 다지기

**12.** 다음은 칼륨의 저온 열용량을 측정했다고 가정한 모의 자료이다.

| $T$ (K) | 0.40 | 0.60 | 0.80 | 1.00 | 1.20 |
|---|---|---|---|---|---|
| $C/T$ ($\mathrm{mJ/(mol\cdot K^2)}$) | 2.50 | 3.00 | 3.75 | 4.64 | 5.80 |

(1) $C/T$를 $T^2$에 대해 그려 직선의 절편 $\gamma$와 기울기 $A$를 구하시오. (2) $A = 12\pi^4R/5\Theta_\mathrm{D}^3$으로 디바이 온도를, (3) 자유 전자 값 $\gamma_\text{자유} = 1.67\ \mathrm{mJ/(mol\cdot K^2)}$와 비교해 열적 유효 질량을 구하시오.

<!-- 그림 요청: 문제 12 의 자료 그래프. 가로축 T² (K², 0~1.6), 세로축 C/T (mJ/(mol·K²), 0~6.5). 다섯 점 (0.16, 2.50), (0.36, 3.00), (0.64, 3.75), (1.00, 4.64), (1.44, 5.80) 만 찍는다. 맞춤 직선과 절편은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\gamma \approx 2.08\ \mathrm{mJ/(mol\cdot K^2)}$, $A \approx 2.58\ \mathrm{mJ/(mol\cdot K^4)}$ (2) 약 91 K (3) $m^*_\text{열}/m_e \approx 1.25$

(1) $T^2 = 0.16, 0.36, 0.64, 1.00, 1.44$에 대해 최소 제곱 맞춤을 하면 기울기 2.576, 절편 2.084이다. (2) $\Theta_\mathrm{D} = (12\pi^4R/5A)^{1/3} = (1943.8/2.576\times10^{-3})^{1/3} = 91\ \mathrm K$. (3) $2.08/1.67 = 1.25$. 알칼리 금속이 자유 전자 모형에 가깝다는 것을 보여 준다.

</details>

**13.** 2.0 K, 10 kPa의 헬륨-3 기체(원자는 핵스핀 $\tfrac12$의 페르미온, $g_s = 2$, 질량 $3.016\ \mathrm u$)를 이상 양자 기체로 볼 때 (1) $n/g_sn_Q$, (2) 압력이 같은 $n$, $T$의 고전 기체보다 몇 % 큰가를 구하시오. (3) 실제 헬륨-3 기체에는 원자 사이 끌림도 있다. 측정한 압력과 이 계산을 비교할 때 무엇을 조심해야 하는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.065 (2) 약 1.2 % (3) 아래

(1) $n = p/k_\mathrm{B}T = 3.62\times10^{26}\ \mathrm{m^{-3}}$, $n_Q = 2.78\times10^{27}\ \mathrm{m^{-3}}$, $n/2n_Q = 0.065$. (2) $0.065/2^{5/2} = 0.0115$. (3) 판데르발스 끌림은 압력을 낮추는 고전적 둘째 비리얼 기여(열·통계물리학 7)를 준다. 실제 기체에서는 양자 통계의 '밀림'과 힘의 '끌림'이 함께 둘째 비리얼 계수에 들어가므로, 통계 효과만 따로 보려면 같은 원자 퍼텐셜을 가진 헬륨-4(보손)와 비교하는 식으로 힘의 몫을 가려내야 한다.

</details>

**14.** 전자 기체의 밀도가 높아지면 $\mathrm{e^- + p \to n + \nu_e}$가 일어난다. 자유 양성자의 경우 전자의 페르미 에너지(정지 에너지 포함)가 $(m_n - m_p)c^2 = 1.293\ \mathrm{MeV}$에 이를 때라 하고, (1) 그때 $p_\mathrm{F}c$와 $p_\mathrm{F}/m_ec$, (2) 전자 수 밀도, (3) 순수한 수소($\mu_e = 1$) 물질의 질량 밀도를 구하시오. (4) 이 밀도를 시리우스 B의 평균 밀도와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.19\ \mathrm{MeV}$, 2.32 (2) $7.4\times10^{36}\ \mathrm{m^{-3}}$ (3) $1.2\times10^{10}\ \mathrm{kg/m^3}$ (4) 약 5배

(1) $p_\mathrm{F}c = \sqrt{1.293^2 - 0.511^2} = 1.188\ \mathrm{MeV}$, $\div0.511 = 2.32$. (2) $n_e = \dfrac{1}{3\pi^2}\left(\dfrac{p_\mathrm{F}c}{\hbar c}\right)^3$, $\hbar c = 197.3\ \mathrm{MeV\cdot fm}$에서 $(6.02\times10^{-3}\ \mathrm{fm^{-1}})^3/3\pi^2 = 7.35\times10^{-9}\ \mathrm{fm^{-3}} = 7.4\times10^{36}\ \mathrm{m^{-3}}$. (3) $\rho = m_\mathrm{u}n_e = 1.2\times10^{10}\ \mathrm{kg/m^3}$. (4) 예제 10의 $2.4\times10^9$보다 5배쯤 높다. 실제 백색 왜성의 탄소·산소 핵은 핵 속 전자 포획의 문턱이 달라 이 값과는 다른 밀도에서 중성자화가 시작되지만, '전자의 페르미 에너지가 MeV에 이르면 전자가 핵에 잡힌다'는 생각이 핵심이다.

</details>

**15.** 2차원 이상 페르미 기체의 $\mu(T) = k_\mathrm{B}T\ln(e^{T_\mathrm{F}/T} - 1)$에서 (1) $\mu = 0$이 되는 온도를 $T_\mathrm{F}$로 쓰고, 예제 4의 시료($T_\mathrm{F} = 125\ \mathrm K$)에서 그 온도를 구하시오. (2) $T \gg T_\mathrm{F}$에서 $\mu$가 2차원 고전 기체의 값으로 가는 것을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $T = T_\mathrm{F}/\ln2 = 1.44T_\mathrm{F} \approx 180\ \mathrm K$ (2) 아래

(1) $e^{T_\mathrm{F}/T} = 2$. (2) $T_\mathrm{F}/T \ll 1$이면 $e^{T_\mathrm{F}/T} - 1 \approx T_\mathrm{F}/T$이므로 $\mu \approx k_\mathrm{B}T\ln(T_\mathrm{F}/T)$. 2차원에서 $\varepsilon_\mathrm{F} = 2\pi\hbar^2n_{2\mathrm{D}}/g_sm$이고 $\lambda_\mathrm{th}^2 = 2\pi\hbar^2/mk_\mathrm{B}T$이므로 $T_\mathrm{F}/T = n_{2\mathrm{D}}\lambda_\mathrm{th}^2/g_s$이다. 따라서 $\mu \approx k_\mathrm{B}T\ln(n_{2\mathrm{D}}\lambda_\mathrm{th}^2/g_s)$, 고전 기체의 화학 퍼텐셜이다.

<!-- 그림 요청: 문제 15 풀이용 그래프. 가로축 T/T_F (0~3), 세로축 μ/ε_F (−3~1.1). 실선 μ/ε_F = (T/T_F)ln(e^(T_F/T) − 1), 점선 고전 극한 (T/T_F)ln(T_F/T). T/T_F = 1.44 에서 μ = 0 을 지나는 점 표시, T < 0.2T_F 에서 실선이 거의 1 에 붙어 평평함을 화살표로 강조. -->

</details>

### 도전

**16.** 상태 밀도가 $g(\varepsilon) \propto \varepsilon^{d/2 - 1}$인 $d$차원 비상대론적 페르미 기체에서 (1) 조머펠트 전개로 $\mu(T)$의 $T^2$ 항을 구하고, (2) $d = 1, 2, 3$에서 $\mu$가 온도와 함께 오르는지 내리는지 판정하시오. (3) 그 까닭을 상태 밀도의 기울기로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mu = \varepsilon_\mathrm{F}\left[1 - \dfrac{\pi^2}{6}\left(\dfrac d2 - 1\right)\left(\dfrac{k_\mathrm{B}T}{\varepsilon_\mathrm{F}}\right)^2\right]$ (2) $d = 1$: 오름($+\pi^2/12$), $d = 2$: $T^2$ 항 없음, $d = 3$: 내림($-\pi^2/12$) (3) 아래

(1) ⑦의 $\mu = \varepsilon_\mathrm{F} - \frac{\pi^2}{6}(k_\mathrm{B}T)^2g'/g$에 $g'/g = (d/2 - 1)/\varepsilon_\mathrm{F}$를 넣는다. (3) 온도가 오르면 $\mu$ 아래 폭 $k_\mathrm{B}T$에서 빠진 전자가 위 폭 $k_\mathrm{B}T$로 옮겨 간다. 위쪽 상태가 더 많으면($g' > 0$) 같은 채움 확률로 더 많은 전자를 받아들이므로 입자 수를 맞추려면 $\mu$를 낮춰야 하고, 위쪽이 적으면($g' < 0$, 1차원) 올려야 한다.

**채점 포인트** ① 입자 수 고정 조건에 조머펠트 전개 적용 ② $g'/g$ 계산 ③ 세 차원의 부호 판정 ④ 상태 밀도 기울기로 물리적 해석

</details>

**17.** 극상대론적 페르미 기체($\varepsilon = pc$, $g_s = 2$)에 대해 (1) $T = 0$에서 $\varepsilon_\mathrm{F}$와 $U_0/N$을 유도하고, (2) ④의 일반 관계로 $p_0$를 구하시오. (3) 이 기체가 단열 압축될 때 $p \propto V^{-\Gamma}$의 지수 $\Gamma$는 얼마인가? (4) 별이 정역학적으로 안정하려면 대략 $\Gamma > \tfrac43$이어야 한다는 사실과 연결해 찬드라세카르 한계의 뜻을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\varepsilon_\mathrm{F} = \hbar c(3\pi^2n)^{1/3}$, $U_0/N = \tfrac34\varepsilon_\mathrm{F}$ (2) $p_0 = \tfrac14n\varepsilon_\mathrm{F}$ (3) $\tfrac43$ (4) 아래

(1) $N = \int_0^{\varepsilon_\mathrm{F}}C\varepsilon^2d\varepsilon = C\varepsilon_\mathrm{F}^3/3$, $C = V/\pi^2(\hbar c)^3$에서 $\varepsilon_\mathrm{F}$를 얻고, $U_0 = C\varepsilon_\mathrm{F}^4/4$이므로 $U_0/N = \tfrac34\varepsilon_\mathrm{F}$. (2) $pV = U/3$. (3) $p \propto n^{4/3} \propto V^{-4/3}$. (4) 별을 균일하게 $\lambda$배 줄이면 중력의 무게 $GM^2/R^4$는 $\lambda^{-4}$배, 압력은 $\lambda^{-3\Gamma}$배가 된다. $\Gamma > \tfrac43$이면 줄일수록 압력이 더 빨리 커져 되밀어 내므로 안정하고, $\Gamma = \tfrac43$이면 중립이다. 전자가 극상대론에 이르면 $\Gamma$가 $\tfrac43$으로 내려가 안정성이 사라지기 직전이 되고, 이 경계가 질량 하나(찬드라세카르 한계)로 나타난다.

<!-- 그림 요청: 문제 17 풀이용 E(R) 그래프 두 칸. 가로축 R (임의 단위), 세로축 E. 왼쪽 '비상대론': E = A/R² − C/R, 뚜렷한 극소가 있는 곡선. 오른쪽 '극상대론': E = (A′ − C′)/R 꼴 세 곡선 — A′ > C′ (위로 볼록하게 0 으로 다가가는 양수 곡선, '팽창'), A′ = C′ (가로축과 겹침, 'M = M_Ch'), A′ < C′ (R → 0 에서 −∞, '붕괴'). -->

**채점 포인트** ① $g \propto \varepsilon^2$로 적분 ② $pV = U/3$ 사용 ③ $\Gamma = 4/3$ ④ 축척 논증으로 안정성 경계와 한계 질량 연결

</details>

**18.** 한 학생이 "철로 된 백색 왜성은 탄소 백색 왜성보다 핵이 무거우니 더 무거운 질량까지 버틸 수 있다"고 주장하며, 찬드라세카르 한계를 $\mu_e = 1$로 계산해 $5.83\,M_\odot$를 얻었다. (1) 학생의 계산에서 틀린 곳을 찾고, (2) 탄소·산소($\mu_e = 2$)와 철-56($\mu_e = 56/26$)의 한계 질량을 바르게 구하시오. (3) 이 결과로 학생의 주장을 판정하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mu_e$는 핵 하나의 질량이 아니라 **전자 하나당** 질량을 $m_\mathrm{u}$ 단위로 잰 것이다. $\mu_e = 1$은 순수한 수소에 해당한다. (2) $1.46\,M_\odot$, $1.26\,M_\odot$ (3) 주장은 거꾸로이다.

(2) $5.83/2^2 = 1.46$, $5.83/(56/26)^2 = 5.83/4.64 = 1.26$. (3) 압력은 전자가, 무게는 핵자가 맡는다. 철은 핵자 56개당 전자가 26개로 탄소(12개당 6개)보다 전자 비율이 낮으므로, 같은 질량에서 압력을 내는 전자가 적다. 그래서 한계가 **낮아진다**. 무거운 별의 철 핵이 대략 이 정도 질량에 이르면 무너져 중성자별이 되는 것(핵붕괴 초신성)과 맞는다. 학생의 $\mu_e = 1$은 전자가 가장 많은 극단의 경우로, 실제 별의 끝 상태에는 해당하지 않는다.

**채점 포인트** ① $\mu_e$의 정의(전자당 질량) 지적 ② 두 경우의 수치 ③ 전자 비율이 낮을수록 한계가 낮다는 판정 ④ 압력은 전자, 무게는 핵자라는 역할 구분

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 같은 입자 계의 상태는 준위마다의 채움수 $\{n_k\}$로 정해진다. 페르미온은 $n_k = 0, 1$, 보손은 $n_k = 0, 1, 2, \ldots$이다. $Z_1^N/N!$은 준위를 나눠 쓰는 배치를 잘못 세므로 $n \ll n_Q$에서만 맞는다.
- 큰 바른틀에서는 $\mathcal{Z} = \prod_k\mathcal{Z}_k$로 준위마다 갈라지고, 한 준위의 깁스 합에서 $\bar n_\mathrm{FD} = 1/(e^{\beta(\varepsilon - \mu)} + 1)$, $\bar n_\mathrm{BE} = 1/(e^{\beta(\varepsilon - \mu)} - 1)$이 나온다. 채움수 분산은 $\bar n(1 \mp \bar n)$, 보손은 $\mu < \varepsilon_0$이어야 한다.
- $n/g_sn_Q \ll 1$이면 두 분포는 볼츠만 분포로 돌아가고, 첫째 양자 보정은 $p/nk_\mathrm{B}T = 1 \pm (n/g_sn_Q)/2^{5/2}$(페르미온 +, 보손 −)이다.
- 상태 밀도 $g(\varepsilon)$(이 단원에서는 계 전체, 스핀 포함)는 비상대론 $d$차원에서 $\varepsilon^{d/2-1}$, 극상대론 3차원에서 $\varepsilon^2$에 비례한다. $g \propto \varepsilon^a$이면 통계와 온도에 상관없이 $pV = U/(a+1)$이다.
- $T = 0$ 페르미 기체: $\varepsilon_\mathrm{F} = \frac{\hbar^2}{2m}(6\pi^2n/g_s)^{2/3}$, $U_0 = \frac35N\varepsilon_\mathrm{F}$, $p_0 = \frac25n\varepsilon_\mathrm{F}$. 축퇴 여부는 $T$와 $T_\mathrm{F}$의 비교로 판정한다.
- 조머펠트 전개 $\int\phi\bar n\,d\varepsilon = \int_0^\mu\phi\,d\varepsilon + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\phi'(\mu) + \cdots$는 부분 적분과 좁은 봉우리 $-\partial\bar n/\partial\varepsilon$의 둘째 모멘트 $\pi^2/3$에서 나온다.
- 3차원에서 $\mu = \varepsilon_\mathrm{F}[1 - \frac{\pi^2}{12}(T/T_\mathrm{F})^2]$, 2차원에서는 $\mu = k_\mathrm{B}T\ln(e^{T_\mathrm{F}/T} - 1)$로 정확히 풀린다. 전자 열용량은 $C_V = \frac{\pi^2}{3}k_\mathrm{B}^2g(\varepsilon_\mathrm{F})T = \gamma T$로, 페르미 면 근처 전자만 참여하여 고전값의 $T/T_\mathrm{F}$배 정도이다.
- 파울리 감수율 $\chi_\mathrm{P} = \mu_0\mu_\mathrm{B}^2g(\varepsilon_\mathrm{F})/V = 3n\mu_0\mu_\mathrm{B}^2/2\varepsilon_\mathrm{F}$는 온도에 거의 무관하고 퀴리 값의 $\frac32T/T_\mathrm{F}$배이다.
- 백색 왜성은 전자 축퇴 압력으로 버티며 비상대론에서 $R \propto M^{-1/3}$이다. 전자가 상대론적이 되면 $p \propto n^{4/3}$으로 약해져 찬드라세카르 한계 $M_\mathrm{Ch} \approx 5.83/\mu_e^2\,M_\odot$ (약 $1.4\,M_\odot$) 위에서는 무너진다. 그 뒤에 중성자 축퇴 압력과 핵력이 버티는 반지름 십여 km의 중성자별이 남는다.

| 주요 식 | 뜻 |
|---|---|
| $\bar n_\mathrm{FD,BE} = \dfrac{1}{e^{\beta(\varepsilon - \mu)} \pm 1}$ | 페르미–디랙·보스–아인슈타인 분포 |
| $\Phi_G = \mp k_\mathrm{B}T\sum_k\ln(1 \pm e^{-\beta(\varepsilon_k - \mu)})$ | 양자 이상 기체의 큰 퍼텐셜 |
| $\dfrac{p}{nk_\mathrm{B}T} = 1 \pm \dfrac{1}{2^{5/2}}\dfrac{n}{g_sn_Q}$ | 고전 극한의 첫째 양자 보정 |
| $g_{3\mathrm{D}} = \dfrac{g_sV}{4\pi^2}\left(\dfrac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon$, $g_{2\mathrm{D}} = \dfrac{g_sAm}{2\pi\hbar^2}$ | 상태 밀도(스핀 포함) |
| $pV = \tfrac23U$ (비상대론), $pV = \tfrac13U$ (극상대론) | 상태 밀도가 정하는 상태 방정식 |
| $\varepsilon_\mathrm{F} = \dfrac{\hbar^2}{2m}(3\pi^2n)^{2/3}$, $p_0 = \tfrac25n\varepsilon_\mathrm{F}$ | 3차원 전자 기체($g_s = 2$)의 $T = 0$ 값 |
| $\displaystyle\int_0^\infty\phi\,\bar n\,d\varepsilon \approx \int_0^\mu\phi\,d\varepsilon + \frac{\pi^2}{6}(k_\mathrm{B}T)^2\phi'(\mu)$ | 조머펠트 전개 |
| $\mu = \varepsilon_\mathrm{F}\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_\mathrm{F}}\right)^2\right]$ | 화학 퍼텐셜의 온도 의존(3차원) |
| $C_V = \frac{\pi^2}{3}k_\mathrm{B}^2g(\varepsilon_\mathrm{F})T = \frac{\pi^2}{2}Nk_\mathrm{B}\frac{T}{T_\mathrm{F}}$ | 전자 열용량(조머펠트 계수 $\gamma$) |
| $\chi_\mathrm{P} = \dfrac{3n\mu_0\mu_\mathrm{B}^2}{2\varepsilon_\mathrm{F}}$ | 파울리 상자성 |
| $M_\mathrm{Ch} = \frac{\sqrt{3\pi}}{2}\omega_3\left(\frac{\hbar c}{G}\right)^{3/2}\frac{1}{(\mu_em_\mathrm{u})^2}$ | 찬드라세카르 한계 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 채움수 (occupation number) $n_k$ | 한 입자 준위 $k$에 들어 있는 입자 수 |
| 채움수 표현 | 같은 입자 계의 상태를 준위별 채움수 $\lvert n_1, n_2, \ldots\rangle$로 나타내는 방법 |
| 페르미–디랙 분포 | 페르미온 준위의 평균 채움수 $1/(e^{\beta(\varepsilon - \mu)} + 1)$ |
| 보스–아인슈타인 분포 | 보손 준위의 평균 채움수 $1/(e^{\beta(\varepsilon - \mu)} - 1)$, $\mu < \varepsilon_0$ |
| 고전 극한 | $n/g_sn_Q \ll 1$, 두 분포가 볼츠만 분포로 돌아가는 영역 |
| 축퇴 (기체의) | $n \gtrsim n_Q$ 또는 $T \lesssim T_\mathrm{F}$로 양자 통계가 중요해진 상태 |
| 상태 밀도 $g(\varepsilon)$ | 단위 에너지당 한 입자 상태의 수(이 단원에서는 계 전체, 스핀 포함) |
| 페르미 에너지 $\varepsilon_\mathrm{F}$ | 절대 영도의 화학 퍼텐셜, 채워진 가장 높은 준위의 에너지 |
| 페르미 온도 $T_\mathrm{F}$ | $\varepsilon_\mathrm{F}/k_\mathrm{B}$, 축퇴 여부의 온도 눈금 |
| 축퇴 압력 | 파울리 원리 때문에 $T = 0$에서도 남는 페르미 기체의 압력 |
| 조머펠트 전개 | 페르미–디랙 적분을 $k_\mathrm{B}T/\mu$의 짝수 거듭제곱으로 펼치는 방법 |
| 조머펠트 계수 $\gamma$ | 전자 열용량 $C_V = \gamma T$의 계수, $g(\varepsilon_\mathrm{F})$에 비례 |
| 열적 유효 질량 | $\gamma_\text{측정}/\gamma_\text{자유}$로 정의한 전자의 유효 질량 |
| 파울리 상자성 | 페르미 면 근처 전자의 스핀이 장에 정렬하여 생기는 온도 무관 상자성 |
| 찬드라세카르 한계 | 전자 축퇴 압력이 버틸 수 있는 최대 질량, $5.83/\mu_e^2\,M_\odot$ |
| 중성자별 | 중성자 축퇴 압력과 핵력이 버티는 반지름 십여 km의 천체 |

### 다음 단원으로

이 단원은 한 준위의 깁스 합에서 두 양자 분포를 세우고, 페르미 쪽을 끝까지 밀어 금속 전자의 열용량과 자성, 축퇴 별의 구조를 계산했다. 보스–아인슈타인 분포는 유도와 고전 극한까지만 보았다. 다음 단원 「보스 기체와 복사」에서는 화학 퍼텐셜이 0인 보손인 광자와 포논에서 플랑크 분포, 슈테판–볼츠만 법칙, 디바이 모형을 얻고, 입자 수가 보존되는 보손에서 $\mu$가 바닥 준위에 닿을 때 일어나는 보스–아인슈타인 응축을 다룬다. 이 단원의 상태 밀도, $pV = U/(a+1)$, 그리고 $\bar n(1 + \bar n)$의 요동이 그곳에서 그대로 쓰인다. 금속 전자의 이야기는 「금속의 자유 전자 모형」이 전기 전도와 열전도로 이어 간다.
