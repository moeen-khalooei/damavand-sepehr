"""Regenerate the static slide data and optionally a portable HTML document."""
from pathlib import Path
import base64
import json
import mimetypes
import sys

root = Path(__file__).parent
rows = [x.strip().splitlines() for x in (root / 'CONTENT.md').read_text().split('\n## ')[1:]]
for row in rows:
    slug, title = row[0].split(" | ",1)
    row[:1] = [slug, title]
    assert row[-1].startswith("> ") and slug.isascii() and slug.isalpha()
assert rows and len({r[0] for r in rows}) == len(rows)
data = 'const slides=' + json.dumps(rows, ensure_ascii=False, indent=1)
(root / 'slides.js').write_text(data)

if len(sys.argv) > 1:
    def url(path):
        return 'data:' + mimetypes.guess_type(path.name)[0] + ';base64,' + base64.b64encode(path.read_bytes()).decode()
    html = (root / 'index.html').read_text()
    css = (root / 'styles.css').read_text().replace('assets/font.woff2', url(root / 'assets/font.woff2'))
    js = (root / 'app.js').read_text()
    # Embed the same static images used by the public presentation, including gate logos.
    # Public assets only. Never pick up extra files from a presenter’s folder.
    public_images = """
    1509391366360-2e959784a276.jpg 1516937941344-00b4e0337589.jpg aut.jpg
    butia.png digital.jpg far.png gas.jpg meeting.jpg midhco.png
    phdailogo-mini.png sepehr.webp univ.png webinar.jpg
    nww/globe.svg nww/hq.svg nww/iran.svg nww/ministry.svg nww/nww.webp
    nww/public.png nww/robot.svg nww/uganda.svg nww/village.svg
    market/energy.jpg market/energy.svg market/rasmesh.webp market/rasmesh.png
    market/mahaan.jpg market/mahaan.svg market/power.svg market/warm.jpg market/warm.svg
    """.split()
    assets = {name:url(root / 'assets' / name) for name in public_images}
    for name, uri in assets.items():
        html = html.replace(f'src="assets/{name}"',f'src="{uri}"')
    js = 'const embedded=' + json.dumps(assets) + '\n' + js
    html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>'+css+'</style>')
    html = html.replace('<link rel="stylesheet" href="nww.css">', '<style>'+(root / 'nww.css').read_text()+'</style>')
    for name, script in [('slides',data), ('economics',(root / 'economics.js').read_text()), ('nww',(root / 'nww.js').read_text()), ('app',js)]:
        html = html.replace(f'<script src="{name}.js"></script>', '<script>'+script+'</script>')
    Path(sys.argv[1]).write_text(html)
