const {R,tohum,f,grad,benek,et,egri,damar,STIL}=require('./lib');
module.exports=function(){tohum(7);const P='iskembe-';let d='',b='';
d+=grad(P+'s','r',[[0,'#f8e6dd'],[.55,'#e2b8ac'],[1,'#a9726a']],{cx:.36,cy:.28,r:.85});
d+=grad(P+'e','l',[[0,'#d98579'],[.5,'#c4655d'],[1,'#94433f']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'g','l',[[0,'#f4f7f6'],[1,'#d3dcda']]);
d+=grad(P+'m','l',[[0,'#d9c472'],[1,'#a99545']]);
d+=grad(P+'l','l',[[0,'#8b7140'],[1,'#4f3d20']]);
d+=grad(P+'r','r',[[0,'#8a6c50'],[1,'#5a4330']],{cx:.45,cy:.45,r:.7});
d+=grad(P+'h','r',[[0,'#fff',.5],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.35,2,.09,5);
const govde=egri([[90,104],[106,66],[148,42],[210,34],[262,40],[296,62],[308,96],[300,124],[287,135],[303,152],[307,186],[288,210],[242,225],[180,228],[126,219],[96,200],[85,176],[90,160],[83,136]]);
const ret=egri([[96,112],[70,104],[44,114],[32,140],[36,170],[56,192],[84,196],[100,182],[102,150]]);
// gölge
b+=`<ellipse cx="180" cy="238" rx="128" ry="7" fill="#000" opacity=".13"/>`;
// yemek borusu
b+=`<path d="M24 12L38 6L102 96L90 106Z" fill="url(#${P}e)"/>`;for(let i=0;i<9;i++){const t=i/9,x=31+t*64,y=9+t*92;b+=`<path d="M${f(x-5)} ${f(y+4)}Q${f(x+1)} ${f(y-1)} ${f(x+7)} ${f(y-3)}" stroke="#8a3c37" stroke-width=".7" fill="none" opacity=".55"/>`}
b+=`<path d="M28 10L96 102" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
// börkenek dış
b+=`<path d="${ret}" fill="url(#${P}s)" filter="url(#${P}b)"/><path d="${ret}" fill="none" stroke="#8f5c55" stroke-width="1.2"/>`;
// börkenek penceresi: petek
let pk='';const cx0=46,cy0=128;for(let r=0;r<6;r++)for(let c=0;c<5;c++){const x=cx0+c*9.5+(r%2)*4.75,y=cy0+r*8.2;const h=[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k+Math.PI/6;return [x+5.4*Math.cos(a),y+5.4*Math.sin(a)]});pk+=`<path d="M${h.map(p=>f(p[0])+' '+f(p[1])).join('L')}Z" fill="#6d5038" stroke="#3b2a1d" stroke-width="1.1"/><circle cx="${f(x-1)}" cy="${f(y-1)}" r="1.4" fill="#8f6c4c"/>`}
b+=`<clipPath id="${P}c1"><ellipse cx="66" cy="150" rx="24" ry="26"/></clipPath><ellipse cx="66" cy="150" rx="26.5" ry="28.5" fill="#7d3c33"/><g clip-path="url(#${P}c1)"><rect x="30" y="110" width="80" height="80" fill="#5b4330"/>${pk}<ellipse cx="66" cy="150" rx="24" ry="26" fill="url(#${P}r)" opacity=".35"/></g>`;
// işkembe gövdesi
b+=`<path d="${govde}" fill="url(#${P}s)" filter="url(#${P}b)"/><path d="${govde}" fill="none" stroke="#8f5c55" stroke-width="1.3"/>`;
// oluklar: yağ şeridi + damarlar
const olukU=[[90,160],[112,150],[124,146]],olukA=[[256,142],[272,138],[287,135]];
const yag=(P2,w)=>`<path d="${egri(P2,false)}" fill="none" stroke="#f1dc9f" stroke-width="${w}" stroke-linecap="round" opacity=".95"/><path d="${egri(P2,false)}" fill="none" stroke="#e3c27a" stroke-width="${w*.45}" stroke-linecap="round" opacity=".6"/>`;
b+=yag(olukU,9)+yag(olukA,9);
const kor1=[[287,135],[280,118],[284,98],[296,80]],kor2=[[287,135],[280,152],[284,172],[296,190]];b+=yag(kor1,4.5)+yag(kor2,4.5);
b+=damar([[88,159],[110,149],[126,145]],'#b3343b',1.8)+damar([[90,163],[112,153],[126,149]],'#4d5488',1.6);
b+=damar([[256,141],[272,137],[287,134]],'#b3343b',1.8)+damar([[257,145],[273,140],[288,138]],'#4d5488',1.5);
b+=damar([[287,133],[281,117],[285,98],[296,81]],'#b3343b',1.2)+damar([[287,137],[281,153],[285,172],[296,189]],'#b3343b',1.2);
// küçük dal damarlar
for(const s of [[110,149,-1],[118,147,1],[272,137,-1],[268,139,1]]){const [x,y,yn]=s;b+=damar([[x,y],[x+6,y+yn*12],[x+4+R()*6,y+yn*26]],'#b3343b',.7)}
// pencere: duvar kesiti + içerik
const pen=egri([[132,104],[144,80],[170,66],[206,62],[236,74],[252,100],[254,132],[246,164],[228,186],[198,196],[166,192],[142,178],[130,154],[128,128]]);
b+=`<clipPath id="${P}c2"><path d="${pen}"/></clipPath>`;
b+=`<path d="${pen}" fill="none" stroke="#8a3e35" stroke-width="7"/><path d="${pen}" fill="none" stroke="#c46b5e" stroke-width="3.5"/>`;
let ic=`<rect x="120" y="60" width="140" height="44" fill="url(#${P}g)"/>`;
for(let i=0;i<14;i++)ic+=`<circle cx="${f(140+R()*100)}" cy="${f(72+R()*26)}" r="${f(1+R()*2.6)}" fill="none" stroke="#9fb0ad" stroke-width=".8"/>`;
ic+=`<path d="M120 104Q190 98 260 104L260 146Q190 140 120 146Z" fill="url(#${P}m)"/>`;
const lr=['#8c7a32','#c8b45a','#6f8236','#e0cf86','#9e8d44','#5f7230'];for(let i=0;i<150;i++){const x=126+R()*128,y=102+R()*42,a=(R()-.5)*1.1,l=6+R()*12;ic+=`<path d="M${f(x)} ${f(y)}l${f(Math.cos(a)*l)} ${f(Math.sin(a)*l)}" stroke="${lr[i%6]}" stroke-width="${f(.8+R()*.9)}" stroke-linecap="round"/>`}
ic+=`<path d="M120 144Q190 138 260 144L260 200L120 200Z" fill="url(#${P}l)"/>`;
for(let i=0;i<70;i++)ic+=`<circle cx="${f(130+R()*120)}" cy="${f(148+R()*40)}" r="${f(.5+R()*1.3)}" fill="${R()<.5?'#a68b52':'#3e2f18'}" opacity=".8"/>`;
for(let i=0;i<6;i++){const y=150+i*6;ic+=`<path d="M128 ${y}q30 -2 60 1t62 -1" fill="none" stroke="#a88a4e" stroke-width=".5" opacity=".35"/>`}
// papillalar: alt duvar boyunca
for(let i=0;i<=42;i++){const t=Math.PI*(.06+.88*i/42),x=190-60*Math.cos(t),y=130+62*Math.sin(t)*1.0;const nx=(190-x),ny=(130-y),L=Math.hypot(nx,ny),u=[nx/L,ny/L],h=5+R()*4,w=1.6+R()*.8;
 ic+=`<path d="M${f(x-u[1]*w)} ${f(y+u[0]*w)}Q${f(x+u[0]*h-u[1]*w*1.4)} ${f(y+u[1]*h+u[0]*w*1.4)} ${f(x+u[0]*h)} ${f(y+u[1]*h)}Q${f(x+u[0]*h+u[1]*w*1.4)} ${f(y+u[1]*h-u[0]*w*1.4)} ${f(x+u[1]*w)} ${f(y-u[0]*w)}Z" fill="#6a4628" stroke="#3f2914" stroke-width=".4"/>`}
// sütunlar (kesitte kas düğümleri)
for(const [x,y] of [[134,144],[247,144]])ic+=`<ellipse cx="${x}" cy="${y}" rx="9" ry="6.5" fill="#b5584c"/><ellipse cx="${x-2}" cy="${y-2}" rx="5" ry="3" fill="#d98a7c" opacity=".8"/>`;
ic+=`<path d="${pen}" fill="url(#${P}h)" opacity=".25"/>`;
b+=`<g clip-path="url(#${P}c2)">${ic}</g><path d="${pen}" fill="none" stroke="#5d2a24" stroke-width=".8"/>`;
// karıştırma okları
b+=`<path d="M152 180Q190 196 228 180" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3" opacity=".8"/><path d="M228 180l-6 0 3 5z" fill="#fff" opacity=".8"/>`;
// parlama
b+=`<ellipse cx="160" cy="52" rx="38" ry="8" transform="rotate(-14 160 52)" fill="#fff" opacity=".28"/>`;
b+=`<text class="yz" x="300" y="248">kesit</text>`;
b+=et(1,16,96,94,100)+et(2,150,14,166,44)+et(5,206,14,196,82)+et(6,262,14,214,118)+et(10,326,62,302,92)+et(4,326,128,250,144)+et(7,326,190,232,170)+et(8,190,248,196,190)+et(3,120,248,140,218)+et(9,18,212,48,182);
return `<svg viewBox="0 0 340 256" role="img" aria-label="İşkembenin soldan görünüşü; duvarı açılmış pencerede gaz kubbesi, lif yatağı, sıvı katman, sütunlar ve papillalar"><defs>${d}<style>${STIL}</style></defs>${b}</svg>`};
