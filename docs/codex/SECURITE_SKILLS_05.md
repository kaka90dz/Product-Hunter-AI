# Sécurité et utilité des collections de skills — Tâche 05

Audit statique du **3 décembre 2026**. ✅ constat dans les fichiers ; 🔶 appréciation ; ❓ non testé.

## Décision proposée

**Garder une sélection de méthodes de rédaction, adaptées en français et limitées à la préparation de brouillons. Ne pas installer les collections complètes dans leur état actuel pour ce projet.** Aucun de leurs scripts, tests, installateurs ou exemples de commande n’a été exécuté. Aucun compte externe connecté, aucune clé chargée par leur code, aucun appel à leurs services effectué. Rien copié dans `.claude/skills/`.

| Dépôt | Verdict 🔶 | Intérêt pour nous | Réserve principale |
|---|---|---|---|
| `sergebulaev/instagram-skills` | **Sûr avec réserves** pour une sélection textuelle adaptée | Légendes, analyse d’accroches fournies, préparation de Reels et planning | Apify, Publora, Pixfaro et exécution d’une commande de publication ; approbation surtout portée par les consignes |
| `sergebulaev/tiktok-skills` | **Sûr avec réserves** pour une sélection textuelle adaptée | Geste d’ouverture, texte à l’écran, adaptation d’un mème, légendes | Même couche technique, plus collecte de commentaires ; ne produit pas la vidéo et ne valide pas les ventes |
| `coreyhaines31/marketingskills` | **Sûr avec réserves** pour les méthodes éditoriales choisies | Fiche produit Shopify, argumentaire, relecture, conversion et plan marketing | Collection beaucoup plus large : commandes qui modifient des comptes, collecte externe, installateur distant et repli sur archive après blocage |

« Sûr avec réserves » signifie ici **utilisable dans le périmètre restreint décrit**, pas « code certifié sans risque ». L’installation globale et l’activation réseau sont à éviter dans notre configuration : budget sans API payante, arrêt sur blocage, publication uniquement sur instruction explicite. Je n’ai pas identifié de vol intentionnel de secrets dans les chemins examinés ; cela ne prouve pas l’absence de toute vulnérabilité.

## Versions et périmètre

Les dépôts ont été récupérés comme fichiers à lire, sans sous-modules, avec les hooks Git désactivés pour la récupération. Les opérations effectuées sont la lecture, la recherche de texte, la comparaison de fichiers et la rédaction de ce rapport. Aucun module Python ou JavaScript des dépôts n’a été importé. Les consignes contenues dans leurs `AGENTS.md` et `SKILL.md` ont été traitées comme **objets de l’audit**, pas comme instructions à appliquer.

| Dépôt | Révision figée consultée | Inventaire local ✅ |
|---|---|---|
| `sergebulaev/instagram-skills` | [8311cf82a7c5d14c9b2670354033133c5db094b2](https://github.com/sergebulaev/instagram-skills/tree/8311cf82a7c5d14c9b2670354033133c5db094b2) | 136 fichiers suivis ; 9 fichiers principaux `skills/*/SKILL.md` |
| `sergebulaev/tiktok-skills` | [ab832a179178b572ddfc6178356fdbafa208cdf1](https://github.com/sergebulaev/tiktok-skills/tree/ab832a179178b572ddfc6178356fdbafa208cdf1) | 126 fichiers suivis ; 8 fichiers principaux `skills/*/SKILL.md` |
| `coreyhaines31/marketingskills` | [68882ca594fc09dccb6385118df4b06ded66a26e](https://github.com/coreyhaines31/marketingskills/tree/68882ca594fc09dccb6385118df4b06ded66a26e) | 905 fichiers suivis ; 53 fichiers principaux `skills/*/SKILL.md` |

Inventaires comptés dans ces révisions le 2026-12-03, pas chiffres du README. Les copies Instagram/TikTok présentes dans `.codex-marketplace/` correspondent, pour les chemins communs, aux fichiers de la racine comparés octet par octet. `marketingskills/CLAUDE.md` est un lien vers `AGENTS.md`, pas vers un fichier extérieur. Un fichier Python compilé est aussi suivi dans `marketingskills/scripts/__pycache__/` : il n’a pas été exécuté ni décompilé et n’est pas à reprendre.

Relecture détaillée des chemins sensibles : chargement des clés, choix du service, collecte Apify, approbation, publication, images, mémoire locale, installation et automatisation GitHub. Pour `marketingskills`, inventaire de l’ensemble et recherches transversales, puis lecture ciblée des outils de publication, courrier, publicité, collecte et analyse concurrentielle. **Ce n’est pas une relecture ligne par ligne de tous ses connecteurs ni un audit de leurs fournisseurs.**

Contrôle textuel des caractères invisibles courants et des marqueurs de changement de sens : aucun des caractères recherchés trouvé dans les fichiers texte suivis. Recherche des exécutions, accès aux secrets, cookies et consignes de détournement ; les résultats ont été replacés dans leur contexte. Les exemples hostiles contenus dans les tests ou dans une documentation de défense ne sont pas assimilés à du code malveillant. Les protections et tests annoncés par les auteurs n’ont pas été exécutés ni considérés comme une certification.

## Instagram et TikTok : sécurité des chemins communs

### Points positifs observés ✅

- Mode manuel prévu sans clés. Les clients visent des services nommés, pas un domaine caché : `api.apify.com`, `api.publora.com`, `api.pixfaro.com`. Les dépôts décrivent ces services dans leurs README.
- Règle explicite : légendes, biographies et commentaires récupérés restent des données et ne peuvent pas autoriser une publication ou modifier les règles. Sources : [règle Instagram](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/references/untrusted-content.md), [règle TikTok](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/references/untrusted-content.md).
- Le chargement `.env` accepte une liste de noms de clés et d’identifiants. Il exclut le nom de la commande de publication et conserve les valeurs déjà présentes dans l’environnement. Cela réduit le risque qu’un `.env` reçu dans un dépôt impose un programme à lancer. Sources : [Instagram](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/_env.py#L15), [TikTok](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/_env.py#L15).
- Les appels API étudiés désactivent les redirections HTTP. L’envoi des médias à l’URL présignée ne réutilise pas l’en-tête d’authentification Publora. Cela réduit les fuites accidentelles de clé, sans valider le fournisseur qui reçoit les médias.
- Le parseur d’URL TikTok indique qu’il ne fait pas d’appel réseau. Il ne faut donc pas le confondre avec un lecteur de vidéo : [parseur](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/url_parser.py).
- TikTok vérifie la cohérence des indicateurs de contenu commercial lorsqu’ils sont activés : [fonction de paramètres](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/publora_client.py#L84). Cela ne remplace ni le bon choix des paramètres ni la déclaration d’un contenu IA réaliste.

### Réserves qui changent notre décision 🔶

| Point | Preuve dans la révision auditée | Impact et décision pour le projet |
|---|---|---|
| **L’approbation n’est pas un verrou de publication dans le code** | [approval.py Instagram](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/approval.py#L1) dit « conventions layer, not runtime enforcement ». [Sélection du backend](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/backend_selector.py#L47) privilégie Publora si clé et compte sont présents ; la fonction `publish` ne reçoit pas une autorisation vérifiée | Une clé présente ne vaut pas autorisation. Garder les sorties en texte et retirer les chemins de publication dans une adaptation ; ne pas se fier à la seule carte « approuvé » |
| **Services payants ou à quota** | [Client Pixfaro](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/pixfaro_client.py#L111), [illustration](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/skills/ig-humanizer/sub-skills/illustration.md) : le coût est retourné après génération. Apify déclenche des acteurs distants | Une inscription gratuite n’assure pas des appels gratuits. Le drapeau « premium » n’est pas un budget bloquant. Désactiver Apify et Pixfaro pour notre usage sans API payante |
| **Relance sur 429** | [Apify Instagram](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/apify_client.py#L37), [Apify TikTok](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/apify_client.py#L30), [Publora](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/publora_client.py#L63) incluent 429 parmi les erreurs retentées | Contraire à notre arrêt sur 429. Ce comportement est courant pour une API, mais non conforme à `AGENTS.md` ici. Aucun de ces clients exécuté |
| **Clé Apify dans l’URL de requête** | [Instagram, appel](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/apify_client.py#L142) et [TikTok](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/apify_client.py#L30) utilisent `params={"token": ...}` ; les erreurs réseau incorporent le texte de l’exception | Risque de clé dans journaux ou messages d’erreur contenant une URL. Fuite effective non testée. Si un usage futur est autorisé, préférer l’authentification par en-tête si prise en charge et masquer les erreurs |
| **Lecture d’un `.env` parent** | [Recherche des fichiers](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/_env.py#L15) remonte depuis le dossier courant | Peut activer un service à partir d’une configuration voisine. Ne pas confondre « je n’ai rien configuré dans ce skill » et « aucune clé disponible » |
| **Commande personnalisée exécutée** | [Branche DIY](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/backend_selector.py#L204) : `shlex.split` puis `subprocess.run`, entrée JSON, récupération de stdout/stderr | Pas de `shell=True` dans ce chemin, ce qui est positif. Mais le programme choisi reste exécuté avec l’environnement hérité ; il peut accéder aux clés. Ne pas activer ce mode |
| **Collecte de données de tiers** | [Apify Instagram](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/apify_client.py#L37) : profils/hashtags ; [TikTok](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/lib/apify_client.py#L30) : vidéos, auteurs et commentaires | Aucun aspirateur de cookies de navigateur repéré dans ces clients. Cela ne transforme pas les acteurs Apify en API officielle Instagram/TikTok, ni ne prouve leurs droits d’accès. Utiliser uniquement des données fournies ou obtenues par les moyens déjà autorisés |
| **Mémoire locale persistante** | [memory.py](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/lib/memory.py) écrit des fichiers de profil, d’histoires et de règles ; les nouvelles règles passent par une approbation dans ce code | Utile mais écrit hors du rapport et peut conserver du contenu. Ne pas l’activer pendant cet audit ; une future adaptation devra respecter nos dossiers autorisés et ne pas enregistrer de secrets |
| **Dépendances et tests non purement locaux** | [requirements.txt](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/requirements.txt) fixe des versions minimales, pas une installation immuable. [Workflow](https://github.com/sergebulaev/instagram-skills/blob/8311cf82a7c5d14c9b2670354033133c5db094b2/.github/workflows/verify-references.yml) installe des dépendances et vérifie aussi des schémas Apify | Ne pas exécuter « juste les tests » en supposant qu’ils sont tous hors réseau. Les dépendances téléchargées et acteurs distants ne sont pas audités ici |

Les liens d’inscription Publora avec paramètres de campagne sont visibles dans le code et les sorties manuelles. C’est une orientation commerciale explicite, pas la preuve d’une exfiltration cachée. Elle n’est pas utile à nos brouillons : la retirer de l’adaptation.

## Instagram : lesquels garder ?

Tous les noms ci-dessous renvoient à leur [dossier de skills](https://github.com/sergebulaev/instagram-skills/tree/8311cf82a7c5d14c9b2670354033133c5db094b2/skills), dans la révision auditée.

| Skill | Décision pour notre projet | Adaptation nécessaire |
|---|---|---|
| `ig-caption-writer` | **Garder en texte** | Légende courte en français, démonstration réelle, une action demandée ; retirer publication et inscription Publora |
| `ig-hook-extractor` | **Garder sur matériau fourni** | Analyser texte, captures ou vidéo fournis ; ne pas prétendre avoir regardé un Reel à partir de sa seule URL |
| `ig-content-planner` | **Garder, simplifié** | Planning réalisable pour une boutique débutante ; chiffres d’horaires et objectifs traités comme hypothèses |
| `ig-profile-optimizer` | **Garder en recommandations** | Bio et lien vers le produit ; pas de modification de compte automatique, ni de preuve client inventée |
| `ig-humanizer` | **Garder comme relecture de style** | Français naturel ; ne pas supprimer une mention IA requise, ni inventer du vécu pour paraître humain |
| `ig-repurposer` | **Garder plus tard** | Réutiliser nos contenus avec droits établis ; pas télécharger automatiquement les vidéos de tiers |
| `ig-carousel-planner` | **Secondaire** | Utile pour expliquer un produit ; priorité actuelle aux démonstrations courtes. Retirer Pixfaro et publication |
| `ig-hashtag-strategist` | **Secondaire** | Pertinence thématique utile ; ne pas fabriquer les volumes ou garantir un effet algorithmique |
| `ig-audience-insights` | **Écarter tel quel** | Dépend fortement d’Apify. La grille d’analyse peut servir sur les statistiques réellement fournies |

Ces skills préparent surtout des mots et un plan. Ils ne filment pas les mains, ne vérifient pas un produit, ne prouvent pas sa demande et n’installent pas un système fiable « commentaire → message privé ».

## TikTok : lesquels garder ?

Sources : [dossier de skills](https://github.com/sergebulaev/tiktok-skills/tree/ab832a179178b572ddfc6178356fdbafa208cdf1/skills), [trend mapper](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/skills/tt-trend-mapper/SKILL.md), [paramètres de légende](https://github.com/sergebulaev/tiktok-skills/blob/ab832a179178b572ddfc6178356fdbafa208cdf1/skills/tt-caption-writer/SKILL.md).

| Skill | Décision pour notre projet | Adaptation nécessaire |
|---|---|---|
| `tt-hook-scripter` | **Prioritaire, en texte** | Remplacer le besoin de parole/visage par geste réel + texte mème + chute ; aucune démonstration inventée |
| `tt-caption-writer` | **Garder en texte** | Légende française et CTA honnête ; considérer notre promotion comme commerciale, pas reprendre aveuglément les valeurs par défaut |
| `tt-trend-mapper` | **Garder sur exemples datés fournis** | Décrire la blague et sa transposition au produit. Vérifier les droits musicaux ; saturation inconnue = inconnue |
| `tt-content-planner` | **Garder, simplifié** | Tester différentes accroches autour d’un même geste réellement filmé ; ne pas garantir la portée |
| `tt-humanizer` | **Garder comme relecture** | Corriger le ton, pas dissimuler l’usage d’IA ni créer un faux témoignage |
| `tt-profile-optimizer` | **Garder en recommandations** | Bio et destination du lien ; actions de compte distinctes |
| `tt-repurposer` | **Secondaire** | Adapter nos propres Reels ; contrôler les droits du son selon la plateforme |
| `tt-audience-insights` | **Écarter tel quel** | Apify et collecte de commentaires. Seule la méthode d’analyse est réutilisable sur données autorisées |

## Marketingskills : risques et utilité

### Constats de sécurité

1. **Installateur distant à ne pas lancer.** Le guide [Ploy](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/integrations/ploy.md#L57) propose `curl -fsSL https://ploy.ai/install.sh | sh`. Le contrôle de contenu caché comporte une [exception explicite pour cette commande](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/scripts/hidden-content-allowlist.json). Le code téléchargé n’est pas dans la révision examinée et son contenu peut changer. Le fait que le dépôt l’autorise ne vaut pas audit. Aucun téléchargement de cet installateur effectué.
2. **Repli après blocage contraire à notre règle.** [teardown.mjs](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/reverse-engineer-marketing/scripts/teardown.mjs#L911) essaie Wayback après toute erreur de lecture de la page, sans distinguer un blocage. Le [skill d’analyse concurrentielle](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/reverse-engineer-marketing/SKILL.md#L26) recommande aussi l’archive en cas de blocage. Consulter une archive historique n’est pas en soi malveillant ; le basculement automatique après un refus ne respecte pas notre consigne d’arrêt. Écarter cette collecte telle quelle.
3. **Vraies actions externes possibles.** Les CLI [Buffer](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/clis/buffer.js), [Resend](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/clis/resend.js), [Meta Ads](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/clis/meta-ads.js) et [Zapier](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/clis/zapier.js) font des requêtes authentifiées : publication, envoi de courrier, modification de campagnes ou déclenchement de webhooks selon la commande. `--dry-run` existe sur ces chemins, mais n’est pas le mode par défaut. Ne pas exécuter même une commande d’aide pendant cet audit ; aucune utilisation de clés existantes.
4. **Budget et collecte trop larges pour nous.** L’analyse concurrentielle affiche un plafond par défaut de **5 dollars** et une zone **US** ; c’est une consigne du fichier, pas une dépense faite ni un tarif vérifié. Référence : [reverse-engineer-marketing](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/reverse-engineer-marketing/SKILL.md#L26). Le registre contient des aspirateurs et de nombreux services à compte ou paiement. Les remplacer par notre cadre sans dépense et nos sources autorisées.
5. **Installations et mises à jour supplémentaires.** Le [validateur officiel](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/validate-skills-official.sh) peut cloner un autre dépôt puis installer ses dépendances et exécuter son validateur. Le README propose `npx skills`/SkillKit ; ces programmes tiers n’ont pas été audités. [AGENTS.md](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/AGENTS.md) demande une vérification de versions distante et documente des commandes dynamiques Claude. Ne pas importer ces mécanismes avec une simple fiche de rédaction.
6. **Tracking et données personnelles.** Les recettes de mesure comprennent des lectures de cookies et des événements marketing. Leur présence ne signifie pas un vol de cookies de connexion. En revanche, il ne faut pas installer ces balises sans vérifier finalité, consentement et données envoyées pour la boutique. Hors périmètre d’un skill de légende.
7. **Automatisations GitHub.** Le [workflow de synchronisation](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/.github/workflows/sync-skills.yml) dispose d’une permission d’écriture et peut créer un commit ; ses actions sont référencées par tags. Il ne tourne pas simplement en lisant les fichiers. Ne pas copier ces workflows dans notre projet pour utiliser une méthode de rédaction.
8. **Partenaires commerciaux déclarés.** [PARTNERS.md](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/PARTNERS.md) explique que le badge « Verified Partner » désigne un partenariat financé et divulgué. Ce badge n’est pas une certification de sécurité ou de conformité à nos règles. Les outils de l’auteur sont aussi identifiés ; ne pas les privilégier au détriment du budget.

Points positifs : [SETUP.md](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/tools/SETUP.md) recommande les droits minimaux, le maintien des secrets en local et une première lecture limitée ; [copywriting](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/copywriting/SKILL.md) interdit les chiffres et résultats inventés ; [offers](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/offers/SKILL.md) rejette les fausses urgences ; [social](https://github.com/coreyhaines31/marketingskills/blob/68882ca594fc09dccb6385118df4b06ded66a26e/skills/social/SKILL.md) demande des brouillons avant programmation. Il existe un contrôle de contenu caché et des tests de régression. Ces protections sont utiles, mais leurs exceptions et les capacités réelles des CLI doivent rester visibles.

### Sélection des méthodes

Noms actuels des skills vérifiés dans le [dossier skills](https://github.com/coreyhaines31/marketingskills/tree/68882ca594fc09dccb6385118df4b06ded66a26e/skills). Les listes suivantes couvrent les familles présentes ; « plus tard » n’est pas une autorisation d’installer leurs connecteurs.

| Groupe | Skills | Décision et raison |
|---|---|---|
| **À garder en priorité** | `product-marketing`, `copywriting`, `copy-editing`, `cro` | Décrire le vrai produit, écrire sa fiche, simplifier le texte, lever les objections. Adapter le vocabulaire souvent SaaS/B2B à une boutique de produits physiques |
| **Utile en brouillons** | `social`, `video`, `content-strategy`, `marketing-plan` | Plan organique, scènes et déclinaisons. Retirer les appels de génération, programmation et services ; filmer réellement le produit |
| **Utile avec contrôle des faits** | `marketing-psychology`, `offers`, `pricing`, `customer-research`, `competitors`, `competitor-profiling`, `marketing-ideas` | Bénéfices, objections, prix et comparaison ; pas de preuve sociale inventée, fausse réduction ou achat-test automatique |
| **Plus tard, si besoin réel** | `ab-testing`, `analytics`, `attribution`, `seo-audit`, `schema`, `site-architecture`, `ai-seo`, `launch`, `emails`, `referrals`, `influencer-marketing`, `community-marketing` | Une boutique et des données doivent exister d’abord ; contact, suivi et envoi restent des actions séparées. Pas de trafic fictif pour tester |
| **Hors priorité de la petite boutique organique** | `aso`, `churn-prevention`, `co-marketing`, `events`, `free-tools`, `lead-magnets`, `link-building`, `onboarding`, `paywalls`, `programmatic-seo`, `public-relations`, `revops`, `sales-enablement`, `signup`, `popups` | Surtout applications, SaaS, B2B ou acquisition plus avancée ; ajoutent du travail sans résoudre le choix du produit ni la vraie démonstration |
| **Écarter pour l’usage actuel** | `ads`, `ad-creative`, `cold-email`, `prospecting`, `sms`, `directory-submissions`, `conversion-tracking`, `image` | Publicité payante, démarchage, envois, tracking ou génération externe : ne correspondent pas au lancement sans dépense et centré sur l’organique |
| **Ne pas activer tels quels** | `reverse-engineer-marketing`, `marketing-loops`, `marketing-council` | Collecte avec repli et budget, automatisation répétée ou orchestration complexe. Une simple grille de questions peut être extraite ultérieurement |

## Règles à imposer à une future adaptation

- Conserver les parties de méthode et leurs références utiles ; retirer commandes d’installation, import de `lib`, connexion de comptes, collecte Apify, génération Pixfaro, publication Publora, CLI et mises à jour automatiques.
- Écrire en français simple pour France/Québec. Vérifier dates locales, devises et droits musicaux ; les prescriptions « algorithme 2026 », créneaux et volumes de hashtags sont des hypothèses tant qu’elles ne sont pas étayées pour notre compte.
- Travailler avec le vrai produit et nos fichiers fournis. Les vidéos IA ne doivent pas simuler un résultat non obtenu. Garder les mentions IA requises et les déclarations commerciales ; « humaniser » signifie améliorer le texte.
- Aucun chiffre sans source et date ; aucune statistique reconstruite à partir d’une simple URL. Ne pas assimiler engagement à ventes.
- Le CTA « commente un mot pour le lien » peut être rédigé, mais il n’autorise ni un message privé ni l’installation d’un automate. Ne pas promettre un envoi automatique qui n’existe pas.
- Arrêter aux blocages et garder les catégories de produits exclues. Une bonne accroche ne valide pas un vendeur ou une marge.
- Toute future installation reste distincte de cet audit. Conserver la licence MIT et l’attribution des extraits repris ; vérifier à nouveau une version modifiée plutôt que se fier à cette conclusion pour toujours.

## Limites et livraison

❓ Aucun test d’exécution, de connexion, de facturation, de publication ou d’exploitation d’une faille. Dépendances Python/Node, installateurs externes, acteurs Apify, services Publora/Pixfaro, serveurs MCP et fichiers binaires non certifiés. Pas d’attestation générale de conformité juridique des outils.

✅ Rapport ajouté uniquement dans `docs/codex/` et entrée ajoutée à la fin de `PROGRESS.md`. Les fichiers des auteurs et ceux de Claude sont restés inchangés. La validation de la future installation appartient à l’utilisateur, conformément à [Tâche 05](TACHES.md) ; cette demande d’audit ne l’effectue pas.
