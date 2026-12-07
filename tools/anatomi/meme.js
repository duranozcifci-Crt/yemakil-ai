const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
module.exports=function(){tohum(41);const P='meme-';let d='',b='';
d+=grad(P+'d','r',[[0,'#fae3d8'],[.55,'#eab9a8'],[1,'#b97d6e']],{cx:.35,cy:.3,r:.85});
d+=grad(P+'k','l',[[0,'#f1d2bd'],[1,'#d8a990']]);
d+=grad(P+'g','r',[[0,'#f8dcc0'],[.7,'#efc6a6'],[1,'#dca88a']],{cx:.45,cy:.4,r:.8});
d+=grad(P+'t','l',[[0,'#e7a79c'],[.5,'#f6c9bd'],[1,'#c77f74']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'s','r',[[0,'#ffffff'],[1,'#f3ead2']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'l','r',[[0,'#cdbcae'],[1,'#8f7a6b']],{cx:.35,cy:.3,r:.8});
d+=grad(P+'a','r',[[0,'#fff6e4'],[1,'#f3dcc0']],{cx:.4,cy:.35,r:.7});
d+=benek(P+'b',.45,2,.1,7)+benek(P+'b2',1.4,2,.14,9);
b+=`<ellipse cx="150" cy="268" rx="96" ry="5" fill="#000" opacity=".11"/>`;
// karın derisi (üstte)
const karin=`M6 16Q140 8 300 20L300 48Q180 40 6 46Z`;
b+=`<path d="${karin}" fill="url(#${P}k)" filter="url(#${P}b2)"/><path d="M6 46Q180 40 300 48" fill="none" stroke="#b78c76" stroke-width="1"/>`;
for(let i=0;i<60;i++){const x=10+R()*286,y=18+R()*24;b+=`<path d="M${f(x)} ${f(y)}l${f(2+R()*2)} ${f(.6+R())}" stroke="#a98068" stroke-width=".35" opacity=".5"/>`}
// meme gövdesi (dış deri): ön lob solda
const gov=egri([[84,46],[160,42],[254,46],[272,94],[268,150],[248,184],[212,198],[176,192],[150,190],[124,194],[96,196],[68,184],[52,158],[48,122],[58,84]]);
b+=`<path d="${gov}" fill="url(#${P}d)" filter="url(#${P}b)" stroke="#9c6a5e" stroke-width="1.2"/>`;for(let i=0;i<90;i++){const x=60+R()*94,y=60+R()*126;b+=`<path d="M${f(x)} ${f(y)}l${f(.8+R())} ${f(1.4+R())}" stroke="#c69585" stroke-width=".35" opacity=".6"/>`}
// karşı yandaki meme başları (arkada, koyu)
b+=`<path d="M112 188Q114 222 118 236Q124 242 130 236Q132 220 130 190Z" fill="#c98f82" opacity=".75"/><path d="M234 182Q238 214 240 228Q246 234 252 228Q252 210 248 180Z" fill="#c98f82" opacity=".75"/>`;
// ön meme başı (dış)
b+=`<path d="M84 186Q84 226 90 244Q98 252 106 244Q110 226 108 188Z" fill="url(#${P}t)" stroke="#9c6a5e" stroke-width="1"/><ellipse cx="98" cy="246" rx="5" ry="2" fill="#a2594f"/><path d="M90 196Q90 222 94 240" stroke="#fff" stroke-width="1.4" opacity=".4" fill="none"/>`;
// lob sınırı (ön/arka)
b+=`<path d="M152 44Q144 120 152 194" fill="none" stroke="#a9746a" stroke-width=".9" stroke-dasharray="3 2.5" opacity=".8"/>`;
// deri altı damarlar ön lobda
b+=damar([[60,96],[84,110],[100,140],[96,170]],'#6a6fa0',1.2)+damar([[84,110],[120,120],[134,150]],'#6a6fa0',.8);
// süt damarı: memenin önünden karın altında ileri, kıvrımlı
const sd=[[62,80],[50,64],[38,58],[28,62],[18,55],[6,58]];
b+=`<path d="${egri(sd,false)}" fill="none" stroke="#c89a86" stroke-width="9" stroke-linecap="round"/>`+damar(sd,'#5c6497',6)+damar(sd.map(p=>[p[0]-.6,p[1]-1.4]),'#9aa2cf',1.6);
// ARKA LOB KESİTİ
const kes=egri([[160,52],[250,50],[264,92],[258,148],[238,180],[206,190],[166,186],[158,140],[156,92]]);
b+=`<clipPath id="${P}c"><path d="${kes}"/></clipPath><path d="${kes}" fill="#e9b5a5" stroke="#c88d7f" stroke-width="2.4"/>`;
let ic=`<rect x="150" y="44" width="120" height="150" fill="url(#${P}g)"/>`;
// lopçuklar
for(let i=0;i<55;i++){const x=160+R()*102,y=54+R()*104;const r=4+R()*4;ic+=`<path d="${egri([[x-r,y],[x-r*.3,y-r*.9],[x+r*.8,y-r*.6],[x+r,y+.3*r],[x+.2*r,y+r*.9],[x-.8*r,y+.6*r]])}" fill="${R()<.5?'#f6cfb0':'#f0bfa2'}" stroke="#d99d87" stroke-width=".5"/>`}
// yağ dokusu üstte
ic+=`<path d="M150 44L270 44L270 64Q210 58 150 66Z" fill="#f1dc9f"/>`;for(let i=0;i<16;i++)ic+=`<circle cx="${f(160+R()*100)}" cy="${f(50+R()*10)}" r="${f(2+R()*2)}" fill="#f7e8b8" stroke="#dcc07a" stroke-width=".4"/>`;
// lenf düğümü
ic+=`<ellipse cx="240" cy="66" rx="14" ry="8" transform="rotate(-12 240 66)" fill="url(#${P}l)" stroke="#6e5a4d" stroke-width=".8"/><path d="M230 66q10 -4 20 0" stroke="#efe3d6" stroke-width=".7" fill="none" opacity=".7"/>`;
// süt kanalları: sarnıçtan yukarı ağaç
const kan=(x0,y0,a,L,w,n)=>{if(n===0||L<6)return '';const x1=x0+Math.cos(a)*L,y1=y0+Math.sin(a)*L;let s=`<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="#fffaf0" stroke-width="${f(w)}" stroke-linecap="round"/><path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="#d6a48d" stroke-width="${f(w*.25)}" stroke-linecap="round" opacity=".5"/>`;
 return s+kan(x1,y1,a-.38-R()*.2,L*.72,w*.68,n-1)+kan(x1,y1,a+.38+R()*.2,L*.72,w*.68,n-1)};
ic+=kan(196,156,-Math.PI/2-.55,28,4.6,4)+kan(208,154,-Math.PI/2+.05,30,4.8,4)+kan(220,158,-Math.PI/2+.6,26,4.4,4);
// meme sarnıcı
const sar=egri([[180,162],[200,150],[226,154],[240,166],[230,180],[214,186],[200,186],[184,178]]);
ic+=`<path d="${sar}" fill="url(#${P}s)" stroke="#e7a39a" stroke-width="2.2"/>`;for(const x of [188,200,214,228])ic+=`<path d="M${x} ${f(166-(x===200||x===214?6:0))}q4 6 0 10" fill="none" stroke="#efb2a8" stroke-width="1.2"/>`;
ic+=`<path d="${kes}" fill="url(#${P}a)" opacity="0"/>`;
b+=`<g clip-path="url(#${P}c)">${ic}</g>`;
b+=`<path d="${kes}" fill="none" stroke="#8f5c52" stroke-width=".8"/>`;
// arka meme başı: kesit
const tb=egri([[194,184],[196,226],[200,250],[210,256],[220,250],[222,226],[222,184]],false);
b+=`<path d="${tb}Z" fill="#eaa69e" stroke="#9c6a5e" stroke-width="1.1"/>`;
b+=`<path d="M200 186Q202 222 206 236Q208 240 210 240Q213 240 214 236Q218 222 216 186Z" fill="url(#${P}s)" stroke="#e08f88" stroke-width="1.4"/>`;
for(let y=196;y<232;y+=7)b+=`<path d="M${f(202+(y-196)*.08)} ${y}q3 2 0 4M${f(214-(y-196)*.06)} ${y}q-3 2 0 4" fill="none" stroke="#e5958e" stroke-width=".7"/>`;
// meme başı kanalı + büzücü kas
b+=`<ellipse cx="204.6" cy="246" rx="3" ry="5" fill="#b5413f"/><ellipse cx="215.4" cy="246" rx="3" ry="5" fill="#b5413f"/><path d="M210 238L210 256" stroke="#5b2620" stroke-width="1.4"/><path d="M204.4 242q-.6 4 0 8M215.6 242q.6 4 0 8" stroke="#e7706c" stroke-width=".6" fill="none"/>`;
b+=`<path d="M210 186L210 154" stroke="#fffaf0" stroke-width="5" opacity="0"/>`;
// parlama
b+=`<ellipse cx="92" cy="74" rx="34" ry="9" transform="rotate(-8 92 74)" fill="#fff" opacity=".28"/>`;
// büyütme: süt keseciği
b+=`<circle cx="300" cy="118" r="31" fill="#f4d2c4" stroke="#fff" stroke-width="2"/><clipPath id="${P}z"><circle cx="300" cy="118" r="30"/></clipPath><g clip-path="url(#${P}z)"><rect x="268" y="86" width="64" height="64" fill="#f2c9b6"/>`;
for(const [x,y,r] of [[288,104,10],[311,100,9],[300,124,11],[280,128,8],[322,124,9],[312,144,8],[290,148,7]]){b+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#e9a596" stroke="#b5413f" stroke-width=".7"/>`;for(let k=0;k<10;k++){const a=k*Math.PI/5;b+=`<circle cx="${f(x+Math.cos(a)*(r-1.8))}" cy="${f(y+Math.sin(a)*(r-1.8))}" r="1.3" fill="#f7cdbf" stroke="#c97a72" stroke-width=".3"/>`}b+=`<circle cx="${x}" cy="${y}" r="${f(r-3.6)}" fill="url(#${P}s)"/>`;for(let k=0;k<3;k++){const a=R()*6.3;b+=`<path d="M${f(x+Math.cos(a)*r)} ${f(y+Math.sin(a)*r)}q${f(2-R()*4)} 3 ${f(4-R()*8)} ${f(2-R()*4)}" stroke="#b3343b" stroke-width=".7" fill="none"/>`}}
b+=`<path d="M300 124L300 160" stroke="#fffaf0" stroke-width="3"/></g><path d="M268 126L246 124" stroke="#8a6a62" stroke-width="1" stroke-dasharray="2 2"/>`;
b+=`<text class="yz" x="272" y="164">büyütülmüş</text>`;
// arkadan görünüş: asıcı bağ
b+=`<rect x="14" y="198" width="60" height="58" rx="6" fill="#fbf3ec" stroke="#d9c6b8"/>`;
b+=`<path d="M20 206L68 206" stroke="#d8a990" stroke-width="4"/><path d="M22 208Q18 236 30 246Q40 250 44 240L44 208Z" fill="url(#${P}d)" stroke="#9c6a5e" stroke-width=".8"/><path d="M66 208Q70 236 58 246Q48 250 44 240L44 208Z" fill="url(#${P}d)" stroke="#9c6a5e" stroke-width=".8"/>`;
b+=`<path d="M44 206L44 242" stroke="#f3e7b8" stroke-width="3.2"/><path d="M44 206L44 242" stroke="#d5be78" stroke-width="1"/><path d="M24 208Q20 230 30 246M64 208Q68 230 58 246" fill="none" stroke="#f3e7b8" stroke-width="1.2" opacity=".9"/>`;
b+=`<path d="M30 246l-1 7M58 246l1 7" stroke="#d99a8c" stroke-width="3" stroke-linecap="round"/>`;
b+=`<text class="yz" x="18" y="270">arkadan</text><text class="yz" x="150" y="276">kesit (arka lob)</text>`;
b+=et(1,18,150,50,140)+et(2,98,226,46,226)+et(3,322,70,308,98)+et(4,150,224,200,120)+et(5,282,196,234,168)+et(6,248,238,210,212)+et(7,240,262,215,248)+et(8,22,90,30,60)+et(9,276,34,246,64);
return `<svg viewBox="0 0 340 282" role="img" aria-label="İnek memesinin yandan görünüşü ve arka lobun kesiti: dört lob, ortadaki asıcı bağ, büyütülmüş süt keseciği, süt kanalları, meme sarnıcı, meme başı sarnıcı, meme başı kanalı ve büzücü kası, süt damarı, meme lenf düğümü"><defs>${d}</defs>${b}</svg>`};
