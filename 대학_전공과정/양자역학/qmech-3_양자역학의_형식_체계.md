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
    C --> H["시간 전개 연산자<br/>U = e^−iHt/ħ"]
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
\begin{aligned}X&=a\begin{pmatrix}0.5&-0.180\\-0.180&0.5\end{pmatrix}\\[4pt]
P&=\frac{\hbar}{a}\begin{pmatrix}0&2.667i\\-2.667i&0\end{pmatrix}
\end{aligned}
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

### ④ 측정 가설과 통계적 해석

#### 측정의 규칙

물리화학 7 '양자역학의 가설'의 여섯 줄을 켓의 언어로 다시 쓰면 다음과 같다. 이 단원에서는 이것을 계산의 **규칙**으로 받아들인다. 측정에서 실제로 무엇이 일어나는지, 왜 확률이 나오는지에 관한 논쟁(측정 문제와 해석들)은 「산란 이론과 양자역학의 기초 문제」에서 다룬다.

| 규칙 | 디랙 표기 |
|---|---|
| 상태 | 정규화된 켓 $\lvert\psi\rangle$ (전체 위상은 무의미) |
| 관측량 | 고유 켓이 완전한 에르미트 연산자 $\hat A=\sum_aa\,\hat P_a$ |
| 측정값 | $\hat A$ 의 고유값 $a$ 가운데 하나 |
| 확률(보른 규칙) | $P(a)=\langle\psi\vert\hat P_a\vert\psi\rangle=\sum_{a_n=a}\lvert\langle a_n\vert\psi\rangle\rvert^2$ |
| 측정 뒤의 상태 | $\lvert\psi\rangle\to\hat P_a\lvert\psi\rangle/\sqrt{P(a)}$ (투영 가설) |
| 측정 사이의 변화 | $i\hbar\,\dfrac{d}{dt}\lvert\psi(t)\rangle=\hat H\lvert\psi(t)\rangle$ (⑨) |

축퇴가 없으면 확률은 $\lvert\langle a\vert\psi\rangle\rvert^2$ 이고 측정 뒤 상태는 $\lvert a\rangle$ 이다. 축퇴가 있으면 측정 결과 $a$ 는 고유 공간 안의 **어느 켓인지까지는** 알려 주지 않으므로, 상태는 그 고유 공간으로 투영될 뿐 처음 상태의 '모양'을 일부 간직한다(예제 6). 확률을 모두 더하면 $\sum_a\langle\psi\vert\hat P_a\vert\psi\rangle=\langle\psi\vert\psi\rangle=1$ 로 완전성 관계가 확률의 보존이 된다.

#### 기댓값과 표준 편차

같은 상태로 준비한 많은 계에서 측정한 값의 평균은

$$
\langle\hat A\rangle=\sum_aa\,P(a)=\langle\psi\vert\hat A\vert\psi\rangle
$$

이다. 양자역학 1의 $\int\Psi^*\hat Q\Psi\,dx$ 는 이것을 위치 기저에서 쓴 것이다(⑤). 퍼짐은 $\sigma_A^2=\langle(\hat A-\langle\hat A\rangle)^2\rangle=\langle\hat A^2\rangle-\langle\hat A\rangle^2$ 이고, $\sigma_A=0$ 일 필요충분조건은 $\lvert\psi\rangle$ 가 $\hat A$ 의 고유 켓인 것이다($\sigma_A^2=\lVert(\hat A-\langle A\rangle)\psi\rVert^2$ 이므로). 기댓값은 **한 번**의 측정값이 아니라 **앙상블**의 평균이다. 한 번 재면 고유값 하나가 나오고, 그 직후 같은 것을 다시 재면 같은 값이 확실히 나온다.

#### 이어지는 측정 — 기저가 다르면 기억이 지워진다

$\hat A$ 를 재서 $a$ 를 얻은 뒤 $\hat B$ 를 재면, 확률은 처음 상태가 아니라 **투영된 상태** $\lvert a\rangle$ 로 계산한다: $P(b\,\vert\,a)=\lvert\langle b\vert a\rangle\rvert^2$. 이어서 다시 $\hat A$ 를 재면 $a$ 가 다시 나온다는 보장이 없다. $\hat A$ 와 $\hat B$ 가 공통 고유 기저를 가지면(⑥) 이런 '지워짐'이 없다.

<!-- 시뮬레이션 요청: 상태 벡터, 측정 기저, 무너짐. 2차원(편광) 또는 3준위 상태 공간에서 사용자가 상태 켓을 정한다(2준위: 편광각 0~180°와 상대 위상 0~360° 슬라이더, 3준위: 세 성분의 크기·위상). 측정 기저를 고른다(HV, DA, RL 또는 임의 각도 θ의 선형 편광 기저, 3준위에서는 두 가지 미리 정한 기저). 화면 왼쪽에는 상태를 화살표(2준위 실수 경우)와 성분 표로, 가운데에는 선택한 기저의 확률 막대 |⟨a_n|ψ⟩|²를 보인다. '한 번 측정' 버튼을 누르면 확률에 따라 결과 하나가 무작위로 나오고 상태가 그 기저 켓으로 바뀌며(무너짐 애니메이션), '1000번 측정' 버튼은 같은 상태로 준비한 1000개 계의 결과 히스토그램을 확률 막대 옆에 쌓는다. 측정 뒤 기저를 바꿔 다시 재면 처음 상태와 다른 분포가 나옴을 확인하게 한다(세 편광자 실험: H 준비 → D 측정 → V 측정의 통과 확률 1/4을 히스토그램으로). -->

#### 예제 5 — 편광자 세 장

수평 편광 광자 $\lvert H\rangle$ 를 투과축이 수직(V)인 편광자에 보낸다. (1) 통과 확률은? (2) 그 앞에 투과축 45°(D) 편광자를 끼우면 마지막 편광자를 통과할 확률은? (3) 0°에서 90°까지를 $N$ 등분한 각도의 편광자 $N$ 장을 차례로 놓으면 통과 확률은? $N=10$, $100$ 일 때 값을 구하시오.

**풀이**
편광자는 투과축 방향 $\lvert\theta\rangle=\cos\theta\lvert H\rangle+\sin\theta\lvert V\rangle$ 에 대한 측정이고, 통과한 광자의 상태는 $\lvert\theta\rangle$ 이다. $\lvert\langle\theta'\vert\theta\rangle\rvert^2=\cos^2(\theta'-\theta)$ (말뤼스 법칙이 보른 규칙이다).
(1) $\lvert\langle V\vert H\rangle\rvert^2=0$.
(2) $\lvert\langle D\vert H\rangle\rvert^2\cdot\lvert\langle V\vert D\rangle\rvert^2=\tfrac12\cdot\tfrac12=\tfrac14$.
(3) 한 단계마다 $\cos^2(\pi/2N)$ 이므로 $P_N=\cos^{2N}(\pi/2N)$. $P_{10}=0.781$, $P_{100}=0.976$.

**의미** 측정을 촘촘하게 할수록 상태를 원하는 방향으로 '끌고 갈' 수 있다. $N\to\infty$ 에서 $P_N\to1$ 이다. 거꾸로 상태가 스스로 변하려는 계를 자주 측정해 변화를 붙잡아 두는 것을 **양자 제논 효과**라 하며, 문제 16에서 암모니아로 계산한다.

<!-- 그림 요청: 편광자 세 장 실험. 왼쪽에서 수평 편광 광자(화살표 가로)가 들어온다. 첫째 배치(위 줄): 투과축 90° 편광자 하나 → 통과 0. 둘째 배치(아래 줄): 투과축 45° 편광자, 그다음 90° 편광자. 각 편광자 뒤에 통과한 광자의 편광 방향 화살표와 누적 통과 확률(1 → 1/2 → 1/4)을 적는다. 편광자는 투과축을 줄무늬로 표시한 원판으로 그린다. -->

#### 예제 6 — 축퇴가 있는 측정: 거울 대칭 연산자

세 자리 1, 2, 3에 놓일 수 있는 전자를 생각하자. 자리 1은 거울면 위에, 자리 2와 3은 거울면에 대해 서로 대칭인 곳에 있다. 거울 반사 연산자 $\hat\Pi$ 는 $\lvert1\rangle\to\lvert1\rangle$, $\lvert2\rangle\leftrightarrow\lvert3\rangle$ 이다. 상태 $\lvert\psi\rangle=\tfrac13(2\lvert1\rangle+2\lvert2\rangle-\lvert3\rangle)$ 에서 (1) $\hat\Pi$ 의 고유값과 고유 켓을 구하고, (2) 각 고유값이 나올 확률과 (3) $+1$ 을 얻은 뒤의 상태를 구하시오.

**풀이**
(1) $\hat\Pi^2=\hat 1$ 이므로 고유값은 $\pm1$. $+1$: $\lvert1\rangle$, $\lvert s\rangle=\tfrac{1}{\sqrt2}(\lvert2\rangle+\lvert3\rangle)$ (2겹 축퇴). $-1$: $\lvert u\rangle=\tfrac{1}{\sqrt2}(\lvert2\rangle-\lvert3\rangle)$.
(2) $\langle1\vert\psi\rangle=\tfrac23$, $\langle s\vert\psi\rangle=\tfrac{1}{3\sqrt2}$, $\langle u\vert\psi\rangle=\tfrac{3}{3\sqrt2}=\tfrac{1}{\sqrt2}$. $P(+1)=\tfrac49+\tfrac1{18}=\tfrac12$, $P(-1)=\tfrac12$.
(3) $\hat P_+\lvert\psi\rangle=\tfrac23\lvert1\rangle+\tfrac{1}{3\sqrt2}\lvert s\rangle=\tfrac13\big(2\lvert1\rangle+\tfrac12\lvert2\rangle+\tfrac12\lvert3\rangle\big)$, 길이 제곱 $\tfrac12$. 정규화하면 $\tfrac{1}{3}\big(2\sqrt2\lvert1\rangle+\tfrac{1}{\sqrt2}\lvert2\rangle+\tfrac{1}{\sqrt2}\lvert3\rangle\big)$.

**의미** 측정 뒤 상태는 $\lvert1\rangle$ 도 $\lvert s\rangle$ 도 아니고, 처음 상태에서 $+1$ 고유 공간에 들어 있던 부분을 그대로 살린 결합이다. 이어서 '어느 자리인가'를 재면 자리 1이 $\tfrac89$ 의 확률로 나온다. 축퇴된 측정은 정보를 덜 빼앗는다.

#### ✔ 바로 확인

1. (O/X) 기댓값 $\langle\hat A\rangle$ 은 언제나 $\hat A$ 의 고유값 가운데 하나이다.
2. $\lvert\psi\rangle=\tfrac{1}{\sqrt3}\lvert a_1\rangle+\sqrt{\tfrac23}\lvert a_2\rangle$ ($a_1=1$, $a_2=-2$)에서 $\langle\hat A\rangle$ 과 $\sigma_A$ 는?
3. 빈칸: $\sigma_A=0$ 이면 상태는 $\hat A$ 의 (    )이다.

<details>
<summary>정답</summary>

1. X — 예제 4의 $\lvert1\rangle$ 에서 $\langle\hat A\rangle=2$ 인데 고유값은 1, 4이다.
2. $\langle\hat A\rangle=\tfrac13-\tfrac43=-1$, $\langle\hat A^2\rangle=\tfrac13+\tfrac83=3$, $\sigma_A=\sqrt2$.
3. 고유 켓

</details>

### ⑤ 연속 스펙트럼 — 위치·운동량 표현과 푸리에 변환

#### 위치 기저와 파동 함수

위치 연산자의 고유 켓 $\hat x\lvert x\rangle=x\lvert x\rangle$ 은 고유값 $x$ 가 연속이다. 합은 적분으로, 크로네커 델타는 디랙 델타로 바뀐다.

$$
\langle x\vert x'\rangle=\delta(x-x'),
\qquad
\int_{-\infty}^{\infty}\lvert x\rangle\langle x\rvert\,dx=\hat 1
$$

그러면 상태의 '성분'은 연속 함수가 된다. 그것이 바로 파동 함수이다.

$$
\begin{aligned}\psi(x)&=\langle x\vert\psi\rangle\\
\langle\phi\vert\psi\rangle&=\int\langle\phi\vert x\rangle\langle x\vert\psi\rangle dx=\int\phi^*(x)\psi(x)\,dx\end{aligned}
$$

$\lvert\psi(x)\rvert^2dx$ 가 $x$ 와 $x+dx$ 사이에서 발견될 확률이라는 보른 해석은 ④의 규칙을 연속 고유값에 쓴 것이다. 주의할 점이 있다. $\langle x\vert x\rangle=\delta(0)$ 은 무한대이므로 $\lvert x\rangle$ 자체는 정규화할 수 있는 물리적 상태가 아니다. 위치를 '정확히' 재는 장치는 없고, 실제 측정 뒤의 상태는 장치의 분해능만큼 폭을 가진 좁은 묶음이다. $\lvert x\rangle$ 는 물리적 상태를 짜는 **이상화된 기저**이다.

#### 운동량 연산자는 병진의 생성원이다

교환 관계 $[\hat x,\hat p]=i\hbar$ 만 가지고 위치 기저에서 $\hat p$ 의 꼴을 이끌어 내 보자. **병진 연산자** $\hat T(a)=e^{-i\hat pa/\hbar}$ 를 정의한다. 양자역학 1 디딤돌 4의 규칙 $[\hat p,f(\hat x)]=-i\hbar f'(\hat x)$ 에서 $\hat x$ 와 $\hat p$ 의 구실을 바꾸면 $[\hat x,f(\hat p)]=i\hbar f'(\hat p)$ 이므로 $[\hat x,\hat T(a)]=a\,\hat T(a)$, 곧

$$
\begin{aligned}\hat x\big(\hat T(a)\lvert x\rangle\big)&=\hat T(a)\hat x\lvert x\rangle+a\hat T(a)\lvert x\rangle\\&=(x+a)\,\hat T(a)\lvert x\rangle\end{aligned}
$$

이다. $\hat T(a)\lvert x\rangle$ 는 고유값 $x+a$ 의 위치 고유 켓, 곧 $\hat T(a)\lvert x\rangle=\lvert x+a\rangle$ 이다($\hat T$ 가 유니터리라서 정규화가 그대로이고, 위상은 이렇게 고를 수 있다). 따라서 $\langle x\vert\hat T(a)\vert\psi\rangle=\big(\hat T(a)^\dagger\lvert x\rangle\big)^\dagger\lvert\psi\rangle=\langle x-a\vert\psi\rangle=\psi(x-a)$. $a$ 가 작을 때 양변을 1차까지 전개하면

$$
\begin{aligned}&\psi(x)-\frac{ia}{\hbar}\langle x\vert\hat p\vert\psi\rangle=\psi(x)-a\psi'(x)\\
&\Longrightarrow\
\langle x\vert\hat p\vert\psi\rangle=-i\hbar\frac{d\psi}{dx}\end{aligned}
$$

물리화학 7과 양자역학 1에서 평면파나 연속 방정식에서 얻은 $\hat p=-i\hbar\,d/dx$ 가 '운동량은 공간 병진을 만든다'는 구조에서 나왔다. 고전역학 3·9에서 공간 병진 대칭이 운동량 보존을 준 것과 같은 짝이다.

#### $\langle x\vert p\rangle$ 와 운동량 표현

운동량 고유 켓 $\hat p\lvert p\rangle=p\lvert p\rangle$ 의 위치 성분 $u_p(x)=\langle x\vert p\rangle$ 은 $-i\hbar u_p'=pu_p$ 를 풀어 $u_p=Ne^{ipx/\hbar}$ 이다. 운동량 고유 켓도 $\langle p\vert p'\rangle=\delta(p-p')$ 로 정규화하면 디딤돌 4의 적분 표현에서 $\lvert N\rvert^22\pi\hbar\,\delta(p-p')=\delta(p-p')$, 곧

$$
\langle x\vert p\rangle=\frac{1}{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar}
$$

이다. 이제 운동량 공간의 파동 함수는 같은 상태의 다른 성분일 뿐이다. 완전성 관계를 끼워 넣으면 양자역학 1 ⑥의 푸리에 변환이 그대로 나온다.

$$
\begin{aligned}\phi(p)&=\langle p\vert\psi\rangle=\int\langle p\vert x\rangle\langle x\vert\psi\rangle dx\\&=\frac{1}{\sqrt{2\pi\hbar}}\int\psi(x)\,e^{-ipx/\hbar}dx\end{aligned}
$$

파스발 정리는 $\langle\psi\vert\psi\rangle$ 를 두 기저에서 계산한 것이 같다는 말이다. 운동량 표현에서 $\hat x$ 는 $\langle p\vert\hat x\vert\psi\rangle=i\hbar\,\partial\phi/\partial p$ 로 작용한다(같은 논리를 $\hat p$ 의 병진 $e^{i\hat xb/\hbar}$ 에 쓰면 된다).

| 이산 기저 $\{\lvert n\rangle\}$ | 연속 기저 $\{\lvert x\rangle\}$, $\{\lvert p\rangle\}$ |
|---|---|
| $\langle m\vert n\rangle=\delta_{mn}$ | $\langle x\vert x'\rangle=\delta(x-x')$ |
| $\sum_n\lvert n\rangle\langle n\rvert=\hat 1$ | $\int\lvert x\rangle\langle x\rvert dx=\hat 1$ |
| 성분 $c_n=\langle n\vert\psi\rangle$ | 성분 $\psi(x)=\langle x\vert\psi\rangle$, $\phi(p)=\langle p\vert\psi\rangle$ |
| 확률 $\lvert c_n\rvert^2$ | 확률 밀도 $\lvert\psi(x)\rvert^2$, $\lvert\phi(p)\rvert^2$ |
| 기저 바꾸기 행렬 $\langle m'\vert n\rangle$ | 변환 핵 $\langle p\vert x\rangle=e^{-ipx/\hbar}/\sqrt{2\pi\hbar}$ |

<!-- 그림 요청: 위치 기저와 운동량 기저. 왼쪽 위: 위치 고유 켓 |x₀⟩의 파동 함수 δ(x − x₀)를 x₀ = 1에 세운 화살표(가로축 x, −3~3). 왼쪽 아래: 같은 켓의 운동량 성분 ⟨p|x₀⟩의 실수부 cos(p x₀/ħ)/√(2πħ)(가로축 p, −10~10, ħ = 1) — 모든 p에 고르게 퍼짐. 오른쪽 위: 운동량 고유 켓 |p₀⟩의 위치 성분 Re⟨x|p₀⟩ = cos(p₀x/ħ)/√(2πħ)(p₀ = 3, 가로축 x, −3~3) — 모든 x에 고르게 퍼짐. 오른쪽 아래: δ(p − p₀) 화살표. 가운데에 "⟨x|p⟩ = e^{ipx/ħ}/√(2πħ)가 두 기저를 잇는 변환 행렬"이라고 적는다. -->

#### 예제 7 — 무한 우물 바닥 상태의 운동량 분포

무한 우물($0<x<a$)의 바닥 상태 $\psi_1=\sqrt{2/a}\,\sin(\pi x/a)$ 에서 (1) $\lvert\phi_1(p)\rvert^2$ 을 구하시오. (2) 이 분포의 최댓값은 어디인가? 고전적으로 기대하는 $p=\pm\pi\hbar/a$ 와 비교하시오. (3) $\lvert p\rvert<\pi\hbar/a$ 로 측정될 확률은 0.698이다(수치 적분). $\langle p^2\rangle$ 을 운동량 표현으로 계산하면 얼마가 나와야 하는가?

**풀이**
(1) $u=pa/\hbar$ 로 쓰면 $\int_0^a\sin\tfrac{\pi x}{a}e^{-ipx/\hbar}dx=\dfrac{a\pi(1+e^{-iu})}{\pi^2-u^2}$ 이고 $\lvert1+e^{-iu}\rvert^2=4\cos^2(u/2)$ 이므로

$$
\lvert\phi_1(p)\rvert^2=\frac{a}{\hbar}\cdot\frac{4\pi\cos^2(pa/2\hbar)}{\big[\pi^2-(pa/\hbar)^2\big]^2}
$$

($u=\pm\pi$ 에서는 분모와 분자가 함께 0이 되어 유한한 값 $a/4\pi\hbar$ 를 가진다.)
(2) $u=0$ 에서 $\tfrac{a}{\hbar}\cdot\tfrac{4}{\pi^3}=0.129\,a/\hbar$ 로 가장 크고, $u=\pm\pi$ 에서는 $0.080\,a/\hbar$ 이다.
(3) $\langle p^2\rangle=2m\langle H\rangle=2mE_1=\pi^2\hbar^2/a^2$. 수치로 $\int p^2\lvert\phi_1\rvert^2dp$ 를 계산해도 $9.87\,\hbar^2/a^2$ 가 나온다.

**의미** 우물 속 입자는 '오른쪽으로 $\pi\hbar/a$ 또는 왼쪽으로 $\pi\hbar/a$' 로 움직이는 것처럼 보이지만($\sin$ 은 두 평면파의 합), 운동량 측정 분포는 0에서 가장 크다. 우물 밖에서 파동 함수가 0으로 잘린 탓에 두 평면파 성분이 넓게 번지고 서로 겹치기 때문이다. 양자수가 커질수록 분포의 봉우리가 $\pm n\pi\hbar/a$ 로 옮겨 가며 고전적 그림이 돌아온다(문제 13).

#### ✔ 바로 확인

1. (O/X) $\lvert p\rangle$ 은 힐베르트 공간 안의 정규화된 상태이다.
2. $\langle x\vert\hat x^2\vert\psi\rangle$ 과 $\langle p\vert\hat x\vert\psi\rangle$ 을 쓰시오.
3. 빈칸: $\hat T(a)=e^{-i\hat pa/\hbar}$ 에 대해 $\langle x\vert\hat T(a)\vert\psi\rangle=(\quad)$.

<details>
<summary>정답</summary>

1. X — $\langle p\vert p\rangle=\delta(0)$ 이 발산한다. 델타 정규화되는 이상화된 기저이다.
2. $x^2\psi(x)$, $i\hbar\,\partial\phi/\partial p$
3. $\psi(x-a)$ — 상태 전체가 $+a$ 만큼 옮겨진다.

</details>

### ⑥ 교환자, 양립하는 관측량과 공통 고유 상태

#### 교환자의 대수

교환자 $[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$ 는 고전역학 9의 푸아송 괄호와 같은 규칙(반대칭, 선형성, 곱의 규칙 $[\hat A,\hat B\hat C]=[\hat A,\hat B]\hat C+\hat B[\hat A,\hat C]$, 야코비 항등식)을 따른다. 두 에르미트 연산자의 교환자는 반에르미트이므로 $[\hat A,\hat B]=i\hat C$ ($\hat C$ 에르미트)로 쓸 수 있다. $[\hat x,\hat p]=i\hbar$ 에서는 $\hat C=\hbar\hat 1$ 이다.

#### 정리: 교환하는 관측량은 공통 고유 기저를 가진다

**(가) 공통 고유 기저가 있으면 교환한다.** 기저의 모든 켓에서 $\hat A\hat B\lvert n\rangle=a_nb_n\lvert n\rangle=\hat B\hat A\lvert n\rangle$ 이고, 기저에서 성립하면 모든 켓에서 성립한다.

**(나) 교환하면 공통 고유 기저를 고를 수 있다.** $[\hat A,\hat B]=0$, $\hat A\lvert a\rangle=a\lvert a\rangle$ 이라 하자. 그러면

$$
\hat A\big(\hat B\lvert a\rangle\big)=\hat B\hat A\lvert a\rangle=a\big(\hat B\lvert a\rangle\big)
$$

이므로 $\hat B\lvert a\rangle$ 도 고유값 $a$ 의 고유 켓이다. $\hat B$ 는 $\hat A$ 의 각 고유 공간을 **자기 자신으로** 보낸다.
- $a$ 가 축퇴되지 않았으면 그 고유 공간은 1차원이므로 $\hat B\lvert a\rangle\propto\lvert a\rangle$, 곧 $\lvert a\rangle$ 은 이미 $\hat B$ 의 고유 켓이다.
- $a$ 가 $g$ 겹 축퇴되었으면 $\hat B$ 는 그 $g$ 차원 고유 공간 안의 에르미트 연산자($g\times g$ 에르미트 행렬)이다. 이 행렬을 대각화하면(스펙트럼 정리) 그 공간 안에 $\hat B$ 의 고유 켓 $g$ 개가 나오고, 이들은 모두 여전히 $\hat A$ 의 고유값 $a$ 를 가진다.
모든 고유 공간에서 이렇게 하면 $\hat A$ 와 $\hat B$ 의 공통 고유 기저 $\lvert a,b\rangle$ 가 얻어진다.

교환하는 관측량은 차례로 재도 서로의 결과를 지우지 않으므로 **양립한다**(compatible)고 한다. 공통 고유 켓을 하나로 정해 줄 때까지 양립하는 관측량을 모은 것을 **완전한 교환 관측량 집합**(CSCO)이라 하고, 그 고유값들이 상태의 이름표, 곧 **양자수**가 된다. 수소 원자의 $\lvert n,l,m_l\rangle$ 은 $\{\hat H,\hat L^2,\hat L_z\}$ 의 공통 고유 켓이다(「3차원 문제와 수소 원자」).

교환하지 않는 관측량에 대해 흔한 착각은 "공통 고유 켓이 하나도 없다"는 것이다. 공통 고유 **기저**가 없을 뿐, 몇몇 공통 고유 켓은 있을 수 있다. 예를 들어 「각운동량」에서 $l=0$ 상태는 $[\hat L_x,\hat L_y]\ne0$ 인데도 세 성분 모두의 고유 켓이다(고유값 0).

#### 예제 8 — 자유 입자의 축퇴는 왜 생기는가

1차원 자유 입자 $\hat H=\hat p^2/2m$ 과 운동량 $\hat p$, 반전 연산자 $\hat\Pi$ ($\langle x\vert\hat\Pi\vert\psi\rangle=\psi(-x)$)를 생각하자. (1) $[\hat H,\hat p]$, $[\hat H,\hat\Pi]$ 를 구하시오. (2) $\hat\Pi\hat p\hat\Pi=-\hat p$ 임을 보이고, $\hat p$ 와 $\hat\Pi$ 는 교환하지 않음을 보이시오. (3) 이 결과로 $E>0$ 인 에너지 준위가 2겹 축퇴임을 설명하시오.

**풀이**
(1) $\hat p^2$ 은 $\hat p$ 와 교환하므로 $[\hat H,\hat p]=0$. 위치 표현에서 $\hat\Pi\hat H\psi=-\tfrac{\hbar^2}{2m}\psi''(-x)=\hat H\hat\Pi\psi$ 이므로 $[\hat H,\hat\Pi]=0$.
(2) $\hat\Pi\hat p\hat\Pi\psi$: 먼저 $\psi(-x)$, 미분하면 $-i\hbar\,\tfrac{d}{dx}\psi(-x)=i\hbar\psi'(-x)$, 다시 반전하면 $i\hbar\psi'(x)=-\hat p\psi$. $\hat\Pi^2=\hat 1$ 이므로 $\hat p\hat\Pi=-\hat\Pi\hat p$, 곧 $\{\hat p,\hat\Pi\}=0$ 이고 $[\hat p,\hat\Pi]=2\hat p\hat\Pi\ne0$.
(3) $\hat H$ 의 고유 켓 $\lvert E\rangle$ 을 $\hat p$ 의 고유 켓 $\lvert p\rangle$ 로 고르면 $\hat\Pi\lvert p\rangle$ 은 운동량 $-p$ 의 켓이면서 같은 에너지를 가진다. $p\ne0$ 이면 $\lvert p\rangle$ 와 $\lvert-p\rangle$ 은 다른 켓이므로 준위는 적어도 2겹이다.

**의미** 해밀토니안과 교환하지만 **서로는** 교환하지 않는 두 대칭이 있으면 축퇴가 반드시 생긴다. 같은 에너지 공간에서 공통 고유 기저를 $\{\lvert p\rangle,\lvert-p\rangle\}$ ($\hat H$, $\hat p$ 의 CSCO)로 고를 수도 있고, $\{\cos px/\hbar,\ \sin px/\hbar\}$ ($\hat H$, $\hat\Pi$)로 고를 수도 있다. 같은 축퇴 공간 안의 기저 바꾸기일 뿐이다.

<!-- 그림 요청: 자유 입자의 축퇴. 가로축 p(−3~3), 세로축 E = p²/2m 포물선. E = 2(임의 단위)에서 가로선을 긋고 포물선과 만나는 두 점 p = ±2에 |+p⟩, |−p⟩ 이름표. 두 점 사이를 잇는 양쪽 화살표에 "반전 Π̂"라고 적는다. 오른쪽에 같은 에너지 공간의 두 기저를 나란히 적는다: {|+p⟩, |−p⟩}(Ĥ, p̂의 공통 고유 켓)와 {cos, sin}(Ĥ, Π̂의 공통 고유 켓, 고유값 Π = +1, −1). -->

#### 예제 9 — 교환자 계산 연습

(1) $[\hat x,\hat p^n]=i\hbar n\hat p^{n-1}$ 을 수학적 귀납법으로 보이시오. (2) 조화 진동자 $\hat H=\tfrac{\hat p^2}{2m}+\tfrac12m\omega^2\hat x^2$ 에서 $[\hat H,\hat x\hat p]$ 를 구하고, 정상 상태에서 $\langle T\rangle=\langle V\rangle$ 임을 보이시오. (3) $x_0=\sqrt{\hbar/m\omega}$ 일 때 $\hat a=\tfrac{1}{\sqrt2}\big(\hat x/x_0+ix_0\hat p/\hbar\big)$ 에 대해 $[\hat a,\hat a^\dagger]$ 와 $[\hat H,\hat a]$ 를 구하시오.

**풀이**
(1) $n=1$ 은 성립. $[\hat x,\hat p^{n+1}]=[\hat x,\hat p^n]\hat p+\hat p^n[\hat x,\hat p]=i\hbar n\hat p^n+i\hbar\hat p^n=i\hbar(n+1)\hat p^n$.
(2) $[\hat p^2,\hat x\hat p]=[\hat p^2,\hat x]\hat p=-2i\hbar\hat p^2$, $[\hat x^2,\hat x\hat p]=\hat x[\hat x^2,\hat p]=2i\hbar\hat x^2$. 따라서 $[\hat H,\hat x\hat p]=-2i\hbar\big(\tfrac{\hat p^2}{2m}-\tfrac12m\omega^2\hat x^2\big)=-2i\hbar(\hat T-\hat V)$. 정상 상태 $\lvert E\rangle$ 에서 $\langle E\vert[\hat H,\hat Q]\vert E\rangle=(E-E)\langle E\vert\hat Q\vert E\rangle=0$ 이므로 $\langle T\rangle=\langle V\rangle$ (비리얼 정리).
(3) $\hat a^\dagger=\tfrac{1}{\sqrt2}(\hat x/x_0-ix_0\hat p/\hbar)$. $[\hat a,\hat a^\dagger]=\tfrac12\big(-\tfrac{i}{\hbar}[\hat x,\hat p]+\tfrac{i}{\hbar}[\hat p,\hat x]\big)=\tfrac12(1+1)=1$. $\hat H=\tfrac{\hbar\omega}{2}\big(\hat x^2/x_0^2+x_0^2\hat p^2/\hbar^2\big)$ 를 쓰면 $[\hat x^2,\hat p]=2i\hbar\hat x$, $[\hat p^2,\hat x]=-2i\hbar\hat p$ 에서 $[\hat H,\hat a]=-\hbar\omega\,\hat a$.

**의미** (2)는 연산자 하나로 얻은 비리얼 정리이다. (3)의 두 교환자 $[\hat a,\hat a^\dagger]=1$, $[\hat H,\hat a]=-\hbar\omega\hat a$ 가 무엇을 낳는지, 곧 $\hat a$ 가 에너지를 $\hbar\omega$ 씩 깎는 사다리라는 것과 그로부터 준위 전체를 대수적으로 얻는 과정은 다음 단원 「조화 진동자와 연산자 방법」의 주제이다.

#### ✔ 바로 확인

1. (O/X) 교환하지 않는 두 관측량은 공통 고유 켓을 하나도 가질 수 없다.
2. $[\hat x\hat p,\hat p]$ 를 구하시오.
3. 빈칸: 상태의 이름표가 되는 양립하는 관측량의 최소 모임을 (    )이라 한다.

<details>
<summary>정답</summary>

1. X — 공통 고유 **기저**가 없을 뿐, $l=0$ 상태처럼 공통 고유 켓이 있을 수 있다.
2. $i\hbar\hat p$ — $[\hat x,\hat p]\hat p$.
3. 완전한 교환 관측량 집합(CSCO)

</details>

### ⑦ 일반화된 불확정성 원리 — 증명과 등호 조건

#### 증명

물리화학 7은 로버트슨 부등식을 적분으로 유도했고, 양자역학 1 ⑦은 위치–운동량 쌍을 푸리에 폭으로 증명했다. 디랙 표기로는 한 단계 더 센 부등식이 같은 길이로 나온다. 임의의 상태 $\lvert\psi\rangle$ 와 두 관측량 $\hat A$, $\hat B$ 에 대해

$$
\lvert f\rangle=(\hat A-\langle\hat A\rangle)\lvert\psi\rangle,
\qquad
\lvert g\rangle=(\hat B-\langle\hat B\rangle)\lvert\psi\rangle
$$

로 두면 $\sigma_A^2=\langle f\vert f\rangle$, $\sigma_B^2=\langle g\vert g\rangle$ 이다(에르미트이므로 $\langle\psi\rvert(\hat A-\langle A\rangle)^\dagger=\langle f\rvert$). 슈바르츠 부등식(디딤돌 1)으로 $\sigma_A^2\sigma_B^2\ge\lvert\langle f\vert g\rangle\rvert^2$ 이고, 복소수 $z=\langle f\vert g\rangle$ 의 크기 제곱을 실수부와 허수부로 나눈다.

$$
\begin{aligned}
z&=\langle\hat A\hat B\rangle-\langle\hat A\rangle\langle\hat B\rangle\\
\mathrm{Re}\,z&=\tfrac12\langle\{\hat A,\hat B\}\rangle-\langle\hat A\rangle\langle\hat B\rangle\equiv\mathrm{cov}_{AB}\\
\mathrm{Im}\,z&=\tfrac{1}{2i}\langle[\hat A,\hat B]\rangle
\end{aligned}
$$

($z^*=\langle g\vert f\rangle=\langle\hat B\hat A\rangle-\langle A\rangle\langle B\rangle$ 를 써서 $z\pm z^*$ 를 계산했다. $\{\hat A,\hat B\}=\hat A\hat B+\hat B\hat A$ 는 **반교환자**이다.)

> [!IMPORTANT]
> **일반화된 불확정성 원리**
> $$
> \begin{aligned}\sigma_A^2\sigma_B^2&\ge\mathrm{cov}_{AB}^2+\left(\frac{\langle[\hat A,\hat B]\rangle}{2i}\right)^2\\
> &\ge\left(\frac{\langle[\hat A,\hat B]\rangle}{2i}\right)^2\end{aligned}
> $$
> 첫 부등식을 **로버트슨–슈뢰딩거 부등식**, 공분산 항을 버린 둘째를 **로버트슨 부등식** $\sigma_A\sigma_B\ge\tfrac12\lvert\langle[\hat A,\hat B]\rangle\rvert$ 이라 한다.

$\hat A=\hat x$, $\hat B=\hat p$ 이면 $\langle[\hat x,\hat p]\rangle/2i=\hbar/2$ 로 상태와 무관한 하한 $\sigma_x\sigma_p\ge\hbar/2$ 가 된다. 그러나 일반적으로 하한은 **상태에 따라 달라진다**. 교환자의 기댓값이 0인 상태에서는 로버트슨 부등식이 아무 말도 하지 않는다.

#### 등호 조건과 최소 불확정 상태

로버트슨 부등식의 등호에는 두 조건이 필요하다. 슈바르츠 등호: $\lvert g\rangle=c\lvert f\rangle$. 공분산 0: $\mathrm{Re}\,z=c\langle f\vert f\rangle$ 의 실수부가 0, 곧 $c$ 가 순허수. $c=i\lambda$ ($\lambda$ 실수)로 쓰면 위치–운동량에서

$$
(\hat p-\langle p\rangle)\lvert\psi\rangle=i\lambda(\hat x-\langle x\rangle)\lvert\psi\rangle
$$

이다. 위치 표현에서 $-i\hbar\psi'=\big[i\lambda(x-x_0)+p_0\big]\psi$, 곧 $\psi'=\big[-\tfrac{\lambda}{\hbar}(x-x_0)+\tfrac{ip_0}{\hbar}\big]\psi$ 를 풀면

$$
\psi(x)\propto\exp\!\left[-\frac{\lambda(x-x_0)^2}{2\hbar}+\frac{ip_0x}{\hbar}\right]
$$

이고, 정규화하려면 $\lambda>0$ 이다($\lambda=\hbar/2\sigma_x^2$). 양자역학 1 ⑦에서 푸리에 폭으로 얻은 가우스 묶음이 연산자 방정식 하나에서 나왔다. $c$ 가 실수 부분을 가지면(처프된 묶음) 로버트슨 등호는 깨지지만 로버트슨–슈뢰딩거 부등식은 여전히 등호일 수 있다(문제 15).

#### 예제 10 — 2준위계의 불확정성: 강화된 부등식이 등호가 되는 경우

결합된 두 우물의 왼쪽·오른쪽 상태 $\lvert L\rangle$, $\lvert R\rangle$ 을 기저로 하는 2준위계에서 세 관측량

$$
\hat\tau_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad
\hat\tau_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
\hat\tau_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}
$$

을 생각하자. $\hat\tau_z$ 는 '어느 쪽 우물인가'($+1$ 왼쪽, $-1$ 오른쪽), $\hat\tau_x$ 는 대칭·반대칭 조합을 가르는 관측량이다. (같은 행렬들이 「스핀과 각운동량의 덧셈」에서 파울리 행렬로 다시 나온다. 모자를 쓴 $\hat\tau$ 는 행렬이며, ⑧의 시간 $\tau_Q$·수명 $\tau$ 와는 관계없다.) 상태 $\lvert\psi\rangle=\cos\tfrac\theta2\lvert L\rangle+e^{i\varphi}\sin\tfrac\theta2\lvert R\rangle$ 에서 $\theta=60°$, $\varphi=45°$ 일 때 (1) $[\hat\tau_z,\hat\tau_x]$ 를 구하고 (2) 로버트슨 부등식과 (3) 로버트슨–슈뢰딩거 부등식을 확인하시오.

**풀이**
(1) 행렬 곱으로 $\hat\tau_z\hat\tau_x=\begin{pmatrix}0&1\\-1&0\end{pmatrix}=i\hat\tau_y$, $\hat\tau_x\hat\tau_z=-i\hat\tau_y$ 이므로 $[\hat\tau_z,\hat\tau_x]=2i\hat\tau_y$, $\{\hat\tau_z,\hat\tau_x\}=0$.
(2) 성분을 넣으면 $\langle\hat\tau_z\rangle=\cos\theta=0.500$, $\langle\hat\tau_x\rangle=\sin\theta\cos\varphi=0.612$, $\langle\hat\tau_y\rangle=\sin\theta\sin\varphi=0.612$. $\hat\tau^2=1$ 이므로 $\sigma_z=\sqrt{1-0.25}=0.866$, $\sigma_x=\sqrt{1-0.375}=0.791$, 곱 $0.685$. 하한 $\lvert\langle\hat\tau_y\rangle\rvert=0.612$ 보다 크다.
(3) $\mathrm{cov}=0-\langle\hat\tau_z\rangle\langle\hat\tau_x\rangle=-0.306$. 오른쪽 $=0.306^2+0.612^2=0.0938+0.375=0.469$, 왼쪽 $\sigma_z^2\sigma_x^2=0.75\times0.625=0.469$. 등호가 성립한다.

**의미** 2준위계의 순수한 상태에서는 강화된 부등식이 **언제나** 등호이다(문제 10에서 일반 $\theta$, $\varphi$ 로 확인). 로버트슨 부등식만 보면 '여유'가 있는 것 같지만, 그 여유는 두 관측량 사이의 상관(공분산)이 채우고 있다. 또 $\varphi=0$ 이면 $\langle\hat\tau_y\rangle=0$ 이 되어 로버트슨 하한이 0인데, 이때도 $\sigma_z\sigma_x=\lvert\mathrm{cov}\rvert>0$ 일 수 있다.

<!-- 그림 요청: 예제 10의 불확정성 곱. 가로축 φ(0~180°), θ = 60°로 고정. 세 곡선: σ_zσ_x = 0.866·√(1 − 0.75cos²φ)(실선), 로버트슨 하한 |⟨τ_y⟩| = 0.866·sinφ(점선), 로버트슨–슈뢰딩거 하한 √(cov² + ⟨τ_y⟩²)(굵은 점선, 실선과 완전히 겹침). φ = 45°에 세로 점선과 값 0.685, 0.612를 표시. φ = 0에서 로버트슨 하한이 0인데 곱은 0.433임을 화살표로 강조. -->

#### ✔ 바로 확인

1. (O/X) 로버트슨 부등식의 하한은 상태와 무관하다.
2. $[\hat A,\hat B]=i\hbar$ 인 두 관측량에 대해 $\sigma_A\sigma_B$ 의 최솟값은?
3. 빈칸: 로버트슨 부등식에서 버린 항은 두 관측량의 (    )이다.

<details>
<summary>정답</summary>

1. X — $\langle[\hat A,\hat B]\rangle$ 이 상태에 따라 다르다. $\hat x$, $\hat p$ 처럼 교환자가 상수일 때만 무관하다.
2. $\hbar/2$
3. 공분산 $\tfrac12\langle\{\hat A,\hat B\}\rangle-\langle A\rangle\langle B\rangle$

</details>

### ⑧ 에너지–시간 불확정성

#### 시간은 연산자가 아니다

$\sigma_x\sigma_p\ge\hbar/2$ 와 나란히 $\Delta E\,\Delta t\gtrsim\hbar$ 를 쓰곤 하지만, 시간은 측정되는 관측량이 아니라 슈뢰딩거 방정식의 **매개변수**이다. 그래서 이 관계는 ⑦의 한 경우가 아니고, $\Delta t$ 의 뜻부터 정해야 한다. 물리화학 7은 "상태가 눈에 띄게 변하는 시간"이라는 말로 설명했다. 여기서는 그것을 정확한 식으로 만든다.

#### 만델스탐–탐 관계

시간을 드러내지 않는 관측량 $\hat Q$ 의 기댓값은 양자역학 1 ⑤에서 유도한 운동 방정식을 따른다(⑩에서 디랙 표기로 다시 유도한다).

$$
\frac{d\langle\hat Q\rangle}{dt}=\frac{1}{i\hbar}\langle[\hat Q,\hat H]\rangle
$$

로버트슨 부등식에 $\hat A=\hat H$, $\hat B=\hat Q$ 를 넣으면 $\sigma_E\sigma_Q\ge\tfrac12\lvert\langle[\hat H,\hat Q]\rangle\rvert=\tfrac\hbar2\lvert d\langle\hat Q\rangle/dt\rvert$ 이다. $\hat Q$ 의 기댓값이 표준 편차 하나만큼 변하는 데 걸리는 시간을 $\tau_Q=\sigma_Q/\lvert d\langle\hat Q\rangle/dt\rvert$ 로 정의하면

$$
\boxed{\;\sigma_E\,\tau_Q\ \ge\ \frac{\hbar}{2}\;}
$$

이다(**만델스탐–탐 관계**). 여기서 $\sigma_E$ 는 상태의 에너지 퍼짐으로, 시간에 따라 변하지 않는다. 에너지가 확정된 정상 상태($\sigma_E=0$)에서는 어떤 기댓값도 변하지 않고($\tau_Q=\infty$), 빨리 변하는 상태는 반드시 에너지가 넓게 퍼져 있다.

#### 직교 시간 — 상태는 얼마나 빨리 달라질 수 있나

$\hat Q$ 로 처음 상태로의 투영 $\hat P_0=\lvert\psi(0)\rangle\langle\psi(0)\rvert$ 을 고르면 $\langle\hat P_0\rangle=S(t)=\lvert\langle\psi(0)\vert\psi(t)\rangle\rvert^2$ 은 **생존 확률**이고, $\hat P_0^2=\hat P_0$ 이므로 $\sigma_P^2=S-S^2$ 이다. 만델스탐–탐 관계는

$$
\left\lvert\frac{dS}{dt}\right\rvert\le\frac{2\sigma_E}{\hbar}\sqrt{S(1-S)}
$$

가 된다. $S=\cos^2\vartheta$ 로 놓으면 $\lvert dS/dt\rvert=2\cos\vartheta\sin\vartheta\,\lvert d\vartheta/dt\rvert$ 이고 오른쪽은 $\tfrac{2\sigma_E}{\hbar}\cos\vartheta\sin\vartheta$ 이므로 $\lvert d\vartheta/dt\rvert\le\sigma_E/\hbar$. 적분하면 $S(t)\ge\cos^2(\sigma_Et/\hbar)$ ($0\le\sigma_Et/\hbar\le\pi/2$ 에서)이고, 상태가 처음 상태와 **직교**하게 되는($S=0$) 데 걸리는 시간은

$$
t_\perp\ \ge\ \frac{\pi\hbar}{2\sigma_E}
$$

이다. 양자역학이 허락하는 '변화의 속도 제한'이다. 수명이 $\tau$ 인 들뜬 상태의 에너지 폭 $\Gamma\approx\hbar/\tau$ (물리화학 7의 자연 선 너비)도 같은 정신의 관계이며, 정확한 로런츠 꼴은 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 유도한다.

#### 예제 11 — 우물 속 두 상태 중첩의 속도 제한

너비 $a=1.00\ \mathrm{nm}$ 인 무한 우물의 전자가 $\lvert\psi(0)\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle+\lvert2\rangle)$ 이다. (1) $\sigma_E$ 를 구하시오($E_1=0.376\ \mathrm{eV}$). (2) $\langle\hat x\rangle(t)$ 를 구하고, $\hat Q=\hat x$ 에 대해 만델스탐–탐 관계가 $\sigma_x(t)\ge0.180a\,\lvert\sin\omega t\rvert$ 와 같음을 보이시오($\omega=(E_2-E_1)/\hbar$). (3) 생존 확률과 직교 시간을 구하고 하한과 비교하시오.

**풀이**
(1) 확률 $\tfrac12$, $\tfrac12$ 로 $E_1$, $4E_1$ 이므로 $\sigma_E=\tfrac12(E_2-E_1)=\tfrac32E_1=0.564\ \mathrm{eV}$.
(2) $\langle\hat x\rangle=\tfrac12(x_{11}+x_{22})+\mathrm{Re}\big(x_{12}e^{-i\omega t}\big)=\tfrac a2-0.180a\cos\omega t$ (예제 2의 $x_{12}$). $\lvert d\langle x\rangle/dt\rvert=0.180a\,\omega\lvert\sin\omega t\rvert$, $\sigma_E=\hbar\omega/2$ 이므로 $\sigma_E\sigma_x\ge\tfrac\hbar2\lvert d\langle x\rangle/dt\rvert$ 는 $\sigma_x\ge0.180a\lvert\sin\omega t\rvert$ 이다. 실제로 $\sigma_x(t)$ 를 계산하면 $0.139a$ 와 $0.227a$ 사이에서 출렁이며, 모든 순간에 이 하한보다 크다(그림).
(3) $\langle\psi(0)\vert\psi(t)\rangle=\tfrac12(e^{-iE_1t/\hbar}+e^{-iE_2t/\hbar})$ 이므로 $S=\cos^2(\omega t/2)$. 처음으로 0이 되는 때는 $t_\perp=\pi/\omega=\pi\hbar/(E_2-E_1)=\pi\hbar/2\sigma_E$ 로 하한과 **정확히 같다**. 값은 $t_\perp=h/(2\times1.128\ \mathrm{eV})=1.83\ \mathrm{fs}$.

**의미** 같은 무게로 섞인 두 상태는 양자역학이 허락하는 가장 빠른 속도로 변한다. 에너지 퍼짐이 같아도 여러 상태에 흩어져 있으면 직교 시간은 하한보다 길어진다. 양자 컴퓨터의 연산 하나에 필요한 최소 시간을 어림할 때 이 한계가 쓰인다.

<!-- 그림 요청: 예제 11의 시간 변화. 가로축 ωt(0~2π). 위 칸: ⟨x⟩/a = 0.5 − 0.180cosωt(실선)와 그 둘레의 띠 ⟨x⟩ ± σ_x(t)(옅은 색, σ_x는 ⟨x²⟩ − ⟨x⟩²로 계산: ⟨x²⟩ = ½(x²₁₁ + x²₂₂) + (x²)₁₂cosωt, a = 1에서 x²₁₁ = 1/3 − 1/(2π²), x²₂₂ = 1/3 − 1/(8π²), (x²)₁₂ = −16/(9π²)). 가운데 칸: σ_x(t)/a(실선)와 하한 0.180|sinωt|(점선). 아래 칸: 생존 확률 S = cos²(ωt/2)(실선)와 만델스탐–탐 하한 cos²(σ_E t/ħ) = cos²(ωt/2)(겹침), ωt = π에 "t⊥ = πħ/2σ_E"라고 적는다. -->

#### 예제 12 — 폭에서 수명으로: Z 보손

전자–양전자 충돌에서 측정한 Z 보손 공명의 에너지 폭은 약 $\Gamma=2.50\ \mathrm{GeV}$ 이다. (1) 수명 $\tau=\hbar/\Gamma$ 를 구하시오($\hbar=6.582\times10^{-16}\ \mathrm{eV\cdot s}$). (2) 광속으로 움직여도 이 시간에 갈 수 있는 거리는?

**풀이**
(1) $\tau=6.582\times10^{-16}/2.50\times10^{9}=2.6\times10^{-25}\ \mathrm{s}$. (2) $c\tau=7.9\times10^{-17}\ \mathrm{m}$, 양성자 반지름(약 $0.8\times10^{-15}\ \mathrm{m}$)의 10분의 1 정도이다.

**의미** 이렇게 짧은 시간은 시계로 잴 수 없지만, 에너지 폭은 충돌 에너지를 훑으며 단면적 곡선의 너비로 잴 수 있다. 입자물리에서 수명이 짧은 입자의 '수명'은 대부분 이렇게 에너지 쪽에서 측정된다. 반대 극단은 문제 5의 뫼스바우어 준위이다.

#### ✔ 바로 확인

1. (O/X) 에너지–시간 불확정성은 $\hat A=\hat H$, $\hat B=\hat t$ 로 놓은 로버트슨 부등식이다.
2. 정상 상태에서 $\tau_Q$ 는 얼마인가?
3. $\sigma_E=1.0\ \mathrm{meV}$ 인 상태가 처음 상태와 직교하게 되는 데 걸리는 최소 시간은?

<details>
<summary>정답</summary>

1. X — 시간 연산자는 없다. 다른 관측량의 변화 속도로 $\Delta t$ 를 정의한 만델스탐–탐 관계이다.
2. 무한대 — 모든 기댓값이 일정하다.
3. $\pi\hbar/2\sigma_E=\pi\times6.582\times10^{-13}\ \mathrm{meV\cdot s}/(2\times1.0\ \mathrm{meV})\approx1.0\times10^{-12}\ \mathrm{s}$ — 약 1 ps.

</details>

### ⑨ 시간 전개 연산자

#### 슈뢰딩거 방정식을 연산자로 풀기

켓의 시간 변화는 $i\hbar\,\tfrac{d}{dt}\lvert\psi(t)\rangle=\hat H\lvert\psi(t)\rangle$ 이다. 방정식이 선형이므로 처음 켓을 나중 켓으로 보내는 선형 연산자 $\lvert\psi(t)\rangle=\hat U(t)\lvert\psi(0)\rangle$ 이 있다. 대입하면 $i\hbar\,d\hat U/dt=\hat H\hat U$, $\hat U(0)=\hat 1$ 이고, $\hat H$ 가 시간에 무관하면 해는

$$
\hat U(t)=e^{-i\hat Ht/\hbar}=\sum_ne^{-iE_nt/\hbar}\,\lvert n\rangle\langle n\rvert
$$

이다(둘째 꼴은 ③의 스펙트럼 분해, $\hat H\lvert n\rangle=E_n\lvert n\rangle$). 이것을 처음 켓에 작용시키면 양자역학 1 ⑧의 세 걸음(고유 상태 구하기 → 전개 → 위상 붙이기)이 한 줄이 된다: $\lvert\psi(t)\rangle=\sum_ne^{-iE_nt/\hbar}\lvert n\rangle\langle n\vert\psi(0)\rangle$.

| 성질 | 식 | 물리적 뜻 |
|---|---|---|
| 유니터리 | $\hat U^\dagger\hat U=\hat 1$ ($\hat H$ 가 에르미트이므로) | 정규화·안쪽 곱(확률) 보존 |
| 합성 | $\hat U(t_2)\hat U(t_1)=\hat U(t_1+t_2)$ | 시간 변화를 나눠서 해도 같다 |
| 역 | $\hat U(t)^{-1}=\hat U(-t)=\hat U(t)^\dagger$ | 측정이 없으면 시간 변화는 되돌릴 수 있다 |
| 생성원 | $\hat U(dt)=\hat 1-\tfrac{i}{\hbar}\hat H\,dt$ | 해밀토니안은 시간 병진의 생성원 |

마지막 줄은 ⑤의 "운동량은 공간 병진의 생성원"($\hat T(a)=e^{-i\hat pa/\hbar}$)과 짝을 이룬다. 측정의 투영은 유니터리가 아니라서 되돌릴 수 없다. 이 두 종류의 변화가 어떻게 한 이론 안에 있는가가 측정 문제이다.

$\hat H$ 가 시간에 따라 변하면(빛을 쬘 때) $\hat U$ 는 $e^{-i\int\hat Hdt/\hbar}$ 가 아니다. 서로 다른 시각의 $\hat H$ 가 교환하지 않기 때문이다. 이 경우는 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 근사로 다룬다.

#### 예제 13 — 세 상태 중첩의 진동수 성분

무한 우물의 상태 $\lvert\psi(0)\rangle=\tfrac{1}{\sqrt3}(\lvert1\rangle+\lvert2\rangle+\lvert3\rangle)$ 에서 (1) $\hat U(t)$ 로 $\langle\hat x\rangle(t)=\sum_{m,n}c_m^*c_nx_{mn}e^{i(E_m-E_n)t/\hbar}$ 를 유도하고, (2) $\langle\hat x\rangle(t)$ 에 들어 있는 진동수와 진폭을 구하시오. ($E_n=n^2E_1$, 예제 2의 $x_{mn}$)

**풀이**
(1) $\langle\psi(t)\vert\hat x\vert\psi(t)\rangle=\langle\psi(0)\vert\hat U^\dagger\hat x\hat U\vert\psi(0)\rangle$ 에 $\hat U=\sum e^{-iE_nt/\hbar}\lvert n\rangle\langle n\rvert$ 와 그 수반을 넣으면 위 식이 된다.
(2) $c_n=1/\sqrt3$. 대각 항은 $\tfrac13\cdot3\cdot\tfrac a2=\tfrac a2$. $x_{13}=0$ ($m+n$ 짝수)이므로 비대각 항은 (1,2)와 (2,3) 쌍뿐이고, 쌍마다 $2\cdot\tfrac13x_{mn}\cos\omega_{nm}t$ 이다.

$$
\begin{aligned}\langle\hat x\rangle(t)=\frac a2&-0.120a\cos\frac{3E_1t}{\hbar}\\&-0.130a\cos\frac{5E_1t}{\hbar}\end{aligned}
$$

($\tfrac23\times0.180=0.120$, $\tfrac23\times0.1945=0.130$.)

**의미** 기댓값에는 보어 진동수 $(E_m-E_n)/\hbar$ 만 나타나고, 그 진폭은 행렬 원소 $x_{mn}$ 이 정한다. $x_{13}=0$ 이라서 $8E_1/\hbar$ 성분은 없다. 원자가 내는 빛의 진동수와 세기(선택 규칙)가 정확히 이 구조를 따른다. 두 진동수의 비가 3 : 5로 정수이므로 $\langle\hat x\rangle$ 은 주기 $h/E_1$ 마다 되풀이된다.

#### ✔ 바로 확인

1. (O/X) 시간 전개 연산자는 에르미트 연산자이다.
2. 정상 상태 $\lvert n\rangle$ 에 $\hat U(t)$ 를 작용시키면?
3. 빈칸: $\hat H$ 가 에르미트이면 $\hat U(t)=e^{-i\hat Ht/\hbar}$ 는 (    ) 연산자이다.

<details>
<summary>정답</summary>

1. X — 유니터리이다. 고유값이 $e^{-iE_nt/\hbar}$ 로 크기 1인 복소수이다.
2. $e^{-iE_nt/\hbar}\lvert n\rangle$ — 전체 위상만 돌므로 물리적으로 같은 상태이다.
3. 유니터리

</details>

### ⑩ 슈뢰딩거 묘사와 하이젠베르크 묘사

#### 누가 움직이는가

측정으로 확인되는 것은 기댓값과 확률뿐이다. 그런데

$$
\langle\psi(t)\vert\hat A\vert\psi(t)\rangle=\langle\psi(0)\vert\,\hat U^\dagger\hat A\hat U\,\vert\psi(0)\rangle
$$

이므로, 같은 숫자를 두 가지로 읽을 수 있다. **슈뢰딩거 묘사**에서는 상태 $\lvert\psi(t)\rangle=\hat U\lvert\psi(0)\rangle$ 이 움직이고 연산자는 고정된다. **하이젠베르크 묘사**에서는 상태가 $\lvert\psi(0)\rangle$ 에 고정되고 연산자가 움직인다.

$$
\hat A_H(t)=\hat U^\dagger(t)\,\hat A\,\hat U(t)
$$

화살표를 돌리느냐 좌표축을 거꾸로 돌리느냐의 차이와 같다. 고전역학에서 위치·운동량이 시간에 따라 움직이는 것과 닮은 쪽이 하이젠베르크 묘사이다.

<!-- 그림 요청: 두 묘사의 비교. 왼쪽 그림(슈뢰딩거 묘사): 2차원 평면에 고정된 관측량의 고유 기저 축 {|a₁⟩, |a₂⟩}(검은색)과, 시간에 따라 각 ωt만큼 돌아가는 상태 화살표 |ψ(t)⟩(t = 0, t₁, t₂ 세 위치, 옅은 색에서 진한 색으로). 오른쪽 그림(하이젠베르크 묘사): 고정된 상태 화살표 |ψ(0)⟩와, 반대 방향으로 −ωt만큼 돌아가는 기저 축(세 시각). 두 그림 아래에 "상태와 축의 사잇각 → 같은 확률"이라고 적는다. -->

#### 하이젠베르크 운동 방정식

$\hat A_H(t)=\hat U^\dagger\hat A\hat U$ 를 미분하고 $d\hat U/dt=\hat H\hat U/i\hbar$, $d\hat U^\dagger/dt=-\hat U^\dagger\hat H/i\hbar$ 를 쓰면($\hat H$ 는 $\hat U$ 와 교환하므로 $\hat H_H=\hat H$)

> [!IMPORTANT]
> **하이젠베르크 운동 방정식**
> $$
> \frac{d\hat A_H}{dt}=\frac{1}{i\hbar}\big[\hat A_H,\hat H\big]+\left(\frac{\partial\hat A}{\partial t}\right)_H
> $$

양변의 기댓값을 고정된 $\lvert\psi(0)\rangle$ 에서 취하면 $d\langle\hat A\rangle/dt=\langle[\hat A,\hat H]\rangle/i\hbar+\langle\partial\hat A/\partial t\rangle$, 곧 양자역학 1 ⑤의 **일반화된 에렌페스트 정리**가 된다. 고전역학 9 '교환자와의 대응'에서 표로만 보았던 $df/dt=\{f,H\}+\partial f/\partial t$ 와 $\{\,,\}\to[\,,]/i\hbar$ 의 대응이 이제 **연산자 방정식**으로 성립한다. $[\hat A,\hat H]=0$ 이고 $\hat A$ 가 시간을 드러내지 않으면 $\hat A_H$ 자체가 일정하다(보존량). 또 교환 관계는 같은 시각끼리 보존된다: $[\hat x_H(t),\hat p_H(t)]=\hat U^\dagger[\hat x,\hat p]\hat U=i\hbar$.

#### 예제 14 — 자유 입자의 하이젠베르크 연산자와 퍼짐

자유 입자 $\hat H=\hat p^2/2m$ 에서 (1) $\hat x_H(t)$, $\hat p_H(t)$ 를 구하고, (2) $\sigma_x^2(t)$ 를 처음 상태의 양으로 쓰시오. (3) $[\hat x_H(t),\hat x_H(0)]$ 을 구하고, 그것이 말해 주는 불확정성 관계를 쓰시오.

**풀이**
(1) $d\hat p_H/dt=[\hat p_H,\hat H]/i\hbar=0$ 이므로 $\hat p_H=\hat p$. $d\hat x_H/dt=[\hat x_H,\hat p_H^2]/2mi\hbar=\hat p_H/m$ 이므로 $\hat x_H(t)=\hat x+\hat pt/m$. 고전 운동 $x=x_0+p_0t/m$ 과 같은 꼴의 **연산자** 식이다.
(2) $\langle\hat x_H\rangle=\langle x\rangle+\langle p\rangle t/m$ 이고 $\langle\hat x_H^2\rangle=\langle x^2\rangle+\tfrac tm\langle\hat x\hat p+\hat p\hat x\rangle+\tfrac{t^2}{m^2}\langle p^2\rangle$ 이므로

$$
\sigma_x^2(t)=\sigma_x^2(0)+\frac{2t}{m}\,\mathrm{cov}_{xp}+\frac{\sigma_p^2t^2}{m^2}
$$

($\mathrm{cov}_{xp}=\tfrac12\langle\{\hat x,\hat p\}\rangle-\langle x\rangle\langle p\rangle$.) 양자역학 1 ⑩에서 파동 함수로 얻은 포물선 퍼짐이 세 줄로 나온다.
(3) $[\hat x+\hat pt/m,\ \hat x]=\tfrac tm[\hat p,\hat x]=-\tfrac{i\hbar t}{m}$. 로버트슨 부등식으로 $\sigma_x(t)\,\sigma_x(0)\ge\dfrac{\hbar t}{2m}$.

**의미** (3)은 퍼짐의 '이유'를 교환자로 보여 준다. 처음에 좁게 가둔 묶음일수록($\sigma_x(0)$ 작음) 나중 위치가 넓게 퍼질 수밖에 없다. 서로 다른 시각의 위치는 교환하지 않는 관측량이다.

#### 예제 15 — 조화 진동자 속 가우스 묶음의 숨쉬기

$\hat H=\tfrac{\hat p^2}{2m}+\tfrac12m\omega^2\hat x^2$ 에서 (1) 하이젠베르크 방정식을 풀어 $\hat x_H(t)$ 를 구하시오. (2) 처음 상태가 $\langle x\rangle=\langle p\rangle=0$, $\mathrm{cov}_{xp}=0$, $\sigma_x(0)=x_0/2$ 인 최소 불확정 가우스 묶음일 때 $\sigma_x(t)$ 를 구하시오($x_0=\sqrt{\hbar/m\omega}$).

**풀이**
(1) $d\hat x_H/dt=\hat p_H/m$, $d\hat p_H/dt=-m\omega^2\hat x_H$. 고전 진동자와 같은 연립 방정식이므로 $\hat x_H(t)=\hat x\cos\omega t+\dfrac{\hat p}{m\omega}\sin\omega t$.
(2) $\sigma_x^2(t)=\sigma_x^2\cos^2\omega t+\dfrac{\sigma_p^2}{m^2\omega^2}\sin^2\omega t$ (공분산 항은 0). 최소 불확정 상태이므로 $\sigma_p=\hbar/2\sigma_x=\hbar/x_0$, $\sigma_p/m\omega=x_0$. 따라서 $\sigma_x^2(t)=\tfrac{x_0^2}{4}\cos^2\omega t+x_0^2\sin^2\omega t$, $\sigma_x$ 는 $x_0/2$ 와 $x_0$ 사이를 진동수 $2\omega$ 로 오간다.

**의미** 묶음의 중심은 에렌페스트 정리대로 고전 진동을 하지만(여기서는 원점에 머문다), 폭은 '숨을 쉰다'. $\sigma_x=x_0/\sqrt2$ 로 시작하면 $\sigma_x^2(t)$ 가 상수가 되어 숨쉬기가 멈춘다. 그 상태가 바닥 상태이며, 그것을 옮겨 놓은 결맞는 상태와 이 단원의 숨 쉬는 묶음(압착 상태(squeezed state))은 「조화 진동자와 연산자 방법」에서 사다리 연산자로 다시 만난다.

#### ✔ 바로 확인

1. (O/X) 하이젠베르크 묘사에서는 상태 켓이 시간에 따라 변하지 않는다.
2. $[\hat A,\hat H]=0$ 이고 $\partial\hat A/\partial t=0$ 이면 $\hat A_H(t)$ 는?
3. 균일한 힘 $F$ 를 받는 입자($\hat H=\hat p^2/2m-F\hat x$)의 $d\hat p_H/dt$ 는?

<details>
<summary>정답</summary>

1. O — 연산자가 $\hat U^\dagger\hat A\hat U$ 로 움직인다.
2. $\hat A$ 와 같다(일정) — $\hat U$ 와 교환하므로.
3. $F$ — $[\hat p,-F\hat x]/i\hbar=F$.

</details>

### ⑪ 2준위계의 행렬 역학 — 암모니아, 결합된 두 우물, 중성미자

#### 일반적인 2준위계

두 상태만 중요한 계는 놀랄 만큼 많다. 이중 우물의 왼쪽·오른쪽, 두 분자 배치, 두 종류의 중성미자, 광자의 두 편광. 기저 $\{\lvert1\rangle,\lvert2\rangle\}$ 를 '처음에 생각한' 상태(왼쪽·오른쪽 우물처럼 우리가 준비하거나 검출하는 상태)로 잡으면 해밀토니안은 2×2 에르미트 행렬이다. 비대각 원소를 실수로 고를 수 있는 흔한 경우를 쓰자.

$$
\begin{aligned}\hat H&\doteq\begin{pmatrix}E_1&-A\\-A&E_2\end{pmatrix}\\
&=\bar E\,\hat 1-\delta\,\hat\tau_z-A\,\hat\tau_x\end{aligned}
$$

($\doteq$ 는 '이 기저에서의 행렬'이라는 뜻, $\bar E=\tfrac12(E_1+E_2)$, $\delta=\tfrac12(E_2-E_1)$, $\hat\tau$ 는 예제 10의 행렬.) 디딤돌 2에서 고유값은 $E_\mp=\bar E\mp\sqrt{\delta^2+A^2}$, 갈라짐은 $\Delta E=E_+-E_-=2\sqrt{\delta^2+A^2}$, 고유 켓은

$$
\begin{aligned}
\lvert-\rangle&=\cos\theta\,\lvert1\rangle+\sin\theta\,\lvert2\rangle\\
\lvert+\rangle&=-\sin\theta\,\lvert1\rangle+\cos\theta\,\lvert2\rangle
\end{aligned}
\qquad\tan2\theta=\frac{A}{\delta}
$$

이다.

#### 오가는 확률

$t=0$ 에 $\lvert1\rangle$ 을 준비하자. 고유 기저로 전개하면 $\lvert1\rangle=\cos\theta\lvert-\rangle-\sin\theta\lvert+\rangle$ 이고, ⑨에 따라 각 성분에 위상을 붙인다.

$$
\lvert\psi(t)\rangle=\cos\theta\,e^{-iE_-t/\hbar}\lvert-\rangle-\sin\theta\,e^{-iE_+t/\hbar}\lvert+\rangle
$$

$\lvert2\rangle$ 에서 발견될 진폭은 $\langle2\vert-\rangle=\sin\theta$, $\langle2\vert+\rangle=\cos\theta$ 를 써서 $\sin\theta\cos\theta\big(e^{-iE_-t/\hbar}-e^{-iE_+t/\hbar}\big)$ 이고, 크기 제곱을 정리하면

> [!IMPORTANT]
> **2준위계의 진동 공식**
> $$
> P_{1\to2}(t)=\sin^22\theta\;\sin^2\!\left(\frac{\Delta E\,t}{2\hbar}\right),
> \qquad
> \sin^22\theta=\frac{A^2}{\delta^2+A^2}
> $$

이다($\lvert e^{-i\alpha}-e^{-i\beta}\rvert^2=4\sin^2\tfrac{\alpha-\beta}{2}$). 진폭은 섞임의 정도가, 진동수는 고유 에너지의 갈라짐이 정한다. 두 기저 상태의 에너지가 같으면($\delta=0$) 확률이 0과 1 사이를 완전히 오가고, 많이 다르면($\lvert\delta\rvert\gg A$) 조금만 새어 나갔다 돌아온다. 이것은 외부에서 흔들어 주지 않아도 생기는 진동이다(바깥 진동장에 의한 2준위 진동은 「스핀과 각운동량의 덧셈」과 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 다룬다).

<!-- 그림 요청: 회피 교차. 가로축 δ/A(−4~4), 세로축 (E − Ē)/A(−4.5~4.5). 대각 원소 E₁ − Ē = −δ, E₂ − Ē = +δ를 서로 교차하는 두 점선 직선으로, 고유값 ±√(δ² + A²)을 두 실선 쌍곡선으로 그린다. δ = 0에서 간격 2A를 양쪽 화살표로 표시. 아래 칸에 같은 가로축으로 sin²2θ = 1/(1 + (δ/A)²)(최댓값 1, δ = ±A에서 0.5)을 그린다. -->

#### 예제 16 — 암모니아 분자의 뒤집힘

암모니아 $\mathrm{NH_3}$ 의 질소 원자는 수소 세 개가 이루는 평면의 위(배치 $\lvert1\rangle$) 또는 아래(배치 $\lvert2\rangle$)에 있을 수 있다. 「1차원 퍼텐셜 문제」의 이중 우물처럼 두 배치는 에너지가 같고($\delta=0$), 장벽을 뚫는 터널링이 비대각 원소 $-A$ 를 준다. 관측된 뒤집힘 전이 진동수는 약 $f=23.9\ \mathrm{GHz}$ (파장 약 1.26 cm)이다(메이저에 쓰인 선. 회전 상태에 따라 약 23.7~23.9 GHz 로 조금씩 달라서, 「1차원 퍼텐셜 문제」의 약 23.8 GHz 와 같은 전이이다). (1) 갈라짐 $\Delta E$ 와 $A$ 를 eV로 구하시오. (2) 질소가 위에 있는 상태로 준비하면 처음으로 완전히 아래로 가는 데 걸리는 시간은? (3) 세기 $\mathcal{E}$ 인 전기장을 걸면 쌍극자 에너지가 대각 원소를 $\pm\mu\mathcal{E}$ 만큼 바꾼다($\delta=\mu\mathcal{E}$, 여기서 $\mathcal{E}$ 는 전기장의 크기). 쌍극자 모멘트 $\mu=1.47\ \mathrm{D}=4.90\times10^{-30}\ \mathrm{C\cdot m}$ 로 어림해 $\mu\mathcal{E}=A$ 가 되는 전기장을 구하시오.

**풀이**
(1) $\Delta E=hf=6.626\times10^{-34}\times2.387\times10^{10}=1.58\times10^{-23}\ \mathrm{J}=9.87\times10^{-5}\ \mathrm{eV}$, $A=\Delta E/2=4.94\times10^{-5}\ \mathrm{eV}$.
(2) $\theta=45°$ 이므로 $P_{1\to2}=\sin^2(\Delta E\,t/2\hbar)=\sin^2(\pi ft)$. 처음으로 1이 되는 때는 $t=1/2f=2.09\times10^{-11}\ \mathrm{s}\approx21\ \mathrm{ps}$.
(3) $\mathcal{E}=A/\mu=7.91\times10^{-24}/4.90\times10^{-30}=1.6\times10^6\ \mathrm{V/m}$ (16 kV/cm).

**의미** 에너지 고유 상태 $\lvert\mp\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle\pm\lvert2\rangle)$ 은 질소가 위와 아래에 **동시에** 걸쳐 있는 상태로, 쌍극자 모멘트의 기댓값이 0이다. 약한 전기장($\mu\mathcal{E}\ll A$)에서 준위는 $E_\mp\approx\bar E\mp(A+\mu^2\mathcal{E}^2/2A)$ 로 장의 **제곱**에 비례해 움직이고, 강한 장($\mu\mathcal{E}\gg A$)에서는 $\pm\mu\mathcal{E}$ 로 **1차** 슈타르크 효과가 된다. 두 준위가 장의 기울기에서 반대 방향의 힘을 받으므로 분자 빔을 위·아래 상태로 가를 수 있고, 이것이 STEP 6의 암모니아 메이저의 출발점이다. (실제 분자에서는 회전 상태에 따라 유효 쌍극자가 이보다 작으므로 (3)은 크기의 어림이다.)

<!-- 그림 요청: 암모니아의 두 배치와 준위. 왼쪽: NH₃ 삼각뿔 구조 두 개 — 질소(파란 공)가 세 수소(흰 공)의 평면 위에 있는 |1⟩과 아래에 있는 |2⟩. 가운데: 가로축 '질소의 평면에서의 높이 z(−0.6~0.6 Å)', 세로축 퍼텐셜 에너지의 대칭 이중 우물(두 바닥 z ≈ ±0.38 Å, 가운데 장벽 약 0.25 eV — 정성적). 오른쪽: 준위 도식 — 갈라지기 전 E₀ 한 줄, 갈라진 뒤 E₋ = E₀ − A(대칭 조합 (|1⟩ + |2⟩)/√2)와 E₊ = E₀ + A(반대칭 조합), 간격 ΔE = 9.87 × 10⁻⁵ eV ↔ 23.9 GHz를 화살표로. -->

#### 예제 17 — 중성미자 진동

두 종류(맛깔)의 중성미자 $\lvert\nu_\alpha\rangle$, $\lvert\nu_\beta\rangle$ 은 약한 상호작용에서 만들어지고 검출되는 상태이지만, 질량이 정해진 상태(해밀토니안의 고유 켓) $\lvert\nu_1\rangle$, $\lvert\nu_2\rangle$ (질량 $m_1$, $m_2$)과는 섞임각 $\theta$ 만큼 돌아가 있다: $\lvert\nu_\alpha\rangle=\cos\theta\lvert\nu_1\rangle+\sin\theta\lvert\nu_2\rangle$. 운동량 $p$ 가 같고 $pc\gg m_ic^2$ 이면 $E_i=\sqrt{p^2c^2+m_i^2c^4}\approx pc+\dfrac{m_i^2c^4}{2pc}$ 이다. (1) 거리 $L$ 을 날아간 뒤 $\nu_\beta$ 로 검출될 확률을 유도하시오. (2) 실용 단위로 $P=\sin^22\theta\,\sin^2\!\big(1.27\,\Delta m^2[\mathrm{eV^2}]\,L[\mathrm{km}]/E[\mathrm{GeV}]\big)$ 임을 보이시오($\hbar c=1.973\times10^{-7}\ \mathrm{eV\cdot m}$). (3) 대기 중성미자에서 $\Delta m^2c^4\approx2.5\times10^{-3}\ \mathrm{eV^2}$, $\sin^22\theta\approx1$ 이다. $E=1\ \mathrm{GeV}$ 인 뮤온 중성미자가 처음으로 최대로 바뀌는 거리와, 머리 위 대기에서 온 경우($L\approx15\ \mathrm{km}$)의 확률을 구하시오.

**풀이**
(1) 위의 진동 공식에서 $\Delta E=E_2-E_1=\dfrac{\Delta m^2c^4}{2pc}\approx\dfrac{\Delta m^2c^4}{2E}$, $t=L/c$ 이므로 $P_{\alpha\to\beta}=\sin^22\theta\,\sin^2\!\left(\dfrac{\Delta m^2c^4L}{4\hbar cE}\right)$.
(2) $\Delta m^2$ 을 $\mathrm{eV^2}$, $L$ 을 km, $E$ 를 GeV 로 재면 $\dfrac{\Delta m^2c^4L}{4\hbar cE}=\dfrac{10^3}{4\times1.973\times10^{-7}\times10^9}\,\dfrac{\Delta m^2L}{E}=1.267\,\dfrac{\Delta m^2L}{E}$.
(3) 첫 최대는 $1.267\times2.5\times10^{-3}\times L/1=\pi/2$ 에서 $L=496\ \mathrm{km}$. $L=15\ \mathrm{km}$ 이면 위상 $0.0475$, $P=\sin^2(0.0475)=2.3\times10^{-3}$.

**의미** 머리 위에서 온 뮤온 중성미자는 거의 그대로 도착하지만, 지구 반대편에서 지구를 뚫고 온 것($L\approx1.27\times10^4\ \mathrm{km}$, 위상 약 40 rad)은 여러 번 진동해 에너지 분포에 대해 평균하면 약 절반이 사라진 것처럼 보인다. 1998년 슈퍼가미오칸데 실험이 바로 이 위·아래 비대칭을 보고, 중성미자에 **질량이 있다**는 것($\Delta m^2\ne0$)을 보였다. 진동이 일어나려면 질량 차와 섞임(만들어지는 기저와 에너지 기저가 다름)이 둘 다 있어야 한다. 실제로는 세 가지 맛깔이 있어 3×3 섞임 행렬을 쓴다.

<!-- 그림 요청: 중성미자 진동 확률. 가로축 L/E(km/GeV, 0~2000), 세로축 P(ν_μ → ν_τ)(0~1). 곡선 P = sin²(1.267 × 2.5×10⁻³ × L/E)(sin²2θ = 1). 첫 최대 L/E = 496에 점선과 이름표, 오른쪽 위 구간에 "에너지 퍼짐으로 평균하면 1/2"이라는 수평 점선. 위쪽 가로축에 E = 1 GeV일 때의 예: '머리 위 L ≈ 15 km', '지구 지름 L ≈ 12 700 km'(그래프 밖이면 화살표로). -->

<!-- 시뮬레이션 요청: 2준위계의 시간 변화와 회피 교차. 슬라이더: 반차이 δ(−3A~3A), 결합 A(0~2, 임의 에너지 단위), 시간 배속. 왼쪽 위 그래프: 고유값 E± = ±√(δ² + A²)을 δ의 함수로 그린 회피 교차 곡선 위에 현재 δ를 점으로 표시. 왼쪽 아래: 시간에 따른 P₁(t)와 P₂(t) = sin²2θ·sin²(ΔE t/2ħ) 곡선이 실시간으로 그려진다. 오른쪽: 두 우물(또는 암모니아의 위·아래 배치) 그림에서 각 쪽의 확률을 원의 크기로 보이고, '측정' 버튼을 누르면 왼쪽/오른쪽 중 하나로 무너졌다가 다시 진동을 시작하게 한다. 프리셋: '암모니아(δ = 0)', '전기장 속 암모니아(δ = A)', '중성미자(가로축을 L/E로 바꾸어 표시)'. 무기화학 5의 mj-donor-acceptor-2level은 정적인 준위와 섞임만 보이므로, 이 시뮬레이션은 시간에 따른 오감과 측정을 보이는 데 중심을 둔다. -->

#### ✔ 바로 확인

1. (O/X) 2준위계에서 두 기저 상태의 에너지가 같으면 확률이 0과 1 사이를 완전히 오간다.
2. $\delta=A$ 일 때 $P_{1\to2}$ 의 최댓값은?
3. 중성미자의 질량이 모두 같다면 맛깔 진동이 일어나는가?

<details>
<summary>정답</summary>

1. O — $\delta=0$ 이면 $\sin^22\theta=1$.
2. $\tfrac12$ — $A^2/(A^2+A^2)$.
3. 아니다 — $\Delta E=0$ 이라 위상 차가 생기지 않는다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 켓 $\lvert\psi\rangle$ 은 파동 함수 $\psi(x)$ 의 다른 이름이다 | 같은 켓의 성분이 $\psi(x)$, $\phi(p)$, $c_n$ 으로 여럿이다 | 켓은 기저를 고르기 전의 상태, 파동 함수는 위치 기저 성분 $\langle x\vert\psi\rangle$ |
| 계수의 위상은 측정에 아무 영향이 없다 | 예제 1에서 상대 위상만 바꾸어도 겹침 확률이 0.9 → 0.1 | **전체** 위상만 무의미하다. 상대 위상은 다른 기저의 확률을 바꾼다 |
| 기댓값은 가장 자주 나오는 측정값이다 | 예제 4에서 $\langle\hat A\rangle=2$ 이지만 측정값은 1과 4뿐이다 | 기댓값은 고유값을 확률로 가중한 평균이며 측정되지 않을 수 있다 |
| 교환하지 않는 관측량은 공통 고유 켓이 하나도 없다 | $l=0$ 상태는 $\hat L_x$, $\hat L_y$, $\hat L_z$ 모두의 고유 켓이다 | 공통 고유 **기저**가 없을 뿐이다 |
| 불확정성의 하한은 언제나 $\hbar/2$ 같은 상수이다 | 하한 $\tfrac12\lvert\langle[\hat A,\hat B]\rangle\rvert$ 는 상태에 따라 다르고 0일 수도 있다 | 상수 하한은 $[\hat x,\hat p]=i\hbar$ 처럼 교환자가 상수일 때뿐이다 |
| $\Delta E\,\Delta t\ge\hbar/2$ 는 시간 연산자와의 로버트슨 부등식이다 | 시간은 매개변수이고 에르미트 연산자가 아니다 | $\Delta t$ 는 다른 관측량이 변하는 시간(만델스탐–탐)이나 수명으로 정의된다 |
| 측정에 따른 상태 변화도 $\hat U(t)$ 로 기술된다 | 투영 $\hat P_a$ 는 유니터리가 아니고 되돌릴 수 없다 | 측정 사이에는 유니터리 변화, 측정에서는 투영 — 둘의 관계가 측정 문제 |
| 하이젠베르크 묘사에서는 기댓값이 시간에 무관하다 | 상태는 고정되지만 연산자 $\hat A_H(t)$ 가 변한다 | 두 묘사는 모든 기댓값과 확률을 똑같이 예측한다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 형식 체계가 어떻게 넓어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 대학원 과목·분야 | 이어지는 내용 |
|---|---|
| 고급 양자역학 | 밀도 연산자, 상호작용 묘사와 다이슨 급수, 대칭과 유니터리 표현(위그너 정리), 경로 적분 |
| 수리 물리·함수 해석 | 무한 차원에서의 자기 수반성과 정의역, 연속 스펙트럼을 다루는 리그드 힐베르트 공간 |
| 양자 정보 | 열린 계와 양자 채널, 일반화된 측정(POVM), 결어긋남 |
| 입자 물리 | 세 맛깔 중성미자의 섞임 행렬, 물질 속 진동(MSW 효과), CP 위반 |
| 양자 광학 | 편광·광자 수 상태의 측정, 압착된 빛(압착광) |

### 맛보기 ① 밀도 연산자 — 확률을 두 겹으로

편광되지 않은 빛의 광자는 어떤 켓으로 쓸 수 있을까? $\tfrac{1}{\sqrt2}(\lvert H\rangle+\lvert V\rangle)=\lvert D\rangle$ 은 대각선 편광자를 100 % 통과하므로 아니다. 우리가 모르는 것(어느 편광으로 만들어졌는가)에 대한 고전적 확률 $p_i$ 와 양자적 확률을 함께 담으려면 **밀도 연산자** $\hat\rho=\sum_ip_i\lvert\psi_i\rangle\langle\psi_i\rvert$ 를 쓴다. 기댓값은 $\langle\hat A\rangle=\mathrm{Tr}(\hat\rho\hat A)$, 확률은 $\mathrm{Tr}(\hat\rho\hat P_a)$ 이다. 편광되지 않은 빛은 $\hat\rho=\tfrac12\hat 1$ 로, 어느 기저로 재도 반반이다. $\mathrm{Tr}\,\hat\rho^2=1$ 이면 순수한 상태, 1보다 작으면 **섞인 상태**이다. 결어긋남과 열평형(통계역학의 $\hat\rho=e^{-\beta\hat H}/Z$)이 모두 이 언어로 쓰인다.

### 맛보기 ② 상호작용 묘사와 다이슨 급수

해밀토니안이 $\hat H=\hat H^0+\hat H'(t)$ 일 때, 잘 아는 $\hat H^0$ 의 시간 변화는 연산자에 맡기고(하이젠베르크처럼) $\hat H'$ 에 의한 변화만 상태에 남기는 중간 묘사를 **상호작용 묘사**라 한다. 그 시간 전개 연산자는 시간 순서를 지킨 급수 $\hat U_I=\hat 1-\tfrac{i}{\hbar}\int\hat H'_I dt_1+\left(-\tfrac{i}{\hbar}\right)^2\iint_{t_1>t_2}\hat H'_I(t_1)\hat H'_I(t_2)dt_1dt_2+\cdots$ (**다이슨 급수**)로 쓰인다. 첫째 항이 「시간 의존 섭동 이론과 빛–물질 상호작용」의 1차 섭동론이고, 항 하나하나를 그림으로 그린 것이 양자장론의 파인먼 도표이다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 상태 | 정규화된 켓(순수한 상태) | 밀도 연산자, 섞인 상태, 열린 계 |
| 관측량 | 고유 켓이 완전한 에르미트 연산자 | 자기 수반 연산자와 정의역, 스펙트럼 측도 |
| 측정 | 투영(사영) 측정 | 일반화된 측정(POVM), 약한 측정 |
| 시간 변화 | $e^{-i\hat Ht/\hbar}$, 두 묘사 | 상호작용 묘사, 다이슨 급수, 경로 적분 |
| 2준위계 | 고정된 2×2 해밀토니안 | 세 맛깔 섞임, 물질 효과, 열린 2준위계(큐비트의 결어긋남) |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 암모니아 메이저와 원자 시계

예제 16의 두 준위는 전기장의 기울기에서 반대 방향의 힘을 받는다. 1950년대 초 타운스(Townes) 연구진은 이 힘으로 위쪽 준위의 암모니아 분자만 골라 23.9 GHz 공진기에 넣어, 유도 방출로 증폭된 마이크로파를 얻었다(최초의 메이저). 두 준위 사이의 진동수가 분자의 성질로 정해진다는 점이 정밀한 진동수 표준의 원리이며, 오늘날의 세슘·광학 원자 시계도 '2준위계의 진동수에 기준을 맞춘다'는 같은 생각 위에 서 있다.

### 사례 2. 중성미자 진동 실험

예제 17의 공식은 실험 설계의 지침이다. 가속기에서 만든 중성미자를 수백 km 떨어진 검출기로 보내는 장기선 실험은 $1.27\,\Delta m^2L/E\approx\pi/2$ 가 되도록 거리와 에너지를 고른다. 예를 들어 약 295 km 떨어진 검출기에 약 0.6 GeV의 빔을 보내면 대기 중성미자의 $\Delta m^2$ 에서 위상이 거의 $\pi/2$ 가 된다. 중성미자 질량의 발견(대기 중성미자, 태양 중성미자)에는 2015년 노벨 물리학상이 주어졌다.

### 사례 3. 양자 키 분배

예제 3의 $HV$ 기저와 $DA$ 기저는 한 기저의 상태가 다른 기저에서 늘 반반으로 갈린다. 보내는 사람이 두 기저 가운데 하나를 무작위로 골라 광자를 보내고, 받는 사람도 무작위 기저로 잰 뒤 기저가 같았던 경우만 남기면 비밀 열쇠가 된다(1984년 제안된 BB84 방식). 엿듣는 사람은 기저를 모르고 재야 하므로 ④의 투영 때문에 상태를 흐트러뜨리고, 그 흔적이 오류율로 드러난다. 측정 가설이 보안을 보장하는 셈이다.

### 사례 4. 반도체 양자 점의 전하 큐비트

반도체 속에 나란히 만든 두 양자 점에 전자 하나를 넣으면 '왼쪽·오른쪽' 2준위계가 된다(문제 8). 게이트 전압으로 반차이 $\delta$ 를, 두 점 사이 장벽으로 결합 $A$ 를 조절해 ⑪의 진동을 나노초 규모에서 직접 관측한다. 초전도 회로 큐비트와 함께 양자 컴퓨터의 기본 단위로 연구되며, 이때 연산 하나의 최소 시간은 ⑧의 속도 제한이 정한다.

### 관련 진로

| 분야 | 하는 일 | 이 단원과의 연결 |
|---|---|---|
| 양자 정보·양자 컴퓨팅 | 큐비트 설계, 양자 알고리즘, 오류 정정 | 켓·유니터리·측정 가설 |
| 정밀 측정·시간 표준 | 원자 시계, 원자 간섭계 | 2준위계, 에너지–시간 관계 |
| 입자·천체 입자 물리 | 중성미자 검출기, 가속기 실험 | 섞임과 진동, 폭과 수명 |
| 양자 광학·광통신 | 단일 광자원, 양자 암호 | 편광 기저, 투영 측정 |
| 반도체 소자 | 양자 점·양자 우물 소자 | 결합된 우물의 행렬 역학 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 행렬 역학으로 슈뢰딩거 방정식 풀기

**목표** 무한 우물 고유 기저에서 연산자를 행렬로 만들고 대각화해, 새로운 퍼텐셜의 준위를 구한다. 기저를 잘라 낸 효과를 교환자로 확인한다.

**준비물** python(numpy), 예제 2의 행렬 원소 식

**과정**
1. 단위를 $\hbar=m=a=1$ 로 잡고 $N\times N$ 행렬 $X$, $P$ 를 예제 2의 식으로 만든다($N=5,\ 20,\ 80$).
2. $C=(XP-PX)/i$ 를 계산해 대각 원소를 $n$ 에 대해 그린다. 어느 $n$ 에서 1(곧 $\hbar$)에서 벗어나는가?
3. 우물 바닥이 기울어진 퍼텐셜 $V(x)=Fx$ ($F=20$)를 생각한다. $H_{mn}=\tfrac{n^2\pi^2}{2}\delta_{mn}+F\,x_{mn}$ 을 만들고 `numpy.linalg.eigh` 로 대각화한다.
4. $N$ 을 늘리며 가장 낮은 세 고유값이 수렴하는 모습을 표에 적는다.
5. 바닥 상태 고유 벡터의 성분으로 파동 함수 $\sum_nc_n\sqrt2\sin(n\pi x)$ 를 그리고, 기울기 때문에 왼쪽으로 치우치는지 확인한다.

```python
import numpy as np
def mats(N):
    n = np.arange(1, N+1); m, k = np.meshgrid(n, n, indexing='ij')
    odd = (m + k) % 2 == 1
    X = np.where(m == k, 0.5, 0.0)
    X[odd] = -8*m[odd]*k[odd]/(np.pi**2*(m[odd]**2 - k[odd]**2)**2)
    P = np.zeros((N, N), complex)
    P[odd] = 4j*m[odd]*k[odd]/(k[odd]**2 - m[odd]**2)
    return n, X, P
n, X, P = mats(20)
H = np.diag(n**2*np.pi**2/2) + 20*X
print(np.linalg.eigvalsh(H)[:3])
```

**결과 기록**

| $N$ | $E_1$ | $E_2$ | $E_3$ | $C$ 의 마지막 대각 원소 |
|---|---|---|---|---|
| 5 | | | | |
| 20 | | | | |
| 80 | | | | |

**생각해 보기**
1. $C$ 의 대각합이 $N$ 과 무관하게 0인 까닭을 설명해 보자.
2. 1차 섭동론(「시간 무관 섭동 이론」)에서 바닥 상태의 에너지 변화는 $F\,x_{11}=F/2$ 이다. 표의 $E_1-\pi^2/2$ 와 비교하고, 차이가 어디서 오는지 토의해 보자.
3. 같은 방법으로 $V=\tfrac12\omega^2(x-\tfrac12)^2$ 를 넣으면 $\omega$ 가 클 때 준위 간격이 $\omega$ 에 가까워지는가?

### 활동 B. (실험) 편광자로 보른 규칙과 측정의 투영 확인하기

**목표** 편광자를 지난 빛의 세기로 $\lvert\langle\theta'\vert\theta\rangle\rvert^2=\cos^2(\theta'-\theta)$ 를 확인하고, 세 편광자 실험으로 측정이 상태를 바꿈을 보인다.

**준비물** 출력 1 mW 이하의 레이저 포인터(또는 LED와 조리개), 회전 눈금이 있는 편광 필름 3장, 광 검출기(포토다이오드와 멀티미터 또는 조도 센서), 광학대와 받침, 암막

**과정**
1. 레이저 빛을 첫 편광자(0°)에 통과시켜 수평 편광 상태를 준비하고, 그 세기 $I_0$ 를 잰다.
2. 둘째 편광자를 0°에서 180°까지 15° 간격으로 돌리며 통과 세기 $I(\theta)$ 를 기록한다.
3. 둘째 편광자를 90°로 두어 세기가 거의 0임을 확인한 뒤, 그 사이에 셋째 편광자를 넣고 0°~90°로 돌리며 세기를 잰다.
4. 세기를 '광자 하나가 통과할 확률'로 해석해 $\cos^2\theta$ 와 $\tfrac14\sin^22\phi$ (가운데 편광자 각 $\phi$)에 맞춰 본다.

**결과 기록**

| 각도 (°) | 두 장: $I/I_0$ | $\cos^2\theta$ | 세 장: $I/I_0$ | $\tfrac14\sin^22\phi$ |
|---|---|---|---|---|
| 0 | | | | |
| 30 | | | | |
| 45 | | | | |
| 60 | | | | |
| 90 | | | | |

**생각해 보기**
1. 세 장일 때 세기가 가장 큰 가운데 편광자의 각은? 이것이 예제 5와 맞는가?
2. 편광 필름의 소광비(완전히 엇갈렸을 때 새는 빛)가 결과에 주는 영향을 어떻게 보정할 수 있을까?
3. 세기가 아주 약해 광자를 하나씩 셀 수 있다면, 측정 결과는 어떤 모습이 될까? 몇 개를 세야 확률을 1 % 정밀도로 정할 수 있는지 어림해 보자.

> [!WARNING]
> **안전 수칙** — 레이저 빛을 눈으로 직접 보거나 거울·금속면에 반사시켜 눈높이로 보내지 않는다. 출력 1 mW 이하(2등급)의 레이저만 쓰고, 빔 경로를 눈높이보다 낮게 둔다. 암막 속에서는 바닥의 전선과 받침에 걸려 넘어지지 않게 정리한다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 정규 직교 기저 $\{\lvert1\rangle,\lvert2\rangle,\lvert3\rangle\}$ 에서 $\lvert\psi\rangle=N(\lvert1\rangle+2i\lvert2\rangle-\lvert3\rangle)$ 이다. (1) $N>0$ 을 구하시오. (2) $\lvert\phi\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle+\lvert2\rangle)$ 와의 안쪽 곱 $\langle\phi\vert\psi\rangle$ 과 $\lvert\langle\phi\vert\psi\rangle\rvert^2$ 을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $N=1/\sqrt6$ (2) $\langle\phi\vert\psi\rangle=\dfrac{1+2i}{\sqrt{12}}$, $\lvert\cdot\rvert^2=\dfrac{5}{12}=0.417$

(1) $\langle\psi\vert\psi\rangle=N^2(1+4+1)=1$. (2) $\langle\phi\rvert$ 의 성분은 실수라 켤레가 그대로이다. 공통 성분 $\lvert1\rangle$, $\lvert2\rangle$ 에서 $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt6}(1+2i)$.

</details>

**2.** 다음 가운데 에르미트 연산자를 모두 고르시오($\hat A$, $\hat B$ 는 에르미트). (가) $\begin{pmatrix}1&i\\-i&2\end{pmatrix}$ (나) $\begin{pmatrix}0&i\\i&0\end{pmatrix}$ (다) $\hat x\hat p$ (라) $\hat x\hat p+\hat p\hat x$ (마) $i[\hat A,\hat B]$

<details>
<summary>정답 및 해설</summary>

**정답** (가), (라), (마)

(가) 켤레 전치가 자기 자신. (나) 켤레 전치는 $\begin{pmatrix}0&-i\\-i&0\end{pmatrix}$, 곧 자기 자신의 $-1$ 배(반에르미트). (다) $(\hat x\hat p)^\dagger=\hat p\hat x=\hat x\hat p-i\hbar$ 로 다르다. (라) 수반을 취하면 두 항이 자리를 바꿀 뿐이다. (마) $(i[\hat A,\hat B])^\dagger=-i[\hat B,\hat A]=i[\hat A,\hat B]$.

</details>

**3.** 다음 교환자를 구하시오. (1) $[\hat x,\hat p^3]$ (2) $[\hat x^2,\hat p]$ (3) $[\hat x\hat p,\hat x]$ (4) $\hat H=\hat p^2/2m+V(\hat x)$ 일 때 $[\hat H,\hat p]$

<details>
<summary>정답 및 해설</summary>

**정답** (1) $3i\hbar\hat p^2$ (2) $2i\hbar\hat x$ (3) $-i\hbar\hat x$ (4) $i\hbar V'(\hat x)$

(1) 예제 9 (1)에서 $n=3$. (2) $\hat x[\hat x,\hat p]+[\hat x,\hat p]\hat x$. (3) $\hat x[\hat p,\hat x]$. (4) $[V,\hat p]=-[\hat p,V]=i\hbar V'$ (양자역학 1 디딤돌 4).

</details>

**4.** 2준위계에서 관측량 $\hat B\doteq b\begin{pmatrix}0&-i\\i&0\end{pmatrix}$ 이고 상태가 $\lvert\psi\rangle=\tfrac12(\sqrt3\lvert1\rangle+i\lvert2\rangle)$ 이다. (1) $\hat B$ 의 고유값과 고유 켓은? (2) 각 값이 나올 확률과 $\langle\hat B\rangle$ 을 구하시오. (3) $+b$ 를 얻은 직후 $\{\lvert1\rangle,\lvert2\rangle\}$ 기저로 재면 $\lvert1\rangle$ 이 나올 확률은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\pm b$, $\lvert\pm\rangle=\tfrac{1}{\sqrt2}(\lvert1\rangle\pm i\lvert2\rangle)$ (2) $P(+b)=\tfrac{2+\sqrt3}{4}=0.933$, $P(-b)=0.067$, $\langle\hat B\rangle=\tfrac{\sqrt3}{2}b$ (3) $\tfrac12$

(2) $\langle+\vert\psi\rangle=\tfrac{1}{2\sqrt2}\big(\sqrt3+(-i)(i)\big)=\tfrac{\sqrt3+1}{2\sqrt2}$, 제곱 $\tfrac{4+2\sqrt3}{8}$. $\langle\hat B\rangle=b(0.933-0.067)=0.866b$. 직접 $\langle\psi\vert\hat B\vert\psi\rangle$ 로 계산해도 같다. (3) 측정 뒤 상태 $\lvert+\rangle$ 에서 $\lvert\langle1\vert+\rangle\rvert^2=\tfrac12$. 처음 상태에서는 $\tfrac34$ 이었으므로 중간 측정이 그 정보를 지웠다.

</details>

**5.** 철-57의 14.4 keV 들뜬 준위는 반감기가 약 98 ns이다(뫼스바우어 분광에 쓰인다). (1) 평균 수명 $\tau$ 와 에너지 폭 $\Gamma=\hbar/\tau$ 를 구하시오($\hbar=6.582\times10^{-16}\ \mathrm{eV\cdot s}$). (2) 상대 폭 $\Gamma/E$ 를 구하고 예제 12의 Z 보손과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tau=141\ \mathrm{ns}$, $\Gamma=4.7\times10^{-9}\ \mathrm{eV}$ (2) $3.2\times10^{-13}$

(1) $\tau=t_{1/2}/\ln2=98/0.693=141\ \mathrm{ns}$, $\Gamma=6.582\times10^{-16}/1.41\times10^{-7}=4.7\times10^{-9}\ \mathrm{eV}$. (2) $4.7\times10^{-9}/1.44\times10^{4}=3.2\times10^{-13}$. Z 보손은 $2.50/91.2\approx0.027$ 로 비교할 수 없이 넓다. 이렇게 좁은 선이라서 뫼스바우어 분광은 원자핵 주위의 아주 작은 에너지 이동(화학 환경, 중력 적색 이동)까지 잴 수 있다.

</details>

### 응용

**6.** 무한 우물 $n$ 번째 상태에서 $\sigma_x^2=a^2\left(\dfrac{1}{12}-\dfrac{1}{2n^2\pi^2}\right)$, $\sigma_p=n\pi\hbar/a$ 이다. (1) $\sigma_x\sigma_p$ 를 $n$ 의 식으로 쓰고 $n=1,\ 2$ 의 값을 구하시오. (2) 이 상태들이 최소 불확정 상태가 아님을 ⑦의 등호 조건으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sigma_x\sigma_p=\dfrac\hbar2\sqrt{\dfrac{n^2\pi^2}{3}-2}$, $n=1$: $0.568\hbar$, $n=2$: $1.67\hbar$ (2) 서술

(1) $\sigma_x\sigma_p=\hbar\sqrt{\tfrac{n^2\pi^2}{12}-\tfrac12}$. $n=1$: $\sqrt{0.8225-0.5}=0.568$. $n=2$: $\sqrt{3.290-0.5}=1.670$.
(2) 등호는 가우스 꼴 파동 함수에서만 성립한다. 사인 함수는 가우스가 아니고 우물 벽에서 0으로 잘려 있다. $n$ 이 클수록 마디가 많아 $\sigma_p$ 가 빨리 커진다.

</details>

**7.** 원편광 광자 $\lvert R\rangle=\tfrac{1}{\sqrt2}(\lvert H\rangle+i\lvert V\rangle)$ 을 투과축이 각 $\theta$ 인 선형 편광자에 보낸다. (1) 통과 확률을 $\theta$ 의 함수로 구하시오. (2) 통과한 광자를 다시 원편광 분석기($\{\lvert R\rangle,\lvert L\rangle\}$ 측정)로 재면 $\lvert R\rangle$ 이 나올 확률은? (3) 같은 장치로 '광자 하나'가 $\lvert R\rangle$ 인지 $\lvert D\rangle$ 인지 확실히 가려낼 수 있는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tfrac12$ (모든 $\theta$) (2) $\tfrac12$ (3) 없다

(1) $\langle\theta\vert R\rangle=\tfrac{1}{\sqrt2}(\cos\theta+i\sin\theta)=\tfrac{1}{\sqrt2}e^{i\theta}$, 크기 제곱 $\tfrac12$. (2) 통과 뒤 상태는 $\lvert\theta\rangle$ 이고 $\lvert\langle R\vert\theta\rangle\rvert^2=\tfrac12$. (3) $\lvert R\rangle$ 와 $\lvert D\rangle$ 은 직교하지 않으므로($\lvert\langle D\vert R\rangle\rvert^2=\tfrac12$), 어떤 투영 측정도 한 번에 확실히 가를 수 없다. 직교하는 상태만 확실히 구별된다.

</details>

**8.** 이웃한 두 양자 점에 전자 하나가 있다. 왼쪽·오른쪽 기저에서 $\hat H\doteq\begin{pmatrix}\varepsilon/2&-t_c\\-t_c&-\varepsilon/2\end{pmatrix}$ 이고 $t_c=10\ \mu\mathrm{eV}$, $\varepsilon=20\ \mu\mathrm{eV}$ 이다. (1) 고유 에너지의 갈라짐 $\Delta E$ 는? (2) 왼쪽에 준비한 전자가 오른쪽에서 발견될 확률의 최댓값과, 처음 그 값에 이르는 시간을 구하시오($h=4.136\times10^{-15}\ \mathrm{eV\cdot s}$). (3) 오른쪽으로 완전히 옮기려면 $\varepsilon$ 을 어떻게 해야 하는가?

<!-- 그림 요청: 문제 8의 이중 양자 점. 가로축 위치, 세로축 전자의 퍼텐셜 에너지. 두 개의 네모 우물(왼쪽 L, 오른쪽 R)과 가운데 얇은 장벽. 왼쪽 우물의 준위를 +ε/2, 오른쪽을 −ε/2 높이에 짧은 가로선으로 그리고, 장벽을 가로지르는 양쪽 화살표에 "t_c"라고 적는다. 우물 아래에 게이트 전극 두 개(ε 조절)를 네모로 그린다. 수치는 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $28.3\ \mu\mathrm{eV}$ (2) $0.50$, 약 73 ps (3) $\varepsilon=0$

(1) ⑪의 꼴에서 $\delta=-\varepsilon/2$, $A=t_c$. $\Delta E=2\sqrt{\varepsilon^2/4+t_c^2}=\sqrt{\varepsilon^2+4t_c^2}=\sqrt{400+400}=28.3\ \mu\mathrm{eV}$.
(2) $\sin^22\theta=t_c^2/(\varepsilon^2/4+t_c^2)=100/200=0.50$. 최댓값에 처음 이르는 때는 $\Delta E\,t/2\hbar=\pi/2$, $t=h/2\Delta E=4.136\times10^{-15}/(2\times2.83\times10^{-5})=7.3\times10^{-11}\ \mathrm{s}$.
(3) 두 점의 준위를 맞추면($\delta=0$) 완전히 오간다. 이때 걸리는 시간은 $h/4t_c=103\ \mathrm{ps}$.

</details>

**9.** 균일한 힘 $F$ 를 받는 입자 $\hat H=\hat p^2/2m-F\hat x$ 에서 (1) 하이젠베르크 방정식으로 $\hat x_H(t)$ 를 구하시오. (2) $\sigma_x(t)$ 가 $F$ 와 무관함을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\hat x_H(t)=\hat x+\dfrac{\hat p}{m}t+\dfrac{F}{2m}t^2$ (2) 서술

(1) $d\hat p_H/dt=[\hat p,-F\hat x]/i\hbar=F$ 이므로 $\hat p_H=\hat p+Ft$, $d\hat x_H/dt=\hat p_H/m$ 를 적분한다.
(2) $F$ 는 숫자(단위 연산자의 배수)로만 들어가므로 $\hat x_H-\langle\hat x_H\rangle=(\hat x-\langle x\rangle)+(\hat p-\langle p\rangle)t/m$ 은 자유 입자와 같다. 묶음은 자유 낙하하면서 자유 입자와 똑같이 퍼진다(양자역학 1 ⑤: 힘이 1차 이하이면 중심이 정확히 고전 궤도를 따른다).

</details>

### 융합·서술형

**10.** 예제 10의 2준위 상태 $\lvert\psi\rangle=\cos\tfrac\theta2\lvert L\rangle+e^{i\varphi}\sin\tfrac\theta2\lvert R\rangle$ 에서 (1) 모든 $\theta$, $\varphi$ 에 대해 $\hat\tau_z$, $\hat\tau_x$ 의 로버트슨–슈뢰딩거 부등식이 등호임을 보이시오. (2) 이 결과가 슈바르츠 부등식의 등호 조건과 어떻게 이어지는지 2차원 공간의 성질로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 양변 모두 $\sin^2\theta\,(1-\sin^2\theta\cos^2\varphi)$ (2) 서술

(1) $\langle\hat\tau_z\rangle=\cos\theta$, $\langle\hat\tau_x\rangle=\sin\theta\cos\varphi$, $\langle\hat\tau_y\rangle=\sin\theta\sin\varphi$, $\{\hat\tau_z,\hat\tau_x\}=0$. 왼쪽 $=\sin^2\theta\,(1-\sin^2\theta\cos^2\varphi)$. 오른쪽 $=\cos^2\theta\sin^2\theta\cos^2\varphi+\sin^2\theta\sin^2\varphi=\sin^2\theta\big(\cos^2\varphi-\sin^2\theta\cos^2\varphi+\sin^2\varphi\big)$ 로 같다.
(2) $\lvert f\rangle=(\hat\tau_z-\langle\tau_z\rangle)\lvert\psi\rangle$, $\lvert g\rangle$ 은 모두 $\lvert\psi\rangle$ 와 직교한다($\langle\psi\vert f\rangle=0$). 2차원 공간에서 $\lvert\psi\rangle$ 와 직교하는 방향은 하나뿐이므로 $\lvert f\rangle$ 와 $\lvert g\rangle$ 은 언제나 평행하고 슈바르츠 부등식이 등호가 된다. 로버트슨 부등식은 그중 실수부(공분산)를 버리므로 등호가 아닐 수 있다.

**채점 포인트** ① 세 기댓값과 반교환자 0을 바르게 씀 ② 양변 정리로 등식 확인 ③ $\lvert f\rangle,\lvert g\rangle\perp\lvert\psi\rangle$ 과 2차원에서의 평행성으로 설명

</details>

**11.** 한 학생이 "위치와 운동량을 충분히 큰 $N\times N$ 행렬로 나타내면 $[\hat x,\hat p]=i\hbar\,\hat 1$ 을 만족하게 할 수 있고, 그러면 양자역학을 모두 유한 행렬로 계산할 수 있다"고 주장한다. 이 주장을 평가하고, 예제 2·탐구 활동 A의 결과와 함께 무한 차원 힐베르트 공간이 필요한 까닭을 쓰시오. 그런데도 2준위계를 유한 행렬로 다루어도 되는 까닭은 무엇인가?

<details>
<summary>정답 및 해설</summary>

**정답** 서술

유한 행렬에서는 $\mathrm{tr}(XP)=\mathrm{tr}(PX)$ 이므로 교환자의 대각합이 0이지만, $i\hbar\,\hat 1$ 의 대각합은 $i\hbar N\ne0$ 이다. 따라서 어떤 $N$ 으로도 불가능하다. 잘라 낸 행렬에서는 왼쪽 위 원소들이 $i\hbar$ 에 다가가는 대신 마지막 대각 원소가 큰 음수(예를 들어 $N=20$ 에서 약 $-16.5i\hbar$)가 되어 대각합을 0으로 맞춘다(탐구 활동 A). 정준 교환 관계는 위치·운동량이 연속이고 한없이 클 수 있음을 뜻하며, 무한 차원과 연속 스펙트럼이 필요하다. 2준위계는 연속 변수 전체를 다루는 것이 아니라 에너지가 가까운 두 상태만 남기고 나머지와의 섞임을 무시한 **근사 모형**이다. 다른 준위가 멀리 떨어져 있으면(암모니아에서 진동 들뜸은 뒤집힘 갈라짐보다 훨씬 크다) 그 근사가 정확하다. 편광처럼 상태 공간이 원래 2차원인 자유도도 있다.

**채점 포인트** ① 대각합 논증 ② 잘린 행렬의 오차가 가장자리에 몰림을 자료로 설명 ③ 2준위 근사의 조건(다른 준위와의 간격)과 본래 유한 차원인 자유도 구별

</details>

### 실력 다지기

**12.** 예제 16의 암모니아 모형($A=4.94\times10^{-5}\ \mathrm{eV}$, $\mu=4.90\times10^{-30}\ \mathrm{C\cdot m}$)에서 (1) $\mathcal{E}=1.0\times10^5\ \mathrm{V/m}$ 일 때 위쪽 준위의 에너지 이동을 정확한 식과 근사식 $\mu^2\mathcal{E}^2/2A$ 로 구해 비교하시오. (2) $\mathcal{E}=1.0\times10^7\ \mathrm{V/m}$ 에서는 어느 근사가 맞는가? (3) 약한 장에서 에너지 고유 상태의 쌍극자 기댓값이 장에 비례함을 섞임각으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 둘 다 $9.5\times10^{-8}\ \mathrm{eV}$ (2) 1차 근사 $\mu\mathcal{E}=3.06\times10^{-4}\ \mathrm{eV}$ ($\bar E$ 에서 잰 위쪽 준위의 정확한 값 $3.10\times10^{-4}\ \mathrm{eV}$) (3) 서술

(1) $\mu\mathcal{E}=4.90\times10^{-25}\ \mathrm{J}=3.06\times10^{-6}\ \mathrm{eV}\ll A$. 정확히 $\sqrt{A^2+\mu^2\mathcal{E}^2}-A=9.48\times10^{-8}\ \mathrm{eV}$, 근사 $\mu^2\mathcal{E}^2/2A=9.49\times10^{-8}\ \mathrm{eV}$.
(2) $\mu\mathcal{E}=3.06\times10^{-4}\ \mathrm{eV}\approx6.2A$. $E_+-\bar E=\sqrt{A^2+\mu^2\mathcal{E}^2}=3.10\times10^{-4}\ \mathrm{eV}$ 로 $\mu\mathcal{E}$ 에 가깝다(장이 없을 때의 준위 $\bar E+A$ 에서 잰 이동은 $2.6\times10^{-4}\ \mathrm{eV}$). 2차 근사의 이동 $\mu^2\mathcal{E}^2/2A=9.5\times10^{-4}\ \mathrm{eV}$ 는 크게 틀린다.
(3) 쌍극자 연산자는 $\mu\hat\tau_z$ (기저 $\lvert1\rangle,\lvert2\rangle$)이고, 고유 켓 $\lvert-\rangle$ 에서 기댓값은 $\mu(\cos^2\theta-\sin^2\theta)=\mu\cos2\theta$ 이다. $\tan2\theta=A/\delta$ 에서 $\delta=\mu\mathcal{E}\ll A$ 이면 $\cos2\theta\approx\mu\mathcal{E}/A$, 곧 $\langle\text{쌍극자}\rangle\approx\mu^2\mathcal{E}/A$ 로 장에 비례한다(유도 쌍극자, 분극률 $\mu^2/A$).

</details>

**13.** 무한 우물의 $n$ 번째 상태의 운동량 분포는 $\lvert\phi_n(p)\rvert^2=\dfrac{a}{\hbar}\cdot\dfrac{2\pi n^2\big[1-(-1)^n\cos(pa/\hbar)\big]}{\big[n^2\pi^2-(pa/\hbar)^2\big]^2}$ 이다. (1) $n=1$ 일 때 예제 7의 식과 같음을 보이시오. (2) 수치 계산에 따르면 $n=10$ 에서 분포의 봉우리는 $p\approx\pm0.994\,n\pi\hbar/a$ 에 있고, $\lvert p\rvert$ 가 $n\pi\hbar/a$ 의 ±10 % 안에 있을 확률은 0.78이다($n=1$ 에서는 0.10). 이 결과를 대응 원리로 해석하시오. (3) $\lvert p\rvert$ 가 정확히 $n\pi\hbar/a$ 인 값만 나오지 않는 까닭을 ⑤의 말로 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1+\cos u=2\cos^2(u/2)$ 로 같다 (2)·(3) 서술

(1) $n=1$: $2\pi(1+\cos u)/(\pi^2-u^2)^2=4\pi\cos^2(u/2)/(\pi^2-u^2)^2$.
(2) 고전 입자는 벽 사이를 일정한 속력으로 오가므로 운동량이 $\pm p_\text{고전}$ 둘뿐이다. $n$ 이 크면 양자 분포가 그 두 값 둘레에 몰려 고전 그림이 돌아온다. $n=1$ 에서는 0 근처가 가장 커서 고전 그림과 전혀 다르다.
(3) $\sin(n\pi x/a)$ 는 우물 안에서만 두 평면파의 합이고 밖에서는 0이다. 유한한 구간으로 잘린 평면파는 운동량 기저에서 폭 $\sim\hbar/a$ 로 번진다(위치에서 갇힌 만큼 운동량이 퍼진다). 그 폭이 $n\pi\hbar/a$ 에 비해 작아질수록 봉우리가 뚜렷해진다.

</details>

**14.** 균일한 힘의 퍼텐셜 $V(x)=Fx$ ($F>0$)에서 에너지 $E$ 의 정상 상태를 운동량 표현으로 구하려 한다. (1) ⑤의 표를 써서 운동량 공간의 시간 무관 방정식을 쓰시오. (2) 그것을 풀어 $\phi_E(p)$ 를 구하고, $\langle\phi_E\vert\phi_{E'}\rangle=\delta(E-E')$ 가 되도록 정규화 상수를 정하시오. (3) $\lvert\phi_E(p)\rvert^2$ 이 $p$ 와 무관하다는 결과를 고전 운동으로 해석하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\dfrac{p^2}{2m}\phi+i\hbar F\dfrac{d\phi}{dp}=E\phi$ (2) $\phi_E(p)=\dfrac{1}{\sqrt{2\pi\hbar F}}\exp\!\left[-\dfrac{i}{\hbar F}\left(Ep-\dfrac{p^3}{6m}\right)\right]$ (3) 서술

(1) 운동량 표현에서 $\hat x=i\hbar\,d/dp$. 위치 표현에서는 2계 미분방정식(에어리 방정식)이지만 운동량 표현에서는 1계이다.
(2) $d\phi/dp=-\tfrac{i}{\hbar F}\big(E-\tfrac{p^2}{2m}\big)\phi$ 를 적분한다. $\int\phi_E^*\phi_{E'}dp=\lvert C\rvert^2\int e^{-i(E'-E)p/\hbar F}dp=\lvert C\rvert^2\,2\pi\hbar F\,\delta(E-E')$ 이므로 $C=1/\sqrt{2\pi\hbar F}$. (위치 공간 파동 함수는 이것의 푸리에 변환인 에어리 함수이다.)
(3) 고전 입자는 일정한 힘을 받아 운동량이 $dp/dt=-F$ 로 고르게 변한다. 모든 운동량 값에 같은 시간을 머무르므로 운동량 분포가 균일하다. 위치 분포는 전환점 근처에 몰리지만 운동량 분포는 평평하다.

</details>

### 도전

**15. [강화된 부등식]** 양자역학 1 ⑦의 처프된 가우스 묶음 $\psi=(2\pi\sigma^2)^{-1/4}e^{-x^2/4\sigma^2}e^{i\beta x^2}$ 은 $\sigma_x=\sigma$, $\sigma_p^2=\hbar^2\big(\tfrac{1}{4\sigma^2}+4\beta^2\sigma^2\big)$, $\tfrac12\langle\{\hat x,\hat p\}\rangle=2\hbar\beta\sigma^2$ 이다. (1) 이 상태가 로버트슨 부등식의 등호는 아니지만 로버트슨–슈뢰딩거 부등식의 등호임을 보이시오. (2) ⑦의 등호 조건 $\lvert g\rangle=c\lvert f\rangle$ 에서 $c$ 를 구하고, $c$ 의 실수부가 무엇을 뜻하는지 설명하시오. (3) 자유 입자의 묶음은 시간이 지나도 강화된 부등식의 등호를 유지하는가? 예제 14로 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\sigma_x^2\sigma_p^2=\tfrac{\hbar^2}{4}(1+16\beta^2\sigma^4)=\mathrm{cov}^2+\tfrac{\hbar^2}{4}$ (2) $c=\hbar\big(2\beta+\tfrac{i}{2\sigma^2}\big)$, 실수부 = 위치–운동량 상관 (3) 유지한다

(1) $\sigma_x^2\sigma_p^2=\hbar^2\big(\tfrac14+4\beta^2\sigma^4\big)$. $\langle x\rangle=\langle p\rangle=0$ 이므로 $\mathrm{cov}=2\hbar\beta\sigma^2$, $\mathrm{cov}^2+\hbar^2/4=\hbar^2(4\beta^2\sigma^4+\tfrac14)$ 로 같다. $\beta\ne0$ 이면 로버트슨 하한 $\hbar^2/4$ 보다 크다.
(2) $\hat p\psi=-i\hbar\psi'=-i\hbar\big(-\tfrac{x}{2\sigma^2}+2i\beta x\big)\psi=\hbar\big(2\beta+\tfrac{i}{2\sigma^2}\big)x\psi$. 곧 $\lvert g\rangle=c\lvert f\rangle$ 로 슈바르츠 등호가 성립한다. 순허수 부분은 가우스 폭을, 실수부 $2\hbar\beta$ 는 "오른쪽에 있을수록 운동량이 크다"는 선형 상관(공분산)을 나타낸다.
(3) 예제 14에서 $\hat x_H=\hat x+\hat pt/m$ 이므로 $(\hat x_H-\langle x_H\rangle)\lvert\psi\rangle=(1+ct/m)(\hat x-\langle x\rangle)\lvert\psi\rangle$ 이 되어 여전히 $\lvert g\rangle\propto\lvert f\rangle$ 이다. 가우스 묶음은 퍼지는 동안 처프만 바뀔 뿐 강화된 부등식의 등호를 늘 유지한다.

**채점 포인트** ① 공분산 항을 넣어 등식 확인 ② $c$ 를 연산자 작용으로 직접 구함 ③ 실수부를 상관으로 해석 ④ 하이젠베르크 연산자로 시간이 지나도 비례 관계가 유지됨을 보임

</details>

**16. [양자 제논 효과]** 질소가 위에 있는 상태 $\lvert1\rangle$ 로 준비한 암모니아 분자(예제 16)는 측정하지 않으면 $t_f=21\ \mathrm{ps}$ 뒤에 확률 1로 $\lvert2\rangle$ 가 된다. 이 시간 동안 같은 간격으로 $N$ 번 '위인가 아래인가'를 측정한다. (1) 한 번의 간격 동안 $\lvert1\rangle$ 에 남을 확률을 쓰고, $N$ 번 모두 $\lvert1\rangle$ 이 나올 확률 $P_N$ 을 구하시오. (2) $N=10$, $100$ 일 때 $P_N$ 과 측정 간격을 구하시오. (3) $N$ 이 클 때 $P_N\approx1-\pi^2/4N$ 임을 보이고, 짧은 시간에서 생존 확률이 $1-(t/t_0)^2$ 꼴(시간의 **제곱**)로 줄어드는 것이 왜 핵심인지 설명하시오. (4) 방사성 붕괴처럼 생존 확률이 처음부터 $e^{-t/\tau}$ (시간의 1차)로 준다면 같은 효과가 생기겠는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\cos^2(\pi/2N)$, $P_N=\cos^{2N}(\pi/2N)$ (2) $0.781$ (2.1 ps 간격), $0.976$ (0.21 ps 간격) (3)·(4) 서술

(1) $\delta=0$ 이므로 $\lvert1\rangle$ 에 남을 확률은 $\cos^2(At/\hbar)$ 이고, $At_f/\hbar=\pi/2$. 간격 $t_f/N$ 동안 $\cos^2(\pi/2N)$. 측정마다 상태가 $\lvert1\rangle$ 로 투영되어 다시 시작하므로 확률이 곱해진다.
(2) 예제 5와 같은 수: $P_{10}=0.781$, $P_{100}=0.976$.
(3) $\cos^2\epsilon\approx1-\epsilon^2$ 이므로 $P_N\approx(1-\pi^2/4N^2)^N\approx1-\pi^2/4N$. 한 간격의 손실이 간격의 제곱에 비례하므로, 간격을 $1/N$ 로 줄이면 간격마다 손실이 $1/N^2$, 모두 합쳐도 $1/N$ 로 사라진다. 짧은 시간의 제곱 감소는 $\lvert\langle\psi(0)\vert\psi(t)\rangle\rvert^2\approx1-\sigma_E^2t^2/\hbar^2$ 에서 나오는 일반적 성질이다(⑧의 만델스탐–탐 관계와 같은 뿌리).
(4) 생기지 않는다. 손실이 간격에 1차로 비례하면 $N$ 번의 손실 합이 간격과 무관하게 $t_f/\tau$ 로 같다. 실제 붕괴도 아주 짧은 시간에는 제곱 꼴에서 벗어나므로 원리적으로는 효과가 있지만, 그 시간이 극히 짧아 관측이 어렵다.

**채점 포인트** ① 측정마다 투영 후 재출발하는 곱의 구조 ② 수치 계산 ③ 제곱 감소와 $1/N$ 손실의 연결 ④ 1차 감소와의 대비

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 상태는 힐베르트 공간의 정규화된 **켓** $\lvert\psi\rangle$ 이고, 파동 함수 $\psi(x)=\langle x\vert\psi\rangle$, 운동량 파동 함수 $\phi(p)=\langle p\vert\psi\rangle$, 전개 계수 $c_n=\langle n\vert\psi\rangle$ 은 같은 켓의 서로 다른 기저 성분이다. 전체 위상은 무의미하고 상대 위상은 의미가 있다.
- **완전성 관계** $\sum_n\lvert n\rangle\langle n\rvert=\hat 1$ (연속 기저는 $\int\lvert x\rangle\langle x\rvert dx=\hat 1$)을 끼워 넣으면 안쪽 곱·행렬 원소·기저 바꾸기가 모두 계산된다. 기저 바꾸기는 유니터리 변환이다.
- 관측량은 고유 켓이 완전한 **에르미트 연산자**이다. 고유값은 실수, 다른 고유값의 고유 켓은 직교하며, $\hat A=\sum a_n\hat P_n$ (스펙트럼 분해)로 연산자의 함수를 정의한다.
- **측정 가설**: 측정값은 고유값, 확률은 $\langle\psi\vert\hat P_a\vert\psi\rangle$, 측정 뒤 상태는 $\hat P_a\lvert\psi\rangle$ 를 정규화한 것. 축퇴된 측정은 고유 공간으로만 투영한다.
- 운동량은 공간 병진의 생성원이고, $[\hat x,\hat p]=i\hbar$ 에서 $\langle x\vert\hat p\vert\psi\rangle=-i\hbar\psi'$, $\langle x\vert p\rangle=e^{ipx/\hbar}/\sqrt{2\pi\hbar}$ 가 나온다. 두 표현은 푸리에 변환으로 이어진다.
- 교환하는 관측량은 공통 고유 기저를 가지며(축퇴 공간 안에서 대각화), 그 고유값들이 양자수가 된다(CSCO).
- **일반화된 불확정성 원리** $\sigma_A^2\sigma_B^2\ge\mathrm{cov}_{AB}^2+\big(\langle[\hat A,\hat B]\rangle/2i\big)^2$. 로버트슨 등호의 조건 $(\hat p-\langle p\rangle)\lvert\psi\rangle=i\lambda(\hat x-\langle x\rangle)\lvert\psi\rangle$ 에서 가우스 묶음이 나온다.
- **에너지–시간 불확정성**은 만델스탐–탐 관계 $\sigma_E\tau_Q\ge\hbar/2$ 이며, 직교 시간은 $t_\perp\ge\pi\hbar/2\sigma_E$ 이다.
- 시간 전개 연산자 $\hat U=e^{-i\hat Ht/\hbar}$ 는 유니터리이다. 하이젠베르크 묘사에서는 $\hat A_H=\hat U^\dagger\hat A\hat U$ 가 $d\hat A_H/dt=[\hat A_H,\hat H]/i\hbar$ 를 따르며, 이것이 푸아송 괄호 운동 방정식의 양자판이다.
- **2준위계**: 갈라짐 $\Delta E=2\sqrt{\delta^2+A^2}$, 섞임각 $\tan2\theta=A/\delta$, 오가는 확률 $P_{1\to2}=\sin^22\theta\sin^2(\Delta Et/2\hbar)$. 암모니아의 뒤집힘(23.9 GHz)과 중성미자 진동($1.27\,\Delta m^2L/E$)이 같은 식이다.

| 주요 식 | 쓰임 |
|---|---|
| $\sum_n\lvert n\rangle\langle n\rvert=\hat 1$, $\int\lvert x\rangle\langle x\rvert dx=\hat 1$ | 완전성 관계 |
| $\hat A=\sum_na_n\lvert a_n\rangle\langle a_n\rvert$, $f(\hat A)=\sum f(a_n)\lvert a_n\rangle\langle a_n\rvert$ | 스펙트럼 분해 |
| $P(a)=\langle\psi\vert\hat P_a\vert\psi\rangle$, $\lvert\psi\rangle\to\hat P_a\lvert\psi\rangle/\sqrt{P(a)}$ | 측정 가설 |
| $\langle x\vert p\rangle=e^{ipx/\hbar}/\sqrt{2\pi\hbar}$, $\phi(p)=\langle p\vert\psi\rangle$ | 위치·운동량 표현 |
| $\sigma_A\sigma_B\ge\tfrac12\lvert\langle[\hat A,\hat B]\rangle\rvert$ | 일반화된 불확정성 원리 |
| $\sigma_E\,\tau_Q\ge\hbar/2$, $t_\perp\ge\pi\hbar/2\sigma_E$ | 에너지–시간 불확정성 |
| $\hat U(t)=e^{-i\hat Ht/\hbar}$, $d\hat A_H/dt=[\hat A_H,\hat H]/i\hbar$ | 시간 변화의 두 묘사 |
| $P_{1\to2}=\sin^22\theta\,\sin^2(\Delta E\,t/2\hbar)$ | 2준위계의 진동 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 켓·브라 | 상태 벡터 $\lvert\psi\rangle$ 와 그 켤레 짝 $\langle\psi\rvert$ |
| 힐베르트 공간 | 안쪽 곱이 있고 완비인 (보통 무한 차원의) 복소 벡터 공간 |
| 안쪽 곱 | $\langle\phi\vert\psi\rangle$, 순서를 바꾸면 켤레가 되는 복소수 |
| 완전성 관계 | 정규 직교 기저의 투영 연산자를 모두 더하면 단위 연산자 |
| 투영 연산자 | $\hat P^2=\hat P=\hat P^\dagger$ 인 연산자, 예: $\lvert n\rangle\langle n\rvert$ |
| 에르미트 수반 | $\langle\phi\vert\hat A^\dagger\vert\psi\rangle=\langle\psi\vert\hat A\vert\phi\rangle^*$ 로 정의한 연산자 |
| 관측량 | 고유 켓이 완전한 기저를 이루는 에르미트 연산자 |
| 스펙트럼 분해 | 관측량을 고유값 × 투영 연산자의 합으로 쓴 것 |
| 투영 가설 | 측정 뒤 상태가 측정값의 고유 공간으로 투영된다는 규칙 |
| 델타 정규화 | 연속 고유값의 고유 켓을 $\langle x\vert x'\rangle=\delta(x-x')$ 로 맞추는 것 |
| 병진 연산자 | $\hat T(a)=e^{-i\hat pa/\hbar}$, 상태를 $a$ 만큼 옮기는 유니터리 연산자 |
| 양립하는 관측량 | 서로 교환하여 공통 고유 기저를 가지는 관측량 |
| 완전한 교환 관측량 집합(CSCO) | 공통 고유 켓을 하나로 정하는 양립하는 관측량의 모임 |
| 로버트슨–슈뢰딩거 부등식 | 공분산 항까지 포함한 일반화된 불확정성 원리 |
| 만델스탐–탐 관계 | 에너지 퍼짐과 관측량이 변하는 시간의 곱의 하한 |
| 하이젠베르크 묘사 | 상태를 고정하고 연산자가 시간에 따라 변하게 쓰는 방식 |

### 다음 단원으로

이 단원은 상태·관측량·측정·시간 변화를 기저와 무관한 연산자의 언어로 세웠다. 그 언어의 진가는 미분방정식을 풀지 않고 **교환 관계만으로** 스펙트럼을 얻을 때 드러난다. 예제 9에서 조화 진동자에 대해 $[\hat a,\hat a^\dagger]=1$, $[\hat H,\hat a]=-\hbar\omega\hat a$ 를 계산하는 데서 멈추었다. 다음 단원 「조화 진동자와 연산자 방법」에서는 이 두 교환자에서 출발해 $\hat a$ 와 $\hat a^\dagger$ 가 에너지를 $\hbar\omega$ 씩 내리고 올리는 사다리임을 보이고, 「1차원 퍼텐셜 문제」에서 급수로 풀었던 준위 $E_n=(n+\tfrac12)\hbar\omega$ 와 고유 상태, 행렬 원소를 대수로만 다시 얻는다. 예제 15의 숨 쉬는 묶음과 결맞는 상태도 그때 사다리 연산자로 만난다.
