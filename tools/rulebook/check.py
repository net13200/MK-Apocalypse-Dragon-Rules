"""Draw highlight boxes for some references onto rulebook pages to eyeball them.
Usage: python3 tools/rulebook/check.py "psychic|Blocking it" "psychic-4" ...  -> build/check.png
Needs: poppler-utils (pdftoppm) and Pillow. Renders the CropBox, as the in-app viewer (pdf.js) does."""
import json,subprocess,os,sys
from PIL import Image,ImageDraw
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PDF=os.environ.get("RULEBOOK_PDF", os.path.join(ROOT,"rulebook","rulebook.pdf"))
txt=open(os.path.join(ROOT,"src","refs.js")).read()
refs=json.loads(txt[txt.index("{"):txt.rindex("}")+1])
keys=sys.argv[1:]
PG=os.path.join(ROOT,"build","pages"); os.makedirs(PG,exist_ok=True)
tiles=[]
for k in keys:
    r=refs[k]; pages=sorted(set(s[0] for s in r['s']))
    for p in pages[:2]:
        fn=os.path.join(PG,f'p{p}.png')
        if not os.path.exists(fn): subprocess.run(['pdftoppm','-cropbox','-f',str(p),'-l',str(p),'-r','80','-png','-singlefile',PDF,fn[:-4]])
        im=Image.open(fn).convert('RGB'); W,H=im.size; d=ImageDraw.Draw(im,'RGBA')
        for s in r['s']:
            if s[0]==p: d.rectangle([s[1]*W,s[2]*H,s[3]*W,s[4]*H],fill=(255,200,0,50),outline=(200,150,0,255))
        for s in r['f']:
            if s[0]==p: d.rectangle([s[1]*W,s[2]*H,s[3]*W,s[4]*H],outline=(220,0,0,255),width=3)
        d.text((10,10),k,fill=(0,0,255,255)); tiles.append(im)
cols=4; w,h=tiles[0].size
M=Image.new('RGB',(w*cols,h*((len(tiles)+cols-1)//cols)),'white')
for i,t in enumerate(tiles): M.paste(t,((i%cols)*w,(i//cols)*h))
M.save(os.path.join(ROOT,'build','check.png')); print(len(tiles),M.size)
