const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
const boru=(d,w,renk,koyu,acik,op=1)=>`<g opacity="${op}"><path d="${d}" fill="none" stroke="${koyu}" stroke-width="${f(w+1.6)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${acik}" stroke-width="${f(w*.3)}" stroke-linecap="round" transform="translate(-.5 -.8)" opacity=".6"/></g>`;
module.exports=function(){tohum(73);const P='gobek-';let d='',b='';
d+=grad(P+'p','l',[[0,'#b77a52'],[.5,'#a0623e'],[1,'#7a4529']]);
d+=grad(P+'i','r',[[0,'#fbefe8'],[.7,'#f2dcd2'],[1,'#dcbcae']],{cx:.5,cy:.45,r:.75});
d+=grad(P+'c','r',[[0,'#b8574a'],[.55,'#8e3328'],[1,'#5c1d17']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'k','r',[[0,'#fdf4ef'],[.6,'#f1d3c8'],[1,'#c99a8e']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'g','l',[[0,'#f7e7df'],[.5,'#efd0c5'],[1,'#c89586']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'m','l',[[0,'#c95d52'],[1,'#9e3c35']]);
d+=benek(P+'b',.5,2,.1,6)+benek(P+'t',1.6,2,.16,8);
b+=`<ellipse cx="170" cy="262" rx="70" ry="4" fill="#000" opacity=".12"/>`;
// bacaklar
b+=`<path d="M30 176L26 228Q38 234 52 228L60 190Z" fill="url(#${P}p)" filter="url(#${P}t)"/><path d="M282 186L286 228Q298 234 312 228L316 168Z" fill="url(#${P}p)" filter="url(#${P}t)"/>`;
// gövde (kıllı deri)
const gov=egri([[22,92],[48,58],[110,46],[180,44],[262,46],[314,70],[324,122],[314,170],[282,196],[220,204],[150,206],[80,202],[32,182],[18,140]]);
b+=`<path d="${gov}" fill="url(#${P}p)" filter="url(#${P}t)" stroke="#5e3420" stroke-width="1"/>`;
for(let i=0;i<180;i++){const x=24+R()*292,y=50+R()*150;if(x>46&&x<294&&y>78&&y<192)continue;b+=`<path d="M${f(x)} ${f(y)}l${f(1+R()*1.5)} ${f(2+R()*1.5)}" stroke="${R()<.5?'#6e3c22':'#c48a5e'}" stroke-width=".5" opacity=".6"/>`}
b+=`<path d="M40 64Q150 44 300 64" stroke="#fff" stroke-width="3" opacity=".18" fill="none"/>`;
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
b+=boru('M164 188Q152 168 136 146Q126 134 118 128',5.4,'#5a6299','#2f3463','#a3a9d8');
// karın duvarı kesiti: deri, kas, zar
b+=`<path d="M40 180L310 180L310 200L40 200Z" fill="url(#${P}m)"/>`;for(let x=44;x<310;x+=5)b+=`<path d="M${x} 181l-3 9" stroke="#7d2a25" stroke-width=".5" opacity=".6"/>`;
b+=`<path d="M40 180.5L310 180.5" stroke="#f6e5dc" stroke-width="1.6"/>`;
b+=`</g>`;
b+=`<path d="M56 190L164 190L162 206L150 204Q100 204 60 196Z" fill="#b5764e"/><path d="M176 190L290 190L284 196Q262 200 240 200Q205 205 178 205Z" fill="#b5764e"/>`;
// göbek halkası: duvardaki açıklık
b+=`<path d="M160 180Q170 176 180 180L178 206L162 206Z" fill="#7a2f2a"/><path d="M161 181Q170 178 179 181" stroke="#f6e5dc" stroke-width="1.2" fill="none"/>`;
// göbek kordonu
const kor='M160 200Q158 226 162 244Q170 254 178 244Q182 226 180 200Z';
b+=`<path d="${kor}" fill="url(#${P}g)" filter="url(#${P}b)" stroke="#9e6d61" stroke-width="1"/>`;
b+=`<path d="M164 202Q163 226 166 242M176 202Q177 226 174 242" stroke="#c9434a" stroke-width="1.8" fill="none" opacity=".7"/><path d="M170 202Q169 226 170 244" stroke="#5a6299" stroke-width="2.4" fill="none" opacity=".7"/><path d="M167 202Q166 226 168 243" stroke="#e8d49a" stroke-width=".9" fill="none" opacity=".8"/>`;
b+=`<ellipse cx="170" cy="247" rx="8" ry="3" fill="#a5675b"/><ellipse cx="170" cy="246.4" rx="5.4" ry="1.6" fill="#d9a597"/><path d="M164 206Q162 226 165 240" stroke="#fff" stroke-width="1.4" opacity=".45" fill="none"/>`;
// mikrop yolları (oklar)
const ok=(dd,ux,uy,a)=>`<path d="${dd}" fill="none" stroke="#2f8f3a" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M${ux} ${uy}l${f(Math.cos(a+2.6)*6)} ${f(Math.sin(a+2.6)*6)}l${f(Math.cos(a-2.6)*6-Math.cos(a+2.6)*6)} ${f(Math.sin(a-2.6)*6-Math.sin(a+2.6)*6)}Z" fill="#2f8f3a"/>`;
b+=ok('M156 192Q144 166 128 144',128,144,Math.atan2(-22,-16));
b+=ok('M186 194Q224 186 252 170Q266 158 270 146',270,146,Math.atan2(-12,4));
b+=ok('M176 174Q184 166 194 160',194,160,Math.atan2(-6,10));
b+=et(1,140,236,163,232)+et(2,206,224,176,194)+et(3,150,128,140,152)+et(4,78,66,90,120)+et(5,240,206,226,172)+et(6,234,118,236,150)+et(7,206,128,196,166)+et(8,182,32,180,88)+et(9,98,226,100,186)+et(10,292,214,262,162);
return `<svg viewBox="0 0 340 272" role="img" aria-label="Yeni doğan buzağının göbek kordonu ve içerideki bağlantıları: göbek toplardamarı karaciğere, iki göbek atardamarı idrar kesesinin iki yanından iç kalça atardamarlarına, urakus idrar kesesine gider; oklar mikrobun izleyebileceği yolları gösterir"><defs>${d}</defs>${b}</svg>`};
