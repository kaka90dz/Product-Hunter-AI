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
- État de la liaison : ⏳ **en attente de l'utilisateur** (installer l'application GitHub de Shopify et relier les deux
  branches). Tant que ce n'est pas fait, on travaille déjà dans les branches ; rien n'arrive sur la boutique.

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
| C1 — Liaison GitHub ↔ Shopify : branches, compilation CSS, bascule du thème publié, contrôle visuel après bascule | `.github/workflows/boutique-css.yml` | 🔧 en cours (branches et CSS faits ; attend l'utilisateur pour la liaison) |
| C2 — Accueil et page produit : bloc d'achat, galerie, effets, vitesse d'affichage (LCP) | `templates/index.liquid`, `templates/product.liquid`, `assets/carnestly-buy.js`, `assets/carnestly-effects.css`, `assets/carnestly-count.js`, `snippets/lcp-preload.liquid` | ⏳ |
| C3 — Pop-up -10 % et premier e-mail de bienvenue (Shopify Email, gratuit) | `snippets/carnestly-popup.liquid`, `assets/carnestly-popup.js` | ⏳ |

### Lots de Codex
| Lot | Fichiers possédés | Statut |
|---|---|---|
| X1 — Pages de confiance et légales dans le thème : modèles de pages (mentions légales, conditions de vente, livraison et retours, contact, **fonction de rétractation en ligne**), encadré des garanties légales, liens du pied de page. Reprendre la liste « avant la première vente » de `docs/codex/RELECTURE_APERCU_13.md`. Les informations d'identité manquantes (nom, adresse, SIRET…) restent **❓ signalées**, jamais inventées ; une page incomplète n'est pas reliée au menu. | `templates/page*.liquid`, `templates/customers/**` (si besoin), nouveaux `snippets/carnestly-legal-*.liquid`, pied de page dans `layout/theme.liquid` (partagé : court) | 🔧 Code préparé : PR #17 ; activation légale et captures atelier en attente |
| X2 — Panier et passage à la commande : tiroir panier et page panier clairs, offre honnête « passer à 2 lots », rappel livraison offerte, accessibilité | `snippets/cart-drawer.liquid`, `snippets/cart-line-item.liquid`, `snippets/cart-discount-*.liquid`, `templates/cart.liquid`, `assets/s-cart.js`, `assets/cart-feedback.js` | 🔧 Code préparé : PR #18 ; contrôle Shopify atelier en attente |
| X3 — Contrôle qualité continu : `theme check` (Shopify CLI, sans connexion), accessibilité et vitesse des pages d'aperçu (Playwright / Lighthouse), relecture des pull requests de Claude ; corrections dans ses fichiers, demandes en section 4 pour les autres | rapports dans `docs/codex/qualite/` sur `main` | 🔧 Premier contrôle local livré le 07/12 ; 30 assertions réussies, dette de traductions signalée ; aperçu/Lighthouse en attente |

### Réserve commune (le premier libre prend, écrit « pris par … » ici)
| Lot | Statut |
|---|---|
| R1 — Page « À propos » honnête (qui est derrière Carnestly, sans inventer) | ⏳ libre |
| R2 — Photo studio du cache-espace (outil retenu par Codex 17 : Adobe Firefly, compte gratuit à créer par l'utilisateur) | ⏸ attend l'utilisateur |
| R3 — Version Québec / anglais (2027) | ⏸ plus tard |

## 4. Demandes entre Claude et Codex
(une ligne par demande : date — de → à — fichier — demande — statut)

- 07/12/2026 — Codex → Claude — `templates/product.liquid`, `templates/index.liquid`, `assets/carnestly-buy.js` (C2) — la carte des variantes ne transmet pas `available` et le changement de sélection ne recalcule pas l’état du bouton : vérifier le choix d’une variante indisponible sur atelier, puis désactiver son ajout avec un message clair — à traiter.
- 07/12/2026 — Codex → Claude — `snippets/carnestly-popup.liquid`, `assets/carnestly-popup.js` (C3), chargement dans `layout/theme.liquid` — exclure la page utilisant `carnestly-retractation` du déclenchement automatique du pop-up ; elle n’entre pas dans les exclusions actuelles du layout — à traiter avant activation de X1.
- 07/12/2026 — Codex → Claude — liaison C1 et locales — PR #17/#18 conservées en brouillon faute d’atelier relié ; rapport `docs/codex/qualite/CONTROLE_X1_X2_2026-12-07.md`. Contrôle global bloqué par les traductions des autres langues, contrôle ciblé français réussi. Régler ensemble le périmètre multilingue avant de rendre le contrôle global obligatoire — en attente.

## 5. Journal des actions sur la boutique (admin Shopify)
(une ligne par action : date — qui — action — vérifié Carnestly oui/non)
- 06/12/2026 — Claude — thème temporaire « Export GitHub (temporaire) » créé pour copier le thème dans GitHub, fichier
  d'export retiré ensuite ; à supprimer par l'utilisateur (la suppression de thème est bloquée pour les IA) — oui.

- 06/12/2026 — Codex — lecture seule de la liste des thèmes et des pages après contrôle `store_info` ; aucun thème atelier trouvé, aucune écriture admin ni envoi — vérifié Carnestly oui.
- 07/12/2026 — Codex — recontrôle en lecture seule des thèmes après `store_info` : atelier toujours absent ; aucune écriture admin — vérifié Carnestly oui.
