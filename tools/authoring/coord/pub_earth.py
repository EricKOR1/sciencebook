#!/usr/bin/env python3
"""지구과학 영역의 과목 공개 — README·교재_설계_안내 갱신.
인수: 과목id 과목이름 과목단원수 전체단원수(전) 전체단원수(후) 시뮬수(전) 시뮬수(후) 전공합계(전) 전공합계(후)
예: pub_earth.py sgeo 구조지질학 8 360 368 611 627 220 228"""
import sys, os
os.chdir('/home/user/sciencebook')
sid, name, n, L0, L1, S0, S1, M0, M1 = sys.argv[1:10]
n = int(n)
def sub(path, old, new, cnt=1):
    s = open(path, encoding='utf-8').read()
    k = s.count(old)
    assert k == cnt, f"{path}: {k}번 나옴(기대 {cnt})\n  찾던 것: {old[:90]}"
    open(path, 'w', encoding='utf-8').write(s.replace(old, new))
    print(f"  ✓ {path}: {old[:50]}…")
sub('README.md', f'{L0}개 단원', f'{L1}개 단원')
sub('교재_설계_안내.md', f'{L0}개 단원', f'{L1}개 단원')
sub('README.md', f'시뮬레이션 {S0}개', f'시뮬레이션 {S1}개')
# 「…부터 차례로 싣고 있다」의 과목 목록에 덧붙인다
import re
for p in ('README.md', '교재_설계_안내.md'):
    s = open(p, encoding='utf-8').read()
    m = re.search(r'지구과학 영역은 ([^ ]+(?: [^ ]+)*?)부터 차례로 싣고 있다', s)
    assert m, p
    sub(p, m.group(0), f'지구과학 영역은 {m.group(1)}·{name}부터 차례로 싣고 있다')
# 표의 전공 과정 줄
s = open('README.md', encoding='utf-8').read()
m = re.search(r'(\*\*지구과학\*\* [^|]*?)\(나머지 과목은 만드는 중\) \| ' + M0 + r' \|', s)
assert m
sub('README.md', m.group(0), f'{m.group(1)} · {name} {n}(나머지 과목은 만드는 중) | {M1} |')
# 과목 표
rows = []
for l in open('tools/authoring/LESSONS.md', encoding='utf-8'):
    c = [x.strip() for x in l.split('|')]
    if len(c) > 7 and c[1].startswith(sid + '-'):
        fn = c[7]; assert os.path.exists(fn), fn
        rows.append((c[1].split('-')[1], c[3], fn))
assert len(rows) == n, len(rows)
block = [f'<details><summary><b>{name}</b> — {n}개 단원</summary>', '', '| 단원 | 제목 | 웹 |', '|---|---|---|']
for k, t, fn in rows:
    block.append(f'| {name} {k} | [{t}]({fn}) | [웹으로 보기](https://erickor1.github.io/sciencebook/{sid}-{k}.html) |')
block += ['', '</details>', '']
s = open('README.md', encoding='utf-8').read()
m = re.search(r'^만드는 중: (.*)$', s, re.M)
assert m
left = [x for x in m.group(1).split(' · ') if x != name]
assert len(left) == len(m.group(1).split(' · ')) - 1
tail = ('만드는 중: ' + ' · '.join(left)) if left else ''
sub('README.md', m.group(0), '\n'.join(block) + tail)
print(f'  ✓ {name} 표 {n}행')
