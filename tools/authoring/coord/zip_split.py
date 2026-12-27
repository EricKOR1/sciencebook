import os, zipfile
root='/home/user/sciencebook'; src=os.path.join(root,'docs'); out=os.path.join(root,'download')
parts={'sciencebook-web-part1-pages.zip':[], 'sciencebook-web-part2-images.zip':[]}
for dp,dn,fn in os.walk(src):
    for f in fn:
        fp=os.path.join(dp,f); rel=os.path.relpath(fp,src)
        key='sciencebook-web-part2-images.zip' if (rel.startswith('assets/fig/') or rel.startswith('assets/photos/')) else 'sciencebook-web-part1-pages.zip'
        parts[key].append((fp,rel))
for name,items in parts.items():
    tmp=os.path.join(out,name+'.new')
    with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for fp,rel in sorted(items): z.write(fp,rel)
    sz=os.path.getsize(tmp); os.replace(tmp,os.path.join(out,name))
    print('%s  %d개  %.1f MiB'%(name,len(items),sz/1048576))
old=os.path.join(out,'sciencebook-web.zip')
if os.path.exists(old): os.remove(old); print('옛 묶음 삭제')
