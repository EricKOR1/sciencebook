# 전자기학 7. 전자기장의 보존 법칙 — 장은 에너지와 운동량을 나르고, 맡아 두기도 한다
<!-- prev: uphy-10, umath-3, umath-9, emag-6 -->
<!-- next: emag-8 -->

> [!NOTE]
> **이 단원의 범위**
> - 전하 보존과 연속 방정식: 전역 보존과 국소 보존, 맥스웰 방정식에 들어 있는 전하 보존, 도체 속 전하의 완화
> - 포인팅 정리의 유도: 전자기 에너지 밀도 $u$, 포인팅 벡터 $\mathbf{S}$, 전하에 하는 일 $\mathbf{J}\cdot\mathbf{E}$
> - 에너지 흐름의 예: 전류가 흐르는 도선과 저항기, 동축 케이블, 충전되는 축전기, 전류가 늘어나는 솔레노이드
> - 전자기 운동량 밀도 $\mathbf{g} = \varepsilon_0\mu_0\mathbf{S}$와 맥스웰 변형력 텐서 $\mathsf{T}$의 유도, 운동량 보존의 국소 꼴
> - 변형력 텐서로 힘 구하기: 축전기 판 사이의 힘, 균일하게 대전된 구의 두 반구 사이의 힘, 자기 압력
> - 복사압: 흡수면·반사면, 비스듬한 입사, 태양 돛
> - 전자기 각운동량: 장에 저장된 각운동량, 숨은 운동량과 원판 역설 맛보기

**학습 목표**

1. 연속 방정식을 맥스웰 방정식에서 유도하고, 전역 보존과 국소 보존의 차이를 설명하며, 도체 속에 놓인 전하가 사라지는 시간 규모를 계산할 수 있다.
2. 로런츠 힘이 하는 일에서 출발해 포인팅 정리를 단계별로 유도하고, 에너지 밀도·포인팅 벡터·$\mathbf{J}\cdot\mathbf{E}$ 항의 물리적 뜻을 해석할 수 있다.
3. 직류가 흐르는 도선, 동축 케이블, 충전되는 축전기, 전류가 늘어나는 솔레노이드에서 포인팅 벡터를 계산하고, 그 표면 적분이 줄 열·$VI$·$d(\frac{1}{2}CV^2)/dt$·$d(\frac{1}{2}LI^2)/dt$와 같음을 보일 수 있다.
4. 로런츠 힘 밀도에서 맥스웰 변형력 텐서와 전자기 운동량 밀도를 유도하고, 텐서 성분을 장선 방향의 장력과 수직 방향의 압력으로 해석할 수 있다.
5. 변형력 텐서의 면적분으로 축전기 판 사이의 힘, 대전된 구의 두 반구 사이의 힘, 자기 압력을 구하고 다른 방법(에너지, 쿨롱 법칙)의 결과와 맞춰 볼 수 있다.
6. 흡수면과 반사면, 비스듬한 입사에서 복사압을 구하고, 태양 돛이 태양 중력을 이기는 조건을 어림할 수 있다.
7. 정적인 장도 운동량과 각운동량을 품을 수 있음을 계산으로 보이고, 장의 각운동량이 전하의 역학적 각운동량으로 옮겨 가는 과정을 원판 역설과 연결해 설명할 수 있다.

**이 단원의 학습 사다리**

| 단계 | 무엇을 하나? |
|---|---|
| STEP 1. 이전 학습 다시 보기 | 포인팅 벡터·복사압의 결과(일반물리학), 장의 에너지·도체 표면의 힘(정전기학), 변위 전류와 맥스웰 방정식, 지표 표기와 텐서(수학 도구 9) |
| STEP 2. 기초 다지기 | 지표 표기로 증명하는 벡터 항등식, 보존 법칙의 적분형·미분형, 2계 텐서와 면에 걸리는 힘, 맥스웰 방정식에서 출발한다는 약속 |
| STEP 3. 핵심 개념 | 전하 보존 → 포인팅 정리 → 도선·케이블의 에너지 흐름 → 축전기·솔레노이드 → 운동량과 변형력 텐서 → 텐서로 구하는 힘 → 장의 운동량 → 복사압 → 장의 각운동량 |
| STEP 4. 오개념 바로잡기 | "에너지는 도선 속을 전류와 함께 흐른다", "정지한 장에는 운동량이 없다" 같은 착각 |
| STEP 5. 대학원·연구로 | 에너지–운동량 텐서와 뇌터 정리, 물질 속 빛의 운동량(아브라함–민코프스키 논쟁), 빛의 스핀·궤도 각운동량 |
| STEP 6. 생활·산업·진로 | 송전선과 동축 케이블, 태양 돛, 광학 집게, 강자기장 자석과 핵융합 플라스마 |

---

## 🗺️ 단원 들어가기

손전등의 스위치를 켜면 전구가 거의 즉시 빛난다. 그런데 도선 속 전자의 표류 속도는 초속 수십 μm에 지나지 않는다. 전구를 데우는 에너지는 무엇을 타고, 어느 길로 건전지에서 전구까지 갔을까? 흔히 떠올리는 그림은 "전자가 에너지를 싣고 도선 속을 흘러간다"이다. 이 단원에서 맥스웰 방정식만으로 계산해 보면 전혀 다른 답이 나온다. 에너지는 **도선 바깥의 공간**을 전기장과 자기장이 함께 흐르며 지나가고, 저항이 있는 곳에서 **옆면을 뚫고** 도선 안으로 들어간다. 도선은 에너지가 다니는 길이 아니라 길을 안내하는 난간에 가깝다.

장이 에너지를 나른다면 운동량도 나를까? 그렇다. 햇빛은 태양 돛을 밀고, 레이저는 미세한 입자를 붙잡는다. 더 놀라운 것은 아무것도 움직이지 않는 정적인 배치, 예컨대 자석 옆에 놓인 대전된 물체에도 장의 운동량과 각운동량이 '맡겨져' 있을 수 있다는 사실이다. 자석의 전류를 끄면 맡겨 둔 각운동량이 돌려받아지듯 대전체가 돌기 시작한다.

일반물리학 「전자기 유도와 전자기파」에서는 전자기파의 세기 $I = \overline{S}$와 복사압 $I/c$를 결과로 받아들였다. 이 단원에서는 그 결과를 **맥스웰 방정식과 로런츠 힘만으로 유도**한다. 에너지 보존은 포인팅 정리가 되고, 운동량 보존은 맥스웰 변형력 텐서라는 2계 텐서로 표현된다. 변형력 텐서는 그 자체로 강력한 계산 도구여서, 쿨롱 법칙을 적분하기 어려운 힘을 '장으로 둘러싼 면' 위의 적분 하나로 구하게 해 준다. 다음 단원 「전자기파」는 이 단원에서 세운 틀로 파동이 나르는 에너지와 운동량을 자세히 계산한다.

```mermaid
flowchart LR
    A["맥스웰 방정식<br/>+ 로런츠 힘"] --> B["전하 보존<br/>연속 방정식"]
    A --> C["에너지 보존<br/>포인팅 정리"]
    A --> D["운동량 보존<br/>맥스웰 변형력 텐서"]
    C --> E["에너지 흐름의 예<br/>도선·축전기·솔레노이드"]
    D --> F["텐서로 구하는 힘<br/>축전기·반구·자기 압력"]
    D --> G["장의 운동량<br/>g = S/c²"]
    G --> H["복사압<br/>태양 돛"]
    G --> I["장의 각운동량<br/>원판 역설"]
    H --> J["다음 단원<br/>전자기파의 에너지·운동량 수송"]
```

---

## STEP 1. 🔙 이전 학습 다시 보기

### 연계 개념표

| 이전 단원 | 그때 배운 것 | 이 단원에서 확장되는 것 |
|---|---|---|
| 일반물리학 「전자기 유도와 전자기파」 | 포인팅 벡터 $\mathbf{S} = \mathbf{E}\times\mathbf{B}/\mu_0$, 세기와 복사압 $I/c$·$2I/c$를 결과로 사용, 직선 도선의 에너지 흐름을 문제로 맛봄 | $\mathbf{S}$가 왜 에너지 흐름인지 **포인팅 정리로 유도**, 축전기·솔레노이드·동축 케이블로 일반화, 복사압을 변형력 텐서로 유도 |
| 전자기학 1 「정전기학」 | 정전기 에너지 $W = \frac{\varepsilon_0}{2}\int E^2\,d\tau$, 도체 표면이 받는 힘 $\sigma^2/2\varepsilon_0$ | 에너지 밀도를 시간에 따라 변하는 장으로 확장, 표면의 힘을 변형력 텐서의 한 성분으로 다시 얻음 |
| 전자기학 4 「정자기학」 | 전류 밀도 $\mathbf{J}$와 연속 방정식(정상 전류 $\nabla\cdot\mathbf{J} = 0$), 로런츠 힘 | 연속 방정식을 맥스웰 방정식의 **결과**로 유도, 같은 꼴의 보존 법칙을 에너지·운동량·각운동량에 적용 |
| 전자기학 6 「전자기 유도와 맥스웰 방정식」 | 패러데이 법칙, 변위 전류와 앙페르–맥스웰 법칙, 자기장의 에너지 $\frac{1}{2\mu_0}\int B^2\,d\tau$ | 네 방정식을 묶어 에너지·운동량 보존 법칙을 끌어냄, 유도 전기장이 장의 각운동량을 전하에 넘겨주는 과정 |
| 수학 도구 3 「벡터와 벡터 미적분」 | 발산 정리, 연속 방정식(보존 법칙의 미분형), $\nabla\cdot(\nabla\times\mathbf{A}) = 0$ | 보존 법칙의 일반 꼴(밀도·선속·원천)을 네 가지 양에 적용 |
| 수학 도구 9 「변분법과 텐서」 | 지표 표기와 합 규약, 크로네커 델타·레비-치비타 기호, 2계 텐서와 변형력 텐서 | 벡터 항등식 증명, 맥스웰 변형력 텐서의 정의와 발산, 면에 걸리는 힘 $f_i = T_{ij}n_j$ |

### 준비 운동 (사전 진단)

**Q1.** 앙페르–맥스웰 법칙의 미분형을 쓰고, 맥스웰이 덧붙인 항의 이름과 그 항이 없으면 어떤 모순이 생기는지 한 문장으로 쓰시오.

**Q2.** 감은 수 밀도 $n$, 반지름 $R$, 길이 $l$인 긴 솔레노이드에 전류 $I$가 흐른다. 내부 자기장의 에너지 밀도 $B^2/2\mu_0$를 부피에 대해 적분한 값이 $\frac{1}{2}LI^2$($L = \mu_0n^2\pi R^2l$)과 같음을 보이시오.

**Q3.** 레비-치비타 기호로 $(\mathbf{A}\times\mathbf{B})_i = \varepsilon_{ijk}A_jB_k$이다. 항등식 $\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}$을 써서 $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$를 보이시오.

**Q4.** 세기 $I$인 빛이 완전히 흡수되는 면에 수직으로 비칠 때와 완전히 반사되는 면에 수직으로 비칠 때의 복사압을 쓰고, 두 값이 다른 까닭을 운동량 변화로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**Q1.** $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$. 덧붙인 항은 **변위 전류** 항이다. 이 항이 없으면 양변에 발산을 취할 때 왼쪽은 항상 0인데 오른쪽은 $\mu_0\nabla\cdot\mathbf{J}$가 되어, 충전되는 축전기처럼 $\nabla\cdot\mathbf{J}\ne0$인 경우와 모순된다. STEP 3 ①에서 이 관찰을 전하 보존의 유도로 바꾼다.

**Q2.** $B = \mu_0nI$이므로 $\dfrac{B^2}{2\mu_0}\times\pi R^2l = \dfrac{\mu_0n^2I^2}{2}\pi R^2l = \dfrac{1}{2}(\mu_0n^2\pi R^2l)I^2 = \dfrac{1}{2}LI^2$.

**Q3.** $[\mathbf{A}\times(\mathbf{B}\times\mathbf{C})]_i = \varepsilon_{ijk}A_j\varepsilon_{kmn}B_mC_n = \varepsilon_{kij}\varepsilon_{kmn}A_jB_mC_n = (\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm})A_jB_mC_n = B_i(A_jC_j) - C_i(A_jB_j)$. ($\varepsilon_{ijk} = \varepsilon_{kij}$는 순환 대칭.)

**Q4.** 흡수면 $I/c$, 반사면 $2I/c$. 빛이 나르는 운동량 흐름은 $I/c$(단위 넓이·단위 시간당)이다. 흡수면은 그 운동량을 받아 멈추게 하고, 반사면은 운동량을 뒤집어 돌려보내므로 운동량 변화가 2배이다. STEP 3 ⑧에서 이 결과를 변형력 텐서로 유도한다.

</details>

---

## STEP 2. 🧱 기초 다지기

### 디딤돌 1. 지표 표기로 증명하는 벡터 항등식

수학 도구 9 '지표 표기와 합 규약'에서 익힌 규칙을 되짚자. 같은 지표가 한 항에 두 번 나오면 1부터 3까지 더한다($A_iB_i = \mathbf{A}\cdot\mathbf{B}$). $\partial_i \equiv \partial/\partial x_i$로 쓰면

$$
(\nabla\times\mathbf{A})_i = \varepsilon_{ijk}\partial_jA_k,
\qquad
\nabla\cdot\mathbf{A} = \partial_iA_i
$$

이고, 레비-치비타 기호의 축약 $\varepsilon_{kij}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}$ 하나로 거의 모든 벡터 항등식이 몇 줄 안에 증명된다. 이 단원에서 쓰는 항등식은 다음 셋이다.

| 항등식 | 쓰이는 곳 |
|---|---|
| $\nabla\cdot(\mathbf{E}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{E}) - \mathbf{E}\cdot(\nabla\times\mathbf{B})$ | 포인팅 정리(③ 에너지 흐름) |
| $\mathbf{E}\times(\nabla\times\mathbf{E}) = \frac{1}{2}\nabla(E^2) - (\mathbf{E}\cdot\nabla)\mathbf{E}$ | 맥스웰 변형력 텐서 |
| $\nabla\cdot(\nabla\times\mathbf{A}) = 0$ | 연속 방정식, 포인팅 벡터의 비유일성 |

#### 연습 — 둘째 항등식의 증명

$\mathbf{E}\times(\nabla\times\mathbf{E}) = \frac{1}{2}\nabla(E^2) - (\mathbf{E}\cdot\nabla)\mathbf{E}$를 지표 표기로 보이시오.

**풀이**

$$
\begin{aligned}
[\mathbf{E}\times(\nabla\times\mathbf{E})]_i
&= \varepsilon_{ijk}E_j\,\varepsilon_{kmn}\partial_mE_n \\
&= (\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm})E_j\partial_mE_n \\
&= E_j\partial_iE_j - E_j\partial_jE_i
\end{aligned}
$$

첫 항은 $E_j\partial_iE_j = \frac{1}{2}\partial_i(E_jE_j) = \frac{1}{2}\partial_i(E^2)$이고, 둘째 항은 $[(\mathbf{E}\cdot\nabla)\mathbf{E}]_i$이다. ∎

**의미** 이 항등식이 STEP 3 ⑤에서 로런츠 힘 밀도를 "어떤 텐서의 발산"으로 바꾸는 열쇠가 된다. $(\mathbf{E}\cdot\nabla)\mathbf{E}$와 $(\nabla\cdot\mathbf{E})\mathbf{E}$를 더하면 $\partial_j(E_iE_j)$로 묶이기 때문이다.

### 디딤돌 2. 보존 법칙의 적분형과 미분형

수학 도구 3 '발산 정리'에서 본 연속 방정식은 모든 보존 법칙의 공통 틀이다. 어떤 양의 밀도를 $\rho_X$, 그 양이 흐르는 선속(단위 시간·단위 넓이당 지나가는 양)을 $\mathbf{j}_X$, 단위 부피·단위 시간당 그 양이 생기는(또는 다른 형태로 바뀌는) 비율을 $s_X$라 하자. 고정된 부피 $\mathcal{V}$에 대해

$$
\frac{d}{dt}\int_\mathcal{V}\rho_X\,d\tau = -\oint_{\partial\mathcal{V}}\mathbf{j}_X\cdot d\mathbf{a} + \int_\mathcal{V}s_X\,d\tau
$$

이다. 이 단원에서 부피 요소는 $d\tau$, 바깥을 향하는 면 요소는 $d\mathbf{a}$로 쓴다($V$는 전위차에 남겨 둔다). 부피가 고정되어 있으므로 시간 미분을 적분 안으로 넣고, 발산 정리로 면적분을 부피 적분으로 바꾸면 모든 부피에서 성립해야 하므로 피적분 함수끼리 같다.

$$
\frac{\partial\rho_X}{\partial t} + \nabla\cdot\mathbf{j}_X = s_X
$$

| 보존되는 양 | 밀도 | 선속 | 원천 $s_X$ (다른 곳으로 넘어가는 비율) | 다루는 곳 |
|---|---|---|---|---|
| 전하 | $\rho$ | $\mathbf{J}$ | $0$ | ① |
| 장의 에너지 | $u$ | $\mathbf{S}$ | $-\mathbf{J}\cdot\mathbf{E}$ (전하의 에너지로) | ②~④ |
| 장의 운동량 ($i$ 성분) | $g_i$ | $-T_{ij}$ (텐서의 $i$행) | $-f_i$ (전하의 운동량으로) | ⑤~⑧ |
| 장의 각운동량 | $\boldsymbol{\ell} = \mathbf{r}\times\mathbf{g}$ | $-\mathbf{r}\times\mathsf{T}$ 꼴 | $-(\mathbf{r}\times\mathbf{f})$ (전하의 각운동량으로) | ⑨ |

> [!TIP]
> 💡 **두 가지 보존** — "전 우주의 전하 총량은 일정하다"는 **전역 보존**이다. 이것만으로는 한 곳에서 전하가 사라지고 동시에 멀리 떨어진 다른 곳에서 나타나는 것을 막지 못한다. 연속 방정식은 "사라진 만큼 경계를 **지나서** 나갔다"는 **국소 보존**이며 훨씬 강한 주장이다. 상대성 이론에서는 '동시에'가 관찰자마다 다르므로 물리적으로 의미 있는 보존은 국소 보존뿐이다. 장이 에너지와 운동량을 나른다고 말해야 하는 근본 이유가 여기에 있다.

<!-- fig:emag-7-global-local-conservation -->

### 디딤돌 3. 2계 텐서와 면에 걸리는 힘

수학 도구 9 ⑧ '텐서의 예 Ⅱ — 변형력·변형 텐서'에서 연속체의 **변형력 텐서**(stress tensor) $\sigma_{ij}$를 보았다. 법선이 $\hat{\mathbf{n}}$인 작은 면 $da$에 그 면 바깥쪽 물질이 안쪽 물질에 작용하는 힘은

$$
dF_i = \sigma_{ij}n_j\,da
$$

이다. 대각 성분은 면을 수직으로 당기거나(양수: 장력) 미는(음수: 압력) 힘, 비대각 성분은 면을 따라 미는 층밀림 힘이다. 압력 $p$인 정지 유체는 $\sigma_{ij} = -p\,\delta_{ij}$이다. 부피 $\mathcal{V}$의 물질 덩어리가 표면을 통해 받는 전체 힘은 발산 정리로

$$
F_i = \oint\sigma_{ij}n_j\,da = \int_\mathcal{V}\partial_j\sigma_{ij}\,d\tau
$$

이므로, **텐서의 발산 $\partial_j\sigma_{ij}$가 단위 부피당 힘**이다. 이 단원의 맥스웰 변형력 텐서도 똑같이 읽는다. 다른 점은 '바깥쪽 물질' 대신 '면 위의 전기장·자기장'이 힘을 전한다는 것이다.

#### 연습 — 유체 압력 텐서로 구하는 부력

밀도 $\rho_w$인 물 속에 잠긴 물체에서 압력은 $p(z) = p_0 - \rho_wgz$이다($z$는 위쪽). $\sigma_{ij} = -p\,\delta_{ij}$로 물체가 받는 힘을 구하시오.

**풀이** $F_i = \int\partial_j(-p\,\delta_{ij})\,d\tau = -\int\partial_ip\,d\tau$. $\partial_zp = -\rho_wg$이므로 $F_z = \rho_wg\mathcal{V}$, $F_x = F_y = 0$. 아르키메데스의 원리이다. 표면 위의 압력만 알면 물체 속을 몰라도 힘이 정해진다는 점이 핵심이며, ⑥에서 전하 분포 속을 몰라도 둘러싼 면의 장만으로 힘을 구하는 것과 같은 논리이다.

> [!NOTE]
> 이 단원은 맥스웰 방정식 네 개(전자기학 6에서 정리한 진공의 꼴)와 로런츠 힘 밀도 $\mathbf{f} = \rho\mathbf{E} + \mathbf{J}\times\mathbf{B}$에서 모든 것을 끌어낸다. $\varepsilon_0\mu_0 = 1/c^2$를 자주 쓰며, 상수는 $\varepsilon_0 = 8.854\times10^{-12}\ \mathrm{F/m}$, $\mu_0 = 4\pi\times10^{-7}\ \mathrm{N/A^2}$, $c = 2.998\times10^8\ \mathrm{m/s}$를 쓴다.

---

## STEP 3. 📘 핵심 개념

### ① 전하 보존과 연속 방정식 — 맥스웰 방정식 속에 이미 들어 있다

전자기학 4에서는 연속 방정식을 실험 사실(전하는 생기지도 없어지지도 않는다)로 받아들이고, 정상 전류에서 $\nabla\cdot\mathbf{J} = 0$으로 썼다. 이제 맥스웰 방정식 전체를 알았으므로 거꾸로 물을 수 있다. **연속 방정식은 맥스웰 방정식과 따로 세워야 하는 가정인가, 아니면 그 결과인가?**

#### 유도 — 앙페르–맥스웰 법칙의 발산

앙페르–맥스웰 법칙의 양변에 발산을 취한다. 회전의 발산은 항상 0이므로(디딤돌 1)

$$
0 = \nabla\cdot(\nabla\times\mathbf{B}) = \mu_0\nabla\cdot\mathbf{J} + \mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\cdot\mathbf{E})
$$

가우스 법칙 $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$를 넣으면

$$
\boxed{\;\frac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0\;}
$$

전하 보존은 맥스웰 방정식의 **결과**이다. 거꾸로 말하면, 맥스웰 방정식은 전하가 보존되지 않는 세계와는 양립할 수 없다. 변위 전류 항이 없던 앙페르 법칙은 $\nabla\cdot\mathbf{J} = 0$을 강요해, 충전되는 축전기처럼 한 점에 전하가 쌓이는 경우($\partial\rho/\partial t \ne 0$)를 다룰 수 없었다. 맥스웰의 수정은 실험 이전에 이 **수학적 일관성**에서 나왔다.

적분형은 디딤돌 2의 틀 그대로이다. 닫힌 면 안의 전하가 줄어드는 비율은 그 면을 지나 나가는 전류와 같다.

$$
\frac{dQ_\text{안}}{dt} = -\oint\mathbf{J}\cdot d\mathbf{a}
$$

#### 도체 속 전하의 완화

옴 법칙 $\mathbf{J} = \sigma\mathbf{E}$를 따르는 균일한 도체 내부에 어떤 이유로 전하 밀도 $\rho$가 생겼다고 하자. 연속 방정식과 가우스 법칙을 합치면

$$
\begin{aligned}\frac{\partial\rho}{\partial t} &= -\nabla\cdot(\sigma\mathbf{E}) = -\frac{\sigma}{\varepsilon_0}\rho \\
\Rightarrow\ \rho(\mathbf{r},t) &= \rho(\mathbf{r},0)\,e^{-t/\tau},\quad \tau = \frac{\varepsilon_0}{\sigma}\end{aligned}
$$

내부 전하는 제자리에서 지수적으로 사라지고(전하가 표면으로 옮겨 간다), 정전 평형에서 도체 내부의 $\rho = 0$이라는 전자기학 1의 결론이 '얼마나 빨리' 이루어지는지까지 알려 준다. 유전율 $\varepsilon$인 물질이면 $\tau = \varepsilon/\sigma$이다.

| 물질 | 전도도 $\sigma$ (S/m) | 상대 유전율 | 완화 시간 $\tau = \varepsilon/\sigma$ |
|---|---|---|---|
| 구리 | $5.96\times10^7$ | (1로 둠) | $1.5\times10^{-19}\ \mathrm{s}$ (이 모형의 값, 아래 주의) |
| 바닷물 | 약 5 | 약 80 | 약 $10^{-10}\ \mathrm{s}$ |
| 순수한 물 | 약 $5.5\times10^{-6}$ | 약 80 | 약 $10^{-4}\ \mathrm{s}$ |
| 절연유 (가정한 값) | $1\times10^{-12}$ | 2.2 | 약 20 s |

> [!WARNING]
> 구리의 $10^{-19}\ \mathrm{s}$는 옴 법칙을 그 시간 규모까지 믿었을 때의 값이다. 실제 금속에서 옴 법칙은 전자의 충돌 시간(구리에서 약 $2.5\times10^{-14}\ \mathrm{s}$)보다 짧은 시간에서는 성립하지 않으므로, 실제 완화는 그 정도 규모의 시간과 플라스마 진동으로 정해진다. 결론("좋은 도체 속에서는 사실상 즉시 사라진다")은 그대로이다. 이 문제는 「전자기파」의 도체 속 파동에서 다시 만난다.

#### 예제 1 — 바닷물 속 전하의 완화

바닷물의 전도도를 $\sigma = 4.8\ \mathrm{S/m}$, 상대 유전율을 80이라 하자. (1) 바닷물 속에 생긴 전하가 처음 값의 $1\ \%$로 줄어드는 시간을 구하시오. (2) 진동수 $1\ \mathrm{MHz}$인 전파의 한 주기와 비교하고, 이 결과가 바닷물 속 전파 통신에 대해 말해 주는 것을 쓰시오.

**풀이**
(1) $\tau = \dfrac{80\times8.854\times10^{-12}}{4.8} = 1.48\times10^{-10}\ \mathrm{s}$. $e^{-t/\tau} = 0.01$에서 $t = \tau\ln100 = 4.61\tau = 6.8\times10^{-10}\ \mathrm{s}$.
(2) 1 MHz의 주기는 $10^{-6}\ \mathrm{s}$로 $\tau$보다 약 $10^4$배 길다. 전파가 바닷물 속에 전하 분포를 만들려 해도 반 주기도 되기 전에 전류가 흘러 지워 버린다. 즉 이 진동수에서 바닷물은 **좋은 도체**처럼 행동해 전파를 빠르게 흡수한다. 잠수함과의 통신에 아주 낮은 진동수의 전파를 쓰는 까닭이며, 「전자기파」의 표피 깊이로 정량화된다.
- 점검: $\tau$의 차원은 $(\mathrm{F/m})/(\mathrm{S/m}) = \mathrm{F/S} = \mathrm{F\cdot\Omega} = \mathrm{s}$로 맞다.

#### 예제 2 — 새는 매질 속 대전된 구: 전류는 흐르는데 자기장이 없다

반지름 $a$인 도체 구에 전하 $Q_0$를 주고, 유전율 $\varepsilon$, 전도도 $\sigma$인 균일한 매질(약하게 전도하는 절연유) 속에 놓았다. (1) 구의 전하 $Q(t)$를 구하시오. (2) 매질 속에 흐르는 전도 전류가 만드는 자기장을 구하고, 그 결과를 앙페르–맥스웰 법칙으로 설명하시오. (3) $\varepsilon = 2.2\varepsilon_0$, $\sigma = 1.0\times10^{-12}\ \mathrm{S/m}$이면 전하가 반으로 주는 시간은?

**풀이**
(1) 매질 속 $r > a$에서 가우스 법칙으로 $\mathbf{E} = \dfrac{Q(t)}{4\pi\varepsilon r^2}\hat{\mathbf{r}}$이고 $\mathbf{J} = \sigma\mathbf{E}$이다. 구에서 나가는 전체 전류는 $\oint\mathbf{J}\cdot d\mathbf{a} = \sigma Q/\varepsilon$이므로 적분형 연속 방정식에서

$$
\frac{dQ}{dt} = -\frac{\sigma}{\varepsilon}Q \quad\Rightarrow\quad Q(t) = Q_0e^{-\sigma t/\varepsilon}
$$

(2) 대칭성 때문에 자기장은 있더라도 $\hat{\mathbf{r}}$ 방향이어야 하는데, $\nabla\cdot\mathbf{B} = 0$과 구대칭이 함께 성립하려면 $B_r \propto 1/r^2$인 홀극 장뿐이고 그런 장은 없으므로 $\mathbf{B} = 0$이다. 앙페르–맥스웰 법칙으로 확인하면, 전도 전류와 변위 전류의 합이

$$
\mathbf{J} + \varepsilon\frac{\partial\mathbf{E}}{\partial t} = \frac{\hat{\mathbf{r}}}{4\pi r^2}\left(\frac{\sigma}{\varepsilon}Q + \dot{Q}\right) = 0
$$

으로 **모든 점에서 정확히 상쇄**된다. 자기장의 원천인 '전체 전류'가 0이다.
(3) $\tau = \varepsilon/\sigma = 2.2\times8.854\times10^{-12}/1.0\times10^{-12} = 19.5\ \mathrm{s}$, 반감 시간 $\tau\ln2 = 13.5\ \mathrm{s}$.

**의미** 전도 전류만 보고 비오–사바르 법칙을 쓰면 "자기장이 있다"는 틀린 답을 얻는다. 변위 전류는 진짜 전하의 흐름은 아니지만 자기장의 원천으로는 전도 전류와 동등하다. 자기장이 0이므로 이 계에서는 포인팅 벡터도 0이다. 장의 에너지는 흘러가지 않고 **제자리에서** 줄 열로 바뀐다(실력 다지기 13에서 축전기로 다시 확인).

#### ✔ 바로 확인

1. (O/X) 연속 방정식은 맥스웰 방정식과 독립적으로 따로 가정해야 하는 법칙이다.
2. 빈칸: 균일한 도체 내부에 생긴 전하 밀도는 시간 상수 $\tau = (\quad)$로 지수적으로 사라진다.
3. 반지름 $R$인 구면 안의 전하가 $2.0\ \mathrm{mC/s}$의 비율로 줄고 있다. 구면을 지나 바깥으로 나가는 전체 전류는?

<details>
<summary>정답</summary>

1. X — 앙페르–맥스웰 법칙의 발산과 가우스 법칙에서 유도된다.
2. $\varepsilon_0/\sigma$ (유전체이면 $\varepsilon/\sigma$)
3. $2.0\ \mathrm{mA}$ — $\oint\mathbf{J}\cdot d\mathbf{a} = -dQ_\text{안}/dt$.

</details>

### ② 포인팅 정리 — 에너지 보존의 국소 꼴

전자기학 1과 6에서 정전기장과 정자기장을 만드는 데 드는 일을 계산해, 장의 에너지가

$$
U_\text{장} = \int\left(\frac{\varepsilon_0}{2}E^2 + \frac{1}{2\mu_0}B^2\right)d\tau
$$

임을 보았다. 그런데 이 결론은 정적인 배치에 대한 것이었다. 장이 시간에 따라 변할 때도 이 식이 에너지인가? 에너지가 한 곳에서 다른 곳으로 옮겨 갈 때 그 사이 공간에서는 무슨 일이 일어나는가? 이 질문에 답하는 것이 영국의 물리학자 포인팅(Poynting)이 1884년에 발표한 **포인팅 정리**(Poynting's theorem)이다. 유도는 네 단계이다. 로런츠 힘이 하는 일에서 출발해 $\mathbf{J}$를 없애고 장만 남긴다.

| 단계 | 하는 일 | 쓰는 식 | 얻는 것 |
|---|---|---|---|
| 1 | 장이 전하에 하는 일률을 쓴다 | 로런츠 힘(자기력은 일을 하지 않음) | $\int_\mathcal{V}\mathbf{E}\cdot\mathbf{J}\,d\tau$ |
| 2 | $\mathbf{J}$를 장으로 바꾼다 | 앙페르–맥스웰 법칙 | $\frac{\varepsilon_0}{2}E^2$의 시간 미분과 $\mathbf{E}\cdot(\nabla\times\mathbf{B})$ |
| 3 | $\mathbf{E}\cdot(\nabla\times\mathbf{B})$를 바꾼다 | 벡터 항등식, 패러데이 법칙 | $\frac{1}{2\mu_0}B^2$의 시간 미분과 $\nabla\cdot(\mathbf{E}\times\mathbf{B})$ |
| 4 | 모아서 $u$와 $\mathbf{S}$를 정의한다 | 발산 정리(적분형) | 포인팅 정리의 미분형과 적분형 |

#### 유도 1단계 — 장이 전하에 하는 일

부피 $\mathcal{V}$ 안의 전하 분포 $\rho$, 전류 분포 $\mathbf{J}$를 생각하자. 짧은 시간 $dt$ 동안 전하 $q$가 $\mathbf{v}\,dt$만큼 움직일 때 로런츠 힘이 하는 일은

$$
\mathbf{F}\cdot d\mathbf{l} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})\cdot\mathbf{v}\,dt = q\mathbf{E}\cdot\mathbf{v}\,dt
$$

이다. 자기력은 속도에 수직이므로 일을 하지 않는다. 전하를 밀도로 바꾸면 $q\mathbf{v} \to \rho\mathbf{v}\,d\tau = \mathbf{J}\,d\tau$이므로, 장이 부피 속 전하에 하는 일률은

$$
\frac{dW}{dt} = \int_\mathcal{V}\mathbf{E}\cdot\mathbf{J}\,d\tau
$$

이다. $\mathbf{E}\cdot\mathbf{J}$는 **장이 단위 부피의 전하에 단위 시간당 넘겨주는 에너지**이다. 저항 속에서는 줄 열($\mathbf{J}\cdot\mathbf{E} = J^2/\sigma$)이 되고, 전지 속처럼 전류가 전기장을 거슬러 흐르는 곳에서는 음수가 되어(전하가 장에 에너지를 준다) 화학 에너지가 장의 에너지로 바뀐다.

#### 유도 2단계 — $\mathbf{J}$를 장으로 바꾸기

앙페르–맥스웰 법칙에서 $\mathbf{J} = \dfrac{1}{\mu_0}\nabla\times\mathbf{B} - \varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$이므로

$$
\mathbf{E}\cdot\mathbf{J} = \frac{1}{\mu_0}\mathbf{E}\cdot(\nabla\times\mathbf{B}) - \varepsilon_0\mathbf{E}\cdot\frac{\partial\mathbf{E}}{\partial t}
$$

둘째 항은 $\varepsilon_0\mathbf{E}\cdot\partial_t\mathbf{E} = \dfrac{\partial}{\partial t}\left(\dfrac{\varepsilon_0}{2}E^2\right)$이다.

#### 유도 3단계 — 벡터 항등식과 패러데이 법칙

첫째 항은 디딤돌 1의 항등식 $\nabla\cdot(\mathbf{E}\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{E}) - \mathbf{E}\cdot(\nabla\times\mathbf{B})$로 바꾼다.

$$
\mathbf{E}\cdot(\nabla\times\mathbf{B}) = \mathbf{B}\cdot(\nabla\times\mathbf{E}) - \nabla\cdot(\mathbf{E}\times\mathbf{B})
$$

여기에 패러데이 법칙 $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$를 넣으면 $\mathbf{B}\cdot(\nabla\times\mathbf{E}) = -\mathbf{B}\cdot\partial_t\mathbf{B} = -\dfrac{\partial}{\partial t}\left(\dfrac{B^2}{2}\right)$이다.

#### 유도 4단계 — 정리

세 단계를 모으면

$$
\mathbf{E}\cdot\mathbf{J} = -\frac{\partial}{\partial t}\left(\frac{\varepsilon_0}{2}E^2 + \frac{1}{2\mu_0}B^2\right) - \frac{1}{\mu_0}\nabla\cdot(\mathbf{E}\times\mathbf{B})
$$

이다. **전자기 에너지 밀도** $u$와 **포인팅 벡터** $\mathbf{S}$를

$$
u = \frac{\varepsilon_0}{2}E^2 + \frac{1}{2\mu_0}B^2,
\qquad
\mathbf{S} = \frac{1}{\mu_0}\mathbf{E}\times\mathbf{B}
$$

로 정의하면 미분형과(부피 $\mathcal{V}$에 대해 적분하고 발산 정리를 쓴) 적분형이 나온다.

$$
\boxed{\;\frac{\partial u}{\partial t} + \nabla\cdot\mathbf{S} = -\mathbf{J}\cdot\mathbf{E}\;}
$$

$$
\frac{dW}{dt} = -\frac{d}{dt}\int_\mathcal{V}u\,d\tau - \oint_{\partial\mathcal{V}}\mathbf{S}\cdot d\mathbf{a}
$$

| 항 | 뜻 | 단위 |
|---|---|---|
| $dW/dt = \int\mathbf{J}\cdot\mathbf{E}\,d\tau$ | 부피 속 전하가 받는 일률(역학적 에너지·열로) | W |
| $-\frac{d}{dt}\int u\,d\tau$ | 부피 속 장의 에너지가 줄어드는 비율 | W |
| $-\oint\mathbf{S}\cdot d\mathbf{a}$ | 표면을 지나 **들어오는** 장의 에너지 일률 | W |
| $\mathbf{S}$ | 단위 시간에 단위 넓이를 지나는 에너지(에너지 선속 밀도) | $\mathrm{W/m^2}$ |

말로 하면 "전하가 받은 에너지 = 장의 에너지 감소 + 표면으로 들어온 에너지"이다. 디딤돌 2의 표와 같이, 에너지는 장과 전하 사이를 오가며 공간을 **연속적으로** 흐른다. 이것이 정적인 경우의 에너지 식을 시간에 따라 변하는 장으로 넓혀도 된다는 근거이기도 하다. $u$를 에너지 밀도로 보아야 보존 법칙이 국소 꼴로 닫힌다.

> [!IMPORTANT]
> **유도에 쓴 것**은 맥스웰 방정식 두 개(패러데이, 앙페르–맥스웰)와 로런츠 힘뿐이다. 포인팅 정리는 새로운 법칙이 아니라 이미 아는 법칙에서 나온 **정리**이며, 에너지 보존이 전자기 이론 안에서 자동으로 지켜진다는 것을 보여 준다.

**해석상의 주의 — $\mathbf{S}$는 하나로 정해지지 않는다.** 포인팅 정리에 들어가는 것은 $\nabla\cdot\mathbf{S}$와 닫힌 면에서의 $\oint\mathbf{S}\cdot d\mathbf{a}$뿐이다. 임의의 벡터장 $\mathbf{F}$에 대해 $\mathbf{S}' = \mathbf{S} + \nabla\times\mathbf{F}$도 $\nabla\cdot\mathbf{S}' = \nabla\cdot\mathbf{S}$를 만족하므로 같은 정리를 준다. 측정할 수 있는 것은 닫힌 면을 지나는 전체 에너지 흐름이고, "이 한 점에서 에너지가 정확히 이 방향으로 흐른다"는 말에는 약간의 규약이 섞여 있다. 그래도 $\mathbf{E}\times\mathbf{B}/\mu_0$를 고르는 데에는 강한 이유가 있다. 장의 운동량 밀도가 $\mathbf{S}/c^2$로 결정되어야 하고(⑤), 상대성 이론의 에너지–운동량 텐서(STEP 5)가 이 선택을 요구한다. 이 책에서는 늘 $\mathbf{S} = \mathbf{E}\times\mathbf{B}/\mu_0$를 쓴다.

**물질 속의 포인팅 정리.** 선형 매질에서는 물질 속 맥스웰 방정식($\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$)으로 같은 유도를 반복해 같은 꼴의 정리를 얻는다. 매질의 $u$는 편극·자기화에 저장된 에너지까지 포함한 값이고, 진공에서는 앞의 식과 같아진다.

| 양 | 진공 | 선형·분산 없는 매질 |
|---|---|---|
| 정리 | $\partial u/\partial t + \nabla\cdot\mathbf{S} = -\mathbf{J}\cdot\mathbf{E}$ | $\partial u/\partial t + \nabla\cdot\mathbf{S} = -\mathbf{J}_f\cdot\mathbf{E}$ |
| $u$ | $\frac{\varepsilon_0}{2}E^2 + \frac{1}{2\mu_0}B^2$ | $\frac{1}{2}(\mathbf{E}\cdot\mathbf{D} + \mathbf{B}\cdot\mathbf{H})$ |
| $\mathbf{S}$ | $\frac{1}{\mu_0}\mathbf{E}\times\mathbf{B}$ | $\mathbf{E}\times\mathbf{H}$ |

#### 예제 3 — 축전기를 자석 사이에 놓으면 에너지가 흐르는가

평행판 축전기 사이에 연직 방향의 균일한 전기장 $E = 1.0\times10^5\ \mathrm{V/m}$가 있고, 이 축전기를 전자석의 틈에 넣어 수평 방향의 균일한 자기장 $B = 0.50\ \mathrm{T}$를 겹쳤다. 모든 것은 정지해 있다. (1) 축전기 사이에서 포인팅 벡터의 크기와 방향을 구하시오. (2) 이 공간에서 에너지가 쌓이거나 줄어드는가? (3) 이 결과를 어떻게 해석해야 하는가?

**풀이**
(1) $\mathbf{E}\perp\mathbf{B}$이므로 $S = \dfrac{EB}{\mu_0} = \dfrac{(1.0\times10^5)(0.50)}{4\pi\times10^{-7}} = 4.0\times10^{10}\ \mathrm{W/m^2}$, 방향은 $\mathbf{E}\times\mathbf{B}$ 방향(연직 아래 × 오른쪽 = 지면에서 나오는 쪽, 즉 두 장 모두에 수직)이다. 햇빛 세기의 약 3천만 배라는 엄청난 값이다.
(2) 장은 시간에 따라 변하지 않으므로 $\partial u/\partial t = 0$이고, 전류도 없으므로 $\mathbf{J}\cdot\mathbf{E} = 0$이다. 포인팅 정리에서 $\nabla\cdot\mathbf{S} = 0$이다. 어떤 닫힌 면에서도 들어오는 만큼 나간다. 에너지는 쌓이지도 줄지도 않는다.
(3) 정적인 장에서는 $\mathbf{S}$가 발산 없는 **닫힌 고리**를 이루며 순환한다(축전기 가장자리의 비균일한 장에서 휘어 돌아온다). 아무 데서도 에너지를 꺼내 쓸 수 없으므로 이 순환은 에너지 수지에 아무 영향이 없다. 그렇다고 의미가 없는 것은 아니다. ⑦에서 보듯 이 순환하는 $\mathbf{S}$는 **운동량**을 품고 있으며, 축전기를 방전시키면 그 운동량이 실제로 물체에 전해진다.

<!-- fig:emag-7-q-static-poynting -->

#### ✔ 바로 확인

1. (O/X) 자기장은 전하에 일을 하지 않으므로 포인팅 정리의 $\mathbf{J}\cdot\mathbf{E}$ 항에 자기장은 나타나지 않는다.
2. 빈칸: 포인팅 정리의 미분형은 $\partial u/\partial t + (\quad) = -\mathbf{J}\cdot\mathbf{E}$이다.
3. 전지 내부처럼 전류가 전기장 반대 방향으로 흐르는 곳에서 $\mathbf{J}\cdot\mathbf{E}$의 부호와 그 뜻은?

<details>
<summary>정답</summary>

1. O — 자기력 $q\mathbf{v}\times\mathbf{B}$는 속도에 수직이다. 자기장은 $u$와 $\mathbf{S}$에만 나타난다.
2. $\nabla\cdot\mathbf{S}$
3. 음수 — 전하(화학 반응)가 장에 에너지를 넘겨준다. 전지는 장의 에너지가 솟아나는 원천이다.

</details>

### ③ 전류가 흐르는 도선 — 에너지는 옆면으로 들어온다

포인팅 정리를 가장 평범한 회로, 직류가 흐르는 저항선에 적용해 보자. 결과는 처음 보면 놀랍지만 계산은 간단하다.

#### 유도 — 곧은 저항선

반지름 $a$, 길이 $L$, 저항 $R$인 곧은 도선에 직류 $I$가 흐르고, 양 끝의 전위차가 $V = IR$이다. 도선 축을 $z$축으로, 전류 방향을 $+z$로 잡는다.

1. **도선 속 전기장**: 균일한 도선에서 전류 밀도가 고르므로 $\mathbf{E} = (V/L)\hat{\mathbf{z}}$이다.
2. **표면 바로 바깥의 전기장**: 경계에서 전기장의 접선 성분은 연속이다(전자기학 1 '경계면에서의 조건'). 따라서 표면 바로 바깥에도 $E_z = V/L$인 성분이 있다. (도선 표면에 분포한 전하가 지름 방향 성분도 만들지만, 그 성분은 아래 결과에 기여하지 않는다.)
3. **표면의 자기장**: 앙페르 법칙으로 $\mathbf{B} = \dfrac{\mu_0I}{2\pi a}\hat{\boldsymbol{\phi}}$.
4. **포인팅 벡터**: $\hat{\mathbf{z}}\times\hat{\boldsymbol{\phi}} = -\hat{\mathbf{s}}$($\hat{\mathbf{s}}$는 축에서 멀어지는 원통 좌표 단위 벡터)이므로

$$
\mathbf{S} = \frac{1}{\mu_0}\cdot\frac{V}{L}\cdot\frac{\mu_0I}{2\pi a}\,(-\hat{\mathbf{s}}) = -\frac{VI}{2\pi aL}\,\hat{\mathbf{s}}
$$

$\mathbf{S}$는 **도선 축을 향해 안쪽으로** 들어간다. (지름 방향 전기장 성분 $E_s$는 $E_s\hat{\mathbf{s}}\times\hat{\boldsymbol{\phi}} \propto \hat{\mathbf{z}}$, 즉 도선과 나란한 흐름을 만들 뿐 옆면을 뚫고 들어가지 않는다.)

5. **옆면 전체로 들어오는 일률**:

$$
P_\text{들어옴} = \frac{VI}{2\pi aL}\times2\pi aL = VI = I^2R
$$

정확히 줄 열과 같다. 장의 에너지는 시간에 따라 변하지 않으므로($\partial u/\partial t = 0$) 포인팅 정리 그대로 "옆면으로 들어온 에너지 = 도선 속에서 열로 바뀐 에너지"이다. 결과가 $a$와 $L$에 무관하다는 점도 눈여겨보자.

도선 속 반지름 $s < a$인 원통에 대해서도 같은 계산을 하면 $B = \mu_0Is/(2\pi a^2)$이므로 들어오는 일률은 $VI\,s^2/a^2$, 즉 그 원통 속에서 생기는 줄 열과 같다. 에너지는 표면에서 축 쪽으로 스며들면서 조금씩 열로 바뀐다.

<!-- fig:emag-7-wire-poynting -->

#### 회로 전체에서 본 에너지의 길

전지와 저항, 그리고 저항이 거의 없는 도선으로 된 회로를 보자.

| 위치 | $\mathbf{J}\cdot\mathbf{E}$ | 포인팅 벡터 |
|---|---|---|
| 전지 내부 | 음수(전류가 전기장을 거슬러 흐른다) | 전지 옆면에서 **바깥으로** 나간다 |
| 저항이 거의 없는 도선 | 거의 0(도선 속 $E \approx 0$) | 표면의 접선 전기장이 거의 0이므로 옆면으로 거의 들어가지 않고, 도선과 나란히 바깥 공간을 흐른다 |
| 저항 | 양수(줄 열) | 바깥 공간에서 옆면을 뚫고 **안으로** 들어간다 |

<!-- fig:emag-7-circuit-energy-flow -->

에너지는 도선 속이 아니라 **도선 사이와 주변의 공간**을 지나 전지에서 저항으로 간다. 도선의 표면 전하가 그 공간의 전기장을, 전류가 자기장을 만들어 '에너지의 길'을 안내한다. 스위치를 켜는 순간 전구가 곧 빛나는 것은 전자가 이동해야 해서가 아니라 이 장의 배치가 빛의 속력에 가까운 빠르기로 회로를 따라 자리 잡기 때문이다.

#### 예제 4 — 전기난로 니크롬선

전기난로의 니크롬선이 $220\ \mathrm{V}$에서 $1.00\ \mathrm{kW}$를 낸다. 선의 길이는 $5.0\ \mathrm{m}$, 반지름은 $0.25\ \mathrm{mm}$이다(곧게 편 것으로 본다). (1) 선 속의 전기장, (2) 선 표면의 자기장, (3) 표면의 포인팅 벡터의 크기를 구하고, (4) 옆면 전체로 들어오는 일률이 $1.00\ \mathrm{kW}$임을 확인하시오.

**풀이**
(1) $E = V/L = 220/5.0 = 44\ \mathrm{V/m}$
(2) $I = P/V = 4.55\ \mathrm{A}$, $B = \dfrac{\mu_0I}{2\pi a} = \dfrac{(2\times10^{-7})(4.55)}{2.5\times10^{-4}} = 3.6\times10^{-3}\ \mathrm{T}$
(3) $S = \dfrac{EB}{\mu_0} = \dfrac{44\times3.64\times10^{-3}}{4\pi\times10^{-7}} = 1.27\times10^5\ \mathrm{W/m^2}$, 방향은 축을 향해 안쪽
(4) 옆면 넓이 $2\pi aL = 2\pi(2.5\times10^{-4})(5.0) = 7.85\times10^{-3}\ \mathrm{m^2}$, $SA = 1.27\times10^5\times7.85\times10^{-3} = 1.00\times10^3\ \mathrm{W}$ ✓
- 점검: 식으로는 $SA = \dfrac{VI}{2\pi aL}\cdot2\pi aL = VI$로 정확히 맞는다. 선을 가늘게 하면 $S$는 커지지만 넓이가 줄어 곱은 그대로이다.

#### 예제 5 — 동축 케이블이 나르는 에너지

안쪽 도체 반지름 $a = 0.50\ \mathrm{mm}$, 바깥 도체 안쪽 반지름 $b = 2.0\ \mathrm{mm}$인 동축 케이블의 한쪽 끝에 전지($V = 100\ \mathrm{V}$), 다른 쪽 끝에 부하 저항을 연결해 전류 $I = 2.0\ \mathrm{A}$가 흐른다(도체의 저항은 무시). (1) 두 도체 사이의 $\mathbf{E}$, $\mathbf{B}$, $\mathbf{S}$를 $s$의 함수로 구하시오. (2) 두 도체 사이 고리 모양 단면을 지나는 전체 일률을 구하시오. (3) $s = a$와 $s = b$에서 $S$를 비교하시오.

**풀이**
(1) 안쪽 도체의 단위 길이당 전하를 $\lambda$라 하면 $E = \lambda/(2\pi\varepsilon_0s)$이고, 전위차 $V = \int_a^bE\,ds = \dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{b}{a}$이므로

$$
\begin{aligned}\mathbf{E} &= \frac{V}{s\ln(b/a)}\hat{\mathbf{s}},\quad \mathbf{B} = \frac{\mu_0I}{2\pi s}\hat{\boldsymbol{\phi}}, \\
\mathbf{S} &= \frac{VI}{2\pi s^2\ln(b/a)}\hat{\mathbf{z}}\end{aligned}
$$

($\hat{\mathbf{s}}\times\hat{\boldsymbol{\phi}} = \hat{\mathbf{z}}$, 전지에서 부하 쪽.) 케이블 바깥($s > b$)에서는 알짜 전하와 알짜 전류가 모두 0이므로 $\mathbf{E} = \mathbf{B} = 0$, $\mathbf{S} = 0$이다.
(2) $P = \displaystyle\int_a^b\frac{VI}{2\pi s^2\ln(b/a)}2\pi s\,ds = \frac{VI}{\ln(b/a)}\ln\frac{b}{a} = VI = 200\ \mathrm{W}$
(3) $S(a) = \dfrac{100\times2.0}{2\pi(5.0\times10^{-4})^2\ln4} = 9.2\times10^7\ \mathrm{W/m^2}$, $S(b) = 5.7\times10^6\ \mathrm{W/m^2}$. $S \propto 1/s^2$이므로 $(b/a)^2 = 16$배 차이가 난다.

**의미** 200 W는 구리 도체 속이 아니라 **두 도체 사이의 절연체**(폴리에틸렌 등)를 지나간다. 에너지 흐름은 안쪽 도체 근처에 몰려 있다. 바깥으로 장이 새지 않으므로 동축 케이블은 에너지와 신호를 손실과 간섭 없이 나르는 데 유리하다. 도체에 저항이 있으면 도체 표면에 작은 축 방향 전기장이 생겨 $\mathbf{S}$가 도체 쪽으로 아주 조금 기울고, 그만큼이 도체 속 줄 열이 된다(실력 다지기 12).

<!-- fig:emag-7-coax-energy-density -->

#### ✔ 바로 확인

1. (O/X) 직류 저항선에서 줄 열로 바뀌는 에너지는 도선의 양 끝 단면을 지나 들어온다.
2. 저항 $R$인 도선에 전류 $I$가 흐를 때 옆면 전체로 들어오는 포인팅 벡터의 선속은?
3. 동축 케이블에서 두 도체 사이의 포인팅 벡터는 축으로부터의 거리 $s$의 몇 제곱에 반비례하는가?

<details>
<summary>정답</summary>

1. X — 옆면을 지나 지름 방향으로 들어온다.
2. $I^2R$ ($= VI$)
3. 2제곱 — $E \propto 1/s$, $B \propto 1/s$이므로 $S \propto 1/s^2$.

</details>

### ④ 충전되는 축전기와 전류가 늘어나는 솔레노이드 — 에너지는 어디로 들어가 쌓이는가

③에서는 장이 변하지 않았다. 이제 장의 에너지 자체가 늘어나는 두 경우를 보자. 축전기는 전기 에너지 $\frac{1}{2}CV^2$를, 솔레노이드는 자기 에너지 $\frac{1}{2}LI^2$을 쌓는다. 그 에너지는 도선을 따라 들어오는가, 옆에서 들어오는가?

#### 유도 1 — 충전되는 원형 평행판 축전기

반지름 $R$인 원판 두 장이 간격 $d$($d \ll R$)로 놓여 있고, 전류 $I$로 천천히 충전되고 있다. 판의 전하를 $Q(t)$, 가장자리 효과는 무시한다. 축을 $z$로, 양전하가 쌓이는 판에서 음전하가 쌓이는 판을 향하는 방향을 $+\hat{\mathbf{z}}$로 잡는다.

1. **전기장**: $\mathbf{E} = \dfrac{Q}{\varepsilon_0\pi R^2}\hat{\mathbf{z}}$, 따라서 $\dfrac{\partial E}{\partial t} = \dfrac{I}{\varepsilon_0\pi R^2}$.
2. **자기장**: 판 사이에는 전도 전류가 없고 변위 전류만 있다. 축에서 거리 $s$($< R$)인 원에 앙페르–맥스웰 법칙을 쓰면

$$
\begin{aligned}B\cdot2\pi s &= \mu_0\varepsilon_0\frac{d}{dt}(E\pi s^2) \\
\Rightarrow\ \mathbf{B} &= \frac{\mu_0\varepsilon_0s}{2}\frac{\partial E}{\partial t}\hat{\boldsymbol{\phi}} = \frac{\mu_0Is}{2\pi R^2}\hat{\boldsymbol{\phi}}\end{aligned}
$$

3. **포인팅 벡터**: $\hat{\mathbf{z}}\times\hat{\boldsymbol{\phi}} = -\hat{\mathbf{s}}$이므로

$$
\mathbf{S} = -\frac{1}{\mu_0}EB\,\hat{\mathbf{s}} = -\frac{\varepsilon_0s}{2}E\frac{\partial E}{\partial t}\hat{\mathbf{s}}
$$

판 사이 공간으로 **옆에서 축을 향해** 들어온다.

4. **반지름 $s$, 높이 $d$인 원통으로 들어오는 일률**:

$$
P_\text{들어옴} = \frac{\varepsilon_0s}{2}E\frac{\partial E}{\partial t}\cdot2\pi sd = \frac{\partial}{\partial t}\left(\frac{\varepsilon_0}{2}E^2\right)\cdot\pi s^2d
$$

오른쪽은 그 원통 속 전기 에너지의 증가율이다. $s = R$로 놓으면 $\dfrac{d}{dt}\left(\dfrac{Q^2}{2C}\right)$($C = \varepsilon_0\pi R^2/d$)이고, 이는 $VI$와 같다. 에너지는 **도선을 따라 판으로 들어가는 것이 아니라, 판 사이 틈의 옆면에서 들어와** 쌓인다. 방전할 때는 $\partial E/\partial t < 0$이므로 $\mathbf{S}$가 바깥을 향해 에너지가 옆으로 빠져나간다.

> [!NOTE]
> 이 계산은 **준정적 근사**이다. 전류가 변하면 $\mathbf{B}$도 시간에 따라 변해 유도 전기장이 $\mathbf{E}$를 조금 고치고, 그 고친 $\mathbf{E}$가 다시 $\mathbf{B}$를 고친다. 이 보정은 $(\omega R/c)^2$ 정도로, 전류가 변하는 시간에 빛이 판을 가로지르는 시간이 아주 짧으면 무시할 수 있다(전자기학 6 '준정적 근사와 회로').

<!-- fig:emag-7-charging-capacitor -->

#### 예제 6 — 충전 중인 축전기의 옆면

반지름 $R = 5.0\ \mathrm{cm}$, 간격 $d = 2.0\ \mathrm{mm}$인 원형 평행판 축전기를 충전하는 중, 어느 순간 판 사이 전압이 $100\ \mathrm{V}$, 전류가 $50\ \mathrm{mA}$였다. (1) 전기 용량과 판의 전하, (2) 판 가장자리($s = R$)에서 $E$, $B$, $S$, (3) 옆면 전체로 들어오는 일률을 구하고 $VI$와 비교하시오.

**풀이**
(1) $C = \dfrac{\varepsilon_0\pi R^2}{d} = \dfrac{(8.854\times10^{-12})\pi(0.050)^2}{2.0\times10^{-3}} = 3.48\times10^{-11}\ \mathrm{F} = 34.8\ \mathrm{pF}$, $Q = CV = 3.48\times10^{-9}\ \mathrm{C}$
(2) $E = V/d = 5.0\times10^4\ \mathrm{V/m}$, $B = \dfrac{\mu_0I}{2\pi R} = \dfrac{(2\times10^{-7})(0.050)}{0.050} = 2.0\times10^{-7}\ \mathrm{T}$,
$S = \dfrac{EB}{\mu_0} = \dfrac{(5.0\times10^4)(2.0\times10^{-7})}{4\pi\times10^{-7}} = 7.96\times10^3\ \mathrm{W/m^2}$
(3) 옆면 넓이 $2\pi Rd = 6.28\times10^{-4}\ \mathrm{m^2}$, $P = 7.96\times10^3\times6.28\times10^{-4} = 5.0\ \mathrm{W} = VI$ ✓
- 점검: $\dfrac{d}{dt}\left(\dfrac{1}{2}CV^2\right) = CV\dfrac{dV}{dt} = V\cdot\dfrac{dQ}{dt} = VI$. 자기장이 지구 자기장의 $1/250$ 정도로 아주 약한데도 전기장이 커서 상당한 에너지 흐름이 생긴다.

#### 유도 2 — 전류가 늘어나는 긴 솔레노이드

감은 수 밀도 $n$, 반지름 $R$, 길이 $l$인 긴 솔레노이드의 전류 $I(t)$가 늘고 있다. 축을 $z$, 전류가 $+\hat{\boldsymbol{\phi}}$ 방향으로 감겨 있어 $\mathbf{B} = \mu_0nI\hat{\mathbf{z}}$인 경우를 보자.

1. **유도 전기장**: 반지름 $s \le R$인 원에 패러데이 법칙을 쓰면 $E_\phi\cdot2\pi s = -\dfrac{d}{dt}(B\pi s^2)$이므로

$$
\mathbf{E} = -\frac{s}{2}\mu_0n\frac{dI}{dt}\hat{\boldsymbol{\phi}}
$$

전류가 늘 때 유도 전기장은 전류와 **반대** 방향으로 돈다(렌츠 법칙).

2. **포인팅 벡터**: $(-\hat{\boldsymbol{\phi}})\times\hat{\mathbf{z}} = -\hat{\mathbf{s}}$이므로

$$
\mathbf{S} = \frac{1}{\mu_0}\cdot\frac{s}{2}\mu_0n\dot{I}\cdot\mu_0nI\,(-\hat{\mathbf{s}}) = -\frac{\mu_0n^2sI\dot{I}}{2}\hat{\mathbf{s}}
$$

역시 **옆면에서 안쪽으로** 들어온다.

3. **반지름 $R$의 옆면 전체로 들어오는 일률**:

$$
P_\text{들어옴} = \frac{\mu_0n^2RI\dot{I}}{2}\cdot2\pi Rl = (\mu_0n^2\pi R^2l)\,I\dot{I}
$$

괄호 안이 인덕턴스 $L$이므로 이 값은 $\frac{d}{dt}\left(\frac{1}{2}LI^2\right)$, 곧 자기 에너지의 증가율과 정확히 같다. 이 에너지는 전원이 역기전력 $L\dot{I}$를 거슬러 전류를 밀어 넣는 일률 $IL\dot{I}$에서 왔고, 전원에서 출발해 공간을 지나 솔레노이드의 옆면으로 들어온다. 전류가 줄면 방향이 뒤집혀 에너지가 옆면으로 빠져나간다.

두 유도를 나란히 놓으면 $\mathbf{E}$와 $\mathbf{B}$가 서로 자리를 바꾼 꼴이다($R$은 각각 판과 솔레노이드의 반지름).

| 무엇 | 충전되는 축전기 | 전류가 늘어나는 솔레노이드 |
|---|---|---|
| 에너지를 쌓는 장 | $\mathbf{E} = \dfrac{Q}{\varepsilon_0\pi R^2}\hat{\mathbf{z}}$ | $\mathbf{B} = \mu_0nI\,\hat{\mathbf{z}}$ |
| 그 장이 변해 생기는 장($s \le R$) | $\mathbf{B} = \dfrac{\mu_0Is}{2\pi R^2}\hat{\boldsymbol{\phi}}$ (앙페르–맥스웰) | $\mathbf{E} = -\dfrac{s}{2}\mu_0n\dot{I}\,\hat{\boldsymbol{\phi}}$ (패러데이) |
| $s = R$의 옆면에서 축 쪽($-\hat{\mathbf{s}}$)으로 들어오는 일률 | $\dfrac{d}{dt}\left(\dfrac{Q^2}{2C}\right) = VI$ | $\dfrac{d}{dt}\left(\dfrac{1}{2}LI^2\right) = IL\dot{I}$ |

> [!TIP]
> 💡 **LC 회로의 에너지 시소** — 전자기학 6의 LC 진동에서 에너지가 축전기와 인덕터 사이를 오간다. 포인팅 벡터로 보면, 축전기가 방전할 때 판 사이 틈의 옆면으로 에너지가 빠져나와 공간을 지나 솔레노이드의 옆면으로 들어가고, 반 주기 뒤에는 그 반대가 된다. 도선은 그 흐름을 안내할 뿐이다.

#### 예제 7 — 전류를 올리는 솔레노이드

$n = 2000\ \mathrm{회/m}$, $R = 2.0\ \mathrm{cm}$, $l = 0.50\ \mathrm{m}$인 솔레노이드의 전류가 $3.0\ \mathrm{A}$인 순간 $100\ \mathrm{A/s}$의 비율로 늘고 있다. (1) 내부 자기장과 옆면($s = R$)의 유도 전기장, (2) 옆면의 포인팅 벡터와 들어오는 전체 일률, (3) $LI\,dI/dt$와 비교하시오.

**풀이**
(1) $B = \mu_0nI = (4\pi\times10^{-7})(2000)(3.0) = 7.54\times10^{-3}\ \mathrm{T}$,
$E = \dfrac{R}{2}\mu_0n\dot{I} = (0.010)(4\pi\times10^{-7})(2000)(100) = 2.51\times10^{-3}\ \mathrm{V/m}$
(2) $S = EB/\mu_0 = \dfrac{(2.51\times10^{-3})(7.54\times10^{-3})}{4\pi\times10^{-7}} = 15.1\ \mathrm{W/m^2}$(안쪽), 옆면 넓이 $2\pi Rl = 6.28\times10^{-2}\ \mathrm{m^2}$, $P = 0.947\ \mathrm{W}$
(3) $L = \mu_0n^2\pi R^2l = 3.16\times10^{-3}\ \mathrm{H}$, $LI\dot{I} = (3.16\times10^{-3})(3.0)(100) = 0.947\ \mathrm{W}$ ✓
- 점검: 이 순간 저장된 에너지는 $\frac{1}{2}LI^2 = 14.2\ \mathrm{mJ}$이고, $0.947\ \mathrm{W}$로 늘고 있다. 양쪽 끝의 단면은 $\mathbf{E}$가 $\hat{\boldsymbol{\phi}}$ 방향, $\mathbf{B}$가 $\hat{\mathbf{z}}$ 방향이라 $\mathbf{S}$가 면과 나란하므로 단면으로는 에너지가 드나들지 않는다(끝 부분의 비균일한 장은 무시).

<!-- sim:mj-poynting-circuits -->

#### ✔ 바로 확인

1. (O/X) 충전되는 축전기에 쌓이는 에너지는 도선을 따라 판의 중심으로 들어간다.
2. 빈칸: 전류가 늘어나는 솔레노이드의 옆면에서 포인팅 벡터는 (안쪽 / 바깥쪽)을 향하고, 그 선속은 $d(\quad)/dt$와 같다.
3. 방전되는 축전기에서 판 사이 틈 옆면의 포인팅 벡터는 어느 쪽을 향하는가?

<details>
<summary>정답</summary>

1. X — 판 사이 틈의 옆면에서 축 쪽으로 들어온다.
2. 안쪽, $\frac{1}{2}LI^2$
3. 바깥쪽 — $\partial E/\partial t < 0$이라 $\mathbf{B}$의 방향이 뒤집힌다. 저장된 에너지가 옆으로 빠져나간다.

</details>

### ⑤ 전자기 운동량과 맥스웰 변형력 텐서 — 운동량 보존의 국소 꼴

에너지가 장을 타고 흐른다면 운동량은 어떨까? 운동량을 장에 맡겨야 하는 이유는 간단한 예에서 드러난다. 전하 $q_1$이 $x$ 방향으로, 전하 $q_2$가 $y$ 방향으로 움직이며 서로 가까이 있을 때 두 전하가 서로에게 미치는 자기력을 계산하면 크기가 같지도, 방향이 반대이지도 않다(도전 18에서 직접 계산한다). 작용–반작용 법칙이 깨진 것처럼 보이고, 두 전하의 운동량 합은 보존되지 않는다. 운동량 보존을 살리려면 **장도 운동량을 가지고 있어야** 한다. 이 절에서는 그 운동량과, 운동량이 공간을 흐르는 방식을 맥스웰 방정식에서 유도한다. 유도의 길은 포인팅 정리와 같다. 이번에는 일 대신 힘에서 출발한다.

| 단계 | 하는 일 | 쓰는 식 | 얻는 것 |
|---|---|---|---|
| 1 | 단위 부피당 힘을 쓴다 | 로런츠 힘 | $\mathbf{f} = \rho\mathbf{E} + \mathbf{J}\times\mathbf{B}$ |
| 2 | $\rho$와 $\mathbf{J}$를 장으로 바꾼다 | 가우스 법칙, 앙페르–맥스웰 법칙 | $\mathbf{E}$, $\mathbf{B}$만의 식 |
| 3 | $\partial_t\mathbf{E}\times\mathbf{B}$를 정리한다 | 곱의 미분, 패러데이 법칙, $\nabla\cdot\mathbf{B} = 0$ | 같은 꼴의 $\mathbf{E}$ 괄호와 $\mathbf{B}$ 괄호, $\partial_t(\mathbf{E}\times\mathbf{B})$ 항 |
| 4 | 두 괄호를 텐서의 발산으로 묶는다 | 디딤돌 1의 둘째 항등식 | $T_{ij}$의 정의 |
| 5 | 부피에 대해 적분한다 | 발산 정리(텐서판) | $\mathbf{g}$의 정의, 운동량 보존 |

#### 유도 1단계 — 부피 속 전하가 받는 힘

부피 $\mathcal{V}$ 속 전하와 전류가 받는 전체 전자기력은 $\mathbf{F} = \int_\mathcal{V}\mathbf{f}\,d\tau$이다. 여기서 $\mathbf{f} = \rho\mathbf{E} + \mathbf{J}\times\mathbf{B}$는 단위 부피당 힘(**로런츠 힘 밀도**)이다.

#### 유도 2단계 — 전하와 전류를 장으로 바꾸기

가우스 법칙과 앙페르–맥스웰 법칙으로 $\rho = \varepsilon_0\nabla\cdot\mathbf{E}$, $\mathbf{J} = \dfrac{1}{\mu_0}\nabla\times\mathbf{B} - \varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$를 넣는다.

$$
\mathbf{f} = \varepsilon_0(\nabla\cdot\mathbf{E})\mathbf{E} + \frac{1}{\mu_0}(\nabla\times\mathbf{B})\times\mathbf{B} - \varepsilon_0\frac{\partial\mathbf{E}}{\partial t}\times\mathbf{B}
$$

#### 유도 3단계 — 시간 미분 항 정리

곱의 미분과 패러데이 법칙으로

$$
\begin{aligned}\frac{\partial}{\partial t}(\mathbf{E}\times\mathbf{B}) &= \frac{\partial\mathbf{E}}{\partial t}\times\mathbf{B} + \mathbf{E}\times\frac{\partial\mathbf{B}}{\partial t} \\
&= \frac{\partial\mathbf{E}}{\partial t}\times\mathbf{B} - \mathbf{E}\times(\nabla\times\mathbf{E})\end{aligned}
$$

이므로 $-\varepsilon_0\,\partial_t\mathbf{E}\times\mathbf{B} = -\varepsilon_0\,\partial_t(\mathbf{E}\times\mathbf{B}) - \varepsilon_0\mathbf{E}\times(\nabla\times\mathbf{E})$이다. 또 $(\nabla\times\mathbf{B})\times\mathbf{B} = -\mathbf{B}\times(\nabla\times\mathbf{B})$이다. 그리고 $\mathbf{E}$와 $\mathbf{B}$를 같은 꼴로 만들기 위해 0인 항 $\frac{1}{\mu_0}(\nabla\cdot\mathbf{B})\mathbf{B}$를 더한다.

$$
\begin{aligned}
\mathbf{f} = {}&\varepsilon_0\big[(\nabla\cdot\mathbf{E})\mathbf{E} - \mathbf{E}\times(\nabla\times\mathbf{E})\big] \\
&+ \frac{1}{\mu_0}\big[(\nabla\cdot\mathbf{B})\mathbf{B} - \mathbf{B}\times(\nabla\times\mathbf{B})\big] \\
&- \varepsilon_0\frac{\partial}{\partial t}(\mathbf{E}\times\mathbf{B})
\end{aligned}
$$

#### 유도 4단계 — 텐서의 발산으로 묶기

디딤돌 1의 항등식 $\mathbf{E}\times(\nabla\times\mathbf{E}) = \frac{1}{2}\nabla E^2 - (\mathbf{E}\cdot\nabla)\mathbf{E}$를 쓰면 첫째 괄호의 $i$ 성분은

$$
\begin{aligned}&(\partial_jE_j)E_i + E_j\partial_jE_i - \frac{1}{2}\partial_i(E^2) \\
&= \partial_j(E_iE_j) - \frac{1}{2}\partial_j(\delta_{ij}E^2) = \partial_j\!\left(E_iE_j - \frac{1}{2}\delta_{ij}E^2\right)\end{aligned}
$$

이다(곱의 미분 $\partial_j(E_iE_j) = E_i\partial_jE_j + E_j\partial_jE_i$). 자기장 괄호도 똑같다. 따라서 **맥스웰 변형력 텐서**(Maxwell stress tensor)

$$
\boxed{\;T_{ij} = \varepsilon_0\left(E_iE_j - \frac{1}{2}\delta_{ij}E^2\right) + \frac{1}{\mu_0}\left(B_iB_j - \frac{1}{2}\delta_{ij}B^2\right)\;}
$$

를 정의하면, 힘 밀도는 $f_i = \partial_jT_{ij} - \varepsilon_0\mu_0\,\partial_tS_i$, 벡터로

$$
\mathbf{f} = \nabla\cdot\mathsf{T} - \varepsilon_0\mu_0\frac{\partial\mathbf{S}}{\partial t}
$$

이다. 여기서 $(\nabla\cdot\mathsf{T})_i = \partial_jT_{ij}$이고, $\mathsf{T}$는 대칭 텐서($T_{ij} = T_{ji}$)이다.

#### 유도 5단계 — 적분형과 운동량 보존

부피에 대해 적분하고 발산 정리(텐서판: $\int\partial_jT_{ij}\,d\tau = \oint T_{ij}\,da_j$)를 쓴다.

$$
\mathbf{F} = \oint_{\partial\mathcal{V}}\mathsf{T}\cdot d\mathbf{a} - \varepsilon_0\mu_0\frac{d}{dt}\int_\mathcal{V}\mathbf{S}\,d\tau
$$

$\mathbf{F}$는 부피 속 전하의 역학적 운동량 $\mathbf{p}_\text{역학}$의 변화율이다. 그래서 **전자기 운동량 밀도**

$$
\boxed{\;\mathbf{g} = \varepsilon_0\mu_0\mathbf{S} = \frac{\mathbf{S}}{c^2} = \varepsilon_0\,\mathbf{E}\times\mathbf{B}\;}
$$

를 정의하면

$$
\begin{aligned}&\frac{d}{dt}\left(\mathbf{p}_\text{역학} + \int_\mathcal{V}\mathbf{g}\,d\tau\right) = \oint_{\partial\mathcal{V}}\mathsf{T}\cdot d\mathbf{a}, \\
&\frac{\partial\mathbf{g}}{\partial t} + \nabla\cdot(-\mathsf{T}) = -\mathbf{f}\end{aligned}
$$

가 된다. 디딤돌 2의 틀과 비교하면, **$-T_{ij}$는 $i$ 방향 운동량이 $j$ 방향으로 흐르는 선속**(단위 시간·단위 넓이당)이다. 부피 속 '전하 + 장'의 운동량은 표면을 지나 드나드는 운동량 흐름 $\oint\mathsf{T}\cdot d\mathbf{a}$만큼만 변한다. 장 전체(모든 공간)를 포함하면 표면 항이 사라져 전체 운동량이 보존된다.

| 양 | 기호 | 뜻 | 단위 |
|---|---|---|---|
| 에너지 밀도 | $u$ | 단위 부피당 장의 에너지 | $\mathrm{J/m^3}$ |
| 에너지 선속 | $\mathbf{S}$ | 단위 시간·단위 넓이당 지나는 에너지 | $\mathrm{W/m^2}$ |
| 운동량 밀도 | $\mathbf{g} = \mathbf{S}/c^2$ | 단위 부피당 장의 운동량 | $\mathrm{kg/(m^2\cdot s)}$ |
| 운동량 선속 | $-\mathsf{T}$ | 단위 시간·단위 넓이당 지나는 운동량 | $\mathrm{N/m^2} = \mathrm{Pa}$ |

$\mathbf{g} = \mathbf{S}/c^2$라는 관계는 "에너지 흐름 ÷ $c^2$ = 운동량 밀도"로, 질량–에너지 등가($E = mc^2$)와 같은 뿌리를 가진 일반적인 관계이다. 빛뿐 아니라 정적인 장(예제 3)에도 성립한다.

#### 텐서 성분 읽기 — 장선을 따라 당기고, 옆으로 민다

전기장만 있고 $\mathbf{E} = E\hat{\mathbf{z}}$이면

$$
\mathsf{T} = \frac{\varepsilon_0E^2}{2}
\begin{pmatrix}
-1 & 0 & 0 \\
0 & -1 & 0 \\
0 & 0 & +1
\end{pmatrix}
$$

이다. 법선 $\hat{\mathbf{n}}$인 면에 작용하는 단위 넓이당 힘은 $\mathbf{t} = \mathsf{T}\hat{\mathbf{n}}$, 즉

$$
\begin{aligned}\mathbf{t} = {}&\varepsilon_0\left[(\mathbf{E}\cdot\hat{\mathbf{n}})\mathbf{E} - \frac{1}{2}E^2\hat{\mathbf{n}}\right] \\
&+ \frac{1}{\mu_0}\left[(\mathbf{B}\cdot\hat{\mathbf{n}})\mathbf{B} - \frac{1}{2}B^2\hat{\mathbf{n}}\right]\end{aligned}
$$

이다($\hat{\mathbf{n}}$은 둘러싼 부피의 **바깥**을 향한다). 이것은 패러데이가 그린 그림 그대로이다.

| 장과 면의 관계 | 면에 작용하는 힘 $\mathbf{t}$ (전기장의 경우) | 비유 |
|---|---|---|
| $\mathbf{E}\parallel\hat{\mathbf{n}}$ (장선이 면을 뚫음) | $+\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{n}}$: 바깥으로 **당김** | 장선은 고무줄처럼 **장력**을 가진다 |
| $\mathbf{E}\perp\hat{\mathbf{n}}$ (장선이 면을 스침) | $-\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{n}}$: 안으로 **밂** | 장선끼리 옆으로 서로 밀어내는 **압력** |
| 그 사이 각 | 크기는 늘 $\frac{1}{2}\varepsilon_0E^2$, 방향은 $\mathbf{E}$가 $\hat{\mathbf{n}}$과 $\mathbf{t}$ 사이의 각을 이등분 | 층밀림 힘이 섞임 |

장력과 압력의 크기는 모두 에너지 밀도 $u_E = \frac{1}{2}\varepsilon_0E^2$와 같다. 반대 부호의 두 전하가 끌어당기는 것은 둘을 잇는 장선의 장력 때문이고, 같은 부호의 두 전하가 밀어내는 것은 사이에서 옆으로 퍼지는 장선들의 압력 때문이라고 볼 수 있다. 덧붙여 대각합은 $T_{ii} = -u$이다.

<!-- fig:emag-7-tension-pressure -->

#### 예제 8 — 비스듬한 장이 면에 주는 힘

전기장 $\mathbf{E} = \dfrac{E_0}{\sqrt{2}}(\hat{\mathbf{x}} + \hat{\mathbf{z}})$, $E_0 = 1.0\times10^5\ \mathrm{V/m}$가 있다(자기장 없음). (1) $T_{ij}$의 행렬을 구하시오. (2) 바깥 법선이 $\hat{\mathbf{z}}$인 면에 작용하는 단위 넓이당 힘 $\mathbf{t}$를 구하고, $\mathbf{E}$·$\hat{\mathbf{n}}$·$\mathbf{t}$의 관계를 확인하시오.

**풀이**
(1) $E_x = E_z = E_0/\sqrt{2}$, $E^2 = E_0^2$이므로

$$
\mathsf{T} = \frac{\varepsilon_0E_0^2}{2}
\begin{pmatrix}
0 & 0 & 1 \\
0 & -1 & 0 \\
1 & 0 & 0
\end{pmatrix}
$$

($T_{xx} = \varepsilon_0(E_0^2/2 - E_0^2/2) = 0$, $T_{xz} = \varepsilon_0E_0^2/2$, $T_{yy} = -\varepsilon_0E_0^2/2$.) $\varepsilon_0E_0^2/2 = 0.0443\ \mathrm{Pa}$이다.
(2) $\mathbf{t} = \mathsf{T}\hat{\mathbf{z}} = (T_{xz}, T_{yz}, T_{zz}) = (0.0443, 0, 0)\ \mathrm{Pa}$. 힘이 면에 **나란한** 층밀림 힘이다. $\hat{\mathbf{n}} = \hat{\mathbf{z}}$와 $\mathbf{t}\parallel\hat{\mathbf{x}}$ 사이의 각은 $90°$이고, $\mathbf{E}$는 그 사이 $45°$ 방향에 있어 각을 이등분한다. 크기 $0.0443\ \mathrm{Pa}$는 $u_E$와 같다.
- 점검: 행렬의 대각합은 $-\varepsilon_0E_0^2/2 = -u$로 맞다.

#### ✔ 바로 확인

1. (O/X) 맥스웰 변형력 텐서는 대칭 텐서이다.
2. 빈칸: 전자기 운동량 밀도는 $\mathbf{g} = (\quad)\mathbf{S}$이다.
3. 전기장 $E$의 장선이 어떤 면을 수직으로 뚫고 지나간다. 그 면이 둘러싼 쪽에 작용하는 단위 넓이당 힘의 크기와 방향은?

<details>
<summary>정답</summary>

1. O — $T_{ij} = T_{ji}$. 정의에서 $E_iE_j$, $\delta_{ij}$가 모두 대칭이다.
2. $\varepsilon_0\mu_0$ ($= 1/c^2$)
3. $\frac{1}{2}\varepsilon_0E^2$, 바깥 법선 방향(바깥으로 당기는 장력)

</details>

### ⑥ 변형력 텐서로 힘 구하기 — 전하를 몰라도 둘러싼 면만 보면 된다

정적인 경우($\partial\mathbf{S}/\partial t = 0$) ⑤의 결과는

$$
\mathbf{F} = \oint_{\partial\mathcal{V}}\mathsf{T}\cdot d\mathbf{a}
$$

가 된다. 부피 $\mathcal{V}$ 속 전하가 받는 전체 힘은 그 부피를 둘러싼 **아무** 닫힌 면 위의 장만으로 정해진다. 면은 다른 전하를 가로지르지만 않으면 마음대로 고를 수 있으므로, 장을 알기 쉬운 면(대칭면, 장이 0인 곳, 아주 먼 곳)을 고르는 것이 요령이다. 디딤돌 3에서 본 부력과 같은 논리이다. 쿨롱 법칙으로 하면 이중·삼중 적분이 필요한 힘이 면적분 하나로 끝나는 경우가 많다.

> [!TIP]
> 💡 **계산 순서** ① 힘을 구할 전하를 모두 담고 다른 전하는 담지 않는 닫힌 면을 고른다. ② 면을 조각으로 나누고 각 조각의 바깥 법선 $\hat{\mathbf{n}}$을 정한다. ③ 각 조각에서 $\mathbf{t} = \varepsilon_0[(\mathbf{E}\cdot\hat{\mathbf{n}})\mathbf{E} - \frac{1}{2}E^2\hat{\mathbf{n}}] + \cdots$를 계산한다(장력·압력 표로 부호 점검). ④ 대칭으로 0이 되는 성분을 지우고 남은 성분만 적분한다. 장은 **전체** 장(자기 자신이 만든 장 포함)을 쓴다. 자기 자신에게 작용하는 알짜힘은 0이므로 자동으로 빠진다.

#### 예제 9 — 평행판 축전기 판 사이의 힘

넓이 $A$, 간격 $d$인 평행판 축전기의 아래판에 $+Q$, 위판에 $-Q$가 있다(가장자리 효과 무시). (1) 위판을 둘러싼 면에 변형력 텐서를 적용해 위판이 받는 힘을 구하시오. (2) 에너지 방법과 비교하시오. (3) $A = 0.010\ \mathrm{m^2}$, $d = 1.0\ \mathrm{mm}$, $V = 1000\ \mathrm{V}$일 때 힘의 크기를 구하시오.

**풀이**
(1) 판 사이의 장은 $\mathbf{E} = E\hat{\mathbf{z}}$, $E = Q/(\varepsilon_0A)$이고 바깥은 0이다. 위판을 얇은 상자로 둘러싸면 장이 있는 곳은 상자의 **아랫면**(판 사이, 바깥 법선 $-\hat{\mathbf{z}}$)뿐이다. 장선이 면을 수직으로 뚫으므로 장력이고

$$
\mathbf{t} = \varepsilon_0\left[(-E)(E\hat{\mathbf{z}}) - \frac{1}{2}E^2(-\hat{\mathbf{z}})\right] = -\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{z}}
$$

이므로 $\mathbf{F} = -\dfrac{1}{2}\varepsilon_0E^2A\,\hat{\mathbf{z}} = -\dfrac{Q^2}{2\varepsilon_0A}\hat{\mathbf{z}}$, 아래판 쪽으로 끌리는 인력이다.
(2) 전하가 일정할 때 $U = \dfrac{Q^2}{2C} = \dfrac{Q^2d}{2\varepsilon_0A}$이고 $F_z = -\dfrac{\partial U}{\partial d} = -\dfrac{Q^2}{2\varepsilon_0A}$로 같다. 단위 넓이당으로는 $\sigma^2/(2\varepsilon_0)$($\sigma = Q/A$는 여기서 면전하 밀도), 전자기학 1의 도체 표면이 받는 힘과 같다.
(3) $E = V/d = 1.0\times10^6\ \mathrm{V/m}$, $F = \frac{1}{2}(8.854\times10^{-12})(1.0\times10^{12})(0.010) = 0.044\ \mathrm{N}$
- 점검: 흔한 실수는 $F = QE$로 쓰는 것이다. 판 사이 장 $E$의 절반은 위판 자신이 만든 것이므로 위판이 받는 힘은 $Q\cdot E/2$이다. 텐서 방법은 이 '절반'을 저절로 처리한다.

<!-- fig:emag-7-plate-force-box -->

#### 예제 10 — 균일하게 대전된 구의 두 반구 사이의 힘

반지름 $R$인 공 속에 전하 $Q$가 고르게 퍼져 있다(절연체). 북반구가 남반구로부터 받는 힘을 구하시오. $Q = 1.0\ \mu\mathrm{C}$, $R = 10\ \mathrm{cm}$이면 몇 N인가?

**풀이** 북반구를 담는 닫힌 면을 ⓐ 적도면 원판($r < R$, 바깥 법선 $-\hat{\mathbf{z}}$, 기여 $F_1$)과 ⓑ 반지름 $R$의 반구 껍질(바깥 법선 $\hat{\mathbf{r}}$, 기여 $F_2$)로 고른다. 대칭으로 힘은 $z$ 성분만 남는다. 장은 $r < R$에서 $\mathbf{E} = \dfrac{Qr}{4\pi\varepsilon_0R^3}\hat{\mathbf{r}}$, $r \ge R$에서 $\dfrac{Q}{4\pi\varepsilon_0r^2}\hat{\mathbf{r}}$이다.

<!-- fig:emag-7-q-hemisphere-surfaces -->

ⓑ 껍질: $\mathbf{E}\parallel\hat{\mathbf{n}}$이므로 장력 $\mathbf{t} = \frac{1}{2}\varepsilon_0E^2\hat{\mathbf{r}}$, $z$ 성분은 $\frac{1}{2}\varepsilon_0E^2\cos\theta$이다.

$$
\begin{aligned}F_2 &= \frac{\varepsilon_0}{2}\left(\frac{Q}{4\pi\varepsilon_0R^2}\right)^2\int_0^{2\pi}\!\!\int_0^{\pi/2}\cos\theta\,R^2\sin\theta\,d\theta\,d\phi \\
&= \frac{Q^2}{32\pi\varepsilon_0R^2}\end{aligned}
$$

(각 적분은 $2\pi\times\frac{1}{2} = \pi$.)

ⓐ 원판: 적도면 위에서 $\mathbf{E}$는 면과 나란하므로 압력 $\mathbf{t} = -\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{n}} = +\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{z}}$, 북반구를 아래에서 위로 민다. $E^2 \propto r^2$이므로 넓이 적분은 $\int_0^R r^2\cdot2\pi r\,dr = \pi R^4/2$이다.

$$
F_1 = \frac{\varepsilon_0}{2}\left(\frac{Q}{4\pi\varepsilon_0R^3}\right)^2\cdot\frac{\pi R^4}{2} = \frac{Q^2}{64\pi\varepsilon_0R^2}
$$

합하면

$$
\begin{aligned}F = F_1 + F_2 &= \frac{3Q^2}{64\pi\varepsilon_0R^2} \\
&= \frac{1}{4\pi\varepsilon_0}\cdot\frac{3Q^2}{16R^2}\end{aligned}
$$

로 위쪽, 즉 두 반구는 서로 **밀어낸다**. 수치: $F = (8.988\times10^9)\dfrac{3(1.0\times10^{-6})^2}{16(0.10)^2} = 0.17\ \mathrm{N}$.
- 점검: 차원은 $Q^2/(\varepsilon_0R^2)$로 쿨롱 힘과 같다. 두 반구의 전하 $Q/2$가 각 반구의 질량 중심(중심에서 $3R/8$) 사이 거리 $3R/4$에 점전하로 있다고 하면 $\frac{1}{4\pi\varepsilon_0}\frac{(Q/2)^2}{(3R/4)^2} = \frac{1}{4\pi\varepsilon_0}\frac{4Q^2}{9R^2}$로 정답의 약 2.4배이다. 전하가 넓게 퍼져 있어 실제 힘은 훨씬 작다. 쿨롱 법칙으로 직접 하면 6중 적분이 되며, 탐구 활동 A에서 수치로 확인한다.

**자기 압력과 자기 장력.** 자기장만 있고 $\mathbf{B} = B\hat{\mathbf{z}}$이면 $\mathsf{T} = \dfrac{B^2}{2\mu_0}\mathrm{diag}(-1, -1, +1)$로 전기장과 똑같은 구조이다. 자기장선도 **장선을 따라 장력, 옆으로 압력** $B^2/2\mu_0$를 가진다. 전자석의 두 극이 서로 끌어당기는 것은 틈을 가로지르는 장선의 장력 때문이다. 예를 들어 극의 넓이 $0.010\ \mathrm{m^2}$에 $1.0\ \mathrm{T}$이면 $F = B^2A/2\mu_0 \approx 4.0\times10^3\ \mathrm{N}$으로, 약 400 kg을 들어 올릴 수 있다.

#### 예제 11 — 강한 솔레노이드의 자기 압력

긴 솔레노이드 내부에 균일한 자기장 $B$가 있고 바깥은 0이다. (1) 변형력 텐서로 감긴 도선이 받는 단위 넓이당 힘을 구하시오. (2) 면전류 $K$가 받는 힘 $\mathbf{K}\times\mathbf{B}_\text{평균}$으로 같은 결과를 확인하시오. (3) $B = 10\ \mathrm{T}$와 $1.5\ \mathrm{T}$(MRI)일 때 압력을 기압 단위로 구하시오. (4) $10\ \mathrm{T}$에서 반지름 $5.0\ \mathrm{cm}$, 두께 $1.0\ \mathrm{cm}$인 원통형 코일에 걸리는 둘레 방향 응력을 어림하시오.

**풀이**
(1) 감긴 도선의 작은 조각을 상자로 둘러싸면 장이 있는 곳은 솔레노이드 안쪽을 향한 면(바깥 법선 $-\hat{\mathbf{s}}$)뿐이다. 그 면에서 $\mathbf{B}\perp\hat{\mathbf{n}}$이므로 압력이고

$$
\mathbf{t} = -\frac{B^2}{2\mu_0}\hat{\mathbf{n}} = +\frac{B^2}{2\mu_0}\hat{\mathbf{s}}
$$

도선은 **바깥으로** 밀린다. 자기장선이 옆으로 서로 밀어내며 솔레노이드를 부풀리려 한다.
(2) 면전류 $K = B/\mu_0$이고, 면전류가 받는 힘은 면 양쪽 장의 평균 $B/2$로 계산한다(면전류 자신의 장은 빼야 하므로). $f = KB/2 = B^2/2\mu_0$ ✓
(3) $10\ \mathrm{T}$: $\dfrac{(10)^2}{2(4\pi\times10^{-7})} = 3.98\times10^7\ \mathrm{Pa} \approx 390\ \mathrm{atm}$, $1.5\ \mathrm{T}$: $8.95\times10^5\ \mathrm{Pa} \approx 8.8\ \mathrm{atm}$
(4) 압력 $p$를 받는 얇은 원통의 둘레 응력은 $pR/t$(압력 용기와 같은 계산)이므로 $3.98\times10^7\times0.050/0.010 = 2.0\times10^8\ \mathrm{Pa} = 200\ \mathrm{MPa}$.

**의미** 200 MPa는 구리의 항복 강도(가공 상태에 따라 수십~수백 MPa)와 비슷하거나 더 크다. 그래서 10 T가 넘는 자석은 고강도 도체와 강철 보강재로 코일을 버티게 하고, 100 T를 넘는 펄스 자석 가운데에는 코일이 한 번 쓰고 부서지는 것도 있다. 자기 압력은 $B^2$에 비례하므로 자기장을 두 배로 올리면 구조 부담은 네 배가 된다.

세 예제에서 고른 면을 모으면, 힘의 부호는 장선이 면을 뚫는가 스치는가로 정해진다.

| 예제와 면의 조각 | 장선과 면 | 단위 넓이당 힘 | 그 조각이 주는 힘 |
|---|---|---|---|
| 9. 위판을 둘러싼 상자의 아랫면 | 뚫음(장력) | $\frac{1}{2}\varepsilon_0E^2$ | $\frac{1}{2}\varepsilon_0E^2A$, 아래판 쪽 |
| 10. 적도면 원판 | 스침(압력) | $\frac{1}{2}\varepsilon_0E^2$ | $\dfrac{Q^2}{64\pi\varepsilon_0R^2}$, 위쪽 |
| 10. 반구 껍질 | 뚫음(장력) | $\frac{1}{2}\varepsilon_0E^2$ | $\dfrac{Q^2}{32\pi\varepsilon_0R^2}$, 위쪽 |
| 11. 도선을 둘러싼 상자의 안쪽 면 | 스침(압력) | $B^2/2\mu_0$ | 솔레노이드 바깥쪽으로 밂 |

#### ✔ 바로 확인

1. (O/X) 정적인 경우 부피 속 전하가 받는 힘은 그 부피를 둘러싼 닫힌 면 위의 장만으로 계산할 수 있다.
2. 평행판 축전기에서 판의 전하 밀도가 $\sigma$일 때 판이 받는 단위 넓이당 힘은?
3. 자기장 $B = 2.0\ \mathrm{T}$의 자기 압력은 몇 Pa인가?

<details>
<summary>정답</summary>

1. O — $\mathbf{F} = \oint\mathsf{T}\cdot d\mathbf{a}$. 면은 다른 전하를 가로지르지만 않으면 자유롭게 고른다.
2. $\sigma^2/(2\varepsilon_0)$ (인력)
3. $B^2/2\mu_0 = 4/(2.513\times10^{-6}) = 1.59\times10^6\ \mathrm{Pa}$ (약 16 atm)

</details>

### ⑦ 장의 운동량 — 정지한 장도 운동량을 맡아 둔다

⑤의 결론 $\mathbf{g} = \varepsilon_0\mathbf{E}\times\mathbf{B}$는 전기장과 자기장이 나란하지 않게 겹친 곳이면 어디든 운동량이 있다는 뜻이다. 빛처럼 움직이는 장뿐 아니라 예제 3의 정적인 배치도 그렇다. 정말 그런지는 장을 없앨 때 그 운동량이 어디로 가는지 따라가 보면 알 수 있다.

#### 예제 12 — 자기장 속 축전기를 방전시키면 무엇이 밀리는가

넓이 $A$, 간격 $d$인 평행판 축전기의 위판에 $+Q$, 아래판에 $-Q$가 있고(판 사이 $\mathbf{E} = -E\hat{\mathbf{z}}$), 전체가 판과 나란한 균일한 자기장 $\mathbf{B} = B\hat{\mathbf{x}}$ 속에 있다. (1) 장의 운동량을 구하시오. (2) 판 사이를 지나는 짧은 저항선으로 두 판을 이어 방전시킬 때 저항선이 받는 충격량을 구하고 (1)과 비교하시오. (3) $A = 0.010\ \mathrm{m^2}$, $d = 1.0\ \mathrm{mm}$, $V = 1000\ \mathrm{V}$, $B = 1.0\ \mathrm{T}$이면 운동량은 얼마인가?

**풀이**
(1) $\mathbf{g} = \varepsilon_0(-E\hat{\mathbf{z}})\times(B\hat{\mathbf{x}}) = -\varepsilon_0EB\,\hat{\mathbf{y}}$이 판 사이 부피 $Ad$에 고르게 있으므로(바깥은 $\mathbf{E} = 0$)

$$
\mathbf{p}_\text{장} = -\varepsilon_0EBAd\,\hat{\mathbf{y}} = -QBd\,\hat{\mathbf{y}}
\qquad(E = Q/\varepsilon_0A)
$$

(2) 방전 전류 $I(t)$는 저항선을 따라 위판(+)에서 아래판(−)으로, 즉 $-\hat{\mathbf{z}}$ 방향으로 길이 $d$를 흐른다. 저항선이 받는 힘은 $I(-d\hat{\mathbf{z}})\times B\hat{\mathbf{x}} = -IdB\,\hat{\mathbf{y}}$이고, 방전 동안 $\int I\,dt = Q$이므로 충격량은

$$
\Delta\mathbf{p}_\text{역학} = -QBd\,\hat{\mathbf{y}} = \mathbf{p}_\text{장}
$$

장이 맡아 두었던 운동량이 방전과 함께 정확히 저항선(과 축전기)으로 옮겨 간다. 장의 운동량을 빼고 생각하면, 정지해 있던 물체가 외력 없이 움직이기 시작하는 셈이 되어 운동량 보존이 깨진다.
(3) $Q = \varepsilon_0AV/d = 8.85\times10^{-8}\ \mathrm{C}$, $p = QBd = 8.85\times10^{-8}\times1.0\times1.0\times10^{-3} = 8.9\times10^{-11}\ \mathrm{kg\cdot m/s}$. 장치 질량이 10 g이면 나중 속력은 약 $9\times10^{-9}\ \mathrm{m/s}$에 불과하다.

**의미** 일상적인 장의 운동량은 아주 작다. $\mathbf{g} = \mathbf{S}/c^2$에서 $1/c^2$가 붙기 때문이다. 그러나 원리적으로는 운동량 보존을 지키는 데 반드시 필요하고, 빛처럼 $S$가 큰 경우나 아주 가벼운 물체에서는 측정 가능한 효과가 된다(⑧).

#### ✔ 바로 확인

1. (O/X) 모든 것이 정지한 정적인 배치에서는 전자기장의 운동량이 항상 0이다.
2. 전기장 $E = 3.0\times10^5\ \mathrm{V/m}$와 이에 수직인 자기장 $B = 0.20\ \mathrm{T}$가 겹친 곳에서 운동량 밀도의 크기는?
3. 빈칸: 운동량 밀도와 포인팅 벡터 사이의 관계 $\mathbf{g} = \mathbf{S}/c^2$에서 $1/c^2$ 인자 때문에 일상적인 장의 운동량은 매우 (    ).

<details>
<summary>정답</summary>

1. X — $\mathbf{E}$와 $\mathbf{B}$가 나란하지 않게 겹치면 $\mathbf{g} = \varepsilon_0\mathbf{E}\times\mathbf{B} \ne 0$이다(예제 12).
2. $g = \varepsilon_0EB = 8.854\times10^{-12}\times3.0\times10^5\times0.20 = 5.3\times10^{-7}\ \mathrm{kg/(m^2\cdot s)}$
3. 작다

</details>

### ⑧ 복사압 — 빛이 나르는 운동량 흐름

빛(전자기파)은 $\mathbf{E}$와 $\mathbf{B}$가 서로 수직이고 $B = E/c$로 함께 진행하는 장이다. 평면파의 자세한 성질은 「전자기파」에서 다루므로, 여기서는 이 사실만 써서 변형력 텐서로 복사압을 유도한다.

#### 유도 — 평면파의 변형력 텐서

$+z$ 방향으로 진행하는 파동에서 어느 순간 $\mathbf{E} = E\hat{\mathbf{x}}$, $\mathbf{B} = (E/c)\hat{\mathbf{y}}$라 하자. $E_z = B_z = 0$이므로

$$
\begin{aligned}T_{zz} &= -\frac{\varepsilon_0}{2}E^2 - \frac{1}{2\mu_0}B^2 = -u, \\
T_{xz} &= T_{yz} = 0\end{aligned}
$$

이다($B^2/\mu_0 = \varepsilon_0E^2$이므로 두 항이 같다). 운동량 선속은 $-T_{zz} = u$로, **$z$ 방향 운동량이 $z$ 방향으로 단위 시간·단위 넓이당 $u$만큼** 흐른다. 에너지 선속은 $S = uc$이므로 운동량 선속은 $S/c$, 시간 평균하면 세기 $I$를 써서 $I/c$이다.

**흡수면**: 파동을 완전히 흡수하는 판을, 판 앞쪽 면(바깥 법선 $-\hat{\mathbf{z}}$)과 장이 없는 판 뒤쪽 면으로 둘러싼다. 앞면에서 $F_z/A = T_{zz}\cdot(-1) = u$이고, 상자 속 장의 운동량 변화 $-d\mathbf{p}_\text{장}/dt$ 항은 한 주기 평균이 0이므로 시간 평균 압력은

$$
P_\text{흡수} = \langle u\rangle = \frac{I}{c}
$$

**반사면(완전 도체)**: 도체 표면에서는 접선 전기장이 0이고, 들어오는 파동과 반사파의 자기장이 겹쳐 표면의 자기장이 들어오는 파동의 **두 배**가 된다($B_\text{표면} = 2B_0\cos\omega t$, $B_0$는 들어오는 파동의 진폭). 표면 바로 앞의 텐서는 순수한 자기 압력 $T_{zz} = -B_\text{표면}^2/2\mu_0$이므로

$$
P_\text{반사} = \left\langle\frac{(2B_0\cos\omega t)^2}{2\mu_0}\right\rangle = \frac{B_0^2}{\mu_0}
$$

이다. 들어오는 파동의 $\langle u\rangle = B_0^2/2\mu_0$가 $I/c$이므로 $P_\text{반사} = 2I/c$이다. 거울이 받는 복사압은 표면에 겹친 자기장의 자기 압력이라는 해석이 나온다. 지구 궤도에서 햇빛의 복사압은 대기압의 $10^{-10}$ 정도이다. 수직 입사의 두 경우를 견주면 다음과 같다.

| 면 | 면 바로 앞의 $-T_{zz}$ | 시간 평균 압력 | 지구 궤도의 햇빛($I = 1361\ \mathrm{W/m^2}$) |
|---|---|---|---|
| 완전 흡수 | $u$ (들어오는 파동만) | $I/c$ | 약 $4.5\ \mu\mathrm{Pa}$ |
| 완전 반사 | $B_\text{표면}^2/2\mu_0$ (들어오는 파동 + 반사파) | $2I/c$ | 약 $9.1\ \mu\mathrm{Pa}$ |

#### 비스듬한 입사

세기 $I$인 빛이 법선과 각 $\theta$를 이루며 넓이 $A$인 면에 들어오면, 면이 가로채는 빛의 단면적은 $A\cos\theta$이다. 단위 시간에 면이 받는 운동량은

| 면 | 법선 방향 힘 | 면과 나란한 힘 | 전체 힘의 방향 |
|---|---|---|---|
| 완전 흡수 | $\dfrac{IA}{c}\cos^2\theta$ | $\dfrac{IA}{c}\cos\theta\sin\theta$ | 빛의 진행 방향 |
| 완전 반사 | $\dfrac{2IA}{c}\cos^2\theta$ | $0$ | 면의 법선 방향 |

이다. 흡수면은 빛의 운동량을 그대로 받고, 반사면은 운동량의 법선 성분만 뒤집으므로 법선 성분의 두 배를 받는다. 반사면의 힘이 늘 법선 방향이라는 점이 태양 돛으로 '방향을 트는' 비결이다. 덧붙여 모든 방향에서 고르게 오는 등방 복사(별 내부, 흑체 공동)의 압력은 $u/3$이다.

<!-- fig:emag-7-solar-sail-oblique -->

#### 예제 13 — 태양 돛이 태양 중력을 이기려면

햇빛을 완전히 반사하는 평평한 돛을 태양 쪽으로 정면으로 향하게 했다. 돛과 장치를 합친 단위 넓이당 질량(면밀도)을 $\sigma_m$이라 하자. (1) 복사력과 태양 중력의 비가 태양으로부터의 거리에 무관함을 보이시오. (2) 두 힘이 같아지는 임계 면밀도 $\sigma_c$를 구하시오. ($L_\odot = 3.828\times10^{26}\ \mathrm{W}$, $M_\odot = 1.989\times10^{30}\ \mathrm{kg}$, $G = 6.674\times10^{-11}\ \mathrm{N\cdot m^2/kg^2}$) (3) 지구 궤도에서 넓이 $400\ \mathrm{m^2}$, 질량 $15\ \mathrm{kg}$인 돛의 복사 가속도를 구하시오(지구 궤도 햇빛 세기 $1361\ \mathrm{W/m^2}$).

**풀이**
(1) 거리 $r$에서 $I = L_\odot/4\pi r^2$이므로 넓이 $A$에 대해 $F_\text{복사} = \dfrac{2IA}{c} = \dfrac{2L_\odot A}{4\pi r^2c}$, $F_\text{중력} = \dfrac{GM_\odot\sigma_mA}{r^2}$. 둘 다 $1/r^2$이라 비 $\dfrac{F_\text{복사}}{F_\text{중력}} = \dfrac{L_\odot}{2\pi cGM_\odot\sigma_m}$은 $r$에 무관하다.
(2) $\sigma_c = \dfrac{L_\odot}{2\pi cGM_\odot} = \dfrac{3.828\times10^{26}}{2\pi(2.998\times10^8)(6.674\times10^{-11})(1.989\times10^{30})} = 1.53\times10^{-3}\ \mathrm{kg/m^2} = 1.5\ \mathrm{g/m^2}$
(3) $\sigma_m = 15/400 = 0.0375\ \mathrm{kg/m^2}$, $a = \dfrac{2I}{c\sigma_m} = \dfrac{2\times1361}{(2.998\times10^8)(0.0375)} = 2.4\times10^{-4}\ \mathrm{m/s^2}$
- 점검: 태양 중력 가속도 $GM_\odot/r^2 = 5.9\times10^{-3}\ \mathrm{m/s^2}$의 약 4 %이다. 면밀도 37.5 g/m²는 임계값의 약 25배이므로 비도 $1/25$ 정도로 맞다. 하루에 쌓이는 속도 변화는 약 21 m/s로, 연료 없이 계속 가속한다는 것이 돛의 장점이다.

#### 예제 14 — 돛을 기울이면

넓이 $1000\ \mathrm{m^2}$인 완전 반사 돛을 햇빛($1361\ \mathrm{W/m^2}$)에 대해 법선이 $30°$ 기울어지게 놓았다. (1) 돛이 받는 힘의 크기와 방향, (2) 그 힘의 햇빛 방향 성분과 수직 성분을 구하시오.

**풀이**
(1) $F = \dfrac{2IA}{c}\cos^2\theta = \dfrac{2(1361)(1000)}{2.998\times10^8}\times0.750 = 6.8\times10^{-3}\ \mathrm{N}$, 방향은 돛의 법선(빛이 오는 쪽의 반대편)
(2) 햇빛 방향 성분 $F\cos30° = 5.9\times10^{-3}\ \mathrm{N}$, 수직 성분 $F\sin30° = 3.4\times10^{-3}\ \mathrm{N}$
- 의미: 수직 성분은 궤도 운동 방향의 힘이 될 수 있다. 돛을 궤도 진행 방향으로 기울이면 궤도 에너지가 늘어 바깥으로 나선형을 그리며 올라가고, 반대로 기울이면 안쪽 궤도로 내려간다. 진행 방향 성분 $\propto\cos^2\theta\sin\theta$를 최대로 하는 각은 약 $35°$이다(실력 다지기 14).

#### ✔ 바로 확인

1. (O/X) 평면파에서 $T_{zz} = -u$이므로 진행 방향의 운동량 선속은 에너지 밀도와 같다.
2. 출력 $1.0\ \mathrm{W}$인 레이저 빛을 완전히 반사하는 거울에 수직으로 비출 때 거울이 받는 힘은?
3. 완전 반사면에 빛이 비스듬히 들어올 때 면이 받는 힘의 방향은?

<details>
<summary>정답</summary>

1. O — $-T_{zz} = u$, 시간 평균하면 $I/c$.
2. $2P/c = 2/(2.998\times10^8) = 6.7\times10^{-9}\ \mathrm{N}$
3. 면의 법선 방향(면과 나란한 성분은 0)

</details>

### ⑨ 전자기 각운동량 — 장에 맡겨 둔 각운동량을 돌려받는다

운동량 밀도가 있으면 각운동량 밀도도 있다. 원점에 대한 **전자기 각운동량 밀도**는

$$
\boldsymbol{\ell} = \mathbf{r}\times\mathbf{g} = \varepsilon_0\,\mathbf{r}\times(\mathbf{E}\times\mathbf{B})
$$

이다. ⑤의 운동량 보존 식에 $\mathbf{r}\times$를 취하면, 부피 속 전하가 받는 토크는 장의 각운동량 감소와 표면을 지나는 각운동량 흐름으로 설명된다($\mathsf{T}$가 대칭이라 이 식이 깔끔하게 닫힌다).

$$
\frac{d}{dt}\left(\mathbf{L}_\text{역학} + \int_\mathcal{V}\boldsymbol{\ell}\,d\tau\right) = \oint_{\partial\mathcal{V}}\mathbf{r}\times(\mathsf{T}\cdot d\mathbf{a})
$$

장이 공간 전체에서 0으로 줄어드는 과정에서는 오른쪽이 사라지므로, 장이 품고 있던 각운동량은 전부 전하의 역학적 각운동량으로 옮겨 간다.

#### 예제 15 — 솔레노이드와 대전된 원통: 전류를 끄면 원통이 돈다

반지름 $R$, 길이 $l$, 감은 수 밀도 $n$인 긴 솔레노이드에 전류가 흘러 내부 자기장이 $\mathbf{B} = B_0\hat{\mathbf{z}}$이다. 솔레노이드의 축에는 전체 전하 $+Q$인 가는 선전하(단위 길이당 $\lambda = Q/l$)가, 솔레노이드 바깥에는 같은 축의 반지름 $b$($> R$)인 얇은 절연 원통 껍질에 전하 $-Q$가 고르게 붙어 있고, 둘 다 축을 중심으로 자유롭게 돌 수 있다. (1) 장의 각운동량을 구하시오. (2) 솔레노이드의 전류를 천천히 0으로 줄일 때 바깥 원통이 받는 각충격량을 구하고 (1)과 비교하시오. (3) $Q = 1.0\ \mu\mathrm{C}$, $R = 2.0\ \mathrm{cm}$, $B_0 = 0.50\ \mathrm{T}$이면?

**풀이**
(1) $0 < s < b$에서 $\mathbf{E} = \dfrac{\lambda}{2\pi\varepsilon_0s}\hat{\mathbf{s}}$이고 $\mathbf{B}$는 $s < R$에만 있다. 거기서

$$
\begin{aligned}\mathbf{g} &= \varepsilon_0\frac{\lambda}{2\pi\varepsilon_0s}B_0(\hat{\mathbf{s}}\times\hat{\mathbf{z}}) = -\frac{\lambda B_0}{2\pi s}\hat{\boldsymbol{\phi}}, \\
\ell_z &= s\,g_\phi = -\frac{\lambda B_0}{2\pi}\end{aligned}
$$

이다. $\ell_z$가 $s$에 무관한 상수이므로 부피 $\pi R^2l$을 곱하면

$$
L_{z,\text{장}} = -\frac{\lambda B_0}{2\pi}\pi R^2l = -\frac{1}{2}QB_0R^2
$$

<!-- fig:emag-7-q-field-angular-momentum -->

(2) 전류가 줄면 자기 선속 $\Phi = B\pi R^2$이 줄어 유도 전기장이 생긴다. 반지름 $b$의 원에서 패러데이 법칙으로 $E_\phi\cdot2\pi b = -\pi R^2\,dB/dt$, 즉 $E_\phi(b) = -\dfrac{R^2}{2b}\dfrac{dB}{dt}$이다. 바깥 원통(전하 $-Q$)이 받는 토크는

$$
N_z = (-Q)\,b\,E_\phi(b) = \frac{QR^2}{2}\frac{dB}{dt}
$$

이고, $B$가 $B_0$에서 0이 될 때까지 적분하면 $\Delta L_z = \dfrac{QR^2}{2}(0 - B_0) = -\dfrac{1}{2}QB_0R^2$이다. 축 위의 선전하는 $s = 0$이라 토크를 받지 않는다. 따라서

$$
\Delta L_{z,\text{역학}} = L_{z,\text{장}}
$$

장이 맡아 두었던 각운동량이 원통의 회전으로 그대로 옮겨 간다.
(3) $\lvert L\rvert = \frac{1}{2}(1.0\times10^{-6})(0.50)(0.020)^2 = 1.0\times10^{-10}\ \mathrm{kg\cdot m^2/s}$. 질량 10 g, 반지름 5.0 cm인 원통이면 $\omega = L/(mb^2) = 4\times10^{-6}\ \mathrm{rad/s}$이다.

**의미** 결과가 전류를 줄이는 빠르기와 무관하고 $b$와도 무관하다. 회전하기 시작한 원통의 전하는 자기장을 조금 만들지만, 그 효과는 $(\omega b/c)^2$ 정도의 보정이므로 무시했다. 처음 상태에서 모든 물체는 정지해 있었다. 그런데도 나중에 원통이 도는 것은, 처음부터 각운동량이 **장에** 있었기 때문이다.

예제 12의 운동량과 이 예제의 각운동량은 같은 줄거리이다.

| 무엇 | 예제 12 (운동량) | 예제 15 (각운동량) |
|---|---|---|
| 겹친 두 장 | 판 사이의 $\mathbf{E}$와 판에 나란한 $\mathbf{B}$ | 선전하의 $\mathbf{E}$와 솔레노이드 속 $\mathbf{B}$ |
| 장이 맡아 둔 양 | $-QBd\,\hat{\mathbf{y}}$ | $L_z = -\frac{1}{2}QB_0R^2$ |
| 없애는 장 | $\mathbf{E}$ (판을 방전) | $\mathbf{B}$ (전류를 0으로) |
| 물체에 넘겨주는 힘 | 방전 전류가 받는 자기력 | 유도 전기장이 바깥 원통의 전하에 주는 힘 |

#### 원판 역설과 숨은 운동량 — 맛보기

미국의 물리학자 파인먼(Feynman)은 강의에서 같은 상황을 '역설'로 소개했다. 축 둘레로 자유롭게 도는 절연 원판의 가장자리에 대전된 작은 금속 구들이 붙어 있고, 원판 중심에 전류가 흐르는 짧은 코일이 있다. 전류를 끊으면 유도 전기장이 원판 둘레를 돌며 구들을 같은 방향으로 밀어 원판이 돌기 시작한다. 그런데 처음에는 아무것도 돌지 않았으므로 각운동량 보존이 깨지는 것처럼 보인다. 해답은 예제 15와 같다. 처음 상태의 장($\mathbf{E}$는 구들의 전하가, $\mathbf{B}$는 코일이 만듦)에 각운동량이 저장되어 있었다.

더 미묘한 예도 있다. 정지한 점전하 옆에 정지한 자기 쌍극자(전류 고리)가 있으면 장의 운동량 $\mathbf{p}_\text{장} = \frac{1}{c^2}\mathbf{E}\times\mathbf{m}$($\mathbf{E}$는 쌍극자 위치에서 점전하가 만든 장)이 0이 아니다. 그런데 이 계는 정지해 있으므로 전체 운동량은 0이어야 한다. 그 짝은 전기장 속 전류 고리 안에 있는 **숨은 운동량**(hidden momentum) $\mathbf{m}\times\mathbf{E}/c^2$이다. 전기장 속에서 고리의 한쪽 전하는 퍼텐셜 에너지가 커 상대론적 운동량이 달라지므로, 고리가 정지해 있어도 역학적 운동량의 합이 0이 아니다. 숨은 운동량은 상대성 이론에서 비롯한 효과이며 「전기역학과 상대성 이론」과 대학원 전기역학에서 다시 만난다.

<!-- fig:emag-7-feynman-disk -->

#### ✔ 바로 확인

1. (O/X) 처음에 모든 물체가 정지해 있던 계에서 나중에 물체가 회전하기 시작하면 각운동량 보존이 깨진 것이다.
2. 빈칸: 전자기 각운동량 밀도는 $\boldsymbol{\ell} = \mathbf{r}\times(\quad)$이다.
3. 예제 15에서 축 위의 선전하가 토크를 받지 않는 까닭은?

<details>
<summary>정답</summary>

1. X — 장이 처음부터 각운동량을 품고 있었다면 그것이 물체로 옮겨 간 것이다.
2. $\mathbf{g}$ ($= \varepsilon_0\mathbf{E}\times\mathbf{B}$)
3. 축 위($s = 0$)에서는 팔의 길이가 0이고, 유도 전기장 $E_\phi \propto s$도 0이기 때문이다.

</details>

---

## STEP 4. ⚠️ 오개념 바로잡기

| 흔한 오개념 | 올바른 개념 | 왜 그럴까? |
|---|---|---|
| 회로의 에너지는 전자가 싣고 도선 속을 흘러간다 | 에너지는 도선 주변 공간을 장이 나르고, 저항의 **옆면**으로 들어간다 | 저항선 표면에서 $\mathbf{S}$는 축을 향하고 그 선속이 정확히 $I^2R$이다(③). 전자의 표류 속도는 초속 수십 μm에 불과하다 |
| 연속 방정식은 맥스웰 방정식과 따로 가정한 법칙이다 | 앙페르–맥스웰 법칙의 발산과 가우스 법칙에서 **유도**된다 | 변위 전류 항이 있어야 두 법칙이 전하 보존과 양립한다(①) |
| $\mathbf{S} \ne 0$이면 그곳에서 에너지가 쌓이거나 빠져나간다 | 에너지 수지를 정하는 것은 $\nabla\cdot\mathbf{S}$이다. 정적인 장의 $\mathbf{S}$는 발산 없이 순환한다 | 자석 사이의 축전기(예제 3)는 $S$가 매우 커도 $\nabla\cdot\mathbf{S} = 0$이다 |
| 정지한 계의 장은 운동량·각운동량이 없다 | $\mathbf{E}\times\mathbf{B} \ne 0$이면 정적인 장도 운동량과 각운동량을 품는다 | 방전(예제 12)이나 전류 차단(예제 15) 때 그 양이 물체로 옮겨 간다 |
| $T_{ij}$는 $i$ 방향 운동량이 $j$ 방향으로 흐르는 선속이다 | 운동량 선속은 $-T_{ij}$이다. $T_{ij}n_j$는 면이 둘러싼 쪽이 **받는** 힘이다 | 장선 방향으로는 당김(장력), 옆으로는 밂(압력)이 되도록 부호가 정해져 있다(⑤) |
| 판의 전하 $Q$가 판 사이 장 $E$에서 받는 힘은 $QE$이다 | $QE/2$이다. 판 사이 장의 절반은 그 판 자신이 만든 장이다 | 변형력 텐서로 구하면 $\frac{1}{2}\varepsilon_0E^2A$가 저절로 나온다(예제 9) |
| 복사압은 흡수면이나 반사면이나 같다 | 수직 입사에서 반사면은 흡수면의 **두 배**이고, 비스듬하면 힘의 방향도 다르다 | 반사는 운동량을 뒤집어 돌려보낸다. 반사면의 힘은 늘 법선 방향이다(⑧) |
| 장의 운동량은 빛에만 있는 개념이다 | $\mathbf{g} = \mathbf{S}/c^2$는 모든 전자기장에 성립한다 | 에너지 흐름이 있으면 운동량 밀도가 따라온다. 빛은 $pc = U$인 특별한 경우일 뿐이다 |

---

## STEP 5. 🎓 다음 단계로 한 걸음 더

> [!CAUTION]
> 여기부터는 학부 과정의 범위를 넘는 대학원·연구 수준 맛보기이다. 이 단원의 보존 법칙이 상대성 이론과 장 이론에서 어떻게 하나로 묶이고, 현재 연구에서 어떤 질문으로 이어지는지 보여 주기 위한 것으로, 평가 대상이 아니다.

### 대학원 과목·연구 분야와의 연결

| 분야 | 이어지는 내용 |
|---|---|
| 대학원 전기역학 | 에너지–운동량 텐서 $T^{\mu\nu}$, 숨은 운동량, 분산 매질 속의 에너지 밀도와 군속도 |
| 장 이론 | 뇌터 정리: 시공간 병진 대칭 → 에너지–운동량 보존, 게이지 대칭 → 전하 보존 |
| 양자 광학·광역학 | 빛의 스핀·궤도 각운동량, 광학 집게, 공진기 거울을 빛으로 움직이는 광역학 |
| 플라스마 물리 | 자기 압력·자기 장력과 플라스마 압력의 비 $\beta$, 자기 유체 역학(MHD) |

### 맛보기 ① 네 보존 법칙을 하나로 — 에너지–운동량 텐서

이 단원의 포인팅 정리와 운동량 보존 식은 사실 한 식의 네 성분이다. 시간 좌표 $x^0 = ct$와 공간 좌표를 합친 4차원 시공간에서 $4\times4$ 대칭 텐서

$$
T^{\mu\nu} =
\begin{pmatrix}
u & S_x/c & S_y/c & S_z/c \\
S_x/c & -T_{xx} & -T_{xy} & -T_{xz} \\
S_y/c & -T_{yx} & -T_{yy} & -T_{yz} \\
S_z/c & -T_{zx} & -T_{zy} & -T_{zz}
\end{pmatrix}
$$

를 만들면 $\partial_\mu T^{\mu\nu} = -f^\nu$($f^\nu$는 힘 밀도의 4-벡터)로 쓸 수 있다. $\nu = 0$ 성분이 포인팅 정리, $\nu = 1, 2, 3$ 성분이 운동량 보존이다. 이 텐서가 대칭이라는 사실($T^{0i} = T^{i0}$)이 곧 "운동량 밀도 = 에너지 선속 $/c^2$"이며, ②에서 말한 $\mathbf{S}$를 고르는 근거이다. 대각합이 0이라는 성질($u + T_{ii} = 0$의 상대론적 표현)은 광자의 질량이 0이라는 것과 연결된다. 「전기역학과 상대성 이론」에서 전자기장 텐서 $F^{\mu\nu}$를 배우면 $T^{\mu\nu}$를 $F^{\mu\nu}$의 이차식으로 쓸 수 있다.

### 맛보기 ② 물질 속 빛의 운동량과 빛의 각운동량

굴절률 $n$인 물질 속에서 광자 하나의 운동량은 $n\hbar\omega/c$(민코프스키 꼴)인가, $\hbar\omega/(nc)$(아브라함 꼴)인가? 20세기 초에 시작된 이 **아브라함–민코프스키 논쟁**은, 전체 운동량을 '장의 몫'과 '물질의 몫'으로 어떻게 나누느냐의 문제라는 데로 대체로 정리되었다. 실험마다 측정하는 양이 달라 두 꼴이 각각 다른 실험을 설명한다. 이 단원에서 본 숨은 운동량과 같은 뿌리의 문제이다.

빛은 각운동량도 나른다. 원편광된 빛은 광자당 $\pm\hbar$의 **스핀 각운동량**을 가지며, 이를 흡수한 작은 복굴절 입자는 실제로 회전한다. 또 파면이 나선 모양인 빛(라게르–가우스 빛살)은 광자당 $\ell\hbar$의 **궤도 각운동량**을 가져, 광학 집게로 잡은 입자를 빛살 축 둘레로 공전시킨다. 둘 다 $\boldsymbol{\ell} = \varepsilon_0\mathbf{r}\times(\mathbf{E}\times\mathbf{B})$를 빛살 전체에서 적분한 것이며, 「전자기파」에서 배울 편광과 연결된다.

### 학부 vs 대학원·연구

| 주제 | 학부 (이 단원) | 대학원·연구 |
|---|---|---|
| 보존 법칙 | 전하·에너지·운동량·각운동량을 따로 유도 | 4차원 텐서 $\partial_\mu T^{\mu\nu} = -f^\nu$, 뇌터 정리로 대칭에서 도출 |
| 장의 운동량 | $\mathbf{g} = \varepsilon_0\mathbf{E}\times\mathbf{B}$, 축전기·솔레노이드의 예 | 숨은 운동량, 물질 속 운동량의 분배(아브라함–민코프스키) |
| 힘 계산 | 맥스웰 변형력 텐서의 면적분(정적인 경우) | 시간에 따라 변하는 장, 유전체·자성체 속 변형력, 광학 힘의 수치 계산 |
| 빛의 역학적 효과 | 복사압 $I/c$, $2I/c$, 태양 돛 | 광학 집게, 레이저 냉각, 광역학, 빛의 스핀·궤도 각운동량 |

---

## STEP 6. 🏭 생활·산업·진로 연결

### 사례 1. 송전선과 동축 케이블 — 에너지는 선 사이의 공간을 지난다

- **원리** 포인팅 벡터는 도체 사이·주변 공간을 따라 흐르고, 도체 저항만큼만 옆면으로 들어가 열이 된다(③, 예제 5).
- **어디에 쓰이나** 고압 송전에서 같은 전력을 높은 전압으로 보내면 전류가 줄어 도선으로 스며드는 에너지($I^2R$)가 준다(융합·서술형 11). 동축 케이블과 도파관은 장을 두 도체 사이에 가두어 바깥으로 새는 에너지와 간섭을 없앤다. 인쇄 회로 기판의 고속 신호선도 신호 에너지가 선 사이의 절연층을 지나간다는 관점에서 설계한다.

### 사례 2. 태양 돛 — 연료 없는 추진

- **원리** 반사면의 복사압 $2I\cos^2\theta/c$, 힘의 방향은 돛의 법선(⑧, 예제 13·14).
- **어디에 쓰이나** 2010년 일본의 IKAROS가 행성 간 공간에서 태양 돛 추진을 처음 시연했고, 그 뒤 소형 위성으로 지구 궤도에서 돛을 펼치는 실험이 이어졌다. 돛은 수 μm 두께의 알루미늄 코팅 고분자 막(IKAROS는 약 7.5 μm)으로 만드는데, 그래도 면밀도가 임계값 약 1.5 g/m²보다 커서 태양 중력을 이기기보다 궤도를 서서히 바꾸는 데 쓴다. 강한 레이저로 아주 가벼운 돛을 밀어 먼 별까지 보내자는 구상도 연구되고 있다.

### 사례 3. 광학 집게와 레이저 냉각

- **원리** 빛이 투명한 미세 입자를 지나며 굴절할 때 빛의 운동량 방향이 바뀌고, 그 반작용으로 입자가 빛살의 가장 밝은 곳으로 끌린다.
- **어디에 쓰이나** 광학 집게는 세포·세균·DNA 분자를 붙잡아 pN 단위의 힘을 재며, 그 개발은 2018년 노벨 물리학상의 업적 중 하나이다. 원자가 공명 빛의 광자를 흡수할 때마다 받는 작은 운동량을 이용하면 원자를 μK 수준까지 식힐 수 있다(레이저 냉각).

### 사례 4. 강자기장 자석과 핵융합 플라스마

- **원리** 자기 압력 $B^2/2\mu_0$와 장선을 따른 장력(⑥, 예제 11).
- **어디에 쓰이나** MRI·입자 가속기·핵융합 장치의 초전도 자석은 자기 압력을 견디도록 코일을 강철 구조로 감싼다. 토카막에서는 자기장이 플라스마를 가두는 '벽' 역할을 하며, 플라스마 압력과 자기 압력의 비 $\beta$가 장치 성능을 가늠하는 핵심 변수이다. 태양 표면의 흑점과 코로나 고리도 자기 압력과 장력이 플라스마의 운동을 지배하는 곳이다.

### 관련 진로

| 진로 | 하는 일 | 관련 학과 |
|---|---|---|
| 전력 계통 엔지니어 | 송전 손실 분석, 고압 직류 송전 설계 | 전기공학과 |
| RF·마이크로파 엔지니어 | 케이블·도파관·안테나 설계, 전자기 적합성 시험 | 전자공학과, 전파공학과 |
| 광학·생물물리 연구원 | 광학 집게로 분자 모터·DNA의 힘 측정 | 물리학과, 생명과학과 |
| 자석·핵융합 연구원 | 초전도 자석의 응력 해석, 플라스마 가둠 | 물리학과, 원자핵공학과 |

---

## 🔬 탐구 활동

### 활동 A. (계산 실습) 두 반구 사이의 힘 — 변형력 텐서와 쿨롱 법칙을 맞대어 보기

**목표** 예제 10의 결과 $F = \frac{1}{4\pi\varepsilon_0}\frac{3Q^2}{16R^2}$를 쿨롱 법칙의 직접 적분(몬테카를로)과 변형력 텐서의 면적분(수치 적분) 두 방법으로 계산해 비교한다.

**준비물** python(numpy) 또는 스프레드시트

**과정**
1. 단위를 $\frac{1}{4\pi\varepsilon_0} = 1$, $Q = 1$, $R = 1$로 잡는다. 정답은 $3/16 = 0.1875$이다.
2. **방법 1(쿨롱 법칙)**: 공 속에 고르게 분포한 점 $N$쌍을 뽑는다(정육면체에서 뽑아 공 밖은 버림). 한 점은 북반구($z > 0$), 다른 점은 남반구($z < 0$)인 쌍만 골라 $z$ 방향 힘 $\dfrac{z_1 - z_2}{\lvert\mathbf{r}_1 - \mathbf{r}_2\rvert^3}$의 평균을 구한다. 각 반구의 전하가 $1/2$이므로 평균에 $(1/2)^2$를 곱한다.
3. **방법 2(변형력 텐서)**: 적도 원판 $\int_0^1\frac{1}{8\pi}r^2\cdot2\pi r\,dr$과 반구 껍질 $\int_0^{\pi/2}\frac{1}{8\pi}\cos\theta\cdot2\pi\sin\theta\,d\theta$를 사다리꼴 공식으로 계산해 더한다. ($\frac{1}{4\pi\varepsilon_0} = 1$이면 $\varepsilon_0 = 1/4\pi$, $\frac{1}{2}\varepsilon_0E^2 = E^2/8\pi$.)
4. $N$을 $10^4$, $10^5$, $10^6$으로 늘려 방법 1의 값과 표준 오차를 기록한다.
5. 반구 껍질을 반지름 $2R$, $5R$로 옮기고 원판도 그만큼 넓혀 방법 2를 다시 계산해, 면을 바꿔도 답이 같은지 확인한다.

**결과 기록**

| $N$ 또는 적분면 | 계산한 힘 | 정답과의 차이 (%) | 비고(표준 오차, 계산 시간) |
|---|---|---|---|
| 몬테카를로 $10^4$ | | | |
| 몬테카를로 $10^5$ | | | |
| 몬테카를로 $10^6$ | | | |
| 변형력 텐서(껍질 $R$) | | | |
| 변형력 텐서(껍질 $2R$) | | | |

**생각해 보기**
1. 몬테카를로 오차가 $1/\sqrt{N}$처럼 줄어드는지 확인하고, 같은 정확도를 얻는 데 두 방법의 계산량을 비교해 보자.
2. 껍질을 $2R$로 옮기면 원판의 $R < r < 2R$ 부분에도 압력이 생긴다. 껍질 쪽 장력이 줄어든 만큼을 원판이 정확히 메우는 까닭을 설명해 보자.

### 활동 B. (계산 실습) RC 충전에서 에너지의 행방 — 포인팅 선속으로 장부 맞추기

**목표** 전지($\mathcal{E}$)–저항($R_0$)–원형 평행판 축전기($C$) 회로의 충전 과정에서, 축전기 옆면으로 들어오는 포인팅 선속을 시간에 따라 적분해 축전기에 쌓인 에너지와 비교하고, 전지가 한 일의 절반이 저항에서 열이 됨을 확인한다.

**과정**
1. $\mathcal{E} = 10\ \mathrm{V}$, $R_0 = 1.0\ \mathrm{M\Omega}$, 판 반지름 $5.0\ \mathrm{cm}$, 간격 $1.0\ \mathrm{mm}$로 놓고 $C$와 $\tau = R_0C$를 계산한다.
2. $t = 0$부터 $5\tau$까지 $\tau/50$ 간격으로 $I(t) = (\mathcal{E}/R_0)e^{-t/\tau}$, $V(t) = \mathcal{E}(1 - e^{-t/\tau})$를 계산한다.
3. 각 시각에 판 가장자리의 $E = V/d$, $B = \mu_0I/2\pi R$, $S = EB/\mu_0$와 옆면 선속 $P_C = S\cdot2\pi Rd$를 계산한다.
4. $P_C$를 시간에 대해 사다리꼴 적분한 값 $W_C$, 저항의 $I^2R_0$를 적분한 $W_R$, 전지의 $\mathcal{E}I$를 적분한 $W_\text{전지}$를 구한다.

**결과 기록**

| 양 | 수치 적분 값 | 이론값 |
|---|---|---|
| $W_C = \int P_C\,dt$ | | $\frac{1}{2}C\mathcal{E}^2$ |
| $W_R = \int I^2R_0\,dt$ | | $\frac{1}{2}C\mathcal{E}^2$ |
| $W_\text{전지} = \int\mathcal{E}I\,dt$ | | $C\mathcal{E}^2$ |

**생각해 보기**
1. $P_C$가 가장 큰 시각은 언제인가? $VI$를 미분해 해석적으로도 구해 보자.
2. 저항값을 바꾸어도 $W_R/W_\text{전지}$가 $1/2$로 그대로인 까닭을 설명해 보자.

---

## ✅ 개념 확인 문제

### 기본

**1.** 반지름 $R = 0.10\ \mathrm{m}$인 공 속에서 전류 밀도가 $\mathbf{J} = J_0(r/R)\hat{\mathbf{r}}$, $J_0 = 2.0\ \mathrm{A/m^2}$이다. (1) 공 속 전하 밀도의 시간 변화율 $\partial\rho/\partial t$를 구하시오. (2) 공 표면으로 나가는 전체 전류를 구하고, (1)을 부피 적분한 값과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $-60\ \mathrm{C/(m^3\cdot s)}$ (2) $0.25\ \mathrm{A}$

(1) $\dfrac{\partial\rho}{\partial t} = -\nabla\cdot\mathbf{J} = -\dfrac{1}{r^2}\dfrac{d}{dr}\left(r^2\dfrac{J_0r}{R}\right) = -\dfrac{3J_0}{R} = -60\ \mathrm{C/(m^3\cdot s)}$ (위치에 무관)
(2) $I = 4\pi R^2J_0 = 0.251\ \mathrm{A}$. $\int\dfrac{\partial\rho}{\partial t}d\tau = -\dfrac{3J_0}{R}\cdot\dfrac{4}{3}\pi R^3 = -4\pi R^2J_0$로, 줄어드는 전하가 정확히 나가는 전류와 같다(적분형 연속 방정식).

</details>

**2.** 공기의 절연 파괴 직전 전기장 $3.0\times10^6\ \mathrm{V/m}$와 MRI의 자기장 $1.5\ \mathrm{T}$의 에너지 밀도를 각각 구하고 비교하시오. 자기장 $1.5\ \mathrm{T}$와 같은 에너지 밀도를 갖는 전기장은 얼마인가?

<details>
<summary>정답 및 해설</summary>

**정답** $u_E = 40\ \mathrm{J/m^3}$, $u_B = 9.0\times10^5\ \mathrm{J/m^3}$(약 $2.2\times10^4$배), $E = cB = 4.5\times10^8\ \mathrm{V/m}$

$u_E = \frac{1}{2}(8.854\times10^{-12})(3.0\times10^6)^2 = 39.8\ \mathrm{J/m^3}$, $u_B = \dfrac{(1.5)^2}{2(4\pi\times10^{-7})} = 8.95\times10^5\ \mathrm{J/m^3}$. 두 밀도가 같으려면 $E = B/\sqrt{\varepsilon_0\mu_0} = cB$. 공기 중에서 그런 전기장은 만들 수 없으므로, 실험실에서 큰 장의 에너지를 저장하기에는 자기장이 훨씬 유리하다.

</details>

**3.** 어느 영역에 $\mathbf{E} = (200\ \mathrm{V/m})\hat{\mathbf{x}}$, $\mathbf{B} = (4.0\times10^{-6}\ \mathrm{T})\hat{\mathbf{y}}$가 있다. 포인팅 벡터를 구하고, 법선이 $\hat{\mathbf{z}}$인 넓이 $0.50\ \mathrm{m^2}$의 면을 지나는 일률을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $\mathbf{S} = 637\ \mathrm{W/m^2}\,\hat{\mathbf{z}}$, $318\ \mathrm{W}$

$\hat{\mathbf{x}}\times\hat{\mathbf{y}} = \hat{\mathbf{z}}$, $S = \dfrac{(200)(4.0\times10^{-6})}{4\pi\times10^{-7}} = 637\ \mathrm{W/m^2}$, $P = SA = 318\ \mathrm{W}$.

</details>

**4.** $\mathbf{E} = E_0\hat{\mathbf{z}}$, $E_0 = 2.0\times10^5\ \mathrm{V/m}$만 있는 영역에서 (1) 맥스웰 변형력 텐서의 행렬을 쓰고, (2) 바깥 법선이 $\hat{\mathbf{z}}$인 면과 $\hat{\mathbf{x}}$인 면에 작용하는 단위 넓이당 힘을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\mathsf{T} = 0.177\ \mathrm{Pa}\times\mathrm{diag}(-1, -1, +1)$ (2) $+0.177\ \mathrm{Pa}\,\hat{\mathbf{z}}$(장력), $-0.177\ \mathrm{Pa}\,\hat{\mathbf{x}}$(압력)

$\frac{1}{2}\varepsilon_0E_0^2 = 0.177\ \mathrm{Pa}$. $\hat{\mathbf{z}}$ 면은 장선이 수직으로 뚫어 바깥으로 당기고, $\hat{\mathbf{x}}$ 면은 장선이 스쳐 안으로 민다.

</details>

**5.** 출력 $1.0\ \mathrm{W}$인 레이저 빛이 (1) 완전히 흡수될 때와 (2) 완전히 반사될 때(수직 입사) 면이 받는 힘을 구하시오. (3) 이 레이저를 위로 쏘아 반사시켜 질량 $1.0\ \mu\mathrm{g}$인 거울 조각을 띄울 수 있는가? ($g = 9.80\ \mathrm{m/s^2}$)

<details>
<summary>정답 및 해설</summary>

**정답** (1) $3.3\times10^{-9}\ \mathrm{N}$ (2) $6.7\times10^{-9}\ \mathrm{N}$ (3) 없다.

(1) $P/c = 1.0/(2.998\times10^8) = 3.34\times10^{-9}\ \mathrm{N}$ (2) $2P/c = 6.67\times10^{-9}\ \mathrm{N}$ (3) 무게 $mg = 9.8\times10^{-9}\ \mathrm{N}$이 더 크다. 1 W의 빛으로도 먼지 한 톨 무게를 들지 못한다.

</details>

### 응용

**6.** 저항 $10\ \Omega$, 반지름 $1.0\ \mathrm{mm}$, 길이 $1.0\ \mathrm{cm}$인 원통형 저항기에 $2.0\ \mathrm{A}$가 흐른다. 저항기 표면에서 $E$, $B$, $S$를 구하고, 옆면으로 들어오는 일률이 $I^2R$과 같음을 보이시오.

<details>
<summary>정답 및 해설</summary>

**정답** $E = 2.0\times10^3\ \mathrm{V/m}$, $B = 4.0\times10^{-4}\ \mathrm{T}$, $S = 6.4\times10^5\ \mathrm{W/m^2}$, $P = 40\ \mathrm{W}$

$V = IR = 20\ \mathrm{V}$, $E = V/L = 2000\ \mathrm{V/m}$, $B = \mu_0I/2\pi a = 4.0\times10^{-4}\ \mathrm{T}$, $S = EB/\mu_0 = 6.37\times10^5\ \mathrm{W/m^2}$(축을 향함). 옆면 넓이 $2\pi aL = 6.28\times10^{-5}\ \mathrm{m^2}$, $P = 40\ \mathrm{W} = I^2R$.

</details>

**7.** 반지름 $R = 10\ \mathrm{cm}$인 도체 구를 공기 중에서 표면 전기장이 절연 파괴 값 $3.0\times10^6\ \mathrm{V/m}$가 될 때까지 대전시켰다. (1) 표면이 받는 정전기 압력과 전하를 구하시오. (2) 변형력 텐서로 북반구 껍질이 남반구로부터 받는 힘을 구하고 $Q^2/(32\pi\varepsilon_0R^2)$과 비교하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $40\ \mathrm{Pa}$, $3.3\ \mu\mathrm{C}$ (2) $1.25\ \mathrm{N}$

(1) $P = \frac{1}{2}\varepsilon_0E^2 = 39.8\ \mathrm{Pa}$(바깥으로 당김), $Q = 4\pi\varepsilon_0R^2E = 3.34\times10^{-6}\ \mathrm{C}$
(2) 북반구 껍질을 반구 면(바로 바깥, 장력)과 적도 원판(속은 $E = 0$)으로 둘러싸면 $F = \frac{1}{2}\varepsilon_0E^2\times\pi R^2$(껍질 위 장력의 $z$ 성분을 적분하면 투영 넓이 $\pi R^2$이 나온다) $= 39.8\times0.0314 = 1.25\ \mathrm{N}$. $Q^2/(32\pi\varepsilon_0R^2) = 1.25\ \mathrm{N}$으로 같다.

</details>

**8.** 폭 $w = 2.0\ \mathrm{cm}$인 얇은 금속 띠 두 장이 아주 가깝게 마주 놓여 있고(평행판 전송선), 서로 반대 방향으로 $500\ \mathrm{A}$가 흐른다. 가장자리 효과를 무시하고 (1) 띠 사이의 자기장, (2) 띠가 받는 단위 넓이당 힘과 그 방향, (3) 단위 길이당 힘을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $0.031\ \mathrm{T}$ (2) $393\ \mathrm{Pa}$, 서로 밀어냄 (3) $7.9\ \mathrm{N/m}$

(1) $K = I/w = 2.5\times10^4\ \mathrm{A/m}$, 사이의 장은 $B = \mu_0K = 0.0314\ \mathrm{T}$(바깥은 0)
(2) 각 띠의 안쪽 면에서 장선이 면과 나란하므로 자기 압력 $B^2/2\mu_0 = 393\ \mathrm{Pa}$로 바깥쪽(서로 멀어지는 쪽)으로 민다. 반대 방향 전류끼리 밀어낸다는 사실과 맞는다.
(3) $393\times0.020 = 7.9\ \mathrm{N/m}$

</details>

**9.** 반지름 $10\ \mathrm{cm}$, 간격 $1.0\ \mathrm{mm}$인 원형 평행판 축전기가 저항을 통해 방전하고 있다. 어느 순간 전압이 $50\ \mathrm{V}$, 방전 전류가 $0.20\ \mathrm{A}$였다. 판 가장자리에서 포인팅 벡터의 크기와 방향, 옆면 전체를 지나는 일률을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** $1.6\times10^4\ \mathrm{W/m^2}$, 바깥쪽, $10\ \mathrm{W}$

$E = 5.0\times10^4\ \mathrm{V/m}$, $B = \mu_0I/2\pi R = 4.0\times10^{-7}\ \mathrm{T}$, $S = EB/\mu_0 = 1.59\times10^4\ \mathrm{W/m^2}$. 방전 중에는 $\partial E/\partial t < 0$이라 $\mathbf{B}$가 충전 때와 반대이므로 $\mathbf{S}$가 바깥을 향한다. $P = S\cdot2\pi Rd = 10\ \mathrm{W} = VI$, 즉 $-dU/dt$이다.

</details>

### 융합·서술형

**10. [천문학 연계]** 태양계의 먼지 알갱이(밀도 $2000\ \mathrm{kg/m^3}$, 반지름 $s$인 구, 빛을 모두 흡수한다고 가정)가 받는 복사력과 태양 중력이 같아지는 반지름을 구하고, 이보다 작은 알갱이와 큰 알갱이의 운명을 서술하시오. 이 계산의 가정 가운데 가장 의심스러운 것은 무엇인가? ($L_\odot = 3.828\times10^{26}\ \mathrm{W}$, $M_\odot = 1.989\times10^{30}\ \mathrm{kg}$)

<details>
<summary>정답 및 해설</summary>

**정답** 약 $0.29\ \mu\mathrm{m}$

$F_\text{복사} = \dfrac{L_\odot}{4\pi r^2c}\pi s^2$, $F_\text{중력} = \dfrac{GM_\odot}{r^2}\cdot\dfrac{4}{3}\pi s^3\rho$. 같다고 놓으면 $s = \dfrac{3L_\odot}{16\pi cGM_\odot\rho} = 2.9\times10^{-7}\ \mathrm{m}$.
**예시 답안** 복사력은 $s^2$, 중력은 $s^3$에 비례하므로 작은 알갱이일수록 복사력의 비중이 크다. 이 크기보다 작은 알갱이는 태양계 밖으로 밀려나고(혜성 먼지 꼬리가 태양 반대쪽으로 휘는 까닭), 큰 알갱이는 중력이 이겨 궤도에 남는다. 다만 알갱이 크기가 빛의 파장(약 0.5 μm)과 비슷하므로 "단면적만큼 빛을 모두 흡수한다"는 기하광학 가정이 성립하지 않는다. 실제로는 흡수·산란 효율이 크기에 따라 달라 임계 크기가 이 값과 다소 다르다.

**채점 포인트** ① 두 힘의 식과 $s^2$ 대 $s^3$ 비교 ② 임계 반지름 계산 ③ 작은·큰 알갱이의 운명 ④ 파장과 비슷한 크기에서 기하광학 가정의 한계

</details>

**11. [전력 공학 연계]** 1.0 GW를 송전선 전체 저항 $5.0\ \Omega$인 직류 송전선으로 보낸다. (1) 전압 500 kV와 250 kV일 때 송전 손실을 각각 구하시오. (2) 포인팅 벡터의 관점에서 에너지가 어디를 지나가며, 전압을 높이면 왜 손실이 주는지 서술하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 20 MW(2 %), 80 MW(8 %) (2) 서술

(1) $I = P/V$: 2000 A, 4000 A. $I^2R$ = 20 MW, 80 MW.
(2) **예시 답안** 1 GW의 에너지는 두 도선 사이와 주변 공간을 지나 발전소에서 소비지로 흐른다. 도선 속으로 스며드는 것은 도선 표면의 작은 축 방향 전기장 $E_z = IR/L$과 자기장이 만드는 지름 방향 성분뿐이며 그 선속이 $I^2R$이다. 같은 전력을 높은 전압으로 보내면 공간을 흐르는 $\mathbf{S}$의 주성분(지름 방향 $E$ × 둘레 방향 $B$)은 그대로 1 GW를 나르면서 $B \propto I$는 줄고 $E \propto V$는 커진다. 도선 속으로 스며드는 부분 $\propto E_zB \propto I^2$은 전류의 제곱으로 줄어든다.

**채점 포인트** ① $I^2R$ 계산 ② 에너지가 도선 사이 공간을 지남 ③ 스며드는 성분이 $I^2$에 비례함

</details>

### 실력 다지기

**12.** 동축 케이블의 안쪽 도체(반지름 $1.0\ \mathrm{mm}$)에 단위 길이당 저항 $0.010\ \Omega/\mathrm{m}$가 있고, 바깥 도체 반지름은 $3.0\ \mathrm{mm}$이다. 전압 $1000\ \mathrm{V}$, 전류 $10\ \mathrm{A}$일 때 (1) 안쪽 도체 표면에서 전기장의 축 방향·지름 방향 성분, (2) 그 표면에서 포인팅 벡터가 축과 이루는 각, (3) 단위 길이당 도체로 스며드는 일률과 축 방향으로 나르는 일률을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $E_z = 0.10\ \mathrm{V/m}$, $E_s = 9.1\times10^5\ \mathrm{V/m}$ (2) 약 $1.1\times10^{-7}\ \mathrm{rad}$ (3) $1.0\ \mathrm{W/m}$, $10\ \mathrm{kW}$

(1) $E_z = Ir_l = 0.10\ \mathrm{V/m}$(접선 성분 연속), $E_s = V/(a\ln(b/a)) = 1000/(10^{-3}\ln3) = 9.10\times10^5\ \mathrm{V/m}$
(2) $\mathbf{S} \propto \mathbf{E}\times\hat{\boldsymbol{\phi}}$: $E_s$는 축 방향 성분을, $E_z$는 지름 방향(안쪽) 성분을 만든다. 각 $\approx E_z/E_s = 1.1\times10^{-7}\ \mathrm{rad}$.
(3) 스며드는 일률 $= E_z\cdot\dfrac{I}{2\pi a}\cdot2\pi a = E_zI = I^2r_l = 1.0\ \mathrm{W/m}$, 나르는 일률 $= VI = 10\ \mathrm{kW}$. 에너지 흐름은 거의 축과 나란하고, 1000만분의 1 정도만 도체로 꺾여 들어간다.

</details>

**13.** 넓이 $0.010\ \mathrm{m^2}$, 간격 $1.0\ \mathrm{mm}$인 평행판 축전기의 판 사이를 상대 유전율 5.0, 전도도 $1.0\times10^{-12}\ \mathrm{S/m}$인 물질이 채우고 있다. $100\ \mathrm{V}$로 충전한 뒤 회로를 떼어 놓았다. (1) 전하가 새는 시간 상수, (2) 처음 에너지와 에너지가 절반이 되는 시간을 구하시오. (3) 판 사이의 자기장과 포인팅 벡터는 얼마이며, 에너지는 어떻게 사라지는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 44 s (2) $2.2\ \mu\mathrm{J}$, 15 s (3) 0, 0, 제자리에서 줄 열로

(1) $\tau = \varepsilon/\sigma = 5.0\times8.854\times10^{-12}/1.0\times10^{-12} = 44.3\ \mathrm{s}$
(2) $C = 4.43\times10^{-10}\ \mathrm{F}$, $U_0 = \frac{1}{2}CV^2 = 2.2\times10^{-6}\ \mathrm{J}$. $U \propto e^{-2t/\tau}$이므로 $t = \frac{\tau}{2}\ln2 = 15.3\ \mathrm{s}$.
(3) 예제 2와 같이 전도 전류 $\sigma E$와 변위 전류 $\varepsilon\,\partial E/\partial t$가 모든 점에서 상쇄되어 $\mathbf{B} = 0$, 따라서 $\mathbf{S} = 0$이다. 포인팅 정리는 $\partial u/\partial t = -\mathbf{J}\cdot\mathbf{E}$가 되어, 장의 에너지가 흘러가지 않고 각 점에서 곧바로 열로 바뀐다.

</details>

**14.** 완전 반사 돛을 햇빛에 대해 법선이 $\theta$만큼 기울도록 놓을 때, 햇빛에 수직인 방향의 힘(궤도를 바꾸는 성분)을 $2IA/c$ 단위로 계산하면 다음과 같다.

| $\theta$ | $0°$ | $15°$ | $30°$ | $45°$ | $60°$ |
|---|---|---|---|---|---|
| 수직 성분 ($2IA/c$ 단위) | 0 | 0.241 | 0.375 | 0.354 | 0.217 |

(1) 이 값들이 $\cos^2\theta\sin\theta$임을 보이시오. (2) 수직 성분이 최대가 되는 각과 최댓값을 구하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) 풀이 참고 (2) $\theta = \tan^{-1}(1/\sqrt{2}) \approx 35.3°$, $0.385$

(1) 힘은 법선 방향으로 크기 $(2IA/c)\cos^2\theta$이고, 법선이 햇빛과 $\theta$를 이루므로 햇빛에 수직인 성분은 $\cos^2\theta\sin\theta$배이다. ($\theta = 30°$: $0.75\times0.5 = 0.375$)
(2) $f(\theta) = \cos^2\theta\sin\theta$, $f' = \cos^3\theta - 2\cos\theta\sin^2\theta = 0$에서 $\tan^2\theta = 1/2$. $f_\text{max} = \frac{2}{3}\cdot\frac{1}{\sqrt{3}} = 0.385$. 표에서 $30°$와 $45°$ 사이에 최대가 있다는 것과 맞는다.

</details>

**15.** 점전하 $q$ 두 개가 $z = \pm a$에 있다. (1) 위쪽 전하가 받는 힘을 $z = 0$ 평면(과 위쪽의 무한히 큰 반구)에 대한 변형력 텐서의 적분으로 구해 쿨롱 법칙과 비교하시오. (2) 아래쪽 전하가 $-q$이면 결과가 어떻게 바뀌는지 장력·압력으로 설명하시오.

<details>
<summary>정답 및 해설</summary>

**정답** (1) $\dfrac{q^2}{4\pi\varepsilon_0(2a)^2}$, 척력 (2) 같은 크기의 인력

(1) 무한히 먼 반구에서는 $E \propto 1/r^2$이라 기여가 0이다. $z = 0$ 평면에서 두 전하의 장은 평면과 나란하고 크기 $E = \dfrac{2q}{4\pi\varepsilon_0}\dfrac{r}{(r^2 + a^2)^{3/2}}$이다. 압력이므로 $\mathbf{t} = +\frac{1}{2}\varepsilon_0E^2\hat{\mathbf{z}}$(바깥 법선 $-\hat{\mathbf{z}}$)이고

$$
\begin{aligned}F_z &= \frac{\varepsilon_0}{2}\cdot\frac{4q^2}{16\pi^2\varepsilon_0^2}\int_0^\infty\frac{r^2\cdot2\pi r\,dr}{(r^2 + a^2)^3} \\
&= \frac{q^2}{4\pi\varepsilon_0}\cdot\frac{1}{4a^2}\end{aligned}
$$

($\int_0^\infty r^3(r^2 + a^2)^{-3}dr = 1/4a^2$.) 쿨롱 법칙 $q^2/[4\pi\varepsilon_0(2a)^2]$과 같다.
(2) 장이 평면을 수직으로 뚫고 크기는 $\dfrac{2q}{4\pi\varepsilon_0}\dfrac{a}{(r^2 + a^2)^{3/2}}$이다. 장력이 위쪽 전하를 아래로 당긴다. $\int_0^\infty a^2r(r^2 + a^2)^{-3}dr = 1/4a^2$이므로 크기가 같은 인력이다.

</details>

### 도전

**16. [유도]** 예제 15를 바꾸어, 그림과 같이 솔레노이드(반지름 $R = 2.0\ \mathrm{cm}$, 처음 $B_0 = 0.80\ \mathrm{T}$) **안쪽**에 반지름 $a = 1.0\ \mathrm{cm}$인 원통 껍질(전하 $+Q$), 바깥에 반지름 $b = 4.0\ \mathrm{cm}$인 원통 껍질(전하 $-Q$)을 두었다. $Q = 2.0\ \mu\mathrm{C}$. (1) 장의 각운동량을 구하시오. (2) 전류를 끈 뒤 두 껍질 각각의 각운동량을 구하고, 합이 (1)과 같음을 보이시오. (3) 두 껍질은 같은 방향으로 도는가?

<!-- fig:emag-7-q-challenge16-layout -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $L_z = -\frac{1}{2}QB_0(R^2 - a^2) = -2.4\times10^{-10}\ \mathrm{kg\cdot m^2/s}$ (2) 안쪽 $+8.0\times10^{-11}$, 바깥 $-3.2\times10^{-10}$ (3) 반대 방향

(1) $\mathbf{E}$는 $a < s < b$에, $\mathbf{B}$는 $s < R$에 있으므로 겹치는 곳은 $a < s < R$이다. 예제 15처럼 $\ell_z = -\lambda B_0/2\pi$가 상수이므로 $L_z = -\frac{\lambda B_0}{2\pi}\pi(R^2 - a^2)l = -\frac{1}{2}QB_0(R^2 - a^2)$.
(2) 안쪽 껍질: $E_\phi(a) = -\frac{a}{2}\dot{B}$, $N_z = Qa\,E_\phi = -\frac{Qa^2}{2}\dot{B}$, $\Delta L = +\frac{1}{2}Qa^2B_0 = 8.0\times10^{-11}$. 바깥 껍질: 예제 15와 같이 $\Delta L = -\frac{1}{2}QR^2B_0 = -3.2\times10^{-10}$. 합 $-\frac{1}{2}QB_0(R^2 - a^2) = -2.4\times10^{-10}$ ✓
(3) 부호가 반대이므로 반대 방향으로 돈다. 안쪽 껍질은 자기 선속의 일부($\pi a^2$)만, 바깥 껍질은 전체($\pi R^2$)를 감싸기 때문이다.

**채점 포인트** ① 겹치는 영역 $a < s < R$의 판단 ② 각 껍질 위치의 유도 전기장(안쪽은 $\propto a$, 바깥은 $\propto R^2/b$) ③ 각충격량 합 = 장의 각운동량 ④ 회전 방향 해석

</details>

**17. [실험 설계·오류 찾기]** 켈빈의 절대 전위계는 평행판 사이의 인력을 저울로 재어 전압을 정한다. 넓이 $A = 20\ \mathrm{cm^2}$인 움직이는 판(둘레를 보호 고리가 감싸 가장자리 효과를 없앰)과 고정판의 간격이 $2.0\ \mathrm{mm}$이고, 잰 힘이 $5.0\ \mathrm{mN}$이었다. (1) 전압을 구하시오. (2) 한 학생이 $F = QE$로 계산해 다른 값을 얻었다. 그 값과 잘못된 까닭을 쓰시오. (3) 보호 고리가 없다면 측정된 전압은 실제보다 크게 나오는가, 작게 나오는가?

<details>
<summary>정답 및 해설</summary>

**정답** (1) 약 $1.50\ \mathrm{kV}$ (2) 약 $1.06\ \mathrm{kV}$ (3) 크게 나온다.

(1) $F = \dfrac{\varepsilon_0AV^2}{2d^2}$에서 $V = d\sqrt{\dfrac{2F}{\varepsilon_0A}} = (2.0\times10^{-3})\sqrt{\dfrac{2(5.0\times10^{-3})}{(8.854\times10^{-12})(2.0\times10^{-3})}} = 1.50\times10^3\ \mathrm{V}$
(2) $F = QE = \varepsilon_0AV^2/d^2$로 놓으면 $V = 1.06\ \mathrm{kV}$($1/\sqrt{2}$배). 판 사이 장의 절반은 움직이는 판 자신이 만든 것이어서 자기 자신에게 힘을 주지 않는다. 변형력 텐서로는 판 사이 면의 장력 $\frac{1}{2}\varepsilon_0E^2$이 바로 나온다.
(3) 보호 고리가 없으면 가장자리 장 때문에 실효 넓이가 $A$보다 커져 같은 전압에서 힘이 더 크다. 이 힘을 넓이 $A$로 해석하면 $V$를 실제보다 크게 계산한다(넓이 5 % 증가면 약 2.5 % 크게).

**채점 포인트** ① 장력 $\frac{1}{2}\varepsilon_0E^2$로 전압 계산 ② 자기 장을 빼야 한다는 오류 진단 ③ 가장자리 장 → 실효 넓이 증가 → 전압 과대 추정

</details>

**18. [개념 유도]** 점전하 $q_1$이 원점에서 속도 $v\hat{\mathbf{x}}$로, 같은 크기의 전하 $q_2 = q_1 = q$가 점 $(d, 0, 0)$에서 속도 $v\hat{\mathbf{y}}$로 지나가는 그림과 같은 순간을 생각하자($v \ll c$, 움직이는 점전하의 자기장은 $\mathbf{B} = \frac{\mu_0}{4\pi}\frac{q\mathbf{v}\times\hat{\mathbf{n}}}{d^2}$로 근사, $\hat{\mathbf{n}}$은 원천에서 관측점을 향하는 단위 벡터, $d$는 거리). (1) 각 전하가 상대방에게서 받는 자기력을 구하시오. (2) 두 자기력의 합이 0이 아님을 보이고 전기력과의 크기 비를 구하시오. (3) 이 결과가 운동량 보존과 어떻게 양립하는지 서술하시오.

<!-- fig:emag-7-q-challenge18-charges -->

<details>
<summary>정답 및 해설</summary>

**정답** (1) $q_2$: 0, $q_1$: $-\dfrac{\mu_0q^2v^2}{4\pi d^2}\hat{\mathbf{y}}$ (2) 비 $v^2/c^2$ (3) 서술

(1) $q_1$이 $q_2$ 위치에 만드는 장: $\hat{\mathbf{n}} = \hat{\mathbf{x}}$, $\mathbf{v}_1\times\hat{\mathbf{x}} = 0$이므로 $\mathbf{B}_1 = 0$, $q_2$는 자기력을 받지 않는다. $q_2$가 $q_1$ 위치에 만드는 장: $\hat{\mathbf{n}} = -\hat{\mathbf{x}}$, $\hat{\mathbf{y}}\times(-\hat{\mathbf{x}}) = \hat{\mathbf{z}}$, $\mathbf{B}_2 = \frac{\mu_0qv}{4\pi d^2}\hat{\mathbf{z}}$. $q_1$이 받는 힘 $q\,v\hat{\mathbf{x}}\times\mathbf{B}_2 = -\frac{\mu_0q^2v^2}{4\pi d^2}\hat{\mathbf{y}}$.
(2) 합이 $-\frac{\mu_0q^2v^2}{4\pi d^2}\hat{\mathbf{y}} \ne 0$이다(전기력은 크기가 같고 방향이 반대라 상쇄). 쿨롱 힘과의 비는 $\mu_0\varepsilon_0v^2 = v^2/c^2$이다.
(3) **예시 답안** 두 전하의 역학적 운동량 합은 보존되지 않지만, 두 전하의 장이 겹친 공간의 운동량 $\int\varepsilon_0\mathbf{E}\times\mathbf{B}\,d\tau$가 시간에 따라 변하며 그 차이를 정확히 메운다(⑤의 $\frac{d}{dt}(\mathbf{p}_\text{역학} + \mathbf{p}_\text{장}) = 0$). 작용–반작용 법칙은 전자기에서는 일반적으로 성립하지 않으며, 성립하는 것은 '전하 + 장'의 운동량 보존이다. 효과는 $v^2/c^2$ 정도로 작아 일상에서는 보이지 않는다.

**채점 포인트** ① 두 자기장의 바른 계산(한쪽은 0) ② 알짜 자기력과 비 $v^2/c^2$ ③ 장의 운동량으로 보존 회복

</details>

---

## 📝 한눈에 정리

### 핵심 요약

- **연속 방정식** $\partial\rho/\partial t + \nabla\cdot\mathbf{J} = 0$은 앙페르–맥스웰 법칙과 가우스 법칙에서 유도되는 **국소** 전하 보존이다. 도체 속 전하는 $\tau = \varepsilon/\sigma$로 사라진다.
- **포인팅 정리** $\partial u/\partial t + \nabla\cdot\mathbf{S} = -\mathbf{J}\cdot\mathbf{E}$는 로런츠 힘이 하는 일과 맥스웰 방정식에서 나오는 에너지 보존의 국소 꼴이다.
- 직류 저항선·동축 케이블에서 에너지는 도체 사이·주변 공간을 흐르고, 저항의 **옆면**으로 들어가 $I^2R$이 된다.
- 충전되는 축전기와 전류가 늘어나는 솔레노이드도 에너지가 **옆면**으로 들어와 $\frac{1}{2}CV^2$, $\frac{1}{2}LI^2$로 쌓인다.
- 로런츠 힘 밀도는 $\mathbf{f} = \nabla\cdot\mathsf{T} - \varepsilon_0\mu_0\,\partial\mathbf{S}/\partial t$로 쓸 수 있고, 장의 운동량 밀도는 $\mathbf{g} = \mathbf{S}/c^2$, 운동량 선속은 $-\mathsf{T}$이다.
- **맥스웰 변형력 텐서**는 장선 방향으로 장력, 수직 방향으로 압력을 주며 크기는 에너지 밀도와 같다. 정적인 힘은 $\mathbf{F} = \oint\mathsf{T}\cdot d\mathbf{a}$로 구한다.
- 축전기 판의 인력 $\sigma^2/2\varepsilon_0$, 대전된 구의 두 반구 사이 척력 $\frac{1}{4\pi\varepsilon_0}\frac{3Q^2}{16R^2}$, 자기 압력 $B^2/2\mu_0$가 텐서의 면적분으로 바로 나온다.
- **복사압**은 흡수면 $I/c$, 반사면 $2I/c$이며 비스듬하면 반사면은 $2I\cos^2\theta/c$를 법선 방향으로 받는다.
- 정적인 장도 운동량·**각운동량** $\boldsymbol{\ell} = \mathbf{r}\times\mathbf{g}$를 품으며, 장이 사라질 때 전하로 옮겨 간다(원판 역설). 정지한 계의 전체 운동량이 0이 되려면 숨은 운동량까지 고려해야 한다.

| 주요 식 | 쓰임 |
|---|---|
| $\partial\rho/\partial t + \nabla\cdot\mathbf{J} = 0$ | 전하 보존 |
| $u = \frac{\varepsilon_0}{2}E^2 + \frac{1}{2\mu_0}B^2$, $\mathbf{S} = \frac{1}{\mu_0}\mathbf{E}\times\mathbf{B}$ | 에너지 밀도와 에너지 선속 |
| $\partial u/\partial t + \nabla\cdot\mathbf{S} = -\mathbf{J}\cdot\mathbf{E}$ | 포인팅 정리 |
| $T_{ij} = \varepsilon_0(E_iE_j - \frac{1}{2}\delta_{ij}E^2) + \frac{1}{\mu_0}(B_iB_j - \frac{1}{2}\delta_{ij}B^2)$ | 맥스웰 변형력 텐서 |
| $\mathbf{g} = \varepsilon_0\mathbf{E}\times\mathbf{B} = \mathbf{S}/c^2$ | 장의 운동량 밀도 |
| $\partial\mathbf{g}/\partial t - \nabla\cdot\mathsf{T} = -\mathbf{f}$, 정적이면 $\mathbf{F} = \oint\mathsf{T}\cdot d\mathbf{a}$ | 운동량 보존, 힘 계산 |
| $P = I/c$ (흡수), $2I/c$ (반사) | 복사압 |
| $\boldsymbol{\ell} = \varepsilon_0\mathbf{r}\times(\mathbf{E}\times\mathbf{B})$ | 장의 각운동량 밀도 |

### 핵심 용어

| 용어 | 뜻 |
|---|---|
| 연속 방정식 | 전하 밀도의 감소율이 전류 밀도의 발산과 같다는 국소 전하 보존 식 |
| 국소 보존 | 어떤 양이 사라진 만큼 경계를 지나 흘러 나갔다는 보존(전역 보존보다 강함) |
| 전하 완화 시간 | 도체 내부의 전하가 $1/e$로 줄어드는 시간 $\varepsilon/\sigma$ |
| 전자기 에너지 밀도 | 단위 부피당 장의 에너지 $u = \frac{\varepsilon_0}{2}E^2 + \frac{B^2}{2\mu_0}$ |
| 포인팅 벡터(Poynting vector) | 단위 시간·단위 넓이당 지나는 전자기 에너지 $\mathbf{E}\times\mathbf{B}/\mu_0$ |
| 포인팅 정리(Poynting's theorem) | 장의 에너지 변화·에너지 흐름·전하에 한 일 사이의 보존 관계 |
| 로런츠 힘 밀도 | 단위 부피의 전하·전류가 받는 힘 $\rho\mathbf{E} + \mathbf{J}\times\mathbf{B}$ |
| 맥스웰 변형력 텐서(Maxwell stress tensor) | 면에 작용하는 전자기 힘과 운동량 흐름을 주는 대칭 2계 텐서 $T_{ij}$ |
| 전자기 운동량 밀도 | 단위 부피당 장의 운동량 $\mathbf{g} = \varepsilon_0\mathbf{E}\times\mathbf{B}$ |
| 장력·압력(장선의) | 장선 방향으로 당기고 수직 방향으로 미는 힘, 크기 $u$ |
| 자기 압력 | 자기장선이 옆으로 미는 압력 $B^2/2\mu_0$ |
| 복사압(radiation pressure) | 전자기파가 운동량을 전달해 면에 주는 압력 |
| 태양 돛(solar sail) | 햇빛의 복사압으로 추진하는 가벼운 반사막 |
| 전자기 각운동량 | 장이 품는 각운동량, 밀도 $\mathbf{r}\times\mathbf{g}$ |
| 숨은 운동량(hidden momentum) | 전기장 속 전류 고리가 정지해 있어도 가지는 상대론적 역학적 운동량 $\mathbf{m}\times\mathbf{E}/c^2$ |

### 다음 단원으로

이 단원에서 장은 에너지를 $\mathbf{S}$로, 운동량을 $\mathbf{S}/c^2$로 나른다는 것을 맥스웰 방정식에서 끌어냈다. 그런데 회로와 축전기에서 본 에너지 흐름은 도체에 묶여 있었다. 장이 전하와 도체를 떠나 스스로 퍼져 나갈 수는 없을까? 다음 단원 「전자기파」에서는 맥스웰 방정식에서 파동 방정식을 얻고, 평면파가 나르는 세기와 운동량, 매질의 경계에서 반사·투과될 때 에너지가 어떻게 나뉘는지(프레넬 식), 도체 속에서 에너지가 얼마나 깊이 스며드는지(표피 깊이)를 이 단원의 포인팅 정리와 변형력 텐서로 계산한다.
