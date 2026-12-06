# 수학 도구 10. 복소 함수와 적분 변환 — 극 하나가 적분을 정하고, 충격 하나가 응답을 정한다
<!-- prev: umath-6, umath-8, umath-9 -->
<!-- next: cmech-2, emag-2, qmech-12 -->

> [!NOTE]
> **이 단원의 범위**
> - 복소 함수와 해석성: 코시–리만 조건, 조화 함수, 2차원 퍼텐셜 문제
> - 복소 적분, 코시 정리와 코시 적분 공식
> - 테일러·로랑 급수와 특이점의 분류
> - 유수 정리와 실적분 계산: 삼각 함수 적분, 무한 구간 적분, 조르당 보조정리
> - 라플라스 변환과 미분방정식 풀이: 전달 함수, 회로와 감쇠 진동, 합성곱
> - 그린 함수: 감쇠 진동자, 푸아송 방정식, 파동 방정식의 지연 해
> - 감마 함수와 베셀 함수(원통 문제), 안장점 근사 맛보기

**학습 목표**

1. 코시–리만 조건으로 복소 함수의 해석성을 판정하고, 해석 함수의 실수부·허수부가 조화 함수라는 사실을 2차원 정전기·흐름 문제에 쓸 수 있다.
2. 코시 정리와 코시 적분 공식으로 닫힌 경로의 복소 적분을 계산하고, 경로를 변형해도 적분이 같은 까닭을 설명할 수 있다.
3. 로랑 급수로 특이점을 분류하고 유수를 구하며, 유수 정리로 삼각 함수 적분과 무한 구간 적분(조르당 보조정리 포함)을 계산할 수 있다.
4. 라플라스 변환으로 초기값 문제를 대수 문제로 바꾸어 풀고, 전달 함수의 극으로 회로와 감쇠 진동의 응답을 읽을 수 있다.
5. 합성곱과 그린 함수의 뜻을 설명하고, 감쇠 진동자·푸아송 방정식·파동 방정식의 그린 함수를 유도해 인과율과 지연을 해석할 수 있다.
6. 감마 함수와 베셀 함수의 정의와 대표 성질을 알고, 원통 대칭 문제의 고유 진동수와 감쇠 시간을 계산할 수 있다.
7. 안장점(라플라스) 근사의 생각으로 스털링 공식과 베셀 함수의 점근 꼴을 어림할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 오일러 공식, 푸리에 변환과 합성곱, 델타 함수, 강제 진동, 선적분과 경로 독립 |
| STEP 2. 기초 다지기 | 극형식과 편각, 평면의 선적분과 그린 정리, 부분 분수와 등비급수, 푸리에 변환의 약속과 계단 함수 |
| STEP 3. 핵심 개념 | 해석성 → 코시 정리 → 로랑 급수 → 유수 정리와 실적분 → 라플라스 변환 → 합성곱 → 그린 함수 Ⅰ(진동자) → 그린 함수 Ⅱ(푸아송·파동) → 감마·베셀 → 안장점 근사 |
| STEP 4. 오개념 바로잡기 | "$\lvert z\rvert^2$은 매끄러우니 해석적이다", "극이 경로 위에 있어도 유수 정리를 그냥 쓴다" 같은 착각 |
| STEP 5. 더 깊은 수학 | 등각 사상, 분산 관계와 복소 에너지의 극(공명) |
| STEP 6. 이 도구가 쓰이는 전공 단원 | 진동, 전위를 구하는 방법, 퍼텐셜과 복사, 산란 이론 |

---

## 🗺️ 단원 들어가기

$\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1 + x^4}$를 실수 적분 기법만으로 계산해 보면 부분 분수, 로그, 아크탄젠트가 얽힌 긴 계산이 된다. 그런데 $x$를 복소수 $z$로 넓히면, 답은 피적분 함수가 무한대가 되는 **두 점의 정보**만으로 한 줄에 나온다. 실수축 위의 적분이 실수축 밖, 복소 평면 위의 몇 점에 의해 정해진다는 것은 처음 보면 마술 같다.

물리학에서도 같은 일이 일어난다. 감쇠 진동자를 망치로 '딱' 한 번 친 응답(**그린 함수**)을 알면, 어떤 모양의 힘에 대한 응답도 그 충격 응답을 겹쳐서 얻는다. 그리고 그 충격 응답을 푸리에 변환으로 구할 때, 진동자의 응답이 **치기 전에는 0**이라는 인과율이 복소 진동수 평면에서 **극이 어느 쪽 반평면에 있는가**로 바뀐다. 전하가 흔들리면 그 소식이 빛의 속력으로 늦게 도착한다는 지연 퍼텐셜도 같은 수학에서 나온다.

이 단원은 수학 도구 6에서 맛만 본 복소 함수론을 본격적으로 다루고, 그것을 라플라스 변환·합성곱·그린 함수라는 '선형 계의 응답 이론'으로 잇는다. 마지막으로 원통 문제에서 나오는 베셀 함수와 계승을 넓힌 감마 함수를 익힌다. 고전역학의 「진동」, 전자기학의 「전위를 구하는 방법」·「퍼텐셜과 복사」, 양자역학의 「산란 이론과 양자역학의 기초 문제」가 모두 이 도구 상자를 연다.

```mermaid
flowchart LR
    A["복소 함수<br/>코시–리만 조건"] --> B["코시 정리<br/>경로 변형"]
    B --> C["로랑 급수<br/>극과 유수"]
    C --> D["유수 정리<br/>실적분 계산"]
    A --> E["조화 함수<br/>2차원 퍼텐셜"]
    D --> F["푸리에·라플라스 변환<br/>역변환 = 유수 합"]
    F --> G["전달 함수<br/>극 = 고유 진동"]
    F --> H["합성곱<br/>응답 = 입력 * 충격 응답"]
    H --> I["그린 함수<br/>진동자·푸아송·파동"]
    G --> I
    I --> J["인과율과 지연<br/>극의 위치"]
    D --> K["감마·베셀 함수<br/>안장점 근사"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 수학 도구 6 「복소수와 푸리에 해석」 | 극형식, 오일러 공식 $e^{i\theta} = \cos\theta + i\sin\theta$, 위상자와 임피던스, 푸리에 변환과 합성곱 정리, STEP 5의 유수 정리 맛보기 | 복소수의 **함수**와 그 미분·적분. 유수 정리를 증명의 뼈대부터 세우고, 푸리에 역변환을 유수로 계산 |
| 수학 도구 8 「편미분방정식과 특수 함수」 | 라플라스·파동·확산 방정식, 변수 분리, 디랙 델타 함수와 거르기 성질, STEP 5의 그린 함수 맛보기 | 델타 원천에 대한 응답인 그린 함수를 진동자·푸아송·파동 방정식에서 실제로 구함. 원통 좌표의 분리에서 베셀 함수 |
| 수학 도구 4 「상미분방정식」 | 특성 방정식, 감쇠 진동의 세 경우, 강제 진동과 공명, 미정 계수법 | 초기 조건까지 한 번에 넣는 라플라스 변환, 임의의 구동력에 대한 응답(합성곱) |
| 수학 도구 3 「벡터와 벡터 미적분」 | 선적분, 보존장과 경로 독립, 발산 정리와 스토크스 정리 | 복소 적분의 경로 독립이 코시–리만 조건과 그린 정리에서 나옴 |
| 수학 도구 2 「적분과 급수」 | 감마 함수 $\Gamma(n + 1) = \int_0^\infty x^ne^{-x}dx$, 스털링 근사, STEP 5의 라플라스 방법 | 감마 함수의 성질($\Gamma(1/2) = \sqrt\pi$, $n$차원 공의 부피), 안장점 근사로의 확장 |
| 수학 도구 9 「변분법과 텐서」 | 곡선 좌표계와 척도 인자, 원통·구면 좌표의 라플라시안 | 원통 좌표에서 변수 분리한 지름 방정식 = 베셀 방정식 |

### 준비 운동 (사전 진단)

**Q1.** $z = 1 + i$를 극형식 $re^{i\theta}$로 쓰고, $z^4$를 구하시오.

**Q2.** 감쇠 진동 $\ddot x + 2\dot x + 5x = 0$의 특성근을 구하고, 운동이 진동하는지 말하시오.

**Q3.** $\displaystyle\int_{-\infty}^{\infty}\cos x\;\delta(x - \pi)\,dx$의 값은?

<details>
<summary>정답 및 해설</summary>

**Q1.** $r = \sqrt2$, $\theta = \pi/4$이므로 $z = \sqrt2\,e^{i\pi/4}$. $z^4 = 4e^{i\pi} = -4$.

**Q2.** $\lambda^2 + 2\lambda + 5 = 0$에서 $\lambda = -1 \pm 2i$. 허수부가 있으므로 진동하며(각진동수 2), 진폭은 $e^{-t}$로 준다. 이 방정식은 STEP 3 ⑤의 예제에서 라플라스 변환으로 다시 푼다.

**Q3.** $\cos\pi = -1$ (거르기 성질).

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 극형식과 편각 — 한 바퀴 돌면 $2\pi$가 붙는다

수학 도구 6 '복소수와 복소 평면'에서 $z = x + iy = re^{i\theta}$로 썼다. 곱하면 크기는 곱해지고 편각은 더해진다. 이 단원에서 중요한 것은 편각 $\theta = \arg z$가 **하나로 정해지지 않는다**는 점이다. 원점을 한 바퀴 돌아 제자리에 오면 $z$는 같지만 $\theta$는 $2\pi$ 늘어난다.

$$
z = re^{i\theta} = re^{i(\theta + 2\pi)}
$$

그래서 $z^n$($n$은 정수)은 문제가 없지만, $\ln z = \ln r + i\theta$나 $\sqrt z = \sqrt r\,e^{i\theta/2}$는 한 바퀴 돌 때 값이 바뀐다. 이런 함수를 쓸 때는 편각의 범위를 정하고 그 경계(**가지 자름**, branch cut)를 넘지 않기로 약속한다.

**짧은 예** 단위원을 따라 $\theta$를 0에서 $2\pi$까지 돌리면 $\ln z = i\theta$는 0에서 $2\pi i$로, $\sqrt z = e^{i\theta/2}$는 1에서 $-1$로 바뀐다. 반면 $z^2 = e^{2i\theta}$는 1로 돌아온다.

### 디딤돌 2. 평면의 선적분과 그린 정리

수학 도구 3 '선적분·면적분'과 '스토크스 정리'를 평면에 쓰면 **그린 정리(Green's theorem)** 가 된다. 닫힌 곡선 $C$(반시계 방향)와 그 안쪽 영역 $S$에 대해

$$
\oint_C (P\,dx + Q\,dy) = \iint_S\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy
$$

오른쪽 괄호가 영역 안에서 0이면 닫힌 경로의 적분이 0이고, 두 점을 잇는 적분은 경로에 의존하지 않는다(보존장의 조건). STEP 3 ②에서 복소 적분을 실수부·허수부로 나누면 바로 이 꼴이 되고, 괄호가 0이라는 조건이 곧 코시–리만 조건이다.

**짧은 예** $P = -y$, $Q = x$이면 괄호는 $2$이므로 $\oint(x\,dy - y\,dx) = 2 \times (\text{넓이})$이다. 반지름 $R$인 원이면 $2\pi R^2$.

### 디딤돌 3. 부분 분수와 등비급수

유수를 구하고 라플라스 역변환을 할 때 가장 자주 쓰는 두 가지 대수 기술이다.

| 기술 | 식 | 쓰는 곳 |
|---|---|---|
| 부분 분수 | $\dfrac{1}{(s - a)(s - b)} = \dfrac{1}{a - b}\left(\dfrac{1}{s - a} - \dfrac{1}{s - b}\right)$ | 라플라스 역변환, 유수 |
| 등비급수 | $\dfrac{1}{1 - w} = \sum_{n=0}^{\infty}w^n$ ($\lvert w\rvert < 1$) | 로랑 급수 |

등비급수는 $\lvert w\rvert < 1$에서만 수렴한다. 같은 함수라도 $\lvert w\rvert > 1$인 곳에서는 $\dfrac{1}{1 - w} = -\dfrac{1}{w}\cdot\dfrac{1}{1 - 1/w} = -\sum_{n=1}^{\infty}w^{-n}$으로 **다른 급수**를 써야 한다. 이 '영역마다 다른 전개'가 STEP 3 ③의 로랑 급수이다.

**짧은 예** $\dfrac{1}{z - 2}$를 $\lvert z\rvert < 2$에서 전개하면 $-\dfrac{1}{2}\cdot\dfrac{1}{1 - z/2} = -\sum_{n\ge0}\dfrac{z^n}{2^{n+1}}$, $\lvert z\rvert > 2$에서는 $\dfrac{1}{z}\cdot\dfrac{1}{1 - 2/z} = \sum_{n\ge0}\dfrac{2^n}{z^{n+1}}$이다.

### 디딤돌 4. 계단 함수·델타 함수와 푸리에 변환의 약속

수학 도구 8 '디랙 델타 함수'에서 $\Theta'(t) = \delta(t)$, $\int f(t)\delta(t - t_0)dt = f(t_0)$를 익혔다. **헤비사이드 계단 함수** $\Theta(t)$($t < 0$에서 0, $t > 0$에서 1)는 "$t = 0$에 스위치를 켠다"는 뜻이고, 인과적인 응답은 늘 $\Theta(t)$를 곱한 꼴이다.

푸리에 변환은 수학 도구 6에서 $F(\omega) = \int f(t)e^{-i\omega t}dt$로 약속했다. 그런데 이 단원과 이어지는 물리학 단원(진동, 전자기파, 양자역학)은 시간 의존을 $e^{-i\omega t}$로 쓰는 약속을 따른다. 이 단원에서는 **물리학의 약속**을 쓴다.

> [!IMPORTANT]
> **이 단원의 푸리에 변환 약속**
> $$
> \begin{aligned} \tilde f(\omega) &= \int_{-\infty}^{\infty}f(t)\,e^{i\omega t}\,dt \\ f(t) &= \frac{1}{2\pi}\int_{-\infty}^{\infty}\tilde f(\omega)\,e^{-i\omega t}\,d\omega \end{aligned}
> $$
> 수학 도구 6의 약속에서 $\omega \to -\omega$로 바꾼 것이다($\tilde f(\omega) = F(-\omega)$). 이 약속에서 $d/dt \to -i\omega$(수학 도구 6에서는 $+i\omega$)이고, 진행파는 $e^{i(kx - \omega t)}$이다. 그래서 수학 도구 6의 결과를 옮길 때는 $\omega$의 부호, 곧 $i$의 부호를 바꾼다. 예를 들어 인과적 응답 함수의 극은 이 약속에서 **아래쪽** 반평면에, 수학 도구 6의 약속에서는 위쪽 반평면에 놓인다. 공간 변환은 수학 도구 6과 같이 $\tilde f(k) = \int f(x)e^{-ikx}dx$로 쓴다.

**짧은 예** $f(t) = \Theta(t)e^{-\gamma t}$이면 $\tilde f(\omega) = \int_0^\infty e^{-(\gamma - i\omega)t}dt = \dfrac{1}{\gamma - i\omega} = \dfrac{i}{\omega + i\gamma}$. 분모가 0이 되는 점(극) $\omega = -i\gamma$가 **아래쪽 반평면**에 있다. STEP 3 ⑦에서 이것이 인과율의 표시임을 본다.

---

## STEP 3. 📘 핵심 개념

### ① 복소 함수와 해석성 — 코시–리만 조건과 조화 함수

**복소 함수** $f(z)$는 복소수 $z = x + iy$를 받아 복소수 $w = u + iv$를 돌려준다. $u(x, y)$, $v(x, y)$ 두 실수 함수를 한 묶음으로 본 것이다. 예를 들어 $f(z) = z^2 = (x^2 - y^2) + i(2xy)$이면 $u = x^2 - y^2$, $v = 2xy$이다.

#### 복소 미분 — 어느 방향에서 다가가도 같아야 한다

실수 함수의 도함수처럼 정의한다.

$$
f'(z) = \lim_{\Delta z \to 0}\frac{f(z + \Delta z) - f(z)}{\Delta z}
$$

차이는 $\Delta z$가 평면의 **모든 방향**에서 0으로 다가갈 수 있다는 점이다. 극한이 방향에 상관없이 같아야 미분 가능하다. 두 방향만 비교해 보자.

1. 실수 방향 $\Delta z = \Delta x$: $f' = \dfrac{\partial u}{\partial x} + i\dfrac{\partial v}{\partial x}$
2. 허수 방향 $\Delta z = i\Delta y$: $f' = \dfrac{1}{i}\left(\dfrac{\partial u}{\partial y} + i\dfrac{\partial v}{\partial y}\right) = \dfrac{\partial v}{\partial y} - i\dfrac{\partial u}{\partial y}$
3. 두 결과의 실수부와 허수부를 같게 놓으면

$$
\boxed{\;\begin{aligned} \frac{\partial u}{\partial x} &= \frac{\partial v}{\partial y} \\ \frac{\partial u}{\partial y} &= -\frac{\partial v}{\partial x} \end{aligned}\;}
$$

이것이 **코시–리만 조건(Cauchy–Riemann equations)** 이다. 거꾸로 $u$, $v$의 편도함수가 연속이고 이 조건을 만족하면 모든 방향의 극한이 같다(엄밀한 증명은 생략한다). 어떤 영역의 모든 점에서 미분 가능한 함수를 그 영역에서 **해석적(analytic)** 이라 하고, 해석성이 깨지는 점을 **특이점(singularity)** 이라 한다.

| 함수 | $u$, $v$ | 코시–리만 | 판정 |
|---|---|---|---|
| $z^2$ | $x^2 - y^2$, $2xy$ | $2x = 2x$, $-2y = -2y$ | 모든 곳에서 해석적, $f' = 2z$ |
| $e^z$ | $e^x\cos y$, $e^x\sin y$ | 성립 | 모든 곳에서 해석적, $f' = e^z$ |
| $1/z$ | $\dfrac{x}{x^2 + y^2}$, $\dfrac{-y}{x^2 + y^2}$ | $z \ne 0$에서 성립 | $z = 0$이 특이점 |
| $\bar z = x - iy$ | $x$, $-y$ | $1 \ne -1$ | 어디서도 미분 불가 |
| $\lvert z\rvert^2 = x^2 + y^2$ | $x^2 + y^2$, $0$ | $z = 0$에서만 성립 | 어떤 영역에서도 해석적이지 않음 |

$\lvert z\rvert^2$은 $x$, $y$의 함수로는 아주 매끄럽지만 복소 미분은 원점 한 점에서만 된다. 해석성은 매끄러움보다 훨씬 강한 조건이다. 실용적인 판정법은 "**$z$만으로 쓰이고 $\bar z$가 들어 있지 않은가**"이다. $z$의 다항식, $e^z$, $\sin z$, 그리고 이들의 몫(분모가 0인 점 제외)은 해석적이다.

#### 조화 함수 — 해석 함수의 실수부는 라플라스 방정식을 푼다

코시–리만 조건의 첫 식을 $x$로, 둘째 식을 $y$로 미분해 더하면 교차 미분이 상쇄된다(수학 도구 1 '교차 미분의 같음').

$$
\begin{aligned} \frac{\partial^2u}{\partial x^2} + \frac{\partial^2u}{\partial y^2} &= \frac{\partial^2v}{\partial x\,\partial y} - \frac{\partial^2v}{\partial y\,\partial x} \\ &= 0 \end{aligned}
$$

$v$도 마찬가지이다. **해석 함수의 실수부와 허수부는 모두 2차원 라플라스 방정식 $\nabla^2u = 0$의 해(조화 함수, harmonic function)** 이다. 그리고 $\nabla u\cdot\nabla v = u_xv_x + u_yv_y = u_xv_x - v_xu_x = 0$이므로 $u = $ 일정한 곡선과 $v = $ 일정한 곡선은 어디서나 **직교한다**. 조화 함수 $u$가 주어지면 코시–리만 조건을 적분해 짝 $v$(**조화 켤레**, harmonic conjugate)를 찾을 수 있다.

이 성질 때문에 2차원 정전기 문제와 이상 유체의 흐름 문제는 해석 함수 하나로 풀린다. 해석 함수 $w(z) = \Phi + i\Psi$를 **복소 퍼텐셜**이라 하고, 실수부 $\Phi$를 퍼텐셜(전위·속도 퍼텐셜), 허수부 $\Psi$를 **유선 함수**(전기력선·유선)로 읽는다.

| 복소 퍼텐셜 $w(z)$ | $\Phi = $ 일정 (등전위선) | $\Psi = $ 일정 (전기력선·유선) | 물리 상황 |
|---|---|---|---|
| $-E_0z$ | 수직선 $x = $ 일정 | 수평선 | 균일한 장 $E_0\hat{\mathbf{x}}$ |
| $Az^2$ | 쌍곡선 $x^2 - y^2 = $ 일정 | 쌍곡선 $xy = $ 일정 | 직각 모서리 안의 흐름 |
| $-\dfrac{\lambda}{2\pi\varepsilon_0}\ln z$ | 동심원 $r = $ 일정 | 반직선 $\theta = $ 일정 | 무한히 긴 선전하 $\lambda$ |

<!-- 그림 요청: 복소 퍼텐셜 w = z² 의 등퍼텐셜선과 유선. 제1사분면(0 ≤ x ≤ 2, 0 ≤ y ≤ 2)에 Φ = x² − y² = −3, −2, −1, 0, 1, 2, 3 (파란 실선 쌍곡선)과 Ψ = 2xy = 0.5, 1, 2, 3, 4 (빨간 점선 쌍곡선)를 그린다. 두 축은 굵은 검은 선으로 '벽'이라 이름표. 유선 위에 흐름 방향 화살표(위쪽 y축에서 내려와 오른쪽 x축으로 빠져나감). 교차점 두세 곳에 직각 표시. -->

전하가 없는 곳의 전위는 라플라스 방정식을 따르므로(전자기학의 「전위를 구하는 방법」), 2차원 문제에서는 경계 조건에 맞는 해석 함수를 찾으면 등전위선과 전기력선이 한꺼번에 나온다.

#### 예제 1 — 조화 켤레 찾기와 모서리 흐름

(1) $u = x^3 - 3xy^2$가 조화 함수임을 확인하고, 조화 켤레 $v$와 해석 함수 $f(z)$를 구하시오.
(2) 직각 모서리(두 벽이 $x$축과 $y$축) 안의 비압축성 흐름의 복소 퍼텐셜이 $w = Az^2$, $A = 0.50\ \mathrm{s^{-1}}$이다. 흐름의 속도 $(V_x, V_y)$는 $V_x - iV_y = dw/dz$로 주어진다. 점 $(1.0\ \mathrm{m}, 2.0\ \mathrm{m})$에서 흐름의 속도 성분과 속력을 구하시오.

**풀이**
(1) $u_{xx} = 6x$, $u_{yy} = -6x$이므로 $\nabla^2u = 0$. 코시–리만 조건 $v_y = u_x = 3x^2 - 3y^2$을 $y$로 적분하면 $v = 3x^2y - y^3 + g(x)$. 둘째 조건 $v_x = -u_y = 6xy$와 비교하면 $6xy + g'(x) = 6xy$, $g = $ 상수. 따라서 $v = 3x^2y - y^3$(상수 제외)이고 $f = u + iv = (x + iy)^3 = z^3$이다.
(2) $dw/dz = 2Az = 2A(x + iy)$이므로 $V_x = 2Ax = 1.0\ \mathrm{m/s}$, $V_y = -2Ay = -2.0\ \mathrm{m/s}$. 속력 $\sqrt{1.0^2 + 2.0^2} = 2.2\ \mathrm{m/s}$.

**점검** 벽 $y = 0$ 위에서 $V_y = 0$, 벽 $x = 0$ 위에서 $V_x = 0$이다. 흐름이 벽을 뚫지 않는다는 경계 조건을 저절로 만족한다. 모서리 $z = 0$에서는 속력이 0인 정체점이다.

#### ✔ 바로 확인

1. (O/X) $f(z) = \bar z^2$은 해석 함수이다.
2. 빈칸: 해석 함수의 실수부와 허수부는 모두 (    ) 방정식을 만족한다.
3. $u = 2xy$의 조화 켤레 $v$를 하나 구하시오.
4. $f(z) = e^{z}$에 대해 $u$, $v$를 쓰고 코시–리만 조건의 첫 식을 확인하시오.

<details>
<summary>정답</summary>

1. X — $\bar z$가 들어 있다. $u = x^2 - y^2$, $v = -2xy$로 $u_x = 2x \ne v_y = -2x$.
2. 라플라스 — 2차원 $\nabla^2u = 0$, 곧 조화 함수.
3. $v = y^2 - x^2$ (+상수) — $f = -i z^2 = 2xy + i(y^2 - x^2)$.
4. $u = e^x\cos y$, $v = e^x\sin y$. $u_x = e^x\cos y = v_y$.

</details>

### ② 복소 적분 — 코시 정리와 코시 적분 공식

#### 경로를 따라 하는 적분

복소 평면의 곡선 $C$를 따라 $\int_C f(z)\,dz$를 정의한다. 곡선을 $z(t)$($a \le t \le b$)로 매개화하면 실수 적분 하나가 된다.

$$
\int_C f(z)\,dz = \int_a^b f\big(z(t)\big)\,z'(t)\,dt
$$

가장 중요한 계산은 원점을 중심으로 한 반지름 $R$인 원(반시계 방향) 위의 $z^n$ 적분이다. $z = Re^{i\theta}$, $dz = iRe^{i\theta}d\theta$로 두면

$$
\begin{aligned} \oint z^n\,dz &= iR^{n+1}\int_0^{2\pi}e^{i(n+1)\theta}d\theta \\ &= \begin{cases} 2\pi i & (n = -1) \\ 0 & (n \ne -1,\ \text{정수}) \end{cases} \end{aligned}
$$

$n \ne -1$이면 $e^{i(n+1)\theta}$가 정수 번 돌아 상쇄되고, $n = -1$일 때만 피적분 함수가 상수 1이 되어 $2\pi$가 쌓인다. 결과는 **반지름 $R$과 무관**하다. 이 한 줄이 이 단원 복소 적분의 거의 전부이다.

#### 코시 정리 — 해석 함수의 닫힌 경로 적분은 0이다

$f = u + iv$, $dz = dx + i\,dy$를 곱해 실수부와 허수부로 나누면

$$
\oint_C f\,dz = \oint_C(u\,dx - v\,dy) + i\oint_C(v\,dx + u\,dy)
$$

각각에 그린 정리(STEP 2 디딤돌 2)를 쓰면

$$
\begin{aligned}
\oint_C f\,dz &= \iint_S\left(-\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}\right)dx\,dy \\
&\quad + i\iint_S\left(\frac{\partial u}{\partial x} - \frac{\partial v}{\partial y}\right)dx\,dy
\end{aligned}
$$

두 괄호는 코시–리만 조건에 의해 모두 0이다.

> [!IMPORTANT]
> **코시 정리(Cauchy's theorem)** — $f$가 닫힌 곡선 $C$와 그 안쪽 전체에서 해석적이면
> $$
> \oint_C f(z)\,dz = 0
> $$

곧바로 따라 나오는 결과가 **경로 변형**이다. 두 곡선 사이의 띠 모양 영역에 특이점이 없으면, 바깥 곡선의 적분과 안쪽 곡선의 적분이 같다. 그래서 복잡한 경로를 특이점 둘레의 작은 원들로 줄여도 된다. 예를 들어 $\oint dz/z$는 원점을 한 번 감는 **어떤 닫힌 곡선**에서도 $2\pi i$이고, 원점을 감지 않는 곡선에서는 0이다. 수학 도구 6에서 가우스 적분의 경로를 허수 방향으로 평행 이동해도 된다고 한 근거도 이것이다(사이에 특이점이 없고 양 끝의 기여가 0).

<!-- 그림 요청: 경로 변형의 도식. 복소 평면에 특이점 두 개(z₁, z₂, 검은 × 표)를 찍고, 둘을 모두 감는 큰 울퉁불퉁한 닫힌 곡선 C(반시계 화살표)를 그린다. 오른쪽 패널에는 같은 특이점을 각각 감는 작은 원 C₁, C₂(반시계)를 그리고 "∮_C = ∮_{C₁} + ∮_{C₂}" 라고 적는다. 두 패널 사이에 "특이점이 없는 영역에서는 경로를 마음대로 줄인다" 라는 캡션. -->

#### 코시 적분 공식 — 경계값이 안쪽 값을 정한다

$f$가 $C$와 그 안에서 해석적이고 $a$가 $C$ 안의 점이라 하자. $f(z)/(z - a)$는 $z = a$만 빼면 해석적이므로 경로를 $a$ 둘레의 아주 작은 원(반지름 $\epsilon$)으로 줄일 수 있다. 그 원 위에서 $f(z) \approx f(a)$이므로

$$
\oint_C\frac{f(z)}{z - a}dz = \oint_{\lvert z - a\rvert = \epsilon}\frac{f(z)}{z - a}dz \;\xrightarrow{\epsilon \to 0}\; f(a)\cdot2\pi i
$$

> [!IMPORTANT]
> **코시 적분 공식(Cauchy integral formula)**
> $$
> \begin{aligned} f(a) &= \frac{1}{2\pi i}\oint_C\frac{f(z)}{z - a}\,dz \\ f^{(n)}(a) &= \frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z - a)^{n+1}}\,dz \end{aligned}
> $$
> 둘째 식은 첫 식을 $a$로 $n$번 미분해 얻는다.

이 공식이 말하는 것은 놀랍다. 해석 함수는 **경계 위의 값만으로 안쪽 모든 점의 값과 모든 계 도함수가 정해진다.** 그러니 해석 함수는 한 번 미분 가능하면 무한 번 미분 가능하다. $C$를 $a$ 중심의 원으로 잡으면 $f(a)$는 원 위 값의 **평균**이 된다. 그 실수부를 보면 조화 함수의 **평균값 성질**(전자기학의 「전위를 구하는 방법」에서 라플라스 방정식의 성질로 다룬다)이 나온다.

#### 예제 2 — 코시 적분 공식으로 닫힌 경로 적분하기

반지름 2인 원 $\lvert z\rvert = 2$(반시계)를 따라 다음을 계산하시오.
(1) $\displaystyle\oint\frac{e^z}{z - 1}dz$ (2) $\displaystyle\oint\frac{e^z}{(z - 1)^3}dz$ (3) $\displaystyle\oint\frac{e^z}{z - 3}dz$ (4) $\displaystyle\oint\frac{dz}{z^2 + 1}$

**풀이**
(1) $f = e^z$, $a = 1$은 원 안에 있다. $2\pi i\,e^1 = 2\pi e\,i \approx 17.1i$.
(2) $n = 2$인 도함수 공식: $\dfrac{2\pi i}{2!}f''(1) = \pi i\,e \approx 8.54i$.
(3) $z = 3$은 원 밖이다. 피적분 함수가 원 안에서 해석적이므로 코시 정리에 따라 0.
(4) $\dfrac{1}{z^2 + 1} = \dfrac{1}{2i}\left(\dfrac{1}{z - i} - \dfrac{1}{z + i}\right)$. 두 점 $\pm i$가 모두 원 안에 있으므로 $\dfrac{1}{2i}(2\pi i - 2\pi i) = 0$.

**점검** (2)를 원 위의 수치 적분으로 직접 계산하면 허수부가 $8.5397$로 $\pi e = 8.5397$과 일치한다(탐구 활동 A). (4)가 0인 것은 두 점의 기여가 정확히 상쇄되기 때문이며, 경로가 $z = i$만 감으면 $\pi$가 된다.

#### ✔ 바로 확인

1. $\oint_{\lvert z\rvert = 5} \dfrac{dz}{z}$의 값은? 반지름을 1로 바꾸면?
2. (O/X) $\oint_{\lvert z\rvert = 1}\bar z\,dz = 0$이다.
3. 빈칸: 해석 함수의 값은 닫힌 곡선 위의 값으로 안쪽에서 모두 정해진다. 이를 나타낸 식이 (    ) 공식이다.

<details>
<summary>정답</summary>

1. 둘 다 $2\pi i$ — 반지름과 무관하다.
2. X — 단위원 위에서 $\bar z = 1/z$이므로 적분은 $2\pi i$이다. $\bar z$는 해석적이 아니어서 코시 정리를 쓸 수 없다.
3. 코시 적분

</details>

### ③ 테일러·로랑 급수와 특이점

#### 테일러 급수와 수렴 반지름 — 실수축 밖의 극이 반지름을 정한다

해석 함수는 코시 적분 공식의 $1/(z - a)$를 등비급수로 펼치면 테일러 급수로 쓸 수 있다.

$$
f(z) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(z - a)^n
$$

이 급수는 $a$에서 **가장 가까운 특이점까지의 거리**를 반지름으로 하는 원 안에서 수렴한다. 이것이 수학 도구 2 '테일러 급수'에서 풀리지 않은 수수께끼를 푼다. $\dfrac{1}{1 + x^2}$는 실수축 위 어디서나 매끄러운데, $x = 0$ 둘레의 급수 $1 - x^2 + x^4 - \cdots$는 $\lvert x\rvert < 1$에서만 수렴한다. 실수축만 보면 까닭이 없지만, 복소 평면에서 $z = \pm i$가 극이고 원점에서 그 거리가 1이다.

#### 로랑 급수 — 음의 거듭제곱까지 허락하면

특이점 $z_0$ 둘레에서는 테일러 급수가 안 되지만, 음의 거듭제곱을 허락하면 고리 모양 영역 $r_1 < \lvert z - z_0\rvert < r_2$에서 전개할 수 있다.

$$
\begin{aligned} f(z) &= \sum_{n=-\infty}^{\infty}c_n(z - z_0)^n \\ &= \cdots + \frac{c_{-2}}{(z - z_0)^2} + \frac{c_{-1}}{z - z_0} + c_0 + c_1(z - z_0) + \cdots \end{aligned}
$$

이것이 **로랑 급수(Laurent series)** 이고, 음의 거듭제곱 부분을 **주요부**라 한다. 같은 함수라도 고리가 다르면 급수가 다르다(STEP 2 디딤돌 3).

②의 계산 $\oint z^n dz$를 이 급수에 항마다 쓰면, $z_0$를 감는 닫힌 경로의 적분에서 **$c_{-1}$ 항만 살아남는다.**

$$
\oint f(z)\,dz = 2\pi i\,c_{-1}
$$

그래서 $c_{-1}$에 특별한 이름 **유수(residue)** $\mathrm{Res}(f, z_0)$를 붙인다. 적분에서 '남는 것'이라는 뜻이다.

#### 특이점의 분류

고립된 특이점 $z_0$은 주요부의 모양으로 나눈다.

| 종류 | 주요부 | 예 ($z_0 = 0$) | $z \to z_0$에서 |
|---|---|---|---|
| **제거 가능한 특이점** | 없음 | $\dfrac{\sin z}{z} = 1 - \dfrac{z^2}{6} + \cdots$ | 유한한 값으로 다가감 |
| **$m$차 극(pole)** | $(z - z_0)^{-m}$까지 | $\dfrac{e^z}{z^2} = \dfrac{1}{z^2} + \dfrac{1}{z} + \dfrac12 + \cdots$ (2차 극) | $\lvert f\rvert \to \infty$ |
| **본질적 특이점** | 끝없이 이어짐 | $e^{1/z} = 1 + \dfrac1z + \dfrac{1}{2!z^2} + \cdots$ | 다가가는 방향에 따라 제멋대로 |

$\sqrt z$, $\ln z$의 $z = 0$은 고립된 특이점이 아니라 **가지점(branch point)** 이다. 둘레를 돌면 값이 바뀌므로(STEP 2 디딤돌 1) 로랑 급수가 없고, 가지 자름을 따라 경로를 피해서 다룬다.

#### 예제 3 — 영역마다 다른 로랑 급수

$f(z) = \dfrac{1}{z(z - 2)}$에 대하여
(1) $0 < \lvert z\rvert < 2$에서의 로랑 급수를 구하고 $z = 0$에서의 유수를 읽으시오.
(2) $\lvert z\rvert > 2$에서의 로랑 급수를 구하시오.
(3) $\oint_{\lvert z\rvert = 1}f\,dz$와 $\oint_{\lvert z\rvert = 3}f\,dz$를 구하시오.

**풀이**
(1) $\dfrac{1}{z - 2} = -\dfrac{1}{2}\sum_{n\ge0}\left(\dfrac{z}{2}\right)^n$이므로 $f = -\dfrac{1}{2z} - \dfrac14 - \dfrac{z}{8} - \cdots$. 1차 극이고 $\mathrm{Res}(f, 0) = -\tfrac12$.
(2) $\dfrac{1}{z - 2} = \dfrac{1}{z}\sum_{n\ge0}\left(\dfrac{2}{z}\right)^n$이므로 $f = \dfrac{1}{z^2} + \dfrac{2}{z^3} + \dfrac{4}{z^4} + \cdots$.
(3) $\lvert z\rvert = 1$ 안에는 $z = 0$만 있으므로 $2\pi i\cdot(-\tfrac12) = -\pi i$. $\lvert z\rvert = 3$에서는 (2)의 급수에 $1/z$ 항이 없으므로 0이다. 실제로 $z = 2$의 유수는 $+\tfrac12$이어서 두 유수가 상쇄된다.

**의미** (2)의 급수가 $1/z^2$부터 시작한다는 것은 멀리서 보면 $f \approx 1/z^2$이라는 뜻이다. 큰 원 위의 적분은 $1/z$의 계수가 정하므로, 분모가 분자보다 2차 이상 높은 유리 함수는 모든 극을 감는 큰 원의 적분이 0이다(유수의 합이 0).

#### ✔ 바로 확인

1. $\dfrac{1}{1 + x^2}$의 $x = 1$ 둘레 테일러 급수의 수렴 반지름은?
2. 다음 특이점의 종류는? (가) $\dfrac{1 - \cos z}{z^2}$의 $z = 0$ (나) $\dfrac{1}{(z - 1)^3}$의 $z = 1$ (다) $\sin(1/z)$의 $z = 0$
3. $\dfrac{e^z}{z^2}$의 $z = 0$에서의 유수는?

<details>
<summary>정답</summary>

1. $\sqrt2$ — 가장 가까운 극 $\pm i$까지의 거리 $\lvert 1 - i\rvert$.
2. (가) 제거 가능($\to 1/2$) (나) 3차 극 (다) 본질적 특이점
3. 1 — 로랑 급수의 $1/z$ 계수.

</details>

### ④ 유수 정리와 실적분 계산

#### 유수 정리

닫힌 곡선 $C$ 안에 고립된 특이점 $z_1, z_2, \dots$이 있으면, 경로를 각 특이점 둘레의 작은 원들로 줄이고(②의 경로 변형) 각 원에서 ③의 결과를 쓴다.

> [!IMPORTANT]
> **유수 정리(residue theorem)** — $C$(반시계)와 그 안에서 고립된 특이점 $z_k$를 빼고 $f$가 해석적이면
> $$
> \oint_C f(z)\,dz = 2\pi i\sum_k\mathrm{Res}(f, z_k)
> $$
> 시계 방향으로 돌면 부호가 바뀐다($-2\pi i$).

로랑 급수를 다 구하지 않고 유수만 뽑는 공식이 있다.

| 경우 | 유수 공식 |
|---|---|
| 1차 극 | $\mathrm{Res} = \lim\limits_{z\to z_0}(z - z_0)f(z)$ |
| $f = g/h$, $h(z_0) = 0$, $h'(z_0) \ne 0$ | $\mathrm{Res} = \dfrac{g(z_0)}{h'(z_0)}$ |
| $m$차 극 | $\mathrm{Res} = \dfrac{1}{(m - 1)!}\lim\limits_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\big[(z - z_0)^mf(z)\big]$ |

예를 들어 $f = e^z/z^2$은 2차 극이고 $(z^2f)' = e^z \to 1$이므로 유수는 1이다(③의 바로 확인 3과 같다).

이제 실수 적분을 복소 경로 적분의 일부로 만들어 계산하는 세 가지 유형을 보자.

#### 유형 1 — 삼각 함수의 한 주기 적분

$\displaystyle\int_0^{2\pi}R(\cos\theta, \sin\theta)\,d\theta$는 단위원 위의 적분으로 바꾼다. $z = e^{i\theta}$로 두면

$$
\cos\theta = \frac12\left(z + \frac1z\right), \quad \sin\theta = \frac{1}{2i}\left(z - \frac1z\right), \quad d\theta = \frac{dz}{iz}
$$

이고, 단위원 **안쪽**의 극만 센다.

#### 예제 4 — 이심률이 있는 궤도의 평균 거리

(1) $0 \le e < 1$일 때 $\displaystyle I = \int_0^{2\pi}\frac{d\theta}{1 + e\cos\theta}$를 구하시오.
(2) 케플러 궤도 $r = \dfrac{a(1 - e^2)}{1 + e\cos\theta}$에서 **각에 대한** 평균 거리 $\bar r_\theta = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}r\,d\theta$를 구하시오. 수성($a = 0.387\ \mathrm{AU}$, $e = 0.2056$)이면 얼마인가?

**풀이**
(1) 치환하면
$$
I = \oint\frac{1}{1 + \frac{e}{2}(z + z^{-1})}\frac{dz}{iz} = \frac{2}{i}\oint\frac{dz}{e z^2 + 2z + e}
$$
분모의 근은 $z_\pm = \dfrac{-1 \pm \sqrt{1 - e^2}}{e}$이다. $z_+z_- = 1$이고 $\lvert z_-\rvert > 1$이므로 단위원 안에는 $z_+$만 있다. 유수는 $\dfrac{1}{e(z_+ - z_-)} = \dfrac{1}{2\sqrt{1 - e^2}}$이므로
$$
I = 2\pi i\cdot\frac{2}{i}\cdot\frac{1}{2\sqrt{1 - e^2}} = \frac{2\pi}{\sqrt{1 - e^2}}
$$
(2) $\bar r_\theta = \dfrac{a(1 - e^2)}{2\pi}I = a\sqrt{1 - e^2} = b$, 곧 **짧은반지름**이다. 수성은 $0.387\times\sqrt{1 - 0.2056^2} = 0.379\ \mathrm{AU}$.

**점검** $e = 0$이면 $I = 2\pi$, $\bar r_\theta = a$로 원 궤도와 맞는다. $e \to 1$이면 $I \to \infty$인데, 분모가 $\theta = \pi$에서 0에 다가가 적분이 발산하는 것과 맞다. 같은 방법으로 $\int_0^{2\pi}(1 + e\cos\theta)^{-2}d\theta = 2\pi(1 - e^2)^{-3/2}$도 나오며(2차 극), 이것이 궤도 주기를 각으로 적분할 때 쓰인다(고전역학의 「중심력과 궤도 운동」).

#### 유형 2 — 유리 함수의 무한 구간 적분

$\displaystyle\int_{-\infty}^{\infty}R(x)\,dx$에서 $R = P/Q$의 분모 차수가 분자보다 **2 이상** 높으면, 실수축 $[-\rho, \rho]$와 위쪽 반원 $\Gamma_\rho$로 닫힌 경로를 만든다. 반원 위에서 $\lvert R\rvert \lesssim M/\rho^2$이고 반원의 길이는 $\pi\rho$이므로 반원의 기여는 $\lesssim \pi M/\rho \to 0$이다. 따라서

$$
\int_{-\infty}^{\infty}R(x)\,dx = 2\pi i\sum_{\text{위쪽 반평면}}\mathrm{Res}(R, z_k)
$$

#### 예제 5 — $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1 + x^4}$

**풀이**
1. 극: $z^4 = -1$의 근 $e^{i\pi/4}, e^{3i\pi/4}, e^{5i\pi/4}, e^{7i\pi/4}$. 위쪽 반평면에는 $z_1 = e^{i\pi/4}$, $z_2 = e^{3i\pi/4}$.
2. 유수: $g/h'$ 공식으로 $\dfrac{1}{4z_k^3} = \dfrac{z_k}{4z_k^4} = -\dfrac{z_k}{4}$.
3. 합: $-\dfrac14\left(e^{i\pi/4} + e^{3i\pi/4}\right) = -\dfrac14\cdot i\sqrt2$.
4. 적분: $2\pi i\cdot\left(-\dfrac{i\sqrt2}{4}\right) = \dfrac{\pi}{\sqrt2} \approx 2.2214$.

**점검** 수치 적분 결과 $2.221441$과 일치한다. 결과가 실수이고 양수인 것도 확인한다(피적분 함수가 양수). 유수의 합이 순허수로 나와야 답이 실수가 되므로, 계산 중간의 검산 장치로 쓸 수 있다.

<!-- 그림 요청: 반원 경로. 복소 평면에서 실수축의 −ρ부터 ρ까지 굵은 화살표 선분, 위쪽 반원 Γ_ρ(반시계 화살표)로 닫는다. 1/(1+z⁴)의 네 극 e^{iπ/4}, e^{3iπ/4}, e^{5iπ/4}, e^{7iπ/4} 을 반지름 1인 점선 원 위에 × 표로 찍고, 위쪽 두 개만 경로 안에 있음을 색으로 강조(빨강), 아래쪽 두 개는 회색. ρ = 2.5 정도로 그린다. -->

#### 유형 3 — 진동 인자가 있는 적분과 조르당 보조정리

$\displaystyle\int_{-\infty}^{\infty}f(x)e^{ikx}dx$ ($k > 0$) 꼴은 푸리에 변환 그 자체이다. $f$가 $1/x$처럼 천천히만 줄어도 반원 기여가 0이 된다는 것이 조르당 보조정리이다.

> [!IMPORTANT]
> **조르당 보조정리(Jordan's lemma)** — 위쪽 반원 $\Gamma_\rho$ 위에서 $\max\lvert f\rvert \to 0$ ($\rho \to \infty$)이고 $k > 0$이면
> $$
> \int_{\Gamma_\rho}f(z)\,e^{ikz}\,dz \to 0
> $$
> $k < 0$이면 **아래쪽** 반원에서 같은 결론이 성립한다.

**까닭** $z = \rho e^{i\theta}$에서 $\lvert e^{ikz}\rvert = e^{-k\rho\sin\theta}$이다. 위쪽 반평면($\sin\theta > 0$)에서는 지수적으로 작아진다. $\sin\theta \ge 2\theta/\pi$ ($0 \le \theta \le \pi/2$)를 쓰면

$$
\int_0^{\pi}e^{-k\rho\sin\theta}\rho\,d\theta \le 2\rho\int_0^{\pi/2}e^{-2k\rho\theta/\pi}d\theta < \frac{\pi}{k}
$$

이므로 반원 적분의 크기는 $\max\lvert f\rvert\cdot\pi/k \to 0$이다. **규칙은 하나이다: $e^{ikz}$가 줄어드는 반평면으로 닫는다.** $k > 0$이면 위, $k < 0$이면 아래이다. 이 규칙이 ⑦에서 인과율로 바뀐다.

#### 예제 6 — 가려진 쿨롱 퍼텐셜(유카와 꼴)

(1) $a, k > 0$일 때 $\displaystyle\int_{-\infty}^{\infty}\frac{x\sin kx}{x^2 + a^2}dx$를 구하시오.
(2) 3차원 푸리에 적분 $\phi(r) = \displaystyle\int\frac{d^3q}{(2\pi)^3}\frac{e^{i\mathbf{q}\cdot\mathbf{r}}}{q^2 + \mu^2}$을 계산하시오.

**풀이**
(1) 피적분 함수는 $\dfrac{xe^{ikx}}{x^2 + a^2}$의 허수부이다. $\lvert x/(x^2 + a^2)\rvert \sim 1/\rho \to 0$이므로 조르당 보조정리로 위쪽 반원을 닫는다. 위쪽 극은 $z = ia$, 유수는 $\dfrac{ia\,e^{-ka}}{2ia} = \dfrac{e^{-ka}}{2}$. 적분은 $2\pi i\cdot\dfrac{e^{-ka}}{2} = i\pi e^{-ka}$이고 허수부를 취하면
$$
\int_{-\infty}^{\infty}\frac{x\sin kx}{x^2 + a^2}dx = \pi e^{-ka}
$$
(2) $\mathbf{r}$ 방향을 $q$ 공간의 극축으로 잡는다. 각 적분 $\int e^{iqr\cos\vartheta}d\Omega = 4\pi\dfrac{\sin qr}{qr}$을 쓰면
$$
\begin{aligned}
\phi(r) &= \frac{4\pi}{(2\pi)^3}\int_0^\infty\frac{q^2}{q^2 + \mu^2}\frac{\sin qr}{qr}dq \\
&= \frac{1}{2\pi^2r}\cdot\frac12\int_{-\infty}^{\infty}\frac{q\sin qr}{q^2 + \mu^2}dq
\end{aligned}
$$
(피적분 함수가 짝함수이다.) (1)의 결과($k \to r$, $a \to \mu$)를 넣으면
$$
\phi(r) = \frac{1}{2\pi^2r}\cdot\frac{\pi}{2}e^{-\mu r} = \frac{e^{-\mu r}}{4\pi r}
$$

**의미** $\mu \to 0$이면 $\phi = 1/(4\pi r)$, 곧 쿨롱 퍼텐셜의 꼴이다. $\mu > 0$이면 거리 $1/\mu$ 너머에서 지수적으로 가려진다. 플라스마·전해질 속 전하의 가려막기(디바이 길이)와 핵력의 유카와 퍼텐셜이 이 꼴이고, 양자역학의 「산란 이론과 양자역학의 기초 문제」에서 보른 근사로 산란 단면적을 구할 때 바로 이 변환이 쓰인다. $q$ 공간의 극 $q = i\mu$의 위치가 실공간의 가려막기 길이를 정한다.

> [!WARNING]
> **극이 실수축 위에 있으면** 유수 정리를 그대로 쓸 수 없다. 경로가 특이점을 지나기 때문이다. 극 둘레를 반지름 $\epsilon$인 작은 반원으로 비켜 가면, 그 반원은 $\pm\pi i\,\mathrm{Res}$(유수의 절반)를 준다. 이렇게 얻은 실수축 적분을 **코시 주값** $\mathcal{P}\!\int$이라 한다. $\int_0^\infty\frac{\sin x}{x}dx = \frac{\pi}{2}$가 대표적인 예이다(문제 16). 물리에서는 극을 실수축에서 $\pm i\epsilon$만큼 밀어 놓고 계산한 뒤 $\epsilon \to 0$으로 보내는 방법을 많이 쓰며, 어느 쪽으로 미느냐가 물리적 조건(인과율, 나가는 파동)을 고른다(⑧).

#### ✔ 바로 확인

1. $\dfrac{1}{z^2 + 4}$의 위쪽 반평면 극과 그 유수는?
2. $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2 + 4}$의 값을 1을 써서 구하시오.
3. 빈칸: $\int f(x)e^{-ikx}dx$ ($k > 0$)를 유수로 계산할 때는 (    ) 반평면으로 경로를 닫는다.
4. (O/X) $\int_{-\infty}^{\infty}\frac{x^2}{x^2 + 1}dx$는 유형 2의 방법으로 계산할 수 있다.

<details>
<summary>정답</summary>

1. $z = 2i$, 유수 $\dfrac{1}{4i}$
2. $2\pi i\cdot\dfrac{1}{4i} = \dfrac{\pi}{2}$
3. 아래쪽 — $e^{-ikz}$는 $\mathrm{Im}\,z < 0$에서 줄어든다(시계 방향이므로 $-2\pi i$).
4. X — 분모와 분자의 차수가 같아 피적분 함수가 1로 다가가므로 적분이 발산한다.

</details>

### ⑤ 라플라스 변환 — 미분방정식을 대수 방정식으로

#### 정의와 변환표

$t \ge 0$에서 정의된 함수 $f(t)$의 **라플라스 변환(Laplace transform)** 은

$$
F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty f(t)\,e^{-st}\,dt
$$

이다. $e^{-st}$가 빠르게 줄어 $f$가 $e^{at}$보다 느리게 크기만 하면 $\mathrm{Re}\,s > a$에서 적분이 수렴한다. 푸리에 변환은 진동하는 $e^{i\omega t}$만 쓰기 때문에 계단 함수나 커지는 함수를 다루기 어렵지만, 라플라스 변환은 '줄어드는 인자'를 곱해 그런 함수도 다룬다. 인과적인 함수라면 $s = -i\omega$로 놓을 때 $F(-i\omega) = \tilde f(\omega)$(STEP 2의 약속)이다.

| $f(t)$ ($t \ge 0$) | $F(s)$ | | 성질 | 식 |
|---|---|---|---|---|
| $1$ (또는 $\Theta(t)$) | $1/s$ | | 선형성 | $af + bg \to aF + bG$ |
| $e^{at}$ | $1/(s - a)$ | | 미분 | $f' \to sF - f(0)$ |
| $t^n$ | $n!/s^{n+1}$ | | 2계 미분 | $f'' \to s^2F - sf(0) - f'(0)$ |
| $\sin\omega t$ | $\omega/(s^2 + \omega^2)$ | | $s$ 이동 | $e^{at}f \to F(s - a)$ |
| $\cos\omega t$ | $s/(s^2 + \omega^2)$ | | 시간 지연 | $f(t - T)\Theta(t - T) \to e^{-sT}F$ |
| $\delta(t)$ | $1$ | | 합성곱 | $f * g \to FG$ (⑥) |

미분 법칙은 부분 적분 한 번으로 나온다: $\int_0^\infty f'e^{-st}dt = [fe^{-st}]_0^\infty + s\int_0^\infty fe^{-st}dt = sF - f(0)$. **초기 조건이 저절로 들어간다**는 것이 라플라스 변환의 가장 큰 장점이다. 수학 도구 4에서 일반해를 구한 뒤 상수를 맞추던 두 단계가 한 단계로 줄어든다.

#### 역변환 — 부분 분수, 또는 유수의 합

역변환은 대개 부분 분수로 나누어 표를 거꾸로 읽는다. 일반적으로는 **브롬위치 적분**

$$
f(t) = \frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty}F(s)\,e^{st}\,ds \quad (t > 0)
$$

으로 정의되며, $c$는 $F$의 모든 극보다 오른쪽에 둔다. $t > 0$이면 $e^{st}$는 $\mathrm{Re}\,s \to -\infty$에서 줄어드므로 왼쪽으로 경로를 닫을 수 있고(조르당 보조정리의 변형), 결국

$$
f(t) = \sum_{F\text{의 극}}\mathrm{Res}\big(F(s)e^{st}\big)
$$

이다. $F = 1/(s - a)$이면 유수가 $e^{at}$이다. **극 하나가 지수 함수 하나**이다. 극의 실수부는 커지거나 줄어드는 빠르기, 허수부는 진동의 각진동수이다.

#### 예제 7 — 감쇠 진동의 초기값 문제

$\ddot y + 2\dot y + 5y = 0$, $y(0) = 1$, $\dot y(0) = 0$을 라플라스 변환으로 푸시오.

**풀이**
1. 변환: $(s^2Y - s) + 2(sY - 1) + 5Y = 0$
2. 정리: $Y = \dfrac{s + 2}{s^2 + 2s + 5} = \dfrac{(s + 1) + 1}{(s + 1)^2 + 4}$
3. $s$ 이동 법칙과 변환표: $\dfrac{s + 1}{(s + 1)^2 + 4} \to e^{-t}\cos2t$, $\dfrac{1}{(s + 1)^2 + 4} \to \dfrac12e^{-t}\sin2t$
4. 답: $y(t) = e^{-t}\left(\cos2t + \dfrac12\sin2t\right)$

**점검** $y(0) = 1$, $\dot y(0) = -1 + 1 = 0$. 극 $s = -1 \pm 2i$는 준비 운동 Q2의 특성근과 같다. 분모 $s^2 + 2s + 5$가 곧 특성 다항식이기 때문이다.

#### 전달 함수 — 계의 성질을 한 함수에

초기 조건이 모두 0인 선형 계 $a\ddot y + b\dot y + cy = x(t)$를 변환하면 $(as^2 + bs + c)Y = X$이다.

$$
Y(s) = H(s)\,X(s), \qquad H(s) = \frac{1}{as^2 + bs + c}
$$

$H(s)$를 **전달 함수(transfer function)** 라 한다. 입력 $X$가 무엇이든 계를 대표하는 것은 $H$ 하나이다.

| $H(s)$에서 읽는 것 | 뜻 |
|---|---|
| 극의 위치 | 계의 고유 운동. 모든 극이 왼쪽 반평면($\mathrm{Re}\,s < 0$)이면 **안정** |
| 극의 허수부·실수부 | 감쇠 진동의 $\omega_\mathrm{d}$와 $\gamma$ |
| $h(t) = \mathcal{L}^{-1}\{H\}$ | **충격 응답**: $x = \delta(t)$이면 $X = 1$, $Y = H$ |
| $\mathcal{L}^{-1}\{H/s\}$ | 계단 응답: $x = \Theta(t)$ |
| $H(-i\omega)$ | 진동수 응답: 사인꼴 구동의 정상 상태 진폭과 위상($e^{i\omega t}$로 쓴 수학 도구 6의 복소 진폭은 $H(i\omega)$, 곧 이것의 켤레) |

<!-- 그림 요청: s 평면의 극 위치와 충격 응답의 대응 도표. 가운데에 s 평면(가로축 Re s, 세로축 Im s, 범위 −3~+1, −3~+3)을 그리고 다섯 위치에 × 표: (−2, 0), (−0.5, ±2), (0, ±2), (+0.5, ±2), (−1, 0)·(−3, 0) 쌍. 각 × 표에서 화살표로 작은 시간 그래프를 잇는다: 지수 감쇠, 감쇠 진동, 일정 진폭 진동, 커지는 진동, 두 지수의 합. 왼쪽 반평면은 연한 초록 '안정', 오른쪽은 연한 빨강 '불안정'으로 칠한다. -->

#### 예제 8 — RLC 회로의 계단 응답

$L = 10\ \mathrm{mH}$, $C = 1.0\ \mu\mathrm{F}$, $R = 50\ \Omega$인 직렬 회로에 $t = 0$에 $V_0 = 5.0\ \mathrm{V}$의 직류 전원을 연결했다(처음 전하와 전류는 0).
(1) 입력 전압에 대한 축전기 전압의 전달 함수와 그 극을 구하시오.
(2) 축전기 전압 $v_C(t)$를 구하시오.
(3) $v_C$의 최댓값과 그 시각을 구하시오.

**풀이**
(1) $L\ddot q + R\dot q + q/C = v_\text{in}$, $v_C = q/C$이므로
$$
H(s) = \frac{1}{LCs^2 + RCs + 1} = \frac{\omega_0^2}{s^2 + 2\gamma s + \omega_0^2}
$$
$\omega_0 = 1/\sqrt{LC} = 1.0\times10^4\ \mathrm{s^{-1}}$, $\gamma = R/2L = 2.5\times10^3\ \mathrm{s^{-1}}$. 극 $s = -\gamma \pm i\omega_\mathrm{d}$, $\omega_\mathrm{d} = \sqrt{\omega_0^2 - \gamma^2} = 9.68\times10^3\ \mathrm{s^{-1}}$.
(2) $V_C(s) = \dfrac{V_0}{s}H(s)$를 부분 분수로 나누면
$$
V_C(s) = V_0\left[\frac1s - \frac{s + \gamma}{(s + \gamma)^2 + \omega_\mathrm{d}^2} - \frac{\gamma}{(s + \gamma)^2 + \omega_\mathrm{d}^2}\right]
$$
$$
v_C(t) = V_0\left[1 - e^{-\gamma t}\left(\cos\omega_\mathrm{d}t + \frac{\gamma}{\omega_\mathrm{d}}\sin\omega_\mathrm{d}t\right)\right]
$$
(3) $\dot v_C = V_0\dfrac{\omega_0^2}{\omega_\mathrm{d}}e^{-\gamma t}\sin\omega_\mathrm{d}t$이므로 첫 극대는 $t = \pi/\omega_\mathrm{d} = 324\ \mu\mathrm{s}$. 그때 $v_C = V_0(1 + e^{-\gamma\pi/\omega_\mathrm{d}}) = 5.0\times(1 + 0.444) = 7.2\ \mathrm{V}$.

**점검** $t \to \infty$에서 $v_C \to V_0$(축전기가 전원 전압까지 충전). $R$이 커져 $\gamma \to \omega_0$이면 넘침이 사라진다(임계 감쇠, $R = 2\sqrt{L/C} = 200\ \Omega$). 전원보다 44 % 높은 전압이 순간적으로 걸린다는 것은 회로 설계에서 중요한 정보이다. 품질 인자는 $Q = \omega_0/2\gamma = 2.0$이다.

#### ✔ 바로 확인

1. $\mathcal{L}\{e^{-2t}\sin3t\}$는?
2. $F(s) = \dfrac{3}{s(s + 3)}$의 역변환은?
3. (O/X) 전달 함수의 극 가운데 하나가 $s = +0.1 + 5i$이면 계는 안정하다.
4. 빈칸: 충격 $\delta(t)$의 라플라스 변환은 (    )이므로, 전달 함수의 역변환은 충격 응답이다.

<details>
<summary>정답</summary>

1. $\dfrac{3}{(s + 2)^2 + 9}$
2. $1 - e^{-3t}$ — $\dfrac1s - \dfrac{1}{s + 3}$.
3. X — 실수부가 양수이므로 진폭이 $e^{0.1t}$로 커진다.
4. 1

</details>

### ⑥ 합성곱 — 입력을 충격으로 쪼개어 응답을 겹친다

#### 생각 — 선형성과 시간 불변성

선형 계에 입력 $x(t)$가 들어온다고 하자. 입력을 폭 $d\tau$인 얇은 조각으로 자르면, 시각 $\tau$의 조각은 크기 $x(\tau)d\tau$인 충격이다. 계가 **시간에 따라 변하지 않으면** 이 충격의 응답은 충격 응답 $h$를 $\tau$만큼 늦춘 $h(t - \tau)x(\tau)d\tau$이고, **선형**이면 조각들의 응답을 더하면 된다.

$$
y(t) = \int_0^t h(t - \tau)\,x(\tau)\,d\tau \equiv (h * x)(t)
$$

이것이 **합성곱(convolution)** 이다. 적분 위끝이 $t$인 것은 아직 들어오지 않은 입력($\tau > t$)은 영향을 줄 수 없고($h(t - \tau) = 0$), 입력이 $t = 0$에 시작하기 때문이다. 변수를 $\tau' = t - \tau$로 바꾸면 $h * x = x * h$이다. 수학 도구 6에서는 측정된 스펙트럼 = 참 스펙트럼 $*$ 기기 함수로 합성곱을 만났다. 여기서는 '응답 = 충격 응답 $*$ 입력'으로 읽는다.

#### 합성곱 정리

$$
\mathcal{L}\{f * g\} = F(s)\,G(s)
$$

**유도** 
$$
\begin{aligned}
\mathcal{L}\{f * g\} &= \int_0^\infty e^{-st}\int_0^t f(\tau)g(t - \tau)\,d\tau\,dt \\
&= \int_0^\infty f(\tau)\int_\tau^\infty e^{-st}g(t - \tau)\,dt\,d\tau
\end{aligned}
$$
(적분 순서를 바꾸었다. 영역 $0 \le \tau \le t$를 $\tau$부터 보면 $t$는 $\tau$에서 $\infty$까지이다.) 안쪽에서 $u = t - \tau$로 치환하면 $e^{-s\tau}G(s)$가 나오므로 전체는 $F(s)G(s)$이다.

이로써 ⑤의 $Y = HX$가 시간 영역에서는 $y = h * x$라는 것이 확인된다. 복잡한 입력에 대해 미분방정식을 매번 새로 풀 필요가 없다. $h$ 하나만 구해 두면 된다.

#### 예제 9 — RC 저역 통과 회로와 사각 펄스

시간 상수 $\tau_0 = RC = 1.0\ \mathrm{ms}$인 RC 회로($\tau_0\dot y + y = x$, $y$: 축전기 전압)에 높이 $V_0 = 5.0\ \mathrm{V}$, 폭 $T = 2.0\ \mathrm{ms}$인 사각 펄스를 넣었다.
(1) 충격 응답 $h(t)$를 구하시오.
(2) 합성곱으로 $y(t)$를 구하시오.
(3) $t = 2.0\ \mathrm{ms}$와 $3.0\ \mathrm{ms}$에서의 $y$를 구하고, 라플라스 변환으로 같은 결과를 확인하시오.

**풀이**
(1) $H = \dfrac{1}{1 + \tau_0s}$이므로 $h(t) = \dfrac{1}{\tau_0}e^{-t/\tau_0}\Theta(t)$.
(2) $0 \le t \le T$: $y = \displaystyle\int_0^t\frac{V_0}{\tau_0}e^{-(t - \tau)/\tau_0}d\tau = V_0\left(1 - e^{-t/\tau_0}\right)$
$t > T$: 입력이 $[0, T]$에만 있으므로
$$
y = \int_0^T\frac{V_0}{\tau_0}e^{-(t - \tau)/\tau_0}d\tau = V_0\left(1 - e^{-T/\tau_0}\right)e^{-(t - T)/\tau_0}
$$
(3) $y(2.0\ \mathrm{ms}) = 5.0(1 - e^{-2}) = 4.3\ \mathrm{V}$, $y(3.0\ \mathrm{ms}) = 4.32\times e^{-1} = 1.6\ \mathrm{V}$.
라플라스: $X = V_0\dfrac{1 - e^{-sT}}{s}$, $Y = HX = V_0\left[\dfrac1s - \dfrac{1}{s + 1/\tau_0}\right](1 - e^{-sT})$. $e^{-sT}$ 항은 시간 지연 법칙으로 같은 함수를 $T$만큼 늦춘 것이므로, $t > T$에서 $y = V_0(1 - e^{-t/\tau_0}) - V_0(1 - e^{-(t - T)/\tau_0})$이 되어 (2)와 같다.

**의미** 출력은 입력을 시간 $\tau_0$ 정도로 '번지게' 한 것이다. 펄스가 $\tau_0$보다 훨씬 짧으면 출력은 펄스 모양을 잃고 넓이 $V_0T$에 비례하는 충격 응답 꼴이 된다. 검출기의 응답 시간보다 짧은 신호는 모양을 잴 수 없고 넓이만 잴 수 있다는 뜻이다.

<!-- 그림 요청: 예제 9의 입력과 출력. 가로축 t(ms) 0~6, 세로축 전압(V) 0~5.5. 입력 사각 펄스(검은 점선, 0~2 ms에서 5 V)와 출력 y(t)(파란 실선): 0~2 ms에서 5(1 − e^{−t/1}), 2 ms 이후 4.32 e^{−(t−2)/1}. t = 2 ms(4.32 V)와 t = 3 ms(1.59 V)에 점 표시. 위쪽 작은 삽화로 입력을 얇은 막대 여러 개로 자르고 각 막대가 만드는 지수 꼬리(회색 얇은 선)가 겹쳐 파란 곡선이 되는 모습. -->

<!-- 시뮬레이션 요청: 합성곱과 충격 응답 탐색기. 왼쪽에서 충격 응답 h(t)를 고른다(1차 계: 시간 상수 τ 슬라이더 0.1~5 / 2차 계: ω₀ 슬라이더 1~10, 감쇠 γ 슬라이더 0~10). 오른쪽에서 입력 x(t)를 고른다(사각 펄스 폭 T 슬라이더, 계단, 경사, 사인파 진동수 슬라이더, 마우스로 직접 그리기). 화면 위쪽은 x(τ)와 뒤집어 옮긴 h(t − τ)를 함께 그리고 겹친 넓이를 칠하며, 시각 t 슬라이더를 움직이면 아래쪽에 y(t) = (h * x)(t) 곡선이 한 점씩 그려진다. 2차 계에서는 s 평면의 극 위치도 작은 창에 함께 보여 준다. -->

#### ✔ 바로 확인

1. $\Theta(t) * \Theta(t)$를 계산하시오($t > 0$).
2. (O/X) 합성곱 $f * g$와 $g * f$는 일반적으로 다르다.
3. $\mathcal{L}\{e^{-t} * e^{-2t}\}$를 쓰고, 역변환하여 $e^{-t} * e^{-2t}$를 구하시오.

<details>
<summary>정답</summary>

1. $\int_0^t 1\,d\tau = t$ — 변환하면 $1/s^2$.
2. X — 변수를 바꾸면 같다.
3. $\dfrac{1}{(s + 1)(s + 2)}$, 역변환 $e^{-t} - e^{-2t}$.

</details>

### ⑦ 그린 함수 Ⅰ — 감쇠 진동자의 충격 응답과 인과율

#### 그린 함수의 정의

선형 미분 연산자 $\hat L$과 원천 $f$가 있는 방정식 $\hat Lu = f$를 생각하자. 원천이 한 점(한 순간)에 모인 델타 함수일 때의 해

$$
\hat L\,G(x, x') = \delta(x - x')
$$

를 **그린 함수(Green's function)** 라 한다. 그러면 임의의 원천은 델타 함수의 겹침 $f(x) = \int f(x')\delta(x - x')dx'$이므로(거르기 성질), 선형성에 의해

$$
u(x) = \int G(x, x')\,f(x')\,dx'
$$

이다. ⑥의 합성곱은 시간 불변인 계에서 $G(t, t') = h(t - t')$인 특별한 경우였다. 그린 함수는 그것을 공간과 경계 조건이 있는 문제까지 넓힌 것이다.

#### 감쇠 진동자의 그린 함수 — 라플라스 변환으로

$$
m\left(\ddot x + 2\gamma\dot x + \omega_0^2x\right) = F(t), \qquad \gamma = \frac{b}{2m}
$$

(수학 도구 4 '감쇠 진동'의 기호). $F = \delta(t)$이고 처음에 정지해 있으면 $m(s^2 + 2\gamma s + \omega_0^2)G(s) = 1$이므로, 과소 감쇠($\gamma < \omega_0$)에서

$$
\boxed{\;\begin{aligned} G(t) &= \frac{\Theta(t)}{m\omega_\mathrm{d}}\,e^{-\gamma t}\sin\omega_\mathrm{d}t \\ \omega_\mathrm{d} &= \sqrt{\omega_0^2 - \gamma^2} \end{aligned}\;}
$$

**물리적 확인** 충격량 1을 받은 순간 위치는 그대로($x = 0$)이고 속도만 $1/m$이 된다. 그 뒤로는 힘이 없으므로, $x(0) = 0$, $\dot x(0) = 1/m$인 자유 감쇠 진동이 바로 위 식이다. 임계 감쇠면 $G = \Theta(t)\,te^{-\omega_0t}/m$이다.

그러면 임의의 힘에 대한 응답(처음에 정지)은

$$
x(t) = \int_{-\infty}^{t}G(t - t')\,F(t')\,dt'
$$

이다. 위끝이 $t$인 것이 "원인이 결과보다 먼저"라는 **인과율**이다.

#### 같은 결과를 푸리에 변환과 유수로 — 극의 위치가 인과율이다

STEP 2의 약속($d/dt \to -i\omega$)으로 방정식을 변환하면 $m(-\omega^2 - 2i\gamma\omega + \omega_0^2)\tilde G = 1$이다.

$$
\tilde G(\omega) = \frac{1}{m(\omega_0^2 - \omega^2 - 2i\gamma\omega)} = \frac{-1}{m(\omega - \omega_1)(\omega - \omega_2)}
$$

수학 도구 4의 공명 곡선이 바로 이 $\lvert\tilde G\rvert$이다. 두 극 $\omega_{1,2} = \pm\omega_\mathrm{d} - i\gamma$는 모두 **아래쪽 반평면**에 있다. 이제 역변환 $G(t) = \dfrac{1}{2\pi}\displaystyle\int\tilde G\,e^{-i\omega t}d\omega$를 ④의 규칙("$e^{-i\omega t}$가 줄어드는 쪽으로 닫는다")으로 계산한다.

- $t < 0$: $e^{-i\omega t}$는 위쪽 반평면에서 줄어든다. 위로 닫으면 안에 극이 없으므로 $G = 0$.
- $t > 0$: 아래로 닫는다(시계 방향, $-2\pi i$). 두 유수의 합은
$$
\begin{aligned} &-\frac{1}{m}\cdot\frac{e^{-i\omega_1t} - e^{-i\omega_2t}}{\omega_1 - \omega_2} \\ &\quad = \frac{i}{m\omega_\mathrm{d}}e^{-\gamma t}\sin\omega_\mathrm{d}t \end{aligned}
$$
이고, $\dfrac{-2\pi i}{2\pi}$를 곱하면 위의 $G(t)$가 그대로 나온다.

> [!IMPORTANT]
> **인과율 ⟺ 응답 함수의 극이 모두 아래쪽 반평면** ($e^{-i\omega t}$ 약속)
> 감쇠($\gamma > 0$)가 극을 실수축 아래로 끌어내리고, 그 덕분에 $t < 0$의 응답이 0이 된다. 감쇠가 없는 이상적인 진동자는 극이 실수축 위에 놓여 역변환이 정해지지 않는다. 이때는 '아주 작은 감쇠'를 넣어 극을 $\omega = \pm\omega_0 - i\epsilon$으로 내려 놓고 $\epsilon \to 0$으로 보낸다. 이것이 인과적(지연) 그린 함수를 고르는 **$i\epsilon$ 처방**이다.

<!-- 그림 요청: 진동자 그린 함수의 역푸리에 변환 경로 두 패널. 복소 ω 평면에 극 ω₁ = ω_d − iγ, ω₂ = −ω_d − iγ (× 표, ω_d = 2, γ = 0.5 로 그린다). 왼쪽 패널 't < 0': 실수축 + 위쪽 큰 반원(반시계), 안에 극 없음, "G = 0". 오른쪽 패널 't > 0': 실수축 + 아래쪽 큰 반원(시계 방향 화살표), 두 극이 안에 들어옴, "G = e^{−γt} sin(ω_d t)/(mω_d)". 아래에 G(t) 그래프(t: −2~10, t < 0 에서 0, t > 0 에서 감쇠 사인, ω_d = 2, γ = 0.5). -->

#### 예제 10 — 망치로 친 진동자와 갑자기 켠 힘

$m = 0.20\ \mathrm{kg}$, $k = 80\ \mathrm{N/m}$, $b = 0.40\ \mathrm{kg/s}$인 진동자가 정지해 있다.
(1) $t = 0$에 충격량 $J = 0.10\ \mathrm{N\cdot s}$를 주었다. $x(t)$와 첫 극대의 시각·변위를 구하시오.
(2) 대신 $t = 0$부터 일정한 힘 $F_0 = 2.0\ \mathrm{N}$을 계속 가했다. 그린 함수의 적분으로 $x(t)$를 구하시오.

**풀이**
$\omega_0 = \sqrt{k/m} = 20\ \mathrm{s^{-1}}$, $\gamma = b/2m = 1.0\ \mathrm{s^{-1}}$, $\omega_\mathrm{d} = \sqrt{399} = 19.97\ \mathrm{s^{-1}}$.
(1) $x = JG(t) = \dfrac{J}{m\omega_\mathrm{d}}e^{-\gamma t}\sin\omega_\mathrm{d}t$, $\dfrac{J}{m\omega_\mathrm{d}} = \dfrac{0.10}{0.20\times19.97} = 2.50\times10^{-2}\ \mathrm{m}$. $\dot x = 0$에서 $\tan\omega_\mathrm{d}t = \omega_\mathrm{d}/\gamma$, 곧 $t = 76\ \mathrm{ms}$이고 그때 $x = 2.3\ \mathrm{cm}$.
(2) $u = t - t'$로 바꾸면
$$
x(t) = \frac{F_0}{m\omega_\mathrm{d}}\int_0^t e^{-\gamma u}\sin\omega_\mathrm{d}u\,du
$$
$\int_0^te^{-\gamma u}\sin\omega_\mathrm{d}u\,du = \mathrm{Im}\displaystyle\int_0^te^{(-\gamma + i\omega_\mathrm{d})u}du$를 계산하고 $m\omega_0^2 = k$를 쓰면
$$
x(t) = \frac{F_0}{k}\left[1 - e^{-\gamma t}\left(\cos\omega_\mathrm{d}t + \frac{\gamma}{\omega_\mathrm{d}}\sin\omega_\mathrm{d}t\right)\right]
$$
최종 변위는 $F_0/k = 2.5\ \mathrm{cm}$이다.

**점검** (2)는 예제 8의 RLC 계단 응답과 **같은 식**이다($v_C/V_0 \leftrightarrow x/(F_0/k)$). 계단 응답은 충격 응답의 적분이기 때문이다($\Theta' = \delta$). $t \to \infty$에서 용수철의 정적 변위 $F_0/k$로 가는 것도 맞다. 임의의 모양의 힘, 예컨대 주기적인 구동력도 같은 적분으로 처리하며, 고전역학의 「진동」에서 과도 해와 정상 상태 해를 이 방법으로 함께 다룬다.

#### ✔ 바로 확인

1. 빈칸: 그린 함수는 원천이 (    ) 함수일 때의 해이다.
2. (O/X) $e^{-i\omega t}$ 약속에서 응답 함수의 극이 위쪽 반평면에 있으면, 그 계는 원인보다 먼저 반응하는 셈이 된다.
3. 감쇠가 없는($\gamma = 0$) 진동자의 그린 함수를 쓰시오.

<details>
<summary>정답</summary>

1. 델타
2. O — 위로 닫는 $t < 0$에서 유수가 생겨 $G \ne 0$이 된다.
3. $G = \dfrac{\Theta(t)}{m\omega_0}\sin\omega_0t$

</details>

### ⑧ 그린 함수 Ⅱ — 푸아송 방정식과 파동 방정식의 지연 해

#### 푸아송 방정식 — 점원천의 퍼텐셜

$\nabla^2G = \delta^3(\mathbf{r} - \mathbf{r}')$, 무한히 먼 곳에서 $G \to 0$인 그린 함수를 구하자. $R = \lvert\mathbf{r} - \mathbf{r}'\rvert$로 둔다.

1. **대칭**: 원천이 한 점이고 경계가 무한히 멀므로 $G$는 $R$에만 의존한다.
2. **원천 밖**($R > 0$): $\nabla^2G = \dfrac{1}{R^2}\dfrac{d}{dR}\left(R^2\dfrac{dG}{dR}\right) = 0$에서 $G = A/R$ (+상수 0).
3. **원천을 감싸는 공**에서 발산 정리(수학 도구 3)를 쓰면 $\oint\nabla G\cdot d\mathbf{a} = \int\delta^3\,dV = 1$. 왼쪽은 $-\dfrac{A}{R^2}\cdot4\pi R^2 = -4\pi A$이므로 $A = -\dfrac{1}{4\pi}$.

$$
G(\mathbf{r}, \mathbf{r}') = -\frac{1}{4\pi\lvert\mathbf{r} - \mathbf{r}'\rvert}
$$

전위의 푸아송 방정식 $\nabla^2\phi = -\rho/\varepsilon_0$에 쓰면 $\phi = \int G\,(-\rho/\varepsilon_0)\,dV'$, 곧

$$
\phi(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf{r}')}{\lvert\mathbf{r} - \mathbf{r}'\rvert}\,dV'
$$

쿨롱 법칙이 그린 함수의 겹침이라는 것이 드러난다. 예제 6에서 $\mu \to 0$으로 얻은 $1/(4\pi r)$이 같은 그린 함수의 $q$ 공간 표현이다($-\nabla^2 \to q^2$). 차원에 따라 그린 함수의 모양이 다르다.

| 차원 | $\nabla^2G = \delta$의 해 | 물리 예 |
|---|---|---|
| 1 | $\tfrac12\lvert x - x'\rvert$ | 무한히 넓은 대전 평면(전위가 거리에 비례) |
| 2 | $\dfrac{1}{2\pi}\ln R$ | 무한히 긴 선전하(①의 $\ln z$) |
| 3 | $-\dfrac{1}{4\pi R}$ | 점전하, 점질량의 중력 퍼텐셜 |

**경계가 있으면** 경계 조건을 맞추도록 라플라스 방정식의 해를 더한다. 접지된 도체 평면 앞의 점전하에서 '거울 전하'를 놓는 영상 전하법이 바로 그 해를 찾는 요령이며, 전자기학의 「전위를 구하는 방법」에서 다룬다. 아래 예제는 1차원에서 경계 조건이 있는 그린 함수를 직접 구성한다.

#### 예제 11 — 팽팽한 줄에 매단 추: 경계가 있는 그린 함수

길이 $L$인 줄이 장력 $T$로 양 끝 $x = 0, L$에 고정되어 있다. 작은 처짐 $y(x)$는 $-Ty'' = w(x)$($w$: 길이당 아래 방향 하중)를 따른다.
(1) $-G'' = \delta(x - x')$, $G(0) = G(L) = 0$인 그린 함수를 구하시오.
(2) $L = 2.0\ \mathrm{m}$, $T = 50\ \mathrm{N}$인 줄의 가운데에 질량 $0.10\ \mathrm{kg}$인 추를 달았을 때 가운데의 처짐은?
(3) 하중이 고르게 $w$일 때 $y(x)$를 구하시오.

**풀이**
(1) $x \ne x'$에서 $G'' = 0$이므로 $G$는 직선이다. 경계 조건을 맞추면 $x < x'$에서 $G = Ax$, $x > x'$에서 $G = B(L - x)$. $x = x'$에서 연속($Ax' = B(L - x')$)이고, $-G''= \delta$를 $x'$ 둘레에서 적분하면 기울기가 $-1$만큼 꺾인다: $-B - A = -1$. 풀면
$$
G(x, x') = \frac{x_<\,(L - x_>)}{L}
$$
($x_<$, $x_>$: $x$와 $x'$ 가운데 작은 것과 큰 것.)
(2) $y = \dfrac{P}{T}G(x, L/2)$, $P = 0.10\times9.80 = 0.98\ \mathrm{N}$. 가운데: $G(L/2, L/2) = L/4$이므로 $y = \dfrac{0.98\times0.50}{50} = 9.8\times10^{-3}\ \mathrm{m} \approx 1\ \mathrm{cm}$.
(3) $y = \dfrac{w}{T}\displaystyle\int_0^LG\,dx'$를 $x' < x$와 $x' > x$로 나누어 적분하면
$$
\begin{aligned}
y &= \frac{w}{T}\left[\int_0^x\frac{x'(L - x)}{L}dx' + \int_x^L\frac{x(L - x')}{L}dx'\right] \\
&= \frac{w}{T}\cdot\frac{x^2(L - x) + x(L - x)^2}{2L} = \frac{w\,x(L - x)}{2T}
\end{aligned}
$$

**점검** (3)을 두 번 미분하면 $-Ty'' = w$이고 양 끝에서 0이다. (2)의 줄 모양은 추에서 꺾인 두 직선(삼각형)이며, 꺾임의 크기 $P/T$는 추에서 힘의 연직 성분이 균형을 이룬다는 조건과 같다. 그린 함수의 '기울기 꺾임 조건'이 곧 점하중에서의 힘의 균형이다.

#### 파동 방정식 Ⅰ — 1차원: 망치로 친 줄

선밀도 $\mu_s$, 장력 $T$인 줄의 한 점을 순간적으로 쳤다: $\mu_su_{tt} - Tu_{xx} = J\,\delta(x)\,\delta(t)$, $c = \sqrt{T/\mu_s}$.

1. $x$에 대해 푸리에 변환($u = \frac{1}{2\pi}\int\tilde u(q, t)e^{iqx}dq$)하면 파수 $q$마다 진동자 방정식 $\tilde u_{tt} + c^2q^2\tilde u = (J/\mu_s)\delta(t)$가 된다.
2. ⑦의 결과($\gamma = 0$, $\omega_0 = cq$, $m = 1$): $\tilde u = \dfrac{J}{\mu_s}\Theta(t)\dfrac{\sin cqt}{cq}$.
3. 수학 도구 6 '대표적인 변환 쌍'의 사각 펄스 ↔ sinc를 거꾸로 쓰면, $\dfrac{\sin cqt}{cq}$는 폭 $2ct$, 높이 $\dfrac{1}{2c}$인 사각 함수의 변환이다.

$$
u(x, t) = \frac{J}{2\mu_sc}\,\Theta(ct - \lvert x\rvert)
$$

친 점에서 양쪽으로 속력 $c$로 넓어지는 **평평한 고원**이 생긴다. 예를 들어 $\mu_s = 0.010\ \mathrm{kg/m}$, $T = 400\ \mathrm{N}$($c = 200\ \mathrm{m/s}$), $J = 2.0\times10^{-3}\ \mathrm{N\cdot s}$이면 높이는 $0.50\ \mathrm{mm}$이고, $2.0\ \mathrm{ms}$ 뒤에는 $\lvert x\rvert < 0.40\ \mathrm{m}$까지 퍼져 있다. 고원의 바깥 경계 $\lvert x\rvert = ct$보다 바깥은 아직 소식이 닿지 않은 곳이다.

#### 파동 방정식 Ⅱ — 3차원 지연 그린 함수

$$
\left(\nabla^2 - \frac{1}{c^2}\frac{\partial^2}{\partial t^2}\right)G = -\delta^3(\mathbf{r})\,\delta(t)
$$

1. **시간에 대해 변환**: $G = \frac{1}{2\pi}\int g(\mathbf{r}, \omega)e^{-i\omega t}d\omega$로 쓰면 $\partial_t^2 \to -\omega^2$이므로 **헬름홀츠 방정식** $(\nabla^2 + k^2)g = -\delta^3(\mathbf{r})$, $k = \omega/c$.
2. **공간에 대해 변환**: $g = \displaystyle\int\frac{d^3q}{(2\pi)^3}\frac{e^{i\mathbf{q}\cdot\mathbf{r}}}{q^2 - k^2}$. 예제 6의 적분에서 $\mu^2 = -k^2$, 곧 $\mu = \mp ik$로 놓은 것이다.
3. **극의 처방**: $q = \pm k$가 실수축 위의 극이므로 처방이 필요하다. ⑦과 같이 $\omega \to \omega + i\epsilon$(극을 아래로)으로 두면 $k \to k + i\epsilon$이고, 예제 6이 성립하려면 $\mathrm{Re}\,\mu > 0$이어야 하므로 $\mu = -i(k + i\epsilon) = \epsilon - ik$를 고른다. 그러면 $e^{-\mu r} \to e^{ikr}$:
$$
g(r, \omega) = \frac{e^{ikr}}{4\pi r} \qquad (\text{나가는 구면파})
$$
4. **시간으로 되돌리기**: $\dfrac{1}{2\pi}\displaystyle\int e^{i\omega r/c}e^{-i\omega t}d\omega = \delta(t - r/c)$ (수학 도구 8 '델타 함수의 푸리에 표현')이므로

$$
\boxed{\;G(\mathbf{r}, t) = \frac{\delta(t - r/c)}{4\pi r}\;}
$$

원점에서 $t = 0$에 '번쩍'한 원천의 영향은 거리 $r$인 곳에 **정확히 $r/c$만큼 늦게**, $1/r$로 약해져서 도착한다. 다른 선택 $\mu = +ik$는 $\delta(t + r/c)$, 곧 원인보다 먼저 도착하는 **앞선(advanced) 해**를 주므로 인과율로 버린다.

일반 원천 $(\nabla^2 - c^{-2}\partial_t^2)\psi = -s(\mathbf{r}, t)$의 해는 그린 함수의 겹침이고, 시간 적분을 델타 함수가 걸러 낸다.

$$
\psi(\mathbf{r}, t) = \int\frac{s\big(\mathbf{r}', t - \lvert\mathbf{r} - \mathbf{r}'\rvert/c\big)}{4\pi\lvert\mathbf{r} - \mathbf{r}'\rvert}\,dV'
$$

원천을 **지연 시각** $t_r = t - \lvert\mathbf{r} - \mathbf{r}'\rvert/c$에서 계산한다는 것이 **지연 해**의 핵심이다. $s = \rho/\varepsilon_0$이면 이것이 전자기학의 지연 퍼텐셜이며, 움직이는 전하의 장과 복사는 전자기학의 「퍼텐셜과 복사」에서 이 식으로부터 유도한다. 정적인 원천이면 지연이 의미가 없어지고 푸아송 방정식의 해(쿨롱 꼴)로 돌아간다.

<!-- 그림 요청: 1차원과 3차원 파동 그린 함수의 비교 세 패널. (가) 1차원: 가로축 x(−1~1 m), u(x, t) 를 t = 1, 2, 3 ms 에 대해 높이 0.5 mm 인 사각 고원(폭 2ct, c = 200 m/s)으로 겹쳐 그림. (나) 3차원: 원점 둘레에 반지름 r = ct 인 얇은 구 껍질(단면은 원 고리)을 t₁ < t₂ < t₃ 세 시각에 그리고, 껍질 안쪽은 비어 있음을 강조("뒤에 남는 것이 없다"). (다) 시공간 도표: 가로축 x, 세로축 ct, 원점에서 뻗는 두 직선 x = ±ct(빛원뿔), 위쪽 원뿔 안을 '지연 해의 영향 영역', 아래쪽은 '앞선 해(버림)'로 회색 표시. -->

> [!TIP]
> 💡 **차원이 다르면 소리가 다르다** 3차원 그린 함수는 얇은 껍질 $\delta(t - r/c)$뿐이어서, 짧은 소리는 지나간 뒤 아무것도 남기지 않는다(그래서 3차원에서 말소리가 또렷하다). 1차원 그린 함수는 고원이 남고, 2차원(수면파)은 껍질 뒤에 꼬리가 길게 끌린다. 돌을 던진 연못의 물결이 한 겹으로 끝나지 않는 까닭이다.

#### ✔ 바로 확인

1. 3차원 푸아송 방정식 $\nabla^2G = \delta^3$의 그린 함수를 쓰시오.
2. 지구에서 달까지는 $3.84\times10^8\ \mathrm{m}$이다. 지구의 전하 분포가 바뀐 소식이 달의 전기장에 나타나기까지 걸리는 시간은?
3. (O/X) 지연 해와 앞선 해는 모두 같은 파동 방정식을 만족한다.

<details>
<summary>정답</summary>

1. $G = -\dfrac{1}{4\pi\lvert\mathbf{r} - \mathbf{r}'\rvert}$
2. $3.84\times10^8/(3.00\times10^8) \approx 1.28\ \mathrm{s}$
3. O — 방정식만으로는 고를 수 없고, 인과율(경계 조건)이 지연 해를 고른다.

</details>

### ⑨ 감마 함수와 베셀 함수 — 계승의 확장과 원통의 고유 함수

#### 감마 함수

수학 도구 2 '적분 기법'에서 $\int_0^\infty x^ne^{-x}dx = n!$을 보았다. 이것을 정수가 아닌 수로 넓힌 것이 **감마 함수(gamma function)** 이다.

$$
\Gamma(x) = \int_0^\infty t^{x - 1}e^{-t}\,dt \qquad (x > 0)
$$

| 성질 | 식 | 근거 |
|---|---|---|
| 점화식 | $\Gamma(x + 1) = x\,\Gamma(x)$ | 부분 적분 |
| 계승 | $\Gamma(n + 1) = n!$, $\Gamma(1) = 1$ | 점화식 반복 |
| 반정수 | $\Gamma(\tfrac12) = \sqrt\pi$, $\Gamma(\tfrac32) = \tfrac{\sqrt\pi}{2}$ | $t = u^2$로 가우스 적분 |
| 음수로 확장 | $\Gamma(x) = \Gamma(x + 1)/x$ | $x = 0, -1, -2, \dots$에서 1차 극 |
| 반사 공식 | $\Gamma(x)\Gamma(1 - x) = \dfrac{\pi}{\sin\pi x}$ | (증명 생략) $x = \tfrac12$이면 $\Gamma(\tfrac12)^2 = \pi$ |

$\Gamma(\tfrac12) = \displaystyle\int_0^\infty t^{-1/2}e^{-t}dt = 2\int_0^\infty e^{-u^2}du = \sqrt\pi$이다. 점화식으로 정의를 넓히면 $\Gamma$는 $0$과 음의 정수에서만 극을 가진 함수가 되며, $x = -n$에서의 유수는 $(-1)^n/n!$이다(③의 언어).

과학에서 감마 함수가 나오는 대표적인 자리는 두 곳이다.

$$
\begin{aligned} \int_0^\infty x^ne^{-ax^2}dx &= \frac{\Gamma\!\left(\frac{n + 1}{2}\right)}{2a^{(n+1)/2}} \\ V_n(R) &= \frac{\pi^{n/2}}{\Gamma\!\left(\frac n2 + 1\right)}R^n \end{aligned}
$$

첫째는 $u = ax^2$로 치환하면 나오며, 맥스웰 속력 분포의 모든 평균이 이 꼴이다. 둘째는 $n$차원 공의 부피이다. 유도는 짧다. $\int e^{-r^2}d^nx = (\sqrt\pi)^n$을 지름 방향으로 쓰면 $S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}dr = S_{n-1}\Gamma(n/2)/2$이므로 겉넓이 계수 $S_{n-1} = 2\pi^{n/2}/\Gamma(n/2)$이고, $V_n = S_{n-1}R^n/n$이다. 통계역학에서 $3N$차원 운동량 공간의 부피로 이상 기체의 상태 수를 셀 때 이 식이 쓰인다(열·통계물리학의 「통계역학의 기초: 미시 상태와 엔트로피」).

#### 예제 12 — 감마 함수 계산

(1) $\Gamma(7/2)$를 구하시오.
(2) $\displaystyle\int_0^\infty x^4e^{-x^2}dx$를 구하시오.
(3) 반지름 1인 2·3·4·10차원 공의 부피를 구하고, 차원이 클 때의 특징을 말하시오.

**풀이**
(1) $\Gamma(\tfrac72) = \tfrac52\cdot\tfrac32\cdot\tfrac12\sqrt\pi = \tfrac{15}{8}\sqrt\pi = 3.323$
(2) $n = 4$, $a = 1$: $\tfrac12\Gamma(\tfrac52) = \tfrac12\cdot\tfrac34\sqrt\pi = \tfrac{3\sqrt\pi}{8} = 0.665$
(3) $V_2 = \pi = 3.142$, $V_3 = \tfrac{4\pi}{3} = 4.189$, $V_4 = \tfrac{\pi^2}{2} = 4.935$, $V_{10} = \tfrac{\pi^5}{120} = 2.550$

**의미** (3)에서 단위 공의 부피는 5차원 근처에서 가장 크고 그 뒤로 줄어든다. 또 $V_n \propto R^n$이므로 반지름의 99 %까지인 안쪽 공의 부피 비는 $0.99^n$이어서, $n = 3N \sim 10^{23}$이면 부피가 사실상 **모두 겉껍질에** 있다. 통계역학에서 "에너지가 $E$ 이하인 상태 수"와 "에너지가 $E$ 근처인 상태 수"를 구별하지 않아도 되는 까닭이다.

#### 원통 좌표와 베셀 방정식

반지름 $a$인 원형 막(북)의 진동 $\nabla^2u = c^{-2}u_{tt}$를 원통 좌표(수학 도구 9 '곡선 좌표계')에서 $u = R(\rho)e^{im\phi}\cos\omega t$로 분리하면($m$은 한 바퀴 돌아 제자리에 오도록 정수, $k = \omega/c$)

$$
\rho^2R'' + \rho R' + (k^2\rho^2 - m^2)R = 0
$$

이고, $x = k\rho$로 두면 **베셀 방정식(Bessel's equation)** $x^2y'' + xy' + (x^2 - m^2)y = 0$이 된다. 수학 도구 4 '급수 해법'처럼 $x^m$부터 시작하는 급수를 넣으면

$$
J_m(x) = \sum_{n=0}^{\infty}\frac{(-1)^n}{n!\,\Gamma(n + m + 1)}\left(\frac x2\right)^{2n + m}
$$

을 얻는다(**제1종 베셀 함수**). 감마 함수가 계수에 나타난다. 두 번째 해 $Y_m$(제2종)은 $x = 0$에서 발산하므로, 원점을 포함하는 막이나 원통 내부에서는 버린다.

| 성질 | 내용 |
|---|---|
| 원점 | $J_0(0) = 1$, $m \ge 1$이면 $J_m(0) = 0$ |
| 큰 $x$ | $J_m(x) \approx \sqrt{\dfrac{2}{\pi x}}\cos\!\left(x - \dfrac{m\pi}{2} - \dfrac{\pi}{4}\right)$ — 진폭이 $1/\sqrt x$로 주는 코사인(⑩) |
| 영점 $j_{mn}$ | $J_0$: 2.405, 5.520, 8.654 / $J_1$: 3.832, 7.016 / $J_2$: 5.136 |
| 직교성 | $\displaystyle\int_0^aJ_m\!\left(\frac{j_{mn}\rho}{a}\right)J_m\!\left(\frac{j_{mn'}\rho}{a}\right)\rho\,d\rho = 0$ ($n \ne n'$), 무게 $\rho$ |
| 적분 표현 | $J_m(x) = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}e^{i(x\sin\theta - m\theta)}d\theta$ |

막의 가장자리가 고정되어 있으면 $J_m(ka) = 0$이므로 $k = j_{mn}/a$, 곧 고유 진동수는

$$
f_{mn} = \frac{j_{mn}\,c}{2\pi a}
$$

이다. 사인 함수의 영점이 $n\pi$로 고르게 놓여 줄의 배음이 정수배인 것과 달리, 베셀 함수의 영점 간격은 고르지 않다(큰 $x$에서 $\pi$에 다가간다). 무게 $\rho$가 붙은 직교성은 수학 도구 8 STEP 5의 슈투름–리우빌 이론에서 예고한 그대로이다. 적분 표현은 원형 구멍의 회절 무늬(에어리 원반, $J_1$)와 진동수 변조 신호의 곁띠 세기에서 베셀 함수가 나오는 까닭이다.

<!-- 그림 요청: 베셀 함수 그래프. 가로축 x 0~15, 세로축 −0.5~1.0. J₀(파랑), J₁(빨강), J₂(초록) 실선. J₀ 의 영점 2.405, 5.520, 8.654, 11.79 와 J₁ 의 영점 3.832, 7.016, 10.17 에 작은 점과 수치 이름표. 점선으로 J₀ 의 점근 꼴 √(2/πx) cos(x − π/4) 를 x = 2~15 구간에 겹쳐 그려, x 가 커질수록 거의 겹침을 보인다. -->

#### 예제 13 — 북의 음높이는 왜 화음이 아닌가

반지름 $a = 0.30\ \mathrm{m}$인 원형 막의 파동 속력이 $c = 100\ \mathrm{m/s}$이다.
(1) 기본 모드 $(m, n) = (0, 1)$의 진동수를 구하시오.
(2) $(1, 1)$, $(2, 1)$, $(0, 2)$ 모드의 진동수와 기본 진동수에 대한 비를 구하시오.
(3) 결과를 줄의 배음과 비교하시오.

**풀이**
(1) $f_{01} = \dfrac{2.405\times100}{2\pi\times0.30} = 128\ \mathrm{Hz}$
(2) $f_{11} = 128\times\dfrac{3.832}{2.405} = 203\ \mathrm{Hz}$ (비 1.59), $f_{21} = 272\ \mathrm{Hz}$ (2.14), $f_{02} = 293\ \mathrm{Hz}$ (2.30)
(3) 줄은 1 : 2 : 3 : …의 정수비여서 배음이 기본음과 어울려 뚜렷한 음높이를 준다. 원형 막은 1 : 1.59 : 2.14 : 2.30으로 정수비가 아니어서 음높이가 모호한 '타악기 소리'가 난다.

**점검** $(m, n)$ 모드는 $m$개의 지름 마디선과 (가장자리를 빼고) $n - 1$개의 원 마디선을 가진다. $(0, 2)$의 원 마디선은 $\rho = a\cdot2.405/5.520 = 0.44a$에 있다. 팀파니는 공기의 부하와 막의 성질을 이용해 몇몇 모드의 비를 거의 정수비로 맞춘 악기이다.

<!-- 그림 요청: 원형 막의 네 모드 (0,1), (1,1), (2,1), (0,2) 를 위에서 본 그림 네 개. 각 원판을 J_m(j_{mn}ρ/a) cos(mφ) 의 부호로 칠한다(양: 빨강, 음: 파랑, 진하기는 크기). 마디선은 검은 선: (1,1) 은 지름 1개, (2,1) 은 서로 수직인 지름 2개, (0,2) 는 반지름 0.44a 인 원 1개. 각 그림 아래에 모드 이름과 진동수 비(1, 1.59, 2.14, 2.30). -->

#### ✔ 바로 확인

1. $\Gamma(5)$와 $\Gamma(\tfrac32)$의 값은?
2. 빈칸: 원통 좌표에서 라플라시안을 변수 분리하면 지름 방향에서 (    ) 방정식이 나온다.
3. (O/X) 원형 막의 고유 진동수는 기본 진동수의 정수배이다.

<details>
<summary>정답</summary>

1. $\Gamma(5) = 4! = 24$, $\Gamma(\tfrac32) = \tfrac{\sqrt\pi}{2} \approx 0.886$
2. 베셀
3. X — 베셀 함수의 영점 비(1 : 1.59 : 2.14 : …)를 따른다.

</details>

### ⑩ 안장점 근사 맛보기 — 봉우리 하나가 적분을 정한다

#### 라플라스 방법 되짚기

수학 도구 2 STEP 5에서 큰 매개변수 $N$이 지수에 있는 적분은 봉우리 근처만 보면 된다는 **라플라스 방법**을 맛보았다. $f(t)$가 $t_0$에서 최대이면 $f \approx f(t_0) + \tfrac12f''(t_0)(t - t_0)^2$으로 바꾸어 가우스 적분을 한다.

$$
\int e^{Nf(t)}dt \approx e^{Nf(t_0)}\sqrt{\frac{2\pi}{N\lvert f''(t_0)\rvert}}
$$

**감마 함수에 적용** $\Gamma(N + 1) = \int_0^\infty t^Ne^{-t}dt$에서 $t = Nu$로 두면 $N^{N+1}\int_0^\infty e^{N(\ln u - u)}du$이다. $f(u) = \ln u - u$는 $u = 1$에서 최대이고 $f(1) = -1$, $f''(1) = -1$이므로

$$
\Gamma(N + 1) \approx \sqrt{2\pi N}\,N^Ne^{-N}
$$

정밀한 스털링 공식이다. 상대 오차는 약 $1/(12N)$이다.

#### 복소수로 넓히면 — 정류 위상과 안장점

지수가 순허수인 진동 적분 $\int g(t)e^{iN\phi(t)}dt$에서는 $\phi$가 빨리 변하는 곳의 기여가 진동으로 상쇄되고, **위상이 정류하는 점**($\phi'(t_0) = 0$) 근처만 남는다. 같은 가우스 적분(복소 계수)을 하면

$$
\int g(t)e^{iN\phi(t)}dt \approx g(t_0)\,e^{iN\phi(t_0)}\sqrt{\frac{2\pi}{N\lvert\phi''(t_0)\rvert}}\;e^{\pm i\pi/4}
$$

이다(부호는 $\phi''$의 부호). 더 일반적으로 지수가 복소 함수일 때는, 코시 정리(②)로 적분 경로를 변형해 지수 함수의 **안장점**($f'(z_0) = 0$)을 '가장 가파른 내리막' 방향으로 지나게 한 뒤 그 근처만 적분한다. 이것이 **안장점 근사**(최급 하강법)이다. 복소 평면에서 해석 함수의 실수부는 조화 함수여서 진짜 극대가 없고(①) 안장만 있기 때문에 '안장점'이라는 이름이 붙었다.

**베셀 함수에 적용** $J_0(x) = \dfrac{1}{\pi}\displaystyle\int_0^\pi\cos(x\sin\theta)\,d\theta = \mathrm{Re}\,\frac1\pi\int_0^\pi e^{ix\sin\theta}d\theta$에서 $\phi = \sin\theta$는 $\theta = \pi/2$에서 정류하고 $\phi'' = -1$이다.

$$
J_0(x) \approx \mathrm{Re}\left[\frac1\pi e^{ix}\sqrt{\frac{2\pi}{x}}e^{-i\pi/4}\right] = \sqrt{\frac{2}{\pi x}}\cos\!\left(x - \frac\pi4\right)
$$

⑨의 표에 있던 점근 꼴이 이렇게 나온다.

#### 예제 14 — 근사의 정확도

(1) $10! = 3628800$을 $\sqrt{2\pi N}N^Ne^{-N}$으로 어림하고 상대 오차를 구하시오.
(2) $J_0(10) = -0.2459$를 점근 꼴로 어림하고 비교하시오.

**풀이**
(1) $\sqrt{20\pi}\times10^{10}\times e^{-10} = 3.599\times10^6$. 상대 오차 $(3.629 - 3.599)/3.629 = 0.83\ \%$로, $1/(12N) = 0.83\ \%$와 맞는다.
(2) $\sqrt{2/(10\pi)}\cos(10 - \pi/4) = 0.2523\times(-0.9780) = -0.2468$. 오차 약 $0.3\ \%$.

**의미** 둘 다 '큰 매개변수'가 10에 불과한데도 1 % 안쪽으로 맞는다. 통계역학의 $N \sim 10^{23}$에서는 사실상 정확하다. 양자역학에서는 플랑크 상수가 작다는 것이 '큰 매개변수 $1/\hbar$'가 되어, 정류 위상 근사가 고전 역학의 경로(작용이 정류하는 경로)를 골라낸다(STEP 5, 고전역학의 「변분 원리와 라그랑주 역학」).

#### ✔ 바로 확인

1. (O/X) 라플라스 방법에서 적분값은 주로 피적분 함수의 최댓값 근처에서 정해진다.
2. $\Gamma(N + 1)$의 라플라스 방법에서 봉우리는 $t = $ (    )에 있다.
3. 스털링 공식 $\sqrt{2\pi N}N^Ne^{-N}$으로 어림한 $5!$은 약 얼마인가?

<details>
<summary>정답</summary>

1. O
2. $N$ — $t^Ne^{-t}$의 최대.
3. 약 118 (참값 120, 오차 1.7 %)

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| $\lvert z\rvert^2$이나 $\mathrm{Re}\,z$처럼 매끄러운 함수는 해석적이다 | 복소 미분은 모든 방향의 극한이 같아야 한다. $\bar z$가 들어 있으면 코시–리만 조건이 깨진다 | 해석성은 $x$, $y$에 대한 매끄러움보다 훨씬 강한 조건이다. $z$만의 식으로 쓰이는지 본다 |
| $\oint dz/z$의 값은 원의 반지름에 비례한다 | $z = Re^{i\theta}$로 두면 $R$이 약분된다 | 원점을 한 번 감는 어떤 경로에서도 $2\pi i$이다(경로 변형) |
| 유수는 극에서 함수가 갖는 값이다 | 극에서 함수는 무한대이다 | 유수는 로랑 급수의 $1/(z - z_0)$ 계수이고, 닫힌 경로 적분의 $1/(2\pi i)$배이다 |
| 무한 구간 적분은 늘 위쪽 반원으로 닫는다 | $e^{-ikz}$($k > 0$)나 $\cos z$는 위쪽에서 지수적으로 커진다 | $e^{\pm ikz}$가 **줄어드는** 반평면으로 닫는다. $\cos kx$는 $\mathrm{Re}\,e^{ikx}$로 바꾼 뒤 닫는다(문제 18) |
| 극이 실수축 위에 있어도 유수 정리를 그대로 쓴다 | 경로가 특이점을 지나 적분이 정의되지 않는다 | 극을 작은 반원으로 비켜 가면 유수의 절반($\pm\pi i\,\mathrm{Res}$)이 나온다. 어느 쪽으로 비키느냐는 물리 조건(인과율)이 정한다 |
| 라플라스 변환을 쓰면 초기 조건을 따로 맞춰야 한다 | 미분 법칙 $f' \to sF - f(0)$에 초기값이 이미 들어 있다 | 변환한 대수 방정식을 풀면 초기 조건을 만족하는 해가 바로 나온다 |
| 그린 함수는 방정식만 정하면 하나로 정해진다 | 동차 방정식의 해를 더해도 $\hat LG = \delta$가 성립한다 | 경계 조건(무한대에서 0, 고정단, 인과율)까지 정해야 하나가 된다. 지연 해와 앞선 해가 그 예이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 도구가 더 깊은 수학(복소해석학, 수리물리, 점근 해석)과 연구에서 어떻게 쓰이는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 복소해석학 | 등각 사상, 해석적 연속, 리만 면, 여러 값 함수의 가지 자름 |
| 수리물리 | 그린 함수의 고유 함수 전개, 분산 관계, 특수 함수의 생성 함수와 점근 전개 |
| 양자장론·다체 이론 | 전파 함수(프로파게이터)와 $i\epsilon$ 처방, 경로 적분의 정류 위상 근사 |

### 맛보기 ① 등각 사상 — 어려운 모양을 쉬운 모양으로

해석 함수 $w = f(z)$로 평면을 옮기면, $f' \ne 0$인 곳에서 작은 도형의 **각이 보존된다**(등각 사상). 또 조화 함수는 해석 함수로 옮겨도 조화 함수로 남는다. 그래서 복잡한 경계를 가진 2차원 라플라스 문제를, 경계가 직선이 되도록 옮겨 쉽게 푼 뒤 되돌린다. 예컨대 $w = z^2$은 제1사분면을 위쪽 반평면으로 펴고, 예제 1의 모서리 흐름은 반평면의 균일한 흐름 $w$를 되돌린 것이다. 주코프스키 변환 $w = z + 1/z$는 원을 날개 단면 모양으로 옮겨, 원기둥 둘레의 흐름에서 날개의 양력을 계산하게 해 준다.

### 맛보기 ② 복소 에너지의 극 — 공명과 수명

⑦에서 응답 함수의 극 $\omega = \omega_\mathrm{d} - i\gamma$는 "진동수 $\omega_\mathrm{d}$로 진동하며 $e^{-\gamma t}$로 사라지는 운동"이었다. 양자역학에서 들뜬 상태나 불안정한 입자의 산란 진폭은 에너지의 함수로 $\dfrac{1}{E - E_0 + i\Gamma/2}$ 꼴의 극을 가진다(브라이트–위그너 꼴). 극 $E_0 - i\Gamma/2$를 시간으로 되돌리면 $e^{-iE_0t/\hbar}e^{-\Gamma t/2\hbar}$이므로, 실수부는 공명 에너지, 허수부는 수명 $\tau = \hbar/\Gamma$이다. 산란 실험에서 단면적의 봉우리 폭을 재어 수명이 $10^{-24}\ \mathrm{s}$ 정도인 입자의 존재를 확인하는 것이 이 원리이다. 반대로 인과율은 응답 함수가 한쪽 반평면에서 해석적이어야 한다는 조건이 되고, 그 결과 실수부와 허수부가 서로를 정하는 **분산 관계**(수학 도구 6 STEP 5의 크라머스–크로니히 관계)가 나온다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 복소 함수 | 코시–리만 조건, 코시 정리, 유수 정리로 적분 계산 | 등각 사상, 해석적 연속, 리만 면, 편각 원리 |
| 적분 변환 | 라플라스·푸리에 변환, 부분 분수와 유수로 역변환 | 멜린·힐베르트 변환, 분산 관계, 수치 역변환 |
| 그린 함수 | 진동자·푸아송·파동 방정식, 인과율과 지연 | 고유 함수 전개, 다체 그린 함수, 전파 함수와 파인먼 도표 |
| 특수 함수 | 감마·베셀 함수의 정의, 영점, 원통 문제 | 초기하 함수, 생성 함수와 점근 전개의 체계 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 이 도구가 쓰이는 전공 단원

| 전공 단원 | 이 단원의 어느 도구가 쓰이나 |
|---|---|
| 고전역학 「진동」 | 복소 응답 함수와 공명(④·⑦), 충격 응답과 그린 함수(⑦), 전기 회로와의 대응(⑤) |
| 전자기학 「전위를 구하는 방법」 | 조화 함수와 평균값 성질(①·②), 푸아송 방정식의 그린 함수와 영상 전하법(⑧), 원통 좌표의 분리(⑨) |
| 전자기학 「퍼텐셜과 복사」 | 파동 방정식의 지연 그린 함수와 지연 퍼텐셜(⑧) |
| 양자역학 「산란 이론과 양자역학의 기초 문제」 | 유카와 퍼텐셜의 푸리에 변환(④), 헬름홀츠 방정식의 나가는 파동 그린 함수(⑧) |
| 광학 「회절」, 열·통계물리학 「통계역학의 기초: 미시 상태와 엔트로피」 | 원형 구멍 회절의 베셀 함수(⑨), $n$차원 공의 부피와 스털링 공식(⑨·⑩) |

### 연구·산업 사례

| 사례 | 원리 | 어디에 쓰이나 |
|---|---|---|
| 제어 공학과 로봇 | 전달 함수의 극이 왼쪽 반평면에 있도록 되먹임을 설계한다(⑤) | 드론 자세 제어, 하드 디스크 헤드 위치 제어, 공정 온도 조절에서 넘침과 진동을 줄인다 |
| 지진 공학 | 건물을 감쇠 진동자로 보고 지반 가속도를 그린 함수와 합성곱한다(⑥·⑦) | 지진 기록으로 층별 최대 변위를 계산하는 응답 스펙트럼과 면진 장치 설계 |
| 레이더·안테나와 의료 초음파 | 지연 그린 함수의 겹침으로 원천 배열이 만드는 파면을 계산한다(⑧) | 소자마다 신호를 늦춰 빔 방향을 바꾸는 위상 배열 안테나와 초음파 영상 장치 |

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 이론·계산 물리학자 | 그린 함수와 복소 적분으로 응답·산란 계산 | 물리학과, 천문학과 |
| 제어·신호 처리 엔지니어 | 전달 함수 설계, 필터와 되먹임 회로 | 전자공학과, 기계공학과 |
| 음향·진동 엔지니어 | 악기·건물·차량의 모드 해석과 소음 저감 | 기계공학과, 건축공학과, 물리학과 |

---

## 🔬 탐구 활동

### 활동 A. (python·스프레드시트) 복소 경로 적분을 수치로 계산해 유수 정리 확인하기

**목표** 원 위의 점들에서 함숫값을 더해 닫힌 경로 적분을 수치로 계산하고, 코시 적분 공식·유수 정리의 결과와 비교한다. 극이 경로 밖으로 나가면 적분이 0이 되는 것을 확인한다.

**과정**
1. 원 $z_k = Re^{i\theta_k}$, $\theta_k = 2\pi k/N$ ($k = 0, \dots, N - 1$)을 만든다. $dz = iz\,d\theta$이므로 적분은 $\displaystyle\oint f\,dz \approx \frac{2\pi}{N}\sum_k f(z_k)\,iz_k$이다.
2. 예제 2 (2)의 $f = e^z/(z - 1)^3$을 $R = 2$에서 $N = 8, 16, 32$로 계산한다(스프레드시트라면 실수부·허수부 열을 따로 만든다).
3. $R = 0.5$(극이 원 밖)로 바꾸어 다시 계산한다.

**결과 기록**

| $N$ | $R = 2$의 수치값 | 이론값 $\pi e\,i$ | $R = 0.5$의 수치값 |
|---|---|---|---|
| 8 | | $8.5397i$ | |
| 16 | | | |
| 32 | | | |

**생각해 보기**
1. 주기 함수를 한 주기 동안 균등한 점으로 더하는 이 방법은 $N$을 두 배로 할 때 오차가 매우 빨리 준다. 수학 도구 2의 사다리꼴 공식(오차 $\propto h^2$)과 비교해 보자.

### 활동 B. (python·스프레드시트) 합성곱으로 진동자의 응답 계산하기

**목표** 예제 10의 진동자에 임의 모양의 힘을 주고, 그린 함수와의 이산 합성곱으로 응답을 구한 뒤 운동 방정식의 수치 풀이(수학 도구 4 '오일러법' 또는 베를레법)와 비교한다.

**과정**
1. $\Delta t = 1\ \mathrm{ms}$, $0 \le t \le 3\ \mathrm{s}$의 시간 열을 만들고 $G(t) = \dfrac{1}{m\omega_\mathrm{d}}e^{-\gamma t}\sin\omega_\mathrm{d}t$ 열을 계산한다($m = 0.20\ \mathrm{kg}$, $\gamma = 1.0\ \mathrm{s^{-1}}$, $\omega_\mathrm{d} = 19.97\ \mathrm{s^{-1}}$).
2. 힘으로 반 사인 펄스 $F = F_0\sin(\pi t/T)$ ($0 < t < T$, $F_0 = 2.0\ \mathrm{N}$)를 넣는다. $T = 0.05,\ 0.157,\ 0.5\ \mathrm{s}$ 세 경우를 준비한다.
3. $x_n = \Delta t\sum_{j \le n}G(t_n - t_j)F(t_j)$로 응답을 계산한다(python의 `numpy.convolve`를 써도 된다).
4. 같은 힘으로 $m\ddot x = F - b\dot x - kx$를 작은 시간 간격으로 수치 적분해 겹쳐 그린다.

**결과 기록**

| 펄스 폭 $T$ (s) | 최대 변위 (합성곱) | 최대 변위 (수치 적분) | 펄스가 끝난 뒤의 진폭 |
|---|---|---|---|
| 0.05 | | | |
| 0.157 | | | |
| 0.5 | | | |

**생각해 보기**
1. $T$가 진동 주기 $2\pi/\omega_\mathrm{d} \approx 0.31\ \mathrm{s}$보다 훨씬 짧으면 응답은 충격 응답과 거의 같아진다. 그때 진폭을 결정하는 것은 펄스의 무엇(높이, 폭, 넓이)인가?

<!-- 그림 요청: 활동 B 의 예상 결과. 가로축 t(s) 0~1.5, 세로축 x(cm). 반 사인 펄스 폭 T = 0.05 s(빨강), 0.157 s(초록), 0.5 s(파랑)에 대한 응답 곡선(m = 0.20 kg, k = 80 N/m, b = 0.40 kg/s, F₀ = 2.0 N). 아래쪽 작은 축에 세 힘의 모양을 같은 색으로 그린다. -->

---

## ✅ 개념 확인 문제

### 기본

**1.** 다음 함수 가운데 해석 함수를 고르고, 그 도함수를 구하시오. (가) $z^3 + 2z$ (나) $x - iy$ (다) $e^{-z}$ (라) $x^2 + iy^2$

<details>
<summary>정답 및 해설</summary>

**정답** (가) $3z^2 + 2$, (다) $-e^{-z}$

(나)는 $\bar z$로 $u_x = 1 \ne v_y = -1$. (라)는 $u_x = 2x$, $v_y = 2y$로 직선 $x = y$ 위에서만 첫 조건이 성립해 어떤 영역에서도 해석적이지 않다.

</details>

**2.** $u = x^2 - y^2 + 3x$가 조화 함수임을 보이고, 조화 켤레 $v$와 $f(z)$를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $v = 2xy + 3y$, $f = z^2 + 3z$

$u_{xx} + u_{yy} = 2 - 2 = 0$. $v_y = u_x = 2x + 3$에서 $v = 2xy + 3y + g(x)$, $v_x = 2y + g' = -u_y = 2y$이므로 $g$는 상수이다.

</details>

**3.** $f(z) = \dfrac{e^z}{z^2(z - 1)}$의 각 극에서의 유수를 구하고, $\oint_{\lvert z\rvert = 2}f\,dz$를 계산하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathrm{Res}(0) = -2$, $\mathrm{Res}(1) = e$, 적분 $2\pi i(e - 2) \approx 4.51i$

$z = 1$(1차 극): $e^1/1^2 = e$. $z = 0$(2차 극): $\dfrac{d}{dz}\dfrac{e^z}{z - 1}\Big|_0 = \dfrac{e^z(z - 1) - e^z}{(z - 1)^2}\Big|_0 = -2$.

</details>

**4.** 라플라스 변환으로 $\dot y + 3y = 6e^{-t}$, $y(0) = 0$을 푸시오.

<details>
<summary>정답 및 해설</summary>

**정답** $y = 3(e^{-t} - e^{-3t})$

$(s + 3)Y = \dfrac{6}{s + 1}$, $Y = \dfrac{6}{(s + 1)(s + 3)} = \dfrac{3}{s + 1} - \dfrac{3}{s + 3}$. 확인: $y(0) = 0$, $\dot y + 3y = -3e^{-t} + 9e^{-3t} + 9e^{-t} - 9e^{-3t} = 6e^{-t}$.

</details>

**5.** $\Gamma(6)$, $\Gamma(\tfrac32)$, $\Gamma(-\tfrac12)$의 값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $120$, $\dfrac{\sqrt\pi}{2} \approx 0.886$, $-2\sqrt\pi \approx -3.545$

$\Gamma(-\tfrac12) = \Gamma(\tfrac12)/(-\tfrac12) = -2\sqrt\pi$ (점화식을 거꾸로 쓴다).

</details>

### 응용

**6.** $\displaystyle\int_0^{2\pi}\frac{d\theta}{5 + 4\cos\theta}$를 유수 정리로 계산하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\dfrac{2\pi}{3}$

$z = e^{i\theta}$: $\dfrac{1}{i}\oint\dfrac{dz}{2z^2 + 5z + 2} = \dfrac1i\oint\dfrac{dz}{(2z + 1)(z + 2)}$. 단위원 안의 극은 $z = -\tfrac12$, 유수 $\dfrac{1}{2(-\tfrac12 + 2)} = \dfrac13$. 적분 $= \dfrac1i\cdot2\pi i\cdot\dfrac13$. (일반식 $2\pi/\sqrt{a^2 - b^2}$과 일치.)

</details>

**7.** $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{(x^2 + 1)^2}$를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\dfrac{\pi}{2}$

위쪽의 2차 극 $z = i$: $\dfrac{d}{dz}(z + i)^{-2}\big|_{i} = -2(2i)^{-3} = \dfrac{1}{4i}$. $2\pi i\cdot\dfrac{1}{4i} = \dfrac\pi2$. 분모가 4차라서 반원 기여는 0이다.

</details>

**8.** 시간 상수 $\tau_0 = 10\ \mathrm{s}$인 온도계($\tau_0\dot y + y = x$)를 처음 온도가 같은 상태에서 매분 $2.0\ \mathrm{K}$씩 오르는 물에 넣었다($x = rt$, 온도는 처음 값에서 잰 변화). (1) 라플라스 변환으로 $y(t)$를 구하시오. (2) 충분히 지난 뒤 온도계는 물보다 몇 K 낮게 읽는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $y = r(t - \tau_0 + \tau_0e^{-t/\tau_0})$ (2) $r\tau_0 = 0.33\ \mathrm{K}$

(1) $Y = \dfrac{r}{s^2(1 + \tau_0s)} = r\left[\dfrac{1}{s^2} - \dfrac{\tau_0}{s} + \dfrac{\tau_0}{s + 1/\tau_0}\right]$. (2) $x - y \to r\tau_0 = (2.0/60)\times10 = 0.33\ \mathrm{K}$. 온도계는 늘 $\tau_0$만큼 '과거의' 온도를 읽는다. 수학 도구 4에서 적분 인자로 얻은 결과와 같다.

</details>

**9.** 연속 반응 $\mathrm{A \xrightarrow{k_1} B \xrightarrow{k_2} C}$에서 처음에 A만 $N_0$ 있다. (1) $N_\mathrm{B}(t) = k_1N_0\,(e^{-k_1t} * e^{-k_2t})$임을 설명하고 합성곱 정리로 계산하시오. (2) $k_1 = 0.10\ \mathrm{min^{-1}}$, $k_2 = 0.050\ \mathrm{min^{-1}}$일 때 B가 가장 많은 시각과 그때의 $N_\mathrm{B}/N_0$을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $N_\mathrm{B} = \dfrac{k_1N_0}{k_2 - k_1}(e^{-k_1t} - e^{-k_2t})$ (2) $13.9\ \mathrm{min}$, $0.50$

(1) 시각 $\tau$에 생긴 B($k_1N_0e^{-k_1\tau}d\tau$)가 $t$까지 남는 비율이 $e^{-k_2(t - \tau)}$이므로 합성곱이다. 변환 $\dfrac{k_1N_0}{(s + k_1)(s + k_2)}$을 부분 분수로 역변환한다. (2) $dN_\mathrm{B}/dt = 0$: $t = \dfrac{\ln(k_1/k_2)}{k_1 - k_2} = \dfrac{\ln2}{0.050} = 13.9\ \mathrm{min}$. 그때 $e^{-k_2t} = \tfrac12$, $e^{-k_1t} = \tfrac14$이므로 $N_\mathrm{B}/N_0 = \dfrac{0.10}{-0.050}(0.25 - 0.50) = 0.50$.

</details>

### 융합·서술형

**10.** 감쇠 진동자의 응답 함수 $\tilde G(\omega) = [m(\omega_0^2 - \omega^2 - 2i\gamma\omega)]^{-1}$에 대하여 (1) 극의 위치가 인과율($t < 0$에서 $G = 0$)을 보장하는 까닭을 경로 닫기로 서술하시오. (2) 되먹임으로 $\gamma < 0$이 된 '증폭기'에서는 극이 어디로 가며, 그때 푸리에 변환 대신 무엇을 써야 하는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답 예시** (1) 극은 $\pm\omega_\mathrm{d} - i\gamma$로 아래쪽 반평면에 있다. $G(t) = \frac{1}{2\pi}\int\tilde Ge^{-i\omega t}d\omega$에서 $t < 0$이면 $e^{-i\omega t}$가 위쪽에서 줄어드므로 위로 닫고, 안에 극이 없어 0이다. $t > 0$이면 아래로 닫아 두 극의 유수가 감쇠 진동을 준다. (2) $\gamma < 0$이면 극이 위쪽 반평면으로 올라간다. 인과적인 응답은 $e^{\lvert\gamma\rvert t}$로 커지는 불안정한 운동이고, 이런 함수는 푸리에 적분이 수렴하지 않는다. 이때는 라플라스 변환을 쓰고(브롬위치 경로를 모든 극의 오른쪽에 둔다), 극이 오른쪽 반평면($\mathrm{Re}\,s > 0$)에 있다는 것으로 불안정을 판정한다.

**채점 포인트** ① 극의 위치(아래쪽) 계산 ② $t$의 부호에 따라 닫는 반평면이 다른 까닭($e^{-i\omega t}$의 크기) ③ $t < 0$에서 0이 되는 논리 ④ $\gamma < 0$에서 극이 위로 감 ⑤ 푸리에 변환이 수렴하지 않으니 라플라스 변환과 $s$ 평면의 안정성 판정을 쓴다는 결론

</details>

<!-- 그림 요청: 문제 11 의 조건 그림. xy 평면(종이면에 수직인 z 방향으로 무한히 긴 선전하가 원점을 지남, 원점에 ⊙ 표와 'λ > 0' 이름표). 원점 둘레에 점 a 와 a 를 중심으로 한 반지름 r 인 원(점선)을 그린다. 등전위선이나 전기력선은 그리지 않는다. -->

**11.** 무한히 긴 선전하 $\lambda$가 원점에 있다. (1) 복소 퍼텐셜 $w = -\dfrac{\lambda}{2\pi\varepsilon_0}\ln z$에서 등전위선과 전기력선을 말하고, $E_x - iE_y = -dw/dz$를 써서 전기장을 구하시오. (2) 코시 적분 공식에서 원 위 평균값 성질을 이끌어 내고, 이것이 "전하가 없는 곳의 전위는 극대·극소를 가질 수 없다"는 결론과 어떻게 이어지는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답 예시** (1) $\Phi = -\dfrac{\lambda}{2\pi\varepsilon_0}\ln r$이므로 등전위선은 동심원, $\Psi = -\dfrac{\lambda}{2\pi\varepsilon_0}\theta$이므로 전기력선은 반직선이다. $-dw/dz = \dfrac{\lambda}{2\pi\varepsilon_0z} = \dfrac{\lambda}{2\pi\varepsilon_0}\dfrac{x - iy}{r^2}$이므로 $\mathbf{E} = \dfrac{\lambda}{2\pi\varepsilon_0r}\hat{\mathbf{r}}$로 가우스 법칙의 결과와 같다. (2) 원 $z = a + re^{i\theta}$에서 $dz = ire^{i\theta}d\theta$이므로 $f(a) = \dfrac{1}{2\pi}\int_0^{2\pi}f(a + re^{i\theta})d\theta$. 실수부를 취하면 조화 함수 $\Phi(a)$는 둘레 원 위 값의 평균이다. 내부의 한 점이 극대라면 둘레의 모든 값보다 커서 평균과 같을 수 없으므로 모순이다. 따라서 전위의 최댓값·최솟값은 경계에 있다(전하 없는 공간에 정전기적으로 안정한 평형점이 없다는 언쇼 정리의 뿌리).

**채점 포인트** ① 등전위선·전기력선의 모양 ② $-dw/dz$ 계산과 장의 크기·방향 ③ 코시 적분 공식에서 평균값 식 유도 ④ 실수부를 취해 조화 함수에 적용 ⑤ 평균값 성질로 내부 극값이 없음을 논증

</details>

### 실력 다지기

**12.** (1) 조르당 보조정리를 써서 $\displaystyle\int_{-\infty}^{\infty}\frac{\cos kx}{x^2 + a^2}dx$ ($k, a > 0$)를 구하시오. (2) 각진동수에 대한 로렌츠 선 모양 $\propto[(\omega - \omega_0)^2 + (\Gamma/2)^2]^{-1}$(반치 전폭 $\Gamma$)를 시간으로 역변환하면 $e^{-i\omega_0t}e^{-\Gamma\lvert t\rvert/2}$에 비례함을 (1)로 보이고, 이 선 모양이 진폭 $e^{-\Gamma t/2}$, 세기 $e^{-\Gamma t}$로 줄어드는 방출에서 나온다는 것을 설명하시오. (3) 반치 전폭이 $\Delta\nu = 10\ \mathrm{MHz}$인 원자 선의 들뜬 상태 수명을 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\dfrac{\pi}{a}e^{-ka}$ (3) 약 $16\ \mathrm{ns}$

(1) $\cos kx = \mathrm{Re}\,e^{ikx}$, 위로 닫고 극 $ia$의 유수 $\dfrac{e^{-ka}}{2ia}$: $2\pi i\cdot\dfrac{e^{-ka}}{2ia} = \dfrac\pi ae^{-ka}$. (2) $u = \omega - \omega_0$로 두면 역변환은 $e^{-i\omega_0t}\dfrac{1}{2\pi}\int\dfrac{e^{-iut}}{u^2 + (\Gamma/2)^2}du$이고, (1)에서 $a = \Gamma/2$, $k = \lvert t\rvert$이므로 크기가 $e^{-\Gamma\lvert t\rvert/2}$에 비례한다. 거꾸로 진폭 $\Theta(t)e^{-i\omega_0t}e^{-\Gamma t/2}$를 변환하면 STEP 2의 짧은 예처럼 $\dfrac{i}{\omega - \omega_0 + i\Gamma/2}$이고, 그 절댓값 제곱(세기 스펙트럼)이 바로 이 로렌츠 꼴이다(세기 스펙트럼의 역변환은 진폭의 자기 상관 함수이며 $e^{-\Gamma\lvert t\rvert/2}$와 맞는다). 세기는 진폭의 제곱 $e^{-\Gamma t}$로 줄어든다. (3) $\Gamma = 2\pi\Delta\nu = 6.3\times10^7\ \mathrm{s^{-1}}$, $\tau = 1/\Gamma = 1.6\times10^{-8}\ \mathrm{s}$. 선 폭과 수명이 반비례하는 수학 도구 6의 불확정 관계를 극의 허수부로 다시 본 것이다.

</details>

**13.** $L = 10\ \mathrm{mH}$, $C = 1.0\ \mu\mathrm{F}$인 직렬 RLC 회로(예제 8)에서 $R = 300\ \Omega$으로 바꾸었다. (1) 전달 함수의 극을 구하고 감쇠의 종류를 말하시오. (2) 계단 응답이 최종값에 다가가는 느린 시간 상수를 구하시오. (3) 임계 저항과, 임계 감쇠일 때의 시간 상수와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $s = -3.8\times10^3,\ -2.6\times10^4\ \mathrm{s^{-1}}$, 과다 감쇠 (2) $262\ \mu\mathrm{s}$ (3) $200\ \Omega$, $100\ \mu\mathrm{s}$

(1) $\gamma = R/2L = 1.5\times10^4$, $\sqrt{\gamma^2 - \omega_0^2} = 1.12\times10^4$이므로 $s = -\gamma \pm 1.12\times10^4$. 두 극 모두 음의 실수. (2) 늦게까지 남는 것은 절댓값이 작은 극: $1/3820 = 262\ \mu\mathrm{s}$. (3) $R_\mathrm{c} = 2\sqrt{L/C} = 200\ \Omega$, 그때 극은 $-\omega_0$(중근)이고 $1/\omega_0 = 100\ \mu\mathrm{s}$. 저항을 키워 진동을 없애면 오히려 느려진다(수학 도구 4 '감쇠 진동').

</details>

<!-- 그림 요청: 문제 14 의 조건 그림. 긴 원기둥(반지름 a = 1.0 cm)의 단면 원과 원통 좌표 ρ, φ 표시. 원기둥이 끓는 물(100 °C) 속에 잠겨 있고 표면에 'u = 0 (물 온도와의 차)' 이름표, 처음 내부 온도는 고르게 낮은 값으로 칠한다. 온도 분포나 모드 모양은 그리지 않는다. -->

**14.** 반지름 $a = 1.0\ \mathrm{cm}$인 긴 원기둥 모양 소시지(열 확산율 $\alpha \approx 1.4\times10^{-7}\ \mathrm{m^2/s}$)를 끓는 물에 넣어 표면 온도를 물 온도로 고정했다. (1) 열 방정식 $u_t = \alpha\nabla^2u$를 원통 좌표에서 분리해, 축 대칭인 가장 느린 모드가 $J_0(j_{01}\rho/a)e^{-t/\tau}$ 꼴임을 보이고 $\tau$를 구하시오($u$는 물 온도와의 차). (2) 이 모드의 크기가 처음의 1/10이 되는 시간은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\tau = \dfrac{a^2}{\alpha j_{01}^2} \approx 1.2\times10^2\ \mathrm{s}$ (2) 약 $2.8\times10^2\ \mathrm{s}$ (약 5분)

(1) $u = R(\rho)T(t)$로 두면 $T'/(\alpha T) = (R'' + R'/\rho)/R = -k^2$. 지름 방정식은 $m = 0$인 베셀 방정식이고 원점에서 유한하려면 $R = J_0(k\rho)$. 표면 $u(a) = 0$에서 $ka = j_{0n}$, 가장 느린 것은 $n = 1$: $T = e^{-\alpha k^2t}$, $\tau = (0.010)^2/(1.4\times10^{-7}\times5.783) = 124\ \mathrm{s}$. (2) $\tau\ln10 = 284\ \mathrm{s}$. 높은 모드($j_{02}^2/j_{01}^2 \approx 5.3$배 빠름)는 그전에 사라진다.

</details>

**15.** 구간 $[0, L]$에서 $-u'' = \sin(\pi x/L)$, $u(0) = u(L) = 0$이다. (1) 예제 11의 그린 함수 적분으로 $u$를 구하시오. (2) 결과를 방정식에 직접 넣어 확인하고, 원천이 고유 함수일 때 그린 함수가 하는 일을 한 문장으로 말하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $u = \left(\dfrac{L}{\pi}\right)^2\sin\dfrac{\pi x}{L}$

(1) $u = \dfrac{L - x}{L}\displaystyle\int_0^xx'\sin\frac{\pi x'}{L}dx' + \frac{x}{L}\int_x^L(L - x')\sin\frac{\pi x'}{L}dx'$을 부분 적분으로 계산하면 위 식이 된다. (2) $-u'' = (L/\pi)^2(\pi/L)^2\sin(\pi x/L)$로 맞고 양 끝에서 0이다. 원천이 $-d^2/dx^2$의 고유 함수(고유값 $(\pi/L)^2$)이면 그린 함수는 그 함수를 **고유값의 역수배** 할 뿐이다. 이것이 그린 함수의 고유 함수 전개 $G = \sum\varphi_n(x)\varphi_n(x')/\lambda_n$의 뜻이다.

</details>

### 도전

<!-- 그림 요청: 문제 16 의 경로. 복소 평면에서 실수축 −R → −ε, 원점 위쪽의 작은 반원(반지름 ε, 시계 방향 화살표), ε → R, 위쪽 큰 반원(반지름 R, 반시계 화살표)으로 이루어진 닫힌 경로. 원점에 × 표(e^{iz}/z 의 극). 각 부분에 '실수축', 'C_ε', 'C_R' 이름표만 붙이고 기여 값은 적지 않는다. -->

**16.** $\displaystyle\int_0^\infty\frac{\sin x}{x}dx = \frac\pi2$를 유수 정리로 보이시오. $e^{iz}/z$를 실수축(원점을 위쪽 작은 반원으로 비켜 감)과 위쪽 큰 반원으로 이루어진 경로에서 적분한다. 각 부분의 기여를 따지고, 왜 $\sin z/z$를 바로 쓰지 않는지도 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 경로 안에 극이 없으므로 전체 적분은 0이다. 큰 반원은 조르당 보조정리($\lvert1/z\rvert \to 0$)로 0. 원점 둘레의 작은 반원(반지름 $\epsilon$, 시계 방향)은 $z = \epsilon e^{i\theta}$에서 $e^{iz}/z \approx 1/z$이므로 $\int_\pi^0i\,d\theta = -\pi i$. 따라서 $\mathcal{P}\!\int_{-\infty}^{\infty}\dfrac{e^{ix}}{x}dx = \pi i$이고 허수부 $\int_{-\infty}^{\infty}\dfrac{\sin x}{x}dx = \pi$, 짝함수이므로 $(0, \infty)$에서 $\pi/2$이다. $\sin z = (e^{iz} - e^{-iz})/2i$의 $e^{-iz}$는 위쪽 반평면에서 $e^{\mathrm{Im}\,z}$로 커지므로 큰 반원 기여가 0이 되지 않는다. 그래서 줄어드는 $e^{iz}$만 남겨 계산한 뒤 허수부를 취한다($\sin z/z$ 자체는 원점에서 제거 가능해 비켜 갈 필요가 없지만, $e^{iz}/z$는 1차 극이 있어 비켜 간다).

**채점 포인트** ① 경로 구성과 내부 극 없음 ② 조르당 보조정리로 큰 반원 제거 ③ 작은 반원의 $-\pi i$(유수의 절반, 방향 부호) ④ 허수부와 짝함수로 $\pi/2$ ⑤ $\sin z$를 직접 쓰지 않는 까닭

</details>

**17.** (1) 라플라스 방법으로 $\Gamma(N + 1) \approx \sqrt{2\pi N}N^Ne^{-N}$을 유도하시오. (2) 이를 써서 이항 계수 $\dbinom{2N}{N} \approx \dfrac{4^N}{\sqrt{\pi N}}$을 보이고, $N = 10$에서 참값 $184756$과 비교하시오. (3) 동전 $2N$개를 던져 앞면이 정확히 절반일 확률이 $N$이 커질 때 어떻게 변하는지, 그 뜻을 통계역학의 '요동'과 관련지어 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (2) 근사값 $1.871\times10^5$, 상대 오차 약 $1.3\ \%$ (3) $1/\sqrt{\pi N}$으로 0에 다가간다

(1) ⑩의 유도: $t = Nu$, $f = \ln u - u$의 봉우리 $u = 1$에서 2차 전개 후 가우스 적분. (2) $\dfrac{(2N)!}{(N!)^2} \approx \dfrac{\sqrt{4\pi N}(2N)^{2N}e^{-2N}}{2\pi N\,N^{2N}e^{-2N}} = \dfrac{4^N}{\sqrt{\pi N}}$. $N = 10$: $1048576/\sqrt{10\pi} = 187079$, 참값보다 1.3 % 크다(분자·분모 스털링 오차가 일부 상쇄되지 않은 만큼). (3) 확률 $\binom{2N}{N}/4^N \approx 1/\sqrt{\pi N}$. 가장 그럴듯한 상태(정확히 절반)의 확률조차 0으로 가지만, 분포의 폭은 $\sqrt N$ 정도이고 전체 $2N$에 대한 상대 폭 $\sim 1/\sqrt N$은 0으로 간다. 거시계에서는 "정확히 절반"은 드물어도 "거의 절반"은 확실하다는 뜻으로, 상대 요동이 $1/\sqrt N$로 사라지는 통계역학의 결론과 같다.

**채점 포인트** ① 치환과 봉우리 위치·2계 도함수 ② 가우스 적분으로 계수 $\sqrt{2\pi N}$ ③ 이항 계수 근사의 대수 ④ 수치 비교 ⑤ 절대 확률과 상대 폭을 구별한 해석

</details>

**18.** 한 학생이 $\displaystyle I = \int_{-\infty}^{\infty}\frac{\cos x}{x^2 + 1}dx$를 다음과 같이 계산했다. "$\dfrac{\cos z}{z^2 + 1}$을 위쪽 반원 경로로 적분한다. 위쪽 극 $z = i$의 유수는 $\dfrac{\cos i}{2i} = \dfrac{\cosh1}{2i}$이므로 $I = \pi\cosh1 \approx 4.85$이다." (1) 계산 없이도 이 답이 틀렸음을 알 수 있는 어림 논리를 제시하시오. (2) 오류의 원인을 찾고 바른 값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\lvert\cos x\rvert \le 1$이므로 $\lvert I\rvert \le \int\dfrac{dx}{x^2 + 1} = \pi \approx 3.14$인데 4.85는 이보다 크다. (2) $I = \pi/e \approx 1.16$

(2) $\cos z = \tfrac12(e^{iz} + e^{-iz})$에서 $e^{-iz}$는 위쪽 반평면에서 $e^{\mathrm{Im}\,z}$로 커지므로, 반원 위에서 $\lvert\cos z\rvert$가 $\rho$와 함께 지수적으로 커져 반원 기여가 0이 아니다. 조르당 보조정리의 조건(줄어드는 지수 인자)을 어긴 것이다. $\cos x = \mathrm{Re}\,e^{ix}$로 바꾸어 $e^{iz}/(z^2 + 1)$을 위로 닫으면 유수 $e^{-1}/(2i)$, $I = \mathrm{Re}[2\pi i\cdot e^{-1}/(2i)] = \pi/e$. 문제 12 (1)에서 $k = a = 1$로 둔 것과 같다.

**채점 포인트** ① 피적분 함수의 크기로 상한 $\pi$를 세워 모순 지적 ② $\cos z$가 위쪽 반평면에서 커진다는 오류의 원인 ③ $e^{iz}$로 바꾸어 닫는 바른 방법 ④ 정확한 값 $\pi/e$

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **해석 함수**는 코시–리만 조건 $u_x = v_y$, $u_y = -v_x$를 만족하고, 실수부·허수부는 2차원 라플라스 방정식의 해(조화 함수)이며 등고선이 서로 직교한다. 2차원 정전기·흐름 문제를 복소 퍼텐셜로 푼다.
- **코시 정리**: 해석 영역의 닫힌 경로 적분은 0이고 경로를 변형해도 적분이 같다. **코시 적분 공식**: 경계값이 안쪽의 값과 모든 도함수를 정한다(평균값 성질).
- 테일러 급수의 수렴 반지름은 가장 가까운 특이점까지의 거리이다. **로랑 급수**의 $1/(z - z_0)$ 계수가 **유수**이고, 주요부로 제거 가능·극·본질적 특이점을 가른다.
- **유수 정리** $\oint f\,dz = 2\pi i\sum\mathrm{Res}$로 삼각 함수 적분(단위원), 유리 함수 적분(반원), 진동 적분(**조르당 보조정리**: 지수가 줄어드는 반평면으로 닫기)을 계산한다.
- **라플라스 변환**은 초기 조건을 포함한 채 미분방정식을 대수 방정식으로 바꾼다. **전달 함수**의 극이 고유 운동이고, 극이 모두 왼쪽 반평면이면 안정하다. 역변환은 $F(s)e^{st}$의 유수 합이다.
- **합성곱**: 선형·시간 불변 계의 응답은 충격 응답과 입력의 합성곱 $y = h * x$이고, 변환하면 곱 $Y = HX$이다.
- **그린 함수**는 델타 원천의 응답이다. 감쇠 진동자 $G = \Theta(t)e^{-\gamma t}\sin\omega_\mathrm{d}t/(m\omega_\mathrm{d})$의 극은 아래쪽 반평면에 있고, 이것이 인과율이다.
- 푸아송 방정식의 그린 함수 $-1/(4\pi R)$에서 쿨롱 법칙이, 파동 방정식의 지연 그린 함수 $\delta(t - R/c)/(4\pi R)$에서 **지연 퍼텐셜**이 나온다. $i\epsilon$ 처방이 지연 해를 고른다.
- **감마 함수**는 계승의 확장($\Gamma(\tfrac12) = \sqrt\pi$)이고 가우스 꼴 적분과 $n$차원 공의 부피에 나온다. **베셀 함수**는 원통 문제의 지름 해이며, 영점 $j_{mn}$이 원형 막의 진동수와 원기둥의 냉각 시간을 정한다.
- **안장점(라플라스) 근사**는 봉우리·정류점 근처의 가우스 적분으로 큰 매개변수의 적분을 어림한다(스털링 공식, 베셀 함수의 점근 꼴).

| 주제 | 주요 식 |
|---|---|
| 코시–리만 조건 | $u_x = v_y$, $u_y = -v_x$ |
| 코시 적분 공식 | $f^{(n)}(a) = \dfrac{n!}{2\pi i}\oint\dfrac{f(z)}{(z - a)^{n+1}}dz$ |
| 유수 정리 | $\oint f\,dz = 2\pi i\sum\mathrm{Res}$; 1차 극 $\mathrm{Res} = g(z_0)/h'(z_0)$ |
| 라플라스 변환 | $F(s) = \int_0^\infty fe^{-st}dt$, $f' \to sF - f(0)$, $f * g \to FG$ |
| 감쇠 진동자 그린 함수 | $G(t) = \dfrac{\Theta(t)}{m\omega_\mathrm{d}}e^{-\gamma t}\sin\omega_\mathrm{d}t$ |
| 푸아송·파동 그린 함수 | $-\dfrac{1}{4\pi R}$, $\dfrac{\delta(t - R/c)}{4\pi R}$ |
| 감마 함수 | $\Gamma(x + 1) = x\Gamma(x)$, $V_n = \pi^{n/2}R^n/\Gamma(\tfrac n2 + 1)$ |
| 원형 막 | $f_{mn} = j_{mn}c/(2\pi a)$, $j_{01} = 2.405$ |
| 스털링 공식 | $N! \approx \sqrt{2\pi N}N^Ne^{-N}$ |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 해석 함수 | 영역의 모든 점에서 복소 미분 가능한 함수 |
| 코시–리만 조건 | 복소 미분 가능성을 실수부·허수부의 편미분으로 쓴 조건 |
| 조화 함수 | 라플라스 방정식을 만족하는 함수. 해석 함수의 실수부·허수부 |
| 복소 퍼텐셜 | 실수부가 퍼텐셜, 허수부가 유선 함수인 해석 함수 |
| 코시 정리 | 해석 함수의 닫힌 경로 적분이 0이라는 정리 |
| 코시 적분 공식 | 경계 위의 값으로 안쪽의 값과 도함수를 주는 식 |
| 로랑 급수 | 음의 거듭제곱을 포함한 고리 영역의 급수 전개 |
| 극 | 주요부가 유한한 항으로 끝나는 고립 특이점 |
| 유수 | 로랑 급수의 $1/(z - z_0)$ 계수 |
| 조르당 보조정리 | 진동 인자가 줄어드는 반평면의 큰 반원 적분이 0이 된다는 정리 |
| 라플라스 변환 | $\int_0^\infty f(t)e^{-st}dt$. 초기값 문제를 대수 문제로 바꾼다 |
| 전달 함수 | 초기 조건이 0일 때 출력 변환과 입력 변환의 비 |
| 합성곱 | $\int h(t - \tau)x(\tau)d\tau$. 충격 응답의 겹침 |
| 그린 함수 | 델타 함수 원천에 대한 선형 방정식의 해 |
| 지연 퍼텐셜 | 원천을 지연 시각 $t - R/c$에서 계산한 파동 방정식의 해 |
| 감마 함수·베셀 함수 | 계승의 연속 확장 / 원통 좌표 지름 방정식의 해 |

### 다음 단원으로

이 단원으로 수학 도구 상자가 모두 채워졌다. 고전역학의 「진동」에서는 복소 응답 함수와 그린 함수로 강제 진동의 과도 해와 정상 상태 해를 한꺼번에 다루고, 전자기학의 「전위를 구하는 방법」에서는 조화 함수의 성질과 영상 전하법·원통 좌표의 분리로 라플라스 방정식을 푼다. 전자기학의 「퍼텐셜과 복사」에서는 이 단원의 지연 그린 함수에서 움직이는 전하의 장과 복사를 유도하고, 양자역학의 「산란 이론과 양자역학의 기초 문제」에서는 나가는 구면파 그린 함수와 유카와 퍼텐셜의 변환으로 산란 진폭을 계산한다. 극의 위치가 운동을, 그린 함수가 응답을 정한다는 이 단원의 두 문장이 그 모든 계산의 뼈대이다.
