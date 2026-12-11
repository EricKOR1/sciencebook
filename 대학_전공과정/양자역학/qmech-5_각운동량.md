# 양자역학 5. 각운동량 — 교환 관계 세 줄에서 사다리, 구면 조화 함수, 회전이 모두 나온다
<!-- prev: qmech-4, pchem-8, umath-8 -->
<!-- next: qmech-6 -->

> [!NOTE]
> **이 단원의 범위**
> - 궤도 각운동량 연산자 $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ 와 교환 관계, 벡터 연산자, 각운동량 보존과 양자 토크
> - 일반 각운동량 $\hat{\mathbf J}$ 와 사다리 연산자 $\hat J_\pm$: 교환 관계만으로 구하는 $\hat J^2$, $\hat J_z$ 의 고유값(정수와 반정수), 사다리 계수, 각운동량의 불확정성
> - 구면 좌표의 각운동량 연산자, 사다리로 만드는 구면 조화 함수(콘던–쇼틀리 위상), 반정수가 궤도 각운동량에서 빠지는 까닭, 홀짝성
> - 각운동량과 회전: 회전 연산자 $e^{-i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$ 와 생성원, 회전군에서 교환 관계가 나오는 까닭, 회전 대칭과 축퇴, $2\pi$ 회전의 부호
> - 각운동량의 행렬 표현: $j=1$ 의 행렬, $\hat J_x$ 측정, 회전 행렬 $d^1(\beta)$, 직교 기저와 구면 기저
> - 응용: 대수로 푸는 강체 회전자, 원심력 뒤틀림의 유도, 대칭 팽이 분자, 핵스핀 통계 맛보기

**학습 목표**

1. $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ 의 교환 관계 $[\hat L_i,\hat L_j]=i\hbar\,\epsilon_{ijk}\hat L_k$ 와 벡터 연산자의 교환 관계를 유도하고, 퍼텐셜의 대칭에서 어떤 성분이 보존되는지 판정할 수 있다.
2. 교환 관계만을 가정한 일반 각운동량에서 사다리 연산자를 만들어 $j=0,\tfrac12,1,\dots$, $m=-j,\dots,j$ 와 사다리 계수 $\hbar\sqrt{j(j+1)-m(m\pm1)}$ 을 유도할 수 있다.
3. 사다리 연산자로 $\langle J_x\rangle$, $\langle J_x^2\rangle$, 불확정성 곱을 적분 없이 계산하고 벡터 모형의 원뿔과 고전 극한을 정량적으로 설명할 수 있다.
4. 구면 좌표의 $\hat L_z$, $\hat L_\pm$, $\hat L^2$ 를 유도하고 $\hat L_+Y_l^l=0$ 에서 구면 조화 함수를 만들며, 반정수 $l$ 이 허용되지 않는 까닭과 $Y_l^m$ 의 홀짝성을 보일 수 있다.
5. 각운동량이 회전의 생성원임을 보이고, 회전 연산자로 상태를 돌려 측정 확률을 계산하며, 회전 대칭이 $2j+1$ 겹 축퇴를 만드는 까닭을 설명할 수 있다.
6. $j=1$ 의 각운동량 행렬을 만들어 교환 관계를 확인하고, $\hat J_x$ 의 고유 상태와 회전 행렬 $d^1(\beta)$ 를 구할 수 있다.
7. 강체 회전자·원심력 뒤틀림·대칭 팽이·핵스핀 통계를 각운동량 대수로 다루어 실제 분자의 회전 스펙트럼과 오르토·파라 수소의 비율을 계산할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 물리화학 8의 구 위의 입자와 벡터 모형, 양자역학 3의 교환자와 양립하는 관측량, 양자역학 4의 사다리 연산자, 수학 도구 8의 구면 조화 함수, 고전역학 7의 강체 회전 |
| STEP 2. 기초 다지기 | 레비-치비타 기호와 벡터곱, 교환자의 곱 규칙, 구면 좌표의 미분 바꾸기, 행렬 지수 함수와 회전 행렬 |
| STEP 3. 핵심 개념 | 궤도 각운동량의 교환 관계 → 사다리 연산자 → 고유값 스펙트럼 → 구면 조화 함수 → 회전의 생성원 → 행렬 표현 → 강체 회전자와 분자 회전 |
| STEP 4. 오개념 바로잡기 | "각운동량 벡터는 $z$ 축을 가리킬 수 있다", "반정수 각운동량은 교환 관계가 금지한다", "$2\pi$ 회전은 아무것도 바꾸지 않는다" 같은 착각 |
| STEP 5. 대학원·연구로 | 슈윙거의 두 진동자 모형, 위그너–에카르트 정리와 회전군의 표현 |
| STEP 6. 생활·산업·진로 | 액체 수소 저장과 오르토·파라 변환, 레이저로 정렬한 분자의 회전 되살아남, 마이크로파 회전 분광과 성간 분자 |

---

## 🗺️ 단원 들어가기

물리화학 「진동·회전 운동과 수소 원자」에서 우리는 구 위의 입자를 미분방정식으로 풀었다. 변수를 나누고, 연관 르장드르 방정식의 급수가 극에서 유한하도록 끊는 조건에서 $l(l+1)\hbar^2$ 과 $\lvert m\rvert\le l$ 을 얻었다. 그 끝에 한 줄의 수수께끼가 남았다. "교환 관계만으로 고유값을 구하면 반정수도 나온다." 미분방정식을 한 번도 풀지 않고 어떻게 고유값을 구한다는 말인가? 그리고 왜 반정수가 '나오는가'?

「조화 진동자와 연산자 방법」은 그 답의 절반을 이미 보여 주었다. 교환자 $[\hat a,\hat a^\dagger]=1$ 하나와 "노름은 음수일 수 없다"는 조건만으로 진동자의 모든 준위를 얻었다. 이 단원은 **같은 사다리 기법을 각운동량에 쓴다.** 차이는 단 하나다. 진동자의 사다리는 아래쪽에만 막혀 있었지만, 각운동량의 사다리는 위아래가 모두 막혀 있다. 그 '양쪽 막힘'이 $2j$ 가 정수여야 한다는 조건을 만들고, 그래서 $j$ 는 정수 **또는 반정수**가 된다.

더 깊은 질문도 있다. 세 성분의 교환 관계 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 는 어디서 오는가? 답은 놀랍게도 **공간의 기하학**이다. $x$ 축 둘레로 돌리고 $y$ 축 둘레로 돌리는 것은 순서를 바꾸면 결과가 다르다. 각운동량은 회전을 만드는 연산자(생성원)이고, 회전의 순서가 중요하다는 사실이 바로 교환 관계이다. 이 관점에서 보면 $2\pi$ 를 돌려도 부호가 바뀌는 반정수 상태가 왜 허용되는지, 그리고 그것이 다음 다음 단원의 스핀으로 어떻게 실현되는지가 보인다.

마지막으로 이 대수를 분자에 쓴다. 강체 회전자의 준위를 미분방정식 없이 한 줄로 얻고, 회전하는 분자가 늘어나는 효과(원심력 뒤틀림), 몸체 축 성분이 양자화되는 대칭 팽이, 그리고 두 원자핵을 맞바꿀 때의 홀짝성이 수소 분자를 오르토와 파라 두 종류로 가르는 까닭까지 계산한다.

```mermaid
flowchart LR
    A["L = r × p<br/>교환 관계"] --> B["일반 각운동량 J<br/>사다리 J±"]
    B --> C["고유값<br/>j = 0, 1/2, 1, …"]
    A --> D["구면 좌표<br/>L±, L²"]
    D --> E["구면 조화 함수<br/>Y_l^m"]
    C --> E
    E --> F["반정수가 빠지는 까닭<br/>홀짝성"]
    B --> G["회전의 생성원<br/>exp(−iφ n·J/ħ)"]
    G --> H["행렬 표현<br/>j = 1, d¹(β)"]
    C --> H
    C --> I["강체 회전자<br/>원심력 뒤틀림·대칭 팽이"]
    F --> J["핵스핀 통계<br/>오르토·파라"]
    E --> K["다음 단원<br/>수소 원자"]
    G --> L["스핀 1/2<br/>4π 주기"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 물리화학 8 「진동·회전 운동과 수소 원자」 '구 위의 입자' | 변수 분리와 연관 르장드르 방정식으로 얻은 $E_l=l(l+1)\hbar^2/2I$, $Y_l^{m_l}$ 표($l\le2$), 회전 상수 $\tilde B=\hbar/4\pi cI$, HCl 회전 분포 | 미분방정식 없이 대수로 같은 준위를 얻고, 원심력 뒤틀림·대칭 팽이·핵스핀 통계로 나아간다 |
| 물리화학 8 '각운동량의 양자역학' | 성분 연산자의 교환 관계(결과와 한 성분의 계산), 벡터 모형과 공간 양자화, "반정수도 나온다"(결과) | 레비-치비타 기호로 한꺼번에 유도, 벡터 연산자, 사다리 연산자로 반정수까지 **증명**, 사다리 계수 |
| 양자역학 3 「양자역학의 형식 체계」 | 디랙 표기, 에르미트 연산자, 교환자와 양립하는 관측량, 일반화된 불확정성 원리, 하이젠베르크 묘사, 행렬의 지수 함수 | $\hat J^2$ 와 $\hat J_z$ 의 공통 고유 상태 $\lvert j,m\rangle$, 각운동량의 불확정성, 보존량과 대칭, 회전 연산자 |
| 양자역학 4 「조화 진동자와 연산자 방법」 | $[\hat N,\hat a^\dagger]=\hat a^\dagger$, 노름 $\ge0$ 에서 준위의 바닥이 나온다, 행렬 원소의 적분 없는 계산 | $[\hat J_z,\hat J_\pm]=\pm\hbar\hat J_\pm$ 로 같은 사다리, 이번에는 위아래 모두 막힌다 |
| 수학 도구 8 「편미분방정식과 특수 함수」 '르장드르 다항식과 구면 조화 함수' | 로드리게스 공식, 연관 르장드르 함수, $\lvert m\rvert\le l$, 실수 조합과 오비탈, 콘던–쇼틀리 위상 | 사다리 연산자로 구면 조화 함수를 '만들고' 위상 규약의 뜻을 이해한다 |
| 고전역학 7 「강체의 운동」 | 관성 텐서와 주 관성 모멘트, 대칭 팽이의 자유 회전, 맛보기 '강체의 양자 회전자' | 대칭 팽이의 양자 준위 $E_{JK}$ 를 유도하고 분자에 적용 |
| 수학 도구 9 「변분법과 텐서」 '회전 행렬', '레비-치비타 기호' | 직교 회전 행렬, $\epsilon_{ijk}$ 와 벡터 항등식 | 회전 행렬의 생성원이 각운동량 행렬과 같은 대수를 따름 |

이 단원에서 궤도 각운동량은 $\hat{\mathbf L}$, 교환 관계만으로 정의한 일반 각운동량은 $\hat{\mathbf J}$ 로 쓴다. 양자수는 $l,m_l$ 과 $j,m_j$ 인데, 혼동이 없을 때는 $m$ 으로 줄인다. 분광학의 회전 양자수 $J$ 는 분자 전체의 각운동량 양자수이며, 물리화학 8처럼 회전 상수는 파수 단위의 $\tilde B=\hbar/4\pi cI$ 로 쓴다(물리화학 10은 같은 양을 $B$ 로 썼다).

### 준비 운동 (사전 진단)

**Q1.** 고전역학에서 $\mathbf L=\mathbf r\times\mathbf p$ 의 $z$ 성분을 쓰고, 중심력 $\mathbf F=f(r)\hat{\mathbf r}$ 을 받는 입자에서 $d\mathbf L/dt=0$ 임을 보이시오.

**Q2.** $[\hat A,\hat B\hat C]=[\hat A,\hat B]\hat C+\hat B[\hat A,\hat C]$ 를 써서 $[\hat x,\hat p_x^2]$ 를 구하시오.

**Q3.** 조화 진동자에서 $[\hat N,\hat a^\dagger]=\hat a^\dagger$ 이다. $\hat N\lvert n\rangle=n\lvert n\rangle$ 이면 $\hat a^\dagger\lvert n\rangle$ 은 $\hat N$ 의 고유값이 얼마인 고유 상태인가?

**Q4.** 물리화학 8의 표에서 $Y_1^{1}=-\sqrt{3/8\pi}\,\sin\theta\,e^{i\phi}$ 이다. $\hat L_z=-i\hbar\,\partial/\partial\phi$ 를 작용시킨 결과를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $L_z=xp_y-yp_x$. $d\mathbf L/dt=\dot{\mathbf r}\times\mathbf p+\mathbf r\times\dot{\mathbf p}=\mathbf v\times m\mathbf v+\mathbf r\times f(r)\hat{\mathbf r}=0$. 두 항 모두 나란한 벡터의 벡터곱이다. ①에서 같은 결론을 연산자의 교환자로 얻는다.

**Q2.** $[\hat x,\hat p_x^2]=[\hat x,\hat p_x]\hat p_x+\hat p_x[\hat x,\hat p_x]=2i\hbar\hat p_x$.

**Q3.** 고유값 $n+1$. $\hat N\hat a^\dagger\lvert n\rangle=(\hat a^\dagger\hat N+\hat a^\dagger)\lvert n\rangle=(n+1)\hat a^\dagger\lvert n\rangle$. ②에서 $\hat J_\pm$ 가 똑같은 일을 $\hbar$ 단위로 한다.

**Q4.** $\hat L_zY_1^1=-i\hbar(i)Y_1^1=\hbar Y_1^1$. $m=1$ 의 고유 함수이다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 레비-치비타 기호 — 벡터곱과 교환 관계를 한 줄로

수학 도구 9 '레비-치비타 기호'에서 $\epsilon_{ijk}$ 를 익혔다. $(i,j,k)$ 가 $(1,2,3)$ 의 짝수 순열이면 $+1$, 홀수 순열이면 $-1$, 같은 첨자가 있으면 0이다. 반복되는 첨자는 1~3에 대해 더한다(합 규약).

$$
(\mathbf A\times\mathbf B)_i=\epsilon_{ijk}A_jB_k,\qquad \epsilon_{ijk}\epsilon_{ilm}=\delta_{jl}\delta_{km}-\delta_{jm}\delta_{kl}
$$

이 단원에서는 $\hat L_i=\epsilon_{ijk}\hat x_j\hat p_k$ 로 쓴다. $\hat x_j$ 와 $\hat p_k$ 는 $j\ne k$ 이면 교환하고, $\epsilon_{ijk}$ 는 $j=k$ 이면 0이므로 곱의 순서를 걱정할 필요가 없다. 그래서 $\hat{\mathbf L}$ 은 에르미트 연산자이다.

#### 디딤 예제 1 — $\epsilon$ 두 개의 축약

$\epsilon_{ijk}\epsilon_{ijm}$ 과 $\epsilon_{ijk}\epsilon_{ijk}$ 를 구하시오.

**풀이** 위 항등식에서 $l=j$ 로 놓으면 $\epsilon_{ijk}\epsilon_{ijm}=\delta_{jj}\delta_{km}-\delta_{jm}\delta_{kj}=3\delta_{km}-\delta_{km}=2\delta_{km}$. 다시 $m=k$ 로 놓아 더하면 $2\delta_{kk}=6$. 0이 아닌 $\epsilon_{ijk}$ 가 정확히 6개($3!$)이고 각각의 제곱이 1이라는 뜻이다.

### 디딤돌 2. 교환자의 곱 규칙 — 각운동량 계산의 연장

양자역학 4에서 쓴 두 규칙을 그대로 쓴다.

$$
\begin{aligned}
[\hat A,\hat B\hat C]&=[\hat A,\hat B]\hat C+\hat B[\hat A,\hat C]\\
[\hat A\hat B,\hat C]&=\hat A[\hat B,\hat C]+[\hat A,\hat C]\hat B
\end{aligned}
$$

기본 교환자는 $[\hat x_i,\hat p_j]=i\hbar\delta_{ij}$, $[\hat x_i,\hat x_j]=[\hat p_i,\hat p_j]=0$ 이다. 연산자의 **제곱**과의 교환자는 $[\hat A,\hat B^2]=[\hat A,\hat B]\hat B+\hat B[\hat A,\hat B]$ 이다. 두 항의 순서가 다르다는 점을 놓치지 않는다.

#### 디딤 예제 2 — $[\hat A,\hat B^2]$ 의 함정

$[\hat A,\hat B]=i\hat C$ 이고 $\hat C$ 가 $\hat B$ 와 교환하지 않을 때 $[\hat A,\hat B^2]=2i\hat B\hat C$ 라고 쓰면 왜 틀리는가?

**풀이** 바른 값은 $i(\hat C\hat B+\hat B\hat C)$ 이다. $2i\hat B\hat C$ 와의 차이는 $i[\hat C,\hat B]$ 로, $\hat C$ 와 $\hat B$ 가 교환할 때만 0이다. ①에서 $[\hat L_z,\hat L_x^2]=i\hbar(\hat L_y\hat L_x+\hat L_x\hat L_y)$ 처럼 두 순서가 모두 남는 계산이 나온다. 이 대칭화된 곱이 $[\hat L^2,\hat L_z]=0$ 을 만드는 열쇠이다.

### 디딤돌 3. 구면 좌표의 미분 바꾸기

$x=r\sin\theta\cos\phi$, $y=r\sin\theta\sin\phi$, $z=r\cos\theta$ 이다. 연쇄 법칙(수학 도구 1)으로 $\partial/\partial\phi$ 를 직교 좌표의 미분으로 쓰면

$$
\frac{\partial}{\partial\phi}=\frac{\partial x}{\partial\phi}\frac{\partial}{\partial x}+\frac{\partial y}{\partial\phi}\frac{\partial}{\partial y}+\frac{\partial z}{\partial\phi}\frac{\partial}{\partial z}=-y\frac{\partial}{\partial x}+x\frac{\partial}{\partial y}
$$

이다. 이 결과 하나가 $\hat L_z=-i\hbar(x\partial_y-y\partial_x)=-i\hbar\,\partial/\partial\phi$ 를 준다. ④에서 같은 방법으로 $\hat L_x$, $\hat L_y$ 를 바꾼다. 거꾸로 직교 좌표의 미분을 구면 좌표로 쓰는 공식은 수학 도구 9 '곡선 좌표계'의 척도 인자로 얻는다. 기울기 연산자는

$$
\nabla=\hat{\mathbf r}\frac{\partial}{\partial r}+\hat{\boldsymbol\theta}\frac{1}{r}\frac{\partial}{\partial\theta}+\hat{\boldsymbol\phi}\frac{1}{r\sin\theta}\frac{\partial}{\partial\phi}
$$

이다.

#### 디딤 예제 3 — $\phi$ 미분으로 본 $x\pm iy$

$f=x+iy=r\sin\theta\,e^{i\phi}$ 에 $(x\partial_y-y\partial_x)$ 를 직접 작용시키고, $\partial/\partial\phi$ 를 작용시킨 결과와 비교하시오.

**풀이** 직교 좌표: $x\partial_y(x+iy)-y\partial_x(x+iy)=ix-y=i(x+iy)$. 구면 좌표: $\partial_\phi(r\sin\theta\,e^{i\phi})=i\,r\sin\theta\,e^{i\phi}=i(x+iy)$. 같다. 따라서 $\hat L_z(x+iy)=\hbar(x+iy)$ 이고, $x+iy$ 는 $m=1$ 상태이다. $Y_1^1\propto-(x+iy)/r$ 과 같은 함수이다.

### 디딤돌 4. 행렬 지수 함수와 회전 행렬

양자역학 3 '행렬의 지수 함수'에서 $e^{M}=\sum M^n/n!$ 을 보았다. $z$ 축 둘레 회전 행렬은

$$
R_z(\phi)=\begin{pmatrix}\cos\phi&-\sin\phi&0\\ \sin\phi&\cos\phi&0\\ 0&0&1\end{pmatrix}
$$

이다. 작은 각 $\epsilon$ 에서 $R_z(\epsilon)\approx1+\epsilon A_z$ 로 쓰면, $A_z$ 는 $(1,2)$ 성분이 $-1$, $(2,1)$ 성분이 $+1$ 인 반대칭 행렬이다. 그러면 $R_z(\phi)=e^{\phi A_z}$ 이다. $A_z^2=-\mathrm{diag}(1,1,0)$ 이고 $A_z^3=-A_z$ 이므로 급수의 짝수 항이 코사인, 홀수 항이 사인으로 모인다.

#### 디딤 예제 4 — 세 생성원의 교환자

$(A_k)_{ij}=-\epsilon_{kij}$ 로 정의하면 $A_z$ 가 위의 행렬과 같음을 확인하고, $[A_x,A_y]=A_z$ 를 성분으로 보이시오.

**풀이** $(A_z)_{12}=-\epsilon_{312}=-1$, $(A_z)_{21}=-\epsilon_{321}=+1$. 맞다. $[A_x,A_y]_{ij}=\epsilon_{1il}\epsilon_{2lj}-\epsilon_{2il}\epsilon_{1lj}$ 이다. $(i,j)=(1,2)$ 성분을 보자. 첫 항은 $\epsilon_{11l}=0$ 이라 0이고, 둘째 항은 $l=3$ 에서 $-\epsilon_{213}\epsilon_{132}=-(-1)(-1)=-1$. 따라서 $[A_x,A_y]_{12}=-1=(A_z)_{12}$. $(2,1)$ 성분도 같은 방법으로 $+1$ 이다. 회전 행렬의 생성원은 $[A_x,A_y]=A_z$ 를 따른다. $\hat J_k=i\hbar A_k$ 로 바꾸면 이것이 바로 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 이다(⑤).

---

## STEP 3. 📘 핵심 개념

### ① 궤도 각운동량 연산자와 교환 관계

#### 정의와 기본 교환자

고전 각운동량 $\mathbf L=\mathbf r\times\mathbf p$ 에서 $\mathbf r$, $\mathbf p$ 를 연산자로 바꾼다.

$$
\hat L_i=\epsilon_{ijk}\hat x_j\hat p_k,\qquad
\hat L_z=\hat x\hat p_y-\hat y\hat p_x=-i\hbar\left(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)
$$

디딤돌 1에서 보았듯 곱 안의 두 연산자는 늘 교환하므로 $\hat L_i^\dagger=\epsilon_{ijk}\hat p_k\hat x_j=\hat L_i$, 각 성분은 에르미트이다. 먼저 위치·운동량과의 교환자를 구한다. $[\hat p_k,\hat x_l]=-i\hbar\delta_{kl}$ 이므로

$$
[\hat L_i,\hat x_l]=\epsilon_{ijk}\hat x_j[\hat p_k,\hat x_l]=-i\hbar\,\epsilon_{ijl}\hat x_j=i\hbar\,\epsilon_{ilj}\hat x_j
$$

같은 계산으로 $[\hat L_i,\hat p_l]=i\hbar\,\epsilon_{ilj}\hat p_j$ 이다. 예를 들어 $[\hat L_z,\hat x]=i\hbar\hat y$, $[\hat L_z,\hat y]=-i\hbar\hat x$, $[\hat L_z,\hat z]=0$ 이다.

#### 성분끼리의 교환 관계

이제 $[\hat L_i,\hat L_l]$ 을 구한다. $\hat L_l=\epsilon_{lab}\hat x_a\hat p_b$ 이고 디딤돌 2의 곱 규칙을 쓰면

$$
\begin{aligned}
[\hat L_i,\hat x_a\hat p_b]&=[\hat L_i,\hat x_a]\hat p_b+\hat x_a[\hat L_i,\hat p_b]\\
&=i\hbar\left(\epsilon_{iac}\hat x_c\hat p_b+\epsilon_{ibc}\hat x_a\hat p_c\right)
\end{aligned}
$$

여기에 $\epsilon_{lab}$ 을 곱해 더하고 디딤돌 1의 축약 공식을 쓴다. 첫 항은 $\epsilon_{lab}\epsilon_{iac}=\delta_{bc}\delta_{li}-\delta_{bi}\delta_{lc}$ 이므로 $\delta_{il}\hat{\mathbf r}\cdot\hat{\mathbf p}-\hat x_l\hat p_i$, 둘째 항은 $\epsilon_{lab}\epsilon_{ibc}=\delta_{lc}\delta_{ai}-\delta_{li}\delta_{ac}$ 이므로 $\hat x_i\hat p_l-\delta_{il}\hat{\mathbf r}\cdot\hat{\mathbf p}$ 가 된다. $\hat{\mathbf r}\cdot\hat{\mathbf p}$ 항은 지워지고 $\hat x_i\hat p_l-\hat x_l\hat p_i=\epsilon_{ilk}\hat L_k$ 만 남는다.

$$
\boxed{\;[\hat L_i,\hat L_j]=i\hbar\,\epsilon_{ijk}\hat L_k\;}\qquad\text{곧}\quad [\hat L_x,\hat L_y]=i\hbar\hat L_z\ \text{와 그 순환}
$$

물리화학 8 '각운동량의 양자역학'에서 한 성분을 직접 전개해 얻은 결과를 세 성분 모두에 대해 한 번에 얻었다.

#### 벡터 연산자와 스칼라 연산자

위의 세 결과 $[\hat L_i,\hat x_j]$, $[\hat L_i,\hat p_j]$, $[\hat L_i,\hat L_j]$ 는 모두 같은 꼴이다. 이 꼴을 따르는 세 연산자 묶음 $\hat{\mathbf V}$ 를 **벡터 연산자(vector operator)** 라 한다.

$$
[\hat L_i,\hat V_j]=i\hbar\,\epsilon_{ijk}\hat V_k
$$

두 벡터 연산자의 스칼라곱 $\hat{\mathbf V}\cdot\hat{\mathbf W}=\hat V_j\hat W_j$ 는 각운동량과 교환한다.

$$
[\hat L_i,\hat V_j\hat W_j]=i\hbar\,\epsilon_{ijk}\left(\hat V_k\hat W_j+\hat V_j\hat W_k\right)=0
$$

괄호 안은 $j\leftrightarrow k$ 에 대해 대칭이고 $\epsilon_{ijk}$ 는 반대칭이므로 합이 0이다. 그래서 $\hat r^2$, $\hat p^2$, $\hat{\mathbf r}\cdot\hat{\mathbf p}$, 그리고 $\hat L^2=\hat L_x^2+\hat L_y^2+\hat L_z^2$ 이 모두 $\hat L_i$ 와 교환한다. 이런 연산자를 **스칼라 연산자**라 한다. ⑤에서 이 분류가 "회전시키면 벡터처럼 바뀌는가, 그대로인가"라는 기하학적 뜻을 가짐을 본다.

| 연산자 | 종류 | $\hat L_z$ 와의 교환자 |
|---|---|---|
| $\hat x,\ \hat y,\ \hat z$ | 벡터 | $i\hbar\hat y,\ -i\hbar\hat x,\ 0$ |
| $\hat p_x,\ \hat p_y,\ \hat p_z$ | 벡터 | $i\hbar\hat p_y,\ -i\hbar\hat p_x,\ 0$ |
| $\hat r^2,\ \hat p^2,\ \hat L^2,\ V(\lvert\hat{\mathbf r}\rvert)$ | 스칼라 | 0 |
| $\hat x^2+\hat y^2$ | $z$ 축 둘레로만 불변 | 0 ($\hat L_x$ 와는 교환하지 않는다) |

#### 각운동량의 보존과 양자 토크

양자역학 3의 하이젠베르크 묘사에서 $d\hat A/dt=(i/\hbar)[\hat H,\hat A]$ 이다. $\hat H=\hat p^2/2m+V(\hat{\mathbf r})$ 이면 $\hat p^2$ 은 스칼라이므로 퍼텐셜 항만 남는다. $[\hat p_b,V]=-i\hbar\,\partial_bV$ 를 쓰면 $[\hat L_i,V]=\epsilon_{iab}\hat x_a[\hat p_b,V]=-i\hbar(\hat{\mathbf r}\times\nabla V)_i$ 이므로

$$
\frac{d\hat{\mathbf L}}{dt}=-\frac{i}{\hbar}[\hat{\mathbf L},V]=\hat{\mathbf r}\times(-\nabla V)\equiv\hat{\mathbf r}\times\hat{\mathbf F}
$$

이다. 기댓값으로 쓰면 $d\langle\mathbf L\rangle/dt=\langle\mathbf r\times\mathbf F\rangle$, 고전 회전 운동의 법칙과 같은 꼴이다(각운동량에 대한 에렌페스트 정리). 퍼텐셜이 $\lvert\mathbf r\rvert$ 에만 의존하면 $\nabla V\parallel\hat{\mathbf r}$ 이므로 토크가 0이고 **세 성분이 모두 보존**된다. $z$ 축 둘레로만 대칭이면 $\hat L_z$ 만 보존된다.

#### 예제 1 — $\hat L_z$ 의 고유 함수를 직교 좌표로 만들기

(1) $\hat L_z(x+iy)^k$ 와 $\hat L_z\,g(r)$ 를 구하시오($k$ 는 자연수, $g$ 는 $r$ 만의 함수). (2) $\psi=z(x-iy)^2e^{-r/a}$ 는 $\hat L_z$ 의 고유 함수인가? 그렇다면 고유값은?

**풀이** (1) 디딤 예제 3에서 $\hat L_z(x+iy)=\hbar(x+iy)$ 이다. $\hat L_z=-i\hbar\,\partial_\phi$ 는 1계 미분 연산자이므로 곱의 규칙이 성립하고, $(x+iy)^k=r^k\sin^k\theta\,e^{ik\phi}$ 에서 $\hat L_z(x+iy)^k=k\hbar(x+iy)^k$. $g(r)$ 은 $\phi$ 에 의존하지 않으므로 $\hat L_zg=0$ 이다. 같은 결과를 표의 $[\hat L_z,\hat r^2]=0$ 으로도 읽을 수 있다.
(2) $z$ 와 $e^{-r/a}$ 는 $\phi$ 에 의존하지 않고 $(x-iy)^2\propto e^{-2i\phi}$ 이므로 $\hat L_z\psi=-2\hbar\psi$. 고유값 $-2\hbar$.

**의미** $e^{im\phi}$ 는 직교 좌표로 $(x\pm iy)^{\lvert m\rvert}$ 이다. 그래서 $m$ 은 "$x\pm iy$ 가 몇 번 곱해져 있는가"로 바로 읽힌다. 오비탈 $\mathrm d_{xz}\propto xz$ 처럼 $x$ 와 $y$ 가 따로 나타나는 실수 오비탈은 $x=\tfrac12[(x+iy)+(x-iy)]$ 이므로 $m=+1$ 과 $-1$ 이 섞인 상태이다. ④에서 이 읽기를 측정 확률로 바꾼다.

#### 예제 2 — 어떤 성분이 보존되는가

다음 계에서 시간에 대해 보존되는 각운동량 성분을 고르고, 보존되지 않는 성분의 토크 연산자를 쓰시오. (1) 수소 원자의 전자(핵 고정) (2) $z$ 축 위 $\pm R/2$ 에 고정된 두 양성자가 만드는 퍼텐셜 속의 전자($\mathrm{H_2^+}$) (3) 균일한 전기장 $E\hat{\mathbf z}$ 속의 수소 원자, $V=-e^2/4\pi\varepsilon_0r+eEz$

**풀이** (1) $V(r)$ 이므로 $\hat L_x,\hat L_y,\hat L_z$ 와 $\hat L^2$ 이 모두 보존된다.
(2) $V$ 는 $z$ 와 $\sqrt{x^2+y^2}$ 에만 의존한다. $\phi$ 에 무관하므로 $\partial_\phi V=0$, 곧 $[\hat L_z,V]=0$ 이고 $\hat L_z$ 만 보존된다. $\hat L^2$ 은 보존되지 않는다. 토크는 $\hat{\mathbf r}\times(-\nabla V)$ 의 $x$, $y$ 성분이다. 이원자 분자의 전자 상태를 $l$ 이 아니라 $z$ 성분 양자수(분자 분광학의 $\Lambda$)로 분류하는 까닭이다.
(3) $eEz$ 는 $\phi$ 에 무관하므로 $\hat L_z$ 는 보존된다. 그러나 $\hat{\mathbf r}\times(-eE\hat{\mathbf z})=-eE(y,-x,0)$ 이므로 $\hat L_x$, $\hat L_y$ 에는 토크 $-eEy$, $+eEx$ 가 걸린다.

**의미** 보존량은 대칭이 정한다. (3)에서 전기장은 $l$ 이 다른 상태를 섞지만(슈타르크 효과, 「시간 무관 섭동 이론」) $m$ 이 다른 상태는 섞지 않는다. 대칭을 먼저 보면 섭동 계산의 행렬 원소 대부분이 0임을 미리 안다.

#### ✔ 바로 확인

1. $[\hat L_y,\hat z]$ 를 구하시오.
2. (O/X) $\hat L^2$ 은 $\hat L_x$ 와 $\hat L_z$ 모두와 교환하므로, $\hat L_x$ 와 $\hat L_z$ 의 공통 고유 상태를 언제나 만들 수 있다.
3. 빈칸: $[\hat L_i,\hat V_j]=i\hbar\epsilon_{ijk}\hat V_k$ 를 만족하는 연산자 묶음을 (    ) 연산자라 한다.
4. 균일한 자기장 $B\hat{\mathbf z}$ 속 원자에서 보존되는 궤도 각운동량 성분은?

<details>
<summary>정답</summary>

1. $i\hbar\hat x$ — $[\hat L_i,\hat x_l]=i\hbar\epsilon_{ilj}\hat x_j$ 에서 $i=y$, $l=z$: $\epsilon_{yzx}=1$.
2. X — $[\hat L_x,\hat L_z]=-i\hbar\hat L_y\ne0$ 이므로 둘의 공통 고유 상태는 일반적으로 없다($l=0$ 같은 특별한 경우만 예외). $\hat L^2$ 과 한 성분만 함께 정할 수 있다.
3. 벡터
4. $\hat L_z$ — 계가 $z$ 축 둘레로만 대칭이다.

</details>

### ② 일반 각운동량과 사다리 연산자

#### 교환 관계를 정의로 삼는다

①의 교환 관계를 유도할 때 쓴 것은 $\hat{\mathbf r}\times\hat{\mathbf p}$ 의 꼴이었다. 이제 거꾸로, **세 에르미트 연산자가 교환 관계를 만족한다는 사실만** 가정하고 그런 연산자를 각운동량 $\hat{\mathbf J}$ 라 부른다.

$$
[\hat J_i,\hat J_j]=i\hbar\,\epsilon_{ijk}\hat J_k,\qquad \hat J_i^\dagger=\hat J_i
$$

$\hat J$ 는 위치나 미분을 몰라도 된다. 궤도 각운동량 $\hat{\mathbf L}$, 「스핀과 각운동량의 덧셈」의 스핀 $\hat{\mathbf S}$, 둘의 합, 원자핵 전체의 각운동량이 모두 이 정의에 든다. 그래서 여기서 얻는 결과는 이 모든 것에 한꺼번에 성립한다. ①의 스칼라곱 논증은 교환 관계만 썼으므로 $[\hat J^2,\hat J_i]=0$ 도 그대로 성립한다. 양자역학 3 '양립하는 관측량'에 따라 $\hat J^2$ 과 한 성분(관례로 $\hat J_z$)의 공통 고유 상태를 고른다.

$$
\hat J^2\lvert\lambda,m\rangle=\lambda\hbar^2\lvert\lambda,m\rangle,\qquad \hat J_z\lvert\lambda,m\rangle=m\hbar\lvert\lambda,m\rangle
$$

$\lambda$ 와 $m$ 은 아직 아무 실수이다. 이것들이 무엇일 수 있는지를 교환 관계만으로 정한다.

#### 사다리 연산자

조화 진동자에서 $\hat x$ 와 $\hat p$ 를 복소수처럼 묶어 $\hat a\propto\hat x+i\hat p/m\omega$ 를 만들었다. 같은 생각으로 $\hat J_x$ 와 $\hat J_y$ 를 묶는다.

$$
\hat J_\pm=\hat J_x\pm i\hat J_y,\qquad \hat J_\pm^\dagger=\hat J_\mp
$$

교환 관계에서 바로 다음이 나온다.

$$
\begin{aligned}
[\hat J_z,\hat J_\pm]&=[\hat J_z,\hat J_x]\pm i[\hat J_z,\hat J_y]=i\hbar\hat J_y\pm\hbar\hat J_x=\pm\hbar\hat J_\pm\\
[\hat J_+,\hat J_-]&=-2i[\hat J_x,\hat J_y]=2\hbar\hat J_z,\qquad [\hat J^2,\hat J_\pm]=0
\end{aligned}
$$

그리고 곱을 전개하면 $\hat J_\mp\hat J_\pm=\hat J_x^2+\hat J_y^2\pm i[\hat J_x,\hat J_y]$ 이므로

$$
\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z
$$

이다. 이 네 줄이 이 단원 대수의 전부이다. 첫 줄의 뜻은 양자역학 4의 $[\hat N,\hat a^\dagger]=\hat a^\dagger$ 와 같다.

$$
\hat J_z\left(\hat J_\pm\lvert\lambda,m\rangle\right)=\left(\hat J_\pm\hat J_z\pm\hbar\hat J_\pm\right)\lvert\lambda,m\rangle=(m\pm1)\hbar\left(\hat J_\pm\lvert\lambda,m\rangle\right)
$$

$\hat J_+$ 는 $m$ 을 1 올리고 $\hat J_-$ 는 1 내린다. $[\hat J^2,\hat J_\pm]=0$ 이므로 $\lambda$ 는 그대로이다. 각운동량 벡터의 길이는 그대로 두고 $z$ 성분만 한 칸씩 바꾸는 연산자이다.

| | 조화 진동자 (양자역학 4) | 각운동량 (이 단원) |
|---|---|---|
| 기본 교환자 | $[\hat a,\hat a^\dagger]=1$ | $[\hat J_i,\hat J_j]=i\hbar\epsilon_{ijk}\hat J_k$ |
| 사다리 | $\hat a^\dagger$ 올림, $\hat a$ 내림 | $\hat J_+$ 올림, $\hat J_-$ 내림 |
| 사다리의 눈금 | $[\hat N,\hat a^\dagger]=\hat a^\dagger$ (1칸 = $\hbar\omega$) | $[\hat J_z,\hat J_\pm]=\pm\hbar\hat J_\pm$ (1칸 = $\hbar$) |
| 노름 조건 | $\langle\hat a^\dagger\hat a\rangle\ge0$ → 바닥만 있다 | $\langle\hat J_x^2+\hat J_y^2\rangle\ge0$ → 위아래 모두 막힌다 |
| 결과 | $n=0,1,2,\dots$ (무한) | $m=-j,\dots,j$ ($2j+1$ 개) |

#### 예제 3 — 사다리 연산자로 다시 쓴 $\hat J^2$

(1) $\hat J^2=\tfrac12(\hat J_+\hat J_-+\hat J_-\hat J_+)+\hat J_z^2$ 임을 보이시오. (2) $\hat J_x=\tfrac12(\hat J_++\hat J_-)$ 와 $\hat J_y$ 를 쓰고, $\lvert\lambda,m\rangle$ 에서 $\langle J_x\rangle=\langle J_y\rangle=0$ 인 까닭을 말하시오.

**풀이** (1) $\hat J_+\hat J_-+\hat J_-\hat J_+=2(\hat J_x^2+\hat J_y^2)$ 이다($\pm i[\hat J_x,\hat J_y]$ 항이 상쇄된다). 여기에 $\hat J_z^2$ 을 더하면 된다.
(2) $\hat J_y=\tfrac{1}{2i}(\hat J_+-\hat J_-)$. $\hat J_\pm\lvert\lambda,m\rangle$ 은 $m\pm1$ 상태이고, $\hat J_z$ 의 고유값이 다른 고유 상태는 직교한다(양자역학 3). 따라서 $\langle\lambda,m\vert\hat J_\pm\vert\lambda,m\rangle=0$ 이고 두 기댓값이 0이다.

**의미** $\hat J_x$, $\hat J_y$ 는 '한 칸 오르내리는' 연산자의 합이다. 그래서 $\hat J_z$ 고유 상태에서 $x$, $y$ 성분의 평균은 0이지만, 제곱의 평균은 한 칸 올랐다 내려오는 항($\hat J_+\hat J_-$, $\hat J_-\hat J_+$)에서 0이 아닌 값을 얻는다. ③에서 그 값을 구한다.

#### ✔ 바로 확인

1. $[\hat J_z,\hat J_-]$ 를 구하시오.
2. (O/X) $\hat J_+$ 는 에르미트 연산자이다.
3. 빈칸: $\hat J_+\hat J_-=\hat J^2-\hat J_z^2+(\quad)$
4. $\hat J_+\lvert\lambda,m\rangle$ 이 0이 아니라면 이 상태의 $\hat J^2$, $\hat J_z$ 고유값은?

<details>
<summary>정답</summary>

1. $-\hbar\hat J_-$
2. X — $\hat J_+^\dagger=\hat J_-\ne\hat J_+$. 관측량이 아니다.
3. $\hbar\hat J_z$ — $\hat J_\mp\hat J_\pm$ 공식에서 아래 부호를 고른다.
4. $\lambda\hbar^2$, $(m+1)\hbar$

</details>

### ③ $\hat J^2$, $\hat J_z$ 의 고유값 — 위아래가 막힌 사다리

#### 사다리에는 꼭대기와 바닥이 있다

$\hat J_x^2+\hat J_y^2=\hat J^2-\hat J_z^2$ 의 기댓값은 음수일 수 없다(에르미트 연산자의 제곱은 $\langle\psi\vert\hat A^2\vert\psi\rangle=\lVert\hat A\psi\rVert^2\ge0$). 따라서

$$
\lambda-m^2\ge0
$$

$\lambda$ 가 같은 사다리에서 $\hat J_+$ 를 거듭 써서 $m$ 을 계속 올리면 언젠가 이 부등식이 깨진다. 이것을 피하는 유일한 길은 어떤 꼭대기 $m=j$ 에서 $\hat J_+\lvert\lambda,j\rangle=0$ 이 되는 것이다. 그러면 $\hat J_-\hat J_+\lvert\lambda,j\rangle=0$ 이고, ②의 공식으로

$$
0=\left(\hat J^2-\hat J_z^2-\hbar\hat J_z\right)\lvert\lambda,j\rangle=\hbar^2(\lambda-j^2-j)\lvert\lambda,j\rangle\ \Rightarrow\ \lambda=j(j+1)
$$

같은 논리로 바닥 $m=j'$ 에서 $\hat J_-\lvert\lambda,j'\rangle=0$ 이고, $\hat J_+\hat J_-=\hat J^2-\hat J_z^2+\hbar\hat J_z$ 에서 $\lambda=j'(j'-1)$ 이다. 두 식을 같게 놓으면 $j(j+1)=j'(j'-1)$, 곧 $(j+j')(j-j'+1)=0$ 이다. $j'\le j$ 이므로 $j'=-j$ 이다. 바닥에서 꼭대기까지 $\hat J_+$ 로 정수 번($N$ 번) 올라가야 하므로 $j-(-j)=2j=N$ 이다.

$$
\boxed{\;\hat J^2\lvert j,m\rangle=j(j+1)\hbar^2\lvert j,m\rangle,\quad \hat J_z\lvert j,m\rangle=m\hbar\lvert j,m\rangle,\quad j=0,\tfrac12,1,\tfrac32,\dots,\quad m=-j,-j+1,\dots,j\;}
$$

이제부터 상태를 $\lvert j,m\rangle$ 로 쓴다. 이것이 물리화학 8 '각운동량 양자수는 정수만이 아니다'에서 결과로만 보았던 내용의 증명이다. 교환 관계는 반정수를 **금지하지 않는다.** 금지하는 것이 있다면 그것은 교환 관계 밖의 추가 조건이다(④).

<!-- 그림 요청: 각운동량 사다리 두 개를 나란히. 왼쪽 j = 1: 가로선 3개(m = 1, 0, −1, 위에서 아래로, 오른쪽에 mħ 값), 오른쪽 j = 3/2: 가로선 4개(m = 3/2, 1/2, −1/2, −3/2). 이웃한 선 사이 왼편에 위쪽 화살표 "J₊", 오른편에 아래쪽 화살표 "J₋"를 그리고 화살표 옆에 사다리 계수(ħ 단위)를 적는다: j = 1은 √2, √2, j = 3/2는 아래에서부터 √3, 2, √3. 꼭대기 위에 "J₊|j, j⟩ = 0", 바닥 아래에 "J₋|j, −j⟩ = 0" 이라 쓰고 빗금으로 막힌 모양을 표시한다. 맨 위에 "j(j+1)ħ² 은 사다리 전체에서 같다". -->

#### 사다리 계수

$\hat J_\pm\lvert j,m\rangle=C_\pm\lvert j,m\pm1\rangle$ 의 크기는 노름에서 정해진다.

$$
\lvert C_\pm\rvert^2=\langle j,m\vert\hat J_\mp\hat J_\pm\vert j,m\rangle=\hbar^2\left[j(j+1)-m^2\mp m\right]
$$

위상은 자유롭게 고를 수 있는데, 관례로 $C_\pm$ 를 **양의 실수**로 고른다(콘던–쇼틀리 규약). 그러면

$$
\boxed{\;\hat J_\pm\lvert j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm1)}\;\lvert j,m\pm1\rangle=\hbar\sqrt{(j\mp m)(j\pm m+1)}\;\lvert j,m\pm1\rangle\;}
$$

이다. $m=j$ 에서 $\hat J_+$ 의 계수, $m=-j$ 에서 $\hat J_-$ 의 계수가 저절로 0이 된다. 이 공식 하나로 $\hat J_x$, $\hat J_y$ 의 모든 행렬 원소가 정해진다(⑥).

#### 기댓값과 불확정성 — 벡터 모형의 원뿔

예제 3의 표현을 쓰면 $\lvert j,m\rangle$ 에서

$$
\langle J_x^2\rangle=\tfrac14\langle\hat J_+\hat J_-+\hat J_-\hat J_+\rangle=\tfrac14\left(\lvert C_-\rvert^2+\lvert C_+\rvert^2\right)=\tfrac12\hbar^2\left[j(j+1)-m^2\right]
$$

이고 $\langle J_y^2\rangle$ 도 같다. $\langle J_x\rangle=0$ 이므로 $\sigma_{J_x}=\sigma_{J_y}=\hbar\sqrt{[j(j+1)-m^2]/2}$ 이다. 양자역학 3의 일반화된 불확정성 원리 $\sigma_A\sigma_B\ge\tfrac12\lvert\langle[\hat A,\hat B]\rangle\rvert$ 를 각운동량에 쓰면

$$
\sigma_{J_x}\sigma_{J_y}\ge\frac{\hbar}{2}\lvert\langle J_z\rangle\rvert
$$

$\lvert j,m\rangle$ 에서 왼쪽은 $\tfrac12\hbar^2[j(j+1)-m^2]$, 오른쪽은 $\tfrac12\hbar^2\lvert m\rvert$ 이다. 차이 $\tfrac12\hbar^2[j(j+1)-m^2-\lvert m\rvert]=\tfrac12\hbar^2(j-\lvert m\rvert)(j+\lvert m\rvert+1)\ge0$ 이고, **등호는 $m=\pm j$ 에서만** 성립한다. 가장 '위를 향한' 상태가 최소 불확정 상태이다.

벡터 모형으로 읽으면 길이 $\sqrt{j(j+1)}\hbar$ 인 벡터가 $z$ 축과 $\cos\theta=m/\sqrt{j(j+1)}$ 인 원뿔 위에 있고, 원뿔 둘레의 방향은 정해지지 않는다. $m=j$ 의 원뿔 반각은

$$
\tan\theta_\text{min}=\frac{\sqrt{j(j+1)-j^2}}{j}=\frac{1}{\sqrt j}
$$

이다. $j$ 가 커지면 $\theta_\text{min}\approx1/\sqrt j\to0$, 각운동량이 한 방향을 가리키는 고전적 모습에 다가간다.

<!-- 시뮬레이션 요청: (3D) 각운동량 벡터 모형과 사다리. 조작: j(1/2부터 4까지 1/2 간격), m(−j~j), '올림 J₊'·'내림 J₋' 단추, 표시 전환('원뿔'·'요동 벡터'). 보여 줄 것: 길이 √(j(j+1)) 인 벡터가 z 축과 cos θ = m/√(j(j+1)) 인 원뿔 위를 천천히 도는 모습(방위각은 정해지지 않음을 강조), 같은 j 의 2j+1 개 원뿔을 옅게 함께 표시, 단추를 누르면 벡터가 이웃 원뿔로 옮겨 가며 사다리 계수 ħ√(j(j+1) − m(m±1)) 을 표시하고 꼭대기·바닥에서는 '0 — 사다리 끝'을 표시. 옆 패널에 ⟨J_x²⟩ = ⟨J_y²⟩ = ½[j(j+1) − m²]ħ², 불확정성 곱과 하한 ½|m|ħ², 원뿔 반각을 수치로 표시해 m = ±j 에서만 등호가 됨을 보인다. 물리화학 8의 정적인 벡터 모형 그림과 달리 사다리 연산과 반정수 j 를 다루는 것이 초점이다. -->

#### 예제 4 — $j=\tfrac32$ 의 사다리 계수

$j=\tfrac32$ 에서 (1) $\hat J_+$ 가 $m=-\tfrac32\to-\tfrac12\to\tfrac12\to\tfrac32$ 로 올릴 때의 계수를 구하고, (2) $\hat J_-\hat J_+$ 를 $\lvert\tfrac32,\tfrac12\rangle$ 에 작용시킨 결과를 두 가지 방법으로 구하시오.

**풀이** (1) $j(j+1)=\tfrac{15}{4}$. $m=-\tfrac32$: $\sqrt{\tfrac{15}{4}-\tfrac34}=\sqrt3$. $m=-\tfrac12$: $\sqrt{\tfrac{15}{4}+\tfrac14}=2$. $m=\tfrac12$: $\sqrt{\tfrac{15}{4}-\tfrac34}=\sqrt3$. 계수는 $\sqrt3\hbar$, $2\hbar$, $\sqrt3\hbar$ 로 위아래 대칭이다.
(2) 방법 ①: $\hat J_+\lvert\tfrac32,\tfrac12\rangle=\sqrt3\hbar\lvert\tfrac32,\tfrac32\rangle$, 다시 $\hat J_-\lvert\tfrac32,\tfrac32\rangle=\hbar\sqrt{\tfrac{15}{4}-\tfrac32\cdot\tfrac12}=\sqrt3\hbar\lvert\tfrac32,\tfrac12\rangle$ 이므로 결과는 $3\hbar^2\lvert\tfrac32,\tfrac12\rangle$. 방법 ②: $\hat J^2-\hat J_z^2-\hbar\hat J_z$ 의 고유값 $\hbar^2(\tfrac{15}{4}-\tfrac14-\tfrac12)=3\hbar^2$. 일치한다.

**의미** 반정수 $j$ 의 사다리도 정수 $j$ 와 똑같은 공식으로 움직인다. $m=0$ 이 없을 뿐이다. 사다리 계수는 가운데에서 가장 크다. $\hat J_\pm$ 가 $x$, $y$ 성분의 조합이므로, $z$ 성분이 작은 상태일수록 $xy$ 평면 쪽 성분이 커서 '옆으로 밀기'가 쉽다는 뜻이다.

#### 예제 5 — 두 상태를 겹치면 벡터가 기운다

$\lvert\psi\rangle=\tfrac{1}{\sqrt2}\left(\lvert1,1\rangle+\lvert1,0\rangle\right)$ 에서 (1) $\langle J_x\rangle$, $\langle J_y\rangle$, $\langle J_z\rangle$ 를 구하고 평균 벡터가 $z$ 축과 이루는 각을 구하시오. (2) $\sigma_{J_x}=\tfrac12\hbar$, $\sigma_{J_y}=\tfrac{\sqrt3}{2}\hbar$ 임을 써서 불확정성 관계를 확인하시오.

**풀이** (1) $\hat J_+\lvert1,0\rangle=\sqrt2\hbar\lvert1,1\rangle$, $\hat J_-\lvert1,1\rangle=\sqrt2\hbar\lvert1,0\rangle$ 이고 나머지 조합은 겹침이 없다. $\langle\hat J_+\rangle=\tfrac12\langle1,1\vert\hat J_+\vert1,0\rangle=\tfrac{\sqrt2}{2}\hbar$, $\langle\hat J_-\rangle=\langle\hat J_+\rangle^*=\tfrac{\sqrt2}{2}\hbar$. 따라서 $\langle J_x\rangle=\tfrac12(\langle\hat J_+\rangle+\langle\hat J_-\rangle)=\tfrac{\hbar}{\sqrt2}=0.707\hbar$, $\langle J_y\rangle=\tfrac{1}{2i}(\langle\hat J_+\rangle-\langle\hat J_-\rangle)=0$, $\langle J_z\rangle=\tfrac12(\hbar+0)=0.5\hbar$. 각은 $\tan\theta=0.707/0.5$ 에서 $\theta=54.7°$.
(2) 왼쪽 $\sigma_{J_x}\sigma_{J_y}=\tfrac{\sqrt3}{4}\hbar^2=0.433\hbar^2$, 오른쪽 $\tfrac{\hbar}{2}\lvert\langle J_z\rangle\rvert=0.25\hbar^2$. 성립한다.

**의미** 평균 벡터의 길이는 $\sqrt{0.5+0.25}\,\hbar=0.87\hbar$ 로, $\sqrt{j(j+1)}\hbar=1.41\hbar$ 보다 짧다. 겹친 상태의 벡터는 $xz$ 평면 쪽으로 기울어 있지만 요동이 커서 '평균'이 짧아진 것이다. ⑤에서 이렇게 기운 상태를 $\lvert1,1\rangle$ 을 회전시켜 정확히 만들 수 있는지 살펴본다(답: 이 상태는 회전으로 만들 수 없다. 문제 15).

#### 예제 6 — 팽이의 원뿔과 분자의 원뿔

(1) 관성 모멘트 $1.0\times10^{-4}\ \mathrm{kg\cdot m^2}$ 인 자이로스코프가 초당 100회 돈다. 각운동량을 $\hbar$ 단위로 나타낸 $j$ 와, 가장 정렬된 상태의 원뿔 반각을 구하시오. (2) 실온의 HF 분자($\tilde B\approx20.96\ \mathrm{cm^{-1}}$)는 $J\approx2$ 근처에 가장 많다. $\lvert2,2\rangle$ 의 원뿔 반각은?

**풀이** (1) $L=I\omega=1.0\times10^{-4}\times2\pi\times100=6.28\times10^{-2}\ \mathrm{J\cdot s}$. $j\approx L/\hbar=6.28\times10^{-2}/1.055\times10^{-34}=6.0\times10^{32}$. $\theta_\text{min}\approx1/\sqrt j=4\times10^{-17}\ \mathrm{rad}$.
(2) $\tan\theta=1/\sqrt2$, $\theta=35.3°$.

**의미** 팽이의 방향 불확정성은 원자핵 크기를 1 m 떨어진 곳에서 보는 각보다도 작다. 분자는 가장 정렬된 상태에서도 35° 나 흔들린다. 양자수 $j$ 가 고전과 양자를 가르는 잣대이다. (분자 수가 가장 많은 $J$ 의 어림 $J_\text{최대}\approx\sqrt{k_\mathrm BT/2hc\tilde B}-\tfrac12$ 는 물리화학 8 '회전 준위의 분포'의 식이다. HF 에서 약 1.7.)

#### ✔ 바로 확인

1. $j=2$ 에서 $\hat J_-\lvert2,0\rangle$ 의 계수(ħ 단위)는?
2. (O/X) 교환 관계 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 만으로는 $j=\tfrac52$ 를 배제할 수 없다.
3. $\lvert1,0\rangle$ 에서 $\sigma_{J_x}\sigma_{J_y}$ 와 불확정성 하한을 비교하시오.
4. 빈칸: 원뿔 반각이 가장 작은 상태는 $m=(\quad)$ 이고, 그 반각은 $\tan\theta=(\quad)$ 이다.

<details>
<summary>정답</summary>

1. $\sqrt6$ — $\sqrt{(j+m)(j-m+1)}=\sqrt{2\cdot3}$.
2. O — 반정수는 교환 관계와 모순이 없다.
3. $\sigma_{J_x}\sigma_{J_y}=\hbar^2$ 이고 하한은 $\tfrac{\hbar}{2}\cdot0=0$. 하한보다 훨씬 크다.
4. $\pm j$, $1/\sqrt j$

</details>

