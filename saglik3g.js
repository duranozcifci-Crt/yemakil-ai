/* YemAkıl Sağlık — gerçekçi 3 boyutlu model motoru (V249).
   Dış kütüphane yok. Organlar "uzaklık alanı" (SDF) ile yumuşak geçişli hacimler olarak tanımlanır, telefonda yüzeye çevrilir
   (surface nets), yüzey dokusu (işkembe tüyleri, börkenek peteği, kıvrımlar, yağ ve damarlar…) çizim sırasında kodla işlenir.
   Islak doku ışığı (GGX), derinlik gölgesi (AO), deri altı ışık geçişi ve doğal organ renkleri kullanılır. İlaç ve doz yazılmaz.
   Model tanımı: sg3Model(k,{gercekci:true, parca:[{ad,ac,et,sdf:function(x,y,z){},kutu:[[x0,y0,z0],[x1,y1,z1]],h,renk,renk2,doku,doku2,olcek,olcek2,puruz,ic:fn,kesRenk,kes,ic}]})
   İsteğe bağlı (V273): yon:[x,y,z] ya da yonF:function(x,y,z){return [dx,dy,dz]} (kas lifi/kıl yönü), islak, gecis, kadife, benek (0..1; ayrıntı çizici bölümünde); leke:0 deri dokusundaki (11) siyah alaca lekeleri kapatır. */
(function(){
"use strict";
/* ================= uzaklık alanı kitaplığı ================= */
var Q={};
function L(x,y,z){return Math.sqrt(x*x+y*y+z*z)}
Q.L=L;
Q.kure=function(x,y,z,c,r){return L(x-c[0],y-c[1],z-c[2])-r};
Q.elips=function(x,y,z,c,r){x-=c[0];y-=c[1];z-=c[2];var a=r[0],b=r[1],d=r[2],k0=L(x/a,y/b,z/d),k1=L(x/(a*a),y/(b*b),z/(d*d));return k1>1e-9?k0*(k0-1)/k1:-Math.min(a,b,d)};
Q.kutu=function(x,y,z,c,b,r){r=r||0;var qx=Math.abs(x-c[0])-b[0]+r,qy=Math.abs(y-c[1])-b[1]+r,qz=Math.abs(z-c[2])-b[2]+r;return L(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-r};
Q.simit=function(x,y,z,c,R,r){x-=c[0];y-=c[1];z-=c[2];var q=Math.sqrt(x*x+z*z)-R;return Math.sqrt(q*q+y*y)-r};
Q.smin=function(a,b,k){if(!(k>0))return Math.min(a,b);var h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
Q.smax=function(a,b,k){return -Q.smin(-a,-b,k)};
/* içi boş organ duvarı: dış yüz d=0'da kalır, duvar içe doğru t kalınlığında */
/* Q.kat: ızgara seyreltme oranı (hazırlık sırasında); ince duvar ve yapraklar aynı oranda kalınlaşır ki ızgaradan kaçıp delik açmasın */
Q.kat=1;Q.duvar=function(d,t){return Math.max(d,-d-t*Q.kat)};
/* yuvarlak koni parçası (iq) */
function seg(a,b,r1,r2){var bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],l2=bx*bx+by*by+bz*bz||1e-9,rr=r1-r2,a2=l2-rr*rr;return [a[0],a[1],a[2],bx,by,bz,l2,rr,a2,1/l2,r1,r2,b[0],b[1],b[2]]}
function segD(s,px,py,pz){var ax=px-s[0],ay=py-s[1],az=pz-s[2];
 if(s[8]<=0)return Math.min(L(ax,ay,az)-s[10],L(px-s[12],py-s[13],pz-s[14])-s[11]);
 var bx=s[3],by=s[4],bz=s[5],l2=s[6],rr=s[7],a2=s[8],il2=s[9],y=ax*bx+ay*by+az*bz,z=y-l2,xx=ax*l2-bx*y,xy=ay*l2-by*y,xz=az*l2-bz*y,x2=xx*xx+xy*xy+xz*xz,y2=y*y*l2,z2=z*z*l2,k=(rr>0?1:rr<0?-1:0)*rr*rr*x2;
 if((z>0?1:z<0?-1:0)*a2*z2>k)return Math.sqrt(x2+z2)*il2-s[11];
 if((y>0?1:y<0?-1:0)*a2*y2<k)return Math.sqrt(x2+y2)*il2-s[10];
 return (Math.sqrt(x2*a2*il2)+y*rr)*il2-s[10]}
Q.koni=function(x,y,z,a,b,r1,r2){return segD(seg(a,b,r1,r2),x,y,z)};
Q.kapsul=function(x,y,z,a,b,r){return segD(seg(a,b,r,r),x,y,z)};
function cr(p0,p1,p2,p3,t){var o=[],k;for(k=0;k<3;k++){var a=2*p1[k],b=p2[k]-p0[k],c=2*p0[k]-5*p1[k]+4*p2[k]-p3[k],d=-p0[k]+3*p1[k]-3*p2[k]+p3[k];o.push(.5*(a+b*t+c*t*t+d*t*t*t))}return o}
/* eğri boru: noktalardan geçen yumuşak eğri; r sayı ya da t(0..1) → yarıçap işlevi */
Q.yol=function(pts,r,kapali,ad){ad=ad||6;var C=[],n=pts.length,i,s;
 if(kapali){for(i=0;i<n;i++)for(s=0;s<ad;s++)C.push(cr(pts[(i-1+n)%n],pts[i],pts[(i+1)%n],pts[(i+2)%n],s/ad));C.push(C[0])}
 else{for(i=0;i<n-1;i++)for(s=0;s<ad;s++)C.push(cr(pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(n-1,i+2)],s/ad));C.push(pts[n-1])}
 var R=C.map(function(p,j){return typeof r==="function"?r(j/(C.length-1)):r}),S=[],mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9],rm=0;
 for(i=0;i<C.length-1;i++)S.push(seg(C[i],C[i+1],R[i],R[i+1]));
 C.forEach(function(p,j){rm=Math.max(rm,R[j]);for(var k=0;k<3;k++){mn[k]=Math.min(mn[k],p[k]);mx[k]=Math.max(mx[k],p[k])}});
 rm+=0.3;return {s:S,mn:[mn[0]-rm,mn[1]-rm,mn[2]-rm],mx:[mx[0]+rm,mx[1]+rm,mx[2]+rm],C:C,R:R}};
Q.yolD=function(Y,x,y,z,k){var dx=Math.max(Y.mn[0]-x,0,x-Y.mx[0]),dy=Math.max(Y.mn[1]-y,0,y-Y.mx[1]),dz=Math.max(Y.mn[2]-z,0,z-Y.mx[2]);if(dx+dy+dz>0.0001)return L(dx,dy,dz)+0.0001;
 var d=1e9,i;for(i=0;i<Y.s.length;i++)d=k?Q.smin(d,segD(Y.s[i],x,y,z),k):Math.min(d,segD(Y.s[i],x,y,z));return d};
/* değer gürültüsü (tekrarlanabilir) */
function hs(i,j,k){var h=(i*374761393+j*668265263+k*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967295}
Q.gurultu=function(x,y,z){var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 function m(a,b,t){return a+(b-a)*t}
 return m(m(m(hs(i,j,k),hs(i+1,j,k),u),m(hs(i,j+1,k),hs(i+1,j+1,k),u),v),m(m(hs(i,j,k+1),hs(i+1,j,k+1),u),m(hs(i,j+1,k+1),hs(i+1,j+1,k+1),u),v),w)};
Q.fbm=function(x,y,z,o){o=o||3;var s=0,a=.5,i;for(i=0;i<o;i++){s+=a*Q.gurultu(x,y,z);x=x*2.03+1.7;y=y*2.03+9.2;z=z*2.03+3.1;a*=.5}return s};
/* döndürme: önce x, sonra y, sonra z ekseninde (radyan) — nokta merkez çevresinde ters döndürülerek alana uygulanır */
Q.don=function(a,c){c=c||[0,0,0];var cx=Math.cos(a[0]),sx=Math.sin(a[0]),cy=Math.cos(a[1]),sy=Math.sin(a[1]),cz=Math.cos(a[2]),sz=Math.sin(a[2]);
 return function(x,y,z){x-=c[0];y-=c[1];z-=c[2];var t;t=x*cz+y*sz;y=-x*sz+y*cz;x=t;t=x*cy-z*sy;z=x*sy+z*cy;x=t;t=y*cx+z*sx;z=-y*sx+z*cx;y=t;return [x+c[0],y+c[1],z+c[2]]}};

/* ================= yüzeye çevirme (surface nets, dar bant) ================= */
function agOrBasla(f,kutu,h){var x0=kutu[0][0]-2*h,y0=kutu[0][1]-2*h,z0=kutu[0][2]-2*h,nx=Math.ceil((kutu[1][0]-kutu[0][0])/h)+5,ny=Math.ceil((kutu[1][1]-kutu[0][1])/h)+5,nz=Math.ceil((kutu[1][2]-kutu[0][2])/h)+5;
 return {f:f,h:h,o:[x0,y0,z0],n:[nx,ny,nz],V:new Float32Array(nx*ny*nz).fill(NaN),E:new Uint8Array(nx*ny*nz),B:4,bz:0}}
/* bir dilim blok işler; bitince true */
function agOrAdim(G,son){var B=G.B,h=G.h,nx=G.n[0],ny=G.n[1],nz=G.n[2],V=G.V,E=G.E,f=G.f,o=G.o,r=B*h*0.87*(G.guv||3);
 while(G.bz<nz-1){var bz=G.bz,by,bx,i,j,k;
  for(by=0;by<ny-1;by+=B)for(bx=0;bx<nx-1;bx+=B){var cx=o[0]+(bx+B/2)*h,cy=o[1]+(by+B/2)*h,cz=o[2]+(bz+B/2)*h,d=f(cx,cy,cz),uzak=Math.abs(d)>r;
   for(k=bz;k<=Math.min(bz+B,nz-1);k++)for(j=by;j<=Math.min(by+B,ny-1);j++)for(i=bx;i<=Math.min(bx+B,nx-1);i++){var q=i+nx*(j+ny*k);if(E[q])continue;
    if(uzak){if(V[q]!==V[q])V[q]=d}else{V[q]=f(o[0]+i*h,o[1]+j*h,o[2]+k*h);E[q]=1}}}
  G.bz+=B;if(Date.now()>son)return false}
 return true}
/* ızgaradan uzaklık (üç doğrusal ara değer); ızgara dışında asıl işlev */
function izD(G,x,y,z,f){var h=G.h,n=G.n,fx=(x-G.o[0])/h,fy=(y-G.o[1])/h,fz=(z-G.o[2])/h,i=Math.floor(fx),j=Math.floor(fy),k=Math.floor(fz);
 if(i<0||j<0||k<0||i>=n[0]-1||j>=n[1]-1||k>=n[2]-1)return f(x,y,z);var u=fx-i,v=fy-j,w=fz-k,V=G.V,nx=n[0],sx=nx*n[1],q=i+nx*j+sx*k;
 var c00=V[q]+(V[q+1]-V[q])*u,c10=V[q+nx]+(V[q+nx+1]-V[q+nx])*u,c01=V[q+sx]+(V[q+sx+1]-V[q+sx])*u,c11=V[q+sx+nx]+(V[q+sx+nx+1]-V[q+sx+nx])*u,c0=c00+(c10-c00)*v,c1=c01+(c11-c01)*v;return c0+(c1-c0)*w}
function agOrBitir(G){var nx=G.n[0],ny=G.n[1],nz=G.n[2],V=G.V,h=G.h,o=G.o,P=[],I=[],C=new Int32Array((nx-1)*(ny-1)*(nz-1)).fill(-1),i,j,k,e;
 var cor=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=new Float64Array(8);
 for(k=0;k<nz-1;k++)for(j=0;j<ny-1;j++)for(i=0;i<nx-1;i++){var m=0,c;for(c=0;c<8;c++){var w=cor[c];v[c]=V[(i+w[0])+nx*((j+w[1])+ny*(k+w[2]))];if(v[c]<0)m|=1<<c}
  if(m===0||m===255)continue;var sx=0,sy=0,sz=0,cn=0;
  for(e=0;e<12;e++){var a=ed[e][0],b=ed[e][1];if((v[a]<0)!==(v[b]<0)){var t=v[a]/(v[a]-v[b]),A=cor[a],Bc=cor[b];sx+=A[0]+(Bc[0]-A[0])*t;sy+=A[1]+(Bc[1]-A[1])*t;sz+=A[2]+(Bc[2]-A[2])*t;cn++}}
  C[i+(nx-1)*(j+(ny-1)*k)]=P.length/3;P.push(o[0]+(i+sx/cn)*h,o[1]+(j+sy/cn)*h,o[2]+(k+sz/cn)*h)}
 function ci(a,b,c){return C[a+(nx-1)*(b+(ny-1)*c)]}
 function dort(a,b,c,d,ters){if(a<0||b<0||c<0||d<0)return;if(ters)I.push(a,c,b,a,d,c);else I.push(a,b,c,a,c,d)}
 for(k=1;k<nz-1;k++)for(j=1;j<ny-1;j++)for(i=1;i<nx-1;i++){var q=V[i+nx*(j+ny*k)],ic=q<0;
  if(i<nx-1&&(V[(i+1)+nx*(j+ny*k)]<0)!==ic)dort(ci(i,j-1,k-1),ci(i,j,k-1),ci(i,j,k),ci(i,j-1,k),!ic);
  if(j<ny-1&&(V[i+nx*((j+1)+ny*k)]<0)!==ic)dort(ci(i-1,j,k-1),ci(i-1,j,k),ci(i,j,k),ci(i,j,k-1),!ic);
  if(k<nz-1&&(V[i+nx*(j+ny*(k+1))]<0)!==ic)dort(ci(i-1,j-1,k),ci(i,j-1,k),ci(i,j,k),ci(i-1,j,k),!ic)}
 return {p:new Float32Array(P),i:new Uint32Array(I)}}

/* ================= model hazırlama (parça parça, telefonu dondurmadan) ================= */
/* V255 (denetim 08.12.2026: dört mide telefonda ~32 s hazırlanıyordu, ~486 bin üçgen): ızgara telefona göre seyrektir (KAL; ince parçalar p.hEnCok ile korunur),
   gölge (AO) için uzaktaki parçalar kutularından elenir, yüzey yönü 4 noktadan bulunur; kapatınca hazırlık durur ve yeniden açılınca kaldığı yerden sürer
   (aynı model iki kez paralel hazırlanmaz); biten model telefonda (IndexedDB) saklanır, sonraki açılışlarda yeniden hazırlanmaz (sürüm değişince yenilenir). */
var ONB={},BEK={},KAL=1.5,SURUM="";
try{var _sc=typeof document!=="undefined"&&document.currentScript;SURUM=(/[?&]v=(\d+)/.exec(_sc&&_sc.src||"")||[])[1]||""}catch(e){}
var DB=null;
function dbAc(cb){if(DB!==null){cb(DB);return}try{var r=indexedDB.open("yemakil-3b",1);r.onupgradeneeded=function(){r.result.createObjectStore("ag")};r.onsuccess=function(){DB=r.result;cb(DB)};r.onerror=r.onblocked=function(){DB=false;cb(false)}}catch(e){DB=false;cb(false)}}
/* "g2": motor ağ biçimi sürümü (V273: isteğe bağlı köşe başına lif yönü m.t) — eski kayıtlar kullanılmaz */
function dbImza(k,M){return [k,SURUM,KAL,M.parca.length,"g2",M.parca.filter(function(p){return typeof p.yonF==="function"}).length].join("|")}
function dbOku(k,M,cb){if(typeof indexedDB==="undefined"){cb(null);return}var bitti=false,son=function(v){if(!bitti){bitti=true;cb(v)}};setTimeout(function(){son(null)},1500);
 dbAc(function(db){if(!db){son(null);return}try{var q=db.transaction("ag").objectStore("ag").get(k);q.onsuccess=function(){var v=q.result;son(v&&v.imza===dbImza(k,M)&&Array.isArray(v.mesh)&&v.mesh.length===M.parca.length&&v.mesh.every(function(m){return m&&m.p instanceof Float32Array&&m.n instanceof Float32Array&&m.a instanceof Float32Array&&m.i instanceof Uint32Array&&(m.t==null||m.t instanceof Float32Array)})?v.mesh:null)};q.onerror=function(){son(null)}}catch(e){son(null)}})}
function dbYaz(k,M,mesh){if(typeof indexedDB==="undefined")return;dbAc(function(db){if(!db)return;try{db.transaction("ag","readwrite").objectStore("ag").put({imza:dbImza(k,M),mesh:mesh},k)}catch(e){}})}
/* bitti(mesh) önbellekteyse hemen çağrılır. Döner: {iptal} — iptalde hazırlık durur, yapılan iş saklanır. */
function hazirla(k,M,ilerle,bitti){var cb={ilerle:ilerle,bitti:bitti},el={iptal:function(){var B=BEK[k];if(B&&B.cb===cb)B.cb=null}};
 if(ONB[k]){bitti(ONB[k]);return el}
 var B=BEK[k]||(BEK[k]=yeniIs(k,M));B.cb=cb;if(!B.calis){B.calis=true;B.surdur()}return el}
function yeniIs(k,M){var P=M.parca,n=P.length,durum={i:0,G:null,faz:0,mesh:[],vi:0},dil=(M.hiz||1)*KAL,ao=M.ao||0.35,B={cb:null,calis:false,db:false};
 var KT=P.map(function(p){var kb=p.kutu,pd=(p.pay!=null?p.pay:0.15)+0.05;return [kb[0][0]-pd,kb[0][1]-pd,kb[0][2]-pd,kb[1][0]+pd,kb[1][1]+pd,kb[1][2]+pd]});
 function hAl(p){var h=(p.h||M.h||0.07)*dil;return p.hEnCok?Math.min(h,p.hEnCok):h}
 function oran(){return (durum.i+(durum.faz===1&&durum.G?durum.G.bz/durum.G.n[2]*0.7:durum.faz===2?0.7+0.3*durum.vi/(durum.m.p.length/3):0))/n}
 function adim(){if(!B.cb){B.calis=false;return}var son=Date.now()+28;Q.kat=dil;
  while(Date.now()<son){var p=P[durum.i];
   if(durum.faz===0){var h=hAl(p),kb=p.kutu,pd=p.pay!=null?p.pay:0.15;durum.G=agOrBasla(p.sdf,[[kb[0][0]-pd,kb[0][1]-pd,kb[0][2]-pd],[kb[1][0]+pd,kb[1][1]+pd,kb[1][2]+pd]],h);durum.G.guv=p.guv||M.guv||3;durum.faz=1}
   if(durum.faz===1){if(!agOrAdim(durum.G,son))break;var m=agOrBitir(durum.G);m.n=new Float32Array(m.p.length);m.a=new Float32Array(m.p.length/3*2);if(typeof p.yonF==="function")m.t=new Float32Array(m.p.length);durum.m=m;durum.vi=0;durum.faz=2}
   if(durum.faz===2){var m2=durum.m,f=p.sdf,G=durum.G,e=hAl(p)*0.5,nv=m2.p.length/3,ki=p.icMi,C=[],j,b;
    while(durum.vi<nv&&Date.now()<son){var v=durum.vi,x=m2.p[v*3],y=m2.p[v*3+1],z=m2.p[v*3+2];
     /* yüzey yönü: ızgarada zaten hesaplanmış uzaklık değerlerinden (ek hesap yok) */
     var gx=izD(G,x+e,y,z,f)-izD(G,x-e,y,z,f),gy=izD(G,x,y+e,z,f)-izD(G,x,y-e,z,f),gz=izD(G,x,y,z+e,f)-izD(G,x,y,z-e,f),gl=L(gx,gy,gz)||1;gx/=gl;gy/=gl;gz/=gl;m2.n[v*3]=gx;m2.n[v*3+1]=gy;m2.n[v*3+2]=gz;
     /* gölge: kendi parçası ızgaradaki hazır değerlerden; komşulardan yalnız kutusu bu noktaya "ao" kadar yakın olan komşu parçalar */
     C.length=0;for(j=0;j<n;j++){if(j===durum.i||(P[j].ic&&!P[j].aoIc))continue;b=KT[j];var dx=Math.max(b[0]-x,0,x-b[3]),dy=Math.max(b[1]-y,0,y-b[4]),dz=Math.max(b[2]-z,0,z-b[5]);if(dx*dx+dy*dy+dz*dz<ao*ao)C.push(j)}
     var o=0,s;for(s=1;s<=4;s++){var dd=ao*s/4,qx=x+gx*dd,qy=y+gy*dd,qz=z+gz*dd,g=izD(G,qx,qy,qz,f);for(j=0;j<C.length;j++)g=Math.min(g,P[C[j]].sdf(qx,qy,qz));o+=Math.max(0,dd-g)/dd/s}
     m2.a[v*2]=Math.max(0.25,1-o*0.9);var kv=ki?ki(x,y,z):0;m2.a[v*2+1]=kv===true?1:(+kv||0);
     /* lif/kıl yönü (isteğe bağlı p.yonF): köşe başına birim yön; hatalı değer sıfır = eski davranış */
     if(m2.t){var ty=null;try{ty=p.yonF(x,y,z)}catch(_e){}var tb=birim(ty);m2.t[v*3]=tb[0]||0;m2.t[v*3+1]=tb[1]||0;m2.t[v*3+2]=tb[2]||0}durum.vi++}
    if(durum.vi>=nv){durum.G=null;durum.mesh.push(m2);durum.i++;durum.faz=0;if(durum.i>=n){ONB[k]=durum.mesh;delete BEK[k];B.calis=false;dbYaz(k,M,durum.mesh);var c=B.cb;if(c){c.ilerle(1);c.bitti(durum.mesh)}return}}}}
  if(B.cb)B.cb.ilerle(oran());setTimeout(adim,0)}
 B.surdur=function(){if(B.db){if(B.cb)B.cb.ilerle(oran());setTimeout(adim,0);return}
  dbOku(k,M,function(mesh){B.db=true;if(mesh){ONB[k]=mesh;delete BEK[k];B.calis=false;var c=B.cb;if(c){c.ilerle(1);c.bitti(mesh)}return}if(!B.cb){B.calis=false;return}setTimeout(adim,0)})};
 return B}

/* ================= çizici ================= */
/* V273 motor yenilemesi (bütün modeller, model dosyaları değişmeden):
   - Işık bakışa bağlıdır (ana ışık sol üstten, dolgu sağdan, arkadan kenar ışığı): model çevrilince karanlıkta kalmaz.
   - Yumuşak dönen gölge + deri altı ışık geçişi (gecis), ıslak yüzey parlaması (islak: ikinci, keskin parlama katı + ortam yansıması),
     kıl/tüy için kadife kenar ışığı (kadife), geniş lekelenme (benek). Varsayılanlar dokuya göre MZ çizelgesinden; parça alanlarıyla değiştirilebilir.
   - Kabartma yüzeye teğet iki ek örnekle bulunur (eskiden üç): daha ucuz. İnce ayrıntı uzaktan bakınca söner (kumlanma/hare olmaz).
   - Lif/kıl yönü (isteğe bağlı): p.yon:[x,y,z] (parça için tek yön) ya da p.yonF:function(x,y,z){return [dx,dy,dz]} (köşe başına, hazırlıkta bir kez).
     Kas lifi (6), deri-kıl (11) çizgileri bu yön boyunca uzanır. Alan yoksa eski davranış: çizgiler yatay (y'ye dik) katmanlardır. */
var VS="attribute vec3 aP,aN,aT;attribute vec2 aA;uniform mat4 uPV;varying vec3 vW,vN,vT;varying vec2 vA;void main(){vW=aP;vN=aN;vA=aA;vT=aT;gl_Position=uPV*vec4(aP,1.);}";
var FS=[
"#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif",
"varying vec3 vW,vN,vT;varying vec2 vA;uniform vec3 uEye,uC,uC2,uKes,uPC,uL0,uL1,uL2,uUst;uniform vec4 uD,uD2,uM,uM2;uniform vec2 uK;uniform float uPick,uSel,uIc,uPx,uLeke;",
"float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}",
"vec3 h3(vec3 p){return vec3(h1(p),h1(p+17.13),h1(p+31.71));}",
"float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1.,0.,0.)),f.x),mix(h1(i+vec3(0.,1.,0.)),h1(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h1(i+vec3(0.,0.,1.)),h1(i+vec3(1.,0.,1.)),f.x),mix(h1(i+vec3(0.,1.,1.)),h1(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}",
"float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}",
"float fb2(vec3 p){return vn(p)*.62+vn(p*2.03+vec3(1.7,9.2,3.1))*.38;}",
"vec2 wor(vec3 p){vec3 i=floor(p),f=fract(p);float d1=8.,d2=8.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(float(x),float(y),float(z));vec3 r=g+h3(i+g)*.85-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}}return sqrt(vec2(d1,d2));}",
/* lif uzayı: lif yönünde (T) seyrek, ona dik iki yönde sık. T yoksa eski düzen: y'de sık, x ve z'de seyrek (yatay katman) */
"vec3 lif(vec3 v,vec4 T,float s){return T.w>.5?v-T.xyz*(dot(v,T.xyz)*(1.-s)):vec3(v.x*s,v.y,v.z*s);}",
/* doku yükseklikleri: 0 düz,1 tüy(papilla),2 petek,3 ince tanecik,4 kıvrım,5 seroza,6 kas lifi,7 akciğer lobülü,8 parlak organ,9 kemik,10 boynuz/tırnak,11 deri-kıl,12 beyin kıvrımı,13 bağırsak tüyü,14 yağ
   p: doku uzayı, q: lif uzayı, ff: ince ayrıntı payı (uzakta 0) */
"float yuk(vec3 p,vec3 q,float t,float ff){",
" if(t<.5)return .5;",
" if(t<1.5){vec2 w=wor(p);return smoothstep(.55,.0,w.x)*.85+.15*vn(p*4.);}",
" if(t<2.5){vec2 w=wor(p);float e=w.y-w.x;return (1.-smoothstep(.0,.1,e))*.85+.25*smoothstep(.5,.0,w.x)*vn(p*6.);}",
" if(t<3.5)return fbm(p*2.);",
" if(t<4.5){float s=sin(p.x*2.2+fbm(p*.6)*5.);return pow(abs(s),.7)*.8+.2*fb2(p*5.);}",
" if(t<5.5)return fbm(p)*.5+.25;",
" if(t<6.5){vec3 a=q+vec3(vn(p*.45)*1.5);return vn(a*4.1)*.45+mix(.5,vn(a*11.3+vec3(3.1)),ff)*.55;}",
" if(t<7.5){vec2 w=wor(p);return smoothstep(.0,.07,w.y-w.x)*.55+fbm(p*3.)*.35;}",
" if(t<8.5)return fb2(p*1.3)*.6;",
" if(t<9.5){float g=smoothstep(.74,.86,vn(p*7.3+vec3(5.)));return fbm(p*2.5)*.66+.2-g*ff*.3;}",
" if(t<10.5)return sin(p.y*12.+vn(p*2.)*2.)*.35+.5+fbm(p*3.)*.2;",
" if(t<11.5){vec3 a=q+vec3(vn(p*.5)*.35);return vn(a*4.5)*.4+mix(.5,vn(a*12.+vec3(7.)),ff)*.6;}",
" if(t<12.5){return 1.-abs(fbm(p*.9)*2.-1.);}",
" if(t<13.5){vec2 w=wor(p*1.5);return smoothstep(.5,.0,w.x);}",
" vec2 w=wor(p*1.25);return smoothstep(.0,.3,w.y-w.x)*.7+.3*vn(p*3.7);}",
"vec3 lin(vec3 c){return c*c;}",
"vec3 boya(vec3 b,vec3 p,vec3 q,float t,float h){",
" if(t>.5&&t<2.5)return b*mix(.42,1.12,h);",
" if(t>3.5&&t<4.5)return b*mix(.7,1.12,h);",
" if(t>4.5&&t<5.5){float y=smoothstep(.6,.75,fbm(p*.45+vec3(3.,1.,7.)));vec3 c=mix(b,vec3(.9,.8,.55),y*.35)*mix(.78,1.1,fbm(p*.9))*mix(.93,1.05,vn(p*5.));c=mix(c,c*vec3(.82,.86,1.02),smoothstep(.45,.7,fbm(p*.5+vec3(8.))));",
"  float k=fbm(p*.8+vec3(5.,2.,1.))+.25*fb2(p*3.1);float v=1.-smoothstep(.0,.011,abs(k-.62));c=mix(c,vec3(.5,.18,.24),v*.26);",
"  float k2=fb2(p*1.9+vec3(1.,6.,4.))+.2*vn(p*6.3);float v2=1.-smoothstep(.0,.007,abs(k2-.55));c=mix(c,vec3(.62,.2,.22),v2*.15*smoothstep(.3,.6,k));return c;}",
" if(t>5.5&&t<6.5){vec3 c=b*mix(.72,1.1,h);float s=smoothstep(.78,.98,vn(q*1.5+vec3(11.))+.15*h);return mix(c,c*.55+vec3(.36,.3,.28),s*.22);}",
" if(t>6.5&&t<7.5)return mix(b*.62,b*1.06,h)*mix(vec3(.9,.86,.9),vec3(1.06,1.02,1.),vn(p*.7+vec3(4.)));",
" if(t>7.5&&t<8.5)return b*mix(.86,1.08,h);",
" if(t>8.5&&t<9.5){vec3 c=b*mix(.8,1.07,h);return mix(c,c*vec3(1.,.91,.77),smoothstep(.4,.75,vn(p*.55+vec3(3.)))*.4);}",
" if(t>9.5&&t<10.5)return b*mix(.7,1.1,h);",
" if(t>10.5&&t<11.5){float m=uLeke*smoothstep(.47,.53,fbm(p*.12+vec3(2.)));return mix(b,vec3(.05,.045,.045),m)*mix(.8,1.1,h);}",
" if(t>11.5&&t<12.5){float v=1.-smoothstep(.0,.025,abs(fbm(p*.5+vec3(9.))-.5));return mix(b*mix(.75,1.05,h),vec3(.5,.08,.08),v*.5);}",
" if(t>12.5&&t<13.5)return b*mix(.6,1.08,h);",
" if(t>13.5)return b*mix(.78,1.07,h)*mix(vec3(1.04,.93,.84),vec3(1.),vn(p*.8+vec3(6.)));",
" return b*mix(.9,1.05,h);}",
/* parlama (GGX): n·h, n·l, n·v, pürüz⁴ */
"float ggx(float nh,float nl,float nv,float a2){float d=nh*nh*(a2-1.)+1.;float k=sqrt(a2)*.5;return a2/(3.1416*d*d)*.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}",
"void main(){if(uK.x>.5&&vW.z>uK.y)discard;if(uK.x<-.5&&vW.z<uK.y)discard;if(uPick>.5){gl_FragColor=vec4(uPC,1.);return;}",
" vec3 E=uEye-vW;float uz=length(E);vec3 V=E/uz;vec3 N=normalize(vN);",
" if(!gl_FrontFacing){if(abs(uK.x)>.5){vec3 kc=lin(uKes)*(.82+.25*fbm(vW*6.));float kd=.55+.45*max(dot(vec3(0.,0.,uK.x),normalize(vec3(-.3,.5,.8))),0.);vec3 cc=kc*kd*1.05;cc=(cc*(2.51*cc+.03))/(cc*(2.43*cc+.59)+.14);gl_FragColor=vec4(sqrt(cc),1.);return;}N=-N;}",
" vec3 Ng=N;float ic=step(.5,vA.y);vec4 D=mix(uD,uD2,ic);vec4 M=mix(uM,uM2,ic);vec3 base=lin(mix(uC,uC2,ic));",
" vec3 p=vW*D.z;float tl=dot(vT,vT);vec4 T=tl>.25?vec4(vT*inversesqrt(tl),1.):vec4(0.);float kl=step(10.5,D.x)*step(D.x,11.5);float ls=mix(.08,.16,kl);vec3 q=lif(p,T,ls);",
" float ff=1.-smoothstep(.035,.1,D.z*uz*uPx);float e=(D.x>5.5&&D.x<6.5)||kl>.5?.03:.07;float h0=yuk(p,q,D.x,ff);float yog=ic>.5?clamp((vA.y-.5)*2.,0.,1.):1.;D.y*=yog;float hy=mix(.55,h0,yog);",
" if(D.x>.5){vec3 t1=normalize(cross(N,abs(N.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));vec3 t2=cross(N,t1);vec3 b1=t1*e,b2=t2*e;",
"  float g1=yuk(p+b1,q+lif(b1,T,ls),D.x,ff)-h0,g2=yuk(p+b2,q+lif(b2,T,ls),D.x,ff)-h0;N=normalize(N-D.y*(.3+.7*ff)*(g1*t1+g2*t2)/e);}",
" h0=hy;vec3 alb=boya(base,p,q,D.x,h0);if(D.x>4.5&&D.x<5.5){float f=smoothstep(.8,.5,vA.x)*smoothstep(.35,.6,fbm(p*1.7+vec3(4.,7.,1.)));alb=mix(alb,lin(vec3(.97,.9,.68))*(.9+.2*vn(p*4.))/max(vA.x,.5),f*.9);}",
/* geniş lekelenme: düz plastik görünmesin (açık-koyu ve hafif kırmızı-soluk oynama) */
" float mo=vn(vW*.9+vec3(13.))*.6+vn(vW*2.9+vec3(5.))*.4;alb*=1.+M.w*(mo-.5)*.5;alb=mix(alb,alb*vec3(1.07,.93,.9),M.w*smoothstep(.45,.8,mo)*.5);",
" float ao=vA.x;float oy=ao*mix(.7,1.,h0);vec3 aoc=pow(vec3(oy),vec3(1.3)+(vec3(1.)-clamp(alb*1.6,0.,1.))*.7);float od=.15+.85*oy;float sk=min(1.,.45+.9*M.x);",
" float nv=max(dot(N,V),.001);float r=D.w;float a2=r*r*r*r;float gec=M.y*uIc;float wr=.22+.4*gec;vec3 st=mix(vec3(1.,.85,.76),vec3(1.,.36,.27),gec);",
" vec3 Nc=normalize(mix(Ng,N,.4));float nvc=max(dot(Nc,V),.001);float isl=M.x*smoothstep(.05,.5,M.x)*(.65+.35*mo);vec3 dif=vec3(0.),spe=vec3(0.);",
/* ana ışık */
" float nl=dot(N,uL0);float ld=max(nl,0.);float wd=max((nl+wr)/(1.+wr),0.);vec3 lc=vec3(1.8,1.71,1.59);",
" dif+=lc*(ld*od+(wd*wd-ld*min(wd,1.))*st*.9+ld*(1.-od)*st*.25);",
" vec3 H=normalize(uL0+V);float F=.04+.96*pow(1.-max(dot(H,V),0.),5.);",
" spe+=lc*F*(sk*ggx(max(dot(N,H),0.),ld,nv,a2)*ld+isl*ggx(max(dot(Nc,H),0.),max(dot(Nc,uL0),0.),nvc,.0012)*max(dot(Nc,uL0),0.));",
/* dolgu ışığı (serin, yalnız yumuşak) */
" nl=dot(N,uL1);wd=max((nl+.7)/1.7,0.);dif+=vec3(.66,.7,.78)*wd*wd*(.5+.5*od);",
/* arkadan kenar ışığı */
" nl=dot(N,uL2);ld=max(nl,0.);wd=max((nl+wr)/(1.+wr),0.);lc=vec3(.8,.83,.9);dif+=lc*(ld*od+(wd*wd-ld*min(wd,1.))*st*.9);",
" H=normalize(uL2+V);F=.04+.96*pow(1.-max(dot(H,V),0.),5.);spe+=lc*F*(sk*ggx(max(dot(N,H),0.),ld,nv,a2)*ld+isl*ggx(max(dot(Nc,H),0.),max(dot(Nc,uL2),0.),nvc,.004)*max(dot(Nc,uL2),0.));",
/* ortam: gök-yer + ıslak yüzeyde ortam yansıması */
" float up=dot(N,uUst)*.5+.5;vec3 col=alb*(dif+mix(vec3(.17,.14,.135),vec3(.35,.36,.39),up)*aoc);",
" float fr=pow(1.-nv,3.);vec3 Rv=reflect(-V,Nc);float gk=smoothstep(-.35,.75,dot(Rv,uUst));float frc=pow(1.-nvc,5.);",
" spe+=mix(vec3(.05,.045,.045),vec3(.8,.84,.92),gk*gk)*(.04+.96*frc)*isl*1.1+vec3(1.,.97,.93)*smoothstep(.9,.975,dot(Rv,uL0))*isl*(.45+.5*frc);",
" col+=spe*oy*oy;",
" col+=alb*st*fr*(.12+.38*gec)*(.4+.6*oy);",
" col+=mix(alb,vec3(.8),.35)*M.z*pow(1.-nv,2.5)*(.25+.75*max(dot(Ng,uL0)*.5+.5,0.))*.9*oy;",
" col+=uSel*vec3(.10,.05,.03);",
" col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(sqrt(clamp(col,0.,1.)),1.);}"].join("\n");
function hex(c){if(Array.isArray(c))return c;c=String(c||"#b88").replace("#","");if(c.length===3)c=c.replace(/./g,"$&$&");return [parseInt(c.slice(0,2),16)/255,parseInt(c.slice(2,4),16)/255,parseInt(c.slice(4,6),16)/255]}
var DK={duz:0,tuy:1,petek:2,tanecik:3,kivrim:4,seroza:5,kas:6,akciger:7,parlak:8,kemik:9,boynuz:10,deri:11,beyin:12,villus:13,yag:14};
function dk(v){return typeof v==="number"?v:(DK[v]||0)}
/* dokuya göre gereç varsayılanları: [islak (ıslak parlama), gecis (deri altı ışık geçişi), kadife (kıl kenar ışığı), benek (lekelenme)] — parçada p.islak, p.gecis, p.kadife, p.benek ile değiştirilir (iç yüz için sonuna 2) */
var MZ=[[.35,.35,0,.25],[.25,.4,0,.5],[.3,.4,0,.4],[.15,.3,0,.5],[.4,.45,0,.4],[.6,.5,0,.3],[.4,.5,0,.5],[.5,.55,0,.6],[.85,.45,0,.3],[.06,.15,0,.5],[.3,.1,0,.4],[.03,.25,.5,.2],[.55,.5,0,.35],[.35,.45,0,.4],[.5,.6,0,.4]];
function gerec(p,d,ek){var m=(MZ[Math.round(d)]||MZ[0]).slice();["islak","gecis","kadife","benek"].forEach(function(n,i){var v=ek&&p[n+ek]!=null?p[n+ek]:p[n];if(v!=null)m[i]=+v});return m}
function birim(v){var l=v?L(+v[0]||0,+v[1]||0,+v[2]||0):0;return l>1e-6?[v[0]/l,v[1]/l,v[2]/l]:[0,0,0]}
function program(gl){function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){window.sg3GHata=gl.getShaderInfoLog(o);return null}return o}
 var v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f)return null;var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.bindAttribLocation(pr,0,"aP");gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 var u={},a={};["PV","Eye","C","C2","Kes","PC","D","D2","M","M2","K","Pick","Sel","Ic","L0","L1","L2","Ust","Px","Leke"].forEach(function(n){u[n]=gl.getUniformLocation(pr,"u"+n)});["P","N","A","T"].forEach(function(n){a[n]=gl.getAttribLocation(pr,"a"+n)});return {pr:pr,u:u,a:a}}
function tampon(gl,M,mesh){var u32=gl.getExtension("OES_element_index_uint");
 return M.parca.map(function(p,i){var m=mesh[i],o={p:p,i:i},idx=m.i;
  if(!u32&&m.p.length/3>65535){var keep=[];for(var t=0;t<idx.length;t+=3)if(idx[t]<65535&&idx[t+1]<65535&&idx[t+2]<65535)keep.push(idx[t],idx[t+1],idx[t+2]);idx=new Uint16Array(keep)}
  o.n=idx.length;o.tip=u32&&m.p.length/3>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;if(o.tip===gl.UNSIGNED_SHORT&&!(idx instanceof Uint16Array))idx=new Uint16Array(idx);
  o.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bufferData(gl.ARRAY_BUFFER,m.p,gl.STATIC_DRAW);
  o.nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.bufferData(gl.ARRAY_BUFFER,m.n,gl.STATIC_DRAW);
  o.ab=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.ab);gl.bufferData(gl.ARRAY_BUFFER,m.a,gl.STATIC_DRAW);
  /* lif yönü: köşe başına (yonF, hazırlıkta hesaplanmış) ya da parça için tek yön (yon); yoksa sıfır = eski davranış */
  if(m.t&&m.t.length===m.p.length){o.tb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.tb);gl.bufferData(gl.ARRAY_BUFFER,m.t,gl.STATIC_DRAW)}o.t=birim(p.yon);
  o.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
  o.c=hex(p.renk);o.oc=hex(p.ogret||p.renk);o.c2=hex(p.renk2||p.renk);o.kc=hex(p.kesRenk||p.renk2||p.renk);
  o.d=[dk(p.doku),p.derin!=null?p.derin:.35,p.olcek||6,p.puruz||.42];o.d2=[dk(p.doku2!=null?p.doku2:p.doku),p.derin2!=null?p.derin2:(p.derin!=null?p.derin:.35),p.olcek2||p.olcek||6,p.puruz2||p.puruz||.42];
  o.m=gerec(p,o.d[0]);o.m2=gerec(p,o.d2[0],"2");
  o.vs=m.p.length/3;return o})}
/* S: saglik3.js durum nesnesi; pick: seçim çizimi */
function ciz(S,pick,gorunur){var gl=S.gl,R=S.R,u=R.u,a=R.a;gl.useProgram(R.pr);gl.viewport(0,0,pick&&S.pw?S.pw:S.cv.width,pick&&S.pw?S.ph:S.cv.height);
 if(pick)gl.clearColor(1,1,1,1);else gl.clearColor(S.bg[0],S.bg[1],S.bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 gl.uniformMatrix4fv(u.PV,false,S.PV);gl.uniform3fv(u.Eye,S.goz);gl.uniform1f(u.Pick,pick?1:0);
 /* bakışa bağlı ışıklar: z bakana doğru, x sağ, y yukarı */
 var zx=S.goz[0]-S.hedef[0],zy=S.goz[1]-S.hedef[1],zz=S.goz[2]-S.hedef[2],zl=L(zx,zy,zz)||1;zx/=zl;zy/=zl;zz/=zl;var xx=zz,xz=-zx,xl=Math.sqrt(xx*xx+xz*xz);if(xl<1e-5){xx=1;xz=0;xl=1}xx/=xl;xz/=xl;
 var yx=zy*xz,yy=zz*xx-zx*xz,yz=-zy*xx;
 function isik(r,y,z){var v=[xx*r+yx*y+zx*z,yy*y+zy*z,xz*r+yz*y+zz*z],l=L(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]}
 gl.uniform3fv(u.L0,isik(-.55,.6,.58));gl.uniform3fv(u.L1,isik(.85,.05,.5));gl.uniform3fv(u.L2,isik(.45,.5,-.74));gl.uniform3fv(u.Ust,[yx,yy,yz]);gl.uniform1f(u.Px,0.62/Math.max(1,S.cv.height));
 var yon=S.goz[2]<S.hedef[2]?-1:1;S.parts.forEach(function(o){if(!gorunur(o))return;var kz=typeof o.p.kz==="number"?o.p.kz:(o.p.kes===2?S.M.kesZ-(S.M.kesFark||2.1):S.M.kesZ);
  gl.uniform2f(u.K,S.kes&&o.p.kes?yon:0,kz);gl.uniform3fv(u.PC,[(o.i+1)/255,0,0]);gl.uniform3fv(u.C,S.renkli?o.oc:o.c);gl.uniform3fv(u.C2,S.renkli?o.oc:o.c2);gl.uniform3fv(u.Kes,o.kc);
  gl.uniform4fv(u.D,o.d);gl.uniform4fv(u.D2,o.d2);gl.uniform4fv(u.M,o.m);gl.uniform4fv(u.M2,o.m2);gl.uniform1f(u.Sel,!pick&&S.sec===o.i?1:0);gl.uniform1f(u.Ic,o.p.isik===0?0:1);gl.uniform1f(u.Leke,o.p.leke===0?0:1);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.enableVertexAttribArray(a.P);gl.vertexAttribPointer(a.P,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.enableVertexAttribArray(a.N);gl.vertexAttribPointer(a.N,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.ab);gl.enableVertexAttribArray(a.A);gl.vertexAttribPointer(a.A,2,gl.FLOAT,false,0,0);
  if(a.T>=0){if(o.tb){gl.bindBuffer(gl.ARRAY_BUFFER,o.tb);gl.enableVertexAttribArray(a.T);gl.vertexAttribPointer(a.T,3,gl.FLOAT,false,0,0)}else{gl.disableVertexAttribArray(a.T);gl.vertexAttrib3f(a.T,o.t[0],o.t[1],o.t[2])}}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.drawElements(gl.TRIANGLES,o.n,o.tip,0)});
 if(a.T>=0)gl.disableVertexAttribArray(a.T)}
window.sg3SDF=Q;window.sg3Gercek={hazirla:hazirla,program:program,tampon:tampon,ciz:ciz,onbellek:ONB,agOrBasla:agOrBasla,agOrAdim:agOrAdim,agOrBitir:agOrBitir};
})();
