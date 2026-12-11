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
    B --> G["회전의 생성원<br/>회전 연산자 U"]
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
\begin{aligned}
(\mathbf A\times\mathbf B)_i&=\epsilon_{ijk}A_jB_k\\
\epsilon_{ijk}\epsilon_{ilm}&=\delta_{jl}\delta_{km}-\delta_{jm}\delta_{kl}
\end{aligned}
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
\begin{aligned}
\frac{\partial}{\partial\phi}&=\frac{\partial x}{\partial\phi}\frac{\partial}{\partial x}+\frac{\partial y}{\partial\phi}\frac{\partial}{\partial y}+\frac{\partial z}{\partial\phi}\frac{\partial}{\partial z}\\
&=-y\frac{\partial}{\partial x}+x\frac{\partial}{\partial y}
\end{aligned}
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
\begin{aligned}
\hat L_i&=\epsilon_{ijk}\hat x_j\hat p_k\\
\hat L_z&=\hat x\hat p_y-\hat y\hat p_x=-i\hbar\left(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)
\end{aligned}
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
\boxed{\;[\hat L_i,\hat L_j]=i\hbar\,\epsilon_{ijk}\hat L_k\;}
$$

곧 $[\hat L_x,\hat L_y]=i\hbar\hat L_z$ 와 그 순환($x\to y\to z\to x$)이다. 물리화학 8 '각운동량의 양자역학'에서 한 성분을 직접 전개해 얻은 결과를 세 성분 모두에 대해 한 번에 얻었다.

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

<!-- 그림 요청: 벡터 연산자의 뜻을 보이는 그림. 왼쪽: xy 평면에서 위치 벡터 r 을 z 축 둘레로 작은 각 ε 만큼 돌린 r′ (성분 x′ = x − εy, y′ = y + εx 를 표시). 오른쪽: 같은 회전에서 길이 |r| 만 표시하고 "스칼라는 그대로". 두 그림 아래에 각각 "[L_z, x] = iħy, [L_z, y] = −iħx" 와 "[L_z, r²] = 0". -->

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

<!-- 그림 요청: 예제 2의 세 퍼텐셜 대칭 비교. (1) 수소 원자: 원점의 핵과 동심 구면 등퍼텐셜선, (2) H₂⁺: z 축 위 ±R/2 의 두 양성자와 z 축을 감싸는 회전 타원체 모양 등퍼텐셜선, z 축 둘레 회전 화살표, (3) 전기장 E ẑ 속 원자: 원점의 핵, 위쪽을 향한 평행한 전기장선, 아래쪽으로 조금 치우친 등퍼텐셜선. 각 그림 아래에 '보존: L_x, L_y, L_z', '보존: L_z', '보존: L_z'. -->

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
[\hat J_z,\hat J_\pm]&=[\hat J_z,\hat J_x]\pm i[\hat J_z,\hat J_y]\\
&=i\hbar\hat J_y\pm\hbar\hat J_x=\pm\hbar\hat J_\pm\\
[\hat J_+,\hat J_-]&=-2i[\hat J_x,\hat J_y]=2\hbar\hat J_z,\qquad [\hat J^2,\hat J_\pm]=0
\end{aligned}
$$

그리고 곱을 전개하면 $\hat J_\mp\hat J_\pm=\hat J_x^2+\hat J_y^2\pm i[\hat J_x,\hat J_y]$ 이므로

$$
\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z
$$

이다. 이 네 줄이 이 단원 대수의 전부이다. 첫 줄의 뜻은 양자역학 4의 $[\hat N,\hat a^\dagger]=\hat a^\dagger$ 와 같다.

$$
\begin{aligned}
\hat J_z\left(\hat J_\pm\lvert\lambda,m\rangle\right)&=\left(\hat J_\pm\hat J_z\pm\hbar\hat J_\pm\right)\lvert\lambda,m\rangle\\
&=(m\pm1)\hbar\left(\hat J_\pm\lvert\lambda,m\rangle\right)
\end{aligned}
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
\begin{aligned}
0&=\left(\hat J^2-\hat J_z^2-\hbar\hat J_z\right)\lvert\lambda,j\rangle\\
&=\hbar^2(\lambda-j^2-j)\lvert\lambda,j\rangle\ \Rightarrow\ \lambda=j(j+1)
\end{aligned}
$$

같은 논리로 바닥 $m=j'$ 에서 $\hat J_-\lvert\lambda,j'\rangle=0$ 이고, $\hat J_+\hat J_-=\hat J^2-\hat J_z^2+\hbar\hat J_z$ 에서 $\lambda=j'(j'-1)$ 이다. 두 식을 같게 놓으면 $j(j+1)=j'(j'-1)$, 곧 $(j+j')(j-j'+1)=0$ 이다. $j'\le j$ 이므로 $j'=-j$ 이다. 바닥에서 꼭대기까지 $\hat J_+$ 로 정수 번($N$ 번) 올라가야 하므로 $j-(-j)=2j=N$ 이다.

$$
\boxed{\;\begin{aligned}
\hat J^2\lvert j,m\rangle&=j(j+1)\hbar^2\lvert j,m\rangle\\
\hat J_z\lvert j,m\rangle&=m\hbar\lvert j,m\rangle\\
j&=0,\tfrac12,1,\tfrac32,\dots\\
m&=-j,-j+1,\dots,j
\end{aligned}\;}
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
\boxed{\;\begin{aligned}
\hat J_\pm\lvert j,m\rangle&=\hbar\sqrt{j(j+1)-m(m\pm1)}\;\lvert j,m\pm1\rangle\\
&=\hbar\sqrt{(j\mp m)(j\pm m+1)}\;\lvert j,m\pm1\rangle
\end{aligned}\;}
$$

이다. $m=j$ 에서 $\hat J_+$ 의 계수, $m=-j$ 에서 $\hat J_-$ 의 계수가 저절로 0이 된다. 이 공식 하나로 $\hat J_x$, $\hat J_y$ 의 모든 행렬 원소가 정해진다(⑥).

#### 기댓값과 불확정성 — 벡터 모형의 원뿔

예제 3의 표현을 쓰면 $\lvert j,m\rangle$ 에서

$$
\begin{aligned}
\langle J_x^2\rangle&=\tfrac14\langle\hat J_+\hat J_-+\hat J_-\hat J_+\rangle=\tfrac14\left(\lvert C_-\rvert^2+\lvert C_+\rvert^2\right)\\
&=\tfrac12\hbar^2\left[j(j+1)-m^2\right]
\end{aligned}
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

<!-- 그림 요청: j = 1 과 j = 3/2 의 벡터 모형 비교(같은 축척). 왼쪽 j = 1: 길이 √2 ≈ 1.41 인 벡터가 놓이는 원뿔 3개(m = 1: z 축과 45°, m = 0: xy 평면의 원판, m = −1: 135°). 오른쪽 j = 3/2: 길이 √15/2 ≈ 1.94, 원뿔 4개(m = 3/2: 39.2°, m = 1/2: 75.0°, m = −1/2: 105.0°, m = −3/2: 140.8°). z 축에 눈금 m 값을 표시하고 반지름 √(j(j+1)) 인 반원을 점선으로 그린다. j = 3/2 에는 xy 평면에 누운 원뿔이 없음을 화살표로 강조. -->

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

**의미** 평균 벡터의 길이는 $\sqrt{0.5+0.25}\,\hbar=0.87\hbar$ 로, $\sqrt{j(j+1)}\hbar=1.41\hbar$ 보다 짧다. 겹친 상태의 벡터는 $xz$ 평면 쪽으로 기울어 있지만 요동이 커서 '평균'이 짧아진 것이다. ⑤에서 이렇게 기운 상태를 $\lvert1,1\rangle$ 을 회전시켜 정확히 만들 수 있는지 살펴본다(답: 이 상태는 회전으로 만들 수 없다. 문제 14).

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

### ④ 구면 좌표의 각운동량 연산자와 구면 조화 함수

#### 연산자를 구면 좌표로 옮기기

디딤돌 3에서 $\hat L_z=-i\hbar\,\partial_\phi$ 를 얻었다. 같은 방법으로 $\partial_\theta=r\cos\theta\cos\phi\,\partial_x+r\cos\theta\sin\phi\,\partial_y-r\sin\theta\,\partial_z$ 와 $\partial_\phi=-y\partial_x+x\partial_y$ 를 조합하면, $\sin\phi\,\partial_\theta+\cot\theta\cos\phi\,\partial_\phi$ 에서 $\partial_x$ 의 계수는 $r\cos\theta\sin\phi\cos\phi-r\cos\theta\cos\phi\sin\phi=0$, $\partial_y$ 의 계수는 $r\cos\theta(\sin^2\phi+\cos^2\phi)=z$, $\partial_z$ 의 계수는 $-y$ 가 된다. 곧 $z\partial_y-y\partial_z$ 이고, $\hat L_x=-i\hbar(y\partial_z-z\partial_y)$ 이므로

$$
\begin{aligned}
\hat L_x&=i\hbar\left(\sin\phi\,\frac{\partial}{\partial\theta}+\cot\theta\cos\phi\,\frac{\partial}{\partial\phi}\right)\\
\hat L_y&=i\hbar\left(-\cos\phi\,\frac{\partial}{\partial\theta}+\cot\theta\sin\phi\,\frac{\partial}{\partial\phi}\right)
\end{aligned}
$$

이다. 지름 $r$ 에 대한 미분이 없다. 각운동량은 방향만 바꾸는 연산자이기 때문이다. 사다리 연산자로 묶으면 $\sin\phi\mp i\cos\phi=\mp ie^{\pm i\phi}$ 이므로 깔끔해진다.

$$
\hat L_\pm=\pm\hbar\,e^{\pm i\phi}\left(\frac{\partial}{\partial\theta}\pm i\cot\theta\,\frac{\partial}{\partial\phi}\right)
$$

$\hat L^2=\hat L_-\hat L_++\hat L_z^2+\hbar\hat L_z$ 에 넣는다. 직접 전개하면 $\hat L_-\hat L_+=-\hbar^2\left(\partial_\theta^2+\cot\theta\,\partial_\theta+\cot^2\theta\,\partial_\phi^2-i\partial_\phi\right)$ 이고, $\hat L_z^2+\hbar\hat L_z=-\hbar^2(\partial_\phi^2+i\partial_\phi)$ 를 더하면 $-i\partial_\phi$ 항이 지워지고 $\cot^2\theta+1=1/\sin^2\theta$ 가 되어

$$
\hat L^2=-\hbar^2\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]
$$

물리화학 8에서 강체 회전자의 해밀토니안으로 만났던 각 연산자 $\Lambda^2$ 에 $-\hbar^2$ 을 곱한 것이다. 그래서 구면 좌표의 라플라시안은

$$
\nabla^2=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right)-\frac{\hat L^2}{\hbar^2r^2}
$$

로 쓸 수 있다. 중심력 $V(r)$ 의 슈뢰딩거 방정식에서 각 부분은 $\hat L^2$ 의 고유값 문제 그 자체이고, 지름 부분에는 $\hat L^2$ 대신 고유값 $l(l+1)\hbar^2$ 이 들어간다. 다음 단원 「3차원 문제와 수소 원자」가 이 분리에서 출발해 지름 방정식을 푼다.

#### 사다리로 구면 조화 함수 만들기

이제 미분방정식을 풀지 않고 $Y_l^m$ 을 만든다. 꼭대기 상태는 $\hat L_+Y_l^l=0$, $\hat L_zY_l^l=l\hbar Y_l^l$ 을 만족한다. 둘째 조건에서 $Y_l^l=\Theta(\theta)e^{il\phi}$, 첫째 조건에 넣으면 1계 미분방정식

$$
\frac{d\Theta}{d\theta}-l\cot\theta\,\Theta=0\ \Rightarrow\ \Theta\propto\sin^l\theta
$$

을 얻는다. 2계 연관 르장드르 방정식 대신 **1계** 방정식 하나이다. 정규화 적분 $2\pi\int_0^\pi\sin^{2l+1}\theta\,d\theta=2\pi\cdot2^{2l+1}(l!)^2/(2l+1)!$ 과 콘던–쇼틀리 위상 $(-1)^l$ 을 붙이면

$$
Y_l^l(\theta,\phi)=\frac{(-1)^l}{2^l\,l!}\sqrt{\frac{(2l+1)!}{4\pi}}\;\sin^l\theta\;e^{il\phi}
$$

이다. 나머지는 ③의 사다리 계수로 내려가며 얻는다.

$$
Y_l^{m-1}=\frac{\hat L_-Y_l^m}{\hbar\sqrt{(l+m)(l-m+1)}}
$$

이렇게 만든 함수는 물리화학 8과 수학 도구 8의 표($l\le2$)와 부호까지 정확히 같다(검산 스크립트로 $l\le3$ 의 모든 $m$ 을 확인했다). 수학 도구 8에서 "콘던–쇼틀리 위상 규약"이라고만 했던 $\mp$ 부호의 정체가 이것이다. **사다리 계수를 양수로 고르고 $Y_l^0$ 이 북극에서 양수가 되도록** 정한 규약이다.

<!-- 그림 요청: l = 2 구면 조화 함수를 사다리로 만드는 흐름도. 가로로 다섯 칸: Y₂², Y₂¹, Y₂⁰, Y₂⁻¹, Y₂⁻². 각 칸에 |Y₂ᵐ| 의 극좌표 3D 모양(z 축 위로, Y₂^±2 는 xy 평면에 펼쳐진 도넛, Y₂^±1 은 위아래 두 고리, Y₂⁰ 은 z 축 방향 두 엽과 가운데 고리)을 작게 그리고, 칸 아래에 식: Y₂² = (1/4)√(15/2π) sin²θ e^{2iφ}, Y₂¹ = −√(15/8π) sinθ cosθ e^{iφ}, Y₂⁰ = √(5/16π)(3cos²θ − 1). 칸 사이에 오른쪽 화살표 "L₋/(2ħ)", "L₋/(√6 ħ)", "L₋/(√6 ħ)", "L₋/(2ħ)". 맨 왼쪽 위에 "출발: L₊Y₂² = 0 → sin²θ" 라고 쓴다. -->

#### 예제 7 — $Y_2^2$ 에서 $Y_2^1$ 내려오기

$Y_2^2=\tfrac14\sqrt{15/2\pi}\,\sin^2\theta\,e^{2i\phi}$ 에 $\hat L_-$ 를 작용시켜 $Y_2^1$ 을 구하시오.

**풀이** $\hat L_-=\hbar e^{-i\phi}(-\partial_\theta+i\cot\theta\,\partial_\phi)$ 이다. $-\partial_\theta\sin^2\theta=-2\sin\theta\cos\theta$, $i\cot\theta\,\partial_\phi$ 는 $i\cdot2i\cot\theta\sin^2\theta=-2\sin\theta\cos\theta$. 합은 $-4\sin\theta\cos\theta$, 위상은 $e^{-i\phi}e^{2i\phi}=e^{i\phi}$. 따라서 $\hat L_-Y_2^2=\tfrac14\sqrt{15/2\pi}\,\hbar(-4\sin\theta\cos\theta)e^{i\phi}$. 사다리 계수 $\hbar\sqrt{(2+2)(2-2+1)}=2\hbar$ 로 나누면

$$
Y_2^1=-\frac12\sqrt{\frac{15}{2\pi}}\sin\theta\cos\theta\,e^{i\phi}=-\sqrt{\frac{15}{8\pi}}\sin\theta\cos\theta\,e^{i\phi}
$$

**의미** 표의 값과 같다. 앞의 음의 부호는 정규화로는 정해지지 않는다. 사다리를 따라 내려온다는 규칙이 정한 것이다. 화학의 실수 오비탈 $\mathrm d_{xz}\propto\sin\theta\cos\theta\cos\phi$ 를 $Y_2^{\pm1}$ 로 쓸 때 부호가 $(Y_2^{-1}-Y_2^1)/\sqrt2$ 처럼 붙는 까닭이다.

#### 반정수 $l$ 은 왜 없는가

$j=\tfrac12$ 를 궤도 각운동량으로 만들어 보자. 꼭대기 조건에서 $Y_{1/2}^{1/2}\propto\sin^{1/2}\theta\,e^{i\phi/2}$ 이다. 이것은 이미 문제가 있다. $\phi$ 를 $2\pi$ 늘리면 $e^{i\pi}=-1$ 이 곱해져 **같은 점에서 값이 두 개**가 된다. 그래도 계속 가 보자. $\hat L_-$ 를 한 번 작용시키면

$$
\hat L_-\left(\sin^{1/2}\theta\,e^{i\phi/2}\right)=-\hbar\,\frac{\cos\theta}{\sin^{1/2}\theta}\,e^{-i\phi/2}
$$

로 $m=-\tfrac12$ 상태가 나온다. 대수에 따르면 이것이 바닥이므로 $\hat L_-$ 를 한 번 더 작용시키면 0이어야 한다. 그런데 계산하면

$$
\hat L_-\left(\frac{\cos\theta}{\sin^{1/2}\theta}e^{-i\phi/2}\right)=\hbar\,\frac{e^{-3i\phi/2}}{\sin^{3/2}\theta}\ne0
$$

이다. 사다리가 멈추지 않고, 그 결과는 양 극에서 무한대로 발산한다($\int\lvert\cdot\rvert^2\sin\theta\,d\theta=\int d\theta/\sin^2\theta$ 가 발산하므로 정규화조차 안 된다). 거꾸로 바닥 조건 $\hat L_-f=0$ 을 $m=-\tfrac12$ 에서 풀면 $f\propto\sin^{1/2}\theta\,e^{-i\phi/2}$ 인데, 꼭대기에서 내려온 함수 $\cos\theta\,\sin^{-1/2}\theta\,e^{-i\phi/2}$ 와 다르다. 위에서 내려오는 사다리와 아래에서 올라오는 사다리가 만나지 않는 것이다. 미분 연산자로서의 $\hat L_\pm$ 는 **한 값이고 매끄러운 함수** 위에서만 대수가 요구하는 대로 행동하며, 그런 함수 공간에는 반정수 사다리가 들어갈 자리가 없다. 정리하면

| 조건 | 결과 |
|---|---|
| 교환 관계 $[\hat J_i,\hat J_j]=i\hbar\epsilon_{ijk}\hat J_k$ 만 | $j=0,\tfrac12,1,\tfrac32,\dots$ |
| 여기에 $\hat{\mathbf J}=\hat{\mathbf r}\times\hat{\mathbf p}$, 파동 함수가 공간의 한 값 함수 | $l=0,1,2,\dots$ 만 |
| 공간 좌표에 의존하지 않는 내부 자유도 | 반정수가 실현될 수 있다 → 스핀 (「스핀과 각운동량의 덧셈」) |

#### 홀짝성

공간 반전 $\mathbf r\to-\mathbf r$ 은 구면 좌표에서 $\theta\to\pi-\theta$, $\phi\to\phi+\pi$ 이다. $Y_l^l\propto\sin^l\theta\,e^{il\phi}$ 에서 $\sin(\pi-\theta)=\sin\theta$ 이고 $e^{il\pi}=(-1)^l$ 이다. 한편 $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ 는 반전에서 $\hat{\mathbf r}$, $\hat{\mathbf p}$ 가 모두 부호를 바꾸므로 그대로이다. 그래서 $\hat L_-$ 로 내려가도 홀짝성이 바뀌지 않는다.

$$
Y_l^m(\pi-\theta,\phi+\pi)=(-1)^l\,Y_l^m(\theta,\phi)
$$

s, d 오비탈은 짝, p, f 오비탈은 홀이다. 이 홀짝성이 전기 쌍극자 전이에서 $\Delta l$ 이 홀수여야 한다는 선택 규칙(「시간 의존 섭동 이론과 빛–물질 상호작용」)과, ⑦의 동핵 이원자 분자에서 두 핵을 맞바꿀 때의 부호를 정한다.

#### 예제 8 — 실수 조합 상태에서 무엇이 측정되는가

입자의 각 부분 파동 함수가 $\psi\propto(x+2iy)/r$ 이다. $x/r=\sqrt{2\pi/3}\,(Y_1^{-1}-Y_1^1)$, $y/r=i\sqrt{2\pi/3}\,(Y_1^{-1}+Y_1^1)$ 을 써서 (1) $L^2$ 측정의 결과, (2) $L_z$ 측정의 결과와 확률, (3) $\langle L_z\rangle$ 를 구하시오.

**풀이** $x+2iy\propto(Y_1^{-1}-Y_1^1)+2i\cdot i(Y_1^{-1}+Y_1^1)=-Y_1^{-1}-3Y_1^1$.
(1) $l=1$ 성분만 있으므로 확실히 $2\hbar^2$.
(2) 계수 제곱 $9:1$ 이므로 $L_z=+\hbar$ 의 확률 $9/10$, $-\hbar$ 의 확률 $1/10$, $0$ 은 나오지 않는다.
(3) $\langle L_z\rangle=\hbar(0.9-0.1)=0.8\hbar$.

**의미** $x+2iy$ 는 $x$ 방향 진폭 1, $y$ 방향 진폭 2이고 위상이 $90°$ 어긋난 '타원 회전'이다. 고전적으로 $xy$ 평면에서 시계 반대 방향으로 도는 운동에 대응하므로 $\langle L_z\rangle>0$ 이다. 원형 $x+iy$ 이면 $+\hbar$ 만, 직선형 $x$ 이면 $\pm\hbar$ 가 반반이다. 같은 계산을 $(x+y+2z)/r$ 에 하면 $m=1,0,-1$ 의 확률이 $1/6,\,2/3,\,1/6$ 이다(문제 2).

#### ✔ 바로 확인

1. $\hat L_+$ 를 구면 좌표로 쓰시오.
2. (O/X) $\hat L^2$ 의 구면 좌표 표현에는 $r$ 에 대한 미분이 들어 있다.
3. $Y_3^m$ 의 홀짝성은?
4. 빈칸: $\hat L_+Y_l^l=0$ 에서 $\theta$ 부분은 (    ) 에 비례한다.

<details>
<summary>정답</summary>

1. $\hbar e^{i\phi}(\partial_\theta+i\cot\theta\,\partial_\phi)$
2. X — 각운동량 연산자는 방향만 다룬다.
3. 홀 — $(-1)^3=-1$.
4. $\sin^l\theta$

</details>

### ⑤ 각운동량과 회전 — 생성원

#### 평행 이동에서 회전으로

함수를 $a$ 만큼 옮긴 것은 $\psi(x-a)$ 이다. 테일러 급수로 쓰면

$$
\begin{aligned}
\psi(x-a)&=\sum_n\frac{(-a)^n}{n!}\frac{d^n\psi}{dx^n}\\
&=e^{-a\,d/dx}\psi=e^{-ia\hat p/\hbar}\psi(x)
\end{aligned}
$$

이다. 운동량은 평행 이동을 만드는 연산자, 곧 **평행 이동의 생성원(generator)** 이다. 같은 일을 회전에 한다. 상태를 회전 $R$ 만큼 돌린 새 파동 함수는 '돌린 뒤 $\mathbf r$ 에 있는 값 = 돌리기 전 $R^{-1}\mathbf r$ 에 있던 값'이므로 $\psi'(\mathbf r)=\psi(R^{-1}\mathbf r)$ 이다. $z$ 축 둘레 작은 각 $\epsilon$ 이면 $R^{-1}\mathbf r=(x+\epsilon y,\ y-\epsilon x,\ z)$ 이고

$$
\psi'=\psi+\epsilon\left(y\frac{\partial\psi}{\partial x}-x\frac{\partial\psi}{\partial y}\right)=\left(1-\frac{i\epsilon}{\hbar}\hat L_z\right)\psi
$$

이다. 큰 각은 작은 회전을 $N$ 번 겹친 극한 $(1-i\phi\hat L_z/N\hbar)^N\to e^{-i\phi\hat L_z/\hbar}$ 이다. 임의의 축 $\hat{\mathbf n}$ 둘레의 회전 연산자는

$$
\hat U(\hat{\mathbf n},\phi)=e^{-i\phi\,\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}
$$

이다. 궤도 각운동량이면 $\hat{\mathbf J}=\hat{\mathbf L}$ 이고, 일반적으로는 이것을 **각운동량의 정의**로 삼는다. "회전을 만드는 에르미트 연산자"가 각운동량이다. $\hat{\mathbf J}$ 가 에르미트이므로 $\hat U$ 는 유니터리이고 확률을 보존한다. 확인: $\hat U(\hat{\mathbf z},\alpha)Y_l^m=e^{-im\alpha}Y_l^m=Y_l^m(\theta,\phi-\alpha)$, 함수가 $\alpha$ 만큼 돌아간 것이다.

#### 교환 관계는 회전의 기하학이다

$x$ 축 둘레로 $\epsilon$, $y$ 축 둘레로 $\epsilon$ 돌린 뒤 차례로 되돌리는 회전 $R_x(\epsilon)R_y(\epsilon)R_x(-\epsilon)R_y(-\epsilon)$ 을 생각하자. 순서가 상관없다면 제자리로 돌아오겠지만, 회전 행렬을 2차까지 전개하면(디딤돌 4의 $[A_x,A_y]=A_z$)

$$
\begin{aligned}
R_x(\epsilon)R_y(\epsilon)R_x(-\epsilon)R_y(-\epsilon)&=1+\epsilon^2[A_x,A_y]+O(\epsilon^3)\\
&=R_z(\epsilon^2)+O(\epsilon^3)
\end{aligned}
$$

이다(검산: $\epsilon=10^{-3}$ 에서 차이 $5\times10^{-10}$, 곧 $\epsilon^3$ 차수). 위에서 $\psi'(\mathbf r)=\psi(R^{-1}\mathbf r)$ 로 정한 **능동 회전**에서는 $\hat U(R_1)\hat U(R_2)\psi(\mathbf r)=\psi(R_2^{-1}R_1^{-1}\mathbf r)=\hat U(R_1R_2)\psi(\mathbf r)$ 이므로, 상태 공간의 회전 연산자도 회전 행렬과 같은 곱셈을 따른다. 생성원끼리는 $R=e^{\epsilon A}\leftrightarrow\hat U=e^{-i\epsilon\hat J/\hbar}$, 곧 $A_k\leftrightarrow-i\hat J_k/\hbar$ 로 대응한다(디딤 예제 4의 $\hat J_k=i\hbar A_k$). 그러므로 $\hat U=e^{-i\epsilon\hat J/\hbar}$ 를 2차까지 넣는다.

$$
\begin{aligned}
\hat U_x\hat U_y\hat U_x^{-1}\hat U_y^{-1}&\approx1-\frac{\epsilon^2}{\hbar^2}[\hat J_x,\hat J_y]\\
\hat U_z(\epsilon^2)&\approx1-\frac{i\epsilon^2}{\hbar}\hat J_z
\end{aligned}
$$

두 식이 같으려면 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 이다. (좌표축을 돌리는 **수동 회전** 약속을 쓰면 $\hat U$ 의 지수 부호가 $e^{+i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$ 로 바뀌고 곱의 순서도 뒤집히는데, 두 변화가 서로 상쇄해 같은 교환 관계가 나온다. 한 계산 안에서 약속을 섞지만 않으면 된다.) 각운동량의 교환 관계는 "3차원 회전은 순서를 바꾸면 결과가 다르다"는 공간의 성질을 연산자의 말로 옮긴 것이다. 그래서 회전하는 것이라면 무엇이든(궤도, 스핀, 분자 전체, 장의 편광) 같은 대수를 따른다.

마찬가지로 ①의 벡터 연산자 조건은 '회전시키면 벡터처럼 바뀐다'는 뜻이다. $z$ 축 둘레 작은 회전에서

$$
\hat U^\dagger\hat V_x\hat U\approx\hat V_x+\frac{i\epsilon}{\hbar}[\hat J_z,\hat V_x]=\hat V_x-\epsilon\hat V_y
$$

이고, 이것은 고전 벡터를 돌린 성분의 변환과 같다. 스칼라 연산자는 각운동량과 교환하므로 회전해도 변하지 않는다.

<!-- 그림 요청: 회전의 순서가 결과를 바꾸는 모습. 책(앞표지에 'A' 글자)을 두 줄로: 위 줄은 x 축 둘레 90° 회전 → y 축 둘레 90° 회전, 아래 줄은 y 축 둘레 90° → x 축 둘레 90°. 각 단계에 좌표축 x(오른쪽), y(안쪽), z(위)와 회전 화살표를 그리고 마지막 모습이 서로 다름을 보인다. 아래에 "R_x R_y ≠ R_y R_x → [J_x, J_y] = iħJ_z". -->

#### 회전 대칭과 축퇴

해밀토니안이 모든 회전에 대해 불변이면 $\hat U^\dagger\hat H\hat U=\hat H$, 작은 회전으로 쓰면 $[\hat H,\hat J_i]=0$ 이다. 그러면 ①처럼 각운동량이 보존되고, 또 $\hat H\hat J_\pm\lvert E,j,m\rangle=\hat J_\pm\hat H\lvert E,j,m\rangle=E\,\hat J_\pm\lvert E,j,m\rangle$ 이므로 **사다리 전체가 같은 에너지**를 가진다. 중심력 문제의 준위가 $m$ 에 무관하게 $2l+1$ 겹 축퇴인 까닭이다. 대칭이 깨지면 축퇴가 풀린다. $z$ 방향 자기장은 $\hat L_x$, $\hat L_y$ 대칭을 깨서 $m$ 이 다른 준위를 가른다(제이만 효과, 「시간 무관 섭동 이론」). 수소 원자에서 $l$ 이 다른 준위까지 겹치는 $n^2$ 축퇴는 회전 대칭보다 큰 숨은 대칭 때문이다(「3차원 문제와 수소 원자」).

#### $2\pi$ 회전의 부호

$z$ 축 둘레로 $2\pi$ 돌리면

$$
e^{-2\pi i\hat J_z/\hbar}\lvert j,m\rangle=e^{-2\pi im}\lvert j,m\rangle=(-1)^{2j}\lvert j,m\rangle
$$

이다($m$ 과 $j$ 는 정수만큼 차이 나므로 $e^{-2\pi im}=e^{-2\pi ij}$). 정수 $j$ 는 $+1$ 로 제자리이지만, **반정수 $j$ 는 $-1$** 이 곱해진다. $4\pi$ 를 돌려야 처음으로 돌아온다. 전체 위상 $-1$ 은 혼자서는 측정되지 않지만, 상태를 둘로 나눠 한쪽만 돌린 뒤 다시 합치면 간섭 무늬로 드러난다. 1970년대 중반 중성자 간섭계 실험이 중성자 스핀을 자기장 속에서 $2\pi$ 돌리면 간섭 무늬가 반대로 뒤집히고 $4\pi$ 에서야 돌아옴을 보여 주었다. 반정수 각운동량은 수학적 가능성이 아니라 자연의 사실이다(「스핀과 각운동량의 덧셈」).

#### 예제 9 — $\mathrm p_z$ 상태를 $y$ 축 둘레로 돌리기

$Y_1^0$ ($\mathrm p_z$) 상태를 $y$ 축 둘레로 $\beta$ 만큼 돌렸다. 돌린 상태에서 $L_z$ 를 측정하면 각 값의 확률은?

**풀이** 각 부분이 $\cos\theta=z/r$ 에 비례하는 함수를 돌리면, 엽의 방향이 $z$ 축에서 $x$ 쪽으로 $\beta$ 기운 $(\sin\beta,0,\cos\beta)$ 가 된다. 새 함수는 $(x\sin\beta+z\cos\beta)/r$ 에 비례한다. 예제 8의 전개를 쓰면

$$
\begin{aligned}
&\frac{x\sin\beta+z\cos\beta}{r}\\
&=\sqrt{\frac{4\pi}{3}}\left[\cos\beta\,Y_1^0+\frac{\sin\beta}{\sqrt2}\left(Y_1^{-1}-Y_1^1\right)\right]
\end{aligned}
$$

확률은 $m=0$: $\cos^2\beta$, $m=\pm1$: 각각 $\tfrac12\sin^2\beta$ 이다.

<!-- 그림 요청: 예제 9 풀이 그림. xz 평면 단면에서 z 축을 향한 p_z 아령(점선)과, y 축 둘레로 β = 50° 돌린 아령(실선, 엽의 방향 (sin β, 0, cos β)). 오른쪽에 막대그래프: m = 1, 0, −1 의 확률 ½sin²β = 0.29, cos²β = 0.41, ½sin²β = 0.29. -->

**의미** 회전은 $l$ 을 바꾸지 않고 같은 $l$ 안의 $m$ 만 섞는다(회전 연산자가 $\hat J^2$ 과 교환하므로). $\beta=90°$ 이면 $\mathrm p_x$ 가 되어 $m=\pm1$ 이 반반이다. ⑥에서 이 계수들을 행렬 $d^1(\beta)$ 의 한 열로 다시 얻는다.

<!-- 시뮬레이션 요청: (3D) 회전 연산자가 상태를 섞는 모습. 조작: l(1, 2), 처음 상태(Y_l^m 하나 또는 실수 오비탈 하나를 고른다), 회전축(x, y, z 또는 극각·방위각으로 정한 임의 축), 회전각 β(0~4π, 끌기 또는 재생). 보여 줄 것: 왼쪽에 돌아가는 오비탈의 3D 모양(크기 = |ψ|, 색 = 위상), 오른쪽에 |l, m′⟩ 성분의 확률 |d^l_{m′m}(β)|² 막대그래프(합 = 1, l 은 변하지 않음을 강조)와 ⟨L_z⟩ 값. z 축 회전을 고르면 막대는 그대로이고 위상 색만 도는 것, x·y 축 회전이면 막대가 섞이는 것을 대비한다. 'j = 1/2 보기'를 켜면 두 성분 막대와 함께 상태 벡터의 전체 위상 화살표를 보여 β = 2π 에서 −1, 4π 에서 +1 이 됨을 표시한다. 기존 구면 조화 함수 시뮬레이션(정적인 모양과 마디 세기)과 달리 회전에 따른 성분 섞임이 초점이다. -->

#### 예제 10 — 기울어진 $\lvert1,1\rangle$

$\lvert1,1\rangle$ 을 $y$ 축 둘레로 $60°$ 돌린 상태에서 $L_z$ 측정 확률이 $\tfrac{(1+\cos\beta)^2}{4}$, $\tfrac{\sin^2\beta}{2}$, $\tfrac{(1-\cos\beta)^2}{4}$ ($m=1,0,-1$) 이다(⑥에서 유도). (1) 확률을 구하고, (2) $\langle L_z\rangle$ 가 각운동량 벡터를 돌린 고전적 결과와 같음을 보이시오.

**풀이** (1) $\cos60°=0.5$: $m=1$: $0.5625$, $m=0$: $0.375$, $m=-1$: $0.0625$. 합 1.
(2) $\langle L_z\rangle=\hbar\left[\tfrac{(1+c)^2-(1-c)^2}{4}\right]=\hbar\cos\beta=0.5\hbar$. 처음 $\langle\mathbf L\rangle=\hbar\hat{\mathbf z}$ 를 $60°$ 돌리면 $z$ 성분이 $\hbar\cos60°$ 이다.

**의미** 기댓값은 고전 벡터처럼 돈다(벡터 연산자의 성질). 그러나 개별 측정은 여전히 $\hbar$, $0$, $-\hbar$ 의 셋 중 하나이다. 이렇게 돌린 $\lvert1,1\rangle$ 은 $\hat{\mathbf n}\cdot\hat{\mathbf L}$ 의 고유값 $+\hbar$ 상태로, 새 축 방향으로 '가장 정렬된' 상태이다.

#### ✔ 바로 확인

1. 평행 이동의 생성원과 회전의 생성원을 쓰시오.
2. (O/X) 회전 연산자는 $l$ 이 다른 상태를 섞을 수 있다.
3. $j=\tfrac32$ 상태를 $4\pi$ 돌리면 곱해지는 위상은?
4. 빈칸: $[\hat H,\hat J_i]=0$ 이면 같은 $j$ 의 (    )개 상태가 같은 에너지를 가진다.

<details>
<summary>정답</summary>

1. 운동량 $\hat{\mathbf p}$, 각운동량 $\hat{\mathbf J}$ — $e^{-i\mathbf a\cdot\hat{\mathbf p}/\hbar}$, $e^{-i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$.
2. X — $\hat U$ 는 $\hat J^2$ 과 교환하므로 $j$(궤도이면 $l$)를 보존한다.
3. $+1$ — $(-1)^{2j\cdot2}=(-1)^6$.
4. $2j+1$

</details>

### ⑥ 각운동량의 행렬 표현

#### 사다리 계수가 곧 행렬이다

$j$ 가 정해지면 상태 공간은 $\lvert j,j\rangle,\dots,\lvert j,-j\rangle$ 이 펼치는 $2j+1$ 차원이다. 이 기저에서 연산자의 행렬 원소 $\langle j,m'\vert\hat J_i\vert j,m\rangle$ 은 ③의 공식으로 모두 정해진다. $\hat J_z$ 는 대각 행렬, $\hat J_+$ 는 대각선 바로 위에만, $\hat J_-$ 는 바로 아래에만 원소가 있다. $j=1$ 에서 기저를 $(\lvert1,1\rangle,\lvert1,0\rangle,\lvert1,-1\rangle)$ 순서로 쓰면 계수가 모두 $\sqrt2\hbar$ 이므로

$$
\begin{gathered}
\hat J_z=\hbar\begin{pmatrix}1&0&0\\0&0&0\\0&0&-1\end{pmatrix},\qquad
\hat J_+=\sqrt2\hbar\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}\\
\hat J_-=\hat J_+^\dagger
\end{gathered}
$$

$$
\hat J_x=\frac{\hbar}{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix},\qquad
\hat J_y=\frac{\hbar}{\sqrt2\,i}\begin{pmatrix}0&1&0\\-1&0&1\\0&-1&0\end{pmatrix}
$$

이다. 행렬 곱으로 $[\hat J_x,\hat J_y]=i\hbar\hat J_z$ 와 $\hat J_x^2+\hat J_y^2+\hat J_z^2=2\hbar^2\cdot\mathbb 1$ 을 확인할 수 있다(검산 스크립트는 $j=\tfrac12,1,\tfrac32,2$ 모두 확인했다). 세 행렬 모두 고유값이 $\hbar,0,-\hbar$ 이다. 어느 축을 고르든 그 축 성분의 측정값은 같은 세 값이다. 공간에 특별한 방향이 없다는 뜻이다.

$j=\tfrac12$ 이면 같은 방법으로 $2\times2$ 행렬이 나온다. 계수는 $\hbar\sqrt{\tfrac34+\tfrac14}=\hbar$ 하나뿐이며, 이 세 행렬을 $\hbar/2$ 로 나눈 것이 파울리 행렬이다. 그 성질과 쓰임은 「스핀과 각운동량의 덧셈」에서 본격적으로 다룬다.

#### 직교 기저와 구면 기저

$j=1$ 은 보통의 3차원 벡터와 같은 것이다. 디딤 예제 4의 회전 생성원 $A_k$ 에 $i\hbar$ 를 곱한 행렬 $(\hat L_k)_{ab}=-i\hbar\,\epsilon_{kab}$ 은 직교 기저 $(\hat{\mathbf x},\hat{\mathbf y},\hat{\mathbf z})$ 에서 쓴 $j=1$ 각운동량이고, $e^{-i\phi\hat L_z/\hbar}$ 를 계산하면 정확히 회전 행렬 $R_z(\phi)$ 가 된다. 두 기저는

$$
\lvert1,\pm1\rangle\leftrightarrow\mp\frac{\hat{\mathbf x}\pm i\hat{\mathbf y}}{\sqrt2},\qquad \lvert1,0\rangle\leftrightarrow\hat{\mathbf z}
$$

로 이어진다($Y_1^{\pm1}\propto\mp(x\pm iy)$, $Y_1^0\propto z$ 와 같은 대응). 빛의 원편광 단위 벡터 $(\hat{\mathbf x}\pm i\hat{\mathbf y})/\sqrt2$ 가 광자의 $m=\pm1$ 상태인 까닭이다.

<!-- 그림 요청: j = 1 의 직교 기저와 구면 기저 대응. 왼쪽: 직교 단위 벡터 x̂, ŷ, ẑ. 오른쪽: ẑ 는 |1,0⟩, xy 평면에서 시계 반대 방향으로 도는 회전 벡터 그림에 "−(x̂ + iŷ)/√2 ↔ |1,1⟩", 시계 방향에 "(x̂ − iŷ)/√2 ↔ |1,−1⟩". 아래에 원편광 빛의 전기장 벡터가 도는 그림을 곁들여 "광자의 m = ±1". -->

#### 회전 행렬 $d^1(\beta)$

$y$ 축 둘레 회전 $\hat U=e^{-i\beta\hat J_y/\hbar}$ 를 $j=1$ 에서 계산하자. 행렬 곱으로 $\hat J_y^3=\hbar^2\hat J_y$ 이다(고유값 $\hbar,0,-\hbar$ 의 세제곱이 자기 자신). 그래서 지수 급수에서 홀수 거듭제곱은 $\hat J_y/\hbar$, 0이 아닌 짝수 거듭제곱은 $(\hat J_y/\hbar)^2$ 으로 모인다.

$$
e^{-i\beta\hat J_y/\hbar}=\mathbb 1-i\sin\beta\,\frac{\hat J_y}{\hbar}-(1-\cos\beta)\frac{\hat J_y^2}{\hbar^2}
$$

행렬을 넣어 정리하면

$$
d^1(\beta)=\begin{pmatrix}\frac{1+\cos\beta}{2}&-\frac{\sin\beta}{\sqrt2}&\frac{1-\cos\beta}{2}\\[2pt] \frac{\sin\beta}{\sqrt2}&\cos\beta&-\frac{\sin\beta}{\sqrt2}\\[2pt] \frac{1-\cos\beta}{2}&\frac{\sin\beta}{\sqrt2}&\frac{1+\cos\beta}{2}\end{pmatrix}
$$

이다(행은 $m'=1,0,-1$, 열은 $m=1,0,-1$, 원소는 $\langle1,m'\vert\hat U\vert1,m\rangle$). 가운데 열은 예제 9의 계수 $(-\sin\beta/\sqrt2,\cos\beta,\sin\beta/\sqrt2)$ 이고, 첫 열의 제곱이 예제 10의 확률이다. 이런 행렬을 일반적으로 **위그너 회전 행렬**이라 한다.

#### 예제 11 — $z$ 로 정렬한 상태에서 $J_x$ 재기

$j=1$ 계가 $\lvert1,1\rangle$ 에 있다. (1) $\hat J_x$ 의 고유값과 정규화된 고유 벡터를 구하시오. (2) $J_x$ 를 측정할 때 각 결과의 확률과 $\langle J_x\rangle$ 를 구하시오.

**풀이** (1) $\hat J_x$ 행렬의 특성 방정식 $-\lambda(\lambda^2-\hbar^2)=0$ 에서 $\lambda=\hbar,0,-\hbar$. 고유 벡터(위 기저의 성분)는

$$
\begin{aligned}
\lambda=\hbar&:\ \tfrac12(1,\sqrt2,1)\\
\lambda=0&:\ \tfrac{1}{\sqrt2}(1,0,-1)\\
\lambda=-\hbar&:\ \tfrac12(1,-\sqrt2,1)
\end{aligned}
$$

(2) $\lvert1,1\rangle=(1,0,0)$ 과의 겹침의 제곱은 $\tfrac14,\ \tfrac12,\ \tfrac14$. $\langle J_x\rangle=\hbar(\tfrac14-\tfrac14)=0$.

**의미** $J_x$ 의 고유 벡터 $\tfrac12(1,\sqrt2,1)$ 은 $d^1(90°)$ 의 첫 열과 같다. $\lvert1,1\rangle$ 을 $y$ 축 둘레로 $90°$ 돌리면 $x$ 축으로 정렬한 상태가 되기 때문이다. $z$ 로 정렬한 계에서 $x$ 성분을 재면 결과가 $\hbar$, $0$, $-\hbar$ 로 퍼진다. ③의 $\langle J_x^2\rangle=\tfrac12[2-1]\hbar^2=\tfrac12\hbar^2$ 과도 맞는다($\tfrac14+\tfrac14$).

#### ✔ 바로 확인

1. $j=2$ 의 각운동량 행렬은 몇 행 몇 열인가?
2. (O/X) $j=1$ 의 $\hat J_x$ 행렬은 대각선에 0이 아닌 원소가 있다.
3. $j=1$ 에서 $\hat J_y^3$ 을 $\hat J_y$ 로 나타내시오.
4. $d^1(\beta)$ 의 $(m'=-1,m=1)$ 원소는?

<details>
<summary>정답</summary>

1. $5\times5$ — $2j+1=5$.
2. X — 한 칸씩 오르내리는 원소만 있다.
3. $\hbar^2\hat J_y$
4. $(1-\cos\beta)/2$ — $\beta=\pi$ 이면 1, $\lvert1,1\rangle$ 이 뒤집혀 $\lvert1,-1\rangle$ 이 된다.

</details>

### ⑦ 응용: 강체 회전자와 분자의 회전 스펙트럼

#### 대수로 푸는 강체 회전자

결합 길이가 고정된 이원자 분자의 회전 에너지는 고전적으로 $L^2/2I$ ($I=\mu r_\mathrm e^2$) 이다. 연산자로 바꾸면 $\hat H=\hat L^2/2I$ 이고, ③에서 이미 $\hat L^2$ 의 고유값을 알고 있다.

$$
\begin{aligned}
E_J&=\frac{\hbar^2}{2I}J(J+1)=hc\tilde BJ(J+1)\\
\tilde B&=\frac{\hbar}{4\pi cI},\qquad g_J=2J+1
\end{aligned}
$$

물리화학 8에서 연관 르장드르 방정식을 풀어 얻은 결과를 미분방정식 없이 한 줄로 얻었다. 고유 함수가 구면 조화 함수라는 것은 ④가 말해 준다. 회전 스펙트럼의 선택 규칙 $\Delta J=\pm1$ 과 선 위치 $\tilde\nu=2\tilde B(J+1)$ 은 물리화학 10 '회전 분광학'에서 다루었다. 여기서는 강체 모형을 넘어서는 두 가지를 각운동량의 눈으로 유도한다.

#### 원심력 뒤틀림의 유도

실제 결합은 용수철(힘 상수 $k$)이다. 각운동량 $L$ 로 도는 분자의 에너지를 결합 길이 $r$ 의 함수로 쓰면

$$
E(r)=\frac{L^2}{2\mu r^2}+\frac12k(r-r_\mathrm e)^2
$$

이다. 회전이 결합을 늘이는 정도는 $dE/dr=0$, 곧 $k(r-r_\mathrm e)=L^2/\mu r^3$ 에서 $\delta r\approx L^2/k\mu r_\mathrm e^3$ 이다. 이때의 에너지를 $\delta r$ 의 2차까지 전개하면, 첫 항의 1차 감소분 $-L^2\delta r/\mu r_\mathrm e^3=-k\,\delta r^2$ 과 용수철 에너지 $\tfrac12k\,\delta r^2$ 이 합쳐져

$$
E\approx\frac{L^2}{2I}-\frac12k\,\delta r^2=\frac{L^2}{2I}-\frac{L^4}{2kI^2r_\mathrm e^2}
$$

이 된다. $\hat L^2$ 과 $\hat L^4=(\hat L^2)^2$ 은 같은 고유 상태를 가지므로 $L^2\to\hbar^2J(J+1)$, $L^4\to\hbar^4[J(J+1)]^2$ 으로 바꾼다. 파수로 쓰고 $k=\mu(2\pi c\tilde\nu)^2$ ($\tilde\nu$ 는 진동 파수)를 넣어 정리하면

$$
\frac{E_J}{hc}=\tilde BJ(J+1)-\tilde D\,[J(J+1)]^2,\qquad \tilde D=\frac{4\tilde B^3}{\tilde\nu^2}
$$

이다. 물리화학 10 '원심력 뒤틀림'에서 결과로 주었던 식이다.

<!-- 그림 요청: 원심력 뒤틀림의 유효 퍼텐셜. 가로축 r(pm) 80~105, 세로축 E(r) = L²/(2μr²) + ½k(r − r_e)² 를 HF 값(μ = 0.957 u, k = 966 N/m, r_e = 91.68 pm)으로 J = 0, 10, 20 (L² = J(J+1)ħ²) 에 대해 세 곡선. 각 곡선의 최솟값 위치를 점으로 표시: J = 0 은 91.68 pm, J = 10 은 약 92.7 pm, J = 20 은 약 95.3 pm. 세로축은 각 곡선의 최솟값 근처가 보이도록 J 별로 위아래로 띄워 그리고, "회전이 빠를수록 결합이 늘어난다" 라는 화살표를 단다. -->

회전선은 $\tilde\nu_{J\to J+1}=2\tilde B(J+1)-4\tilde D(J+1)^3$ 으로 높은 $J$ 에서 간격이 좁아진다. $\tilde D/\tilde B=4(\tilde B/\tilde\nu)^2$ 이 작은 것은 회전 준위 간격이 진동 준위 간격보다 훨씬 작기(회전이 느리기) 때문이다.

#### 예제 12 — HF 의 회전 스펙트럼과 뒤틀림

$\mathrm{^1H^{19}F}$ 의 $r_\mathrm e=91.68\ \mathrm{pm}$, 원자 질량 1.00783 u, 18.99840 u, 진동 파수 $\tilde\nu=4138\ \mathrm{cm^{-1}}$ 이다. (1) $\tilde B$ 를 구하시오. (2) $\tilde D$ 를 구하고 $J=4\to5$ 선을 강체 모형과 비교하시오. (3) 뒤틀림 보정이 강체 선 위치의 1 % 에 이르는 $J$ 는? (4) $J=10$ 에서 결합이 늘어나는 길이는?

**풀이** (1) $\mu=\dfrac{1.00783\times18.99840}{20.00623}=0.95706\ \mathrm u$, $I=0.95706\times1.6605\times10^{-27}\times(9.168\times10^{-11})^2=1.336\times10^{-47}\ \mathrm{kg\cdot m^2}$. $\tilde B=\dfrac{1.0546\times10^{-34}}{4\pi\times2.998\times10^{10}\times1.336\times10^{-47}}=20.96\ \mathrm{cm^{-1}}$.
(2) $\tilde D=4(20.96)^3/(4138)^2=2.15\times10^{-3}\ \mathrm{cm^{-1}}$. 강체: $2\tilde B\times5=209.6\ \mathrm{cm^{-1}}$, 보정 $4\tilde D\times125=1.07\ \mathrm{cm^{-1}}$, 따라서 $208.5\ \mathrm{cm^{-1}}$.
(3) $4\tilde D(J+1)^3=0.01\times2\tilde B(J+1)$ 에서 $(J+1)^2=0.005\tilde B/\tilde D=48.7$, $J+1\approx7$, 곧 $J\approx6$ 근처($6\to7$ 선)부터이다.
(4) $k=\mu(2\pi c\tilde\nu)^2=966\ \mathrm{N/m}$. $L^2=110\hbar^2$ 이므로 $\delta r=\dfrac{110\hbar^2}{k\mu r_\mathrm e^3}=1.0\times10^{-12}\ \mathrm m$, 약 1.0 pm (결합 길이의 약 1.1 %).

**의미** HF 는 가장 가벼운 수소 화합물 중 하나라 $\tilde B$ 가 커서 회전선이 원적외선(수십~수백 $\mathrm{cm^{-1}}$)에 놓이고 뒤틀림도 뚜렷하다. 차원 점검: $\tilde D$ 는 $\tilde B^3/\tilde\nu^2$ 으로 파수의 차원이다. 극한 점검: 결합이 단단할수록($\tilde\nu\to\infty$) $\tilde D\to0$, 강체로 돌아간다.

<!-- 그림 요청: HF 순수 회전 스펙트럼의 선 위치 비교 막대 그림. 가로축 파수 0~450 cm⁻¹. 위쪽 줄: 강체 회전자 선 ν̃ = 2B̃(J+1), B̃ = 20.956 cm⁻¹, J = 0~9 (41.9, 83.8, 125.7, 167.6, 209.6, 251.5, 293.4, 335.3, 377.2, 419.1 cm⁻¹), 회색 막대. 아래쪽 줄: 뒤틀림 포함 ν̃ = 2B̃(J+1) − 4D̃(J+1)³, D̃ = 0.00215 cm⁻¹ (41.9, 83.8, 125.5, 167.1, 208.5, 249.6, 290.4, 330.9, 370.9, 410.5 cm⁻¹), 파란 막대. 같은 J 끼리 점선으로 잇고 J = 9 에서 차이 8.6 cm⁻¹ 를 표시. 막대 높이는 모두 같게(세기는 다루지 않는다). -->

#### 대칭 팽이 분자

고전역학 7 '맛보기 ① 강체의 양자 회전자'에서 예고했듯, 두 주 관성 모멘트가 같은($I_1=I_2\equiv I_\perp$) 분자의 회전 에너지는 $\dfrac{\hat J^2}{2I_\perp}+\hat J_3^2\left(\dfrac{1}{2I_3}-\dfrac{1}{2I_\perp}\right)$ 이다. 여기서 $\hat J_3$ 은 **분자에 붙은 대칭축** 방향 성분이다. 몸체에 붙은 성분들도 각운동량 대수를 따르는데, 교환 관계의 부호만 반대가 된다($[\hat J_1,\hat J_2]=-i\hbar\hat J_3$ 과 그 순환). 부호가 바뀌어도 ③의 논리는 그대로여서 $\hat J_3$ 의 고유값은 $K\hbar$ ($\lvert K\rvert\le J$) 이고, $K$ 를 올리는 연산자가 $\hat J_1+i\hat J_2$ 가 아니라 $\hat J_1-i\hat J_2$ 로 바뀔 뿐이다. $\hat J_3=\hat{\mathbf J}\cdot\hat{\mathbf e}_3$ ($\hat{\mathbf e}_3$ 은 대칭축 방향의 벡터 연산자) 은 두 벡터 연산자의 스칼라곱이므로 공간 고정 성분 $\hat J_z$ 와 교환하고, $\hat J^2$ 은 $\hat J_z$, $\hat J_3$ 과 모두 교환한다. 그래서 $\lvert J,K,M\rangle$ ($\hbar K$ 는 몸체 축 성분, $\hbar M$ 은 공간 $z$ 성분)이 공통 고유 상태이고, ③의 논리로 $\lvert K\rvert\le J$, $\lvert M\rvert\le J$ 이다.

$$
\frac{E_{JK}}{hc}=\tilde BJ(J+1)+(\tilde A-\tilde B)K^2,\qquad \tilde A=\frac{\hbar}{4\pi cI_3}
$$

$K=0$ 준위는 $2J+1$ 겹, $K\ne0$ 준위는 $\pm K$ 가 같으므로 $2(2J+1)$ 겹 축퇴이다. 대칭축 둘레로 가벼운 원자들이 도는 CH₃F 같은 길쭉한 팽이(편장 대칭 팽이, prolate)는 $I_3<I_\perp$, 곧 $\tilde A>\tilde B$ 이다. 영구 쌍극자는 대칭축을 따르므로 빛은 $K$ 를 바꾸지 못하고($\Delta K=0$, $\Delta J=\pm1$), 강체 근사에서 선 위치는 이원자 분자처럼 $2\tilde B(J+1)$ 이다(물리화학 10).

#### 예제 13 — CH₃F 의 회전 준위

CH₃F 의 회전 상수는 약 $\tilde A=5.18\ \mathrm{cm^{-1}}$, $\tilde B=0.852\ \mathrm{cm^{-1}}$ 이다. (1) $J\le2$ 의 준위 에너지와 축퇴도를 표로 만드시오. (2) $J=1\to2$ 흡수선의 진동수를 GHz 로 구하시오(강체 근사).

**풀이** (1) $E/hc=0.852J(J+1)+4.33K^2$:

| $J$ | $K$ | $E/hc$ (cm⁻¹) | 축퇴도 |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 1 | 0 | 1.70 | 3 |
| 1 | 1 | 6.03 | 6 |
| 2 | 0 | 5.11 | 5 |
| 2 | 1 | 9.44 | 10 |
| 2 | 2 | 22.4 | 10 |

(2) $\Delta K=0$ 이므로 $K=0$, $1$ 모두 $\Delta E/hc=4\tilde B=3.41\ \mathrm{cm^{-1}}$, $\nu=3.41\times2.998\times10^{10}=1.02\times10^{11}\ \mathrm{Hz}\approx102\ \mathrm{GHz}$.

**의미** $J=2,K=0$ 준위가 $J=1,K=1$ 보다 낮다. 몸체 축 둘레 회전은 관성 모멘트가 작아 '비싸다.' 실제로는 원심력 뒤틀림에 $K$ 에 의존하는 항이 더해져 같은 $J$ 의 선이 $K$ 에 따라 조금씩 갈라지고, 이 갈라짐이 대칭 팽이 분광의 지문이 된다.

<!-- 그림 요청: CH₃F 대칭 팽이의 회전 준위 도식. 세로축 E/hc 0~30 cm⁻¹. 가로로 K = 0, 1, 2 세 기둥을 두고 각 기둥에 J ≥ K 인 준위를 가로선으로: K = 0 기둥 J = 0(0), 1(1.70), 2(5.11), 3(10.22); K = 1 기둥 J = 1(6.03), 2(9.44), 3(14.55); K = 2 기둥 J = 2(22.42), 3(27.54). 선 옆에 J 값과 축퇴도(K = 0: 2J+1, K ≠ 0: 2(2J+1)). 각 기둥 안에서 J → J+1 흡수를 세로 화살표로(ΔK = 0) 그리고 기둥 사이에는 '× ΔK ≠ 0 금지' 표시. -->

#### 핵스핀 통계 맛보기 — 두 핵을 맞바꾸면

동핵 이원자 분자($\mathrm H_2$, $\mathrm{^{14}N_2}$)에서 두 핵을 맞바꾸면 상대 위치 벡터가 $\mathbf r\to-\mathbf r$ 로 바뀐다. 회전 파동 함수 $Y_J^M$ 은 ④의 홀짝성에 따라 $(-1)^J$ 를 얻는다(바닥 전자 상태가 이 교환에서 부호를 바꾸지 않는 경우). 같은 입자 둘을 맞바꿀 때 전체 상태가 페르미온이면 부호를 바꾸고, 보손이면 그대로여야 한다는 원리(「동일 입자」)와 합치면, 회전 상태와 핵스핀 상태가 짝지어진다.

| 분자 | 핵 | 핵스핀 상태(대칭 : 반대칭) | 허용되는 짝 | 짝수 $J$ : 홀수 $J$ 무게 |
|---|---|---|---|---|
| $\mathrm H_2$ | 양성자(스핀 ½, 페르미온) | 3 : 1 | 홀수 $J$ ↔ 대칭(오르토), 짝수 $J$ ↔ 반대칭(파라) | 1 : 3 |
| $\mathrm{^{14}N_2}$ | 스핀 1, 보손 | 6 : 3 | 짝수 $J$ ↔ 대칭, 홀수 $J$ ↔ 반대칭 | 2 : 1 |

질소의 회전 라만 스펙트럼에서 선 세기가 하나 건너 2 : 1 로 번갈아 나타나는 것이 이 짝짓기의 직접 증거이다. 수소에서는 핵스핀 상태가 거의 바뀌지 않으므로 오르토수소($J$ 홀수)와 파라수소($J$ 짝수)가 오랫동안 따로 노는 두 기체처럼 행동한다(물리화학 11 '대칭수'의 참고 상자). 교환 대칭의 일반 원리와 핵스핀 상태의 개수 세기는 「스핀과 각운동량의 덧셈」, 「동일 입자」에서 다룬다.

<!-- 그림 요청: 동핵 이원자 분자에서 두 핵을 맞바꾸는 조작의 그림. 왼쪽: 핵 A(빨강)와 B(파랑)가 질량 중심 O 를 사이에 두고 놓이고 상대 위치 벡터 r(B에서 A로)이 극각 θ, 방위각 φ 를 가진다. 가운데 화살표 "A ↔ B". 오른쪽: 자리가 바뀌어 r → −r, 극각 π − θ, 방위각 φ + π 로 표시. 아래에 "Y_J^M(π − θ, φ + π) = (−1)^J Y_J^M(θ, φ)". -->

#### 예제 14 — 77 K 의 평형 수소

$\mathrm H_2$ 의 바닥 진동 상태 회전 상수는 약 $\tilde B=59.3\ \mathrm{cm^{-1}}$ 이다(물리화학 8 표의 60.9 cm⁻¹ 는 평형 결합 길이로 계산한 값이다. 영점 진동 때문에 $1/r^2$ 의 평균이 $1/r_\mathrm e^2$ 보다 작아 실제 회전 상수가 조금 작다). 오르토와 파라가 서로 바뀌어 평형에 이르렀다면 77 K 에서 파라수소의 분율은? ($hc/k_\mathrm B=1.4388\ \mathrm{cm\cdot K}$)

**풀이** $x=hc\tilde B/k_\mathrm BT=59.3\times1.4388/77=1.108$. 짝수 $J$ 와 홀수 $J$ 의 합을 $S_\text{짝}=\sum_{J\text{ 짝}}(2J+1)e^{-xJ(J+1)}$, $S_\text{홀}$ 로 쓰면 핵스핀 무게 1 : 3 을 넣어

$$
\text{파라 분율}=\frac{S_\text{짝}}{S_\text{짝}+3S_\text{홀}}
$$

짝수 합: $1+5e^{-6.65}+\dots=1+0.0065=1.0065$. 홀수 합: $3e^{-2.216}+7e^{-13.3}+\dots=0.327$. 분율 $=1.0065/(1.0065+0.982)=0.506$, 약 51 %.

**의미** 실온에서는 $3:1$ 무게만 남아 파라가 25 % 이지만(정상 수소), 77 K 에서는 절반, 20 K 에서는 99.8 % 가 파라이다. 냉각하면 오르토가 파라로 바뀌며 $J=1\to0$ 에너지를 내놓는데, 이 변환은 촉매 없이는 매우 느리다. STEP 6 사례 1이 이 사실이 액체 수소 저장에서 왜 중요한지 보여 준다.

#### ✔ 바로 확인

1. 강체 회전자에서 $J=3$ 준위의 에너지($hc\tilde B$ 단위)와 축퇴도는?
2. (O/X) 원심력 뒤틀림 상수 $\tilde D$ 는 진동 파수가 클수록 크다.
3. 대칭 팽이에서 $J=2$, $K=1$ 준위의 축퇴도는?
4. 빈칸: $\mathrm{^{14}N_2}$ 회전 라만 선 세기는 짝수 $J$ : 홀수 $J$ = (    ) 로 번갈아 나타난다.

<details>
<summary>정답</summary>

1. 12, 7겹
2. X — $\tilde D=4\tilde B^3/\tilde\nu^2$ 로 진동 파수의 제곱에 반비례한다.
3. 10 — $2(2J+1)$.
4. 2 : 1

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| $m=l$ 이면 각운동량 벡터가 $z$ 축을 정확히 가리킨다 | 그러면 $L_x=L_y=0$ 이 동시에 정해져 $[\hat L_x,\hat L_y]=i\hbar\hat L_z$ 와 모순된다 | $\lvert\mathbf L\rvert=\sqrt{l(l+1)}\hbar>l\hbar$ 이므로 원뿔 반각 $\tan\theta=1/\sqrt l$ 만큼 늘 기울어 있다 |
| 반정수 각운동량은 교환 관계가 금지한다 | 교환 관계만으로 구한 스펙트럼은 $j=0,\tfrac12,1,\dots$ 이다 | 반정수를 막는 것은 궤도 파동 함수가 공간의 한 값·매끄러운 함수여야 한다는 추가 조건이다 |
| $\hat L^2$ 과 $\hat L_x$, $\hat L^2$ 과 $\hat L_z$ 가 모두 교환하므로 세 양을 함께 정할 수 있다 | 교환 관계는 이행적이지 않다. $[\hat L_x,\hat L_z]\ne0$ | 공통 고유 상태는 $\hat L^2$ 과 **한** 성분뿐이다 |
| $\hat L_\pm$ 는 $L_x\pm iL_y$ 라는 측정값을 준다 | $\hat L_\pm$ 는 에르미트가 아니어서 관측량이 아니다 | $m$ 을 한 칸 바꾸는 연산자이며, 행렬 원소를 계산하는 도구이다 |
| $2\pi$ 회전은 아무것도 바꾸지 않는다 | 회전 연산자 $e^{-2\pi i\hat J_z/\hbar}=(-1)^{2j}$ | 반정수 $j$ 는 부호가 바뀌고 간섭 실험에서 드러난다. $4\pi$ 에서 돌아온다 |
| $\lvert j,m\rangle$ 에서 $\langle J_x\rangle=0$ 이므로 $J_x$ 를 재면 0이 나온다 | 기댓값과 측정값을 혼동했다 | 측정값은 $\hbar m'$ ($m'=-j,\dots,j$) 중 하나이고 그 평균이 0이다. $\langle J_x^2\rangle\ne0$ |
| 회전시키면 $l$ 이 다른 오비탈과도 섞인다 | 회전 연산자는 $\hat J^2$ 과 교환한다 | 회전은 같은 $l$ 안의 $m$ 만 섞는다($d^l$ 행렬) |
| 구면 조화 함수의 부호($\mp$)는 임의의 관례라 계산에 아무 영향이 없다 | 개별 함수의 모양은 같지만 사다리 계수의 부호와 실수 조합이 위상 규약에 묶여 있다 | 콘던–쇼틀리 규약을 한 계산 안에서 일관되게 써야 행렬 원소와 실수 오비탈의 부호가 맞는다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 각운동량 대수가 대학원 양자역학과 군론에서 어떻게 일반화되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 대학원 과목·분야 | 이어지는 내용 |
|---|---|
| 고급 양자역학 | 위그너 회전 행렬 $D^j_{m'm}(\alpha,\beta,\gamma)$, 텐서 연산자와 위그너–에카르트 정리, 각운동량 재결합(6-j 기호) |
| 군론과 물리 | 회전군 SO(3) 와 그 이중 덮개 SU(2), 리 대수와 표현, 반정수 표현의 기하학적 뜻 |
| 원자·분자 물리 | 비대칭 팽이의 회전 해밀토니안 대각화, 분자의 회전–진동 결합, 레이저 정렬과 회전 파동 묶음 |
| 핵·입자 물리 | 아이소스핀(같은 대수를 따르는 내부 대칭), 쿼크 모형의 SU(3) |
| 양자 정보 | 스핀 $j$ 계의 집단 상태, 압착 스핀 상태와 원자 시계의 정밀도 |

### 맛보기 ① 슈윙거의 두 진동자 모형

양자역학 4의 진동자 둘($\hat a_1$, $\hat a_2$)로 각운동량을 만들 수 있다.

$$
\begin{aligned}
\hat J_+&=\hbar\hat a_1^\dagger\hat a_2,\qquad \hat J_-=\hbar\hat a_2^\dagger\hat a_1\\
\hat J_z&=\frac{\hbar}{2}\left(\hat a_1^\dagger\hat a_1-\hat a_2^\dagger\hat a_2\right)
\end{aligned}
$$

$[\hat a_i,\hat a_j^\dagger]=\delta_{ij}$ 만으로 이 셋이 각운동량 교환 관계를 만족함을 확인할 수 있다. 진동 양자가 모두 $n_1+n_2=N$ 개이면 $j=N/2$, $m=(n_1-n_2)/2$ 이다. 양자를 한쪽 진동자에서 다른 쪽으로 하나 옮기는 것이 사다리이고, $N$ 이 홀수이면 반정수 $j$ 가 저절로 나온다. 두 진동자의 물리적 정체가 무엇이든(빛의 두 편광, 이중 우물의 두 자리에 있는 보스 원자) 그 계는 각운동량처럼 행동한다. 그래서 편광 광학과 보스–아인슈타인 응축의 간섭계가 '스핀'의 언어로 기술된다. 2차원 등방 진동자의 축퇴 준위가 $\hat L_z$ 의 고유값 $N,N-2,\dots,-N$ 으로 갈리는 것(문제 16)도 같은 구조이다.

### 맛보기 ② 위그너–에카르트 정리 — 기하와 동역학을 가르기

벡터 연산자 $\hat{\mathbf V}$ (예: 쌍극자 $e\hat{\mathbf r}$) 의 행렬 원소 $\langle j',m'\vert\hat V_q\vert j,m\rangle$ 은 $m$, $m'$, $q$ 에 의존하는 부분과 그렇지 않은 부분의 곱으로 갈라진다. 앞부분은 순수하게 회전의 기하학(각운동량 덧셈의 계수)이고, 뒷부분은 계의 동역학(지름 적분 등)을 담은 숫자 하나이다. 이 정리 덕분에 원자 스펙트럼의 모든 제이만 성분의 상대 세기를, 지름 함수를 몰라도 미리 계산할 수 있다. 선택 규칙 $\lvert\Delta j\rvert\le1$, $\Delta m=0,\pm1$ 도 여기서 한꺼번에 나온다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 교환 관계 | $[\hat J_i,\hat J_j]=i\hbar\epsilon_{ijk}\hat J_k$, 회전의 2차 전개로 본 기원 | 리 대수와 그 표현론, SU(2)·SO(3) |
| 회전 | 한 축 둘레 회전, $d^1(\beta)$ | 오일러 각의 $D^j(\alpha,\beta,\gamma)$, 직교성과 덧셈 정리 |
| 행렬 원소 | 사다리 계수로 직접 계산 | 위그너–에카르트 정리, 텐서 연산자 |
| 분자 회전 | 강체 회전자, 원심력 뒤틀림, 대칭 팽이 | 비대칭 팽이, 회전–진동 상호작용, 초미세 구조 |
| 반정수 | $2\pi$ 회전의 부호, 스핀의 예고 | 스피너 기하, 디랙 방정식의 스핀 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 액체 수소 저장과 오르토·파라 변환

- **원리** 동핵 분자의 회전 상태와 핵스핀 상태가 짝지어져 오르토($J$ 홀수)와 파라($J$ 짝수)가 생긴다(⑦, 예제 14).
- **어디에 쓰이나** 실온의 수소는 오르토가 75 % 이다. 이것을 그대로 액화하면 탱크 속에서 오르토가 천천히 파라로 바뀌며 $J=1\to0$ 에너지(몰당 약 1.4 kJ)를 내놓는다. 정상 수소 몰당 약 1.06 kJ 로 수소의 증발열(약 0.90 kJ/mol)보다 크므로, 액체가 저절로 끓어 없어진다(문제 13). 그래서 수소 액화 공정은 산화 철 같은 상자성 촉매로 변환을 미리 끝낸 파라수소를 저장한다. 수소 에너지 운반의 효율을 좌우하는 문제가 각운동량의 홀짝성에서 나온다.

### 사례 2. 레이저로 정렬한 분자와 회전 되살아남

- **원리** 강체 회전자의 준위 $E_J=hc\tilde BJ(J+1)$ 에서 $J(J+1)$ 이 늘 짝수이므로 모든 위상 $e^{-iE_Jt/\hbar}$ 가 $t=1/2c\tilde B$ 마다 함께 처음으로 돌아온다(문제 17).
- **어디에 쓰이나** 짧고 센 레이저 펄스로 기체 분자들을 한 방향으로 순간 정렬시키면, 정렬은 곧 흩어졌다가 정확히 이 주기마다 되살아난다. 질소는 약 8.4 ps 이다. 이 '회전 되살아남'은 분자 축이 정렬된 순간에 분자를 이온화하거나 높은 차수 조화파를 만들어 분자 오비탈의 모양을 찍는 실험, 기체 속 빛의 펄스 압축에 쓰인다.

### 사례 3. 마이크로파 회전 분광과 성간 분자

- **원리** 회전 상수가 관성 모멘트, 곧 분자 구조를 정한다(⑦, 예제 12·13). 원심력 뒤틀림과 대칭 팽이의 $K$ 구조까지 맞추면 선 위치를 백만분의 일 이상 정밀하게 예측할 수 있다.
- **어디에 쓰이나** 실험실에서 측정한 회전 선 목록을 전파 망원경 스펙트럼과 대조해 성간 구름에서 200종이 넘는 분자를 확인했다. 같은 정밀도가 기체 혼합물의 비파괴 분석, 대기 미량 기체 원격 측정, 키랄 분자의 거울상 구별(거울상 분자는 회전 상수가 같으므로 세 마이크로파 장을 섞어 신호의 위상으로 구별한다)에 쓰인다.

### 사례 4. 큐디트와 원자 시계의 각운동량 상태

- **원리** $2j+1$ 개 준위를 가진 각운동량 계는 사다리 연산자와 회전으로 조작된다(⑤, ⑥).
- **어디에 쓰이나** 원자의 큰 $j$ 준위나 분자 회전 준위를 2준위보다 많은 정보 단위(큐디트)로 쓰려는 연구가 진행 중이다. 원자 시계에서는 많은 원자의 각운동량을 합친 집단 상태를 회전 연산자로 기울이고 재는데, 그 측정 잡음의 하한이 ③의 불확정성 관계 $\sigma_{J_x}\sigma_{J_y}\ge\tfrac{\hbar}{2}\lvert\langle J_z\rangle\rvert$ 이다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 원자·분자 물리 연구원 | 분자 회전 제어, 정밀 분광, 원자 시계 | 물리학과, 화학과 |
| 전파 천문학자 | 분자 회전선 관측과 성간 화학 | 천문학과, 물리학과 |
| 수소 에너지 공정 엔지니어 | 액화·저장 공정, 오르토·파라 변환 촉매 | 화학공학과, 기계공학과 |
| 양자 정보 연구원 | 원자·분자 준위를 이용한 큐비트·큐디트 제어 | 물리학과, 전자공학과 |
| 계산 분광학자 | 회전·진동 해밀토니안 대각화와 스펙트럼 예측 | 화학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 사다리 계수로 각운동량 행렬 만들고 회전시켜 보기

**목표** 임의의 $j$ 에서 각운동량 행렬을 사다리 공식만으로 만들고, 교환 관계·고유값·회전 행렬을 수치로 확인한다.

**준비물** python(numpy, scipy) 또는 행렬 계산이 되는 스프레드시트

**과정**
1. 함수 `J(j)` 를 만든다. 기저 $m=j,j-1,\dots,-j$ 에서 $\hat J_z$ 는 대각 행렬, $\hat J_+$ 는 $(m+1,m)$ 원소에 $\sqrt{j(j+1)-m(m+1)}$ 을 넣는다($\hbar=1$). $\hat J_x=(\hat J_++\hat J_+^\dagger)/2$, $\hat J_y=(\hat J_+-\hat J_+^\dagger)/2i$.
2. $j=\tfrac12,1,\tfrac32,2,\tfrac52$ 에서 `Jx@Jy - Jy@Jx - 1j*Jz` 와 `Jx@Jx+Jy@Jy+Jz@Jz - j(j+1)I` 의 최대 원소가 0(반올림 오차 수준)인지 확인한다.
3. `numpy.linalg.eigvalsh(Jx)` 로 $\hat J_x$ 의 고유값이 $-j,\dots,j$ 인지 확인한다.
4. `scipy.linalg.expm(-1j*b*Jy)` 로 $j=1$ 의 $d^1(\beta)$ 를 구해 ⑥의 식과 비교한다. $\beta=2\pi$ 일 때 $j=\tfrac12$ 와 $j=1$ 의 결과를 비교한다.
5. 처음 상태 $\lvert j,j\rangle$ 을 $\beta$ 만큼 돌린 뒤 각 $m$ 의 확률을 막대그래프로 그린다. $j=10$ 에서 $\beta=60°$ 로 돌린 분포의 평균과 폭을 구한다.

**결과 기록**

| $j$ | 교환 관계 오차 | $\hat J^2$ 오차 | $\hat J_x$ 고유값 | $e^{-2\pi i\hat J_z}$ 의 대각 원소 |
|---|---|---|---|---|
| ½ | | | | |
| 1 | | | | |
| 3/2 | | | | |
| 2 | | | | |

**생각해 보기**
1. 과정 5에서 $m$ 분포의 평균이 $j\cos\beta$ 인지 확인하고, 폭이 $\sqrt{j/2}\,\sin\beta$ 에 가까운지 보자. 큰 $j$ 에서 상대 폭이 줄어드는 것을 고전 극한과 연결해 보자.
2. 사다리 계수의 부호를 하나만 음수로 바꾸면 교환 관계가 깨지는가? 위상 규약의 뜻을 토의해 보자.

### 활동 B. (자료 분석) 회전선으로 회전 상수·뒤틀림 상수·진동 파수 구하기

**목표** 원적외선 회전선 위치를 $\tilde\nu/(J+1)=2\tilde B-4\tilde D(J+1)^2$ 으로 직선 맞춤해 $\tilde B$, $\tilde D$ 를 얻고, ⑦의 관계 $\tilde D=4\tilde B^3/\tilde\nu^2$ 로 진동 파수를 어림한다.

**준비물** 스프레드시트(직선 맞춤 기능)

**자료** HF 의 $J\to J+1$ 회전선(표준 상수 $\tilde B=20.956\ \mathrm{cm^{-1}}$, $\tilde D=0.00215\ \mathrm{cm^{-1}}$ 로 계산하고 소수 둘째 자리까지 반올림한 **모의 자료**. $20.956\ \mathrm{cm^{-1}}$ 는 평형 결합 길이의 값이고, 바닥 진동 상태의 실측 선은 예제 14의 수소처럼 조금 작은 $\tilde B_0\approx20.56\ \mathrm{cm^{-1}}$ 에 해당하는 위치에 나타난다)

| $J$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $\tilde\nu$ (cm⁻¹) | 41.90 | 83.76 | 125.50 | 167.10 | 208.49 | 249.61 | 290.43 | 330.89 |

**과정**
1. 각 선에 대해 $y=\tilde\nu/(J+1)$, $x=(J+1)^2$ 을 계산한다.
2. $y$–$x$ 그래프를 그리고 직선 맞춤으로 절편 $2\tilde B$, 기울기 $-4\tilde D$ 를 읽는다.
3. $\tilde\nu_\text{진동}=\sqrt{4\tilde B^3/\tilde D}$ 를 구해 실제 값(약 4138 cm⁻¹)과 비교한다.
4. 강체 모형만으로 맞춤하면($\tilde D=0$) 잔차가 $J$ 에 따라 어떤 모양을 보이는지 그린다.

**생각해 보기**
1. 진동 파수 어림이 몇 % 맞는가? 선 위치를 0.01 cm⁻¹ 까지만 알 때 $\tilde D$ 의 상대 불확도가 어떻게 $\tilde\nu$ 어림에 전해지는지(오차 전파, 수학 도구 7) 생각해 보자.
2. 실제 분광 자료에는 $\tilde H[J(J+1)]^3$ 항도 있다. 이 항이 중요해지는 $J$ 를 어림해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음 교환자를 구하시오. (1) $[\hat L_z,\hat x\hat y]$ (2) $[\hat L_x,\hat p_y]$ (3) $[\hat L_z,\hat r^2]$

<details>
<summary>정답 및 해설</summary>

**정답** (1) $i\hbar(\hat y^2-\hat x^2)$ (2) $i\hbar\hat p_z$ (3) 0

(1) $[\hat L_z,\hat x]\hat y+\hat x[\hat L_z,\hat y]=i\hbar\hat y^2-i\hbar\hat x^2$. $xy$ 는 $z$ 축 둘레 회전에서 $x^2-y^2$ 과 섞인다($\mathrm d_{xy}$ 와 $\mathrm d_{x^2-y^2}$ 이 같은 $\lvert m\rvert=2$ 의 실수 조합인 까닭).
(2) $[\hat L_i,\hat p_l]=i\hbar\epsilon_{ilj}\hat p_j$ 에서 $\epsilon_{xyz}=1$.
(3) $\hat r^2$ 은 스칼라 연산자이다.

</details>

**2.** 각 부분이 $\psi\propto(x+y+2z)/r$ 인 상태에서 (1) $L^2$ 측정값, (2) $L_z$ 측정의 확률 분포, (3) $\langle L_z\rangle$ 를 구하시오. (예제 8의 $x/r$, $y/r$ 전개와 $z/r=\sqrt{4\pi/3}\,Y_1^0$ 을 쓴다.)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $2\hbar^2$ (2) $m=1,0,-1$: $\tfrac16,\ \tfrac23,\ \tfrac16$ (3) 0

$x+y+2z\propto\sqrt{2\pi/3}\,[(-1+i)Y_1^1+(1+i)Y_1^{-1}]+2\sqrt{4\pi/3}\,Y_1^0$. 계수 제곱은 $\tfrac{4\pi}{3}$, $\tfrac{4\pi}{3}$, $\tfrac{16\pi}{3}$ 이고 합이 $8\pi$ 이다. 실수 함수이므로 $m$ 과 $-m$ 의 확률이 같아 $\langle L_z\rangle=0$ 이다. 실수 파동 함수는 어느 방향으로도 '돌지' 않는다.

</details>

**3.** $j=\tfrac52$ 인 각운동량에 대하여 (1) 가능한 $m$ 값과 그 개수, (2) 벡터의 크기($\hbar$ 단위), (3) 가장 정렬된 상태에서 벡터가 $z$ 축과 이루는 각을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\pm\tfrac52,\pm\tfrac32,\pm\tfrac12$, 6개 (2) $\sqrt{35}/2\approx2.96$ (3) 약 $32.3°$

(2) $\sqrt{j(j+1)}=\sqrt{35/4}$. (3) $\tan\theta=1/\sqrt j=1/\sqrt{2.5}$, $\theta=32.3°$. $m=0$ 이 없으므로 $xy$ 평면에 누운 원뿔은 없다.

</details>

**4.** $j=1$ 의 $\hat J_x$ 행렬로 $\lvert1,0\rangle$ 에서 $\langle J_x^2\rangle$ 을 계산하고 ③의 공식과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\hbar^2$

$\hat J_x(0,1,0)^T=\tfrac{\hbar}{\sqrt2}(1,0,1)^T$ 이므로 $\langle J_x^2\rangle=\lVert\hat J_x\lvert1,0\rangle\rVert^2=\tfrac{\hbar^2}{2}(1+1)=\hbar^2$. 공식 $\tfrac12[j(j+1)-m^2]\hbar^2=\tfrac12\cdot2\hbar^2$ 과 같다.

</details>

**5.** 어떤 선형 분자의 순수 회전 스펙트럼에서 $J=5\to6$ 선이 $132.0\ \mathrm{cm^{-1}}$ 에 나타났다(강체 근사). (1) $\tilde B$ 를 구하시오. (2) $J=0\to1$ 선의 위치와, $J=2$ 준위의 에너지($\mathrm{cm^{-1}}$)를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $11.0\ \mathrm{cm^{-1}}$ (2) $22.0\ \mathrm{cm^{-1}}$, $66.0\ \mathrm{cm^{-1}}$

(1) $2\tilde B(J+1)=12\tilde B=132.0$. (2) $2\tilde B=22.0$, $E_2/hc=\tilde B\cdot2\cdot3=66.0$.

</details>

### 응용

**6.** $Y_1^0=\sqrt{3/4\pi}\cos\theta$ 에 $\hat L_+$ 를 작용시켜 $Y_1^1$ 을 구하고, 물리화학 8의 표와 부호까지 같은지 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $Y_1^1=-\sqrt{3/8\pi}\,\sin\theta\,e^{i\phi}$ (같다)

$\hat L_+Y_1^0=\hbar e^{i\phi}\partial_\theta(\sqrt{3/4\pi}\cos\theta)=-\hbar\sqrt{3/4\pi}\sin\theta\,e^{i\phi}$. 사다리 계수 $\hbar\sqrt{1\cdot2-0}=\sqrt2\hbar$ 로 나누면 $-\sqrt{3/8\pi}\sin\theta\,e^{i\phi}$. 음의 부호는 사다리 계수를 양수로 잡은 콘던–쇼틀리 규약의 결과이다.

</details>

**7.** $j=1$ 상태 $\lvert\psi\rangle=\tfrac{1}{\sqrt2}(\lvert1,1\rangle+\lvert1,-1\rangle)$ 에서 (1) $\langle\mathbf J\rangle$, (2) $\langle J_x^2\rangle$, $\langle J_y^2\rangle$, $\langle J_z^2\rangle$ 를 구하시오. (3) 이 상태는 어느 성분의 고유 상태인가? ⑥의 직교–구면 기저 대응으로 해석하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0 (2) $\hbar^2$, $0$, $\hbar^2$ (3) $\hat J_y$ 의 고유값 0 상태

(1) 두 성분의 $m$ 이 2 차이 나므로 $\hat J_\pm$ 의 기댓값이 0, $\langle J_z\rangle=\tfrac12(\hbar-\hbar)=0$.
(2) $\hat J_x\lvert\psi\rangle=\tfrac{\hbar}{\sqrt2}\cdot\tfrac{1}{\sqrt2}(2\lvert1,0\rangle)=\hbar\lvert1,0\rangle$ 이므로 $\langle J_x^2\rangle=\hbar^2$. $\hat J_y\lvert\psi\rangle=\tfrac{\hbar}{\sqrt2 i}\cdot\tfrac{1}{\sqrt2}(-\lvert1,0\rangle+\lvert1,0\rangle)=0$. $\langle J_z^2\rangle=\hbar^2$. 합 $2\hbar^2$ 이 맞는다.
(3) $\hat J_y\lvert\psi\rangle=0$. 대응 $\lvert1,\pm1\rangle\leftrightarrow\mp(\hat{\mathbf x}\pm i\hat{\mathbf y})/\sqrt2$ 에서 $\lvert\psi\rangle\leftrightarrow-i\hat{\mathbf y}$, 곧 $\mathrm p_y$ 오비탈이다. $y$ 축을 향한 아령은 $y$ 축 둘레로 돌려도 그대로이므로 $L_y=0$ 이다.

</details>

**8.** $j=1$ 의 $d^1(\beta)$ 를 써서 (1) $\lvert1,1\rangle$ 을 $y$ 축 둘레로 $180°$ 돌린 상태, (2) $\lvert1,0\rangle$ 을 같은 회전으로 돌린 상태를 구하시오. (3) 결과를 $\mathrm p$ 오비탈의 모양으로 해석하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\lvert1,-1\rangle$ (2) $-\lvert1,0\rangle$ (3) 서술

$\beta=\pi$ 에서 $\cos\beta=-1$, $\sin\beta=0$ 이므로 $d^1(\pi)$ 는 반대각 원소가 $1,-1,1$ 인 행렬이다. (1) 첫 열 $(0,0,1)$. (2) 가운데 열 $(0,-1,0)$.
(3) $z$ 축을 $y$ 축 둘레로 뒤집으면 $-z$ 가 된다. $\mathrm p_z$ 아령의 $+$ 엽이 아래로 가므로 $-\mathrm p_z$ 이다. $\lvert1,1\rangle$ 은 $z$ 축 둘레로 도는 상태인데, 회전축을 뒤집으면 반대로 도는 $\lvert1,-1\rangle$ 이 된다.

</details>

**9.** 어떤 이원자 분자의 회전선이 $J=0\to1$ 에서 $15.023\ \mathrm{cm^{-1}}$, $J=9\to10$ 에서 $146.826\ \mathrm{cm^{-1}}$ 에 관측되었다. (1) $\tilde B$ 와 $\tilde D$ 를 구하시오. (2) 진동 파수를 어림하시오. (3) 강체 모형으로 $J=9\to10$ 선을 예측하면 얼마나 어긋나는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tilde B=7.513\ \mathrm{cm^{-1}}$, $\tilde D=8.6\times10^{-4}\ \mathrm{cm^{-1}}$ (2) 약 $1.40\times10^3\ \mathrm{cm^{-1}}$ (3) 약 $3.4\ \mathrm{cm^{-1}}$ 높게

(1) $2\tilde B-4\tilde D=15.023$, $20\tilde B-4000\tilde D=146.826$. 첫 식에 10을 곱해 빼면 $3960\tilde D=3.404$, $\tilde D=8.60\times10^{-4}$, $\tilde B=7.513$.
(2) $\tilde\nu=\sqrt{4\tilde B^3/\tilde D}=\sqrt{4\times424.1/8.60\times10^{-4}}\approx1.40\times10^3\ \mathrm{cm^{-1}}$. (LiH 의 값에 가깝다. 실측 약 $1406\ \mathrm{cm^{-1}}$.)
(3) 강체 $20\tilde B=150.26$, 실제와 $3.44\ \mathrm{cm^{-1}}$ 차이($4000\tilde D$).
점검: $\tilde D/\tilde B\approx10^{-4}$ 로 $4(\tilde B/\tilde\nu)^2$ 과 같은 크기이다.

</details>

### 융합·서술형

**10. [무기화학 연계]** 자유 원자의 d 오비탈($l=2$)은 5겹 축퇴이다. 이 원자를 여섯 리간드가 $\pm x,\pm y,\pm z$ 에 놓인 정팔면체 배위 환경에 두면 축퇴가 3겹과 2겹으로 갈린다(결정장 갈라짐). (1) 자유 원자의 5겹 축퇴를 회전 대칭과 사다리 연산자로 설명하시오. (2) 팔면체 환경에서 $\hat L_x$, $\hat L_y$, $\hat L_z$ 가 해밀토니안과 교환하는가? 축퇴가 갈리는 까닭을 서술하시오. (3) 그런데도 5개가 모두 갈리지 않고 3+2 로 남는 까닭을 정성적으로 설명하시오.

<!-- 그림 요청: 정팔면체 배위 환경. 중심 금속 원자와 x, y, z 축 위 ±방향에 리간드 6개(같은 거리)를 공 모형으로 그리고 좌표축 이름만 단다. 오비탈과 에너지 준위는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**예시 답안** (1) 자유 원자의 퍼텐셜은 모든 회전에 불변이므로 $[\hat H,\hat L_i]=0$ 이고, $\hat L_\pm$ 가 에너지를 바꾸지 않고 $m=-2,\dots,2$ 다섯 상태를 잇는다. 그래서 다섯 상태가 같은 에너지이다.
(2) 리간드 배치는 임의의 각 회전에 불변이 아니다(예: $z$ 축 둘레 $45°$ 회전은 $\pm x,\pm y$ 리간드를 축 사이로 옮긴다). 따라서 $\hat L_i$ 가 해밀토니안과 교환하지 않고, $\hat L_\pm$ 로 이어지던 상태들이 더는 같은 에너지일 필요가 없다. 리간드를 향하는 오비탈($\mathrm d_{z^2}$, $\mathrm d_{x^2-y^2}$)과 축 사이를 향하는 오비탈($\mathrm d_{xy},\mathrm d_{yz},\mathrm d_{zx}$)의 전자–리간드 반발이 다르다.
(3) 팔면체는 $90°$ 회전과 대각선 둘레 $120°$ 회전 같은 유한한 회전에는 여전히 불변이다. $120°$ 회전은 $x\to y\to z\to x$ 로 돌려 $\mathrm d_{xy},\mathrm d_{yz},\mathrm d_{zx}$ 를 서로 바꾸므로 셋은 같은 에너지이고, $\mathrm d_{z^2}$ 과 $\mathrm d_{x^2-y^2}$ 도 이런 회전으로 서로 섞여 짝을 이룬다. 남은 대칭이 남은 축퇴를 정한다(「분자 대칭과 군론」의 기약 표현).

**채점 포인트** ① 연속 회전 대칭 → $\hat L_\pm$ 로 이어진 같은 에너지 ② 팔면체는 연속 회전 대칭을 깨므로 교환하지 않음 ③ 유한 회전 대칭이 3+2 축퇴를 남김

</details>

**11. [고전역학 연계]** 지구의 공전 각운동량은 약 $2.66\times10^{40}\ \mathrm{J\cdot s}$ 이다. (1) 이것을 각운동량 양자수 $l$ 로 나타내고 가장 정렬된 상태의 원뿔 반각을 구하시오. (2) 이웃한 $l$ 준위 사이의 에너지 간격 $\Delta E\approx\hbar^2(2l)/2I$ 가 회전 에너지 $L^2/2I$ 의 몇 분의 일인지 어림하고, 지구 궤도에서 각운동량의 양자화가 관측되지 않는 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $l\approx2.5\times10^{74}$, 약 $6\times10^{-38}\ \mathrm{rad}$ (2) 약 $2/l\approx8\times10^{-75}$

(1) $l\approx L/\hbar=2.66\times10^{40}/1.055\times10^{-34}=2.5\times10^{74}$. $\theta\approx1/\sqrt l=6.3\times10^{-38}\ \mathrm{rad}$.
(2) **예시 답안** $\Delta E/E\approx(2l\hbar^2)/(l^2\hbar^2)=2/l\approx10^{-74}$. 준위가 이렇게 촘촘하면 어떤 측정도 계단을 가릴 수 없고, 원뿔 반각은 어떤 방향 측정의 정밀도보다도 작다. 따라서 큰 $l$ 극한에서 양자 각운동량은 연속적이고 방향이 정해진 고전 각운동량과 구별되지 않는다(대응 원리).

**채점 포인트** ① $l$ 의 크기 계산 ② $1/\sqrt l$ 로 방향 불확정성 ③ 상대 준위 간격 $\sim1/l$ 로 연속성 설명

</details>

### 실력 다지기

**12.** $j=\tfrac32$ 에서 (1) $\hat J_+$ 의 $4\times4$ 행렬을 쓰고, (2) $\langle\tfrac32,\tfrac12\vert\hat J_x^2\vert\tfrac32,\tfrac12\rangle$ 를 행렬로 계산해 ③의 공식과 비교하시오. (3) $\hat J_x$ 의 고유값은 무엇이어야 하는가? 근거를 대시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 대각선 위 원소 $\sqrt3,\,2,\,\sqrt3$ ($\hbar$ 단위) (2) $\tfrac74\hbar^2$ (3) $\pm\tfrac32\hbar,\ \pm\tfrac12\hbar$

(1) 기저 $m=\tfrac32,\tfrac12,-\tfrac12,-\tfrac32$ 에서 $(1,2)=\sqrt3$, $(2,3)=2$, $(3,4)=\sqrt3$ (예제 4).
(2) $\hat J_x\lvert\tfrac12\rangle=\tfrac12(\hat J_++\hat J_-)\lvert\tfrac12\rangle=\tfrac{\hbar}{2}(\sqrt3\lvert\tfrac32\rangle+2\lvert-\tfrac12\rangle)$. 노름 제곱 $\tfrac{\hbar^2}{4}(3+4)=\tfrac74\hbar^2$. 공식: $\tfrac12(\tfrac{15}{4}-\tfrac14)\hbar^2=\tfrac74\hbar^2$.
(3) $\hat J_x$ 는 $\hat J_z$ 를 $y$ 축 둘레로 $90°$ 돌린 것($\hat J_x=\hat U\hat J_z\hat U^\dagger$, $\hat U=e^{-i\pi\hat J_y/2\hbar}$)이므로 유니터리 변환으로 이어져 고유값이 같다. 수치 대각화로도 확인된다.

</details>

**13. [자료 해석]** 액체 수소(20 K)의 증발열은 약 $0.90\ \mathrm{kJ/mol}$ 이다. $\mathrm H_2$ 의 $J=1$ 준위는 $J=0$ 보다 약 $118.6\ \mathrm{cm^{-1}}$ 위에 있다($1\ \mathrm{cm^{-1}}=11.96\ \mathrm{J/mol}$). (1) 오르토수소 1 mol 이 파라로 바뀔 때 내는 열을 구하시오. (2) 실온에서 액화한 정상 수소가 20 K 에서 평형에 이를 때 내는 열을 구하고 증발열과 비교하시오. (3) 이 결과가 저장 공정에 주는 시사점을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 1.42 kJ (2) 약 1.06 kJ/mol, 증발열보다 크다 (3) 서술

(1) $118.6\times11.96=1.42\times10^3\ \mathrm J$.
(2) 정상 수소는 오르토 75 %, 20 K 평형은 파라 99.8 %(예제 14의 방법)이므로 거의 모든 오르토가 바뀐다. $0.75\times1.42=1.06\ \mathrm{kJ/mol}$ 로 증발열 0.90 kJ/mol 보다 크다.
(3) 변환 열만으로 저장한 액체를 모두 증발시킬 수 있으므로, 액화 과정에서 촉매로 오르토–파라 변환을 끝낸 뒤 저장해야 한다. 변환은 핵스핀을 뒤집어야 해서 촉매 없이는 며칠에 걸쳐 천천히 일어나기 때문에 '나중에' 문제가 된다.

</details>

**14.** 예제 5의 상태 $\tfrac{1}{\sqrt2}(\lvert1,1\rangle+\lvert1,0\rangle)$ 은 $\lvert1,1\rangle$ 또는 $\lvert1,0\rangle$ 을 어떤 축 둘레로 돌려서 만들 수 없음을 보이시오. (힌트: 회전 $\hat U$ 에서 $\langle\mathbf J\rangle$ 는 고전 벡터처럼 돌므로 그 길이 $\lvert\langle\mathbf J\rangle\rvert$ 는 변하지 않는다.)

<details>
<summary>정답 및 해설</summary>

**정답** $\lvert\langle\mathbf J\rangle\rvert$ 가 $\hbar$ 도 0도 아니므로 불가능하다.

벡터 연산자는 $\hat U^\dagger\hat J_i\hat U=R_{ij}\hat J_j$ 로 바뀌므로 돌린 상태의 $\langle\mathbf J\rangle$ 는 처음 $\langle\mathbf J\rangle$ 를 $R$ 로 돌린 벡터이고 길이가 같다. $\lvert1,1\rangle$ 은 $\lvert\langle\mathbf J\rangle\rvert=\hbar$, $\lvert1,0\rangle$ 은 0이다. 예제 5의 상태는 $\sqrt{0.5+0.25}\,\hbar=0.866\hbar$ 이므로 어느 쪽도 될 수 없다. $j=1$ 의 상태는 회전으로 서로 바뀌지 않는 여러 종류로 나뉘며, '어떤 축으로 정렬된 상태'는 그 일부일 뿐이다.

</details>

**15.** 암모니아는 납작한 대칭 팽이(편평 대칭 팽이, oblate, $I_3>I_\perp$)로 회전 상수가 약 $\tilde B=9.94\ \mathrm{cm^{-1}}$, $\tilde C=6.23\ \mathrm{cm^{-1}}$ 이다(대칭축 성분의 상수를 $\tilde C$ 로 쓰며, $E/hc=\tilde BJ(J+1)+(\tilde C-\tilde B)K^2$). (1) $J=3$ 의 네 $K$ 준위의 에너지를 구하고 순서를 쓰시오. (2) 길쭉한 팽이(CH₃F)와 순서가 반대인 까닭을 관성 모멘트로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $K=0$: 119.3, $K=1$: 115.6, $K=2$: 104.4, $K=3$: 85.9 cm⁻¹. $K$ 가 클수록 낮다. (2) 서술

(1) $9.94\times12+(6.23-9.94)K^2=119.3-3.71K^2$.
(2) 납작한 팽이는 대칭축 둘레 관성 모멘트가 가장 커서, 같은 $J$ 라면 각운동량을 대칭축 쪽으로 몰아줄수록(큰 $\lvert K\rvert$) 회전 에너지 $J_3^2/2I_3$ 이 작아진다. 길쭉한 팽이는 대칭축 둘레 관성 모멘트가 가장 작아 큰 $\lvert K\rvert$ 가 비싸다.

</details>

### 도전

**16. [양자역학 4 연계]** 2차원 등방 진동자에서 $\hat L_z=\hat x\hat p_y-\hat y\hat p_x$ 이다. (1) 양자역학 4의 $\hat x=\tfrac{x_0}{\sqrt2}(\hat a_x+\hat a_x^\dagger)$, $\hat p_x=\tfrac{i\hbar}{\sqrt2x_0}(\hat a_x^\dagger-\hat a_x)$ 를 써서 $\hat L_z=i\hbar(\hat a_x\hat a_y^\dagger-\hat a_x^\dagger\hat a_y)$ 임을 보이시오. (2) $\hat a_\pm=(\hat a_x\mp i\hat a_y)/\sqrt2$ 로 정의하면 $\hat L_z=\hbar(\hat a_+^\dagger\hat a_+-\hat a_-^\dagger\hat a_-)$ 이고 $\hat N=\hat a_+^\dagger\hat a_++\hat a_-^\dagger\hat a_-$ 임을 보이시오. (3) 에너지 $(N+1)\hbar\omega$ 인 준위의 $N+1$ 겹 축퇴 상태들이 갖는 $L_z$ 값을 모두 쓰시오.

<!-- 그림 요청: 2차원 등방 진동자의 준위 사다리. 세로축 E/ħω = 1, 2, 3, 4 의 가로선 네 개, 각 선 옆에 축퇴도 1, 2, 3, 4 만 적는다. L_z 값은 적지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1)(2) 아래 (3) $L_z=N\hbar,(N-2)\hbar,\dots,-N\hbar$

(1) $\hat x\hat p_y=\tfrac{i\hbar}{2}(\hat a_x+\hat a_x^\dagger)(\hat a_y^\dagger-\hat a_y)$, $\hat y\hat p_x=\tfrac{i\hbar}{2}(\hat a_y+\hat a_y^\dagger)(\hat a_x^\dagger-\hat a_x)$. 다른 축의 연산자는 교환하므로 빼면 $\hat a_x\hat a_y$, $\hat a_x^\dagger\hat a_y^\dagger$ 항은 상쇄되고 $\tfrac{i\hbar}{2}(2\hat a_x\hat a_y^\dagger-2\hat a_x^\dagger\hat a_y)$ 가 남는다.
(2) $\hat a_+^\dagger\hat a_+=\tfrac12(\hat a_x^\dagger+i\hat a_y^\dagger)(\hat a_x-i\hat a_y)=\tfrac12(\hat N_x+\hat N_y-i\hat a_x^\dagger\hat a_y+i\hat a_y^\dagger\hat a_x)$, $\hat a_-^\dagger\hat a_-$ 는 $i$ 의 부호가 반대이다. 차이는 $i(\hat a_y^\dagger\hat a_x-\hat a_x^\dagger\hat a_y)=\hat L_z/\hbar$, 합은 $\hat N_x+\hat N_y$. $[\hat a_\pm,\hat a_\pm^\dagger]=1$, $[\hat a_+,\hat a_-^\dagger]=0$ 도 확인된다.
(3) $n_++n_-=N$ 이고 $L_z=\hbar(n_+-n_-)=\hbar(2n_+-N)$, $n_+=0,\dots,N$. 예: $N=3$ 이면 $3\hbar,\hbar,-\hbar,-3\hbar$ (수치 대각화로 확인). $\hat a_\pm^\dagger$ 는 각운동량 $\pm\hbar$ 를 가진 '원형' 진동 양자를 하나 만든다.

**채점 포인트** ① 교차 항의 상쇄 ② 원형 양자 연산자로의 변환과 교환 관계 ③ 축퇴 준위 안의 $L_z$ 값이 2씩 차이 남

</details>

**17. [실험 설계]** 기체 분자 집단을 짧은 레이저 펄스로 순간 정렬시킨 뒤, 탐침 펄스로 시간에 따른 정렬 정도를 잰다. (1) 강체 회전자 상태들의 중첩 $\sum_Jc_J\lvert J,M\rangle$ 에서 모든 상대 위상이 처음으로 함께 돌아오는 시간이 $T_\text{rev}=1/(2c\tilde B)$ 임을 보이시오. (2) $\mathrm N_2$ ($\tilde B=1.990\ \mathrm{cm^{-1}}$) 의 $T_\text{rev}$ 를 구하시오. (3) 어떤 미지의 기체에서 되살아남이 11.60 ps 마다 관측되었다. 회전 상수를 구하고, 원심력 뒤틀림이 있다면 되살아남 신호가 시간이 지나며 어떻게 변할지 예측하시오.

<!-- 그림 요청: 레이저 정렬 실험의 개략도. 왼쪽에서 들어오는 '정렬 펄스'(빨간 짧은 펄스)와 지연 시간 τ 뒤의 '탐침 펄스'(파란 짧은 펄스)가 기체 셀을 지나고, 셀 안에 무작위 방향의 막대 모양 분자들을 그린다. 오른쪽에 검출기와 "정렬 신호 ⟨cos²θ⟩ 대 τ" 라는 빈 그래프 틀(축 이름만, 곡선 없음). -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 아래 (2) 약 8.38 ps (3) $\tilde B\approx1.438\ \mathrm{cm^{-1}}$ (산소 분자의 값), 서술

(1) 각 성분의 위상은 $e^{-iE_Jt/\hbar}=e^{-2\pi ic\tilde BJ(J+1)t}$ 이다. $J(J+1)$ 은 연속한 두 정수의 곱이라 늘 짝수이므로 $t=1/(2c\tilde B)$ 에서 모든 위상이 $e^{-i\pi J(J+1)}=1$ 이 된다. $J=1$ 성분의 위상($e^{-4\pi ic\tilde Bt}$)이 이보다 먼저 1로 돌아오는 일은 없으므로 이것이 처음 시간이다. 정렬은 중첩의 위상 관계로 정해지므로 처음 모양이 그대로 되살아난다.
(2) $T=1/(2\times2.998\times10^{10}\times1.990)=8.38\times10^{-12}\ \mathrm s$.
(3) $\tilde B=1/(2cT)=1/(2\times2.998\times10^{10}\times11.60\times10^{-12})=1.438\ \mathrm{cm^{-1}}$. 원심력 뒤틀림이 있으면 $E_J$ 에 $-\tilde D[J(J+1)]^2$ 이 더해져 위상이 정확한 정수배로 맞지 않는다. 되살아남이 회를 거듭할수록 높은 $J$ 성분부터 어긋나 신호가 작아지고 모양이 일그러진다. 이 어긋남의 시간 변화를 재면 $\tilde D$ 를 얻을 수 있다.

**채점 포인트** ① $J(J+1)$ 이 짝수라는 핵심 ② 수치 계산 ③ 뒤틀림 항이 위상의 정수배 관계를 깨뜨림을 근거로 신호 감쇠 예측

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 궤도 각운동량 $\hat L_i=\epsilon_{ijk}\hat x_j\hat p_k$ 는 $[\hat L_i,\hat L_j]=i\hbar\epsilon_{ijk}\hat L_k$ 를 따르고, $\hat{\mathbf r}$, $\hat{\mathbf p}$, $\hat{\mathbf L}$ 은 벡터 연산자, $\hat r^2$, $\hat p^2$, $\hat L^2$ 은 스칼라 연산자이다.
- $d\hat{\mathbf L}/dt=\hat{\mathbf r}\times\hat{\mathbf F}$: 퍼텐셜의 회전 대칭이 보존되는 성분을 정한다.
- 교환 관계만으로 정의한 $\hat{\mathbf J}$ 에서 사다리 $\hat J_\pm=\hat J_x\pm i\hat J_y$ 는 $m$ 을 한 칸씩 바꾸고, 위아래가 막힌 사다리에서 $j=0,\tfrac12,1,\dots$, $m=-j,\dots,j$ 가 나온다.
- 사다리 계수 $\hbar\sqrt{j(j+1)-m(m\pm1)}$ 이 모든 행렬 원소를 정한다. $\langle J_x^2\rangle=\tfrac12[j(j+1)-m^2]\hbar^2$, 최소 불확정 상태는 $m=\pm j$, 원뿔 반각 $\tan\theta=1/\sqrt j$.
- 구면 좌표에서 $\hat L_\pm=\pm\hbar e^{\pm i\phi}(\partial_\theta\pm i\cot\theta\,\partial_\phi)$, $\hat L^2=-\hbar^2\Lambda^2$. $\hat L_+Y_l^l=0$ 에서 $Y_l^l\propto\sin^l\theta\,e^{il\phi}$, 내려가며 모든 $Y_l^m$ 을 얻는다.
- 궤도 각운동량에서 반정수가 빠지는 것은 한 값·매끄러운 파동 함수 조건 때문이다. $Y_l^m$ 의 홀짝성은 $(-1)^l$.
- 각운동량은 회전의 생성원 $\hat U=e^{-i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$ 이고, 교환 관계는 3차원 회전의 비가환성이다. 회전 대칭은 $2j+1$ 겹 축퇴를 만들고, $2\pi$ 회전은 $(-1)^{2j}$ 를 곱한다.
- $j=1$ 행렬과 $d^1(\beta)$ 로 측정 확률과 회전을 계산한다. 회전은 같은 $j$ 안의 $m$ 만 섞는다.
- 강체 회전자 $E_J=hc\tilde BJ(J+1)$, 원심력 뒤틀림 $\tilde D=4\tilde B^3/\tilde\nu^2$, 대칭 팽이 $E_{JK}/hc=\tilde BJ(J+1)+(\tilde A-\tilde B)K^2$, 동핵 분자의 핵스핀 통계(오르토·파라)가 모두 각운동량 대수에서 나온다.

| 주요 식 | 쓰임 |
|---|---|
| $[\hat J_i,\hat J_j]=i\hbar\epsilon_{ijk}\hat J_k$ | 각운동량의 정의 |
| $[\hat J_z,\hat J_\pm]=\pm\hbar\hat J_\pm$, $\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z$ | 사다리 대수 |
| $\hat J_\pm\lvert j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm1)}\lvert j,m\pm1\rangle$ | 행렬 원소 |
| $\sigma_{J_x}\sigma_{J_y}\ge\tfrac{\hbar}{2}\lvert\langle J_z\rangle\rvert$ | 각운동량의 불확정성 |
| $\hat L_\pm=\pm\hbar e^{\pm i\phi}(\partial_\theta\pm i\cot\theta\,\partial_\phi)$ | 구면 조화 함수 만들기 |
| $\nabla^2=\frac{1}{r^2}\partial_r(r^2\partial_r)-\hat L^2/\hbar^2r^2$ | 중심력 문제의 분리 |
| $\hat U(\hat{\mathbf n},\phi)=e^{-i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$ | 회전 연산자 |
| $\tilde\nu_{J\to J+1}=2\tilde B(J+1)-4\tilde D(J+1)^3$ | 회전 스펙트럼 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 각운동량(angular momentum) 연산자 | $[\hat J_i,\hat J_j]=i\hbar\epsilon_{ijk}\hat J_k$ 를 만족하는 세 에르미트 연산자, 회전의 생성원 |
| 궤도 각운동량 | $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$, 공간 운동에서 오는 각운동량. $l$ 은 정수만 |
| 레비-치비타 기호 | 순열의 부호 $\epsilon_{ijk}$, 벡터곱과 교환 관계를 한 줄로 쓰게 한다 |
| 벡터 연산자 | $[\hat J_i,\hat V_j]=i\hbar\epsilon_{ijk}\hat V_k$ 를 만족해 회전에서 벡터처럼 바뀌는 연산자 |
| 스칼라 연산자 | 각운동량과 교환해 회전에 불변인 연산자 |
| 사다리 연산자(ladder operator) | $\hat J_\pm=\hat J_x\pm i\hat J_y$, $m$ 을 한 칸 올리거나 내린다 |
| 사다리 계수 | $\hbar\sqrt{j(j+1)-m(m\pm1)}$ |
| 콘던–쇼틀리 위상 | 사다리 계수를 양의 실수로 고르는 위상 규약 |
| 구면 조화 함수(spherical harmonics) | $\hat L^2$, $\hat L_z$ 의 공통 고유 함수 $Y_l^m(\theta,\phi)$ |
| 홀짝성(parity) | 공간 반전에서의 부호, $Y_l^m$ 은 $(-1)^l$ |
| 생성원(generator) | 작은 변환을 만드는 연산자. 평행 이동은 $\hat{\mathbf p}$, 회전은 $\hat{\mathbf J}$ |
| 회전 연산자 | $e^{-i\phi\hat{\mathbf n}\cdot\hat{\mathbf J}/\hbar}$, 상태를 축 $\hat{\mathbf n}$ 둘레로 $\phi$ 돌린다 |
| 위그너 회전 행렬 | 회전 연산자의 $\lvert j,m\rangle$ 기저 행렬 원소, 예: $d^1(\beta)$ |
| 원심력 뒤틀림 | 회전이 결합을 늘여 준위가 낮아지는 효과, $\tilde D=4\tilde B^3/\tilde\nu^2$ |
| 대칭 팽이(symmetric top) | 두 주 관성 모멘트가 같은 분자, 몸체 축 양자수 $K$ |
| 핵스핀 통계 | 동핵 분자에서 회전 상태의 홀짝성과 핵스핀 상태가 짝지어지는 규칙(오르토·파라) |

### 다음 단원으로

이 단원에서 중심력 문제의 각 부분은 끝났다. 라플라시안이 $\frac{1}{r^2}\partial_r(r^2\partial_r)-\hat L^2/\hbar^2r^2$ 로 갈리므로, 어떤 중심력이든 파동 함수는 $R(r)Y_l^m(\theta,\phi)$ 이고 남은 일은 원심력 장벽 $l(l+1)\hbar^2/2mr^2$ 이 더해진 1차원 지름 방정식을 푸는 것이다. 다음 단원 「3차원 문제와 수소 원자」에서는 무한 구형 우물과 쿨롱 퍼텐셜의 지름 방정식을 풀어 수소 원자의 준위와 $n^2$ 축퇴를 얻는다. 그리고 이 단원 ③에서 '대수가 허락했지만 궤도 운동에는 쓰이지 않은' 반정수 $j=\tfrac12$ 는 그다음 단원 「스핀과 각운동량의 덧셈」에서 전자의 스핀으로 다시 나타나, $2\pi$ 회전의 부호와 함께 실험실에서 측정된다.
