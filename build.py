"""Regenerate the static slide data and optionally a portable HTML document."""
from pathlib import Path
import base64
import json
import mimetypes
import sys

root = Path(__file__).parent
rows = [x.strip().splitlines() for x in (root / 'CONTENT.md').read_text().split('\n## ')[1:]]
assert len(rows) == 20 and all(r[-1].startswith('> ') for r in rows)
data = 'const slides=' + json.dumps(rows, ensure_ascii=False, indent=1)
(root / 'slides.js').write_text(data)

if len(sys.argv) > 1:
    def url(path):
        return 'data:' + mimetypes.guess_type(path.name)[0] + ';base64,' + base64.b64encode(path.read_bytes()).decode()
    html = (root / 'index.html').read_text()
    css = (root / 'styles.css').read_text().replace('assets/font.woff2', url(root / 'assets/font.woff2'))
    js = (root / 'app.js').read_text()
    assets = {p.name:url(p) for p in (root / 'assets').iterdir()
              if p.stem in js and p.suffix in {'.jpg', '.png', '.webp', '.svg'}}
    js = 'const assets=' + json.dumps(assets) + '\n' + js.replace('assets/${src}', '${assets[src]}')
    html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>'+css+'</style>')
    for name, script in [('slides',data), ('economics',(root / 'economics.js').read_text()), ('app',js)]:
        html = html.replace(f'<script src="{name}.js"></script>', '<script>'+script+'</script>')
    Path(sys.argv[1]).write_text(html)
