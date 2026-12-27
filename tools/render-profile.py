"""Generate the inline profile and print the matching GitHub README.

GitHub normally wraps standalone img elements in links to the enlarged image.
Pictures stay inline. Native details handle all reading without navigation.
"""
import base64
import json
import re
from html import escape
from pathlib import Path
from xml.etree import ElementTree

site = Path(__file__).resolve().parents[1]
out = site / 'assets/profile/inline'
out.mkdir(parents=True, exist_ok=True)
home = 'https://bennyxpan.github.io/'
base = home + 'assets/profile/inline/'
portrait = base64.b64encode((site / 'os/bennypan.jpg').read_bytes()).decode('ascii')
intro = ['我做 AI 智能体和创作工具，关注人机交互。',
         '在「Ask Benny」，我用日常例子讲 AI 的工作原理。']
blue, ink, sub, green = '#285ed2', '#182637', '#526277', '#13785b'

style = """<style>
  text{font-family:Menlo,Consolas,"Liberation Mono","PingFang SC","Microsoft YaHei",monospace}
  .sans{font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
  .boot{opacity:0}
  @media(prefers-reduced-motion:no-preference){
    .boot{animation:leave .2s 4.55s backwards}
    .profile{animation:arrive .25s 4.7s backwards}
    .line{animation:arrive .17s backwards}
    @keyframes leave{from{opacity:1}to{opacity:0}}
    @keyframes arrive{from{opacity:0}to{opacity:1}}
  }
</style>"""


def text(x, y, value, size, color=sub, weight=400, cls='', anchor='start'):
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-weight="{weight}" '
            f'class="{cls}" text-anchor="{anchor}">{escape(value)}</text>')


def rect(x, y, w, h, radius, fill, stroke='none'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}"/>'


def dot(x, y, r, color):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}"/>'


def frame():
    colors = ['#ff665f', '#fbb832', '#37bf59']
    dots = ''.join(dot((16 if small else 26) + i*(16 if small else 22), bar/2,
                       5 if small else 6.5, color) for i, color in enumerate(colors))
    return (rect(1, 1, w-2, h-2, 13, '#fbfcfe', '#ccd6e3')
            + rect(2, 2, w-4, bar-2, 12, '#f4f7fa')
            + rect(2, bar-12, w-4, 12, 0, '#f4f7fa')
            + rect(1, bar, w-2, 1, 0, '#d6e0eb') + dots)


def title(value):
    return text(w/2+(18 if small else 0), bar/2+5, value,
                13 if small else 16, '#5b6c80', anchor='middle')


def animated(ms, line):
    return f'<g class="line" style="animation-delay:{ms}ms">{line}</g>'


def terminal():
    header = title('BennyPan@studio — zsh' if small else 'BennyPan@studio — zsh — 100×30')
    size, x = (15, 18) if small else (20, 38)
    y = bar + (35 if small else 41)
    lines = [header, text(x, y, 'BennyPan OS v2.0.0 — Clear Light', size, ink, 600)]
    logs = ['加载作品集 portfolio.app', '载入产品　云帆 · 拾忆 · 游稿',
            '载入工具　定稿 · 开稿 · 商品图翻译', '连接公众号 Ask Benny']
    for i, label in enumerate(logs):
        y += 33 if small else 32
        lines.append(animated(180+i*305, text(x, y, '[', size) +
                              text(x+(10 if small else 16), y, 'OK', size, green, 700) +
                              text(x+(33 if small else 48), y, ']', size) +
                              text(x+(52 if small else 74), y, label, size)))
    for i, (command, answer) in enumerate([('whoami', '潘新宙 · AI Product Manager'),
                                          ('echo $FOCUS', 'AI 智能体 × 创作工具 × 人机交互')]):
        y += 44 if small else 41
        lines.append(animated(1600+850*i, text(x, y, 'BennyPan@studio ~ %', size, blue, 600) +
                              text(x+(181 if small else 242), y, command, size, ink)))
        y += 31 if small else 30
        lines.append(animated(1980+850*i, text(x, y, answer, size+1, ink)))
    return '\n'.join(lines)


def identity():
    x, cy, r = (23, 117, 38) if small else (58, 148, 53)
    tx = x + 2*r + (20 if small else 31)
    parts = [title('~/portfolio/about'),
             f'<defs><clipPath id="avatar">{dot(x+r, cy, r, ink)}</clipPath></defs>',
             f'<image x="{x}" y="{cy-r}" width="{2*r}" height="{2*r}" '
             f'clip-path="url(#avatar)" href="data:image/jpeg;base64,{portrait}"/>',
             text(tx, cy-4, '潘新宙', 29 if small else 43, ink, 700, 'sans'),
             text(tx+(97 if small else 150), cy-5, 'BennyPan', 19 if small else 29, ink, 500, 'sans'),
             text(tx, cy+(24 if small else 35), 'AI Product Manager', 16 if small else 22, blue)]
    if not small:
        parts.extend([dot(794, cy-5, 5, '#32b789'),
                      text(812, cy, 'SYSTEM READY', 16, green)])
    parts.append(rect(x, 190 if small else 236, w-2*x, 1, 0, '#dce4ee'))
    if small:
        for i, line in enumerate([intro[0], '在「Ask Benny」，我用日常例子', '讲 AI 的工作原理。']):
            parts.append(text(x, 239+i*38, line, 17, '#33455d', 400, 'sans'))
    else:
        for i, line in enumerate(intro):
            parts.append(text(x, 289+i*44, line, 23, '#33455d', 400, 'sans'))
    return '\n'.join(parts)


def write_svg(file, width, height, contents):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
           f'viewBox="0 0 {width} {height}" role="img">\n{contents}\n</svg>\n')
    ElementTree.fromstring(svg)
    (out / file).write_text(svg, encoding='utf-8')


for small in (False, True):
    w, h, bar = (400, 392, 41) if small else (1000, 392, 48)
    contents = (style + frame() + '<g class="boot">' + terminal() + '</g>\n'
                + '<g class="profile">' + identity() + '</g>')
    write_svg('profile-sm.svg' if small else 'profile.svg', w, h, contents)

write_svg('expand.svg', 110, 44,
          style + rect(1, 1, 108, 42, 9, '#edf4ff', '#c5d8f9')
          + text(20, 28, '展开', 17, blue, 600, 'sans')
          + '<path d="M72 14h10v10m0-10L68 28M76 30H66V20" fill="none" '
            'stroke="#285ed2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')


def picture(url, label, width='100%', source=None, media='(min-width: 0px)'):
    return (f'<picture><source media="{media}" srcset="{source or url}">'
            f'<img width="{width}" src="{url}" alt="{escape(label, quote=True)}"></picture>')


def details(heading, body):
    return f'<details>\n<summary>{heading}</summary>\n\n{body}\n\n</details>'


def article_body(post):
    # Preserve article text and attribution. Embed illustrations without the
    # standalone reader's zoom links, and avoid auto-linked heading anchors.
    def illustration(match):
        filename, alt = match.groups()
        assert (site / 'os/articles' / filename).is_file()
        return '<p>' + picture(home+'os/articles/'+filename, alt) + '</p>'

    raw = post['body']
    raw = re.sub(r'<figure><a [^>]+><img [^>]*?src="articles/([\w-]+\.jpg)" alt="([^"]*)"[^>]*></a></figure>',
                 illustration, raw)
    raw = re.sub(r'<h[23]>(.*?)</h[23]>', r'<p><strong>\1</strong></p>', raw)
    raw = re.sub(r'<a href="https://www\.ibm\.com/[^"]+"[^>]*>查看来源 ↗</a>', '', raw)
    raw = raw.replace('<p class="lead">', '<p>').replace('</p><p>', '</p>\n<p>')
    assert '<a ' not in raw and '<figure>' not in raw
    return raw


media = '(max-width: 650px), (min-width: 768px) and (max-width: 1050px)'
profile = picture(base+'profile.svg', '潘新宙 BennyPan · AI 产品经理。'+''.join(intro),
                  source=base+'profile-sm.svg', media=media)
groups = [
    ('产品', [('云帆 Work', '查看报销单明细，跟踪审批进度。'),
            ('拾忆', '检索收藏的笔记，从命中片段回到原文。'),
            ('游稿', '修改游戏规则，直接试玩并比较两版的节奏。')]),
    ('工具', [('商品图翻译', '对照原图、译文和成图，核对数字与单位。'),
            ('定稿', '把一句需求整理成文档和验收清单。'),
            ('开稿', '在同一份排班里比较两种预约流程。')])
]
sections = ["# Hi, I'm BennyPan 👋", '<p>'+profile+'</p>']
for group, items in groups:
    summary = '<strong>'+group+'</strong>　'+' · '.join(name for name, _ in items)
    body = '\n'.join(f'<p><strong>{name}</strong>　{description}</p>' for name, description in items)
    sections.append(details(summary, body))
sections.append('<hr>\n\n<strong>Ask Benny</strong>　公众号精选')
source = (site / 'os/articles/articles.js').read_text(encoding='utf-8')
for article in json.loads(source.split('=', 1)[1].strip().rstrip(';')):
    sections.append(details(escape(article['title']), article_body(article)))
sections.append('<p align="right"><a href="'+home+'os/#about" title="展开完整桌面">'
                + picture(base+'expand.svg', '展开完整桌面', '110') + '</a></p>')
print('\n\n'.join(sections))
