# report.py REPORT_FOLDER   what speech recognition heard differently, without spelling and number differences
import re,sys,glob
from num2words import num2words
V={'colour':'color','fibre':'fiber','centre':'center','metre':'meter','neighbour':'neighbor','practis':'practic','travell':'travel','favourite':'favorite','grey':'gray','pyjama':'pajama','litre':'liter','honour':'honor','harbour':'harbor','flavour':'flavor','mister':'mr','theatre':'theater','mould':'mold','percent':'per cent'}
def w(s):
    s=s.lower().replace('’',"'").replace(',000','000')
    s=re.sub(r'(\d),(\d{3})',r'\1\2',s)
    for a,b in((' + ',' plus '),(' = ',' equals '),(' × ',' times '),(' ÷ ',' divided by '),(' − ',' minus ')): s=s.replace(a,b)
    s=re.sub(r'\$(\d+)\.(\d\d)',r'\1 \2',s); s=re.sub(r'(\d+)(st|nd|rd|th)\b',lambda m:num2words(int(m[1]),to='ordinal'),s)
    s=re.sub(r'\b(1[5-9]\d\d|20[1-9]\d)\b',lambda m:num2words(int(m[1]),to='year'),s); s=re.sub(r'\d+',lambda m:' '+num2words(int(m[0]))+' ',s)
    for a,b in V.items(): s=s.replace(a,b)
    s=s.replace(' and ',' ')
    return re.sub(r'[^\w]','',s)
R=[l.rstrip('\n').split('\t') for f in glob.glob(sys.argv[1]+'/*.tsv') for l in open(f)]
print('checked',sum(int(r[1]) for r in R if r[0]=='CHECKED'))
D={}
for r in R:
    if r[0]!='CHECKED' and w(r[3])!=w(r[4]): D.setdefault(r[3],{})[r[0]]=r[4]
for t,d in sorted(D.items(),key=lambda x:(' ' in x[0],x[0])): print(t,'|',' | '.join(f'{v[0]}: {h}' for v,h in d.items()))
print(len(D))
