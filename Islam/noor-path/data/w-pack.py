# One of four steps that make data/w: w-words.py (meanings), w.mjs (the letters of each word), w.py (times), w-pack.py (the files). Paths under /tmp/q are a work folder.
import json,subprocess,numpy as np,os,sys
from concurrent.futures import ProcessPoolExecutor
os.chdir('/tmp/q');G={x['key']:x for x in json.load(open('gen.json'))};C=json.load(open('cuts.json'));NP='/tmp/taj/Islam/noor-path/data/'
def energy(ref):
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i','a/%03d_%03d_%03d.mp3'%tuple(ref),'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32)
    n=len(a)//160;return np.sqrt((a[:n*160].reshape(n,160)**2).mean(1)+1e-12)
def one(key):
    x=C[key]
    if not x: return key,None
    f=G[key]['f'][x['stop']];K=f['k'];n=len(K)
    if sorted({t[0] for t in x['t']})!=[i for i in range(n) if f['t'][i]] or x['stop']!=int(key[-1]=='|') or [sum(t[0]==i for t in x['t']) for i in range(n)]!=[len(q.replace('ـ','')) for q in f['t']]: return key,None
    tok=[[t for t in x['t'] if t[0]==i] for i in range(n)]
    if any(K[i]!='quiet' and not tok[i] for i in range(n)): return key,None
    if x['s']<-2.2 : return key,None
    e=energy(x['ref']);pk=e.max();at=[None]*n;prev=0
    low=lambda a,b:(a+int(np.argmin(e[a:b]*(1+np.linspace(.35,0,b-a)))))*10 if b>a and a<len(e) else a*10
    said=[i for i in range(n) if K[i]!='quiet']
    for j,i in enumerate(said):
        t=tok[i][0][1]
        if not j: a=max(0,t-160)//10;b=max(a+1,t//10);v=[k for k in range(a,b) if e[k]<pk*.06];at[i]=(v[-1] if v else a)*10
        elif K[said[j-1]]=='twice': v=tok[i][1][1] if len(tok[i])>1 else t; at[i]=(tok[said[j-1]][0][1]+v)//2
        elif K[i]=='long': at[i]=max(prev+20,t-20)
        else: a=max(prev,t-150)//10;at[i]=low(a,max(a+1,(t-60)//10))
        if j and at[i]<=at[said[j-1]]: at[i]=at[said[j-1]]+20
        prev=tok[i][-1][2]
    end=prev;k=prev//10
    while k<len(e) and e[k]>pk*.04: k+=1
    end=min(len(e)*10,max(end+60,k*10+30));nxt=end
    for i in range(n-1,-1,-1):
        if at[i] is None: at[i]=nxt
        nxt=at[i]
    return key,x['ref']+[x['stop'],int(end)]+[int(v) for v in at]
if __name__=='__main__':
    have=[k for k in C if k in G]
    with ProcessPoolExecutor(2) as ex: cut=dict(ex.map(one,have,chunksize=64))
    os.makedirs(NP+'w',exist_ok=True);tot=0;miss=0;size=0
    for c in range(1,115):
        s=json.load(open(f'{NP}s/{c:03}.json'));q=json.load(open(f'w/{c}.json'));cuts=[];ix={};v={}
        for y in s['v']:
            r=[]
            for k,w in enumerate(y['w']):
                key=w['t']+('|' if k==len(y['w'])-1 else '');z=cut.get(key);tot+=1
                if not z: miss+=1;r.append([q[str(y['n'])][k][1],-1]);continue
                if key not in ix: ix[key]=len(cuts);cuts.append(z)
                r.append([q[str(y['n'])][k][1],ix[key]])
            v[y['n']]=r
        t=json.dumps({'v':v,'cuts':cuts},ensure_ascii=False,separators=(',',':'));open(f'{NP}w/{c:03}.json','w').write(t);size+=len(t)
    print(len(have),'words timed',sum(v is None for v in cut.values()),'without pieces;',tot-miss,'of',tot,'places covered;',size//1024,'KB')
