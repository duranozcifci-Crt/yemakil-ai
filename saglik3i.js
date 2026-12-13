/* YemAkıl Sağlık — bütün inek (gerçekçi 3B, katmanlı): dış görünüş → kaslar → iskelet ve iç organlar. Motor: saglik3g.js. İlaç ve doz yazılmaz.
   Eksenler: -x hayvanın önü (baş solda), +y yukarı (yer y=0), +z hayvanın sol yanı. 1 birim ≈ 25 cm (cidago ≈ 5,75 birim ≈ 144 cm).
   Katman alanı: kat (0 dış görünüş, 1 kaslar, 2 iskelet ve iç organlar; birden çok katmanda görünen parçada dizi).
   Görüntüleyici katmanı destekliyorsa (window.sg3Kat) bakış düğmeleri katman seçer; desteklemiyorsa eski düzen: Kesit = iskelet ve organlar, İçerik = kaslar.
   Çiftler (bacak, kaburga, boynuz…) |z| ile tek alanda aynalanır. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;
var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,L=Q.L,YENI=!!window.sg3Kat,i,j;
function ab(v){return v<0?-v:v}
function kis(v,a,b){return v<a?a:v>b?b:v}
function ss(a,b,v){v=kis((v-a)/(b-a),0,1);return v*v*(3-2*v)}
/* eğri boru: kutusunun dışında güvenli alt sınır döner (yumuşak birleşimde sahte kabarıklık yapmaz) */
function T(pts,r,ad){return Q.yol(pts,r,false,ad||4)}
function TD(Y,x,y,z,k){var dx=Math.max(Y.mn[0]-x,0,x-Y.mx[0]),dy=Math.max(Y.mn[1]-y,0,y-Y.mx[1]),dz=Math.max(Y.mn[2]-z,0,z-Y.mx[2]);if(dx+dy+dz>0)return L(dx,dy,dz)+0.3;return Q.yolD(Y,x,y,z,k)}
/* yarıçap çizelgesi: [[t,r],…] arasında doğrusal */
function rf(tab){return function(t){for(var a=1;a<tab.length;a++)if(t<=tab[a][0]){var p=tab[a-1],q=tab[a];return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0]||1)}return tab[tab.length-1][1]}}
/* önceden hazırlanmış koni parçası; s: z yönünde yassılık (s>1 daha ince) */
function KN(a,b,r1,r2,s){s=s||1;var Y=T([[a[0],a[1],a[2]*s],[b[0],b[1],b[2]*s]],function(t){return r1+(r2-r1)*t},1);Y.zs=s;return Y}
function KD(Y,x,y,z){return TD(Y,x,y,z*Y.zs)/Y.zs}
/* xy düzleminde çokgen (yandan bakış sınırı): işaretli uzaklık */
function cok(v){var mn=[1e9,1e9],mx=[-1e9,-1e9];v.forEach(function(p){mn[0]=Math.min(mn[0],p[0]);mn[1]=Math.min(mn[1],p[1]);mx[0]=Math.max(mx[0],p[0]);mx[1]=Math.max(mx[1],p[1])});return {v:v,mn:mn,mx:mx}}
function cokD(C,px,py){var v=C.v,n=v.length,d=1e9,s=1,a,b;for(a=0,b=n-1;a<n;b=a++){var ex=v[b][0]-v[a][0],ey=v[b][1]-v[a][1],wx=px-v[a][0],wy=py-v[a][1],t=kis((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1),bx=wx-ex*t,by=wy-ey*t,dd=bx*bx+by*by;if(dd<d)d=dd;
  var c1=py>=v[a][1],c2=py<v[b][1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s}return s*Math.sqrt(d)}
/* üçgen levha (iq): a,b,c köşeli üçgene uzaklık */
function ucg(a,b,c){function f(p,q){return [q[0]-p[0],q[1]-p[1],q[2]-p[2]]}function cr(u,v){return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}var ba=f(a,b),cb=f(b,c),ac=f(c,a),n=cr(ba,ac);return {a:a,b:b,c:c,ba:ba,cb:cb,ac:ac,n:n,e1:cr(ba,n),e2:cr(cb,n),e3:cr(ac,n),n2:n[0]*n[0]+n[1]*n[1]+n[2]*n[2]}}
function d3(u,v){return u[0]*v[0]+u[1]*v[1]+u[2]*v[2]}
function ucgD(U,x,y,z){var pa=[x-U.a[0],y-U.a[1],z-U.a[2]],pb=[x-U.b[0],y-U.b[1],z-U.b[2]],pc=[x-U.c[0],y-U.c[1],z-U.c[2]];
 function kn(e,p){var t=kis(d3(e,p)/d3(e,e),0,1),qx=e[0]*t-p[0],qy=e[1]*t-p[1],qz=e[2]*t-p[2];return qx*qx+qy*qy+qz*qz}
 var s=(d3(U.e1,pa)<0?-1:1)+(d3(U.e2,pb)<0?-1:1)+(d3(U.e3,pc)<0?-1:1);if(s<2)return Math.sqrt(Math.min(kn(U.ba,pa),kn(U.cb,pb),kn(U.ac,pc)));var q=d3(U.n,pa);return Math.sqrt(q*q/U.n2)}
/* baş: tasarım ölçüsünde çizilir, ense çevresinde BO kat büyütülür */
var BO=1.25,BP=[-4.9,5.5];
function HB(p){return [BP[0]+(p[0]-BP[0])*BO,BP[1]+(p[1]-BP[1])*BO,p[2]*BO]}
function HBk(a,b){var p=HB(a),q=HB(b);return [[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.min(p[2],q[2])],[Math.max(p[0],q[0]),Math.max(p[1],q[1]),Math.max(p[2],q[2])]]}
function bas(f){return function(x,y,z){return f(BP[0]+(x-BP[0])/BO,BP[1]+(y-BP[1])/BO,z/BO)*BO}}

/* ================= 1) DIŞ GÖRÜNÜŞ ================= */
/* gövde: boyuna istasyonlarda kesit (x, üst, alt, en geniş yer yüksekliği, yarı genişlik, üst yarının köşeliliği) */
var GS=[[-3.45,4.75,3.45,4.05,0.32,2],[-3.0,5.38,2.85,4.0,0.8,2],[-2.5,5.72,2.58,3.9,0.97,2],[-1.8,5.68,2.5,3.8,1.08,2],[-1.0,5.6,2.4,3.7,1.3,2],[-0.2,5.58,2.3,3.6,1.45,2],[0.5,5.6,2.3,3.58,1.5,2.1],[1.1,5.63,2.5,3.8,1.4,2.2],[1.7,5.7,2.95,4.3,1.22,2.6],[2.35,5.74,3.3,4.7,1.1,2.8],[3.0,5.7,3.85,4.9,0.82,2.6],[3.45,5.55,4.5,5.05,0.4,2]];
var GN=160,GX0=GS[0][0],GX1=GS[GS.length-1][0],GT=[];
(function(){function cr(a,b,c,d,t){return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)}
 for(i=0;i<=GN;i++){var x=GX0+(GX1-GX0)*i/GN,s=0;while(s<GS.length-2&&x>GS[s+1][0])s++;var t=(x-GS[s][0])/(GS[s+1][0]-GS[s][0]),A=GS[Math.max(0,s-1)],B=GS[s],C=GS[s+1],D=GS[Math.min(GS.length-1,s+2)],o=[];
  for(j=1;j<6;j++)o.push(cr(A[j],B[j],C[j],D[j],t));GT.push(o)}})();
/* gövde kesit ölçüsü: [üst, alt, en geniş yer, yarı genişlik, köşelilik] */
function gk(x){var f=(kis(x,GX0,GX1)-GX0)/(GX1-GX0)*GN,a=Math.floor(f);if(a>=GN)a=GN-1;f-=a;var P=GT[a],R=GT[a+1];return [P[0]+(R[0]-P[0])*f,P[1]+(R[1]-P[1])*f,P[2]+(R[2]-P[2])*f,P[3]+(R[3]-P[3])*f,P[4]+(R[4]-P[4])*f]}
function govde(x,y,z){var xc=kis(x,GX0,GX1),g=gk(xc),yc=g[2],az=g[3],n=g[4];
 var dy=y-yc,ay=dy>0?g[0]-yc:yc-g[1];if(dy<=0)n=2;var u=ab(z)/az,v=ab(dy)/ay,d;
 if(n===2){var k0=Math.sqrt(u*u+v*v),k1=Math.sqrt(u*u/(az*az)+v*v/(ay*ay));d=k1>1e-9?k0*(k0-1)/k1:-Math.min(az,ay)}
 else{var un=Math.pow(u,n),vn=Math.pow(v,n),k=Math.pow(un+vn,1/n);if(k<1e-6)d=-Math.min(az,ay);else{var gu=Math.pow(u,n-1)/az,gv=Math.pow(v,n-1)/ay,gg=Math.pow(k,1-n)*Math.sqrt(gu*gu+gv*gv);d=(k-1)/(gg||1e-9)}}
 var ex=x-xc;if(ex!==0){ex=ab(ex);return d>0?Math.sqrt(d*d+ex*ex):ex}return d}
/* gövdenin (x,y) yerindeki yarı genişliği */
function gyg(x,y){var g=gk(x),dy=y-g[2],a=dy>0?g[0]-g[2]:g[2]-g[1],v=dy/a;return v*v>=1?0:g[3]*Math.sqrt(1-v*v)}
/* organları kaburga kafesinin içinde tutar: derinin p kadar içi; önde göğüs daralır */
function icte(d,x,y,z,p){d=Math.max(d,govde(x,y,z)+(p||0.26));if(x<-0.4)d=Math.max(d,ab(z)-(0.22+0.3*(x+2.72)));return d}
/* omuz ve but eğimleri */
var DOM=Q.don([0,0,0.42],[-2.6,4.2,0.6]),DBT=Q.don([0,0,-0.22],[2.35,4.0,0.72]),DKU=Q.don([0.18,0.25,0.1],[-5.0,5.42,0.5]);
/* bacaklar (|z| ile sağ-sol) */
var ONB=T([[-2.15,3.4,0.86],[-2.2,2.9,0.84],[-2.28,2.2,0.8],[-2.32,1.6,0.78],[-2.3,1.1,0.78],[-2.28,0.62,0.78],[-2.4,0.26,0.78]],rf([[0,.5],[.16,.42],[.38,.27],[.47,.25],[.52,.27],[.6,.175],[.78,.165],[.84,.22],[.9,.2],[1,.2]]),6);
var ARB=T([[1.8,3.5,0.9],[2.02,3.05,0.9],[2.5,2.62,0.86],[2.98,2.16,0.84],[2.98,1.5,0.84],[2.9,0.66,0.84],[2.73,0.26,0.84]],rf([[0,.6],[.15,.5],[.33,.35],[.47,.26],[.52,.29],[.6,.185],[.8,.175],[.86,.225],[.91,.2],[1,.2]]),6);
var KRS=T([[2.55,3.5,0.86],[2.95,2.95,0.85],[3.22,2.48,0.84],[3.1,2.1,0.84]],rf([[0,.25],[.5,.1],[.85,.11],[1,.16]]),5);
var KYP=[[3.2,5.6,0],[3.6,5.5,0],[3.84,5.0,0],[3.88,4.0,0],[3.85,2.9,0],[3.82,1.9,0]],KYR=T(KYP,rf([[0,.2],[.25,.15],[.6,.1],[1,.07]]),5);
var B1=KN([-5.35,5.28,0],[-6.2,4.42,0],0.47,0.33),B2=KN([-5.1,4.92,0],[-6.12,4.12,0],0.4,0.23,1.35),B3=KN([-6.6,4.07,0],[-5.95,4.2,0],0.035,0.02,0.25);
function basD(x,y,z){var za=ab(z),d=E(x,y,z,[-5.22,5.42,0],[0.56,0.5,0.5]);
 d=sm(d,KD(B1,x,y,z),0.25);                                                    /* yüz */
 d=sm(d,KD(B2,x,y,z),0.2);                                                     /* alt çene */
 d=sm(d,E(x,y,za,[-5.2,4.95,0.3],[0.33,0.38,0.14]),0.18);                      /* yanak (çiğneme kası) */
 d=sm(d,E(x,y,z,[-6.32,4.25,0],[0.27,0.31,0.37]),0.16);                         /* burun-ağız */
 d=sx(d,(x+5.05)*-0.705+(y-5.98)*0.709,0.12);                                  /* düz alın-burun sırtı */
 d=sm(d,E(x,y,z,[-5.08,5.9,0],[0.2,0.16,0.42]),0.15);                          /* ense çıkıntısı */
 d=sm(d,K(x,y,za,[-5.55,5.32,0.36],0.12),0.12);                                  /* göz kemeri */
 d=sx(d,-E(x,y,za,[-6.57,4.37,0.19],[0.07,0.06,0.09]),0.04);                               /* burun deliği */
 d=sx(d,-KD(B3,x,y,z),0.04);                                                   /* ağız çizgisi */
 return d}
function kulak(x,y,z){var q=DKU(x,y,ab(z)),d=E(q[0],q[1],q[2],[-5.0,5.42,0.92],[0.075,0.2,0.46]);return sx(d,-E(q[0],q[1],q[2],[-5.085,5.42,0.98],[0.07,0.13,0.34]),0.04)}
var basB=bas(basD),kulakB=bas(kulak);
var BY1=KN([-3.0,4.55,0],[-4.98,5.2,0],1.22,0.64,1.75),BY2=KN([-3.3,3.5,0],[-4.75,4.52,0],0.4,0.13,4);
function boyun(x,y,z){var d=KD(BY1,x,y,z);d=sm(d,KD(BY2,x,y,z),0.3);                                          /* gerdan */
 d=sm(d,E(x,y,z,[-3.05,3.2,0],[0.5,0.42,0.42]),0.45);return d}                  /* döş */
var SRT=KN([-2.0,5.6,0],[3.1,5.64,0],0.1,0.1);
/* kul: kulaklar dahil mi (derin katmanda kulak yok) */
function deri0(x,y,z,kul){var za=ab(z),d=govde(x,y,z),q,t;
 if(x<-0.9){
  d=sm(d,boyun(x,y,z),0.45);
  q=DOM(x,y,za);d=sm(d,E(q[0],q[1],q[2],[-2.6,4.2,0.6],[0.6,1.4,0.42]),0.42);  /* kürek-omuz */
  d=sm(d,K(x,y,za,[-3.0,3.62,0.74],0.42),0.35);                                 /* omuz başı */
  d=sm(d,E(x,y,za,[-2.0,3.65,0.8],[0.62,0.8,0.36]),0.35);                       /* dirsek üstü (üç başlı kas) */
  d=sm(d,E(x,y,z,[-2.5,5.6,0],[0.7,0.26,0.2]),0.25);                            /* cidago */
  if(x<-4.3){d=sm(d,basB(x,y,z),0.25);if(kul)d=sm(d,kulakB(x,y,z),0.07)}
  if(y<3.9)d=sm(d,TD(ONB,x,y,za),0.22)}
 if(x>0.2){
  q=DBT(x,y,za);d=sm(d,E(q[0],q[1],q[2],[2.35,4.0,0.72],[0.95,1.4,0.5]),0.35); /* but */
  d=sm(d,E(x,y,za,[1.65,5.5,1.02],[0.3,0.15,0.16]),0.2);                        /* kalça çıkıntısı */
  d=sm(d,K(x,y,za,[3.42,4.98,0.55],0.2),0.25);                                  /* oturak yumrusu */
  d=sm(d,K(x,y,za,[2.52,4.72,0.98],0.25),0.35);                                 /* uyluk başı */
  d=sm(d,E(x,y,za,[1.6,3.25,0.96],[0.34,0.42,0.26]),0.3);                       /* diz (stifle) */
  d=sm(d,E(x,y,za,[1.3,3.35,1.05],[0.42,0.5,0.09]),0.22);                       /* böğür kıvrımı */
  if(y<4){d=sm(d,TD(ARB,x,y,za),0.24);d=sm(d,TD(KRS,x,y,za),0.16)}
  if(kul)d=sm(d,TD(KYR,x,y,z),0.14);
  d=sx(d,-E(x,y,za,[1.08,5.02,1.5],[0.5,0.48,0.33]),0.3);                       /* açlık çukuru */
  d=sx(d,-E(x,y,za,[2.5,5.32,1.22],[0.5,0.28,0.25]),0.25)}                      /* sağrı yanı */
 d=sm(d,KD(SRT,x,y,z),0.2);                                                     /* sırt çizgisi */
 /* süt ineğinde hafifçe belli olan kaburgalar */
 if(x>-1.7&&x<0.95&&y>2.9&&y<5.3){t=ss(-1.7,-1.1,x)*(1-ss(0.4,0.95,x))*ss(2.9,3.5,y)*(1-ss(4.7,5.3,y));d-=0.014*t*Math.cos(15*(x+0.32*(y-4.2)))}
 return d}
/* deri: kendi yüzeyi hazırlandıktan sonra (başka parçanın alanı ilk çağrıldığında) gölge sorgularına "uzak" döner; yoksa içteki katmanları karartırdı */
function deri(x,y,z){return deri0(x,y,z,1)}
var deriG=deri;function sonra(f){return f}
/* son sorgunun belleği: komşu kaslar aynı noktayı art arda sorar */
var BX,BY,BZ,BV;function deriK(x,y,z){if(x===BX&&y===BY&&z===BZ)return BV;BV=deri0(x,y,z,0);BX=x;BY=y;BZ=z;return BV}
/* siyah-beyaz alaca: köşe başına hesaplanır (bacak altları ve alın akı beyaz) */
function alaca(x,y,z){var m=ss(0.5,0.55,Q.fbm(x*0.6+2.3,y*0.6+5.1,z*0.6+1.7,3));if(x<-5.3)m*=ss(0.2,0.42,ab(z));return m*ss(1.5,2.0,y)}
/* kıl akışı: gövdede arkaya-aşağı, bacaklarda aşağı, başta burna doğru */
function kilYon(x,y,z){if(x<-4.9)return [-0.6,-0.8,0];if(y<3)return [0.05,-1,0];return [0.75,-0.65,0]}
var GOV=[[-7.2,-0.05,-1.72],[4.1,6.35,1.72]];

/* tırnak: iki parmak + mahmuzlar (dört ayak tek alanda) */
function ayakM(x){return x<0.3?[-2.5,0.78]:[2.62,0.84]}
function tirnak(x,y,z){if(y>0.75)return y-0.6;var m=ayakM(x),lx=x-m[0],lz=ab(ab(z)-m[1]),d;
 d=E(lx,y,lz,[-0.04,0.1,0.118],[0.31,0.29,0.115]);d=sx(d,(lx+0.34)*-0.82+y*0.57-0.02,0.04);  /* eğimli ön duvar */
 d=sx(d,-y,0.02);d=sx(d,y-0.3-0.12*lx,0.03);
 d=Math.min(d,E(lx,y,lz,[0.3,0.53,0.1],[0.07,0.1,0.065]));return d}
var BNZ=T([[-5.08,5.84,0.36],[-5.1,5.95,0.72],[-5.2,6.08,1.02],[-5.42,6.26,1.16],[-5.62,6.42,1.12]],rf([[0,.13],[.4,.115],[.8,.07],[1,.025]]),6);
/* meme */
var MO=0.78;
function meme(x,y,z){return meme0(1.95+(x-1.95)/MO,3.4+(y-3.4)/MO,z/MO)*MO}
function meme0(x,y,z){var za=ab(z),d=E(x,y,z,[1.85,2.75,0],[0.95,0.8,0.74]);d=sm(d,E(x,y,z,[1.15,2.85,0],[0.7,0.5,0.6]),0.3);d=sm(d,E(x,y,z,[2.65,3.25,0],[0.45,0.85,0.5]),0.3);
 d=sx(d,-Q.kapsul(x,y,z,[0.7,1.86,0],[2.7,1.9,0],0.05),0.12);                  /* orta oluk */
 d=sx(d,y-3.5,0.2);d=sm(d,Q.koni(x,y,za,[1.32,2.15,0.34],[1.3,1.62,0.36],0.1,0.062),0.1);d=sm(d,Q.koni(x,y,za,[2.1,2.12,0.3],[2.12,1.64,0.31],0.095,0.06),0.1);return d}

/* ================= 2) KASLAR ================= */
/* alt katman: derinin biraz içinde bağ dokusu; kaslar onun üstünde, yandan bakış sınırlarıyla (çokgen) kabaran kırmızı kütleler */
/* göğüs bölgesi (kaburga-kaburga arası kasların kabartması için) */
function gogusB(x,y){return ss(-1.9,-1.3,x)*(1-ss(0.4,0.95,x))*ss(2.9,3.4,y)*(1-ss(4.8,5.3,y))}
function derin(x,y,z){var d=deriK(x,y,z)+0.055,t=gogusB(x,y);if(t>0)d-=0.022*t*Math.cos(15*(x+0.32*(y-4.2)));return Math.min(d,TD(KYR,x,y,z)+0.03)}
/* alt katmanda beyaz bağ dokusu (fasya, kiriş) olan yerler: bacak altları, baş, karın altı kirişi, kuyruk */
function fasya(x,y,z){var w=x<0?ss(1.95,1.7,y):ss(2.5,2.2,y);w=Math.max(w,ss(-4.85,-5.0,x),ss(3.45,3.6,x),ss(-0.7,-0.3,x)*(1-ss(1.7,2.0,x))*ss(3.0,2.75,y));return kis(w+0.3*(Q.fbm(x*5,y*5,z*5,2)-0.5),0,1)}
function derinYon(x,y,z){if(gogusB(x,y)>0.3)return [0.32,-1,0];if(x<-2.8)return [0.8,-0.5,0];if(x>1.3&&y<4.9)return [0.3,1,0];if(x>0.2&&y<4.9)return [-0.6,-0.8,0];return [1,0,0]}
/* kas: yandan sınır (çokgen) içinde deriden kabaran karın; uçlarda (kiriş ağırlığı kf) incelir; yuk: üst üste binme sırası */
function kasF(C,pay,kab,yuk,kf){pay=pay||0.03;kab=kab==null?0.05:kab;yuk=yuk||0;return function(x,y,z){var dx=Math.max(C.mn[0]-x,0,x-C.mx[0]),dy=Math.max(C.mn[1]-y,0,y-C.mx[1]);if(dx+dy>0.35)return Math.sqrt(dx*dx+dy*dy)-pay;
  var r=cokD(C,x,y)-pay;if(r>0.3)return r;var s=deriK(x,y,z),k=kab*ss(0,0.34,-r);if(kf)k*=1-0.8*kis(kf(x,y,z),0,1);return sx(Math.max(s+0.014-yuk-k,-(s+0.2)),r,0.07)}}
function kasK(C){return [[C.mn[0]-0.08,C.mn[1]-0.08,-1.75],[C.mx[0]+0.08,C.mx[1]+0.08,1.75]]}
function nok(x0,y0,r){r*=0.62;return function(x,y){return ss(r,r*0.3,L(x-x0,y-y0,0))}}
function enb(){var A=arguments;return function(x,y,z){var m=0;for(var a=0;a<A.length;a++)m=Math.max(m,A[a](x,y,z));return m}}
function yak(px,py){return function(x,y){return [px-x,py-y,0]}}

/* ================= 3) İSKELET ================= */
/* omurlar: gövde merkezi (x,y), yön, boy, gövde yarıçapı, dikensi çıkıntı boyu ve eğimi, yan çıkıntı boyu */
var OM={b:[],s:[],l:[]};
(function(){var t,cx,cy,eg,hs;
 /* sırt omurları (13): cidagoda uzun, arkaya yatık dikensi çıkıntılar */
 for(i=0;i<13;i++){t=i/12;cx=-2.72+2.78*t;cy=4.5+0.56*Math.pow(t,0.9);eg=0.55-0.5*t;hs=(gk(cx+0.35*eg)[0]-0.15-cy-0.13)/Math.cos(eg);OM.s.push({x:cx,y:cy,a:0.2,u:0.1,r:0.13,hs:hs*(i===0?0.7:i===1?0.88:1),eg:eg,yn:0.1,dw:0.074})}
 /* bel omurları (6): geniş, yatay yan çıkıntılar */
 for(i=0;i<6;i++){cx=0.31+0.255*i;cy=5.07+0.012*i;hs=gk(cx)[0]-0.15-cy-0.14;OM.l.push({x:cx,y:cy,a:0.04,u:0.11,r:0.14,hs:hs,eg:-0.08,yn:0.62-0.05*ab(i-2.5),dw:0.11,bl:1})}
 /* boyun omurları (7): atlas, eksen, sonra iri gövdeli beş omur */
 var BP7=[];for(i=0;i<7;i++){t=(i+0.75)/7.75;BP7.push([-4.66+1.94*t,5.38-0.88*t-0.1*Math.sin(Math.PI*t)])}
 for(i=0;i<7;i++){var p=BP7[i],q=BP7[Math.min(6,i+1)],o=BP7[Math.max(0,i-1)];OM.b.push({x:p[0],y:p[1],a:Math.atan2(q[1]-o[1],q[0]-o[0]),u:0.13,r:i<1?0.14:0.16,hs:i===1?0.15:i===6?0.42:0.08+0.025*i,eg:i===6?0.5:0.2,yn:i===0?0.24:0.13,dw:i===1?0.13:0.08,at:i===0})}})();
function omurD(o,x,y,z){var ca=Math.cos(o.a),sa=Math.sin(o.a),lx=(x-o.x)*ca+(y-o.y)*sa,ly=-(x-o.x)*sa+(y-o.y)*ca,za=ab(z);
 if(ab(lx)>0.9||ab(ly)>1.85)return 0.45;
 var d=sm(Q.kapsul(lx,ly,z,[-o.u*0.7,0,0],[o.u*0.7,0,0],o.r*0.8),Math.min(E(lx,ly,z,[-o.u*0.86,0,0],[0.045,o.r,o.r*1.05]),E(lx,ly,z,[o.u*0.86,0,0],[0.045,o.r,o.r*1.05])),0.05);   /* omur gövdesi: makara */
 d=sm(d,Math.min(K(lx,ly,za,[-o.u*0.95,o.r+0.1,0.085],0.045),K(lx,ly,za,[o.u*0.95,o.r+0.09,0.085],0.045)),0.05);                         /* eklem çıkıntıları */
 d=sm(d,Q.kutu(lx,ly,z,[0,o.r+0.05,0],[o.u*0.8,0.07,0.1],0.05),0.05);                         /* omur kemeri */
 var ce=Math.cos(o.eg),se=Math.sin(o.eg),px=lx,py=ly-o.r-0.06,qx=px*ce-py*se,qy=px*se+py*ce;
 d=sm(d,Q.kutu(qx,qy,z,[0,o.hs/2,0],[o.dw,o.hs/2,0.03],0.028),0.06);                          /* dikensi çıkıntı */
 d=sm(d,Q.kutu(lx,ly,za,[o.at?0:-0.02,o.at?0:0.05,o.r+o.yn/2],[o.at?0.16:o.bl?0.085:o.u*0.75,o.at?0.05:0.03,o.yn/2],0.028),0.06); /* yan çıkıntı */
 return d}
function omurlar(A){var x0=1e9,x1=-1e9;A.forEach(function(o){x0=Math.min(x0,o.x);x1=Math.max(x1,o.x)});return function(x,y,z){if(x<x0-1||x>x1+1)return Math.max(x0-x,x-x1)-0.5;var d=1e9;for(var a=0;a<A.length;a++){if(ab(x-A[a].x)<1.2)d=Math.min(d,omurD(A[a],x,y,z))}return d}}
function omK(A,ust,yan){var mn=[1e9,1e9],mx=[-1e9,-1e9];A.forEach(function(o){mn[0]=Math.min(mn[0],o.x);mx[0]=Math.max(mx[0],o.x);mn[1]=Math.min(mn[1],o.y);mx[1]=Math.max(mx[1],o.y)});return [[mn[0]-0.35,mn[1]-0.3,-yan],[mx[0]+0.6,mx[1]+ust,yan]]}
/* sağrı kemiği ve kuyruk omurları */
var SG1=KN([1.82,5.14,0],[2.72,5.2,0],0.15,0.08),KUY=[];
(function(){var C=KYR.C,n=C.length,a,N=[],kal=0;for(a=1;a<n;a++){var p=C[a-1],q=C[a],l=L(q[0]-p[0],q[1]-p[1],0),t=kal;while(t<=l){N.push([p[0]+(q[0]-p[0])*t/l,p[1]+(q[1]-p[1])*t/l]);t+=0.2}kal=t-l}
 for(a=3;a<N.length-1;a++){var u=N[a],v=N[a+1],r=Math.max(0.03,0.09-0.0032*a);KUY.push([[u[0]+(v[0]-u[0])*0.2,u[1]+(v[1]-u[1])*0.2,0],[u[0]+(v[0]-u[0])*0.8,u[1]+(v[1]-u[1])*0.8,0],r])}})();
function sagri(x,y,z){var za=ab(z),d=KD(SG1,x,y,z);d=sm(d,Q.kutu(x,y,z,[2.2,5.36,0],[0.42,0.1,0.03],0.03),0.08);   /* orta ibik */
 d=sm(d,Q.kutu(x,y,za,[1.9,5.2,0.26],[0.16,0.07,0.24],0.06),0.1);                              /* kanatlar */
 if(x>3.0)for(var a=0;a<KUY.length;a++){var s=KUY[a];d=Math.min(d,Q.kapsul(x,y,z,s[0],s[1],s[2]))}return d}
/* kaburgalar: 13 çift; kemik bölüm + kıkırdak (göğüs kemiğine ya da kaburga yayına) */
var XS=0.6,KB=[],KK=[];
function gkY(x){return 2.74+0.5*Math.pow(kis((-1.5-x)/1.9,0,1),1.6)+0.03*ss(-1.5,-1.2,x)}       /* göğüs kemiği üst çizgisi */
(function(){var W=[.42,.5,.6,.72,.84,.95,1.05,1.14,1.22,1.28,1.32,1.33,1.3],YE=[3.45,3.25,3.12,3.05,3.02,3.05,3.12,3.22,3.36,3.52,3.72,3.98,4.3],SL=[-.08,-.03,.03,.09,.14,.19,.24,.28,.32,.35,.38,.4,.42],UE=[.93,.92,.9,.88,.86,.84,.8,.76,.72,.68,.64,.6,.56],uc=[],hed=[];
 for(i=0;i<13;i++){var o=OM.s[i],yA=o.y+0.06,P=[],s,u,y,z,x;
  for(s=0;s<=7;s++){u=0.05+(UE[i]-0.05)*s/7;y=yA-(yA-YE[i])*(1-Math.cos(Math.PI*u))/(1-Math.cos(Math.PI*UE[i]));z=0.13+(W[i]-0.13)*Math.pow(Math.sin(Math.PI*u),0.75);x=o.x-0.02+SL[i]*(yA-y)+(s===0?-0.03:0);z=Math.max(0.1,Math.min(z,gyg(x,y)-0.15));P.push([x*XS,y,z])}
  KB.push(T(P,rf([[0,.05],[.08,.04],[.5,.043],[1,.047]]),3));uc.push([x,y,z]);
  /* kıkırdak: ilk 8 kaburga göğüs kemiğine, sonrakiler bir öncekinin kıkırdağına yaslanır */
  var h;if(i<8){var sx_=-3.12+0.235*i;h=[sx_,gkY(sx_)+0.02,0.1]}else{var e=uc[i-1],g=hed[i-1];h=[e[0]+(g[0]-e[0])*0.45,e[1]+(g[1]-e[1])*0.45,e[2]+(g[2]-e[2])*0.45]}
  hed.push(h);var m=[x+(h[0]-x)*0.45+0.02,y+(h[1]-y)*0.6-0.06,z+(h[2]-z)*0.35];
  KK.push(T([[x*XS,y,z],[m[0]*XS,m[1],m[2]],[h[0]*XS,h[1],h[2]]],0.04,3))}})();
function kabD(A,x,y,z){var d=1e9,xs=x*XS;for(var a=0;a<A.length;a++){var Y=A[a];if(xs<Y.mn[0]-0.1||xs>Y.mx[0]+0.1||y<Y.mn[1]-0.1||y>Y.mx[1]+0.1||z>Y.mx[2]+0.1)continue;d=Math.min(d,TD(Y,xs,y,z))}return d}
function kaburga(x,y,z){if(x<-3.8||x>2.05||y<2.2||y>5.75)return 0.45;var za=ab(z);return Math.min(kabD(KB,x,y,za),kabD(KK,x,y,za),1)}
var GK=T([[-3.3,3.42,0],[-2.95,3.08,0],[-2.4,2.86,0],[-1.8,2.74,0],[-1.42,2.75,0],[-1.12,2.8,0]],rf([[0,.1],[.2,.13],[.75,.13],[.88,.1],[1,.05]]),5);
function gogusK(x,y,z){var d=TD(GK,x,y,z*(x<-2.4?1.6:0.75))/1.6;return d+0.012*Math.cos(26.7*(x+3.12))*ss(0.25,0,d)}
/* kürek kemiği: eğik düzlemde üçgen levha + dış yüzünde boyuna diken */
var KU={g:[-3.0,3.8,0.84],u:[0.456,0.854,-0.251],v:[0.891,-0.438,0.129],n:[0,0.282,0.961],c:cok([[0.05,-0.12],[0.05,0.12],[0.5,0.2],[1.7,0.5],[1.8,0.05],[1.72,-0.46],[0.5,-0.17]])};
function kurek(x,y,z){z=ab(z);var px=x-KU.g[0],py=y-KU.g[1],pz=z-KU.g[2],a=d3([px,py,pz],KU.u),b=d3([px,py,pz],KU.v),c=d3([px,py,pz],KU.n);
 if(a<-0.62||a>2.27||ab(b)>0.97||ab(c)>0.64)return 0.45;
 var p=cokD(KU.c,a,b),d=sx(p,ab(c)-0.022,0.03)-0.012;
 d=sm(d,Q.kutu(a,b,c,[0.9,-0.03,0.085],[0.62,0.018,0.085],0.018),0.05);                        /* kürek dikeni */
 d=sm(d,E(a,b,c,[0.02,0,0],[0.13,0.17,0.13]),0.08);return d}                                   /* eklem çukuru ucu */
/* uzun kemikler */
var HU=KN([-2.98,3.74,0.86],[-2.2,3.12,0.88],0.115,0.105),RA=KN([-2.2,3.02,0.85],[-2.31,1.74,0.8],0.1,0.1,0.8),UL=KN([-1.9,3.4,0.87],[-2.1,2.9,0.87],0.085,0.07,1.6),UL2=KN([-2.1,2.9,0.87],[-2.2,1.8,0.83],0.055,0.035),
 MC=KN([-2.31,1.42,0.8],[-2.29,0.7,0.79],0.085,0.085,0.8),
 FE=KN([2.6,4.58,0.9],[1.8,3.26,0.92],0.125,0.115),TI=KN([1.86,3.08,0.9],[2.96,2.3,0.85],0.13,0.085),TIK=KN([1.72,3.12,0.9],[2.1,2.82,0.9],0.06,0.03,2),
 MT=KN([2.99,1.96,0.84],[2.92,0.7,0.84],0.08,0.08),KLK=KN([3.0,2.22,0.86],[3.25,2.52,0.86],0.07,0.085,1.4);
function pazi(x,y,z){z=ab(z);var d=KD(HU,x,y,z);d=sm(d,K(x,y,z,[-2.95,3.76,0.82],0.2),0.1);d=sm(d,E(x,y,z,[-3.1,3.86,0.95],[0.13,0.16,0.12]),0.08);   /* baş ve büyük yumru */
 d=sm(d,E(x,y,z,[-2.62,3.5,1.0],[0.1,0.14,0.05]),0.06);                                         /* deltoid pürüzü */
 d=sm(d,Q.kapsul(x,y,z,[-2.2,3.1,0.76],[-2.2,3.1,1.0],0.14),0.1);return d}                      /* alt makara */
function onkol(x,y,z){z=ab(z);var d=KD(RA,x,y,z);d=sm(d,E(x,y,z,[-2.2,2.98,0.86],[0.15,0.1,0.19]),0.08);d=sm(d,E(x,y,z,[-2.31,1.76,0.8],[0.15,0.12,0.19]),0.1);
 d=sm(d,KD(UL,x,y,z),0.06);d=sm(d,K(x,y,z,[-1.88,3.42,0.87],0.1),0.06);d=sm(d,KD(UL2,x,y,z),0.04);return d}
/* ön diz (karpus): iki sıra küçük kemik + arkada çıkıntılı kemik; incik */
function ondiz(x,y,z){z=ab(z);var d=1e9,a,b;if(y>2.2||y<0.1)return 0.45;
 for(a=0;a<2;a++)for(b=-1;b<=1;b++)d=Math.min(d,Q.kutu(x,y,z,[-2.31+0.01*a,1.63-0.125*a,0.8+b*0.105],[0.1,0.05,0.044],0.035));
 d=Math.min(d,E(x,y,z,[-2.14,1.64,0.86],[0.08,0.09,0.05]));
 var m=KD(MC,x,y,z);m=sm(m,Q.kutu(x,y,z,[-2.31,1.42,0.8],[0.1,0.05,0.14],0.05),0.08);m=sm(m,Q.kapsul(x,y,z,[-2.29,0.68,0.72],[-2.29,0.68,0.87],0.095),0.08);
 m=sx(m,-Q.kapsul(x,y,z,[-2.39,1.3,0.795],[-2.38,0.75,0.795],0.012),0.03);return Math.min(d,m)}
/* parmak kemikleri: her ayakta iki parmak, üçer kemik + susam kemikleri (dört ayak tek alanda) */
function parmak(x,y,z){if(y>0.8)return y-0.66;var on=x<0.3,fx=on?-2.29:2.92,fz=on?0.79:0.84,lx=x-fx,lz=ab(ab(z)-fz)-0.085,d;
 d=Q.koni(lx,y,lz,[-0.01,0.55,0],[-0.1,0.36,0.01],0.062,0.055);d=Math.min(d,K(lx,y,lz,[-0.005,0.57,0],0.072));
 d=Math.min(d,Q.koni(lx,y,lz,[-0.115,0.325,0.012],[-0.19,0.22,0.02],0.058,0.052));
 var t=E(lx,y,lz,[-0.3,0.105,0.025],[0.17,0.105,0.06]);t=sx(t,(lx+0.47)*-0.8+(y-0.02)*0.6,0.03);t=sx(t,0.035-y,0.02);d=Math.min(d,t);
 d=Math.min(d,K(lx,y,lz,[0.075,0.6,0],0.04));return d}
/* leğen kemiği: kalça kanadı, gövdesi, kalça eklem çukuru, oturak kemiği, çatı kemiği */
var LG={k:[1.6,5.44,1.04],s:[1.78,5.52,0.2],j:[2.25,4.98,0.7],a:[2.66,4.62,0.74],p:[3.42,4.98,0.56],q:[3.36,4.5,0.14],r:[2.5,4.36,0.04],m:[3.0,4.72,0.62]};
LG.t=[ucg(LG.k,LG.s,LG.j),ucg(LG.a,LG.p,LG.q),ucg(LG.a,LG.q,LG.r),ucg(LG.a,LG.m,LG.p)];LG.g=KN(LG.j,LG.a,0.1,0.13);LG.kn=KN(LG.k,[1.72,5.5,0.6],0.075,0.06);
function legen(x,y,z){z=ab(z);if(x<1.0||x>4.05||y<3.8||y>6.1)return 0.45;
 var d=ucgD(LG.t[0],x,y,z)-0.035;d=sm(d,KD(LG.kn,x,y,z),0.06);d=sm(d,KD(LG.g,x,y,z),0.1);
 var f=Math.min(ucgD(LG.t[1],x,y,z),ucgD(LG.t[2],x,y,z),ucgD(LG.t[3],x,y,z))-0.04;f=sx(f,-E(x,y,z,[2.98,4.5,0.36],[0.2,0.2,0.16]),0.06);   /* tıkalı delik */
 d=sm(d,f,0.08);d=sm(d,K(x,y,z,LG.a,0.19),0.08);d=sx(d,-K(x,y,z,[2.66,4.6,0.9],0.14),0.04);                        /* eklem çukuru */
 d=sm(d,E(x,y,z,LG.p,[0.12,0.13,0.14]),0.08);return d}
function uyluk(x,y,z){z=ab(z);var d=KD(FE,x,y,z);d=sm(d,K(x,y,z,[2.67,4.62,0.84],0.155),0.06);d=sm(d,E(x,y,z,[2.62,4.76,1.0],[0.13,0.17,0.1]),0.08);  /* baş ve büyük trokanter */
 d=sm(d,Q.kapsul(x,y,z,[1.8,3.24,0.82],[1.8,3.24,1.02],0.15),0.1);d=sm(d,E(x,y,z,[1.68,3.34,0.92],[0.1,0.16,0.1]),0.06);                              /* alt makara */
 d=Math.min(d,E(x,y,z,[1.53,3.36,0.92],[0.075,0.12,0.09]));return d}                                                                                 /* diz kapağı */
function baldir(x,y,z){z=ab(z);var d=KD(TI,x,y,z);d=sm(d,E(x,y,z,[1.84,3.06,0.9],[0.2,0.11,0.21]),0.1);d=sm(d,KD(TIK,x,y,z),0.06);d=sm(d,E(x,y,z,[2.95,2.3,0.85],[0.13,0.1,0.15]),0.08);return d}
/* diz ardı (tarsus): aşık kemiği, topuk kemiği, alt sıra + arka incik */
function ardiz(x,y,z){z=ab(z);if(y>3.1||y<0.1)return 0.45;var d=E(x,y,z,[2.97,2.2,0.84],[0.12,0.12,0.1]);d=sm(d,KD(KLK,x,y,z),0.04);
 d=Math.min(d,Q.kutu(x,y,z,[2.99,2.03,0.84],[0.12,0.05,0.12],0.04));
 var m=KD(MT,x,y,z);m=sm(m,Q.kutu(x,y,z,[2.99,1.93,0.84],[0.1,0.04,0.11],0.04),0.08);m=sm(m,Q.kapsul(x,y,z,[2.92,0.68,0.77],[2.92,0.68,0.91],0.092),0.08);
 m=sx(m,-Q.kapsul(x,y,z,[2.9,1.8,0.84],[2.835,0.78,0.84],0.012),0.03);return Math.min(d,m)}
/* kafatası ve alt çene (baş tasarım ölçüsünde) */
var BNK=T([[-5.08,5.84,0.3],[-5.1,5.95,0.72],[-5.2,6.06,0.98],[-5.36,6.2,1.1]],rf([[0,.1],[.5,.08],[1,.035]]),5),ELM=T([[-5.66,5.03,0.4],[-5.42,5.08,0.47],[-5.2,5.16,0.46],[-5.08,5.22,0.4]],0.04,3),
 CN1=T([[-6.45,4.2,0.05],[-6.2,4.2,0.09],[-5.8,4.32,0.13],[-5.42,4.5,0.17],[-5.16,4.66,0.2]],rf([[0,.065],[.3,.08],[1,.095]]),4),CN2=KN([-5.14,4.7,0.22],[-5.07,5.08,0.28],0.18,0.13,2.6),CN3=KN([-5.12,4.95,0.27],[-5.3,5.2,0.3],0.07,0.03,2);
function kafa0(x,y,z){var d=E(x,y,z,[-5.22,5.42,0],[0.5,0.44,0.43]);d=sm(d,KD(B1,x,y,z)+0.07,0.25);d=sm(d,E(x,y,z,[-6.3,4.33,0],[0.2,0.2,0.27]),0.15);
 d=sx(d,(x+5.05)*-0.705+(y-5.92)*0.709,0.1);d=sm(d,E(x,y,z,[-5.08,5.84,0],[0.16,0.13,0.36]),0.12);return d}
function kafa(x,y,z){var za=ab(z),d=kafa0(x,y,z);
 d=sx(d,-((x+6.55)*-0.476+(y-4.2)*0.88),0.06);                                                  /* ağız çizgisinin üstü */
 d=sm(d,E(x,y,za,[-5.6,5.2,0.4],[0.16,0.16,0.08]),0.08);d=sx(d,-K(x,y,za,[-5.62,5.2,0.47],0.12),0.03);   /* göz çukuru */
 d=sx(d,-E(x,y,za,[-5.3,5.22,0.5],[0.17,0.13,0.12]),0.05);                                      /* şakak çukuru */
 d=sm(d,TD(ELM,x,y,za),0.05);                                                                   /* elmacık kemeri */
 d=sx(d,-E(x,y,z,[-6.5,4.52,0],[0.24,0.11,0.15]),0.05);                                         /* burun açıklığı */
 d=sm(d,E(x,y,za,[-5.78,4.84,0.33],[0.14,0.05,0.05]),0.06);                                     /* yüz yumrusu */
 d=sm(d,TD(BNK,x,y,za),0.08);                                                                   /* boynuz özü */
 d=Math.min(d,disU(x,y,za));return d}
function disU(x,y,z){var d=1e9,a;for(a=0;a<6;a++)d=Math.min(d,Q.kutu(x,y,z,[-5.9+0.092*a,4.53+0.052*a,0.18],[0.04,0.06,0.04],0.02));return d}
function disA(x,y,z){var d=1e9,a;for(a=0;a<6;a++)d=Math.min(d,Q.kutu(x,y,z,[-5.88+0.09*a,4.41+0.05*a,0.15],[0.04,0.05,0.035],0.02));
 for(a=0;a<4;a++)d=Math.min(d,E(x,y,z,[-6.5+0.012*a,4.27,0.025+0.04*a],[0.045,0.05,0.02]));return d}
function cene(x,y,z){z=ab(z);var d=TD(CN1,x,y,z);d=sm(d,KD(CN2,x,y,z),0.08);d=sm(d,KD(CN3,x,y,z),0.04);d=sm(d,K(x,y,z,[-5.06,5.1,0.29],0.07),0.04);return Math.min(d,disA(x,y,z))}
/* ---- iç organlar ---- */
var DKA=Q.don([0,0,0.3],[-2.0,3.5,0.05]),DAK=Q.don([0,0,-0.22],[-1.5,4.35,0.5]),DKC=Q.don([0,-0.3,0.3],[-0.72,4.15,-0.72]);
function kalp(x,y,z){var q=DKA(x,y,z),lx=q[0]+2.0,ly=q[1]-3.5,lz=q[2]-0.05,w=0.56*(1+0.35*kis(ly/0.6,-1,1)),d=E(lx,ly,lz,[0,0,0],[w*0.92,0.68,w*0.8]);
 d=sm(d,E(lx,ly,lz,[-0.16,0.46,0.14],[0.22,0.16,0.18]),0.1);d=sm(d,E(lx,ly,lz,[0.2,0.45,-0.12],[0.2,0.15,0.18]),0.1);                               /* kulakçıklar */
 d=sx(d,-Q.simit(lx,ly,lz,[0,0.33,0],0.47,0.035),0.06);return d}                                                                                    /* taç oluğu */
function diyafram(x,y){return (x+1.25)*0.66+(4.3-y)*0.75-0.25}                                                                                      /* öne eğik zar düzlemi (+: arkası) */
function akciger(x,y,z){var za=ab(z),q=DAK(x,y,za),d=E(q[0],q[1],q[2],[-1.5,4.35,0.5],[1.55,0.72,0.44]);d=sm(d,E(x,y,za,[-2.45,3.95,0.3],[0.42,0.5,0.26]),0.25);   /* ön loblar */
 d=sx(d,diyafram(x,y)+0.12*za,0.15);d=sx(d,-kalp(x,y,z)+0.06,0.12);d=sx(d,0.1-za,0.06);
 d=sx(d,-(Q.kutu(x,y,za,[-1.95,3.55,0.6],[0.012,0.5,0.5],0.01)),0.03);return icte(d,x,y,z,0.32)}                                                                     /* lob yarığı */
var SBR=T([[-4.9,5.02,0],[-4.3,4.62,0],[-3.6,4.18,0],[-3.05,4.02,0],[-2.5,4.12,0],[-2.05,4.25,0]],rf([[0,.12],[.1,.1],[1,.1]]),5),SBD=T([[-2.05,4.25,0],[-1.85,4.3,0.2],[-1.6,4.35,0.4]],0.06,3),
 YMB=T([[-4.8,5.2,0.05],[-4.2,4.8,0.14],[-3.5,4.36,0.17],[-2.95,4.24,0.12],[-2.2,4.5,0.08],[-1.4,4.62,0.1],[-0.95,4.5,0.25]],0.065,4);
/* işkembe ve öbür mide bölmeleri */
var ISO=T([[-0.9,3.55,1.3],[0,3.75,1.42],[1.0,3.85,1.36],[1.75,3.8,1.05]],0.07,4);
function iskembe(x,y,z){var d=E(x,y,z,[0.5,4.3,0.55],[1.42,0.66,0.72]);d=sm(d,E(x,y,z,[0.45,3.2,0.42],[1.5,0.76,0.85]),0.25);d=sm(d,K(x,y,z,[1.72,4.3,0.58],0.52),0.2);d=sm(d,K(x,y,z,[1.7,3.25,0.5],0.56),0.2);
 d=sm(d,E(x,y,z,[-0.85,4.0,0.5],[0.45,0.6,0.55]),0.3);d=icte(d,x,y,z,0.3);
 if(d<0.35){var e=d+0.03,yg=3.76+0.06*Math.sin(x*1.6),g=Math.sqrt((y-yg)*(y-yg)+e*e)-0.1,q;                    /* boyuna oluk (iki yanda) */
  q=x-1.38-0.1*ab(y-yg);g=Math.min(g,Math.sqrt(q*q+e*e)-0.075+0.25*ss(0.75,0.4,ab(y-yg)));                         /* arka taç oluklar (kör keseler) */
  q=x+0.42;g=Math.min(g,Math.sqrt(q*q+e*e)-0.08+0.3*ss(3.7,4.0,y));                                                /* ön oluk */
  d=sx(d,-g,0.12);d+=0.04*(Q.fbm(x*2.2+3,y*2.2,z*2.2,2)-0.5)}return d}
var SRD=T([[-1.05,2.82,-0.15],[-0.6,2.66,-0.3],[-0.1,2.62,-0.45],[0.35,2.72,-0.6],[0.6,2.95,-0.68]],rf([[0,.2],[.25,.3],[.6,.26],[1,.13]]),5);
/* bağırsaklar: sağ yanda sarmal kalın bağırsak diski + çevresinde ince bağırsak kıvrımları + kör bağırsak */
var BS1,BS2,BS3;(function(){var P=[],a,r;for(i=0;i<=30;i++){a=i/30*Math.PI*2*3.1;r=0.13+0.6*i/30;P.push([1.0+r*Math.cos(a)*1.05,3.95+r*Math.sin(a)*0.9,-0.72+0.04*Math.sin(a*2)])}BS1=T(P,rf([[0,.07],[1,.1]]),3);
 P=[];for(i=0;i<=44;i++){a=-2.75+i/44*3.6;r=0.95+0.07*Math.sin(i*2.1);P.push([1.0+r*Math.cos(a)*1.12,3.9+r*Math.sin(a)*1.0,-0.62+0.2*Math.sin(i*1.9)+0.08*Math.cos(i*0.7)])}BS2=T(P,0.068,3);
 BS3=T([[1.05,4.78,-0.6],[1.6,4.78,-0.62],[2.1,4.7,-0.5],[2.4,4.6,-0.3]],rf([[0,.14],[.8,.15],[1,.1]]),4)})();
/* damarlar */
var AO1=T([[-2.02,3.95,0.08],[-1.95,4.3,0.1],[-1.6,4.5,0.08],[-1.0,4.62,0.06],[0,4.82,0.06],[1.0,4.86,0.06],[1.9,4.9,0.05]],rf([[0,.11],[.25,.09],[1,.065]]),4),AO2=T([[1.9,4.9,0.05],[2.3,4.72,0.3],[2.6,4.45,0.6],[2.3,3.9,0.75]],rf([[0,.05],[1,.035]]),3),
 AO3=T([[-2.05,4.2,0.05],[-2.6,4.2,0.1],[-3.1,4.18,0.16],[-3.8,4.55,0.2],[-4.5,5.0,0.22],[-4.9,5.2,0.26]],rf([[0,.06],[1,.035]]),3),
 TD1=T([[1.9,4.84,-0.12],[1.0,4.78,-0.14],[0,4.7,-0.16],[-0.7,4.45,-0.22],[-1.3,4.05,-0.2],[-1.75,3.92,-0.12]],rf([[0,.07],[1,.11]]),4),TD2=T([[-1.8,3.98,-0.12],[-2.4,4.05,-0.05],[-2.95,4.0,0]],0.09,3),
 TD3=T([[-2.95,4.0,0.05],[-3.3,3.95,0.3],[-3.9,4.28,0.36],[-4.6,4.78,0.38],[-4.95,5.02,0.4]],rf([[0,.07],[1,.05]]),3),TD4;
(function(){var P=[],x;for(x=1.2;x>=-0.85;x-=0.22){var g=gk(x),zz=0.48+0.05*Math.sin(x*5);P.push([x,g[2]-(g[2]-g[1])*Math.sqrt(1-zz*zz/(g[3]*g[3]))+0.13+0.03*Math.sin(x*7),zz])}TD4=T(P,0.05,3)})();
/* rahim: gövde, koç boynuzu gibi kıvrılan iki boynuz, yumurtalıklar */
var RH1=T([[3.3,4.86,0],[2.9,4.82,0],[2.5,4.8,0],[2.3,4.78,0]],rf([[0,.09],[.5,.1],[1,.11]]),3),RH2=T([[2.3,4.78,0.05],[2.0,4.82,0.2],[1.8,4.7,0.33],[1.82,4.5,0.38],[2.0,4.42,0.34],[2.08,4.52,0.3]],rf([[0,.09],[.6,.06],[1,.03]]),4);

/* ================= parçalar ================= */
var PAR=[],IO={ic:1,aoIc:1},IK={ic:1};
function P(o,ek){if(ek)for(var k in ek)o[k]=ek[k];if(!YENI&&o.kat===1)o.icerik=1;PAR.push(o)}
var KEM={renk:"#e6dcc3",ogret:"#f3ead2",doku:"kemik",olcek:9,derin:.3,puruz:.5,kesRenk:"#c9a38f",ic:1,aoIc:1,kat:2,guv:1.3};
function KP(o){for(var k in KEM)if(o[k]==null)o[k]=KEM[k];if(!YENI)o.kes=0;PAR.push(o)}
/* ---- dış görünüş ---- */
P({ad:"Deri ve kıl örtüsü",kat:0,ac:"Derisi ve kıl örtüsüyle dıştan bakılan inek: düz sırt çizgisi, derin göğüs, geniş karın, köşeli kalça ve oturak yumruları süt ineğinin tipik yapısıdır. Parlak kıl ve esnek deri sağlığın, mat ve karışık kıl ise beslenme eksiğinin ya da parazitin ilk işaretidir.",et:[-0.3,4.5,1.45],
 kutu:GOV,h:0.05,guv:1.6,sdf:deriG,icMi:alaca,yonF:kilYon,kadife:.6,renk:"#f1ece4",renk2:"#221e1d",ogret:"#c9a27a",doku:"tanecik",doku2:"tanecik",olcek:30,olcek2:30,derin:.1,derin2:.1,puruz:.6,puruz2:.5,kes:YENI?0:1,kesRenk:"#a8786c"});
P({ad:"Burun aynası",kat:[0,1],ac:"Burun ucundaki kılsız, nemli deri. Sağlıklı inekte serin ve ıslaktır, hayvan sık sık yalar; kuruması ve çatlaması ateşin ya da su eksiğinin işareti olabilir.",et:HB([-6.62,4.32,0.1]),
 kutu:HBk([-6.75,3.95,-0.42],[-6.2,4.62,0.42]),h:0.03,sdf:sonra(bas(function(x,y,z){return Math.max(basD(x,y,z)-0.012,E(x,y,z,[-6.52,4.3,0],[0.27,0.27,0.4]))})),renk:"#5a4a4a",ogret:"#e58a8a",doku:"tanecik",olcek:22,derin:.5,puruz:.3,islak:.9});
P({ad:"Göz",kat:[0,1],ac:"Parlak, canlı ve temiz göz sağlık işaretidir. Çökük göz su kaybını, akıntı ve bulanıklık göz hastalığını düşündürür; göz kapağının iç rengine bakılarak kansızlık anlaşılır.",et:HB([-5.62,5.22,0.5]),
 kutu:HBk([-5.76,5.1,-0.58],[-5.5,5.34,0.58]),h:0.022,sdf:sonra(bas(function(x,y,z){return K(x,y,ab(z),[-5.65,5.2,0.415],0.085)})),renk:"#1a1312",ogret:"#3a6ea5",doku:"parlak",olcek:3,derin:.05,puruz:.16,islak:1});
P({ad:"Boynuz",kat:[0,1],ac:"Kafatasından çıkan kemik özün üstünü kaplayan sert kılıf. Sürüde yaralanmaları önlemek için buzağılar çoğu kez küçükken boynuzsuzlaştırılır.",et:HB([-5.45,6.3,1.2]),
 kutu:HBk([-5.8,5.7,-1.32],[-4.9,6.5,1.32]),h:0.03,sdf:sonra(bas(function(x,y,z){return TD(BNZ,x,y,ab(z))})),renk:"#cfc2a4",ogret:"#d9b36c",doku:"boynuz",olcek:9,derin:.3,puruz:.4,islak:.35,yon:[-0.5,0.6,0.6]});
P({ad:"Tırnaklar ve mahmuzlar",kat:[0,1],ac:"İnek her ayakta iki ana tırnağına (çift tırnak) basar; arkadaki iki küçük mahmuz yere değmez. Tırnak sağlığı sütün ve döl veriminin temelidir: düzenli tırnak bakımı topallığın büyük bölümünü önler.",et:[-2.75,0.2,0.95],
 kutu:[[-2.95,-0.02,-1.02],[3.1,0.68,1.02]],h:0.028,sdf:sonra(tirnak),renk:"#4a4038",ogret:"#8c6d46",doku:"boynuz",olcek:30,derin:.12,puruz:.45});
P({ad:"Meme ve meme başları",kat:[0,1,2],ac:"Dört ayrı bölümden (lob) oluşur; her bölümün sütü kendi meme başından çıkar, bölümler arasında süt geçişi olmaz. Ortadaki güçlü bağ memeyi karına asar. Sert, sıcak ya da ağrılı meme ve pıhtılı süt meme iltihabını (mastitis) düşündürür.",et:[1.75,2.55,0.6],
 kutu:[[0.7,1.9,-0.64],[2.9,3.58,0.64]],h:0.04,sdf:sonra(meme),renk:"#e2aaa0",ogret:"#f08fb0",doku:"parlak",olcek:4,derin:.12,puruz:.5,gecis:.75,kadife:.3,islak:.25});
P({ad:"Kuyruk püskülü",kat:0,ac:"Kuyruk ucundaki uzun kıl demeti sinek kovmaya yarar. Kuyruk ve çevresinin sürekli kirli olması ishalin, kuyruk sokumunda kılların dökülmesi parazitin işareti olabilir.",et:[3.84,1.2,0.2],
 kutu:[[3.55,0.6,-0.26],[4.1,2.05,0.26]],h:0.035,sdf:sonra(function(x,y,z){return E(x,y,z,[3.82,1.3,0],[0.17,0.62,0.17])+0.03*(Q.fbm(x*9,y*2,z*9,2)-0.5)}),renk:"#e9e3d9",ogret:"#888",doku:"tanecik",olcek:30,derin:.5,puruz:.7});
/* ---- kaslar ---- */
P({ad:"Derin kaslar ve bağ dokusu",kat:1,ac:"Yüzeydeki kasların altında kalan derin katman: kaburgalar arası kaslar, derin boyun ve but kasları. Beyaz yerler kasları saran ve kemiğe bağlayan sağlam bağ dokusudur (fasya, kiriş). Bacakların alt yarısında kas yoktur; yalnız kemik, eklem ve uzun kirişler bulunur, bu yüzden diz altındaki yaralar geç iyileşir.",et:[-0.55,3.55,1.4],
 kutu:GOV,h:0.055,guv:1.6,sdf:derin,icMi:fasya,yonF:derinYon,renk:"#742420",renk2:"#d9c7ae",ogret:"#f1e3c8",doku:"kas",doku2:"parlak",olcek:11,olcek2:3,derin:.4,derin2:.12,puruz:.42,islak:.55,islak2:.85,benek:.5});
/* [ad, açıklama, etiket yeri, sınır, öğretim rengi, lif yönü (dizi ya da işlev), kiriş ağırlığı, sıra (0 derin…2 yüzeysel), ikinci sınır] */
var KRN=["#8c2823","#9a2e28","#a5352c","#84221f","#ad3a2f","#93302b"],KAS=[
 ["Kol-baş kası","Enseden kola uzanan uzun şerit kas; başı ve boynu yana çevirir, yürürken ön bacağı öne çeker. Boyundan aşı ve iğne bu kasın üst yanındaki boyun üçgenine yapılır.",[-3.9,4.75,0.6],[[-5.0,5.5],[-4.7,5.58],[-3.9,5.02],[-3.15,4.4],[-2.78,3.7],[-2.95,3.42],[-3.3,3.75],[-3.65,4.3],[-4.3,4.82],[-4.95,5.2]],"#d85c50",[0.78,-0.62,0],nok(-2.9,3.5,0.32),2],
 ["Göğüs-çene kası","Göğüs kemiğinden çeneye ve kafaya uzanan ince uzun kas; başı aşağı çeker. Bu kasın üstündeki olukta şah damarı (boyun toplardamarı) uzanır; kan buradan alınır, damar içi sıvı buradan verilir.",[-4.0,4.3,0.45],[[-5.0,5.08],[-4.3,4.72],[-3.7,4.22],[-3.38,3.72],[-3.2,3.42],[-3.45,3.3],[-3.9,3.75],[-4.4,4.25],[-5.0,4.72]],"#e07a5f",[0.8,-0.6,0],nok(-4.95,4.92,0.42),1],
 ["Omuz-boyun kası","İlk boyun omurundan omuza inen şerit kas; omzu öne çeker, boynu yana büker. Altında başı taşıyan derin boyun kasları vardır; zayıflayan hayvanda boyun incelir.",[-3.9,5.25,0.5],[[-4.6,5.76],[-4.3,5.5],[-3.35,4.95],[-2.9,4.6],[-3.08,4.42],[-3.85,5.04],[-4.5,5.52],[-4.72,5.7]],"#c44536",[0.85,-0.5,0],null,1],
 ["Yamuk kas","Boyun ve cidago üstünden kürek kemiğinin dikenine inen ince, geniş kas; küreği kaldırır ve yerinde tutar.",[-2.9,5.35,0.6],[[-4.25,5.72],[-3.4,5.75],[-2.5,5.95],[-1.35,5.75],[-1.95,5.1],[-2.45,4.62],[-2.78,4.68],[-3.3,5.05]],"#b5651d",yak(-2.55,4.6),nok(-2.55,4.72,0.26),2],
 ["Omuz kası (deltoid)","Kürek kemiğinin dış yüzünü ve omuz eklemini saran kas; omzu büker, ön bacağı yana açar. Üst ucu geniş beyaz bir kirişle kürek dikenine tutunur.",[-2.5,4.1,1.1],[[-2.62,4.52],[-2.2,4.8],[-2.02,4.25],[-2.42,3.5],[-2.75,3.5],[-2.92,3.95]],"#d1495b",yak(-2.6,3.45),nok(-2.38,4.68,0.3),1],
 ["Kolun üç başlı kası","Küreğin arkasından dirsek ucuna inen iri kas; dirseği gerer ve hayvanın ön yarısını taşır. Uzun süre sert zeminde yatan inekte bu kas ezilebilir.",[-1.95,3.85,1.2],[[-2.1,4.7],[-1.55,4.15],[-1.55,3.5],[-1.82,3.18],[-2.2,3.12],[-2.36,3.4],[-1.95,4.2]],"#9b2226",yak(-1.9,3.25),nok(-1.95,3.22,0.26),1],
 ["Geniş sırt kası","Sırt ve bel fasyasından başlayıp kolun iç yüzüne toplanan yelpaze biçimli geniş kas; ön bacağı geriye çeker, hayvanı ileri iter.",[-0.7,4.95,1.3],[[-1.88,5.08],[-1.25,5.46],[0.42,5.4],[0.3,4.9],[-0.6,4.32],[-1.45,3.9],[-1.48,4.2],[-1.95,4.76]],"#bc4749",yak(-2.1,3.8),function(x,y){return ss(-0.5,0.25,x+1.6*(y-5.2))},2],
 ["Dişli kas","Göğüs kafesinin yanında testere dişi gibi kaburgalara tutunur, lifleri yukarı kürek kemiğine toplanır; gövdeyi iki kürek kemiği arasında askıda taşır.",[-0.75,3.75,1.3],[[-1.45,3.86],[-0.6,4.28],[0.22,4.84],[0.1,4.3],[-0.1,4.35],[-0.12,3.95],[-0.34,3.98],[-0.38,3.6],[-0.6,3.62],[-0.68,3.3],[-0.9,3.32],[-1.0,3.05],[-1.48,3.25]],"#e76f51",yak(-2.0,4.9),null,0],
 ["Göğüs kasları","Göğüs kemiğinden kola enine uzanır; ön bacakları gövdeye bağlar ve içe çeker. Döş bölgesi yağ ve bağ dokusundan zengindir.",[-1.3,2.75,0.9],[[-1.75,3.18],[-1.05,2.98],[-0.25,2.75],[0.05,2.42],[-0.5,2.2],[-1.8,2.35],[-2.6,2.45],[-3.15,2.7],[-3.4,3.1],[-2.95,3.32],[-2.5,3.02],[-2.2,2.98]],"#c8553d",function(x,y,z){return [0.25,0.5,z<0?-1:1]},null,0],
 ["Dış eğik karın kası","Karın duvarının en dıştaki kasıdır; lifleri son kaburgalardan arkaya-aşağıya iner, alt yarısı geniş beyaz bir kirişe dönüşüp karın altındaki ak çizgide öbür yanla birleşir. İşkembeyi ve gebe rahmi taşır; sol açlık çukuru bu kasın üst kenarındadır.",[0.7,3.8,1.5],[[0.36,4.92],[1.2,4.86],[1.52,4.4],[1.5,3.5],[1.3,2.75],[0.3,2.45],[-0.3,2.5],[-0.52,3.25],[-0.28,3.55],[-0.02,3.9],[0.2,4.25]],"#ad2e24",[0.7,-0.7,0],function(x,y){return Math.max(ss(3.45,3.05,y+0.25*(x-0.5)),ss(1.1,1.4,x)*ss(4.6,4.2,y))},1],
 ["Sırt-bel kası ve bel fasyası","Omurganın iki yanında boydan boya uzanan uzun kas (kontrfile bölgesi); belde üstü parlak beyaz, sağlam bir fasya ile örtülüdür. Sırtı düz tutar; vücut kondisyonu bel üzerindeki bu kasın ve yağın dolgunluğuna bakılarak puanlanır.",[0.6,5.6,0.55],[[-1.25,5.52],[0.45,5.44],[0.5,4.98],[1.2,4.94],[1.56,5.4],[1.62,5.85],[-1.25,5.85]],"#8f2d27",[1,0.02,0],function(x,y){return Math.max(ss(-1.1,0.5,x+0.8*(y-5.6)),0.75*ss(5.5,5.3,y))},0],
 ["Sağrı kasları","Kalça çıkıntısı ile uyluk başı arasını dolduran kaslar; lifleri uyluk başına toplanır, arka bacağı geriye iter ve yana açar. Kalçadan iğne yapılırken oturak siniri korunmalıdır.",[2.2,5.3,1.15],[[1.62,5.85],[1.72,5.42],[2.2,5.02],[2.72,4.88],[2.88,5.32],[2.6,5.85]],"#bf3b3b",yak(2.55,4.72),nok(2.6,4.86,0.24),1],
 ["Fasya gerici kas","Kalça çıkıntısından dize doğru inen üçgen kas; aşağıda uyluğun dış yüzünü saran geniş beyaz fasyaya dönüşür, dizi gerer.",[1.7,4.75,1.3],[[1.52,5.34],[2.08,4.96],[1.95,4.42],[1.4,4.32]],"#e07a5f",[0.08,1,0],function(x,y){return ss(4.72,4.42,y)},2],
 ["Dört başlı kas","Uyluğun ön yüzündeki güçlü kas; diz kapağı üzerinden baldır kemiğine bağlanır, dizi gerer ve arka bacağın çökmesini önler.",[1.6,3.8,1.2],[[1.38,4.22],[1.95,4.32],[1.96,3.62],[1.78,3.22],[1.42,3.12],[1.24,3.6]],"#c1121f",[0.5,0.87,0],nok(1.55,3.26,0.3),0],
 ["But kası (iki başlı)","Uyluğun dış yüzünü kaplayan en büyük kas; lifleri sağrıdan ve oturak yumrusundan öne-aşağı yayılır, kalçayı gerer, dizi büker ve hayvanı ileri iter. Zor doğumdan sonra kalkamayan inekte ilk ezilen kaslardandır.",[2.6,4.1,1.3],[[2.25,4.96],[2.8,4.82],[2.98,5.35],[3.36,5.18],[3.28,4.4],[3.0,3.42],[2.62,2.98],[2.12,2.94],[2.02,3.3],[2.06,4.2]],"#a4161a",function(x,y){return [x-3.25,y-5.5,0]},function(x,y){return Math.max(ss(0.5,0.22,L(x-2.08,y-3.1,0)),ss(3.22,3.0,y))},2],
 ["Yarı kirişsi kas","Butun arka kenarını oluşturan uzun kas; oturak yumrusundan dizin arkasına iner, kalçayı gerer ve dizi büker.",[3.3,4.2,0.75],[[3.46,5.12],[3.62,4.7],[3.5,3.8],[3.2,3.02],[2.9,2.88],[3.1,3.4],[3.38,4.4]],"#d1495b",[0.25,1,0],nok(3.02,2.95,0.3),1],
 ["Yarı zarsı kas","Butun arka-iç yüzünde, yarı kirişsi kasın içinde kalan kalın kas; arka bacağı geriye iter ve içe çeker. Arkadan bakınca iki butun arasını bu kaslar doldurur.",[3.5,4.3,0.35],[[3.5,5.0],[3.76,4.78],[3.72,4.0],[3.5,3.4],[3.36,3.5],[3.52,4.3]],"#b23a48",[0.2,1,0],null,0],
 ["Ön kol gerici kasları","Ön kolun ön-dış yüzündeki kaslar; ön dizi ve parmakları gerer. Aşağıda incelip uzun kirişlere dönüşerek ön dizin üstünden tırnağa kadar uzanır.",[-2.5,2.5,1.1],[[-2.62,3.06],[-2.2,3.06],[-2.27,2.3],[-2.3,1.74],[-2.52,1.74],[-2.62,2.4]],"#b23a48",[0.06,1,0],function(x,y){return ss(2.3,1.95,y)},1],
 ["Ön kol bükücü kasları","Ön kolun arka yüzündeki kaslar; ön dizi ve parmakları büker, basarken bileği taşır. Kirişleri incik kemiğinin arkasından tırnağa iner.",[-2.0,2.5,1.0],[[-2.2,3.02],[-1.84,3.06],[-1.98,2.3],[-2.08,1.74],[-2.27,1.74],[-2.25,2.3]],"#9d4edd",[0.1,1,0],function(x,y){return ss(2.25,1.9,y)},0],
 ["Arka bacak gerici kasları","Baldırın ön-dış yüzündeki kaslar; diz ardını büker, parmakları gerer. Kirişleri diz ardının önünden geçip tırnağa uzanır.",[2.15,2.8,1.2],[[1.56,3.14],[2.22,3.02],[2.62,2.7],[2.9,2.4],[2.62,2.22],[2.24,2.5],[1.72,2.84]],"#c9184a",[0.82,-0.57,0],function(x,y){return ss(0.75,0.4,L(x-2.9,y-2.25,0))},1],
 ["İkiz kas ve topuk kirişi","Baldırın arkasındaki ikiz kas, kalın topuk kirişiyle (Aşil) topuk kemiğine bağlanır ve hayvanın arka yarısını taşır. Bu kirişin kopması ya da sinirinin ezilmesi ineği yere düşürür.",[2.85,2.95,1.1],[[2.28,3.04],[2.9,3.42],[3.34,2.72],[3.34,2.38],[2.96,2.42],[2.66,2.76]],"#9d0208",[0.75,-0.66,0],function(x,y){return ss(0.85,0.5,L(x-3.2,y-2.45,0))},2],
 ["Çiğneme kası","Alt çeneyi kapatan ve geviş sırasında yana oynatan güçlü yanak kası; yüzeyi parlak kirişlerle çizgilidir. İnek günde yaklaşık 8 saat geviş getirir; gevişin azalması hastalığın ilk işaretlerindendir.",HB([-5.25,4.9,0.48]),[HB([-5.0,5.2,0]),HB([-5.42,5.14,0]),HB([-5.52,4.8,0]),HB([-5.32,4.58,0]),HB([-5.02,4.6,0])],"#e5383b",[0.4,-0.9,0],null,1],
 ["Bükücü kirişler","İncik kemiğinin arkasından tırnağa inen kalın kirişler; ayağı büker ve bileği taşır. Tırnak uzadığında yük bu kirişlere biner ve topallık başlar.",[-2.05,1.0,0.95],[[-2.32,1.5],[-2.02,1.5],[-2.02,0.62],[-2.3,0.62]],"#f4e3c1",[0.03,1,0],null,1,[[2.98,2.0],[3.22,2.0],[3.12,0.68],[2.9,0.68]]]
];
KAS.forEach(function(k,ki){var kir=k[0]==="Bükücü kirişler",C=cok(k[3]),kf=k[6],lv=k[7],f=kasF(C,0.05+0.012*lv,kir?0.02:[0.075,0.1,0.12][lv]+0.012*(ki%3),0.022*lv,kf),kutu=kasK(C),sdf=f,o;
 if(k[8]){var C2=cok(k[8]),f2=kasF(C2,0.05,0.02,0.02),k2=kasK(C2);sdf=function(x,y,z){return x<0.5?f(x,y,z):f2(x,y,z)};kutu=[[kutu[0][0],Math.min(kutu[0][1],k2[0][1]),-1.2],[k2[1][0],Math.max(kutu[1][1],k2[1][1]),1.2]]}
 o={ad:k[0],ac:k[1],et:k[2],kat:1,kutu:kutu,h:0.045,guv:1.4,sdf:sdf,renk:kir?"#e6dac4":KRN[ki%KRN.length],ogret:k[4],doku:"kas",olcek:11,derin:kir?.25:.5,puruz:.4,islak:kir?.8:.6,benek:.45,renk2:"#cfae9c",doku2:"kas",olcek2:11,derin2:.35,islak2:.9};
 if(typeof k[5]==="function")o.yonF=k[5];else o.yon=k[5];
 if(kf)o.icMi=function(x,y,z){var w=kf(x,y,z);return w<=0.02?0:kis(w*1.1+0.75*(Q.fbm(x*4+1,y*13,z*4,2)-0.5),0,1)};
 if(kir)o.icMi=null;P(o)});
/* ---- iskelet ---- */
KP({ad:"Kafatası",ac:"Beyni, gözleri ve burun boşluğunu koruyan kemik kutu; üst çenede ön diş yoktur, inek otu alt ön dişleriyle sert damak yastığı arasında koparır. Boynuzun kemik özü alın kemiğinden çıkar ve içi alın boşluğuyla bağlantılıdır.",et:HB([-5.5,5.55,0.3]),
 kutu:HBk([-6.6,4.1,-1.2],[-4.65,6.3,1.2]),h:0.032,sdf:bas(kafa),icMi:bas(function(x,y,z){return disU(x,y,ab(z))<0.012?1:0}),renk2:"#f6f1e4",doku2:"duz"});
KP({ad:"Alt çene",ac:"Sağ ve sol iki yarım kemikten oluşur; önde sekiz kesici diş, arkada azı dişleri taşır. Azı dişleri gevişte yemi öğütür. Dişlere bakılarak hayvanın yaşı tahmin edilir.",et:HB([-5.75,4.3,0.3]),
 kutu:HBk([-6.65,3.95,-0.5],[-4.85,5.3,0.5]),h:0.03,sdf:bas(cene),icMi:bas(function(x,y,z){return disA(x,y,ab(z))<0.012?1:0}),renk2:"#f6f1e4",doku2:"duz"});
KP({ad:"Boyun omurları (7)",ac:"Başı gövdeye bağlayan yedi omur. İlk omur (atlas) başın aşağı-yukarı, ikinci omur (eksen) sağa-sola dönmesini sağlar. İçlerinden omurilik geçer.",et:[-3.9,5.05,0.3],kutu:omK(OM.b,0.75,0.5),h:0.036,sdf:omurlar(OM.b)});
KP({ad:"Sırt omurları (13)",ac:"Her biri bir çift kaburga taşıyan on üç omur. Üstlerindeki uzun dikensi çıkıntılar cidagoyu oluşturur; boyun bağı ve sırt kasları bunlara tutunur.",et:[-1.9,5.3,0.2],kutu:omK(OM.s,1.25,0.35),h:0.034,sdf:omurlar(OM.s)});
KP({ad:"Bel omurları (6)",ac:"Kaburgasız altı omur. Yanlara uzanan geniş, yassı çıkıntıları açlık çukurunun üst kenarında elle hissedilir; vücut kondisyon puanı verilirken bu çıkıntıların ne kadar keskin olduğuna bakılır.",et:[1.0,5.2,0.7],kutu:omK(OM.l,0.7,0.85),h:0.034,sdf:omurlar(OM.l)});
KP({ad:"Sağrı kemiği ve kuyruk omurları",ac:"Beş omurun kaynaşmasıyla oluşan sağrı kemiği leğeni omurgaya bağlar. Arkasında 18–20 küçük kuyruk omuru dizilir; doğuma yakın günlerde kuyruk sokumu bağları gevşer ve çukurlaşır.",et:[2.3,5.45,0.1],kutu:[[1.55,1.85,-0.55],[4.05,5.6,0.55]],h:0.034,sdf:sagri});
KP({ad:"Kaburgalar (13 çift)",ac:"Kalbi, akciğerleri ve öndeki karın organlarını koruyan kafes. İlk sekiz çift kıkırdakla doğrudan göğüs kemiğine bağlanır; son beş çiftin kıkırdakları birleşip kaburga yayını yapar. Soluk alıp verirken açılıp kapanır.",et:[-0.6,4.2,1.25],kutu:[[-3.3,2.7,-1.3],[1.55,5.25,1.3]],h:0.026,pay:0.08,sdf:kaburga,
 icMi:function(x,y,z){var za=ab(z);return kabD(KK,x,y,za)<kabD(KB,x,y,za)?1:0},renk2:"#cfd9d6",doku2:"parlak",kes:1,kz:0.2,aoIc:0});
KP({ad:"Göğüs kemiği",ac:"Göğsün tabanında, yedi parçadan oluşan kemik. Kaburga kıkırdakları buna bağlanır; inek yatarken göğsünü bu kemiğin üstüne koyar. Kalp hemen üstündedir.",et:[-2.4,2.85,0.2],kutu:[[-3.5,2.55,-0.25],[-0.95,3.6,0.25]],h:0.034,sdf:gogusK});
KP({ad:"Kürek kemiği",ac:"Göğüs kafesinin yanında duran yassı, üçgen kemik. Gövdeye eklemle değil yalnız kaslarla bağlıdır; bu sayede ön bacak yürürken darbeyi yumuşatır.",et:[-2.45,4.7,0.85],kutu:[[-3.25,3.6,-1.1],[-1.6,5.5,1.1]],h:0.03,sdf:kurek,kes:1});
KP({ad:"Pazı kemiği",ac:"Omuz eklemi ile dirsek arasındaki kısa, kalın kemik. Omuz başındaki çıkıntısı dışarıdan elle hissedilir.",et:[-2.65,3.45,1.05],kutu:[[-3.3,2.9,-1.15],[-2.0,4.1,1.15]],h:0.034,sdf:pazi,kes:1});
KP({ad:"Ön kol kemikleri",ac:"Önde döner kemik, arkasında dirsek kemiği; sığırda ikisi birbirine kaynaşmıştır. Dirsek kemiğinin yukarı uzanan çıkıntısı dirsek ucunu oluşturur.",et:[-2.3,2.4,0.95],kutu:[[-2.5,1.6,-1.08],[-1.75,3.55,1.08]],h:0.034,sdf:onkol});
KP({ad:"Ön diz ve incik kemiği",ac:"Ön diz (karpus) iki sıra küçük kemikten oluşur ve insanın el bileğine karşılık gelir. Altındaki incik kemiği iki parmağın tarak kemiklerinin kaynaşmasıyla oluşmuştur. Sert zeminde çok yatan inekte ön diz şişer.",et:[-2.4,1.55,0.95],kutu:[[-2.5,0.55,-1.0],[-2.0,1.75,1.0]],h:0.028,sdf:ondiz});
KP({ad:"Parmak kemikleri",ac:"Her ayakta iki parmak, her parmakta üç kemik vardır; en uçtaki tırnak kemiği tırnağın içindedir. Tırnak yangısında (laminitis) bu kemiği tırnağa bağlayan doku zarar görür ve hayvan topallar.",et:[-2.5,0.4,0.95],kutu:[[-2.82,0.02,-1.0],[3.05,0.68,1.0]],h:0.024,sdf:parmak});
KP({ad:"Leğen kemiği",ac:"Kalça çıkıntısı, kalça eklem çukuru ve oturak yumrusunu taşıyan büyük kemik; ortasındaki halka doğum kanalını oluşturur. Kanalın dar olması güç doğumun başlıca nedenlerindendir.",et:[2.1,5.2,0.95],kutu:[[1.4,4.25,-1.2],[3.6,5.65,1.2]],h:0.034,sdf:legen});
KP({ad:"Uyluk kemiği ve diz kapağı",ac:"Vücudun en kalın kemiği; üstte yuvarlak başıyla kalça çukuruna oturur, altta diz eklemini yapar. Diz kapağı önde, dört başlı kasın kirişi içindedir. Kaygan zeminde açılarak düşen inekte kalça çıkığı olabilir.",et:[2.2,3.95,1.05],kutu:[[1.4,3.0,-1.15],[2.85,4.95,1.15]],h:0.036,sdf:uyluk,aoIc:0});
KP({ad:"Baldır kemiği",ac:"Diz ile diz ardı arasındaki kemik; arka bacağın yükünü taşır. Ön yüzünde deri hemen kemiğin üstündedir.",et:[2.4,2.75,1.0],kutu:[[1.6,2.15,-1.12],[3.12,3.3,1.12]],h:0.034,sdf:baldir,aoIc:0});
KP({ad:"Diz ardı ve arka incik",ac:"Diz ardı (tarsus) eklemi insanın ayak bileğine karşılık gelir; arkaya çıkan topuk kemiğine topuk kirişi bağlanır. Sert ve dar duraklarda diz ardı şişer ve yara olur; yataklık konforunun göstergesidir.",et:[3.05,2.15,1.0],kutu:[[2.75,0.55,-1.0],[3.4,2.65,1.0]],h:0.028,sdf:ardiz});
/* ---- iç organlar ---- */
P({ad:"Kalp",kat:2,ac:"Göğüs boşluğunda, 3.–6. kaburgalar arasında, dirseğin hemen arkasında durur. Börkeneğin hemen önündedir; yutulan tel ya da çivi börkeneği delip kalp zarına ulaşabilir.",et:[-2.0,3.4,0.5],kutu:[[-2.7,2.8,-0.5],[-1.35,4.25,0.6]],h:0.04,sdf:kalp,
 icMi:function(x,y,z){var q=DKA(x,y,z);return q[1]-3.5>0.3?0.8:0},renk:"#8c2f2b",renk2:"#d9b48a",doku:"kas",doku2:"yag",olcek:9,olcek2:5,derin:.3,puruz:.3,ogret:"#e63946",kesRenk:"#7a2a26"},IO);
P({ad:"Akciğerler",kat:2,ac:"Sağ ve sol iki akciğer göğüs kafesinin üst ve ön bölümünü doldurur. Sığırın akciğeri vücuduna göre küçüktür; bu yüzden zatürre çabuk ağırlaşır. Havasız, amonyaklı ahır en büyük düşmanıdır.",et:[-1.3,4.5,0.95],kutu:[[-3.0,3.35,-0.98],[0.15,5.1,0.98]],h:0.045,sdf:akciger,
 renk:"#e3a29a",ogret:"#ffafcc",doku:"akciger",olcek:11,derin:.22,puruz:.35,kesRenk:"#c98a84",kes:YENI?1:0,kz:0.04},IO);
P({ad:"Soluk borusu",kat:2,ac:"Gırtlaktan akciğerlere hava taşıyan, kıkırdak halkalı boru; göğüste iki ana dala ayrılır. Öksürük, hırıltı ve burun akıntısı solunum yolu hastalığının işaretleridir.",et:[-3.8,4.25,0.15],kutu:[[-5.05,3.85,-0.5],[-1.5,5.2,0.5]],h:0.034,
 sdf:function(x,y,z){return Math.min(TD(SBR,x,y,z),TD(SBD,x,y,ab(z)))},renk:"#e8d9cf",ogret:"#8ecae6",doku:"kivrim",olcek:24,derin:.5,puruz:.4},IO);
P({ad:"Yemek borusu",kat:2,ac:"Yutulan lokmayı boyundan ve göğüsten geçirip işkembeye taşır; geviş lokması ve geğirilen gaz aynı yoldan döner. Bütün yutulan patates ya da pancar boruyu tıkarsa gaz çıkamaz ve hayvan şişer.",et:[-3.4,4.45,0.25],kutu:[[-4.9,4.1,-0.1],[-0.8,5.3,0.4]],h:0.03,
 sdf:function(x,y,z){return TD(YMB,x,y,z)},renk:"#c98078",ogret:"#d8c27a",doku:"kas",olcek:9,derin:.25,puruz:.38},IO);
P({ad:"İşkembe",kat:2,ac:"Karnın sol yarısını baştan sona dolduran en büyük mide bölmesi; yetişkin inekte 100–150 litre alır. Yem burada mikroplarla mayalanır. Sol açlık çukurundan dinlenir ve elle yoklanır: sağlıklı inekte dakikada 1–2 kez kasılır; çukurun gergin biçimde şişmesi tehlikeli gaz birikimidir.",et:[0.6,4.0,1.42],kutu:[[-1.4,2.4,-0.45],[2.35,5.05,1.45]],h:0.05,sdf:iskembe,
 renk:"#b98679",ogret:"#6aa84f",doku:"seroza",olcek:2.6,derin:.2,puruz:.36},IO);
P({ad:"Börkenek",kat:2,ac:"İşkembenin önünde, diyaframa ve kalbe komşu küçük mide bölmesi; içi bal peteği gibidir. Yutulan tel ve çivi burada toplanır ve duvarı delebilir (yabancı cisim hastalığı).",et:[-1.3,3.0,0.55],kutu:[[-1.75,2.55,-0.35],[-0.8,3.5,0.65]],h:0.04,
 sdf:function(x,y,z){return E(x,y,z,[-1.27,3.02,0.15],[0.42,0.42,0.42])},renk:"#b99486",ogret:"#e07a5f",doku:"petek",olcek:9,derin:.5,puruz:.4},IO);
P({ad:"Kırkbayır",kat:2,ac:"Sağ yanda, börkenek ile şirden arasındaki top biçimli mide bölmesi. İçindeki yapraklar yemin suyunu emer ve iri parçaları geri tutar.",et:[-0.62,3.55,-1.0],kutu:[[-1.1,3.0,-1.0],[-0.15,3.95,-0.1]],h:0.04,
 sdf:function(x,y,z){return E(x,y,z,[-0.62,3.48,-0.55],[0.42,0.42,0.4])},renk:"#a87c70",ogret:"#3d85c6",doku:"seroza",olcek:3,derin:.2},IO);
P({ad:"Şirden (asıl mide)",ac:"Asit ve sindirim sıvısı salgılayan dördüncü bölme; karnın tabanında, orta çizginin sağında yatar. Doğumdan sonraki haftalarda gazla dolup sola ya da sağa kayabilir (şirden kayması).",kat:2,et:[-0.3,2.62,-0.75],kutu:[[-1.35,2.35,-0.95],[0.85,3.2,0.2]],h:0.04,
 sdf:function(x,y,z){return TD(SRD,x,y,z,0.08)},renk:"#c99486",ogret:"#9b5de5",doku:"seroza",olcek:3,derin:.18},IO);
P({ad:"Karaciğer",kat:2,ac:"Sağ yanda, diyaframın hemen arkasında, son kaburgaların altında durur. İşkembeden gelen besinleri kan şekerine çevirir, yağı işler, zehirleri temizler. Doğumdan sonra hızla zayıflayan inekte yağlanır.",et:[-0.75,4.3,-1.12],kutu:[[-1.45,3.15,-1.25],[0.1,5.05,-0.1]],h:0.042,
 sdf:function(x,y,z){var q=DKC(x,y,z);return icte(sm(E(q[0],q[1],q[2],[-0.72,4.15,-0.72],[0.5,0.8,0.2]),E(q[0],q[1],q[2],[-0.5,3.7,-0.7],[0.4,0.42,0.17]),0.2)+0.02*(Q.fbm(x*3,y*3,z*3,2)-0.5),x,y,z,0.28)},renk:"#6e2f28",ogret:"#8d5a2b",doku:"parlak",olcek:4,derin:.1,puruz:.25},IO);
P({ad:"Bağırsaklar",kat:2,ac:"Karnın sağ yarısını doldurur: yaklaşık 40 metrelik ince bağırsak besinleri emer; sarmal biçimde dürülmüş kalın bağırsak suyu geri alır. İshal, kanlı ya da hiç dışkı gelmemesi bağırsak hastalığının işaretidir.",et:[1.0,3.9,-0.95],kutu:[[-0.25,2.75,-1.0],[2.55,5.0,-0.1]],h:0.036,
 sdf:function(x,y,z){return icte(Math.min(TD(BS1,x,y,z,0.02),TD(BS2,x,y,z,0.02),TD(BS3,x,y,z)),x,y,z,0.28)},renk:"#d9a79a",ogret:"#f2a541",doku:"seroza",olcek:5,derin:.2,puruz:.35},IO);
P({ad:"Böbrekler",kat:2,ac:"Bel omurlarının altında duran, üzüm salkımı gibi loplu iki organ; kanı süzer ve idrarı yapar. İşkembe sol böbreği orta çizginin sağına iter.",et:[0.55,4.75,-0.55],kutu:[[0.05,4.45,-0.65],[1.45,4.98,0.1]],h:0.03,
 sdf:function(x,y,z){var s=x<0.78,d=s?E(x,y,z,[0.45,4.74,-0.38],[0.3,0.14,0.17]):E(x,y,z,[1.08,4.68,-0.14],[0.28,0.14,0.17]);return d+0.035*(Q.fbm(x*8,y*8,z*8,2)-0.5)},renk:"#7b3b32",ogret:"#b5838d",doku:"parlak",olcek:5,derin:.15,puruz:.28},IO);
P({ad:"Rahim ve yumurtalıklar",kat:2,ac:"Leğen girişinde, kalın bağırsağın (rektum) altında durur; koç boynuzu gibi kıvrılan iki boynuzu ve uçlarında birer yumurtalığı vardır. Buzağı boynuzlardan birinde gelişir. Veteriner gebeliği ve kızgınlığı rektumdan elle yoklayarak anlar.",et:[2.0,4.6,0.45],kutu:[[1.6,4.25,-0.5],[3.45,5.0,0.5]],h:0.03,
 sdf:function(x,y,z){var za=ab(z);return Math.min(sm(TD(RH1,x,y,z),TD(RH2,x,y,za),0.05),K(x,y,za,[2.14,4.6,0.3],0.06))},renk:"#d98f8f",ogret:"#ff6f91",doku:"parlak",olcek:5,derin:.12,puruz:.35},IO);
P({ad:"İdrar kesesi",kat:2,ac:"Leğen tabanında, rahmin altında duran idrar deposu. İdrarın rengi (kırmızı, kahverengi) ve hayvanın ıkınması idrar yolu ya da kan paraziti hastalığını düşündürür.",et:[2.45,4.52,0.2],kutu:[[2.15,4.4,-0.22],[2.85,4.72,0.22]],h:0.03,
 sdf:function(x,y,z){return E(x,y,z,[2.48,4.57,0],[0.26,0.11,0.16])},renk:"#e6c9a8",ogret:"#ffd166",doku:"seroza",olcek:5,derin:.15,puruz:.3},IO);
P({ad:"Atardamarlar (aort)",kat:2,ac:"Kalpten çıkan temiz kanı vücuda dağıtan ana damar; omurganın altında geriye uzanır, dalları başa, organlara, memeye ve bacaklara gider. Bir litre süt için memeden yaklaşık 500 litre kan geçer.",et:[0.1,4.85,0.15],kutu:[[-5.0,3.8,-0.85],[2.7,5.3,0.85]],h:0.032,
 sdf:function(x,y,z){var za=ab(z);return Math.min(TD(AO1,x,y,z),TD(AO2,x,y,za),TD(AO3,x,y,za))},renk:"#c0392b",ogret:"#e63946",doku:"parlak",olcek:4,derin:.08,puruz:.3},IO);
P({ad:"Toplardamarlar ve süt damarı",kat:2,ac:"Kirli kanı kalbe geri getiren damarlar: arkadan ve önden gelen iki ana toplardamar, boyundaki şah damarı ve memeden çıkıp karın altında öne uzanan kıvrımlı süt damarı. Şah damarından kan alınır ve damar içi sıvı verilir.",et:[0.2,2.55,0.6],kutu:[[-5.05,2.3,-0.65],[2.0,5.15,0.65]],h:0.032,
 sdf:function(x,y,z){var za=ab(z);return Math.min(TD(TD1,x,y,z),TD(TD2,x,y,z),TD(TD3,x,y,za),TD(TD4,x,y,za))},renk:"#34558b",ogret:"#3a6ea5",doku:"parlak",olcek:4,derin:.08,puruz:.3},IO);

/* sıra: art arda gelen parçalar hep ortak bir katman paylaşır (gölge kuralı buna dayanır) */
function ks(p){var k=[].concat(p.kat);return k.length===3?3:k.length===2?1:k[0]===0?0:k[0]===1?2:4}
PAR=PAR.map(function(p,n){return [p,n]}).sort(function(a,b){return ks(a[0])-ks(b[0])||a[1]-b[1]}).map(function(a){return a[0]});
/* gölge: bir parçanın gölgesi hazırlanırken yalnız aynı katmanı paylaşan parçalar "yakın" sayılır (deri kasları, kaslar kemikleri karartmaz).
   Motor her köşede önce komşu alanları, sonra parçanın icMi işlevini çağırır; etkin katman oradan izlenir. */
var AKT=null;
PAR.forEach(function(p){var f=p.sdf,m=p.icMi,K=[].concat(p.kat),gz=p.ic&&p.aoIc===0;p.sdf=function(x,y,z){if(AKT&&AKT!==K){for(var a=0;a<K.length;a++)if(AKT.indexOf(K[a])>=0)return f(x,y,z);return 9}return f(x,y,z)};
 p.icMi=function(x,y,z){AKT=K;return m?m(x,y,z):0};if(gz){p.ic=1;p.aoIc=0}else{p.ic=0;p.aoIc=1}});
window.sg3Model("inek",{gercekci:true,katli:true,ad:"Bütün inek",hedef:[-1.55,3.1,0],uzak:21.5,yaw:0.16,pitch:0.07,kesZ:0,h:0.05,ao:0.4,guv:1.5,deriD:deri,
 bakis:YENI?[{ad:"Dış görünüş",kat:0,yaw:0.16,pitch:0.07},{ad:"Kaslar",kat:1,yaw:0.16,pitch:0.07},{ad:"İskelet",kat:2,yaw:0.16,pitch:0.07},{ad:"İç organlar",kat:2,kes:true,yaw:0.16,pitch:0.07}]
  :[{ad:"Dış görünüş",yaw:0.16,pitch:0.07},{ad:"İskelet ve organlar",kes:true,yaw:0.16,pitch:0.07}],
 not:YENI?"Ayakta duran süt ineği, sol yandan. Üstteki düğmeler katmanı değiştirir: dış görünüş, kaslar, iskelet ve iç organlar. İç organlar bakışında yakın taraftaki kaburgalar ve bacak kemikleri kaldırılır; modeli çevirince sağ yandaki organlar görünür."
  :"Ayakta duran süt ineği, sol yandan. Kesit düğmesi deriyi açıp iskeleti ve iç organları, İçerik düğmesi kasları gösterir.",
 parca:PAR});
})();
