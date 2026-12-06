# 전자기학 4. 정자기학 — 흐르는 전하가 만드는 소용돌이 장
<!-- prev: emag-2, emag-3, uphy-9, umath-3 -->
<!-- next: emag-5 -->

> [!NOTE]
> **이 단원의 범위**
> - 로런츠 힘과 자기장 속 전하의 운동: 사이클로트론 운동과 나선, 교차한 전기장·자기장 속의 표류와 사이클로이드
> - 선·면·부피 전류와 전류 밀도, 전하 보존과 연속 방정식, 정상 전류의 조건
> - 비오–사바르 법칙: 유한한 직선 도선, 원형 고리의 축, 유한한 솔레노이드, 헬름홀츠 코일
> - 자기장의 발산과 회전: $\nabla\cdot\mathbf{B}=0$ 과 앙페르 법칙(적분형·미분형)의 유도와 응용
> - 벡터 퍼텐셜 $\mathbf{A}$ 와 게이지 자유, 쿨롱 게이지와 벡터 푸아송 방정식
> - 전류가 흐르는 면에서 자기장의 경계 조건
> - 벡터 퍼텐셜의 다중극 전개와 자기 쌍극자, 정전기학과의 대응

**학습 목표**

1. 로런츠 힘의 운동 방정식을 벡터 미분방정식으로 세워 풀고, 사이클로트론 운동·나선 운동·교차장 속의 사이클로이드 운동과 $\mathbf{E}\times\mathbf{B}$ 표류 속도를 유도할 수 있다.
2. 선·면·부피 전류를 전류 밀도 $\mathbf{J}$, 면전류 밀도 $\mathbf{K}$ 로 나타내고, 전하 보존에서 연속 방정식을 유도하여 정상 전류의 조건 $\nabla\cdot\mathbf{J}=0$ 을 설명할 수 있다.
3. 비오–사바르 법칙으로 유한한 도선, 원형 고리, 유한한 솔레노이드, 헬름홀츠 코일의 자기장을 적분해 구하고, 극한과 차원으로 결과를 점검할 수 있다.
4. 비오–사바르 법칙에서 $\nabla\cdot\mathbf{B}=0$ 과 $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ 를 유도하고, 대칭이 있는 전류 분포에 앙페르 법칙을 적용할 수 있다.
5. 벡터 퍼텐셜을 정의하고 게이지 변환의 자유를 설명하며, 쿨롱 게이지에서 $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$ 를 풀어 대표적인 전류 분포의 $\mathbf{A}$ 를 구할 수 있다.
6. 면전류가 있는 경계에서 $\mathbf{B}$ 의 수직·나란한 성분이 따르는 조건을 유도하고 적용할 수 있다.
7. 벡터 퍼텐셜을 다중극 전개하여 자기 홀극 항이 사라지고 쌍극자 항이 앞선다는 것을 보이며, 자기 쌍극자의 퍼텐셜과 자기장을 전기 쌍극자와 대응시켜 계산할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 일반물리학의 로런츠 힘·비오–사바르·앙페르 법칙, 정전기학의 발산·회전·전위·다중극 전개 |
| STEP 2. 기초 다지기 | 벡터 항등식, $\nabla^2(1/\lvert\mathbf{r}-\mathbf{r}'\rvert)=-4\pi\delta^3$, 스토크스 정리, 르장드르 전개 |
| STEP 3. 핵심 개념 | 로런츠 힘 → 교차장 운동 → 전류 밀도와 연속 방정식 → 비오–사바르 → $\nabla\cdot\mathbf{B}$, $\nabla\times\mathbf{B}$ → 벡터 퍼텐셜 → 경계 조건 → 다중극 전개와 쌍극자 → 정전기학과의 대응 |
| STEP 4. 오개념 바로잡기 | "자기력이 일을 해서 물체를 들어 올린다", "앙페르 법칙의 전류는 고리 안 어디로 흘러도 같다" 같은 착각 |
| STEP 5. 대학원·연구로 | 아하로노프–봄 효과와 자기 홀극, 플라스마의 안내 중심 표류와 자기 거울 |
| STEP 6. 생활·산업·진로 | 홀 추력기, 마그네트론, MRI 코일, 원자 포획 장치 |

---

## 🗺️ 단원 들어가기

정지한 전하만 있는 세계는 「정전기학」에서 「물질 속의 전기장」까지 세 단원에 걸쳐 끝을 보았다. 그 세계의 모든 것은 쿨롱 법칙 하나와 두 미분 방정식 $\nabla\cdot\mathbf{E}=\rho/\varepsilon_0$, $\nabla\times\mathbf{E}=0$ 에 담겨 있었다. 이제 전하를 **움직이게** 하자. 그러면 전혀 다른 성질의 장이 하나 더 나타난다. 이 장은 정지한 전하에는 힘을 주지 않고, 움직이는 전하에만 그 속도에 **수직으로** 힘을 준다. 그리고 그 장선은 어디서 시작하지도 끝나지도 않고 전류를 감고 돈다.

일반물리학 「전류·회로와 자기장」에서 우리는 이 장의 결과를 몇 가지 배웠다. 직선 도선 주위의 $\mu_0I/2\pi s$, 솔레노이드 속의 $\mu_0nI$, 원운동의 반지름 $mv/qB$. 전공 정자기학은 같은 이야기를 **미분 법칙**으로 다시 쓴다. 정전기학이 $\nabla\cdot\mathbf{E}$ 와 $\nabla\times\mathbf{E}$ 로 완결되었듯, 정자기학은 다음 두 줄로 완결된다.

$$
\nabla\cdot\mathbf{B} = 0, \qquad \nabla\times\mathbf{B} = \mu_0\mathbf{J}
$$

정전기학과 정확히 '뒤집힌' 모양이다. 전기장은 발산이 있고 회전이 없으며, 자기장은 회전이 있고 발산이 없다. 이 차이에서 나머지가 모두 나온다. 전기장을 스칼라 전위의 기울기로 쓸 수 있었던 것처럼, 자기장은 **벡터 퍼텐셜**의 회전으로 쓸 수 있다. 전위를 멀리서 다중극으로 전개했던 것처럼, 벡터 퍼텐셜도 전개할 수 있는데, 이번에는 홀극 항이 언제나 0이다. 자연에 자기 홀극이 (지금까지) 없다는 사실이 수식의 한 항으로 드러나는 것이다.

이 단원을 마치면 사이클로트론과 마그네트론 속 전자의 궤적을 손으로 풀고, 실험실 코일이 만드는 장을 설계하며, 원자와 지구를 같은 자기 쌍극자의 식으로 다룰 수 있다. 물질 속의 자기장(자기화, 보조장 $\mathbf{H}$)과 쌍극자가 받는 힘·토크는 다음 단원 「물질 속의 자기장」의 몫이다.

```mermaid
flowchart LR
    A["로런츠 힘<br/>F = q·(E + v×B)"] --> B["입자의 운동<br/>사이클로트론, E×B 표류"]
    C["전류 밀도 J<br/>연속 방정식"] --> D["비오–사바르 법칙"]
    D --> E["∇·B = 0"]
    D --> F["∇×B = μ₀J<br/>앙페르 법칙"]
    E --> G["벡터 퍼텐셜<br/>B = ∇×A"]
    F --> G
    G --> H["게이지 자유<br/>쿨롱 게이지"]
    E --> I["경계 조건"]
    F --> I
    G --> J["다중극 전개<br/>자기 쌍극자"]
    J --> K["다음 단원<br/>물질 속의 자기장"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전류·회로와 자기장」 '로런츠 힘', '자기장 속의 원운동' | $\mathbf{F}=q\mathbf{v}\times\mathbf{B}$, $r=mv/qB$, 속도 선택기 $v=E/B$, 질량 분석기 | 운동 방정식을 벡터 미분방정식으로 풀기, 교차장 속 사이클로이드와 일반적인 $\mathbf{E}\times\mathbf{B}$ 표류 |
| 일반물리학 「전류·회로와 자기장」 '비오–사바르 법칙', '앙페르 법칙과 솔레노이드' | 무한 직선 도선, 고리의 중심과 축, 앙페르 법칙으로 구한 솔레노이드·토로이드 | 유한한 도선·솔레노이드, 헬름홀츠 코일, 면·부피 전류, 미분형 $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ 의 **유도** |
| 일반물리학 「전류·회로와 자기장」 '전류 도선이 받는 힘과 토크' | 자기 쌍극자 모멘트 $\boldsymbol{\mu}=NI\mathbf{A}$, 먼 곳에서 $B\propto1/z^3$ | 벡터 퍼텐셜의 다중극 전개로 얻는 쌍극자 장의 완전한 식, 일반 전류 분포의 $\mathbf{m}=\frac{1}{2}\int\mathbf{r}\times\mathbf{J}\,d\tau$ |
| 전자기학 「정전기학」 | 가우스 법칙의 미분형, $\nabla\times\mathbf{E}=0$, 전위와 푸아송 방정식, 경계 조건 | 같은 틀을 자기장에: 발산·회전, 벡터 퍼텐셜과 벡터 푸아송 방정식, $\mathbf{B}$ 의 경계 조건 |
| 전자기학 「전위를 구하는 방법」 '다중극 전개' | $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 의 르장드르 전개, 홀극·쌍극자 항, 원점 의존성 | 벡터 퍼텐셜의 전개, 홀극 항이 늘 0인 까닭, 자기 쌍극자의 원점 무관성 |
| 수학 도구 3 「벡터와 벡터 미적분」 '회전', '스토크스 정리', '보존력과 퍼텐셜' | 기울기·발산·회전, 스토크스 정리, 회전이 0인 장 = 기울기 | 발산이 0인 장 = 회전(벡터 퍼텐셜), 회전의 회전 항등식, 원통·구면 좌표의 회전 |

### 준비 운동 (사전 진단)

**Q1.** 양성자가 $\mathbf{v}=v\,\hat{\mathbf{x}}$ 로 자기장 $\mathbf{B}=B\,\hat{\mathbf{z}}$ 속에 들어왔다. 양성자가 처음 받는 힘의 방향은?

**Q2.** 정전기장 $\mathbf{E}$ 에 대해 $\nabla\times\mathbf{E}=0$ 이면 $\mathbf{E}=-\nabla V$ 로 쓸 수 있는 까닭을 수학 도구의 정리 이름을 들어 한 문장으로 쓰시오.

**Q3.** 항등식 $\nabla\cdot(\nabla\times\mathbf{F})$ 의 값은? 이것이 자기장에 대해 무엇을 암시하는가?

**Q4.** 반지름 $R$ 인 원형 고리에 전류 $I$ 가 흐른다. 중심의 자기장 크기와, 축 위 아주 먼 곳($z\gg R$)에서 자기장이 $z$ 의 몇 제곱에 반비례하는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $-\hat{\mathbf{y}}$ 방향. $\hat{\mathbf{x}}\times\hat{\mathbf{z}}=-\hat{\mathbf{y}}$ 이므로 $\mathbf{F}=evB(-\hat{\mathbf{y}})$.

**Q2.** 스토크스 정리에 따라 회전이 0이면 임의의 닫힌 경로에서 선적분이 0이므로, $\mathbf{E}$ 의 선적분이 경로와 무관해져 위치만의 함수 $V$ 를 정의할 수 있다(수학 도구 3 '보존력과 퍼텐셜').

**Q3.** 0이다. 어떤 장을 다른 벡터장의 회전으로 쓸 수 있으면 그 장의 발산은 0이다. 거꾸로 자기장처럼 발산이 0인 장은 어떤 벡터장(벡터 퍼텐셜)의 회전으로 쓸 수 있으리라 짐작할 수 있다(STEP 3 ⑥).

**Q4.** 중심 $\mu_0I/2R$, 먼 곳에서는 $z^{-3}$ 에 반비례($B\approx\mu_0IR^2/2z^3$).

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 벡터 항등식 — 정자기학의 문법

정자기학의 유도는 대부분 몇 개의 벡터 항등식으로 이루어진다. 수학 도구 3 '벡터 연산 요약'과 '회전'에서 익힌 것들을 이 단원에서 쓸 꼴로 모아 둔다.

| 항등식 | 이 단원에서 쓰이는 곳 |
|---|---|
| $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}(\mathbf{a}\cdot\mathbf{c})-\mathbf{c}(\mathbf{a}\cdot\mathbf{b})$ | 교차장 운동, 쌍극자 장의 정리 |
| $\nabla\times(\nabla f)=0$ | 게이지 변환이 $\mathbf{B}$ 를 바꾸지 않는다 |
| $\nabla\cdot(\nabla\times\mathbf{F})=0$ | $\mathbf{B}=\nabla\times\mathbf{A}$ 이면 저절로 $\nabla\cdot\mathbf{B}=0$ |
| $\nabla\times(\nabla\times\mathbf{F})=\nabla(\nabla\cdot\mathbf{F})-\nabla^2\mathbf{F}$ | 벡터 푸아송 방정식 $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$ |
| $\nabla\cdot(\mathbf{F}\times\mathbf{G})=\mathbf{G}\cdot(\nabla\times\mathbf{F})-\mathbf{F}\cdot(\nabla\times\mathbf{G})$ | 비오–사바르 장의 발산 |
| $\nabla\times(f\mathbf{F})=f\,\nabla\times\mathbf{F}-\mathbf{F}\times\nabla f$ | 비오–사바르 장을 $\nabla\times\mathbf{A}$ 로 바꾸기 |

**예** $\mathbf{F}=\tfrac{1}{2}\mathbf{B}_0\times\mathbf{r}$ ($\mathbf{B}_0$ 는 일정한 벡터)의 회전을 구하자. 넷째 칸이 아니라 '곱의 회전' 공식 $\nabla\times(\mathbf{a}\times\mathbf{b})=\mathbf{a}(\nabla\cdot\mathbf{b})-\mathbf{b}(\nabla\cdot\mathbf{a})+(\mathbf{b}\cdot\nabla)\mathbf{a}-(\mathbf{a}\cdot\nabla)\mathbf{b}$ 에 $\mathbf{a}=\mathbf{B}_0$, $\mathbf{b}=\mathbf{r}$ 를 넣으면 $\nabla\cdot\mathbf{r}=3$, $(\mathbf{B}_0\cdot\nabla)\mathbf{r}=\mathbf{B}_0$ 이고 나머지는 0이므로 $\nabla\times\mathbf{F}=\tfrac{1}{2}(3\mathbf{B}_0-\mathbf{B}_0)=\mathbf{B}_0$ 이다. 이 $\mathbf{F}$ 가 ⑥에서 균일한 자기장의 벡터 퍼텐셜이 된다.

### 디딤돌 2. 분리 벡터와 $\nabla^2(1/\lvert\mathbf{r}-\mathbf{r}'\rvert) = -4\pi\delta^3(\mathbf{r}-\mathbf{r}')$

원천점 $\mathbf{r}'$ 에서 관측점 $\mathbf{r}$ 로 가는 **분리 벡터**는 따로 글자를 붙이지 않고 $\mathbf{r}-\mathbf{r}'$, 그 크기는 $\lvert\mathbf{r}-\mathbf{r}'\rvert$ 로 쓴다(「정전기학」과 같은 표기). 이 단원 내내 쓰는 세 가지 결과는 다음과 같다. 기울기 $\nabla$ 는 관측점 $\mathbf{r}$ 에 대한 미분, $\nabla'$ 는 원천점 $\mathbf{r}'$ 에 대한 미분이다.

$$
\begin{aligned}
\nabla\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} &= -\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3} \\
&= -\nabla'\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} \\
\nabla\cdot\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3} &= 4\pi\delta^3(\mathbf{r}-\mathbf{r}') \\
\nabla^2\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} &= -4\pi\delta^3(\mathbf{r}-\mathbf{r}')
\end{aligned}
$$

첫 식은 $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 이 $\mathbf{r}-\mathbf{r}'$ 에만 의존하므로 두 점 가운데 어느 쪽으로 미분하든 부호만 바뀐다는 뜻이다. 둘째 식은 점전하의 쿨롱 장이 원점 밖에서는 발산이 0이고 원점에 단위 원천 $4\pi$ 를 가진다는, 수학 도구 8 '디랙 델타 함수'와 「정전기학」에서 익힌 결과이다.

**예** $\nabla\cdot((\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3)$ 을 원천점 둘레 반지름 $a$ 인 구 안에서 부피 적분하면, 구면에서 장의 크기가 $1/a^2$ 이고 방향이 바깥 법선이므로 발산 정리로 $\oint(1/a^2)\,a^2d\Omega=4\pi$ 이다. $a$ 를 얼마나 작게 잡든 $4\pi$ 이고 원점 밖에서는 발산이 0이므로, 이 발산은 $4\pi\delta^3$ 일 수밖에 없다.

### 디딤돌 3. 스토크스 정리와 오른손 규칙

수학 도구 3 '스토크스 정리'를 다시 쓴다. 닫힌 곡선 $C$ 와 그것을 테두리로 하는 **아무** 곡면 $S$ 에 대해

$$
\oint_C \mathbf{F}\cdot d\mathbf{l} = \int_S (\nabla\times\mathbf{F})\cdot d\mathbf{a}
$$

곡선을 도는 방향과 면의 법선 $d\mathbf{a}$ 의 방향은 오른손 규칙으로 묶인다(네 손가락이 도는 방향이면 엄지가 법선). 같은 테두리를 갖는 곡면은 무수히 많은데, 오른쪽 값이 어느 곡면을 고르든 같으려면 $\nabla\times\mathbf{F}$ 를 지나는 선속이 닫힌 곡면에서 0이어야 한다. 그 조건이 바로 $\nabla\cdot(\nabla\times\mathbf{F})=0$ 이다. ⑤에서 이 사실이 앙페르 법칙의 '둘러싼 전류'가 잘 정의되려면 정상 전류($\nabla\cdot\mathbf{J}=0$)여야 한다는 조건으로 나타난다.

**예** $\mathbf{F}=(-y,\,x,\,0)$ 에 대해 원점 중심 반지름 $R$ 인 원을 시계 반대 방향으로 돌면 $\oint\mathbf{F}\cdot d\mathbf{l}=R\cdot2\pi R=2\pi R^2$ 이고, $\nabla\times\mathbf{F}=2\hat{\mathbf{z}}$ 이므로 오른쪽은 $2\cdot\pi R^2$ 으로 같다.

### 디딤돌 4. $1/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 의 르장드르 전개

「전위를 구하는 방법」 '다중극 전개'에서 $r'<r$ 일 때 다음을 썼다. $\gamma$ 는 $\mathbf{r}$ 과 $\mathbf{r}'$ 사이의 각, $P_l$ 은 르장드르 다항식(수학 도구 8)이다.

$$
\begin{aligned}
\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} &= \frac{1}{\sqrt{r^2+r'^2-2rr'\cos\gamma}} \\
&= \sum_{l=0}^{\infty}\frac{r'^l}{r^{l+1}}P_l(\cos\gamma)
\end{aligned}
$$

앞의 두 항은 $P_0=1$, $P_1(\cos\gamma)=\cos\gamma$ 이므로

$$
\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} \approx \frac{1}{r} + \frac{r'\cos\gamma}{r^2} = \frac{1}{r}+\frac{\hat{\mathbf{r}}\cdot\mathbf{r}'}{r^2}
$$

전기 쌍극자 항이 이 둘째 항에서 나왔듯, ⑧에서 자기 쌍극자 항도 이 항에서 나온다.

**예** $r=10r'$ 이고 $\gamma=0$ 이면 정확한 값은 $1/(r-r')=1/(0.9r)=1.1111/r$ 이고, 두 항까지의 전개는 $1/r+0.1/r=1.1000/r$ 로 1 % 안으로 맞는다. 셋째 항 $r'^2P_2(1)/r^3=0.01/r$ 까지 넣으면 $1.1100/r$ 이 된다.

---

## STEP 3. 📘 핵심 개념

### ① 로런츠 힘과 사이클로트론 운동

#### 자기장의 정의와 로런츠 힘

전하 $q$ 가 속도 $\mathbf{v}$ 로 움직일 때 받는 전자기력은 실험적으로 다음 꼴이다.

$$
\mathbf{F} = q\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right)
$$

이것이 **로런츠 힘(Lorentz force)** 이다. 전기장은 정지한 시험 전하로, 자기장 $\mathbf{B}$ 는 움직이는 시험 전하가 받는 힘 가운데 속도에 비례하는 부분으로 정의된다. 이 식은 맥스웰 방정식에서 나오는 것이 아니라 그와 나란히 세우는 독립된 가정이다. 장이 전하를 어떻게 움직이는지는 이 식이, 전하가 장을 어떻게 만드는지는 맥스웰 방정식이 말한다.

**자기력은 일을 하지 않는다.** 전하가 $d\mathbf{l}=\mathbf{v}\,dt$ 만큼 움직일 때 자기력이 하는 일은 $q(\mathbf{v}\times\mathbf{B})\cdot\mathbf{v}\,dt=0$ 이다. 따라서 운동 에너지의 변화율은 전기장만으로 정해진다.

$$
\frac{dK}{dt} = \mathbf{F}\cdot\mathbf{v} = q\,\mathbf{E}\cdot\mathbf{v}
$$

자석이 쇠붙이를 들어 올리는 장면은 이 결론과 어긋나 보이지만, 그 일을 실제로 하는 것은 자기력이 아니라는 점을 「물질 속의 자기장」과 「전자기 유도와 맥스웰 방정식」에서 따져 본다.

#### 균일한 자기장 속의 운동 방정식

$\mathbf{E}=0$, $\mathbf{B}=B\hat{\mathbf{z}}$ (균일)이라 하자. $\mathbf{v}\times\mathbf{B}=(v_yB,\,-v_xB,\,0)$ 이므로 운동 방정식 $m\dot{\mathbf{v}}=q\mathbf{v}\times\mathbf{B}$ 는 성분별로

$$
\begin{aligned}\dot{v}_x &= \omega_c v_y, \qquad \dot{v}_y = -\omega_c v_x, \\ \dot{v}_z &= 0, \qquad \omega_c \equiv \frac{qB}{m}\end{aligned}
$$

이다. $\omega_c$ 를 **사이클로트론 진동수(cyclotron frequency)** 라 한다(전하의 부호를 품은 양으로 둔다). 처음 두 식은 서로 얽혀 있으므로 수학 도구 6 '복소수와 복소 평면'의 방법대로 복소 속도 $w=v_x+iv_y$ 를 만들면 하나로 합쳐진다.

$$
\begin{aligned}\dot{w} &= \omega_c v_y - i\omega_c v_x = -i\omega_c w \\
\;\Rightarrow\; w(t) &= v_\perp e^{-i(\omega_c t-\phi)}\end{aligned}
$$

속도의 수직 성분은 크기 $v_\perp$ 를 유지한 채 각속도 $\omega_c$ 로 돈다. $q>0$ 이면 $+z$ 쪽에서 내려다볼 때 **시계 방향**, $q<0$ 이면 시계 반대 방향이다. 한 번 더 적분하면 위치도 원을 그리며, 반지름(**라모어 반지름**, 또는 회전 반지름)은

$$
r_c = \frac{v_\perp}{\lvert\omega_c\rvert} = \frac{mv_\perp}{\lvert q\rvert B}
$$

이다. 나란한 성분 $v_z$ 는 그대로이므로 일반적인 궤도는 자기장 방향 축을 감는 **나선**이고, 한 바퀴에 나아가는 거리(피치)는 $v_z\cdot2\pi/\lvert\omega_c\rvert$ 이다.

<!-- 그림 요청: 균일한 자기장 B = B ẑ 속의 양전하 나선 궤도 3D 그림. z축(위쪽)을 따라 파란 자기장 화살표 여러 개. 나선은 반지름 r_c, 피치 p 를 치수선으로 표시하고 4바퀴 그린다. 한 점에서 속도 v(초록)를 v_∥(z 방향)와 v_⊥(xy 평면)로 나눈 성분 화살표와, 그 점에서 중심을 향하는 힘 F = qv×B(주황). +z 에서 내려다본 작은 삽입 그림에 양전하는 시계 방향, 음전하는 시계 반대 방향 회전 화살표. -->

> [!IMPORTANT]
> **도는 전하는 반자성이다.** 도는 양전하는 $+z$ 에서 보아 시계 방향, 즉 $-\hat{\mathbf{z}}$ 방향의 자기 쌍극자 모멘트를 가진 고리 전류와 같다. 음전하는 반대 방향으로 돌지만 전하의 부호도 반대여서 역시 $-\hat{\mathbf{z}}$ 방향이다. 어느 전하든 회전 운동이 만드는 자기 모멘트는 **바깥 자기장과 반대**이고 그 크기는 $\mu=\tfrac{1}{2}\lvert q\rvert v_\perp r_c=K_\perp/B$ ($K_\perp=\tfrac{1}{2}mv_\perp^2$)이다. 플라스마가 자기장을 밀어내는 성질과 STEP 5의 자기 거울이 이 사실에서 나온다.

#### 속력이 빠를 때

속력이 광속에 가까우면 운동 방정식은 $d(\gamma m\mathbf{v})/dt=q\mathbf{v}\times\mathbf{B}$ 이다. 자기력은 일을 하지 않으므로 속력과 $\gamma$ 가 일정하고, 위의 풀이에서 $m$ 을 $\gamma m$ 으로 바꾸기만 하면 된다. 진동수 $\omega=qB/\gamma m$ 은 에너지가 커질수록 줄어든다. 고정된 진동수로 가속하는 사이클로트론이 수십 MeV(양성자)에서 한계에 이르는 까닭이다. 상대론적 운동은 「전기역학과 상대성 이론」에서 다시 다룬다.

#### 예제 1 — 10 keV 전자의 나선

운동 에너지 $10.0\ \mathrm{keV}$ 인 전자가 $B=0.100\ \mathrm{T}$ 인 균일한 자기장에 $30.0^\circ$ 의 각으로 들어온다. (1) 상대론적 효과를 무시할 수 있는지 판단하고, (2) 회전 반지름, 주기, 피치를 구하시오.

**풀이**
(1) $\gamma=1+K/m_ec^2=1+10.0/511=1.020$ 이므로 2 % 효과이다. 유효 숫자 세 자리를 원하면 상대론적으로 계산한다. $v=c\sqrt{1-1/\gamma^2}=5.85\times10^7\ \mathrm{m/s}$ (비상대론적 $\sqrt{2K/m_e}$ 는 $5.93\times10^7\ \mathrm{m/s}$).
(2) $v_\perp=v\sin30.0^\circ=2.92\times10^7\ \mathrm{m/s}$, $v_\parallel=5.06\times10^7\ \mathrm{m/s}$.

$$
\begin{aligned}
r_c &= \frac{\gamma m_ev_\perp}{eB} = 1.69\ \mathrm{mm} \\
T &= \frac{2\pi\gamma m_e}{eB} = 3.64\times10^{-10}\ \mathrm{s} \\
p &= v_\parallel T = 1.84\ \mathrm{cm}
\end{aligned}
$$

- 점검: 진동수 $1/T=2.75\ \mathrm{GHz}$ 이다. 비상대론적 전자의 사이클로트론 진동수는 $eB/2\pi m_e=28.0\ \mathrm{GHz/T}$ 로 외워 두면 편하며, $0.100\ \mathrm{T}$ 에서 $2.80\ \mathrm{GHz}$ 를 $\gamma=1.020$ 으로 나눈 값과 맞는다. 피치가 반지름의 약 11배이므로 길쭉한 나선이다.

#### ✔ 바로 확인

1. (O/X) 균일한 자기장만 있을 때 하전 입자의 운동 에너지는 일정하다.
2. 빈칸: 사이클로트론 진동수 $qB/m$ 은 입자의 (    )과 무관하다(비상대론적일 때).
3. 양성자와 전자가 같은 자기장 속에서 같은 속력으로 수직으로 돈다. 회전 반지름의 비 $r_p/r_e$ 는?

<details>
<summary>정답</summary>

1. O — $dK/dt=q\mathbf{E}\cdot\mathbf{v}=0$
2. 속력(에너지) — 반지름만 속력에 비례한다.
3. $m_p/m_e\approx1836$ — $r=mv/\lvert q\rvert B$

</details>

### ② 교차한 전기장과 자기장 — 표류와 사이클로이드

#### $\mathbf{E}\times\mathbf{B}$ 표류

이번에는 균일한 자기장 $\mathbf{B}$ 에 수직인 균일한 전기장 $\mathbf{E}$ 도 있다고 하자. 핵심 발상은 **적당히 움직이는 기준틀로 옮기면 전기장의 효과가 사라진다**는 것이다. 속도를 $\mathbf{v}=\mathbf{u}+\mathbf{v}_d$ ($\mathbf{v}_d$ 는 일정한 벡터)로 나누어 넣으면

$$
m\dot{\mathbf{u}} = q\left(\mathbf{E}+\mathbf{v}_d\times\mathbf{B}\right) + q\,\mathbf{u}\times\mathbf{B}
$$

이다. 괄호가 0이 되게 $\mathbf{v}_d$ 를 고를 수 있으면 $\mathbf{u}$ 는 ①의 순수한 회전 운동을 한다. $\mathbf{v}_d=\mathbf{E}\times\mathbf{B}/B^2$ 을 넣어 보면, STEP 2 디딤돌 1의 삼중곱 공식으로

$$
\begin{aligned}\mathbf{v}_d\times\mathbf{B} &= \frac{(\mathbf{E}\times\mathbf{B})\times\mathbf{B}}{B^2} \\ &= \frac{\mathbf{B}(\mathbf{E}\cdot\mathbf{B})-\mathbf{E}B^2}{B^2} = -\mathbf{E}\end{aligned}
$$

($\mathbf{E}\perp\mathbf{B}$ 이므로 $\mathbf{E}\cdot\mathbf{B}=0$) 가 되어 괄호가 정확히 0이다. 따라서

$$
\boxed{\;\mathbf{v}_d = \frac{\mathbf{E}\times\mathbf{B}}{B^2}\;}
$$

입자의 운동은 '회전'에 '일정한 속도 $\mathbf{v}_d$ 의 평행 이동'을 더한 것이다. 이 **$\mathbf{E}\times\mathbf{B}$ 표류(drift)** 속도는 **전하의 부호와 질량에 무관**하다. 양이온과 전자가 같은 방향, 같은 속력으로 표류하므로 플라스마 전체가 함께 흘러가고 알짜 전류는 생기지 않는다. 일반물리학의 속도 선택기는 $\mathbf{u}=0$, 즉 처음부터 $\mathbf{v}=\mathbf{v}_d$ 로 들어온 입자만 곧게 지나가는 특수한 경우였다.

물리적 그림은 이렇다. 양전하가 전기장 방향으로 가속되면 빨라져 회전 반지름이 커지고, 되돌아올 때는 느려져 반지름이 작아진다. 큰 반원과 작은 반원이 번갈아 이어지면서 궤도의 중심이 $\mathbf{E}$ 와 $\mathbf{B}$ 모두에 수직으로 밀려간다. 전하 부호가 바뀌면 가속되는 쪽과 도는 방향이 함께 뒤집혀 표류 방향은 그대로이다.

> [!NOTE]
> 전기장 대신 일정한 힘 $\mathbf{F}$ (예: 중력 $m\mathbf{g}$)가 있으면 같은 논리로 $\mathbf{v}_F=\mathbf{F}\times\mathbf{B}/(qB^2)$ 이다. 이때는 $q$ 가 분모에 남아 양이온과 전자가 **반대로** 표류하고 전류가 생긴다. 전기장의 경우에만 $\mathbf{F}=q\mathbf{E}$ 의 $q$ 가 약분된다. 또 $\mathbf{E}$ 에 $\mathbf{B}$ 와 나란한 성분이 있으면 그 성분은 자기장 방향으로 입자를 계속 가속한다. 표류 속도가 광속을 넘는 $E>cB$ 이면 이 풀이는 성립하지 않는다(그런 기준틀이 없다).

#### 처음에 정지한 입자 — 사이클로이드

좌표를 $\mathbf{B}=B\hat{\mathbf{z}}$, $\mathbf{E}=E\hat{\mathbf{y}}$ 로 잡으면 $\mathbf{v}_d=(E/B)\hat{\mathbf{x}}$ 이다. 양전하($\omega_c=qB/m>0$)의 운동 방정식은

$$
\ddot{x} = \omega_c\dot{y}, \qquad \ddot{y} = \frac{qE}{m} - \omega_c\dot{x}
$$

원점에 정지해 있던 입자는 표류틀에서 $\mathbf{u}(0)=-v_d\hat{\mathbf{x}}$ 로 출발해 크기 $v_d$ 로 시계 방향으로 돈다. 즉 $\mathbf{u}=v_d(-\cos\omega_ct,\ \sin\omega_ct)$ 이고, 여기에 $v_d\hat{\mathbf{x}}$ 를 더해 적분하면

$$
\begin{aligned}x(t) &= a\left(\omega_ct - \sin\omega_ct\right), \quad y(t) = a\left(1-\cos\omega_ct\right), \\ a &= \frac{v_d}{\omega_c} = \frac{mE}{qB^2}\end{aligned}
$$

이다. 운동 방정식에 넣어 보면 성립함을 바로 확인할 수 있다. 이것은 반지름 $a$ 인 바퀴가 $x$ 축 위를 미끄러지지 않고 굴러갈 때 바퀴 테두리의 한 점이 그리는 **사이클로이드(cycloid)** 이다. 입자는 전기장 방향으로 최대 $2a$ 까지 올라갔다가 한 주기 $2\pi/\omega_c$ 마다 $y=0$ 에서 순간적으로 멈추며(뾰족점), 한 주기에 $2\pi a$ 씩 나아간다.

- 꼭대기($y=2a$)에서 속력은 $2v_d$ 이다. 에너지 보존 $\tfrac{1}{2}m(2v_d)^2=qE\cdot2a$ 로 점검된다($a=mv_d/qB$, $v_d=E/B$ 를 넣으면 양쪽이 $2mv_d^2$).
- 처음 속도가 $\mathbf{v}_0=v_0\hat{\mathbf{x}}$ 이면 표류틀의 회전 속력이 $\lvert v_0-v_d\rvert$ 가 되어 회전 반지름 $\lvert v_0-v_d\rvert/\omega_c$ 인 **트로코이드**가 된다. $0<v_0<2v_d$ 이면 물결 모양($v_0=v_d$ 이면 직선), $v_0=0$ 또는 $2v_d$ 이면 뾰족점이 있는 사이클로이드, $v_0>2v_d$ 또는 $v_0<0$ 이면 고리를 그린다(도전 문제 19).

<!-- 그림 요청: 교차장 속 양전하의 궤도 비교. 좌표: 가로 x(표류 방향, 0 ~ 4πa), 세로 y(전기장 방향, -4a ~ 2.5a), B는 화면에서 나오는 방향(⊙ 기호를 구석에 표시), E는 +y 방향 화살표. 세 곡선: (1) v₀ = 0 의 사이클로이드 x = a(θ − sinθ), y = a(1 − cosθ), θ: 0 ~ 4π (파랑), (2) v₀ = v_d 의 직선 y = 0 (회색 점선), (3) v₀ = 3v_d 의 고리 트로코이드: 일반식 x = v_d t + ((v₀ − v_d)/ω) sin ωt, y = ((v₀ − v_d)/ω)(cos ωt − 1) 에 v₀ = 3v_d, a = v_d/ω 를 넣은 x = a(θ + 2 sinθ), y = 2a(cosθ − 1), θ: 0 ~ 4π (빨강, y 는 0 ~ −4a). 첫 번째 곡선 위에 반지름 a 인 '굴러가는 바퀴' 원을 반투명하게 하나 그리고, 뾰족점과 꼭대기(y = 2a)에 점을 찍는다. 가로축 아래에 표류 속도 v_d = E/B 화살표. -->

<!-- 시뮬레이션 요청: 교차한 전기장과 자기장 속 하전 입자의 궤도(2D). 조작 변수: 전기장 E(0 ~ 2×10⁴ V/m), 자기장 B(0.005 ~ 0.05 T, 부호 포함), 처음 속도 v₀ 의 크기와 방향(각도), 입자 종류(전자, 양성자, 알파 입자) 또는 q/m 슬라이더, E 와 B 사이 각(90° 고정 모드와, B 에 나란한 E 성분을 더하는 모드). 화면: 궤적이 그려지는 평면(축 눈금 표시), 굴러가는 바퀴(표류틀의 회전 원) 표시 켜기·끄기, 안내 중심의 직선 경로, 읽기 값으로 표류 속도 E/B, 사이클로트론 진동수, 회전 반지름 |v₀ − v_d|/ω. v₀ = v_d 이면 직선(속도 선택기), v₀ = 0 이면 사이클로이드, v₀ > 2v_d 이면 고리가 생기는 것과, 입자를 바꿔도 표류 속도는 같고 바퀴 크기만 바뀌는 것을 보이게 한다. 기존 u-lorentz(상대론 인자), charge-in-field(자기장만 있는 나선)와 다른 교차장 전용 시뮬레이션이다. -->

#### 예제 2 — 전자와 양성자의 사이클로이드

$\mathbf{E}=1.00\times10^4\ \mathrm{V/m}\ \hat{\mathbf{y}}$, $\mathbf{B}=0.0100\ \mathrm{T}\ \hat{\mathbf{z}}$ 인 영역의 원점에 전자와 양성자를 각각 정지 상태로 놓는다. (1) 표류 속도, (2) 각 입자의 바퀴 반지름 $a$ 와 주기, (3) 각 입자가 전기장 방향으로 벗어나는 최대 거리를 구하시오.

**풀이**
(1) $\mathbf{v}_d=\mathbf{E}\times\mathbf{B}/B^2=(E/B)(\hat{\mathbf{y}}\times\hat{\mathbf{z}})=1.00\times10^6\ \mathrm{m/s}\ \hat{\mathbf{x}}$. 두 입자 모두 같다.
(2) 전자: $\lvert\omega_c\rvert=eB/m_e=1.76\times10^9\ \mathrm{s^{-1}}$, $a=v_d/\lvert\omega_c\rvert=0.569\ \mathrm{mm}$, 주기 $3.57\ \mathrm{ns}$.
양성자: $\omega_c=eB/m_p=9.58\times10^5\ \mathrm{s^{-1}}$, $a=1.04\ \mathrm{m}$, 주기 $6.56\ \mu\mathrm{s}$.
(3) 최대 거리 $2a$: 전자는 $1.14\ \mathrm{mm}$ ($-y$ 쪽, 전기력이 $-\hat{\mathbf{y}}$ 방향이므로), 양성자는 $2.09\ \mathrm{m}$ ($+y$ 쪽).
- 의미: 같은 장에서 둘은 같은 속도로 $+x$ 쪽으로 흘러가지만, 전자는 밀리미터 크기의 바퀴로, 양성자는 미터 크기의 바퀴로 구른다. $a=mE/(qB^2)$ 는 질량에 비례한다. 실험 장치가 수 cm 라면 전자는 '표류만 하는 입자'로, 양성자는 거의 '전기장 방향으로 가속되는 입자'로 보인다. 홀 추력기(STEP 6)가 전자는 가두고 이온만 뽑아내는 원리가 바로 이 차이이다.

#### ✔ 바로 확인

1. $E=2.0\times10^3\ \mathrm{V/m}$, $B=0.040\ \mathrm{T}$ 가 서로 수직일 때 표류 속력은?
2. (O/X) $\mathbf{E}\times\mathbf{B}$ 표류는 양이온과 전자를 서로 반대 방향으로 움직여 전류를 만든다.
3. 처음에 정지한 입자가 교차장에서 그리는 사이클로이드의 '바퀴 반지름'을 $m$, $q$, $E$, $B$ 로 쓰시오.

<details>
<summary>정답</summary>

1. $5.0\times10^4\ \mathrm{m/s}$ — $E/B$
2. X — 표류 속도에 $q$, $m$ 이 들어 있지 않아 둘이 함께 움직인다. 중력처럼 전하에 비례하지 않는 힘의 표류만 전류를 만든다.
3. $a=mE/(qB^2)$

</details>

### ③ 전류 밀도와 연속 방정식

#### 선·면·부피 전류

정자기학의 원천은 전류이다. 전하가 어떻게 퍼져 흐르는지에 따라 세 가지로 나타낸다.

| 분포 | 정의 | 단위 | 전하 밀도와 속도로 | 힘(자기장 $\mathbf{B}$ 속) |
|---|---|---|---|---|
| 선전류 $\mathbf{I}$ | 도선의 한 단면을 단위 시간에 지나는 전하 | $\mathrm{A}$ | $\mathbf{I}=\lambda\mathbf{v}$ | $\int I\,d\mathbf{l}\times\mathbf{B}$ |
| 면전류 밀도 $\mathbf{K}$ | 흐름에 수직인 단위 **폭**당 전류 | $\mathrm{A/m}$ | $\mathbf{K}=\sigma\mathbf{v}$ | $\int\mathbf{K}\times\mathbf{B}\,da$ |
| (부피) 전류 밀도 $\mathbf{J}$ | 흐름에 수직인 단위 **넓이**당 전류 | $\mathrm{A/m^2}$ | $\mathbf{J}=\rho\mathbf{v}$ | $\int\mathbf{J}\times\mathbf{B}\,d\tau$ |

운반자가 여러 종류이면 $\mathbf{J}=\sum_in_iq_i\mathbf{v}_i$ 이다(일반물리학 「전류·회로와 자기장」의 $J=nqv_d$). 곡면 $S$ 를 지나는 전류는 $I=\int_S\mathbf{J}\cdot d\mathbf{a}$, 곡선 $C$ 를 가로지르는 면전류는 $I=\int_C\lvert\mathbf{K}\times d\mathbf{l}\rvert$ 처럼 흐름에 수직인 성분만 센다. 세 표현은 서로 바꿔 쓸 수 있다: $I\,d\mathbf{l}\leftrightarrow\mathbf{K}\,da\leftrightarrow\mathbf{J}\,d\tau$. 아래의 모든 공식을 선전류로 쓴 것은 이 대응으로 면·부피 전류의 식으로 옮겨 쓴다.

#### 전하 보존에서 연속 방정식으로

부피 $\mathcal{V}$ 안의 전하 $Q=\int\rho\,d\tau$ 가 줄어드는 비율은 경계면 $S$ 로 빠져나가는 전류와 같아야 한다. 전하는 생기거나 없어지지 않기 때문이다.

$$
\oint_S\mathbf{J}\cdot d\mathbf{a} = -\frac{d}{dt}\int_{\mathcal{V}}\rho\,d\tau
$$

왼쪽에 발산 정리를 쓰고, 부피가 고정되어 있으므로 시간 미분을 적분 안으로 넣으면 $\int_{\mathcal{V}}(\nabla\cdot\mathbf{J}+\partial\rho/\partial t)\,d\tau=0$ 이다. 이것이 **아무** 부피에서나 성립하므로 적분하는 함수 자체가 0이어야 한다.

$$
\boxed{\;\nabla\cdot\mathbf{J} = -\frac{\partial\rho}{\partial t}\;}
$$

이것이 **연속 방정식(continuity equation)** 이며, 국소적인 전하 보존의 수학적 표현이다(유체의 질량 보존, 양자역학의 확률 흐름과 같은 꼴). 전자기장의 보존 법칙은 「전자기장의 보존 법칙」에서 이 식을 출발점으로 삼는다.

#### 정상 전류 — 정자기학의 무대

**정자기학(magnetostatics)** 은 전하 밀도가 어디서나 시간에 따라 변하지 않는 **정상 전류(steady current)** 를 다룬다. 이때 연속 방정식은

$$
\nabla\cdot\mathbf{J} = 0
$$

이 되어, 전류는 어디서도 쌓이거나 비지 않고 닫힌 고리를 이루며 흐른다. 회로의 분기점 법칙(키르히호프 제1법칙)은 이 식을 분기점을 둘러싼 작은 곡면에 적분한 것이다. 하나의 점전하가 움직이는 것은 정상 전류가 아니다(그 자리의 $\rho$ 가 변한다). 그래서 이 단원의 식은 '움직이는 점전하 하나의 자기장'을 정확히 주지 않으며, 그것은 「퍼텐셜과 복사」의 리에나르–비헤르트 장에서 다룬다. 다만 속력이 작으면 근사적으로 쓸 수 있다.

#### 예제 3 — 고르지 않은 전류 밀도와 도는 원판

(1) 반지름 $a=1.00\ \mathrm{mm}$ 인 도선 속 전류 밀도가 $\mathbf{J}=J_0(1-s^2/a^2)\hat{\mathbf{z}}$ ($s$ 는 축에서의 거리)이고 전체 전류가 $10.0\ \mathrm{A}$ 이다. $J_0$ 를 구하고 평균 전류 밀도와 비교하시오. (2) 면전하 밀도 $\sigma$ 로 고르게 대전된 반지름 $R$ 의 얇은 원판이 축을 중심으로 각속도 $\omega$ 로 돈다. 면전류 밀도와, 반지름 한 줄을 가로지르는 전체 전류를 구하시오.

**풀이**
(1) 두께 $ds$ 인 원통 껍질의 넓이 $2\pi s\,ds$ 를 써서 적분한다.

$$
\begin{aligned}I &= \int_0^a J_0\left(1-\frac{s^2}{a^2}\right)2\pi s\,ds \\ &= 2\pi J_0\left(\frac{a^2}{2}-\frac{a^2}{4}\right) = \frac{\pi J_0a^2}{2}\end{aligned}
$$

$J_0=2I/\pi a^2=6.37\times10^6\ \mathrm{A/m^2}$. 평균 $I/\pi a^2=3.18\times10^6\ \mathrm{A/m^2}$ 의 정확히 2배이다.
(2) 반지름 $s$ 인 곳의 전하는 속력 $\omega s$ 로 원을 따라 움직이므로 $\mathbf{K}=\sigma\omega s\,\hat{\boldsymbol{\phi}}$ 이다. 반지름 방향의 선분 하나를 가로지르는 전류는 $I=\int_0^R K\,ds=\tfrac{1}{2}\sigma\omega R^2$.
- 점검: (2)를 '원판의 전체 전하 $\sigma\pi R^2$ 가 한 주기 $2\pi/\omega$ 마다 그 선을 한 번 지난다'로 계산해도 $\sigma\pi R^2\cdot\omega/2\pi=\tfrac{1}{2}\sigma\omega R^2$ 으로 같다. 이 원판의 자기장은 실력 다지기 문제 15에서 구한다.

#### ✔ 바로 확인

1. 빈칸: 면전류 밀도 $\mathbf{K}$ 의 SI 단위는 (    )이다.
2. 정상 전류에서 $\nabla\cdot\mathbf{J}$ 의 값과 그 물리적 뜻은?
3. 반지름 $1.0\ \mathrm{mm}$ 인 도선에 $3.14\ \mathrm{A}$ 가 고르게 흐른다. 전류 밀도는?

<details>
<summary>정답</summary>

1. $\mathrm{A/m}$ — 단위 폭당 전류
2. 0 — 어느 곳에도 전하가 쌓이거나 비지 않는다.
3. 약 $1.0\times10^6\ \mathrm{A/m^2}$ — $I/\pi a^2$

</details>

### ④ 비오–사바르 법칙 — 전류 요소의 장을 쌓아 올리기

#### 법칙의 일반형

정상 선전류가 관측점 $\mathbf{r}$ 에 만드는 자기장은 **비오–사바르 법칙(Biot–Savart law)** 으로 주어진다. 원천점 $\mathbf{r}'$ 의 전류 요소 $I\,d\mathbf{l}'$ 와 분리 벡터 $\mathbf{r}-\mathbf{r}'$ 를 쓰면

$$
\begin{aligned}
\mathbf{B}(\mathbf{r}) &= \frac{\mu_0}{4\pi}\int\frac{I\,d\mathbf{l}'\times(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3} \\
&= \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')\times(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\,d\tau'
\end{aligned}
$$

이고, 면전류이면 $\mathbf{J}\,d\tau'$ 를 $\mathbf{K}\,da'$ 로 바꾼다. $\mu_0=4\pi\times10^{-7}\ \mathrm{N/A^2}$ 은 진공의 투자율로, 2019년 SI 개정 뒤로는 측정값($1.257\times10^{-6}\ \mathrm{N/A^2}$)이지만 $4\pi\times10^{-7}$ 과의 차이는 $10^{-10}$ 수준이다. 쿨롱 법칙의 $\frac{1}{4\pi\varepsilon_0}\int\rho\,(\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3\,d\tau'$ 와 비교하면, 스칼라 원천 $\rho$ 가 벡터 원천 $\mathbf{J}$ 로 바뀌고 곱이 벡터곱이 되었다. 그래서 자기장은 원천에서 '뻗어 나가지' 않고 원천을 '감고 돈다'. 이 법칙은 정상 전류에서만 정확하다.

일반물리학에서 무한 직선 도선과 원형 고리의 결과를 얻었으므로, 여기서는 유한한 모양과 실험실 코일을 다룬다.

#### 유한한 직선 도선

$z$ 축을 따라 놓인 도선 조각에 전류 $I$ 가 $+z$ 방향으로 흐르고, 관측점은 도선에서 수직 거리 $s$ 인 점 P 이다. P 에서 도선에 내린 수선의 발을 원점으로 잡고, 원천점 $z'$ 를 P 에서 본 각 $\theta$ (수선에서 잰 각, 위쪽이 양)로 나타내면 $z'=s\tan\theta$, $dz'=s\sec^2\theta\,d\theta$, $\lvert\mathbf{r}-\mathbf{r}'\rvert=s\sec\theta$ 이다. $d\mathbf{l}'\times(\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 의 크기는 $dz'\cos\theta$ 이고 방향은 모든 요소에서 $\hat{\boldsymbol{\phi}}$ 로 같다. 따라서

$$
\begin{aligned}B &= \frac{\mu_0I}{4\pi}\int_{\theta_1}^{\theta_2}\frac{s\sec^2\theta\cos\theta}{s^2\sec^2\theta}\,d\theta \\
&= \frac{\mu_0I}{4\pi s}\left(\sin\theta_2-\sin\theta_1\right)\end{aligned}
$$

여기서 $\theta_1$, $\theta_2$ 는 도선의 아래 끝과 위 끝을 보는 각이다. 무한 도선이면 $\theta_1=-\pi/2$, $\theta_2=\pi/2$ 이고 $B=\mu_0I/2\pi s$ 로 돌아간다. 유한한 조각 하나는 정상 전류가 아니지만(끝에 전하가 쌓인다), 닫힌 회로를 조각으로 나눠 더하는 계산에서는 문제없이 쓴다.

<!-- 그림 요청: 유한한 직선 도선의 비오–사바르 적분 기하. z축 위의 도선 조각(아래 끝 z₁, 위 끝 z₂, 전류 I 위쪽 화살표), 도선 오른쪽으로 수직 거리 s 인 점 P(가로축 오른쪽이 +x, 세로축 위쪽이 +z). P 에서 도선에 내린 수선(점선)과 그 발 O. 원천 요소 dz' 와 P 를 잇는 분리 벡터 r − r′(원천 요소에서 P 로 향하는 화살표), 수선에서 잰 각 θ, 두 끝을 보는 각 θ₁(음수, 아래쪽)과 θ₂(양수, 위쪽)를 호로 표시. P 에서 dB = (μ₀I/4π) dl′×(r − r′)/|r − r′|³ 는 화면 안쪽(⊗ 기호, +y 방향). -->

#### 예제 4 — 정사각형 고리의 중심

한 변 $a=10.0\ \mathrm{cm}$ 인 정사각형 고리에 $I=5.00\ \mathrm{A}$ 가 흐른다. (1) 중심의 자기장을 구하고, (2) 둘레가 같은 원형 고리, (3) 정사각형에 내접하는 원형 고리의 중심 자기장과 비교하시오.

**풀이**
(1) 중심에서 각 변까지의 거리는 $s=a/2$, 각 변의 양 끝을 보는 각은 $\pm45^\circ$ 이다. 한 변의 기여는 $\dfrac{\mu_0I}{4\pi(a/2)}(2\sin45^\circ)=\dfrac{\sqrt{2}\mu_0I}{2\pi a}$ 이고 네 변 모두 같은 방향이므로

$$
B_\square = \frac{2\sqrt{2}\,\mu_0I}{\pi a} = 5.66\times10^{-5}\ \mathrm{T}
$$

(2) 둘레 $4a$ 인 원의 반지름은 $R=2a/\pi=6.37\ \mathrm{cm}$, $B=\mu_0I/2R=4.93\times10^{-5}\ \mathrm{T}$.
(3) 내접원 $R=a/2$: $B=\mu_0I/a=6.28\times10^{-5}\ \mathrm{T}$.
- 의미: 정사각형의 값은 내접원(도선이 중심에 더 가까움)과 같은 둘레의 원 사이에 있다. 모서리 부분의 도선은 중심에서 멀어 기여가 작다. $B_\square/B_\text{내접원}=2\sqrt{2}/\pi=0.900$ 이다.

#### 원형 고리의 축 위

반지름 $R$ 인 고리(중심 원점, $xy$ 평면, 전류는 $+z$ 에서 보아 시계 반대 방향)의 축 위 점 $(0,0,z)$ 을 보자. 원천점 $\mathbf{r}'=R(\cos\phi',\sin\phi',0)$, $d\mathbf{l}'=R(-\sin\phi',\cos\phi',0)\,d\phi'$, $\mathbf{r}-\mathbf{r}'=(-R\cos\phi',-R\sin\phi',z)$ 이므로

$$
d\mathbf{l}'\times(\mathbf{r}-\mathbf{r}') = R\,d\phi'\left(z\cos\phi',\ z\sin\phi',\ R\right)
$$

이다. $\phi'$ 에 대해 $0$ 에서 $2\pi$ 까지 적분하면 $x$, $y$ 성분은 사라지고 $z$ 성분만 $2\pi R^2$ 으로 남는다. $\lvert\mathbf{r}-\mathbf{r}'\rvert^3=(R^2+z^2)^{3/2}$ 이므로

$$
\mathbf{B}(z) = \frac{\mu_0I}{4\pi}\frac{2\pi R^2}{(R^2+z^2)^{3/2}}\hat{\mathbf{z}} = \frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}\hat{\mathbf{z}}
$$

일반물리학의 결과와 같다. 이 식이 아래 두 코일 계산의 벽돌이다.

#### 유한한 솔레노이드의 축 위

반지름 $R$, 길이 $L$, 단위 길이당 감은 수 $n$ 인 솔레노이드를 위치 $z'$ 에 있는 두께 $dz'$ 의 고리(전류 $nI\,dz'$)들의 합으로 본다. 축 위 점 $z$ 에서

$$
B(z) = \frac{\mu_0nIR^2}{2}\int_{z_1}^{z_2}\frac{dz'}{\left[R^2+(z'-z)^2\right]^{3/2}}
$$

이다. $\int du/(R^2+u^2)^{3/2}=u/(R^2\sqrt{R^2+u^2})$ (일반물리학 「전류·회로와 자기장」 STEP 2)을 쓰면

$$
\begin{aligned}B(z) = \frac{\mu_0nI}{2}\Bigg[&\frac{z_2-z}{\sqrt{R^2+(z_2-z)^2}} \\ &-\frac{z_1-z}{\sqrt{R^2+(z_1-z)^2}}\Bigg]\end{aligned}
$$

여기서 $z_1$, $z_2$ 는 두 끝의 위치이다. 대괄호 안의 두 항은 관측점에서 두 끝의 테두리를 보는 각의 코사인이므로 $B=\tfrac{1}{2}\mu_0nI(\cos\alpha_2+\cos\alpha_1)$ 로 쓸 수도 있다($\alpha_i$ 는 축과 각 끝 테두리를 잇는 선 사이의 각). $L\gg R$ 이고 관측점이 가운데이면 두 코사인이 1에 가까워 $\mu_0nI$, 관측점이 한 끝이면 한 코사인이 0이 되어 약 $\tfrac{1}{2}\mu_0nI$ 이다.

#### 예제 5 — 실험실 솔레노이드는 얼마나 '무한'한가

길이 $L=30.0\ \mathrm{cm}$, 반지름 $R=2.00\ \mathrm{cm}$ 인 원통에 600번 감고 $2.00\ \mathrm{A}$ 를 흘린다. (1) 무한 솔레노이드 근사값, (2) 가운데의 정확한 값, (3) 한 끝의 값을 구하시오.

**풀이**
$n=600/0.300=2000\ \mathrm{m^{-1}}$.
(1) $\mu_0nI=5.03\times10^{-3}\ \mathrm{T}$
(2) $z=0$, $z_{1,2}=\mp0.150\ \mathrm{m}$: 대괄호 $=2\times0.150/\sqrt{0.0004+0.0225}=1.9825$, $B=4.98\times10^{-3}\ \mathrm{T}$ (무한 근사보다 0.88 % 작다)
(3) $z=0.150\ \mathrm{m}$: 대괄호 $=0-(-0.300)/\sqrt{0.0004+0.0900}=0.9978$, $B=2.51\times10^{-3}\ \mathrm{T}$ (가운데의 0.503배)
- 점검: 끝에서 거의 정확히 절반이 되는 것은 '끝에서 본 솔레노이드는 무한 솔레노이드의 절반'이라는 대칭으로 이해된다. 무한 솔레노이드를 둘로 자르면 두 반쪽의 기여가 같고 합이 $\mu_0nI$ 이기 때문이다.

<!-- 그림 요청: 유한한 솔레노이드의 축 위 자기장 그래프. 식 B(z)/(μ₀nI) = ½[(L/2 − z)/√(R² + (L/2 − z)²) + (L/2 + z)/√(R² + (L/2 + z)²)]. 가로축 z/L (−1 ~ 1), 세로축 B/(μ₀nI) (0 ~ 1.05). 세 곡선: L/R = 15(예제 5, 실선), L/R = 4(파선), L/R = 1(점선). 솔레노이드 양 끝 z/L = ±0.5 에 세로 점선, L/R = 15 곡선의 가운데 값 0.991 과 끝 값 0.499 에 점과 수치 표시. -->

#### 헬름홀츠 코일 — 균일한 자기장 만들기

반지름 $R$, 감은 수 $N$ 인 같은 고리 두 개를 같은 축 위에 거리 $d$ 만큼 떨어뜨려(중점이 원점) 같은 방향으로 전류를 흘린다. 축 위의 장은

$$
\begin{aligned}B(z) = \frac{\mu_0NIR^2}{2}\Bigg\{&\frac{1}{\left[R^2+(z-\tfrac{d}{2})^2\right]^{3/2}} \\ &+\frac{1}{\left[R^2+(z+\tfrac{d}{2})^2\right]^{3/2}}\Bigg\}\end{aligned}
$$

이다. 대칭 때문에 $B(z)$ 는 짝함수여서 $z=0$ 에서 1계 미분이 저절로 0이다. 2계 미분을 계산하면(검산 스크립트에서 sympy 로 확인)

$$
\left.\frac{d^2B}{dz^2}\right|_{z=0} \propto (d-R)(d+R)
$$

이 되어, $d=R$ 일 때 2계 미분도 0이다. 그러면 테일러 전개 $B(z)=B_0+\tfrac{1}{24}B^{(4)}(0)z^4+\cdots$ 의 첫 보정이 4차가 되어 가운데 부근이 매우 평평해진다. 이 배치가 **헬름홀츠 코일(Helmholtz coil)** 이고, 가운데 자기장은

$$
B_0 = \left(\frac{4}{5}\right)^{3/2}\frac{\mu_0NI}{R} \approx 0.7155\,\frac{\mu_0NI}{R}
$$

이다. 두 코일을 반대 방향 전류로 흘리면 가운데에서 $B=0$ 이고 기울기 $dB/dz$ 가 일정한 **반헬름홀츠 코일**이 되는데, 이것은 응용 문제 9에서 다룬다.

#### 예제 6 — 헬름홀츠 코일의 균일도

$R=15.0\ \mathrm{cm}$, $N=100$, $I=1.00\ \mathrm{A}$ 인 헬름홀츠 코일이 있다. (1) 가운데 자기장을 구하시오. (2) 축 위 $z=0.2R$ 에서 가운데 값보다 몇 % 작은가? (3) 간격을 $d=0.8R$, $1.2R$ 로 바꾸면 (2)의 값은 어떻게 되는가?

**풀이**
(1) $B_0=0.7155\times\dfrac{4\pi\times10^{-7}\times100\times1.00}{0.150}=5.99\times10^{-4}\ \mathrm{T}$ (지구 자기장의 약 12배)
(2) 위 식에 $z=3.00\ \mathrm{cm}$ 를 넣으면 $5.984\times10^{-4}\ \mathrm{T}$, 가운데보다 $0.18\ \%$ 작다.
(3) $d=0.8R$: $1.7\ \%$ 작다(가운데가 봉우리). $d=1.2R$: $1.2\ \%$ **크다**(가운데가 오목).
- 의미: $d=R$ 일 때만 2차 항이 사라져 편차가 한 자릿수 이상 작아진다. 간격이 좁으면 가운데가 볼록, 넓으면 오목해지고, 그 경계가 $d=R$ 이다. 지구 자기장을 상쇄하거나 전자빔의 $e/m$ 을 재는 장치가 이 코일을 쓴다.

<!-- 그림 요청: 두 고리 코일의 축 위 자기장 B(z)/B(0) 그래프. 가로축 z/R (−1.0 ~ 1.0), 세로축 B(z)/B(0) (0.80 ~ 1.06). 위의 B(z) 식으로 d = 0.8R(점선, 가운데 봉우리), d = R(굵은 실선, 헬름홀츠), d = 1.2R(파선, 가운데 오목) 세 곡선. 왼쪽 위에 두 고리 코일의 옆모습 개략도(반지름 R, 간격 d, 같은 방향 전류 화살표). z/R = 0.2 에서 세 곡선의 값 0.983, 0.998, 1.012 를 점으로 표시. -->

<!-- 시뮬레이션 요청: 코일이 만드는 자기장 탐색기(2D 단면 + 축 위 그래프). 모드: (1) 고리 하나, (2) 고리 두 개(간격 d/R 슬라이더 0.3 ~ 2.0, 전류 같은 방향/반대 방향 전환 — 헬름홀츠와 반헬름홀츠), (3) 유한한 솔레노이드(길이 L/R 슬라이더 0.5 ~ 20, 감은 수 표시). 위 화면: 축을 품은 평면에서 비오–사바르 법칙으로 계산한 자기장선(유선)과 세기 색지도, 도선 단면은 ⊙/⊗ 로 표시. 아래 화면: 축 위 B(z) 그래프와 가운데 값, 균일도(가운데 ±10 % 구간의 최대 편차) 읽기 값. 반헬름홀츠 모드에서는 dB/dz 값을 읽기로 보인다. 기존 current-magnetic-field(방향만 보이는 3D)와 달리 세기와 균일도를 정량적으로 다루는 시뮬레이션이다. -->

#### ✔ 바로 확인

1. 길이 $L$ 인 도선 조각의 수직 이등분선 위 거리 $s$ 인 점에서 자기장 크기를 $\theta$ 없이 쓰시오.
2. (O/X) 긴 솔레노이드의 한 끝 축 위 자기장은 가운데의 약 절반이다.
3. 헬름홀츠 코일에서 두 코일의 간격이 반지름과 같아야 하는 까닭을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. $B=\dfrac{\mu_0I}{4\pi s}\cdot\dfrac{L}{\sqrt{s^2+L^2/4}}$ — $\sin\theta_2=-\sin\theta_1=(L/2)/\sqrt{s^2+L^2/4}$
2. O
3. $d=R$ 일 때 가운데에서 $d^2B/dz^2=0$ 이 되어 첫 보정이 4차 항이 되므로 가운데 부근의 장이 가장 균일하다.

</details>

### ⑤ $\nabla\cdot\mathbf{B} = 0$ 과 앙페르 법칙

정전기학에서는 쿨롱 법칙의 적분을 직접 미분해 $\nabla\cdot\mathbf{E}=\rho/\varepsilon_0$, $\nabla\times\mathbf{E}=0$ 을 얻었다. 같은 일을 비오–사바르 법칙에 한다. 관측점 $\mathbf{r}$ 에 대한 미분 $\nabla$ 는 적분 변수 $\mathbf{r}'$ 에 걸리지 않으므로 적분 안으로 들어가고, $\mathbf{J}(\mathbf{r}')$ 는 $\mathbf{r}$ 의 함수가 아니어서 $\nabla$ 에 대해 상수처럼 행동한다.

#### 발산: 자기 홀극은 없다

$$
\begin{aligned}\nabla\cdot\mathbf{B} \\
&= \frac{\mu_0}{4\pi}\int\nabla\cdot\left(\mathbf{J}\times\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\right)d\tau'
\end{aligned}
$$

STEP 2 디딤돌 1의 공식 $\nabla\cdot(\mathbf{F}\times\mathbf{G})=\mathbf{G}\cdot(\nabla\times\mathbf{F})-\mathbf{F}\cdot(\nabla\times\mathbf{G})$ 을 쓰면, 첫 항은 $\nabla\times\mathbf{J}(\mathbf{r}')=0$ 이어서 사라지고, 둘째 항의 $\nabla\times((\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3)$ 는 기울기 $-\nabla(1/\lvert\mathbf{r}-\mathbf{r}'\rvert)$ 의 회전이므로 0이다. 따라서

$$
\boxed{\;\nabla\cdot\mathbf{B} = 0\;} \qquad\Longleftrightarrow\qquad \oint_S\mathbf{B}\cdot d\mathbf{a} = 0
$$

닫힌 곡면을 지나는 자기 선속은 언제나 0이다. 자기장선에는 시작점도 끝점도 없고, 막대자석을 아무리 잘게 잘라도 N극만 남은 조각은 나오지 않는다. 이 식은 정자기학의 결론이지만, 시간에 따라 변하는 장에서도 그대로 성립하는 맥스웰 방정식의 하나가 된다.

#### 회전: 미분형 앙페르 법칙

$$
\begin{aligned}\nabla\times\mathbf{B} \\
&= \frac{\mu_0}{4\pi}\int\nabla\times\left(\mathbf{J}\times\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\right)d\tau'
\end{aligned}
$$

'곱의 회전' 공식에서 $\mathbf{J}$ 의 미분이 들어간 두 항은 사라지고

$$
\begin{aligned}
&\nabla\times\left(\mathbf{J}\times\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\right) \\
&\quad= \mathbf{J}\left(\nabla\cdot\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}\right) \\
&\qquad - (\mathbf{J}\cdot\nabla)\frac{\mathbf{r}-\mathbf{r}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}
\end{aligned}
$$

가 남는다. 각 항을 따로 보자.

- **첫 항**: 디딤돌 2에 따라 $\nabla\cdot((\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3)=4\pi\delta^3(\mathbf{r}-\mathbf{r}')$ 이므로 적분하면 $\frac{\mu_0}{4\pi}\cdot4\pi\mathbf{J}(\mathbf{r})=\mu_0\mathbf{J}(\mathbf{r})$.
- **둘째 항**: $(\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3$ 은 $\mathbf{r}-\mathbf{r}'$ 의 함수이므로 $\nabla$ 를 $-\nabla'$ 로 바꿀 수 있다. 그 $x$ 성분은 $\int(\mathbf{J}\cdot\nabla')f\,d\tau'$ ($f=(x-x')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3$) 꼴이고, $\nabla'\cdot(f\mathbf{J})=(\mathbf{J}\cdot\nabla')f+f(\nabla'\cdot\mathbf{J})$ 이므로

$$
\int(\mathbf{J}\cdot\nabla')f\,d\tau' = \oint f\,\mathbf{J}\cdot d\mathbf{a}' - \int f\,(\nabla'\cdot\mathbf{J})\,d\tau'
$$

이다. 적분 영역을 전류 분포 전체를 감싸도록 잡으면 경계에서 $\mathbf{J}=0$ 이라 첫 항이 0이고, **정상 전류**이면 $\nabla'\cdot\mathbf{J}=0$ 이라 둘째 항도 0이다.

따라서

$$
\boxed{\;\nabla\times\mathbf{B} = \mu_0\mathbf{J}\;}
$$

이것이 **미분형 앙페르 법칙(Ampère's law)** 이다. 유도 과정에서 정상 전류 조건을 썼다는 점을 기억하자. 실제로 양변에 발산을 취하면 왼쪽은 항등적으로 0이므로 $\nabla\cdot\mathbf{J}=0$ 이어야 한다. 충전되는 축전기처럼 $\nabla\cdot\mathbf{J}\ne0$ 인 경우에는 오른쪽에 변위 전류 항을 보태야 하며, 그것이 「전자기 유도와 맥스웰 방정식」의 앙페르–맥스웰 법칙이다.

#### 적분형과 그 쓰임

미분형을 아무 곡면 $S$ 에 대해 적분하고 스토크스 정리를 쓰면

$$
\oint_C\mathbf{B}\cdot d\mathbf{l} = \mu_0\int_S\mathbf{J}\cdot d\mathbf{a} = \mu_0I_\text{둘러쌈}
$$

이다. 정상 전류이면 같은 테두리 $C$ 를 갖는 어느 곡면을 골라도 지나는 전류가 같으므로(디딤돌 3) '둘러싼 전류'가 잘 정의된다. 앙페르 법칙으로 $\mathbf{B}$ 를 **구하려면** 대칭으로 장의 방향과 크기 의존성을 먼저 정해야 한다. 자주 쓰는 대칭은 네 가지이다.

| 대칭 | 대칭으로 정해지는 것 | 앙페르 고리 | 결과 |
|---|---|---|---|
| 무한 직선(원통) | $\mathbf{B}=B(s)\hat{\boldsymbol{\phi}}$ | 축을 감는 원 | $B=\mu_0I_\text{둘러쌈}(s)/2\pi s$ |
| 무한 평면 | $\mathbf{B}$ 는 면에 나란하고 $\mathbf{K}$ 에 수직, 크기는 거리와 무관 | 면을 꿰는 직사각형 | $\mathbf{B}=\frac{\mu_0}{2}\mathbf{K}\times\hat{\mathbf{n}}$ ($\hat{\mathbf{n}}$: 면에서 관측점 쪽) |
| 무한 솔레노이드 | $\mathbf{B}=B(s)\hat{\mathbf{z}}$, 바깥 먼 곳에서 0 | 축에 나란한 직사각형 | 안 $\mu_0nI$, 밖 0 |
| 토로이드 | $\mathbf{B}=B(s)\hat{\boldsymbol{\phi}}$ | 대칭축을 감는 원 | 안 $\mu_0NI/2\pi s$, 밖 0 |

무한 평면의 결과는 이렇게 얻는다. $xy$ 평면에 $\mathbf{K}=K\hat{\mathbf{x}}$ 가 흐르면 비오–사바르 법칙의 벡터곱 구조상 $\mathbf{B}$ 는 $\pm\hat{\mathbf{y}}$ 방향이고, 면 위($z>0$)와 아래가 반대 방향이다. 면을 꿰는 길이 $l$ 의 직사각형 고리에 앙페르 법칙을 쓰면 $2Bl=\mu_0Kl$, 즉 $B=\mu_0K/2$ 이며, 위쪽에서는 $-\hat{\mathbf{y}}$, 아래쪽에서는 $+\hat{\mathbf{y}}$ 방향이다. 전하판의 전기장 $\sigma/2\varepsilon_0$ 와 마찬가지로 **거리와 무관하다**.

솔레노이드 바깥이 0이라는 것도 이제 가정이 아니라 결론이다. 바깥에서 축에 나란한 직사각형 고리는 전류를 둘러싸지 않으므로 $B(s_1)=B(s_2)$, 즉 바깥 장은 거리와 무관한 상수이고 무한히 먼 곳에서 0이어야 하므로 어디서나 0이다. 같은 논리를 안쪽에 쓰면 안쪽 장도 균일하다.

<!-- 그림 요청: 앙페르 고리 두 가지. 왼쪽: xy 평면의 무한 면전류 K = K x̂ (면을 비스듬히 본 그림, 면 위에 x 방향 화살표 여러 개). 면을 수직으로 꿰는 직사각형 앙페르 고리(yz 평면, 가로 l, 면 위아래로 대칭), 면 위쪽에서 B 는 −ŷ, 아래쪽에서 +ŷ 화살표, 고리의 순환 방향 화살표. 오른쪽: 긴 솔레노이드의 축을 품은 단면(축은 가로, 위 줄에 ⊙, 아래 줄에 ⊗ 가 촘촘히 늘어선 모습 — 이 감김 방향이면 안쪽 B 는 오른쪽), 축에 나란한 직사각형 고리 두 개 — (가) 한 변이 안쪽, 한 변이 바깥(길이 h, 둘러싼 전류 nhI 표시), (나) 두 변 모두 바깥(s₁, s₂ 표시, 둘러싼 전류 0). 안쪽에 오른쪽을 향하는 B = μ₀nI 화살표. -->

#### 예제 7 — 고르지 않은 전류의 굵은 도선

반지름 $a=2.00\ \mathrm{mm}$ 인 긴 도선 속 전류 밀도가 $\mathbf{J}=J_0(s/a)\hat{\mathbf{z}}$ 이고 전체 전류가 $I=30.0\ \mathrm{A}$ 이다. (1) $J_0$, (2) 안과 밖의 $\mathbf{B}(s)$ 를 구하고 $s=1.00$, $2.00$, $4.00\ \mathrm{mm}$ 에서 값을 계산하시오. (3) 구한 $\mathbf{B}$ 가 미분형 앙페르 법칙을 만족하는지 확인하시오.

**풀이**
(1) $I=\int_0^aJ_0(s/a)2\pi s\,ds=\tfrac{2}{3}\pi J_0a^2$ 이므로 $J_0=3I/2\pi a^2=3.58\times10^6\ \mathrm{A/m^2}$.
(2) 안($s<a$): $I_\text{둘러쌈}=\tfrac{2\pi J_0s^3}{3a}$, $B\cdot2\pi s=\mu_0I_\text{둘러쌈}$ 에서 $B=\dfrac{\mu_0J_0s^2}{3a}=\dfrac{\mu_0Is^2}{2\pi a^3}$. 밖: $B=\mu_0I/2\pi s$. 방향은 $\hat{\boldsymbol{\phi}}$.

| $s$ (mm) | 1.00 | 2.00 | 4.00 |
|---|---|---|---|
| $B$ (mT) | 0.750 | 3.00 | 1.50 |

(3) 원통 좌표에서 $\mathbf{B}=B(s)\hat{\boldsymbol{\phi}}$ 의 회전은 $\nabla\times\mathbf{B}=\dfrac{1}{s}\dfrac{d}{ds}(sB)\hat{\mathbf{z}}$ (원통 좌표의 회전 공식에서 $B_\phi$ 만 있을 때)이다. 안에서 $sB=\mu_0J_0s^3/3a$ 이므로 $\nabla\times\mathbf{B}=\mu_0J_0(s/a)\hat{\mathbf{z}}=\mu_0\mathbf{J}$ ✓. 밖에서는 $sB$ 가 상수라 회전이 0 ✓.
- 점검: 표면 $s=a$ 에서 두 식이 모두 $\mu_0I/2\pi a=3.00\ \mathrm{mT}$ 로 연속이다. 같은 전류가 고르게 흐를 때 $s=1.00\ \mathrm{mm}$ 의 값은 $1.50\ \mathrm{mT}$ 인데, 여기서는 전류가 바깥쪽에 몰려 있어 절반인 $0.750\ \mathrm{mT}$ 이다.

#### ✔ 바로 확인

1. (O/X) $\mathbf{B}=c\,(x,\,y,\,-2z)$ 는 자기장이 될 수 있다.
2. 무한 평면에 면전류 $K=50\ \mathrm{A/m}$ 가 흐를 때 면 가까이와 면에서 1 m 떨어진 곳의 자기장 크기는?
3. 빈칸: 미분형 앙페르 법칙 $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ 의 양변에 발산을 취하면 (    ) 조건이 나온다.

<details>
<summary>정답</summary>

1. O — 발산이 $1+1-2=0$ 이다(회전도 0이므로 그 영역에 전류가 없다).
2. 둘 다 $\mu_0K/2\approx3.1\times10^{-5}\ \mathrm{T}$ — 무한 평면의 장은 거리와 무관하다.
3. $\nabla\cdot\mathbf{J}=0$ (정상 전류)

</details>

### ⑥ 벡터 퍼텐셜과 게이지 자유

#### 발산이 0인 장은 회전으로 쓸 수 있다

정전기학에서는 $\nabla\times\mathbf{E}=0$ 이어서 $\mathbf{E}=-\nabla V$ 로 쓸 수 있었다. 정자기학에서는 $\nabla\cdot\mathbf{B}=0$ 이므로, 어떤 벡터장 $\mathbf{A}$ 가 있어

$$
\mathbf{B} = \nabla\times\mathbf{A}
$$

로 쓸 수 있다(수학 도구 3 맛보기 '헬름홀츠 분해'의 결론). 거꾸로 이렇게 쓰면 $\nabla\cdot\mathbf{B}=\nabla\cdot(\nabla\times\mathbf{A})=0$ 이 저절로 만족된다. $\mathbf{A}$ 를 **벡터 퍼텐셜(vector potential)** 이라 하며, 단위는 $\mathrm{T\cdot m}=\mathrm{Wb/m}$ 이다.

스토크스 정리를 쓰면 $\mathbf{A}$ 의 직관적인 뜻이 보인다. 닫힌 곡선을 따라 $\mathbf{A}$ 를 선적분하면 그 곡선을 지나는 자기 선속이 된다.

$$
\oint_C\mathbf{A}\cdot d\mathbf{l} = \int_S(\nabla\times\mathbf{A})\cdot d\mathbf{a} = \Phi_B
$$

앙페르 법칙에서 '$\mathbf{B}$ 의 순환 = $\mu_0\times$ 전류'였던 관계가 한 단계 위에서 '$\mathbf{A}$ 의 순환 = 자기 선속'으로 되풀이된다. 그래서 전류가 $\mathbf{B}$ 를 감고 돌듯 $\mathbf{B}$ 는 $\mathbf{A}$ 에 감긴다.

#### 게이지 자유

$\mathbf{A}$ 에 아무 스칼라 함수 $\lambda$ 의 기울기를 더해도

$$
\begin{aligned}\mathbf{A}' &= \mathbf{A} + \nabla\lambda \quad\Rightarrow \\ \nabla\times\mathbf{A}' &= \nabla\times\mathbf{A} + \nabla\times\nabla\lambda = \mathbf{B}\end{aligned}
$$

로 자기장은 똑같다. 전위에 상수를 더해도 전기장이 같았던 것보다 훨씬 큰 자유이다. 같은 물리를 주는 퍼텐셜 사이의 이 변환을 **게이지 변환(gauge transformation)** 이라 한다. 이 자유를 써서 계산에 편한 조건을 하나 붙일 수 있다. 정자기학에서는 보통

$$
\nabla\cdot\mathbf{A} = 0 \qquad (\text{쿨롱 게이지})
$$

로 고른다. 이렇게 고를 수 있는 까닭은 이렇다. 어떤 $\mathbf{A}_0$ 의 발산이 0이 아니면 $\mathbf{A}=\mathbf{A}_0+\nabla\lambda$ 의 발산은 $\nabla\cdot\mathbf{A}_0+\nabla^2\lambda$ 이다. 이것이 0이 되려면 $\nabla^2\lambda=-\nabla\cdot\mathbf{A}_0$ 인 $\lambda$ 를 찾으면 되는데, 이것은 '전하 밀도'가 $\varepsilon_0\nabla\cdot\mathbf{A}_0$ 인 푸아송 방정식이므로 언제나 풀린다(원천이 국소적이면 쿨롱 적분으로).

#### 벡터 푸아송 방정식과 그 해

앙페르 법칙에 $\mathbf{B}=\nabla\times\mathbf{A}$ 를 넣고 STEP 2의 항등식을 쓰면

$$
\nabla\times(\nabla\times\mathbf{A}) = \nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A} = \mu_0\mathbf{J}
$$

이고, 쿨롱 게이지에서는 첫 항이 사라져

$$
\boxed{\;\nabla^2\mathbf{A} = -\mu_0\mathbf{J}\;}
$$

이다. 직교 좌표 성분마다 $\nabla^2A_x=-\mu_0J_x$ 처럼 푸아송 방정식 $\nabla^2V=-\rho/\varepsilon_0$ 과 똑같은 꼴이다. 따라서 해도 쿨롱 적분을 그대로 옮겨($\rho/\varepsilon_0\to\mu_0\mathbf{J}$) 쓸 수 있다. 전류가 국소적이면

$$
\begin{aligned}
\mathbf{A}(\mathbf{r}) &= \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert}\,d\tau' \\
&= \frac{\mu_0I}{4\pi}\int\frac{d\mathbf{l}'}{\lvert\mathbf{r}-\mathbf{r}'\rvert}
\end{aligned}
$$

이다. 이 $\mathbf{A}$ 가 실제로 쿨롱 게이지를 만족하는지는 다음으로 확인한다($\mathbf{J}=\mathbf{J}(\mathbf{r}')$).

$$
\begin{aligned}
\nabla\cdot\frac{\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert} &= \mathbf{J}\cdot\nabla\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} = -\mathbf{J}\cdot\nabla'\frac{1}{\lvert\mathbf{r}-\mathbf{r}'\rvert} \\
&= -\nabla'\cdot\frac{\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}+\frac{\nabla'\cdot\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}
\end{aligned}
$$

첫 항은 적분하면 표면 항이 되어 사라지고, 둘째 항은 정상 전류에서 0이다. 또 $\nabla\times(\mathbf{J}/\lvert\mathbf{r}-\mathbf{r}'\rvert)=-\mathbf{J}\times\nabla(1/\lvert\mathbf{r}-\mathbf{r}'\rvert)$ 이고 이것은 $\mathbf{J}\times(\mathbf{r}-\mathbf{r}')/\lvert\mathbf{r}-\mathbf{r}'\rvert^3$ 이므로 이 $\mathbf{A}$ 의 회전은 정확히 비오–사바르 법칙이다. 벡터곱이 없는 적분이라 $\mathbf{A}$ 는 **원천 전류와 같은 방향**을 향하는 경향이 있고, 계산도 대개 $\mathbf{B}$ 보다 쉽다.

| 전위 $V$ (정전기학) | 벡터 퍼텐셜 $\mathbf{A}$ (정자기학) |
|---|---|
| $\mathbf{E}=-\nabla V$ ($\nabla\times\mathbf{E}=0$ 에서) | $\mathbf{B}=\nabla\times\mathbf{A}$ ($\nabla\cdot\mathbf{B}=0$ 에서) |
| 자유: $V\to V+\text{상수}$ | 자유: $\mathbf{A}\to\mathbf{A}+\nabla\lambda$ |
| $\nabla^2V=-\rho/\varepsilon_0$ | $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$ (쿨롱 게이지) |
| $V=\dfrac{1}{4\pi\varepsilon_0}\displaystyle\int\frac{\rho}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'$ | $\mathbf{A}=\dfrac{\mu_0}{4\pi}\displaystyle\int\frac{\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'$ |
| $-\int_a^b\mathbf{E}\cdot d\mathbf{l}=V(b)-V(a)$ | $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B$ |
| $qV$ 는 퍼텐셜 에너지 | $q\mathbf{A}$ 는 운동량의 차원(정준 운동량 $\mathbf{p}+q\mathbf{A}$) |

마지막 줄은 라그랑주 역학의 속도 의존 퍼텐셜(「변분 원리와 라그랑주 역학」)과 양자역학에서 $\mathbf{A}$ 가 핵심 역할을 한다는 예고이다. STEP 5에서 그 예를 본다.

#### 예제 8 — 균일한 자기장의 두 가지 벡터 퍼텐셜

균일한 자기장 $\mathbf{B}=B_0\hat{\mathbf{z}}$ 에 대해 (1) $\mathbf{A}_1=\tfrac{1}{2}\mathbf{B}\times\mathbf{r}$ 과 (2) $\mathbf{A}_2=B_0x\,\hat{\mathbf{y}}$ 가 모두 이 자기장을 주는지 확인하고, 각각이 쿨롱 게이지를 만족하는지 보시오. (3) 둘을 잇는 게이지 함수 $\lambda$ 를 구하시오.

**풀이**
(1) $\mathbf{A}_1=\tfrac{1}{2}B_0(-y,\,x,\,0)$. $\nabla\times\mathbf{A}_1=\left(0,\,0,\,\tfrac{1}{2}B_0+\tfrac{1}{2}B_0\right)=B_0\hat{\mathbf{z}}$ ✓, $\nabla\cdot\mathbf{A}_1=0$ ✓. 원통 좌표로는 $\mathbf{A}_1=\tfrac{1}{2}B_0s\,\hat{\boldsymbol{\phi}}$ 이다.
(2) $\nabla\times\mathbf{A}_2=(\partial_xA_y)\hat{\mathbf{z}}=B_0\hat{\mathbf{z}}$ ✓, $\nabla\cdot\mathbf{A}_2=\partial_y(B_0x)=0$ ✓. 이것도 쿨롱 게이지이다.
(3) $\mathbf{A}_2-\mathbf{A}_1=\tfrac{1}{2}B_0(y,\,x,\,0)=\nabla\left(\tfrac{1}{2}B_0xy\right)$ 이므로 $\lambda=\tfrac{1}{2}B_0xy$ (+상수).
- 의미: 쿨롱 게이지 조건을 붙여도 $\mathbf{A}$ 는 하나로 정해지지 않는다. $\nabla^2\lambda=0$ 인 $\lambda$ ($xy$ 가 그 예)만큼의 자유가 남는다. 경계 조건(무한히 먼 곳에서 $\mathbf{A}\to0$ 등)까지 정해야 유일해지는데, 무한히 퍼진 균일한 장은 그 조건을 만족할 수 없어 여러 선택이 공존한다. 양자역학에서 자기장 속 전자의 준위(란다우 준위)를 풀 때는 (2)의 '란다우 게이지'가, 원자를 다룰 때는 (1)의 '대칭 게이지'가 편하다.

#### 예제 9 — 솔레노이드의 벡터 퍼텐셜: 장이 없는 곳의 퍼텐셜

반지름 $R=2.00\ \mathrm{cm}$ 인 긴 솔레노이드 속 자기장이 $B=0.100\ \mathrm{T}$ 이다. (1) 안팎의 $\mathbf{A}$ 를 구하고, (2) $s=R$ 과 $s=10.0\ \mathrm{cm}$ 에서 크기를 계산하시오. (3) 솔레노이드 바깥은 $\mathbf{B}=0$ 인데 $\mathbf{A}\ne0$ 이다. 바깥의 $\mathbf{A}$ 를 어떤 스칼라 함수의 기울기로 쓸 수 있는가?

**풀이**
(1) 전류가 $\hat{\boldsymbol{\phi}}$ 방향이므로 $\mathbf{A}=A(s)\hat{\boldsymbol{\phi}}$ 로 놓는다(이 꼴은 발산이 0이어서 쿨롱 게이지). 축을 감는 반지름 $s$ 인 원에서 $\oint\mathbf{A}\cdot d\mathbf{l}=2\pi sA=\Phi_B$ 이다.
안($s<R$): $\Phi_B=\pi s^2B$ 이므로 $A=\tfrac{1}{2}Bs$ (예제 8 (1)과 같다).
밖($s>R$): $\Phi_B=\pi R^2B$ 로 일정하므로 $A=\dfrac{BR^2}{2s}=\dfrac{\Phi_B}{2\pi s}$.
(2) $\Phi_B=\pi(0.0200)^2(0.100)=1.26\times10^{-4}\ \mathrm{Wb}$. $s=R$: $A=1.00\times10^{-3}\ \mathrm{T\cdot m}$, $s=0.100\ \mathrm{m}$: $A=2.00\times10^{-4}\ \mathrm{T\cdot m}$.
(3) 바깥에서 $\mathbf{A}=\dfrac{\Phi_B}{2\pi s}\hat{\boldsymbol{\phi}}=\nabla\left(\dfrac{\Phi_B\phi}{2\pi}\right)$ 이다(원통 좌표 기울기의 $\phi$ 성분은 $\frac{1}{s}\partial_\phi$). 그러나 $\phi$ 는 한 바퀴 돌면 $2\pi$ 만큼 커지는 **여러 값 함수**이므로, 솔레노이드를 감는 고리 위에서는 이 $\lambda$ 를 하나의 연속 함수로 정의할 수 없다. 그래서 바깥의 $\mathbf{A}$ 를 게이지 변환으로 없앨 수 없고, 솔레노이드를 감는 선적분은 언제나 $\Phi_B$ 로 남는다.
- 의미: 회전이 0인 영역이 '구멍 뚫린'(단순 연결이 아닌) 영역이면 회전이 0이라도 전역적인 기울기가 아닐 수 있다(수학 도구 3 '보존력과 퍼텐셜'의 조건). STEP 5의 아하로노프–봄 효과가 바로 이 상황이다.

<!-- 그림 요청: 긴 솔레노이드의 단면(원, 반지름 R)과 그 안팎의 벡터 퍼텐셜 A 화살표장. 안쪽은 반지름에 비례해 커지는 시계 반대 방향 φ̂ 화살표, 바깥쪽은 1/s 로 작아지는 φ̂ 화살표. 안쪽에만 B 를 나타내는 ⊙ 기호를 고르게 배치하고 바깥에는 B = 0 이라고 적는다. 오른쪽에 A(s) 그래프: 가로축 s/R (0 ~ 5), 세로축 A/(BR/2) (0 ~ 1.1), s < R 에서 직선 s/R, s > R 에서 R/s. s = R 에서 꺾임(값 1). -->

#### ✔ 바로 확인

1. (O/X) 벡터 퍼텐셜에 상수 벡터를 더해도 자기장은 변하지 않는다.
2. 빈칸: 쿨롱 게이지는 (    ) $=0$ 으로 고르는 것이다.
3. 반지름 $1.0\ \mathrm{cm}$ 인 긴 솔레노이드 속 장이 $0.20\ \mathrm{T}$ 일 때, 솔레노이드를 감는 반지름 $5.0\ \mathrm{cm}$ 인 원을 따라 $\oint\mathbf{A}\cdot d\mathbf{l}$ 은?

<details>
<summary>정답</summary>

1. O — 상수 벡터 $\mathbf{c}$ 는 $\nabla(\mathbf{c}\cdot\mathbf{r})$ 이므로 게이지 변환의 한 예이다.
2. $\nabla\cdot\mathbf{A}$
3. $6.3\times10^{-5}\ \mathrm{Wb}$ — 자기 선속 $\pi(0.010)^2(0.20)$, 원의 크기와 무관

</details>

### ⑦ 자기장의 경계 조건

면전류 $\mathbf{K}$ 가 흐르는 곡면을 사이에 두고 자기장은 어떻게 이어지는가? 「정전기학」에서 면전하를 지나는 $\mathbf{E}$ 의 경계 조건을 가우스 법칙과 $\nabla\times\mathbf{E}=0$ 의 적분형으로 얻었듯, 여기서는 $\nabla\cdot\mathbf{B}=0$ 과 앙페르 법칙의 적분형을 쓴다. 면의 단위 법선 $\hat{\mathbf{n}}$ 은 아래에서 위로 향한다고 하자.

- **수직 성분**: 면을 걸치는 납작한 원통(알약 상자)에 $\oint\mathbf{B}\cdot d\mathbf{a}=0$ 을 쓴다. 높이를 0으로 줄이면 옆면 기여가 사라져 $(B^\perp_\text{위}-B^\perp_\text{아래})A=0$, 즉

$$
B^\perp_\text{위} = B^\perp_\text{아래}
$$

- **나란한 성분**: 면을 걸치고 $\mathbf{K}$ 에 수직하게 놓인 길이 $l$ 의 납작한 직사각형 고리에 앙페르 법칙을 쓴다. 높이를 0으로 줄이면 $(B^\parallel_\text{위}-B^\parallel_\text{아래})l=\mu_0Kl$ 이다. $\mathbf{K}$ 에 나란한 성분은 같은 논리로 연속이다.

<!-- 그림 요청: 면전류 K 가 흐르는 경계면(수평 평면, K 는 화면 안쪽 ⊗ 방향 또는 비스듬한 화살표로 표시)의 경계 조건 유도 그림. 왼쪽: 면을 걸치는 납작한 원통(알약 상자, 윗면 넓이 A, 높이 ε → 0), 윗면에 B⊥(위), 아랫면에 B⊥(아래) 화살표. 오른쪽: 면을 걸치고 K 에 수직하게 놓인 납작한 직사각형 고리(길이 l, 높이 ε → 0), 윗변에 B∥(위), 아랫변에 B∥(아래), 순환 방향 화살표. 법선 n̂ 은 아래에서 위로. -->

두 결과를 벡터 하나로 묶으면

$$
\boxed{\;\mathbf{B}_\text{위} - \mathbf{B}_\text{아래} = \mu_0\,\mathbf{K}\times\hat{\mathbf{n}}\;}
$$

이다. 무한 평면 전류(⑤)에서 위의 $-\tfrac{\mu_0}{2}K\hat{\mathbf{y}}$ 와 아래의 $+\tfrac{\mu_0}{2}K\hat{\mathbf{y}}$ 의 차가 $-\mu_0K\hat{\mathbf{y}}=\mu_0K\hat{\mathbf{x}}\times\hat{\mathbf{z}}$ 로 이 식과 맞는다. 전기장과 비교하면 역할이 뒤바뀌어 있다.

| | 전기장 (면전하 $\sigma$) | 자기장 (면전류 $\mathbf{K}$) |
|---|---|---|
| 수직 성분 | $E^\perp_\text{위}-E^\perp_\text{아래}=\sigma/\varepsilon_0$ (불연속) | $B^\perp_\text{위}=B^\perp_\text{아래}$ (연속) |
| 나란한 성분 | $\mathbf{E}^\parallel_\text{위}=\mathbf{E}^\parallel_\text{아래}$ (연속) | $\mathbf{B}^\parallel_\text{위}-\mathbf{B}^\parallel_\text{아래}=\mu_0\mathbf{K}\times\hat{\mathbf{n}}$ (불연속) |
| 퍼텐셜 | $V$ 연속, $\partial V/\partial n$ 이 $-\sigma/\varepsilon_0$ 만큼 뜀 | $\mathbf{A}$ 연속, $\partial\mathbf{A}/\partial n$ 이 $-\mu_0\mathbf{K}$ 만큼 뜀 |

$\mathbf{A}$ 의 연속성은 쿨롱 게이지에서 $\nabla\cdot\mathbf{A}=0$ (알약 상자 → 수직 성분 연속)과 $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B$ (납작한 고리를 지나는 선속이 0으로 → 나란한 성분 연속)에서 나온다. 법선 미분의 뜀은 $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$ 를 면을 가로질러 적분해 얻는다($\nabla^2V=-\rho/\varepsilon_0$ 의 경우와 같은 계산). 물질이 있는 경계, 즉 자기화된 매질의 경계 조건은 「물질 속의 자기장」에서 보조장 $\mathbf{H}$ 와 함께 다룬다.

#### 예제 10 — 면전류를 지나는 자기장의 꺾임

$xy$ 평면에 면전류 $\mathbf{K}=500\ \mathrm{A/m}\ \hat{\mathbf{y}}$ 가 흐른다. 평면 바로 위($z=0^+$)의 자기장이 $\mathbf{B}_\text{위}=(2.00,\ 0,\ 3.00)\ \mathrm{mT}$ 일 때 (1) 바로 아래의 자기장 $\mathbf{B}_\text{아래}$ 를 구하고, (2) 위와 아래에서 장선이 법선과 이루는 각을 비교하시오.

**풀이**
(1) $\hat{\mathbf{n}}=\hat{\mathbf{z}}$, $\mathbf{K}\times\hat{\mathbf{n}}=500(\hat{\mathbf{y}}\times\hat{\mathbf{z}})=500\hat{\mathbf{x}}\ \mathrm{A/m}$, $\mu_0\mathbf{K}\times\hat{\mathbf{n}}=0.628\ \mathrm{mT}\ \hat{\mathbf{x}}$.

$$
\mathbf{B}_\text{아래} = \mathbf{B}_\text{위} - \mu_0\mathbf{K}\times\hat{\mathbf{n}} = (1.37,\ 0,\ 3.00)\ \mathrm{mT}
$$

(2) 위: $\tan\theta_\text{위}=2.00/3.00$, $\theta_\text{위}=33.7^\circ$. 아래: $\tan\theta_\text{아래}=1.37/3.00$, $\theta_\text{아래}=24.6^\circ$.
- 점검: 수직 성분 3.00 mT 는 그대로이고, $\mathbf{K}$ 에 나란한 $y$ 성분(0)도 그대로이며, $\mathbf{K}$ 에 수직인 나란한 성분($x$)만 $\mu_0K$ 만큼 바뀌었다. 장선은 면전류에서 꺾인다.

#### ✔ 바로 확인

1. 빈칸: 면전류가 흐르는 면을 지날 때 자기장의 (수직 / 나란한) 성분은 연속이다.
2. 면전류 $K=1000\ \mathrm{A/m}$ 를 지날 때 나란한 성분의 뜀은 몇 mT 인가?
3. (O/X) 벡터 퍼텐셜(쿨롱 게이지)은 면전류가 있는 면에서도 연속이다.

<details>
<summary>정답</summary>

1. 수직
2. 약 $1.26\ \mathrm{mT}$ — $\mu_0K$
3. O — 불연속인 것은 그 법선 미분이다.

</details>

### ⑧ 벡터 퍼텐셜의 다중극 전개와 자기 쌍극자

#### 전개

크기가 $d$ 정도인 고리 전류 $I$ 를 멀리($r\gg d$)서 본다. ⑥의 $\mathbf{A}=\frac{\mu_0I}{4\pi}\oint d\mathbf{l}'/\lvert\mathbf{r}-\mathbf{r}'\rvert$ 에 디딤돌 4의 르장드르 전개를 넣으면

$$
\mathbf{A}(\mathbf{r}) = \frac{\mu_0I}{4\pi}\sum_{l=0}^{\infty}\frac{1}{r^{l+1}}\oint(r')^lP_l(\cos\gamma)\,d\mathbf{l}'
$$

이다. 「전위를 구하는 방법」에서 전위를 홀극($1/r$)·쌍극자($1/r^2$)·사중극자($1/r^3$) 항으로 나눈 것과 같은 전개이다.

- **홀극 항** ($l=0$): $\dfrac{\mu_0I}{4\pi r}\oint d\mathbf{l}'$. 닫힌 고리를 한 바퀴 돌면 변위 벡터의 합은 0이므로 이 항은 **언제나 0**이다. 전위의 홀극 항이 전체 전하 $Q$ 에 비례했던 것과 대응하여, 자기 홀극 항이 사라지는 것은 $\nabla\cdot\mathbf{B}=0$ 의 다른 얼굴이다.
- **쌍극자 항** ($l=1$): $\dfrac{\mu_0I}{4\pi r^2}\oint(\hat{\mathbf{r}}\cdot\mathbf{r}')\,d\mathbf{l}'$. 따라서 고리 전류의 장은 쌍극자 항이 앞선다.

쌍극자 항의 적분을 정리하자. 스토크스 정리의 따름 정리 $\oint f\,d\mathbf{l}=\int d\mathbf{a}\times\nabla f$ (스토크스 정리를 $f\mathbf{c}$ 에 쓰면 $\nabla\times(f\mathbf{c})=\nabla f\times\mathbf{c}$ 이므로 $\mathbf{c}\cdot\oint f\,d\mathbf{l}=\mathbf{c}\cdot\int d\mathbf{a}\times\nabla f$ 이고, $\mathbf{c}$ 는 아무 상수 벡터)에 $f=\mathbf{c}\cdot\mathbf{r}'$ ($\mathbf{c}$ 는 상수 벡터, $\nabla'f=\mathbf{c}$)를 넣으면

$$
\begin{aligned}\oint(\mathbf{c}\cdot\mathbf{r}')\,d\mathbf{l}' &= \int d\mathbf{a}'\times\mathbf{c} = -\mathbf{c}\times\mathbf{a}, \\ \mathbf{a}&\equiv\int d\mathbf{a}'\end{aligned}
$$

이다. $\mathbf{a}$ 는 고리의 **벡터 넓이**로, 평면 고리이면 크기가 넓이이고 방향이 오른손 법선이다. 휘어진 고리에서도 $\mathbf{a}=\tfrac{1}{2}\oint\mathbf{r}'\times d\mathbf{l}'$ 로 테두리만으로 정해진다. $\mathbf{c}=\hat{\mathbf{r}}$ 를 넣으면

$$
\mathbf{A}_\text{쌍극자}(\mathbf{r}) = \frac{\mu_0}{4\pi}\frac{\mathbf{m}\times\hat{\mathbf{r}}}{r^2}, \qquad \mathbf{m}\equiv I\mathbf{a} = I\int d\mathbf{a}'
$$

$\mathbf{m}$ 이 **자기 쌍극자 모멘트(magnetic dipole moment)** 이다(일반물리학의 $\boldsymbol{\mu}=NI\mathbf{A}$; 이 책의 전공 전자기학에서는 $\mathbf{m}$ 으로 쓴다). 고리가 아닌 일반 전류 분포는 $I\,d\mathbf{l}'\to\mathbf{J}\,d\tau'$ 로 옮겨

$$
\mathbf{m} = \frac{1}{2}\int\mathbf{r}'\times\mathbf{J}(\mathbf{r}')\,d\tau'
$$

이다. 고리 하나에서는 $\tfrac{1}{2}I\oint\mathbf{r}'\times d\mathbf{l}'=I\mathbf{a}$ 로 돌아간다.

#### 원점과 무관한 쌍극자 모멘트

원점을 $\mathbf{d}$ 만큼 옮기면 $\mathbf{r}'\to\mathbf{r}'-\mathbf{d}$ 이고, $\mathbf{a}=\tfrac{1}{2}\oint\mathbf{r}'\times d\mathbf{l}'$ 에 생기는 추가 항은 $-\tfrac{1}{2}\mathbf{d}\times\oint d\mathbf{l}'=0$ 이다. **자기 쌍극자 모멘트는 원점의 선택과 무관하다.** 전기 쌍극자 모멘트 $\mathbf{p}=\int\mathbf{r}'\rho\,d\tau'$ 는 전체 전하 $Q\ne0$ 이면 원점을 옮길 때 $Q\mathbf{d}$ 만큼 바뀌었다. 자기 쪽에서는 '홀극'이 늘 0이므로 이런 일이 없다. 이것은 다중극 전개의 일반 규칙, 즉 **0이 아닌 첫 다중극 모멘트만 원점과 무관하다**의 한 예이다.

#### 쌍극자의 자기장

$\mathbf{m}=m\hat{\mathbf{z}}$ 를 원점에 두면 $\mathbf{m}\times\hat{\mathbf{r}}=m\sin\theta\,\hat{\boldsymbol{\phi}}$ 이므로 $\mathbf{A}=\dfrac{\mu_0m\sin\theta}{4\pi r^2}\hat{\boldsymbol{\phi}}$ 이다. 구면 좌표의 회전 공식($A_\phi$ 만 있을 때)으로

$$
\begin{aligned}
B_r &= \frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\,A_\phi\right) = \frac{\mu_0m}{4\pi r^3}\,2\cos\theta \\
B_\theta &= -\frac{1}{r}\frac{\partial}{\partial r}\left(rA_\phi\right) = \frac{\mu_0m}{4\pi r^3}\,\sin\theta
\end{aligned}
$$

이다(검산 스크립트에서 sympy 로 확인). 좌표에 매이지 않은 꼴로 쓰면

$$
\mathbf{B}_\text{쌍극자}(\mathbf{r}) = \frac{\mu_0}{4\pi r^3}\left[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{m}\right]
$$

로, 전기 쌍극자의 장 $\frac{1}{4\pi\varepsilon_0r^3}[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{p}]$ 와 **바깥에서는 똑같은 모양**이다. 축 위($\theta=0$)에서 $B=\mu_0m/2\pi r^3$ 이 되어 원형 고리 축 위 식의 $z\gg R$ 극한과 일치한다. 장선의 방정식은 $dr/(r\,d\theta)=B_r/B_\theta=2\cot\theta$ 를 적분한 $r=r_0\sin^2\theta$ 이다(도전 문제 18).

> [!NOTE]
> **안쪽은 다르다.** 작은 전류 고리와 작은 전하쌍을 바깥에서 구별할 수 없지만, 원천 **안쪽**의 장은 반대이다. 전하쌍 사이의 전기장은 $\mathbf{p}$ 와 반대 방향이고, 전류 고리 속의 자기장은 $\mathbf{m}$ 과 같은 방향이다. 점 쌍극자로 줄인 극한에서 이 차이는 원점의 델타 함수 항으로 남는다: 전기는 $-\frac{1}{3\varepsilon_0}\mathbf{p}\,\delta^3(\mathbf{r})$, 자기는 $+\frac{2\mu_0}{3}\mathbf{m}\,\delta^3(\mathbf{r})$. 수소 원자 21 cm 선의 초미세 갈라짐은 원자핵의 자기 모멘트가 '전류 고리'라는 이 사실에 따라 계산된다(「시간 무관 섭동 이론」).

<!-- 그림 요청: 두 그림을 나란히. 왼쪽: 원점의 순수 자기 쌍극자 m = m ẑ 의 장선(축을 품은 평면 단면). 장선 r = r₀ sin²θ 를 r₀ = 1, 1.5, 2.5, 4 (임의 단위) 로 좌우 대칭 8개, 화살표는 위쪽 극에서 나와 아래쪽으로 돌아오는 방향. 오른쪽: 반지름 1 인 전류 고리(단면에서 x = +1 에 ⊗, x = −1 에 ⊙ — 가로축 오른쪽 +x, 세로축 위쪽 +z 일 때 m 이 +z 를 향하는 감김 방향) 의 실제 장선(비오–사바르로 계산), 같은 축척. 고리 안쪽에서는 장선이 위로 모여 지나가고, r ≫ 1 에서 왼쪽 그림과 같아지는 것을 보이도록 둘 다 반지름 5 까지 그린다. 아래에 캡션용 문구 '먼 곳에서는 같고, 가까운 곳에서는 다르다'. -->

#### 예제 11 — 지구 자기장을 쌍극자로

지구 자기장의 쌍극자 모멘트는 약 $m=8.0\times10^{22}\ \mathrm{A\cdot m^2}$ 이다(지구 반지름 $R_\text{E}=6.37\times10^6\ \mathrm{m}$). (1) 자기 적도와 자기 극 지표면의 자기장 세기, (2) 자기 위도 $37.5^\circ$ 에서 자기장 세기와 복각(수평면과 이루는 각)을 구하시오. (3) 이 모멘트를 외핵(반지름 약 $3.48\times10^6\ \mathrm{m}$)을 두르는 원형 고리 전류 하나로 만든다면 전류는 얼마인가?

**풀이**
(1) 적도($\theta=90^\circ$): $B=\dfrac{\mu_0m}{4\pi R_\text{E}^3}=10^{-7}\times\dfrac{8.0\times10^{22}}{(6.37\times10^6)^3}=3.1\times10^{-5}\ \mathrm{T}$. 극: 2배인 $6.2\times10^{-5}\ \mathrm{T}$.
(2) 자기 위도 $\lambda$ 이면 $\theta=90^\circ-\lambda$ 이다. $B=\dfrac{\mu_0m}{4\pi R_\text{E}^3}\sqrt{4\cos^2\theta+\sin^2\theta}=B_\text{적도}\sqrt{1+3\sin^2\lambda}=4.5\times10^{-5}\ \mathrm{T}$. 복각 $I$ 는 $\tan I=B_r/B_\theta=2\cot\theta=2\tan\lambda$ 에서 $I=56.9^\circ$.
(3) $I_\text{고리}=m/\pi R^2=8.0\times10^{22}/[\pi(3.48\times10^6)^2]=2.1\times10^9\ \mathrm{A}$.
- 의미: 실측 지구 자기장(적도 약 $30\ \mu\mathrm{T}$, 극 약 $60\ \mu\mathrm{T}$)과 맞는다. 지구의 쌍극자 축은 자전축과 약 $10^\circ$ 기울어져 있고 쌍극자 아닌 성분도 있으므로 실제 지역별 값은 이 어림과 수 % 이상 다르다. 수십억 암페어의 전류는 외핵의 액체 철이 흐르며 유지하는 지구 발전기(다이너모)가 만든다.

#### 예제 12 — 고르게 대전되어 도는 구 껍질: 경계 조건으로 장 전체 구하기

반지름 $R$ 인 구 껍질이 면전하 밀도 $\sigma$ 로 고르게 대전되어 $z$ 축을 중심으로 각속도 $\omega$ 로 돈다. (1) 쌍극자 모멘트를 $\mathbf{m}=\tfrac{1}{2}\int\mathbf{r}'\times\mathbf{K}\,da'$ 로 구하시오. (2) "안쪽은 균일한 장 $B_\text{안}\hat{\mathbf{z}}$, 바깥은 원점의 순수 쌍극자 장"이라는 시험 해가 ⑦의 경계 조건을 모든 $\theta$ 에서 만족하도록 $B_\text{안}$ 과 $m$ 을 정하고, (1)과 비교하시오. (3) $R=10.0\ \mathrm{cm}$, 표면 전위 $10.0\ \mathrm{kV}$ ($\sigma=\varepsilon_0V/R$), 회전 $100\ \mathrm{Hz}$ 일 때 $B_\text{안}$ 을 계산하시오.

**풀이**
(1) 점 $\mathbf{r}'$ 의 속도는 $\boldsymbol{\omega}\times\mathbf{r}'$ 이므로 $\mathbf{K}=\sigma\omega R\sin\theta'\,\hat{\boldsymbol{\phi}}$ 이다. $\mathbf{r}'\times\hat{\boldsymbol{\phi}}=R\,\hat{\mathbf{r}}\times\hat{\boldsymbol{\phi}}=-R\hat{\boldsymbol{\theta}}$ 이고 대칭상 $z$ 성분만 남는다($\hat{\boldsymbol{\theta}}$ 의 $z$ 성분은 $-\sin\theta'$).

$$
\begin{aligned}m_z &= \frac{1}{2}\int\sigma\omega R^2\sin^2\theta'\,R^2\sin\theta'\,d\theta'\,d\phi' \\ &= \frac{1}{2}\sigma\omega R^4\cdot2\pi\cdot\frac{4}{3} = \frac{4\pi}{3}\sigma\omega R^4\end{aligned}
$$

(2) 안쪽 장 $B_\text{안}\hat{\mathbf{z}}=B_\text{안}(\cos\theta\,\hat{\mathbf{r}}-\sin\theta\,\hat{\boldsymbol{\theta}})$, 바깥 장은 $\frac{\mu_0m}{4\pi R^3}(2\cos\theta\,\hat{\mathbf{r}}+\sin\theta\,\hat{\boldsymbol{\theta}})$ 이다.
수직 성분 연속: $B_\text{안}\cos\theta=\dfrac{\mu_0m}{4\pi R^3}2\cos\theta$.
나란한 성분의 뜀: $\hat{\mathbf{n}}=\hat{\mathbf{r}}$ 이고 $\mathbf{K}\times\hat{\mathbf{r}}=\sigma\omega R\sin\theta\,\hat{\boldsymbol{\theta}}$ 이므로 $\dfrac{\mu_0m}{4\pi R^3}\sin\theta+B_\text{안}\sin\theta=\mu_0\sigma\omega R\sin\theta$.
두 조건 모두 $\theta$ 의존성이 양쪽에서 같으므로 모든 $\theta$ 에서 성립할 수 있다. 연립하면 $\dfrac{\mu_0m}{4\pi R^3}\cdot3=\mu_0\sigma\omega R$ 이므로

$$
m = \frac{4\pi}{3}\sigma\omega R^4, \qquad B_\text{안} = \frac{2}{3}\mu_0\sigma\omega R
$$

$m$ 이 (1)과 정확히 같다. 안팎에서 $\nabla\cdot\mathbf{B}=0$, $\nabla\times\mathbf{B}=0$ 이고 경계 조건과 무한히 먼 곳의 조건을 모두 만족하므로, 유일성에 따라 이것이 답이다. 바깥 장은 근사가 아니라 **정확히** 순수 쌍극자 장이다.
(3) $\sigma=8.854\times10^{-12}\times10^4/0.100=8.85\times10^{-7}\ \mathrm{C/m^2}$, $\omega=628\ \mathrm{s^{-1}}$: $B_\text{안}=\tfrac{2}{3}(4\pi\times10^{-7})(8.85\times10^{-7})(628)(0.100)=4.7\times10^{-11}\ \mathrm{T}$.
- 의미: 표면 전기장이 $100\ \mathrm{kV/m}$ 나 되도록 대전시켜 빠르게 돌려도 자기장은 지구 자기장의 백만분의 1 수준이다. 비율 $B/E\sim\omega R/c^2$ 꼴로 $v/c^2$ 이 들어가기 때문이다. 도는 대전체가 자기장을 만든다는 것을 처음 확인한 19세기 실험이 극도로 섬세해야 했던 까닭이다. 일상의 자기장은 정지 전하의 상쇄 덕분에 전기장 없이 엄청난 수의 전하가 움직이는 도선에서 나온다.

<!-- 그림 요청: 도는 대전 구 껍질의 자기장선 단면. 반지름 R 인 원(구 껍질 단면)에 면전류를 ⊗(오른쪽 가장자리)와 ⊙(왼쪽 가장자리)로 표시하고(σ > 0, 회전축 z 는 위쪽, 가로축 오른쪽 +x 일 때 오른쪽 가장자리의 전하는 화면 안쪽으로 움직인다) 회전축 z 에 위쪽 ω 화살표. 안쪽은 위쪽을 향하는 평행한 균일 장선 5개, 바깥은 순수 쌍극자 장선 r = r₀ sin²θ (r₀ = 1.3R, 2R, 3R). 안쪽과 바깥쪽 장선이 구면에서 이어지고(수직 성분 연속) 꺾이는(나란한 성분 불연속) 모습이 보이게 한다. 적도와 극에 B_안 = (2/3)μ₀σωR, 바깥 극 값 같음, 바깥 적도 값 (1/3)μ₀σωR 을 표시. -->

#### 예제 13 — 보어 원자의 자기 모멘트

보어 모형의 수소 바닥 상태에서 전자는 반지름 $a_0=0.5292\ \text{Å}$ 의 원 궤도를 속력 $v=\alpha c$ 로 돈다. (1) 궤도 전류와 자기 쌍극자 모멘트, (2) 원자핵 자리의 자기장, (3) 자기 모멘트와 궤도 각운동량의 비를 구하시오.

**풀이**
(1) $v=c/137.04=2.188\times10^6\ \mathrm{m/s}$, 회전 진동수 $v/2\pi a_0=6.58\times10^{15}\ \mathrm{Hz}$, $I=e\times6.58\times10^{15}=1.054\times10^{-3}\ \mathrm{A}$. $m=I\pi a_0^2=9.27\times10^{-24}\ \mathrm{A\cdot m^2}$.
(2) 원형 고리의 중심: $B=\mu_0I/2a_0=12.5\ \mathrm{T}$.
(3) $L=m_eva_0$, $m=\tfrac{1}{2}eva_0$ 이므로 $m/L=e/2m_e$. 바닥 상태에서 $L=\hbar$ 이면 $m=e\hbar/2m_e=\mu_\text{B}=9.274\times10^{-24}\ \mathrm{A\cdot m^2}$ 로 (1)과 같다.
- 의미: 도는 전하의 **자기 회전 비율** $m/L=q/2m$ 은 궤도 모양과 무관한 고전적 결과이다(전하와 질량의 분포가 같으면). 전자 스핀의 비율은 이것의 약 2배여서 '$g\approx2$'라 하며, 이것은 고전적으로 설명되지 않는다. 원자핵 자리의 12 T 는 대형 실험실 자석에 맞먹는 장으로, 미세 구조(스핀–궤도 결합)의 크기를 정한다. 전자 궤도가 돌기 때문에 생기는 이 쌍극자들이 물질의 자성을 이루는 과정은 「물질 속의 자기장」에서 이어진다.

#### ✔ 바로 확인

1. 닫힌 고리 전류의 벡터 퍼텐셜 전개에서 홀극 항이 늘 0인 까닭은?
2. 반지름 $5.0\ \mathrm{cm}$ 인 원형 고리에 $2.0\ \mathrm{A}$ 가 흐를 때 자기 쌍극자 모멘트의 크기는?
3. (O/X) 자기 쌍극자 모멘트는 원점을 어디로 잡느냐에 따라 달라진다.
4. 같은 거리에서 쌍극자 축 위의 자기장은 적도면 위의 몇 배인가?

<details>
<summary>정답</summary>

1. $\oint d\mathbf{l}'=0$ — 닫힌 경로를 한 바퀴 돈 변위의 합이 0이다.
2. $1.6\times10^{-2}\ \mathrm{A\cdot m^2}$ — $I\pi R^2=0.0157$
3. X — 홀극 항이 0이므로 원점과 무관하다.
4. 2배 — $2\cos\theta$ 와 $\sin\theta$

</details>

### ⑨ 정전기학과 정자기학의 대응 — 한 장으로 보기

이 단원에서 세운 식들을 「정전기학」·「전위를 구하는 방법」의 식과 나란히 놓으면, 두 이론이 같은 수학 위에서 '발산'과 '회전'의 역할을 맞바꾼 것임이 드러난다.

| 항목 | 정전기학 | 정자기학 |
|---|---|---|
| 원천 | 전하 밀도 $\rho$ (스칼라) | 전류 밀도 $\mathbf{J}$ (벡터, $\nabla\cdot\mathbf{J}=0$) |
| 원천의 법칙 | 쿨롱: $\frac{1}{4\pi\varepsilon_0}\int\frac{\rho\,(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}d\tau'$ | 비오–사바르: $\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}\times(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}d\tau'$ |
| 발산 | $\nabla\cdot\mathbf{E}=\rho/\varepsilon_0$ | $\nabla\cdot\mathbf{B}=0$ |
| 회전 | $\nabla\times\mathbf{E}=0$ | $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ |
| 대칭으로 장 구하기 | 가우스 법칙(곡면) | 앙페르 법칙(고리) |
| 퍼텐셜 | 스칼라 $V$, $\mathbf{E}=-\nabla V$ | 벡터 $\mathbf{A}$, $\mathbf{B}=\nabla\times\mathbf{A}$ |
| 퍼텐셜의 자유 | 상수 | 게이지 함수의 기울기 $\nabla\lambda$ |
| 퍼텐셜 방정식 | $\nabla^2V=-\rho/\varepsilon_0$ | $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$ (쿨롱 게이지) |
| 경계에서 불연속인 것 | $E^\perp$ ($\sigma/\varepsilon_0$) | $\mathbf{B}^\parallel$ ($\mu_0\mathbf{K}\times\hat{\mathbf{n}}$) |
| 다중극 전개의 첫 항 | 홀극 $Q/4\pi\varepsilon_0r$ (일반적으로 0 아님) | 홀극 항은 늘 0 |
| 쌍극자 모멘트 | $\mathbf{p}=\int\mathbf{r}'\rho\,d\tau'$ ($Q\ne0$ 이면 원점 의존) | $\mathbf{m}=\frac{1}{2}\int\mathbf{r}'\times\mathbf{J}\,d\tau'$ (원점 무관) |
| 쌍극자 퍼텐셜 | $V=\dfrac{\mathbf{p}\cdot\hat{\mathbf{r}}}{4\pi\varepsilon_0r^2}$ | $\mathbf{A}=\dfrac{\mu_0}{4\pi}\dfrac{\mathbf{m}\times\hat{\mathbf{r}}}{r^2}$ |
| 쌍극자 장(바깥) | $\dfrac{3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{p}}{4\pi\varepsilon_0r^3}$ | $\dfrac{\mu_0}{4\pi}\dfrac{3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{m}}{r^3}$ |
| 장의 세기 비교 | 상수 $1/\varepsilon_0$ | 상수 $\mu_0=1/(\varepsilon_0c^2)$ |
| 시험 입자가 받는 힘 | $q\mathbf{E}$ | $q\mathbf{v}\times\mathbf{B}$ (일을 하지 않음) |

마지막 두 줄이 주는 교훈이 있다. 전하 $q$ 가 속력 $v$ 로 움직이며 만드는 자기장과, 그 옆을 속력 $v$ 로 지나는 전하가 받는 자기력을 어림하면, 자기력/전기력 $\sim\mu_0\varepsilon_0v^2=v^2/c^2$ 이다. 자기 현상은 전기 현상의 상대론적 보정이다. 그런데도 도선 사이의 자기력이 쉽게 측정되는 것은, 도선 속 양전하와 음전하가 전기적으로 거의 완벽하게 상쇄되어 $v^2/c^2$ 의 보정만 남기 때문이다. 이 관점은 「전기역학과 상대성 이론」에서 정식으로 다룬다.

또 하나, 정자기학에서는 '자기 스칼라 퍼텐셜'을 쓰지 않는가? 전류가 없는 영역에서는 $\nabla\times\mathbf{B}=0$ 이므로 $\mathbf{B}=-\mu_0\nabla W$ 로 쓸 수 있고, $\nabla\cdot\mathbf{B}=0$ 에서 $\nabla^2W=0$ (라플라스 방정식)이 되어 「전위를 구하는 방법」의 변수 분리법을 그대로 쓸 수 있다. 다만 전류를 감는 고리 위에서 $W$ 는 여러 값 함수가 된다(예제 9 (3)과 같은 이유). 이 방법은 영구 자석 문제를 다루는 「물질 속의 자기장」에서 쓸모가 크다.

#### ✔ 바로 확인

1. 빈칸: 정전기학의 가우스 법칙에 대응하여, 대칭이 있는 전류 분포의 자기장을 구하는 데 쓰는 법칙은 (    )이다.
2. (O/X) 먼 곳에서 본 작은 전류 고리의 자기장과 작은 전하쌍의 전기장은 같은 각도 의존성을 가진다.
3. $\mu_0\varepsilon_0$ 의 값과 그 뜻은?

<details>
<summary>정답</summary>

1. 앙페르 법칙
2. O — 둘 다 $3(\cdot\,\hat{\mathbf{r}})\hat{\mathbf{r}}-(\cdot)$ 꼴이다. 원천 안쪽의 장만 다르다.
3. $1/c^2\approx1.11\times10^{-17}\ \mathrm{s^2/m^2}$ — 자기 효과가 전기 효과에 비해 $v^2/c^2$ 배임을 나타낸다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 교차장 속 입자는 전기장 방향으로 계속 가속된다 | 자기력이 속도에 따라 커지며 입자를 되돌린다 | 전기장에 수직인 $\mathbf{E}\times\mathbf{B}/B^2$ 방향으로 표류하고, 전기장 방향으로는 최대 $2mE/qB^2$ 까지만 벗어난다 |
| $\mathbf{E}\times\mathbf{B}$ 표류는 전하에 따라 방향이 다르다 | 표류 속도 식에 $q$, $m$ 이 없다 | 모든 입자가 같은 속도로 표류한다. 전하에 비례하지 않는 힘(중력 등)의 표류만 부호에 따라 갈린다 |
| 앙페르 법칙의 선적분이 0이면 고리 위의 $\mathbf{B}$ 가 0이다 | 선적분은 고리 전체의 합일 뿐이다 | 고리 바깥 전류의 장은 고리 위에서 0이 아니어도 선적분에는 기여하지 않는다. $B$ 를 꺼내려면 대칭이 필요하다 |
| 움직이는 점전하 하나에도 비오–사바르 법칙이 정확히 성립한다 | 점전하의 운동은 정상 전류가 아니다($\partial\rho/\partial t\ne0$) | 정자기학의 법칙은 정상 전류에서만 정확하다. 점전하의 장은 지연 효과를 넣은 리에나르–비헤르트 장으로 구한다 |
| 벡터 퍼텐셜은 하나로 정해진 물리량이다 | $\mathbf{A}+\nabla\lambda$ 도 같은 $\mathbf{B}$ 를 준다 | 게이지에 따라 달라진다. 게이지와 무관한 것은 $\mathbf{B}$ 와 닫힌 고리의 $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B$ 이다 |
| 자기장이 0인 곳에서는 벡터 퍼텐셜도 0으로 잡을 수 있다 | 솔레노이드 바깥처럼 구멍 뚫린 영역에서는 $\mathbf{A}$ 를 전역적으로 없앨 수 없다 | 솔레노이드를 감는 고리에서는 $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B\ne0$ 이다 |
| 면전류를 지날 때 자기장의 모든 성분이 불연속이다 | $\nabla\cdot\mathbf{B}=0$ 이 수직 성분의 연속을 강제한다 | 수직 성분과 $\mathbf{K}$ 에 나란한 성분은 연속, $\mathbf{K}$ 에 수직인 나란한 성분만 $\mu_0K$ 만큼 뛴다 |
| 자기 쌍극자 모멘트도 전기 쌍극자처럼 원점에 따라 달라진다 | 원점 의존성은 0이 아닌 낮은 차수 모멘트(전체 전하)에서 생긴다 | 자기 홀극 항이 늘 0이므로 $\mathbf{m}$ 은 원점과 무관하다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 평가 대상이 아니며, 이 단원의 개념이 어디로 이어지는지 보여 주기 위한 것이다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 고급 전기역학 | 그린 함수와 경계값 문제로 푸는 정자기학, 구면 조화 함수로 쓴 자기 다중극, 게이지 이론의 기초 |
| 양자역학·응집 물질 | 자기장 속 전자의 란다우 준위, 아하로노프–봄 효과, 양자 홀 효과, 베리 위상 |
| 플라스마 물리 | 안내 중심 근사와 표류(기울기·곡률), 단열 불변량, 자기 거울과 토카막 |
| 입자 물리·우주론 | 자기 홀극 탐색, 디랙 양자화 조건, 대통일 이론 |
| 가속기·빔 물리 | 사중극·육중극 자석의 다중극 설계, 빔 광학 |

### 맛보기 ① 아하로노프–봄 효과와 자기 홀극

예제 9에서 솔레노이드 바깥은 $\mathbf{B}=0$ 이지만 $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B$ 였다. 고전 역학에서 입자는 $\mathbf{B}$ 만 느끼므로 이 차이는 아무 효과가 없다. 그러나 양자역학에서는 하전 입자의 파동 함수가 경로를 따라 위상 $(q/\hbar)\int\mathbf{A}\cdot d\mathbf{l}$ 을 얻는다. 솔레노이드 양쪽을 지나는 두 전자 경로의 위상 차는 $q\Phi_B/\hbar$ 이고, 전자가 자기장을 전혀 지나지 않아도 간섭무늬가 $\Phi_B$ 에 따라 움직인다. 1959년에 예측되고 1980년대에 초전도체로 자기장을 완전히 가둔 실험으로 확인된 이 **아하로노프–봄 효과**는 퍼텐셜이 단순한 계산 도구 이상임을 보여 준다. 무늬가 한 주기 움직이는 선속 $h/e=4.14\times10^{-15}\ \mathrm{Wb}$ 는 예제 9의 선속보다 $10^{10}$ 배 이상 작다.

같은 논리를 자기 홀극에 적용하면 놀라운 결론이 나온다. 자기 전하 $g$ 가 있다면 그 둘레의 $\mathbf{A}$ 는 어딘가에 특이선(디랙 줄)을 가져야 하고, 그 줄이 관측되지 않으려면 위상이 $2\pi$ 의 정수배여야 한다. 그 결과가 $qg$ 가 양자화된다는 **디랙 양자화 조건**으로, 홀극이 하나라도 있으면 모든 전하가 양자화되어야 한다. 이 단원의 $\nabla\cdot\mathbf{B}=0$ 은 아직까지 실험과 맞지만, 홀극 탐색은 지금도 계속된다.

### 맛보기 ② 안내 중심 근사와 자기 거울

자기장이 회전 반지름에 비해 천천히 변하면, 입자 운동을 '빠른 회전'과 '회전 중심(안내 중심)의 느린 운동'으로 나눌 수 있다. ②의 $\mathbf{E}\times\mathbf{B}$ 표류는 그 가장 단순한 예이고, 자기장 세기가 공간적으로 변하면 **기울기 표류** $\propto\mathbf{B}\times\nabla B$, 장선이 휘어 있으면 **곡률 표류**가 더해진다. 이 둘은 전하 부호에 따라 방향이 갈려 전류를 만들며, 지구 주위의 고리 전류(링 커런트)가 이렇게 생긴다.

또 ①에서 본 회전의 자기 모멘트 $\mu=K_\perp/B$ 는 장이 천천히 변하는 동안 거의 보존되는 **단열 불변량**이다. 입자가 장이 센 곳으로 가면 $\mu$ 를 지키기 위해 $K_\perp$ 가 커지고, 전체 운동 에너지는 일정하므로 $K_\parallel$ 이 줄어 결국 튕겨 나온다. 이것이 **자기 거울**이며, 밴앨런대 입자가 남북 극 사이를 오가며 갇혀 있는 까닭이다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 입자 운동 | 균일한 장의 사이클로트론, $\mathbf{E}\times\mathbf{B}$ 표류 | 안내 중심 이론, 단열 불변량, 혼돈 궤도 |
| 장 계산 | 비오–사바르 적분, 대칭과 앙페르 법칙 | 그린 함수, 수치 경계 요소법, 초전도 자석 설계 |
| 퍼텐셜 | 벡터 퍼텐셜과 쿨롱 게이지 | 게이지 이론, 아하로노프–봄 효과, 베리 위상 |
| 다중극 | 쌍극자까지 | 벡터 구면 조화 함수, 가속기 자석의 고차 다중극 |
| 홀극 | $\nabla\cdot\mathbf{B}=0$ | 디랙 양자화, 홀극 탐색 실험, 응집 물질 속 유사 홀극 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 홀 추력기 — 전자는 가두고 이온만 쏜다

- **원리** 원통형 통로에 반지름 방향 자기장과 축 방향 전기장을 걸면 전자는 밀리미터 크기로 감기며 $\mathbf{E}\times\mathbf{B}$ 방향(둘레 방향)으로 돈다. 질량이 큰 이온은 회전 반지름이 장치보다 훨씬 커서 사실상 전기장만 느끼고 축 방향으로 가속되어 빠져나간다(예제 2의 전자–양성자 차이).
- **어디에 쓰이나** 인공위성의 궤도 유지와 심우주 탐사선의 주 추진 장치. 제논 같은 기체를 이온화해 화학 로켓보다 훨씬 큰 분사 속도를 얻는다.

### 사례 2. 마그네트론 — 전자레인지와 레이더의 심장

- **원리** 원통형 음극과 양극 사이에 지름 방향 전기장과 축 방향 자기장이 걸려 있다. 자기장이 어떤 값(헐 차단 자기장, 응용 문제 7)보다 크면 전자는 양극에 닿지 못하고 사이클로이드처럼 돌며 양극에 파인 공진 공동을 지나 마이크로파를 만든다.
- **어디에 쓰이나** 가정용 전자레인지(약 2.45 GHz), 레이더, 산업용 가열. 같은 원리의 마그네트론 스퍼터링은 반도체·디스플레이 박막을 입힐 때 전자를 표적 근처에 가두어 플라스마 밀도를 높인다.

### 사례 3. MRI 코일 — 균일한 장과 일정한 기울기

- **원리** 주 자석은 긴 초전도 솔레노이드로 수 T 의 균일한 장을 만들고(예제 5의 유한 길이 보정을 보정 코일로 메운다), 영상의 위치 정보는 반헬름홀츠형 **기울기 코일**이 만드는 일정한 $dB/dz$ 로 얻는다. 자리마다 장이 조금씩 달라 양성자의 세차 진동수가 위치에 따라 달라지기 때문이다.
- **어디에 쓰이나** 의료 영상, 기능적 뇌 영상, 재료의 NMR 분석.

### 사례 4. 원자 포획과 양자 기술

- **원리** 반헬름홀츠 코일의 가운데는 $B=0$ 이고 모든 방향으로 장이 선형으로 커진다. 레이저 냉각과 함께 쓰면 원자를 가운데에 모으는 **자기 광학 덫**이 되고, 장의 세기가 극소인 점에 특정 자기 모멘트 상태의 원자를 가둘 수도 있다.
- **어디에 쓰이나** 원자 시계, 보스–아인슈타인 응축 실험, 원자 간섭계 기반 관성 센서, 양자 컴퓨터용 원자 배열.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 플라스마·핵융합 연구원 | 자기 가둠 장치의 장 설계, 입자 표류와 불안정성 해석 | 물리학과, 원자핵공학과 |
| 전기 추진 엔지니어 | 홀 추력기·이온 엔진 설계와 수명 시험 | 항공우주공학과, 물리학과 |
| 가속기 물리학자 | 사이클로트론·싱크로트론 자석과 빔 광학 설계 | 물리학과 |
| MRI·의료기기 엔지니어 | 초전도 자석, 기울기 코일, 고주파 코일 설계 | 의공학과, 전기전자공학과, 물리학과 |
| 자기 센서·스핀트로닉스 연구원 | 홀 센서, 자기 저항 센서, 자기 메모리 개발 | 전자공학과, 재료공학과, 물리학과 |
| 양자 기술 연구원 | 원자 포획·냉각 장치, 원자 시계 | 물리학과, 광학공학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습 + 실험) 비오–사바르 법칙의 수치 적분과 헬름홀츠 코일 측정

**목표** 전류 고리를 작은 선분으로 나눠 비오–사바르 법칙을 수치로 더하는 프로그램을 만들고, 해석 결과(예제 5, 6)와 실제 코일 측정값을 비교한다.

**준비물** python(numpy, matplotlib) 또는 스프레드시트, 헬름홀츠 코일(반지름 10~20 cm, 감은 수 수십~수백), 직류 전원 장치(0~2 A), 전류계, 홀 소자 자기장 측정기(또는 스마트폰 자기장 센서 앱), 자, 비자성 받침대

**과정**
1. 고리 하나를 $N_s=200$ 개의 선분으로 나누고, 각 선분의 중점 $\mathbf{r}'_k$ 와 벡터 $\Delta\mathbf{l}_k$ 를 배열로 만든다. 관측점 $\mathbf{r}$ 에서 $\mathbf{B}\approx\frac{\mu_0I}{4\pi}\sum_k\Delta\mathbf{l}_k\times(\mathbf{r}-\mathbf{r}'_k)/\lvert\mathbf{r}-\mathbf{r}'_k\rvert^3$ 을 계산하는 함수를 짠다.
2. 축 위의 값을 해석식 $\mu_0IR^2/2(R^2+z^2)^{3/2}$ 과 비교하고, $N_s$ 를 10, 50, 200 으로 바꾸며 상대 오차가 어떻게 줄어드는지 기록한다.
3. 고리 두 개(간격 $d$)를 더해 예제 6의 세 간격에 대한 $B(z)/B(0)$ 를 그리고, **축 밖**($s=0.2R$, $z=0$)의 값도 계산해 축 위와 비교한다.
4. 실제 헬름홀츠 코일에 1.00 A 를 흘리고, 측정기를 축을 따라 1 cm 씩 옮기며 $B$ 를 잰다. 전류를 끈 상태의 값(지구 자기장 등 배경)을 각 점에서 빼 준다.
5. 측정값을 계산값과 같은 그래프에 그린다.

**결과 기록**

| $z$ (cm) | 측정 $B$ (전류 켬, μT) | 배경 (μT) | 순 측정값 (μT) | 계산값 (μT) | 차이 (%) |
|---|---|---|---|---|---|
| 0 | | | | | |
| 2 | | | | | |
| 4 | | | | | |
| 6 | | | | | |
| 8 | | | | | |

**생각해 보기**
1. 선분 근사의 오차가 $N_s$ 에 대해 어떤 거듭제곱으로 줄어드는가? 중점 규칙의 오차 차수와 비교해 보자.
2. 측정값과 계산값의 차이를 만드는 원인(코일 감김의 두께, 측정 소자의 위치 오차, 주변 철제 물체)을 크기 순으로 어림해 보자.
3. 축 밖에서도 헬름홀츠 배치의 균일도가 유지되는가? $\nabla\cdot\mathbf{B}=0$ 과 $\nabla\times\mathbf{B}=0$ 이 축 위의 $B_z(z)$ 와 축 밖의 $B_s$ 를 어떻게 묶는지 ($B_s\approx-\tfrac{s}{2}dB_z/dz$) 생각해 보자.

> [!WARNING]
> **안전 수칙** 코일에 정격 전류 이상을 오래 흘리면 도선이 뜨거워진다. 전원을 켠 채 코일을 만지지 말고, 측정이 끝나면 전류를 0으로 줄인 뒤 전원을 끈다. 심장 박동기 등 의료 기기를 지닌 사람은 자석과 코일 가까이 가지 않는다. 시계·카드 같은 자성 물품은 멀리 둔다.

### 활동 B. (계산 실습) 교차장 속 운동을 수치로 풀기

**목표** 로런츠 힘의 운동 방정식을 수치 적분하여 ②의 사이클로이드·트로코이드와 표류 속도를 확인하고, 적분법에 따른 에너지 오차를 비교한다.

**과정**
1. 무차원 변수 $\tau=\omega_ct$, 길이 단위 $a=v_d/\omega_c$ 로 바꾸면 운동 방정식은 $x''=y'$, $y''=1-x'$ 이 된다(양전하, $\mathbf{E}=E\hat{\mathbf{y}}$, $\mathbf{B}=B\hat{\mathbf{z}}$). 이를 확인한다.
2. 처음 속도 $(x'_0, 0)$ 을 $0$, $0.5$, $1$, $2$, $3$ 으로 바꾸며 $\tau=0$~$20$ 을 4차 룽게–쿠타법(시간 간격 0.05)으로 적분하고 궤적을 그린다.
3. 각 경우 한 주기($2\pi$) 동안 $x$ 가 나아간 거리를 재어 표류 속도(무차원 값 1)와 비교하고, $y$ 의 범위를 해석값 $[\,\min(0,\,2(1-x'_0)),\ \max(0,\,2(1-x'_0))\,]$ 과 비교한다.
4. 같은 문제를 오일러법으로 풀어, 에너지 $\tfrac{1}{2}(x'^2+y'^2)-y$ (무차원)가 시간에 따라 어떻게 변하는지 두 방법을 비교한다.

| $x'_0$ | 한 주기 동안 $\Delta x$ | 해석값 $2\pi$ | $y$ 범위 | 고리가 생기는가? |
|---|---|---|---|---|
| 0 | | | | |
| 1 | | | | |
| 3 | | | | |

**생각해 보기**
1. 오일러법에서 에너지가 꾸준히 커지는 까닭을, 순수한 회전 운동 $x''=y'$, $y''=-x'$ 에 오일러법을 한 단계 적용했을 때 속력이 $\sqrt{1+h^2}$ 배가 된다는 사실로 설명해 보자.
2. 플라스마 시뮬레이션에서 널리 쓰는 보리스 방법은 자기장에 의한 회전을 정확한 회전으로 처리한다. 이것이 왜 장시간 계산에 유리한지 토의해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 양성자가 $\mathbf{v}=(2.0,\ 0,\ 1.0)\times10^5\ \mathrm{m/s}$ 로 $\mathbf{E}=(0,\ 0,\ 1.0\times10^4)\ \mathrm{V/m}$, $\mathbf{B}=(0,\ 0.50,\ 0)\ \mathrm{T}$ 인 영역을 지난다. 양성자가 받는 힘(성분과 크기)을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathbf{F}=(-8.0\times10^{-15},\ 0,\ 1.76\times10^{-14})\ \mathrm{N}$, 크기 $1.94\times10^{-14}\ \mathrm{N}$

$\mathbf{v}\times\mathbf{B}=(v_yB_z-v_zB_y,\ v_zB_x-v_xB_z,\ v_xB_y-v_yB_x)=(-5.0\times10^4,\ 0,\ 1.0\times10^5)\ \mathrm{V/m}$. 여기에 $\mathbf{E}$ 를 더하면 $(-5.0\times10^4,\ 0,\ 1.1\times10^5)$, $e$ 를 곱해 답을 얻는다. 자기력 부분 $e\mathbf{v}\times\mathbf{B}$ 는 $\mathbf{v}$ 에 수직($(-5)(2)+(10)(1)=0$)임을 확인할 수 있다.

</details>

**2.** 길이 $0.40\ \mathrm{m}$ 인 직선 도선 조각에 $3.0\ \mathrm{A}$ 가 흐른다. 이 조각의 수직 이등분선 위, 도선에서 $0.10\ \mathrm{m}$ 떨어진 점에서 이 조각이 만드는 자기장의 크기를 구하고, 무한 도선의 값과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $5.4\times10^{-6}\ \mathrm{T}$ (무한 도선 $6.0\times10^{-6}\ \mathrm{T}$ 의 0.89배)

$\sin\theta_2=-\sin\theta_1=0.20/\sqrt{0.20^2+0.10^2}=0.894$. $B=\dfrac{\mu_0I}{4\pi s}(2\times0.894)=10^{-7}\times\dfrac{3.0}{0.10}\times1.789=5.37\times10^{-6}\ \mathrm{T}$. 조각의 반길이가 거리의 2배일 뿐인데도 무한 도선 값의 89 %에 이른다.

</details>

**3.** 다음 두 벡터장 가운데 정자기장이 될 수 있는 것을 고르고, 그 장을 만드는 전류 밀도를 구하시오($c$ 는 상수). (가) $\mathbf{F}_1=c\,(x,\ y,\ -2z)$ (나) $\mathbf{F}_2=c\,(y,\ -x,\ z)$

<details>
<summary>정답 및 해설</summary>

**정답** (가). 전류 밀도는 0

$\nabla\cdot\mathbf{F}_1=c(1+1-2)=0$ 이므로 자기장이 될 수 있다. $\nabla\times\mathbf{F}_1=0$ 이므로 $\mathbf{J}=\nabla\times\mathbf{B}/\mu_0=0$, 즉 그 영역 밖의 전류가 만든 장이다. $\nabla\cdot\mathbf{F}_2=c\ne0$ 이므로 (나)는 자기장이 될 수 없다(자기 홀극이 고르게 퍼져 있어야 한다). 회전이 0이 아니라는 것만으로는 판단할 수 없다는 점에 주의한다.

</details>

**4.** 넓은 평면에 면전류 $K=100\ \mathrm{A/m}$ 가 흐른다. (1) 평면 근처의 자기장 크기를 구하시오. (2) 이런 평면 두 장을 나란히 놓고 서로 반대 방향으로 면전류를 흘리면 두 평면 사이와 바깥의 자기장은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $6.3\times10^{-5}\ \mathrm{T}$ (2) 사이 $1.3\times10^{-4}\ \mathrm{T}$, 바깥 0

(1) $\mu_0K/2=6.28\times10^{-5}\ \mathrm{T}$. (2) 사이에서는 두 평면의 장이 같은 방향으로 더해져 $\mu_0K=1.26\times10^{-4}\ \mathrm{T}$, 바깥에서는 반대 방향이라 상쇄된다. 반대 부호로 대전된 평행판 축전기의 전기장과 같은 구조로, 길게 펼친 솔레노이드의 단면 모형이기도 하다.

</details>

**5.** 반지름 $5.0\ \mathrm{cm}$ 인 원형 고리에 $2.0\ \mathrm{A}$ 가 흐른다. (1) 자기 쌍극자 모멘트를 구하시오. (2) 축 위 $z=0.50\ \mathrm{m}$ 에서 정확한 자기장과 쌍극자 근사값을 구하고 상대 오차를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $1.57\times10^{-2}\ \mathrm{A\cdot m^2}$ (2) 정확한 값 $2.48\times10^{-8}\ \mathrm{T}$, 근사값 $2.51\times10^{-8}\ \mathrm{T}$, 약 1.5 %

(1) $m=I\pi R^2=2.0\times\pi\times0.0025=0.0157\ \mathrm{A\cdot m^2}$.
(2) 정확: $\dfrac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}=2.476\times10^{-8}\ \mathrm{T}$. 쌍극자: $\dfrac{\mu_0m}{2\pi z^3}=2.513\times10^{-8}\ \mathrm{T}$. 비 $=(1+R^2/z^2)^{3/2}\approx1+\tfrac{3}{2}(R/z)^2=1.015$. 거리가 반지름의 10배이면 오차는 $(R/z)^2$ 정도인 약 1.5 %이다. (원형 고리는 대칭 때문에 사중극자 항이 0이고 다음 보정이 이 차수이다.)

</details>

### 응용

**6.** 반지름 $0.50\ \mathrm{m}$, 자기장 $1.5\ \mathrm{T}$ 인 사이클로트론으로 중수소핵(질량 $2.014\ \mathrm{u}$, 전하 $+e$)을 가속한다. (1) 가속 전압의 진동수, (2) 최대 운동 에너지(MeV)를 구하시오. (3) 이 에너지에서 상대론적 효과로 회전 진동수는 처음보다 몇 % 줄어드는가? ($1\ \mathrm{u}=1.661\times10^{-27}\ \mathrm{kg}$, 중수소핵의 정지 에너지 약 $1876\ \mathrm{MeV}$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $11.4\ \mathrm{MHz}$ (2) $13.5\ \mathrm{MeV}$ (3) 약 0.71 %

(1) $m=3.345\times10^{-27}\ \mathrm{kg}$, $f=eB/2\pi m=1.14\times10^7\ \mathrm{Hz}$.
(2) $K=\dfrac{(eBR)^2}{2m}=2.16\times10^{-12}\ \mathrm{J}=13.5\ \mathrm{MeV}$.
(3) $\gamma=1+13.5/1876=1.0072$, 진동수는 $1/\gamma$ 배이므로 0.71 % 줄어든다. 입자가 수백 바퀴 도는 동안 이 어긋남이 쌓여 가속 위상을 벗어나므로, 더 높은 에너지에는 자기장을 반지름에 따라 바꾸거나 진동수를 바꾸는 장치가 필요하다.

</details>

**7.** 평평한 음극과 양극이 $d=5.0\ \mathrm{mm}$ 떨어져 있고 전위차가 $1000\ \mathrm{V}$ 이다. 두 판에 나란한 균일한 자기장 $B$ 를 건다. 음극에서 정지 상태로 출발한 전자가 양극에 닿지 못하게 하는 최소 자기장(헐 차단 자기장)을 구하시오.

<!-- 그림 요청: 평행판 마그네트론 문항 그림. 아래 판 '음극(0 V)', 위 판 '양극(+1000 V)', 간격 d = 5.0 mm 치수선. 판 사이 전기장 E 는 아래로 향하는 화살표(양극에서 음극 쪽), 자기장 B 는 화면에서 나오는 방향 ⊙ 기호를 고르게 배치. 음극 표면의 한 점에 정지한 전자(•, '처음 속도 0')만 그리고 궤도는 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** 약 $0.021\ \mathrm{T}$

전자는 사이클로이드를 그리며 전기장 방향으로 최대 $2a=2mE/(eB^2)$ 까지 간다. $E=V/d$ 이므로 양극에 닿지 않으려면 $2mV/(edB^2)<d$, 즉

$$
\begin{aligned}B &> \frac{1}{d}\sqrt{\frac{2mV}{e}} \\ &= \frac{1}{0.0050}\sqrt{\frac{2(9.109\times10^{-31})(1000)}{1.602\times10^{-19}}} \\ &= 0.021\ \mathrm{T}\end{aligned}
$$

점검: 꼭대기에서 전자의 운동 에너지는 $eV$ 이고 속력은 $2v_d$ 이다. 이 조건과 같은 식이 나온다.

</details>

**8.** 벡터 퍼텐셜이 $\mathbf{A}=(0,\ 0,\ kx^2)$ ($k$ 는 상수)이다. (1) 자기장을, (2) 이 장을 만드는 전류 밀도를 구하시오. (3) 이 $\mathbf{A}$ 는 쿨롱 게이지인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathbf{B}=-2kx\,\hat{\mathbf{y}}$ (2) $\mathbf{J}=-(2k/\mu_0)\hat{\mathbf{z}}$ (3) 그렇다

(1) $\nabla\times\mathbf{A}=(\partial_yA_z,\ -\partial_xA_z,\ 0)=(0,\ -2kx,\ 0)$.
(2) $\nabla\times\mathbf{B}=(0,\ 0,\ \partial_xB_y)=(0,\ 0,\ -2k)=\mu_0\mathbf{J}$.
(3) $\nabla\cdot\mathbf{A}=\partial_z(kx^2)=0$. 점검: $\nabla^2\mathbf{A}=(0,0,2k)=-\mu_0\mathbf{J}$ 로 벡터 푸아송 방정식과 맞는다. 균일한 전류가 흐르는 두꺼운 판 속의 장이며, $\mathbf{A}$ 가 전류와 같은 축($z$)을 향한다.

</details>

**9.** 반지름 $R=5.0\ \mathrm{cm}$, 감은 수 100인 두 코일을 같은 축 위 $z=\pm R/2$ 에 놓고 **반대 방향**으로 $2.0\ \mathrm{A}$ 를 흘린다. (1) 가운데의 자기장을 쓰고, (2) 가운데에서 축 방향 기울기 $dB_z/dz$ 가 $\dfrac{48\sqrt{5}}{125}\dfrac{\mu_0NI}{R^2}$ 임을 보인 뒤 값을 계산하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 0 (2) $0.086\ \mathrm{T/m}$ (약 $0.86\ \mathrm{mT/cm}$)

<!-- 그림 요청: 반헬름홀츠 코일 풀이 그림. 축 위 B_z(z) 그래프: 가로축 z/R (−1 ~ 1), 세로축 B_z/(μ₀NI/R) (−0.6 ~ 0.6). 두 코일(z = ±0.5R, 반대 방향 전류)의 B_z = (μ₀NI/2)[R²/(R² + (z − R/2)²)^{3/2} − R²/(R² + (z + R/2)²)^{3/2}] 곡선, 원점에서 기울기 0.8587 인 접선(점선). 위쪽에 두 코일의 옆모습과 반대 방향 전류 화살표. -->

(1) 두 코일의 장이 크기는 같고 방향이 반대라 상쇄된다.
(2) 위 코일(전류 $+$)과 아래 코일(전류 $-$)의 축 위 장의 합 $B_z(z)=\frac{\mu_0NIR^2}{2}\{[R^2+(z-\tfrac{R}{2})^2]^{-3/2}-[R^2+(z+\tfrac{R}{2})^2]^{-3/2}\}$ 을 미분한다. $\frac{d}{dz}[R^2+(z-c)^2]^{-3/2}=-3(z-c)[R^2+(z-c)^2]^{-5/2}$ 이고 $z=0$ 에서 $[R^2+R^2/4]^{-5/2}=(4/5)^{5/2}R^{-5}$ 이므로

$$
\begin{aligned}\frac{dB_z}{dz}\Big|_0 &= \frac{\mu_0NIR^2}{2}\cdot2\cdot\frac{3R}{2}\left(\frac{4}{5}\right)^{5/2}R^{-5} \\ &= \frac{48\sqrt{5}}{125}\frac{\mu_0NI}{R^2}\end{aligned}
$$

($\tfrac{3}{2}(4/5)^{5/2}=\tfrac{3}{2}\cdot\tfrac{32}{25\sqrt{5}}=\tfrac{48}{25\sqrt{5}}=\tfrac{48\sqrt{5}}{125}$). 값: $0.8587\times\dfrac{4\pi\times10^{-7}\times100\times2.0}{0.050^2}=0.086\ \mathrm{T/m}$. 원자 포획 장치에서 흔히 쓰는 크기이다. (기울기가 가장 일정한 간격은 $d=\sqrt{3}R$ 이다.)

</details>

### 융합·서술형

**10. [지구과학 연계]** 예제 11의 지구 쌍극자 모형으로 (1) 자기 위도 $\lambda$ 에서 복각 $I$ 가 $\tan I=2\tan\lambda$ 를 따름을 보이고, (2) 고지자기학에서 오래된 암석에 기록된 복각으로 그 암석이 생성될 때의 위도를 추정하는 원리를 서술하시오. (3) 어떤 화산암의 잔류 자기화 복각이 $30^\circ$ 였다면 생성 당시의 자기 위도는?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) 서술 (3) 약 $16^\circ$

(1) 쌍극자 장의 지표 성분은 $B_r=\frac{\mu_0m}{4\pi R^3}2\cos\theta$ (연직), $B_\theta=\frac{\mu_0m}{4\pi R^3}\sin\theta$ (수평)이다. 복각은 수평면과 이루는 각이므로 $\tan I=\lvert B_r/B_\theta\rvert=2\cot\theta=2\tan\lambda$.
(2) **예시 답안** 용암이 식으며 퀴리 온도 아래로 내려갈 때 자성 광물이 그때의 지구 자기장 방향으로 자기화되어 굳는다. 자기장이 평균적으로 자전축에 나란한 쌍극자라고 보면 복각이 위도만의 함수이므로, 측정한 복각에서 $\tan\lambda=\tfrac{1}{2}\tan I$ 로 생성 당시 위도를 얻는다. 여러 시대의 암석을 비교하면 대륙이 이동한 경로를 재구성할 수 있다.
(3) $\tan\lambda=\tfrac{1}{2}\tan30^\circ=0.289$, $\lambda=16.1^\circ$.

**채점 포인트** ① 연직·수평 성분을 쌍극자 장에서 바르게 씀 ② 잔류 자기화가 생성 당시 장을 기록한다는 점 ③ 쌍극자·자전축 정렬 가정의 명시 ④ 계산

</details>

**11. [플라스마·핵융합 연계]** 자기장이 $\hat{\mathbf{z}}$ 방향인 플라스마에 (가) $\hat{\mathbf{x}}$ 방향의 전기장, (나) $-\hat{\mathbf{x}}$ 방향의 중력이 각각 작용할 때 이온과 전자의 표류를 비교하고, 어느 경우에 전하 분리가 일어나 플라스마의 안정성에 문제가 생길 수 있는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (가)는 둘 다 같은 방향, (나)는 반대 방향으로 표류하여 전하가 분리된다.

**예시 답안** (가) $\mathbf{v}_d=\mathbf{E}\times\mathbf{B}/B^2=(E/B)(\hat{\mathbf{x}}\times\hat{\mathbf{z}})=-(E/B)\hat{\mathbf{y}}$ 로 이온과 전자 모두 $-y$ 방향으로 같은 속력으로 표류한다. 플라스마 전체가 함께 움직이므로 전류도 전하 분리도 없다. (나) $\mathbf{v}=m\mathbf{g}\times\mathbf{B}/(qB^2)$ 이고 $\mathbf{g}=-g\hat{\mathbf{x}}$ 이므로 $\mathbf{v}=(mg/qB)\hat{\mathbf{y}}$ 이다. 이온은 $+y$, 전자는 $-y$ 로 표류하고 크기도 질량에 비례해 이온 쪽이 훨씬 크다. 그 결과 플라스마 경계의 한쪽에 양전하, 다른 쪽에 음전하가 쌓여 $y$ 방향 전기장이 생기고, 이 전기장이 다시 만드는 $\mathbf{E}\times\mathbf{B}$ 표류가 경계의 물결을 키울 수 있다(무거운 유체가 가벼운 유체 위에 얹힌 것과 비슷한 불안정성). 핵융합 장치에서 장선의 휨이 주는 곡률 표류도 같은 구조여서 장선을 비틀어 표류를 평균해 없애는 설계를 쓴다.

**채점 포인트** ① (가)에서 $q$ 가 약분됨을 지적 ② (나)에서 부호에 따라 방향이 갈리고 크기가 질량에 비례함 ③ 전하 분리 → 전기장 → 2차 표류의 연쇄를 설명

</details>

**12. [양자역학 연계]** 반지름 $1.0\ \mathrm{cm}$ 인 긴 솔레노이드 속 자기장이 $0.10\ \mathrm{T}$ 이다. (1) 솔레노이드를 감는 반지름 $5.0\ \mathrm{cm}$ 인 원 위에서 $\oint\mathbf{A}\cdot d\mathbf{l}$ 을 구하시오. (2) 원 위의 $\mathbf{B}$ 는 0인데 이 선적분이 0이 아닌 것이 모순이 아닌 까닭을 스토크스 정리로 서술하시오. (3) 게이지를 바꾸어 이 선적분을 0으로 만들 수 있는지 판단하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $3.1\times10^{-5}\ \mathrm{Wb}$ (2) 서술 (3) 없다

(1) $\pi(0.010)^2(0.10)=3.14\times10^{-5}\ \mathrm{Wb}$.
(2) **예시 답안** 스토크스 정리에서 선적분과 같은 것은 원 위의 $\mathbf{B}$ 가 아니라 원이 둘러싼 **면 전체**를 지나는 $\mathbf{B}$ 의 선속이다. 그 면은 솔레노이드 내부를 지나므로 선속이 0이 아니다. 원 위에서 국소적으로 $\nabla\times\mathbf{A}=0$ 인 것과 선적분이 0이 아닌 것은 함께 성립할 수 있다.
(3) 게이지 변환은 $\oint\nabla\lambda\cdot d\mathbf{l}$ 을 더하는데, $\lambda$ 가 연속인 단일값 함수이면 이 값은 0이다. 따라서 닫힌 고리의 선적분은 게이지 불변이며 0으로 만들 수 없다.

**채점 포인트** ① 선속 계산 ② 스토크스 정리의 면이 내부를 지난다는 점 ③ 닫힌 고리 선적분의 게이지 불변성

</details>

### 실력 다지기

**13.** 동축 케이블의 속 도선은 반지름 $a=1.0\ \mathrm{mm}$, 겉 도체는 안쪽 반지름 $b=4.0\ \mathrm{mm}$, 바깥 반지름 $c=5.0\ \mathrm{mm}$ 의 원통 껍질이다. 속 도선에는 $I=10\ \mathrm{A}$ 가 한쪽으로, 겉 도체에는 같은 전류가 반대쪽으로 고르게 흐른다. (1) 네 영역의 $B(s)$ 식을 쓰고, (2) $s=0.50$, $2.0$, $4.5$, $6.0\ \mathrm{mm}$ 에서 값을 구하시오.

<!-- 그림 요청: 동축 케이블 단면 문항 그림. 중심의 속 도선(반지름 a = 1.0 mm, 전류 ⊙ 표시), 그 바깥 빈 공간, 겉 도체 원통 껍질(안쪽 반지름 b = 4.0 mm, 바깥 반지름 c = 5.0 mm, 전류 ⊗ 표시, 회색 띠). 세 반지름을 치수선으로 표시하고 축척을 맞춘다. 장선이나 B 값은 그리지 않는다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (2) $1.0\ \mathrm{mT}$, $1.0\ \mathrm{mT}$, $0.23\ \mathrm{mT}$, 0

(1) 앙페르 고리(반지름 $s$)가 둘러싼 전류로 $B=\mu_0I_\text{둘러쌈}/2\pi s$:
$s<a$: $I s^2/a^2$ → $B=\mu_0Is/2\pi a^2$. $a<s<b$: $I$ → $\mu_0I/2\pi s$. $b<s<c$: $I\left(1-\dfrac{s^2-b^2}{c^2-b^2}\right)$. $s>c$: 0 → $B=0$.
(2) $s=0.50\ \mathrm{mm}$: $2\times10^{-7}\times10\times0.0005/10^{-6}=1.0\ \mathrm{mT}$. $s=2.0\ \mathrm{mm}$: $1.0\ \mathrm{mT}$. $s=4.5\ \mathrm{mm}$: $I_\text{둘러쌈}=10(1-4.25/9)=5.28\ \mathrm{A}$, $B=0.23\ \mathrm{mT}$. $s=6.0\ \mathrm{mm}$: 0.
케이블 바깥에 장이 새지 않아 주변 회로와 간섭하지 않는 것이 동축 케이블의 장점이다.

</details>

**14.** 원형 코일 하나의 축을 따라 자기장을 재어 다음 모의 자료를 얻었다(배경 자기장은 뺐다).

| $z$ (cm) | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| $B$ (μT) | 315 | 224 | 112 | 53.4 | 28.2 |

(1) 코일의 반지름 $R$ 을 추정하시오. (2) 감은 수와 전류의 곱 $NI$ 를 구하시오. (3) $z=20\ \mathrm{cm}$ 자료로 (1)의 결과를 점검하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 10 cm (2) 약 50 A (3) 일치

(1) 축 위 장은 $B(z)/B(0)=(1+z^2/R^2)^{-3/2}$ 이다. $z=R$ 이면 이 비가 $2^{-3/2}=0.354$ 이다. 자료에서 $112/315=0.356$ 이므로 $R\approx10\ \mathrm{cm}$.
(2) $B(0)=\mu_0NI/2R$ 에서 $NI=2RB(0)/\mu_0=2(0.10)(315\times10^{-6})/(4\pi\times10^{-7})=50\ \mathrm{A}$.
(3) $z=2R$ 의 예측 비는 $5^{-3/2}=0.0894$ 이고 자료는 $28.2/315=0.0895$ 로 맞는다. ($z=5\ \mathrm{cm}$: 예측 $0.716$, 자료 $0.711$ 로 측정 오차 수준에서 맞는다.)

</details>

**15.** 반지름 $R$ 인 얇은 원판이 면전하 밀도 $\sigma$ 로 고르게 대전되어 축을 중심으로 각속도 $\omega$ 로 돈다(예제 3 (2)). (1) 원판 중심의 자기장, (2) 자기 쌍극자 모멘트를 구하시오. (3) $R=10\ \mathrm{cm}$, $\sigma=1.0\times10^{-5}\ \mathrm{C/m^2}$, 초당 50 회전일 때 (1)의 값을 계산하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mu_0\sigma\omega R/2$ (2) $\pi\sigma\omega R^4/4$ (3) $2.0\times10^{-10}\ \mathrm{T}$

(1) 반지름 $s$, 폭 $ds$ 인 고리의 전류는 $dI=K\,ds=\sigma\omega s\,ds$ 이고 중심에 $\mu_0dI/2s$ 를 만든다. $B=\int_0^R\dfrac{\mu_0\sigma\omega s\,ds}{2s}=\dfrac{\mu_0\sigma\omega R}{2}$.
(2) $m=\int\pi s^2\,dI=\pi\sigma\omega\int_0^Rs^3ds=\dfrac{\pi\sigma\omega R^4}{4}$.
(3) $\omega=314\ \mathrm{s^{-1}}$: $B=\tfrac{1}{2}(4\pi\times10^{-7})(1.0\times10^{-5})(314)(0.10)=1.97\times10^{-10}\ \mathrm{T}$. 예제 12와 마찬가지로 매우 작다.

</details>

**16.** $xy$ 평면을 경계로 $z>0$ 에서는 $\mathbf{B}=B_0\hat{\mathbf{x}}$, $z<0$ 에서는 $\mathbf{B}=0$ 이다. (1) 경계면의 면전류 밀도 $\mathbf{K}$ 를 구하시오. (2) 이 상황을 만드는 실제 전류 배치의 예를 드시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathbf{K}=(B_0/\mu_0)\hat{\mathbf{y}}$ (2) 서술

(1) $\mathbf{B}_\text{위}-\mathbf{B}_\text{아래}=B_0\hat{\mathbf{x}}=\mu_0\mathbf{K}\times\hat{\mathbf{z}}$. $\mathbf{K}$ 는 면에 나란하므로 $\mathbf{K}=K_x\hat{\mathbf{x}}+K_y\hat{\mathbf{y}}$ 로 놓으면 $\mathbf{K}\times\hat{\mathbf{z}}=-K_x\hat{\mathbf{y}}+K_y\hat{\mathbf{x}}$. 따라서 $K_y=B_0/\mu_0$, $K_x=0$.
(2) **예시 답안** 위쪽 $z=h$ 에 반대 방향 면전류 $-\mathbf{K}$ 가 흐르는 두 번째 평면을 두면, 두 평면 사이에는 $\mu_0K\hat{\mathbf{x}}$ 가 생기고 아래쪽 바깥은 0이 된다(기본 문제 4). 또는 아주 넓고 납작한 솔레노이드의 아래 면 근처를 생각해도 된다. 점검: $\mathbf{K}$ 를 $\hat{\mathbf{y}}$ 로 흘리면 비오–사바르 법칙상 평면 위쪽에 $+\hat{\mathbf{x}}$, 아래쪽에 $-\hat{\mathbf{x}}$ 장이 생기므로, 아래쪽을 0으로 만들려면 아래쪽에 $+\tfrac{\mu_0}{2}K\hat{\mathbf{x}}$ 를 보태는 다른 원천이 필요하다.

</details>

### 도전

**17. [실험 설계·오류 찾기]** 한 학생이 길이 $10.0\ \mathrm{cm}$, 반지름 $3.00\ \mathrm{cm}$ 인 원통에 200번 감은 코일에 $1.00\ \mathrm{A}$ 를 흘리고 가운데 축 위에서 $2.15\ \mathrm{mT}$ 를 측정했다. 학생은 "이론값 $\mu_0nI$ 보다 14 % 작으므로 측정기가 고장 났다"고 결론지었다. (1) 학생의 결론을 평가하시오. (2) 가운데의 장이 $\mu_0nI$ 와 1 % 안에서 같으려면 길이/반지름 비가 얼마 이상이어야 하는가? (3) 측정기 자체의 보정 여부를 확인하는 실험을 하나 설계하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 측정은 옳다. 이론값을 잘못 골랐다. (2) $L/R\ge14.0$ (3) 서술

(1) $\mu_0nI=4\pi\times10^{-7}\times2000\times1.00=2.51\ \mathrm{mT}$. 그러나 이 코일은 길이가 반지름의 3.3배밖에 안 된다. 유한한 솔레노이드의 가운데 값은 $\mu_0nI\cdot\dfrac{L/2}{\sqrt{R^2+L^2/4}}=2.51\times\dfrac{0.0500}{0.0583}=2.16\ \mathrm{mT}$ 로 측정값과 0.3 % 안에서 맞는다.
(2) $\dfrac{L/2}{\sqrt{R^2+L^2/4}}\ge0.99$ 를 풀면 $\dfrac{L^2}{4}(1-0.99^2)\ge0.99^2R^2$, $L\ge2R\sqrt{0.9801/0.0199}=14.0R$.
(3) **예시 답안** 장을 정확히 계산할 수 있는 헬름홀츠 코일(반지름과 감은 수를 실측)에 여러 전류를 흘려 가운데 장을 재고, 측정값–계산값 그래프의 기울기가 1인지, 절편이 0인지 본다. 기울기는 측정기의 배율 오차를, 절편은 배경 장이나 영점 오차를 알려 준다. 측정 소자를 축 위에서 약간씩 옮겨도 값이 거의 변하지 않는 헬름홀츠 배치의 특성 덕분에 위치 오차의 영향이 작다.

**채점 포인트** ① 유한 길이 보정으로 측정값을 설명 ② 1 % 조건의 부등식 풀이 ③ 기준 장치와 기울기·절편 분석을 포함한 보정 설계

</details>

**18. [유도와 적용]** (1) 자기 쌍극자 $\mathbf{m}=m\hat{\mathbf{z}}$ 의 장선이 $r=r_0\sin^2\theta$ 를 따름을 ⑧의 $B_r$, $B_\theta$ 에서 유도하시오. (2) 오로라가 자주 나타나는 자기 위도 $67^\circ$ 의 지표에서 출발한 장선은 자기 적도면에서 지구 중심으로부터 지구 반지름의 몇 배 거리를 지나는가? (3) 그 장선을 따라 감기는 전자가 적도면 근처보다 극 근처에서 회전 반지름이 작아지는 까닭을 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 유도 (2) 약 6.6배 (3) 서술

<!-- 그림 요청: 지구 쌍극자 장선 단면 풀이 그림. 반지름 1 인 원(지구), 자기 위도 67° 인 지표점에서 출발하는 장선 r = 6.55 sin²θ (θ 는 북극에서 잰 여각)를 북반구·남반구 대칭으로 그리고, 적도면 교차점 r = 6.55 R_E 에 점과 수치. 비교용으로 위도 45°(r₀ = 2.0 R_E) 장선을 점선으로. -->

(1) 장선 위에서 $d\mathbf{l}\parallel\mathbf{B}$ 이므로 $\dfrac{dr}{B_r}=\dfrac{r\,d\theta}{B_\theta}$, 즉 $\dfrac{dr}{r}=\dfrac{2\cos\theta}{\sin\theta}d\theta$. 적분하면 $\ln r=2\ln\sin\theta+\text{상수}$, $r=r_0\sin^2\theta$ ($r_0$ 은 적도면 $\theta=90^\circ$ 에서의 거리).
(2) 지표 $r=R_\text{E}$, $\theta=90^\circ-67^\circ=23^\circ$: $r_0=R_\text{E}/\sin^223^\circ=R_\text{E}/\cos^267^\circ=6.55R_\text{E}$.
(3) 쌍극자 장의 세기는 장선을 따라 $r^{-3}\sqrt{1+3\cos^2\theta}$ 로 극 쪽이 훨씬 세다. 회전 반지름 $mv_\perp/eB$ 는 $B$ 에 반비례하므로 작아진다. 더 나아가 회전의 자기 모멘트가 보존되면 $v_\perp$ 가 커지고 $v_\parallel$ 이 줄어 극 근처에서 되튕겨 나오는 자기 거울이 된다(STEP 5). 되튕기는 높이보다 낮은 곳까지 내려온 입자가 대기와 충돌해 오로라를 만든다.

**채점 포인트** ① 장선 미분방정식의 바른 설정 ② 적분과 적분 상수의 뜻 ③ 위도–여각 변환과 계산 ④ 장의 세기 증가와 회전 반지름의 관계

</details>

**19. [처음 보는 상황]** $\mathbf{B}=0.10\ \mathrm{T}\ \hat{\mathbf{z}}$, $\mathbf{E}=1.0\times10^3\ \mathrm{V/m}\ \hat{\mathbf{y}}$ 인 영역의 원점에서 양성자를 $\mathbf{v}_0=v_0\hat{\mathbf{x}}$ 로 쏜다. (1) $v_0=0$ 과 $v_0=3.0\times10^4\ \mathrm{m/s}$ 일 때 각각 궤도가 차지하는 $y$ 의 범위를 구하시오. (2) 궤도에 고리(입자가 $-x$ 방향으로 움직이는 구간)가 생기는 $v_0$ 의 조건을 구하시오. (3) $v_0=2v_d$ 의 궤도는 $v_0=0$ 의 궤도와 어떤 관계인가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0\le y\le2.1\ \mathrm{mm}$ / $-4.2\ \mathrm{mm}\le y\le0$ (2) $v_0>2v_d$ 또는 $v_0<0$ (3) 같은 사이클로이드를 $x$ 로 $\pi a$, $y$ 로 $-2a$ ($a=v_d/\omega_c$) 만큼 평행 이동한 것(꼭대기에서 출발)

$v_d=E/B=1.0\times10^4\ \mathrm{m/s}$, $\omega_c=eB/m_p=9.58\times10^6\ \mathrm{s^{-1}}$. 표류틀에서 처음 속도는 $(v_0-v_d)\hat{\mathbf{x}}$ 이고, 양전하는 시계 방향으로 돌므로 일반해는

$$
\begin{aligned}
x &= v_dt+\frac{v_0-v_d}{\omega_c}\sin\omega_ct \\
y &= \frac{v_0-v_d}{\omega_c}\left(\cos\omega_ct-1\right)
\end{aligned}
$$

(1) $v_0=0$: $y=\frac{v_d}{\omega_c}(1-\cos\omega_ct)$, 범위 $0\sim2v_d/\omega_c=2.09\ \mathrm{mm}$. $v_0=3v_d$: $y=\frac{2v_d}{\omega_c}(\cos\omega_ct-1)$, 범위 $-4.18\ \mathrm{mm}\sim0$.
(2) $\dot{x}=v_d+(v_0-v_d)\cos\omega_ct$ 의 최솟값 $v_d-\lvert v_0-v_d\rvert$ 가 음수이면 고리가 생긴다: $\lvert v_0-v_d\rvert>v_d$, 즉 $v_0>2v_d$ 또는 $v_0<0$. 최솟값이 정확히 0인 $v_0=0$, $2v_d$ 에서는 고리 대신 뾰족점이 생긴다.
(3) $v_0=2v_d$ 이면 $x=v_dt+a\sin\omega_ct$, $y=-a(1-\cos\omega_ct)$ ($a=v_d/\omega_c$)이다. $\omega_ct=\theta+\pi$ 로 놓으면 $x=a(\theta-\sin\theta)+\pi a$, $y=a(1-\cos\theta)-2a$ 가 되어, $v_0=0$ 의 사이클로이드를 $x$ 로 $\pi a$, $y$ 로 $-2a$ 만큼 옮긴 것과 같다. 즉 입자는 같은 사이클로이드의 **꼭대기**(속력 $2v_d$)에서 출발한 것이다. 처음에는 자기력 $ev_0B=2eE$ 가 전기력보다 커서 $-y$ 쪽으로 휘고, $y=-2a$ 의 뾰족점에서 순간적으로 멈춘다. 에너지 점검: $y=-2a$ 에서 전기 퍼텐셜 에너지가 $2eEa=\tfrac{1}{2}m_p(2v_d)^2$ 만큼 높아 운동 에너지가 정확히 0이 된다. 궤도의 모양은 같고 출발점만 다르다($v_0=0$ 은 뾰족점에서, $v_0=2v_d$ 는 꼭대기에서 출발한다).

**채점 포인트** ① 표류틀 변환으로 일반해를 세움 ② 회전 방향과 부호를 바르게 처리 ③ 고리 조건을 $\dot{x}$ 의 부호로 판정 ④ 평행 이동 관계를 시간 원점 이동으로 보이고 에너지로 점검

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **로런츠 힘** $\mathbf{F}=q(\mathbf{E}+\mathbf{v}\times\mathbf{B})$. 자기력은 일을 하지 않으며, 균일한 자기장 속 입자는 진동수 $\omega_c=qB/m$ (상대론적이면 $qB/\gamma m$), 반지름 $mv_\perp/\lvert q\rvert B$ 의 나선 운동을 한다.
- 교차한 장에서는 모든 입자가 $\mathbf{v}_d=\mathbf{E}\times\mathbf{B}/B^2$ 로 표류하며, 정지에서 출발한 입자는 바퀴 반지름 $mE/qB^2$ 의 **사이클로이드**를 그린다.
- 전류는 $I$, $\mathbf{K}$, $\mathbf{J}$ 로 나타내며, 전하 보존은 **연속 방정식** $\nabla\cdot\mathbf{J}=-\partial\rho/\partial t$ 이다. 정자기학은 $\nabla\cdot\mathbf{J}=0$ 인 정상 전류를 다룬다.
- **비오–사바르 법칙**으로 유한 도선 $\frac{\mu_0I}{4\pi s}(\sin\theta_2-\sin\theta_1)$, 유한 솔레노이드, 헬름홀츠 코일($d=R$, $B_0=(4/5)^{3/2}\mu_0NI/R$)의 장을 구한다.
- 비오–사바르 법칙을 미분하면 $\nabla\cdot\mathbf{B}=0$ (자기 홀극 없음)과 $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ (앙페르 법칙)가 나온다. 적분형 $\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0I_\text{둘러쌈}$ 은 대칭이 있을 때 장을 구하는 도구이다.
- **벡터 퍼텐셜** $\mathbf{B}=\nabla\times\mathbf{A}$ 는 게이지 변환 $\mathbf{A}\to\mathbf{A}+\nabla\lambda$ 의 자유가 있고, 쿨롱 게이지에서 $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$, $\mathbf{A}=\frac{\mu_0}{4\pi}\int\mathbf{J}/\lvert\mathbf{r}-\mathbf{r}'\rvert\,d\tau'$ 이다. $\oint\mathbf{A}\cdot d\mathbf{l}=\Phi_B$ 는 게이지 불변이다.
- **경계 조건** $\mathbf{B}_\text{위}-\mathbf{B}_\text{아래}=\mu_0\mathbf{K}\times\hat{\mathbf{n}}$: 수직 성분은 연속, 나란한 성분이 면전류만큼 뛴다. $\mathbf{A}$ 는 연속이다.
- $\mathbf{A}$ 의 **다중극 전개**에서 홀극 항은 늘 0이고 쌍극자 항 $\frac{\mu_0}{4\pi}\frac{\mathbf{m}\times\hat{\mathbf{r}}}{r^2}$ 이 앞선다. $\mathbf{m}=I\mathbf{a}=\frac{1}{2}\int\mathbf{r}'\times\mathbf{J}\,d\tau'$ 은 원점과 무관하다.
- 쌍극자 장 $\frac{\mu_0}{4\pi r^3}[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{m}]$ 은 바깥에서 전기 쌍극자 장과 같은 꼴이며, 지구·원자·도는 대전체의 장을 기술한다. 도는 전하의 $m/L=q/2m$ 이다.
- 정자기학은 정전기학과 발산·회전의 역할을 맞바꾼 구조이며, 자기 효과는 전기 효과의 $v^2/c^2$ 크기이다.

| 주요 식 | 쓰임 |
|---|---|
| $\omega_c=qB/m$, $r_c=mv_\perp/\lvert q\rvert B$ | 사이클로트론 운동 |
| $\mathbf{v}_d=\mathbf{E}\times\mathbf{B}/B^2$, $a=mE/qB^2$ | 교차장 표류와 사이클로이드 |
| $\nabla\cdot\mathbf{J}=-\partial\rho/\partial t$ | 연속 방정식 |
| $\mathbf{B}=\frac{\mu_0}{4\pi}\int\frac{I\,d\mathbf{l}'\times(\mathbf{r}-\mathbf{r}')}{\lvert\mathbf{r}-\mathbf{r}'\rvert^3}$ | 비오–사바르 법칙 |
| $\nabla\cdot\mathbf{B}=0$, $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$ | 정자기학의 기본 방정식 |
| $\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0I_\text{둘러쌈}$ | 앙페르 법칙(적분형) |
| $\nabla^2\mathbf{A}=-\mu_0\mathbf{J}$, $\mathbf{A}=\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}}{\lvert\mathbf{r}-\mathbf{r}'\rvert}d\tau'$ | 벡터 퍼텐셜(쿨롱 게이지) |
| $\mathbf{B}_\text{위}-\mathbf{B}_\text{아래}=\mu_0\mathbf{K}\times\hat{\mathbf{n}}$ | 경계 조건 |
| $\mathbf{A}_\text{쌍극자}=\frac{\mu_0}{4\pi}\frac{\mathbf{m}\times\hat{\mathbf{r}}}{r^2}$, $\mathbf{B}_\text{쌍극자}=\frac{\mu_0}{4\pi r^3}[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}}-\mathbf{m}]$ | 자기 쌍극자 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 로런츠 힘(Lorentz force) | 전하가 전기장과 자기장에서 받는 힘 $q(\mathbf{E}+\mathbf{v}\times\mathbf{B})$ |
| 사이클로트론 진동수(cyclotron frequency) | 균일한 자기장 속 하전 입자의 회전 각진동수 $qB/m$ |
| $\mathbf{E}\times\mathbf{B}$ 표류(drift) | 교차한 전기장·자기장 속에서 전하와 질량에 무관하게 생기는 평균 이동 $\mathbf{E}\times\mathbf{B}/B^2$ |
| 사이클로이드(cycloid) | 굴러가는 바퀴 테두리의 한 점이 그리는 곡선. 교차장 속 정지 출발 입자의 궤도 |
| 면전류 밀도(surface current density) | 단위 폭당 흐르는 전류 $\mathbf{K}=\sigma\mathbf{v}$ |
| 연속 방정식(continuity equation) | 국소 전하 보존 $\nabla\cdot\mathbf{J}+\partial\rho/\partial t=0$ |
| 정상 전류(steady current) | 전하 밀도가 시간에 따라 변하지 않는 흐름, $\nabla\cdot\mathbf{J}=0$ |
| 비오–사바르 법칙(Biot–Savart law) | 정상 전류 요소가 만드는 자기장을 주는 적분 법칙 |
| 헬름홀츠 코일(Helmholtz coil) | 반지름만큼 떨어뜨린 두 코일로 가운데에 균일한 장을 만드는 배치 |
| 앙페르 법칙(Ampère's law) | $\nabla\times\mathbf{B}=\mu_0\mathbf{J}$, 적분형 $\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0I_\text{둘러쌈}$ |
| 벡터 퍼텐셜(vector potential) | 회전이 자기장이 되는 벡터장 $\mathbf{A}$ |
| 게이지 변환(gauge transformation) | 장을 바꾸지 않는 퍼텐셜의 변환 $\mathbf{A}\to\mathbf{A}+\nabla\lambda$ |
| 쿨롱 게이지(Coulomb gauge) | $\nabla\cdot\mathbf{A}=0$ 으로 고른 게이지 |
| 자기 쌍극자 모멘트(magnetic dipole moment) | 전류와 벡터 넓이의 곱 $\mathbf{m}=I\mathbf{a}$, 쌍극자 장의 세기를 정하는 양 |
| 다중극 전개(multipole expansion) | 먼 곳의 퍼텐셜을 $1/r$ 의 거듭제곱으로 전개한 것. 자기에서는 홀극 항이 없다 |

### 다음 단원으로

이 단원에서는 진공 속 전류가 만드는 자기장을 다뤘고, 그 끝에서 원자 속 전자의 궤도 운동이 자기 쌍극자라는 것을 보았다(예제 13). 물질은 이런 원자 쌍극자를 엄청나게 많이 품고 있다. 바깥 자기장이 걸리면 그 쌍극자들이 토크와 힘을 받아 정렬하거나 반대로 유도되고, 그 결과 물질 전체가 **자기화**되어 스스로 자기장을 만든다. 다음 단원 「물질 속의 자기장」에서는 쌍극자가 받는 토크와 힘에서 시작해 반자성·상자성·강자성의 기원, 자기화 $\mathbf{M}$ 과 속박 전류, 보조장 $\mathbf{H}$ 와 물질 속의 앙페르 법칙을 세운다. 「물질 속의 전기장」에서 편극 $\mathbf{P}$ 와 전기 변위 $\mathbf{D}$ 를 세웠던 과정이 이 단원의 대응표를 따라 자기 쪽에서 한 번 더 되풀이될 것이다.
