# 양자역학 6. 3차원 문제와 수소 원자 — 원심 장벽, 끊기는 급수, 그리고 n² 겹의 숨은 대칭
<!-- prev: qmech-5, pchem-8, uchem-4, umath-8, cmech-4 -->
<!-- next: qmech-7 -->

> [!NOTE]
> **이 단원의 범위**
> - 구면 좌표에서의 변수 분리, 지름 방정식 $u=rR$ 와 원심 장벽, 원점과 무한대에서의 경계 조건
> - 자유 입자와 무한 구형 우물: 구면 베셀 함수 $j_l$, $n_l$, 영점과 준위의 순서, 유한 구형 우물의 속박 문턱
> - 수소 원자의 지름 방정식 풀이: 점근 꼴 → 급수와 점화식 → 끊김 조건 → 양자화, 라게르 버금 다항식
> - 에너지 준위와 $n^2$ 축퇴의 뜻: 쿨롱 퍼텐셜의 숨은 대칭(맛보기), 3차원 등방 진동자와의 비교
> - 기댓값 $\langle r\rangle$, $\langle r^2\rangle$, $\langle 1/r\rangle$, $\langle 1/r^2\rangle$: 비리얼 정리, 파인만–헬만 정리, 크라머르스 관계
> - 수소꼴 이온, 환산 질량 효과(중수소·뮤온 수소·포지트로늄), 점전하 핵 모형의 한계
> - 스펙트럼과 선택 규칙의 유도: 쌍극자 행렬 원소의 각 부분에서 $\Delta l=\pm1$, $\Delta m_l=0,\pm1$

**학습 목표**

1. 중심력 해밀토니안을 $\hat H=\hat p_r^2/2m+\hat L^2/2mr^2+V(r)$ 로 나누어 지름 방정식을 유도하고, $u(0)=0$ 과 원점 근처의 $u\propto r^{l+1}$ 을 근거와 함께 설명할 수 있다.
2. 자유 입자의 지름 방정식에서 구면 베셀 함수를 얻고, 무한 구형 우물의 준위를 영점으로 계산하며, 유한 구형 우물에 속박 상태가 생기는 문턱 깊이를 구할 수 있다.
3. 수소 원자의 지름 방정식을 점근 꼴 → 급수 → 끊김 조건의 순서로 풀어 $E_n=-\mu c^2(Z\alpha)^2/2n^2$ 을 얻고, 점화식으로 지름 함수를 직접 만들 수 있다.
4. $n^2$ 축퇴가 구 대칭만으로는 설명되지 않는 '숨은 대칭'의 결과임을 설명하고, 구형 우물·등방 진동자와 축퇴 양상을 비교할 수 있다.
5. 비리얼 정리·파인만–헬만 정리·크라머르스 관계로 $\langle r^s\rangle$ 을 적분 없이 구하고, 불확정성 곱과 대응 원리를 점검할 수 있다.
6. 환산 질량과 핵전하로 수소꼴 이온과 특이 원자(뮤온 수소, 포지트로늄)의 크기·준위·스펙트럼을 계산하고, 점전하 모형이 무너지는 조건을 어림할 수 있다.
7. 쌍극자 행렬 원소를 지름 적분과 각 적분으로 나누어 선택 규칙 $\Delta l=\pm1$, $\Delta m_l=0,\pm1$ 을 유도하고, 허용 전이를 가려낼 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 물리화학 8의 수소 원자(결과 표와 오비탈 모양), 수학 도구 8의 변수 분리·라게르 함수, 양자역학 2의 급수 풀이, 양자역학 5의 $\hat L^2$ 과 $Y_l^m$, 고전역학 4의 유효 퍼텐셜 |
| STEP 2. 기초 다지기 | 구면 좌표의 라플라시안과 $\hat L^2$, 감마 적분, 원자 단위와 미세 구조 상수, 원점 근처의 거듭제곱 꼴 |
| STEP 3. 핵심 개념 | 변수 분리와 지름 방정식 → 자유 입자와 구형 우물 → 수소 지름 방정식의 풀이 → 준위와 숨은 대칭 → 기댓값 → 환산 질량과 특이 원자 → 선택 규칙 |
| STEP 4. 오개념 바로잡기 | "$l=0$ 이면 $u(0)$ 이 0 이 아니어도 된다", "$n^2$ 축퇴는 구 대칭 때문이다", "2s 는 1s 로 빛을 내며 바로 떨어진다" 같은 착각 |
| STEP 5. 대학원·연구로 | 파울리의 대수적 풀이와 SO(4), 디랙 방정식의 수소 원자와 양성자 반지름 문제 |
| STEP 6. 생활·산업·진로 | 뤼드베리 원자 양자 컴퓨터, 뮤온 수소 분광, 양전자 방출 단층 촬영, 반도체 속 수소꼴 불순물 |

---

## 🗺️ 단원 들어가기

물리화학 「진동·회전 운동과 수소 원자」는 수소 원자의 **답**을 보여 주었다. $E_n=-13.6\ \mathrm{eV}/n^2$, 1s·2s·2p 의 지름 함수 표, 오비탈의 모양과 지름 분포 함수. 그 답은 맞고, 화학을 하기에는 충분하다. 그러나 물리학과 학생에게는 세 가지 물음이 남는다.

첫째, 답은 **어디서** 나오는가? 미분방정식에는 아무 에너지나 넣을 수 있다. 그런데 왜 $-13.6\ \mathrm{eV}$, $-3.40\ \mathrm{eV}$ 같은 값만 '살아남는가'? 둘째, 왜 2s 와 2p 가 **같은** 에너지인가? 원자 속 전자의 퍼텐셜이 조금만 $1/r$ 에서 벗어나도 이 같음은 깨진다. 같음에는 까닭이 있어야 한다. 셋째, 같은 풀이는 **다른 계**에 얼마나 옮겨 갈 수 있는가? 전자 대신 뮤온을, 양성자 대신 양전자를, 쿨롱 퍼텐셜 대신 원자핵 크기의 우물을 넣으면 무엇이 바뀌는가?

이 단원은 퍼텐셜이 $r$ 에만 의존하는 3차원 문제를 하나의 틀로 푼다. 각 부분은 「각운동량」에서 끝냈으므로, 남은 일은 **지름 방정식** 하나이다. 이 1차원 방정식을 구형 우물에서 풀어 원자핵 껍질 모형의 씨앗을 보고, 쿨롱 퍼텐셜에서 풀어 수소 원자의 양자화를 처음부터 끝까지 따라간다. 그 끝에서 우리는 $n^2$ 축퇴가 고전역학에서 행성 궤도가 닫히는 것과 같은 대칭의 얼굴이라는 것, 그리고 빛이 원자에서 나올 때 왜 $l$ 이 꼭 하나씩만 바뀌는지를 유도로 확인한다.

```mermaid
flowchart LR
    A["중심력 문제<br/>V는 r만의 함수"] --> B["변수 분리<br/>R 곱하기 Y"]
    B --> C["지름 방정식<br/>u = rR, 원심 장벽"]
    C --> D["자유 입자·구형 우물<br/>구면 베셀 함수"]
    C --> E["쿨롱 퍼텐셜<br/>점근 꼴과 급수"]
    E --> F["끊김 조건<br/>E_n ∝ −1/n²"]
    F --> G["n² 축퇴<br/>숨은 대칭"]
    F --> H["기댓값<br/>비리얼·크라머르스"]
    F --> I["환산 질량<br/>뮤온 수소·포지트로늄"]
    B --> J["쌍극자 행렬 원소<br/>선택 규칙"]
    J --> K["다음 단원<br/>스핀과 미세 구조"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반화학 「원자의 전자 구조와 주기성」 | 보어 모형의 $E_n$, 뤼드베리 식, 양자수 $n$, $l$, $m_l$ 의 허용값과 오비탈 이름 | 양자수의 허용값이 지름·각 방정식의 경계 조건에서 나오는 과정을 유도 |
| 물리화학 「진동·회전 운동과 수소 원자」 ⑦~⑨ | 변수 분리의 결과, $V_\text{eff}$, $E_n$ 과 $n^2$ 축퇴, 지름 함수 표, 지름 분포 함수, $\langle r\rangle$ 일반식(결과), 중수소의 발머선 이동 | 급수의 점화식과 끊김을 직접 계산, 축퇴의 까닭(숨은 대칭), $\langle r^s\rangle$ 의 유도, 특이 원자, 선택 규칙의 유도 |
| 수학 도구 8 「편미분방정식과 특수 함수」 ⑤·⑧ | 구면 좌표의 분리, 라게르 방정식과 끊김 조건의 뼈대 | 급수 계수의 점화식과 발산 판정, 구면 베셀 함수 |
| 양자역학 「1차원 퍼텐셜 문제」 | 무한·유한 우물, 조화 진동자의 급수 풀이(점근 꼴을 떼고 급수가 끊겨야 한다) | 같은 방법을 지름 방정식에 적용. 유한 우물의 홀 해가 3차원 $l=0$ 해가 된다 |
| 양자역학 「조화 진동자와 연산자 방법」 | 3차원 등방 진동자를 직교 좌표로 풀고 축퇴도 세기 | 같은 진동자를 구면 좌표로 풀어 $(N,l)$ 구조 비교 |
| 양자역학 「각운동량」 | $\hat L^2$, $\hat L_z$ 의 고유값 $l(l+1)\hbar^2$, $m\hbar$, 구면 좌표의 각운동량 연산자, $Y_l^m$ (콘던–쇼틀리 위상) | 각 부분은 끝났다고 보고 그대로 쓴다. 행렬 원소 $\langle l'm'\vert\cos\theta\vert lm\rangle$ 계산 |
| 고전역학 「중심력과 궤도 운동」 | 유효 퍼텐셜 $U_\text{eff}=U+L^2/2\mu r^2$, 라플라스–룽게–렌츠 벡터, 닫힌 궤도(베르트랑 정리) | 원심 장벽의 양자판 $\hbar^2l(l+1)/2mr^2$, 숨은 대칭의 양자판 |

이 단원에서 양자수는 $n$, $l$, $m_l$ (혼동이 없으면 $m$)이다. 보어 반지름 $a_0$ 는 전자 질량으로 정의한 값($0.5292\ \text{Å}$)이고, 환산 질량 $\mu$ 를 넣은 길이는 $a_\mu=(m_e/\mu)a_0$ 로 구별한다. 뤼드베리 에너지는 $E_\mathrm{R}=\tfrac12m_ec^2\alpha^2=13.61\ \mathrm{eV}$ 이고 바닥 준위는 $E_1=-13.6\ \mathrm{eV}$ 이다.

### 준비 운동 (사전 진단)

**Q1.** 고전역학에서 각운동량 $L$ 인 입자의 유효 퍼텐셜은 $U+L^2/2\mu r^2$ 이었다. 양자역학에서 $L^2$ 자리에 무엇이 들어가는가?

**Q2.** $\int_0^\infty x^4e^{-x}\,dx$ 의 값은?

**Q3.** 양자역학 2 의 조화 진동자 급수에서 계수 비가 큰 $j$ 에서 $a_{j+2}/a_j\to 2/j$ 이면 급수는 어떤 함수처럼 자라는가?

**Q4.** $Y_l^m$ 의 반전성(패리티), 곧 $\mathbf r\to-\mathbf r$ 에서 곱해지는 부호는?

<details>
<summary>정답 및 해설</summary>

**Q1.** $\hat L^2$ 의 고유값 $l(l+1)\hbar^2$. 그래서 원심 장벽은 $\hbar^2l(l+1)/2mr^2$ 이 된다(①).

**Q2.** $4!=24$ (STEP 2 디딤돌 2의 감마 적분).

**Q3.** $e^{\xi^2}$. 그러면 $\psi\sim e^{+\xi^2/2}$ 가 되어 정규화(규격화라고도 한다)할 수 없으므로 급수가 끊겨야 했다. ③에서 같은 논증이 $e^{\rho}$ 로 나타난다.

**Q4.** $(-1)^l$. $\theta\to\pi-\theta$, $\phi\to\phi+\pi$ 에서 생기는 부호이다. ⑦의 선택 규칙에서 쓴다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 구면 좌표의 라플라시안과 $\hat L^2$

구면 좌표의 라플라시안(수학 도구 3)은 지름 부분과 각 부분으로 갈린다. 각 부분은 「각운동량」에서 구한 $\hat L^2$ 그 자체이다.

$$
\begin{aligned}
\nabla^2&=\frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial}{\partial r}\right)-\frac{\hat L^2}{\hbar^2r^2}\\
\hat L^2&=-\hbar^2\!\left[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\phi^2}\right]
\end{aligned}
$$

지름 부분에는 쓸모 있는 항등식이 있다. 함수 $f(r)$ 에 대해

$$
\frac{1}{r^2}\frac{d}{dr}\!\left(r^2\frac{df}{dr}\right)=\frac{1}{r}\frac{d^2}{dr^2}(rf)
$$

이다. $rf$ 를 두 번 미분하면 $rf''+2f'$ 이고, 왼쪽을 풀어도 $f''+2f'/r$ 이므로 같다.

#### 디딤 예제 1 — $e^{-r}/r$ 과 $1/r$ 의 라플라시안

$r>0$ 에서 $\nabla^2(e^{-\kappa r}/r)$ 과 $\nabla^2(1/r)$ 을 구하시오.

**풀이** 항등식에서 $\nabla^2(e^{-\kappa r}/r)=\dfrac1r\dfrac{d^2}{dr^2}e^{-\kappa r}=\kappa^2\dfrac{e^{-\kappa r}}{r}$, $\nabla^2(1/r)=\dfrac1r\dfrac{d^2}{dr^2}(1)=0$. 그러나 $1/r$ 은 원점까지 포함하면 $\nabla^2(1/r)=-4\pi\delta^3(\mathbf r)$ 이다(점전하의 전위, 일반물리학 8 의 가우스 법칙). 원점에서만 '숨은' 이 델타 함수가 ①에서 $u(0)=0$ 이어야 하는 까닭이 된다.

### 디딤돌 2. 감마 적분 — 기댓값 계산의 한 줄 공식

수소 원자의 기댓값은 거의 모두 다음 적분으로 끝난다.

$$
\int_0^\infty x^ne^{-x}\,dx=n!,\qquad \int_0^\infty r^ne^{-\beta r}\,dr=\frac{n!}{\beta^{n+1}}
$$

#### 디딤 예제 2 — 2p 상태의 $\langle r\rangle$

$R_{21}\propto re^{-r/2a_0}$ 일 때 $\langle r\rangle$ 을 구하시오.

**풀이** 확률 밀도 $r^2R^2\propto r^4e^{-r/a_0}$. $\langle r\rangle=\dfrac{\int r^5e^{-r/a_0}dr}{\int r^4e^{-r/a_0}dr}=\dfrac{5!\,a_0^6}{4!\,a_0^5}=5a_0$. 정규화 상수를 몰라도 비만 있으면 된다.

### 디딤돌 3. 원자 단위와 미세 구조 상수

수소 원자에 들어가는 상수는 $\hbar$, $m_e$, 그리고 쿨롱 상수를 묶은 $k=e^2/4\pi\varepsilon_0$ 셋뿐이다. 이 셋으로 만들 수 있는 길이와 에너지는 하나씩이다.

$$
\begin{aligned}
a_0&=\frac{\hbar^2}{m_ek}=\frac{\hbar}{m_ec\,\alpha}=0.5292\ \text{Å}\\
E_\mathrm{h}&=\frac{k}{a_0}=m_ec^2\alpha^2=27.21\ \mathrm{eV}
\end{aligned}
$$

여기서 **미세 구조 상수(fine-structure constant)** $\alpha=k/\hbar c\approx1/137.04$ 는 차원이 없는 수이다. $E_\mathrm{h}$ 는 **하트리 에너지**이고 뤼드베리 에너지 $E_\mathrm{R}=E_\mathrm{h}/2=13.61\ \mathrm{eV}$ 이다. $\alpha$ 가 작다는 것이 원자 물리의 많은 근사를 정당화한다. 바닥 상태 전자의 속력은 대략 $\alpha c\approx2.19\times10^6\ \mathrm{m/s}$ 로 빛의 0.7 % 이고, 그래서 상대론 효과는 에너지의 $\alpha^2\sim5\times10^{-5}$ 배 정도의 작은 보정이 된다(「시간 무관 섭동 이론」의 미세 구조).

#### 디딤 예제 3 — 숫자 셋으로 원자 크기 맞히기

$\hbar c=197.3\ \mathrm{eV\cdot nm}$, $m_ec^2=0.5110\ \mathrm{MeV}$, $\alpha=1/137.04$ 로 $a_0$ 와 $E_\mathrm{R}$ 을 구하시오.

**풀이** $a_0=\dfrac{\hbar c}{m_ec^2\alpha}=\dfrac{197.3\times137.04}{5.110\times10^5}\ \mathrm{nm}=0.05292\ \mathrm{nm}$. $E_\mathrm{R}=\tfrac12\times5.110\times10^5/137.04^2=13.61\ \mathrm{eV}$. 원자의 크기와 결합 에너지가 '전자 질량과 $\alpha$' 로 모두 정해진다.

### 디딤돌 4. 원점 근처의 거듭제곱 꼴 — 지표 방정식

$r\to0$ 에서 가장 센 항만 남긴 방정식에 $u\approx r^s$ 를 넣어 지수 $s$ 를 정하는 방법이다(프로베니우스 방법의 첫 단계). 지름 방정식에서는 원심 항이 $1/r^2$ 로 가장 세다.

$$
\begin{aligned}&u''\approx\frac{l(l+1)}{r^2}u\ \Rightarrow\ s(s-1)=l(l+1)\\&\Rightarrow\ s=l+1\ \text{또는}\ s=-l\end{aligned}
$$

$V$ 가 $1/r$ 처럼 원심 항보다 약하게 발산하거나 유한하면 이 결론은 바뀌지 않는다.

#### 디딤 예제 4 — 버리는 해

$l=1$ 일 때 $u\approx r^{-1}$ 해를 고르면 $R=u/r\approx r^{-2}$ 이다. 원점 근처의 확률 $\int_0^\epsilon r^2R^2dr$ 은 유한한가?

**풀이** $\int_0^\epsilon r^2\cdot r^{-4}dr=\int_0^\epsilon r^{-2}dr$ 는 발산한다. 정규화할 수 없으므로 버린다. 일반적으로 $s=-l$ 해는 $l\ge1$ 에서 정규화 불가능하고, $l=0$ 에서는 정규화는 되지만 디딤 예제 1의 델타 함수 때문에 슈뢰딩거 방정식을 만족하지 않는다(①).

<!-- fig:qmech-6-origin-powers -->

---

## STEP 3. 📘 핵심 개념

### ① 구면 좌표의 변수 분리와 지름 방정식

#### 해밀토니안을 지름과 각으로 나누기

퍼텐셜이 $r$ 에만 의존하는 **중심력** 문제 $\hat H=-\dfrac{\hbar^2}{2m}\nabla^2+V(r)$ 에 디딤돌 1을 넣으면

$$
\begin{aligned}\hat H=&-\frac{\hbar^2}{2m}\frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial}{\partial r}\right)\\&+\frac{\hat L^2}{2mr^2}+V(r)\end{aligned}
$$

이다. 세 항의 뜻과 작용하는 변수는 이렇다.

| 항 | 뜻 | 작용하는 변수 |
|---|---|---|
| $-\dfrac{\hbar^2}{2m}\dfrac{1}{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial}{\partial r}\right)$ | 지름 방향 운동 에너지 | $r$ |
| $\dfrac{\hat L^2}{2mr^2}$ | 각운동량에 묶인 회전 에너지 | $\hat L^2$ 은 각 변수에만 작용, 앞에 $1/r^2$ 이 곱해짐 |
| $V(r)$ | 퍼텐셜 에너지 | $r$ 만의 함수(각을 모른다) |

그러므로 $[\hat H,\hat L^2]=0$, $[\hat H,\hat L_z]=0$ 이다. 따라서 $\hat H$, $\hat L^2$, $\hat L_z$ 의 **공통 고유 함수**를 찾을 수 있다(「양자역학의 형식 체계」의 양립하는 관측량).

$$
\psi_{nlm}(r,\theta,\phi)=R_{nl}(r)\,Y_l^m(\theta,\phi)
$$

$\hat L^2Y_l^m=l(l+1)\hbar^2Y_l^m$ 을 쓰면 각 변수가 모두 사라지고, 지름 함수 $R(r)$ 만의 방정식이 남는다. 여기서 $u(r)=rR(r)$ 로 바꾸고 디딤돌 1의 항등식을 쓰면

$$
\boxed{\begin{aligned}&-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2}+V_\text{eff}(r)\,u=Eu\\&V_\text{eff}=V(r)+\frac{\hbar^2l(l+1)}{2mr^2}\end{aligned}}
$$

이 된다. 이것이 **지름 방정식(radial equation)** 이다. 자기 양자수 $m_l$ 은 들어 있지 않다(식의 $m$ 은 질량이다). 그래서 같은 $l$ 의 $2l+1$ 개 상태는 **어떤 중심력에서든** 같은 에너지를 가진다. 이 $(2l+1)$ 겹 축퇴는 구 대칭의 직접적인 결과이다(④에서 이것을 넘는 축퇴를 본다).

$V_\text{eff}$ 의 둘째 항이 **원심 장벽(centrifugal barrier)** 이다. 고전역학 「중심력과 궤도 운동」의 유효 퍼텐셜 $U+L^2/2\mu r^2$ 과 같은 생각이며, $L^2$ 이 $l(l+1)\hbar^2$ 로 바뀌었을 뿐이다.

#### 지름 방향 운동량과 정규화

지름 방정식이 1차원 슈뢰딩거 방정식처럼 보이는 것은 우연이 아니다. 에르미트인 지름 방향 운동량은 $\hat p_r=-i\hbar\left(\dfrac{\partial}{\partial r}+\dfrac1r\right)=-i\hbar\dfrac1r\dfrac{\partial}{\partial r}r$ 이고, $\hat p_r^2$ 은 $u=rR$ 에 대해 $-\hbar^2d^2/dr^2$ 로 작용한다($-i\hbar\,\partial_r$ 그대로는 부피 요소 $r^2dr$ 에 대해 에르미트가 아니다). 정규화도 1차원처럼 된다.

$$
\begin{aligned}\int\lvert\psi\rvert^2d^3r&=\int_0^\infty\lvert R\rvert^2r^2dr\int\lvert Y\rvert^2d\Omega\\&=\int_0^\infty\lvert u\rvert^2dr=1\end{aligned}
$$

따라서 $\lvert u(r)\rvert^2$ 이 곧 지름 분포 함수 $P(r)$ 이다(물리화학 8 ⑨의 $r^2R^2$).

#### 경계 조건 — 반직선 위의 1차원 문제

지름 방정식은 $0\le r<\infty$ 인 **반직선** 위의 1차원 문제이다. 두 끝의 조건이 필요하다.

- **무한대**: 속박 상태는 $\int\lvert u\rvert^2dr$ 이 유한해야 하므로 $u\to0$.
- **원점**: 디딤돌 4에서 $u\approx Ar^{l+1}+Br^{-l}$ 이다. $l\ge1$ 이면 $r^{-l}$ 이 정규화 불가능하다. $l=0$ 이면 $B$ 항은 $u\to B$, 곧 $R\approx B/r$ 이 되어 정규화는 되지만, 디딤 예제 1에 따라 $\nabla^2(1/r)=-4\pi\delta^3(\mathbf r)$ 이 퍼텐셜에 없는 델타 함수를 만들어 낸다. 그러므로 **모든 $l$ 에서 $u(0)=0$** 이다.

결국 지름 문제는 "원점에 무한히 높은 벽이 있는 1차원 우물"과 같다. $l=0$ 이면 이것은 1차원 문제의 **홀 해**만 고르는 것과 같다. ②에서 이 사실을 바로 쓴다.

<!-- fig:qmech-6-effective-potential -->

#### 예제 1 — 원심 장벽의 크기: 원자와 원자핵

(1) 전자가 $r=a_0$ 에 있을 때 $l=1$ 원심 장벽의 높이를 eV 로 구하고 같은 자리의 쿨롱 퍼텐셜 크기와 비교하시오.
(2) 중성자($m_nc^2=939.6\ \mathrm{MeV}$)가 반지름 $5.0\ \mathrm{fm}$ 인 원자핵의 가장자리에 있을 때 $l=1$, $l=2$ 원심 장벽을 MeV 로 구하시오. ($\hbar c=197.3\ \mathrm{MeV\cdot fm}$)

**풀이**
(1) $\dfrac{\hbar^2l(l+1)}{2m_ea_0^2}=l(l+1)\dfrac{E_\mathrm{h}}{2}=2\times13.61=27.2\ \mathrm{eV}$ ($\hbar^2/m_ea_0^2=E_\mathrm{h}$). 쿨롱 퍼텐셜 크기도 $k/a_0=E_\mathrm{h}=27.2\ \mathrm{eV}$ 로 같다.
(2) $\dfrac{(\hbar c)^2l(l+1)}{2m_nc^2r^2}=\dfrac{197.3^2\times2}{2\times939.6\times25}=1.66\ \mathrm{MeV}$ ($l=1$), $l=2$ 는 3배인 $4.97\ \mathrm{MeV}$.

**의미** 원자에서는 원심 장벽이 쿨롱 인력과 같은 크기라서 $l$ 이 오비탈의 크기와 모양을 크게 바꾼다. 원자핵에서는 원심 장벽이 MeV 규모로, 핵자를 붙드는 우물 깊이(수십 MeV)의 몇 분의 1이다. $l$ 이 큰 핵자는 핵 가장자리 쪽으로 밀려나고, 핵반응에서 $l$ 이 큰 중성자는 잘 흡수되지 않는다. 같은 식의 같은 항이 길이 눈금만 바꿔 두 세계에 나타난다($\hbar^2/mr^2$ 의 $m$ 은 약 1800배, $r^2$ 은 약 $10^{-8}$ 배이므로 장벽은 약 $6\times10^4$ 배).

#### ✔ 바로 확인

1. (O/X) 지름 방정식에는 자기 양자수 $m_l$ 이 들어 있지 않으므로, 중심력에서는 같은 $l$ 의 $2l+1$ 개 상태가 언제나 같은 에너지를 가진다.
2. 빈칸: $u=rR$ 로 두면 정규화 조건은 $\int_0^\infty(\quad)\,dr=1$ 이 된다.
3. $l=0$ 상태에서 $u(0)\ne0$ 인 해를 버려야 하는 까닭을 한 줄로 쓰시오.
4. $l=3$ 원심 장벽은 같은 $r$ 에서 $l=1$ 장벽의 몇 배인가?

<details>
<summary>정답</summary>

1. O — 퍼텐셜이 구 대칭이기만 하면 된다.
2. $\lvert u\rvert^2$
3. $R\approx1/r$ 이 되어 $\nabla^2(1/r)=-4\pi\delta^3(\mathbf r)$ 때문에 원점에서 슈뢰딩거 방정식을 만족하지 않는다.
4. 6배 — $l(l+1)$ 이 12와 2이다.

</details>

### ② 자유 입자와 무한 구형 우물 — 구면 베셀 함수

#### $V=0$ 의 지름 방정식

자유 입자는 평면파 $e^{i\mathbf k\cdot\mathbf r}$ 로 풀 수도 있지만, 각운동량이 정해진 **구면파**로 풀 수도 있다. $E=\hbar^2k^2/2m$, $x=kr$ 로 두면 지름 방정식은

$$
\frac{d^2u}{dx^2}=\left[\frac{l(l+1)}{x^2}-1\right]u
$$

이다. $l=0$ 이면 $u''=-u$ 이므로 $u=\sin x$ 또는 $\cos x$, 곧 $R=\sin x/x$ 또는 $\cos x/x$ 이다. 일반 $l$ 의 해는 **구면 베셀 함수(spherical Bessel function)** $j_l(x)$ 와 **구면 노이만 함수** $n_l(x)$ 이다($R=j_l(kr)$, $n_l(kr)$).

$$
\begin{aligned}
j_l(x)&=(-x)^l\left(\frac1x\frac{d}{dx}\right)^l\frac{\sin x}{x}\\
n_l(x)&=-(-x)^l\left(\frac1x\frac{d}{dx}\right)^l\frac{\cos x}{x}
\end{aligned}
$$

이 **레일리 공식**은 $j_{l+1}=-x^l\dfrac{d}{dx}\big(x^{-l}j_l\big)$ 을 거듭 적용해 $l$ 을 하나씩 올린 것이다(각운동량을 올리는 사다리와 같은 구실이다. 확인은 문제 18).

| $l$ | $j_l(x)$ | $n_l(x)$ | $x\to0$ | $x\to\infty$ |
|---|---|---|---|---|
| 0 | $\dfrac{\sin x}{x}$ | $-\dfrac{\cos x}{x}$ | $j_0\to1$ | $j_0\approx\dfrac{\sin x}{x}$ |
| 1 | $\dfrac{\sin x}{x^2}-\dfrac{\cos x}{x}$ | $-\dfrac{\cos x}{x^2}-\dfrac{\sin x}{x}$ | $j_1\approx\dfrac{x}{3}$ | $j_1\approx\dfrac{\sin(x-\pi/2)}{x}$ |
| $l$ | | | $j_l\approx\dfrac{x^l}{(2l+1)!!}$, $n_l\approx-\dfrac{(2l-1)!!}{x^{l+1}}$ | $j_l\approx\dfrac{\sin(x-l\pi/2)}{x}$ |

<!-- fig:qmech-6-spherical-bessel -->

원점 근처의 꼴이 디딤돌 4의 $r^l$ 와 $r^{-l-1}$ 이다. 원점을 포함하는 영역에서는 $j_l$ 만 쓸 수 있다. 먼 곳에서는 모든 $l$ 이 $1/r$ 로 줄어드는 사인파이고, $l$ 에 따라 위상만 $l\pi/2$ 씩 밀린다. 원심 장벽 때문에 파동이 '늦게' 출발한 흔적이다. 이 위상의 어긋남을 퍼텐셜이 바꾸는 양이 산란의 **위상 이동** $\delta_l$ 이다(「산란 이론과 양자역학의 기초 문제」).

#### 무한 구형 우물

반지름 $a$ 인 구 안에서 $V=0$, 밖에서 $V=\infty$ 인 **무한 구형 우물(infinite spherical well)** 에서는 $R=j_l(kr)$ 이고 벽에서 $j_l(ka)=0$ 이어야 한다. $j_l$ 의 $N$ 번째 영점을 $\beta_{Nl}$ 이라 하면

$$
\boxed{\;E_{Nl}=\frac{\hbar^2\beta_{Nl}^2}{2ma^2}\;}
$$

이다. $l=0$ 이면 $\sin(ka)=0$ 이므로 $\beta_{N0}=N\pi$, 곧 1차원 무한 우물(너비 $a$)의 홀 해와 같은 $E=N^2\pi^2\hbar^2/2ma^2$ 이다. $l\ge1$ 의 영점은 수치로 구한다.

| 준위 | $1s$ | $1p$ | $1d$ | $2s$ | $1f$ | $2p$ | $1g$ | $2d$ | $1h$ | $3s$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $\beta_{Nl}$ | 3.142 | 4.493 | 5.763 | 6.283 | 6.988 | 7.725 | 8.183 | 9.095 | 9.356 | 9.425 |
| $E/E_{1s}$ | 1 | 2.05 | 3.37 | 4 | 4.95 | 6.05 | 6.78 | 8.38 | 8.87 | 9 |
| 누적 수 $\sum2(2l+1)$ | 2 | 8 | 18 | 20 | 34 | 40 | 58 | 68 | 90 | 92 |

이름의 $N$ 은 원자 물리의 주 양자수와 다르다. 원자핵 물리의 관례대로 '같은 $l$ 안에서 몇 번째인가'를 센 것이고, 지름 마디의 수는 $N-1$ 이다. 표에서 세 가지를 읽는다. 첫째, 같은 $N$ 이면 $l$ 이 클수록 에너지가 높다(원심 장벽). 둘째, $l$ 이 다른 준위끼리는 우연히 같아지지 않는다. 축퇴는 $(2l+1)$ 겹뿐이다. 셋째, 스핀까지 센 누적 수 2, 8, 20 은 원자핵의 **마법수**(2, 8, 20, 28, 50, 82, 126)의 처음 셋과 같지만 28 부터는 어긋난다. 어긋남을 바로잡는 것이 스핀–궤도 결합이며 「핵 구조 모형」에서 다룬다.

<!-- fig:qmech-6-spherical-well -->

<!-- sim:mj-spherical-well -->

#### 예제 2 — 원자핵 속 중성자의 준위

반지름 $a=5.0\ \mathrm{fm}$ 인 무한 구형 우물에 중성자를 넣은 모형에서 $E_{1s}$, $E_{1p}$, $E_{2s}$ 와 $1s\to1p$ 간격을 구하시오. ($m_nc^2=939.6\ \mathrm{MeV}$, $\hbar c=197.3\ \mathrm{MeV\cdot fm}$)

**풀이**
$E_{1s}=\dfrac{(\hbar c)^2\pi^2}{2m_nc^2a^2}=\dfrac{197.3^2\times9.870}{2\times939.6\times25}=8.18\ \mathrm{MeV}$
$E_{1p}=8.18\times\left(\dfrac{4.493}{3.142}\right)^2=16.7\ \mathrm{MeV}$, $E_{2s}=4E_{1s}=32.7\ \mathrm{MeV}$, 간격 $8.55\ \mathrm{MeV}$.

**점검과 의미** 차원: $(\mathrm{MeV\cdot fm})^2/(\mathrm{MeV\cdot fm^2})=\mathrm{MeV}$. 실제 원자핵의 껍질 간격은 무거운 핵에서 수 MeV 규모이고, 원자의 준위 간격(eV)보다 $10^5\sim10^6$ 배 크다. 에너지 눈금 $\hbar^2/ma^2$ 를 비교하면 원자는 $27\ \mathrm{eV}$, 이 원자핵 모형은 $1.66\ \mathrm{MeV}$ 로 약 $6\times10^4$ 배이고, 여기에 우물 안 숫자 인자($\beta^2$)가 곱해진다. 핵의 들뜬 상태에서 나오는 빛이 감마선(MeV)인 까닭이다.

#### 유한 구형 우물 — 3차원에서는 얕은 우물에 속박 상태가 없을 수 있다

깊이 $V_0$, 반지름 $a$ 인 유한 구형 우물의 $l=0$ 문제는 $u(0)=0$ 때문에 「1차원 퍼텐셜 문제」의 유한 우물(너비 $2a$)의 **홀 해**와 똑같다. 1차원 우물은 아무리 얕아도 짝 해 하나는 속박되지만, 홀 해는 $z_0=a\sqrt{2mV_0}/\hbar\ge\pi/2$ 일 때만 생긴다. 따라서 3차원에서 속박 상태가 하나라도 생길 조건은

$$
V_0a^2\ge\frac{\pi^2\hbar^2}{8m}
$$

이다. **3차원(과 반직선)의 얕은 우물에는 속박 상태가 없을 수 있다.** 원점의 벽이 바닥 상태의 에너지를 끌어올리기 때문이다.

<!-- fig:qmech-6-finite-spherical-well -->

#### 예제 3 — 중양성자는 겨우 묶여 있다

양성자와 중성자의 핵력을 반지름 $a=2.0\ \mathrm{fm}$ 인 사각 우물로 어림한다. 환산 질량 $\mu=m_pm_n/(m_p+m_n)=469.5\ \mathrm{MeV}/c^2$ 일 때 속박 상태가 생기려면 우물이 적어도 얼마나 깊어야 하는가?

**풀이** $V_{0,\min}=\dfrac{\pi^2(\hbar c)^2}{8\mu c^2a^2}=\dfrac{9.870\times197.3^2}{8\times469.5\times4.0}=25.6\ \mathrm{MeV}$.

**의미** 이 값은 속박 상태가 생기는 **최소** 깊이이다(「1차원 퍼텐셜 문제」 문제 11 의 25.6 MeV 와 같은 계산). 같은 우물로 실측 결합 에너지 $2.22\ \mathrm{MeV}$ 를 재현하려면 경계 조건 $-ka\cot ka=\kappa a$ ($\kappa=\sqrt{2\mu B}/\hbar$)를 수치로 풀어 깊이가 약 $37\ \mathrm{MeV}$ 여야 한다(반지름을 $2.1\ \mathrm{fm}$ 로 잡으면 약 $34\ \mathrm{MeV}$). 실제 깊이가 문턱을 조금 넘을 뿐이라 결합 에너지가 우물 깊이보다 훨씬 작고, 들뜬 속박 상태가 하나도 없다. 두 중성자나 두 양성자는 파울리 원리 때문에 $l=0$ 에서 스핀 단일항만 가능한데, 단일항의 핵력은 문턱에 조금 못 미쳐 이핵자 속박 상태가 없다.

#### ✔ 바로 확인

1. $j_1(x)$ 의 $x\to0$ 거동은?
2. (O/X) 무한 구형 우물의 $2s$ 와 $1d$ 준위는 축퇴되어 있다.
3. 무한 구형 우물의 반지름을 절반으로 줄이면 모든 준위는 몇 배가 되는가?
4. 빈칸: 3차원 사각 우물의 $l=0$ 해는 1차원 유한 우물의 (    ) 해와 같다.

<details>
<summary>정답</summary>

1. $x/3$ — $x^l/(2l+1)!!$.
2. X — $E/E_{1s}$ 가 3.37과 4로 다르다. 축퇴는 같은 $l$ 안의 $2l+1$ 겹뿐이다.
3. 4배 — $E\propto1/a^2$.
4. 홀 — $u(0)=0$ 이 원점의 벽 구실을 한다.

</details>

### ③ 수소 원자의 지름 방정식 풀이 — 점근 꼴, 급수, 끊김

수학 도구 8 ⑧에서 이 풀이의 뼈대를 보았고, 물리화학 8 ⑧은 그 결과를 썼다. 여기서는 급수의 점화식을 손으로 세우고, 급수가 끊기지 않으면 **왜, 얼마나 빨리** 발산하는지까지 확인한다. 「1차원 퍼텐셜 문제」의 조화 진동자 풀이와 단계가 하나하나 대응한다.

#### 1단계 — 무차원화

핵전하 $Ze$ 와 전자(환산 질량 $\mu$)의 퍼텐셜은 $V=-Zk/r$ ($k=e^2/4\pi\varepsilon_0$)이다. 속박 상태 $E<0$ 에서 $\kappa=\sqrt{-2\mu E}/\hbar$ 로 두고 $\rho=2\kappa r$ 로 바꾸면

$$
\begin{aligned}&\frac{d^2u}{d\rho^2}=\left[\frac14-\frac{\lambda}{\rho}+\frac{l(l+1)}{\rho^2}\right]u\\&\lambda=\frac{Z}{\kappa a_\mu},\quad a_\mu=\frac{\hbar^2}{\mu k}\end{aligned}
$$

이다. 에너지는 이제 $\lambda$ 하나에 들어 있다. **에너지를 묻는 것은 어떤 $\lambda$ 에서 두 경계 조건을 함께 만족하는 해가 있는가를 묻는 것**이다.

#### 2단계 — 두 끝의 꼴 떼어 내기

- $\rho\to\infty$: $u''\approx u/4$ 이므로 $u\approx e^{\pm\rho/2}$. 정규화를 위해 $e^{-\rho/2}$ 만 남긴다.
- $\rho\to0$: 디딤돌 4에서 $u\approx\rho^{l+1}$.

두 꼴을 떼어 낸 나머지를 $w(\rho)$ 라 하고 $u=\rho^{l+1}e^{-\rho/2}w(\rho)$ 를 넣어 정리하면

$$
\rho\,w''+(2l+2-\rho)\,w'+(\lambda-l-1)\,w=0
$$

이 남는다. 원점에서 유한한 해를 거듭제곱 급수로 찾는다.

#### 3단계 — 급수와 점화식

$w=\sum_{j\ge0}c_j\rho^j$ 를 넣고 $\rho^j$ 의 계수를 모으면($\rho w''$ 와 $(2l+2)w'$ 는 $\rho^{j}$ 에 $c_{j+1}$ 을, $-\rho w'$ 와 상수 항은 $c_j$ 를 준다)

$$
\begin{aligned}
&(j+1)(j+2l+2)\,c_{j+1}=(j+l+1-\lambda)\,c_j\\
&\Rightarrow\ c_{j+1}=\frac{j+l+1-\lambda}{(j+1)(j+2l+2)}\,c_j
\end{aligned}
$$

#### 4단계 — 끊기지 않으면 발산한다

어떤 $j$ 에서도 분자가 0 이 되지 않으면 급수는 끝없이 이어지고, 큰 $j$ 에서 $c_{j+1}/c_j\to1/j$ 이다. 이것은 $e^{\rho}=\sum\rho^j/j!$ 의 계수 비 $1/(j+1)$ 와 같은 자람이므로(「1차원 퍼텐셜 문제」의 급수 점근 비교), 큰 $\rho$ 에서 $w\sim e^{\rho}$, 곧

$$
u\sim\rho^{l+1}e^{-\rho/2}e^{\rho}=\rho^{l+1}e^{+\rho/2}
$$

로 발산한다. 2단계에서 버린 $e^{+\rho/2}$ 가 급수 속에 숨어서 되돌아온 것이다. 원점에서 바르게 출발한 해가 무한대에서는 어김없이 폭발한다.

<!-- fig:qmech-6-series-divergence -->

#### 5단계 — 끊김 조건이 양자화이다

발산을 막는 유일한 길은 급수가 다항식으로 끊기는 것, 곧 어떤 $j=n_r$ ($n_r=0,1,2,\dots$)에서 분자가 0 이 되는 것이다.

$$
\lambda=n_r+l+1\equiv n,\qquad n=1,2,3,\dots,\quad l\le n-1
$$

$\lambda=Z/(\kappa a_\mu)=n$ 이므로 $\kappa=Z/(na_\mu)$, 그리고

$$
\boxed{\begin{aligned}E_n&=-\frac{\hbar^2\kappa^2}{2\mu}=-\frac{Z^2}{n^2}\frac{\hbar^2}{2\mu a_\mu^2}\\&=-\frac{\mu c^2(Z\alpha)^2}{2n^2}\end{aligned}}
$$

이다. $\mu=m_e$, $Z=1$ 이면 $E_n=-E_\mathrm{R}/n^2=-13.6\ \mathrm{eV}/n^2$ 이다. 정수 $n_r=n-l-1$ 은 다항식 $w$ 의 차수, 곧 **지름 마디의 수**이다. 양자화를 만든 것은 쿨롱 퍼텐셜 자체가 아니라 '원점에서 유한, 무한대에서 0' 이라는 **두 경계 조건의 동시 만족**이다. 아무 $E$ 에서나 한쪽 조건은 맞출 수 있지만 둘을 함께 맞추는 $E$ 는 띄엄띄엄하다.

<!-- fig:qmech-6-shooting -->

<!-- sim:mj-radial-shooting -->

다섯 단계에서 한 일과 얻은 것을 차례로 적으면 이렇다.

| 단계 | 하는 일 | 쓰는 것 | 얻는 것 |
|---|---|---|---|
| 1 | 무차원화 | $\rho=2\kappa r$ | 에너지가 $\lambda=Z/(\kappa a_\mu)$ 하나에 모인다 |
| 2 | 두 끝의 꼴 떼어 내기 | $u=\rho^{l+1}e^{-\rho/2}w$ | $w$ 의 방정식 |
| 3 | 급수 대입 | $w=\sum c_j\rho^j$ | $c_{j+1}$ 과 $c_j$ 의 점화식 |
| 4 | 큰 $j$ 의 계수 비 살피기 | $c_{j+1}/c_j\to1/j$ | 급수가 끊겨야 한다는 결론 |
| 5 | 끊김 조건 | $\lambda=n_r+l+1=n$ | 띄엄띄엄한 $E_n$, 차수 $n_r=n-l-1$ |

#### 지름 함수의 일반 꼴과 라게르 버금 다항식

끊긴 다항식 $w$ 는 **라게르 버금 다항식(associated Laguerre polynomial)** 이다. 이 책은 수학 도구 8 과 같은 정의 관례를 쓴다.

$$
\begin{aligned}&L_k^{\alpha}(x)=\sum_{j=0}^{k}(-1)^j\binom{k+\alpha}{k-j}\frac{x^j}{j!}\\&L_0^\alpha=1,\quad L_1^\alpha=1+\alpha-x\end{aligned}
$$

(같은 다항식을 $L_{n+l}^{2l+1}$ 처럼 다른 첨자와 부호로 쓰는 오래된 관례도 있다. 차수가 $n-l-1$ 이라는 것은 관례와 무관하다.) 이 관례에서 정규화된 지름 함수는

$$
\begin{aligned}
R_{nl}(r)&=N_{nl}\,\rho^l e^{-\rho/2}L_{n-l-1}^{2l+1}(\rho),\qquad \rho=\frac{2Zr}{na_\mu}\\
N_{nl}&=\sqrt{\left(\frac{2Z}{na_\mu}\right)^3\frac{(n-l-1)!}{2n\,(n+l)!}}
\end{aligned}
$$

이다. $\rho=2\kappa r$ 이 $n$ 마다 다른 눈금($2Zr/na_\mu$)이라는 점을 놓치지 말자. $n$ 이 클수록 지수 감쇠가 느려져 오비탈이 커진다. 구체적인 $R_{1s}$, $R_{2s}$, …의 표와 모양은 물리화학 8 ⑨를 보고, 여기서는 점화식으로 직접 만들어 본다.

#### 예제 4 — 점화식으로 4p 지름 함수 만들기

(1) $n=4$, $l=1$ 에서 점화식으로 $w(\rho)$ 를 만드시오($c_0=1$). (2) 라게르 버금 다항식 $L_2^3$ 과 비교하시오. (3) 수소 4p 의 지름 마디의 위치를 $a_0$ 와 pm 단위로 구하시오($\mu\approx m_e$, $a_0=52.92\ \mathrm{pm}$).

**풀이**
(1) $\lambda=4$, $l=1$: $c_{j+1}=\dfrac{j-2}{(j+1)(j+4)}c_j$.
$c_1=\dfrac{-2}{1\cdot4}=-\dfrac12$, $c_2=\dfrac{-1}{2\cdot5}\left(-\dfrac12\right)=\dfrac{1}{20}$, $c_3=\dfrac{0}{3\cdot6}c_2=0$ (끊김).
$w=1-\dfrac{\rho}{2}+\dfrac{\rho^2}{20}$.
(2) $L_2^3(x)=\binom{5}{2}-\binom{5}{1}x+\dfrac{x^2}{2}=10-5x+\dfrac{x^2}{2}=10\,w$. 상수배만 다르다.
(3) $\rho^2-10\rho+20=0$ → $\rho=5\pm\sqrt5=2.764,\ 7.236$. $\rho=2r/(4a_0)=r/2a_0$ 이므로 $r=5.53a_0=293\ \mathrm{pm}$, $r=14.47a_0=766\ \mathrm{pm}$.

<!-- fig:qmech-6-4p-radial -->

**점검** 마디 수 2 $=n-l-1$. 다항식이 2차에서 끊긴 것($c_3=0$)이 바로 끊김 조건 $\lambda=n_r+l+1=2+1+1$ 이다.

#### 예제 5 — 무거운 수소꼴 이온에서 $\alpha$ 근사가 무너진다

(1) 비리얼 정리(⑤)의 결과 $\langle T\rangle=-E_n$ 을 써서 $\langle v^2\rangle/c^2$ 을 $Z\alpha$ 와 $n$ 으로 나타내시오($\mu\approx m_e$).
(2) 전자 하나만 남은 우라늄 이온 $\mathrm{U^{91+}}$ ($Z=92$)의 1s 에너지를 이 단원의 식으로 구하고 $\langle v^2\rangle/c^2$ 를 구하시오.

**풀이**
(1) $\tfrac12m_e\langle v^2\rangle=\dfrac{m_ec^2(Z\alpha)^2}{2n^2}$ → $\dfrac{\langle v^2\rangle}{c^2}=\dfrac{(Z\alpha)^2}{n^2}$.
(2) $E_1=-13.61\times92^2=-1.15\times10^5\ \mathrm{eV}=-115\ \mathrm{keV}$. $Z\alpha=92/137.04=0.671$ 이므로 $\langle v^2\rangle/c^2=0.451$.

**의미** 수소($Z=1$)에서 $\langle v^2\rangle/c^2=5.3\times10^{-5}$ 이라 상대론은 작은 보정이었다. 그러나 $Z=92$ 에서는 전자가 광속의 약 3분의 2로 움직여 비상대론적 풀이 자체가 맞지 않는다. 디랙 방정식은 점 핵에서 $E_1=m_ec^2\big[\sqrt{1-(Z\alpha)^2}-1\big]\approx-132\ \mathrm{keV}$ 를 주어 15 % 가량 더 깊다. 무거운 원자의 안쪽 전자에서 상대론 효과가 화학적 성질(금의 색, 수은의 액체 상태)에까지 미치는 까닭이다.

#### ✔ 바로 확인

1. 점화식에서 $n=3$, $l=0$ 이면 $c_1$, $c_2$ 는? ($c_0=1$)
2. (O/X) 급수가 끊기지 않아도 원점에서 출발한 해는 큰 $\rho$ 에서 $e^{-\rho/2}$ 로 줄어든다.
3. $n=5$, $l=2$ 상태의 지름 마디 수는?
4. $\mathrm{Li^{2+}}$ 의 바닥 준위 에너지는 몇 eV 인가? ($\mu\approx m_e$)

<details>
<summary>정답</summary>

1. $c_1=-1$, $c_2=\tfrac16$ — $c_{j+1}=\dfrac{j-2}{(j+1)(j+2)}c_j$. $w=1-\rho+\rho^2/6$.
2. X — 계수 비가 $1/j$ 로 가서 $w\sim e^{\rho}$, $u\sim e^{+\rho/2}$ 로 발산한다.
3. 2개 — $n-l-1$.
4. $-122\ \mathrm{eV}$ — $-13.61\times9$.

</details>

### ④ 에너지 준위와 $n^2$ 축퇴 — 쿨롱 퍼텐셜의 숨은 대칭

#### 축퇴도 세기

③에서 에너지는 $n=n_r+l+1$ 에만 의존한다. 한 $n$ 에 $l=0,\dots,n-1$ 이 허용되고 각 $l$ 에 $2l+1$ 개의 $m$ 이 있으므로

$$
g_n=\sum_{l=0}^{n-1}(2l+1)=n^2
$$

이다(스핀까지 세면 $2n^2$). 이 가운데 같은 $l$ 안의 $(2l+1)$ 겹은 ①에서 본 대로 구 대칭의 결과이다. 그러나 **서로 다른 $l$ 이 같은 에너지를 갖는 것**은 구 대칭으로 설명되지 않는다. ②의 구형 우물에서는 $2s$ 와 $1d$ 가 같지 않았다. 지름 방정식은 $l$ 마다 다른 방정식($V_\text{eff}$ 가 다르다)이므로, 서로 다른 $l$ 의 고유값이 정확히 겹치는 것은 일반적으로 기대할 수 없다.

| 퍼텐셜 | 에너지가 의존하는 조합 | 같은 에너지에 묶이는 $l$ | 한 준위의 축퇴도 |
|---|---|---|---|
| 일반적인 $V(r)$ (구형 우물 등) | $(N,l)$ 따로 | 하나의 $l$ | $2l+1$ |
| 쿨롱 $-Zk/r$ | $n=n_r+l+1$ | $l=0,1,\dots,n-1$ | $n^2$ |
| 등방 진동자 $\tfrac12\mu\omega^2r^2$ | $N=2n_r+l$ | $l=N,N-2,\dots,1$ 또는 $0$ | $\tfrac12(N+1)(N+2)$ |

이 '우연한' 축퇴를 만드는 퍼텐셜이 바로 고전역학 「중심력과 궤도 운동」의 **베르트랑 정리**에서 모든 속박 궤도가 닫히는 두 힘, 역제곱 인력과 선형 복원력이다. 고전역학에서 궤도가 닫히는 까닭은 각운동량 말고도 보존되는 양(쿨롱은 라플라스–룽게–렌츠 벡터)이 하나 더 있기 때문이었다. 양자역학에서 그 보존량은 **$\hat H$ 와 교환하지만 $\hat L^2$ 과는 교환하지 않는 연산자**가 되고, 그런 연산자는 같은 에너지 안에서 $l$ 을 바꾸는 사다리 노릇을 한다. 그러니 다른 $l$ 끼리 축퇴할 수밖에 없다.

<!-- fig:qmech-6-closed-orbits -->

> [!NOTE]
> **맛보기 — 양자 라플라스–룽게–렌츠 벡터** 여기서 $k=e^2/4\pi\varepsilon_0$ 는 쿨롱 상수(단위 J·m, ②의 파수 $k$ 와 다른 양)이다. 고전 벡터 $\mathbf A=\mathbf p\times\mathbf L-\mu Zk\,\hat{\mathbf r}$ ($\hat{\mathbf r}$ 은 단위 벡터, $\mathbf A$ 의 단위는 $\mathrm{kg^2\,m^3/s^2}$)의 양자판은 $\hat{\mathbf p}\times\hat{\mathbf L}$ 이 에르미트가 아니므로 대칭화한
> $$
> \begin{aligned}\hat{\mathbf A}=&\ \frac12\left(\hat{\mathbf p}\times\hat{\mathbf L}-\hat{\mathbf L}\times\hat{\mathbf p}\right)\\&-\mu Zk\,\frac{\mathbf r}{r}\end{aligned}
> $$
> 이다. 이것은 $[\hat{\mathbf A},\hat H]=0$, $\hat{\mathbf A}\cdot\hat{\mathbf L}=0$ 을 만족하고, $\hat A^2=2\mu\hat H(\hat L^2+\hbar^2)+\mu^2Z^2k^2$ 이다. 속박 준위($E<0$) 안에서 $\hat{\mathbf M}=\hat{\mathbf A}/\sqrt{-2\mu E}$ 로 두면 $\hat{\mathbf J}_\pm=\tfrac12(\hat{\mathbf L}\pm\hat{\mathbf M})$ 이 서로 교환하는 두 각운동량이 되고(4차원 회전군 SO(4)의 생성원), $\hat{\mathbf A}\cdot\hat{\mathbf L}=0$ 에서 $\hat J_+^2=\hat J_-^2=\hbar^2j(j+1)$ 이다. 위 식들을 정리하면
> $$
> -\frac{\mu Z^2k^2}{2E}=\hbar^2(2j+1)^2
> $$
> 곧 $n=2j+1$, $E_n=-\mu Z^2k^2/2\hbar^2n^2$ 이 미분방정식 없이 나오고, 축퇴도는 두 각운동량의 상태 수의 곱 $(2j+1)^2=n^2$ 이다. 파울리가 1926년 행렬 역학으로 수소 스펙트럼을 처음 얻은 길이 이것이다. 진동자의 숨은 대칭은 SU(3)이다.

#### 숨은 대칭이 깨지면

축퇴가 대칭에서 오므로, 대칭을 깨는 것은 무엇이든 축퇴를 푼다.

| 대칭을 깨는 것 | 무엇이 달라지나 | 준위에 생기는 일 | 다루는 곳 |
|---|---|---|---|
| 퍼텐셜이 $1/r$ 에서 벗어남(다전자 원자의 가려막기) | 안쪽 전자가 가려 핵 근처에서는 $-Zk/r$, 멀리서는 $-k/r$ 에 가까워진다 | 핵 근처로 **침투**하는 낮은 $l$ 상태가 더 깊이 내려가 $ns<np<nd$ | 「동일 입자」, 물리화학 9 |
| 상대론과 스핀–궤도 결합 | 실제 수소에 $\alpha^2$ 배 정도의 보정이 더해진다 | 더 잔 갈라짐(**미세 구조**) | 상태 세기는 「스핀과 각운동량의 덧셈」, 크기는 「시간 무관 섭동 이론」 |
| 외부 장: 전기장(슈타르크 효과), 자기장(제이만 효과) | 방향 대칭이 깨진다 | $m$ 축퇴까지 풀린다 | 「시간 무관 섭동 이론」 |

디랙 방정식에서도 $2s_{1/2}$ 와 $2p_{1/2}$ 는 같지만, 양자 전기역학의 램 이동이 그것마저 갈라 놓는다. 표의 첫째와 셋째 경우를 $n=3$ 에 차례로 적용하면 다음 그림처럼 된다.

<!-- fig:qmech-6-degeneracy-lifting -->

#### 예제 6 — 3차원 등방 진동자를 구면 좌표로 풀면

「조화 진동자와 연산자 방법」에서 3차원 등방 진동자를 직교 좌표로 풀어 $E=(n_x+n_y+n_z+\tfrac32)\hbar\omega$, 축퇴도 $\tfrac12(N+1)(N+2)$ 를 얻었다($N=n_x+n_y+n_z$).
(1) 지름 방정식에서 원점·무한대의 꼴을 떼어 내면 $u=r^{l+1}e^{-r^2/2x_0^2}w(r^2)$ 이고, 끊김 조건이 $E=(2n_r+l+\tfrac32)\hbar\omega$ 를 준다($x_0=\sqrt{\hbar/\mu\omega}$). $N=2$, $N=3$ 준위에 들어가는 $(n_r,l)$ 을 모두 쓰고 축퇴도를 확인하시오.
(2) 직교 좌표에서 $N=1$ 의 세 상태 $\lvert100\rangle$, $\lvert010\rangle$, $\lvert001\rangle$ 이 구면 좌표의 어떤 상태인지 쓰시오.
(3) $N=2$ 에 $l=1$ 이 없는 까닭을 반전성으로 설명하시오.

**풀이**
(1) $N=2n_r+l$. $N=2$: $(n_r,l)=(1,0)$, $(0,2)$ → $1+5=6$. $N=3$: $(1,1)$, $(0,3)$ → $3+7=10$. 공식 $\tfrac12(3)(4)=6$, $\tfrac12(4)(5)=10$ 과 맞는다.
(2) $N=1$ 은 $(n_r,l)=(0,1)$ 하나뿐이므로 세 상태는 $l=1$ 의 세 $m$ 상태를 섞은 것이다. $\psi_{100}\propto xe^{-r^2/2x_0^2}$ 은 $x/r\propto(Y_1^{-1}-Y_1^{1})$ 꼴이고, $\psi_{001}\propto z\,e^{-r^2/2x_0^2}$ 은 $Y_1^0$ 이다.
(3) 직교 좌표 상태의 반전성은 $(-1)^{n_x+n_y+n_z}=(-1)^N$ 이고 구면 좌표 상태는 $(-1)^l$ 이다. $N=2$ 는 짝이므로 홀인 $l=1$ 이 들어갈 수 없다. 그래서 $l$ 은 $N$ 에서 2씩 내려간다.

**의미** 진동자는 $l$ 이 2씩 다른 상태끼리, 쿨롱은 $l$ 이 1씩 다른 모든 상태끼리 축퇴한다. 두 퍼텐셜의 숨은 대칭이 다르다(SU(3) 대 SO(4)). 원자핵의 껍질 모형은 이 진동자와 ②의 구형 우물 사이의 퍼텐셜을 쓴다.

<!-- fig:qmech-6-degeneracy-compare -->

#### ✔ 바로 확인

1. 수소 원자의 $n=5$ 준위의 공간 상태 수와 스핀까지 센 상태 수는?
2. (O/X) 구 대칭인 퍼텐셜이면 언제나 2s 와 2p 가 같은 에너지를 가진다.
3. 3차원 등방 진동자의 $N=4$ 준위에 들어가는 $l$ 값을 모두 쓰시오.
4. 빈칸: 쿨롱 문제에서 $\hat H$ 와 교환하면서 같은 에너지 안에서 $l$ 을 바꾸는 보존량은 (    ) 벡터이다.

<details>
<summary>정답</summary>

1. 25, 50
2. X — 그 축퇴는 $1/r$ 퍼텐셜에만 있다. 구 대칭은 같은 $l$ 안의 $2l+1$ 겹만 보장한다.
3. $l=4,2,0$ — 축퇴도 $9+5+1=15=\tfrac12(5)(6)$.
4. 라플라스–룽게–렌츠

</details>

### ⑤ 파동 함수와 기댓값 — 적분 없이 구하는 $\langle r^s\rangle$

지름 분포 함수 $P(r)=\lvert u\rvert^2=r^2R_{nl}^2$ 의 그림, 가장 그럴듯한 반지름, 침투는 물리화학 8 ⑨에서 다루었다. 여기서는 그 표에 결과로만 나온 기댓값들이 **어디서 오는지**를 세 가지 일반 정리로 유도한다. 결과를 먼저 모아 둔다($a=a_\mu/Z$ 로 줄여 쓴다. ②의 우물 반지름 $a$ 와 다른 양이다).

| 기댓값 | 결과 | 유도 방법 | 쓰이는 곳 |
|---|---|---|---|
| $\langle 1/r\rangle$ | $\dfrac{1}{n^2a}$ | 비리얼 정리 | 퍼텐셜 에너지, 가려막기 |
| $\langle 1/r^2\rangle$ | $\dfrac{1}{n^3(l+\frac12)a^2}$ | 파인만–헬만 정리 | 상대론 보정(미세 구조) |
| $\langle 1/r^3\rangle$ | $\dfrac{1}{n^3l(l+\frac12)(l+1)a^3}$ ($l\ge1$) | 크라머르스 관계 | 스핀–궤도 결합 |
| $\langle r\rangle$ | $\dfrac{a}{2}\left[3n^2-l(l+1)\right]$ | 크라머르스 관계 | 원자 크기 |
| $\langle r^2\rangle$ | $\dfrac{a^2n^2}{2}\left[5n^2+1-3l(l+1)\right]$ | 크라머르스 관계 | 반자성, 편극률 어림 |

$\langle 1/r\rangle$ 은 $n$ 에만, $\langle 1/r^2\rangle$ 은 $l$ 에도 의존한다. 그래서 퍼텐셜 에너지(곧 전체 에너지)는 $l$ 축퇴를 지키지만, $1/r^2$ 꼴의 보정(상대론)은 $l$ 축퇴를 푼다. 「시간 무관 섭동 이론」에서 이 표를 그대로 쓴다.

#### 정리 1 — 3차원 비리얼 정리

정상 상태에서는 시간에 무관한 어떤 연산자 $\hat Q$ 에 대해서도 $\langle[\hat H,\hat Q]\rangle=0$ 이다($\hat H\lvert\psi\rangle=E\lvert\psi\rangle$ 을 양쪽에 쓰면 $E\langle Q\rangle-E\langle Q\rangle$). $\hat Q=\hat{\mathbf r}\cdot\hat{\mathbf p}$ 를 고르면 「양자역학의 형식 체계」의 교환자 규칙($[\hat x_i,\hat p_j]=i\hbar\delta_{ij}$, $[\hat p_i,f(\mathbf r)]=-i\hbar\,\partial_if$)으로

$$
\begin{aligned}
[\hat H,\hat{\mathbf r}\cdot\hat{\mathbf p}]&=\left[\frac{\hat p^2}{2m},\hat{\mathbf r}\cdot\hat{\mathbf p}\right]+[V,\hat{\mathbf r}\cdot\hat{\mathbf p}]\\
&=-2i\hbar\,\hat T+i\hbar\,\mathbf r\cdot\nabla V
\end{aligned}
$$

이므로 $2\langle T\rangle=\langle\mathbf r\cdot\nabla V\rangle$ 이다(「조화 진동자와 연산자 방법」의 1차원 비리얼 관계의 3차원판). $V=-Zk/r$ 이면 $\mathbf r\cdot\nabla V=Zk/r=-V$ 이므로

$$
2\langle T\rangle=-\langle V\rangle,\qquad E_n=\tfrac12\langle V\rangle=-\langle T\rangle
$$

이고, $\langle V\rangle=-Zk\langle1/r\rangle=2E_n$ 에서 $\langle1/r\rangle=Z/n^2a_\mu$ 를 얻는다. 같은 결과를 핵전하 $Z$ 를 매개변수로 보는 다음 정리로도 얻을 수 있다.

#### 정리 2 — 파인만–헬만 정리

해밀토니안이 매개변수 $\lambda$ 에 의존하고 $\hat H(\lambda)\lvert\psi\rangle=E(\lambda)\lvert\psi\rangle$, $\langle\psi\vert\psi\rangle=1$ 이면

$$
\frac{dE}{d\lambda}=\left\langle\psi\middle\vert\frac{\partial\hat H}{\partial\lambda}\middle\vert\psi\right\rangle
$$

이다. 증명: $E=\langle\psi\vert\hat H\vert\psi\rangle$ 을 미분하면 $\langle\partial_\lambda\psi\vert\hat H\vert\psi\rangle+\langle\psi\vert\hat H\vert\partial_\lambda\psi\rangle=E\,\partial_\lambda\langle\psi\vert\psi\rangle=0$ 이 남아 $\partial_\lambda\hat H$ 항만 남는다.

**$\langle1/r^2\rangle$** 지름 방정식의 해밀토니안 $\hat H_l=\hat p_r^2/2\mu+\hbar^2l(l+1)/2\mu r^2-Zk/r$ 에서 $l$ 을 연속 매개변수로 본다(지름 방정식은 어떤 실수 $l$ 에서도 풀린다). $\partial\hat H_l/\partial l=\hbar^2(2l+1)/2\mu r^2$ 이고, $n_r$ 을 고정하면 $n=n_r+l+1$ 이므로 $\partial E/\partial l=\partial E/\partial n=Z^2\hbar^2/\mu a_\mu^2n^3$ 이다.

$$
\begin{aligned}&\frac{\hbar^2(2l+1)}{2\mu}\left\langle\frac{1}{r^2}\right\rangle=\frac{Z^2\hbar^2}{\mu a_\mu^2n^3}\\&\Rightarrow\ \left\langle\frac{1}{r^2}\right\rangle=\frac{Z^2}{n^3(l+\frac12)a_\mu^2}\end{aligned}
$$

#### 정리 3 — 크라머르스 관계

지름 방정식에 $r^su'$ 와 $r^{s-1}u$ 를 곱해 적분하고 부분 적분을 거듭하면(경계항은 $u(0)=0$, $u(\infty)=0$ 덕분에 대부분 사라진다. 뼈대는 문제 19), 이웃한 세 거듭제곱의 기댓값 사이에 다음 관계가 나온다.

$$
\begin{aligned}
&\frac{s+1}{n^2}\langle r^s\rangle-(2s+1)\,a\,\langle r^{s-1}\rangle\\
&\quad+\frac{s}{4}\left[(2l+1)^2-s^2\right]a^2\langle r^{s-2}\rangle=0
\end{aligned}
$$

$s=0$ 에 넣으면 $\langle1/r\rangle=1/n^2a$ 가 다시 나온다. $s=1$ 이면 $(2l+1)^2-1=4l(l+1)$ 이므로

$$
\begin{aligned}&\frac{2}{n^2}\langle r\rangle=3a-l(l+1)\,a^2\cdot\frac{1}{n^2a}\\&\Rightarrow\ \langle r\rangle=\frac a2\left[3n^2-l(l+1)\right]\end{aligned}
$$

이다. $s=2$ 와 $s=-1$ 까지 함께 적으면, $s$ 마다 이미 아는 기댓값에서 새 기댓값이 하나씩 나온다.

| $s$ | 이미 아는 것 | 새로 얻는 것 |
|---|---|---|
| $-1$ ($l\ge1$) | $\langle1/r^2\rangle$ | $\langle1/r^3\rangle=\langle1/r^2\rangle/[l(l+1)a]$ |
| $0$ | $\langle r^0\rangle=1$ (정규화) | $\langle1/r\rangle$ |
| $1$ | $\langle r^0\rangle=1$, $\langle1/r\rangle$ | $\langle r\rangle$ |
| $2$ | $\langle r^0\rangle=1$, $\langle r\rangle$ | $\langle r^2\rangle$ |

비리얼 정리로 얻은 $\langle1/r\rangle$ 과, 파인만–헬만 정리에서 미분 한 번으로 얻은 $\langle1/r^2\rangle$ 만 있으면 모든 거듭제곱이 사다리처럼 이어진다.

#### 예제 7 — 수소 1s 의 불확정성 곱

수소 1s ($a=a_0$)에서 $\langle r^2\rangle=3a_0^2$, $\langle T\rangle=E_\mathrm{R}=\hbar^2/2m_ea_0^2$ 이다. 구 대칭을 써서 $\sigma_x$, $\sigma_{p_x}$ 를 구하고 $\sigma_x\sigma_{p_x}$ 를 $\hbar/2$ 와 비교하시오.

**풀이** 구 대칭이므로 $\langle x\rangle=\langle p_x\rangle=0$, $\langle x^2\rangle=\tfrac13\langle r^2\rangle=a_0^2$ → $\sigma_x=a_0$.
$\langle p^2\rangle=2m_e\langle T\rangle=\hbar^2/a_0^2$, $\langle p_x^2\rangle=\hbar^2/3a_0^2$ → $\sigma_{p_x}=\hbar/\sqrt3\,a_0$.
$\sigma_x\sigma_{p_x}=\hbar/\sqrt3=0.577\hbar>0.5\hbar$.

**의미** 바닥 상태는 불확정성의 하한에 가깝지만 등호는 아니다(등호는 가우스 함수, 1s 는 $e^{-r}$). 반대로 '원자 크기 $\sim\sigma_x$, 운동량 $\sim\hbar/\sigma_x$' 로 에너지 $\hbar^2/2m\sigma^2-k/\sigma$ 를 최소화하면 $\sigma=a_0$, $E=-E_\mathrm{R}$ 이 나오는데, 이 어림이 정확한 답과 같아진 것은 운이 좋은 경우이다. 원자가 붕괴하지 않는 까닭이 불확정성이라는 것은 이 정도 수준에서 맞다.

#### 예제 8 — 원 궤도 뤼드베리 상태와 대응 원리

$l=n-1$ 인 상태(지름 마디가 없는 '원 궤도' 상태)에 대하여
(1) 표의 식으로 $\langle r\rangle$, $\langle r^2\rangle$ 을 구하고 $\sigma_r/\langle r\rangle=1/\sqrt{2n+1}$ 임을 보이시오.
(2) 수소에서 $n=50$ 일 때 $\langle r\rangle$ (μm), $\sigma_r/\langle r\rangle$, 결합 에너지를 구하시오.

**풀이**
(1) $l(l+1)=n(n-1)$ 을 넣으면 $\langle r\rangle=\dfrac a2(2n^2+n)=n(n+\tfrac12)a$, $\langle r^2\rangle=\dfrac{a^2n^2}{2}(2n^2+3n+1)=n^2(n+1)(n+\tfrac12)a^2$.
$\sigma_r^2=n^2(n+\tfrac12)a^2\left[(n+1)-(n+\tfrac12)\right]=\tfrac12n^2(n+\tfrac12)a^2$, 따라서 $\dfrac{\sigma_r}{\langle r\rangle}=\dfrac{\sqrt{(n+\frac12)/2}}{n+\frac12}=\dfrac{1}{\sqrt{2n+1}}$.
(2) $\langle r\rangle=50\times50.5\times52.92\ \mathrm{pm}=1.34\times10^5\ \mathrm{pm}=0.134\ \mu\mathrm{m}$, $\sigma_r/\langle r\rangle=1/\sqrt{101}=0.0995$, 결합 에너지 $13.61/2500=5.44\ \mathrm{meV}$.

**의미** $n$ 이 커지면 전자 구름이 반지름 $n^2a$ 의 얇은 고리로 좁아진다. 이것이 보어 모형의 원 궤도가 $n\to\infty$ 에서 정당해지는 대응 원리의 모습이다. $n=50$ 원자는 바이러스만 한 크기에, 실온의 열에너지(25 meV)보다 작은 결합 에너지를 가진다.

<!-- fig:qmech-6-circular-rings -->

#### 예제 9 — 같은 껍질, 다른 퍼짐

수소 $n=3$ 의 3s, 3p, 3d 에 대해 크라머르스 관계의 결과로 $\langle r^2\rangle$ 과 $\sigma_r=\sqrt{\langle r^2\rangle-\langle r\rangle^2}$ 을 $a_0$ 단위로 구하시오.

**풀이** $\langle r\rangle=\tfrac12(27-l(l+1))$: 13.5, 12.5, 10.5. $\langle r^2\rangle=\tfrac92(46-3l(l+1))$: 3s $207$, 3p $180$, 3d $126$.
$\sigma_r$: 3s $\sqrt{207-182.25}=4.97$, 3p $\sqrt{180-156.25}=4.87$, 3d $\sqrt{126-110.25}=3.97$ ($a_0$).

**의미** 3s 는 평균이 크고 퍼짐도 크다. 지름 마디 둘을 사이에 둔 세 봉우리가 안쪽(침투)과 바깥쪽으로 함께 뻗기 때문이다. 3d 는 마디가 없어 가장 좁다. 평균값 하나만으로는 '침투'를 볼 수 없고, 분포의 폭이나 안쪽 꼬리를 보아야 한다.

<!-- fig:qmech-6-n3-spread -->

#### ✔ 바로 확인

1. 수소 2s 와 2p 의 $\langle1/r\rangle$ 은 각각 $1/a_0$ 의 몇 배인가?
2. (O/X) 비리얼 정리에 따르면 수소 원자의 들뜬 상태에서는 $\langle T\rangle=-\tfrac12\langle V\rangle$ 이 성립하지 않는다.
3. $\mathrm{He^+}$ 1s 의 $\langle r\rangle$ 은 수소 1s 의 몇 배인가?
4. 파인만–헬만 정리를 핵전하 $Z$ 에 적용하면 $\partial E/\partial Z$ 는 어떤 기댓값에 비례하는가?

<details>
<summary>정답</summary>

1. 둘 다 $1/4$ — $\langle1/r\rangle=1/n^2a$ 는 $l$ 에 무관하다.
2. X — 모든 속박 정상 상태에서 성립한다.
3. $1/2$ 배 — $\langle r\rangle\propto a_\mu/Z$.
4. $\langle1/r\rangle$ — $\partial\hat H/\partial Z=-k/r$.

</details>

### ⑥ 수소꼴 이온, 환산 질량 효과와 특이 원자

#### 두 매개변수: $Z$ 와 $\mu$

③의 결과에 들어 있는 계의 성질은 핵전하 $Z$ 와 환산 질량 $\mu=m_1m_2/(m_1+m_2)$ 둘뿐이다(질량 중심 운동을 떼어 내는 일은 고전역학 4 ①과 물리화학 8 ①에서 했다). 그러므로 전자 하나와 점전하 하나로 된 계는 모두 같은 눈금 규칙을 따른다.

$$
\begin{aligned}&E_n=-\frac{\mu}{m_e}\,\frac{Z^2}{n^2}\,E_\mathrm{R}\\&a_\mu=\frac{m_e}{\mu}a_0,\qquad \langle r\rangle\propto\frac{a_\mu}{Z}\end{aligned}
$$

분광학에서는 이것을 뤼드베리 상수로 쓴다. 핵이 무한히 무거운 극한의 $R_\infty=109\,737.3\ \mathrm{cm^{-1}}$ 에 $\mu/m_e$ 를 곱한 $R_M=R_\infty\,\mu/m_e$ 가 각 원자의 값이고, 수소는 $R_\mathrm{H}=109\,677.6\ \mathrm{cm^{-1}}$ 이다.

| 계 | 구성 | $Z$ | $\mu/m_e$ | 크기 $a_\mu/Z$ | $\lvert E_1\rvert$ | $2p\to1s$ 빛 |
|---|---|---|---|---|---|---|
| 수소 | $e^-p$ | 1 | 0.99946 | 52.95 pm | 13.598 eV | 121.57 nm |
| 중수소 | $e^-d$ | 1 | 0.99973 | 52.93 pm | 13.602 eV | 121.54 nm |
| 헬륨 이온 $\mathrm{He^+}$ | $e^-\alpha$ | 2 | 0.99986 | 26.46 pm | 54.42 eV | 30.38 nm |
| 뮤온 수소 | $\mu^-p$ | 1 | 185.84 | 285 fm | 2.528 keV | 0.654 nm (X선) |
| 포지트로늄 | $e^-e^+$ | 1 | 0.5 | 105.8 pm | 6.803 eV | 243.0 nm |

(뮤온 질량 $m_\mu=206.77m_e$, 양성자 $1836.15m_e$, 중양성자 $3670.48m_e$, 알파 입자 $7294.30m_e$.)

같은 $1/r$ 퍼텐셜인데 표에서 가장 큰 계와 가장 작은 계(포지트로늄과 뮤온 수소)를 견주면 크기도 에너지도 약 370배 차이 난다. 뮤온 수소는 수소보다 186배 작고, 포지트로늄은 두 입자가 같은 질량이라 질량 중심이 한가운데에 있어 수소의 두 배 크기이다.

<!-- fig:qmech-6-hydrogenlike-sizes -->

#### 예제 10 — 뮤온 수소와 양성자의 크기

음의 뮤온이 양성자에 붙잡혀 뮤온 수소를 이룬다.
(1) $\mu/m_e$, 보어 반지름 $a_\mu$ (fm), 바닥 준위 에너지, $2p\to1s$ 광자의 에너지와 파장을 구하시오.
(2) 양성자를 반지름 $r_p\approx0.84\ \mathrm{fm}$ 인 구로 보고, 1s 에서 핵 안에 있을 확률을 $\tfrac43(r_p/a)^3$ 으로 어림해 보통 수소와 비교하시오. ($\lvert\psi_{1s}(0)\rvert^2=1/\pi a^3$)

**풀이**
(1) $\dfrac{\mu}{m_e}=\dfrac{206.77\times1836.15}{206.77+1836.15}=185.8$. $a_\mu=52\,918\ \mathrm{fm}/185.8=285\ \mathrm{fm}$.
$E_1=-185.8\times13.606\ \mathrm{eV}=-2.53\ \mathrm{keV}$. $2p\to1s$: $\tfrac34\times2528=1.90\ \mathrm{keV}$, $\lambda=1239.8/1896\ \mathrm{nm}=0.654\ \mathrm{nm}$.
(2) 뮤온 수소: $\tfrac43(0.84/285)^3=3.4\times10^{-8}$. 보통 수소: $\tfrac43(0.84/52\,946)^3=5.3\times10^{-15}$. 비는 $(185.8)^3\approx6.4\times10^6$.

**의미** 뮤온은 전자보다 수백만 배 더 자주 양성자 '속'에 있으므로, 양성자가 점이 아니라는 효과(1s 준위가 조금 올라간다)가 에너지에 수백만 배 크게 나타난다. 그래서 뮤온 수소의 $2s$–$2p$ 간격을 레이저로 재면 양성자 반지름을 아주 정밀하게 얻는다(STEP 5).

#### 점전하 모형이 무너질 때

뮤온을 무거운 핵에 붙이면 문제가 생긴다. 뮤온 납($Z=82$)의 1s 크기는 점전하 모형에서 $a_\mu/Z\approx(52\,918/206.8)/82\ \mathrm{fm}=3.1\ \mathrm{fm}$ 인데, 납 원자핵의 반지름은 약 $1.2A^{1/3}\ \mathrm{fm}\approx7\ \mathrm{fm}$ 이다. 뮤온이 핵 **안**에서 돈다. 핵 안의 퍼텐셜은 $1/r$ 이 아니라 거의 조화 진동자 꼴(균일하게 대전된 구 속의 전위, 일반물리학 8)이 되므로, 점전하 공식의 $E_1\approx-19\ \mathrm{MeV}$ 보다 결합이 훨씬 약하다(실측 약 10 MeV). 뮤온 원자 X선은 이렇게 원자핵의 전하 분포를 재는 도구가 된다. 이 단원의 식이 성립하는 조건은 '$a_\mu/Z\gg$ 핵 반지름'이다. 앞에서 다룬 세 계를 이 조건에 비추어 보면 이렇다.

| 계 | 크기 $a_\mu/Z$ | 핵 반지름 | 점전하 모형 |
|---|---|---|---|
| 수소 | $52\,946\ \mathrm{fm}$ | 약 $0.84\ \mathrm{fm}$ | 성립 |
| 뮤온 수소 | $285\ \mathrm{fm}$ | 약 $0.84\ \mathrm{fm}$ | 성립하지만, 핵 크기의 효과가 보통 수소보다 수백만 배 크다 |
| 뮤온 납 | $3.1\ \mathrm{fm}$ | 약 $7\ \mathrm{fm}$ | 무너진다 |

<!-- fig:qmech-6-nuclear-potential -->

#### 예제 11 — 헬륨 이온의 선과 포지트로늄의 선

(1) $\mathrm{He^+}$ 의 $n=4\to2$ 선과 수소의 라이먼 α 선($n=2\to1$)은 $\mu$ 를 무시하면 파장이 같음을 보이시오.
(2) 환산 질량을 넣어 두 선의 파장 차이를 pm 단위로 구하시오. ($R_\infty=109\,737.3\ \mathrm{cm^{-1}}$)
(3) 포지트로늄의 라이먼 α 선의 파장을 구하시오.

**풀이**
(1) $\mathrm{He^+}$: $\tilde\nu=4R\left(\tfrac14-\tfrac1{16}\right)=\tfrac34R$. 수소: $R\left(1-\tfrac14\right)=\tfrac34R$. 같다.
(2) $R_\mathrm{H}=R_\infty/(1+1/1836.15)=109\,677.6\ \mathrm{cm^{-1}}$, $R_\mathrm{He}=R_\infty/(1+1/7294.30)=109\,722.3\ \mathrm{cm^{-1}}$.
$\lambda_\mathrm{H}=4/(3R_\mathrm{H})=121.568\ \mathrm{nm}$, $\lambda_\mathrm{He^+}=4/(3R_\mathrm{He})=121.519\ \mathrm{nm}$, 차이 $49.5\ \mathrm{pm}$ (헬륨 이온 쪽이 짧다).
(3) $\mu=m_e/2$ 이므로 $R_\mathrm{Ps}=R_\infty/2$, $\lambda=\dfrac{4}{3}\cdot\dfrac{2}{R_\infty}=243.0\ \mathrm{nm}$ (에너지 $5.10\ \mathrm{eV}$).

**의미** (2)의 차이는 상대 크기 $4\times10^{-4}$ 로, 고분해능 분광기에는 뚜렷하다. 별빛에서 수소선과 헬륨 이온선을 구별할 수 있는 것은 오로지 환산 질량 덕분이다. 포지트로늄은 핵이 '흔들리는' 극단적인 경우로, 모든 선이 수소의 정확히 두 배 파장에 나타난다(실제로는 그 위에 수소보다 큰 미세 구조가 얹힌다).

#### ✔ 바로 확인

1. 중수소의 이온화 에너지는 수소보다 큰가, 작은가?
2. 포지트로늄의 $\langle r\rangle_{1s}$ (두 입자 사이 평균 거리)는 수소 1s 의 몇 배인가?
3. (O/X) 뮤온 수소의 에너지 준위는 수소 준위에 정확히 $m_\mu/m_e$ 를 곱한 것이다.
4. $\mathrm{Li^{2+}}$ 1s 의 크기는 수소 1s 의 약 몇 배인가?

<details>
<summary>정답</summary>

1. 크다 — $\mu$ 가 $m_e$ 에 더 가까워 $13.602>13.598\ \mathrm{eV}$.
2. 약 2배 — $a_\mu=2a_0$.
3. X — $m_\mu$ 가 아니라 환산 질량 $\mu=185.8m_e$ 을 곱한다(양성자도 크게 흔들린다).
4. 약 $1/3$ 배 — $a/Z$.

</details>

### ⑦ 스펙트럼과 선택 규칙 — 쌍극자 행렬 원소의 각 부분

#### 스펙트럼

준위 $n_2\to n_1$ 전이의 빛은 파수 $\tilde\nu=Z^2R_M\left(1/n_1^2-1/n_2^2\right)$ 을 가진다(라이먼 $n_1=1$, 발머 2, 파셴 3 계열; 결과와 준위 도식은 물리화학 8 ⑧). 물리학의 물음은 **어떤 상태 쌍 사이에서** 빛이 나오는가이다. 2p 와 1s 사이는 되지만 2s 와 1s 사이는 안 된다. 그 규칙을 유도한다.

빛의 파장(수백 nm)은 원자 크기(0.1 nm)보다 수천 배 길어서, 원자가 느끼는 빛의 전기장은 원자 위에서 거의 균일하다. 그러면 빛과 전자의 상호작용은 $-\mathbf d\cdot\mathbf E$ ($\mathbf d=-e\mathbf r$ 은 전기 쌍극자 모멘트)로 쓸 수 있고(**전기 쌍극자 근사**, 「시간 의존 섭동 이론과 빛–물질 상호작용」), 상태 $\lvert nlm\rangle\to\lvert n'l'm'\rangle$ 전이의 세기는 **쌍극자 행렬 원소**

$$
\langle n'l'm'\vert\hat{\mathbf r}\vert nlm\rangle
$$

의 크기 제곱에 비례한다. 이것이 0 이면 그 전이는 (이 근사에서) 일어나지 않는다. 전이율 자체(아인슈타인 $A$ 계수, 수명)는 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 계산하고, 여기서는 **언제 0 이 되는가**만 가린다.

#### 지름 부분과 각 부분으로 나누기

$\psi=R_{nl}Y_l^m$ 이고 $\mathbf r=r\,\hat{\mathbf r}$ 이므로 행렬 원소는 두 적분의 곱이다.

$$
\begin{aligned}
\langle n'l'm'\vert\hat{\mathbf r}\vert nlm\rangle&=\underbrace{\int_0^\infty R_{n'l'}R_{nl}\,r^3dr}_{\text{지름 적분}}\\
&\quad\times\underbrace{\int Y_{l'}^{m'*}\,\hat{\mathbf r}\,Y_l^m\,d\Omega}_{\text{각 적분}}
\end{aligned}
$$

지름 적분은 일반적으로 0 이 아니다(어떤 $n$, $n'$ 이든). **선택 규칙은 모두 각 적분에서 나온다.** 단위 벡터의 성분을 구면 조화 함수로 쓰면(콘던–쇼틀리 위상)

$$
\begin{aligned}
\frac zr&=\cos\theta=\sqrt{\frac{4\pi}{3}}\,Y_1^0\\
\frac{x\pm iy}{r}&=\sin\theta\,e^{\pm i\phi}=\mp\sqrt{\frac{8\pi}{3}}\,Y_1^{\pm1}
\end{aligned}
$$

이다. 빛의 쌍극자 연산자 자체가 '$l=1$ 짜리' 각 함수이다.

#### $\Delta m$ 규칙 — $\phi$ 적분, 또는 $\hat L_z$ 와의 교환자

$\phi$ 에 의존하는 부분만 모으면 $\int_0^{2\pi}e^{-im'\phi}e^{iq\phi}e^{im\phi}d\phi=2\pi\delta_{m',m+q}$ 이다($z$ 는 $q=0$, $x\pm iy$ 는 $q=\pm1$). 같은 결과를 교환자로 얻을 수도 있다. $\hat L_z=x\hat p_y-y\hat p_x$ 에서

$$
[\hat L_z,z]=0,\qquad[\hat L_z,x\pm iy]=\pm\hbar\,(x\pm iy)
$$

이므로, 양쪽에 $\langle n'l'm'\vert$, $\vert nlm\rangle$ 을 끼우면 $(m'-m)\hbar\langle z\rangle=0$, $(m'-m\mp1)\hbar\langle x\pm iy\rangle=0$ 이다. 따라서

$$
\begin{aligned}&\Delta m=0\ \ (z\ \text{편광, }\pi\ \text{전이})\\&\Delta m=\pm1\ \ (x\pm iy,\ \sigma^\pm\ \text{전이})\end{aligned}
$$

이고 그 밖의 $\Delta m$ 에서는 세 성분이 모두 0 이다. $\Delta m=0$ 전이의 빛은 $z$ 축 방향으로 선편광된 쌍극자 복사이고, $\Delta m=\pm1$ 은 $z$ 축 둘레로 도는 원편광이다. 원자가 잃은 $\hbar$ 의 $z$ 성분을 광자가 가져간다.

#### $\Delta l$ 규칙 — 반전성과 점화식

먼저 **반전성**. $\mathbf r\to-\mathbf r$ 에서 $Y_l^m\to(-1)^lY_l^m$, $\hat{\mathbf r}\to-\hat{\mathbf r}$ 이므로 각 적분의 피적분 함수는 $(-1)^{l+l'+1}$ 배가 된다. 적분 영역(구면 전체)이 반전에 대해 대칭이므로 $l+l'$ 이 짝수이면 적분은 0 이다. $\Delta l$ 은 홀수여야 한다($\Delta l=0$ 금지).

다음으로 **크기**. $\cos\theta$ 를 $Y_l^m$ 에 곱하면 이웃한 두 $l$ 만 나온다는 점화식이 있다(르장드르 함수의 점화식에서 온다. 수학 도구 8 ⑦).

$$
\begin{aligned}
\cos\theta\,Y_l^m&=\sqrt{\frac{(l+1)^2-m^2}{(2l+1)(2l+3)}}\,Y_{l+1}^m\\
&\quad+\sqrt{\frac{l^2-m^2}{(2l-1)(2l+1)}}\,Y_{l-1}^m
\end{aligned}
$$

$Y_{l'}^{m'*}$ 을 곱해 적분하면 정규 직교성 때문에 $l'=l\pm1$ 만 남는다. $\sin\theta\,e^{\pm i\phi}Y_l^m$ 도 같은 꼴의 점화식으로 $Y_{l\pm1}^{m\pm1}$ 만 준다(일반적으로 '$l=1$ 짜리 함수 × $Y_l$' 은 $l-1$, $l$, $l+1$ 성분만 갖고 반전성이 $l$ 을 지운다. 이 '각운동량의 덧셈'은 다음 단원의 주제이다). 결론은

$$
\boxed{\;\Delta l=\pm1,\qquad\Delta m=0,\pm1,\qquad\Delta n\ \text{제한 없음}\;}
$$

이다. 광자는 각운동량 1 의 입자이므로 원자의 각운동량이 정확히 한 단위 바뀌는 것과 맞는다. $\Delta n$ 에 제한이 없는 것은 지름 적분이 일반적으로 0 이 아니기 때문이다.

<!-- fig:qmech-6-angular-cancel -->

세 논증이 쓰는 성질과 각각이 지우는 행렬 원소는 다르다.

| 논증 | 쓰는 성질 | 0 이 되는 행렬 원소 |
|---|---|---|
| $\phi$ 적분(또는 $\hat L_z$ 와의 교환자) | $z$ 는 $q=0$, $x\pm iy$ 는 $q=\pm1$ | $m'\ne m+q$ 인 것 |
| 반전성 | $Y_l^m\to(-1)^lY_l^m$, $\hat{\mathbf r}\to-\hat{\mathbf r}$ | $l+l'$ 이 짝수인 것 |
| $Y_l^m$ 의 점화식 | 곱이 $Y_{l\pm1}$ 만으로 전개된다 | $l'\ne l\pm1$ 인 것 모두 |

<!-- fig:qmech-6-pi-sigma-radiation -->

#### 예제 12 — 2p→1s 쌍극자 행렬 원소

수소에서 $\langle100\vert z\vert210\rangle$ 을 계산하시오. ($R_{10}=2a_0^{-3/2}e^{-r/a_0}$, $R_{21}=\dfrac{1}{\sqrt{24}}a_0^{-3/2}\dfrac{r}{a_0}e^{-r/2a_0}$)

**풀이**
각 적분: 점화식에서 $\cos\theta\,Y_0^0=\dfrac{1}{\sqrt3}Y_1^0$ 이므로 $\int Y_0^{0*}\cos\theta\,Y_1^0\,d\Omega=\dfrac{1}{\sqrt3}$.
지름 적분: $\displaystyle\int_0^\infty R_{10}R_{21}r^3dr=\frac{2}{\sqrt{24}\,a_0^4}\int_0^\infty r^4e^{-3r/2a_0}dr=\frac{2}{\sqrt{24}\,a_0^4}\cdot\frac{4!\,(2a_0)^5}{3^5}=\frac{128\sqrt6}{243}a_0$.
곱: $\langle100\vert z\vert210\rangle=\dfrac{128\sqrt6}{243\sqrt3}a_0=\dfrac{128\sqrt2}{243}a_0=0.745\,a_0=39.4\ \mathrm{pm}$.

**점검과 의미** 전이 쌍극자 $e\times0.745a_0=6.3\times10^{-30}\ \mathrm{C\cdot m}$ 는 원자 크기 쌍극자($ea_0$)와 같은 크기이다. 이 값이 「시간 의존 섭동 이론과 빛–물질 상호작용」에서 2p 의 수명(약 1.6 ns)을 정한다. 반면 $\langle100\vert z\vert200\rangle$ 은 각 적분 $\int Y_0^{0*}\cos\theta\,Y_0^0d\Omega=0$ 때문에 0 이다.

#### 예제 13 — 발머 α 선을 이루는 전이

수소의 $n=3\to n=2$ 전이(발머 α)에서 (1) 쌍극자 허용 전이를 모두 쓰고, (2) 3s 와 3d 상태는 어디로 붕괴할 수 있는지, (3) 2s 상태가 오래 사는 까닭을 쓰시오.

**풀이**
(1) $3s\to2p$, $3p\to2s$, $3d\to2p$ 의 세 가지. $3s\to2s$, $3d\to2s$ ($\Delta l=0,-2$), $3p\to2p$ ($\Delta l=0$)는 금지이다.
(2) 3s 는 $l=1$ 인 아래 준위, 곧 2p 로만 간다. 3d 도 2p 로만 간다($3d\to1s$ 는 $\Delta l=-2$). 3p 는 2s 와 1s 둘 다로 갈 수 있다(라이먼 β 와 경쟁).
(3) 2s 아래에는 1s 뿐인데 $\Delta l=0$ 이므로 쌍극자 전이가 금지된다. 광자 두 개를 동시에 내는 훨씬 느린 과정으로만 떨어져 수명이 약 0.12 s 로, 2p(약 1.6 ns)보다 약 $10^8$ 배 길다. 이런 상태를 **준안정 상태(metastable state)** 라 한다.

**의미** 수소의 축퇴 때문에 세 전이의 파장은 (이 단원의 근사에서) 모두 같아 한 줄의 선으로 보인다. 실제 발머 α 선을 고분해능으로 보면 미세 구조 때문에 여러 성분으로 갈라진다(「시간 무관 섭동 이론」). 2s 의 긴 수명은 거꾸로 이용된다. 2s 상태 원자를 만들어 두 광자로 1s 와 잇는 $1s$–$2s$ 분광은 자연 선폭이 아주 좁아 물리학에서 가장 정밀한 측정의 하나가 되었다.

<!-- fig:qmech-6-grotrian -->

#### ✔ 바로 확인

1. 다음 중 쌍극자 허용 전이를 모두 고르시오. (가) $4f\to3d$ (나) $4d\to2s$ (다) $3p\to1s$ (라) $4p\to3p$
2. (O/X) 쌍극자 행렬 원소가 0 인지 아닌지는 주로 지름 적분이 결정한다.
3. $\Delta m=0$ 전이에서 나오는 빛을 $z$ 축에 수직한 방향에서 보면 어떤 편광인가?
4. 빈칸: $Y_l^m$ 의 반전성은 $(\quad)$ 이고, $\hat{\mathbf r}$ 는 반전에서 부호가 바뀌므로 $\Delta l$ 은 (    ) 수여야 한다.

<details>
<summary>정답</summary>

1. (가), (다) — (나)는 $\Delta l=-2$, (라)는 $\Delta l=0$.
2. X — 선택 규칙은 각 적분에서 나온다. 지름 적분은 대개 0 이 아니고 세기를 정한다.
3. $z$ 축 방향으로 진동하는 선편광.
4. $(-1)^l$, 홀

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| $l=0$ 이면 원심 장벽이 없으니 $u(0)\ne0$ 이어도 된다 | $u(0)\ne0$ 이면 $R\approx1/r$ 이고 $\nabla^2(1/r)=-4\pi\delta^3(\mathbf r)$ 이 원점에 가짜 점원천을 만든다 | 모든 $l$ 에서 $u(0)=0$. 그래서 3차원 $l=0$ 문제는 1차원 문제의 홀 해와 같다 |
| 지름 함수 $R(r)$ 의 제곱이 반지름 $r$ 에서 발견될 확률 밀도이다 | 껍질의 부피 $4\pi r^2dr$ 을 빠뜨렸다 | 지름 분포는 $\lvert u\rvert^2=r^2R^2$. $\lvert R\rvert^2$ 은 단위 부피당 밀도이다 |
| $n^2$ 축퇴는 구 대칭 때문이다 | 구 대칭은 같은 $l$ 안의 $2l+1$ 겹만 보장한다. 구형 우물에서는 다른 $l$ 끼리 축퇴하지 않는다 | 다른 $l$ 끼리의 축퇴는 $1/r$ 퍼텐셜의 숨은 대칭(라플라스–룽게–렌츠 벡터, SO(4))에서 온다 |
| 에너지가 고유값이 아니어도 지름 방정식의 해는 있으니 그 에너지도 허용된다 | 원점에서 바르게 출발한 해는 무한대에서 $e^{+\kappa r}$ 로 발산해 정규화할 수 없다 | 두 경계 조건을 함께 만족하는 띄엄띄엄한 에너지만 속박 상태이다(급수의 끊김 조건) |
| 3차원 우물은 아무리 얕아도 속박 상태가 하나는 있다 | 그것은 1차원 우물의 성질이다. 반직선에서는 원점의 벽이 바닥 에너지를 올린다 | $V_0a^2<\pi^2\hbar^2/8m$ 이면 구형 우물에 속박 상태가 없다(중양성자가 겨우 묶이는 까닭) |
| 2s 상태는 2p 처럼 곧바로 빛을 내며 1s 로 떨어진다 | $2s\to1s$ 는 $\Delta l=0$ 이라 쌍극자 금지이다 | 두 광자 과정으로만 떨어져 수명이 약 0.12 s 인 준안정 상태이다 |
| 뮤온 수소의 준위는 수소 준위에 $m_\mu/m_e=207$ 을 곱하면 된다 | 양성자가 뮤온 질량의 9배 정도뿐이라 크게 흔들린다 | 환산 질량 $\mu=185.8m_e$ 을 곱한다. 포지트로늄은 $\mu=m_e/2$ 로 효과가 더 크다 |
| 선택 규칙 $\Delta l=\pm1$ 은 지름 함수가 직교하기 때문이다 | 지름 함수의 직교성은 같은 $l$ 끼리의 것이고, 쌍극자 지름 적분은 대개 0 이 아니다 | 선택 규칙은 각 적분(반전성, $Y_l^m$ 의 점화식, $\hat L_z$ 교환자)에서 나온다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원의 무엇이 이어지나 |
|---|---|
| 고급 양자역학 | 파울리의 대수적 풀이와 SO(4), 운동량 공간에서 본 수소 원자(포크의 4차원 구 사영), 쿨롱 산란의 정확한 해 |
| 상대론적 양자역학 | 디랙 방정식의 수소 원자: $E_{nj}$ 의 정확한 식, $j$ 에만 의존하는 축퇴 |
| 양자 전기역학 | 램 이동, 전자의 이상 자기 모멘트, 포지트로늄의 소멸과 수명 |
| 원자 물리·정밀 측정 | $1s$–$2s$ 분광, 뤼드베리 상수와 양성자 반지름, 뤼드베리 원자 |
| 원자핵 물리 | 구형 우물·진동자에서 껍질 모형으로, 뮤온 원자 X선과 전하 분포 |
| 응집 물질 물리 | 반도체의 엑시톤과 수소꼴 불순물, 2차원 수소 원자 |

### 맛보기 ① 디랙 방정식의 수소 원자

전자를 상대론적으로 다루는 디랙 방정식은 쿨롱 퍼텐셜에서도 정확히 풀리고, 에너지는

$$
\begin{aligned}E_{nj}&=m_ec^2\left[1+\left(\frac{Z\alpha}{n-\delta_j}\right)^2\right]^{-1/2}\\ \delta_j&=j+\tfrac12-\sqrt{(j+\tfrac12)^2-(Z\alpha)^2}\end{aligned}
$$

이다. $Z\alpha$ 로 전개하면 첫 항이 정지 에너지, 둘째 항이 이 단원의 $-m_ec^2(Z\alpha)^2/2n^2$, 셋째 항이 $(Z\alpha)^4$ 차의 미세 구조이다. 에너지는 $n$ 과 전체 각운동량 $j$ 에만 의존하므로 $n^2$ 축퇴의 일부($2s_{1/2}$ 와 $2p_{1/2}$)는 살아남는다. 1947년 램과 레더퍼드(Retherford)는 이 둘이 약 1 GHz 갈라져 있음을 마이크로파로 쟀고, 이 **램 이동**을 설명하려는 노력이 양자 전기역학을 낳았다.

### 맛보기 ② 양성자 반지름 문제

예제 10의 뮤온 수소에서 $2s$–$2p$ 간격을 레이저로 잰 실험(2010년)은 양성자 전하 반지름을 약 0.84 fm 로 주었다. 그때까지 보통 수소의 분광과 전자 산란으로 얻은 값은 약 0.88 fm 였다. 4 % 차이지만 측정 오차의 몇 배였기에 '양성자 반지름 퍼즐'이라 불렸다. 새로운 물리의 가능성까지 거론되었지만, 이후 보통 수소의 더 정밀한 분광과 새 산란 실험이 대체로 작은 값 쪽으로 모였고(CODATA 2018 권장값도 약 0.841 fm), 일부 측정 사이의 어긋남을 정리하는 일이 아직 이어지고 있다. 이 단원의 '점전하 모형의 한계'가 현대 정밀 물리의 한가운데에 있다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 풀이 방법 | 지름 방정식의 급수 풀이 | SO(4) 대수, 운동량 공간, 경로 적분 |
| 에너지 | $-\mu c^2(Z\alpha)^2/2n^2$ | 디랙 식 + 램 이동 + 핵 크기·반동 보정 |
| 축퇴 | $n^2$, 숨은 대칭은 맛보기 | 대칭군의 표현론, 동적 대칭 |
| 특이 원자 | 환산 질량과 크기 어림 | 뮤온 원자의 핵 구조, 반수소의 CPT 시험 |
| 전이 | 선택 규칙의 유도 | 다중극 전이, 두 광자 전이, 전이율의 QED 보정 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 뤼드베리 원자 양자 컴퓨터

- **원리** 뤼드베리 상태의 크기는 $n^2a_0$, 결합 에너지는 $1/n^2$ 로 줄고(예제 8), 원자 사이의 상호작용은 $n$ 의 큰 거듭제곱으로 커진다.
- **어디에 쓰이나** 광집게로 늘어놓은 중성 원자 수백 개를 레이저로 $n\sim50$–$100$ 의 뤼드베리 상태로 들뜨게 하면, 수 μm 떨어진 이웃 원자가 함께 들뜨지 못하게 막는 '뤼드베리 봉쇄'가 생긴다. 이것으로 큐비트 사이의 얽힘 게이트를 만든다.

### 사례 2. 뮤온 수소 분광과 정밀 물리

- **원리** 환산 질량이 186배인 뮤온 수소는 양성자 안에 머물 확률이 수백만 배 크다(예제 10).
- **어디에 쓰이나** 가속기에서 만든 저에너지 뮤온 빔을 수소 기체에 멈추게 하고 X선과 레이저로 준위를 잰다. 양성자·중양성자·헬륨 원자핵의 전하 반지름을 가장 정밀하게 정하는 방법이며, 뤼드베리 상수 같은 기본 상수의 결정에 쓰인다.

### 사례 3. 양전자 방출 단층 촬영(PET)

- **원리** 양전자와 전자는 포지트로늄을 이루거나 곧바로 만나 소멸하며, 대부분 반대 방향으로 날아가는 두 $511\ \mathrm{keV}$ 광자를 낸다(예제 11의 포지트로늄). 스핀 단일항인 파라 포지트로늄은 약 125 ps 만에 두 광자로, 삼중항인 오르토 포지트로늄은 진공에서 약 142 ns 만에 세 광자로 소멸한다(물질 속에서는 주위 전자와 만나 더 빨리 두 광자로 소멸한다).
- **어디에 쓰이나** 양전자를 내는 방사성 의약품을 몸에 넣고 두 광자를 동시에 검출해 소멸 위치를 재구성한다. 재료 과학에서는 포지트로늄의 수명으로 고분자·반도체 속 빈 공간의 크기를 잰다.

### 사례 4. 반도체 속 수소꼴 불순물

- **원리** 규소 속 인 원자는 전자 하나를 내놓고 $+e$ 이온이 된다. 이 전자는 유효 질량 $m^*$ 과 유전율 $\varepsilon_r$ 인 매질 속의 '수소 원자'로, 결합 에너지는 $E_\mathrm{R}(m^*/m_e)/\varepsilon_r^2$, 크기는 $a_0\varepsilon_r(m_e/m^*)$ 로 어림된다(⑥의 눈금 규칙).
- **어디에 쓰이나** 결합 에너지가 수십 meV(인은 약 45 meV)로 작아 실온에서 쉽게 이온화되므로 전도 전자를 공급한다(n형 도핑, 고체물리학). 수 nm 크기의 이 '거대 원자' 하나하나를 큐비트로 쓰려는 연구도 있다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 원자·광학 물리 연구원 | 정밀 분광, 원자시계, 뤼드베리 원자 제어 | 물리학과 |
| 양자 컴퓨팅 엔지니어 | 중성 원자·이온 큐비트 설계와 제어 | 물리학과, 전자공학과 |
| 의학 물리사 | PET·방사선 치료 장비의 물리 | 물리학과, 의공학과 |
| 반도체 소자 연구원 | 도핑과 불순물 준위 설계 | 물리학과, 재료공학과, 전자공학과 |
| 입자·원자핵 실험 연구원 | 뮤온 빔 실험, 원자핵 전하 분포 측정 | 물리학과 |
| 계산 물리학자 | 수치 해법으로 원자·분자 구조 계산 | 물리학과, 화학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 누메로프법으로 지름 방정식을 쏘아 맞추기

**목표** 지름 방정식을 원점에서 적분해, 에너지가 고유값일 때만 $u$ 가 무한대에서 0 으로 간다는 것을 확인하고 수소와 구형 우물의 고유값을 수치로 구한다.

**준비물** python(numpy), 또는 스프레드시트

**과정**
1. 원자 단위($\hbar=m_e=k=1$, 길이 $a_0$, 에너지 $E_\mathrm{h}=2E_\mathrm{R}$)에서 지름 방정식은 $u''=f(r)u$, $f=2[V_\text{eff}(r)-E]$ 이다. 수소는 $V=-1/r$.
2. 격자 $r_i=ih$ ($h=0.01$, $r_\text{max}=40$)를 잡고 $u_0=0$, $u_1=h^{l+1}$ 로 출발한다. $r_0=0$ 에서는 $f$ 가 발산하므로 첫 걸음의 $u_0(1-\frac{h^2}{12}f_0)$ 항은 0 으로 둔다(코드에서는 $r_0$ 을 $10^{-12}$ 같은 아주 작은 수로 바꾸어도 된다).
3. 누메로프 공식 $u_{i+1}=\dfrac{2u_i(1+\frac{5h^2}{12}f_i)-u_{i-1}(1-\frac{h^2}{12}f_{i-1})}{1-\frac{h^2}{12}f_{i+1}}$ 으로 끝까지 적분하고, $u(r_\text{max})$ 의 부호를 기록한다.
4. $l=0$ 에서 $E$ 를 $-0.60$ 부터 $-0.01$ 까지 바꾸며 $u(r_\text{max})$ 의 부호가 바뀌는 구간을 찾고, 이분법으로 고유값을 소수 넷째 자리까지 구한다. $l=1$, $l=2$ 에서 반복한다.
5. $V$ 를 무한 구형 우물($r<1$ 에서 0, $r=1$ 에서 적분을 멈추고 $u(1)=0$ 을 조건으로)로 바꾸어 $l=0,1,2$ 의 첫 고유값을 구하고 $\beta^2/2$ 와 비교한다.

**결과 기록**

| 퍼텐셜 | $l$ | 찾은 고유값 (원자 단위) | 이론값 | 마디 수 |
|---|---|---|---|---|
| 쿨롱 | 0 | | $-0.5,\ -0.125,\ -0.0556$ | |
| 쿨롱 | 1 | | $-0.125,\ -0.0556$ | |
| 쿨롱 | 2 | | $-0.0556$ | |
| 구형 우물 | 0, 1, 2 | | $\beta_{1l}^2/2=4.935,\ 10.10,\ 16.61$ | |

**생각해 보기**
1. $l=0$, $l=1$, $l=2$ 에서 같은 고유값($-1/18$)이 나오는 것을 확인했는가? 이것이 수치 계산으로 본 $n^2$ 축퇴이다.
2. 퍼텐셜을 $-1/r^{1.1}$ 로 조금 바꾸면 $3s$, $3p$, $3d$ 의 순서는 어떻게 되는가? 축퇴가 풀리는 방향을 침투로 설명해 보자.
3. $r_\text{max}$ 를 10 으로 줄이면 $n=3$ 고유값이 왜 틀리게 나오는가? ($\langle r\rangle_{3s}=13.5$)

### 활동 B. (계산 실습) 쌍극자 행렬 원소 표로 선택 규칙 확인하기

**목표** 기호 계산으로 $n\le3$ 인 수소 상태 사이의 $\langle n'l'm'\vert z\vert nlm\rangle$ 을 모두 계산해, 0 이 아닌 원소가 $\Delta l=\pm1$, $\Delta m=0$ 에서만 나타남을 확인한다.

**준비물** python(sympy)

**과정**
1. ③의 일반식으로 $R_{nl}$ 을, sympy 의 `Ynm` 으로 $Y_l^m$ 을 정의한다.
2. 모든 상태 쌍($n,n'\le3$; 14개 상태)에 대해 지름 적분 $\int R_{n'l'}R_{nl}r^3dr$ 과 각 적분 $\int Y_{l'}^{m'*}\cos\theta\,Y_l^m\,d\Omega$ 을 따로 계산한다.
3. 두 적분이 각각 0 인 쌍을 표시한 표를 만든다.
4. 예제 12의 $\langle100\vert z\vert210\rangle=0.745a_0$ 와 비교하고, $\langle210\vert z\vert320\rangle$ 같은 다른 원소도 계산한다.

**결과 기록**

| 전이 | 지름 적분 ($a_0$) | 각 적분 | $\langle z\rangle$ ($a_0$) | 허용? |
|---|---|---|---|---|
| $1s\leftrightarrow2p_0$ | | | | |
| $1s\leftrightarrow2s$ | | | | |
| $2s\leftrightarrow3p_0$ | | | | |
| $2p_0\leftrightarrow3d_0$ | | | | |
| $2p_1\leftrightarrow3d_0$ | | | | |

**생각해 보기**
1. 지름 적분이 0 이 된 쌍이 있었는가? 0 이 된 행렬 원소는 모두 어느 적분 때문이었는가?
2. 같은 계산을 $(x+iy)/\sqrt2$ 로 바꾸어 $\Delta m=+1$ 규칙을 확인해 보자.
3. 지름 적분 $\int R_{n'l}R_{nl}r^2dr$ ($r^3$ 이 아니라 $r^2$, 같은 $l$)이 $n\ne n'$ 에서 0 이 되는 것은 무엇 때문인가?

---

## ✅ 개념 확인 문제

### 기본

**1.** 질량 $\mu$, 진동수 $\omega$ 인 3차원 등방 진동자의 유효 퍼텐셜 $V_\text{eff}=\tfrac12\mu\omega^2r^2+\hbar^2l(l+1)/2\mu r^2$ 에 대하여 (1) 최소가 되는 반지름과 최솟값을 $x_0=\sqrt{\hbar/\mu\omega}$, $\hbar\omega$ 로 나타내고, (2) 그 최솟값이 같은 $l$ 의 가장 낮은 준위 $(l+\tfrac32)\hbar\omega$ 보다 낮음을 $l=1$ 에서 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $r_\text{min}=[l(l+1)]^{1/4}x_0$, $V_\text{min}=\sqrt{l(l+1)}\,\hbar\omega$ (2) $l=1$: $1.41\hbar\omega<2.5\hbar\omega$

(1) $dV_\text{eff}/dr=\mu\omega^2r-\hbar^2l(l+1)/\mu r^3=0$ 에서 $r^4=x_0^4\,l(l+1)$. 대입하면 두 항이 각각 $\tfrac12\hbar\omega\sqrt{l(l+1)}$ 이 되어 합이 $\sqrt{l(l+1)}\hbar\omega$.
(2) $\sqrt2=1.41<2.5$. 우물 바닥보다 높은 만큼이 지름 방향 영점 에너지이다.

</details>

**2.** 무한 구형 우물에 대하여 (1) $E_{1d}/E_{1s}$ 를 구하고, (2) $2s$ 준위보다 아래에 있는 준위를 모두 쓰시오. (3) 스핀까지 세어 전자 18개를 넣으면 가장 높은 채워진 준위는?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 3.37 (2) $1s$, $1p$, $1d$ (3) $1d$

(1) $(5.763/3.142)^2=3.37$. (2) $\beta$ 가 $6.283$ 보다 작은 것: $3.142$, $4.493$, $5.763$. (3) $2+6+10=18$ 이므로 $1d$ 까지 꼭 찬다. 원자의 18(아르곤)과 같은 수가 나오는 것은 우연이다. 원자는 쿨롱 퍼텐셜에 가까워 준위 순서가 다르다.

</details>

**3.** $\mathrm{He^+}$ ($\mu\approx m_e$)에 대하여 (1) $n=3$ 준위의 에너지와 공간 상태 수, (2) $n=2$ 에서 이온화시키는 데 드는 에너지를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-6.05\ \mathrm{eV}$, 9개 (2) $13.6\ \mathrm{eV}$

(1) $-13.61\times4/9=-6.05\ \mathrm{eV}$, $n^2=9$. (2) $13.61\times4/4=13.6\ \mathrm{eV}$. $\mathrm{He^+}$ 의 $n=2$ 는 수소의 $n=1$ 과 같은 에너지이다($Z^2/n^2$ 가 같다).

</details>

**4.** 수소 3p 상태에서 $\langle r\rangle$, $\langle1/r\rangle$, $\langle V\rangle$, $\langle T\rangle$ 를 구하시오. ($\mu\approx m_e$)

<details>
<summary>정답 및 해설</summary>

**정답** $12.5a_0$, $1/9a_0$, $-3.02\ \mathrm{eV}$, $+1.51\ \mathrm{eV}$

$\langle r\rangle=\tfrac12(27-2)a_0$. $\langle1/r\rangle=1/n^2a_0$. $\langle V\rangle=-k\langle1/r\rangle=-27.21/9=-3.02\ \mathrm{eV}=2E_3$, $\langle T\rangle=-E_3=1.51\ \mathrm{eV}$. $\langle1/r\rangle\ne1/\langle r\rangle$ 임에 주의($1/12.5\ne1/9$).

</details>

**5.** 수소의 4d 상태가 빛을 내며 내려갈 수 있는 아래 상태를 쌍극자 선택 규칙으로 모두 고르시오. (가) 1s (나) 2s (다) 2p (라) 3s (마) 3p (바) 3d

<details>
<summary>정답 및 해설</summary>

**정답** (다), (마)

$\Delta l=\pm1$ 이므로 $l=1$ 인 2p, 3p 만 된다($l=3$ 인 아래 상태는 없다). 1s, 2s, 3s 는 $\Delta l=-2$, 3d 는 $\Delta l=0$ 이다. 같은 $n=4$ 의 4p 는 에너지가 같아(이 단원의 근사에서) 빛이 나오지 않는다.

</details>

### 응용

**6.** 양의 뮤온과 전자로 된 **뮤오늄**($\mu^+e^-$)은 '가벼운 수소'이다. ($m_\mu=206.77m_e$, 수소의 $\mu/m_e=0.99946$, $E_\mathrm{R}=13.606\ \mathrm{eV}$) (1) 환산 질량과 이온화 에너지를 구하시오. (2) 라이먼 α 선의 파장이 수소보다 얼마나 긴지 구하시오(수소 121.57 nm).

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.99519m_e$, $13.540\ \mathrm{eV}$ (2) 약 $0.52\ \mathrm{nm}$ 길다(122.09 nm)

(1) $\mu/m_e=206.77/207.77=0.99519$, $13.606\times0.99519=13.540\ \mathrm{eV}$ (수소 13.598 eV).
(2) 파장은 $\mu$ 에 반비례하므로 $121.57\times0.99946/0.99519=122.09\ \mathrm{nm}$. 차이는 중수소–수소($33\ \mathrm{pm}$)보다 열 배 이상 크다. 뮤오늄은 핵 구조가 없는 순수한 렙톤 원자라 양자 전기역학 검증에 쓰인다.

</details>

**7.** 크라머르스 관계의 $s=2$ 식으로 수소 2s 와 2p 의 $\langle r^2\rangle$ 을 구하고, 2p 에서 $\sigma_r$ 을 구하시오. ($\langle r\rangle_{2s}=6a_0$, $\langle r\rangle_{2p}=5a_0$)

<details>
<summary>정답 및 해설</summary>

**정답** $\langle r^2\rangle_{2s}=42a_0^2$, $\langle r^2\rangle_{2p}=30a_0^2$, $\sigma_r(2p)=\sqrt5\,a_0=2.24a_0$

$s=2$: $\dfrac{3}{n^2}\langle r^2\rangle=5a\langle r\rangle-\dfrac12\left[(2l+1)^2-4\right]a^2$.
2s ($l=0$): $\tfrac34\langle r^2\rangle=30+\tfrac32$ → $42a_0^2$. 2p ($l=1$): $\tfrac34\langle r^2\rangle=25-\tfrac52$ → $30a_0^2$.
$\sigma_r(2p)=\sqrt{30-25}=\sqrt5\,a_0$. 일반식 $\tfrac{n^2}{2}[5n^2+1-3l(l+1)]$ 와 맞는다. 원 궤도 상태의 $\sigma_r/\langle r\rangle=1/\sqrt5$ 와도 맞는다.

</details>

**8.** 그림과 같이 양성자–중성자 힘을 깊이 $V_0=40\ \mathrm{MeV}$, 반지름 $a=2.0\ \mathrm{fm}$ 인 구형 우물로 본다($\mu c^2=469.5\ \mathrm{MeV}$, $\hbar c=197.3\ \mathrm{MeV\cdot fm}$). (1) $z_0=a\sqrt{2\mu V_0}/\hbar$ 를 구하고, (2) $l=0$ 속박 상태의 수를 정하시오.

<!-- fig:qmech-6-q-deuteron-well -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.96$ (2) 1개

(1) $z_0=\dfrac{2.0\sqrt{2\times469.5\times40}}{197.3}=\dfrac{2.0\times193.8}{197.3}=1.96$.
(2) $l=0$ 해는 1차원 유한 우물의 홀 해이므로 $z_0>\pi/2=1.57$ 이면 하나, $z_0>3\pi/2=4.71$ 이면 둘이다. $1.57<1.96<4.71$ 이므로 하나. 문턱을 조금 넘었으므로 결합 에너지는 우물 깊이보다 훨씬 작다.

</details>

**9.** ⑦의 점화식으로 (1) $\cos\theta\,Y_1^0$ 을 $Y_2^0$ 와 $Y_0^0$ 로 전개하고, (2) $\lvert\langle Y_2^0\vert\cos\theta\vert Y_1^0\rangle\rvert^2+\lvert\langle Y_0^0\vert\cos\theta\vert Y_1^0\rangle\rvert^2$ 이 $Y_1^0$ 상태의 $\langle\cos^2\theta\rangle$ 와 같음을 확인하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\cos\theta\,Y_1^0=\dfrac{2}{\sqrt{15}}Y_2^0+\dfrac{1}{\sqrt3}Y_0^0$ (2) 둘 다 $3/5$

(1) $l=1$, $m=0$: 첫 계수 $\sqrt{4/15}$, 둘째 계수 $\sqrt{1/3}$.
(2) $\tfrac{4}{15}+\tfrac13=\tfrac35$. 직접: $\langle\cos^2\theta\rangle=\dfrac{3}{4\pi}\displaystyle\int\cos^4\theta\,d\Omega=\dfrac{3}{4\pi}\cdot2\pi\cdot\dfrac25=\dfrac35$. $\cos\theta\,Y_1^0$ 을 완전한 기저로 전개하면 두 성분만 있으므로 노름 제곱이 두 계수 제곱의 합이 된다. 다른 $l$ 성분이 없다는 것이 선택 규칙이다.

</details>

### 융합·서술형

**10. [우주론 연계]** 빅뱅 뒤 약 38만 년, 우주의 온도가 약 3000 K 로 내려가면서 양성자와 전자가 결합해 중성 수소가 되었다(재결합). 이때 우주에는 광자가 양성자보다 약 $10^9$ 배 많았다. ($k_\mathrm{B}=8.617\times10^{-5}\ \mathrm{eV/K}$) (1) 3000 K 의 $k_\mathrm{B}T$ 를 eV 로 구하고 수소의 이온화 에너지와 비교하시오. $k_\mathrm{B}T$ 가 13.6 eV 보다 훨씬 작아질 때까지 재결합이 미뤄진 까닭을 광자 수로 설명하시오. (2) 전자가 곧바로 1s 로 붙잡힐 때 나오는 광자(13.6 eV 이상)와, 2p 로 붙잡힌 뒤 2p → 1s 에서 나오는 라이먼 α 광자(10.2 eV)는 중성 수소를 늘리는 데 거의 도움이 되지 않는다. 그 까닭을 서술하시오. (3) 2s 상태의 두 광자 붕괴(수명 약 0.12 s)가 이 과정에서 하는 역할을 ⑦의 선택 규칙과 관련지어 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.259\ \mathrm{eV}$ (이온화 에너지의 약 1/53) (2)(3) 서술

(1) $k_\mathrm{B}T=8.617\times10^{-5}\times3000=0.259\ \mathrm{eV}$, $13.6/0.259\approx53$. 흑체 광자 가운데 13.6 eV 를 넘는 것의 비율은 대략 $e^{-13.6\,\mathrm{eV}/k_\mathrm{B}T}$ 에 비례한다. 광자가 양성자의 $10^9$ 배이므로, $10^9e^{-13.6/k_\mathrm{B}T}$ 가 1 보다 훨씬 작아져야(지수가 20 을 크게 넘어야) 이온화 광자가 양성자보다 드물어진다. 그래서 $k_\mathrm{B}T$ 가 13.6 eV 의 수십 분의 1 이 될 때까지 갓 생긴 원자가 곧바로 다시 이온화되었다(정확한 계산은 사하 식, 열·통계물리학).
(2) **예시 답안** 1s 로 직접 붙잡힐 때 나온 광자는 이온화 에너지 이상이므로 이웃 중성 수소를 바로 이온화해, 원자 하나가 생기고 하나가 사라진다. 라이먼 α 광자는 1s → 2p 의 허용 전이와 정확히 공명하므로 이웃 1s 원자에 곧바로 흡수되어 그 원자를 2p 로 올린다. $n=2$ 의 결합 에너지는 3.4 eV 뿐이라 흔한 저에너지 광자가 다시 이온화할 수 있다. 결국 들뜬 원자의 수만 옮겨 다니고 1s 원자는 늘지 않는다.
(3) **예시 답안** $2s\to1s$ 는 $\Delta l=0$ 이라 광자 하나로는 금지되고, 광자 두 개를 동시에 내는 느린 과정(초당 약 8번)으로만 일어난다. 두 광자는 에너지를 나눠 가져 각각 10.2 eV 보다 작으므로 1s 원자의 어떤 전이와도 공명하지 않고 흡수되지 않은 채 빠져나간다. 그래서 2s 를 거치는 길이 원자를 1s 에 '영구히' 쌓는 주요 통로가 되고(우주 팽창으로 라이먼 α 광자의 파장이 늘어나 공명에서 벗어나는 길과 함께), 이 느린 붕괴율이 우주 재결합의 속도를 정하는 병목이 된다.

**채점 포인트** ① $k_\mathrm{B}T$ 계산과 광자 수·볼츠만 꼬리로 지연 설명 ② 이온화 광자의 재이온화와 라이먼 α 의 공명 재흡수 ③ $\Delta l=0$ 금지와 두 광자 붕괴가 공명을 피해 빠져나가는 통로임을 설명

</details>

**11. [고체물리 연계]** GaAs 에서 주개 불순물의 전자는 유효 질량 $m^*=0.067m_e$, 상대 유전율 $\varepsilon_r=12.9$ 인 매질 속 수소 원자처럼 행동한다. (1) $k\to k/\varepsilon_r$, $m_e\to m^*$ 로 바꾸어 결합 에너지와 보어 반지름을 구하시오. (2) GaAs 의 격자 상수가 약 0.565 nm 일 때 이 '연속 매질 수소 모형'이 정당한지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 $5.5\ \mathrm{meV}$, 약 $10\ \mathrm{nm}$ (2) 서술

(1) $E=E_\mathrm{R}\dfrac{m^*/m_e}{\varepsilon_r^2}=13.61\times\dfrac{0.067}{166.4}=5.5\times10^{-3}\ \mathrm{eV}$. $a^*=a_0\varepsilon_r\dfrac{m_e}{m^*}=0.0529\times\dfrac{12.9}{0.067}=10.2\ \mathrm{nm}$.
(2) **예시 답안** 전자 구름의 크기가 격자 상수의 약 18배이므로 전자는 수천 개의 단위 세포에 걸쳐 퍼져 있다. 그래서 결정을 유전율과 유효 질량으로 평균한 연속 매질로 보아도 된다. 실측 결합 에너지(약 6 meV)와도 잘 맞는다. 반대로 규소 속 인처럼 구름이 작아지면 핵 근처의 실제 원자 구조가 중요해져 모형의 오차가 커진다.

**채점 포인트** ① 눈금 규칙 $E\propto\mu/\varepsilon_r^2$, $a\propto\varepsilon_r/\mu$ ② 크기와 격자 상수의 비교 ③ 근사가 성립하는 조건의 서술

</details>

**12. [화학 연계]** 수소에서 2s 와 2p 는 같은 에너지이지만 리튬에서는 바깥 전자가 2s 에 들어간다(2s < 2p). (1) 수소에서 $\langle1/r\rangle$ 이 $l$ 에 무관하다는 사실이 축퇴와 어떻게 관련되는지, (2) 리튬에서 축퇴가 풀리는 까닭을 이 단원의 개념(숨은 대칭, 침투, 유효 퍼텐셜)으로 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 서술

**예시 답안** (1) 비리얼 정리로 $E=\tfrac12\langle V\rangle=-\tfrac12k\langle1/r\rangle$ 이므로, $\langle1/r\rangle=1/n^2a_0$ 가 $l$ 에 무관한 것은 에너지가 $l$ 에 무관한 것과 같은 말이다. 이 같음은 퍼텐셜이 정확히 $1/r$ 일 때만 성립하며, 그 뿌리는 라플라스–룽게–렌츠 벡터라는 숨은 보존량이다. (2) 리튬의 바깥 전자는 1s² 전자가 가린 퍼텐셜을 느낀다. 멀리서는 $-k/r$, 1s 구름 안쪽에서는 $-3k/r$ 에 가까워 퍼텐셜이 $1/r$ 꼴에서 벗어나고 숨은 대칭이 깨진다. 2s 는 원심 장벽이 없어 핵 근처로 침투하는 안쪽 봉우리를 가지므로 더 깊은 퍼텐셜을 느끼고, 2p 는 장벽 때문에 밀려나 가려진 퍼텐셜만 느낀다. 그래서 2s 가 아래로 내려간다.

**채점 포인트** ① 비리얼 정리로 $\langle1/r\rangle$ 과 에너지 연결 ② $1/r$ 에서의 벗어남 = 대칭 깨짐 ③ 원심 장벽과 침투로 순서 설명

</details>

### 실력 다지기

**13.** 음의 뮤온을 여러 원소에 멈추게 해 뮤온 원자의 $2p\to1s$ X선 에너지를 잰 결과가 아래 표와 같다(모의 자료, 실측과 비슷한 값). 뮤온 질량은 $206.77m_e$, 핵 질량은 질량수 $A$ 에 $1822.9m_e$ 를 곱해 어림하고, 핵 반지름은 $R=1.2A^{1/3}\ \mathrm{fm}$, $a_0=52\,918\ \mathrm{fm}$, $E_\mathrm{R}=13.606\ \mathrm{eV}$ 로 한다.

| 원소 | $Z$ | $A$ | 측정한 $2p\to1s$ 에너지 |
|---|---|---|---|
| 탄소 | 6 | 12 | 75.2 keV |
| 칼슘 | 20 | 40 | 784 keV |
| 납 | 82 | 208 | 5.9 MeV |

(1) 점전하 모형으로 각 원소의 $2p\to1s$ 에너지를 구하고 측정값과의 비를 구하시오. (2) 각 원소에서 뮤온 1s 의 크기 $a_\mu/Z$ 와 핵 반지름 $R$ 을 비교하시오. (3) (1)의 비가 $Z$ 와 함께 줄어드는 까닭을 (2)의 결과로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 75.2 keV(비 1.00), 842 keV(0.93), 14.2 MeV(0.42) (2) 탄소 43 fm ≫ 2.7 fm, 칼슘 13 fm 와 4.1 fm, 납 3.1 fm < 7.1 fm (3) 서술

(1) $E_{2p\to1s}=\tfrac34\dfrac{\mu}{m_e}Z^2E_\mathrm{R}$. 환산 질량은 탄소 $\mu/m_e=\dfrac{206.77\times21\,875}{22\,082}=204.8$, 칼슘 $206.2$, 납 $206.7$. 따라서 탄소 $0.75\times204.8\times36\times13.606\ \mathrm{eV}=75.2\ \mathrm{keV}$, 칼슘 $0.75\times206.2\times400\times13.606\ \mathrm{eV}=842\ \mathrm{keV}$, 납 $0.75\times206.7\times6724\times13.606\ \mathrm{eV}=14.2\ \mathrm{MeV}$. 측정/점전하 비는 1.00, 0.93, 0.42.
(2) $a_\mu/Z=a_0(m_e/\mu)/Z$: 탄소 $52\,918/(204.8\times6)=43\ \mathrm{fm}$, 칼슘 $12.8\ \mathrm{fm}$, 납 $3.1\ \mathrm{fm}$. 핵 반지름은 $2.7$, $4.1$, $7.1\ \mathrm{fm}$.
(3) 탄소에서는 뮤온 궤도가 핵보다 열 배 이상 커서 핵을 점으로 보아도 된다. 칼슘에서는 1s 구름의 상당 부분이 핵 안에 들어가고, 납에서는 궤도가 핵보다 작아 뮤온이 대부분 핵 안에 있다. 핵 안의 퍼텐셜은 $-Zk/r$ 보다 얕은 포물선 꼴이라 1s 가 점전하 값만큼 깊이 내려가지 못하고, $2p$ 보다 핵 안에 훨씬 많이 있는 $1s$ 가 더 크게 올라가므로 전이 에너지가 줄어든다. 줄어든 정도로 거꾸로 핵의 전하 반지름을 정할 수 있다.

</details>

**14.** 그림과 같이 반지름 $a=2.0\ \mathrm{nm}$ 인 반도체 나노 결정 속 전자를 유효 질량 $m^*=0.13m_e$ 인 무한 구형 우물로 본다(모형 값, $\hbar^2/2m_e=0.0381\ \mathrm{eV\cdot nm^2}$). (1) $1s$ 준위와 $1s\to1p$ 간격을 구하시오. (2) 이 전이가 쌍극자 허용인지 판단하시오. (3) 반지름을 $3.0\ \mathrm{nm}$ 로 키우면 간격은 몇 eV 가 되는가?

<!-- fig:qmech-6-q-nanocrystal -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.72\ \mathrm{eV}$, $0.76\ \mathrm{eV}$ (2) 허용 (3) $0.34\ \mathrm{eV}$

(1) $E_{1s}=\dfrac{0.0381}{0.13}\cdot\dfrac{\pi^2}{4}=0.72\ \mathrm{eV}$. 간격 $=\dfrac{0.0381}{0.13}\cdot\dfrac{20.19-9.87}{4}=0.76\ \mathrm{eV}$.
(2) $\Delta l=+1$ 이므로 허용.
(3) $1/a^2$ 에 비례하므로 $0.76\times(2/3)^2=0.34\ \mathrm{eV}$.
작은 결정일수록 준위 간격이 커져 빛의 색이 파란 쪽으로 간다(양자점 디스플레이의 원리). 실제 양자점은 우물이 유한하고 양공도 있어 더 정교한 계산이 필요하다.

</details>

**15.** $\langle1/r^3\rangle=\dfrac{1}{n^3l(l+\frac12)(l+1)a^3}$ 에 대하여 (1) 수소 2p, 3p, 3d 의 값을 $a_0^{-3}$ 단위로 구하시오. (2) 스핀–궤도 결합 에너지가 $\langle1/r^3\rangle$ 에 비례한다면 2p 와 3p 의 갈라짐의 비는? (3) 크라머르스 관계의 $s=-1$ 식에서 이 식을 $\langle1/r^2\rangle$ 로부터 유도하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1/24$, $1/81$, $1/405$ (2) $27/8=3.4$ (3) 풀이

(1) 2p: $1/(8\cdot1\cdot\tfrac32\cdot2)=1/24$. 3p: $1/(27\cdot3)=1/81$. 3d: $1/(27\cdot2\cdot\tfrac52\cdot3)=1/405$.
(2) $(1/24)/(1/81)=81/24=3.375$, 곧 $n^3$ 의 비 $27/8$.
(3) $s=-1$: 첫 항의 계수 $s+1=0$, 둘째 항 $-(2s+1)a\langle r^{-2}\rangle=+a\langle r^{-2}\rangle$, 셋째 항 $-\tfrac14[(2l+1)^2-1]a^2\langle r^{-3}\rangle=-l(l+1)a^2\langle r^{-3}\rangle$. 따라서 $\langle r^{-3}\rangle=\dfrac{\langle r^{-2}\rangle}{l(l+1)a}=\dfrac{1}{n^3l(l+\frac12)(l+1)a^3}$.
$l=0$ 이면 발산한다. s 상태는 원점에서 $R\ne0$ 이라 $\int r^{-3}r^2dr$ 이 로그 발산하기 때문이다(스핀–궤도 결합은 s 상태에서 0 이다).

</details>

**16.** 파인만–헬만 정리를 3차원 등방 진동자($E=(2n_r+l+\tfrac32)\hbar\omega$)의 매개변수 $\omega$ 에 적용하여 $\langle r^2\rangle$ 을 구하고, (1) 바닥 상태에서 $\langle T\rangle=\langle V\rangle$ 임을, (2) $N=2$ 준위의 $l=0$ 과 $l=2$ 상태가 같은 $\langle r^2\rangle$ 을 가짐을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\langle r^2\rangle=(2n_r+l+\tfrac32)x_0^2$ (1)(2) 풀이

$\partial\hat H/\partial\omega=\mu\omega r^2$, $\partial E/\partial\omega=E/\omega$ 이므로 $\mu\omega\langle r^2\rangle=E/\omega$, $\langle r^2\rangle=E/\mu\omega^2=(2n_r+l+\tfrac32)\hbar/\mu\omega$.
(1) $\langle V\rangle=\tfrac12\mu\omega^2\langle r^2\rangle=\tfrac12E$, 따라서 $\langle T\rangle=\tfrac12E=\langle V\rangle$ (비리얼 정리 $2\langle T\rangle=\langle\mathbf r\cdot\nabla V\rangle=2\langle V\rangle$ 과 일치). 바닥 상태는 $\tfrac34\hbar\omega$ 씩.
(2) $\langle r^2\rangle$ 은 $N=2n_r+l$ 에만 의존하므로 $(1,0)$ 과 $(0,2)$ 모두 $\tfrac72x_0^2$. 쿨롱에서 $\langle1/r\rangle$ 이 $n$ 에만 의존했던 것과 같은 구조이다.

</details>

### 도전

**17. [선택 규칙의 대수적 증명]** 연산자 항등식 $[\hat L^2,[\hat L^2,\hat{\mathbf r}]]=2\hbar^2(\hat{\mathbf r}\hat L^2+\hat L^2\hat{\mathbf r})$ 이 성립한다(증명은 교환자 계산으로 할 수 있다). (1) 양쪽에 $\langle n'l'm'\vert$ 와 $\vert nlm\rangle$ 을 끼워, $\langle\hat{\mathbf r}\rangle\ne0$ 이면 $\lambda=l(l+1)$, $\lambda'=l'(l'+1)$ 사이에 $(\lambda'-\lambda)^2=2(\lambda'+\lambda)$ 가 성립함을 보이시오. (2) $A=(l'+l+1)^2$, $B=(l'-l)^2$ 으로 놓고 이 식이 $(A-1)(B-1)=0$ 과 같음을 보여 $\Delta l=\pm1$ 을 유도하시오. (3) $A=1$ 인 경우는 왜 배제되는가?

<details>
<summary>정답 및 해설</summary>

**정답** 풀이

(1) $\hat L^2$ 은 에르미트이고 $\vert nlm\rangle$ 에 $\hbar^2\lambda$ 를, $\langle n'l'm'\vert$ 에 $\hbar^2\lambda'$ 를 준다. 왼쪽: $[\hat L^2,[\hat L^2,\hat{\mathbf r}]]$ 의 행렬 원소는 $\hbar^4(\lambda'-\lambda)^2\langle\hat{\mathbf r}\rangle$. 오른쪽: $2\hbar^4(\lambda+\lambda')\langle\hat{\mathbf r}\rangle$. $\langle\hat{\mathbf r}\rangle\ne0$ 이면 $(\lambda'-\lambda)^2=2(\lambda'+\lambda)$.
(2) $\lambda'-\lambda=(l'-l)(l'+l+1)$ 이므로 왼쪽은 $AB$. 또 $\lambda'+\lambda=\tfrac12(A+B-1)$ 이므로 (직접 전개해 확인) 오른쪽은 $A+B-1$. $AB-A-B+1=(A-1)(B-1)=0$. $B=1$ 이면 $\lvert l'-l\rvert=1$.
(3) $A=1$ 이면 $l'+l=0$, 곧 $l=l'=0$ 인데, 이때는 반전성 때문에(또는 $Y_0^0$ 끼리의 각 적분 $\int\hat{\mathbf r}\,d\Omega=0$) 행렬 원소가 0 이다. 따라서 0 이 아닌 쌍극자 행렬 원소는 $\Delta l=\pm1$ 에서만 생긴다.

**채점 포인트** ① 행렬 원소에서 고유값을 꺼내는 과정 ② $A$, $B$ 로의 인수분해 ③ $l=l'=0$ 의 배제 근거

</details>

**18. [구면 베셀 함수의 사다리]** $j_l$ 이 $x^2j''+2xj'+[x^2-l(l+1)]j=0$ 을 만족한다고 하자. (1) $j_{l+1}=-x^l\dfrac{d}{dx}(x^{-l}j_l)$ 로 정의한 함수가 $l+1$ 의 방정식을 만족함을 보이는 대신, $j_0=\sin x/x$ 에서 이 규칙으로 $j_1$ 을 만들고 그것이 $l=1$ 의 방정식을 만족함을 직접 확인하시오. (2) 작은 $x$ 에서 $j_l\approx x^l/(2l+1)!!$ 이 이 규칙과 맞는지 $j_0\to j_1$ 에서 확인하시오. (3) 무한 구형 우물의 $1p$ 준위를 정하는 초월 방정식 $\tan x=x$ 를 유도하고 첫 양의 근이 4.493 임을 그래프로 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 풀이

(1) $j_1=-\dfrac{d}{dx}\dfrac{\sin x}{x}=\dfrac{\sin x}{x^2}-\dfrac{\cos x}{x}$. $u=xj_1=\dfrac{\sin x}{x}-\cos x$ 로 두면 방정식은 $u''=(2/x^2-1)u$ 이다. $u'=\dfrac{\cos x}{x}-\dfrac{\sin x}{x^2}+\sin x$, $u''=-\dfrac{\sin x}{x}-\dfrac{2\cos x}{x^2}+\dfrac{2\sin x}{x^3}+\cos x$. $(2/x^2-1)u=\dfrac{2\sin x}{x^3}-\dfrac{2\cos x}{x^2}-\dfrac{\sin x}{x}+\cos x$ 로 같다.
(2) $\sin x/x\approx1-x^2/6$ 이므로 $j_1\approx-\dfrac{d}{dx}(1-x^2/6)=x/3=x/3!!$. 맞다.
(3) $j_1(x)=0$ ⇔ $\sin x/x^2=\cos x/x$ ⇔ $\tan x=x$. $y=\tan x$ 와 $y=x$ 의 교점은 $\pi<x<3\pi/2$ 에서 $3\pi/2$ 에 가까운 곳에 있고, $x=4.49$ 에서 $\tan4.49\approx4.4$, $x=4.50$ 에서 약 4.6 이므로 근은 약 4.493.

**채점 포인트** ① 레일리 규칙의 적용 ② 방정식 대입의 정확성 ③ 영점 조건과 근의 구간 판단

</details>

**19. [크라머르스 관계의 뼈대]** 원자 단위($a=1$, $Z=1$)에서 지름 방정식은 $u''=\left[\dfrac{l(l+1)}{r^2}-\dfrac2r+\dfrac{1}{n^2}\right]u$ 이다. (1) $s\ge1$ (더 일반적으로 $s+2l>0$)일 때 $\int_0^\infty r^su'u''\,dr=-\dfrac s2\int_0^\infty r^{s-1}u'^2dr$ 임을 보이시오. (2) $\int_0^\infty r^{s}u\,u'\,dr=-\dfrac s2\langle r^{s-1}\rangle$ 임을 보이시오. (이런 적분들을 방정식에 $r^su'$, $r^{s-1}u$ 를 곱한 식에 넣어 정리한 것이 크라머르스 관계이다.) (3) 가장 간단한 경우로, 방정식에 $u$ 를 곱해 적분한 식과 비리얼 정리 $\langle T\rangle=\tfrac12\langle1/r\rangle$ 을 결합해 $\langle1/r\rangle=1/n^2$ 을 확인하시오. 원자 단위에서 $\langle T\rangle=\tfrac12\int u'^2dr+\tfrac12l(l+1)\langle r^{-2}\rangle$ 이다.

<details>
<summary>정답 및 해설</summary>

**정답** 풀이

(1) $u'u''=\tfrac12(u'^2)'$ 이므로 $\int r^s\tfrac12(u'^2)'dr=\big[\tfrac12r^su'^2\big]_0^\infty-\tfrac s2\int r^{s-1}u'^2dr$. 무한대에서는 $u$ 가 지수적으로 줄어 경계항이 0 이고, 원점에서는 $u'\approx(l+1)r^l$ 이므로 $r^su'^2\sim r^{s+2l}$ 이고, 이것이 0 으로 가는(그리고 오른쪽 적분 $\int r^{s-1}u'^2dr$ 이 원점에서 수렴하는) 조건은 정확히 $s+2l>0$ 이다. $s\ge1$ 이면 모든 $l$ 에서 성립하고, $l\ge1$ 이면 $s=-1$ 도 허용된다(문제 15 의 $\langle1/r^3\rangle$). ($s=0$, $l=0$ 이면 $u'(0)^2$ 이 남는다. 크라머르스 관계의 완전한 유도에서는 이런 항이 따로 처리된다.)
(2) $uu'=\tfrac12(u^2)'$ 이고 $r^su^2\sim r^{s+2l+2}\to0$ ($s+2l+2>0$) 이므로 $\int r^suu'dr=-\tfrac s2\int r^{s-1}u^2dr=-\tfrac s2\langle r^{s-1}\rangle$.
(3) 방정식에 $u$ 를 곱해 적분하면 왼쪽은 부분 적분으로 $\int uu''dr=-\int u'^2dr$, 오른쪽은 $l(l+1)\langle r^{-2}\rangle-2\langle r^{-1}\rangle+1/n^2$. 왼쪽을 $-2\langle T\rangle+l(l+1)\langle r^{-2}\rangle$ 로 쓰면 $\langle r^{-2}\rangle$ 항이 지워져 $\langle T\rangle-\langle r^{-1}\rangle=-\dfrac{1}{2n^2}$, 곧 $\langle T\rangle+\langle V\rangle=E_n$ 이다. 비리얼 정리를 넣으면 $-\tfrac12\langle r^{-1}\rangle=-\dfrac{1}{2n^2}$, $\langle1/r\rangle=1/n^2$.

**채점 포인트** ① 완전 미분으로 바꾸는 부분 적분 ② 경계항이 사라지는 조건($r^{s+2l}$) ③ 두 식을 결합해 $\langle1/r\rangle$ 을 얻는 과정

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 중심력 문제는 $\psi=R_{nl}(r)Y_l^m(\theta,\phi)$ 로 분리되고, $u=rR$ 은 원심 장벽 $\hbar^2l(l+1)/2mr^2$ 이 더해진 1차원 지름 방정식을 따른다. 고전역학의 유효 퍼텐셜과 같은 생각이다.
- 경계 조건은 모든 $l$ 에서 $u(0)=0$, $u(\infty)=0$ 이다. 원점 근처에서 $u\propto r^{l+1}$ 이므로 $l=0$ 상태만 핵 위치에 확률 밀도를 가진다. 같은 $l$ 의 $2l+1$ 겹 축퇴는 구 대칭이면 언제나 생긴다.
- 자유 입자의 지름 함수는 구면 베셀 함수 $j_l(kr)$ 이고, 무한 구형 우물의 준위는 $E=\hbar^2\beta_{Nl}^2/2ma^2$ ($\beta$ 는 $j_l$ 의 영점)이다. 구형 우물의 $l=0$ 해는 1차원 우물의 홀 해이므로 얕은 3차원 우물에는 속박 상태가 없을 수 있다($V_0a^2<\pi^2\hbar^2/8m$).
- 수소의 지름 방정식은 점근 꼴($e^{-\rho/2}$, $\rho^{l+1}$)을 떼고 급수로 풀면 점화식 $c_{j+1}=\frac{j+l+1-\lambda}{(j+1)(j+2l+2)}c_j$ 를 얻는다. 끊기지 않으면 $e^{+\rho/2}$ 로 발산하므로 $\lambda=n$ 이어야 하고, $E_n=-\mu c^2(Z\alpha)^2/2n^2$ 이다.
- 지름 함수는 $\rho^le^{-\rho/2}L_{n-l-1}^{2l+1}(\rho)$, $\rho=2Zr/na_\mu$ 이며, 지름 마디는 $n-l-1$ 개이다.
- 서로 다른 $l$ 끼리의 축퇴($n^2$)는 $1/r$ 퍼텐셜의 숨은 대칭(양자 라플라스–룽게–렌츠 벡터, SO(4))에서 온다. 퍼텐셜이 $1/r$ 에서 벗어나면 풀린다. 등방 진동자는 $l$ 이 2씩 다른 상태끼리 축퇴한다.
- 비리얼 정리로 $\langle1/r\rangle=Z/n^2a_\mu$, 파인만–헬만 정리로 $\langle1/r^2\rangle$, 크라머르스 관계로 $\langle r\rangle$, $\langle r^2\rangle$, $\langle1/r^3\rangle$ 을 적분 없이 얻는다. 원 궤도 상태의 $\sigma_r/\langle r\rangle=1/\sqrt{2n+1}$ 은 대응 원리를 보여 준다.
- 수소꼴 계는 $Z$ 와 환산 질량 $\mu$ 로만 달라진다: $E\propto Z^2\mu$, 크기 $\propto1/Z\mu$. 뮤온 수소는 186배 작고, 포지트로늄은 두 배 크다. 크기가 핵 반지름에 가까워지면 점전하 모형이 무너진다.
- 쌍극자 행렬 원소는 지름 적분 × 각 적분이고, 선택 규칙 $\Delta l=\pm1$, $\Delta m=0,\pm1$ 은 각 적분(반전성, $\cos\theta\,Y_l^m$ 점화식, $\hat L_z$ 교환자)에서 나온다. 2s 는 $\Delta l=0$ 때문에 준안정하다.

| 주요 식 | 쓰임 |
|---|---|
| $-\frac{\hbar^2}{2m}u''+\left[V+\frac{\hbar^2l(l+1)}{2mr^2}\right]u=Eu$ | 지름 방정식 |
| $E_{Nl}=\hbar^2\beta_{Nl}^2/2ma^2$, $j_l(\beta_{Nl})=0$ | 무한 구형 우물 |
| $E_n=-\frac{\mu}{m_e}\frac{Z^2}{n^2}E_\mathrm{R}$, $a_\mu=\frac{m_e}{\mu}a_0$ | 수소꼴 계의 준위와 크기 |
| $c_{j+1}=\frac{j+l+1-n}{(j+1)(j+2l+2)}c_j$ | 지름 다항식 만들기 |
| $\langle1/r\rangle=\frac{Z}{n^2a_\mu}$, $\langle1/r^2\rangle=\frac{Z^2}{n^3(l+1/2)a_\mu^2}$ | 비리얼·파인만–헬만 |
| $\langle r\rangle=\frac{a_\mu}{2Z}[3n^2-l(l+1)]$ | 크라머르스 관계 |
| $\Delta l=\pm1$, $\Delta m=0,\pm1$ | 전기 쌍극자 선택 규칙 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 중심력 문제 | 퍼텐셜이 거리 $r$ 에만 의존하는 문제. $\hat L^2$, $\hat L_z$ 와 $\hat H$ 가 교환한다 |
| 지름 방정식 | $u=rR$ 이 따르는 1차원 꼴의 방정식 |
| 원심 장벽 | 지름 방정식의 $\hbar^2l(l+1)/2mr^2$ 항 |
| 유효 퍼텐셜 | $V_\text{eff}=V+\hbar^2l(l+1)/2mr^2$ |
| 구면 베셀 함수 | 자유 입자 지름 방정식의 원점에서 유한한 해 $j_l(kr)$ |
| 무한 구형 우물 | 반지름 $a$ 의 구 안에서만 $V=0$ 인 퍼텐셜 |
| 끊김 조건 | 급수 해가 다항식으로 끊겨야 정규화된다는 조건. 양자화의 근원 |
| 라게르 버금 다항식 | 수소 지름 함수의 다항식 부분 $L_{n-l-1}^{2l+1}$ |
| 우연 축퇴 | 대칭에서 바로 보이지 않는 축퇴. 수소의 다른 $l$ 끼리의 축퇴 |
| 숨은 대칭 | 수소 원자에서 라플라스–룽게–렌츠 벡터가 만드는 SO(4) 대칭 |
| 비리얼 정리 | 정상 상태에서 $2\langle T\rangle=\langle\mathbf r\cdot\nabla V\rangle$ |
| 파인만–헬만 정리 | $dE/d\lambda=\langle\partial\hat H/\partial\lambda\rangle$ |
| 크라머르스 관계 | 수소에서 $\langle r^s\rangle$, $\langle r^{s-1}\rangle$, $\langle r^{s-2}\rangle$ 를 잇는 점화식 |
| 환산 질량 효과 | 핵의 유한한 질량 때문에 준위와 크기가 $\mu/m_e$ 만큼 바뀌는 것 |
| 특이 원자 | 뮤온 수소, 포지트로늄, 뮤오늄처럼 전자나 양성자 대신 다른 입자로 된 원자 |
| 선택 규칙 | 전이 행렬 원소가 0 이 아니기 위한 양자수 변화의 조건 |
| 준안정 상태 | 쌍극자 전이가 금지되어 오래 사는 들뜬 상태(수소 2s) |

### 다음 단원으로

이 단원에서 수소 원자의 상태는 $n$, $l$, $m_l$ 세 양자수로 완전히 정해졌다. 그러나 실제 수소의 스펙트럼선을 확대하면 더 잔 갈라짐이 보이고, 자기장 속에서는 이 단원의 $m_l$ 로 설명되지 않는 짝수 개의 갈라짐이 나타난다. 전자에게는 공간 속 운동과 무관한 각운동량, 곧 **스핀**이 있기 때문이다. 다음 단원 「스핀과 각운동량의 덧셈」에서는 스핀 1/2 의 상태와 측정, 자기장 속 세차와 자기 공명을 다루고, 궤도 각운동량 $\mathbf L$ 과 스핀 $\mathbf S$ 를 더해 전체 각운동량 $\mathbf J$ 를 만드는 규칙(클렙슈–고르단 계수)을 세운다. ⑦에서 맛본 '$l=1$ 짜리 함수 × $Y_l$ 은 $l\pm1$, $l$ 성분만 갖는다'는 사실이 그 규칙의 첫 예이며, 이 준비가 「시간 무관 섭동 이론」의 미세 구조 계산으로 이어진다.
