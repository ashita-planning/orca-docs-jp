import re,sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
def parts(t):
    fm=re.match(r'---\n.*?\n---\n',t,re.S)
    body=t[fm.end():] if fm else t
    code=re.findall(r'```.*?```',body,re.S)
    links=sorted(set(re.findall(r'\]\((/docs[^)\s]*|https?://[^)\s]*)\)',body))|set(re.findall(r'href="([^"]+)"',body)))
    heads=[]
    infence=False
    for l in body.split('\n'):
        if l.startswith('```'): infence=not infence
        if not infence and re.match(r'#{2,6} ',l):
            m=re.search(r'\[#([^\]]+)\]\s*$',l)
            heads.append(m.group(1) if m else re.sub(r'[^\w\- ]','',l.lstrip('#').strip().lower()).replace(' ','-'))
    return code,links,heads,body
bad=0
for p in sorted((root/'content/docs').rglob('*.mdx')):
    rel=p.relative_to(root/'content/docs'); u=root/'upstream/docs'/rel
    if not u.exists(): print('NOUP',rel); continue
    a=p.read_text(); b=u.read_text()
    if a==b: continue
    ca,la,ha,_=parts(a); cb,lb,hb,_=parts(b)
    errs=[]
    if ca!=cb: errs.append('code blocks differ (%d vs %d)'%(len(ca),len(cb)))
    if la!=lb: errs.append('links differ: -%s +%s'%(set(lb)-set(la),set(la)-set(lb)))
    if ha!=hb: errs.append('anchors differ: %s'%[(x,y) for x,y in zip(ha,hb) if x!=y][:5]+([] if len(ha)==len(hb) else ['count %d vs %d'%(len(ha),len(hb))]))
    if errs: bad+=1; print(rel,'; '.join(errs))
print('problems:',bad)
