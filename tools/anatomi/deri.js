const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
module.exports=function(){tohum(83);const P='deri-';let d='',b='';
d+=grad(P+'ust','l',[[0,'#8a6a58'],[.4,'#c79a84'],[1,'#e7c3ae']]);
d+=grad(P+'alt','l',[[0,'#f4d5c8'],[1,'#e9bfb0']]);
d+=grad(P+'yag','l',[[0,'#f6e3a8'],[1,'#e8cb7c']]);
d+=grad(P+'kas','l',[[0,'#bb5a50'],[1,'#8c3a34']]);
d+=grad(P+'yan','l',[[0,'#000',.08],[1,'#000',.28]],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'tep','l',[[0,'#6b4a36'],[1,'#3d2a1d']],{x1:0,y1:1,x2:1,y2:0});
d+=grad(P+'kil','l',[[0,'#2a1a12'],[.5,'#4a3022'],[1,'#20140d']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'kene','r',[[0,'#a2543c'],[.6,'#6e2f22'],[1,'#3f1a12']],{cx:.4,cy:.35,r:.75});
d+=benek(P+'b',.7,2,.1,5);
// blok: ön yüz (x 40–252), üst yüz (+40,−30), yan yüz
const X0=40,X1=252,Y=[80,88,176,226,240],dx=40,dy=-30;
b+=`<ellipse cx="172" cy="248" rx="134" ry="5" fill="#000" opacity=".1"/>`;
// üst yüz: deri yüzeyi (koyu kıl örtüsü altında)
b+=`<path d="M${X0} ${Y[0]}L${X1} ${Y[0]}L${X1+dx} ${Y[0]+dy}L${X0+dx} ${Y[0]+dy}Z" fill="url(#${P}tep)"/>`;
// yan yüz katmanları
const yan=(y1,y2,fill)=>`<path d="M${X1} ${y1}L${X1+dx} ${y1+dy}L${X1+dx} ${y2+dy}L${X1} ${y2}Z" fill="${fill}"/>`;
b+=yan(Y[0],Y[1],'#a57c66')+yan(Y[1],Y[2],`url(#${P}alt)`)+yan(Y[2],Y[3],`url(#${P}yag)`)+yan(Y[3],Y[4],`url(#${P}kas)`);
let yl='';for(let i=0;i<18;i++){const u=R(),v=R();yl+=`<ellipse cx="${f(X1+u*dx)}" cy="${f(Y[2]+4+v*44+u*dy)}" rx="${f(4+R()*2)}" ry="${f(5+R()*3)}" fill="none" stroke="#d3b064" stroke-width=".6"/>`}
b+=`<clipPath id="${P}sc"><path d="M${X1} ${Y[2]}L${X1+dx} ${Y[2]+dy}L${X1+dx} ${Y[3]+dy}L${X1} ${Y[3]}Z"/></clipPath><g clip-path="url(#${P}sc)">${yl}</g>`+`<path d="M${X1} ${Y[0]}L${X1+dx} ${Y[0]+dy}L${X1+dx} ${Y[4]+dy}L${X1} ${Y[4]}Z" fill="url(#${P}yan)"/>`;
// ön yüz katmanları
const on=(y1,y2,fill,flt)=>`<rect x="${X0}" y="${y1}" width="${X1-X0}" height="${y2-y1}" fill="${fill}"${flt?` filter="url(#${P}b)"`:''}/>`;
b+=on(Y[1],Y[2],`url(#${P}alt)`,1)+on(Y[2],Y[3],`url(#${P}yag)`)+on(Y[3],Y[4],`url(#${P}kas)`,1);
// alt deri: kollajen lifleri (dalgalı)
for(let i=0;i<22;i++){const y=94+i*3.8;let p=`M${X0} ${f(y)}`;for(let x=X0;x<X1;x+=14)p+=`q7 ${f(-2+R()*4)} 14 0`;b+=`<path d="${p}" fill="none" stroke="#d9a493" stroke-width=".6" opacity=".55"/>`}
// deri altı: yağ lobları ve bölmeler
let yg='';for(let r=0;r<3;r++)for(let c=0;c<14;c++){const x=X0+8+c*15.5+(r%2)*7,y=Y[2]+9+r*15.5;yg+=`<path d="${egri([[x-7,y],[x-3,y-7],[x+5,y-6],[x+8,y+1],[x+4,y+7],[x-4,y+7]])}" fill="#f8e7b4" stroke="#d6b25f" stroke-width=".7"/><ellipse cx="${f(x-2)}" cy="${f(y-2)}" rx="2.5" ry="1.5" fill="#fff" opacity=".45"/>`}
b+=`<clipPath id="${P}yc"><rect x="${X0}" y="${Y[2]}" width="${X1-X0}" height="${Y[3]-Y[2]}"/></clipPath><g clip-path="url(#${P}yc)">${yg}</g>`;
// kas lifleri
for(let i=0;i<4;i++)b+=`<path d="M${X0} ${229+i*3}L${X1} ${229+i*3}" stroke="#7a2d29" stroke-width=".5" opacity=".6"/>`;
// üst deri: katmanlı; dipte pigmentli hücre şeridi
b+=on(Y[0],Y[1],`url(#${P}ust)`);
b+=`<path d="M${X0} ${Y[1]}`+Array.from({length:21},(_,i)=>`q5 ${i%2?3:-3} 10.6 0`).join('')+`" fill="none" stroke="#6f4b3a" stroke-width="1.4"/>`;
b+=`<path d="M${X0} ${Y[0]+1.2}H${X1}" stroke="#5e4537" stroke-width="1.2"/>`;
// damarlar: derin ağ ve yüzeye yakın ağ
const dalga=(y,renk,w,s)=>{let p=[];for(let x=X0;x<=X1;x+=18)p.push([x,y+Math.sin(x*.07+s)*3]);return damar(p,renk,w)};
b+=dalga(172,'#b3343b',1.8,0)+dalga(178,'#4d5488',2,1.5)+dalga(95,'#c4434a',1,2)+dalga(99,'#5a6196',1,3.4);
for(const x of [70,128,190,236]){b+=damar([[x,172],[x-3,140],[x+2,110],[x-1,96]],'#b3343b',.9)+damar([[x+6,178],[x+8,140],[x+4,112],[x+7,99]],'#4d5488',.9)}
// deri altında kesik büyük damarlar
b+=`<circle cx="118" cy="214" r="5" fill="#b3343b" stroke="#7d1e24" stroke-width="1.4"/><circle cx="118" cy="214" r="2" fill="#5b1015"/><ellipse cx="134" cy="215" rx="6.5" ry="4.5" fill="#4d5488" stroke="#343a66" stroke-width="1"/>`;
// sinir: deri altında gövde, yukarı dallar, derinde soğan biçimli basınç cisimciği
b+=damar([[X0,200],[100,198],[160,202],[220,196],[X1,198]],'#f2e08a',2.4);
b+=damar([[170,201],[178,180],[172,140],[178,100],[176,91]],'#f2e08a',1)+damar([[176,91],[170,89]],'#f2e08a',.7)+damar([[176,91],[182,89]],'#f2e08a',.7);
b+=damar([[226,197],[234,186],[240,174]],'#f2e08a',1.2);
b+=`<ellipse cx="241" cy="164" rx="6" ry="9" fill="#f6ecd0" stroke="#cdb578" stroke-width=".8"/><ellipse cx="241" cy="164" rx="4" ry="6.2" fill="none" stroke="#d9c690" stroke-width=".6"/><ellipse cx="241" cy="164" rx="2" ry="3.4" fill="none" stroke="#d9c690" stroke-width=".6"/>`;
// kıl kökleri (3 adet, eğik)
const kok=x=>{let s='';const top=[x,Y[1]],bul=[x-16,166];
 s+=`<path d="M${top[0]-4} ${Y[1]}L${bul[0]-6} ${bul[1]-4}Q${bul[0]} ${bul[1]+9} ${bul[0]+7} ${bul[1]-2}L${top[0]+4} ${Y[1]}Z" fill="#e2b7a0" stroke="#a9765f" stroke-width=".7"/>`;
 // ter bezi: kıvrık boru + kanal
 const tx=x+10,ty=162;let k=`M${tx} ${ty}`;for(let i=0;i<6;i++)k+=`a4 3 0 1 ${i%2} ${i%2?-5:5} ${2}`;
 s+=`<path d="M${tx} ${ty}Q${tx+6} 130 ${x+3} 100" fill="none" stroke="#9fb2cf" stroke-width="1.6"/><path d="${k}" fill="none" stroke="#9fb2cf" stroke-width="2.4"/><path d="${k}" fill="none" stroke="#5f6f96" stroke-width=".6"/>`;
 // kıl soğanı + kıl
 s+=`<ellipse cx="${bul[0]}" cy="${bul[1]}" rx="6.5" ry="5" fill="#5a3a28"/><path d="M${bul[0]-2} ${bul[1]+4}q2 -5 4 0" fill="#e9a49c"/>`;
 s+=`<path d="M${bul[0]} ${bul[1]-3}L${top[0]} ${Y[0]}Q${top[0]+8} ${Y[0]-26} ${top[0]+22} ${Y[0]-54}" fill="none" stroke="url(#${P}kil)" stroke-width="2.6" stroke-linecap="round"/>`;
 // yağ bezi
 const sx=x-1,sy=112;s+=`<path d="${egri([[sx,sy-8],[sx+9,sy-10],[sx+14,sy-2],[sx+12,sy+7],[sx+4,sy+9],[sx-1,sy+3]])}" fill="#f4e2a4" stroke="#c9a24f" stroke-width=".8"/>`;for(let i=0;i<4;i++)s+=`<circle cx="${f(sx+4+R()*7)}" cy="${f(sy-5+R()*10)}" r="1.8" fill="#fbf0c8" stroke="#d4b061" stroke-width=".4"/>`;
 // kıl dikleştiren kas
 s+=`<path d="M${x-8} 132Q${x+10} 118 ${x+24} ${Y[1]+1}" fill="none" stroke="#c4554c" stroke-width="2.8" stroke-linecap="round"/><path d="M${x-8} 132Q${x+10} 118 ${x+24} ${Y[1]+1}" fill="none" stroke="#e48b7f" stroke-width=".8" stroke-dasharray="2 1.5"/>`;
 return s};
b+=kok(96)+kok(150)+kok(212);
// üst yüzdeki kıl örtüsü
for(let i=0;i<110;i++){const u=R(),v=R();const x=X0+u*(X1-X0)+v*dx,y=Y[0]+v*dy;const l=10+R()*10;b+=`<path d="M${f(x)} ${f(y)}q${f(3)} ${f(-l*.4)} ${f(l*.75)} ${f(-l*.55)}" fill="none" stroke="${R()<.5?'#2a1a12':'#5a3a28'}" stroke-width="${f(.7+R()*.6)}" stroke-linecap="round"/>`}
// kene: üst yüzde, ağız parçaları ön yüzde alt deriye saplanmış
b+=`<path d="M70 80L70 112" stroke="#3f1a12" stroke-width="2.4"/><path d="M68 84L68 110M72 84L72 110" stroke="#7a4030" stroke-width=".6"/>`;
b+=`<ellipse cx="70" cy="116" rx="7" ry="4.5" fill="#c0282f" opacity=".8"/><ellipse cx="70" cy="116" rx="3.5" ry="2" fill="#8e141b"/>`;
for(const s of [-1,1])for(let i=0;i<4;i++)b+=`<path d="M${70+s*6} ${f(64+i*3.5)}q${s*7} ${-4+i*2} ${s*11} ${4+i*2}" fill="none" stroke="#3a1a10" stroke-width="1.1" stroke-linecap="round"/>`;
b+=`<ellipse cx="70" cy="64" rx="11" ry="14" fill="url(#${P}kene)" stroke="#2b120c" stroke-width=".8"/><ellipse cx="70" cy="74" rx="6" ry="5" fill="#2f1610"/><path d="M68 79L70 82L72 79" fill="#2f1610"/><ellipse cx="66" cy="58" rx="3" ry="5" fill="#fff" opacity=".25"/>`;
// kenar çizgileri
b+=`<path d="M${X0} ${Y[0]}H${X1}V${Y[4]}H${X0}Z" fill="none" stroke="#6d4f42" stroke-width=".9"/><path d="M${X1} ${Y[0]}L${X1+dx} ${Y[0]+dy}V${Y[4]+dy}L${X1} ${Y[4]}M${X0} ${Y[0]}L${X0+dx} ${Y[0]+dy}H${X1+dx}" fill="none" stroke="#6d4f42" stroke-width=".9"/>`;
b+=`<text class="yz" x="266" y="268">büyütülmüş</text>`;
b+=et(10,30,30,62,60)+et(4,140,18,164,40)+et(1,20,84,46,84)+et(2,20,136,46,136)+et(3,20,204,46,204)+et(7,322,92,230,98)+et(5,322,128,220,110)+et(9,110,258,241,170)+et(6,168,258,166,166)+et(8,236,258,190,174);
return `<svg viewBox="0 0 340 272" role="img" aria-label="Deri kesiti blok çizimi: üst deri, alt deri, deri altı yağ dokusu, kıl ve kökü, yağ bezi, ter bezi, kıl dikleştiren kas, kan damarları, sinir ucu ve kene ısırığının ulaştığı derinlik"><defs>${d}</defs>${b}</svg>`};
