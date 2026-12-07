// Renkli anatomi levhaları için ortak yardımcılar
let S=1;const R=()=>{S=(S*16807)%2147483647;return (S-1)/2147483646};const tohum=x=>{S=x};
const f=n=>Math.round(n*10)/10;
function grad(id,tip,stops,o={}){const at=tip==='r'?`cx="${o.cx??.38}" cy="${o.cy??.3}" r="${o.r??.8}"`+(o.fx!=null?` fx="${o.fx}" fy="${o.fy}"`:''):`x1="${o.x1??0}" y1="${o.y1??0}" x2="${o.x2??0}" y2="${o.y2??1}"`;
 return `<${tip==='r'?'radialGradient':'linearGradient'} id="${id}" ${at}>`+stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')+`</${tip==='r'?'radialGradient':'linearGradient'}>`}
// organik doku filtresi: hafif benek
function benek(id,freq=.9,oct=2,kuv=.18,seed=3){return `<filter id="${id}" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${kuv*3} -${kuv}" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>`}
// numara etiketi + kılavuz çizgisi (ucu organ üstünde nokta)
function et(n,x,y,ux,uy){return (ux!=null?`<path class="kl" d="M${f(x)} ${f(y)}L${f(ux)} ${f(uy)}"/><circle class="klu" cx="${f(ux)}" cy="${f(uy)}" r="1.6"/>`:'')+`<g class="et" transform="translate(${f(x)} ${f(y)})"><circle r="8"/><text y="3.5">${n}</text></g>`}
// kapalı yumuşak eğri (Catmull-Rom → Bezier) noktalardan
function egri(P,kapali=true){const n=P.length;let d=`M${f(P[0][0])} ${f(P[0][1])}`;const g=i=>P[(i+n)%n];const lim=kapali?n:n-1;
 for(let i=0;i<lim;i++){const p0=kapali?g(i-1):P[Math.max(i-1,0)],p1=g(i),p2=g(i+1),p3=kapali?g(i+2):P[Math.min(i+2,n-1)];
  d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`}
 return d+(kapali?'Z':'')}
// kıvrımlı damar: başlangıç, yön noktaları; dallanma
function damar(P,renk,w){return `<path d="${egri(P,false)}" fill="none" stroke="${renk}" stroke-width="${w}" stroke-linecap="round" opacity=".85"/>`}
const STIL=`.kl{fill:none;stroke:#2b2622;stroke-width:.8;opacity:.8}.klu{fill:#2b2622}.et circle{fill:#2b2622;stroke:#fff;stroke-width:1.5}.et text{font:700 10px "IBM Plex Sans",system-ui,sans-serif;fill:#fff;text-anchor:middle}.et.sec circle{fill:#d9363e}.yz{font:italic 500 9.5px "IBM Plex Sans",system-ui,sans-serif;fill:#6b625a}`;
module.exports={R,tohum,f,grad,benek,et,egri,damar,STIL};
