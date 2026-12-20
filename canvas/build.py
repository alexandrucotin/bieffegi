"""Build the canvas artboards from src/ and partials/.

project/  what is sent to the canvas (assets point to uploaded blobs, see urls.json)
local/    the same pages for a plain browser, with a small stand-in for the canvas runtime
dist/     the website to deploy: like local/, with clean file names and its own assets
"""
import json, os, re, shutil

os.chdir(os.path.dirname(os.path.abspath(__file__)))

URLS = json.load(open('urls.json'))
HEIGHTS = json.load(open('heights.json')) if os.path.exists('heights.json') else {}
PART = {n: open(f'partials/{n}').read() for n in ['style.css', 'nav.html', 'footer.html', 'base.js', 'product.js']}
PX = 'clamp(20px, 5cqi, 72px)'
STYLE = {
    'px': PX,
    'sec': f'padding: clamp(72px, 8.5cqi, 132px) {PX}',
    'h1': 'margin: 0; font-size: clamp(50px, 8.6cqi, 132px); line-height: .95; letter-spacing: -.045em; font-weight: 600; text-wrap: balance',
    'h2': 'margin: 0; font-size: clamp(36px, 5cqi, 76px); line-height: 1.02; letter-spacing: -.035em; font-weight: 600; text-wrap: balance',
    'h3': 'margin: 0; font-size: clamp(24px, 2.1cqi, 30px); line-height: 1.15; letter-spacing: -.02em; font-weight: 600',
    'lead': 'margin: 0; font-size: clamp(19px, 1.65cqi, 24px); line-height: 1.4; max-width: 28em',
    'two': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: clamp(36px, 5cqi, 72px)',
    'btn': 'display: inline-block; text-decoration: none; font-weight: 600; padding: 16px 28px; border-radius: 999px',
    'img': 'width: 100%; height: 100%; object-fit: cover; display: block',
    'frame': 'overflow: hidden; border-radius: 24px',
    'th': 'padding: 15px 20px 15px 0; border-top: 1px solid #b9c1c6; font-weight: 500; color: #48525a; vertical-align: top; text-align: left',
    'td': 'padding: 15px 20px 15px 0; border-top: 1px solid #b9c1c6; vertical-align: top',
    'todo': 'color: #7a4a00; background: #fff1d6; border-radius: 6px; padding: 2px 8px',
    'tab': 'display: flex; gap: 4px; background: #ffffff; border-radius: 999px; padding: 5px; box-shadow: 0 6px 28px rgba(12, 16, 23, .1); pointer-events: auto',
}
FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&amp;family=Cardo:ital@1&amp;display=swap'
SHIM = '<script>class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(o){Object.assign(this.state,o);this.__r&&this.__r()}}</script>'
RUN = open('partials/shim.js').read()


def style(text):
    return re.sub(r'\$(\w+)', lambda m: STYLE.get(m[1], m[0]), text)


def parse(name):
    out, key = {}, None
    for line in open(f'src/{name}.html'):
        m = re.fullmatch(r'=== (\w+)(?: (.*))?\n', line)
        if m:
            key = m[1]; out[key] = (m[2] + '\n') if m[2] else ''
        else:
            out[key] += line
    return {k: v.rstrip('\n') for k, v in out.items()}


def page(name):
    p = parse(name)
    body = re.sub(r'@include (\S+)\n?', lambda m: open('src/' + m[1]).read(), p['body'] + '\n')
    nav = PART['nav.html']
    cur = p.get('nav', '')
    nav = re.sub(r'@@cur:(\w+)@@', lambda m: ' aria-current="page"' if m[1] == cur else '', nav)
    nav = re.sub(r'@@col:(\w+)@@', lambda m: '#0071b3' if m[1] == cur else '#0c1017', nav)
    methods = re.sub(r'@include (\S+)\n?', lambda m: open('src/' + m[1]).read(), p.get('methods', ''))
    if 'product' in p:
        methods = PART['product.js'].replace('/*CONFIG*/', p['product']) + methods
    js = (PART['base.js'].replace('/*STATE*/', p.get('state', '')).replace('/*INIT*/', p.get('init', ''))
          .replace('/*VALS*/', p.get('vals', '')).replace('/*METHODS*/', methods))
    h = HEIGHTS.get(name, 4000)
    html = f'''<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>{p['title']}</title>
<script src="./support.js"></script>
<script src="@@bfg3d.js@@"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="{FONTS}">
<style>
{PART['style.css']}</style>
</helmet>
<div class="pg" ref="{{{{rootRef}}}}" style="font-family: Archivo, Arial, sans-serif; color: #0c1017; background: #eef1f2; font-size: 18px; line-height: 1.5">

{nav}{body}{PART['footer.html']}</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{h}}}}}'>
{js}</script>
</body>
</html>
'''
    return style(html)


def local(html):
    html = re.sub(r'@@(.+?)@@', lambda m: '../bfg3d.js' if m[1] == 'bfg3d.js' else '../img/' + m[1], html)
    head = re.search(r'<helmet>(.*?)</helmet>', html, re.S)[1]
    body = re.search(r'</helmet>(.*?)</x-dc>', html, re.S)[1]
    js = re.search(r'data-dc-script.*?>\n(.*?)</script>', html, re.S)[1]
    title = re.search(r'<title>(.*?)</title>', html)[1]
    return (f'<!doctype html><html lang="it"><head><meta charset="utf-8"><title>{title}</title><meta name="viewport" content="width=device-width">{head}'
            f'</head><body>{body}<script src="../bfg3d.js"></script>{SHIM}<script>{js}{RUN}</script></body></html>')


def public(html):
    html = re.sub(r'(href=")(\w+)\.dc\.html', lambda m: m[1] + route(m[2]), html)
    return html.replace('"../bfg3d.js"', '"bfg3d.js"').replace('"../img/', '"img/')


def route(name):
    return 'index.html' if name == 'Main' else name.lower() + '.html'


shutil.rmtree('dist', ignore_errors=True)
shutil.copytree('img', 'dist/img'); shutil.copy('bfg3d.js', 'dist/')
os.makedirs('project', exist_ok=True); os.makedirs('local', exist_ok=True)
names = sorted(f[:-5] for f in os.listdir('src') if f.endswith('.html') and not f.startswith('_'))
for n in names:
    src = page(n)
    used = set(re.findall(r'@@(.+?)@@', src))
    missing = sorted(used - set(URLS))
    if missing:
        print(n, 'assets not uploaded yet:', ', '.join(missing))
    open(f'local/{n}.dc.html', 'w').write(local(src))
    open(f'dist/{route(n)}', 'w').write(public(local(src)))
    open(f'project/{n}.dc.html', 'w').write(re.sub(r'@@(.+?)@@', lambda m: '/_blob/' + URLS.get(m[1], 'MISSING'), src))
mob = open('src/Mobile.raw').read().replace('@@h@@', str(HEIGHTS.get('Mobile', 5000)))
open('project/Mobile.dc.html', 'w').write(re.sub(r'@@(.+?)@@', lambda m: '/_blob/' + URLS[m[1]], mob))
print('built', ', '.join(names))
