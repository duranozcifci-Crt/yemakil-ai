const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Sığır ayağı: solda iki tırnağın önden görünüşü (mahmuz tırnakları arkada), sağda bir tırnağın boyuna kesiti
module.exports=function(){tohum(57);const P='ayak-';let d='',b='';
const L=p=>p.map(q=>f(q[0])+' '+f(q[1])).join('L');
// --- boyalar ---
d+=grad(P+'dh','l',[[0,'#8b5a3a'],[.5,'#6e4329'],[1,'#4a2b19']],{x1:0,y1:0,x2:1,y2:0});           // kıllı deri
d+=grad(P+'bn','r',[[0,'#8d7f70'],[.45,'#5c5047'],[1,'#2c241f']],{cx:.32,cy:.3,r:.9});              // boynuz (pigmentli)
d+=grad(P+'bk','l',[[0,'#7b6c5d'],[.5,'#5a4d42'],[1,'#3a3029']],{x1:0,y1:0,x2:1,y2:0});            // kesitte duvar
d+=grad(P+'tb','l',[[0,'#d9cbb1'],[1,'#b9a685']]);                                                    // taban boynuzu
d+=grad(P+'ok','l',[[0,'#e6dccb'],[1,'#c8b79c']]);                                                    // ökçe boynuzu
d+=grad(P+'km','r',[[0,'#f6efe0'],[.7,'#e9dcc0'],[1,'#d3bf98']],{cx:.4,cy:.35,r:.8});              // kemik
d+=grad(P+'kr','l',[[0,'#d3453f'],[1,'#9b2229']],{x1:0,y1:0,x2:1,y2:0});                            // canlı doku
d+=grad(P+'ys','r',[[0,'#f7e6b4'],[1,'#e6c886']],{cx:.45,cy:.4,r:.8});                                // yastık yağı
d+=grad(P+'kz','l',[[0,'#f3f4f1'],[.5,'#dfe3e1'],[1,'#b9c1bf']],{x1:0,y1:0,x2:1,y2:0});            // kiriş
d+=grad(P+'ar','l',[[0,'#f1ddd0'],[1,'#e3c4b3']]);                                                    // deri altı bağ dokusu
d+=grad(P+'ib','l',[[0,'#e3a99b'],[.6,'#c98a7e'],[1,'#7c4d45']]);                                     // tırnak arası deri
d+=grad(P+'ya','l',[[0,'#3a2c25',.85],[1,'#3a2c25',0]]);                                              // aralık gölgesi
d+=grad(P+'pa','r',[[0,'#fff',.55],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});                                 // parlama
{let sp='';for(let i=0;i<9;i++){const x=R()*14,y=R()*12,r=.7+R()*1.2;sp+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r*(.6+R()*.5))}" fill="#cdb68a"/>`}
 d+=`<pattern id="${P}sp" patternUnits="userSpaceOnUse" width="14" height="12" patternTransform="rotate(-20)">${sp}</pattern>`;
 let kl='';for(let i=0;i<7;i++){const x=R()*8,y=R()*8;kl+=`<path d="M${f(x)} ${f(y)}q${f(R()-.5)} 2 ${f(R()*1.4-.7)} 4.5" stroke="${i%2?'#3a2214':'#b07a52'}" stroke-width=".45" fill="none"/>`}
 d+=`<pattern id="${P}kil" patternUnits="userSpaceOnUse" width="8" height="8">${kl}</pattern>`;}
d+=grad(P+'mf','l',[[0,'#fff',0],[.18,'#fff',1],[1,'#fff',1]]);d+=`<mask id="${P}mk" maskContentUnits="userSpaceOnUse"><rect x="0" y="10" width="170" height="150" fill="url(#${P}mf)"/><rect x="0" y="60" width="170" height="200" fill="#fff"/></mask>`;
d+=benek(P+'b',.8,2,.12,11)+benek(P+'b2',.45,2,.1,4);

// ================= SOL: önden görünüş =================
let s='';
s+=`<ellipse cx="82" cy="228" rx="70" ry="5" fill="#000" opacity=".14"/>`;
// mahmuz tırnakları (bacağın arkasında, iki yandan görünür)
const mah=x=>{const m=v=>x<82?v:164-v;const p=[[m(48),72],[m(38),78],[m(32),90],[m(32),101],[m(38),102],[m(45),93],[m(50),82]];
 return `<path d="${egri(p)}" fill="url(#${P}bn)" stroke="#231c17" stroke-width=".8"/><path d="M${m(44)} 78Q${m(36)} 88 ${m(35)} 99" stroke="#a59584" stroke-width="1" fill="none" opacity=".6"/><path d="M${m(47)} 74Q${m(40)} 77 ${m(36)} 84" stroke="#d8c0a8" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/>`};
s+=mah(30)+mah(134);
// bacak (kıllı deri): incik → bukağı (geniş) → bilek → taç
const bac=egri([[54,12],[106,12],[109,40],[117,66],[113,94],[110,118],[118,138],[126,150],[82,144],[38,150],[46,138],[54,118],[51,94],[47,66],[55,40]]);
s+=`<g mask="url(#${P}mk)"><path d="${bac}" fill="url(#${P}dh)" filter="url(#${P}b2)"/><path d="${bac}" fill="url(#${P}kil)" opacity=".8"/>`;
// kıllar
for(let i=0;i<70;i++){const y=22+R()*124,w=y<40?26:y<75?34+(y-40)*.15:y<122?32-(y-75)*.12:30+(y-122)*.9;const x=82+(R()*2-1)*w;const dx=(x-82)*.06+(R()-.5)*1.2;
 s+=`<path d="M${f(x)} ${f(y)}q${f(dx)} ${f(2.5)} ${f(dx*1.6)} ${f(5+R()*3)}" stroke="${R()<.5?'#3d2414':'#a7714b'}" stroke-width="${f(.4+R()*.4)}" fill="none" opacity=".7"/>`}
s+=`<path d="M60 20Q54 70 58 120" stroke="#fff" stroke-width="7" opacity=".1" fill="none" stroke-linecap="round"/><path d="M104 20Q112 70 104 120" stroke="#1d0f07" stroke-width="8" opacity=".18" fill="none" stroke-linecap="round"/></g>`;
// tırnaklar
const tir=sol=>{const m=v=>sol?v:164-v;const p=[[m(79),150],[m(60),146],[m(40),150],[m(30),166],[m(22),194],[m(18),217],[m(24),226.5],[m(48),227.5],[m(70),226],[m(76),222],[m(78),196],[m(79.5),168]];
 const id=P+(sol?'t1':'t2');let t=`<clipPath id="${id}"><path d="${egri(p)}"/></clipPath><path d="${egri(p)}" fill="url(#${P}bn)" stroke="#1f1814" stroke-width=".9"/><g clip-path="url(#${id})">`;
 // boynuz boruları (boyuna ince çizgiler)
 for(let i=0;i<26;i++){const x0=m(22+i*2.2),x1=m(18+i*2.4);t+=`<path d="M${f(x0)} 146L${f(x1)} 228" stroke="${i%3?'#2a221d':'#9b8b79'}" stroke-width=".35" opacity=".45"/>`}
 // büyüme halkaları (taç bandına paralel)
 for(let k=0;k<6;k++){const y=160+k*11+R()*3;t+=`<path d="M${m(14)} ${f(y+6)}Q${m(48)} ${f(y-6)} ${m(84)} ${f(y-1)}" stroke="${k%2?'#2a221d':'#a3927f'}" stroke-width="${k%2?1:.8}" fill="none" opacity=".5"/>`}
 t+=`<path d="M${m(70)} 154Q${m(66)} 190 ${m(60)} 224" stroke="#fff" stroke-width="7" opacity=".13" fill="none" stroke-linecap="round"/><path d="M${m(24)} 200Q${m(30)} 170 ${m(42)} 152" stroke="#140e0b" stroke-width="6" opacity=".3" fill="none" stroke-linecap="round"/><path d="M${m(36)} 162Q${m(30)} 190 ${m(30)} 220" stroke="#fff" stroke-width="3" opacity=".14" fill="none" stroke-linecap="round"/><ellipse cx="${m(40)}" cy="170" rx="5" ry="16" fill="url(#${P}pa)" opacity=".5"/>`;
 t+=`<path d="M${m(14)} 224Q${m(48)} 221 ${m(84)} 223L${m(84)} 230L${m(14)} 230Z" fill="#cdbb9c" opacity=".45"/></g>`;
 // taç bandı (yumuşak, açık renk perioplik kuşak)
 t+=`<path d="M${m(78)} 149Q${m(56)} 143 ${m(35)} 151" stroke="#efdcc5" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M${m(78)} 151.5Q${m(56)} 146 ${m(35)} 153.5" stroke="#c9ab8f" stroke-width="1.4" fill="none" opacity=".8"/><path d="M${m(74)} 147Q${m(56)} 142.5 ${m(40)} 148" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>`;
 return t};
// tırnak arası boşluk + deri (tırnakların arkasında)
s+=`<path d="M76 146Q82 142 88 146L92 228L72 228Z" fill="url(#${P}ya)"/>`;
s+=`<path d="M74 148Q82 140 90 148Q88 166 82 176Q76 166 74 148Z" fill="url(#${P}ib)"/><path d="M78 152Q82 160 82 172" stroke="#8c5a50" stroke-width=".7" fill="none"/><path d="M76 150Q82 146 88 150" stroke="#f5d0c4" stroke-width="1" fill="none" opacity=".8"/>`;
s+=tir(true)+tir(false);
s+=`<text class="yz" x="58" y="11">önden</text>`;

// ================= SAĞ: boyuna kesit (eksen koordinatlarıyla) =================
const D=[244,146],dr=[.342,-.94],n=[.94,.342];const pt=(a,o)=>[D[0]+a*dr[0]+o*n[0],D[1]+a*dr[1]+o*n[1]];
let k='';
// kesit dış çizgisi: ön deri → taç → duvar → zemin → ökçe → arka deri → üst kesik
const ust=[];for(let i=0;i<=8;i++){const x=243+i*8.75;ust.push([x,44+(i%2?2.2:-1.4)])}
const arka=[[300,227],[304,212],[304,197],[300,180],[292,163],[284,150],pt(30,30),pt(80,30),[313,44]];
const ana=[[243,44],pt(60,-35),[221,104],[178,227]];
const anaD=`M${L(ana)}L`+egri(arka,false).slice(1);
const kesD=anaD+'L'+L(ust.slice().reverse())+'Z';
k+=`<clipPath id="${P}kc"><path d="${kesD}"/></clipPath>`;
let ic=`<path d="${kesD}" fill="url(#${P}ar)" filter="url(#${P}b)"/>`;
// canlı doku (korium): taç, yaprak (duvar altı), taban
const kor=[[223,100],[233,104],[236,116],[228,142],[224,170],[212,198],[206,210],[236,208],[264,203],[290,205],[298,210],[297,214],[262,212],[228,214],[196,217],[193,214],pt(-60,-24),pt(28,-24)];
ic+=`<path d="${egri(kor)}" fill="url(#${P}kr)"/>`;
// korium damarları ve papilla noktaları
for(let i=0;i<60;i++){const a=-82+R()*104,o=-23+R()*5;const p=pt(a,o);ic+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(.4+R()*.6)}" fill="${R()<.6?'#7a1218':'#f07a70'}" opacity=".8"/>`}
for(let i=0;i<40;i++){const x=200+R()*95,y=209+R()*4;ic+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.4+R()*.5)}" fill="${R()<.6?'#7a1218':'#f07a70'}" opacity=".8"/>`}
ic+=damar([pt(28,-21),pt(-20,-21),pt(-70,-20.5)],'#8e1820',1.1);
// yastık (ökçe yağ yastığı)
const yas=[[268,197],[276,186],[280,170],[286,156],[294,166],[300,184],[300,200],[296,208],[282,206],[268,204]];
ic+=`<path d="${egri(yas)}" fill="url(#${P}ys)"/>`;
for(let i=0;i<34;i++){const x=272+R()*26,y=164+R()*42;ic+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.6+R()*2)}" fill="#f9ecc4" stroke="#e0b9a0" stroke-width=".45" opacity=".9"/>`}
// ökçe boynuzu (yumuşak)
const okc=[[304,196],[304,212],[300,227],[282,227],[290,216],[297,209],[299,198]];
ic+=`<path d="${egri(okc)}" fill="url(#${P}ok)"/>`;for(let i=0;i<5;i++)ic+=`<path d="M${300-i*1.5} ${198+i*2}Q${298-i*2} 214 ${292-i*3} 226" stroke="#b3a184" stroke-width=".4" fill="none"/>`;
// taban boynuzu
const tab=[[193,214],[196,217],[228,214],[262,212],[297,214],[292,227],[195,227]];
ic+=`<path d="M${L(tab)}Z" fill="url(#${P}tb)"/>`;for(let i=0;i<20;i++){const x=200+i*4.6;ic+=`<path d="M${x} 216L${x-3} 227" stroke="#a8946f" stroke-width=".4" opacity=".7"/>`}
for(let i=0;i<3;i++){const y=219+i*2.6;ic+=`<path d="M198 ${y}L292 ${y-1}" stroke="#c8b590" stroke-width=".35" opacity=".6"/>`}
// tırnak duvarı (kesit) ve beyaz çizgi
const duv=[[218,99],[226,101],pt(28,-24),pt(-60,-24),[193,214],[191,227],[178,227]];
ic+=`<path d="M${L(duv)}Z" fill="url(#${P}bk)"/>`;
for(let i=1;i<8;i++){const o=-34+i*1.25;const a=pt(30,o),c=pt(-96,o);ic+=`<path d="M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}" stroke="${i%2?'#9a8a77':'#2e2520'}" stroke-width=".35" opacity=".55"/>`}
// yaprak (lamina) çizgileri: duvar ile korium arasında
for(let i=0;i<4;i++){const o=-23.4+i*1.4;const a=pt(24,o),c=pt(-62,o);ic+=`<path d="M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}" stroke="#f1c9b8" stroke-width=".55" opacity=".75"/>`}
ic+=`<path d="M190.5 214L196 214L197 227L192 227Z" fill="#f4ead2" stroke="#d6c39e" stroke-width=".4"/>`;
// taç bölgesi: perioplik kuşak ve taç koriumu
ic+=`<path d="M222 101Q232 100 236 108Q232 104 224 104Z" fill="#a8232a"/><path d="M216 99Q222 97 229 100" stroke="#ead6bf" stroke-width="3" fill="none" stroke-linecap="round"/>`;
// kemikler: süngerimsi iç + kabuk
const sunger=(id,dd)=>`<path d="${dd}" fill="url(#${P}km)"/><path d="${dd}" fill="url(#${P}sp)" opacity=".85"/><path d="${dd}" fill="none" stroke="#c9b083" stroke-width="2.4" opacity=".9"/><path d="${dd}" fill="none" stroke="#7d6240" stroke-width=".7"/>`;
// eklem kıkırdağı yayları
const yay=(c,r,a0,a1)=>{const p=[];for(let i=0;i<=16;i++){const a=a0+(a1-a0)*i/16;p.push([c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)])}return p};
const eks=Math.atan2(-dr[1],-dr[0]);// -dr yönü (aşağı) açısı
const altA=Math.atan2(-dr[1]*1,-dr[0]*1);
// tırnak kemiği (P3)
const p3=[[221,148],...yay(D,21,altA+.95,altA-1.15),[258,167],[261,178],[265,190],[267,198],[262,203],[236,207],[212,211],[203,212],[206,205],[216.5,178],[223.5,156]];
ic+=sunger('p3',`M${L(p3)}Z`);
ic+=`<path d="${egri(yay(D,19.9,altA-1.12,altA+.93),false)}" stroke="#d5e3ea" stroke-width="2.2" fill="none"/>`;
ic+=`<path d="${egri(yay(D,17.9,altA-1.18,altA+1.0),false)}" stroke="#e9cf7a" stroke-width="1.7" fill="none"/>`;
// orta parmak kemiği (P2)
const p2=[pt(0,-14),pt(24,-12.5),pt(48,-15.5),pt(51,-10),pt(51.5,0),pt(51,10),pt(48,15.5),pt(24,12.5),pt(0,14),...yay(D,14,altA+1.57,altA-1.57).reverse()];
ic+=sunger('p2',`M${L(p2)}Z`);
ic+=`<path d="${egri(yay(D,15.5,altA-1.4,altA+1.4),false)}" stroke="#d5e3ea" stroke-width="3" fill="none"/><path d="${egri(yay(D,16.9,altA-1.35,altA+1.35),false)}" stroke="#a9bfca" stroke-width=".5" fill="none"/>`;
// üst parmak kemiği (P1) alt ucu + ilik; bilek eklemi
ic+=sunger('p1',`M${L([pt(57,-15),pt(56,-6),pt(55.8,0),pt(56,6),pt(57,15),pt(80,13),pt(130,12),pt(130,-12),pt(80,-13)])}Z`);
ic+=`<path d="M${L([pt(84,-6.5),pt(130,-7),pt(130,7),pt(84,6.5)])}Z" fill="#efc98a" opacity=".75"/>`;for(let i=0;i<14;i++){const p=pt(86+R()*42,-5.5+R()*11);ic+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(.6+R()*1.1)}" fill="${R()<.5?'#f5d68a':'#c64a3c'}" opacity=".8"/>`}
const ek=(a,c,w)=>`<path d="${egri([pt(a,-14),pt(a+.6,-7),pt(a+.8,0),pt(a+.6,7),pt(a,14)],false)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
ic+=ek(51,'#d5e3ea',2.4)+ek(53.1,'#e9cf7a',1.4)+ek(55,'#d5e3ea',2.4);
// mekik kemiği (navikular) + kıkırdak yüzü
ic+=`<ellipse cx="264" cy="163" rx="6.5" ry="9.5" transform="rotate(-22 264 163)" fill="#dbe7ec"/>`;
ic+=sunger('nv',`M${L(yay([265,163.5],7.5,0,6.28).map((q,i)=>[265+(q[0]-265)*.72,q[1]]))}Z`);
// derin bükücü kiriş: arkadan iner, mekik kemiğinin arkasından geçip tırnak kemiğinin altına yapışır
const ddf=[pt(132,21),pt(80,21),pt(30,22),pt(8,26),[275,164],[277,178],[272,193],[264,202]];
ic+=`<path d="${egri(ddf,false)}" stroke="#8f9996" stroke-width="8.4" fill="none" stroke-linecap="round"/><path d="${egri(ddf,false)}" stroke="url(#${P}kz)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
for(const o of [-2.4,-.8,.8,2.4])ic+=`<path d="${egri([pt(132,21+o),pt(80,21+o),pt(30,22+o),pt(8,26+o*.9),[275+o,164],[277+o*.8,178],[272+o*.6,193]],false)}" stroke="#b8c1be" stroke-width=".35" fill="none"/>`;
ic+=`<path d="${egri([pt(130,19),pt(60,19),pt(20,20.5)],false)}" stroke="#fff" stroke-width="1.2" opacity=".7" fill="none"/>`;
// ortak açıcı (önde) kirişi: tırnak kemiğinin uç çıkıntısına
const okr=[pt(132,-21),pt(60,-20.5),pt(20,-20),[222,146]];
ic+=`<path d="${egri(okr,false)}" stroke="#8f9996" stroke-width="4.4" fill="none"/><path d="${egri(okr,false)}" stroke="url(#${P}kz)" stroke-width="3.4" fill="none"/>`;
// arka damar-sinir demeti (kesitte)
for(const [a,o,c,r] of [[70,27,'#b3343b',1.8],[66,27.5,'#4d5488',2.1],[74,26.5,'#f3e7b6',1.2],[36,28,'#b3343b',1.5],[32,28.4,'#4d5488',1.7]]){const p=pt(a,o);ic+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${c}" stroke="#5a2a2a" stroke-width=".3"/>`}
// deri: ön ve arka (kıllı), taç bandında biter
const derON=[[243,40],pt(60,-35),[221,104]],derAR=[[288,155],pt(30,30),pt(80,30),[314,40]];
for(const dd of [derON,derAR]){ic+=`<path d="${egri(dd,false)}" stroke="#7a4a32" stroke-width="3.4" fill="none"/><path d="${egri(dd,false)}" stroke="#3c2418" stroke-width="1" fill="none"/>`}
for(let i=0;i<26;i++){const a=34+i*3.4;const p=pt(a,-36.6);ic+=`<path d="M${f(p[0])} ${f(p[1])}q-3 2 -4.5 5.5" stroke="#5a3520" stroke-width=".5" fill="none"/>`;const q=pt(a+1,31);ic+=`<path d="M${f(q[0])} ${f(q[1])}q3 2 4.5 5.5" stroke="#5a3520" stroke-width=".5" fill="none"/>`}
k+=`<g clip-path="url(#${P}kc)">${ic}</g>`;
k+=`<path d="${anaD}" fill="none" stroke="#3b2a20" stroke-width=".8"/>`;
k+=`<path d="M${L(ust)}" stroke="#9c7d68" stroke-width=".8" fill="none" stroke-dasharray="2 1.6"/>`;
s+=`<ellipse cx="240" cy="228" rx="72" ry="4" fill="#000" opacity=".14"/>`;
b+=s+`<g transform="translate(-18 0)">${k}</g><text class="yz" x="256" y="30">kesit</text>`;
// numaralar
b+=et(1,40,252,44,212)+et(2,18,124,40,149)+et(10,82,252,82,170)+et(11,18,52,37,90)
 +et(6,152,140,193,176)+et(3,160,252,176,222)+et(7,205,252,218,196)+et(4,250,252,246,221)
 +et(5,322,196,272,190)+et(8,322,150,247,162)+et(9,322,98,266,97);
return `<svg viewBox="0 0 340 268" role="img" aria-label="Sığır ayağı: solda iki tırnak ve arkadaki mahmuz tırnaklarının önden görünüşü, sağda bir tırnağın boyuna kesiti; boynuz duvar, beyaz çizgi, taban, canlı doku, kemikler, kirişler ve ökçe yastığı"><defs>${d}</defs>${b}</svg>`};
