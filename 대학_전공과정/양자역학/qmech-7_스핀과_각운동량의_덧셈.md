# 양자역학 7. 스핀과 각운동량의 덧셈 — 두 갈래로 갈라지는 빔에서 라비 진동과 클렙슈–고르단 계수까지
<!-- prev: qmech-6, qmech-5, pchem-8, pchem-10, umath-5 -->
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
| 물리화학 10 「분자 분광학」 '핵자기 공명의 원리', 'ESR 개관' | 제이만 준위, $\nu_\mathrm{L}=\gamma B_0/2\pi$, 펄스 NMR과 $T_1$·$T_2$, $h\nu=g\mu_BB_0$ | 펄스가 스핀을 '기울이는' 과정을 슈뢰딩거 방정식으로 정확히 풀어 라비 진동과 펄스 각을 얻는다 |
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

**Q1.** $\hbar\sqrt{\tfrac34-(-\tfrac12)(\tfrac12)}=\hbar$ 이므로 $\hat J_+\lvert\tfrac12,-\tfrac12\rangle=\hbar\lvert\tfrac12,\tfrac12\rangle$. 꼭대기에서는 $\tfrac34-\tfrac12\cdot\tfrac32=0$ 이므로 $\hat J_+\lvert\tfrac12,\tfrac12\rangle=0$. ②에서 이것으로 $\hat S_x$, $\hat S_y$ 행렬을 만든다.

**Q2.** 고유값 $\pm1$, 고유벡터 $(1,1)/\sqrt2$ 와 $(1,-1)/\sqrt2$. ②에서 이것이 $\hat S_x$ 의 고유 상태가 된다.

**Q3.** $2.675\times10^8\times3.0/2\pi=1.277\times10^8\ \mathrm{Hz}=127.7\ \mathrm{MHz}$. ⑥의 예제에서 이 장치를 쓴다.

**Q4.** $J=\tfrac32,\tfrac12$. 상태 수 $4+2=6=3\times2$. ⑧에서 이 여섯 상태를 실제로 만든다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 2×2 에르미트 행렬 — 대각화와 지수 함수

양자역학 3 디딤돌 2·3에서 2×2 에르미트 행렬을 평균과 반차이로 대각화하고, 제곱이 단위 행렬인 행렬 $M$ 에 대해 $e^{i\alpha M}=\cos\alpha\,\hat 1+i\sin\alpha\,M$ 을 얻었다. 이 단원의 계산은 거의 모두 이 두 가지이다. 고유값은 대각합 $\mathrm{tr}$ 과 행렬식 $\det$ 만으로 정해진다: $\lambda^2-(\mathrm{tr})\lambda+\det=0$. 대각합이 0인 에르미트 행렬이면 고유값은 $\pm\sqrt{-\det}$ 이다.

#### 디딤 예제 1 — 대각합이 0인 행렬의 지수 함수

$K=\begin{pmatrix}3&4\\4&-3\end{pmatrix}$ 에 대해 $K^2$ 을 계산하고 $e^{-i\alpha K}$ 를 구하시오.

**풀이** $K^2=\begin{pmatrix}25&0\\0&25\end{pmatrix}=25\,\hat 1$ 이다. $M=K/5$ 로 두면 $M^2=\hat 1$ 이므로 $e^{-i\alpha K}=e^{-i(5\alpha)M}=\cos5\alpha\,\hat 1-i\sin5\alpha\,K/5$ 이다. 대각합이 0인 2×2 행렬은 늘 제곱이 단위 행렬의 몇 배가 된다(케일리–해밀턴 정리: $K^2-(\mathrm{tr}K)K+(\det K)\hat 1=0$). ③에서 $\hat{\mathbf n}\cdot\boldsymbol\sigma$ 가 바로 이런 행렬이다.

### 디딤돌 2. 곱 공간과 크로네커 곱

계가 둘이면 상태 공간은 두 공간의 **곱 공간**(tensor product space)이다. 첫째 계의 기저 $\lvert a_i\rangle$ 와 둘째 계의 기저 $\lvert b_k\rangle$ 에서 곱 상태 $\lvert a_i\rangle\otimes\lvert b_k\rangle$ (줄여서 $\lvert a_ib_k\rangle$)가 곱 공간의 기저가 되고, 차원은 두 차원의 곱이다. 한쪽 계에만 작용하는 연산자는 다른 쪽에 단위 연산자를 붙여 $\hat A\otimes\hat 1$ 로 쓴다. 행렬로는 **크로네커 곱**이다.

$$
A\otimes B=\begin{pmatrix}a_{11}B&a_{12}B\\a_{21}B&a_{22}B\end{pmatrix}
$$

곱 상태의 성분도 같은 규칙이다: $(u_1,u_2)\otimes(v_1,v_2)=(u_1v_1,\ u_1v_2,\ u_2v_1,\ u_2v_2)$. 성질 $(A\otimes B)(C\otimes D)=AC\otimes BD$ 덕분에 서로 다른 계에 작용하는 연산자는 언제나 교환한다.

#### 디딤 예제 2 — 4×4 행렬 만들기

$Z=\mathrm{diag}(1,-1)$, $\hat 1=\mathrm{diag}(1,1)$ 일 때 $Z\otimes\hat 1+\hat 1\otimes Z$ 를 쓰고, 기저 순서 $(\uparrow\uparrow,\uparrow\downarrow,\downarrow\uparrow,\downarrow\downarrow)$ 에서 대각 원소의 뜻을 말하시오.

**풀이** $Z\otimes\hat 1=\mathrm{diag}(1,1,-1,-1)$, $\hat 1\otimes Z=\mathrm{diag}(1,-1,1,-1)$ 이므로 합은 $\mathrm{diag}(2,0,0,-2)$ 이다. 첫째 칸은 첫째 입자, 둘째 칸은 둘째 입자의 위·아래이므로, 대각 원소는 두 입자의 $z$ 성분(단위 $\hbar/2$)의 합이다. ⑦에서 $\hat S_z=\hat S_{1z}+\hat S_{2z}$ 가 이 행렬의 $\hbar/2$ 배이다.

### 디딤돌 3. 회전 틀에서의 시간 미분

고전역학 「비관성 기준틀」에서 각속도 $\boldsymbol\omega_f$ 로 도는 틀에서 본 벡터 $\mathbf A$ 의 변화율은

$$
\begin{aligned}
\left(\frac{d\mathbf A}{dt}\right)_\text{관성}&=\left(\frac{d\mathbf A}{dt}\right)_\text{회전}\\
&\quad+\boldsymbol\omega_f\times\mathbf A
\end{aligned}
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

**풀이** $\hat J_x=\tfrac12(\hat J_++\hat J_-)$ 이고 $\hat J_+\lvert1,0\rangle=\sqrt2\hbar\lvert1,1\rangle$, $\hat J_-\lvert1,0\rangle=\sqrt2\hbar\lvert1,-1\rangle$ 이므로 $\langle1,1\vert\hat J_x\vert1,0\rangle=\hbar/\sqrt2$. 「각운동량」의 $j=1$ 행렬에서 본 값과 같다. ②에서 같은 방법을 $j=\tfrac12$ 에 쓴다.

---

## STEP 3. 📘 핵심 개념

### ① 슈테른–게를라흐 실험과 스핀 1/2

물리화학 8 '스핀과 슈테른–게를라흐 실험'에서 은 원자 빔의 두 갈래와 그 해석($s=\tfrac12$)을 보았다. 여기서는 장치 속에서 원자가 받는 힘을 양자역학으로 유도하고, "두 갈래"라는 관측이 상태 공간에 대해 무엇을 말하는지 정확히 읽는다.

#### 장치 속의 해밀토니안과 힘

자기 모멘트 $\hat{\boldsymbol\mu}$ 를 가진 중성 원자가 자기장 $\mathbf B(\mathbf r)$ 속에 있으면 해밀토니안은 $\hat H=\hat{\mathbf p}^2/2m-\hat{\boldsymbol\mu}\cdot\mathbf B(\hat{\mathbf r})$ 이다(전자기학 5의 $U=-\mathbf m\cdot\mathbf B$ 를 연산자로 옮긴 것). 날 모양 자석 사이의 장을 빔이 지나는 곳 근처에서 1차까지 쓰자. 가운데에서 $\mathbf B\approx B_0\hat{\mathbf z}$ 이고 세기가 $z$ 방향으로 기울기 $G=\partial B_z/\partial z$ 를 가진다. $\nabla\cdot\mathbf B=0$ 이므로 다른 성분도 반드시 생긴다. 가장 간단한 꼴은

$$
\mathbf B\approx -Gx\,\hat{\mathbf x}+(B_0+Gz)\,\hat{\mathbf z}
$$

이다. 양자역학 1 '에렌페스트 정리'처럼 운동량의 기댓값은 $d\langle\hat{\mathbf p}\rangle/dt=\langle\nabla(\hat{\boldsymbol\mu}\cdot\mathbf B)\rangle$ 를 따른다. 성분으로 쓰면

$$
\begin{aligned}
\frac{d\langle\hat p_z\rangle}{dt}&=G\langle\hat\mu_z\rangle\\
\frac{d\langle\hat p_x\rangle}{dt}&=-G\langle\hat\mu_x\rangle
\end{aligned}
$$

이다. 둘째 식이 문제처럼 보이지만, 큰 $B_0$ 속에서 $\hat\mu_x$ 는 ⑤의 라모어 세차로 초당 $10^{10}$ 번 가까이 부호를 바꾸므로 평균이 0이 된다. 통과 시간($10^{-4}$ s 정도) 동안 남는 힘은 $z$ 성분 $G\hat\mu_z$ 뿐이다. 그래서 장치는 $\hat\mu_z$, 곧 $\hat S_z$ 를 잰다.

#### 두 갈래가 말하는 것

$\hat{\boldsymbol\mu}=\gamma\hat{\mathbf S}$ 이므로 힘은 $G\gamma\hat S_z$ 이고, $\hat S_z$ 의 고유값 $m_s\hbar$ 마다 서로 다른 힘을 받는다. 자국이 정확히 두 개라는 것은 $\hat S_z$ 의 고유값이 둘, 곧 $2s+1=2$ 라는 뜻이다. 「각운동량」의 사다리에서 이 조건은 $s=\tfrac12$, $m_s=\pm\tfrac12$ 를 고른다.

$$
\begin{aligned}
\hat S^2\chi_\pm&=\tfrac34\hbar^2\chi_\pm\\
\hat S_z\lvert\uparrow\rangle&=+\tfrac{\hbar}{2}\lvert\uparrow\rangle\\
\hat S_z\lvert\downarrow\rangle&=-\tfrac{\hbar}{2}\lvert\downarrow\rangle
\end{aligned}
$$

더 중요한 결론은 **스핀의 상태 공간이 2차원**이라는 것이다. 어떤 스핀 상태든 $\lvert\chi\rangle=a\lvert\uparrow\rangle+b\lvert\downarrow\rangle$ ($\lvert a\rvert^2+\lvert b\rvert^2=1$)로 쓰인다. 원자 전체의 상태는 공간 부분과 스핀 부분의 곱 공간(디딤돌 2)에 있고, 장치에 들어가기 전의 곱 상태 $\psi_0(\mathbf r)\lvert\chi\rangle$ 은 장치를 지나며

$$
\begin{aligned}
&a\,\psi_\text{위}(\mathbf r,t)\lvert\uparrow\rangle\\
&+b\,\psi_\text{아래}(\mathbf r,t)\lvert\downarrow\rangle
\end{aligned}
$$

로 바뀐다. $\psi_\text{위}$ 는 위로, $\psi_\text{아래}$ 는 아래로 휘는 파동 묶음이다. 스핀과 위치가 짝지어졌으므로, 검출판의 **위치**를 보는 것이 곧 $\hat S_z$ 를 재는 것이다. 위쪽 자국에 맞을 확률은 $\lvert a\rvert^2$ 이다(양자역학 3의 보른 규칙). 장치 자체는 아무것도 '고르지' 않는다. 스핀과 위치를 짝짓는 유니터리 시간 변화일 뿐이고, 측정은 검출판에서 일어난다. ④에서 이 사실이 결정적이 된다.

#### 자기 회전 비율과 $g$ 인자

자기 모멘트와 각운동량의 비 $\gamma$ 를 **자기 회전 비율**(gyromagnetic ratio)이라 한다. 전하 $q$, 질량 $m$ 인 입자에 대해 $\gamma=gq/2m$ 으로 쓰고 $g$ 를 **$g$ 인자**라 한다. 궤도 운동은 $g=1$ 이다(물리화학 8, 전자기학 4). 이 단원에서 쓰는 값은 다음과 같다.

| 입자 | $g$ | $\gamma$ ($\mathrm{rad\,s^{-1}\,T^{-1}}$) | $\gamma/2\pi$ | 부호의 뜻 |
|---|---|---|---|---|
| 전자 | $g_e=2.0023$ | $-1.761\times10^{11}$ | $-28.02\ \mathrm{GHz/T}$ | $\boldsymbol\mu$ 가 $\mathbf S$ 와 반대 |
| 양성자 | $5.586$ | $+2.675\times10^8$ | $+42.58\ \mathrm{MHz/T}$ | 나란함 |
| 중성자 | $-3.826$ | $-1.832\times10^8$ | $-29.16\ \mathrm{MHz/T}$ | 반대(전하가 0인데도 모멘트가 있다) |

전자는 $q=-e$ 이므로 $\gamma_e=-g_ee/2m_e=-g_e\mu_B/\hbar<0$ 이다. 위 스핀 전자의 $\mu_z=\gamma_e\hbar/2=-\tfrac{g_e}{2}\mu_B\approx-\mu_B$ 로 아래를 향한다. 그래서 $\lvert\uparrow\rangle$ 전자는 자기장이 **약해지는** 쪽으로 밀린다. 양성자와 중성자의 $g$ 는 핵자의 $g$ 를 $q=+e$, $m=m_p$ 에 대해 정의한 값(핵 마그네톤 기준)이며, 중성자가 0이 아닌 모멘트를 가진다는 것은 중성자에 내부 구조(쿼크)가 있다는 증거이다.

<!-- 그림 요청: 슈테른–게를라흐 장치의 단면과 빔 경로. 왼쪽에 오븐과 두 개의 좁은 슬릿(빔은 +y 방향으로 진행), 가운데에 날 모양(뾰족한 위쪽 극, 홈이 파인 아래쪽 극) 자석의 xz 단면(빔 방향에서 본 단면)을 별도 칸으로 그리고 장선이 위쪽 날 근처에 몰려 B 가 위로 갈수록 세지는 모양(∂B_z/∂z > 0)을 표시. 옆에서 본 그림(yz 평면)에서 빔이 자석을 지나며 위·아래 두 갈래로 휘어 검출판에 두 자국을 남기는 모습. 위쪽 자국에 "μ_z > 0", 아래쪽에 "μ_z < 0" 이름표. 좌표축 x(종이 밖으로), y(빔 방향), z(위)를 표시. -->

#### 예제 1 — 수소 원자 빔의 갈라짐

바닥 상태 수소 원자(궤도 각운동량 0, 질량 $1.674\times10^{-27}\ \mathrm{kg}$)가 속력 $2.0\ \mathrm{km/s}$ 로 길이 $10\ \mathrm{cm}$, 기울기 $G=100\ \mathrm{T/m}$ 인 자석을 지난 뒤 $50\ \mathrm{cm}$ 를 더 날아 검출판에 닿는다. 원자의 자기 모멘트는 전자 스핀의 것($\lvert\mu_z\rvert=\tfrac{g_e}{2}\mu_B$)으로 본다. (1) 원자가 받는 힘과 가속도, (2) 검출판에서 두 자국 사이의 거리, (3) 같은 시간 동안 중력에 의한 낙하를 구하시오.

**풀이**
(1) $F=\tfrac{g_e}{2}\mu_BG=1.0012\times9.274\times10^{-24}\times100=9.28\times10^{-22}\ \mathrm{N}$, $a=F/m=5.55\times10^5\ \mathrm{m/s^2}$.
(2) 자석 통과 시간 $t_1=0.10/2.0\times10^3=5.0\times10^{-5}\ \mathrm{s}$. 자석 끝에서 $z_1=\tfrac12at_1^2=0.69\ \mathrm{mm}$, 세로 속도 $v_z=at_1=27.7\ \mathrm{m/s}$. 남은 비행 시간 $0.50/2.0\times10^3=2.5\times10^{-4}\ \mathrm{s}$ 동안 $27.7\times2.5\times10^{-4}=6.93\ \mathrm{mm}$ 더 벌어진다. 한 빔의 휨은 $7.6\ \mathrm{mm}$, 두 자국 사이는 $15\ \mathrm{mm}$ 이다.
(3) 전체 비행 시간 $3.0\times10^{-4}\ \mathrm{s}$ 에서 $\tfrac12gt^2=4.4\times10^{-7}\ \mathrm{m}$. 자기력에 의한 휨($7.6\ \mathrm{mm}$)의 $10^{-4}$ 배에도 못 미쳐 무시할 수 있다.

**점검** 차원: $\mathrm{J/T}\times\mathrm{T/m}=\mathrm{N}$. 수소는 은(물리화학 8의 예)보다 약 100배 가벼워 같은 힘에서 훨씬 크게 휜다. 두 자국의 거리는 $\mu_BG$ 에 비례하고 속력의 제곱에 반비례하므로, 빔이 뜨거울수록(빠를수록) 갈라짐이 작다. 실제 빔은 속력 분포 때문에 자국이 번지는데, 그래도 두 자국 사이에 원자가 오지 않는다는 것이 핵심이다.

> [!TIP]
> 💡 **왜 자유 전자로는 하지 않나** — 전자 자체를 장치에 넣으면 같은 장에서 로런츠 힘 $evB$ 가 스핀의 힘 $\mu_BG$ 보다 천만 배 이상 크고(속력 $10^5\ \mathrm{m/s}$ 에서 약 $10^7$ 배, 빠를수록 더 크다), 빔의 폭과 장의 불균일이 만드는 로런츠 힘의 퍼짐이 스핀에 의한 갈라짐을 덮는다(문제 10). 그래서 전하가 0이고 홑전자를 하나 가진 원자(은, 수소, 칼륨)를 쓴다. 안쪽 전자들은 스핀과 궤도 각운동량이 모두 짝을 이루어 0이므로, 원자의 모멘트가 홑전자의 스핀 모멘트 하나와 같다.

#### ✔ 바로 확인

1. (O/X) 슈테른–게를라흐 장치에서 원자를 휘게 하는 것은 자기장의 크기가 아니라 기울기이다.
2. 빈칸: 장치가 재는 것은 장의 방향 성분 $\hat S_z$ 이고, 가로 성분 $\hat\mu_x$ 가 주는 힘은 빠른 (    ) 때문에 평균이 0이 된다.
3. 위 스핀($m_s=+\tfrac12$) 전자의 자기 모멘트 $z$ 성분은 양수인가 음수인가?
4. 예제 1에서 원자의 속력을 절반으로 줄이면 두 자국 사이 거리는 몇 배가 되는가?

<details>
<summary>정답</summary>

1. O — 균일한 장은 토크만 주고 알짜 힘을 주지 않는다.
2. 라모어 세차 — $\hat\mu_x$ 가 $\lvert\omega_0\rvert$ 로 부호를 바꾼다.
3. 음수 — $\gamma_e<0$ 이므로 $\mu_z=\gamma_e\hbar/2\approx-\mu_B$.
4. 4배 — 모든 비행 시간이 2배가 되고 휨은 시간의 제곱에 비례한다.

</details>

### ② 파울리 행렬과 스피너

#### 사다리 연산자에서 행렬로

기저를 $\chi_+=\lvert\uparrow\rangle=\begin{pmatrix}1\\0\end{pmatrix}$, $\chi_-=\lvert\downarrow\rangle=\begin{pmatrix}0\\1\end{pmatrix}$ 로 잡으면 $\hat S_z=\tfrac{\hbar}{2}\mathrm{diag}(1,-1)$ 이다. $\hat S_x$, $\hat S_y$ 는 사다리 연산자로 만든다. 디딤돌 4에서 0이 아닌 사다리는 $\hat S_+\lvert\downarrow\rangle=\hbar\lvert\uparrow\rangle$, $\hat S_-\lvert\uparrow\rangle=\hbar\lvert\downarrow\rangle$ 둘뿐이므로

$$
\begin{aligned}
\hat S_+&=\hbar\begin{pmatrix}0&1\\0&0\end{pmatrix}\\
\hat S_-&=\hbar\begin{pmatrix}0&0\\1&0\end{pmatrix}
\end{aligned}
$$

이다. $\hat S_x=\tfrac12(\hat S_++\hat S_-)$, $\hat S_y=\tfrac{1}{2i}(\hat S_+-\hat S_-)$ 에서 $\hat{\mathbf S}=\tfrac{\hbar}{2}\boldsymbol\sigma$ 이고 **파울리 행렬**(Pauli matrices)은

$$
\begin{aligned}
&\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}\\
&\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}
\end{aligned}
$$

이다. 두 성분 열벡터 $\chi=\begin{pmatrix}a\\b\end{pmatrix}$ 를 **스피너**(spinor)라 한다. 「각운동량」의 $j=1$ 행렬을 만든 것과 똑같은 방법이며, 결과가 2×2 라는 것만 다르다. 양자역학 3에서 이중 우물의 2준위 관측량으로 쓴 $\hat\tau_x$, $\hat\tau_y$, $\hat\tau_z$ 가 바로 이 세 행렬이다. 그때는 '어느 우물인가'를 재는 관측량이었고, 여기서는 스핀 성분을 $\hbar/2$ 단위로 잰 것이다.

#### 파울리 행렬의 대수

세 행렬은 다음 성질을 가진다. 모두 직접 곱해 확인할 수 있다.

| 성질 | 식 | 뜻 |
|---|---|---|
| 제곱 | $\sigma_x^2=\sigma_y^2=\sigma_z^2=\hat 1$ | 고유값은 $\pm1$, 어느 성분을 재도 $\pm\hbar/2$ |
| 곱 | $\sigma_x\sigma_y=i\sigma_z$ (순환) | $\sigma_x\sigma_y\sigma_z=i\,\hat 1$ |
| 반교환 | $\sigma_i\sigma_j+\sigma_j\sigma_i=2\delta_{ij}\hat 1$ | 서로 다른 두 행렬은 반교환한다 |
| 교환자 | $[\sigma_i,\sigma_j]=2i\epsilon_{ijk}\sigma_k$ | $[\hat S_x,\hat S_y]=i\hbar\hat S_z$ 와 같다 |
| 대각합 | $\mathrm{tr}\,\sigma_i=0$, $\mathrm{tr}(\sigma_i\sigma_j)=2\delta_{ij}$ | 성분을 뽑아내는 도구 |

곱과 반교환을 하나로 묶으면 $\sigma_i\sigma_j=\delta_{ij}\hat 1+i\epsilon_{ijk}\sigma_k$ 이다. 여기에 실수 벡터 $\mathbf a$, $\mathbf b$ 의 성분을 곱해 더하면 매우 쓸모 있는 항등식이 나온다.

$$
\begin{aligned}
(\mathbf a\cdot\boldsymbol\sigma)(\mathbf b\cdot\boldsymbol\sigma)&=(\mathbf a\cdot\mathbf b)\,\hat 1\\
&\quad+i\,(\mathbf a\times\mathbf b)\cdot\boldsymbol\sigma
\end{aligned}
$$

$\mathbf a=\mathbf b$ 로 놓으면 $(\mathbf a\cdot\boldsymbol\sigma)^2=\lvert\mathbf a\rvert^2\hat 1$ 이다. 또 $\hat S^2=\tfrac{\hbar^2}{4}(\sigma_x^2+\sigma_y^2+\sigma_z^2)=\tfrac34\hbar^2\hat 1$ 로, 어떤 스피너든 $\hat S^2$ 의 고유 상태이다.

#### 모든 2×2 에르미트 행렬은 $a_0+\mathbf a\cdot\boldsymbol\sigma$

$\hat 1$ 과 세 파울리 행렬은 2×2 에르미트 행렬 공간(실수 차원 4)의 기저이다. 어떤 에르미트 행렬 $M$ 이든

$$
\begin{aligned}
M&=a_0\hat 1+\mathbf a\cdot\boldsymbol\sigma\\
a_0&=\tfrac12\mathrm{tr}M,\quad a_i=\tfrac12\mathrm{tr}(M\sigma_i)
\end{aligned}
$$

로 쓰이고, 고유값은 $a_0\pm\lvert\mathbf a\rvert$ 이다. 이것은 강력한 결론이다. **어떤 2준위계의 해밀토니안도 '가상의 자기장 속 스핀'과 같다.** 양자역학 3의 암모니아 분자도, 이 단원의 자기 공명도, 「시간 의존 섭동 이론과 빛–물질 상호작용」의 2준위 원자도 모두 $\hat H=a_0+\mathbf a\cdot\boldsymbol\sigma$ 이고, 벡터 $\mathbf a$ 가 가상의 장 역할을 한다.

#### 예제 2 — 파울리 분해로 고유값과 고유 방향 구하기

$M=\begin{pmatrix}1&1-i\\1+i&-1\end{pmatrix}$ 를 $a_0+\mathbf a\cdot\boldsymbol\sigma$ 로 분해해 고유값을 구하고, $M$ 과 $\sigma_z$ 의 교환자를 파울리 대수로 계산하시오.

**풀이** $a_0=\tfrac12\mathrm{tr}M=0$. 비대각 원소 $a_x-ia_y=1-i$ 에서 $a_x=1$, $a_y=1$, 대각 원소에서 $a_z=1$. 따라서 $M=\sigma_x+\sigma_y+\sigma_z=\mathbf a\cdot\boldsymbol\sigma$, $\mathbf a=(1,1,1)$ 이고 고유값은 $\pm\lvert\mathbf a\rvert=\pm\sqrt3$ 이다. 교환자는 $[\sigma_x,\sigma_z]=-2i\sigma_y$, $[\sigma_y,\sigma_z]=2i\sigma_x$ 이므로 $[M,\sigma_z]=2i(\sigma_x-\sigma_y)$.

**점검** $\det M=-1-(1-i)(1+i)=-3$ 이고 대각합 0이므로 고유값 $\pm\sqrt3$ 이 디딤돌 1의 방법과 맞는다. $M/\sqrt3$ 은 ③의 $\hat{\mathbf n}\cdot\boldsymbol\sigma$ ($\hat{\mathbf n}=(1,1,1)/\sqrt3$)이므로, $M$ 의 고유 상태는 정육면체의 대각선 방향으로 위·아래인 스핀이다.

#### ✔ 바로 확인

1. $\sigma_y\sigma_z$ 를 다른 파울리 행렬 하나로 쓰시오.
2. (O/X) $\sigma_x$ 와 $\sigma_y$ 는 교환하지 않지만 $\sigma_x^2$ 과 $\sigma_y^2$ 은 교환한다.
3. 행렬 $\begin{pmatrix}2&3\\3&-2\end{pmatrix}$ 의 고유값은?

<details>
<summary>정답</summary>

1. $i\sigma_x$
2. O — 둘 다 단위 행렬이다.
3. $\pm\sqrt{13}$ — $\mathbf a=(3,0,2)$.

</details>

### ③ 임의 방향의 스핀 측정 — 블로흐 구

#### $\hat{\mathbf n}$ 방향의 고유 스피너

장치를 돌려 단위 벡터 $\hat{\mathbf n}=(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta)$ 방향의 성분 $\hat S_n=\hat{\mathbf n}\cdot\hat{\mathbf S}$ 를 잰다고 하자. 행렬은

$$
\hat S_n=\frac{\hbar}{2}\begin{pmatrix}\cos\theta&\sin\theta\,e^{-i\phi}\\ \sin\theta\,e^{i\phi}&-\cos\theta\end{pmatrix}
$$

이다. ②의 항등식에서 $(\hat{\mathbf n}\cdot\boldsymbol\sigma)^2=\hat 1$ 이므로 고유값은 어느 방향이든 $\pm\hbar/2$ 이다. 고유값 $+\hbar/2$ 의 방정식 첫 줄 $(\cos\theta-1)a+\sin\theta\,e^{-i\phi}b=0$ 에 반각 공식 $1-\cos\theta=2\sin^2\tfrac\theta2$, $\sin\theta=2\sin\tfrac\theta2\cos\tfrac\theta2$ 를 넣으면 $b/a=e^{i\phi}\tan\tfrac\theta2$ 이다.

$$
\begin{aligned}
\chi_+^{(n)}&=\begin{pmatrix}\cos\frac\theta2\\ e^{i\phi}\sin\frac\theta2\end{pmatrix}\\
\chi_-^{(n)}&=\begin{pmatrix}\sin\frac\theta2\\ -e^{i\phi}\cos\frac\theta2\end{pmatrix}
\end{aligned}
$$

$\theta=\pi/2$, $\phi=0$ 이면 $\hat S_x$ 의 고유 상태 $\chi_\pm^{(x)}=(1,\pm1)/\sqrt2$, $\phi=\pi/2$ 이면 $\hat S_y$ 의 고유 상태 $\chi_\pm^{(y)}=(1,\pm i)/\sqrt2$ 이다. 각도가 모두 **반각** $\theta/2$ 로 들어간다는 점을 기억하자. 위($\theta=0$)와 아래($\theta=\pi$)는 공간에서 $180°$ 떨어져 있지만 상태 공간에서는 직교, 곧 $90°$ 떨어져 있다.

#### 블로흐 구 — 모든 스피너는 어떤 방향을 가리킨다

거꾸로, 아무 스피너 $\chi=(a,b)$ 나 주어지면 전체 위상을 골라 $a$ 를 0 이상의 실수로 만들 수 있다. 그러면 $a=\cos\tfrac\theta2$, $b=e^{i\phi}\sin\tfrac\theta2$ 를 만족하는 $\theta\in[0,\pi]$, $\phi\in[0,2\pi)$ 가 언제나 하나 있다. 따라서 **모든 스핀 1/2 상태는 어떤 방향 $\hat{\mathbf n}$ 으로 '위'인 상태**이다. 단위 구면 위의 점 하나와 상태 하나가 짝지어지는데, 이 구를 **블로흐 구**(Bloch sphere)라 한다. 기댓값을 계산하면 그 방향이 그대로 나온다.

$$
\begin{aligned}
\langle\hat{\mathbf S}\rangle&=\frac{\hbar}{2}\,\hat{\mathbf n}\\
&=\frac{\hbar}{2}(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta)
\end{aligned}
$$

스핀 1의 상태는 이렇지 않다. 「각운동량」에서 본 $\lvert1,0\rangle$ 은 $\langle\hat{\mathbf J}\rangle=0$ 이어서 어느 방향으로도 '최대로 위'가 아니다. "모든 상태가 어떤 방향을 가리킨다"는 스핀 1/2 만의 성질이다.

두 방향 $\hat{\mathbf n}$, $\hat{\mathbf m}$ 사이의 각을 $\Theta$ 라 하면, $\hat{\mathbf n}$ 으로 위인 상태를 $\hat{\mathbf m}$ 장치로 잴 때 위가 나올 확률은

$$
\begin{aligned}
\lvert\langle\chi_+^{(m)}\vert\chi_+^{(n)}\rangle\rvert^2&=\frac{1+\hat{\mathbf m}\cdot\hat{\mathbf n}}{2}\\
&=\cos^2\frac\Theta2
\end{aligned}
$$

이다. 증명은 투영 연산자로 한 줄이다. $\lvert\chi_+^{(m)}\rangle\langle\chi_+^{(m)}\vert=\tfrac12(\hat 1+\hat{\mathbf m}\cdot\boldsymbol\sigma)$ (고유값 $+1$ 에서 1, $-1$ 에서 0이 되는 행렬)이므로 기댓값을 취하면 $\tfrac12(1+\hat{\mathbf m}\cdot\hat{\mathbf n})$ 이다.

<!-- 그림 요청: 블로흐 구. 반지름 1인 구에 x, y, z 축을 그리고 북극에 |↑⟩, 남극에 |↓⟩, +x 축 끝에 (|↑⟩+|↓⟩)/√2, +y 축 끝에 (|↑⟩+i|↓⟩)/√2 이름표. 구면 위 한 점 n̂ 을 극각 θ = 60°, 방위각 φ = 45° 에 찍고 원점에서의 화살표, θ 와 φ 각을 호로 표시, 옆에 "χ = (cos θ/2, e^{iφ} sin θ/2)" 를 적는다. 북극과 남극을 잇는 지름 옆에 "공간에서 180° → 상태 공간에서 직교" 메모. -->

#### 스피너의 회전과 $4\pi$ 주기

「각운동량」 '각운동량과 회전'에서 $\hat{\mathbf n}$ 축 둘레로 각 $\alpha$ 만큼 돌리는 연산자가 $e^{-i\alpha\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$ 이고, 반정수 각운동량은 $2\pi$ 회전에서 부호가 바뀐다는 것을 보았다. 스핀 1/2 에서는 디딤돌 1의 지름길로 이 연산자가 닫힌 꼴이 된다.

$$
\begin{aligned}
\hat U_{\hat{\mathbf n}}(\alpha)&=e^{-i\alpha\,\hat{\mathbf n}\cdot\boldsymbol\sigma/2}\\
&=\cos\frac\alpha2\,\hat 1-i\sin\frac\alpha2\,\hat{\mathbf n}\cdot\boldsymbol\sigma
\end{aligned}
$$

예를 들어 $y$ 축 둘레로 $\theta$ 만큼 돌리면 $\hat U_y(\theta)\chi_+=(\cos\tfrac\theta2,\ \sin\tfrac\theta2)$ 로, 북극의 스피너가 $xz$ 평면에서 $\theta$ 만큼 기운 방향의 고유 스피너가 된다. 그리고 $\alpha=2\pi$ 에서 $\hat U=-\hat 1$, $\alpha=4\pi$ 에서야 $\hat U=+\hat 1$ 이다. 전체 위상 $-1$ 은 혼자서는 관측되지 않지만, 돌린 빔과 돌리지 않은 빔을 **간섭**시키면 드러난다. ⑤의 라모어 세차가 바로 이 회전을 실제로 일으키는 방법이다.

#### 예제 3 — 스피너가 가리키는 방향과 측정 확률

$\chi=\dfrac{1}{\sqrt5}\begin{pmatrix}2\\ i\end{pmatrix}$ 이다. (1) 블로흐 구에서의 방향 $(\theta,\phi)$ 와 $\langle\hat{\mathbf S}\rangle$, (2) $\hat S_x$ 와 $\hat S_y$ 를 쟀을 때 $+\hbar/2$ 가 나올 확률을 구하시오.

**풀이**
(1) $a=2/\sqrt5$ 가 이미 양의 실수이므로 $\cos\tfrac\theta2=2/\sqrt5$, $e^{i\phi}\sin\tfrac\theta2=i/\sqrt5$ 에서 $\phi=90°$, $\theta=2\arccos(2/\sqrt5)=53.1°$. $\cos\theta=2\cos^2\tfrac\theta2-1=0.6$, $\sin\theta=0.8$ 이므로 $\langle\hat{\mathbf S}\rangle=\tfrac\hbar2(0,\ 0.8,\ 0.6)$.
(2) $\hat S_x$: $\hat{\mathbf m}=\hat{\mathbf x}$ 이므로 $\tfrac12(1+0)=0.50$. $\hat S_y$: $\tfrac12(1+0.8)=0.90$. 직접 계산으로 확인하면 $\lvert(1,-i)\chi/\sqrt2\rvert^2=\lvert2+1\rvert^2/10=0.90$.

**의미** 이 상태는 $yz$ 평면에서 $z$ 축으로부터 $53°$ 기운 방향으로 '위'이다. 그 방향에 장치를 맞추면 확률 1로 위가 나온다. 확률이 1이 아닌 측정은 장치 방향과 스핀 방향이 어긋난 만큼의 $\cos^2(\Theta/2)$ 이다.

#### 예제 4 — 중성자 스핀을 $2\pi$ 와 $4\pi$ 돌리는 자기장

속력 $2200\ \mathrm{m/s}$ 인 열중성자가 길이 $2.0\ \mathrm{cm}$ 의 균일한 자기장 구역을 지난다. 스핀이 장 둘레로 세차하는 각 $\alpha=\lvert\gamma_n\rvert BL/v$ (⑤에서 유도)가 $2\pi$ 와 $4\pi$ 가 되는 자기장을 구하시오. 중성자 간섭계의 한쪽 길에만 이 장을 걸면 무엇이 관측되겠는가?

**풀이** $B=\alpha v/(\lvert\gamma_n\rvert L)$. $\alpha=2\pi$: $B=2\pi\times2200/(1.832\times10^8\times0.020)=3.77\times10^{-3}\ \mathrm{T}=3.8\ \mathrm{mT}$. $\alpha=4\pi$: $7.5\ \mathrm{mT}$.
간섭계 출구의 세기는 두 길의 진폭의 상대 위상에 따라 $\cos^2$ 꼴로 변한다. 한쪽 스피너에 $\hat U(\alpha)$ 가 곱해지면 상대 위상이 $\alpha/2$ 만큼 바뀌므로, 장을 키우면 세기는 $\alpha$ 가 $4\pi$ 바뀔 때마다 한 번씩 되풀이된다. $3.8\ \mathrm{mT}$ 에서는 간섭 무늬가 반 주기 밀려(부호 $-1$) 밝은 곳과 어두운 곳이 뒤바뀐다.

**의미** 1975년 무렵 중성자 간섭계 실험에서 실제로 세기의 주기가 $2\pi$ 가 아니라 $4\pi$ 에 해당하는 장에서 되풀이되는 것이 확인되었다. "$360°$ 돌리면 제자리"는 스피너에게는 참이 아니다.

#### ✔ 바로 확인

1. $\hat S_x$ 로 위인 상태를 $\hat S_z$ 로 재면 위가 나올 확률은?
2. 빈칸: 블로흐 구에서 정반대인 두 점은 상태 공간에서 (    )한다.
3. (O/X) 스피너를 $z$ 축 둘레로 $2\pi$ 돌리면 처음과 똑같은 열벡터가 된다.

<details>
<summary>정답</summary>

1. $\tfrac12$ — $\Theta=90°$, $\cos^245°$.
2. 직교
3. X — $-1$ 배가 된다. $4\pi$ 돌려야 같아진다.

</details>

### ④ 연속 슈테른–게를라흐 장치 — 측정 가설을 몸으로 익히기

물리화학 8은 $z$ → $x$ → $z$ 연속 장치의 결과를 말로 소개했다. 이제 ①~③의 도구로 장치를 여러 가지로 이어 붙여 결과를 **계산**하고, 양자역학 3의 측정 가설(고유값, 보른 규칙, 측정 뒤의 투영)이 무엇을 뜻하는지 하나씩 확인한다. 장치 하나를 '분석기'라 부르고, 통로 하나를 막는 것을 "그 통로로 나온 원자를 버린다"고 이해하자. 들어가는 원자는 모두 $z$ 분석기의 위쪽 통로를 지난 것, 곧 $\lvert\uparrow\rangle$ 이다.

| 실험 | 배치 | 결과(처음 원자 수 대비) | 읽어 내는 것 |
|---|---|---|---|
| ㄱ | $z$ 분석기 | 위 1, 아래 0 | 측정 직후 같은 측정을 되풀이하면 같은 값(투영) |
| ㄴ | $x$ 분석기 | $+x$ 와 $-x$ 각 $\tfrac12$ | $\lvert\uparrow\rangle=(\chi_+^{(x)}+\chi_-^{(x)})/\sqrt2$ |
| ㄷ | $x$ 분석기($-x$ 막음) → $z$ 분석기 | 위 $\tfrac14$, 아래 $\tfrac14$ | $+x$ 로 투영된 뒤에는 $z$ 정보가 남지 않는다 |
| ㄹ | $x$ 분석기(두 통로를 막지 않고 다시 합침) → $z$ 분석기 | 위 1, 아래 0 | 아무것도 기록하지 않으면 측정이 아니다 |
| ㅁ | 실험 ㄹ에서 한 통로에 원자가 지났는지 기록하는 장치를 둠 | 위 $\tfrac12$, 아래 $\tfrac12$ | 경로 정보가 남으면 간섭이 사라진다 |

실험 ㄷ이 핵심이다. $+x$ 통로를 지난 원자의 상태는 측정 가설에 따라 $\chi_+^{(x)}$ 로 **투영**된다. 이 상태는 $z$ 로 반반이므로, 처음에 확실히 '위'였던 원자의 절반이 아래로 나온다. $x$ 를 재는 순간 $z$ 값이 지워진 것이다. $[\hat S_x,\hat S_z]\neq0$ 이라 두 값이 동시에 정해진 상태가 없기 때문이다.

실험 ㄹ은 더 미묘하다. ①에서 보았듯 분석기 자체는 스핀과 위치를 짝짓는 유니터리 변화일 뿐이다. 두 통로를 거꾸로 된 자석으로 정확히 다시 합치면 짝짓기가 풀려 처음 상태 $\lvert\uparrow\rangle=(\chi_+^{(x)}+\chi_-^{(x)})/\sqrt2$ 가 그대로 돌아오고, $z$ 분석기에서는 모두 위로 나온다. 두 통로의 진폭이 결맞게 더해진 것이다(양자역학 1의 이중 슬릿과 같은 구조). 실험 ㅁ처럼 어느 통로를 지났는지 기록이 남으면, 원자의 상태는 기록 장치의 상태와 짝지어져 두 진폭이 더 이상 간섭하지 않는다. 그러면 결과는 실험 ㄷ의 두 경우(막는 통로를 바꾼 것)를 확률로 더한 것과 같다. 이 원리가 뒤의 결어긋남과 측정 문제로 이어진다(「산란 이론과 양자역학의 기초 문제」).

<!-- 그림 요청: 연속 슈테른–게를라흐 실험 세 줄 도식. 분석기는 상자로 그리고 상자에 방향(Z, X)을 적고, 출구 두 개에 +, − 이름표. (가) Z 상자 + 출구 → X 상자: 두 출구로 각각 1/2. (나) Z+ → X 상자(− 출구를 검은 막대로 막음) → Z 상자: + 1/4, − 1/4. (다) Z+ → X 상자의 두 출구가 거꾸로 놓인 자석으로 다시 합쳐지는 '되돌림 장치'(점선 상자) → Z 상자: + 1, − 0. 각 화살표 위에 빔 세기(1, 1/2, 1/4)를 숫자로 적는다. -->

#### 분석기를 기울이면

분석기를 $z$ 축에서 각 $\Theta$ 만큼 기울이면, ③의 결과로 $\lvert\uparrow\rangle$ 이 위 통로로 나올 확률은 $\cos^2(\Theta/2)$ 이다. 이어지는 분석기는 각자 앞 분석기가 남긴 상태에서 다시 출발하므로 확률이 곱해진다. 양자역학 3의 편광 필터와 같은 구조이지만, 편광이 $\cos^2\Theta$ 인 데 비해 스핀은 $\cos^2(\Theta/2)$ 이다. 편광은 $\Theta=90°$ 에서 직교하지만 스핀은 $\Theta=180°$ 에서야 직교하기 때문이다.

#### 예제 5 — 기울인 분석기와 여러 단계로 뒤집기

(1) $\lvert\uparrow\rangle$ 원자를 $xz$ 평면에서 $z$ 축과 $60°$ 를 이루는 $\hat{\mathbf n}$ 분석기에 넣고 $+n$ 통로만 남긴 뒤 다시 $z$ 분석기에 넣는다. 처음 원자 가운데 $z$ 위와 $z$ 아래로 나오는 비율은? (2) $z$ 위 원자를 $z$ 아래로 '바꾸려' 한다. $z$ 축에서 $180°/N$, $2\times180°/N$, …, $180°$ 방향의 분석기 $N$ 개를 차례로 놓고 매번 $+$ 통로만 남길 때, 마지막에 남는 비율을 $N=1,2,6,100$ 에 대해 구하시오.

**풀이**
(1) 첫 분석기 통과 $\cos^230°=0.75$. 그다음 $+n$ 상태가 $z$ 위로 나올 확률은 다시 $\cos^230°=0.75$, 아래는 $\sin^230°=0.25$. 처음 대비 $z$ 위 $0.5625$, $z$ 아래 $0.1875$, 두 분석기에서 버려진 것이 $0.25$.
(2) 각 단계의 각도 차는 $180°/N$ 이므로 매번 $\cos^2(90°/N)$ 이고, 전체는 $[\cos^2(\pi/2N)]^N$. $N=1$: $\cos^290°=0$. $N=2$: $(0.5)^2=0.25$. $N=6$: $(\cos^215°)^6=0.660$. $N=100$: $0.976$.

**의미** (1)에서 처음에는 아래가 '전혀' 없었는데, 중간에 측정을 끼워 넣자 $0.19$ 가 아래로 나왔다. (2)에서는 분석기를 많이, 조금씩 기울여 놓을수록 손실 없이 스핀을 뒤집는다. $N\to\infty$ 에서 $[\cos^2(\pi/2N)]^N\approx1-\pi^2/4N\to1$ 이다. 측정을 아주 자주 하면 상태가 측정 방향을 '따라가게' 만들 수 있다. 이것은 반대로 측정을 자주 하면 변화를 멈출 수도 있다는 **양자 제논 효과**와 같은 수학이다. 같은 일을 측정 없이, 손실 없이 하는 방법이 ⑥의 $\pi$ 펄스이다.

<!-- 시뮬레이션 요청: 연속 슈테른–게를라흐 장치 실험실(2D). 조작: 분석기를 1~4개 줄지어 놓고 각 분석기의 방향을 블로흐 구의 각(θ, φ)으로 돌리는 다이얼, 각 출구를 '열기/막기/다시 합치기' 중에서 고르는 단추, 경로 기록 장치 켜기/끄기, 원자를 1개씩 또는 1000개씩 보내는 단추. 보여 줄 것: 원자가 한 개씩 지나가며 출구 계수기에 쌓이는 모습, 계수기 옆에 이론 확률(cos²(Θ/2)의 곱)과 실제 센 비율을 함께 표시, 각 분석기 뒤의 스핀 상태를 작은 블로흐 구 화살표로 표시(다시 합치기 상태에서는 원래 화살표가 되살아나고, 경로 기록을 켜면 화살표 대신 '섞인 상태' 표시). 예제 5의 N단계 뒤집기를 자동으로 배치하는 단추도 둔다. 이미 있는 mj-measurement-basis(편광 광자의 한 번 측정·무너짐과 세 편광자 실험)와 겹치지 않도록 초점은 스핀에만 있는 것에 둔다: (1) 두 통로를 되돌림 장치로 다시 합칠 때 처음 상태가 되살아나고 경로 기록을 켜면 간섭이 사라지는 대비(실험 ㄹ·ㅁ), (2) 분석기 각 Θ 에 대한 통과 확률 cos²(Θ/2) 곡선을 편광의 cos²Θ 와 겹쳐 보여 주는 작은 그래프(Θ = 180° 에서야 0), (3) N단계 뒤집기에서 N 을 늘릴 때 남는 비율 [cos²(π/2N)]^N 이 1 에 다가가는 그래프. -->

#### ✔ 바로 확인

1. (O/X) 실험 ㄷ에서 $z$ 아래로 나온 원자는 처음부터 $z$ 아래 성분을 몰래 가지고 있었다.
2. $\lvert\uparrow\rangle$ 원자가 $z$ 축과 $120°$ 기운 분석기의 $+$ 통로를 지날 확률은?
3. 빈칸: 실험 ㄹ에서 두 통로를 기록 없이 다시 합치면 $z$ 측정 결과는 (    ) 확률로 위이다.

<details>
<summary>정답</summary>

1. X — 처음 상태는 확실히 $\lvert\uparrow\rangle$ 이었다. $x$ 측정이 상태를 $\chi_+^{(x)}$ 로 바꾼 것이다.
2. $\cos^260°=\tfrac14$
3. 1 — 두 진폭이 간섭해 처음 상태가 되살아난다.

</details>

### ⑤ 자기장 속의 스핀 — 라모어 세차

#### 해밀토니안과 정확한 풀이

균일한 자기장 $\mathbf B=B_0\hat{\mathbf z}$ 속에서 공간 운동은 스핀과 상관없으므로 스핀 부분만 보면 된다.

$$
\begin{aligned}
\hat H&=-\hat{\boldsymbol\mu}\cdot\mathbf B=-\gamma B_0\hat S_z\\
&=-\frac{\hbar\omega_0}{2}\sigma_z,\qquad \omega_0\equiv\gamma B_0
\end{aligned}
$$

이 단원에서는 **라모어 진동수 $\omega_0=\gamma B_0$ 를 부호가 있는 양**으로 정한다. 양성자는 $\omega_0>0$, 전자와 중성자는 $\omega_0<0$ 이다. 에너지 준위는 $E_\pm=\mp\hbar\omega_0/2$ 이고 간격은 $\hbar\lvert\omega_0\rvert$ 이다. 물리화학 10의 제이만 갈라짐 $\Delta E=\gamma\hbar B_0$ 와 $h\nu=g\mu_BB_0$ 가 이것이다. $\hat H$ 가 대각 행렬이므로 시간 전개는 바로 적힌다.

$$
\begin{aligned}
\chi(t)&=\begin{pmatrix}\cos\frac\theta2\,e^{+i\omega_0t/2}\\ e^{i\phi_0}\sin\frac\theta2\,e^{-i\omega_0t/2}\end{pmatrix}\\
&=e^{i\omega_0t/2}\begin{pmatrix}\cos\frac\theta2\\ e^{i(\phi_0-\omega_0t)}\sin\frac\theta2\end{pmatrix}
\end{aligned}
$$

전체 위상을 떼어 내면 블로흐 구의 극각 $\theta$ 는 그대로이고 방위각만 $\phi(t)=\phi_0-\omega_0t$ 로 변한다. 곧

$$
\begin{aligned}
\langle\hat S_x\rangle&=\tfrac\hbar2\sin\theta\cos(\phi_0-\omega_0t)\\
\langle\hat S_y\rangle&=\tfrac\hbar2\sin\theta\sin(\phi_0-\omega_0t)\\
\langle\hat S_z\rangle&=\tfrac\hbar2\cos\theta
\end{aligned}
$$

이다. 스핀은 장과의 각을 유지한 채 $z$ 축 둘레를 각속도 $-\omega_0\hat{\mathbf z}=-\gamma\mathbf B$ 로 돈다. 이것이 **라모어 세차**(Larmor precession)이다. 방향을 정리하면, $+z$ 쪽에서 내려다볼 때 $\gamma>0$ 인 양성자는 **시계 방향**, $\gamma<0$ 인 전자는 **시계 반대 방향**으로 세차한다. 세차 각속도의 크기 $\lvert\omega_0\rvert$ 는 처음 기울기 $\theta$ 와 상관없고, 에너지 간격을 $\hbar$ 로 나눈 것과 같다.

<!-- 그림 요청: 블로흐 구 위의 라모어 세차. z 축 방향으로 B₀ 화살표, 구 안에 원점에서 극각 θ = 40° 로 기운 ⟨S⟩ 화살표와 그 끝이 그리는 위도선(원뿔)을 점선으로. 왼쪽 칸은 양성자(γ > 0): +z 에서 내려다볼 때 시계 방향 화살표와 "ω = −γB₀ ẑ", 오른쪽 칸은 전자(γ < 0): 시계 반대 방향 화살표. 두 칸 모두 "θ 는 그대로, φ(t) = φ₀ − ω₀t" 를 적는다. -->

#### 하이젠베르크 묘사로 본 같은 결과

양자역학 3의 하이젠베르크 운동 방정식 $d\hat S_i/dt=[\hat S_i,\hat H]/i\hbar$ 에 $\hat H=-\gamma\mathbf B\cdot\hat{\mathbf S}$ 와 $[\hat S_i,\hat S_j]=i\hbar\epsilon_{ijk}\hat S_k$ 를 넣으면 $\mathbf B$ 가 시간에 따라 변해도 성립하는 식을 얻는다.

$$
\frac{d\hat{\mathbf S}}{dt}=\gamma\,\hat{\mathbf S}\times\mathbf B
\quad\Longrightarrow\quad
\frac{d\langle\hat{\mathbf S}\rangle}{dt}=\langle\hat{\boldsymbol\mu}\rangle\times\mathbf B
$$

전자기학 5의 고전적 식 $d\mathbf L/dt=\mathbf m\times\mathbf B$ 와 **똑같다.** 해밀토니안이 스핀 연산자의 1차식이므로 기댓값이 고전 운동 방정식을 정확히 따른다(양자역학 1의 에렌페스트 정리에서 힘이 위치의 1차식일 때와 같은 사정). 이 사실 덕분에 자기 공명은 '기댓값 벡터의 고전적 회전'으로 그려도 틀리지 않는다. 다만 개별 측정값은 언제나 $\pm\hbar/2$ 이다.

#### 예제 6 — 전자 스핀의 세차

$\chi(0)=\chi_+^{(x)}$ 인 전자가 $B_0=0.20\ \mathrm{T}$ ($+z$ 방향) 속에 있다. (1) 세차 진동수와 주기, (2) $\langle\hat S_y\rangle(t)$ 의 꼴과 처음 $\tfrac14$ 주기 동안 그 부호, (3) $\hat S_x$ 를 쟀을 때 $+\hbar/2$ 가 나올 확률 $P_{+x}(t)$ 를 구하시오.

**풀이**
(1) $\omega_0=\gamma_eB_0=-1.761\times10^{11}\times0.20=-3.52\times10^{10}\ \mathrm{rad/s}$, $\lvert\omega_0\rvert/2\pi=5.60\ \mathrm{GHz}$, 주기 $178\ \mathrm{ps}$.
(2) $\theta=\pi/2$, $\phi_0=0$ 이므로 $\langle\hat S_y\rangle=\tfrac\hbar2\sin(-\omega_0t)=\tfrac\hbar2\sin(\lvert\omega_0\rvert t)$. 처음 $\tfrac14$ 주기 동안 **양수**이다. $+x$ 에서 $+y$ 쪽으로, 곧 위에서 내려다볼 때 시계 반대 방향으로 돈다.
(3) $P_{+x}=\tfrac12(1+\cos\phi)=\cos^2(\omega_0t/2)$. $89\ \mathrm{ps}$ 마다 $+x$ 와 $-x$ 사이를 오간다.

**점검** $\lvert\omega_0\rvert=g_e\mu_BB_0/\hbar$ 로 계산해도 $2.0023\times9.274\times10^{-24}\times0.20/1.055\times10^{-34}=3.52\times10^{10}\ \mathrm{rad/s}$ 이다. 같은 장에서 양성자는 $8.5\ \mathrm{MHz}$ 로, 전자보다 658배 느리고 반대 방향으로 돈다.

#### ✔ 바로 확인

1. (O/X) 라모어 세차의 진동수는 스핀이 장과 이루는 각이 클수록 크다.
2. $\hat H=-\gamma B_0\hat S_z$ 에서 두 준위의 간격을 $\omega_0$ 로 쓰시오.
3. 양성자 스핀이 $+z$ 방향 장 속에서 $+x$ 를 가리키고 있다. $\tfrac14$ 주기 뒤에는 어느 방향을 가리키는가?

<details>
<summary>정답</summary>

1. X — 각과 상관없이 $\lvert\gamma\rvert B_0$ 이다.
2. $\hbar\lvert\omega_0\rvert$
3. $-y$ — $\gamma>0$ 이면 $\phi=-\omega_0t$, 시계 방향.

</details>

### ⑥ 자기 공명과 라비 진동

⑤의 세차는 장과의 각 $\theta$ 를 바꾸지 못한다. 위 스핀을 아래로 뒤집으려면, 곧 두 준위 사이의 전이를 일으키려면 무엇이 필요한가? 물리화학 10은 "라모어 진동수의 라디오파를 쪼이면 공명 흡수가 일어난다"고 했다. 여기서는 그 과정을 슈뢰딩거 방정식으로 **정확히** 푼다. 이것이 양자역학에서 시간에 따라 변하는 해밀토니안을 엄밀히 푸는 첫 예이다.

#### 회전하는 장

큰 장 $B_0\hat{\mathbf z}$ 에 더해, $xy$ 평면에서 각진동수 $\omega$ 로 도는 작은 장 $B_1$ 을 건다. 유도는 $\gamma>0$ (양성자)로 하고, 장은 스핀의 세차와 같은 방향(위에서 보아 시계 방향)으로 돈다.

$$
\begin{aligned}
\mathbf B(t)&=B_0\hat{\mathbf z}\\
&\quad+B_1\big(\cos\omega t\,\hat{\mathbf x}-\sin\omega t\,\hat{\mathbf y}\big)
\end{aligned}
$$

**라비 진동수** $\Omega\equiv\lvert\gamma\rvert B_1$ 을 정의하면 해밀토니안은

$$
\begin{aligned}
\hat H(t)=-\frac\hbar2\Big[&\omega_0\sigma_z\\
&+\Omega\big(\cos\omega t\,\sigma_x-\sin\omega t\,\sigma_y\big)\Big]
\end{aligned}
$$

이다. ($\gamma<0$ 인 전자는 세차가 반대 방향이므로 장도 반대 방향으로 돌려야 공명한다. 아래 결과는 $\omega$ 와 $\omega_0$ 를 모두 크기로 읽으면 그대로 쓰인다.)

#### 회전 틀로 옮기기

디딤돌 3처럼 장과 함께 도는 틀로 옮기면 장이 멈춰 보일 것이다. 양자역학에서 '틀을 돌리는 것'은 ③의 회전 연산자로 상태를 바꾸는 것이다. $z$ 축 둘레로 $-\omega t$ 만큼 돌리는 $\hat U(t)=e^{i\omega t\sigma_z/2}$ 로 $\chi(t)=\hat U(t)\tilde\chi(t)$ 라 두자. 회전 행렬은 $\hat U^\dagger(\cos\omega t\,\sigma_x-\sin\omega t\,\sigma_y)\hat U=\sigma_x$ 를 만족한다(돌아가던 가로 성분이 회전 틀에서 $x$ 축에 멈춘다). 슈뢰딩거 방정식 $i\hbar\dot\chi=\hat H\chi$ 에 넣고 왼쪽에 $\hat U^\dagger$ 를 곱하면

$$
\begin{aligned}
i\hbar\dot{\tilde\chi}&=\big(\hat U^\dagger\hat H\hat U-i\hbar\,\hat U^\dagger\dot{\hat U}\big)\tilde\chi\\
&=\Big[-\frac\hbar2(\omega_0\sigma_z+\Omega\sigma_x)\\
&\qquad+\frac{\hbar\omega}{2}\sigma_z\Big]\tilde\chi
\end{aligned}
$$

이다. 어긋남(detuning) $\Delta\equiv\omega-\omega_0$ 로 쓰면 회전 틀의 해밀토니안은 **시간에 무관**하다.

$$
\tilde H=\frac\hbar2\big(\Delta\,\sigma_z-\Omega\,\sigma_x\big)
$$

둘째 항 $-i\hbar\hat U^\dagger\dot{\hat U}=\tfrac{\hbar\omega}{2}\sigma_z$ 가 디딤돌 3의 $\boldsymbol\omega_f\times\mathbf A$ 에 해당하는 '틀의 회전이 만드는 가짜 장'이다. ②의 말로 하면 회전 틀의 스핀은 **유효 장** 속에서 세차한다. 그 장은 $z$ 성분이 $-\Delta/\gamma$ (공명에서 0), $x$ 성분이 $B_1$ 이고, 세차 각속도의 크기는 일반화된 라비 진동수 $W\equiv\sqrt{\Omega^2+\Delta^2}$ 이다.

<!-- 그림 요청: 회전 틀의 유효 장. 왼쪽 칸(실험실 틀, γ > 0 인 양성자): z 축의 큰 B₀ 와 xy 평면에서 +z 쪽에서 내려다볼 때 시계 방향으로 도는 작은 B₁ 화살표. 오른쪽 칸(회전 틀, 축 x′, y′, z): B₀ 가 −Δ/γ 길이의 작은 z 성분으로 줄어들고(Δ = ω − ω₀ < 0, 곧 ω < ω₀ 인 경우를 그려 이 성분이 +z 쪽을 향하게 한다), x′ 축에 멈춘 B₁, 두 벡터의 합인 유효 장 B_eff 화살표(z 축과 이루는 각 θ_eff 는 cos θ_eff = −Δ/√(Ω² + Δ²); 예로 Δ = −Ω 이면 45°). 북극에서 출발한 스핀 화살표의 끝이 B_eff 둘레로 원뿔을 그리며 도는 점선 궤적. 아래에 Δ = 0 인 경우를 작은 그림으로: B_eff 가 +x′ 축에 놓이고 스핀이 y′z 평면의 대원을 따라 북극에서 +y′ 쪽을 지나 남극으로 도는 모습. -->

#### 라비 공식

$\tilde H/(\hbar W/2)$ 는 제곱이 단위 행렬이므로(②), 디딤돌 1의 지름길로 시간 전개가 닫힌 꼴이 된다.

$$
\begin{aligned}
e^{-i\tilde Ht/\hbar}&=\cos\frac{Wt}{2}\,\hat 1\\
&\quad-i\sin\frac{Wt}{2}\,\frac{\Delta\sigma_z-\Omega\sigma_x}{W}
\end{aligned}
$$

$t=0$ 에 $\lvert\uparrow\rangle$ 에서 출발하면 아래 성분은 $\tilde b(t)=i(\Omega/W)\sin(Wt/2)$ 이다. $\hat U$ 는 대각 행렬이라 위·아래의 확률을 바꾸지 않으므로, 실험실 틀에서 아래로 뒤집혀 있을 확률은

$$
\boxed{\,P(t)=\frac{\Omega^2}{W^2}\,\sin^2\frac{Wt}{2},\quad W=\sqrt{\Omega^2+\Delta^2}\,}
$$

이다. 이것을 **라비 공식**(Rabi formula)이라 한다. 확률이 진동수 $W$ 로 0과 최댓값 사이를 오가는 것을 **라비 진동**이라 한다. 결과를 읽어 보자.

| 조건 | 결과 | 뜻 |
|---|---|---|
| 공명 $\Delta=0$ | $P=\sin^2(\Omega t/2)$ | 아무리 약한 $B_1$ 이라도 완전히 뒤집힌다. 시간만 걸린다 |
| $\Omega t=\pi/2$ (**$\pi/2$ 펄스**) | 위·아래 반반, 스핀이 가로 평면에 눕는다 | 물리화학 10의 펄스 NMR에서 FID를 만드는 펄스 |
| $\Omega t=\pi$ (**$\pi$ 펄스**) | $P=1$, 완전한 뒤집기 | 개체 수 뒤바꾸기, 스핀 메아리(STEP 5) |
| 어긋남 $\lvert\Delta\rvert\gg\Omega$ | $P\le\Omega^2/\Delta^2\ll1$, 빠르게 출렁임 | 공명에서 먼 스핀은 거의 건드리지 않는다 |
| 최댓값 $P_\text{max}=\Omega^2/(\Omega^2+\Delta^2)$ | 로런츠 꼴, 반치폭 $2\Omega$ | 센 $B_1$ 은 공명선을 넓힌다(일률 넓어짐) |

마지막 줄의 반치폭은 $\Delta=\pm\Omega$ 에서 $P_\text{max}=\tfrac12$ 이 되는 데서 나온다. 펄스가 짧고 셀수록(큰 $\Omega$) 넓은 진동수 범위를 한꺼번에 뒤집고, 길고 약할수록 좁은 범위만 골라 뒤집는다. 양자역학 3의 에너지–시간 관계를 공명선에서 직접 보는 셈이다.

> [!NOTE]
> **진동하는 장도 쓸 수 있는 까닭** — 실제 코일은 한 방향으로 진동하는 장 $2B_1\cos\omega t\,\hat{\mathbf x}$ 를 만든다. 이것은 세기 $B_1$ 인 두 회전 장, 곧 시계 방향 성분과 반시계 방향 성분의 합이다. 회전 틀에서 반대로 도는 성분은 $2\omega\approx2\omega_0$ 로 빠르게 돌아 평균이 거의 0이 된다. 이것을 버리는 것을 **회전파 근사**(rotating-wave approximation)라 하며, $\Omega\ll\omega_0$ 이면 아주 좋다(NMR에서 $\Omega/\omega_0\sim10^{-5}$). 남는 효과는 공명 진동수가 높은 쪽으로 약 $\Omega^2/4\omega_0$, 곧 $\omega_0$ 의 $\tfrac14(\Omega/\omega_0)^2$ 배만큼 밀리는 것(블로흐–지게르트 이동. 여기의 $\Omega$ 는 회전 성분 $B_1$ 로 정의한 값이다)과 진동수 $2\omega$ 의 작은 출렁임뿐이다. 탐구 활동 A에서 수치로 확인한다.

<!-- 그림 요청: 라비 진동 그래프 두 칸. 왼쪽: 가로축 Ωt (0~4π), 세로축 P(t) (0~1). 곡선 세 개 — Δ/Ω = 0 (실선, sin²(Ωt/2), Ωt = π 에서 1), Δ/Ω = 1 (파선, 최댓값 0.5, 주기 2π/√2), Δ/Ω = 2 (점선, 최댓값 0.2, 주기 2π/√5). Ωt = π/2, π 에 세로 보조선과 "π/2 펄스", "π 펄스" 이름표. 오른쪽: 가로축 Δ/Ω (−5~5), 세로축 P_max = 1/(1+(Δ/Ω)²) 로런츠 곡선, 반치폭 2Ω 를 양쪽 화살표로 표시. -->

#### 예제 7 — 3.0 T MRI의 펄스 길이

$3.0\ \mathrm{T}$ MRI에서 코일이 양성자에 세기 $B_1=5.0\ \mu\mathrm{T}$ 의 회전 장을 만든다. (1) 공명 진동수, (2) 라비 진동수 $\Omega$ 와 $\Omega/2\pi$, (3) $\pi/2$ 펄스와 $\pi$ 펄스의 길이를 구하시오.

**풀이**
(1) $\omega_0/2\pi=\gamma_pB_0/2\pi=127.7\ \mathrm{MHz}$.
(2) $\Omega=\gamma_pB_1=2.675\times10^8\times5.0\times10^{-6}=1.34\times10^3\ \mathrm{rad/s}$, $\Omega/2\pi=213\ \mathrm{Hz}$.
(3) $t_{\pi/2}=\pi/2\Omega=1.17\ \mathrm{ms}$, $t_\pi=\pi/\Omega=2.35\ \mathrm{ms}$.

**점검** 펄스 동안 스핀은 실험실 틀에서 $127.7\ \mathrm{MHz}$ 로 수십만 바퀴 세차하면서, 회전 틀에서는 천천히 $90°$ 를 눕는다. 두 진동수의 비 $\Omega/\omega_0=1.7\times10^{-6}$ 이 회전파 근사가 좋은 까닭이다. 펄스 각은 $\gamma B_1t_p$ 로 정해지므로 장을 두 배로 하면 시간은 절반이 된다.

#### 예제 8 — 물만 뒤집고 지방은 남기기

인체의 지방 속 양성자는 물의 양성자보다 공명 진동수가 약 $3.4\ \mathrm{ppm}$ 낮다(화학적 이동, 물리화학 10). 예제 7의 장치에서 물에 정확히 맞춘 $\pi$ 펄스($\Omega/2\pi=213\ \mathrm{Hz}$)를 걸 때 (1) 지방 양성자의 어긋남 $\Delta/2\pi$, (2) 지방 양성자가 뒤집힐 확률의 최댓값과 펄스 끝에서의 실제 확률을 구하시오.

**풀이**
(1) $\lvert\Delta\rvert/2\pi=3.4\times10^{-6}\times127.7\times10^6=434\ \mathrm{Hz}$.
(2) $\Delta/\Omega=434/213=2.04$ 이므로 $P_\text{max}=1/(1+2.04^2)=0.19$. 펄스 길이 $t_\pi=\pi/\Omega$ 에서 $Wt_\pi/2=\tfrac\pi2\sqrt{1+(\Delta/\Omega)^2}=\tfrac\pi2(2.27)$ 이므로 $P=0.194\times\sin^2(3.57)=0.033$.

**의미** 물은 확률 1로 뒤집히고 지방은 3 % 남짓만 건드려진다. 펄스를 더 길고 약하게 하면 공명선이 좁아져 선택성이 더 좋아진다. 반대로 짧고 센 펄스($\Omega\gg\lvert\Delta\rvert$)는 물과 지방을 함께 뒤집는다. 실제 MRI의 지방 억제 기법은 이 진동수 선택성을 쓴다.

<!-- 시뮬레이션 요청: 블로흐 구 위의 스핀 세차와 라비 진동(3D). 조작: B₀(라모어 진동수 ω₀), 회전 장의 세기 B₁(라비 진동수 Ω), 회전 장의 진동수 ω(어긋남 Δ = ω − ω₀ 를 함께 표시), 실험실 틀/회전 틀 전환 단추, 'π/2 펄스'·'π 펄스'·'연속 조사' 단추와 펄스 길이 슬라이더. 보여 줄 것: 블로흐 구 안에서 ⟨S⟩ 화살표 끝이 그리는 궤적(실험실 틀에서는 빠른 세차가 겹친 나선, 회전 틀에서는 유효 장 B_eff 둘레의 원뿔), B_eff 화살표, 옆 그래프에 P(t) 곡선과 라비 공식의 이론 곡선, P_max 대 Δ 의 로런츠 곡선 위에 현재 Δ 를 점으로. Δ = 0 에서 π 펄스가 북극→남극, Δ = Ω 에서 최대 0.5 까지만 가는 것을 비교하게 한다. -->

#### ✔ 바로 확인

1. (O/X) 공명 조건에서는 회전 장이 아무리 약해도 스핀을 완전히 뒤집을 수 있다.
2. 빈칸: 공명에서 $\pi/2$ 펄스의 길이는 $t=(\qquad)/\Omega$ 이다.
3. $\Delta=\sqrt3\,\Omega$ 일 때 뒤집힐 확률의 최댓값은?

<details>
<summary>정답</summary>

1. O — $P=\sin^2(\Omega t/2)$ 가 $t=\pi/\Omega$ 에서 1이 된다.
2. $\pi/2$
3. $\tfrac14$ — $\Omega^2/(\Omega^2+3\Omega^2)$.

</details>

### ⑦ 두 스핀의 합성 — 삼중항과 단일항

#### 곱 공간과 전체 스핀

스핀 1/2 입자 둘(예: 수소 원자의 전자와 양성자, 헬륨의 두 전자)의 스핀 상태는 디딤돌 2의 곱 공간에 있다. 기저는 $\lvert\uparrow\uparrow\rangle$, $\lvert\uparrow\downarrow\rangle$, $\lvert\downarrow\uparrow\rangle$, $\lvert\downarrow\downarrow\rangle$ 넷이다(왼쪽이 입자 1). 전체 스핀은

$$
\begin{aligned}
\hat{\mathbf S}&=\hat{\mathbf S}_1+\hat{\mathbf S}_2\\
&\equiv\hat{\mathbf S}_1\otimes\hat 1+\hat 1\otimes\hat{\mathbf S}_2
\end{aligned}
$$

이다. 서로 다른 입자의 연산자는 교환하므로 $\hat{\mathbf S}$ 의 성분도 $[\hat S_x,\hat S_y]=i\hbar\hat S_z$ 를 따른다. 곧 $\hat{\mathbf S}$ 는 「각운동량」의 의미에서 진짜 각운동량이고, 공통 고유 상태 $\lvert s,m\rangle$ 을 가진다. 문제는 그 $s$ 가 무엇이고, $\lvert s,m\rangle$ 이 곱 기저로 어떻게 쓰이는가이다.

$\hat S_z=\hat S_{1z}+\hat S_{2z}$ 는 곱 기저에서 이미 대각이다. 고유값은 $m=m_1+m_2$ 로 각각 $1,0,0,-1$ (단위 $\hbar$)이다(디딤 예제 2). $m=1$ 은 하나뿐인데 $\lvert s,m\rangle$ 은 $m=-s,\dots,s$ 로 사다리를 이루므로, $\lvert\uparrow\uparrow\rangle$ 은 $s=1$ 사다리의 꼭대기 $\lvert1,1\rangle$ 이어야 한다.

#### 사다리를 내려가며 상태 만들기

$\hat S_-=\hat S_{1-}+\hat S_{2-}$ 를 꼭대기에 작용시킨다. 왼쪽은 디딤돌 4의 $j=1$ 계수, 오른쪽은 각 입자의 $j=\tfrac12$ 계수이다.

$$
\begin{aligned}
\hat S_-\lvert1,1\rangle&=\sqrt2\,\hbar\,\lvert1,0\rangle\\
(\hat S_{1-}+\hat S_{2-})\lvert\uparrow\uparrow\rangle&=\hbar\lvert\downarrow\uparrow\rangle+\hbar\lvert\uparrow\downarrow\rangle
\end{aligned}
$$

두 줄을 같다고 놓으면 $\lvert1,0\rangle=(\lvert\uparrow\downarrow\rangle+\lvert\downarrow\uparrow\rangle)/\sqrt2$ 이다. 한 번 더 내리면 $\lvert1,-1\rangle=\lvert\downarrow\downarrow\rangle$ 이다. 남은 상태는 $m=0$ 공간에서 $\lvert1,0\rangle$ 에 직교하는 $(\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle)/\sqrt2$ 하나이다. 여기에 $\hat S_+$ 를 걸면 $\hbar(\lvert\uparrow\uparrow\rangle-\lvert\uparrow\uparrow\rangle)=0$ 이므로 이 상태는 꼭대기이자 바닥, 곧 $s=0$ 이다.

$$
\begin{aligned}
\lvert1,1\rangle&=\lvert\uparrow\uparrow\rangle\\
\lvert1,0\rangle&=\tfrac{1}{\sqrt2}\big(\lvert\uparrow\downarrow\rangle+\lvert\downarrow\uparrow\rangle\big)\\
\lvert1,-1\rangle&=\lvert\downarrow\downarrow\rangle\\
\lvert0,0\rangle&=\tfrac{1}{\sqrt2}\big(\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle\big)
\end{aligned}
$$

상태 수가 $3+1=4=2\times2$ 로 맞는다. 이것을 $\tfrac12\otimes\tfrac12=1\oplus0$ 으로 쓴다. 물리화학 9 '파울리 원리'에서 결과로 받아들인 네 스핀 함수가 이렇게 **유도**된다. 두 입자의 이름표 1↔2 를 맞바꾸면 삼중항은 그대로(대칭), 단일항은 부호가 바뀐다(반대칭). 이 대칭성이 공간 파동 함수의 대칭성과 짝지어져 동일 입자의 성질을 정하는 이야기는 「동일 입자」에서 한다.

> [!IMPORTANT]
> **$\lvert1,0\rangle$ 과 $\lvert0,0\rangle$ 의 차이는 부호 하나뿐이다.** 두 상태 모두 "하나는 위, 하나는 아래"이고 $\hat S_z$ 의 값도 같다(0). 다른 것은 두 성분 사이의 **상대 위상**이며, 그것이 전체 스핀의 크기($\sqrt2\hbar$ 대 0)를 가른다. 곱 상태 $\lvert\uparrow\downarrow\rangle$ 은 $\hat S^2$ 의 고유 상태가 아니다. $\lvert\uparrow\downarrow\rangle=(\lvert1,0\rangle+\lvert0,0\rangle)/\sqrt2$ 로, 전체 스핀을 재면 $s=1$ 과 $s=0$ 이 반반 나온다.

#### $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 로 확인하기

$\hat S^2=\hat S_1^2+\hat S_2^2+2\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 이고, 사다리 연산자로 쓰면 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2=\hat S_{1z}\hat S_{2z}+\tfrac12(\hat S_{1+}\hat S_{2-}+\hat S_{1-}\hat S_{2+})$ 이다. 둘째 항은 위아래가 다른 두 스핀을 **맞바꾼다**. 예를 들어 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2\lvert\uparrow\downarrow\rangle=-\tfrac{\hbar^2}{4}\lvert\uparrow\downarrow\rangle+\tfrac{\hbar^2}{2}\lvert\downarrow\uparrow\rangle$ 이다. 곱 기저에서 행렬로 쓰면

$$
\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2=\frac{\hbar^2}{4}\begin{pmatrix}1&0&0&0\\0&-1&2&0\\0&2&-1&0\\0&0&0&1\end{pmatrix}
$$

이고, 가운데 2×2 블록의 고유값 $1$ ($(1,1)$ 방향)과 $-3$ ($(1,-1)$ 방향)에서 바로 삼중항과 단일항이 나온다. 정리하면

$$
\begin{aligned}
\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2&=\tfrac12\big(\hat S^2-\hat S_1^2-\hat S_2^2\big)\\
&=\begin{cases}+\tfrac14\hbar^2&(\text{삼중항})\\ -\tfrac34\hbar^2&(\text{단일항})\end{cases}
\end{aligned}
$$

이다. 두 스핀 사이의 상호작용이 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 에 비례하면(전자 스핀 사이의 교환 상호작용, 전자와 핵 스핀의 초미세 상호작용) 에너지 고유 상태는 곱 상태가 아니라 삼중항과 단일항이다. 수소 원자의 초미세 갈라짐과 21 cm 선이 이 구조이며, 그 크기는 「시간 무관 섭동 이론」에서 계산한다.

> [!NOTE]
> **단일항은 방향이 없다.** $\lvert0,0\rangle$ 은 $s=0$ 이므로 회전해도 변하지 않는다. 그래서 $z$ 대신 어떤 축 $\hat{\mathbf n}$ 의 위·아래로 써도 전체 위상을 빼면 똑같이 $(\lvert{+n},{-n}\rangle-\lvert{-n},{+n}\rangle)/\sqrt2$ 이다(문제 7. ③의 $\chi_\pm^{(n)}$ 로 쓰면 앞에 상수 $-e^{-i\phi}$ 가 붙는데, 전체 위상이라 물리적으로 같은 상태이다). 두 입자를 멀리 떼어 놓고 **같은 방향**으로 스핀을 재면, 어느 방향을 고르든 결과는 언제나 반대이다. 그러면서도 한 입자만 보면 어느 방향으로든 위·아래가 반반이다. 단일항은 두 입자 각각의 상태로 나누어 쓸 수 없는 **얽힌 상태**(entangled state)이며, 이것이 벨 부등식으로 이어지는 이야기는 「산란 이론과 양자역학의 기초 문제」에서 다룬다.

#### 예제 9 — 두 스핀 계의 준위 교차

반강자성 결합을 한 두 전자 스핀의 모형 해밀토니안이 $\hat H=\dfrac{J}{\hbar^2}\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2+\dfrac{g_e\mu_BB}{\hbar}\hat S_z$ ($J=0.50\ \mathrm{meV}>0$, $\hat S_z$ 는 전체 스핀)이다. (1) 고유 상태와 에너지를 $B$ 의 함수로 구하시오. (2) 바닥 상태가 바뀌는 자기장을 구하시오. (3) $J$ 를 온도 $J/k_\mathrm{B}$ 로 바꾸시오.

**풀이**
(1) $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 와 $\hat S_z$ 는 모두 $\lvert s,m\rangle$ 에서 대각이다($\hat S_z$ 는 $\hat S^2$ 과 교환). 에너지는 삼중항 $E_{1,m}=J/4+g_e\mu_BBm$ ($m=1,0,-1$), 단일항 $E_{0,0}=-3J/4$.
(2) $B=0$ 에서는 단일항이 $J$ 만큼 낮다. $B$ 가 커지면 $\lvert1,-1\rangle$ 이 내려와 $J/4-g_e\mu_BB=-3J/4$, 곧 $B_c=J/g_e\mu_B$ 에서 교차한다. $B_c=0.50\times10^{-3}\times1.602\times10^{-19}/(2.0023\times9.274\times10^{-24})=4.3\ \mathrm{T}$.
(3) $J/k_\mathrm{B}=5.8\ \mathrm{K}$.

**의미** $4.3\ \mathrm{T}$ 아래에서는 바닥 상태가 자기 모멘트 0인 단일항이고, 그 위에서는 두 스핀이 장 방향으로 정렬한 $\lvert1,-1\rangle$ (전자는 $\gamma<0$ 이라 $m=-1$ 의 모멘트가 장 방향)이다. 낮은 온도에서 이런 계의 자기화는 $B_c$ 에서 계단처럼 뛴다. 「열·통계물리학」의 분배 함수로 이 계단이 온도에 따라 무뎌지는 것을 계산할 수 있다.

<!-- 그림 요청: 예제 9의 에너지 준위 대 자기장 그래프. 가로축 B (0~8 T), 세로축 E (meV, −1.0~+1.2; B = 8 T 에서 m = −1 선이 −0.80 meV 까지 내려간다). 단일항 E = −0.375 meV 수평선(이름표 |0,0⟩), 삼중항 세 직선 E = 0.125 + 0.1159 m B (meV, B 는 T) — m = +1 은 올라가고, m = 0 은 0.125 수평, m = −1 은 내려가서 B = 4.31 T 에서 단일항과 교차. 교차점에 원과 "B_c = J/g_eμ_B ≈ 4.3 T" 이름표, B < B_c 에서 바닥 상태를 굵은 선으로 표시. -->

#### ✔ 바로 확인

1. (O/X) $\lvert\uparrow\downarrow\rangle$ 은 전체 스핀 $\hat S^2$ 의 고유 상태이다.
2. 단일항에서 $\langle\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2\rangle$ 은?
3. 빈칸: 두 스핀 1/2 을 더하면 $s=(\quad)$ 인 상태 3개와 $s=(\quad)$ 인 상태 1개가 된다.

<details>
<summary>정답</summary>

1. X — 삼중항 $\lvert1,0\rangle$ 과 단일항의 반반 중첩이다.
2. $-\tfrac34\hbar^2$
3. 1, 0

</details>

### ⑧ 각운동량 덧셈의 일반 규칙과 클렙슈–고르단 계수

#### 두 기저

각운동량 $j_1$ 과 $j_2$ 를 가진 두 계(두 입자, 또는 한 입자의 궤도와 스핀)를 생각하자. 곱 공간의 차원은 $(2j_1+1)(2j_2+1)$ 이고, 자연스러운 기저가 두 가지 있다.

| 기저 | 상태 | 함께 정해지는 관측량 | 언제 편한가 |
|---|---|---|---|
| 곱 기저(따로 정해진 기저) | $\lvert j_1m_1\rangle\lvert j_2m_2\rangle$ | $\hat J_1^2$, $\hat J_{1z}$, $\hat J_2^2$, $\hat J_{2z}$ | 각 계를 따로 재거나 상호작용이 없을 때 |
| 결합 기저 | $\lvert j_1j_2;jm\rangle$ | $\hat J_1^2$, $\hat J_2^2$, $\hat J^2$, $\hat J_z$ | 전체가 회전 대칭인 상호작용($\hat{\mathbf J}_1\cdot\hat{\mathbf J}_2$)이 있을 때 |

$\hat J^2=\hat J_1^2+\hat J_2^2+2\hat{\mathbf J}_1\cdot\hat{\mathbf J}_2$ 는 $\hat J_{1z}$ 와 교환하지 않는다($\hat{\mathbf J}_1\cdot\hat{\mathbf J}_2$ 의 가로 성분이 $m_1$ 을 바꾼다). 그래서 두 기저는 서로 다르고, 한 기저를 다른 기저로 전개하는 계수가 필요하다.

#### 어떤 $j$ 가 나오는가 — 상태 세기

$\hat J_z=\hat J_{1z}+\hat J_{2z}$ 이므로 곱 상태는 $m=m_1+m_2$ 인 $\hat J_z$ 의 고유 상태이다. $j_1\ge j_2$ 라 하고 각 $m$ 값을 가진 곱 상태의 수 $n(m)$ 을 세자. $m=j_1+j_2$ 는 $(m_1,m_2)=(j_1,j_2)$ 하나, $m=j_1+j_2-1$ 은 둘이고, 한 칸 내려갈 때마다 하나씩 늘다가 $m=j_1-j_2$ 에서 $2j_2+1$ 개가 된 뒤 $m=-(j_1-j_2)$ 까지 그대로이다. 결합 기저에서 각 $j$ 는 $m=j$ 부터 $-j$ 까지 상태를 하나씩 가지므로, $n(m)$ 이 하나 늘어나는 자리마다 새로운 $j$ 가 하나 시작된다. 따라서

$$
j=j_1+j_2,\ j_1+j_2-1,\ \dots,\ \lvert j_1-j_2\rvert
$$

이고 각 $j$ 는 한 번씩 나온다. 상태 수를 맞추어 보면 $\sum_{j=j_1-j_2}^{j_1+j_2}(2j+1)=(2j_1+1)(2j_2+1)$ 이다. 이것이 물리화학 9에서 결과로 쓴 '클렙시–고르단 계열'의 증명이다. 벡터 모형으로는 길이 $j_1$, $j_2$ 인 두 벡터를 이어 붙일 때 합의 길이가 삼각형 부등식 $\lvert j_1-j_2\rvert\le j\le j_1+j_2$ 를 만족하되 정수 간격으로만 허용된다는 그림이다.

<!-- 그림 요청: 각운동량 덧셈의 벡터 모형과 상태 세기 두 칸. 왼쪽: j₁ = 1, j₂ = 1/2 일 때 길이 √2 인 J₁ 화살표 끝에 길이 √3/2 인 J₂ 화살표를 이어 붙여 합 J 의 길이가 √15/2 (j = 3/2) 와 √3/2 (j = 1/2) 인 두 경우를 그린다(길이 단위 ħ). 오른쪽: 가로축 m₁ (−1, 0, 1), 세로축 m₂ (−1/2, 1/2) 의 격자점 6개를 찍고, m = m₁ + m₂ 가 같은 점들을 대각선으로 묶어 각 대각선 옆에 m 값(3/2, 1/2, −1/2, −3/2)과 점의 수(1, 2, 2, 1)를 적는다. -->

#### 상태를 만드는 방법과 클렙슈–고르단 계수

⑦과 같은 순서로 만든다. ① 꼭대기 $\lvert j_1+j_2,\,j_1+j_2\rangle=\lvert j_1j_1\rangle\lvert j_2j_2\rangle$ 에서 출발해 $\hat J_-=\hat J_{1-}+\hat J_{2-}$ 로 사다리를 끝까지 내려간다. ② $m=j_1+j_2-1$ 공간(2차원)에서 ①의 상태에 직교하는 것이 $j=j_1+j_2-1$ 의 꼭대기이다. 다시 사다리를 내려간다. ③ 같은 일을 $j=\lvert j_1-j_2\rvert$ 까지 되풀이한다. 그 결과를

$$
\begin{aligned}
\lvert j_1j_2;jm\rangle=\sum_{m_1,m_2}&\langle j_1m_1j_2m_2\vert jm\rangle\\
&\times\lvert j_1m_1\rangle\lvert j_2m_2\rangle
\end{aligned}
$$

로 쓰고, 전개 계수 $\langle j_1m_1j_2m_2\vert jm\rangle$ 를 **클렙슈–고르단 계수**(Clebsch–Gordan coefficient)라 한다. 그 성질은 다음과 같다.

| 성질 | 내용 |
|---|---|
| 선택 규칙 | $m\neq m_1+m_2$ 이거나 $j$ 가 삼각형 조건을 어기면 0 |
| 위상 약속 | ②에서 직교하는 상태의 부호는 정해지지 않는다. 표준 약속(콘던–쇼틀리)은 모든 계수를 실수로 잡고 $\langle j_1j_1\,j_2(j-j_1)\vert jj\rangle>0$ 으로 정한다 |
| 직교성 | 두 기저가 모두 정규 직교이므로 계수의 표는 직교 행렬이다. 거꾸로 $\lvert j_1m_1\rangle\lvert j_2m_2\rangle=\sum_j\langle j_1m_1j_2m_2\vert jm\rangle\lvert j_1j_2;jm\rangle$ |
| 확률 | 곱 상태에서 전체 각운동량 $j$ 가 나올 확률은 $\lvert\langle j_1m_1j_2m_2\vert jm\rangle\rvert^2$ |

#### 예제 10 — $1\otimes\tfrac12$ 의 여섯 상태

$j_1=1$, $j_2=\tfrac12$ 인 결합 상태를 모두 곱 상태 $\lvert m_1\rangle\lvert m_2\rangle$ 로 전개하시오(곱 상태는 $\lvert1\rangle\lvert\uparrow\rangle$ 처럼 줄여 쓴다).

**풀이**
① $\lvert\tfrac32,\tfrac32\rangle=\lvert1\rangle\lvert\uparrow\rangle$. 왼쪽에 $\hat J_-$ ($j=\tfrac32$ 계수 $\sqrt3\hbar$), 오른쪽에 $\hat J_{1-}+\hat J_{2-}$ ($j_1=1$ 계수 $\sqrt2\hbar$, $j_2=\tfrac12$ 계수 $\hbar$)를 걸면
$\sqrt3\,\lvert\tfrac32,\tfrac12\rangle=\sqrt2\,\lvert0\rangle\lvert\uparrow\rangle+\lvert1\rangle\lvert\downarrow\rangle$ 이므로
$\lvert\tfrac32,\tfrac12\rangle=\sqrt{\tfrac23}\lvert0\rangle\lvert\uparrow\rangle+\sqrt{\tfrac13}\lvert1\rangle\lvert\downarrow\rangle$.
한 번 더 내리면($\hat J_-$ 계수 $2\hbar$) $2\lvert\tfrac32,-\tfrac12\rangle=\sqrt{\tfrac23}(\sqrt2\lvert{-1}\rangle\lvert\uparrow\rangle+\lvert0\rangle\lvert\downarrow\rangle)+\sqrt{\tfrac13}\sqrt2\lvert0\rangle\lvert\downarrow\rangle$ 이고
$\lvert\tfrac32,-\tfrac12\rangle=\sqrt{\tfrac13}\lvert{-1}\rangle\lvert\uparrow\rangle+\sqrt{\tfrac23}\lvert0\rangle\lvert\downarrow\rangle$, 마지막은 $\lvert\tfrac32,-\tfrac32\rangle=\lvert{-1}\rangle\lvert\downarrow\rangle$.
② $m=\tfrac12$ 에서 $\lvert\tfrac32,\tfrac12\rangle$ 에 직교하고 $\lvert1\rangle\lvert\downarrow\rangle$ 의 계수가 양수인 것: $\lvert\tfrac12,\tfrac12\rangle=\sqrt{\tfrac23}\lvert1\rangle\lvert\downarrow\rangle-\sqrt{\tfrac13}\lvert0\rangle\lvert\uparrow\rangle$.
③ 내리면 $\lvert\tfrac12,-\tfrac12\rangle=\sqrt{\tfrac13}\lvert0\rangle\lvert\downarrow\rangle-\sqrt{\tfrac23}\lvert{-1}\rangle\lvert\uparrow\rangle$.

**점검** 모든 상태의 계수 제곱합이 1이고, 같은 $m$ 의 두 상태는 직교한다. $\lvert\tfrac12,\tfrac12\rangle$ 에 $\hat J_+$ 를 걸면 $\sqrt{\tfrac23}\hbar\lvert1\rangle\lvert\uparrow\rangle-\sqrt{\tfrac13}\sqrt2\hbar\lvert1\rangle\lvert\uparrow\rangle=0$ 으로 꼭대기임이 확인된다.

$j_2=\tfrac12$ 인 경우는 ①~③을 일반 $j_1$ 에 대해 할 수 있다(문제 17). 결과는 다음 표와 같고, 예제 10은 $j_1=1$ 인 경우이다.

| | $\lvert m-\tfrac12\rangle\lvert\uparrow\rangle$ 의 계수 | $\lvert m+\tfrac12\rangle\lvert\downarrow\rangle$ 의 계수 |
|---|---|---|
| $j=j_1+\tfrac12$ | $\sqrt{\dfrac{j_1+m+\frac12}{2j_1+1}}$ | $\sqrt{\dfrac{j_1-m+\frac12}{2j_1+1}}$ |
| $j=j_1-\tfrac12$ | $-\sqrt{\dfrac{j_1-m+\frac12}{2j_1+1}}$ | $\sqrt{\dfrac{j_1+m+\frac12}{2j_1+1}}$ |

#### 예제 11 — 곱 상태에서 전체 각운동량 재기

어떤 계가 곱 상태 $\lvert1\rangle\lvert\downarrow\rangle$ ($j_1=1$, $m_1=1$, $m_2=-\tfrac12$)에 있다. (1) $\hat J^2$ 을 재면 어떤 값이 어떤 확률로 나오는가? (2) $\langle\hat J^2\rangle$ 을 (1)의 결과와 $\hat J^2=\hat J_1^2+\hat J_2^2+2\hat J_{1z}\hat J_{2z}+\hat J_{1+}\hat J_{2-}+\hat J_{1-}\hat J_{2+}$ 로 각각 구해 비교하시오.

**풀이**
(1) 예제 10을 거꾸로 쓰면 $\lvert1\rangle\lvert\downarrow\rangle=\sqrt{\tfrac13}\lvert\tfrac32,\tfrac12\rangle+\sqrt{\tfrac23}\lvert\tfrac12,\tfrac12\rangle$ 이다. $j=\tfrac32$ ($\hat J^2=\tfrac{15}{4}\hbar^2$)가 확률 $\tfrac13$, $j=\tfrac12$ ($\tfrac34\hbar^2$)가 $\tfrac23$.
(2) $\langle\hat J^2\rangle=\tfrac13\cdot\tfrac{15}{4}\hbar^2+\tfrac23\cdot\tfrac34\hbar^2=\tfrac74\hbar^2$. 직접 계산하면 사다리 항의 기댓값은 0이고, $2\hbar^2+\tfrac34\hbar^2+2(1)(-\tfrac12)\hbar^2=\tfrac74\hbar^2$ 로 같다.

**의미** 곱 상태에서 두 각운동량이 '반대 방향'이라고 해서 $j=\tfrac12$ 만 나오는 것이 아니다. $z$ 성분만 반대로 정해져 있고 가로 성분은 불확정하므로 두 가지 $j$ 가 섞인다.

#### ✔ 바로 확인

1. $j_1=2$, $j_2=1$ 을 더할 때 가능한 $j$ 와 상태 수 확인을 쓰시오.
2. (O/X) $\langle j_1m_1j_2m_2\vert jm\rangle$ 은 $m=m_1+m_2$ 가 아니면 0이다.
3. 예제 10에서 $\lvert\tfrac32,\tfrac12\rangle$ 상태의 스핀을 재면 위가 나올 확률은?

<details>
<summary>정답</summary>

1. $j=3,2,1$, $7+5+3=15=5\times3$
2. O
3. $\tfrac23$ — $\lvert0\rangle\lvert\uparrow\rangle$ 의 계수 제곱.

</details>

### ⑨ 전체 각운동량 $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$

#### 전자 하나의 궤도와 스핀을 더하기

수소 원자의 전자처럼 궤도 각운동량 $l$ 과 스핀 $\tfrac12$ 을 함께 가진 입자의 상태는 공간 파동 함수와 스피너의 곱 공간에 있다. 각 부분의 상태 수는 $(2l+1)\times2$ 이다. 전체 각운동량 $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 의 양자수는 ⑧의 규칙에서 $j=l\pm\tfrac12$ ($l=0$ 이면 $j=\tfrac12$ 하나)이고, 상태는 ⑧의 $j_2=\tfrac12$ 표에 $j_1=l$ 을 넣은 것이다. 위치 표현으로 쓰면 각 상태는 두 성분이 서로 다른 구면 조화 함수인 스피너 값 함수이다.

$$
\begin{aligned}
&\psi_{nljm_j}(\mathbf r)\\
&=R_{nl}(r)\begin{pmatrix}c_\uparrow\,Y_l^{m_j-1/2}(\theta,\phi)\\ c_\downarrow\,Y_l^{m_j+1/2}(\theta,\phi)\end{pmatrix}
\end{aligned}
$$

여기서 $c_\uparrow$, $c_\downarrow$ 는 ⑧의 표의 클렙슈–고르단 계수이다. 분광학에서는 $j$ 를 아래 첨자로 붙여 $s_{1/2}$, $p_{1/2}$, $p_{3/2}$, $d_{3/2}$, $d_{5/2}$ 로 쓰고, 주 양자수까지 붙여 $2p_{3/2}$ 처럼 쓴다. 상태 수를 세면 $p$ 는 $2+4=6=3\times2$, $d$ 는 $4+6=10=5\times2$ 로 맞는다. 물리화학 9의 항 기호 ${}^{2S+1}L_J$ 는 이것을 여러 전자의 $L$ 과 $S$ 로 넓힌 것이다(전자가 하나이면 ${}^2P_{3/2}$ 처럼 다중도 2가 붙는다).

#### 좋은 양자수

자기장도 스핀에 의존하는 힘도 없으면 해밀토니안은 $\hat{\mathbf L}$ 과 $\hat{\mathbf S}$ 를 따로따로 보존한다. 그러면 곱 기저 $\lvert l\,m_l\rangle\lvert\tfrac12\,m_s\rangle$ 과 결합 기저 $\lvert l\,\tfrac12;j\,m_j\rangle$ 가 모두 에너지 고유 상태이고 어느 쪽을 써도 된다. 그런데 「시간 무관 섭동 이론」에서 다룰 **스핀–궤도 결합**처럼 해밀토니안에 $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 가 들어오면 사정이 달라진다.

$$
\begin{aligned}
[\hat{\mathbf L}\cdot\hat{\mathbf S},\hat L_z]&=[\hat L_x,\hat L_z]\hat S_x\\
&\quad+[\hat L_y,\hat L_z]\hat S_y\\
&=i\hbar\big(\hat L_x\hat S_y-\hat L_y\hat S_x\big)\neq0
\end{aligned}
$$

같은 계산으로 $[\hat{\mathbf L}\cdot\hat{\mathbf S},\hat S_z]=-i\hbar(\hat L_x\hat S_y-\hat L_y\hat S_x)$ 이므로, 둘을 더한 $\hat J_z$ 는 교환한다. 회전 대칭인 양 $\hat{\mathbf L}\cdot\hat{\mathbf S}=\tfrac12(\hat J^2-\hat L^2-\hat S^2)$ 은 $\hat J^2$, $\hat J_z$, $\hat L^2$, $\hat S^2$ 와 모두 교환한다. 따라서 이때 에너지 고유 상태를 이름 짓는 데 쓸 수 있는 양자수, 곧 **좋은 양자수**(good quantum number)는 $n$, $l$, $j$, $m_j$ 이고 $m_l$, $m_s$ 는 더 이상 좋은 양자수가 아니다. 결합 기저에서 $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 는 대각이다.

$$
\begin{aligned}
\langle\hat{\mathbf L}\cdot\hat{\mathbf S}\rangle&=\frac{\hbar^2}{2}\Big[j(j+1)-l(l+1)-\tfrac34\Big]\\
&=\begin{cases}\ \ \tfrac{l}{2}\hbar^2&(j=l+\tfrac12)\\ -\tfrac{l+1}{2}\hbar^2&(j=l-\tfrac12)\end{cases}
\end{aligned}
$$

스핀–궤도 결합이 준위를 얼마나 갈라놓는지(앞에 붙는 계수의 크기와 그 기원)는 「시간 무관 섭동 이론」의 미세 구조에서 계산한다. 이 단원에서 할 일은 **어느 기저가 대각화하는지**를 아는 것까지이다. 같은 생각이 여러 전자에도 쓰인다. 가벼운 원자에서는 전자 사이 반발이 먼저 $L$ 과 $S$ 를 좋은 양자수로 만들고(물리화학 9의 러셀–손더스 결합), 무거운 원자에서는 각 전자의 스핀–궤도 결합이 먼저 각 전자의 $j$ 를 정한다($jj$ 결합).

#### 예제 12 — 나트륨 D 선의 두 줄

나트륨의 노란 D 선은 $3p\to3s$ 전이이며 $588.995\ \mathrm{nm}$ ($D_2$)와 $589.592\ \mathrm{nm}$ ($D_1$)의 두 줄로 갈라져 있다. 바깥 전자 하나만 생각한다. (1) $3p$ 준위가 갈라져 생긴 두 준위의 이름과 상태 수를 쓰고, 뜨거운 증기에서 $D_2$ 와 $D_1$ 의 세기 비가 약 2 : 1 인 까닭을 설명하시오. (2) 두 준위의 에너지 차를 $\mathrm{cm^{-1}}$ 과 meV 로 구하시오. (3) 이 갈라짐을 $\hat H_\text{so}=(a/\hbar^2)\hat{\mathbf L}\cdot\hat{\mathbf S}$ 로 나타낼 때 $a$ 를 구하시오.

**풀이**
(1) $l=1$, $s=\tfrac12$ 에서 $3p_{3/2}$ (4개 상태)와 $3p_{1/2}$ (2개 상태). 파장이 짧은 $D_2$ 가 위 준위 $3p_{3/2}$ 에서 온다. 두 준위의 지름 함수가 같아 상태 하나하나의 전이 세기가 같다고 보면, 들뜬 원자들이 상태들에 고르게 퍼진 뜨거운 증기에서 세기는 상태 수에 비례해 4 : 2 = 2 : 1 이다.
(2) $\Delta\tilde\nu=1/588.995\ \mathrm{nm}-1/589.592\ \mathrm{nm}=17.19\ \mathrm{cm^{-1}}$, $\Delta E=hc\Delta\tilde\nu=2.13\ \mathrm{meV}$.
(3) $\langle\hat{\mathbf L}\cdot\hat{\mathbf S}\rangle/\hbar^2$ 는 $j=\tfrac32$ 에서 $\tfrac12$, $j=\tfrac12$ 에서 $-1$ 이므로 갈라짐은 $\tfrac32a$. $a=\tfrac23\times2.13=1.42\ \mathrm{meV}$.

**의미** 갈라짐(2 meV)은 전이 에너지(2.1 eV)의 $10^{-3}$ 배이다. 스펙트럼을 제대로 이해하려면 '어느 상태가 에너지 고유 상태인가'를 먼저 정해야 하고, 그 답이 $\lvert j\,m_j\rangle$ 이다. 상태 수 비가 그대로 세기 비로 보이는 것은 클렙슈–고르단 계수의 제곱을 모든 $m$ 에 대해 더하면 $2j+1$ 만 남기 때문이다.

<!-- 그림 요청: 나트륨 원자의 바깥 전자 준위도. 아래에 3s(3s_{1/2}, 상태 2개) 수평선, 위에 3p 를 점선으로 그린 뒤 오른쪽에서 두 준위로 갈라지는 모양: 3p_{3/2}(상태 4개, 위)와 3p_{1/2}(상태 2개, 아래), 둘 사이 간격에 "17.2 cm⁻¹ (2.13 meV)" 표시(크기는 과장해서 그린다). 3p_{3/2} → 3s_{1/2} 화살표에 "D₂ 588.995 nm", 3p_{1/2} → 3s_{1/2} 화살표에 "D₁ 589.592 nm". 각 준위 옆에 m_j 값 점들(4개, 2개, 2개)을 작은 가로 막대로 표시. -->

#### ✔ 바로 확인

1. $d$ 전자($l=2$)의 $j$ 값과 각 준위의 상태 수는?
2. (O/X) 스핀–궤도 결합이 있으면 $m_l$ 은 좋은 양자수가 아니지만 $m_j$ 는 좋은 양자수이다.
3. $p_{1/2}$ 상태에서 $\langle\hat{\mathbf L}\cdot\hat{\mathbf S}\rangle$ 은?

<details>
<summary>정답</summary>

1. $j=\tfrac52$ (6개), $\tfrac32$ (4개)
2. O — $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 는 $\hat J_z$ 와 교환하지만 $\hat L_z$ 와는 교환하지 않는다.
3. $-\hbar^2$

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 스핀은 전자가 실제로 자전하는 것이다 | 전자를 고전 반지름의 공으로 보면 표면 속력이 빛의 100배를 넘는다(문제 12). $g\approx2$ 도 설명되지 않는다 | 스핀은 공간 운동이 아닌 고유 각운동량이다. 교환 관계만 각운동량과 같다 |
| $x$ 로 위인 스핀도 사실은 $z$ 로 위나 아래 중 하나로 정해져 있다 | 실험 ㄹ에서 두 통로를 다시 합치면 $z$ 로 모두 위가 된다. 미리 정해진 반반 섞임이면 그럴 수 없다 | $\chi_+^{(x)}$ 는 $z$ 의 두 상태의 결맞은 중첩이고, 섞인 상태와 다르다 |
| 공간에서 반대 방향인 두 스핀 상태는 내적이 $-1$ 이다 | $\langle\uparrow\vert\downarrow\rangle=0$ 이다. 측정 확률은 $\cos^2(\Theta/2)$ | 블로흐 구의 정반대 점이 상태 공간에서는 직교한다 |
| 자기장 속의 스핀은 결국 장 방향으로 정렬한다 | ⑤의 해는 장과의 각을 영원히 유지한다 | 정렬은 주위와 에너지를 주고받는 이완($T_1$)이 만든다. 해밀토니안만으로는 세차만 한다 |
| 공명에서 벗어나면 스핀은 전혀 뒤집히지 않는다 | $P_\text{max}=\Omega^2/(\Omega^2+\Delta^2)$ 은 0이 아니다 | 반치폭 $2\Omega$ 의 로런츠 꼴로 서서히 줄어든다. 펄스가 셀수록 넓다 |
| $\lvert\uparrow\downarrow\rangle$ 은 전체 스핀이 0인 상태이다 | $\hat S_z=0$ 이지만 $\hat S^2$ 의 고유 상태가 아니다 | 삼중항 $\lvert1,0\rangle$ 과 단일항의 반반 중첩이다 |
| 각운동량을 더하면 크기 $\sqrt{j(j+1)}$ 끼리 더해진다 | $\sqrt{2}+\sqrt{3}/2\neq\sqrt{15}/2$ | 양자수 $j$ 가 $j_1+j_2$ 부터 $\lvert j_1-j_2\rvert$ 까지 정수 간격으로 나온다 |
| 스핀–궤도 결합이 있어도 $m_l$, $m_s$ 로 상태를 이름 지을 수 있다 | $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 가 $\hat L_z$, $\hat S_z$ 와 교환하지 않는다 | 좋은 양자수는 $j$, $m_j$ 이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 스핀 동역학과 각운동량 덧셈이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 고급 양자역학 | 회전군의 표현론, 위그너–에카르트 정리, 6j·9j 기호, 디랙 방정식과 $g=2$ |
| 자기 공명(NMR·ESR·MRI) | 블로흐 방정식, 펄스열 설계, 다차원 분광, 영상 재구성 |
| 양자 정보·양자 계산 | 큐비트(블로흐 구), 단일 큐비트 게이트(펄스), 2 큐비트 게이트($\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 결합) |
| 정밀 측정·입자 물리 | 전자·뮤온의 $g-2$, 중성자 전기 쌍극자 모멘트 탐색, 원자시계 |

### 맛보기 ① 블로흐 방정식과 스핀 메아리

많은 스핀의 평균 자기화 $\mathbf M$ 은 ⑤의 식 $d\mathbf M/dt=\gamma\mathbf M\times\mathbf B$ 에 이완 항을 붙인 **블로흐 방정식** $\dot M_z=\gamma(\mathbf M\times\mathbf B)_z-(M_z-M_0)/T_1$, $\dot M_{x,y}=\gamma(\mathbf M\times\mathbf B)_{x,y}-M_{x,y}/T_2$ 를 따른다. 장이 자리마다 조금씩 달라 스핀들이 서로 다른 속도로 세차하면, $\pi/2$ 펄스로 눕힌 자기화는 부채처럼 퍼져 신호가 사라진다. 시간 $\tau$ 뒤에 $\pi$ 펄스로 모든 스핀을 가로 평면에서 뒤집으면 빠른 스핀이 뒤에, 느린 스핀이 앞에 놓여 시간 $2\tau$ 에 다시 모인다. 이 **스핀 메아리**(spin echo)는 장의 불균일이 만든 퍼짐은 되돌리지만 진짜 이완($T_2$)은 되돌리지 못하므로, 둘을 가려 재는 도구가 된다. MRI의 영상 대비 대부분이 이 원리로 만들어진다.

### 맛보기 ② 뮤온 $g-2$ 와 위그너–에카르트 정리

디랙 방정식은 $g=2$ 를 정확히 예측하고, 양자 전기 역학의 보정이 $g_e=2.0023$ 의 끝자리를 만든다. 뮤온을 저장 고리에 가두면 운동량은 사이클로트론 진동수로, 스핀은 라모어 진동수로 도는데, 둘의 차이가 $(g-2)/2$ 에 비례한다. 이 차이를 극도로 정밀하게 재서 표준 모형의 계산과 비교하는 실험이 이어지고 있다. 한편 ⑧의 클렙슈–고르단 계수는 각운동량을 가진 연산자의 행렬 원소에도 나타난다. **위그너–에카르트 정리**에 따르면 $\langle j'm'\vert\hat T^{(k)}_q\vert jm\rangle$ 은 $m$, $m'$, $q$ 에 대한 의존이 모두 클렙슈–고르단 계수 하나로 정해지고, 남는 것은 '축소 행렬 원소' 하나뿐이다. 선택 규칙과 세기 비(예제 12의 2 : 1 같은)가 이 정리의 결과이다.

### 학부 vs 대학원·연구

| 구분 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 스핀 동역학 | 한 스핀의 세차와 라비 진동(회전파 근사) | 블로흐 방정식, 펄스열, 결어긋남 환경 속의 큐비트 |
| 각운동량 덧셈 | 두 각운동량, 클렙슈–고르단 계수 | 세 개 이상(6j·9j 기호), 위그너–에카르트 정리 |
| 스핀의 기원 | 실험적 사실, $g$ 인자의 값 | 디랙 방정식, 양자 전기 역학의 보정 |
| 응용 | NMR·MRI 원리, 원자 준위의 이름 | 영상 재구성, 양자 게이트 설계, 정밀 측정 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 자기 공명 영상(MRI)
- **원리** 강한 장 속 양성자 스핀(⑤)을 $\pi/2$ 펄스로 눕히고(⑥) 세차가 만드는 신호를 받는다. 기울기 코일이 자리마다 $B_0$ 를 조금씩 바꾸면 공명 진동수가 자리마다 달라지고, 진동수 선택 펄스(예제 8)로 얇은 단면만 들뜨게 할 수 있다(문제 11).
- **어디에 쓰이나** 뇌·관절·장기의 영상, 기능 MRI, 지방 억제 영상.

### 사례 2. 전자 스핀 큐비트
- **원리** 반도체 양자점에 가둔 전자 하나의 스핀이 큐비트이다. 마이크로파 펄스로 라비 진동을 일으켜 임의 회전(③)을 만들고, 이웃 전자와의 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 결합(⑦)을 잠시 켜서 두 스핀을 맞바꾸거나 얽는다(문제 9).
- **어디에 쓰이나** 실리콘 기반 양자 컴퓨터 연구, 다이아몬드 결함(NV 중심)의 스핀을 쓴 나노 자기장 센서.

### 사례 3. 원자시계
- **원리** 세슘 원자의 바닥 상태는 전자 스핀과 핵스핀이 결합한 두 초미세 준위로 갈라져 있고, 그 간격에 해당하는 진동수 $9\,192\,631\,770\ \mathrm{Hz}$ 가 1초의 정의이다. 원자에 $\pi/2$ 펄스를 두 번, 시간 간격을 두고 거는 램지 방법으로 공명선을 매우 좁게 만든다(문제 16).
- **어디에 쓰이나** 위성 항법(GPS), 통신망의 시간 동기화, 기본 상수의 시간 변화 탐색.

### 사례 4. 스핀트로닉스
- **원리** 강자성체를 지난 전류는 스핀 방향이 한쪽으로 치우친다. 두 자성층의 자기화가 나란하냐 반대냐에 따라 전기 저항이 크게 달라지는 거대 자기 저항·터널 자기 저항은 스핀 위·아래 전자의 운반 차이에서 나온다.
- **어디에 쓰이나** 하드 디스크 읽기 헤드, 자기 저항 메모리(MRAM), 자기 센서.

### 관련 진로

| 진로 | 하는 일 | 이 단원과의 관계 |
|---|---|---|
| 의학 물리학자·MRI 엔지니어 | 펄스열 설계, 영상 품질 관리 | 라비 공식, 선택적 들뜨기, 스핀 메아리 |
| 양자 소자 연구원 | 스핀 큐비트 제어와 측정 | 블로흐 구, 펄스, 두 스핀 결합 |
| 분광학자(NMR·ESR) | 분자 구조·동역학 분석 | 세차, 공명, 스핀 짝지음 |
| 시간·주파수 표준 연구원 | 원자시계, 정밀 분광 | 램지 간섭, 초미세 준위 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 진동하는 장으로 라비 진동 풀기 — 회전파 근사는 얼마나 좋은가

**목표** 실제 코일이 만드는 진동하는 장($2B_1\cos\omega t\,\hat{\mathbf x}$)에서 슈뢰딩거 방정식을 근사 없이 수치로 풀고, ⑥의 라비 공식(회전파 근사)과 비교한다.

**준비물** python(numpy, matplotlib)

**원리** 아주 짧은 시간 $\Delta t$ 동안은 해밀토니안을 상수로 보고 $\chi\to e^{-i\hat H\Delta t/\hbar}\chi$ 로 한 걸음씩 나아간다. 2×2 에르미트 행렬의 지수 함수는 고유값 분해로 정확히 계산된다(디딤돌 1). 단위는 $\hbar=1$, 진동수는 라모어 진동수를 1로 잡는다.

```python
import numpy as np
sx = np.array([[0, 1], [1, 0]], complex)
sz = np.array([[1, 0], [0, -1]], complex)
w0, Om = 2*np.pi*1.0, 2*np.pi*0.05          # 라모어 1, 라비 0.05 (단위: 주기⁻¹)
def step(psi, t, dt, w):
    # 진동하는 장 2B1 cos(wt) x̂ : H = -(ħ/2)[w0 σz + 2Ω cos(wt) σx], ħ = 1
    H = -0.5*(w0*sz + 2*Om*np.cos(w*(t + dt/2))*sx)
    vals, vecs = np.linalg.eigh(H)
    return vecs @ (np.exp(-1j*vals*dt) * (vecs.conj().T @ psi))
def P_down(w, T, dt=2e-3):
    psi = np.array([1, 0], complex); t = 0.0
    while t < T - 1e-12:
        psi = step(psi, t, dt, w); t += dt
    return abs(psi[1])**2
T = np.pi/Om                                   # 공명 π 펄스 길이
for d in [-0.10, -0.05, 0.0, 0.05, 0.10]:
    w = w0 + d*w0
    D = w - w0; W = np.hypot(Om, D)
    print(f"{d:+.2f}  {P_down(w, T):.4f}  {Om**2/W**2*np.sin(W*T/2)**2:.4f}")
```

**과정**
1. 코드를 실행해 어긋남 $\Delta/\omega_0=-0.10\sim+0.10$ 에서 수치 결과와 라비 공식을 기록한다. 공명에서 둘이 거의 같은지 확인한다.
2. 어긋남을 $\pm0.01$ 간격으로 더 촘촘히 바꾸어, 수치 곡선이 $\Delta=0$ 을 중심으로 좌우 대칭인지(라비 공식은 대칭이다) 확인한다.
3. `Om` 을 $2\pi\times0.2$, $2\pi\times0.5$ 로 키워 과정 1을 되풀이한다. 라비 공식이 어디서부터 틀리기 시작하는가?
4. (선택) $P(t)$ 를 시간에 대해 그려, 라비 진동 위에 진동수 $2\omega$ 의 작은 출렁임이 겹쳐 있는 것을 확인한다.

**결과 기록**

| $\Omega/\omega_0$ | $\Delta/\omega_0$ | $P$ (수치) | $P$ (라비 공식) | 차이 |
|---|---|---|---|---|
| 0.05 | 0 | | | |
| 0.05 | +0.05 | | | |
| 0.05 | −0.05 | | | |
| 0.5 | 0 | | | |

**생각해 보기**
1. 과정 1에서 $\Delta=+0.05\omega_0$ 와 $-0.05\omega_0$ 의 결과가 조금 다르다. 라비 공식은 왜 이 차이를 보여 주지 못하는가?
2. NMR($\Omega/\omega_0\sim10^{-5}$)과 강한 마이크로파로 구동하는 초전도 큐비트($\Omega/\omega_0\sim10^{-2}$)에서 회전파 근사의 오차를 어림해 보자.

<!-- 그림 요청: 탐구 활동 A의 예상 결과. 가로축 Δ/ω₀ (−0.15~+0.15), 세로축 π 펄스 뒤의 P. 실선: 라비 공식 (Ω/ω₀ = 0.05, Ωt = π) 곡선(가운데 1, 양쪽으로 줄며 작은 곁봉우리). 점: 수치 결과(Δ/ω₀ = −0.10 에서 0.032, −0.05 에서 0.322, 0 에서 1.000, +0.05 에서 0.311, +0.10 에서 0.022). 곁에 "Ω/ω₀ = 0.5" 인 경우의 수치 곡선을 점선으로 그려 라비 공식과 크게 어긋나고 좌우가 비대칭이 되는 것을 보인다(정성적. 그림 담당이 활동 A의 코드로 계산해 그린다). -->

### 활동 B. (계산 실습) 행렬 대각화로 클렙슈–고르단 계수 구하기

**목표** 크로네커 곱(디딤돌 2)으로 $\hat J^2$ 행렬을 만들고 대각화해 ⑧의 결합 상태와 클렙슈–고르단 계수를 확인한다. 위상 약속이 왜 필요한지 체험한다.

**준비물** python(numpy)

```python
import numpy as np
def jmat(j):                                    # ħ = 1, 기저 m = j, j-1, …, -j
    m = np.arange(j, -j - 1, -1)
    jp = np.diag(np.sqrt(j*(j + 1) - m[1:]*(m[1:] + 1)), 1)
    return (jp + jp.T)/2, (jp - jp.T)/(2j), np.diag(m)
def total(j1, j2):
    A, B = jmat(j1), jmat(j2)
    I1, I2 = np.eye(len(A[2])), np.eye(len(B[2]))
    J = [np.kron(a, I2) + np.kron(I1, b) for a, b in zip(A, B)]
    return sum(Ji @ Ji for Ji in J), J[2]
J2, Jz = total(1, 0.5)
M = np.diag(Jz).real
for m in sorted(set(M), reverse=True):
    idx = np.where(np.isclose(M, m))[0]
    vals, vecs = np.linalg.eigh(J2[np.ix_(idx, idx)].real)
    for v, vec in zip(vals, vecs.T):
        j = (-1 + np.sqrt(1 + 4*v))/2
        print(f"m={m:+.1f}  j={j:.2f}  기저 번호 {idx.tolist()}:", np.round(vec, 4))
```

**과정**
1. `jmat(0.5)` 가 $\tfrac12\boldsymbol\sigma$ 와 같은지, `jmat(1)` 이 「각운동량」의 $j=1$ 행렬과 같은지 확인한다.
2. 코드를 실행한다. 곱 기저의 번호는 `kron` 의 순서대로 $(m_1,m_2)=(1,\uparrow),(1,\downarrow),(0,\uparrow),(0,\downarrow),(-1,\uparrow),(-1,\downarrow)$ 이다. 출력된 벡터를 예제 10과 비교한다.
3. 부호가 예제 10과 다른 벡터가 있으면, 콘던–쇼틀리 약속($\langle j_1j_1\,j_2(j-j_1)\vert jj\rangle>0$ 과 사다리로 내려가며 정해지는 부호)에 맞게 고친다.
4. `total(1, 1)` 로 바꾸어 $1\otimes1=2\oplus1\oplus0$ 을 확인하고, $\lvert0,0\rangle$ 의 성분이 $(\lvert1,-1\rangle-\lvert0,0\rangle+\lvert-1,1\rangle)/\sqrt3$ (곱 상태 $\lvert m_1,m_2\rangle$)와 전체 부호까지 같은지 본다.
5. `total(0.5, 0.5)` 로 ⑦의 삼중항·단일항을 확인한다.

**결과 기록**

| 계 | $m$ | 고유값 $j(j+1)$ | 고유 벡터(약속에 맞춘 부호) | 예제·본문과 일치? |
|---|---|---|---|---|
| $1\otimes\frac12$ | $+\frac12$ | | | |
| $1\otimes\frac12$ | $-\frac12$ | | | |
| $1\otimes1$ | $0$ | | | |

**생각해 보기**
1. 수치 대각화가 고유 벡터의 부호를 마음대로 정하는 까닭은 무엇인가? 측정 확률(계수의 제곱)은 왜 영향을 받지 않는가?
2. 같은 $m$ 공간에서 고유값이 겹치지 않는 한 $\hat J^2$ 만 대각화하면 충분한 까닭을 ⑧의 상태 세기로 설명해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** (1) $\hat S_y$ 의 고유값과 정규화된 고유 스피너를 구하시오. (2) 행렬을 직접 곱해 $[\hat S_x,\hat S_y]=i\hbar\hat S_z$ 와 $\hat S_x^2=\tfrac{\hbar^2}{4}\hat 1$ 을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\pm\hbar/2$, $\chi_\pm^{(y)}=\tfrac{1}{\sqrt2}(1,\ \pm i)$ (2) 아래

(1) $\sigma_y$ 는 대각합 0, 행렬식 $-1$ 이므로 고유값 $\pm1$. $+1$: $-ib=a$ 에서 $b=ia$. (2) $\sigma_x\sigma_y=\begin{pmatrix}i&0\\0&-i\end{pmatrix}=i\sigma_z$, $\sigma_y\sigma_x=-i\sigma_z$ 이므로 $[\sigma_x,\sigma_y]=2i\sigma_z$, 여기에 $(\hbar/2)^2$ 을 곱하면 $i\hbar\hat S_z$. $\sigma_x^2=\hat 1$ 이므로 $\hat S_x^2=\tfrac{\hbar^2}{4}\hat 1$: $\hat S_x$ 를 재면 늘 $\pm\hbar/2$ 이므로 그 제곱은 확실히 $\hbar^2/4$ 이다.

</details>

**2.** 전자의 스핀 상태가 $\chi=A\begin{pmatrix}3i\\4\end{pmatrix}$ 이다. (1) $A$ (양의 실수), (2) $\hat S_z$ 측정의 확률과 $\langle\hat S_z\rangle$, (3) $\langle\hat S_x\rangle$, $\langle\hat S_y\rangle$ 를 구하고, $\lvert\langle\hat{\mathbf S}\rangle\rvert=\hbar/2$ 임을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $A=\tfrac15$ (2) 위 $\tfrac{9}{25}$, 아래 $\tfrac{16}{25}$, $\langle\hat S_z\rangle=-\tfrac{7}{50}\hbar$ (3) $\langle\hat S_x\rangle=0$, $\langle\hat S_y\rangle=-\tfrac{12}{25}\hbar$

(1) $\lvert A\rvert^2(9+16)=1$. (2) $\tfrac\hbar2(\tfrac{9}{25}-\tfrac{16}{25})$. (3) $\chi=(a,b)$ 에서 $\langle\sigma_x\rangle=2\,\mathrm{Re}(a^*b)$, $\langle\sigma_y\rangle=2\,\mathrm{Im}(a^*b)$ 이다. $a^*b=(-3i)(4)/25=-12i/25$ 이므로 $\langle\sigma_x\rangle=0$, $\langle\sigma_y\rangle=-24/25$. 크기: $\tfrac\hbar2\sqrt{(24/25)^2+(7/25)^2}=\tfrac\hbar2$. 이 상태는 $yz$ 평면에서 $-y$ 쪽으로 기운 방향의 '위'이다(③).

</details>

**3.** $\lvert\uparrow\rangle$ 원자를 $xz$ 평면에서 $z$ 축과 $120°$ 를 이루는 분석기에 넣어 $+$ 통로만 남기고, 다시 $z$ 분석기에 넣는다. 처음 원자 수에 대해 $z$ 위와 $z$ 아래로 나오는 비율을 구하시오.

<!-- 그림 요청: 문제 3의 장치 배치. 왼쪽에서 화살표 "|↑⟩" 가 들어와 상자 "n̂ (z 축과 120°, xz 평면)" 에 들어가고, 이 상자의 − 출구는 검은 막대로 막혀 있으며 + 출구만 다음 상자 "Z" 로 이어진다. Z 상자의 두 출구에 물음표를 단 계수기 두 개. 상자 위에 작은 좌표 그림으로 z 축과 n̂ 이 120° 를 이루는 모습. 확률 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** $z$ 위 $\tfrac{1}{16}$, $z$ 아래 $\tfrac{3}{16}$

첫 분석기: $\cos^260°=\tfrac14$. $+n$ 상태와 $z$ 축 사이 각도 $120°$ 이므로 $z$ 위 $\cos^260°=\tfrac14$, 아래 $\sin^260°=\tfrac34$. 곱하면 위 $\tfrac{1}{16}$, 아래 $\tfrac{3}{16}$. 나머지 $\tfrac34$ 는 첫 분석기에서 버려졌다.

</details>

**4.** $7.0\ \mathrm{T}$ 자석에서 (1) 양성자의 공명 진동수, (2) 자유 전자의 공명 진동수를 구하고 (3) 두 값의 비를 자기 회전 비율로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $298\ \mathrm{MHz}$ (2) $196\ \mathrm{GHz}$ (3) $\lvert\gamma_e/\gamma_p\rvert=658$

(1) $2.675\times10^8\times7.0/2\pi=2.98\times10^8\ \mathrm{Hz}$. (2) $g_e\mu_BB/h=2.0023\times9.274\times10^{-24}\times7.0/6.626\times10^{-34}=1.96\times10^{11}\ \mathrm{Hz}$. (3) 진동수는 $\lvert\gamma\rvert B/2\pi$ 이므로 비는 $\lvert\gamma_e\rvert/\gamma_p$ 이다. 전자의 자기 모멘트가 크기 때문이다(질량이 양성자의 1/1836 이지만 $g_p/g_e$ 가 약 2.8 이라 1836 보다 작다). 그래서 같은 장에서 NMR은 라디오파, ESR은 마이크로파~테라헤르츠파를 쓴다.

</details>

**5.** $j_1=2$ 와 $j_2=\tfrac32$ 를 더할 때 가능한 $j$ 를 모두 쓰고 상태 수가 맞는지 확인하시오. $m=\tfrac32$ 인 곱 상태는 몇 개인가?

<details>
<summary>정답 및 해설</summary>

**정답** $j=\tfrac72,\tfrac52,\tfrac32,\tfrac12$; $8+6+4+2=20=5\times4$; $m=\tfrac32$ 곱 상태 3개

$m=\tfrac32$ 인 $(m_1,m_2)$ 는 $(2,-\tfrac12)$, $(1,\tfrac12)$, $(0,\tfrac32)$ 의 3개이다. $j\ge\tfrac32$ 인 세 결합 상태($j=\tfrac72,\tfrac52,\tfrac32$)가 이 3차원 공간을 나누어 가진다(⑧의 상태 세기).

</details>

### 응용

**6.** Q 띠 ESR 분광기는 $34\ \mathrm{GHz}$ 의 마이크로파를 쓴다. (1) 자유 전자가 공명하는 자기장 $B_0$, (2) 회전 장의 세기 $B_1=0.040\ \mathrm{mT}$ 일 때 $\pi/2$ 펄스의 길이, (3) 진동수를 $\Delta=\Omega$ 만큼 어긋나게 했을 때 뒤집힐 확률의 최댓값과 그 값에 처음 이르는 시간을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.21\ \mathrm{T}$ (2) $223\ \mathrm{ns}$ (3) $\tfrac12$, $315\ \mathrm{ns}$

(1) $B_0=hf/g_e\mu_B=6.626\times10^{-34}\times34\times10^9/(2.0023\times9.274\times10^{-24})=1.213\ \mathrm{T}$.
(2) $\Omega=\lvert\gamma_e\rvert B_1=1.761\times10^{11}\times4.0\times10^{-5}=7.04\times10^6\ \mathrm{rad/s}$, $t=\pi/2\Omega=223\ \mathrm{ns}$.
(3) $P_\text{max}=\Omega^2/2\Omega^2=\tfrac12$. $W=\sqrt2\Omega$ 이므로 $\sin^2(Wt/2)=1$ 에서 $t=\pi/\sqrt2\Omega=315\ \mathrm{ns}$.

</details>

**7.** 단일항 $\lvert0,0\rangle=(\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle)/\sqrt2$ 를 $x$ 방향의 위·아래 상태 $\lvert\pm\rangle=(\lvert\uparrow\rangle\pm\lvert\downarrow\rangle)/\sqrt2$ 로 다시 쓰시오. 두 입자의 $\hat S_x$ 를 각각 잴 때 같은 값이 나올 확률은?

<details>
<summary>정답 및 해설</summary>

**정답** $\lvert0,0\rangle=(\lvert{-}{+}\rangle-\lvert{+}{-}\rangle)/\sqrt2=-(\lvert{+}{-}\rangle-\lvert{-}{+}\rangle)/\sqrt2$ (전체 부호 $-1$ 만 다르고 같은 꼴), 같은 값이 나올 확률 0

$\lvert\uparrow\rangle=(\lvert+\rangle+\lvert-\rangle)/\sqrt2$, $\lvert\downarrow\rangle=(\lvert+\rangle-\lvert-\rangle)/\sqrt2$ 를 넣으면 $\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle=\tfrac12[(\lvert+\rangle+\lvert-\rangle)(\lvert+\rangle-\lvert-\rangle)-(\lvert+\rangle-\lvert-\rangle)(\lvert+\rangle+\lvert-\rangle)]=\tfrac12[-2\lvert{+}{-}\rangle+2\lvert{-}{+}\rangle]=\lvert{-}{+}\rangle-\lvert{+}{-}\rangle$ 이다($\lvert{+}{+}\rangle$, $\lvert{-}{-}\rangle$ 항은 지워진다). 전체 부호 $-1$ 은 관측되지 않으므로 $x$ 기저에서도 단일항은 같은 꼴이고, $x$ 로 재도 결과는 언제나 반대이다. 단일항이 회전에 대해 변하지 않는 $s=0$ 상태이기 때문이다.

</details>

**8.** 스핀 1/2 입자 셋의 전체 스핀 $s$ 로 가능한 값과 각각이 몇 번 나오는지 구하고, 상태 수를 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $s=\tfrac32$ 한 번, $s=\tfrac12$ 두 번; $4+2+2=8=2^3$

먼저 두 개를 더하면 $1\oplus0$. 여기에 셋째를 더하면 $1\otimes\tfrac12=\tfrac32\oplus\tfrac12$, $0\otimes\tfrac12=\tfrac12$. 두 개의 $s=\tfrac12$ 는 처음 두 스핀이 삼중항이냐 단일항이냐로 구별된다. 같은 $s$ 가 여러 번 나오면 $s$, $m$ 만으로는 상태가 정해지지 않고 '중간 단계의 양자수'가 더 필요하다.

</details>

**9.** 이웃한 두 양자점의 전자 스핀이 $\hat H=\dfrac{A}{\hbar^2}\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 로 결합한다($A=1.0\ \mu\mathrm{eV}$, 자기장은 무시). $t=0$ 에 $\lvert\uparrow\downarrow\rangle$ 이면 (1) 시간 $t$ 에 $\lvert\downarrow\uparrow\rangle$ 에 있을 확률, (2) 두 스핀이 처음으로 완전히 맞바뀌는 시간을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sin^2(At/2\hbar)$ (2) $t=\pi\hbar/A=2.1\ \mathrm{ns}$

(1) $\lvert\uparrow\downarrow\rangle=(\lvert1,0\rangle+\lvert0,0\rangle)/\sqrt2$ 이고 두 상태의 에너지는 $A/4$, $-3A/4$ 이다. 시간 $t$ 뒤 $\tfrac{1}{\sqrt2}(e^{-iAt/4\hbar}\lvert1,0\rangle+e^{3iAt/4\hbar}\lvert0,0\rangle)$ 에서 $\lvert\downarrow\uparrow\rangle$ 의 진폭은 $\tfrac12(e^{-iAt/4\hbar}-e^{3iAt/4\hbar})$, 제곱은 $\tfrac12(1-\cos(At/\hbar))=\sin^2(At/2\hbar)$.
(2) $At/2\hbar=\pi/2$: $t=\pi\times1.055\times10^{-34}/(1.0\times10^{-6}\times1.602\times10^{-19})=2.1\times10^{-9}\ \mathrm{s}$. 결합을 이 시간만큼만 켜면 두 큐비트의 상태를 맞바꾸는 '스왑 게이트'가 된다. 절반의 시간이면 두 스핀을 얽는 게이트가 된다.

</details>

### 융합·서술형

**10.** 자유 전자의 빔으로 슈테른–게를라흐 실험을 하면 스핀에 의한 갈라짐을 볼 수 없는 까닭을 정량적으로 설명하시오. 속력 $1.0\times10^5\ \mathrm{m/s}$ 의 전자가 $B\approx1\ \mathrm{T}$, $G=100\ \mathrm{T/m}$ 인 장치를 지난다고 보고 두 힘의 크기를 비교하고, 로런츠 힘이 빔 전체를 똑같이 휘게 할 뿐이라면 왜 문제가 되는지(장의 불균일과 $\nabla\cdot\mathbf B=0$)를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 스핀 힘 $\mu_BG\approx9\times10^{-22}\ \mathrm{N}$, 로런츠 힘 $evB\approx1.6\times10^{-14}\ \mathrm{N}$ 로 약 $10^7$ 배 차이. 로런츠 힘의 자리 의존성이 스핀 갈라짐보다 큰 빔 번짐을 만든다.

로런츠 힘이 모든 전자에 똑같다면 빔 전체가 휘기만 하고 갈라짐은 남는다. 그러나 장에 기울기 $G$ 가 있으면 $\nabla\cdot\mathbf B=0$ 때문에 가로 방향에도 같은 크기의 기울기가 있고, 빔 폭 $\delta x$ 안에서 $B$ 가 $G\,\delta x$ 만큼 달라진다. 로런츠 힘의 차이 $evG\,\delta x$ 가 스핀 힘 $\mu_BG$ 보다 작으려면 $\delta x<\mu_B/ev=\hbar/2m_ev$ 이어야 하는데, 이것은 전자의 드브로이 파장 $\lambda=h/m_ev$ 의 $1/4\pi$ 이다(여기서 $\lambda\approx7\ \mathrm{nm}$, $\delta x<0.6\ \mathrm{nm}$). 빔 폭을 드브로이 파장보다 좁게 만들면 불확정성 원리로 가로 운동량이 $\hbar/\delta x$ 정도 퍼져 빔이 회절로 빠르게 넓어지고, 넓어진 빔에서는 다시 로런츠 힘의 차이가 커지므로 갈라짐이 번짐에 묻힌다(보어와 파울리가 제시한 논증의 요지).

**채점 포인트** ① 두 힘의 크기 비교(수치) ② 로런츠 힘 자체가 아니라 그 자리 의존성이 문제임 ③ $\nabla\cdot\mathbf B=0$ 으로 가로 기울기가 생김 ④ 필요한 빔 폭이 드브로이 파장 크기라는 불확정성 결론

</details>

**11.** MRI는 $z$ 방향 기울기 $G=10\ \mathrm{mT/m}$ 를 걸어 공명 진동수가 자리마다 다르게 한 뒤, 진동수를 고른 펄스로 한 단면만 들뜨게 한다. 예제 7의 펄스($B_1=5.0\ \mu\mathrm{T}$)를 쓸 때, 뒤집힐 확률의 최댓값이 $\tfrac12$ 이상인 단면의 두께를 구하고, 단면을 얇게 하는 두 가지 방법을 쓰시오.

<!-- 그림 요청: 문제 11의 단면 선택 개념도. 왼쪽: 사람 몸통을 옆에서 본 윤곽과 z 축(머리 → 발), 그 옆에 B_z(z) = B₀ + Gz 가 z 에 대해 기울어진 직선 그래프. 오른쪽: 공명 진동수 축에 펄스가 덮는 진동수 띠(가운데 ω, 폭은 문자 "2Ω" 로만 표시)를 그리고, 그 띠가 몸통에서 얇은 판 하나에 대응하는 모습을 점선으로 연결. 두께 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** $1.0\ \mathrm{mm}$; $G$ 를 키우거나 $B_1$ 을 줄이고 펄스를 길게 한다

$P_\text{max}\ge\tfrac12$ 은 $\lvert\Delta\rvert\le\Omega$ 이다. 자리 $z$ 의 어긋남은 $\lvert\Delta\rvert=\gamma_pG\lvert z-z_0\rvert$ 이므로 두께는 $2\Omega/\gamma_pG=2B_1/G=2\times5.0\times10^{-6}/0.010=1.0\times10^{-3}\ \mathrm{m}$. 진동수로 보면 $1\ \mathrm{mm}$ 당 $42.58\ \mathrm{MHz/T}\times0.010\ \mathrm{T/m}\times10^{-3}\ \mathrm{m}=426\ \mathrm{Hz}$ 이고 펄스의 띠 폭 $2\Omega/2\pi=426\ \mathrm{Hz}$ 와 같다. 두께 $2B_1/G$ 에서 기울기를 키우거나 $B_1$ 을 줄이면 얇아지는데, $B_1$ 을 줄이면 같은 펄스 각을 위해 펄스가 길어진다.

**채점 포인트** ① 반치폭 조건 $\lvert\Delta\rvert\le\Omega$ ② 진동수 차를 위치로 바꾸기 ③ $2B_1/G=1.0\ \mathrm{mm}$ ④ 두 방법과 그 대가(펄스 시간)

</details>

**12.** "전자는 작은 공이 자전하는 것"이라는 그림을 정량적으로 검토하시오. 전자를 고전 전자 반지름 $r_e=2.82\ \mathrm{fm}$ 의 균일한 공으로 보고 각운동량 $\hbar/2$ 를 갖게 하려면 적도의 속력이 얼마여야 하는가? 이 그림이 설명하지 못하는 다른 사실도 하나 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 $5\times10^{10}\ \mathrm{m/s}$ (빛의 약 170배)

균일한 공의 관성 모멘트 $\tfrac25m_er_e^2$ 에서 $\tfrac25m_er_e^2\omega=\hbar/2$, 적도 속력 $v=\omega r_e=\dfrac{5\hbar}{4m_er_e}=\dfrac{5\times1.055\times10^{-34}}{4\times9.109\times10^{-31}\times2.82\times10^{-15}}=5.1\times10^{10}\ \mathrm{m/s}$. 빛보다 훨씬 빠르므로 불가능하다. 또 도는 전하 분포는 질량과 전하의 분포가 같으면 언제나 $g=1$ (전자기학 4)을 주므로 $g_e\approx2$ 를 설명하지 못한다. 반정수 각운동량이 $2\pi$ 회전에 부호를 바꾼다는 것(③)도 공간 속의 회전 운동으로는 설명할 수 없다.

**채점 포인트** ① 관성 모멘트로 속력 계산 ② 광속과 비교 ③ $g$ 인자 또는 반정수·$4\pi$ 주기 중 하나로 반박

</details>

### 실력 다지기

**13.** 반도체 양자점의 전자 스핀에 공명 마이크로파 펄스를 길이 $t$ 만큼 건 뒤 스핀이 뒤집힌 확률을 쟀다(모의 자료).

| $t$ (ns) | 0 | 40 | 80 | 120 | 160 | 200 | 240 | 280 | 320 | 360 | 400 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $P$ | 0.02 | 0.08 | 0.36 | 0.64 | 0.86 | 0.94 | 0.82 | 0.63 | 0.37 | 0.22 | 0.12 |

(1) $\pi$ 펄스와 $\pi/2$ 펄스의 길이, 라비 진동수 $\Omega/2\pi$ 를 어림하시오. (2) 이 전자의 $g$ 를 2.0 으로 보고 회전 장의 세기 $B_1$ 을 구하시오. (3) 최댓값이 1에 못 미치고 $t=400\ \mathrm{ns}$ 의 최솟값이 0까지 내려가지 않는 까닭을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $t_\pi\approx200\ \mathrm{ns}$, $t_{\pi/2}\approx100\ \mathrm{ns}$, $\Omega/2\pi\approx2.5\ \mathrm{MHz}$ (2) 약 $0.09\ \mathrm{mT}$ (3) 결어긋남(라비 진동의 감쇠)

(1) 첫 최대가 $200\ \mathrm{ns}$ 근처이고 $P$ 가 $0.5$ 를 지나는 시간이 약 $100\ \mathrm{ns}$ 이다. $\Omega t_\pi=\pi$ 에서 $\Omega=\pi/200\ \mathrm{ns}=1.57\times10^7\ \mathrm{rad/s}$, $\Omega/2\pi=2.5\ \mathrm{MHz}$.
(2) $B_1=\Omega/\lvert\gamma\rvert$, $\lvert\gamma\rvert\approx g\mu_B/\hbar=1.76\times10^{11}\ \mathrm{rad\,s^{-1}T^{-1}}$ 이므로 $B_1\approx8.9\times10^{-5}\ \mathrm{T}$.
(3) 라비 공식은 진폭이 줄지 않지만, 실제로는 주위 핵스핀이 만드는 요동하는 장 때문에 공명 진동수가 측정마다 조금씩 달라지고(어긋남이 섞임) 에너지 이완도 있어 진동이 $\tfrac12$ 쪽으로 감쇠한다. 감쇠 시간이 펄스 하나의 길이보다 훨씬 길어야 쓸 만한 큐비트이다.

</details>

**14.** 스핀 1인 입자 빔(예: $m=+1$ 로 고른 상태)을 $z$ 축과 각 $\beta$ 를 이루는 분석기(세 갈래로 가른다)에 넣는다. 「각운동량」의 회전 행렬 $d^1(\beta)$ 의 첫째 열 $\big(\tfrac{1+\cos\beta}{2},\ \tfrac{\sin\beta}{\sqrt2},\ \tfrac{1-\cos\beta}{2}\big)$ 을 써서 $\beta=60°$ 와 $90°$ 에서 세 통로의 확률을 구하고, 같은 각도의 스핀 1/2 결과와 비교하시오.

<!-- 그림 요청: 문제 14의 장치. "m = +1 (z)" 빔이 왼쪽에서 들어가 z 축과 β 만큼 기운 분석기 상자로 들어가고, 상자에서 세 출구(m′ = +1, 0, −1)가 부채꼴로 나와 계수기 세 개에 닿는다. 상자 위에 z 축과 분석기 축 n̂ 사이의 각 β 를 표시. 확률은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** $\beta=60°$: $\tfrac{9}{16},\tfrac38,\tfrac{1}{16}$; $\beta=90°$: $\tfrac14,\tfrac12,\tfrac14$. 스핀 1/2 은 $\tfrac34,\tfrac14$ 와 $\tfrac12,\tfrac12$.

확률은 성분의 제곱이다. $60°$: $(0.75)^2$, $(0.866/1.414)^2=0.375$, $(0.25)^2$. $90°$: $\tfrac14,\tfrac12,\tfrac14$. 합은 늘 1이다. 스핀 1의 $m=+1$ 확률 $\big(\tfrac{1+\cos\beta}{2}\big)^2=\cos^4(\beta/2)$ 는 스핀 1/2 의 위 확률 $\cos^2(\beta/2)$ 의 제곱이다. 스핀 1의 $\lvert1,1\rangle$ 이 두 스핀 1/2 의 $\lvert\uparrow\uparrow\rangle$ 과 같은 방식으로 돌기 때문이다(⑦: $\lvert1,1\rangle=\lvert\uparrow\uparrow\rangle$).

</details>

**15.** 전자의 $p$ 상태에서 각도 분포를 비교하자. 스핀은 재지 않고 전자의 방향만 본다고 하면 각도 확률 밀도는 두 스핀 성분의 $\lvert Y\rvert^2$ 을 클렙슈–고르단 계수의 제곱으로 가중해 더한 것이다. (1) $\lvert j=\tfrac12,m_j=\tfrac12\rangle$ 과 (2) $\lvert\tfrac32,\tfrac12\rangle$ 의 각도 분포를 $\lvert Y_1^0\rvert^2=\tfrac{3}{4\pi}\cos^2\theta$, $\lvert Y_1^{\pm1}\rvert^2=\tfrac{3}{8\pi}\sin^2\theta$ 로 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\dfrac{1}{4\pi}$ (등방) (2) $\dfrac{1+3\cos^2\theta}{8\pi}$

예제 10에서 $\lvert\tfrac12,\tfrac12\rangle=\sqrt{\tfrac23}\lvert1\rangle\lvert\downarrow\rangle-\sqrt{\tfrac13}\lvert0\rangle\lvert\uparrow\rangle$ 이므로 분포는 $\tfrac23\cdot\tfrac{3}{8\pi}\sin^2\theta+\tfrac13\cdot\tfrac{3}{4\pi}\cos^2\theta=\tfrac{1}{4\pi}$. $\lvert\tfrac32,\tfrac12\rangle$ 은 계수 제곱이 $\tfrac23$ ($m_l=0$), $\tfrac13$ ($m_l=1$)이므로 $\tfrac{1}{2\pi}\cos^2\theta+\tfrac{1}{8\pi}\sin^2\theta$. 두 스핀 성분은 직교하므로 간섭 항이 없다. $p_{1/2}$ 전자는 $p$ 오비탈인데도 구 대칭으로 퍼져 있다. $j=\tfrac12$ 상태에는 특정 방향을 가리킬 '사극자' 성질이 없기 때문이다.

</details>

**16.** 라비 공식에서 어긋남 $\Delta$ 를 아는 두 펄스로 다음을 하였다: (가) 공명 $\pi/2$ 펄스를 걸고, (나) 시간 $\tau$ 동안 기다린 뒤, (다) 같은 $\pi/2$ 펄스를 다시 건다(**램지 방법**). 펄스가 아주 짧아 펄스 동안의 어긋남은 무시할 수 있고, 회전 틀에서 기다리는 동안의 해밀토니안은 $\tfrac\hbar2\Delta\sigma_z$, 펄스는 $e^{i\pi\sigma_x/4}$ 이다. (1) 마지막에 스핀이 뒤집혀 있을 확률을 $\Delta\tau$ 로 구하시오. (2) 세슘 원자시계에서 $\tau=10\ \mathrm{ms}$ 일 때 가운데 무늬의 반치폭(Hz)과, $9\,192\,631\,770\ \mathrm{Hz}$ 에 대한 비를 구하시오.

<!-- 그림 요청: 문제 16의 램지 펄스열. 가로축 시간. 폭이 좁은 직사각형 펄스 두 개("π/2") 사이에 길이 τ 의 빈 구간("자유 세차")을 두고, 각 구간 아래에 블로흐 구 작은 그림 세 개: (1) 북극 → 적도의 +y′ 방향으로 눕는 화살표, (2) 적도에서 각 Δτ 만큼 도는 화살표(각은 문자로만), (3) 두 번째 펄스 뒤의 화살표(위치는 '?'). 결과 확률은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $P=\cos^2(\Delta\tau/2)$ (2) 반치폭 $50\ \mathrm{Hz}$, 비 $5.4\times10^{-9}$

(1) $R=e^{i\pi\sigma_x/4}=(\hat 1+i\sigma_x)/\sqrt2$, $F=\mathrm{diag}(e^{-i\Delta\tau/2},e^{i\Delta\tau/2})$. $R\lvert\uparrow\rangle=(1,\ i)/\sqrt2$, $F$ 를 걸면 $(e^{-i\Delta\tau/2},\ ie^{i\Delta\tau/2})/\sqrt2$. 다시 $R$ 을 걸면 아래 성분은 $\tfrac12(ie^{-i\Delta\tau/2}+ie^{i\Delta\tau/2})=i\cos(\Delta\tau/2)$, 확률 $\cos^2(\Delta\tau/2)$. $\Delta=0$ 이면 두 $\pi/2$ 가 합쳐 $\pi$ 펄스가 되어 1이다.
(2) $\cos^2(\Delta\tau/2)=\tfrac12$ 은 $\Delta\tau=\pm\pi/2$, 반치폭 $\Delta=\pi/\tau$, 진동수로 $1/2\tau=50\ \mathrm{Hz}$. 비 $50/9.19\times10^9=5.4\times10^{-9}$. 한 번의 긴 펄스(길이 $\tau$)보다 무늬가 좁고, 기다리는 동안에는 장을 걸지 않으므로 장에 의한 이동도 없다.

**채점 포인트** ① 세 연산자의 순서 곱 ② $\cos^2(\Delta\tau/2)$ 와 $\Delta=0$ 점검 ③ 반치폭 $1/2\tau$ 계산

</details>

### 도전

**17.** $j_1=l$ 과 $j_2=\tfrac12$ 를 더한 $\lvert l+\tfrac12,m\rangle=a\,\lvert m-\tfrac12\rangle\lvert\uparrow\rangle+b\,\lvert m+\tfrac12\rangle\lvert\downarrow\rangle$ 의 계수를 다음 순서로 구하시오. (1) $\hat J^2=\hat L^2+\hat S^2+2\hat L_z\hat S_z+\hat L_+\hat S_-+\hat L_-\hat S_+$ 를 이 상태에 작용시켜 $a$, $b$ 가 따르는 2×2 고유값 방정식을 쓰시오. (2) 고유값 $(l+\tfrac12)(l+\tfrac32)\hbar^2$ 에 대한 해를 구해 ⑧의 표와 일치함을 보이시오. (3) 다른 고유값이 $j=l-\tfrac12$ 에 해당함을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $a=\sqrt{\dfrac{l+m+\frac12}{2l+1}}$, $b=\sqrt{\dfrac{l-m+\frac12}{2l+1}}$

(1) $\hbar^2$ 단위로, $\lvert m-\tfrac12\rangle\lvert\uparrow\rangle$ 에서 대각 원소는 $l(l+1)+\tfrac34+(m-\tfrac12)$, $\lvert m+\tfrac12\rangle\lvert\downarrow\rangle$ 에서는 $l(l+1)+\tfrac34-(m+\tfrac12)$. 비대각 원소는 $\hat L_-\hat S_+$ 가 $\lvert m+\tfrac12\rangle\lvert\downarrow\rangle$ 을 $\sqrt{l(l+1)-(m+\tfrac12)(m-\tfrac12)}\,\lvert m-\tfrac12\rangle\lvert\uparrow\rangle$ 로 보내므로 $c\equiv\sqrt{(l+\tfrac12)^2-m^2}$ 이다.
(2) $l(l+1)+\tfrac34=(l+\tfrac12)^2+\tfrac12$ 을 쓰면 고유값 방정식에서 $\lambda=(l+\tfrac12)(l+\tfrac32)=(l+\tfrac12)^2+(l+\tfrac12)$ 일 때 첫 줄은 $[\,m-(l+\tfrac12)\,]a+cb=0$, 곧 $b/a=\dfrac{l+\frac12-m}{\sqrt{(l+\frac12-m)(l+\frac12+m)}}=\sqrt{\dfrac{l-m+\frac12}{l+m+\frac12}}$. 정규화하면 위 답. $l=1$, $m=\tfrac12$ 이면 $a=\sqrt{2/3}$, $b=\sqrt{1/3}$ 로 예제 10과 같다.
(3) 대각합이 $2(l+\tfrac12)^2$ 이므로 다른 고유값은 $2(l+\tfrac12)^2-(l+\tfrac12)^2-(l+\tfrac12)=(l-\tfrac12)(l+\tfrac12)$, 곧 $j(j+1)$ 에서 $j=l-\tfrac12$. 고유 벡터는 직교하는 $(-b,a)$ 이고 콘던–쇼틀리 약속($\lvert l\rangle$ 성분, 곧 $\lvert m+\tfrac12\rangle\lvert\downarrow\rangle$ 쪽이 꼭대기에서 양수)으로 부호를 정하면 ⑧의 표가 된다.

**채점 포인트** ① 대각·비대각 원소를 바르게 구함 ② 고유값 방정식에서 비 $b/a$ ③ 정규화와 예제 10 점검 ④ 다른 고유값과 부호 약속

</details>

**18.** 수소 원자의 바닥 상태에서 전자와 양성자의 스핀은 $\hat H_\text{hf}=\dfrac{A}{\hbar^2}\hat{\mathbf S}_e\cdot\hat{\mathbf S}_p$ 로 결합해 있고, 그 갈라짐이 진동수 $1420\ \mathrm{MHz}$ (21 cm 선)에 해당한다. 여기에 약한 자기장 $B$ 를 $z$ 방향으로 걸면 제이만 항 $\tfrac{g_e\mu_B}{\hbar}B\hat S_{ez}$ 가 더해진다(양성자의 제이만 항은 658 배 작아 무시). (1) 곱 기저에서 $m=m_e+m_p=\pm1$ 인 상태의 에너지를 구하시오. (2) $m=0$ 인 두 상태 사이의 2×2 행렬을 쓰고 고유값을 구하시오. (3) $B\to0$ 과 $g_e\mu_BB\gg A$ 의 두 극한에서 고유 상태가 각각 무엇이 되는지 설명하시오. (4) $A$ 를 $\mu\mathrm{eV}$ 로 구하고, 두 극한이 바뀌는 자기장의 크기를 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $E_{\pm1}=\tfrac A4\pm\tfrac12g_e\mu_BB$ (2) $\begin{pmatrix}-\frac A4+\frac{\varepsilon}{2}&\frac A2\\ \frac A2&-\frac A4-\frac{\varepsilon}{2}\end{pmatrix}$ ($\varepsilon\equiv g_e\mu_BB$, 기저 $\lvert\uparrow\downarrow\rangle$, $\lvert\downarrow\uparrow\rangle$, 앞이 전자), 고유값 $-\tfrac A4\pm\tfrac12\sqrt{A^2+\varepsilon^2}$ (3) 아래 (4) $A=5.87\ \mu\mathrm{eV}$, 약 $0.05\ \mathrm{T}$

(1) $\lvert\uparrow\uparrow\rangle$: $\hat{\mathbf S}_e\cdot\hat{\mathbf S}_p=\tfrac{\hbar^2}{4}$ 이고 $\hat S_{ez}=\tfrac\hbar2$. $\lvert\downarrow\downarrow\rangle$ 은 제이만 항의 부호만 반대.
(2) ⑦의 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2$ 행렬의 가운데 블록에 제이만 항 $\pm\varepsilon/2$ 를 더한 것이다. 대각합 $-A/2$, 고유값은 평균 $-A/4$ 에서 $\pm\tfrac12\sqrt{A^2+\varepsilon^2}$ 이다(디딤돌 1).
(3) $B\to0$: 고유값 $A/4$ (삼중항 $\lvert1,0\rangle$)와 $-3A/4$ (단일항). 에너지 고유 상태는 결합 기저이고 좋은 양자수는 전체 스핀 $s$, $m$ 이다. $\varepsilon\gg A$: 비대각 원소가 상대적으로 작아져 고유 상태는 곱 상태 $\lvert\uparrow\downarrow\rangle$, $\lvert\downarrow\uparrow\rangle$ 에 가까워지고, 좋은 양자수는 $m_e$, $m_p$ 이다. 상호작용의 세기에 따라 '좋은 양자수'가 바뀌는 예이며, ⑨의 $\mathbf J=\mathbf L+\mathbf S$ 와 자기장 사이에서도 똑같은 일이 일어난다(「시간 무관 섭동 이론」의 제이만 효과).
(4) 갈라짐 $A=h\nu=6.626\times10^{-34}\times1.420\times10^9/1.602\times10^{-19}=5.87\times10^{-6}\ \mathrm{eV}$. 교차는 $\varepsilon\sim A$, 곧 $B\sim A/g_e\mu_B=5.87\times10^{-6}\times1.602\times10^{-19}/(2.0023\times9.274\times10^{-24})\approx0.05\ \mathrm{T}$.

**채점 포인트** ① $m=\pm1$ 상태의 에너지 ② $m=0$ 블록과 고유값 ③ 두 극한에서의 고유 상태와 좋은 양자수 ④ $A$ 와 교차 자기장의 수치

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 슈테른–게를라흐 장치는 $\hat H=-\hat{\boldsymbol\mu}\cdot\mathbf B$ 의 기울기로 $\hat\mu_z$ 에 비례하는 힘을 주어 스핀과 위치를 짝짓는다. 두 갈래는 $s=\tfrac12$, 곧 스핀의 상태 공간이 2차원이라는 뜻이다. $\hat{\boldsymbol\mu}=\gamma\hat{\mathbf S}$ 이고 전자는 $\gamma_e=-g_ee/2m_e<0$ 이다.
- 스핀 연산자는 $\hat{\mathbf S}=\tfrac\hbar2\boldsymbol\sigma$ 이고 파울리 행렬은 $\sigma_i\sigma_j=\delta_{ij}+i\epsilon_{ijk}\sigma_k$ 를 따른다. 모든 2×2 에르미트 행렬은 $a_0+\mathbf a\cdot\boldsymbol\sigma$ 로, 고유값은 $a_0\pm\lvert\mathbf a\rvert$ 이다.
- 모든 스피너는 블로흐 구 위의 한 방향 $\hat{\mathbf n}$ 으로 '위'인 상태 $(\cos\tfrac\theta2,\ e^{i\phi}\sin\tfrac\theta2)$ 이고, 각 $\Theta$ 만큼 다른 방향으로 재면 위가 나올 확률은 $\cos^2(\Theta/2)$ 이다. 스피너는 $2\pi$ 회전에 부호가 바뀐다.
- 연속 장치에서 측정은 상태를 투영하고, 기록 없이 다시 합친 통로는 간섭해 처음 상태를 되살린다. 측정 가설의 세 요소(고유값, 보른 규칙, 투영)가 모두 드러난다.
- 균일한 장 속의 스핀은 $\omega_0=\gamma B_0$ 로 세차한다(각속도 벡터 $-\gamma\mathbf B$, 양성자는 위에서 보아 시계 방향). 기댓값은 고전 식 $d\langle\hat{\mathbf S}\rangle/dt=\gamma\langle\hat{\mathbf S}\rangle\times\mathbf B$ 를 정확히 따른다.
- 회전하는 장은 회전 틀에서 멈추고, 유효 장 속의 세차로 라비 공식 $P=\tfrac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\tfrac{Wt}{2}$ 가 나온다. 공명에서 $\pi/2$·$\pi$ 펄스로 스핀을 눕히거나 뒤집고, 공명선의 반치폭은 $2\Omega$ 이다.
- 두 스핀 1/2 은 삼중항($s=1$, 대칭)과 단일항($s=0$, 반대칭)으로 나뉘고 $\hat{\mathbf S}_1\cdot\hat{\mathbf S}_2=\tfrac14\hbar^2$, $-\tfrac34\hbar^2$ 이다. 단일항은 방향이 없는 얽힌 상태이다.
- 각운동량을 더하면 $j=j_1+j_2,\dots,\lvert j_1-j_2\rvert$ 가 한 번씩 나오고, 결합 상태는 클렙슈–고르단 계수로 곱 상태에 전개된다. 꼭대기에서 사다리로 내려가고 직교 조건으로 다음 꼭대기를 찾아 만든다.
- $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 의 상태는 $j=l\pm\tfrac12$ 이고, 해밀토니안에 $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 가 있으면 좋은 양자수는 $m_l$, $m_s$ 가 아니라 $j$, $m_j$ 이다.

| 주요 식 | 내용 |
|---|---|
| $\hat{\mathbf S}=\tfrac\hbar2\boldsymbol\sigma$, $\hat S^2=\tfrac34\hbar^2$ | 스핀 1/2 의 연산자 |
| $(\mathbf a\cdot\boldsymbol\sigma)(\mathbf b\cdot\boldsymbol\sigma)=\mathbf a\cdot\mathbf b+i(\mathbf a\times\mathbf b)\cdot\boldsymbol\sigma$ | 파울리 행렬의 곱 |
| $\chi_+^{(n)}=(\cos\tfrac\theta2,\ e^{i\phi}\sin\tfrac\theta2)$ | $\hat{\mathbf n}$ 방향 고유 스피너 |
| $P=\cos^2(\Theta/2)$ | 기울인 분석기의 통과 확률 |
| $e^{-i\alpha\hat{\mathbf n}\cdot\boldsymbol\sigma/2}=\cos\tfrac\alpha2-i\sin\tfrac\alpha2\,\hat{\mathbf n}\cdot\boldsymbol\sigma$ | 스피너의 회전 |
| $\hat H=-\gamma\mathbf B\cdot\hat{\mathbf S}$, $\omega_0=\gamma B_0$ | 라모어 세차 |
| $\tilde H=\tfrac\hbar2(\Delta\sigma_z-\Omega\sigma_x)$, $\Omega=\lvert\gamma\rvert B_1$ | 회전 틀의 해밀토니안 |
| $P(t)=\dfrac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\dfrac{\sqrt{\Omega^2+\Delta^2}\,t}{2}$ | 라비 공식 |
| $\lvert1,0\rangle=\tfrac{1}{\sqrt2}(\lvert\uparrow\downarrow\rangle+\lvert\downarrow\uparrow\rangle)$, $\lvert0,0\rangle=\tfrac{1}{\sqrt2}(\lvert\uparrow\downarrow\rangle-\lvert\downarrow\uparrow\rangle)$ | 삼중항과 단일항 |
| $\lvert jm\rangle=\sum\langle j_1m_1j_2m_2\vert jm\rangle\lvert j_1m_1\rangle\lvert j_2m_2\rangle$ | 클렙슈–고르단 전개 |
| $\hat{\mathbf L}\cdot\hat{\mathbf S}=\tfrac12(\hat J^2-\hat L^2-\hat S^2)$ | 좋은 양자수 $j$, $m_j$ |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 스핀(spin) | 공간 운동과 무관한 입자의 고유 각운동량. 전자는 $s=\tfrac12$ |
| 슈테른–게를라흐 장치 | 불균일한 자기장으로 원자를 $\hat\mu_z$ 에 따라 가르는 장치 |
| 자기 회전 비율 $\gamma$ | 자기 모멘트와 각운동량의 비, $\gamma=gq/2m$ |
| $g$ 인자 | 자기 회전 비율을 $q/2m$ 단위로 잰 값. 전자 2.0023 |
| 파울리 행렬 | $\hat{\mathbf S}=\tfrac\hbar2\boldsymbol\sigma$ 인 세 2×2 행렬 |
| 스피너 | 스핀 1/2 상태를 나타내는 두 성분 열벡터 |
| 블로흐 구 | 스핀 1/2 상태와 단위 구면의 점을 짝지은 그림 |
| 라모어 세차 | 자기장 속에서 스핀 기댓값이 장 둘레를 $\omega_0=\gamma B_0$ 로 도는 운동 |
| 회전 틀 | 회전 장과 함께 도는 틀. 시간에 무관한 유효 해밀토니안을 준다 |
| 라비 진동 | 공명 근처의 회전 장에 의해 두 준위의 확률이 오가는 진동 |
| 어긋남 $\Delta$ | 구동 진동수와 공명 진동수의 차 $\omega-\omega_0$ |
| $\pi/2$ 펄스·$\pi$ 펄스 | 스핀을 $90°$ 눕히는·$180°$ 뒤집는 공명 펄스 |
| 삼중항·단일항 | 두 스핀 1/2 의 전체 스핀 $s=1$ (3개)과 $s=0$ (1개) 상태 |
| 곱 공간 | 두 계의 상태 공간을 곱한 공간. 차원은 두 차원의 곱 |
| 클렙슈–고르단 계수 | 결합 상태를 곱 상태로 전개하는 계수 $\langle j_1m_1j_2m_2\vert jm\rangle$ |
| 좋은 양자수 | 해밀토니안과 교환하는 관측량의 양자수. 에너지 고유 상태의 이름 |

### 다음 단원으로

이 단원에서 두 스핀을 더해 삼중항(대칭)과 단일항(반대칭)을 만들었다. 두 입자가 **같은 종류**의 입자이면 이 대칭성은 선택 사항이 아니다. 전자 둘의 전체 파동 함수는 맞바꿈에 대해 반드시 반대칭이어야 하므로, 스핀이 삼중항이면 공간 부분은 반대칭, 단일항이면 대칭이어야 한다. 이 짝짓기가 전자들을 떼어 놓거나 모으며 '교환 힘'을 만들고, 헬륨의 파라·오르토 상태와 주기율표, 금속의 자유 전자 기체를 정한다. 다음 단원 「동일 입자」에서 이 이야기를 이어 간다. ⑨에서 미뤄 둔 스핀–궤도 결합의 크기와 미세 구조는 그다음 「시간 무관 섭동 이론」에서, 라비 진동을 일반 2준위 원자와 빛으로 넓히는 일은 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 계산한다.
