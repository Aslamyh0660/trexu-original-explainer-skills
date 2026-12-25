import numpy as np, json, re, pyloudnorm as pyln, soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter, sosfilt
SR=48000
T=json.load(open('/workspace/work/japan/rm/src/timing.json'))
voice,_=sf.read('/workspace/work/japan/audio/voice.wav',dtype='float32')
N=len(voice); DUR=N/SR
meter=pyln.Meter(SR)
cues=[ # track, start, end, offset, fin, fout
 dict(id=1,track='Eastern Thought',start=0.0,end=T['e_llm']+1.5,offset=18.0,fin=1.5,fout=3.0,mood='Hook + the number: Asian flute/strings, calm curiosity'),
 dict(id=2,track='Ascending the Vale',start=T['e_llm']-1.5,end=T['c_great']+1.5,offset=6.0,fin=3.0,fout=3.0,mood='Why LLMs are expensive + Reason 1 money: Asian-tinged, steady, explanatory'),
 dict(id=3,track='Healing',start=T['c_great']-1.5,end=T['pl_q']+1.5,offset=20.0,fin=3.0,fout=3.0,mood='Reason 2 culture + Reason 3 platforms: soft, reflective ambient'),
 dict(id=4,track='Dreamy Flashback',start=T['pl_q']-1.5,end=T['r_first']+1.5,offset=4.0,fin=3.0,fout=3.0,mood='To be fair: Japan’s own models, METI admits lag: dreamy, gentle'),
 dict(id=5,track='Clear Air',start=T['r_first']-1.5,end=T['q_bit']+1.5,offset=2.0,fin=3.0,fout=3.0,mood='Bet 1 chips & robots: airy piano, slowly lifting'),
 dict(id=6,track='Ishikari Lore',start=T['q_bit']-1.5,end=T['o_back']+1.5,offset=4.0,fin=3.0,fout=3.0,mood='Bet 2 quantum: Japanese koto/flute colour, precise and patient'),
 dict(id=7,track='Lasting Hope',start=T['o_back']-1.5,end=DUR,offset=40.0,fin=3.0,fout=2.5,mood='Ending + question + goodbye: warm, hopeful, gentle rise'),
]
REF=-24.0
bus=np.zeros((N,2),np.float32)
for c in cues:
    tr=np.fromfile(f"raw/{c['track']}.raw",dtype=np.float32).reshape(-1,2)
    s=int(c['start']*SR); e=min(N,int(c['end']*SR)); L=e-s; o=int(c['offset']*SR)
    seg=tr[o:o+L].astype(np.float64)
    while len(seg)<L:  # loop with crossfade if track too short
        rest=tr[int(10*SR):].astype(np.float64); seg=np.concatenate([seg,rest])
    seg=seg[:L]
    p=uniform_filter1d((seg**2).mean(1),size=4*SR); ldb=10*np.log10(p+1e-12); med=np.median(ldb)
    g=np.clip(-(ldb-med)*0.6,-6,6); g=uniform_filter1d(g,size=SR); seg*=(10**(g/20))[:,None]
    lufs=meter.integrated_loudness(seg); c['lufs_raw']=round(lufs,1)
    seg*=10**((REF-lufs)/20)
    env=np.ones(L); fi=int(c['fin']*SR); fo=int(c['fout']*SR)
    env[:fi]=np.sin(np.linspace(0,np.pi/2,fi)); env[-fo:]=np.cos(np.linspace(0,np.pi/2,fo))
    bus[s:e]+=(seg*env[:,None]).astype(np.float32)
# gentle energy rise toward the end
rise=np.interp(np.arange(N)/SR,[0,DUR*0.5,DUR],[-1.0,0.0,1.0])
# ducking from voice activity
v=voice.mean(1); H=480; nf=N//H
db=20*np.log10(np.sqrt((v[:nf*H].reshape(nf,H)**2).mean(1))+1e-9)
act=db>-40; idx=np.where(act)[0]; sp=np.zeros(nf,bool); prev=idx[0]
for i in idx:
    if i-prev<=90: sp[prev:i+1]=True
    else: sp[i]=True
    prev=i
la=20; sp2=sp.copy(); sp2[:-la]|=sp[la:]
t=np.arange(nf)*H/SR
target=np.where(sp2,-14.0,-7.0)
target[t<0.6]=-6; target[t>DUR-1.5]=-5
gg=np.empty(nf); cur=target[0]
aa=1-np.exp(-1/12.5); ar=1-np.exp(-1/35)
for i in range(nf):
    k=aa if target[i]<cur else ar; cur+=k*(target[i]-cur); gg[i]=cur
gs=np.interp(np.arange(N),np.arange(nf)*H+H/2,gg)+rise
bus*=(10**(gs/20))[:,None].astype(np.float32)
sf.write('/workspace/work/japan/audio/music_bus.wav',bus,SR,subtype='FLOAT')
json.dump(cues,open('cues_out.json','w'),indent=1,ensure_ascii=False)
# report speech-vs-music level
vm=meter.integrated_loudness(voice.astype(np.float64)); mm=meter.integrated_loudness(bus.astype(np.float64))
print('voice LUFS',round(vm,1),'music bus LUFS',round(mm,1),'diff',round(vm-mm,1))
