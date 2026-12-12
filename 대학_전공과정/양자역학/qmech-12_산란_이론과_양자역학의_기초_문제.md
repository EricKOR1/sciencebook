# 양자역학 12. 산란 이론과 양자역학의 기초 문제 — 흩어지는 파동에서 얽힌 큐비트까지
<!-- prev: qmech-11, cmech-6, umath-10, qmech-6, qmech-7 -->
<!-- next: tstat-5, solid-4, nucl-1 -->

> [!NOTE]
> **이 단원의 범위**
> - 산란 진폭과 미분 단면적: 들어오는 평면파 + 나가는 구면파, 확률 흐름으로 정의한 $d\sigma/d\Omega=\lvert f\rvert^2$
> - 부분파 분석: 위상 이동 $\delta_l$, 광학 정리, 단단한 공, 낮은 에너지 산란과 산란 길이, 람자우어 효과
> - 리프먼–슈윙거 식과 보른 근사: 퍼텐셜의 푸리에 변환, 유카와 퍼텐셜, 쿨롱 극한에서 러더퍼드 공식의 재현
> - 얽힘과 EPR 논증, 벨 부등식(CHSH)의 유도와 양자 예측 $2\sqrt2$, 벨 실험의 역사와 허점
> - 측정 문제, 밀도 연산자(2×2)와 결어긋남, 해석들의 개관
> - 양자 정보 맛보기: 큐비트와 게이트, 복제 불가 정리, 양자 순간 이동

**학습 목표**

1. 산란 상태의 점근 꼴과 확률 흐름에서 $d\sigma/d\Omega=\lvert f(\theta)\rvert^2$ 를 유도하고, 고전역학의 충격 매개변수 단면적과 연결할 수 있다.
2. 부분파 전개로 $f(\theta)$ 와 $\sigma$ 를 위상 이동으로 나타내고, 광학 정리를 증명하며, 단단한 공과 구형 우물에서 위상 이동·산란 길이·단면적을 계산할 수 있다.
3. 그린 함수로 리프먼–슈윙거 식을 세우고, 1차 보른 근사가 퍼텐셜의 푸리에 변환임을 보여 유카와 퍼텐셜의 단면적과 그 쿨롱 극한(러더퍼드 공식)을 얻을 수 있다.
4. 얽힌 상태를 판정하고, 단일항의 상관 $E(\mathbf a,\mathbf b)=-\mathbf a\cdot\mathbf b$ 를 계산하며, 국소 숨은 변수 이론에서 CHSH 부등식 $\lvert S\rvert\le2$ 를 유도해 양자역학의 $2\sqrt2$ 와 비교할 수 있다.
5. 벨 실험의 허점(국소성·검출 효율)과 이를 닫은 실험을 설명하고, 모의 자료에서 $S$ 와 그 통계 오차를 계산할 수 있다.
6. 2×2 밀도 연산자로 순수한 상태와 섞인 상태를 구별하고, 결어긋남이 간섭을 지우는 과정과 그것이 측정 문제를 다 풀지 못하는 까닭을 설명할 수 있다.
7. 복제 불가 정리를 증명하고, 양자 순간 이동의 상태 전개를 벨 기저로 계산해 고전 정보 2비트가 왜 필요한지 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 고전 단면적과 러더퍼드 공식, 구면 베셀 함수, 그린 함수와 유카와 꼴의 푸리에 변환, 단일항과 측정 규칙 |
| STEP 2. 기초 다지기 | 평면파의 부분파 전개, 3차원 푸리에 변환, 곱 공간과 부분 대각합 |
| STEP 3. 핵심 개념 | 산란 진폭 → 부분파와 광학 정리 → 단단한 공·산란 길이·람자우어 → 리프먼–슈윙거와 보른 → 유카와와 러더퍼드 → 얽힘과 EPR → CHSH → 벨 실험 → 결어긋남 → 해석들 → 큐비트와 복제 불가 → 순간 이동 |
| STEP 4. 오개념 바로잡기 | "단면적은 표적의 그림자 넓이이다", "얽힘으로 빛보다 빨리 신호를 보낼 수 있다", "결어긋남이 측정 문제를 풀었다" 같은 착각 |
| STEP 5. 대학원·연구로 | S 행렬과 공명, 양자 오류 정정, 양자 장론의 산란 |
| STEP 6. 생활·산업·진로 | 중성자 산란, 전자 현미경, 양자 키 분배, 양자 컴퓨터 |

---

## 🗺️ 단원 들어가기

원자핵의 크기, 양성자 안의 쿼크, 고체 속 원자의 배열 — 이런 것을 우리는 **직접 본 적이 없다.** 모두 무엇인가를 쏘아 보내고 흩어져 나오는 것을 세어서 알아냈다. 고전역학 「다입자계와 충돌·산란」에서 러더퍼드가 알파 입자의 궤도로 원자핵을 찾아낸 계산을 따라갔다. 그러나 입자는 사실 파동이다. 파장이 표적만큼 길어지면 궤도라는 말은 뜻을 잃고, 흩어진 파동끼리의 간섭이 모든 것을 정한다. 이 단원의 앞 절반은 그 **양자 산란 이론**이다. 흩어진 파동의 진폭 하나, $f(\theta)$ 에 표적에 관한 모든 정보가 담기고, 그것을 각운동량 성분으로 나누면(부분파) 낮은 에너지의 산란이 숫자 하나(산란 길이)로 요약되며, 퍼텐셜이 약하면 $f$ 가 퍼텐셜의 푸리에 변환이 된다(보른 근사).

뒤 절반은 양자역학이 무엇을 말하는가에 관한 물음이다. 1935년 아인슈타인은 두 입자가 얽혀 있으면 양자역학이 '불완전'하다고 논증했다. 거의 30년 뒤 벨은 이 논쟁이 철학이 아니라 **실험으로 판가름 나는 문제**임을 보였고, 반세기에 걸친 실험이 양자역학의 손을 들어 주었다(2022년 노벨 물리학상). 같은 얽힘이 오늘날에는 복제할 수 없는 정보, 순간 이동, 양자 컴퓨터의 자원이 되었다. 측정이 정확히 무엇인지는 아직 합의가 없지만, 그 논쟁이 어디까지 와 있는지도 정리해 둔다.

```mermaid
flowchart LR
    A["산란 진폭 f<br/>dσ/dΩ = |f|²"] --> B["부분파<br/>위상 이동 δ_l"]
    B --> C["광학 정리"]
    B --> D["단단한 공·산란 길이<br/>람자우어 효과"]
    A --> E["리프먼–슈윙거 식<br/>그린 함수"]
    E --> F["보른 근사<br/>V의 푸리에 변환"]
    F --> G["유카와 → 쿨롱<br/>러더퍼드 공식"]
    H["얽힘<br/>EPR 논증"] --> I["CHSH 부등식<br/>|S| ≤ 2 대 2√2"]
    I --> J["벨 실험<br/>허점 닫기"]
    H --> K["밀도 연산자<br/>결어긋남·해석"]
    H --> L["큐비트<br/>복제 불가"]
    L --> M["양자 순간 이동"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 고전역학 「다입자계와 충돌·산란」 '충격 매개변수와 미분 산란 단면적', '단단한 공 산란', '러더퍼드 산란 공식의 유도' | $d\sigma/d\Omega=(b/\sin\Theta)\lvert db/d\Theta\rvert$, 단단한 공 $\sigma=\pi R^2$, 러더퍼드 $1/\sin^4(\Theta/2)$ | 궤도 대신 파동: $d\sigma/d\Omega=\lvert f\rvert^2$. 단단한 공은 낮은 에너지에서 $4\pi a^2$, 러더퍼드 공식은 보른 근사로 재현 |
| 양자역학 「3차원 문제와 수소 원자」 '자유 입자와 무한 구형 우물' | 구면 베셀 함수 $j_l$, $n_l$ 과 점근 꼴 $\sin(x-l\pi/2)/x$, 유한 구형 우물의 속박 문턱 | 점근 위상의 어긋남이 위상 이동 $\delta_l$. 속박 문턱 근처에서 산란 길이가 발산 |
| 수학 도구 「복소 함수와 적분 변환」 '유수 정리와 실적분 계산'(예제 6), '그린 함수 Ⅱ' | $\int\frac{d^3q}{(2\pi)^3}\frac{e^{i\mathbf q\cdot\mathbf r}}{q^2+\mu^2}=\frac{e^{-\mu r}}{4\pi r}$, 헬름홀츠 방정식의 나가는 파동 $e^{ikr}/4\pi r$ | 리프먼–슈윙거 식의 핵심 재료. 유카와 퍼텐셜의 보른 진폭 |
| 양자역학 「1차원 퍼텐셜 문제」 '공명 투과' | 반사·투과 계수, 1차원 우물의 공명 투과와 람자우어 효과 언급 | 3차원 판: $\delta_0=\pi$ 에서 s파 산란이 사라진다 |
| 양자역학 「양자역학의 형식 체계」 '측정의 규칙', 맛보기 '밀도 연산자' | 보른 규칙, 투영 가설을 계산 규칙으로 받아들임 | 측정이 무엇인가(측정 문제), $\hat\rho$ 로 쓴 결어긋남 |
| 양자역학 「스핀과 각운동량의 덧셈」 '임의 방향의 스핀 측정', '두 스핀의 합성' | 블로흐 구, $\chi_\pm^{(n)}$, 단일항은 방향이 없는 얽힌 상태 | 단일항의 상관 $-\mathbf a\cdot\mathbf b$, 벨 부등식, 큐비트 |
| 양자역학 「시간 의존 섭동 이론과 빛–물질 상호작용」 '페르미 황금률' | 연속 상태로의 전이율 $R=\frac{2\pi}{\hbar}\lvert V_{fi}\rvert^2g(E)$ | 보른 근사를 황금률로 다시 얻기(문제 11) |

이 단원의 기호: 산란각 $\theta$ 는 고전역학 6 의 질량 중심 틀 산란각 $\Theta$ 와 **같은 각**이다(양자역학에서는 구면 좌표의 극각과 겹치므로 $\theta$ 로 쓴다). 두 입자 산란이면 질량 $m$ 은 **환산 질량**이고 $E$, $\theta$ 는 질량 중심 틀의 값이다(고전역학 6·양자역학 6 에서 $\mu$ 로 쓴 환산 질량을 이 단원에서는 $m$ 으로 쓰고, $\mu$ 는 유카와 퍼텐셜의 역거리에 쓴다). 파수 $k=\sqrt{2mE}/\hbar$, 운동량 전달 $\hbar\mathbf q=\hbar\mathbf k'-\hbar\mathbf k$, $q=2k\sin(\theta/2)$. 단단한 공과 구형 우물의 반지름은 $a$ (고전역학 6 의 $R$), 산란 길이는 $a_s$, 보어 반지름은 $a_0$ 이다. 단면적 단위 $1\ \mathrm{b}=10^{-28}\ \mathrm{m^2}=100\ \mathrm{fm^2}$.

### 준비 운동 (사전 진단)

**Q1.** 고전적인 단단한 공(반지름 $R$)의 미분 단면적과 전체 단면적은?

**Q2.** 구면 베셀 함수 $j_1(x)$ 는 $x\to\infty$ 에서 어떤 꼴인가? $x\to0$ 에서는?

**Q3.** 단일항 $\tfrac{1}{\sqrt2}(\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle)$ 에서 두 입자의 $\hat S_z$ 를 재면 같은 값이 나올 확률은? 첫째 입자의 $\hat S_z$ 만 재면 $+\hbar/2$ 가 나올 확률은?

**Q4.** $\displaystyle\int\frac{d^3q}{(2\pi)^3}\frac{e^{i\mathbf q\cdot\mathbf r}}{q^2+\mu^2}$ 의 값은? $\mu\to0$ 이면 무엇의 그린 함수인가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $d\sigma/d\Omega=R^2/4$ (등방), $\sigma=\pi R^2$. 고전역학 6 '단단한 공 산란'.

**Q2.** $x\to\infty$: $j_1\approx\sin(x-\pi/2)/x=-\cos x/x$. $x\to0$: $j_1\approx x/3$.

**Q3.** 같은 값이 나올 확률은 0, 첫째 입자 $+\hbar/2$ 는 $1/2$. 결과는 언제나 반대이지만 한쪽만 보면 반반이다.

**Q4.** $e^{-\mu r}/4\pi r$. $\mu\to0$ 이면 $1/4\pi r$ 로 $-\nabla^2G=\delta^3(\mathbf r)$ 의 해, 곧 푸아송 방정식(쿨롱)의 그린 함수이다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 평면파의 부분파 전개

$z$ 방향으로 가는 평면파 $e^{ikz}=e^{ikr\cos\theta}$ 는 $\phi$ 에 무관하므로 르장드르 다항식 $P_l(\cos\theta)$ 로 전개되고, 각 성분은 원점에서 유한한 자유 입자 지름 해 $j_l(kr)$ 이다(수학 도구 8 '구면 좌표의 분리', 양자역학 6). 계수까지 쓰면 **레일리 전개**

$$
e^{ikr\cos\theta}=\sum_{l=0}^{\infty}i^l(2l+1)\,j_l(kr)\,P_l(\cos\theta)
$$

이다. 계수는 양변에 $P_l$ 을 곱해 적분하고 $kr\to0$ 의 가장 낮은 차수를 비교하면 정해진다. 르장드르 다항식의 직교성 $\int_{-1}^{1}P_lP_{l'}\,d(\cos\theta)=\frac{2}{2l+1}\delta_{ll'}$, 곧 $\int P_lP_{l'}\,d\Omega=\frac{4\pi}{2l+1}\delta_{ll'}$ 과 $P_l(1)=1$ 을 이 단원 내내 쓴다.

물리적 그림은 고전적이다. 운동량 $\hbar k$ 인 입자가 충격 매개변수 $b$ 로 지나가면 각운동량은 $L=\hbar kb$ 이다. $L=\hbar\sqrt{l(l+1)}\approx\hbar(l+\tfrac12)$ 로 놓으면 **$l$ 번째 부분파는 $b\approx(l+\tfrac12)/k$ 근처를 지나는 입자**에 해당한다. 퍼텐셜의 범위가 $a$ 이면 $b>a$ 인 부분파, 곧 $l\gtrsim ka$ 는 거의 산란되지 않는다.

#### 디딤 예제 1 — 몇 개의 부분파가 필요한가

범위 $a=2.0\ \mathrm{fm}$ 인 핵력으로 (1) 운동 에너지 $1.0\ \mathrm{MeV}$, (2) $100\ \mathrm{MeV}$ 의 중성자가 양성자에 산란된다. 질량 중심 틀에서 중요한 부분파는 대략 몇 개인가? (환산 질량 $mc^2=469.5\ \mathrm{MeV}$, 실험실 에너지의 절반이 질량 중심 에너지이다.)

**풀이** (1) $E=0.50\ \mathrm{MeV}$, $k=\sqrt{2mc^2E}/\hbar c=\sqrt{2\times469.5\times0.50}/197.3=0.110\ \mathrm{fm^{-1}}$, $ka=0.22$. $l=0$ (s파) 하나뿐이다. (2) $E=50\ \mathrm{MeV}$, $k=1.10\ \mathrm{fm^{-1}}$, $ka=2.2$ 이므로 $l=0,1,2$ 정도(셋에서 넷)가 필요하다.

**점검** 에너지가 100배이면 $k$ 는 10배이다. 낮은 에너지 산란이 s파 하나로 끝난다는 사실이 ③의 산란 길이를 만든다.

### 디딤돌 2. 3차원 푸리에 변환 — 구 대칭 함수

이 단원의 공간 푸리에 변환은 물리학 영역의 약속 $\tilde V(\mathbf q)=\int V(\mathbf r)\,e^{-i\mathbf q\cdot\mathbf r}\,d^3r$ 를 따른다. $V$ 가 $r$ 에만 의존하면 $\mathbf q$ 를 극축으로 잡아 각 적분 $\int e^{-iqr\cos\vartheta}d\Omega=4\pi\,\frac{\sin qr}{qr}$ 를 먼저 하면

$$
\tilde V(q)=\frac{4\pi}{q}\int_0^\infty r\,V(r)\sin(qr)\,dr
$$

이다. $q\to0$ 이면 $\sin qr/qr\to1$ 이므로 $\tilde V(0)=\int V\,d^3r$ (퍼텐셜의 '부피 적분')이다. 범위 $a$ 인 퍼텐셜은 $qa\ll1$ 에서 거의 일정하고 $qa\gg1$ 에서 빠르게 줄어든다 — 좁은 것의 변환은 넓다(수학 도구 6).

#### 디딤 예제 2 — 유카와 꼴의 변환

$V(r)=\beta\,e^{-\mu r}/r$ 의 $\tilde V(q)$ 를 구하시오.

**풀이** $\int_0^\infty e^{-\mu r}\sin(qr)\,dr=\mathrm{Im}\int_0^\infty e^{-(\mu-iq)r}dr=\mathrm{Im}\frac{1}{\mu-iq}=\frac{q}{\mu^2+q^2}$. 따라서 $\tilde V(q)=\dfrac{4\pi\beta}{\mu^2+q^2}$. 수학 도구 10 예제 6(유수 정리로 구한 역변환)과 같은 쌍이다.

### 디딤돌 3. 곱 공간, 벨 기저, 부분 대각합

두 큐비트(스핀 1/2 두 개)의 상태는 4차원 곱 공간의 벡터이다(양자역학 7 '곱 공간과 크로네커 곱'). 이 단원은 $\lvert0\rangle\equiv\lvert\uparrow\rangle$, $\lvert1\rangle\equiv\lvert\downarrow\rangle$ 로 같이 쓰고 $\lvert01\rangle=\lvert0\rangle\otimes\lvert1\rangle$ 처럼 줄인다. 앞이 첫째(앨리스), 뒤가 둘째(밥) 입자이다. 네 개의 **벨 상태**(Bell states)를 다음처럼 정의한다.

$$
\begin{aligned}
\lvert\Phi^\pm\rangle&=\tfrac{1}{\sqrt2}\big(\lvert00\rangle\pm\lvert11\rangle\big)\\
\lvert\Psi^\pm\rangle&=\tfrac{1}{\sqrt2}\big(\lvert01\rangle\pm\lvert10\rangle\big)
\end{aligned}
$$

넷은 서로 직교하고 정규화되어 곱 공간의 기저(**벨 기저**)를 이룬다. $\lvert\Psi^-\rangle$ 이 바로 양자역학 7 의 단일항, $\lvert\Psi^+\rangle$ 과 $\lvert\Phi^\pm\rangle$ 의 적당한 결합이 삼중항이다. 거꾸로 계산 기저를 벨 기저로 쓰면 $\lvert00\rangle=\tfrac{1}{\sqrt2}(\lvert\Phi^+\rangle+\lvert\Phi^-\rangle)$, $\lvert11\rangle=\tfrac{1}{\sqrt2}(\lvert\Phi^+\rangle-\lvert\Phi^-\rangle)$, $\lvert01\rangle=\tfrac{1}{\sqrt2}(\lvert\Psi^+\rangle+\lvert\Psi^-\rangle)$, $\lvert10\rangle=\tfrac{1}{\sqrt2}(\lvert\Psi^+\rangle-\lvert\Psi^-\rangle)$ 이다.

한쪽 입자만 볼 때 쓰는 것이 **밀도 연산자** $\hat\rho=\lvert\psi\rangle\langle\psi\rvert$ (양자역학 3 맛보기 '밀도 연산자')와 **부분 대각합**(partial trace)이다. 둘째 입자에 대해 대각합을 취한 $\hat\rho_A=\mathrm{Tr}_B\hat\rho=\sum_{j}\langle j_B\vert\hat\rho\vert j_B\rangle$ 는 첫째 입자만 재는 모든 측정의 확률을 준다. 2×2 행렬로 쓰면 성분은 $(\rho_A)_{ik}=\sum_j c_{ij}c_{kj}^*$ ($\lvert\psi\rangle=\sum c_{ij}\lvert ij\rangle$)이다.

#### 디딤 예제 3 — 벨 상태의 한쪽은 완전히 무작위이다

$\lvert\Phi^+\rangle$ 의 $\hat\rho_A$ 를 구하고, 앨리스가 어느 방향으로 스핀을 재든 결과가 반반임을 보이시오.

**풀이** $c_{00}=c_{11}=1/\sqrt2$, 나머지 0. $(\rho_A)_{00}=\lvert c_{00}\rvert^2=\tfrac12$, $(\rho_A)_{11}=\tfrac12$, $(\rho_A)_{01}=c_{00}c_{10}^*+c_{01}c_{11}^*=0$. 곧 $\hat\rho_A=\tfrac12\hat 1$ 이다. 방향 $\hat{\mathbf n}$ 의 '위' 확률은 $\mathrm{Tr}(\hat\rho_A\lvert{+n}\rangle\langle{+n}\rvert)=\tfrac12$.

**의미** 두 입자 전체는 순수한 상태인데 한쪽은 '아무것도 모르는' 최대로 섞인 상태이다. 전체를 알아도 부분을 모르는 것, 이것이 얽힘의 표지이다(⑥).

---

## STEP 3. 📘 핵심 개념

### ① 산란 진폭과 미분 단면적

#### 산란 실험을 파동으로 쓰기

고정된 퍼텐셜 $V(\mathbf r)$ (범위 $a$ 밖에서 $r^{-1}$ 보다 빨리 0)에 에너지 $E=\hbar^2k^2/2m$ 인 입자 빔이 $z$ 방향으로 들어온다. 실제 빔은 파동 묶음이지만, 묶음의 폭이 표적보다 훨씬 넓고 길이가 충분히 길면 운동량이 거의 하나인 정상 상태로 다룰 수 있다. 시간 무관 슈뢰딩거 방정식을

$$
\left(\nabla^2+k^2\right)\psi=U(\mathbf r)\,\psi,\qquad U=\frac{2mV}{\hbar^2}
$$

로 쓰자. 퍼텐셜에서 먼 곳($r\gg a$)에서 우리가 찾는 해는 들어오는 평면파와 표적에서 **나가는** 구면파의 합이다.

$$
\psi(\mathbf r)\;\xrightarrow{\;r\to\infty\;}\;e^{ikz}+f(\theta,\phi)\,\frac{e^{ikr}}{r}
$$

구면파의 $1/r$ 은 흐름이 넓이 $r^2$ 에 퍼지며 보존되기 위한 것이고, $e^{ikr}$ (시간 인자 $e^{-iEt/\hbar}$ 와 함께 바깥으로 진행)은 원인이 결과보다 먼저라는 경계 조건이다. 모든 정보는 길이 차원의 **산란 진폭**(scattering amplitude) $f(\theta,\phi)$ 에 담긴다. 구 대칭 퍼텐셜이면 $\phi$ 에 무관하여 $f(\theta)$ 이다.

#### 확률 흐름으로 정의한 단면적

고전역학 6 '충격 매개변수와 미분 산란 단면적'에서 단면적은 "입체각 $d\Omega$ 로 나가는 입자 수 / (입사 선속 × 시간)"이었다. 양자역학에서는 이것을 확률 흐름 밀도 $\mathbf j=\frac{\hbar}{m}\mathrm{Im}(\psi^*\nabla\psi)$ 로 계산한다.

- 입사파 $e^{ikz}$: $j_\text{in}=\hbar k/m=v$ (단위 부피당 확률 1인 빔의 선속)
- 나가는 파 $f e^{ikr}/r$: 지름 성분 $j_r=\frac{\hbar}{m}\mathrm{Im}\!\left(\frac{f^*e^{-ikr}}{r}\,\frac{\partial}{\partial r}\frac{fe^{ikr}}{r}\right)=\frac{v\lvert f\rvert^2}{r^2}+O(r^{-3})$

넓이 $dA=r^2d\Omega$ 를 단위 시간에 지나는 확률은 $j_r r^2d\Omega=v\lvert f\rvert^2d\Omega$ 이고, 이것을 입사 선속 $v$ 로 나누면

$$
\boxed{\;\frac{d\sigma}{d\Omega}=\lvert f(\theta,\phi)\rvert^2,\qquad \sigma=\int\lvert f\rvert^2\,d\Omega\;}
$$

이다. 검출기는 빔 바깥($\theta\neq0$)에 있어 두 파동의 간섭 항을 보지 않는다. 앞 방향 $\theta=0$ 에서는 간섭이 일어나는데, 이것이 ②의 광학 정리이다.

<!-- 그림 요청: 양자 산란의 개념도. 왼쪽에서 오른쪽(+z)으로 진행하는 평면파의 파면(세로선 8개, 간격 λ)이 원점의 표적(지름 a 인 회색 원)에 닿고, 표적에서 바깥으로 퍼지는 동심원 파면(반지름이 λ 씩 커지는 원호 6개, 진폭이 1/r 로 옅어지게)이 겹쳐 있다. 오른쪽 위에 산란각 θ 방향의 검출기(작은 부채꼴, 입체각 dΩ)와 그 방향을 가리키는 화살표 k′, 입사 방향 화살표 k, 두 화살표 사이의 각 θ 와 운동량 전달 q = k′ − k 의 벡터 삼각형을 작게 곁들인다. 이름표: "e^{ikz}", "f(θ) e^{ikr}/r", "dσ/dΩ = |f|²". -->

| | 고전역학 6 | 이 단원 |
|---|---|---|
| 산란을 정하는 것 | 궤도: 충격 매개변수 $b$ 와 산란각 $\Theta$ 의 관계 | 파동: 산란 진폭 $f(\theta)$ |
| 미분 단면적 | $\dfrac{b}{\sin\Theta}\left\lvert\dfrac{db}{d\Theta}\right\rvert$ | $\lvert f(\theta)\rvert^2$ |
| 맞는 조건 | 파장 $\ll$ 표적 크기, 고전 궤도가 의미 있을 때 | 언제나(비상대론적) |
| 단단한 공 | $\sigma=\pi a^2$ | 낮은 에너지 $4\pi a^2$, 높은 에너지 $2\pi a^2$ (③) |

#### 예제 1 — 열중성자가 탄소에 흩어질 때

느린 중성자는 원자핵에서 등방적으로 산란되고 진폭은 상수 $f=-b_\mathrm{C}$ 이다(탄소의 산란 길이 $b_\mathrm{C}\approx6.65\ \mathrm{fm}$, 핵물리의 관례로 $b$ 라 쓴다). (1) 전체 단면적을 구하시오. (2) 선속 $1.0\times10^{7}\ \mathrm{cm^{-2}\,s^{-1}}$ 인 빔이 탄소 시료 $1.0\ \mathrm{g}$ 전체를 비추고, 입체각 $1.0\times10^{-3}\ \mathrm{sr}$ 인 검출기를 $90°$ 에 두었다. 초당 세는 수는? (다중 산란과 흡수는 무시한다.)

**풀이**
(1) $\sigma=4\pi b_\mathrm{C}^2=4\pi(6.65\times10^{-15}\ \mathrm{m})^2=5.56\times10^{-28}\ \mathrm{m^2}=5.56\ \mathrm{b}$
(2) 원자 수 $N=\dfrac{1.0}{12.011}\times6.022\times10^{23}=5.01\times10^{22}$. 핵 하나당 세는 율은 $\Phi\,\dfrac{d\sigma}{d\Omega}\,\Delta\Omega$ 이므로
$\dfrac{dN}{dt}=\Phi N b_\mathrm{C}^2\Delta\Omega=(1.0\times10^{11}\ \mathrm{m^{-2}s^{-1}})(5.01\times10^{22})(4.42\times10^{-29}\ \mathrm{m^2})(1.0\times10^{-3})=2.2\times10^{2}\ \mathrm{s^{-1}}$

**점검** 핵의 반지름(약 2.7 fm)으로 그림자 넓이를 셈하면 $0.23\ \mathrm{b}$ 이다. 실제 단면적은 그보다 20배 남짓 크다. 양자 산란에서 단면적은 '그림자'가 아니라 파동이 얼마나 흐트러지는지를 재는 양이다. 중성자 산란 실험은 이런 수의 검출로 물질의 구조를 잰다(STEP 6).

> [!NOTE]
> 두 입자가 **동일 입자**이면 질량 중심 틀에서 $\theta$ 로 나간 입자와 $\pi-\theta$ 로 나간 입자를 구별할 수 없다. 공간 파동 함수가 대칭(반대칭)이어야 하므로 진폭은 $f(\theta)\pm f(\pi-\theta)$ 이고 $90°$ 근처에서 간섭이 나타난다. 대칭화의 원리는 「동일 입자」에서 다루었고, 여기서는 구별되는 입자만 다룬다.

#### ✔ 바로 확인

1. (O/X) 산란 진폭 $f$ 는 차원이 없는 수이다.
2. 빈칸: 나가는 구면파가 $1/r$ 로 줄어드는 까닭은 (    ) 의 보존 때문이다.
3. $f(\theta)=a(1+\cos\theta)$ 일 때 전체 단면적은?

<details>
<summary>정답</summary>

1. X — 길이의 차원이다. $\lvert f\rvert^2$ 가 넓이/입체각.
2. 확률(확률 흐름) — 넓이 $r^2$ 를 지나는 흐름이 $r$ 에 무관해야 한다.
3. $2\pi a^2\int_{-1}^{1}(1+x)^2dx=2\pi a^2\cdot\tfrac83=\tfrac{16\pi}{3}a^2$

</details>

### ② 부분파 분석 — 위상 이동과 광학 정리

#### 퍼텐셜은 각 부분파의 위상만 밀어낸다

구 대칭 $V(r)$ 이면 각운동량이 보존되어 부분파가 서로 섞이지 않는다. $l$ 번째 지름 함수 $u_l=rR_l$ 은

$$
-\frac{\hbar^2}{2m}u_l''+\left[V(r)+\frac{\hbar^2l(l+1)}{2mr^2}\right]u_l=Eu_l
$$

를 따른다(양자역학 6 '지름 방정식'). $r\gg a$ 에서 $V$ 를 무시하면 해는 자유 해 $j_l$, $n_l$ 의 결합이고, 점근 꼴은 사인파이다. 원점의 조건(정칙성)과 퍼텐셜이 정하는 것은 그 사인파의 **위상**뿐이다.

$$
u_l(r)\;\xrightarrow{\;r\to\infty\;}\;A_l\sin\!\Big(kr-\frac{l\pi}{2}+\delta_l\Big)
$$

$\delta_l$ 이 **위상 이동**(phase shift)이다. 자유 입자($V=0$)이면 $u_l=kr\,j_l(kr)$ 이므로 $\delta_l=0$ 이다. 끌림 퍼텐셜은 파동을 안에서 빨리 진동하게 해 위상을 앞당기고($\delta_l>0$), 밀침 퍼텐셜은 늦춘다($\delta_l<0$).

#### $f(\theta)$ 를 $\delta_l$ 로 쓰기

산란 해를 레일리 전개와 같은 모양으로 놓되, 각 부분파를 점근 꼴 $e^{i\delta_l}\sin(kr-l\pi/2+\delta_l)/kr$ 로 바꾼다(계수 $e^{i\delta_l}$ 은 들어오는 파동 성분 $e^{-ikr}$ 이 자유 입자와 같도록 고른 것이다 — 들어오는 파동은 실험 장치가 정하고, 퍼텐셜은 나가는 파동만 바꿀 수 있다). 그러면 $x=kr-l\pi/2$ 로 놓아

$$
\begin{aligned}
e^{i\delta_l}\sin(x+\delta_l)-\sin x
&=\frac{e^{ix}\big(e^{2i\delta_l}-1\big)}{2i}\\
&=e^{ix}\,e^{i\delta_l}\sin\delta_l
\end{aligned}
$$

이고 $e^{ix}=(-i)^le^{ikr}$, $i^l(-i)^l=1$ 이므로 산란 해와 평면파의 차가 정확히 나가는 구면파가 된다.

$$
\psi-e^{ikz}\;\to\;\frac{e^{ikr}}{r}\cdot\frac1k\sum_l(2l+1)\,e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)
$$

따라서

$$
\boxed{\;f(\theta)=\frac1k\sum_{l=0}^{\infty}(2l+1)\,e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)\;}
$$

이다. 르장드르 직교성으로 각 적분을 하면 서로 다른 $l$ 의 교차 항이 사라져

$$
\sigma=\frac{4\pi}{k^2}\sum_{l}(2l+1)\sin^2\delta_l\le\sum_l\frac{4\pi(2l+1)}{k^2}
$$

을 얻는다. 한 부분파가 줄 수 있는 단면적에는 위 한계 $4\pi(2l+1)/k^2$ (**유니터리 한계**)가 있고, $\delta_l=\pi/2$ 에서 도달한다. 확률이 보존되는 한, 부분파 하나가 '빼앗을' 수 있는 흐름이 정해져 있기 때문이다. 산란 전체를 $S_l=e^{2i\delta_l}$ 로 쓰면 $\lvert S_l\rvert=1$ 이 이 보존을 나타낸다(흡수가 있으면 $\lvert S_l\rvert<1$).

#### 광학 정리

$P_l(1)=1$ 이므로 앞 방향 진폭의 허수부는 $\mathrm{Im}\,f(0)=\frac1k\sum(2l+1)\sin^2\delta_l$ 이다. 위의 $\sigma$ 와 비교하면

$$
\boxed{\;\sigma=\frac{4\pi}{k}\,\mathrm{Im}\,f(0)\;}
$$

이것이 **광학 정리**(optical theorem)이다. 구 대칭이 아니어도, 흡수가 있어도(그때 $\sigma$ 는 산란 + 흡수의 전체 단면적) 성립하는 일반 정리이다. 뜻은 이렇다. 산란된 입자는 어디선가 빔에서 빠져나온 것이다. 빔이 줄어드는 것은 앞 방향에서 입사파와 산란파가 **상쇄 간섭**하여 '그림자'를 만들기 때문이고, 그 간섭 항의 크기가 $\mathrm{Im}\,f(0)$ 이다. 고전 광학에서 물체 뒤의 그림자도 같은 원리로 생긴다.

<!-- 그림 요청: 광학 정리의 그림. 왼쪽에서 오는 평면파와 표적(원) 뒤쪽 앞 방향(θ ≈ 0)의 좁은 원뿔 영역을 옅은 회색으로 칠해 "입사파와 산란파의 상쇄 간섭 = 그림자"라고 이름표를 단다. 표적 둘레 사방으로 퍼지는 화살표들("산란된 흐름 σ")과, 그림자 영역에서 빠진 흐름("(4π/k) Im f(0)")이 같다는 등호를 그림 아래에 적는다. -->

#### 예제 2 — 위상 이동 두 개로 단면적과 각분포 구하기

$k=1.0\ \mathrm{fm^{-1}}$ 에서 $\delta_0=60°$, $\delta_1=15°$ 이고 나머지는 0이다. (1) $\sigma$ (2) $f(0)$ 과 광학 정리 확인 (3) $d\sigma/d\Omega$ 를 $\theta=0°$, $90°$, $180°$ 에서 구하시오.

**풀이**
(1) $\sigma=\dfrac{4\pi}{k^2}\big(\sin^260°+3\sin^215°\big)=4\pi(0.750+0.201)=11.95\ \mathrm{fm^2}=0.120\ \mathrm{b}$
(2) $kf(0)=e^{i60°}\sin60°+3e^{i15°}\sin15°=(0.433+0.750i)+(0.750+0.201i)=1.183+0.951i$. $\dfrac{4\pi}{k}\mathrm{Im}\,f(0)=4\pi\times0.951=11.95\ \mathrm{fm^2}$ 로 (1)과 같다.
(3) $f=\frac1k(s_0+s_1\cos\theta)$, $s_0=0.433+0.750i$, $s_1=0.750+0.201i$. $\theta=0°$: $\lvert s_0+s_1\rvert^2=2.30\ \mathrm{fm^2/sr}$. $90°$: $\lvert s_0\rvert^2=0.750$. $180°$: $\lvert s_0-s_1\rvert^2=0.402$.

**의미** s파만 있으면 등방(0.750)이다. p파가 끼면 $\cos\theta$ 에 비례하는 간섭 항 $2\mathrm{Re}(s_0^*s_1)\cos\theta$ 가 앞뒤 비대칭을 만든다. 거꾸로 측정한 각분포를 $\cos\theta$ 의 다항식으로 맞추면 위상 이동을 읽어 낼 수 있다(문제 13). 이것이 **위상 이동 분석**으로, 핵력에 관한 정보 대부분이 이렇게 얻어졌다.

#### ✔ 바로 확인

1. (O/X) 위상 이동은 $\pi$ 의 정수배만큼의 차이를 구별하지 못한다.
2. $k=0.50\ \mathrm{fm^{-1}}$ 에서 s파만 산란할 때 전체 단면적의 최댓값은 몇 b 인가?
3. 앞 방향 진폭이 $f(0)=(3.0+2.0i)\ \mathrm{fm}$, $k=0.50\ \mathrm{fm^{-1}}$ 이면 $\sigma$ 는?

<details>
<summary>정답</summary>

1. O — $f$ 와 $\sigma$ 에는 $e^{i\delta}\sin\delta$ 만 들어가므로 $\delta$ 와 $\delta+\pi$ 가 같다.
2. $4\pi/k^2=50.3\ \mathrm{fm^2}=0.503\ \mathrm{b}$
3. $\dfrac{4\pi}{0.50}\times2.0=50.3\ \mathrm{fm^2}=0.503\ \mathrm{b}$ (실수부는 상관없다)

</details>

### ③ 단단한 공, 낮은 에너지 산란과 람자우어 효과

#### 단단한 공

$r<a$ 에서 $V=\infty$ 이면 $R_l(a)=0$ 이다. 바깥 해를 $R_l=\cos\delta_l\,j_l(kr)-\sin\delta_l\,n_l(kr)$ 로 쓰면 ($n_l\approx-\cos(x-l\pi/2)/x$ 이므로 점근 꼴이 $\sin(x-l\pi/2+\delta_l)/x$) 경계 조건에서

$$
\tan\delta_l=\frac{j_l(ka)}{n_l(ka)}
$$

이다. $l=0$: $j_0=\sin x/x$, $n_0=-\cos x/x$ 이므로 $\tan\delta_0=-\tan ka$, 곧 $\delta_0=-ka$. 바깥 파동이 반지름 $a$ 만큼 밀려난 것이다. $ka\ll1$ 이면 양자역학 6 의 작은 $x$ 꼴로 $\tan\delta_l\approx-\dfrac{(ka)^{2l+1}}{(2l+1)!!\,(2l-1)!!}$ 이 되어 높은 $l$ 이 $(ka)^{2l+1}$ 만큼 억눌린다. s파만 남아

$$
\sigma\;\xrightarrow{\;ka\to0\;}\;\frac{4\pi}{k^2}\sin^2(ka)\approx4\pi a^2
$$

이다. **그림자 넓이의 네 배**이고 반지름 $a$ 인 구의 겉넓이와 같다. 파장이 공보다 훨씬 길면 파동은 공을 '둘러싸고' 전체로 흐트러진다. 반대로 $ka\gg1$ 이면 $l\lesssim ka$ 인 부분파가 모두 기여하고 합은 $2\pi a^2$ 에 다가간다. 절반 $\pi a^2$ 은 고전적인 반사, 나머지 $\pi a^2$ 은 그림자를 만드는 앞 방향 회절이다(광학 정리가 요구하는 것).

| $ka$ | $\delta_0$ (rad) | $\delta_1$ (rad) | $\sigma/\pi a^2$ |
|---|---|---|---|
| 0.1 | $-0.100$ | $-3.3\times10^{-4}$ | 3.99 |
| 0.5 | $-0.500$ | $-0.036$ | 3.74 |
| 1.0 | $-1.000$ | $-0.215$ | 3.38 |
| 3.0 | $-3.000$ | $-1.751$ | 2.81 |
| 10 | $-10.00$ | | 2.40 |
| 30 | | | 2.20 |

($\delta_l$ 은 $\pi$ 의 정수배를 더하거나 빼도 같다. $ka=3$ 의 $\delta_1=-1.751=1.391-\pi$.) 이 표는 부분파를 수십 개까지 더한 수치 결과이다(탐구 활동 A).

<!-- 그림 요청: 단단한 공의 양자 전체 단면적. 가로축 ka (0~30, 앞부분 0~5 를 넓게 보이도록 로그 눈금 0.1~30 으로), 세로축 σ/πa² (0~4.5). 위 표의 점 (0.1, 3.99), (0.5, 3.74), (1, 3.38), (3, 2.81), (10, 2.40), (30, 2.20)을 지나는 매끄러운 곡선(완만한 잔물결 포함). 가로 점선 세 개: y = 4 ("낮은 에너지 4πa²"), y = 2 ("높은 에너지 2πa²"), y = 1 ("고전 πa²"). -->

<!-- 시뮬레이션 요청: 부분파 위상 이동과 단면적. 조작: 퍼텐셜 선택(단단한 공 / 끌림 구형 우물 / 밀침 구형 장벽), 무차원 세기 K₀a = √(2mV₀)a/ħ (0~10) 슬라이더, ka (0.01~10, 로그 눈금) 슬라이더, 표시할 부분파 l (0~5) 체크 상자. 왼쪽 패널: 선택한 l 의 지름 함수 u_l(r) (0 ≤ r ≤ 6a, 안쪽은 우물 속 해, 바깥은 cos δ_l kr j_l − sin δ_l kr n_l)를 자유 해 kr j_l(kr) (회색 점선)과 겹쳐 그려 바깥 사인파의 위상 어긋남 δ_l 을 화살표로 보인다. 오른쪽 위 패널: ka 에 따른 δ_l (l = 0~3, 모듈로 π 를 풀어 연속으로), 오른쪽 아래 패널: σ/πa² 와 각 부분파의 기여 4(2l+1) sin²δ_l /(ka)², 유니터리 한계 곡선(점선), 낮은 에너지 극한 4a_s²/a² 의 가로선. 끌림 우물에서 K₀a 를 π/2 근처로 옮기면 a_s 가 ±∞ 로 뛰고, 어떤 K₀a 에서 δ₀ = π 가 되어 s파 기여가 0 으로 떨어지는(람자우어 극소) 모습을 보이게 한다. 기존 mj-impact-scattering(고전 궤도와 충격 매개변수)과 달리 파동의 위상으로 단면적을 보이는 도구이다. -->

#### 낮은 에너지와 산란 길이

어떤 단거리 퍼텐셜이든 $ka\ll1$ 이면 s파만 남고, $\delta_0$ 는 $k$ 에 비례한다. 그 비례 상수로 **산란 길이**(scattering length) $a_s$ 를 정의한다.

$$
\delta_0\approx-ka_s,\qquad f\to-a_s,\qquad \sigma\to4\pi a_s^2
$$

단단한 공은 $a_s=a$ 이다. 뜻을 보자. 에너지 0 에서 바깥 해는 $u''=0$ 이므로 직선 $u\propto r-a_s$ 이다. **$a_s$ 는 바깥 파동 함수의 직선을 연장했을 때 0이 되는 자리**이다. 밀침이면 $a_s>0$ (파동이 밀려남), 약한 끌림이면 $a_s<0$ 이다.

깊이 $V_0$, 반지름 $a$ 인 끌림 구형 우물에서 안의 해는 $u=A\sin Kr$, $K=\sqrt{k^2+K_0^2}$, $K_0=\sqrt{2mV_0}/\hbar$, 바깥은 $\sin(kr+\delta_0)$ 이다. $r=a$ 에서 로그 미분 $u'/u$ 를 이으면

$$
k\cot(ka+\delta_0)=K\cot(Ka)\;\Longrightarrow\;\tan(ka+\delta_0)=\frac kK\tan Ka
$$

이다. $k\to0$ 이면 좌변 $\approx k(a-a_s)$, 우변 $\approx(k/K_0)\tan K_0a$ 이므로

$$
a_s=a\left(1-\frac{\tan K_0a}{K_0a}\right)
$$

를 얻는다. 우물이 얕으면 $\tan x\approx x+x^3/3$ 으로 $a_s\approx-K_0^2a^3/3<0$. $K_0a\to\pi/2$ 에서 $a_s$ 는 발산한다(아래쪽에서 다가가면 $-\infty$, 위쪽에서 $+\infty$). $K_0a=\pi/2$ 는 양자역학 6 에서 구한 **첫 속박 상태가 막 생기는 문턱**이다. 문턱 바로 위에서 $a_s$ 는 크고 양수이며, 결합 에너지가 아주 작은 속박 상태가 있으면 $a_s\approx1/\kappa$ ($E_B=\hbar^2\kappa^2/2m$, 바깥 파동 함수 $e^{-\kappa r}$ 의 꼬리 길이)이다. 문턱 바로 아래에서는 크고 음수로, '거의 속박될 뻔한' **가상 상태**를 뜻한다. 어느 쪽이든 단면적 $4\pi a_s^2$ 은 우물의 크기보다 훨씬 클 수 있다.

#### 예제 3 — 핵력의 우물 모형: 산란 길이의 부호와 크기

중성자–양성자 산란을 반지름 $a=2.0\ \mathrm{fm}$ 의 구형 우물로 모형화한다(환산 질량 $mc^2=469.5\ \mathrm{MeV}$). (1) 속박 상태가 생기는 문턱 깊이는(양자역학 6 예제 3 과 같은 모형)? (2) $V_0=24\ \mathrm{MeV}$, $30\ \mathrm{MeV}$ 에서 $a_s$ 와 에너지 0 의 단면적은? (3) $30\ \mathrm{MeV}$ 우물의 속박 상태 결합 에너지가 $0.42\ \mathrm{MeV}$ 일 때 $1/\kappa$ 와 $a_s$ 를 비교하시오.

**풀이**
(1) $\dfrac{\hbar^2}{2ma^2}=\dfrac{197.3^2}{2\times469.5\times4.0}=10.36\ \mathrm{MeV}$, 문턱 $V_0=(\pi/2)^2\times10.36=25.6\ \mathrm{MeV}$ (양자역학 6 예제 3 의 값).
(2) $K_0a=\sqrt{V_0/10.36}$. $V_0=24$: $K_0a=1.522$, $\tan(1.522)/1.522=13.39$, $a_s=2.0(1-13.39)=-24.8\ \mathrm{fm}$, $\sigma=4\pi a_s^2=7.7\times10^3\ \mathrm{fm^2}=77\ \mathrm{b}$. $V_0=30$: $K_0a=1.701$, $\tan(1.701)/1.701=-4.48$, $a_s=+11.0\ \mathrm{fm}$, $\sigma=15\ \mathrm{b}$.
(3) $\kappa=\sqrt{2mc^2E_B}/\hbar c=\sqrt{2\times469.5\times0.42}/197.3=0.101\ \mathrm{fm^{-1}}$, $1/\kappa=9.9\ \mathrm{fm}$. $a_s=11.0\ \mathrm{fm}$ 과 비슷하다(차이는 우물의 크기 $a$ 정도).

**의미** 우물 깊이가 25 % 달라졌을 뿐인데 $a_s$ 의 부호가 바뀌고 크기가 우물 반지름의 5~12배가 된다. 실제로 중성자–양성자 산란 길이는 스핀 단일항에서 약 $-24\ \mathrm{fm}$ (가상 상태), 삼중항에서 약 $+5.4\ \mathrm{fm}$ (중양성자가 속박)로, 이 모형의 두 경우와 같은 그림이다. 낮은 에너지 산란은 세부 모양에 둔감하고 '문턱에서 얼마나 떨어져 있나'에 민감하다. 핵력의 성질은 「원자핵의 성질」에서 다룬다.

<!-- 그림 요청: 산란 길이의 기하학적 뜻. 세 칸 가로 배열, 가로축 r (0~4a), 세로축 u(r). 각 칸에 반지름 a 의 우물(바닥 표시)과 에너지 0 의 파동 함수: 안쪽은 sin(K₀r), 바깥은 직선. (가) 얕은 우물 K₀a = 1.0: 바깥 직선을 왼쪽으로 연장하면 r 축과 r = a_s < 0 에서 만난다. (나) 문턱 K₀a = π/2: 바깥이 수평선(a_s = ±∞). (다) 문턱 위 K₀a = 1.8: 바깥 직선이 아래로 기울어 r = a_s > a 에서 r 축과 만난다. 각 칸 아래에 "a_s < 0", "a_s = ±∞", "a_s > 0 (속박 상태 있음)". -->

#### 람자우어 효과 — $\delta_0=\pi$

끌림 우물을 더 깊게 하면 안쪽 파동이 더 많이 감기고, 어떤 에너지에서 $\delta_0$ 가 정확히 $\pi$ (의 정수배)가 될 수 있다. 그러면 $\sin\delta_0=0$ 이라 **s파 산란이 완전히 사라진다.** 에너지가 낮아 $l\ge1$ 의 기여도 작으면 원자가 거의 투명해진다. 아르곤·크립톤·제논에 약 1 eV 이하의 전자를 쏠 때 단면적이 깊게 떨어지는 **람자우어–타운센드 효과**가 이것이다. 양자역학 2 에서 본 1차원 우물의 공명 투과와 같은 간섭이 3차원 s파에서 일어난 것으로, 고전 입자 그림으로는 설명할 수 없다.

#### 예제 4 — 람자우어 극소의 모형

원자를 반지름 $a=1.0\ \mathrm{\AA}$ 의 끌림 구형 우물로 보고, $0.70\ \mathrm{eV}$ 전자에서 $\delta_0=\pi$ 가 되는 깊이를 구하시오. 그 깊이에서 $\delta_1=-0.023$, $\delta_2=-0.012$ 일 때 전체 단면적을 기하 넓이 $\pi a^2$ 과 비교하시오. ($\hbar^2/2m_e=3.81\ \mathrm{eV\cdot\AA^2}$)

**풀이** $k=\sqrt{0.70/3.81}=0.429\ \mathrm{\AA^{-1}}$, $ka=0.429$. $\delta_0=\pi$ 이면 $\tan(ka+\pi)=\tan ka$ 이므로 조건은 $\dfrac{\tan Ka}{Ka}=\dfrac{\tan ka}{ka}=1.066$. $\pi<Ka<3\pi/2$ 구간에서 수치로 풀면 $Ka=4.507$. $V_0=\dfrac{\hbar^2}{2m}(K^2-k^2)=3.81\times(20.31-0.18)=76.7\ \mathrm{eV}$.
$\sigma=\dfrac{4\pi}{k^2}\big(3\sin^2\delta_1+5\sin^2\delta_2\big)=\dfrac{4\pi}{0.184}(0.00165+0.00074)=0.16\ \mathrm{\AA^2}$, 기하 넓이 $3.14\ \mathrm{\AA^2}$ 의 약 5 %.

**의미** s파가 꺼지면 단면적이 기하 넓이의 몇 %로 떨어진다. 실제 원자는 가려진 쿨롱 퍼텐셜이라 깊이 76.7 eV 라는 값에 뜻은 없지만, "안쪽에서 파동이 반 파장(마디 하나)만큼 더 감겨 바깥 위상이 그대로 맞는다"는 구조는 같다.

#### ✔ 바로 확인

1. (O/X) 아주 느린 입자에 대해 단단한 공의 전체 단면적은 $\pi a^2$ 이다.
2. 산란 길이가 $-5.0\ \mathrm{fm}$ 인 계의 에너지 0 단면적은 몇 b 인가?
3. 단단한 공에서 $ka=0.20$ 일 때 $\delta_0$ 는?

<details>
<summary>정답</summary>

1. X — $4\pi a^2$ (그림자의 네 배).
2. $4\pi\times25=314\ \mathrm{fm^2}=3.14\ \mathrm{b}$ (부호는 단면적에 나타나지 않는다)
3. $-0.20\ \mathrm{rad}$

</details>

### ④ 리프먼–슈윙거 식과 보른 근사

#### 미분방정식을 적분 방정식으로

부분파 분석은 낮은 에너지에서 강력하지만, 에너지가 높으면 부분파가 너무 많아진다. 다른 길은 슈뢰딩거 방정식 $(\nabla^2+k^2)\psi=U\psi$ 의 우변을 '원천'으로 보고 그린 함수로 푸는 것이다. 수학 도구 10 '그린 함수 Ⅱ'에서

$$
(\nabla^2+k^2)\,G(\mathbf r)=-\delta^3(\mathbf r)
$$

(이 단원의 부호 약속)의 해 가운데 바깥으로 나가는 것이 $G(\mathbf r)=\dfrac{e^{ikr}}{4\pi r}$ 임을 유수 정리로 얻었다(극을 $k\to k+i\epsilon$ 로 옮긴 처방). 그러면 자유 해 $e^{i\mathbf k\cdot\mathbf r}$ 에 그린 함수의 겹침을 더한

$$
\begin{aligned}
\psi(\mathbf r)&=e^{i\mathbf k\cdot\mathbf r}\\
&\quad-\int\frac{e^{ik\lvert\mathbf r-\mathbf r'\rvert}}{4\pi\lvert\mathbf r-\mathbf r'\rvert}\,U(\mathbf r')\,\psi(\mathbf r')\,d^3r'
\end{aligned}
$$

이 슈뢰딩거 방정식과 '나가는 파동' 경계 조건을 동시에 만족한다. 이것이 **리프먼–슈윙거 식**(Lippmann–Schwinger equation)이다. 미지의 $\psi$ 가 적분 안에도 있으므로 풀린 것은 아니지만, 경계 조건이 식 안에 들어가 있다는 것이 장점이다.

#### 멀리서 본 모양 — 산란 진폭의 정확한 식

검출기는 $r\gg r'$ (표적 크기)에 있다. $\lvert\mathbf r-\mathbf r'\rvert\approx r-\hat{\mathbf r}\cdot\mathbf r'$ 로 두고, 분모에서는 $r$ 만 남긴다. 나가는 방향의 파동 벡터를 $\mathbf k'=k\hat{\mathbf r}$ 라 하면

$$
\begin{aligned}
\psi\to\ &e^{i\mathbf k\cdot\mathbf r}\\
&+\frac{e^{ikr}}{r}\left[-\frac{1}{4\pi}\int e^{-i\mathbf k'\cdot\mathbf r'}U\psi\,d^3r'\right]
\end{aligned}
$$

이고 대괄호가 정확한 $f$ 이다.

$$
f(\theta,\phi)=-\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf k'\cdot\mathbf r'}\,V(\mathbf r')\,\psi(\mathbf r')\,d^3r'
$$

#### 1차 보른 근사

퍼텐셜이 약하면 표적 안의 $\psi$ 가 입사파와 크게 다르지 않을 것이다. $\psi(\mathbf r')\approx e^{i\mathbf k\cdot\mathbf r'}$ 로 바꾸면 운동량 전달 $\mathbf q=\mathbf k'-\mathbf k$ 만 남는다.

$$
\boxed{\begin{aligned}f_\mathrm{B}(\mathbf q)&=-\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf q\cdot\mathbf r}\,V(\mathbf r)\,d^3r\\&=-\frac{m}{2\pi\hbar^2}\,\tilde V(\mathbf q)\end{aligned}}
$$

**산란 진폭은 퍼텐셜의 푸리에 변환이다.** 이 한 줄이 산란 실험이 '현미경'인 이유이다. 운동량 전달 $\hbar q$ 로 재면 크기 $1/q$ 정도의 구조가 보이고, 더 작은 구조를 보려면 $q$ 를 키워야 한다($q\le2k$ 이므로 더 높은 에너지). 탄성 산란이면 $\lvert\mathbf k'\rvert=\lvert\mathbf k\rvert$ 이므로 이등변 삼각형에서

$$
q=2k\sin\frac\theta2
$$

이다. 구 대칭이면 디딤돌 2 로 $f_\mathrm{B}(\theta)=-\dfrac{2m}{\hbar^2q}\displaystyle\int_0^\infty rV(r)\sin(qr)\,dr$.

| 성질 | 1차 보른 근사의 결과 | 까닭 |
|---|---|---|
| $f$ 의 위상 | 실수(구 대칭 $V$) | $\tilde V$ 가 실수. 그래서 광학 정리는 다음 차수에서야 맞는다 |
| 에너지·각 의존 | $q$ 하나로만 | 진폭이 $\mathbf q$ 의 함수 |
| $V\to-V$ | $d\sigma/d\Omega$ 불변 | $\lvert f\rvert^2$ 에 $V^2$ 만 들어간다 |
| 낮은 에너지 | $f\to-\dfrac{m}{2\pi\hbar^2}\int V\,d^3r$ (등방) | $q\to0$ |

#### 언제 믿을 수 있나

근사는 표적 안에서 산란파가 입사파보다 훨씬 작을 때 맞다. 원점에서 리프먼–슈윙거 식의 적분 항을 어림하면 두 가지 조건이 나온다.

- 낮은 에너지($ka\lesssim1$): $\dfrac{m\lvert V_0\rvert a^2}{\hbar^2}\ll1$. 퍼텐셜이 속박 상태를 만들기에 한참 모자랄 만큼 얕아야 한다(구형 우물의 문턱은 $2mV_0a^2/\hbar^2=\pi^2/4$).
- 높은 에너지($ka\gg1$): $\dfrac{\lvert V_0\rvert a}{\hbar v}\ll1$. 입자가 범위 $a$ 를 지나는 시간 $a/v$ 동안 퍼텐셜이 쌓는 위상 $V_0a/\hbar v$ 가 작아야 한다. 에너지가 높을수록 좋아진다.

같은 식을 한 번 더 되먹이면(적분 안의 $\psi$ 에 1차 결과를 넣으면) 2차, 3차 … 보른 근사가 되고, 이 급수를 **보른 급수**라 한다. 그림으로 쓰면 '한 번 산란 + 두 번 산란 + …'이고, 양자 장론의 파인먼 도표가 같은 구조를 가진다.

#### 예제 5 — 얕은 우물에서 보른 근사와 엄밀해

예제 3의 모형에서 $V_0=5.0\ \mathrm{MeV}$ 이다. (1) 보른 진폭을 구하고 $k\to0$ 극한을 쓰시오. (2) 엄밀한 $a_s$ 와 비교하고, 낮은 에너지 조건으로 차이를 설명하시오.

**풀이**
(1) $V=-V_0$ ($r<a$) 이므로
$$
\begin{aligned}
f_\mathrm{B}&=\frac{2mV_0}{\hbar^2q}\int_0^ar\sin qr\,dr\\
&=\frac{2mV_0}{\hbar^2}\,\frac{\sin qa-qa\cos qa}{q^3}
\end{aligned}
$$
$q\to0$ 에서 $\sin x-x\cos x\approx x^3/3$ 이므로 $f_\mathrm{B}\to\dfrac{2mV_0a^3}{3\hbar^2}=\dfrac{K_0^2a^3}{3}$. 수치로 $K_0^2a^2=5.0/10.36=0.483$, $f_\mathrm{B}=0.483\times2.0/3=0.32\ \mathrm{fm}$, 곧 보른 근사의 산란 길이는 $-0.32\ \mathrm{fm}$.
(2) 엄밀: $K_0a=0.6945$, $\tan(0.6945)/0.6945=1.199$, $a_s=2.0(1-1.199)=-0.40\ \mathrm{fm}$. 보른 값이 약 19 % 작다. $mV_0a^2/\hbar^2=0.24$ 로 1보다 아주 작지는 않다. 엄밀식을 전개하면 $a_s=-\tfrac13K_0^2a^3\big(1+\tfrac25K_0^2a^2+\cdots\big)$ 이고, 둘째 항($0.19$)이 바로 2차 보른 보정이다.

**의미** 보른 근사는 '퍼텐셜 세기의 1차'이다. 오차는 $mV_0a^2/\hbar^2$ 정도의 비율로 생긴다. 끌림 우물에서는 더 깊어질수록 파동이 안으로 끌려 들어와 보른 근사보다 더 세게 산란된다.

#### ✔ 바로 확인

1. (O/X) 1차 보른 근사에서는 끌림 퍼텐셜과 그것의 부호를 바꾼 밀침 퍼텐셜이 같은 미분 단면적을 준다.
2. $k=5.0\ \mathrm{\AA^{-1}}$ 인 전자가 $60°$ 로 산란될 때 $q$ 는?
3. 1차 보른 근사의 $f$ 가 실수라면 광학 정리는 왜 어긋나는가?

<details>
<summary>정답</summary>

1. O — $\lvert\tilde V\rvert^2$ 만 들어간다.
2. $q=2\times5.0\times\sin30°=5.0\ \mathrm{\AA^{-1}}$
3. $\mathrm{Im}\,f(0)$ 는 $V^2$ 차수의 양인데 1차 근사는 $V$ 의 1차만 담는다. 광학 정리는 2차 보른 항을 넣어야 같은 차수에서 맞는다.

</details>

### ⑤ 유카와 퍼텐셜과 러더퍼드 공식의 재현

#### 유카와 퍼텐셜의 단면적

$$
V(r)=\beta\,\frac{e^{-\mu r}}{r}
$$

를 **유카와 퍼텐셜**(Yukawa potential)이라 한다. $1/\mu$ 가 힘이 미치는 거리이다. 유카와(湯川)는 핵력을 질량 $m_\pi$ 인 입자의 교환으로 설명하며 $1/\mu=\hbar/m_\pi c$ 를 제안했다($m_\pi c^2\approx140\ \mathrm{MeV}$ 이면 약 $1.4\ \mathrm{fm}$). 원자 속에서 전자가 핵 전하를 가린 퍼텐셜, 금속·플라스마 속의 가려진 쿨롱 퍼텐셜도 이 꼴로 어림한다. 디딤 예제 2 의 $\tilde V=4\pi\beta/(\mu^2+q^2)$ 을 넣으면

$$
\begin{aligned}
f_\mathrm{B}&=-\frac{2m\beta}{\hbar^2}\,\frac{1}{\mu^2+q^2}\\
\frac{d\sigma}{d\Omega}&=\left(\frac{2m\beta}{\hbar^2}\right)^2\frac{1}{\big(\mu^2+4k^2\sin^2\frac\theta2\big)^2}
\end{aligned}
$$

이다. $d\Omega=2\pi\sin\theta\,d\theta$ 로 적분하면($x=\sin^2(\theta/2)$ 로 치환) 전체 단면적은

$$
\sigma=\left(\frac{2m\beta}{\hbar^2}\right)^2\frac{4\pi}{\mu^2(\mu^2+4k^2)}
$$

로 **유한**하다. 각분포는 $\theta\lesssim\theta_0=\mu/k$ 에서 평평하고 그 바깥에서 $1/\sin^4(\theta/2)$ 처럼 떨어진다. 꺾이는 각이 $1/(k\cdot\text{범위})$ 인 것은 파동의 회절 각과 같은 이치이다.

#### 쿨롱 극한 — 러더퍼드 공식

$\mu\to0$, $\beta=Z_1Z_2e^2/4\pi\varepsilon_0$ 로 놓으면 순수한 쿨롱 퍼텐셜이다. $\hbar k=mv$, $E=\hbar^2k^2/2m$ 이므로 $2m\beta/\hbar^2\cdot1/(4k^2)=\beta/(4E)$, 곧

$$
\frac{d\sigma}{d\Omega}=\left(\frac{Z_1Z_2e^2}{16\pi\varepsilon_0E}\right)^2\frac{1}{\sin^4(\theta/2)}
$$

이다. 고전역학 6 '러더퍼드 산란 공식의 유도'의 결과와 **한 글자도 다르지 않다.** $\hbar$ 가 식에서 완전히 지워졌다. 쿨롱 퍼텐셜에는 길이 눈금이 없어서, $\hbar$ 를 넣어 만들 수 있는 무차원 조합이 하나뿐($\eta=Z_1Z_2e^2/4\pi\varepsilon_0\hbar v$, **좀머펠트 변수**)이기 때문이다.

> [!IMPORTANT]
> **러더퍼드 공식은 세 번 맞는다.** 고전 궤도 계산, 1차 보른 근사, 그리고 쿨롱 문제의 엄밀한 양자 풀이가 모두 같은 $\lvert f\rvert^2$ 을 준다. 엄밀해의 진폭에는 로그 위상 $e^{-i\eta\ln\sin^2(\theta/2)}$ 이 더 붙지만 크기는 같다. 그래서 알파 입자–금 핵처럼 $\eta\gg1$ 이어서 보른 근사의 조건이 성립하지 않는 경우에도 러더퍼드 공식이 맞는다. 다만 순수한 쿨롱 퍼텐셜은 범위가 무한하여 전체 단면적이 발산하고 $\theta\to0$ 의 점근 꼴도 보통의 구면파가 아니다. 실제로는 원자 전자의 가림이 이 발산을 막는다(위의 유한한 $\sigma$).

#### 형상 인자 — 「원자핵의 성질」로 가는 다리

전하가 점이 아니라 밀도 $\rho_c(\mathbf r)$ ($\int\rho_c=1$)로 퍼져 있으면, 쿨롱 퍼텐셜은 점전하 퍼텐셜과 $\rho_c$ 의 합성곱이다. 합성곱의 푸리에 변환은 곱이므로(수학 도구 10 '합성곱')

$$
\frac{d\sigma}{d\Omega}=\left(\frac{d\sigma}{d\Omega}\right)_\text{러더퍼드}\lvert F(q)\rvert^2,\qquad F(q)=\int\rho_c(\mathbf r)e^{-i\mathbf q\cdot\mathbf r}d^3r
$$

이다. **형상 인자** $F(q)$ 가 러더퍼드 공식에서 벗어나는 정도로 전하 분포를 잰다. 전자 산란으로 원자핵의 전하 분포를 재는 본론은 「원자핵의 성질」에서 다룬다. 원자 속 전자 구름이 핵을 가리는 효과도 같은 식으로 쓸 수 있다(문제 15).

#### 예제 6 — 가려진 탄소 핵에 흩어지는 5.0 keV 전자

$5.0\ \mathrm{keV}$ 전자가 탄소 원자($Z=6$)에 산란된다. 전자 구름의 가림을 유카와 꼴로 어림하고 가림 거리는 토머스–페르미 모형의 길이 $R=0.885\,a_0Z^{-1/3}$ 로 둔다. (1) $k$, $R$, 꺾이는 각 $\theta_0=1/kR$ 을 구하시오. (2) $\theta=1°$, $5°$, $30°$ 에서 가림이 있을 때와 없을 때(러더퍼드)의 $d\sigma/d\Omega$ 비를 구하시오. (3) 전체 단면적은? (4) 보른 근사를 쓸 만한지 $\eta$ 로 판단하시오. ($\hbar^2/2m_e=0.0381\ \mathrm{eV\cdot nm^2}$, $a_0=0.05292\ \mathrm{nm}$)

**풀이**
(1) $k=\sqrt{5000/0.0381}=362\ \mathrm{nm^{-1}}$ (파장 $17\ \mathrm{pm}$). $R=0.885\times0.05292/6^{1/3}=0.0258\ \mathrm{nm}$, $\mu=1/R$. $\theta_0=1/(362\times0.0258)=0.107\ \mathrm{rad}=6.1°$.
(2) 비는 $\left(\dfrac{q^2}{\mu^2+q^2}\right)^2$, $q=2k\sin(\theta/2)$. $1°$: $qR=0.163$, 비 $=6.7\times10^{-4}$. $5°$: $qR=0.814$, 비 $=0.16$. $30°$: $qR=4.83$, 비 $=0.92$.
(3) 전자–핵이므로 $\beta=-Ze^2/4\pi\varepsilon_0$ 이고 $a_0=4\pi\varepsilon_0\hbar^2/m_ee^2$ 에서 $2m\lvert\beta\rvert/\hbar^2=2Z/a_0$. 따라서
$$
\begin{aligned}
\sigma&=\frac{16\pi Z^2}{a_0^2}\,\frac{1}{\mu^2(\mu^2+4k^2)}\\
&=8.2\times10^{-4}\ \mathrm{nm^2}=0.082\ \mathrm{\AA^2}
\end{aligned}
$$
(4) $v/c=\sqrt{2\times5.0/511}=0.140$, $\eta=Z\alpha c/v=6/(137.04\times0.140)=0.31$. 1보다 작아 1차 근사로 어림할 만하다(비상대론 근사도 약 2 % 수준의 오차).

**의미** 가림은 $\theta_0$ 아래의 작은 각에서만 중요하고, $30°$ 에서는 러더퍼드 값의 92 % 이다. 전자 현미경에서 높은 각으로 산란된 전자의 세기가 원자 번호에 민감한(대략 $Z^2$ 에 가까운) 까닭이 이 식에 있다(STEP 6). 같은 각의 러더퍼드 값은 $\big(Ze^2/4\pi\varepsilon_0\cdot\tfrac{1}{4E}\big)^2/\sin^4 15°=4.2\times10^{-5}\ \mathrm{nm^2/sr}$ 이다.

<!-- 그림 요청: 예제 6의 각분포. 가로축 θ (0.5°~60°, 로그 눈금), 세로축 dσ/dΩ (nm²/sr, 로그 눈금 10⁻⁶~10³; 60° 의 러더퍼드 값이 3.0×10⁻⁶, 0.5° 에서 약 5×10²). 점선: 러더퍼드 (Z e²/4πε₀ /4E)² / sin⁴(θ/2), 4E = 20 keV, Z e²/4πε₀ = 8.64 eV·nm. 실선: 가려진 결과 (2Z/a₀)² / (μ² + q²)², μ = 38.8 nm⁻¹, q = 724 sin(θ/2) nm⁻¹. θ₀ = 6.1° 에 세로 점선과 "θ₀ = 1/kR" 이름표. 작은 각에서 실선이 평평해지고(θ → 0 에서 0.0227 nm²/sr 근처) 30° 근처에서 두 선이 거의 겹치는 모습. -->

#### ✔ 바로 확인

1. (O/X) 유카와 퍼텐셜의 1차 보른 전체 단면적은 무한대이다.
2. 빈칸: 러더퍼드 공식에 $\hbar$ 가 나타나지 않는 까닭은 쿨롱 퍼텐셜에 (    ) 눈금이 없기 때문이다.
3. 유카와 퍼텐셜의 미분 단면적이 $\theta=0$ 일 때의 절반이 되는 $q$ 는 $\mu$ 의 몇 배인가?

<details>
<summary>정답</summary>

1. X — $\mu>0$ 이면 유한하다. 발산은 $\mu\to0$ (순수 쿨롱)에서.
2. 길이
3. $(\mu^2+q^2)^2=2\mu^4$ 에서 $q=\mu\sqrt{\sqrt2-1}=0.64\mu$

</details>

### ⑥ 얽힘과 EPR 논증

#### 곱 상태와 얽힌 상태

두 입자의 상태가 $\lvert\psi\rangle=\lvert a\rangle\otimes\lvert b\rangle$ 처럼 각자의 상태의 곱으로 쓰이면 **곱 상태**(product state), 어떻게 해도 그렇게 쓸 수 없으면 **얽힌 상태**(entangled state)라 한다. 두 큐비트에서 $\lvert\psi\rangle=\sum_{ij}c_{ij}\lvert ij\rangle$ 가 곱 상태 $(\alpha_0\lvert0\rangle+\alpha_1\lvert1\rangle)(\beta_0\lvert0\rangle+\beta_1\lvert1\rangle)$ 이면 $c_{ij}=\alpha_i\beta_j$ 이므로 계수 행렬 $C=(c_{ij})$ 의 두 행이 비례한다. 따라서

$$
\text{곱 상태}\iff\det C=c_{00}c_{11}-c_{01}c_{10}=0
$$

이다. 벨 상태는 모두 $\lvert\det C\rvert=\tfrac12$ 로, 가장 많이 얽힌 상태이다. 얽힌 상태에서는 디딤 예제 3 처럼 부분계의 $\hat\rho_A$ 가 섞인 상태가 된다. 곱 상태이면 $\hat\rho_A=\lvert a\rangle\langle a\rvert$ 로 순수하다. 같은 얽힘을 측정 결과로 보면, 두 입자의 결과 사이에 고전적인 '미리 정해 둔 짝'으로 설명되지 않는 상관이 있다는 뜻이고, 이것이 ⑦의 주제이다.

#### 단일항의 상관

단일항 $\lvert\Psi^-\rangle$ 에서 앨리스는 방향 $\mathbf a$, 밥은 방향 $\mathbf b$ 로 스핀을 재고 결과를 $\pm1$ (단위 $\hbar/2$)로 적는다. 결과의 곱의 평균, **상관 계수** $E(\mathbf a,\mathbf b)=\langle(\boldsymbol\sigma\cdot\mathbf a)\otimes(\boldsymbol\sigma\cdot\mathbf b)\rangle$ 를 구하자. 단일항은 회전해도 변하지 않으므로(양자역학 7) $\mathbf a=\hat{\mathbf z}$, $\mathbf b$ 는 $xz$ 평면에서 $z$ 축과 각 $\theta_{ab}$ 로 놓아도 된다. $(\sigma_z\otimes\sigma_z)\lvert\Psi^-\rangle=-\lvert\Psi^-\rangle$, $(\sigma_z\otimes\sigma_x)\lvert\Psi^-\rangle$ 은 $\lvert\Psi^-\rangle$ 과 직교하므로

$$
\begin{aligned}
E(\mathbf a,\mathbf b)&=\cos\theta_{ab}\langle\sigma_z\sigma_z\rangle+\sin\theta_{ab}\langle\sigma_z\sigma_x\rangle\\
&=-\cos\theta_{ab}=-\mathbf a\cdot\mathbf b
\end{aligned}
$$

이다. 같은 방향($\theta_{ab}=0$)이면 언제나 반대, 직각이면 상관이 없다. 결과가 같을 확률은 $P_\text{같음}=\tfrac12(1+E)=\sin^2(\theta_{ab}/2)$ 이다.

#### EPR 논증

1935년 아인슈타인(Einstein)·포돌스키(Podolsky)·로젠(Rosen)은 위치와 운동량이 얽힌 두 입자로 논증을 폈다. 여기서는 봄(Bohm)이 스핀으로 바꾼 판으로 쓴다.

1. **완벽한 상관**: 단일항에서 앨리스가 $z$ 로 재어 $+1$ 을 얻으면, 밥의 $z$ 결과가 $-1$ 이라는 것을 **밥을 전혀 건드리지 않고** 확실히 예측할 수 있다. $x$ 로 재도 마찬가지이다.
2. **실재의 기준**: "계를 교란하지 않고 확실히 예측할 수 있는 물리량에는 그에 대응하는 실재의 요소가 있다."
3. **국소성**: 멀리 떨어진 앨리스가 무엇을 재기로 정하든 밥의 입자는 영향을 받지 않는다.
4. 따라서 밥의 입자는 $S_z$ 값과 $S_x$ 값을 **동시에** 미리 가지고 있어야 한다. 그런데 양자역학은 $[\hat S_x,\hat S_z]\neq0$ 이라 두 값을 동시에 주지 않는다. 그러므로 양자역학의 기술은 **불완전**하다.

EPR 의 결론은 '양자역학이 틀렸다'가 아니라 '더 완전한 이론(숨은 변수 $\lambda$)이 있어야 한다'였다. 보어(Bohr)는 측정 장치의 배치까지 포함해야 물리량을 말할 수 있다고 답했지만, 당시에는 어느 쪽이 옳은지 가릴 실험이 없어 보였다. 1964년 벨(Bell)은 **국소적인 숨은 변수 이론이면 반드시 지켜야 하는 부등식**을 찾아 이 논쟁을 실험의 문제로 바꾸었다.

<!-- 그림 요청: EPR–봄 실험 배치. 가운데 원천(별 모양 "단일항 원천")에서 왼쪽·오른쪽으로 입자가 날아간다. 왼쪽 끝에 앨리스의 슈테른–게를라흐 장치(자석 기호, 방향 화살표 a 를 돌릴 수 있게 원형 눈금 표시)와 두 출구 "+1", "−1" 의 검출기, 오른쪽 끝에 밥의 장치(방향 b). 두 장치 사이 거리 L 을 긴 화살표로 표시하고 "결과는 각자 무작위, 곱의 평균 E(a,b) 를 비교"라는 설명을 아래에 단다. 두 장치 위에 각 θ_ab 를 보여 주는 작은 화살표 쌍을 그린다. -->

#### 예제 7 — 얽혔는가, 상관은 얼마인가

(1) $\lvert\chi_1\rangle=\tfrac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle)$, $\lvert\chi_2\rangle=\tfrac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle-\lvert11\rangle)$ 가 얽힌 상태인지 판정하고, $\lvert\chi_2\rangle$ 의 $\hat\rho_A$ 를 구하시오. (2) 단일항에서 $\theta_{ab}=60°$ 일 때 $E$ 와 두 결과가 같을 확률은?

**풀이**
(1) $\lvert\chi_1\rangle$: $\det C=\tfrac14(1\cdot1-1\cdot1)=0$ — 곱 상태이다. 실제로 $\lvert\chi_1\rangle=\lvert+\rangle\lvert+\rangle$, $\lvert+\rangle=(\lvert0\rangle+\lvert1\rangle)/\sqrt2$. $\lvert\chi_2\rangle$: $\det C=\tfrac14(-1-1)=-\tfrac12\neq0$ — 얽힌 상태이다. $(\rho_A)_{00}=\tfrac14(1+1)=\tfrac12$, $(\rho_A)_{11}=\tfrac12$, $(\rho_A)_{01}=c_{00}c_{10}^*+c_{01}c_{11}^*=\tfrac14(1-1)=0$. $\hat\rho_A=\tfrac12\hat1$ 로 최대로 얽혀 있다($\lvert\det C\rvert=\tfrac12$).
(2) $E=-\cos60°=-0.50$, $P_\text{같음}=\sin^230°=0.25$.

**의미** 부호 하나가 곱 상태와 최대 얽힘을 가른다. 얽힘은 겉모양(몇 항인가)이 아니라 계수 사이의 관계로 정해진다. $\lvert\chi_2\rangle$ 은 아다마르 게이트로 벨 상태를 바꾼 것이다(⑪).

#### ✔ 바로 확인

1. (O/X) $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert01\rangle)$ 은 얽힌 상태이다.
2. 단일항에서 두 사람이 서로 $90°$ 다른 방향으로 재면 상관 계수는?
3. EPR 논증에서 쓴 두 가정을 쓰시오.

<details>
<summary>정답</summary>

1. X — $\lvert0\rangle\otimes\tfrac{1}{\sqrt2}(\lvert0\rangle+\lvert1\rangle)$, $\det C=0$.
2. $-\cos90°=0$
3. 실재의 기준(교란 없이 확실히 예측되면 실재의 요소가 있다)과 국소성(멀리 떨어진 측정의 선택이 영향을 주지 않는다).

</details>

### ⑦ 벨 부등식 — CHSH 부등식의 유도와 양자 예측 $2\sqrt2$

#### 국소 숨은 변수 이론의 틀

EPR 이 바란 이론을 가장 일반적으로 써 보자. 원천에서 짝마다 숨은 변수 $\lambda$ 가 확률 분포 $\rho(\lambda)$ ($\rho\ge0$, $\int\rho\,d\lambda=1$)로 정해져 두 입자에 실려 간다. 앨리스의 결과는 자기 장치의 방향과 $\lambda$ 만으로 정해지고 $A(\mathbf a,\lambda)=\pm1$, 밥의 결과는 $B(\mathbf b,\lambda)=\pm1$ 이다. **국소성**은 $A$ 가 $\mathbf b$ 에, $B$ 가 $\mathbf a$ 에 의존하지 않는다는 것이고, **측정 선택의 자유**는 $\rho(\lambda)$ 가 $\mathbf a$, $\mathbf b$ 에 의존하지 않는다는 것이다. 그러면 상관 계수는

$$
E(\mathbf a,\mathbf b)=\int\rho(\lambda)\,A(\mathbf a,\lambda)\,B(\mathbf b,\lambda)\,d\lambda
$$

이다. $\lambda$ 가 무엇인지, 몇 개인지, 어떤 법칙을 따르는지는 묻지 않는다.

#### CHSH 부등식의 유도

앨리스는 $\mathbf a$, $\mathbf a'$ 중 하나, 밥은 $\mathbf b$, $\mathbf b'$ 중 하나를 고른다. 같은 $\lambda$ 에 대해 네 값 $A=A(\mathbf a,\lambda)$, $A'$, $B$, $B'$ 이 모두 $\pm1$ 로 정해져 있으므로

$$
\begin{aligned}
s(\lambda)&=A(B-B')+A'(B+B')
\end{aligned}
$$

를 생각하자. $B$ 와 $B'$ 이 같으면 첫 괄호가 0, 둘째가 $\pm2$ 이고, 다르면 첫 괄호가 $\pm2$, 둘째가 0 이다. 어느 경우든 $s(\lambda)=\pm2$ 이다. 이것을 $\rho(\lambda)$ 로 평균하면 평균의 절댓값은 최댓값을 넘지 못하므로

$$
\boxed{\begin{aligned}S&=E(\mathbf a,\mathbf b)-E(\mathbf a,\mathbf b')\\&\quad+E(\mathbf a',\mathbf b)+E(\mathbf a',\mathbf b')\\ \lvert S\rvert&\le2\end{aligned}}
$$

이다. **CHSH 부등식**(클라우저·혼·시모니·홀트, 1969)이다. 유도에 쓴 것은 (가) 결과가 측정 전에 $\lambda$ 로 정해져 있다(실재성), (나) 한쪽 결과가 다른 쪽 설정에 무관하다(국소성), (다) 설정을 $\lambda$ 와 무관하게 고른다(선택의 자유) — 이 세 가지뿐이다. 양자역학이 무엇이든, 실험 결과가 $\lvert S\rvert>2$ 이면 이 세 가정 중 적어도 하나가 틀린 것이다.

#### 양자역학의 예측

단일항이면 $E=-\cos\theta$ 이다. 네 방향을 한 평면에 두고 각을 $\mathbf a=0°$, $\mathbf b=45°$, $\mathbf a'=90°$, $\mathbf b'=135°$ 로 고르면

$$
\begin{aligned}
S&=-\cos45°+\cos135°-\cos45°-\cos45°\\
&=-4\cdot\frac{1}{\sqrt2}=-2\sqrt2\approx-2.83
\end{aligned}
$$

로 고전 한계 2를 41 % 넘는다. 이웃한 설정 사이의 각이 모두 $\theta$ ($\mathbf a$–$\mathbf b$, $\mathbf b$–$\mathbf a'$, $\mathbf a'$–$\mathbf b'$ 이 $\theta$, $\mathbf a$–$\mathbf b'$ 이 $3\theta$)이면 $\lvert S\rvert=3\cos\theta-\cos3\theta$ 이고, 미분하면 $\sin\theta=\sin3\theta$ 에서 $\theta=45°$ 일 때 최대 $2\sqrt2$ 이다. 양자역학이 어떤 상태와 측정으로도 $2\sqrt2$ 를 넘지 못한다는 것을 **치렐손 한계**라 한다(문제 17).

> [!NOTE]
> 광자의 편광으로 실험할 때는 $\lvert\Phi^+\rangle=\tfrac{1}{\sqrt2}(\lvert HH\rangle+\lvert VV\rangle)$ 에서 편광자 각 $\alpha$, $\beta$ 로 재어 $E=\cos2(\alpha-\beta)$ 이다. 편광은 '반각'이 아니라 각 그대로 들어가므로 최적 각이 $0°$, $22.5°$, $45°$, $67.5°$ 로 절반이 된다(문제 8).

<!-- 그림 요청: 상관 계수 곡선. 가로축 두 장치 사이 각 θ (0°~180°), 세로축 E(θ) (−1~1). 실선: 양자역학 단일항 E = −cos θ. 파선: 가장 단순한 국소 숨은 변수 모형(λ 를 원 위 무작위 방향으로 두고 A = sign(a·λ), B = −sign(b·λ)) 의 E = −1 + 2θ/π (θ = 0 에서 −1, 90° 에서 0, 180° 에서 +1 인 직선). θ = 45° 와 135° 에 세로 점선, 45° 에서 두 곡선의 값 −0.707 과 −0.5 를 표시하고 그 차이를 화살표로 강조한다. -->

<!-- 시뮬레이션 요청: CHSH 실험 도구. 조작: 앨리스의 두 설정 a, a′ 와 밥의 두 설정 b, b′ 의 각도(0~180°, 원형 다이얼 4개; 처음 값은 최적이 아닌 a = 0°, a′ = 60°, b = 30°, b′ = 150° 로 두고 '최적 각' 버튼이나 최적 각 눈금 표시는 두지 않는다), 얽힌 상태 선택(스핀 단일항 E = −cos θ / 광자 Φ⁺ E = cos 2θ), 상태의 가시도 V (0.5~1, E 에 곱한다), 국소 숨은 변수 모형 선택(위 그림의 sign 모형). '짝 1000쌍 쏘기' 버튼을 누를 때마다 각 짝에 대해 네 조합 중 하나를 무작위로 골라 결과 (±1, ±1) 를 양자 확률 P(같음) = (1 + E)/2 로 또는 숨은 변수 모형으로 뽑는다. 화면: 네 조합별 N₊₊, N₊₋, N₋₊, N₋₋ 표와 E 값, 누적 S 와 통계 오차 막대가 시간에 따라 쌓이는 그래프(y = ±2 고전 한계, ±2√2 치렐손 한계 가로선). 숨은 변수 모형은 어떤 각을 골라도 |S| ≤ 2 에 머물고, 양자 모형은 사용자가 각을 맞춰 가면 |S| 가 2 를 넘어 2√2 가까이 가고, 가시도 V 를 낮추면 위반이 사라지는 것을 보여 준다(V 의 문턱 값은 화면에 미리 적지 않는다). 기존 mj-measurement-basis(한 큐비트의 측정 기저)와 달리 두 입자 상관과 CHSH 조합을 다루는 도구이다. -->

#### 예제 8 — 모의 자료로 $S$ 구하기

다음은 단일항 원천으로 얻은 **모의 자료**(설정마다 약 1000쌍)이다. 각 설정의 $E=(N_{++}+N_{--}-N_{+-}-N_{-+})/N$ 과 $S$, 통계 오차를 구하고, 고전 한계를 몇 표준 편차 넘는지 판정하시오. 각은 위와 같다.

| 설정 | $N_{++}$ | $N_{+-}$ | $N_{-+}$ | $N_{--}$ |
|---|---|---|---|---|
| $(\mathbf a,\mathbf b)$ | 110 | 412 | 398 | 104 |
| $(\mathbf a,\mathbf b')$ | 398 | 95 | 118 | 405 |
| $(\mathbf a',\mathbf b)$ | 102 | 401 | 421 | 96 |
| $(\mathbf a',\mathbf b')$ | 108 | 389 | 412 | 111 |

**풀이** $E(\mathbf a,\mathbf b)=(214-810)/1024=-0.582$, $E(\mathbf a,\mathbf b')=(803-213)/1016=+0.581$, $E(\mathbf a',\mathbf b)=(198-822)/1020=-0.612$, $E(\mathbf a',\mathbf b')=(219-801)/1020=-0.571$.
$S=-0.582-0.581-0.612-0.571=-2.35$.
결과의 곱이 $\pm1$ 인 시행의 평균이므로 $E$ 하나의 분산은 $(1-E^2)/N$ 이다. 네 설정은 서로 다른 짝으로 재었으므로 분산을 더해 $\sigma_S=\sqrt{\sum(1-E_i^2)/N_i}=0.051$. 고전 한계를 $(2.35-2)/0.051=6.8$ 표준 편차 넘는다.

**의미** 측정된 $\lvert E\rvert\approx0.59$ 는 이상적인 $0.707$ 보다 작다. 원천의 불완전함과 배경 잡음으로 상관의 가시도 $\mathcal V\approx0.83$ 이 곱해진 셈이고, $\lvert S\rvert=2\sqrt2\,\mathcal V$ 이므로 $\mathcal V>1/\sqrt2\approx0.71$ 이어야 위반이 보인다. 실제 실험은 이 가시도를 높이고 짝의 수를 늘려 수십 표준 편차의 위반을 얻는다.

#### ✔ 바로 확인

1. (O/X) CHSH 부등식의 유도에는 양자역학의 식이 하나도 쓰이지 않는다.
2. 단일항에서 $\mathbf a=\mathbf b$, $\mathbf a'=\mathbf b'$ 이고 $\mathbf a\perp\mathbf a'$ 이면 $S$ 는?
3. 가시도 $\mathcal V=0.90$ 인 원천으로 최적 각에서 얻는 $\lvert S\rvert$ 는?

<details>
<summary>정답</summary>

1. O — $\pm1$ 값과 국소성·실재성·선택의 자유만 쓴다.
2. $E(\mathbf a,\mathbf b)=-1$, $E(\mathbf a,\mathbf b')=0$, $E(\mathbf a',\mathbf b)=0$, $E(\mathbf a',\mathbf b')=-1$ 이므로 $S=-2$ (위반 없음)
3. $2\sqrt2\times0.90=2.55$

</details>

### ⑧ 벨 실험과 허점

#### 반세기의 실험

| 시기 | 실험 | 무엇을 보였나 |
|---|---|---|
| 1972 | 프리드먼(Freedman)·클라우저(Clauser): 칼슘 원자의 연쇄 방출로 만든 광자 짝 | 벨 부등식의 위반을 처음 관측 |
| 1981~1982 | 아스페(Aspect) 등(프랑스 오르세): 같은 종류의 광자 짝, 마지막 실험에서는 광자가 날아가는 동안 편광자 설정을 빠르게 바꿈 | 큰 통계적 유의성의 위반, 국소성 허점을 처음으로 겨냥 |
| 1998 | 차일링거(Zeilinger) 등(오스트리아 인스브루크): 약 400 m 떨어진 두 측정소에서 설정을 무작위로 빠르게 고름 | 국소성 허점을 더 엄격하게 닫음 |
| 2015 | 네덜란드 델프트(약 1.3 km 떨어진 두 다이아몬드 결함의 전자 스핀), 오스트리아 빈과 미국 NIST(광자, 고효율 검출기) | 국소성과 검출 허점을 **한 실험에서 동시에** 닫은 '허점 없는' 위반 |
| 2022 | 노벨 물리학상: 아스페, 클라우저, 차일링거 | "얽힌 광자 실험으로 벨 부등식의 위반을 확립하고 양자 정보 과학을 개척한 공로" |

델프트 실험은 짝을 만드는 효율이 낮아 시행 수가 약 250번에 그쳤고 $S\approx2.4$ (오차 약 0.2)를 얻었다. 광자 실험들은 훨씬 많은 시행으로 매우 작은 우연 확률을 보고했다.

#### 허점

실험이 위반을 보여도, 실험이 유도의 가정을 그대로 구현하지 못하면 국소 숨은 변수 이론이 빠져나갈 '허점'(loophole)이 남는다.

- **국소성(통신) 허점**: 앨리스의 설정 선택과 결과 기록이 끝나기 전에 그 정보가 빛의 속도로 밥에게 닿을 수 있으면, 숨은 변수가 서로 '연락'했다고 볼 수 있다. 두 측정 사건이 **공간꼴로 떨어져 있어야** 한다(고전역학 「특수 상대성 이론」). 설정은 짝이 날아가는 동안 무작위로 골라야 한다.
- **검출(공정 표본) 허점**: 검출기가 일부 짝만 잡으면, 숨은 변수가 '불리한 짝은 검출되지 않게' 고를 수 있다. CHSH 에서 최대 얽힘 상태로 이 허점을 닫으려면 검출 효율이 $2/(1+\sqrt2)=2(\sqrt2-1)\approx82.8\ \%$ 를 넘어야 한다. 최대로 얽히지 않은 상태와 다른 꼴의 부등식(에버하드(Eberhard), 1993)을 쓰면 문턱이 $2/3$ 까지 내려간다.
- **선택의 자유 허점**: 설정을 고르는 난수 자체가 $\lambda$ 와 상관되어 있을 가능성. 원리적으로 완전히 닫을 수는 없고, 멀리 떨어진 별빛으로 설정을 고르는 실험 등으로 그 가능성을 수백 년 이전의 과거로 밀어냈다.

#### 예제 9 — 공간꼴 조건과 검출 효율

(1) 델프트 실험처럼 두 측정소가 $1.3\ \mathrm{km}$ 떨어져 있다. 한쪽의 설정 선택부터 결과 기록까지 허용되는 최대 시간은? (2) 검출 효율이 $\eta_d$ 일 때 두 쪽 모두 검출되는 짝의 비율이 $\eta_d^2$ 이다. $\eta_d=0.75$ 이면 짝의 몇 %가 버려지고, 최대 얽힘 상태의 CHSH 검사로 이 실험이 검출 허점을 닫을 수 있는가?

**풀이**
(1) $t=L/c=1.3\times10^3/2.998\times10^8=4.3\ \mathrm{\mu s}$. 선택·측정·기록이 모두 이보다 짧아야 한다(실제로는 원천에서 각 측정소까지 거리 차이를 고려해 더 빠듯하다).
(2) $1-0.75^2=0.44$, 곧 44 % 가 버려진다. $0.75<0.828$ 이므로 최대 얽힘 상태의 CHSH 로는 검출 허점을 닫지 못한다. 문턱 $2/3$ 인 에버하드 부등식이라면 넘는다. 2015년 광자 실험들은 고효율 초전도 검출기를 쓰고도 전체 효율이 약 75~80 % 였으므로, 최대로 얽히지 않은 상태와 에버하드 꼴의 부등식을 썼다. 전자 스핀 실험은 효율이 거의 1인 단일 스핀 판독을 썼다.

#### ✔ 바로 확인

1. (O/X) 2015년 이전의 실험은 모두 벨 부등식을 위반하지 못했다.
2. 국소성 허점을 닫으려면 두 측정 사건이 어떤 관계로 떨어져 있어야 하는가?
3. 2022년 노벨 물리학상을 받은 세 사람은?

<details>
<summary>정답</summary>

1. X — 1972년부터 위반은 관측되었다. 2015년 실험은 주요 허점을 동시에 닫은 것이다.
2. 공간꼴(빛 신호가 서로에게 닿기 전에 측정이 끝나는 관계)
3. 아스페, 클라우저, 차일링거

</details>

### ⑨ 측정 문제와 결어긋남

#### 무엇이 문제인가

양자역학 3 의 규칙은 두 가지 변화를 말한다. 측정 사이에는 슈뢰딩거 방정식에 따른 **유니터리** 변화, 측정에서는 확률적인 **무너짐**(투영. 파동 함수의 붕괴라고도 한다). 그런데 측정 장치도 원자로 되어 있다. 장치를 계에 포함해 슈뢰딩거 방정식으로 기술하면 어떻게 될까? 스핀 $\alpha\lvert\uparrow\rangle+\beta\lvert\downarrow\rangle$ 을 재는 장치가 처음에 '준비' 상태 $\lvert M_0\rangle$ 이고, $\lvert\uparrow\rangle\lvert M_0\rangle\to\lvert\uparrow\rangle\lvert M_\uparrow\rangle$, $\lvert\downarrow\rangle\lvert M_0\rangle\to\lvert\downarrow\rangle\lvert M_\downarrow\rangle$ 처럼 바늘이 움직인다고 하자. 선형성 때문에

$$
\big(\alpha\lvert\uparrow\rangle+\beta\lvert\downarrow\rangle\big)\lvert M_0\rangle\;\to\;\alpha\lvert\uparrow\rangle\lvert M_\uparrow\rangle+\beta\lvert\downarrow\rangle\lvert M_\downarrow\rangle
$$

이다. 바늘이 위와 아래를 **동시에** 가리키는 얽힌 상태가 된다. 그러나 실험자는 늘 하나의 결과를 본다. 이 차이, 곧 "언제, 어떻게, 왜 하나의 결과가 정해지는가, 그리고 확률이 왜 $\lvert\alpha\rvert^2$ 인가"가 **측정 문제**(measurement problem)이다. 장치를 보는 사람까지 포함해도 사슬은 계속 길어질 뿐이다(폰 노이만 사슬).

#### 밀도 연산자 — 순수한 상태와 섞인 상태

스핀 하나의 2×2 밀도 연산자는

$$
\hat\rho=\begin{pmatrix}\rho_{\uparrow\uparrow}&\rho_{\uparrow\downarrow}\\ \rho_{\downarrow\uparrow}&\rho_{\downarrow\downarrow}\end{pmatrix},\qquad \mathrm{Tr}\,\hat\rho=1,\quad \hat\rho^\dagger=\hat\rho
$$

이고 확률은 $P(a)=\mathrm{Tr}(\hat\rho\hat P_a)$ 이다. 순수한 상태 $\alpha\lvert\uparrow\rangle+\beta\lvert\downarrow\rangle$ 이면 $\rho_{\uparrow\downarrow}=\alpha\beta^*$ 이고, 반반 섞인 상태(반은 $\lvert\uparrow\rangle$, 반은 $\lvert\downarrow\rangle$ 로 준비한 모음)이면 $\rho_{\uparrow\downarrow}=0$ 이다. 대각 원소(**모집단**)는 $z$ 측정 확률이라 두 경우가 같고, 비대각 원소(**결맞음**)가 $x$ 방향 측정 같은 간섭을 정한다. 순도 $\mathrm{Tr}\,\hat\rho^2$ 은 순수한 상태에서 1, 그 밖에서는 1보다 작다(2×2 에서 최소 $\tfrac12$). 블로흐 벡터 $\mathbf r$ 로 $\hat\rho=\tfrac12(\hat1+\mathbf r\cdot\boldsymbol\sigma)$ 라 쓰면 $\mathrm{Tr}\,\hat\rho^2=\tfrac12(1+\lvert\mathbf r\rvert^2)$ 이고, 순수한 상태는 블로흐 구의 겉면($\lvert\mathbf r\rvert=1$), 섞인 상태는 속이다.

#### 결어긋남

장치(또는 공기 분자, 열복사 같은 환경) 상태 $\lvert E_\uparrow\rangle$, $\lvert E_\downarrow\rangle$ 와 얽힌 뒤 스핀만의 밀도 연산자를 부분 대각합으로 구하면

$$
\hat\rho_S=\begin{pmatrix}\lvert\alpha\rvert^2&\alpha\beta^*\langle E_\downarrow\vert E_\uparrow\rangle\\ \alpha^*\beta\langle E_\uparrow\vert E_\downarrow\rangle&\lvert\beta\rvert^2\end{pmatrix}
$$

이다. 환경이 '어느 쪽이었는지'를 잘 기록할수록 두 환경 상태가 직교에 가까워지고 결맞음이 사라진다. 환경 입자 $N$ 개가 각각 겹침 $\varepsilon_1$ 만큼만 구별해도 전체 겹침은 $\varepsilon_1^N$ 이므로, 거시적인 물체에서는 결맞음이 상상할 수 없이 빠르게(흔히 $e^{-t/\tau_D}$ 꼴로) 사라진다. 이것이 **결어긋남**(decoherence)이다. 양자역학 7 의 연속 슈테른–게를라흐 실험에서 '통로 기록이 남으면 간섭이 사라진다'고 한 것, 이중 슬릿에서 어느 슬릿을 지났는지 알면 무늬가 사라지는 것이 모두 이 식이다.

> [!WARNING]
> **결어긋남이 측정 문제를 다 풀지는 않는다.** 결어긋남은 간섭이 왜 보이지 않는지, 왜 특정한 기저(바늘의 위치처럼 환경과 잘 짝지어지는 '포인터 기저')가 고전적으로 보이는지를 슈뢰딩거 방정식만으로 설명한다. 그러나 전체(계 + 환경)는 여전히 두 갈래가 모두 있는 순수한 상태이고, $\hat\rho_S$ 의 대각 행렬은 '둘 중 하나가 정해졌는데 모를 뿐'인 섞임과 **수학적으로 같아 보일 뿐**이다. 왜 하나의 결과를 보는가에 대한 답은 아래의 해석들이 저마다 다르게 준다.

#### 예제 10 — 반쯤 기록된 경로

스핀 $\tfrac{1}{\sqrt2}(\lvert\uparrow\rangle+\lvert\downarrow\rangle)$ 이 환경과 짝지어져 $\langle E_\downarrow\vert E_\uparrow\rangle=\varepsilon=0.60$ (실수)이 되었다. (1) $\hat\rho_S$ 와 순도 (2) $\hat S_x$ 를 재어 $+\hbar/2$ 가 나올 확률 (3) 블로흐 벡터의 길이를 구하시오.

**풀이**
(1) $\hat\rho_S=\begin{pmatrix}0.50&0.30\\0.30&0.50\end{pmatrix}$, $\mathrm{Tr}\,\hat\rho_S^2=2(0.25)+2(0.09)=0.68$.
(2) $\lvert+x\rangle=(1,1)/\sqrt2$, $P=\tfrac12(\rho_{\uparrow\uparrow}+\rho_{\downarrow\downarrow}+2\rho_{\uparrow\downarrow})=\tfrac12(1+0.60)=0.80$.
(3) $\mathbf r=(2\mathrm{Re}\,\rho_{\uparrow\downarrow},\,-2\mathrm{Im}\,\rho_{\uparrow\downarrow},\,\rho_{\uparrow\uparrow}-\rho_{\downarrow\downarrow})=(0.60,0,0)$, $\lvert\mathbf r\rvert=0.60$. 확인: $\tfrac12(1+0.36)=0.68$.

**의미** 기록이 없으면($\varepsilon=1$) $x$ 측정에서 늘 $+$ 가 나오고, 완전히 기록되면($\varepsilon=0$) 반반이다. 간섭 무늬의 가시도가 $\lvert\varepsilon\rvert$ 로 줄어드는 것과 같은 식이다(문제 16).

#### ✔ 바로 확인

1. (O/X) $\hat\rho=\tfrac12\hat1$ 인 스핀은 어느 방향으로 재도 결과가 반반이다.
2. $\hat\rho=\begin{pmatrix}0.9&0\\0&0.1\end{pmatrix}$ 의 순도는?
3. 결어긋남이 설명하는 것과 설명하지 못하는 것을 하나씩 쓰시오.

<details>
<summary>정답</summary>

1. O — $\mathrm{Tr}(\tfrac12\hat P)=\tfrac12$.
2. $0.81+0.01=0.82$
3. 설명하는 것: 간섭 항(비대각 원소)이 빠르게 사라지는 것, 포인터 기저가 고르는 것. 설명하지 못하는 것: 왜 한 가지 결과만 실현되는가.

</details>

### ⑩ 해석들 — 개관

측정 문제에 대한 답을 **해석**(interpretation)이라 한다. 아래의 주요 해석들은 지금까지 행해진 모든 실험에서 같은 예측을 낸다. 따라서 물리학 안에서는 어느 하나가 옳다고 말할 수 없다. (객관적 무너짐 이론처럼 원리적으로 다른 예측을 내는 것은 엄밀히 말하면 해석이 아니라 다른 이론이고, 실험으로 검증되고 있다.)

| 해석 | 핵심 주장 | 무너짐 | 대가로 받아들이는 것 |
|---|---|---|---|
| 코펜하겐 해석(보어·하이젠베르크 계열) | 파동 함수는 측정 결과를 예측하는 도구. 측정은 고전적으로 기술되는 장치와의 상호작용 | 측정에서 일어난다(규칙) | 양자와 고전의 경계가 이론 안에서 정해지지 않는다 |
| 다세계 해석(에버렛, 1957) | 파동 함수가 전부이고 늘 유니터리하게 변한다. 측정은 관측자를 포함한 세계가 갈래로 얽히는 것 | 없다 | 관측되지 않는 수많은 갈래, 보른 규칙의 확률을 어떻게 얻는지에 대한 논의 |
| 길잡이 파동 이론(드브로이·봄, 1952) | 입자는 늘 정해진 위치를 갖고, 파동 함수가 그 운동을 안내한다 | 겉보기로만(빈 갈래는 영향이 없어짐) | 명시적으로 **비국소적**인 안내 방정식(벨 정리와 모순되지 않는다) |
| 객관적 무너짐(GRW 계열, 1986~) | 슈뢰딩거 방정식에 드문 자발적 무너짐을 더한다. 입자가 많으면 무너짐이 빨라진다 | 물리적 과정 | 새 상수 도입. 아주 작은 차이(미세한 가열 등)를 예측하여 실험으로 범위를 좁히는 중 |
| 정보·인식론적 해석(QBism 등) | 양자 상태는 관측자의 지식·믿음을 나타낸다 | 지식의 갱신 | '무엇에 대한 정보인가'에 대한 답을 미룸 |

벨 실험은 이 해석들 가운데 하나를 고르지 않는다. 벨 실험이 배제한 것은 **국소적이면서 결과가 미리 정해진** 숨은 변수 이론이다. 길잡이 파동 이론은 비국소적이라 살아남고, 다세계 해석은 '하나의 결과'라는 전제를 받아들이지 않아 벨의 가정과 맞물리지 않는다. 어느 해석을 택하든, 얽힘으로 **신호**를 빛보다 빨리 보낼 수는 없다(문제 12). 이 단원의 계산은 어느 해석으로도 같다.

#### ✔ 바로 확인

1. (O/X) 벨 실험의 결과는 다세계 해석이 옳다는 것을 증명했다.
2. 길잡이 파동 이론이 벨 정리와 모순되지 않는 까닭은?
3. '해석'과 '다른 이론'은 무엇으로 갈리는가?

<details>
<summary>정답</summary>

1. X — 국소 숨은 변수 이론을 배제했을 뿐이고, 주요 해석들은 같은 예측을 낸다.
2. 안내 방정식이 비국소적이어서 국소성 가정을 만족하지 않기 때문이다.
3. 실험으로 구별되는 예측의 차이가 있는가. 같은 예측이면 해석, 다르면 다른 이론이다.

</details>

### ⑪ 큐비트와 복제 불가 정리

#### 큐비트와 게이트

두 준위로 된 양자계를 정보의 단위로 보면 **큐비트**(qubit)라 한다. 스핀 1/2, 광자의 편광, 원자의 두 준위, 초전도 회로의 두 상태가 모두 큐비트이다. 상태 $\alpha\lvert0\rangle+\beta\lvert1\rangle$ 은 블로흐 구의 한 점이고(양자역학 7 '블로흐 구'), 재면 0 또는 1 하나만 나온다. 큐비트를 바꾸는 유니터리 연산을 **게이트**라 한다.

$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
$$

$X$ ($=\sigma_x$)는 비트 뒤집기, $Z$ ($=\sigma_z$)는 위상 뒤집기, **아다마르 게이트** $H$ 는 $\lvert0\rangle\to\lvert+\rangle$, $\lvert1\rangle\to\lvert-\rangle$ 으로 계산 기저와 $x$ 기저를 맞바꾼다. 두 큐비트 게이트 **CNOT** 은 첫째(제어) 큐비트가 1일 때만 둘째(목표)에 $X$ 를 건다: $\lvert00\rangle\to\lvert00\rangle$, $\lvert01\rangle\to\lvert01\rangle$, $\lvert10\rangle\to\lvert11\rangle$, $\lvert11\rangle\to\lvert10\rangle$. $H$ 다음에 CNOT 을 걸면 $\lvert00\rangle\to\tfrac{1}{\sqrt2}(\lvert0\rangle+\lvert1\rangle)\lvert0\rangle\to\lvert\Phi^+\rangle$ 이다. 곱 상태에서 얽힌 상태를 만드는 가장 짧은 회로이다. 거꾸로 CNOT 다음에 첫째 큐비트에 $H$ 를 걸면 벨 기저가 계산 기저로 바뀌므로, 두 큐비트를 0/1 로 재기만 하면 **벨 측정**이 된다.

<!-- 그림 요청: 양자 회로 두 개를 위아래로. (가) 벨 상태 만들기: 가로선 두 개(위 큐비트 |0⟩, 아래 큐비트 |0⟩), 위 선에 H 상자, 이어서 위 선의 검은 점(제어)과 아래 선의 ⊕(목표)를 세로선으로 이은 CNOT, 오른쪽 끝에 "|Φ⁺⟩". (나) 벨 측정: 두 선에 CNOT(위가 제어), 위 선에 H, 두 선 끝에 계기판 모양의 측정 기호와 "m₁", "m₂". 회로 아래에 "(m₁ m₂) = 00, 01, 10, 11 ↔ Φ⁺, Ψ⁺, Φ⁻, Ψ⁻" 대응표를 작게 적는다. -->

#### 복제 불가 정리

알 수 없는 큐비트 상태를 그대로 베끼는 기계가 있을까? 기계가 유니터리 $\hat U$ 로 작동하여 어떤 상태 $\lvert\psi\rangle$ 든 빈 큐비트 $\lvert e\rangle$ (와 기계 자신의 상태 $\lvert M\rangle$)에 대해

$$
\hat U\big(\lvert\psi\rangle\lvert e\rangle\lvert M\rangle\big)=\lvert\psi\rangle\lvert\psi\rangle\lvert M_\psi\rangle
$$

를 만든다고 하자. 두 상태 $\lvert\psi\rangle$, $\lvert\phi\rangle$ 에 대한 결과의 안쪽 곱을 비교한다. 유니터리는 안쪽 곱을 보존하므로

$$
\langle\phi\vert\psi\rangle=\langle\phi\vert\psi\rangle^2\,\langle M_\phi\vert M_\psi\rangle
$$

이다. 절댓값을 취하면 $\lvert\langle\phi\vert\psi\rangle\rvert\,(1-\lvert\langle\phi\vert\psi\rangle\rvert\,\lvert\langle M_\phi\vert M_\psi\rangle\rvert)=0$ 이고, $\lvert\langle M_\phi\vert M_\psi\rangle\rvert\le1$ 이므로 $\lvert\langle\phi\vert\psi\rangle\rvert$ 은 0 또는 1이어야 한다. 곧 **서로 직교하거나 같은 상태들만 복제할 수 있다.** 임의의 미지 상태를 복제하는 기계는 없다. 이것이 **복제 불가 정리**(no-cloning theorem, 우터스·주렉, 디크스, 1982)이다. 측정 뒤 결과를 보고 다시 만드는 방법도 안 된다. 한 번의 측정으로는 $\alpha$, $\beta$ 를 알아낼 수 없기 때문이다(양자역학 3 의 측정 규칙).

선형성만으로도 같은 결론이 나온다. $\lvert0\rangle\to\lvert00\rangle$, $\lvert1\rangle\to\lvert11\rangle$ 를 하는 기계는 선형이므로 $\alpha\lvert0\rangle+\beta\lvert1\rangle\to\alpha\lvert00\rangle+\beta\lvert11\rangle$ 을 만든다. 원하는 복사본 $(\alpha\lvert0\rangle+\beta\lvert1\rangle)^{\otimes2}$ 에는 $\alpha\beta\lvert01\rangle$ 같은 항이 있어야 하지만 없다. 기계는 복제 대신 **얽힘**을 만든다.

#### 이 정리가 지키는 것

- **신호의 인과율**: 복제가 가능하면 얽힌 짝의 한쪽을 많이 복제해 앨리스가 어느 기저로 쟀는지 알아낼 수 있고, 빛보다 빠른 신호가 된다. 복제 불가가 이것을 막는다.
- **양자 키 분배**: 앨리스가 무작위로 고른 두 기저($z$ 또는 $x$)로 큐비트를 보내고 밥도 무작위 기저로 잰 뒤 기저가 같았던 경우만 남기는 방법(BB84, 1984)에서, 엿듣는 사람은 기저를 모른 채 큐비트를 재거나 복제할 수 없으므로 반드시 흔적(오류율)을 남긴다. 엿듣는 사람이 매번 무작위 기저로 재서 다시 보내면 남긴 비트의 25 % 가 틀린다.

#### 예제 11 — CNOT 은 무엇을 '복사'하나

CNOT 으로 $\lvert\psi\rangle=\alpha\lvert0\rangle+\beta\lvert1\rangle$ 을 빈 큐비트 $\lvert0\rangle$ 에 복사하려 한다. (1) 결과 상태와 첫째 큐비트의 $\hat\rho_A$ 를 구하시오. (2) 원래 상태와의 일치도 $F=\langle\psi\vert\hat\rho_A\vert\psi\rangle$ 를 구하고, $\lvert\psi\rangle$ 이 $\lvert0\rangle$, $\lvert+\rangle$ 일 때 값을 쓰시오. (3) 블로흐 구 위에서 고르게 평균한 $F$ 는?

**풀이**
(1) $\alpha\lvert00\rangle+\beta\lvert11\rangle$. $c_{00}=\alpha$, $c_{11}=\beta$ 에서 $\hat\rho_A=\begin{pmatrix}\lvert\alpha\rvert^2&0\\0&\lvert\beta\rvert^2\end{pmatrix}$ — 비대각 원소(결맞음)가 사라졌다.
(2) $F=\lvert\alpha\rvert^4+\lvert\beta\rvert^4$. $\lvert0\rangle$: $F=1$ (기저 상태는 복제된다). $\lvert+\rangle$: $F=\tfrac12$.
(3) $\lvert\alpha\rvert^2=\cos^2(\theta/2)=\tfrac12(1+\cos\theta)$, 구 위에서 $u=\cos\theta$ 는 $[-1,1]$ 에 고르게 퍼져 있다. $\bar F=\tfrac12\int_{-1}^{1}\tfrac14\big[(1+u)^2+(1-u)^2\big]du=\tfrac12\int_{-1}^1\tfrac12(1+u^2)du=\tfrac23$.

**의미** CNOT 은 $z$ 기저의 정보만 베끼고 나머지는 얽힘으로 바꾼다. 원본의 상태도 망가진다(결맞음 상실). 일치도 $\tfrac23$ 은 '재서 그 결과대로 다시 만들기'의 평균 성능과 같다. 가장 좋은 보편 근사 복제기도 일치도가 $\tfrac56$ 에 그친다.

#### ✔ 바로 확인

1. (O/X) 서로 직교하는 두 상태 $\lvert0\rangle$, $\lvert1\rangle$ 중 하나라는 것을 알면 복제할 수 있다.
2. $H\lvert1\rangle$ 은?
3. $\lvert10\rangle$ 에 CNOT(첫째가 제어)을 건 결과는?

<details>
<summary>정답</summary>

1. O — 재서 그대로 만들면 된다. 정리가 금하는 것은 임의의 미지 상태의 복제이다.
2. $\lvert-\rangle=(\lvert0\rangle-\lvert1\rangle)/\sqrt2$
3. $\lvert11\rangle$

</details>

### ⑫ 양자 순간 이동

#### 문제와 착상

앨리스는 미지의 큐비트 $\lvert\psi\rangle_1=\alpha\lvert0\rangle+\beta\lvert1\rangle$ 을 멀리 있는 밥에게 넘기고 싶다. 큐비트를 직접 보낼 수 없고 고전 통신만 쓸 수 있다. 재면 $\alpha$, $\beta$ 를 알 수 없고 복제도 안 된다. 그러나 두 사람이 미리 얽힌 짝 $\lvert\Phi^+\rangle_{23}$ (큐비트 2는 앨리스, 3은 밥)을 나눠 가졌다면 가능하다. 이것이 **양자 순간 이동**(quantum teleportation, 베넷 등 1993 제안, 1997년 광자로 처음 시연)이다.

#### 상태 전개

세 큐비트의 처음 상태를 쓰고, 큐비트 1·2 를 디딤돌 3 의 역변환으로 벨 기저로 바꾼다.

$$
\begin{aligned}
\lvert\psi\rangle_1\lvert\Phi^+\rangle_{23}
&=\tfrac{1}{\sqrt2}\big(\alpha\lvert000\rangle+\alpha\lvert011\rangle\\
&\qquad+\beta\lvert100\rangle+\beta\lvert111\rangle\big)
\end{aligned}
$$

여기서 $\lvert00\rangle_{12}=\tfrac{1}{\sqrt2}(\lvert\Phi^+\rangle+\lvert\Phi^-\rangle)$, $\lvert01\rangle_{12}=\tfrac{1}{\sqrt2}(\lvert\Psi^+\rangle+\lvert\Psi^-\rangle)$, $\lvert10\rangle_{12}=\tfrac{1}{\sqrt2}(\lvert\Psi^+\rangle-\lvert\Psi^-\rangle)$, $\lvert11\rangle_{12}=\tfrac{1}{\sqrt2}(\lvert\Phi^+\rangle-\lvert\Phi^-\rangle)$ 를 넣고 같은 벨 상태끼리 모으면

$$
\begin{aligned}
=\tfrac12\Big[&\lvert\Phi^+\rangle_{12}\big(\alpha\lvert0\rangle+\beta\lvert1\rangle\big)_3\\
+&\lvert\Phi^-\rangle_{12}\big(\alpha\lvert0\rangle-\beta\lvert1\rangle\big)_3\\
+&\lvert\Psi^+\rangle_{12}\big(\beta\lvert0\rangle+\alpha\lvert1\rangle\big)_3\\
+&\lvert\Psi^-\rangle_{12}\big(-\beta\lvert0\rangle+\alpha\lvert1\rangle\big)_3\Big]
\end{aligned}
$$

이다. 아직 아무것도 하지 않았다. 같은 상태를 다른 기저로 다시 쓴 것뿐이다. 그런데 밥의 큐비트 3 자리에 이미 $\alpha$, $\beta$ 가 '거의' 들어가 있다.

#### 프로토콜

1. 앨리스가 큐비트 1·2 에 벨 측정을 한다. 네 결과가 각각 확률 $\tfrac14$ 로 나오고, 결과에 따라 밥의 큐비트는 위 네 상태 중 하나로 무너진다.
2. 앨리스가 결과(2비트)를 고전 통신으로 밥에게 알린다.
3. 밥이 결과에 맞는 게이트를 건다.

| 앨리스의 결과 | 밥의 상태 | 밥의 보정 |
|---|---|---|
| $\lvert\Phi^+\rangle$ | $\alpha\lvert0\rangle+\beta\lvert1\rangle$ | 없음 |
| $\lvert\Phi^-\rangle$ | $\alpha\lvert0\rangle-\beta\lvert1\rangle$ | $Z$ |
| $\lvert\Psi^+\rangle$ | $\beta\lvert0\rangle+\alpha\lvert1\rangle$ | $X$ |
| $\lvert\Psi^-\rangle$ | $-\beta\lvert0\rangle+\alpha\lvert1\rangle$ | $X$ 다음 $Z$ (곧 $ZX$) |

보정 뒤 밥의 큐비트는 정확히 $\lvert\psi\rangle$ 이다. 앨리스의 큐비트 1은 벨 측정으로 원래 상태를 잃었으므로 복제 불가 정리와 모순되지 않는다. 옮겨진 것은 물질이 아니라 **상태**이다.

> [!IMPORTANT]
> **빛보다 빠르지 않다.** 앨리스의 측정 직후, 결과를 모르는 밥의 큐비트는 네 상태가 $\tfrac14$ 씩 섞인 것이고, 그 밀도 연산자는 $\tfrac14\sum\lvert\cdot\rangle\langle\cdot\rvert=\tfrac12\hat1$ 이다(문제 12). $\alpha$, $\beta$ 에 관한 정보가 전혀 없다. 2비트의 고전 정보가 빛의 속도 이하로 도착해야만 밥은 어떤 보정을 할지 안다. 얽힘 1쌍 + 고전 2비트 = 큐비트 1개.

<!-- 그림 요청: 양자 순간 이동의 시공간 도식. 세로축 시간(위로), 가로축 공간. 왼쪽 세계선 두 개(큐비트 1 "|ψ⟩", 큐비트 2), 오른쪽 세계선 하나(큐비트 3). 아래쪽 가운데 원천에서 큐비트 2 와 3 이 V 자로 갈라져 나감("|Φ⁺⟩₂₃"). 왼쪽 위에서 큐비트 1·2 가 만나는 점에 "벨 측정" 상자, 그 점에서 오른쪽 위로 45° 기울기 이하의 이중선 화살표 "고전 2비트 (빛의 속도 이하)", 오른쪽 세계선 위 화살표 도착점에 "보정 Z^{m₁} X^{m₂}" 상자(X 를 먼저 건다), 그 위에 "|ψ⟩". 빛원뿔을 옅은 점선으로 그려 보정이 측정의 미래 빛원뿔 안에 있음을 보인다. -->

#### 예제 12 — 숫자로 따라가는 순간 이동

$\lvert\psi\rangle=\tfrac{\sqrt3}{2}\lvert0\rangle+\tfrac{i}{2}\lvert1\rangle$ 을 순간 이동한다. (1) 앨리스가 $\lvert\Psi^-\rangle$ 을 얻었을 때 밥의 상태를 쓰고, 보정 $ZX$ 가 $\lvert\psi\rangle$ 을 돌려줌을 확인하시오. (2) 각 결과의 확률이 $\alpha$, $\beta$ 에 무관함을 보이시오.

**풀이**
(1) 표에서 밥의 상태는 $-\beta\lvert0\rangle+\alpha\lvert1\rangle=-\tfrac{i}{2}\lvert0\rangle+\tfrac{\sqrt3}{2}\lvert1\rangle$. $X$ 를 걸면 $\tfrac{\sqrt3}{2}\lvert0\rangle-\tfrac{i}{2}\lvert1\rangle$, 이어서 $Z$ 를 걸면 $\tfrac{\sqrt3}{2}\lvert0\rangle+\tfrac{i}{2}\lvert1\rangle=\lvert\psi\rangle$.
(2) 결과마다 계수 $\tfrac12$ 와 밥의 정규화된 상태($\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1$)가 곱해져 있으므로 확률은 $\lvert\tfrac12\rvert^2\times1=\tfrac14$ 로 모두 같다.

**의미** 결과의 확률이 $\lvert\psi\rangle$ 에 무관하다는 것은 앨리스의 측정 결과(2비트)에 $\lvert\psi\rangle$ 에 관한 정보가 **전혀 없다**는 뜻이다. 엿듣는 사람이 2비트를 가로채도 아무것도 알 수 없다. 정보는 얽힘과 고전 비트 사이에 '나뉘어' 건너간다.

#### ✔ 바로 확인

1. (O/X) 순간 이동이 끝난 뒤 앨리스에게도 $\lvert\psi\rangle$ 의 복사본이 남는다.
2. 앨리스의 결과가 $\lvert\Phi^-\rangle$ 이면 밥은 어떤 게이트를 거는가?
3. 큐비트 하나를 순간 이동하는 데 필요한 자원은?

<details>
<summary>정답</summary>

1. X — 벨 측정으로 큐비트 1 의 상태는 사라진다(복제 불가 정리).
2. $Z$
3. 미리 나눈 얽힌 짝 1쌍과 고전 통신 2비트

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 단면적은 표적의 그림자 넓이이다 | 느린 입자에서 단단한 공은 $4\pi a^2$, 산란 길이가 큰 계는 우물보다 수십 배 큰 단면적을 갖는다(예제 3) | 단면적은 파동이 흐트러지는 정도를 넓이로 나타낸 양이다. 고전 극한에서만 기하 넓이에 가까워진다 |
| 높은 에너지 극한에서는 양자 단면적이 고전값 $\pi a^2$ 으로 돌아간다 | 앞 방향 회절이 $\pi a^2$ 을 더한다 | $2\pi a^2$. 광학 정리가 그림자를 만드는 몫을 요구한다 |
| 위상 이동이 크면 언제나 단면적이 크다 | $\sin^2\delta_l$ 만 들어가므로 $\delta_0=\pi$ 이면 s파 기여가 0이다 | 람자우어 효과: 깊은 끌림 우물이 오히려 투명해질 수 있다 |
| 보른 근사는 퍼텐셜이 약하기만 하면 언제나 맞는다 | 조건은 $m\lvert V_0\rvert a^2/\hbar^2\ll1$ 또는 $\lvert V_0\rvert a/\hbar v\ll1$ 로, 에너지와 범위에 따라 다르다 | 낮은 에너지에서는 속박 문턱에서 멀어야 하고, 높은 에너지에서는 쌓이는 위상이 작아야 한다 |
| 러더퍼드 공식이 맞으므로 알파 입자–금 산란에서 보른 근사가 성립한다 | $\eta\gg1$ 이라 보른 조건은 깨진다 | 쿨롱 퍼텐셜은 특별하여 엄밀해·보른·고전이 같은 $\lvert f\rvert^2$ 을 준다 |
| 얽힘을 이용하면 빛보다 빨리 신호를 보낼 수 있다 | 밥의 $\hat\rho_B$ 는 앨리스가 무엇을 재든 $\tfrac12\hat1$ 이다(문제 12) | 상관은 두 결과를 나중에 맞대어 볼 때만 드러난다. 순간 이동에도 고전 통신이 필요하다 |
| 벨 부등식 위반은 양자역학이 비국소적이라는 증명이다 | 부등식은 실재성·국소성·선택의 자유를 함께 가정했다 | 셋을 동시에 지키는 이론이 배제된 것이다. 어느 것을 버리는지는 해석마다 다르다 |
| 결어긋남이 측정 문제를 해결했다 | 전체 상태에는 여전히 모든 갈래가 있다 | 간섭이 사라지는 까닭은 설명하지만, 한 결과의 실현은 해석의 문제로 남는다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 산란 이론과 얽힘이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 고급 양자역학·산란 이론 | S 행렬과 그 해석성, 공명과 브라이트–위그너 꼴, 레빈슨 정리, 비탄성·다채널 산란, 아이코날 근사 |
| 양자 장론·입자 물리 | 보른 급수와 파인먼 도표, 단면적과 붕괴율, 재규격화 |
| 응집 물질·중성자/X선 산란 | 구조 인자와 동적 구조 인자, 비탄성 산란으로 재는 포논·스핀파 |
| 양자 정보·양자 광학 | 양자 채널과 오류 정정, 얽힘 측도, 장치에 무관한 양자 암호, 열린 계의 주 방정식 |
| 양자역학의 기초 | 문맥성(코헨–슈페커 정리), 약한 측정, 무너짐 모형의 실험적 검증 |

### 맛보기 ① 공명과 S 행렬의 극

부분파 하나의 $\delta_l$ 이 어떤 에너지 $E_R$ 근처에서 빠르게 $\pi/2$ 를 지나면, 그 부분파 단면적은 $\sigma_l=\dfrac{4\pi(2l+1)}{k^2}\dfrac{(\Gamma/2)^2}{(E-E_R)^2+(\Gamma/2)^2}$ 의 **브라이트–위그너 꼴**이 된다. 원심 장벽 안에 잠시 갇힌 준속박 상태이고, 수명은 $\hbar/\Gamma$ 이다(양자역학 11 의 자연 선폭과 같은 꼴). $S_l(E)=e^{2i\delta_l}$ 을 복소 에너지로 늘리면 공명은 $E_R-i\Gamma/2$ 의 극이고, 속박 상태는 음의 실수 에너지의 극, 가상 상태는 다른 '면'의 극이다(수학 도구 10 맛보기 '복소 에너지의 극'). 원자핵의 중성자 공명, 입자 물리의 Z 보손 봉우리가 모두 이 꼴이다.

### 맛보기 ② 양자 오류 정정

복제 불가 정리 때문에 큐비트는 '여러 벌 복사해 다수결'로 보호할 수 없다. 대신 정보를 여러 큐비트의 얽힌 상태에 나누어 담는다. 예를 들어 $\alpha\lvert0\rangle+\beta\lvert1\rangle\to\alpha\lvert000\rangle+\beta\lvert111\rangle$ 로 펼치면 한 큐비트의 비트 뒤집기를 $Z_1Z_2$, $Z_2Z_3$ 의 측정(오류 증후)으로 $\alpha$, $\beta$ 를 건드리지 않고 찾아 고칠 수 있다. 위상 오류까지 막는 코드(9큐비트 쇼어 코드, 표면 코드)는 결어긋남(⑨)을 능동적으로 되돌리는 방법이고, 대규모 양자 컴퓨터를 만드는 핵심 과제이다.

### 학부 vs 대학원·연구

| 구분 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 산란 | 탄성, 구 대칭, 부분파·1차 보른 | 비탄성·다채널, S 행렬의 해석성, 상대론적 산란 |
| 얽힘 | 두 큐비트, 벨 상태, CHSH | 다체 얽힘, 얽힘 엔트로피, 장치 무관 검증 |
| 측정과 결어긋남 | 2×2 밀도 연산자, 겹침 $\varepsilon$ | 주 방정식, 일반화된 측정(POVM), 환경 모형 |
| 양자 정보 | 게이트, 복제 불가, 순간 이동 | 알고리즘, 오류 정정, 양자 통신망 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 중성자 산란
- **원리** 느린 중성자는 핵과 산란 길이 $b$ 로 상호작용하고(예제 1), 결정 속 원자들의 진폭이 위상 $e^{-i\mathbf q\cdot\mathbf r_j}$ 로 더해져 회절 무늬를 만든다(보른 근사의 '퍼텐셜의 푸리에 변환'). 수소처럼 X선으로 잘 보이지 않는 가벼운 원자도 보이고, 동위 원소마다 $b$ 가 달라 대비를 바꿀 수 있다.
- **어디에 쓰이나** 배터리 전극 속 리튬의 위치, 단백질의 수소 결합, 자성체의 스핀 배열 측정.

### 사례 2. 전자 현미경과 전자 회절
- **원리** 수십~수백 keV 전자의 파장은 pm 단위이다. 큰 각으로 산란된 전자의 세기는 원자 번호에 민감하므로(예제 6) 무거운 원자가 밝게 보이는 영상을 얻는다. 작은 각 회절 무늬는 결정 구조를 준다.
- **어디에 쓰이나** 반도체 소자의 원자 단위 분석, 촉매 나노 입자, 저온 전자 현미경의 생체 분자 구조.

### 사례 3. 양자 키 분배
- **원리** 복제 불가 정리(⑪)와 측정에 의한 교란 때문에 엿듣기는 오류율로 드러난다. 얽힌 짝을 쓰는 방식은 CHSH 값으로 장치를 점검한다.
- **어디에 쓰이나** 금융·공공 통신망의 시범 구간, 위성을 통한 장거리 키 분배 실험.

### 사례 4. 양자 컴퓨터와 양자 통신망
- **원리** 초전도 회로·이온·중성 원자·광자로 만든 큐비트에 게이트를 걸고, 얽힘으로 계산한다. 멀리 떨어진 노드는 순간 이동(⑫)과 얽힘 교환으로 잇는다. 2015년 허점 없는 벨 실험이 쓴 전자 스핀 원격 얽힘이 그 기초 기술이다.
- **어디에 쓰이나** 분자 시뮬레이션, 최적화 연구, 양자 중계기 연구.

### 관련 진로

| 진로 | 하는 일 | 이 단원과의 관계 |
|---|---|---|
| 중성자·방사광 빔라인 과학자 | 산란 실험 설계, 자료 분석 | 단면적, 산란 길이, 보른 근사 |
| 전자 현미경 연구원 | 원자 분해능 영상·분광 | 산란 진폭, 가려진 쿨롱 퍼텐셜 |
| 양자 소자·양자 컴퓨팅 연구원 | 큐비트 제어, 오류 정정 | 게이트, 얽힘, 결어긋남 |
| 양자 암호 엔지니어 | 키 분배 시스템 개발 | 복제 불가, 벨 검사 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 부분파를 더해 단면적 곡선 그리기

**목표** 단단한 공과 끌림 구형 우물의 위상 이동을 구면 베셀 함수로 계산하고, 부분파를 더해 $\sigma(ka)$ 를 그려 ③의 결과(4πa², 2πa², 람자우어 극소)를 확인한다.

**준비물** python(numpy, scipy, matplotlib)

**과정**
1. 단단한 공: `d = np.arctan(spherical_jn(l, x)/spherical_yn(l, x))` ($x=ka$)로 $\delta_l$ 을 구하고, $l\le l_\text{max}=ka+10$ 까지 $\sigma/\pi a^2=\frac{4}{x^2}\sum(2l+1)\sin^2\delta_l$ 을 더한다. $ka=0.01\sim30$ 에서 그린다.
2. 끌림 구형 우물: 안쪽 파수 $K=\sqrt{k^2+K_0^2}$ 로 $r=a$ 에서 로그 미분을 이어
   $\tan\delta_l=\dfrac{k\,j_l'(ka)j_l(Ka)-K\,j_l(ka)j_l'(Ka)}{k\,n_l'(ka)j_l(Ka)-K\,n_l(ka)j_l'(Ka)}$ 를 쓴다(`derivative=True`).
3. $K_0a=1.0,\ 1.5,\ 1.6,\ 4.5$ 에서 $\sigma(ka)$ 를 $ka=0.01\sim3$ 으로 그리고 $ka\to0$ 의 값을 $4\pi a_s^2$ ($a_s=a(1-\tan K_0a/K_0a)$)와 비교한다.
4. $K_0a=4.5$ 근처에서 $\sigma$ 가 깊게 떨어지는 $ka$ 를 찾고, 그때 $\delta_0$ 가 $\pi$ 의 정수배인지 확인한다.

**결과 기록 표**

| 계 | $ka\to0$ 의 $\sigma/\pi a^2$ | 식 $4a_s^2/a^2$ | 극소의 $ka$ (있으면) |
|---|---|---|---|
| 단단한 공 | | 4 | |
| $K_0a=1.0$ | | | |
| $K_0a=1.6$ | | | |
| $K_0a=4.5$ | | | |

**생각해 보기** (1) $l_\text{max}$ 를 $ka$ 보다 작게 잡으면 어떤 오차가 생기는가(문제 19)? (2) $K_0a$ 가 $\pi/2$ 를 지나는 순간 $\delta_0(k\to0)$ 이 0 에서 $\pi$ 로 바뀌는 것을 그래프로 확인하고, 속박 상태 수와의 관계를 추측해 보자.

### 활동 B. (계산 실습) 몬테카를로로 CHSH 부등식 시험하기

**목표** 국소 숨은 변수 모형과 양자역학의 확률로 가상의 벨 실험을 하여 $S$ 의 분포를 비교한다.

**준비물** python(numpy)

**과정**
1. **숨은 변수 모형**: 짝마다 원 위의 무작위 각 $\lambda$ 를 뽑고 $A=\mathrm{sign}\cos(a-\lambda)$, $B=-\mathrm{sign}\cos(b-\lambda)$ 로 결과를 정한다.
2. **양자 모형**: 결과가 같을 확률 $P_\text{같음}=\tfrac12(1-\cos(a-b))$ 로 $AB$ 를 뽑고, $A$ 는 반반으로 뽑는다.
3. 네 설정 $(0°, 45°)$, $(0°, 135°)$, $(90°, 45°)$, $(90°, 135°)$ 에서 각각 1000쌍씩 모아 $E$ 와 $S$ 를 계산한다. 이를 200번 되풀이해 $S$ 의 히스토그램을 그린다.
4. 숨은 변수 모형에서 각을 바꿔 가며 $\lvert S\rvert$ 의 최댓값을 찾는다. 양자 모형에 가시도 $\mathcal V$ 를 곱해 위반이 사라지는 $\mathcal V$ 를 찾는다.

| 모형 | $S$ 의 평균 | $S$ 의 표준 편차 | $\lvert S\rvert>2$ 인 비율 |
|---|---|---|---|
| 숨은 변수 | | | |
| 양자($\mathcal V=1$) | | | |
| 양자($\mathcal V=0.7$) | | | |

**생각해 보기** 숨은 변수 모형에서 앨리스의 결과 $A$ 를 밥의 설정 $b$ 에도 의존하게 바꾸면(국소성 위반) $\lvert S\rvert$ 를 2보다 크게 만들 수 있음을 보이고, 실제 실험이 왜 설정을 늦게, 무작위로 골라야 하는지 설명해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 운동 에너지 $25\ \mathrm{meV}$ 인 열중성자의 파수 $k$ 와 파장, $90°$ 산란의 운동량 전달 $q$ 를 구하시오. 이 산란이 알려 주는 구조의 크기 $1/q$ 는? ($m_nc^2=939.6\ \mathrm{MeV}$, $\hbar c=1973\ \mathrm{eV\cdot\AA}$)

<details>
<summary>정답 및 해설</summary>

**정답** $k=3.47\ \mathrm{\AA^{-1}}$, $\lambda=1.81\ \mathrm{\AA}$, $q=4.91\ \mathrm{\AA^{-1}}$, $1/q=0.20\ \mathrm{\AA}$

해설 $pc=\sqrt{2(939.6\times10^6)(0.025)}=6.85\times10^3\ \mathrm{eV}$, $k=pc/\hbar c=3.47\ \mathrm{\AA^{-1}}$. $q=2k\sin45°=4.91\ \mathrm{\AA^{-1}}$. 파장이 원자 간격 정도라 결정 구조를 재기에 알맞다.

</details>

**2.** 어떤 산란의 전체 단면적이 $12\ \mathrm{b}$, $k=0.50\ \mathrm{fm^{-1}}$ 이다. 앞 방향 산란 진폭의 허수부는?

<details>
<summary>정답 및 해설</summary>

**정답** $47.7\ \mathrm{fm}$

해설 광학 정리 $\mathrm{Im}\,f(0)=k\sigma/4\pi=0.50\times1200/4\pi=47.7\ \mathrm{fm}$ ($12\ \mathrm{b}=1200\ \mathrm{fm^2}$).

</details>

**3.** 낮은 에너지 중성자 산란에서 $k=0.10\ \mathrm{fm^{-1}}$ 일 때 $\delta_0=-0.20\ \mathrm{rad}$ 이고 다른 위상 이동은 무시할 수 있다. 전체 단면적과 산란 길이의 어림값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\sigma=0.50\ \mathrm{b}$, $a_s\approx+2.0\ \mathrm{fm}$

해설 $\sigma=4\pi\sin^2(0.20)/k^2=49.6\ \mathrm{fm^2}$. $\delta_0\approx-ka_s$ 에서 $a_s=2.0\ \mathrm{fm}$ (밀침처럼 행동). $4\pi a_s^2=50.3\ \mathrm{fm^2}$ 와 거의 같다.

</details>

**4.** 벨 상태 $\lvert\Phi^+\rangle$ 에서 $\langle\sigma_z\otimes\sigma_z\rangle$, $\langle\sigma_x\otimes\sigma_x\rangle$, $\langle\sigma_y\otimes\sigma_y\rangle$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $+1$, $+1$, $-1$

해설 $\sigma_z\otimes\sigma_z$ 는 $\lvert00\rangle$, $\lvert11\rangle$ 에 $+1$. $\sigma_x\otimes\sigma_x$ 는 $\lvert00\rangle\leftrightarrow\lvert11\rangle$ 이므로 $\lvert\Phi^+\rangle$ 그대로. $\sigma_y\lvert0\rangle=i\lvert1\rangle$, $\sigma_y\lvert1\rangle=-i\lvert0\rangle$ 이므로 $\sigma_y\otimes\sigma_y\lvert00\rangle=-\lvert11\rangle$, $\lvert11\rangle\to-\lvert00\rangle$, 곧 $-\lvert\Phi^+\rangle$.

</details>

**5.** $\hat\rho=\begin{pmatrix}0.75&0.25\\0.25&0.25\end{pmatrix}$ 의 순도와 블로흐 벡터를 구하고, 순수한 상태인지 판정하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 순도 $0.75$, $\mathbf r=(0.50,\ 0,\ 0.50)$, 섞인 상태

해설 $\mathrm{Tr}\,\hat\rho^2=0.5625+0.0625+2(0.0625)=0.75<1$. $r_x=2\mathrm{Re}\,\rho_{01}=0.5$, $r_z=\rho_{00}-\rho_{11}=0.5$, $\lvert\mathbf r\rvert=0.707$, $\tfrac12(1+0.5)=0.75$ 로 일치.

</details>

### 응용

**6.** 반지름 $a=3.0\ \mathrm{fm}$ 인 단단한 공 모형으로 아주 느린 중성자 산란과 아주 빠른 중성자 산란의 전체 단면적을 구하고, 고전값과 비교하시오. 느린 쪽의 결과가 고전값과 다른 까닭을 파장으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 느린 쪽 $4\pi a^2=1.13\ \mathrm{b}$, 빠른 쪽 $2\pi a^2=0.57\ \mathrm{b}$, 고전값 $\pi a^2=0.28\ \mathrm{b}$

해설 $ka\ll1$ 이면 파장이 공보다 훨씬 길어 s파 하나가 공 둘레 전체로 흐트러진다($\delta_0=-ka$, $\sigma=4\pi\sin^2(ka)/k^2$). 궤도 그림이 성립하지 않는다. $ka\gg1$ 에서도 앞 방향 회절이 $\pi a^2$ 을 더한다.

</details>

**7.** 가우스 퍼텐셜 $V(r)=V_0e^{-r^2/b^2}$ 의 1차 보른 진폭이 $f=-\dfrac{\sqrt\pi\,mV_0b^3}{2\hbar^2}e^{-q^2b^2/4}$ 임을 이용하여, $kb=2.0$ 일 때 $90°$ 와 $0°$ 의 미분 단면적 비를 구하시오. 에너지가 아주 높을 때 전체 단면적은 $k$ 에 어떻게 의존하는가?

<details>
<summary>정답 및 해설</summary>

**정답** $e^{-4}=0.018$, $\sigma\propto1/k^2$

해설 비는 $e^{-q^2b^2/2}$, $q^2b^2=4k^2b^2\sin^245°=8$. 높은 에너지: $d\Omega=2\pi\sin\theta\,d\theta=2\pi q\,dq/k^2$ 이고 적분이 $q\lesssim1/b$ 에서 끝나므로 $\sigma=\frac{2\pi}{k^2}\int_0^{2k}\lvert f\rvert^2q\,dq\to(\text{상수})/k^2$. 진폭은 $\tilde V$ 이므로 $q$ 공간에서 너비 $1/b$ 의 가우스이다.

</details>

**8.** 편광 얽힘 상태 $\lvert\Phi^+\rangle=\tfrac{1}{\sqrt2}(\lvert HH\rangle+\lvert VV\rangle)$ 의 상관은 $E(\alpha,\beta)=\cos2(\alpha-\beta)$ 이다. $\alpha=0°$, $\alpha'=45°$, $\beta=22.5°$, $\beta'=67.5°$ 에서 $S$ 를 구하시오.

<!-- 그림 요청: 문제 8의 실험 배치. 가운데 광자 짝 원천("|Φ⁺⟩"), 왼쪽으로 가는 광자는 편광 빔 가르개(돌릴 수 있는 각 α 표시)와 두 검출기 "+1(통과 편광)", "−1(직교 편광)", 오른쪽도 같은 구성에 각 β. 각 편광 빔 가르개 옆에 원형 각도계를 그리고 α 에는 0° 와 45°, β 에는 22.5° 와 67.5° 의 눈금 표시만 한다(값의 계산 결과는 적지 않는다). -->

<details>
<summary>정답 및 해설</summary>

**정답** $S=2\sqrt2=2.83$

해설 $E(0,22.5)=\cos45°$, $E(0,67.5)=\cos135°=-\cos45°$, $E(45,22.5)=\cos45°$, $E(45,67.5)=\cos45°$. $S=0.707+0.707+0.707+0.707=2.83$. 편광은 각이 두 배로 들어가므로 최적 각이 스핀의 절반이다.

</details>

**9.** $\lvert\psi\rangle=0.6\lvert0\rangle+0.8\lvert1\rangle$ 을 순간 이동한다. 앨리스가 $\lvert\Psi^+\rangle$ 을 얻었다. (1) 보정 전 밥의 상태와 올바른 보정은? (2) 밥이 실수로 $Z$ 를 걸면 결과 상태와 $\lvert\psi\rangle$ 의 겹침 확률 $\lvert\langle\psi\vert\cdot\rangle\rvert^2$ 은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.8\lvert0\rangle+0.6\lvert1\rangle$, $X$ (2) $0$

해설 (1) 표에서 $\beta\lvert0\rangle+\alpha\lvert1\rangle$. $X$ 로 맞바꾼다. (2) $Z$ 를 걸면 $0.8\lvert0\rangle-0.6\lvert1\rangle$, $\langle\psi\vert\cdot\rangle=0.48-0.48=0$. 이 상태에서는 보정을 잘못 고르면 완전히 직교하는 상태가 될 수도 있다. 고전 2비트가 꼭 필요한 까닭이다.

</details>

### 융합·서술형

**10.** 아주 높은 에너지에서 단단한 공의 전체 단면적이 $2\pi a^2$ 이 되는 까닭을 광학 정리와 그림자를 써서 설명하시오. 앞 방향 회절 봉우리의 각 너비는 대략 얼마인가?

<details>
<summary>정답 및 해설</summary>

**정답** 반사 몫 $\pi a^2$ + 그림자(회절) 몫 $\pi a^2$, 회절 봉우리의 각 너비 $\sim1/ka$

해설 공 뒤에 그림자가 생기려면 입사파를 지우는 파동이 앞 방향으로 나가야 한다. 지워진 흐름은 공의 단면 $\pi a^2$ 만큼이고, 이 산란파는 지름 $2a$ 인 원판의 회절처럼 $\theta\lesssim1/ka$ 안에 몰린다. 고전 반사가 나머지 $\pi a^2$ 을 등방으로 흩뿌린다. 광학 정리 $\sigma=(4\pi/k)\mathrm{Im}\,f(0)$ 는 이 두 몫의 합을 앞 방향 진폭으로 준다. 회절 봉우리는 각이 아주 작아 실제 검출기로는 산란과 구별하기 어렵지만 단면적에는 들어간다.

채점 포인트: ① 두 몫으로 나눔 ② 그림자 = 상쇄 간섭 = 광학 정리의 연결 ③ 각 너비 $1/ka$.

</details>

**11.** 1차 보른 근사를 양자역학 11 의 페르미 황금률 $R=\frac{2\pi}{\hbar}\lvert V_{fi}\rvert^2g(E)$ 로 다시 얻으시오. 한 변 $L$ 인 상자에서 평면파 $L^{-3/2}e^{i\mathbf k\cdot\mathbf r}$ 를 쓰고, 입체각 $d\Omega$ 안의 나중 상태 밀도를 $g(E)\,d\Omega=\dfrac{L^3mk}{8\pi^3\hbar^2}d\Omega$ 로 둔다.

<details>
<summary>정답 및 해설</summary>

**정답** $d\sigma/d\Omega=\dfrac{m^2}{4\pi^2\hbar^4}\lvert\tilde V(\mathbf q)\rvert^2=\lvert f_\mathrm B\rvert^2$

해설 $V_{fi}=L^{-3}\int e^{-i\mathbf k'\cdot\mathbf r}Ve^{i\mathbf k\cdot\mathbf r}d^3r=\tilde V(\mathbf q)/L^3$. $dR=\frac{2\pi}{\hbar}\frac{\lvert\tilde V\rvert^2}{L^6}\frac{L^3mk}{8\pi^3\hbar^2}d\Omega$. 입사 선속은 상자 안 입자 하나의 $v/L^3=\hbar k/mL^3$. 나누면 $L$ 과 $k$ 가 지워져 위 결과가 된다. 상태 밀도는 $d^3k=k^2dk\,d\Omega$, 상태 수 $(L/2\pi)^3d^3k$, $dE=\hbar^2k\,dk/m$ 에서 나온다.

채점 포인트: ① 행렬 원소가 푸리에 변환 ② 상태 밀도 유도 ③ 선속으로 나누어 $L$ 이 지워짐.

</details>

**12.** 앨리스와 밥이 단일항을 나눠 가졌다. 앨리스가 $z$ 로 재거나 $x$ 로 재거나(결과는 알리지 않는다) 밥의 밀도 연산자가 같음을 보이고, 얽힘으로 신호를 보낼 수 없는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 두 경우 모두 $\hat\rho_B=\tfrac12\hat1$

해설 $z$ 로 재면 반반의 확률로 밥은 $\lvert\downarrow\rangle$ 또는 $\lvert\uparrow\rangle$: $\hat\rho_B=\tfrac12(\lvert\downarrow\rangle\langle\downarrow\rvert+\lvert\uparrow\rangle\langle\uparrow\rvert)=\tfrac12\hat1$. $x$ 로 재면 단일항이 $x$ 기저에서도 반대 꼴이므로 밥은 반반으로 $\lvert-x\rangle$ 또는 $\lvert+x\rangle$: 역시 $\tfrac12\hat1$. 밥의 모든 측정 확률은 $\hat\rho_B$ 로만 정해지므로 앨리스의 선택을 알 수 없다. 상관은 두 결과 목록을 고전 통신으로 맞대어 볼 때만 보인다.

채점 포인트: ① 두 경우의 $\hat\rho_B$ 계산 ② 확률이 $\hat\rho_B$ 로만 정해짐 ③ 상관 확인에 고전 통신이 필요함.

</details>

### 실력 다지기

**13.** 어떤 산란에서 $\delta_0=40°$, $\delta_1=10°$ 이고 나머지는 0이다. $k^2\,d\sigma/d\Omega=A+B\cos\theta+C\cos^2\theta$ 의 $A$, $B$, $C$ 와 앞뒤 비 $\dfrac{d\sigma/d\Omega(0°)}{d\sigma/d\Omega(180°)}$ 를 구하시오. 실험에서 $A$, $B$, $C$ 를 재면 위상 이동을 어떻게 얻는지 한 줄로 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $A=0.413$, $B=0.580$, $C=0.271$, 앞뒤 비 $12.1$

해설 $s_0=e^{i\delta_0}\sin\delta_0$, $s_1=3e^{i\delta_1}\sin\delta_1$. $A=\sin^2\delta_0$, $C=9\sin^2\delta_1$, $B=2\mathrm{Re}(s_0^*s_1)=6\sin\delta_0\sin\delta_1\cos(\delta_0-\delta_1)$. 앞뒤 비 $=(A+B+C)/(A-B+C)=1.264/0.104$. $A$, $C$ 에서 $\lvert\sin\delta_0\rvert$, $\lvert\sin\delta_1\rvert$ 을, $B$ 에서 상대 위상 $\cos(\delta_0-\delta_1)$ 을 얻는다(전체 부호의 모호함이 남는다).

</details>

**14.** 예제 3의 우물 모형($a=2.0\ \mathrm{fm}$, $mc^2=469.5\ \mathrm{MeV}$)에서 (1) $a_s\to\pm\infty$ 가 되는 첫째와 둘째 깊이를 구하시오. (2) 첫째 깊이에서 질량 중심 에너지 $0.10\ \mathrm{MeV}$ 의 단면적을 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $25.6\ \mathrm{MeV}$, $230\ \mathrm{MeV}$ (2) 약 $52\ \mathrm{b}$

해설 (1) $\tan K_0a\to\infty$: $K_0a=\pi/2$, $3\pi/2$. $V_0=(K_0a)^2\times10.36\ \mathrm{MeV}$. (2) 에너지 0 공명이면 낮은 $k$ 에서 $\delta_0\approx\pi/2$ 이므로 유니터리 한계 $\sigma=4\pi/k^2$. $k=\sqrt{2\times469.5\times0.10}/197.3=0.0491\ \mathrm{fm^{-1}}$, $\sigma=5.2\times10^3\ \mathrm{fm^2}=52\ \mathrm{b}$. $4\pi a_s^2$ 이 무한대여도 단면적은 유니터리 한계에서 멈춘다.

</details>

**15.** 바닥 상태 수소 원자에 전자가 탄성 산란될 때, 표적이 보는 퍼텐셜은 양성자의 쿨롱 퍼텐셜에서 전자 구름(밀도 $\rho=e^{-2r/a_0}/\pi a_0^3$)의 퍼텐셜을 뺀 것이다. ⑤의 형상 인자를 써서 (1) $f_\mathrm B=\dfrac{2}{a_0q^2}\big[1-F(q)\big]$, $F=\dfrac{16}{(4+q^2a_0^2)^2}$ 을 보이고 $f_\mathrm B=2a_0\dfrac{8+q^2a_0^2}{(4+q^2a_0^2)^2}$ 으로 정리하시오. (2) $54.4\ \mathrm{eV}$ 전자에서 $\theta=0°$, $90°$ 의 미분 단면적을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (2) $0.280\ \mathrm{\AA^2/sr}$, $0.0138\ \mathrm{\AA^2/sr}$

해설 (1) 점전하 부분의 보른 진폭은 ⑤에서 $\mu\to0$, $2m\lvert\beta\rvert/\hbar^2=2/a_0$ 이므로 $2/(a_0q^2)$ (전자가 양성자에 끌림). 전자 구름은 부호가 반대이고 $F(q)$ 가 곱해진다. $F=\int\rho e^{-i\mathbf q\cdot\mathbf r}d^3r=\frac{4\pi}{q}\int r\rho\sin qr\,dr=\frac{16}{(4+x^2)^2}$ ($x=qa_0$, 디딤 예제 2 의 적분을 $\mu=2/a_0$ 에서 $\mu$ 로 미분해 얻는다). $1-F=\frac{x^2(8+x^2)}{(4+x^2)^2}$ 를 넣으면 결과. $q\to0$ 에서 $f\to a_0$ 로 유한하다 — 중성 원자는 멀리서 가려져 있다.
(2) $k=\sqrt{54.4/3.81}=3.78\ \mathrm{\AA^{-1}}$, $ka_0=2.00$. $0°$: $f=a_0$, $a_0^2=0.280\ \mathrm{\AA^2}$. $90°$: $x=2\sqrt2$, $f=2a_0\cdot16/144=0.118\ \mathrm{\AA}$, $0.0138\ \mathrm{\AA^2}$.

</details>

**16.** 이중 슬릿의 두 경로에 광자의 편광을 표지로 붙인다. 위 경로는 편광 $\lvert H\rangle$, 아래 경로는 $H$ 에서 각 $\phi$ 만큼 돌린 편광이 된다. (1) 무늬의 가시도를 $\phi$ 로 쓰시오. (2) $\phi=30°$ 일 때 가시도는? (3) 가시도를 0.1 아래로 낮추려면 $\phi$ 는?

<!-- 그림 요청: 문제 16의 장치. 왼쪽에서 수평 편광(H) 광자가 이중 슬릿에 들어오고, 아래 슬릿 바로 뒤에만 반파장판(빠른 축 각 φ/2, 이름표 "편광을 φ 만큼 회전")이 놓여 있다. 오른쪽 스크린에 간섭 무늬가 생기는 자리를 표시하되 무늬의 진하기는 그리지 않는다. 두 경로에 "|위⟩|H⟩", "|아래⟩|φ⟩" 이름표. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathcal V=\lvert\cos\phi\rvert$ (2) $0.87$ (3) $\phi>84°$

해설 경로 상태 $\tfrac{1}{\sqrt2}(\lvert\text{위}\rangle\lvert H\rangle+\lvert\text{아래}\rangle\lvert\phi\rangle)$ 에서 편광에 대해 대각합을 취하면 경로의 비대각 원소에 $\langle H\vert\phi\rangle=\cos\phi$ 가 곱해진다(⑨의 $\varepsilon$). 세기 $\propto1+\lvert\varepsilon\rvert\cos(\text{위상차}+\arg\varepsilon)$ 이므로 가시도 $=\lvert\cos\phi\rvert$. (3) $\cos\phi<0.1$, $\phi>84.3°$. 편광을 직교하게 만들면($90°$) 경로가 완전히 기록되어 무늬가 사라진다.

</details>

### 도전

**17.** 치렐손 한계를 증명하시오. $A$, $A'$ (앨리스), $B$, $B'$ (밥)이 고유값 $\pm1$ 의 관측량($A^2=\hat1$ 등)일 때 $\hat C=A\otimes(B+B')+A'\otimes(B-B')$ 에 대해 (1) $\hat C^2=4\,\hat1-[A,A']\otimes[B,B']$ 을 보이고 (2) $\lvert\langle\hat C\rangle\rvert\le2\sqrt2$ 를 유도하시오. (3) 등호가 성립하는 예를 들고, 고전적인 경우 $\lvert\langle\hat C\rangle\rvert\le2$ 로 돌아가는 까닭을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 아래 풀이

해설 (1) $(B\pm B')^2=2\hat1\pm\{B,B'\}$ 이므로 $A^2\otimes(B+B')^2+A'^2\otimes(B-B')^2=4\hat1$. 교차 항은 $AA'\otimes(B+B')(B-B')+A'A\otimes(B-B')(B+B')=-AA'\otimes[B,B']+A'A\otimes[B,B']=-[A,A']\otimes[B,B']$.
(2) $\lVert[A,A']\rVert\le2\lVert A\rVert\lVert A'\rVert=2$, 같은 식으로 $\lVert[B,B']\rVert\le2$. 따라서 $\langle\hat C^2\rangle\le4+4=8$, $\langle\hat C\rangle^2\le\langle\hat C^2\rangle\le8$.
(3) $A=\sigma_z$, $A'=\sigma_x$, $B=(\sigma_z+\sigma_x)/\sqrt2$, $B'=(\sigma_z-\sigma_x)/\sqrt2$ 이면 $\hat C$ 의 고유값이 $\pm2\sqrt2$, $0$, $0$ 이고 최대 고유 벡터에서 등호. 고전적 변수는 모두 교환하므로 교환자 항이 0이 되어 $\hat C^2=4$, $\lvert C\rvert\le2$ 이다. **양자역학의 위반은 같은 쪽의 두 측정이 교환하지 않는 데서 나온다.**

채점 포인트: ① 교차 항의 정리 ② 연산자 노름으로 위 한계 ③ 등호 예와 고전 극한 해석.

</details>

**18.** 누군가 $\lvert0\rangle$ 과 $\lvert+\rangle$ 두 상태만은 복제할 수 있는 기계를 만들었다고 주장한다. (1) 안쪽 곱 보존으로 이 주장이 불가능함을 수치로 보이시오. (2) 만약 임의 상태를 복제할 수 있다면 단일항을 써서 빛보다 빠른 신호를 보낼 수 있음을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\langle M_0\vert M_+\rangle=\sqrt2>1$ 이 필요하여 모순 (2) 아래 풀이

해설 (1) $\langle0\vert+\rangle=1/\sqrt2=s$. 복제 전후 안쪽 곱 보존에서 $s=s^2\langle M_0\vert M_+\rangle$, 곧 $\langle M_0\vert M_+\rangle=1/s=\sqrt2$. 정규화된 상태의 안쪽 곱은 크기가 1 이하이므로 불가능하다.
(2) 앨리스가 $z$ 로 재면 밥의 입자는 $\lvert\uparrow\rangle$ 또는 $\lvert\downarrow\rangle$, $x$ 로 재면 $\lvert\pm x\rangle$ 이다. 밥이 받은 입자를 많이 복제해 $z$ 로 재어 보면, 앞의 경우는 복사본이 모두 같은 결과, 뒤의 경우는 반반이 나온다. 앨리스의 선택(1비트)이 즉시 밥에게 전해진다. 복제 불가 정리가 이것을 막는다.

채점 포인트: ① 겹침 $s$ 를 쓴 모순 ② 복제로 앨리스의 기저를 판별하는 논리 ③ 인과율과의 연결.

</details>

**19.** 학생이 단단한 공의 $ka=3.0$ 에서 "중요한 부분파는 $l\le ka$ 이므로 $l=0,1,2$ 만 더하면 된다"고 하여 $\sigma$ 를 계산했다. 각 부분파의 기여 $4(2l+1)\sin^2\delta_l/(ka)^2$ (단위 $\pi a^2$)가 $l=0\sim5$ 에서 $0.009$, $1.290$, $1.235$, $0.256$, $0.015$, $0.0003$ 이다. (1) 학생의 값과 수렴값을 비교해 오차를 구하시오. (2) $l=0$ 의 기여가 거의 0인 까닭을 $\delta_0$ 로 설명하시오. (3) 몇 개까지 더하는 것이 안전한지 디딤돌 1 의 고전 그림으로 기준을 세우시오.

<!-- 그림 요청: 문제 19의 막대그래프. 가로축 l (0~5), 세로축 4(2l+1)sin²δ_l /(ka)² (0~1.4). ka = 3.0 인 단단한 공의 값 0.009, 1.290, 1.235, 0.256, 0.015, 0.0003 을 막대로 그리고 l = 3 근처에 세로 점선 "l = ka" 를 둔다. 합계는 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2.53$ 대 $2.81$, 약 10 % 작다 (2) $\delta_0=-3.0\approx-\pi$ (3) $l\gtrsim ka+$ 몇 개

해설 (1) 앞 세 항의 합 $2.534$, 모두 더하면 $2.805$. (2) $\sin^2\delta_0=\sin^2 3.0=0.020$, $4\times0.020/9=0.009$. 바깥 파동이 반파장 가까이 밀려 위상이 거의 원래대로 돌아왔다. (3) $l$ 번째 부분파는 $b\approx(l+\tfrac12)/k$ 근처를 지나므로 $b=a$ 인 $l\approx ka-\tfrac12$ 에서 끊으면 가장자리를 스치는 부분파를 잃는다. 가장자리의 회절은 $l$ 이 $ka$ 를 넘어서도 몇 개 이어지므로 $l_\text{max}\approx ka+3$ 이상(또는 $ka+10$)을 잡고 마지막 항이 충분히 작은지 확인한다.

채점 포인트: ① 수치 비교 ② $\delta_0$ 의 $\pi$ 모호성 해석 ③ 충격 매개변수로 세운 절단 기준.

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 산란 해는 멀리서 $e^{ikz}+f(\theta)e^{ikr}/r$ 이고, 확률 흐름에서 $d\sigma/d\Omega=\lvert f\rvert^2$ 이다. 산란각 $\theta$ 는 고전역학 6 의 $\Theta$ 와 같다.
- 구 대칭 퍼텐셜은 부분파마다 위상 $\delta_l$ 만 바꾼다. $f=\frac1k\sum(2l+1)e^{i\delta_l}\sin\delta_l P_l$, $\sigma=\frac{4\pi}{k^2}\sum(2l+1)\sin^2\delta_l$.
- 광학 정리 $\sigma=(4\pi/k)\mathrm{Im}\,f(0)$: 빔에서 빠진 흐름이 앞 방향의 상쇄 간섭(그림자)이다.
- 낮은 에너지에서는 s파만 남아 $\sigma\to4\pi a_s^2$. 단단한 공은 $a_s=a$ ($4\pi a^2$), 높은 에너지에서는 $2\pi a^2$. 속박 문턱 근처에서 $a_s$ 가 발산하고, $\delta_0=\pi$ 이면 람자우어 극소.
- 리프먼–슈윙거 식은 그린 함수 $e^{ikr}/4\pi r$ 로 경계 조건을 담은 적분 방정식이고, 1차 보른 근사에서 $f=-\frac{m}{2\pi\hbar^2}\tilde V(\mathbf q)$, $q=2k\sin(\theta/2)$.
- 유카와 퍼텐셜의 보른 단면적은 유한하고, $\mu\to0$ 에서 러더퍼드 공식이 $\hbar$ 없이 그대로 재현된다. 전하 분포는 형상 인자 $\lvert F(q)\rvert^2$ 로 나타난다.
- 곱 상태가 아닌 상태가 얽힌 상태이다(두 큐비트: $\det C\ne0$). 단일항의 상관은 $E=-\mathbf a\cdot\mathbf b$.
- 실재성·국소성·선택의 자유를 가정하면 $\lvert S\rvert\le2$ (CHSH). 양자역학은 $2\sqrt2$ 까지 가고, 허점을 닫은 2015년 실험들이 위반을 확인했다.
- 측정 문제는 하나의 결과가 왜 정해지는가이다. 결어긋남은 비대각 원소를 지워 간섭을 없애지만 결과의 선택은 해석의 몫이다. 주요 해석들은 실험으로 구별되지 않는다.
- 미지의 상태는 복제할 수 없다(안쪽 곱 보존). 얽힌 짝 1쌍과 고전 2비트로 큐비트 하나를 순간 이동할 수 있고, 신호는 빛보다 빠르지 않다.

| 식 | 뜻 |
|---|---|
| $\dfrac{d\sigma}{d\Omega}=\lvert f(\theta)\rvert^2$ | 미분 단면적 |
| $f=\dfrac1k\sum(2l+1)e^{i\delta_l}\sin\delta_lP_l(\cos\theta)$ | 부분파 전개 |
| $\sigma=\dfrac{4\pi}{k}\mathrm{Im}\,f(0)$ | 광학 정리 |
| $\tan\delta_l=j_l(ka)/n_l(ka)$, $\delta_0=-ka$ | 단단한 공 |
| $a_s=a\left(1-\dfrac{\tan K_0a}{K_0a}\right)$, $\sigma\to4\pi a_s^2$ | 구형 우물의 산란 길이 |
| $f_\mathrm B=-\dfrac{m}{2\pi\hbar^2}\displaystyle\int e^{-i\mathbf q\cdot\mathbf r}V\,d^3r$ | 1차 보른 근사 |
| $f_\mathrm B=-\dfrac{2m\beta}{\hbar^2(\mu^2+q^2)}$ | 유카와 퍼텐셜 |
| $\lvert S\rvert\le2$ (국소 숨은 변수), $\le2\sqrt2$ (양자) | CHSH 부등식, 치렐손 한계 |
| $\mathrm{Tr}\,\hat\rho^2=\tfrac12(1+\lvert\mathbf r\rvert^2)$ | 2×2 밀도 연산자의 순도 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 산란 진폭 | 나가는 구면파의 계수 $f(\theta)$. 길이 차원 |
| 미분 단면적 | 입체각당 산란 확률을 넓이로 나타낸 $\lvert f\rvert^2$ |
| 부분파 | 각운동량 $l$ 성분으로 나눈 산란 파동 |
| 위상 이동 | 퍼텐셜이 $l$ 번째 부분파의 점근 위상을 밀어낸 양 $\delta_l$ |
| 유니터리 한계 | 한 부분파의 최대 단면적 $4\pi(2l+1)/k^2$ |
| 광학 정리 | 전체 단면적과 앞 방향 진폭의 허수부의 관계 |
| 산란 길이 | 낮은 에너지 극한에서 $f\to-a_s$ 인 길이. 바깥 파동 함수 직선의 영점 |
| 람자우어–타운센드 효과 | $\delta_0=\pi$ 에서 s파 산란이 사라져 원자가 투명해지는 현상 |
| 리프먼–슈윙거 식 | 나가는 파동 그린 함수로 쓴 산란의 적분 방정식 |
| 보른 근사 | 산란 진폭을 퍼텐셜의 1차(푸리에 변환)로 어림한 것 |
| 형상 인자 | 퍼진 전하 분포의 푸리에 변환 $F(q)$ |
| 얽힌 상태 | 부분계 상태의 곱으로 쓸 수 없는 상태 |
| 벨 상태 | 두 큐비트의 최대 얽힘 기저 $\lvert\Phi^\pm\rangle$, $\lvert\Psi^\pm\rangle$ |
| CHSH 부등식 | 국소 숨은 변수 이론의 상관 조합 $\lvert S\rvert\le2$ |
| 결어긋남 | 환경과의 얽힘으로 부분계의 결맞음(비대각 원소)이 사라지는 것 |
| 복제 불가 정리 | 임의의 미지 양자 상태를 복제하는 유니터리 과정은 없다 |

### 다음 단원으로

양자역학 과목을 마쳤다. 산란 이론은 「원자핵의 성질」에서 전자 산란과 형상 인자로 원자핵의 크기를 재는 데, 유카와 퍼텐셜은 핵력의 범위를 설명하는 데 바로 쓰인다. 동일 입자와 채움수의 언어는 「양자 통계와 페르미 기체」에서 페르미–디랙 분포로, 다시 고체물리학의 「금속의 자유 전자 모형」에서 전도 전자의 성질로 이어진다. 이 단원에서 본 밀도 연산자는 통계물리학의 $\hat\rho=e^{-\beta\hat H}/Z$ 로 자라고, 얽힘과 결어긋남은 양자 정보 기술의 언어가 된다.
