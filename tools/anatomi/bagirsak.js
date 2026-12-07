const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// boru: koyu kenar + ana renk + üst-sol parlama (bağırsak hacmi)
const boru=(d,w,renk,koyu,acik)=>`<path d="${d}" fill="none" stroke="${koyu}" stroke-width="${f(w+1.8)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${acik}" stroke-width="${f(w*.32)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-.7 -1)" opacity=".6"/>`;
module.exports=function(){tohum(23);const P='bagirsak-';let d='',b='';
d+=grad(P+'s','r',[[0,'#f8e6dd'],[.55,'#e2b8ac'],[1,'#a9726a']],{cx:.36,cy:.28,r:.85});
d+=grad(P+'z','r',[[0,'#fbefd8',.92],[.7,'#f3dcc0',.85],[1,'#e8c9a6',.8]],{cx:.5,cy:0,r:1});
d+=grad(P+'k','r',[[0,'#f2dccc'],[.6,'#d7b2a0'],[1,'#a77f6c']],{cx:.35,cy:.3,r:.85});
d+=grad(P+'v','l',[[0,'#f2a7a0'],[1,'#c95a5d']]);
d+=grad(P+'l','r',[[0,'#d9cbbd'],[1,'#9b8676']],{cx:.35,cy:.3,r:.8});
d+=grad(P+'h','r',[[0,'#fff',.5],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.35,2,.09,5);
const X=170,Y=60;const pol=(a,r)=>[X+r*Math.cos(a*Math.PI/180),Y+r*Math.sin(a*Math.PI/180)];
b+=`<ellipse cx="172" cy="200" rx="122" ry="6" fill="#000" opacity=".11"/>`;
// askı zarı (yelpaze)
const yel=[[X-6,Y-2],[X+6,Y-2]];const kenar=[];for(let a=18;a<=162;a+=6)kenar.push(pol(a,112));
b+=`<path d="M${X-8} ${Y}${kenar.slice().reverse().map(p=>`L${f(p[0])} ${f(p[1])}`).join('')}L${X+8} ${Y}Z" fill="url(#${P}z)" stroke="#d8b994" stroke-width=".8"/>`;
// damarlar: kök → bağırsak, yağla çevrili; uçta kemerler
let dm='';for(let a=26;a<=154;a+=11){const p1=pol(a,14),p2=pol(a+(R()-.5)*4,60),p3=pol(a+(R()-.5)*3,96),p4=pol(a,104);
 dm+=damar([p1,p2,p3,p4],'#f1dc9f',4.6);dm+=damar([p1,p2,p3,p4],'#b3343b',1.2);dm+=damar([p1.map(v=>v+1.3),p2.map(v=>v+1.3),p3.map(v=>v+1.3),p4],'#4d5488',1)}
for(let a=26;a<154;a+=11){const q1=pol(a,104),q2=pol(a+5.5,99),q3=pol(a+11,104);dm+=damar([q1,q2,q3],'#b3343b',.8)}
b+=dm;
// lenf düğümleri zinciri
for(let a=36;a<=146;a+=14){const [x,y]=pol(a,88);b+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="6.2" ry="3.6" transform="rotate(${f(a+90)} ${f(x)} ${f(y)})" fill="url(#${P}l)" stroke="#7d6758" stroke-width=".6"/><ellipse cx="${f(x-1.2)}" cy="${f(y-1)}" rx="2.2" ry="1" fill="#fff" opacity=".35"/>`}
// sarmal kolon: merkeze giden ve dönen halkalar (yassı disk)
const CX=172,CY=110;const spir=(r0,dr,t0,t1,yon=1)=>{const p=[];for(let t=t0;t<=t1+.01;t+=Math.PI/9)p.push([CX+Math.cos(t*yon)*(r0-dr*t)*1.12,CY+Math.sin(t*yon)*(r0-dr*t)*.92]);return p};
const pitch=11.5/(2*Math.PI);
const ic=spir(38,pitch,0,Math.PI*5),dis=spir(32.2,pitch,0,Math.PI*4.5);
b+=`<ellipse cx="${CX}" cy="${CY}" rx="48" ry="40" fill="#f3e0c4" opacity=".85"/>`;
b+=boru(egri(ic,false),4.6,'#d9b1a0','#9a6d5f','#f6ddd2')+boru(egri(dis,false),4.6,'#cfa596','#93665a','#f2d6ca');
const ci=ic[ic.length-1],cd=dis[dis.length-1];b+=boru(`M${f(ci[0])} ${f(ci[1])}Q${f(CX)} ${f(CY)} ${f(cd[0])} ${f(cd[1])}`,4.6,'#d4ab9b','#93665a','#f2d6ca');
// kör bağırsak + başlangıç kolonu + düz bağırsak
const J=[270,80];
b+=boru(`M${J[0]} ${J[1]}Q252 74 236 92Q222 108 ${f(ic[0][0])} ${f(ic[0][1])}`,6.5,'#d9b1a0','#93665a','#f6ddd2');
b+=boru(`M${f(dis[0][0])} ${f(dis[0][1])}Q214 60 214 46Q220 32 250 30L328 26`,6.5,'#cfa596','#8f5f53','#f2d6ca');
b+=`<path d="M302 25.5L330 24" stroke="#b77c6e" stroke-width="9" stroke-linecap="round" opacity=".55"/>`;
const kor=egri([[264,74],[282,70],[304,76],[322,88],[328,102],[318,110],[298,104],[278,96],[266,90]]);
b+=`<path d="${kor}" fill="url(#${P}k)" filter="url(#${P}b)" stroke="#8f5f53" stroke-width="1.1"/>`;for(const x of [284,300,314])b+=`<path d="M${x} ${f(72+(x-284)*.4)}q3 12 -2 ${f(24-(x-284)*.35)}" fill="none" stroke="#9a6b5e" stroke-width=".8" opacity=".6"/>`;
b+=`<ellipse cx="292" cy="80" rx="16" ry="3.2" transform="rotate(16 292 80)" fill="#fff" opacity=".35"/>`;
// boş bağırsak: yelpaze kenarı boyunca kıvrımlar
const jj=[];for(let a=158;a>=40;a-=1.6){const r=112+9*Math.sin((158-a)*Math.PI/6.4);jj.push(pol(a,r))}
const jd=egri(jj,false);b+=boru(jd,6.4,'#e9a99e','#a6564f','#fbd6cf');
// kıvrım bağırsak → kör bağırsak ağzı
const il=[jj[jj.length-1],pol(32,121),pol(22,118),[276,92],J];b+=boru(egri(il,false),5.8,'#d99a90','#94504a','#f6cfc8');for(const a of [34,27])b+=`<ellipse cx="${f(pol(a,121)[0])}" cy="${f(pol(a,121)[1])}" rx="2.6" ry="1.5" transform="rotate(${a+90} ${f(pol(a,121)[0])} ${f(pol(a,121)[1])})" fill="#f3d9b8" opacity=".85"/>`;
// şirden + mide kapısı + onikiparmak
const sir=egri([[18,58],[34,40],[60,38],[84,50],[92,62],[80,74],[56,82],[32,86],[18,76]]);
b+=`<path d="${sir}" fill="url(#${P}s)" filter="url(#${P}b)" stroke="#8f5c55" stroke-width="1.2"/>`;
b+=damar([[24,84],[50,84],[78,74],[92,62]],'#f1dc9f',4)+damar([[24,84],[50,84],[78,74],[92,62]],'#b3343b',1);
b+=`<ellipse cx="44" cy="52" rx="16" ry="4" transform="rotate(-10 44 52)" fill="#fff" opacity=".35"/>`;
b+=`<ellipse cx="94" cy="58" rx="5" ry="7" transform="rotate(-30 94 58)" fill="#c0675c" stroke="#8a3e35"/>`;
const du=egri([[96,54],[112,36],[134,22],[152,26],[150,40],[128,54],[108,74],[86,98],[70,112],pol(158,112)],false);
b+=boru(du,6,'#e3a296','#a2544c','#fbd6cf');
// büyütme: emici tüycükler
b+=`<circle cx="50" cy="214" r="34" fill="#f1c9c4" stroke="#fff" stroke-width="2"/><clipPath id="${P}c"><circle cx="50" cy="214" r="33"/></clipPath><g clip-path="url(#${P}c)"><rect x="14" y="178" width="72" height="72" fill="#f6dcd2"/><rect x="14" y="232" width="72" height="20" fill="#c45a5b"/><rect x="14" y="240" width="72" height="12" fill="#a3434a"/>`;
for(let i=0;i<7;i++){const x=21+i*10,h=40+R()*6,t=236-h;b+=`<path d="M${x-3.8} 236V${f(t+4)}Q${x} ${f(t-3)} ${x+3.8} ${f(t+4)}V236Z" fill="url(#${P}v)" stroke="#a8434a" stroke-width=".6"/><path d="M${x} 236V${f(t+5)}" stroke="#fbf1d4" stroke-width="1.3"/><path d="M${x-2.2} 236V${f(t+6)}Q${x} ${f(t+1)} ${x+2.2} ${f(t+6)}V236" fill="none" stroke="#b3343b" stroke-width=".6"/><path d="M${x-2.2} ${f(t+14)}L${x+2.2} ${f(t+18)}M${x-2.2} ${f(t+24)}L${x+2.2} ${f(t+28)}" stroke="#b3343b" stroke-width=".4"/>`}
b+=`</g><path d="M74 190L94 160" stroke="#8a6a62" stroke-width="1" stroke-dasharray="2 2"/>`;
b+=`<text class="yz" x="88" y="258">büyütülmüş</text>`;
b+=et(1,18,104,40,70)+et(2,126,10,140,24)+et(3,104,208,118,176)+et(4,318,170,...pol(30,121))+et(5,318,134,306,100)+et(6,172,228,166,120)+et(7,322,10,312,26)+et(8,178,20,174,68)+et(9,278,210,...pol(50,88))+et(10,104,232,66,212);
return `<svg viewBox="0 0 340 266" role="img" aria-label="Sığır bağırsakları: onikiparmak, boş ve kıvrım bağırsak, kör bağırsak, sarmal kolon, düz bağırsak, askı zarı ve lenf düğümleri; büyütmede emici tüycükler"><defs>${d}</defs>${b}</svg>`};
