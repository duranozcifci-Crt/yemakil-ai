const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Sığır kalbi — önden kesit (izleyicinin solu kalbin sağı)
module.exports=function(){tohum(41);const P='kalp-';let d='',b='';
d+=grad(P+'ep','r',[[0,'#d8716a'],[.55,'#a8403d'],[1,'#6a1d20']],{cx:.4,cy:.32,r:.85});   // dış yüz (epikard altı kas)
d+=grad(P+'kes','r',[[0,'#c95a52'],[.6,'#a63a38'],[1,'#7c2427']],{cx:.5,cy:.45,r:.7});    // kesik kas yüzü
d+=grad(P+'kir','r',[[0,'#aeb2cb'],[.6,'#868cad'],[1,'#5d6389']],{cx:.4,cy:.35,r:.8});   // kirli kan boşluğu
d+=grad(P+'tem','r',[[0,'#f6b7b2'],[.6,'#e2827f'],[1,'#c25a5c']],{cx:.4,cy:.35,r:.8});   // temiz kan boşluğu
d+=grad(P+'ao','l',[[0,'#7f1e25'],[.35,'#c9474c'],[.6,'#e47a78'],[1,'#8e2329']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'ve','l',[[0,'#343a66'],[.4,'#5d6596'],[.65,'#8189b5'],[1,'#3a4170']],{x1:0,y1:0,x2:1,y2:0});
d+=grad(P+'aoY','l',[[0,'#8e2329'],[.4,'#d9605f'],[.65,'#c9474c'],[1,'#7f1e25']]);
d+=grad(P+'veY','l',[[0,'#3a4170'],[.4,'#7b83b0'],[.65,'#5d6596'],[1,'#343a66']]);
d+=grad(P+'h','r',[[0,'#fff',.55],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.6,2,.12,9);
const govde=egri([[106,116],[124,94],[156,94],[184,104],[214,94],[252,96],[278,114],[286,150],[270,196],[238,232],[196,254],[168,244],[136,216],[110,182],[98,148]]);
const kesit=egri([[114,118],[128,102],[156,102],[184,112],[214,102],[250,104],[272,120],[278,150],[262,192],[232,226],[196,244],[172,236],[142,212],[118,180],[106,148]]);
// gölge
b+=`<ellipse cx="190" cy="254" rx="100" ry="6" fill="#000" opacity=".13"/>`;
// kalp zarı (perikard): yarı saydam torba, alt solda kıvrılmış kenar
const zar=egri([[92,112],[112,82],[160,80],[210,80],[262,84],[294,110],[300,152],[282,204],[244,242],[196,262],[156,252],[118,222],[94,186],[84,148]]);
b+=`<path d="${zar}" fill="#eef0f2" opacity=".55" stroke="#b7b0a6" stroke-width="1.4"/><path d="${zar}" fill="none" stroke="#fff" stroke-width="3" opacity=".5" stroke-dasharray="40 30"/>`;
b+=`<path d="M100 214Q118 236 150 250Q128 254 108 240Q96 228 100 214Z" fill="#e5e1da" stroke="#a89f94" stroke-width=".9"/><path d="M104 220Q122 238 146 248" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>`;
// akciğer atardamarının sağ dalı (aortun arkasından geçer)
b+=`<path d="M170 94Q210 74 262 82" fill="none" stroke="url(#${P}veY)" stroke-width="12" stroke-linecap="round"/>`;
// ön ana toplardamar (üstten) ve arka ana toplardamar (alttan)
b+=`<rect x="111.5" y="12" width="17" height="100" fill="url(#${P}ve)"/><ellipse cx="120" cy="12" rx="8.5" ry="3" fill="#2b2f52"/>`;
b+=`<path d="M86 250L86 150Q86 126 110 126" fill="none" stroke="url(#${P}ve)" stroke-width="16"/><ellipse cx="86" cy="250" rx="8" ry="3" fill="#2b2f52"/>`;
// akciğer toplardamarları (sağdan sol kulakçığa)
for(const y of [104,124]){b+=`<path d="M302 ${y-4}Q284 ${y} 262 ${y+10}" fill="none" stroke="url(#${P}aoY)" stroke-width="9" stroke-linecap="round"/><ellipse cx="302" cy="${y-4}" rx="2.5" ry="4.5" fill="#6d1a20"/>`}
// kalp gövdesi: dış yüz
b+=`<path d="${govde}" fill="url(#${P}ep)" filter="url(#${P}b)"/><path d="${govde}" fill="none" stroke="#5e1b1d" stroke-width="1.2"/>`;
// kesik yüz
b+=`<path d="${kesit}" fill="url(#${P}kes)"/>`;
// kas lifleri (kesitte ince eğri çizgiler)
let lf='';for(let i=0;i<46;i++){const x=104+R()*180,y=100+R()*150,a=-.6+R()*1.2;lf+=`<path d="M${f(x)} ${f(y)}q${f(6*Math.cos(a))} ${f(3+R()*3)} ${f(14*Math.cos(a))} ${f(14*Math.sin(a))}" fill="none" stroke="#6f1c20" stroke-width=".6" opacity=".45"/>`}
b+=`<clipPath id="${P}ck"><path d="${kesit}"/></clipPath><g clip-path="url(#${P}ck)">${lf}</g>`;
// koroner oluk yağı (kesitte iki yanda kama) + damar kesitleri
const kama=(x,y,s)=>`<path d="M${x} ${y-9}Q${x+s*14} ${y} ${x} ${y+9}Z" fill="#f1dc9f" stroke="#d9bd73" stroke-width=".7"/><circle cx="${x+s*4}" cy="${y-2}" r="2.4" fill="#b3343b" stroke="#7b1a20" stroke-width=".5"/><circle cx="${x+s*5}" cy="${y+3.5}" r="2.8" fill="#4d5488" stroke="#2f3563" stroke-width=".5"/>`;
b+=kama(105,152,1)+kama(279,150,-1);
// epikard altı yağ şeridi (sivri uca doğru, ara oluk) — dış kenarda ince
// odacıklar
const SK=egri([[118,120],[132,106],[152,110],[160,126],[156,144],[136,148],[120,140]]);         // sağ kulakçık
const SKr=egri([[120,160],[150,155],[172,160],[178,178],[176,206],[170,228],[158,222],[136,198],[122,178]]); // sağ karıncık
const SLK=egri([[206,114],[232,108],[258,114],[268,128],[256,142],[228,144],[208,134]]);         // sol kulakçık
const SLKr=egri([[202,158],[226,155],[246,163],[246,190],[232,216],[208,232],[198,212],[194,184]]);  // sol karıncık
const oda=(p,g)=>`<path d="${p}" fill="url(#${P}${g})" stroke="#f0c9c2" stroke-width="1.4"/><path d="${p}" fill="url(#${P}h)" opacity=".35"/>`;
b+=oda(SK,'kir')+oda(SKr,'kir')+oda(SLK,'tem')+oda(SLKr,'tem');
// kas kirişçikleri (karıncık duvarında trabekül)
const trab=(pts,c)=>pts.map(p=>`<path d="M${p[0]} ${p[1]}q${p[2]} ${p[3]} ${p[4]} ${p[5]}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`).join('');
b+=trab([[126,180,4,6,10,14],[134,198,5,4,10,10],[146,212,4,3,10,6],[172,176,-3,10,-2,22],[170,206,-4,6,-3,14]],'#9b3c3d');
b+=trab([[244,172,-4,8,-6,16],[240,196,-5,6,-10,12],[226,214,-5,4,-12,6],[198,192,4,8,4,18]],'#a8403f');
// meme kasları (papiller) + kirişler (chordae) → kapakçıklar
b+=`<path d="M156 222Q150 206 156 196Q162 206 162 222Z" fill="#b14745"/><path d="M226 216Q218 198 226 186Q234 198 232 214Z" fill="#b14745"/>`;
b+=`<path d="M156 197L144 162M157 197L156 163M158 198L168 162M226 187L214 162M227 187L228 162M228 188L240 163" fill="none" stroke="#f6efe6" stroke-width=".7"/>`;
// kapakçıklar: üç/iki uçlu (kulakçık–karıncık) ve cep (atardamar çıkışı)
const kap=(x,y,w)=>`<path d="M${x-w} ${y}Q${x-w*.6} ${y+12} ${x-w*.15} ${y+10}L${x-w*.05} ${y}Z" fill="#f6eee6" stroke="#c9b6aa" stroke-width=".6" opacity=".95"/><path d="M${x+w} ${y}Q${x+w*.6} ${y+12} ${x+w*.15} ${y+10}L${x+w*.05} ${y}Z" fill="#f6eee6" stroke="#c9b6aa" stroke-width=".6" opacity=".95"/>`;
// fibröz halka (kulakçık-karıncık sınırı)
b+=`<path d="M112 152Q150 150 188 150Q230 150 276 150" fill="none" stroke="#efe2d6" stroke-width="3.2" opacity=".85"/>`;
b+=kap(156,152,13)+kap(228,152,14);
// atardamar çıkışları: sol karıncıktan aort, sağ karıncıktan akciğer atardamarı
b+=`<path d="M184 110L180 158L204 158L204 110Z" fill="url(#${P}tem)" opacity=".9"/>`;
// aort kavsi
b+=`<path d="M192 118C190 96 186 66 206 52C226 38 262 40 302 60" fill="none" stroke="url(#${P}aoY)" stroke-width="22"/>`;
b+=`<path d="M192 118C190 96 186 66 206 52C226 38 262 40 302 60" fill="none" stroke="#fff" stroke-width="2" opacity=".28" transform="translate(-4 -3)"/>`;
b+=`<ellipse cx="302" cy="60" rx="4" ry="10.5" transform="rotate(26 302 60)" fill="#6d1a20" stroke="#c9474c" stroke-width="1.2"/>`;
b+=`<path d="M218 44L222 14" stroke="url(#${P}ao)" stroke-width="11"/><ellipse cx="222" cy="14" rx="5.5" ry="2.2" fill="#6d1a20"/>`;
// aort cep kapakçıkları
b+=`<path d="M184 124q5 7 10 0q5 7 10 0" fill="#f6eee6" stroke="#c9b6aa" stroke-width=".6"/>`;
// akciğer atardamarı gövdesi + sol dal
b+=`<path d="M171 150L170 96Q166 84 146 82L98 80" fill="none" stroke="url(#${P}ve)" stroke-width="18" stroke-linejoin="round"/>`;
b+=`<path d="M169 146L170 96Q166 84 146 82L98 80" fill="none" stroke="#fff" stroke-width="1.6" opacity=".25" transform="translate(-4 -2)"/>`;
b+=`<ellipse cx="98" cy="80" rx="3" ry="6.5" fill="#262a4c"/>`;
b+=`<path d="M163 140q4 6 8 0q4 6 8 0" fill="#f6eee6" stroke="#c9b6aa" stroke-width=".6"/>`;
// kan akış okları
const ok=(x,y,a,c)=>`<path d="M${x} ${y}l-3.4 -6.5l6.8 0z" transform="rotate(${a} ${x} ${y})" fill="${c}" opacity=".9"/>`;
b+=ok(120,60,0,'#fff')+ok(86,190,180,'#fff')+ok(138,134,0,'#e9ecf7')+ok(150,190,0,'#e9ecf7')+ok(170,112,180,'#fff')+ok(120,81,90,'#fff')+ok(236,84,-80,'#fff');
b+=ok(280,111,95,'#fff')+ok(238,132,0,'#ffe6e4')+ok(220,196,0,'#ffe6e4')+ok(192,90,180,'#fff')+ok(270,48,-65,'#fff');
// parlama
b+=`<ellipse cx="150" cy="104" rx="20" ry="4" transform="rotate(-8 150 104)" fill="#fff" opacity=".25"/><ellipse cx="258" cy="112" rx="14" ry="3" transform="rotate(24 258 112)" fill="#fff" opacity=".22"/>`;
b+=`<text class="yz" x="292" y="254">kesit</text>`;
b+=`<path class="kl" d="M26 124L113 44"/><circle class="klu" cx="113" cy="44" r="1.6"/>`;
b+=et(1,144,22,138,124)+et(2,26,202,140,190)+et(3,322,144,252,128)+et(4,322,204,226,200)+et(5,322,170,236,156)+et(6,320,30,288,52)+et(7,26,64,104,79)+et(8,26,124,80,150)+et(9,320,100,296,104)+et(10,62,248,112,232);
return `<svg viewBox="0 0 340 262" role="img" aria-label="Sığır kalbinin önden kesiti: sağ ve sol kulakçık, sağ ve sol karıncık, kapakçıklar, aort, akciğer atardamarı, ana toplardamarlar, akciğer toplardamarları ve kalp zarı; oklar kanın akış yönünü gösterir"><defs>${d}</defs>${b}</svg>`};
