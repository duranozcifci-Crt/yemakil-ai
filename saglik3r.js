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
