"""Split the rulebook PDF into heading blocks and paragraphs with page coordinates.
Usage: python3 tools/rulebook/blocks.py [path/to/rulebook.pdf]
Writes build/blocks.json (git-ignored). Needs: pip install pdfplumber"""
import pdfplumber, json, re, sys, os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PDF=sys.argv[1] if len(sys.argv)>1 else os.environ.get("RULEBOOK_PDF", os.path.join(ROOT,"rulebook","rulebook.pdf"))
os.makedirs(os.path.join(ROOT,"build"),exist_ok=True)
pdf=pdfplumber.open(PDF)
lines=[]  # reading-order lines
for pi,pg in enumerate(pdf.pages):
    W,H=pg.width,pg.height
    words=pg.extract_words(extra_attrs=["size","fontname"],keep_blank_chars=False,use_text_flow=True)
    # skip page furniture: page numbers at bottom, very top
    rows={}
    keep=[]
    for w in words:
        if w["top"]<40 or w["bottom"]>H-30: continue
        if w["text"].isdigit() and w["size"]>=11 and w["top"]>H-100: continue
        w["col"]=0 if (w["x0"]+w["x1"])/2 < W/2 else 1
        keep.append(w)
    for col in (0,1):
        cw=sorted([w for w in keep if w["col"]==col],key=lambda w:w["top"])
        cur=None
        for w in cw:
            if cur is None or w["top"]-cur[0]>3.5:
                cur=[w["top"],[]];rows[(col,len(rows))]=cur[1]
            cur[1].append(w)
    for (col,_),ws in sorted(rows.items(),key=lambda kv:(kv[0][0],min(w["top"] for w in kv[1]))):
        ws.sort(key=lambda w:w["x0"])
        size=max(w["size"] for w in ws); font=ws[0]["fontname"]
        txt=" ".join(w["text"] for w in ws)
        if re.fullmatch(r"[\d\s]+",txt): continue
        head = size>=11.5 or "Gazette" in font or txt.startswith("Example")
        lines.append(dict(p=pi+1,col=col,x0=min(w["x0"] for w in ws),x1=max(w["x1"] for w in ws),top=min(w["top"] for w in ws),bot=max(w["bottom"] for w in ws),txt=txt,head=head,size=size,W=W,H=H))
# merge consecutive heading lines into one heading
blocks=[];cur=None
for i,l in enumerate(lines):
    if l["head"] and not (cur and cur["lines"] and all(x["head"] for x in cur["lines"]) and cur["lines"][-1]["p"]==l["p"] and l["top"]-cur["lines"][-1]["bot"]<14):
        cur=dict(head=l["txt"],lines=[l]);blocks.append(cur)
    else:
        if cur is None: cur=dict(head="",lines=[]);blocks.append(cur)
        if l["head"]: cur["head"]+=" "+l["txt"]
        cur["lines"].append(l)
imgs={}
for pi,pg in enumerate(pdf.pages):
    W,H=pg.width,pg.height
    # component pictures only: decorative art (wider than a column or very tall) would swallow the next rules
    imgs[pi+1]=[(im["x0"],im["top"],im["x1"],im["bottom"]) for im in pg.images if im["x1"]-im["x0"]<230 and im["bottom"]-im["top"]<160]
out=[]
for bi,b in enumerate(blocks):
    segs={}
    for l in b["lines"]:
        k=(l["p"],l["col"])
        s=segs.setdefault(k,[l["x0"],l["top"],l["x1"],l["bot"]])
        s[0]=min(s[0],l["x0"]);s[1]=min(s[1],l["top"]);s[2]=max(s[2],l["x1"]);s[3]=max(s[3],l["bot"])
    for (p,col),s in segs.items():
        W=b["lines"][0]["W"]; tt,tb=s[1],s[3]
        for (x0,t,x1,bo) in imgs[p]:
            cx=(x0+x1)/2
            if (cx<W/2)==(col==0) and t>=tt-5 and t<=tb+8 and (bo-t)<300:
                s[0]=min(s[0],x0);s[2]=max(s[2],x1);s[3]=max(s[3],bo)
    text=" ".join(l["txt"] for l in b["lines"])
    paras=[];pc=None;prev=None
    for l in b["lines"]:
        brk = pc is None or l["head"] or l["txt"].startswith("♦") or prev["p"]!=l["p"] or prev["col"]!=l["col"] or (l["top"]-prev["bot"])>5.5 or (prev["head"] and not l["head"])
        if brk:
            pc=dict(p=l["p"],r=[l["x0"],l["top"],l["x1"],l["bot"]],t=l["txt"]);paras.append(pc)
        else:
            r=pc["r"];r[0]=min(r[0],l["x0"]);r[2]=max(r[2],l["x1"]);r[3]=max(r[3],l["bot"]);pc["t"]+=" "+l["txt"]
        prev=l
    out.append(dict(i=bi,head=b["head"].strip(),text=text,paras=[dict(p=q["p"],r=[round(v,1) for v in q["r"]],t=q["t"]) for q in paras],segs=[[p,col]+[round(v,1) for v in s] for (p,col),s in segs.items()]))
# pdf.js shows the CropBox (the trimmed page), but pdfplumber measures from the MediaBox
# (the sheet with print margins), so shift every box into CropBox coordinates.
cx0,ct,cx1,cb=pdf.pages[0].cropbox
assert all(tuple(pg.cropbox)==tuple(pdf.pages[0].cropbox) for pg in pdf.pages), "pages have different CropBoxes"
ctop=pdf.pages[0].height-cb  # CropBox top, measured from the top of the MediaBox
def crop(r): return [round(r[0]-cx0,1),round(r[1]-ctop,1),round(r[2]-cx0,1),round(r[3]-ctop,1)]
for b in out:
    for q in b["paras"]: q["r"]=crop(q["r"])
    b["segs"]=[s[:2]+crop(s[2:]) for s in b["segs"]]
json.dump(dict(blocks=out,size=[cx1-cx0,cb-ct]),open(os.path.join(ROOT,"build","blocks.json"),"w"))
print(len(out),"blocks written to build/blocks.json")
