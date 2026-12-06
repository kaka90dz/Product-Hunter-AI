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

## 9. Croisement avec l'audit de Codex (tâche 15) et publication (04/12/2026)

Source : `docs/codex/boutique/AUDIT_15.md`. Codex a écrit ses propositions sur une copie non publiée du thème
(« Codex – audit 15 », `214151954770`). Claude a relu chaque proposition et appliqué le **meilleur des deux** sur le
thème en ligne, puis publié.

**Repris de Codex (exactitude et sécurité)**
| Point | Avant | Après |
|---|---|---|
| Livraison | « Livraison offerte » | « Livraison offerte en France » (pastilles, bandeau, titre final) ; « Livraison standard offerte en France, avec suivi » (garanties), car l'Express reste payant |
| Rétractation | « 14 jours pour changer d'avis » | « 14 jours après réception pour changer d'avis » |
| Phrases absolues | « Tout ce qui glisse finit dedans », « L'espace est comblé », « les deux espaces sont bouchés », « Comble l'espace » | « les petits objets glissent facilement », « Une pièce rigide occupe l'espace », « Se place entre le siège avant et la console » |
| Sécurité | étape 3 « C'est posé. » | « Vérifiez que le siège coulisse et que la boucle reste libre. Si le cache gêne, retirez-le. » ; étape 1 « Voiture garée… » |
| Fiche produit (donnée Shopify) | « Vous le cherchez à tâtons, **parfois en roulant** » ; « Fini le téléphone… qui tombent » | « garez-vous d'abord : ne les cherchez jamais en roulant » ; description factuelle (contenu, mesures du fabricant, pose prudente) |
| Compatibilité | seulement en bas de page | une phrase **au moment de choisir**, juste au-dessus du bouton : « Pièce de 40 × 7 cm (mesures du fabricant) : vérifiez la place… » |
| FAQ | « toutes les étapes sont sur la page » ; délai non répondu | retour : « écrivez-nous : nous vous donnons l'adresse de retour » ; délai : « indiqué ici après notre première commande test » (honnête : inconnu aujourd'hui ❓) |
| Note photos | promesse de futures photos | « Photos du fabricant. » |
| Panier vide | phrase générique | « Choisissez votre couleur et votre offre pour ajouter le cache-espace. » |
| Téléphone | bandeau du haut sur 5 lignes quand l'appareil demande moins d'animations | 2 promesses, une ligne ; la barre d'achat collante apparaît aussi **avant** d'arriver au bouton (dès qu'on a fait défiler la galerie) |

Page produit aussi : accroche « Comble l'espace où tombent… » → « Deux caches rigides à glisser entre les sièges
avant et la console, là où tombent le téléphone, les clés et les frites. » ; « (9,90 € d'économie) » → « … par rapport à
2 lots achetés séparément » ; garantie « Livraison standard offerte en France, avec suivi ». Offre 1 lot : « Un côté
conducteur, un côté passager ». Version du thème `b88d1b8`, captures ordinateur + téléphone, **publiée le 04/12**.

**Pas repris (et pourquoi)** : Codex ajoutait « vérifiez… » dans presque chaque bloc (titres « Comment placer le
cache-espace », « Ce qui dépend de votre voiture », etc.). Une seule mise en garde claire au moment du choix + la FAQ
suffisent ; répéter dix fois la même réserve rend la page floue, ce que l'utilisateur ne veut pas (skill copywriting :
clarté, pas de remplissage). Titres concrets gardés : « Posé en 3 gestes, sans outil. », « Avant et après la pose. ».

**Reste ouvert (Codex, priorités 1, 4, 6)** :
- ❓ Délai de livraison réel : à mesurer avec la commande d'échantillon (utilisateur), puis l'écrire sur le site.
- Langue principale de la boutique = **anglais** (vérifié le 04/12 : `shopLocales` → `en` seule) : d'où « Buy it now »,
  « Privacy policy », « €24,90 » et un paiement en anglais. À changer par l'utilisateur dans l'administration
  (Paramètres > Langues : français par défaut). Pas modifiable par l'outil de Claude.
- Identité du vendeur, conditions de vente, modalités de retour complètes : tâches Codex 11 et 13.
- La copie « Codex – audit 15 » reste non publiée (elle peut être supprimée plus tard par l'utilisateur).

## 10. Images IA « une pièce » en ligne (05/12/2026, publié)

Images de Codex (tâche 14, PR #12, relue et fusionnée par Claude) : une pièce par image, sans texte, sans marque,
boucle dans l'ouverture ✅ (contrôle visuel de Claude). Mise en ligne :
- **Fiche produit (9 images)** : les 4 vraies photos du fabricant (pose avec téléphone, pose console, boucle, mesures),
  puis la pose IA côté conducteur, puis **une pièce par couleur** (noir, café, beige, rouge : découpées par Claude
  dans `couleurs_IA.webp`, fichiers et méthode dans `docs/boutique/images_ia/`). Chaque couleur est reliée à sa
  variante : pastilles, cartes « Choisir » et vignette de la barre collante montrent une seule pièce.
- Les 4 photos du fabricant qui montraient une **paire** sont **retirées de la fiche**, pas supprimées : copies dans
  Contenu > Fichiers (« sauvegarde-carnestly-05…08 ») et originaux toujours dans les Fichiers. Retour arrière possible.
- **Étiquette** « Image virtuelle · générée par IA » sur chaque image IA (accueil, fiche produit, photo du problème) ;
  note sous la galerie et texte des couleurs mis à jour. Les vraies photos ne portent pas d'étiquette.
- **Section « problème »** : le dessin animé est remplacé par l'image IA du téléphone tombé (sans le produit).
- Reste une paire : la photo des **mesures** (fabricant) → image une pièce demandée à Codex (tâche 16), avec 3 images
  pour « Posé en 3 gestes ». Images `ambiance_portrait_IA` et `ambiance_large_IA` gardées pour les vidéos et pubs.
- Version du thème `bc2ae4f`, captures ordinateur + téléphone, **publiée le 05/12** (D14, D15, D16).

## 11. Images de pose et des mesures, une pièce (06/12/2026, publié)

Images de Codex (tâche 16, PR #13, relue et fusionnée par Claude) : une pièce par image, mains seulement, voiture
garée, boucle dans l'ouverture, aucun texte ✅.
- **« Posé en 3 gestes »** (accueil et fiche produit) : chaque étape a son image (`carnestly-pose_1…3_IA.webp` dans
  Contenu > Fichiers), avec l'étiquette « Image virtuelle · générée par IA ».
- **Section des mesures** : la photo du fabricant (deux pièces, cotes dessinées) est remplacée par une pièce vue de
  dessus (`carnestly-mesures_IA.webp`) ; les mesures restent écrites par le site (« mesures du fabricant »).
- La photo des mesures du fabricant est **retirée de la fiche** (gardée dans les Fichiers). Il n'y a plus aucune image
  avec deux pièces sur la boutique (D16). Fiche produit : 3 vraies photos de pose + pose IA + 4 couleurs une pièce.
- Version du thème `8de850e`, captures ordinateur + téléphone, **publiée le 06/12**.

