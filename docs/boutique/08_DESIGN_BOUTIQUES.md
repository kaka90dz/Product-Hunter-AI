# 08 — Ce qui rend une boutique attirante : 10 boutiques regardées, et ce qu'on a appliqué à Carnestly

Date : 06/12/2026. Auteur : Claude. Demande de l'utilisateur : « elle tape pas dans l'œil… on dirait une boutique
générique » ; regarder 5 à 10 boutiques (pop-ups, polices, photos, animations), chercher des skills et des outils à
crédits gratuits, et mettre sur la page produit le même carrousel et le même choix que sur l'accueil.

Légende : ✅ vérifié (vu sur la page le 06/12/2026) · 🔶 indication non vérifiée · ❓ inconnu.

## 1. Méthode

- Un vrai navigateur (Chromium) a ouvert chaque boutique, sur ordinateur (1440 px) puis sur téléphone (iPhone 13).
  Pour chacune : l'accueil, 2 défilements et la première fiche produit trouvée. Le navigateur attendait 9 secondes
  avant la capture, pour voir les pop-ups. Il relevait aussi les polices réelles, les applications détectées dans le
  code, le nombre d'animations et les éléments fixés à l'écran.
- Règle du projet : sur un code 403 ou 429, on s'arrête. **ridge.com** a répondu 403 sur ordinateur : je n'ai pas
  utilisé ses données (la version téléphone s'est chargée car le script a continué tout seul ; elle est écartée et
  la règle est notée dans `config/sources.yaml`). **ourplace.com** n'a affiché qu'une page blanche (protection
  probable) : non analysé.
- Les captures restent hors du dépôt, qui est public (images d'autres marques).

## 2. Les 8 boutiques analysées

| Boutique | Police des titres ✅ | Ce qui attire l'œil ✅ | Ce qu'on ne copie pas (interdit chez nous) |
|---|---|---|---|
| miroclean.co (chiffon) | Montserrat 700 + Poppins | Mascotte dans le logo ; pop-up **jeu « essuyez le miroir pour découvrir votre cadeau »** ; logos de presse qui défilent ; vidéos de clients ; pastilles rondes sur les photos (« 100 jours », « 2+2 offerts ») | prix barrés, « -10 % code NOEL10 » permanent |
| lumic.fr (réglette LED) | Rubik / Poppins | Logo manuscrit ; **bande de gros chiffres** (98 %, +100 000, 4×) ; photo en forme arrondie « nuage » ; rangée d'icônes de confiance | compte à rebours « Black Friday » |
| bellutia.com (costume) | Inter 800 | **Étiquettes posées sur la photo produit** (« Extensible », « Sans plis ») ; tableau « La différence Bellutia » contre « les autres » ; date de livraison estimée ; pop-up e-mail moitié image, moitié formulaire | « Déjà 352 inscrits aujourd'hui », prix barrés |
| lunex-officiel.com (couette) | Archivo + titre en italique | Barre d'achat collante en bas (photo + couleur + bouton) ; pop-up « Vous avez gagné une offre mystère » ; blocs image + texte | compte à rebours, « 89 % vendu », jusqu'à -70 % |
| maisoncorval.com (portefeuille) | Poppins + **police machine à écrire** pour le nom du produit | **Photos sur un socle en pierre, fond beige uni** (look studio haut de gamme) ; photo d'artisan avec une carte blanche posée dessus ; **roue de la chance** en pop-up | « Presque épuisé », compte à rebours |
| relaxdrum.fr (tambour) | (non relevé) | Mots du titre colorés ; **bandeau qui défile** sous la photo d'accueil ; frise « Commandé → Expédié → Livré » avec dates ; « Un deuxième à offrir ? » (case à cocher) ; widget de jeu flottant | stock faible, compte à rebours de Noël |
| graza.co (huile d'olive, USA) | ITC Garamond Condensed + **GT Alpina Typewriter** | **Identité forte** : dessins faits main, mascottes olives, boutons avec ombre décalée « autocollant », grands aplats jaune et vert ; pop-up **quiz** (« Vous l'utilisez pour quoi ? ») | — |
| mous.co (coques, UK) | **T-Star 800 condensée, en capitales** | **Même palette que nous (noir + orange)** : photos sur fond gris à quadrillage « technique », bandeau orange, onglet vertical « -10 % » collé au bord de l'écran (pop-up discret), barre d'achat collante | « Biggest Black Friday », compte à rebours |

Applications vues le plus souvent ✅ : Klaviyo (e-mails et pop-ups) 7/8, Swiper (carrousels) 6/8, Kaching (lots
« achetez plus ») 4/8, Judge.me / Loox / Okendo / Trustpilot (avis) 7/8.

## 3. Ce qui fait la différence (synthèse)

1. **Une photo de produit « mise en scène »** : socle, fond uni, éclairage (Corval, Mous). C'est ce qui fait le plus
   « haut de gamme ». Les meilleures boutiques ont aussi une grande photo d'ambiance en haut de l'accueil.
2. **Des repères posés sur les photos** : étiquettes (Bellutia) et pastilles rondes (Miroclean, Relaxdrum). Le client
   comprend le produit sans lire.
3. **Un pop-up « jeu »** dans 6 boutiques sur 8 (roue, grattage, offre mystère, quiz). Il récupère l'e-mail contre
   une réduction. Mous fait plus discret : un onglet sur le bord de l'écran.
4. **Un bandeau qui défile** et une **barre d'achat collante** : presque partout.
5. **Une identité reconnaissable** : une police particulière (machine à écrire chez Corval et Graza, condensée chez
   Mous), des dessins (Graza), une mascotte (Miroclean). C'est ce qui manquait le plus à Carnestly.
6. **Des preuves** (avis, logos de presse, vidéos de clients). Nous n'en avons pas encore : on n'en invente pas. On
   les ajoutera après les premières ventes, avec une application d'avis vérifiés.
7. À ne pas copier : 6 boutiques sur 8 utilisent une fausse urgence (compte à rebours, « presque épuisé »,
   « 89 % vendu ») ou des prix barrés. C'est interdit chez nous (règles du projet et droit de la consommation).

Ce que disent les guides trouvés (Reddit n'a rien donné sur ce sujet ; forum Shopify et blogs) 🔶 : la cohérence
compte plus qu'un effet isolé ; la typographie, l'espace et la qualité des photos font l'essentiel du rendu
« premium » ; une boutique premium utilise des repères connus plutôt qu'une mise en page expérimentale.

## 4. Ce qui a été appliqué sur Carnestly (publié le 06/12/2026)

Fil conducteur : **l'intérieur de voiture sport, cuir noir et coutures orange**. Un détail propre au produit plutôt
qu'un effet générique (méthode du skill `frontend-design`).

| Changement | Où | Pourquoi (boutique qui le fait) |
|---|---|---|
| **Page produit = même bloc d'achat que l'accueil** : carrousel avec flèches et vignettes, pastilles de couleur avec photo, cartes « 1 lot / 2 lots », barre d'achat collante. La description du produit est passée dans un menu dépliant | page produit | demande de l'utilisateur |
| **Sceau rond qui tourne lentement** « LIVRAISON OFFERTE • EN FRANCE » sur la photo (affiché seulement si la livraison est vraiment gratuite) | accueil + produit | pastilles de Miroclean / Relaxdrum |
| **3 étiquettes sur la première photo**, qui apparaissent l'une après l'autre : « Fente pour le téléphone », « Passage pour la ceinture », « Pose sans outil ni colle » | accueil + produit | Bellutia |
| **Couture orange en pointillés** autour de l'offre choisie (comme la surpiqûre d'un siège) | accueil + produit | idée propre à Carnestly |
| **Bandeau orange penché** qui défile (« Le téléphone • Les clés • Les frites… ») avec deux lignes de couture | accueil | Relaxdrum, Miroclean, Mous |
| Titre qui monte en douceur à l'ouverture de la page | accueil + produit | — |
| La photo du problème se recadre doucement au défilement | accueil | — |
| Le panier « rebondit » quand le produit y arrive | accueil + produit | skill `e-commerce-retail` (ajout au panier) |
| Grain très léger sur toute la page, pour que le noir ne paraisse pas « plat » | tout le site | — |

Toutes les animations s'arrêtent pour les visiteurs qui ont réglé leur téléphone sur « réduire les animations ».
Vérifié en ligne le 06/12/2026 : aucune erreur dans la page ; les animations du sceau, des étiquettes et du titre
tournent bien.

Non modifiable ❓ : le bouton bleu « Acheter maintenant » est dessiné par Shopify (paiement accéléré). Sa couleur ne
se change pas depuis le thème (documentation Shopify : « closed shadow DOM »). Chez un client qui a Shop Pay, Apple Pay
ou PayPal, le bouton prend la couleur de ce service.

## 5. Ce qui reste à décider ou à faire

1. **Pop-up (décision de l'utilisateur)** : 6 boutiques sur 8 en ont un, presque toujours avec une réduction.
   Il faut l'accord de l'utilisateur pour un code de réduction (règle D15). Proposition : l'application gratuite
   **Shopify Forms**, un pop-up discret (onglet sur le bord de l'écran, comme Mous), « -10 % sur votre première
   commande contre votre e-mail », avec la case de consentement RGPD. Sans réduction, un pop-up n'apporte presque
   rien : mieux vaut ne pas en mettre.
2. **Une vraie photo « studio »** du cache-espace sur un socle, fond noir, lumière orange (style Corval / Mous) : à
   faire avec l'outil IA déjà choisi (D10, accord sur le coût à demander) ou avec les crédits gratuits ci-dessous.
   Toujours avec l'étiquette « Image virtuelle · générée par IA ».
3. **Avis vérifiés** (Judge.me a une offre gratuite 🔶) : seulement après les premières ventes.
4. **Date de livraison estimée** (Relaxdrum, Bellutia) : impossible tant que le délai réel n'est pas connu (la FAQ dit
   qu'il sera indiqué après la première commande test).

## 6. Skills et outils trouvés (Instagram, GitHub, Google)

Installés dans `.claude/skills/` après lecture (détail dans `.claude/skills/SOURCES.md`) :
- `frontend-design` (Anthropic, Apache-2.0) : méthode pour une direction visuelle qui ne fait pas « modèle tout fait ».
- `e-commerce-retail` (Dylan Tarre, MIT) : animations d'une boutique (durées, ajout au panier). Ses idées de compte à
  rebours et de « stock faible » sont interdites chez nous.

Examinés, non installés : `ui-ux-pro-max` (grosse base de données + programme à exécuter, conseils génériques) ;
les packs « Shopify store builder » vus en ligne (ils fabriquent une boutique entière et risquent d'écraser la nôtre) ;
les skills payants (5 à 59 $) : non, règle « aucun service payant ».

Outils de photos produit par IA avec crédits gratuits 🔶 (chiffres des sites des vendeurs, non vérifiés, conditions
d'usage commercial à lire avant tout usage ; tâche Codex 17) : Plinth (application Shopify, 3 crédits gratuits),
OpenArt (40 crédits sur 7 jours ; usage commercial réservé aux offres payantes selon un comparatif), Claid (50 crédits),
Dreamina (CapCut), Pebblely, PhotoGPT, Pixelbin.

## Sources

- Captures et relevés du 06/12/2026 (Chromium) : miroclean.co, lumic.fr, bellutia.com, lunex-officiel.com,
  maisoncorval.com, relaxdrum.fr, graza.co, mous.co. Écartés : ridge.com (403), ourplace.com (page blanche).
- [Forum Shopify : rendre une boutique plus « premium »](https://community.shopify.com/t/how-do-you-make-a-shopify-store-look-more-premium/600383)
- [Gravoc : pourquoi une boutique Shopify ne paraît pas « premium »](https://www.gravoc.com/2026/08/17/why-your-shopify-store-doesnt-feel-premium-how-to-fix-it/)
- [instant.so : rendre une boutique Shopify professionnelle](https://instant.so/blog/how-to-make-your-shopify-store-look-professional)
- [Shopify : personnaliser les boutons de paiement accéléré](https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout)
- [Skill e-commerce-retail (annuaire)](https://claudemarketplaces.com/skills/dylantarre/animation-principles/e-commerce-retail) ·
  [github.com/anthropics/skills](https://github.com/anthropics/skills) ·
  [github.com/nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Outils photo : [Plinth](https://apps.shopify.com/plinth), [OpenArt (comparatif)](https://openart.ai/blog/best-ai-product-photography-generators/),
  [Claid](https://claid.ai/blog/article/ai-lifestyle-photo-generators), [Dreamina](https://dreamina.capcut.com/ai-image/free-ai-product-photography),
  [Pixelbin](https://www.pixelbin.io/ai-tools/ai-product-photography)
