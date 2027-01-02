#!/usr/bin/env python3
"""표·그림 없이 글과 식만 이어지는 구간을 긴 순서대로 보여 준다(STEP 2 ~ 탐구 활동 앞).
사용: python3 tools/authoring/coord/supp_runs.py <원고.md>"""
import re, sys
L = open(sys.argv[1], encoding='utf-8').read().split('\n')
s = next((i for i, l in enumerate(L) if l.startswith('## STEP 2')), 0)
e = next((i for i, l in enumerate(L) if re.match(r'## .*(탐구 활동|개념 확인 문제)', l)), len(L))
runs = []; start = s; n = 0; head = ''
def flush(i):
    global start, n
    if n: runs.append((n, start + 1, i, head))
    start = i + 1; n = 0
cur = ''
for i in range(s, e):
    l = L[i]
    if re.match(r'^#{2,3} ', l): cur = l[:44]
    if re.search(r'<!--\s*(fig|photo|sim):', l) or l.startswith('```mermaid') or l.startswith('|'):
        flush(i)
    elif l and not l.startswith(('#', '$$')):
        if n == 0: head = cur; start = i
        n += len(l)
flush(e)
vis = sum(1 for l in L[s:e] if re.search(r'<!--\s*(fig|photo|sim):', l)); tb = sum(1 for l in L[s:e] if re.match(r'^\|[\s:|-]+\|$', l.strip()))
print(f'줄 수 {len(L)} · 본문 그림·시뮬 {vis} · 표 {tb}')
for n, a, b, h in sorted(runs, reverse=True)[:14]:
    if n < 1800: break
    print(f'{n:6d}자  {a}~{b}행  {h}')
