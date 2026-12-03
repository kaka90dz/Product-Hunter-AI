# Créer la boutique Carnestly — plan et étapes (03/12/2026)

Demande de l'utilisateur : « Maintenant je veux qu'on crée déjà le site ».
✅ vérifié · 🔶 estimation · ❓ à vérifier.

## 1. La règle de sécurité
Le connecteur Shopify du compte Claude est relié à la boutique **d'une autre personne** (compte partagé) : Claude ne
la modifie **jamais**. Carnestly doit appartenir **à l'utilisateur**, sur **son propre compte Shopify**, avec son
propre e-mail.

## 2. Deux façons de créer la boutique
| | A. Aperçu créé par Claude (conseillé) | B. L'utilisateur crée la boutique sur shopify.com |
|---|---|---|
| Comment | Claude crée un **aperçu de boutique** avec l'outil Shopify « create_store » : sans compte, sans carte, rattaché à **aucun** compte (donc pas à la boutique de l'autre personne). Claude y ajoute le produit, les pages et le menu. L'utilisateur l'enregistre ensuite **sur son propre compte** avec un lien | L'utilisateur ouvre un compte Shopify et crée la boutique ; il colle lui-même les textes de `docs/boutique/` |
| Travail pour l'utilisateur | Presque rien jusqu'à l'enregistrement | Tout copier-coller (Claude guide pas à pas) |
| Limites ✅ (description de l'outil) | Tant qu'il n'est pas enregistré, **toute personne qui connaît l'adresse de l'aperçu peut le voir et le modifier** → Claude ne la publie nulle part. Le lien d'aperçu dure ~30 min (Claude en redemande un). Durée de vie d'un aperçu non enregistré ❓ | Claude ne peut pas modifier cette boutique : le connecteur est déjà pris, et la création d'une « appli » Shopify (Dev Dashboard) est trop technique pour débuter |
| État | **Bloqué le 03/12/2026** par le contrôle de sécurité automatique de la session → il faut l'accord explicite de l'utilisateur | Possible tout de suite |

## 3. Ce que coûte Shopify (page officielle shopify.com/fr/tarifs, lue le 03/12/2026) ✅
- **3 jours d'essai gratuit, sans carte bancaire**, puis **1 $US par mois pendant 3 mois**.
- Ensuite, forfait **Basic : 29 $US par mois** (prix affiché avec paiement annuel). La page vue depuis notre serveur
  est en dollars : le prix **en euros** et le prix **au mois** (sans engagement annuel) s'afficheront chez toi ❓.
- Frais de carte « à partir de 2,9 % + 30 ¢ » (forfait Basic) ✅ ; frais supplémentaires si un autre moyen de paiement
  que Shopify Payments est utilisé ✅.
- ⚠️ C'est un **abonnement** : l'utilisateur seul décide de le prendre. Conseil 🔶 : construire l'aperçu maintenant,
  mais **n'enregistrer / ne payer qu'au moment de vendre** (échantillon reçu, micro-entreprise créée), pour ne pas
  payer des mois sans ventes. Point faible : on ne sait pas combien de temps un aperçu non enregistré est gardé ❓ →
  tout le contenu reste de toute façon dans `docs/boutique/` et peut être recréé.

## 4. Ce que Claude construit dans l'aperçu (seulement des informations vérifiées)
1. **Réglages** : pays France, euro, langue française.
2. **Produit** : « Cache-espace de siège auto – Lot de 2 (conducteur + passager) », 24,90 €, **sans prix barré**,
   texte de `01_FICHE_PRODUIT.md` **sans les passages entre crochets** (mesures, matière, délai : ajoutés après
   l'échantillon). Photos : celles de l'échantillon plus tard ; en attendant, aucune image inventée.
3. **Pages** : À propos, Contact, FAQ, Livraison (`02_PAGES_BOUTIQUE.md`), sans la phrase « testés par nous » tant
   que ce n'est pas vrai.
4. **Pages légales** (`03_PAGES_LEGALES.md`) : créées **masquées** ; elles ne seront complétées et publiées qu'après
   la micro-entreprise (identité, SIREN, médiateur). **Aucune donnée personnelle dans GitHub.**
5. **Menu** : Accueil · Cache-espace · FAQ · Contact ; pied de page : Livraison, Retours, Mentions légales, CGV,
   Confidentialité.
6. Vérification : capture de la page d'accueil et du produit (outil « theme_screenshot »).

## 5. Avant d'ouvrir la boutique au public (pas maintenant)
- Micro-entreprise créée (SIREN) et **médiateur de la consommation** choisi (obligatoire) → tâche 11 de Codex.
- Échantillon reçu : mesures, délai réel, photos, vrais plans vidéo.
- Tâche 09 de Codex (airbag, ceinture, défauts) relue.
- DSers relié à AliExpress (application gratuite ❓ à vérifier).
