#!/usr/bin/env python3
"""광물·암석학 공개 — README·교재_설계_안내 갱신. 인수: 단원수 시뮬수"""
import sys, os, re, glob
os.chdir('/home/user/sciencebook')
L, S = sys.argv[1:3]
def sub(path, old, new, cnt=1):
    s = open(path, encoding='utf-8').read()
    n = s.count(old)
    assert n == cnt, f"{path}: {n}번 나옴(기대 {cnt})\n  찾던 것: {old[:90]}"
    open(path, 'w', encoding='utf-8').write(s.replace(old, new))
    print(f"  ✓ {path}: {old[:50]}…")
sub('README.md', '350개 단원', f'{L}개 단원')
sub('교재_설계_안내.md', '350개 단원', f'{L}개 단원')
sub('README.md', '시뮬레이션 596개', f'시뮬레이션 {S}개')
OLD = '생명과학 영역은 세포생물학·분자생물학·유전학·동물생리학·식물생리학·미생물학·면역학·발생생물학·생태학부터 차례로 싣고 있다'
NEW = '생명과학 영역의 열 과목(세포생물학·분자생물학·유전학·동물생리학·식물생리학·미생물학·면역학·발생생물학·생태학·진화생물학)이 실려 있으며, 지구과학 영역은 광물·암석학부터 차례로 싣고 있다'
sub('README.md', OLD, NEW); sub('교재_설계_안내.md', OLD, NEW)
sub('README.md', '진화생물학 8 · (**지구과학**은 준비 중) | 210 |', '진화생물학 8 · **지구과학** 광물·암석학 10(나머지 과목은 만드는 중) | 220 |')
rows = []
for l in open('tools/authoring/LESSONS.md', encoding='utf-8'):
    c = [x.strip() for x in l.split('|')]
    if len(c) > 7 and c[1].startswith('minpet-'):
        fn = c[7]; assert os.path.exists(fn), fn
        rows.append((c[1].split('-')[1], c[3], fn))
assert len(rows) == 10
block = ['<details><summary><b>광물·암석학</b> — 10개 단원</summary>', '', '| 단원 | 제목 | 웹 |', '|---|---|---|']
for n, t, fn in rows:
    block.append(f'| 광물·암석학 {n} | [{t}]({fn}) | [웹으로 보기](https://erickor1.github.io/sciencebook/minpet-{n}.html) |')
block += ['', '</details>', '', '만드는 중: 구조지질학 · 퇴적·층서학 · 지구물리학 · 지구화학 · 대기과학 · 해양학 · 천문·천체물리학']
sub('README.md', '준비 중: 광물·암석학 · 구조지질학 · 퇴적·층서학 · 지구물리학 · 지구화학 · 대기과학 · 해양학 · 천문·천체물리학', '\n'.join(block))
print('  ✓ 광물·암석학 표 10행')
