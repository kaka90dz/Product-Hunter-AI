# Tâche 16 — Vue du produit et gestes de pose

Réalisé et contrôlé le **06/12/2026 (Europe/Paris)**, depuis `main` au commit `0e133ee`.

Quatre images pour compléter la tâche 14. Chaque image montre **une seule pièce** conformément à D16. Les fichiers sont destinés à la relecture et à l’intégration par Claude ; aucune action Shopify ni publication réalisée.

## Fichiers

Les dimensions et poids ci-dessous viennent des fichiers locaux, contrôlés avec ImageMagick le 06/12/2026. Tous sont carrés, en WebP, sous la limite de 1 500 000 octets demandée.

| Fichier | Usage | Dimensions | Poids exact |
|---|---|---|---:|
| [mesures_IA.webp](mesures_IA.webp) | Vue du dessus, pièce noire sur fond blanc, sans cote ni chiffre. | 1254 × 1254 px | 28362 octets |
| [pose_1_IA.webp](pose_1_IA.webp) | Pièce tenue au-dessus de l’espace vide, siège en position reculée. | 1254 × 1254 px | 191084 octets |
| [pose_2_IA.webp](pose_2_IA.webp) | Deux mains guident la pièce ; la boucle passe dans l’ouverture. | 1254 × 1254 px | 194262 octets |
| [pose_3_IA.webp](pose_3_IA.webp) | Pièce en place, siège remis, boucle visible et rangements vides. | 1254 × 1254 px | 232094 octets |

## Contrôle et intégration

✅ Contrôle visuel des résultats : une seule pièce par image ; longue fente, cuvette intermédiaire et ouverture arrière présentes ; aucun ajout de compartiment repéré. Pas de texte, logo, chiffre, trait de cote, visage ou écran actif. Porte ouverte et habitacle vide pour la pose ; aucun objet dans les rangements. La boucle traverse l’ouverture aux étapes de mise en place et de pose finie, avec le bouton rouge visible.

Les scènes sont composées depuis la porte conducteur d’une voiture à conduite à gauche, avec le siège conducteur au premier plan et la console sur son côté intérieur. Le volant est hors cadre dans les versions retenues. Les images illustrent les gestes, sans certifier le déplacement réel du siège ni la compatibilité avec un modèle de voiture.

🔶 Forme comparée visuellement aux références validées de la tâche 14 : pas de déformation manifeste repérée. Grain, ombres, mains, habitacle et positions sont reconstruits. Ce contrôle n’atteste pas une identité dimensionnelle parfaite avec l’objet physique.

❓ Aucun test physique de pose, de coulissement du siège, de fonctionnement de la ceinture ou de dégagement d’airbag. L’absence de zone d’airbag identifiable dans l’image ne constitue pas une vérification d’un véhicule réel. Garder la consigne de sécurité déjà présente sur le site ; ne pas utiliser ces illustrations comme preuve de performance ou de compatibilité universelle.

Afficher près de chaque visuel **« Image virtuelle · générée par IA »**, hors du fichier. Les mesures restent écrites par le site avec leur attribution au fabricant : `mesures_IA.webp` ne contient ni chiffre ni trait. Les étapes montrent la pose, sans montage comparatif présenté comme une preuve d’efficacité.

## Sources et outil

- Références IA déjà validées : [palette de la tâche 14](../14/couleurs_IA.webp) et [ambiance carrée](../14/ambiance_carre_IA.webp), provenance et invites dans [le guide 14](../14/LISEZMOI.md). Consultées le 06/12/2026.
- [Fiche JSON publique de Carnestly](https://m51f-bt0qpf-vk.myshopify.com/products/cache-espace-siege-auto.json), champ `product.images`, consultée le 06/12/2026. Accès réussi sans connexion ni contournement.
- [Photo 03 du fabricant : boucle dans l’ouverture](https://cdn.shopify.com/s/files/1/1136/1589/6914/files/carnestly-03-boucle-ceinture.jpg?v=1796384413), téléchargée le 06/12/2026 dans `/tmp/ref16/`, utilisée uniquement comme référence de pose dans l’outil d’images. La photo 01 a aussi été téléchargée, sans servir à la génération. Aucune photo du fabricant ajoutée au dépôt.
- Pour chaque fichier : **ChatGPT — `image_gen.imagegen`**, le **06/12/2026**. ❓ Version et identifiant du modèle non communiqués par l’outil. Références locales via `referenced_image_paths`, fond opaque (`transparent_background: false`).
- Conversion technique PNG → WebP par ImageMagick, qualité 88, sans redimensionnement, recadrage ni retouche du contenu. Corrections visuelles réalisées uniquement avec l’outil d’images.

## Invites exactes par fichier

Les invites ci-dessous décrivent ce qui a été demandé ; elles ne certifient pas le résultat. Ordre de création : vue du produit, pose finie et sa correction, préparation et sa correction, insertion. Les PNG corrigés ont servi de références aux étapes suivantes. Seules les versions finales sont livrées.

### `mesures_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 06/12/2026.
- Références envoyées, dans cet ordre : `../14/couleurs_IA.webp`, pièce noire à gauche.
- Différences avec le réel : Pièce isolée et recentrée par l’IA ; grain et ombre reconstruits. Vue illustrative, pas un plan technique à l’échelle.

Invite exacte :

```text
Retouche de l'image fournie pour une fiche produit. Garder UNIQUEMENT la pièce NOIRE située tout à gauche, enlever entièrement les trois pièces colorées. Recentrer cette seule pièce noire sur un fond blanc pur carré 1:1, vue orthographique strictement de dessus, orientée verticalement : bout étroit en haut et grande ouverture ovale en bas. Reproduire EXACTEMENT sa géométrie, sa taille relative et ses proportions, son contour asymétrique, sa grande ouverture arrière traversante, sa petite cuvette intermédiaire et sa très longue fente étroite avant. Ne pas redessiner ni simplifier ces détails. Pièce intégralement visible avec marge blanche, ombre légère. Une seule pièce, aucune autre pièce ou accessoire. Aucun chiffre, aucune mesure, aucun trait de cote, flèche, texte, logo, main ou décor. Cette image servira à une section mesures dont les indications seront ajoutées séparément par le site.
```

### `pose_1_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 06/12/2026.
- Références envoyées, dans cet ordre : `pose_3_IA` corrigée et `mesures_IA` (PNG avant conversion).
- Différences avec le réel : Main, habitacle et position du siège virtuels. L’interstice a été corrigé pour retirer une surface pleine apparue au premier essai. La position du siège et l’alignement de la main sont indicatifs.

Invite exacte :

```text
À partir de la première image, créer l'étape PRÉPARATION de la pose, image carrée 1:1, même voiture noire générique GARÉE, même porte conducteur ouverte, même angle et lumière. Conduite à gauche : siège conducteur au premier plan, console au-delà, volant hors cadre. Le siège conducteur est reculé vers l'arrière (bas gauche de l'image), laissant l'espace le long de la console dégagé. Retirer le cache-espace actuellement installé : cet espace doit être VIDE et le réceptacle de ceinture rouge seul doit en émerger. UNE SEULE pièce noire est maintenant tenue au-dessus de cet espace par une main adulte naturelle entrant par la porte ouverte : main sous le produit, produit tenu horizontalement, parallèle à la console, sans flexion, quelques centimètres au-dessus de sa future place. Grande ouverture arrière vers le bas gauche, alignée au-dessus de la boucle, petite cuvette au milieu puis longue fente étroite vers le haut droit. Reproduire EXACTEMENT la pièce de la deuxième référence (contour, proportions, grain, trois zones distinctes). Le produit n'est pas encore enfilé sur la boucle. Montrer la totalité de cette pièce suspendue et le vide en dessous. Une seule main et un petit morceau de poignet, aucun corps ni visage. Ni seconde pièce, ni duplicata dans l'espace. Aucun texte, logo, chiffre, flèche, écran actif ou objet. Bouton de boucle rouge uni sans lettres. Pas de conduite, pas de performance, aucun contact avec une zone d'airbag.
```

Correction envoyée avec le premier résultat comme seule référence :

```text
Correction locale de la scène fournie. Garder la main, l'unique pièce qu'elle tient et toute sa géométrie EXACTEMENT inchangées. Corriger la zone SOUS la pièce tenue : actuellement une large plateforme noire plate remplit l'espace entre siège et console, ce qui est incorrect. Supprimer cette plateforme et montrer un véritable interstice étroit, profond, sombre et vide entre la paroi verticale de la console et le bourrelet intérieur du siège. Le réceptacle de ceinture rouge émerge de cet interstice sur sa tige normale, sans plaque ni accessoire autour de sa base. Ne pas élargir le vide latéralement : largeur comparable à celle du produit. Le siège est reculé longitudinalement pour faciliter l'accès, son bord avant arrive un peu en arrière du levier. Voiture garée porte conducteur ouverte, conduite à gauche, volant hors cadre. Le seul produit visible reste celui dans la main, au-dessus du vide, pas encore installé. Conserver même lumière et cadrage carré. Ni texte, logo, chiffre, flèche, visage, écran actif, deuxième pièce, ni changement du produit.
```

### `pose_2_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 06/12/2026.
- Références envoyées, dans cet ordre : `pose_1_IA` corrigée, `pose_3_IA` corrigée et `mesures_IA` (PNG avant conversion).
- Différences avec le réel : Mains et insertion simulées ; le contact, le jeu et l’effort nécessaire ne sont pas mesurés. L’avant est légèrement soulevé. La perspective et le grain varient un peu par rapport aux vues statiques.

Invite exacte :

```text
Créer l'étape INTERMÉDIAIRE de la même série de pose, format carré 1:1, même habitacle, même cadrage et lumière que la première référence. Voiture garée porte conducteur ouverte, conduite à gauche, siège conducteur au premier plan encore reculé, console au-delà et volant hors cadre. UNE SEULE pièce noire est en train d'être descendue dans l'interstice entre siège et console par DEUX mains adultes naturelles entrant depuis la porte : une main tient le bord de la grande ouverture arrière SANS couvrir le bouton rouge, l'autre guide l'extrémité étroite avant. Les mains sont sur les bords, doigts anatomiquement corrects, et laissent les rangements visibles. La boucle de ceinture passe DÉJÀ à travers la grande ouverture arrière : le bouton rouge uni et le corps du réceptacle émergent au-dessus, avec un peu de jeu visible autour de sa base, comme dans la deuxième référence qui montre la pose finie. La pièce reste légèrement soulevée à l'avant en cours d'insertion, sans pli ni déformation. Reproduire EXACTEMENT la pièce de la troisième référence : corps rigide long, contour, proportions, grande ouverture arrière, petite cuvette intermédiaire et longue fente étroite avant vides. Pas de seconde pièce dessous, pas de fusion entre doigts et produit. Aucun texte, logo, chiffre, flèche, visage, corps ou écran actif. Pas d'objet retenu, aucune preuve d'efficacité ni scène de conduite. Produit au niveau du coussin près de la console, loin des dossiers et zones d'airbag.
```

### `pose_3_IA.webp`

- Outil : ChatGPT — `image_gen.imagegen` ; modèle non communiqué.
- Date : 06/12/2026.
- Références envoyées, dans cet ordre : `../14/ambiance_carre_IA.webp`, `mesures_IA` (PNG) et photo publique 03 du fabricant.
- Différences avec le réel : Habitacle et position du siège virtuels. Le premier essai plaçait mal un volant : il a été écarté et corrigé. Dans la version livrée, le volant est hors cadre. Le bouton rouge sans inscription suit la consigne graphique, pas tous les boutons réels.

Invite exacte :

```text
Créer une image carrée 1:1, étape finale d'une série illustrant la pose d'un cache-espace. Reprendre le même habitacle noir générique et l'angle depuis la porte conducteur de la première référence. Voiture GARÉE, porte conducteur ouverte, conduite à GAUCHE. Siège conducteur vide à sa position normale. Montrer UNE SEULE pièce noire installée entre le bord intérieur du siège conducteur et la console centrale, avec la totalité du produit visible. Reproduire exactement sa géométrie issue de la deuxième référence : grande ouverture ovale traversante à l'arrière, petite cuvette intermédiaire, longue fente étroite avant, silhouette fine moulée rigide, texture grainée. La base du réceptacle de ceinture passe DANS l'ouverture arrière, son bouton rouge entièrement dégagé au-dessus et accessible, avec un peu de jeu autour ; le troisième document montre ce principe seulement. Le bouton doit être ROUGE UNI, sans lettres ni inscription. La fente et la cuvette sont VIDES. Aucune main nécessaire dans cette dernière étape. Cadrage un peu plus large que la première référence pour distinguer la porte ouverte et un petit arc de volant sans marque devant le siège conducteur, en haut de l'image ; console côté intérieur et siège passager au-delà. Aucune personne ni visage, aucun logo, aucun texte, aucun écran actif, aucun objet retenu, aucune flèche. Produit seulement au niveau du coussin près de la console, loin des dossiers et zones d'airbag. Lumière de jour douce, voiture immobile, pas une preuve de performance ou de compatibilité.
```

Correction envoyée avec le premier résultat comme seule référence :

```text
Corriger cette image de voiture : le volant visible en haut à gauche est mal placé, il est à supprimer ENTIÈREMENT. Remplacer seulement ce volant et son support par la continuité naturelle sombre de la portière passager en arrière-plan. Le vrai volant côté conducteur reste HORS CADRE, vers le haut à droite devant le siège au premier plan ; ne dessiner aucun volant. Conserver absolument le siège conducteur au premier plan, la porte ouverte à gauche, la console et le cache-espace unique sans modifier leur position, leurs proportions ou leurs formes. Préserver la boucle de ceinture rouge unie dans l'ouverture, les deux rangements vides, la lumière et le cadrage carré. Voiture garée conduite à gauche, vue depuis sa porte conducteur ouverte. Aucune personne, aucun texte, logo, marque, écran actif ni second produit.
```

## Accès et dépenses

Aucune source inaccessible lors de cette réalisation. Aucun achat, abonnement, compte créé ou appel à une API payante. Aucun appel Serper, Meta, Undercart ou Reddit. L’outil d’images inclus dans la session a été utilisé pour la génération demandée.
