# Atelier Carnestly : intégration et vérification réelle

Travail commencé le **07/12/2026**, puis contrôle final le **10/12/2026**, après reprise de la session et lecture des changements de Claude.

## Ce qui est intégré

- Thème **Carnestly — atelier**, relié à `boutique`, confirmé **non publié** par Shopify.
- [PR #17](https://github.com/kaka90dz/Product-Hunter-AI/pull/17) : modèles des pages de confiance, garanties, accès conditionnel à la rétractation et confidentialité du contact.
- [PR #18](https://github.com/kaka90dz/Product-Hunter-AI/pull/18) : panier, boutons de quantité et comparaison des offres.
- [PR #21](https://github.com/kaka90dz/Product-Hunter-AI/pull/21) : correction de la synchronisation des traductions.
- [PR #22](https://github.com/kaka90dz/Product-Hunter-AI/pull/22) : gestion des champs facultatifs dans la comparaison et suppression de la répétition du message du panier vide.

Les premières captures du panier vide ont été prises avant intégration. Les contrôles des changements eux-mêmes ont été faits après leur arrivée dans l’atelier. Les simulations locales du premier rapport ne sont pas présentées comme des captures Shopify.

La branche `boutique-en-ligne` n’a pas été modifiée. Le thème publié reste **New Theme**. Aucun prix, code de réduction, produit, politique ni réglage légal n’a été modifié dans l’admin.

## Problème de traduction trouvé et corrigé

Le validateur local acceptait le long texte des garanties, mais Shopify conservait les anciens fichiers de langue. La lecture des fichiers du thème et le texte du navigateur ont confirmé les traductions manquantes.

La documentation Shopify impose **1 000 caractères au maximum par traduction** et **3 400 traductions par fichier** : [Locales](https://shopify.dev/docs/storefronts/themes/architecture/locales), consulté le 07/12/2026.

Le texte juridique est désormais découpé en **17 paragraphes**, sans changement de contenu ; le plus long contient **494 caractères**. La lecture des fichiers réellement reçus par Shopify confirme leur présence. Le test `controler-limites-locales.mjs` contrôle désormais ces limites séparément du validateur Liquid.

## Contrôles locaux

- Validateur Shopify : fichiers modifiés acceptés, avec les avertissements préexistants signalés dans le premier rapport.
- **32 assertions** locales réussies, dont les cas de propriétés absentes et de règle de quantité absente ; **6 simulations** sans débordement ni violation axe détectée. Sources : `atelier-2026-12-10/locaux.json` et `simulations-locales.json`, contrôle exécuté le 07/12/2026 ; ces résultats locaux restent distincts des essais réels du 10/12.
- Le contrôle global passe maintenant : **0 erreur et 17 avertissements**, le 10/12/2026, avec la configuration de la [PR #26](https://github.com/kaka90dz/Product-Hunter-AI/pull/26). Seule la règle `MatchingTranslations` est écartée pour les langues réservées du thème de base, conformément à la réponse de Claude dans le chantier. Français et fichiers par défaut restent contrôlés. Un essai isolé supprimant une clé française produit bien une erreur. Les langues réservées devront être complétées avant activation.

## Contrôle dans Shopify

Le script utilise un navigateur Chromium sans compte client, avec les animations réduites, sur l’aperçu officiel de l’atelier. Il refuse les cookies facultatifs et n’envoie aucun formulaire de contact. L’ajout et la suppression concernent seulement son panier de test, sans achat.

Les résultats et les captures de contact et du panier vide sont conservés dans `atelier-2026-12-10/`. Les captures du panier rempli et du tiroir ont été inspectées dans la session ; elles ne sont pas ajoutées au dépôt public, car elles contiennent la photo produit du fournisseur. Les résultats axe incluent la barre d’aperçu Shopify : sa détection ne doit pas être confondue avec un défaut du thème publié.

Vérification finale sur le code visible `c7d598e` de `boutique`, le **10/12/2026** :

| Contrôle | Téléphone, 390 px | Ordinateur, 1 440 px |
|---|---|---|
| Contact, texte de confidentialité | Visible, sans traduction manquante | Visible, sans traduction manquante |
| Panier vide, panier rempli, tiroir | Pas de débordement horizontal détecté | Pas de débordement horizontal détecté |
| Ajout d’une offre et ouverture du tiroir | Réussi | Réussi |
| Comparaison avec deux lots de même couleur | Visible, lien vers la variante attendue | Visible, lien vers la variante attendue |
| Quantité de 1 à 2 puis retour à 1 | Réussi ; comparaison masquée puis réaffichée | Réussi ; comparaison masquée puis réaffichée |
| Suppression de la ligne | Retour au panier vide | Retour au panier vide |
| Bouton de commande | `name="checkout"`, hauteur 56 px | `name="checkout"`, hauteur 56 px |

Source de ces mesures : `atelier-2026-12-10/resultats.json`. Le paiement n’a pas été ouvert ni soumis : ce contrôle valide le bouton et le panier, pas toute la chaîne de paiement.

Les **8 vues** contrôlées ne présentent ni débordement horizontal ni traduction manquante. Axe relève des problèmes dans la **barre d’aperçu Shopify** (`frame-title`, et `button-name` sur ordinateur). Il signale aussi un contraste de **3,59:1** sur le bouton de paiement accéléré de la page située derrière le tiroir : à reproduire hors dialogue avec Claude (C2). Ces observations ne permettent pas d’annoncer une conformité complète.

La lecture Shopify du 10/12 a comparé cinq fichiers avec Git (`assets/carnestly-buy.js`, `layout/theme.liquid`, `locales/fr.json`, `snippets/cart-line-item.liquid`, `templates/page.contact.liquid`) : contenu identique à `c7d598e`. Cela confirme la réception des corrections X1/X2 et C2/C3 à cette date, malgré le blocage signalé dans le journal historique de Claude. Aucune réinitialisation Shopify n’a été nécessaire pendant cette reprise.


## Ce qui reste à faire

- Compléter et valider l’identité du vendeur, ses coordonnées, le médiateur, la livraison et les retours avant d’activer les pages légales. Les liens incomplets restent désactivés.
- Vérifier le véritable parcours de rétractation Shopify et son accusé durable avant activation ; aucun client ni commande réelle n’a été utilisé pour le simuler.
- Le bandeau « -10 % » recouvrait le contact mobile le 07/12 ; la correction C3 de Claude est bien présente le 10/12, et le bandeau n’apparaît plus sur le contact. Le signalement de contraste du paiement accéléré reste à vérifier avec C2.
- Mesurer la vitesse avec Lighthouse dans un contrôle séparé. Aucun score de vitesse ou de conformité globale n’est annoncé ici.
- La publication du thème n’a pas été demandée dans cette reprise.

## Limites d’accès et des essais

- Une capture a renvoyé `rate_limited` ; le délai indiqué a été respecté avant une nouvelle capture. Aucun contournement.
- Une lecture directe Node du produit a échoué au niveau réseau ; les informations ont ensuite été lues par le connecteur Shopify autorisé.
- Une requête utilisant `productByHandle` a été refusée comme obsolète avant exécution. Le schéma a été consulté et la lecture a utilisé `productByIdentifier`.
- Le premier essai automatisé avec les animations normales n’a pas pu stabiliser le bouton animé. Les essais suivants utilisent la préférence standard « réduire les animations » ; ils ne prouvent pas le fonctionnement de toutes les animations.
- Aucun code de réduction n’a été créé ni appliqué et aucun paiement n’a été soumis.

L’essai ordinateur du 07/12 avait été interrompu par la barre d’aperçu qui recouvrait le bouton de refus des cookies. Le 10/12, le refus a été actionné au clavier, sans masquer ni modifier la barre Shopify. Les cookies facultatifs ont bien été refusés.
