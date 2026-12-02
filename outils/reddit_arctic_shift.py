# Récupère des fils Reddit complets (post + commentaires) via l archive publique Arctic Shift.
# Usage : python3 -I outils/reddit_arctic_shift.py fichier_ids.txt sortie.json  (un identifiant de fil par ligne)
# Autorisé par l utilisateur le 02/12/2026 (Reddit bloque le serveur). Rester lent (pauses) : service communautaire.
import json,sys,time,urllib.request,urllib.parse
ids=[l.strip() for l in open(sys.argv[1]) if l.strip()]
out={}
def get(url):
  for i in range(3):
    try:
      return json.load(urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"research-script"}),timeout=60))
    except Exception as e:
      time.sleep(4)
  return None
for i in range(0,len(ids),20):
  d=get("https://arctic-shift.photon-reddit.com/api/posts/ids?"+urllib.parse.urlencode({"ids":",".join(ids[i:i+20]),"fields":"id,title,selftext,subreddit,score,num_comments,created_utc"}))
  for p in (d or {}).get('data') or []: out[p['id']]={'post':p,'comments':[]}
  time.sleep(1.5)
def walk(nodes,acc,depth=0):
  for n in nodes or []:
    dat=n.get('data',n)
    if dat.get('body'): acc.append({'score':dat.get('score'),'depth':depth,'body':dat.get('body')[:1500]})
    rep=dat.get('replies')
    if isinstance(rep,dict): walk(rep.get('data',{}).get('children'),acc,depth+1)
    elif isinstance(rep,list): walk(rep,acc,depth+1)
for pid in list(out):
  d=get("https://arctic-shift.photon-reddit.com/api/comments/tree?"+urllib.parse.urlencode({"link_id":pid,"limit":200}))
  acc=[]; walk((d or {}).get('data'),acc); out[pid]['comments']=acc
  print(pid,out[pid]['post'].get('title','')[:70],'| comments:',len(acc),flush=True)
  time.sleep(1.5)
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
