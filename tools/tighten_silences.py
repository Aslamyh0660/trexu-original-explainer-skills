import numpy as np, soundfile as sf, json
import sys
# Shortens long pauses (>0.6 s) to ~0.4-0.55 s with 12 ms crossfades; keeps the voice untouched.
# usage: python tools/tighten_silences.py in.wav out.wav [start_s] [end_s]   (start/end trim the Auphonic jingle)
# pip install numpy soundfile
x,sr=sf.read(sys.argv[1],dtype='float32')
if x.ndim==1: x=np.stack([x,x],1)
x=x[int(float(sys.argv[3] if len(sys.argv)>3 else 0)*sr):int(float(sys.argv[4])*sr) if len(sys.argv)>4 else len(x)]
H=sr//100; n=len(x)//H
m=x.mean(1)
db=20*np.log10(np.sqrt((m[:n*H].reshape(n,H)**2).mean(1))+1e-9)
print('noise floor pct', np.percentile(db,[5,10,20,50]))
thr=-42
act=db>thr
# close tiny holes <60ms, remove blips <40ms
def runs(a):
    out=[];i=0
    while i<len(a):
        j=i
        while j<len(a) and a[j]==a[i]: j+=1
        out.append((a[i],i,j)); i=j
    return out
for v,i,j in runs(act):
    if not v and j-i<6: act[i:j]=True
for v,i,j in runs(act):
    if v and j-i<4: act[i:j]=False
gaps=[(i,j) for v,i,j in runs(act) if not v and (j-i)>60 and i>0 and j<n]
print('gaps>0.6s',len(gaps), 'total', sum(j-i for i,j in gaps)/100)
keep=[];cur=0;mapping=[]
TARGET=40  # 0.40 s
for i,j in gaps:
    L=j-i; new=min(L,max(TARGET, int(TARGET+ (L-60)*0.08)))  # long gaps slightly longer, max natural
    new=min(new,55)
    head=int(new*0.55); tail=new-head
    keep.append((cur*H,(i+head)*H)); cur=j-tail
keep.append((cur*H,len(x)))
fade=int(0.012*sr)
parts=[]
for a,b in keep:
    seg=x[a:b].copy()
    w=np.linspace(0,1,fade)[:,None]
    seg[:fade]*=w; seg[-fade:]*=w[::-1]
    parts.append(seg)
y=np.concatenate(parts)
# global fade in/out
y[:int(.05*sr)]*=np.linspace(0,1,int(.05*sr))[:,None]
y[-int(.4*sr):]*=np.linspace(1,0,int(.4*sr))[:,None]
sf.write(sys.argv[2],y,sr,subtype='PCM_16')
json.dump({'keep_src_samples':keep,'sr':sr},open('tighten_map.json','w'))
print('in',len(x)/sr,'out',len(y)/sr)
