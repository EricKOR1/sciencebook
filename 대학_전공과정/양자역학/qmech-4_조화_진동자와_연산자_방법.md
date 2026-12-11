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
(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger,\qquad (c\hat A)^\dagger=c^*\hat A^\dagger,\qquad (\hat A^\dagger)^\dagger=\hat A
$$

관측량 $\hat x$, $\hat p$ 는 에르미트($\hat x^\dagger=\hat x$, $\hat p^\dagger=\hat p$)이다. 이 단원에서 가장 많이 쓰는 사실은 **어떤 연산자든 $\hat A^\dagger\hat A$ 의 기댓값은 음수가 아니다**라는 것이다.

$$
\langle\psi\vert\hat A^\dagger\hat A\vert\psi\rangle=\langle\hat A\psi\vert\hat A\psi\rangle=\big\lVert\hat A\lvert\psi\rangle\big\rVert^2\ge0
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
P(n)=e^{-\lambda}\frac{\lambda^n}{n!},\qquad \sum_{n=0}^{\infty}P(n)=e^{-\lambda}e^{\lambda}=1,\qquad \langle n\rangle=\sigma_n^2=\lambda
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
\hat H=\frac{\hbar\omega}{2}\left(\hat\xi^2+\hat\pi^2\right),\qquad [\hat\xi,\hat\pi]=\frac{x_0}{x_0\hbar}[\hat x,\hat p]=i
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
> \hat{a}=\frac{1}{\sqrt2}\left(\frac{\hat x}{x_0}+\frac{ix_0}{\hbar}\hat p\right),\qquad
> \hat{a}^\dagger=\frac{1}{\sqrt2}\left(\frac{\hat x}{x_0}-\frac{ix_0}{\hbar}\hat p\right)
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
\hat x=\frac{x_0}{\sqrt2}\left(\hat{a}+\hat{a}^\dagger\right),\qquad
\hat p=\frac{\hbar}{i\sqrt2\,x_0}\left(\hat{a}-\hat{a}^\dagger\right)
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
\big\lVert\hat{a}\lvert\nu\rangle\big\rVert^2=\langle\nu\vert\hat{a}^\dagger\hat{a}\vert\nu\rangle=\nu\ge0,\qquad
\big\lVert\hat{a}^\dagger\lvert\nu\rangle\big\rVert^2=\langle\nu\vert\hat{a}\hat{a}^\dagger\vert\nu\rangle=\nu+1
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
\frac{1}{\sqrt2}\left(\xi+\frac{d}{d\xi}\right)\psi_0=0
\;\Rightarrow\;
\frac{d\psi_0}{d\xi}=-\xi\psi_0
\;\Rightarrow\;
\psi_0=Ce^{-\xi^2/2}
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

<!-- 그림 요청: 올림 연산자로 만든 파동 함수. 가로축 ξ(−4.5~4.5). ψ₀, ψ₁, ψ₂, ψ₃ (ψₙ = Hₙ(ξ)e^(−ξ²/2)/√(2ⁿn!√π), x₀ = 1)을 각각 세로로 E/ħω = 0.5, 1.5, 2.5, 3.5 높이에 기준선을 두고 그린다(진폭은 0.8배로 줄여 겹치지 않게). 포물선 ξ²/2 를 회색으로 함께 그리고, 이웃한 그래프 사이에 "â† = (ξ − d/dξ)/√2" 화살표를 넣는다. ψ₃ 의 마디 ξ = 0, ±1.22 에 점을 찍는다. -->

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
\langle x^2\rangle_n=\left(n+\tfrac12\right)x_0^2,\qquad \langle p^2\rangle_n=\left(n+\tfrac12\right)\frac{\hbar^2}{x_0^2},\qquad \langle x\rangle_n=\langle p\rangle_n=0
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
