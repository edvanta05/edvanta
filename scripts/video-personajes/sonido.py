import numpy as np,wave
import importlib.util as il
import os
S=os.environ['VIDEO_DIR'].rstrip('/')+'/';sp=il.spec_from_file_location('anim',os.path.join(os.path.dirname(os.path.abspath(__file__)),'animar.py'));a=il.module_from_spec(sp);sp.loader.exec_module(a)
R=48000;x=np.zeros(int(R*a.TOTAL));I=a.INI;g=np.random.default_rng(3)
def pon(t,s,v):
    i=int(t*R);s=s[:max(0,len(x)-i)];x[i:i+len(s)]+=s*v
def T(d): return np.arange(int(R*d))/R
def pop(f=520): t=T(.16);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*26)*np.minimum(1,t*400)
def bo(f0,f1,d=.28): t=T(d);return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.exp(-t*9)*np.minimum(1,t*200)
def paso(): t=T(.07);return np.sin(2*np.pi*(190-700*t)*t)*np.exp(-t*60)
def soplo(d):
    n=int(R*d);w=g.normal(size=n);F=np.fft.rfft(w);f=np.fft.rfftfreq(n,1/R);F*=np.exp(-((np.log(np.maximum(f,1)/900))/.8)**2);w=np.fft.irfft(F,n);return w/abs(w).max()*np.sin(np.pi*np.arange(n)/n)**2
def camp(fs): t=T(.9);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(4+k)) for k,f in enumerate(fs))*np.minimum(1,t*300)/len(fs)
for i in range(7): pon(.12+i*.238,paso(),.35);
for i in range(5): pon(I[2]+.12+i*.238,paso(),.28)
pon(2.05,bo(240,620),.3);pon(2.67,paso(),.6);pon(2.4,camp([784,1175]),.16)
for i,q in enumerate((1.5,3,4.5)): pon(I[1]+q,pop(480+90*i),.4)
pon(I[1]+6.1,bo(240,600),.28);pon(I[2]+1.9,pop(420),.35);pon(I[2]+4.45,camp([392,466]),.3)
for q in(.9,1.15,2.6,2.85): pon(I[4]+q,bo(250+80*(q in(1.15,2.85)),640),.22)
pon(I[4]+1.0,camp([1047,1319,1568]),.25)
for i,(n,d) in enumerate(a.TR): pon(I[i+1]-.05,soplo(d+.15),.42)
x=np.tanh(x*1.1)*.7;w=wave.open(S+'son.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
