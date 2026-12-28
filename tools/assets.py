from pathlib import Path
import json, hashlib, re, textwrap, zipfile, gi
from html import escape
import xml.etree.ElementTree as ET
gi.require_version('GdkPixbuf','2.0')
from gi.repository import GdkPixbuf
root=Path('presentation_assets')
root.mkdir(exist_ok=True)
b=json.loads(Path('tools/capture.json').read_text())
ink='#142c47'
blue='#2159c8'
def num(x):
 if type(x)==str:return x
 if abs(x)<1e-10:return '0'
 return str(round(x,5)).removesuffix('.0')
def txt(x,y,text,size=18,color=ink,weight=400,anchor='start'):
 return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-weight="{weight}" font-size="{size}" fill="{color}">{escape(str(text))}</text>'
def picture(d,i,a):
 p=a['plot']
 content=p['svg'].split('>',1)[1].rsplit('</svg>',1)[0].replace('stroke-width:3','stroke-width:0.35')
 s='<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1280 720" font-family="DejaVu Sans, sans-serif"><rect width="1280" height="720" fill="white"/>'
 s+=txt(40,38,f'WELFARE ECONOMICS     /     {d["id"]}     /     STEP {i:02} OF {len(d["steps"]):02}',15,blue,700)
 s+=txt(40,84,d['title'],31,ink,700)
 s+=txt(1230,39,'§ 7-1   ·   p. '+str(d['page']) if d['page']>=201 else 'p. '+str(d['page']),16,ink,600,'end')
 s+=f'<g transform="translate(22 111) scale(1.13)">{content}</g>'
 s+='<rect x="888" y="119" width="352" height="489" rx="15" fill="#f1f5fb"/>'
 s+=txt(912,154,p['title'],min(17,512/max(1,len(p['title']))),blue,700)
 lines=textwrap.wrap(d['steps'][i-1][2] if i else d['objective'],32)
 for j,t in enumerate(lines):s+=txt(912,188+22*j,t,15)
 results=dict(a['results'])
 prefer={'net':['Output','Labor','Capital','MPL','MPK','Variable cost','MRTS'],'firm':['Output','Labor','Capital','Variable cost','MRTS','AC','AFC','MC'],'production':['I x','I y','II x','II y','I level','II level','I MRTS','II MRTS'],'exchange':['I x','I y','II x','II y','I level','II level','I MRS','II MRS']}
 for j,k in enumerate(prefer.get(d['lab'],list(results))[:8]):
  y=325+35*j
  s+=txt(912,y,k,16)+txt(1215,y,num(results[k]),17,ink,700,'end')
 for j,t in enumerate(p['legend']):
  x=52+(j%4)*210;y=629+(j//4)*29
  dash=t['dash'] or 'none'
  s+=f'<path d="M{x} {y-5}h26" stroke="{t["color"]}" stroke-width="4" stroke-dasharray="{dash}"/>'
  s+=txt(x+34,y,t['label'],min(14,290/len(t['label'])))
 s+=txt(900,651,' • '.join('7–'+k for k in d['eq'].split()) or 'Pareto criterion',16,blue,600)
 s+=txt(900,681,'Interactive Microeconomics Laboratory',15,'#48627c')
 return s+'</svg>'
out=[]
for d in b['demos']:
 for i,a in enumerate(d['list']):
  stem=d['id']+f'-step-{i:02}'
  f=root/(stem+'.svg')
  svg=picture(d,i,a)
  ET.fromstring(svg)
  assert 'NaN' not in svg and 'undefined' not in svg
  f.write_text(svg)
  im=GdkPixbuf.Pixbuf.new_from_file(str(f))
  assert (im.get_width(),im.get_height())==(1920,1080)
  im.savev(str(f.with_suffix('.png')),'png',[],[])
  out.append(dict(id=d['id'],step=i,title=d['title'],graph=a['plot']['gid'],equations=d['eq'],parameters=a['p'],results=a['results'],link='index.html#scenario='+d['id']+f'&step={i}',size=[1920,1080],files={q.name:hashlib.sha256(q.read_bytes()).hexdigest() for q in (f,f.with_suffix('.png'))}))
manifest=root/'manifest.json'
manifest.write_text(json.dumps(out,indent=2,ensure_ascii=False))
with zipfile.ZipFile('PRESENTATION_ASSETS.zip','w',zipfile.ZIP_DEFLATED) as z:
 z.write(manifest,manifest.name)
 for a in out:
  for name in a['files']:z.write(root/name,name)
print('Asset pairs',len(out))
