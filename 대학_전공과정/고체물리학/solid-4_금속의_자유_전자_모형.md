# 고체물리학 4. 금속의 자유 전자 모형 — 이온을 지우고 전자 기체만 남겼더니 금속이 보였다
<!-- prev: solid-3, tstat-5, qmech-8 -->
<!-- next: solid-5 -->

> [!NOTE]
> **이 단원의 범위**
> - 드루데 모형의 가정과 운동 방정식, 직류·교류 전기 전도도 $\sigma(\omega)$
> - 홀 효과와 홀 계수 $R_\mathrm{H} = -1/ne$, 자기 저항이 없다는 결론
> - 유전 함수 $\varepsilon_\mathrm{r}(\omega)$, 플라스마 진동수와 반사 끝, 표피 깊이, 플라스몬
> - 열전도와 비데만–프란츠 법칙: 드루데의 '운 좋은 상쇄'와 조머펠트의 로렌츠 수
> - 조머펠트 모형: 페르미 구와 $r_s$, 상태 밀도, 전자 열용량과 열적 유효 질량
> - 페르미 면 근처 전자만 참여하는 수송, 평균 자유 거리, 매티슨 규칙과 저항의 온도 의존
> - 열전자 방출(리처드슨–더시먼 식), 일함수, 접촉 전위차, 광전 효과
> - 자유 전자 모형의 성공과 한계: 양의 홀 계수, 자기 저항, 절연체의 존재

**학습 목표**

1. 드루데 모형의 네 가정에서 운동 방정식 $d\mathbf{p}/dt = -\mathbf{p}/\tau + \mathbf{f}$ 를 세우고, 직류 전도도 $\sigma_0 = ne^2\tau/m_e$ 와 교류 전도도 $\sigma(\omega) = \sigma_0/(1 - i\omega\tau)$ 를 유도할 수 있다.
2. 자기장 속의 정상 상태를 풀어 비저항 텐서를 구하고, 홀 계수 $R_\mathrm{H} = -1/ne$ 와 '자기 저항이 0'이라는 결론을 끌어내며, 실측과 비교해 모형의 한계를 짚을 수 있다.
3. 유전 함수 $\varepsilon_\mathrm{r}(\omega) = 1 - \omega_p^2/(\omega^2 + i\omega/\tau)$ 로 금속의 반사율·플라스마 끝·표피 깊이를 진동수 영역별로 계산할 수 있다.
4. 비데만–프란츠 법칙을 드루데 모형과 조머펠트 모형으로 각각 유도하고, 드루데의 결과가 거의 맞았던 까닭('운 좋은 상쇄')과 열전기 능률에서 실패한 까닭을 설명할 수 있다.
5. 전자 밀도에서 $r_s$, $k_\mathrm{F}$, $v_\mathrm{F}$, $\varepsilon_\mathrm{F}$, $T_\mathrm{F}$ 를 구하고, 측정한 전자 열용량 계수 $\gamma$ 로 열적 유효 질량을 어림할 수 있다.
6. 페르미 구의 밀림으로 전기 전도를 다시 보고, 평균 자유 거리·매티슨 규칙·잔류 저항비로 실제 금속의 저항을 해석할 수 있다.
7. 리처드슨–더시먼 식을 유도하고, 일함수·접촉 전위차·광전 효과를 하나의 에너지 준위 그림으로 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 일반물리학의 드루드 모형과 홀 효과, 열·통계물리학의 페르미 기체와 이완 시간 근사, 전자기학의 표피 깊이와 플라스마 진동수 |
| STEP 2. 기초 다지기 | 복소 응답과 시간 약속 $e^{-i\omega t}$, 2×2 텐서의 역행렬, 전자 밀도를 길이로 바꾸는 $r_s$ |
| STEP 3. 핵심 개념 | 드루데의 가정 → 교류 전도도 → 홀 효과 → 금속의 광학 → 비데만–프란츠 → 페르미 구 → 전자 열용량 → 페르미 면의 수송 → 저항의 온도 의존 → 열전자 방출과 일함수 → 모형의 성공과 한계 |
| STEP 4. 오개념 바로잡기 | "전자는 페르미 속도로 떠밀려 간다", "모든 전도 전자가 전류에 참여한다" 같은 착각 |
| STEP 5. 대학원·연구로 | 볼츠만 수송 방정식과 페르미 면 적분, 이상한 금속과 플랑크 한계 |
| STEP 6. 생활·산업·진로 | 알루미늄 송전선, 전자총의 음극, 자외선 거울과 금 나노 입자, 열 관리 |

---

## 🗺️ 단원 들어가기

1897년 톰슨(J. J. Thomson)이 전자를 발견하고 겨우 3년 뒤, 드루데(Paul Drude)는 대담한 그림을 내놓았다. 금속은 양이온의 틀 속을 전자가 기체 분자처럼 날아다니는 물질이고, 전자는 이따금 이온에 부딪혀 방향을 잃는다. 이 '전자 기체' 하나로 옴 법칙, 홀 효과, 금속 광택, 그리고 놀랍게도 **좋은 전기 도체가 좋은 열 도체**라는 50년 묵은 경험 법칙(비데만–프란츠 법칙)까지 설명되었다.

그런데 이 성공에는 이상한 구석이 있었다. 기체 분자 운동론대로라면 전자 하나가 열용량 $\tfrac32k_\mathrm{B}$ 를 보태야 하는데, 금속의 열용량은 뒬롱–프티 값 $3R$ 에서 거의 벗어나지 않았다. 전자는 분명히 있는데 열을 받지 않았다. 1927년 조머펠트(Arnold Sommerfeld)가 전자 기체에 **파울리 배타 원리**를 넣자 수수께끼가 풀렸다. 페르미 면 근처의 얇은 껍질에 있는 전자만 열을 받고, 바로 그 전자들만 전류를 나른다. 드루데 모형에서 틀린 두 값이 서로 상쇄되어 맞는 답이 나왔다는 사실도 함께 드러났다.

이 단원은 두 모형을 차례로 세우고 실측과 맞대어 본다. 이 단원을 마치면 "칼륨은 왜 자외선에 투명한데 알루미늄은 자외선 거울이 되는가?", "전자가 1초에 $10^{14}$ 번 부딪힌다면서 어떻게 원자 100개를 지나도록 부딪히지 않는가?", "알루미늄의 홀 계수는 왜 센 자기장에서 부호가 바뀌는가?"에 계산으로 답할 수 있다. 마지막 질문은 자유 전자 모형이 답하지 못하는 문제이며, 다음 단원 「에너지띠」로 가는 문이 된다.

```mermaid
flowchart LR
    A["드루데 모형<br/>고전 전자 기체 + 충돌"] --> B["전도도 σ(ω)<br/>옴 법칙의 진동수 확장"]
    A --> C["홀 효과<br/>R_H = −1/ne"]
    B --> D["유전 함수 ε_r(ω)<br/>플라스마 끝 표피 깊이"]
    A --> E["비데만–프란츠<br/>운 좋은 상쇄"]
    F["조머펠트 모형<br/>페르미–디랙 통계"] --> G["페르미 구 r_s<br/>k_F v_F T_F"]
    G --> H["전자 열용량 γT<br/>열적 유효 질량"]
    G --> I["페르미 면의 수송<br/>ℓ = v_F τ"]
    E --> J["로렌츠 수<br/>π²/3 (k_B/e)²"]
    H --> J
    I --> K["매티슨 규칙<br/>저항의 온도 의존"]
    G --> L["일함수<br/>열전자 방출 광전 효과"]
    C --> M["모형의 한계<br/>양의 R_H 절연체"]
    M --> N["다음 단원<br/>에너지띠"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전류·회로와 자기장」 ② '자유 전자 모형(드루드 모형)', ⑧ 홀 효과 | 충돌 시간 $\tau$ 로 쓴 비저항 $\rho = m/ne^2\tau$, 구리의 충돌 시간(예제 2), 홀 전압 $V_\mathrm{H} = IB/nqt$ 와 구리·반도체(예제 11) | 운동 방정식에서 교류 전도도와 홀 계수를 함께 유도하고, '자기 저항 0'과 양의 홀 계수라는 모형의 한계를 본다 |
| 열·통계물리학 「운동론과 비평형 현상」 ③ 수송 계수, ⑧ 이완 시간 근사 | $\kappa = \tfrac13 c_v\bar v\lambda$ 꼴의 수송 계수, 볼츠만 방정식에서 $\sigma = ne^2\tau/m$, 은의 이완 시간과 자유 거리(예제 11) | 같은 결과를 페르미 구의 밀림으로 다시 읽고, 열전도에 써서 비데만–프란츠 법칙을 얻는다 |
| 열·통계물리학 「양자 통계와 페르미 기체」 ④~⑧ | 상태 밀도, 페르미 에너지, 조머펠트 전개, 전자 열용량 $C_V = \gamma T$, 나트륨의 $\gamma$ (예제 7)와 파울리 상자성(예제 9) | 결과를 금속 실측과 맞대어 열적 유효 질량을 읽고, 열전도와 열전자 방출에 쓴다 |
| 양자역학 「동일 입자」 ⑦·⑧ 자유 전자 기체, ⑨ 블로흐 정리 | 상자 속 상태 세기, 구리의 페르미 에너지(예제 9), 부피 탄성률(예제 10), 1차원 블로흐 정리 맛보기 | $r_s$ 로 정리한 페르미 표, 완전한 격자가 전자를 흩뜨리지 않는다는 예고 |
| 전자기학 「전자기파」 ⑦ 표피 깊이와 금속의 반사, ⑨ 플라스마 진동수 | 좋은 도체의 $\delta = \sqrt{2/\mu\sigma\omega}$, 하겐–루벤스 관계, 나트륨의 플라스마 파장(예제 11) | 충돌을 넣은 드루데 유전 함수로 세 진동수 영역을 한 식에 담고, 알칼리 금속·알루미늄·금을 비교한다 |
| 고체물리학 「격자 진동과 포논」 | 포논의 분산 관계, 디바이 온도, 정상·움클라프 과정 | 전자가 포논에 흩어져 생기는 저항의 온도 의존 |

이 단원에서 전자의 전하는 $-e$ ($e > 0$), 자유 전자의 질량은 $m_e$ 이다. 일반물리학에서는 '드루드 모형'이라 불렀는데 같은 사람(Drude)의 이름이다. 이 책의 전공 단원은 '드루데'로 쓴다.

### 준비 운동 (사전 진단)

**Q1.** 질량 $m$ 인 입자가 힘 $F$ 와 저항력 $-mv/\tau$ 를 받는다. 종단 속도와, 정지 상태에서 출발해 종단 속도의 $1 - 1/e$ 에 이르는 시간을 구하시오.

**Q2.** 전자 밀도가 $n$ 인 3차원 자유 전자 기체(스핀 2겹)의 페르미 파수 $k_\mathrm{F}$ 를 $n$ 으로 쓰시오.

**Q3.** 페르미 기체의 전자 열용량이 고전값 $\tfrac32Nk_\mathrm{B}$ 보다 훨씬 작은 까닭을 한 문장으로 쓰시오.

**Q4.** 전기장 $\mathbf{E} = E_0\hat{\mathbf{x}}$ 와 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$ 속에서 속도 $\mathbf{v} = v\hat{\mathbf{x}}$ 로 움직이는 전자(전하 $-e$)가 받는 자기력의 방향은?

<details>
<summary>정답 및 해설</summary>

**Q1.** $v_\infty = F\tau/m$, 걸리는 시간 $\tau$. $m\dot v = F - mv/\tau$ 의 해가 $v = (F\tau/m)(1 - e^{-t/\tau})$ 이다. 이 단원의 드루데 방정식이 바로 이 꼴이다.

**Q2.** $k_\mathrm{F} = (3\pi^2n)^{1/3}$. 반지름 $k_\mathrm{F}$ 인 구 속의 상태 수 $2\cdot\frac{V}{(2\pi)^3}\cdot\frac{4\pi}{3}k_\mathrm{F}^3$ 을 $N$ 과 같게 놓는다.

**Q3.** 파울리 배타 원리 때문에 페르미 에너지 아래 $k_\mathrm{B}T$ 정도 폭의 전자만 위쪽 빈자리로 올라갈 수 있어서, 열을 받는 전자가 전체의 $T/T_\mathrm{F}$ 정도뿐이기 때문이다.

**Q4.** $+\hat{\mathbf{y}}$ 방향. $-e\,\mathbf{v}\times\mathbf{B} = -ev B(\hat{\mathbf{x}}\times\hat{\mathbf{z}}) = -evB(-\hat{\mathbf{y}}) = +evB\,\hat{\mathbf{y}}$.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 복소 응답과 시간 약속

이 단원은 물리학 영역의 약속대로 진동하는 양을 $\mathbf{E}(t) = \mathrm{Re}[\mathbf{E}(\omega)e^{-i\omega t}]$ 로 쓴다. 평면파 $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ 와 같은 약속이고, 전자기학 「전자기파」와도 같다. 이 약속에서 시간 미분은 곱셈 $d/dt \to -i\omega$ 가 된다.

선형 응답 $\mathbf{J}(\omega) = \sigma(\omega)\mathbf{E}(\omega)$ 에서 $\sigma$ 가 복소수이면 전류와 전기장의 위상이 어긋난다. $\sigma = \lvert\sigma\rvert e^{i\phi}$ 이면 $\mathbf{J} \propto \cos(\omega t - \phi)$ 이므로 **전류가 전기장보다 $\phi$ 만큼 늦다**. 시간 평균 일률 밀도는 전자기학 「전자기파」 디딤돌 3 의 공식으로

$$
\langle\mathbf{J}\cdot\mathbf{E}\rangle = \frac12\mathrm{Re}\big[\mathbf{J}\cdot\mathbf{E}^*\big] = \frac12\,\mathrm{Re}\,\sigma(\omega)\,\lvert E_0\rvert^2
$$

이다. 실수부는 에너지를 흡수(줄 가열)하고, 허수부는 에너지를 주고받기만 한다. 이 약속에서 인과적인 응답 함수는 극(pole)이 아래쪽 반평면 $\mathrm{Im}\,\omega < 0$ 에 놓인다.

**예** 응답이 $\sigma(\omega) = \sigma_0/(1 - i\omega\tau)$ 이면 극은 $\omega = -i/\tau$ 로 아래 반평면에 있다. $\omega\tau = 1$ 에서 $\sigma = \sigma_0(1 + i)/2$, 위상은 $45^\circ$ 늦고 흡수는 직류의 절반이다.

<!-- fig:solid-4-phase-lag -->

### 디딤돌 2. 2×2 텐서와 그 역행렬

자기장이 있으면 $\mathbf{E}$ 와 $\mathbf{J}$ 가 나란하지 않다. 면($xy$) 안의 성분만 보면 $E_i = \rho_{ij}J_j$ 의 **비저항 텐서** $\rho_{ij}$ 와 $J_i = \sigma_{ij}E_j$ 의 **전도도 텐서** $\sigma_{ij}$ 는 서로 역행렬이다(수학 도구 「선형대수」).

$$
\begin{pmatrix} a & b \\ -b & a \end{pmatrix}^{-1} = \frac{1}{a^2 + b^2}\begin{pmatrix} a & -b \\ b & a \end{pmatrix}
$$

주의할 점이 하나 있다. $\sigma_{xx} = a/(a^2 + b^2)$ 이므로 **$\rho_{xx} = 1/\sigma_{xx}$ 가 아니다**. 비대각 성분이 있으면 '저항의 역수 = 전도도'가 성분마다 성립하지 않는다. 실험은 보통 전류를 정해 주고($J_y = 0$) 전압을 재므로 $\rho_{ij}$ 를 직접 잰다.

**예** $a = 1$, $b = 1$ 이면 $\rho_{xx} = 1$ 인데 $\sigma_{xx} = 1/2$ 이다. 자기장이 홀 성분($b$)만 만들고 $a$ 를 바꾸지 않으면 $\rho_{xx}$ 는 변하지 않지만 $\sigma_{xx}$ 는 줄어든다.

### 디딤돌 3. 전자 밀도를 길이로 — $r_s$

금속마다 전도 전자 밀도 $n$ 은 $10^{28}\sim10^{29}\ \mathrm{m^{-3}}$ 이다. 이를 길이로 바꾸면 감이 잡힌다. 전자 하나가 차지하는 부피와 같은 부피의 구의 반지름을 $r_s$ 라 한다.

$$
\frac{4\pi}{3}r_s^3 = \frac1n, \qquad r_s = \left(\frac{3}{4\pi n}\right)^{1/3}
$$

보어 반지름 $a_0 = 0.5292\ \text{Å}$ 의 배수 $r_s/a_0$ 로 쓰면 금속은 2~6 에 모인다. 원자당 전도 전자 수 $Z$ (원자가)와 원자 수 밀도 $n_a = \rho_m N_\mathrm{A}/M$ ($\rho_m$ 은 질량 밀도, $M$ 은 몰질량)로 $n = Zn_a$ 이다.

**예** 칼륨($n = 1.40\times10^{28}\ \mathrm{m^{-3}}$)은 $r_s = [3/(4\pi\times1.40\times10^{28})]^{1/3} = 2.57\ \text{Å} = 4.86a_0$ 이다. 전자 사이 평균 거리가 수소 원자의 크기보다 다섯 배쯤 크다. $r_s$ 가 클수록 전자 기체가 묽고, 전자 사이 쿨롱 에너지($\propto 1/r_s$)에 비해 운동 에너지($\propto 1/r_s^2$)가 작아져 상호작용이 상대적으로 중요해진다.

---

## STEP 3. 📘 핵심 개념

### ① 드루데 모형 — 네 가지 가정과 운동 방정식

#### 가정

드루데는 금속 원자가 원자가 전자를 내놓아 양이온과 **전도 전자**(conduction electron)로 나뉜다고 보았다. 전도 전자 밀도 $n$ 은 원자가 $Z$ 와 원자 수 밀도의 곱이다. 그리고 이 전자 기체에 기체 분자 운동론을 적용하면서 다음을 가정했다.

| 가정 | 내용 | 무엇을 버렸나 |
|---|---|---|
| 독립 전자 근사 | 충돌과 충돌 사이에 전자끼리의 상호작용을 무시한다 | 전자 사이 쿨롱 힘 |
| 자유 전자 근사 | 충돌 사이에 이온이 주는 힘도 무시한다. 전자는 바깥 장의 힘만 받는다 | 주기 퍼텐셜 |
| 충돌 확률 | 짧은 시간 $dt$ 동안 충돌할 확률은 $dt/\tau$ 이고 전자의 위치·속도와 무관하다 | 충돌의 세부 |
| 충돌 뒤의 상태 | 충돌 직후의 속도는 이전 속도와 상관이 없고 방향은 무작위, 크기는 그 자리의 온도에 맞는다 | 충돌 전후의 기억 |

$\tau$ 를 **이완 시간**(relaxation time, 완화 시간이라고도 한다) 또는 평균 자유 시간이라 한다. 셋째 가정 때문에 충돌 사이 시간은 열·통계물리학 「운동론과 비평형 현상」 디딤돌 2 의 지수 분포를 따르고, 그 평균이 $\tau$ 이다. 넷째 가정은 충돌이 전자 기체를 열평형으로 되돌리는 유일한 수단이라는 뜻이다. 드루데는 전자가 이온에 부딪힌다고 상상했지만, 이 가정들은 무엇에 부딪히는지를 묻지 않는다. 그래서 충돌의 정체가 바뀐 뒤(⑧에서 본다)에도 운동 방정식은 그대로 살아남는다.

<!-- fig:solid-4-drude-collisions -->

#### 운동 방정식

전자 하나의 평균 운동량 $\mathbf{p}(t)$ 가 시간 $dt$ 뒤 어떻게 되는지 보자. 확률 $1 - dt/\tau$ 로 충돌하지 않고 힘 $\mathbf{f}$ 를 받아 $\mathbf{p} + \mathbf{f}\,dt$ 가 되고, 확률 $dt/\tau$ 로 충돌해 방향이 무작위인 운동량을 얻는다. 무작위 운동량의 평균은 0 이므로 충돌한 전자는 평균에 (기껏해야 $\mathbf{f}\,dt$ 정도만) 보탠다.

$$
\begin{aligned}
\mathbf{p}(t + dt) &= \Big(1 - \frac{dt}{\tau}\Big)\big[\mathbf{p}(t) + \mathbf{f}\,dt\big] + \frac{dt}{\tau}\,\mathcal{O}(\mathbf{f}\,dt)\\
&= \mathbf{p}(t) - \frac{dt}{\tau}\mathbf{p}(t) + \mathbf{f}\,dt + \mathcal{O}(dt^2)
\end{aligned}
$$

$dt \to 0$ 으로 보내면

$$
\boxed{\;\frac{d\mathbf{p}}{dt} = -\frac{\mathbf{p}}{\tau} + \mathbf{f}\;}
$$

이다. 충돌의 효과가 **마찰력** $-\mathbf{p}/\tau$ 로 바뀌었다. 전자기장 속 전자라면 $\mathbf{f} = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$ 이고 $\mathbf{p} = m_e\mathbf{v}$ 는 전자 무리의 평균 운동량이다. 일반물리학의 종단 속도 문제(준비 운동 Q1)와 같은 꼴이다. 일정한 힘을 받는 전자들을 네 가정대로 난수로 계산해 보면, 전자 하나하나의 운동량은 충돌마다 뛰지만 평균은 이 방정식의 해를 따라간다.

<!-- fig:solid-4-mean-momentum -->

#### 직류 전도도

고른 정전기장 $\mathbf{E}$ 에서 정상 상태($d\mathbf{p}/dt = 0$)는 $\mathbf{p} = -e\tau\mathbf{E}$ 이다. 평균 속도(**떠밀림 속도**, drift velocity) $\mathbf{v}_d = -e\tau\mathbf{E}/m_e$ 로 전자 $n$ 개가 움직이면 전류 밀도는

$$
\mathbf{J} = -ne\mathbf{v}_d = \frac{ne^2\tau}{m_e}\mathbf{E}
$$

$$
\sigma_0 = \frac{ne^2\tau}{m_e}, \qquad \rho_0 = \frac{1}{\sigma_0}
$$

이다. 열·통계물리학 「운동론과 비평형 현상」 ⑧이 볼츠만 방정식에서 얻은 $\sigma_\mathrm{e} = ne^2\tau/m$ 과 같다(그 단원은 충돌 단면적과 구별하려고 $\sigma_\mathrm{e}$ 로 썼다. 이 단원에서 $\sigma$ 는 언제나 전기 전도도이다). 전자의 **이동도** $\mu_e = \lvert v_d\rvert/E = e\tau/m_e$ 로 쓰면 $\sigma_0 = ne\mu_e$ 이다. 이 식은 실험으로 $\sigma_0$ 와 $n$ 을 알 때 $\tau$ 를 **거꾸로 읽어 내는** 식으로 쓴다. 드루데 모형은 $\tau$ 를 예측하지 못한다.

#### 예제 1 — 알루미늄과 칼륨의 이완 시간

0 ℃에서 비저항은 알루미늄이 약 $2.45\times10^{-8}\ \Omega\cdot\mathrm{m}$, 칼륨이 약 $6.1\times10^{-8}\ \Omega\cdot\mathrm{m}$ 이다. 전도 전자 밀도는 알루미늄 $18.1\times10^{28}\ \mathrm{m^{-3}}$ (원자당 3개), 칼륨 $1.40\times10^{28}\ \mathrm{m^{-3}}$ (원자당 1개)이다. (1) 두 금속의 $\tau$ 를 구하시오. (2) 알루미늄은 칼륨보다 비저항이 작은데 $\tau$ 는 오히려 짧다. 까닭을 설명하시오.

**풀이**
(1) $\tau = m_e/(n\rho_0e^2)$:
알루미늄 $\tau = \dfrac{9.109\times10^{-31}}{(18.1\times10^{28})(2.45\times10^{-8})(1.602\times10^{-19})^2} = 8.0\times10^{-15}\ \mathrm{s}$
칼륨 $\tau = \dfrac{9.109\times10^{-31}}{(1.40\times10^{28})(6.1\times10^{-8})(1.602\times10^{-19})^2} = 4.2\times10^{-14}\ \mathrm{s}$
(2) $\sigma_0 \propto n\tau$ 이다. 알루미늄은 전자가 13 배 많아서 $\tau$ 가 5 배 짧아도 전도도가 더 크다.

**점검** 두 값 모두 $10^{-14}\ \mathrm{s}$ 언저리로, 상온 금속의 전형적인 이완 시간이다. 단위: $\mathrm{kg}/(\mathrm{m^{-3}}\cdot\Omega\cdot\mathrm{m}\cdot\mathrm{C^2}) = \mathrm{kg\cdot m^2}/(\Omega\cdot\mathrm{C^2}) = \mathrm{s}$ ($\Omega = \mathrm{kg\cdot m^2/(s\cdot C^2)}$). 드루데는 전자가 열속력($\sim10^5\ \mathrm{m/s}$)으로 난다고 보았으므로 자유 거리를 1 nm 안팎, 원자 간격의 몇 배로 어림했고 '이온에 부딪힌다'는 그림과 맞는 듯 보였다. ⑧에서 이 어림이 틀렸음을 본다.

> [!TIP]
> 드루데 방정식의 $-\mathbf{p}/\tau$ 는 '모든 전자가 똑같이 마찰을 받는다'는 뜻이 아니다. 개별 전자는 자유롭게 날다가 갑자기 방향을 잃는다. 무리의 **평균**만 보면 그 효과가 마찰처럼 보일 뿐이다. 빗속을 뛰는 사람 무리에서 한 사람 한 사람은 넘어지고 일어나지만, 무리의 평균 속도는 매끈하게 변하는 것과 같다.

#### ✔ 바로 확인

1. (O/X) 드루데 모형의 넷째 가정은 충돌 직후 전자의 속도가 충돌 직전 속도를 기억하지 않는다는 것이다.
2. 전자 밀도는 같고 $\tau$ 가 두 배인 금속의 직류 비저항은 몇 배인가?
3. 빈칸: 드루데 모형에서 충돌의 효과는 운동 방정식에 (    ) 항 $-\mathbf{p}/\tau$ 로 들어간다.

<details>
<summary>정답</summary>

1. O — 그래서 충돌한 전자는 평균 운동량에 기여하지 않는다.
2. $1/2$ 배 — $\rho_0 = m_e/ne^2\tau$.
3. 마찰(감쇠)

</details>

### ② 교류 전기 전도 — 진동수가 $1/\tau$ 를 넘으면

전기장이 $\mathbf{E}(t) = \mathrm{Re}[\mathbf{E}(\omega)e^{-i\omega t}]$ 로 진동한다고 하자. 빛의 파장(수백 nm)이 전자의 자유 거리(수십 nm)보다 훨씬 길면 전자가 느끼는 장은 공간적으로 고르다고 볼 수 있다. 파동의 자기력은 $v/c$ 배로 작아 무시한다. 운동 방정식에 $\mathbf{p}(t) = \mathrm{Re}[\mathbf{p}(\omega)e^{-i\omega t}]$ 를 넣으면 $d/dt \to -i\omega$ 이므로

$$
-i\omega\,\mathbf{p}(\omega) = -\frac{\mathbf{p}(\omega)}{\tau} - e\mathbf{E}(\omega)
\;\Rightarrow\;
\mathbf{p}(\omega) = -\frac{e\tau\,\mathbf{E}(\omega)}{1 - i\omega\tau}
$$

이다. $\mathbf{J} = -ne\mathbf{p}/m_e$ 이므로

$$
\boxed{\;\sigma(\omega) = \frac{\sigma_0}{1 - i\omega\tau}\;}
$$

$$
\begin{aligned}
\mathrm{Re}\,\sigma &= \frac{\sigma_0}{1 + \omega^2\tau^2}\\
\mathrm{Im}\,\sigma &= \frac{\sigma_0\,\omega\tau}{1 + \omega^2\tau^2}
\end{aligned}
$$

이다. 실수부는 폭 $1/\tau$ 인 로런츠 곡선이다. 이 곡선을 **드루데 봉우리**(Drude peak)라 부른다.

| 영역 | $\sigma(\omega)$ | 뜻 |
|---|---|---|
| $\omega\tau \ll 1$ | $\approx\sigma_0$ | 전자가 장이 바뀌기 전에 여러 번 부딪힌다. 직류와 같은 옴 법칙 |
| $\omega\tau = 1$ | $\sigma_0(1 + i)/2$ | 흡수가 절반, 전류가 $45^\circ$ 늦다 |
| $\omega\tau \gg 1$ | $\approx i\,\dfrac{ne^2}{m_e\omega}$ | 충돌할 틈 없이 장에 따라 흔들린다. 전류가 $90^\circ$ 늦고 흡수가 거의 없다 |

$\omega\tau \gg 1$ 의 결과에는 $\tau$ 가 없다. 전자의 **관성**만 남은 것이다. 전류가 전압보다 $90^\circ$ 늦는 것은 코일의 성질이므로, 이 영역의 금속을 '운동 유도 용량'(kinetic inductance)을 가진 도체라고도 한다. 금속에서 $1/2\pi\tau$ 는 수 THz, 곧 먼 적외선에 있다. 그래서 라디오파·마이크로파에서 금속은 직류 옴 법칙 그대로이고(전자기학 「전자기파」 ⑦의 하겐–루벤스 영역), 가시광선에서는 셋째 줄 영역에 있다.

#### 예제 2 — 칼륨의 교류 전도도

예제 1 의 칼륨($\tau = 4.2\times10^{-14}\ \mathrm{s}$)에 대해 (1) $\omega\tau = 1$ 이 되는 진동수 $f$ 를 구하시오. (2) $f = 1\ \mathrm{GHz}$, $1\ \mathrm{THz}$, $10\ \mathrm{THz}$ 에서 $\mathrm{Re}\,\sigma/\sigma_0$ 와 전류가 전기장보다 늦는 위상을 구하시오.

**풀이**
(1) $f = 1/(2\pi\tau) = 1/(2\pi\times4.16\times10^{-14}) = 3.8\times10^{12}\ \mathrm{Hz}$
(2) $\omega\tau = f/(3.8\ \mathrm{THz})$ 이고 위상은 $\phi = \arctan(\omega\tau)$:

| $f$ | $\omega\tau$ | $\mathrm{Re}\,\sigma/\sigma_0$ | 위상 지연 |
|---|---|---|---|
| 1 GHz | $2.6\times10^{-4}$ | 1.000 | $0.015^\circ$ |
| 1 THz | 0.26 | 0.94 | $15^\circ$ |
| 10 THz | 2.6 | 0.13 | $69^\circ$ |

**점검** $\omega \to 0$ 에서 직류값, $\omega \to \infty$ 에서 $\mathrm{Re}\,\sigma \propto \omega^{-2}$ 로 줄어든다. 1 GHz 휴대 전화 신호에는 직류 옴 법칙을 그대로 써도 되지만, 10 THz(파장 30 μm 의 적외선)에서는 줄 가열이 직류의 8 분의 1 로 줄어든다.

<!-- fig:solid-4-drude-sigma -->

> [!NOTE]
> 실수부의 넓이는 $\tau$ 와 무관하다: $\int_0^\infty\mathrm{Re}\,\sigma\,d\omega = \dfrac{\pi ne^2}{2m_e}$. 충돌이 잦으면 봉우리가 낮고 넓어지고, 드물면 높고 좁아질 뿐이다. 이 **합 규칙**(sum rule)은 광학 측정에서 전도 전자 밀도를 재는 데 쓴다(문제 13).

#### ✔ 바로 확인

1. 시간 약속을 $e^{-i\omega t}$ 로 할 때 드루데 전도도의 극은 복소 $\omega$ 평면의 어디에 있는가?
2. (O/X) $\omega\tau \gg 1$ 이면 금속의 전도도는 거의 순허수이다.
3. $\omega\tau = \sqrt3$ 일 때 $\mathrm{Re}\,\sigma/\sigma_0$ 는?

<details>
<summary>정답</summary>

1. $\omega = -i/\tau$, 아래쪽 반평면 — 인과적 응답의 성질과 맞는다.
2. O — $\sigma \approx i\,ne^2/m_e\omega$.
3. $1/(1 + 3) = 0.25$

</details>

### ③ 홀 효과와 자기 저항

#### 정상 상태 풀이

도체 막대를 $x$ 방향으로 놓고 전류를 흘리며, 자기장 $\mathbf{B} = B\hat{\mathbf{z}}$ 를 건다. 정상 상태에서 드루데 방정식은

$$
0 = -\frac{m_e\mathbf{v}}{\tau} - e(\mathbf{E} + \mathbf{v}\times\mathbf{B})
$$

이다. 양변에 $ne\tau/m_e$ 를 곱하고 $\mathbf{J} = -ne\mathbf{v}$ 를 쓰면 $\sigma_0\mathbf{E} = \mathbf{J} + (\sigma_0/ne)\,\mathbf{J}\times\mathbf{B}$ 이다. 성분으로 쓰고 **사이클로트론 진동수** $\omega_c = eB/m_e$ 를 도입하면($\sigma_0B/ne = \omega_c\tau$)

$$
\begin{aligned}
\sigma_0E_x &= J_x + \omega_c\tau\,J_y\\
\sigma_0E_y &= -\omega_c\tau\,J_x + J_y
\end{aligned}
$$

이므로 비저항 텐서는

$$
\rho_{ij} = \frac{1}{\sigma_0}\begin{pmatrix} 1 & \omega_c\tau \\ -\omega_c\tau & 1 \end{pmatrix}
$$

이다. 막대의 옆면으로 전류가 빠져나가지 못하므로 $J_y = 0$ 이다. 그러면

$$
E_y = -\frac{\omega_c\tau}{\sigma_0}J_x = -\frac{B}{ne}J_x, \qquad E_x = \frac{J_x}{\sigma_0}
$$

이다. 가로 방향 전기장 $E_y$ 를 **홀 전기장**, $E_y/(J_xB)$ 를 **홀 계수**(Hall coefficient)라 한다.

$$
\boxed{\;R_\mathrm{H} \equiv \frac{E_y}{J_xB} = -\frac{1}{ne}\;}
$$

$$
\boxed{\;\rho_{xx}(B) = \frac{1}{\sigma_0} = \rho_{xx}(0)\;}
$$

두 결과가 모두 중요하다. 첫째, 홀 계수에는 $\tau$ 도 $B$ 도 없고 **운반자 밀도와 부호만** 들어 있다. 전류와 자기장의 세기·순도·온도에 상관없이 $n$ 을 잴 수 있다. 둘째, 세로 비저항이 자기장에 무관하다. 자기장 때문에 비저항이 변하는 현상을 **자기 저항**(magnetoresistance)이라 하는데, 드루데 모형의 자기 저항은 **0** 이다.

까닭은 간단하다. 모든 전자가 같은 평균 속도로 움직이므로, 홀 전기장이 쌓여 모든 전자의 로런츠 힘을 정확히 지워 주면 전자는 자기장이 없을 때처럼 곧게 나아간다. 속도가 다른 두 종류의 운반자가 있으면 한 가지 홀 전기장으로 둘을 동시에 지울 수 없어 자기 저항이 생긴다(문제 16). 홀 전기장과 전류가 이루는 각 $\tan\theta_\mathrm{H} = \lvert E_y/E_x\rvert = \omega_c\tau$ 를 **홀 각**이라 한다.

①부터 여기까지 같은 운동 방정식을 세 상황에 썼다. 나란히 놓으면 이렇다.

| 상황 | 방정식에 넣는 것 | 얻은 식 |
|---|---|---|
| 직류 전기장 | $\mathbf{f} = -e\mathbf{E}$, 정상 상태 $d\mathbf{p}/dt = 0$ | $\sigma_0 = ne^2\tau/m_e$ |
| 교류 전기장 | $\mathbf{f} = -e\mathbf{E}$, $d/dt \to -i\omega$ | $\sigma(\omega) = \sigma_0/(1 - i\omega\tau)$ |
| 직류 전기장 + 자기장 $B\hat{\mathbf{z}}$ | $\mathbf{f} = -e(\mathbf{E} + \mathbf{v}\times\mathbf{B})$, 정상 상태, $J_y = 0$ | $E_y = -(B/ne)J_x$, $E_x = J_x/\sigma_0$ |

<!-- fig:solid-4-hall-geometry -->

#### 예제 3 — 칼륨 막대의 홀 전압

두께 $t = 0.10\ \mathrm{mm}$ 인 칼륨 막대에 전류 1.0 A 를 흘리고 1.0 T 의 자기장을 두께 방향으로 걸었다. (1) 자유 전자 모형의 $R_\mathrm{H}$ 와 홀 전압 $V_\mathrm{H}$ 를 구하시오. (2) 0 ℃에서 $\omega_c\tau$ 를 구하고, 홀 각을 구하시오.

**풀이**
(1) $R_\mathrm{H} = -1/ne = -1/[(1.40\times10^{28})(1.602\times10^{-19})] = -4.46\times10^{-10}\ \mathrm{m^3/C}$. 너비 $w$ 인 막대에서 $V_\mathrm{H} = E_yw = \lvert R_\mathrm{H}\rvert J_xBw = \lvert R_\mathrm{H}\rvert IB/t$ 이므로 $V_\mathrm{H} = (4.46\times10^{-10})(1.0)(1.0)/(1.0\times10^{-4}) = 4.5\ \mu\mathrm{V}$.
(2) $\omega_c\tau = eB\tau/m_e = (1.602\times10^{-19})(1.0)(4.16\times10^{-14})/(9.109\times10^{-31}) = 7.3\times10^{-3}$, $\theta_\mathrm{H} = 0.42^\circ$.

**점검** 금속의 홀 전압은 마이크로볼트 단위라서 너비와 상관없이 두께를 얇게 만들어야 잘 보인다(일반물리학의 홀 센서가 반도체인 까닭). 실측한 알칼리 금속의 $R_\mathrm{H}$ 는 $-1/ne$ 와 약 10~20 % 안에서 맞는다. 상온에서 $\omega_c\tau \ll 1$ 이므로 전자는 사이클로트론 궤도의 아주 작은 조각만 돌고 부딪힌다. $\omega_c\tau \gtrsim 1$ 인 '센 자기장' 영역은 순수한 시료를 액체 헬륨 온도로 식혀 $\tau$ 를 수천 배 늘려야 닿을 수 있다.

<!-- sim:mj-drude-hall -->

#### ✔ 바로 확인

1. (O/X) 드루데 모형에서 홀 계수는 이완 시간이 길수록 크다.
2. 전자 밀도가 칼륨의 두 배인 금속의 홀 계수는 칼륨의 몇 배인가?
3. 빈칸: 드루데 모형에서 자기장을 걸어도 세로 비저항이 변하지 않는 까닭은 (    ) 전기장이 모든 전자의 로런츠 힘을 정확히 지우기 때문이다.

<details>
<summary>정답</summary>

1. X — $R_\mathrm{H} = -1/ne$ 에는 $\tau$ 가 없다.
2. $1/2$ 배 — 부호는 같은 음수.
3. 홀

</details>

### ④ 유전 함수와 금속의 광학 — 플라스마 끝과 표피 깊이

#### 전도도에서 유전 함수로

전자기학 「전자기파」에서 금속은 '전도도 $\sigma$ 를 가진 매질'로, 플라스마는 '유전율이 음수가 되는 매질'로 따로 다루었다. 두 그림은 같은 것이다. 앙페르–맥스웰 법칙에 $\mathbf{J} = \sigma(\omega)\mathbf{E}$ 를 넣고 $\partial/\partial t \to -i\omega$ 로 쓰면

$$
\begin{aligned}
\nabla\times\mathbf{B} &= \mu_0\sigma\mathbf{E} - i\omega\mu_0\varepsilon_0\mathbf{E}\\
&= -i\omega\mu_0\varepsilon_0\Big[1 + \frac{i\sigma(\omega)}{\varepsilon_0\omega}\Big]\mathbf{E}
\end{aligned}
$$

이다. 대괄호를 **유전 함수**(dielectric function) $\varepsilon_\mathrm{r}(\omega)$ 로 부르면, 전도 전류를 편극 전류로 다시 읽은 셈이다. 드루데 전도도를 넣고 $\sigma_0/\varepsilon_0 = \omega_p^2\tau$ 를 쓰면

$$
\boxed{\;\varepsilon_\mathrm{r}(\omega) = 1 - \frac{\omega_p^2}{\omega^2 + i\omega/\tau}\;}
$$

$$
\omega_p^2 = \frac{ne^2}{\varepsilon_0m_e}
$$

이다(한 전자의 에너지 $\varepsilon$ 와 헷갈리지 않게 유전 함수에는 언제나 첨자 r 을 붙인다). $\tau \to \infty$ 이면 전자기학 「전자기파」 ⑨의 $1 - \omega_p^2/\omega^2$ 로, $\omega \to 0$ 이면 같은 단원 ⑦의 좋은 도체 $\varepsilon_\mathrm{r} \approx i\sigma_0/\varepsilon_0\omega$ 로 돌아간다. 실제 금속에서는 이온 심과 채워진 d 껍질도 편극되므로 앞의 1 을 상수 $\varepsilon_\infty$ ($> 1$)로 바꾸어 쓴다.

#### 세 진동수 영역

금속에서는 $\omega_p\tau$ 가 수백이므로 $1/\tau \ll \omega_p$ 이다. 진동수 축이 세 토막으로 나뉜다.

| 영역 | $\varepsilon_\mathrm{r}$ | 빛의 운명 |
|---|---|---|
| $\omega \ll 1/\tau$ (라디오·마이크로파) | $\approx i\sigma_0/\varepsilon_0\omega$, 크고 허수 | 표피 깊이 $\delta = \sqrt{2/\mu_0\sigma_0\omega}$ 안에서 감쇠, 하겐–루벤스 반사 |
| $1/\tau \ll \omega < \omega_p$ (적외선·가시광선) | $\approx 1 - \omega_p^2/\omega^2 < 0$, 거의 실수 | 거의 전부 반사, 침투 길이 $\approx c/\sqrt{\omega_p^2 - \omega^2}$ |
| $\omega > \omega_p$ (자외선) | $> 0$ | 투명, 굴절률 $\sqrt{1 - \omega_p^2/\omega^2} < 1$ |

가운데 영역에서 반사되지 못한 몫은 작은 허수부 $\mathrm{Im}\,\varepsilon_\mathrm{r} \approx \omega_p^2/\omega^3\tau$ 에서 나온다. 수직 입사 반사율 $R = \lvert(\tilde n - 1)/(\tilde n + 1)\rvert^2$ 를 이 영역($1/\tau \ll \omega \ll \omega_p$)에서 전개하면(문제 17)

$$
1 - R \approx \frac{2}{\omega_p\tau}
$$

로 진동수에 무관하다(알루미늄 약 1 %, 칼륨 약 0.7 %). $\omega_p$ 를 넘는 순간 반사율이 1 에서 몇 % 로 뚝 떨어지는데, 이것을 **플라스마 반사 끝**(plasma edge)이라 한다. 금속이 반짝이는 까닭과 금속 박막이 자외선에서 갑자기 투명해지는 까닭이 한 식에 들어 있다.

#### 알칼리 금속은 자외선에 투명하다

자유 전자값 $\lambda_p = 2\pi c/\omega_p$ 와 실측한 투과 시작 파장을 비교한다.

| 금속 | $n\ (10^{28}\ \mathrm{m^{-3}})$ | $\hbar\omega_p$ (eV) | $\lambda_p$ (자유 전자, nm) | 투과가 시작되는 파장(실측, nm) |
|---|---|---|---|---|
| Li | 4.70 | 8.05 | 154 | 약 200 |
| Na | 2.65 | 6.05 | 205 | 약 210 |
| K | 1.40 | 4.40 | 282 | 약 310 |

나트륨과 칼륨은 10 % 안팎으로 맞는다. 단 하나의 매개변수 $n$ 으로 자외선 투명 파장을 맞힌 것은 자유 전자 모형의 큰 성공이다. 리튬의 어긋남은 리튬 전자가 자유 전자보다 '무겁게' 움직이기 때문으로(⑦의 유효 질량), 「에너지띠」에서 다룬다.

#### 예제 4 — 알루미늄 거울과 칼륨 창

(1) 알루미늄($n = 18.1\times10^{28}\ \mathrm{m^{-3}}$)의 $\hbar\omega_p$ 와 $\lambda_p$ 를 구하시오. (2) 수소의 라이먼 알파선(121.6 nm, 10.2 eV)을 알루미늄과 칼륨이 반사하는지 판단하시오. (3) 가시광선(2.0 eV)에서 알루미늄의 드루데 반사율을 $\omega_p\tau = 190$ 으로 어림하시오.

**풀이**
(1) $\omega_p = \sqrt{(18.1\times10^{28})(1.602\times10^{-19})^2/[(8.854\times10^{-12})(9.109\times10^{-31})]} = 2.40\times10^{16}\ \mathrm{s^{-1}}$, $\hbar\omega_p = 15.8\ \mathrm{eV}$, $\lambda_p = 2\pi c/\omega_p = 78\ \mathrm{nm}$.
(2) 10.2 eV 는 알루미늄의 $\hbar\omega_p$ 보다 작으므로 반사된다($\varepsilon_\mathrm{r} = 1 - (15.8/10.2)^2 = -1.40$, 드루데 반사율 약 0.99). 칼륨은 $\hbar\omega_p = 4.40\ \mathrm{eV}$ 보다 크므로 투과한다($\varepsilon_\mathrm{r} = 0.81$, $R \approx 0.003$).
(3) $1 - R \approx 2/(\omega_p\tau) = 0.010$, $R \approx 0.99$.

**점검** 실제 알루미늄의 가시광선 반사율은 약 0.9 로 드루데 값보다 조금 낮다. 1.5 eV 근처에 띠 사이 전이에 의한 흡수가 있기 때문이다(「에너지띠」). 그래도 알루미늄은 100 nm 남짓까지 반사율이 높아 자외선 망원경의 거울 코팅으로 쓴다. 전자 에너지 손실 분광으로 잰 알루미늄의 플라스몬 에너지는 약 15 eV 로 자유 전자값과 잘 맞는다.

<!-- fig:solid-4-metal-optics -->

#### 표피 깊이 — 두 가지 영역

장의 진폭이 $1/e$ 로 줄어드는 거리는 $\delta = c/(\omega\,\mathrm{Im}\,\tilde n)$ 이다. 마이크로파 영역에서는 전자기학 「전자기파」 ⑦의 $\delta = \sqrt{2/\mu_0\sigma_0\omega}$ 이고, 가운데 영역($1/\tau \ll \omega \ll \omega_p$)에서는 $\tilde n \approx i\omega_p/\omega$ 이므로

$$
\delta \approx \frac{c}{\omega_p}
$$

로 진동수와 충돌에 무관한 상수이다. 두 영역의 감쇠는 까닭이 다르다. 여기에 옴 법칙 자체가 깨지는 경우까지 나란히 놓으면 이렇다.

| 경우 | 조건 | 표피 깊이 | 전자가 하는 일 |
|---|---|---|---|
| 고전 표피 효과 | 마이크로파 영역, $\omega \ll 1/\tau$ | $\sqrt{2/\mu_0\sigma_0\omega}$ | 충돌이 장을 흡수해 생긴 감쇠 |
| '반사형' 감쇠 | 가운데 영역, $1/\tau \ll \omega \ll \omega_p$ | $\approx c/\omega_p$ | 전자가 관성으로 장을 되밀어 낸다 |
| **이상 표피 효과** | 저온의 순수한 금속, 자유 거리 $\ell$ 이 $\delta$ 보다 길다 | 국소적인 옴 법칙 $\mathbf{J}(\mathbf{r}) = \sigma\mathbf{E}(\mathbf{r})$ 가 깨진다 | 전자가 표피층을 지나가 버린다 |

#### 예제 5 — 금의 표피 깊이: 1 GHz 와 2 eV

금($n = 5.90\times10^{28}\ \mathrm{m^{-3}}$, 0 ℃ 비저항 약 $2.04\times10^{-8}\ \Omega\cdot\mathrm{m}$)에 대해 (1) $\tau$ 와 1 GHz 에서의 $\omega\tau$, 표피 깊이를 구하시오. (2) 2.0 eV 빛에서 $\omega\tau$ 와 자유 전자 모형의 침투 길이를 구하시오.

**풀이**
(1) $\tau = m_e/(n\rho_0e^2) = 3.0\times10^{-14}\ \mathrm{s}$, $\omega\tau = 2\pi(10^9)(2.95\times10^{-14}) = 1.9\times10^{-4} \ll 1$ 이므로 고전 표피 효과: $\delta = \sqrt{2\rho_0/\mu_0\omega} = \sqrt{2(2.04\times10^{-8})/[(4\pi\times10^{-7})(2\pi\times10^9)]} = 2.3\ \mu\mathrm{m}$.
(2) $\omega = 2.0\ \mathrm{eV}/\hbar = 3.04\times10^{15}\ \mathrm{s^{-1}}$, $\omega\tau = 90 \gg 1$. $\omega_p = 1.37\times10^{16}\ \mathrm{s^{-1}}$ 이므로 $\delta \approx c/\omega_p = 22\ \mathrm{nm}$ (정확한 드루데 값 22.4 nm).

**점검** 1 GHz 회로를 수~10 μm 의 금으로 도금하면 충분한 까닭(표피 깊이 몇 개)과, 두께 수십 nm 의 금박을 빛에 비추면 초록빛이 비쳐 보이는 까닭이 같은 계산에서 나온다. 실제 금은 d 전자 때문에 $\varepsilon_\infty$ 가 1 보다 커서 가시광선의 $\mathrm{Re}\,\varepsilon_\mathrm{r}$ 가 자유 전자값(−19)의 절반 정도이다.

#### 플라스몬 — 전자 기체의 집단 진동

$\varepsilon_\mathrm{r}(\omega) = 0$ 이면 바깥 장 없이도 $\mathbf{D} = 0$ 인 채로 $\mathbf{E} \neq 0$ 일 수 있다. 이것이 세로 방향의 자유 진동이다. 손으로 확인하면 쉽다. 전자 기체 전체를 이온 배경에 대해 $u$ 만큼 밀면 두 면에 면전하 $\mp neu$ 가 생기고 그 사이에 전기장 $neu/\varepsilon_0$ 가 선다. 전자 하나의 운동 방정식 $m_e\ddot u = -e(neu/\varepsilon_0)$ 는 진동수 $\omega_p$ 의 단진동이다. 이 진동을 양자화한 것이 **플라스몬**(plasmon)으로, 에너지는 $\hbar\omega_p$ (알루미늄 약 15 eV)여서 상온에서는 들뜨지 않고 빠른 전자가 지나갈 때만 만들어진다. 금속 표면을 따라 진동하는 표면 플라스몬은 $\omega_p/\sqrt2$, 작은 금속 구는 $\omega_p/\sqrt3$ 근처에서 공명한다. 금 나노 입자 용액이 붉은 것은 이 공명이 d 전자의 영향으로 초록빛(약 520 nm) 근처로 내려와 그 빛을 흡수하기 때문이다.

<!-- sim:mj-metal-optics -->

#### ✔ 바로 확인

1. (O/X) 드루데 모형에서 $1/\tau \ll \omega < \omega_p$ 인 빛은 금속에 거의 흡수되지 않고 반사된다.
2. 전자 밀도가 칼륨의 8 배인 금속의 자유 전자 $\lambda_p$ 는 칼륨의 몇 배인가?
3. 빈칸: 금속의 가시광선 침투 길이는 대략 $c/(\quad)$ 로, 진동수에 거의 무관하다.

<details>
<summary>정답</summary>

1. O — 흡수되는 몫은 약 $2/\omega_p\tau$ 로 1 % 안팎이다.
2. $1/\sqrt8 \approx 0.35$ 배 — $\lambda_p \propto n^{-1/2}$.
3. $\omega_p$

</details>

### ⑤ 열전도와 비데만–프란츠 법칙 — 운 좋은 상쇄

#### 경험 법칙

1853년 비데만(Gustav Wiedemann)과 프란츠(Rudolph Franz)는 금속의 열전도도 $\kappa$ 와 전기 전도도 $\sigma$ 의 비가 금속마다 거의 같음을 발견했다. 뒤에 로렌츠(Ludvig Lorenz)는 그 비가 절대 온도에 비례함을 보였다. 이것이 **비데만–프란츠 법칙**이다.

$$
\frac{\kappa}{\sigma T} = L \approx \text{일정}
$$

$L$ 을 **로렌츠 수**(Lorenz number)라 한다. 금속에서 열의 대부분을 전도 전자가 나른다면, 두 수송 계수에 공통인 $\tau$ 와 $n$ 이 비에서 지워질 것이라는 예상이 든다.

#### 드루데의 계산

열·통계물리학 「운동론과 비평형 현상」 ③에서 기체의 열전도도를 $\kappa = \tfrac13 c_v\langle v^2\rangle\tau$ ($c_v$ 는 단위 부피당 열용량, $\langle v^2\rangle\tau = \bar v\lambda$ 꼴)로 얻었다. 드루데는 전자 기체를 고전 이상 기체로 보고 $c_v = \tfrac32nk_\mathrm{B}$, $\langle v^2\rangle = 3k_\mathrm{B}T/m_e$ 를 넣었다.

$$
\begin{aligned}
\kappa_\text{드루데} &= \frac13\cdot\frac32nk_\mathrm{B}\cdot\frac{3k_\mathrm{B}T}{m_e}\cdot\tau = \frac32\,\frac{nk_\mathrm{B}^2T\tau}{m_e}\\
\frac{\kappa}{\sigma T} &= \frac32\Big(\frac{k_\mathrm{B}}{e}\Big)^2 = 1.11\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}
\end{aligned}
$$

$\tau$ 와 $n$ 이 정말 지워졌고, 결과는 실측(약 $2.2\sim2.4\times10^{-8}$)의 절반쯤이다. 드루데 자신은 전기 전도도를 실제의 절반으로 계산한 인수 2 의 실수 때문에 두 배인 $2.2\times10^{-8}$ 을 얻어 실측과 거의 일치한다고 보고했다. 이 '일치'가 전자 기체 모형을 널리 받아들이게 만들었다.

#### 조머펠트의 계산

양자 통계를 따르면 열을 받는 전자는 페르미 면 근처의 일부뿐이고(열·통계물리학 「양자 통계와 페르미 기체」 ⑦), 그 전자들은 페르미 속력 $v_\mathrm{F}$ 로 난다.

$$
c_v = \frac{\pi^2}{2}nk_\mathrm{B}\frac{T}{T_\mathrm{F}}, \qquad \langle v^2\rangle = v_\mathrm{F}^2 = \frac{2\varepsilon_\mathrm{F}}{m_e}
$$

을 같은 식에 넣으면 $\varepsilon_\mathrm{F} = k_\mathrm{B}T_\mathrm{F}$ 가 지워져

$$
\kappa = \frac{\pi^2}{3}\frac{nk_\mathrm{B}^2T\tau}{m_e}
$$

$$
\boxed{\;L = \frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\Big(\frac{k_\mathrm{B}}{e}\Big)^2 = 2.44\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}\;}
$$

이다. 이번에는 상수 인수까지 맞는다. 지금까지 나온 로렌츠 수를 모으면 이렇다.

| 값의 출처 | $L$ 의 식 | $L\ (10^{-8}\ \mathrm{W\cdot\Omega/K^2})$ |
|---|---|---|
| 드루데 모형(바른 계산) | $\tfrac32(k_\mathrm{B}/e)^2$ | 1.11 |
| 드루데의 보고(인수 2 의 실수) | 위 값의 두 배 | 2.2 |
| 조머펠트 모형 | $\tfrac{\pi^2}{3}(k_\mathrm{B}/e)^2$ | 2.44 |
| 실측 | | 약 2.2~2.4 |

#### 무엇이 상쇄되었나

두 계산의 재료를 칼륨($T_\mathrm{F} = 2.46\times10^4\ \mathrm{K}$, 300 K)에서 비교해 보자.

| 재료 | 드루데(고전) | 조머펠트(양자) | 비(양자/고전) |
|---|---|---|---|
| 열용량 $c_v$ | $\tfrac32nk_\mathrm{B}$ | $\tfrac{\pi^2}{2}nk_\mathrm{B}(T/T_\mathrm{F})$ | $\tfrac{\pi^2}{3}\tfrac{T}{T_\mathrm{F}} \approx 0.040$ |
| 속력의 제곱 $\langle v^2\rangle$ | $3k_\mathrm{B}T/m_e$ | $2k_\mathrm{B}T_\mathrm{F}/m_e$ | $\tfrac23\tfrac{T_\mathrm{F}}{T} \approx 55$ |
| 곱 | | | $\tfrac{2\pi^2}{9} = 2.19$ |

열용량은 수십~100 배 너무 컸고 속력의 제곱은 그만큼 너무 작았다. 두 오차가 $T/T_\mathrm{F}$ 의 거듭제곱으로 정확히 상쇄되어 온도에 무관한 수 인수만 남은 것이다. 이것이 드루데의 **운 좋은 상쇄**이다.

<!-- fig:solid-4-lucky-cancel -->

상쇄가 일어나지 않는 양에서는 드루데 모형이 크게 틀린다. 열전기 능률(제베크 계수) $Q$ 는 열용량만 들어가 $Q = -c_v/3ne$ 꼴이므로 드루데 값은 $-k_\mathrm{B}/2e = -43\ \mu\mathrm{V/K}$, 조머펠트 값은 $-(\pi^2/6)(k_\mathrm{B}/e)(k_\mathrm{B}T/\varepsilon_\mathrm{F})$ (칼륨 300 K 에서 $-1.7\ \mu\mathrm{V/K}$)이다. 실측은 대개 수 $\mu\mathrm{V/K}$ (구리·금 약 $+2$, 알루미늄 약 $-1.7$)로 드루데 값의 수십 분의 1 이다. 구리·금의 부호가 양수인 것은 자유 전자 모형으로도 설명되지 않는다.

#### 예제 6 — 금과 알루미늄의 로렌츠 수

300 K 에서 금은 $\kappa \approx 317\ \mathrm{W/(m\cdot K)}$, $\rho \approx 2.26\times10^{-8}\ \Omega\cdot\mathrm{m}$, 알루미늄은 $\kappa \approx 237\ \mathrm{W/(m\cdot K)}$, $\rho \approx 2.73\times10^{-8}\ \Omega\cdot\mathrm{m}$ 이다. 로렌츠 수를 구하고 조머펠트 값과 비교하시오.

**풀이** $L = \kappa\rho/T$:
금 $L = (317)(2.26\times10^{-8})/300 = 2.39\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}$ (조머펠트 값의 98 %)
알루미늄 $L = (237)(2.73\times10^{-8})/300 = 2.16\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}$ (88 %)

**점검** 단위 $\mathrm{W/(m\cdot K)}\cdot\Omega\cdot\mathrm{m}/\mathrm{K} = \mathrm{W\cdot\Omega/K^2}$. 상온에서 10 % 안에서 맞는다. 법칙은 전기 전류와 열 전류를 흩뜨리는 충돌이 **같은 $\tau$** 를 가질 때, 곧 충돌이 탄성적이어서 전자 에너지를 거의 바꾸지 않을 때 성립한다. 디바이 온도보다 훨씬 낮은 중간 온도에서는 포논이 전자 에너지를 조금씩 바꾸는 작은 각 충돌이 열 전류를 더 쉽게 흩뜨려 $L$ 이 작아지고, 불순물 산란만 남는 아주 낮은 온도에서 다시 $2.44\times10^{-8}$ 으로 돌아온다.

#### ✔ 바로 확인

1. (O/X) 드루데 모형이 열용량을 과대평가하고도 로렌츠 수를 거의 맞힌 것은 속력의 제곱을 그만큼 과소평가했기 때문이다.
2. 로렌츠 수 $L = 2.44\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}$ 인 금속의 300 K 비저항이 $5.0\times10^{-8}\ \Omega\cdot\mathrm{m}$ 일 때 전자가 나르는 열전도도는?
3. 빈칸: 드루데 모형이 크게 틀리는 열전기 능률에는 (    )만 들어가 상쇄가 일어나지 않는다.

<details>
<summary>정답</summary>

1. O — 두 오차의 곱이 $2\pi^2/9$ 로 온도와 무관하다.
2. $\kappa = LT/\rho = (2.44\times10^{-8})(300)/(5.0\times10^{-8}) = 146\ \mathrm{W/(m\cdot K)}$
3. 열용량

</details>

### ⑥ 조머펠트 모형 — 페르미 구와 $r_s$

#### 드루데 모형에서 바꾸는 것은 하나뿐

조머펠트 모형은 드루데의 네 가정을 그대로 두고 **전자의 속도 분포만** 맥스웰–볼츠만 분포에서 페르미–디랙 분포로 바꾼다. 전자를 부피 $V$ 의 상자에 가두고 주기 경계 조건을 쓰면 허용되는 파수는 $\mathbf{k}$ 공간에서 부피 $(2\pi)^3/V$ 마다 하나씩 있고, 각 파수에 스핀 상태가 둘이다(양자역학 「동일 입자」 ⑦, 디딤돌 4). 절대 영도에서 $N$ 개의 전자는 에너지가 낮은 상태부터 채워 $\mathbf{k}$ 공간의 공, **페르미 구**(Fermi sphere)를 이루고, 그 표면이 **페르미 면**이다. 열·통계물리학 「양자 통계와 페르미 기체」 ④·⑤에서 얻은 결과를 모으면

$$
\begin{aligned}
k_\mathrm{F} &= (3\pi^2n)^{1/3}, \qquad \varepsilon_\mathrm{F} = \frac{\hbar^2k_\mathrm{F}^2}{2m_e}\\
v_\mathrm{F} &= \frac{\hbar k_\mathrm{F}}{m_e}, \qquad T_\mathrm{F} = \frac{\varepsilon_\mathrm{F}}{k_\mathrm{B}}\\
g(\varepsilon_\mathrm{F}) &= \frac{3N}{2\varepsilon_\mathrm{F}}
\end{aligned}
$$

이다. $g(\varepsilon)$ 는 스핀 2겹을 포함한 전체 상태 밀도이다. 이 값들은 이제부터 금속의 모든 성질에 들어가는 눈금이다.

#### $r_s$ 로 쓰면

디딤돌 3 의 $r_s$ 로 바꾸면 $n = 3/4\pi r_s^3$ 이므로 $k_\mathrm{F}r_s = (9\pi/4)^{1/3} = 1.92$ 이다. 상수를 모두 계산해 두면

$$
\begin{aligned}
k_\mathrm{F} &= \frac{3.63}{r_s/a_0}\ \text{Å}^{-1}\\
\varepsilon_\mathrm{F} &= \frac{50.1\ \mathrm{eV}}{(r_s/a_0)^2}\\
v_\mathrm{F} &= \frac{4.20\times10^6\ \mathrm{m/s}}{r_s/a_0}\\
T_\mathrm{F} &= \frac{5.82\times10^5\ \mathrm{K}}{(r_s/a_0)^2}
\end{aligned}
$$

이다. 대표 금속의 값은 다음과 같다($n$ 은 저온 실측 밀도와 원자가에서 얻은 값).

| 금속 | 원자가 | $n\ (10^{28}\ \mathrm{m^{-3}})$ | $r_s/a_0$ | $k_\mathrm{F}\ (\text{Å}^{-1})$ | $\varepsilon_\mathrm{F}$ (eV) | $v_\mathrm{F}\ (10^6\ \mathrm{m/s})$ | $T_\mathrm{F}\ (10^4\ \mathrm{K})$ |
|---|---|---|---|---|---|---|---|
| Li | 1 | 4.70 | 3.25 | 1.12 | 4.75 | 1.29 | 5.51 |
| Na | 1 | 2.65 | 3.93 | 0.92 | 3.24 | 1.07 | 3.76 |
| K | 1 | 1.40 | 4.86 | 0.75 | 2.12 | 0.86 | 2.46 |
| Cu | 1 | 8.47 | 2.67 | 1.36 | 7.04 | 1.57 | 8.17 |
| Ag | 1 | 5.86 | 3.02 | 1.20 | 5.51 | 1.39 | 6.39 |
| Au | 1 | 5.90 | 3.01 | 1.20 | 5.53 | 1.39 | 6.42 |
| Al | 3 | 18.1 | 2.07 | 1.75 | 11.7 | 2.03 | 13.5 |

세 가지가 눈에 띈다.

| 눈금 | 크기 | 무엇과 견주나 | 뜻 |
|---|---|---|---|
| 페르미 온도 $T_\mathrm{F}$ | 수만~십만 K | 금속의 녹는점보다 훨씬 높다 | 전자 기체는 상온에서 **깊이 축퇴**되어 있다($T/T_\mathrm{F} \sim 0.01$) |
| 페르미 속력 $v_\mathrm{F}$ | 빛의 속력의 1 % 정도 | 상온의 고전 열속력($\sim10^5\ \mathrm{m/s}$)보다 10 배 남짓 크다 | 열을 나르는 전자의 속력이다(⑤) |
| 페르미 파장 $2\pi/k_\mathrm{F}$ | 수 Å | 원자 간격과 같은 크기이다 | 격자의 주기성이 전자에게 보이지 않을 수 없다는 예감이 든다(⑪, 「에너지띠」) |

페르미 면의 전자는 **절대 영도에서도** 이 $v_\mathrm{F}$ 로 움직인다.

<!-- fig:solid-4-fermi-sphere -->

#### 예제 7 — 밀도에서 알루미늄의 페르미 구까지

알루미늄의 밀도는 $2.70\ \mathrm{g/cm^3}$, 몰질량은 $26.98\ \mathrm{g/mol}$, 원자가는 3 이다. $n$, $r_s/a_0$, $k_\mathrm{F}$, $\varepsilon_\mathrm{F}$, $v_\mathrm{F}$, $T_\mathrm{F}$, 원자 하나당 페르미 에너지에서의 상태 밀도(eV 당)를 구하시오.

**풀이**
원자 수 밀도 $n_a = (2.70\times10^3)(6.022\times10^{23})/(26.98\times10^{-3}) = 6.03\times10^{28}\ \mathrm{m^{-3}}$, $n = 3n_a = 1.81\times10^{29}\ \mathrm{m^{-3}}$.
$r_s = (3/4\pi n)^{1/3} = 1.10\ \text{Å} = 2.07a_0$.
$k_\mathrm{F} = (3\pi^2n)^{1/3} = 1.75\times10^{10}\ \mathrm{m^{-1}}$, $\varepsilon_\mathrm{F} = \hbar^2k_\mathrm{F}^2/2m_e = 1.87\times10^{-18}\ \mathrm{J} = 11.7\ \mathrm{eV}$.
$v_\mathrm{F} = \hbar k_\mathrm{F}/m_e = 2.03\times10^6\ \mathrm{m/s}$, $T_\mathrm{F} = 1.35\times10^5\ \mathrm{K}$.
원자 하나당 $g(\varepsilon_\mathrm{F})/N_\text{원자} = \tfrac32\cdot Z/\varepsilon_\mathrm{F} = 1.5\times3/11.7 = 0.39\ \mathrm{eV^{-1}}$.

**점검** $r_s$ 공식으로도 $\varepsilon_\mathrm{F} = 50.1/2.07^2 = 11.7\ \mathrm{eV}$ 이다. 페르미 파장 $2\pi/k_\mathrm{F} = 3.6\ \text{Å}$ 은 알루미늄의 원자 간격(2.86 Å)과 비슷하다.

#### ✔ 바로 확인

1. 전자 밀도가 8 배가 되면 $\varepsilon_\mathrm{F}$ 는 몇 배가 되는가?
2. (O/X) 절대 영도에서 금속의 전도 전자는 모두 정지해 있다.
3. $r_s/a_0 = 4$ 인 금속의 $\varepsilon_\mathrm{F}$ 는 약 몇 eV 인가?

<details>
<summary>정답</summary>

1. 4 배 — $\varepsilon_\mathrm{F} \propto n^{2/3}$.
2. X — 파울리 배타 원리 때문에 페르미 속력까지의 모든 속력을 가진다.
3. $50.1/16 = 3.1\ \mathrm{eV}$

</details>

### ⑦ 전자 열용량 — $\gamma$ 로 재는 열적 유효 질량

열·통계물리학 「양자 통계와 페르미 기체」 ⑦에서 조머펠트 전개로 얻은 결과는

$$
C_\text{전자} = \frac{\pi^2}{3}k_\mathrm{B}^2\,g(\varepsilon_\mathrm{F})\,T = \gamma T
$$

$$
\gamma_\text{자유} = \frac{\pi^2}{2}\frac{Zk_\mathrm{B}N_\mathrm{A}}{T_\mathrm{F}}\ \ (\text{몰당})
$$

이다. 그 단원은 나트륨의 $\gamma$ 를 계산하고 수 K 아래에서는 전자 몫이 격자 몫($\propto T^3$, 열·통계물리학 「보스 기체와 복사」의 디바이 모형)을 앞지른다고 보였고, Na·K·Cu·Al 의 열적 유효 질량 표도 실었다. 여기서는 Li·Ag·Au 를 더해 그 결과를 **실측과 비교하는 도구**로 쓴다. 저온 열용량을

$$
\frac{C}{T} = \gamma + \beta T^2
$$

로 쓰면 $C/T$ 를 $T^2$ 에 대해 그린 직선의 절편이 $\gamma$, 기울기가 격자 몫 $\beta = 12\pi^4R/5\Theta_\mathrm{D}^3$ 이다. $\gamma \propto g(\varepsilon_\mathrm{F})$ 이고, 자유 전자 기체에서 $g(\varepsilon_\mathrm{F}) \propto m_e k_\mathrm{F}$ 이므로 질량에 비례한다. 실측값과의 비를 **열적 유효 질량**이라 부른다.

$$
\frac{m^*_\text{열}}{m_e} = \frac{\gamma_\text{실측}}{\gamma_\text{자유}}
$$

| 금속 | $\gamma_\text{실측}$ (mJ/(mol·K²), 약) | $\gamma_\text{자유}$ (mJ/(mol·K²)) | $m^*_\text{열}/m_e$ |
|---|---|---|---|
| Li | 1.63 | 0.744 | 2.2 |
| Na | 1.38 | 1.09 | 1.3 |
| K | 2.08 | 1.67 | 1.25 |
| Cu | 0.695 | 0.502 | 1.4 |
| Ag | 0.646 | 0.642 | 1.0 |
| Au | 0.729 | 0.639 | 1.1 |
| Al | 1.35 | 0.908 | 1.5 |

단순 금속에서 비가 1~2 라는 것은 자유 전자 모형이 열용량의 **크기**를 제대로 잡았다는 뜻이다. 1 에서 벗어난 몫에는 세 가지가 섞여 있다. 주기 퍼텐셜이 바꾼 띠의 모양(「에너지띠」의 유효 질량), 전자가 이온을 끌고 다니며 무거워지는 전자–포논 결합, 그리고 전자끼리의 상호작용이다. 극단적인 예로 세륨·우라늄 화합물 가운데에는 $\gamma$ 가 보통 금속의 수백~천 배에 이르는 물질이 있는데, 전자가 매우 무거운 입자처럼 행동한다고 해서 **무거운 페르미온**(heavy fermion) 계라 한다.

파울리 상자성도 같은 $g(\varepsilon_\mathrm{F})$ 로 정해지므로(열·통계물리학 「양자 통계와 페르미 기체」 ⑧, 나트륨 예제 9) 두 측정을 짝지어 비교할 수 있다. 실측한 알칼리 금속의 스핀 감수율은 자유 전자값보다 수십 % 크다. 같은 스핀끼리 피하는 교환 상호작용이 스핀 정렬을 거들기 때문이며, 이 효과가 아주 크면 강자성이 된다(「자성」).

#### 예제 8 — 칼륨의 $\gamma$ 와 열용량의 역전 온도

칼륨($n = 1.40\times10^{28}\ \mathrm{m^{-3}}$, 원자가 1, $\Theta_\mathrm{D} \approx 91\ \mathrm{K}$)에 대해 (1) $\gamma_\text{자유}$ 를 구하고, 실측 $\gamma \approx 2.08\ \mathrm{mJ/(mol\cdot K^2)}$ 에서 $m^*_\text{열}/m_e$ 를 구하시오. (2) 전자 열용량과 격자 열용량이 같아지는 온도를 실측 $\gamma$ 로 구하시오.

**풀이**
(1) $T_\mathrm{F} = 2.46\times10^4\ \mathrm{K}$ (⑥의 표), $\gamma_\text{자유} = \pi^2R/2T_\mathrm{F} = (9.870)(8.314)/(2\times2.46\times10^4) = 1.67\ \mathrm{mJ/(mol\cdot K^2)}$, $m^*_\text{열}/m_e = 2.08/1.67 = 1.25$.
(2) $\beta = 12\pi^4R/5\Theta_\mathrm{D}^3 = 12(97.41)(8.314)/[5(91)^3] = 2.58\ \mathrm{mJ/(mol\cdot K^4)}$. $\gamma T = \beta T^3$ 에서 $T^* = \sqrt{\gamma/\beta} = \sqrt{2.08/2.58} = 0.90\ \mathrm{K}$.

**점검** 칼륨은 디바이 온도가 낮아 격자 몫이 커서 1 K 아래로 내려가야 전자가 이긴다. 디바이 온도가 높은 알루미늄($\Theta_\mathrm{D} \approx 428\ \mathrm{K}$)은 역전 온도가 훨씬 높다(문제 9).

<!-- fig:solid-4-potassium-crossover -->

#### ✔ 바로 확인

1. (O/X) $C/T$ 를 $T^2$ 에 대해 그린 직선의 절편은 전자 열용량 계수 $\gamma$ 이다.
2. 자유 전자 기체에서 전자 밀도를 고정하고 질량만 두 배로 하면 $\gamma$ 는 몇 배가 되는가?
3. 빈칸: $\gamma$ 가 보통 금속의 수백 배 이상인 물질을 (    ) 계라 한다.

<details>
<summary>정답</summary>

1. O — 기울기는 격자 몫 $\beta$.
2. 2 배 — $g(\varepsilon_\mathrm{F}) = 3N/2\varepsilon_\mathrm{F}$ 이고 $\varepsilon_\mathrm{F} \propto 1/m$.
3. 무거운 페르미온

</details>

### ⑧ 페르미 면 근처의 전자만 나르는 전류

#### 페르미 구의 밀림

조머펠트 모형에서 드루데 방정식은 각 전자의 파수 벡터에 대한 식으로 읽힌다. 충돌 사이에 $\hbar\,d\mathbf{k}/dt = -e\mathbf{E}$ 이므로 시간 $t$ 동안 모든 전자의 $\mathbf{k}$ 가 똑같이 $-e\mathbf{E}t/\hbar$ 만큼 옮겨 간다. 페르미 구 전체가 통째로 미끄러지는 것이다. 충돌은 앞쪽(밀린 쪽)으로 튀어나온 전자를 뒤쪽 빈자리로 되돌려 보내며, 정상 상태에서 구는

$$
\delta\mathbf{k} = -\frac{e\mathbf{E}\tau}{\hbar}
$$

만큼 밀린 채 멈춘다. 구 안쪽 깊은 곳의 전자는 밀려도 자리만 바뀌고 이웃이 그 자리를 다시 채우므로 아무것도 달라지지 않는다. 짝을 잃은 전자는 앞쪽 표면에 생긴 초승달 모양의 얇은 껍질(두께 $\lvert\delta k\rvert$)과 뒤쪽의 빈 껍질뿐이다. 전류는 **페르미 면 근처의 전자가 $v_\mathrm{F}$ 로** 나르는 것이다.

이 그림으로 전도도를 다시 세면 같은 결과가 나온다. 페르미 면 근처에서 에너지 폭 $\hbar v_\mathrm{F}\lvert\delta k\rvert$ 안의 전자가 평균 속도 $v_\mathrm{F}\cos\theta$ 로 움직이며, 각도 평균 $\langle\cos^2\theta\rangle = 1/3$ 을 넣으면

$$
\begin{aligned}
\sigma &= \frac{e^2\tau}{3}\,v_\mathrm{F}^2\,\frac{g(\varepsilon_\mathrm{F})}{V}\\
&= \frac{e^2\tau}{3}\cdot\frac{2\varepsilon_\mathrm{F}}{m_e}\cdot\frac{3n}{2\varepsilon_\mathrm{F}} = \frac{ne^2\tau}{m_e}
\end{aligned}
$$

이다. 드루데 식과 정확히 같지만 뜻이 다르다.

| 읽는 법 | 식 | 움직이는 전자 | 전자의 속도 |
|---|---|---|---|
| 페르미 면으로 읽기(윗줄) | $\sigma = e^2D\,g(\varepsilon_\mathrm{F})/V$ (아인슈타인 관계) | 페르미 면의 상태 밀도 $g(\varepsilon_\mathrm{F})/V$ 로 센다 | $v_\mathrm{F}$, 확산 계수 $D = v_\mathrm{F}^2\tau/3$ |
| 드루데로 읽기(아랫줄 끝) | $\sigma = ne^2\tau/m_e$ | 모든 전자, 밀도 $n$ | 떠밀림 속도 $v_d$ |

자유 전자에서는 두 말이 같은 값을 주지만, 페르미 면이 구가 아닌 실제 금속에서는 페르미 면으로 읽는 쪽이 맞는 일반화이다(STEP 5).

<!-- fig:solid-4-fermi-shift -->

#### 평균 자유 거리 — 원자 수십~수만 개를 지나간다

충돌 사이에 전자가 나는 거리는 $\ell = v_\mathrm{F}\tau$ 이다. 드루데의 열속력 대신 페르미 속력을 쓰면 자유 거리가 10 배 남짓 길어진다.

#### 예제 9 — 칼륨 도선 속의 페르미 구

0 ℃의 칼륨 도선($\tau = 4.2\times10^{-14}\ \mathrm{s}$, $\rho_0 = 6.1\times10^{-8}\ \Omega\cdot\mathrm{m}$)에 전류 밀도 $J = 1.0\times10^7\ \mathrm{A/m^2}$ (단면적 $1\ \mathrm{mm^2}$ 에 10 A)가 흐른다. (1) 떠밀림 속도와 필요한 전기장을 구하시오. (2) $\lvert\delta k\rvert/k_\mathrm{F}$ 를 구하시오. (3) $\ell$ 을 구하고 격자 상수(체심 입방, 5.23 Å)와 비교하시오.

**풀이**
(1) $v_d = J/ne = 10^7/[(1.40\times10^{28})(1.602\times10^{-19})] = 4.5\times10^{-3}\ \mathrm{m/s}$, $E = \rho_0J = 0.61\ \mathrm{V/m}$.
(2) $\lvert\delta k\rvert/k_\mathrm{F} = m_ev_d/\hbar k_\mathrm{F} = v_d/v_\mathrm{F} = 4.5\times10^{-3}/8.64\times10^5 = 5.2\times10^{-9}$.
(3) $\ell = v_\mathrm{F}\tau = (8.64\times10^5)(4.16\times10^{-14}) = 36\ \mathrm{nm}$, 격자 상수의 약 70 배.

**점검** 페르미 구는 반지름의 10 억분의 5 만큼만 밀린다. 그래서 옴 법칙(선형 응답)이 아주 센 전류에서도 잘 맞는다. 전자는 초속 수 mm 로 떠밀리지만 개개의 전자는 초속 860 km 로 날고 있으며, 그런데도 상온에서 원자 70 개쯤을 지나도록 부딪히지 않는다. 순수한 금속을 액체 헬륨 온도로 식히면 $\ell$ 은 수~수십 μm, 원자 간격의 수만 배가 된다(예제 10). 전자가 원자핵 둘레 이온 심에 '부딪힌다'면 이런 일은 불가능하다. 「에너지띠」의 블로흐 정리가 답을 준다. **완전히 주기적인 격자 속의 전자 상태는 흩어지지 않는 정상파·진행파(블로흐 상태)이며, 저항은 주기성을 깨는 것(포논, 불순물, 결함)에서만 생긴다.**

#### ✔ 바로 확인

1. (O/X) 전기장 속에서 페르미 구 안쪽 깊은 곳의 전자는 에너지를 얻지 못하므로 전류에 기여하지 않는다.
2. 칼륨에서 $\ell = v_\mathrm{F}\tau$ 는 드루데식 어림 $\ell = v_\text{열}\tau$ ($v_\text{열} \approx 1\times10^5\ \mathrm{m/s}$)의 약 몇 배인가?
3. 빈칸: 정상 상태에서 페르미 구가 밀린 양은 $\lvert\delta k\rvert = (\quad)/\hbar$ 이다.

<details>
<summary>정답</summary>

1. O — 밀려도 이웃 전자가 같은 자리를 채워 변화가 없다. 전류는 페르미 면의 짝 잃은 전자가 나른다.
2. 약 9 배 — $8.64\times10^5/1\times10^5$.
3. $eE\tau$

</details>

### ⑨ 저항의 온도 의존과 매티슨 규칙

#### 매티슨 규칙

⑧의 결론대로라면 전자를 흩뜨리는 것은 격자의 주기성을 깨는 것들이다. 크게 두 가지이다. 불순물·빈자리·전위 같은 **정적 결함**은 온도와 무관한 충돌 빈도 $1/\tau_\text{결함}$ 을 주고, 열적으로 들뜬 **포논**은 온도에 따라 늘어나는 $1/\tau_\text{포논}(T)$ 를 준다. 두 충돌이 서로 독립이면 단위 시간당 충돌 확률이 더해지므로

$$
\frac{1}{\tau} = \frac{1}{\tau_\text{결함}} + \frac{1}{\tau_\text{포논}(T)}
\;\Longrightarrow\;
\rho(T) = \rho_0 + \rho_\text{포논}(T)
$$

이다. 이것이 **매티슨 규칙**(Matthiessen's rule)이다. $\rho_0$ 는 절대 영도로 외삽한 **잔류 비저항**이다. 같은 금속에 불순물을 조금 넣으면 $\rho(T)$ 곡선이 모양은 그대로 둔 채 위로 평행 이동한다. 시료의 순도는 **잔류 저항비**(residual resistance ratio, RRR) $\rho(300\ \mathrm{K})/\rho(4.2\ \mathrm{K})$ 로 나타낸다. 보통 상용 구리선은 수십~수백, 특별히 정제한 금속은 수만에 이른다. 매티슨 규칙은 근사이다. 두 산란이 페르미 면의 서로 다른 곳을 다르게 흩뜨리면 어긋남이 생긴다.

#### 포논 몫의 온도 의존

포논에 의한 산란의 세부(정상·움클라프 과정, 포논의 분산)는 고체물리학 「격자 진동과 포논」을 가리키고, 여기서는 결과만 쓴다.

- **높은 온도**($T \gtrsim \Theta_\mathrm{D}$): 각 포논 방식의 평균 포논 수가 $k_\mathrm{B}T/\hbar\omega \propto T$ 이므로 충돌 빈도와 비저항이 $T$ 에 비례한다. 상온 금속의 저항 온도 계수가 거의 일정한 까닭이다.
- **낮은 온도**($T \ll \Theta_\mathrm{D}$): 들뜬 포논의 수가 $T^3$ 으로 줄고, 그 포논의 파수가 작아 한 번에 전자 방향을 조금만 돌리므로 효율이 $T^2$ 로 더 줄어든다. 결과는 $\rho_\text{포논} \propto T^5$ 이다.

두 극한을 잇는 **블로흐–그뤼나이젠 식**(결과만)은

$$
\rho_\text{포논}(T) = C\Big(\frac{T}{\Theta_R}\Big)^5\int_0^{\Theta_R/T}\frac{x^5\,dx}{(e^x - 1)(1 - e^{-x})}
$$

이다. $\Theta_R$ 은 디바이 온도와 비슷한 온도이고 $C$ 는 금속마다의 상수이다. $T \gg \Theta_R$ 이면 피적분 함수가 $x^3$ 이 되어 $\rho \to (C/4)(T/\Theta_R)$, $T \ll \Theta_R$ 이면 적분 상한이 무한대가 되어 $\rho \to 124.4\,C(T/\Theta_R)^5$ ($124.4 = 5!\,\zeta(5)$)이다.

<!-- fig:solid-4-resistivity-T -->

#### 예제 10 — 잔류 저항비 1000 인 알루미늄

300 K 비저항 $2.73\times10^{-8}\ \Omega\cdot\mathrm{m}$ 인 알루미늄의 RRR 이 1000 이다. (1) 잔류 비저항과 4.2 K 에서의 $\tau$, $\ell$ 을 구하시오($n = 18.1\times10^{28}\ \mathrm{m^{-3}}$, $v_\mathrm{F} = 2.03\times10^6\ \mathrm{m/s}$). (2) 300 K 의 $\ell$ 과 비교하시오. (3) $\Theta_R \approx 400\ \mathrm{K}$ 로 두고 블로흐–그뤼나이젠 식으로 포논 몫의 비 $\rho_\text{포논}(20\ \mathrm{K})/\rho_\text{포논}(300\ \mathrm{K})$ 를 구하시오.

**풀이**
(1) $\rho_0 = 2.73\times10^{-11}\ \Omega\cdot\mathrm{m}$, $\tau_0 = m_e/n\rho_0e^2 = 7.2\times10^{-12}\ \mathrm{s}$, $\ell_0 = v_\mathrm{F}\tau_0 = 15\ \mu\mathrm{m}$.
(2) $\ell$ 은 $\rho$ 에 반비례하므로 300 K 에서 1000 분의 1, $15\ \mathrm{nm}$ 이다.
(3) 수치 적분으로 비는 $2.3\times10^{-4}$ 이다. 20 K 에서 포논 몫은 $\rho(300\ \mathrm{K})$ 의 $2.3\times10^{-4}$ 배, 곧 잔류 비저항($10^{-3}$ 배)의 4 분의 1 정도로 이미 잔류 몫이 주인이다.

**점검** 4.2 K 의 자유 거리는 원자 간격(2.86 Å)의 약 5 만 배이다. 이런 시료에서는 시료의 두께나 표피 깊이가 자유 거리보다 짧아져 크기 효과와 이상 표피 효과(④)가 나타난다. 극저온 기기에 RRR 이 큰 알루미늄·구리를 쓰는 까닭은 열전도가 그만큼 좋기 때문이다(비데만–프란츠 법칙).

#### ✔ 바로 확인

1. (O/X) 매티슨 규칙에 따르면 불순물을 더 넣어도 $d\rho/dT$ 는 거의 변하지 않는다.
2. 상온 근처 금속의 비저항은 온도의 몇 제곱에 비례하는가? 저온에서는?
3. RRR 이 200 인 시료의 4.2 K 이완 시간은 300 K 의 몇 배인가?

<details>
<summary>정답</summary>

1. O — 곡선이 평행 이동할 뿐이다.
2. 1 제곱(선형), 저온의 포논 몫은 5 제곱(블로흐–그뤼나이젠)이고 가장 낮은 온도에서는 잔류 비저항으로 일정해진다.
3. 200 배 — $\tau \propto 1/\rho$.

</details>

### ⑩ 일함수, 열전자 방출, 접촉 전위차, 광전 효과

#### 일함수

금속 속 전자는 퍼텐셜 우물 속에 있다. 우물의 바닥에서 페르미 에너지까지 전자가 채워져 있고, 우물 밖 진공의 정지한 전자 에너지(**진공 준위**)는 페르미 에너지보다 $W$ 만큼 높다. 페르미 준위의 전자 하나를 진공으로 꺼내는 최소 에너지 $W$ 가 **일함수**(work function)이다(일반물리학 「현대 물리」는 $\phi$ 로 썼다. 이 단원은 양자역학 「변분 원리와 WKB 근사」처럼 $W$ 로 쓴다). 우물의 깊이는 $\varepsilon_\mathrm{F} + W$ 이다. 일함수는 표면의 전기 이중층에 민감해서 결정면에 따라 수십분의 일 eV 씩 다르고, 표면에 알칼리 원자를 얇게 입히면 크게 낮아진다.

| 금속 | Cs | K | Na | Al | Ag | Cu | W | Au | Pt |
|---|---|---|---|---|---|---|---|---|---|
| $W$ (eV, 약) | 2.1 | 2.3 | 2.4~2.7 | 4.1~4.3 | 4.3~4.7 | 4.5~5.1 | 4.5 | 5.1~5.5 | 5.6~5.9 |

알칼리 금속처럼 전자가 묽은($r_s$ 가 큰) 금속은 일함수가 작고, 귀금속·백금은 크다.

<!-- fig:solid-4-work-function -->

#### 열전자 방출 — 리처드슨–더시먼 식

금속을 뜨겁게 하면 페르미–디랙 분포의 꼬리에서 진공 준위를 넘는 전자가 생겨 표면($z$ 방향 바깥)으로 빠져나온다. 금속 안 전자의 운동 에너지를 우물 바닥에서 재면, 빠져나오려면 $p_z^2/2m_e > \varepsilon_\mathrm{F} + W$ 이어야 한다. 단위 시간·단위 넓이당 표면에 닿는 전자 수는 (상태 밀도) × (점유 확률) × $v_z$ 를 그 조건 위에서 적분한 것이다. 운동량 공간의 상태 밀도는 스핀 포함 $2/h^3$ 이므로

$$
J = \frac{2e}{h^3}\int_{p_z > p_0}\!d^3p\;\frac{p_z}{m_e}\,\bar n_\mathrm{FD}(\varepsilon)
$$

$$
\frac{p_0^2}{2m_e} = \varepsilon_\mathrm{F} + W
$$

이다(화학 퍼텐셜은 $\varepsilon_\mathrm{F}$ 로 둔다). 여기서 $\varepsilon - \varepsilon_\mathrm{F} \ge W \gg k_\mathrm{B}T$ (몇 eV 대 0.2 eV)이므로 페르미–디랙 분포를 볼츠만 꼬리 $e^{-(\varepsilon - \varepsilon_\mathrm{F})/k_\mathrm{B}T}$ 로 바꿀 수 있다. 그러면 적분이 세 방향으로 갈라진다.

$$
\begin{aligned}
\int e^{-(p_x^2 + p_y^2)/2m_ek_\mathrm{B}T}dp_x\,dp_y &= 2\pi m_ek_\mathrm{B}T\\
\int_{p_0}^\infty\frac{p_z}{m_e}e^{-(p_z^2/2m_e - \varepsilon_\mathrm{F})/k_\mathrm{B}T}dp_z &= k_\mathrm{B}T\,e^{-W/k_\mathrm{B}T}
\end{aligned}
$$

둘째 적분은 $d(p_z^2/2m_e) = (p_z/m_e)\,dp_z$ 로 바꾸면 바로 된다. 곱하면

$$
\boxed{\;J = A_0T^2e^{-W/k_\mathrm{B}T}\;}
$$

$$
A_0 = \frac{4\pi m_eek_\mathrm{B}^2}{h^3} = 1.20\times10^6\ \mathrm{A/(m^2\cdot K^2)}
$$

이다. 이것이 **리처드슨–더시먼 식**이다. 우물 깊이 $\varepsilon_\mathrm{F} + W$ 중 $\varepsilon_\mathrm{F}$ 는 지워지고 일함수만 남았다. 고전 기체로 셈하면 앞의 인수가 $T^{1/2}$ 이 되는데(리처드슨의 처음 식), 양자 통계가 $T^2$ 을 준다. 실측한 앞 인수는 표면에서의 반사와 일함수의 온도 의존 때문에 대개 $A_0$ 의 절반 안팎이다. 실험에서는 $\ln(J/T^2)$ 를 $1/T$ 에 대해 그려 기울기 $-W/k_\mathrm{B}$ 로 일함수를 잰다(문제 18).

앞의 긴 유도를 네 단계로 간추리면 이렇다.

| 단계 | 하는 일 | 쓰는 것 | 얻는 것 |
|---|---|---|---|
| 1. 나갈 조건 | $z$ 방향 운동 에너지를 우물 깊이와 견준다 | $p_0^2/2m_e = \varepsilon_\mathrm{F} + W$ | 적분의 아래 끝 $p_0$ |
| 2. 전자 세기 | 상태 밀도 × 점유 확률 × $v_z$ 를 적분한다 | $2/h^3$, $\bar n_\mathrm{FD}(\varepsilon)$ | $J$ 의 적분식 |
| 3. 꼬리 근사 | 페르미–디랙 분포를 볼츠만 꼬리로 바꾼다 | $W \gg k_\mathrm{B}T$ | 세 방향으로 갈라진 적분 |
| 4. 적분 | $p_x$·$p_y$ 와 $p_z$ 를 따로 적분해 곱한다 | $d(p_z^2/2m_e) = (p_z/m_e)\,dp_z$ | 두 적분에서 $k_\mathrm{B}T$ 가 하나씩 나와 $T^2$, 여기에 지수 인자 |

#### 예제 11 — 텅스텐 필라멘트

일함수 4.5 eV 인 텅스텐 필라멘트에 대해 (1) 2500 K 의 열전자 전류 밀도를 $A_0$ 로 구하시오. (2) 온도를 100 K 올리면 전류는 몇 배가 되는가?

**풀이**
(1) $k_\mathrm{B}T = 0.2155\ \mathrm{eV}$, $W/k_\mathrm{B}T = 20.88$. $J = (1.20\times10^6)(2500)^2e^{-20.88} = 6.4\times10^3\ \mathrm{A/m^2} = 0.64\ \mathrm{A/cm^2}$.
(2) $J(2600)/J(2500) = (2600/2500)^2\exp\!\big[\tfrac{W}{k_\mathrm{B}}\big(\tfrac{1}{2500} - \tfrac{1}{2600}\big)\big] = 2.4$.

**점검** 4 % 의 온도 변화로 전류가 두 배 넘게 변한다. 지수 인자 $W/k_\mathrm{B}T \approx 21$ 이 온도 변화를 21 배로 키우기 때문이다. 그래서 전자총의 음극 온도는 정밀하게 제어한다. 일함수가 낮은 육붕화 란타넘($W \approx 2.7\ \mathrm{eV}$)은 1800 K 에서도 $A_0$ 로 어림해 10 A/cm² 남짓을 내므로 전자 현미경 음극으로 쓴다.

#### 접촉 전위차

일함수가 다른 두 금속 1, 2 ($W_1 < W_2$)를 도선으로 잇는다. 처음에는 금속 1 의 페르미 준위가 더 높으므로 전자가 1 에서 2 로 흘러가, 1 은 양으로 2 는 음으로 대전된다. 전자가 흐름을 멈추는 평형 조건은 **두 금속의 페르미 준위(전기화학 퍼텐셜)가 같아지는 것**이다. 이때 두 금속 표면 바로 바깥의 진공 준위는 $W_2 - W_1$ 만큼 어긋나 있고, 두 표면 사이에는

$$
V_\text{접촉} = \frac{W_2 - W_1}{e}
$$

의 **접촉 전위차**가 선다. 금속 1 의 표면이 높은 전위이다. 이 전위차는 도선에 꽂은 전압계로는 잴 수 없다(전압계는 페르미 준위의 차를 잰다). 대신 두 표면을 축전기처럼 마주 놓고 간격을 진동시켜 흐르는 전류가 0 이 되도록 바깥 전압을 거는 켈빈 탐침법으로 잰다.

한편 진공 장벽이 얇으면(1 nm 안팎) 전자가 진공 준위를 넘지 않고 장벽을 뚫고 지나간다. 센 전기장을 표면에 걸어 장벽을 얇게 만들 때의 **전계 방출**(장 방출)과 주사 터널링 현미경은 양자역학 「변분 원리와 WKB 근사」 ⑫에서 다루었다.

#### 광전 효과 다시 보기

일반물리학 「현대 물리」의 광전 효과 식 $K_\text{최대} = h\nu - W$ 는 페르미 준위의 전자가 광자 하나를 흡수해 진공으로 나오는 경우이다. 그보다 깊은 준위의 전자는 운동 에너지가 더 작으므로 방출 전자의 에너지 분포는 $0 \sim h\nu - W$ 에 걸치고, 그 모양은 채워진 상태의 분포를 비춘다. 이것이 광전자 분광의 원리이다(「에너지띠」). 실제 측정에서는 정지 전압에 접촉 전위차가 끼어든다.

이 소절에 나온, 전자가 금속을 떠나는 세 길을 견주면 이렇다.

| 방출 | 무엇이 내보내나 | 진공 장벽을 | 식 |
|---|---|---|---|
| 열전자 방출 | 뜨거운 금속의 페르미–디랙 분포 꼬리 | 넘는다 | $J = A_0T^2e^{-W/k_\mathrm{B}T}$ |
| 광전 효과 | 전자가 흡수한 광자 하나 | 넘는다 | $K_\text{최대} = h\nu - W$ |
| 전계 방출 | 장벽을 얇게 만드는 센 전기장 | 뚫고 지나간다 | 양자역학 「변분 원리와 WKB 근사」 ⑫ |

#### 예제 12 — 칼륨 광음극과 금 수집판

진공관 안에 칼륨 광음극($W_\mathrm{K} \approx 2.3\ \mathrm{eV}$)과 금 수집판($W_\mathrm{Au} \approx 5.1\ \mathrm{eV}$)이 있다. (1) 칼륨의 문턱 파장을 구하시오. (2) 파장 200 nm 의 자외선을 비출 때 방출 전자의 최대 운동 에너지는? (3) 바깥 전원으로 수집판을 음극보다 $V_r$ 만큼 낮은 전위에 둘 때(전압계로 잰 값), 전류가 끊기는 $V_r$ 을 구하시오.

**풀이**
(1) $\lambda_\text{문턱} = hc/W = 1240\ \mathrm{eV\cdot nm}/2.3\ \mathrm{eV} = 540\ \mathrm{nm}$ (초록빛).
(2) $h\nu = 1240/200 = 6.20\ \mathrm{eV}$, $K_\text{최대} = 6.20 - 2.3 = 3.9\ \mathrm{eV}$.
(3) 전압계는 두 페르미 준위의 차를 잰다. 수집판의 페르미 준위가 $eV_r$ 만큼 높고, 수집판 앞 진공 준위는 그보다 $W_\mathrm{Au}$ 위에 있다. 음극을 떠난 전자(에너지 $\varepsilon_\mathrm{F,K} + h\nu$ 까지)가 수집판 앞 진공 준위 $\varepsilon_\mathrm{F,K} + eV_r + W_\mathrm{Au}$ 를 넘어야 하므로 $h\nu = eV_r + W_\mathrm{Au}$ 에서 끊긴다. $V_r = 6.20 - 5.1 = 1.1\ \mathrm{V}$.

<!-- fig:solid-4-photocell-levels -->

**점검** 순진하게 $K_\text{최대}/e = 3.9\ \mathrm{V}$ 를 기대하면 틀린다. 차이 2.8 V 가 접촉 전위차 $(W_\mathrm{Au} - W_\mathrm{K})/e$ 이다. 정지 전압은 **수집판**의 일함수로 정해지고($eV_s = h\nu - W_\text{수집판}$) 음극의 일함수에는 무관하다. 일반물리학의 $eV_s = h\nu - W_\text{음극}$ 는 두 전극 사이의 진공 준위 차(틈 속의 전위차)를 정지 전압으로 본 식이고, 전압계가 읽는 값은 거기에서 접촉 전위차를 뺀 것이다(3.9 V − 2.8 V = 1.1 V). 그래서 정지 전압을 진동수에 대해 그린 직선의 기울기 $h/e$ 는 정확하지만 절편으로 음극의 일함수를 읽으려면 수집판 쪽 보정이 필요하다.

#### ✔ 바로 확인

1. (O/X) 리처드슨–더시먼 식의 지수에는 우물의 전체 깊이 $\varepsilon_\mathrm{F} + W$ 가 들어간다.
2. 두 금속을 이으면 같아지는 것은 진공 준위인가, 페르미 준위인가?
3. 일함수 2.1 eV 인 세슘의 문턱 파장은 약 몇 nm 인가?

<details>
<summary>정답</summary>

1. X — 적분에서 $\varepsilon_\mathrm{F}$ 가 지워지고 $W$ 만 남는다.
2. 페르미 준위 — 진공 준위는 접촉 전위차만큼 어긋난다.
3. $1240/2.1 \approx 590\ \mathrm{nm}$

</details>

### ⑪ 자유 전자 모형의 성공과 한계

지금까지의 결과를 실측과 나란히 놓는다.

| 성질 | 자유 전자 모형 | 실측 | 판정 |
|---|---|---|---|
| 직류 전도도 | $ne^2\tau/m_e$ ($\tau$ 는 맞춤 매개변수) | 순수 금속에서 $\tau \sim 10^{-14}\ \mathrm{s}$ | 설명은 되나 예측은 못 함 |
| 플라스마 반사 끝 | $\lambda_p \propto n^{-1/2}$ | 알칼리 금속 10 % 안팎 일치 | 성공 |
| 비데만–프란츠 | $L = 2.44\times10^{-8}$ | 상온에서 10 % 안팎 일치 | 성공(조머펠트) |
| 전자 열용량 | $\gamma \propto g(\varepsilon_\mathrm{F})$ | 단순 금속 1~2 배 | 크기는 성공 |
| 홀 계수 | $-1/ne$, $B$·$T$ 에 무관 | 알칼리는 맞음. Be, Zn, Cd 는 양수, Al 은 센 자기장에서 양수 | 실패 |
| 자기 저항 | 0 | 대부분의 금속에서 0 이 아니며, 구리 등은 센 자기장에서 방향에 따라 끝없이 커짐 | 실패 |
| 열전기 능률 | 음수, 수 μV/K | 구리·금은 양수 | 부호 실패 |
| 전도 전자의 수 | 원자가 전자가 모두 전도 전자 | 붕소·탄소(다이아몬드)·규소는 원자가 전자가 있는데도 절연체·반도체 | 실패 |

실패한 항목들에는 공통점이 있다. 자유 전자 모형은 이온을 '지웠다'. 주기 퍼텐셜을 되살리면 세 가지가 달라진다. ① 에너지가 $\hbar^2k^2/2m_e$ 가 아니라 띠 $\varepsilon_n(\mathbf{k})$ 가 되고, 띠 사이에 띠틈이 열려 띠가 꽉 찬 결정은 절연체가 된다. ② 페르미 면이 구가 아니게 된다. 구리의 페르미 면은 브릴루앙 영역 경계에서 '목'을 내밀어 이웃 영역과 이어지는데, 이 목을 따라 열린 궤도가 끝없는 자기 저항을 만든다. ③ 띠의 윗부분이 거의 찬 곳에서 전자들은 **양전하를 가진 운반자(양공)** 처럼 움직여 홀 계수의 부호를 뒤집는다.

알루미늄이 좋은 예이다. 센 자기장($\omega_c\tau \gg 1$)에서 두 종류의 운반자가 있는 금속의 홀 계수는 $R_\mathrm{H} \to 1/[(n_h - n_e)e]$ 가 된다(문제 16). 실측값이 $R_\mathrm{H} \approx +1/(n_ae)$ ($n_a$ 는 원자 수 밀도)에 가깝다는 것은, 원자당 3 개의 원자가 전자가 '양공 1 개'처럼 행동한다는 뜻이다. 자유 전자 모형의 $-1/(3n_ae)$ 와는 부호도 크기도 다르다. 이 모든 것을 설명하는 이론이 다음 단원 「에너지띠」의 블로흐 정리와 띠 이론이다.

<!-- fig:solid-4-hall-sign -->

#### ✔ 바로 확인

1. (O/X) 자유 전자 모형으로는 원자가 전자를 가진 원소가 절연체가 되는 까닭을 설명할 수 없다.
2. 센 자기장에서 알루미늄의 $-1/(R_\mathrm{H}ne)$ 가 약 $-1/3$ 이라면($n$ 은 원자당 3 개로 센 전자 밀도), 운반자는 원자당 몇 개의 양공처럼 행동하는가?
3. 빈칸: 자유 전자 모형의 한계를 고치려면 지웠던 (    ) 퍼텐셜을 되살려야 한다.

<details>
<summary>정답</summary>

1. O — 띠틈이 있어야 설명된다.
2. 1 개 — $R_\mathrm{H} = +3/(ne) = +1/(n_ae)$.
3. 주기(격자)

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 올바른 개념 | 왜 그럴까? |
|---|---|---|
| 전류가 흐르면 전자들이 페르미 속력으로 떠밀려 간다 | 떠밀림 속도는 mm/s 정도이고, $v_\mathrm{F}$ (약 $10^6\ \mathrm{m/s}$)는 전류가 없어도 있는 무작위 운동의 속력이다 | 페르미 구는 반지름의 $10^{-9}$ 배만 밀린다(예제 9) |
| 모든 전도 전자가 똑같이 전류와 열을 나른다 | 짝 잃은 전자는 페르미 면 근처의 얇은 껍질에만 있다. 드루데 식이 맞는 것은 '모두가 $v_d$ 로'와 '면의 전자가 $v_\mathrm{F}$ 로'가 같은 값을 주기 때문이다 | $\sigma = e^2\tau v_\mathrm{F}^2g(\varepsilon_\mathrm{F})/3V = ne^2\tau/m_e$ |
| 전자는 이온에 부딪혀 저항이 생긴다 | 완전한 주기 격자는 전자를 흩뜨리지 않는다. 저항은 포논·불순물·결함 때문이다 | 저온 순수 금속의 자유 거리는 원자 간격의 수만 배이다(예제 10) |
| 드루데 모형이 비데만–프란츠 법칙을 맞혔으니 고전 전자 기체 그림이 옳다 | 열용량은 수십~100 배 크게, 속력의 제곱은 그만큼 작게 잡은 두 오차가 상쇄되었을 뿐이다 | 상쇄가 없는 열전기 능률은 수십 배 틀린다 |
| 홀 계수의 부호는 언제나 운반자 전하의 부호를 알려 준다 | 한 종류의 운반자만 있을 때만 그렇다. 금속의 양의 홀 계수는 띠 구조가 만든 양공 때문이다 | 알루미늄은 약한 장과 센 장에서 홀 계수가 다르다 |
| 금속에서 $\rho_{xx} = 1/\sigma_{xx}$ 이다 | 자기장 속에서는 텐서의 역행렬을 구해야 한다. 드루데 모형에서 $\rho_{xx}$ 는 $B$ 와 무관하지만 $\sigma_{xx}$ 는 $B$ 와 함께 줄어든다 | 디딤돌 2 의 2×2 역행렬 |
| 금속은 모든 진동수의 빛을 반사한다 | 플라스마 진동수 위에서는 투명해진다. 알칼리 금속은 근자외선부터 투명하다 | $\omega > \omega_p$ 에서 $\varepsilon_\mathrm{r} > 0$ |
| 접촉한 두 금속의 진공 준위가 같아진다 | 페르미 준위가 같아지고 진공 준위는 접촉 전위차만큼 어긋난다 | 전자는 전기화학 퍼텐셜이 같아질 때 흐름을 멈춘다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 자유 전자 모형이 어떤 방향으로 일반화되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 이 단원의 내용 | 대학원 과목·연구 분야 | 확장되는 내용 |
|---|---|---|
| 드루데 방정식, 이완 시간 | 고급 고체물리학, 수송 이론 | 볼츠만 수송 방정식과 페르미 면 적분, 쿠보 공식 |
| 열적 유효 질량, 파울리 감수율 | 다체 이론 | 란다우 페르미 액체, 준입자, 전자–포논 결합 상수 $\lambda$ |
| 플라스마 진동수, 플라스몬 | 나노 광학, 플라스모닉스 | 표면 플라스몬 폴라리톤, 무작위 위상 근사(RPA) |
| 홀 효과, 자기 저항 | 응집 물질 실험 | 양자 진동, 양자 홀 효과, 이상 홀 효과 |
| 저항의 온도 의존 | 강상관계 물리학 | 이상한 금속의 $T$ 에 비례하는 저항, 플랑크 한계 |

### 맛보기 ① 볼츠만 수송 방정식과 페르미 면 적분

열·통계물리학 「운동론과 비평형 현상」 ⑧의 볼츠만 방정식을 띠 구조를 가진 전자에 쓰면, 이완 시간 근사에서 전도도는

$$
\sigma_{ij} = \frac{e^2}{4\pi^3}\int\tau\,v_iv_j\Big(-\frac{\partial\bar n}{\partial\varepsilon}\Big)d^3k
\approx \frac{e^2}{4\pi^3\hbar}\oint_\text{페르미 면}\tau\,\frac{v_iv_j}{\lvert\mathbf{v}\rvert}\,dS
$$

가 된다. ⑧의 '페르미 면 근처만 참여한다'가 정확한 식으로 바뀐 것이다. 페르미 면의 모양과 그 위의 속도 $\mathbf{v} = \nabla_\mathbf{k}\varepsilon/\hbar$ 가 수송 계수를 정하고, 구 모양 페르미 면에서 이 식은 $ne^2\tau/m_e$ 로 돌아간다.

### 맛보기 ② 이상한 금속과 플랑크 한계

구리 산화물 고온 초전도체의 정상 상태처럼 어떤 금속은 저온까지 $\rho \propto T$ 를 유지한다. 그 기울기에서 읽은 이완 시간이 $\tau \approx \hbar/k_\mathrm{B}T$ 에 가깝다는 관찰이 여러 물질에서 보고되었다. 불확정성 원리가 허락하는 가장 빠른 흩어짐이라는 뜻에서 **플랑크 흩어짐**이라 부르며, 준입자 그림이 성립하지 않는 금속을 이해하는 실마리로 연구되고 있다.

### 학부 vs 대학원·연구

| 학부(이 단원) | 대학원·연구 |
|---|---|
| 구 모양 페르미 면, 하나의 $\tau$ | 실제 페르미 면, $\mathbf{k}$ 에 따라 다른 $\tau(\mathbf{k})$ |
| 상호작용 없는 전자 + 유효 질량 | 페르미 액체의 준입자, 비페르미 액체 |
| 드루데 유전 함수 | 띠 사이 전이, RPA, 국소장 효과 |
| 고전 홀 효과 | 양자 홀 효과, 베리 위상과 이상 홀 효과 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 알루미늄 송전선 — 전도도를 질량으로 나누면

알루미늄의 비저항은 구리의 약 1.6 배이지만 밀도는 약 3 분의 1 이다. 같은 저항을 내는 도선의 질량은 알루미늄이 구리의 절반쯤이다. 그래서 고압 송전선은 강철 심을 넣은 알루미늄 연선으로 만든다. 전도도 $ne^2\tau/m_e$ 에서 원자가 3 인 알루미늄은 $n$ 이 크고 $\tau$ 가 짧다(예제 1).

### 사례 2. 전자총의 음극

전자 현미경, X선관, 예전의 브라운관은 뜨거운 음극의 열전자 방출을 쓴다. 리처드슨–더시먼 식의 지수 인자 때문에 일함수가 1 eV 낮으면 같은 전류를 훨씬 낮은 온도에서 얻을 수 있다. 텅스텐 대신 육붕화 란타넘이나 바륨 산화물 음극을 쓰고, 더 밝은 전자원이 필요하면 전계 방출 음극을 쓴다.

### 사례 3. 자외선 거울과 색이 있는 금속

플라스마 진동수가 높은 알루미늄은 자외선까지 반사하므로 우주 자외선 망원경과 반도체 노광 장비의 광학계 코팅에 쓴다. 금과 구리가 색을 띠는 것은 플라스마 반사 끝이 아니라 그보다 낮은 에너지의 띠 사이 흡수 때문이며, 금 나노 입자의 붉은빛은 표면 플라스몬 공명이다. 이 공명이 주변 굴절률에 민감한 성질을 써서 단백질 결합을 재는 표면 플라스몬 공명 센서를 만든다.

### 사례 4. 전자 기기의 열 관리

반도체 칩의 열을 빼는 방열판과 열 접합재는 금속의 높은 열전도도를 쓴다. 금속에서는 전자가 열의 대부분을 나르므로 비데만–프란츠 법칙으로 전기 전도도만 재고도 열전도도를 어림할 수 있다. 반대로 열전 소자는 전기는 잘 통하고 열은 잘 막아야 하므로, 전자 몫이 아닌 포논 몫의 열전도를 줄이는 방향으로 재료를 설계한다.

### 관련 진로

| 분야 | 하는 일 | 관련 내용 |
|---|---|---|
| 응집 물질 물리학 연구 | 저온 수송·열용량·광학 측정으로 페르미 면 연구 | 홀 효과, $\gamma$, 플라스마 끝 |
| 반도체·디스플레이 공정 | 금속 배선의 저항과 전자 이동 신뢰성 관리 | 매티슨 규칙, 크기 효과 |
| 전력·전기 공학 | 송전선·모터 권선 재료 선택 | 전도도, 표피 깊이 |
| 광학·나노 광소자 | 금속 거울, 플라스모닉 센서 설계 | 유전 함수, 플라스몬 |
| 진공·전자 빔 장비 | 전자총, 전자 현미경 음극 개발 | 일함수, 열전자 방출 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 드루데 반사율로 플라스마 끝 맞추기

**목표** 드루데 유전 함수로 금속의 반사율을 계산하고, 매개변수 $\hbar\omega_p$, $\omega_p\tau$, $\varepsilon_\infty$ 가 반사 끝의 위치와 날카로움을 어떻게 바꾸는지 본다.

**준비물** python(numpy, matplotlib) 또는 복소수 함수가 있는 스프레드시트

**과정**
1. 광자 에너지 $\hbar\omega$ 를 0.5~25 eV 에서 0.05 eV 간격으로 만든다.
2. $\varepsilon_\mathrm{r} = \varepsilon_\infty - \omega_p^2/(\omega^2 + i\omega/\tau)$, $\tilde n = \sqrt{\varepsilon_\mathrm{r}}$ (허수부가 양수인 가지), $R = \lvert(\tilde n - 1)/(\tilde n + 1)\rvert^2$ 를 계산한다.
3. 알루미늄($\hbar\omega_p = 15.8\ \mathrm{eV}$, $\omega_p\tau = 190$, $\varepsilon_\infty = 1$)과 칼륨($4.40\ \mathrm{eV}$, 280, 1)의 $R(\omega)$ 를 그린다.
4. $\varepsilon_\infty$ 를 1, 2, 4 로 바꾸며 $R$ 이 떨어지는 에너지가 $\omega_p/\sqrt{\varepsilon_\infty}$ 근처로 옮겨 감을 확인한다.
5. $\omega_p\tau$ 를 10, 100, 1000 으로 바꾸며 가시광선 반사율과 끝의 날카로움을 비교한다.

```python
import numpy as np
E = np.arange(0.5, 25, 0.05)          # 광자 에너지 (eV)
def R(E, Ep, wpt, einf=1.0):
    g = Ep / wpt                       # ħ/τ (eV)
    er = einf - Ep**2 / (E**2 + 1j*E*g)
    n = np.sqrt(er)
    n = np.where(n.imag < 0, -n, n)
    return abs((n - 1) / (n + 1))**2
```

**결과 기록 표**

| 금속·조건 | $R$ = 0.5 가 되는 $\hbar\omega$ (eV) | 2 eV 에서 $R$ | $1 - 2/\omega_p\tau$ |
|---|---|---|---|
| Al, $\varepsilon_\infty = 1$ | | | |
| K, $\varepsilon_\infty = 1$ | | | |
| $\hbar\omega_p = 9\ \mathrm{eV}$, $\varepsilon_\infty = 4$ | | | |

**생각해 보기**
1. 반사율이 0.5 가 되는 에너지가 $\hbar\omega_p/\sqrt{\varepsilon_\infty}$ 보다 조금 높은 까닭은 무엇인가?
2. 은의 자유 전자 $\hbar\omega_p$ 는 약 9 eV 인데 실제 반사 끝은 약 3.8 eV 이다. d 전자의 $\varepsilon_\infty$ 를 얼마로 어림하면 되는가?

### 활동 B. (실험) 구리선의 저항을 상온과 액체 질소 온도에서 재어 매티슨 규칙 확인하기

**목표** 4 단자법으로 금속선의 저항을 두 온도에서 재고, 포논 몫과 잔류 몫을 나누어 본다.

**준비물** 에나멜 구리선(지름 0.1 mm, 길이 수 m를 실패에 감은 것)과 같은 굵기의 저항 합금선(망가닌 또는 콘스탄탄), 정전류원(10~100 mA), 디지털 전압계, 액체 질소와 듀어병, 열전대 온도계, 보호 장갑·보안경

**과정**
1. 각 선의 두 끝에 전류 단자를, 그 안쪽에 전압 단자를 따로 연결한다(4 단자법 — 도선 저항과 접촉 저항을 뺀다).
2. 상온(약 295 K)에서 전류를 양방향으로 흘려 전압을 재고 평균해 열전기 전압을 지운다.
3. 실패를 액체 질소(77 K)에 천천히 담가 온도가 안정되면 같은 측정을 한다.
4. 두 선의 $R(77\ \mathrm{K})/R(295\ \mathrm{K})$ 를 비교한다.

**결과 기록 표**

| 시료 | $R(295\ \mathrm{K})$ (Ω) | $R(77\ \mathrm{K})$ (Ω) | 비 | 해석 |
|---|---|---|---|---|
| 구리 | | | | |
| 합금선 | | | | |

**생각해 보기**
1. 상용 구리선의 비는 약 0.12~0.15, 합금선은 0.9 이상이 나온다. 매티슨 규칙으로 두 결과를 설명하시오.
2. 77 K 는 구리의 디바이 온도(약 340 K)의 4 분의 1 쯤이다. 고온 근사 $\rho_\text{포논} \propto T$ 로 예상한 비 $77/295 = 0.26$ 보다 실측이 작은 까닭은 무엇인가?

> [!WARNING]
> **안전 수칙** 액체 질소는 −196 ℃로, 피부에 닿으면 동상을 입는다. 보호 장갑과 보안경을 쓰고, 듀어병에는 뚜껑을 꽉 닫지 않는다(증발 기체로 압력이 오른다). 환기가 잘 되는 곳에서 다루어 질식을 막는다. 시료는 천천히 담가 갑작스러운 끓음으로 튀지 않게 한다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 리튬의 0 ℃ 비저항은 약 $8.55\times10^{-8}\ \Omega\cdot\mathrm{m}$, 전도 전자 밀도는 $4.70\times10^{28}\ \mathrm{m^{-3}}$, 페르미 속력은 $1.29\times10^6\ \mathrm{m/s}$ 이다. 드루데 모형으로 이완 시간 $\tau$, 전자의 이동도 $\mu_e$, 평균 자유 거리 $\ell$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\tau = 8.8\times10^{-15}\ \mathrm{s}$, $\mu_e = 1.6\times10^{-3}\ \mathrm{m^2/(V\cdot s)}$, $\ell = 11\ \mathrm{nm}$

$\tau = m_e/(n\rho_0e^2) = 9.109\times10^{-31}/[(4.70\times10^{28})(8.55\times10^{-8})(1.602\times10^{-19})^2] = 8.8\times10^{-15}\ \mathrm{s}$. $\mu_e = e\tau/m_e = 1.55\times10^{-3}\ \mathrm{m^2/(V\cdot s)}$ (실리콘 전자의 약 100 분의 1 — 금속은 운반자가 많아서 전도도가 크다). $\ell = v_\mathrm{F}\tau = 11\ \mathrm{nm}$.

</details>

**2.** 리튬의 자유 전자 플라스마 에너지 $\hbar\omega_p$ 와 $\lambda_p$ 를 구하시오. 실측 투과 시작 파장이 약 200 nm 라면, $\omega_p \propto 1/\sqrt{m}$ 으로 보고 전자의 '광학적 유효 질량'을 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\hbar\omega_p = 8.05\ \mathrm{eV}$, $\lambda_p = 154\ \mathrm{nm}$, $m^*/m_e \approx 1.7$

$\omega_p = \sqrt{ne^2/\varepsilon_0m_e} = 1.22\times10^{16}\ \mathrm{s^{-1}}$. $\lambda_p \propto \sqrt{m}$ 이므로 $m^*/m_e = (200/154)^2 \approx 1.7$. ⑦의 열적 유효 질량(약 2.2)과 같은 방향의 어긋남으로, 리튬의 띠가 자유 전자에서 벗어나 있음을 보여 준다.

</details>

**3.** 300 K 에서 백금의 열전도도는 약 $71.6\ \mathrm{W/(m\cdot K)}$, 비저항은 약 $10.6\times10^{-8}\ \Omega\cdot\mathrm{m}$ 이다. 로렌츠 수를 구하고 조머펠트 값과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $L = 2.53\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}$, 조머펠트 값의 약 104 %

$L = \kappa\rho/T = (71.6)(10.6\times10^{-8})/300$. 전이 금속에서도 상온의 비데만–프란츠 법칙은 잘 맞는다. 조금 큰 몫은 포논이 나르는 열(격자 열전도)이 더해진 것으로 볼 수 있다.

</details>

**4.** 세슘의 전도 전자 밀도는 $0.91\times10^{28}\ \mathrm{m^{-3}}$ 이다. $r_s/a_0$, $k_\mathrm{F}$, $\varepsilon_\mathrm{F}$, $v_\mathrm{F}$, $T_\mathrm{F}$ 를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $r_s/a_0 = 5.61$, $k_\mathrm{F} = 0.65\ \text{Å}^{-1}$, $\varepsilon_\mathrm{F} = 1.59\ \mathrm{eV}$, $v_\mathrm{F} = 7.5\times10^5\ \mathrm{m/s}$, $T_\mathrm{F} = 1.85\times10^4\ \mathrm{K}$

$r_s = (3/4\pi n)^{1/3} = 2.97\ \text{Å}$. $r_s$ 공식으로 점검하면 $k_\mathrm{F} = 3.63/5.61 = 0.65\ \text{Å}^{-1}$, $\varepsilon_\mathrm{F} = 50.1/5.61^2 = 1.59\ \mathrm{eV}$. 가장 묽은 알칼리 금속이라 페르미 에너지가 가장 작고, 일함수(약 2.1 eV)도 가장 작다.

</details>

**5.** 2000 K 에서 일함수 4.5 eV 인 깨끗한 텅스텐과, 표면에 토륨을 입혀 일함수를 2.6 eV 로 낮춘 텅스텐의 열전자 전류 밀도의 비를 구하시오(앞 인수는 같다고 본다).

<details>
<summary>정답 및 해설</summary>

**정답** 약 $6\times10^4$ 배

$k_\mathrm{B}T = 0.172\ \mathrm{eV}$, 비 $= \exp[(4.5 - 2.6)/0.172] = e^{11.0} = 6.1\times10^4$. 일함수를 2 eV 낮추면 같은 온도에서 전류가 수만 배가 되므로, 같은 전류를 훨씬 낮은 온도에서 얻어 필라멘트 수명이 길어진다.

</details>

### 응용

**6.** 두께 $50\ \mu\mathrm{m}$ 의 금박에 전류 2.0 A 를 흘리고 1.5 T 의 자기장을 수직으로 걸었더니 홀 전압이 $4.3\ \mu\mathrm{V}$ 로 측정되었고 극성은 전자 운반자의 것이었다(모의 자료). (1) $R_\mathrm{H}$ 를 구하시오. (2) 홀 계수로 읽은 운반자 밀도는 원자 수 밀도($5.90\times10^{28}\ \mathrm{m^{-3}}$)의 몇 배인가? (3) 자유 전자 모형의 예측 홀 전압과 비교하시오.

<!-- fig:solid-4-q-hall-foil -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $R_\mathrm{H} = -7.2\times10^{-11}\ \mathrm{m^3/C}$ (2) $n_\text{홀} = 8.7\times10^{28}\ \mathrm{m^{-3}}$, 약 1.5 배 (3) 자유 전자 예측 $6.3\ \mu\mathrm{V}$

(1) $\lvert R_\mathrm{H}\rvert = V_\mathrm{H}t/IB = (4.3\times10^{-6})(5.0\times10^{-5})/(2.0\times1.5) = 7.2\times10^{-11}$, 극성이 전자형이므로 음수.
(2) $n_\text{홀} = 1/(e\lvert R_\mathrm{H}\rvert) = 8.7\times10^{28}$, 원자당 1.48 개.
(3) $V_\mathrm{H} = IB/(nte) = 6.3\ \mu\mathrm{V}$ ($n = 5.90\times10^{28}$).
금은 원자가 1 인데 홀 계수로는 1.5 개처럼 보인다. 귀금속의 페르미 면이 구에서 벗어난 효과(⑪)이다. 단, 금속의 홀 전압은 μV 수준이라 열전기 전압과 접촉 저항의 영향을 없애려면 전류와 자기장 방향을 바꿔 가며 평균한다.

</details>

**7.** 0 ℃의 금($\tau \approx 2.9\times10^{-14}\ \mathrm{s}$, $v_\mathrm{F} = 1.39\times10^6\ \mathrm{m/s}$)에서 평균 자유 거리를 구하고 가장 가까운 원자 사이 거리(2.88 Å)와 비교하시오. 같은 금으로 두께 20 nm 의 배선을 만들면 비저항이 어떻게 될지 정성적으로 예측하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\ell = 41\ \mathrm{nm}$, 원자 간격의 약 140 배. 20 nm 배선은 비저항이 커진다.

$\ell = v_\mathrm{F}\tau = (1.39\times10^6)(2.95\times10^{-14}) = 41\ \mathrm{nm}$. 배선 두께가 $\ell$ 보다 얇으면 전자가 표면과 결정립 경계에 부딪히는 몫이 매티슨 규칙의 새 항으로 더해져 비저항이 커진다(크기 효과). 반도체 칩의 수십 nm 배선에서 실제로 문제가 된다.

</details>

**8.** 순수한 구리 시료 A 의 비저항은 295 K 에서 $1.70\ \mu\Omega\cdot\mathrm{cm}$, 4.2 K 에서 $0.0017\ \mu\Omega\cdot\mathrm{cm}$ 이다. 불순물을 조금 넣은 시료 B 는 4.2 K 에서 $0.50\ \mu\Omega\cdot\mathrm{cm}$ 이다. 매티슨 규칙으로 (1) 시료 A 의 RRR, (2) 시료 B 의 295 K 비저항과 RRR, (3) 295 K 의 시료 B 에서 불순물 충돌과 포논 충돌의 빈도 비를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 1000 (2) $2.20\ \mu\Omega\cdot\mathrm{cm}$, RRR 4.4 (3) 불순물 : 포논 $= 1 : 3.4$

(1) $1.70/0.0017 = 1000$. (2) 포논 몫 $\rho_\text{포논}(295) = 1.70 - 0.0017 = 1.698$ 은 시료와 무관하므로 $\rho_B(295) = 0.50 + 1.698 = 2.20$, RRR $= 2.20/0.50 = 4.4$. (3) 충돌 빈도는 비저항 몫에 비례하므로 $0.50 : 1.698 = 1 : 3.4$.

</details>

**9.** 알루미늄의 실측 $\gamma \approx 1.35\ \mathrm{mJ/(mol\cdot K^2)}$, 디바이 온도 약 428 K 이다. 전자 열용량과 격자 열용량이 같아지는 온도를 구하고 칼륨(예제 8, 0.90 K)과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 7.4 K

$\beta = 12\pi^4R/5\Theta_\mathrm{D}^3 = 2.48\times10^{-5}\ \mathrm{J/(mol\cdot K^4)}$, $T^* = \sqrt{\gamma/\beta} = \sqrt{1.35\times10^{-3}/2.48\times10^{-5}} = 7.4\ \mathrm{K}$. 단단한 알루미늄은 격자 열용량이 작아 칼륨보다 8 배 높은 온도에서 이미 전자 몫이 이긴다. $T^* \propto \Theta_\mathrm{D}^{3/2}\gamma^{1/2}$ 이다.

</details>

### 융합·서술형

**10.** 드루데 모형이 비데만–프란츠 법칙을 거의 맞히고도 열전기 능률은 수십 배 틀린 까닭을 열용량과 속력 제곱의 두 재료로 설명하시오. 조머펠트 모형에서는 두 양이 어떻게 달라지는지 $T/T_\mathrm{F}$ 로 나타내시오.

<details>
<summary>정답 및 해설</summary>

**정답** 열전도도 $\kappa = \tfrac13c_v\langle v^2\rangle\tau$ 에는 열용량과 속력 제곱이 곱으로 들어가는데, 드루데는 고전값을 써서 $c_v$ 를 양자값의 약 $T_\mathrm{F}/T$ 배(수십~100 배) 크게, $\langle v^2\rangle$ 를 약 $T/T_\mathrm{F}$ 배 작게 잡았다. 조머펠트 값으로 바꾸면 $c_v$ 는 $\tfrac{\pi^2}{3}(T/T_\mathrm{F})$ 배, $\langle v^2\rangle$ 은 $\tfrac23(T_\mathrm{F}/T)$ 배가 되어 곱은 $2\pi^2/9 \approx 2.2$ 로 온도와 무관한 수 인수만 바뀐다. 그래서 $L$ 이 인수 2 안에서 맞았다. 열전기 능률 $Q = -c_v/3ne$ 에는 열용량만 들어가므로 상쇄할 짝이 없어 $T_\mathrm{F}/T$ 배 그대로 틀린다($-43$ 대 약 $-1.7\ \mu\mathrm{V/K}$).

**채점 포인트** ① $\kappa$ 에 $c_v$ 와 $\langle v^2\rangle$ 이 곱으로 들어감 ② 두 오차의 크기와 방향($T_\mathrm{F}/T$ 와 그 역수) ③ 열전기 능률에는 열용량만 있어 상쇄가 없음

</details>

**11.** 칼륨 박막은 300 nm 보다 짧은 자외선을 통과시키고, 알루미늄 거울은 120 nm 의 자외선도 반사하며, 금은 노랗게 보인다. 세 현상을 유전 함수 $\varepsilon_\mathrm{r}(\omega)$ 의 언어로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 드루데 유전 함수는 $\omega < \omega_p$ 에서 음수여서 빛을 거의 다 반사하고 $\omega > \omega_p$ 에서 양수가 되어 투명해진다. 칼륨은 전자가 묽어 $\hbar\omega_p = 4.4\ \mathrm{eV}$ ($\lambda_p \approx 280\ \mathrm{nm}$)이므로 그보다 짧은 파장에 투명하다. 알루미늄은 원자당 전자 3 개로 밀도가 13 배 커서 $\hbar\omega_p = 15.8\ \mathrm{eV}$ ($\lambda_p = 78\ \mathrm{nm}$)이고, 120 nm(10.2 eV)는 아직 $\varepsilon_\mathrm{r} < 0$ 인 영역이라 반사된다. 금의 자유 전자 $\hbar\omega_p$ 는 약 9 eV 로 가시광선을 모두 반사해야 하지만, 약 2.4 eV 위에서 채워진 d 띠의 전자가 전도띠로 올라가는 띠 사이 흡수가 $\mathrm{Im}\,\varepsilon_\mathrm{r}$ 를 키워 파랑·초록의 반사율을 낮춘다. 남은 빨강·노랑이 반사되어 노랗게 보인다.

**채점 포인트** ① $\varepsilon_\mathrm{r}$ 의 부호와 반사·투과의 관계 ② $\omega_p \propto \sqrt n$ 으로 칼륨과 알루미늄 비교(수치) ③ 금의 색은 드루데 항이 아니라 띠 사이 전이 때문임

</details>

### 실력 다지기

**12.** 구리의 저온 열용량을 측정한 결과(모의 자료)가 다음과 같다. $C/T$ 대 $T^2$ 그래프로 $\gamma$ 와 $\beta$ 를 구하고, 디바이 온도와 열적 유효 질량을 구하시오. 구리의 자유 전자 $\gamma$ 는 $0.502\ \mathrm{mJ/(mol\cdot K^2)}$ 이다.

| $T$ (K) | 1.0 | 2.0 | 3.0 | 4.0 |
|---|---|---|---|---|
| $C/T$ (mJ/(mol·K²)) | 0.743 | 0.888 | 1.128 | 1.466 |

<!-- fig:solid-4-q-copper-heat-capacity -->

<details>
<summary>정답 및 해설</summary>

**정답** $\gamma \approx 0.695\ \mathrm{mJ/(mol\cdot K^2)}$, $\beta \approx 0.0482\ \mathrm{mJ/(mol\cdot K^4)}$, $\Theta_\mathrm{D} \approx 343\ \mathrm{K}$, $m^*_\text{열}/m_e \approx 1.38$

$x = T^2 = 1, 4, 9, 16$ 에 대해 직선 맞춤을 하면 기울기 $(1.466 - 0.743)/15 = 0.0482$, 절편 $0.743 - 0.0482 = 0.695$. $\Theta_\mathrm{D} = (12\pi^4R/5\beta)^{1/3} = [12(97.41)(8.314)/(5\times4.82\times10^{-5})]^{1/3} = 343\ \mathrm{K}$. $m^*/m_e = 0.695/0.502 = 1.38$.

</details>

**13.** (1) 드루데 전도도의 실수부를 적분해 합 규칙 $\int_0^\infty\mathrm{Re}\,\sigma(\omega)\,d\omega = \pi ne^2/2m_e$ 를 보이고, 이것을 $\omega_p$ 로 쓰시오. (2) 어떤 금속의 적외선 측정에서 드루데 봉우리 넓이가 $1.6\times10^{21}\ \mathrm{S/(m\cdot s)}$ 로 나왔다면 $n/m^*$ 에서 $m^* = m_e$ 일 때의 $n$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\pi\varepsilon_0\omega_p^2/2$ (2) $n \approx 3.6\times10^{28}\ \mathrm{m^{-3}}$

(1) $\int_0^\infty\dfrac{\sigma_0\,d\omega}{1 + \omega^2\tau^2} = \dfrac{\sigma_0}{\tau}\cdot\dfrac{\pi}{2} = \dfrac{\pi ne^2}{2m_e}$ ($\sigma_0 = ne^2\tau/m_e$, $\int_0^\infty dx/(1 + x^2) = \pi/2$). $\omega_p^2 = ne^2/\varepsilon_0m_e$ 이므로 $\pi\varepsilon_0\omega_p^2/2$ 이다. $\tau$ 가 지워져 순도·온도와 무관하다.
(2) $n = 2m_e(\text{넓이})/\pi e^2 = 2(9.109\times10^{-31})(1.6\times10^{21})/[\pi(1.602\times10^{-19})^2] = 3.6\times10^{28}\ \mathrm{m^{-3}}$.

</details>

**14.** 세슘 광음극($W \approx 2.1\ \mathrm{eV}$)과 은 수집판($W \approx 4.3\ \mathrm{eV}$)으로 된 광전관에 250 nm 빛을 비춘다. (1) 방출 전자의 최대 운동 에너지, (2) 접촉 전위차, (3) 전압계로 잰 정지 전압(수집판을 음극보다 낮게 두는 전압)을 구하시오. (4) 수집판을 일함수 5.1 eV 인 금으로 바꾸면 (3) 은 어떻게 되는가?

<!-- fig:solid-4-q-photocell -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 2.86 eV (2) 2.2 V (3) 0.66 V (4) 정지 전압이 없다 — 0.14 V 의 가속 전압을 걸어야 전류가 흐르기 시작한다.

(1) $h\nu = 1240/250 = 4.96\ \mathrm{eV}$, $4.96 - 2.1 = 2.86\ \mathrm{eV}$. (2) $(4.3 - 2.1)/e = 2.2\ \mathrm{V}$, 음극 쪽 표면이 높은 전위. (3) 예제 12 처럼 $eV_r = h\nu - W_\text{수집판} = 4.96 - 4.3 = 0.66\ \mathrm{V}$. (4) $4.96 - 5.1 = -0.14\ \mathrm{V}$. 최대 운동 에너지가 2.86 eV 인 전자도 수집판 앞의 높은 진공 준위를 넘지 못하므로, 바깥 전원으로 0.14 V 이상 끌어 주어야 한다.

</details>

**15.** 블로흐–그뤼나이젠 식의 무차원 함수 $F(t) = t^5\int_0^{1/t}\frac{x^5\,dx}{(e^x - 1)(1 - e^{-x})}$ ($t = T/\Theta_R$)에 대해 (1) $t \gg 1$ 에서 $F \approx t/4$ 임을 보이시오. (2) $t \ll 1$ 에서 $F \approx 124.4\,t^5$ 이다. 이 두 근사로 $F(0.05)/F(2)$ 를 어림하고, 수치값 $F(2) = 0.493$, $F(0.05) = 3.89\times10^{-5}$ 과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참조 (2) 근사 비 $7.8\times10^{-5}$, 수치 비 $7.9\times10^{-5}$

(1) $x \ll 1$ 에서 $(e^x - 1)(1 - e^{-x}) \approx x\cdot x = x^2$ 이므로 피적분 함수는 $x^3$, 적분은 $(1/t)^4/4$, $F \approx t^5/4t^4 = t/4$.
(2) $F(2) \approx 0.5$, $F(0.05) \approx 124.4\times(0.05)^5 = 3.89\times10^{-5}$, 비 $7.8\times10^{-5}$. 수치값의 비는 $3.89\times10^{-5}/0.493 = 7.9\times10^{-5}$ 로, 두 극한 근사가 각 영역에서 잘 맞는다. 온도를 40 배 낮추면 포논 몫이 1 만분의 1 이하로 줄어든다.

</details>

### 도전

**16.** 전자(밀도 $n_e$, 이동도 $\mu_e$)와 양전하 운반자(밀도 $n_h$, 이동도 $\mu_h$)가 함께 있는 금속을 생각한다. 두 운반자는 각각 드루데 방정식을 따르고 전류는 더해진다. (1) 각 운반자의 전도도 텐서를 쓰고 더한 뒤 역행렬로 비저항 텐서를 구하는 방법을 설명하시오. (2) 약한 장과 센 장의 홀 계수가 각각
$R_\mathrm{H}(0) = \dfrac{n_h\mu_h^2 - n_e\mu_e^2}{e(n_h\mu_h + n_e\mu_e)^2}$, $R_\mathrm{H}(\infty) = \dfrac{1}{(n_h - n_e)e}$
임을 확인하시오. (3) 이 계에 자기 저항이 생기는 까닭을 설명하고, 알루미늄의 센 장 홀 계수가 약 $+1/(n_ae)$ 라는 사실의 뜻을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 전자: $\sigma^{(e)} = \dfrac{n_ee\mu_e}{1 + b_e^2}\begin{pmatrix} 1 & -b_e \\ b_e & 1 \end{pmatrix}$, 양전하: $\sigma^{(h)} = \dfrac{n_he\mu_h}{1 + b_h^2}\begin{pmatrix} 1 & b_h \\ -b_h & 1 \end{pmatrix}$ ($b = \mu B$). 더한 텐서를 디딤돌 2 의 공식으로 뒤집고 $R_\mathrm{H} = \rho_{yx}/B$.
(2) $B \to 0$ 에서 비대각 성분을 $B$ 의 1 차까지 전개하면 $R_\mathrm{H}(0)$, $B \to \infty$ 에서 $\sigma_{xy} \to (n_h - n_e)e/B$ 가 $\sigma_{xx} \propto 1/B^2$ 보다 우세해져 $R_\mathrm{H} \to 1/(n_h - n_e)e$.
(3) $\rho_{xx}(B) - \rho_{xx}(0) = \dfrac{B^2n_en_h\mu_e\mu_h(\mu_e + \mu_h)^2}{e(n_e\mu_e + n_h\mu_h)\big[(n_e\mu_e + n_h\mu_h)^2 + B^2\mu_e^2\mu_h^2(n_h - n_e)^2\big]} > 0$.
한 홀 전기장이 속도가 다른 두 무리의 로런츠 힘을 함께 지울 수 없어 각 무리가 비스듬히 흘러 세로 저항이 커진다. $n_h \neq n_e$ 이면 센 장에서 포화하고, $n_h = n_e$ (보상된 금속)이면 $B^2$ 로 끝없이 커진다. 알루미늄의 센 장 값 $+1/(n_ae)$ 는 $n_h - n_e = n_a$, 곧 원자당 '양공 1 개'만큼 양전하 운반자가 많다는 뜻으로 자유 전자 모형(원자당 전자 3 개, $-1/3n_ae$)과 부호·크기가 다르다. 띠 구조가 필요하다(「에너지띠」).

**채점 포인트** ① 두 텐서를 더한 뒤 뒤집음(비저항을 더하지 않음) ② 두 극한의 홀 계수 ③ 자기 저항의 원인과 보상·비보상의 차이 ④ 알루미늄 자료의 해석

</details>

**17.** 칼륨의 적외선(0.5~2 eV) 반사율을 정밀하게 쟀더니 흡수율 $1 - R$ 이 진동수에 거의 무관한 0.0080 이었다(모의 자료). (1) 드루데 모형에서 $1/\tau \ll \omega \ll \omega_p$ 일 때 $1 - R \approx 2/\omega_p\tau$ 임을 보이시오. (2) 이 자료로 광학 이완 시간을 구하고 직류 값(0 ℃, $4.2\times10^{-14}\ \mathrm{s}$)과 비교하시오. (3) 실험을 상온 대신 4 K 에서 하면 흡수율이 직류 저항처럼 수천 배 줄어들 것이라 예상한 학생이 있다. 무엇을 놓쳤는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참조 (2) $\tau \approx 3.7\times10^{-14}\ \mathrm{s}$, 직류 값과 약 10 % 안에서 맞음 (3) 이상 표피 효과와 그 밖의 흡수

(1) $\varepsilon_\mathrm{r} \approx -a^2 + ib$ ($a = \omega_p/\omega \gg 1$, $b = \omega_p^2/\omega^3\tau \ll a^2$)이면 $\tilde n \approx ia + b/2a$. $1 - R = 4\,\mathrm{Re}\,\tilde n/[(1 + \mathrm{Re}\,\tilde n)^2 + (\mathrm{Im}\,\tilde n)^2] \approx 4(b/2a)/a^2 = 2b/a^3 = 2/\omega_p\tau$.
(2) $\omega_p\tau = 2/0.0080 = 250$, $\omega_p = 6.67\times10^{15}\ \mathrm{s^{-1}}$ 이므로 $\tau = 3.7\times10^{-14}\ \mathrm{s}$.
(3) 4 K 의 순수 칼륨은 자유 거리가 수 μm 이상이 되어 침투 길이 $c/\omega_p \approx 45\ \mathrm{nm}$ 보다 훨씬 길다. 그러면 국소 옴 법칙이 깨지고(이상 표피 효과) 표면 산란·띠 사이 흡수 같은 다른 몫이 흡수를 정해, 흡수율은 직류 저항만큼 줄지 않는다.

**채점 포인트** ① 복소 굴절률의 전개와 $2/\omega_p\tau$ ② 수치로 $\tau$ 를 얻고 직류 값과 비교 ③ $\ell \gg \delta$ 일 때 드루데 국소 응답이 깨짐을 지적

</details>

**18. [실험 설계·오류 찾기]** 일함수 4.50 eV 인 텅스텐 필라멘트의 열전자 전류 밀도를 2000, 2200, 2400, 2600 K 에서 재었다(모의 자료: 0.00133, 0.0173, 0.149, 0.930 A/cm²). (1) 한 학생이 $\ln J$ 를 $1/T$ 에 대해 그린 직선의 기울기로 일함수를 구해 약 4.89 eV 를 얻었다. 무엇이 잘못되었는지 설명하고, 바른 그래프와 그 결과를 쓰시오. (2) 바른 그래프의 절편에서 얻은 앞 인수를 $A_0$ 와 비교하시오. (3) 학생의 오차가 대략 $2k_\mathrm{B}\bar T$ 임을 보이시오.

<!-- fig:solid-4-q-richardson-data -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\ln(J/T^2)$ 를 $1/T$ 에 대해 그려야 하며, 기울기에서 $W = 4.50\ \mathrm{eV}$ (2) 약 $72\ \mathrm{A/(cm^2\cdot K^2)}$, $A_0$ 의 약 0.6 배 (3) 풀이 참조

(1) $\ln J = \ln A + 2\ln T - W/k_\mathrm{B}T$ 이다. $\ln J$ 를 $1/T$ 에 대해 그리면 $2\ln T$ 항도 기울기에 섞인다. $\ln(J/T^2)$ 로 그리면 정확히 기울기 $-W/k_\mathrm{B}$ 인 직선이 되어 $W = 4.50\ \mathrm{eV}$.
(2) 절편 $\ln A$ 에서 $A \approx 72\ \mathrm{A/(cm^2\cdot K^2)}$, $A_0 = 120\ \mathrm{A/(cm^2\cdot K^2)}$ 의 0.6 배. 표면 반사와 일함수의 온도 의존이 앞 인수를 줄인다.
(3) $d(2\ln T)/d(1/T) = -2T$ 이므로 겉보기 기울기는 $-(W + 2k_\mathrm{B}\bar T)/k_\mathrm{B}$. $2k_\mathrm{B}(2300\ \mathrm{K}) = 0.40\ \mathrm{eV}$ 로 학생의 값 4.89 eV 와 참값의 차이와 맞는다.

**채점 포인트** ① $T^2$ 인수를 빠뜨린 오류 지적 ② 바른 그래프로 $W$ 와 $A$ 계산 ③ 오차가 $2k_\mathrm{B}\bar T$ 임을 미분으로 보임

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **드루데 모형**: 독립·자유 전자가 확률 $dt/\tau$ 로 충돌해 기억을 잃는다. 평균 운동은 $d\mathbf{p}/dt = -\mathbf{p}/\tau + \mathbf{f}$, 직류 전도도 $\sigma_0 = ne^2\tau/m_e$.
- **교류 전도도** $\sigma(\omega) = \sigma_0/(1 - i\omega\tau)$ (시간 약속 $e^{-i\omega t}$). $\omega\tau \gg 1$ 이면 관성만 남아 흡수가 사라진다. 실수부의 넓이는 $\pi ne^2/2m_e$.
- **홀 효과**: $R_\mathrm{H} = -1/ne$, 세로 비저항은 $B$ 에 무관(자기 저항 0). 실제 금속의 양의 홀 계수와 자기 저항은 모형의 한계이다.
- **유전 함수** $\varepsilon_\mathrm{r} = 1 - \omega_p^2/(\omega^2 + i\omega/\tau)$: $\omega < \omega_p$ 에서 반사(흡수 약 $2/\omega_p\tau$), $\omega > \omega_p$ 에서 투명. 가시광선 침투 길이 $\approx c/\omega_p$, 플라스몬 에너지 $\hbar\omega_p$.
- **비데만–프란츠**: 드루데는 열용량(수십~100 배 과대)과 속력 제곱(그만큼 과소)의 상쇄로 $L$ 을 거의 맞혔고, 조머펠트는 $L = (\pi^2/3)(k_\mathrm{B}/e)^2 = 2.44\times10^{-8}\ \mathrm{W\cdot\Omega/K^2}$ 를 얻었다.
- **조머펠트 모형**: 페르미 구, $k_\mathrm{F}r_s = 1.92$, $\varepsilon_\mathrm{F} = 50.1\ \mathrm{eV}/(r_s/a_0)^2$, $T_\mathrm{F} \sim 10^4\sim10^5\ \mathrm{K}$, $v_\mathrm{F} \sim 10^6\ \mathrm{m/s}$.
- **전자 열용량** $\gamma T$, $\gamma_\text{실측}/\gamma_\text{자유} = m^*_\text{열}/m_e$ 는 단순 금속에서 1~2, 무거운 페르미온에서 수백 이상.
- **수송은 페르미 면의 일**: 페르미 구가 $eE\tau/\hbar$ 만큼 밀리고, $\ell = v_\mathrm{F}\tau$ 는 상온에서 원자 간격의 수십~백여 배, 저온 순수 금속에서 수만 배.
- **매티슨 규칙** $\rho = \rho_0 + \rho_\text{포논}(T)$, 포논 몫은 고온 $\propto T$, 저온 $\propto T^5$. 순도는 RRR 로 나타낸다.
- **일함수**와 **열전자 방출** $J = A_0T^2e^{-W/k_\mathrm{B}T}$, 접촉한 금속은 페르미 준위가 같아지고 진공 준위가 $(W_2 - W_1)$ 만큼 어긋난다.

| 주요 식 | 쓰임 |
|---|---|
| $\sigma(\omega) = \dfrac{ne^2\tau/m_e}{1 - i\omega\tau}$ | 직류·교류 전도 |
| $R_\mathrm{H} = -1/ne$, $\omega_c\tau = eB\tau/m_e$ | 홀 효과, 센 장의 기준 |
| $\varepsilon_\mathrm{r} = 1 - \dfrac{\omega_p^2}{\omega^2 + i\omega/\tau}$, $\omega_p^2 = \dfrac{ne^2}{\varepsilon_0m_e}$ | 금속의 광학, 플라스마 끝 |
| $L = \dfrac{\kappa}{\sigma T} = \dfrac{\pi^2}{3}\Big(\dfrac{k_\mathrm{B}}{e}\Big)^2$ | 비데만–프란츠 법칙 |
| $k_\mathrm{F} = (3\pi^2n)^{1/3}$, $\varepsilon_\mathrm{F} = \hbar^2k_\mathrm{F}^2/2m_e$ | 페르미 구 |
| $C/T = \gamma + \beta T^2$ | 열적 유효 질량, 디바이 온도 |
| $\sigma = e^2\tau v_\mathrm{F}^2g(\varepsilon_\mathrm{F})/3V$, $\ell = v_\mathrm{F}\tau$ | 페르미 면의 수송 |
| $J = A_0T^2e^{-W/k_\mathrm{B}T}$, $A_0 = 4\pi m_eek_\mathrm{B}^2/h^3$ | 열전자 방출 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 드루데 모형 | 전도 전자를 충돌하는 고전 기체로 보는 금속 모형 |
| 이완 시간(완화 시간) $\tau$ | 충돌 사이의 평균 시간, 운동 방정식의 마찰 항을 정한다 |
| 떠밀림 속도 | 전기장 속 전자 무리의 평균 속도, $-e\mathbf{E}\tau/m_e$ |
| 홀 계수 | $E_y/(J_xB)$, 자유 전자 모형에서 $-1/ne$ |
| 자기 저항 | 자기장 때문에 세로 비저항이 변하는 현상 |
| 플라스마 진동수 | $\omega_p = \sqrt{ne^2/\varepsilon_0m_e}$, 금속이 투명해지기 시작하는 진동수 |
| 플라스몬 | 전자 기체의 세로 집단 진동을 양자화한 것 |
| 표피 깊이 | 금속 속에서 전자기장의 진폭이 $1/e$ 로 줄어드는 거리 |
| 비데만–프란츠 법칙 | 금속의 $\kappa/\sigma T$ 가 일정한 로렌츠 수라는 법칙 |
| 페르미 구·페르미 면 | 절대 영도에서 전자가 채운 $\mathbf{k}$ 공간의 공과 그 표면 |
| $r_s$ | 전자 하나가 차지하는 부피와 같은 구의 반지름 |
| 열적 유효 질량 | 실측 전자 열용량 계수를 자유 전자값으로 나눈 질량 비 |
| 무거운 페르미온 | 전자 열용량 계수가 보통 금속의 수백 배 이상인 계 |
| 매티슨 규칙 | 서로 독립인 산란의 비저항 몫이 더해진다는 규칙 |
| 잔류 저항비(RRR) | $\rho(300\ \mathrm{K})/\rho(4.2\ \mathrm{K})$, 금속의 순도 지표 |
| 일함수 | 페르미 준위의 전자를 진공으로 꺼내는 최소 에너지 $W$ |
| 리처드슨–더시먼 식 | 열전자 방출 전류 $J = A_0T^2e^{-W/k_\mathrm{B}T}$ |
| 접촉 전위차 | 접촉한 두 금속의 표면 사이에 생기는 $(W_2 - W_1)/e$ 의 전위차 |

### 다음 단원으로

자유 전자 모형은 이온을 지우고도 금속의 전도, 광택, 열전도, 열용량의 크기를 놀랍도록 잘 설명했다. 그러나 양의 홀 계수, 자기 저항, 절연체의 존재, 그리고 '전자가 왜 이온에 부딪히지 않는가'라는 질문에는 답하지 못했다. 다음 단원 「에너지띠」에서는 지웠던 주기 퍼텐셜을 되살린다. 블로흐 정리로 완전한 격자 속의 전자가 흩어지지 않음을 보이고, 브릴루앙 영역 경계에서 열리는 띠틈으로 금속·절연체·반도체를 가르며, 띠의 꼭대기 근처 전자가 양공처럼 행동해 홀 계수의 부호를 뒤집는 까닭을 유효 질량으로 설명한다.
