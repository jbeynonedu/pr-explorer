"""Figure blocks for entries.

In an entry's markdown:

    ```fig
    file: leviathan-frontispiece.jpg
    alt: Text alternative (what the picture shows)
    caption: Caption shown under the figure
    credit: Creator, work, date. Source and rights basis.
    ```

Files live in assets/images/. Raster images are inlined as data URIs and SVG
files are inlined as markup (so they follow the light/dark theme), which keeps
the built site a single self-contained file with no external links.
"""
import base64, html, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = f'{ROOT}/assets/images'
MIME = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp'}


def extract(body):
    figs = []
    def keep(m):
        d = {}
        for line in m.group(1).strip().splitlines():
            k, _, v = line.partition(':')
            d[k.strip()] = v.strip()
        figs.append(d)
        return f'\n\nFIGBLOCK{len(figs)-1}\n\n'
    return re.sub(r'```fig\n(.*?)```', keep, body, flags=re.S), figs


def render(d):
    name = d['file']
    path = f'{IMG}/{name}'
    ext = os.path.splitext(name)[1].lower()
    alt = html.escape(d.get('alt', ''), quote=True)
    if ext == '.svg':
        svg = open(path, encoding='utf-8').read()
        svg = re.sub(r'<\?xml.*?\?>\s*', '', svg)
        svg = svg.replace('<svg ', f'<svg role="img" aria-label="{alt}" ', 1)
        media = svg
    else:
        data = base64.b64encode(open(path, 'rb').read()).decode()
        media = f'<img src="data:{MIME[ext]};base64,{data}" alt="{alt}" loading="lazy">'
    cap = html.escape(d.get('caption', ''))
    cred = html.escape(d.get('credit', ''))
    kind = ' fig-chart' if ext == '.svg' else ''
    return (f'<figure class="fig{kind}">{media}<figcaption>{cap}'
            + (f'<span class="credit">{cred}</span>' if cred else '') + '</figcaption></figure>')


def insert(h, figs):
    for i, d in enumerate(figs):
        h = h.replace(f'<p>FIGBLOCK{i}</p>', render(d))
    return h
