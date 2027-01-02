# 양자역학 9. 시간 무관 섭동 이론 — 작은 항이 축퇴를 풀고 수소 스펙트럼의 잔무늬를 그린다
<!-- prev: qmech-8, qmech-7, qmech-6, pchem-9 -->
<!-- next: qmech-10 -->

> [!NOTE]
> **이 단원의 범위**
> - 비축퇴 섭동 이론: 디랙 표기로 쓴 차수별 방정식, 1차 에너지, 1차 파동 함수, 2차 에너지, 수렴 조건과 엄밀해와의 비교
> - 쉬운 계로 연습하기: 무한 우물 바닥의 턱, 조화 진동자의 $x^3$·$x^4$ 비조화 항, 균일한 전기장 속 진동자
> - 축퇴 섭동 이론: 축퇴 부분 공간의 행렬 $W_{ij}$ 대각화, 섭동과 교환하는 에르미트 연산자로 '좋은' 상태 고르기
> - 수소 원자의 미세 구조: 상대론적 운동 에너지 보정, 스핀–궤도 결합(토머스 인자), 결과 식 $E_{nj}$
> - 제이만 효과: 약한 장(랑데 $g_J$), 강한 장(파셴–바크), 중간 장($n=2$ 의 8×8 행렬 대각화)
> - 초미세 갈라짐과 21 cm 선, 슈타르크 효과(바닥 상태의 2차 효과와 $n=2$ 의 1차 효과)

**학습 목표**

1. $\hat H=\hat H^0+\lambda\hat H'$ 의 고유값 문제를 $\lambda$ 의 차수별로 나누어 1차 에너지, 1차 파동 함수, 2차 에너지 식을 디랙 표기로 유도하고, 전개가 믿을 만한 조건 $\lvert H'_{mn}\rvert\ll\lvert E_n^0-E_m^0\rvert$ 를 설명할 수 있다.
2. 무한 우물의 턱, 비조화 진동자, 전기장 속 진동자에서 섭동 보정을 계산하고 엄밀해·수치해와 비교해 근사가 무너지는 지점을 찾을 수 있다.
3. 축퇴 준위에서는 부분 공간의 행렬 $W_{ij}$ 를 대각화해야 하는 까닭을 보이고, 섭동과 교환하는 에르미트 연산자로 '좋은' 상태를 미리 고를 수 있다.
4. 상대론 보정과 스핀–궤도 결합을 SI 단위로 유도해 수소 원자의 미세 구조 $E_{nj}$ 를 얻고, $n=2$ 의 갈라짐을 GHz 단위로 계산할 수 있다.
5. 약한 장·강한 장·중간 장의 제이만 효과에서 각각 무엇이 '좋은' 양자수인지 가려 준위를 계산하고, 랑데 $g_J$ 를 투영 정리와 클렙슈–고르단 계수로 확인할 수 있다.
6. 접촉 상호작용으로 수소 바닥 상태의 초미세 갈라짐을 계산해 21 cm 선을 얻고, 슈타르크 효과에서 바닥 상태의 편극률과 $n=2$ 의 1차 갈라짐을 구할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 물리화학 9의 섭동 맛보기와 헬륨, 진동자의 행렬 원소, 수소 원자의 기댓값, 스핀과 $\mathbf{J}=\mathbf{L}+\mathbf{S}$ |
| STEP 2. 기초 다지기 | 완전성 관계와 투영 연산자, 2×2 행렬의 엄밀해와 그 전개, 원자 물리의 에너지 눈금, $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 와 클렙슈–고르단 계수 |
| STEP 3. 핵심 개념 | 차수별 방정식 → 1차 파동 함수와 2차 에너지 → 진동자 연습 → 수렴과 한계 → 축퇴와 좋은 상태 → 미세 구조(상대론·스핀–궤도·결과) → 제이만(약한 장·강한 장·중간 장) → 초미세 → 슈타르크 |
| STEP 4. 오개념 바로잡기 | "2차 보정은 늘 음수이다", "축퇴가 있어도 비축퇴 식을 쓰면 된다", "약한 장에서 $m_l$, $m_s$ 가 좋은 양자수이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 디랙 방정식과 램 이동, 섭동 급수의 발산과 점근 급수, 판데르발스 힘 |
| STEP 6. 생활·산업·진로 | 원자 시계와 자기장 센서, 전파 천문학의 21 cm 선, 양자점의 슈타르크 조율, 계산 화학의 섭동 방법 |

---

## 🗺️ 단원 들어가기

수소 원자의 에너지는 $-13.6\ \mathrm{eV}/n^2$ 이고 $n=2$ 준위에는 상태가 여덟 개(스핀 포함) 축퇴해 있다. 이것은 「3차원 문제와 수소 원자」에서 정확히 풀었다. 그런데 분해능이 좋은 분광기로 발머 계열의 붉은 선 Hα 를 보면 한 줄이 아니라 0.3 cm⁻¹ 남짓 떨어진 여러 줄의 묶음이다. 자기장을 걸면 줄이 더 쪼개지고, 그 쪼개지는 모양은 자기장이 세지면서 완전히 달라진다. 수소 원자는 정말 '정확히 풀린' 문제였을까?

답은 이렇다. 우리가 푼 해밀토니안은 진짜 해밀토니안의 **가장 큰 부분**이었다. 빠뜨린 항들, 곧 상대론적 운동 에너지, 전자 스핀과 궤도 운동의 자기 상호작용, 양성자 스핀의 자기장, 바깥에서 건 장은 모두 $13.6\ \mathrm{eV}$ 에 비해 1만 배에서 수백만 배 작다. 작은 항을 정확히 풀 필요는 없다. 풀린 문제의 상태들로 그 작은 항의 **평균**을 내고, 필요하면 상태가 조금씩 섞이는 효과를 더하면 된다. 이것이 **섭동 이론(perturbation theory)** 이다.

물리화학 「다전자 원자와 화학 결합」에서 바닥 상태 하나에 대해 이 생각을 맛보았다. 이 단원에서는 디랙 표기로 일반 준위의 식을 세우고, 쉬운 계에서 엄밀해와 숫자로 겨루어 근사의 힘과 한계를 확인한 뒤, 축퇴가 있을 때 무엇이 달라지는지를 밝힌다. 그 도구를 들고 수소 원자로 돌아가 미세 구조, 제이만 효과, 21 cm 선, 슈타르크 효과를 차례로 계산한다. 마지막 결과들은 모두 실험실과 천문대에서 날마다 쓰이는 숫자이다.

```mermaid
flowchart LR
    A["풀린 문제<br/>H⁰ 의 고유 상태"] --> B["비축퇴 섭동<br/>1차·2차 보정"]
    B --> C["연습<br/>우물·비조화 진동자"]
    B --> D["수렴과 한계<br/>엄밀해와 비교"]
    A --> E["축퇴 섭동<br/>W 행렬, 좋은 상태"]
    E --> F["미세 구조<br/>상대론 + 스핀–궤도"]
    F --> G["제이만 효과<br/>약한·중간·강한 장"]
    E --> H["초미세<br/>21 cm 선"]
    E --> I["슈타르크 효과<br/>편극률, 1차 갈라짐"]
    B --> I
    G --> J["다음 단원<br/>변분 원리와 WKB"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 물리화학 「다전자 원자와 화학 결합」 ④·⑤·⑦ | 바닥 상태의 1차·2차 섭동 식(파동 함수 말로), 가운데가 볼록한 상자, 헬륨의 1차 섭동, 스핀–궤도 결합 상수 $A$ 와 란데 간격 규칙 | 일반 준위의 식을 디랙 표기로, 정규화와 1차 파동 함수의 뜻, 수렴 조건, **축퇴 섭동 이론**, 스핀–궤도 결합을 물리 상수로부터 유도 |
| 물리화학 「진동·회전 운동과 수소 원자」 ⑩ | 궤도·스핀 자기 모멘트 $\mu_z=-m_l\mu_B$, $-g_em_s\mu_B$, 슈테른–게를라흐 실험 | 원자 전체의 자기 모멘트와 랑데 $g_J$, 자기장 세기에 따른 세 영역 |
| 물리화학 「분자 분광학」 ⑬ | ESR 의 $g$ 값과 초미세 결합 상수(분자의 홀전자) | 수소 원자 초미세 갈라짐의 절대 크기를 계산해 21 cm 선을 얻는다 |
| 「조화 진동자와 연산자 방법」 ④·⑨ | 사다리 연산자로 $\langle n'\vert\hat x^k\vert n\rangle$ 을 경로 세기로 계산, 전기장 속 진동자의 정확한 풀이와 편극률 | 비조화 항의 보정을 행렬 원소로 계산, 전기장 속 진동자에서 2차 섭동이 엄밀해와 같음을 확인 |
| 「3차원 문제와 수소 원자」 | 파동 함수, $n^2$ 축퇴, $\langle 1/r\rangle$, $\langle 1/r^2\rangle$ (파인만–헬만 정리), 크라머르스 관계 | 미세 구조 계산에 기댓값을 그대로 쓴다 |
| 「스핀과 각운동량의 덧셈」 | 스핀 1/2, $\mathbf{J}=\mathbf{L}+\mathbf{S}$, $\lvert j\,m_j\rangle$ 상태, 클렙슈–고르단 계수, 두 스핀의 삼중항·단일항 | 미세 구조·제이만·초미세에서 '좋은' 기저로 쓴다 |
| 「동일 입자」 | 헬륨 바닥 상태 에너지에 전자 반발의 기댓값을 어림으로 더함, 교환 적분 | 그 어림이 정확히 **1차 섭동 보정**임을 밝힌다 |

물리화학 9에서는 비섭동 해밀토니안을 $\hat H^{(0)}$, 섭동을 $\hat H^{(1)}$ 로 썼다. 이 과목에서는 섭동을 $\hat H'$, 비섭동 상태와 에너지를 $\lvert n^0\rangle$, $E_n^0$ 로 쓰고, 보정의 차수만 위첨자 괄호로 $E_n^{(1)}$, $E_n^{(2)}$, $\lvert n^{(1)}\rangle$ 처럼 붙인다. 행렬 원소는 $H'_{mn}=\langle m^0\vert\hat H'\vert n^0\rangle$ 이다. 무한 우물의 너비는 $a$, 보어 반지름은 $a_0$ 로 구별한다.

### 준비 운동 (사전 진단)

**Q1.** 물리화학 9 디딤돌 3에서 2×2 행렬 $\begin{pmatrix}H_{11}&H_{12}\\H_{12}&H_{22}\end{pmatrix}$ 의 아래 고유값이 $\lvert H_{12}\rvert\ll H_{22}-H_{11}$ 일 때 $H_{11}-H_{12}^2/(H_{22}-H_{11})$ 로 근사됨을 배웠다. 위 고유값의 근사식을 쓰시오.

**Q2.** 조화 진동자에서 $\hat x=\dfrac{x_0}{\sqrt2}(\hat a+\hat a^\dagger)$ 이다. $\langle 0\vert\hat x^2\vert 0\rangle$ 과 $\langle 2\vert\hat x^2\vert 0\rangle$ 을 구하시오.

**Q3.** 수소 원자 $\lvert n\,l\,m\rangle$ 에서 $\langle 1/r\rangle=1/(n^2a_0)$ 이다. 비리얼 정리로 $\langle T\rangle$ 와 $\langle V\rangle$ 를 $E_n$ 으로 나타내시오.

**Q4.** $l=1$, $s=\tfrac12$ 를 더하면 $j$ 는 무엇이 될 수 있는가? 각 $j$ 에서 $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 의 고유값을 $\hbar^2$ 단위로 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $H_{22}+H_{12}^2/(H_{22}-H_{11})$. 두 준위가 같은 크기만큼 서로 밀려난다(준위 반발).

**Q2.** $\langle0\vert\hat x^2\vert0\rangle=x_0^2/2$, $\langle2\vert\hat x^2\vert0\rangle=\dfrac{x_0^2}{2}\langle2\vert\hat a^{\dagger2}\vert0\rangle=\dfrac{x_0^2}{2}\sqrt2=\dfrac{x_0^2}{\sqrt2}$.

**Q3.** 쿨롱 퍼텐셜에서 $2\langle T\rangle=-\langle V\rangle$ 이므로 $\langle V\rangle=2E_n$, $\langle T\rangle=-E_n$. $\langle V\rangle=-\dfrac{e^2}{4\pi\varepsilon_0}\langle1/r\rangle$ 과 맞는지 $E_n=-\dfrac{e^2}{8\pi\varepsilon_0a_0n^2}$ 로 확인할 수 있다.

**Q4.** $j=\tfrac32,\tfrac12$. $\hat{\mathbf L}\cdot\hat{\mathbf S}=\tfrac12(\hat J^2-\hat L^2-\hat S^2)$ 에서 $j=\tfrac32$: $\tfrac12(\tfrac{15}{4}-2-\tfrac34)=\tfrac12$, $j=\tfrac12$: $\tfrac12(\tfrac34-2-\tfrac34)=-1$.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 완전성 관계와 투영 연산자

「양자역학의 형식 체계」에서 에르미트 연산자의 고유 상태가 완전한 정규 직교 기저를 이룬다는 것을 배웠다. $\hat H^0$ 의 고유 상태 $\{\lvert m^0\rangle\}$ 에 대해

$$
\sum_m\lvert m^0\rangle\langle m^0\vert=\hat 1
$$

이다. 이 '1' 을 아무 곳에나 끼워 넣으면 상태와 연산자를 성분으로 펼칠 수 있다. 섭동 이론에서는 한 상태 $\lvert n^0\rangle$ 만 빼고 나머지 공간으로 보내는 연산자가 자주 쓰인다.

$$
\hat Q_n=\hat 1-\lvert n^0\rangle\langle n^0\vert=\sum_{m\ne n}\lvert m^0\rangle\langle m^0\vert
$$

$\hat Q_n$ 은 **투영 연산자**($\hat Q_n^2=\hat Q_n$)이다. 이 공간 안에서는 $E_n^0-\hat H^0$ 가 0이 아닌 수 $E_n^0-E_m^0$ 로만 작용하므로 거꾸로 나눌 수 있다. 1차 파동 함수의 식이 바로 이 '나눗셈'이다.

#### 디딤 예제 1 — 행렬 원소의 합을 하나의 기댓값으로

$\sum_m\lvert H'_{mn}\rvert^2$ 과 $\sum_{m\ne n}\lvert H'_{mn}\rvert^2$ 을 기댓값으로 나타내시오.

**풀이** $\sum_m\langle n^0\vert\hat H'\vert m^0\rangle\langle m^0\vert\hat H'\vert n^0\rangle=\langle n^0\vert\hat H'^2\vert n^0\rangle$. 빼는 항은 $\lvert H'_{nn}\rvert^2$ 이므로 $\sum_{m\ne n}\lvert H'_{mn}\rvert^2=\langle\hat H'^2\rangle-\langle\hat H'\rangle^2$, 곧 상태 $\lvert n^0\rangle$ 에서 섭동의 **분산**이다. ⑫에서 바닥 상태 편극률의 위 한계를 이렇게 구한다.

### 디딤돌 2. 2×2 행렬의 엄밀해와 그 전개 — 섭동 이론의 원형

두 상태만 있는 계 $\hat H=\begin{pmatrix}E_1^0&0\\0&E_2^0\end{pmatrix}+\begin{pmatrix}H'_{11}&H'_{12}\\H'_{21}&H'_{22}\end{pmatrix}$ 는 정확히 풀린다. $\bar E=\tfrac12(E_1^0+H'_{11}+E_2^0+H'_{22})$, $\Delta=\tfrac12(E_2^0+H'_{22}-E_1^0-H'_{11})$ 라 하면

$$
E_\pm=\bar E\pm\sqrt{\Delta^2+\lvert H'_{12}\rvert^2}
$$

이다. 두 경우를 나누어 보자.
- $\lvert H'_{12}\rvert\ll\Delta$ (준위가 멀다): $\sqrt{\Delta^2+\lvert H'_{12}\rvert^2}\approx\Delta+\lvert H'_{12}\rvert^2/2\Delta$ 이므로 $E_-\approx E_1^0+H'_{11}-\lvert H'_{12}\rvert^2/(E_2^0-E_1^0)$. 대각 원소가 1차 보정, 비대각 원소의 제곱을 준위 간격으로 나눈 것이 2차 보정이다(①·②의 일반식과 같다).
- $\Delta\to0$ (준위가 축퇴한다): $E_\pm=\bar E\pm\lvert H'_{12}\rvert$. 보정이 비대각 원소의 **1차**로 나타나고, 고유 상태는 처음 두 상태의 반반 섞임이다. 비축퇴 전개는 $\lvert H'_{12}\rvert^2/2\Delta\to\infty$ 로 무너진다. ⑤의 축퇴 섭동 이론이 이 경우이다.

<!-- fig:qmech-9-two-level -->

#### 디딤 예제 2 — 전개는 어디까지 믿을 수 있나

$E_1^0=0$, $E_2^0=1$, $H'_{11}=H'_{22}=0$, $H'_{12}=g$ (실수)일 때 아래 고유값의 엄밀해와 2차 섭동값을 $g=0.1$, $0.5$ 에서 비교하시오.

**풀이** 엄밀해 $E_-=\tfrac12-\sqrt{\tfrac14+g^2}$, 2차 섭동 $-g^2$.
$g=0.1$: $-0.00990$ 과 $-0.0100$ (1 % 차이). $g=0.5$: $-0.2071$ 과 $-0.250$ (21 % 차이).
제곱근의 테일러 급수는 $g^2<\tfrac14$, 곧 $\lvert H'_{12}\rvert<\tfrac12(E_2^0-E_1^0)$ 에서만 수렴한다. 섭동이 준위 간격의 절반에 이르면 급수 자체가 수렴하지 않는다.

### 디딤돌 3. 원자 물리의 에너지 눈금

「3차원 문제와 수소 원자」 디딤돌 3에서 미세 구조 상수 $\alpha=e^2/4\pi\varepsilon_0\hbar c\approx1/137.04$ 와 원자 단위를 익혔다. 이 단원의 효과들은 모두 $\alpha$ 와 질량비의 거듭제곱으로 크기가 정해진다.

| 효과 | 크기의 어림 | 수소 $n=1,2$ 에서 | 진동수로 |
|---|---|---|---|
| 보어 준위 | $\tfrac12\alpha^2m_ec^2=13.6\ \mathrm{eV}$ | $10.2\ \mathrm{eV}$ (간격) | $2.5\times10^{15}\ \mathrm{Hz}$ |
| 미세 구조 | $\alpha^2\times$(보어 준위) 정도 | $4.5\times10^{-5}\ \mathrm{eV}$ ($n=2$) | $10.96\ \mathrm{GHz}$ |
| 램 이동 | $\alpha^3\times$(보어 준위) 정도 | $4.4\times10^{-6}\ \mathrm{eV}$ | $1.06\ \mathrm{GHz}$ |
| 초미세 | $\alpha^2(m_e/m_p)g_p\times$(보어 준위) 정도 | $5.9\times10^{-6}\ \mathrm{eV}$ ($1s$) | $1.42\ \mathrm{GHz}$ |
| 제이만 | $\mu_BB$, $\mu_B=5.788\times10^{-5}\ \mathrm{eV/T}$ | $B=1\ \mathrm{T}$ 에서 $5.8\times10^{-5}\ \mathrm{eV}$ | $14.0\ \mathrm{GHz/T}$ |

자기장이 1 T 근처이면 제이만 효과가 미세 구조와 **같은 크기**가 된다. 그래서 실험실에서 손쉽게 걸 수 있는 자기장 범위 안에 약한 장·중간 장·강한 장이 모두 들어 있다(⑨~⑩).

#### 디딤 예제 3 — 전자의 속력과 상대론 보정의 크기

수소 바닥 상태 전자의 $\langle T\rangle$ 은 $13.6\ \mathrm{eV}$ 이다. $\langle T\rangle/m_ec^2$ 과 $\alpha^2$ 을 비교하시오.

**풀이** $13.6/511\,000=2.66\times10^{-5}$, $\alpha^2=5.32\times10^{-5}$. $\langle T\rangle/m_ec^2=\alpha^2/2$ 이다. 운동 에너지의 상대론 보정은 $T^2/m_ec^2$ 정도이므로 보어 에너지의 $\alpha^2$ 배 크기가 된다. ⑥에서 정확한 계수를 구한다.

### 디딤돌 4. $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 와 클렙슈–고르단 계수

$\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 를 제곱하면

$$
\hat{\mathbf L}\cdot\hat{\mathbf S}=\tfrac12\left(\hat J^2-\hat L^2-\hat S^2\right)
$$

이다. 그러므로 $\hat{\mathbf L}\cdot\hat{\mathbf S}$ 는 $\lvert l\,s\,j\,m_j\rangle$ 기저에서 대각이고 $\lvert l\,m_l\,s\,m_s\rangle$ 기저에서는 대각이 아니다. 두 기저를 잇는 것이 「스핀과 각운동량의 덧셈」의 클렙슈–고르단 계수이다. $l=1$, $s=\tfrac12$, $m_j=+\tfrac12$ 인 두 상태는

$$
\begin{aligned}
\lvert\tfrac32,\tfrac12\rangle&=\sqrt{\tfrac23}\,\lvert0,\uparrow\rangle+\sqrt{\tfrac13}\,\lvert1,\downarrow\rangle\\
\lvert\tfrac12,\tfrac12\rangle&=-\sqrt{\tfrac13}\,\lvert0,\uparrow\rangle+\sqrt{\tfrac23}\,\lvert1,\downarrow\rangle
\end{aligned}
$$

이다(오른쪽 켓은 $\lvert m_l,m_s\rangle$, 콘던–쇼틀리 위상). 제이만 효과에서 이 두 상태가 서로 섞인다.

#### 디딤 예제 4 — $\hat L_z+2\hat S_z$ 의 기댓값

위의 $\lvert\tfrac12,\tfrac12\rangle$ 에서 $\langle\hat L_z+2\hat S_z\rangle$ 를 구하시오.

**풀이** $\lvert0,\uparrow\rangle$ 에서 $m_l+2m_s=1$, $\lvert1,\downarrow\rangle$ 에서 $1-1=0$. 따라서 $\langle\hat L_z+2\hat S_z\rangle=\tfrac13(1)+\tfrac23(0)=\tfrac13\hbar$. $m_j=\tfrac12$ 인데 $\tfrac13\hbar$ 이 나왔으므로 '유효 $g$' 는 $\tfrac23$ 이다. ⑨의 랑데 $g_J$ 식이 이 값을 준다.

---

## STEP 3. 📘 핵심 개념

### ① 비축퇴 섭동 이론 Ⅰ — 차수별 방정식과 1차 에너지

#### 문제를 나누는 법

해밀토니안을 정확히 풀리는 부분과 작은 나머지로 나눈다.

$$
\hat H=\hat H^0+\lambda\hat H',\qquad \hat H^0\lvert n^0\rangle=E_n^0\lvert n^0\rangle
$$

$\lambda$ 는 차수를 세는 꼬리표이다. 계산이 끝나면 $\lambda=1$ 로 둔다. **가정**은 셋이다. (1) $\{\lvert n^0\rangle\}$ 은 정규 직교 완전 기저이다. (2) 관심 있는 준위 $E_n^0$ 은 축퇴하지 않았다(⑤에서 이 가정을 푼다). (3) 정확한 고유값과 고유 상태가 $\lambda$ 의 매끄러운 함수여서 거듭제곱 급수로 펼칠 수 있다.

$$
\begin{aligned}
E_n&=E_n^0+\lambda E_n^{(1)}+\lambda^2E_n^{(2)}+\cdots\\
\lvert n\rangle&=\lvert n^0\rangle+\lambda\lvert n^{(1)}\rangle+\lambda^2\lvert n^{(2)}\rangle+\cdots
\end{aligned}
$$

고유 상태의 전체 위상과 크기는 마음대로 정할 수 있으므로 $\langle n^0\vert n\rangle=1$ 로 맞춘다(**중간 정규화**). 그러면 모든 차수에서 $\langle n^0\vert n^{(k)}\rangle=0$ ($k\ge1$)이다. 보정은 처음 상태에 수직한 방향으로만 붙는다. 나중에 $\lvert n\rangle$ 을 정규화하는 것은 2차 이상의 일이다.

#### 차수별 방정식

$(\hat H^0+\lambda\hat H')\lvert n\rangle=E_n\lvert n\rangle$ 에 두 전개를 넣고 $\lambda$ 의 같은 거듭제곱끼리 모은다.

$$
\begin{aligned}
\lambda^0&:\ (\hat H^0-E_n^0)\lvert n^0\rangle=0\\
\lambda^1&:\ (\hat H^0-E_n^0)\lvert n^{(1)}\rangle=(E_n^{(1)}-\hat H')\lvert n^0\rangle\\
\lambda^2&:\ (\hat H^0-E_n^0)\lvert n^{(2)}\rangle\\
&\quad=(E_n^{(1)}-\hat H')\lvert n^{(1)}\rangle+E_n^{(2)}\lvert n^0\rangle
\end{aligned}
$$

0차 식은 이미 풀었다. 모든 차수의 식이 같은 꼴, 곧 "왼쪽은 $(\hat H^0-E_n^0)$ 이 미지의 보정에 작용한 것, 오른쪽은 아는 것"이다. 차수를 하나씩 올려 가며 풀 수 있다.

①·②·⑤의 결과는 모두 이 방정식에 왼쪽에서 알맞은 브라를 곱해 얻는다. 무엇을 곱해 무엇을 얻는지 먼저 훑으면 이렇다.

| 쓰는 식 | 곱하는 브라 | 왼쪽 변 | 얻는 것 |
|---|---|---|---|
| 1차 | $\langle n^0\vert$ | 0 | 1차 에너지(바로 아래) |
| 1차 | $\langle m^0\vert$ ($m\ne n$) | $(E_m^0-E_n^0)\langle m^0\vert n^{(1)}\rangle$ | 1차 파동 함수(②) |
| 2차 | $\langle n^0\vert$ | 0 | 2차 에너지(②) |
| 1차(축퇴 준위) | $\langle n_j^0\vert$ | 0 | 행렬 $W$ 의 고유값 문제(⑤) |

#### 1차 에너지

1차 식에 왼쪽에서 $\langle n^0\vert$ 를 곱한다. $\hat H^0$ 이 에르미트이므로 $\langle n^0\vert(\hat H^0-E_n^0)=0$, 왼쪽이 사라진다. 오른쪽에서 $\langle n^0\vert n^0\rangle=1$ 이므로

$$
\boxed{E_n^{(1)}=\langle n^0\vert\hat H'\vert n^0\rangle=H'_{nn}}
$$

**1차 에너지 보정은 섭동을 처음 상태로 평균한 값이다.** 계가 섭동 때문에 모양을 바꿀 겨를이 없다고 보고, 원래 확률 분포 위에서 섭동의 기댓값만 더한 것이다. 이 결과는 물리화학 9 ④의 바닥 상태 식과 같지만, 여기서는 축퇴하지 않은 **어느 준위에나** 성립한다.

> [!IMPORTANT]
> 📌 **「동일 입자」의 '어림'의 정체** — 헬륨 바닥 상태에서 전자 반발을 빼면 두 전자가 각각 $Z=2$ 수소꼴 $1s$ 오비탈에 있고 에너지는 $-108.8\ \mathrm{eV}$ 이다. 그 상태로 반발 에너지 $e^2/4\pi\varepsilon_0r_{12}$ 의 기댓값($+34.0\ \mathrm{eV}$)을 더한 것은 $\hat H'=e^2/4\pi\varepsilon_0r_{12}$ 에 대한 **1차 섭동 보정** 그 자체이다. 결과 $-74.8\ \mathrm{eV}$ 는 실험값 $-79.0\ \mathrm{eV}$ 보다 높다. $E^0+E^{(1)}=\langle\psi^0\vert\hat H\vert\psi^0\rangle$ 은 시험 함수 $\psi^0$ 의 에너지 기댓값이므로 언제나 바닥 상태 에너지의 상한이다. 「변분 원리와 WKB 근사」에서 이 사실을 정리로 세운다.

#### 예제 1 — 바닥의 절반이 높아진 무한 우물

너비 $a$ 인 무한 우물($0<x<a$)에서 왼쪽 절반 $0<x<a/2$ 의 바닥만 $V_0$ 높아졌다. 모든 준위의 1차 에너지 보정을 구하고, 그 결과가 $n$ 에 무관한 까닭을 설명하시오. ($\psi_n^0=\sqrt{2/a}\,\sin(n\pi x/a)$)

**풀이**
식 세우기: $E_n^{(1)}=V_0\displaystyle\int_0^{a/2}\frac2a\sin^2\frac{n\pi x}{a}\,dx$, 곧 $V_0\times$(왼쪽 절반에서 발견될 확률).
계산: $\sin^2\theta=\tfrac12(1-\cos2\theta)$ 를 쓰면 적분은 $\dfrac2a\left[\dfrac a4-\dfrac{a}{4n\pi}\sin n\pi\right]=\dfrac12$. 따라서 모든 $n$ 에서

$$
E_n^{(1)}=\frac{V_0}{2}
$$

**의미** 무한 우물의 $\lvert\psi_n^0\rvert^2$ 은 모든 $n$ 에서 가운데 $x=a/2$ 에 대해 좌우 대칭이다. 그래서 입자는 어느 준위에서든 왼쪽 절반에 정확히 50 % 머물고, 1차 근사에서는 준위 사다리 전체가 $V_0/2$ 만큼 그대로 올라갈 뿐이다. 물리화학 9 예제 4(가운데 절반을 높인 상자)는 준위마다 보정이 달랐다. 두 경우를 가르는 것은 섭동이 놓인 **자리**와 확률 분포의 겹침이다. 준위마다 다른 효과는 ②의 2차 보정에서 처음 나타난다.

<!-- fig:qmech-9-step-well -->

#### ✔ 바로 확인

1. (O/X) 1차 에너지 보정은 섭동이 바꾼 파동 함수로 섭동을 평균한 값이다.
2. 빈칸: 중간 정규화 $\langle n^0\vert n\rangle=1$ 을 쓰면 모든 보정 $\lvert n^{(k)}\rangle$ 은 $\lvert n^0\rangle$ 에 (    )이다.
3. 예제 1의 우물 전체 바닥을 $V_0$ 높이면 $E_n^{(1)}$ 은? 이것이 엄밀해와 같은가?

<details>
<summary>정답</summary>

1. X — 처음(0차) 파동 함수로 평균한다.
2. 수직(직교)
3. $V_0$. 상수 퍼텐셜은 모든 에너지를 그대로 옮기므로 엄밀해와 같고, 2차 이상의 보정은 모두 0이다($H'_{mn}=V_0\delta_{mn}$).

</details>

### ② 비축퇴 섭동 이론 Ⅱ — 1차 파동 함수와 2차 에너지

#### 1차 파동 함수

1차 식 $(\hat H^0-E_n^0)\lvert n^{(1)}\rangle=(E_n^{(1)}-\hat H')\lvert n^0\rangle$ 에 왼쪽에서 $\langle m^0\vert$ ($m\ne n$)를 곱하면 $(E_m^0-E_n^0)\langle m^0\vert n^{(1)}\rangle=-H'_{mn}$ 이다. 중간 정규화에서 $\langle n^0\vert n^{(1)}\rangle=0$ 이므로 디딤돌 1의 완전성 관계로 모으면

$$
\boxed{\lvert n^{(1)}\rangle=\sum_{m\ne n}\frac{H'_{mn}}{E_n^0-E_m^0}\,\lvert m^0\rangle}
$$

섭동은 다른 상태 $\lvert m^0\rangle$ 을 조금씩 섞어 넣는다. 섞이는 양은 두 상태를 잇는 행렬 원소에 비례하고 에너지 간격에 반비례한다. 축퇴가 없다는 가정이 여기서 쓰였다. $E_m^0=E_n^0$ 인 $m$ 이 있으면 분모가 0이 된다.

#### 2차 에너지

2차 식에 $\langle n^0\vert$ 를 곱하면 왼쪽은 다시 0이고, $\langle n^0\vert n^{(1)}\rangle=0$ 이므로 $E_n^{(2)}=\langle n^0\vert\hat H'\vert n^{(1)}\rangle$ 이다. 위의 $\lvert n^{(1)}\rangle$ 을 넣으면

$$
\boxed{E_n^{(2)}=\sum_{m\ne n}\frac{\lvert H'_{mn}\rvert^2}{E_n^0-E_m^0}}
$$

이다($\hat H'$ 이 에르미트이므로 $H'_{nm}H'_{mn}=\lvert H'_{mn}\rvert^2$). 읽는 법은 세 가지이다.
- **준위 반발**: 위에 있는 상태($E_m^0>E_n^0$)는 $n$ 을 아래로, 아래에 있는 상태는 위로 민다. 디딤돌 2의 2×2 반발을 모든 쌍에 대해 더한 것이다.
- **바닥 상태는 내려간다**: 바닥 상태에서는 모든 분모가 음수이므로 $E_0^{(2)}\le0$ 이다. 들뜬 상태의 2차 보정은 부호가 정해져 있지 않다.
- **에너지는 1차 파동 함수로 정해진다**: 1차 파동 함수를 알면 2차 에너지를 안다. 일반적으로 $k$ 차 파동 함수가 $2k+1$ 차 에너지까지 정한다(위그너의 $2n+1$ 규칙).

1차 정확도로 정규화한 상태는 $\lvert n\rangle/\sqrt{\langle n\vert n\rangle}$, $\langle n\vert n\rangle=1+\lambda^2\langle n^{(1)}\vert n^{(1)}\rangle+\cdots$ 이다. 정규화 인자는 $\lambda^2$ 차부터 달라지므로 1차 계산에서는 신경 쓰지 않아도 된다.

#### 예제 2 — 턱이 있는 우물의 2차 보정과 파동 함수의 기울어짐

예제 1의 우물에서 (1) $H'_{m1}$ 을 구하고 (2) 바닥 상태의 2차 보정 $E_1^{(2)}$ 을 계산하시오. (3) 1차 파동 함수에서 가장 큰 섞임 계수를 구하고, 파동 함수가 어느 쪽으로 기우는지 설명하시오. ($E_m^0=m^2E_1$, $E_1=\pi^2\hbar^2/2ma^2$)

**풀이**
(1) 곱을 합으로 바꾸어 적분하면 $m\ne1$ 에서

$$
\begin{aligned}
H'_{m1}&=\frac{2V_0}{a}\int_0^{a/2}\sin\frac{m\pi x}{a}\sin\frac{\pi x}{a}\,dx\\
&=\frac{V_0}{\pi}\left[\frac{\sin\frac{(m-1)\pi}{2}}{m-1}-\frac{\sin\frac{(m+1)\pi}{2}}{m+1}\right]
\end{aligned}
$$

홀수 $m$ 에서는 0이다. 턱을 $\tfrac{V_0}{2}+\tfrac{V_0}{2}\,\mathrm{sgn}(a/2-x)$ 로 쪼개 보면 까닭이 보인다. 상수 부분은 대각 원소에만 들어가고, 가운데에 대해 반대칭인 부분은 가운데 대칭성이 **다른** 두 상태만 잇는다. $\psi_1^0$ 은 가운데에 대해 대칭이고 짝수 $m$ 의 $\psi_m^0$ 만 반대칭이다. 짝수 $m$ 에서 $H'_{21}=\dfrac{4V_0}{3\pi}=0.4244V_0$, $H'_{41}=-\dfrac{8V_0}{15\pi}=-0.1698V_0$, $H'_{61}=0.1091V_0$, ….
(2) $E_1^{(2)}=\displaystyle\sum_{m=2,4,\ldots}\frac{\lvert H'_{m1}\rvert^2}{(1-m^2)E_1}$. 첫 항은 $-\dfrac{(0.4244)^2}{3}\dfrac{V_0^2}{E_1}=-0.0600\,\dfrac{V_0^2}{E_1}$ 이고, 수치로 끝까지 더하면

$$
E_1^{(2)}=-0.0625\,\frac{V_0^2}{E_1}=-\frac{V_0^2}{16E_1}
$$

이다. 첫 항 하나가 합의 96 % 를 차지한다.
(3) $m=2$ 의 계수 $\dfrac{H'_{21}}{E_1-E_2}=-\dfrac{4}{9\pi}\dfrac{V_0}{E_1}=-0.141\dfrac{V_0}{E_1}$. 따라서 $\psi_1\approx\psi_1^0-0.141(V_0/E_1)\psi_2^0$. $\psi_2^0=\sqrt{2/a}\sin(2\pi x/a)$ 는 왼쪽 절반에서 양수, 오른쪽에서 음수이므로, 이것을 빼면 왼쪽 진폭이 줄고 오른쪽 진폭이 커진다.

**의미** 입자는 퍼텐셜이 낮은 오른쪽으로 옮겨 가고, 그렇게 '적응'한 만큼 에너지가 1차 결과보다 낮아진다. 같은 계산을 $n=2$ 에 하면 $E_2^{(2)}=+\tfrac{3}{64}V_0^2/E_1$ 로 **양수**이다. 바로 아래의 $n=1$ 이 $n=2$ 를 위로 미는 효과가 위 상태들이 끌어내리는 효과보다 크기 때문이다. 들뜬 상태의 2차 보정은 음수라는 보장이 없다.

<!-- fig:qmech-9-ground-tilt -->

#### ✔ 바로 확인

1. (O/X) 들뜬 상태의 2차 에너지 보정도 언제나 음수이다.
2. 빈칸: 1차 파동 함수에서 상태 $\lvert m^0\rangle$ 이 섞이는 계수는 (    )를 (    )으로 나눈 것이다.
3. 예제 2에서 $V_0=0.5E_1$ 일 때 2차까지의 바닥 상태 에너지를 $E_1$ 단위로 구하시오.

<details>
<summary>정답</summary>

1. X — 아래 상태와의 반발로 양수가 될 수 있다(예제 2의 $n=2$).
2. 행렬 원소 $H'_{mn}$, 에너지 차 $E_n^0-E_m^0$
3. $1+0.25-\tfrac{0.25}{16}=1.2344E_1$ (수치 엄밀해 $1.2344E_1$, ④의 표).

</details>

### ③ 조화 진동자에서 연습하기 — 비조화 항과 전기장

조화 진동자는 섭동 이론의 가장 좋은 연습장이다. 「조화 진동자와 연산자 방법」 ④에서 익힌 대로 $\hat x=\dfrac{x_0}{\sqrt2}(\hat a+\hat a^\dagger)$ 를 거듭제곱하면 $\hat x^k$ 의 행렬 원소가 적분 없이 '경로 세기'로 나온다. $\hat x^k$ 는 상태를 최대 $k$ 칸 옮기므로 합이 몇 항으로 끝난다.

#### 4차 항 — 1차 보정

실제 분자의 퍼텐셜은 포물선에서 벗어난다. 먼저 대칭인 비조화 항 $\hat H'=b\hat x^4$ ($b>0$ 이면 벽이 포물선보다 가파르다)를 보자. $(\hat a+\hat a^\dagger)^4$ 의 대각 원소는 네 걸음 가운데 두 번 올라가고 두 번 내려오는 경로 여섯 가지의 합이다. 경로마다의 몫은 그림과 같고, 모두 더하면 이렇다.

$$
\langle n\vert(\hat a+\hat a^\dagger)^4\vert n\rangle=6n^2+6n+3
$$

<!-- fig:qmech-9-x4-paths -->

따라서

$$
E_n^{(1)}=\frac{bx_0^4}{4}(6n^2+6n+3)=\frac{3bx_0^4}{4}(2n^2+2n+1)
$$

이다. 보정이 $n^2$ 으로 자라므로 높은 준위일수록 간격이 넓어진다. 높은 준위의 파동 함수가 포물선의 바깥, 곧 4차 항이 센 곳까지 퍼지기 때문이다.

#### 예제 3 — 4차 항의 보정을 수치 엄밀해와 비교하기

$\hbar\omega$ 를 에너지 단위, $x_0$ 를 길이 단위로 쓰면 $\hat H=\hat N+\tfrac12+\beta\xi^4$ ($\beta=bx_0^4/\hbar\omega$)이다. $\beta=0.01$ 일 때 $n=0,1$ 의 1차 섭동 에너지를 구하고, 바닥 상태에는 2차 보정 $E_0^{(2)}=-\tfrac{21}{8}\beta^2\hbar\omega$ 를 더해, 120개 수 상태로 만든 행렬을 대각화한 값 $0.507256$, $1.535648$ 과 비교하시오.

**풀이**
$E_0=0.5+\tfrac34(0.01)=0.5075$, $E_1=1.5+\tfrac{15}{4}(0.01)=1.5375$.
바닥 상태 2차: $0.5075-\tfrac{21}{8}(10^{-4})=0.507238$.
비교: 1차 근사의 오차는 $n=0$ 에서 $2.4\times10^{-4}$, $n=1$ 에서 $1.9\times10^{-3}$. 2차까지 넣은 바닥 상태 오차는 $1.8\times10^{-5}$ 로 열 배 넘게 줄었다.

**의미** 차수를 하나 올릴 때마다 오차가 $\beta$ 의 거듭제곱 하나만큼 작아진다(1차 근사의 오차는 $\beta^2$, 2차 근사의 오차는 $\beta^3$ 에 비례한다). 그러나 $n$ 이 클수록 보정이 $n^2\beta$ 로 커지므로, 같은 $\beta$ 라도 높은 준위에서는 섭동 전개가 일찍 무너진다. 섭동이 '작다'는 것은 계수 $b$ 만의 성질이 아니라 **어느 준위를 보느냐**와 함께 정해진다.

#### 3차 항 — 1차는 0, 2차가 주인공

비대칭 항 $\hat H'=c\hat x^3$ 은 진동자의 짝·홀성을 바꾼다. $(\hat a+\hat a^\dagger)^3$ 은 상태를 홀수 칸만 옮기므로 대각 원소가 없고 $E_n^{(1)}=0$ 이다. 0이 아닌 행렬 원소는 $m=n\pm1$, $n\pm3$ 네 개이다.

$$
\begin{aligned}
\langle n+3\vert\hat x^3\vert n\rangle&=\tfrac{x_0^3}{2\sqrt2}\sqrt{(n+1)(n+2)(n+3)}\\
\langle n+1\vert\hat x^3\vert n\rangle&=\tfrac{x_0^3}{2\sqrt2}\,3(n+1)^{3/2}
\end{aligned}
$$

이고, $n-1$, $n-3$ 은 $n$ 을 하나씩 줄여 같은 식에서 얻는다. 분모는 $\mp\hbar\omega$, $\mp3\hbar\omega$ 이다. 네 항을 더해 정리하면(문제 12에서 직접 확인한다)

$$
E_n^{(2)}=-\frac{c^2x_0^6}{8\hbar\omega}\left(30n^2+30n+11\right)
$$

이다. 모든 준위가 내려가고, 높은 준위일수록 더 내려간다. 3차 항의 2차 보정과 4차 항의 1차 보정은 같은 차수의 작은 양($c^2x_0^6/\hbar\omega\sim bx_0^4$)이므로, 분자의 비조화성을 계산할 때는 둘을 **함께** 넣어야 한다(문제 15).

#### 예제 4 — 비조화 진동자의 평균 길이와 열팽창

$\hat H'=c\hat x^3$ 일 때 1차 파동 함수로 $\langle\hat x\rangle$ 을 구하시오. 이원자 분자의 퍼텐셜은 늘어나는 쪽이 완만하므로 $c<0$ 이다. 이 결과가 고체의 열팽창과 어떻게 이어지는지 설명하시오.

**풀이**
1차까지 $\langle n\vert\hat x\vert n\rangle=2\,\mathrm{Re}\langle n^0\vert\hat x\vert n^{(1)}\rangle$ ($\langle n^0\vert\hat x\vert n^0\rangle=0$). $\hat x$ 는 $n\pm1$ 만 잇으므로 $m=n\pm1$ 두 항만 남는다.

$$
\begin{aligned}
\langle\hat x\rangle&=2\sum_{m=n\pm1}\frac{x_{nm}\,cH_{mn}^{(3)}}{E_n^0-E_m^0}\\
&=-\frac{3cx_0^4}{2\hbar\omega}(2n+1)
\end{aligned}
$$

($H^{(3)}_{mn}=\langle m\vert\hat x^3\vert n\rangle$, $x_{nm}=\langle n\vert\hat x\vert m\rangle$.) ③의 행렬 원소를 넣으면 $m=n+1$ 항은 $-\tfrac{3x_0^4}{4\hbar\omega}c(n+1)^2$, $m=n-1$ 항은 $+\tfrac{3x_0^4}{4\hbar\omega}cn^2$ 이고, 둘의 합에 2를 곱하면 위 식이 된다.
$c<0$ 이면 $\langle x\rangle>0$ 이고, 들뜬 상태일수록 평균 결합 길이가 $(2n+1)$ 에 비례해 길어진다.

**의미** 조화 진동자에서는 어느 준위든 평균 위치가 평형점이다. 3차 항이 있어야 진동이 세질수록 '늘어나는 쪽으로' 치우친다. 온도가 오르면 높은 진동 준위가 채워지므로 평균 원자 간 거리가 늘어난다. 이것이 고체 열팽창의 미시적 원인이며, 순수한 조화 결정은 열팽창하지 않는다(고체물리학의 격자 진동 단원에서 다시 만난다).

#### 균일한 전기장 — 2차 섭동이 엄밀해이다

「조화 진동자와 연산자 방법」 ⑨에서 전하 $q$ 인 진동자에 전기장 $\mathcal{E}$ 를 건 문제를 정확히 풀었다. 이 과목에서는 전기장의 세기를 $\mathcal{E}$ 로 써서 에너지 $E$ 와 구별한다. 섭동 $\hat H'=-q\mathcal{E}\hat x$ 는 $n\pm1$ 만 잇는다. $E_n^{(1)}=0$ 이고

$$
\begin{aligned}
E_n^{(2)}&=\frac{q^2\mathcal{E}^2x_0^2}{2}\left[\frac{n}{\hbar\omega}+\frac{n+1}{-\hbar\omega}\right]\\
&=-\frac{q^2\mathcal{E}^2}{2m\omega^2}
\end{aligned}
$$

이다. 이것은 엄밀해의 에너지 이동과 **정확히** 같다. 엄밀해가 $\mathcal{E}^2$ 에 정확히 비례하므로 3차 이상의 보정은 모두 0이어야 한다.

세 섭동을 나란히 놓으면 이렇다.

| 섭동 | 잇는 칸 | 처음 나타나는 보정 | 준위에 생기는 일 |
|---|---|---|---|
| $b\hat x^4$ ($b>0$) | $0,\pm2,\pm4$ | 1차, $2n^2+2n+1$ 에 비례 | 올라가며, 높은 준위일수록 간격이 넓어진다 |
| $c\hat x^3$ | $\pm1,\pm3$ | 2차, $30n^2+30n+11$ 에 비례 | 내려가며, 높은 준위일수록 더 내려간다 |
| $-q\mathcal{E}\hat x$ | $\pm1$ | 2차(엄밀해와 같다), $n$ 에 무관 | $q^2\mathcal{E}^2/2m\omega^2$ 만큼 내려간다 |

#### 예제 5 — 1차 파동 함수는 평행 이동한 바닥 상태이다

전기장 속 진동자의 바닥 상태에서 $\lvert 0^{(1)}\rangle$ 을 구하고, 엄밀해 $\psi_0(x-d)$, $d=q\mathcal{E}/m\omega^2$ 와 비교하시오.

**풀이**
$\lvert0^{(1)}\rangle=\dfrac{H'_{10}}{E_0^0-E_1^0}\lvert1\rangle=\dfrac{-q\mathcal{E}x_0/\sqrt2}{-\hbar\omega}\lvert1\rangle=\dfrac{q\mathcal{E}x_0}{\sqrt2\,\hbar\omega}\lvert1\rangle$.
엄밀해를 $d$ 로 펼치면 $\psi_0(x-d)\approx\psi_0-d\,\psi_0'$ 이다. 바닥 상태 가우스 함수에서 $-x_0\psi_0'=\xi\psi_0=\tfrac{1}{\sqrt2}\psi_1$ 이므로 $-d\,\psi_0'=\dfrac{d}{\sqrt2x_0}\psi_1$. $d/x_0=q\mathcal{E}x_0/\hbar\omega$ ($x_0^2=\hbar/m\omega$)를 넣으면 섭동 결과와 같다.

**의미** 바닥 상태에 첫째 들뜬 상태를 조금 섞는 것이 곧 가우스 묶음을 옆으로 미는 것이다. 1차 섭동은 '변형'을 다른 고유 상태의 선형 결합으로 표현한다.

#### ✔ 바로 확인

1. (O/X) $\hat H'=c\hat x^3$ 의 1차 에너지 보정은 모든 준위에서 0이다.
2. 빈칸: $\hat x^4$ 의 1차 보정이 $n^2$ 으로 자라는 까닭은 높은 준위의 파동 함수가 퍼텐셜의 (    )까지 퍼지기 때문이다.
3. 전기장 속 진동자의 $E_n^{(2)}$ 이 $n$ 에 무관한 까닭을 엄밀해의 퍼텐셜 모양으로 설명하시오.

<details>
<summary>정답</summary>

1. O — 홀수 칸만 옮기는 연산자는 대각 원소가 없다.
2. 바깥(평형점에서 먼 곳, 4차 항이 센 곳)
3. 전기장은 포물선을 옆으로 옮기고 일정한 양 $q^2\mathcal{E}^2/2m\omega^2$ 만큼 내릴 뿐 모양을 바꾸지 않는다. 모든 준위가 같은 양만큼 내려간다.

</details>

### ④ 섭동 전개는 언제 믿을 수 있나 — 엄밀해와의 비교

#### 수렴의 조건

①·②의 식은 $\lambda$ 의 급수의 처음 몇 항이다. 2차 보정이 1차보다 작고, 1차 파동 함수의 섞임 계수가 1보다 훨씬 작으려면

$$
\lvert H'_{mn}\rvert\ll\lvert E_n^0-E_m^0\rvert\qquad(\text{섞이는 모든 }m)
$$

이어야 한다. 디딤돌 2에서 보았듯이 2준위계에서는 $\lvert H'_{12}\rvert$ 가 간격의 절반을 넘으면 급수가 아예 발산한다. 여러 준위가 있으면 가장 가까운 준위와의 간격이 기준이 된다.

#### 예제 6 — 턱의 높이를 키워 가며

예제 1·2의 우물에서 섭동 결과 $E_1\approx E_1^0+\tfrac{V_0}{2}-\tfrac{V_0^2}{16E_1}$ 을 수치 엄밀해(조각마다 사인·쌍곡 사인을 이어 붙여 푼 값)와 비교한 표이다. 2차 근사가 1 % 안에 드는 범위를 찾고, 수렴 조건으로 설명하시오.

| $V_0/E_1$ | 엄밀해 $E_1/E_1^0$ | 1차 | 2차 |
|---|---|---|---|
| 0.5 | 1.2344 | 1.2500 | 1.2344 |
| 1 | 1.4386 | 1.5000 | 1.4375 |
| 2 | 1.7658 | 2.0000 | 1.7500 |
| 5 | 2.3277 | 3.5000 | 1.9375 |
| 10 | 2.7243 | 6.0000 | −0.2500 |

**풀이**
2차 근사의 상대 오차는 $V_0/E_1=1$ 에서 0.08 %, $2$ 에서 0.9 %, $5$ 에서 17 % 이다. 1 % 안에 드는 것은 대략 $V_0\lesssim2E_1$ 까지이다.
가장 크게 섞이는 상태는 $m=2$ 이고 $\lvert H'_{21}\rvert=0.424V_0$, 간격은 $3E_1$ 이다. 조건 $0.424V_0\ll3E_1$ 은 $V_0\ll7E_1$ 이고, '훨씬 작다'를 네 배쯤으로 보면 $V_0\lesssim2E_1$ 과 맞는다.

**의미** $V_0=10E_1$ 이면 2차 근사는 음의 에너지라는 터무니없는 값을 준다. 이때 입자는 거의 오른쪽 절반에만 갇혀 너비 $a/2$ 인 우물의 바닥 상태 $4E_1$ 에 다가간다(엄밀해 $2.72E_1$ 은 그쪽으로 가는 중이다). 섭동 이론은 출발점과 '닮은' 상태에서만 쓸모 있다. 상태가 질적으로 달라지면 다른 출발점(이 경우 반쪽 우물)에서 다시 전개하거나 「변분 원리와 WKB 근사」의 방법을 쓴다.

<!-- fig:qmech-9-ex6-compare -->

<!-- sim:mj-perturbation-vs-exact -->

#### 점근 급수 — 고차로 갈수록 나빠질 수도 있다

$\beta\xi^4$ 진동자에서 바닥 상태 에너지를 $\beta$ 로 전개한 급수는 계수가 $k!$ 처럼 자라 어떤 $\beta>0$ 에서도 수렴하지 않는다. $\beta<0$ 이면 퍼텐셜이 아래로 열려 속박 상태가 없으므로, 에너지가 $\beta=0$ 에서 해석적일 수 없기 때문이다. 그래도 처음 몇 항은 $\beta$ 가 작을 때 놀랍도록 정확하다(예제 3). 이런 급수를 **점근 급수**라 한다. 실제 계산에서는 처음 한두 항으로 충분하고, 어느 차수에서 멈출지는 다음 항의 크기를 보고 정한다.

#### ✔ 바로 확인

1. (O/X) 섭동 급수는 섭동이 아무리 작아도 언제나 수렴한다.
2. 빈칸: 비축퇴 섭동 이론이 믿을 만하려면 섞이는 모든 상태에 대해 $\lvert H'_{mn}\rvert$ 이 (    )보다 훨씬 작아야 한다.
3. 예제 6에서 $V_0\to\infty$ 이면 바닥 상태 에너지는 $E_1^0$ 의 몇 배에 다가가는가?

<details>
<summary>정답</summary>

1. X — $\beta\xi^4$ 진동자처럼 점근 급수가 되어 발산할 수 있다. 처음 몇 항만 쓸모 있다.
2. 에너지 간격 $\lvert E_n^0-E_m^0\rvert$
3. 4배 — 입자가 너비 $a/2$ 인 오른쪽 절반에 갇히므로 $\pi^2\hbar^2/2m(a/2)^2=4E_1^0$.

</details>

### ⑤ 축퇴 섭동 이론과 '좋은' 상태

#### 무엇이 잘못되나

준위 $E_n^0$ 에 정규 직교 상태 $\lvert n_1^0\rangle,\ldots,\lvert n_g^0\rangle$ 이 $g$ 겹으로 축퇴해 있으면, 그 선형 결합도 모두 같은 에너지의 고유 상태이다. 섭동을 켜면 정확한 고유 상태는 $\lambda\to0$ 에서 **특정한** 결합으로 다가간다. 그 결합을 미리 알 수 없으므로 0차 상태를 미지의 계수로 쓴다.

$$
\lvert\psi^0\rangle=\sum_{i=1}^{g}c_i\lvert n_i^0\rangle
$$

①의 1차 식 $(\hat H^0-E_n^0)\lvert\psi^{(1)}\rangle=(E^{(1)}-\hat H')\lvert\psi^0\rangle$ 에 왼쪽에서 $\langle n_j^0\vert$ 를 곱하면 왼쪽은 0이다. 따라서

$$
\sum_{i=1}^{g}W_{ji}\,c_i=E^{(1)}c_j,\qquad W_{ji}=\langle n_j^0\vert\hat H'\vert n_i^0\rangle
$$

**1차 에너지 보정은 축퇴 부분 공간에서 섭동의 행렬 $W$ 의 고유값이고, 올바른 0차 상태는 그 고유 벡터이다.** 아무 결합이나 고르면 오른쪽에 축퇴 부분 공간 성분이 남아 1차 식이 풀리지 않는다. 비축퇴 식의 분모 0은 이 모순이 드러난 것이다. $W$ 의 고유값이 서로 다르면 축퇴가 풀리고, 그 뒤의 2차 보정은 부분 공간 **밖의** 상태에 대해서만 비축퇴 식으로 더하면 된다.

#### '좋은' 상태를 미리 고르는 정리

$W$ 를 대각화하지 않고도 답을 알 때가 많다.

> [!IMPORTANT]
> 📌 **정리** 에르미트 연산자 $\hat A$ 가 $\hat H^0$, $\hat H'$ 과 모두 교환하고, 축퇴 상태들 $\lvert n_i^0\rangle$ 이 $\hat A$ 의 고유 상태로서 고유값 $a_i$ 가 서로 다르면, $W$ 는 이 기저에서 대각이다.

**증명** $0=\langle n_i^0\vert[\hat A,\hat H']\vert n_j^0\rangle=(a_i-a_j)W_{ij}$. $a_i\ne a_j$ 이면 $W_{ij}=0$.

그러면 이 상태들은 처음부터 '좋은' 상태이고 비축퇴 식 $E^{(1)}=W_{ii}$ 를 그대로 쓸 수 있다. 섭동이 깨뜨리지 않는 **대칭**을 찾는 것이 축퇴 섭동 계산의 지름길이다. 수소 원자의 응용에서 쓸 좋은 양자수를 미리 정리해 두자.

| 섭동 | 교환하는 연산자 | 좋은 기저 |
|---|---|---|
| 미세 구조(⑥~⑧) | $\hat L^2$, $\hat S^2$, $\hat J^2$, $\hat J_z$ | $\lvert n\,l\,j\,m_j\rangle$ |
| 강한 장 제이만(⑩) | $\hat L^2$, $\hat L_z$, $\hat S_z$ | $\lvert n\,l\,m_l\,m_s\rangle$ |
| 초미세(⑪) | $\hat F^2$, $\hat F_z$ ($\hat{\mathbf F}=\hat{\mathbf S}_e+\hat{\mathbf S}_p$) | 삼중항·단일항 |
| 슈타르크(⑫) | $\hat L_z$ (패리티는 깨진다) | $m$ 이 같은 $l$ 끼리의 섞임 |

#### 예제 7 — 정사각 우물의 첫째 들뜬 준위

한 변이 $a$ 인 2차원 정사각 무한 우물($0<x,y<a$)에 $\hat H'=\kappa(x-a/2)(y-a/2)$ 를 더한다. (1) 바닥 준위의 1차 보정 (2) 2겹 축퇴한 첫째 들뜬 준위($\psi_{12}$, $\psi_{21}$)의 갈라짐과 좋은 상태를 구하시오. ($\psi_{n_xn_y}=\tfrac2a\sin\tfrac{n_x\pi x}{a}\sin\tfrac{n_y\pi y}{a}$)

**풀이**
1차원 적분 두 개면 충분하다. $\tfrac2a\int_0^a(x-\tfrac a2)\sin^2\tfrac{\pi x}{a}dx=0$ (가운데에 대해 홀함수), $\tfrac2a\int_0^a(x-\tfrac a2)\sin\tfrac{\pi x}{a}\sin\tfrac{2\pi x}{a}dx=-\dfrac{16a}{9\pi^2}$.
(1) $E_{11}^{(1)}=\kappa\cdot0\cdot0=0$.
(2) $W_{11}=W_{22}=0$ 이고 $W_{12}=\kappa\left(-\dfrac{16a}{9\pi^2}\right)^2=\dfrac{256}{81\pi^4}\kappa a^2=0.0324\kappa a^2$. 그러므로

$$
W=0.0324\,\kappa a^2\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad E^{(1)}=\pm0.0324\,\kappa a^2
$$

이고 좋은 상태는 $\tfrac{1}{\sqrt2}(\psi_{12}\pm\psi_{21})$ 이다.

**의미** 좋은 상태는 $x\leftrightarrow y$ 맞바꿈 $\hat P$ 의 고유 상태(대칭·반대칭)이다. $\hat P$ 는 정사각 우물과 섭동 $(x-\tfrac a2)(y-\tfrac a2)$ 을 모두 바꾸지 않으므로 정리에 따라 처음부터 이 기저를 고를 수 있었다. 섭동이 두 방향의 축퇴를 '어느 쪽으로' 풀지는 그 섭동의 대칭이 정한다.

<!-- fig:qmech-9-good-states -->

#### ✔ 바로 확인

1. (O/X) 축퇴 준위의 1차 에너지 보정은 축퇴 부분 공간에서 $\hat H'$ 의 행렬을 대각화해 얻는다.
2. 빈칸: $\hat H^0$ 과 $\hat H'$ 에 모두 교환하는 에르미트 연산자의 고유값이 서로 다른 축퇴 상태들은 (    ) 상태이다.
3. 예제 7에서 섭동이 $\kappa xy$ 라면 $W_{11}$ 이 0이 아니게 된다. 그래도 좋은 상태가 $\tfrac{1}{\sqrt2}(\psi_{12}\pm\psi_{21})$ 인 까닭은?

<details>
<summary>정답</summary>

1. O
2. 좋은('good')
3. $\kappa xy$ 도 $x\leftrightarrow y$ 맞바꿈에 대해 바뀌지 않으므로 $\hat P$ 가 여전히 섭동과 교환한다. 대각 원소는 둘 다 같은 값($\kappa a^2/4$)만큼 더해질 뿐이다.

</details>

### ⑥ 수소 원자의 미세 구조 Ⅰ — 상대론적 운동 에너지 보정

#### 섭동 항

「3차원 문제와 수소 원자」의 해밀토니안은 운동 에너지를 $p^2/2m$ 으로 썼다. 상대론적 운동 에너지를 $p/mc$ 로 펼치면

$$
\begin{aligned}
T&=\sqrt{p^2c^2+m^2c^4}-mc^2\\
&=mc^2\left[\sqrt{1+(p/mc)^2}-1\right]\\
&=\frac{p^2}{2m}-\frac{p^4}{8m^3c^2}+\cdots
\end{aligned}
$$

이다($\sqrt{1+u}=1+\tfrac u2-\tfrac{u^2}{8}+\cdots$). 따라서 가장 낮은 차수의 상대론 보정은

$$
\hat H'_r=-\frac{\hat p^4}{8m^3c^2}
$$

이다(이 단원의 $m$ 은 전자 질량 $m_e$). 디딤 예제 3에서 보았듯이 이 항은 보어 에너지의 $\alpha^2$ 배 정도이다.

#### 축퇴가 있어도 비축퇴 식을 쓸 수 있는 까닭

준위 $n$ 은 $n^2$ 겹(스핀까지 $2n^2$ 겹) 축퇴해 있다. 그러나 $\hat p^4=(\hat{\mathbf p}\cdot\hat{\mathbf p})^2$ 은 회전에 대해 불변이므로 $\hat L^2$, $\hat L_z$ 와 교환하고, 스핀에는 작용하지 않는다. $\lvert n\,l\,m_l\,m_s\rangle$ 들은 $(l,m_l,m_s)$ 로 모두 구별되므로 ⑤의 정리에 따라 좋은 상태이다. 비축퇴 식을 그대로 쓴다.

$$
E_r^{(1)}=-\frac{1}{8m^3c^2}\langle\hat p^4\rangle=-\frac{1}{2mc^2}\left\langle\left(\frac{\hat p^2}{2m}\right)^2\right\rangle
$$

#### 적분을 피하는 손놀림

$\hat p^4$ 을 직접 미분하지 않고 네 단계로 돌아간다.

| 단계 | 하는 일 | 남는 것 |
|---|---|---|
| 1 | $\hat p^2$ 하나를 왼쪽 상태에 작용시킨다 | $\langle\hat p^2\psi\vert\hat p^2\psi\rangle$ |
| 2 | 슈뢰딩거 방정식으로 $\hat p^2/2m$ 을 $E_n-V$ 로 바꾼다 | $\langle(E_n-V)^2\rangle$ |
| 3 | 제곱을 펼친다 | $\langle V\rangle$ 와 $\langle V^2\rangle$ |
| 4 | $\langle1/r\rangle$, $\langle1/r^2\rangle$ 을 넣는다 | $E_n$, $n$, $l$ 만의 식 |

$\hat p^2/2m$ 은 에르미트이므로 $\langle\psi\vert\hat p^4\vert\psi\rangle=\langle\hat p^2\psi\vert\hat p^2\psi\rangle$ 이다. 고유 상태에서는 슈뢰딩거 방정식에 따라 $\dfrac{\hat p^2}{2m}\psi=(E_n-V)\psi$ 이므로

$$
\begin{aligned}
E_r^{(1)}&=-\frac{1}{2mc^2}\left\langle(E_n-V)^2\right\rangle\\
&=-\frac{1}{2mc^2}\left[E_n^2-2E_n\langle V\rangle+\langle V^2\rangle\right]
\end{aligned}
$$

가 된다. 미분 네 번이 기댓값 두 개로 바뀌었다. $V=-ke^2/r$ ($k=1/4\pi\varepsilon_0$)이고 필요한 것은 「3차원 문제와 수소 원자」 ⑤에서 구한

$$
\left\langle\frac1r\right\rangle=\frac{1}{n^2a_0},\qquad\left\langle\frac1{r^2}\right\rangle=\frac{1}{(l+\frac12)n^3a_0^2}
$$

이다. 뒤의 것은 지름 방정식의 유효 퍼텐셜에 들어 있는 $l$ 을 매개변수로 보고 파인만–헬만 정리 $\partial E_n/\partial l=\langle\partial\hat H/\partial l\rangle$ 를 적용해 얻은 값이다. $E_n=-ke^2/2a_0n^2$ 에서 $ke^2/a_0=-2n^2E_n$ 이므로

$$
\langle V\rangle=2E_n,\qquad\langle V^2\rangle=\frac{(ke^2/a_0)^2}{(l+\frac12)n^3}=\frac{4nE_n^2}{l+\frac12}
$$

를 넣으면

$$
\boxed{E_r^{(1)}=-\frac{E_n^2}{2mc^2}\left[\frac{4n}{l+\frac12}-3\right]}
$$

이다. 상대론 보정은 언제나 음수이고(괄호는 $n\ge l+1$ 에서 양수), $l$ 이 작을수록 크다. 핵 가까이 들어오는 궤도일수록 전자가 빨라지기 때문이다. 같은 $n$ 안에서 $l$ 에 대한 축퇴가 풀린다.

> [!WARNING]
> ⚠️ $l=0$ 상태는 원점에서 $\psi\ne0$ 이어서 $\hat p^4$ 의 에르미트성이 미묘해진다($\nabla^2(1/r)$ 의 델타 함수). 정밀하게 따지면 문제가 없고 결과식도 그대로 맞는다. 디랙 방정식의 결과와 비교해 확인된다(⑧).

#### 예제 8 — 상대론 보정의 크기

수소의 $1s$, $2s$, $2p$ 에서 $E_r^{(1)}$ 을 eV 단위로 구하고, $1s$ 의 보정이 $E_1$ 의 몇 배인지 $\alpha^2$ 으로 나타내시오. ($E_1=-13.61\ \mathrm{eV}$, $mc^2=0.5110\ \mathrm{MeV}$)

**풀이**
$1s$: $E_1^2/2mc^2=13.61^2/(1.022\times10^6)=1.812\times10^{-4}\ \mathrm{eV}$, 괄호 $=8-3=5$ 이므로 $E_r^{(1)}=-9.06\times10^{-4}\ \mathrm{eV}$.
$2s$: $E_2^2/2mc^2=1.133\times10^{-5}\ \mathrm{eV}$, 괄호 $=16-3=13$, $-1.47\times10^{-4}\ \mathrm{eV}$.
$2p$: 괄호 $=\tfrac{8}{1.5}-3=2.33$, $-2.64\times10^{-5}\ \mathrm{eV}$.
비율: $E_r^{(1)}(1s)=-5E_1^2/2mc^2$ 이고 $E_1/mc^2=-\tfrac12\alpha^2$ 이므로 $\dfrac{E_r^{(1)}(1s)}{E_1}=-\dfrac{5E_1}{2mc^2}=\tfrac54\alpha^2=6.66\times10^{-5}$.

**의미** $2s$ 가 $2p$ 보다 $1.2\times10^{-4}\ \mathrm{eV}$ 아래로 내려간다. 그런데 실제 $2s_{1/2}$ 와 $2p_{1/2}$ 는 (램 이동을 빼면) 같은 에너지이다. 스핀–궤도 결합이 이 차이를 정확히 메운다(⑧).

#### ✔ 바로 확인

1. (O/X) 상대론적 운동 에너지 보정은 $l$ 이 작을수록 크기가 크다.
2. 빈칸: $\langle\hat p^4\rangle$ 을 기댓값 $\langle V\rangle$ 과 $\langle V^2\rangle$ 로 바꿀 때 쓰는 것은 $\hat p^2/2m$ 의 (    )성과 슈뢰딩거 방정식이다.
3. 수소꼴 이온(핵전하 $Ze$)에서 상대론 보정은 $Z$ 의 몇 제곱에 비례하는가?

<details>
<summary>정답</summary>

1. O — 괄호 $4n/(l+\tfrac12)-3$ 이 $l$ 이 작을수록 크다.
2. 에르미트
3. $Z^4$ — $E_n\propto Z^2$ 이고 보정은 $E_n^2/mc^2$ 에 비례한다.

</details>

### ⑦ 수소 원자의 미세 구조 Ⅱ — 스핀–궤도 결합

#### 전자가 느끼는 자기장

전자와 함께 움직이는 틀에서 보면 양성자가 전자 둘레를 돈다. 반지름 $r$, 주기 $\tau$ 로 도는 전하 $e$ 는 전류 $I=e/\tau$ 의 고리이고, 고리 중심(전자 자리)에 비오–사바르 법칙의 자기장 $B=\mu_0I/2r$ 을 만든다. 전자의 궤도 각운동량 $L=mr^2(2\pi/\tau)$ 으로 $\tau$ 를 지우고 $\mu_0\varepsilon_0=1/c^2$ 을 쓰면

$$
\mathbf B=\frac{1}{4\pi\varepsilon_0}\frac{e}{mc^2r^3}\,\mathbf L
$$

이고 방향은 $\mathbf L$ 과 같다. 전자의 스핀 자기 모멘트는 $g=2$ 로 $\boldsymbol\mu=-\dfrac{e}{m}\mathbf S$ 이다(물리화학 「진동·회전 운동과 수소 원자」 ⑩). 에너지 $-\boldsymbol\mu\cdot\mathbf B$ 는 $\dfrac{e^2}{4\pi\varepsilon_0}\dfrac{1}{m^2c^2r^3}\mathbf S\cdot\mathbf L$ 이 된다.

<!-- fig:qmech-9-spin-orbit-frames -->

#### 토머스 인자

그런데 전자의 틀은 원운동하는, 곧 **가속하는** 틀이다. 가속하는 틀로 연달아 로런츠 변환을 하면 틀 자체가 회전한다(**토머스 세차**). 이 운동학적 회전이 위 에너지의 정확히 절반을 지운다. 그래서

$$
\boxed{\hat H'_\mathrm{so}=\frac{e^2}{8\pi\varepsilon_0}\frac{1}{m^2c^2r^3}\,\hat{\mathbf S}\cdot\hat{\mathbf L}}
$$

이다. 인자 $\tfrac12$ 을 손으로 붙이는 것이 어색해 보이지만, 디랙 방정식을 비상대론 극한으로 펼치면 이 계수가 저절로 나온다.

#### 좋은 상태와 기댓값

$\hat{\mathbf S}\cdot\hat{\mathbf L}=\tfrac12(\hat J^2-\hat L^2-\hat S^2)$ 이므로 $\hat H'_\mathrm{so}$ 는 $\hat L^2$, $\hat S^2$, $\hat J^2$, $\hat J_z$ 와 교환하지만 $\hat L_z$, $\hat S_z$ 와는 교환하지 않는다. 좋은 상태는 $\lvert n\,l\,j\,m_j\rangle$ 이다. ⑥의 $\hat H'_r$ 도 이 연산자들과 교환하므로 두 섭동은 같은 기저에서 함께 대각이다. 디딤돌 4에서

$$
\langle\hat{\mathbf S}\cdot\hat{\mathbf L}\rangle=\frac{\hbar^2}{2}\left[j(j+1)-l(l+1)-\tfrac34\right]
$$

이고, 지름 부분은 ($l\ge1$)

$$
\left\langle\frac{1}{r^3}\right\rangle=\frac{1}{l(l+\frac12)(l+1)\,n^3a_0^3}
$$

이다. 이 값은 지름 방정식에서 나오는 크라머르스 관계(「3차원 문제와 수소 원자」 ⑤)에 $s=-1$ 을 넣어 $\langle1/r^2\rangle$ 로부터 얻는다. 둘을 곱하고 $\hbar^2/ma_0=ke^2$ 과 $E_n^2/mc^2=k^2e^4/4a_0^2n^4mc^2$ 를 쓰면

$$
\begin{aligned}
E_\mathrm{so}^{(1)}&=\frac{ke^2}{2m^2c^2}\left\langle\frac{1}{r^3}\right\rangle\langle\hat{\mathbf S}\cdot\hat{\mathbf L}\rangle\\
&=\frac{E_n^2}{mc^2}\,\frac{n\left[j(j+1)-l(l+1)-\frac34\right]}{l(l+\frac12)(l+1)}
\end{aligned}
$$

이다.

#### 예제 9 — $2p$ 전자가 느끼는 자기장과 스핀–궤도 갈라짐

(1) $2p$ 전자에 대해 위 자기장 식의 크기를 $\langle1/r^3\rangle$ 과 $L=\sqrt2\hbar$ 로 어림하시오. (2) $2p_{3/2}$, $2p_{1/2}$ 의 $E_\mathrm{so}^{(1)}$ 을 구하고, 상태 수로 가중한 평균이 0임을 확인하시오.

**풀이**
(1) $\langle1/r^3\rangle=\dfrac{1}{24a_0^3}=2.81\times10^{29}\ \mathrm{m^{-3}}$. $B=\dfrac{(8.988\times10^9)(1.602\times10^{-19})}{(9.109\times10^{-31})(2.998\times10^8)^2}(2.81\times10^{29})(1.414)(1.055\times10^{-34})\approx0.74\ \mathrm{T}$.
(2) $E_2^2/mc^2=2.27\times10^{-5}\ \mathrm{eV}$, $n=2$, $l=1$ 에서 분모 $l(l+\tfrac12)(l+1)=3$.
$j=\tfrac32$: 대괄호 $\tfrac{15}{4}-2-\tfrac34=1$, $E_\mathrm{so}=2.27\times10^{-5}\times\tfrac23=+1.51\times10^{-5}\ \mathrm{eV}$.
$j=\tfrac12$: 대괄호 $=-2$, $E_\mathrm{so}=-3.02\times10^{-5}\ \mathrm{eV}$.
가중 평균: $4(+1.51)+2(-3.02)=0$.

**의미** 원자 안의 전자는 실험실의 센 영구 자석에 맞먹는 자기장을 느낀다. 그래서 1 T 근처의 바깥 자기장에서 제이만 효과가 미세 구조와 맞먹는다(⑩). 무게 중심이 그대로인 것은 물리화학 9 ⑦의 란데 간격 규칙과 같은 성질이다.

#### ✔ 바로 확인

1. (O/X) 스핀–궤도 결합이 있으면 $m_l$ 과 $m_s$ 는 더 이상 좋은 양자수가 아니다.
2. 빈칸: 전자의 틀이 가속하기 때문에 생기는 운동학적 회전을 (    ) 세차라 하며, 스핀–궤도 에너지에 인자 (    )을 준다.
3. $l=0$ 상태의 스핀–궤도 결합 에너지는?

<details>
<summary>정답</summary>

1. O — $\hat H'_\mathrm{so}$ 는 $\hat J_z$ 와는 교환하지만 $\hat L_z$, $\hat S_z$ 와는 교환하지 않는다.
2. 토머스, $\tfrac12$
3. 0 — $\hat{\mathbf L}\vert\psi\rangle=0$. (대신 ⑧의 다윈 항이 $l=0$ 에만 생긴다.)

</details>

### ⑧ 수소 원자의 미세 구조 Ⅲ — 결과 식과 그 너머

#### 두 보정의 합

$j=l\pm\tfrac12$ 두 경우를 나누어 ⑥과 ⑦을 더한다. 공통 인자 $E_n^2/2mc^2$ 을 앞으로 빼고 남는 괄호를 견주면 이렇다.

| $j$ | ⑦의 대괄호 | $E_\mathrm{so}$ 의 몫 | 합의 괄호 |
|---|---|---|---|
| $l+\tfrac12$ | $l$ | $\dfrac{2n}{(l+\frac12)(l+1)}$ | $3-\dfrac{4n}{l+\frac12}+\dfrac{2n}{(l+\frac12)(l+1)}=3-\dfrac{4n}{l+1}$ |
| $l-\tfrac12$ | $-(l+1)$ | $-\dfrac{2n}{l(l+\frac12)}$ | $3-\dfrac{4n}{l+\frac12}-\dfrac{2n}{l(l+\frac12)}=3-\dfrac{4n}{l}$ |

두 경우 모두 분모가 $j+\tfrac12$ 이다. 따라서

$$
\boxed{E_\mathrm{fs}^{(1)}=\frac{E_n^2}{2mc^2}\left(3-\frac{4n}{j+\frac12}\right)}
$$

$l$ 이 사라지고 $j$ 만 남았다. $l=0$ 에서는 스핀–궤도 항이 없지만, 디랙 방정식에서 나오는 또 하나의 항(전자의 위치가 콤프턴 파장 정도로 '떨리는' 효과로 해석되는 **다윈 항**)이 원점의 $\lvert\psi(0)\rvert^2$ 에 비례하는 보정을 주어 같은 식을 완성한다. $E_n/mc^2=-\alpha^2/2n^2$ 을 쓰면 미세 구조까지의 준위는

$$
E_{nj}=-\frac{13.6\ \mathrm{eV}}{n^2}\left[1+\frac{\alpha^2}{n^2}\left(\frac{n}{j+\frac12}-\frac34\right)\right]
$$

이다. 읽어 낼 것은 셋이다. (1) 모든 준위가 보어 값보다 조금 내려간다. (2) 준위는 $n$ 과 $j$ 로만 정해진다. 그래서 $2s_{1/2}$ 와 $2p_{1/2}$ 는 여전히 같은 에너지이다. (3) 같은 $n$ 에서 $j$ 가 클수록 높다.

#### 예제 10 — $n=2$, $3$ 의 미세 구조

(1) $n=2$ 의 $j=\tfrac12$, $\tfrac32$ 준위의 $E_\mathrm{fs}^{(1)}$ 과 $2p_{3/2}$–$2p_{1/2}$ 간격(eV, GHz, cm⁻¹)을 구하시오. (2) $n=3$ 의 세 준위 사이 간격을 GHz 로 구하시오.

**풀이**
(1) $E_2^2/2mc^2=1.133\times10^{-5}\ \mathrm{eV}$ 이고 괄호는 $j=\tfrac12$ 에서 $3-8=-5$, $j=\tfrac32$ 에서 $3-4=-1$. $E_\mathrm{fs}=-5.66\times10^{-5}$, $-1.13\times10^{-5}\ \mathrm{eV}$. 간격 $4\times1.133\times10^{-5}=4.53\times10^{-5}\ \mathrm{eV}$, $\nu=\Delta E/h=10.96\ \mathrm{GHz}$, $\Delta E/hc=0.365\ \mathrm{cm^{-1}}$.
(2) $E_3^2/2mc^2=2.237\times10^{-6}\ \mathrm{eV}$, 괄호는 $j=\tfrac12,\tfrac32,\tfrac52$ 에서 $-9$, $-3$, $-1$. 간격은 $6\times2.237\times10^{-6}=1.34\times10^{-5}\ \mathrm{eV}$ ($3.25\ \mathrm{GHz}$)와 $2\times2.237\times10^{-6}=4.47\times10^{-6}\ \mathrm{eV}$ ($1.08\ \mathrm{GHz}$).

**의미** Hα 선($n=3\to2$)은 이 준위들 사이의 전이 여러 개의 묶음이고, 그 퍼짐은 0.3~0.4 cm⁻¹ 정도이다. 상온 수소 기체의 도플러 넓어짐(약 0.2 cm⁻¹)과 비슷하여, 미세 구조를 분해하려면 원자를 식히거나 도플러 효과를 없애는 분광법이 필요하다.

<!-- fig:qmech-9-fine-structure -->

#### 디랙 방정식과 램 이동 — 맛보기

전자의 상대론적 파동 방정식인 디랙 방정식은 수소 원자를 정확히 풀어

$$
\begin{aligned}
E_{nj}&=mc^2\left\{\left[1+\frac{\alpha^2}{D^2}\right]^{-1/2}-1\right\}\\
D&=n-(j+\tfrac12)+\sqrt{(j+\tfrac12)^2-\alpha^2}
\end{aligned}
$$

를 준다. 이것을 $\alpha^2$ 까지 펼치면 위의 $E_{nj}$ 와 정확히 같다. 섭동 이론의 세 항(상대론·스핀–궤도·다윈)이 디랙 이론의 첫 보정이었던 것이다. 그러나 1947년 램(Lamb)과 러더퍼드(Retherford)는 $2s_{1/2}$ 가 $2p_{1/2}$ 보다 약 $1.06\ \mathrm{GHz}$ 높다는 것을 마이크로파 실험으로 보였다. 이 **램 이동**은 전자기장의 양자 요동이 만드는 효과로, 양자 전기역학이 설명한다.

#### ✔ 바로 확인

1. (O/X) 미세 구조까지 넣은 수소 원자의 에너지는 $n$ 과 $l$ 에 따라 정해진다.
2. 빈칸: 디랙 이론에서도 같은 에너지인 $2s_{1/2}$ 와 $2p_{1/2}$ 를 갈라 놓는 효과를 (    )이라 한다.
3. $n=2$ 의 미세 구조 간격은 $n=3$ 의 $j=\tfrac12$–$\tfrac32$ 간격의 몇 배인가?

<details>
<summary>정답</summary>

1. X — $n$ 과 $j$ 로 정해진다.
2. 램 이동
3. $4.53/1.34=3.375$ 배 $=\tfrac{27}{8}$.

</details>

### ⑨ 제이만 효과 Ⅰ — 약한 장과 랑데 $g_J$

#### 섭동 항

궤도 운동과 스핀의 자기 모멘트는 $\boldsymbol\mu_l=-\dfrac{e}{2m}\mathbf L$, $\boldsymbol\mu_s=-\dfrac{e}{m}\mathbf S$ ($g_s=2$)이다. 바깥 자기장 $\mathbf B=B\hat{\mathbf z}$ 속에서 에너지는

$$
\begin{aligned}
\hat H'_Z&=-(\boldsymbol\mu_l+\boldsymbol\mu_s)\cdot\mathbf B=\frac{e}{2m}(\hat{\mathbf L}+2\hat{\mathbf S})\cdot\mathbf B\\
&=\frac{\mu_B B}{\hbar}(\hat L_z+2\hat S_z),\qquad \mu_B=\frac{e\hbar}{2m}
\end{aligned}
$$

이다($\mu_B=9.274\times10^{-24}\ \mathrm{J/T}=5.788\times10^{-5}\ \mathrm{eV/T}$). 스핀의 $g$ 가 2 라서 $\hat{\mathbf L}+2\hat{\mathbf S}$ 는 $\hat{\mathbf J}$ 와 나란하지 않다. 제이만 효과의 모든 복잡함이 여기서 나온다. 무엇이 좋은 상태인지는 $\hat H'_Z$ 와 미세 구조 가운데 어느 쪽이 큰지에 달려 있다.

#### 약한 장: $\mu_BB\ll$ 미세 구조

미세 구조가 크면 그것까지 넣은 $\lvert n\,l\,j\,m_j\rangle$ 이 비섭동 상태이고, $\hat H'_Z$ 가 섭동이다. 남은 축퇴는 $m_j$ 의 $2j+1$ 겹이다. $\hat H'_Z$ 는 $\hat J_z$ 와 교환하고 그 상태들은 $m_j$ 로 구별되므로 좋은 상태이다. 1차 에너지는

$$
E_Z^{(1)}=\frac{\mu_BB}{\hbar}\langle\hat J_z+\hat S_z\rangle=\mu_BB\left(m_j+\frac{\langle\hat S_z\rangle}{\hbar}\right)
$$

이다. $\langle\hat S_z\rangle$ 을 구하는 데는 **투영 정리**를 쓴다. 고전적인 그림으로 말하면, $\mathbf L$ 과 $\mathbf S$ 는 스핀–궤도 결합 때문에 보존되는 $\mathbf J$ 둘레를 빠르게 세차하므로 $\mathbf S$ 의 시간 평균은 $\mathbf J$ 방향 성분만 남는다.

<!-- fig:qmech-9-vector-model -->

$$
\langle\hat{\mathbf S}\rangle=\frac{\langle\hat{\mathbf S}\cdot\hat{\mathbf J}\rangle}{j(j+1)\hbar^2}\,\langle\hat{\mathbf J}\rangle
$$

양자역학에서도 같은 $j$ 안의 행렬 원소에 대해 이 식이 정확히 성립한다(벡터 연산자에 대한 위그너–에카르트 정리의 한 결과). $\hat{\mathbf S}\cdot\hat{\mathbf J}=\tfrac12(\hat J^2+\hat S^2-\hat L^2)$ 을 넣으면

$$
\boxed{\begin{aligned}E_Z^{(1)}&=g_J\,\mu_BB\,m_j\\ g_J&=1+\frac{j(j+1)-l(l+1)+\frac34}{2j(j+1)}\end{aligned}}
$$

이다. $g_J$ 를 **랑데 $g$ 인자**(Landé g-factor)라 한다(물리화학 9 의 '란데 간격 규칙'과 같은 사람이다). 각 $(n,l,j)$ 준위가 $2j+1$ 개의 같은 간격으로 갈라지는데, 간격이 준위마다 다르다. 이것이 역사적으로 '이상 제이만 효과'라 불린 것이다.

| 준위 | $^2S_{1/2}$ | $^2P_{1/2}$ | $^2P_{3/2}$ | $^2D_{3/2}$ | $^2D_{5/2}$ |
|---|---|---|---|---|---|
| $g_J$ | 2 | 2/3 | 4/3 | 4/5 | 6/5 |

디딤 예제 4에서 클렙슈–고르단 계수로 직접 구한 $\lvert\tfrac12,\tfrac12\rangle$ 의 $\langle\hat L_z+2\hat S_z\rangle=\tfrac13\hbar$ 는 $g_Jm_j=\tfrac23\cdot\tfrac12$ 과 같다. 같은 방법으로 $\lvert\tfrac32,\tfrac12\rangle$ 에서 $\tfrac23(1)+\tfrac13(0)=\tfrac23=\tfrac43\cdot\tfrac12$ 이다.

#### 예제 11 — 0.10 T 에서 수소 $n=2$ 의 갈라짐

$B=0.10\ \mathrm{T}$ 에서 $2s_{1/2}$, $2p_{1/2}$, $2p_{3/2}$ 준위가 각각 몇 개로 갈라지는지와 이웃 $m_j$ 사이 간격(GHz)을 구하시오. 이 자기장이 '약한 장'인지 판단하시오.

**풀이**
$\mu_BB=5.79\times10^{-6}\ \mathrm{eV}$, $\mu_BB/h=1.40\ \mathrm{GHz}$.
$2s_{1/2}$: 2개, 간격 $g_J\mu_BB/h=2\times1.40=2.80\ \mathrm{GHz}$. $2p_{1/2}$: 2개, $0.933\ \mathrm{GHz}$. $2p_{3/2}$: 4개, $1.87\ \mathrm{GHz}$.
판단: 미세 구조 간격 $4.53\times10^{-5}\ \mathrm{eV}$ 에 비해 $\mu_BB$ 는 0.13 배이다. 약한 장 근사는 대체로 맞지만 2차 효과(⑩의 $j$ 섞임)가 몇 % 생긴다.

**의미** 미세 구조 덕분에 같은 에너지였던 $2s_{1/2}$ 와 $2p_{1/2}$ 도 $g_J$ 가 달라(2 와 2/3) 자기장에서 서로 다른 간격으로 갈라진다. $\hat H'_Z$ 는 $l$ 을 바꾸지 않으므로 두 준위가 같은 에너지여도 서로 섞이지 않는다.

<!-- fig:qmech-9-weak-zeeman -->

#### ✔ 바로 확인

1. (O/X) 약한 장에서 좋은 양자수는 $l$, $j$, $m_j$ 이다.
2. 빈칸: $^2P_{3/2}$ 준위의 랑데 인자는 (    )이다.
3. $^2S_{1/2}$ 의 $g_J=2$ 가 전자 스핀의 $g$ 와 같은 까닭은?

<details>
<summary>정답</summary>

1. O
2. $4/3$
3. $l=0$ 이면 궤도 자기 모멘트가 없어 원자의 자기 모멘트가 전부 스핀에서 오기 때문이다.

</details>

### ⑩ 제이만 효과 Ⅱ — 강한 장(파셴–바크)과 중간 장

#### 강한 장: $\mu_BB\gg$ 미세 구조

자기장이 미세 구조보다 훨씬 세면 순서를 바꾼다. 보어 해밀토니안에 $\hat H'_Z$ 를 더한 것이 정확히 풀린다. $\lvert n\,l\,m_l\,m_s\rangle$ 은 $\hat L_z$, $\hat S_z$ 의 고유 상태이므로

$$
E_{n,m_l,m_s}=-\frac{13.6\ \mathrm{eV}}{n^2}+\mu_BB\,(m_l+2m_s)
$$

이다. 이것이 **파셴–바크 효과**(Paschen–Back effect)이다. 이제 미세 구조가 섭동이다. 남은 축퇴(예: $l$ 이 다르거나, $(m_l,m_s)=(1,-\tfrac12)$ 와 $(-1,+\tfrac12)$ 처럼 $m_l+2m_s$ 가 같은 상태)가 있지만, $\hat{\mathbf S}\cdot\hat{\mathbf L}=\hat S_z\hat L_z+\tfrac12(\hat S_+\hat L_-+\hat S_-\hat L_+)$ 의 비대각 부분은 $m_l+2m_s$ 를 $\pm1$ 바꾸므로 축퇴한 상태끼리는 잇지 않는다. 따라서 대각 원소 $\langle\hat{\mathbf S}\cdot\hat{\mathbf L}\rangle=\hbar^2m_lm_s$ 만 쓰면 된다. ⑥과 ⑦을 이 기저에서 다시 계산하면($l=0$ 은 다윈 항과 함께 대괄호 안 분수가 1)

$$
E_\mathrm{fs}^{(1)}=\frac{13.6\ \mathrm{eV}\,\alpha^2}{n^3}\left\{\frac{3}{4n}-\frac{l(l+1)-m_lm_s}{l(l+\frac12)(l+1)}\right\}
$$

이다. 문제 13에서 이 식을 $n=2$, $B=10\ \mathrm{T}$ 에 써 본다.

#### 중간 장: $n=2$ 의 8×8 행렬

두 효과가 비슷하면 어느 것도 섭동으로 둘 수 없다. 축퇴 섭동 이론의 정신대로, $n=2$ 의 여덟 상태 전체에서 $\hat H'_\mathrm{fs}+\hat H'_Z$ 의 행렬을 만들어 대각화한다. 기저는 $\lvert l\,j\,m_j\rangle$ 로 잡고 $\gamma=E_2^2/2mc^2=(\alpha/8)^2\,13.6\ \mathrm{eV}=1.13\times10^{-5}\ \mathrm{eV}$, $\beta=\mu_BB$ 라 쓴다. 미세 구조는 대각($2s_{1/2}$, $2p_{1/2}$ 는 $-5\gamma$, $2p_{3/2}$ 는 $-\gamma$)이다. $\hat H'_Z$ 는 $m_j$ 와 $l$ 을 바꾸지 않으므로 행렬은 작은 덩어리로 나뉜다.

| 상태 | 덩어리 | 에너지($E_2$ 기준) |
|---|---|---|
| $2s_{1/2}$, $m_j=\pm\tfrac12$ | $1\times1$ 두 개 | $-5\gamma\pm\beta$ |
| $2p_{3/2}$, $m_j=\pm\tfrac32$ | $1\times1$ 두 개($\lvert\pm1,\pm\tfrac12\rangle$ 하나뿐) | $-\gamma\pm2\beta$ |
| $2p$, $m_j=\pm\tfrac12$ | $2\times2$ 두 개($j=\tfrac32$ 와 $j=\tfrac12$ 가 섞인다) | 아래에서 대각화 |

$m_j=+\tfrac12$ 덩어리를 디딤돌 4의 클렙슈–고르단 계수로 계산하자. $\hat L_z+2\hat S_z=\hat J_z+\hat S_z$ 이고, 대각 원소는 ⑨에서 구한 $\tfrac23\beta$, $\tfrac13\beta$ 이다. 비대각 원소는

$$
\begin{aligned}
\langle\tfrac32,\tfrac12\vert\hat S_z\vert\tfrac12,\tfrac12\rangle&=\sqrt{\tfrac23}\left(-\sqrt{\tfrac13}\right)\tfrac{\hbar}{2}+\sqrt{\tfrac13}\sqrt{\tfrac23}\left(-\tfrac{\hbar}{2}\right)\\
&=-\frac{\sqrt2}{3}\hbar
\end{aligned}
$$

이므로

$$
W_{m_j=\frac12}=\begin{pmatrix}-\gamma+\frac23\beta&-\frac{\sqrt2}{3}\beta\\[2pt]-\frac{\sqrt2}{3}\beta&-5\gamma+\frac13\beta\end{pmatrix}
$$

이고 고유값은

$$
E_\pm=E_2-3\gamma+\frac{\beta}{2}\pm\sqrt{4\gamma^2+\frac23\gamma\beta+\frac{\beta^2}{4}}
$$

이다. $m_j=-\tfrac12$ 덩어리는 $\beta\to-\beta$ 로 바꾼 같은 꼴이다. 두 극한을 확인하자. $\beta\ll\gamma$ 이면 제곱근 $\approx2\gamma+\beta/6$ 이므로 $E_+\approx E_2-\gamma+\tfrac23\beta$ ($2p_{3/2}$, $g_Jm_j=\tfrac43\cdot\tfrac12$), $E_-\approx E_2-5\gamma+\tfrac13\beta$ ($2p_{1/2}$, $\tfrac23\cdot\tfrac12$)로 ⑨와 같다. $\beta\gg\gamma$ 이면 $E_\pm\approx E_2+\tfrac{\beta}{2}\pm\tfrac{\beta}{2}$, 곧 $m_l+2m_s=1$ 과 $0$ 으로 파셴–바크 결과와 같다.

자기장의 세기에 따른 세 가지 셈법을 견주면 이렇다.

| 영역 | 섭동으로 두는 것 | 기저 | 에너지 |
|---|---|---|---|
| 약한 장(⑨), $\mu_BB\ll$ 미세 구조 | $\hat H'_Z$ | $\lvert n\,l\,j\,m_j\rangle$ | 미세 구조 준위 $+\,g_J\mu_BBm_j$ |
| 중간 장, 두 효과가 비슷 | 없다(둘을 함께 대각화한다) | $n=2$ 의 여덟 상태 전체 | $\hat H'_\mathrm{fs}+\hat H'_Z$ 의 고유값을 $E_2$ 에 더한다 |
| 강한 장, $\mu_BB\gg$ 미세 구조 | 미세 구조 | $\lvert n\,l\,m_l\,m_s\rangle$ | 보어 준위 $+\,\mu_BB(m_l+2m_s)+E_\mathrm{fs}^{(1)}$ (이 소절의 $m_l$, $m_s$ 식) |

#### 예제 12 — 1 T 에서의 $n=2$ 준위

$B=1.00\ \mathrm{T}$ 에서 $m_j=+\tfrac12$ 의 두 $2p$ 준위를 $\gamma$ 단위로 구하고, 1차 약한 장 근사와 비교하시오.

**풀이**
$\beta/\gamma=5.789\times10^{-5}/1.133\times10^{-5}=5.11$.
$E_\pm-E_2=\gamma\left[-3+2.555\pm\sqrt{4+3.41+6.53}\right]=\gamma(-0.445\pm3.733)=+3.29\gamma,\ -4.18\gamma$.
약한 장 1차 근사: $-1+\tfrac23(5.11)=+2.41\gamma$, $-5+\tfrac13(5.11)=-3.30\gamma$.

**의미** 1 T 에서는 약한 장 근사가 $\gamma$ 의 0.9 배나 틀린다. 실험실의 전자석 범위가 정확히 중간 장이고, 이 영역의 준위는 대각화로만 정확히 구할 수 있다. 8×8 행렬을 직접 대각화하면 여덟 준위가 $B=0$ 의 $\lvert j,m_j\rangle$ 이름표에서 센 장의 $\lvert m_l,m_s\rangle$ 이름표로 끊김 없이 이어진다. 같은 $m_j$ 끼리는 서로 피해 가고(준위 반발), $m_j$ 가 다른 준위는 엇갈려 지나간다.

<!-- fig:qmech-9-intermediate-zeeman -->

<!-- sim:mj-hydrogen-n2-zeeman -->

#### ✔ 바로 확인

1. (O/X) 강한 장에서는 $m_l$ 과 $m_s$ 가 좋은 양자수이다.
2. 빈칸: 중간 장에서 $\hat H'_Z$ 가 섞는 것은 같은 $l$, 같은 (    ) 를 가진 $j=l\pm\tfrac12$ 상태들이다.
3. $2p_{3/2}$, $m_j=+\tfrac32$ 준위의 에너지가 모든 자기장에서 직선 $E_2-\gamma+2\beta$ 인 까닭은?

<details>
<summary>정답</summary>

1. O
2. $m_j$
3. $m_j=\tfrac32$ 를 만드는 $\lvert m_l,m_s\rangle$ 은 $\lvert1,\tfrac12\rangle$ 하나뿐이어서 섞일 상대가 없다. 그 상태는 $\lvert\tfrac32,\tfrac32\rangle$ 이면서 동시에 $\hat L_z$, $\hat S_z$ 의 고유 상태이다.

</details>

### ⑪ 초미세 갈라짐과 21 cm 선

#### 양성자도 작은 자석이다

양성자도 스핀 $\tfrac12$ 을 갖고 자기 모멘트 $\boldsymbol\mu_p=\dfrac{g_pe}{2m_p}\hat{\mathbf S}_p$ 를 갖는다. 양성자는 쿼크로 이루어진 복합 입자여서 $g_p=5.59$ 로 2와 거리가 멀다. 질량이 $m_p$ 이므로 전자 자기 모멘트보다 약 $g_pm_e/2m_p\approx1/660$ 배 작다. 전자는 이 쌍극자가 만드는 자기장 속에 있다. 점 자기 쌍극자의 장은

$$
\begin{aligned}
\mathbf B&=\frac{\mu_0}{4\pi r^3}\left[3(\boldsymbol\mu_p\cdot\hat{\mathbf r})\hat{\mathbf r}-\boldsymbol\mu_p\right]\\
&\quad+\frac{2\mu_0}{3}\boldsymbol\mu_p\,\delta^3(\mathbf r)
\end{aligned}
$$

이다. 마지막 **접촉 항**은 쌍극자를 작은 고리 전류의 극한으로 볼 때 그 안쪽의 장에서 나온다(균일하게 자기화된 공 안의 장이 $\tfrac23\mu_0\mathbf M$ 인 것과 같은 계수). 에너지 $\hat H'_\mathrm{hf}=-\boldsymbol\mu_e\cdot\mathbf B$ 에 $\boldsymbol\mu_e=-\dfrac{e}{m_e}\hat{\mathbf S}_e$ 를 넣는다.

#### 바닥 상태에서의 1차 보정

$1s$ 상태는 구 대칭이다. 첫째 항의 각 부분 $3\hat r_i\hat r_j-\delta_{ij}$ 을 구면에서 평균하면 0이므로 첫째 항은 사라지고 접촉 항만 남는다. $\lvert\psi_{100}(0)\rvert^2=1/\pi a_0^3$ 을 쓰면

$$
\hat H'_\mathrm{hf}\to\frac{\mu_0g_pe^2}{3\pi m_pm_ea_0^3}\,\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e
$$

이다. 바닥 상태는 두 스핀 때문에 4겹 축퇴해 있다. $\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e$ 는 전체 스핀 $\hat{\mathbf F}=\hat{\mathbf S}_e+\hat{\mathbf S}_p$ 의 $\hat F^2$, $\hat F_z$ 와 교환하므로, 좋은 상태는 「스핀과 각운동량의 덧셈」의 **삼중항**($F=1$)과 **단일항**($F=0$)이다. $\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e=\tfrac12(\hat F^2-\hat S_e^2-\hat S_p^2)$ 의 값은 이렇다(1차 보정은 두 준위의 간격 $\Delta E_\mathrm{hf}$ 로 나타냈다).

| 상태 | 상태 수 | $\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e$ | 1차 보정 |
|---|---|---|---|
| 삼중항 $F=1$ | 3 | $+\tfrac14\hbar^2$ | $+\tfrac14\Delta E_\mathrm{hf}$ |
| 단일항 $F=0$ | 1 | $-\tfrac34\hbar^2$ | $-\tfrac34\Delta E_\mathrm{hf}$ |

따라서 삼중항이 위, 단일항이 아래이고 간격은

$$
\Delta E_\mathrm{hf}=\frac{\mu_0g_pe^2\hbar^2}{3\pi m_pm_ea_0^3}
$$

이다.

#### 예제 13 — 21 cm 선

$\Delta E_\mathrm{hf}$ 를 eV 로 구하고, 이 간격의 전이에 해당하는 진동수와 파장, 같은 에너지의 온도 $\Delta E/k_\mathrm{B}$ 를 구하시오. ($g_p=5.586$)

**풀이**

$$
\begin{aligned}
\mu_0g_pe^2\hbar^2&=(1.257\times10^{-6})(5.586)\\
&\quad\times(1.602\times10^{-19})^2(1.055\times10^{-34})^2\\
&=2.006\times10^{-111}\ \text{(SI)}\\
3\pi m_pm_ea_0^3&=3\pi(1.673\times10^{-27})\\
&\quad\times(9.109\times10^{-31})(0.5292\times10^{-10})^3\\
&=2.129\times10^{-87}\ \text{(SI)}\\
\Delta E_\mathrm{hf}&=9.42\times10^{-25}\ \mathrm{J}\\
&=5.88\times10^{-6}\ \mathrm{eV}
\end{aligned}
$$

$\nu=\Delta E/h=1.42\times10^9\ \mathrm{Hz}$, $\lambda=c/\nu=0.211\ \mathrm{m}=21.1\ \mathrm{cm}$, $\Delta E/k_\mathrm{B}=0.068\ \mathrm{K}$.

**의미** 측정값은 $1420.4\ \mathrm{MHz}$ 이다. 상수를 반올림하지 않으면 같은 식이 $1421.2\ \mathrm{MHz}$ 를 주고, 환산 질량 인자 $(1+m_e/m_p)^{-3}$ ($-0.16$ %)과 전자의 $g=2.0023$ ($+0.12$ %)을 넣으면 $1420.5\ \mathrm{MHz}$ 로 0.01 % 안에서 맞는다. 차가운 성간 수소에서도 $k_\mathrm{B}T\gg\Delta E$ 이므로 두 준위가 $3:1$ 로 채워지고, 삼중항에서 단일항으로의 전이가 21 cm 전파를 낸다. 한 원자의 자발 방출 수명은 약 1000만 년이지만 은하에는 수소가 엄청나게 많아서 이 선이 은하의 나선 팔과 회전 곡선을 그려 낸다(STEP 6).

<!-- fig:qmech-9-hyperfine -->

#### ✔ 바로 확인

1. (O/X) 수소 바닥 상태의 초미세 갈라짐에서는 단일항이 삼중항보다 에너지가 낮다.
2. 빈칸: $l=0$ 상태에서 초미세 상호작용을 만드는 것은 쌍극자 장의 (    ) 항이다.
3. 초미세 갈라짐이 미세 구조보다 훨씬 작은 주된 까닭은?

<details>
<summary>정답</summary>

1. O — $\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e=-\tfrac34\hbar^2$ 이고 계수가 양수이다.
2. 접촉(델타 함수)
3. 양성자의 자기 모멘트가 전자보다 $g_pm_e/2m_p$ 배(약 1/660 배) 작기 때문이다. 질량비 $m_e/m_p$ 가 주된 원인이다.

</details>

### ⑫ 슈타르크 효과

#### 섭동 항

전기장 $\mathcal{E}\hat{\mathbf z}$ 속에서 전자(전하 $-e$)의 퍼텐셜 에너지는 $+e\mathcal{E}z$ 이다.

$$
\hat H'_S=e\mathcal{E}\,\hat z=e\mathcal{E}\,r\cos\theta
$$

(전기장 세기를 에너지와 구별해 $\mathcal{E}$ 로 쓴다.) $\hat z$ 는 패리티를 뒤집고 $\hat L_z$ 와 교환한다. 그러므로 $\langle n\,l\,m\vert\hat z\vert n'\,l'\,m'\rangle$ (이 소절의 $m$ 은 자기 양자수 $m_l$)은 $m=m'$ 이고 $l'=l\pm1$ 일 때만 0이 아니다(구면 조화 함수의 곱의 적분).

#### 바닥 상태: 2차 효과와 편극률

$E_1^{(1)}=e\mathcal{E}\langle100\vert\hat z\vert100\rangle=0$ 이다(패리티). 영구 쌍극자가 없다. 2차 보정은 $l=1$, $m=0$ 상태만 거쳐

$$
\begin{aligned}
E_1^{(2)}&=e^2\mathcal{E}^2\sum_{n\ge2}\frac{\lvert\langle n10\vert\hat z\vert100\rangle\rvert^2}{E_1-E_n}\\
&\equiv-\frac12\alpha_\mathrm{pol}\mathcal{E}^2
\end{aligned}
$$

이다(연속 상태까지 합한다). 전기장이 쌍극자 $\alpha_\mathrm{pol}\mathcal{E}$ 를 유도하고, 그 에너지가 $-\tfrac12\alpha_\mathrm{pol}\mathcal{E}^2$ 이다. 「조화 진동자와 연산자 방법」 ⑨의 진동자 결과와 같은 꼴이다. 무한 합을 직접 하지 않고도 $\alpha_\mathrm{pol}$ 을 위아래로 묶을 수 있다.

| 한계 | 하는 일 | 쓰는 값 | 결과($4\pi\varepsilon_0a_0^3$ 단위) |
|---|---|---|---|
| 아래 | 합의 첫 항($2p_0$)만 남긴다 | $\langle210\vert\hat z\vert100\rangle=\dfrac{2^7\sqrt2}{3^5}a_0=0.745a_0$, $E_2-E_1=\tfrac38\,ke^2/a_0$ | $\alpha_\mathrm{pol}\ge\dfrac{2(0.745)^2}{3/8}=2.96$ |
| 위 | 모든 분모를 가장 작은 간격 $E_2-E_1$ 로 바꾼다(크기가 커진다) | 남은 합은 디딤 예제 1에서 $\langle z^2\rangle-\langle z\rangle^2=a_0^2$ | $\alpha_\mathrm{pol}\le\dfrac{2}{3/8}=\tfrac{16}{3}$ |

정확한 값은 $\alpha_\mathrm{pol}=\tfrac92(4\pi\varepsilon_0a_0^3)=0.667\ \text{Å}^3\times4\pi\varepsilon_0$ 이다(1차 파동 함수를 미분방정식으로 직접 푸는 방법으로 얻는다). 두 한계 $2.96\le4.5\le5.33$ 사이에 들어간다.

#### $n=2$: 1차 효과

$n=2$ 의 네 공간 상태 $\lvert200\rangle$, $\lvert211\rangle$, $\lvert210\rangle$, $\lvert21,-1\rangle$ 은 축퇴해 있다(스핀과 미세 구조는 잠시 무시). $W$ 의 원소 가운데 0이 아닌 것은 $m$ 이 같고 $l$ 이 하나 다른 $\langle200\vert\hat z\vert210\rangle$ 하나뿐이다. 지름 적분 $\int_0^\infty R_{20}R_{21}r^3dr=-3\sqrt3\,a_0$ 과 각 적분 $\langle Y_0^0\vert\cos\theta\vert Y_1^0\rangle=1/\sqrt3$ 을 곱하면 $-3a_0$ 이다. 따라서

$$
\begin{aligned}
W&=-3ea_0\mathcal{E}\begin{pmatrix}0&1\\1&0\end{pmatrix}\quad(\lvert200\rangle,\lvert210\rangle)\\
E^{(1)}&=\pm3ea_0\mathcal{E}
\end{aligned}
$$

이고 $m=\pm1$ 은 1차에서 움직이지 않는다. 좋은 상태 $\tfrac{1}{\sqrt2}(\lvert200\rangle\pm\lvert210\rangle)$ 은 $s$ 와 $p$ 가 섞여 전자 구름이 핵의 한쪽($\langle z\rangle=\mp3a_0$)으로 치우친 상태이다. 영구 쌍극자 $\mathbf p=-e\langle\mathbf r\rangle=\pm3ea_0\hat{\mathbf z}$ 가 생겨 에너지 $-\mathbf p\cdot\mathcal{E}\hat{\mathbf z}=\mp3ea_0\mathcal{E}$ 가 전기장에 **비례**한다. 축퇴가 있는 수소에서만 생기는 1차 슈타르크 효과이다.

#### 예제 14 — 10 kV/cm 에서의 슈타르크 이동

$\mathcal{E}=1.0\times10^6\ \mathrm{V/m}$ 에서 (1) $n=2$ 의 1차 갈라짐 (2) 바닥 상태의 2차 이동을 eV 로 구하고 (3) 1차 효과를 쓸 수 있는 전기장의 조건을 미세 구조와 비교해 쓰시오. ($4\pi\varepsilon_0a_0^3=1.649\times10^{-41}\ \mathrm{C\cdot m^2/V}$)

**풀이**
(1) $3ea_0\mathcal{E}=3(0.5292\times10^{-10}\ \mathrm{m})(1.0\times10^6\ \mathrm{V/m})\,e=1.59\times10^{-4}\ \mathrm{eV}$. 준위는 $E_2\pm1.59\times10^{-4}\ \mathrm{eV}$ 와 그대로인 두 준위.
(2) $\alpha_\mathrm{pol}=4.5\times1.649\times10^{-41}=7.42\times10^{-41}$. $-\tfrac12\alpha_\mathrm{pol}\mathcal{E}^2=-3.7\times10^{-29}\ \mathrm{J}=-2.3\times10^{-10}\ \mathrm{eV}$.
(3) 미세 구조를 무시하려면 $3ea_0\mathcal{E}\gg4.53\times10^{-5}\ \mathrm{eV}$, 곧 $\mathcal{E}\gg2.9\times10^5\ \mathrm{V/m}$.

**의미** 같은 전기장에서 $n=2$ 의 이동은 바닥 상태의 약 70만 배이다. 1차와 2차의 차이가 이렇게 크다. 전기장이 약하면 $n=2$ 에서도 미세 구조가 먼저이므로 $\lvert j\,m_j\rangle$ 을 기저로 다시 계산해야 하고(문제 16), 갈라짐으로 생기는 스펙트럼선의 편광과 세기는 선택 규칙으로 정해진다(「3차원 문제와 수소 원자」의 미리 보기, 「시간 의존 섭동 이론과 빛–물질 상호작용」).

<!-- fig:qmech-9-stark-n2 -->

#### ✔ 바로 확인

1. (O/X) 수소 바닥 상태의 슈타르크 이동은 전기장의 1제곱에 비례한다.
2. 빈칸: $\hat z$ 의 행렬 원소가 0이 아니려면 $m$ 이 (    ) $l$ 이 (    ) 달라야 한다.
3. 수소의 1차 슈타르크 효과가 다른 원자(예: 나트륨의 $3s$, $3p$)에서는 보통 2차 효과가 되는 까닭은?

<details>
<summary>정답</summary>

1. X — 2제곱이다(1차 보정이 패리티 때문에 0).
2. 같고, 1만큼
3. 다른 원자에서는 가려막기 때문에 $l$ 축퇴가 풀려 $s$ 와 $p$ 준위가 멀리 떨어져 있다. 비축퇴이므로 1차 보정이 0이고 2차가 주된 효과가 된다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 2차 에너지 보정은 언제나 음수이다 | 아래 상태와의 반발은 위로 민다(예제 2의 $n=2$ 는 $+\tfrac{3}{64}V_0^2/E_1$) | 바닥 상태에서만 $E^{(2)}\le0$ 이 보장된다 |
| 1차 보정이 0이면 그 섭동은 효과가 없다 | $c\hat x^3$, 전기장 속 진동자, 수소 바닥 상태의 슈타르크 효과는 1차가 0이고 2차가 주인공이다 | 대칭 때문에 1차가 사라지면 2차가 측정되는 효과가 된다 |
| 축퇴가 있어도 분모가 0인 항만 빼고 비축퇴 식을 쓰면 된다 | 0차 상태를 잘못 고르면 1차 식 자체가 풀리지 않는다 | 부분 공간에서 $W$ 를 대각화하거나, 섭동과 교환하는 연산자로 좋은 상태를 먼저 고른다 |
| 섭동 급수는 항을 많이 더할수록 정확해진다 | $\beta\xi^4$ 진동자의 급수는 어떤 $\beta>0$ 에서도 발산한다(점근 급수) | 처음 몇 항이 쓸모 있고, 섭동이 준위 간격에 견줄 만하면 다른 방법이 필요하다 |
| 수소 원자의 미세 구조 준위는 $l$ 에 따라 정해진다 | 상대론과 스핀–궤도의 $l$ 의존이 합쳐 사라진다 | $E_{nj}$ 는 $n$, $j$ 에만 의존하고 $2s_{1/2}$ 와 $2p_{1/2}$ 는 같다(램 이동 제외) |
| 스핀–궤도 결합의 계수는 정지한 전자가 느끼는 자기장 에너지 그대로이다 | 전자의 틀이 가속하므로 토머스 세차가 절반을 지운다 | $\hat H'_\mathrm{so}=\dfrac{e^2}{8\pi\varepsilon_0m^2c^2r^3}\hat{\mathbf S}\cdot\hat{\mathbf L}$ |
| 약한 장 제이만 효과에서도 $m_l$, $m_s$ 가 좋은 양자수이다 | 약한 장에서는 미세 구조가 먼저이므로 $\hat L_z$, $\hat S_z$ 가 보존되지 않는다 | 약한 장은 $\lvert j\,m_j\rangle$ ($g_J$), 강한 장은 $\lvert m_l\,m_s\rangle$, 중간 장은 대각화 |
| 모든 원자는 전기장에 비례해 준위가 갈라진다 | 1차 효과에는 서로 다른 패리티 상태의 축퇴가 필요하다 | 수소만 1차(선형) 슈타르크 효과를 보이고 대부분의 원자는 2차이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 섭동 계산이 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 상대론적 양자역학·양자장론 | 디랙 방정식의 비상대론 극한(미세 구조 세 항의 기원), 램 이동과 전자의 $g-2$ |
| 원자·분자·광 물리 | 다전자 원자의 미세·초미세 구조, 원자 시계, 정밀 분광으로 재는 기본 상수 |
| 다체 이론·계산 화학 | 레일리–슈뢰딩거 전개의 고차 항, 묄러–플레셋 섭동(MP2), 결합 클러스터 |
| 수리 물리 | 점근 급수와 보렐 합, 섭동 급수의 발산과 비섭동 효과 |

### 맛보기 ① 판데르발스 힘 — 2차 섭동이 만드는 끌림

중성인 두 수소 원자가 거리 $R$ 만큼 떨어져 있다. 두 원자의 전자–핵 쌍극자끼리의 상호작용은 $\hat H'=\dfrac{ke^2}{R^3}(x_1x_2+y_1y_2-2z_1z_2)$ 이다. 바닥 상태에서 $\langle x_1\rangle=0$ 이므로 1차 보정은 0이고, 2차 보정은 두 원자가 **함께** 들뜬 상태를 거쳐 $-C_6/R^6$ 꼴이 된다. 한쪽 원자의 순간적인 쌍극자가 다른 쪽에 쌍극자를 유도하고 둘이 끌어당기는 것이다. 이것이 비활성 기체 원자나 무극성 분자 사이의 **판데르발스(런던 분산) 힘**이다. 문제 14에서 디딤 예제 1의 방법으로 $C_6$ 의 위 한계를 구한다.

### 맛보기 ② 축퇴가 '거의' 있을 때 — 유효 해밀토니안

준위들이 가깝지만 정확히 같지는 않으면(예: 램 이동만큼 떨어진 $2s_{1/2}$ 와 $2p_{1/2}$), 그 몇 개 상태만의 작은 행렬을 정확히 대각화하고 나머지 상태의 영향은 2차 섭동으로 그 행렬에 넣는다. 이것이 **유효 해밀토니안**(준축퇴 섭동 이론)이다. 중간 장 제이만 계산과 문제 16이 그 가장 단순한 예이며, 핵 껍질 모형·분자 분광의 스핀 해밀토니안·반도체의 $\mathbf k\cdot\mathbf p$ 이론이 모두 이 방식으로 만들어진다.

### 학부 vs 대학원·연구

| 구분 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 섭동 전개 | 1차 파동 함수, 2차 에너지 | 고차 전개, 그린 함수와 다이슨 방정식, 다이어그램 |
| 축퇴 | $W$ 행렬 대각화, 좋은 상태 | 준축퇴, 유효 해밀토니안, 군론과 위그너–에카르트 정리 |
| 수소 원자 | 미세 구조·제이만·초미세·슈타르크 | 디랙 방정식의 정확한 해, 램 이동, 양성자 반지름 측정 |
| 수렴 | 수렴 조건과 수치 비교 | 점근 급수, 보렐 합, 비섭동 효과 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 원자 시계와 초미세 갈라짐
- **원리** 세슘-133 바닥 상태의 초미세 갈라짐은 ⑪과 같은 접촉 상호작용에서 나온다. 1967년부터 1초는 이 전이 진동수의 $9\,192\,631\,770$ 주기로 정의된다. 수소 메이저는 ⑪의 1420 MHz 전이를 그대로 쓴다.
- **어디에 쓰이나** 위성 항법(GPS 위성의 원자 시계), 통신망의 시각 동기화, 전파 망원경 배열의 기준 시계.

### 사례 2. 전파 천문학의 21 cm 선
- **원리** 차가운 성간 수소가 내는 1420 MHz 전파는 먼지에 가려지지 않는다. 선의 도플러 이동으로 수소 구름의 시선 속도를 잰다.
- **어디에 쓰이나** 우리 은하의 나선 팔 지도, 은하 회전 곡선과 암흑 물질의 증거, 초기 우주의 수소 분포를 찾는 거대 전파 망원경 계획.

### 사례 3. 자기장 센서와 제이만 효과
- **원리** 알칼리 원자 증기의 바닥 상태 준위는 $g_J\mu_BBm_j$ (더 정확히는 초미세 준위의 $g_F$)로 갈라진다. 이 라모어 진동수를 레이저로 읽으면 자기장을 잰다. 태양 흑점의 자기장도 흡수선의 제이만 갈라짐으로 처음 측정되었다.
- **어디에 쓰이나** 광 펌핑 자력계(뇌자도·지자기 탐사), 태양·별의 자기장 지도, 원자 시계의 자기장 보정.

### 사례 4. 양자점과 슈타르크 조율
- **원리** 반도체 양자점의 전자–양공 쌍은 구조가 비대칭이어서 영구 쌍극자를 가지며, 전기장에 대해 1차·2차 슈타르크 이동을 보인다(양자 구속 슈타르크 효과).
- **어디에 쓰이나** 광통신용 전계 흡수 변조기, 단일 광자 광원의 파장 맞추기, 계산 화학에서 분자의 편극률(2차 섭동)로 굴절률·라만 세기 예측.

### 관련 진로

| 진로 | 하는 일 | 이 단원과의 관계 |
|---|---|---|
| 원자·광 물리 연구자 | 정밀 분광, 원자 시계, 기본 상수 측정 | 미세·초미세 구조, 제이만 효과 |
| 전파 천문학자 | 21 cm 선 관측, 은하 구조 연구 | 초미세 전이와 도플러 이동 |
| 시간·주파수 표준 기술자 | 원자 시계 개발·운영 | 초미세 전이, 자기장에 따른 이동 보정 |
| 반도체 광소자 엔지니어 | 변조기·양자점 광원 설계 | 슈타르크 효과, 2차 섭동과 편극률 |
| 계산 화학자 | 분자 성질 계산 | 섭동 이론(MP2, 응답 성질) |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 행렬 대각화로 섭동 이론 검증하기

**목표** 비섭동 기저에서 해밀토니안 행렬을 만들어 대각화하고, 1차·2차 섭동 결과와 비교해 근사가 무너지는 지점을 찾는다.

**준비물** python(numpy) 또는 행렬 고유값 함수가 있는 스프레드시트

**과정**
1. 예제 1의 우물에서 $E_1$ 을 에너지 단위, $a$ 를 길이 단위로 쓰고 $N=100$ 개의 사인 기저로 $H_{mn}=m^2\delta_{mn}+u\,h_{mn}$ 을 만든다. $h_{mn}$ 은 예제 2의 식($h_{nn}=\tfrac12$)이다.
2. `numpy.linalg.eigvalsh` 로 가장 낮은 두 고유값을 $u=V_0/E_1=0.5,1,2,5,10$ 에서 구한다. $N=50,100,200$ 으로 바꾸어 값이 수렴하는지 본다.
3. 섭동 결과 $1+u/2-u^2/16$ ($n=1$)과 $4+u/2+3u^2/64$ ($n=2$)와 비교해 상대 오차 표를 만든다.
4. 같은 코드로 진동자 $\hat N+\tfrac12+\beta\xi^4$ ($\xi$ 의 행렬은 $\hat a$ 로 만든다)를 $\beta=0.01$~$0.5$ 에서 풀고, 예제 3의 1차·2차 결과와 비교한다.

```python
import numpy as np
N = 100
m = np.arange(1, N + 1)
M, Nn = np.meshgrid(m, m, indexing="ij")
with np.errstate(divide="ignore", invalid="ignore"):
    h = (np.sin((M - Nn) * np.pi / 2) / (M - Nn)
         - np.sin((M + Nn) * np.pi / 2) / (M + Nn)) / np.pi
np.fill_diagonal(h, 0.5)
for u in [0.5, 1, 2, 5, 10]:
    E = np.linalg.eigvalsh(np.diag(m**2.0) + u * h)[:2]
    print(u, E, 1 + u/2 - u**2/16)
```

**결과 기록**

| $u=V_0/E_1$ | 대각화 $E_1$ | 섭동 2차 | 오차(%) | 대각화 $E_2$ | 섭동 2차 | 오차(%) |
|---|---|---|---|---|---|---|
| 0.5 | | | | | | |
| 2 | | | | | | |
| 10 | | | | | | |

**생각해 보기**
1. 2차 근사의 오차가 1 % 를 넘는 $u$ 를 ④의 수렴 조건 $\lvert H'_{21}\rvert\ll3E_1$ 과 비교하시오.
2. $u=10$ 에서 대각화로 얻은 바닥 상태 고유 벡터의 성분을 보고, 파동 함수가 어디에 모였는지 설명하시오.
3. 기저 수 $N$ 이 작으면 고유값이 참값보다 높게 나오는 까닭을 「변분 원리와 WKB 근사」의 관점에서 예상해 보시오.

### 활동 B. (자료 분석) 제이만 갈라짐으로 $g_J$ 와 미세 구조 읽기

**목표** 자기장에 따른 수소 $n=2$ 준위의 모의 자료에서 약한 장의 기울기로 $g_J$ 를, 중간 장의 휨으로 미세 구조 간격을 읽는다.

**과정**
1. ⑩의 식으로 $B=0\sim3\ \mathrm{T}$ 의 여덟 준위를 계산한 뒤, 각 값에 표준 편차 $0.05\gamma$ 의 무작위 오차를 더해 '모의 자료'를 만든다.
2. $B<0.1\ \mathrm{T}$ 의 자료에 직선을 맞추어 기울기 $g_Jm_j\mu_B$ 를 구하고, 세 준위의 $g_J$ (2, 2/3, 4/3)를 확인한다.
3. $m_j=+\tfrac12$ 의 두 $2p$ 곡선의 합 $E_++E_-=2E_2-6\gamma+\beta$ 와 차 $(E_+-E_-)^2=16\gamma^2+\tfrac83\gamma\beta+\beta^2$ 에 자료를 맞추어 $\gamma$ 를 구하고, $\gamma=(\alpha/8)^2\,13.6\ \mathrm{eV}$ 에서 미세 구조 상수 $\alpha$ 를 거꾸로 얻는다.

**생각해 보기** 자기장의 측정 오차가 1 % 라면 $\alpha$ 는 몇 % 의 오차로 정해지는가? 약한 장 자료와 중간 장 자료 가운데 어느 쪽이 $\alpha$ 를 정하는 데 유리한가?

---

## ✅ 개념 확인 문제

### 기본

**1.** 너비 $a$ 인 무한 우물의 바닥이 $\hat H'=\epsilon x$ 로 기울었다. (1) 모든 준위의 1차 보정을 구하고 $n$ 에 무관한 까닭을 쓰시오. (2) 바닥 상태 2차 보정의 첫 항($m=2$)을 구하시오. ($E_m^0=m^2E_1$)

<!-- fig:qmech-9-q-tilted-well -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\epsilon a/2$ (2) $-0.0108\,(\epsilon a)^2/E_1$

(1) $E_n^{(1)}=\epsilon\langle x\rangle$ 이고 $\lvert\psi_n^0\rvert^2$ 이 가운데에 대해 대칭이므로 $\langle x\rangle=a/2$.
(2) $H'_{21}=\epsilon\tfrac2a\int_0^ax\sin\tfrac{\pi x}{a}\sin\tfrac{2\pi x}{a}dx=-\dfrac{16\epsilon a}{9\pi^2}=-0.180\epsilon a$, $E_1^{(2)}\approx\dfrac{(0.180\epsilon a)^2}{E_1-4E_1}=-0.0108\dfrac{(\epsilon a)^2}{E_1}$. 높은 항까지 더해도 $-0.01083$ 으로 거의 같다.

</details>

**2.** 무한 우물 가운데에 $\hat H'=g\,\delta(x-a/2)$ 가 있다. $E_n^{(1)}$ 을 구하고, 짝수 $n$ 에서 0인 까닭을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E_n^{(1)}=\dfrac{2g}{a}\sin^2\dfrac{n\pi}{2}$: 홀수 $n$ 은 $2g/a$, 짝수 $n$ 은 0.

$\int\delta(x-a/2)\lvert\psi_n^0\rvert^2dx=\lvert\psi_n^0(a/2)\rvert^2$. 짝수 $n$ 은 가운데에 마디가 있어 델타 함수를 '느끼지' 못한다. 1차 보정은 섭동이 있는 자리의 확률 밀도이다.

</details>

**3.** 진동자의 용수철이 조금 단단해져 $\hat H'=\tfrac12\epsilon m\omega^2\hat x^2$ 이 되었다. (1) $E_n^{(1)}$ (2) $E_0^{(2)}$ 를 구하고 (3) 엄밀해 $E_n=(n+\tfrac12)\hbar\omega\sqrt{1+\epsilon}$ 의 전개와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tfrac{\epsilon}{2}(n+\tfrac12)\hbar\omega$ (2) $-\tfrac{\epsilon^2}{16}\hbar\omega$ (3) 일치

$\hat H'=\tfrac{\epsilon\hbar\omega}{4}(\hat a+\hat a^\dagger)^2$. (1) 대각 원소 $\tfrac{\epsilon\hbar\omega}{4}(2n+1)$. (2) $\langle2\vert(\hat a+\hat a^\dagger)^2\vert0\rangle=\sqrt2$ 이므로 $E_0^{(2)}=\dfrac{(\sqrt2\epsilon\hbar\omega/4)^2}{-2\hbar\omega}=-\dfrac{\epsilon^2\hbar\omega}{16}$. (3) $\tfrac12\sqrt{1+\epsilon}=\tfrac12+\tfrac\epsilon4-\tfrac{\epsilon^2}{16}+\cdots$.

</details>

**4.** (1) $^2D_{5/2}$ 준위의 $g_J$ 와 약한 장에서 갈라지는 준위 수를 쓰시오. (2) $B=0.50\ \mathrm{T}$ 에서 이웃 준위 간격을 GHz 로 구하시오. ($\mu_B/h=14.00\ \mathrm{GHz/T}$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $6/5$, 6개 (2) $8.40\ \mathrm{GHz}$

(1) $g_J=1+\dfrac{\frac{35}{4}-6+\frac34}{2\cdot\frac{35}{4}}=1+\dfrac{3.5}{17.5}=1.2$, $m_j=\pm\tfrac52,\pm\tfrac32,\pm\tfrac12$. (2) $1.2\times14.00\times0.50=8.40\ \mathrm{GHz}$.

</details>

**5.** 다음 상황에서 좋은 양자수(또는 좋은 상태)를 쓰시오. (1) 약한 자기장 속 수소의 $n=2$ (2) 10 T 자기장 속 수소의 $n=2$ (3) 자기장이 없는 수소 바닥 상태의 초미세 구조 (4) 미세 구조를 무시한 수소 $n=2$ 의 1차 슈타르크 효과

<details>
<summary>정답 및 해설</summary>

**정답** (1) $l,j,m_j$ (2) $l,m_l,m_s$ (3) $F$ (삼중항·단일항), $m_F$ (4) $m$ 과, $m=0$ 에서는 $\tfrac{1}{\sqrt2}(\lvert200\rangle\pm\lvert210\rangle)$ ($l$ 은 좋은 양자수가 아니다)

각 경우 섭동과 교환하고 축퇴 상태를 구별해 주는 연산자를 찾는다(⑤의 정리).

</details>

### 응용

**6.** 2차원 등방 진동자에 $\hat H'=\epsilon xy$ 를 더한다. (1) 첫째 들뜬 준위($\lvert1,0\rangle$, $\lvert0,1\rangle$)의 1차 갈라짐과 좋은 상태를 구하시오. (2) 좌표를 45° 돌리면 엄밀해의 진동수가 $\omega_\pm=\omega\sqrt{1\pm\epsilon/m\omega^2}$ 이다. $\epsilon/m\omega^2=0.10$ 에서 엄밀해와 1차 결과를 $\hbar\omega$ 단위로 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $E=2\hbar\omega\pm\tfrac12\epsilon x_0^2$, 좋은 상태 $\tfrac{1}{\sqrt2}(\lvert1,0\rangle\pm\lvert0,1\rangle)$ (2) 엄밀해 $2.0476$, $1.9474$ / 1차 $2.05$, $1.95$

(1) $\langle1,0\vert xy\vert0,1\rangle=\langle1\vert x\vert0\rangle\langle0\vert y\vert1\rangle=\tfrac{x_0^2}{2}$, 대각 원소는 0. $W=\tfrac{\epsilon x_0^2}{2}\begin{pmatrix}0&1\\1&0\end{pmatrix}$. $\epsilon x_0^2/2=\tfrac12(\epsilon/m\omega^2)\hbar\omega=0.05\hbar\omega$.
(2) $\omega_+=1.0488\omega$, $\omega_-=0.9487\omega$. 바닥 $\tfrac12(\omega_++\omega_-)\hbar=0.9987\hbar\omega$ 에 $\hbar\omega_\pm$ 를 더하면 $2.0476$, $1.9474$. 차이 $2.5\times10^{-3}$ 는 2차 보정($\propto\epsilon^2$)이다.

</details>

**7.** $\mathcal{E}=1.0\times10^7\ \mathrm{V/m}$ 에서 (1) 수소 바닥 상태의 슈타르크 이동과 유도 쌍극자($ea_0$ 단위) (2) $n=2$ 의 1차 갈라짐을 구하시오. ($\alpha_\mathrm{pol}=4.5\times4\pi\varepsilon_0a_0^3$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-2.3\times10^{-8}\ \mathrm{eV}$, $8.8\times10^{-5}ea_0$ (2) $\pm1.6\times10^{-3}\ \mathrm{eV}$

(1) $\alpha_\mathrm{pol}=7.42\times10^{-41}\ \mathrm{C\cdot m^2/V}$, $-\tfrac12\alpha_\mathrm{pol}\mathcal{E}^2=-3.7\times10^{-27}\ \mathrm{J}$. 쌍극자 $\alpha_\mathrm{pol}\mathcal{E}=7.4\times10^{-34}\ \mathrm{C\cdot m}$ 를 $ea_0=8.48\times10^{-30}$ 으로 나누면 $8.8\times10^{-5}$. 전자 구름의 중심이 보어 반지름의 1만분의 1쯤 밀린다.
(2) $3ea_0\mathcal{E}=1.59\times10^{-3}\ \mathrm{eV}$.

</details>

**8.** 나트륨 D선 $^2P_{1/2}\to{}^2S_{1/2}$ (D1)과 $^2P_{3/2}\to{}^2S_{1/2}$ (D2)이 약한 자기장 속에서 몇 줄로 갈라지는지, 각 줄의 이동을 $\mu_BB$ 단위로 구하시오. 전기 쌍극자 전이의 선택 규칙 $\Delta m_j=0,\pm1$ 을 쓴다.

<!-- fig:qmech-9-q-sodium-d-lines -->

<details>
<summary>정답 및 해설</summary>

**정답** D1: 4줄, $\pm\tfrac23,\pm\tfrac43$ / D2: 6줄, $\pm\tfrac13,\pm1,\pm\tfrac53$

이동 $=(g_um_u-g_lm_l)\mu_BB$, $g(^2S_{1/2})=2$, $g(^2P_{1/2})=\tfrac23$, $g(^2P_{3/2})=\tfrac43$. D1: $(m_u,m_l)=(\tfrac12,\tfrac12)$: $\tfrac13-1=-\tfrac23$, $(\tfrac12,-\tfrac12)$: $\tfrac43$ 등. D2: $m_u=\tfrac32\to m_l=\tfrac12$: $2-1=1$, $m_u=\tfrac12$: $\tfrac23-1=-\tfrac13$, $\tfrac23+1=\tfrac53$, 나머지는 부호만 반대. 선의 편광과 세기는 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 다룬다.

</details>

**9.** 뮤온늄은 양성자 대신 양의 뮤온($g_\mu=2.00$, $m_\mu=206.8m_e$)에 전자가 묶인 원자이다. ⑪의 식을 써서 바닥 상태 초미세 전이 진동수를 수소의 값(이 단원의 식으로 $1422\ \mathrm{MHz}$)에서 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 $4.5\times10^3\ \mathrm{MHz}$

$\Delta E\propto g/m$ (가벼운 쪽의 $\lvert\psi(0)\rvert^2$ 은 거의 같다). 비율 $\dfrac{2.00/m_\mu}{5.586/m_p}=\dfrac{2.00\times1836}{5.586\times206.8}=3.18$, $1422\times3.18=4.52\times10^3\ \mathrm{MHz}$. 측정값은 약 $4463\ \mathrm{MHz}$ 로, 환산 질량 효과(뮤온이 양성자보다 가벼워 더 크다)를 넣으면 가까워진다.

</details>

### 융합·서술형

**10.** 「동일 입자」에서 헬륨 바닥 상태 에너지를 $-108.8\ \mathrm{eV}+34.0\ \mathrm{eV}=-74.8\ \mathrm{eV}$ 로 어림했다(실험 $-79.0\ \mathrm{eV}$). (1) 이 어림이 섭동 이론의 어느 차수인지와 그 근거를 쓰시오. (2) 섭동 $34.0\ \mathrm{eV}$ 가 0차 에너지의 31 % 나 되는데도 결과가 5 % 안에 드는 까닭과, 2차 보정의 부호를 논하시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) 1차. 0차 상태(두 전자 모두 $Z=2$ 의 $1s$)로 섭동 $e^2/4\pi\varepsilon_0r_{12}$ 의 기댓값을 더했으므로 $E^{(1)}=\langle\psi^0\vert\hat H'\vert\psi^0\rangle$ 이다.
(2) 섭동 이론의 기준은 섭동의 크기 자체가 아니라 들뜬 상태와의 결합 $\lvert H'_{m0}\rvert$ 과 간격의 비이다. 전자 반발의 큰 부분은 대각 원소(평균값)로 들어가고, 바닥 상태를 들뜬 상태와 잇는 비대각 부분은 상대적으로 작다. 또 $E^0+E^{(1)}$ 은 변분 상한이므로 참값보다 높고, 바닥 상태의 2차 보정은 음수이므로 실험값 쪽으로 내려간다(전자들이 서로 피하도록 파동 함수가 적응하는 효과).

**채점 포인트** ① 1차 보정의 정의와 연결 ② 수렴 기준은 $\lvert H'_{m0}\rvert/\Delta E$ ③ 상한과 2차 보정의 부호

</details>

**11.** 21 cm 선의 자발 방출 수명은 약 1000만 년이다. (1) 이렇게 느린 전이가 전파 천문학에서 밝게 관측되는 까닭 (2) 두 준위의 채움 비가 거의 $3:1$ 인 까닭 (3) 이 선으로 은하의 회전을 재는 방법을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) 은하 원반에는 수소 원자가 엄청나게 많고 선이 먼지에 흡수되지 않아, 시선 방향의 모든 원자의 방출이 쌓인다. 충돌이 드문 저밀도 기체라 들뜬 원자가 방출 전에 충돌로 에너지를 잃는 일도 적다.
(2) $\Delta E/k_\mathrm{B}=0.068\ \mathrm{K}$ 로 성간 기체의 온도(수십~수천 K)보다 훨씬 작아 볼츠만 인자가 거의 1이므로, 채움 비가 상태 수의 비 $3:1$ 이 된다.
(3) 관측 진동수의 도플러 이동 $\Delta\nu/\nu=-v_r/c$ 로 시선 속도를 구하고, 은하 원반의 여러 방향·거리에서 모아 회전 곡선을 그린다.

**채점 포인트** ① 원자 수와 투명성 ② $k_\mathrm{B}T\gg\Delta E$ 와 축퇴도(상태 수) ③ 도플러 이동

</details>

### 실력 다지기

**12.** $\hat H'=c\hat x^3$ 의 2차 보정 식 $E_n^{(2)}=-\dfrac{c^2x_0^6}{8\hbar\omega}(30n^2+30n+11)$ 을 $n=0$, $1$ 에서 ③의 행렬 원소로 직접 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $n=0$: $-\tfrac{11}{8}$, $n=1$: $-\tfrac{71}{8}$ (단위 $c^2x_0^6/\hbar\omega$)

$\lvert\langle m\vert\hat x^3\vert n\rangle\rvert^2$ 을 $x_0^6/8$ 단위로 쓴다. $n=0$: $m=1$ 은 $9$, 분모 $-1$; $m=3$ 은 $1\cdot2\cdot3=6$, 분모 $-3$. 합 $-9-2=-11$.
$n=1$: $m=0$ 은 $9$, 분모 $+1$; $m=2$ 는 $9\cdot2^3=72$, 분모 $-1$; $m=4$ 는 $2\cdot3\cdot4=24$, 분모 $-3$. 합 $9-72-8=-71$. 식의 $30+30+11=71$ 과 같다.

</details>

**13.** $B=10.0\ \mathrm{T}$ 에서 수소 $n=2$ 의 여덟 준위를 강한 장 근사(⑩의 두 식)로 $\gamma$ 단위로 구하시오($\beta/\gamma=51.1$). 8×8 대각화 결과 $-103.20,-56.10,-53.50,-3.73,-3.60,46.10,48.83,101.20$ 과 비교하고, 차이가 생기는 준위와 그 까닭을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $101.2,\ 48.77,\ 46.10,\ -3.67\ (\text{두 겹}),\ -53.43,\ -56.10,\ -103.2$

대괄호 안의 분수는 $l=0$ 에서 1, $l=1$ 에서 $(2-m_lm_s)/3$ 이므로 $E_\mathrm{fs}=3\gamma-8\gamma\times$(분수): $2s$ 는 $-5\gamma$, $2p$ 는 $m_lm_s=\tfrac12,0,-\tfrac12$ 에서 $-\gamma,-\tfrac73\gamma,-\tfrac{11}{3}\gamma$. 여기에 $\beta(m_l+2m_s)$ 를 더한다: $(1,\uparrow)$ $2\beta-\gamma$, $(0,\uparrow)$ $\beta-\tfrac73\gamma$, $2s\uparrow$ $\beta-5\gamma$, $(-1,\uparrow)$·$(1,\downarrow)$ $-\tfrac{11}{3}\gamma$, $(0,\downarrow)$ $-\beta-\tfrac73\gamma$, $2s\downarrow$ $-\beta-5\gamma$, $(-1,\downarrow)$ $-2\beta-\gamma$.
모두 $0.07\gamma$ 안에서 맞는다. $2s$ 와 $m_j=\pm\tfrac32$ 의 네 준위는 정확히 같고, 차이는 $2p$, $m_j=\pm\tfrac12$ 의 네 준위($48.83$, $-3.60$, $-3.73$, $-53.50$)에만 있다. 이 상태들은 같은 $m_j$ 이면서 $m_l+2m_s$ 가 1 다른(간격 $\beta$) 상대와 스핀–궤도 결합의 비대각 원소 $\tfrac{4\sqrt2}{3}\gamma\approx1.89\gamma$ 로 이어져, 2차 보정 $\pm(1.89\gamma)^2/\beta\approx\pm0.07\gamma$ 를 받는다. 그래서 두 겹이던 $-3.67\gamma$ 도 $-3.60$, $-3.73$ 으로 갈라진다.

<!-- fig:qmech-9-q-strong-field-check -->

</details>

**14.** 맛보기 ①의 판데르발스 상호작용에서 (1) 1차 보정이 0인 까닭 (2) 모든 중간 상태의 에너지를 가장 낮은 값 $2(E_2-E_1)$ 로 바꾸어 $\lvert E^{(2)}\rvert\le C_6^\text{위}/R^6$ 의 $C_6^\text{위}$ 를 $ke^2a_0^5$ 단위로 구하시오($1s$ 에서 $\langle x^2\rangle=a_0^2$). (3) 정확한 값 $6.5ke^2a_0^5$ 를 써서 $R=10a_0$ 의 에너지를 eV 로 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\langle x_1\rangle=0$ 등 (2) $8$ (3) $-1.8\times10^{-4}\ \mathrm{eV}$

(1) $\langle x_1x_2\rangle=\langle x_1\rangle\langle x_2\rangle=0$.
(2) 디딤 예제 1처럼 $\sum\lvert H'_{m0}\rvert^2=\langle\hat H'^2\rangle=\left(\tfrac{ke^2}{R^3}\right)^2(a_0^4+a_0^4+4a_0^4)$ (교차 항은 0). $2(E_2-E_1)=\tfrac34\,ke^2/a_0$ 로 나누면 $\dfrac{6(ke^2)^2a_0^4}{R^6}\cdot\dfrac{4a_0}{3ke^2}=\dfrac{8ke^2a_0^5}{R^6}$.
(3) $ke^2/a_0=27.2\ \mathrm{eV}$ 이므로 $-6.5\times27.2\times10^{-6}=-1.77\times10^{-4}\ \mathrm{eV}$.

</details>

### 도전

**15.** 모스 퍼텐셜 $V=D(1-e^{-ax})^2$ 을 $x$ 로 펼치면 $Da^2x^2-Da^3x^3+\tfrac{7}{12}Da^4x^4+\cdots$ 이다. 3차 항의 2차 보정과 4차 항의 1차 보정을 더하면 $E_n$ 의 비조화 부분이 $-\dfrac{\hbar^2a^2}{2m}\left(n+\tfrac12\right)^2$ 이 됨을 보이시오(이것은 모스 퍼텐셜의 엄밀해와 같다). 물리화학 「분자 분광학」의 비조화 상수 $\tilde\nu x_e$ 와의 관계를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답·해설**
$m\omega^2=2Da^2$, $x_0^2=\hbar/m\omega$. ③의 식에 $c=-Da^3$, $b=\tfrac7{12}Da^4$ 를 넣는다.
4차 1차: $\tfrac34bx_0^4(2n^2+2n+1)=\tfrac{7}{16}Da^4x_0^4(2n^2+2n+1)$.
3차 2차: $-\dfrac{D^2a^6x_0^6}{8\hbar\omega}(30n^2+30n+11)$. $Da^2x_0^2=\tfrac12m\omega^2x_0^2=\tfrac12\hbar\omega$ 이므로 $\dfrac{D^2a^6x_0^6}{\hbar\omega}=\tfrac14\hbar\omega\,a^2x_0^2\equiv\epsilon=\dfrac{\hbar^2a^2}{4m}$ 이고, 4차 1차도 $\tfrac{7}{16}Da^4x_0^4=\tfrac78\epsilon$ 의 배수이다: 4차 1차 $=\tfrac{7}{8}\epsilon(2n^2+2n+1)$, 3차 2차 $=-\tfrac{1}{8}\epsilon(30n^2+30n+11)$. 합 $=\tfrac{\epsilon}{8}\left[14n^2+14n+7-30n^2-30n-11\right]=-\tfrac{\epsilon}{8}(16n^2+16n+4)=-2\epsilon(n+\tfrac12)^2=-\dfrac{\hbar^2a^2}{2m}(n+\tfrac12)^2$.
분광학의 $E=hc\tilde\nu(n+\tfrac12)-hc\tilde\nu x_e(n+\tfrac12)^2$ 과 비교하면 $hc\tilde\nu x_e=\hbar^2a^2/2m$ 이다. 3차 항이 4차 항보다 비조화성에 더 크게 기여하고 부호를 정한다.

**채점 포인트** ① 두 보정의 단위를 $\hbar^2a^2/4m$ 로 통일 ② $n^2$, $n$, 상수항이 모두 $(n+\tfrac12)^2$ 로 묶임 ③ $\tilde\nu x_e$ 와의 대응

</details>

**16.** 한 학생이 수소 $n=2$ 의 슈타르크 효과를 비축퇴 식으로 계산해 "$2s$ 의 1차 보정은 0이고, 2차 보정은 $\lvert\langle210\vert\hat z\vert200\rangle\rvert^2/(E_2-E_2)$ 때문에 발산한다"고 썼다. (1) 잘못을 지적하고 바른 1차 결과를 쓰시오. (2) 실제로는 램 이동 때문에 $2s_{1/2}$ 가 $2p_{1/2}$ 보다 $\Delta=4.38\times10^{-6}\ \mathrm{eV}$ 높다. 두 상태($m_j=\tfrac12$) 사이의 행렬 원소가 $\sqrt3ea_0\mathcal{E}$ 임을 보이고, 2×2 행렬로 에너지를 구하시오. (3) 슈타르크 효과가 2차(이차 함수)에서 1차(직선)로 넘어가는 전기장을 어림하시오. ($2p_{3/2}$ 는 10배 더 멀어 무시한다.)

<!-- fig:qmech-9-q-lamb-stark-levels -->

<details>
<summary>정답 및 해설</summary>

**정답·해설**
(1) $2s$ 와 $2p_0$ 이 축퇴해 있으므로 비축퇴 식을 쓸 수 없다. 축퇴 부분 공간에서 $W$ 를 대각화하면 $E=E_2\pm3ea_0\mathcal{E}$, 좋은 상태 $\tfrac{1}{\sqrt2}(\lvert200\rangle\mp\lvert210\rangle)$ (⑫).
(2) 디딤돌 4와 같은 방법으로 $\lvert2p_{1/2},\tfrac12\rangle=-\sqrt{\tfrac13}\lvert210\rangle\lvert\uparrow\rangle+\sqrt{\tfrac23}\lvert211\rangle\lvert\downarrow\rangle$. $\hat z$ 는 스핀과 $m_l$ 을 바꾸지 않으므로 $\langle200\uparrow\vert e\mathcal{E}\hat z\vert2p_{1/2}\rangle=-\sqrt{\tfrac13}(-3ea_0\mathcal{E})=\sqrt3ea_0\mathcal{E}\equiv w$. 행렬 $\begin{pmatrix}\Delta/2&w\\w&-\Delta/2\end{pmatrix}$ (가운데를 0으로)의 고유값은 $\pm\sqrt{\Delta^2/4+w^2}$.
(3) $w\ll\Delta/2$ 이면 $\pm(\Delta/2+w^2/\Delta)$ 로 이차, $w\gg\Delta/2$ 이면 $\pm w$ 로 직선이다. 경계 $w=\Delta/2$: $\mathcal{E}=\dfrac{\Delta}{2\sqrt3ea_0}=\dfrac{4.38\times10^{-6}\ \mathrm{V}}{2(1.732)(0.529\times10^{-10}\ \mathrm{m})}\approx2.4\times10^4\ \mathrm{V/m}$.

**채점 포인트** ① 축퇴에서 비축퇴 식을 쓴 잘못 ② 클렙슈–고르단 계수로 행렬 원소 $\sqrt3ea_0\mathcal{E}$ ③ 2×2 고유값과 두 극한 ④ 넘어가는 전기장의 수치

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- $\hat H=\hat H^0+\lambda\hat H'$ 를 $\lambda$ 의 차수로 나누면 모든 차수의 식이 $(\hat H^0-E_n^0)\lvert n^{(k)}\rangle=$ (아는 것) 꼴이고, 중간 정규화에서 보정은 $\lvert n^0\rangle$ 에 수직하다.
- 1차 에너지는 섭동을 처음 상태로 평균한 $H'_{nn}$ 이다. 「동일 입자」의 헬륨 어림이 바로 이것이고, $E^0+E^{(1)}$ 은 바닥 상태의 상한이다.
- 1차 파동 함수는 다른 상태를 $H'_{mn}/(E_n^0-E_m^0)$ 만큼 섞고, 2차 에너지는 $\sum\lvert H'_{mn}\rvert^2/(E_n^0-E_m^0)$ 로 준위 반발을 나타낸다. 바닥 상태에서만 음수가 보장된다.
- 전개는 $\lvert H'_{mn}\rvert\ll\lvert E_n^0-E_m^0\rvert$ 일 때 믿을 수 있다. 턱이 있는 우물은 $V_0\lesssim2E_1$ 까지 2차가 1 % 안이고, $\beta\xi^4$ 진동자의 급수는 점근 급수이다.
- 진동자에서 $x^4$ 는 1차, $x^3$ 은 2차가 주인공이며 $x^3$ 이 열팽창을 낳는다. 전기장 속 진동자는 2차 섭동이 엄밀해이다.
- 축퇴 준위에서는 부분 공간의 $W$ 를 대각화한다. 섭동과 $\hat H^0$ 에 교환하는 에르미트 연산자의 고유 상태(서로 다른 고유값)가 '좋은' 상태이다.
- 미세 구조 = 상대론 보정 $-\hat p^4/8m^3c^2$ + 스핀–궤도 $\frac{e^2}{8\pi\varepsilon_0m^2c^2r^3}\hat{\mathbf S}\cdot\hat{\mathbf L}$ (토머스 인자 $\tfrac12$). 합은 $E_\mathrm{fs}=\frac{E_n^2}{2mc^2}(3-\frac{4n}{j+1/2})$ 로 $j$ 에만 의존하고, $n=2$ 의 갈라짐은 $10.96\ \mathrm{GHz}$ 이다.
- 제이만 효과: 약한 장 $g_J\mu_BBm_j$, 강한 장 $\mu_BB(m_l+2m_s)$ + 미세 구조, 1 T 근처의 중간 장은 $n=2$ 의 8×8 행렬(2×2 덩어리) 대각화.
- 초미세 갈라짐은 접촉 항에서 나오며 수소 바닥 상태에서 $5.9\times10^{-6}\ \mathrm{eV}$, $1420\ \mathrm{MHz}$, $21\ \mathrm{cm}$ 이다.
- 슈타르크 효과: 바닥 상태는 2차 $-\tfrac12\alpha_\mathrm{pol}\mathcal{E}^2$ ($\alpha_\mathrm{pol}=4.5\times4\pi\varepsilon_0a_0^3$, 위아래 한계 $2.96$·$5.33$), $n=2$ 는 축퇴 덕분에 1차 $\pm3ea_0\mathcal{E}$ 이다.

| 주요 식 | 쓰임 |
|---|---|
| $E_n^{(1)}=H'_{nn}$, $\lvert n^{(1)}\rangle=\sum_{m\ne n}\dfrac{H'_{mn}}{E_n^0-E_m^0}\lvert m^0\rangle$ | 비축퇴 1차 |
| $E_n^{(2)}=\sum_{m\ne n}\dfrac{\lvert H'_{mn}\rvert^2}{E_n^0-E_m^0}$ | 비축퇴 2차 |
| $\sum_iW_{ji}c_i=E^{(1)}c_j$ | 축퇴 섭동 |
| $E_{nj}=-\dfrac{13.6\ \mathrm{eV}}{n^2}\left[1+\dfrac{\alpha^2}{n^2}\left(\dfrac{n}{j+\frac12}-\dfrac34\right)\right]$ | 미세 구조 |
| $g_J=1+\dfrac{j(j+1)-l(l+1)+\frac34}{2j(j+1)}$ | 약한 장 제이만 |
| $\Delta E_\mathrm{hf}=\dfrac{\mu_0g_pe^2\hbar^2}{3\pi m_pm_ea_0^3}$ | 21 cm 선 |
| $E^{(2)}=-\tfrac12\alpha_\mathrm{pol}\mathcal{E}^2$, $E^{(1)}_{n=2}=\pm3ea_0\mathcal{E}$ | 슈타르크 효과 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 섭동(perturbation) | 정확히 풀리는 해밀토니안에 더해진 작은 항 |
| 중간 정규화 | $\langle n^0\vert n\rangle=1$ 로 맞추어 보정을 처음 상태에 수직하게 두는 약속 |
| 1차 에너지 보정 | 섭동을 0차 상태로 평균한 값 $H'_{nn}$ |
| 2차 에너지 보정 | 다른 상태가 섞여 생기는 에너지 변화, 준위 반발 |
| 점근 급수 | 수렴하지 않지만 처음 몇 항이 좋은 근사를 주는 급수 |
| 축퇴 섭동 이론 | 축퇴 부분 공간에서 섭동 행렬 $W$ 를 대각화하는 방법 |
| 좋은 상태(good state) | 섭동을 켤 때 연속적으로 이어지는 올바른 0차 상태 |
| 미세 구조(fine structure) | 상대론 보정과 스핀–궤도 결합이 만드는 $\alpha^2$ 크기의 갈라짐 |
| 토머스 세차 | 가속하는 전자의 틀이 회전하는 운동학적 효과, 스핀–궤도 에너지를 절반으로 |
| 램 이동(Lamb shift) | $2s_{1/2}$ 와 $2p_{1/2}$ 의 갈라짐, 양자 전기역학 효과 |
| 제이만 효과(Zeeman effect) | 자기장에 따른 원자 준위의 갈라짐 |
| 랑데 $g$ 인자 | 약한 장에서 준위의 자기 모멘트를 정하는 $g_J$ |
| 파셴–바크 효과 | 미세 구조보다 센 자기장에서 $m_l$, $m_s$ 로 정해지는 갈라짐 |
| 초미세 갈라짐(hyperfine splitting) | 핵 스핀의 자기 모멘트와 전자의 상호작용에 따른 갈라짐 |
| 슈타르크 효과(Stark effect) | 전기장에 따른 원자 준위의 이동과 갈라짐 |
| 편극률(polarizability) | 유도 쌍극자와 전기장의 비례 계수 $\alpha_\mathrm{pol}$ |

### 다음 단원으로

섭동 이론은 '거의 풀린 문제'에 강하다. 헬륨처럼 섭동이 크거나, 출발점으로 삼을 풀린 문제가 마땅치 않으면 다른 길이 필요하다. 다음 단원 「변분 원리와 WKB 근사」에서는 이 단원에서 본 상한 성질($E^0+E^{(1)}\ge E_\text{바닥}$)을 변분 원리로 세워 헬륨 바닥 상태와 수소 분자 이온을 계산하고, 퍼텐셜이 천천히 변하는 계에서는 파동의 위상을 직접 근사하는 WKB 방법으로 터널링과 양자화 조건을 다룬다. 시간에 따라 변하는 섭동이 상태 사이의 전이를 일으키는 문제, 곧 이 단원에서 계산한 갈라진 준위들 사이를 빛이 잇는 과정은 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 다룬다.
