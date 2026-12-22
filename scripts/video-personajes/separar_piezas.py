import cv2,numpy as np,json,sys
import os
S=os.environ['VIDEO_DIR'].rstrip('/')+'/'
K=2048/900
# coordenadas medidas sobre la vista de 900 px de alto
R={'capi':dict(body=(152,243,444,781),ojos=[(240,493),(353,493)],iris=[(244,495),(350,495)],ri=30,re=(39,44),
      cejas=[(226,418,26,17),(364,418,26,17)],hombro=[(156,592),(440,592)],pierna_y=770),
   'pili':dict(body=(758-598,174,1040-598,761),ojos=[(844-598,418),(956-598,418)],iris=[(848-598,420),(952-598,420)],ri=30,re=(40,45),
      cejas=[(832-598,345,24,15),(966-598,345,24,15)],hombro=[(762-598,522),(1036-598,530)],pierna_y=752)}
def capsula(sh,x0,y0,x1,y1):
    m=np.zeros(sh,np.uint8);r=(x1-x0)/2
    p=lambda v:int(round(v))
    cv2.rectangle(m,(p(x0),p(y0+r)),(p(x1),p(y1-r)),255,-1)
    cv2.ellipse(m,(p((x0+x1)/2),p(y0+r)),(p(r),p(r)),0,0,360,255,-1)
    cv2.ellipse(m,(p((x0+x1)/2),p(y1-r)),(p(r),p(r)),0,0,360,255,-1);return m
for n,r in R.items():
    im=cv2.imread(S+f'orig/{n}.png');h,w=im.shape[:2]
    f=im.astype(np.float32);sat=f.max(2)-f.min(2);bg=np.array(im[20:200,20:200].reshape(-1,3).mean(0),np.float32)
    a=np.clip((sat-22)/40,0,1)
    m=(a>.5).astype(np.uint8);_,L,st,_=cv2.connectedComponentsWithStats(m)
    big=1+np.argmax(st[1:,4]);keep=np.zeros_like(m)
    for i in range(1,len(st)):
        if i==big or st[i,4]>4000: keep[L==i]=1
    keep=cv2.dilate(keep,np.ones((7,7)))
    inv=(1-m)*1;_,L2,s2,_=cv2.connectedComponentsWithStats(inv);fuera=L2==L2[5,5]
    a=np.where(keep>0,a,0);hue=(~fuera)&(m==0)
    x0,y0,x1,y1=[v*K for v in r['body']]
    # mascara llena (los ojos y brillos son huecos interiores)
    _,L3,s3,c3=cv2.connectedComponentsWithStats((a<=.5).astype(np.uint8));llena=(a>.5).astype(np.uint8)
    for q in range(1,len(s3)):
        if L3[5,5]!=q and x0<c3[q][0]<x1 and y0<c3[q][1]<y1: llena[L3==q]=1
    a=np.where((cv2.erode(llena,np.ones((7,7)))>0),1,a)
    col=np.where(a[...,None]>.02,(f-(1-a[...,None])*bg)/np.maximum(a[...,None],.02),f).clip(0,255)
    s4=cv2.resize(llena,(w//4,h//4),interpolation=cv2.INTER_NEAREST)
    ab=cv2.morphologyEx(s4,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,45)))
    _,L4,s,_=cv2.connectedComponentsWithStats(ab);ab=(L4==1+np.argmax(s[1:,4])).astype(np.float32)
    ab=cv2.GaussianBlur(cv2.resize(ab,(w,h)),(0,0),4)
    cub=np.clip((ab-.12)/.1,0,1)
    # contorno liso: sin los bultos donde nacen brazos y piernas
    b1=cub*a>.5;ys=np.arange(int(y0+(x1-x0)/2),int(y1-(x1-x0)/2));iz=np.median([np.argmax(b1[y]) for y in ys]);de=np.median([w-1-np.argmax(b1[y][::-1]) for y in ys])
    XX,YY=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
    cub=cub*np.clip((XX-iz+1)/2,0,1)*np.clip((de-XX+1)/2,0,1)
    lb,ls,ss,_=cv2.connectedComponentsWithStats(((a>.5)&(YY>r['pierna_y']*K+12)).astype(np.uint8))
    xs=np.arange(int(x0+90),int(x1-90));bo=np.array([h-1-np.argmax(b1[:,x][::-1]) for x in xs],float)
    um=(xs-(x0+x1)/2)/300;ok=np.ones(len(xs),bool)
    for _ in range(4):
        co=np.polyfit(um[ok],bo[ok],4);d=bo-np.polyval(co,um);ok=d<2.5
    lim_y=np.full(w,1e5,np.float32);lim_y[xs]=np.polyval(co,um)
    cub=cub*np.clip((lim_y[None,:]-YY+1)/2,0,1)
    body=a*cub; resto=a*(1-cub)
    rm=cv2.morphologyEx((resto>.4).astype(np.uint8),cv2.MORPH_OPEN,np.ones((13,13)));_,L5,s5,_=cv2.connectedComponentsWithStats(rm);bu=np.zeros_like(rm)
    for q in range(1,len(s5)):
        if s5[q,4]>5000: bu[L5==q]=1
    resto=resto*cv2.dilate(bu,np.ones((17,17)))
    yy,xx=np.mgrid[:h,:w];cx=(x0+x1)/2;py=r['pierna_y']*K
    bajo=(yy>py)&(xx>x0+20)&(xx<x1-20)
    P={'cuerpo':body,'brazo_i':np.where(~bajo&(xx<cx),resto,0),'brazo_d':np.where(~bajo&(xx>cx),resto,0),
       'pierna_i':np.where(bajo&(xx<cx),resto,0),'pierna_d':np.where(bajo&(xx>cx),resto,0)}
    c2=col.astype(np.uint8).copy();piez={}
    # cejas
    mk=np.zeros((h,w),np.uint8)
    for i,(x,y,rx,ry) in enumerate(r['cejas']):
        e=np.zeros((h,w),np.uint8);cv2.ellipse(e,(int(x*K),int(y*K)),(int(rx*K),int(ry*K)),0,0,360,255,-1);mk|=cv2.dilate(e,np.ones((17,17)))
        P[f'ceja_{"id"[i]}']=cv2.GaussianBlur(e,(25,25),0)/255.
    lim=cv2.inpaint(c2,mk,9,cv2.INPAINT_TELEA)
    # iris
    ml=np.zeros((h,w),np.uint8)
    for i,(x,y) in enumerate(r['iris']):
        e=np.zeros((h,w),np.uint8);cv2.ellipse(e,(int(x*K),int(y*K)),(int((r['ri']-1)*K),int((r['ri']+3)*K)),0,0,360,255,-1);
        ml|=cv2.dilate(e,np.ones((9,9)));P[f'iris_{"id"[i]}']=cv2.GaussianBlur(e,(5,5),0)/255.
    lim=cv2.inpaint(lim,ml,5,cv2.INPAINT_TELEA)
    # articulaciones: prolongar por detras del cuerpo
    col=col.astype(np.float32).copy()
    for lado,(hx,hy) in zip('id',r['hombro']):
        k=f'brazo_{lado}';al=P[k].astype(np.float32).copy();s=1 if lado=='i' else -1
        ys_,xs_=np.where(al>.9);bx=xs_.max() if lado=='i' else xs_.min();q=ys_[np.abs(xs_-bx)<10];cy=q[q<ys_.min()+110 if lado=='i' or n=='capi' else q<ys_.min()+60] if n=='capi' or lado=='d' else q
        cy=float(np.mean(cy)) if len(cy) else hy*K;
        c=col[int(cy)-6:int(cy)+6,bx-14:bx-4].reshape(-1,3).mean(0) if lado=='i' else col[int(cy)-6:int(cy)+6,bx+4:bx+14].reshape(-1,3).mean(0)
        g=np.zeros((h,w),np.uint8);cv2.line(g,(int(bx-6*s),int(cy)),(int(bx+34*s),int(cy+(10 if n=='capi' else 6))),255,34,cv2.LINE_AA);g=g/255.
        g=g*(1-al);col=col*(1-g[...,None])+c*g[...,None];P[k]=np.maximum(al,g);r['hombro']=list(r['hombro']);r['hombro'][0 if lado=='i' else 1]=((bx+14*s)/K,cy/K)
    for lado in 'id':
        k=f'pierna_{lado}';al=P[k].astype(np.float32);ys_,xs_=np.where(al>.9);ty=ys_.min()+14;q=xs_[ys_==ty];c=col[ty,q.min()+4:q.max()-4].mean(0)
        g=np.zeros((h,w),np.float32);g[ty-90:ty,q.min():q.max()+1]=1;g=cv2.GaussianBlur(g,(3,3),0);g=np.where(YY<ty,g,0)
        col[ty-92:ty,q.min()-1:q.max()+2]=col[ty,q.min()-1:q.max()+2];P[k]=np.maximum(al,g)
    meta={'w':w,'h':h,'K':K,**r,'suelo':float(np.where(P['pierna_i']>.5)[0].max())}
    for k,al in P.items():
        base=lim if k=='cuerpo' else col.astype(np.uint8)
        o=np.dstack([base,(al*255).astype(np.uint8)]);cv2.imwrite(S+f'pz_{n}_{k}.png',o)
    json.dump(meta,open(S+f'pz_{n}.json','w'))
    # hoja
    tira=[]
    for k in P:
        o=cv2.imread(S+f'pz_{n}_{k}.png',-1).astype(np.float32);al=o[...,3:]/255;g=np.full_like(o[...,:3],(60,170,60))
        tira.append(cv2.resize((o[...,:3]*al+g*(1-al)).astype(np.uint8),(300,452)))
    while len(tira)<10: tira.append(np.zeros_like(tira[0]))
    cv2.imwrite(S+f'pz_{n}_hoja.png',np.vstack([np.hstack(tira[:5]),np.hstack(tira[5:10])]))
