# Tâches pour Codex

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
