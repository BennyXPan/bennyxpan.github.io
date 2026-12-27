"""Build the responsive profile artwork and write the profile README to stdout.
The adjacent links share a single window. Keep whitespace inside each picture
so two 50% links fit the same line when GitHub renders the README.
"""
from pathlib import Path
from html import escape
import re
from xml.etree import ElementTree
site=Path(__file__).resolve().parents[1]
output=site/'assets/profile/auto'
output.mkdir(parents=True,exist_ok=True)
items=[
 ('yunfan','云帆 Work','办公助手','查询单据和审批进度','#eaf3ff'),
 ('shiyi','拾忆','个人知识库','找回原文，整理收藏','#f0edff'),
 ('playdraft','游稿','游戏创作','修改规则，试玩游戏','#fff2e2'),
 ('localize','商品图翻译','跨境电商','对照译文与成图规格','#e4f7f4'),
 ('draftline','定稿','需求评审','整理需求和验收清单','#eaf7ed'),
 ('kaigao','开稿','原型决策','对比两种预约方案','#ffebf2')]
style="""<style>
  text{font-family:Menlo,Consolas,"Liberation Mono","PingFang SC","Microsoft YaHei",monospace;fill:#35445a}
  .top{fill:#56677d;text-anchor:middle}
  .ok{fill:#167458;font-weight:700}
  .log{fill:#566579}
  .strong{font-weight:600;fill:#263751}
  .prompt{fill:#2d5dc7;font-weight:600}
  .label{font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif;fill:#17263e;font-weight:650}
  .boot{opacity:0}
  @media(prefers-reduced-motion:no-preference){
    .boot{animation:leave .17s 3.65s backwards}
    .item{animation:arrive .2s 3.79s backwards}
    .line{animation:arrive .14s backwards}
    @keyframes leave{from{opacity:1}to{opacity:0}}
    @keyframes arrive{from{opacity:0}to{opacity:1}}
  }
</style>"""
def text(x,y,body,size,css='log'):
 return f'<text x="{x}" y="{y}" font-size="{size}" class="{css}">{escape(body)}</text>'
def reveal(time,s):
 return f'<g class="line" style="animation-delay:{time}ms">{s}</g>'
def write(slug,w,h,content,description):
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img">\n<title>{description}</title>\n{style}\n{content}\n</svg>\n'
 ElementTree.fromstring(svg)
 (output/(slug+suffix+'.svg')).write_text(svg)
def group(boot,item):
 return '<g class="boot">'+boot+'</g>\n<g class="item">'+item+'</g>'
def header():
 dots=''.join(f'<circle cx="{(17 if small else 28)+i*(16 if small else 22)}" cy="{bar//2}" r="{5 if small else 7}" fill="{c}"/>' for i,c in enumerate(['#fa6a62','#f6ba46','#43c168']))
 frame=f'<path d="M1 {bar}V14Q1 1 14 1H{2*w-14}Q{2*w-1} 1 {2*w-1} 14V{bar}" fill="#f2f5f7" stroke="#d1dae5" stroke-width="2"/><path d="M1 {bar-1}H{2*w-1}" stroke="#d1dae5"/>'
 line=lambda label:text(w+(13 if small else 0),bar//2+(5 if small else 6),label,13 if small else 17,'top')
 return frame+dots+group(line('BennyPan@studio — zsh'+('' if small else ' — 100×30')),line('BennyPan — 选择项目' if small else 'BennyPan@studio  —  选择项目  /  06'))
def boot():
 # All rows fit inside a single half of the terminal, including at narrow breakpoints.
 upper=[[],[]]; middle=[[],[]]; lower=[[],[]]
 def log(row,y,ts,k,v):
  row[0].append(reveal(ts,text(x,y,'[',f)+text(x+(12 if small else 19),y,'OK',f,'ok')+text(x+(34 if small else 52),y,']',f)+text(x+(49 if small else 77),y,k,f)))
  row[1].append(reveal(ts,text(gap,y,v,f)))
 def prompt(row,y,ts,command):
  row[0].append(reveal(ts,text(x,y,'BennyPan@studio ~ %',15 if small else 22,'prompt')))
  start=6 if small else 307
  size=15 if small else 22
  for i,c in enumerate(command):
   if c!=' ':row[int(small)].append(reveal(ts+i*23+30,text(round(start+i*(9.2 if small else 13.4),1),y,c,size,'strong')))
 upper[0].append(reveal(-200,text(x,32 if small else 38,'BennyPan OS v1.0.0' if small else 'BennyPan OS v1.0.0 — Clear Light',15 if small else 21,'strong')))
 if small:upper[1].append(reveal(-200,text(5,32,'— Clear Light',15,'strong')))
 for i,(key,value) in enumerate([('挂载 /research','用户研究'),('挂载 /design','交互设计'),('挂载 /prototype','原型验证'),('载入产品','云帆、拾忆、游稿' if small else '云帆 · 拾忆 · 游稿')]):
  log(upper,(62 if small else 72)+i*(28 if small else 30),125+160*i,key,value)
 for i,(key,value) in enumerate([('载入工具','开稿、定稿、商品图翻译' if small else '开稿 · 定稿 · 商品图翻译'),('载入公众号','Ask Benny')]):
  log(middle,(24 if small else 24)+i*(28 if small else 30),765+160*i,key,value)
 middle[0].append(reveal(1110,text(x,86 if small else 94,'login: BennyPan',16 if small else 20,'prompt')))
 prompt(middle,118 if small else 129,1340,'whoami')
 if small:
  middle[0].append(reveal(1650,text(x,151,'潘新宙 · BennyPan',17,'strong')))
  middle[1].append(reveal(1650,text(6,151,'AI 产品经理',17,'strong')))
 else:middle[0].append(reveal(1650,text(x,165,'潘新宙 · AI Product Manager',24,'strong')))
 prompt(lower,35 if small else 39,1970,'echo $FOCUS')
 if small:
  lower[0].append(reveal(2330,text(x,69,'AI 智能体 × 创作工具',16)))
  lower[1].append(reveal(2330,text(4,69,'× 人机交互',16)))
 else:lower[0].append(reveal(2330,text(x,75,'AI 智能体 × 创作工具 × 人机交互',22)))
 prompt(lower,112 if small else 125,2680,'ls ~/projects')
 return ['\n'.join(lines) for row in (upper,middle,lower) for lines in row]
def tile(i,entry):
 slug,name,kind,description,tint=entry
 left=not i%2
 tx=0 if left else -w
 ty=-(i//2)*h
 border=f'<g transform="translate({tx} {ty})"><path d="M1 0V{3*h-14}Q1 {3*h-1} 14 {3*h-1}H{2*w-14}Q{2*w-1} {3*h-1} {2*w-1} {3*h-14}V0" fill="#fafbfc" stroke="#d1dae5" stroke-width="2"/></g>'
 icon=(site/f'assets/folders/{slug}.svg').read_text().strip()
 side=56 if small else 84
 ix=(18 if left else 15) if small else (37 if left else 22)
 iy=17 if small else 47
 icon=icon.replace('width="40" height="40"',f'x="{ix}" y="{iy}" width="{side}" height="{side}"')
 dx=(11 if left else 6) if small else (21 if left else 9)
 dy=(10 if i<2 else 6) if small else (17 if i<2 else 9)
 tw=w-(17 if small else 30)
 th=h-(16 if small else 26)
 top=f'<rect x="{dx}" y="{dy}" width="{tw}" height="{th}" rx="13" fill="#ffffff" stroke="#d6dfeb" stroke-width="1.4"/>'
 px=dx+(14 if small else 118)
 base=100 if small else 82
 arrow=f'<path d="M0 14 14 0M2 0H14V12" fill="none" stroke="#49699d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate({dx+tw-34} {dy+21})"/>'
 top+=f'<rect x="{dx+1}" y="{dy+1}" width="{tw-2}" height="{th-2}" rx="12" fill="{tint}" opacity=".35"/>'
 top+=icon+text(px,base,name,18 if small else 26,'label')+text(px,base+(29 if small else 37),kind if small else description,15 if small else 20)+arrow
 return border+group(scenes[i],top)
for small in (False,True):
 suffix='-sm' if small else ''
 w,h,bar,x,gap,f=(192,162,38,14,13,15) if small else (480,176,48,40,6,20)
 # Avoid slicing a glyph at the seam between consecutive rows.
 scenes=boot()
 write('title',2*w,bar,header(),'潘新宙 BennyPan · AI 产品经理 · 六个项目')
 for idx,entry in enumerate(items):
  write(entry[0],w,h,tile(idx,entry),entry[1]+' · '+entry[2])
url='https://bennyxpan.github.io/'
base=url+'assets/profile/auto/'
def picture(file,alt,width):
 return f'<picture>\n  <source media="(max-width: 800px)" srcset="{base}{file}-sm.svg">\n  <img align="absmiddle" width="{width}%" src="{base}{file}.svg" alt="{alt}">\n</picture>'
content=picture('title','潘新宙 BennyPan · AI 产品经理 · 项目选择',100)
for slug,name,kind,desc,_ in items:
 content+=f'<a href="{url}work/{slug}/">'+picture(slug,name+' · '+kind,50)+'</a>'
print("# Hi, I'm BennyPan 👋\n\n<p>"+content+"</p>")
