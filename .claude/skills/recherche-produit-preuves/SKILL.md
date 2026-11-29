---
name: recherche-produit-preuves
description: Méthode de recherche de produit « par les preuves » (synthèse de 4 vidéos YouTube sur la recherche produit avec Claude, adaptée au cahier des charges). À utiliser quand l'utilisateur demande de trouver, valider ou comparer un produit à vendre.
---

# Recherche de produit par les preuves

Principe commun aux vidéos : Claude ne « devine » pas un produit gagnant ; il analyse des **preuves datées et sourcées**.
Une demande vague (« trouve-moi un produit gagnant ») donne une réponse sans valeur.

## Critères de l'utilisateur (cahier des charges + contraintes réelles)
- Filmable **seul, sans animal, sans montrer son visage**. Marketing **organique** (TikTok, Reels, Shorts), 0 € de pub.
- Coût fournisseur livré 3–20 € ; prix de vente 25–70 € ; marge produit ≥ 60 % ; échantillon < 40 € ; livraison ≤ 10 jours.
- Léger, peu fragile, peu de retours, pas de marque déposée, pas d'allégation santé, conformité UE vérifiable (CE, GPSR).

## Les 7 critères produit (Ricky Amador)
1. Résout un vrai problème. 2. Compris en 3–5 secondes. 3. Démontrable en vidéo. 4. Angle émotionnel.
5. Preuve concurrente (boutiques, publicités actives). 6. Potentiel d'offre (lot, vente complémentaire). 7. Facile pour débutant.

## Étapes (méthode gratuite d'Ecom King + prompts de Shopify Success)
1. **Partir d'un problème**, pas d'un produit : plaintes répétées (avis, commentaires, forums). Copier les mots exacts des clients.
2. **Preuves, pas des clones** : boutiques et publicités actives depuis longtemps ; noter lien + date pour chaque preuve.
   « Personne n'en fait la pub » = pas de demande ; « des centaines d'annonceurs identiques » = saturé. Viser le milieu.
3. **Meilleur angle** : une personne précise, un moment précis ; s'appuyer sur les défauts reprochés aux concurrents.
4. **L'argent d'abord** : coût livré, frais, retours, TVA selon le statut, marge, gain par vente (calcul Python, sans IA).
5. **Noter sur 100** avec preuves ; < 70 = abandonner ; ≥ 70 = approfondir. Viser 10 candidats suivis dans un tableau.
6. Pour le meilleur : « pourquoi il se vend » (angles, audience, raisons d'achat) puis « produits similaires pour la même
   audience ou le même problème ».

## Sources gratuites autorisées (vérifiées le 29/11/2026)
- Recherche web (prix publics, tests, avis), AliExpress en consultation ponctuelle (prix, ventes, notes),
  base du logiciel (`python -m phai status`, branche data), transcriptions YouTube via le MCP CleanTranscript (10 vidéos/jour).
- Bibliothèque publicitaire Meta, Reddit, avis Amazon, TikTok Creative Center : **bloqués depuis le cloud**.
  Accès possible seulement via le navigateur de l'utilisateur (captures, liens, ou Claude in Chrome sur son ordinateur).
- Le connecteur Facebook `ads_library_search` est inutilisable pour ça (recherche floue, pas de tri par ancienneté).
- Outils payants cités par les vidéos (Trendtrack, Winning Hunter, Volo, Minea) : **exclus** (budget 0 €).

## Règles
Aucune donnée inventée ; distinguer vérifié / estimation / manquant ; ne jamais contourner un blocage (403, captcha, IpBlocked).
Résultat : top 3 avec preuves + données manquantes + prochaine action concrète pour l'utilisateur.
