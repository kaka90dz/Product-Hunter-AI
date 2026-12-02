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
