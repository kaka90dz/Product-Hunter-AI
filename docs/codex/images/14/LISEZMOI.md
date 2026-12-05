# Tâche 14 — Images IA pour Carnestly

Date de réalisation et de contrôle : **04/12/2026 (UTC)**.

Les images sont livrées pour relecture et intégration par Claude. Aucune image n’a été envoyée sur Shopify et aucune modification de la boutique n’a été faite.

## Utilisation

Afficher près de chaque image, en dehors du fichier : **« Images virtuelles · générées par IA »**. Les images d’ambiance illustrent une mise en situation, sans prouver une performance, une sécurité de pose ou une compatibilité universelle. La preuve devra venir des vraies vidéos. Ne pas assembler l’image « problème » et une ambiance pour présenter un test avant/après.

✅ Contrôle visuel : silhouette longue moulée, ouverture arrière, petite cuvette intermédiaire et longue fente présentes sur les images du produit ; aucun compartiment ajouté repéré. Aucun texte, logo ou visage visible dans les fichiers retenus. La boucle traverse l’ouverture dans les ambiances et son bouton reste visible. Aucun produit placé sur le bord extérieur du siège.

🔶 Ce contrôle compare les images aux photos disponibles, sans modèle technique ni produit physique. Il ne certifie pas une identité dimensionnelle parfaite. Les teintes, la texture et la pose sont des rendus IA ; les photos du fabricant restent les références du produit. ❓ Compatibilité réelle, comportement du siège et sécurité de pose non vérifiés par ces images.

## Fichiers et contrôles techniques

Source des dimensions et poids ci-dessous : fichiers locaux contrôlés avec ImageMagick le 04/12/2026. Tous les noms se terminent par `_IA` avant l’extension et tous les fichiers font moins de 1 500 000 octets.

| Fichier | Dimensions en pixels | Format | Poids exact en octets |
|---|---|---|---:|
| [couleurs_IA.webp](couleurs_IA.webp) | 1254 × 1254 | Carré | 85446 |
| [cafe_IA.webp](cafe_IA.webp) | 1254 × 1254 | Carré | 56566 |
| [ambiance_carre_IA.webp](ambiance_carre_IA.webp) | 1254 × 1254 | Carré | 255310 |
| [ambiance_portrait_IA.webp](ambiance_portrait_IA.webp) | 1120 × 1400 | 4:5 | 241304 |
| [ambiance_large_IA.webp](ambiance_large_IA.webp) | 1600 × 900 | 16:9 | 152182 |
| [probleme_IA.webp](probleme_IA.webp) | 1254 × 1254 | Carré | 261524 |

## Outil, modèle et traitement

Pour chaque fichier : outil **ChatGPT — `image_gen.imagegen`**, le **04/12/2026**. ❓ L’identifiant et la version du modèle ne sont pas communiqués par l’outil : aucune version n’est supposée ici. Références locales utilisées avec `referenced_image_paths`, fond opaque (`transparent_background: false`). L’image « problème » a été générée sans référence.

Les fichiers PNG produits par l’outil ont été convertis en WebP avec ImageMagick, qualité 88. Pour le portrait et la bannière, réduction proportionnelle et recadrage centré minime au pixel près pour obtenir exactement 4:5 et 16:9 ; aucun étirement du produit. Aucune retouche du contenu avec un autre outil.

Le premier essai café montrait deux pièces : il a été écarté et remplacé par une pièce unique après lecture de la décision D16 sur la dernière version de main. Le premier carré d’ambiance comportait le mot « PRESS » sur le bouton : il a été écarté et corrigé avec l’outil d’images. Seule la version corrigée est livrée et utilisée pour les déclinaisons. Les photos originales ont été téléchargées hors dépôt dans `/tmp/ref14/` ; elles ne sont pas jointes à cette livraison et ont uniquement été transmises à l’outil d’images autorisé.

## Références publiques

✅ Consultées et téléchargées le **04/12/2026** depuis la [fiche JSON publique de Carnestly](https://m51f-bt0qpf-vk.myshopify.com/products/cache-espace-siege-auto.json), champ `product.images`. Accès réussi sans connexion, sans contournement. Les liens ci-dessous désignent les références, pas des fichiers copiés dans le dépôt.

- Référence 01 : [Cache-espace noir posé entre le siège et la console, téléphone rangé dans la fente, boucle de ceinture dans l'ouverture](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-01-pose-telephone-boucle.jpg?v=1796384413).
- Référence 02 : [Cache-espace posé le long de la console, à côté du porte-gobelet](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-02-pose-console.jpg?v=1796384413).
- Référence 03 : [Gros plan : la boucle de ceinture passe dans l'ouverture du cache-espace](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-03-boucle-ceinture.jpg?v=1796384413).
- Référence 04 : [Mesures du fabricant : 40 cm de long, 7 cm de large](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-04-mesures.jpg?v=1796384412).
- Référence 05 : [Lot de 2 cache-espaces, couleur noir](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-05-noir.jpg?v=1796384412).
- Référence 06 : [Lot de 2 cache-espaces, couleur café, tenus à la main](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-06-cafe.jpg?v=1796384413).
- Référence 07 : [Lot de 2 cache-espaces, couleur beige](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-07-beige.jpg?v=1796384412).
- Référence 08 : [Lot de 2 cache-espaces, couleur rouge](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-08-rouge.jpg?v=1796384412).

## Invites exactes et différences par image

Les invites sont reproduites sans modification. Une instruction dans une invite exprime le résultat demandé ; elle ne constitue pas une certification du résultat.

### `couleurs_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : 05, 06, 07, 08.
- Différences et limites : Vue de dessus reconstruite et présentation côte à côte. Une pièce par couleur sert à montrer la palette : ce visuel ne représente pas le contenu du lot vendu. Teintes et grain interprétés ; le café paraît un peu plus chaud que sur la photo prise en voiture.

Invite exacte :

```text
Image e-commerce carrée sur fond blanc pur, vue de dessus orthographique. Montrer QUATRE pièces de cache-espace auto côte à côte, parfaitement parallèles et séparées, une noire, une café brun, une beige clair et une rouge bordeaux, dans cet ordre. Une pièce par couleur pour illustrer la palette, pas un lot vendu. Utiliser les quatre références pour reproduire exactement la géométrie et les couleurs : pièce longue étroite moulée rigide, bout étroit arrondi vers le haut, bout arrière plus large vers le bas avec grande ouverture ovale traversante, petite cuvette intermédiaire allongée asymétrique et très longue fente étroite dans la moitié avant, séparations intactes. Reproduire les proportions des photos, longueur environ six fois la largeur maximale de la tête, ne pas inventer d'autres compartiments. Texture grainée légère conforme aux références. Toutes les pièces intégralement visibles avec marges blanches généreuses. Ombres de studio très discrètes. Ni texte, ni logo, ni mains, ni accessoires. Format 1:1.
```

### `cafe_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : 05 pour la forme et l’angle ; 06 pour la couleur.
- Différences et limites : Fond, éclairage et ombres reconstruits. Une seule pièce café, selon l’angle de la photo du lot noir (décision D16). La teinte café et le grain restent une interprétation, sans étalonnage colorimétrique.

Invite exacte :

```text
Créer une image e-commerce carrée sur fond blanc pur avec UNE SEULE pièce de cache-espace auto café, jamais deux. La première référence noire sert à la géométrie et à l'angle : isoler une seule des pièces, entièrement visible en diagonale, grande ouverture arrière en bas à gauche, extrémité étroite arrondie en haut à droite. Reproduire fidèlement le contour asymétrique moulé rigide, les proportions longues et fines, la grande ouverture ovale traversante, la petite cuvette intermédiaire et la très longue fente étroite avant, sans nouveau compartiment. La seconde référence sert à la teinte brun café légèrement grisée et à la texture grainée. Même angle de vue que la référence noire, pièce unique centrée avec grandes marges blanches, ombre de studio douce. Aucun texte, logo, main, décor ou dimension. Pas de couture ajoutée. Format 1:1.
```

### `ambiance_carre_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : 05, 01, 03.
- Différences et limites : Habitacle entièrement virtuel, éclairage et texture reconstruits. Rangements vides. Inscription du bouton rouge retirée. Cette pose ne valide ni une voiture réelle ni la liberté de mouvement du siège.

Invite exacte :

```text
Créer une image d'ambiance carrée 1:1, photographie réaliste d'une voiture moderne générique à l'arrêt, sans personne, sans marque. Vue rapprochée depuis la porte conducteur ouverte, dirigée vers le siège conducteur noir à GAUCHE et la console centrale à DROITE. Lumière douce naturelle, tons charbon élégants. Entre le bord INTERIEUR du siège conducteur et la console, installer UNE pièce noire rigide exactement identique aux références jointes : long corps mince moulé grainé, grande ouverture ovale à l'arrière, petite cuvette intermédiaire, longue fente étroite avant. Conserver les proportions et la forme exacte visibles dans la référence sur fond blanc. La boucle de ceinture passe verticalement DANS l'ouverture arrière, sa base entourée par le contour du produit, bouton rouge entièrement visible et accessible. Le produit reste le long de la console, jamais sur le bord extérieur du siège. Le rangement est VIDE : aucun téléphone ni objets, aucune démonstration de charge. Montrer la totalité de la pièce avec un peu de siège, console et accoudoir autour. Pas de volant identifiable, pas d'écran actif, ni texte même sur le bouton rouge, ni logo, ni marque, ni visage, ni scène de conduite. Il s'agit d'une illustration d'ambiance et pas d'une preuve de compatibilité.
```

Deuxième invite, correction appliquée au premier résultat :

```text
Retouche locale stricte de cette image. Conserver intégralement la scène, le cadrage carré, tous les objets et la géométrie du cache-espace. Effacer uniquement les lettres gravées PRESS sur la surface rouge du bouton de ceinture : rendre cette surface rouge unie avec la même lumière et texture, aucune lettre ni symbole. Aucun autre changement. Aucun texte dans l'image.
```

### `ambiance_portrait_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : Image ambiance carrée corrigée de cette série.
- Différences et limites : Extension virtuelle de la même scène vers le haut et le bas. Des détails de sellerie sont reconstruits. Même limite de compatibilité que le carré.

Invite exacte :

```text
Décliner l'image de référence au format PORTRAIT exact 4:5, par extension de la scène en haut et en bas. Même habitacle, même éclairage, même siège conducteur, console, accoudoir et cache-espace noir. Préserver exactement le produit, ses proportions, la grande ouverture autour de la boucle, sa petite cuvette et sa longue fente vide. Conserver la totalité du produit visible, sans l'étirer, sans changer l'angle. Bouton de ceinture rouge UNI sans inscription. Voiture immobile vide. Aucun texte, logo, marque, personne, écran actif, téléphone ou accessoire ajouté. Photo d'ambiance réaliste douce, format vertical 4:5.
```

### `ambiance_large_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : Image ambiance carrée corrigée de cette série.
- Différences et limites : Extension virtuelle du décor à gauche, avec une zone sombre pour le texte. Le produit reste à droite. Même limite de compatibilité que le carré.

Invite exacte :

```text
Étendre la scène de référence en une bannière horizontale très large, rapport exact 16:9. Même voiture générique à l'arrêt, mêmes matières noires, même lumière douce. Placer l'ensemble du cache-espace et la boucle de ceinture dans la moitié DROITE de l'image, entièrement visibles, sans déformation. Préserver la forme du produit : ouverture ovale autour de la boucle, petite cuvette, très longue fente étroite vide et mêmes proportions. La moitié GAUCHE doit être une zone calme très sombre de sellerie noire légèrement floue, sans objet saillant, réservée à du texte qui sera ajouté séparément ; NE PAS écrire le texte. Élargir naturellement le cadrage depuis la porte conducteur. Bouton de boucle rouge uni sans lettres. Aucun logo, aucune marque, aucune personne, aucun téléphone, aucun texte, aucun écran actif. Image d'ambiance seulement, pas une démonstration de performance.
```

### `probleme_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 04/12/2026.
- Références : Aucune référence envoyée pour cette image.
- Différences et limites : Scène et téléphone entièrement fictifs, sans produit. Illustration du problème uniquement ; ne pas en faire un avant/après présenté comme un test réel.

Invite exacte :

```text
Créer une photographie d'illustration carrée 1:1, rapprochée, de l'espace étroit entre un siège de voiture moderne noir et une console centrale sombre. Voiture générique à l'arrêt, vide, sans personne. Un smartphone générique sans marque a glissé profondément dans cet espace : on distingue seulement une partie de son écran noir éteint et de sa tranche grise dans l'ombre, en contrebas du coussin du siège. Le téléphone n'est PAS rangé dans un accessoire. Aucun cache-espace, aucun bac, aucun organisateur, aucune pièce ajoutée entre siège et console : simple vide étroit naturel. Cadrage et lumière rendent le téléphone perdu compréhensible sans exagérer la largeur du vide. Texture réaliste de sellerie, lumière de jour douce, palette neutre. Aucun logo, aucune marque de voiture, aucun texte, aucun visage, aucune main, aucune scène de conduite ou d'accident. Image seule, pas de montage avant/après, aucune promesse ni preuve de performance.
```

## Bilan des accès

Aucune source inaccessible pendant cette reprise. Aucun achat, abonnement, appel à une API payante ou compte créé. Les outils de recherche du dépôt n’ont pas été utilisés ; seules les références publiques et l’outil d’images demandé ont servi.
