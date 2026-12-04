# 07 — Nouvelle page d'achat Carnestly avec les vraies photos (04/12/2026)

Demande de l'utilisateur : pas de thème payant ; « améliore toi-même la boutique, prends vraiment en compte les autres
boutiques » ; il a fourni 9 captures de la fiche AliExpress du produit.
✅ vérifié · 🔶 à confirmer (fournisseur / échantillon) · ❓ inconnu.

## 1. Où en est-on
- **Maquette complète faite** (page privée de l'utilisateur sur claude.ai) : https://claude.ai/artifact/Xjmsg7b9unhgnyMnUTWXQz
  Code : `docs/boutique/maquette/carnestly.html` (les photos ne sont **pas** dans GitHub, voir §3).
- **Appliquée et publiée sur Shopify le 04/12/2026** (boutique Carnestly, thème « New Theme ») : en ligne (§7).
- Vérifié le 04/12/2026 dans un navigateur robot (390 px et 1 440 px) : aucune erreur, pas de défilement de côté,
  choix couleur + lot → prix et photo mis à jour, barre d'achat collante qui apparaît après le bouton.

## 2. Ce qui change par rapport à l'aperçu du 03/12 (et d'où ça vient, doc 05)
| Nouveau | Pourquoi (doc 05) |
|---|---|
| **Galerie de 8 vraies photos** (posé avec téléphone et boucle, pose près du porte-gobelet, gros plan boucle, mesures, 4 couleurs), flèches, vignettes, compteur « 1 / 8 » | grande photo + vignettes en haut : 12/13 boutiques |
| **Choix de couleur** (Noir, Café, Beige, Rouge) qui change la photo | variantes visibles, comme Bellutia / Lunex |
| 4 bénéfices cochés, dont **fente pour le téléphone** et **ouverture pour la boucle** (visibles sur les photos) 🔶 | 3 à 5 avantages cochés : 12/13 |
| Cartes de lot avec badge « **Meilleur prix par lot** » (vrai : 19,95 € contre 24,90 €) ; pas « le plus vendu » (aucune vente) | lots : 13/13 |
| Bouton orange avec le prix, 4 garanties avec pictogrammes | pictogrammes de confiance : 8/13 |
| Accordéons « Caractéristiques » (40 × 7 cm **selon le fabricant**) et « Livraison et retours » | accordéons : 13/13 |
| Bandeau qui défile en haut + bande orange qui défile (« Le téléphone · Les clés · Les frites… ») | bandeaux animés fréquents |
| « Ce qu'il avale. » : dessin animé du trou noir (téléphone, clés, frites qui tombent) | titre problème → solution |
| « **Une pièce, trois rôles.** » : 3 cartes photo (comble l'espace / le téléphone a sa place / la boucle reste accessible) | bénéfices illustrés |
| « En 3 gestes. » + emplacement de la **vraie vidéo de pose** | comment ça marche : ≥ 5/13 ; vidéos : 10/13 |
| « **Les mesures.** » : photo des dimensions + conseil de mesurer avant d'acheter | guide de compatibilité : 6/13 |
| « **Quatre couleurs.** » : cartes cliquables | — |
| « Sans ou avec. » en deux colonnes ✕ / ✓ | comparaison : 9/13 |
| FAQ 8 questions (dont airbag prudente, couleurs) ; pied de page avec formulaire de rétractation | FAQ : 13/13 ; identité visible (point 10) |
| **Barre d'achat collante** en bas de l'écran (photo, couleur, prix, « Ajouter ») | — |

Toujours **absent** (doc 05 §4) : faux avis, fausses notes, prix barrés, compte à rebours, « plus que 3 en stock »,
fenêtre surgissante, « universel », « compatible airbags », toute promesse de sécurité.

## 3. Les photos
- 9 captures AliExpress découpées (interface AliExpress retirée) : dans le dossier local `data/photos_fournisseur/`
  (ignoré par Git) et dans les fichiers de la page privée ci-dessus (`photos/02.jpg` … `photos/10.jpg`), d'où une
  autre conversation peut les récupérer (outil Artifact, action « read » avec le chemin du fichier).
- **Pas dans GitHub** : le dépôt est **public** ✅ (vérifié le 04/12/2026) ; on n'y met pas les photos du
  fournisseur.
- Elles correspondent très probablement au **fournisseur A** (« boîte de rangement de fente, 2 pièces ») 🔶 : vérifier
  que la fiche commandée est bien celle des photos (forme, fente, ouverture pour la boucle, 4 couleurs).
- Sur la boutique : mention « Photos du fabricant » sous la galerie jusqu'à nos propres photos (après l'échantillon).

## 4. Faits utilisés et leur niveau de preuve
| Fait affiché | Source | Niveau |
|---|---|---|
| 40 × 7 cm | image 5/10 de la fiche fournisseur | 🔶 (« selon le fabricant ») |
| 2 pièces par lot | photos 6, 7, 8, 9, 10 | 🔶 |
| 4 couleurs : noir, café, beige, rouge | photos 7, 8, 9, 10 | 🔶 : vérifier la disponibilité de chaque couleur chez le fournisseur avant de les proposer |
| Fente qui tient un téléphone | photo 2 | 🔶 : tester avec l'échantillon (tenue, taille de téléphone) |
| Boucle de ceinture dans l'ouverture, reste accessible | photos 2, 3, 4 | 🔶 : contrôle obligatoire sur l'échantillon (tâche 09 de Codex : plaintes « gêne la boucle ») |
| Pose à la main, sans outil ni colle | forme du produit | 🔶 |
| Délai de livraison | — | ❓ : à mesurer avec la commande test |

## 5. Pour appliquer sur Shopify (prochaine conversation)
1. Vérifier que le connecteur est sur **Carnestly** (jamais la boutique BLOOPI du père de l'utilisateur).
2. Récupérer les photos depuis la page privée, les envoyer dans Shopify (Fichiers puis médias du produit).
3. Produit : options **Couleur** (4 valeurs) × **Quantité** (1 lot · 2 pièces / 2 lots · 4 pièces) = 8 variantes
   (seulement les couleurs confirmées chez le fournisseur) ; une photo par couleur.
4. Thème : `assets/carnestly.css` (repris de la maquette) + `templates/index.liquid` et `templates/product.liquid`
   reconstruits section par section ; garder `s-product-form` et le champ caché `id`, recalculé à partir de la couleur
   et du lot choisis.
5. Captures téléphone + ordinateur, test d'ajout au panier (sans commande), puis enregistrement.
6. Restent du doc 06 : langue principale en français, format « 24,90 € », vraies photos et vidéo après
   l'échantillon, délai réel, pages légales, adresse de contact.

## 6. Version 2 (04/12/2026) : animations et promos « comme les boutiques virales », en restant légal
Demande de l'utilisateur : « Rends la boutique plus attractive avec des animations et des promos, tous les trucs
que les boutiques virales font ». Testé dans un navigateur robot (téléphone + ordinateur) : aucune erreur.

**Animations ajoutées** : bouton d'achat qui « respire » avec un reflet qui passe ; badge « Meilleur prix par lot »
qui bouge ; bénéfices qui apparaissent un par un ; pastilles promo qui « sautent » à l'arrivée ; zoom de la photo au
survol ; cartes qui se soulèvent ; sections qui montent en douceur pendant le défilement ; chiffres des mesures qui
comptent (0 → 40 cm) ; **la photo vole jusqu'au panier**, le compteur rebondit, puis le **panier glisse depuis la
droite**. Tout s'arrête si le téléphone demande « moins d'animations » (réglage d'accessibilité).

**Promos ajoutées (toutes vraies)**
| Promo | Pourquoi c'est permis | Statut |
|---|---|---|
| **Livraison offerte** (bandeau, bloc d'achat, panier) | décidée dans le doc 01 (« 24,90 € TTC — livraison offerte ») ; 13/13 boutiques du doc 05 | ✅ décidé |
| **« Le 2e lot à 15 € »** | 39,90 € − 24,90 € = 15,00 € exactement : nos propres prix, pas un prix barré inventé | ✅ calcul exact |
| **Panier : « Le 2e lot à 15 € »** proposé quand le panier contient 1 lot (bouton « Ajouter ») | vente additionnelle vraie | ✅ |
| **−10 % sur la 1re commande contre l'e-mail** : onglet sur le côté + fenêtre une seule fois après 25 s (pas à l'arrivée) | vraie réduction sur notre prix réel ; texte d'accord pour les e-mails + désinscription | 🔶 **à valider par l'utilisateur** (reste estimé ≈ 11,30 € au lieu de 13,40 € pour 1 lot) ; code `BIENVENUE10` à créer dans Shopify |
| Logos de paiement (CB, Visa, Mastercard, Apple Pay, Google Pay) | | 🔶 à confirmer quand le paiement Shopify sera activé |
| Ligne « Commandez aujourd'hui, livré entre le … et le … » | prête dans le code, **cachée** tant que le délai n'est pas mesuré | ❓ délai à mesurer (commande test) |

**Volontairement non copié** (illégal en France ou contre nos règles) : compte à rebours qui recommence, « plus que
3 en stock », « 27 personnes regardent ce produit », faux avis et fausses notes, prix barré inventé, roue de la
fortune truquée, « vu à la télé ». Articles L112-1-1 et L121-4 du Code de la consommation (doc 05 §4).

**Idées à décider par l'utilisateur (non ajoutées)** : garantie « satisfait ou remboursé » 30 jours au lieu des 14
jours légaux (11/13 boutiques) ; offre 3 lots ; carrousel de vidéos verticales façon TikTok (dès que les vidéos IA
existent, avec la mention « Images virtuelles · générées par IA »).

## 7. Application sur Shopify (04/12/2026)
Connecteur vérifié sur **Carnestly** (m51f-bt0qpf-vk.myshopify.com, pas BLOOPI). Fait :
- **Produit** : 8 photos envoyées (4 de pose + 4 couleurs), options **Couleur** (Noir, Café, Beige, Rouge) ×
  **Offre** (1 lot – 2 pièces 24,90 € / 2 lots – 4 pièces 39,90 €) = 8 variantes, une photo par couleur.
- **Thème** (version enregistrée « Carnestly : page d'achat avec couleurs, galerie, barre collante et animations ») :
  - accueil = page d'achat : galerie 8 photos (flèches, vignettes, compteur 1/8), titre « Fin du trou noir. », prix +
    prix par siège, 4 bénéfices, pastilles de couleur (photos du produit), cartes de lot avec badge « Meilleur prix
    par lot », bouton d'achat qui respire avec un reflet, logos de paiement réels de la boutique, garanties,
    « Caractéristiques » et « Livraison et retours » ;
  - barre d'achat collante (apparaît sous le bouton, se cache au dernier appel) ; photo qui vole vers le panier ;
  - bandeau noir qui défile (en haut de toutes les pages) ; bandeau des objets avalés + dessin des objets qui tombent ;
  - « Une pièce, trois rôles. », « En 3 gestes. », « Les mesures. » (chiffres qui comptent), « Quatre couleurs. »
    (chaque carte choisit la couleur en haut), « Sans ou avec. », FAQ (question couleurs ajoutée), dernier appel ;
  - sections qui montent en douceur au défilement ; tout s'arrête si l'appareil demande « moins d'animations ».
- Vérifié : captures ordinateur (1 440 px) et téléphone (390 px) de l'accueil et de la page produit ; sur la page
  produit, les bénéfices passent à 4 et le choix Couleur + Offre fonctionne.
- Test du bon article (04/12) : « Café » + « 2 lots » → l'article envoyé au panier est bien Café / 2 lots (39,90 €,
  soit 9,98 € par siège) ✅. Test fait avec une modification temporaire, annulée ensuite. Commande non testée.

**Promesses gardées honnêtes**
| Point | Situation réelle | Ce que fait le thème |
|---|---|---|
| Livraison offerte | ✅ **vraie depuis le 04/12** (voir §8) ; avant : tarifs Shopify France = Standard 7,99 € (gratuit dès 65 €), Express 10,99 € | texte **caché** derrière un réglage de thème « Afficher « Livraison offerte » » (Personnaliser > Paramètres du thème > Carnestly), décoché ; à cocher seulement après passage du tarif Standard à 0 € (accord de l'utilisateur) |
| Le 2e lot à 15 € | ✅ 39,90 − 24,90 = 15,00 € | calculé depuis les vrais prix (s'adapte si un prix change) |
| 9,90 € d'économie | ✅ 2 × 24,90 − 39,90 | calculé |
| Logos de paiement | ✅ ceux activés dans la boutique (Visa, Mastercard, Amex, PayPal, Diners, Discover le 04/12) | lus dans Shopify, pas écrits à la main |
| −10 % contre l'e-mail | 🔶 non validé | **pas mis** |
| Panier : « Ajouter le 2e lot » | 🔶 | **pas mis** (le panier latéral du thème reste celui d'origine) |
| Délai « livré entre le … et le … » | ❓ | **pas mis** |
| Photos | 🔶 photos du fabricant | signalé sous la galerie |

**Reste à faire par l'utilisateur** : décider la livraison gratuite (tarif Standard
France à 0 €) ; langue principale en français et format « 24,90 € » (aujourd'hui « €24,90 ») ; fuseau horaire
Europe/Paris ; adresse e-mail de contact ; confirmer les 4 couleurs chez le fournisseur.

## 8. Textes clairs et livraison offerte (04/12/2026, publié)

**Pourquoi.** L'utilisateur : « la fin du trou noir, c'est pas beau […] je veux pas de phrases qui veulent rien
dire ». Les titres ont été réécrits avec deux skills vérifiés et installés dans le dépôt (`.claude/skills/copywriting`
et `.claude/skills/cro`, source : `.claude/skills/SOURCES.md`) : un titre dit **ce que fait le produit** ou **la
question du client**, sans formule vague ; chaque promesse est vérifiable.

| Section | Avant | Après |
|---|---|---|
| Titre d'achat | Fin du trou noir. | Bouchez l'espace entre le siège et la console. |
| Sous-titre | (formule générale) | Deux caches se glissent à la main, côté conducteur et côté passager. Le téléphone, les clés et les frites restent hors du trou. |
| Problème | Ce qu'il avale. | Votre téléphone est encore tombé sous le siège ? |
| Rôles | Une pièce, trois rôles. | Ce que fait chaque cache. |
| Pose | En 3 gestes. | Posé en 3 gestes, sans outil. |
| Mesures | Les mesures. | Vérifiez la place avant de commander. |
| Couleurs | Quatre couleurs. | Choisissez la couleur de votre intérieur. |
| Comparaison | Sans ou avec. / Sans | Avant et après la pose. / Sans cache-espace |
| FAQ | Vos questions. | Questions avant de commander. |
| Dernier appel | Le trou noir, c'est fini. | 24,90 € le lot de 2, livraison offerte. (prix lu dans Shopify) |
| Bouton final | Choisir ma couleur · 24,90 € | Choisir ma couleur (le prix est déjà dans le titre) |

**Livraison offerte : maintenant vraie** ✅. Réglage Shopify (Paramètres > Expédition et livraison, zone France) :
tarif « Livraison offerte (avec suivi) » à 0 €, Express 10,99 € ; l'ancien tarif Standard 7,99 € est supprimé. La
page « Livraison et retours » et la réponse FAQ le disent ; la Belgique n'est pas configurée (pas promise). Le
réglage du thème « Afficher « Livraison offerte » » est coché : bandeau, pastilles, garanties et dernier appel
l'affichent. Titres un peu plus petits (plus lisibles, 4 lignes au plus sur téléphone). Captures ordinateur +
téléphone vérifiées, version enregistrée et **publiée le 04/12/2026** (décisions D14 et D15).

**Deuxième avis.** Audit indépendant confié à Codex (tâche 15, `docs/codex/TACHES.md`).

