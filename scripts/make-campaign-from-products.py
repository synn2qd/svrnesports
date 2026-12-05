"""Builds the DROP 001 campaign images from the supplied garment photography (no invented clothing).
Run: python3 scripts/make-campaign-from-products.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D='public/apparel/thermals/'; O='public/apparel/campaigns/'
def load(n): return Image.open(D+n+'.webp').convert('RGBA')
def garment(n,h):
    im=load(n); im=im.crop(im.getbbox()); s=h/im.height
    return im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
def shadow(g,blur=40,op=110):
    a=g.split()[3].point(lambda v:op if v>10 else 0); sh=Image.new('RGBA',g.size,(0,0,0,0)); sh.putalpha(a)
    pad=blur*3; c=Image.new('RGBA',(g.width+pad*2,g.height+pad*2),(0,0,0,0)); c.paste(sh,(pad,pad)); return c.filter(ImageFilter.GaussianBlur(blur)),pad
def build(W,H,cut,black_box,white_box,path):
    img=Image.new('RGB',(W,H),(10,10,10)); d=ImageDraw.Draw(img)
    d.polygon(cut,fill=(236,236,234))
    rng=np.random.default_rng(1); g=np.asarray(img).astype(np.float32)+rng.normal(0,2.2,(H,W,1))
    img=Image.fromarray(np.clip(g,0,255).astype(np.uint8)).convert('RGBA')
    for name,(cx,cy,h),bg in [('thermal-black-back',black_box,'light'),('thermal-white-back',white_box,'dark')]:
        gm=garment(name,h); x=round(cx-gm.width/2); y=round(cy-gm.height/2)
        if bg=='light':
            sh,pad=shadow(gm); img.alpha_composite(sh,(x-pad+18,y-pad+30))
        img.alpha_composite(gm,(x,y))
    img.convert('RGB').save(path,quality=88,optimize=True); print(path)
build(2400,1200,[(0,0),(1420,0),(820,1200),(0,1200)],(640,640,1040),(1780,620,760),O+'drop-001-campaign.jpg')
build(1200,1500,[(0,0),(1200,0),(1200,520),(0,1120)],(600,450,760),(600,1150,560),O+'drop-001-campaign-portrait.jpg')
