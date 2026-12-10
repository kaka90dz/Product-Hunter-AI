// Limites Shopify : https://shopify.dev/docs/storefronts/themes/architecture/locales
// Vérifiées le 07/12/2026. Aucune connexion ni écriture Shopify.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = process.argv[2];
if (!root) throw new Error('Usage : node controler-limites-locales.mjs CHEMIN_DU_THEME');
const results = [];
for (const filename of ['fr.json', 'en.default.json']) {
  const text = await fs.readFile(path.join(root, 'locales', filename), 'utf8');
  const data = JSON.parse(text.slice(text.indexOf('{')));
  const values = [];
  function visit(value, key = '') {
    if (typeof value === 'string') values.push({ key, length: [...value].length });
    else for (const [child, content] of Object.entries(value)) visit(content, key ? `${key}.${child}` : child);
  }
  visit(data);
  const invalid = values.filter(value => value.length > 1000);
  assert.deepEqual(invalid, [], `${filename} : traduction trop longue`);
  assert.ok(values.length <= 3400, `${filename} : trop de traductions`);
  results.push({ fichier: filename, traductions: values.length, maximumCaracteres: Math.max(...values.map(v => v.length)), reussi: true });
}
console.log(JSON.stringify(results, null, 2));
