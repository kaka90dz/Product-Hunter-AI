# Analyse de boutiques qui marchent : ce qu'il faut reprendre pour Carnestly — 03/12/2026

Demande de l'utilisateur : « Je veux que tu analyses de nombreuses boutiques qui fonctionnent très bien ».
✅ vérifié · 🔶 estimation / signe indirect · ❓ à vérifier.

## 0. Méthode (comment les boutiques ont été choisies)
1. **Publicités Meta** : dans notre relevé de **48 219 publicités actives en France** (bibliothèque publicitaire Meta),
   on a gardé les sites dont les publicités tournent **depuis longtemps** (3 mois à 1 an et demi). Une marque qui paie
   des publicités pendant des mois gagne probablement de l'argent 🔶 (signe indirect, pas une preuve).
2. **Réputation** : note **Trustpilot** et nombre d'avis (recherche Google, 03/12/2026). Une boutique a été écartée
   si les avis parlent d'arnaque ou si la note est mauvaise.
3. **Visite par un robot** (Playwright, écran de téléphone 390 px, 03/12/2026) : page d'accueil + page du produit
   principal. Pour chaque page : textes, ordre des sections, prix, lots, garanties, FAQ, vidéos, thème Shopify,
   applications. Les captures d'écran ont été regardées une par une.
   Aucune protection contournée : toutes les pages se sont ouvertes normalement (aucun blocage 403/429).

**Écartées** : monflotty.com (avis Trustpilot « site frauduleux »), copensunny.com (2,8/5, 75 % d'avis négatifs),
shopbagit.com (note très négative), eclire.com (2,7/5), autovia-fr.com et kimeo-shop (avis mitigés ou suspects).
Remarque : le site France Verif classe presque toutes ces boutiques « fiabilité douteuse », même celles qui ont plus
de 2 000 avis Trustpilot → ce site n'est pas un bon indicateur.

**Limites** : le robot tourne sur un serveur à l'étranger → 4 boutiques affichent des prix en dollars (on ne les
cite pas). On ne voit ni les ventes réelles, ni le taux de conversion, ni le paiement. Les nombres de clients
affichés par les boutiques (« +260 000 clients ») **ne sont pas vérifiables** : on les rapporte comme des affirmations.

## 1. Les 16 boutiques retenues
| Boutique | Produit principal | Publicités Meta (nombre, plus ancienne encore active) 🔶 | Trustpilot (03/12/2026) | Thème Shopify |
|---|---|---|---|---|
| popbrush.fr | Brosse démêlante, 29,90 € le lot | 34 pubs, ~92 jours | 4/5, 2 725 avis ✅ | **Dawn (gratuit)** |
| lumic.fr | Réglette LED à détecteur, 32,99–37,99 € | 55 pubs (dont page `get.lumic.fr`), ~395 jours | 4/5, 2 989 avis ✅ | non détecté |
| miroclean.co | Chiffon microfibre, **24,90 €** | 95 pubs, ~93 jours, 3,1 M de personnes touchées | 4/5, ~1 480 avis (page de la marque, ancien domaine) ✅ | Skeleton (sur mesure) |
| opsclean.com | Sachet de lessive, 39,90 € | 30 pubs, ~141 jours, 6,9 M | 4/5, 570 avis (chiffre peut-être ancien 🔶) | Impact |
| monpetitcurieux.fr | Feutres acryliques, 29,90 € | 309 pubs, ~92 jours | 4,5/5, 260 avis ✅ | Shrine |
| unikjournal.com | Journal guidé, 29,90 € | 102 pubs, ~159 jours | 4/5, 435 avis ✅ | FullStack |
| maisoncorval.com | Portefeuille RFID, 59 € | 88 pubs, ~183 jours | 4/5, 462 avis ✅ | Focal |
| elenlore.com | Masque de nuit en soie, 49 € | 48 pubs, ~128 jours | 4/5, 345 avis ✅ | Eurus |
| mychillow.fr | Coussin de corps | 30 pubs, ~115 jours | 4/5, 1 245 avis ✅ | FullStack |
| bellutia.com | Chemise infroissable | 348 pubs, ~396 jours | 4/5, 2 436 avis ✅ | Minimog |
| lesdormeurs.com | Couette sans housse | 37 pubs, ~99 jours | 4/5, 176 avis ✅ | Gloow |
| lunex-officiel.com | Couette 2 en 1 | 505 pubs, ~204 jours, 13,5 M | 4/5 (426 avis) mais 3,8 affiché ailleurs 🔶 | Shopfinity |
| relaxdrum.fr | Tambour relaxant | 92 pubs, ~353 jours | 4,5/5, 49 avis ✅ | Shrine PRO |
| safe-pro.co | **Outil d'urgence pour voiture** (seule boutique auto) | 35 pubs vers un « blog sécurité », ~112 jours | 720 avis, très positifs (résumé Trustpilot) ✅ | sur mesure |
| rekt.fr | Chaises gaming (accueil seulement, pas Shopify) | 144 pubs, ~559 jours | 4/5, 100 avis ✅ | — |
| fr.callie.com | Sacs personnalisés (accueil seulement) | 35 pubs, ~401 jours | grosse marque 🔶 | — |

Les 13 premières ont été analysées en détail (accueil + page produit). safe-pro.co n'a pas de version française du
site (sa page produit n'existe pas dans la version que voit notre serveur) ; rekt.fr et callie : accueil seulement.

## 2. Ce que montrent les 13 pages produit (comptage)
| Élément | Combien | Exemples |
|---|---|---|
| **Écran du haut presque toujours pareil** : grande photo (~60 % de l'écran) + vignettes, puis titre, étoiles + nombre d'avis, prix, 3 à 5 avantages cochés, choix du lot, bouton (l'ordre exact varie un peu) | **12/13** | Relax Drum met le titre et le prix au-dessus de la photo |
| **Lots / « achetez plus, payez moins »** | **13/13** | Miroclean : 1 chiffon 24,90 € · « 2+2 offerts » 39,99 € (« le plus vendu ») · « 3+3 » 49,99 € ; Popbrush « 1 achetée = 2 offertes » ; Lumic « 2 achetés = 1 offert » ; Bellutia « 3 + 2 offertes » |
| **Garantie « satisfait ou remboursé » avec un nombre de jours** | **11/13** | 30 j (Popbrush, Ops Clean, Relax Drum), 40 j (Lunex), 60 j (Corval), 90 j (Lumic, Elen Loré), **100 j** (Miroclean, Les Dormeurs) |
| **FAQ en accordéons** | **13/13** (Popbrush : sur sa page d'accueil, qui est aussi une page produit) | voir §3, point 8 |
| **Vidéos** sur la page produit | **10/13** | Les Dormeurs 16, Mon Petit Curieux 15, Miroclean 11 (produit en action, clients) |
| **Rangée de 3–4 pictogrammes de confiance** près du bouton | **au moins 8/13** | Popbrush : support français · paiement sécurisé · livraison gratuite · garantie ; Corval : garantie 12 mois · retour 60 jours · support 7j/7 |
| **Livraison offerte** (souvent « dès X € ») | **13/13** | Miroclean dès 35 €, Elen Loré dès 70 €, Corval dès 80 € |
| **Date de livraison estimée ou délai court mis en avant** | **6/13** | Popbrush « livré entre le sam. 5 et le mar. 8 déc. », Ops Clean « livré en 3 jours », Lunex « chez vous en 6 à 7 jours », Unik « livraison express Colissimo & Chronopost » |
| **Guide de taille / compatibilité / dimensions** | **6/13** | Ops Clean (sachet selon les kg de la machine), Lunex « Quelle taille me faut-il ? », Bellutia « Calculer ma taille », Corval « Quelles sont les dimensions ? », Mon Petit Curieux (« Est-ce que ça traverse le papier des livres Disney ou Hachette ? ») |
| **Comparaison avec le produit ordinaire** | **9/13**, dont 4 en tableau | Ops Clean (contre une lessive classique, en chiffres), Mon Petit Curieux (contre les feutres à alcool), Bellutia « Nos chemises VS les autres », Miroclean (« pourquoi pas une microfibre de supermarché ? ») |
| **« Comment ça marche » en quelques étapes** | **au moins 5/13** | Miroclean « Trois gestes. Pas de produit. C'est tout. », Ops Clean « 1 lessive, 3 étapes », Lumic « installation en 30 secondes » + vidéo, Relax Drum « Comment ça marche », Mon Petit Curieux « Simple comme un feutre » |
| Avis clients sur la page, avec date ou mention « achat vérifié » | **12/13** | Corval, Ops Clean, Elen Loré, Les Dormeurs… |
| Application d'avis détectée | Loox 4, Okendo 1, Yotpo 1, widget Trustpilot 2 | — |
| Outil d'e-mails (Klaviyo 10, Omnisend 1) | **11/13** | fenêtre « réduction surprise » contre l'e-mail |
| **Prix barré** | **10/13** | Popbrush 93,70 € → 29,90 € (« −68 % ») |
| **Compte à rebours de promotion** | **5/13** | Lumic « se termine dans » (minuteur vide), Corval « l'offre se termine dans 11:11:48 », Lunex, Mon Petit Curieux, Unik Journal (Relax Drum en a un autre : la date limite de livraison avant Noël, qui, elle, peut être vraie) |
| **Pression « stock » / « vendu »** | **8/13** | « Plus que quelques pièces » (Corval), « 94 % vendu » (Mon Petit Curieux), « Stock de Noël estimé : 81 % » (Unik), « + de 1 000 couettes vendues cette semaine » (Les Dormeurs), « Aujourd'hui seulement » (Lunex) |
| Texte principal **plus petit que 16 px** sur téléphone (mesure du 1er paragraphe 🔶) | **7/13** | 12,5 px (Chillow), 12,6 px (Elen Loré), 13 px (Corval) |
| Police **Poppins** | **7/13** | la police « par défaut » du dropshipping |
| Moins de 10 produits en ligne | **6/13** | Les Dormeurs 3, Mon Petit Curieux 3, Relax Drum 6, Lumic 7, Corval 8, Bellutia 9 |

## 3. Les 10 éléments à reprendre pour Carnestly (en restant honnête)
1. **L'accueil = la page produit.** Avec un seul produit, le visiteur arrive directement sur le produit (Popbrush,
   Les Dormeurs). Moins de clics, moins de départs.
2. **L'écran du haut dans l'ordre gagnant** : grande image / vidéo → titre clair → prix → 3 à 4 avantages cochés →
   choix → bouton. Tout ce qui compte est visible sans faire défiler.
3. **Un titre « problème → solution » qui fait sourire**, exactement comme notre série vidéo :
   « Faites votre lit. Pas votre housse. » (Les Dormeurs) ; « Vous coloriez une page… et vous gâchez celle du dos. »
   (Mon Petit Curieux) ; « Vous nettoyez. Dix minutes plus tard, les traces sont revenues. » (Miroclean).
   → Pour nous : « Fin du trou noir entre le siège et la console. » Ça confirme la **direction 1 « Le trou noir »**.
4. **Répondre à l'objection du prix de face** : « Plus cher qu'un chiffon de supermarché. Trois fois plus dense
   aussi. » (Miroclean). → « 24,90 € les 2, soit 12,45 € par siège » + ce qu'on récupère (téléphone, clés).
5. **Un choix de lots simple** (13/13 le font). → **1 lot (2 pièces) 24,90 €** · **2 lots, pour 2 voitures : 39,90 €
   (19,95 € le lot)**. Reste estimé pour 2 lots ≈ 0,848 × 39,90 − 2 × 3,76 − 3,90 ≈ **22 €** par commande 🔶 (contre
   ~13,40 € pour 1 lot). Écrit « 19,95 € le lot », **sans faux prix barré**.
6. **Un guide de compatibilité** (6/13) : c'est LA question pour un accessoire auto. → « Mesurez l'espace entre le
   siège et la console : il convient de X à Y cm » ❓ (mesures réelles après l'échantillon) + photo réelle de la mesure.
7. **« Comment ça marche » en 3 gestes avec une vraie vidéo** (glisser, ajuster, c'est fini). La vraie vidéo vient de
   l'échantillon ; les vidéos IA servent à l'humour du « problème », jamais de preuve (nos règles).
8. **Une FAQ qui répond aux peurs** (13/13). Les meilleures osent les questions gênantes : « C'est une fausse
   publicité ? » (Popbrush), « Pourquoi vous plutôt qu'une autre marque ? » (Corval), « Est-ce que la couette rentre
   dans ma machine ? » (Lunex). → Pour nous : airbag latéral, ceinture, sièges chauffants ou électriques, est-ce que
   ça glisse, odeur à l'ouverture, délai réel, retours (réponses vérifiées : tâche 09 de Codex + échantillon).
9. **Une rangée de 4 pictogrammes de confiance… vrais** (au moins 8/13) : paiement sécurisé (Shopify), retours (14 jours
   légaux, ou 30 jours si on décide de l'offrir), service client en français, livraison suivie.
10. **Identité visible et pages légales complètes** : Popbrush affiche son siège social dans le bandeau, Lumic son
    adresse dans le pied de page, Corval un **formulaire de rétractation**. → Pages légales après la micro-entreprise
    (tâche 11 de Codex) ; question à régler : ne pas exposer l'adresse personnelle de l'utilisateur
    (domiciliation ❓).

Bonus utiles : vidéos courtes du produit en action (10/13) ; **avis avec date et photo** quand on en aura de vrais ;
une seule couleur d'accent sur fond clair (Lumic or, Miroclean bleu marine, Popbrush rose) ; un **thème gratuit
suffit** (Popbrush, 2 725 avis Trustpilot, tourne sur Dawn, le thème gratuit de Shopify ✅).

## 4. Les 6 choses à NE PAS copier (illégales, trompeuses ou mauvaises pour la confiance)
| À éviter | Vu chez | Pourquoi |
|---|---|---|
| **Faux prix barré** (« 93,70 € → 29,90 € ») | 10/13 | Toute annonce de réduction doit indiquer le prix réellement pratiqué avant (le plus bas des 30 derniers jours) : article L112-1-1 du Code de la consommation ✅ (Légifrance) |
| **Compte à rebours qui recommence**, « aujourd'hui seulement » | 5/13 | « Déclarer faussement qu'un produit ne sera disponible que pendant une période très limitée » = pratique commerciale trompeuse, article L121-4, 7° du Code de la consommation ✅ (Légifrance). Lumic affiche même un minuteur vide (« --:--:-- ») |
| **Fausse rareté** (« 94 % vendu », « plus que quelques pièces ») | 8/13 | Même logique ; et le client le voit tous les jours sur la pub |
| **Gros chiffres invérifiables et incohérents** | au moins 10/13 | Popbrush affiche sur la même page « 8,7/10 – 3 833 avis », « 4,8/5 – 22 387 avis » et « +17 000 avis vérifiés », alors que Trustpilot en compte 2 725. Les chiffres qui ne collent pas font douter. → Carnestly : 0 avis au départ, puis seulement les vrais, avec la source |
| **« Cadeaux » avec une valeur affichée** (e-book « 9,90 € offert », « 170 € de cadeaux ») | 5/13 | Valeur fictive = même problème que le prix barré 🔶 |
| **Faux média** : les pubs de safe-pro.co renvoient vers un « blog sécurité » au nom d'une page « SafetyFirst 24 » qui est en réalité le vendeur ; peur de l'accident (« Ready – or trapped? ») | 1 (la seule boutique auto) | Manque de transparence 🔶 ; et nos règles interdisent la peur, les faux accidents et les promesses de sécurité |

Autres défauts fréquents à éviter : **fenêtre surgissante qui couvre la page** dès l'arrivée (Ops Clean : quiz
« Débloquez une surprise ») ; **texte trop petit** (7/13 sous 16 px) ; beaucoup de scripts d'applications (jusqu'à 24
sur une page) qui ralentissent le téléphone ; ne pas promettre « Marque française » ou « Fabriqué en France » pour un
produit fabriqué ailleurs.

## 5. Le point faible de Carnestly face à ces boutiques : la livraison
Plusieurs de ces marques expédient depuis la France ou ont un stock en Europe (« livré en 3 jours », « expédié depuis
la Normandie », dates de livraison précises). Avec AliExpress, notre délai sera plus long ❓ (à mesurer au jour près
avec l'échantillon). Ce qu'on peut faire honnêtement :
- afficher le **vrai délai** (« livré entre le X et le Y »), mesuré, plutôt qu'une promesse qu'on ne tient pas ;
- ne **pas** écrire « livraison express » ni « livré avant Noël » sans certitude ;
- la tâche 12 de Codex (avis négatifs de ces boutiques) dira quelles promesses font les mauvais avis.

## 6. Plan de la page produit Carnestly (téléphone, du haut vers le bas)
1. Bandeau : « Service client en français · Retours 14 jours » (seulement ce qui est vrai).
2. Galerie : vraie photo avant / après de l'espace (après l'échantillon) + vidéo de la série, avec la mention
   « Images virtuelles · générées par IA » sur les vidéos IA.
3. Titre : « Cache-espace de siège auto — lot de 2 (conducteur + passager) ».
4. Prix : **24,90 €** · « soit 12,45 € par siège ». Note et nombre d'avis **seulement quand il y en aura**.
5. 3–4 avantages cochés, vérifiés sur l'échantillon (ex. « Plus rien ne tombe entre le siège et la console »).
6. Choix : 1 lot 24,90 € · 2 lots 39,90 € (19,95 € le lot).
7. Bouton « Ajouter au panier » + moyens de paiement + **délai réel**.
8. 4 pictogrammes de confiance (vrais).
9. Accordéons : Compatibilité et mesures · Livraison et retours · Contenu du colis · Entretien.
10. Section « Le problème » (humour, vidéos de la série) → « La solution en 3 gestes » (vraie vidéo).
11. Comparatif honnête : sans cache-espace / avec.
12. FAQ des peurs (airbag, ceinture, sièges chauffants, glisse, odeur).
13. Avis : vide au départ ; appli d'avis plus tard (gratuite si possible ❓).
14. « Qui sommes-nous » simple et vrai ; pied de page avec pages légales et formulaire de rétractation.

## Sources
- Relevé de la bibliothèque publicitaire Meta (publicités actives en France, 48 219 publicités), regroupées par site.
- Trustpilot via recherche Google (Serper), 03/12/2026 : pages `trustpilot.com/review/<site>`.
- Visites des sites le 03/12/2026 (accueil + page produit, téléphone 390 px) ; listes publiques `/products.json`
  des boutiques Shopify (nombre de produits, prix, lots).
- Légifrance : article L112-1-1 du Code de la consommation (annonces de réduction de prix),
  https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044549592 ; article L121-4, 7°,
  https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044224578/ (consultés le 03/12/2026 via la recherche).
- Captures d'écran : gardées hors de GitHub (images appartenant à ces boutiques).
