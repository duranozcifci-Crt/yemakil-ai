/* YemAkıl Sağlık — gerçekçi 3 boyutlu organ modelleri (V249). Motor: saglik3g.js. İlaç ve doz yazılmaz. */
/* ================= gerçekçi modeller ================= */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax;
/* ---- dört mide: anatomi kitaplarındaki düzen (sol yan, sağ yan, açılmış iç görünüm) ---- */
var i,b;
/* oluklar: sol ve sağ boyuna oluk (keseleri ayırır), arka üst ve alt taç oluklar (kör keseleri ayırır; üstteki sırta ulaşmaz, alttaki karın tabanını dolanır), sol yardımcı oluk */
var olukY=[];for(i=0;i<16;i++){var a=i/16*2*Math.PI;olukY.push([1.15+3.55*Math.cos(a),-0.25+0.22*Math.sin(2*a)+0.15*Math.cos(a),0.5+1.95*Math.sin(a)])}
var OL=Q.yol(olukY,0.16,true,5),TAC=[];
[1,-1].forEach(function(s){var P=[];for(i=0;i<=5;i++){b=s*(0.45+i/5*1.3);P.push([2.95+0.35*Math.cos(b),-0.1+2.0*Math.cos(b),0.5+1.95*Math.sin(b)])}TAC.push(Q.yol(P,0.12,false,5))});
var P2=[];for(i=0;i<=8;i++){b=-1.75+i/8*3.5;P2.push([3.6-0.25*Math.cos(b),-0.35-1.95*Math.cos(b),0.5+1.9*Math.sin(b)])}TAC.push(Q.yol(P2,0.12,false,5));
function rumen0(x,y,z){var d=E(x,y,z,[1.0,0.62,0.5],[3.2,1.62,1.75]);d=sm(d,E(x,y,z,[1.3,-0.95,0.5],[3.05,1.5,1.82]),0.7);
 d=sm(d,K(x,y,z,[3.6,0.95,0.5],1.18),0.7);d=sm(d,K(x,y,z,[3.95,-1.2,0.5],1.12),0.7);d=sm(d,E(x,y,z,[-1.55,0.45,0.4],[1.15,1.05,1.1]),0.6);return d}
function rumen(x,y,z){var d=rumen0(x,y,z);
 if(d<0.6){var o=Q.yolD(OL,x,y,z)+0.12*Math.max(0,-0.6-x)+0.05*Q.fbm(x*.8,0,z*.8,2),t=1e9;d=sx(d,-o,0.3);for(var j=0;j<TAC.length;j++)t=Math.min(t,Q.yolD(TAC[j],x,y,z));d=sx(d,-(t+0.06*Q.fbm(0,y,z,2)),0.26)}
 return d<0.6?d+0.2*(Q.fbm(x*.75+3,y*.75,z*.75,3)-0.45)+0.025*(Q.fbm(x*4,y*4,z*4,2)-0.5):d}
function duvR(x,y,z){return Q.duvar(rumen(x,y,z),0.13)}
/* işkembe tüyü sıklığı (kitaplardaki dağılım): karın tarafı, kör keseler ve ön kese (atrium) sık; sırt tavanı seyrek */
function tuy(x,y,z){if(rumen(x,y,z)>=-0.065)return 0;var s=Math.min(1,Math.max(0,(0.9-y)/1.6));s=Math.max(s,x>3?0.9:0,x<-0.7?0.85:0);return 0.5+0.5*Math.max(0.12,s)}
function retik(x,y,z){return E(x,y,z,[-2.6,-0.95,0.3],[1.15,1.12,1.05])}
function omas(x,y,z){return E(x,y,z,[-1.5,-0.6,-1.85],[1.16,1.12,1.02])}
var ABO=Q.yol([[-2.3,-2.05,-1.2],[-1.1,-2.5,-1.35],[0.4,-2.6,-1.45],[1.6,-2.3,-1.55],[2.4,-1.6,-1.6],[2.7,-0.95,-1.6]],function(t){return t<.12?.55+t*2.6:(.87-.62*Math.pow((t-.12)/.88,1.4))},false,10);
function abo(x,y,z){var d=Q.yolD(ABO,x,y,z,0.15);return d<0.25?d+0.04*(Q.fbm(x*2,y*2,z*2,2)-0.5):d}
var YB=Q.yol([[-4.7,2.1,0.05],[-4,1.75,0.1],[-2.9,1.0,0.25],[-2.1,0.35,0.3]],0.27,false,8);
var DU=Q.yol([[2.7,-0.95,-1.6],[2.75,-0.2,-1.75],[2.2,0.45,-1.9],[1.1,0.6,-2.0],[0.1,0.5,-2.05]],0.21,false,8);
/* börkenek oluğu: yemek borusu ağzından (kardiya) kırkbayır ağzına inen iki dudak */
var DD=[-0.13,0.13].map(function(o){return Q.yol([[-2.15+o,0.25,0.05],[-2.05+o,-0.25,-0.3],[-1.85+o,-0.6,-0.7]],0.085,false,6)});
var DAL=Q.don([0,0.12,0.35],[-0.1,1.35,2.05]);
/* sütunlar: dıştaki olukların karşısında, iç yüzde yuvarlak kas bantları */
var SY=[];for(i=0;i<16;i++){var a2=i/16*2*Math.PI;SY.push([1.15+3.2*Math.cos(a2),-0.25+0.22*Math.sin(2*a2)+0.15*Math.cos(a2),0.5+1.6*Math.sin(a2)])}
var SU=[Q.yol(SY,0.2,true,4)],SA=[],SO=[];for(i=0;i<=8;i++){b=-1.6+i/8*3.2;SA.push([3.15,-0.3+1.75*Math.cos(b)*0.9,0.5+1.6*Math.sin(b)]);SO.push([-0.6,-0.3-1.25*Math.cos(b)*0.9,0.5+1.55*Math.sin(b)])}SU.push(Q.yol(SA,0.17,false,4),Q.yol(SO,0.2,false,4));
var MA=window.sg3Model;MA("mide",{gercekci:true,ad:"Dört mide bölmesi",hedef:[0.5,-0.5,-0.2],uzak:16,yaw:0.55,pitch:0.18,kesZ:0.45,kesFark:2.3,h:0.075,
 bakis:[{ad:"Sol yan",yaw:0.55,pitch:0.18},{ad:"Sağ yan",yaw:Math.PI-0.45,pitch:0.15,uzak:18,hedef:[0.2,-0.6,-0.4]},{ad:"İçi",yaw:0.2,pitch:0.12,kes:true}],
 not:"Anatomi kitaplarındaki gibi üç bakış: sol yan (işkembe, börkenek, dalak), sağ yan (kırkbayır, şirden, onikiparmak bağırsağı) ve açılmış iç görünüm. Yemin yolu: yemek borusu → börkenek–işkembe (karıştırma ve mayalanma) → börkenek → kırkbayır → şirden → bağırsak. Kitaplardaki gibi işkembe içi boş gösterilir; İçerik düğmesi yem tabakalarını (gaz, lif yatağı, sıvı) ekler. Renkli düğmesi her bölmeyi ayrı renkle gösterir.",
 parca:[
 {ad:"Yemek borusu",ac:"Yutulan lokmayı börkenek ile işkembenin birleştiği yere (kardiya) taşır. Geviş lokması ve geğirilen gaz aynı yoldan geri gelir.",et:[-4.2,1.9,0.1],kutu:[YB.mn,YB.mx],h:0.05,
  sdf:function(x,y,z){return Q.yolD(YB,x,y,z)},renk:"#c79189",ogret:"#d8c27a",doku:"kas",olcek:5,derin:.25,puruz:.38},
 {ad:"İşkembe",ac:"En büyük bölme; yetişkin sığırda 100–150 litre alır ve karnın sol yarısını doldurur. Dıştan boyuna oluklarla üst (sırt) ve alt (karın) keseye, arkada taç oluklarla üst ve alt kör keselere ayrılır; önde börkeneğe açılan ön kese vardır. Oluklarda yağ birikir. İç yüzü yem emen tüylerle (papilla) kaplıdır: karın tarafında ve kör keselerde sık ve uzun, sırt tavanında seyrektir. Sol açlık çukurunda elle hissedilen yer üst kesedir.",kes:1,et:[1.4,2.25,0.5],
  kutu:[[-2.9,-2.75,-1.5],[5.3,2.45,2.5]],sdf:duvR,icMi:tuy,
  renk:"#c4a090",ogret:"#6aa84f",doku:"seroza",olcek:1.6,derin:.18,puruz:.36,renk2:"#6b5b45",doku2:"tuy",olcek2:13,derin2:1.0,puruz2:.55,kesRenk:"#b07d70"},
 {ad:"Börkenek",ac:"İşkembenin önündeki, en küçük bölme. İç yüzü bal peteği gibi dört-altı köşeli gözlerle kaplıdır. Yemi inceliğine göre ayırır; yutulan tel ve çivi dibinde toplanır. Hemen önünde diyafram, onun önünde kalp vardır.",kes:1,et:[-3.6,-1.9,0.3],
  kutu:[[-3.8,-2.1,-0.8],[-1.4,0.2,1.4]],h:0.06,sdf:function(x,y,z){return Q.duvar(retik(x,y,z),0.11)},icMi:function(x,y,z){return retik(x,y,z)<-0.055},
  renk:"#b99486",ogret:"#e07a5f",doku:"seroza",olcek:1.6,derin:.18,renk2:"#8a7a62",doku2:"petek",olcek2:4.2,derin2:1.6,puruz2:.5,kesRenk:"#a8786c"},
 {ad:"Kırkbayır",ac:"Top biçimli üçüncü bölme; hayvanın sağ tarafında, börkenek ile şirden arasındadır. İçi kitap sayfası gibi yapraklarla doludur. Yemin suyunu emer, iri parçaları geri tutar.",kes:2,et:[-1.9,0.75,-1.7],
  kutu:[[-2.7,-1.75,-2.9],[-0.3,0.55,-0.8]],h:0.05,sdf:function(x,y,z){return Q.duvar(omas(x,y,z),0.09)},icMi:function(x,y,z){return omas(x,y,z)<-0.045},
  renk:"#a87c70",ogret:"#3d85c6",doku:"seroza",olcek:1.8,derin:.2,renk2:"#6f7258",doku2:"tanecik",olcek2:9,derin2:.5,kesRenk:"#93685a"},
 {ad:"Şirden (asıl mide)",ac:"Asit ve sindirim sıvısı salgılayan dördüncü bölme; karnın tabanında, sağa yakın uzanır. Geniş dip ve gövde kısmının içinde 12–14 uzun, sarmal kıvrım vardır; mide kapısına (pilor) doğru daralır.",kes:2,et:[0.4,-3.5,-1.4],
  kutu:[[ABO.mn[0],ABO.mn[1],ABO.mn[2]],[ABO.mx[0],ABO.mx[1],ABO.mx[2]]],h:0.055,sdf:function(x,y,z){return Q.duvar(abo(x,y,z),0.09)},icMi:function(x,y,z){return abo(x,y,z)<-0.045},
  renk:"#c99486",ogret:"#9b5de5",doku:"seroza",olcek:1.8,derin:.18,renk2:"#d9aa98",doku2:"kivrim",olcek2:2.6,derin2:1.1,puruz2:.28,kesRenk:"#c08a7c"},
 {ad:"Onikiparmak bağırsağı",ac:"Şirdenden çıkan yemin ince bağırsağa girdiği ilk bölüm. Mide kapısı (pilor) şirden ile burası arasındadır; sağ yandan önce yukarı, sonra geriye kıvrılır.",et:[1.3,1.25,-2.1],kutu:[DU.mn,DU.mx],h:0.045,
  sdf:function(x,y,z){return Q.yolD(DU,x,y,z)},renk:"#d4a596",ogret:"#f2a541",doku:"seroza",olcek:2.2,derin:.18},
 {ad:"Dalak (komşu organ)",ac:"Mideye ait değildir; kitaplarda sol yan görünümde işkembenin sırt kesesinin ön-üst yüzüne yapışık, yassı, mor-gri bir organ olarak gösterilir. Kanı süzer.",et:[-0.6,2.25,2.6],kutu:[[-1.3,0.6,1.75],[1.1,2.15,2.45]],h:0.04,
  sdf:function(x,y,z){var q=DAL(x,y,z);return E(q[0],q[1],q[2],[-0.1,1.35,2.08],[1.05,0.6,0.11])+0.015*(Q.fbm(x*3,y*3,z*3,2)-0.5)},renk:"#6b4250",ogret:"#8d8d8d",doku:"parlak",olcek:3,derin:.1,puruz:.28},
 {ad:"Lif yatağı",ac:"İşkembenin ortasında yüzen kaba yem tabakası. Geviş lokması buradan alınır; kaba yem yetersizse bu tabaka incelir ve geviş azalır.",ic:1,icerik:1,kes:1,et:[-0.6,0.5,2.35],
  kutu:[[-2.9,-0.9,-1.5],[5.1,1.4,2.5]],sdf:function(x,y,z){return sx(sx(rumen(x,y,z)+0.2,y-0.65-0.45*Q.fbm(x*1.2,0,z*1.2,3),0.08),-0.25-y+0.35*Q.fbm(x*1.4,1,z*1.4,3),0.08)},
  renk:"#6b5d2e",ogret:"#b5a642",doku:"kas",olcek:9,derin:.9,puruz:.75,kesRenk:"#62562c"},
 {ad:"Sıvı ve incelmiş yem",ac:"İşkembenin alt kısmındaki sulu karışım. Mikropların çoğu burada çalışır; yeterince incelen yem buradan börkeneğe ve kırkbayıra geçer.",ic:1,icerik:1,kes:1,et:[0.2,-1.9,2.35],
  kutu:[[-2.9,-2.7,-1.5],[5.1,-0.9,2.5]],sdf:function(x,y,z){return sx(rumen(x,y,z)+0.18,y+1.35,0.04)},
  renk:"#4e4424",ogret:"#6c8ebf",doku:"parlak",olcek:2,derin:.08,puruz:.34,kesRenk:"#4a4122"},
 {ad:"İşkembe sütunları (kas bantları)",ac:"İşkembenin içinde, dıştaki olukların tam karşısında duvardan içeri kabaran kalın kas bantları: ön ve arka sütun, iki yandaki boyuna sütunlar ve kör keselerin ağzındaki taç sütunlar keseleri birbirinden ayırır. Kasılarak içeriği karıştırır, gazı yemek borusuna doğru iter. Üzerlerinde tüy yoktur.",ic:1,kes:1,et:[3.9,-0.15,1.2],
  kutu:[[-2.9,-2.7,-1.5],[5.1,0.6,2.5]],sdf:function(x,y,z){var g=Q.yolD(OL,x,y,z);for(var j=0;j<TAC.length;j++)g=Math.min(g,Q.yolD(TAC[j],x,y,z));if(g>0.9)return g-0.5;var r=rumen(x,y,z);return sx(Math.max(r,-r-0.4),g-0.3,0.2)},
  renk:"#7e6044",ogret:"#c44536",doku:"tanecik",olcek:5,derin:.25,puruz:.45,kesRenk:"#a06a58"},
 {ad:"Börkenek oluğu",ac:"Yemek borusu ağzından kırkbayır ağzına inen, iki kalın dudaklı oluk. Emen buzağıda dudaklar kapanıp boru oluşturur; süt işkembeye düşmeden doğrudan kırkbayır üzerinden şirdene akar.",ic:1,kes:1,et:[-2.1,-0.2,1.6],
  kutu:[[-2.5,-0.9,-1.0],[-1.5,0.6,0.4]],h:0.04,sdf:function(x,y,z){return Math.min(Q.yolD(DD[0],x,y,z),Q.yolD(DD[1],x,y,z))},renk:"#a7836c",ogret:"#ff6f91",doku:"kas",olcek:8,derin:.3,puruz:.45,kesRenk:"#9a6c5c"},
 {ad:"Kırkbayır yaprakları",ac:"Kırkbayırın içini dolduran, dört boyda dizilmiş ince yapraklar (büyük, orta, küçük, en küçük sırayla). Yem bu yaprakların arasında sıkışır; suyu ve tuzları emilir. Yaprakların serbest kenarı ortadaki kanala bakar.",ic:2,kes:2,et:[-1.55,-0.55,-0.4],
  kutu:[[-2.6,-1.65,-2.8],[-0.4,0.45,-0.9]],h:0.03,sdf:function(x,y,z){var w=omas(x,y,z),r=w+0.07,q=x+1.5,n=Math.round(q/0.11),m=q-0.11*n,dz=[0.85,0.15,0.38,0.15,0.6,0.15,0.38,0.15][((n%8)+8)%8];return Math.max(r,Math.abs(m)-0.02*Q.kat,-(w+dz))},
  renk:"#767a5c",ogret:"#5b8def",doku:"tanecik",olcek:12,derin:.6,puruz:.5,kesRenk:"#6a6c52"}
 ]});
})();

/* --- agiz (gerçekçi) --- */
/* Ağız ve yutak — gerçekçi model: sığır başı (burun ucundan enseye) ve boyun başlangıcı. Eksenler: -x hayvanın önü (burun ucu), +y yukarı, +z hayvanın sol yanı. Kesit başı tam ortadan (z=0) açar. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,F=Q.fbm;
function kl(t){return t<0?0:t>1?1:t}
function ss(a,b,x){var t=kl((x-a)/(b-a));return t*t*(3-2*t)}
/* başın dış biçimi: geniş ıslak burun ucu, uzun yüz, düz alın, ense tümseği, çene köşesinde çiğneme kası, kulak, boyun */
function boyunK(x,y,z){return 3.3-Q.L(x-9.25,y-0.4,z)}                                     /* boyun kesiği: içbükey yüz */
/* kafatasına göre biçim: üst blok (burun sırtı–alın–kafa) öne doğru daralan köşeli bir kama; altında çene gövdesi, çene dalı ve çiğneme kası */
function basA(x,y,z){var a=Math.abs(z),d=E(x,y,z,[-3.45,0.38,0],[1.05,1.22,1.45]);d=sx(d,-(x+4.42),0.3);                /* geniş burun ucu */
 var u=Q.kutu(x,y,z,[0.8,1.75,0],[4.3,1.75,2.0],1.0);u=sx(u,(a-(1.58+0.215*x))*0.977,0.45);                          /* yüz öne doğru daralır */
 d=sm(d,u,0.55);
 d=sm(d,E(x,y,a,[-0.3,0.85,1.08],[1.2,0.45,0.4]),0.45);                                       /* yüz çıkıntısı */
 d=sm(d,Q.kapsul(x,y,a,[1.0,1.55,1.72],[3.9,1.95,1.9],0.2),0.3);                              /* elmacık kemeri */
 d=sm(d,E(x,y,a,[0.2,0.0,0.72],[2.1,0.9,0.6]),0.7);                                           /* yanak */
 d=sm(d,E(x,y,z,[-0.9,-0.62,0],[3.15,0.6,0.95]),0.4);                                         /* alt çene gövdesi */
 d=sm(d,E(x,y,z,[-3.7,-0.72,0],[0.5,0.4,0.72]),0.3);                                          /* çene ucu */
 d=sm(d,Q.kutu(x,y,a,[2.5,-0.3,1.0],[1.3,1.72,0.7],0.6),0.6);                                 /* çene dalı ve çiğneme kası */
 d=sm(d,E(x,y,z,[2.4,-0.8,0],[1.9,1.05,0.8]),0.6);                                            /* çene arası ve boğaz */
 d=sm(d,E(x,y,z,[5.6,0.6,0],[2.2,2.45,1.7]),0.7);                                             /* boyun */
 d=sx(d,-0.186*(x+4.2)+0.983*(y-1.85),0.35);                                                  /* düz burun sırtı ve alın */
 d=sm(d,E(x,y,z,[4.75,3.3,0],[0.55,0.4,1.5]),0.4);                                            /* ense tümseği */
 d=sx(d,-E(x,y,a,[3.1,2.62,2.2],[0.9,0.4,0.5]),0.3);                                          /* şakak çukuru */
 return d}
var GZ=(function(){var lo=0.5,hi=3,i,m;for(i=0;i<30;i++){m=(lo+hi)/2;if(basA(1.6,2.3,m)<0)lo=m;else hi=m}return lo})();  /* göz hizasında yüzün yarı genişliği */
function burunD(x,y,a){return Math.min(E(x,y,a,[-4.3,1.0,0.6],[0.5,0.19,0.3]),E(x,y,a,[-4.2,1.2,0.95],[0.4,0.11,0.17]))}
function kulakIc(x,y,a){return E(x,y,a,[4.6,2.4,2.95],[0.24,0.36,0.82])}
var bX,bY,bZ,bV;
function bas0(x,y,z){if(x===bX&&y===bY&&z===bZ)return bV;var v=bas1(x,y,z);bX=x;bY=y;bZ=z;bV=v;return v}
function bas1(x,y,z){var a=Math.abs(z),d=basA(x,y,z);
 d=sm(d,E(x,y,a,[1.6,2.32,GZ-0.25],[0.75,0.6,0.42]),0.25);                                    /* göz çukuru kemeri ve kapaklar */
 d=sx(d,-E(x,y,a,[1.6,2.3,GZ+0.12],[0.5,0.23,0.3]),0.04);                                    /* göz aralığı */
 var k=sm(Q.kapsul(x,y,a,[4.6,2.45,1.6],[4.8,2.4,2.2],0.3),E(x,y,a,[4.86,2.4,2.85],[0.2,0.5,1.0]),0.25);
 k=sx(k,-kulakIc(x,y,a),0.07);d=sm(d,k,0.15);                                                 /* kulak: öne bakan kepçe */
 d=sx(d,-burunD(x,y,a),0.07);   /* virgül biçimli burun deliği */
 d=sx(d,-Q.kapsul(x,y,z,[-4.5,0.4,0],[-4.47,1.0,0],0.055),0.05);                              /* üst dudak oluğu */
 d=sx(d,boyunK(x,y,z),0.12);
 return d<0.4?d+0.04*(F(x*0.9,y*0.9,z*0.9,3)-0.5):d}
/* boşluklar (içi eksi) */
function agizB(x,y,z){return E(x,y,z,[-0.9,0.02,0],[3.35,0.62,0.8])}
function yutakB(x,y,z){return sm(E(x,y,z,[2.9,0.25,0],[0.75,0.62,0.55]),E(x,y,z,[2.3,0.98,0],[1.05,0.36,0.48]),0.15)}
function yemekD(x,y,z){return Q.kapsul(x,y,z,[3.3,0.3,0],[7.2,0.55,0],0.28)}
function girtD(x,y,z){return sm(E(x,y,z,[3.2,-0.55,0],[0.58,0.5,0.46]),Q.kapsul(x,y,z,[3.5,-0.62,0],[7.2,-0.8,0],0.38),0.2)}
function burunB(x,y,z){var a=Math.abs(z);return sm(E(x,y,z,[-0.5,1.45,0],[2.55,0.45,0.5]),Math.min(Q.kapsul(x,y,a,[-4.5,1.18,0.58],[-3.1,1.45,0.25],0.13),Q.kapsul(x,y,z,[1.6,1.35,0],[2.2,1.05,0],0.3)),0.1)}
var BZ=[[[5.2,1.75,-0.1],[0.4,0.62,0.2]],[[4.0,-1.4,-0.1],[0.7,0.3,0.2]]];
function bezB(x,y,z,s){return Math.min(E(x,y,z,BZ[0][0],[BZ[0][1][0]+s,BZ[0][1][1]+s,BZ[0][1][2]+s]),E(x,y,z,BZ[1][0],[BZ[1][1][0]+s,BZ[1][1][1]+s,BZ[1][1][2]+s]))}
function delik(x,y,z){var d=Math.min(agizB(x,y,z),E(x,y,z,[-3.55,0.12,0],[0.55,0.38,0.82]),E(x,y,z,[0.65,0.02,0],[1.9,0.66,0.93]),E(x,y,z,[1.7,-0.35,0],[0.95,0.75,0.6]));
 return Math.min(d,burunB(x,y,z),yutakB(x,y,z),yemekD(x,y,z)-0.02,girtD(x,y,z)-0.02,bezB(x,y,z,0.14),E(x,y,z,[3.55,2.4,0],[1.15,0.62,0.7]))}
function bas(x,y,z){return Math.max(bas0(x,y,z),-delik(x,y,z))}
/* alt dudak ve çene ucu: ağız çizgisinin altı, ağız köşesine kadar */
function agizY(x){return 0.33-0.14*ss(-3.2,-2.5,x)}                                          /* ağız çizgisi: köşede aşağı kıvrılır */
var uX,uY,uZ,uV;
function ustC(x,y,z){if(x===uX&&y===uY&&z===uZ)return uV;var v=ust1(x,y,z);uX=x;uY=y;uZ=z;uV=v;return v}
function ust1(x,y,z){var h=bas0(x,y,z);if(h>0.3)return h;return sx(Math.max(h,-delik(x,y,z)),-Math.max(Math.abs(y-agizY(x))-0.022,x+2.5,-h-0.3),0.04)}
function mukoza(x,y,z){var a=Math.abs(z),h=bas0(x,y,z);return h<-0.2||(karaR(x,y,z)<0.04&&(h<-0.13||(h<-0.03&&a<0.37)))||(h<-0.045&&(delik(x,y,z)<0.06||(x<-2.4&&Math.abs(y-agizY(x))<0.05)))||boyunK(x,y,z)>-0.07||kulakIc(x,y,a)<0.06||burunD(x,y,a)<0.0}
/* deri bölgeleri. Siyah alacalar baş derisinden bölge maskesiyle ayrılır (aynı yüzey, aynı ızgara).
   Yanak ve alt çene ayrı dilim değildir: baş derisiyle aynı yüzeyin, kenarı derinin altına inen eş kopyasıdır; doğal renkte ayırt edilmez, yalnız Renkli'de ve dokununca belli olur. */
function yanakR(x,y){return E(x,y,0,[-0.3,0.1,0],[1.7,0.75,1])}
function altR(x,y){return Math.max(y-(agizY(x)-0.03-0.85*ss(-2.6,-1.9,x)+1.3*ss(1.0,1.7,x)),x-3.85,-3.2-x,-yanakR(x,y))}
function karaR(x,y,z){var a=Math.abs(z);if(x<0.2||(y<1.2&&x<4.0))return 0.4;var g=0.6*(F(x*0.8+3,y*0.8,z*0.8,3)-0.5),w=0.55+0.45*Math.exp(-(x-2.2)*(x-2.2)/1.2);
 return Math.min(Math.max(w-a+g,E(x,y,0,[3.0,2.55,0],[2.45,1.2,1])+g),Math.max(4.7-x-0.3*(y-1)+1.6*g,0.3-a))}
function kara(x,y,z){var r=karaR(x,y,z);if(r>0.12)return r;return Math.max(ustC(x,y,z),r-0.012,-(bas0(x,y,z)+0.25))}
function basC(x,y,z){var u=ustC(x,y,z);if(u>0.2)return u;var h=bas0(x,y,z);return Math.max(u,-Math.max(karaR(x,y,z),-(h+0.25)),-Math.max(Math.min(altR(x,y),yanakR(x,y))+0.2,-(h+0.1)))}
function esKopya(x,y,z,r){if(r>0.1)return r;return Math.max(ustC(x,y,z)+0.02-0.032*ss(0,-0.2,r),r,-(bas0(x,y,z)+0.24))}
function altC(x,y,z){return esKopya(x,y,z,altR(x,y))}
function yanak(x,y,z){return esKopya(x,y,z,yanakR(x,y))}
function kilYon(x,y,z){var t=ss(1.5,4,x),yan=ss(0.6,1.6,Math.abs(z));return [-1+1.2*t,-0.25-0.75*Math.max(t,yan*0.6),(z<0?-0.3:0.3)*yan]}
function merme(x,y,z){var h=bas0(x,y,z);return sx(sx(Math.max(h-0.03,-(h+0.13)),x+3.95-0.3*Math.abs(y-0.8)+0.5*ss(0.25,-0.3,y)+0.6*ss(1.45,1.8,y),0.1),0.04-Math.abs(y-0.33)-0.05*ss(-4.2,-3.6,x),0.03)+0.012*(F(x*9,y*9,z*9,2)-0.5)}
var GE=[1.6,2.86,0];
function gozK(x,y,a){return K(x,y,a,[1.6,2.3,GZ-0.2],0.4)}
function goz(x,y,z){var a=Math.abs(z),e=E(x,y,a,[1.6,2.3,GZ+0.12],[0.5,0.23,0.3]),h=bas0(x,y,z);return Math.min(gozK(x,y,a),Math.max(e-0.08,-e,h-0.03,-(h+0.06)),K(x,y,a,GE,0.085))}
var BN=Q.yol([[4.8,3.05,1.15],[4.75,3.42,1.75],[4.5,3.9,2.1],[4.15,4.35,2.15]],function(t){return 0.33-0.25*t+0.06*Math.exp(-t*t/0.006)},false,8);
function boynuz(x,y,z){var a=Math.abs(z);if(x<3.75||x>5.2||y<2.65||y>4.5||a<0.75||a>2.55)return 0.3;var d=Q.yolD(BN,x,y,a);return d+0.01*Math.sin((y+a*0.8)*22)}
/* dil */
function dil(x,y,z){var d=E(x,y,z,[-1.35,-0.2,0],[2.2,0.33,0.46]);d=sm(d,E(x,y,z,[-2.8,-0.18,0],[0.55,0.15,0.4]),0.25);d=sm(d,E(x,y,z,[0.85,-0.02,0],[1.0,0.42,0.46]),0.3);d=sm(d,E(x,y,z,[1.75,-0.42,0],[0.75,0.5,0.44]),0.3);
 d=sx(d,-E(x,y,z,[-0.2,0.22,0],[0.3,0.1,0.4]),0.12);d+=0.02*Math.exp(-z*z/0.003)*ss(0.0,-1,x);return d<0.3?d+0.03*(F(x*2,y*2,z*2,2)-0.5):d}
function damak(x,y,z){var c=agizB(x,y,z),a=Math.abs(z),r=0.075*Math.max(0,Math.sin(x*13))*ss(0.55,0.35,a)*ss(1.25,0.8,x)*ss(-3.2,-2.9,x)-0.03*Math.exp(-z*z/0.004);
 return sx(sx(sx(Math.max(c-0.1,-(c+0.06+r)),0.25-y,0.05),x-1.35,0.08),-3.1-x,0.08)}
function yumusak(x,y,z){var a=x-1.3,b=y-0.6,u=a*0.953-b*0.303,v=a*0.303+b*0.953;return E(u,v,z,[0.68,0,0],[0.78,0.1,0.5])}
function yastikD(x,y,z){return E(x,y,z,[-3.6,0.47,0],[0.48,0.17,0.74])+0.015*(F(x*6,y*6,z*6,2)-0.5)}
/* alt kesici dişler: kürek biçimli sekiz diş; hafif yay üzerinde, öne yatık, uçları diş yastığına değer */
function kesici(x,y,z){var a=Math.abs(z),d=1e9,i;for(i=0;i<4;i++){var zc=(i+0.5)*0.19,xc=-3.62+zc*zc*0.32,p=x-(xc+0.12),q=y+0.42,u=-p*0.42+q*0.908,v=p*0.908+q*0.42,w=a-zc;
  d=Math.min(d,sx(E(u,v,w,[0.36,0.01,0],[0.48,0.07,0.06+0.035*kl(u/0.6)]),u-0.8,0.03))}return d}
/* azı dişleri: altışar dişlik sıralar; her dişin iki sivri tümseği vardır, alt ve üst sıra birbirine geçer */
function sira(x,y,z,yoc,zc,yon){var a=Math.abs(z),i=Math.max(0,Math.min(5,Math.round((x+0.55)/0.46))),cx=-0.55+i*0.46,hw=0.2+0.005*i,t=(x-cx)/hw,
  d=Q.kutu(x,y,a,[cx,yoc-yon*0.2,zc],[hw,0.26,0.15+0.012*i],0.08),c=yon>0?Math.abs(Math.sin(Math.PI*t)):Math.abs(Math.cos(Math.PI*t));
 d=sx(d,yon*(y-yoc)-0.11*c+0.02,0.03);d+=0.012*Math.cos(t*2*Math.PI)*ss(0.02,0.12,Math.abs(a-zc));
 var kx=cx+(x>cx?0.1:-0.1),k=Q.koni(x,y,a,[kx,yoc-yon*0.38,zc],[kx+(x>cx?0.03:-0.03),yoc-yon*0.92,zc],0.085,0.035);return sm(d,k,0.05)}
function azi(x,y,z){return Math.min(sira(x,y,z,-0.02,0.62,1),sira(x,y,z,0.07,0.72,-1))}
function yutak(x,y,z){var c=yutakB(x,y,z);return Math.max(c-0.05,-(c+0.05*Q.kat),-agizB(x,y,z)-0.02,-(yemekD(x,y,z)-0.03),-(girtD(x,y,z)-0.03),-E(x,y,z,[1.7,-0.35,0],[0.95,0.75,0.6]),-burunB(x,y,z),-(yumusak(x,y,z)-0.04))}
function yemek(x,y,z){var d=yemekD(x,y,z);return sx(sx(Math.max(d,-(d+0.09*Q.kat)),x-6.55,0.03),3.35-x,0.03)+(d>-0.03?0.012*Math.sin(Math.atan2(z,y-0.45)*8):0)}
function girtlak(x,y,z){var d=girtD(x,y,z);if(d>-0.05)d+=0.03*Math.sin(x*19)*ss(3.7,3.9,x);var ic=Math.min(Q.kapsul(x,y,z,[2.95,-0.2,0],[3.5,-0.62,0],0.22),Q.kapsul(x,y,z,[3.5,-0.62,0],[7.3,-0.81,0],0.26));
 d=sx(Math.max(d,-ic),x-6.55,0.03);var a=x-2.95,b=y+0.42,u=a*0.5+b*0.866,v=-a*0.866+b*0.5;
 return Math.min(d,E(u,v,z,[0.38,0.04,0],[0.5,0.07,0.3]))}
function bez(x,y,z){return bezB(x,y,z,-0.03)+0.1*(F(x*3.2,y*3.2,z*3.2+4,2)-0.5)+0.03*(F(x*9,y*9,z*9,2)-0.5)}
/* kesit yüzünde görünen kemikler: burun sırtı–alın kemiği (dış çizgiyi izler), damak kemiği, kafa tabanı, alt çene ucu */
function cene(x,y,z){var h=bas0(x,y,z),d=Math.max(h+0.14,-(h+0.36),0.189*(x+4.2)+1.2-y,-3.5-x,x-5.0,Math.abs(z)-0.7);
 var b=E(x,y,z,[3.55,2.4,0],[1.15,0.62,0.7]);
 return Math.min(d,E(x,y,z,[1.7,2.4,0],[0.9,0.5,0.7]),Q.kutu(x,y,Math.abs(z),[0.6,-0.66,0.62],[1.5,0.2,0.2],0.08),Q.kutu(x,y,Math.abs(z),[0.6,0.7,0.72],[1.5,0.2,0.2],0.08),E(x,y,z,[-1.3,0.98,0],[2.75,0.15,0.75]),E(x,y,z,[-3.3,-0.62,0],[0.5,0.13,0.4]),Math.max(b-0.2,-b))}
function beyin(x,y,z){var d=sm(E(x,y,z,[3.4,2.45,0],[0.85,0.5,0.6]),E(x,y,z,[4.3,2.2,0],[0.36,0.3,0.42]),0.1)+0.03;return d+0.02*(F(x*4,y*4,z*4,2)-0.5)}
function boynuzcuk(x,y,z){var d=Math.min(E(x,y,z,[-0.9,1.64,-0.22],[2.1,0.16,0.2]),E(x,y,z,[-1.3,1.33,-0.22],[1.9,0.12,0.2]));return d+0.02*Math.sin(x*6+y*8)}
function yuzZ(x,y){var lo=0.3,hi=4,i,m;for(i=0;i<26;i++){m=(lo+hi)/2;if(bas0(x,y,m)<0)lo=m;else hi=m}return lo+0.03}
GE[2]=yuzZ(1.6,2.86)-0.03;
var SIYAH="#1d1c1d",BEYAZ="#ece6da",MUK="#d48d8a",ET="#cf9a90",BK0=[[-4.55,-2.6,-4.0],[6.4,4.0,4.0]];
/* beyaz ve siyah kıl aynı deri-kıl dokusudur; dokunun kendi lekeleri kapalıdır (leke:0), alacalar ayrı parçadır */
function deri(o){o.renk=BEYAZ;o.doku="deri";o.leke=0;o.olcek=5;o.derin=.45;o.puruz=.6;o.islak=.03;o.gecis=.2;o.kadife=.6;o.benek=.12;o.yonF=kilYon;o.renk2=MUK;o.doku2="parlak";o.olcek2=3;o.derin2=.15;o.puruz2=.3;o.islak2=.6;o.kesRenk=ET;
 o.icMi=function(x,y,z){return bas0(x,y,z)<-0.16||mukoza(x,y,z)};o.kes=1;o.kutu=BK0;o.h=0.065;return o}
window.sg3Model("agiz",{gercekci:true,ad:"Ağız ve yutak",hedef:[1.0,0.9,0],uzak:22,yaw:-0.5,pitch:0.14,kesZ:0,h:0.05,ao:0.1,
 bakis:[{ad:"Sol yan",yaw:-0.5,pitch:0.14},{ad:"Önden",yaw:-1.2,pitch:0.1,uzak:17,hedef:[-1.5,0.9,0]},{ad:"İçi",yaw:0.06,pitch:0.1,kes:true,uzak:21.5}],
 not:"Başın sol yanından bakış: burun ucu solda, ense ve boyun sağdadır. İçi bakışı başı tam ortadan açar: dil, damak, diş yastığı, dişler, burun boşluğu, yutak, gırtlak, boruların başlangıcı ve tükürük bezleri görünür.",
 parca:[
 deri({ad:"Üst çene ve baş",ac:"Başın üst bölümü: burun sırtı, geniş ve düz alın, yanlara bakan gözler, kulaklar ve ense. Altında ağzın tavanı (sert damak), önünde diş yastığı, yanlarında üst azı dişleri bulunur; içinden burun boşluğu geçer.",et:[0.4,2.0,1.45],
  sdf:basC,icMi:mukoza,ogret:"#c9a27a"}),
 deri({ad:"Alt çene",ac:"Dili ve alt dişleri taşıyan çene. Çiğnerken yana doğru kaydırılır; yem azı dişlerinin arasında böyle ezilir. Arka köşesindeki geniş, yassı çiğneme kası çeneyi kapatır.",et:[2.5,-0.5,yuzZ(2.5,-0.5)+0.01],
  sdf:altC,ogret:"#b88a5e"}),
 {ad:"Merme ve dudaklar",ac:"Burnun ucundaki nemli, tüysüz bölge (merme) ile kalın dudaklar. Sığırın dudakları at ya da koyundaki kadar oynak değildir; yemi asıl dil toplar. Sağlıklı hayvanda merme nemli ve serindir; üzeri ter damlacıklarıyla kaplıdır.",kes:1,et:[-4.3,0.72,0.75],
  kutu:[[-4.6,-0.95,-1.55],[-3.2,2.0,1.55]],h:0.04,sdf:merme,icMi:function(x,y,z){return bas0(x,y,z)<-0.035||burunD(x,y,Math.abs(z))<0.0},renk:"#4c3c3f",ogret:"#ff6f91",doku:"tuy",olcek:14,derin:.3,puruz:.25,islak:.95,benek:.6,renk2:"#8a5558",doku2:"parlak",olcek2:3,derin2:.1,puruz2:.3,kesRenk:"#c9958f"},
 deri({ad:"Yanak",ac:"Azı dişlerini dışarıdan örten kaslı yanak. İç yüzü geriye bakan sivri çıkıntılarla kaplıdır; bunlar yemin ağızdan dökülmesini önler. Kesit açılınca arkasındaki dişler ve dil görünür.",et:[-0.3,0.1,yuzZ(-0.3,0.1)],
  sdf:yanak,ogret:"#e07a5f"}),
 {ad:"Diş yastığı",ac:"Üst çenenin önünde kesici diş yoktur; onların yerinde sert, nasırlaşmış bir et yastığı bulunur. Alt kesici dişler otu bu yastığa bastırarak koparır.",ic:1,kes:1,et:[-3.6,0.36,-0.3],
  kutu:[[-4.1,0.25,-0.8],[-3.1,0.68,0.8]],h:0.03,sdf:yastikD,renk:"#e2b9ad",ogret:"#f6d55c",doku:"tanecik",olcek:10,derin:.3,puruz:.4,kesRenk:"#e6c3b8"},
 {ad:"Alt kesici dişler",ac:"Alt çenenin ucunda yay biçiminde dizilmiş, kürek biçimli sekiz diş. Öne doğru yatıktır ve hafifçe oynar; otu kesmez, diş yastığına sıkıştırıp koparır. Hayvanın yaşı bu dişlerin değişmesine ve aşınmasına bakılarak tahmin edilir.",ic:1,kes:1,et:[-3.75,0.0,-0.3],
  kutu:[[-4.05,-0.6,-0.85],[-3.2,0.32,0.85]],h:0.02,sdf:kesici,renk:"#f1ead6",ogret:"#ffffff",doku:"kemik",olcek:6,derin:.15,puruz:.25,kesRenk:"#f1ead6"},
 {ad:"Azı dişleri",ac:"Yanakların içinde, altta ve üstte altışar dişlik sıralar: önde üç küçük, arkada üç büyük azı. Çiğneme yüzleri sivri, hilal biçimli sırtlarla törpü gibidir; alt ve üst sıra birbirine geçer. Çene yana doğru kaydırılarak yem bu dişlerin arasında ezilir; geviş de burada çiğnenir. Kesitte size yakın yandaki sıra yerinde bırakılmıştır: taçlar ve çene kemiğine gömülü kökler görünür.",ic:1,et:[0.6,0.35,0.9],
  kutu:[[-0.85,-1.05,-1.0],[2.05,1.12,1.0]],h:0.034,sdf:azi,renk:"#ece3c8",ogret:"#ffffff",doku:"kemik",olcek:8,derin:.3,puruz:.35,kesRenk:"#ece3c8"},
 {ad:"Sert damak",ac:"Ağzın tavanı. Üzerindeki enine kabartılar geriye doğru bakar; dil yemi arkaya iterken lokmanın geri kaçmasını önler. Ortasından boyuna ince bir çizgi geçer.",ic:1,kes:1,et:[-2.0,0.5,-0.2],
  kutu:[[-3.25,0.2,-0.7],[1.5,0.8,0.7]],h:0.03,sdf:damak,renk:"#e0aaa0",ogret:"#9fd3e6",doku:"tanecik",olcek:12,derin:.2,puruz:.3,kesRenk:"#e7b9af"},
 {ad:"Dil",ac:"Uzun, güçlü ve pürüzlü bir kas. Otu sarıp ağza çeker, lokmayı dişlerin arasına yerleştirir ve yutağa doğru iter. Üstü geriye bakan sert, sivri çıkıntılarla kaplıdır; arka kısmındaki kabarıklık (dil yastığı) lokmayı damağa bastırır.",ic:1,et:[-1.6,0.05,0.3],
  kutu:[[-3.4,-1.0,-0.55],[2.55,0.5,0.55]],h:0.035,sdf:dil,renk:"#c07f7c",ogret:"#c44536",doku:"tuy",olcek:15,derin:.7,puruz:.35,islak:.85},
 {ad:"Yutak",ac:"Ağzın arkasında, yemek ve hava yollarının kesiştiği huni biçimli bölge. Üst bölümü burun boşluğundan gelen havayı gırtlağa, alt bölümü lokmayı yemek borusuna yönlendirir.",ic:1,kes:1,et:[2.75,0.75,-0.3],
  kutu:[[1.2,-0.45,-0.7],[3.75,1.45,0.7]],h:0.035,sdf:yutak,renk:"#b9545a",ogret:"#9b5de5",doku:"tanecik",olcek:8,derin:.3,puruz:.3,kesRenk:"#c2626a"},
 {ad:"Yemek borusu girişi",ac:"Yutağın arkasından başlayıp işkembeye uzanan kaslı borunun başlangıcı. Lokma aşağı, geviş lokması ve gaz yukarı bu borudan geçer.",kes:1,et:[6.3,0.82,0.1],
  kutu:[[3.3,-0.1,-0.4],[6.6,1.0,0.4]],h:0.03,sdf:yemek,renk:"#c98d85",ogret:"#d8c27a",doku:"tanecik",olcek:8,derin:.25,puruz:.38,kesRenk:"#c98d85"},
 {ad:"Gırtlak kapağı ve soluk borusu",ac:"Soluk borusu yemek borusunun altında uzanır; kıkırdak halkaları onu hep açık tutar. Yutma anında gırtlak kapağı soluk borusunun ağzını örter; böylece yem ve su akciğere kaçmaz.",kes:1,et:[6.3,-0.4,0.2],
  kutu:[[2.5,-1.25,-0.55],[6.6,0.5,0.55]],h:0.03,sdf:girtlak,renk:"#dccfc0",ogret:"#3d85c6",doku:"parlak",olcek:3,derin:.1,puruz:.3,kesRenk:"#e6dccf"},
 {ad:"Tükürük bezleri",ac:"Kulağın altında ve çene köşesinde (ayrıca dilin altında) bulunan salgı bezleri; gerçekte başın iki yanında durur, burada yerleri kesit yüzünün üstünde gösterilmiştir. Sığır günde 100 litreden fazla tükürük üretir; tükürük lokmayı kayganlaştırır ve işkembedeki asidi dengeler.",ic:1,et:[5.2,1.75,0.1],
  kutu:[[3.2,-1.8,-0.4],[5.7,2.45,0.2]],h:0.035,sdf:bez,renk:"#d7a08c",ogret:"#f2a541",doku:"akciger",olcek:9,derin:.5,puruz:.4},
 {ad:"Çene ve yüz kemikleri (kesitte)",ac:"Kesit yüzünde görünen kemikler: burun sırtından alna uzanan kemik, damağın üstündeki kemik tavan, kafa tabanı ve alt çenenin iki yarısının önde birleştiği yer. Alt kesici dişlerin kökleri bu birleşme yerine gömülüdür.",ic:1,kes:1,et:[-1.3,2.1,0.0],
  kutu:[[-4.1,-0.85,-0.85],[5.2,3.6,0.85]],h:0.06,sdf:cene,renk:"#eadfc5",ogret:"#e8e0c8",doku:"kemik",olcek:8,derin:.4,kesRenk:"#efe6cf"},
 {ad:"Burun boşluğu ve boynuzcuklar",ac:"Damağın üstündeki hava yolu. İçindeki kıvrımlı, bol damarlı ince kemik yaprakları (boynuzcuklar) solunan havayı ısıtır, nemlendirir ve tozunu tutar. Hava buradan yutağın üst bölümüne, oradan gırtlağa geçer.",ic:1,et:[-0.9,1.64,-0.02],
  kutu:[[-3.1,1.15,-0.45],[1.3,1.9,0.0]],h:0.035,sdf:boynuzcuk,renk:"#c9666a",ogret:"#6c8ebf",doku:"kivrim",olcek:9,derin:.5,puruz:.3},
 {ad:"Yumuşak damak",ac:"Sert damağın arkasındaki etli perde. Ağız boşluğunu burun yolundan ayırır; yutma sırasında yukarı kalkarak lokmanın buruna kaçmasını önler.",ic:1,kes:1,et:[1.95,0.42,0.0],
  kutu:[[1.2,0.05,-0.55],[2.85,0.8,0.55]],h:0.035,sdf:yumusak,renk:"#cf8f8c",ogret:"#ff9f1c",doku:"parlak",olcek:3,derin:.1,kesRenk:"#d99a96"},
 {ad:"Beyin",ac:"Alın kemiğinin arkasında, kalın kafatası kemiğinin içinde korunur. Sığırın beyni başına göre küçüktür; alnın büyük bölümü içi hava dolu kemik boşluklarından oluşur.",ic:1,et:[3.4,2.5,0.58],
  kutu:[[2.4,1.75,-0.75],[4.8,3.1,0.75]],h:0.035,sdf:beyin,renk:"#d9b3a8",ogret:"#f4a7b9",doku:"beyin",olcek:5,derin:.5,puruz:.35},
 (function(o){o.renk=SIYAH;o.doku="deri";o.olcek=5;o.derin=.45;o.islak=.03;o.gecis=.1;o.kadife=.5;o.benek=0;o.icMi=function(x,y,z){var h=bas0(x,y,z);return h<-0.13||(h<-0.03&&Math.abs(z)<0.37)||mukoza(x,y,z)};return o})(deri({ad:"Kıl örtüsü (siyah alacalar)",ac:"Baş kısa, sık kıllarla örtülüdür; kıllar alından burna ve yanlardan aşağı doğru yatar. Siyah alaca ırkta göz çevresi, kulaklar ve boyun çoğunlukla siyah; alın akıtması, yüz ve burun çevresi beyazdır. Parlak, yatık kıl sağlıklı hayvanın işaretidir; mat ve kabarık kıl bir sorunun habercisi olabilir.",et:[3.3,2.0,yuzZ(3.3,2.0)],
  sdf:kara,ogret:"#5b5560"})),
 {ad:"Göz",kes:1,kz:-9,ac:"Başın yanında, hafif dışa bakan iri göz; üstten ve alttan göz kapaklarıyla örtülür, kapak kenarı açık renklidir. Sığır çevresini çok geniş bir açıyla görür; bu yüzden arkadan sessizce yaklaşılırsa ürker. Sağlıklı göz parlak ve temizdir.",et:[1.6,2.86,GE[2]+0.08],
  kutu:[[0.95,1.9,-2.45],[2.25,2.98,2.45]],h:0.03,sdf:goz,icMi:function(x,y,z){return gozK(x,y,Math.abs(z))>0.04},renk:"#17100d",ogret:"#333333",doku:"duz",puruz:.08,islak:1,renk2:"#a8948c",doku2:"duz",puruz2:.5,islak2:.2},
 {ad:"Boynuz",ac:"Ense tümseğinin iki yanından çıkan boynuzlar. İçi canlı kemik çıkıntısıdır, dışını tırnakla aynı maddeden boynuz kılıf sarar. Buzağıda boynuz köreltilirse çıkmaz.",et:[4.5,3.9,2.3],
  kutu:[[3.75,2.65,-2.55],[5.2,4.5,2.55]],h:0.035,sdf:boynuz,renk:"#cfc3a8",ogret:"#7d8a99",doku:"boynuz",olcek:6,derin:.12,puruz:.3}
 ]});
})();

/* --- ayak (gerçekçi) --- */
/* Ayak ve tırnak — gerçekçi model. Eksenler: +x tırnak ucu (ön), -x ökçe (arka), +y yukarı, z iki tırnak (dış yanlar ±z). Ölçü: 1 birim ≈ 3 cm. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,F=Q.fbm;
function kl(t){return t<0?0:t>1?1:t}
function ss(a,b,x){var t=kl((x-a)/(b-a));return t*t*(3-2*t)}
var ZC=0.95,KZ=0.95;
/* eklem merkezleri (yandan): J3 tırnak eklemi, J2 orta eklem, J1 topuk eklemi; parmak ekseni yere 55° */
var DX=-0.574,DY=0.819,J3=[-0.5,1.5],J2=[J3[0]+1.2*DX,J3[1]+1.2*DY],J1=[J2[0]+2.0*DX,J2[1]+2.0*DY];
/* parmaklar yukarı doğru birbirine yaklaşır */
function zc(y){return 1.0-0.38*kl((y-1.2)/3)}
/* taç çizgisi düzlemi: önde yüksek, ökçede alçak */
function tac(x,y){return -0.31*(x-0.45)+0.951*(y-1.85)}
/* tırnak gövdesi (taç ve taban düzlemleri olmadan): dış yan bombeli, iç yan daha düz, ön duvar 50° yatık */
function govde(x,y,w){var rw=(w>0?0.86:0.72)*(1-0.24*ss(0.2,2.0,x)),d=E(x,y,w,[-0.2,0.1,0],[2.35,3.2,rw]);
 if(w<0)d+=0.05*ss(0.1,0.5,-w)*ss(1.4,0.2,y)*ss(-1.6,0.4,x)*0; return sx(d,0.766*(x-1.95)+0.643*y,0.3)}
function canak(x,w){return 0.11*Math.max(0,1-Math.pow((x+0.25)/1.25,2))*Math.max(0,1-Math.pow((w+0.3)/0.5,2))}
function kapsul(x,y,w){var g=govde(x,y,w),pt=tac(x,y),d=sx(sx(g,pt,0.1),canak(x,w)-y,0.05);
 if(d<0.2&&d>-0.2){d+=0.0045*Math.sin(pt*21+9*F(pt*1.6,x*0.5,w*0.5,2)+2.5*F(x*1.2,y*1.2,w*1.2,2))*(0.25+1.1*F(pt*2.3+7,x*0.7,w*0.7,2))*ss(0.05,0.3,y)*ss(0.0,-0.25,pt)+0.02*(F(x*3,y*3,w*3+5,2)-0.5)}return d}
function okce(x,y,w){var d=E(x,y,w,[-1.95,0.62,-0.03],[0.74,0.76,0.8]);d=sx(d,-y,0.14);return d<0.3?d+0.05*(F(x*2.2,y*2.2,w*2.2,2)-0.5):d}
/* taban boşluğu: duvardan oyulur; içine taban ve beyaz çizgi oturur */
function oyuk(x,y,w,g){return Math.min(Math.max(g+0.29,y-0.3),Math.max(g+0.18,y-0.15))}
function duvar(x,y,z){var w=Math.abs(z)-ZC,g=govde(x,y,w);return Math.max(kapsul(x,y,w),-oyuk(x,y,w,g),-(korium(x,y,z)-0.022))}
function taban(x,y,z){var w=Math.abs(z)-ZC,g=govde(x,y,w);return sx(Math.max(g+0.29,y-0.3,canak(x,w)-y),-(x+1.45),0.1)+0.012*(F(x*4,3,z*4,2)-0.5)}
function beyaz(x,y,z){var w=Math.abs(z)-ZC,g=govde(x,y,w);return Math.max(g+0.18,-(g+0.29),y-0.15,canak(x,w)-y,-(x+1.5))}
function tacB(x,y,z){var w=Math.abs(z)-ZC,g=govde(x,y,w)-0.05,pt=tac(x,y)-0.1;return (Math.sqrt(g*g/0.0196+pt*pt/0.0625)-1)*0.14+0.025*(F(x*4,y*4,z*4,2)-0.5)}
/* kıllı deri: iki tırnağın üstünde kubbe + bilek sütunu */
function ara(t,a){var n=a.length-1,q=kl(t)*n,i=Math.min(n-1,Math.floor(q));return a[i]+(a[i+1]-a[i])*(q-i)}
var SK=Q.yol([[-1.15,1.7,0],[-1.78,3.0,0],[-2.55,4.15,0],[-2.42,5.0,0],[-2.38,6.0,0]],function(t){return ara(t,[1.0,1.03,1.2,0.95,0.92])},false,6);
function deri0(x,y,z){var w=Math.abs(z)-ZC,d=Q.yolD(SK,x,y,z/1.7,0.2);d=sm(d,govde(x,y,w)-0.16,0.3);return d<0.5?d+0.03*(F(x*1.6,y*1.6,z*1.6,3)-0.5):d}
function deri(x,y,z){var d0=deri0(x,y,z),d=sx(sx(d0,0.26-tac(x,y),0.04),y-5.6,0.05);return Math.max(d,-Math.max(d0+0.1*Q.kat,y-5.52))}
function deriIc(x,y,z){return deri0(x,y,z)<-0.05}
function araDeri(x,y,z){var d=E(x,y,z,[-0.75,1.05,0],[1.5,0.75,0.3]);return sx(d,0.35-y,0.1)+0.03*(F(x*3,y*3,z*3,2)-0.5)}
function mahmuz(x,y,z){var s=Math.abs(z),d=Q.koni(x,y,s,[-3.62,4.05,0.8],[-4.05,3.3,0.95],0.34,0.17);d=sx(d,-(0.5*(x+4.05)+0.86*(3.3-y))-0.05,0.08);
 return d+0.012*Math.sin((x*0.6-y)*30)+0.02*(F(x*4,y*4,z*4,2)-0.5)}
/* canlı doku: boynuzun hemen altı (duvarda yaprakçıklı, tabanda ve ökçede düz) */
function korium(x,y,z,inc){var w=Math.abs(z)-ZC,d=sm(govde(x,y,w)+0.19-(inc||0),okce(x,y,w)+0.15-(inc||0)*0.6,0.2);d=sx(d,0.3+canak(x,w)*0.6-0.08*ss(-1.2,-1.7,x)-y,0.05);return sx(d,tac(x,y)-0.07,0.05)}
/* kemik yüzeyi: gözenekli uçlar ve damar delikleri */
function goz(d,x,y,z,g){if(d>0.25)return d;var n=F(x*8,y*8,z*8,2);return d+g*(F(x*2.5,y*2.5,z*2.5,2)-0.5)+0.03*ss(0.64,0.74,n)}
/* tırnak kemiği (P3): kama biçimli; üstte çıkıntı, arkada eklem çukuru, altta düz taban yüzü */
function p3(x,y,z){var w=Math.abs(z)-ZC,d=E(x,y,w,[0.25,0.85,0],[1.32,1.25,0.5-0.1*ss(0.7,1.6,y)]);
 d=sx(d,0.48-y+0.07*Math.max(0,1-w*w/0.2)*ss(-0.9,0.2,x)*ss(1.0,0.2,x),0.06);d=sx(d,0.766*(x-1.95)+0.643*y+0.36,0.08);d=sx(d,-0.59*(x-0.05)+0.807*(y-1.7),0.1);
 d=sx(d,-(K(x,y,w*0.75,[J3[0],J3[1],0],0.64)),0.05);return goz(d,x,y,z,0.03)}
function yerel(x,y,J){var a=x-J[0],b=y-J[1];return [a*DX+b*DY,a*DY-b*DX]}
/* orta parmak kemiği (P2): kısa, kum saati biçimli */
function p2(x,y,z){var w=Math.abs(z)-zc(y),q=yerel(x,y,J3),u=q[0],v=q[1];
 var d=sm(E(u,v,w,[0,0,0.19],[0.58,0.58,0.29]),E(u,v,w,[0,0,-0.19],[0.58,0.58,0.29]),0.08);
 d=sm(d,sm(Q.koni(u,v,w,[0.25,-0.02,0.07],[0.6,-0.02,0.07],0.4,0.4),Q.koni(u,v,w,[0.25,-0.02,-0.07],[0.6,-0.02,-0.07],0.4,0.4),0.2),0.15);d=sm(d,E(u,v,w,[0.66,-0.02,0],[0.26,0.54,0.58]),0.12);
 d=sx(d,-sm(E(u,v,w,[1.2,0,0.21],[0.54,0.54,0.36]),E(u,v,w,[1.2,0,-0.21],[0.54,0.54,0.36]),0.05),0.04);return goz(d,x,y,z,0.02)}
/* üst parmak kemiği (P1): uzun gövde, altta makara, üstte çukur eklem yüzü */
function p1(x,y,z){var w=Math.abs(z)-zc(y),q=yerel(x,y,J2),u=q[0],v=q[1];
 var d=sm(E(u,v,w,[0,0,0.21],[0.5,0.5,0.32]),E(u,v,w,[0,0,-0.21],[0.5,0.5,0.32]),0.08);
 d=sm(d,sm(Q.koni(u,v,w,[0.3,0,0.07],[1.0,0,0.07],0.38,0.35),Q.koni(u,v,w,[0.3,0,-0.07],[1.0,0,-0.07],0.38,0.35),0.2),0.2);d=sm(d,E(u,v,w,[1.24,-0.03,0],[0.32,0.58,0.64]),0.25);
 d=sx(d,-Math.min(E(u,v,w,[2.0,0,0],[0.67,0.67,1.3]),E(u,v,w,[2.0,0,0],[0.74,0.74,0.13])),0.04);
 d=sx(d,-Q.kapsul(u,v,w,[0.35,-0.5,0],[1.0,-0.48,0],0.09),0.08);return goz(d,x,y,z,0.02)}
/* incik kemiğinin alt ucu: tek kemik, altta iki makara (her parmağa bir tane), önde boyuna oluk; arkada susam kemikleri */
function incik(x,y,z){var s=Math.abs(z),d=E(x,y,s,[J1[0],J1[1],0.62],[0.62,0.62,0.5]);d=sm(d,E(x,y,s,[J1[0],J1[1],0.62],[0.69,0.69,0.09]),0.07);
 var g=Q.koni(x,y,s,[J1[0]+0.06,J1[1]+0.62,0.4],[-2.22,5.9,0.3],0.55,0.46);g=sm(g,Q.koni(x,y,z,[J1[0]+0.06,J1[1]+0.62,0],[-2.22,5.9,0],0.55,0.46),0.15);d=sm(d,g,0.35);
 d=sx(d,-Q.kapsul(x,y,z,[J1[0]+0.62,J1[1]+0.75,0],[-2.22+0.5,5.9,0],0.07),0.07);d=sx(d,y-5.42,0.03);
 d=goz(d,x,y,z,0.02);var k=E(x,y,s,[J1[0]-0.8,J1[1]+0.08,0.4],[0.17,0.32,0.19]);k=Math.min(k,E(x,y,s,[J1[0]-0.8,J1[1]+0.08,0.86],[0.17,0.32,0.19]));return Math.min(d,k+0.02*(F(x*5,y*5,z*5,2)-0.5))}
function mekik(x,y,z){var w=Math.abs(z)-ZC,a=x+1.03,b=y-1.03,u=a*0.75+b*0.66,v=-a*0.66+b*0.75;return E(u,v,w,[0,0,0],[0.15,0.24,0.5])+0.02*(F(x*6,y*6,z*6,2)-0.5)}
var KR=Q.yol([[-2.98,5.75,0],[-3.05,5.0,0],[-3.47,4.2,0],[-3.1,3.55,0],[-2.5,2.95,0],[-1.95,2.15,0],[-1.55,1.5,0],[-1.3,1.0,0],[-0.98,0.7,0],[-0.62,0.6,0]],function(t){return t>0.9?0.13-0.5*(t-0.9):0.13},false,6);
function kiris(x,y,z){var w=Math.abs(z)-zc(y);return sx(Math.min(Q.yolD(KR,x,y,w-0.07),Q.yolD(KR,x,y,w+0.07)),y-5.42,0.03)}
function yastik(x,y,z){var w=Math.abs(z)-ZC,d=E(x,y,w,[-1.62,0.66,0],[0.66,0.34,0.6]);return d+0.07*(F(x*3,y*3,z*3,2)-0.5)}
var BK="#e9dfc6",BKK="#d9b9a0";
window.sg3Model("ayak",{gercekci:true,ad:"Ayak ve tırnak",hedef:[-0.9,2.6,0],uzak:14.5,yaw:0.62,pitch:0.16,kesZ:KZ,h:0.04,ao:0.1,
 bakis:[{ad:"Yandan",yaw:0.62,pitch:0.16},{ad:"Taban",yaw:0.5,pitch:-1.15,uzak:10,hedef:[-0.3,0.4,0]},{ad:"İçi",yaw:0.12,pitch:0.08,kes:true,uzak:13.5}],
 not:"Ayağa yandan-önden bakış: tırnak uçları sağda, ökçe solda; üstte topuk eklemi ve mahmuz tırnakları. Taban bakışı tırnağın yere basan yüzünü, İçi bakışı size yakın tırnağın ortadan açılmış hâlini gösterir: boynuz, canlı doku, kemikler, yastık ve kiriş. 1 birim yaklaşık 3 cm'dir.",
 parca:[
 {ad:"Tırnak duvarı",ac:"Tırnağın dıştan görünen sert boynuz kabuğu. Yükün büyük kısmını taşır ve içerideki canlı dokuyu darbeden, ıslaklıktan korur. Taç bandında üretilir, ayda yarım santim kadar aşağı doğru uzar; üzerindeki yatay halkalar büyüme çizgileridir. Ön yüzü yere yaklaşık 50 derece yatıktır; dış yanı bombeli, iki tırnağın birbirine bakan iç yanı daha düzdür.",kes:1,et:[1.0,0.75,1.45],
  kutu:[[-2.6,-0.03,-1.85],[2.02,2.0,1.85]],h:0.035,sdf:duvar,renk:"#857b6e",ogret:"#7d8a99",doku:"kas",yon:[0.64,-0.77,0],olcek:9,derin:.3,puruz:.27,islak:.4,gecis:.1,benek:.35,kesRenk:"#b9ad98"},
 {ad:"Taç bandı",ac:"Kıllı derinin bittiği, tırnağın başladığı yumuşak, hafif kabarık kuşak. Tırnak duvarı buradan üretilir; burası yaralanır ya da iltihaplanırsa aşağıya bozuk, çatlak boynuz iner.",kes:1,et:[0.62,1.95,0.9],
  kutu:[[-2.7,0.75,-1.95],[1.0,2.1,1.95]],h:0.03,sdf:tacB,renk:"#b9a394",ogret:"#f2a541",doku:"tanecik",olcek:12,derin:.3,puruz:.45},
 {ad:"Bilek (kıllı deri)",ac:"Tırnakların üstündeki kıllı deriyle kaplı bölüm. İçinde parmak kemikleri, eklemler ve kirişler vardır; en geniş yeri topuk eklemidir, arkasında iki mahmuz tırnağı durur. Burada şişlik, sıcaklık ya da kızarıklık görülmesi iltihabın işaretidir.",kes:1,et:[-1.6,3.6,1.3],
  kutu:[[-3.85,0.8,-1.95],[1.0,5.65,1.95]],h:0.045,sdf:deri,icMi:deriIc,renk:"#d6cdbf",ogret:"#c9b79c",doku:"kas",yon:[0.2,-1,0],olcek:7,derin:.5,puruz:.7,islak:.03,gecis:.2,kadife:.6,benek:.25,renk2:"#d6a59a",doku2:"seroza",olcek2:2.5,derin2:.2,puruz2:.4,kesRenk:"#e2b9ab"},
 {ad:"Ökçe ve yastık",ac:"Tırnağın arka yumuşak topuğu (ökçe yumrusu). Boynuzu ince ve esnektir; altında yağlı bir yastık bulunur. Her adımda yere basma darbesini emer, amortisör gibi çalışır. Islak ve pis zeminde ökçe boynuzu çürür, çukur çukur oyulur.",kes:1,et:[-2.55,0.75,1.2],
  kutu:[[-2.75,-0.03,-1.8],[-1.15,1.45,1.8]],h:0.035,sdf:function(x,y,z){var w=Math.abs(z)-ZC;return Math.max(okce(x,y,w),-korium(x,y,z))},renk:"#6f6862",ogret:"#9b5de5",doku:"tanecik",olcek:5,derin:.3,puruz:.5,kesRenk:"#a59a8c"},
 {ad:"Tırnak arası deri",ac:"İki tırnağın arasındaki kılsız, ince deri. Çamur ve gübrede sürekli ıslak kalırsa yumuşar, çatlar ve mikrop buradan girer; ayak kokar, hayvan topallar.",et:[0.6,1.2,0.0],
  kutu:[[-2.3,0.3,-0.32],[0.8,1.85,0.32]],h:0.04,sdf:araDeri,renk:"#c9958c",ogret:"#ff6f91",doku:"tanecik",olcek:8,derin:.3,puruz:.45},
 {ad:"Mahmuz tırnakları",ac:"Topuk ekleminin arkasındaki iki küçük ek tırnak. Normalde yere değmez ve yük taşımaz; yumuşak, batak zeminde ayağa ek destek verir. İçlerinde küçük kemik parçaları vardır.",et:[-3.95,3.55,1.12],
  kutu:[[-4.45,3.0,-1.45],[-3.3,4.45,1.45]],h:0.03,sdf:mahmuz,renk:"#7a7166",ogret:"#7d8a99",doku:"boynuz",olcek:7,derin:.35,puruz:.35},
 {ad:"Taban",ac:"Tırnağın yere bakan alt yüzü. Duvardan daha ince ve yumuşak boynuzdur; altındaki canlı dokuyu ezilmekten korur. İç yana doğru hafif çukurdur; sağlıklı tırnakta yük duvarın kenarı ile tabanın dış kısmına biner. Taban incelirse ya da ezilirse altında kanama ve yara oluşur.",kes:1,et:[0.4,0.0,1.05],
  kutu:[[-1.6,-0.02,-1.6],[1.75,0.33,1.6]],h:0.03,sdf:taban,renk:"#cdbf9f",ogret:"#b5a642",doku:"tanecik",olcek:6,derin:.25,puruz:.5,kesRenk:"#d6c9aa"},
 {ad:"Beyaz çizgi",ac:"Duvar ile tabanın birleştiği, daha yumuşak ve açık renkli dikiş yeri. Tırnağın en zayıf noktasıdır; taş, çakıl ve pislik en kolay buradan içeri girer, içeride apse yapar.",kes:1,et:[1.2,0.0,1.38],
  kutu:[[-1.6,-0.02,-1.75],[1.9,0.17,1.75]],h:0.02,hEnCok:0.03,sdf:beyaz,renk:"#f1ead6",ogret:"#ffffff",doku:"duz",puruz:.5,kesRenk:"#f1ead6"},
 {ad:"Canlı doku (korium)",ac:"Boynuzun hemen altındaki kan damarı ve sinir dolu tabaka. Boynuzu bu doku üretir ve besler. Duvarın altında yüzlerce ince yaprakçık hâlindedir; tırnak kemiği bu yaprakçıklarla duvara asılı durur. Zedelenince kanar, çok acır ve hayvan topallar.",ic:1,kes:1,et:[1.25,0.62,0.95],
  kutu:[[-2.6,0.15,-1.7],[1.75,1.95,1.7]],h:0.04,sdf:korium,renk:"#b23a40",ogret:"#c44536",doku:"kivrim",olcek:16,derin:.6,puruz:.35,kesRenk:"#c2444a"},
 {ad:"Tırnak kemiği",ac:"Tırnağın içindeki son parmak kemiği; kama biçimlidir ve tırnağın küçük bir kalıbı gibidir. Yüzeyi damar delikleriyle doludur. İnce yaprakçıklar hâlindeki canlı dokuyla duvara asılı durur; hayvanın ağırlığı bu askıyla taşınır. Askı gevşerse kemik aşağı çöker ve tabanı içeriden ezer.",ic:1,et:[0.35,0.95,1.5],
  kutu:[[-1.15,0.4,-1.55],[1.15,1.8,1.55]],h:0.028,sdf:p3,renk:BK,ogret:"#e8e0c8",doku:"kemik",olcek:9,derin:.7,puruz:.6,kesRenk:BKK},
 {ad:"Mekik kemiği",ac:"Tırnak kemiğinin arkasında, eklemin içinde enine duran küçük destek kemiği. Bükücü kirişin üzerinden bir makara gibi kaymasını sağlar.",ic:1,et:[-1.08,1.05,1.48],
  kutu:[[-1.35,0.7,-1.55],[-0.7,1.4,1.55]],h:0.025,sdf:mekik,renk:"#dfd3b6",ogret:"#f2a541",doku:"kemik",olcek:10,derin:.5,puruz:.55},
 {ad:"Üst parmak kemikleri",ac:"Tırnak kemiğinin üstünde sıralanan iki parmak kemiği. Alttaki kısa olanı taç bandının hizasındadır; üstteki uzun olanı topuk ekleminden başlar. Uçlarındaki makara biçimli yüzeyler eklemleri oluşturur. Bacaktan gelen ağırlığı tırnak kemiğine aktarırlar.",ic:1,et:[-1.75,3.3,1.2],
  kutu:[[-2.95,0.85,-1.6],[0.15,4.2,1.6]],h:0.03,sdf:function(x,y,z){return Math.min(p1(x,y,z),p2(x,y,z))},renk:BK,ogret:"#e8e0c8",doku:"kemik",olcek:9,derin:.6,puruz:.55},
 {ad:"Derin bükücü kiriş",ac:"Bacağın arkasından inip mekik kemiğinin üzerinden kayarak tırnak kemiğinin alt-arka ucuna yapışan güçlü kiriş. Tırnağı aşağı-geriye büker, basarken parmağı yerinde tutar. Taban yarası derinleşirse iltihap bu kirişe ve ekleme ulaşabilir.",ic:1,et:[-2.5,2.95,1.0],
  kutu:[[-3.7,0.4,-1.35],[-0.4,5.6,1.35]],h:0.03,sdf:kiris,renk:"#ebe6da",ogret:"#6c8ebf",doku:"tanecik",olcek:6,derin:.12,puruz:.25},
 {ad:"Parmak yastığı (yağ yastığı)",ac:"Ökçenin içinde, tırnak kemiğinin arka ucunun ve kirişin altında duran yağlı, esnek yastık. Basınca ezilir, kalkınca eski hâline döner; kemiğin tabanı ezmesini önler. Zayıflayan ineklerde bu yastık incelir, taban yarası riski artar.",ic:1,et:[-1.7,0.6,1.5],
  kutu:[[-2.4,0.25,-1.6],[-0.9,1.1,1.6]],h:0.035,sdf:yastik,renk:"#e6cf86",ogret:"#f6d55c",doku:"yag",olcek:7,derin:.5,puruz:.35},
 {ad:"İncik kemiği ucu ve topuk eklemi",ac:"Bacağın alt uzun kemiğinin (incik) ucu. Tek kemiktir ama ucunda iki makara vardır; her makaraya bir parmak oturur. Burası topuk eklemidir. Arkasındaki küçük susam kemikleri kirişlere makaralık eder.",ic:1,et:[-2.2,5.0,0.9],
  kutu:[[-3.45,3.4,-1.25],[-1.55,5.55,1.25]],h:0.035,sdf:incik,renk:BK,ogret:"#d8c27a",doku:"kemik",olcek:8,derin:.6,puruz:.55}
 ]});
})();

/* ---- bağırsaklar: askı zarının kenarında boş bağırsak kıvrımları, ortasında sığıra özgü sarmal kolon diski (içe dönen ve dışa dönen halkalar), kör bağırsak, düz bağırsak ---- */
/* Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,i,PI=Math.PI;
/* hızlı eğri boru: parçalar yarım birimlik kovalara dizilir; uzaktaki noktada alt sınır (m) döner */
function kova(S,m){var G={},n,a,b,c;m=m||0.5;for(n=0;n<S.length;n++){var s=S[n],rm=Math.max(s[10],s[11])+m+0.02,lo=[],hi=[];
  for(a=0;a<3;a++){lo.push(Math.floor((Math.min(s[a],s[12+a])-rm)*2));hi.push(Math.floor((Math.max(s[a],s[12+a])+rm)*2))}
  for(a=lo[0];a<=hi[0];a++)for(b=lo[1];b<=hi[1];b++)for(c=lo[2];c<=hi[2];c++){var k=(a+512)+1024*((b+512)+1024*(c+512));(G[k]||(G[k]={s:[],mn:[-1e9,-1e9,-1e9],mx:[1e9,1e9,1e9]})).s.push(s)}}
 return {G:G,m:m}}
function hD(Y,x,y,z,k){var g=Y.G[(Math.floor(x*2)+512)+1024*((Math.floor(y*2)+512)+1024*(Math.floor(z*2)+512))];return g?Math.min(Y.m,Q.yolD(g,x,y,z,k)):Y.m}
function hY(P,r,ad,m){return kova(Q.yol(P,r,false,ad||4).s,m)}
function sinirsiz(Y){Y.mn=[-1e9,-1e9,-1e9];Y.mx=[1e9,1e9,1e9];return Y}
function yz(f,p,v){var n,l=Q.L(v[0],v[1],v[2]),q=p.slice();for(n=0;n<90;n++){var d=f(q[0],q[1],q[2]);if(d<0.01)break;q[0]+=v[0]/l*d*0.7;q[1]+=v[1]/l*d*0.7;q[2]+=v[2]/l*d*0.7}return [Math.round(q[0]*100)/100,Math.round(q[1]*100)/100,Math.round(q[2]*100)/100]}
var toh=5;function rs(){toh=(toh*16807)%2147483647;return toh/2147483647}

var CX=0.1,CY=-0.8,R=3.3,TUR=14,A0=200,A1=355;          /* askı zarı yelpazesi: merkez, boş bağırsak yayı */
function kut(a,r,z){a=a*PI/180;return [CX+r*Math.cos(a),CY+r*Math.sin(a),z||0]}
/* boş bağırsak: yay boyunca sık, düzensiz kıvrımlar */
var JP=[],n=TUR*10,gen=[];for(i=0;i<=TUR;i++)gen.push(0.36+0.12*rs());
for(i=0;i<=n;i++){var t=i/n,ph=t*TUR*2*PI,li=Math.floor(t*TUR),k=(gen[li]+(gen[Math.min(TUR,li+1)]-gen[li])*(t*TUR-li))*Math.min(1,t*14+0.15,(1-t)*14+0.15),a=A0+(A1-A0)*t+1.3*Math.sin(2*ph+li),p=kut(a,R+k*Math.sin(ph),k*0.78*Math.cos(ph)+0.04*Math.sin(ph*0.37));JP.push(p)}
var JEJ=hY(JP,0.27,2,0.5);
function jej(x,y,z){var d=hD(JEJ,x,y,z);return d<0.3?d+0.03*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}
/* şirdenin mide kapısı bölümü ve onikiparmak bağırsağı */
var AB=sinirsiz(Q.yol([[-4.3,-2.7,0.1],[-4.38,-1.9,0.1],[-4.36,-1.0,0.12],[-4.25,-0.1,0.15],[-4.12,0.55,0.18],[-4.05,0.95,0.2]],function(t){return t<0.1?0.45+t*2:t<0.8?0.65-0.3*Math.pow((t-0.1)/0.7,1.2):0.33+0.15*Math.exp(-Math.pow((t-0.9)/0.035,2))-0.1*Math.exp(-Math.pow((t-0.8)/0.03,2))-0.11*(t-0.8)/0.2},false,8));
function abo(x,y,z){var d=Q.yolD(AB,x,y,z,0.1);return d<0.4?d+0.06*(Q.fbm(x*2,y*2,z*2,3)-0.5)+0.025*Math.sin((y+0.3*x)*9+Q.fbm(x*2,y,z*2,2)*4)*Math.max(0,Math.min(1,(0.3-y)*1.2)):d}
var DUP=[[-4.05,0.95,0.2],[-4.0,1.7,0.28],[-3.78,2.2,0.3],[-3.9,2.75,0.32],[-3.6,3.25,0.35],[-2.8,3.48,0.35],[-1.2,3.5,0.35],[0.6,3.48,0.35],[1.9,3.45,0.38],[2.45,3.25,0.4],[2.0,3.02,0.42],[0.4,3.0,0.42],[-1.4,3.0,0.42],[-2.6,2.8,0.4],[-3.2,2.0,0.3],[-3.38,0.6,0.15],[-3.3,-0.8,0.05],JP[0]];
var DUO=hY(DUP,0.2,4,0.5);
function duo(x,y,z){var d=hD(DUO,x,y,z);return d<0.3?d+0.025*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}
/* kıvrım bağırsak (ileum): boş bağırsağın ucundan kör bağırsak–kolon birleşimine */
var ILP=[JP[JP.length-1],[3.45,-0.35,0.2],[2.95,0.38,0.25],[1.9,0.72,0.25],[1.15,0.9,0.2],[0.88,1.22,0.16]],ILE=hY(ILP,0.2,4,0.5);
function ile(x,y,z){return hD(ILE,x,y,z)}
/* kör bağırsak: ucu kapalı geniş kese, kör ucu geriye (leğene) bakar; önde sınır olmadan kolona geçer */
var CEY=sinirsiz(Q.yol([[0.3,1.5,0.15],[1.1,1.53,0.15],[2.3,1.52,0.15],[3.4,1.45,0.15],[4.3,1.3,0.15]],function(t){return t<0.2?0.24+t/0.2*0.22:t<0.82?0.46+0.02*Math.sin(t*40):0.47-0.5*Math.pow((t-0.82)/0.18,2)*0.4},false,8));
function cek0(x,y,z){var d=Q.yolD(CEY,x,y,z,0.08);return d<0.4?d+0.05*(Q.fbm(x*2.2,y*2.2,z*2.2,3)-0.5):d}
function cek(x,y,z){return Q.duvar(cek0(x,y,z),0.075)}
/* kolonun başlangıç halkası: öne gider, geri döner, kör bağırsağın üstünden aşıp sarmala girer */
var SX=-0.1,SY=-0.75,SC=0.18,SB=0.112,SZ=0.1;
function sar(fi,arm){var th=arm===1?PI/2-fi:3*PI/2-fi,r=SC+SB*fi;if(arm===1)th=PI/2+(4*PI-fi);return [SX+r*Math.cos(th),SY+r*Math.sin(th),SZ]}
var PLP=[[0.4,1.5,0.15],[-0.3,1.5,0.15],[-0.95,1.5,0.15],[-1.35,1.56,0.15],[-1.52,1.77,0.16],[-1.35,1.99,0.16],[-0.7,2.03,0.16],[-0.2,1.98,0.3],[0.12,1.78,0.52],[0.2,1.5,0.62],[0.14,1.22,0.5],[0.05,1.02,0.24],sar(4*PI,1)],PLO=hY(PLP,function(t){return 0.24-0.07*Math.min(1,t*1.6)},4,0.5);
function plo(x,y,z){var d=hD(PLO,x,y,z);return d<0.3?d+0.03*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}
/* sarmal kolon: içe dönen iki tur, ortada dönüş, aralarından dışa dönen iki tur */
var SP=[],f;for(f=4*PI;f>0.01;f-=PI/9)SP.push(sar(f,1));SP.push(sar(0,1),sar(0,2));var FS=805*PI/180;for(f=PI/9;f<FS;f+=PI/9)SP.push(sar(f,2));SP.push(sar(FS,2));
var SAR=hY(SP,0.15,3,0.5);
/* halkaların arası askı zarı ve yağla doludur (ayrı ayrı havada durmazlar) */
function sarZ(x,y,z){return Math.max(Q.L(x-SX,y-SY,0)-1.8,Math.abs(z-SZ+0.1)-0.075)}
function sarmal(x,y,z){var d=sm(hD(SAR,x,y,z),sarZ(x,y,z),0.07);return d<0.3?d+0.02*(Q.fbm(x*3.5,y*3.5,z*3.5,2)-0.5):d}
/* son halka, enine kolon ve inen kolon */
var DLP=[sar(FS,2),[-2.08,-0.2,0.12],[-2.2,0.8,0.14],[-2.22,1.7,0.16],[-1.95,2.35,0.16],[-1.15,2.6,0.15],[0.5,2.6,0.15],[2.35,2.62,0.15]],DLO=hY(DLP,function(t){return 0.15+0.04*t},4,0.5);
function dlo(x,y,z){var d=hD(DLO,x,y,z);return d<0.3?d+0.03*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}
/* düz bağırsak */
var REY=sinirsiz(Q.yol([[2.3,2.62,0.15],[3.0,2.66,0.15],[3.8,2.64,0.15],[4.5,2.58,0.15],[4.95,2.52,0.15]],function(t){return t<0.75?0.2+0.24*Math.sin(Math.min(1,t/0.6)*PI*0.5):0.44-0.3*(t-0.75)/0.25},false,8));
function rek0(x,y,z){var d=Q.yolD(REY,x,y,z,0.06);return d<0.4?d+0.03*(Q.fbm(x*2.5,y*2.5,z*2.5,2)-0.5):d}
function rek(x,y,z){return sx(Q.duvar(rek0(x,y,z),0.07),x-4.98,0.03)}
/* askı zarı: ince, yağlı, yelpaze biçimli zar */
function zar(x,y,z){var a=Q.L(x-CX,y-CY,0)-2.95,b=E(x,y,0,[-0.2,1.1,0],[2.35,1.45,9]),d=sm(a,b,0.5)+0.12*(Q.fbm(x*1.2,y*1.2,0,2)-0.5);return Math.max(d,Math.abs(z+0.07)-0.045*Q.kat)}
/* damarlar: kök, kenar kemeri ve bağırsağa giden düz dallar; atardamar ve toplardamar yan yana */
var ATS,VNS;(function(){function yap(rk,kay,z){var S=[],P=[[1.42+kay,1.12,z],[1.78+kay,0.72,z],[2.2+kay,0.28,z]],a;for(a=362;a>=206;a-=6)P.push(kut(a,rk+0.04*Math.sin(a*0.2),z));
  S=Q.yol(P,function(t){return 0.075-0.035*t},false,2).s;for(a=350-kay*25;a>=208;a-=7.2){var u=a+2*(rs()-.5);Array.prototype.push.apply(S,Q.yol([kut(u,rk,z),kut(u+0.8,rk+0.3,z),kut(u,2.98,z+0.03)],function(t){return 0.045-0.012*t},false,2).s)}return S}
 ATS=kova(yap(2.2,0,0.02),0.4);VNS=kova(yap(2.33,0.14,0.0),0.4)})();
/* damar boyunca yağ: kemerin çevresinde topak topak birikir */
function yag(x,y,z){var d=Math.min(hD(ATS,x,y,z,0.05),hD(VNS,x,y,z,0.05));if(d>0.39)return d-0.1;d=d-0.085-0.11*(Q.fbm(x*4,y*4,1,2)-0.42)-0.03*(Q.fbm(x*11,y*11,z*11,2)-0.5);return sx(sx(d,Math.abs(z+0.02)-0.065,0.04),1.0-Q.L(x-CX,y-CY,0),0.1)}
function dam(x,y,z){return Math.min(hD(ATS,x,y,z,0.02),hD(VNS,x,y,z,0.02))}
/* lenf düğümleri: sığırda boş bağırsak boyunca uzun bir dizi yapar */
var LN=[];for(i=0;i<9;i++)LN.push([212+i*16.5+3*(rs()-.5),2.5+0.06*(rs()-.5),0.2+0.12*rs()]);
function lenf(x,y,z){var rr=Q.L(x-CX,y-CY,0);if(Math.abs(rr-2.5)>0.5||z>0.5||z<-0.4)return Math.max(Math.abs(rr-2.5)-0.2,Math.abs(z-0.05)-0.15,0.1);var d=1e9,j;
 for(j=0;j<LN.length;j++){var a=LN[j][0]*PI/180,c=Math.cos(a),s=Math.sin(a),u=(x-CX)*c+(y-CY)*s-LN[j][1],v=-(x-CX)*s+(y-CY)*c;d=Math.min(d,E(u,v+0.6*u*u,z,[0,0,0.07],[0.115,LN[j][2]+0.12,0.1]))}
 return d<0.3?d+0.015*(Q.fbm(x*6,y*6,z*6,2)-0.5):d}
/* iç parçalar */
function villus(x,y,z){var d=jej(x,y,z)+0.03;return Math.max(d,-d-0.075*Q.kat)}
function icerik(x,y,z){return sx(cek0(x,y,z)+0.075*Q.kat+0.035,0.42-x,0.1)}
function diski(x,y,z){var d=rek0(x,y,z)+0.07*Q.kat+0.035;d=sx(d,2.75-x,0.12);d=sx(d,x-4.62,0.12);return d<0.3?d+0.018*Math.sin(x*9+0.5*Math.sin(y*7)):d}
/* ileum ağzı: kör bağırsak–kolon birleşiminde içeri kabaran halka dudak */
function agiz(x,y,z){var u=x-0.88,v=y-1.2,w=z-0.16,q=Math.sqrt(u*u+w*w)-0.13;return Math.sqrt(q*q+(v-0.1)*(v-0.1))-0.075}

window.sg3Model("bagirsak",{gercekci:true,ad:"Bağırsaklar",hedef:[0.2,-0.45,0],uzak:19,yaw:0.28,pitch:0.12,kesZ:0.15,h:0.045,ao:0.3,
 bakis:[{ad:"Genel",yaw:0.28,pitch:0.12},{ad:"Sarmal kolon",yaw:0.12,pitch:0.1,uzak:9,hedef:[0.0,-0.7,0.1]},{ad:"İçi",yaw:0.2,pitch:0.2,uzak:11,hedef:[1.9,0.6,0.1],kes:true}],
 not:"Baş taraf solda, kuyruk tarafı sağdadır. Bağırsak yumağı, anatomi kitaplarındaki gibi askı zarının çevresine açılarak gösterilmiştir; gerçekte hepsi karnın sağ yarısında, işkembenin yanında sıkışık durur. Yemin yolu: şirden → onikiparmak bağırsağı → boş bağırsak → kıvrım bağırsak → kör bağırsak ve kolon (başlangıç halkası, sarmal, son halka) → düz bağırsak. Kesit açılınca boş bağırsağın tüylü iç yüzü, kör bağırsağın içeriği ve ileum ağzı görünür.",
 parca:[
 {ad:"Şirden ve mide kapısı",ac:"Bağırsağın başladığı yer: şirdenin daralan son bölümü ve ucundaki kalın halka kas (mide kapısı, pilor). Mide kapısı asitli içeriği azar azar ince bağırsağa bırakır.",et:yz(abo,[-4.4,-1.6,2],[0,0,-1]),
  kutu:[[-5.2,-3.3,-0.7],[-3.5,1.35,0.9]],sdf:abo,renk:"#c99486",ogret:"#9b5de5",doku:"seroza",olcek:1.9,derin:.2,puruz:.36,islak:.9,gecis:.65},
 {ad:"Onikiparmak bağırsağı (duodenum)",ac:"İnce bağırsağın ilk, kısa bölümü. Mide kapısından çıkar, yukarıda geriye doğru uzanır, bir dönüş yapıp öne gelir ve boş bağırsağa bağlanır. Karaciğerden gelen safra ve pankreastan gelen sindirim suyu buraya akar; şirdenden gelen asit burada giderilir.",et:yz(duo,[-0.6,3.5,2],[0,0,-1]),
  kutu:[[-4.4,-2.3,-0.3],[2.8,3.8,0.75]],sdf:duo,renk:"#d49a86",ogret:"#f2a541",doku:"seroza",olcek:2.4,derin:.18,puruz:.34,islak:.9,gecis:.65},
 {ad:"Boş bağırsak (jejunum)",ac:"İnce bağırsağın en uzun bölümü; sığırda onlarca metredir. Askı zarının kenarında bir çelenk gibi sık kıvrımlar yapar; sindirimin ve besin emiliminin büyük kısmı burada olur.",kes:1,et:yz(jej,[-0.9,-4.2,2],[0,0,-1]),
  kutu:[[-3.95,-4.95,-0.75],[4.2,0.1,0.75]],guv:1.5,sdf:jej,renk:"#d98d84",ogret:"#e07a5f",doku:"seroza",olcek:2.6,derin:.2,puruz:.32,islak:.9,gecis:.65,kesRenk:"#c98378"},
 {ad:"Kıvrım bağırsak (ileum)",ac:"İnce bağırsağın son, kısa ve düz bölümü. İçeriği kör bağırsak ile kolonun birleştiği yere aktarır; duvarında savunma dokusu (lenf kümeleri) boldur.",et:yz(ile,[2.4,0.58,2],[0,0,-1]),
  kutu:[[0.5,-1.5,-0.2],[3.85,1.5,0.55]],sdf:ile,renk:"#d79488",ogret:"#f4d35e",doku:"seroza",olcek:2.6,derin:.18,puruz:.34,islak:.9,gecis:.65},
 {ad:"Kör bağırsak",ac:"Kalın bağırsağın başındaki, bir ucu kapalı geniş kese; kör ucu geriye, leğene doğru bakar. Önde belirgin bir sınır olmadan kolona geçer. İnce bağırsakta sindirilemeyen lif burada ikinci kez mayalanır. Kör bağırsak gazla şişip dönerse hayvan sancılanır.",kes:1,et:yz(cek,[3.0,1.5,2],[0,0,-1]),
  kutu:[[0.0,0.85,-0.45],[4.75,2.1,0.75]],sdf:cek,icMi:function(x,y,z){return cek0(x,y,z)<-0.05},renk:"#a89c84",ogret:"#6aa84f",doku:"seroza",olcek:1.8,derin:.2,puruz:.36,islak:.9,gecis:.65,renk2:"#c9a08e",doku2:"tanecik",olcek2:7,derin2:.3,kesRenk:"#b58a7c"},
 {ad:"Kolonun başlangıç halkası",ac:"Kör bağırsağın devamı. Önce öne doğru gider, geri döner, sonra tekrar kıvrılıp sarmal kolona girer. Çapı giderek daralır.",et:yz(plo,[-0.8,2.03,2],[0,0,-1]),
  kutu:[[-1.9,0.6,-0.15],[0.8,2.35,0.9]],sdf:plo,renk:"#a99a82",ogret:"#8ecae6",doku:"seroza",olcek:2.2,derin:.2,puruz:.36,islak:.9,gecis:.65},
 {ad:"Sarmal kolon",ac:"Kalın bağırsağın, askı zarının sol yüzünde yassı bir disk gibi dolanan bölümü; geviş getirenlere özgüdür. İçerik önce içe dönen halkalarla merkeze iner, ortada dönüş yapar, sonra aradaki dışa dönen halkalarla çevreye çıkar. Su ve tuzlar emilir, dışkı kıvam almaya başlar.",et:yz(sarmal,[0.6,-1.45,2],[0,0,-1]),
  kutu:[[-2.15,-2.75,-0.05],[1.75,1.1,0.4]],h:0.04,sdf:sarmal,icMi:function(x,y,z){var t=hD(SAR,x,y,z)-sarZ(x,y,z);return t>0.03?1:t>0?0.6:0},renk:"#a2977e",ogret:"#3d85c6",doku:"seroza",olcek:2.6,derin:.2,puruz:.3,islak:.9,renk2:"#ead7a6",doku2:"yag",olcek2:5,derin2:.5,islak2:.8},
 {ad:"Kolonun son bölümü (inen kolon)",ac:"Sarmaldan çıkan kolon öne ve yukarı yönelir, karnın tavanında karşıya geçer ve geriye, leğene doğru iner. Dışkı burada topaklanır ve düz bağırsağa ulaşır.",et:yz(dlo,[-0.3,2.6,2],[0,0,-1]),
  kutu:[[-2.55,-1.2,-0.1],[2.6,2.9,0.45]],h:0.04,sdf:dlo,renk:"#a5967d",ogret:"#577590",doku:"seroza",olcek:2.4,derin:.2,puruz:.36,islak:.9,gecis:.65},
 {ad:"Düz bağırsak (rektum)",ac:"Bağırsağın leğen boşluğundaki son bölümü. Dışkı burada birikir ve makattan atılır. Hekim elle muayeneyi buradan yapar.",kes:1,et:yz(rek,[3.8,2.64,2],[0,0,-1]),
  kutu:[[2.0,2.05,-0.4],[5.05,3.2,0.7]],sdf:rek,icMi:function(x,y,z){return rek0(x,y,z)<-0.05},renk:"#c89488",ogret:"#bc6c25",doku:"kas",olcek:3,derin:.2,puruz:.36,renk2:"#d2978c",doku2:"kivrim",olcek2:5,derin2:.5,kesRenk:"#b97e73"},
 {ad:"Askı zarı (mezenter)",ac:"Bağırsakları sırt tarafına bağlayan ince, yelpaze biçimli zar. İçinde yağ birikir; içinden bağırsağa giden atardamarlar, dönen toplardamarlar, lenf yolları ve sinirler geçer.",et:[2.3,-2.3,0.0],
  kutu:[[-3.0,-3.85,-0.2],[3.15,2.65,0.05]],h:0.05,sdf:zar,renk:"#e2c7a4",ogret:"#f6e7c1",doku:"seroza",olcek:1.5,derin:.15,puruz:.3},
 {ad:"Askı zarı damarları",ac:"Askı zarının içindeki ana damarlar bağırsağın yakınında bir kemer yapar; bu kemerden bağırsağa sık, düz dallar gider. Kırmızı olanlar bağırsağa temiz kan getiren atardamarlar, mavi olanlar emilen besinleri karaciğere taşıyan toplardamarlardır.",et:kut(300,2.2,0.09),
  kutu:[[-2.75,-3.85,-0.1],[3.2,2.05,0.12]],h:0.02,pay:0.05,guv:1.5,sdf:dam,icMi:function(x,y,z){return hD(VNS,x,y,z)<hD(ATS,x,y,z)?1:0},renk:"#b3312f",ogret:"#d00000",doku:"duz",puruz:.3,renk2:"#3f5f9c",doku2:"duz"},
 {ad:"Askı zarı yağı",ac:"Askı zarında, damarların çevresinde topak topak biriken yağ. Besili hayvanda kalın bir tabaka yapar, zayıf hayvanda incedir; damarları ve lenf düğümlerini sarar.",et:kut(318,2.07,0.05),
  kutu:[[-2.8,-3.85,-0.12],[3.25,1.3,0.08]],h:0.03,pay:0.05,guv:1.5,sdf:yag,renk:"#ecd9a2",ogret:"#ffe08a",doku:"yag",olcek:5,derin:.6,puruz:.3,islak:.8,gecis:.8},
 {ad:"Lenf düğümleri",ac:"Askı zarının içinde dizili savunma merkezleri; sığırda boş bağırsak boyunca uzun bir dizi yaparlar. Bağırsaktan gelen lenf sıvısını süzer; bağırsak hastalıklarında büyürler.",et:kut(212+4*16.5,2.5,0.2),
  kutu:[[-2.6,-3.6,-0.1],[2.85,0.0,0.25]],h:0.03,pay:0.06,sdf:lenf,renk:"#a98e7c",ogret:"#80b918",doku:"parlak",olcek:5,derin:.15,puruz:.28},
 {ad:"Emici tüycükler (villus)",ac:"İnce bağırsağın iç yüzünü kadife gibi kaplayan, gözle zor seçilen parmak biçimli çıkıntılar. Emilim yüzeyini kat kat artırır; her birinin içinde kan ve lenf damarı vardır. İshal yapan mikroplar bu tüycükleri yıkar; buzağı o yüzden su ve besin kaybeder.",ic:1,kes:1,et:kut(277,R,0.0),
  kutu:[[-3.95,-4.95,-0.75],[4.2,0.1,0.75]],guv:1.5,sdf:villus,renk:"#d9837a",ogret:"#ff6f91",doku:"villus",olcek:26,derin:1.1,puruz:.4,kesRenk:"#c98378"},
 {ad:"Kör bağırsak içeriği",ac:"Kör bağırsağı dolduran, ince bağırsakta sindirilemeden gelen lifli içerik. Burada mikroplarla ikinci kez mayalanır.",ic:1,kes:1,et:[2.6,1.45,0.15],
  kutu:[[0.3,0.95,-0.35],[4.6,2.0,0.65]],sdf:icerik,renk:"#6e6434",ogret:"#b5a642",doku:"kas",olcek:9,derin:.8,puruz:.7,kesRenk:"#655b30"},
 {ad:"Dışkı",ac:"Düz bağırsakta biriken, suyu emilmiş ve kıvam almış içerik. Makattan atılmayı bekler.",ic:1,kes:1,et:[3.7,2.6,0.15],
  kutu:[[2.6,2.2,-0.3],[4.75,3.1,0.6]],sdf:diski,renk:"#5d5127",ogret:"#7f5539",doku:"tanecik",olcek:6,derin:.5,puruz:.6,kesRenk:"#564b25"},
 {ad:"İleum ağzı",ac:"Kıvrım bağırsağın kör bağırsak ile kolonun birleştiği yere açıldığı delik. Çevresindeki halka dudak, kalın bağırsaktaki içeriğin ince bağırsağa geri kaçmasını zorlaştırır.",ic:1,et:[0.88,1.34,0.2],
  kutu:[[0.6,1.05,-0.1],[1.15,1.5,0.42]],h:0.025,pay:0.06,sdf:agiz,renk:"#d98880",ogret:"#ff006e",doku:"tanecik",olcek:10,derin:.2,puruz:.3}
 ]});
})();

/* --- beyin (gerçekçi) --- */
/* Beyin — eksenler: -x ön (burun), +y yukarı, +z hayvanın sol yanı. Kafatasının yalnız sağ yarısı çizilir (kitaplardaki orta kesit gibi);
   beyin bütün olarak bu yarım kafatasının içinde durur. Kesit düğmesi beyni ortadan ikiye ayırır. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,PI=Math.PI;
function sinirla(b,f){return function(x,y,z){var dx=Math.max(b[0][0]-x,0,x-b[1][0]),dy=Math.max(b[0][1]-y,0,y-b[1][1]),dz=Math.max(b[0][2]-z,0,z-b[1][2]);if(dx+dy+dz>0.3)return Q.L(dx,dy,dz);return f(x,y,z)}}
function kis(v){return v<0?0:v>1?1:v}
/* eğri boru uzaklığı; kutusunun dışında güvenli (büyük) değer döner ki yumuşak birleştirmede sahte yüzey oluşmasın */
function yd(Y,x,y,z,k){var dx=Math.max(Y.mn[0]-x,0,x-Y.mx[0]),dy=Math.max(Y.mn[1]-y,0,y-Y.mx[1]),dz=Math.max(Y.mn[2]-z,0,z-Y.mx[2]);if(dx+dy+dz>0)return Q.L(dx,dy,dz)+0.3;return Q.yolD(Y,x,y,z,k)}
/* ---- büyük beyin: iki yarımküre; kıvrımlar Sylvius yarığının çevresinde yay çizer (sığırdaki düzen) ---- */
var SY=[-0.45,-0.35,1.95];
var NK=Q.yol([[-1.42,0.22,0],[-1.5,0.5,0],[-1.2,0.8,0],[-0.4,0.97,0],[0.35,0.92,0],[0.8,0.72,0],[0.92,0.5,0]],function(t){return t<0.2?0.13:t>0.85?0.15:0.095},false,6),
 FK=Q.yol([[0.8,0.52,0],[0.25,0.7,0],[-0.5,0.66,0],[-1.0,0.3,0],[-0.95,-0.3,0]],0.05,false,5);
/* orta hattaki yapıların yuvası: köprü, kemer ve ara beyin kadar; aradaki ince bölme (septum) yarımküre duvarı olarak kalır */
function oyuk(x,y,az){return Math.min(Math.max(Math.min(yd(NK,x,y,0)-0.035,yd(FK,x,y,0)-0.03),az-0.36),Math.max(Math.min(E(x,y,0,[-0.3,-0.27,0],[1.08,0.75,1]),E(x,y,0,[0.6,-0.25,0],[0.9,0.6,1])),az-0.95))}
function yarim0(x,y,az){var d=E(x,y,az,[-0.45,0.72,1.0],[2.25,1.22,0.98]);
 d=sm(d,E(x,y,az,[-1.95,0.3,0.72],[0.8,0.72,0.62]),0.5);d=sm(d,E(x,y,az,[0.05,-0.3,1.12],[1.2,0.6,0.62]),0.4);d=sm(d,E(x,y,az,[1.15,0.7,0.85],[0.8,0.95,0.82]),0.5);
 return sx(d,0.05-az,0.1)}
var SYL=Q.yol([[-0.55,-0.6,2.0],[-0.4,-0.1,2.05],[-0.1,0.35,2.0]],0.07,false,4),RIN=Q.yol([[-2.3,-0.2,1.15],[-1.3,-0.3,1.75],[-0.3,-0.28,1.95],[0.8,-0.2,1.75],[1.5,0.0,1.3]],0.05,false,4);
function yarim(x,y,z){var az=Math.abs(z),d=yarim0(x,y,az),c=oyuk(x,y,az);d=sx(d,-c,0.1);d=sx(d,-(bcik0(x,y,az)-0.06),0.1);
 if(d<0.3){var r=Q.L(x-SY[0],(y-SY[1])*1.1,az-SY[2]),n=Math.max(r,0.4)*0.4+0.62*Q.fbm(x*0.9+2,y*1.2,az*1.2+5,2),s=Math.abs(Math.sin(n*PI*6.6)),f=kis((c-0.03)/0.2);
  d+=f*(0.115*(1-Math.pow(s,0.5))+0.035*(Q.fbm(x*2.4,y*2.4,az*2.4,2)-0.4));
  d=sx(d,-(yd(SYL,x,y,az)-0.02),0.08);d=sx(d,-yd(RIN,x,y,az),0.07)}
 return d}
/* ---- koku soğanları ---- */
var KT=Q.yol([[-2.45,-0.42,0.5],[-1.7,-0.62,0.75],[-0.9,-0.72,1.0],[-0.35,-0.74,1.2]],function(t){return 0.17-0.05*t},false,5);
function koku(x,y,z){var az=Math.abs(z),d=E(x,y,az,[-2.85,-0.22,0.45],[0.52,0.36,0.36]);d=sm(d,yd(KT,x,y,az),0.15);return d+0.02*(Q.fbm(x*4,y*4,z*4,2)-0.4)}
/* ---- beyincik: ortada solucan (vermis), iki yanda yarımküre; ince yapraklar enine dizilir ---- */
var BC=[2.3,0.15],BF=[1.9,-0.3];
function bcik0(x,y,az){var d=E(x,y,az,[BC[0],BC[1],0],[0.95,1.05,0.6]);d=sm(d,E(x,y,az,[2.25,-0.05,0.92],[0.78,0.8,0.62]),0.16);return d}
function bcik(x,y,z){var az=Math.abs(z),d=bcik0(x,y,az);
 if(d<0.3){var a=Math.atan2(y-BF[1],x-BF[0])+0.12*Q.fbm(x*1.5,y*1.5,az*2+3,2),g=Math.abs(Math.sin(a*12+az*0.5)),g2=Math.abs(Math.sin(a*3.6+0.55));
  d+=0.05*(1-Math.pow(g,0.5))+0.2*Math.max(0,1-g2/0.2)*kis(1.2-az)}
 d=sx(d,-(E(x,y,az,[1.9,-0.5,0],[0.75,0.3,0.6])),0.1);return d}
/* hayat ağacı: beyinciğin ak maddesi */
var AG=[];(function(){var k,M=[BC[0]-0.15,BC[1]-0.1];AG.push([BF[0]+0.1,BF[1]+0.12,M[0],M[1],0.1,0.13]);
 for(k=0;k<8;k++){var a=(k+0.72)*PI/3.6-0.55/3.6-0.35,ux=Math.cos(a),uy=Math.sin(a);if(a>PI*1.42||a<-0.5)continue;var L1=0.62+0.1*Math.sin(k*2.1);
  AG.push([M[0],M[1],M[0]+ux*L1,M[1]+uy*L1*1.08,0.1,0.045]);[0.5,-0.5].forEach(function(o){var b=a+o;AG.push([M[0]+ux*L1*0.55,M[1]+uy*L1*0.6,M[0]+ux*L1*0.55+Math.cos(b)*0.3,M[1]+uy*L1*0.6+Math.sin(b)*0.3,0.055,0.03])})}})();
function agac(x,y,z){var d=1e9,i;for(i=0;i<AG.length;i++){var s=AG[i];d=Math.min(d,Q.koni(x,y,0,[s[0],s[1],0],[s[2],s[3],0],s[4],s[5]))}return Math.max(d,Math.abs(z)-0.32,bcik0(x,y,Math.abs(z))+0.1)}
/* ---- beyin sapı: ara beyin (talamus, hipotalamus), orta beyin, köprü, soğanilik ---- */
function sap(x,y,z){var az=Math.abs(z),d=E(x,y,az,[-0.25,0.0,0],[0.85,0.6,0.7]);
 d=sm(d,E(x,y,az,[-0.6,-0.55,0],[0.62,0.36,0.42]),0.3);d=sm(d,E(x,y,az,[-0.12,-0.8,0.12],[0.17,0.14,0.15]),0.08);
 d=sm(d,E(x,y,az,[0.75,-0.25,0],[0.68,0.52,0.72]),0.35);d=sm(d,E(x,y,az,[0.72,0.3,0.27],[0.3,0.2,0.26]),0.1);d=sm(d,E(x,y,az,[1.22,0.2,0.3],[0.22,0.17,0.24]),0.08);
 d=sm(d,E(x,y,az,[0.45,-0.68,0.42],[0.6,0.24,0.3]),0.15);
 d=sm(d,E(x,y,az,[1.35,-0.88,0],[0.45,0.36,0.88]),0.2);
 d=sm(d,Q.koni(x,y*1.05,az/1.3,[1.6,-0.84,0],[3.25,-1.05,0],0.5,0.36),0.25);
 d=sm(d,E(x,y,az,[1.45,-0.35,0.55],[0.5,0.3,0.3]),0.2);d=sm(d,E(x,y,az,[1.4,-0.5,0],[0.65,0.4,0.7]),0.2);
 if(d<0.2){d+=0.035*Math.exp(-az*az/0.006)*kis((-0.95-y)*4)*kis((x-1.5)*3);d+=0.02*(Q.fbm(x*3,y*3,z*3,2)-0.4)}
 return d}
var OM=Q.yol([[3.1,-1.03,0],[3.8,-1.03,0],[4.75,-0.98,0]],0.3,false,5);
function omur(x,y,z){var d=yd(OM,x,y*1.08+0.08,z/1.12);return d+0.03*Math.exp(-z*z/0.005)*kis((-1.1-y)*5)}
/* ---- görme sinirleri, kavşak ve gözler ---- */
var GZ=[-3.35,-0.55,2.9],GR=0.7,GS=[1,-1].map(function(s){return Q.yol([[-2.85,-0.6,2.42*s],[-2.3,-0.72,1.6*s],[-1.7,-0.86,0.7*s],[-1.2,-0.9,0.08*s],[-0.85,-0.82,-0.35*s],[-0.45,-0.6,-0.72*s]],function(t){return 0.135-0.03*t},false,6)});
function gsinir(x,y,z){return Math.min(yd(GS[0],x,y,z),yd(GS[1],x,y,z),E(x,y,z,[-1.2,-0.9,0],[0.2,0.11,0.3]))}
function gozler(x,y,z){return K(x,y,Math.abs(z),GZ,GR)}
function sayd(x,y,z){var s=z<0?-1:1,nx=(x-GZ[0])/GR,ny=(y-GZ[1])/GR,nz=(Math.abs(z)-GZ[2])/GR,t=nx*-0.42+ny*0.05+nz*0.9;return t>0.7?1:t>0.62?0.5+(t-0.62)*6:0}
function hipo(x,y,z){return sm(E(x,y,z,[-0.55,-1.27,0],[0.3,0.19,0.27]),Q.kapsul(x,y,z,[-0.62,-0.85,0],[-0.57,-1.15,0],0.07),0.06)}
/* ---- karıncıklar (sıvı boşluklarının kalıbı) ve bağlayan köprü ---- */
var YK=[1,-1].map(function(s){return Q.yol([[-1.65,0.3,0.6*s],[-1.0,0.62,0.62*s],[-0.2,0.72,0.66*s],[0.55,0.55,0.75*s],[0.85,0.15,0.9*s],[0.5,-0.2,1.15*s],[-0.1,-0.35,1.2*s]],function(t){return 0.15-0.05*t},false,5)});
var SK=Q.yol([[0.3,0.08,0],[0.85,0.05,0],[1.45,-0.08,0]],0.055,false,4);
function karin(x,y,z){var az=Math.abs(z),r3=Math.abs(Q.L(x+0.25,(y+0.02)*1.2,0)-0.43)-0.05,d=Math.max(r3,az-0.06);
 d=Math.min(d,sm(E(x,y,az,[1.95,-0.34,0],[0.62,0.15,0.42]),Q.koni(x,y,z,[1.9,-0.3,0],[2.0,-0.02,0],0.14,0.03),0.06),yd(SK,x,y,z));
 d=Math.min(d,yd(YK[0],x,y,z),yd(YK[1],x,y,z));return d}
function kopru(x,y,z){var az=Math.abs(z);return Math.min(Math.max(yd(NK,x,y,0),az-0.3),Math.max(yd(FK,x,y,0),az-0.1))}
/* ---- kafatası (sağ yarı): beyin kutusu, alın kemiği ve içindeki hava boşlukları, göz çukuru, boynuz kökü ---- */
function bosluk(x,y,az){var d=sm(E(x,y,az,[-0.45,0.62,0],[2.52,1.56,2.15]),E(x,y,az,[2.32,0.15,0],[1.08,1.22,1.72]),0.4);d=sm(d,E(x,y,az,[1.3,-0.5,0],[1.4,0.8,1.3]),0.3);
 d=sm(d,Q.kapsul(x,y,az,[0.3,-0.72,0],[5.2,-1.03,0],0.62),0.3);d=sm(d,E(x,y,az,[-2.85,-0.25,0.42],[0.72,0.52,0.52]),0.2);d=sm(d,K(x,y,az,[-0.55,-1.27,0],0.4),0.12);return d}
function sinus(x,y,az){var d=sm(E(x,y,az,[-0.6,2.78,0],[3.05,0.33,2.45]),E(x,y,az,[2.85,2.7,0],[0.85,0.62,2.2]),0.25);
 d=sm(d,yd(BN,x,y,az)-0.0+0.3+0.18*kis((az-2.2)/2.5),0.2);
 var m=x*0.95+0.8*(y-2.7)+0.45*az+0.5*Q.fbm(x*0.7,3,az*0.7,2);m=m-1.15*Math.round(m/1.15);return Math.max(d,0.085-Math.abs(m))}
var BN=Q.yol([[2.75,2.55,2.2],[3.0,2.95,3.3],[3.05,3.45,4.3],[2.85,4.0,4.95]],function(t){return 0.8-0.42*t},false,5);
function kafa(x,y,z){if(z>0.4)return z;var az=Math.abs(z),d=E(x,y,az,[0.5,0.3,0],[3.55,2.35,2.6]);
 d=sm(d,E(x,y,az,[-0.9,2.55,0],[3.75,0.95,2.95]),0.6);d=sm(d,E(x,y,az,[3.05,2.7,0],[1.05,0.95,2.5]),0.5);
 /* boynuz kökü ve kemik çekirdeği: dipte halka halka kabarık, uca doğru incelir */
 var b=yd(BN,x,y,az);if(b<0.6)b+=0.035*Math.sin(az*11+y*4)*kis((3.6-az)*2);d=sm(d,b,0.35);
 d=sm(d,E(x,y,az,[-3.0,0.2,1.5],[1.6,1.9,1.55]),0.6);d=sm(d,Q.simit(x,az,y,[GZ[0],3.0,GZ[1]],1.0,0.3),0.35);
 d=sm(d,Q.kapsul(x,y,az,[-2.7,-1.25,3.3],[1.0,-0.85,2.45],0.26),0.3);
 d=sm(d,E(x,y,az,[0.4,-1.6,0],[3.5,0.85,1.6]),0.5);d=sm(d,E(x,y,az,[3.9,-1.3,0.62],[0.52,0.42,0.4]),0.25);
 /* artkafa yanındaki sivri çıkıntı, ense tarağı */
 d=sm(d,Q.koni(x,y,az,[3.1,-1.3,1.5],[2.95,-2.75,1.55],0.34,0.16),0.3);d=sm(d,Q.kapsul(x,y,az,[3.75,1.9,0],[3.6,1.5,2.0],0.3),0.4);
 /* şakak çukuru (göz çukurunun arkası) ve kulak deliği */
 d=sx(d,-E(x,y,az,[-0.7,0.25,3.05],[1.7,1.0,0.6]),0.35);d=sx(d,-Q.kapsul(x,y,az,[2.0,-0.75,2.0],[2.0,-0.75,3.5],0.17),0.08);
 if(d<0.4){d+=0.07*(Q.fbm(x*1.3,y*1.3,az*1.3,3)-0.44);
  /* kemik dikişleri: alın–yan kafa, şakak ve orta hat */
  var s1=Math.abs(x-1.55-0.1*Math.sin(az*10)-0.06*Math.sin(az*27)-0.25*az),s2=Math.abs(y-1.2-0.09*Math.sin(x*9)-0.05*Math.sin(x*23)+0.15*x)+(x<-1.6||x>2.6?1:0),s3=Math.abs(az-0.07*Math.sin(x*12))-0.0;
  d+=0.035*(Math.exp(-s1*s1/0.0016)+Math.exp(-s2*s2/0.0016)+(y>2?Math.exp(-s3*s3/0.0016):0))}
 d=sx(d,-(x+4.35+0.5*(y-0.5)*0.35),0.08);
 d=sx(d,-bosluk(x,y,az),0.08);d=Math.max(d,-sinus(x,y,az));
 d=sx(d,-E(x,y,az,[-4.7,-0.85,0],[1.45,1.3,1.0]),0.1);d=sx(d,-K(x,y,az,GZ,0.92),0.1);d=Math.max(d,-(yd(GS[0],x,y,az)-0.09));
 return Math.max(d,z+0.035)}
var MA=window.sg3Model;MA("beyin",{gercekci:true,ad:"Beyin ve kafatası",hedef:[0.2,0.35,0.4],uzak:19,yaw:0.5,pitch:0.2,kesZ:0,h:0.05,ao:0.3,
 bakis:[{ad:"Sol yan",yaw:0.5,pitch:0.2},{ad:"Orta kesit",yaw:0.12,pitch:0.08,kes:true,uzak:17},{ad:"Üstten",yaw:0.25,pitch:1.25},{ad:"Alttan",yaw:0.45,pitch:-1.15}],
 not:"Başın sol yanından bakış: burun solda, ense sağda. Kitaplardaki gibi kafatasının yalnız sağ yarısı çizilmiştir; beyin bu yarım kutunun içinde bütün olarak durur, sol göz ve görme siniri yerinde bırakılmıştır. Kesit düğmesi beyni ortadan ikiye ayırır: karıncıklar, yarımküreleri bağlayan köprü ve beyinciğin içindeki dallı ak madde görünür. Renkli düğmesi her bölümü ayrı renkle gösterir.",
 parca:[
 {ad:"Kafatası kemiği",ac:"Beyni çepeçevre saran kemik kutu; burada yalnız sağ yarısı gösterilir. Beyin bu kapalı kutunun içinde olduğu için şişerse genişleyecek yer bulamaz ve basınç altında kalır. Arkada omuriliğin çıktığı büyük delik, önde göz çukuru ve elmacık kemeri, üstte boynuzun kemik çekirdeği görülür; kemikler birbirine dişli dikiş çizgileriyle kenetlenir.",kes:1,et:[1.2,-2.0,-0.05],
  kutu:[[-4.6,-3.0,-5.5],[4.5,4.5,0.02]],h:0.06,sdf:kafa,renk:"#e2d5b6",ogret:"#cfc7b4",doku:"kemik",olcek:4,derin:.22,puruz:.55,kesRenk:"#d8c9ac"},
 {ad:"Büyük beyin",ac:"Beynin en büyük bölümü; ortadaki derin yarıkla sağ ve sol yarımküreye ayrılır. Yüzeyi kıvrımlar ve aralarındaki oluklarla doludur; sığırda bu kıvrımlar yandaki derin yarığın çevresinde yay çizer. Görme, işitme, koku ve dokunma burada algılanır; öğrenme, hafıza ve istemli hareket buradan yönetilir.",kes:1,et:[-0.6,1.75,1.45],
  kutu:[[-2.8,-1.0,-2.1],[2.0,2.0,2.1]],h:0.034,sdf:sinirla([[-2.8,-1.0,-2.1],[2.0,2.0,2.1]],yarim),icMi:function(x,y,z){var az=Math.abs(z);return az<1&&oyuk(x,y,az)<0.07&&yarim0(x,y,az)<-0.1?1:0},renk:"#d8aa9d",renk2:"#efe4d2",doku2:"duz",ogret:"#e88f8f",doku:"beyin",olcek:3.2,derin:.22,puruz:.24,islak:.85,gecis:.6,islak2:.5,kesRenk:"#cfa79b"},
 {ad:"Beyincik",ac:"Büyük beynin arkasında, ince yapraklı küçük bölüm. Dengeyi ve hareketlerin uyumunu ayarlar. Zarar görürse hayvan sallanır, bacaklarını açarak durur, adımını ayarlayamaz.",kes:1,et:[2.75,0.95,0.6],
  kutu:[[1.2,-1.0,-1.6],[3.35,1.3,1.6]],h:0.03,sdf:sinirla([[1.2,-1.0,-1.6],[3.35,1.3,1.6]],bcik),renk:"#cf9d92",ogret:"#f2a541",doku:"kivrim",olcek:9,derin:.3,puruz:.25,islak:.85,gecis:.6,kesRenk:"#c7968a"},
 {ad:"Beyin sapı",ac:"Beyni omuriliğe bağlayan gövde; önde ara beyin, ortada orta beyin, arkada köprü ve soğanilik bulunur. Solunum, kalp atışı, yutma ve uyanıklık gibi yaşamsal işleri yönetir. Yüz, dil, göz ve kulağa giden sinirlerin çoğu buradan çıkar.",kes:1,et:[2.45,-0.9,0],
  kutu:[[-1.3,-1.6,-1.0],[3.4,0.7,1.0]],h:0.04,sdf:sinirla([[-1.3,-1.6,-1.0],[3.4,0.7,1.0]],sap),renk:"#e6d2c0",ogret:"#6aa84f",doku:"tanecik",olcek:3,derin:.08,puruz:.26,islak:.8,gecis:.5,kesRenk:"#d6b5a2"},
 {ad:"Omurilik",ac:"Beyin sapının devamı; omurganın içindeki kanaldan kuyruğa doğru uzanır. Beyin ile vücut arasındaki ana kablodur; emirleri kaslara, duyuları beyne taşır.",kes:1,et:[4.3,-0.82,0.2],
  kutu:[OM.mn,OM.mx],h:0.04,sdf:omur,renk:"#ead9c6",ogret:"#3d85c6",doku:"tanecik",olcek:3,derin:.08,puruz:.26,islak:.8,kesRenk:"#e4d2bd"},
 {ad:"Görme sinirleri ve kavşağı",ac:"İki gözden gelen görme sinirlerinin beynin tabanında çaprazlaştığı yer. Buradan sonra görme yolları büyük beynin arka kısmına gider.",et:[-2.3,-0.62,1.6],
  kutu:[[-3.1,-1.2,-2.6],[-0.2,-0.3,2.6]],h:0.035,sdf:gsinir,renk:"#efe2cf",ogret:"#f6d743",doku:"kas",olcek:4,derin:.12,puruz:.36},
 {ad:"Hipofiz bezi",ac:"Beynin tabanında, kemik bir yuvada ince bir sapla asılı duran küçük bez. Büyümeyi, kızgınlık döngüsünü, sütün yapılmasını ve indirilmesini, doğumu yöneten hormonları salgılar ya da kana verir.",kes:1,et:[-0.55,-1.42,0.2],
  kutu:[[-0.95,-1.55,-0.35],[-0.2,-0.7,0.35]],h:0.03,sdf:hipo,renk:"#c9766e",ogret:"#9b5de5",doku:"parlak",olcek:6,derin:.1,puruz:.3,kesRenk:"#bd6a62"},
 {ad:"Göz küreleri",ac:"Görme siniri gözü beyne bağlar. Modelde yönü göstermek için eklenmiştir: gözler önde ve yanlarda, beyin onların arkasında ve üstündedir. Sağ göz kemik göz çukurunun içindedir.",et:[-3.3,0.1,3.25],
  kutu:[[-4.1,-1.3,-3.65],[-2.6,0.2,3.65]],h:0.04,sdf:gozler,icMi:sayd,renk:"#efe9e2",renk2:"#2a1d16",ogret:"#8ecae6",doku:"parlak",olcek:3,derin:.05,puruz:.2,islak:.95,doku2:"duz",puruz2:.07,islak2:1},
 {ad:"Koku soğanları",ac:"Büyük beynin ön ucunda, burun boşluğunun hemen arkasında duran iki çıkıntı. Burundan gelen koku sinirleri buraya girer. Sığırda iridir; hayvan yemi, yavrusunu ve kızgınlığı kokuyla tanır.",kes:1,et:[-3.3,-0.15,0.55],
  kutu:[[-3.45,-1.0,-1.5],[-0.2,0.2,1.5]],h:0.035,sdf:koku,renk:"#e3c4b2",ogret:"#c44536",doku:"tanecik",olcek:5,derin:.15,puruz:.34,kesRenk:"#d8b6a4"},
 {ad:"Alın boşluğu (sinüs)",ac:"Sığırda beynin üstünde, alın kemiğinin içinde bulunan, ince kemik bölmelerle ayrılmış hava dolu boşluklar. Ergin hayvanda boynuzun içine kadar uzanır; bu yüzden beyin, alın yüzeyinden sanıldığından daha derindedir.",kes:1,et:[-0.9,2.8,-0.3],
  kutu:[[-3.8,2.3,-5.2],[3.9,4.3,-0.25]],h:0.06,sdf:function(x,y,z){return Math.max(sinus(x,y,Math.abs(z))+0.03,z+0.3)},renk:"#c9a69c",ogret:"#7fb8d6",doku:"tanecik",olcek:4,derin:.15,puruz:.4,isik:0},
 {ad:"Beyin karıncıkları (sıvı boşlukları)",ac:"Beynin içindeki boşluklar: her yarımkürede birer yan karıncık, ortada üçüncü, beyinciğin altında dördüncü karıncık ve bunları bağlayan ince kanal. Beyni saran berrak sıvı burada üretilir, beynin ve omuriliğin çevresinde dolaşır ve kana geri emilir.",ic:1,kes:1,et:[-0.25,0.34,0],
  kutu:[[-1.9,-0.65,-1.4],[2.65,0.95,1.4]],h:0.03,sdf:karin,renk:"#5d7f9a",ogret:"#3a86ff",doku:"parlak",olcek:4,derin:.08,puruz:.25,kesRenk:"#3f5a73"},
 {ad:"Yarımküreleri bağlayan köprü",ac:"Büyük beynin sağ ve sol yarımküresini birbirine bağlayan kalın, beyaz sinir lifi köprüsü. İki yarı bu yolla haberleşir. Altındaki ince kemer de hafıza ile ilgili yolları taşır.",ic:1,kes:1,et:[-0.4,0.97,-0.3],
  kutu:[[-1.75,-0.45,-0.85],[1.15,1.15,0.85]],h:0.03,sdf:kopru,renk:"#f1e7d6",ogret:"#ffd166",doku:"kas",olcek:6,derin:.15,puruz:.4,kesRenk:"#f3ead9"},
 {ad:"Beyinciğin ak maddesi (hayat ağacı)",ac:"Beyincik ortadan kesilince içinde ağaç gibi dallanan beyaz bölüm görünür. Dallar, yaprakların her birine sinir liflerini taşır.",ic:1,kes:1,et:[2.15,0.05,-0.2],
  kutu:[[1.4,-0.7,-0.35],[3.2,1.2,0.35]],h:0.028,sdf:agac,renk:"#f1e7d6",ogret:"#ffe8a3",doku:"duz",puruz:.4,kesRenk:"#f3ead9"}
 ]});
})();

/* YemAkıl Sağlık — gerçekçi 3 boyutlu model: böbrek ve idrar yolu. Motor: saglik3g.js. İlaç ve doz yazılmaz.
   Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. Kesit düzlemi z=0 (böbreğin kapısından geçen boyuna kesit). */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,sm=Q.smin,sx=Q.smax,L=Q.L;
var C=[-0.5,2.05,0],A=[3.05,1.6,1.15],i,j;
function ss(a,b,t){t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)}
function hs(n){var s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
/* kesit dilimi: üst yüzü zt'de, kalınlığı ızgaraya göre */
/* eğri boru uzaklığı: kutusunun dışında en az 0,3 uzak sayılır (yumuşak birleştirme ve gürültü sahte yüzey açmasın) */
function yD(Y,x,y,z,k){var d=Q.yolD(Y,x,y,z,k);return x<Y.mn[0]||y<Y.mn[1]||z<Y.mn[2]||x>Y.mx[0]||y>Y.mx[1]||z>Y.mx[2]?d+0.3:d}
/* damarın kesik ucu: yolun başında (b=0) ya da sonunda (b=1) eksene dik düzlem; boru duvarıyla birlikte ağzı açık, duvar kalınlığı görünür */
function uc(Y,b){var C=Y.C,n=C.length,p=b?C[n-1]:C[0],q=b?C[n-2]:C[1],dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;dx/=l;dy/=l;dz/=l;
 return function(x,y,z){return (x-p[0])*dx+(y-p[1])*dy+(z-p[2])*dz+0.03}}
function boru(f,t,U){return function(x,y,z){var d=Q.duvar(f(x,y,z),t),j;for(j=0;j<U.length;j++)d=Math.max(d,U[j](x,y,z));return d}}
/* dolu damar, yalnız kesik ucunda oyuk: uçta duvar kalınlığı ve damar boşluğu görünür, ince duvar ızgarada delinmez */
function oyuk(f,w,U,ek){return function(x,y,z){var d=f(x,y,z),g=d+w,j,u;for(j=0;j<U.length;j++){u=U[j](x,y,z);d=Math.max(d,u,-Math.max(g,-u-0.5))}return ek?Math.max(d,ek(x,y,z)):d}}
function oyukIc(f,w){return function(x,y,z){return f(x,y,z)<-w+0.012}}
function lumen(f,e){return function(x,y,z){return f(x,y,z)<-e}}
function dilim(d,z,zt,t){return Math.max(d,z-zt,zt-t*Q.kat-z)}
/* ---- lop tohumları: böbrek yüzeyine dağılmış noktalar; komşu tohumların ortası lop arası oluk olur ---- */
var T=[],R0=[];
function tohum(t,zr){t=t*Math.PI/180;var s=Math.sqrt(1-zr*zr);T.push([C[0]+A[0]*s*Math.cos(t),C[1]+A[1]*s*Math.sin(t),C[2]+A[2]*zr]);return T.length-1}
[20,47,65,91,116,133,161,-4,184,-27,-50,-130,-153].forEach(function(t){R0.push(tohum(t,0))});
[1,-1].forEach(function(s){for(i=0;i<10;i++)tohum(18+36*i+(hs(i+s*7)-0.5)*26,s*(0.6+(hs(i*3+s)-0.5)*0.34));tohum(8,s*0.94);tohum(172,s*0.94);tohum(95,s*0.995)});
var NT=T.length;
/* gövde: uzun oval; alt kenarın ortasında böbrek kapısı (hilus) çöküntüsü */
var HC=[C[0]-0.05,C[1]-A[1]-0.05,0];
function govde(x,y,z){return sx(E(x,y,z,C,A),-E(x,y,z,HC,[1.25,0.62,0.7]),0.35)}
function bobrek(x,y,z){var d=govde(x,y,z);if(d>0.5||d<-0.7)return d;
 var d1=1e9,d2=1e9,i1=0,i2=0,k,q,t;for(k=0;k<NT;k++){t=T[k];q=L(x-t[0],y-t[1],z-t[2]);if(q<d1){d2=d1;i2=i1;d1=q;i1=k}else if(q<d2){d2=q;i2=k}}
 var e=(d2-d1)*0.5,dr=0.45+0.55*hs(Math.min(i1,i2)*37+Math.max(i1,i2)),w=ss(0,0.45,E(x,y,z,HC,[1.3,0.7,0.8]));
 return d+w*(0.21*dr*Math.exp(-e/0.14)-0.035)+0.05*(Q.fbm(x*1.6+2,y*1.6,z*1.6,3)-0.5)}
/* böbrek kapısının iç boşluğu (sinüs): yağ, kadehler ve damarlar burada */
function sinus(x,y,z){return sm(E(x,y,z,[C[0]-0.05,C[1]-0.5,0],[1.8,0.52,0.5]),E(x,y,z,[C[0]-0.05,C[1]-1.2,0],[0.95,0.75,0.55]),0.3)}
/* ---- piramitler ve kadehler (kesit düzlemindeki loplar için) ---- */
var PIR=[],KAD=[],TOP=[[C[0]-1.35,C[1]-0.52,0],[C[0]-0.7,C[1]-0.5,0],[C[0]-0.1,C[1]-0.55,0],[C[0]+0.55,C[1]-0.5,0],[C[0]+1.3,C[1]-0.5,0]];
R0.forEach(function(k,n){var S=T[k],tx=C[0]+Math.max(-1.3,Math.min(1.3,(S[0]-C[0])*0.5)),ty=C[1]-0.5,vx=tx-S[0],vy=ty-S[1],l=Math.sqrt(vx*vx+vy*vy),s;vx/=l;vy/=l;
 for(s=0.3;s<l;s+=0.02)if(sinus(S[0]+vx*s,S[1]+vy*s,0)<0.1)break;
 if(n===10||n===11)return;var r1=[0.4,0.46,0.36,0.45,0.42,0.36,0.44,0.4,0.4,0.4,0.4,0.4,0.4][n],b=[S[0]+vx*(0.34+r1),S[1]+vy*(0.34+r1),0],u=[S[0]+vx*s,S[1]+vy*s,0],r2=0.12,Lp=L(u[0]-b[0],u[1]-b[1],0),ap=Lp*r2/(r1-r2);
 PIR.push({b:b,u:u,r1:r1,vx:vx,vy:vy,ax:u[0]+vx*ap,ay:u[1]+vy*ap,Y:Q.yol([b,u],function(t){return r1+(r2-r1)*t},false,3)});
 var hx=tx,hy=ty-0.02;KAD.push(Q.yol([[u[0]-vx*0.1,u[1]-vy*0.1,0],[u[0]+vx*0.22,u[1]+vy*0.22,0],[hx,hy,0]],function(t){return t<0.45?0.21-0.2*t:0.12},false,4))});
/* büyük kadehler: ön ve arka kol birleşir, kapıdan idrar borusu olarak çıkar (sığırda böbrek havuzu yoktur) */
var KOL=Q.yol([[C[0]-1.35,C[1]-0.5,0],[C[0]-0.75,C[1]-0.55,0],[C[0]-0.2,C[1]-0.72,0],[C[0]-0.12,C[1]-1.15,0]],function(t){return 0.11+0.05*t},false,6),
    KOL2=Q.yol([[C[0]+1.35,C[1]-0.5,0],[C[0]+0.7,C[1]-0.55,0],[C[0]+0.05,C[1]-0.72,0],[C[0]-0.1,C[1]-1.1,0]],function(t){return 0.11+0.05*t},false,6);
function kadeh(x,y,z){var d=Math.min(yD(KOL,x,y,z),yD(KOL2,x,y,z)),k;for(k=0;k<KAD.length;k++)d=sm(d,yD(KAD[k],x,y,z),0.06);return d}
function piramit(x,y,z){var d=1e9,k;for(k=0;k<PIR.length;k++)d=Math.min(d,yD(PIR[k].Y,x,y,z));return d}
/* piramit çizgileri: tepe noktasından yelpaze gibi açılan ince oluklar (yüzey kabartması) */
function cizgi(x,y){var d1=1e9,p=null,k,q;for(k=0;k<PIR.length;k++){q=L(x-PIR[k].u[0],y-PIR[k].u[1],0)+L(x-PIR[k].b[0],y-PIR[k].b[1],0);if(q<d1){d1=q;p=PIR[k]}}
 var a=Math.atan2((x-p.ax)*p.vy-(y-p.ay)*p.vx,-(x-p.ax)*p.vx-(y-p.ay)*p.vy);return 0.5+0.5*Math.sin(a*46)}
function icBolge(x,y){var k,m=1e9;for(k=0;k<PIR.length;k++)m=Math.min(m,L(x-PIR[k].u[0],y-PIR[k].u[1],0)-0.52*L(PIR[k].b[0]-PIR[k].u[0],PIR[k].b[1]-PIR[k].u[1],0)-0.1);return m}
/* ---- damarlar, idrar borusu, kese ---- */
var ATA=Q.yol([[-4.1,-1.35,0.03],[-3.0,-0.65,0.03],[-1.9,0.05,0.03],[-1.15,0.62,0.03],[-0.85,1.0,0.03]],function(t){return 0.2-0.03*t},false,8),
    ATA2=Q.yol([[-1.5,0.36,0.03],[-0.75,0.55,0.03],[-0.2,0.85,0.03]],function(t){return 0.13-0.02*t},false,6),
    TOPL=Q.yol([[-3.9,-2.35,-0.3],[-2.7,-1.55,-0.3],[-1.6,-0.55,-0.27],[-0.95,0.35,-0.2],[-0.7,0.95,-0.12]],function(t){return 0.28-0.03*t},false,8),
    TOPL2=Q.yol([[-1.25,-0.1,-0.25],[-0.5,0.3,-0.25],[0.0,0.85,-0.15]],function(t){return 0.17-0.02*t},false,6),
    URE=Q.yol([[-0.62,1.0,0],[-0.6,0.45,0],[-0.38,-0.3,0],[0.2,-1.1,0],[1.0,-1.75,0.02],[1.9,-2.12,-0.1],[2.6,-2.3,-0.28],[2.95,-2.5,-0.32]],function(t){return 0.15-0.02*Math.sin(t*Math.PI)},false,8),
    KESE=Q.yol([[0.85,-3.15,0],[1.8,-3.18,0],[2.7,-3.25,0],[3.4,-3.33,0],[3.95,-3.42,0],[4.55,-3.62,0]],function(t){t=t/0.82;return t>=1?0.2:t<.5?1.15*Math.pow(Math.sin(Math.PI*(0.004+t*0.956)),0.5):0.2+0.95*Math.pow(Math.cos((t-.5)*Math.PI),1.3)},false,8);
function atar(x,y,z){return sm(yD(ATA,x,y,z),yD(ATA2,x,y,z),0.08)}
function topl(x,y,z){return sm(yD(TOPL,x,y,z),yD(TOPL2,x,y,z),0.1)}
function kese(x,y,z){var d=yD(KESE,x,y,z,0.12);return d<0.35?d+0.07*(Q.fbm(x*1.3,y*1.3+4,z*1.3,3)-0.5):d}
function yag(x,y,z){var d=sx(sm(E(x,y,z,[C[0]-0.05,C[1]-0.5,0],[1.8,0.52,0.5]),E(x,y,z,[C[0]-0.05,C[1]-1.3,0],[1.15,0.8,0.62]),0.3),E(x,y,z,C,A)+0.1,0.12);
 return d<0.4?d+0.1*(Q.fbm(x*3.2,y*3.2,z*3.2,3)-0.5):d}
var kb=[[C[0]-A[0]-0.15,C[1]-A[1]-0.15,-A[2]-0.15],[C[0]+A[0]+0.15,C[1]+A[1]+0.15,A[2]+0.15]];
window.sg3Model("bobrek",{gercekci:true,ad:"Böbrek ve idrar yolu",hedef:[0.1,-0.15,0],uzak:16.5,yaw:0.35,pitch:0.2,kesZ:0.0,h:0.05,
 bakis:[{ad:"Yandan",yaw:0.35,pitch:0.2},{ad:"Böbrek kesiti",yaw:0.12,pitch:0.1,uzak:11.5,hedef:[-0.5,1.95,0],kes:true},{ad:"Kapı yüzü",yaw:0.3,pitch:-0.75,uzak:10.5,hedef:[-0.6,1.6,0]}],
 not:"Yandan bakış: böbrek üstte, idrar kesesi altta ve arkadadır. Kesit açılınca böbreğin açık renkli kabuğu, koyu çizgili piramitleri, idrar toplama kadehleri ve kesenin kıvrımlı iç yüzü görünür. Sığırda geniş bir böbrek havuzu yoktur; kadehler iki kolda birleşip doğrudan idrar borusuna açılır.",
 parca:[
 {ad:"Loplu dış yüz",ac:"Sığır böbreğinin yüzeyi düz değildir; oluklarla ayrılmış 12–25 loptan oluşur ve üzüm salkımını andırır. Üzeri ince, parlak bir zarla (kapsül) kaplıdır. Bu loplu görünüş sığırda olağandır, hastalık işareti değildir.",kes:1,et:[-0.5,3.72,0.2],
  kutu:kb,h:0.04,sdf:bobrek,renk:"#6b2f27",ogret:"#b5651d",doku:"parlak",olcek:5,derin:.18,puruz:.26,islak:1,benek:.55,gecis:.4,kesRenk:"#8a4634"},
 {ad:"Dış kabuk (korteks)",ac:"Böbreğin dıştaki, ince taneli tabakası. Kanı süzen çok küçük süzgeçler buradadır; idrarın ilk hali burada oluşur. Kabuk, piramitlerin arasına sütunlar halinde iner.",ic:1,et:[2.35,2.3,0.02],
  kutu:[[kb[0][0],kb[0][1],-0.2],[kb[1][0],kb[1][1],0.05]],pay:0.05,h:0.032,sdf:function(x,y,z){return dilim(Math.max(bobrek(x,y,z),-sinus(x,y,z),-kadeh(x,y,z)-0.015),z,0.008,0.07)},
  renk:"#a35f48",ogret:"#e9c46a",doku:"tanecik",olcek:16,derin:.35,puruz:.5},
 {ad:"İç kısım (piramitler)",ac:"Kabuğun altındaki koyu, çizgili, koni biçimli bölümler. İçlerindeki ince borucuklar suyu ve tuzu geri emerek idrarı koyulaştırır. Her lopun kendi piramidi vardır; piramidin açık renkli ucu (meme) kadehin içine uzanır ve idrar buradan damlar.",ic:1,et:[-0.5,2.95,0.04],
  kutu:[[kb[0][0],kb[0][1],-0.2],[kb[1][0],kb[1][1],0.08]],pay:0.05,h:0.022,
  sdf:function(x,y,z){var p=piramit(x,y,z);if(p>0.2)return p;return dilim(Math.max(p,bobrek(x,y,z)+0.2),z,0.04-0.022*cizgi(x,y),0.07)},icMi:function(x,y,z){return Math.max(0,Math.min(1,0.5-icBolge(x,y)*5))},
  renk:"#7c2c2c",renk2:"#cf9480",ogret:"#c1440e",doku:"duz",doku2:"duz",puruz:.45},
 {ad:"İdrar toplama kadehleri",ac:"Her piramidin ucunu saran küçük hunilerdir. Damlayan idrarı toplar. Sığırda bunların açıldığı geniş bir böbrek havuzu yoktur; kadehler önden ve arkadan gelen iki kolda birleşir, iki kol da kapıda birleşerek idrar borusunu oluşturur.",ic:1,kes:1,et:[0.25,1.42,0.05],
  kutu:[[C[0]-2.3,C[1]-1.5,-0.3],[C[0]+2.3,C[1]+0.6,0.3]],pay:0.05,h:0.024,sdf:function(x,y,z){return Q.duvar(kadeh(x,y,z),0.035)},icMi:function(x,y,z){return kadeh(x,y,z)<-0.02},
  renk:"#e3c3ae",renk2:"#f0dccb",ogret:"#3d85c6",doku:"duz",doku2:"parlak",olcek2:6,derin2:.2,puruz:.35,kesRenk:"#d9b29c"},
 {ad:"Böbrek atardamarı",ac:"Aorttan ayrılıp böbreğe temizlenecek kanı getiren damar; kapıda dallara ayrılarak lopların arasına girer. Kalbin pompaladığı kanın büyük bir bölümü sürekli böbreklerden geçer.",et:[-3.0,-0.45,0.03],
  kes:1,kutu:[[-4.3,-1.7,-0.3],[0,1.2,0.35]],h:0.035,sdf:oyuk(atar,0.08,[uc(ATA,0)]),icMi:oyukIc(atar,0.08),renk2:"#6e1e1e",kesRenk:"#7c2222",islak:.7,renk:"#b53a34",ogret:"#d62828",doku:"parlak",olcek:4,derin:.12,puruz:.33},
 {ad:"Böbrek toplardamarı",ac:"Süzülüp temizlenmiş kanı böbrekten alıp arka ana toplardamara götüren damar. Atardamardan kalın, duvarı daha incedir.",et:[-2.7,-1.25,-0.25],
  kutu:[[-4.2,-2.8,-0.7],[0.3,1.2,0.2]],h:0.04,sdf:oyuk(topl,0.09,[uc(TOPL,0)]),icMi:oyukIc(topl,0.09),renk2:"#2f2a4a",kesRenk:"#8a8fb0",islak:.7,renk:"#474f82",ogret:"#3a5fcd",doku:"parlak",olcek:4,derin:.12,puruz:.33},
 {ad:"İdrar borusu (üreter)",ac:"Her böbrekten bir tane çıkan ince, kaslı boru. Dalga dalga kasılarak idrarı idrar kesesine taşır; keseye eğik girdiği için kese dolunca ağzı kapanır ve idrar geri kaçmaz.",et:[0.2,-0.92,0.1],
  kutu:[URE.mn,URE.mx],pay:0.05,h:0.035,sdf:function(x,y,z){return yD(URE,x,y,z)},renk:"#d9b3a0",ogret:"#f2a541",doku:"kas",olcek:3,derin:.12,puruz:.4},
 {ad:"İdrar kesesi (mesane)",ac:"İdrarın biriktiği, esneyebilen kaslı torba. Boşken iç yüzü kıvrım kıvrımdır; doldukça kıvrımlar açılır ve kese karın boşluğuna doğru büyür. Boşalırken duvarı kasılır; daralan boynundan idrar kanalı başlar.",kes:1,et:[1.3,-4.0,0.55],
  kutu:[[-0.4,-4.5,-1.3],[4.85,-1.9,1.3]],h:0.05,sdf:function(x,y,z){return Q.duvar(kese(x,y,z),0.11)},icMi:function(x,y,z){return kese(x,y,z)<-0.055},
  renk:"#d6a699",ogret:"#9b5de5",doku:"seroza",olcek:1.9,derin:.2,puruz:.36,renk2:"#e6b9a8",doku2:"kivrim",olcek2:4.5,derin2:1.0,puruz2:.3,kesRenk:"#c98f80"},
 {ad:"Böbrek kapısı ve yağı",ac:"Damarların girip çıktığı, idrar borusunun ayrıldığı çukur yer. Sığırda uzun ve geniştir; içi yağla doludur. Bu yağ, kadehleri ve damarları yastık gibi sarar.",kes:1,et:[0.3,0.72,0.5],
  kutu:[[C[0]-2,C[1]-1.95,-0.8],[C[0]+2,C[1]+0.15,0.8]],h:0.04,sdf:yag,renk:"#ead9a4",ogret:"#f6e27a",doku:"yag",olcek:5,derin:.5,puruz:.42,kesRenk:"#e6d39a"}
 ]});
})();

/* --- deri (gerçekçi) --- */
/* Deri — eksenler: +y yukarı (deri yüzeyi üstte), kesit yüzü +z yönüne bakar (z=KZ). Kitaplardaki gibi bir deri bloğu: üst deri, alt deri, yağ, kas;
   kıl kökleri, bezler, damarlar ve sinirler kesit yüzünde kabartma olarak durur. Kalınlıklar anlatım için büyütülmüştür. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,PI=Math.PI,L=Q.L;
function kis(v){return v<0?0:v>1?1:v}
function yd(Y,x,y,z,k){var dx=Math.max(Y.mn[0]-x,0,x-Y.mx[0]),dy=Math.max(Y.mn[1]-y,0,y-Y.mx[1]),dz=Math.max(Y.mn[2]-z,0,z-Y.mx[2]);if(dx+dy+dz>0)return L(dx,dy,dz)+0.3;return Q.yolD(Y,x,y,z,k)}
function hepsi(A,k){return function(x,y,z){var d=1e9,i;for(i=0;i<A.length;i++)d=Math.min(d,yd(A[i],x,y,z,k));return d}}
/* çok sayıda kıl için hızlandırma: eğriler x–z ızgarasına dağıtılır, her noktada yalnız o gözdeki kıllara bakılır */
function izgara(A,g){var H={},i;A.forEach(function(Y){var a,b;for(a=Math.floor(Y.mn[0]/g);a<=Math.floor(Y.mx[0]/g);a++)for(b=Math.floor(Y.mn[2]/g);b<=Math.floor(Y.mx[2]/g);b++){var k=a+"_"+b;(H[k]||(H[k]=[])).push(Y)}});
 return function(x,y,z){var C=H[Math.floor(x/g)+"_"+Math.floor(z/g)],d=0.6,i;if(!C)return d;for(i=0;i<C.length;i++)d=Math.min(d,yd(C[i],x,y,z));return d}}
function kutuAl(A,p){p=p||0;var mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];A.forEach(function(Y){for(var k=0;k<3;k++){mn[k]=Math.min(mn[k],Y.mn[k]+0.25-p);mx[k]=Math.max(mx[k],Y.mx[k]-0.25+p)}});return [mn,mx]}
function rs(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
var KZ=0.5,ZO=KZ-0.05,X1=3.5,Z1=2,KOK=[-1.55,0.75,2.55];
/* katman sınırları (dalgalı): yüzey, üst deri–alt deri (parmak gibi girintiler), alt deri–yağ (lopçuklar), yağ–kas */
function yUst(x,z){return 1.5+0.04*(Q.fbm(x*3,1,z*3,2)-0.4)}
function yED(x,z){return 1.27+0.06*Math.sin(x*7.5+0.8*Math.sin(z*3))*Math.cos(z*7.5)}
function yDY(x,z){return -1.12+0.3*(Q.fbm(x*1.6,5,z*1.6,2)-0.38)}
function yYK(x,z){return -2.32+0.1*(Q.fbm(x*1.1,9,z*1.1,2)-0.38)}
function yAlt(){return -3.1}
/* blok + kesit yüzü: KZ düzleminin iki yanında ince bir yarık bırakılır; kesit açılınca yarığın duvarı dokulu gerçek yüz olarak görünür */
function katman(alt,ust){return function(x,y,z){var d=Math.max(Q.kutu(x,y,z,[0,-0.8,0],[X1,2.4,Z1],0.03),y-ust(x,z),alt(x,z)-y);if(d>0.2)return d;
 return Math.max(d,-Math.max(Math.abs(z-KZ)-0.1,Math.abs(x)-X1+0.12,y-1.41,-2.98-y))}}
/* ---- kıllar ---- */
var KIL=[],KY=[];(function(){var i,j,n=0;function ekle(bx,bz,kok){var u=rs(n*3+1),v=rs(n*3+2),w=rs(n*3+3),P=[];n++;
  if(kok)P.push([bx-0.56,-0.5,bz],[bx-0.44,-0.1,bz],[bx-0.25,0.6,bz]);else P.push([bx-0.1,1.15,bz]);
  P.push([bx,1.45,bz],[bx+0.32+0.1*u,2.1+0.1*v,bz+0.1*(w-0.5)],[bx+0.78+0.25*u,2.6+0.2*v,bz+0.25*(w-0.5)],[bx+1.3+0.4*u,2.85+0.3*v,bz+0.4*(w-0.5)]);
  KIL.push(Q.yol(P,kok?function(t){return t<0.45?0.07:0.07*(1-0.62*(t-0.45)/0.55)}:function(t){return 0.062*(1-0.62*t)},false,4))}
 KOK.forEach(function(x){ekle(x+0.47,KZ,true)});
 [-1.75,-1.27,-0.78,-0.28,1.02,1.52].forEach(function(z,r){for(i=0;i<12;i++){var x=-3.3+i*0.54+0.3*(r%2)+0.2*(rs(r*31+i)-0.5),zz=z+0.2*(rs(r*17+i*5)-0.5);if(x>2.6||(x<-2.2&&zz>-0.1&&zz<1.1))continue;ekle(x,zz,false)}});
})();
var kilS=izgara(KIL,0.5);
/* ---- kıl kökü (kesecik ve soğan) ---- */
var KK=KOK.map(function(x){return Q.yol([[x-0.1,-0.66,ZO],[x-0.06,-0.4,ZO],[x+0.03,-0.1,ZO],[x+0.22,0.6,ZO],[x+0.42,1.28,ZO]],function(t){return t<0.22?0.15+0.13*Math.sin(PI*t/0.22):0.15-0.03*t},false,6)});
var kokS=hepsi(KK,0.05);
/* ---- yağ bezi: kıl köküne açılan loplu kesecikler ---- */
function yagBezi(x,y,z){var d=1e9,i;for(i=0;i<3;i++){var c=KOK[i]+0.3;if(Math.abs(x-c-0.3)>0.9)continue;var e=E(x,y,z,[c+0.3,0.55,ZO],[0.2,0.27,0.2]);e=sm(e,E(x,y,z,[c+0.44,0.83,ZO],[0.17,0.17,0.17]),0.06);e=sm(e,E(x,y,z,[c+0.5,0.42,ZO+0.05],[0.16,0.2,0.16]),0.06);e=sm(e,Q.kapsul(x,y,z,[c+0.3,0.85,ZO],[c+0.1,1.0,ZO],0.07),0.05);d=Math.min(d,e)}
 return d<0.3?d+0.035*(Q.fbm(x*9,y*9,z*9,2)-0.4):d}
/* ---- ter bezi: derinde yumak, yukarıda kanal ---- */
var TB=KOK.map(function(x){var P=[],i,c=[x-0.72,-0.5];for(i=0;i<=16;i++){var a=i*1.05,r=0.07+0.016*i;P.push([c[0]+r*Math.cos(a),c[1]+r*0.9*Math.sin(a),ZO+0.07*Math.sin(i*1.9)])}
 P.push([x-0.52,0.1,ZO],[x-0.2,0.7,ZO],[x+0.2,1.12,ZO]);return Q.yol(P,function(t){return t<0.8?0.062:0.045},false,5)});
var terS=hepsi(TB);
/* ---- kıl dikleştiren kas ---- */
var DK=KOK.map(function(x){return Q.yol([[x+0.1,-0.05,ZO],[x+0.55,0.3,ZO],[x+1.0,0.75,ZO],[x+1.28,1.08,ZO]],function(t){return 0.05+0.045*Math.sin(PI*t)},false,5)});
var dikS=hepsi(DK);
/* ---- damarlar: yağ içinde ana damar, alt deri dibinde ve üst deri altında iki ağ, aralarında dikey dallar ve kılcal ilmekler ---- */
var DM=[];(function(){function yatay(y,r,f,g){var P=[],i;for(i=0;i<=10;i++)P.push([-X1+0.2+i*0.66,y+g*Math.sin(i*1.3+f),ZO]);DM.push(Q.yol(P,r,false,5))}
 yatay(-1.85,0.11,2,0.09);yatay(-0.95,0.075,0,0.08);yatay(0.82,0.045,1,0.05);
 [-2.3,-0.4,1.85,3.1].forEach(function(x){DM.push(Q.yol([[x-0.2,-1.85,ZO],[x-0.05,-1.4,ZO],[x,-0.95,ZO]],0.065,false,4));DM.push(Q.yol([[x,-0.95,ZO],[x+0.07,-0.3,ZO],[x-0.04,0.35,ZO],[x+0.04,0.82,ZO]],function(t){return 0.06-0.02*t},false,4))});
 [-2.9,-1.9,-0.9,0.1,0.55,1.55,2.3].forEach(function(x){DM.push(Q.yol([[x-0.06,0.82,ZO],[x-0.05,1.02,ZO],[x,1.12,ZO],[x+0.05,1.02,ZO],[x+0.06,0.82,ZO]],0.03,false,4))})})();
var damS=hepsi(DM,0.03);
/* ---- sinirler: derinden gelen lif, dallar, serbest uçlar ve basınç cisimciği ---- */
var SN=[];[0.32,-3.02].forEach(function(x){SN.push(Q.yol([[x+0.55,-1.6,ZO],[x+0.32,-0.95,ZO],[x+0.3,-0.2,ZO],[x+0.1,0.45,ZO],[x,0.98,ZO]],function(t){return 0.05-0.015*t},false,5));
 SN.push(Q.yol([[x+0.3,-0.2,ZO],[x+0.5,0.25,ZO],[x+0.42,0.7,ZO],[x+0.5,1.05,ZO]],0.03,false,4));SN.push(Q.yol([[x+0.32,-0.95,ZO],[x-0.1,-0.8,ZO],[x-0.4,-1.0,ZO]],0.035,false,4))});
function sinS(x,y,z){var d=1e9,i;for(i=0;i<SN.length;i++)d=Math.min(d,yd(SN[i],x,y,z));[0.32,-3.02].forEach(function(c){d=Math.min(d,K(x,y,z,[c,1.02,ZO],0.085),E(x,y,z,[c-0.48,-1.03,ZO],[0.2,0.14,0.14])+0.012*Math.sin(L(x-c+0.48,(y+1.03)*1.4,(z-ZO)*1.4)*70))});return d}
/* ---- kene ---- */
var KB=[];(function(){var i;for(i=0;i<4;i++)[1,-1].forEach(function(s){var bx=-2.72+i*0.13;KB.push(Q.yol([[bx,1.76,KZ+s*0.28],[bx+0.02+i*0.06-0.12,1.95,KZ+s*0.55],[bx+0.1+i*0.1-0.25,1.56,KZ+s*0.72]],function(t){return 0.04-0.015*t},false,4))})})();
var AGZ=Q.yol([[-2.47,1.68,KZ],[-2.36,1.5,KZ],[-2.3,1.2,KZ],[-2.26,0.85,KZ]],function(t){return 0.07-0.04*t},false,4);
function kene(x,y,z){var q=y-1.86+0.18*(x+2.95),d=E(x,q,z,[-2.95,0,KZ],[0.52,0.3,0.42]);d=sm(d,E(x,y,z,[-2.52,1.72,KZ],[0.16,0.11,0.15]),0.06);
 if(d<0.3)d+=0.015*Math.sin(x*26)*kis((-2.75-x)*4)+0.02*Math.exp(-Math.pow((x+2.72)/0.03,2))*kis(q*20);
 d=Math.min(d,yd(AGZ,x,y,z));for(var i=0;i<KB.length;i++)d=Math.min(d,yd(KB[i],x,y,z));return d}
var KKk=kutuAl(KIL),MA=window.sg3Model;MA("deri",{gercekci:true,ad:"Derinin katmanları",hedef:[0,-0.2,0],uzak:15.5,yaw:0.42,pitch:0.3,kesZ:KZ,h:0.06,ao:0.3,
 bakis:[{ad:"Bütün",yaw:0.42,pitch:0.3},{ad:"Kesit yüzü",yaw:0.12,pitch:0.1,kes:true,uzak:14,hedef:[0,-0.5,0.5]},{ad:"Üstten",yaw:0.3,pitch:1.05}],
 not:"Bir deri parçasına yandan-üstten bakış: üstte kıllı yüzey, altta sırasıyla alt deri, yağ dokusu ve kas. Kesit, bloğun ön kısmını açar; kıl kökleri, bezler, damarlar ve sinirler kesit yüzünde görünür. Katman kalınlıkları ve kılların iriliği anlatım için büyütülmüştür.",
 parca:[
  {ad:"Üst deri",ac:"Derinin en dıştaki ince tabakası. Üstü ölü, sertleşmiş hücrelerden oluşur ve su geçirmez bir örtü gibi mikrobu, suyu ve güneşi dışarıda tutar. İçinde kan damarı yoktur; alttaki alt deriye parmak gibi girintilerle kenetlenir ve oradan beslenir.",kes:1,et:[3.52,1.43,-0.6],
   kutu:[[-X1,1.15,-Z1],[X1,1.56,Z1]],h:0.045,sdf:katman(yED,yUst),renk:"#a57c6b",ogret:"#8d6e63",doku:"tanecik",olcek:9,derin:.14,puruz:.4,islak:.35,gecis:.3,kesRenk:"#8f6657"},
  {ad:"Alt deri",ac:"Derinin kalın ve sağlam ana tabakası; işlenince kösele olan kısım. Sık örülü bağ dokusu liflerinden oluşur. Kan damarları, sinirler, kıl kökleri ve bezler buradadır.",kes:1,et:[3.52,0.1,-0.6],
   kutu:[[-X1,-1.4,-Z1],[X1,1.36,Z1]],h:0.06,sdf:katman(yDY,yED),renk:"#dc9d93",ogret:"#f4a261",doku:"tanecik",olcek:3,derin:.1,puruz:.5,islak:.3,gecis:.6,benek:.35,kesRenk:"#dba096"},
  {ad:"Deri altı yağ dokusu",ac:"Deriyi alttaki kasa gevşekçe bağlayan yağlı tabaka; yağ, ince zarlarla ayrılmış lopçuklar halindedir. Isıyı tutar, darbeyi yumuşatır ve enerji deposudur. Derinin el ile kaldırılabilmesi bu gevşek tabaka sayesindedir.",kes:1,et:[3.52,-1.75,-0.6],
   kutu:[[-X1,-2.45,-Z1],[X1,-0.9,Z1]],h:0.06,sdf:katman(yYK,yDY),renk:"#ecd27f",ogret:"#ffe066",doku:"yag",olcek:8,derin:.3,puruz:.32,islak:.55,gecis:.7,kesRenk:"#e6ca74"},
  {ad:"Kas",ac:"Derinin ve yağ tabakasının altındaki et. Deri, aradaki yağlı tabaka sayesinde kasın üzerinde gevşekçe kayar. Sığırda derinin hemen altında ince bir deri kası da vardır; hayvan sineği kovmak için derisini bununla titretir.",kes:1,et:[3.52,-2.75,-0.6],
   kutu:[[-X1,-3.13,-Z1],[X1,-2.2,Z1]],h:0.06,sdf:katman(yAlt,yYK),renk:"#a8433d",ogret:"#c44536",doku:"kas",olcek:5,derin:.28,puruz:.4,yon:[1,0,0.15],islak:.45,kesRenk:"#9c3d37"},
  {ad:"Kıl",ac:"Kıl, alt derinin içine gömülü bir kesecikten (kıl kökü) çıkar ve dipteki soğandan uzar. Kıllar deriden eğik çıkar ve hep aynı yöne yatar; yağmur suyu bu sayede akıp gider. Kıl örtüsü soğuktan, güneşten, yağmurdan ve sinekten korur.",kes:1,kz:KZ+0.3,et:[2.05,2.72,0.5],
   kutu:KKk,h:0.026,sdf:kilS,renk:"#7a4f33",ogret:"#6d4c41",doku:"duz",puruz:.3,islak:.25,kadife:.7,gecis:.2,kesRenk:"#6b452d"},
  {ad:"Kene (ısırık derinliği)",ac:"Kene ağız parçalarını üst deriden geçirip alt deriye saplar ve oradaki ince damarlardan sızan kanı emer. Kan emen sinekler de aynı derinliğe ulaşır; kan paraziti hastalıkları bu yolla bulaşır.",et:[-3.05,2.2,0.5],
   kutu:[[-3.6,0.75,-0.35],[-2.1,2.3,1.35]],h:0.022,sdf:kene,renk:"#5b3a26",ogret:"#3a3a3a",doku:"parlak",olcek:8,derin:.15,puruz:.25},
  {ad:"Kıl kökü",ac:"Kılın alt derinin içine gömülü olduğu kesecik. Kıl, bu keseciğin dibindeki soğandan uzar; soğanı küçük damarlar besler. Yağ bezi ve ter bezinin kanalı buraya açılır.",ic:1,et:[0.9,0.35,0.6],
   kutu:kutuAl(KK),h:0.03,sdf:kokS,renk:"#b9686c",ogret:"#e76f51",doku:"tanecik",olcek:9,derin:.2,puruz:.4},
  {ad:"Yağ bezi",ac:"Kıl köküne açılan, küçük loplardan oluşan bez. Salgıladığı yağ kılı ve deriyi yumuşak, parlak ve su itici tutar.",ic:1,et:[1.52,0.85,0.62],
   kutu:[[-1.2,0.1,ZO-0.3],[3.6,1.15,ZO+0.35]],h:0.028,sdf:yagBezi,renk:"#efdca4",ogret:"#ffd166",doku:"yag",olcek:16,derin:.3,puruz:.3,islak:.6},
  {ad:"Ter bezi",ac:"Alt derinin derininde yumak gibi kıvrılmış bir boru. Sığırda her kıl kökünün yanında bir ter bezi bulunur ve kanalı kıl kökünün ağzına açılır. Terin buharlaşması vücudu serinletir.",ic:1,et:[0.03,-0.5,0.62],
   kutu:kutuAl(TB),h:0.022,sdf:terS,renk:"#7fa6c9",ogret:"#3d85c6",doku:"duz",puruz:.3},
  {ad:"Kıl dikleştiren kas",ac:"Kıl kökünü üst deriye bağlayan incecik kas. Soğukta ya da korkuda kasılır, kılı dikleştirir; kabaran kıl örtüsü daha çok hava tutar ve ısıyı korur.",ic:1,et:[-1.0,0.3,0.55],
   kutu:kutuAl(DK),h:0.025,sdf:dikS,renk:"#b5524c",ogret:"#9b5de5",doku:"kas",olcek:14,derin:.3,puruz:.4},
  {ad:"Kan damarları",ac:"Yağ tabakasındaki ana damarlardan çıkıp alt deride iki kat ağ yapan damarlar; en ince ilmekleri üst derinin hemen altına kadar uzanır. Deriyi besler; sıcakta genişleyip ısı atar, soğukta daralıp ısıyı içeride tutar.",ic:1,et:[-0.4,-0.9,0.56],
   kutu:kutuAl(DM),h:0.028,sdf:damS,renk:"#b3262b",ogret:"#d62828",doku:"duz",puruz:.22,islak:.7},
  {ad:"Sinir ucu",ac:"Dokunma, basınç, sıcak-soğuk ve ağrıyı algılayan uçlar; ince dallar üst derinin altına kadar çıkar, derindeki yuvarlak cisimcik basıncı ve titreşimi algılar. Sineği kovmak için deriyi titretme, kaşınma ve ağrıdan kaçınma bu uçlarla başlar.",ic:1,et:[0.32,1.08,0.55],
   kutu:[[-3.6,-1.7,ZO-0.25],[1.0,1.15,ZO+0.25]],h:0.022,sdf:sinS,renk:"#e9cf5c",ogret:"#f6d743",doku:"duz",puruz:.35}
 ]});
})();

/* --- eklem (gerçekçi) --- */
/* Eklemin yapısı — gerçekçi model: menteşe tipi bir bacak eklemi (iki makaralı üst kemik ucu, çukur yüzlü alt kemik ucu). Eksenler: +y yukarı, +z izleyiciye (ön), x yanlar. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,F=Q.fbm;
function kl(t){return t<0?0:t>1?1:t}
function ss(a,b,x){var t=kl((x-a)/(b-a));return t*t*(3-2*t)}
/* kemik yüzeyi: ince pürüz ve damar delikleri (uçlarda daha belirgin) */
function goz(d,x,y,z,g){if(d>0.25)return d;var n=F(x*8,y*8,z*8,2);return d+g*(F(x*2.5,y*2.5,z*2.5,2)-0.5)+0.03*ss(0.64,0.74,n)}
/* üst kemiğin iki makarası (lokma) */
function lokma(x,y,z,s){return sm(E(x,y,z,[0.56,0.58,0],[0.6+s,0.68+s,0.86+s]),E(x,y,z,[-0.56,0.58,0],[0.6+s,0.68+s,0.86+s]),0.1)}
/* üst kemik: hafif eğri gövde, aşağı doğru yayvanlaşan uç, iki yan çıkıntı, gövdede kas pürtüğü */
function ust0(x,y,z){var t=kl((y-1.4)/3.5),xs=x-0.16*Math.sin(t*Math.PI),zs=z+0.12*t*t,d=lokma(x,y,z,0);
 d=sm(d,E(x,y,z,[0,1.22,-0.02],[0.98,0.7,0.66]),0.3);
 d=sm(d,K(x,y,z,[1.14,1.12,-0.08],0.3),0.16);d=sm(d,K(x,y,z,[-1.16,1.1,-0.08],0.35),0.16);          /* yan çıkıntılar: bağların tutunduğu yer */
 d=sm(d,Q.koni(xs,y,zs,[0,1.7,0],[0,5.6,0],0.5,0.45),0.4);                                          /* gövde */
 d=sm(d,Q.kapsul(x,y,z,[1.12,1.25,-0.1],[0.52,2.5,-0.05],0.13),0.35);d=sm(d,Q.kapsul(x,y,z,[-1.14,1.25,-0.1],[-0.42,2.6,-0.05],0.14),0.35); /* uca inen kenar sırtları */
 d=sm(d,E(xs,y,zs,[0.42,3.45,0.22],[0.2,0.6,0.2]),0.22);                                            /* kas pürtüğü */
 d=sm(d,Q.kapsul(xs,y,zs,[0.2,2.3,-0.44],[0.05,4.9,-0.44],0.1),0.35);                                /* arka kenar çizgisi */
 d=sx(d,-K(x,y,z,[0,1.32,0.86],0.36),0.15);                                                         /* ön çukur */
 d=sx(d,y-4.9,0.03);return d<0.4?d+0.07*(F(x*0.9+3,y*0.7,z*0.9,2)-0.5):d}
function ust(x,y,z){return goz(ust0(x,y,z),x,y,z,0.02+0.02*ss(2.2,1.2,y))}
/* alt kemik: üstte tabla, önde-yanda kirişin yapıştığı iri pürtük, ondan aşağı inen keskin ön kenar (gövde üç köşeli) */
function alt0(x,y,z){var t=kl((-1.4-y)/3.5),xs=x+0.1*Math.sin(t*Math.PI),d=E(x,y,z,[0,-0.72,0],[1.24,0.46,0.95]);
 d=sm(d,E(x,y,z,[0,-1.3,0],[0.88,0.7,0.72]),0.35);d=sm(d,Q.koni(xs,y,z,[0,-1.8,0],[0,-5.6,0],0.45,0.42),0.4);
 d=sm(d,E(x,y,z,[-0.5,-2.1,0.3],[0.3,0.6,0.3]),0.5);                                             /* kiriş pürtüğü */
 d=sm(d,Q.kapsul(xs,y,z,[-0.45,-2.4,0.38],[-0.08,-4.8,0.4],0.12),0.35);                             /* ön kenar */
 d=sm(d,Q.kapsul(xs,y,z,[0.38,-2.0,-0.3],[0.3,-4.8,-0.28],0.12),0.38);
 d=sm(d,K(x,y,z,[1.12,-0.98,-0.1],0.22),0.18);                                                      /* yan bağ çıkıntısı */
 d=sx(d,-lokma(x,y,z,0.27),0.06);                                                                   /* makaraların oturduğu iki çukur; arada sırt kalır */
 d=sx(d,-4.9-y,0.03);return d<0.4?d+0.07*(F(x*0.9+7,y*0.7,z*0.9,2)-0.5):d}
function alt(x,y,z){return goz(alt0(x,y,z),x,y,z,0.02+0.02*ss(-2.2,-1.2,y))}
/* kabuk kalınlığı: gövdede kalın sıkı kemik, uçlarda ince */
function kab(y){var a=Math.abs(y);return 0.07+0.1*ss(1.6,2.4,a)}
function ustK(x,y,z){var d=ust(x,y,z);return Math.max(d,-(d+kab(y)*Q.kat))}
function altK(x,y,z){var d=alt(x,y,z);return Math.max(d,-(d+kab(y)*Q.kat))}
function ikisi(x,y,z){return y>0.2?ust(x,y,z):alt(x,y,z)}
function disK(x,y,z){return -Math.min(ust0(x,y,z),alt0(x,y,z))}
/* süngerimsi uç: kesit yüzü gerçek yüzeydir; gözenekler (kırmızı ilik) çukur, kemik kirişçikleri kabarık */
function gozenek(x,y){return ss(0.36,0.44,F(x*16+0.37,y*16+0.21,3.3,2))}
function sunger(x,y,z){var a=Math.abs(y),d=sx(ikisi(x,y,z)+kab(y)*Q.kat+0.03,a-2.15-0.12*F(x*3,y,z*3,2),0.05);return Math.max(d,z+0.015+0.07*gozenek(x,y))}
function sungerIc(x,y,z){return z>-0.12&&gozenek(x,y)>0.45}
function ilik(x,y,z){var a=Math.abs(y);return sx(sx(ikisi(x,y,z)+kab(y)*Q.kat+0.03,2.15+0.12*F(x*3,y,z*3,2)-a,0.05),a-4.82,0.02)}
function buyume(x,y,z){var yg=y>0?1.72+0.07*Math.sin(x*4.5):-1.5-0.06*Math.sin(x*4.5+1);return Math.max(ikisi(x,y,z)+kab(y)*Q.kat+0.06,Math.abs(y-yg)-0.05*Q.kat,Math.abs(z+0.16)-0.2)}
function kikirdak(x,y,z){var u=sx(lokma(x,y,z,0.11),y-0.78,0.08),a=alt0(x,y,z),v=sx(sx(a-0.11,-0.9-y,0.06),E(x,y,z,[0,-0.55,0],[1.2,0.6,0.92]),0.05);return Math.max(Math.min(u,v),disK(x,y,z)-0.22)}
/* kapsül: yalnız eklem aralığını saran ince kılıf; eklem yüzlerinin hemen kenarına yapışır, yan çıkıntılar dışarıda kalır */
function kapD(x,y,z){var a=Math.abs(y-0.02),d=sm(ust0(x,y,z),alt0(x,y,z),1.3)-(0.13+0.05*ss(0.98,0.45,a));d=sx(d,a-1.04,0.16);return d<0.3?d+0.02*(F(x*2.2,y*1.2,z*2.2,2)-0.5):d}
function kapsul(x,y,z){return Math.max(Q.duvar(kapD(x,y,z),0.065),disK(x,y,z)+0.012)}
function zar(x,y,z){return Math.max(Q.duvar(kapD(x,y,z)+0.07*Q.kat,0.035),disK(x,y,z)+0.012)}
function sivi(x,y,z){return Math.max(disK(x,y,z)+0.02,sx(kapD(x,y,z)+0.11*Q.kat,Math.abs(y-0.02)-0.9,0.08))}
/* yan bağlar: yassı, lifli şeritler (yan yana ince lif demetleri) */
var BG=[1,-1].map(function(s){return Q.yol([[1.38*s,1.2,-0.08],[1.5*s,0.6,-0.06],[1.52*s,0.0,-0.05],[1.46*s,-0.55,-0.06],[1.24*s,-1.12,-0.08]],0.062,false,6)});
function baglar(x,y,z){var i=x>0?0:1,Y=BG[i];if(x*(i?-1:1)<Y.mn[0]*(i?-1:1)-9)return 1;var d=1e9,j,w=0.2+0.1*Math.abs(y+0.0)/1.2;
 if(y<Y.mn[1]+0.02||y>Y.mx[1]-0.02||z<Y.mn[2]-0.1||z>Y.mx[2]+0.1||x<Y.mn[0]+0.02||x>Y.mx[0]-0.02)return 0.25;
 for(j=-2;j<=2;j++)d=Math.min(d,Q.yolD(Y,x,y,z-j*0.085));return d}
/* kas: iğ biçimli gövde; üstte kemiğe yapışır, altta kirişe incelir; boyuna lif demetleri */
var KS=Q.yol([[-0.5,4.75,-0.3],[-1.2,4.25,-0.2],[-1.75,3.4,-0.05],[-1.9,2.5,0],[-1.86,1.7,0.02]],function(t){return 0.1+0.6*Math.pow(Math.sin(Math.PI*Math.pow(t,0.85)),0.9)},false,12);
function kas(x,y,z){if(x<KS.mn[0]+0.05||x>KS.mx[0]-0.05||y<KS.mn[1]+0.05||y>KS.mx[1]-0.05||z<KS.mn[2]+0.05||z>KS.mx[2]-0.05)return 0.2;var d=Q.yolD(KS,x,y,z);
 return d<0.25?d+0.022*Math.sin(Math.atan2(z+0.05,x+1.72)*11+1.5*F(x,y*0.4,z,2))+0.03*(F(x*1.6,y*1.6,z*1.6,2)-0.5):d}
var KI=Q.yol([[-1.87,1.95,0.02],[-1.86,1.3,0.05],[-1.83,0.4,0.12],[-1.7,-0.5,0.2],[-1.35,-1.25,0.28],[-0.95,-1.75,0.32],[-0.45,-2.12,0.3]],function(t){return t>0.8?0.11-0.25*(t-0.8):0.11},false,8);
function kiris(x,y,z){return Q.yolD(KI,x,y,z)}
var BK="#eadfc5";
window.sg3Model("eklem",{gercekci:true,ad:"Eklemin yapısı",hedef:[-0.25,0,0],uzak:14.5,yaw:0.5,pitch:0.14,kesZ:0,h:0.04,ao:0.1,
 bakis:[{ad:"Önden",yaw:0.5,pitch:0.14},{ad:"Yandan",yaw:1.45,pitch:0.1},{ad:"İçi",yaw:0.14,pitch:0.03,kes:true,uzak:9.5,hedef:[-0.1,0.1,0]}],
 not:"Menteşe gibi çalışan bir bacak eklemine önden bakış: üst kemik üstte, alt kemik altta, eklem ortada; kas ve kirişi soldadır. İçi bakışı eklemi ve kemikleri ortadan açar: kıkırdak, eklem sıvısı, iç zar, süngerimsi kemik ucu, ilik ve büyüme kıkırdağı görünür.",
 parca:[
 {ad:"Üst kemik",ac:"Eklemi oluşturan iki kemikten üstteki. Ucu genişleyerek iki yuvarlak makara (lokma) oluşturur; bunlar alt kemiğin çukurlarına oturur. Yanlardaki pürüzlü çıkıntılara bağlar tutunur. Boru biçimli gövdesinin kabuğu kalın ve serttir, içinde kemik iliği bulunur.",kes:1,et:[0.25,3.9,0.45],
  kutu:[[-1.6,-0.15,-1.0],[1.55,4.95,1.0]],h:0.038,sdf:ustK,icMi:function(x,y,z){return ust(x,y,z)<-0.03},renk:BK,ogret:"#e8e0c8",doku:"kemik",olcek:8,derin:.6,puruz:.55,renk2:"#d2a591",doku2:"tanecik",olcek2:14,derin2:.5,kesRenk:"#f1e9d4"},
 {ad:"Alt kemik",ac:"Eklemi oluşturan iki kemikten alttaki. Genişlemiş üst ucunda iki sığ çukur ve aralarında bir sırt vardır; üst kemiğin makaraları buraya oturur, aradaki kıkırdak ve sıvı sayesinde sürtünmeden kayarlar. Önündeki iri pürtüğe kiriş yapışır.",kes:1,et:[0.3,-3.6,0.42],
  kutu:[[-1.45,-4.95,-1.05],[1.45,-0.2,1.05]],h:0.038,sdf:altK,icMi:function(x,y,z){return alt(x,y,z)<-0.03},renk:"#e6dabd",ogret:"#d8c27a",doku:"kemik",olcek:8,derin:.6,puruz:.55,renk2:"#d2a591",doku2:"tanecik",olcek2:14,derin2:.5,kesRenk:"#f1e9d4"},
 {ad:"Eklem kapsülü",ac:"Eklemi dıştan torba gibi saran ince ama sağlam, lifli kılıf. Eklem yüzlerinin hemen kenarında kemiğe yapışır; kemik uçlarını bir arada tutar ve eklem sıvısının dışarı sızmasını önler.",kes:1,et:[0.3,0.05,1.12],
  kutu:[[-1.55,-1.25,-1.25],[1.55,1.3,1.25]],h:0.03,sdf:kapsul,renk:"#efe3d8",ogret:"#c9b79c",doku:"kas",yon:[0,1,0],olcek:6,derin:.12,puruz:.22,islak:.75,gecis:.7,benek:.15,kesRenk:"#ecdccf"},
 {ad:"Yan bağlar",ac:"Kemiği kemiğe bağlayan sert, az esneyen yassı lif şeritleri. Eklemin iki yanında, üst kemiğin yan çıkıntısından alt kemiğe uzanır; eklemin yanlara açılmasını ve ters yöne bükülmesini engeller.",et:[1.57,0.0,-0.05],
  kutu:[[-1.7,-1.25,-0.5],[1.7,1.35,0.4]],h:0.024,hEnCok:0.03,sdf:baglar,renk:"#f3eee2",ogret:"#6c8ebf",doku:"kas",yon:[0,1,0],olcek:7,derin:.35,puruz:.3,islak:.5,benek:.1},
 {ad:"Kas",ac:"Kasılıp kısalarak hareketi üreten et. Üst ucu kemiğe yapışır; iğ biçimli gövdesi eklemin üstünde durur, gücünü ucundaki kirişle karşı kemiğe aktarır.",et:[-2.2,3.2,0.38],
  kutu:[[-2.7,1.55,-0.85],[-0.3,4.95,0.75]],h:0.038,sdf:kas,renk:"#a3413c",ogret:"#c44536",doku:"kas",olcek:5,derin:.5,puruz:.33,islak:.5,yonF:function(x,y,z){var t=kl((4.6-y)/2.8);return [-0.38+0.34*t,-1,0]}},
 {ad:"Kiriş (tendon)",ac:"Kası kemiğe bağlayan ip gibi sağlam, parlak beyaz bölüm. Eklemin üzerinden geçip alt kemikteki pürtüğe yapışır. Kas kasıldığında kirişi çeker, kiriş de kemiği oynatır; eklem böyle bükülür ya da açılır.",et:[-1.83,0.4,0.24],
  kutu:[[-2.05,-2.2,-0.15],[-0.4,2.1,0.55]],h:0.026,sdf:kiris,renk:"#f3efe6",ogret:"#f2a541",doku:"kas",yon:[0,1,0],olcek:8,derin:.25,puruz:.2,islak:.7,benek:.1},
 {ad:"Kemik uçlarının içi",ac:"Eklemi oluşturan kemiklerin genişlemiş uçlarının içi sünger gibi gözeneklidir: ince kemik kirişçikleri bir ağ oluşturur, gözeneklerin arası kırmızı ilikle doludur. Bu yapı hem hafiftir hem de darbeyi yayar.",ic:1,et:[0.5,1.25,-0.02],
  kutu:[[-1.4,-2.35,-0.95],[1.4,2.35,0.05]],h:0.024,hEnCok:0.032,sdf:sunger,icMi:sungerIc,renk:"#ecdfc6",ogret:"#e07a5f",doku:"tanecik",olcek:12,derin:.4,puruz:.5,renk2:"#8f3a33",doku2:"duz",puruz2:.4},
 {ad:"Eklem kıkırdağı",ac:"Kemik uçlarını kaplayan kaygan, parlak ve esnek tabaka. Kemiklerin birbirine sürtünmeden kaymasını sağlar. Damarı ve siniri yoktur; bu yüzden aşınınca kendini çok zor onarır.",ic:1,kes:1,et:[-0.56,-0.13,0.0],
  kutu:[[-1.35,-1.0,-1.05],[1.35,0.9,1.05]],h:0.034,sdf:kikirdak,renk:"#dfe8ea",ogret:"#9fd3e6",doku:"parlak",olcek:3,derin:.06,puruz:.2,kesRenk:"#dbe9ee"},
 {ad:"Eklem boşluğu ve sıvısı",ac:"Kıkırdakların çevresindeki dar boşluk ve onu dolduran yumurta akı kıvamındaki berrak, sarımsı sıvı. Eklemi yağlar ve kıkırdağı besler. Sağlıklı eklemde azdır; iltihapta çoğalır, bulanır.",ic:1,kes:1,et:[1.2,0.0,0.0],
  kutu:[[-1.4,-1.0,-1.1],[1.4,1.05,1.1]],h:0.034,sdf:sivi,renk:"#e6d488",ogret:"#f6d55c",doku:"parlak",olcek:2,derin:.05,puruz:.18,kesRenk:"#ecdc94"},
 {ad:"İç zar",ac:"Kapsülün iç yüzünü döşeyen ince, damarlı zar. Eklem sıvısını bu zar üretir. İltihaplanınca kalınlaşır, fazla sıvı yapar ve eklem şişer.",ic:1,kes:1,et:[-1.26,0.35,0.0],
  kutu:[[-1.45,-1.15,-1.15],[1.45,1.2,1.15]],h:0.036,sdf:zar,renk:"#c4525c",ogret:"#ff6f91",doku:"villus",olcek:14,derin:.6,puruz:.4,kesRenk:"#c4525c"},
 {ad:"Kemik iliği",ac:"Kemiğin iç boşluğunu dolduran yumuşak doku. Kan hücreleri burada üretilir. Genç hayvanda kırmızıdır, yaşla birlikte uzun kemiklerin gövdesinde yağlı sarı iliğe döner.",ic:1,kes:1,et:[-0.1,3.3,0.0],
  kutu:[[-0.75,-4.85,-0.7],[0.75,4.85,0.6]],h:0.05,sdf:ilik,renk:"#e0b866",ogret:"#f2a541",doku:"yag",olcek:6,derin:.4,puruz:.35,kesRenk:"#e3bd70"},
 {ad:"Büyüme kıkırdağı (buzağıda)",ac:"Genç hayvanda kemik ucu ile gövdesi arasındaki dalgalı kıkırdak şerit. Kemik buradan uzar. Hayvan erginleşince kemikleşip kapanır ve boy uzaması durur.",ic:1,et:[0.6,1.7,0.05],
  kutu:[[-1.2,-1.75,-0.4],[1.2,1.95,0.08]],h:0.024,hEnCok:0.03,sdf:buyume,renk:"#cfe3ec",ogret:"#3d85c6",doku:"duz",puruz:.3}
 ]});
})();

/* ---- yeni doğan buzağıda göbek ve bağlantıları: kordon, göbek halkası, karaciğere giden toplardamar, iki atardamar, idrar kesesine giden urakus ---- */
/* Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,PI=Math.PI;
function sinirsiz(Y){Y.mn=[-1e9,-1e9,-1e9];Y.mx=[1e9,1e9,1e9];return Y}
function yz(f,p,v){var n,l=Q.L(v[0],v[1],v[2]),q=p.slice();for(n=0;n<90;n++){var d=f(q[0],q[1],q[2]);if(d<0.01)break;q[0]+=v[0]/l*d*0.7;q[1]+=v[1]/l*d*0.7;q[2]+=v[2]/l*d*0.7}return [Math.round(q[0]*100)/100,Math.round(q[1]*100)/100,Math.round(q[2]*100)/100]}
/* karın duvarı: tekne gibi kıvrık karın tabanı; ortasında göbek deliği, dışta kordonun dibini saran deri yakası */
function orta(x,z){return -2.2+0.05*z*z+0.012*x*x}
function duvar0(x,y,z){var d=Math.abs(y-orta(x,z))-0.13;d=sx(d,Q.kutu(x,0,z,[-0.1,0,0],[4.85,9,2.45],0.5),0.08);return d}
function duvar(x,y,z){var d=duvar0(x,y,z);if(d>0.6)return d;var r=Q.L(x,0,z);
 d=sm(d,Math.max(r-0.8+0.5*Math.max(0,-2.2-y),y+2.2,-2.85-y),0.2);                 /* deri yakası */
 d=sx(d,-(r-0.58),0.06);return d+0.02*(Q.fbm(x*2,y*2,z*2,2)-0.5)}
/* kordon: aşağı doğru incelen, burgulu; içindeki damarlar kılıfın altından kabarır, ucu kopuk ve saçaklı */
function kor0(x,y,z){var t=Math.max(0,Math.min(1,(-1.8-y)/2.65)),cx=0.2*t*t,r=0.55-0.27*t,u=x-cx,q=Math.sqrt(u*u+z*z),a=Math.atan2(z,u),k=Math.min(1,t*3);
 var d=q-r-k*(0.045*Math.cos(2*a+4.5*y)+0.025*Math.cos(4*a+9*y+1))-0.03*(Q.fbm(x*4,y*3,z*4,2)-0.5);d=sx(d,y+1.62,0.1);d=sx(d,-4.45-y+0.12*Math.sin(a*3+1)+0.08*Math.sin(a*7),0.05);return d*0.75}
function kordon(x,y,z){return Q.duvar(kor0(x,y,z),0.065)}
/* göbek halkası: deliği çeviren sert bağ dokusu halkası; öne ve arkaya karın orta çizgisi (ak çizgi) olarak uzanır */
function halka(x,y,z){var r=Q.L(x*0.92,0,z),q=r-0.74,d=Math.sqrt(q*q+(y+2.05)*(y+2.05))-0.13;
 d=sm(d,Math.max(Math.abs(y-orta(x,z)-0.13)-0.05,r-1.05,0.6-r),0.12);                                           /* halkadan duvara yayılan yassı lif tabakası */
 d=sm(d,Math.max(Math.abs(y-orta(x,z)-0.13)-0.045,Math.abs(z)-0.11+0.02*Math.abs(x),Math.abs(x)-3.6,0.6-r),0.1);  /* ak çizgi */
 return d+0.025*(Q.fbm(x*5,y*5,z*5,2)-0.5)}
/* karaciğer: mercek gibi yassı; ön yüzü diyaframa uygun bombeli, üst kenarı kalın, alt kenarı keskin ve çentikli */
var KD=Q.don([0,0,-0.2],[-3.75,0.5,-0.1]);
function kc(x,y,z){var q=KD(x,y,z),u=q[0],v=q[1],w=q[2],d=sx(E(u,v,w,[-1.15,0.5,-0.1],[3.1,3.1,3.7]),E(u,v,w,[-6.9,0.5,-0.1],[3.6,3.6,4.3]),0.1);if(d>0.5)return d;
 d=sm(d,E(u,v,w,[-3.7,1.85,-0.4],[0.5,0.42,1.3]),0.35);                               /* kalın üst kenar */
 d=sx(d,-K(u,v,w,[-2.2,0.25,0.35],1.2),0.3);                                          /* iç organlara bakan yüzdeki çukur */
 d=sm(d,E(u,v,w,[-3.2,1.45,-1.0],[0.4,0.45,0.55]),0.25);                              /* kuyruklu lop */
 d=sx(d,-Q.kapsul(u,v,w,[-3.75,-1.5,0.27],[-3.72,-0.72,0.22],0.17),0.1);              /* göbek toplardamarının girdiği çentik */
 d=sx(d,-Q.kapsul(u,v,w,[-3.75,-1.5,-0.86],[-3.72,-0.95,-0.86],0.12),0.1);            /* safra kesesi çukuru */
 d=sx(d,-Q.kapsul(u,v,w,[-3.75,-1.3,1.15],[-3.72,-0.95,1.1],0.07),0.08);
 return d+0.03*(Q.fbm(x*1.8,y*1.8,z*1.8,2)-0.5)+0.008*(Q.fbm(x*7,y*7,z*7,2)-0.5)}
function safra(x,y,z){return Q.yolD(SF,x,y,z)}
var SF=sinirsiz(Q.yol([[-3.48,-0.35,-0.86],[-3.5,-0.9,-0.87],[-3.52,-1.42,-0.88]],function(t){return 0.07+0.15*Math.sin(Math.min(1,t*1.15)*PI*0.5)},false,5));
/* damarlar ve urakus */
var TD=sinirsiz(Q.yol([[-0.1,-2.05,0],[-0.5,-1.62,0.02],[-1.3,-1.3,0.08],[-2.2,-1.12,0.18],[-3.0,-1.02,0.24],[-3.45,-0.85,0.22],[-3.72,-0.35,0.16]],function(t){return 0.185-0.03*t},false,6));
var AT=[1,-1].map(function(s){return sinirsiz(Q.yol([[0.12,-2.05,0.1*s],[0.6,-1.72,0.42*s],[1.5,-1.42,0.84*s],[2.7,-1.0,0.97*s],[3.4,-0.45,0.84*s],[3.78,0.1,0.66*s],[3.86,0.45,0.54*s]],0.115,false,6))});
var UR=sinirsiz(Q.yol([[0.03,-2.05,0],[0.42,-1.68,0],[0.9,-1.42,0],[1.4,-1.26,0]],function(t){return 0.075+0.03*t*t},false,6));
var AO=sinirsiz(Q.yol([[-1.3,1.3,0],[0.5,1.38,0],[1.9,1.36,0],[2.75,1.25,0]],function(t){return 0.2-0.035*t},false,5));
var IK=[1,-1].map(function(s){return sinirsiz(Q.yol([[2.65,1.25,0.05*s],[3.3,0.95,0.3*s],[3.8,0.5,0.52*s],[4.1,0.0,0.62*s]],function(t){return 0.13-0.04*t},false,5))});
var DK=[1,-1].map(function(s){return sinirsiz(Q.yol([[2.4,1.3,0.1*s],[3.0,1.05,0.7*s],[3.4,0.55,1.2*s],[3.55,0.0,1.45*s]],function(t){return 0.14-0.04*t},false,5))});
function ven(x,y,z){var d=Q.yolD(TD,x,y,z);return d<0.3?d+0.02*(Q.fbm(x*4,y*4,z*4,2)-0.5):d}
function art(x,y,z){return Math.min(Q.yolD(AT[0],x,y,z),Q.yolD(AT[1],x,y,z))}
function ura(x,y,z){return Q.yolD(UR,x,y,z)}
/* kesik uçlarda damar boşluğu ve duvar kalınlığı görünür */
var UC=[[[-1.6,1.29,0],[-1.05,1.32,0],0.125],[[3.98,0.2,0.58],[4.2,-0.15,0.65],0.05],[[3.98,0.2,-0.58],[4.2,-0.15,-0.65],0.05],[[3.47,0.25,1.35],[3.6,-0.15,1.5],0.058],[[3.47,0.25,-1.35],[3.6,-0.15,-1.5],0.058]].map(function(q){var Y=sinirsiz(Q.yol([q[0],q[1]],q[2],false,1));return Y});
function bosluk(x,y,z){var d=1e9,j;for(j=0;j<UC.length;j++)d=Math.min(d,Q.yolD(UC[j],x,y,z));return d}
function aort(x,y,z){var d=Math.max(Q.yolD(AO,x,y,z),-1.3-x);d=sm(d,Math.max(Math.min(Q.yolD(IK[0],x,y,z),Q.yolD(IK[1],x,y,z)),-0.02-y),0.12);d=sm(d,Math.max(Math.min(Q.yolD(DK[0],x,y,z),Q.yolD(DK[1],x,y,z)),-0.02-y),0.12);return sx(d,-bosluk(x,y,z),0.02)}
/* idrar kesesi: armut biçimli; sivri tepesi göbeğe bakar, boynu geride */
var KS=sinirsiz(Q.yol([[1.3,-1.28,0],[1.9,-1.1,0],[2.7,-0.9,0],[3.3,-0.76,0],[3.8,-0.7,0],[4.25,-0.74,0]],function(t){return t<0.72?0.1+0.64*Math.pow(Math.sin(Math.min(1,t/0.72)*PI),0.6):0.1+0.07*Math.max(0,1-(t-0.72)*8)+0.06},false,8));
function kese0(x,y,z){var d=Q.yolD(KS,x,y,z,0.08);return d<0.4?d+0.04*(Q.fbm(x*2,y*2,z*2,2)-0.5):d}
function kese(x,y,z){return Q.duvar(kese0(x,y,z),0.07)}
function idrar(x,y,z){return sx(sx(kese0(x,y,z)+0.07*Q.kat+0.03,x-3.45,0.1),y+0.62-0.02*Math.sin(x*5),0.03)}
/* kordonun içindekiler: iki toplardamar, iki atardamar, ortada urakus */
var KI=[[-0.19,0.12,0.08],[-0.19,-0.12,0.08],[0.17,0.14,0.06],[0.17,-0.14,0.06],[0.0,0.0,0.04]].map(function(q){return sinirsiz(Q.yol([[q[0]*1.25,-1.9,q[1]*1.25],[q[0]*1.15+0.03,-2.7,q[1]*1.15],[q[0]*0.95+0.09,-3.5,q[1]*0.95],[q[0]*0.75+0.18,-4.32,q[1]*0.75]],q[2],false,4))});
function icD(x,y,z){var d=1e9,j;for(j=0;j<5;j++)d=Math.min(d,Q.yolD(KI[j],x,y,z));return d}

window.sg3Model("gobek",{gercekci:true,ad:"Göbek ve bağlantıları (buzağı)",hedef:[0.0,-1.2,0],uzak:18,yaw:0.45,pitch:0.27,kesZ:0,h:0.045,ao:0.3,
 bakis:[{ad:"İçten",yaw:0.45,pitch:0.27},{ad:"Dıştan (alttan)",yaw:0.5,pitch:-0.55,uzak:13,hedef:[0,-2.6,0]},{ad:"İçi",yaw:0.3,pitch:0.1,uzak:12.5,hedef:[0.3,-1.9,0],kes:true}],
 not:"Buzağının sol yanından bakış: baş taraf solda. Alttaki kıllı levha karın duvarı, ondan aşağı sarkan parça göbek kordonudur; öndeki koyu organ karaciğer, arkadaki kese idrar kesesidir. Göbekten karın içine üç yol girer: öne, karaciğere giden toplardamar; geriye giden iki atardamar; idrar kesesine giden urakus. Göbek iltihabı bu yolları izleyerek karaciğere, idrar kesesine ya da kana yayılabilir. Kesit açılınca kordonun içi ve idrar kesesi görünür.",
 parca:[
 {ad:"Göbek kordonu ve kılıfı",ac:"Ana karnında buzağıyı eşe (plasentaya) bağlayan kordonun doğumdan sonra kalan parçası. Dışı ince, kaygan bir kılıfla sarılıdır; içinden damarlar ve urakus geçer. Sağlıklı buzağıda günler içinde kuruyup büzülür ve düşer. Islak, şiş, sıcak ya da kokulu kalması iltihap belirtisidir.",kes:1,et:yz(kordon,[0.1,-3.3,2],[0,0,-1]),
  kutu:[[-0.75,-4.65,-0.75],[0.9,-1.55,0.75]],h:0.03,sdf:kordon,icMi:function(x,y,z){return kor0(x,y,z)<-0.04},renk:"#cdb0a6",ogret:"#f4a261",doku:"kivrim",olcek:3.2,derin:.3,puruz:.18,islak:1,gecis:1,benek:.5,renk2:"#e3cfc4",doku2:"parlak",olcek2:4,derin2:.1,kesRenk:"#d9c5b8"},
 {ad:"Göbek halkası",ac:"Karın duvarında kordonun geçtiği açıklığı çeviren sert bağ dokusu halkası; öne ve arkaya, karın kaslarının birleştiği beyaz orta çizgi olarak uzanır. Doğumdan sonra daralıp kapanır. Kapanmazsa buradan karın içi dışarı fıtıklaşır (göbek fıtığı).",kes:1,et:yz(halka,[-0.1,-1.4,0.85],[0,-1,0]),
  kutu:[[-3.7,-2.3,-1.15],[3.7,-1.75,1.15]],h:0.034,sdf:halka,renk:"#e6dac8",ogret:"#e9c46a",doku:"kas",olcek:7,derin:.25,puruz:.3,islak:.8,yonF:function(x,y,z){var r=Q.L(x,0,z);return r<1.1?[-z,0,x]:[1,0,0]},kesRenk:"#e6dac8"},
 {ad:"Göbek toplardamarı",ac:"Göbekten öne ve yukarı, karaciğere giden damar. Ana karnında anneden gelen temiz, besinli kanı buzağıya taşır. Kordonda iki tanedir, karın içinde tek damar olarak karaciğere ulaşır. Doğumdan sonra kapanıp ince bir bağa dönüşür.",et:yz(ven,[-1.3,-1.3,2],[0,0,-1]),
  kutu:[[-3.95,-2.3,-0.25],[0.15,0.4,0.5]],h:0.03,sdf:ven,renk:"#4d4468",ogret:"#3a86ff",doku:"parlak",olcek:3,derin:.1,puruz:.24,islak:.9,gecis:.7,benek:.5},
 {ad:"Karaciğer",ac:"Göbek toplardamarının ulaştığı organ; yassı, üst kenarı kalın, alt kenarı keskin ve çentiklidir. Damar alt kenardaki çentikten içeri girer. Bu yüzden toplardamar boyunca ilerleyen göbek iltihabı karaciğerde apse yapabilir. Yanındaki yeşil kesecik safra kesesidir.",kes:1,et:yz(kc,[-2.0,0.75,0.9],[-1,0,-0.1]),
  kutu:[[-4.8,-1.5,-2.35],[-2.75,2.5,2.15]],h:0.045,sdf:kc,renk:"#632a25",ogret:"#8d5524",doku:"parlak",olcek:3,derin:.14,puruz:.2,islak:1,benek:.8,gecis:.4,kesRenk:"#7c3a32"},
 {ad:"Safra kesesi",ac:"Karaciğerin alt-arka yüzüne yapışık, armut biçimli yeşil kesecik. Karaciğerin ürettiği safrayı biriktirir. Göbekle ilgisi yoktur; karaciğeri tanımak için gösterilmiştir.",et:yz(safra,[-2.5,-1.3,-0.3],[-1,0,-0.55]),
  kutu:[[-3.85,-1.7,-1.15],[-3.15,-0.2,-0.55]],h:0.03,sdf:safra,renk:"#4f6b3a",ogret:"#2a9d8f",doku:"parlak",olcek:3,derin:.1,puruz:.2,islak:1,gecis:.8},
 {ad:"Göbek atardamarları",ac:"Göbekten geriye, idrar kesesinin iki yanından geçerek giden iki kalın duvarlı damar. Ana karnında buzağının kirli kanını eşe geri götürür. Doğumda kopunca karın içine doğru geri çekilir ve büzülür.",et:yz(art,[2.0,-1.2,2.5],[0,0,-1]),
  kutu:[[-0.05,-2.3,-1.15],[4.1,0.65,1.15]],h:0.03,sdf:art,renk:"#b4564f",ogret:"#d00000",doku:"seroza",olcek:6,derin:.12,puruz:.28,islak:.85,gecis:.5},
 {ad:"İdrar kesesi",ac:"İdrarın biriktiği armut biçimli torba; sivri tepesi öne, göbeğe bakar. Göbek atardamarları iki yanından geçer, urakus da tepesine bağlanır; yani göbekle doğrudan komşudur.",kes:1,et:yz(kese,[2.55,-0.5,2],[0,0,-1]),
  kutu:[[1.1,-1.75,-0.8],[4.5,-0.05,0.8]],h:0.04,sdf:kese,icMi:function(x,y,z){return kese0(x,y,z)<-0.05},renk:"#dcb3a2",ogret:"#f6bd60",doku:"seroza",olcek:2.4,derin:.18,puruz:.26,islak:.95,gecis:.8,renk2:"#e6c3b4",doku2:"kivrim",olcek2:5,derin2:.5,kesRenk:"#cf9d8d"},
 {ad:"Urakus",ac:"İdrar kesesinin tepesini göbeğe bağlayan ince boru. Ana karnında yavrunun idrarını dışarıdaki keseye akıtır. Doğumdan sonra kapanması gerekir; kapanmazsa göbekten idrar damlar.",et:yz(ura,[0.75,-1.5,1],[0,0,-1]),
  kutu:[[-0.1,-2.2,-0.15],[1.5,-1.1,0.15]],h:0.022,pay:0.06,sdf:ura,renk:"#e2cdb0",ogret:"#ffd166",doku:"parlak",olcek:4,derin:.1,puruz:.26,islak:.9,gecis:.9},
 {ad:"Ana atardamar ve iç kalça atardamarları",ac:"Sırt boyunca uzanan ana atardamarın yalnız arka ucu gösterilmiştir (öndeki kesik uç kalbe doğru devam eder). Ana atardamar arka ucunda bacaklara ve leğene giden dallara ayrılır. Göbek atardamarları leğene giden iç kalça atardamarlarından çıkar; yani göbek, vücudun ana damar yoluna doğrudan bağlıdır.",et:yz(aort,[0.5,1.38,2],[0,0,-1]),
  kutu:[[-1.4,-0.2,-1.7],[4.35,1.7,1.7]],h:0.03,sdf:aort,icMi:function(x,y,z){return bosluk(x,y,z)<0.03?1:0},renk:"#b4564f",ogret:"#9d0208",doku:"seroza",olcek:5,derin:.12,puruz:.28,islak:.85,gecis:.5,renk2:"#5a1a1c",doku2:"duz",islak2:.9},
 {ad:"Karın duvarı",ac:"Deri, kas ve iç zardan oluşan karın örtüsü; dış yüzü kıllı deri, iç yüzü kaygan karın zarıdır. Göbek halkası bu duvarın ortasındaki doğal zayıf noktadır.",kes:1,et:yz(duvar,[-2.3,-1,1.3],[0,-1,0]),
  kutu:[[-5.0,-2.95,-2.4],[4.8,-1.5,2.4]],h:0.05,sdf:duvar,icMi:function(x,y,z){return y>orta(x,z)+0.02&&Q.L(x,0,z)>0.45?1:0},
  renk:"#e9e2d6",ogret:"#bdbdbd",doku:"deri",olcek:9,derin:.5,puruz:.6,yon:[1,-0.05,0],kadife:.6,islak2:.9,renk2:"#dba99b",doku2:"seroza",olcek2:1.8,derin2:.15,puruz2:.32,kesRenk:"#b0625a"},
 {ad:"Kordonun içindeki damarlar ve urakus",ac:"Kordonun içinden iki toplardamar (mavi-mor, kalın), iki atardamar (kırmızı) ve ortada urakus geçer. Bunların tümü göbek halkasından karın içine girer ve orada yolları ayrılır. Mikroplar da kopan ucundan bu yolları izleyerek içeri ilerler; doğumdan hemen sonra göbek bakımı bu yüzden önemlidir.",ic:1,et:[0.08,-3.2,0.22],
  kutu:[[-0.5,-4.45,-0.4],[0.6,-1.8,0.4]],h:0.018,pay:0.05,sdf:icD,icMi:function(x,y,z){var a=Math.min(Q.yolD(KI[0],x,y,z),Q.yolD(KI[1],x,y,z)),b=Math.min(Q.yolD(KI[2],x,y,z),Q.yolD(KI[3],x,y,z),Q.yolD(KI[4],x,y,z)+0.02);return a<b?1:0},
  renk:"#b4564f",ogret:"#d00000",doku:"duz",puruz:.25,islak:.9,renk2:"#4d4468",doku2:"duz",islak2:.9},
 {ad:"İdrar",ac:"İdrar kesesinde biriken idrar. Urakus kapanmazsa bu idrar göbekten damlar ve göbek sürekli ıslak kalır.",ic:1,kes:1,et:[3.0,-0.95,0.0],
  kutu:[[1.4,-1.7,-0.7],[3.6,-0.5,0.7]],h:0.04,sdf:idrar,renk:"#d9b84a",ogret:"#ffd60a",doku:"parlak",olcek:2,derin:.05,puruz:.2,kesRenk:"#d2b044"}
 ]});
})();

/* --- goz (gerçekçi) --- */
/* Göz — eksenler: +x gözün önü (saydam tabaka), -x arka (görme siniri), +y yukarı, -z burun tarafı (iç köşe), +z dış köşe. Kesit düzlemi z=0.
   Saydam tabaka gerçekte cam gibidir; çizici saydamlık bilmediği için iris ve göz bebeği, saydam tabakanın üstünden göründükleri gibi ince bir katman olarak da işlenir. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model||!window.sg3SDF)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,PI=Math.PI,L=Q.L;
function kis(v){return v<0?0:v>1?1:v}
function yd(Y,x,y,z,k){var dx=Math.max(Y.mn[0]-x,0,x-Y.mx[0]),dy=Math.max(Y.mn[1]-y,0,y-Y.mx[1]),dz=Math.max(Y.mn[2]-z,0,z-Y.mx[2]);if(dx+dy+dz>0)return L(dx,dy,dz)+0.3;return Q.yolD(Y,x,y,z,k)}
function sar(a){return a-2*PI*Math.round(a/(2*PI))}
/* göz küresinin dış yüzü: hafif basık küre + öne kabaran, yatay oval saydam tabaka kubbesi */
function G(x,y,z){return sm(E(x,y,z,[0,0,0],[2.4,2.5,2.55]),E(x,y,z,[1.0,0,0],[1.78,1.7,2.05]),0.18)}
function lim(x,y,z){return Math.max((Math.sqrt(y*y/2.016+z*z/3.84)-1)*1.6,0.8-x)}   /* <0: saydam tabaka bölgesi */
function akS(x,y,z){var g=G(x,y,z);return Math.max(g,-g-0.16,-lim(x,y,z))}
function korS(x,y,z){var g=G(x,y,z);return Math.max(g,-g-0.14,lim(x,y,z))}
/* göz bebeği: yatay, köşeleri yuvarlak oval */
function beb(y,z,k){k=k||1;var a=Math.abs(y)/(0.46*k),b=Math.abs(z)/(1.0*k);return (Math.pow(Math.pow(a,2.6)+Math.pow(b,2.6),1/2.6)-1)*0.46*k}
function irisS(x,y,z){var e=Math.sqrt(y*y/1.96+z*z/3.8),xi=1.6+0.13*(1-kis(e)),d=Math.max(Math.abs(x-xi)-0.055,(e-1)*1.4,-beb(y,z));
 /* göz bebeğinin üst ve alt kenarındaki koyu tanecikler (sığıra özgü) */
 var i,t=1e9;for(i=-2;i<=2;i++)t=Math.min(t,K(x,y,z,[1.76,0.47-0.02*i*i,i*0.36],0.105));for(i=-1;i<=1;i++)t=Math.min(t,K(x,y,z,[1.76,-0.47,i*0.42],0.075));d=sm(d,t,0.05);
 /* saydam tabakanın üstünden görünen yüz */
 var g=G(x,y,z),u=Math.max(g-0.05,-g-0.03,(Math.sqrt(y*y/1.1025+z*z/2.96)-1)*1.2,0.8-x,-beb(y,z,1.03));
 if(x>2&&g<0.3)for(i=0;i<TN.length;i++)u=sm(u,K(x,y,z,TN[i],TN[i][3]),0.04);return Math.min(d,u)}
var TN=[];(function(){var i,a,b,m;[[0.5,-0.72,0.1],[0.52,-0.36,0.11],[0.52,0,0.12],[0.52,0.36,0.11],[0.5,0.72,0.1],[-0.5,-0.42,0.075],[-0.51,0,0.08],[-0.5,0.42,0.075]].forEach(function(q){a=1.5;b=3.2;for(m=0;m<24;m++){var c=(a+b)/2;if(G(c,q[0],q[1])>0.03)b=c;else a=c}TN.push([a,q[0],q[1],q[2]])})})();
function bebS(x,y,z){var g=G(x,y,z);return Math.max(g-0.05,-g-0.03,beb(y,z,1.03),0.8-x)}
function mercek(x,y,z){return E(x,y,z,[0.9,0,0],[0.8,1.2,1.2])}
function agS(x,y,z){var g=G(x,y,z);return Math.max(g+0.28,-g-0.42,x-0.95)}
function parlakMi(x,y,z){if(G(x,y,z)>-0.36)return 0;var r=L(x,y,z)||1,t=Math.min(((-0.59*x+0.81*y)/r-0.5)/0.3,(y+0.06)/0.4);return kis(0.5+t)}
function damarS(x,y,z){var g=G(x,y,z);return Math.max(g+0.167,-g-0.273,Math.abs(z)-0.3,x-1.5)}
function kirpS(x,y,z){var r=L(y,z,0),a=Math.atan2(z,y),d=L((x-1.32)*0.8,(r-1.84),0)-0.19+0.035*Math.sin(a*36);d=sm(d,Math.max(Math.abs(x-1.05)-0.045,r-1.75,1.14-r),0.06);return d}
function camsi(x,y,z){return sx(sx(sx(G(x,y,z)+0.44,1.4-Math.abs(z),0.1),x-0.7,0.1),-(mercek(x,y,z)-0.06),0.05)}
var SN=Q.yol([[-2.15,-0.28,-0.1],[-3.2,-0.37,-0.27],[-4.2,-0.47,-0.37],[-5.4,-0.62,-0.5]],function(t){return 0.33-0.04*t},false,5);
function sinir(x,y,z){return Math.min(yd(SN,x,y,z),E(x,y,z,[-1.95,-0.27,-0.08],[0.09,0.24,0.24]))}
/* göz kasları: dört düz kas (şerit), görme sinirini saran geri çekici kas demetleri, iki eğik kas */
function kureR(x){var u=1-x*x/5.76;return 2.5*Math.sqrt(u>0?u:0)}
function serit(x,y,z,f,pr,th,w,x0,x1){var a=kis(-x/4.6),yy=y+0.5*a,zz=z+0.4*a,r=Math.sqrt(yy*yy+zz*zz),t=r*sar(Math.atan2(zz,yy)-f),A=Math.abs(r-pr)-th,B=Math.abs(t)-w;
 return Math.max(L(Math.max(A,0),Math.max(B,0),0)+Math.min(Math.max(A,B),0)-0.04,x-x1,x0-x)}
function kaslar(x,y,z){var d=1e9,i,pr,th,w;
 if(x<1.1&&x>-4.8){pr=x<-0.8?0.3+(x+4.6)*0.5676:kureR(x)+0.1;th=0.04+0.1*Math.sin(PI*kis((0.95-x)/5.55));w=0.16+0.34*kis((x+4.6)/3.2);
  for(i=0;i<4;i++)d=Math.min(d,serit(x,y,z,i*PI/2,pr,th,w,-4.6,0.95))}
 if(x<-1.1&&x>-4.8){pr=x<-1.5?0.13+(x+4.6)*0.587:kureR(x)+0.07;th=0.03+0.07*Math.sin(PI*kis((-1.3-x)/3.3));w=0.1+0.26*kis((x+4.6)/3);
  for(i=0;i<4;i++)d=Math.min(d,serit(x,y,z,PI/4+i*PI/2,pr,th,w,-4.6,-1.3))}
 if(x>-0.6&&x<1.1){var r=L(y,z,0),a=Math.atan2(z,y),A=Math.abs(r-kureR(x)-0.27)-0.06,f1=sar(a-PI+0.1),f2=sar(a+0.55);
  d=Math.min(d,Math.max(A,Math.abs(x-0.3-0.25*Math.sin(f1))-0.27,(Math.abs(f1)-1.05)*r)-0.03,Math.max(A,Math.abs(x-0.2+0.3*f2)-0.2,(Math.abs(f2)-0.75)*r)-0.03)}
 return d}
/* kas lifi yönü: düz ve geri çekici kaslarda göz çukurunun dibine doğru, eğik kaslarda göz küresinin çevresinde */
function kasYon(x,y,z){if(x>-0.6&&Math.abs(L(y,z,0)-kureR(x)-0.27)<0.12)return [0.15,-z,y];return [-4.6-x,-0.5-y,-0.4-z]}
/* göz kapakları: göz küresinin önünü saran deri; ortada badem biçimli açıklık */
function H(x,y,z){return sm(G(x,y,z)-0.13,x-0.95,0.9)}
function ust(z){var u=1-(z+0.1)*(z+0.1)/6.0;return u>0?1.3*Math.pow(u,0.75):0}
function alt(z){var u=1-(z+0.1)*(z+0.1)/6.0;return u>0?-0.95*Math.pow(u,0.75):0}
/* kapak derisi: göz küresinin eğrisini izleyen ince deri; çevresi düzensiz ve kenara doğru incelir */
function acik(y,z){var u=1-(z+0.1)*(z+0.1)/6.0;return u>0?Math.min(ust(z)-y,y-alt(z),u*4)-0.06:-1}
function kenar(y,z){var a=Math.abs(y-0.15)/2.15,b=Math.abs(z+0.05)/3.05;return (1-Math.pow(Math.pow(a,2.4)+Math.pow(b,2.4),1/2.4))*2.1+0.4*(Q.fbm(y*0.9+4,z*0.9,1,2)-0.4)}
function kapakS(x,y,z){var h=H(x,y,z);if(h>0.6||h<-0.4)return Math.abs(h)-0.2;var e=kenar(y,z),t=0.1+0.12*kis(e/0.55),d=sx(Math.max(-h,h-t,0.3-x),-e*0.7,0.07);
 var ac=acik(y,z)*0.75;d=sx(d,ac,0.07);if(d<0.3){var q=(y-ust(z)-0.5)/0.15,q2=(y-alt(z)+0.45)/0.16;d+=0.012*(Q.fbm(x*6,y*6,z*6,2)-0.4)+(h>0.1?0.045*Math.exp(-q*q)+0.035*Math.exp(-q2*q2):0)}return d}
function kapakIc(x,y,z){var h=H(x,y,z),ac=acik(y,z),e=kenar(y,z),ic=h<0.05&&e>0.45;return (ic||ac>-0.09)?1:ac>-0.15?0.75+(ac+0.15)*4:0}
function ucS(x,y,z){var g=G(x,y,z),ke=-1.86+0.33*y*y/1.44;return sx(Math.max(g-0.12,-g-0.01,Math.abs(y)-1.4,0.5-x),(z-ke)*0.9,0.05)}
var BZ=Q.don([0.5,-0.35,0.15],[0.25,2.5,1.5]);
function bez(x,y,z){var q=BZ(x,y,z),d=E(q[0],q[1],q[2],[0.25,2.5,1.5],[0.95,0.36,0.72]);d=sx(d,-(G(x,y,z)-0.06),0.08);return d<0.3?d+0.07*(Q.fbm(x*4,y*4,z*4,2)-0.4):d}
/* kirpikler: üst kapak kenarında bir sıra */
var KP=[];(function(){var z,a,b,m,y;for(z=-1.85;z<=2.0;z+=0.15){y=ust(z)+0.05;a=0.8;b=4;for(m=0;m<24;m++){var c=(a+b)/2;if(H(c,y,z)>0.17)b=c;else a=c}var w=0.75+0.25*Math.cos(z*0.7)+0.08*Math.sin(z*9);
 KP.push(Q.yol([[a-0.05,y,z],[a+0.3*w,y+0.06,z*1.03],[a+0.65*w,y+0.0,z*1.07],[a+0.95*w,y-0.16,z*1.1+0.03*Math.sin(z*11)]],function(t){return 0.05-0.036*t},false,4))}})();
function kirpik(x,y,z){var d=0.6,i;for(i=0;i<KP.length;i++)d=Math.min(d,yd(KP[i],x,y,z));return d}
var MA=window.sg3Model;MA("goz",{gercekci:true,ad:"Gözün yapısı",hedef:[-1.0,0,0],uzak:17,yaw:0.5,pitch:0.2,kesZ:0,h:0.05,ao:0.3,
 bakis:[{ad:"Yandan",yaw:0.5,pitch:0.2},{ad:"Önden",yaw:1.5708,pitch:0.0,uzak:13,hedef:[0.5,0,0]},{ad:"İçi",yaw:0.3,pitch:0.1,kes:true,uzak:14.5,hedef:[-0.5,0,0]},{ad:"Arkadan",yaw:-0.75,pitch:0.3}],
 not:"Göze dış yandan bakış: saydam tabaka sağda öndedir, görme siniri arkaya (sola) uzanır; üçüncü göz kapağı burun tarafındaki iç köşede, gözyaşı bezi dış tarafta üsttedir. Saydam tabaka gerçekte cam gibi saydamdır; arkasındaki kahverengi iris ve yatay oval göz bebeği üstünden göründüğü gibi çizilmiştir. Kesit, göz küresini ortadan açar: mercek, camsı cisim ve göz dibindeki parlak yansıtıcı tabaka görünür.",
 parca:[
 {ad:"Göz akı (sklera)",ac:"Göz küresini saran beyaz, sert dış kılıf. Göze biçimini verir ve içini korur; gözü oynatan kaslar buna yapışır. Sığırın göz küresi tam yuvarlak değildir, önden arkaya hafif basıktır.",kes:1,et:[1.05,2.25,-0.02],
  kutu:[[-2.45,-2.55,-2.6],[2.3,2.55,2.6]],h:0.06,sdf:akS,icMi:function(x,y,z){return G(x,y,z)<-0.08?1:0},renk:"#e9e3d9",renk2:"#3a2520",ogret:"#dfe7ee",doku:"parlak",olcek:3,derin:.05,puruz:.2,islak:.95,gecis:.5,doku2:"tanecik",olcek2:8,derin2:.2,islak2:.3,kesRenk:"#efe9df"},
 {ad:"Saydam tabaka (kornea)",ac:"Gözün önündeki cam gibi saydam pencere; sığırda yatay ovaldir. Işık buradan girer. Damarı yoktur, gözyaşıyla beslenir ve çok hassastır; zedelenince mavi-beyaz bulanır. Modelde kenarında gri-mavi bir halka olarak, kesitte öne kabaran kubbe olarak görünür.",kes:1,et:[1.885,0,-1.78],
  kutu:[[0.9,-1.6,-2.1],[2.85,1.6,2.1]],h:0.04,sdf:korS,renk:"#8d9fa8",ogret:"#8ecae6",doku:"duz",puruz:.07,islak:1,gecis:.4,kesRenk:"#b9cdd6"},
 {ad:"İris",ac:"İris, gözün renkli perdesidir; sığırda koyu kahverengidir. Ortasındaki açıklığı (göz bebeği) ışık çokken daraltır, karanlıkta genişletir. Göz bebeğinin üst ve alt kenarında sığıra özgü küçük, koyu tanecikler bulunur; bunlar güneş siperliği gibi çalışır.",kes:1,et:[2.5,0.85,0.5],
  kutu:[[0.9,-1.5,-2.05],[2.9,1.5,2.05]],h:0.033,sdf:irisS,renk:"#3f2618",ogret:"#b5651d",doku:"tanecik",olcek:7,derin:.14,puruz:.09,islak:1,kesRenk:"#3b2216"},
 {ad:"Göz bebeği",ac:"İrisin ortasındaki açıklık; ışık buradan merceğe geçer. Sığırda göz bebeği yatay ovaldir; bu biçim hayvanın otlarken çevresini geniş bir açıyla görmesini sağlar.",kes:1,et:[2.8,0,0.2],
  kutu:[[1.9,-0.6,-1.15],[2.9,0.6,1.15]],h:0.027,sdf:bebS,renk:"#07090c",ogret:"#111111",doku:"duz",puruz:.06,islak:1,kesRenk:"#0a0c10"},
 {ad:"Göz kapakları",ac:"Gözü önden örten, açılıp kapanan üst ve alt kapak. İç yüzlerini ve göz akının ön kısmını ince, nemli, pembe bir zar (konjunktiva) örter; bu zarın rengi hayvanın kan durumu hakkında bilgi verir.",kes:1,et:[2.1,1.75,-0.3],
  kutu:[[0.3,-2.5,-3.4],[3.2,2.8,3.3]],h:0.036,sdf:kapakS,icMi:kapakIc,yonF:function(x,y,z){return [0.1,y-0.15+(y>0.15?0.6:-0.6),z*0.3]},renk:"#b48f6c",renk2:"#d98f8a",ogret:"#c9a27a",doku:"deri",leke:0,olcek:7,derin:.4,puruz:.6,kadife:.6,islak2:.9,doku2:"parlak",olcek2:4,derin2:.1,puruz2:.25,kesRenk:"#c98d83"},
 {ad:"Üçüncü göz kapağı",ac:"Gözün burun tarafındaki iç köşesinde duran, içinde kıkırdak bulunan pembe perde. Göz geri çekilince gözün üstüne kayar; gözü siler, gözyaşını yayar ve korur.",et:[1.75,0,-1.95],
  kutu:[[0.5,-1.45,-2.7],[2.4,1.45,-1.3]],h:0.035,sdf:ucS,renk:"#d58a86",ogret:"#ff6f91",doku:"parlak",olcek:5,derin:.1,puruz:.18,islak:.95,gecis:.6},
 {ad:"Gözyaşı bezi",ac:"Gözün üst-dış tarafında, kemik çukurun içinde duran, küçük loplardan oluşan yassı bez. Gözyaşını üretir; gözyaşı gözü yıkar, nemli tutar ve mikropla savaşan maddeler taşır.",et:[0.1,2.9,1.55],
  kutu:[[-0.9,1.7,0.5],[1.4,3.2,2.6]],h:0.035,sdf:bez,renk:"#c98f7c",ogret:"#3d85c6",doku:"akciger",olcek:9,derin:.4,puruz:.3,islak:.7},
 {ad:"Göz kasları",ac:"Göz akına yapışan ve gözü oynatan kaslar: üstte, altta, içte ve dışta birer düz kas, göz küresini saran iki eğik kas ve görme sinirinin çevresinde gözü geri çeken kas demetleri. Hepsi göz çukurunun dibinden başlar; göz geri çekilince üçüncü göz kapağı öne kayar.",kes:1,kz:0.6,et:[-2.6,1.75,0.1],
  kutu:[[-4.75,-3.1,-3.1],[1.15,3.1,3.1]],h:0.055,sdf:kaslar,renk:"#9c3f3a",ogret:"#c44536",doku:"kas",olcek:7,derin:.25,puruz:.36,islak:.55,yonF:kasYon,kesRenk:"#8f3833"},
 {ad:"Görme siniri",ac:"Ağ tabakadan çıkan sinyalleri beyne taşıyan kalın sinir. Göz küresinin arkasından çıkar ve kemik bir kanaldan geçerek beyne ulaşır. Gözün içinde başladığı yer, göz dibinde soluk yuvarlak bir leke olarak görünür.",kes:1,et:[-5.0,-0.3,-0.4],
  kutu:[[-5.8,-1.0,-0.9],[-1.8,0.1,0.3]],h:0.04,sdf:sinir,renk:"#eadfc8",ogret:"#f6d743",doku:"kas",olcek:4,derin:.12,puruz:.36,kesRenk:"#e6d9c0"},
 {ad:"Kirpikler",ac:"Üst göz kapağının kenarındaki sert kıllar. Tozu, samanı ve sineği gözden uzak tutar; bir şey dokununca göz kapağı hemen kapanır.",kes:1,et:[3.0,1.3,0.5],
  kutu:[[1.0,-0.2,-2.2],[4.0,1.7,2.4]],h:0.02,sdf:kirpik,renk:"#1d1714",ogret:"#333333",doku:"duz",puruz:.3,kadife:.5},
 {ad:"Mercek",ac:"Göz bebeğinin arkasındaki saydam, esnek mercek; sığırda iri ve kalındır. Işığı ağ tabakanın üzerine odaklar. Bulanması (perde inmesi) görmeyi azaltır.",ic:1,et:[1.2,0.5,1.0],
  kutu:[[0.05,-1.25,-1.25],[1.75,1.25,1.25]],h:0.04,sdf:mercek,renk:"#cdd9d6",ogret:"#bde0fe",doku:"duz",puruz:.06,islak:1,gecis:.8},
 {ad:"Ağ tabaka (retina)",ac:"Göz küresinin iç yüzünü döşeyen, ışığı algılayan ince sinir tabakası. Görüntüyü sinir sinyaline çevirir. Kendisi saydamdır; arkasında göz dibinin üst yarısını kaplayan mavi-yeşil parlak yansıtıcı tabaka görünür. Bu tabaka sayesinde sığır loş ışıkta iyi görür ve gözü karanlıkta parlar.",ic:1,kes:1,et:[-1.75,0.9,-0.6],
  kutu:[[-2.2,-2.3,-2.35],[1.0,2.3,2.35]],h:0.05,sdf:agS,icMi:parlakMi,renk:"#4b2e26",renk2:"#3fa9a0",ogret:"#9b5de5",doku:"tanecik",olcek:6,derin:.15,puruz:.4,doku2:"parlak",olcek2:3,derin2:.08,puruz2:.12,islak2:1,kesRenk:"#d9a79a"},
 {ad:"Damar tabaka",ac:"Göz akı ile ağ tabaka arasındaki koyu, damarlı tabaka. Ağ tabakayı besler; koyu rengi göz içinde ışığın dağılmasını önler. Öne doğru kirpiksi cisim ve iris olarak devam eder.",ic:1,kes:1,et:[0.3,-2.25,-0.15],
  kutu:[[-2.35,-2.4,-0.32],[1.55,2.4,0.32]],h:0.03,sdf:damarS,renk:"#35211c",ogret:"#7f5539",doku:"duz",puruz:.4,kesRenk:"#2f1d18"},
 {ad:"Kirpiksi cisim ve mercek bağları",ac:"İrisin arkasında merceği çepeçevre saran kıvrımlı halka. İnce bağlarla merceği yerinde asılı tutar; içindeki kas merceğin biçimini değiştirerek yakını ve uzağı netleştirir. Gözün ön bölümünü dolduran sıvıyı da burası üretir.",ic:1,kes:1,et:[1.3,1.6,-0.4],
  kutu:[[0.9,-2.1,-2.1],[1.6,2.1,2.1]],h:0.042,sdf:kirpS,renk:"#5a4038",ogret:"#f2a541",doku:"duz",puruz:.4,kesRenk:"#4a322b"},
 {ad:"Camsı cisim",ac:"Merceğin arkasında göz küresinin içini dolduran saydam, pelte kıvamında dolgu. Işık bunun içinden geçerek ağ tabakaya ulaşır. Modelde göz dibi görünsün diye yalnız arka yarıda bırakılmıştır.",ic:1,kes:1,et:[-0.5,0.2,-1.38],
  kutu:[[-2.05,-2.1,-2.15],[0.75,2.1,2.15]],h:0.05,sdf:camsi,renk:"#a7cbd8",ogret:"#a8dadc",doku:"duz",puruz:.07,islak:1,gecis:.9,kesRenk:"#a7cbd8"}
 ]});
})();

/* YemAkıl Sağlık — gerçekçi 3 boyutlu model: kalp. Motor: saglik3g.js. İlaç ve doz yazılmaz.
   Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. Hayvanın sol yanından bakılır; kesit düzlemi z=0,02 dört odacıktan ve aort kökünden geçer. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,sm=Q.smin,sx=Q.smax,L=Q.L,KZ=0.02,ZO=0.92,i;
/* eğri boru uzaklığı: kutusunun dışında en az 0,3 uzak sayılır (yumuşak birleştirme ve gürültü sahte yüzey açmasın) */
function yD(Y,x,y,z,k){var d=Q.yolD(Y,x,y,z,k);return x<Y.mn[0]||y<Y.mn[1]||z<Y.mn[2]||x>Y.mx[0]||y>Y.mx[1]||z>Y.mx[2]?d+0.3:d}
/* damarın kesik ucu: yolun başında (b=0) ya da sonunda (b=1) eksene dik düzlem; boru duvarıyla birlikte ağzı açık, duvar kalınlığı görünür */
function uc(Y,b){var C=Y.C,n=C.length,p=b?C[n-1]:C[0],q=b?C[n-2]:C[1],dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;dx/=l;dy/=l;dz/=l;
 return function(x,y,z){return (x-p[0])*dx+(y-p[1])*dy+(z-p[2])*dz+0.03}}
function boru(f,t,U){return function(x,y,z){var d=Q.duvar(f(x,y,z),t),j;for(j=0;j<U.length;j++)d=Math.max(d,U[j](x,y,z));return d}}
/* dolu damar, yalnız kesik ucunda oyuk: uçta duvar kalınlığı ve damar boşluğu görünür, ince duvar ızgarada delinmez */
function oyuk(f,w,U,ek){return function(x,y,z){var d=f(x,y,z),g=d+w,j,u;for(j=0;j<U.length;j++){u=U[j](x,y,z);d=Math.max(d,u,-Math.max(g,-u-0.5))}return ek?Math.max(d,ek(x,y,z)):d}}
function oyukIc(f,w){return function(x,y,z){return f(x,y,z)<-w+0.012}}
function lumen(f,e){return function(x,y,z){return f(x,y,z)<-e}}
function cok(A,x,y,z,k){var d=1e9,j;for(j=0;j<A.length;j++)d=k?sm(d,yD(A[j],x,y,z),k):Math.min(d,yD(A[j],x,y,z));return d}
function kap(x,y,z,a,b,r){var bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],t=Math.max(0,Math.min(1,((x-a[0])*bx+(y-a[1])*by+(z-a[2])*bz)/(bx*bx+by*by+bz*bz)));return L(x-a[0]-bx*t,y-a[1]-by*t,z-a[2]-bz*t)-r}
/* ---- karıncık kütlesi: tabanı üstte, sivri ucu aşağıda ve biraz arkada duran koni ---- */
function RV_(t){return t<.12?1.75+0.35*Math.sin(t/.12*Math.PI/2):2.1*Math.pow(Math.cos((t-.12)/.88*Math.PI/2),0.75)}
var VY=Q.yol([[0,1.0,0],[0.58,-3.3,0]],RV_,false,26);
/* yüzeyde nokta: t (0 taban … 1 uç), açı (0 arka, 90 sol, 180 ön), dışa pay */
function yuz(t,a,p){a=a*Math.PI/180;var r=RV_(t)+(p||0);return [0.58*t+r*Math.cos(a),1.0-4.3*t,ZO*r*Math.sin(a)]}
/* karıncıklar arası oluklar (sol yüzde ön oluk, sağ-arka yüzde arka oluk) ve taç oluk */
var OL1=[],OL2=[],TAC=[];for(i=0;i<=6;i++){OL1.push(yuz(0.04+i*0.135,95+i*9,-0.02));OL2.push(yuz(0.04+i*0.125,-62+i*5,-0.02))}
for(i=0;i<14;i++){var a0=i/14*2*Math.PI;TAC.push([0.03+2.06*Math.cos(a0),1.08+0.07*Math.sin(a0),ZO*2.06*Math.sin(a0)])}
var YO1=Q.yol(OL1,0.13,false,5),YO2=Q.yol(OL2,0.13,false,5),YTAC=Q.yol(TAC,0.2,true,4);
function vent0(x,y,z){return sx(sm(yD(VY,x,y,z/ZO),E(x,y,z,[-0.8,0.6,0.85],[0.62,0.75,0.6]),0.45),y-1.14,0.18)}
function vent(x,y,z){var d=vent0(x,y,z);if(d>0.5||d<-0.5)return d;
 d=sx(d,-(Math.min(yD(YO1,x,y,z),yD(YO2,x,y,z))+0.02),0.2);
 return d+0.06*(Q.fbm(x*1.4+1,y*1.4,z*1.4,3)-0.5)}
/* ---- odacık boşlukları ---- */
var LVY=Q.yol([[0.8,0.4,0],[0.88,-0.5,0],[0.82,-1.6,0],[0.66,-2.55,0]],function(t){return t<0.3?0.55+0.09*t/0.3:0.64-0.5*Math.pow((t-0.3)/0.7,1.5)},false,8);
function lv0(x,y,z){return yD(LVY,x,y,z,0.1)}
/* meme kasları: kapak iplerinin tutunduğu, duvardan içeri kabaran kas tümsekleri */
function meme(x,y,z){return Math.min(kap(x,y,z,[1.42,-1.35,0.05],[1.22,-0.55,0.0],0.19),kap(x,y,z,[0.3,-1.45,-0.05],[0.52,-0.7,0.0],0.17),kap(x,y,z,[-1.72,-0.95,0.0],[-1.42,-0.35,0.0],0.15),kap(x,y,z,[-0.42,-1.1,0.0],[-0.66,-0.5,0.0],0.13))}
function lv(x,y,z){return sx(lv0(x,y,z)+0.05*(Q.fbm(x*3,y*3,z*3,2)-0.5),-meme(x,y,z),0.08)}
/* sağ karıncık: sol karıncığın ve bölmenin önünü ve sağını hilal gibi sarar; duvarı incedir */
function rv(x,y,z){var d=sx(sx(0.7-lv0(x,y,z),vent0(x,y,z)+0.34,0.15),sx((x+0.2*z+0.35)*0.98,y-0.9,0.15),0.15);
 return sx(d+0.05*(Q.fbm(x*3+4,y*3,z*3,2)-0.5),-meme(x,y,z),0.08)}
/* kulakçıklar ve kulakçık uzantıları (kenarları tırtıklı, kör keseler) */
function kulak(x,y,z){var d=sm(E(x,y,z,[-1.2,1.82,-0.15],[1.22,0.86,1.3]),E(x,y,z,[1.25,1.78,-0.05],[1.17,0.82,1.25]),0.3);if(d>0.9)return d;
 var u1=E(x,y,z,[0.25,1.55,1.32],[0.8,0.46,0.36]),u2=E(x,y,z,[-1.95,1.62,0.55],[0.62,0.52,0.62]),u=Math.min(u1,u2);
 var ku=Math.max(0,1-Math.max(0,u)/0.3);d=sm(d,u,0.3);d+=0.05*(Q.fbm(x*3.2,y*3.2+2,z*3.2,3)-0.5)+ku*(0.12*Math.sin(x*11+z*5)*Math.sin(z*8-y*5)+0.08*(Q.fbm(x*4,y*4,z*4,2)-0.5));
 return sx(d,1.03-y,0.12)}
function ra(x,y,z){return E(x,y,z,[-1.2,1.86,-0.15],[0.95,0.6,1.02])}
function la(x,y,z){return E(x,y,z,[1.25,1.82,-0.05],[0.9,0.56,0.98])}
/* kapak delikleri: sağ ve sol kulakçık–karıncık geçişi, aort çıkışı */
var D1=[[-1.08,0.55,0],[-1.08,1.45,0]],D2=[[1.02,0.55,0],[1.02,1.45,0]],D3=[[0.5,0.45,-0.03],[0.27,1.5,-0.05]];
function delik(x,y,z){return Math.min(kap(x,y,z,D1[0],D1[1],0.4),kap(x,y,z,D2[0],D2[1],0.36),kap(x,y,z,D3[0],D3[1],0.3))}
/* ---- büyük damarlar ---- */
var AO=[Q.yol([[0.3,1.1,-0.05],[0.2,2.3,-0.05],[0.45,3.3,-0.05],[1.3,3.95,-0.1],[2.6,4.05,-0.15],[3.7,3.85,-0.2]],function(t){return t<0.12?0.5-0.05*t/0.12:0.45-0.05*t},false,8),Q.yol([[0.4,3.3,-0.05],[-0.4,4.0,-0.05],[-1.7,4.35,-0.05]],0.27,false,7)],
 PA=[Q.yol([[-0.78,0.95,0.86],[-0.92,2.0,1.05],[-0.5,2.75,1.0],[0.45,2.9,0.75],[1.2,2.78,0.3]],function(t){return 0.42-0.06*t},false,8),Q.yol([[1.1,2.8,0.4],[1.9,2.85,1.1],[2.6,2.72,1.7]],0.25,false,6),Q.yol([[1.1,2.78,0.3],[1.8,2.82,-0.7],[2.5,2.7,-1.6]],0.25,false,6)],
 VC=[Q.yol([[-3.5,3.15,-0.25],[-2.8,2.95,-0.55],[-2.1,2.5,-0.6],[-1.55,2.0,-0.4]],function(t){return 0.38+0.05*t},false,7),Q.yol([[3.85,0.9,-1.15],[2.7,1.3,-1.55],[1.3,1.72,-1.62],[0.15,1.9,-1.38],[-0.6,1.88,-0.95]],function(t){return 0.4-0.05*t},false,7)],
 PV=[Q.yol([[3.0,3.0,1.35],[2.6,2.5,1.0],[2.2,2.15,0.75],[1.7,1.9,0.5]],function(t){return 0.17+0.06*t},false,6),Q.yol([[3.2,2.55,-1.0],[2.7,2.3,-0.9],[2.2,2.0,-0.65],[1.8,1.85,-0.4]],function(t){return 0.17+0.06*t},false,6),Q.yol([[2.85,1.25,1.55],[2.6,1.6,1.15],[2.2,1.75,0.85],[1.8,1.7,0.6]],function(t){return 0.14+0.05*t},false,6)];
var UV=[uc(VC[0],0),uc(VC[1],0)],UP=[uc(PV[0],0),uc(PV[1],0),uc(PV[2],0)];
function aort(x,y,z){return cok(AO,x,y,z,0.15)}
function akc(x,y,z){return cok(PA,x,y,z,0.12)}
/* taç damarlar: ana kollar oluklardaki yağın içinde uzanır; ince dallar kas yüzeyine oturur (gerçek yüzey aranarak) ve olukların dışına yayılır */
function otur(t,a,p){a=a*Math.PI/180;var cx=0.58*t,y=1.0-4.3*t,dx=Math.cos(a),dz=ZO*Math.sin(a),lo=0.2,hi=3.2,k,m;for(k=0;k<22;k++){m=(lo+hi)/2;if(vent(cx+dx*m,y,dz*m)<0)lo=m;else hi=m}m=lo+(p||0);return [cx+dx*m,y,dz*m]}
function dal(P,r){return Q.yol(P.map(function(q){return otur(q[0],q[1],0.035)}),function(t){return r*(1-0.55*t)},false,5)}
var TD=[Q.yol(OL1.map(function(p,j){return yuz(0.04+j*0.135,95+j*9,0.08)}),function(t){return 0.085-0.04*t},false,5),Q.yol(OL2.map(function(p,j){return yuz(0.04+j*0.125,-62+j*5,0.08)}),function(t){return 0.085-0.04*t},false,5),
 dal([[0.2,107],[0.3,96],[0.43,88],[0.58,84],[0.72,86]],0.07),dal([[0.36,92],[0.42,78],[0.52,70]],0.05),dal([[0.36,124],[0.47,112],[0.6,106],[0.74,108]],0.06),
 dal([[0.03,62],[0.16,55],[0.3,50],[0.46,53],[0.62,50]],0.07),dal([[0.3,50],[0.38,38],[0.5,34]],0.05),dal([[0.03,22],[0.15,16],[0.3,22],[0.46,18]],0.065),dal([[0.03,138],[0.14,146],[0.26,143]],0.05),
 dal([[0.03,205],[0.15,198],[0.3,204],[0.45,198]],0.065),dal([[0.03,250],[0.16,258],[0.3,252],[0.44,258]],0.06),dal([[0.2,-56],[0.3,-40],[0.42,-34],[0.56,-38]],0.06),dal([[0.3,-64],[0.4,-78],[0.52,-84]],0.05)];
function tacYag(x,y,z){var q0=vent0(x,y,z);if(q0>0.5)return q0-0.4;if(q0<-0.45)return -q0-0.15;var r=yD(YTAC,x,y,z),o=Math.min(yD(YO1,x,y,z),yD(YO2,x,y,z)),t=cok(TD,x,y,z),m=Math.min(r-0.3,o-0.2,t);if(m>0.3)return m;
 /* yağ düzensiz ve topak topaktır: yer yer incelir, yer yer karıncık yüzüne doğru sarkar; kasın içine girmez (kesitte duvarın içinden görünmesin) */
 var v=0.02-vent(x,y,z),n1=Q.fbm(x*1.7+3,y*1.7,z*1.7,3),n2=Q.fbm(x*5.5,y*5.5+1,z*5.5,2),w=0.15-0.08*Math.max(0,Math.min(1,(0.2-y)/3.2)),
  g=Math.min(Math.max(r-0.02-0.34*(n1-0.3),(y-1.05)*0.5-0.34*(n1-0.3)-0.2,0.6-y)+0.1*(n2-0.5),Math.max(o-w-0.2*(n1-0.5)+0.08*(n2-0.5),v));
 return Math.min(g,Math.max(t,v))}
/* kapakçıklar: huni biçimli yelkenler, ipler (kiriş ipleri) ve aort kapağının cepleri */
function huni(x,y,z,cx,r0){var q=L(x-cx,0,z),r=r0-(r0-0.13)*Math.max(0,Math.min(1,(1.04-y)/0.75));return Math.max(Math.abs(q-r)-0.022*Q.kat,y-1.06,0.26+0.07*Math.sin(Math.atan2(z,x-cx)*3)-y)}
var IP=[[[1.14,0.3,0.02],[1.25,-0.5,0.0]],[[1.2,0.36,-0.08],[1.28,-0.45,-0.03]],[[0.88,0.3,0.0],[0.5,-0.66,0.0]],[[0.84,0.36,-0.08],[0.46,-0.62,-0.04]],[[-1.2,0.3,0.0],[-1.44,-0.3,0.0]],[[-1.26,0.36,-0.08],[-1.47,-0.26,-0.04]],[[-0.96,0.3,0.0],[-0.68,-0.45,0.0]],[[-0.9,0.36,-0.08],[-0.64,-0.42,-0.04]]];
function kapak(x,y,z){var d=Math.min(huni(x,y,z,D2[0][0],0.37),huni(x,y,z,D1[0][0],0.41)),j;if(y<0.5&&y>-0.9)for(j=0;j<IP.length;j++)d=Math.min(d,kap(x,y,z,IP[j][0],IP[j][1],0.028*Q.kat));
 /* aort kapağı: yukarı açılan yarım ay cepler */
 if(y>0.9&&y<1.7){[-0.17,0.17].forEach(function(o){d=Math.min(d,Math.max(Math.abs(L(x-0.29-o,(y-1.42)*0.75,z+0.05)-0.17)-0.02*Q.kat,y-1.42))})}
 return d}
function astar(f,t){return function(x,y,z){return Q.duvar(f(x,y,z)+0.02,t||0.075)}}
function icte(f){return function(x,y,z){return f(x,y,z)<-0.055}}
window.sg3Model("kalp",{gercekci:true,ad:"Kalp",hedef:[0.15,0.55,0],uzak:14.5,yaw:0.42,pitch:0.2,kesZ:KZ,h:0.05,
 bakis:[{ad:"Sol yan",yaw:0.42,pitch:0.2},{ad:"Sağ yan",yaw:Math.PI-0.4,pitch:0.18},{ad:"İçi",yaw:0.12,pitch:0.08,kes:true}],
 not:"Hayvanın sol yanından bakış: baş solda kalır, kalbin sivri ucu aşağıdadır. Oluklardaki sarı doku yağdır; taç damarlar bu yağın içinde uzanır. Kesit açılınca dört odacık, kapakçıklar ve aradaki bölme görünür. Renkli düğmesine basınca mavi yerler kirli kanı, kırmızı yerler temiz kanı gösterir.",
 parca:[
 {ad:"Kalp kası (karıncık duvarı)",ac:"Kalbin asıl pompalayan kaslı gövdesi. Sol karıncık tarafında duvar en kalın ve en güçlüdür; kalbin sivri ucunu da o oluşturur. Sağ karıncık tarafında duvar belirgin biçimde incedir. Dış yüzü ince, parlak bir zarla kaplıdır.",kes:1,et:[1.85,-0.9,1.0],
  kutu:[[-2.25,-3.75,-2.1],[2.3,1.25,2.1]],sdf:function(x,y,z){var d=vent(x,y,z);if(d>0.1)return d;return Math.max(d,-lv(x,y,z),-rv(x,y,z),-delik(x,y,z))},
  yonF:function(x,y,z){var ax=0.58*(1.0-y)/4.3,tx=-z/ZO,tz=x-ax,l=Math.sqrt(tx*tx+tz*tz)||1;return [tx/l*0.8+0.09,-0.62,tz/l*0.8]},renk:"#7b2723",ogret:"#c44536",doku:"kas",olcek:6,derin:.12,puruz:.42,islak:.6,benek:.15,kesRenk:"#9c3b34"},
 {ad:"Kulakçıklar (dış yüz)",ac:"Kalbin üst kısmındaki ince duvarlı iki odacığın dış yüzü. Öndeki sağ kulakçık vücuttan dönen kanı, arkadaki sol kulakçık akciğerden dönen kanı toplar. Her birinin, kenarı tırtıklı, kör bir uzantısı (kulakçık) vardır.",kes:1,et:[-2.35,1.75,0.75],
  kutu:[[-2.75,0.95,-1.55],[2.55,2.8,1.8]],h:0.047,sdf:function(x,y,z){var d=kulak(x,y,z);if(d>0.1)return d;return Math.max(d,-ra(x,y,z),-la(x,y,z),-delik(x,y,z),-aort(x,y,z))},
  renk:"#7d3438",ogret:"#b56576",doku:"parlak",olcek:4,derin:.2,puruz:.32,kesRenk:"#8e3f40"},
 {ad:"Ana atardamar (aort)",ac:"Sol karıncıktan çıkan, vücudun en kalın atardamarı. Temiz kanı başa, bacaklara, işkembeye, memeye, bütün organlara dağıtır. Duvarı kalın ve esnektir; çıkışındaki kapak kanın kalbe geri dönmesini önler.",kes:1,et:[1.9,4.5,0.1],
  kutu:[[-2.05,0.6,-0.75],[4.2,4.7,0.6]],h:0.036,sdf:boru(aort,0.085,[uc(AO[0],1),uc(AO[1],1)]),icMi:lumen(aort,0.06),
  renk:"#e3bca8",renk2:"#c98f84",ogret:"#d62828",islak:.5,gecis:.6,doku:"parlak",olcek:3,derin:.12,puruz:.33,kesRenk:"#d39a88"},
 {ad:"Akciğer atardamarı",ac:"Sağ karıncıktan çıkıp aortun sol yanından dolanarak iki akciğere dallanan damar. Atardamar olduğu halde içinde kirli kan taşır; kan akciğerde temizlenir.",kes:1,et:[-1.2,2.0,1.35],
  kutu:[[-1.5,0.5,-1.95],[2.95,3.4,2.05]],h:0.034,sdf:boru(akc,0.08,[uc(PA[1],1),uc(PA[2],1)]),icMi:lumen(akc,0.06),
  renk:"#cdb3b6",renk2:"#a8808a",ogret:"#3a5fcd",islak:.5,gecis:.6,doku:"parlak",olcek:3,derin:.12,puruz:.33,kesRenk:"#b89aa2"},
 {ad:"Ana toplardamarlar",ac:"Biri baş ve ön taraftan, diğeri karın ve arka taraftan gelen iki kalın toplardamar. Vücudun kirli kanını sağ kulakçığa boşaltırlar.",et:[-2.8,3.3,-0.35],
  kutu:[[-4.0,0.4,-2.1],[4.3,3.65,0.2]],h:0.04,sdf:oyuk(function(x,y,z){return cok(VC,x,y,z)},0.1,UV,function(x,y,z){return Math.max(0.06-ra(x,y,z),0.06-la(x,y,z))}),icMi:oyukIc(function(x,y,z){return cok(VC,x,y,z)},0.1),renk2:"#3a2a4a",renk:"#474c7c",ogret:"#274690",doku:"parlak",olcek:3,derin:.12,puruz:.33},
 {ad:"Akciğer toplardamarları",ac:"Akciğerde oksijen almış temiz kanı sol kulakçığa getiren damarlar.",et:[2.6,2.72,1.05],
  kutu:[[1.2,0.95,-1.35],[3.45,3.3,1.8]],h:0.04,h:0.032,sdf:oyuk(function(x,y,z){return cok(PV,x,y,z,0.05)},0.07,UP,function(x,y,z){return 0.06-la(x,y,z)}),icMi:oyukIc(function(x,y,z){return cok(PV,x,y,z,0.05)},0.07),renk2:"#6a2430",renk:"#a8565f",ogret:"#e63946",doku:"parlak",olcek:3,derin:.12,puruz:.33},
 {ad:"Sağ kulakçık",ac:"Vücuttan dönen kirli (oksijeni azalmış) kanın toplandığı ince duvarlı üst odacık. Kanı alttaki sağ karıncığa geçirir. İç yüzünde tarak dişi gibi dizilmiş ince kas demetleri vardır.",ic:1,kes:1,et:[-1.75,1.55,-0.3],
  kutu:[[-2.2,1.2,-1.25],[-0.2,2.5,0.95]],h:0.045,sdf:astar(ra),icMi:icte(ra),renk:"#6d4a66",renk2:"#7d5470",ogret:"#4f7cc9",doku:"duz",doku2:"kivrim",olcek2:5,derin2:.6,puruz:.35,kesRenk:"#6d4a66"},
 {ad:"Sağ karıncık",ac:"Kirli kanı akciğere pompalayan alt odacık. Sol karıncığı önden ve sağdan hilal gibi sarar. Akciğer yakın olduğu için duvarı sol karıncıktan belirgin biçimde incedir.",ic:1,kes:1,et:[-1.05,-0.6,-0.75],
  kutu:[[-2.0,-2.6,-1.95],[0.6,1.0,1.4]],h:0.045,sdf:astar(rv),icMi:icte(rv),renk:"#6d4a66",renk2:"#80526a",ogret:"#3a5fcd",doku:"duz",doku2:"kivrim",olcek2:4,derin2:.7,puruz:.35,kesRenk:"#6d4a66"},
 {ad:"Sol kulakçık",ac:"Akciğerde temizlenip oksijen almış kanın döndüğü üst odacık. Kanı alttaki sol karıncığa geçirir.",ic:1,kes:1,et:[1.3,1.85,-0.7],
  kutu:[[0.3,1.2,-1.1],[2.2,2.45,1.0]],h:0.045,sdf:astar(la),icMi:icte(la),renk:"#9a4640",renk2:"#aa4e46",ogret:"#e76f51",doku:"duz",doku2:"parlak",olcek2:5,derin2:.3,puruz:.35,kesRenk:"#9a4640"},
 {ad:"Sol karıncık",ac:"Temiz kanı bütün vücuda basan odacık. Kalbin en kalın ve en güçlü kası bu odacığın çevresindedir; iç yüzü kas kirişleriyle girintili çıkıntılıdır.",ic:1,kes:1,et:[0.9,-1.2,-0.5],
  kutu:[[0.1,-2.75,-0.75],[1.6,1.1,0.75]],h:0.045,sdf:astar(lv),icMi:icte(lv),renk:"#9a4640",renk2:"#ad4a42",ogret:"#d62828",doku:"duz",doku2:"kivrim",olcek2:4,derin2:.7,puruz:.35,kesRenk:"#9a4640"},
 {ad:"Kapakçıklar",ac:"Kanın yalnız tek yöne akmasını sağlayan zar kapılar. Kulakçık ile karıncık arasındaki yelken biçimli kapaklar, ince iplerle karıncık duvarındaki kas tümseklerine bağlıdır; ipler kapağın ters dönmesini önler. Atardamarların çıkışında ise yarım ay biçimli cepler bulunur. Kalp sesi bu kapakların kapanma sesidir.",ic:1,kes:1,et:[0.95,0.62,-0.3],
  kutu:[[-1.8,-0.75,-0.5],[1.6,1.5,0.5]],pay:0.06,h:0.025,sdf:kapak,renk:"#eadbc6",ogret:"#f4d35e",doku:"duz",puruz:.38,kesRenk:"#e2cfb6"},
 {ad:"Odacıklar arası bölme",ac:"Kalbin sağ ve sol yarısını ayıran kalın kas duvar. Kirli kan ile temiz kanın birbirine karışmasını önler; kasılırken sol karıncıkla birlikte çalışır.",ic:1,et:[-0.05,-0.5,0.01],
  kutu:[[-1.0,-2.85,KZ-0.2],[0.75,1.0,KZ+0.02]],pay:0.06,h:0.03,sdf:function(x,y,z){var a=lv0(x,y,z),b=rv(x,y,z);return Math.max(vent0(x,y,z)+0.12,a-0.78,b-0.62,-a+0.03,-b+0.03,y-0.75,-2.55-y,z-(KZ-0.005),KZ-0.005-0.08*Q.kat-z)},
  renk:"#a8443b",ogret:"#8d5524",doku:"tanecik",olcek:9,derin:.15,puruz:.45},
 {ad:"Karıncık duvarı (kesit yüzü)",ac:"Kesitte kalp kasının kalınlığı görülür: sol karıncığın duvarı sağınkinin iki üç katı kalındır, çünkü kanı bütün vücuda o basar. Kas lifleri kalbin çevresinde sarmal dizilir; kasılınca kalp, sıkılan bir bez gibi burularak kanı dışarı atar.",ic:1,et:[1.75,-1.3,0.0],
  kutu:[[-2.2,-3.7,KZ-0.2],[2.25,1.2,KZ+0.02]],pay:0.06,h:0.05,sdf:function(x,y,z){var s=Math.max(z-(KZ-0.014),KZ-0.014-0.08*Q.kat-z);if(s>0.1)return s;var d=vent(x,y,z);if(d>0.1)return Math.max(d,s);return Math.max(d,s,0.01-lv(x,y,z),0.01-rv(x,y,z),-delik(x,y,z))},
  yonF:function(x,y,z){var ax=0.58*(1.0-y)/4.3;return [-(y+1.2)*0.25,1,0.0*(x-ax)]},renk:"#a03a33",ogret:"#c44536",doku:"kas",olcek:9,derin:.1,puruz:.5,islak:.5,benek:.15},
 {ad:"Taç damarlar ve oluk yağı",ac:"Kalbin kendi kasını besleyen damarlar (taç damarlar), kulakçıklarla karıncıkların arasındaki taç olukta ve karıncıkları ayıran oluklarda uzanır. Bu oluklar sağlıklı hayvanda da sarımsı beyaz yağla doludur; sığırda yağ serttir.",kes:1,et:[0.75,1.12,1.95],
  kutu:[[-2.5,-3.2,-2.25],[2.55,1.6,2.25]],h:0.038,sdf:tacYag,icMi:function(x,y,z){return Math.max(0,Math.min(1,0.5-(cok(TD,x,y,z)-0.012)*40))},
  renk:"#ead7a2",renk2:"#6e1f2a",ogret:"#f6e27a",doku:"yag",olcek:5,derin:.5,doku2:"parlak",derin2:.1,puruz:.4,kesRenk:"#e6d39a"}
 ]});
})();

/* YemAkıl Sağlık — gerçekçi 3 boyutlu model: karaciğer. Motor: saglik3g.js. İlaç ve doz yazılmaz.
   Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. Bakılan yüz, damarların girdiği iç yüzdür (+z); kubbeli yüz diyaframa (-z) yaslanır.
   Karaciğerin kendi düzlemi (u: sol loptan sağ lopa, v: karın kenarından sırt kenarına) x-y düzleminde 0,38 radyan döndürülmüştür. Kesit düzlemi z=-0,1. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,sm=Q.smin,sx=Q.smax,L=Q.L;
var AC=Math.cos(0.38),AS=Math.sin(0.38),OY=0.1,RA=11,ZA=9.7,KZ=-0.2;
function W(p){return [p[0]*AC-p[1]*AS,p[0]*AS+p[1]*AC+OY,p[2]]}
function yol(P,r,ad){return Q.yol(P.map(W),r,false,ad||6)}
function ss(a,b,t){t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)}
function g2(u,v,cu,cv,su,sv){u=(u-cu)/su;v=(v-cv)/sv;return Math.exp(-u*u-v*v)}
/* eğri boru uzaklığı: kutusunun dışında en az 0,3 uzak sayılır (yumuşak birleştirme ve gürültü sahte yüzey açmasın) */
function yD(Y,x,y,z,k){var d=Q.yolD(Y,x,y,z,k);return x<Y.mn[0]||y<Y.mn[1]||z<Y.mn[2]||x>Y.mx[0]||y>Y.mx[1]||z>Y.mx[2]?d+0.3:d}
/* damarın kesik ucu: yolun başında (b=0) ya da sonunda (b=1) eksene dik düzlem; boru duvarıyla birlikte ağzı açık, duvar kalınlığı görünür */
function uc(Y,b){var C=Y.C,n=C.length,p=b?C[n-1]:C[0],q=b?C[n-2]:C[1],dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;dx/=l;dy/=l;dz/=l;
 return function(x,y,z){return (x-p[0])*dx+(y-p[1])*dy+(z-p[2])*dz+0.03}}
function boru(f,t,U){return function(x,y,z){var d=Q.duvar(f(x,y,z),t),j;for(j=0;j<U.length;j++)d=Math.max(d,U[j](x,y,z));return d}}
/* dolu damar, yalnız kesik ucunda oyuk: uçta duvar kalınlığı ve damar boşluğu görünür, ince duvar ızgarada delinmez */
function oyuk(f,w,U,ek){return function(x,y,z){var d=f(x,y,z),g=d+w,j,u;for(j=0;j<U.length;j++){u=U[j](x,y,z);d=Math.max(d,u,-Math.max(g,-u-0.5))}return ek?Math.max(d,ek(x,y,z)):d}}
function oyukIc(f,w){return function(x,y,z){return f(x,y,z)<-w+0.012}}
function lumen(f,e){return function(x,y,z){return f(x,y,z)<-e}}
function cok(A,x,y,z,k){var d=1e9,i;for(i=0;i<A.length;i++)d=k?sm(d,yD(A[i],x,y,z),k):Math.min(d,yD(A[i],x,y,z));return d}
/* ---- karaciğer gövdesi: kubbeli diyafram yüzü (büyük küre), hafif çukur iç yüz, köşeleri yuvarlak dikdörtgene yakın dış çizgi ---- */
function cizgi(u,v){var ro=Math.sqrt(u*u+v*v)||1e-6,c=u/ro,s=v/ro,a=c<0?3.75:3.95,b=(c<0?1.95:2.15)*(s<0?1:0.98),n=2.7,
  r=Math.pow(Math.pow(Math.abs(c)/a,n)+Math.pow(Math.abs(s)/b,n),-1/n),t=Math.atan2(v,u);
 return (ro-r-0.09*Math.sin(3*t+1.1)-0.06*Math.sin(5*t+0.4)-0.04*Math.sin(8*t+2))*0.85}
function kcU(u,v,z){var dA=L(u-0.1,v-0.45,z-ZA)-RA;if(dA>0.7)return dA;
 var d2=cizgi(u,v);if(d2>0.7)return d2;
 /* karın kenarında göbek damarı (yuvarlak bağ) çentiği ve safra kesesi çukuru; sırt kenarında yemek borusu çentiği */
 d2=sx(d2,-(L(u+0.72-0.06*(v+2),Math.max(0,v+1.2),0)-0.15-0.12*Math.max(0,-1.2-v)),0.14);
 d2=sx(d2,-(L(u-1.0,Math.max(0,v+1.75),0)-0.26),0.22);
 d2=sx(d2,-(L(u+1.15,v-2.25,0)-0.42),0.3);
 /* iç yüz: karaciğer kapısı çukuru, kırkbayır ve börkenek izleri, kuyruk ve dörtgen lop kabarıklığı, safra kesesi yatağı; karın kenarına doğru incelir */
 var zv=0.3-0.34*g2(u,v,0.3,0.32,0.75,0.33)-0.3*g2(u,v,-1.3,0.2,1.15,1.0)-0.2*g2(u,v,-2.8,-0.4,0.9,0.9)+0.22*g2(u,v,0.25,1.25,0.95,0.55)+0.12*g2(u,v,0.05,-0.9,0.55,0.7)
  -0.18*Math.exp(-Math.pow((u-0.95-0.12*(v+0.5))/0.33,2))*ss(0.1,-0.5,v)+0.1*g2(u,v,2.3,-0.2,1.1,1.1)-0.16*g2(u,v,2.9,1.0,0.8,0.7)-0.42*ss(-0.7,-2.1,v)-0.14*ss(-2.4,-3.8,u);
 var d=sx(sx(d2,dA,0.45),z-zv,0.12);
 return d+0.05*(Q.fbm(u*1.3+3,v*1.3,z*1.3,3)-0.5)+0.012*(Q.fbm(u*5,v*5,z*5,2)-0.5)}
function kc(x,y,z){y-=OY;return kcU(x*AC+y*AS,-x*AS+y*AC,z)}
/* lop sınırları (sığırda derin yarık yoktur; sınırlar göbek çentiği, safra kesesi yatağı ve kapıdan geçer).
   Dört lop aynı ızgarada hazırlanır ve sınırda 0,15 üst üste biner: köşeler birebir çakıştığı için arada çizgi ya da titreme olmaz. */
var BN=0.15;
function lop(n){return function(x,y,z){y-=OY;var u=x*AC+y*AS,v=-x*AS+y*AC,d=kcU(u,v,z),s1=u+0.72-0.05*v,s2=0.85+0.08*v-u;
 if(n===0)return Math.max(d,s2-BN);if(n===1)return Math.max(d,s1-BN);
 if(n===3)return Math.max(d,-s1-BN,-s2-BN,v-0.3-BN);
 d=Math.max(d,-s1-BN,-s2-BN,0.3-v-BN);
 /* kuyruk lobun iki çıkıntısı: sağ lopun üzerine yassı bir dil gibi uzanan kuyruk çıkıntısı ve kapının üstündeki meme çıkıntısı */
 var w=1-0.3*(u-2.4)/1.5,c=E(u,(v-1.5-0.1*(u-2.4))/w,z-0.02*(u-2.4)*(u-2.4),[2.4,0,0.36],[1.5,0.62,0.2])*0.8+0.04*(Q.fbm(u*1.6,v*1.6,z*1.6+3,2)-0.5);c=Math.min(c,E(u,v,z,[0.05,0.78,0.34],[0.5,0.3,0.24]));
 return sm(d,c,0.16)}}
/* ---- safra kesesi ve kanalları ---- */
var SK=yol([[0.84,-0.5,0.36],[0.9,-1.0,0.5],[1.0,-1.7,0.58],[1.08,-2.4,0.55],[1.13,-2.95,0.47]],function(t){return t<0.2?0.1+0.2*t/0.2*t/0.2:t<0.75?0.3+0.24*Math.sin((t-0.2)/0.55*Math.PI/2):0.54*Math.sqrt(Math.max(0.03,1-Math.pow((t-0.75)/0.27,2)))},8),
 SAF=[yol([[0.75,0.3,0.05],[0.95,-0.05,0.45],[1.15,-0.5,0.95],[1.6,-1.45,1.6],[2.3,-2.4,2.2]],0.11,6),yol([[0.84,-0.5,0.36],[0.78,-0.3,0.62],[0.98,-0.12,0.55]],0.08,5),yol([[0.05,0.3,0.02],[0.5,0.12,0.3],[0.95,-0.05,0.45]],0.085,5)],
 KAPI=[yol([[2.5,-2.1,1.75],[2.05,-1.25,1.7],[1.3,-0.5,1.25],[0.62,0.12,0.6],[0.36,0.34,-0.15]],function(t){return 0.34-0.03*t},8),yol([[3.1,-0.9,2.0],[2.5,-1.0,1.85],[1.95,-1.1,1.65]],function(t){return 0.2+0.04*t},6)],
 ATAR=[yol([[2.9,-0.2,1.9],[2.2,0.15,1.75],[1.5,0.1,1.3],[0.95,0.5,0.95],[0.5,0.62,0.5],[0.2,0.5,0.0]],function(t){return 0.13-0.02*t},8),yol([[0.8,0.55,0.8],[1.05,0.15,0.75],[0.98,-0.4,0.66]],0.06,5)],
 CAVA=yol([[3.95,2.75,0.1],[3.1,2.38,-0.15],[1.9,2.15,-0.4],[0.7,2.1,-0.62],[-0.05,2.2,-1.2],[-0.3,2.4,-2.4]],function(t){return 0.42+0.03*Math.sin(t*9)},8);
/* ---- kesit düzlemindeki damar ağaçları ---- */
function ag(L0){return L0.map(function(p){return yol(p[0].map(function(q){return [q[0],q[1],KZ]}),function(t){return p[1]+(p[2]-p[1])*t},6)})}
var KT=ag([[[[3.5,-0.2],[3.1,0.7],[2.2,1.5],[1.45,1.98]],0.07,0.25],[[[3.6,1.25],[2.9,1.3],[2.4,1.3]],0.06,0.13],[[[-3.3,-0.2],[-2.4,0.6],[-1.1,1.35],[0.3,1.92]],0.07,0.25],[[[-2.7,1.35],[-2.1,1.1],[-1.7,0.98]],0.06,0.13],[[[0.95,1.0],[0.9,1.45],[0.85,1.9]],0.08,0.17]]),
    KD=ag([[[[0.36,0.34],[-0.6,0.1],[-1.6,-0.4],[-2.8,-0.7]],0.24,0.07],[[[-0.9,0.0],[-1.2,-0.9],[-1.2,-1.5]],0.14,0.06],[[[-1.8,-0.45],[-2.1,-0.9],[-2.3,-1.4]],0.11,0.05],
     [[[0.36,0.34],[1.3,0.3],[2.1,0.22],[2.75,0.25]],0.24,0.08],[[[1.5,0.3],[1.9,-0.7],[2.0,-1.6]],0.14,0.06],[[[2.3,0.22],[2.7,-0.2],[3.0,-0.6]],0.11,0.05],[[[0.25,0.25],[0.1,-0.8],[-0.1,-1.6]],0.13,0.06],[[[1.9,0.25],[2.3,0.7],[2.6,0.85]],0.1,0.05]]);
function ic(A){return function(x,y,z){var d=cok(A,x,y,z,0.05);return Math.max(Q.duvar(d,0.045),z-KZ)}}
/* diyafram: yalnız sırt kenarının arkasında kalan bölümü, soluk renkle (asıl konu karaciğerdir) */
function diyafram(x,y,z){y-=OY;var u=x*AC+y*AS,v=-x*AS+y*AC,s=L(u-0.1,v-0.45,z-ZA),k=Math.max(L(u-0.1,v-0.2,0)-3.75,0.75-v+0.5*(Q.fbm(u*0.5,3,1,2)-0.5));if(k>0.5)return k;
 return Math.max(Math.abs(s-RA-0.22)-0.05*Q.kat,k)}
function kutu(Y,p){p=p||0;return [[Y.mn[0]+0.3-p,Y.mn[1]+0.3-p,Y.mn[2]+0.3-p],[Y.mx[0]-0.3+p,Y.mx[1]-0.3+p,Y.mx[2]-0.3+p]]}
var RK="#6a2a22",KK="#8a4334",lopOz={kes:1,h:0.055,kutu:[[-3.85,-3.1,-1.45],[4.0,3.25,0.75]],renk:RK,doku:"parlak",olcek:1.7,derin:.3,puruz:.28,islak:.95,benek:.75,gecis:.35,kesRenk:KK};
function P(o,e){for(var k in lopOz)if(!(k in o))o[k]=lopOz[k];return o}
window.sg3Model("karaciger",{gercekci:true,ad:"Karaciğer",hedef:[0.1,0.25,0.1],uzak:16.5,yaw:0.4,pitch:0.2,kesZ:KZ,h:0.055,
 bakis:[{ad:"İç yüz",yaw:0.4,pitch:0.2},{ad:"Sırt kenarı",yaw:-0.2,pitch:0.72,uzak:15.5},{ad:"Kesit",yaw:0.15,pitch:0.1,kes:true}],
 not:"Karaciğerin damarların girip çıktığı iç yüzüne bakılıyor; arkada, sırt kenarının gerisinde görünen soluk zar diyaframın bir bölümüdür. Sığır karaciğeri tek parça görünür; loplar derin yarıklarla ayrılmaz. Kesit açılınca karaciğerin içinde, kapıdan dağılan damar dalları ile kanı üst kenardaki ana toplardamara taşıyan damarlar görünür.",
 parca:[
 P({ad:"Sağ lop",ac:"Karaciğerin en büyük ve en kalın lopu; hayvanda sırta yakın durur. Sığırın karaciğeri tek parça gibi görünür; loplar birbirinden derin yarıklarla ayrılmaz. Sağlıklı karaciğerin yüzeyi düzgün, parlak ve kızıl kahverengidir; kenarları keskindir.",et:[3.05,0.6,0.5],
  sdf:lop(0),ogret:"#b5523b"}),
 P({ad:"Sol lop",ac:"Karaciğerin öbür büyük lopu; hayvanda öne ve aşağıya doğru uzanır, sağ loptan incedir. Sağ lopla arasında derin bir yarık yoktur; birlikte tek bir gövde oluştururlar. İç yüzünde börkenek ve kırkbayırın yaslandığı hafif çukurlar bulunur.",et:[-2.75,-1.3,0.45],
  sdf:lop(1),ogret:"#e09f3e"}),
 P({ad:"Kuyruk lop",ac:"Kapının üstünde, ana toplardamarın yanında kalan lop. Sağ lopun üzerine dil gibi uzanan uzun bir çıkıntısı (kuyruk çıkıntısı) ve kapıya sarkan küçük bir meme çıkıntısı vardır. Sağ böbrek, kuyruk çıkıntısına yaslanır.",et:[1.55,2.45,0.85],
  sdf:lop(2),ogret:"#6aa84f",kesRenk:KK}),
 P({ad:"Dörtgen lop",ac:"Safra kesesi yatağı ile göbek damarı çentiği arasında kalan küçük lop. Damarların karaciğere girdiği kapının hemen altındadır.",et:[0.35,-1.35,0.5],
  sdf:lop(3),ogret:"#3d85c6"}),
 {ad:"Safra kesesi",ac:"Karaciğerin iç yüzündeki yatağına yapışık, armut biçimli kese; dibi karaciğerin kenarından dışarı sarkar. Karaciğerin ürettiği safrayı biriktirir ve koyulaştırır. Sığırda günde litrelerce safra üretilir.",et:[1.95,-2.2,1.05],
  kutu:kutu(SK),h:0.04,sdf:function(x,y,z){var d=yD(SK,x,y,z,0.1);return d<0.3?d+0.03*(Q.fbm(x*2,y*2,z*2,2)-0.5):d},renk:"#3f7040",ogret:"#2a9d5c",doku:"parlak",olcek:3.5,derin:.14,puruz:.2,islak:1,gecis:.95,benek:.5},
 {ad:"Safra kanalı",ac:"Safrayı karaciğerden ve safra kesesinden ince bağırsağın başına (onikiparmak bağırsağı) taşıyan kanal. Karaciğerden gelen kanal ile kesenin kanalı kapının önünde birleşir. Safra yağların sindirimine yardım eder.",et:[2.05,-0.75,1.72],
  kutu:[[-0.2,-1.9,-0.1],[3.25,0.75,2.4]],h:0.03,sdf:oyuk(function(x,y,z){return cok(SAF,x,y,z,0.05)},0.055,[uc(SAF[0],1)]),icMi:oyukIc(function(x,y,z){return cok(SAF,x,y,z,0.05)},0.055),renk2:"#5d6a2c",renk:"#93a35a",ogret:"#7cb518",doku:"parlak",olcek:4,derin:.1,puruz:.3},
 {ad:"Kapı toplardamarı",ac:"İşkembeden, mideden ve bağırsaklardan emilen besinleri taşıyan kanı karaciğere getiren kalın damar. Karaciğere gelen kanın büyük bölümü bu yoldan gelir; damarın girdiği yere karaciğer kapısı denir.",et:[1.4,0.1,1.58],
  kutu:[[-0.1,-1.6,-0.4],[3.4,0.9,2.45]],h:0.04,sdf:oyuk(function(x,y,z){return cok(KAPI,x,y,z,0.12)},0.09,[uc(KAPI[0],0),uc(KAPI[1],0)]),icMi:oyukIc(function(x,y,z){return cok(KAPI,x,y,z,0.12)},0.09),renk2:"#3a2648",renk:"#5d4a82",ogret:"#7b2cbf",doku:"parlak",olcek:3,derin:.12,puruz:.32},
 {ad:"Karaciğer atardamarı",ac:"Aorttan gelen, karaciğerin kendi dokusunu oksijenli kanla besleyen ince atardamar. Kapıda kapı toplardamarının yanından girer; bir dalı safra kesesine gider.",et:[2.6,0.95,1.9],
  kutu:[[-0.1,-0.3,-0.15],[3.2,1.3,2.15]],h:0.03,sdf:oyuk(function(x,y,z){return cok(ATAR,x,y,z,0.04)},0.06,[uc(ATAR[0],0)]),icMi:oyukIc(function(x,y,z){return cok(ATAR,x,y,z,0.04)},0.06),renk2:"#6a1c1c",renk:"#b93a32",ogret:"#d62828",doku:"parlak",olcek:4,derin:.1,puruz:.3},
 {ad:"Arka ana toplardamar",ac:"Karaciğerin üst (sırt) kenarına gömülü olarak geçen, vücudun arka yarısının kanını kalbe taşıyan kalın damar. Karaciğerden çıkan kan da buna katılır ve diyaframı delip kalbe ulaşır.",et:[2.5,3.75,0.3],
  kutu:kutu(CAVA,0.05),h:0.045,sdf:oyuk(function(x,y,z){return yD(CAVA,x,y,z,0.05)},0.11,[uc(CAVA,0),uc(CAVA,1)]),icMi:oyukIc(function(x,y,z){return yD(CAVA,x,y,z,0.05)},0.11),renk2:"#33284a",renk:"#454f86",ogret:"#3a5fcd",doku:"parlak",olcek:3,derin:.12,puruz:.32},
 {ad:"Diyafram",ac:"Göğüs ile karnı ayıran kubbe biçimli kas; kenarı kaslı, ortası parlak kirişlidir. Burada yalnız karaciğerin sırt kenarının arkasında kalan bölümü gösterilmiştir. Karaciğerin kubbeli, düzgün yüzü diyaframa yapışık durur; diyaframın öbür yanında akciğer ve kalp vardır.",et:[-2.1,3.2,-0.95],
  kutu:[[-4.3,-0.6,-2.0],[4.0,4.4,0.0]],h:0.05,sdf:diyafram,icMi:function(x,y,z){y-=OY;var u=x*AC+y*AS,v=-x*AS+y*AC;return Math.max(0,Math.min(1,0.5+(2.3+0.5*(Q.fbm(u*0.5,v*0.5,7,2)-0.5)-L(u-0.1,v-0.4,0))*3))},
  renk:"#b9958c",renk2:"#d6cabd",ogret:"#9e9e9e",doku:"parlak",olcek:2.5,derin:.18,doku2:"parlak",olcek2:3,derin2:.12,puruz:.45},
 {ad:"Karaciğer dokusu (kesit yüzü)",ac:"Karaciğerin içi sık, süngerimsi ve kızıl kahverengidir; kan dolu milyonlarca küçük hücre kümesinden oluşur. Kapıdan gelen besin yüklü kan bu dokuda süzülür, işlenir ve zararlı maddelerden arındırılır.",ic:1,et:[-1.5,-1.55,-0.11],
  kutu:[[-3.85,-3.1,KZ-0.2],[4.0,3.25,KZ+0.02]],pay:0.06,h:0.04,sdf:function(x,y,z){var d=Math.max(kc(x,y,z),z-(KZ-0.012),KZ-0.012-0.08*Q.kat-z);if(d>0.1)return d;return Math.max(d,-cok(KT,x,y,z,0.05)-0.02,-cok(KD,x,y,z,0.05)-0.02)},
  renk:"#a15c46",ogret:"#c98b6b",doku:"tanecik",olcek:15,derin:.3,puruz:.5},
 {ad:"Karaciğer toplardamarları",ac:"Karaciğerde işlenmiş kanı toplayıp üst kenardaki ana toplardamara boşaltan damarlar. Dışarıdan görünmezler; ancak kesitte ortaya çıkarlar.",ic:1,et:[-1.52,0.95,-0.2],
  kutu:[[-3.9,-1.6,KZ-0.35],[3.65,3.4,KZ+0.01]],pay:0.06,h:0.03,sdf:ic(KT),renk:"#4a5c9a",ogret:"#3a5fcd",doku:"duz",puruz:.35},
 {ad:"Kapı toplardamarı dalları",ac:"Kapı toplardamarı karaciğere girince dallara ayrılır ve besin yüklü kanı karaciğerin her yanına dağıtır. Kan burada işlendikten sonra karaciğer toplardamarlarına geçer.",ic:1,et:[1.1,0.86,-0.2],
  kutu:[[-3.3,-2.7,KZ-0.35],[3.0,1.9,KZ+0.01]],pay:0.06,h:0.03,sdf:ic(KD),renk:"#7a5a9c",ogret:"#7b2cbf",doku:"duz",puruz:.35}
 ]});
})();

/* Meme — gerçekçi 3 boyutlu model (motor: saglik3g.js). Eksenler: -x ön (baş tarafı), +y yukarı, +z hayvanın solu. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,F=Q.fbm;
var ZK=1.12,i,j;
function hyp(a,b){return Math.sqrt(a*a+b*b)}
/* yol uzaklığı: kutunun dışında gerçek uzaklık en az 0,3 fazladır (gürültü ve pay eklenince sahte yüzey çıkmasın) */
function yD(Y,x,y,z,k){var d=Q.yolD(Y,x,y,z,k);return (x<Y.mn[0]||x>Y.mx[0]||y<Y.mn[1]||y>Y.mx[1]||z<Y.mn[2]||z>Y.mx[2])?d+0.29:d}
/* ---- meme gövdesi: dört lob (ön lob karın altına doğru incelir, arka lob yukarı ve geriye taşar), ortada loblar arası oluk ---- */
function YB(x){return 1.15+0.18*x}                       /* üst taban (karın duvarına yapışma yüzü) */
function YT(x){return YB(x)+0.4-0.05*(x-0.4)*(x-0.4)}    /* asıcı bağların üst çizgisi */
function U0(x,y,z){var a=Math.sqrt(z*z+0.012);
 var d=E(x,y,a,[-1.3,-0.08,1.1],[2.0,1.58,1.24]);d=sm(d,E(x,y,a,[-2.9,0.52,0.92],[1.55,0.85,0.98]),0.6);
 var r=E(x,y,a,[1.45,-0.1,1.12],[1.9,1.85,1.3]);r=sm(r,E(x,y,a,[2.3,0.95,0.86],[1.15,1.3,0.95]),0.6);
 return sm(d,r,0.85)}
function U(x,y,z){var d=U0(x,y,z);if(d>0.5)return d;
 d=sx(d,y-YB(x),0.3);
 d+=0.13*(F(x*0.7+5,y*0.7,z*0.7,3)-0.47)+0.02*(F(x*3,y*3,z*3,2)-0.5);

 return d}
/* ---- meme başları: [taban x, taban y, uç x, uç y, z] ---- */
var MB=[[-1.5,-1.58,-1.68,-2.74,ZK],[1.45,-1.9,1.52,-2.86,ZK],[-1.5,-1.58,-1.68,-2.74,-ZK],[1.45,-1.9,1.52,-2.86,-ZK]];
var MT=MB.map(function(m){return Q.yol([[m[0],m[1]+0.3,m[4]],[m[2],m[3]+0.235,m[4]]],function(t){return 0.4-0.17*Math.pow(t,0.55)},false,5)});
function eks(m,s){var dx=m[0]-m[2],dy=m[1]-m[3],l=hyp(dx,dy);return [m[2]+dx/l*s,m[3]+dy/l*s,m[4]]}
var KAN=MB.map(function(m){return Q.yol([eks(m,-0.12),eks(m,0.5)],0.05,false,2)});                     /* meme başı kanalı */
var LUM=[0,1].map(function(q){var m=MB[q];return Q.yol([eks(m,0.5),eks(m,0.9),[m[0],m[1]+0.32,m[4]]],function(t){return 0.115+0.06*t},false,4)}); /* meme başı sarnıcı (sol) */
function T(x,y,z){var d=1e9;for(var k=0;k<4;k++)d=Math.min(d,yD(MT[k],x,y,z));return d}
function B(x,y,z){var u=U(x,y,z);if(y>-1||u>1.2)return u;return sm(u,T(x,y,z),0.22)}
function lum(x,y,z){return Math.min(yD(LUM[0],x,y,z),yD(LUM[1],x,y,z))}
function kan(x,y,z){var d=1e9;for(var k=0;k<4;k++)d=Math.min(d,yD(KAN[k],x,y,z));return d}
/* büzücü kas: meme başı ucunda kanalı saran halka (sol iki meme başı) */
var SPc=[0,1].map(function(q){return eks(MB[q],0.27)});
function sph0(x,y,z){return Math.min(E(x,y,z,SPc[0],[0.15,0.2,0.15]),E(x,y,z,SPc[1],[0.15,0.2,0.15]))}
/* meme sarnıcı: meme başının hemen üstündeki girintili çıkıntılı boşluk (sol iki lob) */
var CS=[0,1].map(function(q){var m=MB[q];return [m[0]+(q?0.05:-0.05),m[1]+0.58,ZK]});
function cis(x,y,z){var d=Math.min(E(x,y,z,CS[0],[0.6,0.36,0.44]),E(x,y,z,CS[1],[0.66,0.4,0.46]));return d<0.4?d+0.09*(F(x*2.6,y*2.6,z*2.6,2)-0.5):d}
/* büyük süt kanalları: sarnıcın tavanından bez dokusunun içine ağaç gibi dallanır */
var KY=[],KMN=[9,9,9],KMX=[-9,-9,-9];
function dalEkle(P,r0,r1){var Y=Q.yol(P,function(t){return r0+(r1-r0)*t},false,5);KY.push(Y);for(var k=0;k<3;k++){KMN[k]=Math.min(KMN[k],Y.mn[k]);KMX[k]=Math.max(KMX[k],Y.mx[k])}}
function icte(p,pay){return U0(p[0],p[1],p[2])<-pay&&p[1]<YB(p[0])-0.55}
[0,1].forEach(function(q){var c=CS[q],n=q?7:6,k;
 for(k=0;k<n;k++){var a=(q?-1.15:-1.25)+k/(n-1)*(q?2.45:2.3)+0.07*Math.sin(k*5.3+q),Lm=q?3.0:2.6,e,zz=0.05*Math.sin(k*2.4+q*1.3);
  for(;Lm>0.5;Lm-=0.1){e=[c[0]+Math.sin(a)*Lm,c[1]+0.15+Math.cos(a)*Lm,ZK];if(icte(e,0.3))break}
  var b0=[c[0]+Math.sin(a)*0.42,c[1]+0.12+Math.cos(a)*0.22,ZK],kv=0.22*Math.sin(k*3.7+q*2),m1=[c[0]+Math.sin(a+kv*0.5)*Lm*0.4,c[1]+0.15+Math.cos(a+kv*0.5)*Lm*0.4,ZK+zz],m2=[c[0]+Math.sin(a-kv*0.3)*Lm*0.72,c[1]+0.15+Math.cos(a-kv*0.3)*Lm*0.72,ZK-zz];
  dalEkle([b0,m1,m2,e],0.105,0.04);
  [[m1,0.62,0.42],[m1,-0.7,0.36],[m2,0.75,0.34],[m2,-0.6,0.3]].forEach(function(s,t){var bb=a+s[1]+0.1*Math.sin(k*1.9+t*2.3),l=Lm*s[2],u;
   for(;l>0.2;l-=0.08){u=[s[0][0]+Math.sin(bb)*l,s[0][1]+Math.cos(bb)*l,ZK+0.04*Math.sin(k+t*1.7)];if(icte(u,0.25))break}
   if(l>0.2)dalEkle([s[0],[s[0][0]+Math.sin(bb+0.25)*l*0.5,s[0][1]+Math.cos(bb+0.25)*l*0.5,ZK],u],0.055,0.028)})}});
function kanalD(x,y,z){var dx=Math.max(KMN[0]-x,0,x-KMX[0]),dy=Math.max(KMN[1]-y,0,y-KMX[1]),dz=Math.max(KMN[2]-z,0,z-KMX[2]);if(dx+dy+dz>0.3)return Math.sqrt(dx*dx+dy*dy+dz*dz);
 var d=1e9;for(var k=0;k<KY.length;k++)d=Math.min(d,yD(KY[k],x,y,z));return d}
/* süt kesecikleri: bir kanal ucundaki salkım, çok büyütülmüş */
var AC=[2.2,0.25,ZK+0.05],AK=[];for(i=0;i<16;i++){var u1=(i+0.5)/16*2-1,f1=i*2.39996,r1=Math.sqrt(1-u1*u1);AK.push([AC[0]+0.21*r1*Math.cos(f1),AC[1]+0.21*u1,AC[2]+0.21*r1*Math.sin(f1)])}
var AD=Q.yol([[AC[0]-0.52,AC[1]-0.42,ZK],[AC[0]-0.22,AC[1]-0.2,ZK+0.03],AC],0.045,false,4);
/* ---- deri ve boşluklar ---- */
function hol(x,y,z,u){var d=u+0.13;if(y<-0.6){if(z>0)d=Math.min(d,lum(x,y,z)-0.008);d=Math.min(d,kan(x,y,z))}return d}
function deri(x,y,z,g){var u=U(x,y,z),b=(y>-1||u>1.2)?u:sm(u,T(x,y,z),0.22);if(b>0.3)return b;var d=Math.max(b+(g||0),-hol(x,y,z,u));if(z>0&&y<-1.9)d=Math.max(d,-Math.max(sph0(x,y,z)-0.006,b+0.08));return d}
function kr(t){return t<0?0:t>1?1:t}
/* derinin üst kenarı: arkada ve yanda deri kaldırılmış gibi, altındaki yan asıcı bağ görünür */
function ustS(x,y,z){var t=kr((x+2.6)/1.2);return y-(YB(x)-0.3-0.55*t*t*(3-2*t)+0.14*(F(x*1.3,5,z*1.3,2)-0.5))}
function ust(x,y,z){return y-(YB(x)-0.3+0.1*(F(x*1.5,3,z*1.5,2)-0.5))}        /* derinin üst kenarı; üstü meme tabanı */
function bas(x,y,z){var d=1e9;for(var k=0;k<4;k++){var m=MB[k];d=Math.min(d,Math.max(hyp(x-m[0],z-m[4])-0.5,y-(m[1]+0.6)))}return d}  /* meme başı bölgesi */
function icYuz(x,y,z){return hol(x,y,z,U(x,y,z))<0.06?1:0}
/* ---- asıcı bağlar ---- */
function orta(x,y,z){var yt=YT(x),d=Math.max(Math.abs(z)-0.05*Q.kat,y-yt,(YB(x)-0.6)-y);return sx(d,Math.max(-2.3-x,x-2.95),0.12)+0.02*(F(x*4,y*4,z*4,2)-0.5)}
/* ---- süt damarı ve lenf düğümü ---- */
var SD=[1,-1].map(function(s){return Q.yol([[-2.0,0.6,0.95*s],[-2.6,0.98,1.02*s],[-3.2,1.12,1.1*s],[-3.8,0.95,0.86*s],[-4.4,1.14,1.02*s],[-5.0,1.0,0.84*s],[-5.5,1.22,0.9*s],[-5.75,1.6,0.9*s]],function(t){return 0.2-0.03*Math.sin(t*19)-0.03*t},false,7)});
/* deri altı toplardamarları: yan yüze izdüşürülmüş, yarı gömülü, dallı ve kıvrımlı borular (iki yanda aynı) */
var DVY=[];
[[[-2.9,0.05],[-2.1,-0.12],[-1.2,0.1],[-0.2,-0.2],[0.8,0.02],[1.7,-0.18],[2.6,0.12],0.07,0.05],[[-1.2,0.1],[-1.5,-0.6],[-1.25,-1.15],0.052,0.04],[[0.8,0.02],[0.55,-0.75],[0.95,-1.4],0.052,0.04],[[-0.2,-0.2],[-0.45,-0.85],0.048,0.04],[[1.7,-0.18],[2.05,-0.8],[1.85,-1.3],0.05,0.04],[[-2.1,-0.12],[-2.3,-0.6],0.046,0.04],[[2.6,0.12],[2.9,0.55],0.048,0.04],[[0.55,-0.75],[0.1,-1.1],0.044,0.038]].forEach(function(D,di){var n=D.length-2,r0=D[n],r1=D[n+1],P=[],k,t;
 for(k=0;k<n-1;k++)for(t=0;t<4;t++){var f=t/4,x=D[k][0]+(D[k+1][0]-D[k][0])*f,y=D[k][1]+(D[k+1][1]-D[k][1])*f,w=0.09*Math.sin((k*4+t)*1.9+di*2.1);P.push([x+w*0.5,y+w])}P.push(D[n-1]);
 var Z=[];P.forEach(function(q){var lo=0.6,hi=3.4,m;if(U(q[0],q[1],lo)>0)return;for(var it=0;it<24;it++){m=(lo+hi)/2;if(U(q[0],q[1],m)<0)lo=m;else hi=m}Z.push([q[0],q[1],lo-0.012])});
 if(Z.length>2)DVY.push(Q.yol(Z,function(t){return r0+(r1-r0)*t},false,3))});
function damar(x,y,z){var a=Math.abs(z),d=1e9;for(var k=0;k<DVY.length;k++)d=Math.min(d,yD(DVY[k],x,y,a,0.03));return d}
/* ---- bez dokusu (sol yarım; kesit yüzünde lobüller görünsün diye kesit düzleminin iki yanında iki dilim) ---- */
function bez(x,y,z){var d=Math.max(0.1-z,Math.min(z-(ZK-0.015),(ZK+0.13)-z));if(d>0.2)return d;var u=U(x,y,z);d=Math.max(d,u+0.155,ust(x,y,z)+0.03);if(d>0.2)return d;
 d=Math.max(d,-(cis(x,y,z)-0.012),-(kanalD(x,y,z)-0.012),-(K(x,y,z,AC,0.46)));if(y<-0.6)d=Math.max(d,-(lum(x,y,z)-0.012));return d}
window.sg3Model("meme",{gercekci:true,ad:"Meme",hedef:[-0.5,-0.35,0.2],uzak:17,yaw:0.5,pitch:0.12,kesZ:ZK,h:0.05,ao:0.4,
 bakis:[{ad:"Sol yan",yaw:0.5,pitch:0.12},{ad:"İçi",yaw:0.12,pitch:0.05,kes:true,uzak:15,hedef:[0,-0.6,0.6]},{ad:"Arkadan",yaw:1.5,pitch:0.1,uzak:16,hedef:[0,-0.2,0]},{ad:"Alttan",yaw:0.75,pitch:-0.95,uzak:16,hedef:[0,-0.8,0]}],
 not:"Hayvanın sol yanından bakış: baş taraf solda. Öne uzanan kıvrımlı damarlar süt damarlarıdır. Üst kuşakta deri kaldırılmış gibi gösterilir; altındaki sedef renkli lifli tabaka memeyi taşıyan yan bağlardır, ortadaki ince perde orta bağdır. Kesit açılınca sol ön ve sol arka lobun içi görünür: bez dokusu, süt kanalları, meme sarnıcı, meme başı sarnıcı ve meme başı kanalı. Renkli düğmesi her yapıyı ayrı renkle gösterir.",
 parca:[
 {ad:"Ön loblar",ac:"Meme, iki önde iki arkada dört ayrı lobdan oluşur. Her lobun süt bezi ve meme başı kendine aittir; bir lobun sütü ötekine geçmez, bu yüzden hastalık da çoğu zaman tek lobda kalır. Ön loblar karın altına doğru incelerek uzanır. Deri ince, yumuşak ve seyrek kıllıdır; altındaki toplardamarlar dışarıdan kabarık görünür.",kes:1,et:[-2.3,0.0,2.2],
  kutu:[[-4.1,-1.75,-2.5],[0.05,1.4,2.5]],sdf:function(x,y,z){if(x>0.6)return x-0.3;var q=bas(x,y,z),d=deri(x,y,z,0.07*kr(x/0.2)+0.07*kr(-q/0.14));return d>0.3?d:Math.max(d,x-0.22,ustS(x,y,z),-q-0.15)},icMi:icYuz,
  renk:"#e3b0a2",ogret:"#f2a541",doku:"tanecik",olcek:11,derin:.2,puruz:.6,kadife:.55,benek:.75,gecis:.6,islak:.12,renk2:"#ecd2c2",doku2:"tanecik",olcek2:5,derin2:.2,kesRenk:"#dca594"},
 {ad:"Arka loblar",ac:"Arkadaki iki lob. Ön loblardan daha büyüktür ve sütün yarıdan fazlasını verir. Arkada yukarıya, bacak arasına doğru yükselir; iki yarım arasındaki oluk arkadan bakınca belirgindir.",kes:1,et:[1.9,0.1,2.4],
  kutu:[[-0.05,-2.2,-2.6],[3.6,2.0,2.6]],sdf:function(x,y,z){if(x<-0.6)return -x-0.3;var q=bas(x,y,z),d=deri(x,y,z,0.07*kr(-x/0.2)+0.07*kr(-q/0.14));return d>0.3?d:Math.max(d,-x-0.22,ustS(x,y,z),-q-0.15)},icMi:icYuz,
  renk:"#e3b0a2",ogret:"#e07a5f",doku:"tanecik",olcek:11,derin:.2,puruz:.6,kadife:.55,benek:.75,gecis:.6,islak:.12,renk2:"#ecd2c2",doku2:"tanecik",olcek2:5,derin2:.2,kesRenk:"#dca594"},
 {ad:"Meme başları",ac:"Her lobun altında bir meme başı vardır; ön meme başları çoğu zaman arkadakilerden biraz uzundur. Derisi kılsızdır, yağ ve ter bezi yoktur; bu yüzden çabuk kurur ve çatlar. Kalın duvarında sağımda kanla dolup sertleşen damarlar bulunur. Süt, sağımda ve emmede buradan dışarı alınır.",kes:1,et:[-1.87,-2.1,1.22],
  kutu:[[-2.2,-3.05,-1.7],[2.05,-1.15,1.7]],h:0.03,sdf:function(x,y,z){var q=bas(x,y,z);if(q>0.5)return q-0.2;var d=deri(x,y,z,0.07*kr(q/0.14)+0.011*Math.sin(y*42+3*Math.sin(x*9+z*7))*kr(-q/0.2)*kr((-1.75-y)/0.25));return d>0.3?d:Math.max(d,q-0.15)},icMi:icYuz,
  renk:"#e3ac9f",ogret:"#c44536",doku:"tanecik",olcek:15,derin:.18,puruz:.45,islak:.45,gecis:.65,benek:.6,renk2:"#edc3b8",doku2:"kivrim",olcek2:9,derin2:.5,puruz2:.3,kesRenk:"#d48f84"},
 {ad:"Ortadaki asıcı bağ",ac:"Memeyi sağ ve sol yarıya ayıran, yukarıda karın duvarına ve leğen kemiğinin altındaki kirişe tutunan esnek, güçlü perde. Memenin asıl taşıyıcısıdır; alt kenarı dışarıdan iki yarım arasındaki oluk olarak görülür. Yaşla ya da çok ağır memede gevşerse oluk kaybolur, meme sarkar ve meme başları yana açılır.",et:[0.5,1.62,0.02],
  kutu:[[-2.5,0.1,-0.3],[3.1,2.25,0.3]],h:0.045,sdf:orta,renk:"#e6dccb",ogret:"#3d85c6",doku:"kas",yon:[0,1,0],olcek:6,derin:.5,puruz:.4,islak:.5,benek:.4},
 {ad:"Yan asıcı bağlar",ac:"Memeyi iki yandan ve arkadan saran, lif yönünden zengin, esnemeyen ince perdeler; modelde derinin üst kuşağı kaldırılmış gibi gösterilir, altındaki sedef renkli lifli tabaka budur. Yukarıda leğen kemiğinin altındaki kirişten başlar, memenin yan yüzünde derinin altından aşağı iner ve bez dokusunun içine ince bölmeler gönderir. Orta bağla birlikte memeyi bir beşik gibi taşır.",kes:1,et:[1.9,0.95,2.0],
  kutu:[[-2.9,-0.1,-2.5],[3.6,1.95,2.5]],sdf:function(x,y,z){var d=deri(x,y,z,0.03);return d>0.3?d:Math.max(d,-ustS(x,y,z)-0.12,ust(x,y,z)-0.02)},
  renk:"#e9dfcf",ogret:"#6fa8dc",doku:"kas",yon:[0.12,1,0],olcek:5,derin:.55,puruz:.38,islak:.55,benek:.45,gecis:.5,kesRenk:"#ddd2c0"},
 {ad:"Deri altı toplardamarları",ac:"Meme derisinin hemen altında, dışarıdan kabarık ve kıvrımlı görünen dallı toplardamarlar. Memeden dönen kanı toplar; önde süt damarına, arkada bacak arasındaki damarlara boşalır. Süt verimi arttıkça kalınlaşır ve belirginleşir.",kes:1,et:[0.83,-0.01,2.38],
  kutu:[[-3.2,-1.7,-2.65],[3.2,0.9,2.65]],pay:0.1,h:0.03,sdf:damar,
  renk:"#c49aa4",ogret:"#3b5bdb",doku:"tanecik",olcek:11,derin:.15,puruz:.5,kadife:.4,gecis:.6,benek:.5,kesRenk:"#8a6f95"},
 {ad:"Meme tabanı (yağ ve gevşek bağ dokusu)",ac:"Memenin karın duvarına yaslanan üst yüzü. Bez dokusunun üstünü yağ ve gevşek bağ dokusu örter; memeye giren atardamar, memeden çıkan toplardamarlar, lenf damarları ve sinirler buradan geçer.",kes:1,et:[-2.55,0.69,0.6],
  kutu:[[-4.1,0.0,-2.4],[3.6,2.0,2.4]],sdf:function(x,y,z){var u=U(x,y,z);return u>0.3?u:Math.max(u,-ust(x,y,z))},
  renk:"#e6cf9c",ogret:"#d8c27a",doku:"yag",olcek:4,derin:.5,puruz:.45,kesRenk:"#e2c990"},
 {ad:"Süt damarı",ac:"Memenin ön ucundan çıkıp karın altında, derinin hemen altında öne doğru uzanan kalın, kıvrımlı toplardamar. Memeden dönen kanı kalbe doğru taşır ve önde karın duvarındaki bir delikten (süt kuyusu) içeri girer. Bir litre süt için memeden yüzlerce litre kan geçer; bu yüzden yüksek verimli ineklerde çok belirgindir.",et:[-4.4,1.36,1.02],
  kutu:[[-5.95,0.3,-1.4],[-1.8,1.85,1.4]],h:0.04,sdf:function(x,y,z){return Math.min(yD(SD[0],x,y,z,0.03),yD(SD[1],x,y,z,0.03))+0.02*(F(x*3,y*3,z*3,2)-0.5)},
  renk:"#5f5f8e",ogret:"#3b5bdb",doku:"parlak",olcek:3,derin:.12,puruz:.3,islak:.7,benek:.5},
 {ad:"Meme lenf düğümü",ac:"Arka lobların üstünde, her yanda bulunan fasulye biçimli düğüm. Memeden gelen lenf sıvısını süzer ve mikropla savaşır; meme iltihabında büyür ve arkadan, memenin üst kenarında elle hissedilir.",et:[2.75,1.98,0.75],
  kutu:[[2.2,1.4,-1.2],[3.3,2.1,1.2]],h:0.03,sdf:function(x,y,z){var a=Math.abs(z),c=[2.75,YB(2.75)+0.1,0.72];return sx(E(x,y,a,c,[0.42,0.25,0.3]),-(K(x,y,a,[c[0]-0.1,c[1]+0.33,c[2]-0.25],0.26)),0.08)+0.015*(F(x*5,y*5,z*5,2)-0.5)},
  renk:"#b08f7c",ogret:"#8d8d8d",doku:"parlak",olcek:4,derin:.15,puruz:.3},
 {ad:"Süt bezi dokusu (lobüller)",ac:"Memenin süt yapan asıl dokusu. İnce bağ dokusu bölmeleriyle üzüm salkımı gibi küçük lobüllere ayrılır; her lobülde yüzlerce süt keseciği vardır. Sağılan inekte pembe-turuncu, dolgun ve süngerimsidir; kuru dönemde küçülür, yerini yağ ve bağ dokusu alır. Dokunun sertleşmesi, ısınması ya da ağrıması meme iltihabının işaretidir.",ic:1,kes:1,et:[-2.2,-0.1,1.1],
  kutu:[[-4.0,-1.9,0.05],[3.5,1.75,2.5]],h:0.042,sdf:bez,
  renk:"#ffb7ad",ogret:"#f6c85f",doku:"akciger",olcek:11,derin:.55,puruz:.42,islak:.45,gecis:.7,benek:.5,kesRenk:"#e9a79b"},
 {ad:"Süt keseciği (alveol)",ac:"Sütün yapıldığı, gözle görülmeyecek kadar küçük kesecikler. Duvarındaki hücreler kandan aldığı maddelerle sütü yapar ve keseciğin içine bırakır; çevresindeki ince kas hücreleri kasılınca süt kanala itilir (süt indirme). Modelde bir kanalın ucundaki salkım, yuvarlak bir pencere içinde çok büyütülerek gösterilmiştir.",ic:1,et:[2.2,0.5,1.34],
  kutu:[[1.6,-0.25,0.75],[2.6,0.65,1.55]],h:0.028,sdf:function(x,y,z){var d=yD(AD,x,y,z);for(var k=0;k<AK.length;k++)d=sm(d,K(x,y,z,AK[k],0.105),0.03);return d},
  renk:"#f4ddd2",ogret:"#ff6f91",doku:"parlak",olcek:8,derin:.1,puruz:.28},
 {ad:"Süt kanalları",ac:"Keseciklerden çıkan ince kanallar birleşerek kalınlaşır ve her lobda 8–12 büyük kanal olarak meme sarnıcının tavanına açılır. Sütün büyük bölümü sağım arasında bu kanallarda ve keseciklerde bekler; süt indirme olmadan sağılamaz.",ic:1,kes:1,et:[1.05,-0.2,1.08],
  kutu:[[KMN[0],KMN[1],KMN[2]],[KMX[0],KMX[1],KMX[2]]],pay:0.08,h:0.028,sdf:function(x,y,z){var d=kanalD(x,y,z);return d>0.2?d:Math.max(d,-d-0.045*Q.kat,-(cis(x,y,z)+0.02))},
  renk:"#f3e6d6",ogret:"#5b8def",doku:"duz",puruz:.3,kesRenk:"#efdfcd"},
 {ad:"Meme sarnıcı",ac:"Her lobun altında, meme başının hemen üstündeki girintili çıkıntılı boşluk. Büyük kanallardan inen süt burada toplanır; sütün yalnız küçük bir bölümü burada durur. Meme başı sarnıcından halka biçimli bir kıvrımla ayrılır.",ic:1,kes:1,et:[1.5,-1.3,0.74],
  kutu:[[-2.4,-1.4,0.5],[2.4,-0.75,1.75]],h:0.03,sdf:function(x,y,z){var d=cis(x,y,z);return d>0.2?d:Math.max(d,-d-0.05*Q.kat,-(lum(x,y,z)-0.005),-(kanalD(x,y,z)-0.005))},
  renk:"#f1cfc0",ogret:"#9b5de5",doku:"kivrim",olcek:7,derin:.5,puruz:.28,kesRenk:"#eac4b4"},
 {ad:"Meme başı sarnıcı",ac:"Meme başının içindeki boşluk. Sağımda ya da emmede her sıkışta buradaki süt dışarı atılır, yukarıdan yeniden dolar. İç yüzü boyuna kıvrımlıdır; üstte halka biçimli kıvrım, altta meme başı kanalının girişindeki yıldız biçimli kıvrımlar (rozet) bulunur.",ic:1,kes:1,et:[1.47,-2.2,0.99],
  kutu:[[-2.0,-2.4,0.85],[1.8,-1.2,1.4]],h:0.022,sdf:function(x,y,z){var d=lum(x,y,z);if(d>0.2)return d;d=Math.max(d,-d-0.04*Q.kat);for(var q=0;q<2;q++){var m=MB[q],hx=hyp(x-m[0],z-ZK)-0.2;d=Math.min(d,hyp(hx,y-(m[1]+0.14))-0.055)}return Math.max(d,-(cis(x,y,z)+0.0))},
  renk:"#f0c0b4",ogret:"#3aa6a0",doku:"kivrim",olcek:11,derin:.6,puruz:.26,kesRenk:"#e8b4a7"},
 {ad:"Meme başı kanalı ve büzücü kas",ac:"Meme başının ucundaki kısa, dar kanal ve onu sıkı tutan halka kas. Kanalın içi balmumu gibi bir tabakayla kaplıdır; sütün kendiliğinden akmasını önler ve mikroba karşı memenin ilk kapısıdır. Sağımdan sonra yarım saat kadar açık kalır; bu sürede ineğin temiz yerde ayakta durması memeyi korur.",ic:1,kes:1,et:[1.52,-2.7,1.0],
  kutu:[[-1.95,-2.75,0.9],[1.75,-2.2,1.34]],pay:0.06,h:0.02,sdf:function(x,y,z){var d=sph0(x,y,z);if(d>0.2)return d;var l=lum(x,y,z),m=x<0?SPc[0]:SPc[1],a=Math.atan2(z-m[2],x-m[0]);return Math.max(d,B(x,y,z)+0.085,-kan(x,y,z),-(l-0.008-0.03*(0.5+0.5*Math.cos(6*a))))},
  icMi:function(x,y,z){return kan(x,y,z)<0.02?1:0},
  renk:"#a9504a",ogret:"#7d1128",doku:"kas",olcek:14,derin:.4,puruz:.45,renk2:"#f4ecdc",doku2:"duz",kesRenk:"#a04740"}
 ]});
})();

/* ---- solunum yolu ve akciğer: sığır akciğeri (sol: ön lop iki parça + arka lop; sağ: ön lop iki parça, orta, arka ve ek lop), soluk borusundan çıkan sağ ön lop bronşu ---- */
/* Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,i;
/* hızlı eğri boru: parçalar yarım birimlik kovalara dizilir; uzaktaki noktada alt sınır (m) döner */
function kova(S,m){var G={},n,a,b,c;m=m||0.5;for(n=0;n<S.length;n++){var s=S[n],rm=Math.max(s[10],s[11])+m+0.02,lo=[],hi=[];
  for(a=0;a<3;a++){lo.push(Math.floor((Math.min(s[a],s[12+a])-rm)*2));hi.push(Math.floor((Math.max(s[a],s[12+a])+rm)*2))}
  for(a=lo[0];a<=hi[0];a++)for(b=lo[1];b<=hi[1];b++)for(c=lo[2];c<=hi[2];c++){var k=(a+512)+1024*((b+512)+1024*(c+512));(G[k]||(G[k]={s:[],mn:[-1e9,-1e9,-1e9],mx:[1e9,1e9,1e9]})).s.push(s)}}
 return {G:G,m:m}}
function hD(Y,x,y,z,k){var g=Y.G[(Math.floor(x*2)+512)+1024*((Math.floor(y*2)+512)+1024*(Math.floor(z*2)+512))];return g?Math.min(Y.m,Q.yolD(g,x,y,z,k)):Y.m}
function kutuD(x,y,z,b){var dx=Math.max(b[0][0]-x,0,x-b[1][0]),dy=Math.max(b[0][1]-y,0,y-b[1][1]),dz=Math.max(b[0][2]-z,0,z-b[1][2]);return Q.L(dx,dy,dz)}
/* eğri üzerinde en yakın nokta: uzaklık (yd), eğri boyunca yol (ys), parça sırası (yi), en yakın nokta (yc) */
var yd=0,ys=0,yi=0,yc=[0,0,0];
function cizgi(P,ad){var C=Q.yol(P,1,false,ad||6).C,S=[0],n;for(n=1;n<C.length;n++)S.push(S[n-1]+Q.L(C[n][0]-C[n-1][0],C[n][1]-C[n-1][1],C[n][2]-C[n-1][2]));return {C:C,S:S}}
function yakin(Z,x,y,z){var C=Z.C,en=1e18,n;for(n=0;n<C.length-1;n++){var a=C[n],b=C[n+1],bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],t=((x-a[0])*bx+(y-a[1])*by+(z-a[2])*bz)/(bx*bx+by*by+bz*bz);t=t<0?0:t>1?1:t;
  var px=a[0]+bx*t,py=a[1]+by*t,pz=a[2]+bz*t,d=(x-px)*(x-px)+(y-py)*(y-py)+(z-pz)*(z-pz);if(d<en){en=d;ys=Z.S[n]+t*(Z.S[n+1]-Z.S[n]);yi=n;yc[0]=px;yc[1]=py;yc[2]=pz}}yd=Math.sqrt(en);return yd}
/* düzlemde doğru parçasına uzaklık (lop yarıkları için) */
function dp(x,y,ax,ay,bx,by){var ux=bx-ax,uy=by-ay,t=((x-ax)*ux+(y-ay)*uy)/(ux*ux+uy*uy);t=t<0?0:t>1?1:t;ux=x-ax-ux*t;uy=y-ay-uy*t;return Math.sqrt(ux*ux+uy*uy)}

/* ---- göğüs boşluğu, diyafram kubbesi, kalp ---- */
function gogus(x,y,z){return E(x,y,z,[2.2,0.4,0],[4.75,2.35,2.2])}
function dia(x,y,z){return E(x,y,z,[7.2,-2.4,0],[5,5,3.6])}
var KY=Q.yol([[0.4,-0.15,0.15],[0.72,-0.85,0.23],[1.0,-1.45,0.3]],function(t){return 0.8-0.5*Math.pow(t,1.3)},false,3);KY.mn=[-1e9,-1e9,-1e9];KY.mx=[1e9,1e9,1e9];
function kalp0(x,y,z){return sm(Q.yolD(KY,x,y,z,0.2),K(x,y,z,[0.0,0.2,0.05],0.42),0.35)}
/* ---- akciğer: yandan görünüş elipslerden, sonra göğüs kafesi, orta bölme, kalp ve diyaframla biçimlenir ---- */
function pr(x,y,c,r){return E(x,y,0,[c[0],c[1],0],[r[0],r[1],9])}
function profL(x,y){var d=pr(x,y,[2.75,0.55],[2.25,1.78]);d=sm(d,pr(x,y,[0.7,1.15],[1.35,0.95]),0.35);d=sm(d,pr(x,y,[-0.55,0.72],[1.1,0.74]),0.3);d=sm(d,pr(x,y,[-1.05,0.3],[0.62,0.55]),0.3);d=sm(d,pr(x,y,[1.0,-0.2],[0.5,1.08]),0.2);return d}
function profR(x,y){var d=pr(x,y,[2.75,0.55],[2.25,1.78]);d=sm(d,pr(x,y,[0.7,1.15],[1.4,0.95]),0.35);d=sm(d,pr(x,y,[-0.75,0.66],[1.3,0.84]),0.3);d=sm(d,pr(x,y,[-1.45,0.12],[0.66,0.6]),0.3);d=sm(d,pr(x,y,[0.22,-0.38],[0.5,1.02]),0.2);d=sm(d,pr(x,y,[1.22,-0.4],[0.56,1.08]),0.2);return d}
var KL=[[-2.0,-1.75,0.2],[4.95,2.45,2.3]],KR=[[-2.4,-1.75,-2.3],[4.95,2.45,-0.2]];
function akL(x,y,z){var b=kutuD(x,y,z,KL);if(b>0.3)return b;var d=profL(x,y);d=sx(d,gogus(x,y,z),0.3);d=sx(d,0.4-z,0.3);d=sx(d,0.07-dia(x,y,z),0.12);d=sx(d,0.09-kalp0(x,y,z),0.22);return d}
function akR(x,y,z){var b=kutuD(x,y,z,KR);if(b>0.3)return b;var d=profR(x,y);d=sx(d,gogus(x,y,z),0.3);d=sx(d,0.4+z,0.3);d=sx(d,0.07-dia(x,y,z),0.12);d=sx(d,0.09-kalp0(x,y,z),0.22);
 /* ön lopun ön ucu kalbin önünden orta çizgiye doğru uzanır */
 return d}
function puruz(d,x,y,z){return d<0.35?d+0.07*(Q.fbm(x*1.3+2,y*1.3,z*1.3,2)-0.45)+0.03*(Q.fbm(x*4.5,y*4.5,z*4.5,2)-0.5):d}
/* eğik yarık: ön lop ile arka lopu ayırır (hafif dalgalı) */
function yarik(x,y){return (x-0.78)*0.944+(y-2.3)*0.331+0.05*Math.sin(y*3.1)}
function solOn(x,y,z){var d=akL(x,y,z);if(d>0.3)return d;return puruz(sx(d,yarik(x,y)+0.045,0.1),x,y,z)}
function solArka(x,y,z){var d=akL(x,y,z);if(d>0.3)return d;return puruz(sx(d,0.045-yarik(x,y),0.1),x,y,z)}
function sagAk(x,y,z){var d=akR(x,y,z);if(d>0.3)return d;
 var g=Math.abs(yarik(x,y)),g2=dp(x,y,1.02,0.75,0.74,-1.7),g3=dp(x,y,-0.05,0.25,-0.32,-1.5);
 d=sx(d,0.05-Math.min(g,g2),0.09);d=sx(d,0.04-g3,0.09);return puruz(d,x,y,z)}
/* ek lop: sağ akciğerin iç yüzünde, kalbin arkasında, diyaframa yaslanır */
function ekLop(x,y,z){var d=E(x,y,z,[1.95,-0.5,-0.02],[0.62,0.72,0.34]);d=sx(d,0.07-dia(x,y,z),0.1);d=sx(d,0.09-kalp0(x,y,z),0.15);return d<0.3?d+0.04*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}

/* ---- soluk borusu, çatal ve sağ ön lop bronşu (dıştan görünen kısım) ---- */
var TR=cizgi([[-2.16,2.2,0],[-1.9,1.86,0],[-1.45,1.5,0],[-0.7,1.17,0],[0.2,1.04,0],[0.92,1.0,0]],6);
var CL=cizgi([[0.8,1.0,0.0],[1.18,0.97,0.3],[1.5,0.95,0.62]],4),CRr=cizgi([[0.8,1.0,0.0],[1.18,0.97,-0.3],[1.5,0.95,-0.62]],4),TB=cizgi([[-0.12,1.03,-0.15],[-0.28,0.98,-0.5],[-0.42,0.9,-0.8]],4);
var TK=[[-2.6,0.4,-1.1],[1.9,2.65,1.0]];
/* dış yüz; son seçilen eğrinin yolu ys/yc içinde kalır (halkalar için) */
var yr=0.3,yt=0;
function borD(x,y,z){var d=yakin(TR,x,y,z)-0.3,s=ys,n=yi,cx=yc[0],cy=yc[1],cz=yc[2],e;yr=0.3;yt=0;
 e=yakin(CL,x,y,z)-0.21;if(e<d){yr=0.21;yt=1;s=ys;n=yi;cx=yc[0];cy=yc[1];cz=yc[2]}var d1=sm(d,e,0.12);d=Math.min(d,e);
 e=yakin(CRr,x,y,z)-0.21;if(e<d){yr=0.21;yt=2;s=ys;n=yi;cx=yc[0];cy=yc[1];cz=yc[2]}d1=sm(d1,e,0.12);d=Math.min(d,e);
 e=yakin(TB,x,y,z)-0.17;if(e<d){yr=0.17;yt=3;s=ys;n=yi;cx=yc[0];cy=yc[1];cz=yc[2]}d1=sm(d1,e,0.1);
 ys=s;yi=n;yc[0]=cx;yc[1]=cy;yc[2]=cz;return d1}
function boru(x,y,z){var b=kutuD(x,y,z,TK);if(b>0.3)return b;return Q.duvar(borD(x,y,z),0.065)}
function halka(x,y,z){var b=kutuD(x,y,z,TK);if(b>0.3)return b;var d=borD(x,y,z);if(d>0.3||d<-0.3)return Math.abs(d)-0.05;
 var p=yt?0.17:0.2,m=ys-p*Math.round(ys/p),h=Math.abs(m)-p*0.31,g=-1;
 /* sırt tarafında halka uçları arasında kas bandı kalır */
 if(yt===0){var C=TR.C,a=C[yi],c=C[yi+1],tx=c[0]-a[0],ty=c[1]-a[1],tl=Math.sqrt(tx*tx+ty*ty)||1,up=((x-yc[0])*(-ty/tl)+(y-yc[1])*(tx/tl));if(tx<0)up=-up;g=up-0.235}
 return Math.max(Math.abs(d-0.012)-0.036*Q.kat,h,g)}

/* ---- gırtlak: kalkan kıkırdak, halka kıkırdak, ibrik kıkırdaklar, gırtlak kapağı ---- */
var GX=-2.65,GY=2.7,GS=1.15,GD=Q.don([0,0,-0.8],[GX,GY,0]);
function gl(x,y,z){var q=GD(x,y,z);return [(q[0]-GX)/GS,(q[1]-GY)/GS,q[2]/GS]}
function kapak(u,v,w){var a=u+0.62;return E(a,v+0.2-0.3*(a<0?-a:0)-0.5*(a<0?a*a:0)-0.5*w*w,w,[0,0,0],[0.3,0.075+0.06*Math.max(0,a),0.36])}
function girt0(x,y,z){var q=gl(x,y,z),u=q[0],v=q[1],w=q[2];if(Q.L(u,v,w)>1.6)return (Q.L(u,v,w)-1.2)*GS;
 var d=E(u,v,w,[-0.05,-0.04,0],[0.46,0.36,0.4]);d=sm(d,E(u,v,w,[0.0,-0.34,0],[0.28,0.11,0.15]),0.1);        /* kalkan kıkırdak ve boğaz çıkıntısı */
 d=sx(d,-Q.simit(v,u-0.36,w,[0,0,0],0.42,0.05),0.05);                                                          /* kalkan ile halka kıkırdak arası oluk */
 d=sm(d,Q.simit(v,u-0.52,w,[0,0,0],0.29,0.09),0.07);d=sm(d,E(u,v,w,[0.45,0.22,0],[0.2,0.22,0.24]),0.08);      /* halka kıkırdak ve sırt levhası */
 d=sm(d,E(u,v,Math.abs(w),[-0.12,0.27,0.1],[0.2,0.07,0.13]),0.16);                                           /* ibrik kıkırdaklar */
 return d*GS}
function girtlak(x,y,z){var d=girt0(x,y,z);if(d>0.5)return d;var q=gl(x,y,z),u=q[0],v=q[1],w=q[2];
 /* hava yolu: ses telleri ortada daraltır, arkada soluk borusu genişliğine açılır */
 var r=0.15+0.06*Math.max(0,Math.min(1,(u-0.2)/0.4)),ic=Q.L(0,v,w*(1+0.8*Math.exp(-u*u*25)))-r;ic=Math.max(ic,-0.56-u);d=sx(d,-ic*GS,0.05);
 d=sm(d,kapak(u,v,w)*GS,0.07);return d+0.015*(Q.fbm(x*6,y*6,z*6,2)-0.5)}

/* ---- burun boşluğu: sığırın yüz çizgisine uygun, öne doğru daralan uzun boşluk; önde iki burun deliği, arkada yutak tavanı ---- */
var BN=Q.yol([[-5.72,3.02,0],[-5.1,3.24,0],[-4.45,3.5,0],[-3.85,3.74,0]],function(t){return 0.25+0.24*Math.pow(t,0.8)},false,6),BY=Q.yol([[-3.9,3.72,0],[-3.5,3.5,0],[-3.12,3.24,0]],function(t){return 0.38-0.08*t},false,5);
BN.mn=BY.mn=[-1e9,-1e9,-1e9];BN.mx=BY.mx=[1e9,1e9,1e9];
function eks(x){return 3.24+0.4*(x+5.1)}
function burun0(x,y,z){if(x>-2.5||y<2.2)return Math.max(x+2.9,2.6-y,0.3);var d=Q.yolD(BN,x,y,z*1.4,0.12)/1.4;
 d=sm(d,E(x,y,z,[-5.74,2.98,0],[0.25,0.27,0.36]),0.12);                                                         /* geniş burun ucu */
 d=sm(d,Q.yolD(BY,x,y,z*1.15,0.1)/1.15,0.14);return d<0.3?d+0.035*Math.sin((y-eks(x))*13+1)*Math.max(0,Math.min(1,(-3.9-x)*1.5))*Math.max(0,Math.min(1,(x+5.7)*2))+0.02*(Q.fbm(x*3,y*3,z*3,2)-0.5):d}
function burun(x,y,z){var d=burun0(x,y,z);if(d>0.4)return d;var w=Q.duvar(d,0.07);
 w=sm(w,Q.simit(x+5.86,Math.abs(z)-0.3,(y-2.99)*1.3,[0,0,0],0.15,0.045),0.05);w=sx(w,-E(x,y,Math.abs(z),[-5.84,2.99,0.3],[0.17,0.1,0.14]),0.04);                                          /* burun delikleri */
 /* yutak: yalnız tavanı gösterilir; altta gırtlak kapağı açıkta kalır */
 var q=gl(x,y,z);return sx(w,0.05-q[1]*GS-4*Math.max(0,-3.55-x),0.06)}
function konka(x,y,z){var e=y-eks(x),a=E(x,e,z,[-4.6,0.19,0.0],[0.66,0.08,0.2]),b=E(x,e,z,[-4.75,-0.13,0.0],[0.66,0.12,0.24]),c=E(x,e,z,[-3.95,0.2,0],[0.2,0.16,0.24]);
 var d=Math.min(a,b,c);return d<0.3?d+0.03*Math.sin((x+0.4*y)*30+Q.fbm(x*3,y*3,z*3,2)*5):d}

/* ---- bronş ağacı ---- */
var toh=11;function rs(){toh=(toh*16807)%2147483647;return toh/2147483647}
function agac(Ls,a,b,r,n,zc){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Q.L(dx,dy,dz),m=[(a[0]+b[0])/2+(rs()-.5)*l*.16,(a[1]+b[1])/2+(rs()-.5)*l*.16,(a[2]+b[2])/2],Y=Q.yol([a,m,b],function(t){return r*(1-0.28*t)},false,3);
 Array.prototype.push.apply(Ls,Y.s);if(n<=0||r<0.05)return;
 [1,-1].forEach(function(s){var an=s*(0.42+rs()*0.32),c=Math.cos(an),sn=Math.sin(an),ex=(dx*c-dy*sn)/l,ey=(dx*sn+dy*c)/l,ll=l*(0.6+rs()*0.2),e=[b[0]+ex*ll,b[1]+ey*ll,zc+(b[2]-zc)*0.5+(rs()-.5)*0.3];agac(Ls,b,e,r*(s>0?0.78:0.7),n-1,zc)})}
function ana(s){var z=function(v){return s*v},Ls=[],M=[[1.3,0.96,z(0.45)],[1.9,0.95,z(0.85)],[2.7,1.05,z(1.0)],[3.5,1.27,z(1.02)],[4.1,1.5,z(0.98)]];
 Array.prototype.push.apply(Ls,Q.yol(M,function(t){return 0.2-0.12*t},false,4).s);
 agac(Ls,M[1],[1.95,0.2,z(1.0)],0.115,3,z(1.0));agac(Ls,M[1],[1.8,1.5,z(0.95)],0.095,2,z(1.0));
 agac(Ls,M[2],[2.75,0.42,z(1.05)],0.105,3,z(1.0));agac(Ls,M[2],[2.8,1.6,z(1.0)],0.09,2,z(1.0));
 agac(Ls,M[3],[3.5,0.8,z(1.0)],0.09,2,z(1.0));agac(Ls,M[3],[3.65,1.75,z(1.0)],0.08,2,z(1.0));
 agac(Ls,M[4],[4.4,1.75,z(0.9)],0.07,1,z(1.0));agac(Ls,M[4],[4.3,1.25,z(0.95)],0.06,1,z(1.0));return Ls}
var BS=ana(1),BSr=ana(-1),a0;
/* sol ön lop bronşu: ön ve arka parçaya iki dal */
a0=[0.6,0.88,0.95];Array.prototype.push.apply(BS,Q.yol([[1.35,0.96,0.5],[0.95,0.93,0.78],a0],0.14,false,3).s);agac(BS,a0,[-0.25,0.72,1.0],0.11,3,1.0);agac(BS,a0,[0.78,0.0,1.05],0.1,3,1.05);
/* sağ orta lop ve ek lop bronşları */
agac(BSr,[1.4,0.95,-0.55],[1.28,0.1,-1.05],0.11,3,-1.05);agac(BSr,[1.95,0.95,-0.85],[1.95,-0.3,-0.25],0.085,1,-0.15);
var BRO=kova(BS,0.45),BROr=kova(BSr,0.45);
/* sağ ön lop bronşu (soluk borusundan) */
var TS=[];a0=[-0.45,0.86,-0.92];Array.prototype.push.apply(TS,Q.yol([[-0.12,1.03,-0.15],[-0.28,0.98,-0.5],a0],function(t){return 0.165-0.03*t},false,3).s);agac(TS,a0,[-1.0,0.6,-1.05],0.11,3,-1.05);agac(TS,a0,[0.1,0.1,-1.05],0.1,3,-1.05);
var TBR=kova(TS,0.45);
function bronL(x,y,z){var d=hD(BRO,x,y,z,0.03);if(d>0.12)return d;d=sx(d,akL(x,y,z)+0.07,0.04);return Math.max(d,-d-0.032*Q.kat)}
function bronR(x,y,z){var d=hD(BROr,x,y,z,0.03);if(d>0.12)return d;d=sx(d,Math.min(akR(x,y,z),ekLop(x,y,z))+0.07,0.04);return Math.max(d,-d-0.032*Q.kat)}
/* kesit yüzü: süngerimsi akciğer dokusu; bronşlar içinde oluk olarak açılır */
function yuz(x,y,z){var zz=Math.abs(z),d=Math.max(zz-0.985,0.78-zz);if(d>0.3)return d;d=Math.max(d,(z>0?akL(x,y,z):akR(x,y,z))+0.035);if(d>0.2)return d;
 return Math.max(d,0.012-hD(z>0?BRO:BROr,x,y,z,0.03),0.012-hD(TBR,x,y,z,0.03),0.035-Math.abs(yarik(x,y)))}
function tbron(x,y,z){var d=hD(TBR,x,y,z,0.03);if(d>0.12||z>-0.55)return d;return sx(d,akR(x,y,z)+0.07,0.04)}
/* hava kesecikleri: bir ince dalın ucunda üzüm salkımı (büyütülmüş) */
var AC=[2.25,-0.5,1.06],AV=[],AD=Q.yol([[2.3,0.05,1.02],[2.22,-0.15,1.04],[2.24,-0.32,1.05]],function(t){return 0.07-0.02*t},false,3);
for(i=0;i<16;i++){var u1=rs()*2*Math.PI,v1=Math.acos(2*rs()-1),r1=0.2+0.1*rs();AV.push([AC[0]+r1*Math.sin(v1)*Math.cos(u1),AC[1]+r1*Math.cos(v1)*0.9-0.03,AC[2]+r1*Math.sin(v1)*Math.sin(u1)*0.8,0.115+0.035*rs()])}
function alveol(x,y,z){var d=K(x,y,z,AC,0.5);if(d>0.3)return Math.min(d,Math.max(Q.yolD(AD,x,y,z),0.05));d=1e9;for(var n=0;n<AV.length;n++)d=sm(d,K(x,y,z,AV[n],AV[n][3]),0.035);return sm(d,Q.yolD(AD,x,y,z),0.04)}

/* ---- diyafram ve kalp parçaları ---- */
function diyafram(x,y,z){var d=dia(x,y,z);if(d>0.5||d<-0.6)return Math.abs(d)-0.1;var w=Math.max(d,-d-0.1*Q.kat);w=sx(w,gogus(x,y,z)-0.16,0.12);return sx(w,x-5.25,0.1)}
function kalp(x,y,z){var d=kalp0(x,y,z);return d<0.3?d+0.05*(Q.fbm(x*2.2,y*2.2,z*2.2,2)-0.5):d}

/* etiket yeri: verilen noktadan verilen yönde yüzeye yürür */
function yz(f,p,v){var n,l=Q.L(v[0],v[1],v[2]),q=p.slice();for(n=0;n<80;n++){var d=f(q[0],q[1],q[2]);if(d<0.01)break;q[0]+=v[0]/l*d*0.8;q[1]+=v[1]/l*d*0.8;q[2]+=v[2]/l*d*0.8}return [Math.round(q[0]*100)/100,Math.round(q[1]*100)/100,Math.round(q[2]*100)/100]}

window.sg3Model("solunum",{gercekci:true,ad:"Solunum yolu ve akciğer",hedef:[-0.15,1.1,0],uzak:20.5,yaw:0.32,pitch:0.2,kesZ:1.0,h:0.05,ao:0.3,
 bakis:[{ad:"Sol yan",yaw:0.32,pitch:0.2},{ad:"Sağ yan",yaw:Math.PI-0.32,pitch:0.2},{ad:"Burun–gırtlak",yaw:0.3,pitch:0.15,uzak:7.5,hedef:[-3.7,3.0,0]},{ad:"Üstten",yaw:0.02,pitch:1.35,uzak:15.5,hedef:[0.6,0.8,0]},{ad:"İçi",yaw:0.2,pitch:0.1,uzak:14.5,hedef:[0.6,0.9,0.6],kes:true}],
 not:"Hayvanın sol yanından bakış: burun solda, diyafram sağdadır. Sığırda sol akciğerde ön lop (iki parçalı) ve arka lop; sağ akciğerde ön lop (iki parçalı), orta lop, arka lop ve içte ek lop bulunur. Sağ ön lopun bronşu, ana çatallanmadan önce doğrudan soluk borusundan çıkar. Kesit açılınca soluk borusunun içi, akciğerin içindeki bronş ağacı ve büyütülmüş hava kesecikleri görünür.",
 parca:[
 {ad:"Burun boşluğu",ac:"Havanın girdiği ilk yer; önde iki burun deliğiyle başlar, yüz boyunca geriye uzanır. İçindeki kıvrımlı, nemli yüzey havayı ısıtır, nemlendirir ve tozu tutar; soğuk ve kirli hava akciğere bu sayede hazırlanmış olarak iner. Arkada yutağa açılır; yutak hem havanın hem yemin geçtiği ortak yoldur (burada yalnız tavanı gösterilmiştir).",kes:1,kz:0,et:yz(burun,[-4.75,3.4,1.5],[0,0,-1]),
  kutu:[[-6.15,2.6,-0.55],[-2.95,4.35,0.55]],h:0.035,sdf:burun,icMi:function(x,y,z){return burun0(x,y,z)<-0.04},renk:"#d58a82",ogret:"#5fa8d3",doku:"duz",olcek:3.2,derin:.2,puruz:.3,islak:.9,gecis:.7,benek:.35,islak2:.95,renk2:"#c9665f",doku2:"tanecik",olcek2:8,derin2:.3,puruz2:.3,kesRenk:"#e6d3c2"},
 {ad:"Burun kıvrımları (konkalar)",ac:"Burun boşluğunun yan duvarından içeri uzanan, rulo gibi kıvrılmış ince kemik yapraklar; üzerleri kan damarı dolu nemli bir zarla kaplıdır. Solunan hava bu kıvrımların arasından geçerken ısınır, nemlenir ve tozu yapışıp kalır.",ic:1,et:[-4.75,eks(-4.75)-0.13,0.26],
  kutu:[[-5.5,2.8,-0.35],[-3.7,4.15,0.35]],h:0.03,pay:0.06,sdf:konka,renk:"#c9605c",ogret:"#3a86ff",doku:"kivrim",olcek:7,derin:.5,puruz:.3},
 {ad:"Gırtlak",ac:"Boğazın girişindeki kıkırdak kutu: önde kalkan biçimli büyük kıkırdak, arkada soluk borusuna bağlanan halka kıkırdak, üstte ses tellerini geren iki küçük kıkırdak. Öndeki yaprak biçimli gırtlak kapağı yutkunma sırasında kapanarak yemin ve suyun soluk borusuna kaçmasını önler; ses de buradaki ses tellerinde oluşur. Ağızdan sıvı içirirken sıvının buraya kaçması zatürreye yol açabilir.",kes:1,kz:0,et:yz(girtlak,[-2.72,2.5,1.2],[0,0,-1]),
  kutu:[[-3.75,1.85,-0.55],[-1.85,3.75,0.55]],h:0.028,sdf:girtlak,icMi:function(x,y,z){var q=gl(x,y,z);return Q.L(0,q[1],q[2])<0.25&&girt0(x,y,z)<-0.06},renk:"#e1e4dc",ogret:"#e9c46a",doku:"parlak",olcek:3,derin:.1,puruz:.22,islak:.95,gecis:.7,benek:.15,islak2:.9,renk2:"#cf7f77",doku2:"tanecik",olcek2:8,derin2:.2,kesRenk:"#e9e2d6"},
 {ad:"Soluk borusu",ac:"Boyun boyunca göğse inen, kıkırdak halkalarla açık tutulan boru. İç yüzündeki ince tüycükler tozu ve salgıyı yukarı, boğaza doğru süpürür. Göğüste, kalbin üstünde iki ana bronşa çatallanır.",kes:1,kz:0,et:yz(boru,[-1.98,1.97,0.9],[0,0,-1]),
  kutu:TK,h:0.036,sdf:boru,icMi:function(x,y,z){return borD(x,y,z)<-0.03},renk:"#c7766f",ogret:"#f4a261",doku:"kas",olcek:6,derin:.2,puruz:.35,islak:.7,islak2:.95,renk2:"#e2a59d",doku2:"kivrim",olcek2:9,derin2:.25,puruz2:.28,kesRenk:"#ecdccd"},
 {ad:"Kıkırdak halkalar",ac:"Soluk borusunu saran, at nalı (C) biçimli, parlak beyaz kıkırdak halkalar. Boruyu her zaman açık tutarlar; uçları sırt tarafında birbirine yaklaşır, arada pembe bir kas bandı kalır.",kes:1,kz:0,et:yz(halka,[-1.5,1.55,0.9],[0,0,-1]),
  kutu:TK,h:0.034,sdf:halka,renk:"#e6e9e2",ogret:"#ffffff",doku:"parlak",olcek:4,derin:.08,puruz:.22,islak:.95,gecis:.7,benek:.15,kesRenk:"#f2efe6"},
 {ad:"Sol akciğer — ön lop",ac:"Akciğer derin yarıklarla loplara ayrılmıştır. Sol ön lop bir çentikle öne bakan ve aşağı sarkan iki parçaya bölünür; aradaki boşlukta (kalp çentiği) kalp göğüs duvarına değer. Yüzeydeki küçük çokgenler akciğer lobcuklarıdır; sığırda aralarındaki bağ dokusu kalın olduğu için belirgin görünür. Öndeki ve alttaki loplar zatürreden ilk etkilenen yerlerdir.",kes:1,et:yz(solOn,[-0.45,0.75,3],[0,0,-1]),
  kutu:[[-1.95,-1.7,0.2],[2.2,2.4,2.25]],sdf:solOn,renk:"#dc958f",ogret:"#f28482",doku:"akciger",olcek:4.6,derin:.5,puruz:.26,islak:.9,benek:.75,gecis:.65,kesRenk:"#c9837f"},
 {ad:"Sol akciğer — arka lop",ac:"Akciğerin diyaframa yaslanan en büyük lopu. Üst kenarı kalın, alt ve arka kenarı incedir; arka ucu son kaburgalara kadar uzanır. Soluk alınca dolar, verilince söner.",kes:1,et:yz(solArka,[3.0,1.0,3],[0,0,-1]),
  kutu:[[0.6,-1.6,0.2],[4.95,2.45,2.3]],sdf:solArka,renk:"#dc958f",ogret:"#84a59d",doku:"akciger",olcek:4.6,derin:.5,puruz:.26,islak:.9,benek:.75,gecis:.65,kesRenk:"#c9837f"},
 {ad:"Sağ akciğer lopları",ac:"Sağ akciğer soldan daha büyük ve daha çok lopludur: iki parçalı ön lop, orta lop ve arka lop. Ön lopun ucu kalbin önünden karşı tarafa doğru uzanır. Hayvanın sağ yanında kalır; modeli çevirince ya da Sağ yan düğmesiyle görünür.",kes:1,kz:-1.0,et:yz(sagAk,[2.9,1.0,-3],[0,0,1]),
  kutu:KR,sdf:sagAk,renk:"#dc958f",ogret:"#f6bd60",doku:"akciger",olcek:4.6,derin:.5,puruz:.26,islak:.9,benek:.75,gecis:.65,kesRenk:"#c9837f"},
 {ad:"Sağ akciğer — ek lop",ac:"Yalnız sağ akciğerde bulunan küçük lop. İç yüzde, kalbin arkasında ve diyaframın önünde durur; dıştan görünmez. Üstten ya da kesitte seçilebilir.",et:yz(ekLop,[1.95,-0.5,1.5],[0,0,-1]),
  kutu:[[1.2,-1.35,-0.5],[2.7,0.35,0.45]],h:0.04,sdf:ekLop,renk:"#d8928c",ogret:"#b5838d",doku:"akciger",olcek:4.6,derin:.5,puruz:.26,islak:.9,benek:.75},
 {ad:"Diyafram",ac:"Göğüs boşluğunu karın boşluğundan ayıran kubbe biçimli geniş kas. Kenarları et (kas), ortası sedef renginde kiriştir. Kasılınca geriye çekilir, göğüs genişler ve hava içeri dolar; gevşeyince hava dışarı çıkar. Hemen arkasında börkenek ve karaciğer durur.",kes:1,et:yz(diyafram,[4.3,-0.2,3],[0,0,-1]),
  kutu:[[2.0,-2.1,-2.3],[5.35,2.75,2.3]],h:0.042,sdf:diyafram,icMi:function(x,y,z){var r=Q.L(0,(y-0.1)/1.25,z/1.2)+0.12*(Q.fbm(y*2,z*2,1,2)-0.5);return r<0.95?1:r<1.15?0.75:0},yonF:function(x,y,z){return [0.35,y-0.1,z]},islak:.75,islak2:.95,
  renk:"#8c5b53",ogret:"#9d4edd",doku:"kas",olcek:3.2,derin:.28,puruz:.4,renk2:"#e6dccb",doku2:"parlak",olcek2:3,derin2:.1,puruz2:.25,kesRenk:"#8a524b"},
 {ad:"Kalp (komşu organ)",ac:"Solunum organı değildir; iki akciğerin arasında, göğsün alt-ön kısmında durur. Sol ön lopun çentiğinden görünen yeri, hekimin kalbi dinlediği yerdir. Akciğer kalbe ait bu çukura göre biçimlenmiştir.",et:yz(kalp,[0.5,-1.4,3],[0,0,-1]),
  kutu:[[-0.5,-1.85,-0.75],[1.4,0.75,1.1]],h:0.045,sdf:kalp,icMi:function(x,y,z){var t=y-(-0.05)+0.35*(x-0.4);return Math.abs(t)<0.13?Math.max(0,Math.min(1,(Q.fbm(x*4,y*4,z*4,2)-0.36)*7)):0},
  renk:"#8a3a3a",ogret:"#c1121f",doku:"kas",olcek:2.5,derin:.25,puruz:.26,islak:.9,yon:[0.45,-1,0.2],renk2:"#ead9a6",doku2:"yag",olcek2:6,derin2:.4},
 {ad:"Akciğer dokusu (kesit yüzü)",ac:"Kesilmiş akciğerin iç yüzü: sünger gibi, milyonlarca küçük hava keseciğinden oluşur; sağlıklı akciğer bu yüzden hafiftir ve suda yüzer. Aralardaki oluklar kesilmiş bronşlardır. Zatürrede bu doku katılaşır, koyulaşır ve ağırlaşır.",ic:1,et:[3.3,0.45,0.99],
  kutu:[[-2.3,-1.7,-1.0],[4.9,2.4,1.0]],h:0.045,pay:0.05,sdf:yuz,renk:[1.22,0.78,0.74],ogret:[1.3,0.95,0.8],doku:"akciger",olcek:21,derin:.7,puruz:.5,islak:.7,benek:.6},
 {ad:"Bronşlar",ac:"Soluk borusunun göğüste ayrıldığı dallar. Ağaç gibi çatallanıp incelerek akciğerin her lopuna ve lobcuğuna hava taşır. Kalın dalların duvarında kıkırdak vardır; en ince dallar hava keseciklerine açılır. Kesitte içleri boş boru olarak görünür.",ic:1,kes:1,kz:1.0,et:[2.7,1.05,0.93],
  kutu:[[-0.9,-1.4,0.3],[4.7,2.3,1.6]],h:0.02,pay:0.05,guv:1.6,sdf:bronL,renk:"#f0e8da",ogret:"#00b4d8",doku:"tanecik",olcek:14,derin:.2,puruz:.3,kesRenk:"#e8c9bd"},
 {ad:"Bronşlar (sağ akciğer)",ac:"Sağ ana bronşun dalları: orta lopa, arka lopa ve içteki ek lopa gider. Sağ ön lopun bronşu ayrıdır; doğrudan soluk borusundan çıkar.",ic:1,kes:1,kz:-1.0,et:[2.7,1.05,-0.93],
  kutu:[[0.9,-1.4,-1.6],[4.7,2.3,-0.05]],h:0.02,pay:0.05,guv:1.6,sdf:bronR,renk:"#f0e8da",ogret:"#00b4d8",doku:"tanecik",olcek:14,derin:.2,puruz:.3,kesRenk:"#e8c9bd"},
 {ad:"Sağ ön lop bronşu",ac:"Sığırda sağ ön lopa giden dal, ana çatallanmadan önce doğrudan soluk borusundan çıkar. Bu yüzden soluk borusuna kaçan yabancı sıvı en kolay sağ ön lopa ulaşır; zatürre çoğu kez burada başlar.",et:[-0.2,1.0,-0.38],
  kutu:[[-1.75,-0.95,-1.6],[0.75,1.3,-0.05]],h:0.02,pay:0.05,guv:1.6,sdf:tbron,renk:"#f0e8da",islak:.8,ogret:"#0077b6",doku:"tanecik",olcek:14,derin:.2,puruz:.3},
 {ad:"Hava kesecikleri (alveol)",ac:"Bronşların ucundaki üzüm salkımı gibi çok küçük kesecikler; burada çok büyütülmüş gösterilmiştir. İncecik duvarlarını saran kılcal damarlarda oksijen kana geçer, kandaki karbondioksit havaya verilir. Zatürrede bu kesecikler sıvı ve iltihapla dolar, hayvan soluk alamaz.",ic:1,et:[2.25,-0.5,1.36],
  kutu:[[1.75,-1.0,0.7],[2.75,0.2,1.55]],h:0.02,pay:0.05,sdf:alveol,renk:"#eeb4ac",ogret:"#ff6f91",doku:"beyin",olcek:9,derin:.25,puruz:.25}
 ]});
})();

/* Dişi üreme organları — gerçekçi 3 boyutlu model (motor: saglik3g.js). Eksenler: -x ön (baş tarafı), +y yukarı, +z hayvanın solu. İlaç ve doz yazılmaz. */
(function(){if(!window.sg3Model)return;var Q=window.sg3SDF,E=Q.elips,K=Q.kure,sm=Q.smin,sx=Q.smax,F=Q.fbm;
var BZ=1.15,i;
function hyp(a,b){return Math.sqrt(a*a+b*b)}
function S(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
/* yol uzaklığı: kutunun dışında gerçek uzaklık en az 0,3 fazladır (gürültü ve pay eklenince sahte yüzey çıkmasın) */
function yD(Y,x,y,z,k){var d=Q.yolD(Y,x,y,z,k);return (x<Y.mn[0]||x>Y.mx[0]||y<Y.mn[1]||y>Y.mx[1]||z<Y.mn[2]||z>Y.mx[2])?d+0.29:d}
function ayna(P){return P.map(function(p){return [p[0],p[1],-p[2]]})}
/* ---- rahim boynuzları: önce yan yana ilerler, sonra ayrılıp koç boynuzu gibi öne-aşağı-geriye kıvrılır ---- */
var BP=[[-0.3,0,0.22],[-0.95,0.06,0.3],[-1.5,0.12,0.42],[-2.1,0.14,0.8],[-2.75,-0.08,1.14],[-3.22,-0.7,1.2],[-3.12,-1.5,1.2],[-2.5,-1.95,1.2],[-1.82,-1.72,1.19],[-1.6,-1.15,1.18],[-1.88,-0.82,1.18]];
function br(t){return 0.45-0.29*Math.pow(t,0.9)}
function bl(t){return Math.max(0.045,br(t)-0.14)}
var HD=[Q.yol(BP,br,false,6),Q.yol(ayna(BP),br,false,6)],HL=[Q.yol(BP,bl,false,6),Q.yol(ayna(BP),bl,false,6)];
function boyn(x,y,z){return sm(yD(HD[0],x,y,z,0.04),yD(HD[1],x,y,z,0.04),0.2)}
/* ---- gövde, rahim ağzı, döl yolu: tek eksen üzerinde, yarıçapı değişen kalın duvarlı boru ---- */
function yv(x){return 0.13*S((x-0.7)/1.0)*S((3.1-x)/0.9)-0.2*S((x-2.9)/1.0)}
function zv(x){return 0}
function ey(x){return 1+0.16*S((x-1.95)/0.5)}
function ez(x){return 0.94-0.14*S((x-1.95)/0.5)}
function Rr(x){return 0.43+0.11*S((x-0.5)/0.35)*S((2.05-x)/0.3)+0.02*Math.cos((x-0.62)/1.3*8*Math.PI)*S((x-0.6)/0.1)*S((1.95-x)/0.1)+0.05*S((x-1.9)/0.3)*S((3.1-x)/0.6)+0.03*S((x-2.3)/0.8)-0.05*S((x-3.2)/0.5)}
function govde(x,y,z){return Math.max(hyp((y-yv(x))*ey(x),(z-zv(x))*ez(x))-Rr(x),-0.62-x,x-3.8)}
function vulva(x,y,z){var d=E(x,y,z,[3.92,-0.2,0],[0.36,0.74,0.4]);d=sm(d,E(x,y,z,[4.0,-0.92,0],[0.2,0.24,0.13]),0.15);
 if(d<0.3){d+=0.035*(F(x*4,y*2.2,z*4,2)-0.5);var c=Math.abs(z)-0.035;d=sx(d,-Math.max(c,Math.abs(y+0.25)-0.6,4.12-x+0.25*Math.abs(y+0.25)),0.08)}return d}
function dis(x,y,z){var d=sm(sm(boyn(x,y,z),govde(x,y,z),0.25),vulva(x,y,z),0.2);return d<0.4?d+0.05*(F(x*1.3+2,y*1.3,z*1.3,3)-0.47)+0.012*(F(x*5,y*5,z*5,2)-0.5):d}
/* iç boşluk: boynuz boşlukları → gövde → rahim ağzı kanalı (kıvrımlı, dar) → döl yolu → dış ağız yarığı */
function kanalS(x,y,z){return Math.max(hyp(y-yv(x)-0.105*Math.sin((x-0.72)/0.3*2*Math.PI),z-zv(x))-0.055,0.45-x,x-2.15)}
function lumV(x,y,z){var d=Math.max(hyp((y-yv(x))*ey(x),(z-zv(x))*ez(x))-(Rr(x)-0.13),1.99-x,x-3.7);return sm(d,E(x,y,z,[3.72,-0.2,0],[0.5,0.42,0.07]),0.1)}
var UR=Q.yol([[1.45,-1.42,0],[2.1,-1.2,0],[2.62,-0.92,0],[2.9,-0.6,0],[3.0,-0.3,0]],0.15,false,5),URL=Q.yol([[1.3,-1.45,0],[2.1,-1.2,0],[2.62,-0.92,0],[2.9,-0.6,0],[3.0,-0.2,0]],0.055,false,5);
function lum(x,y,z){var d=Math.min(yD(HL[0],x,y,z,0.03),yD(HL[1],x,y,z,0.03),E(x,y,z,[0.1,0,0],[0.56,0.2,0.27]),kanalS(x,y,z));if(x>1.7)d=Math.min(d,lumV(x,y,z));return d}
/* rahim ağzının halkalı iç kılıfı: döl yoluna doğru yuvarlak bir uç (portio) yapar */
function kilif(x,y,z){return Math.max(hyp(y-yv(x),z-zv(x))-0.31+0.1*S((x-1.9)/0.22),0.66-x,x-2.1)}
/* bölüm sınırı: her bölüm komşusunun altına gömülerek biter (sınırda oluk ve gölge kalmasın); a..b bölümün asıl aralığı */
function bolum(x,y,z,a,b){var d=dis(x,y,z);if(d>0.3)return d;var e=Math.max(a-x,x-b);if(e<=0)return d;return Math.max(d+0.06*Math.min(1,e/0.1),e-0.14)}
function ek(x,a,b){var e=Math.max(a-x,x-b);return e>0?0.05*Math.min(1,e/0.03):0}
function icYuz(x,y,z){return lum(x,y,z)<0.05?1:0}
/* ---- düğmeler (karunkül): sol boynuzun açılan iç yüzünde dört sıra, gövdede birkaç tane ---- */
var KR=[];(function(){var C=HD[0].C,n=C.length,k,s=0;for(k=18;k<n-10;k+=3){var a=C[k-1],b=C[k+1],tx=b[0]-a[0],ty=b[1]-a[1],l=hyp(tx,ty)||1,nx=-ty/l,ny=tx/l,ri=bl(k/(n-1))+0.015,rr=Math.min(0.095,0.045+ri*0.22);
  [(s%2?-68:-22),(s%2?22:68)].forEach(function(f){f=f*Math.PI/180;KR.push([C[k][0]+nx*ri*Math.sin(f),C[k][1]+ny*ri*Math.sin(f),C[k][2]-ri*Math.cos(f),rr*1.25,nx*Math.sin(f),ny*Math.sin(f),-Math.cos(f)])});s++}
 [[-0.28,0.1],[0.02,-0.09],[0.3,0.08],[-0.05,0.13],[0.42,-0.07]].forEach(function(q){KR.push([q[0]+0.1,q[1],-0.265,0.095,0,0,-1])})})();
/* ---- yumurtalıklar, yumurta kanalları ---- */
var OV=[-1.35,-2.78,1.6],FO=[OV[0]+0.43,OV[1]+0.14,OV[2]+0.12],SC=[OV[0]-0.2,OV[1]-0.06,OV[2]+0.27],ODN=Q.don([0,0,0.25],OV);
function yumurtalik(x,y,z,s){var q=ODN(x,y,z*s),d=E(q[0],q[1],q[2],OV,[0.55,0.38,0.35]);
 [[0.1,0.3,0.1,0.09],[-0.42,0.14,-0.05,0.08],[0.2,-0.28,0.16,0.07],[-0.1,0.1,-0.3,0.08]].forEach(function(f){d=sm(d,K(q[0],q[1],q[2],[OV[0]+f[0],OV[1]+f[1],OV[2]+f[2]],f[3]),0.1)});return d+0.012*(F(x*6,y*6,z*6,2)-0.5)}
/* yumurtalık askısı (mezovaryum): boynuzun alt kolu ile yumurtalık arasında gerilen ince zar; kenarında yumurta kanalı asılıdır */
function aski(x,y,z){var a=Math.abs(z),t=(x+2.45)*0.133-(y+1.98)*0.443-(a-1.2)*0.886,d=Math.abs(t+0.05*Math.sin(x*4+y*3))-0.04*Q.kat;
 return sx(d,sx(sx(-2.3-x,x+1.0,0.25),sx(y+1.78,(-2.6+0.9*Math.pow(Math.abs(x+1.5),1.3))-y,0.2),0.25),0.07)}
var KP=[[-1.88,-0.82,1.18],[-1.72,-0.95,1.42],[-1.86,-1.3,1.7],[-1.62,-1.62,1.86],[-1.86,-1.95,1.9],[-1.62,-2.22,1.95],[-1.82,-2.48,2.0],[-1.5,-2.5,2.08],[-1.18,-2.42,2.02],[-0.92,-2.5,1.9]];
function kr(t){return t>0.86?0.06+(t-0.86)*1.5:0.06+0.035*Math.max(0,0.12-t)*8}
var OK=[Q.yol(KP,kr,false,6),Q.yol(ayna(KP),kr,false,6)];
function huni(x,y,z,s){var e=KP[KP.length-1],d=yD(OK[s>0?0:1],x,y,z);if(d>0.3)return d;var zz=z*s,c=K(x,y,zz,[e[0]+0.2,e[1]-0.02,e[2]-0.06],0.22);d=sx(d,-c,0.03);
 if(c<0.12){var a=Math.atan2(y-e[1],zz-e[2]);d+=0.035*Math.max(0,Math.sin(a*7))*S((x-e[0]+0.12)/0.2)}return d}
/* ---- geniş bağ (rahim askısı): sağda tam, solda organları örtmesin diye kısa kesilmiş ---- */
function bagY(x,a){var k=S((-0.3-x)/1.9),u=Math.max(0,(a-0.4)/2.4);return -1.12*k+(0.55+0.75*k)*Math.pow(u,1.8)+0.12*Math.sin(x*2.3+a*1.7)*u+0.14*Math.sin(x*1.1+0.6)*u-0.12*Math.sin(u*Math.PI)}
var BD=[[[1.3,2.6],[0.6,1.95],[0.05,1.25],[-0.45,0.75],0.06,0.04],[[0.6,1.95],[-0.4,1.85],[-1.5,1.65],[-2.3,1.35],0.045,0.03],[[0.05,1.25],[0.9,0.85],[1.7,0.62],0.04,0.03],[[-0.4,1.85],[-0.9,1.2],0.035,0.028]].map(function(D){var n=D.length-2,r0=D[n],r1=D[n+1],P=[],k;for(k=0;k<n;k++)P.push([D[k][0],bagY(D[k][0],D[k][1])+0.03,-D[k][1]]);return Q.yol(P,function(t){return r0+(r1-r0)*t},false,5)});
function bag(x,y,z){if(z>-0.2)return z+0.35;var a=Math.abs(z),sol=false,d=Math.abs(y-bagY(x,a))-0.05*Q.kat;
 var ic=0.42+0.2*S((0.1-x)/0.4)+0.45*S((-0.8-x)/1.5),dsr=sol?1.22+0.08*Math.sin(x*4):2.72+0.22*Math.sin(x*2.1+1)+0.08*Math.sin(x*5.3),on=sol?-0.85-0.1*Math.sin(a*6):-3.05+0.42*Math.sin((a-1.0)*1.8),ar=2.45-0.55*Math.max(0,a-0.5)-0.08*Math.sin(a*5);
 d=sx(d,sx(sx(ic-a,a-dsr,0.3),sx(on-x,x-ar,0.3),0.5),0.08);if(d<0.4)for(var k=0;k<BD.length;k++)d=sm(d,yD(BD[k],x,y,z),0.06);return d}
/* ---- komşu organlar: düz bağırsak (üstte), idrar kesesi (altta) ---- */
var RP=[[-3.2,1.78,0.1],[-1.9,1.62,-0.08],[-0.6,1.66,0.08],[0.7,1.6,-0.05],[2.0,1.62,0.03],[3.0,1.5,0],[3.7,1.33,0],[4.02,1.26,0]];
function rr(t){return 0.46+0.05*Math.sin(t*23)*S((0.75-t)/0.1)+0.03*Math.sin(t*9+1)+0.17*S((t-0.35)/0.3)*S((0.92-t)/0.2)-0.2*S((t-0.82)/0.16)+0.05*S((t-0.93)/0.04)*S((1.0-t)/0.03)}
var RD=Q.yol(RP,rr,false,6),RL=Q.yol(RP.slice(0,7),function(t){return Math.max(0.04,rr(t*0.86)-0.14-0.2*S((t-0.8)/0.2))},false,6);
function kese0(x,y,z){return E(x,y,z,[0.55,-1.6,0],[1.12,0.68,0.78])}
function kese(x,y,z){var d=sm(kese0(x,y,z),yD(UR,x,y,z),0.3);return d<0.4?d+0.05*(F(x*1.5,y*1.5,z*1.5,2)-0.5):d}
function keseL(x,y,z){return sm(kese0(x,y,z)+0.14,yD(URL,x,y,z),0.12)}
window.sg3Model("ureme",{gercekci:true,ad:"Dişi üreme organları",hedef:[0.3,-0.55,0.2],uzak:17,yaw:0.5,pitch:0.24,kesZ:0,h:0.05,ao:0.22,
 bakis:[{ad:"Sol-arka",yaw:0.5,pitch:0.24},{ad:"İçi",yaw:0.16,pitch:0.1,kes:true,uzak:16,hedef:[0.4,-0.5,0.3]},{ad:"Önden",yaw:-0.75,pitch:0.3,uzak:13,hedef:[-1.6,-1.0,0.5]},{ad:"Arkadan",yaw:1.5,pitch:0.12,uzak:13,hedef:[2.5,0,0]}],
 not:"Hayvanın sol-arka yanından bakış: baş taraf solda, kuyruk tarafı sağda. Üstteki boru düz bağırsak, alttaki kese idrar kesesidir. Rahmi taşıyan geniş bağın yalnız sağdaki gösterilir; soldaki, organları örtmesin diye çıkarılmıştır. Kesit açılınca döl yolu, rahim ağzının halkaları, rahim gövdesi ve sol boynuzun içindeki düğmeler görünür. Renkli düğmesi her bölümü ayrı renkle gösterir.",
 parca:[
 {ad:"Yumurtalık",ac:"Sağda ve solda birer tane bulunan, aşağı yukarı badem ya da ceviz büyüklüğünde, sert organ. Yumurta hücresini olgunlaştırır ve kızgınlığı, gebeliği yöneten hormonları üretir. Yüzeyi, üzerindeki irili ufaklı keseciklerden dolayı pürtüklüdür; ince bir zarla (yumurtalık askısı) rahim boynuzuna asılıdır.",et:[-1.75,-2.98,1.82],
  kutu:[[-2.2,-3.3,-2.1],[-0.7,-1.9,2.1]],h:0.032,sdf:function(x,y,z){return Math.min(yumurtalik(x,y,z,1),yumurtalik(x,y,z,-1))},
  renk:"#dba08f",ogret:"#f2a541",doku:"parlak",olcek:5,derin:.2,puruz:.3,islak:.8,benek:.6},
 {ad:"Folikül (yumurta keseciği)",ac:"Yumurtalığın yüzeyinde kabaran, içi berrak sıvı dolu, ince duvarlı kesecik. İçinde yumurta hücresi olgunlaşır; büyürken salgıladığı östrojen ineği kızgınlığa sokar. Kızgınlık bittikten yarım gün kadar sonra çatlar ve yumurta serbest kalır.",et:[-0.82,-2.5,1.86],
  kutu:[[FO[0]-0.25,FO[1]-0.25,FO[2]-0.25],[FO[0]+0.25,FO[1]+0.25,FO[2]+0.25]],pay:0.08,h:0.025,sdf:function(x,y,z){return K(x,y,z,FO,0.215)},
  renk:"#a9b6c9",ogret:"#3d85c6",doku:"parlak",olcek:6,derin:.05,puruz:.14,islak:1,gecis:.9,benek:.15},
 {ad:"Sarı cisim",ac:"Çatlayan folikülün yerinde gelişen sarı-turuncu, sıkı doku; yumurtalık yüzeyinden meme ucu gibi bir çıkıntı yapar. Salgıladığı progesteron gebeliği korur ve yeni kızgınlığı baskılar. İnek gebe kalmadıysa yaklaşık iki buçuk hafta sonra erir ve yeni kızgınlık başlar.",et:[-1.57,-2.87,2.17],
  kutu:[[SC[0]-0.3,SC[1]-0.3,SC[2]-0.3],[SC[0]+0.3,SC[1]+0.3,SC[2]+0.42]],pay:0.08,h:0.025,sdf:function(x,y,z){return sm(K(x,y,z,SC,0.24),K(x,y,z,[SC[0]-0.02,SC[1]-0.02,SC[2]+0.19],0.1),0.1)+0.012*(F(x*8,y*8,z*8,2)-0.5)},
  renk:"#d9962f",ogret:"#f6c85f",doku:"tanecik",olcek:14,derin:.3,puruz:.4,islak:.6,gecis:.6},
 {ad:"Yumurtalık askısı (mezovaryum)",ac:"Yumurtalığı ve yumurta kanalını rahim boynuzuna ve geniş bağa asan ince, damarlı zar. Yumurtalığın çevresinde bir cep yapar; çatlayan folikülden çıkan yumurta bu cebin içinde huniye yönelir. Yumurtalığa gelen damarlar ve sinirler bu zarın içinden geçer.",et:[-1.89,-2.22,1.28],
  kutu:[[-2.6,-2.7,-1.85],[-0.75,-1.65,1.85]],h:0.04,sdf:aski,
  renk:"#e8b4a9",ogret:"#b5a642",doku:"parlak",olcek:5,derin:.12,puruz:.28,islak:.85,gecis:1,benek:.5},
 {ad:"Yumurta kanalı",ac:"Yumurtalık ile rahim boynuzunun ucu arasındaki ince, kıvrımlı kanal. Saçaklı huni biçimli ucu yumurtalığı sarar ve çatlayan folikülden çıkan yumurtayı yakalar; döllenme bu kanalın içinde olur, döllenmiş yumurta üç dört gün sonra rahme iner.",et:[-1.58,-1.65,1.9],
  kutu:[[-2.15,-2.85,-2.4],[-0.6,-0.6,2.4]],h:0.03,sdf:function(x,y,z){return Math.min(huni(x,y,z,1),huni(x,y,z,-1))},
  renk:"#d98f86",ogret:"#ff6f91",doku:"parlak",olcek:6,derin:.12,puruz:.3,islak:.85},
 {ad:"Rahim boynuzları",ac:"Koç boynuzu gibi kıvrılan iki kol. Başlangıçta yan yana, aralarında ince bağlarla birbirine tutunarak ilerler; bu yüzden rahim gövdesi dışarıdan olduğundan uzun görünür. Sonra ayrılır, öne-aşağı kıvrılır ve incelerek yumurta kanalına bağlanır. Yavru çoğunlukla, yumurtanın geldiği taraftaki boynuzda gelişir.",kes:1,kz:BZ,et:[-3.45,-0.66,1.4],
  kutu:[[-3.85,-2.55,-1.8],[-0.38,0.75,1.8]],h:0.045,sdf:function(x,y,z){var d=bolum(x,y,z,-9,-0.56);return d>0.3?d:Math.max(d,-(lum(x,y,z)-ek(x,-9,-0.56)))},icMi:icYuz,
  renk:"#d98e85",ogret:"#e07a5f",doku:"seroza",olcek:2.7,derin:.16,puruz:.3,islak:.9,gecis:.6,benek:.5,islak2:.8,renk2:"#b9524c",doku2:"tanecik",olcek2:14,derin2:.5,puruz2:.4,kesRenk:"#c97a70"},
 {ad:"Rahim gövdesi",ac:"İki boynuzun birleştiği kısa bölüm. Dışarıdan uzun görünse de içi iki üç parmak eninde, kısadır; suni tohumlamada tohum tam buraya, rahim ağzının hemen önüne bırakılır.",kes:1,et:[0.09,0.47,0.09],
  kutu:[[-0.72,-0.65,-0.75],[0.79,0.7,0.75]],h:0.04,sdf:function(x,y,z){var d=bolum(x,y,z,-0.56,0.63);return d>0.3?d:Math.max(d,-(lum(x,y,z)-ek(x,-0.56,0.63)),-(kilif(x,y,z)-0.008))},icMi:icYuz,
  renk:"#d98e85",ogret:"#c44536",doku:"seroza",olcek:2.7,derin:.16,puruz:.3,islak:.9,gecis:.6,benek:.5,islak2:.8,renk2:"#b9524c",doku2:"tanecik",olcek2:14,derin2:.5,puruz2:.4,kesRenk:"#c97a70"},
 {ad:"Düğmeler (karunkül)",ac:"Rahmin iç yüzünde, her boynuzda dört sıra halinde dizilmiş düğme biçimli kabartılar; toplam yüz kadardır. Gebelikte yavru zarlarının düğmeleri bunlara kenetlenir ve büyüyerek yumruk kadar olur; yavru besinini ve oksijenini bu bağlantılardan alır. Doğumdan sonra zarların (sonun) atılması bu bağlantıların çözülmesine bağlıdır.",ic:1,et:[-3.19,-1.1,0.98],
  kutu:[[-3.6,-2.3,-0.4],[0.7,0.45,1.3]],h:0.03,sdf:function(x,y,z){var d=1e9,k,q;for(k=0;k<KR.length;k++){q=KR[k];var ax=x-q[0],ay=y-q[1],az=z-q[2],e=Math.sqrt(ax*ax+ay*ay+az*az);if(e>q[3]+0.3){d=Math.min(d,e-q[3]);continue}var t=ax*q[4]+ay*q[5]+az*q[6];t*=1.1;ax+=q[4]*t;ay+=q[5]*t;az+=q[6]*t;d=Math.min(d,(Math.sqrt(ax*ax+ay*ay+az*az)-q[3])*0.48)}return d<0.2?d+0.008*(F(x*14,y*14,z*14,2)-0.5):d},
  renk:"#93303a",ogret:"#7d1128",doku:"tanecik",olcek:26,derin:.35,puruz:.3,islak:.95,gecis:.6,benek:.4},
 {ad:"Rahim ağzı (serviks)",ac:"Kalın duvarlı, sert, elle yoklandığında tavuk boynu gibi hissedilen kapı. Gebelikte koyu bir tıkaçla kapalıdır ve rahmi mikroptan korur; yalnız kızgınlıkta ve doğumda açılır.",kes:1,et:[1.22,0.61,0.11],
  kutu:[[0.47,-0.68,-0.68],[2.09,0.78,0.68]],h:0.04,sdf:function(x,y,z){var d=bolum(x,y,z,0.63,1.93);return d>0.3?d:Math.max(d,-(lum(x,y,z)-ek(x,0.63,1.93)),-(kilif(x,y,z)-0.008),-(hyp(y-yv(x),z-zv(x))-0.32))},
  renk:"#dfa89c",ogret:"#9b5de5",doku:"seroza",olcek:3.4,derin:.14,puruz:.34,islak:.7,benek:.5,kesRenk:"#dcaea2"},
 {ad:"Rahim ağzı halkaları",ac:"Rahim ağzının içindeki sert, iç içe geçmiş üç dört halka kıvrım. Kanalı dar ve dolambaçlı tutarak rahmi mikroptan korur; tohumlama borusu bu halkaların arasından tek tek geçirilir. En arkadaki halka döl yolunun içine gül goncası gibi çıkıntı yapar.",ic:1,kes:1,et:[1.3,-0.2,-0.02],
  kutu:[[0.62,-0.38,-0.42],[2.14,0.5,0.42]],pay:0.08,h:0.028,sdf:function(x,y,z){var d=kilif(x,y,z);return d>0.2?d:Math.max(d,-kanalS(x,y,z))},
  renk:"#f0d5c9",ogret:"#5b8def",doku:"kivrim",olcek:9,derin:.4,puruz:.32,kesRenk:"#f2ddd2"},
 {ad:"Döl yolu (vajina)",ac:"Rahim ağzından dışarıya uzanan, ince duvarlı, esnek kanal. Çiftleşme ve doğum yoludur. Arka bölümünün tabanına idrar kanalı açılır; bu ağzın hemen altında kör bir cep bulunur.",kes:1,et:[2.74,0.46,0.09],
  kutu:[[1.77,-0.85,-0.78],[3.72,0.78,0.78]],h:0.04,sdf:function(x,y,z){var d=bolum(x,y,z,1.93,3.56);return d>0.3?d:Math.max(d,-(lum(x,y,z)-ek(x,1.93,3.56)),-(kilif(x,y,z)-0.008),-yD(URL,x,y,z))},icMi:icYuz,
  renk:"#dc9a90",ogret:"#3aa6a0",doku:"seroza",olcek:2.9,derin:.16,puruz:.3,islak:.85,gecis:.6,benek:.5,islak2:.9,renk2:"#e9a9a4",doku2:"kivrim",olcek2:6,derin2:.45,puruz2:.26,kesRenk:"#d3958c"},
 {ad:"Dış üreme ağzı (vulva)",ac:"Döl yolunun dışarıya açılan ağzı; iki dudak ve aralarındaki dik yarıktan oluşur. Makatın hemen altında durur. Kızgınlıkta dudaklar şişer, kızarır ve berrak, ip gibi uzayan bir akıntı gelir; doğuma yakın gevşer ve sarkar.",kes:1,et:[4.22,0.1,0.22],
  kutu:[[3.4,-1.25,-0.6],[4.4,0.65,0.6]],h:0.032,sdf:function(x,y,z){var d=bolum(x,y,z,3.56,9);return d>0.3?d:Math.max(d,-(lum(x,y,z)-ek(x,3.56,9)))},icMi:icYuz,
  renk:"#c98f86",ogret:"#8d5a97",doku:"tanecik",olcek:10,derin:.35,puruz:.5,kadife:.35,benek:.6,gecis:.6,renk2:"#e39a98",doku2:"parlak",olcek2:5,derin2:.15,kesRenk:"#c48279"},
 {ad:"Geniş bağ (rahim askısı)",ac:"Rahmi, yumurta kanallarını ve yumurtalıkları iki yandan leğen ve bel duvarına asan ince, geniş zar. İçinden rahme giden kalın atardamar (zarın üstünde kabarık görünür), toplardamarlar ve sinirler geçer; gebelikte bu atardamarın tıkırtılı vuruşu elle hissedilir. Modelde yalnız sağ yandaki bağ gösterilmiştir; soldaki, organları örtmesin diye çıkarılmıştır.",kes:1,et:[-2.4,-0.37,-2.4],
  kutu:[[-3.55,-1.4,-3.1],[2.6,1.7,-0.3]],h:0.05,sdf:bag,
  renk:"#e6b0a4",ogret:"#d8c27a",doku:"seroza",olcek:5.5,derin:.14,puruz:.3,islak:.85,gecis:1,benek:.4,kesRenk:"#d8a698"},
 {ad:"Düz bağırsak (rektum)",ac:"Üreme organlarının hemen üstünden geçer ve makatla dışarı açılır. Veteriner hekim ve tohumlamacı, elini düz bağırsağa sokarak altındaki rahim ağzını, rahmi ve yumurtalıkları ince bağırsak duvarının üzerinden yoklar.",kes:1,et:[1.49,2.12,0.22],
  kutu:[[-3.1,0.55,-0.9],[4.35,2.6,0.9]],sdf:function(x,y,z){var d=yD(RD,x,y,z,0.05);if(d>0.3)return d;d+=0.1*(F(x*1.1+3,y*1.1,z*1.1,3)-0.47);return Math.max(d,-yD(RL,x,y,z,0.05),-3.0-x)},
  icMi:function(x,y,z){return yD(RL,x,y,z,0.05)<0.05?1:0},
  renk:"#cfa598",ogret:"#8d8d8d",doku:"seroza",olcek:2.2,derin:.18,puruz:.34,islak:.7,benek:.6,islak2:.7,renk2:"#b98374",doku2:"kivrim",olcek2:3,derin2:.5,puruz2:.35,kesRenk:"#bf9488"},
 {ad:"İdrar kesesi",ac:"Rahim ve döl yolunun altında, leğen tabanında durur. İdrar kanalı döl yolunun tabanına açıldığı için tohumlama borusu yanlışlıkla buraya girebilir; boru bu yüzden önce hafif yukarı doğru yönlendirilir.",kes:1,et:[0.69,-1.02,0.42],
  kutu:[[-0.75,-2.4,-0.95],[3.2,-0.2,0.95]],h:0.045,sdf:function(x,y,z){var d=kese(x,y,z);return d>0.3?d:Math.max(d,-keseL(x,y,z),-(dis(x,y,z)-0.0))},
  icMi:function(x,y,z){return keseL(x,y,z)<0.05?1:0},
  renk:"#dcb9a8",ogret:"#6c8ebf",doku:"seroza",olcek:2.6,derin:.16,puruz:.3,islak:.85,gecis:.8,benek:.5,islak2:.9,renk2:"#e6c9b4",doku2:"kivrim",olcek2:4,derin2:.4,puruz2:.3,kesRenk:"#cfae9c"}
 ]});
})();
