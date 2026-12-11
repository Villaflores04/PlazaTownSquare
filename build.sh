#!/bin/sh
# Rebuilds the game from src/:
#   index.html         Claude artifact / single-file version (src/game.js inlined)
#   public/index.html  Cloudflare version (same, plus src/net-cloudflare.js for online play)
set -e
cd "$(dirname "$0")"
node --check src/game.js
for f in src/realms*.js src/whisp.js; do node --check "$f"; done
node --check src/net-cloudflare.js
node --check server/worker.js 2>/dev/null || node --input-type=module --check < server/worker.js
python3 - <<'P'
import re, os
s=open('index.html').read();js=open('src/game.js').read();net=open('src/net-cloudflare.js').read()
import glob
RF=['src/realms.js','src/realms_art.js','src/realms_story.js','src/realms_maps.js','src/whisp.js']
add=''.join('\n'+open(f).read()+'\n' for f in RF if os.path.exists(f))
MK='/* ---------- registry, lands and crops (shared data) ---------- */'
assert js.count(MK)==1
js=js.replace(MK,add+MK)
s=re.sub(r'<script>\n\{.*?\n\}\n</script>', lambda m:'<script>\n'+js+'</script>', s, flags=re.S)
open('index.html','w').write(s);print('built index.html')
i=s.index('<script>\n{')
os.makedirs('public',exist_ok=True)
open('public/index.html','w').write(s[:i]+'<script>\n'+net+'</script>\n'+s[i:]);print('built public/index.html')
P
