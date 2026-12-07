# Rejouer les contrôles locaux X1 / X2

Tests produits le 07/12/2026. **Aucune connexion Shopify requise.** Ils ne remplacent pas les captures du thème atelier ni un test des commandes du panier dans Shopify.

Préparer deux copies de travail du dépôt : `codex/confiance-x1` et `codex/panier-x2`. Copier `controles-x1-x2.mjs` dans un dossier de test extérieur au dépôt. Dans ce dossier :

```sh
npm init -y
npm install --no-audit --no-fund liquidjs@10.31.0 playwright@1.65.2 @axe-core/playwright@4.14.1 @tailwindcss/cli@4.3.3 tailwindcss@4.3.3
```

Le script utilise Chromium installé à `/usr/bin/chromium`. Adapter ce chemin à une installation locale autorisée si nécessaire. Il ouvre uniquement des documents HTML locaux construits à partir des composants Liquid ; il ne charge ni compte ni client réel.

Compiler séparément `config/styles.css` des deux branches avec Tailwind **4.3.3**, en rendant les dépendances accessibles depuis chaque copie du thème, comme dans le workflow `boutique-css`. Écrire les sorties dans le dossier de test : `x1.css` et `x2.css`. **Ne pas remplacer `assets/styles.min.css`.** Puis, depuis le dossier contenant le script et ses dépendances :

```sh
node controles-x1-x2.mjs /chemin/absolu/theme-x1 /chemin/absolu/theme-x2 /chemin/absolu/dossier-test
```

Le script écrit les résultats JSON et les captures locales dans le dossier de test. Une assertion métier échouée interrompt le programme. Lire aussi `visual-tests.json` : les violations axe et les débordements y sont détaillés, même s'ils ne déclenchent pas une exception.

Le rapport principal et `resultats-x1-x2.json` conservent les versions et résultats de la session. Le validateur du skill Shopify a été utilisé séparément sur les fichiers modifiés. Le contrôle global exécuté avec Shopify CLI **5.2.1** :

```sh
SHOPIFY_CLI_NO_ANALYTICS=1 shopify theme check --path /chemin/du/theme --output json
```

Ce contrôle global échoue actuellement sur les clés absentes des autres langues, y compris avant nos changements. Le rapport donne les totaux avant/après ; aucune désactivation du contrôle n'est livrée. Ne pas déduire d'un test local réussi que la boutique est conforme, publiée ou reliée à GitHub.
