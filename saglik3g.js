/* YemAkıl Sağlık — gerçekçi 3 boyutlu model motoru (V249).
   Dış kütüphane yok. Organlar "uzaklık alanı" (SDF) ile yumuşak geçişli hacimler olarak tanımlanır, telefonda yüzeye çevrilir
   (surface nets), yüzey dokusu (işkembe tüyleri, börkenek peteği, kıvrımlar, yağ ve damarlar…) çizim sırasında kodla işlenir.
   Islak doku ışığı (GGX), derinlik gölgesi (AO), deri altı ışık geçişi ve doğal organ renkleri kullanılır. İlaç ve doz yazılmaz.
   Model tanımı: sg3Model(k,{gercekci:true, parca:[{ad,ac,et,sdf:function(x,y,z){},kutu:[[x0,y0,z0],[x1,y1,z1]],h,renk,renk2,doku,doku2,olcek,olcek2,puruz,ic:fn,kesRenk,kes,ic}]}) */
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
Q.duvar=function(d,t){return Math.max(d,-d-t)};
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
function agOrAdim(G,son){var B=G.B,h=G.h,nx=G.n[0],ny=G.n[1],nz=G.n[2],V=G.V,E=G.E,f=G.f,o=G.o,r=B*h*0.87*1.7;
 while(G.bz<nz-1){var bz=G.bz,by,bx,i,j,k;
  for(by=0;by<ny-1;by+=B)for(bx=0;bx<nx-1;bx+=B){var cx=o[0]+(bx+B/2)*h,cy=o[1]+(by+B/2)*h,cz=o[2]+(bz+B/2)*h,d=f(cx,cy,cz),uzak=Math.abs(d)>r;
   for(k=bz;k<=Math.min(bz+B,nz-1);k++)for(j=by;j<=Math.min(by+B,ny-1);j++)for(i=bx;i<=Math.min(bx+B,nx-1);i++){var q=i+nx*(j+ny*k);if(E[q])continue;
    if(uzak){if(V[q]!==V[q])V[q]=d}else{V[q]=f(o[0]+i*h,o[1]+j*h,o[2]+k*h);E[q]=1}}}
  G.bz+=B;if(Date.now()>son)return false}
 return true}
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
var ONB={};
function hazirla(k,M,ilerle,bitti){if(ONB[k]){bitti(ONB[k]);return}
 var P=M.parca,n=P.length,durum={i:0,G:null,faz:0,mesh:[],vi:0},dil=M.hiz||1;
 function genel(x,y,z,haric){var d=1e9;for(var i=0;i<n;i++){if(P[i].ic&&!P[i].aoIc)continue;if(i===haric&&!P[i].aoKendi)continue;d=Math.min(d,P[i].sdf(x,y,z))}return d}
 function adim(){var son=Date.now()+28;
  while(Date.now()<son){var p=P[durum.i];
   if(durum.faz===0){var h=(p.h||M.h||0.07)*dil;var kb=p.kutu,pd=p.pay!=null?p.pay:0.15;durum.G=agOrBasla(p.sdf,[[kb[0][0]-pd,kb[0][1]-pd,kb[0][2]-pd],[kb[1][0]+pd,kb[1][1]+pd,kb[1][2]+pd]],h);durum.faz=1}
   if(durum.faz===1){if(!agOrAdim(durum.G,son))break;var m=agOrBitir(durum.G);m.n=new Float32Array(m.p.length);m.a=new Float32Array(m.p.length/3*2);durum.m=m;durum.vi=0;durum.faz=2;durum.G=null}
   if(durum.faz===2){var m2=durum.m,f=p.sdf,e=(p.h||M.h||0.07)*0.5,ao=M.ao||0.35,nv=m2.p.length/3,ki=p.icMi,ic=p.ic;
    while(durum.vi<nv&&Date.now()<son){var v=durum.vi,x=m2.p[v*3],y=m2.p[v*3+1],z=m2.p[v*3+2];
     var gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),gl=L(gx,gy,gz)||1;gx/=gl;gy/=gl;gz/=gl;m2.n[v*3]=gx;m2.n[v*3+1]=gy;m2.n[v*3+2]=gz;
     var o=0,s;for(s=1;s<=4;s++){var dd=ao*s/4,g=Math.min(genel(x+gx*dd,y+gy*dd,z+gz*dd,durum.i),f(x+gx*dd,y+gy*dd,z+gz*dd));o+=Math.max(0,dd-g)/dd/s}
     m2.a[v*2]=Math.max(0.25,1-o*0.9);m2.a[v*2+1]=ki?(ki(x,y,z)?1:0):0;durum.vi++}
    if(durum.vi>=nv){durum.mesh.push(m2);durum.i++;durum.faz=0;if(durum.i>=n){ONB[k]=durum.mesh;ilerle(1);bitti(durum.mesh);return}}}}
  ilerle((durum.i+(durum.faz===1&&durum.G?durum.G.bz/durum.G.n[2]*0.7:durum.faz===2?0.7+0.3*durum.vi/(durum.m.p.length/3):0))/n);setTimeout(adim,0)}
 setTimeout(adim,0)}

/* ================= çizici ================= */
var VS="attribute vec3 aP,aN;attribute vec2 aA;uniform mat4 uPV;varying vec3 vW,vN;varying vec2 vA;void main(){vW=aP;vN=aN;vA=aA;gl_Position=uPV*vec4(aP,1.);}";
var FS=[
"#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif",
"varying vec3 vW,vN;varying vec2 vA;uniform vec3 uEye,uC,uC2,uKes,uPC;uniform vec4 uD,uD2;uniform vec2 uK;uniform float uPick,uSel,uIc;",
"float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}",
"vec3 h3(vec3 p){return vec3(h1(p),h1(p+17.13),h1(p+31.71));}",
"float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1.,0.,0.)),f.x),mix(h1(i+vec3(0.,1.,0.)),h1(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h1(i+vec3(0.,0.,1.)),h1(i+vec3(1.,0.,1.)),f.x),mix(h1(i+vec3(0.,1.,1.)),h1(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}",
"float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}",
"vec2 wor(vec3 p){vec3 i=floor(p),f=fract(p);float d1=8.,d2=8.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(float(x),float(y),float(z));vec3 r=g+h3(i+g)*.85-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}}return sqrt(vec2(d1,d2));}",
/* doku yükseklikleri: 0 düz,1 tüy(papilla),2 petek,3 ince tanecik,4 kıvrım,5 seroza,6 kas lifi,7 akciğer lobülü,8 parlak organ,9 kemik,10 boynuz/tırnak,11 deri-kıl,12 beyin kıvrımı,13 bağırsak tüyü,14 yağ */
"float yuk(vec3 p,float t){",
" if(t<.5)return .5;",
" if(t<1.5){vec2 w=wor(p);return smoothstep(.55,.0,w.x)*.85+.15*vn(p*4.);}",
" if(t<2.5){vec2 w=wor(p);float e=w.y-w.x;return (1.-smoothstep(.0,.1,e))*.85+.25*smoothstep(.5,.0,w.x)*vn(p*6.);}",
" if(t<3.5)return fbm(p*2.);",
" if(t<4.5){float s=sin(p.x*2.2+fbm(p*.6)*5.);return pow(abs(s),.7)*.8+.2*fbm(p*5.);}",
" if(t<5.5)return fbm(p)*.5+.25;",
" if(t<6.5)return sin(p.y*7.+fbm(p*.5)*4.)*.35+.5+fbm(p*3.)*.15;",
" if(t<7.5){vec2 w=wor(p);return smoothstep(.0,.07,w.y-w.x)*.55+fbm(p*3.)*.35;}",
" if(t<8.5)return fbm(p*1.3)*.6;",
" if(t<9.5)return fbm(p*2.5)*.7;",
" if(t<10.5)return sin(p.y*12.+vn(p*2.)*2.)*.35+.5+fbm(p*3.)*.2;",
" if(t<11.5)return fbm(vec3(p.x*.4,p.y*5.,p.z*.4));",
" if(t<12.5){return 1.-abs(fbm(p*.9)*2.-1.);}",
" if(t<13.5){vec2 w=wor(p*1.5);return smoothstep(.5,.0,w.x);}",
" return fbm(p*1.5)*.8;}",
"vec3 lin(vec3 c){return c*c;}",
"vec3 boya(vec3 b,vec3 p,float t,float h){",
" if(t>.5&&t<2.5)return b*mix(.42,1.12,h);",
" if(t>3.5&&t<4.5)return b*mix(.7,1.12,h);",
" if(t>4.5&&t<5.5){float y=smoothstep(.6,.75,fbm(p*.45+vec3(3.,1.,7.)));vec3 c=mix(b,vec3(.9,.8,.55),y*.35)*mix(.78,1.1,fbm(p*.9))*mix(.92,1.05,fbm(p*5.));c=mix(c,c*vec3(.82,.86,1.02),smoothstep(.45,.7,fbm(p*.5+vec3(8.))));float q=fbm(p*.8+vec3(5.,2.,1.))+.25*fbm(p*3.1);float v=1.-smoothstep(.0,.012,abs(q-.62));c=mix(c,vec3(.45,.12,.2),v*.4);return c;}",
" if(t>5.5&&t<6.5)return b*mix(.78,1.08,h);",
" if(t>6.5&&t<7.5)return mix(b*.62,b*1.06,h);",
" if(t>7.5&&t<8.5)return b*mix(.86,1.08,h);",
" if(t>9.5&&t<10.5)return b*mix(.7,1.1,h);",
" if(t>10.5&&t<11.5){float m=smoothstep(.47,.53,fbm(p*.12+vec3(2.)));return mix(b,vec3(.05,.045,.045),m);}",
" if(t>11.5&&t<12.5){float v=1.-smoothstep(.0,.025,abs(fbm(p*.5+vec3(9.))-.5));return mix(b*mix(.75,1.05,h),vec3(.5,.08,.08),v*.5);}",
" if(t>12.5&&t<13.5)return b*mix(.6,1.08,h);",
" if(t>13.5)return b*mix(.9,1.06,h);",
" return b*mix(.9,1.05,h);}",
"void main(){if(uK.x>.5&&vW.z>uK.y)discard;if(uPick>.5){gl_FragColor=vec4(uPC,1.);return;}",
" vec3 V=normalize(uEye-vW);vec3 N=normalize(vN);",
" if(!gl_FrontFacing){if(uK.x>.5){vec3 kc=lin(uKes)*(.82+.25*fbm(vW*6.));float kd=.55+.45*max(dot(vec3(0.,0.,1.),normalize(vec3(-.3,.5,.8))),0.);vec3 cc=kc*kd*1.05;cc=(cc*(2.51*cc+.03))/(cc*(2.43*cc+.59)+.14);gl_FragColor=vec4(sqrt(cc),1.);return;}N=-N;}",
" float ic=step(.5,vA.y);vec4 D=mix(uD,uD2,ic);vec3 base=lin(mix(uC,uC2,ic));",
" vec3 p=vW*D.z;float e=.07;float h0=yuk(p,D.x);",
" if(D.x>.5){vec3 g=vec3(yuk(p+vec3(e,0.,0.),D.x)-h0,yuk(p+vec3(0.,e,0.),D.x)-h0,yuk(p+vec3(0.,0.,e),D.x)-h0)/e;N=normalize(N-D.y*(g-dot(g,N)*N));}",
" vec3 alb=boya(base,p,D.x,h0);if(D.x>4.5&&D.x<5.5){float f=smoothstep(.8,.55,vA.x);alb=mix(alb,lin(vec3(.97,.9,.68))*(.9+.2*fbm(p*4.))/max(vA.x,.5),f*.9);}float ao=vA.x*mix(.72,1.,h0);",
" float r=D.w;float a2=r*r*r*r;vec3 col=vec3(0.);",
" vec3 Ls[3];Ls[0]=normalize(vec3(-.45,.75,.55));Ls[1]=normalize(vec3(.75,.15,.45));Ls[2]=normalize(vec3(.1,-.5,-.8));",
" float Li[3];Li[0]=2.1;Li[1]=.75;Li[2]=.55;",
" for(int i=0;i<3;i++){vec3 Lv=Ls[i];float nl=dot(N,Lv);float w=(nl+.38)/1.38;float dif=max(w,0.);",
"  vec3 H=normalize(Lv+V);float nh=max(dot(N,H),0.);float dn=nh*nh*(a2-1.)+1.;float Dg=a2/(3.1416*dn*dn);float F=.035+.965*pow(1.-max(dot(H,V),0.),5.);",
"  float sp=Dg*F*max(nl,0.)/(4.*max(dot(N,V),.15)*max(nl,.15)+.0001)*max(nl,0.);",
"  col+=Li[i]*(alb*dif*vec3(1.,.93,.9)+vec3(sp)*ao);}",
" float fr=pow(1.-max(dot(N,V),0.),3.);",
" col+=alb*mix(vec3(.16,.15,.17),vec3(.34,.33,.35),N.y*.5+.5)*ao*1.3;",
" col+=alb*vec3(1.,.38,.32)*fr*.35*uIc;",
" col*=ao;col+=uSel*vec3(.10,.05,.03);",
" col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(sqrt(clamp(col,0.,1.)),1.);}"].join("\n");
function hex(c){if(Array.isArray(c))return c;c=String(c||"#b88").replace("#","");if(c.length===3)c=c.replace(/./g,"$&$&");return [parseInt(c.slice(0,2),16)/255,parseInt(c.slice(2,4),16)/255,parseInt(c.slice(4,6),16)/255]}
var DK={duz:0,tuy:1,petek:2,tanecik:3,kivrim:4,seroza:5,kas:6,akciger:7,parlak:8,kemik:9,boynuz:10,deri:11,beyin:12,villus:13,yag:14};
function dk(v){return typeof v==="number"?v:(DK[v]||0)}
function program(gl){function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){window.sg3GHata=gl.getShaderInfoLog(o);return null}return o}
 var v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f)return null;var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 var u={},a={};["PV","Eye","C","C2","Kes","PC","D","D2","K","Pick","Sel","Ic"].forEach(function(n){u[n]=gl.getUniformLocation(pr,"u"+n)});["P","N","A"].forEach(function(n){a[n]=gl.getAttribLocation(pr,"a"+n)});return {pr:pr,u:u,a:a}}
function tampon(gl,M,mesh){var u32=gl.getExtension("OES_element_index_uint");
 return M.parca.map(function(p,i){var m=mesh[i],o={p:p,i:i},idx=m.i;
  if(!u32&&m.p.length/3>65535){var keep=[];for(var t=0;t<idx.length;t+=3)if(idx[t]<65535&&idx[t+1]<65535&&idx[t+2]<65535)keep.push(idx[t],idx[t+1],idx[t+2]);idx=new Uint16Array(keep)}
  o.n=idx.length;o.tip=u32&&m.p.length/3>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;if(o.tip===gl.UNSIGNED_SHORT&&!(idx instanceof Uint16Array))idx=new Uint16Array(idx);
  o.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bufferData(gl.ARRAY_BUFFER,m.p,gl.STATIC_DRAW);
  o.nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.bufferData(gl.ARRAY_BUFFER,m.n,gl.STATIC_DRAW);
  o.ab=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,o.ab);gl.bufferData(gl.ARRAY_BUFFER,m.a,gl.STATIC_DRAW);
  o.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
  o.c=hex(p.renk);o.c2=hex(p.renk2||p.renk);o.kc=hex(p.kesRenk||p.renk2||p.renk);
  o.d=[dk(p.doku),p.derin!=null?p.derin:.35,p.olcek||6,p.puruz||.42];o.d2=[dk(p.doku2!=null?p.doku2:p.doku),p.derin2!=null?p.derin2:(p.derin!=null?p.derin:.35),p.olcek2||p.olcek||6,p.puruz2||p.puruz||.42];
  o.vs=m.p.length/3;return o})}
/* S: saglik3.js durum nesnesi; pick: seçim çizimi */
function ciz(S,pick,gorunur){var gl=S.gl,R=S.R,u=R.u,a=R.a;gl.useProgram(R.pr);gl.viewport(0,0,S.cv.width,S.cv.height);
 if(pick)gl.clearColor(1,1,1,1);else gl.clearColor(S.bg[0],S.bg[1],S.bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 gl.uniformMatrix4fv(u.PV,false,S.PV);gl.uniform3fv(u.Eye,S.goz);gl.uniform1f(u.Pick,pick?1:0);
 S.parts.forEach(function(o){if(!gorunur(o))return;var kz=typeof o.p.kz==="number"?o.p.kz:(o.p.kes===2?S.M.kesZ-(S.M.kesFark||2.1):S.M.kesZ);
  gl.uniform2f(u.K,S.kes&&o.p.kes?1:0,kz);gl.uniform3fv(u.PC,[(o.i+1)/255,0,0]);gl.uniform3fv(u.C,o.c);gl.uniform3fv(u.C2,o.c2);gl.uniform3fv(u.Kes,o.kc);
  gl.uniform4fv(u.D,o.d);gl.uniform4fv(u.D2,o.d2);gl.uniform1f(u.Sel,!pick&&S.sec===o.i?1:0);gl.uniform1f(u.Ic,o.p.isik===0?0:1);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.enableVertexAttribArray(a.P);gl.vertexAttribPointer(a.P,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.nb);gl.enableVertexAttribArray(a.N);gl.vertexAttribPointer(a.N,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,o.ab);gl.enableVertexAttribArray(a.A);gl.vertexAttribPointer(a.A,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.drawElements(gl.TRIANGLES,o.n,o.tip,0)})}
window.sg3SDF=Q;window.sg3Gercek={hazirla:hazirla,program:program,tampon:tampon,ciz:ciz,onbellek:ONB,agOrBasla:agOrBasla,agOrAdim:agOrAdim,agOrBitir:agOrBitir};
})();

/* ================= gerçekçi modeller ================= */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax;
/* ---- dört mide ---- */
var olukY=[],i;for(i=0;i<16;i++){var a=i/16*2*Math.PI;olukY.push([1.15+3.55*Math.cos(a),-0.25+0.22*Math.sin(2*a)+0.15*Math.cos(a),0.5+1.95*Math.sin(a)])}
var OL=Q.yol(olukY,0.16,true,5);
var arka=[],alt=[];for(i=0;i<=8;i++){var b=-1.75+i/8*3.5;arka.push([2.95+0.35*Math.cos(b),-0.1+2.0*Math.cos(b),0.5+1.95*Math.sin(b)]);alt.push([3.4-0.3*Math.cos(b),-0.35-1.95*Math.cos(b),0.5+1.9*Math.sin(b)])}
var AO=Q.yol(arka,0.13,false,5),AL=Q.yol(alt,0.13,false,5);
function rumen(x,y,z){var d=E(x,y,z,[1.0,0.62,0.5],[3.2,1.62,1.75]);d=sm(d,E(x,y,z,[1.2,-0.95,0.5],[3.0,1.5,1.72]),0.6);
 d=sm(d,K(x,y,z,[3.65,0.95,0.5],1.2),0.7);d=sm(d,K(x,y,z,[3.75,-1.25,0.5],1.12),0.7);d=sm(d,E(x,y,z,[-1.55,0.45,0.4],[1.15,1.05,1.1]),0.6);
 if(d<0.6){var o=Q.yolD(OL,x,y,z)+0.12*Math.max(0,-0.6-x)+0.05*Q.fbm(x*.8,0,z*.8,2);d=sx(d,-o,0.3);d=sx(d,-(Q.yolD(AO,x,y,z)+0.06*Q.fbm(0,y,z,2)),0.28)}
 return d<0.6?d+0.22*(Q.fbm(x*.75+3,y*.75,z*.75,3)-0.45)+0.025*(Q.fbm(x*4,y*4,z*4,2)-0.5):d}
function retik(x,y,z){return E(x,y,z,[-2.6,-0.95,0.3],[1.15,1.12,1.05])}
function omas(x,y,z){return E(x,y,z,[-1.55,-0.6,-1.65],[1.02,1.0,0.95])}
var ABO=Q.yol([[-2.3,-2.05,-1.2],[-1.1,-2.5,-1.35],[0.4,-2.6,-1.45],[1.6,-2.3,-1.55],[2.4,-1.6,-1.6],[2.7,-0.95,-1.6]],function(t){return t<.12?.55+t*2.6:(.87-.62*Math.pow((t-.12)/.88,1.4))},false,10);
function abo(x,y,z){var d=Q.yolD(ABO,x,y,z,0.15);return d<0.25?d+0.04*(Q.fbm(x*2,y*2,z*2,2)-0.5):d}
var YB=Q.yol([[-5.4,2.4,0],[-4,1.75,0.1],[-2.9,1.0,0.25],[-2.1,0.35,0.3]],0.27,false,8);
var DU=Q.yol([[2.7,-0.95,-1.6],[2.75,-0.2,-1.75],[2.2,0.45,-1.9],[1.1,0.6,-2.0],[0.1,0.5,-2.05]],0.21,false,8);
window.sg3Model("mide",{gercekci:true,ad:"Dört mide bölmesi",hedef:[0,-0.6,-0.2],uzak:15,yaw:0.55,pitch:0.18,kesZ:0.45,kesFark:2.1,h:0.075,
 not:"Hayvanın sol yanından bakış. İşkembe solda, kırkbayır ve şirden sağ taraftadır; modeli çevirince görünürler. Kesit düğmesi işkembenin tüylü iç yüzünü, börkeneğin peteğini, kırkbayırın yapraklarını ve şirdenin kıvrımlarını gösterir.",
 parca:[
 {ad:"Yemek borusu",ac:"Yutulan lokmayı ağızdan işkembe–börkenek girişine taşır. Geviş lokması ve geğirilen gaz da aynı borudan geri gelir.",et:[-4.2,1.9,0.1],kutu:[YB.mn,YB.mx],h:0.05,
  sdf:function(x,y,z){return Q.yolD(YB,x,y,z)},renk:"#c79189",doku:"kas",olcek:5,derin:.25,puruz:.38},
 {ad:"İşkembe",ac:"En büyük bölme; yetişkin sığırda 100–150 litre alır. İç yüzü yem emen sık tüylerle (papilla) kaplıdır. Üstte gaz, ortada yüzen kaba yem tabakası (lif yatağı), altta sıvı bulunur. Dışındaki oluklar onu keselere ayırır; oluklarda yağ birikir. Sol açlık çukurunda elle hissedilen yer burasıdır.",kes:1,et:[1.4,2.25,0.5],
  kutu:[[-2.9,-2.7,-1.5],[5.1,2.45,2.5]],sdf:function(x,y,z){return Q.duvar(rumen(x,y,z),0.13)},icMi:function(x,y,z){return rumen(x,y,z)<-0.065},
  renk:"#c4a090",doku:"seroza",olcek:1.6,derin:.18,puruz:.36,renk2:"#6e5532",doku2:"tuy",olcek2:13,derin2:.9,puruz2:.55,kesRenk:"#b07d70"},
 {ad:"Börkenek",ac:"İşkembenin önündeki küçük bölme. İç yüzü bal peteği gibi gözlüdür; yemi inceliğine göre ayırır, yutulan tel ve çivi dibinde toplanır. Hemen önünde diyafram ve kalp vardır.",kes:1,et:[-3.6,-1.9,0.3],
  kutu:[[-3.8,-2.1,-0.8],[-1.4,0.2,1.4]],h:0.06,sdf:function(x,y,z){return Q.duvar(retik(x,y,z),0.11)},icMi:function(x,y,z){return retik(x,y,z)<-0.055},
  renk:"#b99486",doku:"seroza",olcek:1.6,derin:.18,renk2:"#7d6a52",doku2:"petek",olcek2:4.2,derin2:1.1,puruz2:.6,kesRenk:"#a8786c"},
 {ad:"Kırkbayır",ac:"Top biçimli, içi kitap yaprağı gibi kat kat olan üçüncü bölme. Yemin suyunu emer ve iri parçaları geri tutar. Hayvanın sağ tarafındadır.",kes:2,et:[-1.9,0.75,-1.7],
  kutu:[[-2.6,-1.65,-2.65],[-0.5,0.45,-0.65]],h:0.05,sdf:function(x,y,z){return Q.duvar(omas(x,y,z),0.09)},icMi:function(x,y,z){return omas(x,y,z)<-0.045},
  renk:"#a87c70",doku:"seroza",olcek:1.8,derin:.2,renk2:"#5c4632",doku2:"tanecik",olcek2:9,derin2:.5,kesRenk:"#93685a"},
 {ad:"Şirden (asıl mide)",ac:"Asit ve sindirim sıvısı salgılayan dördüncü bölme. Karnın tabanında, sağa yakın uzanır; geniş başlar, mide kapısına doğru daralır. İç yüzü kırmızımsı, yumuşak ve uzun kıvrımlıdır.",kes:2,et:[0.4,-3.5,-1.4],
  kutu:[[ABO.mn[0],ABO.mn[1],ABO.mn[2]],[ABO.mx[0],ABO.mx[1],ABO.mx[2]]],h:0.055,sdf:function(x,y,z){return Q.duvar(abo(x,y,z),0.09)},icMi:function(x,y,z){return abo(x,y,z)<-0.045},
  renk:"#c99486",doku:"seroza",olcek:1.8,derin:.18,renk2:"#b9524c",doku2:"kivrim",olcek2:3.2,derin2:1.0,puruz2:.3,kesRenk:"#a8574f"},
 {ad:"Onikiparmak bağırsağı",ac:"Şirdenden çıkan yemin ince bağırsağa girdiği ilk bölüm. Mide kapısı (pilor) şirden ile burası arasındadır.",et:[1.3,1.25,-2.1],kutu:[DU.mn,DU.mx],h:0.045,
  sdf:function(x,y,z){return Q.yolD(DU,x,y,z)},renk:"#d4a596",doku:"seroza",olcek:2.2,derin:.18},
 {ad:"Lif yatağı",ac:"İşkembenin ortasında yüzen kaba yem tabakası. Geviş lokması buradan alınır; kaba yem yetersizse bu tabaka incelir ve geviş azalır.",ic:1,kes:1,et:[-0.6,0.5,2.35],
  kutu:[[-2.9,-0.9,-1.5],[5.1,1.4,2.5]],sdf:function(x,y,z){return sx(sx(rumen(x,y,z)+0.2,y-0.65-0.45*Q.fbm(x*1.2,0,z*1.2,3),0.08),-0.25-y+0.35*Q.fbm(x*1.4,1,z*1.4,3),0.08)},
  renk:"#6b5d2e",doku:"kas",olcek:9,derin:.9,puruz:.75,kesRenk:"#62562c"},
 {ad:"Sıvı ve incelmiş yem",ac:"İşkembenin alt kısmındaki sulu karışım. Mikropların çoğu burada çalışır; yeterince incelen yem buradan börkeneğe ve kırkbayıra geçer.",ic:1,kes:1,et:[0.2,-1.9,2.35],
  kutu:[[-2.9,-2.7,-1.5],[5.1,-0.9,2.5]],sdf:function(x,y,z){return sx(rumen(x,y,z)+0.18,y+1.35,0.04)},
  renk:"#4e4424",doku:"parlak",olcek:2,derin:.08,puruz:.16,kesRenk:"#4a4122"},
 {ad:"İşkembe sütunu (kas bandı)",ac:"İşkembeyi keselere ayıran kalın kas bantları. Kasılarak içeriği karıştırır ve gazı yemek borusuna doğru iter.",ic:1,kes:1,et:[3.9,-0.15,1.2],
  kutu:[[-2.6,-0.6,-1.4],[4.9,0.2,2.4]],sdf:function(x,y,z){var r=rumen(x,y,z);return sx(sx(Q.duvar(r+0.1,0.55),Math.abs(y+0.2)-0.13,0.06),-(x-0.3),0.3)},
  renk:"#7a5e3a",doku:"tuy",olcek:13,derin:.6,puruz:.55,kesRenk:"#a06a58"},
 {ad:"Kırkbayır yaprakları",ac:"Kırkbayırın içini dolduran ince yapraklar. Yem bu yaprakların arasında sıkışır; suyu ve tuzları emilir.",ic:2,kes:2,et:[-1.55,-0.55,-0.4],
  kutu:[[-2.5,-1.55,-2.55],[-0.6,0.35,-0.75]],h:0.028,sdf:function(x,y,z){var r=omas(x,y,z)+0.07,q=x+1.55,m=q-0.15*Math.round(q/0.15);return Math.max(r,Math.abs(m)-0.022)},
  renk:"#6a523a",doku:"tanecik",olcek:12,derin:.6,puruz:.6,kesRenk:"#5e4632"}
 ]});
})();
