const {R,tohum,f,grad,et,egri,damar,STIL}=require('./lib');const ortak=require('./ortak');
module.exports=function(){tohum(31);const P='sirden-';let d=ortak(P),b='';
d+=grad(P+'m','r',[[0,'#ec8d8d'],[.6,'#c9505a'],[1,'#8f2a35']],{cx:.45,cy:.4,r:.8});
b+=`<ellipse cx="175" cy="242" rx="132" ry="7" fill="#000" opacity=".13"/>`;
// kırkbayır kütüğü (sol üst)
b+=`<circle cx="52" cy="58" r="40" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55"/>`;
// şirden: armut biçimi, sol altta geniş (fundus) sağa daralıp yukarı pilora
const gov=egri([[70,90],[104,96],[150,118],[214,128],[262,118],[288,96],[302,84],[312,98],[300,122],[270,150],[214,176],[150,196],[96,204],[52,190],[36,158],[44,118]]);
b+=`<path d="${gov}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55" stroke-width="1.3"/>`;
b+=damar([[60,192],[120,202],[190,186],[262,150],[302,118]],'#f1dc9f',6)+damar([[60,192],[120,202],[190,186],[262,150],[302,118]],'#b3343b',1.5)+damar([[60,195],[120,205],[190,189],[262,153]],'#4d5488',1.2);
// açık pencere (mukoza + spiral kıvrımlar)
const pen=egri([[64,110],[100,112],[150,130],[210,142],[256,134],[278,114],[286,120],[266,146],[212,166],[150,184],[98,190],[62,178],[52,150]]);
let ic=`<rect x="40" y="100" width="260" height="100" fill="url(#${P}m)"/>`;
for(let i=0;i<16;i++){const x=58+i*14;const p=[[x,108],[x+6,140],[x+2,170],[x+10,200]];ic+=`<path d="${egri(p,false)}" fill="none" stroke="#7d1f2b" stroke-width="5.5" opacity=".55"/><path d="${egri(p.map(q=>[q[0]-1.5,q[1]]),false)}" fill="none" stroke="#f4a8a6" stroke-width="2" opacity=".7"/>`}
// pilor bölümünde kıvrımlar alçak
ic+=`<rect x="240" y="100" width="60" height="100" fill="#c9505a" opacity=".55"/>`;
// süt pıhtısı (fundus)
ic+=`<path d="${egri([[70,150],[92,140],[114,150],[118,170],[100,182],[76,180],[64,166]])}" fill="#f6f0dc" stroke="#d7c9a0" stroke-width="1"/>`;for(let i=0;i<10;i++)ic+=`<circle cx="${f(76+R()*34)}" cy="${f(150+R()*26)}" r="${f(1+R()*2)}" fill="#e6dbb7"/>`;
b+=`<clipPath id="${P}c"><path d="${pen}"/></clipPath><path d="${pen}" fill="none" stroke="#8a3e35" stroke-width="6"/><g clip-path="url(#${P}c)">${ic}<path d="${pen}" fill="url(#${P}h)" opacity=".3"/></g><path d="${pen}" fill="none" stroke="#5d2a24" stroke-width=".8"/>`;
// giriş deliği
b+=`<path d="M70 92Q66 70 62 88" stroke="url(#${P}s)" stroke-width="16" fill="none"/><ellipse cx="72" cy="112" rx="8" ry="5" fill="#1d100a" stroke="#e79a96" stroke-width="1.3"/>`;
// pilor + onikiparmak
b+=`<ellipse cx="300" cy="96" rx="9" ry="12" transform="rotate(30 300 96)" fill="#c0675c" stroke="#8a3e35"/><path d="M306 88Q318 64 300 40Q290 26 270 24" fill="none" stroke="url(#${P}s)" stroke-width="14" stroke-linecap="round"/><path d="M306 88Q318 64 300 40Q290 26 270 24" fill="none" stroke="#8f5c55" stroke-width="14" stroke-opacity=".25" stroke-linecap="round"/>`;
// büyütme: bezler
b+=`<circle cx="166" cy="56" r="34" fill="#f1c9c4" stroke="#fff" stroke-width="2"/><clipPath id="${P}z"><circle cx="166" cy="56" r="33"/></clipPath><g clip-path="url(#${P}z)"><rect x="130" y="40" width="72" height="60" fill="#d9707a"/>`;for(let i=0;i<9;i++){const x=136+i*7.5;b+=`<path d="M${x} 40v22q0 6 3 6t3-6v-22" fill="#f7d3cf" stroke="#9c3443" stroke-width=".8"/><circle cx="${x+3}" cy="66" r="2.6" fill="#7a2c8a" opacity=".55"/>`}b+=`</g><path d="M150 88L176 142" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>`;
b+=`<ellipse cx="140" cy="122" rx="40" ry="5" transform="rotate(14 140 122)" fill="#fff" opacity=".22"/>`;
b+=et(1,24,112,70,110)+et(2,22,208,48,170)+et(3,150,226,140,170)+et(4,214,40,198,52)+et(5,212,226,206,170)+et(6,272,190,258,146)+et(7,326,128,302,100)+et(8,322,20,292,30)+et(9,96,226,94,170);
return `<svg viewBox="0 0 340 256" role="img" aria-label="Şirdenin açılmış görünüşü: kırkbayırdan giriş, dip kısmı, spiral kıvrımlar, salgı bezleri (büyütülmüş), gövde, mide kapısı ve bağırsağa çıkış; buzağıda süt pıhtısı"><defs>${d}<style>${STIL}</style></defs>${b}</svg>`};
