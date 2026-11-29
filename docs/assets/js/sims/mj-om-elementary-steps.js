/* 무기화학 10 ⑧~⑩: 유기 금속 기본 반응 장부 — 출발 착물과 기본 반응을 고르면 구조와 산화 상태·d 전자·VE·배위수가 바뀐다 */
Sims.register('mj-om-elementary-steps', {
  title: '기본 반응 장부 — 산화 상태·d 전자·VE·배위수는 어떻게 바뀌나',
  caption: '출발 착물과 기본 반응을 고르면 3D 구조가 바뀌고, 표에 반응 전 → 후의 산화 상태·d 전자 수·VE(이온 모형과 공유 모형)·배위수가 나온다. ' +
    '조건이 맞지 않는 조합(18전자 착물의 산화성 첨가, trans 두 리간드의 환원성 제거, β 수소가 없는 알킬의 β-수소 제거, d⁰ 금속의 산화성 첨가 등)을 고르면 그 까닭을 보여 준다. ' +
    '생성물의 리간드 배치는 원고의 설명(산화성 첨가의 두 H 는 cis, SN2형 CH₃I 첨가는 trans, 이동 삽입·환원성 제거는 cis 짝)에 맞춘 모형이다.',
  init: function (api) {
    var D = {"starts":["vaska","wilk","mn","pd0","cispd","transpd","zrme","zret"],"rx":[["bind","리간드 결합"],["diss","리간드 해리"],["oaH2","산화성 첨가 H₂"],["oaMeI","산화성 첨가 CH₃I"],["oaPhBr","산화성 첨가 PhBr"],["re","환원성 제거"],["ins","이동 삽입"],["bh","β-수소 제거"]],"steps":{"vaska":{"name":"바스카 착물","node":{"f":"trans-IrCl(CO)(PPh₃)₂","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},"r":{"bind":{"node":{"f":"IrCl(CO)₂(PPh₃)₂","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":1,"d":8,"vei":18,"vec":18,"cn":5},"note":"CO 하나가 축 자리에 붙어 18전자 5배위."},"diss":{"node":{"f":"IrCl(CO)(PPh₃)","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"kind":"vac","dir":[-1.0,0.0,0.0]}],"geom":"T자형","nogeom":false,"formal":false,"os":1,"d":8,"vei":14,"vec":14,"cn":3},"note":"PPh₃ 하나가 떨어져 14전자 T자형."},"oaH2":{"node":{"f":"IrH₂Cl(CO)(PPh₃)₂","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},"note":"협동 메커니즘: 두 H 가 cis 로 들어온다."},"oaMeI":{"node":{"f":"Ir(CH₃)ICl(CO)(PPh₃)₂","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CH₃","dir":[0.0,1.0,0.0]},{"lab":"I","col":"var(--fig-violet)","dir":[0.0,-1.0,0.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},"note":"SN2형: CH₃ 와 I 가 trans 로 붙는다."},"oaPhBr":{"node":{"f":"Ir(Ph)BrCl(CO)(PPh₃)₂","m":"Ir","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"Ph","dir":[0.0,1.0,0.0]},{"lab":"Br","col":"var(--fig-green)","dir":[0.0,0.0,1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},"note":"협동형에 가까운 산화성 첨가: Ph 와 Br 가 cis."},"re":{"warn":"환원성 제거로 이을 X형 리간드 두 개(알킬·H·아릴·할로젠의 cis 짝)가 없다."},"ins":{"warn":"이동할 알킬·H 와 그 cis 자리의 CO·알켄 짝이 없다."},"bh":{"warn":"β 탄소에 수소를 가진 알킬이 없다."}}},"wilk":{"name":"RhCl(PPh₃)₃","node":{"f":"RhCl(PPh₃)₃","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PPh₃","dir":[0.0,0.0,1.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},"r":{"bind":{"warn":"평면 사각 16전자이지만 PPh₃ 가 커서 다섯째 PPh₃ 는 붙지 않는다. 먼저 해리해 일하는 화학종을 만든다."},"diss":{"node":{"f":"RhCl(PPh₃)₂","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"kind":"vac","dir":[0.0,0.0,1.0]}],"geom":"T자형","nogeom":false,"formal":false,"os":1,"d":8,"vei":14,"vec":14,"cn":3},"note":"14전자 T자형 — 윌킨슨 순환에서 일하는 화학종."},"oaH2":{"node":{"f":"RhH₂Cl(PPh₃)₃","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]},{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},"note":"두 H 가 cis. (실제 순환에서는 PPh₃ 가 먼저 떨어진다.)"},"oaMeI":{"warn":"이 단원에서 다루지 않는 조합이다(윌킨슨 촉매는 H₂ 와 반응한다)."},"oaPhBr":{"warn":"이 단원에서 다루지 않는 조합이다."},"re":{"warn":"환원성 제거로 이을 X형 리간드 두 개(알킬·H·아릴·할로젠의 cis 짝)가 없다."},"ins":{"warn":"이동할 알킬·H 와 그 cis 자리의 CO·알켄 짝이 없다."},"bh":{"warn":"β 탄소에 수소를 가진 알킬이 없다."}}},"mn":{"name":"CH₃Mn(CO)₅","node":{"f":"CH₃Mn(CO)₅","m":"Mn","q":0,"ligs":[{"lab":"CH₃","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,-1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":1,"d":6,"vei":18,"vec":18,"cn":6},"r":{"bind":{"warn":"18전자 착물이다. 첨가하면 20전자가 되어 반결합 오비탈을 채워야 하므로 일어나지 않는다(먼저 리간드가 떨어져야 한다)."},"diss":{"node":{"f":"CH₃Mn(CO)₄","m":"Mn","q":0,"ligs":[{"lab":"CH₃","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,-1.0]},{"kind":"vac","dir":[1.0,0.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":1,"d":6,"vei":16,"vec":16,"cn":5},"note":"CO 하나가 떨어져 16전자."},"oaH2":{"warn":"18전자 착물이다. 첨가하면 20전자가 되어 반결합 오비탈을 채워야 하므로 일어나지 않는다(먼저 리간드가 떨어져야 한다)."},"oaMeI":{"warn":"18전자 착물이다. 첨가하면 20전자가 되어 반결합 오비탈을 채워야 하므로 일어나지 않는다(먼저 리간드가 떨어져야 한다)."},"oaPhBr":{"warn":"18전자 착물이다. 첨가하면 20전자가 되어 반결합 오비탈을 채워야 하므로 일어나지 않는다(먼저 리간드가 떨어져야 한다)."},"re":{"warn":"알킬은 하나뿐이고 나머지는 CO 다. 환원성 제거로 이을 X형 짝이 없다."},"ins":{"node":{"f":"CH₃C(O)Mn(CO)₄","m":"Mn","q":0,"ligs":[{"lab":"C(O)CH₃","dir":[1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,-1.0]},{"kind":"vac","dir":[0.0,1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":1,"d":6,"vei":16,"vec":16,"cn":5},"note":"cis 메틸이 이웃 CO 로 옮겨 가 아세틸, CH₃ 자리가 빈다(16전자)."},"bh":{"warn":"메틸에는 β 탄소가 없다. 게다가 18전자라 cis 빈자리도 없다."}}},"pd0":{"name":"Pd(PPh₃)₂","node":{"f":"Pd(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]}],"geom":"선형","nogeom":false,"formal":false,"os":0,"d":10,"vei":14,"vec":14,"cn":2},"r":{"bind":{"node":{"f":"Pd(PPh₃)₃","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,0.0,1.0]},{"lab":"PPh₃","dir":[0.866,0.0,-0.5]},{"lab":"PPh₃","dir":[-0.866,0.0,-0.5]}],"geom":"삼각 평면","nogeom":false,"formal":false,"os":0,"d":10,"vei":16,"vec":16,"cn":3},"note":"PPh₃ 가 다시 붙어 16전자."},"diss":{"warn":"14전자 2배위 착물에서 더 떨어지면 12전자 Pd 원자가 되어 불안정하다(이 단원에서 다루지 않음)."},"oaH2":{"warn":"이 단원에서 다루지 않는 조합이다(Pd(0)은 Ar–X 의 산화성 첨가가 핵심)."},"oaMeI":{"node":{"f":"trans-(CH₃)PdI(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]},{"lab":"CH₃","dir":[-1.0,0.0,0.0]},{"lab":"I","col":"var(--fig-violet)","dir":[1.0,0.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},"note":"Pd(0) → Pd(II), 16전자 평면 사각형."},"oaPhBr":{"node":{"f":"trans-PhPdBr(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]},{"lab":"Ph","dir":[-1.0,0.0,0.0]},{"lab":"Br","col":"var(--fig-green)","dir":[1.0,0.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},"note":"교차 짝지음의 첫 단계: Pd(0) → Pd(II)."},"re":{"warn":"환원성 제거로 이을 X형 리간드 두 개(알킬·H·아릴·할로젠의 cis 짝)가 없다."},"ins":{"warn":"이동할 알킬·H 와 그 cis 자리의 CO·알켄 짝이 없다."},"bh":{"warn":"β 탄소에 수소를 가진 알킬이 없다."}}},"cispd":{"name":"cis-PdMe₂(PMe₃)₂","node":{"f":"cis-PdMe₂(PMe₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PMe₃","dir":[0.0,1.0,0.0]},{"lab":"PMe₃","dir":[1.0,0.0,0.0]},{"lab":"CH₃","dir":[-1.0,0.0,0.0]},{"lab":"CH₃","dir":[0.0,-1.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},"r":{"bind":{"warn":"평면 사각 16전자이지만 이 단원에서는 다섯째 리간드의 결합을 다루지 않는다."},"diss":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaH2":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaMeI":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaPhBr":{"warn":"이 단원에서 다루지 않는 조합이다."},"re":{"node":{"f":"Pd(PMe₃)₂ + C₂H₆","m":"Pd","q":0,"ligs":[{"lab":"PMe₃","dir":[0.0,1.0,0.0]},{"lab":"PMe₃","dir":[1.0,0.0,0.0]}],"geom":"(14전자, 선형으로 펴진다)","nogeom":false,"formal":false,"os":0,"d":10,"vei":14,"vec":14,"cn":2},"note":"cis 인 두 메틸이 이어져 에테인이 나간다: Pd(II) → Pd(0)."},"ins":{"warn":"이동할 알킬·H 와 그 cis 자리의 CO·알켄 짝이 없다."},"bh":{"warn":"메틸에는 β 탄소가 없다."}}},"transpd":{"name":"trans-PdMe₂(PMe₃)₂","node":{"f":"trans-PdMe₂(PMe₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PMe₃","dir":[0.0,1.0,0.0]},{"lab":"PMe₃","dir":[0.0,-1.0,0.0]},{"lab":"CH₃","dir":[-1.0,0.0,0.0]},{"lab":"CH₃","dir":[1.0,0.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},"r":{"bind":{"warn":"평면 사각 16전자이지만 이 단원에서는 다섯째 리간드의 결합을 다루지 않는다."},"diss":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaH2":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaMeI":{"warn":"이 단원에서 다루지 않는 조합이다."},"oaPhBr":{"warn":"이 단원에서 다루지 않는 조합이다."},"re":{"warn":"두 메틸이 trans(180°)다. 오비탈이 겹칠 수 없어 바로 제거되지 않는다 — 먼저 cis 로 이성질화해야 한다."},"ins":{"warn":"이동할 알킬·H 와 그 cis 자리의 CO·알켄 짝이 없다."},"bh":{"warn":"메틸에는 β 탄소가 없다."}}},"zrme":{"name":"[Cp₂ZrCH₃]⁺","node":{"f":"[Cp₂ZrCH₃]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"CH₃","dir":[-0.8,0.0,0.6]},{"kind":"vac","dir":[0.8,0.0,0.6]}],"geom":"쐐기","nogeom":false,"formal":false,"os":4,"d":0,"vei":14,"vec":14,"cn":3},"r":{"bind":{"node":{"f":"[Cp₂Zr(CH₃)(C₂H₄)]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"CH₃","dir":[-0.8,0.0,0.6]},{"lab":"C₂H₄","kind":"alkene","dir":[0.8,0.0,0.6],"axis":[0.0,1.0,0.0]}],"geom":"유사 사면체","nogeom":false,"formal":false,"os":4,"d":0,"vei":16,"vec":16,"cn":4},"note":"빈자리에 에텐이 σ 주개로만 붙는다(d⁰, 역결합 없음)."},"diss":{"warn":"14전자 양이온에서 Cp 나 메틸은 떨어지지 않는다."},"oaH2":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"oaMeI":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"oaPhBr":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"re":{"warn":"d⁰ Zr(IV) 은 산화 상태를 2 내릴 수 있지만 X형 cis 짝(메틸 하나뿐)이 없다."},"ins":{"warn":"삽입하려면 먼저 알켄이 빈자리에 배위해야 한다(‘리간드 결합’을 먼저 골라 보자)."},"bh":{"warn":"메틸에는 β 탄소가 없다."}}},"zret":{"name":"[Cp₂ZrEt]⁺","node":{"f":"[Cp₂ZrCH₂CH₃]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"CH₂CH₃","dir":[-0.8,0.0,0.6]},{"kind":"vac","dir":[0.8,0.0,0.6]}],"geom":"쐐기","nogeom":false,"formal":false,"os":4,"d":0,"vei":14,"vec":14,"cn":3},"r":{"bind":{"node":{"f":"[Cp₂Zr(Et)(C₂H₄)]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"CH₂CH₃","dir":[-0.8,0.0,0.6]},{"lab":"C₂H₄","kind":"alkene","dir":[0.8,0.0,0.6],"axis":[0.0,1.0,0.0]}],"geom":"유사 사면체","nogeom":false,"formal":false,"os":4,"d":0,"vei":16,"vec":16,"cn":4},"note":"빈자리에 에텐이 붙는다."},"diss":{"warn":"14전자 양이온에서 Cp 나 에틸은 떨어지지 않는다."},"oaH2":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"oaMeI":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"oaPhBr":{"warn":"d⁰ 금속이다. 산화 상태를 2 올릴 d 전자가 없어 산화성 첨가를 할 수 없다(H₂ 는 σ 결합 복분해로 반응)."},"re":{"warn":"X형 리간드가 에틸 하나뿐이다."},"ins":{"warn":"삽입하려면 먼저 알켄이 배위해야 한다."},"bh":{"node":{"f":"[Cp₂ZrH(C₂H₄)]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"H","dir":[-0.8,0.0,0.6]},{"lab":"C₂H₄","kind":"alkene","dir":[0.8,0.0,0.6],"axis":[0.0,1.0,0.0]}],"geom":"유사 사면체","nogeom":false,"formal":false,"os":4,"d":0,"vei":16,"vec":16,"cn":4},"note":"β 수소가 cis 빈자리로 옮겨 가 Zr–H 와 배위한 에텐(16전자). 중합의 사슬 종결 단계."}}}}};

  var ROMAN = {'-2': '−II', '-1': '−I', '0': '0', '1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V', '6': 'VI'};
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function dn(n) { return 'd' + String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
  function osTxt(nd) { return (nd.formal ? '형식상 ' : '') + nd.m + '(' + ROMAN[String(nd.os)] + ')'; }
  function tok(T, css, lab) {
    if (css) { var m = /--fig-([a-z-]+)/.exec(css); if (m) { var k = 'fig' + m[1].replace(/(^|-)([a-z])/g, function (_, a, b) { return b.toUpperCase(); }); if (T[k]) return T[k]; } }
    if (/₃P$|^P(R|Ph|Cy|Me)/.test(lab || '')) return T.figAmber;
    if (/^Cl|^Br/.test(lab || '')) return T.figGreen;
    if (/^I$/.test(lab || '')) return T.figViolet;
    if (/^O/.test(lab || '')) return T.figRed;
    if (/^His|^N/.test(lab || '')) return T.figBlue;
    return T.figInk;
  }
  var BL = 1.9;
  function add(a, b, s) { return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; }
  function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function ligDir(l) { if (l.dir) return l.dir; var c = [0, 0, 0]; l.pts.forEach(function (p) { c = add(c, p, 1 / 3); }); return nrm(c); }
  // 한 리간드를 그린다. f: 거리 배율(들어오고 나갈 때), al: 투명도
  function drawLig(g, T, l, d, f, al) {
    var o = { alpha: al }, ink = T.figInk, kind = l.kind || 'atom';
    if (kind === 'vac') { g.circle(add([0, 0, 0], d, BL * 0.8 * f), 0.22, d, T.figMuted, { dash: [3, 3], width: 1.4, alpha: al }); return; }
    if (kind === 'cp') {
      var c = add([0, 0, 0], d, 1.66 * f), a1 = nrm(cross(d, [0.3, 0.2, 1])), a2 = cross(d, a1), pts = [];
      for (var k = 0; k < 5; k++) { var t = (l.rot || 0) * Math.PI / 180 + 2 * Math.PI * k / 5; pts.push(add(add(c, a1, 1.2 * Math.cos(t)), a2, 1.2 * Math.sin(t))); }
      g.poly(pts, T.figSoftTeal, { alpha: 0.75 * al, stroke: T.figTeal, strokeWidth: 2 });
      pts.forEach(function (p) { g.sphere(p, 0.2, T.figInk, o); });
      g.line([0, 0, 0], c, T.figTeal, { width: 2.4, alpha: al });
      return;
    }
    if (kind === 'ring4') {
      var P = l.pts.map(function (p) { return [p[0] * BL * f, p[1] * BL * f, p[2] * BL * f]; });
      var seq = [[0, 0, 0]].concat(P).concat([[0, 0, 0]]);
      var cols = [T.figRed, T.figBlue, T.figRed, T.figBlue];
      for (var i = 0; i < 4; i++) g.line(seq[i], seq[i + 1], cols[i], { width: 3, alpha: al });
      g.poly([[0, 0, 0]].concat(P), T.figSoftViolet, { alpha: 0.5 * al });
      P.forEach(function (p, i) { g.sphere(p, 0.26, ink, { alpha: al }); if (l.labs) g.text(add(p, nrm(p), 0.55), l.labs[i], { color: ink, size: 12 }); });
      return;
    }
    if (kind === 'alkene') {
      var ax = l.axis || nrm(cross(d, [0, 0, 1])), m = add([0, 0, 0], d, BL * 1.05 * f), c1 = add(m, ax, 0.68), c2 = add(m, ax, -0.68);
      g.line([0, 0, 0], m, T.figMuted, { width: 1.6, dash: [4, 3], alpha: al });
      g.line(c1, c2, ink, { width: 4, alpha: al });
      g.sphere(c1, 0.27, ink, o); g.sphere(c2, 0.27, ink, o);
      if (l.lab) g.text(add(m, d, 0.75), l.lab, { color: ink, size: 12 });
      return;
    }
    var isCO = l.lab === 'CO' || l.lab === '¹³CO';
    var e = add([0, 0, 0], d, BL * f), col = tok(T, l.col, l.lab);
    g.line([0, 0, 0], e, isCO && l.lab === '¹³CO' ? T.figViolet : T.figLine, { width: kind === 'carbene' ? 5 : 3, alpha: al });
    if (isCO) {
      g.sphere(e, 0.26, l.lab === '¹³CO' ? T.figViolet : ink, o);
      var oo = add(e, d, 1.15); g.line(e, oo, T.figLine, { width: 3, alpha: al }); g.sphere(oo, 0.26, T.figRed, o);
      if (l.lab === '¹³CO') g.text(add(oo, d, 0.5), '¹³CO', { color: T.figViolet, size: 12, bold: true });
      return;
    }
    var r = /^H$/.test(l.lab) ? 0.2 : 0.34;
    g.sphere(e, r, col, { alpha: al, outline: true });
    g.text(add(e, d, 0.95), l.lab, { color: col, size: 13, bold: true });
  }
  // 상태 a → b 사이(p 0..1)를 그린다. 같은 글자·가까운 방향의 리간드는 옮겨 가고, 나머지는 나가고 들어온다.
  function match(a, b) {
    var used = {}, pairs = [];
    b.ligs.forEach(function (lb, j) {
      var best = -1, bd = 9;
      a.ligs.forEach(function (la, i) {
        if (used[i] || (la.kind || 'atom') !== (lb.kind || 'atom') || la.lab !== lb.lab || la.kind === 'vac') return;
        var da = ligDir(la), db = ligDir(lb), dd = Math.hypot(da[0] - db[0], da[1] - db[1], da[2] - db[2]);
        if (dd < bd) { bd = dd; best = i; }
      });
      if (best >= 0 && lb.kind !== 'vac') { used[best] = 1; pairs.push([a.ligs[best], lb]); } else pairs.push([null, lb]);
    });
    a.ligs.forEach(function (la, i) { if (!used[i]) pairs.push([la, null]); });
    return pairs;
  }
  function drawState(g, T, a, b, p) {
    var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    var cur = (b && p > 0.5) ? b : a;
    g.sphere([0, 0, 0], 0.5, T.figSoftViolet, { label: cur.m, labelColor: T.figViolet, outline: true });
    if (cur.nogeom && (!b || p >= 1 || p < 0.01)) return;
    if (!b) { a.ligs.forEach(function (l) { drawLig(g, T, l, ligDir(l), 1, 1); }); return; }
    match(a, b).forEach(function (pr) {
      var la = pr[0], lb = pr[1];
      if (la && lb && b.nogeom) { drawLig(g, T, la, ligDir(la), 1, 1 - e); }
      else if (la && lb && a.nogeom) { drawLig(g, T, lb, ligDir(lb), 1, e); }
      else if (la && lb) { var d = nrm(add(ligDir(la), ligDir(lb), 0).map(function (x, k) { return ligDir(la)[k] * (1 - e) + ligDir(lb)[k] * e; })); drawLig(g, T, lb, d, 1, 1); }
      else if (la) { if (!(a.nogeom)) drawLig(g, T, la, ligDir(la), 1 + 1.6 * e, 1 - e); }
      else if (lb) { if (!(b.nogeom)) drawLig(g, T, lb, ligDir(lb), 2.6 - 1.6 * e, e); }
    });
  }

    var st = { s: 'vaska', r: null, p: 1 };
    var S = api.scene3d({ aspect: function (w) { return w < 560 ? 1.0 : 0.56; }, yaw: -0.6, pitch: 0.4, dist: 14, scale: 0.12, label: '기본 반응 전후의 착물 구조',
      draw: function (g, T) {
        var a = D.steps[st.s].node, rr = st.r ? D.steps[st.s].r[st.r] : null, b = rr && rr.node ? rr.node : null;
        if (b && st.p < 1) drawState(g, T, a, b, st.p); else drawState(g, T, b || a, null, 1);
      },
      overlay: function (ctx, T, S2) {
        var a = D.steps[st.s].node, rr = st.r ? D.steps[st.s].r[st.r] : null;
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 14px ' + T.fontBody;
        ctx.fillText(rr && rr.node ? a.f + '  →  ' + rr.node.f : a.f, 12, 22);
        ctx.font = '13px ' + T.fontBody;
        if (rr) {
          // 휴대폰 폭에서는 긴 경고 글이 3D 그림을 덮으므로 아래 표 칸으로 옮기고 여기에는 한 줄만 남긴다
          var msg = rr.warn ? (S2.w < 560 ? '⚠ 일어나지 않음 — 까닭은 아래 표에' : '⚠ 일어나지 않음: ' + rr.warn) : rr.note;
          ctx.fillStyle = rr.warn ? T.figRed : T.figAccent;
          wrap(ctx, msg, 12, S2.h - 14, S2.w - 24, 17);
        }
      } });
    function wrapTop(ctx, t, x, y, w, lh) {   // 위에서부터 줄을 채운다
      var line = '', n = 0;
      t.split(' ').forEach(function (wd) { var test = line ? line + ' ' + wd : wd; if (ctx.measureText(test).width > w && line) { ctx.fillText(line, x, y + n * lh); n++; line = wd; } else line = test; });
      ctx.fillText(line, x, y + n * lh);
    }
    function wrap(ctx, t, x, y, w, lh) {
      var words = t.split(' '), line = '', lines = [];
      words.forEach(function (wd) { var test = line ? line + ' ' + wd : wd; if (ctx.measureText(test).width > w && line) { lines.push(line); line = wd; } else line = test; });
      lines.push(line);
      var y0 = y - (lines.length - 1) * lh + lh * 1;
      lines.forEach(function (l, i) { ctx.fillText(l, x, y0 + i * lh - lh); });
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.62 : 0.22; }, label: '반응 전후의 전자 장부 표' });
    var rA = api.readout('반응'), rB = api.readout('결과');
    var g1 = api.group(), bS = D.starts.map(function (k) { return api.button(D.steps[k].name, function () { st.s = k; st.r = null; st.p = 1; mark(); upd(); }, { toggle: true, pressed: k === st.s, parent: g1 }); });
    var g2 = api.group(), bR = D.rx.map(function (rx) { return api.button(rx[1], function () { st.r = rx[0]; st.p = api.reduced ? 1 : 0; mark(); upd(); if (!api.reduced) loop.play(); }, { toggle: true, pressed: false, parent: g2 }); });
    function mark() { bS.forEach(function (b, i) { b.setAttribute('aria-pressed', D.starts[i] === st.s ? 'true' : 'false'); }); bR.forEach(function (b, i) { b.setAttribute('aria-pressed', D.rx[i][0] === st.r ? 'true' : 'false'); }); }
    var loop = api.loop(function (dt) { if (st.p < 1) { st.p = Math.min(1, st.p + dt / 1.1); S.redraw(); } else loop.pause(); });
    function upd() {
      var rr = st.r ? D.steps[st.s].r[st.r] : null;
      rA.set(st.r ? D.rx.filter(function (x) { return x[0] === st.r; })[0][1] : '고르지 않음');
      rB.set(!rr ? '—' : rr.warn ? '일어나지 않음' : '일어남');
      S.redraw(); table();
    }
    function table() {
      var T = api.tokens(), ctx = cv.ctx, w = cv.w, h = cv.h, a = D.steps[st.s].node, rr = st.r ? D.steps[st.s].r[st.r] : null, b = rr && rr.node ? rr.node : null;
      ctx.clearRect(0, 0, w, h);
      var cols = ['', '산화 상태', 'd 전자 수', 'VE 이온 모형', 'VE 공유 모형', '배위수'], narrow = w < 560;
      var rows = [['반응 전', osTxt(a), dn(a.d), a.vei, a.vec, a.cn]];
      if (b) { rows.push(['반응 후', osTxt(b), dn(b.d), b.vei, b.vec, b.cn]); rows.push(['변화', sg(b.os - a.os), sg(b.d - a.d), sg(b.vei - a.vei), sg(b.vec - a.vec), sg(b.cn - a.cn)]); }
      function sg(v) { return v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0'; }
      var warnN = narrow && rr && rr.warn;
      if (narrow) {   // 휴대폰: 세로 표 (경고가 있으면 표를 줄이고 아래에 까닭을 쓴다)
        var cw = (w - 8) / (rows.length + 1), lh = warnN ? 19 : (h - 6) / 6;
        if (warnN) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; wrapTop(ctx, '⚠ ' + rr.warn, 8, 16 + 6 * lh + 8, w - 16, 16); }
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        for (var i = 0; i < 6; i++) {
          ctx.fillStyle = T.figMuted; ctx.fillText(cols[i] || '', cw / 2 + 4, 16 + i * lh);
          rows.forEach(function (r, j) { ctx.fillStyle = j === 2 ? T.figAccent : T.figInk; ctx.font = (i === 0 || j === 2 ? '600 ' : '') + '12px ' + T.fontBody; ctx.fillText(String(r[i]), cw * (j + 1.5) + 4, 16 + i * lh); });
        }
        return;
      }
      var cw2 = (w - 8) / 6, lh2 = 22;
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      cols.forEach(function (c, i) { ctx.fillText(c, cw2 * (i + 0.5) + 4, 16); });
      rows.forEach(function (r, j) {
        r.forEach(function (v, i) { ctx.fillStyle = j === 2 ? T.figAccent : T.figInk; ctx.font = (i === 0 || j === 2 ? '600 ' : '') + '13px ' + T.fontBody; ctx.fillText(String(v), cw2 * (i + 0.5) + 4, 16 + lh2 * (j + 1)); });
      });
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(4, 22); ctx.lineTo(w - 4, 22); ctx.stroke();
    }
    api.onResize(function () { table(); });
    upd();
  }
});
