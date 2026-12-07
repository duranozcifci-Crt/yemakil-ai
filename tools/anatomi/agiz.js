const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// açık eğriyi M'siz parça olarak ver (yol birleştirmek için)
const parca=P=>egri(P,false).replace(/^M[^C]*/,'');
module.exports=function(){tohum(41);const P='agiz-';let d='',b='',ic='';
d+=grad(P+'kas','l',[[0,'#c9675c'],[.5,'#b24f47'],[1,'#8c3a35']]);
d+=grad(P+'dil','l',[[0,'#e58c8a'],[.45,'#cf6567'],[1,'#a8434a']]);
d+=grad(P+'kem','l',[[0,'#f6efe0'],[1,'#dccdb0']]);
d+=grad(P+'dis','l',[[0,'#fffaf0'],[.6,'#f1e6cc'],[1,'#d8c59c']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'kil','l',[[0,'#5a3d2b'],[1,'#2a1c14']]);
d+=grad(P+'mer','r',[[0,'#8a7a7c'],[.6,'#5b4c50'],[1,'#3a2f33']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'muk','l',[[0,'#f2aaa6'],[1,'#d98583']]);
d+=grad(P+'bez','r',[[0,'#f3d3b6'],[1,'#d7a483']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'bey','r',[[0,'#f1dcd6'],[1,'#c9a7a2']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'kik','l',[[0,'#f1f6fa'],[1,'#bfd0dc']]);
d+=grad(P+'yut','r',[[0,'#5a1e22'],[1,'#2c0d10']],{cx:.5,cy:.5,r:.7});
d+=benek(P+'b',.5,2,.1,7);d+=benek(P+'k',1.4,2,.16,9);
// baş silueti
const ust=[[28,134],[29,116],[38,103],[56,95],[92,82],[142,64],[190,48],[226,37],[256,30],[284,30],[304,36]];
const alt=[[304,238],[272,228],[240,214],[196,204],[136,198],[90,192],[62,182],[46,170],[36,156],[28,134]];
const bas=egri(ust,false)+'L304 238'+parca(alt)+'Z';
b+=`<ellipse cx="170" cy="243" rx="132" ry="5" fill="#000" opacity=".12"/>`;
// kulak (arkada, yukarı)
b+=`<path d="M262 36Q262 10 296 4Q300 22 286 38Z" fill="url(#${P}kil)"/><path d="M268 33Q272 16 292 10Q290 24 282 34Z" fill="#c99a8f"/>`;
b+=`<clipPath id="${P}c"><path d="${bas}"/></clipPath>`;
// --- kesit yüzeyi ---
ic+=`<rect x="20" y="20" width="300" height="230" fill="url(#${P}kas)" filter="url(#${P}b)"/>`;
for(let i=0;i<40;i++){const x=60+R()*240,y=40+R()*190;ic+=`<path d="M${f(x)} ${f(y)}l${f(8+R()*8)} ${f(-2+R()*4)}" stroke="#7d2f2b" stroke-width=".5" opacity=".35"/>`}
// kafatası ve beyin
const kaf=egri([[204,52],[232,38],[266,34],[290,46],[296,74],[288,104],[262,118],[232,116],[212,98],[204,74]]);
ic+=`<path d="${kaf}" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#bfae8c" stroke-width=".8"/>`;
const bey=egri([[218,64],[238,50],[264,46],[282,56],[284,80],[274,100],[250,106],[228,100],[216,84]]);
ic+=`<path d="${bey}" fill="url(#${P}bey)" stroke="#a27d78" stroke-width=".8"/>`;
for(let i=0;i<7;i++){const x=226+i*8;ic+=`<path d="M${x} ${f(56+R()*4)}q4 8 -1 16t2 18" fill="none" stroke="#a9827c" stroke-width=".9" opacity=".8"/>`}
// alın boşluğu
ic+=`<path d="M212 50Q226 38 246 38L240 50Q226 50 218 58Z" fill="#7c5a4a" opacity=".55"/>`;
// burun kemiği (sırt) ve üst çene
ic+=`<path d="${egri([[46,104],[90,90],[140,72],[188,58],[210,52]],false)}" fill="none" stroke="url(#${P}kem)" stroke-width="7" stroke-linecap="round"/>`;
// burun boşluğu ve kıvrımlı burun kemikçikleri
const bur=egri([[50,116],[60,106],[96,96],[140,82],[184,68],[204,64],[212,82],[208,104],[190,112],[140,116],[94,118],[62,120]]);
ic+=`<path d="${bur}" fill="#5e2326"/>`;
const konka=(pts,w)=>`<path d="${egri(pts,false)}" fill="none" stroke="#d98583" stroke-width="${w}" stroke-linecap="round"/><path d="${egri(pts,false)}" fill="none" stroke="#f3b5b0" stroke-width="${w*.4}" stroke-linecap="round" opacity=".8"/>`;
ic+=konka([[62,108],[100,98],[140,88],[180,76]],5.5)+konka([[66,114],[104,108],[146,104],[186,98],[204,88]],6.5);
ic+=`<path d="M180 76q14 -6 20 4q-4 10 -16 8" fill="#c97470" stroke="#e9a29d" stroke-width="1"/>`;
for(let i=0;i<6;i++){const x=196+i*2.5;ic+=`<path d="M${x} 70v34" stroke="#c97470" stroke-width="1.4" opacity=".7"/>`}
// sert damak: kemik + mukoza sırtları
ic+=`<path d="M58 124Q120 120 196 116L198 123Q120 127 60 131Z" fill="url(#${P}kem)" filter="url(#${P}k)"/>`;
ic+=`<path d="M60 131Q120 127 198 123L198 127Q120 131 60 135Z" fill="url(#${P}muk)"/>`;
for(let i=0;i<14;i++){const x=68+i*9;ic+=`<path d="M${x} ${f(134.2-i*.33)}q3 3.2 7 0" fill="#f6c3bf" stroke="#b9615f" stroke-width=".6"/>`}
// yumuşak damak
ic+=`<path d="M196 116Q226 118 240 146L232 148Q220 128 198 127Z" fill="#d77a77" stroke="#a5494a" stroke-width=".7"/>`;
// diş yastığı
ic+=`<path d="${egri([[40,121],[54,117],[64,123],[62,133],[48,136],[38,131]])}" fill="#e9cfc4" stroke="#a88c82" stroke-width=".8"/>`;
for(let i=0;i<4;i++)ic+=`<path d="M${42+i*5} 133q2 -6 4 -10" stroke="#c4a79c" stroke-width=".6" fill="none"/>`;
// ağız boşluğu (dar karanlık aralık)
ic+=`<path d="M44 136Q120 131 200 127L236 150L238 168L52 160Z" fill="#3a1416"/>`;
// alt çene kemiği
const cene=egri([[44,162],[70,174],[120,182],[180,190],[230,198],[262,206],[260,218],[226,212],[176,204],[116,196],[66,190],[42,178]]);
ic+=`<path d="${cene}" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#b9a57e" stroke-width=".8"/>`;
ic+=`<path d="M60 182Q150 194 250 210" fill="none" stroke="#e2c27f" stroke-width="2" opacity=".6" stroke-dasharray="1.5 1.5"/>`;
// alt azılar (yanda, kemiğe gömülü)
for(let i=0;i<6;i++){const x=128+i*13,y=184+i*1.9;ic+=`<path d="M${x} ${f(y)}l1 -10q5 -3 11 0l0 ${f(10+i*.3)}z" fill="url(#${P}dis)" stroke="#9c8a66" stroke-width=".6"/><path d="M${x+2} ${f(y-9)}l3 3l3 -3" fill="none" stroke="#8b7b55" stroke-width=".5"/>`}
// dil
const dil=egri([[60,143],[70,137],[100,134],[148,133],[174,127],[200,124],[222,130],[234,146],[234,164],[222,178],[192,182],[150,178],[104,172],[76,166],[62,156]]);
ic+=`<path d="${dil}" fill="url(#${P}dil)" filter="url(#${P}b)" stroke="#8f3a40" stroke-width="1"/>`;
for(let i=0;i<9;i++){const y=146+i*3.4;ic+=`<path d="M${f(64+i*2)} ${f(y)}Q140 ${f(y-4+i*.8)} ${f(224-i*2)} ${f(y-6+i*1.2)}" fill="none" stroke="#a43f47" stroke-width=".55" opacity=".55"/>`}
for(let i=0;i<10;i++){const x=110+i*11;ic+=`<path d="M${x} ${f(140+i*.3)}q4 14 -2 30" fill="none" stroke="#a43f47" stroke-width=".5" opacity=".4"/>`}
// dil sırtı kabarıklığı ve papillalar
ic+=`<path d="M170 128Q196 116 222 130" fill="none" stroke="#f3a4a3" stroke-width="2.2" opacity=".7"/>`;
for(let i=0;i<46;i++){const t=i/45,x=56+t*170;const y=t<.65?138-t*7:128+(t-.65)*30*Math.abs(Math.sin(t*9));ic+=`<path d="M${f(x)} ${f(y+.5)}l${f(-1-R())} ${f(-2-R()*1.5)}" stroke="#7d2a31" stroke-width=".8" stroke-linecap="round"/>`}
// dil altı tükürük bezi
ic+=`<path d="${egri([[96,174],[130,178],[160,182],[156,188],[124,186],[98,181]])}" fill="url(#${P}bez)" stroke="#b58565" stroke-width=".6" opacity=".9"/>`;
for(let i=0;i<8;i++)ic+=`<circle cx="${f(104+i*7)}" cy="${f(179+i*.6+R())}" r="1.8" fill="none" stroke="#c39272" stroke-width=".5"/>`;
// üst azılar (yanda)
for(let i=0;i<6;i++){const x=120+i*13,y=126-i*.8;ic+=`<path d="M${x} ${f(y-6)}l12 0l-.5 ${f(11.5)}q-5.5 2.5 -11 0z" fill="url(#${P}dis)" stroke="#9c8a66" stroke-width=".6" opacity=".92"/><path d="M${x+2} ${f(y+4)}l3 -2.5l3 2.5" fill="none" stroke="#8b7b55" stroke-width=".5"/>`}
// alt dudak ve çene ucu
ic+=`<path d="M28 146Q34 140 40 142Q42 158 46 172Q38 172 32 164Z" fill="#9d5a5a" stroke="#6e3537" stroke-width=".6"/>`;
// dişeti
ic+=`<path d="M44 160Q54 152 64 160L62 174L46 174Z" fill="#d98583"/>`;
// alt kesici dişler (kürek biçimli, öne yatık)
for(let i=2;i>=0;i--){const o=i*3.2;ic+=`<path d="M${f(54+o)} ${f(174)}L${f(50+o)} ${f(156)}Q${f(41+o)} ${f(146)} ${f(42+o)} ${f(137+o*.3)}Q${f(48+o)} ${f(133+o*.3)} ${f(54+o)} ${f(140+o*.3)}Q${f(58+o)} ${f(150)} ${f(58+o)} ${f(158)}L${f(58+o)} ${f(174)}Z" fill="url(#${P}dis)" stroke="#a3926b" stroke-width=".7"/><path d="M${f(46+o)} ${f(140+o*.3)}Q${f(50+o)} ${f(146)} ${f(53+o)} ${f(154)}" fill="none" stroke="#fff" stroke-width=".9" opacity=".7"/>`}
ic+=`<path d="M45 160Q54 156 64 162" fill="none" stroke="#c46f6d" stroke-width="2"/>`;
// yutak ve gırtlak
const yut=egri([[230,134],[252,126],[268,134],[270,150],[262,162],[252,174],[240,170],[236,152]]);
ic+=`<path d="${yut}" fill="url(#${P}yut)"/>`;
ic+=`<path d="M270 128Q262 120 250 124" fill="none" stroke="#d98583" stroke-width="2"/>`;
// soluk borusu: halkalı
ic+=`<path d="M244 182Q272 186 312 190L312 210Q272 206 240 200Z" fill="#f3d7d3"/><path d="M246 189Q274 192 312 196L312 204Q274 200 244 196Z" fill="#4a1a1d"/>`;
for(let i=0;i<9;i++){const x=252+i*7;ic+=`<path d="M${x} ${f(183.5+i*.5)}q-1.5 10 0 ${f(19)}" fill="none" stroke="url(#${P}kik)" stroke-width="3.4"/>`}
// gırtlak kıkırdakları
ic+=`<path d="${egri([[240,180],[250,177],[256,184],[254,200],[244,203],[238,194]])}" fill="url(#${P}kik)" stroke="#8fa5b4" stroke-width=".8"/>`;
// gırtlak kapağı
ic+=`<path d="M243 180Q238 166 243 156Q249 166 248 180Z" fill="#dbe7ef" stroke="#8fa5b4" stroke-width=".8"/>`;
// yemek borusu (soluk borusunun üstünde)
ic+=`<path d="M258 150Q282 158 312 162L312 180Q282 176 256 170Z" fill="#cf7a72" stroke="#9a4a45" stroke-width=".8"/>`;
ic+=`<path d="M262 160Q286 166 312 171" fill="none" stroke="#6e2a2a" stroke-width="1.2"/>`;
for(let i=0;i<7;i++){const x=266+i*7;ic+=`<path d="M${x} ${f(153+i*.5)}q-1 8 0 ${f(20)}" fill="none" stroke="#a9554f" stroke-width=".6" opacity=".6"/>`}
// boyun omuru (atlas) ve omurilik
ic+=`<path d="${egri([[276,112],[300,108],[312,112],[312,146],[296,150],[278,144],[272,128]])}" fill="url(#${P}kem)" filter="url(#${P}k)" stroke="#b9a57e" stroke-width=".8"/>`;
ic+=`<path d="M272 118Q292 116 312 120L312 130Q292 126 274 128Z" fill="#f4ecd2" stroke="#d6c493" stroke-width=".6"/>`;
// kulak altı tükürük bezi (yanda, yarı saydam)
const par=egri([[268,58],[284,50],[300,58],[302,82],[296,104],[282,106],[272,92],[268,74]]);
ic+=`<path d="${par}" fill="url(#${P}bez)" opacity=".92" stroke="#b58565" stroke-width=".7"/>`;
for(let i=0;i<14;i++)ic+=`<circle cx="${f(274+R()*24)}" cy="${f(58+R()*44)}" r="${f(2+R()*1.6)}" fill="none" stroke="#c08a68" stroke-width=".5"/>`;
// çene altı bezi
ic+=`<path d="${egri([[252,214],[270,210],[290,214],[300,224],[284,232],[262,228]])}" fill="url(#${P}bez)" stroke="#b58565" stroke-width=".6"/>`;
for(let i=0;i<7;i++)ic+=`<circle cx="${f(262+R()*30)}" cy="${f(215+R()*12)}" r="1.7" fill="none" stroke="#c08a68" stroke-width=".5"/>`;
// damarlar
ic+=damar([[312,224],[280,206],[250,198],[200,190]],'#b3343b',1.4)+damar([[312,228],[282,214],[250,206]],'#4d5488',1.6);
// deri + kıl şeridi
ic+=`<path d="${bas}" fill="none" stroke="#d9ad98" stroke-width="9"/><path d="${bas}" fill="none" stroke="url(#${P}kil)" stroke-width="6"/>`;
b+=`<g clip-path="url(#${P}c)">${ic}</g>`;
// kıllar (dış)
for(let i=0;i<70;i++){const t=.08+i/70*.9;const k=Math.floor(t*(ust.length-1)),u=t*(ust.length-1)-k;const p=ust[k],q=ust[k+1];if(!q)continue;const x=p[0]+(q[0]-p[0])*u,y=p[1]+(q[1]-p[1])*u;b+=`<path d="M${f(x)} ${f(y+1)}l${f(2+R()*2)} ${f(-2-R()*2)}" stroke="#3a281c" stroke-width=".8" stroke-linecap="round"/>`}
for(let i=0;i<50;i++){const t=i/50;const k=Math.floor(t*(alt.length-1)),u=t*(alt.length-1)-k;const p=alt[k],q=alt[k+1];const x=p[0]+(q[0]-p[0])*u,y=p[1]+(q[1]-p[1])*u;if(x<50)continue;b+=`<path d="M${f(x)} ${f(y-1)}l${f(-1-R()*2)} ${f(2+R()*2)}" stroke="#3a281c" stroke-width=".8" stroke-linecap="round"/>`}
// merme (tüysüz, nemli)
b+=`<path d="M40 102Q26 112 27 130Q28 146 36 152L44 146Q38 128 46 106Z" fill="url(#${P}mer)"/>`;
for(let i=0;i<10;i++)b+=`<path d="M${f(30+R()*10)} ${f(110+i*4)}l${f(4+R()*3)} ${f(R()*2-1)}" stroke="#2b2226" stroke-width=".5" opacity=".7"/>`;
b+=`<ellipse cx="34" cy="116" rx="3" ry="6" fill="#fff" opacity=".35"/><ellipse cx="40" cy="110" rx="3" ry="2" fill="#1b1416"/>`;
// kesit yüzeyi çizgisi
b+=`<path d="M304 36V238" stroke="#7a3330" stroke-width="1.2"/>`;
b+=`<text class="yz" x="16" y="244">kesit</text>`;
b+=et(1,14,92,32,122)+et(2,58,16,52,124)+et(3,16,196,46,152)+et(4,110,16,112,130)+et(5,164,16,160,132)+et(6,112,232,128,160)+et(7,326,64,292,76)+et(8,326,118,256,146)+et(9,326,156,300,169)+et(10,326,222,300,199);
return `<svg viewBox="0 0 340 250" role="img" aria-label="Sığır başının yandan kesiti: diş yastığı, alt kesici dişler, azı dişleri, dil, tükürük bezleri, yutak, yemek borusu ve soluk borusu"><defs>${d}</defs>${b}</svg>`};
