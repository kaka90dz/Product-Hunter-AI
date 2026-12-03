# Tâches pour Codex

## État des tâches (tenu à jour par Claude)
| Tâche | Statut | Pull request |
|---|---|---|
| 01 — Recherche complémentaire | ✅ Fait | #1 fusionnée |
| 02 — Recherche indépendante | ✅ Fait | #2 (à fusionner) |
| 03 — Produits format Wistful Paws | ✅ Fait | #3 fusionnée |
| 04 — Sécurité Ootto + skills en français | ⏳ À faire | — |
| 05 — Sécurité collections de skills | ✅ Fait | #4 fusionnée |
| 06 — Comptes qui vendent avec des vidéos IA | ⏳ À faire | — |
| 07 — Outil IA « même geste, autre décor » | ⏳ À faire | — |

## Consigne « Fais les tâches en attente » (prompt universel)
Quand l'utilisateur écrit seulement « Fais les tâches en attente » (ou mentionne `@codex` avec cette phrase) :
1. Lis `AGENTS.md`, puis ce fichier.
2. Fais **toutes les tâches marquées ⏳ À faire**, l'une après l'autre, chacune avec son livrable dans `docs/codex/`.
3. **Une seule branche** `codex/lot-AAAA-MM-JJ` et **une seule pull request** pour tout le lot ; une ligne par
   tâche à la fin de `PROGRESS.md`.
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

## Tâche 07 — Quel outil IA fait « même geste, autre décor » sans changer le produit ? (03/12/2026)

**Contexte.** Claude a analysé 2 Reels de Wistful Paws image par image (`docs/ANALYSE_REELS_WISTFUL_PAWS.md`) : même
son, mêmes gestes à la même seconde, chat et décor différents → une vidéo modèle déclinée par un outil IA
« vidéo vers vidéo » / « référence de mouvement ». Nous voulons faire pareil **avec notre vrai produit filmé par
l'utilisateur**, en changeant seulement le décor et l'ambiance, **sans que le produit change d'aspect**.

**Ce que tu dois faire.**
1. Lister les outils capables de « garder le mouvement d'une vidéo réelle et changer le décor » (ex. Kling, Runway,
   Google Flow/Veo, Seedance, Pika, Luma, Higgsfield…) : nom exact de la fonction, **offre gratuite réelle** (crédits,
   durée, filigrane, droits commerciaux), qualité de fidélité du produit et des mains, durée max, sources datées.
2. Avis d'utilisateurs (Reddit via `outils/reddit_arctic_shift.py` si accessible, sinon extraits Serper).
3. Règles : étiquetage IA (Meta, TikTok, AI Act art. 50), droits commerciaux des vidéos générées en offre gratuite.
4. Recommander **1 outil gratuit** + une méthode pas à pas pour un débutant sur téléphone/ordinateur.

**Livrable.** `docs/codex/OUTILS_VIDEO_07.md`, une ligne dans `PROGRESS.md`, branche `codex/outils-07`, pull request.
Serper : 100 requêtes maximum. Ne crée aucun compte et ne génère aucune vidéo.
