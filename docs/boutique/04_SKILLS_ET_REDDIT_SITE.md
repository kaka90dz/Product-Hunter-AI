# Créer le site le plus attractif possible : skills et leçons de Reddit — 03/12/2026

Demande de l'utilisateur : « Es-tu capable de créer mon site ? Si oui, recherche tous les skills Claude qui te
permettent de créer le site le plus attractif possible, et fais des recherches sur Reddit pour la création de site
e-commerce avec Claude Code. »
Sources : catalogue de skills et de plugins du compte (03/12/2026), skills du connecteur Shopify (lus en entier),
documentation Shopify (shopify.dev), **29 fils Reddit lus avec leurs commentaires** (~1 600 commentaires ; r/shopify,
r/shopifyDev, r/ClaudeCode, r/ClaudeAI, r/ecommerce, r/vibecoding, r/dropshipping ; 2025–2026).
✅ vérifié · 🔶 témoignage / estimation · ❓ à vérifier.

## 1. Oui, Claude peut créer le site — avec 4 limites
Avec le connecteur Shopify, Claude peut ✅ : créer un **aperçu de boutique** (sans compte), ajouter le produit, les
pages et le menu (API GraphQL), **modifier le design du thème** (fichiers du thème) et **prendre des captures
d'écran** ordinateur + téléphone pour vérifier le rendu.
Limites :
1. **Accord explicite de l'utilisateur** pour créer l'aperçu (refusé le 03/12 par le contrôle automatique).
2. **Pas de vraies photos** du produit avant l'échantillon (photos du fournisseur = droits ❓ ; nos règles : nos
   propres photos). Le design se fait maintenant, les images arrivent après.
3. **L'utilisateur seul** : enregistrer la boutique sur son compte, choisir le forfait, le nom de domaine, les
   paiements, la micro-entreprise, le médiateur.
4. Pas de publication ni d'ouverture au public sans son accord.

## 2. Les skills et plugins utiles
| Outil | Où | Utilité pour Carnestly | Avis |
|---|---|---|---|
| **editing-themes** (skill du connecteur Shopify) | déjà disponible ✅ | Méthode de design complète : 3 directions au choix, fichier `DESIGN.md` (couleurs, polices), page d'accueil → en-tête/pied de page → page produit → collection, accessibilité, polices, animations, captures ordinateur + téléphone, liste des « réflexes qui font IA » à éviter | ⭐ **Le principal**, déjà là |
| **admin-graphql** (skill du connecteur Shopify) | déjà disponible ✅ | Produits, collections, fichiers, réductions, sans erreur | ⭐ Déjà là |
| **frontend-design** (Anthropic, officiel) | à installer (catalogue) | Qualité visuelle des interfaces (typographie, mise en page, éviter le look « fait par IA ») | ✅ Conseillé |
| **Design** (Anthropic, officiel) | à installer | Critique de design, textes d'interface (« UX writing »), audit d'accessibilité | 🔶 Utile ; apporte aussi beaucoup de connecteurs (Figma, Slack…) dont on n'a pas besoin |
| shopify-ai-toolkit (Shopify, officiel) | à installer | Pour développeurs (Shopify CLI, validation Liquid) ; **envoie des données d'usage à Shopify par défaut** ✅ (description) | ❌ Pas nécessaire : le connecteur couvre nos besoins |
| Shopify DevKit, Postclick CRO, Website Design (UXKIN), shopify-theme-audit-skill (GitHub) | communauté | Audit de thème, conversion, systèmes de design | ⏸ Pas sans relecture de sécurité (comme la tâche 05) |
| Skills déjà installés : on-screen-text-writer, cta-writer, viral-hook-writer, caption-and-hashtags | déjà disponibles | Textes du site (accroches, boutons) et des vidéos | ✅ |

## 3. Ce que disent ceux qui ont créé leur boutique avec Claude (Reddit)
| # | Leçon | Sources (votes, date) | Pour Carnestly |
|---|---|---|---|
| 1 | **Construire l'identité de marque avant le site** : « une semaine de travail de marque, puis 2 jours de refonte » ; sans règles de marque, Claude « dérive » d'une page à l'autre → un fichier `DESIGN.md` | `1uetv14` (24/06/2026), `1un7vmu` (04/07/2026), `1xejy0o` (24/10/2026), `1sdcrum` (43, 05/04/2026) 🔶 | Étape 1 : choisir une direction, écrire `DESIGN.md` (le skill Shopify l'exige aussi ✅) |
| 2 | **Partir d'un bon thème gratuit et le personnaliser** (Horizon, successeur de Dawn) plutôt que tout coder ; le « headless » est inutile | `1u9e7ue`, `1s6wlc0` (11), `1xpjb2r` 🔶 | Thème de base de Shopify + personnalisation par Claude |
| 3 | **Ne jamais publier sans validation** ; travailler sur une copie ; règles dans les instructions : « Never make up specs. If you can't confirm it, leave it blank and tell me » | `1y25zy5` (86, 21/11/2026), `1xejy0o`, `1shkh81` 🔶 | Déjà nos règles ; l'aperçu reste verrouillé par mot de passe tant qu'il n'est pas enregistré ✅ (skill Shopify) |
| 4 | **Défauts typiques des sites faits par IA** : texte trop petit (13 px au lieu de 16 px), badges qui ressemblent à des boutons, fenêtre surgissante impossible à fermer, haut de page confus | `1sjn89e` (11, 12/04/2026), `1tcxwsx` 🔶 | Texte ≥ 16 px sur téléphone, pas de fenêtre surgissante, un seul message clair en haut |
| 5 | **Remplacer des applis payantes par du code dans le thème** marche pour les petites choses (barre « livraison offerte », guide des tailles) ; mais attention au code lent, et **les avis clients codés maison inspirent peu confiance** | `1y1vvsp` (103, 256 commentaires, 21/11/2026), `1szdiq5` 🔶 | 0 appli payante au départ ; pas d'avis inventés (règle) ; appli d'avis reconnue plus tard |
| 6 | **Vitesse** : sur 269 boutiques testées, note mobile médiane **48/100** ; causes : scripts d'applis, images trop lourdes, image principale lente | `1vi4opb` (07/08/2026, test d'un membre) 🔶 | Peu d'applis, images compressées, test pagespeed.web.dev sur mobile |
| 7 | **Échantillon avant de vendre** : « j'ai vendu 3 semaines avant de recevoir mon échantillon… cheap, rien à voir avec les photos ; remboursements et rejets de paiement ont tout effacé » | `1wokns5` (57, 23/09/2026) 🔶 | Confirme notre règle : ouvrir la boutique **après** l'échantillon |
| 8 | **Une boutique trop vide « a l'air faite hier »** ; les infos manquantes font douter (ex. pas de mesures) ; « pourquoi acheter chez toi ? » | `1wpzdu1` (19, 25/09/2026), `1xmmkn1` 🔶 | Mesures, compatibilité, délai réel, service en français, 14 jours, vraies vidéos |
| 9 | **Devises** : une boutique affichait des dollars australiens à des clients américains → départs | `1tdv20y` 🔶 | Régler Shopify Markets : euro pour FR/BE/LU, dollar canadien plus tard ❓ |

## 4. Plan proposé
1. **Direction de design** (au choix de l'utilisateur, méthode du skill Shopify) :
   1. **« Le trou noir »** : on prolonge l'humour des vidéos (série « Le problème… »), fond clair, visuels de l'espace
      qui « avale » les objets, titres très gras ; on reconnaît les vidéos en arrivant sur le site.
   2. **« Signalisation »** : noir profond + **orange clignotant**, typographie condensée façon panneau routier,
      ambiance garage propre ; énergique et « auto ».
   3. **« Intérieur premium »** : anthracite, matière et surpiqûres, typographie élégante, photos très propres ;
      inspire confiance, justifie 24,90 €.
2. Avec l'accord de l'utilisateur : créer l'aperçu, le produit (sans données non vérifiées), les pages, le menu.
3. `DESIGN.md`, puis page d'accueil, en-tête / pied de page, page produit, collection ; captures ordinateur et
   téléphone à chaque étape ; corrections.
4. Après l'échantillon : vraies photos et vidéos, mesures, délai ; après la micro-entreprise : pages légales ;
   puis l'utilisateur enregistre la boutique et choisit son forfait.

## Sources
- Fils Reddit lus en entier : 1y1vvsp, 1y25zy5, 1uw7w06, 1un7vmu, 1syzzqc, 1utx3te, 1vn5xov, 1u9e7ue, 1tcxwsx,
  1tdv20y, 1sjn89e, 1xpjb2r, 1uetv14, 1u5knbc, 1rhe38g, 1wktcaw, 1sdcrum, 1xekuwx, 1taro12, 1xejy0o, 1shkh81,
  1szdiq5, 1vz02jy, 1s6wlc0, 1wokns5, 1wpzdu1, 1vi4opb, 1xeszdb, 1xmmkn1.
- Shopify : skill « editing-themes » du connecteur (lu le 03/12/2026) ; création d'applis
  https://shopify.dev/docs/apps/build/dev-dashboard (les applis ne se créent plus dans l'admin).
