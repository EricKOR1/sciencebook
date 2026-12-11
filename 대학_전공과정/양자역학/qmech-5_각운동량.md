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

