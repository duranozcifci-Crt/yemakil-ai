/* YemAkıl Sağlık — gerçekçi 3 boyutlu organ modelleri (V249). Motor: saglik3g.js. İlaç ve doz yazılmaz. */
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
  renk:"#4e4424",doku:"parlak",olcek:2,derin:.08,puruz:.34,kesRenk:"#4a4122"},
 {ad:"İşkembe sütunu (kas bandı)",ac:"İşkembeyi keselere ayıran kalın kas bantları. Kasılarak içeriği karıştırır ve gazı yemek borusuna doğru iter.",ic:1,kes:1,et:[3.9,-0.15,1.2],
  kutu:[[-2.6,-0.6,-1.4],[4.9,0.2,2.4]],sdf:function(x,y,z){var r=rumen(x,y,z);return sx(sx(Q.duvar(r+0.1,0.55),Math.abs(y+0.2)-0.13,0.06),-(x-0.3),0.3)},
  renk:"#7a5e3a",doku:"tuy",olcek:13,derin:.6,puruz:.55,kesRenk:"#a06a58"},
 {ad:"Kırkbayır yaprakları",ac:"Kırkbayırın içini dolduran ince yapraklar. Yem bu yaprakların arasında sıkışır; suyu ve tuzları emilir.",ic:2,kes:2,et:[-1.55,-0.55,-0.4],
  kutu:[[-2.5,-1.55,-2.55],[-0.6,0.35,-0.75]],h:0.028,sdf:function(x,y,z){var r=omas(x,y,z)+0.07,q=x+1.55,m=q-0.15*Math.round(q/0.15);return Math.max(r,Math.abs(m)-0.022)},
  renk:"#6a523a",doku:"tanecik",olcek:12,derin:.6,puruz:.6,kesRenk:"#5e4632"}
 ]});
})();
