import {readdirSync,readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,relative,dirname} from 'node:path';
const root=resolve('dist');
const base=(process.env.SITE_BASE_PATH||'').replace(/\/$/,'');
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(resolve(p,e.name)):[resolve(p,e.name)]);
const pages=walk(root).filter(p=>p.endsWith('.html'));
const ids=new Map(pages.map(p=>[p,[...readFileSync(p,'utf8').matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1])]));
let checked=0;const errors=[];const external=new Set();
for(const [p,list] of ids){if(new Set(list).size!==list.length)errors.push(`${relative(root,p)}: duplicate id`);}
const check=(file,url)=>{
 if(!url||/^(data:|mailto:|tel:)/i.test(url))return;
 if(/^https?:|^\/\//i.test(url)){external.add(url);return;}
 const u=new URL(url,'https://example.test/'+relative(root,file));
 let path=decodeURIComponent(u.pathname);
 if(base&&path.startsWith(base+'/'))path=path.slice(base.length);
 else if(base&&url.startsWith('/')){errors.push(`${relative(root,file)}: missing base path: ${url}`);return;}
 let target=resolve(root,'.'+path);if(existsSync(target)&&statSync(target).isDirectory())target=resolve(target,'index.html');
 checked++;
 if(!existsSync(target)){errors.push(`${relative(root,file)}: missing ${url}`);return;}
 if(u.hash&&target.endsWith('.html')&&!ids.get(target)?.includes(decodeURIComponent(u.hash.slice(1))))errors.push(`${relative(root,file)}: missing anchor ${url}`);
};
for(const file of pages){const s=readFileSync(file,'utf8');for(const m of s.matchAll(/\b(?:href|src|poster)=["']([^"']*)["']/g))check(file,m[1]);}
for(const file of walk(root).filter(p=>p.endsWith('.css'))){for(const m of readFileSync(file,'utf8').matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g))check(file,m[1]);}
console.log(JSON.stringify({pages:pages.length,localLinksAndAssets:checked,externalLinks:[...external],errors},null,2));
if(errors.length)process.exitCode=1;
