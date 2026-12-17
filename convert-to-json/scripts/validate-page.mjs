import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export function validator(root=process.env.BAHAN_AJAR_PROJECT) {
 assert(typeof root==='string'&&root.trim(),'Lokasi proyek belum diberikan. Gunakan argumen PROJECT atau variabel lingkungan BAHAN_AJAR_PROJECT. Tanpa proyek, gunakan referensi bawaan; validasi proyek belum dijalankan.');
 root=path.resolve(root);
 assert(fs.existsSync(path.join(root,'server.mjs')),'Proyek tidak valid: server.mjs tidak ditemukan di '+root);
 const read=p=>fs.readFileSync(path.join(root,p),'utf8');
 const c=vm.createContext({structuredClone});
 for(const f of ['assets/js/catalog.js','assets/js/formatting.js','pages/admin/document.js'])vm.runInContext(read(f),c,{filename:f});
 let aliases={};try{aliases=JSON.parse(read('.data/page-aliases.json'));}catch(e){if(e.code!=='ENOENT')throw e;}
 c.aliases=aliases;
 const server=read('server.mjs'),start=server.indexOf('function validate('),end=server.indexOf('\nasync function ',start);
 assert(start>=0&&end>start,'Cannot locate production validator');
 vm.runInContext('const catalog=globalThis.learningCatalog;const categories=catalog.categories;const resolvePageId=id=>aliases[catalog.canonicalId(id)]||catalog.canonicalId(id);'+server.slice(start,end),c);
 const check=read('pages/admin/script.js').split('\n').find(s=>s.startsWith('function checkQuestions('));assert(check);vm.runInContext(check,c);
 const k=vm.createContext({});vm.runInContext(read('assets/vendor/katex/katex.min.js'),k);
 return {context:c,validate(raw,id){
  const data=JSON.parse(raw),route=c.learningCatalog.parse(id);assert(route?.slot,'Use a content page ID');
  assert(!Object.hasOwn(data,'number'),'Remove root number');assert(raw.length<=500000,'Page exceeds local import size');
  assert.equal(c.validate(c.learningCatalog.canonicalId(id),data),null);
  assert.equal(JSON.stringify(c.editorDocument.prepare(id,data)),JSON.stringify(data),'Editor normalization changed output');
  if(data.questions){assert.equal(c.checkQuestions(data),null);for(const q of data.questions){
   assert(Object.hasOwn(q,'answer')&&Object.hasOwn(q,'explanation'),'Explicit null required for missing solution');
   if(q.answer!==null&&q.options.length)assert(/^[A-Z]$/.test(q.answer)&&q.answer.charCodeAt(0)-65<q.options.length,'Invalid option answer');
   if(c.learningCatalog.reviewRoles(data).length)assert(q.answer?.trim()&&q.explanation?.trim(),'Enabled review requires full solution');
  }}
  let math=0,rich=0;
  const latex=(s,display=false)=>{k.katex.renderToString(s,{throwOnError:true,trust:false,displayMode:display});math++;};
  const text=s=>{assert(!/[\u0000-\u0008\u000b-\u001f]/.test(s),'Control character in text');for(let i=0;i<s.length;){if(s[i]==='\\'&&/[*~_$\\]/.test(s[i+1]||'')){i+=2;continue;}const m=c.contentFormat.mathAt(s,i);if(m){const size=m.startsWith('$$')||m.startsWith('\\')?2:1;latex(m.slice(size,-size),m.startsWith('$$')||m.startsWith('\\['));i+=m.length;}else i++;}};
  const payload=(saved,source)=>{assert.equal(saved.version,1);assert.equal(saved.source,source);assert(c.contentFormat.validRich(saved.doc),'Unsupported rich document');assert.equal(c.contentFormat.richSource(saved.doc),source,'Rich fallback does not match document');assert(c.contentFormat.rich(saved.doc));rich++;};
  const visit=x=>{if(typeof x==='string'){text(x);return;}if(!x||typeof x!=='object')return;
   if(x.type==='formula')latex(x.text,true);
   if(typeof x.src==='string'&&x.src.startsWith('pages/'))assert([x.src,c.learningCatalog.staticPath(x.src)].some(src=>fs.existsSync(path.join(root,src))),'Local image asset does not exist');
   if(x.richText)payload(x.richText,x.text);
   if(x.richCells)for(const [key,saved]of Object.entries(x.richCells)){assert(/^-?\d+:\d+$/.test(key));const [r,col]=key.split(':').map(Number);const src=(r===-1?x.headers:x.rows?.[r])?.[col];assert.equal(typeof src,'string');payload(saved,src);}
   for(const [key,v]of Object.entries(x))if(!['richText','richCells'].includes(key))visit(v);
   // Math nodes in rich documents are not in fallback delimiters only: verify their raw formulas too.
   for(const saved of [x.richText,...Object.values(x.richCells||{})].filter(Boolean))visit(saved.doc);
  };visit(data);
  return {id:c.learningCatalog.canonicalId(id),category:data.category,math,rich,status:'PASS'};
 }};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{const [file,id,root]=process.argv.slice(2);assert(file&&id,'Usage: node validate-page.mjs FILE SUBTES/CATEGORY/SLUG [PROJECT]');console.log(JSON.stringify(validator(root).validate(fs.readFileSync(file,'utf8'),id)));}catch(e){console.error(e.message);process.exitCode=1;}
}
