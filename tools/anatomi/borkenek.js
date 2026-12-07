const {R,tohum,f,grad,et,egri,damar,STIL}=require('./lib');const ortak=require('./ortak');
module.exports=function(){tohum(11);const P='borkenek-';let d=ortak(P),b='';
d+=grad(P+'k','r',[[0,'#e2544f'],[.6,'#b3262c'],[1,'#6e1318']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'d','l',[[0,'#c0675c'],[.5,'#e0938a'],[1,'#a8524a']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'e','l',[[0,'#d98579'],[1,'#a44d46']],{x1:0,y1:0,x2:0,y2:1});
d+=grad(P+'p','r',[[0,'#7a5a3e'],[1,'#3e2b1c']],{cx:.5,cy:.45,r:.7});
b+=`<ellipse cx="180" cy="240" rx="130" ry="7" fill="#000" opacity=".13"/>`;
// kalp ve kalp zarı
const kalp=egri([[46,72],[70,64],[84,82],[82,116],[66,146],[48,158],[30,140],[22,108],[28,84]]);
b+=`<path d="${egri([[44,64],[74,56],[92,80],[90,118],[70,152],[48,166],[24,146],[14,108],[22,78]])}" fill="#f2d7c9" stroke="#b98a7c" stroke-width="1" opacity=".9"/>`;
b+=`<path d="${kalp}" fill="url(#${P}k)"/>`+damar([[60,70],[56,96],[48,130]],'#f1d28a',3)+damar([[60,70],[56,96],[48,130]],'#7b1a20',1)+`<path d="M44 66q-6-24 6-40M58 64q4-26 22-36" fill="none" stroke="#c2373c" stroke-width="7" stroke-linecap="round"/><path d="M44 66q-6-24 6-40M58 64q4-26 22-36" fill="none" stroke="#e7706c" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
// diyafram (kas perdesi)
const dy=[[100,22],[110,70],[112,130],[106,190],[94,236]];
b+=`<path d="${egri(dy,false)}" fill="none" stroke="url(#${P}d)" stroke-width="13" stroke-linecap="round"/>`;for(let i=0;i<14;i++){const y=30+i*14.5;b+=`<path d="M${f(100+Math.sin(y/70)*8)} ${y}l12 4" stroke="#8f3f38" stroke-width=".6" opacity=".5"/>`}
// yemek borusu: diyaframdan geçip kardiyaya
b+=`<path d="M0 54Q90 50 186 78" fill="none" stroke="url(#${P}e)" stroke-width="13" stroke-linecap="round"/><path d="M0 50Q90 46 186 74" fill="none" stroke="#fff" stroke-width="1.6" opacity=".35"/>`;
// işkembe (sağda, açık)
b+=`<path d="M262 40Q330 46 336 120Q340 200 270 222L250 210Q300 180 296 120Q290 66 246 60Z" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55"/>`;
// börkenek gövdesi
const gov=egri([[150,70],[206,66],[252,92],[266,140],[248,196],[200,222],[148,218],[118,188],[114,132],[124,92]]);
b+=`<path d="${gov}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55" stroke-width="1.3"/>`;
// iç: petek alanı
const ic=egri([[154,80],[204,78],[240,100],[250,140],[236,186],[198,206],[156,204],[132,180],[128,134],[134,98]]);
let pk='';for(let r=0;r<16;r++)for(let c=0;c<16;c++){const x=120+c*9.6+(r%2)*4.8,y=72+r*8.3;const s=5.4+R()*.4;const h=[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k+Math.PI/6+(R()-.5)*.15;return [x+s*Math.cos(a),y+s*Math.sin(a)]});pk+=`<path d="M${h.map(p=>f(p[0])+' '+f(p[1])).join('L')}Z" fill="#72553b" stroke="#2f2015" stroke-width="1.3" stroke-linejoin="round"/><circle cx="${f(x-.8)}" cy="${f(y-.8)}" r="1.3" fill="#9a7653"/>`}
b+=`<clipPath id="${P}c"><path d="${ic}"/></clipPath><path d="${ic}" fill="none" stroke="#8a3e35" stroke-width="6"/><g clip-path="url(#${P}c)"><rect x="110" y="60" width="160" height="160" fill="#4a3424"/>${pk}<path d="${ic}" fill="url(#${P}p)" opacity=".45"/>`;
// yemek borusu oluğu: iki dudak kardiyadan deliğe
b+=`<path d="M186 82Q176 110 160 142" fill="none" stroke="#a35a4b" stroke-width="9" stroke-linecap="round"/><path d="M196 86Q188 114 172 146" fill="none" stroke="#a35a4b" stroke-width="9" stroke-linecap="round"/><path d="M191 84Q182 112 166 144" fill="none" stroke="#3a2416" stroke-width="3" stroke-linecap="round"/><path d="M184 84Q174 110 158 140M194 88Q186 114 170 144" fill="none" stroke="#d99a86" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
b+=`<ellipse cx="190" cy="80" rx="7" ry="4" fill="#2a160d"/>`;
// börkenek-kırkbayır deliği
b+=`<ellipse cx="164" cy="150" rx="8" ry="5.5" fill="#1d100a"/><ellipse cx="164" cy="149" rx="8" ry="5.5" fill="none" stroke="#c9826f" stroke-width="1.4"/>`;
// yabancı cisim (çivi + tel)
b+=`<path d="M176 196l22-8" stroke="#8d9296" stroke-width="2.6" stroke-linecap="round"/><path d="M198 188l3-1.2" stroke="#5c6166" stroke-width="5" stroke-linecap="round"/><path d="M160 200q8-6 14 0t12 2" fill="none" stroke="#9da3a8" stroke-width="1.4"/>`;
b+=`</g><path d="${ic}" fill="none" stroke="#5d2a24" stroke-width=".8"/>`;
// işkembe-börkenek kıvrımı (sağ eşik)
b+=`<path d="M248 120Q262 150 246 194" fill="none" stroke="#b5584c" stroke-width="10" stroke-linecap="round"/><path d="M247 124Q259 150 245 190" fill="none" stroke="#e09486" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
// geçit oku
b+=`<path d="M226 100Q262 80 300 96" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M300 96l-6-3 0 6z" fill="#fff"/>`;
b+=`<ellipse cx="180" cy="74" rx="30" ry="5" fill="#fff" opacity=".25"/>`;
b+=et(1,140,22,186,78)+et(3,214,22,182,110)+et(2,316,240,232,172)+et(4,120,240,162,152)+et(5,326,182,254,160)+et(6,318,26,300,80)+et(7,210,246,186,194)+et(8,124,12,104,40)+et(9,22,196,46,146);
return `<svg viewBox="0 0 340 258" role="img" aria-label="Börkeneğin açılmış görünüşü: petek duvar, yemek borusu oluğu, delikler; önünde diyafram ve kalp"><defs>${d}<style>${STIL}</style></defs>${b}</svg>`};
