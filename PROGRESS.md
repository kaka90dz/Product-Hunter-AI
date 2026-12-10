# PROGRESS — Product Hunter AI

> À lire en début de session pour ne pas refaire le travail. Mettre à jour à chaque étape.

## État au 27/11/2026 — version 0.2 (première version minimale)

### Fonctionne et testé
| Élément | Test |
|---|---|
| Collecte Google Trends RSS (19 pays), taux BCE, PIB/hab. PPA | Réel, sur GitHub Actions (27/11) |
| Moteur de découverte YouTube (requêtes multilingues, niches, boule de neige, quota plafonné) | **Réel sur GitHub Actions (27/11)** : 58 recherches, 939 vidéos, ~530 mots-clés, 31 produits candidats découverts sans nom fourni |
| Extraction de noms de produits (9 langues, règles sans IA) | Tests unitaires |
| Filtres de risque (éliminatoires / en attente) | Tests unitaires |
| Création de produits candidats (≥ 2 créateurs, ou YouTube + Trends, ou saisie manuelle) | Tests |
| Score produit partiel justifié (composantes manquantes = 0 point, affichées comme manquantes) | Tests |
| Saisie manuelle TikTok/Instagram (vues/jour et vues/abonnés calculés) | Test + interface locale |
| Branche `data` (bases séparées du code), lecture via API GitHub | Réel |
| Écriture du tableau de bord dans GitHub (favoris, saisies) | Code testé localement ; **réel : en attente du jeton** |
| Bouton « Trouver de nouveaux produits » (déclenchement + suivi + anti-doublon) | **En attente du jeton** |
| Sauvegarde hebdomadaire + test de restauration + compactage | Workflow écrit ; premier essai réel : voir ci-dessous |
| Tableau de bord 8 pages (PC + mobile), exports CSV | Captures d'écran, 0 erreur |

### Reste à faire (prochaines étapes)
- Étape 3 : scores marchés par produit, prix locaux, simulateur financier.
- Étape 4 : concepts de vidéos (Claude, mode Standard), analyse des accroches.
- Étape 5 : fournisseurs (CJdropshipping API, AliExpress Affiliés), concurrents, rentabilité.
- Étape 6 : paramètres modifiables depuis l'interface, rapports quotidiens/hebdomadaires.
- Étape 7 : commandes Claude (/hunt, /validate-product…), modes Standard et Deep.
- Fusion des produits identiques entre langues (alias) : manuel ou Claude (mode Standard).

### Premiers produits découverts (27/11/2026, 2 recherches, confiance faible)
full-body / bubble umbrella, electric water dispenser, medicine dispenser, electric hot water bag, steering cover,
infuser basket, cane earrings, 2-in-1 cordless electric broom, phone holder, spout pouch… Bruit restant : termes
génériques (kitchen tools, water pump, dc fans) et matériel lourd (smith machine, power rack) — filtrés plus tard
par les critères fournisseurs/logistique (étape 5).

### Recherche produit manuelle (27–29/11/2026)
- Base de connaissances : 55 vidéos YouTube + ~220 discussions Reddit (extraits) → docs/BASE_CONNAISSANCES.md (produit, organique, boutique). Supadata : 37 crédits utilisés sur 100 (novembre). HasData : ~220 crédits sur 1 000. → skill `.claude/skills/recherche-produit-preuves`.
- Retenu (confiance moyenne) : **barre lumineuse pour écran** — AliExpress 12,49 € livré FR, 4 000+ ventes, 4,9★ ;
  vendue ~40 € (Nedis, LDLC) à 110 € (BenQ). Plaintes fréquentes : reflets, éclairage inégal, écrans incurvés, webcam.
  Reste à vérifier : délai de livraison FR, preuves TikTok, certificats CE.
- Écartés : housse pare-brise (1,49 € chez Action), tapis à lécher, organiseurs auto, vaporisateur d'huile, cerceau,
  cubes de compression, parapluie bulle, produits animaux (l'utilisateur n'a pas d'animal pour filmer).

### Recherche produit France — séance du 29/11/2026 (ne pas refaire)
Marché retenu : France + Belgique (déc. → juin), puis Québec (sept. →), une seule boutique (Shopify Markets).
Critères ajoutés : introuvable chez Action/Lidl/Gifi ; sans prise ; livrable UE et Amérique du Nord ; +3 € douane UE.
Écartés avec preuve (prix magasins FR relevés) : nettoyeur de vitres magnétique (Action), gel nettoyant (Gifi 1,48 €),
rasoir anti-bouloches (Action 3 €, Lidl 4,99 €), grattoir à givre avec gant (Action 0,99 €), organisateur de coffre
(Action 10 €), distributeur liquide vaisselle (Action 3 €), mini-imprimante thermique (Lidl 19,99 €), lampe cristal
tactile (Action 4,99 €), chauffe-tasse (Lidl 8,99 €), gourde aromatisée (marque Air Up), cadeaux personnalisés
(marché saturé, POD UE 22–30 €, marque Spotify), coussin chauffant (Lidl 11,99 € ; AliExpress 13–26 € → marge < 30 %),
sous-main chauffant (Lanaform 47–60 € ; AliExpress 17–27 € + 3 € → marge ~44 %).
Conclusion : en France, les gadgets bon marché sont tués par les magasins discount. Il manque la source de preuve
décisive : bibliothèque publicitaire Meta (France) et TikTok Creative Center, à consulter par l'utilisateur.
Note : en organique (sans pub), le seuil « prix ≥ 3–4 × coût » vient des vidéos sur la pub payante ; ≥ 2,5 × peut suffire.

### Session locale (ordinateur, 29/11/2026) — revue
- TikTok Creative Center : « Top Products » n'existe plus (même connecté) ; Top Ads France = ~16 pubs peu utiles.
- Reddit bloqué aussi pour Claude in Chrome. 18 candidats vérifiés chez Action/Lidl/Gifi (11 écartés : support tél.
  voiture, brosse électrique, aspirateur voiture, tracker BT, ruban LED détecteur, support PC, moulin électrique,
  hachoir, thermomètre BT, gonfleur pneus, bloc couteaux magnétique ; + pare-soleil parapluie, mini scelleuse, lampe tour
  de cou, distributeur dentifrice 58/100).
- Son top 3, recontrôlé côté cloud sur Amazon.fr / TikTok FR :
  minuteur cube (Amazon 14–22 €) → écarté ; affûteur à rouleau (nombreux clones Amazon, original Horl, Kaufland 22,99 €)
  → prix de 42,90 € peu crédible ; planche « titane » (Amazon saturé, débat « abîme les couteaux », étiquetage inox) → faible.
- Aucun produit validé. Preuve de demande FR manquante → bibliothèque publicitaire Meta (API, en attente d'identité).

### API Meta Ad Library opérationnelle (30/11/2026) — outils/meta_ads_fr.py
9 110 pubs FR actives depuis > 30 jours (14 expressions), 1 825 annonceurs. Candidats avec preuve :
- Cache-espace entre sièges voiture : Autosport Actu (autovia-fr.com), pub depuis 22/07/2025, portée UE 957 192 (une
  seule pub). Concurrent vendu 13,90 € (GapBlock PRO), Amazon lots de 2, Cdiscount 24,37 €. AliExpress 4,19–8,79 €.
- Portefeuille fin à éjection : Maison Corval, 72 pubs depuis 29/09/2026, portée ~860 000, vendu 59 € (1 011 avis).
  AliExpress 11–13 € ; mais Action vend un porte-cartes intelligent 5,49 € ; Ögon 37,90 €.
- Chiffons microfibres « Magic-Chiffons » (Maison Orbaal) : portée 833 620 en 7 semaines (Action vend des microfibres).
- Écartés (santé, cosmétique, vêtement, animaux, grandes marques, services) : Luveon, Mielle/Lanolia (pieds), DoctinoLab…

### Analyses déjà faites (ne pas refaire)
- Audit des sources (25 et 27/11/2026) : voir `config/sources.yaml`.
- Règles YouTube (27/11/2026) : voir `DECISIONS.md` D4.
- Trendtrack (27/11/2026) : API/MCP payants → exclu.

### Grande recherche toutes niches (30/11/2026) — docs/RECHERCHE_PRODUITS_2026-11-30.md
Meta Ad Library : 74 expressions → 30 800 pubs FR actives ≥ 30 j, 2 318 annonceurs. 27 produits chiffrés
(AliExpress FR + Google FR). Top : cache-espace siège 81, bracelet photo thermosensible personnalisé 78,
curseur de réparation de zip 77, sacoche antivol 75, porte-clés photo bois 74, collier + carte message 72.
11 écartés avec preuve discount (Action/Lidl/Decathlon). Crédits HasData épuisés (rien acheté).
Idée clé : les cadeaux personnalisés échappent aux discounters → viser la Saint-Valentin 2027.

### 01/12/2026 — Cache-espace : sourcing et nom de boutique
- Concurrent autovia-fr.com (AutoCare.fr) : GapBlock PRO 13,90 € / lot de 2 19,90 €, 36 pubs, logos de marques auto.
- Taobao (capture utilisateur) : même modèle, lot de 2 conducteur + passager ¥5,6, 1 bande ¥2,8, > 10 000 vendus ;
  envoi international non compris. 1688 et Taobao web : connexion obligatoire (pas de contournement).
- Prix conseillés : bande 16,90 €, lot de 2 27,90 €, bloc 24,90 € ; pas de faux prix barré.
- Noms avec .com libre (01/12) : Carstuce, Astucar, Caréclat. Choix en attente (vérifier INPI + Instagram).
- Serper (google.serper.dev) : clé enregistrée dans l'environnement (jamais dans Git) → recherches Google/Reddit.
  Script : scratchpad `serper.sh`. Reddit direct et WebSearch Reddit : bloqués.
- ⚠️ Le connecteur Shopify du compte Claude est relié à la boutique d'une autre personne (compte partagé) :
  ne JAMAIS la modifier. Avant de créer la boutique Carnestly, changer de boutique dans le connecteur
  (switch-shop) et vérifier avec get-shop-info que la boutique connectée est bien Carnestly.

### 01/12/2026 — Correction : réputation du concurrent autovia-fr.com (AutoCare.fr)
Signalé par l'utilisateur, confirmé via Google (Serper) : Trustpilot 52 avis, majorité déçus (colis non reçus) ;
un site de vérification lui donne 32/100 (« indices de boutique frauduleuse »), un autre 45 %. Contact en @gmail.com.
→ Ne plus le citer comme modèle ni comme preuve de rentabilité (estimation de ses ventes retirée).
Preuves de demande indépendantes qui restent : AliExpress (plusieurs annonces 7 000–10 000+ ventes), Taobao 10 000+,
vendu par Amazon.fr, Cdiscount, ManoMano, Leroy Merlin, Walmart.ca, CAA-Québec. Règle ajoutée au skill de recherche.
- Undercart (undercart.co) : clé gratuite enregistrée dans l'environnement (en-tête X-API-Key, ~25 consultations/mois).
  Test sur 3 concurrents : estimations avec confiance 0,17–0,21, incohérentes avec les autres signaux → indicatif seulement.
- Store Detector (storedetector.com/openapi.json) : API publique sans clé, mais seulement le top 50 des plus grosses
  boutiques Shopify par pays/catégorie. France : aucune boutique auto dans le top 50 ; Canada : 1 (pièces auto). Peu utile
  pour notre niche (01/12/2026).

### 02/12/2026 — Recherche stricte toutes niches → docs/RECHERCHE_STRICTE_2026-12-02.md
Critère : vendeurs fiables (réputation vérifiée) + pubs longues + trafic. Top : bracelet photo thermosensible
personnalisé 80 (Callie 4,93★/1 083 avis, obtenircollierprenom ~2 000 avis), collier gravé + écrin 75 (Milona Paris),
chiffon miroir 70 (Miroclean), curseur zip 66 (Clip&Zip), cache-espace 60. 15 boutiques éliminées pour réputation.
Nom Carnestly remis en question (produit choisi avant le nom).

### 02/12/2026 — Reddit complet via Arctic Shift (autorisé par l'utilisateur)
API officielle Reddit : accès sur approbation uniquement (Responsible Builder Policy, 2–4 semaines, refus fréquents).
Pushshift : réservé aux modérateurs depuis 2023. Arctic Shift (archive communautaire, sans clé) : 107 fils, ~4 000
commentaires lus sur les vidéos IA → docs/VIDEOS_IA_ORGANIQUE.md section 6. Script : outils/reddit_arctic_shift.py.

### 02/12/2026 — Claude : croisement du rapport Codex 01 (PR n° 1, branche codex/recherche-01)
Codex : 20 familles (rangement/cuisine, vendeurs fiables On Range Tout 4,7/5 et Mathon 4,7/5), notes 20–35/100,
Amazon et AliExpress inaccessibles, aucun produit validé. Croisement avec 48 219 pubs Meta : paniers pliables,
séparateurs de tiroir, ciseaux à herbes, coupe-pomme, organisateur d'évier, plateau tournant = 0 pub ; égouttoir
enroulable = edone.paris 7 pubs / ~490 000 personnes (63 j) mais Lidl Vileda 18,99 €. → Aucune piste Codex ne dépasse
le chiffon miroir (72/100), qui reste n° 1.

### 2026-12-02 — Codex : recherche produit 01

- Rapport complémentaire : [docs/codex/RECHERCHE_CODEX_01.md](docs/codex/RECHERCHE_CODEX_01.md), 20 familles examinées, notes partielles sur 100, top 10 de pistes non validées, contrôles discount, vendeurs et sources datés ; Amazon.fr/Amazon.ca et AliExpress inaccessibles, aucun contournement ni coût inventé ; bonnes ventes actuelles, viralité native et délais fournisseurs non établis, aucun produit validé pour un lancement.

### 02/12/2026 — Claude : comparaison Codex 02 (PR n° 2) / Claude
Codex 02 : 2 061 pubs Meta anciennes, 67 appels Serper ; Arctic Shift (403) et AliExpress inaccessibles pour lui ;
notes 15–45/100, « aucun produit validé ». Sa 1re piste : cache-éponge adhésif (Edone, Trustpilot 4,8/1 154, 35 €).
Contre-vérification Claude : pubs Edone = collection design (aluminium, 15 couleurs) depuis le 30/09/2026 (~63 j,
7 pubs, ~490 000 pers.) ; générique AliExpress 1,49–3,59 € ; B&M 3,29 € ; Amazon en lots → difficile à vendre 25 €.
Conclusion commune : aucun produit ne passe tous les critères stricts. Finalistes Claude maintenus : chiffon
vitres/miroir sans traces et cache-espace de siège (tous deux utilisables en voiture → compatibles avec Carnestly).

### 02/12/2026 — Claude : dépôt Ootto « claude-content-skills » relu
Verdict : pas de virus ni de code malveillant (install.sh = simple copie de fichiers ; mine_hooks.py = lecture d'un CSV
local, test OK). Surtout des consignes Markdown + beaucoup de publicité pour ootto.ai ; ~20 skills quasi vides.
À éviter : agent-reach (aspiration avec cookies/connexion, yt-dlp, proxy de lecture, déclencheur « MUST USE » pour toute
recherche), comment-responder (messages privés via service tiers). 8 skills utiles copiés dans `.claude/skills/`.
Reel Analyzer = modèle d'analyse ; il faut le fichier vidéo (Instagram bloqué et téléchargement automatique non
autorisé) → l'utilisateur envoie des enregistrements d'écran, découpe en images avec ffmpeg.

### 03/12/2026 — Claude : analyse Pluxy (2e compte « vidéos IA ») → docs/ANALYSE_PLUXY.md
Clignotants de vélo à projection de flèches ; boutique en pesos mexicains (849 MXN), compte à rebours qui repart ;
reels 10–19 k vues (mini-sketches IA problème/concept/risque, policiers générés). Produit exclu pour nous (électrique,
sécurité routière). Tendance qui démarre en France (nouveaux annonceurs « clignotant vélo » fin novembre 2026).
Tâche 06 préparée pour Codex : 10 autres comptes vendant avec des vidéos IA.

### 2026-12-02 — Codex : recherche produit 03

- [Recherche format Wistful Paws](docs/codex/RECHERCHE_CODEX_03.md) : dix familles comparées et notées, preuves datées et idées de gestes réels ; bouquet pop-up et portefeuille à élastiques à approfondir, aucun lancement validé. 80 requêtes Serper, 28 appels Meta, aucun Undercart ; viralité chiffrée, fournisseur et marge non établis, blocages consignés dans le journal de preuves.

### 03/12/2026 — Claude : croisement du rapport Codex 03 (PR n° 3, fusionnée)
Codex 03 : 10 familles « cadeau à effet visible », notes 25–40/100, aucun produit validé ; pistes : bouquet en papier
qui se déplie (Papercrush 14,90 €, 4,8/5 sur 1 697 avis) et portefeuille « magique » à élastiques (marque à 81 €).
Contre-vérification Claude : AliExpress = cartes pop-up roses 2,08–3,49 € (mécanisme proche) ; portefeuille à élastiques
exact non trouvé ; pubs Meta FR actives : aucune pour ces produits (« bouquet pop-up », « portefeuille magique »).
→ Aucune piste ne dépasse les finalistes (chiffon vitres, cache-espace). PR n° 2 (Codex 02) toujours ouverte.

### 03/12/2026 — Claude : 2 Reels Wistful Paws analysés image par image → docs/ANALYSE_REELS_WISTFUL_PAWS.md
Son identique à l'octet près, gestes identiques à la même seconde, chats/décors différents → une vidéo modèle déclinée
par IA (le masque change d'aspect en cours de vidéo). Structure : mème dès 0 s → geste 0,5–4,5 s → caméra qui tourne
5–6,5 s → chute tenue 7–10 s → boucle. Adaptations proposées pour le cache-espace et le chiffon vitres.
Tâche 07 préparée pour Codex : outil IA gratuit « même geste, autre décor » sans changer le produit.

### 2026-12-03 — Codex : sécurité des skills 05

- [Audit statique des trois collections](docs/codex/SECURITE_SKILLS_05.md), versions figées et sources : verdicts « sûr avec réserves » pour une sélection textuelle adaptée, installation globale déconseillée ; risques de publication, clés, API payantes, relance sur 429 et repli après blocage documentés. Aucun script tiers exécuté ni skill installé ; sélection utile pour les brouillons organiques et la fiche produit.

### 03/12/2026 — Claude : lancer Codex plus simplement
- Question de l'utilisateur : « Comment faire pour que Codex commence tout seul les tâches et fusionne tout seul ».
- Ajouté en haut de `docs/codex/TACHES.md` un **tableau d'état** (⏳ À faire / ✅ Fait) et une consigne
  universelle : l'utilisateur colle toujours la même phrase « Fais les tâches en attente » ; Codex fait toutes les
  tâches ⏳ dans une seule branche `codex/lot-AAAA-MM-JJ` + une pull request. Rappel dans `AGENTS.md`.
- Démarrage 100 % automatique : `@codex` dans une issue GitHub existe mais des échecs sont signalés depuis le
  31/08/2026 (openai/codex #42098) ; GitHub Actions `openai/codex-action` exige une clé API OpenAI payante → refusé
  (règle 0 €). Essai de création d'une issue de test bloqué par le système d'autorisations : à faire par
  l'utilisateur ou sur son accord explicite.
- Fusion : proposée par Claude (après vérification que la PR ne touche que `docs/codex/` + `PROGRESS.md`), en
  attente de l'accord explicite de l'utilisateur. PR #2 (`codex/recherche-02`) toujours ouverte.

### 03/12/2026 — Claude : outil vidéo IA payant
- L'utilisateur accepte un outil vidéo IA payant (D10). Comparatif dans `docs/OUTILS_VIDEO_IA.md` (prix officiels
  lus le 03/12/2026, 24 recherches Serper, 12 fils Reddit lus en entier).
- Conseil : ne rien payer avant l'échantillon ; puis **Kling Standard** (6,99 $ le 1er mois, puis 8,80 $/mois,
  Motion Control = technique de Wistful Paws) ; repli **Beeble Creator** (19 $/mois, SwitchX garde la vraie vidéo).
  Runway (Aleph) et Luma : trop chers par vidéo.
- Correction : la formule gratuite de Kling interdit l'usage commercial → `docs/VIDEOS_IA_ORGANIQUE.md` corrigé.
- Tâche 07 de Codex réécrite pour être complémentaire : conditions d'utilisation, étiquetage IA, avis « main + objet »,
  mode d'emploi pas à pas.

### 2026-12-02 — Codex : recherche produit 02

- [Rapport indépendant](docs/codex/RECHERCHE_CODEX_02.md) et [journal de preuves](docs/codex/PREUVES_CODEX_02.json) : collecte Meta, réputation, prix et discount ; dix dossiers notés, aucun produit validé pour lancement. AliExpress inaccessible, Arctic Shift bloqué (403), coûts et commentaires complets manquants ; 67 appels Serper, aucun Undercart, aucun contournement.

### 03/12/2026 — Claude : fusion des pull requests de Codex autorisée
- Accord de l'utilisateur (D11, règle ajoutée dans `CLAUDE.md`) : Claude fusionne les PR de Codex qui ne touchent
  que `docs/codex/` et `PROGRESS.md`.
- **PR #2 (`codex/recherche-02`) fusionnée** après contrôle : 3 fichiers (`docs/codex/RECHERCHE_CODEX_02.md`,
  `docs/codex/PREUVES_CODEX_02.json`, 4 lignes ajoutées à `PROGRESS.md`), aucun secret. Contenu déjà croisé le
  02/12 (cache-éponge Edone : générique 1,49–3,59 €, B&M 3,29 € → non retenu).

### 03/12/2026 — Claude : payer la vidéo IA à la seconde (fal.ai, kie.ai)
- Prix officiels lus le 03/12/2026 (12 recherches Serper + pages officielles) → `docs/OUTILS_VIDEO_IA.md` § 4.
- Kling Motion Control 10 s : abonnement Kling ≈ 0,67 $ (v2.6) ; fal.ai 0,70 $ ; kie.ai dès 0,63 $. Prix proches ;
  intérêt : pas d'abonnement + Claude génère et vérifie les variantes par API. **fal.ai conseillé** ; kie.ai
  déconseillé (Trustpilot 2,3/5, tâches bloquées). Beeble API : recharge minimale 50 $ → non.
- D10 complétée : chaque lot payant lancé par Claude = accord explicite sur le coût. Tâche 08 Codex ajoutée
  (conditions d'utilisation fal.ai / kie.ai, confidentialité des fichiers, revendeur autorisé ou non).

### 03/12/2026 — Claude : Codex à court de crédits
- L'utilisateur signale que Codex n'a plus de crédits ; aucune branche des tâches 04/06/07/08 n'a été poussée.
- Règles OpenAI (pages d'aide, 03/12/2026) : limites sur 5 heures et sur la semaine, visibles dans Codex → Réglages →
  Usage ; à la limite : attendre, ou payer (crédits, remise à zéro payante, formule supérieure) → **on attend**.
- File de Codex réorganisée : **une tâche à la fois, par priorité** (08, puis 07 allégée, puis 06 ; 04 en pause).
- Claude a vérifié lui-même le point bloquant de la tâche 08 : Kling Motion Control (v2.6 et v3 standard) porte le
  badge « Commercial use » sur fal.ai ✅.

### 03/12/2026 — Claude : produit vendable en vidéos 100 % IA
- Demande : trouver d'abord le produit, vendable avec des vidéos entièrement IA (modèles Wistful Paws, Pluxy).
- `docs/RECHERCHE_100IA_2026-12-03.md` : règles du 100 % IA (mettre en scène le problème oui, fausse preuve non) ;
  filtre appliqué à nos produits vérifiés → **cache-espace compatible (format Pluxy)**, chiffon / kit zip / brise-vitre
  non (preuve de performance).
- Catégorie animaux rouverte (D12). Testés : déguisements chat (AliExpress 3,69 € ; Zooplus ~15 € → marge ~5 €) ❌,
  peignoir chien (Decathlon 14,99 €) ❌, siège auto chien (Gifi 14 €) ❌, sac de couchage chat (Maxi Zoo 29,99 €,
  aucun vendeur fiable qui vend bien) 🔶. Pub Meta animaux en France = surtout santé.
- Tâche 06 de Codex passée en priorité 1 et recentrée sur les produits vendus par des comptes 100 % IA.

### 03/12/2026 — Claude : produit choisi, échantillon à commander
- **Décision D13** : l'utilisateur choisit le **cache-espace de siège (lot de 2)**, vidéos 100 % IA (format Pluxy).
- `docs/FOURNISSEUR_CACHE_ESPACE.md` : 5 annonces AliExpress comparées (03/12) ; conseil : commander **A** (70 000+
  vendus, 4,9, 3,76 €) et **C** (similicuir, 10 000+ vendus, 4,4, 4,59 €), en noir ; liste de vérifications à la
  réception (délai, mesures, ceinture, airbag, photos de référence pour l'IA). Pages produit illisibles par robot →
  non contourné.
- Tâche 09 de Codex (priorité 1) : plaintes, défauts, airbag central, compatibilité. Tâche 06 mise en pause.

### 03/12/2026 — Claude : forum r/AI_UGC_Marketing (vidéos IA)
- Forum conseillé par l'utilisateur : **r/AI_UGC_Marketing** (28 248 membres). 4 764 messages téléchargés (mai 2025 →
  décembre 2026), 40 fils lus en entier (1 670 commentaires) → `docs/AI_UGC_REDDIT.md`.
- Forum surtout tenu par des agences de « faux témoignages » IA, avec beaucoup d'autopromotion : chiffres 🔶.
- Retenu : sketch / « ce qui est difficile à filmer » plutôt que personnage IA qui vend ; accroche physique dès la
  1re image ; plans de 2–4 s ; pas de voix (le son trahit l'IA) ; Kling adapté aux plans produit sans parole ;
  coût par vidéo **utilisable** ; le moment « mains + produit » est celui que l'IA rate le plus → **2 vrais plans**
  avec l'échantillon (pose + preuve), le reste en IA.
- Refusé : témoignages IA, effacement de l'étiquette IA, copie de vidéos virales, plateformes « sans censure ».
- Tâche 07 de Codex : ajout de la position officielle de Meta / TikTok sur la portée des contenus étiquetés IA.

### 03/12/2026 — Claude : 3 scripts vidéo du cache-espace + test fal.ai préparé
- `docs/SCRIPTS_VIDEOS_CACHE_ESPACE.md` : série Pluxy sans voix (texte + bruitages), conducteur vu seulement par les
  mains (pull bordeaux), aucun logo, mention « Images virtuelles · générées par IA ».
  1. « Le problème… » : le même plan répété (téléphone, clés, frite, ticket qui tombent dans le trou) → humour ;
  2. « Le concept… » : surtout de vrais plans (attend l'échantillon : la preuve n'est jamais IA) ;
  3. « Le risque… » : image figée avant que la main n'atteigne le trou, sans accident ni promesse de sécurité.
- Prix fal.ai lus le 03/12/2026 ✅ : Kling 2.6 Pro image → vidéo 0,07 $/s ; Kling 3.0 Standard 0,084 $/s affiché
  (0,14 $ dans le champ de facturation → compté 0,14 $) ; nano-banana/edit 0,0398 $ l'image ; badges « Commercial use ».
- Lot 1 de test chiffré à **3,39 $ maximum** : à lancer seulement après le compte fal.ai, la clé (formulaire
  sécurisé) et l'accord de l'utilisateur.
- Tâche 10 de Codex (priorité 3) : sons libres de droits + relecture juridique des scripts. Tâche 07 → priorité 4.

### 03/12/2026 — Claude : création de la boutique Carnestly (préparation)
- Demande : « créer déjà le site ». Plan dans `docs/boutique/00_CREATION_BOUTIQUE.md`.
- Voie conseillée : **aperçu de boutique** créé par l'outil Shopify (sans compte, rattaché à aucun compte, donc pas à
  la boutique de l'autre personne), enregistré ensuite par l'utilisateur sur **son** compte. **Bloqué** par le contrôle
  de sécurité automatique de la session → accord explicite de l'utilisateur demandé.
- Shopify (shopify.com/fr/tarifs, 03/12/2026, prix vus en dollars) : 3 jours gratuits sans carte, puis 1 $/mois
  pendant 3 mois, puis Basic 29 $/mois (paiement annuel). Conseil : n'enregistrer / payer qu'au moment de vendre.
- Création d'« applis » Shopify : plus possible dans l'admin, seulement par le Dev Dashboard (shopify.dev) → voie trop
  technique, écartée.
- Tâche 11 de Codex (priorité 5) : médiateur, pages légales, DSers, prix Shopify en euros.

### 03/12/2026 — Claude : skills et leçons de Reddit pour créer le site
- `docs/boutique/04_SKILLS_ET_REDDIT_SITE.md` : Claude peut créer le site (aperçu, produit, pages, menu, design du
  thème, captures) avec 4 limites (accord pour l'aperçu, pas de vraies photos avant l'échantillon, actions réservées
  à l'utilisateur, pas de publication sans accord).
- Skills : déjà là = « editing-themes » et « admin-graphql » du connecteur Shopify ; à installer = frontend-design et
  Design (Anthropic). Écartés : shopify-ai-toolkit (données d'usage envoyées par défaut, inutile ici), plugins
  communautaires sans relecture de sécurité.
- Reddit (29 fils, ~1 600 commentaires) : marque et `DESIGN.md` d'abord, thème gratuit personnalisé, jamais publier
  sans validation, défauts des sites IA (texte trop petit, fenêtres impossibles à fermer), vitesse (note mobile
  médiane 48/100 sur 269 boutiques), échantillon avant de vendre, boutique trop vide = méfiance.
- 3 directions de design proposées : « Le trou noir », « Signalisation », « Intérieur premium ».
- Tâche 12 de Codex (priorité 6) : boutiques mono-produit fiables, ce qui inspire confiance.

## 03/12/2026 — Analyse de 16 boutiques qui marchent (`docs/boutique/05_ANALYSE_BOUTIQUES.md`)
- Choix par les preuves : publicités Meta actives depuis 3 à 18 mois + note Trustpilot ≥ 4/5 avec beaucoup d'avis ;
  6 boutiques écartées (avis d'arnaque ou note faible).
- 13 pages produit visitées par un robot sur téléphone (texte complet, captures regardées) ; aucun blocage.
- À reprendre : accueil = page produit, titre « problème → solution » (confirme la direction « Le trou noir »),
  choix de lots (13/13), guide de compatibilité, « comment ça marche » en 3 gestes avec vraie vidéo, FAQ des peurs,
  pictogrammes vrais, identité et pages légales visibles ; un thème gratuit suffit (Popbrush sur Dawn).
- À éviter (avec les articles de loi vérifiés) : faux prix barrés (L112-1-1), comptes à rebours et fausse rareté
  (L121-4, 7°), chiffres invérifiables, cadeaux à valeur gonflée, faux média, fenêtres qui couvrent la page.
- Proposition : 2 lots (2 voitures) à 39,90 €, reste estimé ≈ 22 € par commande 🔶 ; point faible = délai AliExpress.
- Tâche 12 de Codex recentrée (complémentaire) : avis négatifs + pages de règles de ces boutiques.

## 03/12/2026 — Aperçu Carnestly : design « vendeur » (`docs/boutique/06_DESIGN_APERCU.md`)
- Aperçu Shopify créé avec l'accord de l'utilisateur (non enregistré, protégé par mot de passe, rien de publié).
- Design « Le trou noir » : blanc / noir / un accent orange brûlé, titres Archivo Black, boutons en pilule,
  bandeau « Service client en français · 14 jours pour changer d'avis ».
- Accueil = page d'achat : accroche « Fin du trou noir. », bloc d'achat avec choix 1 lot 24,90 € / 2 lots 39,90 €
  (économie calculée sur nos prix, pas de prix barré), 4 garanties vraies, « Ce qu'il avale. », « En 3 gestes. »,
  « Sans ou avec. », FAQ des peurs (pas de réponse airbag), dernier appel. Page produit enrichie pareil.
- Vérifié : captures téléphone et ordinateur ; test d'ajout au panier (2 lots → 39,90 €, panier en français),
  panier vidé, aucune commande.
- Reste : enregistrer l'aperçu (décision de l'utilisateur), langue principale en français, format « 24,90 € »,
  vraies photos et vidéo après l'échantillon, mesures, livraison, pages légales, e-mail de contact.
- Tâche 13 de Codex (priorité 7) : relecture juridique de tous les textes de l'aperçu.

### 03/12/2026 — Codex : cache-espace, défauts et sécurité (tâche 09)
- `docs/codex/CACHE_ESPACE_09.md` : plaintes datées, notices constructeur, exemples d'airbag central et FAQ ; compatibilité des références A/C non validée, aucune promesse « universel » ou « compatible airbags » ; 35 recherches Serper et 5 appels Arctic Shift, sans achat ni publication commerciale.

### 2026-12-03 — Codex : sécurité Ootto 04

- [Audit statique Ootto](docs/codex/SECURITE_OOTTO.md) et quatre adaptations françaises avec licence ; aucun script tiers exécuté ni skill installé. Travail commencé avant la mise en pause, conservé pour revue ; avis de Claude déjà connu, indépendance à l’aveugle impossible.

### 2026-12-03 — Codex : comptes IA 06

- [Dix dossiers de comptes](docs/codex/COMPTES_IA_06.md), résultat partiel : aucun ensemble ventes organiques + vidéo IA + vendeur fiable entièrement validé ; 70 recherches Serper. Recherche arrêtée à la découverte de la mise en pause et du choix D13 ; pas de nouveau produit recommandé.

### 2026-12-03 — Codex : vidéo IA 07 et campagne organique

- [Conditions et étiquetage](docs/codex/OUTILS_VIDEO_07.md), [complément Reddit](docs/codex/REDDIT_AI_UGC.md) et [plan de campagne 100 % IA, uniquement organique](docs/codex/PLAN_ORGANIQUE_100IA.md) à la demande de l’utilisateur : formats, variantes et mesure pour Carnestly, sans faux témoignage ni preuve générée. 68 recherches Serper, 22 appels Arctic Shift ; conditions de paiement/confidentialité Kling et lecture intégrale EUR-Lex incomplètes. Mise à jour Meta du 02/12 documentée. Aucune génération, dépense ou publication.

## 03/12/2026 — Claude : relecture et fusion des PR #5 et #6 de Codex, croisement avec l'aperçu
- PR #6 (tâche 09) et PR #5 (tâches 04, 06, 07 + plan organique 100 % IA) relues : seulement `docs/codex/` et
  `PROGRESS.md`, ajouts uniquement, aucun secret ni consigne suspecte → fusionnées (conflit de `PROGRESS.md` résolu
  en gardant les deux textes).
- Tâche 09 appliquée à l'aperçu : promesses absolues retirées, pose « sans forcer », boucle de ceinture libre,
  question airbag prudente ; jamais « universel » ni « compatible airbags » (doc 06 §5).
- Prochaine tâche Codex : 08 (conditions fal.ai / kie.ai), désormais priorité 1.

## 03/12/2026 — « Accepte tout » : lot 1 fal.ai tenté, bloqué par le solde
- Accord de l'utilisateur sur le lot 1 (« Accepte tout pour moi »). Prix revérifiés sur fal.ai le jour même :
  images 0,0398 $ ; Kling 2.6 Pro 0,07 $/s sans son ; Kling 3.0 Standard 0,084 $/s sans son (lot complet ≈ 2,55 $).
- Photo fournisseur A : la page AliExpress renvoie une vérification anti-robot → arrêt, pas de contournement ;
  image I2 et vidéo V4 reportées (photo à fournir par l'utilisateur ou après l'échantillon). Noté dans
  `config/sources.yaml`.
- Lot réduit lancé (I1 ×2, I1b ×2, V1 et V2 sur 2 modèles ≈ 1,70 $) → refus immédiat de fal.ai : « solde épuisé ».
  **Rien n'a été généré ni facturé.** À faire par l'utilisateur : recharger le crédit fal.ai (le plus petit montant).
- Hors de portée de Claude (connexion et paiement de l'utilisateur) : enregistrer l'aperçu Shopify, commander
  l'échantillon A + C.

### 03/12/2026 — Codex : conditions fal.ai et kie.ai (tâche 08)
- `docs/codex/PAIEMENT_SECONDE_08.md` : recharge, crédits, remboursements, confidentialité séparée des entrées/sorties et limites de non-entraînement ; fal acceptable avec réserves, kie risqué ; 17 avis Trustpilot lus, 31 recherches Serper, 3 recherches web et 2 appels Arctic Shift. Aucun compte, paiement ou génération ; blocage 403 de kie signalé.

## 04/12/2026 — Boutique enregistrée ; avis de l'utilisateur sur le design
- Le premier clic sur le lien d'enregistrement a fonctionné : la boutique a été acceptée sur un compte Shopify
  (le second clic affichait « Transfer was revoked or expired »). Si ce n'est pas le compte de l'utilisateur :
  Paramètres › Général › Transférer la boutique, vers son adresse e-mail.
- Connecteur Shopify : expiré dans l'ancienne conversation ; à reconnecter avec le compte qui possède Carnestly,
  puis ouvrir une nouvelle conversation (les connecteurs sont lus au démarrage).
- L'utilisateur trouve la boutique « trop simple » et envisage le thème payant FullStack (24,90 €/mois après 14 jours
  d'essai ; Trustpilot 4,8/5, 176 avis, 04/12/2026). Décision et paiement = l'utilisateur. Rappel : sans vraies
  photos ni vidéos, n'importe quel thème paraît vide ; c'est le levier principal.

## 04/12/2026 — Pas de thème payant : nouvelle page d'achat avec les vraies photos
- L'utilisateur renonce au thème payant ; Claude refait lui-même le design, à partir des 16 boutiques du doc 05 et
  des 9 captures AliExpress fournies (découpées, interface retirée).
- Maquette complète et vérifiée (téléphone + ordinateur, aucune erreur) : galerie de 8 photos, 4 couleurs, lots,
  barre d'achat collante, « Une pièce, trois rôles », mesures, couleurs, comparaison, FAQ. Page privée :
  https://claude.ai/artifact/Xjmsg7b9unhgnyMnUTWXQz ; plan et niveaux de preuve : `docs/boutique/07_AMELIORATION_BOUTIQUE.md`.
- Dépôt GitHub **public** → photos du fournisseur gardées hors de Git (dossier local `data/` + page privée).
- Pas appliquée sur Shopify : connecteur sans accès depuis l'enregistrement de la boutique ; à faire dans une
  nouvelle conversation après reconnexion avec le compte qui possède Carnestly (jamais BLOOPI).
- Codex : améliorer la boutique lui-même = non (pas d'accès Shopify, ne voit pas le rendu) ; images = oui →
  tâche 14 (priorité 2), l'utilisateur joint les photos à sa demande.

## 04/12/2026 — Maquette v2 : animations et promos (sans tricherie)
- Demande : « plus attractive, animations, promos, tout ce que font les boutiques virales ».
- Ajouté et testé (téléphone + ordinateur, aucune erreur) : bouton qui respire avec reflet, photo qui vole au
  panier, panier latéral avec « Le 2e lot à 15 € », sections qui apparaissent au défilement, compteurs, zoom photo ;
  promos vraies : livraison offerte (doc 01), 2e lot à 15 € (calcul exact), −10 % contre l'e-mail (**à valider**).
- Refusé : faux comptes à rebours, fausse rareté, faux avis, prix barrés inventés (doc 07 §6).
- Codex : tâche 13 passée en priorité 4 avec la relecture juridique des nouvelles promos ; tâche 14 (images) inchangée.

## 04/12/2026 — Connexion Shopify : diagnostic
- Le connecteur Shopify de claude.ai n'a pas de connexion à lui (« sans authentification ») : le déconnecter puis le
  reconnecter réussit tout de suite, sans lien. Ce n'est pas là qu'on choisit la boutique.
- Outil « changer de boutique » appelé le 04/12 : « Aucune boutique n'est connectée ; le prochain appel demandera à
  l'utilisateur d'autoriser une boutique ». Il n'y a donc **pas de mauvaise boutique** branchée (BLOOPI non touchée).
- Cette autorisation de boutique ne peut pas s'ouvrir depuis une conversation Claude Code dans le cloud (refus
  « needs you to sign in again », même dans une conversation neuve, vérifié le 04/12). Piste : l'ouvrir depuis une
  conversation claude.ai classique (bouton d'autorisation Shopify), choisir Carnestly, puis réessayer ici.

## 04/12/2026 — Maquette appliquée sur Shopify (Carnestly), enregistrée sans publier
- Connecteur vérifié sur **Carnestly** (pas BLOOPI). Produit : 8 photos, 4 couleurs × 2 offres = 8 variantes.
- Thème : accueil = page d'achat complète (galerie, couleurs, lots, barre collante, photo qui vole au panier, bandeaux
  qui défilent, sections animées, mesures, couleurs, FAQ) ; page produit : 4 bénéfices. Captures ordinateur + téléphone.
- « Livraison offerte » **cachée** : la livraison coûte 7,99 € aujourd'hui (gratuite dès 65 €). Un réglage du thème
  l'affichera quand la livraison sera vraiment gratuite. −10 % et ajout dans le panier : pas mis (non validés).
- En attente de l'utilisateur : « oui » pour publier, livraison gratuite oui/non, langue/format prix, fuseau, e-mail.
  Détail : `docs/boutique/07_AMELIORATION_BOUTIQUE.md` §7.
- **Publié le 04/12/2026** sur l'accord de l'utilisateur (« publie tout directement ») : la nouvelle boutique est en
  ligne. Règle notée (DECISIONS D14, CLAUDE.md) : « améliore et publie » = publier directement. Livraison gratuite :
  pas encore décidée (tarif Standard France toujours à 7,99 €, « Livraison offerte » reste cachée).

## 04/12/2026 — Titres clairs, livraison offerte, règle « approuve à ma place », audit Codex
- **Livraison gratuite France** réglée dans Shopify : « Livraison offerte (avec suivi) » 0 €, Express 10,99 €
  (ancien Standard 7,99 € supprimé). Page « Livraison et retours » corrigée (Belgique non configurée = non promise).
- **Skills installés** (vérifiés, licence MIT) : `.claude/skills/copywriting` et `.claude/skills/cro`, source
  coreyhaines31/marketingskills ; détail dans `.claude/skills/SOURCES.md`. Rien de pertinent trouvé sur Reddit.
- **Titres réécrits** (fini « Fin du trou noir. ») + « Livraison offerte » affichée partout ; captures ordinateur +
  téléphone ; **publié**. Détail et tableau avant/après : `docs/boutique/07_AMELIORATION_BOUTIQUE.md` §8.
- **D15** : Claude agit directement sur Carnestly et rend compte après (sauf dépense, prix/réduction, suppression
  difficile à annuler, autre boutique — jamais BLOOPI). Pour l'application : mode Auto choisi par l'utilisateur.
- **Codex tâche 15** (priorité 1) : audit indépendant de la boutique en ligne avec les mêmes skills ; s'il a le MCP
  Shopify, il travaille sur une copie non publiée du thème (règles ajoutées dans `AGENTS.md`).


### 04/12/2026 — Codex : audit boutique (tâche 15, accès bloqué)
- `docs/codex/boutique/AUDIT_15.md` : `store_info` répond BLOOPI, pas Carnestly ; arrêt immédiat conformément à AGENTS.md. Aucun thème ni page consulté ou modifié, aucune copie créée ; audit à reprendre après connexion de Carnestly.

### 04/12/2026 — Codex : audit boutique 15, repris sur Carnestly
- `docs/codex/boutique/AUDIT_15.md` : revue par section, promesses classées, remplacements et dix priorités ; copie non publiée « Codex – audit 15 » (`214151954770`), textes enregistrés et captures téléphone/ordinateur inspectées. Description produit, délai et modalités de retour à compléter par Claude ; panier rempli et paiement non testés. Aucun changement de données partagées ni publication.

## 04/12/2026 — Claude : audit Codex 15 croisé, boutique corrigée et publiée
- Lu `docs/codex/boutique/AUDIT_15.md` (PR #10 et #11, fusionnées par l'utilisateur ; Codex s'était d'abord arrêté sur
  BLOOPI, bon réflexe). Repris : livraison « en France », « 14 jours après réception », phrases absolues retirées,
  consignes de sécurité à la pose, phrase de compatibilité au-dessus du bouton, fiche produit sans « parfois en
  roulant », panier vide. Pas repris : les « vérifiez… » répétés partout. Bandeau téléphone sur une ligne, barre
  d'achat collante plus tôt. Captures ordinateur + téléphone, **publié**. Détail : doc 07 §9.
- Reste : délai de livraison réel (échantillon), langue principale de la boutique en français (utilisateur, admin).


### 04/12/2026 — Codex : images boutique (tâche 14, en attente des références)
- ❓ Photos de référence du produit non jointes à cette conversation ; tâche arrêtée conformément à `docs/codex/TACHES.md` (tâche 14). Outil de génération disponible, mais aucune image générée. Reprise après réception des photos montrant la forme, la fente, l’ouverture pour la boucle et les couleurs demandées ; tâche non terminée.

## 04/12/2026 — Claude : relecture de la PR Codex #9 (tâche 14)
- Codex s'est arrêté (photos de référence non jointes) : conforme à la consigne. Tâche 14 mise à jour : les 8 photos
  sont publiques sur la fiche produit (lien JSON indiqué), à télécharger hors du dépôt. Réglages boutique vérifiés :
  langue principale encore `en`, fuseau America/New_York, e-mail provisoire, format « €24,90 » (à faire par
  l'utilisateur dans l'administration).

## 04/12/2026 — Règle D16 : une seule pièce par image
- L'utilisateur a vu Codex générer des images avec deux pièces : refusé. Règle notée (DECISIONS D16, CLAUDE.md, tâche
  Codex 14) : une seule pièce à l'écran dans toutes les images et vidéos ; le lot de 2 se dit dans le texte. Les
  photos de couleur du fabricant (paires) seront remplacées par les images de Codex une fois validées.


### 04/12/2026 — Codex : images boutique 14, reprise avec les références publiques
- `docs/codex/images/14/` : six images WebP IA (palette, pièce café seule, ambiances carré/4:5/16:9, téléphone tombé), contrôlées visuellement et sous la limite de poids ; `LISEZMOI.md` donne les références datées, invites exactes et limites. Photos originales hors dépôt, première ambiance avec texte écartée puis corrigée. Images destinées à une intégration avec la mention IA, sans preuve de compatibilité ; aucune publication ni modification Shopify.

## 05/12/2026 — Claude : images Codex 14 relues, fusionnées et mises en ligne
- PR #12 relue (seulement `docs/codex/` + une ligne de `PROGRESS.md`, rien de suspect, une pièce par image) et
  fusionnée par Claude (le connecteur GitHub n'a pas le droit de fusionner : fusion faite avec git).
- Boutique : 4 couleurs une pièce (découpées dans `couleurs_IA.webp`), pose IA dans la galerie, photo du problème,
  étiquette IA sur chaque image IA ; photos « paire » retirées de la fiche (copies gardées dans Fichiers). Publié.
- Codex tâche 16 (priorité 1) : image des mesures une pièce + 3 images de pose. Détail : doc 07 §10.


### 06/12/2026 — Codex : images 16, mesures et gestes de pose
- `docs/codex/images/16/` : quatre WebP carrés avec une seule pièce (vue pour les mesures sans cote, préparation, insertion, pose finie), contrôle visuel et poids conformes ; `LISEZMOI.md` donne les sources datées, invites exactes, corrections et limites. Références du fabricant hors dépôt ; illustrations IA sans preuve de compatibilité ni de performance. Aucune publication ou modification Shopify.

## 06/12/2026 — Claude : images Codex 16 relues, fusionnées et mises en ligne
- PR #13 relue (seulement `docs/codex/` + une ligne de `PROGRESS.md`, une pièce par image) et fusionnée avec git.
- Boutique : images pour les 3 étapes de pose (accueil + fiche produit) et image une pièce pour les mesures ; photo
  des mesures du fabricant retirée de la fiche (gardée dans Fichiers). Plus aucune image à deux pièces. Publié.
- Codex : tâche 13 passée en priorité 1 et mise à jour (relecture juridique de la boutique en ligne, étiquette IA,
  liste de ce qui manque avant la première vente) ; 11 en priorité 2, 10 en priorité 3. Détail : doc 07 §11.


## 06/12/2026 — Claude : boutique plus attirante (10 boutiques regardées) + page produit refaite
- Page produit : même bloc d'achat que l'accueil (carrousel, pastilles couleur avec photo, cartes 1 lot / 2 lots,
  barre d'achat collante) ; description dans un menu dépliant ; pose + FAQ gardées. Publié.
- Analyse visuelle de 8 boutiques (2 écartées : ridge.com 403, ourplace.com page blanche) : polices, pop-ups,
  photos, animations. Rapport : `docs/boutique/08_DESIGN_BOUTIQUES.md`.
- Appliqué et publié : sceau « Livraison offerte • En France » qui tourne, 3 étiquettes sur la première photo,
  couture orange autour de l'offre choisie, bandeau orange penché, titre qui monte, zoom au défilement, panier qui
  rebondit, grain léger. Tout s'arrête si le téléphone demande « réduire les animations ». Vérifié en ligne.
- Skills installés après lecture : `frontend-design` (Anthropic), `e-commerce-retail` (MIT). `ui-ux-pro-max` examiné,
  non installé. Détail : `.claude/skills/SOURCES.md`.
- En attente de l'utilisateur : pop-up e-mail avec réduction (accord sur le code nécessaire, règle D15).
- Codex : tâche 17 (outils photo IA à crédits gratuits + pop-up conforme) en priorité 2.


### 06/12/2026 — Codex : relecture juridique de la boutique 13
- `docs/codex/RELECTURE_APERCU_13.md` : boutique publiée relue, offres vérifiées, corrections avant la première vente (identité, livraison, rétractation en ligne, garanties, médiateur, traçabilité, confidentialité), règles IA France/UE/Meta/TikTok et sources datées ; limites signalées, 20 recherches web et 0 Serper, aucune modification Shopify ni achat.


### 06/12/2026 — Codex : outils photo et pop-up 17
- `docs/codex/boutique/OUTILS_PHOTO_ET_POPUP_17.md` : neuf outils photo comparés (gratuité, usage commercial, droits, données, pays), Firefly proposé sous conditions, règles du pop-up et des jeux, Shopify Forms et trois textes sans urgence artificielle ; sources datées, limites signalées, 27 recherches web et 0 Serper. Aucun compte créé, aucune photo envoyée, aucun changement Shopify ; remise à valider selon D15.
## 06/12/2026 — Claude : pop-up -10 % publié + version test « qui triche » (non publiée)
- Codex 13 (relecture juridique) terminé, PR #14 fusionnée par l'utilisateur ; liste « avant la première vente » dans
  `docs/codex/RELECTURE_APERCU_13.md`.
- Code **BIENVENUE10** créé (-10 %, une fois par client, sans date de fin ; accord de l'utilisateur, D17).
- Pop-up honnête publié sur Carnestly : onglet « -10 % » au bord de l'écran, ouverture une seule fois, case de
  consentement non cochée, code affiché après inscription. Vérifié en ligne (ordinateur + téléphone, 0 erreur).
- Thème non publié « TEST qui triche — NE PAS PUBLIER » (D18) : faux compte à rebours, faux stock, faux visiteurs,
  fausses ventes, faux prix barrés, faux avis, roue truquée. Bandeau jaune « VERSION TEST ». Roue testée : tombe
  toujours sur -10 %, n'envoie rien. Détail : `docs/boutique/08_DESIGN_BOUTIQUES.md` §7.
- Skill `popups` installé après lecture (MIT). Codex : tâche 18 (chaque technique face à la loi) en priorité 1,
  tâche 17 mise à jour (le pop-up existe, à relire).
- Croisement avec Codex 17 (fusionné par l'utilisateur pendant ce travail) : le code ne doit pas dépendre de
  l'abonnement (consentement libre, CNIL). Pop-up corrigé et republié : « Voir mon code » sans inscription, e-mails
  facultatifs, rien n'est envoyé si la case n'est pas cochée. Vérifié en ligne. Firefly retenu par Codex pour une
  photo studio gratuite (à décider plus tard). Tâche 17 ✅ ; tâche 18 reste à faire (priorité 1).

### 06/12/2026 — Codex : techniques trompeuses et loi 18
- `docs/codex/boutique/TRICHE_ET_LOI_18.md` : dix techniques du thème test examinées, articles et sanctions, quatre cas réels dont un limité à l'extrait officiel, règles Meta/TikTok/Shopify, trois études et alternatives honnêtes ; sources datées et accès incomplets signalés, 20 recherches web et 0 Serper. Aucune connexion à une boutique ni modification du thème.

## 06/12/2026 — Claude : relecture de Codex 18
- PR #16 (fusionnée par l'utilisateur) relue : seulement `docs/codex/` + une ligne de `PROGRESS.md`, rien de suspect.
- Conclusion croisée : la version test ne doit jamais être publiée (pratique commerciale trompeuse en ligne : jusqu'à
  5 ans et 750 000 €, plus risque de blocage des paiements Shopify) ; aucune étude ne montre un gain de ventes fiable.
  La boutique publiée suit déjà les « équivalents honnêtes » proposés. Prochaine tâche Codex en attente : 11 (pages
  légales, médiateur), utile avant la première vente.


## 06/12/2026 — Claude : Codex et Claude à égalité sur le site (D19)
- Thème publié copié à l'identique (163 fichiers, sommes de contrôle vérifiées) dans deux branches GitHub :
  `boutique` (aperçu « atelier ») et `boutique-en-ligne` (thème publié). Règles Carnestly ajoutées en tête du
  `AGENTS.md` du thème.
- Action GitHub `boutique-css` : recompile `assets/styles.min.css` (Tailwind 4.3.3, même version que Shopify) après
  chaque changement sur `boutique`. Premier passage réussi ; résultat identique à la compilation locale.
- Nouveau tableau commun `docs/equipe/CHANTIER.md` : lots de Claude (C1 liaison, C2 accueil + page produit, C3 pop-up
  + e-mail de bienvenue) et de Codex (X1 pages de confiance et légales, X2 panier, X3 contrôle qualité continu).
  `AGENTS.md`, `CLAUDE.md`, `docs/codex/TACHES.md` et D19 mis à jour.
- En attente de l'utilisateur : installer l'application GitHub de Shopify et relier les deux branches ; supprimer les
  thèmes « TEST qui triche » et « Export GitHub (temporaire) ».

### 07/12/2026 — Codex : chantier X1, X2 et contrôles X3
- PR #17 (pages de confiance, garanties, accès conditionnel à la rétractation) et #18 (panier et comparaison des lots) vers `boutique`, en brouillon en attendant les captures Shopify ; rapport et tests dans `docs/codex/qualite/CONTROLE_X1_X2_2026-12-07.md`, 30 assertions locales réussies, 6 simulations sans débordement ni violation axe, dette de traductions signalée. Aucune publication, modification de prix, de politique ou de donnée Shopify.
- Recontrôle Shopify le 07/12 : le thème atelier reste absent. PR documentaire #19 fusionnée ; PR de code #17/#18 conservées en brouillon.

### 07/12/2026 — Claude : liaison Shopify vérifiée, relecture de Codex, demandes C2/C3 traitées
- Liaison : « Carnestly — atelier » (thème 214406529362) est relié à `boutique` et identique au thème publié
  (sommes de contrôle + captures ordinateur et téléphone). **Synchronisation bloquée** depuis : les fusions du 07/12
  (#17, #18, #21, #22, #23, #24) ne sont pas arrivées sur l'atelier. `boutique-en-ligne` n'est relié à aucun thème.
  À débloquer par l'utilisateur dans Shopify.
- Compilation CSS automatique vérifiée : par rapport au CSS d'origine, seules des classes inutilisées disparaissent ;
  toutes les animations utilisées restent.
- Relecture des PR de Codex #17 (pages légales), #18 (panier), #21 (traductions), #22 (panier) : rien de bloquant,
  aucune donnée inventée, aucun secret.
- PR #23 (C2) : une couleur/offre indisponible ne peut plus être ajoutée au panier (boutons « Épuisé », message,
  paiement express masqué). Test Playwright local réussi. PR #24 (C3) : pas de pop-up sur les pages légales, le contact
  et les politiques. Les deux fusionnées dans `boutique`, CSS recompilé.
- Chantier : deux nouveaux lots pour Codex, X4 (référencement et partage) et X5 (pages de navigation) ; réponse sur le
  périmètre des traductions (français seulement).

### 10/12/2026 — Codex : atelier vérifié, panier terminé et contrôle français
- Reprise des travaux du 07/12 : X1/X2 et corrections #17/#18/#21/#22 reçues dans l’atelier, puis vérification des changements C2/C3 de Claude. Tests réels téléphone/ordinateur : ajout, comparaison, quantité et suppression réussis, aucune traduction manquante ni débordement dans les vues contrôlées. Rapport `docs/codex/qualite/CONTROLE_ATELIER_2026-12-10.md`, captures et résultats datés. #26 fusionnée : contrôle global adapté aux langues actives, sans erreur, 17 avertissements ; test négatif français réussi. Informations légales, parcours de rétractation, mesure Lighthouse et signalement de contraste restent à traiter. Aucune publication, commande, remise ni modification de prix ; X4/X5 restent dans la file du chantier.
