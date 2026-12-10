import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
const [themeId, out] = process.argv.slice(2);if(!/^\d+$/.test(themeId||'')||!out)throw Error('Usage : node controle-atelier.mjs ID_THEME DOSSIER_SORTIE');await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const results=[];const origin='https://m51f-bt0qpf-vk.myshopify.com';
async function navigate(p,path){const r=await p.goto(origin+path,{waitUntil:'networkidle',timeout:45000});if([401,403,429].includes(r.status()))throw Error('Accès bloqué '+r.status());return r.status()}
async function closeOverlays(p){const refuse=p.getByRole('button',{name:'Refuser',exact:true});if(await refuse.isVisible()){await refuse.focus();await refuse.press('Enter');await refuse.waitFor({state:'hidden',timeout:15000});}const close=p.locator('#carnestly-popup[open] [command="close"]').first();if(await close.isVisible())await close.click();}
async function capture(p,name,width){await closeOverlays(p);await p.screenshot({path:`${out}/${name}-${width}.png`,fullPage:name!=='tiroir'});const axe=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();const body=await p.locator('body').innerText();results.push({name,width,overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),translationMissing:body.includes('Translation missing'),violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});}
try{for(const width of [390,1440]){
const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});const p=await ctx.newPage();p.setDefaultTimeout(15000);
await navigate(p,'/pages/contact?preview_theme_id='+themeId);await closeOverlays(p);
if(!(await p.locator('body').innerText()).includes('Son envoi ne vous inscrit pas'))throw Error('Texte confidentialité absent');
await capture(p,'contact',width);
await navigate(p,'/cart');await capture(p,'panier-vide',width);
await navigate(p,'/');await closeOverlays(p);
console.log('Ajout',width);await p.getByRole('button',{name:/^Ajouter au panier/}).click();
await p.locator('#cart-drawer[open]').waitFor();await capture(p,'tiroir',width);
console.log('TIROIR',width,(await p.locator('#cart-drawer').innerText()).slice(0,2000));
await p.keyboard.press('Escape');await navigate(p,'/cart');await closeOverlays(p);
const qty=p.locator('#cart [data-quantity-display]');await qty.waitFor();
if(await qty.inputValue()!=='1')throw Error('Quantité initiale incorrecte');
const compare=p.locator('#cart').getByRole('link',{name:'Comparer avec l’offre 2 lots',exact:true});
results.push({name:'comparaison',width,visible:await compare.isVisible(),href:await compare.count()?await compare.getAttribute('href'):null});
await capture(p,'panier-rempli',width);
await p.locator('#cart [command="--update-quantity"][data-delta="1"]').click();
await p.waitForFunction(()=>document.querySelector('#cart [data-quantity-display]')?.value==='2');
await compare.waitFor({state:'hidden'});
results.push({name:'quantite-plus',width,passed:true});
await p.locator('#cart [command="--update-quantity"][data-delta="-1"]').click();
await p.waitForFunction(()=>document.querySelector('#cart [data-quantity-display]')?.value==='1');
await compare.waitFor();
const checkout=p.getByRole('button',{name:'Passer à la commande',exact:true});
results.push({name:'checkout-bouton',width,submitterName:await checkout.getAttribute('name'),height:(await checkout.boundingBox()).height});
await p.locator('#cart [command="--remove"]').click();await p.locator('#cart').getByText('Votre panier est vide.',{exact:true}).waitFor();results.push({name:'suppression',width,passed:true});
await ctx.close();
}}catch(e){results.push({error:e.message});console.error(e.message)}finally{await browser.close();await fs.writeFile(out+'/resultats.json',JSON.stringify({date:new Date().toISOString().slice(0,10),results},null,2));console.log(JSON.stringify(results))}

if(results.some(r=>r.error))process.exitCode=1;
