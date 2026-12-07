const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
const boru=(d,w,renk,koyu,acik,op=1)=>`<g opacity="${op}"><path d="${d}" fill="none" stroke="${koyu}" stroke-width="${f(w+1.6)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${acik}" stroke-width="${f(w*.3)}" stroke-linecap="round" transform="translate(-.5 -.8)" opacity=".6"/></g>`;
const SX=.795,SY=.8545,OX=53.84,OY=17.64,T=(x,y)=>[OX+SX*x,OY+SY*y];
module.exports=function(){tohum(73);const P='gobek-';let d='',b='';
d+=grad(P+'p','l',[[0,'#b77a52'],[.5,'#a0623e'],[1,'#7a4529']]);
d+=grad(P+'i','r',[[0,'#fbefe8'],[.7,'#f2dcd2'],[1,'#dcbcae']],{cx:.5,cy:.45,r:.75});
d+=grad(P+'c','r',[[0,'#b8574a'],[.55,'#8e3328'],[1,'#5c1d17']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'k','r',[[0,'#fdf4ef'],[.6,'#f1d3c8'],[1,'#c99a8e']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'g','l',[[0,'#f7e7df'],[.5,'#efd0c5'],[1,'#c89586']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'m','l',[[0,'#c95d52'],[1,'#9e3c35']]);
d+=benek(P+'b',.5,2,.1,6)+benek(P+'t',1.6,2,.16,8);
b+=`<ellipse cx="190" cy="258" rx="130" ry="5" fill="#000" opacity=".12"/>`;
// bacak: üst genişlik, diz/topuk, ince incik, toynak
const bacak=(x,y,arka,ton)=>{const p=arka?[[x-12,y],[x+12,y],[x+16,y+22],[x+10,y+44],[x+5,y+58],[x+5,y+74],[x-3,y+74],[x-4,y+56],[x-2,y+44],[x-8,y+24]]:[[x-9,y],[x+9,y],[x+8,y+26],[x+6,y+40],[x+5,y+74],[x-3,y+74],[x-4,y+40],[x-6,y+26]];
 return `<path d="${egri(p)}" fill="${ton}" filter="url(#${P}t)"/><path d="M${x-4.5} ${y+72}h10.5l1 4.5h-12.5z" fill="#3a2a22"/>`};
// uzak bacaklar (koyu)
b+=bacak(124,176,0,'#7a4529')+bacak(280,166,1,'#7a4529');
// kuyruk
b+=`<path d="M314 74Q330 104 326 150Q324 168 328 178" fill="none" stroke="#8e5233" stroke-width="5" stroke-linecap="round"/><path d="${egri([[328,168],[334,180],[330,196],[324,184],[322,172]])}" fill="#6e3c22"/>`;
// gövde + boyun + baş (yenidoğan buzağı silüeti)
const gov=egri([[98,58],[150,54],[210,58],[268,52],[306,58],[322,82],[320,124],[306,164],[272,182],[210,192],[150,194],[104,186],[86,166],[82,134],[76,112],[64,100],[50,96],[36,92],[22,86],[13,75],[15,62],[26,48],[42,38],[60,34],[76,40],[90,52]]);
b+=`<clipPath id="${P}gv"><path d="${gov}"/></clipPath><path d="${gov}" fill="url(#${P}p)" filter="url(#${P}t)" stroke="#5e3420" stroke-width="1"/>`;
let kil='';for(let i=0;i<260;i++){const x=12+R()*312,y=34+R()*160;if(x>88&&x<290&&y>82&&y<190)continue;kil+=`<path d="M${f(x)} ${f(y)}l${f(1+R()*1.5)} ${f(2+R()*1.5)}" stroke="${R()<.5?'#6e3c22':'#c48a5e'}" stroke-width=".5" opacity=".6"/>`}
b+=`<g clip-path="url(#${P}gv)">${kil}<path d="M24 84Q16 78 16 66" stroke="#d9b49a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/></g>`;
b+=`<path d="M36 46Q120 46 300 58" stroke="#fff" stroke-width="3" opacity=".16" fill="none"/>`;
// baş ayrıntıları: kulak, göz, burun, ağız
b+=`<path d="${egri([[64,40],[82,30],[96,32],[84,44]])}" fill="#8e5233" stroke="#5e3420" stroke-width=".8"/><path d="M70 40Q82 34 90 34" stroke="#d9a07a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
b+=`<ellipse cx="42" cy="52" rx="3.2" ry="2.6" fill="#1d120c"/><circle cx="41" cy="51" r=".9" fill="#fff"/><path d="M37 49q5 -4 10 0" stroke="#5e3420" stroke-width=".8" fill="none"/>`;
b+=`<ellipse cx="17" cy="68" rx="2" ry="1.4" fill="#3a2418"/><path d="M15 78Q22 82 30 80" stroke="#5e3420" stroke-width=".9" fill="none"/>`;
// boyun kıvrımı, kürek/kalça gölgesi
b+=`<path d="M84 50Q90 90 84 150" stroke="#6e3c22" stroke-width="1" opacity=".4" fill="none"/><path d="M290 60Q306 110 296 170" stroke="#6e3c22" stroke-width="1" opacity=".4" fill="none"/>`;
// yakın bacaklar
b+=bacak(104,172,0,'#9c5d3b')+bacak(296,156,1,'#9c5d3b');
// iç kısım: karın penceresi, eski düzenin ölçeklenmiş hali
b+=`<g transform="matrix(${SX} 0 0 ${SY} ${OX} ${OY})">`;
// karın penceresi: kesik kenar (deri + kas)
const pen='M48 82Q150 60 292 80Q308 130 290 190L56 190Q34 130 48 82Z';
b+=`<path d="${pen}" fill="#c0564b" stroke="#6e2b22" stroke-width="2.4"/>`;
const ic='M54 88Q150 68 286 86Q300 130 284 186L62 186Q42 130 54 88Z';
b+=`<clipPath id="${P}w"><path d="${ic}"/></clipPath><g clip-path="url(#${P}w)"><rect x="40" y="60" width="270" height="140" fill="url(#${P}i)"/>`;
// sırt kası / böbrek bölgesi gölgesi
b+=`<path d="M40 60L310 60L310 96Q170 80 40 100Z" fill="#e4bcae" opacity=".7"/>`;
// ana atardamar + iç kalça atardamarları
const ao='M40 94Q160 82 254 92Q270 96 276 110';
b+=boru(ao,7,'#c0393f','#7d1c22','#ee8a87')+boru('M262 96Q282 104 288 130',4.6,'#c0393f','#7d1c22','#ee8a87',.6)+boru('M268 102Q276 118 272 140',4.6,'#c0393f','#7d1c22','#ee8a87');
// karaciğer
const kc=egri([[58,98],[96,90],[136,98],[146,118],[132,144],[100,154],[70,148],[56,126]]);
b+=`<path d="${kc}" fill="url(#${P}c)" filter="url(#${P}b)" stroke="#4d1712" stroke-width="1"/><path d="M104 96Q100 124 94 152" fill="none" stroke="#5c1d17" stroke-width="1" opacity=".7"/><ellipse cx="86" cy="106" rx="18" ry="4" transform="rotate(-8 86 106)" fill="#fff" opacity=".3"/>`;
// arka göbek atardamarı (kesenin arkasında)
b+=boru('M272 140Q258 176 218 182Q190 186 170 188',4.6,'#c0393f','#7d1c22','#ee8a87',.55);
// idrar kesesi
const ks=egri([[200,150],[226,136],[258,138],[270,154],[258,172],[230,176],[206,170]]);
b+=`<path d="${ks}" fill="url(#${P}k)" filter="url(#${P}b)" stroke="#b07f72" stroke-width="1"/>`+damar([[214,148],[232,156],[250,158]],'#b3343b',.6)+`<ellipse cx="226" cy="146" rx="12" ry="3" transform="rotate(-12 226 146)" fill="#fff" opacity=".5"/>`;
// urakus: kese tepesinden göbeğe
b+=boru('M202 160Q184 170 171 184',2.6,'#f3e2b4','#bfa36a','#fffbe8');
// öndeki göbek atardamarı
b+=boru('M272 140Q262 160 238 168Q206 178 178 188',4.6,'#c9434a','#7d1c22','#f09a96');
// göbek toplardamarı: göbekten karaciğere
b+=boru('M164 188Q152 168 136 146Q126 134 118 128',5.4,'#9a3b6a','#5a1f3e','#e09cbd');
// karın duvarı kesiti: deri, kas, zar
b+=`<path d="M40 180L310 180L310 200L40 200Z" fill="url(#${P}m)"/>`;for(let x=44;x<310;x+=5)b+=`<path d="M${x} 181l-3 9" stroke="#7d2a25" stroke-width=".5" opacity=".6"/>`;
b+=`<path d="M40 180.5L310 180.5" stroke="#f6e5dc" stroke-width="1.6"/>`;
b+=`</g>`;
// göbek halkası: duvardaki açıklık
b+=`<path d="M160 180Q170 176 180 180L178 206L162 206Z" fill="#7a2f2a"/><path d="M161 181Q170 178 179 181" stroke="#f6e5dc" stroke-width="1.2" fill="none"/>`;
// göbek kordonu
const kor='M160 200Q158 226 162 244Q170 254 178 244Q182 226 180 200Z';
b+=`<path d="${kor}" fill="url(#${P}g)" filter="url(#${P}b)" stroke="#9e6d61" stroke-width="1"/>`;
b+=`<path d="M164 202Q163 226 166 242M176 202Q177 226 174 242" stroke="#c9434a" stroke-width="1.8" fill="none" opacity=".7"/><path d="M170 202Q169 226 170 244" stroke="#9a3b6a" stroke-width="2.4" fill="none" opacity=".7"/><path d="M167 202Q166 226 168 243" stroke="#e8d49a" stroke-width=".9" fill="none" opacity=".8"/>`;
b+=`<ellipse cx="170" cy="247" rx="8" ry="3" fill="#a5675b"/><ellipse cx="170" cy="246.4" rx="5.4" ry="1.6" fill="#d9a597"/><path d="M164 206Q162 226 165 240" stroke="#fff" stroke-width="1.4" opacity=".45" fill="none"/>`;
// mikrop yolları (oklar)
const ok=(dd,ux,uy,a)=>`<path d="${dd}" fill="none" stroke="#2f8f3a" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M${ux} ${uy}l${f(Math.cos(a+2.6)*6)} ${f(Math.sin(a+2.6)*6)}l${f(Math.cos(a-2.6)*6-Math.cos(a+2.6)*6)} ${f(Math.sin(a-2.6)*6-Math.sin(a+2.6)*6)}Z" fill="#2f8f3a"/>`;
b+=ok('M156 192Q144 166 128 144',128,144,Math.atan2(-22,-16));
b+=ok('M186 194Q224 186 252 170Q266 158 270 146',270,146,Math.atan2(-12,4));
b+=ok('M176 174Q184 166 194 160',194,160,Math.atan2(-6,10));
b+=`</g>`;
b+=et(1,150,236,...T(163,232))+et(2,212,222,...T(176,194))+et(3,...T(150,128),...T(140,152))+et(4,112,72,...T(90,120))+et(5,236,210,...T(226,172))+et(6,...T(234,118),...T(236,150))+et(7,...T(206,128),...T(196,166))+et(8,182,32,...T(180,88))+et(9,140,206,...T(110,186))+et(10,262,234,...T(262,162));
return `<svg viewBox="0 0 340 272" role="img" aria-label="Yeni doğan buzağının göbek kordonu ve içerideki bağlantıları: göbek toplardamarı karaciğere, iki göbek atardamarı idrar kesesinin iki yanından iç kalça atardamarlarına, urakus idrar kesesine gider; oklar mikrobun izleyebileceği yolları gösterir"><defs>${d}</defs>${b}</svg>`};
