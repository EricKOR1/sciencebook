#!/usr/bin/env python3
"""원고에 그림 표식을 더하거나 뺀 뒤, 그 단원 그림들의 <title> 번호(그림 {과목} {n}-{k})를 원고에 나오는 순서대로 다시 매긴다.
사용: python3 tools/authoring/coord/fig_renumber.py <원고.md>   (저장소 루트에서)"""
import re, sys, os
p = sys.argv[1]
t = open(p, encoding='utf-8').read()
label = re.match(r'^# (.+?)\. ', t).group(1)
seen = []
for n in re.findall(r'^<!--\s*fig:([\w-]+)\s*-->\s*$', t, flags=re.M):
    if n not in seen: seen.append(n)
ch = 0
for i, n in enumerate(seen, 1):
    f = f'docs/assets/fig/{n}.svg'
    if not os.path.exists(f): print('없음', f); continue
    s = open(f, encoding='utf-8').read()
    m = re.search(r'(<title[^>]*>\s*그림\s+)([^<]+?)-(\d+)(?=[\s.:<])', s)
    if not m: print('제목 형식 아님', f); continue
    if m.group(2) != label or int(m.group(3)) != i:
        s = s[:m.start()] + m.group(1) + f'{label}-{i}' + s[m.end():]
        open(f, 'w', encoding='utf-8').write(s); ch += 1
print(f'{label}: 그림 {len(seen)}개, 번호 고침 {ch}개')
