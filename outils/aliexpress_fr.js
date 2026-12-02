// Recherche AliExpress France (prix en €, tri par commandes) avec Playwright + Chromium.
// Usage : modifier la liste `queries` ci-dessous puis : node outils/aliexpress_fr.js
// Pages de recherche publiques uniquement ; les pages produit peuvent être bloquées (ne pas contourner).
const { chromium } = require('playwright');
const queries = ['car seat gap filler leather','pop up card holder wallet aluminum rfid'];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: 'fr-FR', viewport: {width:1300,height:1000} });
  await ctx.addCookies([{name:'aep_usuc_f', value:'site=fra&c_tp=EUR&region=FR&b_locale=fr_FR', domain:'.aliexpress.com', path:'/'}]);
  for (const q of queries) {
    const p = await ctx.newPage();
    try {
      await p.goto('https://fr.aliexpress.com/w/wholesale-' + q.replace(/ /g,'-') + '.html?SortType=total_tranpro_desc', {waitUntil:'domcontentloaded', timeout:40000});
      await p.waitForTimeout(6000);
      const cards = await p.$$eval('a[href*="/item/"]', as => as.map(a => ({t: a.innerText.replace(/\s+/g,' ').trim(), h: a.href.split('?')[0]})).filter(x => x.t.length > 30));
      const seen = new Set(); const out = [];
      for (const c of cards) { if (seen.has(c.h)) continue; seen.add(c.h);
        const price = (c.t.match(/\d+[,.]\d{2}\s?€|€\s?\d+[,.]\d{2}/) || [''])[0];
        const sold = (c.t.match(/([\d\s,.]+\+?)\s?(vendus|vendu|sold)/i) || ['',''])[1].trim();
        const ship = (c.t.match(/(Livraison gratuite|Livraison offerte|[+]?\s?\d+[,.]\d{2}\s?€?\s?(de )?livraison|livraison[^|]{0,25})/i) || [''])[0];
        const star = (c.t.match(/\b([1-5][,.]\d)\b/) || ['',''])[1];
        out.push(`${price} | ${sold} vendus | ${star}★ | ${ship} | ${c.t.slice(0,60)} | ${c.h}`); if (out.length >= 4) break; }
      console.log('### ' + q + '\n' + out.join('\n'));
    } catch (e) { console.log('### ' + q + ' ERREUR ' + e.message.split('\n')[0]); }
    await p.close(); await new Promise(r => setTimeout(r, 3000));
  }
  await b.close();
})();
