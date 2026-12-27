"""Generate the desktop assets and write the profile README to stdout.

GitHub renders a preformatted block as a single scrollable viewport. Each
row is a sequence of equal-width panels. Same-document links bring the
target header into view, keeping its sidebar and body together. No scripts,
dialogs or external links are needed to navigate the embedded desktop.
"""
import base64
from html import escape
from pathlib import Path
import re
import json
import textwrap
from xml.etree import ElementTree

site = Path(__file__).resolve().parents[1]
out = site / 'assets/profile/desk'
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
    .boot{animation:leave .18s 4.55s backwards}
    .desktop{animation:arrive .22s 4.7s backwards}
    .line{animation:arrive .17s backwards}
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


source = (site / 'os/articles/articles.js').read_text(encoding='utf-8')
posts = json.loads(source.split('=', 1)[1].strip().rstrip(';'))
menu = [
    ('about', 'ABOUT', '首页', 'user'),
    ('product', 'PRODUCT', '产品', 'folder'),
    ('tool', 'TOOL', '工具', 'tools'),
    ('ask', 'ASK BENNY', '公众号', 'message'),
    ('notes', 'ARTICLES', '精选', 'pen')
]
work = {
    'product': [('云帆 Work', '办公助手', '查一张报销单，看看审批到了哪一步，|下一步该找谁。'),
                ('拾忆', '个人知识库', '搜「水杯规格」，从命中的片段|回到完整笔记。'),
                ('游稿', '游戏创作', '改一改要收集的珍珠数量，|试玩两版，比较游戏节奏。')],
    'tool': [('商品图翻译', '跨境电商', '对照原图和译稿，看看 350 mL|有没有被写成 3500 mL。'),
             ('定稿', '需求评审', '从一句想法写出需求文档，|逐条核对验收条件。'),
             ('开稿', '原型决策', '医生约满了，换医生还是换时间？|在同一份排班里试两种方案。')]
}
# Each reading panel uses three passages directly from the published text.
excerpts = {'rag': (0, 1, 2), 'attention': (33, 34, 59), 'voice': (2, 4, 11)}
titles = {'rag': ['给 AI 一堆资料，', '为什么它还是答错？'],
          'attention': ['AI 怎么知道“苹果”', '是手机还是水果'],
          'voice': ['AI 味，是从哪一个字开始的']}
for post in posts:
    pid = post['id']
    assert ''.join(titles[pid]).replace(' ', '') == post['title'].replace(' ', '')
    paras = re.findall(r'<p.*?>(.*?)</p>', post['body'])
    post['extract'] = [paras[n] for n in excerpts[pid]]
assert [p['id'] for p in posts] == list(excerpts)
pages = [m[0] for m in menu] + list(excerpts)


def line(x, y, label, size, color=ink, weight=400, anchor='start'):
    return text(x, y, label, size, color, weight, 'sans', anchor)


def block(lines, x, cy, size, leading, color=ink, weight=400):
    return ''.join(line(x, cy + size*.35 + (i-(len(lines)-1)/2)*leading,
                        msg, size, color, weight) for i, msg in enumerate(lines))


def boot(row):
    x, size, pitch = (15, 16, 9.6) if mobile else (44, 21, 12.6)
    cy = ys[row] + rh/2
    if row == 0:
        return (rect(0, 0, w, 44, 0, '#f4f7f9') + path(f'M0 44H{w}') +
                dots(18, 22, 5 if mobile else 6) +
                text(w/2+(23 if mobile else 0), 27, 'BennyPan@studio — zsh — 100×30',
                     13 if mobile else 16, anchor='middle') +
                text(x, 86, 'BennyPan OS v2.0.0 — Clear Light', size, ink, 600))
    if row == 6:
        return ''

    def animated(delay, markup):
        return f'<g class="line" style="animation-delay:{delay}ms">{markup}</g>'

    if row <= 2:
        logs = ['加载作品集 portfolio.app', '载入产品　云帆 · 拾忆 · 游稿',
                '载入工具　定稿 · 开稿 · 商品图翻译', '连接公众号 Ask Benny']
        body = ''
        for k in range(2):
            y = cy-19+k*46
            i = (row-1)*2+k
            body += animated(180+i*305, text(x, y, '[', size) +
                             text(x+1.5*pitch, y, 'OK', size, green, 700) +
                             text(x+pitch*4, y, ']', size) +
                             text(x+pitch*6, y, logs[i], size))
        return body
    cmd, answer = [('whoami', '潘新宙 · AI Product Manager'),
                   ('echo $FOCUS', 'AI 智能体 × 创作工具 × 人机交互'),
                   ('open BennyPan.os', '')][row-3]
    y = cy-12
    delay = 1600+(row-3)*850
    return (animated(delay, text(x, y, 'BennyPan@studio ~ %', size, blue, 600, width=19*pitch) +
                     text(x+20*pitch, y, cmd, size, ink)) +
            animated(delay+380, text(x, y+42, answer, size+1, ink)))


def bar(page):
    return (text(12, 34, 'BennyPan OS', 19 if mobile else 22, ink, 500)
            + path(f'M{148 if mobile else 173} 14v22', '#2bb881', 2)
            + text(w-14, 33, 'READING' if page in excerpts else next(m[1] for m in menu if m[0] == page), 14, sub, anchor='end')
            + dots(left+18 if mobile else left+24, 77, 4 if mobile else 5)
            + text((left+right)/2+10, 82, '~/portfolio/'+page, 13 if mobile else 16, anchor='middle')
            + path(f'M{right-27} 77h13', sub, 1.6))


def shell(row):
    if row == 6:
        cy = ys[6]+(h-ys[6])/2+3
        status = (rect(7, cy-24, w-14, 48, 9, '#f9fbfd', edge) +
                  text(20, cy+5, 'bp@studio', 15 if mobile else 16, green, 500) +
                  text(107 if mobile else 122, cy+5, '~ % open portfolio', 15 if mobile else 16, ink) +
                  dot(w-(28 if mobile else 164), cy, 5, '#34bc86'))
        return status if mobile else status + text(w-32, cy+5, 'SYSTEM READY', 15, green, anchor='end')
    return (rect(left+1, 54, right-left-1, ys[6]-55, 13, '#e4ebf2')
            + rect(left+1, 53, right-left-1, ys[6]-54, 13, '#fff', edge)
            + rect(left+2, 54, right-left-3, 46, 12, '#f8fafc')
            + rect(left+2, 87, right-left-3, 13, 0, '#f8fafc')
            + path(f'M{left+1} 99H{right}'))


def navigation(row, active):
    key, label, cn, symbol = menu[row-1]
    cy = ys[row]+rh/2
    x, y = (36, cy-12) if mobile else (38, cy)
    shade = blue if active else '#42566e'
    mark = path(f'M6 {ys[row]}v{rh}', '#ccdae6', 1, '2 3')
    if active:
        mark += rect(3, y-21, 5, 42, 2, blue) + rect(x-21, y-21, 42, 42, 12, '#e6efff', '#c9dcff')
    mark += icon(symbol, x-12, y-12, 24, shade)
    if mobile:
        return mark + line(x, cy+30, cn, 16, shade, 600 if active else 400, 'middle')
    return mark + text(72, cy+6, label, 16, shade, 600 if active else 400)


def identity(cy):
    d = 62 if mobile else 76
    y, tx = cy-d/2, start+d+(14 if mobile else 26)
    return (f'<defs><clipPath id="portrait">{dot(start+d/2, cy, d/2, ink)}</clipPath></defs>'
            f'<image x="{start}" y="{y}" width="{d}" height="{d}" '
            f'clip-path="url(#portrait)" href="data:image/jpeg;base64,{portrait}"/>'
            + line(tx, cy-1, '潘新宙', 25 if mobile else 36, ink, 700)
            + line(tx+(83 if mobile else 127), cy-2, 'BennyPan', 19 if mobile else 24, ink, 500)
            + text(tx, cy+(24 if mobile else 30), 'AI Product Manager', 17 if mobile else 20, blue))


def action(label, reverse=False):
    cy = ys[5]+rh/2
    x = start if reverse else end-23
    return (line(start+32 if reverse else end-34, cy+7, label, 19 if mobile else 20,
                 blue, 560, 'start' if reverse else 'end')
            + icon('left' if reverse else 'right', x, cy-11, 23, blue))


def heading(title, subtitle, cy):
    return (line(start, cy+2, title, 26 if mobile else 32, ink, 680)
            + (line(start, cy+31, subtitle, 17, sub) if mobile else
               line(end, cy, subtitle, 19, sub, 450, 'end')))


def article_title(post, cy, link=True):
    title = titles[post['id']]
    if mobile:
        base = cy-(29 if len(title) == 2 else 13)
        item = line(start, base, post['kind'], 16, sub)
        item += block(title, start, base+40 if len(title) == 2 else base+27, 19, 27, ink, 600)
    else:
        item = line(start, cy+7, post['kind'], 18 if link else 16, sub)
        item += line(start+167, cy+8, ''.join(title), 22, ink, 600)
    if link:
        item += icon('right', end-22, cy-11, 22, blue)
    return item


def passage(para, cy):
    # Keep punctuation with the preceding phrase on the narrow phone layout.
    limit = 16 if mobile else 32
    chunks = textwrap.wrap(para, limit)
    for i in range(1, len(chunks)):
        if chunks[i][0] in '，。？！、”':
            chunks[i-1] += chunks[i][0]
            chunks[i] = chunks[i][1:]
    assert len(chunks) <= 3, chunks
    return block(chunks, start, cy, 17 if mobile else 20, 28 if mobile else 34, '#304258')


def body(page, row):
    """Return graphics, accessible name and (optional) in-profile target."""
    cy = ys[row]+rh/2
    rule = path(f'M{start} {ys[row]+1}H{end}')
    if page == 'about':
        if row == 1:
            return identity(cy+9), '潘新宙 BennyPan · AI Product Manager', None
        if row == 2:
            intro = ['我做 AI 智能体和创作工具，', '关注人机交互。']
            copy = block(intro if mobile else [''.join(intro)], start, cy-22, 18 if mobile else 22, 26, '#40556f')
            copy += line(start, cy+33, 'Ask Benny', 20 if mobile else 23, ink, 650)
            copy += line(start+(116 if mobile else 144), cy+33, '公众号精选', 16 if mobile else 18, blue, 540)
            return copy, ''.join(intro)+' Ask Benny · 公众号精选', 'notes'
    if page in ['about', 'notes']:
        if row == 1:
            return heading('公众号精选', 'Ask Benny · 微信公众号', cy+6), 'Ask Benny · 公众号精选', None
        if page == 'notes' and row == 5:
            return rule+action('了解 Ask Benny', True), '了解 Ask Benny', 'ask'
        post = posts[row-(3 if page == 'about' else 2)]
        return rule+article_title(post, cy), '阅读节选 · '+post['title'], post['id']
    if page in work:
        product = page == 'product'
        if row == 1:
            title, subhead = ('产品', '办公、知识管理与游戏创作') if product else ('工具', '翻译、需求整理与原型验证')
            return heading(title, subhead, cy+7), title+' · '+subhead, None
        if row == 5:
            msg = '查看工具' if product else '查看产品'
            return rule+action(msg), msg, 'tool' if product else 'product'
        name, category, summary = work[page][row-2]
        item = line(start, cy-16 if mobile else cy-7, name, 21 if mobile else 24, ink, 650)
        item += line(end, cy-17 if mobile else cy-8, category, 16 if mobile else 18, sub, 450, 'end')
        item += block(summary.split('|') if mobile else [summary.replace('|', '')],
                      start, cy+18 if mobile else cy+21, 17 if mobile else 19, 25, '#41536a')
        return rule+item, name+' · '+category+'。'+summary.replace('|', ''), None
    if page == 'ask':
        if row == 1:
            return heading('Ask Benny', '微信公众号 · 潘新宙', cy+6), '微信公众号 Ask Benny', None
        if row == 2:
            lines = ['在「Ask Benny」，我用日常例子', '讲 AI 的工作原理。']
            return rule+block(lines, start, cy, 18 if mobile else 23, 32), ''.join(lines), None
        if row == 3:
            lines = ['比如，同一个“苹果”，', '为什么有时指水果，有时指手机？']
            return block(lines, start, cy, 17 if mobile else 21, 31, sub), ''.join(lines), None
        if row == 4:
            rows = ['在微信搜公众号', 'Ask Benny']
            return rule+block(rows, start, cy, 19 if mobile else 21, 32, ink, 550), '在微信搜公众号 Ask Benny', None
        return rule+action('阅读公众号精选'), '阅读公众号精选', 'notes'
    article = next(a for a in posts if a['id'] == page)
    if row == 1:
        return article_title(dict(article, kind=article['kind']+' · 节选'), cy+5, False), '文章节选 · '+article['title'], None
    if row == 5:
        return rule+action('返回公众号精选', True), '返回公众号精选', 'notes'
    para = article['extract'][row-2]
    return (rule if row == 2 else '')+passage(para, cy), para, None


def slice_art(name, row, x, percent, markup, label, animated=False):
    top = ys[row]
    sw, sh = w*percent//100, ys[row+1]-top
    content = markup
    if animated:
        content = ('<g class="boot">'+rect(0, top, w, sh, 0, '#fbfcfd')+boot(row)+'</g>'
                   + '<g class="desktop">'+markup+'</g>')
    css = sheets if animated else sheets.split('  .boot')[0]+'</style>'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{sw}" height="{sh}" viewBox="{x} {top} {sw} {sh}" role="img">
<title>{escape(label)}</title>
{css}
{rect(x, top, sw, sh, 0, '#f0f4f7')}
{content}
</svg>
'''
    ElementTree.fromstring(svg)
    (out / (name + ('-sm' if mobile else '') + '.svg')).write_text(svg, encoding='utf-8')


base = home + 'assets/profile/desk/'
media = '(max-width: 627px), (min-width: 768px) and (max-width: 914px)'


def picture(name, width, label, dest=None):
    pic = (f'<picture><source media="{media}" srcset="{base}{name}-sm.svg">'
           f'<img align="absmiddle" width="{width}%" src="{base}{name}.svg" alt="{escape(label, quote=True)}"></picture>')
    return f'<a href="#bp-{dest}">{pic}</a>' if dest else pic


def render(page, row):
    animated = page == 'about'
    if row in (0, 6):
        name = page+'-bar' if row == 0 else 'shell'+('-boot' if animated else '')
        label = 'BennyPan OS · '+('文章节选' if page in excerpts else page) if not row else 'System ready'
        att = shell(row)+(bar(page) if row == 0 else '')
        slice_art(name, row, 0, 100, att, label, animated)
        return picture(name, 100, label)

    # Static navigation artwork is shared by all non-boot panels.
    key, _, title, _ = menu[row-1]
    active = key == section
    nav = 'nav-'+key+('-boot' if animated else '-on' if active else '')
    nav_label = {'ask': 'Ask Benny', 'notes': '公众号精选'}.get(key, title)
    slice_art(nav, row, 0, 18, navigation(row, active), nav_label, animated)
    item, label, target = body(page, row)
    name = page+'-'+str(row)
    slice_art(name, row, left, 82, shell(row)+item, label, animated)
    return picture(nav, 18, nav_label, key) + picture(name, 82, label, target)


for mobile in (False, True):
    w, rh = (400, 110) if mobile else (1000, 100)
    left, right = w*18//100, w-(7 if mobile else 12)
    start, end = left+(18 if mobile else 50), right-(16 if mobile else 49)
    h = 100+rh*5+80
    ys = [0]+[100+i*rh for i in range(6)]+[h]
    rows = [[] for _ in range(7)]
    for page in pages:
        section = page if page not in excerpts else 'notes'
        for row, parts in enumerate(rows):
            # Spaces are intentional. They align the scroll target with both
            # edges of GitHub's padded pre on forward and reverse navigation.
            before = '  ' if page != pages[0] else ' '
            after = '  ' if row == 0 or page != pages[-1] else ''
            piece = before+render(page, row)+after
            parts.append(f'<span id="bp-{page}">{piece}</span>' if row == 0 else piece)

print("# Hi, I'm BennyPan 👋\n")
print('<pre>'+'\n'.join('  '.join(row) for row in rows)+'</pre>\n')
print('<p align="right"><a href="'+home+'os/#about" title="展开完整桌面">'
      + '<picture><img width="110" src="'+home+'assets/profile/inline/expand.svg" alt="展开"></picture></a></p>')
