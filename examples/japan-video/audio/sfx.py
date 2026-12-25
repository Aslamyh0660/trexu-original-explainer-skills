import numpy as np, json, re, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; rng=np.random.default_rng(7)
T=json.load(open('/workspace/work/japan/rm/src/timing.json'))
N=sf.info('/workspace/work/japan/audio/voice.wav').frames
src=open('/workspace/work/japan/rm/src/scenes/index.tsx').read()
scenes=[]
for m in re.finditer(r"\{id: '(\w+)', cue: '(\w+)'.*?tin: '(\w+)'(?:, din: [\d.]+)?(?:, lead: (-?[\d.]+))?",src):
    lead=float(m.group(4)) if m.group(4) else 0.3
    scenes.append((T[m.group(2)]-lead, m.group(3)))
chap=['n_one','e_llm','m_2025','c_great','pl_more','f_own','r_first','q_bit','o_back']
def env(n,a,d): 
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def swish(dur=0.7,lo=600,hi=5000):
    n=int(dur*SR); x=rng.standard_normal(n)
    sos=butter(2,[lo,hi],btype='band',fs=SR,output='sos'); x=sosfilt(sos,x)
    t=np.linspace(0,1,n); e=np.sin(np.pi*t)**2.2
    return x*e/np.abs(x*e).max()
def tick(f=2600,d=0.025):
    n=int(0.12*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*env(n,0.001,d)
def pop(f0=900,f1=450,d=0.06):
    n=int(0.25*SR); t=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-t/0.03)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.002,d)
def chime(f=1318.5):
    n=int(2.5*SR); t=np.arange(n)/SR
    x=sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t/(0.9/k)) for k,a in [(1,1),(2,0.35),(3,0.12)])
    return x*np.minimum(1,t/0.004)
bus=np.zeros(N)
log=[]
def put(x,t,db,name):
    s=int(max(0,t)*SR); e=min(N,s+len(x)); bus[s:e]+=x[:e-s]*10**(db/20); log.append((round(t,2),name))
cs=[T[k]-0.2 for k in chap]
for (t,tin) in scenes[1:]:
    if any(abs(t-c)<1.5 for c in cs): continue
    put(swish(0.8 if tin in('zoom','sun') else 0.6),t-0.1,-36,'soft swish (scene)')
for c in cs:
    put(swish(1.2,300,3500),c-0.3,-31,'whoosh (chapter)'); put(chime(),c+0.15,-33,'chime (chapter)')
for k in ['n_646','m_286','m_250','r_10t','q_256','q_1999','e_5x','m_jp','o_sb','f_meti','n_13','q_willow','q_ibm']:
    put(pop(),T[k]+0.05,-30,f'pop ({k})')
# counter ticks: few soft ticks during count-ups
for k,d in [('n_646',2.2),('m_286',2.0),('r_10t',2.1),('q_256',2.4)]:
    for i in range(6): put(tick(2400+i*120),T[k]+0.1+i*d/6,-38,f'tick ({k})')
for k in ['h_gpt','h_gem','h_cla','n_money','n_culture','n_platform','n_robot','n_quantum','e_chips','e_dc','e_power','e_res','c_team','c_ship','c_fail','f_plamo','f_tsuzumi','f_sakana']:
    put(tick(2000,0.04),T[k]+0.05,-35,f'tick ({k})')
out=np.stack([bus,bus],1).astype(np.float32)
sf.write('/workspace/work/japan/audio/sfx_bus.wav',out,SR,subtype='FLOAT')
print('events',len(log),'peak dB',round(20*np.log10(np.abs(bus).max()),1))
json.dump(sorted(log),open('sfx_log.json','w'),ensure_ascii=False)
