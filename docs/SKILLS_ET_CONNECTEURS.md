# Skills, plugins et connecteurs utiles — recherche du 02/12/2026

Sources : catalogue officiel des plugins Claude (Anthropic Directory), annuaire des connecteurs MCP, 12 recherches
Google (Serper ; 2 325 crédits gratuits restants), 11 fils Reddit lus en entier avec les commentaires (Arctic Shift).
✅ vérifié · 🔶 témoignage / à confirmer.

## 1. « Que Claude aille chercher les vidéos lui-même »
| Solution | Ce que ça fait | Légal / règles du projet | Verdict |
|---|---|---|---|
| **vidIQ (connecteur officiel du répertoire Claude, partenaire)** | Outils `vidiq_watch_shortform_content` (regarde une vidéo courte), `vidiq_instagram_tiktok_outlier_search` (vidéos Instagram/TikTok qui surperforment), stats, commentaires ✅ (README officiel) | Service officiel, compte vidIQ requis ; **gratuit sur tous les plans** mais consomme des crédits 🔶 | ⭐ **Meilleure option** |
| Supadata (clé déjà enregistrée) | Transcription + métadonnées (vues, légende) de Reels/TikTok ✅ | Service tiers ; pas les images ; inutile pour des vidéos sans voix | 🔶 Complément |
| yt-dlp / gallery-dl (cité sur Reddit) | Télécharge les Reels | **Contraire aux conditions d'Instagram** (collecte automatisée) → interdit par nos règles | ❌ |
| Apify, Monid, ScrapeCreators, Bright Data… | Aspirateurs payants | Contournement / payant | ❌ |
| Envoi d'enregistrements d'écran par l'utilisateur | Claude découpe en images (ffmpeg installé) | ✅ Toujours possible | ✅ Solution de secours |
Reddit (r/ClaudeCode, 2026) : « Claude Code ne regarde pas la vidéo, il lit des images et du texte » ; la méthode
partagée = fichier vidéo → images avec ffmpeg (quelques images/seconde) → analyse. Plugin cité : **claude-video-vision**
(images + transcription audio, 171 votes) — fait la même chose que notre méthode ffmpeg.

## 2. Plugins du catalogue officiel intéressants
| Plugin | Éditeur | Utilité pour nous |
|---|---|---|
| **Instagram** | Partenaire | Lire/répondre aux commentaires et messages privés **via l'API officielle** + mécanique « commente un mot → lien en privé » (comme Wistful Paws, légalement). Nécessite un compte Instagram professionnel. Pour plus tard. |
| **Marketing Psychology Kit** | Communauté | Vérifie comptes à rebours, badges de stock, prix barrés, avis… **selon les règles UE** → évite les pratiques trompeuses. |
| **Marketing** | Anthropic | Création de contenu, brief concurrentiel, rapports. |
| IT Reelsmaker | Communauté | Montage de Reels verticaux avec Remotion (pensé pour des vidéos face caméra). Remotion est déjà installé. |
| Générateurs vidéo IA (Abracadabrax, Clipwave, ManyMotions) | Communauté | Payants (crédits) → non. |

## 3. Collections de skills sur GitHub repérées (à faire relire avant installation)
- `sergebulaev/instagram-skills` (9 skills : accroches Reels, légendes, hashtags) et `sergebulaev/tiktok-skills`
  (8 skills : accroche des 3 premières secondes, tendances, plan hebdo) — pour Claude Code **et Codex**.
- `coreyhaines31/marketingskills` — conversion de la boutique (CRO), rédaction.
- `zhuyansen/awesome-claude-video-skill` — liste d'outils vidéo (Remotion, HyperFrames).
- Déjà installés dans le projet : 8 skills Ootto (voir `.claude/skills/_ootto/README.md`).
Conseil Reddit le plus voté : « rien ne vaut vos propres skills » → faire le travail une fois, puis demander à Claude
de l'enregistrer comme skill.
