---
name: recherche-produit-preuves
description: Méthode de recherche de produit « par les preuves » (synthèse de 43 vidéos YouTube ; détail complet dans docs/BASE_CONNAISSANCES.md sur la recherche produit avec Claude, adaptée au cahier des charges). À utiliser quand l'utilisateur demande de trouver, valider ou comparer un produit à vendre.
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
   **Vérifier la réputation de chaque concurrent cité** (Trustpilot, sites de vérification, « nom + avis/arnaque » via
   Serper) AVANT de s'en servir comme preuve. Une boutique qui ne livre pas peut faire de la pub longtemps : sa pub prouve
   que des gens achètent la promesse, pas que l'affaire est saine. Ne jamais présenter un site douteux comme modèle.
   Croiser avec des preuves indépendantes (ventes fournisseur, grandes enseignes qui vendent le produit).
3. **Meilleur angle** : une personne précise, un moment précis ; s'appuyer sur les défauts reprochés aux concurrents.
4. **L'argent d'abord** : coût livré, frais, retours, TVA selon le statut, marge, gain par vente (calcul Python, sans IA).
5. **Noter sur 100** avec preuves ; < 70 = abandonner ; ≥ 70 = approfondir. Viser 10 candidats suivis dans un tableau.
6. Pour le meilleur : « pourquoi il se vend » (angles, audience, raisons d'achat) puis « produits similaires pour la même
   audience ou le même problème ».

## Apports des vidéos 5 à 9 (lues le 29/11/2026)
- **Fenêtres 30 / 60 / 90 jours** (Ricky Amador) : chercher ce qui montera dans les 3 prochains mois (saison, fêtes, météo).
- **5 validations** (Alexander Shenton) : ventes actuelles ; plusieurs vendeurs ; marge 50–70 % ; problème clair ;
  plusieurs angles possibles (plusieurs publics : bureau, étudiants, seniors…).
- **Avatars** (Ecom King) : 3 à 5 personnes précises, chacune avec « la phrase qu'elle dit à un ami » ; un angle = une page
  produit dédiée ; on laisse les chiffres départager les angles, pas l'intuition.
- **Mots des clients** : avis Amazon/Trustpilot, commentaires YouTube (API YouTube autorisée), Reddit → objections et accroches.
- **Fournisseur** : AliExpress pour repérer, agent privé / 3PL une fois les ventes là (qualité, délais 3–7 j, emballage).
- **Interdit** : générer de faux témoignages vidéo par IA (montré dans une vidéo) = faux avis ; copier les visuels concurrents.
- Biais : 8 vidéos sur 9 visent la **publicité payante Facebook** et vendent un outil payant ; les adapter à l'organique.

## Marketing organique TikTok (9 vidéos lues le 29/11/2026)
- **Réalité** : un test honnête = des centaines de vidéos → ~2 000 visites → 3 ventes, bilan –19 $. Une autre : vidéo virale
  au 10e–15e essai (5 M de vues). Prévoir **30 à 50 vidéos** avant qu'une perce ; c'est une loterie de volume.
- **Prix** : TikTok organique convertit mieux **sous 25–30 €** (public jeune, achat d'impulsion) ; Instagram accepte 45–100 €.
- **Produit** : effet « waouh » compris en 1 s, simple, public présent sur TikTok, idéalement absent des magasins.
- **Vidéo** : accroche en 1–3 s (question, problème, « 5 raisons… », chose étrange), plans de 1–4 s, texte à l'écran,
  son tendance, voix off informative, lumière naturelle (dehors) ou mini-studio < 100 €, filmer son propre échantillon.
- **Appel à l'action** clair mais pas commercial ; répondre aux « où l'acheter ? » en commentaire.
- **Lien** : TikTok exige ~1 000 abonnés pour le lien en bio (selon une vidéo, à vérifier) → relier son Instagram, qui
  autorise le lien tout de suite ; trafic plus faible mais très qualifié.
- **SEO TikTok** : suggestions de la barre de recherche = vrais mots-clés ; les dire à voix haute, les mettre en texte,
  légende et hashtags (« meilleure lampe de bureau pour réviser » plutôt que « lampe cool »).
- Plus tard : petits créateurs (10 k–100 k vues) en partenariat long ; Spark Ads sur les vidéos organiques qui marchent.

## Sources gratuites autorisées (vérifiées le 29/11/2026)
- Recherche web (prix publics, tests, avis), AliExpress en consultation ponctuelle (prix, ventes, notes),
  base du logiciel (`python -m phai status`, branche data), transcriptions YouTube via CleanTranscript (10/jour, sans clé) et youtube-transcript.ai (10/jour, `Authorization: Bearer proxy-injected`) et Supadata (100/mois, `x-api-key: proxy-injected`, GET https://api.supadata.ai/v1/youtube/transcript?url=…&text=true).
- Reddit : via recherche Google limitée à reddit.com (API HasData, `x-api-key: proxy-injected`, GET https://api.hasdata.com/scrape/google/serp?q=site:reddit.com+…).
- **Coût livré UE : ajouter 3 € de droit de douane par article** (colis < 150 € hors UE, depuis le 01/07/2026).
- Bibliothèque publicitaire Meta, avis Amazon, TikTok Creative Center : **bloqués depuis le cloud**.
  Accès possible seulement via le navigateur de l'utilisateur (captures, liens, ou Claude in Chrome sur son ordinateur).
- Le connecteur Facebook `ads_library_search` est inutilisable pour ça (recherche floue, pas de tri par ancienneté).
- Outils payants cités par les vidéos (Trendtrack, Winning Hunter, Volo, Minea) : **exclus** (budget 0 €).

## Règles
Aucune donnée inventée ; distinguer vérifié / estimation / manquant ; ne jamais contourner un blocage (403, captcha, IpBlocked).
Résultat : top 3 avec preuves + données manquantes + prochaine action concrète pour l'utilisateur.
