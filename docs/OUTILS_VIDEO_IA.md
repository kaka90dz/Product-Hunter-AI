# Outil vidéo IA payant : lequel choisir ? — 03/12/2026

**Besoin** : « même geste, autre décor » (méthode Wistful Paws, voir `docs/ANALYSE_REELS_WISTFUL_PAWS.md`) **sans que
le produit change d'aspect**. L'utilisateur accepte un outil payant (décision D10).
Sources : pages officielles de prix lues le 03/12/2026 (liens ci-dessous), 24 recherches Google (Serper), 12 fils
Reddit lus avec leurs commentaires (Arctic Shift). ✅ vérifié · 🔶 estimation / témoignage · ❓ manquant.

## 1. Ce qu'il faut savoir avant de payer
- **Aucun outil n'est fidèle à 100 %** : « none of them are 100% faithful yet » ; les petits textes, logos et boutons
  se déforment (r/ecommerce, 17/11/2026, plusieurs réponses concordantes) 🔶. **Bonne nouvelle** : nos deux
  finalistes (cache-espace noir, chiffon) n'ont ni texte ni logo → moins de risque 🔶.
- **Deux familles d'outils** :
  1. **L'IA redessine toute l'image** en copiant le mouvement d'une vidéo modèle (Kling « Motion Control ») : c'est
     très probablement la technique de Wistful Paws (le masque change d'aspect pendant la vidéo). Le décor d'origine
     n'est jamais gardé : « Motion control only copies the movement » (r/KLING, 12/02/2026) 🔶.
  2. **L'IA garde ton sujet filmé et change seulement le décor / la lumière** (Beeble « SwitchX ») : l'éditeur dit que
     l'outil est « guidé par ta vidéo au pixel près » et garde le sujet « complètement intact » ✅ (affirmation de
     l'éditeur) ; un professionnel des effets spéciaux note une **légère modification de texture** (r/NukeVFX,
     14/03/2026) 🔶.
- **Le gratuit de Kling ne peut pas servir à vendre** : formule Basic (gratuite) = « generated content is not for
  commercial use » ✅ (kling.ai, guide des crédits, 28/07/2026). ⚠️ Cela corrige `docs/VIDEOS_IA_ORGANIQUE.md` § 3.

## 2. Comparatif (prix officiels relevés le 03/12/2026, en dollars US)
| Outil (formule) | Fonction utile | Prix | Vidéos de 10 s par mois 🔶 (calcul) | Usage commercial | Garde le produit ? |
|---|---|---|---|---|---|
| **Kling (Standard)** | Motion Control : mouvement de ta vidéo modèle + une image de départ | **6,99 $ le 1er mois**, puis **8,80 $/mois**, 660 crédits ✅ | Motion Control 3.0 : 9 crédits/s → 90 par vidéo → **~7** ; version 2.6 : 5 crédits/s → **~13** ✅ (tarif) | ✅ oui (formule payante) | 🔶 moyen : tout est redessiné à partir de l'image de départ |
| **Beeble (Creator)** | SwitchX : change décor et lumière de ta vraie vidéo | **19 $/mois** (16 $/mois si payé à l'année), 540 crédits ✅ | 720p : 6 crédits/s → 60 par vidéo → **~9** ; 1080p : 20 crédits/s → **~2** ✅ (tarif) | ✅ « Full commercial license » | ✅ **le meilleur** (annoncé par l'éditeur) |
| Runway (Standard) | Aleph 2.0 : édition de vidéo | 15 $/mois (12 $ à l'année), 625 crédits ✅ | Aleph 2.0 : 140 crédits / 5 s → **~2** | ✅ sans filigrane | 🔶 redessine |
| Luma (Plus) | Ray « Modify » : vidéo → vidéo | 30 $/mois ✅ (lumalabs.ai/pricing) | ❓ | ✅ | 🔶 redessine |
| CapCut (gratuit) | Détourage automatique + fond IA en image | 0 € 🔶 | illimité 🔶 | ❓ | ✅ ton vrai produit n'est pas touché, mais le collage se voit plus |
Pour info : les vidéos Wistful Paws analysées sont en **720 × 1280** → le 720p suffit pour Instagram.

## 3. Recommandation
1. **Ne rien payer maintenant.** D'abord recevoir l'échantillon et filmer la **vidéo modèle** (8–10 s, un seul plan).
2. **Premier mois : Kling Standard (6,99 $, ~6–7 € 🔶)**, le moins cher et la technique de Wistful Paws :
   a. photo de départ = ton vrai produit en place (première image de ta vidéo modèle) ;
   b. variantes de décor faites sur cette photo, en vérifiant que le produit n'a pas changé ;
   c. Motion Control : vidéo modèle + chaque variante → une nouvelle vidéo ;
   d. **contrôle image par image** (Claude peut le faire avec ffmpeg) : si le produit change, la vidéo est jetée ;
   e. étiquette « contenu IA » si la scène est réaliste.
   Qu'une main qui manipule un objet se transfère bien avec Motion Control est 🔶 **à tester** (l'outil est pensé pour
   des personnages ; le guide officiel montre des démonstrations de mains).
3. **Si le produit se déforme** : passer un mois sur **Beeble Creator (19 $)**, qui garde ta vraie vidéo.
4. **Toujours au mois, jamais à l'année.** Kling se renouvelle à 8,80 $ : résilier avant la date si ça ne sert pas.
   Claude ne souscrit rien : c'est toi qui paies, avec ton accord à chaque fois.

## Sources
- Kling, prix des formules : https://kling.ai/blog/kling-video-3-0-credit-cost-guide (28/07/2026, lu le 03/12/2026)
- Kling, Motion Control (crédits par seconde, 3 à 30 s de mouvement, crédits non remboursés si échec) :
  https://kling.ai/quickstart/motion-control-user-guide
- Beeble, prix et SwitchX : https://beeble.ai/pricing-cloud , https://beeble.ai/research/switchx ,
  https://docs.beeble.ai/help/faq (SwitchX réservé aux formules payantes ; pas d'entraînement sur le contenu des
  clients payants)
- Runway : https://runwayml.com/pricing · Luma : https://lumalabs.ai/pricing
- Fils Reddit lus en entier (identifiants) : 1xymz5h, 1r37rxt, 1rtdaaf, 1rclr2h, 1rqbrd0, 1wr30g2, 1uw2o27, 1scehsc,
  1u0h69o, 1sgiiu9, 1xkasrm, 1qmwwpm.
