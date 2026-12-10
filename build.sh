#!/bin/sh
# Rebuilds index.html by inlining src/game.js into its <script> block.
set -e
cd "$(dirname "$0")"
node --check src/game.js
python3 - <<'P'
import re
s=open('index.html').read();js=open('src/game.js').read()
s=re.sub(r'<script>\n\{.*?\n\}\n</script>', lambda m:'<script>\n'+js+'</script>', s, flags=re.S)
open('index.html','w').write(s);print('built index.html')
P
