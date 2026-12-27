#!/usr/bin/env python3
"""원고에서 해설을 가린 「조건만」 판을 찍는다 — 검토자가 해설을 보기 전에 풀 때 쓴다.

    python3 tools/authoring/coord/conditions_only.py <원고.md> > <전용 폴더>/conditions.md

가리는 것: <details>…</details>(정답·해설·예시 결과), 예제의 「**풀이**」부터 다음 소제목(####·###·##) 앞까지.
줄 번호를 맨 앞에 붙여, 뒤에 원고와 견줄 때 자리를 찾기 쉽게 한다.
"""
import re, sys
lines = open(sys.argv[1], encoding='utf-8').read().split('\n')
out, hide, why = [], False, ''
for i, ln in enumerate(lines, 1):
    s = ln.strip()
    if hide:
        if why == 'details' and '</details>' in s:
            hide = False
        elif why == 'sol' and re.match(r'#{2,4} ', s):
            hide = False
            out.append(f'{i}: {ln}')
        continue
    if s.startswith('<details'):
        out.append(f'{i}: [해설 가림]')
        if '</details>' not in s:
            hide, why = True, 'details'
        continue
    if re.match(r'\*\*풀이\*\*', s):
        out.append(f'{i}: [풀이 가림]')
        hide, why = True, 'sol'
        continue
    out.append(f'{i}: {ln}')
print('\n'.join(out))
