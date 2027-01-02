#!/usr/bin/env python3
"""그림 글자에 밑줄로 적힌 아래 첨자(U_G, k_BT …)를 진짜 아래 첨자(tspan)로 바꾼다.
사용: python3 tools/authoring/coord/fig_subscripts.py [--dry] <svg …>"""
import re, sys
import xml.dom.minidom as md
SUB = r'(\{[^}]*\}|x²[−-]y²|z²|[A-Za-z0-9α-ω]+)'
PAT = re.compile(r'(?<=[A-Za-zα-ωΑ-Ωψφεμ0-9)\]′])_' + SUB)
def conv(node):
    if '_' not in node or re.search(r'[a-z]{3,}_[a-z]{3,}', node) or not PAT.search(node): return node, 0
    out = []; pos = 0; n = 0
    for m in PAT.finditer(node):
        seg = node[pos:m.start()]
        out.append(f'<tspan dy="-0.2em">{seg}</tspan>' if n else seg)
        sub = m.group(1).strip('{}'); rest = ''
        if sub == 'BT': sub, rest = 'B', 'T'
        out.append(f'<tspan dy="0.28em" font-size="0.72em">{sub}</tspan>'); pos = m.end(); n += 1
        if rest: node = node[:pos] + rest + node[pos:]
    tail = node[pos:]
    out.append(f'<tspan dy="-0.2em">{tail if tail else "&#8203;"}</tspan>')
    return ''.join(out), n
dry = '--dry' in sys.argv; tot = 0
for f in [a for a in sys.argv[1:] if a != '--dry']:
    s = open(f, encoding='utf-8').read()
    keep = []
    def stash(m): keep.append(m.group(0)); return f'\x00{len(keep)-1}\x00'
    t = re.sub(r'<(title|desc|style)\b[^>]*>.*?</\1>|<!--.*?-->', stash, s, flags=re.S)
    cnt = 0
    def node(m):
        global cnt
        r, n = conv(m.group(1)); cnt += n; return '>' + r + '<'
    t = re.sub(r'>([^<>\x00]*_[^<>\x00]*)<', node, t)
    t = re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m.group(1))], t)
    if cnt:
        md.parseString(t.encode('utf-8')); tot += cnt
        if not dry: open(f, 'w', encoding='utf-8').write(t)
        print(f.split('/')[-1], cnt)
print('모두', tot)
