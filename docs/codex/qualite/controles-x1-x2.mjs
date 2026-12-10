import { Liquid } from 'liquidjs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const [x1, x2, out] = process.argv.slice(2);
if (!x1 || !x2 || !out) throw new Error('Usage: node controles-x1-x2.mjs CHEMIN_X1 CHEMIN_X2 DOSSIER_SORTIE');
const json = async file => {const s=await fs.readFile(file,'utf8');return JSON.parse(s.slice(s.indexOf('{')))};
function adapt(s) {
  // Local fixture renderer: standard Liquid + structural wrappers, not the Shopify block runtime.
  const stack=[];
  return s.replace(/{%-?\s*doc\s*-?%}[\s\S]*?{%-?\s*enddoc\s*-?%}/g,'').replace(/{%-?\s*block\s+'([^']+)'([^]*?)-?%}|{%-?\s*endblock\s*-?%}/g,(all,name,args)=>{
    if(!name)return `</${stack.pop()}>`;
    const tag=args.match(/tag:\s*'([^']+)'/)?.[1] || ({heading:'h2',text:'p',container:'section',button:'a',link:'a'}[name]||'div');
    const cls=args.match(/class:\s*'([^']+)'/)?.[1]||'';
    const url=args.match(/url:\s*([^,]+)/)?.[1];
    stack.push(tag);
    return `<${tag} class="${cls} ${name==='button'?'button-primary':''}"${url?` href="{{ ${url} | escape }}"`:''}>`;
  });
}
async function engine(root) {
 const locale=await json(root+'/locales/fr.json');
 const liquid=new Liquid({root:[root+'/snippets'],extname:'.liquid',relativeReference:false,fs:{
  exists:async()=>true,readFile:async f=>adapt(await fs.readFile(f,'utf8')),resolve:(dir,f,ext)=>path.resolve(dir,f.endsWith(ext)?f:f+ext),dirname:path.dirname,
 }});
 liquid.registerFilter('t',function(key,...args){let value=key.split('.').reduce((o,k)=>o?.[k],locale);assert.notEqual(value,undefined,key);for(const arg of args)if(Array.isArray(arg))value=value.replaceAll('{{ '+arg[0]+' }}',arg[1]);return value;});
 liquid.registerFilter('money',v=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(v/100));
 liquid.registerFilter('handleize',v=>String(v).replace(/[^a-z0-9]/gi,'-'));
 liquid.registerFilter('inline_asset_content',()=>'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 12h16" stroke="currentColor"/></svg>');
 return async (file,ctx)=>liquid.parseAndRender(adapt(await fs.readFile(root+'/'+file,'utf8')),ctx);
}
const render1=await engine(x1),render2=await engine(x2);let count=0;
function check(ok,label){assert.ok(ok,label);count++;}
const settings={carnestly_legal_ready:false,carnestly_withdrawal_ready:false};
for(const key of ['mentions','terms','shipping','withdrawal']) settings['carnestly_legal_'+key]={content:'<p>Contenu de test</p>',url:'/pages/'+key};
const ctx={settings,page:{content:'<p>Texte à valider</p>'},request:{design_mode:false},routes:{account_url:'/account'}};
let html=await render1('snippets/carnestly-legal-links.liquid',ctx);check(!html.includes('<a '),'No legal links until approved');
for(const slug of ['mentions-legales','conditions-vente','livraison-retours','retractation']){
 html=await render1('templates/page.carnestly-'+slug+'.liquid',ctx);check(!html.includes('Texte à valider'),'No unapproved content: '+slug);check(!html.includes('❓'),'No editor instructions on storefront');
}
ctx.settings.carnestly_legal_ready=true;
html=await render1('snippets/carnestly-legal-links.liquid',ctx);check(!html.includes('/pages/withdrawal'),'No withdrawal link until tested');
ctx.settings.carnestly_withdrawal_ready=true;
html=await render1('snippets/carnestly-legal-links.liquid',ctx);check(html.includes('/pages/withdrawal'),'Tested withdrawal link');
ctx.settings.carnestly_legal_terms.content='';
html=await render1('snippets/carnestly-legal-links.liquid',ctx);check(!html.includes('/pages/terms'),'Empty selected page stays hidden');
const legalHTML=await render1('templates/page.carnestly-conditions-vente.liquid',ctx);
check(legalHTML.includes('garantie légale des vices cachés'),'Official warranty box present');
const withdrawalHTML=await render1('templates/page.carnestly-retractation.liquid',ctx);check(withdrawalHTML.includes('href="/account"'),'Native account route');
const baseItem={quantity:1,key:'fixture:one',variant_id:1,variant:{title:'Noir / 1 lot (2 pièces)',options:['Noir','1 lot (2 pièces)'],price:2490,quantity_rule:{min:1,increment:1}},product:{title:'Cache-espace siège auto',options:['Couleur','Offre'],variants:[{id:2,options:['Noir','2 lots (4 pièces)'],price:3990,available:true,url:'/products/fixture?variant=2',quantity_rule:{min:1,increment:1}}]},properties:[],line_level_discount_allocations:[],final_line_price:2241,url:'/products/fixture?variant=1'};
const fixtures=[
 ['one',()=>{},true], ['eleven',i=>i.variant.options[1]='11 lots',false], ['twelve',i=>i.product.variants[0].options[1]='12 lots',false], ['two',(i)=>i.variant.options[1]='2 lots (4 pièces)',false],
 ['quantity-two',i=>i.quantity=2,false],['sold-out',i=>i.product.variants[0].available=false,false],
 ['other-color',i=>i.product.variants[0].options[0]='Café',false],['subscription',i=>i.selling_plan_allocation={id:1},false],
 ['custom-properties',i=>i.properties=[['Text','Example']],false],['no-offer-option',i=>i.product.options=['Couleur'],false],
 ['higher-total',i=>i.product.variants[0].price=5500,true],['min-two',i=>i.product.variants[0].quantity_rule.min=2,false],
 ['no-properties',i=>delete i.properties,true],['no-quantity-rule',i=>delete i.product.variants[0].quantity_rule,true],
];
let cartHTML;
for(const [name,mutate,show] of fixtures){const item=structuredClone(baseItem);mutate(item);html=await render2('snippets/cart-line-item.liquid',{item,cart_id:'cart',compact:true,unit_price:'',remove_button:''});check(html.includes('Comparer avec')===show,name);if(name==='higher-total')check(!html.includes('d’économie'),'No invented saving');if(name==='one'){cartHTML=html;check(html.includes('22,41'),'Discounted total');check(html.includes('39,90'),'Actual double offer price');check(html.includes('9,90'),'Real quantity comparison');}}
await fs.writeFile(out+'/fixture-tests.json',JSON.stringify({assertions:count,passed:true,scope:'Local Liquid fixtures; Shopify runtime not exercised'},null,2));
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const results=[];
const css1=await fs.readFile(out+'/x1.css','utf8');
const css2=await fs.readFile(out+'/x2.css','utf8');
for(const [name,body] of [['garanties',legalHTML],['retractation',withdrawalHTML],['panier',cartHTML]])for(const width of [390,1440]){
 const context=await browser.newContext({viewport:{width,height:900}});
 const page=await context.newPage();
 await page.setContent(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Contrôle local ${name}</title><style>${name==='panier'?css2:css1}</style><style>:root{--color-surface:#0c0c0e;--color-surface-secondary:#17171a;--color-on-surface:#f3efe8;--color-on-surface-secondary:#c8c4be;--color-interactive:#ff7a1a;--color-interactive-text:#0c0c0e;--color-border:#555;--color-accent:#ff7a1a;--color-button-primary:#ff7a1a;--color-button-primary-text:#0c0c0e}body{background:var(--color-surface);color:var(--color-on-surface);font-family:Arial,sans-serif}main{max-width:${name==='panier'?'440px':'100%'};margin:auto;padding:16px}</style></head><body><header style="padding:16px;border-bottom:1px solid #555">Simulation locale · données de test · hors Shopify</header><main>${name==='panier'?'<h1>Votre panier</h1>':''}${body}</main></body></html>`);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
 await page.screenshot({path:out+`/${name}-${width}.png`,fullPage:true});
 results.push({name,width,overflow,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
 await context.close();
}
await browser.close();await fs.writeFile(out+'/visual-tests.json',JSON.stringify(results,null,2));console.log(JSON.stringify({assertions:count,results}));
