/* YemAkıl Sağlık — 3 boyutlu model görüntüleyici (V244, deneme: dört mide).
   Dış kütüphane yok: küçük bir WebGL çizici. Model basit hacimlerden (kese, top, boru) kurulur; şematiktir, ölçekli değildir.
   Kullanım: sg3Ac("mide"). Tek parmak: çevir · iki parmak: büyüt/kaydır · parçaya ya da numaraya dokun: açıklama. */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
/* ---------- matris ---------- */
function persp(fov,asp,n,f){var t=1/Math.tan(fov/2),m=new Float32Array(16);m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m}
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function nrm(a){var l=Math.sqrt(dot(a,a))||1;return [a[0]/l,a[1]/l,a[2]/l]}
function lookAt(e,c,u){var z=nrm(sub(e,c)),x=nrm(cross(u,z)),y=cross(z,x),m=new Float32Array(16);
 m[0]=x[0];m[4]=x[1];m[8]=x[2];m[12]=-dot(x,e);m[1]=y[0];m[5]=y[1];m[9]=y[2];m[13]=-dot(y,e);m[2]=z[0];m[6]=z[1];m[10]=z[2];m[14]=-dot(z,e);m[15]=1;return {m:m,x:x,y:y,z:z}}
function mul(a,b){var o=new Float32Array(16),i,j,k;for(i=0;i<4;i++)for(j=0;j<4;j++){var s=0;for(k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
/* ---------- geometri ---------- */
function elips(c,r,ny,nx){ny=ny||22;nx=nx||32;var P=[],N=[],I=[],i,j;
 for(i=0;i<=ny;i++){var v=i/ny*Math.PI,sv=Math.sin(v),cv=Math.cos(v);for(j=0;j<=nx;j++){var u=j/nx*2*Math.PI,x=sv*Math.cos(u),y=cv,z=sv*Math.sin(u);
  P.push(c[0]+r[0]*x,c[1]+r[1]*y,c[2]+r[2]*z);var n=nrm([x/r[0],y/r[1],z/r[2]]);N.push(n[0],n[1],n[2])}}
 for(i=0;i<ny;i++)for(j=0;j<nx;j++){var a=i*(nx+1)+j,b=a+nx+1;I.push(a,b,a+1,b,b+1,a+1)}
 return {p:P,n:N,i:I}}
function cr(p0,p1,p2,p3,t){var o=[],k;for(k=0;k<3;k++){var a=2*p1[k],b=p2[k]-p0[k],c=2*p0[k]-5*p1[k]+4*p2[k]-p3[k],d=-p0[k]+3*p1[k]-3*p2[k]+p3[k];o.push(.5*(a+b*t+c*t*t+d*t*t*t))}return o}
function boru(pts,rad,kapali,m){m=m||18;var C=[],i,s,n=pts.length,ad=8;
 if(kapali){for(i=0;i<n;i++)for(s=0;s<ad;s++)C.push(cr(pts[(i-1+n)%n],pts[i],pts[(i+1)%n],pts[(i+2)%n],s/ad));C.push(C[0])}
 else{for(i=0;i<n-1;i++)for(s=0;s<ad;s++)C.push(cr(pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(n-1,i+2)],s/ad));C.push(pts[n-1])}
 var P=[],N=[],I=[],L=C.length,nor=null;
 for(i=0;i<L;i++){var t=nrm(sub(C[Math.min(L-1,i+1)],C[Math.max(0,i-1)]));if(kapali&&(i===0||i===L-1))t=nrm(sub(C[1],C[L-2]));
  if(!nor){nor=nrm(cross(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]))}else{nor=nrm(sub(nor,[t[0]*dot(nor,t),t[1]*dot(nor,t),t[2]*dot(nor,t)]))}
  var bi=cross(t,nor),r=typeof rad==="function"?rad(i/(L-1)):rad;
  for(s=0;s<=m;s++){var a=s/m*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a),d=[nor[0]*ca+bi[0]*sa,nor[1]*ca+bi[1]*sa,nor[2]*ca+bi[2]*sa];P.push(C[i][0]+d[0]*r,C[i][1]+d[1]*r,C[i][2]+d[2]*r);N.push(d[0],d[1],d[2])}}
 for(i=0;i<L-1;i++)for(s=0;s<m;s++){var q=i*(m+1)+s,w=q+m+1;I.push(q,w,q+1,w,w+1,q+1)}
 if(!kapali){[[0,-1],[L-1,1]].forEach(function(e){var k=e[0],tt=nrm(sub(C[Math.min(L-1,k+1)],C[Math.max(0,k-1)])),b0=P.length/3;P.push(C[k][0],C[k][1],C[k][2]);N.push(tt[0]*e[1],tt[1]*e[1],tt[2]*e[1]);
   for(s=0;s<m;s++){var x=k*(m+1)+s;if(e[1]<0)I.push(b0,x+1,x);else I.push(b0,x,x+1)}})}
 return {p:P,n:N,i:I}}
/* g geometrisini merkez çevresinde x, y, z eksenlerinde (radyan) döndürür */
function dondur(g,a,c){c=c||[0,0,0];var cx=Math.cos(a[0]),sx=Math.sin(a[0]),cy=Math.cos(a[1]),sy=Math.sin(a[1]),cz=Math.cos(a[2]),sz=Math.sin(a[2]);
 function f(v,o){var x=v[0]-o[0],y=v[1]-o[1],z=v[2]-o[2],t;t=y*cx-z*sx;z=y*sx+z*cx;y=t;t=x*cy+z*sy;z=-x*sy+z*cy;x=t;t=x*cz-y*sz;y=x*sz+y*cz;x=t;return [x+o[0],y+o[1],z+o[2]]}
 var P=[],N=[],i;for(i=0;i<g.p.length;i+=3){var q=f([g.p[i],g.p[i+1],g.p[i+2]],c),n=f([g.n[i],g.n[i+1],g.n[i+2]],[0,0,0]);P.push(q[0],q[1],q[2]);N.push(n[0],n[1],n[2])}return {p:P,n:N,i:g.i}}
function birles(L){var o={p:[],n:[],i:[]};L.forEach(function(g){var b=o.p.length/3;o.p=o.p.concat(g.p);o.n=o.n.concat(g.n);g.i.forEach(function(x){o.i.push(x+b)})});return o}
/* ---------- modeller ---------- */
/* eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. ton: 0 açık … 1 koyu pembe; "n" nötr. kes: kesitte duvarı açılır. ic: yalnız kesitte görünür. */
var MODEL={mide:{ad:"Dört mide bölmesi",hedef:[0,-0.6,-0.2],uzak:15,yaw:0.55,pitch:0.18,kesZ:0.45,
 not:"Hayvanın sol yanından bakış. İşkembe solda, kırkbayır ve şirden sağ taraftadır; modeli çevirince görünürler.",
 parca:[
 {ad:"Yemek borusu",ac:"Yutulan lokmayı ağızdan işkembe–börkenek girişine taşır. Geviş lokması ve geğirilen gaz da aynı borudan geri gelir.",ton:.75,et:[-4.2,1.9,0.1],g:function(){return boru([[-5.4,2.4,0],[-4,1.75,0.1],[-2.9,1.0,0.25],[-2.1,0.35,0.3]],0.27)}},
 {ad:"İşkembe — üst kese",ac:"İşkembenin sırt tarafındaki bölümü. Üstünde gaz, altında yüzen kaba yem tabakası (lif yatağı) bulunur. Sol açlık çukurunda elle hissedilen yer burasıdır.",ton:.42,kes:1,et:[1.4,2.25,0.5],g:function(){return elips([1.0,0.62,0.5],[3.25,1.62,1.75])}},
 {ad:"İşkembe — alt kese",ac:"İşkembenin karın tarafındaki bölümü. İncelmiş yem ve sıvı burada toplanır; kasılmalar içeriği sürekli karıştırır.",ton:.55,kes:1,et:[2.4,-2.55,0.5],g:function(){return elips([1.2,-0.95,0.5],[3.05,1.5,1.72])}},
 {ad:"Börkenek",ac:"İşkembenin önündeki petek duvarlı küçük bölme. Yemi inceliğine göre ayırır; yutulan tel ve çivi dibinde toplanır. Hemen önünde diyafram ve kalp vardır.",ton:.3,kes:1,et:[-3.6,-1.9,0.3],g:function(){return elips([-2.55,-0.9,0.25],[1.08,1.05,1.05])}},
 {ad:"Kırkbayır",ac:"Top biçimli, içi kitap yaprağı gibi kat kat olan üçüncü bölme. Yemin suyunu emer ve iri parçaları geri tutar. Hayvanın sağ tarafındadır.",ton:.68,kes:2,et:[-1.9,0.75,-1.7],g:function(){return elips([-1.55,-0.55,-1.65],[0.98,0.98,0.95])}},
 {ad:"Şirden (asıl mide)",ac:"Asit ve sindirim sıvısı salgılayan dördüncü bölme. Karnın tabanında, sağa yakın uzanır; geniş başlar, mide kapısına doğru daralır.",ton:.88,kes:2,et:[0.4,-3.5,-1.4],g:function(){return boru([[-2.3,-2.05,-1.2],[-1.1,-2.5,-1.35],[0.4,-2.6,-1.45],[1.6,-2.3,-1.55],[2.4,-1.6,-1.6],[2.7,-0.95,-1.6]],function(t){return t<.12?.55+t*2.6:(.87-.62*Math.pow((t-.12)/.88,1.4))},false,22)}},
 {ad:"Onikiparmak bağırsağı",ac:"Şirdenden çıkan yemin ince bağırsağa girdiği ilk bölüm. Mide kapısı (pilor) şirden ile burası arasındadır.",ton:.2,et:[1.3,1.25,-2.1],g:function(){return boru([[2.7,-0.95,-1.6],[2.75,-0.2,-1.75],[2.2,0.45,-1.9],[1.1,0.6,-2.0],[0.1,0.5,-2.05]],0.21)}},
 {ad:"Lif yatağı",ac:"İşkembenin üst kısmında yüzen kaba yem tabakası. Geviş lokması buradan alınır; kaba yem yetersizse bu tabaka incelir ve geviş azalır.",ton:"n1",ic:1,et:[-0.6,0.5,2.35],g:function(){return elips([1.0,0.42,0.5],[2.95,0.5,1.5],14,28)}},
 {ad:"Sıvı ve incelmiş yem",ac:"İşkembenin alt kısmındaki sulu karışım. Mikropların çoğu burada çalışır; yeterince incelen yem buradan börkeneğe ve kırkbayıra geçer.",ton:"n2",ic:1,et:[0.2,-1.3,2.35],g:function(){return elips([1.2,-1.0,0.5],[2.8,1.22,1.5],16,28)}},
 {ad:"İşkembe sütunu (kas bandı)",ac:"İşkembeyi keselere ayıran kalın kas bantları. Kasılarak içeriği karıştırır ve gazı yemek borusuna doğru iter.",ton:1,ic:1,et:[3.9,-0.15,1.2],g:function(){var P=[],i;for(i=0;i<14;i++){var a=i/14*2*Math.PI;P.push([1.1+2.95*Math.cos(a),-0.17,0.5+1.55*Math.sin(a)])}return boru(P,0.13,true,10)}},
 {ad:"Kırkbayır yaprakları",ac:"Kırkbayırın içini dolduran ince yapraklar. Yem bu yaprakların arasında sıkışır; suyu ve tuzları emilir.",ton:.95,ic:2,et:[-1.55,-0.55,-0.4],g:function(){var L=[],i;for(i=-3;i<=3;i++)L.push(elips([-1.55+i*0.21,-0.5,-1.65],[0.035,0.78*Math.sqrt(1-i*i/14),0.76*Math.sqrt(1-i*i/14)],10,18));return birles(L)}}
 ]}};
/* ---------- çizici ---------- */
var VS="attribute vec3 aP,aN;uniform mat4 uPV;uniform mat4 uV;varying vec3 vN,vW,vE;void main(){vW=aP;vN=mat3(uV)*aN;vE=(uV*vec4(aP,1.)).xyz;gl_Position=uPV*vec4(aP,1.);}";
var FS="precision mediump float;varying vec3 vN,vW,vE;uniform vec3 uC;uniform vec2 uK;uniform float uPick,uSel;void main(){if(uK.x>.5&&vW.z>uK.y)discard;if(uPick>.5){gl_FragColor=vec4(uC,1.);return;}vec3 n=normalize(vN);bool ic=dot(n,-vE)<0.;if(ic)n=-n;vec3 L=normalize(vec3(-.35,.55,.76));float d=max(dot(n,L),0.);vec3 c=uC*(.34+.72*d);if(ic)c*=.5;else{c+=vec3(.22)*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);}c+=uSel*vec3(.16)*(1.-max(n.z,0.));gl_FragColor=vec4(c,1.);}";
var S=null;
function renk(v){var e=document.createElement("i");e.style.cssText="position:absolute;visibility:hidden;color:"+v;document.body.appendChild(e);var m=(getComputedStyle(e).color.match(/[\d.]+/g)||[0,0,0]).map(Number);e.remove();return [m[0]/255,m[1]/255,m[2]/255]}
function kar(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function kur(k){var M=MODEL[k],cv=$("sg3C"),gl=cv.getContext("webgl",{antialias:true,alpha:false})||cv.getContext("experimental-webgl");if(!gl)return null;
 function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 var ac=renk("var(--ac)"),card=renk("var(--card)"),mu=renk("var(--mu)"),bg=renk("var(--bg)"),koyu=kar(ac,[0,0,0],.45);
 var parts=M.parca.map(function(p,i){var g=p.g(),o={p:p,i:i,n:g.i.length};o.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.p),gl.STATIC_DRAW);
  o.nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.n),gl.STATIC_DRAW);o.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.i),gl.STATIC_DRAW);
  o.c=p.ton==="n1"?kar(mu,[1,1,1],.5):p.ton==="n2"?kar(mu,[1,1,1],.12):p.ton<=.5?kar(kar(ac,[1,1,1],.55),ac,p.ton*2):kar(ac,koyu,(p.ton-.5)*2);return o});
 return {k:k,M:M,gl:gl,pr:pr,cv:cv,parts:parts,bg:bg,yaw:M.yaw,pitch:M.pitch,uzak:M.uzak,hedef:M.hedef.slice(),kes:false,sec:-1,P:{},oyna:0,
  u:{PV:gl.getUniformLocation(pr,"uPV"),V:gl.getUniformLocation(pr,"uV"),C:gl.getUniformLocation(pr,"uC"),K:gl.getUniformLocation(pr,"uK"),Pick:gl.getUniformLocation(pr,"uPick"),Sel:gl.getUniformLocation(pr,"uSel")},
  a:{P:gl.getAttribLocation(pr,"aP"),N:gl.getAttribLocation(pr,"aN")}}}
function kamera(){var cp=Math.cos(S.pitch),U=S.uzak*Math.max(1,S.cv.height/S.cv.width*0.9),e=[S.hedef[0]+U*Math.sin(S.yaw)*cp,S.hedef[1]+U*Math.sin(S.pitch),S.hedef[2]+U*Math.cos(S.yaw)*cp];S.goz=e;var V=lookAt(e,S.hedef,[0,1,0]);S.V=V;S.PV=mul(persp(.6,S.cv.width/S.cv.height,.08,120),V.m);return S.PV}
/* V272: katmanlı model (bütün inek): parça yalnız kendi katmanında (kat) görünür */
function gorunur(o){var K=o.p.kat;if(S.M.katli&&K!=null)return K===(S.kat||0)||(!!K.indexOf&&K.indexOf(S.kat||0)>=0);return (!o.p.ic||S.kes)&&(!o.p.icerik||S.icerik)}
function ciz(pick){if(S.R){kamera();window.sg3Gercek.ciz(S,pick,gorunur);if(!pick)etiket();return}var gl=S.gl;gl.viewport(0,0,pick&&S.pw?S.pw:S.cv.width,pick&&S.pw?S.ph:S.cv.height);if(pick)gl.clearColor(1,1,1,1);else gl.clearColor(S.bg[0],S.bg[1],S.bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 gl.uniformMatrix4fv(S.u.PV,false,kamera());gl.uniformMatrix4fv(S.u.V,false,S.V.m);gl.uniform1f(S.u.Pick,pick?1:0);
 S.parts.forEach(function(o){if(!gorunur(o))return;var kz=typeof o.p.kz==="number"?o.p.kz:(o.p.kes===2?S.M.kesZ-2.1:S.M.kesZ);
  gl.uniform2f(S.u.K,S.kes&&o.p.kes?1:0,kz);
  gl.uniform3fv(S.u.C,pick?[(o.i+1)/255,0,0]:o.c);gl.uniform1f(S.u.Sel,!pick&&S.sec===o.i?1:0);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.enableVertexAttribArray(S.a.P);gl.vertexAttribPointer(S.a.P,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.enableVertexAttribArray(S.a.N);gl.vertexAttribPointer(S.a.N,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.drawElements(gl.TRIANGLES,o.n,gl.UNSIGNED_SHORT,0)});
 if(!pick)etiket()}
function etiket(){var r=S.cv.getBoundingClientRect(),W=r.width,H=r.height,m=S.PV;S.parts.forEach(function(o){var e=o.el;if(!e)return;var p=o.p.et,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];
  var g=gorunur(o)&&w>0.1&&!o.ort,sx=(x/w*.5+.5)*W,sy=(1-(y/w*.5+.5))*H;if(g&&(sx<12||sx>W-12||sy<12||sy>H-12))g=false;e.hidden=!g;if(g){e.style.left=sx+"px";e.style.top=sy+"px"}e.classList.toggle("sec",S.sec===o.i)})}
var bekle=0,ortZ=0;
/* V255 (denetim 08.12.2026: her dokunuştan sonra tam seçim çizimi + readPixels telefonu bekletiyordu): seçim resmi yarım çözünürlükte, ekran dışı bir tamponda,
   yalnız görüntü durunca (parmak kalkınca) bir kez çizilir ve saklanır; dokunma ve numara gizleme bu saklı resimden okunur. Sürüklerken seçim çizimi yapılmaz.
   secim: yalnız seçili parça değişti (görüntü aynı, saklı seçim resmi geçerli kalır). */
function iste(secim){if(!S)return;if(!secim){S.sur=(S.sur||0)+1;ortPlan()}if(bekle)return;bekle=requestAnimationFrame(function(){bekle=0;if(S)ciz(false)})}
function ortPlan(){clearTimeout(ortZ);if(S&&!Object.keys(S.P).length)ortZ=setTimeout(ortBak,150)}
function pickYap(){var gl=S.gl,w=Math.max(1,Math.round(S.cv.width/2)),h=Math.max(1,Math.round(S.cv.height/2));
 if(S.fb!==false&&(!S.fb||S.fbW!==w||S.fbH!==h)){try{if(!S.fb){S.fb=gl.createFramebuffer();S.ft=gl.createTexture();S.fd=gl.createRenderbuffer()}
   gl.bindTexture(gl.TEXTURE_2D,S.ft);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.bindRenderbuffer(gl.RENDERBUFFER,S.fd);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
   gl.bindFramebuffer(gl.FRAMEBUFFER,S.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,S.ft,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,S.fd);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw 0;S.fbW=w;S.fbH=h}catch(e){S.fb=false}gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 if(S.fb){gl.bindFramebuffer(gl.FRAMEBUFFER,S.fb);S.pw=w;S.ph=h;S.pk=2}else{w=S.cv.width;h=S.cv.height;S.pw=0;S.pk=1}
 ciz(true);var px=S.pbuf&&S.pbuf.length===w*h*4?S.pbuf:new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
 S.pw=0;if(S.fb)gl.bindFramebuffer(gl.FRAMEBUFFER,null);else iste(true);S.pbuf=px;S.pbW=w;S.pbH=h;S.pSur=S.sur}
/* tuvalin piksel konumundaki (alt-sol başlangıç) parça; yok: -1 */
function pickOku(sx,sy){if(S.pSur!==S.sur)pickYap();var x=Math.floor(sx/S.pk),y=Math.floor(sy/S.pk);if(x<0||y<0||x>=S.pbW||y>=S.pbH)return -1;var q=(y*S.pbW+x)*4,p=S.pbuf;return p[q+1]===0&&p[q]>0&&p[q]<=S.parts.length?p[q]-1:-1}
/* numara, önündeki başka bir parçanın arkasında kalıyorsa gizlenir (görüntü durunca bakılır) */
function ortBak(){if(!S||Object.keys(S.P).length)return;kamera();var m=S.PV;
 S.parts.forEach(function(o){var p=o.p.et,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];o.ort=false;if(w<=0.1)return;
  var id=pickOku((x/w*.5+.5)*S.cv.width,(y/w*.5+.5)*S.cv.height);if(id>=0&&id!==o.i)o.ort=true});etiket()}
function boyut(){if(!S)return;var r=S.cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);S.cv.width=Math.max(2,Math.round(r.width*d));S.cv.height=Math.max(2,Math.round(r.height*d));iste()}
function bilgi(i,secim){S.sec=i;var o=S.parts[i],b=$("sg3B");b.innerHTML=o?"<b>"+(i+1)+". "+esc(o.p.ad)+"</b><p>"+esc(o.p.ac)+"</p>":'<p class="mu sm">Tek parmakla çevirin, iki parmakla büyütün ya da kaydırın; yaklaştıkça içine girersiniz. Bir parçaya ya da numaraya dokununca açıklaması burada görünür. <b>Kesit</b> düğmesi duvarı açıp içini gösterir.</p><p class="mu sm">'+esc(S.M.not)+(S.M.gercekci?" Gerçek organ biçimi ve dokusu örnek alınarak kodla çizilmiştir; ölçüler yaklaşıktır.":" Basit hacimlerle kurulmuş şematik modeldir; ölçekli değildir.")+"</p>";
 /* V270: açıklama kutusunun boyu değişince tuval yeniden ölçülür; yoksa model basık çizilir ve dokunulan parça yanlış seçilir */
 var r=S.cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(Math.abs(S.cv.width-Math.round(r.width*d))>1||Math.abs(S.cv.height-Math.round(r.height*d))>1){boyut();S.pSur=-1}else iste(secim)}
function sec(cx,cy){var r=S.cv.getBoundingClientRect(),d=S.cv.width/r.width;kamera();return pickOku((cx-r.left)*d,(r.bottom-cy)*d)}
function iki(){var K=Object.keys(S.P);if(K.length<2)return null;var a=S.P[K[0]],b=S.P[K[1]];return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function yakin(f){S.uzak=Math.min(40,Math.max(0.6,S.uzak/f));iste()}
function ac(k){var el=$("sg3"),M=MODEL[k];if(!el||!M)return false;
 el.innerHTML='<div class="antu"><b>'+esc(M.ad)+'</b><button type="button" data-s3="k" aria-pressed="false" class="s3k">Kesit</button><button type="button" data-s3="0" aria-label="Baştan">⟲</button><button type="button" data-s3="x" aria-label="Kapat">✕</button></div><div class="s3y" id="sg3Y"><canvas id="sg3C"></canvas></div><div id="sg3B"></div>';
 el.hidden=false;document.documentElement.style.overflow="hidden";if(M.gercekci&&window.sg3Gercek)return acG(k,M);S=kur(k);
 if(!S){$("sg3Y").innerHTML='<p class="uy" style="margin:12px">Bu telefonun tarayıcısı 3 boyutlu çizimi desteklemiyor. Ayrıntılı çizimleri kullanabilirsiniz.</p>';return false}
 var Y=$("sg3Y");S.parts.forEach(function(o){var b=document.createElement("button");b.type="button";b.className="s3e";b.textContent=o.i+1;b.setAttribute("data-s3e",o.i);b.setAttribute("aria-label",o.p.ad);Y.appendChild(b);o.el=b});
 boyut();bilgi(-1);return true}
/* gerçekçi model (saglik3g.js): yüzey telefonda hazırlanır, sonra çizilir */
var acSira=0,HZ=null;
function acG(k,M){var cv=$("sg3C"),gl=cv.getContext("webgl",{antialias:true,alpha:false})||cv.getContext("experimental-webgl"),R=gl&&window.sg3Gercek.program(gl),no=++acSira;
 if(!R){$("sg3Y").innerHTML='<p class="uy" style="margin:12px">Bu telefonun tarayıcısı 3 boyutlu çizimi desteklemiyor. Ayrıntılı çizimleri kullanabilirsiniz.</p>';return false}
 var b=$("sg3B");b.innerHTML='<p><b>Model hazırlanıyor…</b> <span id="sg3Yz">%0</span></p><p class="mu sm">İlk açılışta birkaç saniye sürer; sonra hızlı açılır.</p>';
 HZ=window.sg3Gercek.hazirla(k,M,function(f){var z=$("sg3Yz");if(z&&no===acSira)z.textContent="%"+Math.round(f*100)},function(mesh){if(no!==acSira||$("sg3").hidden)return;
  S={k:k,M:M,gl:gl,R:R,cv:cv,parts:window.sg3Gercek.tampon(gl,M,mesh),bg:renk("var(--bg)"),yaw:M.yaw,pitch:M.pitch,uzak:M.uzak,hedef:M.hedef.slice(),kes:false,sec:-1,P:{},oyna:0};
  var Y=$("sg3Y");S.parts.forEach(function(o){var bt=document.createElement("button");bt.type="button";bt.className="s3e";bt.textContent=o.i+1;bt.setAttribute("data-s3e",o.i);bt.setAttribute("aria-label",o.p.ad);Y.appendChild(bt);o.el=bt});
  if(M.bakis){var v=document.createElement("div");v.className="s3v";v.innerHTML=M.bakis.map(function(g,i){return '<button type="button" data-s3g="'+i+'">'+esc(g.ad)+'</button>'}).join("")+(M.parca.some(function(p){return p.icerik})?'<button type="button" data-s3="c" aria-pressed="false">İçerik</button>':'')+'<button type="button" data-s3="r" aria-pressed="false">Renkli</button>';$("sg3").insertBefore(v,Y)}
  boyut();bilgi(-1)});return true}
function kapat(){acSira++;if(HZ){HZ.iptal();HZ=null}var el=$("sg3");if(el){el.hidden=true;el.innerHTML=""}document.documentElement.style.overflow="";if(S){var x=S.gl.getExtension("WEBGL_lose_context");if(x)try{x.loseContext()}catch(e){}}S=null}
document.addEventListener("pointerdown",function(e){if(!S||!e.target.closest||e.target.id!=="sg3C")return;S.P[e.pointerId]={x:e.clientX,y:e.clientY};S.oyna=0;S.iki=iki();try{S.cv.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener("pointermove",function(e){if(!S||!S.P[e.pointerId])return;var p=S.P[e.pointerId],dx=e.clientX-p.x,dy=e.clientY-p.y,n=Object.keys(S.P).length;S.oyna+=Math.abs(dx)+Math.abs(dy);p.x=e.clientX;p.y=e.clientY;
 if(n===1){S.yaw-=dx*0.009;S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch+dy*0.009));iste()}
 else{var t=iki();if(t&&S.iki){if(S.iki.d>0&&t.d>0)S.uzak=Math.min(40,Math.max(0.6,S.uzak*S.iki.d/t.d));var k=S.uzak*0.0016,mx=t.x-S.iki.x,my=t.y-S.iki.y;for(var i=0;i<3;i++)S.hedef[i]+=(-S.V.x[i]*mx+S.V.y[i]*my)*k}S.iki=t;iste()}});
function birak(e){if(!S||!S.P[e.pointerId])return;delete S.P[e.pointerId];S.iki=iki();ortPlan();if(e.type==="pointerup"&&S.oyna<10){bilgi(sec(e.clientX,e.clientY),true)}}
document.addEventListener("pointerup",birak);document.addEventListener("pointercancel",birak);
document.addEventListener("wheel",function(e){if(!S||e.target.id!=="sg3C")return;e.preventDefault();yakin(e.deltaY<0?1.15:1/1.15)},{passive:false});
document.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-s3],[data-s3e],[data-s3ac],[data-s3g]"):null;if(!t)return;var v;
 if((v=t.getAttribute("data-s3ac"))){ac(v);return}if(t.getAttribute("data-s3")==="x"){kapat();return}if(!S)return;
 if((v=t.getAttribute("data-s3e"))!=null){bilgi(+v,true);return}if((v=t.getAttribute("data-s3g"))!=null){var g=S.M.bakis[+v],kb=document.querySelector("#sg3 .s3k");S.yaw=g.yaw;S.pitch=g.pitch;S.uzak=g.uzak||S.M.uzak;S.hedef=(g.hedef||S.M.hedef).slice();S.kes=!!g.kes;S.kat=g.kat||0;if(kb){kb.classList.toggle("on",S.kes);kb.setAttribute("aria-pressed",S.kes)}if(S.sec>=0&&!gorunur(S.parts[S.sec]))bilgi(-1);else iste();return}v=t.getAttribute("data-s3");
 if(v==="x")kapat();else if(v==="0"){S.yaw=S.M.yaw;S.pitch=S.M.pitch;S.uzak=S.M.uzak;S.hedef=S.M.hedef.slice();iste()}
 else if(v==="c"){S.icerik=!S.icerik;if(S.icerik&&!S.kes){S.kes=true;var kb=document.querySelector("#sg3 .s3k");if(kb){kb.classList.add("on");kb.setAttribute("aria-pressed",true)}}t.classList.toggle("on",S.icerik);t.setAttribute("aria-pressed",S.icerik);if(S.sec>=0&&!gorunur(S.parts[S.sec]))bilgi(-1);else iste()}
 else if(v==="r"){S.renkli=!S.renkli;t.classList.toggle("on",S.renkli);t.setAttribute("aria-pressed",S.renkli);iste()}
 else if(v==="k"){S.kes=!S.kes;t.classList.toggle("on",S.kes);t.setAttribute("aria-pressed",S.kes);if(S.sec>=0&&!gorunur(S.parts[S.sec]))bilgi(-1);else iste()}});
document.addEventListener("keydown",function(e){var el=$("sg3");if(e.key==="Escape"&&(S||(el&&!el.hidden)))kapat()});
window.addEventListener("resize",boyut);
window.sg3Kat=1;window.sg3Model=function(k,m){MODEL[k]=m};window.sg3G={elips:elips,boru:boru,birles:birles,dondur:dondur};window.sg3Ac=ac;window.sg3Kapat=kapat;window.sg3Durum=function(){return S};window.sg3Var=function(k){return !!MODEL[k]};window.sg3ModelAl=function(k){return MODEL[k]};window.sg3Gercekci=function(k){return !!(MODEL[k]&&MODEL[k].gercekci)};window.sg3Sec=function(x,y){return S?sec(x,y):-1};window.sg3Yakin=yakin;
})();
