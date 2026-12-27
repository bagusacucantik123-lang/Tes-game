import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const web=path.join(root,'android-web');
const entry=path.join(web,'index.html');
if(!fs.existsSync(entry)){console.error('FAIL | android-web/index.html missing');process.exit(1);}
const html=fs.readFileSync(entry,'utf8');
const walk=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(path.join(dir,d.name)):[path.join(dir,d.name)]);
const files=walk(web); const assets=files.filter(f=>f!==entry); const bytes=f=>fs.statSync(f).size;
const total=files.reduce((n,f)=>n+bytes(f),0); const assetTotal=assets.reduce((n,f)=>n+bytes(f),0);
const ext={}; for(const f of assets){const e=path.extname(f).toLowerCase()||'(no extension)';ext[e]=(ext[e]||0)+bytes(f);}
const refs=new Set([...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map(m=>m[1].split(/[?#]/)[0]));
const candidates=assets.filter(f=>/\.(png|jpe?g|webp|glb|gltf|mp3|ogg|wav|json|css|js)$/i.test(f));
const unreferenced=candidates.filter(f=>{const rel=path.relative(web,f).replaceAll('\\','/');return !refs.has(rel)&&!html.includes(rel);});
console.log(`PASS | Android web entrypoint | ${bytes(entry)} bytes`);
console.log(`INFO | Web payload total | ${(total/1024/1024).toFixed(2)} MiB`);
console.log(`INFO | Asset payload | ${(assetTotal/1024/1024).toFixed(2)} MiB across ${assets.length} files`);
console.log('INFO | Payload by extension');for(const [e,b] of Object.entries(ext).sort((a,b)=>b[1]-a[1]))console.log(`  ${e}: ${(b/1024/1024).toFixed(2)} MiB`);
console.log(`INFO | Potentially unreferenced files | ${unreferenced.length} (review only; manifest/dynamic loading may reference them)`);
for(const f of unreferenced.slice(0,30))console.log(`  ${path.relative(root,f)}`);
console.log('NOTE | This audit does not delete or recompress assets; dynamic references must be verified before removal.');
