const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Sığırın solunum yolu — sağdan görünüş; burun boşluğu pencerede, akciğer lopçukları belirgin
module.exports=function(){tohum(53);const P='solunum-';let d='',b='';
d+=grad(P+'deri','r',[[0,'#d8b48e'],[.6,'#b48760'],[1,'#7c5638']],{cx:.4,cy:.3,r:.85});
d+=grad(P+'muk','r',[[0,'#f3b1ad'],[.6,'#de8582'],[1,'#b6575a']],{cx:.45,cy:.4,r:.8});
d+=grad(P+'ak','r',[[0,'#f9c9c9'],[.5,'#ec9fa3'],[1,'#c66f79']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'dy','l',[[0,'#7e2a2a'],[.45,'#c4524c'],[1,'#8a3030']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'kik','l',[[0,'#f2f6f9'],[1,'#c6d3de']]);
d+=grad(P+'kalp','r',[[0,'#d8716a'],[.6,'#a8403d'],[1,'#6a1d20']],{cx:.4,cy:.3,r:.8});
d+=grad(P+'alv','r',[[0,'#ffe0de'],[.6,'#f1a7aa'],[1,'#c96d76']],{cx:.35,cy:.3,r:.75});
d+=grad(P+'h','r',[[0,'#fff',.55],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.5,2,.12,4);
b+=`<ellipse cx="226" cy="246" rx="92" ry="6" fill="#000" opacity=".12"/>`;
// ---- baş (dış görünüş) ve burun boşluğu penceresi
const bas=egri([[12,66],[16,50],[32,42],[62,32],[92,20],[114,16],[130,26],[136,46],[132,72],[124,92],[108,104],[84,104],[56,98],[30,92],[15,82]]);
b+=`<path d="M118 22Q124 2 136 6Q134 18 126 28Z" fill="#b48760" stroke="#6f4c31" stroke-width=".8"/><path d="M122 20Q126 8 132 9" fill="none" stroke="#e7c9a6" stroke-width="1.5"/>`;
b+=`<path d="${bas}" fill="url(#${P}deri)" filter="url(#${P}b)"/><path d="${bas}" fill="none" stroke="#6f4c31" stroke-width="1.1"/>`;
// burun aynası, ağız, göz
b+=`<path d="M12 66Q10 76 15 82Q22 80 24 72Q22 64 12 66Z" fill="#5d4a45"/><ellipse cx="16" cy="70" rx="2.6" ry="4" fill="#1e1512"/>`;
b+=`<path d="M16 84Q40 92 70 92" fill="none" stroke="#5a3b26" stroke-width="1.2"/>`;
b+=`<ellipse cx="104" cy="32" rx="5" ry="3.6" fill="#2a1a12"/><circle cx="102.6" cy="31" r="1.1" fill="#fff" opacity=".8"/>`;
// pencere: burun boşluğu (kıvrımlı kemikçikler = konkalar)
const nb=egri([[22,62],[36,52],[64,44],[92,38],[108,40],[114,54],[108,68],[84,74],[52,76],[28,74]]);
let ic=`<rect x="10" y="30" width="110" height="52" fill="url(#${P}muk)"/>`;
const konka=(pts,w,c1,c2)=>`<path d="${egri(pts,false)}" fill="none" stroke="${c1}" stroke-width="${w}" stroke-linecap="round"/><path d="${egri(pts,false)}" fill="none" stroke="${c2}" stroke-width="${w*.35}" stroke-linecap="round" opacity=".8" transform="translate(0 -${w*.18})"/>`;
ic+=konka([[30,58],[56,50],[84,45],[100,46]],6,'#b8505a','#f6b9b6');
ic+=konka([[30,68],[54,64],[80,62],[98,60]],8,'#b24b55','#f4b0ae');
for(let i=0;i<4;i++)ic+=`<path d="M${100+i*3} ${46+i*4}q6 -2 9 3" fill="none" stroke="#a7454f" stroke-width="2.2" stroke-linecap="round"/>`;
for(let i=0;i<9;i++)ic+=damar([[24+i*10,72],[28+i*10,64+R()*4]],'#b3343b',.5);
b+=`<clipPath id="${P}cb"><path d="${nb}"/></clipPath><path d="${nb}" fill="#efe6d3" stroke="#d9ccb2" stroke-width="5"/><g clip-path="url(#${P}cb)">${ic}<path d="${nb}" fill="url(#${P}h)" opacity=".3"/></g><path d="${nb}" fill="none" stroke="#7a4f45" stroke-width=".8"/>`;
// yutak (boğaz) yolu ve gırtlak
b+=`<path d="M110 58Q122 70 118 92" fill="none" stroke="#d98682" stroke-width="7" stroke-linecap="round"/><path d="M110 58Q122 70 118 92" fill="none" stroke="#7d3434" stroke-width="2" stroke-linecap="round"/>`;
// soluk borusu: kıkırdak halkalar
const tx0=118,ty0=102,tx1=192,ty1=134,L=Math.hypot(tx1-tx0,ty1-ty0),ux=(tx1-tx0)/L,uy=(ty1-ty0)/L;
b+=`<path d="M${tx0} ${ty0}L${tx1} ${ty1}" stroke="#e6b9b4" stroke-width="11" stroke-linecap="round"/>`;
for(let s=6;s<L-2;s+=5.2){const x=tx0+ux*s,y=ty0+uy*s;b+=`<path d="M${f(x+uy*5.4)} ${f(y-ux*5.4)}L${f(x-uy*5.4)} ${f(y+ux*5.4)}" stroke="url(#${P}kik)" stroke-width="3" stroke-linecap="round"/>`}
b+=`<path d="M${tx0} ${ty0-4}L${tx1} ${ty1-4}" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
// gırtlak kıkırdakları
b+=`<path d="${egri([[104,88],[118,84],[128,92],[126,106],[114,112],[102,106]])}" fill="url(#${P}kik)" stroke="#8fa1b1" stroke-width="1"/>`;
b+=`<path d="M106 90Q100 78 106 72Q112 80 112 88Z" fill="#e9eef3" stroke="#8fa1b1" stroke-width=".8"/>`;
b+=`<path d="M108 96Q116 92 124 98M110 104Q117 101 123 105" fill="none" stroke="#a6b5c3" stroke-width="1"/>`;
// ---- kalp (akciğerin alt çentiğinde, arkada)
b+=`<path d="${egri([[180,198],[204,192],[226,204],[222,226],[206,240],[190,232],[178,214]])}" fill="url(#${P}kalp)" stroke="#5e1b1d" stroke-width=".8"/>`;
b+=damar([[204,196],[200,214],[204,234]],'#f1dc9f',3)+damar([[204,196],[200,214],[204,234]],'#b3343b',1);
// ---- göğüs zarı (plevra): akciğeri saran parlak ince zar + göğüs duvarı iç yüzü
const ak=egri([[148,128],[156,108],[176,94],[212,86],[256,82],[288,82],[300,88],[296,108],[280,138],[262,170],[244,198],[226,214],[210,208],[196,200],[182,206],[166,200],[154,184],[148,158]]);
const pl=egri([[146,104],[160,90],[180,80],[220,74],[262,72],[296,72],[308,84],[304,112],[288,144],[270,176],[252,206],[234,226]],false);
b+=`<path d="${pl}" fill="none" stroke="#c9d6e0" stroke-width="5" stroke-linecap="round" opacity=".9"/><path d="${pl}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`;
// ---- diyafram: kaslı kenar, ortada beyaz kiriş (tendon) bölüm
const dy=[[312,64],[316,96],[302,134],[282,172],[262,206],[240,238]];
b+=`<path d="${egri(dy,false)}" fill="none" stroke="url(#${P}dy)" stroke-width="12" stroke-linecap="round"/>`;
b+=`<path d="${egri([[310,118],[300,140],[290,160]],false)}" fill="none" stroke="#efe9e0" stroke-width="8" stroke-linecap="round"/><path d="${egri([[310,118],[300,140],[290,160]],false)}" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
for(let i=0;i<12;i++){const t=i/11,p=dy;const k=Math.min(4,Math.floor(t*5)),q=t*5-k,x=p[k][0]+(p[k+1][0]-p[k][0])*q,y=p[k][1]+(p[k+1][1]-p[k][1])*q;if(y>110&&y<168)continue;b+=`<path d="M${f(x-4)} ${f(y-2)}l8 3" stroke="#7a2626" stroke-width=".6" opacity=".6"/>`}
// ---- akciğer: pembe, lopçuklar ağ gibi belirgin
b+=`<path d="${ak}" fill="url(#${P}ak)"/>`;
let lb='';const cs=11;const nx=Math.ceil(170/cs)+1,ny=Math.ceil(150/cs)+1,G=[];
for(let j=0;j<ny;j++){G[j]=[];for(let i=0;i<nx;i++)G[j][i]=[140+i*cs+(j%2)*cs/2+(R()-.5)*3.2,78+j*cs+(R()-.5)*3.2]}
const ton=['#f1aeb2','#e99aa1','#f6bfc0','#e38f98','#efa6ab'];
for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=G[j][i],c=G[j][i+1],e=G[j+1][i+1],g=G[j+1][i];lb+=`<path d="M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}L${f(e[0])} ${f(e[1])}L${f(g[0])} ${f(g[1])}Z" fill="${ton[Math.floor(R()*5)]}" opacity=".55" stroke="#fbe6e4" stroke-width=".7"/>`}
b+=`<clipPath id="${P}ca"><path d="${ak}"/></clipPath><g clip-path="url(#${P}ca)">${lb}<path d="${ak}" fill="url(#${P}h)" opacity=".35"/><ellipse cx="290" cy="170" rx="50" ry="60" fill="#8a3a48" opacity=".12"/></g>`;
// lop yarıkları
const yarik=pts=>`<path d="${egri(pts,false)}" fill="none" stroke="#9a4a56" stroke-width="1.8" stroke-linecap="round"/><path d="${egri(pts.map(p=>[p[0]+1.6,p[1]]),false)}" fill="none" stroke="#fff" stroke-width=".8" opacity=".6"/>`;
b+=yarik([[166,200],[166,174],[174,146]])+yarik([[192,203],[198,178],[206,154],[216,132]])+yarik([[222,212],[234,184],[248,154],[264,126]]);
b+=`<path d="${ak}" fill="none" stroke="#a5525e" stroke-width="1.2"/>`;
// ---- bronş ağacı (saydam, akciğerin içinden): soluk borusu bronşu sağ ön lopa ayrı çıkar
let br='';function dal(x,y,a,l,w,n){const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;br+=`<path d="M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}" stroke="#eef3f7" stroke-width="${f(w)}" stroke-linecap="round"/><path d="M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}" stroke="#93a6b6" stroke-width="${f(w*.25)}" stroke-linecap="round" opacity=".6"/>`;
 if(n>0){dal(x2,y2,a-.42-R()*.2,l*.72,w*.7,n-1);dal(x2,y2,a+.38+R()*.2,l*.68,w*.7,n-1)}}
dal(192,134,.12,32,5.2,4);   // ana bronş → arka lop
dal(210,137,1.05,20,3.4,3);  // orta lop dalı
dal(168,124,2.0,18,3.6,3);  // soluk borusu bronşu → ön lop
b+=`<g opacity=".85" clip-path="url(#${P}ca)">${br}</g>`;
// küçük büyütme kutusu
b+=`<rect x="174" y="172" width="9" height="9" fill="none" stroke="#fff" stroke-width="1.2"/><rect x="174" y="172" width="9" height="9" fill="none" stroke="#2b2622" stroke-width=".5"/>`;
b+=`<path d="M174 181L92 214M174 172L74 159" fill="none" stroke="#7a6a60" stroke-width=".7" stroke-dasharray="2 2"/>`;
// ---- büyütülmüş hava kesecikleri
const cx=60,cy=198,r=40;let al=`<rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="#fbeeee"/>`;
al+=`<path d="M108 154Q92 170 80 184" fill="none" stroke="#eef3f7" stroke-width="7" stroke-linecap="round"/><path d="M108 154Q92 170 80 184" fill="none" stroke="#93a6b6" stroke-width="1.2"/>`;
const kes=[];for(let i=0;i<30;i++){const a=R()*Math.PI*2,q=Math.sqrt(R())*34;kes.push([cx-4+Math.cos(a)*q,cy+4+Math.sin(a)*q,5.4+R()*2.6])}
kes.sort((p,q)=>p[1]-q[1]);
for(const [x,y,s] of kes){al+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="url(#${P}alv)" stroke="#b8606a" stroke-width=".6"/>`;
 al+=`<path d="M${f(x-s)} ${f(y+1)}q${f(s*.6)} ${f(-s*.9)} ${f(s*1.4)} ${f(-s*.6)}" fill="none" stroke="#c8303a" stroke-width=".55" opacity=".8"/><path d="M${f(x-s*.4)} ${f(y+s*.8)}q${f(s*.8)} ${f(-s*.2)} ${f(s*1.2)} ${f(-s*1.1)}" fill="none" stroke="#5a62a0" stroke-width=".55" opacity=".8"/>`}
b+=`<clipPath id="${P}cz"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r+2.2}" fill="#fff" stroke="#b9aaa0" stroke-width="1"/><g clip-path="url(#${P}cz)">${al}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#8c7a70" stroke-width=".8"/>`;
b+=`<text class="yz" x="30" y="254">büyütülmüş</text>`;
// parlamalar
b+=`<ellipse cx="214" cy="98" rx="34" ry="6" transform="rotate(-4 214 98)" fill="#fff" opacity=".35"/><ellipse cx="60" cy="40" rx="18" ry="4" transform="rotate(-18 60 40)" fill="#fff" opacity=".25"/>`;
b+=et(1,26,24,50,58)+et(2,86,128,108,104)+et(3,150,66,136,110)+et(4,244,48,236,138)+et(5,240,246,234,180)+et(6,124,236,82,216)+et(7,284,40,298,73)+et(8,312,214,272,192);
return `<svg viewBox="0 0 340 262" role="img" aria-label="Sığırın solunum yolu yandan: burun boşluğu, gırtlak, soluk borusu, bronşlar, akciğer lopları, büyütülmüş hava kesecikleri, göğüs zarı ve diyafram"><defs>${d}</defs>${b}</svg>`};
