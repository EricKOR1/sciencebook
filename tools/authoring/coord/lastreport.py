import json,sys
p=sys.argv[1]; lim=int(sys.argv[2]) if len(sys.argv)>2 else 4000
best=None
for line in open(p,encoding='utf-8',errors='replace'):
    try: o=json.loads(line)
    except Exception: continue
    m=o.get('message') or {}
    if m.get('role')!='assistant': continue
    c=m.get('content')
    if isinstance(c,str): best=c; continue
    for b in c or []:
        if b.get('type')=='tool_use' and 'andback' in b.get('name',''):
            best=json.dumps(b.get('input'),ensure_ascii=False)
        elif b.get('type')=='text' and len(b.get('text',''))>300:
            best=b['text']
print((best or 'NONE')[:lim])
