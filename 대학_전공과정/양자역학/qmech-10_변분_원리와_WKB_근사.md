# 양자역학 10. 변분 원리와 WKB 근사 — 참값 위에서 내려오는 상한, 천천히 변하는 파장, 그리고 장벽 밑의 지수
<!-- prev: qmech-9, qmech-2, qmech-8, pchem-9, cmech-9 -->
<!-- next: qmech-11 -->

> [!NOTE]
> **이 단원의 범위**
> - 변분 원리의 증명(완전성 전개), 에너지 오차가 2차인 까닭, 척도 변환과 비리얼 정리
> - 시험 함수 고르기(대칭·점근 꼴·매개변수 수): 가우스 시험 함수로 조화 진동자·델타 우물·수소 원자, 들뜬 상태(직교 조건), 선형 변분 맛보기
> - 헬륨 바닥 상태: 유효 핵전하 $Z_\text{eff}=27/16$ 과 등전자 계열
> - 수소 분자 이온 $\mathrm{H_2^+}$: 겹침·직접·교환 적분 $S(R)$, $D(R)$, $X(R)$ 를 타원 좌표에서 직접 계산하고 에너지 곡선의 최소를 실제 값과 비교
> - WKB 근사의 유도와 적용 조건, 전환점의 연결 공식(에어리 함수), 양자화 조건 $\oint p\,dx=(n+\tfrac12)h$ 와 벽의 보정
> - 응용: 조화 진동자, 튀는 중성자(중력 양자 상태), 수소 원자 지름 방정식 맛보기
> - 터널링 확률 $T\approx e^{-2\gamma}$: 알파 붕괴의 가모프 이론과 가이거–너털 관계, 전계 방출(파울러–노르트하임), STM 의 지수 민감도

**학습 목표**

1. 완전성 전개로 변분 원리를 증명하고, 에너지 오차가 파동 함수 오차의 2차라는 것과 최적 척도에서 비리얼 정리가 성립함을 보일 수 있다.
2. 대칭·점근 꼴·매개변수 수를 기준으로 시험 함수를 고르고, 가우스 시험 함수로 조화 진동자·델타 우물·수소 원자의 상한을 계산해 참값과의 차이를 파동 함수의 모양으로 설명할 수 있다.
3. 들뜬 상태의 상한을 직교 조건으로 구하고, 선형 변분이 일반화된 행렬 고유값 문제 $\det(\mathsf H-E\mathsf S)=0$ 가 됨을 보일 수 있다.
4. 유효 핵전하를 매개변수로 헬륨형 원자의 바닥 상태 에너지를 구하고, $\mathrm{H_2^+}$ 의 세 적분을 타원 좌표에서 직접 적분하여 에너지 곡선의 평형 거리·결합 에너지·진동수를 계산하고 실제 값과의 차이를 진단할 수 있다.
5. $\hbar$ 의 거듭제곱 전개로 WKB 파동 함수를 유도하고 적용 조건 $\hbar m\lvert V'\rvert/p^3\ll1$ 을 점검하며, 에어리 함수로 연결 공식과 양자화 조건(벽의 보정 포함)을 유도할 수 있다.
6. $T\approx e^{-2\gamma}$ 로 알파 붕괴의 반감기(가이거–너털 관계), 전계 방출 전류, STM 터널 전류의 거리 의존을 실제 수치로 계산할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 물리화학 9의 변분 원리·$\mathrm{H_2^+}$ 결과, 양자역학 2의 정확한 우물·장벽, 양자역학 8·9의 헬륨과 섭동, 고전역학 9의 작용 변수 |
| STEP 2. 기초 다지기 | 척도 변환과 비리얼 정리, 두 중심 타원 좌표, 에어리 함수, WKB 에 쓰는 적분 |
| STEP 3. 핵심 개념 | 변분 원리 → 시험 함수 → 들뜬 상태·선형 변분 → 헬륨 → $\mathrm{H_2^+}$ Ⅰ·Ⅱ → WKB 유도 → 연결 공식과 양자화 → 응용 → 터널링 → 알파 붕괴 → 전계 방출과 STM |
| STEP 4. 오개념 바로잡기 | "변분 에너지가 맞으면 파동 함수도 맞다", "WKB 는 전환점에서도 쓸 수 있다" 같은 착각 |
| STEP 5. 대학원·연구로 | 변분 몬테카를로와 양자 컴퓨터의 변분 고유값 풀이, 인스턴톤 |
| STEP 6. 생활·산업·진로 | STM, 플래시 메모리, 계산 화학 |

---

## 🗺️ 단원 들어가기

수소 원자와 조화 진동자는 정확히 풀렸다. 그러나 전자가 둘만 되어도(헬륨), 핵이 둘만 되어도($\mathrm{H_2^+}$ 를 보통 좌표로 쓰면), 퍼텐셜이 조금만 일그러져도 슈뢰딩거 방정식은 닫힌 꼴로 풀리지 않는다. 「시간 무관 섭동 이론」은 풀리는 문제에 작은 변화를 더하는 길이었다. 이 단원은 작지 않은 변화에도 쓸 수 있는 두 가지 근사를 다룬다.

첫째는 **변분 원리**이다. 아무 함수나 골라 에너지 기댓값을 계산하면 그 값은 결코 바닥 상태 에너지보다 낮지 않다. 그러니 함수를 바꿔 가며 기댓값을 낮추면 참값에 위에서부터 다가간다. 물리화학 「다전자 원자와 화학 결합」에서 이 원리의 결과(헬륨의 유효 핵전하, $\mathrm{H_2^+}$ 의 결합·반결합 오비탈)를 보았다. 여기서는 증명을 엄밀히 하고, 적분을 **실제로 해서** $\mathrm{H_2^+}$ 의 결합 곡선을 얻고, LCAO 가 평형 거리를 25 % 길게, 결합 에너지를 37 % 작게 주는 까닭을 비리얼 정리로 진단한다.

둘째는 **WKB 근사**이다. 퍼텐셜이 드브로이 파장의 규모에서 거의 변하지 않으면 파동 함수는 '국소적인 평면파'처럼 행동한다. 그 위상은 고전 작용 $\int p\,dx$ 이고 진폭은 고전 입자가 그곳에 머무는 시간을 따른다. 이 그림 하나로 준위의 양자화 조건과 장벽을 지나는 확률 $e^{-2\gamma}$ 가 나온다. 우라늄의 반감기 45억 년과 폴로늄-212 의 0.3 마이크로초, 24 자릿수의 차이가 알파 입자의 에너지 두 배 차이에서 나온다는 놀라운 사실을 이 식으로 계산한다.

```mermaid
flowchart LR
    A["정확히 풀리지 않는 문제"] --> B["변분 원리<br/>상한 E ≥ E₀"]
    A --> C["WKB 근사<br/>천천히 변하는 파장"]
    B --> D["시험 함수<br/>가우스·지수"]
    D --> E["헬륨<br/>Z_eff = 27/16"]
    D --> F["선형 변분<br/>행렬 고유값 문제"]
    F --> G["H₂⁺ LCAO<br/>S, D, X"]
    C --> H["연결 공식<br/>에어리 함수"]
    H --> I["양자화 조건<br/>∮p dx = (n+½)h"]
    C --> J["터널링<br/>T ≈ e^(−2γ)"]
    J --> K["알파 붕괴<br/>가이거–너털"]
    J --> L["전계 방출·STM"]
    J --> M["다음 단원<br/>시간 의존 섭동"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 물리화학 「다전자 원자와 화학 결합」 | 변분 정리와 증명의 뼈대, 가우스 시험 함수로 본 수소(결과), 영년 방정식, 헬륨의 $\zeta=27/16$, $\mathrm{H_2^+}$ 의 $E_\pm=(\alpha\pm\beta)/(1\pm S)$ 와 세 적분의 결과 표 | 에너지 오차의 2차성과 비리얼 정리, 들뜬 상태의 상한, 세 적분을 타원 좌표에서 **직접 적분**, 결합의 기원 분해, 진동수와 비리얼 진단 |
| 양자역학 2 「1차원 퍼텐셜 문제」 | 유한 우물·델타 우물의 정확한 준위, 사각 장벽의 정확한 $T$, 두꺼운 장벽 근사 $16\frac{E}{V_0}(1-\frac{E}{V_0})e^{-2\kappa a}$, 이중 우물 | 정확한 해를 기준으로 변분값·WKB 값을 비교, 매끄러운 장벽의 $e^{-2\gamma}$ |
| 양자역학 6 「3차원 문제와 수소 원자」 | 원자 단위 $a_0$, $E_\mathrm{h}$, 지름 방정식, 기댓값 $\langle 1/r\rangle$ | 수소꼴 오비탈을 시험 함수의 재료로, 지름 방정식의 WKB(랑어 보정) |
| 양자역학 8 「동일 입자」 | 헬륨 바닥 상태의 1차 어림: 전자 반발 $\frac54Z\lvert E_1\rvert$, 직접·교환 적분 | 핵전하를 변분 매개변수로 바꿔 전자 반발의 가려막기를 정량화 |
| 양자역학 9 「시간 무관 섭동 이론」 | 1차·2차 에너지 보정, 2차 보정은 바닥 상태를 늘 낮춘다 | 섭동이 크면 변분, 퍼텐셜이 매끄러우면 WKB — 세 근사의 쓰임새 비교 |
| 고전역학 9 「해밀턴 역학과 비선형 동역학」 | 작용 변수 $J=\frac{1}{2\pi}\oint p\,dq$, 단열 불변량, 보어–조머펠트 $J=n\hbar$ | 양자화 조건 $\oint p\,dx=(n+\tfrac12)h$, 곧 $J=(n+\tfrac12)\hbar$ 의 뿌리 |
| 수학 도구 9·10 | 범함수와 변분, 곡선 좌표의 척도 인자 / 안장점 근사 | 범함수 $E[\psi]$ 의 정류 조건, 타원 좌표의 부피 요소, 에어리 함수의 점근 꼴 |

**기호 대응.** 물리화학 9에서는 시험 함수를 $\phi$, 헬륨의 지수를 $\zeta$, $\mathrm{H_2^+}$ 의 적분을 $\alpha=H_{AA}$, $\beta=H_{AB}$, $j'$, $k'$ 로 썼다. 이 단원에서는 파동 함수 $\phi$ 와 겹치지 않게 시험 함수를 $\psi_t$, 그 매개변수를 $b$ (미세 구조 상수 $\alpha$ 와 겹치지 않게), 헬륨의 지수를 $Z_\text{eff}$, 두 적분을 **직접 적분** $D(R)=j'$, **교환 적분** $X(R)=k'$ 로 쓴다. 겹침 적분 $S$ 는 같다. WKB 에서 나오는 $\int p\,dx$ 는 고전 작용과 같은 양이지만 겹침 $S$ 와 헷갈리지 않게 기호 없이 적분으로 쓰고 말로만 '작용'이라 부른다. 일함수는 $W$, 전기장 세기는 $\mathcal{E}$ 로 쓴다.

### 준비 운동 (사전 진단)

**Q1.** 정규화된 $\psi=\sum_nc_n\psi_n$ ($\hat H\psi_n=E_n\psi_n$)에서 $\langle\hat H\rangle$ 을 $c_n$ 과 $E_n$ 으로 쓰시오.

**Q2.** $\int_{-\infty}^{\infty}e^{-2bx^2}dx$ 와 $\int_{-\infty}^{\infty}x^2e^{-2bx^2}dx$ 를 구하시오.

**Q3.** 질량 $m$, 에너지 $E$ 인 고전 입자가 $V(x)$ 속에서 움직일 때 운동량의 크기 $p(x)$ 와, 두 전환점 사이를 한 번 지나는 데 걸리는 시간을 $p(x)$ 의 적분으로 쓰시오.

**Q4.** 1차원 조화 진동자 $H=p^2/2m+\frac12m\omega^2x^2$ 의 위상 공간 궤도는 어떤 도형이며, 둘러싼 넓이 $\oint p\,dx$ 는 $E$ 와 $\omega$ 로 얼마인가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $\langle\hat H\rangle=\sum_n\lvert c_n\rvert^2E_n$ ($\sum\lvert c_n\rvert^2=1$). ①의 증명이 이 한 줄에서 시작한다.

**Q2.** $\sqrt{\pi/2b}$ 와 $\frac{1}{4b}\sqrt{\pi/2b}$. 따라서 가우스 함수 $e^{-bx^2}$ 의 확률 분포에서 $\langle x^2\rangle=1/4b$ 이다.

**Q3.** $p(x)=\sqrt{2m(E-V(x))}$, 시간 $\int_{x_1}^{x_2}dx/v=\int_{x_1}^{x_2}m\,dx/p(x)$. 고전 입자가 $dx$ 에 머무는 시간은 $1/p$ 에 비례한다. ⑦에서 WKB 진폭 $\lvert\psi\rvert^2\propto1/p$ 와 같은 것이 된다.

**Q4.** 반축이 $\sqrt{2E/m\omega^2}$ 와 $\sqrt{2mE}$ 인 타원. 넓이는 $\pi\sqrt{2E/m\omega^2}\sqrt{2mE}=2\pi E/\omega$ (고전역학 9의 작용 변수 $J=E/\omega$ 의 $2\pi$ 배). ⑨에서 이것을 $(n+\tfrac12)h$ 로 놓으면 정확한 준위가 나온다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 척도 변환과 비리얼 정리 — 시험 함수를 늘이고 줄이기

시험 함수 $\psi(x)$ 를 $s$ 배 압축한 $\psi_s(x)=s^{1/2}\psi(sx)$ 를 생각하자($s^{1/2}$ 은 정규화를 지킨다). $y=sx$ 로 바꾸면 운동 에너지는 미분이 둘이므로 $s^2$ 배, 차수 $n$ 인 동차 퍼텐셜 $V(\lambda x)=\lambda^nV(x)$ 의 기댓값은 $s^{-n}$ 배가 된다.

$$
\begin{aligned}
\langle T\rangle_s&=s^2\langle T\rangle,\qquad \langle V\rangle_s=s^{-n}\langle V\rangle\\
E(s)&=s^2\langle T\rangle+s^{-n}\langle V\rangle
\end{aligned}
$$

정확한 고유 함수는 $E[\psi]$ 를 정류하게 하므로(①) $dE/ds=0$ 이 $s=1$ 에서 성립해야 한다. 척도 매개변수를 담은 시험 함수를 최적화해도 마찬가지이다.

$$
\left.\frac{dE}{ds}\right\rvert_{s=1}=2\langle T\rangle-n\langle V\rangle=0
\;\;\Longrightarrow\;\;
2\langle T\rangle=n\langle V\rangle
$$

이것이 **비리얼 정리**이다. 쿨롱 퍼텐셜($n=-1$)에서 $2\langle T\rangle=-\langle V\rangle$, 곧 $E=-\langle T\rangle=\tfrac12\langle V\rangle$, 조화 진동자($n=2$)에서 $\langle T\rangle=\langle V\rangle$ 이다. 거꾸로 **척도 매개변수 없이** 만든 시험 함수는 이 관계를 어길 수 있고, 그 어긋남이 개선할 방향을 알려 준다(⑥).

#### 디딤 예제 1 — 척도만 바꿔서 얻는 최적값

어떤 쿨롱 문제의 시험 함수로 $\langle T\rangle=0.40\ E_\mathrm{h}$, $\langle V\rangle=-1.20\ E_\mathrm{h}$ 를 얻었다. 척도만 바꿔 얻을 수 있는 가장 낮은 에너지는?

**풀이** $E(s)=0.40s^2-1.20s$, $dE/ds=0.80s-1.20=0$ 에서 $s=1.5$, $E=0.40(2.25)-1.80=-0.90\ E_\mathrm{h}$. 처음 값 $-0.80\ E_\mathrm{h}$ 보다 낮다. 최적점에서 $\langle T\rangle=0.90$, $\langle V\rangle=-1.80$ 으로 $2\langle T\rangle=-\langle V\rangle$ 이 성립한다. 일반적으로 $E_\text{opt}=-\langle V\rangle^2/4\langle T\rangle$ 이다.

### 디딤돌 2. 두 중심 타원 좌표 — $\mathrm{H_2^+}$ 적분의 열쇠

두 핵 A, B 가 $z$ 축 위에 거리 $R$ 만큼 떨어져 있을 때, 전자에서 두 핵까지의 거리 $r_A$, $r_B$ 로 좌표를 만든다.

$$
\mu=\frac{r_A+r_B}{R}\in[1,\infty),\quad
\nu=\frac{r_A-r_B}{R}\in[-1,1]
$$

셋째 좌표는 $z$ 축 둘레의 방위각 $\phi\in[0,2\pi)$ 이고, 거꾸로 $r_A=\frac R2(\mu+\nu)$, $r_B=\frac R2(\mu-\nu)$ 이다. $\mu$ 가 일정한 면은 두 핵을 초점으로 하는 회전 타원면, $\nu$ 가 일정한 면은 회전 쌍곡면이다. 수학 도구 9 '곡선 좌표계의 척도 인자'의 방법으로 척도 인자를 구하면 $h_\mu=\frac R2\sqrt{\frac{\mu^2-\nu^2}{\mu^2-1}}$, $h_\nu=\frac R2\sqrt{\frac{\mu^2-\nu^2}{1-\nu^2}}$, $h_\phi=\frac R2\sqrt{(\mu^2-1)(1-\nu^2)}$ 이고, 셋을 곱하면 부피 요소가 된다.

$$
d\tau=\frac{R^3}{8}\,(\mu^2-\nu^2)\,d\mu\,d\nu\,d\phi
$$

이 좌표가 편한 까닭은 $e^{-r_A-r_B}=e^{-R\mu}$ 처럼 지수가 한 변수에만 걸리고, $1/r_A$, $1/r_B$ 가 부피 요소의 $\mu^2-\nu^2=(\mu+\nu)(\mu-\nu)$ 와 약분되기 때문이다.

<!-- fig:qmech-10-elliptic-coords -->

### 디딤돌 3. 에어리 함수 — 선형 퍼텐셜의 정확한 해

이 책의 수학 도구 단원에는 에어리 함수가 아직 나오지 않았으므로 ⑧과 ⑨에 필요한 성질만 정리한다.

> [!NOTE]
> **에어리 함수(Airy function)** 는 미분방정식 $y''(z)=z\,y(z)$ 의 두 해 $\mathrm{Ai}(z)$, $\mathrm{Bi}(z)$ 이다. $z>0$ 에서는 $y''$ 가 $y$ 와 같은 부호여서 지수적으로 변하고, $z<0$ 에서는 진동한다. 고전적으로 허용된 영역과 금지된 영역의 경계를 그대로 담은 함수이다.
> - $z\to+\infty$: $\mathrm{Ai}(z)\approx\dfrac{1}{2\sqrt\pi}\,z^{-1/4}e^{-\frac23z^{3/2}}$ (감쇠), $\mathrm{Bi}(z)\approx\dfrac{1}{\sqrt\pi}\,z^{-1/4}e^{+\frac23z^{3/2}}$ (발산)
> - $z\to-\infty$ ($z=-s$): $\mathrm{Ai}(-s)\approx\dfrac{1}{\sqrt\pi}\,s^{-1/4}\cos\!\left(\tfrac23s^{3/2}-\tfrac\pi4\right)$, $\mathrm{Bi}(-s)\approx-\dfrac{1}{\sqrt\pi}\,s^{-1/4}\sin\!\left(\tfrac23s^{3/2}-\tfrac\pi4\right)$
> - $\mathrm{Ai}(0)=0.3550$. $\mathrm{Ai}(z)$ 의 영점은 모두 음의 실수 $z=-a_n$: $a_1=2.3381$, $a_2=4.0879$, $a_3=5.5206$, $a_4=6.7867$. $\mathrm{Ai}'$ 의 첫 영점은 $-1.0188$.
> - 점근 꼴은 적분 표현 $\mathrm{Ai}(z)=\frac1\pi\int_0^\infty\cos(t^3/3+zt)\,dt$ 에 수학 도구 10의 안장점 근사를 쓰면 얻는다.

점근 꼴에서 두 가지를 눈여겨보자. 진폭이 $\lvert z\rvert^{-1/4}$ 로 변하고, 진동 쪽의 위상에 $-\pi/4$ 가 붙어 있다. 감쇠 쪽의 앞 계수 $\frac{1}{2\sqrt\pi}$ 은 진동 쪽 계수 $\frac1{\sqrt\pi}$ 의 절반이다. 이 세 가지가 ⑧ 연결 공식의 $1/\sqrt p$, $-\pi/4$, 인수 2가 된다.

<!-- fig:qmech-10-airy-functions -->

### 디딤돌 4. WKB 에 쓰는 적분 세 개

뒤에서 쓸 적분은 퍼텐셜의 모양에 따라 셋이다.

| 차례 | 적분 | 퍼텐셜 | 얻는 길 |
|---|---|---|---|
| 첫째 | $\displaystyle\int_{x_1}^{x_2}\sqrt{(x_2-x)(x-x_1)}\,dx=\frac{\pi}{8}(x_2-x_1)^2$ | 포물선 | 반지름 $(x_2-x_1)/2$ 인 반원의 넓이 |
| 둘째 | $\displaystyle\int_{0}^{a}\sqrt{1-\frac{x}{a}}\,dx=\frac{2a}{3}$ | 선형(⑨·⑫) | 거듭제곱 함수의 적분 |
| 셋째 | $\displaystyle\int_{R}^{b}\sqrt{\tfrac br-1}\,dr=b\Bigl[\arccos\sqrt{\tfrac Rb}-\sqrt{\tfrac Rb\bigl(1-\tfrac Rb\bigr)}\Bigr]$ | 쿨롱 장벽(⑪) | $r=b\cos^2\theta$ 로 치환한 $\int2b\sin^2\theta\,d\theta$ |

셋째 적분에서 $R\ll b$ 이면 $\arccos\sqrt{x}\approx\frac\pi2-\sqrt x$ 이므로 대괄호는 $\frac\pi2-2\sqrt{R/b}$ 로 근사된다.

#### 디딤 예제 2 — 쿨롱 장벽 적분의 두 극한

셋째 적분의 대괄호를 $R/b=0.15$ 에서 정확히, 그리고 근사식으로 구하시오.

**풀이** $\sqrt{0.15}=0.3873$, $\arccos0.3873=1.1731$, $\sqrt{0.15\times0.85}=0.3571$. 정확한 값 $1.1731-0.3571=0.8160$. 근사 $1.5708-0.7746=0.7962$ 로 2.4 % 작다. 지수 속에 들어가는 양이므로 ⑪에서는 정확한 식을 쓴다.

---

## STEP 3. 📘 핵심 개념

### ① 변분 원리 — 증명과 성질

#### 정리와 증명

> [!IMPORTANT]
> **변분 원리(variational principle)**
> 해밀토니안 $\hat H$ 의 바닥 상태 에너지를 $E_0$ 라 하자. 경계 조건을 만족하고 정규화할 수 있는 **아무** 시험 함수 $\psi_t$ 에 대해
> $$
> E[\psi_t]\equiv\frac{\langle\psi_t\vert\hat H\vert\psi_t\rangle}{\langle\psi_t\vert\psi_t\rangle}\ \ge\ E_0
> $$
> 이고, 등호는 $\psi_t$ 가 바닥 상태일 때만 성립한다.

**가정** $\hat H$ 는 에르미트 연산자이고 고유 상태 $\lvert n\rangle$ 이 완전한 정규 직교 기저를 이룬다(「양자역학의 형식 체계」). 연속 스펙트럼이 있으면 합에 적분이 더해지지만 논증은 같다.

**증명** $\lvert\psi_t\rangle=\sum_nc_n\lvert n\rangle$, $c_n=\langle n\vert\psi_t\rangle$ 로 전개하면 $\hat H\lvert\psi_t\rangle=\sum_nc_nE_n\lvert n\rangle$ 이고 직교성 때문에

$$
\begin{aligned}
\langle\psi_t\vert\hat H\vert\psi_t\rangle&=\sum_n\lvert c_n\rvert^2E_n\\
&\ge E_0\sum_n\lvert c_n\rvert^2=E_0\langle\psi_t\vert\psi_t\rangle
\end{aligned}
$$

이다. 등호는 $E_n>E_0$ 인 모든 $n$ 에서 $c_n=0$ 일 때, 곧 $\psi_t$ 가 바닥 상태일 때뿐이다(바닥 상태가 축퇴하면 그 부분 공간 안의 상태). 증명에는 $\hat H$ 의 구체적인 꼴이 전혀 쓰이지 않았다. **아래로 유계인** 해밀토니안이면 다전자 원자든 분자든 고체든 성립한다.

#### 정류성과 2차 오차

$E[\psi]$ 는 함수를 넣으면 수가 나오는 **범함수**이다(수학 도구 9 '범함수와 변분'). $\psi$ 를 $\psi+\delta\psi$ 로 바꿀 때 분모를 넘긴 식 $E\langle\psi\vert\psi\rangle=\langle\psi\vert\hat H\vert\psi\rangle$ 의 1차 변화를 모으면 $\langle\delta\psi\vert(\hat H-E)\vert\psi\rangle+\text{c.c.}=\delta E\,\langle\psi\vert\psi\rangle$ 이다. 모든 $\delta\psi$ 에 대해 $\delta E=0$ 이려면 $(\hat H-E)\lvert\psi\rangle=0$, 곧 **시간 무관 슈뢰딩거 방정식이 바로 $E[\psi]$ 의 정류 조건**이다. 모든 고유 상태가 정류점이고, 바닥 상태는 그중 최솟값이다.

정류점 근처에서 $E$ 는 1차로 변하지 않는다. 시험 함수를 $\lvert\psi_t\rangle=\lvert0\rangle+\epsilon\lvert\chi\rangle$ ($\langle0\vert\chi\rangle=0$, $\langle\chi\vert\chi\rangle=1$)로 쓰면

$$
E[\psi_t]-E_0=\epsilon^2\,\frac{\langle\chi\vert\hat H\vert\chi\rangle-E_0}{1+\epsilon^2}
$$

로 $\epsilon$ 의 2차이다. 파동 함수가 10 % 틀려도 에너지는 들뜸 에너지의 1 % 정도만 틀린다. 그래서 변분법은 에너지에 강하다. 거꾸로 에너지가 잘 맞았다고 다른 기댓값(쌍극자 모멘트, $\langle r^2\rangle$)도 그만큼 맞으리라고 믿으면 안 된다. 그런 양은 $\epsilon$ 의 1차로 틀린다.

<!-- fig:qmech-10-quadratic-error -->

전개식을 한 번 더 쓰면 겹침에 대한 아래 한계도 나온다. $E[\psi_t]-E_0=\sum_{n\ge1}\lvert c_n\rvert^2(E_n-E_0)\ge(1-\lvert c_0\rvert^2)(E_1-E_0)$ 이므로

$$
\lvert c_0\rvert^2\ \ge\ 1-\frac{E[\psi_t]-E_0}{E_1-E_0}
$$

이다(정규화된 $\psi_t$). 에너지가 들뜬 상태 간격에 비해 작게 틀리면 시험 함수는 바닥 상태와 많이 겹친다.

> [!TIP]
> **섭동 이론과 비교** 「시간 무관 섭동 이론」에서 바닥 상태의 2차 보정은 늘 음수였다. 0차 상태 $\lvert0^{(0)}\rangle$ 을 시험 함수로 쓰면 변분 원리에 따라 $E^{(0)}+E^{(1)}=\langle0^{(0)}\vert\hat H\vert0^{(0)}\rangle\ge E_0$ 이므로, 1차까지의 섭동 에너지는 언제나 상한이다. 변분법은 그 상한을 매개변수로 더 끌어내리는 방법이고, 섭동이 작다는 가정이 필요 없다.

#### 예제 1 — 포물선 시험 함수의 겹침과 에너지

너비 $a$ 인 무한 우물($0<x<a$)의 바닥 상태를 $\psi_t=x(a-x)$ 로 어림하면 $E[\psi_t]=5\hbar^2/ma^2$ 이다(물리화학 9 ③의 바로 확인). (1) $\psi_t$ 를 고유 함수 $\sqrt{2/a}\sin(n\pi x/a)$ 로 전개해 $\lvert c_n\rvert^2$ 을 구하고 (2) $\sum\lvert c_n\rvert^2E_n$ 이 실제로 $5\hbar^2/ma^2$ 이 됨을 확인하시오. (3) 겹침의 아래 한계와 비교하시오.

**풀이**
(1) 정규화 $\int_0^ax^2(a-x)^2dx=a^5/30$. 부분 적분을 세 번 하면 $\int_0^ax(a-x)\sin\frac{n\pi x}{a}dx=\frac{4a^3}{n^3\pi^3}$ (홀수 $n$), 0 (짝수 $n$). 따라서

$$
\lvert c_n\rvert^2=\frac{30}{a^5}\cdot\frac2a\cdot\frac{16a^6}{n^6\pi^6}=\frac{960}{\pi^6n^6}\quad(n\ \text{홀수})
$$

이고 $\lvert c_1\rvert^2=0.99856$, $\lvert c_3\rvert^2=0.00137$ 이다.
(2) $E_n=n^2\pi^2\hbar^2/2ma^2$ 이므로 $\sum\lvert c_n\rvert^2E_n=\frac{\hbar^2}{2ma^2}\cdot\frac{960}{\pi^4}\sum_{\text{홀수}}\frac1{n^4}$. $\sum_{\text{홀수}}n^{-4}=\pi^4/96$ 이므로 정확히 $5\hbar^2/ma^2$ 이다.
(3) 대칭 때문에 짝수 상태는 섞이지 않으므로 '다음 상태'는 $n=3$ 이다. $E[\psi_t]-E_1=(5-\pi^2/2)\hbar^2/ma^2=0.0652\hbar^2/ma^2$, $E_3-E_1=4\pi^2\hbar^2/ma^2=39.48\hbar^2/ma^2$ 이므로 $\lvert c_1\rvert^2\ge1-0.0652/39.48=0.99835$. 실제 값 0.99856 과 맞는다.

**의미** 바닥 상태가 아닌 성분이 0.14 % 섞였을 뿐인데 에너지는 1.3 % 높다. 섞인 성분이 $E_3=9E_1$, $E_5=25E_1$ 처럼 **높은 에너지**를 가져 가중치에 곱해지기 때문이다. 2차 오차라는 말은 '가중치에 대해 1차, 진폭에 대해 2차'라는 뜻이다.

#### ✔ 바로 확인

1. (O/X) 변분 원리를 쓰려면 시험 함수가 정규화되어 있어야 한다.
2. 빈칸: 시간 무관 슈뢰딩거 방정식은 범함수 $E[\psi]$ 의 (    ) 조건이다.
3. 어떤 시험 함수로 $E[\psi_t]=E_0+0.02(E_1-E_0)$ 을 얻었다. 바닥 상태와의 겹침 $\lvert c_0\rvert^2$ 은 적어도 얼마인가?

<details>
<summary>정답</summary>

1. X — 분모 $\langle\psi_t\vert\psi_t\rangle$ 로 나누는 꼴을 쓰면 정규화하지 않아도 된다. 정규화할 수 **있기만** 하면 된다.
2. 정류(극값)
3. 0.98

</details>

### ② 시험 함수 고르기 — 가우스 시험 함수로 세 계 풀기

#### 고르는 요령

변분 원리는 어떤 함수를 넣어도 성립하지만, 좋은 함수를 넣어야 좋은 상한이 나온다. 참 해에 대해 미리 아는 것을 모두 시험 함수에 심는 것이 요령이다.

| 기준 | 무엇을 맞추나 | 예 |
|---|---|---|
| 경계 조건 | 벽에서 0, 무한대에서 정규화 가능 | 무한 우물에서 $x(a-x)$ |
| 대칭 | 퍼텐셜의 반전·회전 대칭과 같은 짝·홀, 각운동량 | 짝 퍼텐셜의 바닥 상태는 짝 함수, 중심력의 바닥 상태는 구대칭 |
| 마디 | 바닥 상태는 마디가 없다 | 부호가 바뀌는 함수는 바닥 상태 시험 함수로 쓰지 않는다 |
| 점근 꼴 | 멀리서의 감쇠 $e^{-\kappa r}$, $\kappa=\sqrt{-2mE}/\hbar$ | 속박 에너지를 대략 알면 감쇠 길이도 안다 |
| 원점 근처 | 쿨롱 퍼텐셜이 있는 곳의 뾰족한 꼭지(커스프) $\psi'/\psi=-Z/a_0$ | 지수 함수 $e^{-Zr/a_0}$ 는 커스프를 가진다. 가우스 함수는 없다 |
| 매개변수 | 많을수록 낮아지지만 계산이 어려워진다 | 비선형 매개변수 1~3개, 또는 선형 결합 계수 여럿(③) |

가우스 함수 $\psi_t=e^{-bx^2}$ 는 적분이 쉬워 첫 시도로 자주 쓴다. 필요한 기댓값은 STEP 1의 Q2와 부분 적분으로 얻는다.

$$
\langle T\rangle=\frac{\hbar^2b}{2m},\qquad \langle x^2\rangle=\frac1{4b},\qquad \frac{\lvert\psi_t(0)\rvert^2}{\langle\psi_t\vert\psi_t\rangle}=\sqrt{\frac{2b}{\pi}}
$$

#### 조화 진동자 — 정확하게 맞는 경우

$E(b)=\dfrac{\hbar^2b}{2m}+\dfrac{m\omega^2}{8b}$. $dE/db=0$ 에서 $b=m\omega/2\hbar=1/2x_0^2$, $E=\tfrac12\hbar\omega$ 로 **정확하다.** 시험 함수 족이 참 해 $e^{-x^2/2x_0^2}$ 를 담고 있으면 변분법은 그것을 찾아낸다. 최적점에서 $\langle T\rangle=\langle V\rangle=\hbar\omega/4$ 로 비리얼 정리도 성립한다.

#### 델타 우물 — 꼭지가 없으면 손해 본다

양자역학 2의 델타 우물 $V=-\lambda\delta(x)$ 를 보자(양자역학 2에서는 세기를 $\alpha$ 로 썼다. 이 단원에서는 미세 구조 상수와 겹치지 않게 $\lambda$ 로 쓴다). 정확한 바닥 상태는 $e^{-\kappa\lvert x\rvert}$, $E_0=-m\lambda^2/2\hbar^2$ 이다. 가우스 시험 함수에서 $\langle V\rangle=-\lambda\lvert\psi_t(0)\rvert^2/\langle\psi_t\vert\psi_t\rangle$ 이므로

$$
\begin{aligned}
E(b)&=\frac{\hbar^2b}{2m}-\lambda\sqrt{\frac{2b}{\pi}},\qquad
b_\text{opt}=\frac{2m^2\lambda^2}{\pi\hbar^4}\\
E_\text{min}&=-\frac{m\lambda^2}{\pi\hbar^2}=\frac{2}{\pi}E_0
\end{aligned}
$$

이다. 결합 에너지의 $2/\pi=64\ \%$ 만 얻는다. 참 해는 원점에서 꺾여 있는데(도함수가 $-2m\lambda/\hbar^2\cdot\psi(0)$ 만큼 뛴다) 가우스 함수는 매끈하다. 델타 퍼텐셜은 원점 한 점의 값만 보므로 그곳 모양이 틀린 손해가 크다. $b_\text{opt}$ 를 넣으면 $\sqrt{2b/\pi}=\frac2\pi\cdot\frac{m\lambda}{\hbar^2}$ 로, 원점의 확률 밀도가 참 해($\kappa=m\lambda/\hbar^2$)의 $2/\pi$ 에 그친다. 시험 함수를 $e^{-b\lvert x\rvert}$ 로 바꾸면 $\langle T\rangle=\hbar^2b^2/2m$, $\langle V\rangle=-\lambda b$ 로 최적값이 정확히 $E_0$ 가 된다.

<!-- fig:qmech-10-delta-gauss -->

#### 예제 2 — 얇은 층에 붙잡힌 전자

아주 얇은 층이 전자(자유 전자 질량)를 델타 우물처럼 붙잡아 결합 에너지가 $0.50\ \mathrm{eV}$ 라고 하자. (1) 가우스 시험 함수가 주는 결합 에너지와 (2) 최적 가우스 함수의 폭 $\sigma=1/(2\sqrt b)$ ($\lvert\psi_t\rvert^2$ 의 표준 편차)를 참 해의 감쇠 길이 $1/\kappa$ 와 비교하시오. ($\hbar^2/2m_e=0.03814\ \mathrm{eV\,nm^2}$)

**풀이**
(1) $\frac2\pi\times0.50=0.318\ \mathrm{eV}$. 참값보다 0.18 eV 덜 묶인다(상한이므로 결합 에너지는 작게 나온다).
(2) $\kappa=\sqrt{0.50/0.03814}=3.62\ \mathrm{nm^{-1}}$, $1/\kappa=0.276\ \mathrm{nm}$. $\kappa=m\lambda/\hbar^2$ 이므로 $b_\text{opt}=2\kappa^2/\pi=8.35\ \mathrm{nm^{-2}}$, $\sigma=1/(2\sqrt{b})=0.173\ \mathrm{nm}$. 참 해의 $\lvert\psi\rvert^2=e^{-2\kappa\lvert x\rvert}$ 의 표준 편차는 $1/(\sqrt2\kappa)=0.195\ \mathrm{nm}$ 이다.

**의미** 폭은 11 %만 틀렸는데 에너지는 36 % 틀렸다. ①의 '2차 오차'는 퍼텐셜이 매끈할 때 이야기이고, 델타 함수처럼 한 점에 몰린 퍼텐셜에서는 그 점의 함수값이 그대로 에너지가 된다. 시험 함수는 퍼텐셜이 '보는' 곳에서 정확해야 한다.

#### 수소 원자 — 커스프와 꼬리

3차원 가우스 함수 $\psi_t=e^{-br^2}$ 에서 $\langle T\rangle$ 는 1차원의 세 배, $\langle V\rangle=-k\langle1/r\rangle$ ($k=e^2/4\pi\varepsilon_0$)는 $\int_0^\infty4\pi r\,e^{-2br^2}dr=\pi/b$ 와 $\int_0^\infty4\pi r^2e^{-2br^2}dr=(\pi/2b)^{3/2}$ 의 비로 얻는다.

$$
E(b)=\frac{3\hbar^2b}{2m_e}-2k\sqrt{\frac{2b}{\pi}}
$$

원자 단위($\hbar=m_e=k=1$, 길이 $a_0$, 에너지 $E_\mathrm{h}=27.21\ \mathrm{eV}$, 양자역학 6 디딤돌 3)로 최소화하면 $b=8/9\pi=0.2829\ a_0^{-2}$, $E=-4/3\pi=-0.4244\ E_\mathrm{h}=-11.55\ \mathrm{eV}$, 참값 $-13.61\ \mathrm{eV}$ 의 84.9 %이다(물리화학 9 예제 3의 결과). 세 계에서 가우스 시험 함수가 준 상한을 나란히 놓으면 이렇다.

| 계 | 참 해의 원점 모양 | 최적 $b$ | 상한 |
|---|---|---|---|
| 조화 진동자 | 매끈하다(가우스 함수 그대로) | $\frac{m\omega}{2\hbar}$ | $\frac12\hbar\omega$ (정확) |
| 델타 우물 | 꺾여 있다 | $\frac{2m^2\lambda^2}{\pi\hbar^4}$ | $\frac2\pi E_0$ (결합 에너지의 64 %) |
| 수소 원자 | 꼭지(커스프)가 있다 | $\frac{8}{9\pi}\,a_0^{-2}$ | $-0.4244\ E_\mathrm{h}$ (결합 에너지의 84.9 %) |

아래 예제에서 수소의 가우스 시험 함수가 **어디서** 틀렸는지 보자.

#### 예제 3 — 가우스 수소 원자를 해부하기

최적 가우스 함수에 대해 (1) 바닥 상태 $\psi_{100}=e^{-r}/\sqrt\pi$ 와의 겹침 $\lvert\langle\psi_{100}\vert\psi_t\rangle\rvert^2$ (정규화된 $\psi_t$), (2) $\langle r\rangle$ 을 구해 참값과 비교하고 (3) 에너지 오차와 연결하시오.

**풀이**
(1) 정규화된 $\psi_t=(2b/\pi)^{3/4}e^{-br^2}$. $\langle\psi_{100}\vert\psi_t\rangle=\frac{4\pi}{\sqrt\pi}(2b/\pi)^{3/4}\int_0^\infty r^2e^{-r-br^2}dr$ 를 수치 적분하면 0.9782, 제곱하면 **0.957** 이다.
(2) $\langle r\rangle=\dfrac{\int r^3e^{-2br^2}dr}{\int r^2e^{-2br^2}dr}=\dfrac{2}{\sqrt{2\pi b}}=1.50\ a_0$. 참값($\frac32a_0$, 양자역학 6)과 **똑같다.**
(3) ①의 식으로 $E[\psi_t]-E_0=\sum_{n\ne0}\lvert c_n\rvert^2(E_n-E_0)=0.0756\ E_\mathrm{h}$ 이다. 바닥 상태 아닌 성분의 무게는 $1-0.957=0.043$ 이므로 그 성분의 평균 들뜸 에너지는 $0.0756/0.043=1.76\ E_\mathrm{h}=48\ \mathrm{eV}$ 이다. 이온화 에너지의 3.5배나 되므로, 섞인 성분은 주로 **연속 상태의 높은 에너지 부분**이다.

**의미** 크기($\langle r\rangle$)는 정확하고 겹침도 96 %인데 에너지가 15 % 틀린 까닭은 원점의 커스프가 없기 때문이다. 원점 근처의 뾰족한 모양을 만들려면 짧은 파장(큰 운동량) 성분이 필요하고, 가우스 함수에는 그 성분이 모자란다. 계산 화학이 가우스 함수를 여러 개(폭이 아주 좁은 것까지) 섞어 쓰는 까닭이 여기에 있다.

<!-- fig:qmech-10-gauss-hydrogen -->

<!-- sim:mj-variational-explorer -->

#### ✔ 바로 확인

1. 가우스 시험 함수가 조화 진동자에서 정확한 답을 주는 까닭은?
2. (O/X) 쿨롱 퍼텐셜의 바닥 상태 시험 함수로는 원점에서 기울기가 0인 함수가 더 좋다.
3. 1차원 짝 퍼텐셜의 바닥 상태 시험 함수로 $x\,e^{-bx^2}$ 을 쓰면 무엇이 문제인가?

<details>
<summary>정답</summary>

1. 시험 함수 족이 참 해 $e^{-x^2/2x_0^2}$ 를 포함하기 때문이다($b=1/2x_0^2$).
2. X — 참 해는 원점에서 $\psi'/\psi=-Z/a_0$ 인 꼭지가 있다. 지수 함수가 더 좋다.
3. 홀 함수이고 원점에 마디가 있어 짝인 바닥 상태와 직교한다. 그 값은 첫 들뜬 상태의 상한이 된다(③).

</details>

### ③ 들뜬 상태와 선형 변분

#### 직교 조건으로 들뜬 상태의 상한 얻기

①의 증명에서 $c_0=0$ 이면 합은 $n\ge1$ 부터이므로

$$
\langle\psi_t\vert0\rangle=0\quad\Longrightarrow\quad E[\psi_t]\ge E_1
$$

이다. 일반적으로 아래 상태 $k$ 개와 모두 직교하면 $E_k$ 의 상한이 된다. 문제는 아래 상태를 정확히 모를 때이다. 다행히 **대칭이 직교를 공짜로 준다.** 짝 퍼텐셜에서 홀 시험 함수는 모든 짝 상태와 자동으로 직교하므로 가장 낮은 홀 상태(보통 $E_1$)의 상한이 된다. 중심력에서는 $l$ 이 다른 상태끼리 직교하므로, $l=1$ 시험 함수는 정확한 $2p$ 준위의 상한이다. 예를 들어 조화 진동자에 $x\,e^{-bx^2}$ 를 넣으면 $\langle T\rangle=3\hbar^2b/2m$, $\langle V\rangle=3m\omega^2/8b$ 로 최솟값이 정확히 $\tfrac32\hbar\omega$ 이다.

대칭으로 구별되지 않는 상태(예: 수소의 $2s$ 와 $1s$)는 근사적인 $\psi_0$ 와 직교시키는 것만으로는 상한이 보장되지 않는다. 이때는 아래의 선형 변분이 깔끔한 답을 준다.

#### 선형 변분 — 행렬 고유값 문제

시험 함수를 고정된 기저 함수 $f_1,\ldots,f_N$ 의 선형 결합 $\psi_t=\sum_jc_jf_j$ 로 잡고 계수 전체를 매개변수로 삼는다. 행렬 원소 $H_{ij}=\langle f_i\vert\hat H\vert f_j\rangle$, $S_{ij}=\langle f_i\vert f_j\rangle$ (기저가 직교하지 않아도 된다)로

$$
E\sum_{ij}c_i^*S_{ij}c_j=\sum_{ij}c_i^*H_{ij}c_j
$$

이다. $c_k^*$ 로 미분하고 $\partial E/\partial c_k^*=0$ 을 넣으면

$$
\sum_jH_{kj}c_j=E\sum_jS_{kj}c_j
\;\;\Longleftrightarrow\;\;
\mathsf H\mathbf c=E\,\mathsf S\mathbf c
$$

인 **일반화 고유값 문제**가 된다. 0이 아닌 해가 있으려면 $\det(\mathsf H-E\mathsf S)=0$ 이다(물리화학 9의 영년 방정식, 수학 도구 5의 고유값 문제). 정규 직교 기저이면 $\mathsf S=\mathsf 1$ 이 되어 $\hat H$ 를 그 부분 공간에 잘라 낸 행렬의 대각화이다.

> [!IMPORTANT]
> **힐레라스–운트하임–맥도널드 정리** 선형 변분으로 얻은 근 $\epsilon_0\le\epsilon_1\le\cdots\le\epsilon_{N-1}$ 은 각각 참 준위의 상한이다: $\epsilon_k\ge E_k$. 기저 함수를 하나 더하면 새 근들은 옛 근들 사이사이에 끼어들며 모두 아래로(또는 그대로) 내려간다.

그래서 선형 변분 한 번으로 바닥 상태와 들뜬 상태의 상한을 함께 얻는다. 원자·분자 계산에서 '기저 함수 집합을 키운다'는 것이 이 정리를 쓰는 일이다(⑤의 LCAO, 탐구 활동 A). 들뜬 상태의 상한을 얻는 길을 모으면 이렇다.

| 시험 함수 | 아래 상태와의 직교 | 무엇의 상한인가 |
|---|---|---|
| 아래 상태 $k$ 개와 모두 직교하는 함수 | 아래 상태를 정확히 알아야 맞출 수 있다 | $E_k$ |
| 짝 퍼텐셜에서 홀 함수 | 모든 짝 상태와 자동으로 직교 | 가장 낮은 홀 상태(보통 $E_1$) |
| 중심력에서 $l=1$ 함수 | $l$ 이 다른 상태와 자동으로 직교 | $2p$ 준위 |
| 기저 함수 $N$ 개의 선형 결합 | 따로 맞추지 않는다 | 근 $\epsilon_k$ 가 $E_k$ 의 상한($k=0,\ldots,N-1$) |

#### 예제 4 — 기저 함수 두 개로 무한 우물 풀기

$\hbar=m=a=1$ 인 무한 우물($0<x<1$)에서 $f_1=x(1-x)$, $f_2=x^2(1-x)^2$ 를 기저로 쓰자. 직접 적분하면

$$
\mathsf H=\begin{pmatrix}1/6&1/30\\1/30&1/105\end{pmatrix},\qquad
\mathsf S=\begin{pmatrix}1/30&1/140\\1/140&1/630\end{pmatrix}
$$

이다($H_{ij}=-\frac12\int f_if_j''dx$). (1) 두 근을 구해 참값 $E_1=\pi^2/2$, $E_3=9\pi^2/2$ 와 비교하시오. (2) 왜 $E_2$ 의 상한은 나오지 않는가?

**풀이**
(1) $\det(\mathsf H-E\mathsf S)=0$ 은 $E$ 의 이차 방정식이다. 행렬식을 전개하면 $\det\mathsf S\cdot E^2-(H_{11}S_{22}+H_{22}S_{11}-2H_{12}S_{12})E+\det\mathsf H=0$ 이고, 풀면 $\epsilon_0=4.93487$, $\epsilon_1=51.065$ 이다. 참값 $4.93480$ 과 $44.413$ 에 대해 바닥 상태는 0.0015 % 높고, 둘째 근은 15 % 높다. 기저 함수 하나만 쓴 $H_{11}/S_{11}=5.000$ (1.3 % 높음)보다 바닥 상태가 크게 나아졌다.
(2) 두 기저 함수가 모두 $x=1/2$ 에 대해 짝이므로, 그 부분 공간에는 짝 상태($n=1,3,5,\ldots$)만 있다. 홀 상태 $n=2$ 의 상한을 얻으려면 $(x-\tfrac12)x(1-x)$ 같은 홀 함수를 기저에 넣어야 한다. 힐레라스–운트하임–맥도널드 정리는 '같은 대칭끼리' 순서대로 적용된다.

**의미** 둘째 근은 첫째 근보다 훨씬 덜 정확하다. 기저 함수 $N$ 개로 얻는 높은 근일수록 부분 공간의 '여유'가 적어 거칠다. 들뜬 상태가 필요하면 그만큼 기저를 키워야 한다.

#### ✔ 바로 확인

1. (O/X) 짝 퍼텐셜에서 홀 시험 함수로 계산한 변분 에너지는 첫 들뜬 상태 에너지보다 낮을 수 없다.
2. 기저 함수가 서로 직교하지 않으면 선형 변분의 방정식은 어떤 꼴이 되는가?
3. 기저 함수 3개로 얻은 셋째 근은 무엇의 상한인가?

<details>
<summary>정답</summary>

1. O — 홀 함수는 모든 짝 상태와 직교한다. 바닥 상태가 짝이고 첫 들뜬 상태가 홀인 보통의 경우 그 값은 $E_1$ 의 상한이다.
2. $\mathsf H\mathbf c=E\mathsf S\mathbf c$, $\det(\mathsf H-E\mathsf S)=0$ — 겹침 행렬 $\mathsf S$ 가 들어간 일반화 고유값 문제.
3. (같은 대칭의) 셋째 참 준위 $E_2$.

</details>

### ④ 헬륨 바닥 상태 — 유효 핵전하

#### 1차 어림에서 변분으로

원자 단위로 헬륨형 원자(핵전하 $Z$, 전자 둘)의 해밀토니안은

$$
\hat H=-\tfrac12\nabla_1^2-\tfrac12\nabla_2^2-\frac{Z}{r_1}-\frac{Z}{r_2}+\frac{1}{r_{12}}
$$

이다. 「동일 입자」에서는 전자 반발을 빼고 푼 $1s^2$ 상태($E=-Z^2$)에 반발의 기댓값 $\frac54Z\lvert E_1\rvert$ 를 더했다. $\lvert E_1\rvert=E_\mathrm{R}=\frac12E_\mathrm{h}$ 이므로 이것은 $\langle1/r_{12}\rangle=\frac58Z\ E_\mathrm{h}$ 이고, 헬륨에서 $E=-4+1.25=-2.750\ E_\mathrm{h}=-74.8\ \mathrm{eV}$ 이다. ①의 TIP대로 이 값은 상한이다. 이제 이 상한을 끌어내린다. 결과 $Z_\text{eff}=27/16$ 은 물리화학 「다전자 원자와 화학 결합」 ⑤에서 기댓값을 항마다 계산해 이미 얻었다. 여기서는 해밀토니안을 쪼개 한 줄로 얻고, 비리얼 정리와 등전자 계열로 그 오차의 성격을 본다.

각 전자는 다른 전자에 가려 $Z$ 보다 작은 핵전하를 느낄 것이다. 그 직관을 매개변수로 넣는다.

$$
\psi_t(\mathbf r_1,\mathbf r_2)=\frac{Z_\text{eff}^3}{\pi}\,e^{-Z_\text{eff}(r_1+r_2)}
$$

(스핀 부분은 단일항으로 공간 함수가 대칭이다. 「동일 입자」.) 기댓값을 하나하나 적분하는 대신, 해밀토니안을 이 함수가 고유 함수가 되는 부분과 나머지로 쪼갠다.

$$
\begin{aligned}
\hat H&=\Bigl[-\tfrac12\nabla_1^2-\frac{Z_\text{eff}}{r_1}\Bigr]+\Bigl[-\tfrac12\nabla_2^2-\frac{Z_\text{eff}}{r_2}\Bigr]\\
&\quad+(Z_\text{eff}-Z)\Bigl(\frac1{r_1}+\frac1{r_2}\Bigr)+\frac1{r_{12}}
\end{aligned}
$$

$\psi_t$ 에서 각 부분의 기댓값($E_\mathrm{h}$ 단위)은 이렇다.

| 부분 | 기댓값 | 근거 |
|---|---|---|
| 대괄호 둘 | 각각 $-Z_\text{eff}^2/2$ | 핵전하 $Z_\text{eff}$ 인 수소꼴 해밀토니안이고 $\psi_t$ 는 그 바닥 상태 |
| $(Z_\text{eff}-Z)\bigl(\frac1{r_1}+\frac1{r_2}\bigr)$ | $2(Z_\text{eff}-Z)Z_\text{eff}$ | 수소꼴 $1s$ 의 $\langle1/r\rangle=Z_\text{eff}$ (양자역학 6) |
| 전자 반발 $\frac1{r_{12}}$ | $\frac58Z_\text{eff}$ | 1차 어림의 $Z$ 를 $Z_\text{eff}$ 로 바꾼 것 |

모으면

$$
\begin{aligned}
E(Z_\text{eff})&=-Z_\text{eff}^2+2(Z_\text{eff}-Z)Z_\text{eff}+\tfrac58Z_\text{eff}\\
&=Z_\text{eff}^2-2ZZ_\text{eff}+\tfrac58Z_\text{eff}
\end{aligned}
$$

이고, $dE/dZ_\text{eff}=0$ 에서

$$
Z_\text{eff}=Z-\frac5{16},\qquad E_\text{min}=-\Bigl(Z-\frac5{16}\Bigr)^2\ E_\mathrm{h}
$$

이다. 헬륨은 $Z_\text{eff}=27/16=1.6875$, $E=-2.8477\ E_\mathrm{h}=-77.5\ \mathrm{eV}$ 로 실험값 $-79.0\ \mathrm{eV}$ 와 1.9 % 차이이다(1차 어림은 5.3 %). 최적점에서 $\langle T\rangle=Z_\text{eff}^2$, $\langle V\rangle=-2Z_\text{eff}^2$ 로 비리얼 정리가 자동으로 성립한다. $Z_\text{eff}$ 가 디딤돌 1의 척도 매개변수 역할을 하기 때문이다.

> [!NOTE]
> **가려막기 $5/16$ 의 뜻** 한 전자의 전하 구름이 완전히 안쪽에 있다면 다른 전자가 느끼는 핵전하는 $Z-1$ 이다. 실제로는 두 전자가 같은 크기의 구름이므로 서로를 일부만 가린다. 변분법은 그 정도를 $5/16\approx0.31$ 로 정해 준다. 유효 핵전하가 작아진 만큼 오비탈이 부푼다. 헬륨의 오비탈 반지름 $\langle r\rangle=\frac{3}{2Z_\text{eff}}a_0=0.89\ a_0$ 는 $Z=2$ 인 경우의 $0.75\ a_0$ 보다 크다.

#### 예제 5 — 헬륨형 등전자 계열과 수소 음이온

$\mathrm{H^-}$, $\mathrm{He}$, $\mathrm{Li^+}$, $\mathrm{Be^{2+}}$ ($Z=1\sim4$)의 변분 에너지를 구하고, 정확한 비상대론 에너지($-0.5278$, $-2.9037$, $-7.2799$, $-13.6556\ E_\mathrm{h}$)와 비교하시오. 이 시험 함수로 $\mathrm{H^-}$ 가 안정하다(H 원자 + 전자보다 낮다)는 것을 보일 수 있는가?

**풀이**

| 계 | $Z_\text{eff}$ | 변분 $E$ ($E_\mathrm{h}$) | 정확한 $E$ ($E_\mathrm{h}$) | 차이 (eV) | 상대 오차 |
|---|---|---|---|---|---|
| $\mathrm{H^-}$ | 0.6875 | $-0.4727$ | $-0.5278$ | 1.50 | 10.4 % |
| $\mathrm{He}$ | 1.6875 | $-2.8477$ | $-2.9037$ | 1.53 | 1.9 % |
| $\mathrm{Li^+}$ | 2.6875 | $-7.2227$ | $-7.2799$ | 1.56 | 0.79 % |
| $\mathrm{Be^{2+}}$ | 3.6875 | $-13.5977$ | $-13.6556$ | 1.58 | 0.42 % |

**의미** 오차가 eV 단위로는 거의 일정하고(약 1.5 eV), 상대 오차만 $Z$ 가 커질수록 줄어든다. 두 전자가 서로를 '피하는' 효과(전자 상관)를 한 개의 지수로는 담지 못해 생기는 오차이며, 그 크기가 핵전하와 거의 무관하다는 뜻이다. $\mathrm{H^-}$ 의 변분 에너지 $-0.4727\ E_\mathrm{h}$ 는 수소 원자 + 멀리 떨어진 전자의 문턱 $-0.5\ E_\mathrm{h}$ 보다 **높다.** 상한이 문턱 위에 있으므로 이 계산으로는 속박 여부를 판정할 수 없다(문제 17에서 비슷한 판정 논리를 쓴다). 실제로는 문턱보다 $0.028\ E_\mathrm{h}=0.75\ \mathrm{eV}$ 아래에 묶여 있고(수소의 전자 친화도), 두 전자에 다른 지수를 주는 시험 함수로 이를 보이는 길은 물리화학 「다전자 원자와 화학 결합」 문제 13에서 보았다. 태양 대기의 $\mathrm{H^-}$ 이온이 가시광선·적외선을 흡수해 태양 빛깔을 정하는 데 큰 몫을 한다.

<!-- fig:qmech-10-helium-variational -->

#### ✔ 바로 확인

1. 헬륨형 원자의 변분 최적 지수는 $Z_\text{eff}=Z-5/16$ 이다. 이 값이 $Z-1$ 보다 큰 까닭은?
2. (O/X) 변분 에너지 $-77.5\ \mathrm{eV}$ 가 실험값 $-79.0\ \mathrm{eV}$ 보다 높은 것은 변분 원리와 맞는다.
3. 최적 $Z_\text{eff}$ 에서 헬륨의 $\langle T\rangle$ 와 $\langle V\rangle$ 는 몇 $E_\mathrm{h}$ 인가?

<details>
<summary>정답</summary>

1. 두 전자의 구름이 같은 크기여서 한 전자가 다른 전자를 완전히 가리지 못하기 때문이다.
2. O — 변분 에너지는 상한이다.
3. $\langle T\rangle=2.848$, $\langle V\rangle=-5.695$ — $E=-\langle T\rangle=\tfrac12\langle V\rangle$.

</details>

### ⑤ 수소 분자 이온 Ⅰ — LCAO 와 세 적분

#### 시험 함수와 행렬 원소

물리화학 9의 보른–오펜하이머 근사에 따라 두 양성자를 거리 $R$ 에 고정하면, 전자의 해밀토니안은 원자 단위로

$$
\hat H=-\tfrac12\nabla^2-\frac1{r_A}-\frac1{r_B}+\frac1R
$$

이다($1/R$ 은 핵끼리의 반발로 전자에게는 상수). 시험 함수는 두 핵에 중심을 둔 수소 $1s$ 오비탈 $\psi_A=e^{-r_A}/\sqrt\pi$, $\psi_B=e^{-r_B}/\sqrt\pi$ 의 선형 결합이다(LCAO). ③의 선형 변분에 기저 함수 두 개를 쓰는 셈이다. 두 핵이 같으므로 $H_{AA}=H_{BB}$ 이고 $2\times2$ 영년 방정식의 해는 대칭만으로 정해진다(물리화학 9 ⑩).

$$
\psi_\pm=\frac{\psi_A\pm\psi_B}{\sqrt{2(1\pm S)}},\qquad
E_\pm=\frac{H_{AA}\pm H_{AB}}{1\pm S}
$$

행렬 원소는 $\psi_A$ 가 수소 해밀토니안의 고유 함수라는 사실로 정리된다. $\bigl(-\frac12\nabla^2-\frac1{r_A}\bigr)\psi_A=E_{1s}\psi_A$ ($E_{1s}=-\frac12E_\mathrm{h}$)이므로 $\hat H\psi_A=\bigl(E_{1s}+\frac1R-\frac1{r_B}\bigr)\psi_A$ 이고

$$
\begin{aligned}
H_{AA}&=E_{1s}+\frac1R-D,\qquad
D\equiv\int\frac{\psi_A^2}{r_B}\,d\tau\\
H_{AB}&=\Bigl(E_{1s}+\frac1R\Bigr)S-X,\qquad
X\equiv\int\frac{\psi_A\psi_B}{r_A}\,d\tau
\end{aligned}
$$

이다($H_{AB}$ 는 $\hat H\psi_B$ 를 쓰고 대칭 $\int\psi_A\psi_B/r_B=\int\psi_A\psi_B/r_A$ 을 썼다). **직접 적분** $D$ 는 핵 A 주위의 전자 구름이 핵 B 에 끌리는 에너지이고, **교환 적분** $X$ 는 두 오비탈의 겹침 밀도 $\psi_A\psi_B$ 가 핵에 끌리는 에너지로 고전적 대응물이 없다. 둘을 넣으면

$$
E_\pm=E_{1s}+\frac1R-\frac{D\pm X}{1\pm S}
$$

이다. 이제 세 적분을 디딤돌 2의 타원 좌표로 직접 계산한다.

#### 겹침 적분 $S(R)$

$\psi_A\psi_B=e^{-(r_A+r_B)}/\pi=e^{-R\mu}/\pi$. $\phi$ 적분이 $2\pi$ 를 주므로

$$
\begin{aligned}
S&=\frac{R^3}{4}\int_1^\infty\!d\mu\int_{-1}^1\!d\nu\,(\mu^2-\nu^2)e^{-R\mu}\\
&=\frac{R^3}{4}\int_1^\infty\Bigl(2\mu^2-\frac23\Bigr)e^{-R\mu}d\mu
\end{aligned}
$$

이다. $\int_1^\infty e^{-R\mu}d\mu=e^{-R}/R$, $\int_1^\infty\mu^2e^{-R\mu}d\mu=e^{-R}\bigl(\frac1R+\frac2{R^2}+\frac2{R^3}\bigr)$ (부분 적분 두 번)을 넣으면

$$
S(R)=e^{-R}\Bigl(1+R+\frac{R^2}{3}\Bigr)
$$

이다. $R=0$ 에서 1(완전히 겹침), 멀어지면 $e^{-R}$ 로 사라진다.

#### 직접 적분 $D(R)$

$\psi_A^2=e^{-2r_A}/\pi=e^{-R(\mu+\nu)}/\pi$, $\dfrac{\mu^2-\nu^2}{r_B}=\dfrac{2(\mu+\nu)}{R}$ 이므로

$$
D=\frac{R^2}{2}\int_1^\infty\!d\mu\int_{-1}^1\!d\nu\,(\mu+\nu)\,e^{-R(\mu+\nu)}
$$

이다. 안쪽 적분은 $u=\mu+\nu$ 로 바꾸어 $\int_{\mu-1}^{\mu+1}ue^{-Ru}du$ 이고, 바깥 적분까지 하면(문제 없이 지수 함수 적분의 반복이다)

$$
D(R)=\frac1R-\Bigl(1+\frac1R\Bigr)e^{-2R}
$$

이다. 멀리서는 $1/R$, 곧 전자 구름 전체가 핵 A 에 모인 것처럼 핵 B 에 끌린다. $1/R-D=(1+1/R)e^{-2R}$ 은 중성 수소 원자와 양성자 사이의 고전적 정전기 반발로, 구름이 핵 B 를 감싸는 만큼 가림이 덜해 생긴다.

#### 교환 적분 $X(R)$

$\psi_A\psi_B=e^{-R\mu}/\pi$, $\dfrac{\mu^2-\nu^2}{r_A}=\dfrac{2(\mu-\nu)}{R}$ 이므로 $\nu$ 의 홀수 항이 사라져

$$
\begin{aligned}
X&=\frac{R^2}{2}\int_1^\infty\!d\mu\int_{-1}^1\!d\nu\,(\mu-\nu)e^{-R\mu}\\
&=R^2\int_1^\infty\mu e^{-R\mu}d\mu=(1+R)\,e^{-R}
\end{aligned}
$$

이다. 이 세 결과가 물리화학 9 ⑩ 표의 $S$, $j'=D$, $k'=X$ 이다.

<!-- fig:qmech-10-h2plus-integrals -->

#### 예제 6 — $R=3.0\ a_0$ 에서의 결합·반결합 준위

$R=3.0\ a_0$ 에서 (1) $S$, $D$, $X$ 를 구하고 (2) $E_\pm$ 를 원자 둘이 떨어진 극한 $E_{1s}=-0.5\ E_\mathrm{h}$ (수소 원자 + 양성자) 기준으로 eV 로 나타내시오. (3) $S$ 를 무시하면 결과가 어떻게 달라지는가?

**풀이**
(1) $e^{-3}=0.04979$, $e^{-6}=0.002479$. $S=0.04979(1+3+3)=0.3485$, $D=\frac13-\frac43(0.002479)=0.3300$, $X=4(0.04979)=0.1991$.
(2) $E_+-E_{1s}=\frac13-\frac{0.3300+0.1991}{1.3485}=0.3333-0.3924=-0.0591\ E_\mathrm{h}=-1.61\ \mathrm{eV}$,
$E_--E_{1s}=\frac13-\frac{0.3300-0.1991}{0.6515}=0.3333-0.2009=+0.1324\ E_\mathrm{h}=+3.60\ \mathrm{eV}$.
(3) 분모를 1로 두면 $E_\pm-E_{1s}=\frac13-0.3300\mp0.1991$, 곧 $-0.196\ E_\mathrm{h}$ 와 $+0.202\ E_\mathrm{h}$ 로 결합 쪽이 세 배 넘게 과장되고 위아래가 거의 대칭이 된다.

**의미** 겹침을 제대로 넣으면 반결합 준위는 결합 준위가 내려간 것($1.61\ \mathrm{eV}$)의 두 배 넘게($3.60\ \mathrm{eV}$) 올라간다. 고전적 반발 $1/R-D=0.0033\ E_\mathrm{h}$ 는 작고, 결합과 반결합을 가르는 것은 교환 적분 $X$ 이다. $S$ 와 $X$ 는 둘 다 겹침에서 나오므로 같은 $e^{-R}$ 로 줄어든다. 결합은 **겹침이 만드는 간섭**이다.

#### ✔ 바로 확인

1. (O/X) 직접 적분 $D(R)$ 는 고전 정전기학으로 해석할 수 있지만 교환 적분 $X(R)$ 는 그렇지 않다.
2. 큰 $R$ 에서 $S$, $X$, $1/R-D$ 는 각각 어떤 지수 함수로 줄어드는가?
3. 타원 좌표에서 $e^{-r_A-r_B}$ 는 어떤 꼴이 되는가?

<details>
<summary>정답</summary>

1. O — $D$ 는 전자 구름 $\psi_A^2$ 와 핵 B 의 인력, $X$ 는 두 오비탈의 곱(겹침 밀도)이 들어가 양자적 간섭에서만 생긴다.
2. $S$, $X\sim e^{-R}$ (오비탈 하나의 꼬리), $1/R-D\sim e^{-2R}$ (전자 밀도 $\psi_A^2$ 의 꼬리).
3. $e^{-R\mu}$ — 한 변수 $\mu$ 에만 의존한다.

</details>

### ⑥ 수소 분자 이온 Ⅱ — 에너지 곡선과 결합의 진단

#### 결합 곡선과 결합의 기원

⑤의 세 적분을 넣고 정리하면 결합 준위의 에너지(수소 원자 + 양성자 기준)가 닫힌 꼴로 나온다.

$$
\begin{aligned}
\Delta E_+(R)&=E_+-E_{1s}\\
&=\frac{(1+R)e^{-2R}+\bigl(1-\frac23R^2\bigr)e^{-R}}{R\,(1+S)}
\end{aligned}
$$

분자를 둘로 나누어 보면 결합의 기원이 드러난다. $(1+R)e^{-2R}/R=1/R-D$ 는 앞에서 본 고전적 반발로 언제나 양수이다. $(1-\frac23R^2)e^{-R}/R=S/R-X$ 는 겹침에서 나온 **간섭 항**으로, $R>\sqrt{3/2}=1.22\ a_0$ 에서 음수이다. 평형 근처에서 결합을 만드는 것은 이 간섭 항이고, 아주 가까워지면 핵끼리의 반발이 이긴다. 반결합 준위 $\Delta E_-$ 는 모든 $R$ 에서 양수로, 최소가 없는 반발 곡선이다.

$\Delta E_+(R)$ 를 수치로 최소화하면

$$
R_e=2.49\ a_0=1.32\ \text{Å},\quad D_e=1.76\ \mathrm{eV}
$$

이다($D_e=0.0648\ E_\mathrm{h}$). 타원 좌표에서 슈뢰딩거 방정식을 변수 분리해 푼 정확한 값은 $R_e=2.00\ a_0=1.06\ \text{Å}$, $D_e=2.79\ \mathrm{eV}$ 이다. LCAO 는 결합을 25 % 길게, 37 % 약하게 준다. 변분 원리 덕분에 각 $R$ 에서 $E_+$ 는 참 에너지의 상한이고, 따라서 LCAO 결합 에너지는 참값의 **하한**이다. 결합이 생긴다는 정성적 결론은 이 계산만으로 확실하다.

<!-- fig:qmech-10-h2plus-curves -->

#### 비리얼 정리로 진단하기 — 오비탈이 수축해야 한다

디딤돌 1의 척도 논증을 전자 좌표와 핵간 거리를 함께 늘이는 데 쓰면, 분자의 정확한 전자 에너지 $E(R)$ (핵 반발 포함)에 대해

$$
2\langle T\rangle+\langle V\rangle=-R\,\frac{dE}{dR}
$$

가 성립한다($\langle V\rangle$ 는 핵 반발까지 포함한 퍼텐셜 에너지). 평형 거리에서는 오른쪽이 0이므로 원자에서와 같은 $E=-\langle T\rangle$ 이다. 결합이 생기면 $E$ 가 $E_{1s}$ 아래로 내려가므로 **운동 에너지는 원자보다 커져야** 한다. 즉 전자가 핵 쪽으로 더 조여야 한다.

LCAO 의 운동 에너지는 $\langle-\frac12\nabla^2\rangle_{AA}=\frac12$, $\langle\psi_A\vert-\frac12\nabla^2\vert\psi_B\rangle=X-\frac12S$ (수소의 고유값 방정식을 다시 쓴 것)에서

$$
\langle T\rangle_+=\frac{\frac12+X-\frac12S}{1+S}
$$

이다. $R_e=2.49$ 에서 $\langle T\rangle_+=0.383\ E_\mathrm{h}$ 인데 $-E_+=0.565\ E_\mathrm{h}$ 이다. 비리얼 정리가 크게 깨진다. 원자 오비탈의 크기를 그대로 둔 탓이다. 처방은 지수를 매개변수로 넣은 $e^{-\zeta r_A}$ 이고(척도 매개변수가 생겨 비리얼 정리가 회복된다), $R$ 과 $\zeta$ 를 함께 최적화하면 $\zeta=1.24$, $R_e=2.00\ a_0$, $D_e=2.35\ \mathrm{eV}$ 가 된다. $\zeta>1$ 은 결합 속에서 전자가 원자일 때보다 조여 있다는 뜻이다. 남은 0.44 eV 의 차이는 전자 구름이 상대 핵 쪽으로 쏠리는 **편극**($2p_z$ 성분)을 넣어야 메워진다.

| 시험 함수 | $R_e$ ($a_0$) | $D_e$ (eV) | 빠진 것 |
|---|---|---|---|
| LCAO, $\zeta=1$ | 2.49 | 1.76 | 수축, 편극 |
| LCAO, $\zeta$ 최적화 ($\zeta=1.24$) | 2.00 | 2.35 | 편극 |
| 정확한 해 | 2.00 | 2.79 | — |

#### 예제 7 — LCAO 곡선으로 진동수 어림하기

$\Delta E_+(R)$ 의 평형점 곡률을 수치로 구하면 $k=d^2E/dR^2=0.0628\ E_\mathrm{h}/a_0^2$ 이다. (1) $k$ 를 N/m 로 바꾸고 (2) 진동 파수 $\tilde\nu=\omega/2\pi c$ 를 구해 실제 값(약 $2300\ \mathrm{cm^{-1}}$)과 비교하시오. (3) 영점 에너지는 결합 에너지의 몇 %인가? ($E_\mathrm{h}/a_0^2=1557\ \mathrm{N/m}$, 환산 질량 $m_p/2$, $m_p=1836m_e$, 원자 단위의 진동수 $1\ E_\mathrm{h}/\hbar$ 는 $219\,475\ \mathrm{cm^{-1}}$)

**풀이**
(1) $k=0.0628\times1557=97.8\ \mathrm{N/m}$.
(2) 원자 단위로 $\omega=\sqrt{k/\mu}=\sqrt{0.0628/918}=8.27\times10^{-3}\ E_\mathrm{h}/\hbar$, $\tilde\nu=8.27\times10^{-3}\times219\,475=1.82\times10^3\ \mathrm{cm^{-1}}$. 실제보다 약 20 % 작다.
(3) $\frac12\hbar\omega=4.14\times10^{-3}\ E_\mathrm{h}=0.113\ \mathrm{eV}$, $D_e$ 의 6.4 %.

**점검** 결합이 너무 길고 약하게 나온 퍼텐셜 곡선은 바닥이 넓고 얕아 곡률도 작다. 세 가지 오차($R_e$ 가 길다, $D_e$ 가 작다, $\omega$ 가 작다)는 한 가지 원인, 곧 '오비탈이 덜 조여 있다'에서 함께 나온다. 대략 $k\sim D_e/R_e^2$ 로 어림하면 $0.0648/2.49^2=0.0105$ 로 크기 규모는 맞추지만, 곡률은 모양에 민감하므로 실제 계산이 필요하다.

#### ✔ 바로 확인

1. $\mathrm{H_2^+}$ 의 LCAO 결합 에너지 1.76 eV 는 참값의 상한인가 하한인가?
2. (O/X) 분자의 평형 거리에서도 $E=-\langle T\rangle$ 가 성립한다.
3. LCAO 계산에서 $\langle T\rangle_+<-E_+$ 였다. 오비탈 지수 $\zeta$ 를 1보다 크게 해야 하는가 작게 해야 하는가?

<details>
<summary>정답</summary>

1. 하한 — 에너지가 상한이므로 결합 에너지(원자 극한과의 차)는 실제보다 작게 나온다.
2. O — $2\langle T\rangle+\langle V\rangle=-R\,dE/dR=0$.
3. 크게 — 운동 에너지를 키우려면 오비탈이 수축해야 한다($\langle T\rangle\propto\zeta^2$).

</details>

### ⑦ WKB 근사의 유도와 적용 조건

#### 국소 파장이라는 생각

$V$ 가 일정하면 해는 $e^{\pm ipx/\hbar}$ 이다. $V(x)$ 가 천천히 변하면 각 자리에서 그 자리의 운동량 $p(x)=\sqrt{2m(E-V(x))}$ 로 진동하는 '국소 평면파'를 이어 붙이면 될 것 같다. 1926년 벤첼(Wentzel)·크라머르스(Kramers)·브릴루앙(Brillouin)이 각각 이 생각을 체계화했고, 그 이름 머리글자를 따서 **WKB 근사**라 부른다. 고전 극한($\hbar\to0$)에서 출발하는 근사이므로 **준고전 근사**라고도 한다.

#### $\hbar$ 의 거듭제곱 전개

시간 무관 슈뢰딩거 방정식 $-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi$, 곧 $\psi''=-\frac{p^2}{\hbar^2}\psi$ 에 $\psi=e^{i\sigma(x)/\hbar}$ 를 넣으면 ($\sigma$ 는 복소 함수)

$$
\sigma'^2-i\hbar\,\sigma''=p(x)^2
$$

이다. 이 식은 아직 정확하다. $\hbar$ 를 작은 양으로 보고 $\sigma=\sigma_0+\hbar\sigma_1+\cdots$ 를 넣어 같은 차수끼리 모은다.

$$
\begin{aligned}
\hbar^0:&\quad\sigma_0'^2=p^2\;\Rightarrow\;\sigma_0=\pm\int p\,dx\\
\hbar^1:&\quad2\sigma_0'\sigma_1'=i\sigma_0''\;\Rightarrow\;\sigma_1=\frac i2\ln p
\end{aligned}
$$

$e^{i\sigma_1}=p^{-1/2}$ 이므로 두 차수까지의 해는

$$
\boxed{\;\psi(x)\approx\frac{C}{\sqrt{p(x)}}\exp\Bigl(\pm\frac{i}{\hbar}\int^xp\,dx'\Bigr)\;}
$$

이다. 고전적으로 금지된 곳($E<V$)에서는 $p=i\lvert p\rvert$ 로 바뀌어 $\psi\approx\frac{C}{\sqrt{\lvert p\rvert}}\exp\bigl(\pm\frac1\hbar\int^x\lvert p\rvert dx'\bigr)$ 이다. 위상은 고전 작용 $\int p\,dx$ 를 $\hbar$ 로 나눈 것이다.

**진폭의 뜻** 진동하는 두 해를 겹친 정상파에서 $\lvert\psi\rvert^2$ 를 몇 파장에 걸쳐 평균하면 $\propto1/p\propto1/v$ 이다. 고전 입자가 느리게 지나가는 곳(전환점 근처)에 오래 머무는 것과 같다(준비 운동 Q3). 진행파 하나의 확률 흐름은 양자역학 1의 식으로 $j=\frac{\hbar}{m}\mathrm{Im}(\psi^*\psi')=\frac{\lvert C\rvert^2}{m}$ 이 되어 **자리에 무관하다.** 진폭 $1/\sqrt p$ 는 확률 보존이 요구하는 바로 그 인자이다.

<!-- fig:qmech-10-local-wavelength -->

#### 적용 조건

전개가 의미 있으려면 둘째 항이 첫째 항보다 훨씬 작아야 한다: $\hbar\lvert\sigma_0''\rvert\ll\sigma_0'^2$, 곧 $\hbar\lvert p'\rvert\ll p^2$ 이다. 국소 파장 $\lambda=h/p$ 로 쓰면

$$
\frac{1}{2\pi}\left\lvert\frac{d\lambda}{dx}\right\rvert\ll1
\quad\Longleftrightarrow\quad
\frac{\hbar m\lvert V'(x)\rvert}{p(x)^3}\ll1
$$

이다($p'=-mV'/p$). **한 파장을 지나는 동안 파장이 거의 변하지 않아야 한다.** 이 조건은 $p\to0$ 인 **전환점**에서 반드시 깨진다. 전환점에서 $1/\sqrt p$ 가 발산하는 것은 근사가 무너졌다는 신호일 뿐 실제 파동 함수는 유한하다. 전환점을 건너는 방법이 ⑧의 주제이다.

#### 예제 8 — 균일한 전기장 속 전자의 WKB 영역

전자가 크기 $10\ \mathrm{MV/m}$ 인 균일한 전기장에 맞서 움직여 전환점 $x_t$ 에서 멈춘다. (1) 전환점에서 거리 $s$ 인 곳의 $\delta\equiv\hbar m\lvert V'\rvert/p^3$ 을 $s$ 와 길이 $\ell=(\hbar^2/2mF)^{1/3}$ ($F=e\mathcal{E}$)로 나타내고 (2) $\ell$ 과 $\delta<0.1$ 이 되는 거리, 그곳의 운동 에너지를 구하시오.

**풀이**
(1) $V'=F$, $p=\sqrt{2mFs}$ 이므로 $\delta=\dfrac{\hbar mF}{(2mFs)^{3/2}}=\dfrac{\hbar}{2\sqrt{2mF}}\,s^{-3/2}=\dfrac12\Bigl(\dfrac{\ell}{s}\Bigr)^{3/2}$.
(2) $F=1.602\times10^{-12}\ \mathrm{N}$, $\ell=\Bigl(\dfrac{(1.055\times10^{-34})^2}{2(9.109\times10^{-31})(1.602\times10^{-12})}\Bigr)^{1/3}=1.56\ \mathrm{nm}$. $\delta<0.1$ 이면 $(\ell/s)^{3/2}<0.2$, $s>\ell/0.2^{2/3}=2.92\ell=4.57\ \mathrm{nm}$. 그곳의 운동 에너지 $Fs=0.010\ \mathrm{eV/nm}\times4.57\ \mathrm{nm}=0.046\ \mathrm{eV}$.

**의미** 전환점에서 $\ell$ 의 몇 배 이상 떨어지면 WKB 가 잘 맞는다. $\ell$ 은 퍼텐셜이 $F\ell$ 만큼 변하는 거리와 그 에너지의 드브로이 파장이 같아지는 길이로, 선형 퍼텐셜의 유일한 길이 눈금이다. ⑧에서 이 $\ell$ 이 에어리 함수의 변수 눈금으로 다시 나온다.

#### ✔ 바로 확인

1. WKB 파동 함수의 진폭이 $1/\sqrt{p}$ 에 비례하는 까닭을 확률 흐름으로 설명하시오.
2. (O/X) WKB 근사는 입자의 질량이 클수록, 에너지가 높을수록 잘 맞는다.
3. 금지 영역의 WKB 해를 쓰시오.

<details>
<summary>정답</summary>

1. 진행파의 흐름은 $j=\lvert\psi\rvert^2v=\lvert C\rvert^2/m$ 이어야 일정하다. $v\propto p$ 이므로 $\lvert\psi\rvert^2\propto1/p$.
2. O — $p$ 가 클수록 $\hbar m\lvert V'\rvert/p^3$ 이 작다. 고전 극한일수록 정확하다.
3. $\psi\approx\dfrac{C}{\sqrt{\lvert p\rvert}}\exp\Bigl(\pm\dfrac1\hbar\int^x\lvert p\rvert dx'\Bigr)$, $\lvert p\rvert=\sqrt{2m(V-E)}$

</details>

### ⑧ 전환점의 연결 공식과 양자화 조건

#### 전환점 근처에서는 정확히 푼다

오른쪽 전환점 $x_2$ ($V(x_2)=E$, 오른쪽이 금지 영역)를 보자. 전환점 근처에서는 퍼텐셜을 직선으로 근사할 수 있다: $V(x)\approx E+F(x-x_2)$, $F=V'(x_2)>0$. 그러면 방정식은 $\psi''=\frac{2mF}{\hbar^2}(x-x_2)\psi$ 이고, 예제 8의 길이 $\ell=(\hbar^2/2mF)^{1/3}$ 로 $z=(x-x_2)/\ell$ 을 쓰면

$$
\frac{d^2\psi}{dz^2}=z\,\psi
$$

곧 에어리 방정식이다(디딤돌 3). 금지 영역으로 갈수록 감쇠해야 하므로 $\psi=A\,\mathrm{Ai}(z)$ 이다.

#### 점근 꼴을 맞추기

직선 근사가 맞으면서 전환점에서 충분히 먼 곳($\ell\ll\lvert x-x_2\rvert$, 예제 8)에서는 WKB 와 에어리 함수의 점근 꼴이 둘 다 맞으므로 둘을 비교할 수 있다. 직선 퍼텐셜에서 $\lvert p\rvert=\frac\hbar\ell\lvert z\rvert^{1/2}$ 이고

$$
\frac1\hbar\int_{x_2}^{x}\lvert p\rvert\,dx'=\int_0^z z'^{1/2}dz'=\frac23z^{3/2}
$$

이다. 이것은 $\mathrm{Ai}$ 의 점근 꼴에 있는 지수 그대로이다. 디딤돌 3의 상자에 적은 점근 꼴과 WKB 해를 항목마다 맞추면 이렇다.

| 항목 | 금지 쪽($z>0$) | 허용 쪽($z<0$) | WKB 해에서 |
|---|---|---|---|
| 지수·위상 | $e^{-\frac23z^{3/2}}$ | $\cos\bigl(\frac23\lvert z\rvert^{3/2}-\frac\pi4\bigr)$ | $\frac1\hbar\int\lvert p\rvert\,dx'$ 와 $-\frac\pi4$ |
| 진폭의 꼴 | $z^{-1/4}$ | $\lvert z\rvert^{-1/4}$ | $1/\sqrt{\lvert p\rvert}$ |
| 계수 | $\frac1{2\sqrt\pi}$ | $\frac1{\sqrt\pi}$ | 금지 쪽 $C$, 허용 쪽 $2C$ |

이 셋을 그대로 옮기면 **연결 공식**을 얻는다.

$$
\begin{aligned}
&\frac{2C}{\sqrt{p}}\cos\Bigl(\frac1\hbar\int_x^{x_2}p\,dx'-\frac\pi4\Bigr)\\
&\qquad\longleftrightarrow\;\;
\frac{C}{\sqrt{\lvert p\rvert}}\exp\Bigl(-\frac1\hbar\int_{x_2}^{x}\lvert p\rvert\,dx'\Bigr)
\end{aligned}
$$

왼쪽은 허용 영역($x<x_2$), 오른쪽은 금지 영역($x>x_2$)이다. $\mathrm{Bi}$ 에서는 같은 방법으로 $-\frac{1}{\sqrt p}\sin\bigl(\frac1\hbar\int_x^{x_2}p\,dx'-\frac\pi4\bigr)\leftrightarrow\frac1{\sqrt{\lvert p\rvert}}\exp\bigl(+\frac1\hbar\int_{x_2}^x\lvert p\rvert dx'\bigr)$ 이 나온다(⑩에서 쓴다). 왼쪽 전환점(왼쪽이 금지 영역)은 거울에 비춘 같은 공식이다.

<!-- fig:qmech-10-connection -->

#### 양자화 조건

전환점이 둘인 우물 $x_1<x<x_2$ 를 생각하자. 왼쪽 전환점에서 이어 온 해와 오른쪽 전환점에서 이어 온 해가 우물 속에서 같아야 한다.

$$
\begin{aligned}
\psi&\approx\frac{2C_1}{\sqrt p}\cos\bigl(\theta(x)-\tfrac\pi4\bigr),\quad\theta(x)\equiv\frac1\hbar\int_{x_1}^xp\,dx'\\
\psi&\approx\frac{2C_2}{\sqrt p}\cos\bigl(\Theta-\theta(x)-\tfrac\pi4\bigr),\quad\Theta\equiv\frac1\hbar\int_{x_1}^{x_2}p\,dx
\end{aligned}
$$

두 코사인이 모든 $x$ 에서 비례하려면 $\cos(\theta-\frac\pi4)$ 와 $\cos\bigl(\theta-(\Theta-\frac\pi4)\bigr)$ 의 위상 차가 $\pi$ 의 정수배, 곧 $\Theta-\frac\pi4=\frac\pi4+n\pi$ 이어야 한다.

$$
\boxed{\;\oint p\,dx=2\int_{x_1}^{x_2}p\,dx=\Bigl(n+\frac12\Bigr)h\;}
$$

이것이 WKB **양자화 조건**이다($n=0,1,2,\ldots$). 고전역학 9의 작용 변수 $J=\frac1{2\pi}\oint p\,dx$ 를 $J=n\hbar$ 로 놓은 옛 양자론의 보어–조머펠트 조건($\oint p\,dx=nh$)에 $\frac12$ 이 붙은 꼴이다. $\frac12$ 은 전환점마다 파동이 금지 영역으로 스며들며 얻는 위상 $\pi/4$ 두 개에서 왔다. $n$ 은 파동 함수의 마디 수이다.

벽이 무한히 높으면 스며듦이 없고 그 자리에서 $\psi=0$, 곧 $\psi\propto\sin\theta=\cos(\theta-\frac\pi2)$ 이다. 위상 $\pi/4$ 대신 $\pi/2$ 가 들어가므로 조건이 달라진다.

| 우물의 양 끝 | 끝마다의 위상 | 양자화 조건 $\oint p\,dx$ | 예 |
|---|---|---|---|
| 매끄러운 벽 둘 | $\pi/4$, $\pi/4$ | $(n+\frac12)h$ | 조화 진동자 |
| 매끄러운 벽 하나 + 수직 벽 하나 | $\pi/4$, $\pi/2$ | $(n+\frac34)h$ | 바닥에서 튀는 공, 반쪽 진동자 |
| 수직 벽 둘 | $\pi/2$, $\pi/2$ | $(n+1)h$ | 무한 네모 우물(정확) |

<!-- sim:mj-wkb-vs-exact -->

#### 예제 9 — 반쪽 진동자: 벽이 하나인 경우

$x<0$ 에 무한히 높은 벽이 있고 $x>0$ 에서 $V=\frac12m\omega^2x^2$ 인 퍼텐셜의 준위를 WKB 로 구하고, 정확한 준위와 비교하시오.

**풀이** 전환점은 수직 벽 $x=0$ 과 매끄러운 $x_t=\sqrt{2E/m\omega^2}$ 이다. $\int_0^{x_t}p\,dx$ 는 STEP 1 Q4의 타원 넓이의 $\frac14$, 곧 $\frac{\pi E}{2\omega}$ 이다. 표의 둘째 줄 조건 $2\int_0^{x_t}p\,dx=(n+\frac34)h$ 에서

$$
\frac{\pi E}{\omega}=\Bigl(n+\frac34\Bigr)2\pi\hbar
\;\;\Longrightarrow\;\;
E_n=\Bigl(2n+\frac32\Bigr)\hbar\omega
$$

정확한 답은 온전한 진동자의 홀 상태($x=0$ 에서 0인 것)들, 곧 $\frac32\hbar\omega,\ \frac72\hbar\omega,\ldots$ 이므로 WKB 가 **정확하다.** 벽 보정 $\frac34$ 을 잊고 $\frac12$ 을 쓰면 $(2n+1)\hbar\omega$ 로 틀린다.

#### ✔ 바로 확인

1. 양자화 조건의 $\frac12$ 은 어디에서 오는가?
2. (O/X) 연결 공식을 쓰려면 전환점 근처에서 퍼텐셜이 직선으로 근사되는 구간이 $\ell$ 보다 충분히 넓어야 한다.
3. 무한 네모 우물(너비 $a$)에 수직 벽 둘의 조건을 쓰면 어떤 준위가 나오는가?

<details>
<summary>정답</summary>

1. 두 전환점에서 파동이 금지 영역으로 스며들며 각각 위상 $\pi/4$ 를 얻기 때문이다(에어리 함수의 점근 꼴).
2. O — 직선 근사가 맞는 구간 안에 WKB 가 맞는 곳($\lvert x-x_2\rvert\gg\ell$)이 있어야 둘을 맞출 수 있다.
3. $2pa=(n+1)h$, $p=\frac{(n+1)\pi\hbar}{a}$, $E=\frac{(n+1)^2\pi^2\hbar^2}{2ma^2}$ — 정확한 준위와 같다.

</details>

### ⑨ 양자화 조건의 응용 — 진동자, 튀는 중성자, 수소 원자

#### 조화 진동자와 상태 세기

$\oint p\,dx=2\pi E/\omega$ (Q4)이므로 조건은 $E_n=(n+\frac12)\hbar\omega$ 로 **모든 $n$ 에서 정확하다.** 진동자에서는 $\hbar$ 의 더 높은 차수 보정이 양자화 조건에 모두 0을 더해 주어, 근사가 우연이 아니라 구조적으로 정확한 특별한 경우이다(모스 퍼텐셜도 WKB 가 정확한 준위를 준다). 양자화 조건은 또 하나의 쓸모가 있다. 에너지 $E$ 아래의 상태 수는 $N(E)\approx\oint p\,dx/h$, 곧 **위상 공간 넓이를 $h$ 로 나눈 것**이다. 위상 공간의 넓이 $h$ 마다 상태가 하나 있다는 이 규칙이 열·통계물리학에서 상태 밀도를 세는 출발점이 된다.

#### 선형 퍼텐셜 — 바닥에서 튀는 입자

수직 벽(바닥) 위에서 중력 $V=mgz$ ($z>0$)를 받는 입자를 보자. 정확한 해는 에어리 함수 $\psi=\mathrm{Ai}\bigl(\frac{z}{z_0}-\frac{E}{mgz_0}\bigr)$, $z_0=(\hbar^2/2m^2g)^{1/3}$ 이다(예제 8의 $\ell$ 과 같은 것). 바닥에서 $\psi(0)=0$ 이려면 $\mathrm{Ai}$ 의 영점에 맞아야 하므로

$$
E_n=a_n\,mgz_0=a_n\Bigl(\frac{mg^2\hbar^2}{2}\Bigr)^{1/3},\qquad n=1,2,\ldots
$$

이다($a_n$ 은 디딤돌 3의 영점). WKB 는 벽 하나의 조건 $2\int_0^{z_t}p\,dz=(n-\frac14)h$ ($n=1,2,\ldots$; 표의 $n+\frac34$ 에서 번호를 1부터 센 것)에 디딤돌 4의 둘째 적분 $\int_0^{z_t}\sqrt{2m(E-mgz)}\,dz=\frac23\sqrt{2m}\,E^{3/2}/mg$ 를 넣어

$$
E_n^\text{WKB}=\Bigl[\frac{3\pi}{2}\Bigl(n-\frac14\Bigr)\Bigr]^{2/3}\Bigl(\frac{mg^2\hbar^2}{2}\Bigr)^{1/3}
$$

이다. 계수 $[\frac{3\pi}2(n-\frac14)]^{2/3}$ 를 정확한 $a_n$ 과 견주면 이렇다.

| $n$ | WKB 계수 | 정확한 $a_n$ | 차이 |
|---|---|---|---|
| 1 | 2.320 | 2.338 | 0.8 % |
| 2 | 4.082 | 4.088 | 0.15 % |
| 3 | 5.517 | 5.521 | 0.06 % |
| 4 | 6.784 | 6.787 | 0.03 % |

바닥 상태에서도 1 % 안쪽이다.

#### 예제 10 — 중성자의 중력 양자 상태

아주 느린(초저온) 중성자를 수평 거울 위에 떨어뜨리면 중성자는 거울에 튀어 오르며 중력 퍼텐셜 속에 갇힌다. 2002년 프랑스 그르노블의 연구용 원자로에서 이 '중력 우물'의 양자화된 준위가 처음 관측되었다. ($m_n=1.675\times10^{-27}\ \mathrm{kg}$, $g=9.80\ \mathrm{m/s^2}$) (1) 에너지 눈금 $mgz_0$ 와 길이 눈금 $z_0$, (2) 바닥 상태의 에너지와 고전 전환점 높이 $z_1=E_1/mg$, (3) $1\to2$ 전이 진동수를 구하시오.

**풀이**
(1) $z_0=\Bigl(\dfrac{(1.055\times10^{-34})^2}{2(1.675\times10^{-27})^2(9.80)}\Bigr)^{1/3}=5.87\ \mu\mathrm{m}$, $mgz_0=1.675\times10^{-27}\times9.80\times5.87\times10^{-6}=9.64\times10^{-32}\ \mathrm{J}=0.602\ \mathrm{peV}$.
(2) $E_1=2.338\times0.602=1.41\ \mathrm{peV}$ ($1\ \mathrm{peV}=10^{-12}\ \mathrm{eV}$), $z_1=2.338z_0=13.7\ \mu\mathrm{m}$.
(3) $E_2-E_1=(4.088-2.338)\times9.64\times10^{-32}\ \mathrm{J}=1.69\times10^{-31}\ \mathrm{J}$, $f=\Delta E/h=254\ \mathrm{Hz}$.

**의미** 바닥 상태 중성자는 높이 약 $14\ \mu\mathrm{m}$ 까지밖에 '튀지' 못하고, 그 속력은 $\sqrt{2gz_1}=1.6\ \mathrm{cm/s}$ 에 불과하다. 실험에서는 거울 위에 흡수체를 높이 $h$ 로 덮고 통과하는 중성자 수를 세었는데, $h$ 가 약 $15\ \mu\mathrm{m}$ 보다 낮으면 거의 통과하지 못했다. 바닥 상태가 그 틈에 들어갈 수 없기 때문이다. 이후 준위 사이 전이를 수백 Hz 의 기계적 진동으로 일으키는 공명 분광으로 간격을 정밀하게 재어, 마이크로미터 거리에서 중력이 뉴턴 법칙에서 벗어나는지(새로운 힘이 있는지) 검사하고 있다.

<!-- fig:qmech-10-neutron-gravity -->

#### 수소 원자 지름 방정식 맛보기

3차원 중심력 문제는 $u(r)=rR(r)$ 에 대한 1차원 문제 $-\frac{\hbar^2}{2m}u''+V_\text{eff}u=Eu$ 로 바뀐다(양자역학 6). 이것에 WKB 를 그대로 쓰면 원점 근처($r\to0$ 이 경계)에서 잘 맞지 않는다. 원심 항의 $l(l+1)$ 을 $(l+\frac12)^2$ 로 바꾸는 **랑어(Langer) 보정**을 하면 $r=0$ 근처가 올바르게 처리된다고 알려져 있다. 그러면

$$
\int_{r_1}^{r_2}\!\sqrt{2m\bigl(E+\tfrac kr\bigr)-\tfrac{\hbar^2(l+1/2)^2}{r^2}}\,dr=\bigl(n_r+\tfrac12\bigr)\pi\hbar
$$

이다($n_r$ 은 지름 마디 수). 왼쪽 적분은 $\int_{r_1}^{r_2}\sqrt{A+B/r-C/r^2}\,dr=\pi\bigl(\frac{B}{2\sqrt{-A}}-\sqrt C\bigr)$ ($A<0$)로 닫힌 꼴이 되어

$$
\frac{mk}{\hbar\sqrt{-2mE}}=n_r+l+1\equiv n
\;\Rightarrow\;
E_n=-\frac{mk^2}{2\hbar^2n^2}
$$

곧 정확한 보어 준위가 나온다. 진동자와 함께 WKB 가 정확한 드문 예이며, 준고전 그림이 원자 물리의 리드베리 상태(큰 $n$)에서 특히 쓸모 있는 까닭이다.

#### ✔ 바로 확인

1. (O/X) WKB 양자화 조건은 조화 진동자에서 $n$ 이 클 때만 정확하다.
2. 바닥이 막힌 중력 우물에서 질량을 8배로 하면 에너지 눈금 $(mg^2\hbar^2/2)^{1/3}$ 은 몇 배가 되는가?
3. 상태 수 $N(E)\approx\oint p\,dx/h$ 의 뜻을 한 문장으로 쓰시오.

<details>
<summary>정답</summary>

1. X — 모든 $n$ 에서 정확하다.
2. 2배 — $m^{1/3}$ 에 비례한다. 길이 눈금 $z_0\propto m^{-2/3}$ 은 4분의 1이 된다.
3. 위상 공간에서 넓이 $h$ 마다 양자 상태가 하나씩 있다.

</details>

### ⑩ 터널링 확률 — $T\approx e^{-2\gamma}$

#### 장벽 밑을 지나는 WKB 해

에너지 $E$ 인 입자가 왼쪽에서 장벽 $V(x)$ 로 다가온다. 장벽 속 $x_1<x<x_2$ 가 금지 영역이다. 오른쪽($x>x_2$)에는 투과파 $\frac{F}{\sqrt p}e^{i\theta}$ 하나만 있다. 장벽 속에서 이 해에 이어지는 것은 ⑧의 두 연결 공식 가운데 $\mathrm{Bi}$ 쪽, 곧 **왼쪽으로 갈수록 커지는** 지수 함수 $\frac{1}{\sqrt{\lvert p\rvert}}\exp\bigl(+\frac1\hbar\int_x^{x_2}\lvert p\rvert dx'\bigr)$ 가 주된 항이다. 이 함수는 $x_2$ 에서 $x_1$ 까지 오는 동안 $e^{\gamma}$ 배 커진다.

$$
\gamma\equiv\frac1\hbar\int_{x_1}^{x_2}\lvert p(x)\rvert\,dx,\qquad\lvert p\rvert=\sqrt{2m(V-E)}
$$

왼쪽 전환점 $x_1$ 에서 다시 연결하면 들어오는 파동의 진폭이 $F$ 의 $e^{\gamma}$ 배 규모가 된다. ⑦에서 진행파 $\frac{C}{\sqrt p}e^{\pm i\theta}$ 의 흐름은 $\lvert C\rvert^2/m$ 으로 $p$ 에 무관했으므로, 투과 확률은 진폭 계수의 제곱비이다.

$$
\boxed{\;T\approx e^{-2\gamma}=\exp\Bigl[-\frac2\hbar\int_{x_1}^{x_2}\sqrt{2m(V(x)-E)}\,dx\Bigr]\;}
$$

이 식을 더 꼼꼼한 결과와 견주면 쓸 수 있는 범위가 드러난다.

| 장벽·계산 | 투과 확률 | $e^{-2\gamma}$ 와 견주면 |
|---|---|---|
| 두 연결을 꼼꼼히 한 WKB | $T=e^{-2\gamma}/(1+\frac14e^{-2\gamma})^2$ | $\gamma\gtrsim1$ 이면 위 식으로 충분하다 |
| 사각 장벽 | $\gamma=\kappa a$ 로 양자역학 2의 지수와 같다 | 모서리에서 퍼텐셜이 갑자기 변해 WKB 조건이 깨지므로 앞 인자는 맞지 않는다 |
| 꼭대기가 포물선인 매끄러운 장벽 | 정확한 답이 $T=1/(1+e^{2\gamma})$ 로 알려져 있다 | $\gamma\gtrsim1$ 이면 아주 잘 맞는다. 꼭대기 가까이($\gamma\to0$)에서는 정확한 값이 $\tfrac12$ 인데 위 식은 1 을 준다 |

#### 예제 11 — 사각 장벽에서 WKB 를 시험하기

양자역학 2 예제 8의 장벽(전자, $V_0-E=2.0\ \mathrm{eV}$, $E/V_0=1/3$, 두께 1.0 nm)에서 정확한 값은 $T=1.82\times10^{-6}$ 이었다. (1) $e^{-2\gamma}$ 를 구하고 (2) 차이의 원인을 밝히시오.

**풀이**
(1) $\gamma=\kappa a=\sqrt{2.0/0.03814}\times1.0=7.24$, $e^{-14.48}=5.1\times10^{-7}$. (2) 비는 $1.82\times10^{-6}/5.1\times10^{-7}=3.56$ 으로, 두꺼운 장벽 식의 앞 인자 $16\frac{E}{V_0}(1-\frac{E}{V_0})=16\cdot\frac13\cdot\frac23=3.56$ 과 같다. 지수(14.48)는 정확히 맞고, 갑작스러운 벽에서의 반사를 담은 앞 인자만 빠졌다.

**의미** 터널링에서 가장 중요한 것은 지수이고, WKB 는 모양이 어떤 장벽이든 지수를 준다. 앞 인자는 $\ln T$ 를 1~2 정도 바꿀 뿐인데 지수는 수십에서 수백이다. ⑪·⑫는 모두 이 지수의 이야기이다.

#### ✔ 바로 확인

1. (O/X) 장벽 너비를 두 배로 하면 투과 확률은 반이 된다.
2. 같은 장벽에서 양성자의 $\gamma$ 는 전자의 몇 배인가?
3. WKB 투과 공식이 사각 장벽의 앞 인자를 주지 못하는 까닭은?

<details>
<summary>정답</summary>

1. X — 지수 $2\gamma$ 가 두 배가 되어 $T$ 가 제곱으로 줄어든다($T\to T^2$).
2. $\sqrt{1836}\approx43$ 배 — $\gamma\propto\sqrt m$.
3. 모서리에서 퍼텐셜이 파장보다 짧은 거리에서 변해 WKB 조건이 깨지기 때문이다.

</details>

### ⑪ 알파 붕괴 — 가모프 이론

#### 모형

무거운 핵 속에서 알파 입자(${}^4\mathrm{He}$ 핵)가 미리 만들어져 핵 반지름 $R$ 안에서 오간다고 하자. $r>R$ 에서는 딸핵(원자 번호 $Z_d$)과의 쿨롱 척력 $V=2Z_d\frac{e^2}{4\pi\varepsilon_0}\frac1r$ 만 남는다. 붕괴 에너지 $Q$ (4~9 MeV)는 $r=R$ 에서의 장벽 높이(약 25~30 MeV)보다 훨씬 작으므로 알파 입자는 장벽을 터널링해야 한다. 1928년 가모프(Gamow)와, 따로 거니·콘던이 이 그림으로 알파 붕괴를 설명했다.

바깥 전환점은 $V(b)=Q$ 인 $b=2Z_d\frac{e^2}{4\pi\varepsilon_0}\big/Q$ 이다. 디딤돌 4의 셋째 적분으로

$$
\begin{aligned}
\gamma&=\frac{\sqrt{2\mu Q}}{\hbar}\int_R^b\sqrt{\frac br-1}\,dr\\
&=\frac{\sqrt{2\mu Q}}{\hbar}\,b\Bigl[\arccos\sqrt{\tfrac Rb}-\sqrt{\tfrac Rb\bigl(1-\tfrac Rb\bigr)}\Bigr]
\end{aligned}
$$

이다($\mu$ 는 알파 입자와 딸핵의 환산 질량). 알파 입자는 핵 속을 속력 $v$ 로 오가며 벽에 $v/2R$ 번씩 부딪히고, 그때마다 $e^{-2\gamma}$ 의 확률로 빠져나온다. 붕괴 상수와 반감기는

$$
\lambda=\frac{v}{2R}\,e^{-2\gamma},\qquad T_{1/2}=\frac{\ln2}{\lambda}=\ln2\cdot\frac{2R}{v}\,e^{2\gamma}
$$

이다. 이 단원에서는 $v=\sqrt{2Q/\mu}$, $R=1.2\,(A_d^{1/3}+4^{1/3})\ \mathrm{fm}$ (두 핵이 맞닿는 거리)로 둔다.

<!-- fig:qmech-10-alpha-potential -->

#### 예제 12 — 세 핵의 반감기

${}^{238}\mathrm{U}$ ($Q=4.270\ \mathrm{MeV}$, 딸핵 $Z_d=90$, $A_d=234$)에 대해 (1) $R$, $b$, $\gamma$, (2) $2R/v$ 와 반감기를 구하시오. ($\frac{e^2}{4\pi\varepsilon_0}=1.440\ \mathrm{MeV\,fm}$, $\hbar c=197.3\ \mathrm{MeV\,fm}$, $\mu c^2=3665\ \mathrm{MeV}$) (3) 같은 모형으로 ${}^{212}\mathrm{Po}$ ($Q=8.954\ \mathrm{MeV}$, $Z_d=82$)와 ${}^{226}\mathrm{Ra}$ ($Q=4.871\ \mathrm{MeV}$, $Z_d=86$)의 결과를 실측 반감기와 비교하시오.

**풀이**
(1) $R=1.2(6.162+1.587)=9.30\ \mathrm{fm}$, $b=\frac{2\times90\times1.440}{4.270}=60.7\ \mathrm{fm}$, $R/b=0.153$. $\frac{\sqrt{2\mu c^2Q}}{\hbar c}=\frac{\sqrt{2\times3665\times4.270}}{197.3}=0.897\ \mathrm{fm^{-1}}$, 대괄호 $=1.169-0.360=0.808$, $\gamma=0.897\times60.7\times0.808=44.0$. (2) $v/c=\sqrt{2Q/\mu c^2}=0.0483$, $2R/v=\frac{18.6\ \mathrm{fm}}{0.0483\times2.998\times10^{23}\ \mathrm{fm/s}}=1.29\times10^{-21}\ \mathrm{s}$. $e^{2\gamma}=e^{88.0}=1.6\times10^{38}$, $T_{1/2}=0.693\times1.29\times10^{-21}\times1.6\times10^{38}=1.5\times10^{17}\ \mathrm{s}=4.7\times10^9$ 년.
(3)

| 핵 | $Q$ (MeV) | $2\gamma$ | 모형 $T_{1/2}$ | 실측 $T_{1/2}$ |
|---|---|---|---|---|
| ${}^{212}\mathrm{Po}$ | 8.954 | 32.3 | $6\times10^{-8}\ \mathrm{s}$ | $0.30\ \mu\mathrm{s}$ |
| ${}^{226}\mathrm{Ra}$ | 4.871 | 72.8 | $1.1\times10^3$ 년 | 1600 년 |
| ${}^{238}\mathrm{U}$ | 4.270 | 88.0 | $4.7\times10^9$ 년 | $4.47\times10^9$ 년 |

**의미** $Q$ 가 두 배쯤 다를 뿐인데 반감기는 $10^{24}$ 배 다르고, 단순한 모형이 그 전체를 몇 배 안쪽으로 재현한다. 알파 입자가 벽에 약 $10^{14}$ 번 부딪혀야 한 번 나오는 ${}^{212}\mathrm{Po}$ 와, $10^{38}$ 번 부딪혀야 하는 ${}^{238}\mathrm{U}$ 의 차이는 모두 지수 $2\gamma$ 에 있다. 다만 결과는 $R$ 에 민감하다. $R$ 의 계수를 1.2 에서 1.3 fm 로 바꾸면 ${}^{238}\mathrm{U}$ 의 모형 반감기가 약 20분의 1이 되므로, 몇 배 안쪽의 일치는 모형의 정확도라기보다 $R$ 의 선택에 기댄 것이다. 알파 입자가 미리 만들어져 있을 확률도 빠져 있다(핵물리 쪽 해석은 「방사성 붕괴와 방사선」에서).

#### 가이거–너털 관계

$R\ll b$ 이면 대괄호 $\approx\frac\pi2-2\sqrt{R/b}$ 이므로

$$
2\gamma\approx\frac{2\pi\cdot2Z_d\,e^2}{4\pi\varepsilon_0\hbar v}-\frac4\hbar\sqrt{2\mu\cdot2Z_d\frac{e^2}{4\pi\varepsilon_0}R}
$$

이다. 첫 항이 $Z_d/v\propto Z_d/\sqrt Q$ 이고 $\ln T_{1/2}\approx2\gamma+\text{상수}$ 이므로

$$
\log_{10}T_{1/2}\approx a\,\frac{Z_d}{\sqrt{Q}}+b'
$$

곧 1911년 가이거와 너털이 실험에서 찾은 관계(반감기의 로그가 알파 에너지와 직선 관계)의 이론적 근거이다. 실제 짝–짝 핵의 자료를 맞추면 $Q$ 를 MeV 로 쓸 때 기울기 $a$ 가 약 1.5 이다(탐구 활동 B).

#### ✔ 바로 확인

1. 알파 붕괴의 $Q$ 가 장벽 높이보다 작은데도 붕괴가 일어나는 까닭은?
2. (O/X) 가모프 모형에서 반감기를 가장 크게 좌우하는 것은 알파 입자가 벽에 부딪히는 빈도이다.
3. 딸핵의 원자 번호가 같을 때 $Q$ 가 커지면 $2\gamma$ 는 어떻게 되는가?

<details>
<summary>정답</summary>

1. 쿨롱 장벽을 터널링하기 때문이다($T\approx e^{-2\gamma}$).
2. X — 빈도($\sim10^{21}\ \mathrm{s^{-1}}$)는 핵마다 거의 같고, 지수 $e^{2\gamma}$ 가 수십 자릿수를 바꾼다.
3. 작아진다 — 장벽이 얇아지고($b\propto1/Q$) 모자란 에너지도 줄어 반감기가 급격히 짧아진다.

</details>

### ⑫ 전계 방출과 STM — 지수가 만드는 민감도

#### 파울러–노르트하임 전계 방출

금속 속 전도 전자가 빠져나오려면 일함수 $W$ (텅스텐 약 4.5 eV)만큼의 에너지가 필요하다. 표면에 강한 전기장 $\mathcal{E}$ 를 걸면 바깥 퍼텐셜이 $V(x)=W-e\mathcal{E}x$ (페르미 준위 기준)로 기울어 삼각 장벽이 되고, 페르미 준위의 전자는 너비 $W/e\mathcal{E}$ 의 장벽을 터널링해 나온다(**전계 방출**). 디딤돌 4의 둘째 적분으로

$$
\begin{aligned}
2\gamma&=\frac2\hbar\int_0^{W/e\mathcal{E}}\sqrt{2m_e(W-e\mathcal{E}x)}\,dx\\
&=\frac{4\sqrt{2m_e}\,W^{3/2}}{3\hbar e\mathcal{E}}
\end{aligned}
$$

이다. 수치로 $2\gamma=6.83\,W^{3/2}/\mathcal{E}$ ($W$ 는 eV, $\mathcal{E}$ 는 V/nm)이다. 금속 속 전자의 에너지 분포를 적분하면 앞 인자가 붙은 **파울러–노르트하임 식**(1928) $J\propto\mathcal{E}^2\exp(-6.83\,W^{3/2}/\mathcal{E})$ 을 얻는다(앞 인자는 결과만 쓴다. 영상 전하에 의한 장벽 낮아짐도 무시했다). $\ln(J/\mathcal{E}^2)$ 를 $1/\mathcal{E}$ 에 대해 그리면 기울기 $-6.83W^{3/2}$ 인 직선이 된다.

#### 예제 13 — 텅스텐 바늘 끝의 전계 방출

$W=4.5\ \mathrm{eV}$ 인 텅스텐 표면에 $\mathcal{E}=4.0$ 과 $5.0\ \mathrm{V/nm}$ 를 걸었을 때 (1) 장벽 너비, (2) $T\approx e^{-2\gamma}$, (3) 전류 밀도의 비 $J(5.0)/J(4.0)$ 을 구하시오.

**풀이**
(1) $W/e\mathcal{E}=1.13\ \mathrm{nm}$, $0.90\ \mathrm{nm}$. (2) $W^{3/2}=9.55$. $2\gamma=6.83\times9.55/4.0=16.3$, $T=8.4\times10^{-8}$; $2\gamma=13.0$, $T=2.2\times10^{-6}$. (3) $\bigl(\frac{5.0}{4.0}\bigr)^2\times\frac{2.2\times10^{-6}}{8.4\times10^{-8}}\approx41$.

**의미** 전기장을 25 % 올리면 전류가 40배가 된다. 이런 세기의 전기장은 평평한 전극으로는 만들기 어렵고, 끝의 반지름이 수십 nm 인 바늘에 수 kV 를 걸어 끝에 장을 모아 얻는다. 전계 방출 전자총은 아주 작은 곳에서 밝은 전자선을 내어 고분해능 전자 현미경에 쓰인다.

#### STM — 거리의 지수

주사 터널링 현미경(STM)에서는 바늘과 시료 사이 진공 틈(너비 $d$, 1 nm 안팎)에 작은 전압을 건다. 전압이 일함수보다 훨씬 작으면 장벽은 높이 약 $W$ 인 사각 장벽이므로 $\gamma=\kappa d$, $\kappa=\sqrt{2m_eW}/\hbar$ 이고

$$
I\propto e^{-2\kappa d}
$$

이다. 1981년 비니히(Binnig)와 로러(Rohrer)가 이 원리로 STM 을 만들어 곧 표면의 원자 배열을 실공간에서 보았다(1986년 노벨 물리학상).

⑪과 ⑫의 세 터널링은 장벽의 모양이 다를 뿐 같은 $e^{-2\gamma}$ 이다.

| 현상 | 장벽의 모양과 너비 | 지수 $2\gamma$ |
|---|---|---|
| 알파 붕괴 | 쿨롱 장벽, $R$ 에서 $b$ 까지 | $R\ll b$ 일 때 첫 항이 $Z_d/\sqrt Q$ 에 비례 |
| 전계 방출 | 삼각 장벽, $W/e\mathcal{E}$ | $6.83\,W^{3/2}/\mathcal{E}$ ($W$ 는 eV, $\mathcal{E}$ 는 V/nm) |
| STM (전압이 일함수보다 훨씬 작을 때) | 높이 약 $W$ 인 사각 장벽, $d$ | $2\kappa d$ |

#### 예제 14 — STM 의 높이 분해능

$W=4.5\ \mathrm{eV}$ 일 때 (1) $\kappa$, (2) 틈이 $0.1\ \mathrm{nm}$ 줄 때 전류가 몇 배가 되는지, (3) 전류를 1 % 정밀도로 일정하게 유지하면 높이를 얼마나 정밀하게 따라가는지 구하시오.

**풀이**
(1) $\kappa=\sqrt{4.5/0.03814}\ \mathrm{nm^{-1}}=10.9\ \mathrm{nm^{-1}}$. (2) $e^{2\kappa\times0.1\ \mathrm{nm}}=e^{2.17}=8.8$ 배. (3) $\Delta I/I=2\kappa\Delta d=0.01$ 에서 $\Delta d=0.01/21.7\ \mathrm{nm}=4.6\times10^{-4}\ \mathrm{nm}$.

**의미** 원자 지름의 수백분의 1까지 높이를 가린다. 또 전류의 대부분이 바늘 끝의 맨 앞 원자 하나를 지나므로(0.1 nm 만 더 먼 원자도 전류가 9분의 1, 원자 지름만큼 뒤의 원자는 수백분의 1) 가로 분해능도 원자 수준이 된다. 지수 함수가 '가장 가까운 것만 보이게' 만드는 것이다.

<!-- fig:qmech-10-stm -->

#### ✔ 바로 확인

1. 전계 방출에서 장벽은 어떤 모양이고 그 너비는?
2. (O/X) STM 에서 일함수가 큰 시료일수록 같은 높이 변화에 전류가 더 민감하다.
3. $\ln(J/\mathcal{E}^2)$–$1/\mathcal{E}$ 그래프의 기울기에서 무엇을 얻는가?

<details>
<summary>정답</summary>

1. 삼각형, $W/e\mathcal{E}$.
2. O — $\kappa\propto\sqrt W$ 이므로 $d\ln I/dd=-2\kappa$ 의 크기가 크다.
3. 일함수 — 기울기 $=-6.83W^{3/2}$.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 변분 에너지가 잘 맞으면 파동 함수도 잘 맞다 | 에너지 오차는 파동 함수 오차의 2차이다 | 가우스 수소는 $\langle r\rangle$ 은 정확하지만 에너지는 15 % 틀리고, 반대로 에너지가 1 % 맞아도 다른 기댓값은 1차로 틀린다 |
| 매개변수를 늘리면 참값보다 낮아질 수도 있다 | 증명에 시험 함수의 꼴은 쓰이지 않았다 | 해밀토니안이 정확하면 어떤 시험 함수도 $E_0$ 아래로 내려가지 않는다. 내려갔다면 계산 실수이다 |
| 변분 원리는 바닥 상태에만 쓴다 | 직교 조건과 선형 변분이 들뜬 상태의 상한을 준다 | 대칭이 다르면 자동 직교, 선형 변분의 $k$ 번째 근은 $E_k$ 의 상한 |
| LCAO 결합 에너지 1.76 eV 는 참값의 상한이다 | 상한인 것은 에너지이다 | 결합 에너지는 하한이다. 진짜 결합은 더 강하다(2.79 eV) |
| WKB 파동 함수는 전환점에서 발산하니 그곳에 입자가 많다 | 전환점에서 WKB 조건이 깨진 것이다 | 실제 $\psi$ 는 에어리 함수로 유한하고 금지 영역으로 스며든다 |
| 양자화 조건은 늘 $(n+\frac12)h$ 이다 | 수직 벽에서는 스며듦이 없어 위상이 다르다 | 벽 하나면 $(n+\frac34)h$, 둘이면 $(n+1)h$ |
| 알파 붕괴 반감기의 차이는 핵 속 알파 입자의 운동 빈도 차이 때문이다 | 빈도는 모두 약 $10^{21}\ \mathrm{s^{-1}}$ 이다 | 지수 $e^{2\gamma}$ 가 24 자릿수의 차이를 만든다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이 단원에서 이어지는 것 |
|---|---|
| 양자 화학·전자 구조 이론 | 하트리–폭(변분), 배치 상호작용(선형 변분), 결합 클러스터, 밀도 범함수 이론 |
| 계산 물리·양자 정보 | 변분·확산 몬테카를로, 변분 양자 고유값 풀이(VQE) |
| 고급 양자역학·장론 | 경로 적분, 인스턴톤, 준고전 근사의 일반화(아인슈타인–브릴루앙–켈러 조건) |
| 핵·천체물리 | 핵융합 반응률의 가모프 인자, 핵분열 장벽 투과 |

### 맛보기 ① 변분 몬테카를로와 양자 컴퓨터

전자가 많으면 $\langle\hat H\rangle$ 이 $3N$ 차원 적분이 되어 격자로는 계산할 수 없다. **변분 몬테카를로**는 $\lvert\psi_t\rvert^2$ 분포에서 전자 배치를 무작위로 뽑아 '국소 에너지' $\hat H\psi_t/\psi_t$ 를 평균한다. 전자 사이 거리 $r_{12}$ 를 직접 넣은 시험 함수(재스트로 인자)로 헬륨 문제의 상관 오차(예제 5의 1.5 eV)를 대부분 없앤다. 양자 컴퓨터의 **VQE** 는 매개변수가 있는 양자 회로로 시험 상태를 만들고, 측정으로 얻은 $\langle\hat H\rangle$ 을 고전 컴퓨터가 최소화한다. 어느 쪽이든 '상한을 낮춘다'는 변분 원리가 뼈대이다.

### 맛보기 ② 인스턴톤 — 허수 시간의 고전 궤도

장벽 속에서 $p$ 는 허수이다. 시간을 허수 $t=-i\tau$ 로 바꾸면 운동 방정식에서 퍼텐셜의 부호가 뒤집혀, 장벽이 골짜기가 되고 입자는 그 골짜기를 '고전적으로' 굴러 넘는다. 그 궤도의 작용이 바로 $\hbar\gamma$ 이다. 경로 적분에서 이 궤도(**인스턴톤**)를 중심으로 전개하면 이중 우물의 터널 갈라짐, 준안정 상태의 붕괴율, 화학 반응의 양자 터널링 보정을 체계적으로 계산할 수 있다.

### 학부 vs 대학원·연구

| 구분 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 변분법 | 매개변수 1~2개, $2\times2$ 선형 변분, $\mathrm{H_2^+}$ LCAO | 수백만 기저 함수, 몬테카를로, 양자 회로, 화학적 정확도 |
| WKB | 1차원 양자화, $e^{-2\gamma}$ | 다차원 준고전 양자화, 혼돈계의 주기 궤도 이론, 인스턴톤 |
| 터널링 | 알파 붕괴·전계 방출 어림 | 핵분열·핵융합 반응률, 반응 동역학의 터널링 보정 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 주사 터널링 현미경
- **원리** 터널 전류의 거리 의존 $e^{-2\kappa d}$ (예제 14).
- **어디에 쓰이나** 표면 원자 배열의 영상, 원자 하나를 옮겨 나노 구조 만들기, 전류–전압 곡선으로 표면의 상태 밀도 측정(분광).

### 사례 2. 플래시 메모리
- **원리** 파울러–노르트하임 터널링(⑫). 얇은 산화막에 강한 전기장을 걸면 전자가 삼각 장벽을 터널링해 '떠 있는 게이트'에 들어가거나 나온다. 장을 끄면 장벽이 두꺼워져 전하가 수년 동안 갇힌다.
- **어디에 쓰이나** USB 메모리, SSD, 스마트폰 저장 장치. 지수적 전기장 의존 덕분에 쓰기는 빠르고 보관은 오래 간다.

### 사례 3. 계산 화학과 신소재 설계
- **원리** 선형 변분과 기저 함수 집합(③), 하트리–폭과 그 개선.
- **어디에 쓰이나** 촉매·전지 소재·약물 분자의 결합 에너지와 반응 경로 계산. ⑥의 '오비탈 수축·편극' 같은 개선이 기저 함수 집합의 설계에 그대로 들어 있다.

### 관련 진로

| 진로 | 하는 일 | 이 단원과의 관계 |
|---|---|---|
| 계산 화학·재료 연구원 | 분자·고체의 전자 구조 계산 | 변분 원리, 선형 변분 |
| 반도체 소자 엔지니어 | 메모리·트랜지스터의 터널 누설과 쓰기 설계 | 파울러–노르트하임 터널링 |
| 표면·나노 과학자 | STM·AFM 측정 | 터널 전류의 지수 의존 |
| 양자 컴퓨팅 연구원 | 변분 양자 알고리즘 | 변분 원리 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 사차 퍼텐셜을 세 방법으로 풀기

**목표** $\hat H=-\dfrac{d^2}{dx^2}+x^4$ (단위 $\hbar^2/2m=1$, $\lambda=1$)의 바닥 상태를 가우스 변분, 선형 변분(진동자 기저), 수치 풀이로 구해 비교한다. · **준비물** python(numpy, scipy)

**과정**
1. 가우스 시험 함수로 $E(b)=b+\dfrac{3}{16b^2}$ 을 그리고 최솟값을 찾는다.
2. 기저 $\{e^{-x^2/2}H_{2k}(x)\}$ ($k=0,\ldots,N-1$)로 $\mathsf H$, $\mathsf S$ 를 수치 적분해 `scipy.linalg.eigh(H, S)` 로 푼다. $N=1,2,4,8$ 에서 가장 낮은 근을 기록한다.
3. 구간 $[-8,8]$ 을 4000칸으로 나눈 유한 차분 행렬을 대각화해 '정확한 값'을 얻는다(`eigh_tridiagonal`).
4. 홀 시험 함수 $x\,e^{-bx^2}$ 로 첫 들뜬 상태의 상한도 구한다.

**결과 기록** 방법(가우스, 선형 변분 $N=2,8$, 유한 차분)별로 바닥 상태 에너지를, 홀 시험 함수와 유한 차분으로 첫 들뜬 상태 에너지를 표로 정리한다. 짝 기저만 쓴 선형 변분의 둘째 근은 $E_1$ 이 아니라 $E_2$ 의 상한임에 주의한다.

<details><summary>결과 예시</summary><!-- fig:qmech-10-activity-a --></details>

**생각해 보기**
$N$ 을 늘릴 때 근이 위에서 단조롭게 내려오는가(힐레라스–운트하임–맥도널드 정리)? 최적 가우스 함수에서 $2\langle T\rangle=4\langle V\rangle$ 이 성립하는가(디딤돌 1)?

### 활동 B. (자료 분석) 가이거–너털 그래프와 가모프 모형

**목표** 실제 알파 붕괴 자료로 가이거–너털 관계를 확인하고 ⑪의 모형과 비교한다. · **준비물** 스프레드시트 또는 python

| 핵 | $Z_d$ | $Q$ (MeV) | $T_{1/2}$ |
|---|---|---|---|
| ${}^{212}\mathrm{Po}$ | 82 | 8.954 | $0.299\ \mu\mathrm{s}$ |
| ${}^{214}\mathrm{Po}$ | 82 | 7.833 | $164\ \mu\mathrm{s}$ |
| ${}^{222}\mathrm{Rn}$ | 84 | 5.590 | 3.82 일 |
| ${}^{226}\mathrm{Ra}$ | 86 | 4.871 | 1600 년 |
| ${}^{232}\mathrm{Th}$ | 88 | 4.082 | $1.40\times10^{10}$ 년 |
| ${}^{238}\mathrm{U}$ | 90 | 4.270 | $4.47\times10^9$ 년 |

**과정**
1. 반감기를 초로 바꾸고 $\log_{10}T_{1/2}$ 와 $Z_d/\sqrt Q$ 를 계산한다.
2. 직선 맞춤으로 기울기와 절편을 구한다.
3. ⑪의 식($R=1.2(A_d^{1/3}+4^{1/3})$ fm)으로 각 핵의 모형 반감기를 계산해 같은 그래프에 찍는다.
4. $R$ 의 계수를 1.1~1.4 fm 로 바꿔 보며 모형 반감기가 몇 자릿수 변하는지 본다.

<details><summary>결과 예시</summary><!-- fig:qmech-10-activity-b --></details>

**생각해 보기**
반감기 범위가 24 자릿수인데 $Z_d/\sqrt Q$ 의 범위는 얼마인가? 지수의 위력을 말로 설명해 보자. 또 $R$ 을 10 % 바꾸면 반감기가 크게 변한다. 이 모형에서 반감기로 핵 반지름을 '재는' 것이 왜 가능한지 생각해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 선형 퍼텐셜 $V=F\lvert x\rvert$ 의 바닥 상태를 가우스 시험 함수 $e^{-bx^2}$ 로 어림하시오. 에너지를 $\varepsilon_0=(\hbar^2F^2/2m)^{1/3}$ 단위로 쓰고 정확한 값 $1.0188\,\varepsilon_0$ 과 비교하시오. ($\langle\lvert x\rvert\rangle=1/\sqrt{2\pi b}$)

<!-- fig:qmech-10-q-linear-potential -->

<details>
<summary>정답 및 해설</summary>

**정답** $E_\text{min}=3(8\pi)^{-1/3}\varepsilon_0=1.0242\,\varepsilon_0$ (0.5 % 높다)

$\hbar^2/2m=1$, $F=1$ 단위에서 $E(b)=b+(2\pi b)^{-1/2}$. $dE/db=1-\frac12(2\pi)^{-1/2}b^{-3/2}=0$ 에서 $b=(8\pi)^{-1/3}=0.3414$. 이때 둘째 항이 $2b$ 이므로 $E=3b=1.0242$. 최적점에서 $\langle T\rangle=b$, $\langle V\rangle=2b$ 로 비리얼 정리 $2\langle T\rangle=1\cdot\langle V\rangle$ ($n=1$)이 성립한다. 정확한 값은 $\mathrm{Ai}'$ 의 첫 영점이다.

</details>

**2.** O/X 로 답하시오. (1) 1차 섭동까지의 바닥 상태 에너지는 언제나 참값 이상이다. (2) 홀 시험 함수로 계산한 변분 에너지는 바닥 상태 에너지의 상한이 될 수 없다. (3) WKB 근사는 퍼텐셜이 파장 규모에서 갑자기 변하는 곳에서 잘 맞는다. (4) 터널링 지수 $\gamma$ 는 $\sqrt m$ 에 비례한다.

<details>
<summary>정답 및 해설</summary>

**정답** (1) O (2) X (3) X (4) O

(1) 0차 상태를 시험 함수로 쓴 변분값과 같다. (2) 모든 함수의 변분값은 $E_0$ 의 상한이다. 다만 짝 퍼텐셜에서는 더 강하게 $E_1$ 의 상한이 된다. (3) 천천히 변하는 곳에서 맞는다. (4) $\lvert p\rvert\propto\sqrt m$.

</details>

**3.** 1차원 조화 진동자에서 에너지 $E$ 아래의 상태 수를 위상 공간 넓이 $\oint p\,dx/h$ 로 어림하고, $E=10.5\hbar\omega$ 에서 실제 상태 수와 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $N(E)\approx E/\hbar\omega=10.5$, 실제로 $E_n<10.5\hbar\omega$ 인 상태는 $n=0\sim9$ 의 10개

$\oint p\,dx=2\pi E/\omega$ 이므로 $N=2\pi E/\omega h=E/\hbar\omega$. 양자화 조건 $(n+\frac12)h$ 는 상태 $n$ 이 넓이 $nh$ 와 $(n+1)h$ 사이의 '가운데'에 있다는 뜻이다. 상태가 많을수록 상대 오차가 작아진다.

</details>

**4.** STM 에서 일함수 4.0 eV 인 시료 위의 틈이 0.50 nm 에서 0.60 nm 로 벌어지면 터널 전류는 처음의 몇 %가 되는가?

<details>
<summary>정답 및 해설</summary>

**정답** 약 13 %

$\kappa=\sqrt{4.0/0.03814}=10.24\ \mathrm{nm^{-1}}$, $e^{-2\kappa(0.10)}=e^{-2.05}=0.129$.

</details>

**5.** 수소 원자에 시험 함수 $\psi_t=r\,e^{-br}\cos\theta$ 를 쓰자. 원자 단위로 $\langle T\rangle=b^2/2$, $\langle1/r\rangle=b/2$ 이다. (1) $E(b)$ 를 최소화하고 (2) 이 값이 어느 준위의 상한인지 까닭과 함께 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $b=\frac12$, $E=-\frac18\ E_\mathrm{h}=-3.40\ \mathrm{eV}$ (2) $2p$ 준위의 상한(여기서는 정확히 같다)

(1) $E(b)=\frac{b^2}{2}-\frac b2$, $dE/db=b-\frac12=0$. 최적점에서 $\langle T\rangle=\frac18$, $\langle V\rangle=-\frac14$ 로 비리얼 정리가 성립한다. (2) $\cos\theta\propto Y_1^0$ 이므로 시험 함수는 $l=1$ 이고 모든 $s$ 상태($l=0$)와 직교한다. 그래서 $1s$ 가 아니라 가장 낮은 $l=1$ 준위 $2p$ 의 상한이다(③). 시험 함수 족이 정확한 $2p_z$ 함수 $r\,e^{-r/2}\cos\theta$ 를 담고 있어 값이 정확하다.

</details>

### 응용

**6.** $\hat H=-\dfrac{d^2}{dx^2}+x^4$ 에서 (1) 가우스 시험 함수 $e^{-bx^2}$ 로 바닥 상태의 상한을, (2) $x\,e^{-bx^2}$ 로 첫 들뜬 상태의 상한을 구하시오. 수치로 구한 참값은 1.0604 와 3.7997 이다. ($x\,e^{-bx^2}$ 에서 $\langle p^2\rangle/\hbar^2=3b$, $\langle x^4\rangle=15/16b^2$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) 1.0817 (2.0 % 높음) (2) 3.847 (1.3 % 높음)

(1) $E=b+\frac{3}{16b^2}$, $1-\frac{3}{8b^3}=0$, $b=(3/8)^{1/3}=0.7211$, $E=\frac32b=1.0817$. (2) $E=3b+\frac{15}{16b^2}$, $b^3=\frac58$, $b=0.8550$, $E=\frac92b=3.847$. 홀 함수는 짝인 바닥 상태와 자동으로 직교하므로 $E_1$ 의 상한이다. 두 경우 모두 최적점에서 $\langle T\rangle=2\langle V\rangle$ (비리얼, $n=4$).

</details>

**7.** $\mathrm{H_2^+}$ 에서 $R=4.0\ a_0$ 일 때 $S$, $D$, $X$ 와 $E_\pm-E_{1s}$ (eV)를 구하시오.

<!-- fig:qmech-10-q-h2plus-overlap -->

<details>
<summary>정답 및 해설</summary>

**정답** $S=0.1893$, $D=0.2496$, $X=0.0916$, $E_+-E_{1s}=-1.00\ \mathrm{eV}$, $E_--E_{1s}=+1.50\ \mathrm{eV}$

$e^{-4}=0.01832$, $e^{-8}=3.35\times10^{-4}$. $S=0.01832(1+4+5.333)=0.1893$, $D=0.25-1.25(3.35\times10^{-4})=0.2496$, $X=5(0.01832)=0.0916$.
$E_+-E_{1s}=0.25-\frac{0.3412}{1.1893}=-0.0369\ E_\mathrm{h}$, $E_--E_{1s}=0.25-\frac{0.1580}{0.8107}=+0.0551\ E_\mathrm{h}$. 멀어질수록 갈라짐이 $e^{-R}$ 로 줄어든다.

</details>

**8.** 예제 10의 중성자에서 (1) 셋째 준위의 에너지와 고전 전환점 높이, (2) WKB 로 구한 셋째 준위, (3) $1\to3$ 전이 진동수를 구하시오. ($a_3=5.5206$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) 3.32 peV, $32.4\ \mu\mathrm{m}$ (2) 3.32 peV (계수 5.517, 0.06 % 낮음) (3) 약 463 Hz

(1) $5.5206\times0.602=3.32\ \mathrm{peV}$, $5.5206\times5.87=32.4\ \mu\mathrm{m}$. (2) $[\frac{3\pi}{2}\times2.75]^{2/3}=5.517$. (3) $(5.5206-2.3381)\times9.64\times10^{-32}/6.626\times10^{-34}=463\ \mathrm{Hz}$.

</details>

**9.** 같은 전기장 $5.0\ \mathrm{V/nm}$ 에서 일함수가 4.5 eV 인 표면과 4.0 eV 인 표면의 전계 방출 투과 확률의 비를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 8배(일함수가 작은 쪽이 크다)

$2\gamma=6.83W^{3/2}/5.0$: 4.5 eV 에서 13.04, 4.0 eV 에서 10.92. 비 $e^{2.11}=8.3$. 일함수를 낮추는 표면 처리(세슘 흡착 등)가 전자 방출을 크게 늘리는 까닭이다.

</details>

### 융합·서술형

**10. [핵물리 연계]** ${}^{238}\mathrm{U}$ ($Q=4.270\ \mathrm{MeV}$, $T_{1/2}=4.47\times10^9$ 년)와 ${}^{234}\mathrm{U}$ ($Q=4.858\ \mathrm{MeV}$, $T_{1/2}=2.46\times10^5$ 년)는 딸핵이 모두 토륨($Z_d=90$)이다. (1) ⑪의 모형으로 두 핵의 $2\gamma$ 를 비교해 반감기 비를 어림하고(${}^{234}\mathrm{U}$ 는 $2\gamma=77.8$), (2) $Q$ 가 14 % 다를 뿐인데 반감기가 2만 배 가까이 다른 까닭을 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 모형 비 약 $3\times10^4$ (실측 약 $1.8\times10^4$) (2) 서술

(1) $2\gamma$ 차이 $88.0-77.8=10.2$, $e^{10.2}=2.7\times10^4$. 앞 인자 $2R/v$ 의 비(약 1.07)를 곱하면 약 $2.9\times10^4$. 실측 비는 $4.47\times10^9/2.46\times10^5=1.8\times10^4$. (2) **예시 답안** 반감기는 $e^{2\gamma}$ 에 비례하고 $2\gamma$ 는 약 80 이나 되는 큰 수이다. $2\gamma\propto Z_d/\sqrt Q$ 꼴이므로 $Q$ 가 14 % 커지면 $2\gamma$ 가 약 10 줄고, 그만큼 반감기가 $e^{10}$ 배 바뀐다. 큰 지수의 작은 상대 변화가 엄청난 절대 변화가 된다.

**채점 포인트** ① $2\gamma$ 차이를 지수로 바꿔 비를 구함 ② 실측과 같은 자릿수임을 확인 ③ 큰 지수의 상대 변화라는 설명

</details>

**11. [화학 연계]** $\mathrm{H_2^+}$ 의 LCAO 계산은 $R_e=2.49\ a_0$, $D_e=1.76\ \mathrm{eV}$, 진동 파수 약 $1820\ \mathrm{cm^{-1}}$ 을 주고, 실제는 $2.00\ a_0$, $2.79\ \mathrm{eV}$, 약 $2300\ \mathrm{cm^{-1}}$ 이다. 세 오차의 공통 원인을 비리얼 정리로 진단하고, 시험 함수를 어떻게 고치면 되는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** 평형 거리에서 분자의 비리얼 정리는 $E=-\langle T\rangle$ 를 요구한다. LCAO 에서는 $\langle T\rangle=0.38\ E_\mathrm{h}$ 인데 $-E=0.56\ E_\mathrm{h}$ 로, 운동 에너지가 모자란다. 즉 전자가 원자일 때의 $1s$ 크기 그대로 퍼져 있어 핵 쪽으로 충분히 조이지 못했다. 덜 조인 오비탈은 두 핵 사이의 결합을 약하게(작은 $D_e$), 길게(큰 $R_e$), 퍼텐셜 곡선을 완만하게(작은 곡률, 작은 진동수) 만든다. 오비탈 지수 $\zeta$ 를 변분 매개변수로 넣으면 $\zeta=1.24$ 에서 비리얼 정리가 회복되고 $R_e=2.00\ a_0$, $D_e=2.35\ \mathrm{eV}$ 가 된다. 나머지는 $2p_z$ 오비탈을 섞어 전자 구름이 상대 핵 쪽으로 쏠리는 편극을 넣으면 줄어든다. 어느 개선이든 변분 원리에 따라 에너지를 낮추는 방향이므로 결합 에너지는 참값에 아래에서 다가간다.

**채점 포인트** ① $E=-\langle T\rangle$ 의 위반을 수치로 지적 ② 오비탈 수축의 필요 ③ 세 오차를 한 원인으로 연결 ④ $\zeta$ 와 편극 함수라는 처방

</details>

**12. [화학·생명 연계]** 효소 반응에서 수소 원자(양성자)가 장벽을 터널링해 옮겨 가는 경우가 있다. 어떤 장벽에서 수소의 터널링 지수가 $\gamma_\mathrm{H}=10$ 이라면 중수소로 바꾸었을 때 터널링 확률은 몇 분의 1이 되는가? 이 결과를 '동위 원소 효과'로 반응 메커니즘을 판정하는 데 어떻게 쓸 수 있는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** 약 4000분의 1

$\gamma\propto\sqrt m$ 이고 $m_\mathrm{D}\approx2m_\mathrm{H}$ 이므로 $\gamma_\mathrm{D}=14.1$, $T_\mathrm{H}/T_\mathrm{D}=e^{2(14.1-10)}=e^{8.3}\approx4\times10^3$.

**예시 답안** 장벽을 넘어가는 반응이면 동위 원소 효과는 주로 영점 에너지 차이에서 오며 상온의 속도 비 $k_\mathrm{H}/k_\mathrm{D}$ 는 대략 7 안팎을 넘기 어렵다. 측정된 비가 이보다 훨씬 크거나, 비와 속도의 온도 의존이 이 그림과 어긋나면(온도를 낮춰도 속도가 별로 줄지 않는 등) 터널링이 크게 기여한다는 근거로 본다. 실제 관측되는 비는 여러 에너지의 기여가 평균되어 위의 $4\times10^3$ 보다 훨씬 작고(큰 경우 수십), 해석에는 모형 계산이 함께 필요하다. 질량에 대한 지수적 민감도가 메커니즘의 단서가 된다.

**채점 포인트** ① $\gamma\propto\sqrt m$ ② 지수 비 계산 ③ 고전적 효과와 터널링 효과의 크기 비교로 판정

</details>

### 실력 다지기

**13.** 문제 1의 퍼텐셜 $V=F\lvert x\rvert$ 에 WKB 양자화 조건을 써서 $E_n$ 을 구하고, $n=0$ 과 $n=1$ 을 정확한 값($1.0188\,\varepsilon_0$, $2.3381\,\varepsilon_0$) 및 문제 1의 변분값과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E_n=\bigl[\frac{3\pi}{4}(n+\frac12)\bigr]^{2/3}\varepsilon_0$: $n=0$ 은 $1.1155\,\varepsilon_0$ (9.5 % 높음), $n=1$ 은 $2.3203\,\varepsilon_0$ (0.8 % 낮음)

$\oint p\,dx=4\int_0^{E/F}\sqrt{2m(E-Fx)}\,dx=\frac83\frac{\sqrt{2m}E^{3/2}}{F}=(n+\frac12)2\pi\hbar$ 에서 정리한다. 바닥 상태에서는 변분값(1.0242, 0.5 % 높음)이 WKB 보다 훨씬 좋고, 들뜬 상태로 갈수록 WKB 가 좋아진다. 원점의 꺾임 때문에 $n=0$ 에서 WKB 조건이 잘 맞지 않는다. 또 WKB 값은 상한이 아니어서 참값보다 낮을 수도 있다.

</details>

**14.** 예제 4의 행렬로 $\det(\mathsf H-E\mathsf S)=0$ 을 $E$ 의 이차 방정식으로 직접 세우고 두 근을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E=4.93487$, $51.0651$

$\det\mathsf S=\frac{1}{30\cdot630}-\frac{1}{140^2}=5.291\times10^{-5}-5.102\times10^{-5}=1.890\times10^{-6}$. 일차항 계수 $H_{11}S_{22}+H_{22}S_{11}-2H_{12}S_{12}=\frac{1}{3780}+\frac{1}{3150}-\frac{1}{2100}=1.0582\times10^{-4}$. $\det\mathsf H=\frac{1}{630}-\frac{1}{900}=4.762\times10^{-4}$. $1.890\times10^{-6}E^2-1.0582\times10^{-4}E+4.762\times10^{-4}=0$ 의 근이 4.935 와 51.07. (정확한 분수로 풀면 $E=28\mp2\sqrt{133}$.)

</details>

**15.** STM 바늘을 시료에 다가가며 같은 전압에서 터널 전류를 쟀다(모의 자료). 겉보기 장벽 높이(일함수)를 구하시오.

| $d$ (nm) | 0.40 | 0.45 | 0.50 | 0.55 | 0.60 |
|---|---|---|---|---|---|
| $I$ (nA) | 10.0 | 3.50 | 1.23 | 0.429 | 0.150 |

<!-- fig:qmech-10-q-stm-data -->

<details>
<summary>정답 및 해설</summary>

**정답** 약 4.2 eV

$\ln I$ 가 $d$ 에 대해 직선이고 기울기가 $-2\kappa$ 이다. $\ln(10.0/0.150)/0.20\ \mathrm{nm}=4.20/0.20=21.0\ \mathrm{nm^{-1}}$, $\kappa=10.5\ \mathrm{nm^{-1}}$. $W=\kappa^2\hbar^2/2m_e=110\times0.03814=4.2\ \mathrm{eV}$. 연속한 두 점의 비가 모두 약 2.86 으로 일정한 것(지수 법칙)을 먼저 확인한다.

</details>

**16.** ${}^{222}\mathrm{Rn}$ ($Q=5.590\ \mathrm{MeV}$, 딸핵 ${}^{218}\mathrm{Po}$, $Z_d=84$)의 반감기를 ⑪의 모형으로 구하고 실측 3.82 일과 비교하시오. ($\mu c^2=3660\ \mathrm{MeV}$)

<details>
<summary>정답 및 해설</summary>

**정답** 약 2.4 일

$R=1.2(218^{1/3}+4^{1/3})=1.2(6.018+1.587)=9.13\ \mathrm{fm}$, $b=2\times84\times1.440/5.590=43.3\ \mathrm{fm}$, $R/b=0.211$. $\sqrt{2\times3660\times5.590}/197.3=1.024\ \mathrm{fm^{-1}}$, 대괄호 $\arccos(0.459)-\sqrt{0.211\times0.789}=1.094-0.408=0.686$, $\gamma=1.024\times43.3\times0.686=30.4$, $2\gamma=60.9$. $v/c=\sqrt{2\times5.590/3660}=0.0553$, $2R/v=1.10\times10^{-21}\ \mathrm{s}$. $T_{1/2}=0.693\times1.10\times10^{-21}\times e^{60.9}=2.0\times10^5\ \mathrm{s}=2.4$ 일. 실측의 0.6배로, $e^{60.9}$ 라는 큰 수를 생각하면 잘 맞는다.

</details>

### 도전

**17. [증명]** 1차원에서 $V(x)\to0$ ($\lvert x\rvert\to\infty$)이고 $\int_{-\infty}^\infty V\,dx<0$ 인 퍼텐셜은 아무리 얕아도 속박 상태를 적어도 하나 가짐을 가우스 시험 함수로 증명하시오. 같은 논증이 3차원에서 실패하는 까닭도 쓰시오.

<details>
<summary>정답 및 해설</summary>

**예시 답안** $\psi_t=e^{-bx^2}$ 로 $E(b)=\frac{\hbar^2b}{2m}+\sqrt{\frac{2b}{\pi}}\int V(x)e^{-2bx^2}dx$. $b\to0$ 이면 적분은 $\int V\,dx<0$ 으로 가므로 둘째 항은 $-c\sqrt b$ ($c>0$)처럼 줄어들고 첫째 항은 $b$ 로 더 빨리 0이 된다. 그러므로 충분히 작은 $b$ 에서 $E(b)<0$ 이다. 변분 원리에 따라 $E_0\le E(b)<0$ 이고, 연속 스펙트럼은 $E\ge0$ 이므로 $E_0$ 는 속박 상태이다. 3차원에서는 $\langle T\rangle\propto b$ 이지만 퍼텐셜 항이 $b^{3/2}\int V\,d^3r$ 처럼 줄어 $b\to0$ 에서 운동 에너지가 이긴다. 그래서 3차원 우물은 일정한 세기를 넘어야 속박 상태가 생긴다(양자역학 2의 결론과 같다).

**채점 포인트** ① 변분 에너지의 정확한 꼴 ② $b\to0$ 극한에서 두 항의 차수 비교 ③ $E<0$ 이면 속박 상태라는 논리 ④ 3차원에서 차수가 $b^{3/2}$ 로 바뀜

</details>

**18. [실험 설계·오류 찾기]** 텅스텐 바늘의 전계 방출을 측정해 국소 전기장 $\mathcal{E}$ (V/nm)에 대한 파울러–노르트하임 그래프 $\ln(J/\mathcal{E}^2)$–$1/\mathcal{E}$ 를 그렸더니 기울기가 $-58.8\ \mathrm{V/nm}$ 인 직선이었다. (1) 일함수를 구하시오. (2) 다른 학생은 국소 전기장 대신 '전압 ÷ 전극 간격'의 거시 전기장을 썼더니 같은 자료에서 기울기가 $-1.18\ \mathrm{V/nm}$ 가 나와 일함수가 0.31 eV 라고 결론지었다. 무엇이 잘못되었고, 바늘 끝에서 전기장이 몇 배로 커졌는가? (3) 일함수를 독립적으로 알 때 이 그래프를 어떻게 쓸 수 있는지 제안하시오.

<!-- fig:qmech-10-q-field-emission -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 4.2 eV (2) 전기장 증폭을 무시함, 약 50배 (3) 서술

(1) $6.83W^{3/2}=58.8$, $W^{3/2}=8.61$, $W=4.20\ \mathrm{eV}$.
(2) 터널링은 바늘 끝의 국소 전기장 $\mathcal{E}=\beta\mathcal{E}_\text{거시}$ 로 정해진다. 거시 전기장으로 그리면 기울기가 $6.83W^{3/2}/\beta$ 가 되어 $\beta=58.8/1.18=50$ 이다. 0.31 eV 는 $(1.18/6.83)^{2/3}$ 로 얻은 비물리적인 값으로, 금속의 일함수(수 eV)와 맞지 않는다는 점에서 오류를 알아챌 수 있다.
(3) 일함수를 광전 효과 등으로 따로 재면 기울기에서 증폭 인자 $\beta$ 를 얻는다. 이것으로 바늘 끝의 반지름이나 모양 변화를 감시할 수 있다.

**채점 포인트** ① 기울기 $=-6.83W^{3/2}$ ② 국소장과 거시장의 차이(증폭 인자) ③ 비물리적 결과로 오류 판별 ④ 독립 측정과의 결합 제안

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **변분 원리**: 아무 시험 함수의 $E[\psi_t]=\langle\hat H\rangle/\langle\psi_t\vert\psi_t\rangle$ 도 $E_0$ 이상이다. 증명은 완전성 전개, 에너지 오차는 파동 함수 오차의 2차이다.
- 척도 매개변수를 최적화하면 **비리얼 정리** $2\langle T\rangle=n\langle V\rangle$ 이 성립한다. 어긋남은 시험 함수가 고칠 방향을 알려 준다.
- 시험 함수는 경계 조건·대칭·마디·점근 꼴·커스프를 맞춘다. 가우스 함수는 진동자에서 정확, 수소에서 85 %, 델타 우물에서 64 %.
- 들뜬 상태: 아래 상태와 직교하면 $E_k$ 의 상한. **선형 변분** $\mathsf H\mathbf c=E\mathsf S\mathbf c$ 의 $k$ 번째 근은 $E_k$ 의 상한이다.
- 헬륨형 원자: $Z_\text{eff}=Z-5/16$, $E=-(Z-5/16)^2\ E_\mathrm{h}$, 헬륨 $-77.5\ \mathrm{eV}$ (실험 $-79.0$).
- $\mathrm{H_2^+}$ LCAO: $S=e^{-R}(1+R+R^2/3)$, $D=1/R-(1+1/R)e^{-2R}$, $X=(1+R)e^{-R}$, $R_e=2.49\ a_0$, $D_e=1.76\ \mathrm{eV}$ (정확 $2.00\ a_0$, $2.79\ \mathrm{eV}$). 결합은 간섭 항에서, 오차는 오비탈 수축 부족에서.
- **WKB**: $\psi\approx\frac{C}{\sqrt p}e^{\pm\frac i\hbar\int p\,dx}$, 조건 $\hbar m\lvert V'\rvert/p^3\ll1$. 전환점은 에어리 함수로 잇는다.
- 양자화 조건 $\oint p\,dx=(n+\frac12)h$ (벽 하나 $n+\frac34$, 둘 $n+1$). 진동자·수소(랑어 보정)에서 정확, 중력 우물에서 1 % 안쪽.
- 터널링 $T\approx e^{-2\gamma}$, $\gamma=\frac1\hbar\int\lvert p\rvert dx$. 알파 붕괴(가이거–너털), 전계 방출($2\gamma=6.83W^{3/2}/\mathcal{E}$), STM($e^{-2\kappa d}$).

| 주요 식 | 쓰임 |
|---|---|
| $E[\psi_t]\ge E_0$ | 변분 원리 |
| $2\langle T\rangle=n\langle V\rangle$, 분자에서 $2\langle T\rangle+\langle V\rangle=-R\,dE/dR$ | 비리얼 정리, 시험 함수 진단 |
| $\det(\mathsf H-E\mathsf S)=0$ | 선형 변분 |
| $E=Z_\text{eff}^2-2ZZ_\text{eff}+\frac58Z_\text{eff}$ | 헬륨형 원자 |
| $E_\pm=E_{1s}+\frac1R-\frac{D\pm X}{1\pm S}$ | $\mathrm{H_2^+}$ LCAO |
| $\psi\approx\frac{C}{\sqrt p}\exp(\pm\frac i\hbar\int p\,dx)$ | WKB 파동 함수 |
| $\oint p\,dx=(n+\frac12)h$ | 양자화 조건 |
| $T\approx e^{-2\gamma}$, $T_{1/2}=\ln2\cdot\frac{2R}{v}e^{2\gamma}$ | 터널링, 알파 붕괴 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 변분 원리 | 임의의 시험 함수로 계산한 에너지 기댓값이 바닥 상태 에너지의 상한이라는 정리 |
| 시험 함수 | 매개변수를 담아 변분 계산에 넣는 함수 $\psi_t$ |
| 비리얼 정리 | 동차 퍼텐셜에서 $2\langle T\rangle=n\langle V\rangle$ |
| 커스프 | 쿨롱 퍼텐셜이 있는 곳에서 파동 함수가 뾰족하게 꺾인 모양 |
| 선형 변분 | 기저 함수의 선형 결합 계수를 매개변수로 하는 변분법 |
| 유효 핵전하 | 다른 전자의 가려막기를 반영해 전자가 느끼는 핵전하 |
| LCAO | 원자 오비탈의 선형 결합으로 만든 분자 오비탈 |
| 직접 적분 $D$ | 한 원자의 전자 구름이 다른 핵에 끌리는 에너지 |
| 교환 적분 $X$ | 두 오비탈의 겹침 밀도가 핵에 끌리는 에너지(고전 대응 없음) |
| WKB 근사 | 천천히 변하는 퍼텐셜에서 국소 평면파로 쓰는 준고전 근사 |
| 전환점 | $V(x)=E$ 인 곳, 고전 운동이 되돌아오는 점 |
| 에어리 함수 | $y''=zy$ 의 해, 전환점 근처의 정확한 해 |
| 연결 공식 | 전환점 양쪽의 WKB 해를 잇는 규칙 |
| 양자화 조건 | $\oint p\,dx=(n+\frac12)h$ |
| 가모프 인자 | 쿨롱 장벽의 투과 확률 $e^{-2\gamma}$ |
| 전계 방출 | 강한 전기장이 만든 삼각 장벽을 전자가 터널링해 나오는 현상 |

### 다음 단원으로

이 단원은 시간에 무관한 문제, 곧 준위와 정상 상태를 근사하는 법을 다뤘다. 알파 붕괴에서 이미 '단위 시간당 빠져나갈 확률'이라는 시간의 언어가 등장했다. 다음 단원 「시간 의존 섭동 이론과 빛–물질 상호작용」에서는 시간에 따라 변하는 섭동이 상태 사이의 **전이**를 일으키는 과정을 계산한다. 2준위계의 라비 진동, 페르미 황금률, 빛의 흡수와 유도·자발 방출, 들뜬 상태의 수명과 선택 규칙이 그 내용이다.
