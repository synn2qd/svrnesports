"""Generates SOVEREIGN brand files from the official emblem/wordmark geometry.
Run: python3 scripts/generate-brand-assets.py  (needs numpy, pillow, cairosvg, scipy)
Outputs SVG logos, favicons, the social share image and the temporary campaign artwork."""
import json, io, math, os, numpy as np, cairosvg
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
g=json.load(open(os.path.join(ROOT,'scripts/brand-geometry.json')))
EM,WM,WW=g['em'],g['wm'],g['ww']
B=os.path.join(ROOT,'public/brand'); C=os.path.join(ROOT,'public/campaign'); A=os.path.join(ROOT,'src/app')
os.makedirs(B,exist_ok=True); os.makedirs(C,exist_ok=True)
def svg(vb,body,fill): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><path fill="{fill}" fill-rule="evenodd" {body}/></svg>\n'
for name,fill in [('black','#000000'),('white','#FFFFFF')]:
    open(f'{B}/sovereign-emblem-{name}.svg','w').write(svg('0 0 276 162',f'd="{EM}"',fill))
    open(f'{B}/sovereign-wordmark-{name}.svg','w').write(svg(f'0 0 {WW} 100',f'd="{WM}"',fill))
    ex=(WW-276)/2
    open(f'{B}/sovereign-lockup-{name}.svg','w').write(
      f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WW} 326"><g fill="{fill}" fill-rule="evenodd"><path transform="translate({ex} 0)" d="{EM}"/><path transform="translate(0 226)" d="{WM}"/></g></svg>\n')
def raster(w,h,body):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><path id="e" fill-rule="evenodd" d="{EM}"/><path id="w" fill-rule="evenodd" d="{WM}"/></defs>{body}</svg>'
    return np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode()))).convert('RGBA'))[:,:,3].astype(np.float32)/255
def save(arr,path,q=None):
    im=Image.fromarray(np.clip(arr,0,255).astype(np.uint8)).convert('RGB')
    im.save(path,quality=q,optimize=True) if q else im.save(path,optimize=True)
def emblem_square(n,ratio=0.62):
    w=n*ratio; s=w/276; h=162*s
    m=raster(n,n,f'<use href="#e" transform="translate({(n-w)/2} {(n-h)/2}) scale({s})"/>')
    return m*255
# favicons (black square, white emblem)
save(emblem_square(512),f'{A}/icon.png'); save(emblem_square(180),f'{A}/apple-icon.png')
ico=Image.fromarray(emblem_square(256).astype(np.uint8)).convert('RGB'); ico.save(f'{A}/favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64)])
rng=np.random.default_rng(2027)
def grain(a,amp=2.4):
    return a+rng.normal(0,amp,a.shape)*(0.6+1.6*(a/255)*(1-a/255))
def halftone(xx,yy,t,pitch):
    a=math.radians(45); u=(xx*math.cos(a)+yy*math.sin(a))/pitch; v=(-xx*math.sin(a)+yy*math.cos(a))/pitch
    d=np.sqrt((u-np.round(u))**2+(v-np.round(v))**2); r=0.57*np.sqrt(np.clip(t,0,1))
    return np.clip((r-d)*pitch/2.4+0.5,0,1)*np.clip(t*12,0,1)
def keyvisual(W,H,k,ex,ey,bar,path,halo=(0,0,1.0)):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    img=np.full((H,W),8.0)+ (1-np.clip(np.sqrt(((xx-W*0.7)/W)**2+((yy-H*0.45)/H)**2)*1.6,0,1))*14
    hx,hy,hk=halo
    e2=raster(W,H,f'<use href="#e" transform="translate({hx} {hy}) scale({hk})"/>')
    t=np.clip(0.55-(xx-hx)/(276*hk*1.4),0.05,0.55)
    img=img*(1-e2*halftone(xx,yy,t,W/220))+48*e2*halftone(xx,yy,t,W/220)
    em=raster(W,H,f'<use href="#e" transform="translate({ex} {ey}) scale({k})"/>')
    img=img*(1-em)+244*em
    b=raster(W,H,f'<polygon points="{bar}"/>')
    img=img*(1-b)+np.abs(img-150)*b
    save(grain(img),path,q=86)
# keyvisual(2400,1350,7.2,1180,250,"0,1350 0,1150 2400,-50 2400,150",f'{C}/drop-001-key-visual.jpg',(380,620,4.2))
# keyvisual(1200,1600,5.0,300,640,"0,1600 0,1480 1200,880 1200,1000",f'{C}/drop-001-key-visual-portrait.jpg',(-200,180,3.6))
# keyvisual(1600,1000,6.5,-420,120,"0,1000 0,900 1600,100 1600,200",f'{C}/brand-study-crown.jpg',(900,420,3.0))
# social share image 1200x630
W,H=1200,630
img=np.full((H,W),8.0)
em=raster(W,H,f'<use href="#e" transform="translate({(W-330)/2} 150) scale({330/276})"/>'); img=img*(1-em)+255*em
wm=raster(W,H,f'<use href="#w" transform="translate({(W-520)/2} 382) scale({520/WW})"/>'); img=img*(1-wm)+255*wm
im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)); d=ImageDraw.Draw(im)
f=ImageFont.truetype(os.path.join(ROOT,'scripts/Anton-Regular.ttf'),30)
txt='BUILT TO REIGN.'; tw=d.textlength(txt,font=f)+5*len(txt)
x=(W-tw)/2
for ch in txt: d.text((x,478),ch,font=f,fill=181); x+=d.textlength(ch,font=f)+5
save(grain(np.asarray(im).astype(np.float32),1.6),os.path.join(ROOT,'public/og.png'))
print('brand assets written')
