# Recherche dans la bibliothèque publicitaire Meta (API officielle) : pubs actives en France depuis > 30 jours.
# Jeton injecté par le proxy (Authorization: Bearer proxy-injected). Modifier ad_delivery_date_max (= aujourd'hui - 30 j).
# Jeton : variable d environnement META_AD_LIBRARY_TOKEN (Codex : Secrets), sinon injecté par le proxy (Claude).
import json, time, urllib.parse, urllib.request, os, sys
TERMS=["livraison offerte","satisfait ou remboursé","stock limité","offre limitée","-50%","paiement en 3x","rupture de stock","astuce","gadget","révolutionnaire","fini les","adieu","commandez maintenant","indispensable"]
FIELDS="id,page_id,page_name,ad_delivery_start_time,ad_creative_link_titles,ad_creative_bodies,ad_creative_link_captions,eu_total_reach,ad_snapshot_url,publisher_platforms"
proxy=urllib.request.ProxyHandler()  # uses env HTTPS_PROXY
opener=urllib.request.build_opener(proxy)
out={}
for term in TERMS:
    params={"search_terms":term,"ad_reached_countries":"['FR']","ad_active_status":"ACTIVE","ad_delivery_date_max":"2026-10-31",
            "ad_type":"ALL","fields":FIELDS,"limit":"200","languages":"['fr']"}
    url="https://graph.facebook.com/v21.0/ads_archive?"+urllib.parse.urlencode(params)
    n=0
    for page in range(4):
        req=urllib.request.Request(url,headers={"Authorization":"Bearer "+__import__("os").environ.get("META_AD_LIBRARY_TOKEN","proxy-injected")})
        try: d=json.load(opener.open(req,timeout=90))
        except Exception as e: print(term,'ERR',e); break
        for a in d.get('data',[]):
            a['_term']=term; out[a['id']]=a; n+=1
        url=d.get('paging',{}).get('next')
        if not url: break
        time.sleep(1)
    print(f"{term:25} {n} pubs", flush=True)
json.dump(list(out.values()),open('ads_fr.json','w'),ensure_ascii=False)
print('total unique', len(out))
