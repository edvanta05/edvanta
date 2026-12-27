# Grabado de una sola tinta: convierte una foto en líneas que engordan con la luz o con la sombra y siguen el relieve.
# python3 grabado.py foto.png salida.png ancho alto fx fy zoom '#tinta' luz|sombra paso   (ancho y alto en px de la pieza; fx y fy de 0 a 1; paso ≈ 4 a 5)
import sys,numpy as np
from PIL import Image,ImageFilter,ImageOps
f,o,w,h,fx,fy,z,tinta,modo,paso=sys.argv[1:]; w,h=int(w)*2,int(h)*2; fx,fy,z,paso=map(float,(fx,fy,z,paso)); paso*=2
i=Image.open(f).convert('L'); s=max(w/i.width,h/i.height)*z; i=i.resize((round(i.width*s),round(i.height*s)),Image.LANCZOS)
x=round((i.width-w)*fx); y=round((i.height-h)*fy); i=i.crop((x,y,x+w,y+h)); i=ImageOps.autocontrast(i,cutoff=1)
g=np.asarray(i.filter(ImageFilter.GaussianBlur(1.1)),float)/255; suave=np.asarray(i.filter(ImageFilter.GaussianBlur(26)),float)/255
v=g if modo=='luz' else 1-g
v=np.clip((v-.04)/.92,0,1)**(1.25 if modo=='luz' else 1.1)
Y,X=np.mgrid[0:h,0:w]; fase=(Y+X*.18+(suave-.5)*paso*9)/paso      # las líneas siguen el relieve
d=np.abs((fase%1)-.5)*2; grosor=v*.96
a=np.clip((grosor-d)*paso/2+.5,0,1); a[v<.03]=0
c=tuple(int(tinta[k:k+2],16) for k in (1,3,5)); im=np.zeros((h,w,4),np.uint8); im[...,:3]=c; im[...,3]=(a*255).astype(np.uint8)
Image.fromarray(im).quantize(32,method=Image.Quantize.FASTOCTREE).save(o,optimize=True)
