# fal.ai et kie.ai : conditions avant de payer — tâche 08

**Lecture du 03/12/2026.** ✅ = texte observé ; 🔶 = témoignage ou recommandation ; ❓ = information non confirmée. Audit documentaire : aucun compte créé, aucune génération, aucun paiement, aucun fichier personnel envoyé. Le comparatif de prix et les badges commerciaux déjà relevés par Claude dans [OUTILS_VIDEO_IA.md](../OUTILS_VIDEO_IA.md) ne sont pas refaits.

**Avis : fal.ai acceptable avec réserves pour un petit essai autorisé utilisant des références non sensibles. kie.ai risqué, non retenu pour Carnestly.** La documentation fal permet de mieux contrôler les fichiers ; elle ne suffit pas à garantir l'absence de conservation ou d'entraînement chez tous les partenaires. Aucun des services n'a été testé ici.

## fal.ai : paiement et fichiers

Toutes les sources ci-dessous ont été consultées le 03/12/2026. Les paramètres décrits sont des possibilités documentées, pas des réglages déjà appliqués à un compte.

| Point | Constat sourcé | Conséquence pratique |
|---|---|---|
| Recharge minimale | ✅ **1 $ US** annoncé dans le [guide officiel FLUX, rubrique « Fund the account », 06/11/2026](https://fal.ai/learn/tools/flux-image-generation-api). ❓ Écran de paiement non consulté. | « Sans engagement minimum » ne signifie pas recharge de n'importe quel montant. Vérifier le total et les taxes dans le récapitulatif avant de payer. |
| Expiration | ✅ Crédits achetés : **365 jours** après achat, [CGU §9, version du 08/09/2026](https://fal.ai/legal/terms-of-service). Crédits promotionnels : **90 jours** selon les CGU, durée variable selon la [FAQ](https://fal.ai/docs/documentation/model-apis/faq). | Garder une petite réserve ; contrôler la date propre à chaque crédit dans la facturation. |
| Remboursement | ✅ CGU §9 : crédits non remboursables, sauf exception prévue ou accord discrétionnaire de fal ; non transférables, non convertibles en argent. Prix hors taxes. | Ne pas compter sur la récupération du solde après un essai décevant. La mauvaise qualité artistique ne vaut pas automatiquement échec technique. |
| Requête échouée | ✅ [FAQ, « Do you charge for failed requests? »](https://fal.ai/docs/documentation/model-apis/faq) : erreurs serveur **HTTP 500+ non facturées** ; une erreur d'entrée **422 peut être facturée** si du calcul a déjà été consommé. | Corrige la formule trop large « échec technique non facturé » : conserver l'identifiant de tâche et son statut, éviter les relances automatiques incontrôlées. |
| Liens publics | ✅ [Contrôle d'accès aux fichiers](https://fal.ai/docs/documentation/model-apis/file-access-controls) : par défaut, toute personne possédant le lien CDN peut lire le fichier. Cela ne signifie pas forcément une galerie publique indexée. | Protéger avant l'envoi/la génération ; télécharger une vidéo ne rend pas sa copie distante privée. |
| Entrées et sorties | ✅ Même documentation : l'ACL de la requête de génération s'applique aux **sorties**, pas aux références envoyées auparavant par le SDK. Ces entrées gardent le réglage de compte par défaut. | Définir les droits **sur chaque envoi de référence**, puis sur chaque génération. Les droits décrits concernent le CDN v3, pas un hébergeur externe. |
| Durée des médias | ✅ [FAQ](https://fal.ai/docs/documentation/model-apis/faq) : sorties disponibles **au moins 7 jours** par défaut. [Conservation](https://fal.ai/docs/documentation/model-apis/media-expiration) : expiration configurable des médias envoyés/générés ; fichiers expirés supprimés. | « Au moins » n'est pas une date maximale de suppression. Fixer une durée explicite adaptée au traitement et au téléchargement. |
| Historique des requêtes | ✅ [Conservation, « Request Payloads »](https://fal.ai/docs/documentation/model-apis/media-expiration) : entrées/sorties de requête gardées **90 jours** par défaut. L'en-tête `X-Fal-Store-IO: 0` désactive cet historique. | Ce réglage ne supprime ni les médias CDN ni tous les journaux du modèle. La suppression d'une tâche terminée ne supprime pas ses fichiers d'entrée : traitement séparé nécessaire. |
| Pays de traitement | ✅ [Confidentialité, « International Data Transfers », 22/07/2026](https://fal.ai/legal/privacy-policy) : États-Unis et autres pays pour fal et ses prestataires. | ❓ Aucun pays unique de stockage des fichiers Kling confirmé. Ne pas annoncer un hébergement exclusivement européen. |

### Réglages à transmettre à Claude avant un essai

D'après les [ACL](https://fal.ai/docs/documentation/model-apis/file-access-controls) et la [conservation](https://fal.ai/docs/documentation/model-apis/media-expiration), lus le 03/12/2026 :

- À l'envoi des références **et** sur la requête de génération : `initial_acl` avec `default: "forbid"` et `rules: []`, via `X-Fal-Object-Lifecycle-Preference` ou le paramètre d'envoi documenté. Le propriétaire conserve l'accès.
- Ajouter `expiration_duration_seconds` avec une durée choisie pour le lot, suffisante pour la file d'attente et la récupération ; ne pas choisir une conservation illimitée par défaut. Ajouter `X-Fal-Store-IO: 0` à la génération.
- Vérifier que le modèle partenaire peut lire la référence protégée. Si une URL signée est nécessaire, la limiter dans le temps et la garder secrète : elle donne accès à son détenteur. **Compatibilité avec Motion Control non testée ici** ; ne pas rendre une vidéo privée publique pour résoudre une erreur.
- Télécharger les résultats, puis traiter séparément suppression des références, sorties et historique. Aucun réglage unique ne garantit « zéro conservation » : fal demande une confirmation de couverture par modèle pour ce besoin. Les réglages de compte globaux passent actuellement par son équipe, pas par un bouton libre-service.

### Entraînement : ne pas promettre davantage que le contrat

✅ [Conditions API, §2 « Third Party Models » et « Use of Client Content »](https://fal.ai/legal/api-services) : transfert du contenu aux partenaires pour leurs modèles ; engagement de ne pas utiliser le contenu client pour créer/entraîner/développer les services. **Exception pour les modèles marqués « Pending Enterprise Ready » ou autrement exclus.** Ce texte vise une solution client intégrée par API proposée à des utilisateurs finaux ; son application exacte à notre usage interne doit être confirmée si cette garantie est indispensable.

✅ Les [CGU générales §6 et §8](https://fal.ai/legal/terms-of-service) conservent les droits du client sur ses entrées et prévoient leur confidentialité, mais permettent l'exploitation de données d'usage anonymisées/agrégées, éventuellement dérivées des entrées, pour développer notamment des modèles. Cela ne prouve pas l'entraînement sur nos vidéos brutes. Les [pages Motion Control v2.6](https://fal.ai/models/fal-ai/kling-video/v2.6/standard/motion-control) et [v3 standard](https://fal.ai/models/fal-ai/kling-video/v3/standard/motion-control) affichent « Partner » ; leur statut « Enterprise-ready » n'a pas été confirmé dans le texte accessible. **❓ Pas de garantie vérifiée de non-entraînement couvrant tout le parcours de nos fichiers chez Kling.**

🔶 Pour commencer : seulement des références dont nous détenons les droits, sans visage, plaque, document, voix privée ou intérieur identifiable. Si nous devons envoyer une vraie vidéo personnelle des mains, obtenir d'abord la confirmation des conditions applicables au modèle exact. Le badge commercial déjà vérifié par Claude ne certifie pas la confidentialité.

## kie.ai : société, droits et conservation

| Point | Résultat et limite |
|---|---|
| Exploitant | ✅ [CGU, introduction et §13](https://kie.ai/terms-of-service), lues intégralement, mise à jour affichée **03/12/2026** : **NEXUSAI SERVICES LLC**, adresse déclarée à Denver, Colorado, États-Unis ; droit du Colorado (§11). Pour certains paiements locaux russes, cocontractant déclaré **CloudFusion Tech Limited**, Hong Kong. ❓ Immatriculations non vérifiées dans un registre : déclaration de l'éditeur, pas certification indépendante. |
| Autorisation de Kling | ❓ Aucune preuve d'autorisation de revente identifiée dans les sources consultées, y compris les recherches ciblées sur les domaines Kling. Les CGU §6 précisent que les marques affichées n'impliquent pas d'approbation. **Absence de preuve trouvée ≠ preuve d'activité illicite.** |
| Usage commercial | ✅ [Page de la famille Kling](https://kie.ai/market/kling), **extrait Google seulement** du 03/12/2026 : usage commercial annoncé. CGU §3 : propriété conservée sur le contenu envoyé, licence à kie pour exploiter/améliorer ses services. ❓ Pas de chaîne de droits complète vérifiée pour nos sorties Motion Control ; ne pas confondre propriété d'une entrée et licence commerciale d'une sortie. |
| Crédits et remboursements | ✅ CGU §4 : crédits sans expiration et remboursements pris en charge selon le texte. [Politique de remboursement](https://kie.ai/refund-policy), **extrait Google seulement** : demander au support. ❓ Délai, frais, montant remboursable et exclusions non confirmés : ne pas promettre un remboursement intégral. |
| Fichiers et journaux | ✅ [Documentation de démarrage](https://docs.kie.ai/getting-started), **extrait Google seulement** : médias générés conservés **14 jours**, puis supprimés. ❓ Conservation précise des entrées, journaux, sauvegardes et accès privé non confirmée. L'expiration d'un lien ne suffit pas à garantir l'effacement de toutes les copies. |
| Vie privée / entraînement | ✅ [Confidentialité, §1, §6 et §10, 01/08/2025](https://kie.ai/privacy-policy), lue intégralement : décrit surtout l'adresse e-mail, gardée tant que le compte est actif, et des transferts possibles notamment aux États-Unis. ❓ Cette page n'explique pas suffisamment le traitement de nos vidéos ni celui par les fournisseurs de modèles ; aucune garantie explicite de non-entraînement trouvée. |

### Avis : lecture complète disponible, sans transformer les plaintes en faits prouvés

✅ [Trustpilot, toutes langues](https://www.trustpilot.com/review/kie.ai?languages=all), consulté le **03/12/2026** : **17 avis lus, note affichée 2,3/5**. 🔶 Résumés des témoignages, dates d'expérience affichées ; pas de vérification des commandes.

| Date | Sujet de l'avis |
|---|---|
| 01/12/2026 | Positif : outil et support. |
| 02/10/2026 | Générations bloquées, crédits consommés. |
| 02/10/2026 | Prix jugé excessif. |
| 16/09/2026 | Paiement sans crédits reçus. |
| 17/08/2026 | Débits sans résultat. |
| 15/07/2026 | Résultats jugés incorrects. |
| 24/06/2026 | Blocage avec débit. |
| 01/06/2026 | Déconseillé, sans détail. |
| 15/05/2026 | Référence ignorée, support insatisfaisant. |
| 10/05/2026 | Erreurs API persistantes. |
| 23/04/2026 | Crédits perdus, support insatisfaisant. |
| 30/03/2026 | Erreurs et filtrage contestés. |
| 17/03/2026, modifié 31/03 | Positif : stabilité et tarification. |
| 11/03/2026 | Positif : support réactif. |
| 21/01/2026 | Pannes répétées, support insuffisant. |
| 18/12/2025 | Erreurs, remboursement introuvable. |
| 30/10/2025 | Blocage, absence de réponse. |

Kie répond le **24/07/2026** que les crédits des tâches échouées sont restitués automatiquement. Ce désaccord reste non résolu par notre lecture. L'échantillon est petit et spontané ; il ne mesure pas un taux de panne, encore moins celui de Kling Motion Control.

🔶 [Fil r/n8n du 01/02/2026 et commentaires archivés](https://www.reddit.com/r/n8n/comments/1qt84h8/kieai_sora2_api_frequent_errors_any_reliable/) : l'auteur rapporte des erreurs serveur avec **Sora2** ; des réponses datées du 02/02 confirment un problème similaire, et des messages de mars indiquent sa persistance. Les hypothèses sur la technique interne et les recommandations commerciales des commentateurs ne sont pas des preuves. Ce fil soutient une réserve sur la continuité du service, **pas une mesure de fiabilité de Kling**.

## Décision pour Carnestly

- **fal.ai : acceptable avec réserves**, pour un petit essai sur des éléments non sensibles. Avant chaque lot, conserver modèle/conditions, estimation avec taxes et essais ratés, puis obtenir l'accord sur le coût prévu par D10. Aucune recharge automatique à activer. Préparer les contrôles d'accès séparés et la suppression ; ne pas annoncer « zéro conservation » ou « aucun entraînement » sans confirmation applicable.
- **kie.ai : risqué, écarté pour ce lancement.** Plaintes de service, droits non entièrement confirmés et traitement des références trop peu documenté. Son prix inférieur ne résout pas ces incertitudes. Ce verdict n'est pas une accusation de fraude.
- L'usage commercial ne dispense pas de contrôler les déformations du produit, les droits des références et l'étiquetage IA. Une vidéo inutilisable peut rester facturée.

## Accès et périmètre de la recherche

**Journal du 03/12/2026 : 31 requêtes Serper** (plafond de la tâche : 60), **3 recherches via le connecteur web**, **2 appels Arctic Shift** pour le fil et ses commentaires. Aucun appel de génération. Sources officielles lues en priorité ; pages et résultats conservés temporairement hors dépôt, sans clé.

Les pages de conditions et de confidentialité de kie.ai ont été lues avant un **HTTP 403 sur `https://kie.ai/`**. Arrêt des lectures directes de ce site ; ni nouvelle identité, ni cookies, ni proxy, ni connexion. Les extraits Google sont distingués des pages intégrales : remboursement détaillé, documentation de conservation et autorisation commerciale restent partiels. Trustpilot accessible avec le filtre public « toutes langues » : totalité des avis affichés lue. Aucun blocage sur les lectures fal.ai ou Arctic Shift.

Restent à confirmer avant l'usage concerné : montant final de recharge fal au paiement, garantie de non-entraînement applicable à notre compte et aux modèles précis, lecture des références privées par Motion Control. Aucun support contacté et aucun réglage de compte modifié.
