# One of four steps that make data/w: w-words.py (meanings), w.mjs (the letters of each word), w.py (times), w-pack.py (the files). Paths under /tmp/q are a work folder.
import json,torch,torchaudio,time,subprocess,numpy as np,urllib.request,os,collections
from concurrent.futures import ThreadPoolExecutor
from transformers import AutoModelForCTC,AutoProcessor
torch.set_num_threads(2);F=torchaudio.functional
M='jonatasgrosman/wav2vec2-large-xlsr-53-arabic';P=AutoProcessor.from_pretrained(M);m=AutoModelForCTC.from_pretrained(M).eval();V=P.tokenizer.get_vocab()
m=torch.quantization.quantize_dynamic(m,{torch.nn.Linear},dtype=torch.qint8)
L=json.load(open('gen.json'));out={}
if os.path.exists('cuts.json'): out={k:v for k,v in json.load(open('cuts.json')).items() if v and v['stop']==int(k[-1]=='|')}
def fetch(x):
    f='%03d_%03d_%03d'%tuple(x['ref']);p=f'a/{f}.mp3'
    if not os.path.exists(p):
        for k in range(4):
            try: open(p+'.t','wb').write(urllib.request.urlopen(urllib.request.Request(f'https://audio.qurancdn.com/wbw/{f}.mp3',headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read());os.rename(p+'.t',p);break
            except Exception: time.sleep(1+k)
        else: return x,None
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32)
    return x,a
def flat(f):
    ids=[];own=[]
    for i,t in enumerate(f['t']):
        for ch in t:
            if ch in V: ids.append(V[ch]);own.append(i)
    return ids,own
todo=[x for x in L if x['key'] not in out];t0=time.time();q=collections.deque()
with ThreadPoolExecutor(6) as ex:
    it=iter(todo)
    for x in it:
        q.append(ex.submit(fetch,x))
        if len(q)<40: continue
        break
    n=0
    while q:
        x,a=q.popleft().result();nx=next(it,None)
        if nx: q.append(ex.submit(fetch,nx))
        n+=1
        if a is None or len(a)<3000: out[x['key']]=None;continue
        with torch.inference_mode(): lp=m(torch.tensor((a-a.mean())/(a.std()+1e-7))[None]).logits.log_softmax(-1)
        best=None
        for si,f in [(int(x['key'][-1]=='|'),x['f'][int(x['key'][-1]=='|')])]:
            ids,own=flat(f)
            if not ids or len(ids)>=lp.shape[1]: continue
            try: al,sc=F.forced_align(lp,torch.tensor([ids]),blank=0)
            except Exception: continue
            s=sc[0].mean().item()
            if best is None or s>best[0]+.004: best=(s,si,F.merge_tokens(al[0],sc[0].exp()),own)
        if not best: out[x['key']]=None;continue
        s,si,sp,own=best
        out[x['key']]={'ref':x['ref'],'stop':si,'s':round(s,3),'n':len(a)//16,'t':[[own[i],p.start*20,p.end*20,round(p.score,2)] for i,p in enumerate(sp)]}
        if n%200==0: json.dump(out,open('cuts.t','w'),ensure_ascii=False);os.rename('cuts.t','cuts.json');print(n,len(todo),round(time.time()-t0),flush=True)
json.dump(out,open('cuts.json','w'),ensure_ascii=False);print('done',len(out),round(time.time()-t0))
