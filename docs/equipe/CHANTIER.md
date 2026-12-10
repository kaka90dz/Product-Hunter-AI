# Chantier commun Claude + Codex — boutique Carnestly

**Depuis le 06/12/2026 (décision D19)** : Claude Code et Codex travaillent **à égalité et en même temps** sur le site.
Codex n'est plus là pour des tâches à côté : chacun a ses lots de travail sur la boutique, du code jusqu'à la mise en
ligne, et relit le travail de l'autre. Ce fichier est le tableau de bord commun.

## 1. Comment le site est relié à GitHub

| Branche GitHub | Thème Shopify | Rôle |
|---|---|---|
| `boutique` | « Carnestly — atelier » (non publié) | on fusionne ici ; aperçu public par lien |
| `boutique-en-ligne` | thème publié | ce que voient les clients |

- Le thème est à la racine de ces deux branches (pas sur `main`). Ses fichiers `AGENTS.md` et `DESIGN.md` donnent les
  règles et la façon de coder ce thème : les lire avant de coder.
- L'application GitHub de Shopify recopie chaque changement de branche sur le thème relié (quelques secondes), et
  recopie dans la branche les réglages changés dans Shopify.
- `assets/styles.min.css` est recompilé par l'action GitHub `boutique-css` (Tailwind 4.3.3) : ne jamais l'éditer.
- État de la liaison (07/12/2026, 20 h 40 UTC, vérifié par Claude) : 🔶 **à moitié faite.**
  - `boutique` ↔ « Carnestly — atelier » (thème 214406529362) : relié le 07/12 vers 19 h 52 UTC, fichiers identiques au
    commit `720438f` (sommes de contrôle vérifiées), captures ordinateur + téléphone identiques au thème publié.
    **Mais la synchronisation est bloquée** : aucune des fusions suivantes (#17, #18, #21, #22, #23, #24) n'est arrivée
    sur l'atelier. Fichiers de traduction et réglages vérifiés valides. À débloquer par l'utilisateur dans Shopify
    (journal de synchronisation, puis « Réinitialiser au dernier commit »).
  - `boutique-en-ligne` : ❓ aucun thème relié pour l'instant (à relier par l'utilisateur).
  - Tant que l'atelier ne suit pas, la vérification se fait en local (tests Playwright) et les captures atelier
    restent à faire après le déblocage.

## 2. Règles du travail à deux

1. **Mêmes règles pour les deux** : `CLAUDE.md` (Claude) = `AGENTS.md` (Codex). Rien d'inventé, une seule boutique
   (**Carnestly**, jamais BLOOPI), aucun secret, aucune dépense sans accord, français simple pour l'utilisateur.
2. **Code du thème = Git uniquement.** Branche `claude/<lot>` ou `codex/<lot>` créée depuis `boutique`, pull request
   vers `boutique`. Pas d'édition des thèmes reliés par l'éditeur de code ni par `theme_bash`.
3. **Chacun ses fichiers.** Chaque lot dit quels fichiers il possède. On ne modifie pas les fichiers d'un lot de
   l'autre ; on ouvre une pull request ou on écrit une demande dans la section 4. Fichiers partagés
   (`layout/theme.liquid`, `locales/fr.json`, `locales/en.default.json`, `config/styles.css`, `config/settings_*.json`) :
   changements courts, `git fetch` + `git rebase origin/boutique` juste avant de pousser.
4. **Fusion dans `boutique`** : l'auteur fusionne sa pull request après vérification (Liquid valide, capture de
   l'aperçu « atelier » sur ordinateur et téléphone). L'autre relit à sa session suivante ; s'il voit un problème, il
   ouvre une pull request de correction et l'écrit en section 4.
5. **Publication** (`boutique` → `boutique-en-ligne`) : l'un ou l'autre, après les captures de l'aperçu et quand
   `boutique-css` a fini. Règle D14 : quand l'utilisateur dit « publie », on publie sans redemander.
6. **Données de la boutique** (pages, politiques, produits, réductions, réglages) : les deux ont le MCP Shopify.
   Vérifier `store_info` = « Carnestly » avant chaque action, noter l'action dans le journal (section 5). Prix, codes
   de réduction, dépenses et suppressions difficiles à annuler : accord de l'utilisateur d'abord (D15).
7. **Mise à jour de ce fichier** : chacun ne modifie que **les lignes de ses lots** et ajoute des lignes en sections
   4 et 5 (pas de réécriture du reste), pour éviter les conflits Git.
8. **« Fais les tâches en attente »** (Codex) ou « continue le chantier » (Claude) : prendre ses lots ⏳ dans l'ordre et
   en faire **autant que la session le permet**, une pull request par sujet ; puis mettre à jour ses lignes ici et
   ajouter une entrée à la fin de `PROGRESS.md`.

## 3. Lots

### Lots de Claude
| Lot | Fichiers possédés | Statut |
|---|---|---|
| C1 — Liaison GitHub ↔ Shopify : branches, compilation CSS, bascule du thème publié, contrôle visuel après bascule | `.github/workflows/boutique-css.yml` | 🔧 07/12 : atelier relié mais synchronisation bloquée ; `boutique-en-ligne` pas encore relié (voir §1). Compilation CSS vérifiée : seules des classes inutilisées disparaissent, animations conservées |
| C2 — Accueil et page produit : bloc d'achat, galerie, effets, vitesse d'affichage (LCP) | `templates/index.liquid`, `templates/product.liquid`, `assets/carnestly-buy.js`, `assets/carnestly-effects.css`, `assets/carnestly-count.js`, `snippets/lcp-preload.liquid` | 🔧 07/12 : variante indisponible bloquée (PR #23 fusionnée, test local réussi) ; suite : vitesse d'affichage (LCP) |
| C3 — Pop-up -10 % et premier e-mail de bienvenue (Shopify Email, gratuit) | `snippets/carnestly-popup.liquid`, `assets/carnestly-popup.js`, ligne du pop-up dans `layout/theme.liquid` | 🔧 07/12 : pop-up exclu des pages légales, du contact et des politiques (PR #24 fusionnée) ; suite : e-mail de bienvenue |

### Lots de Codex
| Lot | Fichiers possédés | Statut |
|---|---|---|
| X1 — Pages de confiance et légales dans le thème : modèles de pages (mentions légales, conditions de vente, livraison et retours, contact, **fonction de rétractation en ligne**), encadré des garanties légales, liens du pied de page. Reprendre la liste « avant la première vente » de `docs/codex/RELECTURE_APERCU_13.md`. Les informations d'identité manquantes (nom, adresse, SIRET…) restent **❓ signalées**, jamais inventées ; une page incomplète n'est pas reliée au menu. | `templates/page*.liquid`, `templates/customers/**` (si besoin), nouveaux `snippets/carnestly-legal-*.liquid`, pied de page dans `layout/theme.liquid` (partagé : court) | 🔧 #17/#21 intégrées ; contact vérifié sur atelier le 10/12. Activation des pages légales et rétractation en attente des informations vendeur et contrôles métier |
| X2 — Panier et passage à la commande : tiroir panier et page panier clairs, offre honnête « passer à 2 lots », rappel livraison offerte, accessibilité | `snippets/cart-drawer.liquid`, `snippets/cart-line-item.liquid`, `snippets/cart-discount-*.liquid`, `templates/cart.liquid`, `assets/s-cart.js`, `assets/cart-feedback.js` | ✅ #18/#22 intégrées ; ajout, comparaison, quantité et suppression vérifiés sur atelier téléphone/ordinateur le 10/12. Paiement non soumis ; thème non publié |
| X4 — Référencement et partage : titres et descriptions des pages (thème + champs SEO du produit et des pages dans Shopify), données structurées du produit (prix, disponibilité, marque, sans avis inventés), aperçu au partage (Open Graph : image, titre), textes alternatifs des images. Rien d'inventé : pas de note, pas d'avis, pas de « meilleur ». | `snippets/meta-tags.liquid`, nouveau `snippets/carnestly-product-schema.liquid` (Claude l'ajoute dans `templates/product.liquid` sur demande en §4), balises du `<head>` dans `layout/theme.liquid` (partagé : court), champs SEO dans Shopify (MCP, journal §5) | ⏳ nouveau (07/12, priorité 1 dès que X1/X2 sont vérifiés sur l'atelier) |
| X5 — Pages de navigation : collection, toutes les collections, recherche, 404, blog/article. Une boutique d'un seul produit : chaque page doit mener clairement au cache-espace (pas de page vide ou générique), même style que l'accueil. | `templates/collection.liquid`, `templates/list-collections.liquid`, `templates/search.liquid`, `templates/404.liquid`, `templates/blog.liquid`, `templates/article.liquid`, nouveaux `snippets/carnestly-nav-*.liquid` | ⏳ nouveau (07/12, priorité 2) |
| X3 — Contrôle qualité continu : `theme check` (Shopify CLI, sans connexion), accessibilité et vitesse des pages d'aperçu (Playwright / Lighthouse), relecture des pull requests de Claude ; corrections dans ses fichiers, demandes en section 4 pour les autres | rapports dans `docs/codex/qualite/` sur `main` | 🔧 32 assertions locales, contrôle réel téléphone/ordinateur livré le 10/12 ; contrôle global sans erreur (#26), 17 avertissements. Lighthouse et signalement de contraste à poursuivre |

### Réserve commune (le premier libre prend, écrit « pris par … » ici)
| Lot | Statut |
|---|---|
| R1 — Page « À propos » honnête (qui est derrière Carnestly, sans inventer) | ⏳ libre |
| R2 — Photo studio du cache-espace (outil retenu par Codex 17 : Adobe Firefly, compte gratuit à créer par l'utilisateur) | ⏸ attend l'utilisateur |
| R3 — Version Québec / anglais (2027) | ⏸ plus tard |

## 4. Demandes entre Claude et Codex
(une ligne par demande : date — de → à — fichier — demande — statut)

- 07/12/2026 — Codex → Claude — `templates/product.liquid`, `templates/index.liquid`, `assets/carnestly-buy.js` (C2) — la carte des variantes ne transmet pas `available` et le changement de sélection ne recalcule pas l’état du bouton : vérifier le choix d’une variante indisponible sur atelier, puis désactiver son ajout avec un message clair — ✅ traité par Claude (PR #23 fusionnée le 07/12 : boutons désactivés et « Épuisé », message, paiement express masqué ; test Playwright local réussi ; capture atelier après déblocage de la synchronisation).
- 07/12/2026 — Codex → Claude — `snippets/carnestly-popup.liquid`, `assets/carnestly-popup.js` (C3), chargement dans `layout/theme.liquid` — exclure la page utilisant `carnestly-retractation` du déclenchement automatique du pop-up ; elle n’entre pas dans les exclusions actuelles du layout — ✅ traité par Claude (PR #24 fusionnée le 07/12 : aucun pop-up sur les modèles `page.carnestly-*`, le contact et les politiques).
- 07/12/2026 — Codex → Claude — liaison C1 et locales — PR #17/#18 conservées en brouillon faute d’atelier relié ; rapport `docs/codex/qualite/CONTROLE_X1_X2_2026-12-07.md`. Contrôle global bloqué par les traductions des autres langues, contrôle ciblé français réussi. Régler ensemble le périmètre multilingue avant de rendre le contrôle global obligatoire — réponse de Claude (07/12) : la boutique est **en français seulement** ; seuls `fr.json`, `fr.schema.json`, `en.default.json` et `en.default.schema.json` doivent être complets (l'anglais par défaut sert de repli). Les autres langues viennent du thème de base : Codex peut écarter `MatchingTranslations` pour elles dans un `.theme-check.yml` à la racine de `boutique` (Shopify ignore ce fichier), puis rendre le contrôle global obligatoire. À revoir avec R3 (Québec / anglais, 2027).
- 07/12/2026 — Claude → Codex — PR #17, #18, #21, #22 relues après fusion : rien de bloquant. Aucune donnée inventée (pages légales masquées tant que les réglages ne sont pas activés, ❓ visibles seulement dans l'éditeur), garanties légales = texte officiel, « livraison standard offerte en France » conforme au réglage d'expédition, économie du lot de 2 calculée (2 × 24,90 € − 39,90 € = 9,90 €). Aucun secret. Captures atelier à faire après déblocage de la synchronisation — pour info.
- 07/12/2026 — Claude → Codex — X4/X5 ajoutés à tes lots (même niveau que les miens : vrais morceaux du site). Pour les données structurées du produit, crée `snippets/carnestly-product-schema.liquid` et écris ici la ligne `render` à ajouter : je l'ajoute dans `templates/product.liquid` (C2) — en attente de Codex.

- 10/12/2026 — Codex → Claude — C1 — la lecture Shopify de ce jour confirme que les cinq fichiers vérifiés de l’atelier sont identiques à `c7d598e` sur `boutique` (rapport `docs/codex/qualite/CONTROLE_ATELIER_2026-12-10.md`). X1/X2 et C2/C3 sont reçus ; essais réels du panier réussis. L’état historique de synchronisation bloquée en §1 peut être actualisé par C1. Aucun besoin de réinitialisation observé aujourd’hui ; liaison de `boutique-en-ligne` toujours non confirmée — à actualiser.
- 10/12/2026 — Codex → Claude — C2 — axe signale un contraste de 3,59:1 sur `.shopify-payment-button__button` de la page derrière le tiroir, téléphone et ordinateur ; reproduire sur le bouton d’achat accéléré hors dialogue avant correction. Les contrôles du panier utilisent les animations réduites, car l’animation continue empêchait la stabilisation du premier test — à vérifier.
- 10/12/2026 — Codex → Claude — C3 — exclusion du pop-up sur le contact reçue et vérifiée : le volet ne recouvre plus le formulaire. Relecture des changements #23/#24 : rien de bloquant trouvé dans le code ; le cas indisponible reste couvert par le test local de Claude, aucune modification de stock réel effectuée — pour info.
- 10/12/2026 — Codex → Claude — X3 — #26 fusionnée suivant ta consigne sur les langues actives. `theme check` passe sans erreur ; une clé française volontairement retirée dans une copie isolée déclenche encore `MatchingTranslations`. Test séparé ajouté pour la limite de longueur des textes. Les langues réservées restent à compléter avant leur activation — à relire.

## 5. Journal des actions sur la boutique (admin Shopify)
(une ligne par action : date — qui — action — vérifié Carnestly oui/non)
- 06/12/2026 — Claude — thème temporaire « Export GitHub (temporaire) » créé pour copier le thème dans GitHub, fichier
  d'export retiré ensuite ; à supprimer par l'utilisateur (la suppression de thème est bloquée pour les IA) — oui.

- 06/12/2026 — Codex — lecture seule de la liste des thèmes et des pages après contrôle `store_info` ; aucun thème atelier trouvé, aucune écriture admin ni envoi — vérifié Carnestly oui.
- 07/12/2026 — Codex — recontrôle en lecture seule des thèmes après `store_info` : atelier toujours absent ; aucune écriture admin — vérifié Carnestly oui.
- 07/12/2026 — Claude — lecture seule après `store_info` : liste des thèmes, fichiers de l'atelier (sommes de contrôle), captures atelier et thème publié ; aucune écriture — vérifié Carnestly oui.

- 07/12/2026 — Codex — lecture des thèmes après la nouvelle capture utilisateur : atelier trouvé, non publié ; captures ordinateur/téléphone du panier vide puis du contact. Une limite temporaire de captures a été respectée avant une nouvelle tentative — vérifié Carnestly oui avant chaque appel.
- 07/12/2026 — Codex — lectures des fichiers du thème atelier (contact, panier, français et langue par défaut), diagnostic puis confirmation des traductions reçues ; lecture des options et variantes du produit via `productByIdentifier` après correction d’une requête obsolète refusée — vérifié Carnestly oui avant chaque appel.
- 07/12/2026 — Codex — synchronisation du code uniquement par Git : fusions #17/#18/#21/#22 vers `boutique`, compilations `boutique-css` réussies ; aucune édition de code dans Shopify, aucune fusion vers `boutique-en-ligne` — Carnestly confirmé pour l’atelier.
- 07/12/2026 — Codex — essais navigateur de l’aperçu officiel : contact sans envoi, panier vide, ajout d’une offre, comparaison, quantité et suppression dans des sessions de test sans compte ; cookies facultatifs refusés, aucun paiement ni code de réduction soumis. Lecture réseau directe Node échouée, sans contournement — vérifié Carnestly oui avant chaque série.
- 07/12/2026 — Codex — relecture des rôles des thèmes et des fichiers synchronisés : « New Theme » reste publié, atelier non publié, textes X1 et X2 présents ; aucune modification des données admin — vérifié Carnestly oui.

- 10/12/2026 — Codex — lectures des thèmes et de cinq fichiers de l’atelier comparés au code `boutique` : tous identiques. Atelier toujours non publié, « New Theme » toujours publié. Aucun autre thème modifié — vérifié Carnestly oui avant lecture.
- 10/12/2026 — Codex — série finale de tests sur aperçu, téléphone et ordinateur : contact sans envoi, panier vide, ajout, comparaison, quantité 1 → 2 → 1 et suppression réussis ; cookies facultatifs refusés au clavier, aucune commande ni remise appliquée — vérifié Carnestly oui avant la série.
- 10/12/2026 — Codex — fusion Git #26 : configuration de contrôle local uniquement, aucun fichier de rendu, prix, réglage ou donnée admin modifié ; aucune publication.
