"""Build the profile's two scenes and print the corresponding GitHub README.

GitHub accepts native links around pictures. The adjacent pictures share a
coordinate system, so the shell can turn into a desktop with working links.
"""
import base64
from html import escape
from pathlib import Path
import re
from xml.etree import ElementTree

site = Path(__file__).resolve().parents[1]
out = site / 'assets/profile/studio'
out.mkdir(parents=True, exist_ok=True)
portrait = base64.b64encode((site / 'os/bennypan.jpg').read_bytes()).decode('ascii')
icons = dict(re.findall(r"(\w+):'([Mm][^']+)'", (site / 'os/os.js').read_text()))
home = 'https://bennyxpan.github.io/'
blue, ink, sub, edge = '#2c60d6', '#192639', '#53657c', '#d4dfe9'
green, gold = '#168362', '#ac7114'
sheets = """<style>
  text{font-family:Menlo,Consolas,"Liberation Mono","PingFang SC","Microsoft YaHei",monospace}
  .sans{font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
  .pen{font-family:"Bradley Hand","Segoe Print","Comic Sans MS",cursive;font-style:italic}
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


def photo(x, y, side, top):
    return (path(f'M{x+side/2} {top}V{y+8}', '#8896aa', 1.3) +
            rect(x-2, y+3, side+4, side+24, 5, '#e8edf4') +
            rect(x, y, side, side+22, 4, '#fff', edge) +
            f'<image x="{x+5}" y="{y+5}" width="{side-10}" height="{side-10}" href="data:image/jpeg;base64,{portrait}"/>' +
            text(x+side/2, y+side+13, 'BP · AI PM', 11, sub, anchor='middle') +
            path(f'M{x+side/2+7} {y-1}l-8 6q-5 4-7 0q-2-3 3-6l8-6', '#69788b', 2.3))


def graph():
    rows = []
    if mobile:
        a, b, cw, cx, cy, ch, gap = 24, 272, 104, 200, 588, 53, 68
        head = 467
    else:
        a, b, cw, cx, cy, ch, gap = 513, 824, 141, 739, 275, 65, 87
        head = 124
    center_w = 86 if mobile else 106
    half = center_w//2
    bar = 114 if mobile else 126
    rows.append((head-20, head+4, path(f'M{a} {head-5}H{cx-bar}M{cx+bar} {head-5}H{b+cw}') +
                 text(cx, head, 'PRODUCT DECISION SYSTEM', 14 if mobile else 15, sub, 500, anchor='middle')))
    for i, (entry, result, lead, end, color, tint) in enumerate([
        ('一句需求', '验收清单', 'message', 'list', blue, '#edf3ff'),
        ('流程分歧', '方案对比', 'people', 'split', green, '#e7f9f2'),
        ('成图误差', '复核报告', 'image', 'check', gold, '#fff4db')
    ]):
        y = cy + (i-1)*gap
        html = ''
        for left, label, key, kind in [(a, entry, lead, 'INPUT'), (b, result, end, 'OUTPUT')]:
            html += rect(left, y-ch/2+3, cw, ch, 10, '#f0f4f8')
            html += rect(left, y-ch/2, cw, ch, 10, '#fff', '#90d4be' if i==1 else edge)
            px = left+ (cw/2 if mobile else 54)
            align = 'middle' if mobile else 'start'
            if not mobile:
                html += dot(left+26, y, 17, tint) + icon(key, left+16, y-10, 20, color)
            html += text(px, y-5, f'{kind} 0{i+1}', 11, sub, anchor=align)
            html += text(px, y+15, label, 16 if mobile else 17, ink, 600, 'sans', align)
        for x1, x2 in [(a+cw, cx-half-3), (cx+half, b-3)]:
            html += path(f'M{x1} {y}H{x2}', color, 1, '2 3')
            html += path(f'M{x2-5} {y-5}l5 5-5 5', color, 1.6)
        rows.append((y-ch/2-2, y+ch/2+5, html))
    center = (rect(cx-half, cy-half, center_w, center_w, 16, '#fffbf2', '#f3cb80') +
              icon('target', cx-14, cy-32, 28, gold) +
              text(cx, cy+19, '原型验证', 16 if mobile else 18, ink, 650, 'sans', 'middle'))
    if not mobile:
        center += text(cx, cy+38, 'TRY & COMPARE', 10, '#805109', anchor='middle')
    rows.append((cy-half-2, cy+half+2, center))
    return rows

def desktop():
    rows = []
    left = 60 if mobile else 150
    top, bar, bottom = (39, 76, 697) if mobile else (47, 88, 577)
    last = w-(7 if mobile else 13)
    cx = (left+last)/2
    rows.append((0, top, text(14, top-13, 'BennyPan OS', 18 if mobile else 22, ink, 500)
                 + path(f'M{142 if mobile else 175} 10v{20 if mobile else 24}', '#2bb881', 2)
                 + text(last, top-14, 'ABOUT', 13, anchor='end')))
    rows.append((top-1, bottom+7, rect(left+1, top+4, last-left-1, bottom-top, 13, '#e5ebf2') +
                 rect(left+1, top, last-left-1, bottom-top, 12, '#fff', edge) +
                 rect(left+2, top+1, last-left-3, bar-top-1, 11, '#f8fafc') +
                 rect(left+2, bar-10, last-left-3, 10, 0, '#f8fafc') +
                 path(f'M{left+1} {bar}H{last}') + path(f'M10 {top}V{430 if mobile else bottom}', '#c4d1df', 1, '3 3')))
    rows.append((top, bar, dots(left+17 if mobile else left+22, (bar+top)/2, 4 if mobile else 5) +
                 text(cx+9, (bar+top)/2+5, '~/portfolio/about', 13 if mobile else 15, sub, anchor='middle') +
                 path(f'M{last-27} {(bar+top)/2}h13', sub, 1.5)))
    if not mobile:
        rows.append((bar, bottom, path(f'M483 {bar}V{bottom}')))
    for i, (label, key) in enumerate([('ABOUT', 'user'), ('PRODUCT', 'folder'), ('TOOL', 'tools'),
                                      ('NOTES', 'pen'), ('CONTACT', 'mail')]):
        y = ([132, 216, 283, 349, 409] if mobile else [176, 262, 352, 442, 527])[i]
        color = blue if i==0 else ink
        x = 33 if mobile else 46
        button = ''
        if not i:
            button += rect(x-20, y-20, 40, 40, 11, '#e4eeff', '#c4d8fa') + path(f'M10 {y-17}v34', blue, 3)
        button += icon(key, x-12, y-12, 24, color)
        if not mobile:
            button += text(75, y+5, label, 14, color, 550)
        rows.append((y-22, y+22, button))
    x = 79 if mobile else 184
    ys = [109, 154, 183, 199, 225, 251, 282, 313] if mobile else [146, 201, 241, 260, 293, 325, 356, 390]
    rows.append((ys[0]-18, ys[0]+4, text(x, ys[0], "HELLO, I'M BENNYPAN", 12 if mobile else 14, sub, 500)))
    rows.append((ys[1]-54, ys[1]+12, text(x-2, ys[1], '潘新宙', 41 if mobile else 52, ink, 720, 'sans')))
    rows.append((top, 226, photo(298, 98, 72, top) if mobile else photo(399, 113, 86, top)))
    rows.append((ys[2]-22, ys[2]+5, text(x, ys[2], 'AI Product Manager', 17 if mobile else 20, blue, 500)))
    rows.append((ys[3]-3, ys[3]+3, path(f'M{x} {ys[3]}h26', blue, 3)))
    for y, words in zip(ys[4:6], ['让团队亲手试一遍，', '再决定产品怎么做。']):
        rows.append((y-25, y+6, text(x, y, words, 21 if mobile else 23, ink, 600, 'sans')))
    rows.append((ys[6]-16, ys[6]+5, dot(x+7, ys[6]-5, 7, green) + icon('tick', x+1, ys[6]-11, 12, '#fff') +
                 text(x+23, ys[6], '暨南大学 · 视觉传达设计', 15, sub, 400, 'sans')))
    rows.append((ys[7]-27, ys[7]+6, text(x, ys[7], 'Now is the only reality.', 23 if mobile else 25,
                 blue, 600, 'pen', width=245 if mobile else 260)))
    y = 333 if mobile else 420
    rows.append((y-11, y+55, path(f'M{x} {y-10}H{375 if mobile else 451}') +
                 rect(x, y, 168, 48, 8, blue) + text(x+15, y+31, '查看全部项目', 18, '#fff', 600, 'sans') +
                 icon('right', x+134, y+12, 23, '#fff')))
    link = 415 if mobile else 516
    rows.append((link-18, link+5, text(x, link, 'Ask Benny', 16 if mobile else 18, blue, 500) +
                 icon('external', x+(90 if mobile else 105), link-16, 19, blue)))
    if mobile:
        rows.append((437, 690, path('M61 437H392') + rect(10, 438, 380, 258, 12, '#fff', edge)))
    else:
        rows.append((419, 481, dot(606, 452, 8, green) + icon('tick', 599, 445, 14, '#fff') +
                    text(627, 458, '用同一份排班，比较两种预约流程。', 16, sub, 400, 'sans')))
    center = 306 if mobile else 741
    rows.append((link-20, link+6, text(center-10, link, '查看开稿', 16, blue, 600, 'sans', 'middle')
                 + icon('right', center+32, link-16, 20, blue)))
    rows += graph()
    y = h-31 if mobile else h-36
    bottom_bar = (rect(9, y-23, w-18, 45, 9, '#f8fafc', edge) +
                  text(24, y+5, 'bp@studio', 14 if mobile else 16, green, 500) +
                  text(107 if mobile else 122, y+5, '~ % open portfolio', 14 if mobile else 16, ink))
    if not mobile:
        bottom_bar += text(w-33, y+5, 'SYSTEM READY', 14, green, 500, anchor='end')
    bottom_bar += dot(w-(32 if mobile else 155), y, 5, '#34bc86')
    rows.append((y-25, y+25, bottom_bar))
    return rows


# Each row totals 100%. Keep the same link order on both screens.
grid = [
    [('title', 100, 'os/#about', 'BennyPan OS · 个人桌面')],
    [('about', 15, 'os/#about', '个人介绍'), ('name', 85, 'os/#about', '潘新宙 BennyPan · AI 产品经理')],
    [('product', 15, 'os/#product', '产品 · 云帆、拾忆、游稿'), ('intro', 85, 'os/#about', '让团队亲手试一遍，再决定产品怎么做。')],
    [('tool', 15, 'os/#tool', '工具 · 商品图翻译、定稿、开稿'), ('design', 85, 'os/#about', '产品决策与原型验证')],
    [('notes', 15, 'os/#notes', '产品笔记'), ('projects', 85, 'os/#projects', '查看全部六个项目')],
    [('contact', 15, 'os/#contact', '联系方式'), ('wechat', 35, 'wx/', '公众号 Ask Benny'),
     ('kaigao', 50, 'os/#tool/kaigao', '查看开稿的两种预约方案')],
    [('shell', 100, 'os/#about', 'BennyPan OS · 交互版桌面')],
]


def slice_art(name, label, x, top, right, bottom):
    def layer(rows):
        return ''.join(markup for low, high, markup in rows
                       if low < bottom and high > top and not ('<image ' in markup and (right < 280 or x >= 500)))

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
    bounds = [0, 77, 195, 257, 324, 387, 433, h] if mobile else [0, 134, 217, 307, 397, 489, 582, h]
    first, second = console(), desktop()
    for line, top, bottom in zip(grid, bounds, bounds[1:]):
        x = 0
        for name, pc, _, label in line:
            right = x + w*pc//100
            slice_art(name, label, x, top, right, bottom)
            x = right
        assert x == w

base = home + 'assets/profile/studio/'
media = '(max-width: 650px), (min-width: 768px) and (max-width: 1050px)'
content = ''
for line in grid:
    for name, pc, dest, label in line:
        content += f"""<a href="{home}{dest}"><picture><source
  media="{media}" srcset="{base}{name}-sm.svg"><img
  align="absmiddle" width="{pc}%" src="{base}{name}.svg" alt="{label}"></picture></a>"""
print("# Hi, I'm BennyPan 👋\n\n<p>" + content + "</p>")
