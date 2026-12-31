from pathlib import Path
import json
rows=[x.strip().splitlines() for x in Path('CONTENT.md').read_text().split('\n## ')[1:]]
assert len(rows)==29
Path('slides.js').write_text('const slides='+json.dumps(rows,ensure_ascii=False,indent=1))
