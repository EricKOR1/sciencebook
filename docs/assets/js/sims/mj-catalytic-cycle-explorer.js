/* 무기화학 10 ⑪~⑯: 촉매 순환 단계별 탐색기 — 자료(중간체의 리간드 자리, 산화 상태·d 전자·VE·배위수)는 그림 스크립트(cycles.py)와 같다 */
Sims.register('mj-catalytic-cycle-explorer', {
  title: '촉매 순환 단계별 탐색기 — 금속 둘레에서 무엇이 바뀌나',
  caption: '순환을 고르고 ‘다음 단계’를 눌러 보자. 3D 그림의 리간드가 들어오고(＋) 나가며, 아래 표에 산화 상태·d 전자 수·VE(이온 모형 / 공유 모형)·배위수가 갱신된다. ' +
    '‘퀴즈’를 켜면 다음 중간체의 VE 를 먼저 골라 맞혀 본다. ‘에너지 도표’는 원고가 속도 결정 단계를 밝힌 순환(윌킨슨, 몬산토)에서 그 장벽을 가장 높게 그린 정성적 모식도이다(높이는 임의). ' +
    'CO 는 검정 C·빨강 O, 앞쪽이 큰 쪽이다. 하이드로폼일화의 4배위 16전자 중간체는 기하가 정해지지 않아 구조를 그리지 않고 배위수만 적었다.',
  init: function (api) {
    var DATA = [{"key":"wilkinson","title":"윌킨슨 수소화","net":"CH₂=CHR + H₂ → CH₃CH₂R","pre":{"f":"RhCl(PPh₃)₃","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PPh₃","dir":[0.0,0.0,1.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},"preStep":{"name":"PPh₃ 해리","outs":["PPh₃"]},"nodes":[{"f":"RhCl(PPh₃)₂","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"kind":"vac","dir":[0.0,0.0,1.0]}],"geom":"T자형","nogeom":false,"formal":false,"os":1,"d":8,"vei":14,"vec":14,"cn":3},{"f":"RhH₂Cl(PPh₃)₂","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]},{"kind":"vac","dir":[0.0,-1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":3,"d":6,"vei":16,"vec":16,"cn":5},{"f":"RhH₂Cl(PPh₃)₂(알켄)","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]},{"lab":"CH₂=CHR","kind":"alkene","dir":[0.0,-1.0,0.0],"axis":[0.0,0.0,1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},{"f":"RhH(알킬)Cl(PPh₃)₂","m":"Rh","q":0,"ligs":[{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"PPh₃","dir":[-1.0,0.0,0.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"CH₂CH₂R","dir":[0.0,-1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]},{"kind":"vac","dir":[0.0,1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":3,"d":6,"vei":16,"vec":16,"cn":5}],"steps":[{"name":"산화성 첨가","ins":["H₂"],"note":"두 H 가 cis 로 들어온다"},{"name":"알켄 배위","ins":["CH₂=CHR"],"note":"알켄은 한 H 와 cis"},{"name":"1,2-이동 삽입","rds":true,"note":"cis 인 H 가 알켄 탄소로. 이어 5배위 착물이 재배열해 남은 H 가 알킬과 cis"},{"name":"환원성 제거","outs":["CH₃CH₂R"],"note":"cis 인 H 와 알킬이 C–H 결합으로"}],"organic":null,"legend":null},{"key":"hydroformylation","title":"하이드로폼일화 (HCo(CO)₄)","net":"RCH=CH₂ + CO + H₂ → RCH₂CH₂CHO","pre":{"f":"HCo(CO)₄","m":"Co","q":0,"ligs":[{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]}],"geom":"삼각쌍뿔","nogeom":false,"formal":false,"os":1,"d":8,"vei":18,"vec":18,"cn":5},"preStep":{"name":"CO 해리","outs":["CO"]},"nodes":[{"f":"HCo(CO)₃","m":"Co","q":0,"ligs":[{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]}],"geom":"","nogeom":true,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},{"f":"HCo(CO)₃(알켄)","m":"Co","q":0,"ligs":[{"lab":"H","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]},{"lab":"CH₂=CHR","kind":"alkene","dir":[0.0,0.0,1.0],"axis":[0.0,1.0,0.0]}],"geom":"삼각쌍뿔","nogeom":false,"formal":false,"os":1,"d":8,"vei":18,"vec":18,"cn":5},{"f":"RCH₂CH₂Co(CO)₃","m":"Co","q":0,"ligs":[{"lab":"CH₂CH₂R","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]}],"geom":"","nogeom":true,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},{"f":"RCH₂CH₂Co(CO)₄","m":"Co","q":0,"ligs":[{"lab":"CH₂CH₂R","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]}],"geom":"삼각쌍뿔","nogeom":false,"formal":false,"os":1,"d":8,"vei":18,"vec":18,"cn":5},{"f":"RCH₂CH₂C(O)Co(CO)₃","m":"Co","q":0,"ligs":[{"lab":"C(O)R′","dir":[0.0,1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.866,0.0,-0.5]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-0.866,0.0,-0.5]}],"geom":"","nogeom":true,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},{"f":"R′C(O)CoH₂(CO)₃","m":"Co","q":0,"ligs":[{"lab":"C(O)R′","dir":[0.0,1.0,0.0]},{"lab":"H","dir":[0.0,0.0,1.0]},{"lab":"H","dir":[1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,-1.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[-1.0,0.0,0.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6}],"steps":[{"name":"알켄 배위","ins":["RCH=CH₂"]},{"name":"1,2-이동 삽입","note":"위치 선택성이 정해지는 단계","tag":"위치 선택성 결정"},{"name":"CO 배위","ins":["CO"]},{"name":"CO 이동 삽입","note":"알킬이 cis CO 로 옮겨 가 아실"},{"name":"H₂ 산화성 첨가","ins":["H₂"],"note":"두 H 는 cis"},{"name":"환원성 제거","outs":["RCH₂CH₂CHO"],"note":"cis 인 아실과 H 가 알데하이드로"}],"organic":null,"legend":"R′ = RCH₂CH₂"},{"key":"monsanto","title":"몬산토 아세트산 공정","net":"CH₃OH + CO → CH₃COOH","pre":null,"preStep":null,"nodes":[{"f":"cis-[RhI₂(CO)₂]⁻","m":"Rh","q":-1,"ligs":[{"lab":"I","dir":[-1.0,0.0,0.0]},{"lab":"I","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":1,"d":8,"vei":16,"vec":16,"cn":4},{"f":"[CH₃RhI₃(CO)₂]⁻","m":"Rh","q":-1,"ligs":[{"lab":"CH₃","dir":[0.0,1.0,0.0]},{"lab":"I","dir":[0.0,-1.0,0.0]},{"lab":"I","dir":[-1.0,0.0,0.0]},{"lab":"I","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[1.0,0.0,0.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6},{"f":"[CH₃C(O)RhI₃(CO)]⁻","m":"Rh","q":-1,"ligs":[{"lab":"C(O)CH₃","dir":[1.0,0.0,0.0]},{"lab":"I","dir":[0.0,-1.0,0.0]},{"lab":"I","dir":[-1.0,0.0,0.0]},{"lab":"I","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"kind":"vac","dir":[0.0,1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":3,"d":6,"vei":16,"vec":16,"cn":5},{"f":"[CH₃C(O)RhI₃(CO)₂]⁻","m":"Rh","q":-1,"ligs":[{"lab":"C(O)CH₃","dir":[1.0,0.0,0.0]},{"lab":"I","dir":[0.0,-1.0,0.0]},{"lab":"I","dir":[-1.0,0.0,0.0]},{"lab":"I","dir":[0.0,0.0,-1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,0.0,1.0]},{"lab":"CO","kind":"atom","col":"var(--fig-ink)","dir":[0.0,1.0,0.0]}],"geom":"팔면체","nogeom":false,"formal":false,"os":3,"d":6,"vei":18,"vec":18,"cn":6}],"steps":[{"name":"CH₃I 산화성 첨가","ins":["CH₃I"],"rds":true,"note":"SN2형: CH₃ 와 I 가 trans"},{"name":"CO 이동 삽입","note":"CH₃ 가 cis CO 로 옮겨 가 아세틸"},{"name":"CO 배위","ins":["CO"]},{"name":"환원성 제거","outs":["CH₃COI"],"note":"cis 인 아세틸과 I 가 CH₃COI 로"}],"organic":["CH₃OH + HI → CH₃I + H₂O","CH₃COI + H₂O → CH₃COOH + HI"],"legend":null},{"key":"grubbs","title":"올레핀 복분해 (그럽스 1세대)","net":"R′CH=CH₂ + Ru=CHR → Ru=CHR′ + RCH=CH₂","pre":{"f":"RuCl₂(PCy₃)₂(=CHPh)","m":"Ru","q":0,"ligs":[{"lab":"Cl","dir":[0.0,0.0,1.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PCy₃","dir":[1.0,0.0,0.0]},{"lab":"PCy₃","dir":[-1.0,0.0,0.0]},{"lab":"CHPh","kind":"carbene","dir":[0.0,1.0,0.0]},{"kind":"vac","dir":[0.0,-1.0,0.0]}],"geom":"사각뿔","nogeom":false,"formal":false,"os":2,"d":6,"vei":16,"vec":16,"cn":5},"preStep":{"name":"PCy₃ 해리 (개시)","outs":["PCy₃"]},"nodes":[{"f":"RuCl₂(PCy₃)(=CHR)","m":"Ru","q":0,"ligs":[{"lab":"Cl","dir":[0.0,0.0,1.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PCy₃","dir":[1.0,0.0,0.0]},{"lab":"CHR","kind":"carbene","dir":[0.0,1.0,0.0]},{"kind":"vac","dir":[-1.0,0.0,0.0]}],"geom":"","nogeom":false,"formal":false,"os":2,"d":6,"vei":14,"vec":14,"cn":4},{"f":"π 착물","m":"Ru","q":0,"ligs":[{"lab":"Cl","dir":[0.0,0.0,1.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PCy₃","dir":[1.0,0.0,0.0]},{"lab":"CHR","kind":"carbene","dir":[0.0,1.0,0.0]},{"lab":"R′CH=CH₂","kind":"alkene","dir":[-1.0,0.0,0.0],"axis":[0.0,1.0,0.0]}],"geom":"","nogeom":false,"formal":false,"os":2,"d":6,"vei":16,"vec":16,"cn":5},{"f":"루테나사이클로뷰테인","m":"Ru","q":0,"ligs":[{"lab":"Cl","dir":[0.0,0.0,1.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PCy₃","dir":[1.0,0.0,0.0]},{"kind":"ring4","labs":["CHR","CH₂","CHR′"],"pts":[[-0.08,1.0,0.0],[-1.05,0.98,0.0],[-1.0,0.0,0.0]]}],"geom":"","nogeom":false,"formal":true,"os":4,"d":4,"vei":14,"vec":14,"cn":5},{"f":"새 카벤 π 착물","m":"Ru","q":0,"ligs":[{"lab":"Cl","dir":[0.0,0.0,1.0]},{"lab":"Cl","dir":[0.0,0.0,-1.0]},{"lab":"PCy₃","dir":[1.0,0.0,0.0]},{"lab":"CHR′","kind":"carbene","dir":[-1.0,0.0,0.0]},{"lab":"RCH=CH₂","kind":"alkene","dir":[0.0,1.0,0.0],"axis":[1.0,0.0,0.0]}],"geom":"","nogeom":false,"formal":false,"os":2,"d":6,"vei":16,"vec":16,"cn":5}],"steps":[{"name":"알켄 배위","ins":["R′CH=CH₂"]},{"name":"[2+2] 고리 첨가","note":"파란 두 결합(Cα–Cβ, Ru–Cα′)이 생긴다"},{"name":"역 [2+2] 고리 열림","note":"빨간 두 결합(Ru–Cα, Cβ–Cα′)이 끊어진다"},{"name":"알켄 해리","outs":["RCH=CH₂"],"note":"카벤 치환기가 R 에서 R′ 로"}],"organic":null,"legend":null},{"key":"suzuki","title":"스즈키 짝지음","net":"Ar–X + Ar′–B(OH)₂ → Ar–Ar′ + X–B(OH)₂","pre":{"f":"Pd(PPh₃)₄","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.9428,-0.3333,0.0]},{"lab":"PPh₃","dir":[-0.4714,-0.3333,0.8165]},{"lab":"PPh₃","dir":[-0.4714,-0.3333,-0.8165]}],"geom":"사면체","nogeom":false,"formal":false,"os":0,"d":10,"vei":18,"vec":18,"cn":4},"preStep":{"name":"PPh₃ 2개 해리","outs":["2 PPh₃"]},"nodes":[{"f":"Pd(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]}],"geom":"선형","nogeom":false,"formal":false,"os":0,"d":10,"vei":14,"vec":14,"cn":2},{"f":"trans-ArPd(X)(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]},{"lab":"Ar","dir":[-1.0,0.0,0.0]},{"lab":"X","col":"var(--fig-green)","dir":[1.0,0.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},{"f":"trans-ArPd(Ar′)(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[0.0,-1.0,0.0]},{"lab":"Ar","dir":[-1.0,0.0,0.0]},{"lab":"Ar′","dir":[1.0,0.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4},{"f":"cis-ArPd(Ar′)(PPh₃)₂","m":"Pd","q":0,"ligs":[{"lab":"PPh₃","dir":[0.0,1.0,0.0]},{"lab":"PPh₃","dir":[1.0,0.0,0.0]},{"lab":"Ar","dir":[-1.0,0.0,0.0]},{"lab":"Ar′","dir":[0.0,-1.0,0.0]}],"geom":"평면 사각형","nogeom":false,"formal":false,"os":2,"d":8,"vei":16,"vec":16,"cn":4}],"steps":[{"name":"산화성 첨가","ins":["Ar–X"]},{"name":"금속 교환","ins":["Ar′B(OH)₂ + OH⁻"],"outs":["X⁻ + B(OH)₃"],"note":"산화 상태·VE 그대로"},{"name":"trans → cis 이성질화"},{"name":"환원성 제거","outs":["Ar–Ar′"],"note":"cis 인 두 아릴이 C–C 결합으로"}],"organic":null,"legend":null},{"key":"polymerization","title":"메탈로센 중합 (코시–알만)","net":"n C₂H₄ → –(CH₂CH₂)ₙ–","pre":null,"preStep":null,"nodes":[{"f":"[Cp₂Zr–P]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"P","dir":[-0.8,0.0,0.6]},{"kind":"vac","dir":[0.8,0.0,0.6]}],"geom":"쐐기","nogeom":false,"formal":false,"os":4,"d":0,"vei":14,"vec":14,"cn":3},{"f":"[Cp₂Zr(P)(C₂H₄)]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"P","dir":[-0.8,0.0,0.6]},{"lab":"C₂H₄","kind":"alkene","dir":[0.8,0.0,0.6],"axis":[0.0,1.0,0.0]}],"geom":"유사 사면체","nogeom":false,"formal":false,"os":4,"d":0,"vei":16,"vec":16,"cn":4},{"f":"[Cp₂Zr–CH₂CH₂–P]⁺","m":"Zr","q":1,"ligs":[{"kind":"cp","rot":0,"dir":[0.0,0.8601,-0.5101]},{"kind":"cp","rot":36,"dir":[0.0,-0.8601,-0.5101]},{"lab":"CH₂CH₂P","dir":[0.8,0.0,0.6]},{"kind":"vac","dir":[-0.8,0.0,0.6]}],"geom":"쐐기","nogeom":false,"formal":false,"os":4,"d":0,"vei":14,"vec":14,"cn":3}],"steps":[{"name":"알켄 배위","ins":["C₂H₄"],"note":"빈자리 B 에"},{"name":"1,2-이동 삽입","note":"사슬 P 가 cis 자리의 에텐 탄소로. 사슬은 B 로, A 가 새 빈자리"},{"name":"(다음 바퀴)","note":"빈자리가 A 쪽에 있는 같은 화학종 — 자리만 바뀌었다"}],"organic":null,"legend":null}];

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

    var st = { c: 0, i: 0, prev: null, p: 1, quiz: false, energy: false, msg: '' };
    function seq() { var c = DATA[st.c]; return (c.pre ? [c.pre] : []).concat(c.nodes); }
    function stepInfo(i) {   // 상태 i → i+1 의 단계
      var c = DATA[st.c], off = c.pre ? 1 : 0;
      if (c.pre && i === 0) return { name: c.preStep.name, outs: c.preStep.outs || [], ins: [] };
      return c.steps[(i - off) % c.steps.length];
    }
    function nextIndex(i) { var c = DATA[st.c], off = c.pre ? 1 : 0, n = c.nodes.length; return i < off ? off : off + ((i - off + 1) % n); }
    var S = api.scene3d({ aspect: function (w) { return w < 560 ? 1.0 : 0.56; }, yaw: -0.6, pitch: 0.4, dist: 14, scale: 0.12,
      label: '촉매 순환 중간체의 3차원 구조',
      draw: function (g, T) { var L = seq(); drawState(g, T, st.prev ? st.prev : L[st.i], st.prev ? L[st.i] : null, st.p); },
      overlay: function (ctx, T, S2) {
        var nd = seq()[st.i];
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 14px ' + T.fontBody;
        ctx.fillText(nd.f, 12, 22);
        ctx.font = '13px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText(osTxt(nd) + ' · ' + dn(nd.d) + ' · ' + nd.vei + 'e · ' + nd.cn + '배위' + (nd.geom ? ' ' + nd.geom : ''), 12, 42);
        if (nd.nogeom) { ctx.fillStyle = T.figAccent; ctx.textAlign = 'center'; ctx.font = '600 13px ' + T.fontBody;
          ctx.fillText('기하가 실험으로 정해지지 않은 중간체 — 리간드: ' + nd.ligs.filter(function (l) { return l.kind !== 'vac'; }).map(function (l) { return l.lab; }).join(', '), S2.w / 2, S2.h - 40); ctx.textAlign = 'left'; }
        if (st.msg) { ctx.fillStyle = T.figAccent; ctx.font = '600 13px ' + T.fontBody; ctx.fillText(st.msg, 12, S2.h - 14); }
      } });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.62 : 0.3; }, label: '순환 도표와 에너지 모식도' });
    var rStep = api.readout('단계'), rOs = api.readout('산화 상태 · dⁿ'), rVe = api.readout('VE (이온 / 공유)'), rCn = api.readout('배위수 · 기하'), rIO = api.readout('드나드는 분자');
    var gC = api.group(), btnC = DATA.map(function (c, k) { return api.button(c.title.split(' (')[0], function () { st.c = k; st.i = 0; st.prev = null; st.p = 1; st.msg = ''; sel(); upd(); }, { toggle: true, pressed: k === 0, parent: gC }); });
    function sel() { btnC.forEach(function (b, k) { b.setAttribute('aria-pressed', k === st.c ? 'true' : 'false'); }); }
    var gS = api.group();
    api.button('◀ 이전', function () { var L = seq(); var c = DATA[st.c], off = c.pre ? 1 : 0, n = c.nodes.length; if (st.i > off) go(st.i - 1, true); else if (st.i === off && c.pre) go(0, true); else go(off + n - 1, true); }, { parent: gS });
    api.button('다음 단계 ▶', function () { go(nextIndex(st.i)); }, { primary: true, parent: gS });
    var bQ = api.button('퀴즈', function (b) { st.quiz = !st.quiz; b.setAttribute('aria-pressed', st.quiz ? 'true' : 'false'); gQ.style.display = st.quiz ? '' : 'none'; st.msg = st.quiz ? '다음 중간체의 VE 는? 아래에서 골라 보자.' : ''; S.redraw(); }, { toggle: true, parent: gS });
    var bE = api.button('에너지 도표', function (b) { st.energy = !st.energy; b.setAttribute('aria-pressed', st.energy ? 'true' : 'false'); draw2(); }, { toggle: true, parent: gS });
    var gQ = api.group(); gQ.style.display = 'none';
    [12, 14, 16, 18, 20].forEach(function (v) { api.button('VE ' + v, function () {
      var L = seq(), j = nextIndex(st.i), ok = L[j].vei === v;
      go(j); st.msg = ok ? '맞았다! ' + L[j].f + ' 는 ' + v + '전자.' : '아니다. ' + L[j].f + ' 는 ' + L[j].vei + '전자(고른 값 ' + v + ').'; S.redraw();
    }, { parent: gQ }); });
    var loop = api.loop(function (dt) { if (st.p < 1) { st.p = Math.min(1, st.p + dt / 1.1); S.redraw(); if (st.p >= 1) { st.prev = null; loop.pause(); S.redraw(); } } else loop.pause(); });
    function go(j, back) {
      var L = seq(); st.prev = L[st.i]; st.lastStep = back ? null : st.i; st.i = j; st.msg = st.quiz ? '다음 중간체의 VE 는? 아래에서 골라 보자.' : '';
      if (api.reduced) { st.prev = null; st.p = 1; } else { st.p = 0; loop.play(); }
      upd();
    }
    function upd() {
      var L = seq(), nd = L[st.i];
      var info = st.lastStep != null && st.prev !== undefined && st.lastStep !== null ? stepInfo(st.lastStep) : null;
      rStep.set(info ? info.name + (info.rds ? ' (속도 결정)' : '') : (DATA[st.c].pre && st.i === 0 ? '전촉매' : '—'));
      rIO.set(info ? ((info.ins || []).map(function (m) { return '+ ' + m; }).concat((info.outs || []).map(function (m) { return '− ' + m; })).join(', ') || '없음') : '—');
      rOs.set(osTxt(nd) + ' · ' + dn(nd.d)); rVe.set(nd.vei + ' / ' + nd.vec); rCn.set(nd.cn + (nd.geom ? ' · ' + nd.geom : ''));
      S.redraw(); draw2();
    }
    function draw2() {
      var T = api.tokens(), ctx = cv.ctx, w = cv.w, h = cv.h, c = DATA[st.c], L = seq(), off = c.pre ? 1 : 0, n = c.nodes.length;
      ctx.clearRect(0, 0, w, h); ctx.textAlign = 'center';
      if (!st.energy) {
        var cx = w / 2, cy = h / 2 - 4, R = Math.min(w * 0.3, h * 0.33);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
        for (var k = 0; k < n; k++) {
          var a = -Math.PI / 2 + 2 * Math.PI * k / n, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = st.i === off + k;
          var am = a + Math.PI / n, sx = cx + R * 1.0 * Math.cos(am), sy = cy + R * Math.sin(am), stp = c.steps[k];
          ctx.fillStyle = stp.rds ? T.figAccent : T.figMuted; ctx.font = (stp.rds ? '600 ' : '') + '12px ' + T.fontBody;
          var lx = cx + (R + 14) * Math.cos(am), ly = cy + (R + 14) * Math.sin(am) + 4;
          ctx.textAlign = Math.cos(am) > 0.3 ? 'left' : Math.cos(am) < -0.3 ? 'right' : 'center';
          ctx.fillText(stp.name, lx, ly);
          ctx.textAlign = 'center';
          ctx.beginPath(); ctx.arc(x, y, on ? 15 : 12, 0, 2 * Math.PI); ctx.fillStyle = on ? T.figAccent : T.figPanel; ctx.fill(); ctx.strokeStyle = on ? T.figAccent : T.figLine; ctx.stroke();
          ctx.fillStyle = on ? T.figPanel : T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(String(k + 1), x, y + 4);
        }
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('알짜 반응: ' + c.net, 8, h - (c.organic ? 24 : 8)); ctx.textAlign = 'center';
        if (c.pre) { ctx.fillStyle = st.i === 0 ? T.figAccent : T.figMuted; ctx.textAlign = 'left'; ctx.fillText('전촉매: ' + c.pre.f + (st.i === 0 ? ' (지금)' : ''), 8, 16); }
        if (c.organic) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('유기 순환: ' + c.organic.join(' / '), 8, h - 8); }
      } else {
        var steps = c.steps, hasR = steps.some(function (s) { return s.rds; });
        var L0 = 30, Rr = w - 16, T0 = 26, B0 = h - 30, m = steps.length, dx = (Rr - L0) / (m + 0.5);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L0, T0 - 6); ctx.lineTo(L0, B0); ctx.lineTo(Rr, B0); ctx.stroke();
        ctx.save(); ctx.translate(14, (T0 + B0) / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.fillText('자유 에너지 (모식)', 0, 0); ctx.restore();
        var base = function (k) { return T0 + (B0 - T0) * (0.55 + 0.35 * k / m); };
        ctx.beginPath(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
        for (var k = 0; k < m; k++) {
          var x0 = L0 + dx * (k + 0.25), y0 = base(k), y1 = base(k + 1), top = y0 - (B0 - T0) * (steps[k].rds ? 0.5 : 0.22);
          if (k === 0) ctx.moveTo(x0, y0);
          ctx.lineTo(x0 + dx * 0.15, y0); ctx.bezierCurveTo(x0 + dx * 0.4, top, x0 + dx * 0.6, top, x0 + dx * 0.85, y1); ctx.lineTo(x0 + dx, y1);
        }
        ctx.stroke();
        for (var k2 = 0; k2 < m; k2++) {
          var xx = L0 + dx * (k2 + 0.75), top2 = base(k2) - (B0 - T0) * (steps[k2].rds ? 0.5 : 0.22);
          ctx.fillStyle = steps[k2].rds ? T.figAccent : T.figMuted; ctx.font = (steps[k2].rds ? '600 ' : '') + (w < 560 ? '10px ' : '11px ') + T.fontBody;
          // 좁은 화면: 단계 이름을 장벽 폭(dx)에 맞게 여러 줄로 나눠 이웃 이름과 붙지 않게 한다
          var lines = [], cur = '';
          steps[k2].name.split(' ').forEach(function (wd) { var t = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(t).width > dx * 0.92) { lines.push(cur); cur = wd; } else cur = t; });
          lines.push(cur);
          var lh = w < 560 ? 12 : 13, yl = Math.max(12 + lh * (lines.length - 1), top2 - 8);
          lines.forEach(function (ln, q) { ctx.fillText(ln, xx, yl - lh * (lines.length - 1 - q)); });
          var on = st.i === off + k2; if (on) { ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(L0 + dx * (k2 + 0.3), base(k2), 5, 0, 2 * Math.PI); ctx.fill(); }
        }
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(hasR ? '가장 높은 장벽 = 원고의 속도 결정 단계 (높이는 임의)' : '원고에 속도 결정 단계가 밝혀져 있지 않다 — 장벽을 같게 그렸다', L0 + 6, h - 10);
      }
    }
    api.onResize(function () { draw2(); });
    upd();
  }
});
