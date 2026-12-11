# 양자역학 4. 조화 진동자와 연산자 방법 — 교환자 하나로 놓는 사다리, 고전처럼 흔들리는 묶음, 그리고 포논과 광자
<!-- prev: qmech-3, pchem-8, cmech-2 -->
<!-- next: qmech-5 -->

> [!NOTE]
> **이 단원의 범위**
> - 사다리 연산자에 의한 조화 진동자의 대수적 풀이: 해밀토니안의 인수분해, 수 연산자, 에너지 준위와 영점 에너지
> - 고유 상태 만들기: $\lvert n\rangle=(\hat{a}^\dagger)^n\lvert 0\rangle/\sqrt{n!}$, 위치 표현의 파동 함수와 에르미트 다항식
> - 행렬 원소 계산: $\langle x^2\rangle$, $\langle p^2\rangle$, $\langle x^4\rangle$, 불확정성 곱, 비리얼 관계, 선택 규칙
> - 하이젠베르크 묘사의 시간 변화, 결맞는 상태(푸아송 분포, 최소 불확정성, 고전 진동과의 대응)
> - 2·3차원 등방 진동자와 축퇴, 균일한 전기장 속의 진동자(정확한 풀이, 편극률, 갑자기 켠 전기장)
> - 응용: 분자 진동의 선택 규칙과 뜨거운 띠, 격자 진동과 전자기장 방식의 양자화(포논·광자) 맛보기

**학습 목표**

1. 진동자의 해밀토니안을 사다리 연산자로 인수분해하고, 교환 관계 $[\hat{a},\hat{a}^\dagger]=1$ 과 노름이 음수가 될 수 없다는 조건만으로 $E_n=(n+\tfrac12)\hbar\omega$ 를 유도할 수 있다.
2. $\hat{a}\lvert 0\rangle=0$ 에서 바닥 상태의 파동 함수를 얻고, $\hat{a}^\dagger$ 를 거듭 작용해 들뜬 상태와 에르미트 다항식의 점화식을 만들 수 있다.
3. $\hat x$, $\hat p$ 를 사다리 연산자로 바꾸어 $\langle x^2\rangle$, $\langle p^2\rangle$, $\langle x^4\rangle$, 행렬 원소 $\langle n'\vert\hat x\vert n\rangle$ 을 적분 없이 계산하고, 불확정성 곱·비리얼 관계·선택 규칙을 읽어 낼 수 있다.
4. 하이젠베르크 묘사에서 $\hat{a}(t)=\hat{a}e^{-i\omega t}$ 를 얻고, 어떤 상태에서든 $\langle x\rangle(t)$ 가 고전 진동을 따름을 보일 수 있다.
5. 결맞는 상태를 $\hat{a}$ 의 고유 상태로 정의하여 수 상태 분포(푸아송), 최소 불확정성, 퍼지지 않는 시간 변화를 증명하고, 고전 진동자의 진폭·에너지와 대응시킬 수 있다.
6. 2·3차원 등방 진동자의 준위와 축퇴도를 세고, 균일한 전기장 속 진동자를 정확히 풀어 편극률과 갑자기 켠 전기장의 효과를 계산할 수 있다.
7. 사다리 연산자로 분자 진동의 선택 규칙과 뜨거운 띠의 세기를 계산하고, 격자 진동과 전자기장의 방식이 진동자로 양자화되어 포논·광자가 되는 까닭을 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 급수 풀이로 얻은 조화 진동자(물리화학 8·양자역학 2), 디랙 표기와 교환자(양자역학 3), 고전 진동의 위상 공간(고전역학 2), 푸아송 분포(수학 도구 7) |
| STEP 2. 기초 다지기 | 교환자 대수, 에르미트 수반과 노름, 진동자의 자연 단위, 푸아송 분포와 지수 급수 |
| STEP 3. 핵심 개념 | 인수분해 → 수 연산자의 고유값 → 고유 상태와 파동 함수 → 행렬 원소 → 시간 변화 → 결맞는 상태 Ⅰ·Ⅱ → 2·3차원 → 전기장 속 진동자 → 분자 진동 → 포논과 광자 |
| STEP 4. 오개념 바로잡기 | "$\hat{a}^\dagger$ 는 $\hat{a}$ 의 역연산자이다", "결맞는 상태는 에너지 고유 상태이다", "영점 에너지는 꺼내 쓸 수 있다" 같은 착각 |
| STEP 5. 대학원·연구로 | 압착 상태와 중력파 검출, 생성·소멸 연산자로 쓰는 다입자 이론(제2양자화) |
| STEP 6. 생활·산업·진로 | 이온 덫 양자 컴퓨터, 바닥 상태까지 식힌 기계 진동자, 초전도 회로의 마이크로파 광자, 레이저 빛의 광자 통계 |

---

## 🗺️ 단원 들어가기

「1차원 퍼텐셜 문제」에서 우리는 조화 진동자를 정면으로 풀었다. 미분방정식을 무차원화하고, 큰 $\xi$ 에서의 꼴을 떼어 내고, 거듭제곱 급수를 넣고, 급수가 끊겨야 한다는 조건에서 $E_n=(n+\tfrac12)\hbar\omega$ 를 얻었다. 결과는 아름답지만 과정은 길다. 그리고 그 과정에서 '왜 준위 간격이 정확히 같은가'는 급수 계산의 우연처럼 보였다.

이 단원은 같은 문제를 **미분방정식 없이** 다시 푼다. 쓰는 것은 $[\hat x,\hat p]=i\hbar$ 하나와, 상태의 노름이 음수일 수 없다는 사실 하나뿐이다. 해밀토니안을 두 연산자의 곱으로 인수분해하면, 한 연산자는 에너지를 정확히 $\hbar\omega$ 올리고 다른 하나는 내린다. 사다리를 내려가다 바닥에 닿아야 한다는 조건에서 영점 에너지 $\tfrac12\hbar\omega$ 가 튀어나오고, 같은 간격은 교환 관계의 직접적인 결과가 된다. 적분으로 하던 기댓값 계산은 사다리를 몇 칸 오르내리는 경로를 세는 일로 바뀐다.

사다리 연산자는 계산을 줄이는 요령에 그치지 않는다. $\hat{a}$ 의 고유 상태인 **결맞는 상태**는 고전 진동자처럼 모양을 바꾸지 않고 왕복하는 파동 묶음이며, 레이저 빛과 덫에 잡힌 이온의 진동이 바로 이 상태이다. 그리고 결정 속 원자들의 진동 방식과 상자 속 전자기파의 방식이 모두 조화 진동자이므로, 사다리를 한 칸 오르는 것을 '입자 하나가 생겼다'고 읽으면 **포논**과 **광자**가 나온다. 각운동량(「각운동량」)과 다입자 이론에서 되풀이될 연산자 방법을, 가장 깨끗한 계에서 처음 익히는 단원이다.

```mermaid
flowchart LR
    A["교환 관계<br/>[x, p] = iħ"] --> B["인수분해<br/>â, â†"]
    B --> C["수 연산자 N<br/>정수 고유값"]
    C --> D["에너지 준위<br/>(n + ½)ħω"]
    C --> E["고유 상태 |n⟩<br/>에르미트 함수"]
    E --> F["행렬 원소<br/>⟨x²⟩, 선택 규칙"]
    B --> G["하이젠베르크 묘사<br/>â(t) = â e^(−iωt)"]
    G --> H["결맞는 상태<br/>고전 진동"]
    D --> I["2·3차원<br/>축퇴"]
    B --> J["전기장 속 진동자<br/>평행 이동"]
    J --> H
    F --> K["분자 진동<br/>Δn = ±1"]
    D --> L["포논·광자<br/>장의 양자화"]
    I --> M["다음 단원<br/>각운동량"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 물리화학 「진동·회전 운동과 수소 원자」 '조화 진동자 Ⅰ·Ⅱ' | $E_v=(v+\tfrac12)\hbar\omega$, 영점 에너지와 불확정성, 에르미트 함수, $\langle x^2\rangle_v$, 비리얼 정리, 맛보기로 본 사다리 연산자 | 사다리 연산자만으로 준위·파동 함수·기댓값을 모두 유도, 행렬 원소의 일반식, 결맞는 상태 |
| 양자역학 「1차원 퍼텐셜 문제」 | 급수 풀이와 끊김 조건, 에르미트 다항식, 짝·홀 해 | 같은 결과를 대수로. 에르미트 다항식의 점화식이 $\hat{a}^\dagger$ 의 작용임을 확인 |
| 양자역학 「양자역학의 형식 체계」 | 켓·브라, 에르미트 수반, 교환자, 일반화된 불확정성 원리, 하이젠베르크 묘사 | 비에르미트 연산자 $\hat{a}$ 의 고유 상태, 연산자의 운동 방정식을 정확히 푸는 예 |
| 양자역학 「파동 함수와 슈뢰딩거 방정식」 | 에렌페스트 정리, 중첩 상태의 출렁임, 가우스 묶음의 퍼짐 | 조화 진동자에서 에렌페스트 정리가 정확해지고, 퍼지지 않는 묶음(결맞는 상태)이 존재함 |
| 고전역학 「진동」 | 복소 진폭 $\tilde A$, 위상 공간의 타원과 그 넓이 $2\pi E/\omega_0$, 2차원 등방 진동자와 리사주 도형 | 결맞는 상태의 $\alpha$ 가 복소 진폭에, 불확정성 원판이 위상 공간의 점에 대응. 진동수 비와 축퇴 |
| 고전역학 「결합 진동과 파동」, 수학 도구 5 '분자의 기준 진동' | 기준 진동 방식으로 결합 진동자를 독립 진동자로 분해 | 기준 방식 하나하나를 양자화 → 포논 |
| 수학 도구 7 「확률과 통계」 | 푸아송 분포, 평균 = 분산 | 결맞는 상태의 광자(포논) 수 분포 |
| 물리화학 「분자 분광학」 | 진동 선택 규칙 $\Delta v=\pm1$ (점화식으로), 비조화성, 배음 | 선택 규칙을 $\hat x\propto\hat{a}+\hat{a}^\dagger$ 로 한 줄에, 뜨거운 띠의 세기와 온도 |

기호를 맞춰 두자. 물리화학 단원의 진동 양자수 $v$ 를 이 단원에서는 $n$ 으로, 길이 척도 $\alpha=(\hbar/\mu\omega)^{1/2}$ 를 $x_0=\sqrt{\hbar/m\omega}$ 로 쓴다($\alpha$ 는 결맞는 상태의 복소수에 쓴다). 고전역학 「진동」의 고유 각진동수 $\omega_0$ 는 이 단원의 $\omega$ 이고, 그 단원에서 처음 위치를 뜻하던 $x_0$ 와 이 단원의 길이 척도 $x_0$ 는 다른 양이다.

### 준비 운동 (사전 진단)

**Q1.** 바닥 상태 $\psi_0(x)=(\pi x_0^2)^{-1/4}e^{-x^2/2x_0^2}$ 에서 $\langle x^2\rangle$ 을 가우스 적분으로 구하시오.

**Q2.** $[\hat x,\hat p]=i\hbar$ 일 때 $[\hat x,\hat p^2]$ 를 $\hat p$ 로 나타내시오.

**Q3.** 고전 진동자의 위상 공간 타원의 넓이는 $2\pi E/\omega$ 이다. 이 넓이가 $h$ 의 정수배 $nh$ 라는 옛 양자 조건과 실제 준위 $E_n=(n+\tfrac12)\hbar\omega$ 를 비교하면 무엇이 다른가?

**Q4.** 평균이 3인 푸아송 분포에서 0이 나올 확률과 분산을 구하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $\langle x^2\rangle=(\pi x_0^2)^{-1/2}\int x^2e^{-x^2/x_0^2}dx=(\pi x_0^2)^{-1/2}\cdot\tfrac12\sqrt\pi\,x_0^3=\tfrac12x_0^2$. ④에서 이 값을 적분 없이 얻는다.

**Q2.** $[\hat x,\hat p^2]=[\hat x,\hat p]\hat p+\hat p[\hat x,\hat p]=2i\hbar\hat p$ (디딤돌 1의 곱 규칙).

**Q3.** 넓이 $=2\pi E_n/\omega=(n+\tfrac12)h$ 이다. 옛 양자 조건은 $\tfrac12$ 을 빠뜨려 바닥 에너지를 0으로 주었다. 차이 $\tfrac12\hbar\omega$ 가 영점 에너지이다.

**Q4.** $P(0)=e^{-3}=0.0498$, 분산 = 평균 = 3.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 교환자 대수 — 미분 없이 연산자를 옮기는 규칙

이 단원의 계산은 거의 모두 교환자의 성질 세 가지로 이루어진다(「양자역학의 형식 체계」).

| 성질 | 식 |
|---|---|
| 반대칭과 선형성 | $[\hat A,\hat B]=-[\hat B,\hat A]$, $[\hat A,b\hat B+c\hat C]=b[\hat A,\hat B]+c[\hat A,\hat C]$ |
| 곱 규칙 | $[\hat A,\hat B\hat C]=[\hat A,\hat B]\hat C+\hat B[\hat A,\hat C]$ |
| 거듭제곱 | $[\hat A,\hat B]$ 가 수이면 $[\hat A,\hat B^n]=n[\hat A,\hat B]\,\hat B^{n-1}$ |

마지막 줄은 곱 규칙을 $n$ 번 쓰면 나온다. $[\hat A,\hat B]=c$ (수)이면 $\hat B$ 를 하나 지날 때마다 $c$ 가 하나 떨어져 나오고, $\hat B$ 가 $n$ 개이므로 $n$ 개가 모인다. 교환자가 수라는 것은 마치 $\hat A$ 가 $\hat B$ 에 대한 미분 $c\,\partial/\partial\hat B$ 처럼 행동한다는 뜻이다.

#### 디딤 예제 1 — $[\hat x,\hat p^n]$ 과 $[\hat p,f(\hat x)]$

(1) $[\hat x,\hat p^3]$ 을 구하시오. (2) $f$ 가 멱급수로 전개되는 함수일 때 $[\hat p,f(\hat x)]=-i\hbar f'(\hat x)$ 임을 보이시오.

**풀이**
(1) 거듭제곱 규칙에서 $[\hat x,\hat p^3]=3i\hbar\hat p^2$.
(2) $[\hat p,\hat x^n]=n(-i\hbar)\hat x^{n-1}$ 이므로 $f=\sum c_n\hat x^n$ 에 대해 $[\hat p,f]=-i\hbar\sum nc_n\hat x^{n-1}=-i\hbar f'(\hat x)$. 위치 표현에서 시험 함수에 작용시켜 얻는 결과와 같다.

### 디딤돌 2. 에르미트 수반과 노름 — 음수가 될 수 없는 양

연산자 $\hat A$ 의 **에르미트 수반**(Hermitian adjoint) $\hat A^\dagger$ 는 모든 상태에 대해 $\langle\phi\vert\hat A\psi\rangle=\langle\hat A^\dagger\phi\vert\psi\rangle$ 가 되는 연산자이다. 행렬이면 켤레 전치이다. 성질은 다음과 같다.

$$
\begin{gathered}
(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger\\
(c\hat A)^\dagger=c^*\hat A^\dagger,\qquad (\hat A^\dagger)^\dagger=\hat A
\end{gathered}
$$

관측량 $\hat x$, $\hat p$ 는 에르미트($\hat x^\dagger=\hat x$, $\hat p^\dagger=\hat p$)이다. 이 단원에서 가장 많이 쓰는 사실은 **어떤 연산자든 $\hat A^\dagger\hat A$ 의 기댓값은 음수가 아니다**라는 것이다.

$$
\begin{aligned}
\langle\psi\vert\hat A^\dagger\hat A\vert\psi\rangle&=\langle\hat A\psi\vert\hat A\psi\rangle\\
&=\big\lVert\hat A\lvert\psi\rangle\big\rVert^2\ge0
\end{aligned}
$$

등호는 $\hat A\lvert\psi\rangle=0$ 일 때만 성립한다. 사다리의 바닥은 바로 이 등호 조건에서 정해진다.

#### 디딤 예제 2 — 에르미트가 아닌 연산자

$\hat A=\hat x+i\hat p$ (단위는 잠시 무시한다)에 대해 (1) $\hat A^\dagger$ 를 구하고 $\hat A$ 가 에르미트가 아님을 보이시오. (2) $\hat A^\dagger\hat A$ 를 $\hat x^2+\hat p^2$ 과 교환자로 나타내시오.

**풀이**
(1) $\hat A^\dagger=\hat x^\dagger-i\hat p^\dagger=\hat x-i\hat p\ne\hat A$.
(2) $\hat A^\dagger\hat A=(\hat x-i\hat p)(\hat x+i\hat p)=\hat x^2+\hat p^2+i(\hat x\hat p-\hat p\hat x)=\hat x^2+\hat p^2+i[\hat x,\hat p]$. 고전적인 수라면 $(x-ip)(x+ip)=x^2+p^2$ 로 끝나지만, 연산자에서는 교환자 한 항이 남는다. 이 한 항이 영점 에너지의 출처이다(①).

### 디딤돌 3. 진동자의 자연 단위 — $x_0$, $\hbar/x_0$, $\hbar\omega$

질량 $m$, 각진동수 $\omega$, 그리고 $\hbar$ 로 만들 수 있는 길이·운동량·에너지는 하나씩뿐이다.

$$
x_0=\sqrt{\frac{\hbar}{m\omega}},\qquad p_0=\frac{\hbar}{x_0}=\sqrt{m\hbar\omega},\qquad \hbar\omega
$$

$x_0$ 는 바닥 상태 파동 함수의 폭(정확히는 $\sigma_x=x_0/\sqrt2$), $p_0$ 는 운동량 퍼짐의 눈금이며 $p_0^2/m=m\omega^2x_0^2=\hbar\omega$ 이다. 무차원 변수 $\xi=x/x_0$ 로 쓰면 진동자의 모든 식에서 $m$, $\omega$, $\hbar$ 가 사라진다. 결과의 차원을 점검할 때 "길이는 $x_0$ 의 몇 배, 에너지는 $\hbar\omega$ 의 몇 배"로 쓰면 틀릴 일이 거의 없다.

#### 디딤 예제 3 — 원자 크기의 전자 진동자

전자가 $\hbar\omega=1.00\ \mathrm{eV}$ 인 진동자 퍼텐셜에 묶여 있다. $x_0$ 를 nm 로 구하시오. ($\hbar c=197.3\ \mathrm{eV\cdot nm}$, $m_ec^2=511.0\ \mathrm{keV}$)

**풀이** $x_0=\hbar/\sqrt{m\hbar\omega}=\hbar c/\sqrt{(mc^2)(\hbar\omega)}=197.3/\sqrt{511.0\times10^3\times1.00}=0.276\ \mathrm{nm}$.
**점검** 원자 크기(0.1 nm 대)이다. 에너지 눈금 eV 와 길이 눈금 Å 이 짝을 이루는 원자 세계의 크기 감각과 맞는다. ⑨에서 이 진동자를 원자의 편극률 모형으로 쓴다.

### 디딤돌 4. 지수 급수와 푸아송 분포

수학 도구 7 '세 가지 대표 분포'에서 평균이 $\lambda$ 인 **푸아송 분포**를 배웠다.

$$
\begin{gathered}
P(n)=e^{-\lambda}\frac{\lambda^n}{n!},\qquad \langle n\rangle=\sigma_n^2=\lambda\\
\sum_{n=0}^{\infty}P(n)=e^{-\lambda}e^{\lambda}=1
\end{gathered}
$$

규격화는 지수 급수 $e^\lambda=\sum\lambda^n/n!$ 그 자체이다. 평균은 $\sum nP(n)=\lambda\sum_{n\ge1}e^{-\lambda}\lambda^{n-1}/(n-1)!=\lambda$ 로, 첨자를 한 칸 옮기면 나온다. 결맞는 상태(⑥)에서 이 분포가 그대로 나타나는데, 그 까닭은 $\hat{a}$ 가 수 상태를 한 칸 내리며 $\sqrt n$ 을 곱하는 것이 바로 '첨자를 한 칸 옮기기'와 같기 때문이다.

#### 디딤 예제 4 — 평균이 0.5 인 푸아송 분포

$\lambda=0.50$ 일 때 $P(0)$, $P(1)$, $P(n\ge2)$ 를 구하시오.

**풀이** $P(0)=e^{-0.5}=0.607$, $P(1)=0.5e^{-0.5}=0.303$, $P(n\ge2)=1-0.607-0.303=0.090$.
**의미** 평균이 1보다 작아도 2 이상이 9 % 나 된다. '평균 반 개'인 빛 펄스로 광자 하나만 보내려 하면 이런 일이 생긴다(STEP 6).

---

## STEP 3. 📘 핵심 개념

### ① 해밀토니안의 인수분해 — 사다리 연산자 만들기

#### 무차원으로 쓴 해밀토니안

진동자의 해밀토니안은 $\hat H=\dfrac{\hat p^2}{2m}+\dfrac12m\omega^2\hat x^2$ 이다. 디딤돌 3의 눈금으로 $\hat\xi=\hat x/x_0$, $\hat\pi=x_0\hat p/\hbar$ 라 두면 $\hat p^2/2m=(\hbar^2/2mx_0^2)\hat\pi^2=\tfrac12\hbar\omega\,\hat\pi^2$, $\tfrac12m\omega^2\hat x^2=\tfrac12\hbar\omega\,\hat\xi^2$ 이므로

$$
\begin{gathered}
\hat H=\frac{\hbar\omega}{2}\left(\hat\xi^2+\hat\pi^2\right)\\
[\hat\xi,\hat\pi]=\frac{x_0}{x_0\hbar}[\hat x,\hat p]=i
\end{gathered}
$$

이다. 이제 $m$, $\omega$, $\hbar$ 는 앞의 $\hbar\omega$ 하나에만 남았다.

#### 수라면 $u^2+v^2=(u-iv)(u+iv)$

두 제곱의 합은 복소수로 인수분해된다. 연산자에서도 같은 일을 해 보면 디딤 예제 2처럼 교환자가 한 항 남는다.

$$
(\hat\xi-i\hat\pi)(\hat\xi+i\hat\pi)=\hat\xi^2+\hat\pi^2+i[\hat\xi,\hat\pi]=\hat\xi^2+\hat\pi^2-1
$$

그래서 다음 두 연산자를 정의한다.

> [!IMPORTANT]
> **사다리 연산자(ladder operator)**
> $$
> \begin{aligned}
> \hat{a}&=\frac{1}{\sqrt2}\left(\frac{\hat x}{x_0}+\frac{ix_0}{\hbar}\hat p\right)\\
> \hat{a}^\dagger&=\frac{1}{\sqrt2}\left(\frac{\hat x}{x_0}-\frac{ix_0}{\hbar}\hat p\right)
> \end{aligned}
> $$
> $$
> [\hat{a},\hat{a}^\dagger]=1,\qquad \hat H=\hbar\omega\left(\hat{a}^\dagger\hat{a}+\tfrac12\right)
> $$

$\hat x$, $\hat p$ 가 에르미트이므로 $\hat{a}^\dagger$ 는 정말로 $\hat{a}$ 의 에르미트 수반이다. 그러나 $\hat{a}$ 자신은 에르미트가 아니어서 관측량이 아니다. 교환자는

$$
\begin{aligned}
[\hat{a},\hat{a}^\dagger]&=\tfrac12[\hat\xi+i\hat\pi,\;\hat\xi-i\hat\pi]\\
&=\tfrac12\big(-i[\hat\xi,\hat\pi]+i[\hat\pi,\hat\xi]\big)=\tfrac12(1+1)=1
\end{aligned}
$$

이고, 위의 인수분해에서 $\hat{a}^\dagger\hat{a}=\tfrac12(\hat\xi^2+\hat\pi^2-1)$ 이므로 $\hat H=\hbar\omega(\hat{a}^\dagger\hat{a}+\tfrac12)$ 가 된다. 끝의 $\tfrac12$ 이 교환자 $i[\hat\xi,\hat\pi]=-1$ 에서 온 것임을 기억해 두자. **영점 에너지는 $\hat x$ 와 $\hat p$ 가 교환하지 않는다는 사실의 직접적인 흔적이다.**

거꾸로 풀면 위치와 운동량은

$$
\begin{aligned}
\hat x&=\frac{x_0}{\sqrt2}\left(\hat{a}+\hat{a}^\dagger\right)\\
\hat p&=\frac{\hbar}{i\sqrt2\,x_0}\left(\hat{a}-\hat{a}^\dagger\right)
\end{aligned}
$$

이다. 위치 표현에서는 $\hat p=-i\hbar\,d/dx$ 이므로

$$
\hat{a}=\frac{1}{\sqrt2}\left(\xi+\frac{d}{d\xi}\right),\qquad \hat{a}^\dagger=\frac{1}{\sqrt2}\left(\xi-\frac{d}{d\xi}\right)
$$

| 고전 진동자 | 양자 진동자 |
|---|---|
| 복소 변수 $z=(\xi+i\pi)/\sqrt2$, $H=\hbar\omega\lvert z\rvert^2$ | $\hat{a}=(\hat\xi+i\hat\pi)/\sqrt2$, $\hat H=\hbar\omega(\hat{a}^\dagger\hat{a}+\tfrac12)$ |
| $z$ 와 $z^*$ 는 교환한다 | $[\hat{a},\hat{a}^\dagger]=1$ |
| 바닥 에너지 0 ($z=0$) | 바닥 에너지 $\tfrac12\hbar\omega$ |

<!-- 그림 요청: 조화 진동자의 사다리. 가로축 ξ(−4~4), 세로축 E/ħω(0~5). 포물선 V = ξ²/2 와 준위 E = 0.5, 1.5, 2.5, 3.5, 4.5 의 가로선(포물선 안쪽 구간만). 오른쪽에 위로 향하는 화살표 "â†: +ħω, ×√(n+1)" 과 아래로 향하는 화살표 "â: −ħω, ×√n" 을 이웃 준위 사이에 그리고, 맨 아래 준위 밑에 "â|0⟩ = 0" 이라 적고 ×표로 더 내려갈 수 없음을 표시한다. -->

#### 예제 1 — 이온 덫과 양자점의 눈금

(1) 질량 40 u 인 $\mathrm{^{40}Ca^+}$ 이온이 진동수 $\omega/2\pi=1.00\ \mathrm{MHz}$ 인 덫에 잡혀 있다. $x_0$, $\hbar\omega$ (J 과 neV), $\hbar\omega/k_\mathrm{B}$ 를 구하시오. (2) GaAs 양자점 속 전자(유효 질량 $0.067m_e$)가 $\hbar\omega=3.0\ \mathrm{meV}$ 인 진동자 퍼텐셜에 갇혀 있다. $x_0$ 와 $\hbar\omega/k_\mathrm{B}$ 를 구하시오.

**풀이**
(1) $m=40\times1.661\times10^{-27}=6.644\times10^{-26}\ \mathrm{kg}$, $\omega=6.283\times10^6\ \mathrm{s^{-1}}$.
$x_0=\sqrt{\dfrac{1.055\times10^{-34}}{6.644\times10^{-26}\times6.283\times10^{6}}}=1.59\times10^{-8}\ \mathrm{m}=15.9\ \mathrm{nm}$
$\hbar\omega=6.63\times10^{-28}\ \mathrm{J}=4.14\ \mathrm{neV}$, $\hbar\omega/k_\mathrm{B}=4.80\times10^{-5}\ \mathrm{K}=48\ \mu\mathrm{K}$.
(2) $\omega=\hbar\omega/\hbar=4.81\times10^{-22}/1.055\times10^{-34}=4.56\times10^{12}\ \mathrm{s^{-1}}$, $x_0=\sqrt{\hbar/(0.067m_e\omega)}=19.5\ \mathrm{nm}$, $\hbar\omega/k_\mathrm{B}=34.8\ \mathrm{K}$.

**의미** 이온 덫의 바닥 상태 폭은 원자보다 백 배 넘게 크지만, 이 바닥 상태에 이르려면 운동을 수십 μK 아래로 식혀야 한다(STEP 6의 레이저 냉각). 양자점은 액체 헬륨 온도(4 K)에서 이미 $k_\mathrm{B}T\ll\hbar\omega$ 여서 전자가 아래 준위에만 머문다. 같은 식 $x_0=\sqrt{\hbar/m\omega}$ 가 원자핵(fm)부터 이온 덫(수십 nm)까지 쓰인다.

#### ✔ 바로 확인

1. (O/X) $\hat{a}$ 는 에르미트 연산자이므로 관측량이다.
2. $\hat x$ 와 $\hat p$ 를 $\hat{a}$, $\hat{a}^\dagger$ 로 나타내시오.
3. 빈칸: $\hat H=\hbar\omega(\hat{a}^\dagger\hat{a}+\tfrac12)$ 의 $\tfrac12$ 은 (    ) $[\hat x,\hat p]=i\hbar$ 에서 생긴다.
4. 질량이 4배, 진동수가 같으면 $x_0$ 는 몇 배가 되는가?

<details>
<summary>정답</summary>

1. X — $\hat{a}^\dagger\ne\hat{a}$ 이다. 관측량은 $\hat{a}+\hat{a}^\dagger\propto\hat x$ 같은 에르미트 조합이다.
2. $\hat x=(x_0/\sqrt2)(\hat{a}+\hat{a}^\dagger)$, $\hat p=(\hbar/i\sqrt2x_0)(\hat{a}-\hat{a}^\dagger)$
3. 교환자(교환 관계)
4. $1/2$ 배 — $x_0\propto m^{-1/2}$.

</details>

### ② 수 연산자의 고유값 — 사다리의 계단과 바닥

#### 수 연산자와 두 교환자

$\hat N=\hat{a}^\dagger\hat{a}$ 를 **수 연산자**(number operator)라 한다. $\hat N^\dagger=\hat{a}^\dagger\hat{a}^{\dagger\dagger}=\hat N$ 이므로 에르미트이고, $\hat H=\hbar\omega(\hat N+\tfrac12)$ 이므로 $\hat N$ 의 고유값만 알면 에너지가 모두 정해진다. 곱 규칙으로

$$
[\hat N,\hat{a}]=[\hat{a}^\dagger,\hat{a}]\hat{a}=-\hat{a},\qquad
[\hat N,\hat{a}^\dagger]=\hat{a}^\dagger[\hat{a},\hat{a}^\dagger]=\hat{a}^\dagger
$$

#### 한 칸 내리고 올리기

$\hat N\lvert\nu\rangle=\nu\lvert\nu\rangle$ 이라 하자($\nu$ 는 아직 어떤 실수인지 모른다). 위 교환자를 쓰면

$$
\begin{aligned}
\hat N\hat{a}\lvert\nu\rangle&=(\hat{a}\hat N-\hat{a})\lvert\nu\rangle=(\nu-1)\,\hat{a}\lvert\nu\rangle\\
\hat N\hat{a}^\dagger\lvert\nu\rangle&=(\hat{a}^\dagger\hat N+\hat{a}^\dagger)\lvert\nu\rangle=(\nu+1)\,\hat{a}^\dagger\lvert\nu\rangle
\end{aligned}
$$

$\hat{a}\lvert\nu\rangle$ 은 (0이 아니라면) 고유값이 정확히 1 작은 고유 상태이고, $\hat{a}^\dagger\lvert\nu\rangle$ 은 1 큰 고유 상태이다. 에너지로는 $\hbar\omega$ 씩 내리고 올린다. 그래서 $\hat{a}$ 를 **내림 연산자**(소멸 연산자), $\hat{a}^\dagger$ 를 **올림 연산자**(생성 연산자)라 한다. 준위 간격이 정확히 같은 것은 $[\hat H,\hat{a}^\dagger]=\hbar\omega\,\hat{a}^\dagger$ 라는 교환자 하나의 결과이다.

#### 바닥이 있어야 한다

디딤돌 2에서 노름은 음수가 아니다. 정규화된 $\lvert\nu\rangle$ 에 대해

$$
\begin{aligned}
\big\lVert\hat{a}\lvert\nu\rangle\big\rVert^2&=\langle\nu\vert\hat{a}^\dagger\hat{a}\vert\nu\rangle=\nu\ge0\\
\big\lVert\hat{a}^\dagger\lvert\nu\rangle\big\rVert^2&=\langle\nu\vert\hat{a}\hat{a}^\dagger\vert\nu\rangle=\nu+1
\end{aligned}
$$

($\hat{a}\hat{a}^\dagger=\hat N+1$). 따라서 모든 고유값은 $\nu\ge0$ 이다. 그런데 $\hat{a}$ 를 거듭 작용하면 고유값이 $\nu-1,\nu-2,\dots$ 로 끝없이 내려가 언젠가 음수가 된다. 이 모순을 피하는 길은 하나뿐이다. 어느 단계에서 $\hat{a}\lvert\nu_\text{min}\rangle=0$ 이 되어 사다리가 끊겨야 한다. 그러면 $\nu_\text{min}=\lVert\hat{a}\lvert\nu_\text{min}\rangle\rVert^2=0$ 이다. 바닥이 0이고 계단이 1이므로 $\nu$ 는 $0,1,2,\dots$ 의 정수이다. 위쪽은 $\lVert\hat{a}^\dagger\lvert n\rangle\rVert^2=n+1>0$ 이어서 끝없이 이어진다.

> [!IMPORTANT]
> **조화 진동자의 준위**
> $$
> \hat N\lvert n\rangle=n\lvert n\rangle,\qquad E_n=\left(n+\tfrac12\right)\hbar\omega,\qquad n=0,1,2,\dots
> $$

미분방정식도, 급수도, 끊김 조건도 쓰지 않았다. 「1차원 퍼텐셜 문제」의 '급수가 끊겨야 한다'는 조건이 여기서는 '사다리가 바닥에서 끊겨야 한다'로 바뀌었다. 바닥 상태가 하나뿐임(축퇴가 없음)은 ③에서 $\hat{a}\lvert0\rangle=0$ 이 1계 미분방정식이어서 정규화되는 해가 하나뿐이라는 것으로 확인한다.

<!-- 그림 요청: 사다리가 끊겨야 하는 까닭. 세로 수직선(고유값 ν 축, −2~3)에 ν = 2.3, 1.3, 0.3 (파란 점)과 −0.7 (빨간 점, "노름² < 0 — 불가능")을 찍고 그 사이를 아래로 향하는 화살표 "â" 로 잇는다. 옆에 나란히 ν = 2, 1, 0 (초록 점)을 찍고 0 아래에 "â|0⟩ = 0, 여기서 멈춤" 이라 쓴다. -->

#### 예제 2 — 정수가 아닌 고유값이 있다면

어떤 학생이 $\hat N$ 의 고유값으로 $\nu=0.3$ 이 가능하다고 주장한다. $\hat{a}^k\lvert\nu\rangle$ 의 노름 제곱을 $k=1,2$ 에 대해 계산하여 반박하시오.

**풀이** $\hat{a}\lvert\nu\rangle$ 은 고유값 $\nu-1$ 인 상태이고 노름 제곱은 $\nu$ 이다. 이것을 다시 내리면 노름 제곱은 (고유값 $\nu-1$ 인 상태의 노름 제곱 $\nu$) × (그 고유값 $\nu-1$) 이 된다. 일반적으로

$$
\big\lVert\hat{a}^k\lvert\nu\rangle\big\rVert^2=\nu(\nu-1)\cdots(\nu-k+1)
$$

$\nu=0.3$ 이면 $k=1$ 에서 0.3, $k=2$ 에서 $0.3\times(-0.7)=-0.21<0$ 이다. 노름 제곱이 음수인 상태는 없으므로 모순이다. $\nu$ 가 정수 $n$ 이면 곱 안에 0이 나타나($k=n+1$) 사다리가 그 자리에서 끝나므로 모순이 생기지 않는다.

**의미** 고유값을 정수로 묶는 것은 '노름은 음수가 아니다'라는 확률 해석의 요구이다. 「각운동량」에서 $\hat J_\pm$ 로 $m_j$ 의 범위를 정할 때 똑같은 논증이 위·아래 두 곳에서 쓰인다.

#### ✔ 바로 확인

1. $[\hat H,\hat{a}]$ 를 구하시오.
2. (O/X) $\hat{a}^\dagger$ 를 거듭 작용하면 언젠가 0 이 된다.
3. $\langle n\vert\hat{a}\hat{a}^\dagger\vert n\rangle$ 은?
4. 빈칸: 바닥 상태는 $\hat{a}\lvert0\rangle=(\quad)$ 으로 정의된다.

<details>
<summary>정답</summary>

1. $-\hbar\omega\,\hat{a}$ — $[\hat N,\hat{a}]=-\hat{a}$ 에 $\hbar\omega$ 를 곱한다.
2. X — 노름 제곱이 $n+1>0$ 이어서 위쪽 사다리는 끝이 없다.
3. $n+1$ — $\hat{a}\hat{a}^\dagger=\hat N+1$.
4. 0 (영벡터)

</details>

### ③ 고유 상태 만들기와 파동 함수

#### 계수 $\sqrt n$ 과 $\sqrt{n+1}$

$\hat{a}^\dagger\lvert n\rangle$ 은 $\lvert n+1\rangle$ 에 비례하고 노름 제곱이 $n+1$ 이다. 위상을 실수 양수로 고르는 약속에서

$$
\hat{a}^\dagger\lvert n\rangle=\sqrt{n+1}\,\lvert n+1\rangle,\qquad \hat{a}\lvert n\rangle=\sqrt n\,\lvert n-1\rangle
$$

이다. 첫 식을 바닥부터 되풀이하면 모든 상태를 바닥 상태 하나로 쓸 수 있다.

$$
\lvert n\rangle=\frac{(\hat{a}^\dagger)^n}{\sqrt{n!}}\lvert0\rangle
$$

서로 다른 $n$ 의 상태는 에르미트 연산자 $\hat N$ 의 다른 고유값에 속하므로 자동으로 직교한다. $\langle n'\vert n\rangle=\delta_{n'n}$.

#### 바닥 상태 — 1계 미분방정식 하나

$\hat{a}\lvert0\rangle=0$ 을 위치 표현으로 쓰면

$$
\begin{aligned}
&\frac{1}{\sqrt2}\left(\xi+\frac{d}{d\xi}\right)\psi_0=0\\
&\Rightarrow\;\frac{d\psi_0}{d\xi}=-\xi\psi_0
\;\Rightarrow\;\psi_0=Ce^{-\xi^2/2}
\end{aligned}
$$

1계 방정식이므로 해는 상수배를 빼고 하나뿐이다. 정규화 $\int\lvert\psi_0\rvert^2dx=C^2\sqrt\pi\,x_0=1$ 에서

$$
\psi_0(x)=\left(\frac{1}{\pi x_0^2}\right)^{1/4}e^{-x^2/2x_0^2}
$$

급수 풀이에서 '큰 $\xi$ 의 점근 꼴'로 떼어 냈던 가우스 함수가 여기서는 미분 한 번으로 나온다.

#### 들뜬 상태 — 올림 연산자가 에르미트 다항식을 만든다

$\psi_n=\dfrac{1}{\sqrt{n!}}\left[\dfrac{1}{\sqrt2}\left(\xi-\dfrac{d}{d\xi}\right)\right]^n\psi_0$ 이다. 다항식 $f$ 에 대해

$$
\left(\xi-\frac{d}{d\xi}\right)\left[f(\xi)e^{-\xi^2/2}\right]=\big(2\xi f-f'\big)e^{-\xi^2/2}
$$

이므로, $\xi-d/d\xi$ 는 가우스 인자를 그대로 두고 앞의 다항식만 $f\to2\xi f-f'$ 로 바꾼다. $f=1$ 에서 출발하면 $1\to2\xi\to4\xi^2-2\to8\xi^3-12\xi\to\cdots$ 로 에르미트 다항식이 차례로 나온다. 곧 점화식

$$
H_{n+1}(\xi)=2\xi H_n(\xi)-H_n'(\xi)
$$

이 올림 연산자의 작용 그 자체이다. 여기에 $H_n'=2nH_{n-1}$ (「1차원 퍼텐셜 문제」의 생성 함수에서 얻은 관계)를 넣으면 세 항 점화식 $H_{n+1}=2\xi H_n-2nH_{n-1}$ 이 된다. 앞의 인수 $2^{-n/2}/\sqrt{n!}$ 를 모으면

$$
\psi_n(x)=\frac{1}{\sqrt{2^nn!\,\sqrt\pi\,x_0}}\,H_n(\xi)\,e^{-\xi^2/2}
$$

로 급수 풀이의 결과와 정규화 상수까지 같다. $\hat{a}^\dagger$ 는 $\xi\to-\xi$ 에서 부호가 바뀌는(홀) 연산자이므로 한 번 작용할 때마다 반전성이 뒤집혀 $\psi_n$ 의 반전성은 $(-1)^n$ 이다.

<!-- 그림 요청: 올림 연산자로 만든 파동 함수. 가로축 ξ(−4.5~4.5). ψ₀, ψ₁, ψ₂, ψ₃ (ψₙ = Hₙ(ξ)e^(−ξ²/2)/√(2ⁿn!√π), x₀ = 1)을 각각 세로로 E/ħω = 0.5, 1.5, 2.5, 3.5 높이에 기준선을 두고 그린다(진폭은 0.8배로 줄여 겹치지 않게). 포물선 ξ²/2 를 회색으로 함께 그리고, 이웃한 그래프 사이에 "â† = (ξ − d/dξ)/√2" 화살표를 넣는다. 각 ψₙ 의 마디에 작은 점을 찍되 마디의 좌표 값은 적지 않는다(바로 아래 예제 3의 답). -->

<!-- 시뮬레이션 요청: 사다리 연산자 탐색기. 버튼 "â†"(올리기)와 "â"(내리기)로 n 을 0~15 사이에서 바꾸면 ψₙ(ξ)와 |ψₙ|², 마디 수, 반전성이 바뀐다. 아래에는 x̂ 의 행렬(가로·세로 0~10, 0이 아닌 원소 √n/√2 만 색칠한 띠 행렬)을 보여 주고, 현재 n 의 행에서 ⟨n±1|x̂|n⟩ 값을 강조한다. "⟨x²⟩ 경로 세기" 단추를 누르면 n 에서 출발해 n 으로 돌아오는 두 칸 경로(위·아래, 아래·위)와 그 가중치 (n+1)/2, n/2 를 사다리 그림 위에 보여 준다. 이미 있는 mj-harmonic-oscillator(준위·고전 분포·동위 원소)와 달리 연산자 작용과 행렬 원소에 초점을 둔다. -->

#### 예제 3 — 올림 연산자로 $\psi_3$ 만들기

$\psi_2\propto(4\xi^2-2)e^{-\xi^2/2}$ 에 $\xi-d/d\xi$ 를 작용해 $\psi_3$ 의 다항식 부분을 구하고, 마디의 위치를 $x_0$ 단위로 구하시오. 마디가 고전적 전환점 안에 있는지도 확인하시오.

**풀이** $f=4\xi^2-2$, $f'=8\xi$ 이므로 $2\xi f-f'=8\xi^3-4\xi-8\xi=8\xi^3-12\xi=H_3$. 마디는 $4\xi(2\xi^2-3)=0$ 에서 $\xi=0$, $\pm\sqrt{3/2}=\pm1.22$. $n=3$ 의 전환점은 $\tfrac12\xi^2=\tfrac72$ 에서 $\xi=\pm\sqrt7=\pm2.65$ 이므로 마디는 모두 전환점 안쪽에 있다.

**점검** $\psi_n$ 의 마디는 $n$ 개이고 모두 고전적으로 허용된 영역 안에 있다(「1차원 퍼텐셜 문제」의 마디 정리). 홀함수이므로 원점이 마디이다.

#### ✔ 바로 확인

1. $\hat{a}^\dagger\hat{a}^\dagger\lvert1\rangle$ 은?
2. $H_4=2\xi H_3-H_3'$ 를 계산하시오.
3. (O/X) $\hat{a}\lvert0\rangle=0$ 의 정규화되는 해는 상수배를 빼고 하나뿐이다.

<details>
<summary>정답</summary>

1. $\sqrt2\sqrt3\,\lvert3\rangle=\sqrt6\,\lvert3\rangle$
2. $2\xi(8\xi^3-12\xi)-(24\xi^2-12)=16\xi^4-48\xi^2+12$
3. O — 1계 선형 미분방정식이다. 그래서 1차원 진동자의 준위는 축퇴가 없다.

</details>

### ④ 행렬 원소 계산 — 적분 대신 경로 세기

#### $\hat x$ 와 $\hat p$ 의 행렬

$\hat x=(x_0/\sqrt2)(\hat{a}+\hat{a}^\dagger)$ 에 ③의 계수를 넣으면 행렬 원소가 바로 나온다.

$$
\begin{aligned}
\langle n'\vert\hat x\vert n\rangle&=\frac{x_0}{\sqrt2}\Big(\sqrt n\,\delta_{n',n-1}+\sqrt{n+1}\,\delta_{n',n+1}\Big)\\
\langle n'\vert\hat p\vert n\rangle&=\frac{i\hbar}{\sqrt2\,x_0}\Big(\sqrt{n+1}\,\delta_{n',n+1}-\sqrt n\,\delta_{n',n-1}\Big)
\end{aligned}
$$

수 상태 기저에서 $\hat x$ 는 대각선 바로 위아래에만 원소가 있는 띠 행렬이다.

$$
\hat x\doteq\frac{x_0}{\sqrt2}\begin{pmatrix}0&1&0&0&\cdots\\1&0&\sqrt2&0&\cdots\\0&\sqrt2&0&\sqrt3&\cdots\\0&0&\sqrt3&0&\cdots\\\vdots&&&&\ddots\end{pmatrix}
$$

$\hat x$ 는 $n$ 을 정확히 한 칸만 바꾼다. 이것이 선택 규칙 $\Delta n=\pm1$ 의 뿌리이다(⑩).

#### $\langle x^2\rangle$ 과 $\langle p^2\rangle$

$\hat{a}\hat{a}^\dagger=\hat N+1$ 을 쓰면

$$
\begin{aligned}
\hat x^2&=\frac{x_0^2}{2}\left(\hat{a}^2+\hat{a}^{\dagger2}+2\hat N+1\right)\\
\hat p^2&=-\frac{\hbar^2}{2x_0^2}\left(\hat{a}^2+\hat{a}^{\dagger2}-2\hat N-1\right)
\end{aligned}
$$

$\hat{a}^2$, $\hat{a}^{\dagger2}$ 는 $n$ 을 두 칸 바꾸므로 대각 원소에 기여하지 않는다. 따라서

$$
\begin{gathered}
\langle x^2\rangle_n=\left(n+\tfrac12\right)x_0^2,\qquad \langle p^2\rangle_n=\left(n+\tfrac12\right)\frac{\hbar^2}{x_0^2}\\
\langle x\rangle_n=\langle p\rangle_n=0
\end{gathered}
$$

준비 운동 Q1의 가우스 적분이 한 줄로 끝났다. 여기서 세 가지를 읽는다.

1. **불확정성 곱**: $\sigma_x\sigma_p=(n+\tfrac12)\hbar$. 바닥 상태만 하한 $\hbar/2$ 를 정확히 채우는 최소 불확정성 상태이다(「양자역학의 형식 체계」의 등호 조건).
2. **비리얼 관계**: $\langle T\rangle=\langle p^2\rangle/2m=\tfrac12\hbar\omega(n+\tfrac12)$ ($\hbar^2/mx_0^2=\hbar\omega$), $\langle V\rangle=\tfrac12m\omega^2\langle x^2\rangle=\tfrac12\hbar\omega(n+\tfrac12)$. 운동 에너지와 퍼텐셜 에너지가 정확히 반씩이다. 일반 증명은 정상 상태에서 $d\langle\hat x\hat p\rangle/dt=\langle[\hat x\hat p,\hat H]\rangle/i\hbar=2\langle T\rangle-\langle xV'\rangle=0$ 이고, $xV'=2V$ 이므로 $\langle T\rangle=\langle V\rangle$.
3. **크기**: 들뜬 상태일수록 위치와 운동량의 퍼짐이 $\sqrt{n+\frac12}$ 로 함께 커진다.

#### 경로 세기 — 높은 거듭제곱

$\langle n\vert\hat x^k\vert n\rangle$ 은 $(\hat{a}+\hat{a}^\dagger)^k$ 를 펼친 $2^k$ 항 가운데, 사다리를 $k$ 걸음 오르내려 $n$ 으로 돌아오는 경로만 남긴 합이다. 올라가는 걸음 $m\to m+1$ 은 $\sqrt{m+1}$, 내려가는 걸음 $m\to m-1$ 은 $\sqrt m$ 을 곱한다. 예를 들어 바닥 상태의 $\langle x^4\rangle$ 에서 0으로 돌아오는 4걸음 경로는 '위위아래아래'($1\cdot\sqrt2\cdot\sqrt2\cdot1=2$)와 '위아래위아래'($1$) 두 가지뿐이어서

$$
\langle0\vert\hat x^4\vert0\rangle=\frac{x_0^4}{4}(2+1)=\frac34x_0^4
$$

이다. 일반적으로 경로 여섯 가지를 모두 세면 $\langle n\vert\hat x^4\vert n\rangle=\dfrac{x_0^4}{4}(6n^2+6n+3)$ 이다.

<!-- 그림 요청: ⟨0|x⁴|0⟩ 의 경로 세기. 세로축 n(0~2), 가로축 걸음 수(0~4)의 격자에서 0 → 1 → 2 → 1 → 0 경로(가중치 1·√2·√2·1 = 2)와 0 → 1 → 0 → 1 → 0 경로(가중치 1)를 두 색 꺾은선으로 그리고 각 선분에 √ 계수를 적는다. 아래에 "합 3 → ⟨x⁴⟩ = 3x₀⁴/4" 라고 쓴다. -->

#### 예제 4 — 양자 분포가 고전 분포에 다가가는 모습

(1) $n=3$ 상태에서 $\sigma_x$, $\sigma_p$, $\sigma_x\sigma_p$ 를 구하시오. (2) 첨도를 재는 비 $K=\langle x^4\rangle/\langle x^2\rangle^2$ 를 $n=0$, $n=3$ 에서 구하고, 진폭 $A$ 인 고전 진동자의 시간 평균값 $\langle x^4\rangle/\langle x^2\rangle^2$ 과 비교하시오.

**풀이**
(1) $\sigma_x=\sqrt{3.5}\,x_0=1.87x_0$, $\sigma_p=1.87\hbar/x_0$, $\sigma_x\sigma_p=3.5\hbar$ (하한의 7배).
(2) $n=0$: $K=(3/4)/(1/2)^2=3$ (가우스 분포의 값). $n=3$: $\langle x^4\rangle=\tfrac14(54+18+3)x_0^4=18.75x_0^4$, $\langle x^2\rangle=3.5x_0^2$, $K=18.75/12.25=1.53$. 고전: $x=A\cos\omega t$ 에서 $\langle\cos^4\rangle=3/8$, $\langle\cos^2\rangle=1/2$ 이므로 $K=(3/8)/(1/4)=1.5$.

**의미** 바닥 상태는 가운데가 뾰족한 가우스 분포(꼬리가 길어 $K=3$)이지만, $n=3$ 만 되어도 전환점 쪽에 몰린 고전 분포의 값 1.5 에 거의 닿는다. 대응 원리를 적분 하나 없이 숫자로 확인한 셈이다. 비조화 항 $\lambda x^4$ 의 기댓값 $\lambda\langle x^4\rangle$ 이 에너지의 1차 보정이 된다는 것은 「시간 무관 섭동 이론」에서 보인다.

#### ✔ 바로 확인

1. $\langle2\vert\hat x\vert3\rangle$ 과 $\langle1\vert\hat p\vert0\rangle$ 을 구하시오.
2. (O/X) 모든 정상 상태 $\lvert n\rangle$ 은 최소 불확정성 상태이다.
3. $n=2$ 에서 $\langle V\rangle$ 은 $\hbar\omega$ 의 몇 배인가?
4. $\langle0\vert\hat x^3\vert0\rangle$ 은? 경로로 설명하시오.

<details>
<summary>정답</summary>

1. $\sqrt3\,x_0/\sqrt2=1.22x_0$, $i\hbar/(\sqrt2x_0)$
2. X — $\sigma_x\sigma_p=(n+\tfrac12)\hbar$ 이므로 바닥 상태만 그렇다.
3. $5/4$ 배 — $\tfrac12\hbar\omega(2+\tfrac12)$.
4. 0 — 홀수 걸음으로는 출발한 칸으로 돌아올 수 없다.

</details>

### ⑤ 시간 변화 — 하이젠베르크 묘사와 중첩 상태

#### 사다리 연산자의 운동 방정식

「양자역학의 형식 체계」의 하이젠베르크 묘사에서 연산자는 $d\hat A/dt=(i/\hbar)[\hat H,\hat A]$ 를 따른다. ②의 교환자 $[\hat H,\hat{a}]=-\hbar\omega\hat{a}$ 를 넣으면

$$
\begin{gathered}
\frac{d\hat{a}}{dt}=-i\omega\,\hat{a}\;\Rightarrow\;\hat{a}(t)=\hat{a}\,e^{-i\omega t}\\
\hat{a}^\dagger(t)=\hat{a}^\dagger e^{i\omega t}
\end{gathered}
$$

연산자 방정식이 수의 방정식처럼 한 줄에 풀린다. $\hat x$, $\hat p$ 로 되돌리면

$$
\begin{aligned}
\hat x(t)&=\hat x(0)\cos\omega t+\frac{\hat p(0)}{m\omega}\sin\omega t\\
\hat p(t)&=\hat p(0)\cos\omega t-m\omega\,\hat x(0)\sin\omega t
\end{aligned}
$$

고전역학 「진동」의 해와 글자 하나 다르지 않다. 어떤 상태에서 기댓값을 취해도

$$
\langle x\rangle(t)=\langle x\rangle_0\cos\omega t+\frac{\langle p\rangle_0}{m\omega}\sin\omega t
$$

이므로 **조화 진동자에서는 어떤 파동 묶음이든 중심이 정확히 고전 궤도를 따른다.** 「파동 함수와 슈뢰딩거 방정식」의 에렌페스트 정리에서 힘이 $x$ 의 1차 함수일 때만 그렇다고 했던 바로 그 경우이다. 분산도 $\sigma_x^2(t)=\langle\hat x(t)^2\rangle-\langle x\rangle^2$ 에 위 식을 넣으면 $\cos^2$, $\sin^2$, $\sin2\omega t$ 의 조합으로 주기 $\pi/\omega$ 마다 되돌아온다. 자유 입자처럼 끝없이 퍼지는 일은 없다. 모든 $E_n$ 이 $\tfrac12\hbar\omega$ 에 $\hbar\omega$ 의 정수배를 더한 값이어서, 주기 $2\pi/\omega$ 가 지나면 어떤 상태든 전체 위상 $e^{-i\pi}$ 만 빼고 처음으로 돌아온다.

#### 예제 5 — 두 수 상태의 중첩

덫 속 $\mathrm{^{40}Ca^+}$ 이온(예제 1, $x_0=15.9\ \mathrm{nm}$)을 $\lvert\Psi(0)\rangle=(\lvert0\rangle+\lvert1\rangle)/\sqrt2$ 로 준비했다. $\langle x\rangle(t)$ 와 $\sigma_x(t)$ 를 구하시오.

**풀이** $\langle\hat{a}\rangle_0=\tfrac12\langle0\vert\hat{a}\vert1\rangle=\tfrac12$ 이므로 $\langle\hat{a}\rangle(t)=\tfrac12e^{-i\omega t}$.
$\langle x\rangle=\dfrac{x_0}{\sqrt2}\cdot2\,\mathrm{Re}\langle\hat{a}\rangle=\dfrac{x_0}{\sqrt2}\cos\omega t$, 진폭 $11.2\ \mathrm{nm}$.
$\langle x^2\rangle=\dfrac{x_0^2}{2}\big(2\,\mathrm{Re}\langle\hat{a}^2\rangle+2\langle N\rangle+1\big)=\dfrac{x_0^2}{2}(0+1+1)=x_0^2$ ($\hat{a}^2$ 은 두 칸을 바꾸므로 0).
$\sigma_x^2=x_0^2\left(1-\tfrac12\cos^2\omega t\right)$: 양 끝($\cos=\pm1$)에서 $\sigma_x=x_0/\sqrt2=11.2\ \mathrm{nm}$, 가운데를 지날 때 $\sigma_x=x_0=15.9\ \mathrm{nm}$.

**의미** 정상 상태 둘을 섞으면 확률 분포가 진동수 $\omega$ 로 왕복한다(「파동 함수와 슈뢰딩거 방정식」의 출렁이는 확률). 그러나 폭이 시간에 따라 바뀌고 진폭이 $x_0$ 보다 작아 '고전 입자'라 부르기는 어렵다. 폭을 바꾸지 않으면서 큰 진폭으로 왕복하는 상태를 찾는 것이 ⑥의 과제이다.

<!-- 그림 요청: (|0⟩+|1⟩)/√2 상태의 시간 변화. 가로축 ξ(−4~4), |Ψ(ξ,t)|² = ½[ψ₀² + ψ₁² + 2ψ₀ψ₁cos ωt] 를 ωt = 0, π/2, π 세 시각에 세 색으로 겹쳐 그린다(ψ₀ = π^(−1/4)e^(−ξ²/2), ψ₁ = √2 π^(−1/4) ξ e^(−ξ²/2)). 각 곡선의 중심 ⟨ξ⟩ = 0.71, 0, −0.71 에 같은 색 세로 점선. -->

#### ✔ 바로 확인

1. 하이젠베르크 묘사에서 $\hat{a}^\dagger(t)$ 는?
2. (O/X) 조화 진동자에서 $\langle x\rangle(t)$ 가 고전 궤도를 따르는 것은 특별한 처음 상태에서만이다.
3. $\lvert\Psi(0)\rangle=\lvert2\rangle$ 이면 $\langle x\rangle(t)$ 는?

<details>
<summary>정답</summary>

1. $\hat{a}^\dagger e^{i\omega t}$
2. X — 연산자 $\hat x(t)$ 자체가 고전 해의 꼴이어서 모든 상태에서 그렇다.
3. 언제나 0 — 정상 상태이고 $\langle2\vert\hat x\vert2\rangle=0$ 이다.

</details>

### ⑥ 결맞는 상태 Ⅰ — 내림 연산자의 고유 상태

#### 정의와 수 상태 전개

⑤에서 $\langle\hat{a}\rangle(t)=\langle\hat{a}\rangle_0e^{-i\omega t}$ 이고 $\langle x\rangle\propto\mathrm{Re}\langle\hat{a}\rangle$ 이었다. 진폭을 크게 하려면 $\lvert\langle\hat{a}\rangle\rvert$ 이 커야 하고, 폭을 작게 유지하려면 상태가 $\hat{a}$ 를 작용해도 '모양이 그대로'여야 한다. 그래서 다음 상태를 정의한다.

> [!IMPORTANT]
> **결맞는 상태(coherent state)**
> $$
> \hat{a}\lvert\alpha\rangle=\alpha\lvert\alpha\rangle,\qquad
> \lvert\alpha\rangle=e^{-\lvert\alpha\rvert^2/2}\sum_{n=0}^{\infty}\frac{\alpha^n}{\sqrt{n!}}\lvert n\rangle
> $$

$\hat{a}$ 는 에르미트가 아니므로 고유값 $\alpha$ 는 어떤 복소수든 될 수 있다. 전개 계수 $c_n=\langle n\vert\alpha\rangle$ 은 $\langle n\vert\hat{a}\vert\alpha\rangle$ 을 두 가지로 계산해 얻는다. $\hat{a}$ 를 왼쪽 브라에 넘기면 $\langle n\vert\hat{a}=\sqrt{n+1}\langle n+1\vert$ 이므로

$$
\sqrt{n+1}\,c_{n+1}=\alpha\,c_n\;\Rightarrow\;c_n=\frac{\alpha^n}{\sqrt{n!}}c_0
$$

정규화 $\sum\lvert c_n\rvert^2=\lvert c_0\rvert^2e^{\lvert\alpha\rvert^2}=1$ 에서 $c_0=e^{-\lvert\alpha\rvert^2/2}$ 이다. $\alpha=0$ 이면 바닥 상태이다.

#### 수 분포는 푸아송

$$
\begin{gathered}
P(n)=\lvert c_n\rvert^2=e^{-\lvert\alpha\rvert^2}\frac{\lvert\alpha\rvert^{2n}}{n!}\\
\langle n\rangle=\lvert\alpha\rvert^2,\qquad \sigma_n=\lvert\alpha\rvert
\end{gathered}
$$

디딤돌 4의 푸아송 분포이다. $\langle n\rangle$ 은 계산 없이도 나온다. $\langle\alpha\vert\hat{a}^\dagger\hat{a}\vert\alpha\rangle=(\hat{a}\lvert\alpha\rangle)^\dagger(\hat{a}\lvert\alpha\rangle)=\lvert\alpha\rvert^2$. 에너지는 $\langle H\rangle=\hbar\omega(\lvert\alpha\rvert^2+\tfrac12)$ 이고 그 퍼짐은 $\sigma_E=\hbar\omega\lvert\alpha\rvert$ 이므로 상대 퍼짐 $\sigma_E/\langle H\rangle\approx1/\lvert\alpha\rvert$ 은 진폭이 클수록 작아진다. 결맞는 상태는 에너지 고유 상태가 아니다.

#### 최소 불확정성

$\langle\alpha\vert\hat{a}^\dagger=\alpha^*\langle\alpha\vert$ 를 함께 쓰면 모든 기댓값이 $\alpha$, $\alpha^*$ 의 다항식이 된다. 정규 순서($\hat{a}^\dagger$ 를 왼쪽으로)로 바꾼 뒤 $\hat{a}\to\alpha$, $\hat{a}^\dagger\to\alpha^*$ 로 바꾸면 된다.

$$
\begin{aligned}
\langle x\rangle&=\sqrt2\,x_0\,\mathrm{Re}\,\alpha,\qquad \langle p\rangle=\sqrt2\,\frac{\hbar}{x_0}\,\mathrm{Im}\,\alpha\\
\langle x^2\rangle&=\frac{x_0^2}{2}\left(\alpha^2+\alpha^{*2}+2\lvert\alpha\rvert^2+1\right)\\
&=\langle x\rangle^2+\frac{x_0^2}{2}
\end{aligned}
$$

따라서 $\sigma_x=x_0/\sqrt2$, 같은 계산으로 $\sigma_p=\hbar/(\sqrt2x_0)$, 곧 $\sigma_x\sigma_p=\hbar/2$ 이다. 결맞는 상태는 **바닥 상태와 똑같은 폭을 가진 채 중심만 $(\langle x\rangle,\langle p\rangle)$ 로 옮겨 놓은 최소 불확정성 상태**이다.

> [!TIP]
> 💡 **요령** — 결맞는 상태끼리는 직교하지 않는다. 위의 전개로 계산하면 $\lvert\langle\beta\vert\alpha\rangle\rvert^2=e^{-\lvert\alpha-\beta\rvert^2}$ 이다. 위상 공간에서 두 원판이 겹치는 정도라고 읽으면 된다. 중심이 $\lvert\alpha-\beta\rvert\gg1$ 만큼 떨어지면 사실상 직교한다.

#### 예제 6 — 평균 4인 결맞는 상태

$\alpha=2$ 인 결맞는 상태에서 (1) $P(n)$ 을 $n=0\sim7$ 에 대해 구하고, (2) $\langle H\rangle$, $\sigma_E$, (3) $\langle x\rangle$, $\langle p\rangle$, $\sigma_x$ 를 $x_0$, $\hbar/x_0$ 단위로 구하시오.

**풀이**
(1) $P(n)=e^{-4}4^n/n!$:

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $P(n)$ | 0.018 | 0.073 | 0.147 | 0.195 | 0.195 | 0.156 | 0.104 | 0.060 |

(2) $\langle H\rangle=4.5\hbar\omega$, $\sigma_E=2\hbar\omega$.
(3) $\langle x\rangle=2\sqrt2\,x_0=2.83x_0$, $\langle p\rangle=0$, $\sigma_x=0.707x_0$.

**점검** 확률의 합은 $n\le7$ 까지 0.949, 나머지 5 % 는 $n\ge8$ 에 있다. $n=3$ 과 $n=4$ 의 확률이 같은 것은 $P(4)/P(3)=\lvert\alpha\rvert^2/4=1$ 이기 때문이다.

<!-- 그림 요청: 수 상태 분포 비교. 가로축 n(0~12), 세로축 P(n)(0~0.25). 평균 4인 푸아송 분포 P(n) = e^(−4)4ⁿ/n! (결맞는 상태, 파란 막대)와 평균 4인 열적 분포 P(n) = (1/5)(4/5)ⁿ (주황 막대)를 나란히 그린다. 범례 "결맞는 상태 σₙ = 2", "열적 상태 σₙ = √20 ≈ 4.5". -->

#### ✔ 바로 확인

1. $\alpha=3i$ 인 결맞는 상태의 $\langle n\rangle$ 과 $\langle x\rangle$ 은?
2. (O/X) 결맞는 상태 $\lvert\alpha\rangle$ ($\alpha\ne0$)은 에너지 고유 상태이다.
3. 결맞는 상태의 $\sigma_x\sigma_p$ 는?

<details>
<summary>정답</summary>

1. 9, 0 — $\langle x\rangle\propto\mathrm{Re}\,\alpha=0$ (대신 $\langle p\rangle=3\sqrt2\,\hbar/x_0$)
2. X — 여러 $\lvert n\rangle$ 의 중첩이며 에너지가 $\hbar\omega\lvert\alpha\rvert$ 만큼 퍼져 있다.
3. $\hbar/2$ (최소)

</details>

### ⑦ 결맞는 상태 Ⅱ — 퍼지지 않는 묶음과 고전 진동

#### 시간 변화

각 성분에 $e^{-iE_nt/\hbar}=e^{-i\omega t/2}e^{-in\omega t}$ 를 곱하면 $\alpha^n$ 이 $(\alpha e^{-i\omega t})^n$ 으로 바뀔 뿐이다.

$$
\lvert\Psi(t)\rangle=e^{-i\omega t/2}\,\big\lvert\alpha e^{-i\omega t}\big\rangle
$$

**결맞는 상태는 시간이 지나도 결맞는 상태이다.** 복소수 $\alpha$ 가 복소 평면에서 시계 방향으로 각속도 $\omega$ 로 돌 뿐이고, 폭 $x_0/\sqrt2$ 는 변하지 않는다. $\alpha=\lvert\alpha\rvert e^{i\phi_0}$ 로 쓰면

$$
\begin{aligned}
\langle x\rangle(t)&=\sqrt2\,x_0\lvert\alpha\rvert\cos(\omega t-\phi_0)\\
\langle p\rangle(t)&=-m\omega\sqrt2\,x_0\lvert\alpha\rvert\sin(\omega t-\phi_0)
\end{aligned}
$$

#### 고전 진동자와의 대응

고전역학 「진동」의 진폭 $A$ 와 복소 진폭 $\tilde A$ ($x=\mathrm{Re}[\tilde Ae^{i\omega t}]$)와 비교하면

$$
\begin{gathered}
A=\sqrt2\,x_0\lvert\alpha\rvert,\qquad \tilde A=\sqrt2\,x_0\,\alpha^*\\
\tfrac12m\omega^2A^2=\hbar\omega\lvert\alpha\rvert^2
\end{gathered}
$$

이다. 고전 에너지는 $\langle H\rangle$ 에서 영점 에너지를 뺀 것과 같다. 위상 공간 $(x,p)$ 에서 결맞는 상태는 고전 타원 위를 시계 방향으로 도는 '불확정성 원판'이다. 원판의 크기($\sigma_x\sigma_p=\hbar/2$)는 타원의 크기와 무관하므로, 에너지가 커질수록 원판은 상대적으로 점이 되고 상태는 고전 궤도와 구별할 수 없어진다.

#### 파동 함수

$\hat{a}\lvert\alpha\rangle=\alpha\lvert\alpha\rangle$ 을 위치 표현으로 쓰면 $(\xi+d/d\xi)\psi=\sqrt2\alpha\psi$ 이고, $\alpha=a+ib$ 로 두어 풀면

$$
\begin{aligned}
\psi_\alpha(\xi)&=Ce^{-\xi^2/2+\sqrt2\alpha\xi}\\
&=C'\exp\!\left[-\frac{(\xi-\sqrt2a)^2}{2}+i\sqrt2\,b\,\xi\right]
\end{aligned}
$$

중심 $\xi_c=\sqrt2a$ 에 놓인 바닥 상태 폭의 가우스 묶음에, 운동량 $\sqrt2b\,\hbar/x_0$ 를 주는 평면파 인자가 곱해진 꼴이다. 결맞는 상태는 바닥 상태를 위상 공간에서 평행 이동한 것이며, 이 이동을 하는 유니터리 연산자가 **변위 연산자** $\hat D(\alpha)=\exp(\alpha\hat{a}^\dagger-\alpha^*\hat{a})$, $\lvert\alpha\rangle=\hat D(\alpha)\lvert0\rangle$ 이다. ⑨에서 전기장이 바로 이 이동을 일으킨다.

<!-- 그림 요청: 결맞는 상태의 왕복. 위 칸: 가로축 ξ(−5~5), 포물선 ξ²/2 위에 α = 2 인 결맞는 상태의 |ψ|² = π^(−1/2) exp[−(ξ − 2√2 cos ωt)²] 를 ωt = 0, π/2, π, 3π/2 네 시각에 그린다(중심 2.83, 0, −2.83, 0; 모양은 모두 같다). 아래 칸: 위상 공간(가로 ⟨ξ⟩, 세로 ⟨p⟩x₀/ħ, 범위 −4~4)에 반지름 2.83 인 원 궤도와, 그 위 네 시각의 위치에 반지름 0.71 인 불확정성 원판, 시계 방향 화살표. -->

<!-- 시뮬레이션 요청: 결맞는 상태와 중첩 상태의 시간 변화. 모드 ① 결맞는 상태: |α|(0~4)와 위상을 바꾸면 포물선 퍼텐셜 속 |Ψ(x,t)|² 가 모양을 유지하며 왕복하고, 옆 칸에 위상 공간의 불확정성 원판이 원을 돈다. 아래 막대그래프에 수 상태 분포 P(n)(푸아송)과 평균 |α|². 모드 ② 수 상태의 임의 중첩: c₀~c₄ 의 크기를 슬라이더로 정하면 같은 그림에서 폭이 바뀌며 출렁이는 모습과 ⟨x⟩(t)(고전 궤도와 비교)를 보여 준다. 모드 ③ "질량 키우기": m 을 10의 거듭제곱으로 늘리면 같은 진폭에서 원판이 궤도에 비해 점점 작아진다. -->

#### 예제 7 — 용수철에 매단 물체는 얼마나 '결맞는' 상태인가

고전역학 「진동」의 예제 1(질량 $0.200\ \mathrm{kg}$, $\omega=20.0\ \mathrm{rad/s}$, 진폭 $A=0.0500\ \mathrm{m}$, $E=0.100\ \mathrm{J}$)의 물체를 결맞는 상태로 본다. $\langle n\rangle$, $\lvert\alpha\rvert$, $\sigma_x$, $\sigma_x/A$, $\sigma_E/E$ 를 구하시오.

**풀이**
$\langle n\rangle\approx E/\hbar\omega=0.100/(1.055\times10^{-34}\times20.0)=4.74\times10^{31}$, $\lvert\alpha\rvert=6.88\times10^{15}$.
$x_0=\sqrt{\hbar/m\omega}=\sqrt{1.055\times10^{-34}/4.00}=5.14\times10^{-18}\ \mathrm{m}$, $\sigma_x=x_0/\sqrt2=3.63\times10^{-18}\ \mathrm{m}$.
$\sigma_x/A=7.3\times10^{-17}$, $\sigma_E/E\approx1/\lvert\alpha\rvert=1.5\times10^{-16}$.
**점검** $A=\sqrt2x_0\lvert\alpha\rvert=\sqrt2\times5.14\times10^{-18}\times6.88\times10^{15}=0.0500\ \mathrm{m}$ 로 맞는다.

**의미** 위치의 양자 퍼짐은 양성자 크기(약 $10^{-15}\ \mathrm{m}$)보다 수백 배 작다. 거시 진동자에서 양자 효과가 보이지 않는 것은 양자역학이 틀려서가 아니라, 결맞는 상태의 원판이 궤도에 비해 $10^{-16}$ 배로 작기 때문이다. 실제 물체는 주위와의 상호작용 때문에 결맞는 상태보다 훨씬 '열적인' 혼합 상태에 있다(「산란 이론과 양자역학의 기초 문제」의 결어긋남).

#### ✔ 바로 확인

1. $t=0$ 에 $\alpha=2$ 이면 반 주기 뒤의 $\alpha$ 는?
2. (O/X) 결맞는 상태의 파동 묶음은 시간이 지나면 자유 입자처럼 퍼진다.
3. 고전 진폭 $A$ 와 $\lvert\alpha\rvert$ 의 관계를 쓰시오.

<details>
<summary>정답</summary>

1. $-2$ — $\alpha e^{-i\pi}$.
2. X — 늘 결맞는 상태이고 폭 $x_0/\sqrt2$ 가 그대로이다.
3. $A=\sqrt2\,x_0\lvert\alpha\rvert$

</details>

### ⑧ 2·3차원 등방 진동자와 축퇴

#### 방향마다 하나씩 사다리

3차원 등방 진동자 $V=\tfrac12m\omega^2(x^2+y^2+z^2)$ 의 해밀토니안은 세 방향의 합이다. 방향마다 사다리 연산자 $\hat{a}_x,\hat{a}_y,\hat{a}_z$ 를 만들면, 다른 방향의 $\hat x$ 와 $\hat p$ 는 교환하므로

$$
[\hat{a}_i,\hat{a}_j^\dagger]=\delta_{ij},\qquad
\hat H=\hbar\omega\left(\hat N_x+\hat N_y+\hat N_z+\tfrac32\right)
$$

세 수 연산자는 서로 교환하므로 공통 고유 상태 $\lvert n_x,n_y,n_z\rangle$ 을 가지며

$$
E=\left(N+\tfrac32\right)\hbar\omega,\qquad N=n_x+n_y+n_z
$$

이다. 파동 함수는 곱 $\psi_{n_x}(x)\psi_{n_y}(y)\psi_{n_z}(z)$ 이고, 바닥 상태 $\propto e^{-r^2/2x_0^2}$ 은 구대칭이다.

#### 축퇴도 세기

같은 $N$ 을 음이 아닌 정수 셋의 합으로 쓰는 방법의 수가 축퇴도이다. $N$ 개의 공을 칸막이 2개로 세 칸에 나누는 방법의 수와 같으므로

$$
g_N^{(3)}=\binom{N+2}{2}=\frac{(N+1)(N+2)}{2},\qquad g_N^{(2)}=N+1
$$

(2차원은 칸막이 하나). 3차원에서 $N=0,1,2,3,4$ 에 대해 $1,3,6,10,15$ 이다.

이 축퇴는 구대칭만으로 설명되는 것보다 크다. 같은 $N$ 의 상태를 각운동량으로 다시 분류하면 $l=N,N-2,\dots$ (1 또는 0까지)가 함께 들어 있다. 예컨대 $N=2$ 의 6개는 $l=2$ (5개)와 $l=0$ (1개)이다. 이 분류는 「각운동량」과 「3차원 문제와 수소 원자」에서 다시 만난다.

**비등방 진동자** $\omega_x\ne\omega_y$ 이면 $E=(n_x+\tfrac12)\hbar\omega_x+(n_y+\tfrac12)\hbar\omega_y$ 로 축퇴가 대개 풀린다. 진동수 비가 유리수일 때만 서로 다른 $(n_x,n_y)$ 가 우연히 같은 에너지를 가진다. 고전역학 「진동」에서 진동수 비가 유리수일 때만 리사주 도형이 닫혔던 것과 짝을 이루는 사실이다.

<!-- 그림 요청: 3차원 등방 진동자의 준위 도식. 세로축 E/ħω(0~6). 준위 N = 0~4 (E/ħω = 1.5, 2.5, 3.5, 4.5, 5.5)를 가로선으로, 오른쪽에 축퇴도 1, 3, 6, 10, 15 를 적고, 왼쪽에 각 준위에 든 각운동량 l 값(N = 0: l = 0, N = 1: l = 1, N = 2: l = 2, 0, N = 3: l = 3, 1, N = 4: l = 4, 2, 0)을 적는다. 핵자 수용 인원과 누적 수(바로 아래 예제 8의 답)는 적지 않는다. -->

#### 예제 8 — 원자핵의 마법수

원자핵 속 핵자가 3차원 등방 진동자 퍼텐셜 속을 독립적으로 움직인다고 하자(핵자는 스핀 1/2 이어서 한 공간 상태에 2개까지 들어간다). 준위 $N=0,1,2,3,4$ 가 꽉 차는 핵자 수를 구하고, 실제 마법수 2, 8, 20, 28, 50, 82, 126 과 비교하시오.

**풀이** 각 준위의 수용 인원 $2g_N=2,6,12,20,30$, 누적 $2,8,20,40,70$.
**의미** 2, 8, 20 은 실제 마법수(특히 안정한 핵의 양성자 수·중성자 수)와 맞는다. 그러나 그 위는 40, 70 이 나와 28, 50 과 어긋난다. 이를 고친 것이 스핀–궤도 결합을 더한 껍질 모형이다(「핵 구조 모형」). 단순한 진동자 모형이 가벼운 핵의 껍질 구조를 맞힌다는 것은 핵 속 평균 퍼텐셜의 바닥이 포물선에 가깝다는 뜻이다.

#### ✔ 바로 확인

1. 3차원 등방 진동자의 $E=\tfrac{11}{2}\hbar\omega$ 준위의 축퇴도는?
2. 2차원 등방 진동자에서 $N=3$ 인 상태 $(n_x,n_y)$ 를 모두 쓰시오.
3. (O/X) $\omega_y=\sqrt2\,\omega_x$ 인 2차원 진동자에는 우연 축퇴가 있다.

<details>
<summary>정답</summary>

1. 15 — $N=4$, $5\times6/2$.
2. (3,0), (2,1), (1,2), (0,3) — 4개
3. X — $n_x+\sqrt2n_y$ 가 같아지려면 $\sqrt2$ 가 유리수여야 한다.

</details>

### ⑨ 균일한 전기장 속의 진동자

#### 정확한 풀이 — 퍼텐셜의 평행 이동

전하 $q$ 인 진동자에 $x$ 방향의 균일한 전기장을 걸자. 이 단원에서는 전기장의 세기를 $\mathcal{E}$ 로 써서 에너지 $E$ 와 구별한다(전자기학의 기전력 $\mathcal{E}$ 와는 다른 양이다). 전기적 퍼텐셜 에너지 $-q\mathcal{E}x$ 를 더하고 완전제곱을 만들면

$$
\begin{aligned}
V(x)&=\tfrac12m\omega^2x^2-q\mathcal{E}x\\
&=\tfrac12m\omega^2(x-d)^2-\frac{q^2\mathcal{E}^2}{2m\omega^2}\\
d&=\frac{q\mathcal{E}}{m\omega^2}
\end{aligned}
$$

포물선이 $d$ 만큼 옆으로, $q^2\mathcal{E}^2/2m\omega^2$ 만큼 아래로 옮겨졌을 뿐 모양은 같다. 따라서 고유 함수는 $\psi_n(x-d)$, 준위는

$$
E_n=\left(n+\tfrac12\right)\hbar\omega-\frac{q^2\mathcal{E}^2}{2m\omega^2}
$$

이다. 모든 준위가 같은 양만큼 내려가므로 전이 진동수는 바뀌지 않는다.

**사다리 연산자로.** $-q\mathcal{E}\hat x=-\hbar\omega\lambda(\hat{a}+\hat{a}^\dagger)$, $\lambda=q\mathcal{E}x_0/(\sqrt2\hbar\omega)$ 로 쓰고 $\hat b=\hat{a}-\lambda$ 를 정의하면 $[\hat b,\hat b^\dagger]=1$ 이고

$$
\hat H=\hbar\omega\left(\hat b^\dagger\hat b+\tfrac12\right)-\hbar\omega\lambda^2
$$

이다. ②의 논증을 $\hat b$ 에 그대로 쓰면 같은 결과가 나온다($\hbar\omega\lambda^2=q^2\mathcal{E}^2/2m\omega^2$, $d=\sqrt2x_0\lambda$). 사다리 연산자를 수만큼 옮기는 것이 퍼텐셜을 평행 이동하는 것이다.

#### 유도 쌍극자와 편극률

바닥 상태의 평균 위치는 $d$ 이므로 유도 쌍극자 모멘트는 $p_\text{유도}=qd=(q^2/m\omega^2)\mathcal{E}$ 이다. 비례 계수가 **편극률** $\alpha_\text{pol}=q^2/m\omega^2$ 이다(결맞는 상태의 $\alpha$ 와 다른 양). 에너지 이동은 $-\tfrac12\alpha_\text{pol}\mathcal{E}^2$ 로, 쌍극자 에너지 $-p\mathcal{E}$ 의 절반이다. 나머지 절반은 늘어난 '용수철'에 저장되었다. 전자를 진동자에 묶어 원자를 흉내 내는 로런츠 모형에서 $\hbar\omega=10\ \mathrm{eV}$ 로 두면 $\alpha_\text{pol}/4\pi\varepsilon_0=e^2/(4\pi\varepsilon_0m_e\omega^2)\approx1.1\ \text{Å}^3$ 이다. 수소 원자의 실제 값 $0.667\ \text{Å}^3$ 과 같은 크기이다. 이 에너지 이동이 섭동 이론의 2차 보정과 정확히 같다는 것은 「시간 무관 섭동 이론」의 슈타르크 효과에서 확인한다.

<!-- 그림 요청: 전기장 속 진동자의 퍼텐셜. 가로축 ξ(−3~5), 세로축 E/ħω(−2~4). 원래 포물선 ξ²/2 (회색 점선)와 전기장을 건 퍼텐셜 ξ²/2 − 1.5ξ (실선, 꼭짓점 ξ = 1.5, 높이 −1.125). 두 포물선의 바닥 상태 준위(0.5 와 −0.625)를 가로선으로, 원래 바닥 상태 가우스 분포(중심 0)와 새 바닥 상태(중심 1.5)를 각 준위 위에 그리고, 가로 화살표 "d", 세로 화살표 "−q²𝓔²/2mω²". -->

#### 갑자기 켠 전기장 — 결맞는 상태가 생긴다

바닥 상태에 있던 진동자에 전기장을 갑자기 켜면 상태는 그 순간 바뀌지 못하고 원래의 $\lvert0\rangle$ 으로 남는다. 그런데 $\hat b\lvert0\rangle=(\hat{a}-\lambda)\lvert0\rangle=-\lambda\lvert0\rangle$ 이므로, $\lvert0\rangle$ 은 새 진동자의 **결맞는 상태**(고유값 $-\lambda$)이다. 새 바닥 상태에 남을 확률은 $P_0=e^{-\lambda^2}$ 이고, 새 평형점 $d$ 를 중심으로

$$
\langle x\rangle(t)=d\,(1-\cos\omega t)
$$

로 진폭 $d$ 의 고전 진동을 한다. 고전 용수철 끝의 물체를 갑자기 당겼을 때와 똑같다.

#### 예제 9 — 덫 속 이온과 떠도는 전기장

예제 1의 $\mathrm{^{40}Ca^+}$ 이온($x_0=15.9\ \mathrm{nm}$, $\omega/2\pi=1.00\ \mathrm{MHz}$)을 바닥 상태로 식힌 뒤, 전극의 전하 때문에 덫 축 방향으로 $\mathcal{E}=0.10\ \mathrm{V/m}$ 의 전기장이 갑자기 생겼다. (1) 평형점의 이동 $d$ (2) $\lambda^2$ 과 바닥 상태에 남을 확률 (3) 평균 진동 양자수와 이온이 오가는 범위를 구하시오.

**풀이**
(1) $d=\dfrac{e\mathcal{E}}{m\omega^2}=\dfrac{1.602\times10^{-19}\times0.10}{6.644\times10^{-26}\times(6.283\times10^6)^2}=6.11\times10^{-9}\ \mathrm{m}$
(2) $\lambda=d/(\sqrt2x_0)=0.272$, $\lambda^2=0.0738$, $P_0=e^{-0.0738}=0.929$.
(3) 결맞는 상태이므로 $\langle n_b\rangle=\lambda^2=0.074$. 이온의 중심은 0 과 $2d=12.2\ \mathrm{nm}$ 사이를 오간다.

**의미** 0.1 V/m 라는 아주 약한 전기장으로도 7 % 의 확률로 이온이 바닥 상태에서 들뜬다. 이온 덫 실험에서 떠도는 전기장을 V/m 이하로 보정하는 까닭이다. $\mathcal{E}$ 가 10배이면 $\lambda^2$ 은 100배(7.4)가 되어 바닥 상태에 남을 확률이 $e^{-7.4}\approx6\times10^{-4}$ 로 떨어진다.

#### ✔ 바로 확인

1. 전기장 속 진동자의 전이 진동수 $(E_1-E_0)/\hbar$ 는?
2. 편극률 $\alpha_\text{pol}$ 은 $\omega$ 가 2배가 되면 몇 배가 되는가?
3. (O/X) 갑자기 전기장을 켜면 진동자는 새 바닥 상태로 옮겨 간다.

<details>
<summary>정답</summary>

1. $\omega$ — 모든 준위가 같은 양만큼 이동한다.
2. $1/4$ 배 — $\alpha_\text{pol}=q^2/m\omega^2$. 단단한 용수철일수록 잘 늘어나지 않는다.
3. X — 원래 상태는 새 진동자의 결맞는 상태이며, 확률 $e^{-\lambda^2}$ 로만 새 바닥 상태에 있다.

</details>

### ⑩ 응용 Ⅰ — 분자 진동의 선택 규칙과 뜨거운 띠

#### 선택 규칙과 세기

이원자 분자의 진동을 진동자로 보면($m$ 은 환산 질량, $x$ 는 결합 길이의 변위) 적외선 흡수의 세기는 전이 쌍극자 $\langle n'\vert\hat\mu\vert n\rangle$ 의 제곱에 비례한다(물리화학 「분자 분광학」). 쌍극자를 $\mu(x)=\mu_0+\mu_1x+\mu_2x^2+\cdots$ 로 전개하면 ($\mu_1=(d\mu/dx)_0$)

$$
\begin{aligned}
\langle n'\vert\hat\mu\vert n\rangle&\approx\mu_1\langle n'\vert\hat x\vert n\rangle\\
&=\mu_1\frac{x_0}{\sqrt2}\Big(\sqrt{n+1}\,\delta_{n',n+1}+\sqrt n\,\delta_{n',n-1}\Big)
\end{aligned}
$$

선택 규칙 $\Delta n=\pm1$ 이 $\hat x\propto\hat{a}+\hat{a}^\dagger$ 에서 한 줄로 나온다. 물리화학에서 에르미트 다항식의 점화식으로 얻은 결과와 같지만, 여기서는 **세기**까지 얻는다. $n\to n+1$ 흡수의 전이 쌍극자 제곱은 $(n+1)\mu_1^2x_0^2/2$ 로, 위 준위일수록 $n+1$ 배 강하다.

#### 뜨거운 띠

온도 $T$ 에서 준위 $n$ 의 점유 확률은 $p_n=(1-e^{-u})e^{-nu}$ ($u=\hbar\omega/k_\mathrm{B}T$)이다. $n\to n+1$ 흡수에서 같은 전이의 유도 방출을 빼면 알짜 흡수 세기는

$$
\begin{aligned}
I_{n\to n+1}&\propto(n+1)\,(p_n-p_{n+1})\\
&=(n+1)\,p_n\left(1-e^{-u}\right)
\end{aligned}
$$

이다. $0\to1$ 을 **기본음**, $1\to2$, $2\to3$ 등을 **뜨거운 띠**(hot band)라 한다. 진동자에서는 모든 전이가 같은 진동수에 겹치는데, 그 합은

$$
\sum_{n=0}^{\infty}(n+1)(p_n-p_{n+1})=\sum_{n=0}^{\infty}p_n=1
$$

로 **온도와 무관하다**. 들뜬 분자가 늘어 기본음이 약해지는 만큼, $\sqrt{n+1}$ 덕분에 강한 뜨거운 띠가 정확히 메운다. 이 결론은 행렬 원소가 정확히 $\propto n+1$ 이고(조화 퍼텐셜, 쌍극자의 1차 항만) 모든 전이가 한 진동수에 모이는 조화 근사에서만 정확하다. 실제 분자에서는 비조화성 때문에 뜨거운 띠가 기본음보다 조금 낮은 파수로 갈라져 나오고, 행렬 원소도 $n+1$ 에서 조금 벗어난다.

#### 배음과 비조화 항 — 예고

$\Delta n=\pm2$ 인 배음이 약하게 보이는 원인은 두 가지이다.

| 원인 | 연산자 | 이어 주는 상태 | 다루는 곳 |
|---|---|---|---|
| 전기적 비조화성: 쌍극자의 $\mu_2x^2$ 항 | $\hat x^2\propto\hat{a}^2+\hat{a}^{\dagger2}+2\hat N+1$ | $\Delta n=0,\pm2$ | 이 소절(문제 13) |
| 역학적 비조화성: 퍼텐셜의 $x^3$ 항 | $\hat x^3$: $\langle1\vert\hat x^3\vert0\rangle=\tfrac{3}{2\sqrt2}x_0^3$, $\langle3\vert\hat x^3\vert0\rangle=\tfrac{\sqrt3}{2}x_0^3$ | $\Delta n=\pm1,\pm3$ | 상태가 섞이는 1차 보정은 「시간 무관 섭동 이론」 |

<!-- 그림 요청: 뜨거운 띠의 준위 도식. 왼쪽에 진동자 준위 n = 0~3 (가로선)과 각 준위의 점유 확률 막대(u = ħω/k_BT = 0.50 인 경우 pₙ = (1 − e^(−0.5))e^(−0.5n): 0.393, 0.239, 0.145, 0.088). 위로 향하는 화살표 0→1(굵기 1), 1→2(굵기 2e^(−0.5) = 1.21), 2→3(굵기 3e^(−1) = 1.10)에 "알짜 흡수 세기 ∝ (n+1)(pₙ − pₙ₊₁)" 를 적는다. 오른쪽 작은 칸: 비조화성이 있을 때 세 선이 파수가 조금씩 낮아지며 갈라진 스펙트럼 모식도(가로축 파수, 선 위치에는 숫자를 쓰지 않는다). -->

#### 예제 10 — 뜨거운 염화 나트륨 증기의 흡수

기체 NaCl 분자의 진동 파수는 약 $366\ \mathrm{cm^{-1}}$ 이다. 1000 K 의 증기에서 (1) $u=\hbar\omega/k_\mathrm{B}T$ 와 $p_0$, $p_1$, $p_2$ (2) 뜨거운 띠 $1\to2$ 와 기본음 $0\to1$ 의 알짜 흡수 세기 비 (3) 바닥 상태의 길이 눈금 $x_0$ 를 구하시오. ($hc/k_\mathrm{B}=1.4388\ \mathrm{cm\cdot K}$, 원자 질량 Na 22.99 u, ³⁵Cl 34.97 u)

**풀이**
(1) $u=1.4388\times366/1000=0.527$, $e^{-u}=0.591$. $p_0=1-0.591=0.409$, $p_1=0.242$, $p_2=0.143$.
(2) $\dfrac{I_{1\to2}}{I_{0\to1}}=\dfrac{2(p_1-p_2)}{1\cdot(p_0-p_1)}=2e^{-u}=1.18$
(3) $\mu=\dfrac{22.99\times34.97}{57.96}=13.87\ \mathrm{u}$, $\omega=2\pi c\tilde\nu=6.89\times10^{13}\ \mathrm{s^{-1}}$, $x_0=\sqrt{\hbar/\mu\omega}=8.15\ \mathrm{pm}$.

**의미** 진동수가 낮은 분자를 뜨겁게 하면 뜨거운 띠가 기본음보다 **강해진다**. $p_1<p_0$ 이지만 행렬 원소 제곱이 2배이기 때문이다. 바닥 상태의 결합 길이 흔들림 $x_0/\sqrt2\approx5.8\ \mathrm{pm}$ 는 결합 길이(약 0.24 nm)의 2 % 남짓이다.

#### ✔ 바로 확인

1. $\langle3\vert\hat x\vert2\rangle^2$ 은 $\langle1\vert\hat x\vert0\rangle^2$ 의 몇 배인가?
2. (O/X) 조화 진동자에서 온도가 오르면 같은 진동수의 알짜 흡수 세기의 합이 줄어든다.
3. 쌍극자의 $x^2$ 항으로 $\lvert0\rangle$ 에서 갈 수 있는 상태는?

<details>
<summary>정답</summary>

1. 3배 — $(n+1)=3$ 대 1.
2. X — 합은 $\sum p_n=1$ 로 온도와 무관하다.
3. $\lvert0\rangle$ (대각), $\lvert2\rangle$ — $\Delta n=0,\pm2$.

</details>

### ⑪ 응용 Ⅱ — 격자 진동과 전자기장의 양자화: 포논과 광자 맛보기

#### 기준 진동 방식 하나 = 진동자 하나

$N$ 개의 원자가 용수철로 이어진 결정을 생각하자. 고전역학 「결합 진동과 파동」과 수학 도구 5 '분자의 기준 진동'에서 보았듯, 작은 진동은 서로 독립인 **기준 진동 방식**으로 분해되고, 기준 좌표 $Q_k$ 와 그 켤레 운동량 $P_k$ 로 쓴 에너지는 진동자의 합이다.

$$
H=\sum_k\left(\frac{P_k^2}{2}+\frac12\omega_k^2Q_k^2\right)
$$

방식마다 사다리 연산자 $\hat{a}_k$ 를 만들면 $[\hat{a}_k,\hat{a}_{k'}^\dagger]=\delta_{kk'}$ 이고

$$
\hat H=\sum_k\hbar\omega_k\left(\hat{a}_k^\dagger\hat{a}_k+\tfrac12\right),\qquad \lvert n_1,n_2,\dots\rangle
$$

이다. 상태는 '각 방식이 몇 번째 계단에 있는가'로 정해진다. 이제 말을 바꾸어, 방식 $k$ 가 $n_k$ 번째 계단에 있는 것을 **에너지 $\hbar\omega_k$ 인 알갱이가 $n_k$ 개 있다**고 읽는다. 이 알갱이가 **포논**(phonon)이다. $\hat{a}_k^\dagger$ 는 포논 하나를 만들고 $\hat{a}_k$ 는 하나를 없앤다. 그래서 생성·소멸 연산자라 부른다. 같은 방식에 포논이 몇 개든 들어갈 수 있으므로 포논은 보손이다(「동일 입자」). 결정 속 열은 포논의 기체이고, 낮은 온도에서 고체의 열용량이 줄어드는 것은 $\hbar\omega_k\gg k_\mathrm{B}T$ 인 방식에 포논이 생기지 못하기 때문이다(열·통계물리학, 고체물리학에서 본격적으로 다룬다).

#### 전자기장도 진동자이다

도체 상자(공동) 속 전자기파도 정해진 방식(정상파)으로 나뉜다. 한 방식의 장 에너지 $\int(\tfrac12\varepsilon_0E^2+B^2/2\mu_0)dV$ 를 계산하면, 전기장의 진폭이 '위치', 자기장의 진폭이 '운동량' 역할을 하는 진동자 $\tfrac12(P^2+\omega^2Q^2)$ 의 꼴이 된다. 방식마다 양자화하면 사다리 한 칸이 에너지 $\hbar\omega$ 의 **광자**(photon)이다. 부피 $V$ 인 공동의 한 정상파 방식에서 전기장 연산자는 배 위치에서

$$
\hat{\mathcal{E}}=\mathcal{E}_0\left(\hat{a}+\hat{a}^\dagger\right),\qquad \mathcal{E}_0=\sqrt{\frac{\hbar\omega}{\varepsilon_0V}}
$$

꼴이다(이 소절의 $\mathcal{E}$ 는 빛의 전기장이다). 광자가 없는 진공 $\lvert0\rangle$ 에서도 $\langle\hat{\mathcal{E}}\rangle=0$ 이지만 $\langle\hat{\mathcal{E}}^2\rangle=\mathcal{E}_0^2\ne0$ 이다. 이 **진공 요동**이 바닥 상태의 $\sigma_x\ne0$ 과 같은 현상이다. 레이저 빛은 결맞는 상태로 잘 기술되어 광자 수가 푸아송 분포를 따르고, 전구 빛은 열적 분포를 따른다. 일반물리학 「현대 물리」의 흑체 복사에서 쓴 방식당 평균 에너지 $\hbar\omega/(e^{\hbar\omega/k_\mathrm{B}T}-1)$ 는 방식마다 평균 광자 수 $\bar n=1/(e^{\hbar\omega/k_\mathrm{B}T}-1)$ 이 들어 있다는 말이다.

<!-- 그림 요청: 기준 방식과 사다리의 대응. 왼쪽: 같은 질량 8개가 용수철로 이어진 1차원 사슬과, 그 아래 파장이 다른 기준 방식 세 개(k₁, k₂, k₃)의 변위 모양(사인 곡선 위의 점). 오른쪽: 각 방식마다 따로 그린 사다리 세 개(간격 ħω₁ < ħω₂ < ħω₃)에서 각각 n = 2, 0, 1 칸에 점을 찍고, 그 아래 "|2, 0, 1⟩ = 포논 2개 (k₁) + 포논 1개 (k₃)" 라고 적는다. -->

#### 예제 11 — 초전도 공동 속 마이크로파 광자

진동수 $f=5.00\ \mathrm{GHz}$ 인 공동 방식이 있다. (1) 온도 20 mK 와 300 K 에서 평균 광자 수 $\bar n$ 을 구하시오. (2) 부피 $V=1.0\ \mathrm{cm^3}$ 인 공동의 진공 요동 진폭 $\mathcal{E}_0$ 를 구하시오.

**풀이**
(1) $\hbar\omega=hf=3.31\times10^{-24}\ \mathrm{J}$. 20 mK: $\hbar\omega/k_\mathrm{B}T=12.0$, $\bar n=1/(e^{12.0}-1)=6.2\times10^{-6}$. 300 K: $\hbar\omega/k_\mathrm{B}T=8.0\times10^{-4}$, $\bar n\approx k_\mathrm{B}T/\hbar\omega=1.25\times10^3$.
(2) $\mathcal{E}_0=\sqrt{\dfrac{3.31\times10^{-24}}{8.854\times10^{-12}\times1.0\times10^{-6}}}=6.1\times10^{-4}\ \mathrm{V/m}$

**의미** 희석 냉동기의 20 mK 에서 공동은 사실상 광자가 없는 바닥 상태에 있다. 이 상태에서 광자를 하나씩 넣고 빼며 세는 것이 초전도 양자 회로 실험이다(STEP 6). 진공 요동의 장은 아주 약하지만, 공동을 작게 만들수록 $V^{-1/2}$ 로 커져 원자와 광자 하나가 강하게 상호작용하게 된다.

#### ✔ 바로 확인

1. 방식 $k$ 에 포논이 3개 있는 상태에 $\hat{a}_k^\dagger$ 를 작용하면?
2. (O/X) 광자가 하나도 없는 공동에서 전기장의 제곱 평균은 0이다.
3. 빈칸: 레이저 빛의 광자 수 분포는 (    ) 분포에 가깝다.

<details>
<summary>정답</summary>

1. $\sqrt4\,\lvert4\rangle_k=2\lvert4\rangle_k$ — 포논이 4개가 된다.
2. X — $\langle\hat{\mathcal{E}}^2\rangle=\mathcal{E}_0^2$ (진공 요동).
3. 푸아송

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| $\hat{a}^\dagger$ 는 $\hat{a}$ 의 역연산자이다 | $\hat{a}\hat{a}^\dagger=\hat N+1\ne1$, 그리고 $\hat{a}\lvert0\rangle=0$ 은 되돌릴 수 없다 | $\dagger$ 는 에르미트 수반(켤레 전치)이다 |
| $\hat{a}\lvert n\rangle=\lvert n-1\rangle$ 이다 | 노름이 $\sqrt n$ 이다 | $\hat{a}\lvert n\rangle=\sqrt n\lvert n-1\rangle$, $\hat{a}^\dagger\lvert n\rangle=\sqrt{n+1}\lvert n+1\rangle$ |
| $\hat{a}$ 의 고유값은 실수여야 한다 | 실수 고유값은 에르미트 연산자의 성질이다 | $\hat{a}$ 는 에르미트가 아니므로 $\alpha$ 는 어떤 복소수도 된다 |
| 결맞는 상태는 에너지 고유 상태이다 | 수 상태의 푸아송 중첩이다 | 에너지가 $\hbar\omega\lvert\alpha\rvert$ 만큼 퍼지고, 그래서 시간에 따라 움직인다 |
| 영점 에너지는 꺼내 쓸 수 있다 | 바닥 상태보다 낮은 상태가 없다 | 에너지 차이만 꺼낼 수 있다. 영점 에너지는 요동($\sigma_x\ne0$)으로 드러난다 |
| 고전 극한은 $n\to\infty$ 인 정상 상태이다 | $\lvert n\rangle$ 의 $\langle x\rangle$ 은 언제나 0이다 | 고전처럼 움직이는 것은 $\lvert\alpha\rvert\gg1$ 인 결맞는 상태이다 |
| 3차원 진동자의 축퇴는 구대칭만으로 설명된다 | $N=2$ 에 $l=2$ 와 $l=0$ 이 함께 있다 | 회전보다 큰 숨은 대칭 때문에 축퇴가 더 크다 |
| 전기장을 걸면 진동자의 진동수가 바뀐다 | 포물선이 평행 이동할 뿐이다 | 모든 준위가 같이 내려가 전이 진동수는 그대로이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 사다리 연산자와 결맞는 상태가 어디로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 양자 광학 | 결맞는 상태·압착 상태·광자 수 상태, 광자 통계와 결맞음 함수 |
| 다체 이론·응집 물질 | 생성·소멸 연산자로 쓰는 제2양자화, 보골류보프 변환, 포논–전자 상호작용 |
| 양자장론 | 장의 모든 방식을 진동자로 양자화, 진공 에너지와 재규격화 |
| 양자 정보·정밀 측정 | 이온 덫·회로 QED 의 진동자 큐비트, 표준 양자 한계 |

### 맛보기 ① 압착 상태와 중력파 검출

결맞는 상태는 $\sigma_x=\sigma_p\cdot x_0^2/\hbar$ 로 두 방향의 퍼짐이 '균형 잡힌' 원판이다. 곱 $\sigma_x\sigma_p=\hbar/2$ 를 유지하면서 한쪽을 줄이고 다른 쪽을 늘린 타원 원판을 **압착 상태**(squeezed state)라 한다. 문제 17처럼 덫의 진동수를 갑자기 바꾸면 이런 상태가 생긴다. 빛에서는 전기장의 진폭과 위상이 두 '방향'이다. 중력파 검출기는 거울의 변위를 빛의 위상으로 읽는데, 진공 요동이 위상 잡음을 만든다. 위상 쪽을 압착한 진공을 검출기에 넣어 이 잡음을 줄이는 기술이 실제로 쓰이고 있다.

### 맛보기 ② 제2양자화

⑪에서 '방식 $k$ 의 계단 번호'를 '그 방식에 든 입자 수'로 읽었다. 이 생각을 원자 속 전자나 원자 기체에 그대로 쓰면, 한 입자 상태 $k$ 마다 생성·소멸 연산자를 두고 다입자 상태를 채움수 $\lvert n_1,n_2,\dots\rangle$ 로 쓴다(**제2양자화**). 보손은 $[\hat{a}_k,\hat{a}_{k'}^\dagger]=\delta_{kk'}$ 를, 페르미온은 교환자 대신 반교환자 $\{\hat c_k,\hat c_{k'}^\dagger\}=\delta_{kk'}$ 를 따르게 하면 파울리 배타 원리가 연산자 대수 안에 들어간다($\hat c_k^{\dagger2}=0$).

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 진동자 | 사다리 연산자, 수 상태, 결맞는 상태 | 압착 상태, 위그너 함수, 열린계의 감쇠 진동자 |
| 장 | 포논·광자 맛보기, 진공 요동 | 양자장론, 카시미르 효과, 공동 QED |
| 다입자 | 독립 방식의 합 | 상호작용하는 보손·페르미온, 보골류보프 이론 |
| 측정 | $\sigma_x\sigma_p\ge\hbar/2$ | 표준 양자 한계와 역작용 회피 측정 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 이온 덫 양자 컴퓨터

- **원리** 덫 속 이온의 진동은 진동자이고(예제 1·9), 여러 이온이 공유하는 진동 방식(포논)이 큐비트 사이의 '버스' 역할을 한다.
- **어디에 쓰이나** 레이저로 진동을 바닥 상태 근처까지 식히고(사이드밴드 냉각), 진동 양자 하나를 주고받아 두 이온을 얽는다. 떠도는 전기장이 진동을 들뜨게 하는 것(예제 9)이 오류의 원인 가운데 하나여서 정밀한 보정이 필요하다.

### 사례 2. 바닥 상태까지 식힌 기계 진동자

- **원리** 아주 작은 막·막대의 진동도 $\hbar\omega\gg k_\mathrm{B}T$ 가 되도록 식히면 $\bar n<1$ 이 된다.
- **어디에 쓰이나** 빛의 복사압이나 마이크로파 회로로 기계 진동을 식혀 맨눈에 보일 만큼 큰 물체가 양자 바닥 상태에 이른 실험이 보고되어 있다(광역학). 초정밀 힘·질량 센서와 양자 신호 변환기로 연구된다.

### 사례 3. 초전도 회로의 마이크로파 광자

- **원리** 초전도 LC 회로는 전하와 자속이 위치·운동량인 진동자이며, 20 mK 에서 바닥 상태에 있다(예제 11).
- **어디에 쓰이나** 조셉슨 접합으로 비조화성을 넣어 아래 두 준위만 골라 쓰면 초전도 큐비트가 되고, 공동 속 광자 수를 세어 큐비트 상태를 읽는다.

### 사례 4. 레이저와 단일 광자 광원

- **원리** 레이저 빛은 결맞는 상태라 광자 수가 푸아송 분포를 따른다(디딤 예제 4).
- **어디에 쓰이나** 양자 암호 통신에서 약한 레이저 펄스를 쓰면 가끔 광자가 2개 이상 들어 있어 도청의 틈이 생긴다. 그래서 수 상태 $\lvert1\rangle$ 을 내는 단일 광자 광원(양자점, 결함 중심)이 개발되고 있다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 양자 컴퓨팅 연구원 | 이온 덫·초전도 큐비트의 설계와 제어 | 물리학과, 전자공학과 |
| 양자 광학·광통신 연구원 | 단일 광자 광원, 압착 광, 양자 암호 | 물리학과, 광공학과 |
| 정밀 측정 연구원 | 원자시계, 중력파 검출, 기계 센서 | 물리학과, 기계공학과 |
| 분광학자 | 적외선·라만 분광으로 분자 구조와 온도 측정 | 화학과, 물리학과 |
| 고체·재료 연구원 | 포논과 열전도, 열전 소재 설계 | 물리학과, 신소재공학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 잘라 낸 행렬로 진동자 풀기와 결맞는 상태의 왕복

**목표** 사다리 연산자를 유한한 행렬로 만들어 준위·교환자·결맞는 상태의 시간 변화를 수치로 확인하고, 행렬을 잘라 낸 효과를 관찰한다.

**준비물** python(numpy, scipy), 또는 행렬 기능이 있는 계산 도구

**과정**
1. 크기 $D=40$ 인 행렬 `a = np.diag(np.sqrt(np.arange(1, D)), 1)` 을 만들고 `ad = a.T` 로 둔다($\hbar=m=\omega=1$, 곧 $x_0=1$).
2. `C = a @ ad - ad @ a` 의 대각 원소를 출력한다. 마지막 원소가 1이 아닌 까닭을 생각한다.
3. `x = (a + ad)/np.sqrt(2)`, `p = (a - ad)/(1j*np.sqrt(2))` 로 $\hat H=\tfrac12(\hat p^2+\hat x^2)$ 를 만들고 고유값을 구한다. 아래 몇 개와 위 몇 개를 $n+\tfrac12$ 과 비교한다.
4. $\alpha=2$ 인 결맞는 상태 벡터 $c_n=e^{-2}2^n/\sqrt{n!}$ 를 만들고, `scipy.linalg.expm(-1j*H0*t)` ($\hat H_0=\hat N+\tfrac12$ 의 대각 행렬)로 $t=0\sim2\pi$ 에서 시간 전개하여 $\langle x\rangle$, $\sigma_x$ 를 그린다.
5. 처음 상태를 $(\lvert0\rangle+\lvert1\rangle)/\sqrt2$ 와 $(\lvert0\rangle+i\lvert2\rangle)/\sqrt2$ 로 바꾸어 4를 반복한다.

**결과 기록**

| 처음 상태 | $\langle x\rangle$ 의 진폭 | $\sigma_x$ 의 최솟값 | $\sigma_x$ 의 최댓값 | $\sigma_x$ 의 주기 |
|---|---|---|---|---|
| $\lvert\alpha=2\rangle$ | | | | |
| $(\lvert0\rangle+\lvert1\rangle)/\sqrt2$ | | | | |
| $(\lvert0\rangle+i\lvert2\rangle)/\sqrt2$ | | | | |

<!-- 그림 요청: 활동 A 의 예상 결과. 가로축 ωt(0~2π), 위 칸 ⟨x⟩/x₀: α = 2 결맞는 상태 2√2 cos ωt (진폭 2.83, 파랑)와 (|0⟩+|1⟩)/√2 의 0.707 cos ωt (주황). 아래 칸 σₓ/x₀: 결맞는 상태 0.707 일정(파랑 수평선), (|0⟩+|1⟩)/√2 의 √(1 − 0.5cos²ωt) (주황, 0.707~1 사이), (|0⟩+i|2⟩)/√2 의 √(1.5 + 0.707 sin 2ωt) (초록, 0.89~1.47 사이). -->

**생각해 보기**
1. 2에서 마지막 대각 원소가 $-(D-1)$ 이 된다. 유한한 행렬로는 $[\hat{a},\hat{a}^\dagger]=1$ 을 정확히 만들 수 없는 까닭을 대각합(trace)으로 설명해 보자.
2. 3에서 위쪽 고유값이 $n+\tfrac12$ 과 어긋나는 것은 왜인가? 결맞는 상태 계산에서 $D$ 를 얼마나 크게 잡아야 하는지 $\langle n\rangle$, $\sigma_n$ 으로 어림해 보자.
3. 셋째 상태에서 $\langle x\rangle=0$ 인데 $\sigma_x$ 가 진동수 $2\omega$ 로 '숨 쉬는' 까닭을 $\hat x^2$ 의 $\hat{a}^2$ 항으로 설명해 보자.

### 활동 B. (스프레드시트) 사다리 점화식으로 에르미트 함수 만들기

**목표** $\xi\psi_n=\big(\sqrt{n+1}\,\psi_{n+1}+\sqrt n\,\psi_{n-1}\big)/\sqrt2$ (④의 $\hat x$ 행렬을 위치 표현에서 읽은 것)를 이용해 $\psi_n$ 을 수치로 쌓아 올리고 정규화·직교성·마디를 확인한다.

**준비물** 스프레드시트

**과정**
1. A열에 $\xi=-6$ 부터 $6$ 까지 0.05 간격으로 넣는다.
2. B열에 $\psi_0=\pi^{-1/4}e^{-\xi^2/2}$, C열에 $\psi_1=\sqrt2\,\xi\,\psi_0$ 를 계산한다.
3. 다음 열부터 $\psi_{n+1}=\big(\sqrt2\,\xi\,\psi_n-\sqrt n\,\psi_{n-1}\big)/\sqrt{n+1}$ 로 $\psi_{10}$ 까지 만든다.
4. 사다리꼴 공식으로 $\int\psi_n^2d\xi$, $\int\psi_3\psi_5d\xi$, $\int\xi^2\psi_n^2d\xi$ 를 구한다.
5. 부호가 바뀌는 칸을 세어 마디 수를 확인하고, 마디가 $\pm\sqrt{2n+1}$ 안에 있는지 본다.

**결과 기록**

| $n$ | $\int\psi_n^2d\xi$ | $\int\xi^2\psi_n^2d\xi$ | $n+\tfrac12$ | 마디 수 | 가장 바깥 마디 | $\sqrt{2n+1}$ |
|---|---|---|---|---|---|---|
| 0 | | | 0.5 | | — | 1.00 |
| 3 | | | 3.5 | | | 2.65 |
| 10 | | | 10.5 | | | 4.58 |

**생각해 보기**
1. 이 점화식은 큰 $n$ 의 에르미트 다항식 $H_n$ 을 직접 계산하는 것보다 수치적으로 안정하다. 그 까닭을 $H_{10}$ 계수의 크기($2^{10}\xi^{10}$ 등)와 비교해 생각해 보자.
2. $\xi$ 의 범위를 $\pm4$ 로 줄이면 $n=10$ 의 정규화가 어떻게 되는가? 전환점과 연결해 설명해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음을 수 상태로 나타내시오. (1) $\hat{a}^\dagger\lvert3\rangle$ (2) $\hat{a}^2\lvert3\rangle$ (3) $\hat N\hat{a}^\dagger\lvert3\rangle$ (4) $\hat{a}^4\lvert3\rangle$

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2\lvert4\rangle$ (2) $\sqrt6\lvert1\rangle$ (3) $8\lvert4\rangle$ (4) 0

(1) $\sqrt4=2$. (2) $\sqrt3\sqrt2$. (3) $\hat{a}^\dagger\lvert3\rangle=2\lvert4\rangle$ 에 $\hat N$ 이 4를 곱한다. (4) $\hat{a}^3\lvert3\rangle=\sqrt6\lvert0\rangle$ 이고 $\hat{a}\lvert0\rangle=0$.

</details>

**2.** $[\hat{a},\hat{a}^\dagger]=1$ 만 써서 (1) $[\hat{a},\hat N]$ (2) $[\hat{a},(\hat{a}^\dagger)^3]$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\hat{a}$ (2) $3(\hat{a}^\dagger)^2$

(1) $[\hat{a},\hat{a}^\dagger\hat{a}]=[\hat{a},\hat{a}^\dagger]\hat{a}=\hat{a}$. (2) 디딤돌 1의 거듭제곱 규칙. 교환자 안에서 $\hat{a}$ 가 $\hat{a}^\dagger$ 에 대한 미분 $\partial/\partial\hat{a}^\dagger$ 처럼 작용한다는 뜻이다.

</details>

**3.** 진동자의 $\langle1\vert\hat x\vert2\rangle$, $\langle4\vert\hat x\vert1\rangle$, $\langle2\vert\hat p\vert1\rangle$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $x_0$, 0, $i\hbar/x_0$

$\langle1\vert\hat x\vert2\rangle=(x_0/\sqrt2)\sqrt2=x_0$. $\hat x$ 는 한 칸만 바꾸므로 $\langle4\vert\hat x\vert1\rangle=0$. $\langle2\vert\hat p\vert1\rangle=\dfrac{i\hbar}{\sqrt2x_0}\sqrt2=\dfrac{i\hbar}{x_0}$.

</details>

**4.** 결맞는 상태 $\alpha=1+i$ 에서 $\langle n\rangle$, $P(0)$, $\langle x\rangle$, $\langle p\rangle$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\langle n\rangle=2$, $P(0)=e^{-2}=0.135$, $\langle x\rangle=\sqrt2x_0$, $\langle p\rangle=\sqrt2\hbar/x_0$

$\lvert\alpha\rvert^2=2$. $\langle x\rangle=\sqrt2x_0\,\mathrm{Re}\,\alpha$, $\langle p\rangle=\sqrt2(\hbar/x_0)\mathrm{Im}\,\alpha$.

</details>

**5.** 3차원 등방 진동자에서 $E=\tfrac92\hbar\omega$ 인 상태 $(n_x,n_y,n_z)$ 를 모두 세고 축퇴도를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 10

$N=3$: (3,0,0)형 3개, (2,1,0)형 6개, (1,1,1) 1개, 합 10 $=4\times5/2$.

</details>

### 응용

**6.** 진동자의 바닥 상태에 작은 비조화 항 $V'=\lambda x^4$ 이 있다. (1) 경로 세기로 $\langle0\vert\hat x^4\vert0\rangle$ 와 $\langle1\vert\hat x^4\vert1\rangle$ 을 구하시오. (2) $\lambda\langle x^4\rangle$ 을 에너지 보정의 어림으로 보면 $0\to1$ 전이 에너지는 $\hbar\omega$ 에서 얼마나 바뀌는가? ($\lambda x_0^4=0.010\,\hbar\omega$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tfrac34x_0^4$, $\tfrac{15}{4}x_0^4$ (2) $+0.030\,\hbar\omega$ (3 % 증가)

(1) $n=1$ 에서 1로 돌아오는 4걸음 경로: 위위아래아래 $\sqrt2\sqrt3\sqrt3\sqrt2=6$, 위아래위아래 $2\cdot2=4$, 위아래아래위 $2\cdot1=2$, 아래위위아래 $1\cdot2=2$, 아래위아래위 $1$, 합 15 → $\tfrac{15}{4}x_0^4$ (아래로 두 번 연속은 $\hat{a}^2\lvert1\rangle=0$). 공식 $\tfrac14(6n^2+6n+3)$ 과 맞는다.
(2) $\lambda(\tfrac{15}{4}-\tfrac34)x_0^4=3\lambda x_0^4=0.030\,\hbar\omega$. 양의 $x^4$ 항은 위 준위를 더 올려 간격을 넓힌다. 이 어림이 1차 섭동 보정과 같다는 증명은 「시간 무관 섭동 이론」에서 한다.

</details>

**7.** 전자를 진동자에 묶은 원자 모형에서 $\hbar\omega=10\ \mathrm{eV}$ 이다. 세기 $\mathcal{E}=1.0\times10^8\ \mathrm{V/m}$ 의 정전기장을 걸었을 때 (1) 전자 평형점의 이동 $d$ (2) 바닥 상태의 에너지 이동(eV) (3) 편극률 부피 $\alpha_\text{pol}/4\pi\varepsilon_0$ ($\text{Å}^3$)를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $7.6\times10^{-14}\ \mathrm{m}$ (0.076 pm) (2) $-3.8\times10^{-6}\ \mathrm{eV}$ (3) $1.1\ \text{Å}^3$

$\omega=10\times1.602\times10^{-19}/1.055\times10^{-34}=1.52\times10^{16}\ \mathrm{s^{-1}}$.
(1) $d=e\mathcal{E}/m_e\omega^2=7.6\times10^{-14}\ \mathrm{m}$. $x_0=87\ \mathrm{pm}$ 보다 천 배 넘게 작다.
(2) $-\tfrac12e\mathcal{E}d=-(e\mathcal{E})^2/2m_e\omega^2=-6.1\times10^{-25}\ \mathrm{J}=-3.8\times10^{-6}\ \mathrm{eV}$.
(3) $e^2/m_e\omega^2=1.22\times10^{-40}\ \mathrm{C^2m^2/J}$, $4\pi\varepsilon_0$ 로 나누면 $1.10\times10^{-30}\ \mathrm{m^3}$. 실험실에서 얻을 수 있는 아주 센 전기장에서도 원자의 변형이 작은 까닭이다.

</details>

**8.** 2차원 비등방 진동자에서 $\omega_y=2\omega_x$ 이다. 에너지를 $\hbar\omega_x$ 단위로 쓰고 아래에서 다섯 준위의 에너지와 축퇴도를 구하시오. 등방일 때와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E/\hbar\omega_x=1.5$ (1), 2.5 (1), 3.5 (2), 4.5 (2), 5.5 (3)

$E/\hbar\omega_x=n_x+2n_y+\tfrac32$. 3.5: (2,0), (0,1). 4.5: (3,0), (1,1). 5.5: (4,0), (2,1), (0,2). 등방이면 축퇴도가 1, 2, 3, … 로 준위마다 늘지만, 2:1 이면 두 준위마다 1씩 는다. 진동수 비가 유리수라 우연 축퇴가 남는다.

</details>

**9.** 처음 상태가 $(\lvert0\rangle+i\lvert2\rangle)/\sqrt2$ 인 진동자에서 $\langle x\rangle(t)$ 와 $\langle x^2\rangle(t)$ 를 구하고, 위치 분포가 어떻게 변하는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\langle x\rangle=0$, $\langle x^2\rangle=x_0^2\left(\tfrac32+\tfrac{1}{\sqrt2}\sin2\omega t\right)$

$\hat x$ 는 한 칸만 바꾸므로 $\lvert0\rangle$, $\lvert2\rangle$ 사이의 $\langle x\rangle$ 은 0. $\langle\hat{a}^2\rangle(t)=c_0^*c_2\sqrt2\,e^{-2i\omega t}=\tfrac{i}{\sqrt2}e^{-2i\omega t}$, $\langle N\rangle=1$ 이므로 $\langle x^2\rangle=\tfrac{x_0^2}{2}\big(2\,\mathrm{Re}\langle\hat{a}^2\rangle+3\big)=x_0^2\big(\tfrac32+\tfrac1{\sqrt2}\sin2\omega t\big)$. 분포가 가운데에 머문 채 진동수 $2\omega$ 로 넓어졌다 좁아졌다 한다.

</details>

### 융합·서술형

**10. [고전역학 연계]** 고전역학 「진동」에서 위상 공간 궤적은 넓이 $2\pi E/\omega$ 인 타원이었다. (1) 결맞는 상태를 위상 공간에 어떻게 그리는지 중심·크기·운동으로 설명하고, (2) 수 상태 $\lvert n\rangle$ 은 어떤 그림이 어울리는지, (3) $\lvert n\rangle$ 의 '고리' 넓이를 $h$ 와 관련지어 설명하시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** (1) 중심은 $(\langle x\rangle,\langle p\rangle)=(\sqrt2x_0\mathrm{Re}\,\alpha,\sqrt2(\hbar/x_0)\mathrm{Im}\,\alpha)$, 크기는 $\sigma_x=x_0/\sqrt2$, $\sigma_p=\hbar/\sqrt2x_0$ 의 원판(무차원 좌표에서 원)이며, 고전 타원 위를 각속도 $\omega$ 로 시계 방향으로 돈다. 원판 크기는 에너지와 무관하다.
(2) $\lvert n\rangle$ 은 $\langle x\rangle=\langle p\rangle=0$ 이고 시간에 따라 변하지 않으므로, 위상 공간의 한 점이 아니라 에너지 $E_n$ 의 타원 전체에 고르게 퍼진 고리로 그리는 것이 어울린다. 위상(각도)에 관한 정보가 전혀 없다.
(3) 고리의 넓이 $2\pi E_n/\omega=(n+\tfrac12)h$ 이므로 이웃한 고리 사이 넓이가 정확히 $h$ 이다. 위상 공간에서 양자 상태 하나가 넓이 $h$ 를 차지한다는 어림이 여기서 나온다.

**채점 포인트** ① 결맞는 상태의 중심·크기·회전 ② 수 상태는 위상이 정해지지 않은 고리 ③ 넓이 $(n+\tfrac12)h$, 간격 $h$

</details>

**11. [장의 양자화]** "광자가 0개인 공동 안에도 전기장이 있다"는 말과 "영점 에너지로 영구 기관을 만들 수 있다"는 주장을 평가하시오. 진동자의 바닥 상태 성질을 근거로 쓰시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** 첫 문장은 조건부로 옳다. 바닥 상태 $\lvert0\rangle$ 에서 $\langle\hat{\mathcal{E}}\rangle=0$ 이지만 $\langle\hat{\mathcal{E}}^2\rangle=\mathcal{E}_0^2\ne0$ 이다. 진동자의 $\langle x\rangle=0$, $\sigma_x=x_0/\sqrt2$ 와 같은 것으로, 장의 '평균'은 없고 '요동'은 있다. 둘째 주장은 틀렸다. 일을 꺼내려면 계가 더 낮은 에너지 상태로 내려가야 하는데, $\hat{a}\lvert0\rangle=0$ 이어서 바닥 상태 아래에는 상태가 없다. 영점 에너지는 에너지 기준을 옮긴 상수처럼 작용해 관측되는 것은 그 차이나 요동의 효과(진공 요동이 원자 준위를 미세하게 옮기는 효과, 경계 조건이 바뀔 때의 에너지 차이 등)뿐이다.

**채점 포인트** ① $\langle\mathcal{E}\rangle=0$, $\langle\mathcal{E}^2\rangle\ne0$ 구별 ② 바닥 상태 아래 상태가 없음($\hat{a}\lvert0\rangle=0$) ③ 관측 가능한 것은 차이와 요동

</details>

### 실력 다지기

**12. [자료 해석]** 덫 속 이온의 진동 양자수 분포를 측정해 다음 모의 자료를 얻었다. 두 분포 가운데 어느 것이 결맞는 상태이고 어느 것이 열적 상태인가? 각각의 평균과 분산을 구해 근거로 쓰시오.

| $n$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 분포 A | 0.368 | 0.368 | 0.184 | 0.061 | 0.015 |
| 분포 B | 0.500 | 0.250 | 0.125 | 0.062 | 0.031 |

<!-- 그림 요청: 문제 12 의 모의 자료 막대그래프. 가로축 n(0~4), 세로축 확률(0~0.55). 분포 A 와 분포 B 의 표 값을 나란히 막대로 그린다(두 색, 범례 "A", "B"만 적는다). -->

<details>
<summary>정답 및 해설</summary>

**정답** A 가 결맞는 상태($\lvert\alpha\rvert^2=1$), B 가 열적 상태($\bar n=1$)

A: $P(1)/P(0)=1$, $P(2)/P(1)=0.5$, $P(3)/P(2)=0.33$ 으로 $\lvert\alpha\rvert^2/(n+1)$ 꼴, 곧 $e^{-1}/n!$ 의 푸아송 분포이다. 평균 1, 분산 1. B: 비가 늘 0.5 인 기하 분포 $P(n)=\tfrac12(\tfrac12)^n$, 곧 $p_n=(1-e^{-u})e^{-nu}$ 꼴의 열적 분포이다. 평균 1, 분산 $\bar n(\bar n+1)=2$ (표의 다섯 칸으로 계산하면 꼬리를 잘라 조금 작다). 평균이 같아도 열적 분포는 분산이 두 배이고 $n=0$ 이 가장 많다.

</details>

**13. [전기적 비조화성]** 어떤 이원자 분자의 쌍극자가 $\mu(x)=\mu_0+\mu_1x+\mu_2x^2$ 이고 $\mu_2/\mu_1=0.50\ \text{Å}^{-1}$, $x_0=10\ \mathrm{pm}$ 이다(역학적 비조화성은 무시). (1) $\langle2\vert\hat\mu\vert0\rangle$ 과 $\langle1\vert\hat\mu\vert0\rangle$ 을 구하시오. (2) 배음과 기본음의 전이 쌍극자 제곱의 비를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mu_2x_0^2/\sqrt2$, $\mu_1x_0/\sqrt2$ (2) $2.5\times10^{-3}$

(1) $\langle2\vert\hat x^2\vert0\rangle=\tfrac{x_0^2}{2}\langle2\vert\hat{a}^{\dagger2}\vert0\rangle=\tfrac{x_0^2}{2}\sqrt2=x_0^2/\sqrt2$. $\hat x$ 는 $\lvert2\rangle$ 로 가지 못하므로 $\mu_1$ 항은 기여하지 않는다. $\langle1\vert\hat\mu\vert0\rangle=\mu_1x_0/\sqrt2$ ($\mu_2$ 항은 $\Delta n=0,\pm2$ 만 이어 준다).
(2) $(\mu_2x_0/\mu_1)^2=(0.50\times0.10)^2=2.5\times10^{-3}$. 배음이 기본음보다 수백 배 약한 까닭의 하나이며, 비율이 $x_0^2$ 에 비례하므로 가벼운 원자의 결합에서 상대적으로 크다.

</details>

**14. [갑자기 옮긴 덫]** 예제 1의 $\mathrm{^{40}Ca^+}$ 이온이 바닥 상태에 있을 때 덫의 중심이 순간적으로 $20\ \mathrm{nm}$ 옮겨졌다. (1) 이온의 상태를 새 덫의 언어로 쓰고, (2) 새 바닥 상태에 남을 확률과 $n=1$ 에서 발견될 확률, (3) 덫이 이온에 해 준 평균 에너지를 $\hbar\omega$ 단위로 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 결맞는 상태, $\lvert\alpha\rvert^2=0.79$ (2) 0.45, 0.36 (3) $0.79\hbar\omega$

(1) 원래 바닥 상태는 새 중심에서 $-20\ \mathrm{nm}$ 떨어진 같은 폭의 가우스 묶음이므로 새 덫의 결맞는 상태이다(⑦의 파동 함수). $\lvert\alpha\rvert=d/\sqrt2x_0=20/(\sqrt2\times15.9)=0.890$, $\lvert\alpha\rvert^2=0.791$.
(2) $P_0=e^{-0.791}=0.453$, $P_1=0.791e^{-0.791}=0.359$.
(3) $\langle H\rangle-\tfrac12\hbar\omega=\lvert\alpha\rvert^2\hbar\omega=0.79\hbar\omega$. 고전 계산 $\tfrac12m\omega^2d^2=\hbar\omega\,d^2/2x_0^2$ 과 같다.

</details>

### 도전

**15. [오류 찾기]** 한 학생이 "$\hat{a}$ 의 고유 상태가 있으니 $\hat{a}^\dagger$ 의 고유 상태 $\hat{a}^\dagger\lvert\beta\rangle=\beta\lvert\beta\rangle$ 도 있다"고 했다. $\lvert\beta\rangle=\sum c_n\lvert n\rangle$ 로 두어 이 주장이 틀렸음을 보이고, 위치 표현에서는 어떻게 보이는지 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 정규화되는 고유 상태가 없다.

$\hat{a}^\dagger\lvert\beta\rangle=\sum c_n\sqrt{n+1}\lvert n+1\rangle$ 에는 $\lvert0\rangle$ 성분이 없다. 이것이 $\beta\sum c_n\lvert n\rangle$ 과 같으려면 $\beta c_0=0$ 이고 $\sqrt n\,c_{n-1}=\beta c_n$ 이다. $\beta\ne0$ 이면 $c_0=0$ 에서 차례로 모든 $c_n=0$. $\beta=0$ 이면 $\sqrt n\,c_{n-1}=0$ 에서 역시 모두 0. 위치 표현에서는 $(\xi-d/d\xi)\psi=\sqrt2\beta\psi$ 의 해가 $\psi\propto e^{+\xi^2/2-\sqrt2\beta\xi}$ 로 발산해 정규화할 수 없다. 사다리가 아래로는 끝나고 위로는 끝나지 않는 비대칭이 이 차이를 만든다.

**채점 포인트** ① 계수 점화식 세우기 ② $\lvert0\rangle$ 성분 비교로 모든 계수 0 ③ 위치 표현의 발산하는 해

</details>

**16. [축퇴와 각운동량 예고]** 2차원 등방 진동자에서 $\hat{a}_\pm=(\hat{a}_x\mp i\hat{a}_y)/\sqrt2$ 를 정의한다. (1) $[\hat{a}_\pm,\hat{a}_\pm^\dagger]=1$, $[\hat{a}_+,\hat{a}_-^\dagger]=0$ 을 보이시오. (2) $\hat N_x+\hat N_y=\hat N_++\hat N_-$ 임을 보이시오. (3) 각운동량 $\hat L_z=\hat x\hat p_y-\hat y\hat p_x$ 가 $\hbar(\hat N_+-\hat N_-)$ 임을 이용해 $N=2$ 준위의 $L_z$ 값을 모두 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (3) $L_z=2\hbar,0,-2\hbar$

(1) $\hat{a}_\pm^\dagger=(\hat{a}_x^\dagger\pm i\hat{a}_y^\dagger)/\sqrt2$. $[\hat{a}_+,\hat{a}_+^\dagger]=\tfrac12([\hat{a}_x,\hat{a}_x^\dagger]+[\hat{a}_y,\hat{a}_y^\dagger])=1$ (교차항은 다른 방향이라 0). $[\hat{a}_+,\hat{a}_-^\dagger]=\tfrac12([\hat{a}_x,\hat{a}_x^\dagger]+(-i)(-i)[\hat{a}_y,\hat{a}_y^\dagger])=\tfrac12(1-1)=0$.
(2) $\hat{a}_+^\dagger\hat{a}_++\hat{a}_-^\dagger\hat{a}_-=\tfrac12[(\hat{a}_x^\dagger+i\hat{a}_y^\dagger)(\hat{a}_x-i\hat{a}_y)+(\hat{a}_x^\dagger-i\hat{a}_y^\dagger)(\hat{a}_x+i\hat{a}_y)]=\hat{a}_x^\dagger\hat{a}_x+\hat{a}_y^\dagger\hat{a}_y$ (교차항이 상쇄).
(3) $N=n_++n_-=2$ 인 $(n_+,n_-)=(2,0),(1,1),(0,2)$ 에서 $L_z=\hbar(n_+-n_-)=2\hbar,0,-2\hbar$. 축퇴도 3이 $L_z$ 로 구별되며 $L_z/\hbar$ 는 $N$ 과 홀짝이 같다. 3차원에서 같은 분류가 $l=N,N-2,\dots$ 를 주는 것은 「각운동량」에서 다룬다.

**채점 포인트** ① 교환자 계산(교차항 처리) ② 수 연산자 합의 보존 ③ $(n_+,n_-)$ 로 $L_z$ 값 나열

</details>

**17. [갑자기 바꾼 덫의 세기]** 진동수 $\omega_1$ 인 덫의 바닥 상태에 있던 입자가, $t=0$ 에 덫의 진동수가 $\omega_2=4\omega_1$ 로 갑자기 바뀌었다. (1) 새 바닥 상태에 남을 확률을 구하시오(겹침 적분). (2) 새 해밀토니안의 평균 에너지를 $\hbar\omega_1$ 단위로 구하시오. (3) 하이젠베르크 묘사로 $\sigma_x(t)$, $\sigma_p(t)$ 를 구하고, $\sigma_x$ 가 가장 작은 순간 $\sigma_x\sigma_p$ 를 구하시오.

<!-- 그림 요청: 문제 17 의 상황. 가로축 x(−3~3, 단위 √(ħ/mω₁)), 넓은 포물선 ½x² (점선, "ω₁")과 좁은 포물선 8x² (실선, "ω₂ = 4ω₁"), 그 안에 처음 상태 가우스 분포 π^(−1/2)e^(−x²) 를 그린다. 시간 변화 결과는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0.80 (2) $4.25\hbar\omega_1$ (3) $\sigma_x\sigma_p=\hbar/2$ (압착 상태)

(1) 두 가우스의 겹침 $\int\psi_0^{(1)}\psi_0^{(2)}dx=\sqrt{2\sqrt{\omega_1\omega_2}/(\omega_1+\omega_2)}=\sqrt{4/5}$, 확률 $0.80$.
(2) 처음 상태에서 $\langle p^2\rangle/2m=\tfrac14\hbar\omega_1$, $\langle x^2\rangle=\hbar/2m\omega_1$ 이므로 $\langle H_2\rangle=\tfrac14\hbar\omega_1+\tfrac12m\omega_2^2\cdot\dfrac{\hbar}{2m\omega_1}=\dfrac{\hbar}{4}\left(\omega_1+\dfrac{\omega_2^2}{\omega_1}\right)=4.25\hbar\omega_1$. 새 바닥 에너지 $2\hbar\omega_1$ 보다 크다.
(3) ⑤의 식을 $\omega_2$ 로 쓰고 처음 상태에서 $\langle x\rangle=\langle p\rangle=0$, $\langle\hat x\hat p+\hat p\hat x\rangle=0$ 이므로

$$
\begin{aligned}
\sigma_x^2(t)&=\frac{\hbar}{2m\omega_1}\Big[\cos^2\omega_2t+\frac{\omega_1^2}{\omega_2^2}\sin^2\omega_2t\Big]\\
\sigma_p^2(t)&=\frac{m\hbar\omega_1}{2}\Big[\cos^2\omega_2t+\frac{\omega_2^2}{\omega_1^2}\sin^2\omega_2t\Big]
\end{aligned}
$$

$\omega_2t=\pi/2$ 에서 $\sigma_x$ 는 처음의 $1/4$, $\sigma_p$ 는 4배로 곱은 $\hbar/2$ 이다($\omega_2t=0$ 에서도 $\hbar/2$). 그 사이 순간에는 $x$–$p$ 상관 때문에 $\sigma_x\sigma_p>\hbar/2$ 이지만, 상관 항을 넣은 로버트슨–슈뢰딩거 부등식(「양자역학의 형식 체계」)은 늘 등호이다. 폭이 진동수 $2\omega_2$ 로 숨 쉬는 최소 불확정성 타원, 곧 압착 상태이다(STEP 5).

**채점 포인트** ① 가우스 겹침 적분 ② 처음 상태의 $\langle x^2\rangle$, $\langle p^2\rangle$ 로 $\langle H_2\rangle$ ③ 하이젠베르크 해로 분산 계산 ④ 곱이 $\hbar/2$ 임을 확인하고 해석

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 해밀토니안을 $\hat{a}=(\hat x/x_0+ix_0\hat p/\hbar)/\sqrt2$ 와 그 수반으로 인수분해하면 $[\hat{a},\hat{a}^\dagger]=1$, $\hat H=\hbar\omega(\hat N+\tfrac12)$ 이다. $\tfrac12$ 은 교환자의 흔적이다.
- $[\hat N,\hat{a}^\dagger]=\hat{a}^\dagger$ 이므로 $\hat{a}^\dagger$ 는 에너지를 $\hbar\omega$ 올리고 $\hat{a}$ 는 내린다. 노름이 음수일 수 없어 사다리는 $\hat{a}\lvert0\rangle=0$ 에서 끊기고, $E_n=(n+\tfrac12)\hbar\omega$ 이다.
- $\hat{a}^\dagger\lvert n\rangle=\sqrt{n+1}\lvert n+1\rangle$, $\hat{a}\lvert n\rangle=\sqrt n\lvert n-1\rangle$. $\hat{a}\lvert0\rangle=0$ 이 가우스 함수를, $\hat{a}^\dagger$ 의 거듭 작용이 에르미트 다항식을 만든다.
- $\hat x\propto\hat{a}+\hat{a}^\dagger$ 로 행렬 원소를 경로 세기로 계산한다. $\langle x^2\rangle=(n+\tfrac12)x_0^2$, $\sigma_x\sigma_p=(n+\tfrac12)\hbar$, $\langle T\rangle=\langle V\rangle$, 선택 규칙 $\Delta n=\pm1$.
- 하이젠베르크 묘사에서 $\hat{a}(t)=\hat{a}e^{-i\omega t}$ 이고 $\hat x(t)$ 는 고전 해의 꼴이다. 어떤 상태든 $\langle x\rangle(t)$ 는 고전 궤도를 따른다.
- 결맞는 상태 $\hat{a}\lvert\alpha\rangle=\alpha\lvert\alpha\rangle$: 수 분포는 푸아송(평균 $\lvert\alpha\rvert^2$), 최소 불확정성, 시간이 지나도 결맞는 상태로 남아 진폭 $A=\sqrt2x_0\lvert\alpha\rvert$ 의 고전 진동을 한다.
- 3차원 등방 진동자는 $E=(N+\tfrac32)\hbar\omega$, 축퇴도 $(N+1)(N+2)/2$ (2차원은 $N+1$).
- 균일한 전기장은 포물선을 $d=q\mathcal{E}/m\omega^2$ 만큼 옮기고 모든 준위를 $q^2\mathcal{E}^2/2m\omega^2$ 내린다. 편극률 $q^2/m\omega^2$. 갑자기 켜면 결맞는 상태가 된다.
- 분자 진동의 흡수 세기는 $n+1$ 에 비례하여 뜨거운 띠가 강해질 수 있고, 진동자의 알짜 흡수 합은 온도와 무관하다.
- 격자와 전자기장의 기준 방식은 각각 진동자이며, 사다리 한 칸이 포논·광자 하나이다. 바닥 상태에도 요동이 있다.

| 주요 식 | 쓰임 |
|---|---|
| $\hat x=\tfrac{x_0}{\sqrt2}(\hat{a}+\hat{a}^\dagger)$, $\hat p=\tfrac{\hbar}{i\sqrt2x_0}(\hat{a}-\hat{a}^\dagger)$ | 연산자 바꾸기 |
| $[\hat{a},\hat{a}^\dagger]=1$, $\hat H=\hbar\omega(\hat{a}^\dagger\hat{a}+\tfrac12)$ | 대수적 풀이의 출발점 |
| $\lvert n\rangle=(\hat{a}^\dagger)^n\lvert0\rangle/\sqrt{n!}$ | 고유 상태 만들기 |
| $\langle x^2\rangle_n=(n+\tfrac12)x_0^2$, $\langle p^2\rangle_n=(n+\tfrac12)\hbar^2/x_0^2$ | 퍼짐, 비리얼 |
| $\hat{a}(t)=\hat{a}e^{-i\omega t}$ | 시간 변화 |
| $\lvert\alpha\rangle=e^{-\lvert\alpha\rvert^2/2}\sum\alpha^n\lvert n\rangle/\sqrt{n!}$, $P(n)$ 푸아송 | 결맞는 상태 |
| $g_N=(N+1)(N+2)/2$ | 3차원 축퇴도 |
| $E_n=(n+\tfrac12)\hbar\omega-q^2\mathcal{E}^2/2m\omega^2$ | 전기장 속 진동자 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 사다리 연산자(ladder operator) | 에너지 고유 상태를 한 칸씩 올리거나 내리는 연산자 $\hat{a}^\dagger$, $\hat{a}$ |
| 올림 연산자·생성 연산자 | $\hat{a}^\dagger$: 에너지를 $\hbar\omega$ 올린다, 양자(포논·광자)를 하나 만든다 |
| 내림 연산자·소멸 연산자 | $\hat{a}$: 에너지를 $\hbar\omega$ 내린다, 양자를 하나 없앤다 |
| 수 연산자(number operator) | $\hat N=\hat{a}^\dagger\hat{a}$, 고유값 $n=0,1,2,\dots$ |
| 수 상태 | $\hat N$ 의 고유 상태 $\lvert n\rangle$, 에너지 고유 상태 |
| 에르미트 수반 | $\langle\phi\vert\hat A\psi\rangle=\langle\hat A^\dagger\phi\vert\psi\rangle$ 인 연산자 $\hat A^\dagger$ |
| 영점 에너지 | 바닥 상태의 에너지 $\tfrac12\hbar\omega$, 교환 관계의 결과 |
| 최소 불확정성 상태 | $\sigma_x\sigma_p=\hbar/2$ 를 만족하는 상태(진동자의 바닥 상태, 결맞는 상태) |
| 결맞는 상태(coherent state) | $\hat{a}$ 의 고유 상태, 고전 진동처럼 퍼지지 않고 왕복하는 파동 묶음 |
| 변위 연산자 | 바닥 상태를 위상 공간에서 옮겨 결맞는 상태를 만드는 $\exp(\alpha\hat{a}^\dagger-\alpha^*\hat{a})$ |
| 등방 진동자 | 모든 방향의 진동수가 같은 진동자, 축퇴도 $(N+1)(N+2)/2$ |
| 편극률 | 유도 쌍극자와 전기장의 비, 진동자에서 $q^2/m\omega^2$ |
| 뜨거운 띠(hot band) | 들뜬 진동 상태에서 출발하는 흡수 |
| 포논(phonon) | 격자 진동의 기준 방식 하나를 한 칸 들뜨게 한 양자 |
| 광자(photon) | 전자기장의 방식 하나를 한 칸 들뜨게 한 양자 |
| 진공 요동 | 양자가 하나도 없는 바닥 상태에서도 남는 장(위치)의 퍼짐 |

### 다음 단원으로

이 단원은 교환 관계 하나와 '노름은 음수가 아니다'라는 조건으로 스펙트럼 전체를 얻었다. 다음 단원 「각운동량」에서는 같은 방법을 세 성분이 서로 교환하지 않는 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 에 쓴다. 사다리 연산자 $\hat J_\pm$ 가 $m_j$ 를 한 칸씩 옮기고, 이번에는 사다리가 **위와 아래 모두에서** 끊겨야 한다는 조건에서 $j$ 가 정수나 반정수로 묶이는 것을 보게 된다. 2·3차원 진동자의 축퇴를 각운동량으로 분류하는 일(문제 16)도 그 단원에서 이어진다.
