#!/usr/bin/env python3
"""과목의 실제 소제목 목록을 만든다(검토 단계에서 가리킴을 채울 때 쓴다).
쓰기: python3 tools/authoring/coord/make_titles.py '광물·암석학' '대학_전공과정/광물_암석학/minpet-*.md' > tools/authoring/coord/minpet_titles.md"""
import sys, re, glob
name, pat = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(pat), key=lambda f: int(re.search(r'-(\d+)_', f).group(1)))
print(f'# {name} — 각 단원이 실제로 쓴 소제목 (원고에서 자동으로 뽑음)\n')
print('가리킴을 고칠 때 **반드시 이 목록의 이름을 쓴다.** 소절 번호(①②③)로 가리키지 않는다.')
print(f"같은 과목 안에서는 **「{name} N '소제목 이름'」** 꼴로 쓴다. 검사: `coord/xref_titles.py`.\n")
for f in files:
    L = open(f, encoding='utf-8').read().split('\n')
    i = re.search(r'/([a-z]+-\d+)_', f).group(1)
    print(f'### {i} — {L[0].lstrip("# ").strip()}')
    print(f'파일: `{f}` ({len(L)}줄)')
    core = [l[4:].strip() for l in L if re.match(r'^### [①-⑳]', l)]
    step = [l[4:].strip() for l in L if re.match(r'^### 디딤돌', l)]
    for t in core: print(f'- {t}')
    for t in step: print(f'- (STEP 2) {t}')
    print()
