const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
module.exports=function(){tohum(53);const P='goz-';let d='',b='';
d+=grad(P+'skl','r',[[0,'#ffffff'],[.7,'#eef2f4'],[1,'#c9d3da']],{cx:.42,cy:.38,r:.7});
d+=grad(P+'cam','r',[[0,'#f4f8fa',.35],[.8,'#dfe8ee',.25],[1,'#b9c8d2',.5]],{cx:.45,cy:.45,r:.6});
d+=grad(P+'kor','l',[[0,'#d8ecf5',.9],[1,'#a9cde0',.6]],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'mer','r',[[0,'#fffaf0'],[.6,'#f4e6c4'],[1,'#d6bd86']],{cx:.4,cy:.35,r:.7});
d+=grad(P+'iri','l',[[0,'#3a2416'],[1,'#6b4426']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'tap','l',[[0,'#2f8c8a'],[.5,'#58b39a'],[1,'#2c6f86']]);
d+=grad(P+'kas','l',[[0,'#c9675c'],[1,'#94403a']]);
d+=grad(P+'kap','l',[[0,'#c56a5f'],[1,'#9b463f']]);
d+=grad(P+'kil','l',[[0,'#4a3224'],[1,'#22160f']]);
d+=grad(P+'kem','l',[[0,'#f6efe0'],[1,'#dccdb0']]);
d+=grad(P+'bez','r',[[0,'#f2c9b8'],[1,'#cf8f80']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'sin','l',[[0,'#fbf5dc'],[.5,'#f3e7b8'],[1,'#e0cd8e']]);
d+=grad(P+'h','r',[[0,'#fff',.85],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.5,2,.1,4);d+=benek(P+'k',1.4,2,.16,6);
const cx=200,cy=126;
b+=`<ellipse cx="190" cy="246" rx="120" ry="4" fill="#000" opacity=".1"/>`;
// göz çukuru kemiği (üst ve alt kenar)
b+=`<path d="M168 22Q240 2 334 14L334 30Q250 20 186 38Z" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#bfae8c" stroke-width=".7"/>`;
b+=`<path d="M176 230Q250 246 334 236L334 222Q252 232 192 214Z" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#bfae8c" stroke-width=".7"/>`;
// göz arkası yağ dokusu
let yg='';for(let i=0;i<34;i++){const x=232+R()*92,y=40+R()*176;yg+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(6+R()*6)}" fill="#f1dc9f" stroke="#dcc07a" stroke-width=".6"/>`}
b+=`<clipPath id="${P}yc"><path d="M220 40Q290 30 334 32L334 220Q290 222 220 212Z"/></clipPath><g clip-path="url(#${P}yc)"><rect x="220" y="30" width="114" height="196" fill="#f3e2ac"/>${yg}</g>`;
// göz kasları (küreden sinire koni)
const kas=(p)=>`<path d="${egri(p)}" fill="url(#${P}kas)" filter="url(#${P}b)" stroke="#7d3530" stroke-width=".7"/>`;
b+=kas([[222,56],[236,52],[280,96],[306,116],[300,120],[272,104]])+kas([[222,196],[236,200],[280,156],[306,136],[300,132],[272,148]]);
for(let i=0;i<6;i++){b+=`<path d="M${228+i*4} ${58+i*2}L${288+i*2} ${104+i*2}" stroke="#7f322e" stroke-width=".5" opacity=".5"/><path d="M${228+i*4} ${194-i*2}L${288+i*2} ${148-i*2}" stroke="#7f322e" stroke-width=".5" opacity=".5"/>`}
// görme siniri
b+=`<path d="M266 114L334 116L334 136L266 138Z" fill="#e9dcc0" stroke="#bda57a" stroke-width=".8"/><path d="M266 118L334 120L334 132L266 134Z" fill="url(#${P}sin)"/>`;
for(let i=0;i<5;i++)b+=`<path d="M268 ${f(120+i*3)}L334 ${f(121.5+i*2.6)}" stroke="#d6c38a" stroke-width=".5"/>`;
b+=damar([[334,124],[300,125],[272,126]],'#b3343b',1.2);
// göz küresi: göz akı (dış kılıf)
const kure=`M134 88A76 78 0 1 1 134 164`;
b+=`<path d="${kure}" fill="url(#${P}skl)" stroke="#a9b6c0" stroke-width="1"/>`;
// damar tabaka (koyu) + parlak yansıtıcı tabaka + ağ tabaka
b+=`<path d="M139 92A70 72 0 1 1 139 160" fill="#3b2219"/>`;
b+=`<path d="M190 58A70 72 0 0 1 262 108" fill="none" stroke="url(#${P}tap)" stroke-width="4.5"/>`;
b+=`<path d="M142 95A66 68 0 1 1 142 157" fill="#e4a39c"/>`;
// cam cisim (saydam)
b+=`<path d="M146 98A62 64 0 1 1 146 154Z" fill="#f2f5f6"/><path d="M146 98A62 64 0 1 1 146 154Z" fill="url(#${P}cam)"/>`;
for(let i=0;i<6;i++)b+=`<path d="M${f(170+R()*60)} ${f(80+R()*90)}q${f(10+R()*10)} ${f(-4+R()*8)} ${f(24)} ${f(-2+R()*4)}" fill="none" stroke="#d4dde2" stroke-width=".6" opacity=".7"/>`;
// ağ tabaka damarları (görme siniri başından)
b+=`<circle cx="268" cy="126" r="4" fill="#f4e6c4" stroke="#d9a57c" stroke-width=".6"/>`;
for(const s of [[-1,1],[1,1],[-1,.5],[1,.5]])b+=damar([[266,126],[260,126+s[0]*8*s[1]],[254,126+s[0]*20*s[1]],[250,126+s[0]*34*s[1]]],'#b3343b',.8);
// ön oda (sıvı) + kornea
b+=`<path d="M134 88Q110 106 110 126Q110 146 134 164Q140 150 140 126Q140 102 134 88Z" fill="url(#${P}kor)"/>`;
b+=`<path d="M134 88Q110 106 110 126Q110 146 134 164" fill="none" stroke="#8fb3c6" stroke-width="2.2"/><path d="M132 92Q114 108 114 126" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`;
// kirpiksi cisim + iris (kesitte iki yaprak), yatay göz bebeği
b+=`<path d="M138 92Q146 98 150 104L144 108Z" fill="#4a2c1c"/><path d="M138 160Q146 154 150 148L144 144Z" fill="#4a2c1c"/>`;
b+=`<path d="M136 92Q142 104 140 116L136 116Q134 104 132 94Z" fill="url(#${P}iri)"/><path d="M136 160Q142 148 140 136L136 136Q134 148 132 158Z" fill="url(#${P}iri)"/>`;
// mercek
b+=`<ellipse cx="156" cy="126" rx="14" ry="25" fill="url(#${P}mer)" stroke="#b89a5e" stroke-width=".8" opacity=".95"/><ellipse cx="152" cy="116" rx="4" ry="8" fill="#fff" opacity=".6"/>`;
b+=`<path d="M141 104L156 102M141 148L156 150" stroke="#9c8870" stroke-width=".4"/>`;
// alt göz kapağı ve 3. göz kapağı
const ustK=egri([[184,32],[156,36],[128,52],[110,76],[106,90],[116,94],[128,86],[146,68],[166,56],[186,50]]);
const altK=egri([[184,220],[156,216],[128,200],[112,178],[108,162],[118,158],[128,166],[146,184],[166,196],[186,202]]);
// 3. göz kapağı (iç köşede, alt kapağın içinde)
b+=`<path d="M176 202Q150 190 128 160Q124 150 132 150Q150 172 178 192Z" fill="#e9a3a0" stroke="#b56763" stroke-width=".8"/><path d="M170 194Q150 182 134 158" fill="none" stroke="#dbe7ef" stroke-width="2.4"/><path d="M134 158l-3 -4M134 158l4 -2" stroke="#dbe7ef" stroke-width="1.6"/>`;
// kapaklar: kas + deri + iç zar
for(const k of [ustK,altK])b+=`<path d="${k}" fill="url(#${P}kap)" filter="url(#${P}b)"/>`;
// iç zar (konjonktiva): kapak iç yüzü → göz akı ön kısmı
b+=`<path d="M116 94Q130 84 146 68Q160 58 176 50A76 78 0 0 0 135 89" fill="none" stroke="#f09b9b" stroke-width="2.6" stroke-linecap="round"/>`;
b+=`<path d="M118 158Q130 168 146 184Q160 194 176 202A76 78 0 0 1 135 163" fill="none" stroke="#f09b9b" stroke-width="2.6" stroke-linecap="round"/>`;
b+=damar([[124,80],[134,70],[148,62]],'#c94a4e',.6)+damar([[126,174],[136,184],[150,192]],'#c94a4e',.6);
// deri ve kıl (dış yüz)
b+=`<path d="${egri([[186,32],[156,36],[128,52],[110,76],[106,90]],false)}" fill="none" stroke="url(#${P}kil)" stroke-width="3.5" stroke-linecap="round"/>`;
b+=`<path d="${egri([[186,220],[156,216],[128,200],[112,178],[108,162]],false)}" fill="none" stroke="url(#${P}kil)" stroke-width="3.5" stroke-linecap="round"/>`;
for(let i=0;i<16;i++){const t=i/15;const x=184-t*74,y=33+t*t*50;b+=`<path d="M${f(x)} ${f(y)}l${f(-3-R()*2)} ${f(-3-R()*2)}" stroke="#2b1c13" stroke-width=".7"/>`;const y2=219-t*t*50;b+=`<path d="M${f(x)} ${f(y2)}l${f(-3-R()*2)} ${f(3+R()*2)}" stroke="#2b1c13" stroke-width=".7"/>`}
// kirpikler
for(let i=0;i<5;i++){b+=`<path d="M${108+i*1.6} ${88+i*.8}q-8 0 -12 ${-6+i}" fill="none" stroke="#1d130d" stroke-width=".9" stroke-linecap="round"/>`}
// gözyaşı bezi
const bez=egri([[214,30],[232,24],[256,26],[270,36],[262,48],[240,50],[220,44]]);
b+=`<path d="${bez}" fill="url(#${P}bez)" stroke="#a96a5c" stroke-width=".8"/>`;
for(let i=0;i<12;i++)b+=`<circle cx="${f(222+R()*42)}" cy="${f(31+R()*14)}" r="${f(2+R()*1.6)}" fill="none" stroke="#b97a6b" stroke-width=".55"/>`;
b+=`<path d="M220 44Q204 50 190 52" fill="none" stroke="#d99b8d" stroke-width="1.2" stroke-dasharray="2 1.5"/>`;
// gözyaşı kanalı (iç köşeden buruna)
b+=`<circle cx="120" cy="170" r="2.2" fill="#3a1b1b" stroke="#e79a96"/>`;
b+=`<path d="M120 172Q104 188 84 200Q60 214 34 230" fill="none" stroke="#e9a3a0" stroke-width="4.5" stroke-linecap="round"/><path d="M120 172Q104 188 84 200Q60 214 34 230" fill="none" stroke="#9b4a4a" stroke-width="1.2" stroke-linecap="round"/>`;
// parlama
b+=`<ellipse cx="120" cy="110" rx="4" ry="10" fill="url(#${P}h)"/><ellipse cx="215" cy="76" rx="22" ry="6" transform="rotate(-20 215 76)" fill="#fff" opacity=".25"/>`;
b+=`<text class="yz" x="14" y="246">buruna</text>`;
b+=et(1,18,112,113,118)+et(7,18,150,130,156)+et(8,92,16,140,72)+et(3,186,100,139,106)+et(4,186,152,160,140)+et(5,224,98,252,87)+et(9,300,56,258,40)+et(6,318,160,316,130)+et(2,212,240,216,204)+et(10,96,236,66,212);
return `<svg viewBox="0 0 340 252" role="img" aria-label="Göz küresi kesiti: saydam tabaka, göz akı, iris ve göz bebeği, mercek, ağ tabaka, görme siniri, üçüncü göz kapağı, göz kapağı içi zarı, gözyaşı bezi ve buruna açılan gözyaşı kanalı"><defs>${d}</defs>${b}</svg>`};
