const {R,tohum,f,grad,et,egri,damar,STIL}=require('./lib');const ortak=require('./ortak');
module.exports=function(){tohum(23);const P='kirkbayir-';let d=ortak(P),b='';
d+=grad(P+'y','l',[[0,'#8b7558'],[1,'#5a4730']]);d+=grad(P+'a','l',[[0,'#d58c96'],[1,'#a24452']]);
b+=`<ellipse cx="175" cy="236" rx="130" ry="7" fill="#000" opacity=".13"/>`;
// börkenek (sol) ve şirden (sağ alt)
b+=`<path d="${egri([[16,150],[40,128],[70,136],[80,166],[66,200],[34,206],[14,184]])}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55"/>`;
b+=`<path d="${egri([[240,196],[290,170],[330,176],[338,206],[316,232],[262,236],[236,220]])}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55"/>`;
b+=`<path d="M64 166Q90 176 104 184" stroke="url(#${P}s)" stroke-width="14" fill="none"/><path d="M246 190Q262 186 270 186" stroke="url(#${P}s)" stroke-width="14" fill="none"/>`;
// kırkbayır: dış top
const cx=172,cy=118,r=82;b+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55" stroke-width="1.3"/>`;
b+=damar([[110,62],[150,40],[200,40],[236,64]],'#f1dc9f',6)+damar([[110,62],[150,40],[200,40],[236,64]],'#b3343b',1.5);
// kesik yüz (yarım daire alt kısımda açık)
const rc=70;b+=`<clipPath id="${P}c"><circle cx="${cx}" cy="${cy+6}" r="${rc}"/></clipPath><circle cx="${cx}" cy="${cy+6}" r="${rc+3}" fill="#8a3e35"/>`;
let ic=`<rect x="90" y="40" width="170" height="170" fill="#3a2a1c"/>`;
// yapraklar: tavandan kanala doğru, 4 sıra uzunluk
const kanal=[cx,cy+56],derin=[1,.25,.55,.25,.8,.25,.55,.25];
for(let i=0;i<=40;i++){const a=Math.PI*(1.04+.92*i/40),x0=cx+rc*Math.cos(a),y0=cy+6+rc*Math.sin(a);const L=derin[i%8];const x1=x0+(kanal[0]-x0)*.88*L,y1=y0+(kanal[1]-y0)*.88*L;
 const w=L>.7?3.4:L>.4?2.6:2;ic+=`<path d="M${f(x0)} ${f(y0)}Q${f((x0+x1)/2+3)} ${f((y0+y1)/2)} ${f(x1)} ${f(y1)}" stroke="url(#${P}y)" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="M${f(x0)} ${f(y0)}Q${f((x0+x1)/2+3)} ${f((y0+y1)/2)} ${f(x1)} ${f(y1)}" stroke="#a88d66" stroke-width="${w*.3}" fill="none" opacity=".7"/>`;
 if(L>.4)for(let k=1;k<6;k++){const t=k/6*.9,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t;ic+=`<circle cx="${f(px+1.4)}" cy="${f(py)}" r=".75" fill="#d1b48a"/>`}}
// yaprak araları ince yem
for(let i=0;i<60;i++){const a=Math.PI*(1.08+R()*.84),rr=rc*(.35+R()*.6);ic+=`<circle cx="${f(cx+rr*Math.cos(a))}" cy="${f(cy+6+rr*Math.sin(a))}" r="${f(.6+R()*.7)}" fill="#8f8a3e" opacity=".8"/>`}
// kanal (taban)
ic+=`<path d="M${cx-58} ${cy+58}Q${cx} ${cy+76} ${cx+58} ${cy+58}L${cx+58} ${cy+80}L${cx-58} ${cy+80}Z" fill="#c98872"/><path d="M${cx-58} ${cy+58}Q${cx} ${cy+76} ${cx+58} ${cy+58}" fill="none" stroke="#7b3a2e" stroke-width="1.4"/>`;
ic+=`<circle cx="${cx}" cy="${cy+6}" r="${rc}" fill="url(#${P}h)" opacity=".2"/>`;
b+=`<g clip-path="url(#${P}c)">${ic}</g>`;
// giriş ve çıkış delikleri
b+=`<ellipse cx="${cx-58}" cy="${cy+64}" rx="7" ry="5" fill="#1d100a" stroke="#c9826f" stroke-width="1.3"/><ellipse cx="${cx+58}" cy="${cy+64}" rx="7" ry="5" fill="#1d100a" stroke="#c9826f" stroke-width="1.3"/>`;
b+=`<path d="M${cx-48} ${cy+70}Q${cx} ${cy+84} ${cx+46} ${cy+70}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M${cx+46} ${cy+70}l-6 -1 2 5z" fill="#fff"/>`;
b+=`<ellipse cx="140" cy="50" rx="30" ry="7" transform="rotate(-20 140 50)" fill="#fff" opacity=".28"/>`;
// büyütülmüş yaprak yüzeyi (kabarcıklar)
b+=`<circle cx="300" cy="66" r="30" fill="#6d5840" stroke="#fff" stroke-width="2"/>`;let zp='';for(let i=0;i<34;i++){const a=R()*6.28,rr=Math.sqrt(R())*26;zp+=`<path d="M${f(300+rr*Math.cos(a))} ${f(66+rr*Math.sin(a))}l1.6 -3.4l1.6 3.4z" fill="#c9a879" stroke="#4a3a28" stroke-width=".3"/>`}b+=zp+`<path d="M292 96L232 110" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>`;
b+=et(1,24,40,108,70)+et(2,150,12,150,70)+et(3,206,12,186,98)+et(4,100,118,128,120)+et(5,60,236,114,180)+et(6,176,240,172,192)+et(7,226,240,230,182)+et(8,326,108,312,72)+et(9,18,222,40,196)+et(10,326,238,300,214);
return `<svg viewBox="0 0 340 250" role="img" aria-label="Kırkbayırın kesiti: kitap sayfası gibi yapraklar, yaprak araları, giriş ve çıkış delikleri, kanal; yanında börkenek ve şirden"><defs>${d}<style>${STIL}</style></defs>${b}</svg>`};
