#!/usr/bin/env python3
"""과목 안 가리킴 「<과목 이름> N '소제목'」 이 실제 소제목과 맞는지 본다.
쓰기: python3 tools/authoring/coord/xref_titles.py '광물·암석학' '대학_전공과정/광물_암석학/minpet-*.md'
(저장소 루트에서. 어긋난 것만 찍는다)"""
import sys, re, glob
name, pat = sys.argv[1], sys.argv[2]
heads = {}
files = sorted(glob.glob(pat))
for f in files:
    n = int(re.search(r'-(\d+)_', f).group(1))
    hs = []
    for l in open(f, encoding='utf-8'):
        if l.startswith('#'):
            t = re.sub(r'^#+\s*', '', l.strip())
            t = re.sub(r'^[①-⑳]\s*', '', t)
            hs.append(t)
    heads[n] = hs
bad = tot = 0
rx = re.compile(re.escape(name) + r"\s*(\d+)\s*(?:의\s*)?['‘「]([^'’」]+)['’」]")
for f in files:
    for i, l in enumerate(open(f, encoding='utf-8'), 1):
        for m in rx.finditer(l):
            n, t = int(m.group(1)), m.group(2).strip()
            tot += 1
            if not any(t in h for h in heads.get(n, [])):
                bad += 1
                print(f"{f.split('/')[-1][:9]}:{i} → {n} '{t}'")
print(f'가리킴 {tot}건, 어긋남 {bad}건')
