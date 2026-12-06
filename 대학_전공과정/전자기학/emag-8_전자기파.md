# 전자기학 8. 전자기파 — 맥스웰 방정식이 낳은 빛이 경계와 물질을 만날 때
<!-- prev: emag-7, uphy-10, uphy-11, umath-6 -->
<!-- next: emag-9, optics-2 -->

> [!NOTE]
> **이 단원의 범위**
> - 맥스웰 방정식에서 파동 방정식으로: 진공 속 전자기파와 빛의 속력
> - 단색 평면파: 복소 표현, 가로파 조건, $\mathbf{E}$ 와 $\mathbf{B}$ 의 관계, 편광(선·원·타원)
> - 에너지·운동량 수송: 에너지 밀도, 포인팅 벡터의 시간 평균과 세기, 복사압
> - 선형 매질 속의 전파와 경계 조건, 수직 입사의 반사·투과
> - 비스듬한 입사: 반사·굴절 법칙의 유도, 프레넬 식, 브루스터 각, 전반사와 에바네센트파
> - 도체 속의 파동: 복소 파수, 표피 깊이, 금속 표면의 반사
> - 분산: 로런츠 진동자 모형, 정상·이상 분산과 흡수, 위상 속도와 군속도, 플라스마 진동수
> - 도파관(TE·TM 모드, 차단 진동수), 공동 공진기, 동축선

**학습 목표**

1. 진공의 맥스웰 방정식에서 $\mathbf{E}$ 와 $\mathbf{B}$ 의 파동 방정식을 유도하고, 평면파 해가 가로파이며 $\mathbf{B} = \frac{1}{c}\hat{\mathbf{k}}\times\mathbf{E}$ 를 만족함을 보일 수 있다.
2. 복소 표현으로 평면파의 편광 상태를 분류하고, 포인팅 벡터의 시간 평균 $\langle\mathbf{S}\rangle = \frac{1}{2\mu_0}\mathrm{Re}(\tilde{\mathbf{E}}\times\tilde{\mathbf{B}}^*)$ 로 세기와 복사압을 계산할 수 있다.
3. 경계 조건에서 반사·굴절 법칙과 프레넬 식(s·p 편광)을 유도하고, 브루스터 각·전반사·에바네센트파의 침투 깊이를 계산할 수 있다.
4. 도체 속 복소 파수에서 표피 깊이를 유도하고, 금속의 높은 반사율과 전자파 차폐를 정량적으로 설명할 수 있다.
5. 로런츠 진동자 모형으로 유전율의 진동수 의존을 유도하고, 이상 분산·흡수·군속도·플라스마 진동수를 실제 계(공기, 유리, 전리층, 금속)에 적용할 수 있다.
6. 직사각 도파관의 TE·TM 모드와 차단 진동수, 공동 공진기의 공진 진동수, 동축선의 TEM 모드와 특성 임피던스를 구할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 일반물리학의 전자기파·스넬 법칙·브루스터 각, 맥스웰 방정식과 경계 조건(전자기학 6), 포인팅 정리(전자기학 7) |
| STEP 2. 기초 다지기 | 회전의 회전 항등식, 평면파에서 $\nabla \to i\mathbf{k}$, 복소량의 시간 평균, 복소수의 제곱근 |
| STEP 3. 핵심 개념 | 파동 방정식 → 평면파와 편광 → 에너지·운동량 → 매질과 수직 입사 → 프레넬 식 → 브루스터 각·전반사 → 도체 → 분산 → 플라스마 → 도파관 → 공진기와 동축선 |
| STEP 4. 오개념 바로잡기 | "위상 속도는 $c$ 를 넘을 수 없다", "전반사에서는 둘째 매질에 장이 전혀 없다" 같은 착각 |
| STEP 5. 대학원·연구로 | 크라머스–크로니히 관계, 표면 플라스몬과 메타물질 |
| STEP 6. 생활·산업·진로 | 레이더와 가속기의 도파관, 전리층 통신과 펄서, 전자파 차폐와 유도 가열, 전반사 형광 현미경 |

---

## 🗺️ 단원 들어가기

1865년 무렵 맥스웰은 전기와 자기의 법칙 네 개를 정리하다가, 그 방정식들이 진공 속을 초속 약 30만 km로 달리는 파동을 허락한다는 것을 발견했다. 그 속력은 이미 측정되어 있던 빛의 속력과 같았다. 빛은 전자기 현상이었다. 일반물리학 「전자기 유도와 전자기파」에서 우리는 이 결론을 1차원 평면파로 확인했고, 「빛과 광학」에서는 스넬 법칙과 전반사를 페르마 원리로 설명했다.

그런데 남은 질문이 많다. 창유리는 왜 수직으로 비친 빛의 약 4 %만 되돌려 보내는가? 비스듬한 각도에서 본 수면의 반사광은 왜 편광되어 있는가? 전반사할 때 빛은 정말 경계에서 멈추는가? 금속은 왜 반짝이고, 잠수함과는 왜 아주 낮은 진동수의 전파로만 교신할 수 있는가? 물의 정전기 유전 상수는 80인데 굴절률은 왜 $\sqrt{80} \approx 9$ 가 아니라 1.33인가? 단파 라디오는 왜 지평선 너머까지 닿고, FM 방송은 왜 그렇지 못한가?

이 단원은 이 질문 모두를 **맥스웰 방정식과 경계 조건**이라는 하나의 출발점에서 답한다. 반사율은 경계 조건에서, 편광은 경계 조건의 s·p 성분 차이에서, 금속의 광택은 도체 속 복소 파수에서, 굴절률의 진동수 의존은 전자를 용수철에 매단 고전 모형에서 나온다. 마지막으로 빛을 금속관 속에 가두면 '차단 진동수'라는 새로운 성질이 생기는 것을 보고, 레이더·전자레인지·케이블 텔레비전이 쓰는 도파관과 동축선을 다룬다.

```mermaid
flowchart LR
    A["맥스웰 방정식<br/>진공"] --> B["파동 방정식<br/>c = 1/√(μ₀ε₀)"]
    B --> C["단색 평면파<br/>가로파·편광"]
    C --> D["에너지·운동량<br/>세기·복사압"]
    C --> E["선형 매질<br/>n = √(εᵣμᵣ)"]
    E --> F["경계 조건<br/>프레넬 식"]
    F --> G["브루스터 각<br/>전반사·에바네센트파"]
    E --> H["도체<br/>표피 깊이"]
    E --> I["분산<br/>로런츠 진동자"]
    I --> J["플라스마 진동수<br/>전리층·금속"]
    H --> K["도파관·공진기<br/>동축선"]
    G --> L["광학 2<br/>편광 소자"]
    K --> M["전자기학 9<br/>복사"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전자기 유도와 전자기파」 '전자기파' | 1차원 평면파 $E = cB$, 적분형 법칙에서 얻은 파동 방정식, 포인팅 벡터와 세기 $I = \frac{1}{2}c\varepsilon_0E_m^2$, 복사압 $I/c$·$2I/c$, 맬러스 법칙, 브루스터 각($\tan\theta_B = n$)의 결과 | 미분형 맥스웰 방정식에서 3차원 벡터 파동 방정식을 유도하고, 복소 표현으로 편광을 일반화한다. 브루스터 각을 프레넬 식에서 **유도**한다 |
| 일반물리학 「빛과 광학」 '스넬 법칙', '전반사와 분산', '얇은 막 간섭' | 페르마 원리로 얻은 스넬 법칙, 임계각, 분산(파장이 짧을수록 $n$ 이 크다), "굴절률이 큰 쪽에서 반사하면 위상이 $\pi$ 바뀐다"는 규칙 | 스넬 법칙을 경계의 위상 정합으로 다시 유도하고, **얼마나** 반사하는지(프레넬 식)와 위상 규칙의 근거를 밝힌다. 분산을 로런츠 모형으로 설명한다 |
| 수학 도구 6 「복소수와 푸리에 해석」 '파동의 복소 표현' | 평면파 $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$, 분산 관계, 복소 굴절률 $\tilde{n} = n + i\kappa$ 와 흡수 계수 $\alpha = 2\kappa\omega/c$ | 복소 굴절률이 맥스웰 방정식과 물질 모형(도체, 로런츠 진동자)에서 어떻게 **계산되는지** 보인다 |
| 전자기학 6 「전자기 유도와 맥스웰 방정식」 | 미분형 맥스웰 방정식(진공·물질 속), 변위 전류, 경계 조건 $E^\parallel$·$B^\perp$·$D^\perp$·$H^\parallel$ | 이 방정식과 경계 조건만으로 반사·굴절·도파를 모두 푼다 |
| 전자기학 7 「전자기장의 보존 법칙」 | 포인팅 정리, 전자기 운동량 밀도 $\mathbf{g} = \mathbf{S}/c^2$, 복사압 | 평면파에 적용해 시간 평균 세기와 경사 입사의 복사압을 구하고, 반사율·투과율을 에너지 흐름으로 정의한다 |
| 전자기학 3·5 「물질 속의 전기장」·「물질 속의 자기장」 | 선형 매질의 유전율 $\varepsilon$, 투자율 $\mu$, 분극률 | 유전율이 **진동수의 함수**가 되며, 그 허수부가 흡수임을 본다 |

### 준비 운동 (사전 진단)

**Q1.** 진공에서 $\mathbf{E}$ 가 $+x$ 방향, 파동이 $-z$ 방향으로 진행한다면 $\mathbf{B}$ 의 방향은?

**Q2.** 파장 600 nm 의 빛이 굴절률 1.50 인 유리 속으로 들어가면 진동수, 속력, 파장은 각각 어떻게 되는가?

**Q3.** 전자기학 6 의 경계 조건 가운데 표면 전하·표면 전류가 없을 때 연속인 네 가지 장 성분을 쓰시오.

**Q4.** 수학 도구 6 에서 복소 굴절률 $\tilde{n} = n + i\kappa$ 인 매질 속 평면파의 세기는 거리에 따라 어떻게 줄어드는가?

<details>
<summary>정답 및 해설</summary>

**Q1.** $-y$ 방향. 진행 방향은 $\mathbf{E}\times\mathbf{B}$ 이므로 $\hat{\mathbf{x}}\times(-\hat{\mathbf{y}}) = -\hat{\mathbf{z}}$ 가 되어야 한다.

**Q2.** 진동수는 그대로($5.0\times10^{14}\ \mathrm{Hz}$), 속력은 $c/1.50 = 2.0\times10^8\ \mathrm{m/s}$, 파장은 $600/1.50 = 400\ \mathrm{nm}$. 경계 양쪽에서 장이 매 순간 이어져야 하므로 진동수가 같다(STEP 3 ⑤에서 이 논리를 위상 정합으로 쓴다).

**Q3.** $\mathbf{E}$ 의 접선 성분, $\mathbf{B}$ 의 법선 성분, $\mathbf{D}$ 의 법선 성분($\varepsilon_1E_1^\perp = \varepsilon_2E_2^\perp$), $\mathbf{H}$ 의 접선 성분.

**Q4.** $I(x) = I_0e^{-\alpha x}$, $\alpha = 2\kappa\omega/c = 4\pi\kappa/\lambda_0$. 진폭은 $e^{-\kappa\omega x/c}$ 로 줄고 세기는 그 제곱이다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 회전의 회전 — 맥스웰 방정식을 하나로 묶는 항등식

수학 도구 3 「벡터와 벡터 미적분」 '회전'과 '라플라시안'에서 익힌 항등식

$$
\nabla\times(\nabla\times\mathbf{A}) = \nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}
$$

는 직교 좌표에서 성분별로 확인할 수 있다($\nabla^2\mathbf{A}$ 는 각 직교 성분에 라플라시안을 취한 것). 맥스웰 방정식에서는 패러데이 법칙의 양변에 회전을 한 번 더 취하면 앙페르–맥스웰 법칙을 끌어들일 수 있고, 발산이 0인 장에서는 첫째 항이 사라져 $-\nabla^2\mathbf{A}$ 만 남는다. ①에서 파동 방정식을 이렇게 얻는다.

**예** $\mathbf{A} = (0, 0, \cos kx)$ 이면 $\nabla\cdot\mathbf{A} = 0$, $\nabla\times\mathbf{A} = (0, k\sin kx, 0)$, $\nabla\times(\nabla\times\mathbf{A}) = (0, 0, k^2\cos kx)$ 이고, $-\nabla^2\mathbf{A} = (0, 0, k^2\cos kx)$ 로 같다.

### 디딤돌 2. 평면파에서는 미분이 곱셈이 된다

$\tilde{\mathbf{E}}(\mathbf{r}, t) = \tilde{\mathbf{E}}_0e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ 처럼 모든 장이 같은 복소 지수 인자를 가지면(수학 도구 6 '파동의 복소 표현'), 미분 연산자는 다음처럼 바뀐다.

| 연산 | 평면파에 작용한 결과 |
|---|---|
| $\partial/\partial t$ | $-i\omega$ |
| $\nabla f$ | $i\mathbf{k}f$ |
| $\nabla\cdot\mathbf{E}$ | $i\mathbf{k}\cdot\mathbf{E}$ |
| $\nabla\times\mathbf{E}$ | $i\mathbf{k}\times\mathbf{E}$ |
| $\nabla^2$ | $-k^2$ |

그러면 맥스웰 방정식이 **대수 방정식**이 된다. 이 단원의 약속은 시간 인자 $e^{-i\omega t}$(물리학의 관례)이며, 측정되는 장은 복소 표현의 실수부이다. 전기공학의 $e^{j\omega t}$ 약속에서는 복소 굴절률·임피던스의 허수부 부호가 뒤집힌다.

**예** $\tilde{\mathbf{E}} = E_0\hat{\mathbf{x}}e^{i(kz - \omega t)}$ 이면 $\nabla\times\tilde{\mathbf{E}} = ik\hat{\mathbf{z}}\times E_0\hat{\mathbf{x}}\,e^{i(kz-\omega t)} = ikE_0\hat{\mathbf{y}}\,e^{i(kz-\omega t)}$ 이다.

### 디딤돌 3. 복소량의 시간 평균

에너지·일률처럼 장의 **곱**인 양은 복소 표현을 곱한 뒤 실수부를 취하면 틀린다. 두 실수 장 $a(t) = \mathrm{Re}(\tilde{a}e^{-i\omega t})$, $b(t) = \mathrm{Re}(\tilde{b}e^{-i\omega t})$ 의 곱을 한 주기 평균하면

$$
\langle a\,b\rangle = \frac{1}{2}\mathrm{Re}\left(\tilde{a}\,\tilde{b}^*\right)
$$

이다. $\mathrm{Re}(z) = (z + z^*)/2$ 로 바꿔 곱을 전개하면 $e^{\mp 2i\omega t}$ 항은 평균이 0이 되고 $\frac{1}{4}(\tilde{a}\tilde{b}^* + \tilde{a}^*\tilde{b})$ 만 남는다. 일반물리학 「전자기 유도와 전자기파」에서 교류 전력 $\frac{1}{2}V_mI_m\cos\phi$ 가 나온 것도 같은 계산이다.

**예** $\tilde{a} = 3$, $\tilde{b} = 4e^{i\pi/3}$ 이면 $\langle ab\rangle = \frac{1}{2}\cdot 12\cos(\pi/3) = 3$. 위상이 $90^\circ$ 어긋나면 평균이 0이다.

### 디딤돌 4. 복소수의 제곱근

도체와 흡수 매질에서는 $\tilde{k}^2$ 이 복소수로 나오고 그 제곱근이 필요하다. 극형식 $z = \lvert z\rvert e^{i\varphi}$ 에서 $\sqrt{z} = \sqrt{\lvert z\rvert}\,e^{i\varphi/2}$ 이다(파동이 진행 방향으로 감쇠하도록 허수부가 양수인 근을 고른다).

| $z$ | $\sqrt{z}$ | 쓰이는 곳 |
|---|---|---|
| $i$ | $(1+i)/\sqrt{2}$ | 좋은 도체: 위상 $45^\circ$, $k = \kappa$ |
| $-1$ | $i$ | 전반사·차단 이하의 도파관: 순수 감쇠 |
| $a(1 + ix)$, $x \ll 1$ | $\sqrt{a}\,(1 + ix/2)$ | 흡수가 약한 유전체 |

**예** $\sqrt{4i} = 2e^{i\pi/4} = \sqrt{2}(1 + i)$. 검산: $2(1+i)^2 = 2\cdot 2i = 4i$.

---

## STEP 3. 📘 핵심 개념

### ① 맥스웰 방정식에서 파동 방정식으로

전하와 전류가 없는 진공에서 맥스웰 방정식은

$$
\begin{aligned}
&\nabla\cdot\mathbf{E} = 0, & &\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t} \\
&\nabla\cdot\mathbf{B} = 0, & &\nabla\times\mathbf{B} = \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}
\end{aligned}
$$

이다. 일반물리학에서는 작은 직사각형 경로에 적분형 법칙을 적용해 1차원 파동 방정식을 얻었다. 미분형에서는 디딤돌 1 의 항등식 한 줄이면 된다. 패러데이 법칙에 회전을 취하고, 오른쪽의 $\nabla\times\mathbf{B}$ 에 앙페르–맥스웰 법칙을 넣는다.

$$
\begin{aligned}
\nabla\times(\nabla\times\mathbf{E}) &= -\frac{\partial}{\partial t}(\nabla\times\mathbf{B}) \\
&= -\mu_0\varepsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2} \\
\nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} &= -\nabla^2\mathbf{E}
\end{aligned}
$$

둘째 줄은 $\nabla\cdot\mathbf{E} = 0$ 을 썼다. 같은 방법을 앙페르–맥스웰 법칙에 적용하면 $\mathbf{B}$ 도 같은 방정식을 따른다.

$$
\begin{aligned}
\nabla^2\mathbf{E} &= \frac{1}{c^2}\frac{\partial^2\mathbf{E}}{\partial t^2}, \qquad \nabla^2\mathbf{B} = \frac{1}{c^2}\frac{\partial^2\mathbf{B}}{\partial t^2} \\
c &= \frac{1}{\sqrt{\mu_0\varepsilon_0}}
\end{aligned}
$$

$c = 1/\sqrt{(4\pi\times10^{-7})(8.854\times10^{-12})} = 2.998\times10^8\ \mathrm{m/s}$ 이다. 차원을 확인하면 $\varepsilon_0$ 의 단위 $\mathrm{C^2/(N\cdot m^2)}$ 와 $\mu_0$ 의 단위 $\mathrm{N/A^2}$ 의 곱은 $\mathrm{s^2/m^2}$ 이다.

#### 파동 방정식만으로는 부족하다

여섯 개의 직교 성분이 각각 스칼라 파동 방정식(수학 도구 8 '네 가지 대표 편미분방정식')을 따르지만, 그것들은 **서로 독립이 아니다.** 파동 방정식은 회전을 한 번 더 취해 얻은 2계 방정식이므로 원래의 1계 방정식보다 해가 많다. 파동 방정식의 해 가운데 맥스웰 방정식 네 개를 모두 만족하는 것만 물리적인 전자기파이다. 발산 조건이 가로파 조건을, 두 회전 방정식이 $\mathbf{E}$ 와 $\mathbf{B}$ 의 관계를 정한다(②).

1차원에서 파동 방정식의 일반해는 달랑베르 해 $f(z - ct) + g(z + ct)$ 이다. 모양이 무엇이든 펄스는 모양을 유지한 채 속력 $c$ 로 나아간다. 진공에는 분산이 없다.

#### 예제 1 — 가우스 펄스의 자기장

초단 레이저 펄스의 전기장을 $\mathbf{E} = E_0\hat{\mathbf{x}}\exp[-(z - ct)^2/w^2]$ 로 나타내자($E_0 = 3.0\times10^{9}\ \mathrm{V/m}$, $w = 3.0\ \mu\mathrm{m}$). (1) 맥스웰 방정식을 만족하는 $\mathbf{B}$ 를 구하시오. (2) 자기장의 봉우리 값과, 펄스가 한 점을 지나는 데 걸리는 시간 규모 $w/c$ 를 구하시오.

**풀이**
(1) $\nabla\cdot\mathbf{E} = \partial E_x/\partial x = 0$ 이므로 발산 조건은 만족한다. $\nabla\times\mathbf{E}$ 는 $y$ 성분 $\partial E_x/\partial z$ 만 있다. 패러데이 법칙에서 $\partial B_y/\partial t = -\partial E_x/\partial z$ 이다. $u = z - ct$ 라 하면 $\partial/\partial z = d/du$, $\partial/\partial t = -c\,d/du$ 이므로

$$
-c\frac{dB_y}{du} = -\frac{dE_x}{du} \quad\Longrightarrow\quad B_y = \frac{E_x}{c}
$$

(적분 상수인 정적인 균일 자기장은 0으로 둔다). 즉 $\mathbf{B} = \frac{1}{c}\hat{\mathbf{z}}\times\mathbf{E} = \frac{E_0}{c}\hat{\mathbf{y}}\exp[-(z-ct)^2/w^2]$. 앙페르–맥스웰 법칙도 같은 관계로 만족된다.
(2) $B_0 = E_0/c = 3.0\times10^9/2.998\times10^8 = 10\ \mathrm{T}$, $w/c = 3.0\times10^{-6}/3.0\times10^8 = 1.0\times10^{-14}\ \mathrm{s} = 10\ \mathrm{fs}$.

**점검** 차원: $E/c$ 의 단위 $(\mathrm{V/m})/(\mathrm{m/s}) = \mathrm{V\cdot s/m^2} = \mathrm{T}$ ✓. 펄스 모양과 무관하게 $B = E/c$ 가 매 순간 성립한다. 실험실 자석보다 센 10 T 자기장이 10 fs 동안만 지나간다.

#### ✔ 바로 확인

1. (O/X) $\mathbf{E}$ 의 각 직교 성분이 파동 방정식을 만족하면 그 장은 반드시 진공 속 전자기파이다.
2. 빈칸: 파동 방정식 유도에서 $\nabla(\nabla\cdot\mathbf{E})$ 항이 사라지는 까닭은 진공에서 (    ) 이기 때문이다.
3. $\mu_0$ 와 $\varepsilon_0$ 가 각각 4배인 가상의 우주에서 빛의 속력은 지금의 몇 배인가?

<details>
<summary>정답</summary>

1. X — 발산 조건과 두 회전 방정식까지 만족해야 한다. 예를 들어 $\mathbf{E} = E_0\hat{\mathbf{z}}\cos(kz - \omega t)$ 는 파동 방정식을 만족하지만 $\nabla\cdot\mathbf{E} \ne 0$ 이다.
2. $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0 = 0$ (전하가 없음)
3. $1/4$ 배 — $c = 1/\sqrt{\mu_0\varepsilon_0}$, $\sqrt{16} = 4$.

</details>

### ② 단색 평면파 — 복소 표현, 가로파, 편광

파동 방정식의 가장 단순한 해는 한 진동수 $\omega$ 로 진동하며 평평한 파면이 $\hat{\mathbf{k}}$ 방향으로 나아가는 **단색 평면파(monochromatic plane wave)** 이다.

$$
\begin{aligned}
\tilde{\mathbf{E}}(\mathbf{r}, t) &= \tilde{\mathbf{E}}_0\,e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)} \\
\tilde{\mathbf{B}}(\mathbf{r}, t) &= \tilde{\mathbf{B}}_0\,e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}
\end{aligned}
$$

$\tilde{\mathbf{E}}_0$ 는 복소수 성분을 가진 벡터(**복소 진폭**)이다. 파동 방정식에 넣으면 $-k^2 = -\omega^2/c^2$, 곧 진공의 분산 관계 $\omega = ck$ 를 얻는다. 임의의 전자기파는 푸리에 해석(수학 도구 6)으로 이런 평면파의 중첩으로 쓸 수 있으므로, 평면파를 이해하면 모든 파동을 이해한 것이다.

#### 맥스웰 방정식이 정하는 것

디딤돌 2 의 규칙으로 네 방정식을 대수 방정식으로 바꾸면

$$
\mathbf{k}\cdot\tilde{\mathbf{E}}_0 = 0, \qquad \mathbf{k}\cdot\tilde{\mathbf{B}}_0 = 0, \qquad \mathbf{k}\times\tilde{\mathbf{E}}_0 = \omega\tilde{\mathbf{B}}_0
$$

이다(앙페르–맥스웰 법칙은 셋째 식과 같은 내용을 준다). 이로부터 다음이 나온다.

| 결과 | 근거 |
|---|---|
| 가로파: $\mathbf{E}$, $\mathbf{B}$ 모두 $\mathbf{k}$ 에 수직 | 두 발산 조건 |
| $\tilde{\mathbf{B}}_0 = \frac{1}{c}\hat{\mathbf{k}}\times\tilde{\mathbf{E}}_0$ | 패러데이 법칙과 $\omega = ck$ |
| $\mathbf{E}\perp\mathbf{B}$, 크기 비 $B = E/c$, 같은 위상 | 위 식의 실수부 |
| 진행 방향 $= \mathbf{E}\times\mathbf{B}$ 의 방향 | $\hat{\mathbf{k}}$, $\mathbf{E}$, $\mathbf{B}$ 가 오른손 계 |

<!-- 그림 요청: 진공 속 단색 평면파의 순간 모습. z축(오른쪽)을 따라 두 파장 길이, x축(위) 방향으로 진동하는 E(빨강 사인 곡선과 화살표들), y축(앞으로 튀어나오는 방향, 비스듬한 3D 투시) 방향으로 진동하는 B(파랑 사인 곡선), 두 곡선은 같은 위상(마루가 같은 z 위치). 진행 방향 k를 z축에 굵은 화살표로, 한 점에서 E×B가 k 방향임을 작은 오른손 기호로 표시. 파장 λ 를 마루–마루 사이에 표시. -->

#### 편광 — 복소 진폭의 두 성분

$z$ 방향으로 나아가는 파동이라면 $\tilde{\mathbf{E}}_0$ 는 $xy$ 평면의 벡터이고, 공통 위상을 빼면

$$
\tilde{\mathbf{E}}_0 = E_{0x}\hat{\mathbf{x}} + E_{0y}e^{i\delta}\hat{\mathbf{y}} \qquad (E_{0x}, E_{0y} \ge 0)
$$

로 쓸 수 있다. 실제 장은 $E_x = E_{0x}\cos(kz - \omega t)$, $E_y = E_{0y}\cos(kz - \omega t + \delta)$ 이다. 한 점($z = 0$)에서 전기장 화살표의 끝이 그리는 자취가 **편광(polarization)** 상태이다.

| 조건 | 자취 | 이름 |
|---|---|---|
| $\delta = 0$ 또는 $\pi$ | 직선 | 선편광 |
| $E_{0x} = E_{0y}$, $\delta = \pm\pi/2$ | 원 | 원편광 |
| 그 밖의 모든 경우 | 타원 | 타원 편광 |

원편광에서 $\lvert\mathbf{E}\rvert$ 는 일정하고 방향만 각속도 $\omega$ 로 돈다. 원편광을 '오른쪽·왼쪽'으로 부르는 약속은 분야마다 반대이므로 이 단원에서는 "빛을 마주 보는 관찰자에게 시계 방향/반시계 방향"으로만 말한다. 편광 상태를 2성분 벡터(존스 벡터)로 다루고 편광 소자를 행렬로 계산하는 일, 부분 편광과 스토크스 매개변수는 「광학 2. 빛의 파동성과 편광」에서 한다. 햇빛 같은 **비편광** 빛은 $\delta$ 와 진폭 비가 결맞음 시간(수 fs) 안에 무작위로 바뀌는 빛이다.

<!-- 그림 요청: z=0 에서 본 편광 상태 세 가지(관찰자가 빛을 마주 보는 시점, x 오른쪽·y 위). (가) 선편광 δ=0, E0x=E0y: 45° 기울어진 선분 위를 오가는 화살표. (나) 원편광 E0x=E0y, δ=+π/2: 원 자취와 회전 방향 화살표. (다) 타원 편광 E0x=1, E0y=0.6, δ=π/4: 기울어진 타원 자취. 각 그림 아래 δ 값과 진폭 비를 적는다. 회전 방향은 Ex=cos(−ωt), Ey=0.6cos(−ωt+π/4) 를 직접 계산해 그린다. -->

#### 예제 2 — 복소 진폭에서 편광과 자기장 읽기

진공에서 $\tilde{\mathbf{E}} = \frac{E_0}{\sqrt{2}}(\hat{\mathbf{x}} + i\hat{\mathbf{y}})e^{i(kz - \omega t)}$ 이다. (1) 실제 전기장을 쓰고 편광 상태와 회전 방향을 판정하시오. (2) $\tilde{\mathbf{B}}$ 와 실제 자기장을 구하시오.

**풀이**
(1) $i = e^{i\pi/2}$ 이므로 $E_x = \frac{E_0}{\sqrt{2}}\cos(kz - \omega t)$, $E_y = \frac{E_0}{\sqrt{2}}\cos(kz - \omega t + \pi/2) = -\frac{E_0}{\sqrt{2}}\sin(kz - \omega t)$. 진폭이 같고 $\delta = \pi/2$ 이므로 원편광이다. $z = 0$ 에서 $E_x = \frac{E_0}{\sqrt{2}}\cos\omega t$, $E_y = \frac{E_0}{\sqrt{2}}\sin\omega t$ 이므로 화살표는 $t = 0$ 에 $+x$, $\frac{1}{4}$ 주기 뒤 $+y$ 를 가리킨다. 빛을 마주 보는 관찰자($+z$ 쪽에서 $-z$ 쪽을 봄, $x$ 오른쪽·$y$ 위)에게 반시계 방향이다.
(2) $\tilde{\mathbf{B}}_0 = \frac{1}{c}\hat{\mathbf{z}}\times\frac{E_0}{\sqrt{2}}(\hat{\mathbf{x}} + i\hat{\mathbf{y}}) = \frac{E_0}{\sqrt{2}c}(\hat{\mathbf{y}} - i\hat{\mathbf{x}})$. 실수부를 취하면 $B_x = \frac{E_0}{\sqrt{2}c}\sin(kz - \omega t)$, $B_y = \frac{E_0}{\sqrt{2}c}\cos(kz - \omega t)$.

**점검** 매 순간 $\mathbf{E}\cdot\mathbf{B} = \frac{E_0^2}{2c}[\cos\sin - \sin\cos] = 0$, $\lvert\mathbf{B}\rvert = \lvert\mathbf{E}\rvert/c$ ✓. 원편광에서는 $\mathbf{E}$ 와 $\mathbf{B}$ 가 크기를 유지한 채 함께 돈다.

#### ✔ 바로 확인

1. $\tilde{\mathbf{E}}_0 = E_0(\hat{\mathbf{x}} - \hat{\mathbf{y}})$ 인 평면파의 편광 상태는?
2. (O/X) 진공 속 평면파에서 $\mathbf{E}$ 와 $\mathbf{B}$ 는 위상이 $90^\circ$ 어긋나 있다.
3. $\mathbf{k} = k\hat{\mathbf{x}}$ 이고 $\tilde{\mathbf{E}}_0 = E_0\hat{\mathbf{z}}$ 이면 $\tilde{\mathbf{B}}_0$ 는?

<details>
<summary>정답</summary>

1. 선편광 — 두 성분의 위상차 $\delta = \pi$, $x$ 축과 $-45^\circ$ 방향의 선.
2. X — 진공에서는 같은 위상이다. 도체 속(⑦)에서는 위상이 어긋난다.
3. $-\frac{E_0}{c}\hat{\mathbf{y}}$ — $\hat{\mathbf{x}}\times\hat{\mathbf{z}} = -\hat{\mathbf{y}}$.

</details>

### ③ 에너지·운동량 수송과 세기

전자기학 7 에서 장의 에너지 밀도 $u = \frac{1}{2}\left(\varepsilon_0E^2 + B^2/\mu_0\right)$, 에너지 흐름 밀도인 포인팅 벡터 $\mathbf{S} = \frac{1}{\mu_0}\mathbf{E}\times\mathbf{B}$, 운동량 밀도 $\mathbf{g} = \mathbf{S}/c^2$ 를 얻었다. 평면파에서는 $B = E/c$ 이므로 두 에너지 밀도가 매 순간 같고

$$
u = \varepsilon_0E^2, \qquad \mathbf{S} = c\,u\,\hat{\mathbf{k}}, \qquad \mathbf{g} = \frac{u}{c}\hat{\mathbf{k}}
$$

이다. 에너지가 속력 $c$ 로 실려 간다는 뜻이고, 에너지와 운동량의 비 $u/g = c$ 는 질량이 없는 입자(광자, $E = pc$)의 관계와 같다.

#### 시간 평균과 세기

광학 진동수($\sim 10^{15}\ \mathrm{Hz}$)에서 측정할 수 있는 것은 시간 평균뿐이다. 디딤돌 3 을 쓰면

$$
\begin{aligned}
\langle\mathbf{S}\rangle &= \frac{1}{2\mu_0}\mathrm{Re}\left(\tilde{\mathbf{E}}_0\times\tilde{\mathbf{B}}_0^*\right) \\
I \equiv \lvert\langle\mathbf{S}\rangle\rvert &= \frac{1}{2}c\varepsilon_0\lvert\tilde{\mathbf{E}}_0\rvert^2
\end{aligned}
$$

이고 이것이 **세기(intensity)** 이다. 편광 상태와 관계없이 $\lvert\tilde{\mathbf{E}}_0\rvert^2 = E_{0x}^2 + E_{0y}^2$ 로 정해진다. 선형 매질 속(④)에서는 $c \to v$, $\varepsilon_0 \to \varepsilon$ 으로 바꿔 $I = \frac{1}{2}v\varepsilon\lvert\tilde{\mathbf{E}}_0\rvert^2 = \frac{n}{2Z_0}\lvert\tilde{\mathbf{E}}_0\rvert^2$ 이 된다($\mu_\mathrm{r} = 1$, $Z_0 = \sqrt{\mu_0/\varepsilon_0} = 376.7\ \Omega$). 이 $n$ 인자가 투과율 계산(④·⑤)에서 중요하다.

#### 복사압

운동량 흐름 밀도는 $\langle S\rangle/c = I/c$ 이다. 전자기학 7 에서 구한 결과를 세기로 정리하면, 넓이 $A$ 인 면에 빛이 각 $\theta$(법선 기준)로 비칠 때 면을 지나는 빔의 단면적이 $A\cos\theta$ 이고 운동량의 법선 성분이 $\cos\theta$ 배이므로 완전 흡수면의 법선 방향 압력은 $(I/c)\cos^2\theta$, 완전 반사면은 법선 운동량이 뒤집혀 $(2I/c)\cos^2\theta$ 이다. 일반물리학의 $I/c$, $2I/c$ 는 $\theta = 0$ 인 경우이다.

#### 예제 3 — 레이저 포인터의 장과 힘

출력 5.0 mW 인 레이저 포인터의 빔이 지름 1.0 mm 의 원 안에 고르게 퍼져 있다고 하자. (1) 세기, (2) 전기장과 자기장의 진폭, (3) 빔을 완전히 흡수하는 작은 거울(검은 판)이 받는 힘을 구하시오.

**풀이**
(1) $I = P/\pi r^2 = 5.0\times10^{-3}/[\pi(0.50\times10^{-3})^2] = 6.4\times10^3\ \mathrm{W/m^2}$ (햇빛의 약 5배).
(2) $E_0 = \sqrt{2I/c\varepsilon_0} = \sqrt{2(6.37\times10^3)/[(2.998\times10^8)(8.854\times10^{-12})]} = 2.2\times10^3\ \mathrm{V/m}$, $B_0 = E_0/c = 7.3\times10^{-6}\ \mathrm{T}$.
(3) $F = P/c = 5.0\times10^{-3}/2.998\times10^8 = 1.7\times10^{-11}\ \mathrm{N}$.

**점검** 공기의 절연 파괴 전기장(약 $3\times10^6\ \mathrm{V/m}$)보다 세 자릿수 작다. 힘은 먼지 한 톨의 무게 정도로, 광학 집게가 마이크로미터 크기의 입자를 잡을 수 있는 크기이다. 자기장은 지구 자기장($\sim 5\times10^{-5}\ \mathrm{T}$)보다 작다.

#### ✔ 바로 확인

1. 평면파에서 전기 에너지 밀도와 자기 에너지 밀도의 비는?
2. 세기가 같은 선편광과 원편광 빛의 $\lvert\tilde{\mathbf{E}}_0\rvert$ 는 같은가?
3. 세기 $I$ 인 빛이 완전 반사 거울에 $60^\circ$ 로 비칠 때 법선 방향의 복사압은?

<details>
<summary>정답</summary>

1. 1 : 1 — $\varepsilon_0E^2/2 = B^2/2\mu_0$ ($B = E/c$).
2. 같다 — $I = \frac{1}{2}c\varepsilon_0\lvert\tilde{\mathbf{E}}_0\rvert^2$ 는 편광과 무관하다. 원편광에서는 두 성분이 각각 $\lvert\tilde{\mathbf{E}}_0\rvert/\sqrt{2}$ 이다.
3. $(2I/c)\cos^2 60^\circ = I/2c$

</details>

### ④ 선형 매질 속의 전파와 수직 입사

자유 전하와 자유 전류가 없는 선형·등방·균일 매질에서 맥스웰 방정식(전자기학 6)은 $\nabla\cdot\mathbf{D} = 0$, $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, $\nabla\times\mathbf{H} = \partial\mathbf{D}/\partial t$ 이고 $\mathbf{D} = \varepsilon\mathbf{E}$, $\mathbf{B} = \mu\mathbf{H}$ 이다. 진공의 식에서 $\varepsilon_0\mu_0$ 을 $\varepsilon\mu$ 로 바꾼 꼴이므로 ①·②의 결과가 그대로 옮겨진다.

$$
v = \frac{1}{\sqrt{\varepsilon\mu}} = \frac{c}{n}, \qquad n = \sqrt{\varepsilon_\mathrm{r}\mu_\mathrm{r}}, \qquad \tilde{\mathbf{B}}_0 = \frac{n}{c}\hat{\mathbf{k}}\times\tilde{\mathbf{E}}_0
$$

**굴절률(refractive index)** 이 유전율과 투자율에서 계산된다. 광학 진동수에서는 거의 모든 물질의 $\mu_\mathrm{r}$ 가 1 과 $10^{-5}$ 정도밖에 다르지 않아 $n \approx \sqrt{\varepsilon_\mathrm{r}}$ 이다. 또 전기장과 보조장 H 의 진폭 비를 매질의 **파동 임피던스** $Z = E/H = \sqrt{\mu/\varepsilon}$ 라 하며, $\mu_\mathrm{r} = 1$ 이면 $Z = Z_0/n$ 이다.

| 물질 | 정전기 $\varepsilon_\mathrm{r}$(약) | $\sqrt{\varepsilon_\mathrm{r}}$ | 가시광선 $n$ |
|---|---|---|---|
| 공기(1 atm) | 1.00059 | 1.00029 | 1.00029 |
| 폴리에틸렌 | 2.3 | 1.5 | 1.51 |
| 물 | 80 | 8.9 | 1.33 |

비극성 물질은 $n \approx \sqrt{\varepsilon_\mathrm{r}}$ 가 잘 맞지만 물은 크게 어긋난다. 정전기 유전율은 극성 분자의 **회전**(전자기학 3 '극성 분자의 정렬')까지 포함하지만, 광학 진동수에서는 분자가 따라 돌지 못하고 전자만 응답하기 때문이다. 유전율이 진동수의 함수라는 이 사실이 ⑧의 주제이다.

#### 경계 조건

표면 전하·표면 전류가 없는 두 매질의 경계에서 전자기학 6 의 경계 조건은

$$
\begin{aligned}
&\varepsilon_1E_1^\perp = \varepsilon_2E_2^\perp, & &\mathbf{E}_1^\parallel = \mathbf{E}_2^\parallel \\
&B_1^\perp = B_2^\perp, & &\mathbf{H}_1^\parallel = \mathbf{H}_2^\parallel
\end{aligned}
$$

이다. 반사와 투과의 모든 결과는 이 네 식에서 나온다.

#### 수직 입사

매질 1($z < 0$)에서 $+z$ 로 진행하는 $x$ 편광 파동이 경계 $z = 0$ 에 수직으로 닿는다. 반사파는 $-z$ 로, 투과파는 $+z$ 로 진행하며 진동수는 셋 다 같다.

$$
\begin{aligned}
\tilde{\mathbf{E}}_I &= \tilde{E}_I\hat{\mathbf{x}}e^{i(k_1z - \omega t)}, & \tilde{\mathbf{H}}_I &= \frac{\tilde{E}_I}{Z_1}\hat{\mathbf{y}}e^{i(k_1z - \omega t)} \\
\tilde{\mathbf{E}}_R &= \tilde{E}_R\hat{\mathbf{x}}e^{-i(k_1z + \omega t)}, & \tilde{\mathbf{H}}_R &= -\frac{\tilde{E}_R}{Z_1}\hat{\mathbf{y}}e^{-i(k_1z + \omega t)} \\
\tilde{\mathbf{E}}_T &= \tilde{E}_T\hat{\mathbf{x}}e^{i(k_2z - \omega t)}, & \tilde{\mathbf{H}}_T &= \frac{\tilde{E}_T}{Z_2}\hat{\mathbf{y}}e^{i(k_2z - \omega t)}
\end{aligned}
$$

반사파의 H 에 음의 부호가 붙는 것은 진행 방향이 $-\hat{\mathbf{z}}$ 여서 $\hat{\mathbf{k}}\times\hat{\mathbf{x}} = -\hat{\mathbf{y}}$ 이기 때문이다. 장이 모두 경계에 나란하므로 접선 조건 두 개만 쓰인다.

$$
\tilde{E}_I + \tilde{E}_R = \tilde{E}_T, \qquad \frac{\tilde{E}_I - \tilde{E}_R}{Z_1} = \frac{\tilde{E}_T}{Z_2}
$$

두 식을 풀면 진폭 반사·투과 계수를 얻는다($\mu_\mathrm{r} = 1$ 일 때 오른쪽 꼴).

$$
\begin{aligned}
r &\equiv \frac{\tilde{E}_R}{\tilde{E}_I} = \frac{Z_2 - Z_1}{Z_2 + Z_1} = \frac{n_1 - n_2}{n_1 + n_2} \\
t &\equiv \frac{\tilde{E}_T}{\tilde{E}_I} = \frac{2Z_2}{Z_1 + Z_2} = \frac{2n_1}{n_1 + n_2}
\end{aligned}
$$

**반사율(reflectance)** 과 **투과율(transmittance)** 은 세기(에너지 흐름)의 비이다. ③에서 $I \propto n\lvert\tilde{E}_0\rvert^2$ 이므로

$$
\begin{aligned}
R &= \lvert r\rvert^2 = \left(\frac{n_1 - n_2}{n_1 + n_2}\right)^2 \\
T &= \frac{n_2}{n_1}\lvert t\rvert^2 = \frac{4n_1n_2}{(n_1 + n_2)^2}
\end{aligned}
$$

이고 $R + T = 1$ 이다(에너지 보존). $T \ne \lvert t\rvert^2$ 임에 주의한다. 유리로 들어가면 $t = 0.8$ 인데 $\lvert t\rvert^2 = 0.64$ 가 아니라 $T = 1.5\times0.64 = 0.96$ 이다.

#### 반사의 위상 — 일반물리학의 규칙의 근거

$n_2 > n_1$ 이면 $r < 0$, 곧 반사파의 전기장이 입사파와 반대 위상($\pi$ 이동)이다. $n_2 < n_1$ 이면 $r > 0$ 으로 위상이 그대로이다. 일반물리학 「빛과 광학」 '얇은 막 간섭'에서 외운 규칙이 경계 조건에서 나온 것이다. 투과파는 $t > 0$ 이어서 언제나 위상이 바뀌지 않는다. 극한으로 $n_2 \to \infty$(완전 도체, ⑦)이면 $r \to -1$ 이 되어 경계에서 전기장의 마디가 생긴다. 줄의 고정단 반사와 같다.

#### 예제 4 — 창유리와 적외선 창의 반사 손실

수직 입사에서 (1) 공기–유리($n = 1.50$), (2) 공기–다이아몬드($n = 2.42$), (3) 적외선 카메라 렌즈에 쓰는 저마늄($n = 4.0$, 파장 10 μm 부근)의 반사율을 구하시오. (4) 유리판과 저마늄 판을 지나는 빛은 앞뒤 두 면에서 반사되므로, 다중 반사를 무시하면 몇 %가 투과하는가? 흡수는 없다고 하자.

**풀이**
(1) $R = (0.50/2.50)^2 = 0.040$ (2) $R = (1.42/3.42)^2 = 0.172$ (3) $R = (3.0/5.0)^2 = 0.36$
(4) 뒷면(매질 → 공기)의 반사율도 $r$ 의 부호만 바뀌므로 같다. 유리: $T^2 = 0.96^2 = 0.92$ (92 %), 저마늄: $0.64^2 = 0.41$ (41 %).

**의미** 굴절률이 큰 물질일수록 반사 손실이 크다. 다이아몬드가 반짝이는 한 이유이고, 저마늄 렌즈는 반사 방지막 없이는 쓸 수 없다. 반사 방지막은 막의 앞뒤 반사파를 간섭시켜 지우는 장치로, 「광학 3. 간섭과 결맞음」에서 다층 막으로 일반화한다.

#### ✔ 바로 확인

1. 물($n = 1.33$)에 수직으로 비친 빛의 반사율은?
2. (O/X) 유리 속에서 공기로 나가는 빛이 경계에서 반사하면 위상이 $\pi$ 바뀐다.
3. 수직 입사에서 진폭 투과 계수 $t$ 가 1 보다 클 수 있는가? 있다면 언제인가?

<details>
<summary>정답</summary>

1. 약 0.020 — $(0.33/2.33)^2$
2. X — $n_2 < n_1$ 이므로 $r > 0$, 위상 변화가 없다.
3. 있다 — $n_1 > n_2$ 이면 $t = 2n_1/(n_1 + n_2) > 1$. 그래도 투과율 $T = (n_2/n_1)t^2 < 1$ 이므로 에너지 보존과 모순되지 않는다.

</details>

### ⑤ 비스듬한 입사 — 반사·굴절 법칙과 프레넬 식

#### 위상 정합이 반사·굴절 법칙을 준다

경계면을 $z = 0$, 입사면을 $xz$ 평면으로 잡는다. 입사·반사·투과파의 파동 벡터를 $\mathbf{k}_I$, $\mathbf{k}_R$, $\mathbf{k}_T$ 라 하면, 경계 조건은 $z = 0$ 위의 **모든 점, 모든 시각**에서 성립해야 한다. 세 파동의 지수 인자 $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ 가 $x$, $y$, $t$ 에 대해 같은 방식으로 변하지 않으면 계수를 어떻게 골라도 등식이 깨지므로

$$
\begin{aligned}
&\omega_I = \omega_R = \omega_T \\
&(\mathbf{k}_I)_x = (\mathbf{k}_R)_x = (\mathbf{k}_T)_x \\
&(\mathbf{k}_I)_y = (\mathbf{k}_R)_y = (\mathbf{k}_T)_y = 0
\end{aligned}
$$

이어야 한다(**위상 정합**). 여기서 세 법칙이 한꺼번에 나온다.

| 법칙 | 유도 |
|---|---|
| 세 파동 벡터는 한 평면(입사면)에 있다 | $y$ 성분이 모두 0 |
| 반사 법칙 $\theta_R = \theta_I$ | $k_R = k_I$ (같은 매질), $k_I\sin\theta_I = k_R\sin\theta_R$ |
| 스넬 법칙 $n_1\sin\theta_I = n_2\sin\theta_T$ | $k = n\omega/c$, $k_1\sin\theta_I = k_2\sin\theta_T$ |

이 유도는 파동의 종류를 가리지 않는다. 음파, 물결파, 양자역학의 물질파도 경계 조건이 경계 위 어디서나 같은 꼴이기만 하면 같은 법칙을 따른다. '얼마나' 반사하는지는 경계 조건의 구체적인 내용이 정한다.

#### s 편광과 p 편광

입사파의 전기장은 입사면에 수직인 성분과 나란한 성분으로 나눌 수 있고, 두 성분은 경계에서 섞이지 않는다.

- **s 편광**(TE): $\mathbf{E}$ 가 입사면에 수직($\hat{\mathbf{y}}$ 방향). 독일어 senkrecht(수직)에서 온 이름이다.
- **p 편광**(TM): $\mathbf{E}$ 가 입사면에 나란하고, 대신 $\mathbf{H}$ 가 입사면에 수직이다.

<!-- 그림 요청: 경사 입사의 기하. 경계면 z=0(수평선), 위쪽 매질 1(n1), 아래쪽 매질 2(n2>n1), 법선(z축, 아래 방향이 +z)을 점선으로. 입사 파동 벡터 kI(왼쪽 위에서 원점으로, 법선과 θI), 반사 kR(원점에서 오른쪽 위로, θR=θI), 투과 kT(원점에서 오른쪽 아래로, θT<θI). 왼쪽 패널 (가) s 편광: 세 파동의 E 를 모두 종이에서 나오는 점(⊙)으로, H 를 각 k 에 수직인 화살표로. 오른쪽 패널 (나) p 편광: 세 파동의 H 를 모두 ⊙(+y, 종이에서 나옴)로, E 를 Ê = Ĥ×k̂ 방향의 화살표로(오른쪽이 +x, 아래가 +z 일 때 입사파 E 는 (cosθI, −sinθI) 곧 오른쪽 위, 반사파 E 는 (−cosθI, −sinθI) 곧 왼쪽 위, 투과파 E 는 (cosθT, −sinθT) 곧 오른쪽 위; 각 화살표는 자기 k 에 수직). 두 패널에 'E·H·k 오른손 계' 를 적는다. -->

#### s 편광의 프레넬 식

입사·반사·투과파의 전기장 진폭을 $\tilde{E}_I$, $\tilde{E}_R$, $\tilde{E}_T$ (모두 $+\hat{\mathbf{y}}$ 방향을 양으로)라 하자. $\tilde{\mathbf{H}} = \frac{1}{Z}\hat{\mathbf{k}}\times\tilde{\mathbf{E}}$ 에서 $\hat{\mathbf{k}}_I = (\sin\theta_I, 0, \cos\theta_I)$ 이면 $\hat{\mathbf{k}}_I\times\hat{\mathbf{y}} = (-\cos\theta_I, 0, \sin\theta_I)$ 이므로 H 의 접선($x$) 성분은 $-\tilde{E}_I\cos\theta_I/Z_1$ 이다. 반사파는 $\hat{\mathbf{k}}_R = (\sin\theta_I, 0, -\cos\theta_I)$ 이므로 $+\tilde{E}_R\cos\theta_I/Z_1$, 투과파는 $-\tilde{E}_T\cos\theta_T/Z_2$ 이다. 접선 조건 두 개는

$$
\begin{aligned}
\tilde{E}_I + \tilde{E}_R &= \tilde{E}_T \\
\frac{\cos\theta_I}{Z_1}(\tilde{E}_I - \tilde{E}_R) &= \frac{\cos\theta_T}{Z_2}\tilde{E}_T
\end{aligned}
$$

이다. $\mu_\mathrm{r} = 1$ 로 놓고($1/Z = n/Z_0$) 풀면

$$
\begin{aligned}
r_s &= \frac{n_1\cos\theta_I - n_2\cos\theta_T}{n_1\cos\theta_I + n_2\cos\theta_T} \\
t_s &= \frac{2n_1\cos\theta_I}{n_1\cos\theta_I + n_2\cos\theta_T}
\end{aligned}
$$

#### p 편광의 프레넬 식

이번에는 세 파동의 H 를 모두 $+\hat{\mathbf{y}}$ 방향을 양으로 잡고 진폭을 $\tilde{H}_I$, $\tilde{H}_R$, $\tilde{H}_T$ 라 하자. $\tilde{\mathbf{E}} = Z\tilde{\mathbf{H}}\times\hat{\mathbf{k}}$ 에서 E 의 접선 성분은 입사파 $Z_1\tilde{H}_I\cos\theta_I$, 반사파 $-Z_1\tilde{H}_R\cos\theta_I$, 투과파 $Z_2\tilde{H}_T\cos\theta_T$ 이다. 접선 조건은

$$
\begin{aligned}
\tilde{H}_I + \tilde{H}_R &= \tilde{H}_T \\
Z_1\cos\theta_I(\tilde{H}_I - \tilde{H}_R) &= Z_2\cos\theta_T\,\tilde{H}_T
\end{aligned}
$$

이고, s 편광의 식에서 $1/Z \to Z$ 로 바꾼 꼴이다. 반사 계수는 H 의 비로, 투과 계수는 E 의 비($\tilde{E} = Z\tilde{H}$)로 쓰면

$$
\begin{aligned}
r_p &\equiv \frac{\tilde{H}_R}{\tilde{H}_I} = \frac{n_2\cos\theta_I - n_1\cos\theta_T}{n_2\cos\theta_I + n_1\cos\theta_T} \\
t_p &\equiv \frac{\tilde{E}_T}{\tilde{E}_I} = \frac{2n_1\cos\theta_I}{n_2\cos\theta_I + n_1\cos\theta_T}
\end{aligned}
$$

이다. 이 네 식이 **프레넬 식(Fresnel equations)** 이다(프레넬(Fresnel)이 빛을 탄성 매질의 가로 진동으로 보고 1820년대에 얻었다). 반사율과 투과율은 $R = \lvert r\rvert^2$, $T = \dfrac{n_2\cos\theta_T}{n_1\cos\theta_I}\lvert t\rvert^2$ 이다. 투과율의 $\cos$ 비는 빔의 단면적이 경계에서 바뀌기 때문에 붙는다. 두 편광 모두 $R + T = 1$ 이 성립한다(sympy 로 대수적으로 확인할 수 있다).

> [!WARNING]
> **부호 약속** 수직 입사($\theta_I = \theta_T = 0$)에서 위 식은 $r_s = (n_1 - n_2)/(n_1 + n_2)$, $r_p = (n_2 - n_1)/(n_1 + n_2)$ 로 부호가 반대이다. 물리가 다른 것이 아니라, p 편광에서 반사파의 E 방향을 H 를 기준으로 잡았기 때문이다(그림의 반사파 E 화살표는 수직 입사에서 입사파와 반대 방향을 가리킨다). 교재마다 약속이 다르므로 $\lvert r\rvert^2$ 과 상대 위상만 비교한다. 이 단원과 광학 과목은 광학 교재에서 흔한 이 약속(수직 입사에서 $r_p = -r_s$)을 끝까지 쓴다.

#### 예제 5 — 45° 로 유리에 비친 빛

공기에서 유리($n = 1.50$)로 빛이 $45.0^\circ$ 로 입사한다. (1) $\theta_T$, (2) $r_s$, $r_p$, $R_s$, $R_p$, (3) 비편광 빛의 반사율과 반사광의 편광도 $P = (R_s - R_p)/(R_s + R_p)$ 를 구하시오.

**풀이**
(1) $\sin\theta_T = \sin 45.0^\circ/1.50 = 0.4714$, $\theta_T = 28.1^\circ$, $\cos\theta_T = 0.8819$, $\cos\theta_I = 0.7071$.
(2) $r_s = \dfrac{0.7071 - 1.50(0.8819)}{0.7071 + 1.3229} = \dfrac{-0.6158}{2.0300} = -0.303$, $R_s = 0.092$.
$r_p = \dfrac{1.50(0.7071) - 0.8819}{1.0607 + 0.8819} = \dfrac{0.1788}{1.9426} = 0.092$, $R_p = 0.0085$.
(3) 비편광 빛은 두 편광이 같은 세기로 섞인 것이므로 $R = (R_s + R_p)/2 = 0.050$. $P = (0.092 - 0.0085)/(0.092 + 0.0085) = 0.83$.

**점검** $T_s = \dfrac{1.50(0.8819)}{0.7071}(1 + r_s)^2 = 1.871\times0.4855 = 0.908 = 1 - R_s$ ✓. 반사광의 83 %가 s 편광이다. 비스듬히 본 유리창·수면의 반사광이 입사면에 수직으로 편광되는 까닭이고, 편광 선글라스의 투과축이 세로인 까닭이다.

<!-- 그림 요청: 공기→유리(n=1.50) 반사율 그래프. 가로축 입사각 θI 0°~90°, 세로축 반사율 0~1. Rs(실선)=|rs|², Rp(점선)=|rp|², 프레넬 식으로 계산. 표시할 점: θ=0° 에서 둘 다 0.040, θ=45° 에서 Rs=0.092·Rp=0.0085, θB=56.3° 에서 Rp=0(점선 화살표와 'θB' 이름표)·Rs=0.148, θ=80° 에서 Rs=0.539·Rp=0.237, θ→90° 에서 둘 다 1. 세로축 0~0.2 를 확대한 작은 삽입 그림을 넣는다. -->

<!-- 시뮬레이션 요청: 프레넬 반사율 탐색기(2D). 조작 변수: 입사각 θI(0~90°), 두 매질의 굴절률 n1·n2(1.00~4.00, 슬라이더), 편광 선택(s / p / 비편광), 진공 파장(전반사 시 침투 깊이 계산용, 400~1600 nm). 보여 줄 것: ① 경계에서 입사·반사·투과 광선을 세기에 비례하는 굵기로 그린 그림(투과 광선은 스넬 법칙 각) ② Rs(θ)·Rp(θ) 곡선과 현재 각의 점 ③ 브루스터 각 θB=arctan(n2/n1) 과(n1>n2이면) 임계각 θc 표시 ④ 판독값: Rs, Rp, Ts, Tp, rs·rp 의 크기와 위상(°), 전반사일 때 에바네센트파의 침투 깊이 1/κ. n1>n2 로 바꾸면 전반사 영역(R=1)이 나타나고 위상이 연속적으로 바뀌는 것을 보게 한다. -->

#### ✔ 바로 확인

1. (O/X) 스넬 법칙의 유도에는 프레넬 식이 필요하다.
2. 스치듯 입사($\theta_I \to 90^\circ$)할 때 $R_s$ 와 $R_p$ 는 어디로 가는가?
3. s 편광에서 경계 조건으로 쓴 두 장 성분은 무엇인가?

<details>
<summary>정답</summary>

1. X — 위상 정합만으로 나온다. 프레넬 식은 진폭(얼마나 반사하는가)을 준다.
2. 둘 다 1 — $\cos\theta_I \to 0$ 이면 $r_s \to -1$, $r_p \to -1$. 창유리를 아주 비스듬히 보면 거울처럼 보인다.
3. $\mathbf{E}$ 의 접선 성분($E_y$)과 $\mathbf{H}$ 의 접선 성분($H_x$)

</details>

### ⑥ 브루스터 각, 전반사와 에바네센트파

#### 브루스터 각 — p 편광이 반사되지 않는 각

$r_p = 0$ 이려면 $n_2\cos\theta_I = n_1\cos\theta_T$ 이어야 한다. 스넬 법칙 $n_1\sin\theta_I = n_2\sin\theta_T$ 와 나란히 놓고 두 식을 곱하면 $\sin\theta_I\cos\theta_I = \sin\theta_T\cos\theta_T$, 곧 $\sin 2\theta_I = \sin 2\theta_T$ 이다. $\theta_I \ne \theta_T$ 인 해는 $\theta_I + \theta_T = 90^\circ$ 이고, 이를 스넬 법칙에 넣으면 $n_1\sin\theta_I = n_2\cos\theta_I$ 이다.

$$
\tan\theta_B = \frac{n_2}{n_1}, \qquad \theta_B + \theta_T = 90^\circ
$$

일반물리학에서 결과로 배운 **브루스터 각(Brewster angle)** 이 유도되었다. $\theta_I + \theta_T = 90^\circ$ 이면 반사 방향이 굴절파의 진행 방향과 수직이다. 매질 2 속에서 굴절파의 전기장에 흔들리는 전자(진동하는 쌍극자)가 반사파를 만든다고 보면, p 편광에서는 쌍극자의 진동 방향이 바로 반사 방향과 나란해진다. 진동하는 쌍극자는 자기 축 방향으로는 복사하지 않으므로(「전자기학 9. 퍼텐셜과 복사」에서 다룬다) 반사파가 사라진다. s 편광은 그런 각이 없다($\mu_\mathrm{r} = 1$ 이면 $r_s \ne 0$).

#### 전반사

$n_1 > n_2$ 이면 스넬 법칙에서 $\sin\theta_T = (n_1/n_2)\sin\theta_I$ 가 임계각 $\sin\theta_c = n_2/n_1$ 을 넘는 입사각에서 1 보다 커진다. 이때 $\cos\theta_T$ 는 실수가 아니다.

$$
\cos\theta_T = \sqrt{1 - \frac{n_1^2}{n_2^2}\sin^2\theta_I} = i\,q, \qquad q = \sqrt{\frac{n_1^2}{n_2^2}\sin^2\theta_I - 1} > 0
$$

이것을 프레넬 식에 그대로 넣으면 $r_s = (n_1\cos\theta_I - in_2q)/(n_1\cos\theta_I + in_2q)$ 처럼 분자와 분모가 서로 켤레인 복소수가 되어 $\lvert r_s\rvert = \lvert r_p\rvert = 1$ 이다. **모든 에너지가 반사된다**(**전반사**, total internal reflection). 다만 반사파의 위상이 편광마다 다르게 바뀐다.

$$
\begin{aligned}
\tan\frac{\phi_s}{2} &= \frac{\sqrt{n_1^2\sin^2\theta_I - n_2^2}}{n_1\cos\theta_I} \\
\tan\frac{\phi_p}{2} &= \frac{n_1\sqrt{n_1^2\sin^2\theta_I - n_2^2}}{n_2^2\cos\theta_I}
\end{aligned}
$$

($\phi$ 는 위상 이동의 크기). 두 위상 이동의 차이를 이용하면 선편광을 원편광으로 바꿀 수 있다(프레넬 마름모, 「광학 2」).

#### 에바네센트파 — 경계 너머로 스며드는 장

전반사에서도 매질 2 의 장은 0 이 아니다. 투과파의 지수 인자에 $k_{Tx} = k_1\sin\theta_I$, $k_{Tz} = k_2\cos\theta_T = ik_2q$ 를 넣으면

$$
\begin{aligned}
\tilde{\mathbf{E}}_T &\propto e^{i(k_1\sin\theta_I\,x - \omega t)}\,e^{-\kappa z} \\
\kappa &= k_2q = \frac{\omega}{c}\sqrt{n_1^2\sin^2\theta_I - n_2^2}
\end{aligned}
$$

이다. 경계를 **따라** 진행하면서 경계에서 **멀어질수록** 지수적으로 줄어드는 파동, 곧 **에바네센트파(evanescent wave)** 이다. 침투 깊이 $1/\kappa$ 는 파장 정도이다. $z$ 방향의 시간 평균 포인팅 벡터는 0 이어서(전기장과 자기장의 해당 성분이 $90^\circ$ 어긋남) 에너지는 경계 너머로 새지 않고 되돌아온다. 그러나 매질 2 의 두께가 침투 깊이 정도로 얇고 그 뒤에 다시 굴절률이 큰 매질이 오면 에너지가 건너간다. 이것을 **좌절된 전반사**라 하며, 양자역학의 터널링(물리화학 7 '터널링')과 수학적으로 같은 구조이다.

<!-- 그림 요청: 전반사의 에바네센트파. 위쪽 유리(n1=1.50), 아래쪽 공기(n2=1.00), 경계면 수평. 입사·반사 광선이 θI=45°(임계각 41.8° 표시)로 대칭. 공기 쪽에 경계를 따라 x 방향으로 진행하는 파면(세로 줄무늬)을 그리되 밝기가 아래로 갈수록 e^(−κz) 로 옅어지게, 오른쪽에 |E|(z) 곡선(지수 감소)과 침투 깊이 1/κ=0.45λ0 위치를 점선으로 표시. 아래에 작은 패널로 둘째 유리 블록을 간격 d 로 가까이 댄 '좌절된 전반사' 배치(약한 투과 광선)를 그린다. -->

#### 예제 6 — 유리 프리즘 속의 빛

유리($n = 1.50$)와 공기의 경계에 대하여 (1) 공기 쪽에서 들어올 때와 유리 쪽에서 나갈 때의 브루스터 각, (2) 임계각을 구하시오. (3) 유리 속에서 $45.0^\circ$ 로 경계에 닿는 He–Ne 레이저 빛($\lambda_0 = 633\ \mathrm{nm}$)의 에바네센트파 침투 깊이(진폭이 $1/e$ 가 되는 거리)와 s·p 편광의 위상 이동을 구하시오.

**풀이**
(1) 외부: $\theta_B = \arctan 1.50 = 56.3^\circ$. 내부: $\arctan(1/1.50) = 33.7^\circ$. 두 각의 합은 $90^\circ$ 이며, 외부 브루스터 각으로 들어간 빛의 굴절각이 바로 내부 브루스터 각이다.
(2) $\theta_c = \arcsin(1/1.50) = 41.8^\circ$.
(3) $\sqrt{n_1^2\sin^2\theta_I - n_2^2} = \sqrt{2.25\times0.500 - 1} = \sqrt{0.125} = 0.354$.
$\dfrac{1}{\kappa} = \dfrac{\lambda_0}{2\pi\times0.354} = \dfrac{633\ \mathrm{nm}}{2.22} = 285\ \mathrm{nm}$ (세기는 그 절반인 142 nm 에서 $1/e$).
$\tan(\phi_s/2) = 0.354/(1.50\times0.7071) = 0.333$, $\phi_s = 36.9^\circ$. $\tan(\phi_p/2) = 1.50\times0.354/0.7071 = 0.750$, $\phi_p = 73.7^\circ$.

**점검** 입사각이 임계각에 다가가면 $\kappa \to 0$ 으로 침투 깊이가 발산하고, $90^\circ$ 에 다가가면 $1/\kappa \to \lambda_0/(2\pi\sqrt{n_1^2 - 1}) = 90\ \mathrm{nm}$ 로 짧아진다. 전반사 형광 현미경은 이 100 nm 남짓한 층만 비추어 세포막 근처의 분자만 빛나게 한다(STEP 6).

<!-- 그림 요청: 내부 반사(유리 n1=1.50 → 공기) 그래프 두 칸. 위 칸: 가로축 θI 0°~90°, 세로축 반사율 0~1, Rs(실선)·Rp(점선). Rp=0 인 내부 브루스터 각 33.7°, 임계각 41.8° 에서 두 곡선이 1 로 올라가 그 뒤로 1 유지. θ=0 에서 0.040. 아래 칸: 같은 가로축, 세로축 반사 위상 이동 크기 0°~180°, 이 단원의 부호 약속(수직 입사에서 rp=−rs)으로 그린다: s(실선)는 41.8° 이전 0°, p(점선)는 0°~33.7° 에서 180°, 33.7°~41.8° 에서 0° 인 계단. 41.8° 이후 φs·φp 가 위 식대로 0° 에서 증가해 90° 에서 180° 에 이르는 곡선. θ=45° 에서 φs=36.9°, φp=73.7° 점 표시. -->

#### ✔ 바로 확인

1. 물($n = 1.33$) 표면의 브루스터 각은? 그 각으로 반사된 빛의 편광 방향은?
2. (O/X) 전반사일 때 매질 2 의 전기장은 0 이다.
3. 유리 속 입사각을 임계각에서 더 키우면 에바네센트파의 침투 깊이는 길어지는가, 짧아지는가?

<details>
<summary>정답</summary>

1. $\arctan 1.33 = 53.1^\circ$, 입사면에 수직(s 편광)으로 완전히 편광된다.
2. X — 경계에서 지수적으로 줄어드는 에바네센트파가 있다. 다만 경계에 수직한 방향의 평균 에너지 흐름이 0 이다.
3. 짧아진다 — $\kappa = (\omega/c)\sqrt{n_1^2\sin^2\theta_I - n_2^2}$ 가 커진다.

</details>

### ⑦ 도체 속의 파동 — 표피 깊이와 금속의 반사

도체에서는 옴 법칙 $\mathbf{J}_f = \sigma\mathbf{E}$ 에 따라 자유 전류가 흐른다. 맥스웰 방정식에 이 항을 넣는다.

$$
\begin{aligned}
&\nabla\cdot\mathbf{E} = \frac{\rho_f}{\varepsilon}, \qquad \nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t} \\
&\nabla\times\mathbf{B} = \mu\sigma\mathbf{E} + \mu\varepsilon\frac{\partial\mathbf{E}}{\partial t}
\end{aligned}
$$

#### 자유 전하는 곧 사라진다

연속 방정식 $\partial\rho_f/\partial t = -\nabla\cdot\mathbf{J}_f = -\sigma\nabla\cdot\mathbf{E} = -(\sigma/\varepsilon)\rho_f$ 에서 $\rho_f(t) = \rho_f(0)e^{-t/\tau}$, $\tau = \varepsilon/\sigma$ 이다. 구리($\sigma = 5.96\times10^7\ \mathrm{S/m}$)라면 $\tau = \varepsilon_0/\sigma = 1.5\times10^{-19}\ \mathrm{s}$ 이다. 실제로는 전자의 충돌 시간($\sim 10^{-14}\ \mathrm{s}$)보다 짧은 시간에는 옴 법칙이 성립하지 않으므로 이 값을 글자 그대로 믿을 수는 없지만, 어쨌든 관심 있는 시간 규모에서 도체 내부의 자유 전하는 0 으로 둘 수 있다.

#### 복소 파수

$\rho_f = 0$ 으로 놓고 ①과 같은 방법을 쓰면 $\nabla^2\mathbf{E} = \mu\varepsilon\,\partial^2\mathbf{E}/\partial t^2 + \mu\sigma\,\partial\mathbf{E}/\partial t$ 이다. 평면파 $e^{i(\tilde{k}z - \omega t)}$ 를 넣으면 파수가 복소수가 된다.

$$
\tilde{k}^2 = \mu\varepsilon\omega^2 + i\mu\sigma\omega, \qquad \tilde{k} = k + i\kappa
$$

디딤돌 4 의 방법으로 제곱근을 구하면

$$
\begin{aligned}
k &= \omega\sqrt{\frac{\varepsilon\mu}{2}}\left[\sqrt{1 + \left(\frac{\sigma}{\varepsilon\omega}\right)^2} + 1\right]^{1/2} \\
\kappa &= \omega\sqrt{\frac{\varepsilon\mu}{2}}\left[\sqrt{1 + \left(\frac{\sigma}{\varepsilon\omega}\right)^2} - 1\right]^{1/2}
\end{aligned}
$$

이다. 장은 $e^{-\kappa z}e^{i(kz - \omega t)}$ 로 진행하며 감쇠한다. 무차원 수 $\sigma/\varepsilon\omega$ 는 전도 전류와 변위 전류의 크기 비이다. 이 값이 1 보다 훨씬 작으면 '흡수가 약한 유전체', 훨씬 크면 **좋은 도체**이다.

#### 좋은 도체와 표피 깊이

$\sigma \gg \varepsilon\omega$ 이면 $\tilde{k}^2 \approx i\mu\sigma\omega$ 이고 $\sqrt{i} = (1 + i)/\sqrt{2}$ 이므로

$$
k \approx \kappa \approx \sqrt{\frac{\mu\sigma\omega}{2}}, \qquad \delta \equiv \frac{1}{\kappa} = \sqrt{\frac{2}{\mu\sigma\omega}}
$$

이다. 장의 진폭이 $1/e$ 로 줄어드는 거리 $\delta$ 를 **표피 깊이(skin depth)** 라 한다. 도체 안의 파장은 $2\pi/k = 2\pi\delta$ 이므로, 장은 한 파장도 못 가서 $e^{-2\pi} \approx 0.002$ 배로 줄어든다. 또 패러데이 법칙에서 $\tilde{B}_0 = (\tilde{k}/\omega)\tilde{E}_0$ 이고 $\tilde{k}$ 의 위상이 $45^\circ$ 이므로 **자기장이 전기장보다 위상이 $45^\circ$ 늦고**, 크기 비 $B/E = \lvert\tilde{k}\rvert/\omega = \sqrt{\mu\sigma/\omega}$ 는 진공의 $1/c$ 보다 훨씬 크다. 좋은 도체 속 파동의 에너지는 대부분 자기 에너지이다.

<!-- 그림 요청: 좋은 도체 속으로 들어가는 파동. 가로축 z/δ 0~4(z=0 이 도체 표면, 왼쪽은 진공 일부), E(빨강)와 B(파랑)의 순간 모습: E ∝ e^(−z/δ) cos(z/δ − ωt), B ∝ e^(−z/δ) cos(z/δ − ωt + π/4)(B 가 45° 늦으므로 순간 모습에서 B 의 마루는 E 의 마루보다 (π/4)δ 만큼 표면 쪽, 곧 진행 방향의 뒤에 있다), 같은 시각 ωt=0 에서 그린다(B 는 정규화). 회색 점선으로 포락선 ±e^(−z/δ), z=δ 에 '1/e' 이름표, 한 파장 2πδ 길이를 화살표로 표시. -->

#### 예제 7 — 구리의 표피 깊이와 바닷물 속의 전파

(1) 구리($\sigma = 5.96\times10^7\ \mathrm{S/m}$, $\mu = \mu_0$)의 표피 깊이를 60 Hz, 1.0 MHz, 10 GHz 에서 구하시오. (2) 바닷물($\sigma \approx 4\ \mathrm{S/m}$, $\varepsilon_\mathrm{r} \approx 81$)에서 10 kHz 와 76 Hz 전파의 표피 깊이를 구하고, 잠수함 교신에 극저주파를 쓰는 까닭을 설명하시오.

**풀이**
(1) $\delta = \sqrt{2/(\mu_0\sigma\omega)}$: 60 Hz 에서 $\sqrt{2/[(4\pi\times10^{-7})(5.96\times10^7)(2\pi\times60)]} = 8.4\ \mathrm{mm}$, 1.0 MHz 에서 $65\ \mu\mathrm{m}$, 10 GHz 에서 $0.65\ \mu\mathrm{m}$.
(2) 먼저 좋은 도체 조건을 확인한다. 10 kHz 에서 $\sigma/\varepsilon\omega = 4/[(81\times8.854\times10^{-12})(2\pi\times10^4)] = 8.9\times10^4 \gg 1$. $\delta = \sqrt{2/[(4\pi\times10^{-7})(4)(2\pi\times10^4)]} = 2.5\ \mathrm{m}$, 76 Hz 에서 $29\ \mathrm{m}$.

**의미** $\delta \propto 1/\sqrt{f}$ 이다. 송전선 굵기(수 cm)가 60 Hz 의 표피 깊이와 비교되는 크기여서 굵은 송전선은 속이 빈 관이나 여러 가닥으로 만든다. 마이크로파 회로는 1 μm 남짓한 은·금 도금만으로 충분하다. 바닷물 속에서 신호는 표피 깊이 몇 개를 지나면 사라지므로, 깊이 수십 m 의 잠수함에 닿으려면 표피 깊이가 수십 m 인 수십~수백 Hz 대역(극저주파)이 필요하다. 그 대가로 파장이 수천 km 인 거대한 안테나와 아주 느린 전송 속도를 감수한다.

#### 금속 표면의 반사

④의 수직 입사 결과는 $n_2$ 를 복소 굴절률 $\tilde{n} = c\tilde{k}/\omega$ 로 바꾸어도 그대로 성립한다. 좋은 도체는 $\tilde{n} \approx (1 + i)\sqrt{\sigma/2\varepsilon_0\omega}$ 로 크기가 매우 크다. $a = \sqrt{\sigma/2\varepsilon_0\omega} \gg 1$ 이라 하면

$$
\begin{aligned}
R &= \left\lvert\frac{1 - \tilde{n}}{1 + \tilde{n}}\right\rvert^2 = \frac{(1 - a)^2 + a^2}{(1 + a)^2 + a^2} \\
&\approx 1 - \frac{2}{a} = 1 - 2\sqrt{\frac{2\varepsilon_0\omega}{\sigma}}
\end{aligned}
$$

이다(**하겐–루벤스 관계**). 흡수되는 비율 $1 - R$ 이 진동수의 제곱근에 비례해 작다. 금속이 빛나는 까닭이다. 이 식은 직류 전도도 $\sigma$ 로 쓴 옴 법칙이 성립하는 진동수, 곧 전자의 충돌 시간 $\tau$ 에 대해 $\omega\tau \ll 1$ 인 마이크로파·먼 적외선에서 쓸 수 있다(구리는 $\tau \approx 2.5\times10^{-14}\ \mathrm{s}$ 이므로 대략 1 THz 아래). 주기가 충돌 시간과 비슷하거나 더 짧은 중적외선 이상에서는 이 식이 흡수를 지나치게 크게 어림한다. 가시광선에서 금속의 반사는 ⑨의 플라스마 모형으로 다룬다.

#### 예제 8 — 구리 거울의 마이크로파 흡수

10 GHz 마이크로파가 구리 표면에 수직으로 비칠 때 흡수되는 비율을 구하시오. 1.0 kW 를 반사하는 구리 도파관 끝판은 몇 W 를 흡수하는가?

**풀이** $1 - R = 2\sqrt{2(8.854\times10^{-12})(2\pi\times10^{10})/(5.96\times10^7)} = 2\sqrt{1.87\times10^{-8}} = 2.7\times10^{-4}$. 흡수 일률은 $1000\times2.7\times10^{-4} = 0.27\ \mathrm{W}$.

**점검** $a = 1/\sqrt{1.87\times10^{-8}} = 7.3\times10^3 \gg 1$ 이므로 근사가 정당하다. 흡수된 에너지는 표피 깊이(0.65 μm) 안의 표면 전류가 옴 가열로 바꾼 것이다. 이 작은 손실이 공동 공진기(⑪)의 Q 인자를 정한다.

#### ✔ 바로 확인

1. 진동수가 4배가 되면 같은 도체의 표피 깊이는 몇 배가 되는가?
2. (O/X) 좋은 도체 속에서 $\mathbf{E}$ 와 $\mathbf{B}$ 는 같은 위상으로 진동한다.
3. 빈칸: 좋은 도체의 조건은 전도 전류가 (    ) 전류보다 훨씬 큰 것, 곧 $\sigma \gg \varepsilon\omega$ 이다.

<details>
<summary>정답</summary>

1. $1/2$ 배 — $\delta \propto 1/\sqrt{\omega}$.
2. X — $\mathbf{B}$ 가 $45^\circ$ 늦다.
3. 변위

</details>

### ⑧ 분산 — 로런츠 진동자 모형

④에서 물의 굴절률이 $\sqrt{\varepsilon_\mathrm{r}}$ 와 크게 다른 것을 보았고, 일반물리학에서는 유리의 굴절률이 파장에 따라 조금씩 다른 **분산**을 배웠다. 굴절률이 왜 진동수에 따라 변하는지를 가장 단순한 고전 모형으로 이해해 보자.

#### 용수철에 매달린 전자

원자·분자 속의 전자는 평형 위치에 묶여 있다. 작은 변위 $x$ 에 대해 되돌림 힘은 조화 진동자의 힘 $-m\omega_0^2x$ 로 근사할 수 있고, 복사와 충돌에 의한 에너지 손실은 감쇠력 $-m\Gamma\dot{x}$ 로 나타낸다($\Gamma$ 는 고전역학 과목의 에너지 감쇠율 $\Gamma = b/m$ 과 같은 기호이며, ⑩의 도파관에서 쓰는 $\gamma$ 와 다르다). 빛의 전기장 $\tilde{E}e^{-i\omega t}$ 가 구동력이다(원자 크기는 파장보다 훨씬 작아 원자 위치에서 장이 균일하다고 본다).

$$
m\ddot{x} + m\Gamma\dot{x} + m\omega_0^2x = q\tilde{E}e^{-i\omega t}
$$

고전역학의 강제 진동(수학 도구 4 '상수 계수 2계 선형')과 같은 식이다. 정상 상태 해 $x = \tilde{x}e^{-i\omega t}$ 를 넣으면

$$
\tilde{x} = \frac{q/m}{\omega_0^2 - \omega^2 - i\Gamma\omega}\tilde{E}
$$

이다. 단위 부피에 이런 전자가 $N$ 개 있으면 편극은 $\tilde{P} = Nq\tilde{x}$ 이다. 실제 분자에는 고유 진동수 $\omega_j$ 가 여럿이고, 각각 얼마나 강하게 빛과 결합하는지를 **진동자 세기** $f_j$ 로 나타낸다(양자역학에서 전이 쌍극자로 계산되는 양이다). $\tilde{P} = \varepsilon_0\tilde{\chi}\tilde{E}$ 에서 **복소 유전율**을 얻는다.

$$
\tilde{\varepsilon}_\mathrm{r}(\omega) = 1 + \frac{Nq^2}{m\varepsilon_0}\sum_j\frac{f_j}{\omega_j^2 - \omega^2 - i\Gamma_j\omega}
$$

이것이 **로런츠 진동자 모형**이다. 시간 인자 $e^{-i\omega t}$ 약속에서 분모의 $-i\Gamma_j\omega$ 때문에 $\mathrm{Im}\,\tilde{\varepsilon}_\mathrm{r} > 0$ 이 되어, ⑦의 도체($\mathrm{Im}\,\tilde{k}^2 > 0$)와 같이 흡수가 허수부의 양의 값으로 나타난다. 기체처럼 묽어서 $\lvert\tilde{\chi}\rvert \ll 1$ 이면 $\tilde{n} = n + i\kappa = \sqrt{\tilde{\varepsilon}_\mathrm{r}} \approx 1 + \tilde{\chi}/2$ 이고(여기서 $\kappa$ 는 복소 굴절률의 허수부로 차원이 없다. ⑥·⑦·⑨의 파수 허수부 $\kappa$ 와는 $\kappa_{\text{파수}} = \omega\kappa/c$ 의 관계이다), 실수부와 허수부를 나누면

$$
\begin{aligned}
n - 1 &\approx \frac{Nq^2}{2m\varepsilon_0}\sum_j f_j\frac{\omega_j^2 - \omega^2}{(\omega_j^2 - \omega^2)^2 + \Gamma_j^2\omega^2} \\
\alpha = \frac{2\omega\kappa}{c} &\approx \frac{Nq^2\omega^2}{m\varepsilon_0c}\sum_j f_j\frac{\Gamma_j}{(\omega_j^2 - \omega^2)^2 + \Gamma_j^2\omega^2}
\end{aligned}
$$

이다. 밀도가 큰 고체·액체에서는 분자가 느끼는 국소 장이 평균 장과 달라 클라우지우스–모소티 관계(전자기학 3)로 보정한다.

#### 정상 분산과 이상 분산

| 진동수 영역 | $n$ 의 행동 | 흡수 |
|---|---|---|
| $\omega \ll \omega_j$ | $n > 1$, $\omega$ 가 커질수록 $n$ 증가(**정상 분산**) | 거의 없음(투명) |
| $\omega \approx \omega_j$ (폭 $\sim\Gamma_j$) | $\omega$ 가 커질수록 $n$ 감소(**이상 분산**) | 최대(흡수선) |
| $\omega \gg \omega_j$ | $n < 1$ 로 내려갔다가 1 로 접근 | 거의 없음 |

유리는 고유 진동수가 자외선(전자 들뜸)과 적외선(격자 진동)에 있고 가시광선은 그 사이의 투명한 창이다. 그래서 가시광선에서 파장이 짧을수록(자외선 공명에 가까울수록) 굴절률이 커지는 정상 분산을 보인다. 공명에서 멀리 떨어진 곳에서 감쇠를 무시하면 $n^2 - 1 \approx \sum_j B_j\lambda^2/(\lambda^2 - \lambda_j^2)$ 꼴(**셀마이어 식**)이 되고, 더 전개하면 코시 식 $n \approx A + B/\lambda^2$ 가 나온다. 이상 분산은 흡수가 큰 곳에서만 나타나므로 투명한 물질에서는 보기 어렵다. 이상 분산과 흡수가 언제나 짝을 이루는 것은 우연이 아니다(STEP 5 의 크라머스–크로니히 관계).

<!-- 그림 요청: 로런츠 진동자 하나의 분산과 흡수. 가로축 ω/ω0 0.8~1.2, 매개변수 Γ=0.02ω0, 묽은 기체 근사. 실선: n−1 ∝ (ω0²−ω²)/((ω0²−ω²)²+Γ²ω²) (공명 바로 아래에서 양의 봉우리, 위에서 음의 골, ω=ω0 에서 0), 점선: κ ∝ Γω/((ω0²−ω²)²+Γ²ω²) (ω0 에서 봉우리, 반치폭 Γ 표시). 이상 분산 구간(대략 ω0−Γ/2 ~ ω0+Γ/2)을 옅은 색 띠로 칠하고 '이상 분산', 양쪽 바깥을 '정상 분산'으로 표시. 세로축은 κ 봉우리를 1로 정규화. -->

#### 위상 속도와 군속도

파면이 움직이는 속력은 **위상 속도** $v_p = \omega/k = c/n$ 이고, 파동 묶음(펄스)의 포락선과 에너지가 움직이는 속력은 **군속도** $v_g = d\omega/dk$ 이다(일반물리학 「파동과 소리」, 수학 도구 6). $k = n(\omega)\omega/c$ 를 미분하면

$$
v_g = \frac{c}{n + \omega\,dn/d\omega} = \frac{c}{n_g}, \qquad n_g = n - \lambda_0\frac{dn}{d\lambda_0}
$$

이다($\lambda_0$ 는 진공 파장, $n_g$ 를 **군굴절률**이라 한다). 정상 분산에서는 $dn/d\lambda_0 < 0$ 이므로 $n_g > n$, 곧 펄스가 파면보다 느리다. 이상 분산 영역에서는 $n_g$ 가 1 보다 작거나 음수가 되어 '군속도가 $c$ 를 넘는' 계산 결과가 나오지만, 이 영역에서는 펄스가 심하게 흡수되고 모양이 바뀌어 포락선의 봉우리가 신호의 도착을 나타내지 않는다. 정보가 전달되는 속력(신호 속도)은 결코 $c$ 를 넘지 않는다.

#### 예제 9 — 공기의 굴절률로 공명 진동수 어림하기

0 ℃, 1 atm 공기의 분자 수 밀도는 $N = 2.687\times10^{25}\ \mathrm{m^{-3}}$, 가시광선에서 $n - 1 = 2.9\times10^{-4}$ 이다. 분자 하나에 $f = 1$ 인 전자 진동자가 하나 있고 가시광선 진동수가 공명보다 훨씬 낮다고 가정하여 $\hbar\omega_0$ 와 공명 파장을 어림하시오.

**풀이** $\omega \ll \omega_0$, 감쇠 무시이면 $n - 1 \approx Nq^2/(2m\varepsilon_0\omega_0^2)$ 이다.

$$
\begin{aligned}
\frac{Ne^2}{m_e\varepsilon_0} &= \frac{(2.687\times10^{25})(1.602\times10^{-19})^2}{(9.109\times10^{-31})(8.854\times10^{-12})} \\
&= 8.55\times10^{28}\ \mathrm{s^{-2}}
\end{aligned}
$$

$\omega_0 = \sqrt{8.55\times10^{28}/(2\times2.9\times10^{-4})} = 1.21\times10^{16}\ \mathrm{rad/s}$, $\hbar\omega_0 = 8.0\ \mathrm{eV}$, $\lambda_0 = 2\pi c/\omega_0 = 155\ \mathrm{nm}$.

**의미** 공명이 진공 자외선에 있다는 결론은 산소·질소가 약 200 nm 보다 짧은 자외선을 강하게 흡수한다는 사실과 맞는다(그래서 그 영역의 분광은 진공 속에서 한다). 실제로는 진동자 세기가 여러 전이에 나뉘어 있으므로 이 값은 크기 어림이다. 고전 모형 하나와 굴절률 하나로 원자의 전자 결합 에너지가 수 eV 임을 알아낸 셈이다.

#### 예제 10 — 크라운 유리 모형의 분산과 군속도

자외선 공명 하나만 있는 유리를 셀마이어 꼴 $n^2 = 1 + B\lambda_0^2/(\lambda_0^2 - \lambda_1^2)$ 로 모형화하자($\lambda_1 = 100\ \mathrm{nm}$, $B = 1.273$, 이 값은 $n(589\ \mathrm{nm}) = 1.520$ 이 되도록 고른 것이다). (1) 400 nm 와 700 nm 의 굴절률, (2) 589 nm 의 군굴절률과 군속도, (3) 이 유리 1.00 m 를 지나는 589 nm 펄스의 지연 시간을 위상 속도로 잘못 계산한 값과 비교하시오.

**풀이**
(1) 400 nm: $n^2 = 1 + 1.273\times\dfrac{0.160}{0.160 - 0.010} = 2.358$, $n = 1.535$. 700 nm: $n = 1.516$.
(2) $\dfrac{dn}{d\lambda_0} = -\dfrac{B\lambda_1^2\lambda_0}{n(\lambda_0^2 - \lambda_1^2)^2} = -0.0434\ \mu\mathrm{m^{-1}}$ (589 nm 에서). $n_g = 1.520 + 0.589\times0.0434 = 1.546$, $v_g = c/1.546 = 0.647c = 1.94\times10^8\ \mathrm{m/s}$.
(3) 군 지연 $1.00/(c/1.546) = 5.16\ \mathrm{ns}$, 위상 속도로 계산하면 $1.520/c = 5.07\ \mathrm{ns}$. 약 0.09 ns 차이가 난다.

**점검** $n(400) > n(589) > n(700)$ 의 정상 분산 ✓. 아베 수 $(n_d - 1)/(n_F - n_C)$ 를 같은 모형으로 계산하면 약 61 로, 실제 크라운 유리(약 60~65)와 비슷하다. 광섬유 통신에서는 이 군속도의 파장 의존(색분산)이 펄스를 퍼뜨려 전송 속도를 제한한다(「광학 6」).

#### ✔ 바로 확인

1. (O/X) 투명한 영역에서 대부분의 유리는 진동수가 클수록 굴절률이 크다.
2. 로런츠 모형에서 흡수가 최대인 진동수는?
3. 정상 분산 매질에서 군속도와 위상 속도 중 어느 것이 더 큰가?

<details>
<summary>정답</summary>

1. O — 정상 분산. 자외선 공명보다 낮은 진동수 쪽에 있기 때문이다.
2. $\omega \approx \omega_0$ (고유 진동수, 폭 $\Gamma$)
3. 위상 속도 — $n_g = n + \omega\,dn/d\omega > n$.

</details>

### ⑨ 플라스마 진동수 — 전리층과 금속의 투명

#### 묶이지 않은 전자

전리층의 기체나 금속의 전도 전자처럼 전자가 원자에 묶여 있지 않으면 되돌림 힘이 없다. 로런츠 모형에서 $\omega_0 = 0$ 으로 놓은 것이 **드루데 모형**(「고체물리학 4」에서 자세히 다룬다)이며, 충돌을 무시하면($\Gamma \ll \omega$)

$$
\varepsilon_\mathrm{r}(\omega) = 1 - \frac{\omega_p^2}{\omega^2}, \qquad \omega_p = \sqrt{\frac{Ne^2}{m_e\varepsilon_0}}
$$

이다. $\omega_p$ 를 **플라스마 진동수(plasma frequency)** 라 한다. 전자 기체 전체를 이온 배경에 대해 조금 밀었을 때 생기는 집단 진동의 진동수이기도 하다. 수치로는 $f_p = \omega_p/2\pi \approx 8.98\sqrt{N\ [\mathrm{m^{-3}}]}\ \mathrm{Hz}$ 이다.

#### 분산 관계와 반사

$k^2 = \varepsilon_\mathrm{r}\omega^2/c^2$ 에서

$$
\omega^2 = \omega_p^2 + c^2k^2
$$

이다. 이 분산 관계는 두 영역으로 나뉜다.

| 영역 | $k$ | 결과 |
|---|---|---|
| $\omega > \omega_p$ | 실수 | 전파한다. $n = \sqrt{1 - \omega_p^2/\omega^2} < 1$ |
| $\omega < \omega_p$ | 순허수, $\kappa = \sqrt{\omega_p^2 - \omega^2}/c$ | 에바네센트, 입사파는 전부 반사된다 |

$\omega < \omega_p$ 에서 $\tilde{n}$ 이 순허수이면 ④의 $r = (1 - \tilde{n})/(1 + \tilde{n})$ 의 크기가 정확히 1 이다. $\omega > \omega_p$ 에서는 $n < 1$ 이어서 위상 속도 $v_p = c/n > c$ 이지만 군속도는

$$
v_g = \frac{d\omega}{dk} = \frac{c^2k}{\omega} = c\sqrt{1 - \frac{\omega_p^2}{\omega^2}} < c, \qquad v_pv_g = c^2
$$

로 언제나 $c$ 보다 작다. 이 분산 관계는 ⑩의 도파관에서 똑같은 꼴로 다시 나타난다.

<!-- 그림 요청: 플라스마의 분산 관계. 가로축 ck/ωp 0~3, 세로축 ω/ωp 0~3. 곡선 ω=√(ωp²+c²k²)(실선, k=0 에서 ω=ωp), 빛의 선 ω=ck(점선, 원점 통과), 곡선이 큰 k 에서 빛의 선에 점근. ω<ωp 영역(0~1)을 옅게 칠하고 '전파 불가(반사)'. 한 점 ω=2ωp 에서 원점으로 그은 선의 기울기 = 위상 속도(>c), 곡선의 접선 기울기 = 군속도(<c) 를 화살표로 표시하고 v_p=1.155c, v_g=0.866c 를 적는다. -->

#### 예제 11 — 전리층과 나트륨 금속

(1) 전리층 F 층의 최대 전자 밀도가 $1.0\times10^{12}\ \mathrm{m^{-3}}$ 일 때 수직으로 쏜 전파가 반사되는 최대 진동수를 구하시오. (2) 나트륨 금속은 원자 하나당 전도 전자 1 개, $N = 2.65\times10^{28}\ \mathrm{m^{-3}}$ 이다. $\hbar\omega_p$ 와, 나트륨이 투명해지기 시작하는 파장을 구하시오.

**풀이**
(1) $f_p = 8.98\sqrt{1.0\times10^{12}} = 9.0\times10^6\ \mathrm{Hz} = 9.0\ \mathrm{MHz}$.
(2) $\omega_p = \sqrt{(2.65\times10^{28})(1.602\times10^{-19})^2/[(9.109\times10^{-31})(8.854\times10^{-12})]} = 9.18\times10^{15}\ \mathrm{rad/s}$, $\hbar\omega_p = 6.0\ \mathrm{eV}$, $\lambda_p = 2\pi c/\omega_p = 205\ \mathrm{nm}$.

**의미** (1) 9 MHz 아래의 단파는 전리층에서 반사되어 지평선 너머로 가고, 100 MHz 의 FM 방송과 GHz 의 위성 신호는 뚫고 나간다. (2) 가시광선($\omega < \omega_p$)은 반사되어 나트륨이 금속 광택을 띠고, 약 205 nm 보다 짧은 자외선에는 투명해진다. 실측(약 210 nm)과 잘 맞는 이 결과는 자유 전자 모형의 초기 성공 사례이다. 구리·금이 색을 띠는 것은 가시광선 영역에 d 전자의 띠 사이 흡수가 겹치기 때문이다.

#### ✔ 바로 확인

1. 전자 밀도가 4배가 되면 플라스마 진동수는 몇 배가 되는가?
2. (O/X) $\omega > \omega_p$ 인 플라스마 속에서 신호는 $c$ 보다 빠르게 전달된다.
3. $\omega = 2\omega_p$ 일 때 플라스마의 굴절률은?

<details>
<summary>정답</summary>

1. 2배 — $\omega_p \propto \sqrt{N}$.
2. X — 위상 속도만 $c$ 를 넘는다. 군속도 $c\sqrt{1 - \omega_p^2/\omega^2} < c$.
3. $\sqrt{1 - 1/4} = 0.866$

</details>

### ⑩ 도파관 — TE·TM 모드와 차단 진동수

속이 빈 금속관으로 마이크로파를 보내는 것이 **도파관(waveguide)** 이다. 벽을 완전 도체로 보면 벽에서 $\mathbf{E}$ 의 접선 성분과 $\mathbf{B}$ 의 법선 성분이 0 이다(⑦의 표피 깊이가 0 인 극한). 단면이 $0 \le x \le a$, $0 \le y \le b$ ($a \ge b$)인 직사각 도파관 속 진공에서 $z$ 방향으로 진행하는 파동을 찾는다.

#### 세로 성분이 모든 것을 정한다

$\tilde{\mathbf{E}} = \tilde{\mathbf{E}}_0(x, y)e^{i(kz - \omega t)}$, $\tilde{\mathbf{B}} = \tilde{\mathbf{B}}_0(x, y)e^{i(kz - \omega t)}$ 로 놓으면 각 성분은 파동 방정식에서 2차원 헬름홀츠 방정식을 따른다.

$$
\left(\frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \gamma^2\right)E_z = 0, \qquad \gamma^2 \equiv \frac{\omega^2}{c^2} - k^2
$$

($B_z$ 도 같다). 또 두 회전 방정식의 가로 성분을 정리하면 가로 성분이 세로 성분 $E_z$, $B_z$ 의 기울기로 모두 표현된다. 예를 들어 $E_z = 0$ 인 경우에는

$$
\begin{aligned}
\tilde{\mathbf{E}}_\perp &= \frac{i\omega}{\gamma^2}\nabla_\perp B_z\times\hat{\mathbf{z}} \\
\tilde{\mathbf{B}}_\perp &= \frac{ik}{\gamma^2}\nabla_\perp B_z
\end{aligned}
$$

이다. 그래서 모드는 $E_z = 0$ 인 **TE 모드**(가로 전기)와 $B_z = 0$ 인 **TM 모드**(가로 자기)로 나뉜다. 위 식에서 벽에 접하는 $\mathbf{E}$ 가 0 이라는 조건은 TE 모드에서 '벽에 수직한 방향의 $B_z$ 기울기가 0'이 된다. 한편 $E_z = B_z = 0$ 인 **TEM 모드**는 속 빈 도파관에 존재하지 않는다. 그런 장은 단면 안에서 발산과 회전이 모두 0 이어서 2차원 정전기장과 같은데, 경계 전체가 한 덩어리 도체(등전위)이면 라플라스 방정식의 유일성(전자기학 2)에 따라 단면 안의 장이 0 이기 때문이다.

#### TE 모드의 풀이

변수 분리(수학 도구 8 '변수 분리법')로 $B_z = X(x)Y(y)$ 라 하면 $X'' = -k_x^2X$, $Y'' = -k_y^2Y$, $k_x^2 + k_y^2 = \gamma^2$ 이다. 벽 $x = 0, a$ 에서 $\partial B_z/\partial x = 0$, $y = 0, b$ 에서 $\partial B_z/\partial y = 0$ 이므로 코사인 해가 남는다.

$$
B_z = B_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}, \qquad \gamma^2 = \pi^2\left(\frac{m^2}{a^2} + \frac{n^2}{b^2}\right)
$$

$m$, $n$ 은 0 또는 양의 정수이되 둘 다 0 일 수는 없다(그러면 $\gamma = 0$ 이고 가로 장이 정의되지 않는다). 이 모드를 $\mathrm{TE}_{mn}$ 이라 한다. TM 모드는 $E_z$ 가 벽에서 0 이어야 하므로 $E_z = E_0\sin(m\pi x/a)\sin(n\pi y/b)$ 이고 $m, n \ge 1$ 이다.

#### 차단 진동수와 분산 관계

$\gamma^2 = \omega^2/c^2 - k^2$ 에서 $k = \sqrt{\omega^2 - \omega_{mn}^2}/c$ 이고

$$
\omega_{mn} = c\pi\sqrt{\frac{m^2}{a^2} + \frac{n^2}{b^2}}
$$

이다. $\omega < \omega_{mn}$ 이면 $k$ 가 순허수가 되어 그 모드는 진행하지 못하고 지수적으로 감쇠한다. $\omega_{mn}$ 이 그 모드의 **차단 진동수(cutoff frequency)** 이다. $a > b$ 이면 가장 낮은 차단 진동수는 $\mathrm{TE}_{10}$ 의 $\omega_{10} = c\pi/a$, 곧 $f_{10} = c/2a$ 이다. 넓은 변의 길이가 진공 파장의 절반보다 커야 파동이 들어간다. 분산 관계 $\omega^2 = \omega_{mn}^2 + c^2k^2$ 는 ⑨의 플라스마와 같은 꼴이므로

$$
\begin{aligned}
v_g &= c\sqrt{1 - \omega_{mn}^2/\omega^2}, \qquad v_p = \frac{c}{\sqrt{1 - \omega_{mn}^2/\omega^2}} \\
\lambda_g &= \frac{2\pi}{k} = \frac{\lambda_0}{\sqrt{1 - \omega_{mn}^2/\omega^2}}
\end{aligned}
$$

이다($\lambda_g$ 는 관내 파장). 직관적으로, $\mathrm{TE}_{10}$ 모드는 두 평면파가 좁은 벽 사이를 비스듬히 지그재그로 반사하며 나아가는 것과 같다. 진동수가 차단에 가까울수록 지그재그 각이 가팔라져 $z$ 방향의 실제 전진(군속도)이 느려진다.

#### $\mathrm{TE}_{10}$ 모드의 장

$m = 1$, $n = 0$ 이면 $B_z = B_0\cos(\pi x/a)$ 이고, 패러데이 법칙의 $z$ 성분 $\partial E_y/\partial x = i\omega B_z$ 와 $x$ 성분 $-ikE_y = i\omega B_x$ 에서

$$
\begin{aligned}
E_y &= \frac{i\omega a}{\pi}B_0\sin\frac{\pi x}{a}, \qquad B_z = B_0\cos\frac{\pi x}{a} \\
B_x &= -\frac{ika}{\pi}B_0\sin\frac{\pi x}{a}
\end{aligned}
$$

이다(모두 $e^{i(kz - \omega t)}$ 를 곱한다. 네 맥스웰 방정식을 모두 만족함을 sympy 로 확인할 수 있다). 전기장은 넓은 벽에 수직($y$ 방향)이고 가운데에서 가장 세며 좁은 벽에서 0 이다.

<!-- 그림 요청: 직사각 도파관과 TE10 모드. (가) 비스듬한 3D 투시로 그린 도파관(넓은 변 a 가 x, 좁은 변 b 가 y, 진행 방향 z), 단면에 E 화살표(y 방향, 길이 ∝ sin(πx/a), 가운데 가장 김, 좁은 벽에서 0). (나) 위에서 본 xz 평면: B 장선이 z 방향으로 반 관내 파장 λg/2 마다 방향이 바뀌는 닫힌 고리, E 의 세기(⊙·⊗ 기호의 크기)가 같은 마루에서 최대. a, b, λg 를 이름표로. -->

<!-- 그림 요청: 직사각 도파관(a=22.86 mm, b=10.16 mm)의 분산 곡선. 가로축 k 0~600 rad/m, 세로축 f 0~20 GHz. 곡선 f=√(fc²+(ck/2π)²) 를 TE10(fc=6.56 GHz), TE20(13.11 GHz), TE01(14.75 GHz), TE11·TM11(16.15 GHz) 에 대해 그리고, 빛의 선 f=ck/2π 를 점선으로. 6.56~13.11 GHz 구간을 '단일 모드 대역'으로 칠하고, f=10 GHz 에서 TE10 곡선 위의 점(k=158 rad/m)을 표시. -->

<!-- 시뮬레이션 요청: 직사각 도파관 모드 탐색기. 조작 변수: 단면 크기 a·b(5~50 mm), 진동수 f(1~30 GHz), 모드 지수 m·n(0~3), TE/TM 선택. 보여 줄 것: ① 단면의 가로 전기장 화살표와 세기 색 지도(시간에 따라 진동) ② 위에서 본 진행 방향 단면의 장 무늬가 관내 파장 λg 로 흘러가는 애니메이션 ③ 판독값: 차단 진동수 fc, 진행/감쇠 여부, λg, v_p/c, v_g/c, 차단 아래에서는 감쇠 길이 1/|k| ④ 분산 곡선 위의 현재 점. 진동수를 차단 아래로 내리면 장이 지수적으로 사라지는 것을 보이게 한다. -->

#### 예제 12 — X 대역 도파관

표준 X 대역 도파관의 안쪽 치수는 $a = 22.86\ \mathrm{mm}$, $b = 10.16\ \mathrm{mm}$ 이다. (1) 낮은 쪽부터 차단 진동수 세 개를 구하고 단일 모드 대역을 쓰시오. (2) 10.0 GHz 신호의 관내 파장, 위상 속도, 군속도를 구하시오. (3) 이 도파관 5.0 m 를 지나는 신호의 지연 시간은?

**풀이**
(1) $f_{mn} = \frac{c}{2}\sqrt{(m/a)^2 + (n/b)^2}$: $f_{10} = 2.998\times10^8/(2\times0.02286) = 6.56\ \mathrm{GHz}$, $f_{20} = 13.11\ \mathrm{GHz}$, $f_{01} = 2.998\times10^8/(2\times0.01016) = 14.75\ \mathrm{GHz}$. 6.56~13.11 GHz 에서 $\mathrm{TE}_{10}$ 만 진행한다.
(2) $\sqrt{1 - (6.557/10.0)^2} = 0.755$. $\lambda_0 = 3.00\ \mathrm{cm}$ 이므로 $\lambda_g = 3.00/0.755 = 3.97\ \mathrm{cm}$, $v_p = c/0.755 = 1.32c$, $v_g = 0.755c$.
(3) $t = 5.0/(0.755\times2.998\times10^8) = 22\ \mathrm{ns}$.

**점검** $v_pv_g = c^2$ ✓. 실제 X 대역 도파관은 8.2~12.4 GHz 에서 쓴다. 차단 근처는 군속도가 작고 벽 손실이 커지며, $\mathrm{TE}_{20}$ 차단 근처는 둘째 모드가 섞이기 때문에 양쪽에 여유를 둔다.

#### ✔ 바로 확인

1. (O/X) 직사각 도파관에도 TEM 모드가 있다.
2. 넓은 변이 5.0 cm 인 도파관의 $\mathrm{TE}_{10}$ 차단 진동수는?
3. 진동수를 차단 진동수에 가깝게 낮추면 군속도와 관내 파장은 각각 어떻게 되는가?

<details>
<summary>정답</summary>

1. X — 경계가 하나의 도체이면 가로 장이 0 이 된다.
2. $c/2a = 3.0\ \mathrm{GHz}$
3. 군속도는 0 으로, 관내 파장은 무한대로 간다.

</details>

### ⑪ 공동 공진기와 동축선

#### 공동 공진기 — 도파관의 양 끝을 막으면

직사각 도파관을 $z = 0$ 과 $z = d$ 에서 도체 판으로 막으면 $+z$ 와 $-z$ 로 진행하는 파동이 겹쳐 정상파가 되고, 끝판에서 접선 전기장이 0 이어야 하므로 $k = l\pi/d$ 로 양자화된다. 분산 관계 $\omega^2 = \omega_{mn}^2 + c^2k^2$ 에 넣으면 **공진 진동수**를 얻는다.

$$
\omega_{mnl} = c\pi\sqrt{\frac{m^2}{a^2} + \frac{n^2}{b^2} + \frac{l^2}{d^2}}
$$

허용되는 지수 조합은 TE·TM 의 조건을 따른다(예: $\mathrm{TE}_{101}$ 은 $m = 1$, $n = 0$, $l = 1$). 수학 도구 8 의 '3차원 상자 속 파동'과 같은 고유값 문제이며, 양자역학의 3차원 상자 속 입자와 달리 '지수 두 개가 0 이 아니어야 한다'는 조건은 장이 벡터라서 생긴다. 벽의 저항 손실(⑦)이 있으면 공진은 유한한 폭을 갖는다. 저장 에너지와 한 주기당 손실 에너지의 비로 정의하는 Q 인자는 대략 '공동의 크기 ÷ 표피 깊이' 규모여서, 구리 공동은 $10^4$ 정도, 초전도 공동은 $10^{10}$ 이 넘는다.

#### 동축선 — 도체가 둘이면 TEM 이 산다

반지름 $a$ 인 속 도체와 안쪽 반지름 $b$ 인 겉 도체 사이를 유전율 $\varepsilon$, 투자율 $\mu$ 인 절연체로 채운 것이 **동축선(coaxial cable)** 이다. 도체가 두 개이므로 단면 안에 2차원 정전기장이 존재할 수 있고, TEM 모드가 가능하다. 길이당 전하 $\lambda$, 전류 $I$ 의 원통 대칭 장

$$
\begin{aligned}
\tilde{\mathbf{E}} &= \frac{\tilde{\lambda}}{2\pi\varepsilon s}\hat{\mathbf{s}}\,e^{i(kz - \omega t)} \\
\tilde{\mathbf{B}} &= \frac{\mu\tilde{I}}{2\pi s}\hat{\boldsymbol{\phi}}\,e^{i(kz - \omega t)}
\end{aligned}
$$

($s$ 는 축에서의 거리)이 맥스웰 방정식을 만족하려면 $k = \omega\sqrt{\mu\varepsilon}$ 이고 $\tilde{I} = \tilde{\lambda}/\sqrt{\mu\varepsilon}$ 이어야 한다. **차단 진동수가 없고**, 분산 없이 속력 $v = 1/\sqrt{\mu\varepsilon}$ 로 진행한다. 두 도체 사이 전압 $V = (\lambda/2\pi\varepsilon)\ln(b/a)$ 와 전류의 비가 **특성 임피던스**이다.

$$
\begin{aligned}
Z_c &= \frac{V}{I} = \frac{1}{2\pi}\sqrt{\frac{\mu}{\varepsilon}}\ln\frac{b}{a} = \sqrt{\frac{\mathcal{L}}{\mathcal{C}}} \\
v &= \frac{1}{\sqrt{\mathcal{L}\mathcal{C}}}
\end{aligned}
$$

여기서 $\mathcal{C} = 2\pi\varepsilon/\ln(b/a)$, $\mathcal{L} = (\mu/2\pi)\ln(b/a)$ 는 길이당 전기 용량과 인덕턴스(전자기학 1·6)이다. 장의 그림으로 본 결과가 회로 소자의 값으로 본 결과와 같다. 특성 임피던스가 같은 부하로 끝내야 반사가 생기지 않는다(④의 $r = (Z_2 - Z_1)/(Z_2 + Z_1)$ 과 같은 논리). 동축선도 진동수가 충분히 높으면(파장이 둘레 $\pi(a + b)$ 정도로 짧아지면) TE 모드가 생기므로 굵기에 따라 쓸 수 있는 상한이 있다.

<!-- 그림 요청: 동축선의 단면과 TEM 장. 속 도체(반지름 a, 진한 회색), 겉 도체(안쪽 반지름 b), 사이의 절연체(옅은 색, εr 표시). 전기장 E 는 속 도체에서 겉 도체로 향하는 방사 화살표 8개(길이 ∝ 1/s), 자기장 B 는 동심원 장선 3개(화살표 방향은 전류가 종이에서 나오는 방향일 때 반시계). 옆에 진행 방향 z 를 ⊙ 로, S=E×B 가 z 방향임을 적는다. -->

#### 예제 13 — 동축 케이블과 공동 공진기

(1) 폴리에틸렌($\varepsilon_\mathrm{r} = 2.25$)을 채운 동축 케이블의 속 도체 반지름이 0.45 mm, 겉 도체 안쪽 반지름이 1.47 mm 이다. 특성 임피던스, 신호 속력, 길이당 전기 용량, 10 m 를 지나는 지연 시간을 구하시오. (2) 예제 12 의 도파관을 길이 $d = 30.0\ \mathrm{mm}$ 로 잘라 양 끝을 막았다. $\mathrm{TE}_{101}$ 모드의 공진 진동수를 구하시오.

**풀이**
(1) $\sqrt{\mu_0/\varepsilon} = 376.7/1.50 = 251\ \Omega$, $\ln(1.47/0.45) = 1.184$ 이므로 $Z_c = 251\times1.184/2\pi = 47\ \Omega$. $v = c/1.50 = 2.00\times10^8\ \mathrm{m/s}$. $\mathcal{C} = 2\pi(2.25)(8.854\times10^{-12})/1.184 = 1.06\times10^{-10}\ \mathrm{F/m} = 106\ \mathrm{pF/m}$. 지연 $10/2.00\times10^8 = 50\ \mathrm{ns}$.
(2) $f_{101} = \frac{c}{2}\sqrt{1/a^2 + 1/d^2} = 1.499\times10^8\sqrt{(43.74)^2 + (33.33)^2} = 8.24\ \mathrm{GHz}$.

**점검** (1) 흔히 쓰는 '50 Ω 케이블'의 치수와 비슷하다. $\mathcal{L} = 237\ \mathrm{nH/m}$ 와 함께 $\sqrt{\mathcal{L}/\mathcal{C}} = 47\ \Omega$, $1/\sqrt{\mathcal{L}\mathcal{C}} = c/1.50$ ✓. (2) 공진 진동수는 $f_{10} = 6.56\ \mathrm{GHz}$ 보다 높다. 차단보다 낮은 진동수로는 공동 속에 정상파를 만들 수 없다.

#### ✔ 바로 확인

1. (O/X) 동축선의 TEM 모드에는 차단 진동수가 없다.
2. 동축선의 $b/a$ 를 키우면 특성 임피던스는 커지는가, 작아지는가?
3. 정육면체 공동(한 변 $L$)의 가장 낮은 공진 진동수는? (지수 두 개가 1, 하나가 0)

<details>
<summary>정답</summary>

1. O — 정전기장과 같은 가로 장이 두 도체 사이에 존재할 수 있기 때문이다.
2. 커진다 — $Z_c \propto \ln(b/a)$.
3. $f = \dfrac{c}{2}\sqrt{\dfrac{2}{L^2}} = \dfrac{c}{\sqrt{2}L}$

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 왜 틀렸나 | 바른 이해 |
|---|---|---|
| 위상 속도는 $c$ 를 넘을 수 없다 | 도파관·플라스마에서 $v_p = c/\sqrt{1 - \omega_c^2/\omega^2} > c$ 이다 | 파면의 속력은 정보를 나르지 않는다. 신호와 에너지는 군속도($v_pv_g = c^2$, $v_g < c$)로 간다 |
| 전반사에서는 둘째 매질에 장이 전혀 없다 | 경계 조건을 만족하려면 매질 2 에도 장이 있어야 한다 | 파장 정도 깊이의 에바네센트파가 있고, 가까이 댄 셋째 매질로 에너지가 건너간다(좌절된 전반사) |
| 투과율은 $\lvert t\rvert^2$ 이다 | 세기는 $n\lvert E\rvert^2$ 에 비례하고 빔 단면적이 경계에서 바뀐다 | $T = \dfrac{n_2\cos\theta_T}{n_1\cos\theta_I}\lvert t\rvert^2$, 그래야 $R + T = 1$ |
| 브루스터 각에서는 빛이 반사되지 않는다 | $r_p = 0$ 일 뿐 $r_s \ne 0$ 이다 | 반사광은 s 편광만 남아 완전히 편광된다(유리에서 $R_s = 0.15$) |
| 금속에서 빛은 표면에서 튕겨 나갈 뿐 안으로 들어가지 않는다 | 경계 조건상 장이 표피 깊이만큼 스며들어 표면 전류를 만든다 | 그 전류가 반사파를 만들고, 옴 손실이 $1 - R \approx 2\sqrt{2\varepsilon_0\omega/\sigma}$ 의 흡수가 된다 |
| 굴절률은 정전기 유전 상수의 제곱근이다 | 유전율은 진동수의 함수이다 | 물은 정전기 $\sqrt{80} \approx 9$ 이지만 가시광선에서는 분자 회전이 따라오지 못해 1.33 이다 |
| 굴절률은 언제나 1 보다 크다 | 공명보다 높은 진동수나 자유 전자 기체에서는 $\varepsilon_\mathrm{r} < 1$ 이다 | 전리층·금속(자외선), X선 영역의 물질은 $n < 1$ 이다. X선은 아주 비스듬한 각에서 전반사하므로 X선 거울은 스치는 입사로 쓴다 |
| 수직 입사에서 $r_p = -r_s$ 이므로 두 편광은 다르게 반사된다 | p 편광의 장 방향 약속이 다를 뿐이다 | 수직 입사에서는 s·p 의 구별이 없다. $R_s = R_p$ 이고 물리적 위상도 같다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 분산·도파 개념이 어떻게 더 일반적인 틀로 확장되는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 과목·분야 | 이어지는 내용 |
|---|---|
| 대학원 전자기학 | 그린 함수와 복사, 원통·구형 도파관과 베셀 함수, 유전체 도파로의 모드, 회절의 벡터 이론 |
| 광학·포토닉스 | 다층 막의 전달 행렬, 광결정의 띠 구조, 광섬유 모드, 비선형 광학 |
| 응집 물질 광학 | 유전 함수와 띠 사이 전이, 표면 플라스몬, 엑시톤–폴라리톤 |
| 플라스마 물리 | 자화 플라스마의 파동(휘슬러파, 사이클로트론 공명), 핵융합 플라스마 가열 |
| 마이크로파·안테나 공학 | 전송선 이론, 산란 행렬, 위상 배열 레이더 |

### 맛보기 ① 크라머스–크로니히 관계 — 인과율이 분산과 흡수를 묶는다

⑧에서 이상 분산과 흡수가 늘 같은 곳에 나타났다. 이것은 로런츠 모형만의 성질이 아니다. 매질의 응답은 원인(장)이 가해진 **뒤에만** 나타날 수 있다는 인과율 때문에, $\tilde{\chi}(\omega)$ 는 복소 진동수 평면의 위쪽 절반에서 해석 함수가 된다. 코시 적분 공식(수학 도구 10)을 적용하면

$$
n(\omega) - 1 = \frac{2}{\pi}\,\mathcal{P}\!\int_0^\infty\frac{\omega'\kappa(\omega')}{\omega'^2 - \omega^2}\,d\omega'
$$

($\mathcal{P}$ 는 코시 주요값)을 얻는다. 모든 진동수에서 흡수 스펙트럼을 재면 굴절률이 계산되고, 그 반대도 된다. 반도체·금속의 광학 상수는 실제로 반사 스펙트럼 하나로부터 이 관계를 써서 얻는다.

### 맛보기 ② 표면 플라스몬과 메타물질

금속($\varepsilon_\mathrm{r} < 0$)과 유전체($\varepsilon_\mathrm{r} > 0$)의 경계에는 양쪽으로 에바네센트하게 줄어들며 경계를 따라 진행하는 p 편광 표면파, **표면 플라스몬**이 존재한다. 그 파장은 같은 진동수의 빛보다 짧아 빛을 회절 한계보다 작은 영역에 가둘 수 있고, 경계에 분자가 붙으면 공명 각이 민감하게 바뀌어 바이오센서로 쓰인다. 더 나아가 파장보다 작은 금속 구조를 배열해 유효 $\varepsilon$ 와 $\mu$ 를 동시에 음수로 만들면 굴절률이 음수인 **메타물질**이 된다. 이 경우 스넬 법칙에서 굴절광이 법선의 같은 쪽으로 꺾인다.

### 학부 vs 대학원·연구

| 주제 | 학부(이 단원) | 대학원·연구 |
|---|---|---|
| 경계 문제 | 경계 하나, 평면파, 프레넬 식 | 다층 막(전달 행렬), 거친 표면, 이방성 결정 경계 |
| 물질 응답 | 로런츠·드루데 고전 모형 | 양자역학의 유전 함수, 국소 장, 공간 분산 |
| 도파 | 직사각 금속 도파관, 동축선 | 유전체 도파로·광섬유 모드, 광결정 도파로, 결합 모드 이론 |
| 분산 | 군속도, 플라스마 진동수 | 크라머스–크로니히 관계, 느린 빛·빠른 빛, 솔리톤 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 레이더·전자레인지·가속기 — 도파관과 공동

- **원리** 도파관의 차단 진동수와 단일 모드 대역(⑩), 공동 공진기의 공진 진동수와 Q 인자(⑪).
- **어디에 쓰이나** 레이더와 위성 지상국은 마그네트론·클라이스트론이 만든 수 kW~MW 의 마이크로파를 도파관으로 안테나까지 보낸다. 동축선보다 손실이 작고 큰 일률을 견디기 때문이다. 전자레인지는 2.45 GHz 마이크로파를 도파관으로 금속 상자(공동)에 넣는다. 입자 가속기는 초전도 니오븀 공동에 정상파를 세워, 전기장의 세로 성분($\mathrm{TM}$ 모드의 $E_z$)으로 입자를 민다.

### 사례 2. 단파 통신, 위성 항법, 펄서 — 플라스마 분산

- **원리** 전리층의 플라스마 진동수와 반사(⑨), 군속도의 진동수 의존.
- **어디에 쓰이나** 단파 방송과 아마추어 무선은 전리층 반사로 대륙을 건넌다. 위성 항법 신호(GHz)는 전리층을 통과하지만 군 지연이 $1/f^2$ 에 비례해 위치 오차를 만들므로, 두 진동수로 신호를 보내 이 지연을 계산해 지운다. 전파 천문학에서는 펄서의 펄스가 낮은 진동수일수록 늦게 도착하는 것으로 성간 전자의 총량(분산도)을 재어 펄서까지의 거리를 어림한다(문제 18).

### 사례 3. 전자파 차폐와 유도 가열 — 표피 깊이

- **원리** 도체 속 장의 지수 감쇠와 옴 손실(⑦).
- **어디에 쓰이나** 전자 기기의 금속 덮개와 MRI 실의 구리 차폐벽은 두께가 표피 깊이의 몇 배이면 충분하다. 인덕션 레인지와 금속 열처리용 유도 가열기는 반대로 수십 kHz 의 교류 자기장이 만든 맴돌이 전류를 표피 깊이 안에 모아 표면만 빠르게 가열한다. 진동수를 고르면 가열 깊이를 조절할 수 있다.

### 사례 4. 전반사 형광 현미경과 지문 센서 — 에바네센트파

- **원리** 전반사와 에바네센트파의 침투 깊이(⑥), 좌절된 전반사.
- **어디에 쓰이나** 전반사 형광 현미경은 유리–물 경계에서 전반사시킨 레이저의 에바네센트파로 경계에서 100 nm 남짓한 층의 형광 분자만 들뜨게 하여, 세포막 근처의 단일 분자 움직임을 배경 빛 없이 본다. 광학식 지문 센서는 프리즘 면에 닿은 지문의 융선이 전반사를 '좌절'시켜 어둡게 보이는 원리를 쓴다.

### 관련 진로

| 분야 | 하는 일 | 이 단원과의 연결 |
|---|---|---|
| 광학·포토닉스 연구원 | 광 코팅, 광섬유·광소자 설계 | 프레넬 식, 전반사, 분산 |
| RF·마이크로파 엔지니어 | 레이더·통신 안테나, 도파관·필터 설계 | 도파관 모드, 공진기, 동축선 임피던스 |
| 가속기·플라스마 물리학자 | 가속 공동 설계, 핵융합 플라스마 가열 | 공동의 Q 인자, 플라스마 분산 |
| 전파 천문학자·우주 기상 연구원 | 펄서 관측, 전리층 감시 | 플라스마 진동수, 군 지연 |
| 생물물리·영상 연구원 | 단일 분자 형광 영상 | 에바네센트파 |

---

## 🔬 탐구 활동

### 활동 A. (실험 + 계산 실습) 브루스터 각으로 아크릴의 굴절률 재기

**목표** p 편광 레이저의 반사율이 0 이 되는 각을 찾아 굴절률을 구하고, 프레넬 식 전체와 비교한다.

**준비물** 레이저 포인터 또는 He–Ne 레이저(1 mW 이하), 편광판, 회전대에 올린 두꺼운 아크릴 판(뒷면 반사를 피하려고 뒷면을 사포로 거칠게 한 것), 광검출기와 전압계, 각도기, python 이 있는 컴퓨터

**과정**
1. 편광판으로 레이저 빛을 입사면에 나란하게(p) 편광시키고, 반사광의 세기를 입사각 30~70° 에서 잰다. 입사광 세기로 나누어 $R_p$ 를 얻는다.
2. 편광판을 $90^\circ$ 돌려 같은 각에서 $R_s$ 를 잰다.
3. $R_p$ 가 가장 작은 각 $\theta_B$ 에서 $n = \tan\theta_B$ 를 구한다.
4. python 으로 $n$ 을 0.001 간격으로 바꾸어 가며 프레넬 식의 $R_p(\theta)$, $R_s(\theta)$ 와 측정값의 제곱 오차 합이 가장 작은 $n$ 을 찾는다.

**결과 기록** 아래는 이 실험을 흉내 낸 **모의 자료**이다.

| $\theta_I$ (°) | 30 | 40 | 50 | 54 | 56 | 58 | 62 | 70 |
|---|---|---|---|---|---|---|---|---|
| $R_p$ (%) | 2.50 | 1.38 | 0.29 | 0.02 | 0.01 | 0.05 | 0.49 | 4.26 |
| $R_s$ (%) | 5.4 | 7.4 | 10.9 | 13.0 | 14.6 | 15.7 | 19.1 | 29.5 |

**생각해 보기**
1. 모의 자료에서 $\theta_B \approx 56^\circ$ 이므로 $n \approx \tan 56^\circ = 1.48$ 이다. 최소 제곱 맞춤으로는 $n \approx 1.49$ 가 나온다. 브루스터 각 근처에서 $R_p$ 가 각에 둔감하다는 점이 $\theta_B$ 결정의 불확도에 어떤 영향을 주는가?
2. $R_s$ 자료만으로 맞춘 $n$ 과 비교하라. 어느 쪽이 각도 오차 $\pm 0.5^\circ$ 에 더 민감한가?
3. 아크릴 판의 뒷면을 거칠게 하지 않으면 어떤 일이 생기는가?

**안전 수칙** 레이저 빛(반사광 포함)을 눈으로 직접 보지 않는다. 반사광이 실험실 밖이나 사람 눈높이로 향하지 않도록 빔 높이를 낮게 하고 끝에 빔 막이를 둔다. 1 mW 를 넘는 레이저는 지도 교수의 허가와 보안경이 필요하다.

### 활동 B. (실험) 전자레인지의 정상파로 빛의 속력 재기

**목표** 공동 공진기(⑪) 속 정상파의 마디 간격을 재어 $c = 2df$ 로 빛의 속력을 구한다.

**준비물** 가정용 전자레인지(회전판을 빼고, 회전판 축에 내열 접시를 뒤집어 받쳐 고정), 얇게 펴 바른 치즈나 초콜릿을 올린 접시, 자, 전자레인지 뒷면의 명판(작동 진동수, 보통 2450 MHz)

**과정**
1. 회전판이 돌지 않게 한 상태에서 치즈 접시를 넣고 15~25초만 가열한다.
2. 가장 먼저 녹은 점들 사이의 거리를 잰다. 이웃한 녹은 점(정상파의 배) 사이 거리 $d$ 는 반파장이다.
3. $c = 2df$ 를 계산하고 여러 쌍의 평균과 표준 편차를 구한다.

| 쌍 | $d$ (cm) | $c = 2df$ (m/s) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

**생각해 보기**
1. $f = 2.45\ \mathrm{GHz}$ 이면 반파장은 6.1 cm 이다. 측정한 간격이 5~7 cm 사이에서 흩어지는 까닭을 '여러 공진 모드가 함께 들뜬다'는 관점에서 설명하라(공동의 크기를 재어 2.45 GHz 근처의 $\omega_{mnl}$ 을 몇 개 계산해 보자).
2. 회전판이 왜 필요한지 정상파로 설명하라.

**안전 수칙** 전자레인지를 빈 상태로 작동하지 않는다(마그네트론이 손상된다). 금속(포일·숟가락)을 넣지 않는다. 문의 잠금장치와 차폐망을 개조하지 않는다. 가열한 접시는 장갑을 끼고 꺼낸다. 실험 뒤의 음식은 먹지 않는다.

---

## ✅ 개념 확인 문제

### 기본

**1.** 진공에서 전기장이 $\mathbf{E} = (120\ \mathrm{V/m})\,\hat{\mathbf{y}}\cos[(1.0\times10^7\ \mathrm{m^{-1}})x + \omega t]$ 이다. (1) 진행 방향, (2) 파장과 각진동수, (3) 자기장, (4) 세기를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-x$ 방향 (2) $\lambda = 628\ \mathrm{nm}$, $\omega = 3.0\times10^{15}\ \mathrm{rad/s}$ (3) $\mathbf{B} = -(4.0\times10^{-7}\ \mathrm{T})\,\hat{\mathbf{z}}\cos[(1.0\times10^7)x + \omega t]$ (4) $19\ \mathrm{W/m^2}$

(1) 위상 $kx + \omega t$ 가 일정하려면 $x$ 가 줄어야 한다. (2) $\lambda = 2\pi/k = 6.28\times10^{-7}\ \mathrm{m}$, $\omega = ck = 3.0\times10^{15}\ \mathrm{rad/s}$. (3) $\mathbf{B} = \frac{1}{c}\hat{\mathbf{k}}\times\mathbf{E}$, $\hat{\mathbf{k}} = -\hat{\mathbf{x}}$, $-\hat{\mathbf{x}}\times\hat{\mathbf{y}} = -\hat{\mathbf{z}}$, $B_0 = 120/2.998\times10^8 = 4.0\times10^{-7}\ \mathrm{T}$. (4) $I = \frac{1}{2}c\varepsilon_0E_0^2 = 0.5(2.998\times10^8)(8.854\times10^{-12})(120)^2 = 19\ \mathrm{W/m^2}$.

</details>

**2.** 공기에서 물($n = 1.33$)로 빛이 수직 입사한다. (1) $r$, $t$, (2) $R$, $T$ 를 구하고 $R + T = 1$ 을 확인하시오. (3) 반사파의 위상은 입사파와 비교해 어떠한가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $r = -0.142$, $t = 0.858$ (2) $R = 0.020$, $T = 0.980$ (3) $\pi$ 만큼 바뀐다.

(1) $r = (1 - 1.33)/2.33 = -0.142$, $t = 2/2.33 = 0.858$. (2) $R = 0.0201$, $T = 1.33\times0.858^2 = 0.980$, 합은 1.000. (3) $r < 0$ 이므로 반대 위상이다.

</details>

**3.** (1) 공기–물($n = 1.33$) 경계의 브루스터 각을 구하시오. (2) 물속에서 유리($n = 1.50$)로 입사하는 빛의 브루스터 각을 구하시오. (3) (1)의 각에서 반사된 빛의 편광 방향을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $53.1^\circ$ (2) $48.4^\circ$ (3) 입사면에 수직(s 편광)

(1) $\arctan 1.33$ (2) $\tan\theta_B = n_2/n_1 = 1.50/1.33$ (3) p 성분의 반사 계수가 0 이므로 s 성분만 남는다.

</details>

**4.** 구리($\sigma = 5.96\times10^7\ \mathrm{S/m}$)의 1.0 GHz 에서의 표피 깊이를 구하고, 이 진동수의 회로 기판에서 전도도가 낮은 금속 배선 위에 두께 6 μm 정도의 은을 도금하기만 해도 저항 손실이 은 배선과 거의 같아지는 까닭을 설명하시오(은의 전도도는 구리와 비슷하므로 표피 깊이도 비슷하다).

<details>
<summary>정답 및 해설</summary>

**정답** $\delta = 2.1\ \mu\mathrm{m}$

$\delta = \sqrt{2/(\mu_0\sigma\omega)} = \sqrt{2/[(4\pi\times10^{-7})(5.96\times10^7)(2\pi\times10^9)]} = 2.06\times10^{-6}\ \mathrm{m}$. 고주파 전류 밀도는 표면에서 $e^{-z/\delta}$ 로 줄어 표피 깊이 몇 개 안쪽에만 흐르므로 표면층의 전도도가 저항을 정한다. 6 μm 는 표피 깊이의 약 3 배이므로 그보다 깊은 곳의 전류 밀도는 $e^{-3} \approx 0.05$ 배, 옴 손실(전류 밀도의 제곱)은 전체의 $e^{-6} \approx 0.3\ \%$ 에 불과하다. 따라서 그 층만 전도도가 좋은 금속으로 덮으면 손실이 은 배선과 거의 같아진다. 같은 두께라도 1 GHz 보다 낮은 진동수에서는 표피 깊이가 길어져 이 효과가 줄어든다.

</details>

**5.** 안쪽 치수 $7.0\ \mathrm{cm}\times3.5\ \mathrm{cm}$ 인 직사각 도파관의 $\mathrm{TE}_{10}$, $\mathrm{TE}_{20}$, $\mathrm{TE}_{01}$, $\mathrm{TE}_{11}$ 차단 진동수를 구하고 단일 모드로 쓸 수 있는 진동수 범위를 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** 2.14, 4.28, 4.28, 4.79 GHz. 단일 모드 범위 2.14~4.28 GHz.

$f_{mn} = \frac{c}{2}\sqrt{(m/a)^2 + (n/b)^2}$. $f_{10} = 2.998\times10^8/0.140 = 2.14\ \mathrm{GHz}$, $b = a/2$ 이므로 $f_{20} = f_{01} = 4.28\ \mathrm{GHz}$, $f_{11} = \frac{c}{2}\sqrt{(1/0.07)^2 + (1/0.035)^2} = 4.79\ \mathrm{GHz}$. 2.45 GHz 전자레인지의 도파관 크기가 이 정도인 까닭이다.

</details>

### 응용

**6.** 비편광 빛이 공기에서 유리($n = 1.50$)로 $60.0^\circ$ 로 입사한다. (1) $R_s$, $R_p$ 를 구하시오. (2) 반사광의 세기는 입사광의 몇 %이고, 반사광의 편광도는 얼마인가? (3) 이 각이 브루스터 각에 가깝다는 것을 어떻게 알 수 있는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $R_s = 0.177$, $R_p = 0.0018$ (2) 8.9 %, 편광도 0.98 (3) $R_p \approx 0$

(1) $\sin\theta_T = 0.866/1.50 = 0.577$, $\cos\theta_T = 0.8165$, $\cos\theta_I = 0.500$. $r_s = (0.500 - 1.2247)/(0.500 + 1.2247) = -0.420$, $r_p = (0.750 - 0.8165)/(0.750 + 0.8165) = -0.042$. (2) $(0.177 + 0.0018)/2 = 0.089$, $P = (0.177 - 0.0018)/(0.177 + 0.0018) = 0.98$. (3) $\theta_B = 56.3^\circ$ 와 $3.7^\circ$ 차이여서 $r_p$ 가 0 에 가깝다. $r_p$ 의 부호가 45° 에서와 반대(음)인 것도 브루스터 각을 지났다는 표시이다.

</details>

**7.** 전반사 형광 현미경에서 유리 덮개($n_1 = 1.52$) 위의 세포 배양액($n_2 = 1.33$)에 파장 488 nm 레이저를 $70.0^\circ$ 로 전반사시킨다. (1) 임계각, (2) 에바네센트파의 세기가 $1/e$ 로 줄어드는 깊이를 구하시오. (3) 입사각을 $65.0^\circ$ 로 줄이면 비추는 층의 두께는 어떻게 되는가?

<!-- 그림 요청: 전반사 형광 현미경의 배치(정답 수치는 넣지 않음). 아래에서 대물렌즈 가장자리를 지나 유리 덮개(n1=1.52)로 비스듬히 들어간 레이저가 유리–배양액(n2=1.33) 경계에서 θ=70° 로 전반사하는 광선, 경계 바로 위 얇은 층에 있는 형광 분자(빛나는 점)와 더 위쪽 세포 안의 분자(어두운 점), 경계에서 위로 옅어지는 에바네센트 층을 색 그라데이션으로. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $61.0^\circ$ (2) 75 nm (3) 약 108 nm 로 두꺼워진다.

(1) $\arcsin(1.33/1.52) = 61.0^\circ$. (2) $\sqrt{n_1^2\sin^2\theta - n_2^2} = \sqrt{2.040 - 1.769} = 0.521$, $\kappa = 2\pi(0.521)/488\ \mathrm{nm}$, 장의 깊이 $1/\kappa = 149\ \mathrm{nm}$, 세기는 $e^{-2\kappa z}$ 이므로 $1/2\kappa = 75\ \mathrm{nm}$. (3) $\sqrt{n_1^2\sin^2 65^\circ - n_2^2} = 0.359$, $1/2\kappa = 108\ \mathrm{nm}$. 임계각에 가까울수록 깊어진다.

</details>

**8.** 전리층 F 층의 플라스마 진동수가 9.0 MHz 이다. 전리층을 굴절률이 높이에 따라 천천히 변하는 평평한 층으로 보면, 지상에서 천정각 $\theta_0$ 로 쏜 전파는 각 높이에서 $n(z)\sin\theta(z) = \sin\theta_0$ 를 만족하며 휜다. (1) 전파가 되돌아오는(수평이 되는) 조건이 $f \le f_p/\cos\theta_0$ 임을 보이시오. (2) $\theta_0 = 70^\circ$ 로 쏠 때 반사되는 최대 진동수를 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) 26 MHz

(1) 수평이 되는 곳에서 $\sin\theta = 1$ 이므로 $n = \sin\theta_0$ 인 높이가 있어야 한다. $n^2 = 1 - f_p^2(z)/f^2$ 의 최솟값은 최대 전자 밀도에서 $1 - f_p^2/f^2$ 이므로 $1 - f_p^2/f^2 \le \sin^2\theta_0$, 곧 $f \le f_p/\cos\theta_0$ (**시컨트 법칙**). (2) $9.0/\cos 70^\circ = 26\ \mathrm{MHz}$. 비스듬히 쏠수록 높은 진동수도 반사되어 먼 거리 통신에 유리하다.

</details>

**9.** 테플론($\varepsilon_\mathrm{r} = 2.1$)을 채운 동축선의 $a = 0.50\ \mathrm{mm}$, $b = 1.75\ \mathrm{mm}$ 이다. (1) 특성 임피던스와 길이당 전기 용량, (2) 100 m 를 지나는 지연 시간을 구하시오. (3) 끝을 75 Ω 저항으로 막으면 전압 반사 계수와 반사되는 일률의 비율은?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 52 Ω, 93 pF/m (2) 483 ns (3) 0.18, 3.3 %

(1) $Z_c = \frac{1}{2\pi}\frac{376.7}{\sqrt{2.1}}\ln 3.5 = 41.4\times1.253 = 51.8\ \Omega$, $\mathcal{C} = 2\pi(2.1)(8.854\times10^{-12})/1.253 = 93\ \mathrm{pF/m}$. (2) $v = c/\sqrt{2.1} = 2.07\times10^8\ \mathrm{m/s}$, $t = 100/v = 483\ \mathrm{ns}$. (3) $r = (75 - 51.8)/(75 + 51.8) = 0.183$, $r^2 = 0.033$. 경계에서 '임피던스가 다르면 반사한다'는 ④의 결과가 회로에서도 그대로 성립한다.

</details>

### 융합·서술형

**10.** 물의 정전기 유전 상수는 약 80 인데 가시광선 굴절률은 1.33 이다. 반면 벤젠은 정전기 유전 상수 약 2.3, 굴절률 1.50 으로 $n^2 \approx \varepsilon_\mathrm{r}$ 가 잘 맞는다. 이 차이를 분자 수준의 편극 메커니즘과 로런츠 모형의 진동수 의존으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**모범 답안** 정전기 유전율에는 전자 구름의 변형(전자 편극), 원자 사이 변위(이온 편극), 영구 쌍극자의 정렬(배향 편극)이 모두 기여한다. 각 기여는 고유한 응답 진동수를 가진다. 전자 편극의 공명은 자외선(수 eV), 분자 진동은 적외선, 물 분자의 회전 이완은 마이크로파(약 $10^{10}$ Hz)에 있다. 로런츠 모형에서 공명보다 훨씬 높은 진동수의 구동에는 진동자가 응답하지 못하므로, 가시광선($\sim 5\times10^{14}$ Hz)에서는 전자 편극만 남는다. 물은 큰 영구 쌍극자가 정전기 유전율의 대부분을 만들지만 가시광선에서는 그 기여가 사라져 $n^2 = 1.77$ 이 된다. 벤젠은 비극성이라 처음부터 전자 편극이 대부분이므로 정전기와 광학 값이 비슷하다.

**채점 포인트** ① 편극의 세 메커니즘과 각각의 응답 진동수 영역 ② 공명보다 높은 진동수에서 응답이 사라진다는 로런츠 모형의 결론 ③ 물(극성)과 벤젠(비극성)의 차이를 배향 편극으로 연결

</details>

**11.** 전자레인지 문에는 지름 약 2 mm 의 구멍이 뚫린 금속판이 있다. 이 판이 2.45 GHz 마이크로파는 막고 가시광선은 통과시키는 까닭을 ⑩의 차단 진동수로 설명하시오. 구멍을 한 변 2.0 mm 인 정사각 도파관, 판 두께를 1.0 mm 로 보고 $\mathrm{TE}_{10}$ 모드의 진폭이 판을 지나며 몇 배로 줄어드는지 어림하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $f_c = 75\ \mathrm{GHz}$, 진폭 약 0.21 배(일률 약 4 %)

한 변 2.0 mm 인 구멍의 가장 낮은 차단 진동수는 $c/2a = 75\ \mathrm{GHz}$ 이다. 2.45 GHz 는 그보다 훨씬 낮아 구멍 안에서 파동이 진행하지 못하고 $e^{-\lvert k\rvert z}$ 로 감쇠한다. $\lvert k\rvert = \sqrt{\omega_c^2 - \omega^2}/c \approx \pi/a = 1.57\times10^3\ \mathrm{m^{-1}}$ 이므로 1.0 mm 를 지나면 진폭이 $e^{-1.57} = 0.21$ 배이다. 실제로는 구멍이 파장(12 cm)보다 훨씬 작아 구멍으로 들어가는 결합 자체가 매우 약하므로 전체 차폐는 이보다 훨씬 좋다. 가시광선은 진동수가 $5\times10^{14}$ Hz 로 차단보다 훨씬 높아 구멍을 자유롭게 지난다.

**채점 포인트** ① 구멍을 차단 아래의 도파관으로 봄 ② 감쇠 상수 계산 ③ 가시광선은 차단보다 높아 통과함을 대비

</details>

**12.** 기체 레이저의 방전관 양 끝에는 창을 브루스터 각으로 기울여 붙인다. 창이 용융 실리카($n = 1.457$)일 때 (1) 브루스터 각과 그 각에서 한 면의 s 편광 반사율을 구하시오. (2) 빛이 공진기를 한 번 왕복할 때 창 두 개의 네 면을 지난다면, s 편광은 왕복마다 몇 %만 살아남는가? (3) 이 레이저의 출력이 선편광인 까닭을 설명하시오.

<!-- 그림 요청: 브루스터 창이 달린 기체 레이저(정답 수치 없이). 가운데 가늘고 긴 방전관, 양 끝의 창이 관의 축에 대해 비스듬히(각 θB 로만 표시) 기울어 붙어 있고, 관 밖 양쪽에 공진기 거울 두 장(왼쪽 전반사 거울, 오른쪽 부분 투과 출력 거울). 관 축을 따라 오가는 빔, 창에서 일부가 옆으로 반사되어 빠져나가는 가는 화살표에 's 편광' 이름표, 출력 빔 위에 전기장 진동 방향을 입사면에 나란한 양방향 화살표로. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $55.5^\circ$, $R_s = 0.129$ (2) 약 57 % (3) 풀이 참고

(1) $\arctan 1.457 = 55.5^\circ$, 프레넬 식으로 $R_s = 0.129$. 안쪽 면도 내부 브루스터 각($34.5^\circ$)으로 닿으므로 $R_p = 0$, $R_s$ 는 같다. (2) $(1 - 0.129)^4 = 0.575$. (3) p 편광은 창에서 손실이 없고 s 편광은 왕복마다 40 % 이상 잃는다. 레이저 이득이 몇 % 에 불과하므로 s 편광은 문턱을 넘지 못하고 p 편광만 발진한다.

**채점 포인트** ① 브루스터 각과 $R_s$ 계산 ② 네 면의 손실 누적 ③ 이득과 손실의 비교로 발진 편광 결정

</details>

### 실력 다지기

**13.** 예제 10 의 유리 모형($n^2 = 1 + B\lambda_0^2/(\lambda_0^2 - \lambda_1^2)$, $B = 1.273$, $\lambda_1 = 100\ \mathrm{nm}$)으로 만든 막대 10.0 m 에 400 nm 와 700 nm 의 짧은 펄스를 동시에 넣는다. (1) 두 파장의 군굴절률을 구하시오. (2) 두 펄스의 도착 시간 차는? 어느 펄스가 먼저 도착하는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) $n_g(400) = 1.594$, $n_g(700) = 1.534$ (2) 2.0 ns, 700 nm 가 먼저

(1) $dn/d\lambda_0 = -B\lambda_1^2\lambda_0/[n(\lambda_0^2 - \lambda_1^2)^2]$: 400 nm 에서 $-0.1474\ \mu\mathrm{m^{-1}}$, $n_g = 1.5354 + 0.400\times0.1474 = 1.594$. 700 nm 에서 $-0.0255\ \mu\mathrm{m^{-1}}$, $n_g = 1.5163 + 0.700\times0.0255 = 1.534$. (2) $\Delta t = (1.594 - 1.534)(10.0)/c = 2.0\times10^{-9}\ \mathrm{s}$. 군굴절률이 작은 700 nm 가 먼저 온다. 굴절률 차($0.019$)보다 군굴절률 차($0.060$)가 세 배 크다. 공명에 가까운 짧은 파장에서 $dn/d\lambda_0$ 가 가파르기 때문이다.

</details>

**14.** 문제 5 의 도파관(넓은 변 7.0 cm) 20 m 로 레이더 펄스를 보낸다. (1) 3.0 GHz 에서 군속도와 관내 파장을 구하시오. (2) 펄스에 2.5 GHz 와 3.5 GHz 성분이 함께 있다면 두 성분의 도착 시간 차는? 이 결과가 펄스 모양에 주는 영향을 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.700c$, 14.3 cm (2) 약 45 ns, 펄스가 퍼진다.

(1) $\sqrt{1 - (2.141/3.0)^2} = 0.700$, $\lambda_g = 10.0\ \mathrm{cm}/0.700 = 14.3\ \mathrm{cm}$. (2) 2.5 GHz: $\sqrt{1 - (2.141/2.5)^2} = 0.516$, $t = 20/(0.516c) = 129\ \mathrm{ns}$. 3.5 GHz: 0.791, $t = 84\ \mathrm{ns}$. 차 45 ns. 차단 가까운 낮은 진동수 성분이 크게 늦어 펄스가 길어진다(도파관 분산). 짧은 펄스일수록 진동수 폭이 넓어 이 효과가 크므로 차단에서 먼 진동수를 쓴다.

</details>

**15.** 어떤 투명 플라스틱의 반사광을 p 편광으로 재었더니 반사율이 최소가 되는 각이 $58.0^\circ$ 였다. (1) 굴절률을 구하시오. (2) 수직 입사 반사율을 예측하시오. (3) $45^\circ$ 에서 $R_s$ 와 $R_p$ 를 예측하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 1.600 (2) 5.3 % (3) $R_s = 0.116$, $R_p = 0.013$

(1) $\tan 58.0^\circ = 1.600$. (2) $(0.600/2.600)^2 = 0.053$. (3) $\sin\theta_T = 0.7071/1.600 = 0.442$, $\cos\theta_T = 0.897$. $r_s = (0.7071 - 1.435)/(0.7071 + 1.435) = -0.340$, $r_p = (1.131 - 0.897)/(1.131 + 0.897) = 0.116$. 각 하나의 측정이 프레넬 식을 통해 모든 각의 반사율을 정한다.

</details>

**16.** 위성 안테나 반사판을 알루미늄($\sigma = 3.77\times10^7\ \mathrm{S/m}$) 박으로 만든다. (1) 10 GHz 에서 표피 깊이와 흡수되는 비율을 구하시오. (2) 박의 두께가 10 μm 이면 충분한가? 근거를 대시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\delta = 0.82\ \mu\mathrm{m}$, $1 - R = 3.4\times10^{-4}$ (2) 충분하다.

(1) $\delta = \sqrt{2/[(4\pi\times10^{-7})(3.77\times10^7)(2\pi\times10^{10})]} = 8.2\times10^{-7}\ \mathrm{m}$, $1 - R = 2\sqrt{2(8.854\times10^{-12})(2\pi\times10^{10})/3.77\times10^7} = 3.4\times10^{-4}$. (2) 10 μm 는 표피 깊이의 약 12 배이므로 뒷면에 닿는 장은 $e^{-12} \approx 6\times10^{-6}$ 배이다. 반사판은 표면 몇 μm 의 금속만 있으면 되고 나머지는 구조를 지탱하는 역할이다.

</details>

### 도전

**17.** 경계 양쪽에서 거꾸로 입사할 때의 계수를 프라임으로 쓰자($r'$, $t'$ 는 매질 2 에서 매질 1 로 입사할 때). (1) s 편광 프레넬 식으로 $r' = -r$, $tt' = 1 - r^2$ 임을 보이시오(**스토크스 관계**). (2) 같은 관계를 '반사파와 투과파를 시간 반전시켜 되돌려 보내면 원래의 입사파 하나만 남아야 한다'는 논증으로 다시 얻으시오. (3) 이 결과가 일반물리학의 '굴절률이 큰 쪽에서 반사할 때만 위상이 $\pi$ 바뀐다'는 규칙과 어떻게 이어지는지 쓰시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1)·(2) 풀이 참고 (3) $r' = -r$ 이므로 두 방향의 반사는 위상이 정확히 $\pi$ 다르다.

(1) $r$ 에서 $n_1 \leftrightarrow n_2$, $\theta_I \leftrightarrow \theta_T$ 를 바꾸면 분자의 부호만 바뀌어 $r' = -r$. $tt' = \dfrac{4n_1n_2\cos\theta_I\cos\theta_T}{(n_1\cos\theta_I + n_2\cos\theta_T)^2}$ 이고 $1 - r^2 = \dfrac{(n_1\cos\theta_I + n_2\cos\theta_T)^2 - (n_1\cos\theta_I - n_2\cos\theta_T)^2}{(\cdots)^2}$ 의 분자도 $4n_1n_2\cos\theta_I\cos\theta_T$ 이다.
(2) 진폭 $E$ 인 입사파가 $rE$(반사)와 $tE$(투과)로 나뉜다. 흡수가 없으면 맥스웰 방정식은 시간 반전에 대해 대칭이므로, $rE$ 와 $tE$ 를 거꾸로 보낸 상태도 해이고 그 결과는 진폭 $E$ 의 파동 하나여야 한다. 거꾸로 온 $rE$ 는 매질 1 쪽에서 $r^2E$ 로 반사, $rtE$ 로 투과하고, 거꾸로 온 $tE$ 는 매질 2 쪽에서 $t'tE$ 로 매질 1 에 투과, $r'tE$ 로 반사한다. 매질 1 로 나가는 파는 $r^2E + tt'E = E$, 매질 2 로 나가는 파는 $rtE + r'tE = 0$ 이어야 하므로 $tt' = 1 - r^2$, $r' = -r$.
(3) 한쪽 방향의 반사 위상이 0 이면 반대 방향은 $\pi$ 이다. 어느 쪽이 $\pi$ 인지는 프레넬 식의 부호(수직 입사에서 $n_2 > n_1$ 이면 $r < 0$)가 정한다.

**채점 포인트** ① 대수적 확인 ② 시간 반전 대칭과 흡수 없음의 가정을 명시 ③ 두 조건(매질 1·2 로 나가는 파)을 세움 ④ 위상 규칙과의 연결

</details>

**18.** 펄서는 넓은 진동수 대역의 전파 펄스를 동시에 내지만, 지구에서는 낮은 진동수일수록 늦게 도착한다. (1) 성간 전자 기체의 플라스마 진동수가 관측 진동수보다 훨씬 작을 때($\omega \gg \omega_p$), 거리 $L$ 을 지나는 군 지연이 $t \approx \dfrac{L}{c} + \dfrac{e^2}{8\pi^2\varepsilon_0m_ec}\dfrac{\mathrm{DM}}{f^2}$ 임을 유도하시오. 여기서 분산도 $\mathrm{DM} = \int N_e\,dl$ 이다. (2) $\mathrm{DM} = 50\ \mathrm{pc\,cm^{-3}}$ 인 펄서의 400 MHz 와 800 MHz 펄스의 도착 시간 차를 구하시오($1\ \mathrm{pc} = 3.086\times10^{16}\ \mathrm{m}$). (3) 성간 평균 전자 밀도가 약 $0.03\ \mathrm{cm^{-3}}$ 이라면 펄서까지의 거리는 대략 얼마인가?

<!-- 그림 요청: 펄서 펄스의 분산 모식도(정답 수치 없이). 가로축 도착 시간, 세로축 관측 진동수(위가 높은 진동수). 같은 펄스가 높은 진동수에서 먼저, 낮은 진동수로 갈수록 늦게 도착해 1/f² 꼴로 휘어진 띠. 오른쪽에 모든 진동수를 지연 보정해 더한 날카로운 펄스 하나. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) 0.97 s (3) 약 1.7 kpc

(1) $v_g = c\sqrt{1 - \omega_p^2/\omega^2} \approx c\left(1 - \dfrac{\omega_p^2}{2\omega^2}\right)$ 이므로 $\dfrac{1}{v_g} \approx \dfrac{1}{c}\left(1 + \dfrac{\omega_p^2}{2\omega^2}\right)$. $t = \int dl/v_g = \dfrac{L}{c} + \dfrac{1}{2c\omega^2}\int\omega_p^2\,dl$, $\omega_p^2 = N_ee^2/m_e\varepsilon_0$, $\omega = 2\pi f$ 를 넣으면 주어진 식이다.
(2) 앞 계수 $\dfrac{e^2}{8\pi^2\varepsilon_0m_ec} = 1.344\times10^{-7}\ \mathrm{m^2/s}$, $\mathrm{DM} = 50\times3.086\times10^{16}\times10^6 = 1.54\times10^{24}\ \mathrm{m^{-2}}$. $\Delta t = 1.344\times10^{-7}\times1.54\times10^{24}\times\left[\dfrac{1}{(4\times10^8)^2} - \dfrac{1}{(8\times10^8)^2}\right] = 0.97\ \mathrm{s}$.
전파 천문학에서 흔히 쓰는 꼴로 바꾸면 $\Delta t \approx 4.15\ \mathrm{ms}\times\mathrm{DM}\,[\mathrm{pc\,cm^{-3}}]\times\left(f_1^{-2} - f_2^{-2}\right)[\mathrm{GHz^{-2}}]$ 이고, $4.15\times50\times(6.25 - 1.5625)\ \mathrm{ms} = 0.97\ \mathrm{s}$ 로 같다.
(3) $L \approx 50/0.03 \approx 1.7\times10^3\ \mathrm{pc}$.

**채점 포인트** ① 군속도로 지연을 계산 ② $\omega \gg \omega_p$ 에서 1차 전개 ③ 단위 환산(pc·cm⁻³ → m⁻²) ④ 전자 밀도로 거리 어림

</details>

**19.** 두 직각 프리즘($n = 1.52$)의 빗면을 간격 $d$ 의 공기층을 두고 마주 놓았다. 첫 프리즘 안에서 빛이 빗면에 $45^\circ$ 로 닿는다. (1) 공기층이 없으면 무슨 일이 일어나는가? (2) 둘째 프리즘으로 건너가는 세기의 비율을 에바네센트파의 감쇠만 고려해 $T \sim e^{-2\kappa d}$ 로 어림할 때, 633 nm 빛의 1 % 가 건너가는 간격을 구하시오. (3) 이 현상을 강의실에서 눈으로 보이려면 파장 3 cm 의 마이크로파와 파라핀 프리즘($n \approx 1.5$)을 쓰는 것이 편하다. 그 까닭을 수치로 설명하고, 간격을 바꾸며 투과 세기를 재는 실험을 설계하시오.

<!-- 그림 요청: 좌절된 전반사 실험 배치(정답 수치 없이). 직각 이등변 프리즘 두 개의 빗면이 간격 d 의 얇은 공기층을 두고 평행하게 마주 봄(정사각형을 대각선으로 자른 모양). 왼쪽 프리즘의 짧은 면으로 수직 입사한 빔이 빗면에 45° 로 닿아, 대부분은 전반사되어 아래로(반사 빔 R), 일부는 둘째 프리즘으로 건너가 직진(투과 빔 T). 간격 d 를 확대한 원 안에 경계에서 지수적으로 줄어드는 에바네센트 장을 그린다. -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) 전부 투과한다. (2) 약 0.59 μm (3) 간격이 약 3 cm 규모가 된다.

(1) 같은 유리끼리 붙어 있으면 경계가 없으므로 그대로 지난다. 공기층이 두꺼우면 $45^\circ > \theta_c = 41.1^\circ$ 이므로 전반사한다.
(2) $\kappa = \dfrac{2\pi}{633\ \mathrm{nm}}\sqrt{1.52^2\times0.5 - 1} = 3.91\times10^6\ \mathrm{m^{-1}}$, $e^{-2\kappa d} = 0.01$ 에서 $d = \ln 100/2\kappa = 0.59\ \mu\mathrm{m}$. 실제 투과율에는 앞 인자가 붙으므로 이것은 크기 어림이다.
(3) 침투 깊이는 파장에 비례한다. $\lambda = 3\ \mathrm{cm}$, $n = 1.5$ 이면 $1/\kappa = 1.35\ \mathrm{cm}$, 1 % 간격은 약 3.1 cm 이므로 자로 잴 수 있다. 실험: 마이크로파 송신기를 첫 프리즘의 한 면에 수직으로 향하고, 둘째 프리즘 뒤에 수신기를 둔다. 간격을 0.5 cm 씩 늘리며 투과 세기와 (전반사 방향의) 반사 세기를 함께 재어, $\ln T$ 가 $d$ 에 대해 직선이 되는지와 $R + T \approx 1$ 인지 확인한다. 기울기에서 $2\kappa$ 를 구해 이론값과 비교한다.

**채점 포인트** ① 전반사 조건 확인 ② 감쇠 상수와 간격 계산 ③ 침투 깊이가 파장에 비례한다는 크기 논증 ④ 측정량·독립 변수·직선화 분석이 갖춰진 실험 설계

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- 진공의 맥스웰 방정식에 회전을 한 번 더 취하면 $\nabla^2\mathbf{E} = c^{-2}\partial^2\mathbf{E}/\partial t^2$, $c = 1/\sqrt{\mu_0\varepsilon_0}$. 파동 방정식의 해 가운데 맥스웰 방정식을 모두 만족하는 것만 전자기파이다.
- 단색 평면파는 가로파이고 $\tilde{\mathbf{B}}_0 = \frac{1}{c}\hat{\mathbf{k}}\times\tilde{\mathbf{E}}_0$. 복소 진폭의 두 성분의 진폭 비와 위상차가 선·원·타원 편광을 정한다.
- 평면파의 $u = \varepsilon_0E^2$ 가 속력 $c$ 로 흐르고, 세기 $I = \frac{1}{2}c\varepsilon_0\lvert\tilde{\mathbf{E}}_0\rvert^2$, 복사압 $I/c$(흡수)·$2I/c$(반사)에 $\cos^2\theta$ 가 곱해진다.
- 선형 매질에서 $v = c/n$, $n = \sqrt{\varepsilon_\mathrm{r}\mu_\mathrm{r}}$, $Z = \sqrt{\mu/\varepsilon}$. 수직 입사의 $r = (n_1 - n_2)/(n_1 + n_2)$, $R + T = 1$.
- 경계의 위상 정합이 반사·굴절 법칙을, 접선 성분의 경계 조건이 s·p 편광의 프레넬 식을 준다. $\tan\theta_B = n_2/n_1$ 에서 $r_p = 0$.
- 임계각을 넘으면 $\lvert r\rvert = 1$ 이지만 매질 2 에는 침투 깊이 $1/\kappa = c/(\omega\sqrt{n_1^2\sin^2\theta - n_2^2})$ 의 에바네센트파가 있다.
- 도체 속 파수는 복소수 $\tilde{k}^2 = \mu\varepsilon\omega^2 + i\mu\sigma\omega$. 좋은 도체의 표피 깊이 $\delta = \sqrt{2/\mu\sigma\omega}$, $\mathbf{B}$ 가 $45^\circ$ 늦고, 반사율 $R \approx 1 - 2\sqrt{2\varepsilon_0\omega/\sigma}$.
- 로런츠 모형 $\tilde{\varepsilon}_\mathrm{r} = 1 + \frac{Nq^2}{m\varepsilon_0}\sum f_j/(\omega_j^2 - \omega^2 - i\Gamma_j\omega)$ 이 정상 분산, 공명 근처의 이상 분산과 흡수를 함께 설명한다. 군속도 $v_g = c/n_g$, $n_g = n - \lambda_0\,dn/d\lambda_0$.
- 자유 전자는 $\varepsilon_\mathrm{r} = 1 - \omega_p^2/\omega^2$: $\omega < \omega_p$ 이면 반사(전리층·금속의 광택), 그 위에서는 투명하고 $v_pv_g = c^2$.
- 도파관은 $\omega^2 = \omega_{mn}^2 + c^2k^2$, $\omega_{mn} = c\pi\sqrt{m^2/a^2 + n^2/b^2}$ 로 차단 진동수가 있고(최저 $\mathrm{TE}_{10}$), 속 빈 관에는 TEM 이 없다. 공동은 $k = l\pi/d$ 로 공진 진동수가 양자화되고, 동축선은 차단 없는 TEM 모드와 $Z_c = \frac{1}{2\pi}\sqrt{\mu/\varepsilon}\ln(b/a)$ 를 가진다.

| 주요 식 | 쓰임 |
|---|---|
| $\nabla^2\mathbf{E} = \mu\varepsilon\,\partial^2\mathbf{E}/\partial t^2$, $v = 1/\sqrt{\mu\varepsilon}$ | 파동 방정식과 속력 |
| $\tilde{\mathbf{B}}_0 = \frac{n}{c}\hat{\mathbf{k}}\times\tilde{\mathbf{E}}_0$, $I = \frac{n}{2Z_0}\lvert\tilde{\mathbf{E}}_0\rvert^2$ | 평면파의 장과 세기 |
| $r_s = \dfrac{n_1\cos\theta_I - n_2\cos\theta_T}{n_1\cos\theta_I + n_2\cos\theta_T}$, $r_p = \dfrac{n_2\cos\theta_I - n_1\cos\theta_T}{n_2\cos\theta_I + n_1\cos\theta_T}$ | 프레넬 식 |
| $T = \dfrac{n_2\cos\theta_T}{n_1\cos\theta_I}\lvert t\rvert^2$ | 투과율 |
| $\tan\theta_B = n_2/n_1$, $\sin\theta_c = n_2/n_1$ | 브루스터 각, 임계각 |
| $\kappa = \frac{\omega}{c}\sqrt{n_1^2\sin^2\theta_I - n_2^2}$ | 에바네센트파 |
| $\delta = \sqrt{2/\mu\sigma\omega}$ | 표피 깊이 |
| $\omega_p = \sqrt{Ne^2/m_e\varepsilon_0}$ | 플라스마 진동수 |
| $v_g = c/(n + \omega\,dn/d\omega)$ | 군속도 |
| $\omega_{mn} = c\pi\sqrt{m^2/a^2 + n^2/b^2}$, $\omega_{mnl}$ | 도파관 차단, 공동 공진 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 단색 평면파 | 한 진동수로 진동하며 평평한 파면이 한 방향으로 나아가는 파동 |
| 편광 | 한 점에서 전기장 벡터의 끝이 그리는 자취(선·원·타원) |
| 세기 | 포인팅 벡터의 시간 평균 크기 |
| 파동 임피던스 | 매질 속 전기장과 보조장 H 의 진폭 비 $\sqrt{\mu/\varepsilon}$ |
| 프레넬 식 | 경계 조건에서 얻은 s·p 편광의 진폭 반사·투과 계수 |
| s 편광·p 편광 | 전기장이 입사면에 수직인(TE)·나란한(TM) 편광 |
| 브루스터 각 | p 편광의 반사가 0 이 되는 입사각, $\tan\theta_B = n_2/n_1$ |
| 에바네센트파 | 전반사 때 경계를 따라 진행하며 경계에서 지수적으로 줄어드는 장 |
| 표피 깊이 | 도체 속에서 장의 진폭이 $1/e$ 로 줄어드는 거리 |
| 로런츠 진동자 모형 | 전자를 감쇠 조화 진동자로 보고 유전율의 진동수 의존을 구한 모형 |
| 이상 분산 | 흡수선 근처에서 진동수가 커질수록 굴절률이 작아지는 현상 |
| 군속도 | 파동 묶음과 에너지가 움직이는 속력 $d\omega/dk$ |
| 플라스마 진동수 | 자유 전자 기체의 집단 진동수, 이보다 낮은 진동수의 빛은 반사된다 |
| 차단 진동수 | 도파관에서 한 모드가 진행할 수 있는 가장 낮은 진동수 |
| 공동 공진기 | 도체로 둘러싸인 공간, 정해진 공진 진동수의 정상파만 산다 |
| 특성 임피던스 | 전송선에서 진행파의 전압과 전류의 비 |

### 다음 단원으로

이 단원에서는 전자기파가 이미 존재한다고 보고 그것이 진공·매질·경계·관 속에서 어떻게 나아가는지를 다루었다. 그렇다면 전자기파는 어디서 생겨나는가? 「전자기학 9. 퍼텐셜과 복사」에서는 스칼라·벡터 퍼텐셜과 지연 퍼텐셜로 맥스웰 방정식을 다시 풀어, 가속하는 전하와 진동하는 쌍극자가 전자기파를 내보내는 과정을 계산한다. ⑥에서 브루스터 각을 설명할 때 빌려 쓴 '쌍극자는 자기 축 방향으로 복사하지 않는다'는 사실과 하늘이 파란 까닭이 그곳에서 유도된다. 한편 이 단원의 편광과 반사는 「광학 2. 빛의 파동성과 편광」에서 존스 벡터와 복굴절 결정, 파장판으로 이어진다.
