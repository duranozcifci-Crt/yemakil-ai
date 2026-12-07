const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Eklem kesiti (sinovyal eklem): iki kemik ucu, kıkırdak, eklem boşluğu ve sıvısı, kapsül ve iç zar, yan bağ, kas-kiriş, ilik, büyüme kıkırdağı
module.exports=function(){tohum(63);const P='eklem-';let d='',b='';
const L=p=>p.map(q=>f(q[0])+' '+f(q[1])).join('L');
const E=(cx,cy,rx,ry,a)=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
const yay=(cx,cy,rx,ry,a0,a1,n=24)=>{const p=[];for(let i=0;i<=n;i++)p.push(E(cx,cy,rx,ry,(a0+(a1-a0)*i/n)*Math.PI/180));return p};
// --- boyalar ---
d+=grad(P+'km','r',[[0,'#f8f1e3'],[.7,'#ecdfc4'],[1,'#d6c29b']],{cx:.42,cy:.4,r:.75});      // süngerimsi kemik
d+=grad(P+'kb','l',[[0,'#cdb88d'],[.25,'#f1e7d1'],[.75,'#ebdfc3'],[1,'#c4ad80']],{x1:0,y1:0,x2:1,y2:0}); // kabuk (sıkı kemik)
d+=grad(P+'kk','l',[[0,'#eef5f8'],[1,'#c3d7e0']]);                                           // eklem kıkırdağı
d+=grad(P+'sv','r',[[0,'#fbf1c4',.95],[1,'#ecd27c',.9]],{cx:.5,cy:.45,r:.7});              // eklem sıvısı
d+=grad(P+'ks','l',[[0,'#d4545a'],[.5,'#b23a44'],[1,'#7e2230']],{x1:0,y1:0,x2:1,y2:0});    // kas
d+=grad(P+'kz','l',[[0,'#f6f7f4'],[.5,'#e4e8e6'],[1,'#b8c1bf']],{x1:0,y1:0,x2:1,y2:0});    // kiriş/bağ
d+=grad(P+'il','r',[[0,'#c9473f'],[.7,'#a53233'],[1,'#7e2026']],{cx:.5,cy:.4,r:.8});       // kırmızı ilik
d+=grad(P+'pa','r',[[0,'#fff',.6],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
{let sp='';for(let i=0;i<10;i++){const x=R()*14,y=R()*12,r=.7+R()*1.3;sp+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r*(.55+R()*.5))}" fill="#cfb88c"/>`}
 d+=`<pattern id="${P}sp" patternUnits="userSpaceOnUse" width="14" height="12" patternTransform="rotate(12)">${sp}</pattern>`;}
d+=benek(P+'b',.9,2,.1,7);

// ---------- kas (sol üst) ----------
const kas=[[80,-6],[134,-6],[141,24],[137,58],[124,86],[112,104],[102,100],[90,78],[78,44],[73,14]];
b+=`<clipPath id="${P}kc"><path d="${egri(kas)}"/></clipPath><path d="${egri(kas)}" fill="url(#${P}ks)" filter="url(#${P}b)"/>`;
let kl='';for(let i=0;i<16;i++){const x0=74+i*4.2;kl+=`<path d="M${f(x0)} -4Q${f(x0+(108-x0)*.3)} 50 ${f(106+(x0-106)*.08)} 104" stroke="${i%2?'#7a1c27':'#e48486'}" stroke-width="${i%2?.8:.5}" fill="none" opacity=".55"/>`}
for(let i=0;i<40;i++){const x=76+R()*62,y=R()*96;kl+=`<path d="M${f(x)} ${f(y)}l${f((106-x)*.03)} 2.2" stroke="#661520" stroke-width=".4" opacity=".5"/>`}
kl+=`<path d="M108 30Q108 70 107 104" stroke="#eef0ec" stroke-width="3" fill="none" opacity=".9"/>`; // kiriş başlangıcı (aponevroz)
b+=`<g clip-path="url(#${P}kc)">${kl}</g><path d="${egri(kas)}" fill="none" stroke="#5e1a22" stroke-width=".8"/>`;
b+=`<path d="M86 8Q80 40 90 70" stroke="#fff" stroke-width="4" opacity=".22" fill="none" stroke-linecap="round"/>`;

// ---------- eklem kapsülü + iç zar + sıvı ----------
const cap=[[134,78],[115,96],[105,122],[107,148],[117,166],[128,176],[175,192],[222,176],[233,166],[243,148],[245,122],[235,96],[216,78],[175,66]];
const ice=(p,k)=>p.map(q=>{const dx=175-q[0],dy=126-q[1],l=Math.hypot(dx,dy);return [q[0]+dx/l*k,q[1]+dy/l*k]});
b+=`<path d="${egri(cap)}" fill="#e2d8ca" stroke="#9c8e7c" stroke-width=".8"/>`;
for(const k of [1,2,3])b+=`<path d="${egri(ice(cap,k))}" fill="none" stroke="#c9bdac" stroke-width=".35"/>`;
b+=`<path d="${egri(ice(cap,4.6))}" fill="#d9767c"/>`;  // iç zar (sinovyal)
// iç zar kıvrımları (villuslar)
for(const sg of [-1,1])for(let i=0;i<9;i++){const y=98+i*8,x=175+sg*(i<2||i>6?55:66-Math.abs(i-4)*1.5);b+=`<path d="M${f(x)} ${f(y)}q${f(-sg*4)} 1 ${f(-sg*5)} 4" stroke="#c75a62" stroke-width="2" fill="none" stroke-linecap="round"/>`}
b+=`<path d="${egri(ice(cap,6.4))}" fill="url(#${P}sv)"/>`;
for(let i=0;i<6;i++)b+=`<path d="M${f(i<3?113+i*2:233-(i-3)*2)} ${f(112+(i%3)*12)}q2 4 0 8" stroke="#fff" stroke-width=".9" opacity=".55" fill="none"/>`;

// ---------- üst kemik ----------
const E1={cx:175,cy:96,rx:49,ry:34};
const ust=[[149,-8],[149,44],[140,64],[130,82],...yay(175,96,49,34,180,0),[220,82],[210,64],[201,44],[201,-8]];
b+=`<path d="M${L(ust)}Z" fill="url(#${P}km)"/><path d="M${L(ust)}Z" fill="url(#${P}sp)" opacity=".9"/>`;
// gövde kabuğu (sıkı kemik) + ilik boşluğu
const ilU=[[160,-8],[160,40],[166,54],[175,58],[184,54],[190,40],[190,-8]];
b+=`<path d="M149 -8L149 44L140 64L160 54L160 -8ZM201 -8L201 44L210 64L190 54L190 -8Z" fill="url(#${P}kb)"/>`;
for(const x of [151.5,154,156.5,193.5,196,198.5])b+=`<path d="M${x} -8L${x} 46" stroke="#c9b48c" stroke-width=".35"/>`;
b+=`<path d="${egri(ilU,false)}" fill="url(#${P}il)" filter="url(#${P}b)" stroke="#8c6a45" stroke-width=".6"/>`;
for(let i=0;i<26;i++)b+=`<circle cx="${f(162+R()*26)}" cy="${f(R()*50)}" r="${f(.8+R()*1.8)}" fill="#f2d78f" opacity=".85"/>`;
// periost (kemik zarı)
b+=`<path d="M147.6 -8L147.6 44L138.6 64L128.6 82" stroke="#d99c92" stroke-width="1" fill="none"/><path d="M202.4 -8L202.4 44L211.4 64L221.4 82" stroke="#d99c92" stroke-width="1" fill="none"/>`;
b+=`<path d="M${L(ust)}" fill="none" stroke="#8a714d" stroke-width=".7"/>`;
// üst kıkırdak
const kU=[...yay(175,96,53.6,38.6,152,28),...yay(175,96,49,34,26,154)];
b+=`<path d="M${L(kU)}Z" fill="url(#${P}kk)" stroke="#9fb7c2" stroke-width=".5"/>`;
b+=`<path d="M${L(yay(175,96,50.4,35.4,150,30))}" stroke="#b4c8d1" stroke-width=".5" fill="none"/>`; // dalga çizgisi (tidemark)
b+=`<path d="M${L(yay(175,96,52.4,37.4,120,70))}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".85"/>`;

// ---------- alt kemik ----------
const alt=[[118,226],[120,212]];
const altK=[[149,272],[149,210],[139,198],[129,186],[122,170],[118,150],[121,132],[126,122],...yay(175,96,60,45,145,35),[224,122],[229,132],[232,150],[228,170],[221,186],[211,198],[201,210],[201,272]];
b+=`<path d="M${L(altK)}Z" fill="url(#${P}km)"/><path d="M${L(altK)}Z" fill="url(#${P}sp)" opacity=".9"/>`;
// büyüme kıkırdağı (fizis): dalgalı mavimsi şerit, sütunlu
let fz=[];for(let i=0;i<=16;i++){const x=127+i*6;fz.push([x,179+Math.sin(i*1.3)*1.6+(Math.abs(x-175)/50)**2*-3])}
b+=`<path d="M${L(fz)}L${L(fz.slice().reverse().map(q=>[q[0],q[1]+5]))}Z" fill="#cfe0e7" stroke="#9fb6c1" stroke-width=".5"/>`;
for(let i=0;i<33;i++){const x=128+i*2.9;b+=`<path d="M${f(x)} ${f(fz[Math.min(16,Math.round((x-127)/6))][1]+.8)}l0 3.4" stroke="#a9c1cc" stroke-width=".4"/>`}
// alt gövde kabuğu + ilik
b+=`<path d="M149 272L149 210L139 198L160 206L160 272ZM201 272L201 210L211 198L190 206L190 272Z" fill="url(#${P}kb)"/>`;
for(const x of [151.5,154,156.5,193.5,196,198.5])b+=`<path d="M${x} 212L${x} 272" stroke="#c9b48c" stroke-width=".35"/>`;
const ilA=[[160,272],[160,220],[166,209],[175,205],[184,209],[190,220],[190,272]];
b+=`<path d="${egri(ilA,false)}" fill="url(#${P}il)" filter="url(#${P}b)" stroke="#8c6a45" stroke-width=".6"/>`;
for(let i=0;i<22;i++)b+=`<circle cx="${f(162+R()*26)}" cy="${f(214+R()*48)}" r="${f(.8+R()*1.8)}" fill="#f2d78f" opacity=".85"/>`;
b+=`<path d="M${L(altK)}" fill="none" stroke="#8a714d" stroke-width=".7"/>`;
// alt kıkırdak
const kA=[...yay(175,96,60,45,143,37),...yay(175,96,56.2,41.2,40,140)];
b+=`<path d="M${L(kA)}Z" fill="url(#${P}kk)" stroke="#9fb7c2" stroke-width=".5"/>`;
b+=`<path d="M${L(yay(175,96,58.6,43.6,140,40))}" stroke="#b4c8d1" stroke-width=".5" fill="none"/>`;
// eklem boşluğu (iki kıkırdak arası sıvı çizgisi)
b+=`<path d="M${L(yay(175,96,54.9,39.9,146,34))}" stroke="#efd47e" stroke-width="1.6" fill="none"/>`;
// kan damarları (kapsül çevresi, kemiğe giren)
b+=damar([[96,150],[104,170],[122,186],[140,196]],'#b3343b',1.1)+damar([[94,154],[102,174],[120,190],[138,199]],'#4d5488',1.1);
b+=damar([[262,60],[246,76],[226,86]],'#b3343b',1)+damar([[264,64],[248,80],[228,90]],'#4d5488',1);

// ---------- yan bağ (sağ) ----------
const bag=[[214,72],[234,86],[248,110],[252,134],[248,158],[236,178],[220,192]];
b+=`<path d="${egri(bag,false)}" stroke="#a7b0ae" stroke-width="10.2" fill="none" stroke-linecap="round"/><path d="${egri(bag,false)}" stroke="url(#${P}kz)" stroke-width="9" fill="none" stroke-linecap="round"/>`;
for(const o of [-3,-1.5,0,1.5,3])b+=`<path d="${egri(bag.map(q=>[q[0]+o*(q[1]<130?.8:.8),q[1]-o*.2]),false)}" stroke="#b7c0bd" stroke-width=".35" fill="none"/>`;
b+=`<path d="${egri([[236,88],[249,112],[252,134]],false)}" stroke="#fff" stroke-width="1.2" opacity=".8" fill="none"/>`;

// ---------- kiriş (sol): kastan inip eklemi aşar, alt kemiğe yapışır ----------
const kir=[[107,60],[105,96],[95,122],[94,150],[104,174],[124,194],[146,204]];
b+=`<path d="${egri(kir,false)}" stroke="#a7b0ae" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="${egri(kir,false)}" stroke="url(#${P}kz)" stroke-width="6.4" fill="none" stroke-linecap="round"/>`;
for(const o of [-2,-.7,.7,2])b+=`<path d="${egri(kir.map(q=>[q[0]+o,q[1]]),false)}" stroke="#b7c0bd" stroke-width=".35" fill="none"/>`;
b+=`<path d="${egri([[104,98],[95,122],[93,148]],false)}" stroke="#fff" stroke-width="1.1" opacity=".8" fill="none"/>`;
// kas lif uçları kirişe karışır
b+=`<path d="M100 92Q104 98 106 104M114 92Q110 98 108 104" stroke="#8a2430" stroke-width="1.4" fill="none"/>`;

b+=`<text class="yz" x="290" y="254">kesit</text>`;
// numaralar
b+=et(7,20,30,94,40)+et(8,20,96,96,116)+et(4,20,150,106,150)+et(5,20,196,118,162)+et(10,52,240,140,181)
 +et(9,320,24,175,30)+et(1,320,64,198,104)+et(6,320,124,252,128)+et(3,320,170,232,146)+et(2,262,240,206,134);
return `<svg viewBox="0 0 340 262" role="img" aria-label="Eklem kesiti: iki kemik ucu, eklem kıkırdağı, eklem sıvısı, kapsül ve iç zarı, yan bağ, kas ve kirişi, kemik iliği ve buzağıdaki büyüme kıkırdağı"><defs>${d}</defs>${b}</svg>`};
