"""Build the profile's two scenes and print the corresponding GitHub README.

GitHub accepts native links around pictures. The adjacent pictures share a
coordinate system, so the shell can turn into a desktop with working links.
"""
import base64
from html import escape
from pathlib import Path
import re
import json
from xml.etree import ElementTree

site = Path(__file__).resolve().parents[1]
out = site / 'assets/profile/journal'
out.mkdir(parents=True, exist_ok=True)
portrait = base64.b64encode((site / 'os/bennypan.jpg').read_bytes()).decode('ascii')
icons = dict(re.findall(r"(\w+):'([Mm][^']+)'", (site / 'os/os.js').read_text()))
home = 'https://bennyxpan.github.io/'
blue, ink, sub, edge = '#2c60d6', '#192639', '#53657c', '#d4dfe9'
green = '#168362'
sheets = """<style>
  text{font-family:Menlo,Consolas,"Liberation Mono","PingFang SC","Microsoft YaHei",monospace}
  .sans{font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
  .boot{opacity:0}
  @media(prefers-reduced-motion:no-preference){
    .boot{animation:leave .18s 4.8s backwards}
    .desktop{animation:arrive .22s 4.96s backwards}
    .line{animation:arrive .14s backwards}
    @keyframes leave{from{opacity:1}to{opacity:0}}
    @keyframes arrive{from{opacity:0}to{opacity:1}}
  }
</style>"""


def text(x, y, value, size, color=sub, weight=400, cls='', anchor='start', width=0):
    fit = f' textLength="{width}" lengthAdjust="spacingAndGlyphs"' if width else ''
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-weight="{weight}" '
            f'class="{cls}" text-anchor="{anchor}"{fit}>{escape(value)}</text>')


def rect(x, y, w, h, radius, fill, stroke='none'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}"/>'


def dot(x, y, r, color):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}"/>'


def path(d, color=edge, sw=1, dash=''):
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" '
            f'stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="{dash or "none"}"/>')


def icon(key, x, y, size, color):
    return f'<g transform="translate({x} {y}) scale({size/24:.4f})">{path(icons[key], color, 1.8)}</g>'


def dots(x, y, r):
    return ''.join(dot(x+i*r*3.3, y, r, c) for i, c in enumerate(['#ff665f', '#fbb832', '#37bf59']))


def console():
    logs = ['加载作品集 portfolio.app', '挂载 /research （用户研究）', '挂载 /design （交互设计）',
            '挂载 /prototype （原型验证）', '载入产品　云帆 · 拾忆 · 游稿',
            '载入工具　定稿 · 开稿 · 商品图翻译', '连接公众号 Ask Benny', '启动 BennyPan OS']
    rows = []
    # Pick baselines away from the boundaries of the adjacent link targets.
    ys = ([68, 98, 128, 158, 188, 218, 248, 282, 313, 345, 377, 409, 453, 485, 517, 549, 595, 629, 676]
          if mobile else [73, 101, 128, 156, 184, 211, 239, 267, 295, 324, 355, 385, 426, 455, 483, 512, 548, 574, 611])
    x, size, char = (12, 16, 9.6) if mobile else (42, 18, 10.8)

    def add(i, delay, html):
        rows.append((ys[i]-size-2, ys[i]+6, f'<g class="line" style="animation-delay:{delay}ms">{html}</g>'))

    def cmd(i, delay, command):
        y = ys[i]
        part = text(x, y, 'BennyPan@studio ~ %', size, blue, 600, width=19*char)
        part += text(x+20*char, y, command, size, ink, width=len(command)*char)
        add(i, delay, part)

    rows.append((0, 43, rect(0, 0, w, 41, 0, '#f4f7f9') + path(f'M0 41H{w}') +
                 dots(16, 20, 5 if mobile else 6) + text(w/2+(22 if mobile else 0), 25,
                 'BennyPan@studio — zsh — 100×30', 13 if mobile else 15, anchor='middle')))
    add(0, 0, text(x, ys[0], 'BennyPan OS v2.0.0 — Clear Light', size, sub, 600))
    for i, label in enumerate(logs, 1):
        y = ys[i]
        line = text(x, y, '[', size) + text(x+(9 if mobile else 18), y, 'OK', size, green, 700)
        line += text(x+(30 if mobile else 48), y, ']', size)
        line += text(x+(54 if mobile else 77), y, label, size-1)
        add(i, 120+(i-1)*150, line)
    add(9, 1350, text(x, ys[9], 'login: BennyPan', size, blue, 600, width=15*char))
    cmd(10, 1560, 'whoami')
    add(11, 1770, text(x, ys[11], '潘新宙 · AI Product Manager', size, ink))
    cmd(12, 2020, 'cat about.md')
    for i, label in enumerate(['我从 UI 设计转向 AI 产品。', '现在，我用原型和团队一起验证想法。', '暨南大学 · 视觉传达设计']):
        add(13+i, 2240+190*i, text(x, ys[13+i], label, size))
    if mobile:
        cmd(16, 2870, 'echo $FOCUS')
    else:
        add(16, 2870, text(x, ys[16], 'BennyPan@studio ~ %', size, blue, 600, width=19*char) +
            text(x+20*char, ys[16], 'echo "AI 智能体 × 创作工具 × 人机交互"', size, ink))
    add(17, 3100, rect(x, ys[17]-size-3, 279 if mobile else 310, size+10, 4, '#fff3d9') +
        text(x+8, ys[17], 'AI 智能体 × 创作工具 × 人机交互', size, '#875600', 650))
    cmd(18, 3400, 'open BennyPan.os')
    rows.append((h-45, h, f'<g class="line" style="animation-delay:3600ms">' +
                 text(w/2, h-21, 'Opening BennyPan OS', 14, sub, 400, anchor='middle') +
                 icon('down', w/2+89, h-34, 16, blue) + '</g>'))
    return rows


def desktop():
    left = 60 if mobile else 150
    top, bar, bottom = (39, 79, 696) if mobile else (47, 88, 577)
    last = w-(7 if mobile else 13)
    mid = (left+last)/2
    rows = [
        (0, top, text(14, top-13, 'BennyPan OS', 18 if mobile else 22, ink, 500)
         + path(f'M{142 if mobile else 175} 10v{20 if mobile else 24}', '#2bb881', 2)
         + text(last, top-14, 'ABOUT', 13, anchor='end')),
        (top-1, bottom+7, rect(left+1, top+4, last-left-1, bottom-top, 13, '#e5ebf2')
         + rect(left+1, top, last-left-1, bottom-top, 12, '#fff', edge)
         + rect(left+2, top+1, last-left-3, bar-top-1, 11, '#f8fafc')
         + rect(left+2, bar-10, last-left-3, 10, 0, '#f8fafc')
         + path(f'M{left+1} {bar}H{last}')),
        (top, bar, dots(left+17 if mobile else left+22, (bar+top)/2, 4 if mobile else 5)
         + text(mid+9, (bar+top)/2+5, '~/portfolio/about', 13 if mobile else 15, sub, anchor='middle')
         + path(f'M{last-27} {(bar+top)/2}h13', sub, 1.5)),
    ]

    for i, (label, key) in enumerate([('ABOUT', 'user'), ('PRODUCT', 'folder'), ('TOOL', 'tools'),
                                      ('ARTICLES', 'pen'), ('CONTACT', 'mail')]):
        y = (bounds[i+1] + bounds[i+2]) / 2
        color = blue if i == 0 else sub
        x = 31 if mobile else 44
        button = ''
        if not i:
            button += rect(x-20, y-20, 40, 40, 11, '#e4eeff', '#c4d8fa')
        button += icon(key, x-12, y-12, 24, color)
        if not mobile:
            button += text(74, y+5, label, 14, color, 550 if not i else 400)
        rows.append((y-22, y+22, button))

    start, end = (80, 374) if mobile else (210, 926)
    size = 52 if mobile else 80
    cy = 161 if mobile else 180
    tx = start + size + (12 if mobile else 24)
    rows.append((cy-size/2, cy+size/2,
                 f'<defs><clipPath id="avatar">{dot(start+size/2, cy, size/2, ink)}</clipPath></defs>'
                 f'<image x="{start}" y="{cy-size/2}" width="{size}" height="{size}" '
                 f'clip-path="url(#avatar)" href="data:image/jpeg;base64,{portrait}"/>'
                 + text(tx, cy-2, '潘新宙', 25 if mobile else 36, ink, 680, 'sans')
                 + ('' if mobile else text(tx+122, cy-3, 'BennyPan', 24, ink, 500, 'sans'))
                 + text(tx, cy+(22 if mobile else 29), 'AI 产品经理' if mobile else 'AI Product Manager',
                        17 if mobile else 19, sub)))
    rows.append((cy-19, cy+18, text(end-27, cy+7, '全部项目', 16 if mobile else 19, blue, 550, 'sans', 'end')
                 + icon('right', end-19, cy-9, 21, blue)))

    y = 296 if mobile else 286
    rows.append((y-28, y+8, text(start, y, 'Ask Benny', 21 if mobile else 24, ink, 650, 'sans')
                 + text(start+(118 if mobile else 144), y, '公众号精选', 15 if mobile else 17, sub, cls='sans')
                 + text(end-22, y, '全部文章', 15 if mobile else 17, blue, 500, 'sans', 'end')
                 + icon('external', end-17, y-15, 18, blue)))

    for i, post in enumerate(posts):
        y1, y2 = bounds[3+i:5+i]
        y = (y1+y2)/2
        label = text(start, y-17 if mobile else y+6, post['kind'], 16 if mobile else 17, sub, cls='sans')
        title = post['title'].replace('给AI', '给 AI ')
        if mobile:
            # Break at a natural clause on narrow displays.
            parts = {'rag': ['给 AI 一堆资料，', '为什么它还是答错？'],
                     'attention': ['AI 怎么知道“苹果”', '是手机还是水果'],
                     'voice': [title]}[post['id']]
            label = text(start, y-(28 if len(parts)>1 else 13), post['kind'], 16, sub, cls='sans')
            lines = ''.join(text(start, y+(4 if len(parts)>1 else 22)+j*28,
                                 line, 20, ink, 550, 'sans') for j, line in enumerate(parts))
        else:
            lines = text(start+154, y+8, title, 22, ink, 550, 'sans')
        rows.append((y1, y2, path(f'M{start} {y1+1}H{end}', edge)
                     + label + lines + icon('right', end-20, y-10, 22, sub)))

    y = h-31 if mobile else h-36
    bottom_bar = (rect(9, y-23, w-18, 45, 9, '#f8fafc', edge) +
                  text(24, y+5, 'bp@studio', 14 if mobile else 16, green, 500) +
                  text(107 if mobile else 122, y+5, '~ % open portfolio', 14 if mobile else 16, ink))
    if not mobile:
        bottom_bar += text(w-33, y+5, 'SYSTEM READY', 14, green, 500, anchor='end')
    bottom_bar += dot(w-(32 if mobile else 155), y, 5, '#34bc86')
    rows.append((y-25, y+25, bottom_bar))
    return rows


# Each row totals 100%. Keep each article a separate, accessible native link.
source = (site / 'os/articles/articles.js').read_text(encoding='utf-8')
posts = json.loads(source.split('=', 1)[1].strip().rstrip(';'))
assert len(posts) == 3


def article(i):
    post = posts[i]
    return (post['id'], 85, 'os/#notes/'+post['id'], post['title'])


grid = [
    [('title', 100, 'os/#about', 'BennyPan OS · 个人桌面')],
    [('about', 15, 'os/#about', '个人介绍'), ('name', 55, 'os/#about', '潘新宙 BennyPan · AI 产品经理'),
     ('projects', 30, 'os/#projects', '全部项目')],
    [('product', 15, 'os/#product', '产品 · 云帆、拾忆、游稿'), ('wechat', 85, 'wx/', 'Ask Benny · 公众号全部文章')],
    [('tool', 15, 'os/#tool', '工具 · 商品图翻译、定稿、开稿'), article(0)],
    [('notes', 15, 'os/#notes', '公众号精选'), article(1)],
    [('contact', 15, 'os/#contact', '联系方式'), article(2)],
    [('shell', 100, 'os/#about', 'BennyPan OS · 交互版桌面')],
]



def slice_art(name, label, x, top, right, bottom):
    def layer(rows):
        return ''.join(markup for low, high, markup in rows
                       if low < bottom and high > top and ('<image ' not in markup or name == 'name'))

    sw, sh = right-x, bottom-top
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="{sw}" height="{sh}" viewBox="{x} {top} {sw} {sh}" role="img">
<title>{escape(label)}</title>
{sheets}
{rect(0, 0, w, h, 0, '#f0f4f7')}
<g class="boot">{rect(0, 0, w, h, 0, '#fbfcfd')}{layer(first)}</g>
<g class="desktop">{layer(second)}</g>
</svg>
"""
    ElementTree.fromstring(svg)
    (out / (name + ('-sm' if mobile else '') + '.svg')).write_text(svg, encoding='utf-8')


for mobile in (False, True):
    w, h = (400, 758) if mobile else (1000, 664)
    bounds = [0, 80, 228, 324, 463, 598, 686, h] if mobile else [0, 110, 243, 307, 397, 489, 582, h]
    first, second = console(), desktop()
    for line, top, bottom in zip(grid, bounds, bounds[1:]):
        x = 0
        for name, pc, _, label in line:
            right = x + w*pc//100
            slice_art(name, label, x, top, right, bottom)
            x = right
        assert x == w

base = home + 'assets/profile/journal/'
media = '(max-width: 650px), (min-width: 768px) and (max-width: 1050px)'
content = ''
for line in grid:
    for name, pc, dest, label in line:
        content += f"""<a href="{home}{dest}"><picture><source
  media="{media}" srcset="{base}{name}-sm.svg"><img
  align="absmiddle" width="{pc}%" src="{base}{name}.svg" alt="{label}"></picture></a>"""
print("# Hi, I'm BennyPan 👋\n\n<p>" + content + "</p>")
