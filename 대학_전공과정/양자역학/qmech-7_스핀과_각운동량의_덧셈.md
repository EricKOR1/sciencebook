# 양자역학 7. 스핀과 각운동량의 덧셈 — 두 갈래로 갈라지는 빔에서 라비 진동과 클렙슈–고르단 계수까지
<!-- prev: qmech-6, qmech-5, pchem-8, pchem-10, emag-5, umath-5 -->
<!-- next: qmech-8 -->

> [!NOTE]
> **이 단원의 범위**
> - 슈테른–게를라흐 실험과 스핀 1/2: 불균일한 장이 주는 힘, 두 갈래가 말하는 2차원 상태 공간, 자기 회전 비율과 $g$ 인자
> - 파울리 행렬과 스피너: 사다리 연산자에서 만드는 $\hat S_x$, $\hat S_y$, 파울리 행렬의 대수, 2×2 에르미트 행렬의 분해
> - 임의 방향의 스핀 측정: $\hat{\mathbf n}$ 방향의 고유 스피너, 블로흐 구, 스피너의 회전과 $4\pi$ 주기
> - 연속 슈테른–게를라흐 장치로 익히는 측정 가설: 순차 측정, 막은 통로와 다시 합친 빔, 여러 단계로 돌리는 분석기
> - 자기장 속의 스핀: 라모어 세차, 회전하는 장과 회전 틀, 자기 공명과 라비 진동, $\pi/2$·$\pi$ 펄스(NMR·ESR·MRI의 원리)
> - 두 스핀의 합성: 곱 공간, 삼중항과 단일항, $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$
> - 각운동량 덧셈의 일반 규칙과 클렙슈–고르단 계수, 전체 각운동량 $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 와 '좋은 양자수'

**학습 목표**

1. 슈테른–게를라흐 장치에서 원자가 받는 힘을 $\hat H=-\hat{\boldsymbol\mu}\cdot\mathbf B$ 에서 유도하고, 빔의 갈라짐을 계산하며, 두 갈래가 2차원 상태 공간과 $s=\tfrac12$ 를 뜻하는 까닭을 설명할 수 있다.
2. 사다리 연산자에서 파울리 행렬을 만들고 $\sigma_i\sigma_j=\delta_{ij}+i\epsilon_{ijk}\sigma_k$ 를 써서 스핀 연산자의 곱·교환자·지수 함수를 계산할 수 있다.
3. 임의 방향 $\hat{\mathbf n}$ 의 고유 스피너를 구하고, 모든 스피너가 블로흐 구 위의 한 방향을 가리킨다는 것과 측정 확률 $\cos^2(\Theta/2)$ 를 써서 연속 슈테른–게를라흐 장치의 결과를 예측할 수 있다.
4. 균일한 자기장 속 스핀의 시간 변화를 풀어 라모어 세차를 얻고, 세차의 방향을 $\gamma$ 의 부호와 함께 밝힐 수 있다.
5. 회전 틀로 바꾸어 자기 공명 문제를 정확히 풀고 라비 공식 $P(t)=\dfrac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\!\dfrac{\sqrt{\Omega^2+\Delta^2}\,t}{2}$ 를 유도해 펄스 길이·선택적 들뜨기·MRI 단면 선택을 정량적으로 다룰 수 있다.
6. 두 스핀의 곱 공간에서 삼중항과 단일항을 사다리 연산자로 만들고, $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 를 포함한 해밀토니안의 준위를 구할 수 있다.
7. 각운동량 덧셈의 규칙과 클렙슈–고르단 계수를 유도·활용해 $\lvert j_1j_2;jm\rangle$ 를 곱 상태로 전개하고, $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 의 상태와 '좋은 양자수'를 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 스핀과 슈테른–게를라흐 실험·항 기호(물리화학 8·9), NMR·ESR(물리화학 10), 토크와 라모어 세차(전자기학 5), 디랙 표기와 2준위계(양자역학 3), 사다리 연산자와 회전(양자역학 5) |
| STEP 2. 기초 다지기 | 2×2 행렬의 대각화와 지수 함수, 곱 공간과 크로네커 곱, 회전 틀에서의 시간 미분, 사다리 계수 |
| STEP 3. 핵심 개념 | 슈테른–게를라흐 실험 → 파울리 행렬 → 임의 방향과 블로흐 구 → 연속 장치와 측정 → 라모어 세차 → 자기 공명과 라비 진동 → 두 스핀 → 덧셈의 일반 규칙과 클렙슈–고르단 계수 → $\mathbf J=\mathbf L+\mathbf S$ |
| STEP 4. 오개념 바로잡기 | "스핀은 전자의 자전이다", "$x$ 로 위인 스핀은 사실 $z$ 로도 정해져 있다", "공명이 아니면 전혀 뒤집히지 않는다" 같은 착각 |
| STEP 5. 대학원·연구로 | 블로흐 방정식과 스핀 메아리, 뮤온 $g-2$, 위그너–에카르트 정리 |
| STEP 6. 생활·산업·진로 | MRI, 전자 스핀 큐비트, 원자시계, 스핀트로닉스 |

---

## 🗺️ 단원 들어가기

은 원자 빔이 불균일한 자기장을 지나면 검출판에 자국이 **두 개** 남는다. 1922년의 이 결과는 오랫동안 수수께끼였다. 궤도 각운동량이라면 자국은 $2l+1$, 곧 홀수 개여야 한다. 두 개라는 것은 원자에 $2s+1=2$, $s=\tfrac12$ 인 각운동량이 있다는 뜻이다. 「각운동량」에서 교환 관계만으로 얻은 반정수 사다리가 실제로 자연에 있었던 것이다.

스핀 1/2 은 양자역학에서 가장 작은 계이다. 상태 공간은 2차원이고, 관측량은 2×2 행렬이며, 시간 변화는 2×2 지수 함수로 끝난다. 그런데 이 작은 계 안에 양자역학의 거의 모든 것이 들어 있다. 측정이 상태를 바꾸는 모습, 서로 교환하지 않는 관측량, 유니터리 시간 변화, 공명과 전이가 모두 손으로 끝까지 계산된다. 병원의 MRI가 몸속 양성자 스핀을 눕히는 원리도, 원자시계가 진동수를 재는 원리도, 양자 컴퓨터의 큐비트를 돌리는 원리도 이 단원의 라비 공식 한 줄이다.

단원의 뒷부분은 각운동량을 **더한다.** 전자 두 개의 스핀을 합치면 무엇이 되는가? 궤도 각운동량과 스핀을 합치면? 물리화학 「다전자 원자와 화학 결합」에서 결과로 쓴 클렙슈–고르단 계열과 항 기호를, 여기서는 사다리 연산자로 상태를 직접 만들어 증명한다. 그 결과가 다음 단원의 동일 입자, 그다음 단원의 미세 구조로 이어진다.

```mermaid
flowchart LR
    A["슈테른–게를라흐<br/>두 갈래"] --> B["스핀 1/2<br/>2차원 상태 공간"]
    B --> C["파울리 행렬<br/>스피너"]
    C --> D["임의 방향 측정<br/>블로흐 구"]
    D --> E["연속 SG 장치<br/>측정 가설"]
    C --> F["라모어 세차"]
    F --> G["자기 공명<br/>라비 진동"]
    G --> H["NMR·ESR·MRI"]
    B --> I["두 스핀의 합성<br/>삼중항·단일항"]
    I --> J["덧셈의 일반 규칙<br/>클렙슈–고르단"]
    J --> K["J = L + S<br/>좋은 양자수"]
    I --> L["다음 단원<br/>동일 입자"]
    K --> M["미세 구조<br/>(시간 무관 섭동)"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 물리화학 8 「진동·회전 운동과 수소 원자」 '스핀과 슈테른–게를라흐 실험' | 은 원자 빔의 두 갈래, $s=\tfrac12$, $\mu_z=-g_em_s\mu_B$, 연속 장치의 결과(말로) | 장치 속 힘의 양자역학적 유도, 스피너와 파울리 행렬, 임의 각도에서의 통과 확률 $\cos^2(\Theta/2)$ 계산 |
| 물리화학 9 「다전자 원자와 화학 결합」 '파울리 원리', '각운동량의 결합과 항 기호' | 삼중항·일중항 스핀 함수(결과), 클렙시–고르단 계열 $J=j_1+j_2,\dots,\lvert j_1-j_2\rvert$, 항 기호 | 삼중항·단일항을 사다리 연산자로 **만들고**, 덧셈 규칙을 증명하며, 클렙슈–고르단 계수를 계산한다 |
| 물리화학 10 「분자 분광학」 '핵자기 공명의 원리', 'ESR 개관' | 제만 준위, $\nu_\mathrm{L}=\gamma B_0/2\pi$, 펄스 NMR과 $T_1$·$T_2$, $h\nu=g\mu_BB_0$ | 펄스가 스핀을 '기울이는' 과정을 슈뢰딩거 방정식으로 정확히 풀어 라비 진동과 펄스 각을 얻는다 |
| 전자기학 5 「물질 속의 자기장」 '자기 쌍극자가 받는 토크와 힘' | $\mathbf N=\mathbf m\times\mathbf B$, $\mathbf F=\nabla(\mathbf m\cdot\mathbf B)$, $U=-\mathbf m\cdot\mathbf B$, 고전적 라모어 세차 $\boldsymbol\omega=-\gamma\mathbf B$ | 같은 식을 연산자의 기댓값이 따르는 정확한 식으로 다시 얻고, 회전 틀로 자기 공명을 푼다 |
| 양자역학 3 「양자역학의 형식 체계」 | 디랙 표기, 측정 가설(보른 규칙·투영), 시간 전개 연산자, 2준위계의 대각화와 섞임각 | 스핀 1/2 을 가장 깨끗한 2준위계로 써서 측정 가설과 시간 전개를 손으로 끝까지 계산한다 |
| 양자역학 5 「각운동량」 | $\hat J^2$, $\hat J_z$ 의 고유값(정수·반정수), 사다리 계수, 회전 연산자, $j=1$ 의 행렬과 $d^1(\beta)$ | $j=\tfrac12$ 의 행렬(파울리 행렬), 각운동량의 덧셈 |
| 수학 도구 5 「선형대수」 | 에르미트 행렬의 대각화, 유니터리 변환 | 곱 공간(크로네커 곱)과 그 위의 대각화 |

이 단원의 기호는 다음과 같다. 스핀 연산자 $\hat{\mathbf S}$, 위·아래 상태 $\lvert\uparrow\rangle$, $\lvert\downarrow\rangle$ (열벡터로 쓸 때는 스피너 $\chi_+$, $\chi_-$), 파울리 행렬 $\sigma_x,\sigma_y,\sigma_z$ (행렬이므로 모자를 씌우지 않는다), 자기 모멘트 $\hat{\boldsymbol\mu}=\gamma\hat{\mathbf S}$ (전자기학의 $\mathbf m$ 과 같은 양), 라모어 진동수 $\omega_0=\gamma B_0$, 라비 진동수 $\Omega$, 어긋남 $\Delta=\omega-\omega_0$. 물리화학 9의 '일중항'은 이 단원의 **단일항**과 같은 말이고, '클렙시–고르단'은 **클렙슈–고르단**(Clebsch–Gordan)과 같은 이름이다. 물리화학의 스핀 함수 $\alpha$, $\beta$ 는 $\lvert\uparrow\rangle$, $\lvert\downarrow\rangle$ 이다.

### 준비 운동 (사전 진단)

**Q1.** 「각운동량」의 사다리 계수 $\hat J_\pm\lvert j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm1)}\,\lvert j,m\pm1\rangle$ 에서 $j=\tfrac12$ 일 때 $\hat J_+\lvert\tfrac12,-\tfrac12\rangle$ 와 $\hat J_+\lvert\tfrac12,\tfrac12\rangle$ 를 구하시오.

**Q2.** 양자역학 3의 2준위계에서 행렬 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 의 고유값과 정규화된 고유벡터를 쓰시오.

**Q3.** 물리화학 10에서 양성자의 자기 회전 비율은 $\gamma_p=2.675\times10^8\ \mathrm{rad\,s^{-1}\,T^{-1}}$ 였다. $3.0\ \mathrm{T}$ 에서 공명 진동수 $\nu=\gamma_pB/2\pi$ 는?

**Q4.** 물리화학 9에서 $j_1=1$, $j_2=\tfrac12$ 를 더하면 $J$ 는 어떤 값을 가질 수 있는가? 상태 수가 맞는지 확인하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $\hbar\sqrt{\tfrac34-(-\tfrac12)(\tfrac12)}=\hbar$ 이므로 $\hat J_+\lvert\tfrac12,-\tfrac12\rangle=\hbar\lvert\tfrac12,\tfrac12\rangle$. 꼭대기에서는 $\tfrac34-\tfrac12\cdot\tfrac32=0$ 이므로 $\hat J_+\lvert\tfrac12,\tfrac12\rangle=0$. ③에서 이것으로 $\hat S_x$, $\hat S_y$ 행렬을 만든다.

**Q2.** 고유값 $\pm1$, 고유벡터 $(1,1)/\sqrt2$ 와 $(1,-1)/\sqrt2$. ②에서 이것이 $\hat S_x$ 의 고유 상태가 된다.

**Q3.** $2.675\times10^8\times3.0/2\pi=1.277\times10^8\ \mathrm{Hz}=127.7\ \mathrm{MHz}$. ⑥의 예제에서 이 장치를 쓴다.

**Q4.** $J=\tfrac32,\tfrac12$. 상태 수 $4+2=6=3\times2$. ⑧에서 이 여섯 상태를 실제로 만든다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 2×2 에르미트 행렬 — 대각화와 지수 함수

양자역학 3 디딤돌 2·3에서 2×2 에르미트 행렬을 평균과 반차이로 대각화하고, 제곱이 단위 행렬인 행렬 $M$ 에 대해 $e^{i\alpha M}=\cos\alpha\,\mathbb 1+i\sin\alpha\,M$ 을 얻었다. 이 단원의 계산은 거의 모두 이 두 가지이다. 고유값은 대각합 $\mathrm{tr}$ 과 행렬식 $\det$ 만으로 정해진다: $\lambda^2-(\mathrm{tr})\lambda+\det=0$. 대각합이 0인 에르미트 행렬이면 고유값은 $\pm\sqrt{-\det}$ 이다.

#### 디딤 예제 1 — 대각합이 0인 행렬의 지수 함수

$K=\begin{pmatrix}3&4\\4&-3\end{pmatrix}$ 에 대해 $K^2$ 을 계산하고 $e^{-i\alpha K}$ 를 구하시오.

**풀이** $K^2=\begin{pmatrix}25&0\\0&25\end{pmatrix}=25\,\mathbb 1$ 이다. $M=K/5$ 로 두면 $M^2=\mathbb 1$ 이므로 $e^{-i\alpha K}=e^{-i(5\alpha)M}=\cos5\alpha\,\mathbb 1-i\sin5\alpha\,K/5$ 이다. 대각합이 0인 2×2 행렬은 늘 제곱이 단위 행렬의 몇 배가 된다(케일리–해밀턴 정리: $K^2-(\mathrm{tr}K)K+(\det K)\mathbb 1=0$). ③에서 $\hat{\mathbf n}\cdot\boldsymbol\sigma$ 가 바로 이런 행렬이다.

### 디딤돌 2. 곱 공간과 크로네커 곱

계가 둘이면 상태 공간은 두 공간의 **곱 공간**(tensor product space)이다. 첫째 계의 기저 $\lvert a_i\rangle$ 와 둘째 계의 기저 $\lvert b_k\rangle$ 에서 곱 상태 $\lvert a_i\rangle\otimes\lvert b_k\rangle$ (줄여서 $\lvert a_ib_k\rangle$)가 곱 공간의 기저가 되고, 차원은 두 차원의 곱이다. 한쪽 계에만 작용하는 연산자는 다른 쪽에 단위 연산자를 붙여 $\hat A\otimes\hat 1$ 로 쓴다. 행렬로는 **크로네커 곱**이다.

$$
A\otimes B=\begin{pmatrix}a_{11}B&a_{12}B\\a_{21}B&a_{22}B\end{pmatrix}
$$

곱 상태의 성분도 같은 규칙이다: $(u_1,u_2)\otimes(v_1,v_2)=(u_1v_1,\ u_1v_2,\ u_2v_1,\ u_2v_2)$. 성질 $(A\otimes B)(C\otimes D)=AC\otimes BD$ 덕분에 서로 다른 계에 작용하는 연산자는 언제나 교환한다.

#### 디딤 예제 2 — 4×4 행렬 만들기

$Z=\mathrm{diag}(1,-1)$, $\mathbb 1=\mathrm{diag}(1,1)$ 일 때 $Z\otimes\mathbb 1+\mathbb 1\otimes Z$ 를 쓰고, 기저 순서 $(\uparrow\uparrow,\uparrow\downarrow,\downarrow\uparrow,\downarrow\downarrow)$ 에서 대각 원소의 뜻을 말하시오.

**풀이** $Z\otimes\mathbb 1=\mathrm{diag}(1,1,-1,-1)$, $\mathbb 1\otimes Z=\mathrm{diag}(1,-1,1,-1)$ 이므로 합은 $\mathrm{diag}(2,0,0,-2)$ 이다. 첫째 칸은 첫째 입자, 둘째 칸은 둘째 입자의 위·아래이므로, 대각 원소는 두 입자의 $z$ 성분(단위 $\hbar/2$)의 합이다. ⑦에서 $\hat S_z=\hat S_{1z}+\hat S_{2z}$ 가 이 행렬의 $\hbar/2$ 배이다.

### 디딤돌 3. 회전 틀에서의 시간 미분

고전역학 「비관성 기준틀」에서 각속도 $\boldsymbol\omega_f$ 로 도는 틀에서 본 벡터 $\mathbf A$ 의 변화율은

$$
\left(\frac{d\mathbf A}{dt}\right)_\text{관성}=\left(\frac{d\mathbf A}{dt}\right)_\text{회전}+\boldsymbol\omega_f\times\mathbf A
$$

였다. 이것을 세차 운동 $d\mathbf A/dt=\boldsymbol\omega_p\times\mathbf A$ 에 쓰면 회전 틀에서는 $(d\mathbf A/dt)_\text{회전}=(\boldsymbol\omega_p-\boldsymbol\omega_f)\times\mathbf A$ 이다. 세차와 **같은 각속도로 돌면** 벡터가 멈춰 보인다. ⑥에서 회전하는 자기장을 멈춰 세우는 데 이 생각을 양자역학판으로 쓴다.

#### 디딤 예제 3 — 회전 틀에서 본 세차

벡터 $\mathbf A$ 가 $\boldsymbol\omega_p=-5.0\ \mathrm{rad/s}\,\hat{\mathbf z}$ 로 세차한다. $\boldsymbol\omega_f=-4.0\ \mathrm{rad/s}\,\hat{\mathbf z}$ 로 도는 틀에서 $\mathbf A$ 는 어떻게 보이는가?

**풀이** $(d\mathbf A/dt)_\text{회전}=(-5.0+4.0)\hat{\mathbf z}\times\mathbf A=-1.0\,\hat{\mathbf z}\times\mathbf A$ 이다. 같은 방향으로 $1.0\ \mathrm{rad/s}$ 로 느리게 세차하는 것으로 보인다. 틀의 각속도가 세차 각속도에 가까울수록 남는 세차가 느려지고, 같아지면 멈춘다. 이 '남는 세차'가 ⑥의 어긋남 $\Delta$ 이다.

### 디딤돌 4. 사다리 계수 — $j=\tfrac12$ 과 $j=1$

「각운동량」에서 $\hat J_\pm=\hat J_x\pm i\hat J_y$, $\hat J_\pm\lvert j,m\rangle=\hbar\sqrt{(j\mp m)(j\pm m+1)}\,\lvert j,m\pm1\rangle$ 이었다(앞 단원의 꼴과 같은 식을 인수분해한 것). 이 단원에서 쓰는 값은 다음 표가 전부이다.

| $j$ | 계수가 0이 아닌 사다리 | 계수 |
|---|---|---|
| $\tfrac12$ | $\hat J_+\lvert\tfrac12,-\tfrac12\rangle$, $\hat J_-\lvert\tfrac12,\tfrac12\rangle$ | $\hbar$ |
| $1$ | $\hat J_\pm$ 로 $m=0\leftrightarrow\pm1$ | $\sqrt2\,\hbar$ |
| $\tfrac32$ | $m=\pm\tfrac32\leftrightarrow\pm\tfrac12$ / $m=\tfrac12\leftrightarrow-\tfrac12$ | $\sqrt3\,\hbar$ / $2\hbar$ |

#### 디딤 예제 4 — $\hat J_x$ 의 행렬 원소

$j=1$ 에서 $\langle1,1\vert\hat J_x\vert1,0\rangle$ 을 구하시오.

**풀이** $\hat J_x=\tfrac12(\hat J_++\hat J_-)$ 이고 $\hat J_+\lvert1,0\rangle=\sqrt2\hbar\lvert1,1\rangle$, $\hat J_-\lvert1,0\rangle=\sqrt2\hbar\lvert1,-1\rangle$ 이므로 $\langle1,1\vert\hat J_x\vert1,0\rangle=\hbar/\sqrt2$. 「각운동량」의 $j=1$ 행렬에서 본 값과 같다. ③에서 같은 방법을 $j=\tfrac12$ 에 쓴다.

---

## STEP 3. 📘 핵심 개념
