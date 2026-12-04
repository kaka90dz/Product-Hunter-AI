# 07 — Nouvelle page d'achat Carnestly avec les vraies photos (04/12/2026)

Demande de l'utilisateur : pas de thème payant ; « améliore toi-même la boutique, prends vraiment en compte les autres
boutiques » ; il a fourni 9 captures de la fiche AliExpress du produit.
✅ vérifié · 🔶 à confirmer (fournisseur / échantillon) · ❓ inconnu.

## 1. Où en est-on
- **Maquette complète faite** (page privée de l'utilisateur sur claude.ai) : https://claude.ai/artifact/Xjmsg7b9unhgnyMnUTWXQz
  Code : `docs/boutique/maquette/carnestly.html` (les photos ne sont **pas** dans GitHub, voir §3).
- **Pas encore appliquée sur Shopify** : la boutique a été enregistrée sur un compte Shopify, et le connecteur de
  cette conversation n'a plus le droit d'y accéder (« needs you to sign in again »). À faire dans une **nouvelle
  conversation**, après reconnexion du connecteur Shopify avec le compte qui possède Carnestly (§5).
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
