import cv2,numpy as np,json,math,sys,subprocess
import os
S=os.environ['VIDEO_DIR'].rstrip('/')+'/';W,H,FPS=1920,1080,30
cv2.setNumThreads(1)
def pm(im):
    o=im.astype(np.float32)/255;o[...,:3]*=o[...,3:];return o
class Titere:
    def __init__(s,n):
        s.n=n;s.m=json.load(open(S+f'pz_{n}.json'));f=.5;s.k=s.m['K']*f;s.w,s.h=int(s.m['w']*f),int(s.m['h']*f);s.pad=140
        s.p={}
        for q in('cuerpo','brazo_i','brazo_d','pierna_i','pierna_d','ceja_i','ceja_d','iris_i','iris_d'):
            im=pm(cv2.imread(S+f'pz_{n}_{q}.png',-1));s.p[q]=cv2.copyMakeBorder(cv2.resize(im,(s.w,s.h),interpolation=cv2.INTER_AREA),s.pad,0,s.pad,s.pad,cv2.BORDER_CONSTANT)
        s.W,s.H=s.w+2*s.pad,s.h+s.pad;s.suelo=s.m['suelo']*f+s.pad;s.cx=(s.m['body'][0]+s.m['body'][2])/2*s.k+s.pad
        s.parp=[s.color(x,y) for x,y in s.m['ojos']]
    def pt(s,x,y): return x*s.k+s.pad,y*s.k+s.pad
    def color(s,x,y):
        a,b=s.pt(x,y-s.m['re'][1]-7);c=s.p['cuerpo'][int(b)-2:int(b)+2,int(a)-8:int(a)+8,:3].reshape(-1,3).mean(0);return c
    def rot(s,im,piv,ang,dx=0,dy=0,sy=1):
        M=cv2.getRotationMatrix2D(piv,ang,1);M[:,2]+=(dx,dy);return cv2.warpAffine(im,M,(s.W,s.H))
    def dibuja(s,bi=0,bd=0,mira=(0,0),parp=0,ceja=0,pi=0,pd=0,gc=0):
        o=np.zeros((s.H,s.W,4),np.float32)
        def pon(x): o[:]=x+o*(1-x[...,3:])
        for l,v in(('i',pi),('d',pd)):
            x=s.p['pierna_'+l];pon(cv2.warpAffine(x,np.float32([[1,0,0],[0,1,-v]]),(s.W,s.H)) if v else x)
        hx=s.m['hombro'];
        def brazo(l,a):
            q=s.pt(*hx[0 if l=='i' else 1]);pon(s.rot(s.p['brazo_'+l],q,-a if l=='i' else a))
        brazo('i',bi)
        if not(s.n=='pili'): brazo('d',bd)
        cu=s.p['cuerpo'].copy();c=[cu]
        def enc(x): c[0]=x+c[0]*(1-x[...,3:])
        for j,l in enumerate('id'):
            ex,ey=s.pt(*s.m['ojos'][j]);rx,ry=[v*s.k for v in s.m['re']]
            ii=cv2.warpAffine(s.p['iris_'+l],np.float32([[1,0,mira[0]*s.k*8],[0,1,mira[1]*s.k*8]]),(s.W,s.H))
            mk=np.zeros((s.H,s.W),np.float32);cv2.ellipse(mk,(int(ex*16),int(ey*16)),(int((rx-3.5)*16),int((ry-3.5)*16)),0,0,360,1,-1,cv2.LINE_AA,4);enc(ii*mk[...,None])
            if parp>.02:
                mk=np.zeros((s.H,s.W),np.uint8);cv2.ellipse(mk,(int(ex*16),int(ey*16)),(int((rx+1)*16),int((ry+1)*16)),0,0,360,255,-1,cv2.LINE_AA,4)
                yb=ey-ry-2+(2*ry+3)*parp;cv=np.zeros_like(mk);cv2.ellipse(cv,(int(ex*16),int((yb-ry*.9)*16)),(int(rx*1.7*16),int(ry*.98*16)),0,0,360,255,-1,cv2.LINE_AA,4);cv[:max(0,int(yb-ry*.9))]=255
                al=(mk/255.)*(cv/255.);col=np.dstack([np.full((s.H,s.W),v,np.float32) for v in s.parp[j]]+[np.ones((s.H,s.W),np.float32)])
                lin=np.clip(cv2.GaussianBlur(al,(0,0),1.6),0,1);som=(mk/255.)*np.clip(1-np.abs(lin-.5)*2.2,0,1)
                enc((col*al[...,None]).astype(np.float32));z=np.zeros_like(col);z[...,3]=som*.55;enc(z.astype(np.float32))
        for j,l in enumerate('id'):
            x,y=s.pt(*s.m['cejas'][j][:2]);enc(s.rot(s.p['ceja_'+l],(x,y),gc*(1 if l=='i' else -1),0,-ceja*s.k*9))
        pon(c[0])
        if s.n=='pili': brazo('d',bd)
        return o
def pega(fr,sp,ax,ay,x,y,esc,rot=0,sx=1,sy=1,al=1):
    """coloca el punto (ax,ay) del recorte en (x,y) del cuadro"""
    r=math.radians(rot);c,s=math.cos(r),math.sin(r);A=np.array([[c,-s],[s,c]])@np.diag([esc*sx,esc*sy]);t=np.array([x,y])-A@np.array([ax,ay])
    h,w=sp.shape[:2];P=(A@np.array([[0,w,0,w],[0,0,h,h]],float))+t[:,None];x0,y0=np.floor(P.min(1)).astype(int)-1;x1,y1=np.ceil(P.max(1)).astype(int)+2
    x0,y0,x1,y1=max(x0,0),max(y0,0),min(x1,W),min(y1,H)
    if x1<=x0 or y1<=y0:return
    M=np.hstack([A,(t-[x0,y0])[:,None]]);src=sp
    if esc<.62: src=cv2.GaussianBlur(sp,(0,0),.45/esc)
    o=cv2.warpAffine(src,M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)*al;fr[y0:y1,x0:x1]=o[...,:3]+fr[y0:y1,x0:x1]*(1-o[...,3:])
E_=lambda u:max(0.,min(1.,u))
suave=lambda u:(lambda v:v*v*(3-2*v))(E_(u))
def rebote(u,k=1.70158):
    u=E_(u)-1;return u*u*((k+1)*u+k)+1
def pulso(t,a,b,r=.25): return suave((t-a)/r)*suave((b-t)/r)
def parpadeo(t,ts):
    return max([max(0,1-abs(t-q)/.09) for q in ts]+[0])
CAPI=PILI=None
def sombra(fr,x,y,an,al):
    if al<=.01:return
    s=np.zeros((160,520,4),np.float32);cv2.ellipse(s,(260,80),(170,34),0,0,360,(0,0,0,1),-1);s=cv2.GaussianBlur(s,(0,0),15);pega(fr,s,260,80,x,y,an/340,al=al*.55)
def actor(fr,T,x,y,alto,salto=0,rot=0,ap=0,tinte=None,**pose):
    """alto: altura del cuerpo en pantalla; salto en px; ap: aplastamiento"""
    e=alto/((T.m['suelo']/T.m['K']-T.m['body'][1])*T.k);sombra(fr,x,y-4,alto*.62*(1-min(salto,260)/520),1-min(salto,300)/420)
    sp=T.dibuja(**pose)
    if tinte is not None: sp[...,:3]*=np.float32(tinte)
    pega(fr,sp,T.cx,T.suelo,x,y-salto,e,rot,1+ap*.6,1-ap)
FONDO={}
def fondo(n,z=1.,cx=.5,cy=.5,des=0):
    if n not in FONDO:
        im=cv2.imread(S+f'orig/{n}.png').astype(np.float32)/255;FONDO[n]=im
    im=FONDO[n];h,w=im.shape[:2];e=max(W/w,H/h)*z;tx=-(w*e-W)*cx;ty=-(h*e-H)*cy
    o=cv2.warpAffine(im,np.float32([[e,0,tx],[0,e,ty]]),(W,H),flags=cv2.INTER_LINEAR)
    return cv2.GaussianBlur(o,(0,0),des) if des else o
rng=np.random.default_rng(7);MOT=rng.random((46,5))
def motas(fr,t,col=(.55,.8,1.),n=46,f=1.):
    c=np.zeros((H//2,W//2,3),np.float32)
    for a,b,v,r,q in MOT[:n]:
        x=(a*W+math.sin(t*.7+q*9)*40)/2;y=((b*H-t*(14+30*v))%H)/2;cv2.circle(c,(int(x*8),int(y*8)),int((1.2+2.6*r)*8),tuple(float(k*(.35+.5*abs(math.sin(t*1.3+q*20)))) for k in col),-1,cv2.LINE_AA,3)
    fr+=cv2.resize(cv2.GaussianBlur(c,(0,0),2),(W,H))*f
UI={}
def ui(fr,n,x,y,u=1,esc=1,rot=0,dx=0,dy=0,al=None,anc=(.5,.5)):
    if u<=0:return
    if n not in UI: UI[n]=pm(cv2.imread(S+f'ui/{n}.png',-1))
    s=UI[n];h,w=s.shape[:2];pega(fr,s,w*anc[0],h*anc[1],x+dx,y+dy,esc,rot,al=E_(u*2.5) if al is None else al)
def sub(fr,n,t,a,b): u=pulso(t,a,b,.22);ui(fr,n,W/2,1006,u,1,dy=(1-u)*26,al=u)
def camina(t,a,b): # ciclo de pasos entre a y b
    if t<a or t>b: return dict(pi=0,pd=0),0,0
    q=(t-a)*2*math.pi*2.1;f=min(1,(t-a)*6,(b-t)*6);return dict(pi=max(0,math.sin(q))*26*f,pd=max(0,-math.sin(q))*26*f),abs(math.sin(q))*13*f,math.sin(q)*4.2*f
def salto(t,a,d=.62,h=150):
    u=(t-a)/d
    if -.22<u<0: return 0,.11*math.sin((u+.22)/.22*math.pi)
    if 0<=u<=1: return 4*h*u*(1-u),-.05*math.sin(u*math.pi)
    if 1<u<1.35: return 0,.13*math.sin((u-1)/.35*math.pi)*(1-(u-1))
    return 0,0
resp=lambda t,f=0:.012*math.sin(t*2.6+f)
CLIP={}
def clip(n,t):
    if n not in CLIP:
        r=subprocess.run(['ffmpeg','-v','error','-threads','1','-i',S+f'clips/{n}.mp4','-vf',f'scale={W}:{H}:flags=lanczos','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout;CLIP[n]=np.frombuffer(r,np.uint8).reshape(-1,H,W,3)
    c=CLIP[n];return c[min(len(c)-1,max(0,int(t*24)))].astype(np.float32)/255
# ---------------- escenas
def A(t):
    fr=fondo('cocina',1.06+.05*suave(t/5.5),.42+.10*suave(t/5),.75);motas(fr,t)
    lle=1.75;x=-220+(620+220)*suave(t/lle) if t<lle else 620;ps,bal,ro=camina(t,0,lle)
    sa,ap=salto(t,2.05);w=pulso(t,2.75,4.75,.28);on=math.sin((t-2.75)*13)*17*w
    ro2=ro+2.2*math.sin(t*2)*(t>lle)
    actor(fr,CAPI,x,936,560,sa+bal,ro2,ap+resp(t),bi=8+10*math.sin(t*12)*(t<lle)+w*14,bd=8-10*math.sin(t*12)*(t<lle)+w*86+on+suave(sa/60)*45,mira=(.6*(t<lle)+pulso(t,4.7,6,.2)*.9,-pulso(t,2,2.7)*.6),parp=parpadeo(t,(1.0,2.72,4.1)),ceja=pulso(t,2,4.6),**ps)
    u=(t-2.35)/.55;ui(fr,'titulo',1330,400,u,.9+.1*rebote(u),dy=(1-rebote(u))*60)
    sub(fr,'s1',t,2.5,5.4);ui(fr,'g0',40,56,(t-.3)*3,1,anc=(0,.5));return fr
def B(t):
    fr=fondo('farmacia',1.05+.07*suave(t/8),.35+.12*suave(t/7),.35);motas(fr,t,(.8,.9,.6),26)
    ts=(1.5,3.0,4.5);pt=max(pulso(t,q-.12,q+.95,.2) for q in ts);k=sum(t>q for q in ts)
    sa,ap=salto(t,6.1,.6,130);cel=pulso(t,6.0,7.1,.18);dirv=(.95,[-.6,-.6,.1,.75][min(3,k)])
    actor(fr,CAPI,520,792,560,sa,3.5*pt+1.6*math.sin(t*1.9),ap+resp(t),bi=8+cel*84,bd=8+pt*(88-15*k)+cel*84*(1-pt),mira=(dirv[0]*suave((t-1.2)*4)*(1-cel),dirv[1]*suave((t-1.2)*4)*(1-cel)),parp=parpadeo(t,(.7,2.6,4.2,5.8)),ceja=.4+.6*pt)
    for i,q in enumerate(ts):
        u=(t-q)/.5;r=rebote(u);ui(fr,f'c{i+1}',820,250+i*168,u,.86+.14*r,anc=(0,.5),dx=(1-r)*180+math.sin(t*1.5+i)*3)
    sub(fr,'s2',t,.5,7.6);ui(fr,'g0',40,56,1,1,anc=(0,.5));return fr
def C(t):
    fr=fondo('consultorio',1.10-.03*suave(t/7),.5,.95);motas(fr,t,(.9,.7,.5),20)
    lle=1.3;xp=2140+(1455-2140)*suave(t/lle);ps,bal,ro=camina(t,0,lle);no=pulso(t,4.35,6.2,.2);pi=pulso(t,2.2,4.2,.3)
    sac=math.sin((t-4.35)*11)*5*no
    sa,ap=salto(t,4.4,.5,70)
    actor(fr,CAPI,470,985,560,0,-5*pi+1.5*math.sin(t*2)+6*pulso(t,4.5,5.4,.2),resp(t)+.05*pulso(t,4.4,4.8,.12),bi=8+20*pi,bd=8+pi*60+62*pulso(t,4.6,6.4),mira=(.9*(1-pi)+.1,-.95*pi),parp=parpadeo(t,(1.7,4.45,5.9)),ceja=-.4*pi+1.1*pulso(t,4.4,6.6),gc=-7*pi)
    actor(fr,PILI,xp,985,560,bal+sa,ro+sac,ap+resp(t,1),bi=-6+math.sin(t*12)*13*(pulso(t,1.3,2.4)+no)-10*pi,bd=0,mira=(-.9 if t<4.2 else 0,-.2*pi),parp=parpadeo(t,(1.1,3.2,5.2)),ceja=.7*pi+.3,**ps)
    u=(t-1.9)/.5;sal=suave((t-4.25)/.25);ui(fr,'reto',960,330,u*(1-sal),.85+.15*rebote(u)-.1*sal,al=E_(u*2.5)*(1-sal))
    u=(t-4.45)/.45;ui(fr,'no',960,330,u,.6+.4*rebote(u,2.6),rot=-3*(1-E_(u)))
    sub(fr,'s3',t,.9,4.2);sub(fr,'s4',t,4.7,6.8);ui(fr,'g0',40,56,1,1,anc=(0,.5));return fr
def D(t):
    fr=clip('205001_0b5e219c',t).copy();ui(fr,'g1',40,56,(t-.3)*3,1,anc=(0,.5));return fr
def F(t):
    fr=fondo('celula',1.04+.08*suave(t/4.5),.5,.9);motas(fr,t,(1.,.8,.5),46)
    a,p=salto(t,.9);b,q=salto(t,1.15);a2,p2=salto(t,2.6);b2,q2=salto(t,2.85);c=pulso(t,.85,5,.2)
    actor(fr,CAPI,560,945,520,a+a2,-3+2*math.sin(t*3),p+p2+resp(t),bi=8+c*80+c*12*math.sin(t*12),bd=8+c*80-c*12*math.sin(t*12),mira=(.5*pulso(t,.1,.9),0),parp=parpadeo(t,(.5,2.4,3.8)),ceja=c)
    actor(fr,PILI,1360,945,520,b+b2,3+2*math.sin(t*3+1),q+q2+resp(t,1),bi=-4+math.sin(t*13)*13,bd=4*math.sin(t*6),mira=(-.5*pulso(t,.1,.9),0),parp=parpadeo(t,(.7,2.0,3.5)),ceja=c)
    u=(t-1.0)/.55;ui(fr,'fin',960,300,u,.7+.3*rebote(u,2.2));sub(fr,'s5',t,1.4,9);return fr
ESC=[(A,5.6),(B,7.8),(C,7.0),(D,5.0),(F,4.9)];TR=[('capsula',.95),('barrido',.5),('iris',.8),('zoom',.6)]
INI=[0]
for i,(f,d) in enumerate(ESC[:-1]): INI.append(INI[-1]+d-TR[i][1])
TOTAL=INI[-1]+ESC[-1][1]
def bl(im,n): 
    n=int(n);return cv2.blur(im,(n,1)) if n>2 else im
def cuadro(t):
    i=max(k for k in range(len(INI)) if t>=INI[k]-1e-6);loc=t-INI[i]
    if i and loc<TR[i-1][1]:
        tp,d=TR[i-1];u=loc/d;f0=lambda:ESC[i-1][0](t-INI[i-1]);f1=lambda:ESC[i][0](loc)
        if tp=='capsula':
            v=suave(u);x=-1700+v*(W+3400);fr=f0() if x<W/2 else f1();ui(fr,'capsula',x,H/2,1,1.0,rot=-10+8*v,al=1);return fr
        if tp=='barrido':
            v=suave(u);b=150*math.sin(math.pi*u);fr=np.hstack([f0(),f1()]);o=int(v*W);return bl(fr[:,o:o+W],b)
        if tp=='iris':
            a=f0();b=f1();mk=np.zeros((H,W),np.float32);r=(suave(u)**1.4)*1250;cv2.circle(mk,(960,640),int(r),1,-1,cv2.LINE_AA);an=np.zeros_like(mk);cv2.circle(an,(960,640),int(r+26),1,-1,cv2.LINE_AA);mk=mk[...,None];an=an[...,None]
            return b*mk+np.float32([.94,.89,.5])*(an-mk).clip(0,1)*1.0+a*(1-an)
        if tp=='zoom':
            v=suave(u);z=lambda im,e:cv2.warpAffine(im,cv2.getRotationMatrix2D((W/2,H/2),0,e),(W,H));a=z(f0(),1+v*1.1);b=z(f1(),1.5-.5*v);k=suave((u-.25)*2);fl=.35*math.sin(math.pi*u);return (a*(1-k)+b*k)*(1-fl)+fl
    return ESC[i][0](loc)
def ini():
    global CAPI,PILI;CAPI,PILI=Titere('capi'),Titere('pili')
if __name__=='__main__':
    ini()
    if sys.argv[1]=='foto':
        for q in sys.argv[2:]: cv2.imwrite(S+f'f_{q}.jpg',(np.clip(cuadro(float(q)),0,1)*255).astype(np.uint8))
        print(TOTAL,INI)
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1',S+f'tr_{a:04d}.mp4'],stdin=subprocess.PIPE)
        for n in range(a,b): p.stdin.write((np.clip(cuadro(n/30),0,1)*255).astype(np.uint8).tobytes())
        p.stdin.close();p.wait()
