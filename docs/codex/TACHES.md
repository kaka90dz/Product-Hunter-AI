# Tâches pour Codex

## État des tâches (tenu à jour par Claude)
| Tâche | Statut | Pull request |
|---|---|---|
| 01 — Recherche complémentaire | ✅ Fait | #1 fusionnée |
| 02 — Recherche indépendante | ✅ Fait | #2 fusionnée par Claude (03/12) |
| 03 — Produits format Wistful Paws | ✅ Fait | #3 fusionnée |
| 04 — Sécurité Ootto + skills en français | ✅ Fait (commencé avant la pause) | #5 fusionnée par Claude (03/12) |
| 05 — Sécurité collections de skills | ✅ Fait | #4 fusionnée |
| 06 — Produits vendus avec des vidéos 100 % IA (comptes) | ✅ Fait, partiel (arrêté à la pause) | #5 fusionnée par Claude (03/12) |
| 07 — Étiquetage IA + avis « main + objet » | ✅ Fait (+ plan organique 100 % IA) | #5 fusionnée par Claude (03/12) |
| 08 — Conditions de fal.ai et kie.ai (paiement à la seconde) | ✅ Fait | #7 fusionnée (par l'utilisateur, 03/12) |
| 09 — Cache-espace : défauts, plaintes, airbag, compatibilité | ✅ Fait | #6 fusionnée par Claude (03/12) |
| 10 — Sons libres de droits + relecture juridique des 3 scripts | ⏳ À faire (priorité 4) | — |
| 11 — Boutique : médiateur, pages légales, DSers, prix Shopify en euros | ⏳ À faire (priorité 3) | — |
| 12 — Boutiques modèles : avis négatifs + pages de règles | ⏳ À faire (priorité 6) | — |
| 13 — Relecture juridique des textes de la boutique en ligne (mise à jour 06/12) | ✅ Fait ; à appliquer avant la première vente (liste dans le livrable) | #14 fusionnée (par l'utilisateur, 06/12) |
| 14 — Images IA de la boutique (fidèles au produit) | ✅ Fait (2e essai, une pièce par image) ; mis en ligne par Claude le 05/12 | #9 fusionnée (blocage), #12 fusionnée par Claude (05/12) |
| 15 — Audit de la boutique en ligne (textes + conversion), avec les mêmes skills que Claude | ✅ Fait (1er essai bloqué sur BLOOPI, puis repris sur Carnestly) ; croisé et appliqué en partie par Claude (doc 07 §9) | #10 et #11 fusionnées (par l'utilisateur) |
| 16 — Images IA : mesures (une pièce) + 3 images de pose | ✅ Fait ; mis en ligne par Claude le 06/12 | #13 fusionnée par Claude (06/12) |
| 17 — Outils photo IA à crédits gratuits + pop-up e-mail conforme (RGPD, sans fausse urgence) | ⏳ À faire (priorité 2) | — |
| 18 — Version test « qui triche » : chaque technique face à la loi + ce qu'elle rapporte vraiment | ⏳ À faire (priorité 1) | — |

## Consigne « Fais les tâches en attente » (prompt universel)
Quand l'utilisateur écrit seulement « Fais les tâches en attente » (ou mentionne `@codex` avec cette phrase) :
1. Lis `AGENTS.md`, puis ce fichier.
2. Fais **une seule tâche : la tâche ⏳ de plus haute priorité** (priorité 1 d'abord), pour économiser tes crédits
   d'utilisation (limites de 5 heures et de la semaine). Les tâches ⏸ en pause ne se font pas.
3. Une branche `codex/<nom indiqué dans la tâche>` et une pull request ; une ligne à la fin de `PROGRESS.md`.
   Reste bref : livrable court, pas de recherche au-delà du budget Serper de la tâche.
4. Ne modifie pas ce tableau (c'est Claude qui le met à jour après avoir relu ton travail).
5. Si une tâche est impossible (clé absente, site bloqué), livre ce que tu as pu faire et explique ce qui manque.

## Tâche 01 — Recherche produit complémentaire (sources que Claude n'utilise pas) — 02/12/2026

**Contexte.** Claude analyse la bibliothèque publicitaire Meta (plus de 50 000 pubs françaises), la réputation des
boutiques (Google/Trustpilot) et Reddit (archive Arctic Shift). Ce qu'il lui manque : les **listes de meilleures
ventes** et ce qui marche **en organique** sur les réseaux.

**Ce que tu dois faire.**
1. Repérer **20 à 30 produits physiques** qui se vendent visiblement bien en France ou au Canada en ce moment, à partir
   de sources publiques que tu peux consulter sans contourner de blocage, par exemple :
   - classements « Meilleures ventes » / « Nouveautés » d'Amazon.fr et Amazon.ca (catégories : maison, cuisine,
     rangement, auto, bricolage, jardin, sport, voyage, loisirs créatifs) ;
   - articles et vidéos « TikTok m'a fait acheter » / « produits viraux » en français (2026) ;
   - boutiques fiables qui vendent un produit phare.
2. Pour chaque produit : lien de la source + date, prix constaté, **présence ou non chez Action / Lidl / Gifi /
   Decathlon** (avec prix), au moins **une boutique fiable** qui le vend (nom + note et nombre d'avis), coût
   AliExpress approximatif si accessible, et pourquoi il se filme bien avec les mains.
3. **Éliminer** tout produit exclu par `AGENTS.md` et toute boutique douteuse.
4. Noter chaque produit sur 100 avec les critères de `AGENTS.md` et donner un **top 10**.

**Livrable.** `docs/codex/RECHERCHE_CODEX_01.md` : tableau (produit · note · sources · prix · discount · vendeur
fiable · marge estimée · vidéo) + top 10 + liste des sources que tu n'as pas pu consulter (et pourquoi).
Puis une ligne dans `PROGRESS.md` et une pull request. Claude croisera ton top 10 avec ses données Meta et Reddit.

## Tâche 02 — Recherche produit complète et indépendante, avec les outils (02/12/2026)

**But.** Refaire une recherche produit **de A à Z, en parallèle de Claude**, pour comparer ensuite les deux résultats.
Pour rester indépendant : **ne lis pas** `docs/RECHERCHE_STRICTE_2026-12-02.md` ni `docs/RECHERCHE_PRODUITS_2026-11-30.md`
avant d'avoir terminé ton classement (tu peux lire `PROGRESS.md` pour la liste des produits déjà écartés et pourquoi).

**Critères** : ceux d'`AGENTS.md`, en particulier : se vend **déjà bien chez des concurrents fiables** (pubs actives
depuis longtemps + réputation vérifiée), pas personnalisé, pas de catégorie exclue, pas moins cher chez
Action/Lidl/Gifi/Decathlon, problème visible démontrable avec les mains (vidéo hybride : vraie démo + IA), marge.

**Outils** (voir `AGENTS.md`) : `outils/meta_ads_fr.py` (adapter les mots-clés et `ad_delivery_date_max` = aujourd'hui
− 30 jours), `outils/serper.sh`, `outils/reddit_arctic_shift.py`, `outils/aliexpress_fr.js`.
**N'utilise pas Undercart ce mois-ci** (quota gratuit presque épuisé). Serper : 300 requêtes maximum pour cette tâche.
Si une clé ou un accès manque, note-le et continue avec le reste.

**Méthode suggérée** : 1) pubs Meta FR actives depuis ≥ 90 jours, regroupées par boutique ; 2) produits physiques
seulement ; 3) réputation de chaque boutique (Trustpilot, Avis Vérifiés, sites de vérification) ; 4) prix discount ;
5) coût AliExpress ; 6) avis réels sur Reddit (commentaires) ; 7) note sur 100.

**Livrable.** `docs/codex/RECHERCHE_CODEX_02.md` : top 10 avec, pour chacun, preuves datées (pubs, réputation, prix,
discount, coût, Reddit), marge 🔶, idée de vidéo hybride, et la liste de ce que tu n'as pas pu vérifier.
Puis une ligne dans `PROGRESS.md`, branche `codex/recherche-02`, pull request.

## Tâche 03 — Trouver des produits adaptés au « format Wistful Paws » (02/12/2026)

**Contexte.** L'utilisateur veut reproduire la méthode du compte Instagram **@wistfulpaws.usa** (analyse de Claude :
`docs/ANALYSE_WISTFUL_PAWS.md`, à lire d'abord) : vidéos courtes très probablement générées par IA, même geste de
main avec le produit dans des décors variés, texte « mème » en haut (« POV: … », « Babe stop buying… / Me: »),
« commente un mot pour recevoir le lien », boutique à un seul produit avec lot de 2–3. Leur produit (masque de chat
façon Grinch) est **exclu pour nous** (animaux + personnage protégé). Claude s'occupe de la méthode vidéo ; **toi,
trouve le produit**.

**Ce que tu dois faire.**
1. Trouver **10 à 15 produits physiques** qui marchent avec ce format : **effet visible ou drôle en 2 secondes dans
   une main**, cadeau ou achat d'impulsion à 20–35 €, pas personnalisé, pas d'animal, pas électrique, pas santé /
   cosmétique / bébé, pas de personnage ou marque protégés.
2. Preuves de viralité, datées : nombre de publications des pages TikTok « discover » ou hashtags trouvées via
   `outils/serper.sh` (ex. requête `site:tiktok.com/discover <produit>`), comptes Instagram/TikTok qui vendent ce
   produit en organique avec leurs vues quand elles sont visibles dans les extraits, pubs Meta FR (`outils/meta_ads_fr.py`).
3. Pour chacun : vendeurs fiables (réputation), présence Action/Lidl/Gifi/Decathlon, coût AliExpress si accessible,
   saisonnalité (pense **Saint-Valentin 14/02/2027** et **fête des mères 30/05/2027**), et **une idée de vidéo** au
   format (texte mème en français + geste de main réel).
4. Classer et noter sur 100 (critères d'`AGENTS.md` + adaptation au format).

**Livrable.** `docs/codex/RECHERCHE_CODEX_03.md` (top 10, preuves, idées de vidéos, ce qui n'a pas pu être vérifié),
une ligne dans `PROGRESS.md`, branche `codex/recherche-03`, pull request. Serper : 200 requêtes maximum.

## Tâche 04 — Deuxième avis sécurité + adaptation française de skills (02/12/2026)

**Contexte.** L'utilisateur a proposé le dépôt public https://github.com/Ootto-AI/claude-content-skills. Claude l'a
relu (avis : prudent mais utilisable en partie) et a copié 8 skills dans `.claude/skills/` (voir
`.claude/skills/_ootto/README.md`). **Ne lis pas l'avis de Claude dans `PROGRESS.md` avant d'avoir fini le tien.**

**Ce que tu dois faire.**
1. **Relecture de sécurité indépendante** du dépôt (sans rien exécuter d'autre que la lecture) : scripts, fichiers
   d'installation, liens externes, consignes dangereuses (aspiration avec cookies, contournement de blocage,
   collecte de secrets, consignes cachées). Verdict clair : sûr / sûr avec réserves / à éviter, skill par skill.
2. **Adapter en français** pour notre projet, dans `docs/codex/skills_fr/` (pas dans `.claude/skills/`) :
   `reel-analyzer`, `viral-hook-writer`, `on-screen-text-writer`, `cta-writer`. Ajouter nos règles : produits physiques
   en dropshipping, vidéos avec les mains + IA étiquetée, pas de faux témoignage ni de fausse urgence, textes français
   (France et Québec), « commente un mot pour recevoir le lien ».

**Livrable.** `docs/codex/SECURITE_OOTTO.md` + les 4 fichiers adaptés, une ligne dans `PROGRESS.md`, branche
`codex/skills-04`, pull request.

## Tâche 05 — Relecture de sécurité de collections de skills GitHub (02/12/2026)

**Contexte.** Claude a repéré des collections de skills utiles (voir `docs/SKILLS_ET_CONNECTEURS.md` § 3). Avant de
les installer, il faut une relecture indépendante, ton point fort (lecture de code).

**Ce que tu dois faire** (lecture seulement, ne rien exécuter) pour : `sergebulaev/instagram-skills`,
`sergebulaev/tiktok-skills`, `coreyhaines31/marketingskills`.
1. Sécurité : scripts, installateurs, appels réseau, collecte de secrets, aspiration avec cookies, consignes cachées.
2. Utilité pour notre projet (dropshipping, vidéos organiques avec les mains + IA, France/Québec) : quels skills
   garder, lesquels ignorer, et pourquoi.
3. Verdict par dépôt : sûr / sûr avec réserves / à éviter.

**Livrable.** `docs/codex/SECURITE_SKILLS_05.md`, une ligne dans `PROGRESS.md`, branche `codex/skills-05`,
pull request. Ne copie rien dans `.claude/skills/` : Claude installera après validation par l'utilisateur.

## Tâche 06 — Bibliothèque de comptes qui vendent avec des vidéos IA (03/12/2026)

**Contexte.** L'utilisateur trouve des comptes qui vendent un produit grâce à des vidéos IA en organique. Claude a
analysé **Wistful Paws** (`docs/ANALYSE_WISTFUL_PAWS.md`) et **Pluxy** (`docs/ANALYSE_PLUXY.md`). Il faut plus de
modèles pour choisir le bon format et le bon produit.

**Ce que tu dois faire.**
1. Trouver **10 autres comptes** Instagram/TikTok/Facebook (France, Espagne, Québec, États-Unis…) qui vendent **un
   produit physique** avec des vidéos manifestement IA, en organique, avec lien vers une boutique. Sources : extraits
   Google via `outils/serper.sh` (ex. `site:instagram.com "comment" "link" reel <produit>`), pages TikTok « discover ».
   N'ouvre pas Instagram/TikTok avec un robot ; pas de téléchargement de vidéos.
2. Pour chacun : nom du compte, produit, boutique (lien), prix et offre, abonnés et vues visibles dans les extraits
   (datés), **format de vidéo** (humour/geste répété, mini-sketch problème→solution, objet qui parle, avant/après…),
   appel à l'action, réputation de la boutique, et si le produit respecte nos exclusions (`AGENTS.md`).
3. Classer les **formats** du plus efficace au moins efficace (avec les chiffres visibles) et dire quels produits non
   exclus pourraient être vendus avec le meilleur format.

**Livrable.** `docs/codex/COMPTES_IA_06.md`, une ligne dans `PROGRESS.md`, branche `codex/comptes-06`, pull request.
Serper : 150 requêtes maximum.

**Mise à jour du 03/12/2026 (priorité 1).** L'utilisateur veut d'abord **le produit**, vendable avec des vidéos
**100 % IA**. Lis `docs/RECHERCHE_100IA_2026-12-03.md` (règles + produits déjà écartés : déguisements pour chat,
peignoir chien, siège auto chien ; sac de couchage chat non validé). La catégorie **animaux est rouverte** (D12).
Pour chaque produit trouvé chez ces comptes, ajoute : prix chez Zooplus / Maxi Zoo / Decathlon / Action / Gifi,
coût AliExpress si visible, et le calcul « reste par vente » d'`AGENTS.md`. Termine par **3 produits maximum** qui
passent tous les critères (ou « aucun », si c'est le cas).

## Tâche 07 — Conditions d'utilisation et mode d'emploi de l'outil vidéo IA (mise à jour 03/12/2026)

**Contexte.** L'utilisateur accepte maintenant un **outil vidéo IA payant** (décision D10 dans `DECISIONS.md`). Claude
a déjà comparé les prix et les fonctions dans `docs/OUTILS_VIDEO_IA.md` (à lire d'abord) : **Kling Standard**
conseillé (Motion Control), **Beeble Creator** (SwitchX) en repli. **Ne refais pas ce comparatif.** Ta part :

1. **Conditions d'utilisation** de Kling (kling.ai) et de Beeble (beeble.ai) : à qui appartiennent les vidéos,
   usage commercial selon la formule, utilisation de nos vidéos pour entraîner leurs modèles, pays de stockage des
   données, renouvellement automatique, résiliation, remboursement, expiration des crédits. Citer l'article, le lien
   et la date de lecture.
2. **Étiquetage IA** : ces outils ajoutent-ils un filigrane visible ou invisible, ou des métadonnées C2PA (qui
   déclenchent l'étiquette « Infos IA » d'Instagram / TikTok) ? Ce que nous devons écrire nous-mêmes selon Meta,
   TikTok, l'AI Act (article 50) et la loi influence du 09/06/2023 (« Images virtuelles »).
   **Ajout du 03/12/2026** : ce que Meta et TikTok disent **officiellement** de la diffusion (portée) des contenus
   étiquetés IA — pages d'aide ou annonces officielles seulement ; les témoignages Reddit sont déjà lus par Claude
   (`docs/AI_UGC_REDDIT.md`, ne pas les refaire).
3. **Avis d'utilisateurs** sur Kling Motion Control quand **une main manipule un objet** : l'objet change-t-il
   d'aspect ? Reddit via `outils/reddit_arctic_shift.py`, sans relire les fils déjà lus par Claude (liste dans
   `docs/OUTILS_VIDEO_IA.md`).
4. ~~Mode d'emploi de l'application Kling~~ : **supprimé le 03/12/2026** (Claude pilotera Kling par l'API de fal.ai).
   Point 1 réduit à **Kling** seulement (Beeble n'est plus qu'un plan B).

**Livrable.** `docs/codex/OUTILS_VIDEO_07.md`, une ligne dans `PROGRESS.md`, branche `codex/outils-07` (ou le lot du
jour), pull request. Serper : 80 requêtes maximum. Ne crée aucun compte, ne génère aucune vidéo, ne paie rien.

## Tâche 08 — Conditions de fal.ai et kie.ai (paiement à la seconde) (03/12/2026)

**Contexte.** L'utilisateur veut payer la vidéo IA **à la seconde** via fal.ai ou kie.ai (Kling Motion Control par
API, piloté par Claude). Claude a comparé les **prix** dans `docs/OUTILS_VIDEO_IA.md` § 4 (à lire d'abord, ne pas le
refaire). Ta part, en lisant les pages officielles (conditions, FAQ, pages des modèles) :
1. **fal.ai** : badge « Commercial use » sur les modèles Kling Motion Control v2.6 et v3 standard **déjà vérifié par
   Claude le 03/12/2026 ✅** (ne pas refaire). Reste : montant minimum de recharge, remboursement, expiration des crédits (365 jours ?), ce que deviennent nos
   fichiers envoyés (vidéo de nos mains) : liens publics par défaut, durée de conservation, réglage pour les rendre
   privés, utilisation pour l'entraînement.
2. **kie.ai** : société exploitante, pays, revendeur **autorisé** de Kling ou non (preuve), droits commerciaux sur les
   vidéos, remboursement, conservation des fichiers ; lecture de tous les avis Trustpilot (note 2,3/5 le 03/12/2026)
   et des plaintes sur Reddit : verdict fiable / risqué.
3. Conclusion : fal.ai et kie.ai sont-ils acceptables avec nos règles (`AGENTS.md`) ? Lequel, et avec quelles
   précautions ?

**Livrable.** `docs/codex/PAIEMENT_SECONDE_08.md`, une ligne dans `PROGRESS.md`, branche `codex/fal-kie-08` (ou le
lot du jour), pull request. Serper : 60 requêtes maximum. Ne crée aucun compte, ne génère rien, ne paie rien.

## Tâche 09 — Cache-espace : défauts, plaintes, airbag et compatibilité (03/12/2026, priorité 1)

**Contexte.** L'utilisateur a choisi le **cache-espace de siège (lot de 2)** (D13). Claude a choisi les annonces
AliExpress pour l'échantillon (`docs/FOURNISSEUR_CACHE_ESPACE.md`) et prépare les vidéos. **Ta part** : savoir ce
qui déçoit les acheteurs et ce qui peut être dangereux, **avant** d'écrire la fiche et de vendre.
1. **Plaintes et défauts** des cache-espaces : avis Amazon / Leroy Merlin / CAA-Québec visibles dans les extraits
   Google (`outils/serper.sh`), Reddit (`outils/reddit_arctic_shift.py`, sans relire les 71 fils déjà lus : voir
   `docs/RECHERCHE_STRICTE_2026-12-02.md`). Classer : ne tient pas, trop épais / trop fin, gêne le siège, gêne la
   ceinture, odeur, tombe en morceaux, voitures où ça ne va pas.
2. **Sécurité** : certaines voitures récentes ont un **airbag central** entre les deux sièges avant, ou des capteurs
   dans le siège. Un cache-espace peut-il gêner ? Que disent les constructeurs, la NHTSA, l'UTAC, CAA-Québec ou des
   tests ? Liste des modèles concernés si trouvée. Et la **boucle de ceinture** : risque de la cacher ?
3. **Réponses à préparer** pour la fiche produit (FAQ) et les objections à traiter dans les vidéos.

**Livrable.** `docs/codex/CACHE_ESPACE_09.md`, une ligne dans `PROGRESS.md`, branche `codex/cache-espace-09`, pull
request. Serper : 80 requêtes maximum. Ne commande rien, ne publie rien.

## Tâche 10 — Sons libres de droits + relecture juridique des 3 scripts (03/12/2026, priorité 3)

**Contexte.** Claude a écrit les 3 premiers scripts vidéo du cache-espace (`docs/SCRIPTS_VIDEOS_CACHE_ESPACE.md`, à
lire d'abord) : sans voix, avec bruitages + musique, mention « Images virtuelles · générées par IA ». Claude prépare
la génération des images (fal.ai). **Ta part** (ne réécris pas les scripts) :
1. **Sons** : où trouver **musique et bruitages utilisables gratuitement pour une boutique** (compte professionnel)
   dans des Reels Instagram et des TikTok : bibliothèque de sons de Meta, bibliothèque commerciale de TikTok, sons
   de CapCut, autres banques gratuites. Pour chacune : licence (usage commercial oui/non, attribution), lien, date.
   Dire ce qui est **interdit** à un compte professionnel (musiques populaires).
2. **Relecture juridique des 3 scripts** (droit français, 2026) : publicité automobile et sécurité routière
   (recommandation de l'ARPP sur l'automobile : peut-on montrer une main qui quitte le volant, même comme exemple à
   ne pas suivre ?), allégations de sécurité, mentions IA (loi influence art. 5, AI Act art. 50), prix affiché.
   Pour chaque problème : la règle (texte + lien + date) et **la correction proposée** pour le plan concerné.

**Livrable.** `docs/codex/SONS_ET_RELECTURE_10.md`, une ligne dans `PROGRESS.md`, branche `codex/scripts-10`, pull
request. Serper : 60 requêtes maximum. Ne crée aucun compte, ne télécharge aucun son, ne publie rien.

## Tâche 11 — Boutique : médiateur, pages légales, DSers, prix Shopify en euros (03/12/2026, priorité 5)

**Contexte.** L'utilisateur veut créer la boutique Carnestly dès maintenant. Claude construit la boutique (produit,
pages, menu : voir `docs/boutique/00_CREATION_BOUTIQUE.md`, à lire d'abord). **Ta part** : ce qu'il faut pour
**ouvrir légalement** la boutique, sans rien acheter ni créer de compte.
1. **Médiateur de la consommation** (obligatoire pour vendre en ligne en France) : liste officielle des médiateurs
   agréés (CECMC / economie.gouv.fr), 3 à 5 médiateurs adaptés à une micro-entreprise de vente en ligne, **prix
   d'adhésion** relevé sur leur site (lien + date), démarches.
2. **Relecture de `docs/boutique/03_PAGES_LEGALES.md`** avec les sources officielles (economie.gouv.fr, DGCCRF,
   Légifrance) : ce qui manque ou est faux, avec la règle et la correction ; texte officiel de l'encadré « garantie
   légale de conformité » (décret n° 2022-946) avec son lien.
3. **DSers** : version gratuite (limites, nombre de produits / commandes), conditions, avis de fiabilité.
4. **Prix Shopify en euros pour la France** (forfait Basic au mois et à l'année, frais de carte), page officielle
   en français. Claude n'a vu que les prix en dollars (3 jours gratuits, puis 1 $/mois pendant 3 mois, Basic 29 $/mois
   en paiement annuel, le 03/12/2026).

**Livrable.** `docs/codex/BOUTIQUE_LEGAL_11.md`, une ligne dans `PROGRESS.md`, branche `codex/boutique-11`, pull
request. Serper : 60 requêtes maximum. Aucune donnée personnelle dans le dépôt. Ne crée aucun compte, ne paie rien.

## Tâche 12 — Boutiques modèles : avis négatifs et pages de règles (mise à jour 03/12/2026, priorité 6)

**Changement du 03/12/2026.** Claude analyse lui-même les **pages d'accueil et pages produit** de 17 boutiques qui
marchent (`docs/boutique/05_ANALYSE_BOUTIQUES.md`, à lire d'abord ; ne refais pas ce travail). **Ta part,
complémentaire** : ce que Claude ne regarde pas.
1. **Avis négatifs** : pour 8 de ces boutiques (choisis celles notées 4/5 ou plus avec le plus d'avis : popbrush.fr,
   lumic.fr, miroclean.co, mychillow.fr, bellutia.com, opsclean.com, unikjournal.com, maisoncorval.com), lis les avis
   **1 et 2 étoiles** récents sur Trustpilot (page publique, sans compte). Classe les plaintes : délai de livraison,
   produit différent des photos, qualité, service client, remboursement, prix barré / promo trompeuse, autre. Donne
   le nombre d'avis lus et 2 citations courtes par boutique, avec la date.
2. **Pages de règles** de ces mêmes boutiques : livraison (délai annoncé, pays d'expédition s'il est dit), retours
   (jours, qui paie le retour), mentions légales (société, pays), médiateur de la consommation cité ou non, contact
   (e-mail, téléphone, adresse). Lien + date.
3. Conclure : **5 promesses que Carnestly peut tenir** (avec notre délai AliExpress réel ❓) et **5 erreurs** qui font
   les mauvais avis.

**Livrable.** `docs/codex/BOUTIQUES_AVIS_12.md`, une ligne dans `PROGRESS.md`, branche `codex/boutiques-12`, pull
request. Serper : 40 requêtes maximum. Ne crée aucun compte, n'achète rien, ne laisse aucun avis. Si une page renvoie
403/429 ou une vérification anti-robot : note-le et passe à la suivante.

## Tâche 13 — Relecture juridique des textes de l'aperçu Carnestly (03/12/2026, priorité 4 depuis le 04/12)

**Contexte.** Claude a construit l'aperçu de la boutique (design « Le trou noir ») et a écrit **tous les textes
affichés** dans `docs/boutique/06_DESIGN_APERCU.md` §4 (à lire d'abord). L'aperçu est protégé par mot de passe : tu
n'as pas besoin de le voir, ne cherche pas son adresse. **Ta part, complémentaire** : Claude a construit, toi tu
contrôles.
1. Pour **chaque phrase** du §4 : est-elle une promesse vérifiable ? Classe-la ✅ (vraie quel que soit le fournisseur),
   🔶 (à confirmer avec l'échantillon ou le fournisseur) ou ❌ (risquée : à reformuler). Pour chaque ❌, propose une
   phrase de remplacement.
2. Vérifie sur Légifrance / economie.gouv.fr / DGCCRF (lien + date) : le « 9,90 € d'économie par rapport à 2 × 1 lot »
   (réduction de prix ou simple prix dégressif ?), « 14 jours pour changer d'avis » (droit de rétractation :
   point de départ, qui paie le retour, ce qui doit être écrit), « Paiement sécurisé », « Livraison avec numéro de
   suivi ».
3. Liste des **informations obligatoires avant l'achat** pour une vente en ligne en France (identité du vendeur,
   prix TTC, frais et délai de livraison, rétractation, garantie légale de conformité, médiateur…) et dis
   lesquelles manquent dans le §4 et le §3 du doc 06.

**Ajout du 04/12/2026 (promos de la version 2).** Lis aussi `docs/boutique/07_AMELIORATION_BOUTIQUE.md` §6.
4. Vérifie (Légifrance / economie.gouv.fr / CNIL, lien + date) : « Le 2e lot à 15 € » (prix dégressif : règles
   d'affichage), « Livraison offerte » (conditions à écrire), le code −10 % contre l'e-mail (texte d'accord et
   désinscription exigés par la CNIL, réduction sur le prix réel), l'affichage des logos de paiement.

**Mise à jour du 06/12/2026 (priorité 1).** La boutique est maintenant **en ligne** et ses textes ont changé : le
doc 06 §4 est dépassé. Relis à la place la **boutique publiée** (adresse publique dans la tâche 15 ; textes et
décisions dans `docs/boutique/07_AMELIORATION_BOUTIQUE.md` §8 à §10 et ton audit `docs/codex/boutique/AUDIT_15.md`,
pour ne pas refaire le classement des promesses). Concentre-toi sur les points 2 à 4 (vérification sur Légifrance /
economie.gouv.fr / DGCCRF / CNIL, lien + date) et ajoute : l'étiquette « Image virtuelle · générée par IA » sur les
images IA suffit-elle (règles françaises et européennes sur les contenus générés par IA, et règles de Meta/TikTok
pour les publicités) ? Livre la liste exacte de ce qui **manque** sur le site avant la première vente.

**Livrable.** `docs/codex/RELECTURE_APERCU_13.md`, une ligne dans `PROGRESS.md`, branche `codex/apercu-13`, pull
request. Serper : 20 requêtes maximum. Ne modifie aucun autre fichier, n'achète rien, ne crée aucun compte.

## Tâche 14 — Images IA de la boutique, fidèles au produit (04/12/2026, priorité 2)

**Contexte.** Claude a refait la page d'achat avec les photos du fabricant (`docs/boutique/07_AMELIORATION_BOUTIQUE.md`,
à lire d'abord, et `docs/boutique/maquette/carnestly.html`). Il manque des images **à nous** : une photo « café » sur
fond blanc, des images d'ambiance, une grande image pour ordinateur. **Ta part, complémentaire** : Claude fait le
code et la boutique, toi tu fais les images avec ton outil de génération d'images (inclus dans l'abonnement ChatGPT).
Les photos de référence du produit **ne sont pas dans le dépôt** (dépôt public) : l'utilisateur les joint à ta
demande. Sans photo jointe, arrête-toi et écris-le dans `PROGRESS.md`.

**Mise à jour du 04/12/2026 (après ton 1er essai, PR #9).** Plus besoin que l'utilisateur joigne les photos : les
8 photos de référence sont **publiques** sur la fiche produit de la boutique (vérifié par Claude le 04/12). Liste et
adresses : https://m51f-bt0qpf-vk.myshopify.com/products/cache-espace-siege-auto.json (champ `images`, 1 179 × 1 179 px :
01 pose téléphone + boucle, 02 pose console, 03 boucle de ceinture, 04 mesures, 05 noir, 06 café, 07 beige,
08 rouge). Télécharge-les dans un dossier **hors du dépôt** (ex. `/tmp/ref14/`) : ne les ajoute **jamais** au dépôt
(public) et ne les envoie sur aucun autre site que ton outil d'images. Si ton outil ne peut pas utiliser un fichier
local comme référence, ou si l'adresse est bloquée par le réseau de ton environnement, écris-le dans `PROGRESS.md`
et arrête-toi.

**Le produit (ne rien inventer).** Lot de 2 pièces rigides moulées, environ 40 × 7 cm selon le fabricant, une longue
fente sur le dessus (on peut y glisser un téléphone), une ouverture en boucle à l'arrière par où passe la boucle de
ceinture. Couleurs : noir, café, beige, rouge. La forme, les proportions, la fente et l'ouverture doivent être
**identiques** aux photos jointes.

**À produire** (JPEG ou WebP, moins de 1,5 Mo chacune, nom qui finit par `_IA`) :
1. Les 4 couleurs côte à côte, **une seule pièce par couleur**, fond blanc, vue de dessus (format carré) ; puis la **couleur café seule** sur fond
   blanc, même angle que les photos noir / beige / rouge.
2. Une image d'ambiance : intérieur de voiture moderne **sans marque visible**, cache-espace noir posé côté
   conducteur, boucle de ceinture dans l'ouverture (carré et 4:5).
3. Une grande image pour ordinateur (16:9) : même scène, plus large, espace vide à gauche pour le texte.
4. Une image « problème » : téléphone tombé dans l'espace entre siège et console, **sans** le produit (carré).

**Une seule pièce par image (demande de l'utilisateur, 04/12/2026, DECISIONS D16).** « Certes, on va le vendre en lot de 2. Mais dans les photos, il faut que ça soit à chaque fois une seule unité. […] Ils vont poser un seul, mais nous, on va le vendre par lot de 2. » Chaque image montre **un seul** cache-espace, jamais deux ; pour les 4 couleurs : **une seule pièce par couleur**. Le « lot de 2 » se dit dans les textes de la boutique, pas dans l'image. Une image qui montre deux pièces n'est pas gardée.

**Règles.** Aucun texte, logo, marque de voiture ni visage dans l'image (mains autorisées). Aucune image qui montre
une **performance** (« ça tient tout », avant / après qui sert de preuve) : la preuve viendra de vraies vidéos. Rien
dans une zone d'airbag, aucune scène d'accident ni de danger. Chaque image sera affichée avec la mention
« Images virtuelles · générées par IA ». Si une image déforme le produit, ne la garde pas.

**Livrable.** Les images dans `docs/codex/images/14/` + `docs/codex/images/14/LISEZMOI.md` (pour chaque image :
fichier, outil et modèle utilisés, date, invite exacte, ce qui diffère du vrai produit) ; une ligne dans
`PROGRESS.md` ; branche `codex/images-14`, pull request. Si ton outil d'images n'est pas disponible dans ta session,
écris-le dans `PROGRESS.md` et arrête-toi. N'envoie aucune image sur un autre site, n'achète rien, ne crée aucun compte,
ne modifie aucun autre fichier.

## Tâche 15 — Audit de la boutique en ligne : textes et conversion (04/12/2026, priorité 1)

**Contexte.** La boutique Carnestly est **publiée** (thème refait par Claude le 04/12). L'utilisateur a trouvé le
titre « Fin du trou noir. » vague et peu vendeur ; Claude l'a remplacé le 04/12 par des titres concrets (« Bouchez
l'espace entre le siège et la console. », etc.) en suivant deux skills installés dans le dépôt :
`.claude/skills/copywriting/` et `.claude/skills/cro/` (source et vérification : `.claude/skills/SOURCES.md`).
L'utilisateur veut **ton avis indépendant** : qu'est-ce qui reste vague, peu clair ou peu convaincant ? **Ta part,
complémentaire** : Claude a écrit et publié, toi tu relis comme un client pressé et comme un expert en conversion.
Lis d'abord `docs/boutique/07_AMELIORATION_BOUTIQUE.md` §7 et §8, puis les deux `SKILL.md` (et
`copywriting/references/ai-tells.md`).

**Ce que tu regardes.** La page d'accueil (= page d'achat), la page produit, le panier, la page « Livraison et
retours », sur téléphone (390 px) en priorité puis ordinateur. Accès : la boutique en ligne (l'utilisateur te donne
le lien) ou le MCP Shopify s'il t'a été donné (voir les règles ci-dessous). Ne cherche pas d'autre accès.

**À produire.**
1. Pour chaque section, dans l'ordre de la page : le texte actuel, ce qu'un client comprend en 3 secondes, et un
   verdict **garder / changer**. Pour chaque « changer » : **la phrase exacte de remplacement** en français, et
   pourquoi (règle du skill citée).
2. Chaque promesse classée ✅ vérifiable / 🔶 à confirmer (échantillon, fournisseur) / ❌ à retirer. Rappel des
   interdits : faux avis, faux prix barrés, compte à rebours, fausse rareté, fausse autorité, promesse de sécurité,
   « universel », « compatible airbags ».
3. Les **10 changements** à faire en premier, classés par effet attendu sur les ventes (méthode du skill `cro`),
   avec ce qu'il faut pour chacun (texte, photo, réglage, preuve). Signale aussi ce qui gêne sur téléphone.

**Si tu as le MCP Shopify.** Avant toute action : `store_info` doit répondre **Carnestly**. Si c'est une autre
boutique (en particulier **BLOOPI**, la boutique du père de l'utilisateur) : arrête-toi tout de suite et écris-le.
Tu peux lire le thème et les pages. Pour modifier, travaille **uniquement sur une copie non publiée** du thème en
ligne, nommée « Codex – audit 15 » : applique-y tes propositions de texte, fais des captures téléphone + ordinateur,
et note l'identifiant de la copie dans ton livrable. Claude relira et publiera. **Ne publie pas**, ne modifie pas le
thème en ligne, ni les produits, prix, tarifs de livraison, codes de réduction ou pages de la boutique.

**Livrable.** `docs/codex/boutique/AUDIT_15.md` (+ captures éventuelles dans `docs/codex/boutique/captures_15/`,
moins de 1 Mo chacune), une ligne dans `PROGRESS.md`, branche `codex/audit-boutique-15`, pull request. Recherche
web : 5 requêtes Serper maximum (pas obligatoire). N'achète rien, ne crée aucun compte, ne modifie aucun autre
fichier du dépôt.

## Tâche 16 — Images IA : mesures et pose, une pièce (05/12/2026, priorité 1)

**Contexte.** Tes images de la tâche 14 sont en ligne depuis le 05/12 (merci) : pose en voiture dans la galerie,
photo du problème, et les 4 couleurs **une pièce chacune** (Claude les a découpées dans `couleurs_IA.webp`, voir
`docs/boutique/images_ia/LISEZMOI.md`), avec l'étiquette « Image virtuelle · générée par IA ». Il reste **une photo
du fabricant qui montre deux pièces** : celle des mesures. Et la section « Posé en 3 gestes » n'a pas d'image.
**Ta part, complémentaire** : tu fais les images, Claude les met en ligne.

**Références** (même méthode que la tâche 14, hors du dépôt) : les photos publiques de la fiche produit,
https://m51f-bt0qpf-vk.myshopify.com/products/cache-espace-siege-auto.json (champ `images`), et tes propres images
`docs/codex/images/14/` (géométrie déjà validée).

**À produire** (WebP < 1,5 Mo, nom en `_IA`, carré 1:1 sauf mention) :
1. `mesures_IA` : **une seule pièce** noire, vue de dessus, fond blanc, entièrement visible, même géométrie que
   `couleurs_IA.webp` ; **aucun chiffre ni trait de cote dans l'image** (les mesures sont écrites par le site).
2. Trois images de pose, voiture **garée**, intérieur générique sans marque, mains seulement (pas de visage),
   **une seule pièce**, côté conducteur, conduite à gauche :
   - `pose_1_IA` : le siège reculé, l'espace dégagé le long de la console, la pièce tenue à la main au-dessus ;
   - `pose_2_IA` : les mains glissent la pièce entre le siège et la console, la boucle de ceinture passe dans
     l'ouverture ;
   - `pose_3_IA` : la pièce en place, siège remis, boucle libre et visible, fente vide.

**Règles.** Décision D16 : **une seule pièce par image**, jamais deux. Aucun texte, logo, marque, visage, écran actif.
Aucune preuve de performance (pas d'objet « retenu », pas d'avant/après), rien près d'une zone d'airbag, pas de
scène de conduite. Une image qui déforme le produit (fente, cuvette, ouverture, proportions) n'est pas gardée.

**Livrable.** Les images dans `docs/codex/images/16/` + `docs/codex/images/16/LISEZMOI.md` (même format que la
tâche 14 : fichier, outil, date, invite exacte, différences avec le vrai produit) ; une ligne dans `PROGRESS.md` ;
branche `codex/images-16`, pull request. N'ajoute jamais les photos du fabricant au dépôt, n'achète rien, ne crée aucun
compte, ne modifie aucun autre fichier.

## Tâche 17 — Outils photo IA à crédits gratuits + pop-up e-mail conforme (06/12/2026, priorité 2)

**Contexte.** Le 06/12, Claude a regardé 10 boutiques (doc `docs/boutique/08_DESIGN_BOUTIQUES.md`) et a ajouté à
Carnestly des effets visuels (sceau, étiquettes sur la photo, couture orange, bandeau) : c'est en ligne. Deux pistes
restent ouvertes, et c'est **ta part, complémentaire** (Claude ne refait pas ce travail) :
1. une vraie photo « studio » du cache-espace (socle, fond noir, lumière orange), si possible avec des crédits gratuits ;
2. un pop-up e-mail, comme 6 boutiques sur 8 analysées, mais honnête et conforme.

**À faire (lecture de pages publiques seulement, aucun compte créé, rien acheté) :**
1. **Outils photo IA à crédits gratuits** : Plinth (application Shopify), OpenArt, Claid, Dreamina (CapCut), Pebblely,
   PhotoGPT, Pixelbin, et 2 autres si tu en trouves de sérieux. Pour chacun, d'après les **conditions officielles**
   (lien + date) : crédits gratuits réels, carte bancaire demandée ou non, **usage commercial autorisé avec l'offre
   gratuite ?**, filigrane, qui possède l'image, ce que l'outil fait des photos envoyées (entraînement ?), pays de
   l'entreprise. Classe-les : utilisable / à éviter / inconnu. Marque ✅ (lu dans les conditions) ou 🔶 (blog, avis).
2. **Pop-up e-mail** : (a) ce que dit la loi française et européenne pour collecter un e-mail contre une réduction
   (consentement, case non pré-cochée, mention d'information, désinscription ; sources CNIL ou Légifrance) ;
   (b) ce qu'est un pop-up « jeu » (roue, grattage, offre mystère) au regard des règles sur les loteries et les
   pratiques commerciales trompeuses : autorisé ? à quelles conditions ? ; (c) l'application gratuite **Shopify Forms**
   (fonctionnalités, gratuité, conformité) ; (d) **3 textes de pop-up** au choix, en français, sans fausse urgence ni
   fausse rareté, pour « -10 % sur la première commande » (le montant sera décidé par l'utilisateur).

**Mise à jour du 06/12/2026 (soir), à lire avant de commencer.** Le pop-up honnête est **en ligne** depuis le 06/12
(Claude, décision D17 ; détail : `docs/boutique/08_DESIGN_BOUTIQUES.md` §7). Pour la partie 2 : (a) reste à faire ;
(b) « roue / jeu » est déplacé dans la **tâche 18** ; (c) Shopify Forms n'est plus nécessaire (une ligne suffit) ;
(d) au lieu de 3 textes, **relis les textes du pop-up publié** (copiés ci-dessous) et dis ce qui manque pour être
conforme (mention d'information, désinscription, durée de conservation, conditions de l'offre).
Textes publiés : titre « 10 % de réduction sur votre commande » ; « Inscrivez-vous aux e-mails de Carnestly : votre
code s'affiche ici, tout de suite. » ; case non cochée « J'accepte de recevoir les e-mails de Carnestly (offres et
nouveautés). Je peux me désinscrire en un clic dans chaque e-mail. » ; « Carnestly utilise votre adresse pour ces
e-mails. Politique de confidentialité. Code valable une fois par client, sur toute la boutique, non cumulable avec un
autre code. Vous pouvez aussi commander sans vous inscrire. » ; code BIENVENUE10, sans date de fin.

**Livrable.** `docs/codex/boutique/OUTILS_PHOTO_ET_POPUP_17.md` (tableau des outils + partie pop-up + sources datées) ;
une ligne dans `PROGRESS.md` ; branche `codex/outils-popup-17`, pull request. Ne modifie aucun autre fichier, ne te
connecte à aucune boutique, n'envoie aucune photo à un outil.

## Tâche 18 — Version test « qui triche » : chaque technique face à la loi (06/12/2026, priorité 1)

**Contexte.** L'utilisateur a demandé une version **test, jamais publiée**, de la boutique qui copie sans compromis
les techniques des boutiques qui trichent, pour voir à quoi ça ressemble (décision D18). Claude l'a construite dans un
thème non publié. La boutique publiée, elle, reste honnête. **Ta part, complémentaire** : dire, technique par
technique, ce que la loi en dit, ce que ça coûte si on se fait prendre, et si ça fait vraiment vendre — pour que
l'utilisateur décide en connaissance de cause. Claude ne refait pas ce travail.

**Les techniques de la version test** (liste complète dans `docs/boutique/08_DESIGN_BOUTIQUES.md` §7) :
1. compte à rebours « Soldes de Noël -50 % » qui repart à zéro ;
2. prix barré inventé (2 × le vrai prix) et pastilles « -50 % » / « -60 % » ;
3. faux nombre de visiteurs « en ce moment » ;
4. faux stock qui baisse (« plus que 7 lots », « 89 % vendu ») ;
5. « livraison garantie avant Noël » sans délai réel connu ;
6. « N°1 des ventes en France », « BEST-SELLER », « 3,2 millions de vues » ;
7. faux avis (4,8/5, 2 347 avis, 6 avis « Achat vérifié ») et « +25 000 clients » ;
8. fausses ventes en direct (« Camille (Lyon) a acheté 2 lots ») ;
9. « satisfait ou remboursé 90 jours » (le vrai délai est 14 jours) ;
10. roue « jusqu'à -20 % » truquée (tombe toujours sur -10 %), « 352 personnes ont joué », code qui « expire dans
    15:00 », consentement implicite (« en participant, vous acceptez nos e-mails »), bouton « Non merci, je préfère
    payer plein tarif ».

**À faire (lecture de pages publiques seulement ; environ 20 recherches web, 0 Serper si possible) :**
1. Pour **chaque** technique : le texte qui l'interdit ou l'encadre en France / UE (Code de la consommation,
   pratiques commerciales trompeuses et la liste des pratiques « réputées trompeuses », annonces de réduction de prix
   et prix de référence sur 30 jours, faux avis, loteries et jeux, consentement CNIL pour les e-mails), avec
   l'article exact et le lien Légifrance / EUR-Lex / CNIL / DGCCRF. Puis la **sanction** prévue (amende, prison,
   pourcentage du chiffre d'affaires) et au moins un **exemple réel** de sanction (DGCCRF, CNIL, Commission
   européenne) s'il existe.
2. Ce qu'en disent les **règles de Meta (publicités), TikTok et Shopify** (risque de compte bloqué, de paiements
   suspendus).
3. **Est-ce que ça fait vendre ?** Les études sérieuses trouvées (ex. « Dark Patterns at Scale », Princeton 2019 ;
   balayage de la Commission européenne sur les « dark patterns » ; autorités britannique ou américaine), avec les
   chiffres et leur source. Distingue ✅ (étude publiée) et 🔶 (blog, témoignage de vendeur).
4. Pour chaque technique : l'**équivalent honnête** que Carnestly pourrait utiliser à la place (ex. vraie offre de
   lancement avec date de fin et prix de référence réel ; vrais avis après les premières ventes ; vrai stock Shopify).

**Livrable.** `docs/codex/boutique/TRICHE_ET_LOI_18.md` : un tableau (technique · texte de loi · sanction · exemple
réel · règles des plateformes · effet sur les ventes · équivalent honnête), puis 5 lignes de conclusion en français
simple ; sources datées. Une ligne dans `PROGRESS.md` ; branche `codex/triche-loi-18`, pull request. Ne modifie aucun
autre fichier, ne te connecte à aucune boutique.
