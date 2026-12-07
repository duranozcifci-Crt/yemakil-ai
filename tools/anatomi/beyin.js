const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
module.exports=function(){tohum(67);const P='beyin-';let d='',b='';
d+=grad(P+'kem','l',[[0,'#f7f0e2'],[1,'#dccbab']]);
d+=grad(P+'kab','r',[[0,'#f2d6cf'],[.6,'#dfb3ab'],[1,'#c08e88']],{cx:.42,cy:.35,r:.8});
d+=grad(P+'ak','l',[[0,'#fbf6ea'],[1,'#ebdfc6']]);
d+=grad(P+'sap','l',[[0,'#efd7c8'],[1,'#d4ac9c']]);
d+=grad(P+'bey','r',[[0,'#e6bfb7'],[1,'#b9857f']],{cx:.45,cy:.4,r:.8});
d+=grad(P+'bos','r',[[0,'#7a4a48'],[1,'#4a2626']],{cx:.5,cy:.5,r:.7});
d+=grad(P+'kil','l',[[0,'#6a4a36'],[1,'#3a281c']]);
d+=grad(P+'h','r',[[0,'#fff',.55],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'k',1.3,2,.17,8);d+=benek(P+'b',.6,2,.09,3);
const E=(cx,cy,rx,ry,t)=>[cx+rx*Math.cos(t*Math.PI/180),cy+ry*Math.sin(t*Math.PI/180)];
const arc=(cx,cy,rx,ry,a,z,n)=>{const r=[];for(let i=0;i<=n;i++)r.push(E(cx,cy,rx,ry,a+(z-a)*i/n));return r};
b+=`<ellipse cx="190" cy="270" rx="130" ry="4" fill="#000" opacity=".11"/>`;
// kafatası dış kabuğu
const dis=egri([...arc(190,152,128,100,166,352,14),[316,168],[306,186],[296,230],[250,242],[196,248],[140,246],[92,238],[62,222]]);
b+=`<path d="${dis}" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#b39d75" stroke-width="1"/>`;
// süngerimsi kemik dokusu (kesitte)
let sg='';for(let i=0;i<120;i++){const t=166+R()*186,k=.86+R()*.1;const [x,y]=E(190,152,128*k,100*k,t);sg+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+R()*1.5)}" fill="#d6c19a" opacity=".7"/>`}
for(let i=0;i<40;i++)sg+=`<circle cx="${f(80+R()*210)}" cy="${f(226+R()*14)}" r="${f(.8+R()*1.4)}" fill="#d6c19a" opacity=".7"/>`;
b+=sg;
// alın boşlukları (hava odacıkları, ince mukoza ile)
for(let i=0;i<5;i++){const a=192+i*30,z=a+26;const p=[...arc(190,152,118,90,a,z,6),...arc(190,152,108,70,z,a,6)];b+=`<path d="${egri(p)}" fill="url(#${P}bos)" stroke="#e7a7a2" stroke-width="1.3"/><path d="${egri(arc(190,152,114,84,a+3,z-3,5),false)}" fill="none" stroke="#fff" stroke-width=".8" opacity=".18"/>`}
// kafa boşluğu: sert zar + beyin sıvısı
const bos=egri([...arc(190,152,104,66,180,360,12),[292,178],[284,198],[262,210],[220,214],[170,214],[126,208],[98,196],[88,176]]);
b+=`<path d="${bos}" fill="#d4e6ef" stroke="#c9c4be" stroke-width="2.6"/><path d="${bos}" fill="none" stroke="#f4f1ec" stroke-width=".8"/>`;
// hipofiz yuvası (kemik çukur)
b+=`<path d="M182 220Q184 236 198 236Q212 236 214 220Z" fill="#d4e6ef" stroke="#c9c4be" stroke-width="1.5"/>`;
// beyin sapı → omurilik
const sap=egri([[176,172],[210,168],[248,172],[272,186],[296,198],[338,200],[338,213],[296,212],[266,206],[240,206],[214,208],[192,202],[178,190]]);
b+=`<path d="${sap}" fill="url(#${P}sap)" filter="url(#${P}b)" stroke="#a7766f" stroke-width="1"/>`;
b+=`<path d="M206 196Q222 214 244 202" fill="none" stroke="#c49a8a" stroke-width="1"/>`;
for(let i=0;i<5;i++)b+=`<path d="M${200+i*8} ${180+i}q4 8 2 ${16-i}" fill="none" stroke="#e8cfc0" stroke-width=".8"/>`;
// büyük beyin (iç yüz, kıvrımlı)
const bb=egri([[94,176],[96,146],[110,120],[140,100],[186,92],[232,96],[264,112],[276,134],[270,152],[252,166],[226,176],[196,184],[160,192],[128,198],[104,194]]);
b+=`<path d="${bb}" fill="url(#${P}kab)" filter="url(#${P}b)" stroke="#a7766f" stroke-width="1"/>`;
let gy='';
// kıvrımlar: dalgalı, kesik kesik oluklar
for(let i=0;i<7;i++){const sc=.98-i*.12;let p=[];const n=26;for(let j=0;j<=n;j++){const t=186+168*j/n;const w=1+Math.sin(j*1.7+i*2.1)*.06+(R()-.5)*.05;p.push(E(188,150,86*sc*w,52*sc*w,t))}
 let k=0;while(k<n){const L=3+Math.floor(R()*5);const seg=p.slice(k,Math.min(k+L+1,n+1));if(seg.length>2)gy+=`<path d="${egri(seg,false)}" fill="none" stroke="#9c6560" stroke-width="${f(1.3-i*.08)}" stroke-linecap="round" opacity=".8"/>`;
  const q=p[Math.min(k+L,n)];if(i<5&&R()<.6){const t=Math.atan2(q[1]-150,q[0]-188);gy+=`<path d="M${f(q[0])} ${f(q[1])}q${f(-Math.cos(t)*4+(R()-.5)*4)} ${f(-Math.sin(t)*4)} ${f(-Math.cos(t)*7)} ${f(-Math.sin(t)*7+(R()-.5)*3)}" fill="none" stroke="#9c6560" stroke-width=".9" stroke-linecap="round" opacity=".7"/>`}k+=L+1}}
b+=`<clipPath id="${P}bc"><path d="${bb}"/></clipPath><g clip-path="url(#${P}bc)">${gy}</g>`;
// nasırlı cisim (beyaz kavis), talamus, karıncık
b+=`<path d="M132 146Q150 124 190 120Q230 122 248 140L242 146Q228 130 190 128Q154 130 140 150Z" fill="url(#${P}ak)" stroke="#d7c7a6" stroke-width=".7"/>`;
b+=`<path d="M146 152Q170 134 214 136Q236 140 240 148Q210 144 176 148Z" fill="#cfe2ec" stroke="#b2c7d3" stroke-width=".6"/>`;
b+=`<ellipse cx="196" cy="158" rx="26" ry="11" fill="#d7aaa2" stroke="#a7766f" stroke-width=".8"/>`;
// koku soğanı
b+=`<ellipse cx="96" cy="188" rx="11" ry="7" transform="rotate(-25 96 188)" fill="url(#${P}sap)" stroke="#a7766f" stroke-width=".8"/>`;
// beyincik: yapraklı, içinde beyaz "hayat ağacı"
const bc=egri([[248,146],[266,132],[286,138],[296,158],[292,180],[276,192],[256,188],[244,172]]);
b+=`<path d="${bc}" fill="url(#${P}bey)" filter="url(#${P}b)" stroke="#94615c" stroke-width="1"/>`;
let ag='';const kok=[256,174];for(let i=0;i<7;i++){const a=(-160+i*32)*Math.PI/180;const u=[kok[0]+Math.cos(a)*26,kok[1]+Math.sin(a)*24];ag+=`<path d="M${kok[0]} ${kok[1]}Q${f((kok[0]+u[0])/2+(R()-.5)*4)} ${f((kok[1]+u[1])/2)} ${f(u[0])} ${f(u[1])}" fill="none" stroke="#f7efe0" stroke-width="${f(2.6-i*.1)}" stroke-linecap="round"/>`;for(const s of [-1,1])ag+=`<path d="M${f((kok[0]+u[0]*2)/3)} ${f((kok[1]+u[1]*2)/3)}l${f(Math.cos(a+s*.6)*7)} ${f(Math.sin(a+s*.6)*7)}" stroke="#f7efe0" stroke-width="1" stroke-linecap="round"/>`}
b+=`<clipPath id="${P}cc"><path d="${bc}"/></clipPath><g clip-path="url(#${P}cc)">${ag}</g>`;
for(let i=0;i<8;i++){const t=-150+i*30;const [x,y]=E(270,164,26,28,t);b+=`<path d="M${f(x)} ${f(y)}L${f(270+(x-270)*.82)} ${f(164+(y-164)*.82)}" stroke="#94615c" stroke-width=".8"/>`}
// görme siniri kavşağı ve görme siniri
b+=`<path d="M112 214L168 202" stroke="#f3e7b8" stroke-width="4.5" stroke-linecap="round"/><path d="M112 214L168 202" stroke="#d9c27f" stroke-width="1" opacity=".7"/>`;
b+=`<ellipse cx="170" cy="200" rx="8" ry="4.5" fill="#f6ecc6" stroke="#cdb578" stroke-width=".8"/>`;
// hipofiz
b+=`<path d="M190 206L196 214" stroke="#d7aaa2" stroke-width="2.4"/><ellipse cx="198" cy="225" rx="12" ry="8" fill="#e0a07f" stroke="#a5634a" stroke-width=".9"/><ellipse cx="203" cy="225" rx="5.5" ry="6" fill="#efc9b0" opacity=".85"/>`;
// beyin damarları
b+=damar([[176,212],[200,208],[232,210],[262,214],[300,220]],'#b3343b',1.3);
b+=damar([[140,98],[176,90],[214,90],[250,98]],'#4d5488',1.4);
// boyun omuru (atlas) ve omurga kanalı
b+=`<path d="M298 186L338 188L338 196L298 194Z" fill="url(#${P}kem)" stroke="#b39d75" stroke-width=".7"/><path d="M296 218L338 218L338 236Q316 242 296 236Z" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#b39d75" stroke-width=".7"/>`;
b+=`<path d="M290 197L338 199M290 215L338 216" stroke="#c9c4be" stroke-width="1.4"/>`;
// parlama
b+=`<ellipse cx="160" cy="112" rx="30" ry="6" transform="rotate(-14 160 112)" fill="url(#${P}h)" opacity=".6"/>`;
// küçük resim: yüz siniri
b+=`<rect x="10" y="8" width="122" height="58" rx="8" fill="#f3ece4" stroke="#d9cfc4" stroke-width="1"/>`;
const bas=egri([[22,46],[22,36],[32,30],[60,22],[92,16],[108,18],[114,30],[112,46],[100,58],[72,60],[44,58],[28,54]]);
b+=`<clipPath id="${P}ic"><rect x="11" y="9" width="120" height="56" rx="7"/></clipPath><g clip-path="url(#${P}ic)">`;
b+=`<path d="M106 22Q116 10 128 12Q124 24 112 28Z" fill="url(#${P}kil)"/><path d="M110 22Q118 15 124 15Q121 22 113 25Z" fill="#c99a8f"/>`;
b+=`<path d="${bas}" fill="url(#${P}kil)"/>`;
b+=`<path d="M22 46Q20 40 24 34Q28 32 30 38Q30 46 26 50Z" fill="#5b4c50"/><circle cx="25" cy="38" r="1.3" fill="#1b1416"/>`;
b+=`<ellipse cx="74" cy="28" rx="4" ry="2.8" fill="#1a120d" stroke="#c9a88a" stroke-width=".6"/>`;
const sn='#f2e08a';b+=damar([[104,40],[96,42],[80,44],[56,46],[34,48]],sn,1.3)+damar([[104,40],[108,30],[112,24]],sn,1)+damar([[96,42],[86,36],[78,31]],sn,.9)+damar([[80,44],[60,40],[38,38]],sn,.9)+damar([[80,44],[66,52],[40,54]],sn,.9);
b+=`<circle cx="104" cy="40" r="2" fill="${sn}" stroke="#a88a3a" stroke-width=".5"/></g>`;
b+=`<text class="yz" x="16" y="272">kesit</text>`;
b+=et(10,146,46,88,44)+et(1,162,24,160,112)+et(9,218,24,220,64)+et(8,286,24,276,78)+et(2,326,128,288,150)+et(5,28,170,89,170)+et(6,112,262,170,201)+et(7,160,262,198,229)+et(3,216,262,226,196)+et(4,300,262,316,207);
return `<svg viewBox="0 0 340 278" role="img" aria-label="Kafatası içinde beynin yandan kesiti: büyük beyin, beyincik, beyin sapı, omurilik, beyin zarları ve sıvısı, görme siniri kavşağı, hipofiz bezi, alın boşluğu; küçük resimde yüz sinirinin kulağa ve dudağa gidişi"><defs>${d}</defs>${b}</svg>`};
