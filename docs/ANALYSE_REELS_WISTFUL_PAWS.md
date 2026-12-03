# Analyse image par image de 2 Reels de Wistful Paws (méthode Reel Analyzer) — 03/12/2026

Fichiers envoyés par l'utilisateur (2 vidéos, 720 × 1280, **10,1 secondes** chacune). Découpe avec ffmpeg :
2 images/seconde, détection des changements de plan, analyse du son. Les images ne sont pas versées dans le dépôt
(contenu d'un tiers) ; planches conservées seulement dans le dossier temporaire de la session.

## Constat principal ✅ : c'est UNE vidéo modèle déclinée par l'IA
| Mesure | Vidéo 1 | Vidéo 2 |
|---|---|---|
| Chat | Bengal tacheté | Chat tigré gris |
| Décor | Terrasse en bois, neige, chalet | Cour de style espagnol, palmiers, table en fer forgé |
| Main | Bras nu | Manche turquoise |
| Texte | Identique | Identique |
| **Son** | **Identique à l'octet près** (corrélation 1,0) | idem |
| **Gestes** | **Mêmes mouvements à la même seconde** (masque à 0,0 s, posé à 1–2 s, main qui part à 5 s, caméra qui tourne à 6 s, face à 7 s) | idem |
| Plans | Aucune coupure (un seul plan) | idem |
Un même geste, à la même seconde, sur deux chats et deux décors différents ne peut pas être filmé deux fois ainsi :
la seconde (au moins) est **générée par IA à partir d'une vidéo modèle** (outil qui garde le mouvement et change le
sujet et le décor). Indices supplémentaires : drapeau américain présent dans les deux décors (consigne de génération),
**le masque change d'aspect pendant la vidéo** (anneau vert lisse au début, visage détaillé avec sourcils et fourrure
à la fin).

## Déroulé seconde par seconde 🔶
| Temps | Ce qu'on voit | Rôle |
|---|---|---|
| 0,0 s | Texte déjà affiché : « “Babe stop buying stupid sh!t you're 35” » + « Me: » ; le masque entre dans l'image | **Accroche** : la blague est lue avant que le geste finisse |
| 0,5–4,5 s | La main enfile et ajuste le masque, vue de dessus | **Attente** : on veut voir le résultat |
| 5–6,5 s | La main sort, la caméra tourne autour du chat | **Montée** |
| 7–10 s | Face au chat, air grognon, gens qui passent derrière | **Chute** tenue 3 s |
| 10,1 s → 0 s | Retour au début | **Boucle** naturelle : la vidéo se revoit en entier |
Texte fixe tout du long, gros caractères blancs façon Instagram, en haut ; pas de voix ; une musique.

## Pourquoi ça marche
1. **La blague est comprise en 1 seconde** (mème de couple « Chéri(e), arrête d'acheter des trucs inutiles » → « Moi : »).
2. **Action dès la première image** : aucune introduction.
3. **Courte (10 s) et en boucle** : beaucoup de vues complètes et de revisionnages, que l'algorithme récompense.
4. **Production en masse** : une seule vidéo modèle → des dizaines de variantes (chats, décors) → plusieurs comptes.
   Sur 57 publications, une a fait 3,3 M de vues, d'autres 6 000 : c'est un jeu de volume.

## Ce qu'on reprend / ce qu'on ne reprend pas
| On reprend | On ne reprend pas |
|---|---|
| Texte mème « “…” / Moi : » affiché dès la 1re image | Un produit qui change d'aspect grâce à l'IA (montrer un produit plus beau que le vrai = trompeur) |
| Un seul plan de 8–10 s : geste → attente → chute tenue 3 s → boucle | Scène réaliste générée sans étiquette « IA » |
| Une vidéo modèle **tournée par toi avec le vrai produit**, puis des variantes (décors, textes, musiques) | Plusieurs comptes identiques |
| Tester beaucoup de variantes, garder celles qui marchent | Personnage protégé (Grinch) |

## Adaptation à nos deux finalistes (idées à tester)
- **Cache-espace** : texte « “Arrête d'acheter des trucs pour la voiture” — Moi : » → 0–4 s ta main glisse le
  cache-espace ; 5–7 s tu lâches ton téléphone ; 7–10 s il reste posé dessus, plan tenu → boucle.
- **Chiffon vitres** : texte « “T'as encore acheté un chiffon ?” — Moi : » → miroir de salle de bain plein de buée/traces,
  un seul passage, reflet net tenu 3 s → boucle.
L'IA sert à décliner le **décor** et l'ambiance autour du vrai geste, avec étiquette IA si c'est réaliste.
