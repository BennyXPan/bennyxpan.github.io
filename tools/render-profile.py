"""Render responsive, independently linked rows and print the matching README.
Keep adjacent pictures together so GitHub inserts no gaps between them.
"""
from pathlib import Path
from html import escape
from xml.etree import ElementTree

output = Path(__file__).resolve().parents[1] / 'assets/profile/lines'
output.mkdir(parents=True, exist_ok=True)
items = [
    ('yunfan', '云帆 Work', '办公助手', '查看报销进度和审批记录'),
    ('shiyi', '拾忆', '个人知识库', '检索笔记，回到原文'),
    ('playdraft', '游稿', '游戏创作', '修改游戏规则，直接试玩'),
    ('localize', '商品图翻译', '跨境电商', '核对译文与商品规格'),
    ('draftline', '定稿', '需求评审', '整理需求文档和验收清单'),
    ('kaigao', '开稿', '原型决策', '比较两种预约流程'),
]
style = """<style>
  text{font-family:Menlo,Consolas,"Liberation Mono","PingFang SC","Microsoft YaHei",monospace;fill:#35445a}
  .top{fill:#56677d;text-anchor:middle}
  .ok{fill:#167458;font-weight:700}
  .log{fill:#526176}
  .index{fill:#64748b}
  .strong{font-weight:600;fill:#263751}
  .prompt,.name{fill:#2557b8;font-weight:600}
  .name{font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
  .boot{opacity:0}
  @media(prefers-reduced-motion:no-preference){
    .boot{animation:leave .17s 3.65s backwards}
    .item{animation:arrive .2s 3.79s backwards}
    .line{animation:arrive .14s backwards}
    @keyframes leave{from{opacity:1}to{opacity:0}}
    @keyframes arrive{from{opacity:0}to{opacity:1}}
  }
</style>"""


def text(x, y, body, size, css='log'):
    return f'<text x="{x}" y="{y}" font-size="{size}" class="{css}">{escape(body)}</text>'


def reveal(time, body):
    return f'<g class="line" style="animation-delay:{time}ms">{body}</g>'


def write(slug, height, content, description):
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{height}" viewBox="0 0 {w} {height}" role="img">
<title>{escape(description)}</title>
{style}
{content}
</svg>
"""
    ElementTree.fromstring(svg)
    (output / (slug + suffix + '.svg')).write_text(svg, encoding='utf-8')


def group(boot, item):
    return '<g class="boot">' + boot + '</g>\n<g class="item">' + item + '</g>'


def command(y, value, time=None):
    label = text(x, y, 'BennyPan@studio ~ %', size, 'prompt')
    start = 199 if small else 313
    if time is None:
        return label + text(start, y, value, size, 'strong')
    return reveal(time, label) + ''.join(
        reveal(time + i*23 + 30, text(round(start+i*(9.2 if small else 13.4), 1), y, c, size, 'strong'))
        for i, c in enumerate(value) if c != ' ')


def header():
    dots = ''.join(
        f'<circle cx="{(17 if small else 28)+i*(16 if small else 22)}" cy="{bar//2}" r="{5 if small else 7}" fill="{c}"/>'
        for i, c in enumerate(['#fa6a62', '#f6ba46', '#43c168']))
    frame = f"""<path d="M1 {head}V14Q1 1 14 1H{w-14}Q{w-1} 1 {w-1} 14V{head}" fill="#fafbfc" stroke="#d1dae5" stroke-width="2"/>
<path d="M2 {bar}V14Q2 2 14 2H{w-14}Q{w-2} 2 {w-2} 14V{bar}" fill="#f2f5f7"/>
<path d="M1 {bar}H{w-1}" stroke="#d1dae5"/>"""
    title = text(w//2 + (13 if small else 0), bar//2 + (5 if small else 6),
                 'BennyPan@studio — zsh' + ('' if small else ' — 100×30'), 13 if small else 17, 'top')
    version = text(x, head-17, 'BennyPan OS v1.0.0 — Clear Light', size, 'strong')
    return frame + dots + title + group(version, command(head-17, 'ls ~/projects'))


def logs():
    data = [('挂载 /research', '用户研究'), ('挂载 /design', '交互设计'),
            ('挂载 /prototype', '原型验证'), ('载入产品', '云帆、拾忆、游稿' if small else '云帆 · 拾忆 · 游稿'),
            ('载入工具', '开稿、定稿、商品图翻译' if small else '开稿 · 定稿 · 商品图翻译'), ('载入公众号', 'Ask Benny')]
    rows = [''] * 6
    for i, (key, value) in enumerate(data):
        y = 20 + i%2*33
        line = (text(x, y, '[', f) + text(x+(12 if small else 19), y, 'OK', f, 'ok')
                + text(x+(34 if small else 52), y, ']', f) + text(x+(49 if small else 77), y, key, f)
                + text(207 if small else 409, y, value, f))
        rows[i//2] += reveal(125+160*i, line)
    rows[3] = reveal(1110, text(x, 22, 'login: BennyPan', size, 'prompt')) + command(60, 'whoami', 1340)
    rows[4] = reveal(1650, text(x, 22, '潘新宙 · AI Product Manager', 18 if small else 25, 'strong'))
    rows[4] += command(63, 'echo $FOCUS', 1970)
    rows[5] = reveal(2330, text(x, 24, 'AI 智能体 × 创作工具 × 人机交互', 16 if small else 22))
    rows[5] += command(57, 'ls ~/projects', 2680)
    return rows


def row(i, entry):
    _, name, kind, description = entry
    if i == len(items)-1:
        side = f'V58Q1 71 14 71H{w-14}Q{w-1} 71 {w-1} 58V0'
    else:
        side = f'V74H{w-1}V0'
    border = f'<path d="M1 0{side}" fill="#fafbfc" stroke="#d1dae5" stroke-width="2"/>'
    line = f'<path d="M{x} 0.5H{w-x}" stroke="#dce3ec"/>'
    index = text(x, 42, f'{i+1:02}', 14 if small else 18, 'index')
    title = text(54 if small else 116, 43, name, 18 if small else 24, 'name')
    desc = text(200 if small else 409, 42, kind if small else description, 15 if small else 20)
    arrow = f'<path d="M0 14 14 0M2 0H14V12" fill="none" stroke="#657894" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate({w-x-17} 29)"/>'
    return border + group(scenes[i], line + index + title + desc + arrow)


for small in (False, True):
    suffix = '-sm' if small else ''
    w, head, bar, x, f, size = (384, 90, 38, 16, 14, 15) if small else (960, 112, 48, 40, 20, 22)
    scenes = logs()
    write('title', head, header(), '潘新宙 BennyPan · AI 产品经理 · 六个项目')
    for idx, entry in enumerate(items):
        write(entry[0], 72, row(idx, entry), entry[1] + ' · ' + entry[3])

url = 'https://bennyxpan.github.io/'
base = url + 'assets/profile/lines/'


def picture(file, alt):
    return f"""<picture>
  <source media="(max-width: 600px), (min-width: 768px) and (max-width: 980px)" srcset="{base}{file}-sm.svg">
  <img align="absmiddle" width="100%" src="{base}{file}.svg" alt="{alt}">
</picture>"""


content = picture('title', '潘新宙 BennyPan · AI 产品经理 · 项目列表')
for slug, name, kind, desc in items:
    content += f'<a href="{url}work/{slug}/">' + picture(slug, name + ' · ' + desc) + '</a>'
print("# Hi, I'm BennyPan 👋\n\n<p>" + content + "</p>")
