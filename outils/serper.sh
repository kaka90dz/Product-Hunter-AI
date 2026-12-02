#!/bin/bash
# Recherche Google via l'API Serper (google.serper.dev). Gratuit : crédits offerts à l'inscription.
# Usage : outils/serper.sh FICHIER_SORTIE "requête" [pays=us] [langue=en]
#   ex. : outils/serper.sh /tmp/res.txt "site:reddit.com dropshipping agent" fr fr
# Clé : variable d'environnement SERPER_API_KEY (Codex : Secrets), sinon injectée par le proxy (Claude).
out=$1; q=$2; gl=${3:-us}; hl=${4:-en}
key=${SERPER_API_KEY:-proxy-injected}
body=$(python3 -c 'import json,sys; print(json.dumps({"q":sys.argv[1],"gl":sys.argv[2],"hl":sys.argv[3],"num":10}))' "$q" "$gl" "$hl")
tmp=$(mktemp)
curl -s -m 60 -X POST "https://google.serper.dev/search" -H "X-API-KEY: $key" -H "Content-Type: application/json" -d "$body" -o "$tmp"
python3 - "$tmp" "$q" >> "$out" <<'PY'
import json,sys
try: d=json.load(open(sys.argv[1]))
except Exception: print("ERR",sys.argv[2]); sys.exit()
if 'organic' not in d: print("ERR",sys.argv[2],json.dumps(d)[:200]); sys.exit()
print(f"\n## {sys.argv[2]}")
for r in d.get('organic',[])[:10]:
    print(f"- {r.get('title','')[:90]} | {(r.get('snippet') or '').strip()[:300]} | {r.get('date','')} | {r.get('link','')}")
PY
rm -f "$tmp"
