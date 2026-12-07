const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// Sığırın loplu böbreği (sol yarı dış yüz, sağ yarı kesit) ve idrar yolu; küçük çizimde erkekte S kıvrımı
module.exports=function(){tohum(83);const P='bobrek-';let d='',b='';
d+=grad(P+'lop','r',[[0,'#c0685a'],[.55,'#93392f'],[1,'#5a1c17']],{cx:.42,cy:.36,r:.7});
d+=grad(P+'dis','r',[[0,'#a9564a'],[.7,'#7c2c25'],[1,'#4e1511']],{cx:.4,cy:.35,r:.8});
d+=grad(P+'kor','r',[[0,'#e0a58f'],[.7,'#c9836c'],[1,'#a8614d']],{cx:.5,cy:.45,r:.7});
d+=grad(P+'pir','l',[[0,'#6f1d22'],[1,'#b0464a']]);
d+=grad(P+'ke','r',[[0,'#f6dcd6'],[.6,'#e7aea6'],[1,'#c27c74']],{cx:.38,cy:.32,r:.8});
d+=grad(P+'id','r',[[0,'#f4dc94',.55],[1,'#f4dc94',0]],{cx:.45,cy:.5,r:.5});
d+=grad(P+'h','r',[[0,'#fff',.55],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
d+=benek(P+'b',.8,2,.12,21);
const cx=152,cy=86,ax=108,ay=60;
const E=(a,k)=>[cx+Math.cos(a)*ax*k,cy+Math.sin(a)*ay*k];
// loplu dış çizgi: tepe / oluk dönüşümlü, alt ortada böbrek kapısı (hilus)
const n=13,dp=[];for(let i=0;i<n*2;i++){const a=Math.PI*2*i/(n*2)-Math.PI/2;let k=i%2?.95:1+R()*.025;const ha=Math.abs(Math.atan2(Math.sin(a-Math.PI/2),Math.cos(a-Math.PI/2)));if(ha<.2)k=.8;dp.push(E(a,k))}
const dis=egri(dp);
b+=`<ellipse cx="${cx}" cy="${cy+66}" rx="104" ry="6" fill="#000" opacity=".1"/>`;
// böbrek atardamarı ve toplardamarı (kapıdan aorta / arka ana toplardamara)
b+=`<path d="M148 140Q112 152 66 166" fill="none" stroke="#2c315a" stroke-width="10.5"/><path d="M148 140Q112 152 66 166" fill="none" stroke="#5a6294" stroke-width="8.5"/><path d="M148 140Q112 152 66 166" fill="none" stroke="#a3aad0" stroke-width="1.4" opacity=".6" transform="translate(0 -2)"/><ellipse cx="66" cy="166" rx="2.6" ry="5" fill="#262a4c" transform="rotate(-18 66 166)"/>`;
b+=`<path d="M146 134Q108 136 54 140" fill="none" stroke="#7b1a20" stroke-width="7"/><path d="M146 134Q108 136 54 140" fill="none" stroke="#c9474c" stroke-width="5.2"/><path d="M146 134Q108 136 54 140" fill="none" stroke="#f29a96" stroke-width="1" opacity=".6" transform="translate(0 -1.4)"/><ellipse cx="54" cy="140" rx="2" ry="3.6" fill="#6d1a20"/>`;
// idrar borusu (kapıdan keseye, kıvrımlı, eğik giriş)
const ur=[[156,144],[164,164],[176,180],[196,192],[214,204]];
b+=`<path d="${egri(ur,false)}" fill="none" stroke="#b58479" stroke-width="7" stroke-linecap="round"/><path d="${egri(ur,false)}" fill="none" stroke="#efd3c9" stroke-width="5" stroke-linecap="round"/><path d="${egri(ur,false)}" fill="none" stroke="#fff" stroke-width="1" opacity=".6" transform="translate(-1 -1)"/>`;
b+=`<ellipse cx="170" cy="173" rx="4.5" ry="3.6" fill="#efd3c9" stroke="#b58479" stroke-width=".8"/>`;
// böbrek dış yüzü (koyu kırmızı-kahve) + lop tümsekleri
b+=`<path d="${dis}" fill="url(#${P}dis)" filter="url(#${P}b)"/>`;
let lp='';const lps=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=48+c*20+(r%2)*10+(R()-.5)*5,y=34+r*24+(R()-.5)*5;lps.push([x,y,14+R()*3,12+R()*3,(R()-.5)*.8])}
for(const [x,y,rx,ry,a] of lps)lp+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(a*57)} ${f(x)} ${f(y)})" fill="url(#${P}lop)" stroke="#3e0f0c" stroke-width=".9"/><ellipse cx="${f(x-rx*.3)}" cy="${f(y-ry*.35)}" rx="${f(rx*.35)}" ry="${f(ry*.18)}" transform="rotate(-20 ${f(x)} ${f(y)})" fill="#fff" opacity=".22"/>`;
// kapı yağı
lp+=`<path d="${egri([[132,128],[148,120],[166,126],[170,142],[150,150],[132,144]])}" fill="#f1dc9f" stroke="#d9bd73" stroke-width=".7"/>`;
b+=`<clipPath id="${P}cd"><path d="${dis}"/></clipPath><clipPath id="${P}sl"><rect x="0" y="0" width="${cx}" height="200"/></clipPath><clipPath id="${P}sg"><rect x="${cx}" y="0" width="200" height="200"/></clipPath>`;
b+=`<g clip-path="url(#${P}cd)"><g clip-path="url(#${P}sl)">${lp}</g></g>`;
// kesit yarısı: kabuk (korteks) zemini, piramitler, kolonlar, kadehler
const KC=[166,92];let ks=`<rect x="${cx}" y="0" width="200" height="200" fill="url(#${P}kor)"/>`;
for(let i=0;i<260;i++)ks+=`<circle cx="${f(cx+R()*112)}" cy="${f(22+R()*130)}" r=".55" fill="${R()<.5?'#a14f3e':'#f2c3b1'}" opacity=".6"/>`;
const L=[-1.35,-.92,-.5,-.08,.34,.76,1.18];const kad=[];
for(const a of L){const w=.19;const b1=E(a-w,.82),b2=E(a+w,.82),bm=E(a,.86),ap=[KC[0]+(E(a,.82)[0]-KC[0])*.4,KC[1]+(E(a,.82)[1]-KC[1])*.4];
 ks+=`<path d="M${f(b1[0])} ${f(b1[1])}Q${f(bm[0])} ${f(bm[1])} ${f(b2[0])} ${f(b2[1])}L${f(ap[0])} ${f(ap[1])}Z" fill="url(#${P}pir)" stroke="#5e1a1e" stroke-width=".6"/>`;
 for(let j=1;j<8;j++){const t=j/8,q=E(a-w+2*w*t,.8);ks+=`<path d="M${f(q[0])} ${f(q[1])}L${f(ap[0]+(q[0]-ap[0])*.18)} ${f(ap[1]+(q[1]-ap[1])*.18)}" stroke="#d27a72" stroke-width=".55" opacity=".6"/>`}
 kad.push(ap)}
// böbrek sinüs yağı ve kadehler → idrar borusu dalları
ks+=`<path d="${egri([[156,84],[170,88],[178,102],[172,124],[158,138],[154,110]])}" fill="#f1dc9f" opacity=".9"/>`;
for(const [x,y] of kad){const dx=x-KC[0],dy=y-KC[1],L2=Math.hypot(dx,dy),u=[dx/L2,dy/L2];
 ks+=`<path d="M${f(x+u[1]*5)} ${f(y-u[0]*5)}Q${f(x-u[0]*6)} ${f(y-u[1]*6)} ${f(x-u[1]*5)} ${f(y+u[0]*5)}" fill="#f6ead8" stroke="#c9a98a" stroke-width=".8"/>`;
 ks+=`<path d="${egri([[x-u[0]*3,y-u[1]*3],[KC[0]-4,KC[1]+14],[156,142]],false)}" fill="none" stroke="#c9a98a" stroke-width="3.6" stroke-linecap="round"/><path d="${egri([[x-u[0]*3,y-u[1]*3],[KC[0]-4,KC[1]+14],[156,142]],false)}" fill="none" stroke="#f6ead8" stroke-width="2.2" stroke-linecap="round"/>`}
// kesitte dallanan atar/toplardamar (yay damarları kabuk-piramit sınırında)
for(const a of L.slice(0,-1)){const q=E(a+.21,.76);ks+=damar([[156,132],[KC[0]+(q[0]-KC[0])*.5,KC[1]+(q[1]-KC[1])*.5+4],q],'#b3343b',.8)}
ks+=`<path d="${dis}" fill="url(#${P}h)" opacity=".2"/>`;
b+=`<g clip-path="url(#${P}cd)"><g clip-path="url(#${P}sg)">${ks}</g></g>`;
// kesik yüz kenarı + dış çizgi
b+=`<path d="M${cx} ${cy-ay-2}L${cx} 146" stroke="#f3cdbf" stroke-width="1.4" opacity=".8"/><path d="${dis}" fill="none" stroke="#3e0f0c" stroke-width="1.2"/>`;
// idrar kesesi (mesane): pembe, kaslı duvar, içinden sarı idrar seçilir
const ke=egri([[204,212],[226,196],[256,194],[278,206],[290,222],[284,238],[262,250],[232,252],[208,240]]);
b+=`<path d="${ke}" fill="url(#${P}ke)" filter="url(#${P}b)"/><path d="${ke}" fill="url(#${P}id)"/>`;
for(let i=0;i<7;i++)b+=`<path d="M${212+i*10} ${206-Math.sin(i/6*3)*8}q${4+R()*4} 20 ${-2+R()*6} ${40-Math.abs(i-3)*3}" fill="none" stroke="#c5857d" stroke-width=".7" opacity=".7"/>`;
b+=damar([[226,200],[236,214],[232,230]],'#b3343b',.8)+damar([[256,198],[250,214],[258,232]],'#4d5488',.8);
b+=`<path d="${ke}" fill="none" stroke="#a35d55" stroke-width="1.1"/><ellipse cx="236" cy="208" rx="16" ry="4" transform="rotate(-10 236 208)" fill="#fff" opacity=".35"/>`;
// idrar kanalı (keseden dışarı)
b+=`<path d="M286 226Q306 232 326 240" fill="none" stroke="#a35d55" stroke-width="7.5" stroke-linecap="round"/><path d="M286 226Q306 232 326 240" fill="none" stroke="#e7aea6" stroke-width="5.5" stroke-linecap="round"/><path d="M288 224Q306 230 324 237" fill="none" stroke="#fff" stroke-width=".9" opacity=".6"/>`;
// küçük çizim: erkekte S kıvrımı (penis içinde idrar kanalı, taş)
b+=`<rect x="14" y="200" width="104" height="70" rx="8" fill="#fff" stroke="#b9aaa0" stroke-width="1"/>`;
const sk=[[30,218],[46,222],[60,236],[70,250],[84,254],[96,244],[96,230],[104,222],[112,224]];
b+=`<ellipse cx="26" cy="218" rx="9" ry="7" fill="url(#${P}ke)" stroke="#a35d55" stroke-width=".8"/>`;
b+=`<path d="${egri(sk,false)}" fill="none" stroke="#a5655b" stroke-width="7.5" stroke-linecap="round"/><path d="${egri(sk,false)}" fill="none" stroke="#dc9c90" stroke-width="5.8" stroke-linecap="round"/><path d="${egri(sk,false)}" fill="none" stroke="#f4dc94" stroke-width="1.3"/>`;
b+=`<circle cx="70" cy="249" r="1.8" fill="#f3ead6" stroke="#9c8a6a" stroke-width=".5"/><circle cx="66.5" cy="246" r="1.2" fill="#f3ead6" stroke="#9c8a6a" stroke-width=".4"/><circle cx="70" cy="249" r="8" fill="none" stroke="#d9363e" stroke-width=".9" stroke-dasharray="2 1.6"/>`;
b+=`<text class="yz" x="72" y="214">erkekte</text>`;
// parlamalar
b+=`<ellipse cx="92" cy="60" rx="26" ry="4" transform="rotate(-14 92 60)" fill="#fff" opacity=".16"/>`;
b+=`<text class="yz" x="268" y="152">kesit</text>`;
b+=et(1,22,48,64,62)+et(2,252,16,214,40)+et(3,306,64,226,78)+et(4,306,108,192,100)+et(5,26,128,58,140)+et(6,30,172,72,164)+et(7,140,200,170,174)+et(8,210,272,236,236)+et(9,316,206,312,236)+et(10,132,250,92,248);
return `<svg viewBox="0 0 340 284" role="img" aria-label="Sığırın loplu böbreği ve idrar yolu: loplu dış yüz, kesitte dış kabuk, piramitler, idrar toplama kadehleri, böbrek atardamarı ve toplardamarı, idrar borusu, idrar kesesi, idrar kanalı; küçük çizimde erkekte S kıvrımı"><defs>${d}</defs>${b}</svg>`};
