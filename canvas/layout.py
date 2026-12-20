"""Write project/canvas.json: main pages in the first row, product sheets below."""
import json
H = json.load(open('heights.json'))
ROWS = [[('Main', 'Home'), ('Macchine', 'Macchine'), ('Progettazione', 'Progettazione per terzi'), ('Azienda', 'Azienda'), ('Contatti', 'Contatti'), ('Mobile', 'Home su telefono')],
        [('SeriLin', 'Scheda SeriLin'), ('DiBlow', 'Scheda DiBlow'), ('ObliPack', 'Scheda ObliPack')]]
boards, y = {}, 0
for row in ROWS:
    x = 0
    for name, title in row:
        w = 390 if name == 'Mobile' else 1440
        boards[f'{name}.dc.html'] = {'x': x, 'y': y, 'w': w, 'h': H[name], 'title': title, 'expand': 'fill', 'is_interactive': True}
        x += w + 80
    y += max(H[n] for n, _ in row) + 120
doc = {'v': 3, 'createdOnFiles': {'v': 1, 'at': '2026-12-20T19:00:00Z'}, 'title': 'Bieffegi, proposta nuovo sito', 'launch': {'view': 'canvas'},
       'pages': [], 'boards': boards, 'order': list(boards), 'notes': {}, 'designSystems': []}
json.dump(doc, open('project/canvas.json', 'w'), indent=1, ensure_ascii=False)
