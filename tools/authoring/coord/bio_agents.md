# 생명과학 담당 목록 (조정자용 — 한도로 멈추면 SendMessage 로 재개)
## 2026-12-13 시작
- VR nucl-6 a3814d4de5a5a5267 (끝나면 핵·입자물리학 공개: 268단원, README 합계 128, 물리학 '만드는 중' 삭제)
- W cbio-1 a8a191e8e6a20bd85 · W cbio-2 a75a6c80be53b8838 · W cbio-3 af1170bd19797fa38 · W cbio-4 a173a7e9abd5166cb · W cbio-5 a236fde7334ce8d89
- W cbio-6 aea38287bd074bcbf · W cbio-7 a4f1b0c3b0a30cf0e · W cbio-8 abc7070c61e8c4a5b · W cbio-9 a043d0ba0a1aba339 · W cbio-10 acd09c758d00411c3
- 흐름: W 끝 → bio_common.md 에 "<id> 가 실제로 쓴 약속" 덧붙임 + R 시작 → R 끝 → bio_visuals_common.md 에 "<id> — 주의" + V → VR → 과목 전체 끝나면 공개.
- 다음 과목 순서: mbio(8) → genet(8) → aphys(10) → pphys(8) → micro(8) → immun(8) → devbio(8) → ecol(8) → evol(8). 과목별 경계 메모를 bio_common.md 에 먼저 쓴 뒤 W 시작.
## 2026-12-13 (2) 세포생물학 진행
- W cbio-1~10 모두 끝. R 끝: 1·3·4·5·7·8. R 진행: cbio-6 aa5ddc1408d343467 · cbio-2 ab0bd0bb552d91aec · cbio-9 a8ae60d452ee7551a · cbio-10 ada0be3bf87a63eda
- V 진행: cbio-4 afdba59b23db104b9 · cbio-1 ac28c95d1fc6a1079 · cbio-3 a5be5c91de351e9ca · cbio-5 adc4fa799c226e7e9 · cbio-7 a78528477f230a559 · cbio-8 ad22aa602fca3b626
- 분자생물학 W 시작: mbio-1, mbio-2 (mbio-3~8 은 자리가 나는 대로). 경계 메모는 bio_common.md 에 있음.
- 용어 결정: 마이오신, 디네인, 검문 지점, 코슐런드, 포민, 사이토크롬. 일반생명과학 4·7·11·12 의 '미오신'도 '마이오신'으로 고침(공개 때 전체 빌드에 반영).
## 2026-12-18 새 작업 환경에서 다시 시작 (옛 담당은 재개 불가 — 새로 띄움)
- 조정 파일은 이제 저장소 안 `tools/authoring/coord/` 가 원본(save.sh 포함). 전용 폴더는 `/tmp/claude-0/s/781983695218/scratchpad/<폴더>/`. 새 환경에서는 `cd tools && npm ci`, `pip install matplotlib numpy scipy sympy` 먼저.
- V cbio-1 a8bc58b45468674f2 · V cbio-2 aba59aae3209655f7 · V cbio-3 a77f5e95138531f64 · V cbio-4 ab42e9e9da28934ee · V cbio-5 ae343f9027b1fd142 · V cbio-6 a8553d97c7bdf74dc · V cbio-7 af3ec4da4ac3ee3d5 · V cbio-8 af8e394f650bcb955
- R cbio-9 a6e667a27e5c707c9 · R cbio-10 ab38e9d0b690e25d1 · W mbio-1 a057e12b9c8277bc8 · W mbio-2 a335b9ebf22581b0e
- 다음: V 끝 → VR, R 9·10 끝 → V 9·10, 모두 끝나면 세포생물학 공개(268 → 278). mbio-3~8 W 는 자리가 나는 대로.
## 2026-12-19 주간 한도 뒤 재개 (SendMessage 로 12개 모두 재개함)
- V cbio-1 a8bc58b45468674f2 · V cbio-2 aba59aae3209655f7 · V cbio-3 a77f5e95138531f64 · V cbio-4 ab42e9e9da28934ee · V cbio-6 a8553d97c7bdf74dc · V cbio-7 af3ec4da4ac3ee3d5 · V cbio-9 a8b39045989f2a691 · V cbio-10 aa07f34004cd2cf21
- VR cbio-8 a160fb2f33d980345 · VR cbio-5 a9dbb78580b6a4e88 · R mbio-1 a6ff6df7fb53afd2d · R mbio-2 a5513431b5c8a91c3
- V 끝난 것: cbio-5, cbio-8. W 끝난 것: mbio-1, mbio-2. mbio-3~8 W 는 아직 시작 전.
## 2026-12-19 (2) 진행
- VR 끝: cbio-2, 4, 5, 6, 8, 10. VR 진행: cbio-9 adf5b8c48b6e68557 · cbio-7 a6547fd51d19d36d7 · cbio-1 a07acecece442e70d · cbio-3 a5bd27cd561db865b (cbio-3 은 예제 10 (3) N35 당화 자리 모순을 고치라고 함)
- V 진행: mbio-1 aa1889d6b195cfcfd · mbio-2 a947325ace00c204e
- W 진행: mbio-3 ad649b3cd981ffa9f · mbio-4 a9d667ee105be3ebd · mbio-5 aa559430717c5c861 · mbio-6 a2c2cf28b95f69b5c
- 고친 그림의 생성 스크립트는 vr-cbio-N 폴더에 있음(v- 폴더 것을 다시 돌리면 덮어씀).
- 남은 사소한 것: cbio-10 클론 진화 시뮬 기본값이 문제 13 조건과 같음(그대로 둠).
- W 진행 추가: mbio-7 ace38814225b04609 · mbio-8 a33f64afb53e42986
- VR 끝: cbio-7 (남은 VR: 1, 3, 9)
- VR 끝: cbio-9 (남은 VR: 1, 3). W mbio-3 첫 담당은 안전 장치에 막혀 STEP 2 까지(161줄)만 씀 → 범위를 좁혀 마무리 담당을 새로 띄움(bio_common 'mbio-3 — 범위 조정').
- W2 mbio-3(마무리) aff19cde9a32f48be
- VR 끝: cbio-1 (남은 VR: 3)
- W 끝: mbio-4. V 끝: mbio-1, mbio-2. VR 진행: mbio-1 af26052a1886e20c1 · mbio-2 a522698c566bc0f07. 세포생물학 VR 10개 모두 끝 → 공개 절차 중.
- W 끝: mbio-6. R 진행: mbio-4 aeedc5a7016a6e70d
- R 진행: mbio-6 aa90e343dd34343be
- W 끝: mbio-5
- R 진행: mbio-5 aeb0a583ad7eaffcc
- R 끝: mbio-4
- V 진행: mbio-4 a3bb8850b95c4aadb
- R 끝: mbio-6
- V 진행: mbio-6 acaba2ec9e20c65ba
- W 끝: mbio-3(마무리), mbio-7
- VR 끝: mbio-1
- R 끝: mbio-5. R 진행: mbio-3 ab084d3dfebace224 · mbio-7 ab2937b7f32470065
- V 진행: mbio-5 aa5105256f587ac44
- W 끝: mbio-8 (분자생물학 W 8개 모두 끝)
- R 진행: mbio-8 ab5dafb86f352d5fa
- VR 끝: mbio-2. 세포생물학 공개(278단원) 저장함.
## 2026-12-19 (3) 5시간 한도 뒤 재개 (SendMessage 로 10개 재개)
- 세포생물학 공개 끝(278단원, 배포 성공 a1dc522). 분자생물학: VR 끝 1·2, R 끝 4·5·6.
- V mbio-4 a3bb8850b95c4aadb · V mbio-5 aa5105256f587ac44 · V mbio-6 acaba2ec9e20c65ba
- R mbio-3 ab084d3dfebace224 · R mbio-7 ab2937b7f32470065 · R mbio-8 ab5dafb86f352d5fa
- W genet-1 abdf73322fabb6e11 · genet-2 ac6fa3d3720b4fccf · genet-3 a531d55b537d28abb · genet-4 aeefa3c84819da6f4 (경계 메모는 bio_common "유전학(genet-1~8)")
- 다음: mbio R → V → VR, 모두 끝나면 분자생물학 공개(278 → 286). genet-5~8 W 는 자리가 나는 대로(genet-6 은 돌연변이원·에임스 검사를 생화학 12 ⑤ 되짚기로만).
- R 끝: mbio-3
- V 진행: mbio-3 aa40eb7246601864d
- R 끝: mbio-7. W 진행: genet-5 a8725e57d343c1216 · genet-6 ab4511345d50bdc2c
- V 진행: mbio-7 a2d1c7b37850ef8d3
- R 끝: mbio-8 (분자생물학 R 8개 모두 끝)
- V 진행: mbio-8 ac220d80ad02a89c2
- W genet-5: 준비 단계에서 안전 장치에 걸려 원고 없이 끝남 → **보류**(재시도 안 함, 사용자 결정 대기). bio_common "genet-5 — 보류".
- W 진행: genet-7 ada9d1aec9d4668d2 · genet-8 ad0c97e1a773ebca9
- V 끝: mbio-6. VR 진행: mbio-6 ab0d8feab30364fd3
- V 끝: mbio-5. VR 진행: mbio-5 a657228ce60d06225
- V 끝: mbio-4. W 끝: genet-1, 2, 3. VR 진행: mbio-4 a91595c2285ed9c22. R 진행: genet-1 af5661e90ea91cdb6 · genet-3 af5bc111d8398205d
- R 진행: genet-2 ad8c159de1cc323a8
- VR 끝: mbio-6 (분자생물학 VR 끝: 1·2·6)
- W 끝: genet-4. R 진행: genet-4 a4845ff197ec6e732
- R 끝: genet-1. V 진행: genet-1 a2615a98cd4d8103c. VR 끝: mbio-5 (분자생물학 VR 끝: 1·2·5·6)
- R 끝: genet-3. W 끝: genet-7. V 진행: genet-3 a2f14160e555de6d7. R 진행: genet-7 adfcf1aef7adc20a1
