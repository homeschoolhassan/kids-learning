# One of four steps that make data/w: w-words.py (meanings), w.mjs (the letters of each word), w.py (times), w-pack.py (the files). Paths under /tmp/q are a work folder.
import json,urllib.request,time
from concurrent.futures import ThreadPoolExecutor
def get(c):
    out={};p=1
    while p:
        u=f'https://api.quran.com/api/v4/verses/by_chapter/{c}?words=true&per_page=50&page={p}&word_fields=text_qpc_hafs,text_uthmani'
        for k in range(5):
            try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40));break
            except Exception as e: err=e;time.sleep(2*(k+1))
        else: raise err
        for v in d['verses']: out[v['verse_number']]=[[w['transliteration']['text'],w['translation']['text'],w['audio_url'],w.get('text_qpc_hafs')] for w in v['words'] if w['char_type_name']=='word']
        p=d['pagination']['next_page']
    json.dump(out,open(f'w/{c}.json','w'),ensure_ascii=False);return len(out)
with ThreadPoolExecutor(4) as ex: print(sum(ex.map(get,range(1,115))))
