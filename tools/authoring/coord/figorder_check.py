import re,glob,os,sys
pat=sys.argv[1]
bad=0;tot=0
for p in sorted(glob.glob(pat)):
    t=open(p,encoding='utf-8').read()
    label=re.match(r'^# (.+?)\. ',t).group(1)
    names=re.findall(r'^<!--\s*fig:([\w-]+)\s*-->\s*$',t,flags=re.M)
    seen=[]
    for n in names:
        if n not in seen: seen.append(n)
    for i,n in enumerate(seen,1):
        tot+=1
        f='docs/assets/fig/%s.svg'%n
        if not os.path.exists(f): print('없음',f); bad+=1; continue
        m=re.search(r'<title[^>]*>\s*그림\s+([^<]+?)-(\d+)(?=[\s.:<])',open(f,encoding='utf-8').read())
        if not m or m.group(1)!=label or int(m.group(2))!=i:
            bad+=1; print(os.path.basename(p)[:10],n,'기대',i,'실제',m.group(0)[-25:] if m else None)
    print(label,len(seen))
print('그림',tot,'어긋남',bad)
