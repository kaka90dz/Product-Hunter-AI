# 06 — Aperçu Carnestly : design « vendeur » (03/12/2026)

> Statut : aperçu **non enregistré** sur un compte Shopify, protégé par mot de passe, rien n'est publié.
> L'adresse technique de l'aperçu n'est volontairement **pas** écrite ici : tant que la boutique n'est pas
> enregistrée, n'importe qui la connaissant peut la voir et la modifier.

## 1. Ce qui a été construit

Thème gratuit de base (Shopify « Base Theme ») personnalisé. Style : direction **« Le trou noir »** (choisie après
l'analyse de 16 boutiques, doc 05). Toutes les phrases visibles sont en français, dans `locales/*.json`
(espace `carnestly`).

| Élément | Choix | Lien avec le doc 05 |
|---|---|---|
| Couleurs | blanc, gris clair `#F1F1F3`, noir `#111113`, une seule couleur d'accent orange brûlé `#C2410C` | le noir = le « trou noir » ; une seule couleur d'accent |
| Polices | Archivo Black (titres, très gros), Archivo (texte) ; texte courant ≥ 16 px | 7/13 boutiques avaient du texte < 16 px : erreur évitée |
| Boutons | en pilule, 56 px de haut sur le chemin d'achat, prix écrit dans le premier bouton | haut d'écran dans l'ordre standard (12/13) |
| Bandeau du haut | « Service client en français · 14 jours pour changer d'avis » | pictogrammes / promesses vraies |

**Page d'accueil = page d'achat** (élément 1 du doc 05), dans cet ordre :
1. **Accroche** : « Fin du trou noir. » + « Téléphone, clés, frites : on comble l'espace où ils tombent, entre le
   siège et la console. » + bouton « Boucher le trou — 24,90 € ». À droite : une **illustration typographique** (siège, fente
   noire, console, mots qui tombent). Ce n'est pas une fausse photo du produit.
2. **Bloc d'achat** : image du produit (zone vide en attendant les vraies photos), titre, prix « soit 12,45 € par
   siège », 3 bénéfices, **choix du lot** (1 lot · 2 pièces 24,90 € / 2 lots · 4 pièces 39,90 €, « 19,95 € le lot »,
   « 9,90 € d'économie par rapport à 2 × 1 lot » calculé sur nos propres prix, **pas de prix barré**), bouton
   « Ajouter au panier », 4 garanties vraies (paiement sécurisé, 14 jours, service client en français, numéro de
   suivi).
3. **« Ce qu'il avale. »** (bande noire) : 5 situations concrètes (téléphone, clés, frites, ticket, pièces).
4. **« En 3 gestes. »** : reculez le siège / glissez le cache / remettez le siège — aucun outil, aucune colle.
   La place de la vraie vidéo de pose est prévue juste ici (après l'échantillon).
5. **« Sans ou avec. »** : comparaison honnête, sans promesse de sécurité.
6. **« Vos questions. »** (FAQ) : compatibilité (mesures exactes **après nos propres tests**), pourquoi un lot de 2,
   pose (sans forcer, boucle de ceinture libre), **airbag** (réponse prudente : ne rien placer dans une zone
   d'airbag, en cas de doute ne pas installer), délai (numéro de suivi, renvoi vers la page Livraison et retours),
   retours 14 jours, contact. Jamais « universel » ni « compatible airbags » (tâche 09 de Codex).
7. **« Le trou noir, c'est fini. »** (bande noire) + bouton vers le bloc d'achat.

**Page produit** : même titre et prix, phrase d'accroche, 3 bénéfices, ligne « 2 lots : 19,95 € le lot », choix
d'offre, gros bouton, 4 garanties, puis « En 3 gestes » et la FAQ.

**Volontairement absent** (doc 05 §4) : faux prix barrés, comptes à rebours, « plus que 3 en stock », faux avis ou
fausses notes, logos de médias, fenêtres surgissantes, carrousels, son automatique.

Le fichier `DESIGN.md` du thème contient maintenant cette direction (pour toute modification future).

## 2. Vérifications faites (03/12/2026)

- Captures d'écran téléphone (390 px) et ordinateur (1 440 px) de l'accueil et de la page produit : rendu correct,
  polices Archivo bien chargées.
- **Test d'achat dans un navigateur robot** (sans commande) : choix « 2 lots » → le panier latéral s'ouvre avec
  « 2 lots – 4 pièces », 39,90 € ; textes du panier en français (« Panier », « Total estimé », « Paiement »).
  Panier vidé après le test.

## 3. Ce qui reste à faire (et qui le fait)

| # | À faire | Qui | Quand |
|---|---|---|---|
| 1 | **Enregistrer l'aperçu sur un compte Shopify** (sinon il disparaît ; démarre l'essai Shopify) | l'utilisateur | quand il le décide |
| 2 | Mettre la **langue principale en français** (Paramètres › Langues) : la boutique est en anglais par défaut, donc la page de paiement et les titres des règles (« Privacy policy ») sont en anglais. En attendant, le thème affiche le français partout ailleurs. | l'utilisateur (après l'étape 1) | avant d'ouvrir |
| 3 | Format des prix « 24,90 € » au lieu de « €24,90 » (Paramètres › Général › Devise › mise en forme : `{{amount_with_comma_separator}} €`) | l'utilisateur, ou Claude après l'étape 1 | avant d'ouvrir |
| 4 | **Vraies photos + vraie vidéo de pose** (après l'échantillon A + C) ; tout visuel IA porte « Images virtuelles · générées par IA » | Claude + l'utilisateur | après l'échantillon |
| 5 | Mesures exactes dans la FAQ « compatibilité » ; contrôles de l'échantillon listés dans `docs/codex/CACHE_ESPACE_09.md` (tenue, épaisseur, boucle, rails, odeur) | Claude + l'utilisateur | après l'échantillon |
| 6 | Délais et tarifs de livraison réels | Claude + l'utilisateur | avant d'ouvrir |
| 7 | Pages légales définitives (mentions légales, CGV, médiateur) après la micro-entreprise | Claude (tâche 11 Codex) | avant d'ouvrir |
| 8 | Adresse e-mail de contact réelle (actuellement une adresse provisoire) | l'utilisateur | avant d'ouvrir |
| 9 | Relecture juridique de tous les textes de l'aperçu | Codex (tâche 13) | dès que possible |

## 4. Textes exacts affichés (pour relecture)

- Bandeau : « Service client en français · 14 jours pour changer d'avis »
- Accroche : « Cache-espace de siège auto · lot de 2 » / « Fin du trou noir. » / « Téléphone, clés, frites : on
  comble l'espace où ils tombent, entre le siège et la console. » / « Boucher le trou — 24,90 € » / « Voir la pose en 3 gestes » /
  « Paiement sécurisé · 14 jours pour changer d'avis »
- Bénéfices : « Comble l'espace entre le siège avant et la console » / « 2 pièces : côté conducteur et côté
  passager » / « Se glisse à la main, sans forcer : aucun outil, aucune colle »
- Offres : « Pour une voiture » / « Pour deux voitures · 19,95 € le lot » / « 9,90 € d'économie par rapport à
  2 × 1 lot »
- Garanties : « Paiement sécurisé » / « 14 jours pour changer d'avis » / « Service client en français » /
  « Livraison avec numéro de suivi »
- Problème : « Ce qu'il avale. » / « Entre le siège avant et la console, il reste un espace étroit. Tout ce qui
  glisse finit dedans. Pour le récupérer, il faut s'arrêter, reculer le siège et y plonger la main. » / « Le
  téléphone, au moment où il sonne. » / « Les clés, juste avant de partir. » / « Les frites du drive. » / « Le
  ticket, devant la barrière du parking. » / « Les pièces, les stylos, les bouchons. »
- Pose : « En 3 gestes. » / « Aucun outil, aucune colle. Il se retire de la même façon. » / « Reculez le siège —
  Pour dégager l'espace le long de la console. » / « Glissez le cache — Glissez-le à la main dans l'espace, le long
  de la console, sans forcer. » / « Remettez le siège — Vérifiez que la boucle de ceinture reste libre et
  accessible. C'est posé. »
- Comparaison : Sans — « Les objets tombent dans l'espace » / « Il faut reculer le siège pour les récupérer » /
  « Miettes et poussière s'y accumulent » ; Avec — « L'espace est comblé » / « Téléphone et clés ont moins de place
  pour y glisser » / « Il se retire à la main quand vous voulez »
- FAQ : voir `locales/fr.json` du thème (clés `carnestly.faq.*`) ; réponses résumées au §1.
- FAQ airbag : « Et si mon siège a un airbag ? » / « Ne placez rien dans une zone d'airbag : regardez la notice de
  votre véhicule. En cas de doute sur l'emplacement ou la compatibilité, n'installez pas le produit et demandez
  confirmation au constructeur. »
- Fin : « Le trou noir, c'est fini. » / « Deux pièces, trois gestes, et l'espace est comblé. »

Points à confirmer avec l'échantillon 🔶 : « aucun outil, aucune colle », « se retire à la main », « 2 pièces :
côté conducteur et côté passager », « Livraison avec numéro de suivi » (dépend du mode d'envoi du fournisseur).

## 5. Croisement avec la tâche 09 de Codex (03/12/2026, fusionnée)

Codex a trouvé des plaintes datées (cache qui se déloge, trop épais, gêne la boucle de ceinture) et des notices de
constructeurs (Kia, Hyundai) qui interdisent tout objet dans les zones d'airbag ; certains modèles ont un **airbag
central** entre les deux sièges avant (Honda Jazz 2020, Hyundai Tucson 2021, Kia EV6). Aucune validation de nos
références A et C. Conséquences appliquées le jour même à l'aperçu :
- promesses absolues retirées (« plus rien ne tombe » → « on comble l'espace où ils tombent ») ;
- pose « sans forcer » et contrôle « boucle de ceinture libre » ajoutés aux 3 gestes et à la FAQ ;
- nouvelle question FAQ « Et si mon siège a un airbag ? » avec une réponse de prudence (pas de compatibilité
  annoncée) ;
- `DESIGN.md` du thème : interdiction écrite de « universel », « compatible airbags » et de tout bénéfice de sécurité.

