const {R,tohum,f,grad,benek,et,egri,damar}=require('./lib');
// yoğun Catmull-Rom noktaları
function cr(P,n=8){const o=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(i-1,0)],p1=P[i],p2=P[i+1],p3=P[Math.min(i+2,P.length-1)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}o.push(P[P.length-1]);return o}
// genişliği değişen boru kontur
function kontur(C,wf){const L=[],Rr=[];for(let i=0;i<C.length;i++){const a=C[Math.max(i-1,0)],c=C[Math.min(i+1,C.length-1)];let dx=c[0]-a[0],dy=c[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=wf(i/(C.length-1))/2;L.push([C[i][0]-dy*w,C[i][1]+dx*w]);Rr.push([C[i][0]+dy*w,C[i][1]-dx*w])}
 const pts=L.concat(Rr.reverse());return 'M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z'}
module.exports=function(){tohum(57);const P='ureme-';let d='',b='';
d+=grad(P+'u','r',[[0,'#fbd7d3'],[.55,'#ee9fa4'],[1,'#b85a66']],{cx:.4,cy:.3,r:.85});
d+=grad(P+'u2','r',[[0,'#e9a0a3'],[1,'#a24f5a']],{cx:.4,cy:.3,r:.85});
d+=grad(P+'m','l',[[0,'#d46c78'],[1,'#a8404f']]);
d+=grad(P+'c','l',[[0,'#f4dcd6'],[.5,'#e6bfb7'],[1,'#c99189']]);
d+=grad(P+'r','l',[[0,'#d9a08f'],[.5,'#c78573'],[1,'#9c5e50']]);
d+=grad(P+'v','l',[[0,'#f3b3b3'],[1,'#d97d84']]);
d+=grad(P+'k','r',[[0,'#fbf1ec'],[.6,'#f0d2c8'],[1,'#cf9f93']],{cx:.38,cy:.3,r:.85});
d+=grad(P+'o','r',[[0,'#fbf0e4'],[.6,'#ead4c0'],[1,'#c4a58c']],{cx:.38,cy:.3,r:.8});
d+=grad(P+'f','r',[[0,'#ffffff',.95],[.6,'#d8e8f0',.85],[1,'#9fbccc',.9]],{cx:.35,cy:.3,r:.8});
d+=grad(P+'y','r',[[0,'#ffd36b'],[.6,'#f0a83a'],[1,'#c67a22']],{cx:.4,cy:.35,r:.8});
d+=benek(P+'b',.45,2,.09,4);
b+=`<ellipse cx="180" cy="232" rx="120" ry="5" fill="#000" opacity=".1"/>`;
// düz bağırsak
const rek=`M40 30Q180 20 334 30L334 58Q180 50 40 58Z`;
b+=`<path d="${rek}" fill="url(#${P}r)" filter="url(#${P}b)" stroke="#87503f" stroke-width="1"/>`;for(let i=0;i<4;i++)b+=`<path d="M44 ${36+i*6}Q180 ${f(27+i*6.6)} 332 ${36+i*6}" fill="none" stroke="#a96c5c" stroke-width=".7" opacity=".55"/>`;
b+=`<path d="M48 34Q180 25 330 34" stroke="#fff" stroke-width="2" opacity=".3" fill="none"/><path d="M40 30Q34 44 40 58" fill="#a66a5a" stroke="#87503f"/>`;
// geniş bağ (yarı saydam)
// arkadaki boynuz
const hb=cr([[168,104],[138,88],[106,80],[80,82],[64,94],[60,110]]);
b+=`<path d="${kontur(hb,t=>20-6*t)}" fill="url(#${P}u2)" stroke="#8d4350" stroke-width=".9"/>`;
// idrar kesesi + idrar kanalı
b+=`<g transform="translate(-6 -12)"><path d="M288 172Q304 156 306 144" fill="none" stroke="#e8bdb2" stroke-width="5" stroke-linecap="round"/><path d="M288 172Q304 156 306 144" fill="none" stroke="#b98a7e" stroke-width="1"/>`;
const kese=egri([[220,176],[244,160],[276,158],[296,170],[294,192],[270,210],[238,212],[216,198]]);
b+=`<path d="${kese}" fill="url(#${P}k)" filter="url(#${P}b)" stroke="#b47f73" stroke-width="1.1"/>`+damar([[230,170],[250,180],[262,200]],'#b3343b',.7)+damar([[246,166],[262,174],[280,184]],'#4d5488',.6)+`<ellipse cx="244" cy="172" rx="14" ry="4" transform="rotate(-14 244 172)" fill="#fff" opacity=".45"/></g>`;
// döl yolu (kesit): dış duvar + mukoza
b+=`<path d="M214 92L332 88L332 134L214 128Z" fill="#e7a7a4" stroke="#9c5658" stroke-width="1"/><path d="M226 98L332 95L332 127L226 122Z" fill="url(#${P}v)"/>`;
for(let i=0;i<5;i++){const y=101+i*5;b+=`<path d="M228 ${y}Q280 ${y-2} 332 ${f(y-1.5)}" fill="none" stroke="#c76771" stroke-width=".9" opacity=".7"/><path d="M228 ${y+1.2}Q280 ${f(y-.8)} 332 ${f(y-.3)}" fill="none" stroke="#fbd3d0" stroke-width=".6" opacity=".7"/>`}
b+=`<ellipse cx="300" cy="126" rx="3.2" ry="1.6" fill="#7a2f38"/>`;
// rahim ağzı: dış kabuk + iç halkalar
b+=`<path d="M176 92Q200 86 222 90Q232 108 222 128Q200 134 176 128Z" fill="url(#${P}c)" stroke="#a8766d" stroke-width="1"/>`;
b+=`<path d="M220 94Q234 110 220 126" fill="#e9c7c0" stroke="#a8766d" stroke-width=".9"/>`;
let hl='';for(let i=0;i<5;i++){const x=182+i*8;hl+=`<path d="M${x} 97L${x+4} 109L${x+8} 97Z" fill="#f6e5e0" stroke="#b98a81" stroke-width=".6"/><path d="M${x+4} 123L${x+8} 111L${x+12} 123Z" fill="#f6e5e0" stroke="#b98a81" stroke-width=".6"/>`}
b+=`<path d="M180 97L222 97L222 123L180 123Z" fill="#d9a29a"/>${hl}<path d="M180 110L186 104L190 114L194 104L198 114L202 104L206 114L210 104L214 114L218 104L224 110" fill="none" stroke="#7a3a3c" stroke-width=".8"/>`;
// öndeki boynuz + rahim gövdesi
const hc=cr([[184,110],[150,108],[120,104],[90,100],[62,108],[44,132],[50,160],[72,176],[98,172],[108,158]]);
const dis=kontur(hc,t=>30-20*t);
b+=`<path d="${dis}" fill="url(#${P}u)" filter="url(#${P}b)" stroke="#8d4350" stroke-width="1.1"/>`;
// iç pencere: mukoza + düğmeler
const icK=kontur(hc.slice(0,Math.round(hc.length*.78)),t=>18-10*t);
b+=`<clipPath id="${P}p"><path d="${icK}"/></clipPath><path d="${icK}" fill="none" stroke="#7d2f3d" stroke-width="2.4"/><g clip-path="url(#${P}p)"><rect x="30" y="80" width="170" height="110" fill="url(#${P}m)"/>`;
for(let i=2;i<hc.length*.78-1;i+=3){const p=hc[i],q=hc[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]),w=(18-10*i/(hc.length*.78))/2;for(const s of [-.5,.5]){const x=p[0]-Math.sin(a)*w*s,y=p[1]+Math.cos(a)*w*s;b+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(1.9+w*.1)}" ry="${f(1.6+w*.06)}" transform="rotate(${f(a*57.3)} ${f(x)} ${f(y)})" fill="#f5c9c0" stroke="#a34552" stroke-width=".5"/><ellipse cx="${f(x-.5)}" cy="${f(y-.5)}" rx=".9" ry=".6" fill="#fff" opacity=".6"/>`}}
b+=`</g>`;
b+=`<path d="M70 104Q110 96 160 104" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>`;
// yumurta kanalı (kıvrımlı) + huni
b+=`<path d="M108 158q6 4 2 9t5 8q6 4 1 8t6 7" fill="none" stroke="#e9b6a8" stroke-width="2.2" stroke-linecap="round"/><path d="M108 158q6 4 2 9t5 8q6 4 1 8t6 7" fill="none" stroke="#a96b62" stroke-width=".5"/><path d="M120 191q-8 4 -6 10q8 2 14 -2z" fill="#f2c2b5" stroke="#b07468" stroke-width=".6"/>`;
// yumurtalık
b+=`<ellipse cx="138" cy="200" rx="15" ry="10" fill="url(#${P}o)" stroke="#a5856b" stroke-width=".9"/><circle cx="146" cy="196" r="4.6" fill="url(#${P}f)" stroke="#8fa9b6" stroke-width=".6"/><circle cx="130" cy="204" r="4" fill="url(#${P}y)" stroke="#b36d1f" stroke-width=".6"/>`;
// büyütme: yumurtalık kesiti
b+=`<circle cx="48" cy="226" r="32" fill="#f6e6dc" stroke="#fff" stroke-width="2"/><clipPath id="${P}z"><circle cx="48" cy="226" r="31"/></clipPath><g clip-path="url(#${P}z)"><rect x="16" y="194" width="64" height="64" fill="#efd9c6"/>`;
b+=`<ellipse cx="48" cy="226" rx="28" ry="20" fill="url(#${P}o)" stroke="#a5856b" stroke-width="1"/>`;
for(let i=0;i<8;i++)b+=`<circle cx="${f(30+R()*36)}" cy="${f(214+R()*24)}" r="${f(1.2+R()*1.6)}" fill="url(#${P}f)" stroke="#9bb4c0" stroke-width=".4"/>`;
b+=`<circle cx="36" cy="220" r="11" fill="url(#${P}f)" stroke="#8aa4b2" stroke-width=".9"/><circle cx="33" cy="224" r="1.8" fill="#f6efe2" stroke="#c4b18f" stroke-width=".4"/><path d="M30 214q5 -3 10 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>`;
b+=`<circle cx="60" cy="230" r="11" fill="url(#${P}y)" stroke="#b36d1f" stroke-width=".8"/>`;for(let k=0;k<12;k++){const a=k*Math.PI/6;b+=`<path d="M60 230l${f(Math.cos(a)*9)} ${f(Math.sin(a)*9)}" stroke="#d58b2a" stroke-width=".5" opacity=".7"/>`}b+=`<circle cx="60" cy="230" r="2.4" fill="#e8a24b"/>`;
b+=`</g><path d="M78 214L124 202" stroke="#8a6a62" stroke-width="1" stroke-dasharray="2 2"/>`;
b+=`<text class="yz" x="86" y="266">büyütülmüş</text><text class="yz" x="236" y="80">kesit</text>`;
b+=et(1,168,218,150,204)+et(2,18,192,32,214)+et(3,96,236,64,232)+et(4,126,150,113,170)+et(5,18,126,40,130)+et(6,152,82,162,104)+et(7,90,76,98,103)+et(8,200,74,200,104)+et(9,318,72,290,112)+et(10,264,14,264,40)+et(11,240,230,246,190);
return `<svg viewBox="0 0 340 276" role="img" aria-label="İneğin üreme organları yandan: yumurtalık, folikül, sarı cisim, yumurta kanalı, iki rahim boynuzu, rahim gövdesi, rahim içindeki düğmeler, halkalı rahim ağzı, döl yolu; üstte düz bağırsak, altta idrar kesesi"><defs>${d}</defs>${b}</svg>`};
