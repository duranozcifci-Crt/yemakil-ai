/* Renkli anatomi levhalarını üretip saglikc.js (SG_AN3[k].svg) ve saglika.js (genel görünüş) içine yazar.
   Kullanım: node tools/anatomi/yap.js   — her levha tools/anatomi/<anahtar>.js dosyasındadır. */
const fs=require('fs'),path=require('path'),K=path.join(__dirname,'..','..');
const NOT=new Set(['lib','ortak','yap','genel']);const LEV=fs.readdirSync(__dirname).filter(x=>x.endsWith('.js')).map(x=>x.slice(0,-3)).filter(x=>!NOT.has(x));
const temiz=s=>s.replace(/<style>[\s\S]*?<\/style>/,'').replace('<svg ','<svg class="renkli" ');
// 1) kesit levhaları
const C=path.join(K,'saglikc.js');let L=fs.readFileSync(C,'utf8').split('\n');
for(const k of LEV){const svg=temiz(require('./'+k+'.js')());const i=L.findIndex(x=>x.startsWith('"'+k+'":{'));if(i<0)throw k;
 const son=L[i].endsWith(',')?',':'';const o=JSON.parse('{'+L[i].replace(/,$/,'')+'}');o[k].svg=svg;L[i]=JSON.stringify(o).slice(1,-1)+son}
fs.writeFileSync(C,L.join('\n'));
// 2) genel görünüş
const A=path.join(K,'saglika.js');let s=fs.readFileSync(A,'utf8');const g=require('./genel.js')();
const IN="var IN='<svg viewBox=\"22 38 336 202\" class=\"ansv renkli\" role=\"group\" aria-label=\"Sığırın yandan görünüşü ve iç organları. Bir bölüme dokunun.\"><defs>"+g.d+"</defs>"+g.b+"<g class=\"an-no\">__NO__</g></svg>';";
const a=s.indexOf("var IN='"),b=s.indexOf("__NO__</g></svg>';",a);if(a<0||b<0)throw 'IN';
s=s.slice(0,a)+IN.replace(/\\/g,'\\\\')+s.slice(b+"__NO__</g></svg>';".length);fs.writeFileSync(A,s);console.log('tamam');
