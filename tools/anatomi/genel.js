const {R,tohum,f,grad,benek,egri,damar}=require('./lib');
module.exports=function(){tohum(41);const P='genel-';let d='',b='';
d+=grad(P+'v','l',[[0,'#f3e6d8'],[.6,'#e6d1bc'],[1,'#c9ab90']]);d+=grad(P+'a','l',[[0,'#cdb49b'],[1,'#a98b72']]);
d+=benek(P+'t',.9,2,.06,9);
const O={beyin:['#f0c5bd','#c9867c'],solunum:['#f4b3b8','#d06c7a'],kalp:['#e0505a','#8e1d28'],karaciger:['#a8473b','#5e1c16'],iskembe:['#e8c4b0','#b98370'],borkenek:['#dba996','#a86e5c'],kirkbayir:['#cf9c88','#97624f'],sirden:['#f0a49d','#c05a5c'],bagirsak:['#f2bba4','#c97b66'],bobrek:['#b5574c','#6e241e'],ureme:['#f2bcc6','#c97a8c'],meme:['#f6d2c8','#d39486']};
for(const k in O)d+=grad(P+k,'r',[[0,O[k][0]],[1,O[k][1]]],{cx:.38,cy:.3,r:.85});
b+=`<ellipse cx="200" cy="236" rx="150" ry="5" fill="#000" opacity=".12"/>`;
// uzak bacaklar
b+=`<path d="${egri([[150,170],[156,200],[154,226],[152,233],[164,233],[166,206],[170,176]])}" fill="url(#${P}a)"/><path d="${egri([[306,172],[318,200],[316,228],[316,233],[328,233],[330,204],[322,170]])}" fill="url(#${P}a)"/>`;
// gövde silueti
const g=egri([[40,110],[42,96],[56,78],[74,64],[94,54],[110,58],[124,68],[150,64],[190,64],[240,66],[290,66],[318,72],[334,92],[338,130],[334,166],[328,196],[332,230],[318,234],[314,204],[304,176],[284,184],[240,188],[200,188],[160,182],[146,190],[146,230],[132,234],[128,200],[120,170],[112,148],[96,128],[74,120],[52,118]]);
b+=`<path d="${g}" fill="url(#${P}v)" filter="url(#${P}t)"/><path d="${g}" fill="none" stroke="#7a6452" stroke-width="1.6" stroke-linejoin="round"/>`;
// kulak, boynuz, kuyruk, göz, burun
b+=`<path d="M104 58q16-6 26 2q-12 8-24 4z" fill="#d9bfa6" stroke="#7a6452" stroke-width="1.2"/><path d="M94 54q2-12 10-16q-2 10-4 16z" fill="#efe6d6" stroke="#7a6452" stroke-width="1"/>`;
b+=`<path d="M326 76q14 30 12 96" fill="none" stroke="#7a6452" stroke-width="2" stroke-linecap="round"/><path d="M338 170q-6 10 0 22q7-10 0-22z" fill="#5d4a3a"/>`;
b+=`<ellipse cx="74" cy="84" rx="3.4" ry="2.6" fill="#2e2620"/><circle cx="73" cy="83" r=".9" fill="#fff"/><path d="M44 104l5 2M52 118c6 0 10-2 13-5" stroke="#7a6452" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
// tırnaklar
for(const x of [132,146,318,332])0;b+=`<path d="M130 228h18v6h-18zM316 228h18v6h-18z" fill="#4a3a2e"/><path d="M150 228h14v5h-14zM314 228h14v5h-14z" fill="#3a2d24" opacity=".7"/>`;
// yemek borusu ve soluk borusu (yarı saydam)
b+=`<path d="M62 104C90 96 120 92 146 96" stroke="#d98b8b" stroke-width="3" fill="none" opacity=".75"/><path d="M60 110C96 110 140 118 184 140" stroke="#c96d64" stroke-width="3.5" fill="none" opacity=".75"/>`;
// organlar (dokunulan alanlar aynı yerlerde)
const A={beyin:"M82 62c8-4 18-2 20 5 0 7-8 11-16 9-7-2-9-10-4-14z",solunum:"M142 92c14-10 36-10 48 2 8 10 4 26-10 32-16 6-36 0-42-12-4-8-2-16 4-22z",kalp:"M140 128c6-6 16-4 20 2 3 8-2 18-10 22-8-4-14-14-10-24z",karaciger:"M194 96c10-4 20 0 22 8 2 10-6 20-16 20-8-2-12-18-6-28z",iskembe:"M216 84c22-12 54-10 68 6 10 14 8 40-6 54-16 14-46 14-62 0-16-14-16-46 0-60z",borkenek:"M180 136c8-6 20-4 24 4 2 10-6 18-16 18-10-2-14-14-8-22z",kirkbayir:"M206 140c8-4 18 0 20 8 0 10-10 16-18 12-8-4-8-14-2-20z",sirden:"M196 164c14-6 44-8 62-2 6 4 2 12-8 12-18 2-42 2-54-2-4-2-4-6 0-8z",bagirsak:"M292 112c12-4 22 4 24 16 2 14-8 24-20 24-10 0-16-10-14-22 0-8 4-16 10-18z",bobrek:"M272 76c8-4 20-2 22 6 0 8-10 12-18 10-8-2-10-12-4-16z",ureme:"M306 86c8-5 17-1 19 6 1 8-4 14-12 14-9 0-13-13-7-20z",meme:"M266 172c-1 14 12 24 30 20 9-3 13-10 12-20-12 4-28 4-42 0z"};
let org='';for(const k in A)org+=`<path data-an="${k}" d="${A[k]}" fill="url(#${P}${k})" stroke="${O[k][1]}" stroke-width="1"/>`;
b+=`<g class="an-org2">${org}</g>`;
// organ ayrıntıları (dokunmayı engellemez)
let ay='';
ay+=`<path d="M86 64q4 4 0 8M92 62q3 5-1 10M98 64q2 4-1 8" stroke="#b56f67" stroke-width=".7" fill="none"/>`;
for(let i=0;i<22;i++){const x=148+R()*36,y=96+R()*26;ay+=`<path d="M${f(x)} ${f(y)}l${f(3+R()*3)} ${f(R()*2-1)}" stroke="#c56676" stroke-width=".5" opacity=".6"/>`}
ay+=`<path d="M146 132q6 6 4 16" stroke="#f0d08a" stroke-width="1.4" fill="none"/><path d="M144 126q-4-12 2-22M152 126q4-12 14-18" stroke="#c0303a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
ay+=`<path d="M220 112c18 6 44 6 60-4" stroke="#f3dca2" stroke-width="3" fill="none"/><path d="M220 112c18 6 44 6 60-4" stroke="#b3343b" stroke-width=".8" fill="none"/><path d="M226 100c14-8 40-8 52 4M224 124c16 8 42 8 56-2" stroke="#a86e5c" stroke-width=".7" fill="none"/>`;
let hp='';for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=184+c*5+(r%2)*2.5,y=140+r*4.4;hp+=`<circle cx="${f(x)}" cy="${f(y)}" r="2" fill="none" stroke="#7d4a3a" stroke-width=".5"/>`}ay+=hp;
for(let i=0;i<5;i++)ay+=`<path d="M${210+i*3} 146q2 6 0 12" stroke="#7a4b3a" stroke-width=".6" fill="none"/>`;
for(let i=0;i<9;i++)ay+=`<path d="M${202+i*6} 164q2 3 0 7" stroke="#a0444b" stroke-width=".7" fill="none"/>`;
ay+=`<path d="M296 122c7-2 12 3 10 9-3 5-10 4-10-2M290 136c7 2 14 0 18-5M300 118c4 6 10 6 12 0" stroke="#b56a55" stroke-width=".9" fill="none"/>`;
ay+=`<path d="M282 80q-4 3 0 6" stroke="#f1d6a0" stroke-width="1.6" fill="none"/>`;
ay+=`<path d="M276 192v9M286 194v9M296 193v8" stroke="#c98b7e" stroke-width="2.6" stroke-linecap="round"/>`;
// parlamalar
for(const [x,y,rx] of [[244,92,16],[160,100,10],[300,120,6],[208,102,5]])ay+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx/3}" fill="#fff" opacity=".35" transform="rotate(-15 ${x} ${y})"/>`;
b+=`<g style="pointer-events:none">${ay}</g>`;
return {d,b}};
