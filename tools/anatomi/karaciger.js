const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Sığır karaciğeri — karın (iç organ) yüzünden görünüş; solda kesit penceresi
module.exports=function(){tohum(67);const P='karaciger-';let d='',b='';
d+=grad(P+'kc','r',[[0,'#a5493a'],[.5,'#7a2e24'],[1,'#4a1712']],{cx:.42,cy:.32,r:.8});
d+=grad(P+'kd','r',[[0,'#b5574a'],[.6,'#8a3a2e'],[1,'#5c2219']],{cx:.4,cy:.35,r:.75});   // kuyruk lop (biraz açık)
d+=grad(P+'ks','r',[[0,'#bf6a58'],[.6,'#a04e40'],[1,'#7c3328']],{cx:.45,cy:.45,r:.75});  // kesik yüz
d+=grad(P+'sk','r',[[0,'#9fc46a'],[.55,'#5f8f3a'],[1,'#33561f']],{cx:.35,cy:.3,r:.85});  // safra kesesi
d+=grad(P+'dy','l',[[0,'#8a3030'],[.5,'#c4544c'],[1,'#8a3030']]);
d+=grad(P+'ve','l',[[0,'#343a66'],[.4,'#6d75a6'],[.65,'#5a6294'],[1,'#30365e']]);
d+=grad(P+'on','r',[[0,'#f6d0c4'],[.6,'#e3aa9c'],[1,'#b97a6d']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'h','r',[[0,'#fff',.6],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.7,2,.14,12);
b+=`<ellipse cx="170" cy="230" rx="130" ry="7" fill="#000" opacity=".12"/>`;
// diyafram: karaciğerin arkasında kubbeli kas yay, ortası beyaz kiriş
const dy=[[24,128],[34,82],[70,44],[130,22],[196,20],[256,34],[300,62],[322,100]];
b+=`<path d="${egri(dy,false)}" fill="none" stroke="url(#${P}dy)" stroke-width="16" stroke-linecap="round"/>`;
b+=`<path d="${egri([[104,30],[150,20],[200,20],[236,28]],false)}" fill="none" stroke="#efe8de" stroke-width="10" stroke-linecap="round"/><path d="${egri([[110,27],[150,17],[200,17],[232,24]],false)}" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`;
for(let i=0;i<26;i++){const t=i/25,k=Math.min(dy.length-2,Math.floor(t*(dy.length-1))),q=t*(dy.length-1)-k,x=dy[k][0]+(dy[k+1][0]-dy[k][0])*q,y=dy[k][1]+(dy[k+1][1]-dy[k][1])*q;if(x>96&&x<244)continue;b+=`<path d="M${f(x)} ${f(y-6)}l${f((x-170)*.02)} 12" stroke="#7a2626" stroke-width=".6" opacity=".55"/>`}
// arka ana toplardamar: diyaframı delip kalbe gider (üst sol), karaciğerin üst kenarına gömülü
b+=`<path d="M128 50Q112 40 104 8" fill="none" stroke="url(#${P}ve)" stroke-width="15"/><ellipse cx="104" cy="8" rx="7.5" ry="2.6" fill="#262a4c"/>`;
// karaciğer gövdesi
const kc=egri([[28,122],[40,84],[78,56],[130,44],[190,42],[248,52],[288,74],[310,106],[306,142],[290,170],[262,192],[234,200],[216,196],[196,204],[180,200],[172,208],[150,206],[116,200],[78,186],[46,162]]);
b+=`<path d="${kc}" fill="url(#${P}kc)" filter="url(#${P}b)"/><path d="${kc}" fill="none" stroke="#3c120e" stroke-width="1.2"/>`;
// toplardamarın gömülü bölümü üstüne ince doku örtüsü
const vc='M306 104Q272 66 200 56Q150 50 124 46';b+=`<path d="${vc}" fill="none" stroke="#2c315a" stroke-width="15"/><path d="${vc}" fill="none" stroke="url(#${P}ve)" stroke-width="13"/><path d="${vc}" fill="none" stroke="#9aa1c8" stroke-width="1.6" opacity=".6" transform="translate(0 -3)"/>`;
b+=`<path d="M300 112Q268 76 200 66Q150 60 126 56" fill="none" stroke="#6e271e" stroke-width="4" opacity=".9"/><path d="M296 90Q270 62 200 50" fill="none" stroke="#6e271e" stroke-width="3" opacity=".7"/>`;
// kuyruk lop (kuyruk çıkıntısı, üst sağ) ve meme çıkıntısı
const kd=egri([[250,76],[280,80],[300,102],[302,128],[290,134],[272,114],[252,92]]);
b+=`<path d="${kd}" fill="url(#${P}kd)" stroke="#3c120e" stroke-width=".9"/><path d="M262 86Q282 90 294 110" fill="none" stroke="#fff" stroke-width="1.4" opacity=".25"/>`;
b+=`<path d="${egri([[176,102],[198,98],[208,112],[196,124],[178,120]])}" fill="url(#${P}kd)" stroke="#3c120e" stroke-width=".8"/>`;
// sol/sağ/dörtgen lop sınırları (sığa yarıklar) ve yuvarlak bağ çentiği
const yr=pts=>`<path d="${egri(pts,false)}" fill="none" stroke="#2e0d0a" stroke-width="1.5" stroke-linecap="round" opacity=".8"/><path d="${egri(pts.map(p=>[p[0]+1.4,p[1]+.6]),false)}" fill="none" stroke="#c46a5a" stroke-width=".7" opacity=".6"/>`;
b+=yr([[174,206],[172,184],[170,160]])+yr([[234,198],[226,176],[220,160]]);
// karaciğer kapısı (porta) bölgesi
b+=`<ellipse cx="188" cy="152" rx="26" ry="11" fill="#5a1c15" opacity=".7"/>`;
// kapı toplardamarı: aşağıdan kalın, kapıda dallanır
b+=`<path d="M112 266Q140 210 176 156" fill="none" stroke="url(#${P}ve)" stroke-width="14"/><ellipse cx="112" cy="266" rx="7" ry="2.6" fill="#262a4c" transform="rotate(-24 112 266)"/>`;
for(const [a,l] of [[-2.6,34],[-1.9,22],[-.4,36],[.1,24]]){b+=damar([[176,154],[176+Math.cos(a)*l*.5,154+Math.sin(a)*l*.5+4],[176+Math.cos(a)*l,154+Math.sin(a)*l]],'#4d5488',4)}
// karaciğer atardamarı: ince, kırmızı
b+=`<path d="M154 266Q160 214 190 160" fill="none" stroke="#7b1a20" stroke-width="4.4"/><path d="M154 266Q160 214 190 160" fill="none" stroke="#c9474c" stroke-width="2.8"/><path d="M154 266Q160 214 190 160" fill="none" stroke="#f29a96" stroke-width=".8" opacity=".7"/>`;
b+=damar([[190,160],[204,150],[216,144]],'#c9474c',1.6)+damar([[190,160],[178,150],[166,146]],'#c9474c',1.4);
// safra kesesi (alt kenardan sarkar, yeşil) + kese kanalı
const sk=egri([[200,170],[212,166],[220,180],[222,204],[214,222],[200,224],[192,208],[194,184]]);
b+=`<path d="${sk}" fill="url(#${P}sk)" stroke="#2b4a18" stroke-width="1"/><path d="${sk}" fill="url(#${P}h)" opacity=".35"/><ellipse cx="202" cy="194" rx="3" ry="10" fill="#fff" opacity=".35"/>`;
for(let i=0;i<5;i++)b+=damar([[196+i*4,176+i*2],[198+i*4,194+R()*6],[200+i*3,214]],'#b3343b',.45);
// safra kanalı (karaciğer kanalı + kese kanalı birleşip onikiparmağa)
b+=`<path d="M196 152Q212 162 214 176" fill="none" stroke="#2f5a1c" stroke-width="4.2"/><path d="M196 152Q212 162 214 176" fill="none" stroke="#7fae4b" stroke-width="2.6"/>`;
b+=`<path d="M214 176Q236 206 262 242" fill="none" stroke="#2f5a1c" stroke-width="5"/><path d="M214 176Q236 206 262 242" fill="none" stroke="#86b552" stroke-width="3.2"/><path d="M214 176Q236 206 262 242" fill="none" stroke="#d7eab2" stroke-width=".8" opacity=".7"/>`;
// onikiparmak bağırsağı başlangıcı
b+=`<path d="M236 250Q270 236 324 248" fill="none" stroke="#9a6256" stroke-width="18" stroke-linecap="round"/><path d="M236 250Q270 236 324 248" fill="none" stroke="url(#${P}on)" stroke-width="15" stroke-linecap="round"/>`;
for(let i=0;i<6;i++)b+=`<path d="M${248+i*12} ${243-Math.sin(i/5*3)*2}q2 7 0 14" fill="none" stroke="#b97a6d" stroke-width=".7" opacity=".7"/>`;
b+=`<ellipse cx="262" cy="243" rx="3" ry="2" fill="#2f5a1c"/>`;
// kesit penceresi: lopçuk dokusu + karaciğer toplardamarları
const pen=egri([[64,92],[96,72],[140,72],[162,96],[160,128],[136,148],[96,152],[68,134]]);
let ic=`<rect x="56" y="64" width="114" height="96" fill="url(#${P}ks)"/>`;
const s=6.6;for(let r=0;r<16;r++)for(let c=0;c<18;c++){const x=56+c*s*1.5,y=64+r*s*1.732+(c%2)*s*.866;if(x>172||y>162)continue;const h=[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k+(R()-.5)*.12;return f(x+s*Math.cos(a))+' '+f(y+s*Math.sin(a))});
 ic+=`<path d="M${h.join('L')}Z" fill="${R()<.5?'#b2604f':'#a75647'}" stroke="#f0d6c4" stroke-width=".6"/><circle cx="${f(x)}" cy="${f(y)}" r="1" fill="#4d5488"/>`}
// karaciğer toplardamarları: kesitte dallanan mavi kanallar, yukarı toplardamara
const tv=(pts,w)=>`<path d="${egri(pts,false)}" fill="none" stroke="#2f3563" stroke-width="${w+1.2}" stroke-linecap="round"/><path d="${egri(pts,false)}" fill="none" stroke="#6f77a8" stroke-width="${w}" stroke-linecap="round"/>`;
ic+=tv([[106,148],[110,120],[118,96],[128,70]],6)+tv([[78,128],[96,118],[112,112]],3.6)+tv([[146,136],[130,118],[116,104]],3.4)+tv([[90,96],[106,98],[118,96]],3)+tv([[150,92],[132,90],[122,84]],2.6);
ic+=`<path d="${pen}" fill="url(#${P}h)" opacity=".25"/>`;
b+=`<clipPath id="${P}c"><path d="${pen}"/></clipPath><path d="${pen}" fill="none" stroke="#3c120e" stroke-width="4"/><g clip-path="url(#${P}c)">${ic}</g><path d="${pen}" fill="none" stroke="#f3d7cf" stroke-width=".8" opacity=".7"/>`;
// parlama (kapsül parlaklığı)
b+=`<ellipse cx="226" cy="64" rx="34" ry="6" transform="rotate(12 226 64)" fill="#fff" opacity=".22"/><ellipse cx="60" cy="160" rx="18" ry="4" transform="rotate(38 60 160)" fill="#fff" opacity=".16"/><ellipse cx="128" cy="184" rx="22" ry="3.5" transform="rotate(10 128 184)" fill="#fff" opacity=".14"/>`;
b+=`<text class="yz" x="20" y="262">kesit</text>`;
b+=et(1,322,170,292,152)+et(2,300,24,286,56)+et(3,206,256,208,214)+et(4,290,214,238,206)+et(5,84,234,128,236)+et(6,174,248,158,226)+et(7,30,206,108,128)+et(8,322,74,292,90)+et(9,26,46,84,106);
return `<svg viewBox="0 0 340 272" role="img" aria-label="Sığır karaciğerinin karın tarafından görünüşü: loplar, diyaframa yaslanan yüz, safra kesesi, safra kanalı, kapı toplardamarı, karaciğer atardamarı, karaciğer toplardamarları, arka ana toplardamar ve kesitte lopçuk dokusu"><defs>${d}</defs>${b}</svg>`};
