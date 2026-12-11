# 양자역학 3. 양자역학의 형식 체계 — 상태는 벡터, 관측량은 에르미트 연산자, 측정은 투영이다
<!-- prev: qmech-2, qmech-1, umath-5, cmech-9, pchem-7 -->
<!-- next: qmech-4 -->

> [!NOTE]
> **이 단원의 범위**
> - 힐베르트 공간과 디랙 표기: 켓·브라, 안쪽 곱, 정규 직교 기저와 완전성 관계, 연산자의 행렬 표현과 기저 바꾸기
> - 관측량과 에르미트 연산자: 실수 고유값, 직교성과 완전성, 스펙트럼 분해와 연산자의 함수
> - 측정 가설과 통계적 해석: 보른 규칙, 축퇴가 있을 때의 확률, 측정 뒤의 상태(투영)
> - 연속 스펙트럼: 위치·운동량 표현, $\langle x\vert p\rangle$ 와 푸리에 변환, 디랙 델타 정규화, 병진 연산자
> - 교환자, 양립하는 관측량과 공통 고유 상태, 일반화된 불확정성 원리의 증명과 등호 조건
> - 에너지–시간 불확정성(만델스탐–탐 관계와 직교 시간), 시간 전개 연산자, 슈뢰딩거 묘사와 하이젠베르크 묘사
> - 2준위계의 행렬 역학: 암모니아 분자, 결합된 두 우물, 중성미자 진동

**학습 목표**

1. 상태를 켓 $\lvert\psi\rangle$ 로, 파동 함수를 그 성분 $\langle x\vert\psi\rangle$ 로 이해하고, 완전성 관계 $\sum_n\lvert n\rangle\langle n\vert=\hat 1$ 를 끼워 넣어 안쪽 곱·행렬 원소·기저 바꾸기를 계산할 수 있다.
2. 에르미트 연산자의 고유값이 실수이고 고유 벡터가 직교함을 디랙 표기로 증명하고, 스펙트럼 분해로 연산자의 함수($\sqrt{\hat A}$, $e^{-i\hat Ht/\hbar}$)를 계산할 수 있다.
3. 측정 가설(고유값, 보른 규칙, 투영)을 축퇴가 있는 경우까지 적용해 확률·기댓값·측정 뒤의 상태를 구하고, 차례로 이어지는 측정의 결과를 예측할 수 있다.
4. $\langle x\vert p\rangle=e^{ipx/\hbar}/\sqrt{2\pi\hbar}$ 를 유도하고, 위치·운동량 표현 사이를 푸리에 변환으로 오가며 두 표현에서 연산자가 어떤 꼴인지 설명할 수 있다.
5. 교환하는 관측량이 공통 고유 기저를 가짐을 증명하고, 일반화된 불확정성 원리 $\sigma_A\sigma_B\ge\tfrac12\lvert\langle[\hat A,\hat B]\rangle\rvert$ 와 그 강화된 꼴을 증명해 등호 조건으로 최소 불확정 상태를 찾을 수 있다.
6. 시간 전개 연산자로 상태를 굴리고, 하이젠베르크 운동 방정식과 만델스탐–탐 관계로 기댓값의 변화 속도와 에너지 퍼짐의 관계를 정량적으로 다룰 수 있다.
7. 2준위계의 해밀토니안 행렬을 대각화해 준위의 갈라짐과 섞임각, 바닥 상태 사이를 오가는 확률 $\sin^22\theta\,\sin^2(\Delta E\,t/2\hbar)$ 를 유도하고, 암모니아와 중성미자 진동에 적용할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 파동 함수의 전개·기댓값·운동량 공간(양자역학 1·2), 가설과 로버트슨 부등식(물리화학 7), 에르미트 행렬(수학 도구 5), 푸아송 괄호(고전역학 9) |
| STEP 2. 기초 다지기 | 복소 벡터의 안쪽 곱, 2×2 에르미트 행렬의 대각화, 행렬의 지수 함수, 델타 함수의 적분 표현 |
| STEP 3. 핵심 개념 | 켓과 브라 → 연산자와 행렬 → 에르미트 연산자 → 측정 가설 → 위치·운동량 표현 → 교환자와 양립성 → 불확정성 원리 → 에너지–시간 → 시간 전개 연산자 → 하이젠베르크 묘사 → 2준위계 |
| STEP 4. 오개념 바로잡기 | "켓은 파동 함수이다", "교환하지 않으면 공통 고유 상태가 하나도 없다", "$\Delta E\Delta t$ 는 로버트슨 부등식의 한 경우이다" 같은 착각 |
| STEP 5. 대학원·연구로 | 밀도 연산자와 섞인 상태, 상호작용 묘사와 다이슨 급수 |
| STEP 6. 생활·산업·진로 | 암모니아 메이저와 원자 시계, 중성미자 진동 실험, 양자 키 분배, 반도체 양자 점 큐비트 |

---

## 🗺️ 단원 들어가기

편광 필터 두 장을 직각으로 겹치면 빛이 하나도 지나가지 못한다. 그런데 그 사이에 45° 기울인 필터 한 장을 **더 끼우면** 빛이 다시 지나간다. 필터를 더했는데 빛이 늘었다. 광자 하나씩 보내도 마찬가지이다. 가운데 필터를 지난 광자는 '수평으로 편광되어 있었다'는 과거를 잊고 '45° 로 편광된' 새 상태가 되었기 때문이다. 측정은 상태를 **어떤 방향으로 투영하는** 일이고, 어느 방향들로 재느냐(기저)에 따라 답이 달라진다.

앞의 두 단원에서는 파동 함수 $\psi(x)$ 를 다루었다. 무한 우물의 고유 함수로 처음 상태를 전개했고, 기댓값을 적분으로 계산했고, 같은 상태를 운동량 공간의 $\phi(p)$ 로 다시 썼다. 이 계산들은 모두 같은 뼈대를 가진다. **상태는 벡터이고, $\psi(x)$ 와 $\phi(p)$ 와 전개 계수 $c_n$ 은 같은 벡터를 서로 다른 기저로 본 성분**이다. 이 단원은 그 뼈대를 디랙(Dirac)의 표기로 드러낸다. 그러면 무한 차원의 함수 공간에서도 수학 도구 5의 선형대수가 거의 그대로 작동하고, 편광·암모니아·중성미자처럼 파동 함수가 필요 없는 계도 같은 규칙으로 계산된다.

```mermaid
flowchart LR
    A["상태 = 켓<br/>힐베르트 공간의 벡터"] --> B["기저와 성분<br/>완전성 관계"]
    B --> C["연산자 = 행렬<br/>에르미트 = 관측량"]
    C --> D["측정 가설<br/>보른 규칙과 투영"]
    B --> E["연속 기저<br/>위치·운동량 표현"]
    C --> F["교환자<br/>양립성"]
    F --> G["일반화된<br/>불확정성 원리"]
    C --> H["시간 전개 연산자<br/>U = exp(−iHt/ħ)"]
    H --> I["슈뢰딩거 묘사와<br/>하이젠베르크 묘사"]
    G --> J["에너지–시간<br/>불확정성"]
    H --> K["2준위계<br/>암모니아·중성미자"]
    F --> L["다음 단원<br/>사다리 연산자"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 양자역학 1 「파동 함수와 슈뢰딩거 방정식」 | 기댓값 $\int\Psi^*\hat Q\Psi\,dx$, 운동량 공간 $\phi(p)$, 파스발 정리, 위치–운동량 불확정성의 푸리에 증명, $d\langle Q\rangle/dt=\langle[\hat Q,\hat H]\rangle/i\hbar$ | 같은 내용을 켓·브라로 다시 쓰고, $\psi(x)=\langle x\vert\psi\rangle$, $\phi(p)=\langle p\vert\psi\rangle$ 로 한 상태의 두 성분으로 통일, 임의의 두 관측량으로 일반화 |
| 양자역학 2 「1차원 퍼텐셜 문제」 | 무한 우물 고유 함수의 직교성·완전성과 전개, 이중 우물의 터널 갈라짐(암모니아 뒤집힘) | 직교성·완전성을 에르미트 연산자의 일반 정리로, 이중 우물을 2×2 행렬 하나로 |
| 물리화학 7 「양자역학의 기초」 | 에르미트 연산자의 두 정리, 가설 여섯 개, 로버트슨 부등식, 에너지–시간 관계와 선 너비 | 축퇴가 있는 측정, 공통 고유 기저의 증명, 슈뢰딩거 항을 더한 강화된 부등식과 등호 조건, 에너지–시간 관계의 정확한 유도 |
| 수학 도구 5 「선형대수」 | 고유값·고유벡터, 에르미트 행렬의 스펙트럼 정리, 유니터리 변환, 행렬 함수 | 무한 차원의 켓 공간과 연속 기저, 유니터리 시간 전개 |
| 수학 도구 8 「편미분방정식과 특수 함수」 | 직교 함수 전개, 연산자와 교환자, 디랙 델타 함수 | 연속 고유값의 델타 정규화, 위치 기저 $\lvert x\rangle$ |
| 고전역학 9 「해밀턴 역학과 비선형 동역학」 | 푸아송 괄호, $df/dt=\{f,H\}$, 교환자와의 대응표 | 대응표의 오른쪽 열을 하이젠베르크 운동 방정식으로 세운다 |

이 단원부터 상태는 디랙 표기로 쓴다. 연산자에는 늘 모자를 씌우고($\hat x$, $\hat p$, $\hat H$), 디랙 괄호 안에서도 그렇게 한다. 표준 편차는 앞 단원과 같이 $\sigma_A$ 로 쓴다.

### 준비 운동 (사전 진단)

**Q1.** 무한 우물($0<x<a$)의 고유 함수 $\psi_n=\sqrt{2/a}\,\sin(n\pi x/a)$ 로 $\Psi(x,0)=\tfrac{1}{\sqrt2}(\psi_1+i\psi_2)$ 를 썼다. 에너지를 재면 무엇이 어떤 확률로 나오는가?

**Q2.** 수학 도구 5의 에르미트 행렬 $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ 의 고유값과 정규화된 고유벡터를 구하시오.

**Q3.** 복소 벡터 $\mathbf{u}=(1,i)/\sqrt2$ 와 $\mathbf{v}=(1,-i)/\sqrt2$ 는 직교하는가? 켤레를 빠뜨리고 계산하면 어떻게 되는가?

**Q4.** 고전역학 9의 대응 $\{A,B\}\to[\hat A,\hat B]/i\hbar$ 로 $\{x,p\}=1$ 을 옮기면 어떤 교환자가 되는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $E_1$ 과 $E_2=4E_1$ 이 각각 $\lvert1/\sqrt2\rvert^2=\tfrac12$, $\lvert i/\sqrt2\rvert^2=\tfrac12$ 의 확률로 나온다. 계수의 위상($i$)은 에너지 확률에 영향을 주지 않지만, ⑦에서 보듯 다른 관측량의 확률에는 영향을 준다.

**Q2.** 대각합 2, 행렬식 0이므로 고유값 0, 2. $\lambda=2$: $(1,1)/\sqrt2$, $\lambda=0$: $(1,-1)/\sqrt2$.

**Q3.** $\mathbf{u}^\dagger\mathbf{v}=\tfrac12[1+(-i)(-i)]=\tfrac12(1-1)=0$ 으로 직교한다. 켤레 없이 $1+i(-i)=2$ 로 계산하면 "평행하다"는 틀린 결론이 나온다.

**Q4.** $[\hat x,\hat p]=i\hbar$. 이 단원 ⑤에서는 거꾸로 이 교환자에서 $\langle x\vert p\rangle$ 와 $\hat p=-i\hbar\,d/dx$ 를 이끌어 낸다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 복소 벡터의 안쪽 곱 — 켤레가 붙는 까닭

수학 도구 5 '복소수의 켤레와 절댓값'에서 복소 벡터의 안쪽 곱은 $\mathbf{u}^\dagger\mathbf{v}=\sum_iu_i^*v_i$ 였다. 켤레를 붙이는 까닭은 하나이다. 자기 자신과의 안쪽 곱 $\sum\lvert u_i\rvert^2$ 이 **0 이상의 실수**여서 길이가 될 수 있어야 하기 때문이다. 그 대가로 안쪽 곱은 순서를 바꾸면 켤레가 된다: $\mathbf{v}^\dagger\mathbf{u}=(\mathbf{u}^\dagger\mathbf{v})^*$. 또 앞자리 벡터를 $c$ 배 하면 안쪽 곱은 $c^*$ 배가 된다(켤레 선형).

#### 디딤 예제 1 — 슈바르츠 부등식 확인

$\mathbf{u}=(1,\,2i)$, $\mathbf{v}=(3,\,1+i)$ 에서 $\lvert\mathbf{u}^\dagger\mathbf{v}\rvert^2\le(\mathbf{u}^\dagger\mathbf{u})(\mathbf{v}^\dagger\mathbf{v})$ 를 확인하시오.

**풀이** $\mathbf{u}^\dagger\mathbf{v}=1\cdot3+(-2i)(1+i)=3-2i+2=5-2i$, $\lvert\cdot\rvert^2=29$. $\mathbf{u}^\dagger\mathbf{u}=1+4=5$, $\mathbf{v}^\dagger\mathbf{v}=9+2=11$, 곱 55. $29\le55$ 로 성립한다. 등호는 두 벡터가 평행할 때뿐이다. ⑦의 불확정성 원리는 이 부등식 하나에서 나온다.

### 디딤돌 2. 2×2 에르미트 행렬의 대각화 — 평균과 반차이

양자역학에서 가장 자주 대각화하는 행렬은 2×2이다. 고전역학 9 디딤돌 3처럼 대각합과 행렬식만으로 고유값이 나온다. 실수 대각 원소 $E_1$, $E_2$ 와 실수 비대각 원소 $-A$ 를 가진 행렬은 평균 $\bar E=\tfrac12(E_1+E_2)$ 와 반차이 $\delta=\tfrac12(E_2-E_1)$ 로 쓰면 깔끔하다.

$$
\begin{pmatrix}E_1&-A\\-A&E_2\end{pmatrix}
\ \Longrightarrow\
E_\mp=\bar E\mp\sqrt{\delta^2+A^2}
$$

낮은 고유값의 고유벡터는 $(\cos\theta,\ \sin\theta)$, 높은 고유값의 것은 $(-\sin\theta,\ \cos\theta)$ 이고, **섞임각** $\theta$ 는 $\tan2\theta=A/\delta$ ($0\le2\theta\le\pi$) 로 정해진다. 수학 도구 5 예제 10의 두 오비탈 섞임과 같은 계산이다. $\delta=0$ 이면 $\theta=45°$ 로 반반 섞이고, $\lvert\delta\rvert\gg A$ 이면 거의 섞이지 않는다.

#### 디딤 예제 2 — 섞임각 구하기

$E_1=1.0$, $E_2=3.0$, $A=1.0$ (단위는 eV)일 때 두 고유값과 섞임각을 구하시오.

**풀이** $\bar E=2.0$, $\delta=1.0$, $\sqrt{\delta^2+A^2}=\sqrt2$ 이므로 $E_\mp=2.0\mp1.414=0.586,\ 3.414\ \mathrm{eV}$. $\tan2\theta=1$ 에서 $2\theta=45°$, $\theta=22.5°$. 낮은 상태는 $\cos^2\theta=0.854$ 의 확률로 첫째 기저 상태에 있다. 대각 원소가 갈라져 있을수록 비대각 원소는 고유값을 덜 밀어낸다.

### 디딤돌 3. 행렬의 지수 함수

수학 도구 5 '대각화와 행렬 함수'에서 $f(A)=Uf(D)U^\dagger$ 로 행렬의 함수를 정의했다. 시간 전개 연산자 $e^{-i\hat Ht/\hbar}$ 가 바로 이것이다. 특히 **제곱이 단위 행렬인** 행렬 $M$($M^2=1$)에는 지름길이 있다. 테일러 급수에서 짝수 거듭제곱은 1, 홀수 거듭제곱은 $M$ 이 되므로

$$
e^{i\alpha M}=\cos\alpha\;1+i\sin\alpha\;M
$$

이다(오일러 공식의 행렬판).

#### 디딤 예제 3 — 뒤바꿈 행렬의 지수 함수

$M=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 에 대해 $e^{i\alpha M}$ 을 쓰고, 유니터리임을 확인하시오.

**풀이** $M^2=1$ 이므로 $e^{i\alpha M}=\begin{pmatrix}\cos\alpha&i\sin\alpha\\i\sin\alpha&\cos\alpha\end{pmatrix}$. 첫 열의 길이 제곱 $\cos^2\alpha+\sin^2\alpha=1$, 두 열의 안쪽 곱 $\cos\alpha\,(i\sin\alpha)+(-i\sin\alpha)\cos\alpha=0$ 이므로 유니터리이다. ⑪에서 $\alpha=At/\hbar$ 로 놓으면 이 행렬이 암모니아 분자의 시간 변화가 된다.

### 디딤돌 4. 디랙 델타 함수와 그 적분 표현

수학 도구 8 '디랙 델타 함수'에서 $\int f(x)\delta(x-x_0)dx=f(x_0)$ 를 보았고, 양자역학 1 디딤돌 3에서 적분 표현을 썼다.

$$
\int_{-\infty}^{\infty}e^{i(p-p')x/\hbar}\,dx=2\pi\hbar\;\delta(p-p')
$$

연속 기저의 '직교성'은 크로네커 델타 $\delta_{mn}$ 대신 이 디랙 델타로 쓰인다. 차원에 주의한다. $\delta(p-p')$ 는 $1/p$ 의 차원을 가진다.

#### 디딤 예제 4 — 델타 함수의 척도 바꾸기

$\delta(k-k')$ 와 $\delta(p-p')$ ($p=\hbar k$) 의 관계를 쓰시오.

**풀이** $\delta(ax)=\delta(x)/\lvert a\rvert$ 이므로 $\delta(p-p')=\delta(\hbar(k-k'))=\delta(k-k')/\hbar$. 같은 평면파를 파수로 정규화하느냐 운동량으로 정규화하느냐에 따라 정규화 상수가 $\sqrt\hbar$ 만큼 달라진다. ⑤에서 $\langle x\vert p\rangle$ 의 $1/\sqrt{2\pi\hbar}$ 가 이렇게 정해진다.

---

## STEP 3. 📘 핵심 개념

### ① 힐베르트 공간과 디랙 표기 — 켓, 브라, 안쪽 곱

#### 상태는 벡터이다

양자역학 1에서 슈뢰딩거 방정식이 **선형**이라는 것을 보았다. 두 해 $\Psi_1$, $\Psi_2$ 의 아무 선형 결합 $c_1\Psi_1+c_2\Psi_2$ 도 해이다. 더하고 복소수배 할 수 있는 대상의 모임이 곧 **벡터 공간**(수학 도구 5 '벡터 공간과 기저')이다. 디랙은 물리적 상태를 이 공간의 벡터로 보고, 그 벡터를 **켓**(ket) $\lvert\psi\rangle$ 으로 썼다. 켓은 특정한 좌표(위치, 운동량, 에너지 준위)를 고르기 **전의** 상태 자체이다. 화살표가 좌표축을 정하기 전에도 존재하는 것과 같다.

켓마다 짝이 되는 **브라**(bra) $\langle\psi\rvert$ 가 있다. 유한 차원에서 켓이 열벡터라면 브라는 그 켤레 전치인 행벡터이다. 브라와 켓을 맞붙이면 **안쪽 곱**(inner product) $\langle\phi\vert\psi\rangle$ 이 된다('괄호' bracket을 반으로 쪼개 bra와 ket이라 부른다). 안쪽 곱은 디딤돌 1의 성질을 그대로 가진다.

| 성질 | 식 | 뜻 |
|---|---|---|
| 켤레 대칭 | $\langle\phi\vert\psi\rangle=\langle\psi\vert\phi\rangle^*$ | 순서를 바꾸면 켤레 |
| 오른쪽 선형 | $\langle\phi\vert(a\psi_1+b\psi_2)\rangle=a\langle\phi\vert\psi_1\rangle+b\langle\phi\vert\psi_2\rangle$ | 켓 자리는 선형 |
| 왼쪽 켤레 선형 | $\lvert\phi\rangle\to c\lvert\phi\rangle$ 이면 $\langle\phi\rvert\to c^*\langle\phi\rvert$ | 브라 자리는 켤레 선형 |
| 양의 정부호 | $\langle\psi\vert\psi\rangle\ge0$, 0은 $\lvert\psi\rangle=0$ 일 때만 | 길이 $\lVert\psi\rVert=\sqrt{\langle\psi\vert\psi\rangle}$ |
| 슈바르츠 부등식 | $\lvert\langle\phi\vert\psi\rangle\rvert^2\le\langle\phi\vert\phi\rangle\langle\psi\vert\psi\rangle$ | 등호는 평행할 때만 |

안쪽 곱이 정의되고, 길이가 유한한 벡터의 무한 수열이 수렴하면 그 극한도 공간 안에 있는(완비성) 벡터 공간을 **힐베르트 공간**(Hilbert space)이라 한다. 1차원 입자의 상태 공간은 제곱 적분 가능한 함수의 공간이고, 안쪽 곱은 양자역학 1·2에서 써 온 적분이다.

$$
\langle\phi\vert\psi\rangle=\int_{-\infty}^{\infty}\phi^*(x)\,\psi(x)\,dx
$$

물리적 상태는 정규화된 켓 $\langle\psi\vert\psi\rangle=1$ 로 나타낸다. 또 $\lvert\psi\rangle$ 와 $e^{i\alpha}\lvert\psi\rangle$ 는 어떤 측정에서도 같은 확률을 주므로(④) **같은 상태**이다. 전체 위상은 의미가 없고, 중첩 안의 **상대** 위상만 의미가 있다.

#### 정규 직교 기저와 성분

서로 직교하고 길이가 1인 켓들 $\{\lvert n\rangle\}$, 곧 $\langle m\vert n\rangle=\delta_{mn}$ 이 공간을 다 채우면(아무 켓이나 이들의 결합으로 쓸 수 있으면) **정규 직교 기저**라 한다. 그러면

$$
\lvert\psi\rangle=\sum_nc_n\lvert n\rangle,
\qquad
c_n=\langle n\vert\psi\rangle
$$

이다. 둘째 식은 첫 식에 $\langle m\rvert$ 를 곱하고 직교성을 쓰면 나온다. 무한 우물이라면 $\lvert n\rangle$ 은 고유 함수 $\psi_n(x)$ 가 나타내는 켓이고, $c_n=\langle n\vert\psi\rangle=\int\psi_n^*\psi\,dx$ 는 「1차원 퍼텐셜 문제」에서 처음 상태를 전개할 때 계산한 바로 그 계수이다. 두 켓의 안쪽 곱과 길이는 성분으로 쓰면 수학 도구 5의 공식이 된다.

$$
\langle\phi\vert\psi\rangle=\sum_nb_n^*c_n,
\qquad
\langle\psi\vert\psi\rangle=\sum_n\lvert c_n\rvert^2=1
$$

($b_n=\langle n\vert\phi\rangle$.) 파동 함수의 적분과 성분의 합은 같은 안쪽 곱을 서로 다른 기저에서 계산한 것이다. 이것을 수학적으로 보증하는 것이 ②의 완전성 관계이다.

<!-- 그림 요청: 디랙 표기의 기하. 2차원 실수 평면에 길이 1인 화살표 |ψ⟩(x축에서 35°)를 그린다. 두 정규 직교 기저를 겹쳐 그린다: 검은 축 {|1⟩, |2⟩}(가로·세로)와 파란 축 {|1′⟩, |2′⟩}(가로축에서 30° 돌린 것). |ψ⟩에서 각 축으로 내린 수선의 발을 점선으로 표시하고, 성분 ⟨1|ψ⟩ = cos35° = 0.819, ⟨2|ψ⟩ = sin35° = 0.574, ⟨1′|ψ⟩ = cos5° = 0.996, ⟨2′|ψ⟩ = sin5° = 0.087을 적는다. 오른쪽 아래에 "같은 켓, 다른 성분"이라고 적는다. -->

#### 예제 1 — 무한 우물 상태의 성분과 안쪽 곱

무한 우물의 두 상태 $\lvert\alpha\rangle=\tfrac{1}{\sqrt5}(\lvert1\rangle+2i\lvert2\rangle)$, $\lvert\beta\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle-\lvert3\rangle)$ 에서 (1) 두 켓이 정규화되었음을 확인하고, (2) $\langle\alpha\vert\beta\rangle$ 와 $\langle\beta\vert\alpha\rangle$ 를, (3) $\lvert\gamma\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle+i\lvert2\rangle)$ 에 대해 $\lvert\langle\gamma\vert\alpha\rangle\rvert^2$ 을 구하시오. (4) $\lvert\alpha\rangle$ 의 파동 함수 $\langle x\vert\alpha\rangle$ 를 쓰시오.

**풀이**
(1) $\langle\alpha\vert\alpha\rangle=\tfrac15(1+\lvert2i\rvert^2)=1$, $\langle\beta\vert\beta\rangle=\tfrac12(1+1)=1$.
(2) 브라는 성분에 켤레를 취한다: $\langle\alpha\rvert=\tfrac{1}{\sqrt5}(\langle1\rvert-2i\langle2\rvert)$. 공통 성분은 $\lvert1\rangle$ 뿐이므로 $\langle\alpha\vert\beta\rangle=\tfrac{1}{\sqrt{10}}=0.316$, $\langle\beta\vert\alpha\rangle=0.316$ (실수라 켤레가 같다).
(3) $\langle\gamma\vert\alpha\rangle=\tfrac{1}{\sqrt{10}}\big[1+(-i)(2i)\big]=\tfrac{3}{\sqrt{10}}$, $\lvert\cdot\rvert^2=0.9$.
(4) ⑤에서 정식화하지만, $\langle x\vert n\rangle=\psi_n(x)$ 이므로 $\langle x\vert\alpha\rangle=\sqrt{\tfrac{2}{5a}}\left[\sin\tfrac{\pi x}{a}+2i\sin\tfrac{2\pi x}{a}\right]$.

**의미** (3)에서 $\lvert\gamma\rangle$ 를 $\tfrac{1}{\sqrt2}(\lvert1\rangle-i\lvert2\rangle)$ 로 바꾸면 $\langle\gamma\vert\alpha\rangle=\tfrac{1}{\sqrt{10}}(1-2)$, 겹침 확률이 0.1로 떨어진다. 두 켓의 에너지 확률 분포는 똑같지만(성분의 크기가 같다) 상대 위상이 다르면 다른 상태이고, 다른 측정에서 구별된다.

#### ✔ 바로 확인

1. (O/X) $\lvert\psi\rangle$ 와 $-\lvert\psi\rangle$ 는 물리적으로 다른 상태이다.
2. $\lvert\psi\rangle=3\lvert1\rangle+4i\lvert2\rangle$ 를 정규화하시오.
3. 빈칸: $\langle\phi\vert\psi\rangle^*=(\quad)$.

<details>
<summary>정답</summary>

1. X — 전체 위상 $e^{i\pi}$ 만 다르므로 모든 측정 확률이 같다.
2. $\tfrac15(3\lvert1\rangle+4i\lvert2\rangle)$ — 길이 제곱이 $9+16=25$.
3. $\langle\psi\vert\phi\rangle$

</details>

### ② 연산자와 행렬 표현 — 완전성 관계를 끼워 넣는 기술

#### 선형 연산자와 행렬 원소

선형 연산자 $\hat A$ 는 켓을 켓으로 보낸다: $\hat A\lvert\psi\rangle=\lvert\psi'\rangle$. 기저 $\{\lvert n\rangle\}$ 에서 $\hat A$ 는 **행렬 원소**

$$
A_{mn}=\langle m\vert\hat A\vert n\rangle
$$

로 완전히 정해진다. $\lvert\psi'\rangle$ 의 성분은 $c'_m=\sum_nA_{mn}c_n$ 으로, 행렬 곱 그대로이다. 하이젠베르크가 1925년에 처음 세운 '행렬 역학'은 이 행렬로만 쓴 양자역학이었다.

**에르미트 수반**(Hermitian adjoint) $\hat A^\dagger$ 은 모든 켓에 대해 $\langle\phi\vert\hat A^\dagger\vert\psi\rangle=\langle\psi\vert\hat A\vert\phi\rangle^*$ 를 만족하는 연산자로, 행렬로는 켤레 전치이다. 켓 $\hat A\lvert\psi\rangle$ 의 브라는 $\langle\psi\rvert\hat A^\dagger$ 이고, $(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger$ 이다.

#### 바깥 곱, 투영 연산자, 완전성 관계

켓 뒤에 브라를 붙인 $\lvert a\rangle\langle b\rvert$ 를 **바깥 곱**(outer product)이라 한다. 이것은 숫자가 아니라 연산자이다: $(\lvert a\rangle\langle b\rvert)\lvert\psi\rangle=\lvert a\rangle\,\langle b\vert\psi\rangle$. 특히 정규화된 켓으로 만든 $\hat P_n=\lvert n\rangle\langle n\rvert$ 은 $\lvert n\rangle$ 방향으로의 **투영 연산자**이다. $\hat P_n^2=\hat P_n$ (두 번 투영해도 같다), $\hat P_n^\dagger=\hat P_n$ 이다.

전개식 $\lvert\psi\rangle=\sum_n\lvert n\rangle\langle n\vert\psi\rangle$ 은 모든 $\lvert\psi\rangle$ 에 대해 성립하므로 연산자 등식으로 쓸 수 있다.

> [!IMPORTANT]
> **완전성 관계**(closure relation)
> $$
> \sum_n\lvert n\rangle\langle n\rvert=\hat 1
> $$
> 기저의 투영 연산자를 모두 더하면 단위 연산자이다. 어떤 식 한가운데에든 $\hat 1$ 을 끼워 넣을 수 있으므로, 이 한 줄이 디랙 표기 계산의 거의 모든 기술이다.

예를 들어 $\langle\phi\vert\psi\rangle=\langle\phi\vert\hat 1\vert\psi\rangle=\sum_n\langle\phi\vert n\rangle\langle n\vert\psi\rangle=\sum_nb_n^*c_n$ 이고, $\langle m\vert\hat A\hat B\vert n\rangle=\sum_kA_{mk}B_{kn}$ 은 행렬 곱이다. 연산자 자신도 $\hat A=\hat 1\hat A\hat 1=\sum_{m,n}A_{mn}\lvert m\rangle\langle n\rvert$ 로 펼쳐진다.

#### 기저 바꾸기

다른 정규 직교 기저 $\{\lvert n'\rangle\}$ 이 있으면 새 성분은 $c'_m=\langle m'\vert\psi\rangle=\sum_n\langle m'\vert n\rangle c_n$ 이다. 변환 행렬 $S_{mn}=\langle m'\vert n\rangle$ 은 **유니터리**이다: $(SS^\dagger)_{mk}=\sum_n\langle m'\vert n\rangle\langle n\vert k'\rangle=\langle m'\vert k'\rangle=\delta_{mk}$ (가운데에 완전성 관계). 연산자의 행렬은 $A'=SAS^\dagger$ 로 바뀐다. 수학 도구 5 '직교·유니터리 변환'의 닮음 변환이며, 고유값·대각합·행렬식은 기저와 무관하다.

#### 예제 2 — 무한 우물 기저에서 본 $\hat x$ 와 $\hat p$ 의 행렬

무한 우물($0<x<a$) 고유 함수 기저에서 $x_{mn}=\langle m\vert\hat x\vert n\rangle$, $p_{mn}=\langle m\vert\hat p\vert n\rangle$ 은 다음과 같다(적분 $\int_0^a\psi_m x\psi_n dx$ 와 $\int_0^a\psi_m(-i\hbar\psi_n')dx$ 로 계산).

$$
\begin{aligned}
x_{nn}&=\frac a2,\qquad
x_{mn}=-\frac{8a\,mn}{\pi^2(m^2-n^2)^2}\ \ (m+n\ \text{홀수})\\
p_{mn}&=\frac{4i\hbar\,mn}{a\,(n^2-m^2)}\ \ (m+n\ \text{홀수})
\end{aligned}
$$

$m+n$ 이 짝수인 비대각 원소는 0이다. (1) 1, 2번 상태만 남긴 2×2 행렬 $X$, $P$ 를 쓰고 에르미트임을 확인하시오. (2) $XP-PX$ 를 계산해 $i\hbar\,\hat 1$ 과 비교하시오.

**풀이**
(1) $x_{12}=-\tfrac{16a}{9\pi^2}=-0.180a$, $p_{12}=\tfrac{4i\hbar\cdot2}{3a}=\tfrac{8i\hbar}{3a}$, $p_{21}=-\tfrac{8i\hbar}{3a}$.

$$
X=a\begin{pmatrix}0.5&-0.180\\-0.180&0.5\end{pmatrix},
\qquad
P=\frac{\hbar}{a}\begin{pmatrix}0&2.667i\\-2.667i&0\end{pmatrix}
$$

$X$ 는 실수 대칭, $P$ 는 순허수 반대칭이므로 둘 다 켤레 전치가 자기 자신이다.
(2) 곱을 계산하면 $XP-PX=i\hbar\begin{pmatrix}0.961&0\\0&-0.961\end{pmatrix}$ 이다. 첫 대각 원소는 $i\hbar$ 에 가깝지만 둘째는 부호가 반대이다.

**의미** 유한 행렬로는 $[\hat x,\hat p]=i\hbar\,\hat 1$ 을 결코 만들 수 없다. 교환자의 대각합은 언제나 0인데($\mathrm{tr}\,XP=\mathrm{tr}\,PX$), $i\hbar\,\hat 1$ 의 대각합은 $i\hbar N\ne0$ 이기 때문이다. 위치와 운동량의 상태 공간은 반드시 **무한 차원**이어야 한다. 기저를 많이 남길수록 왼쪽 위 원소들은 $i\hbar$ 에 다가가고, 잘라 낸 가장자리에서 오차가 몰린다(탐구 활동 A).

#### 예제 3 — 편광의 세 가지 기저

광자의 편광 상태 공간은 2차원이다. 수평·수직 편광 $\lvert H\rangle$, $\lvert V\rangle$ 을 기저로 삼고, 대각선 편광 $\lvert D\rangle=\tfrac{1}{\sqrt2}(\lvert H\rangle+\lvert V\rangle)$, $\lvert A\rangle=\tfrac{1}{\sqrt2}(\lvert H\rangle-\lvert V\rangle)$ 과 원편광 $\lvert R\rangle=\tfrac{1}{\sqrt2}(\lvert H\rangle+i\lvert V\rangle)$, $\lvert L\rangle=\tfrac{1}{\sqrt2}(\lvert H\rangle-i\lvert V\rangle)$ 을 쓴다(어느 쪽을 '오른' 원편광이라 부를지는 분야마다 약속이 다르다). (1) $\{\lvert D\rangle,\lvert A\rangle\}$ 이 정규 직교임을 보이고 $HV$ 기저에서 $DA$ 기저로 가는 변환 행렬 $S$ 를 쓰시오. (2) $\lvert R\rangle$ 의 $DA$ 성분을 구하시오.

**풀이**
(1) $\langle D\vert A\rangle=\tfrac12(1-1)=0$, $\langle D\vert D\rangle=1$. $S_{mn}=\langle m'\vert n\rangle$ 이므로 $S=\tfrac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ (행: $D$, $A$ / 열: $H$, $V$). $S^\dagger S=1$ 이다.
(2) $\lvert R\rangle$ 의 $HV$ 성분은 $\tfrac{1}{\sqrt2}(1,i)$ 이다. $S$ 를 곱하면 $\tfrac12(1+i,\ 1-i)$. 두 성분의 크기 제곱은 모두 $\tfrac12$ 이다.

**의미** 원편광은 $HV$ 로 재든 $DA$ 로 재든 반반이다. 세 기저는 서로 "가장 멀리 떨어진"(한 기저의 상태가 다른 기저에서 늘 반반으로 갈리는) 짝을 이루며, STEP 6의 양자 키 분배가 바로 이 성질을 쓴다.

<!-- 그림 요청: 편광의 세 기저. 세 칸으로 나누어, 왼쪽 칸에 전기장 진동 방향 화살표로 |H⟩(가로)와 |V⟩(세로), 가운데 칸에 |D⟩(+45°)와 |A⟩(−45°), 오른쪽 칸에 |R⟩과 |L⟩을 서로 반대 방향으로 도는 원과 회전 화살표로 그린다. 각 칸 아래에 성분을 적는다: |D⟩ = (1, 1)/√2, |A⟩ = (1, −1)/√2, |R⟩ = (1, i)/√2, |L⟩ = (1, −i)/√2 (HV 기저). -->

#### ✔ 바로 확인

1. $\lvert a\rangle\langle b\rvert$ 는 숫자인가, 연산자인가?
2. 빈칸: 투영 연산자 $\hat P$ 는 $\hat P^2=(\quad)$ 를 만족한다.
3. (O/X) 유한 차원 행렬로도 $[\hat x,\hat p]=i\hbar\,\hat 1$ 을 만족하게 할 수 있다.

<details>
<summary>정답</summary>

1. 연산자 — 켓에 작용하면 $\lvert a\rangle$ 방향의 켓을 돌려준다. 숫자는 $\langle b\vert a\rangle$.
2. $\hat P$
3. X — 교환자의 대각합은 0이지만 $i\hbar\,\hat 1$ 의 대각합은 0이 아니다.

</details>

### ③ 관측량과 에르미트 연산자 — 실수 고유값, 직교성, 완전성

#### 에르미트 연산자의 두 정리

$\hat A^\dagger=\hat A$ 인 연산자를 **에르미트 연산자**라 한다. 물리화학 7 '에르미트 연산자'에서 적분으로 증명한 두 정리를 디랙 표기로 쓰면 한 줄씩이다. $\hat A\lvert a\rangle=a\lvert a\rangle$ 이라 하자.

- **고유값은 실수**: $a\langle a\vert a\rangle=\langle a\vert\hat A\vert a\rangle=\langle a\vert\hat A^\dagger\vert a\rangle^*=\langle a\vert\hat A\vert a\rangle^*=a^*\langle a\vert a\rangle$.
- **다른 고유값의 고유 켓은 직교**: $\langle a'\vert\hat A\vert a\rangle$ 를 오른쪽으로 작용시키면 $a\langle a'\vert a\rangle$, 왼쪽으로($\langle a'\rvert\hat A=a'\langle a'\rvert$, $a'$ 실수) 작용시키면 $a'\langle a'\vert a\rangle$. 따라서 $(a-a')\langle a'\vert a\rangle=0$.

같은 고유값에 고유 켓이 여럿이면(**축퇴**) 그 고유 공간 안에서 그람–슈미트로 직교하게 고른다. 이렇게 에르미트 연산자의 고유 켓은 정규 직교 집합 $\langle a_m\vert a_n\rangle=\delta_{mn}$ 을 이룬다.

#### 완전성 — 관측량의 조건

유한 차원에서는 수학 도구 5의 스펙트럼 정리가 고유 켓이 기저를 이룸(**완전성**)을 보증한다. 무한 차원에서는 그렇지 않을 수 있다. 그래서 양자역학은 "고유 켓들이 완전한 기저를 이루는 에르미트 연산자"를 **관측량**(observable)이라 부르고, 측정할 수 있는 물리량은 모두 관측량이라고 **가정**한다. 해밀토니안·위치·운동량은 이 조건을 만족하며, 위치·운동량처럼 고유값이 연속인 경우는 ⑤에서 다룬다. 무한 우물의 고유 함수가 완비임을 「1차원 퍼텐셜 문제」에서 푸리에 사인 급수로 확인한 것이 그 구체적인 예이다.

#### 스펙트럼 분해와 연산자의 함수

고유 켓이 완전하면 완전성 관계 $\sum_n\lvert a_n\rangle\langle a_n\rvert=\hat 1$ 을 $\hat A$ 의 오른쪽에 붙여

$$
\hat A=\sum_na_n\,\lvert a_n\rangle\langle a_n\rvert=\sum_na_n\hat P_n
$$

을 얻는다(**스펙트럼 분해**). 관측량은 "서로 수직인 방향들로 투영해서 각 방향에 실수(측정값)를 곱하는 일"을 한다. 축퇴된 고유값 $a$ 에는 그 고유 공간 전체로의 투영 $\hat P_a=\sum_{a_n=a}\lvert a_n\rangle\langle a_n\rvert$ 이 붙는다. 이 꼴에서 연산자의 함수가 자연스럽게 정의된다.

$$
f(\hat A)=\sum_nf(a_n)\,\lvert a_n\rangle\langle a_n\rvert
$$

$\hat A^2$, $\hat A^{-1}$, $e^{-i\hat Ht/\hbar}$ (⑨) 가 모두 이렇게 계산된다. 거듭제곱 급수로 정의한 것과 같은 결과이다.

| 연산자의 종류 | 정의 | 고유값 | 예 |
|---|---|---|---|
| 에르미트 | $\hat A^\dagger=\hat A$ | 실수 | $\hat H$, $\hat x$, $\hat p$ |
| 반에르미트 | $\hat A^\dagger=-\hat A$ | 순허수 | $d/dx$, $[\hat A,\hat B]$ ($\hat A$, $\hat B$ 에르미트) |
| 유니터리 | $\hat U^\dagger\hat U=\hat 1$ | 크기 1인 복소수 $e^{i\theta}$ | 시간 전개 $\hat U(t)$, 병진 $\hat T(a)$ |
| 투영 | $\hat P^2=\hat P=\hat P^\dagger$ | 0 또는 1 | $\lvert n\rangle\langle n\rvert$ |

#### 예제 4 — 2×2 관측량의 스펙트럼 분해

어떤 2준위계의 기저 $\{\lvert1\rangle,\lvert2\rangle\}$ 에서 관측량이 $A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$ (단위는 생략)으로 주어졌다. (1) 고유값과 정규화된 고유 켓을 구하시오. (2) 투영 연산자로 스펙트럼 분해를 쓰고 $\hat P_1+\hat P_2=\hat 1$ 을 확인하시오. (3) $\sqrt{\hat A}$ 를 행렬로 구하고 제곱해 확인하시오.

**풀이**
(1) $\mathrm{tr}A=5$, $\det A=6-\lvert1-i\rvert^2=4$ 이므로 $\lambda^2-5\lambda+4=0$, $\lambda=1,\ 4$.
$\lambda=4$: $-2u+(1-i)v=0$ 에서 $v=(1+i)u$, $\lvert a_4\rangle=\tfrac{1}{\sqrt3}(1,\ 1+i)$.
$\lambda=1$: $u+(1-i)v=0$ 에서 $\lvert a_1\rangle=\tfrac{1}{\sqrt6}(2,\ -1-i)$. 안쪽 곱 $\tfrac{1}{\sqrt{18}}[2+(-1+i)(1+i)]=\tfrac{1}{\sqrt{18}}(2-2)=0$ 으로 직교한다.
(2) $\hat P_4=\tfrac13\begin{pmatrix}1&1-i\\1+i&2\end{pmatrix}$, $\hat P_1=\tfrac13\begin{pmatrix}2&-1+i\\-1-i&1\end{pmatrix}$. 더하면 단위 행렬이고, $1\cdot\hat P_1+4\hat P_4=A$ 이다.
(3) $\sqrt{\hat A}=1\cdot\hat P_1+2\hat P_4=\tfrac13\begin{pmatrix}4&1-i\\1+i&5\end{pmatrix}$. 제곱하면 $\tfrac19\begin{pmatrix}16+2&9(1-i)\\9(1+i)&2+25\end{pmatrix}=A$.

**의미** 고유값이 모두 양수라서 $\sqrt{\hat A}$ 도 에르미트이다. 고유 기저에서는 함수를 대각 원소에 적용하기만 하면 되고, 원래 기저로 돌아올 때 투영 연산자가 그 일을 대신한다. ⑨에서 같은 방법으로 $e^{-i\hat Ht/\hbar}$ 를 만든다.

#### ✔ 바로 확인

1. (O/X) 두 에르미트 연산자의 곱 $\hat A\hat B$ 는 언제나 에르미트이다.
2. 고유값이 0, 1뿐인 에르미트 연산자는 무엇인가?
3. $\hat A=\sum_na_n\lvert a_n\rangle\langle a_n\rvert$ 일 때 $\hat A^{-1}$ 이 존재할 조건은?

<details>
<summary>정답</summary>

1. X — $(\hat A\hat B)^\dagger=\hat B\hat A$ 이므로 두 연산자가 교환할 때만 에르미트이다.
2. 투영 연산자 — $\hat P^2=\hat P$ 이면 고유값 $\lambda^2=\lambda$.
3. 0인 고유값이 없을 것 — $\hat A^{-1}=\sum a_n^{-1}\lvert a_n\rangle\langle a_n\rvert$.

</details>

