"""Builds a script-free, relative-path preview of ./out for viewing as a hosted page (not for production)."""
import os, re, shutil, glob, sys
SRC='out'; DST=sys.argv[1]
pages=['index.html','teams/index.html','creators/index.html','apparel/index.html','apparel/drop-001/index.html','apparel/drop-001/thermal-long-sleeve-black/index.html','apparel/drop-001/thermal-long-sleeve-white/index.html','news/index.html','about/index.html','partners/index.html','contact/index.html']
MENU='''<script>{
const b=document.querySelector('button[aria-controls="mobile-menu"]'),h=document.querySelector('header');
const links=[["HOME","index.html"],["TEAMS","teams/index.html"],["CREATORS","creators/index.html"],["APPAREL","apparel/index.html"],["NEWS","news/index.html"],["ABOUT","about/index.html"],["PARTNERS","partners/index.html"],["CONTACT","contact/index.html"],["SHOP NOW","https://sovereign2020.shop/"]];
let m=null;
function close(){if(m){m.remove();m=null;b.setAttribute('aria-expanded','false');document.body.style.overflow='';}}
b&&b.addEventListener('click',()=>{if(m)return close();m=document.createElement('div');m.id='mobile-menu';
m.style.cssText='position:fixed;left:0;right:0;bottom:0;top:4.5rem;z-index:40;background:#080808;overflow:auto;padding:2rem var(--sv-gutter)';
m.innerHTML=links.map(([t,u])=>'<a href="'+u+'" class="display" style="display:block;font-size:clamp(2.25rem,10vw,3.5rem);padding:1rem 0;border-bottom:1px solid #303030">'+t+'</a>').join('');
h.style.mixBlendMode='normal';document.body.appendChild(m);b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';h.style.background='#080808';});
const solid=()=>{if(window.scrollY>40||m){h.style.background='#080808';h.style.borderColor='#303030';h.style.mixBlendMode='normal'}else{h.style.background='';h.style.borderColor='';h.style.mixBlendMode=''}};
addEventListener('scroll',solid,{passive:true});solid();
document.querySelectorAll('[data-anim]').forEach(()=>{});
}</script>'''
for p in pages:
    html=open(os.path.join(SRC,p)).read()
    depth=p.count('/'); base='../'*depth or './'
    html=re.sub(r'<script\b[^>]*>.*?</script>','',html,flags=re.S)
    html=re.sub(r'<link[^>]+as="script"[^>]*/?>','',html)
    html=html.replace('<head>',f'<head><base href="{base}">',1)
    html=re.sub(r'<a href="#main"[^>]*>.*?</a>','',html,flags=re.S)
    # internal page links (with optional ?query / #hash) -> explicit index.html, relative to <base>
    html=re.sub(r'href="/((?:[a-z0-9\-]+/)*)(\?[^"#]*)?(#[^"]*)?"',lambda m:f'href="{m.group(1)}index.html{m.group(2) or ""}{m.group(3) or ""}"',html)
    # same-page anchors must name the page, because <base> points at the site root
    html=re.sub(r'href="#([^"]+)"',lambda m:f'href="{p}#{m.group(1)}"',html)
    # asset paths -> relative
    html=re.sub(r'(href|src|srcSet|srcset)="/(_next|apparel|brand|icon|apple-icon|favicon|og)',r'\1="\2',html)
    # remove motion's pre-animation inline states so content is visible without JS
    html=re.sub(r'style="(opacity:0;)?transform:translateY\([^)]*\)"','',html)
    html=html.replace('style="clip-path:polygon(0 0, 0 0, 0 100%, 0 100%)"','')
    html=html.replace('style="clip-path:polygon(100% 0, 100% 0, 100% 100%, 100% 100%)"','style="clip-path:polygon(var(--p1) 0, 100% 0, 100% 100%, var(--p2) 100%)"')
    html=html.replace('style="clip-path:polygon(100% 0,100% 0,100% 100%,100% 100%)"','style="clip-path:polygon(76% 0,100% 0,100% 100%,60% 100%)"')
    html=re.sub(r'style="opacity:0;transform:translateX\([^)]*\) translateY\([^)]*\)"','',html)
    # the hidden copy of the hero's in-view headline etc. are handled above; make everything visible
    html=html.replace('/_next/','assets/').replace('"_next/','"assets/')
    html=html.replace('</body>',MENU+'</body>')
    out=os.path.join(DST,p); os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w').write(html)
for css in glob.glob(SRC+'/_next/static/css/*.css'):
    s=open(css).read().replace('/_next/static/media/','../media/')
    o=os.path.join(DST,'assets/static/css',os.path.basename(css)); os.makedirs(os.path.dirname(o),exist_ok=True); open(o,'w').write(s)
shutil.copytree(SRC+'/_next/static/media',DST+'/assets/static/media')
shutil.copytree(SRC+'/apparel',DST+'/apparel',dirs_exist_ok=True,ignore=shutil.ignore_patterns('*.html','*.txt'))
os.makedirs(DST+'/brand'); [shutil.copy(f,DST+'/brand/') for f in glob.glob(SRC+'/brand/*.svg')]
for f in ['icon.png','apple-icon.png','favicon.ico']: shutil.copy(SRC+'/'+f,DST+'/'+f)
print('preview files:',sum(len(fs) for _,_,fs in os.walk(DST)))
