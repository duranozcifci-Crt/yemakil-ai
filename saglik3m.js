/* YemAkıl Sağlık — 3 boyutlu modeller (V246). Basit hacimlerden (elipsoid, boru) kurulmuş şematik modeller; ölçekli değildir. İlaç ve doz yazılmaz.
   Motor: saglik3.js (sg3Model, sg3G). Dört mide modeli motorun içindedir. */
/* --- agiz --- */
/* Ağız ve yutak — 3 boyutlu şematik model. Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var MEN=[2.6,0.1,0],AC=0.1,F=0.92; /* alt çene menteşesi, ağız açıklığı, genel ölçek */
function alt(g){return dondur(g,[0,0,AC],MEN)}
/* dolu görünen hacim: kabuk + kesit düzleminin hemen arkasında aynı biçimde ince kapak (kesitte kesilmiş yüz olarak görünür) */
function dolu(c,r,a,b,d){return birles([elips(c,r,a,b),elips([c[0],c[1],-0.04-(d||0)],[r[0]*0.985,r[1]*0.985,0.015],8,b||32)])}
var P=[
  {ad:"Üst çene ve baş",ac:"Başın üst bölümü. Altında ağzın tavanı (sert damak), önünde diş yastığı, yanlarında üst azı dişleri bulunur.",ton:.45,kes:1,et:[-1.0,2.47,-0.1],g:function(){
    return birles([dolu([-0.9,1.5,0],[3.0,0.95,1.2]),dolu([1.65,1.95,0],[1.7,1.45,1.4],0,0,0.04),dondur(elips([2.75,3.25,1.5],[0.28,0.55,0.75],10,16),[0.5,0,0],[2.75,3.25,1.3]),dondur(elips([2.75,3.25,-1.5],[0.28,0.55,0.75],10,16),[-0.5,0,0],[2.75,3.25,-1.3])])}},
  {ad:"Alt çene",ac:"Dili ve alt dişleri taşıyan çene. Çiğnerken yana doğru kaydırılır; yem azı dişlerinin arasında böyle ezilir.",ton:.62,kes:1,et:[-0.6,-2.22,-0.1],g:function(){return alt(dolu([-0.55,-1.25,0],[3.3,0.72,1.1]))}},
  {ad:"Merme ve dudaklar",ac:"Burnun ucundaki nemli, tüysüz bölge (merme) ile kalın dudaklar. Sığırın dudakları at ya da koyundaki kadar oynak değildir; yemi asıl dil toplar. Sağlıklı hayvanda merme nemli ve serindir.",ton:.92,kes:1,et:[-4.42,1.3,-0.1],g:function(){return dolu([-3.5,1.25,0],[0.95,0.85,1.15],18,26,0.02)}},
  {ad:"Yanak",ac:"Azı dişlerini dışarıdan örten yanak. Kesit açılınca arkasındaki dişler ve dil görünür.",ton:.32,kes:1,et:[0.5,-0.15,1.36],g:function(){return birles([elips([0.5,-0.15,0.93],[2.9,0.88,0.42],16,26),elips([0.5,-0.15,-0.93],[2.9,0.88,0.42],16,26)])}},
  {ad:"Diş yastığı",ac:"Üst çenenin önünde kesici diş yoktur; onların yerinde sert, nasırlaşmış bir et yastığı bulunur. Alt kesici dişler otu bu yastığa bastırarak koparır.",ton:.08,et:[-3.75,0.3,0.78],g:function(){return elips([-3.4,0.4,0],[0.55,0.18,0.85],10,20)}},
  {ad:"Alt kesici dişler",ac:"Alt çenenin ucunda yan yana dizilmiş, kürek biçimli sekiz diş. Otu kesmez; diş yastığına sıkıştırıp koparır. Hayvanın yaşı bu dişlerin değişmesine ve aşınmasına bakılarak tahmin edilir.",ton:"n1",et:[-3.95,-1.02,0.45],g:function(){var L=[],i;
    for(i=0;i<8;i++){var z=(i-3.5)*0.2,x=-3.7+Math.pow(Math.abs(z),1.6)*0.5;L.push(dondur(elips([x,-0.7,z],[0.09,0.36,0.095],8,10),[0,0,0.4],[x,-1.0,z]))}return alt(birles(L))}},
  {ad:"Azı dişleri",ac:"Yanakların içinde, altta ve üstte sıralanan geniş yüzeyli öğütücü dişler. Çene yana doğru kaydırılarak yem bu dişlerin arasında ezilir; geviş de burada çiğnenir.",ton:"n2",et:[0.54,0.3,0.94],g:function(){var L=[],i;
    [0.72,-0.72].forEach(function(z){for(i=0;i<6;i++){var x=-0.3+i*0.42;L.push(elips([x,0.3,z],[0.2,0.27,0.21],8,10));L.push(alt(elips([x,-0.47,z],[0.2,0.23,0.21],8,10)))}});return birles(L)}},
  {ad:"Sert damak",ac:"Ağzın tavanı. Üzerindeki enine kabartılar, dil yemi arkaya iterken lokmanın geri kaçmasını önler.",ton:.02,ic:1,et:[-2.6,0.55,0.4],g:function(){var L=[elips([-0.95,0.52,0],[2.5,0.07,0.5],10,24)],i;for(i=0;i<9;i++)L.push(elips([-2.9+i*0.42,0.45,0],[0.07,0.06,0.46],6,12));return birles(L)}},
  {ad:"Dil",ac:"Uzun, güçlü ve pürüzlü bir kas. Otu sarıp ağza çeker, lokmayı dişlerin arasına yerleştirir ve yutağa doğru iter. Arka kısmındaki kabarıklık lokmayı damağa bastırır.",ton:.8,ic:1,et:[-2.4,-0.75,0.37],g:function(){
    return alt(boru([[-3.5,-0.3,0],[-2.4,-0.28,0],[-1.2,-0.25,0],[0.0,-0.2,0],[1.0,-0.12,0],[1.7,-0.42,0]],function(t){return t<0.08?0.12+t*2.6:t<0.55?0.33+0.1*(t-0.08)/0.47:0.43+0.12*Math.sin((t-0.55)/0.45*Math.PI)-0.15*Math.pow((t-0.55)/0.45,3)},false,18))}},
  {ad:"Yutak",ac:"Ağzın arkasında, yemek ve hava yollarının kesiştiği huni biçimli bölge. Yutma sırasında lokmayı yemek borusuna yönlendirir.",ton:.15,ic:1,et:[2.4,0.1,0.5],g:function(){return boru([[1.8,0.1,0],[2.3,0.1,0],[2.9,0.05,0],[3.3,0.05,0]],function(t){return 0.55-0.3*t},false,18)}},
  {ad:"Yemek borusu girişi",ac:"Yutağın arkasından başlayıp işkembeye uzanan kaslı borunun başlangıcı. Lokma aşağı, geviş lokması ve gaz yukarı bu borudan geçer.",ton:.75,et:[4.0,0.16,0.25],g:function(){return boru([[3.2,0.05,0],[3.7,0.08,0],[4.2,0.22,0],[4.6,0.4,0]],0.24,false,14)}},
  {ad:"Gırtlak kapağı ve soluk borusu",ac:"Soluk borusu yemek borusunun altında uzanır. Yutma anında gırtlak kapağı soluk borusunun ağzını örter; böylece yem ve su akciğere kaçmaz.",ton:"n1",et:[3.9,-0.8,0.34],g:function(){
    return birles([boru([[2.75,-0.72,0],[3.3,-0.8,0],[3.9,-0.8,0],[4.6,-0.66,0]],function(t){return t<0.2?0.42-0.45*t:0.33},false,16),dondur(elips([2.4,-0.3,0],[0.42,0.07,0.32],8,14),[0,0,0.8],[2.6,-0.5,0])])}},
  {ad:"Tükürük bezleri",ac:"Kulağın altında, çene köşesinde ve dilin altında bulunan salgı bezleri. Ürettikleri tükürük lokmayı kayganlaştırır ve işkembedeki asidi dengeler.",ton:1,et:[3.45,1.2,1.3],g:function(){
    return birles([elips([3.45,1.2,0.95],[0.42,0.75,0.38],12,16),elips([3.3,0.7,1.0],[0.38,0.45,0.36],10,14),elips([2.95,-1.75,0.8],[0.6,0.36,0.34],12,16),elips([2.55,-1.9,0.8],[0.4,0.3,0.3],10,14)])}}
 ];
P.forEach(function(p){var g0=p.g;p.et=[p.et[0]*F,p.et[1]*F,p.et[2]*F];p.g=function(){var g=g0(),i;for(i=0;i<g.p.length;i++)g.p[i]*=F;return g}});
window.sg3Model("agiz",{ad:"Ağız ve yutak",hedef:[0.0,0.5,0],uzak:15,yaw:0.36,pitch:0.18,kesZ:0.0,
 not:"Başın sol yanından bakış: burun ucu solda, boğaz sağdadır. Kesit açılınca dil, damak, dişler ve yutak görünür.",
 parca:P});
})();
/* --- ayak --- */
/* Ayak (tırnak) — eksenler: +x tırnak ucu (ön), -x ökçe (arka), +y yukarı, +z izleyiciye yakın tırnak. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function bic(g,f){var P=[],i;for(i=0;i<g.p.length;i+=3){var q=f(g.p[i],g.p[i+1],g.p[i+2]);P.push(q[0],q[1],q[2])}return {p:P,n:g.n.slice(),i:g.i}}
/* z > zm olan köşeleri düzleme çeker: kesit yüzü düz ve dolu görünür */
function duz(g,zm){var P=g.p.slice(),N=g.n.slice(),i;for(i=0;i<P.length;i+=3)if(P[i+2]>zm){P[i+2]=zm;N[i]=0;N[i+1]=0;N[i+2]=1}return {p:P,n:N,i:g.i}}
function dolu(g,zk,d){return birles([g,duz(g,zk-(d||0.012))])}
var KZ=1.1;
/* tırnak biçimi: tabanı düz, önü geriye yatık kubbe */
function tirnak(zc,s,ymin){var g=elips([0,0.25,zc],[2.0*s,1.45*s,0.95*s],22,32);
 return bic(g,function(x,y,z){if(y<ymin)y=ymin;var k=x>-0.6?1:Math.max(0,1+(x+0.6)/1.2);return [x-0.62*y*k,y,z]})}
function halka(c,rx,rz,r,egim){var P=[],i;for(i=0;i<16;i++){var a=i/16*2*Math.PI;P.push([c[0]+rx*Math.cos(a),c[1]+egim*Math.cos(a),c[2]+rz*Math.sin(a)])}return boru(P,r,true,10)}
function kemik(a,b,r0,r1){return boru([a,[(a[0]*2+b[0])/3,(a[1]*2+b[1])/3,a[2]],[(a[0]+b[0]*2)/3,(a[1]+b[1]*2)/3,a[2]],b],function(t){var u=Math.abs(t-.5)*2;return r0+(r1-r0)*Math.pow(u,2.2)},false,16)}
window.sg3Model("ayak",{ad:"Ayak ve tırnak",hedef:[-0.45,2.1,0],uzak:10.5,yaw:0.5,pitch:0.2,kesZ:KZ,
 not:"Ayağa yandan-önden bakış: tırnak uçları sağda, ökçe solda. Kesit, size yakın olan tırnağı ortasından açar; kemikler ve kiriş orada görünür.",
 parca:[
  {ad:"Tırnak duvarı",ac:"Tırnağın dıştan görünen sert boynuz kabuğu. Yükün büyük kısmını taşır ve içerideki canlı dokuyu darbeden, ıslaklıktan korur. Yukarıdan aşağıya doğru uzar.",ton:"n2",kes:1,et:[1.45,0.85,1.05],g:function(){return birles([dolu(tirnak(1.1,1,0),KZ),tirnak(-1.1,1,0)])}},
  {ad:"Taç bandı",ac:"Kıllı derinin bittiği, tırnağın başladığı yumuşak kuşak. Tırnak duvarı buradan üretilir; burası yaralanırsa aşağıya bozuk boynuz iner.",ton:.8,kes:1,et:[0.65,1.42,0],g:function(){return dolu(halka([-0.85,1.5,0],1.3,2.0,0.17,-0.12),KZ,0.006)}},
  {ad:"Bilek (kıllı deri)",ac:"Tırnakların üstündeki kıllı deriyle kaplı bölüm. İçinden parmak kemikleri ve bükücü kiriş geçer; arkasında iki mahmuz tırnağı durur.",ton:.35,kes:1,et:[0.0,3.3,0.3],g:function(){var g=boru([[-0.8,1.3,0],[-1.0,2.4,0],[-1.25,3.6,0],[-1.45,4.8,0]],function(t){return 1.22-0.12*Math.sin(t*Math.PI)},false,28);return dolu(bic(g,function(x,y,z){return [x,y,z*1.62]}),KZ,0.025)}},
  {ad:"Ökçe ve yastık",ac:"Tırnağın arka yumuşak topuğu ve içindeki yağlı, esnek yastık. Her adımda yere basma darbesini emer; amortisör gibi çalışır.",ton:.5,kes:1,kz:KZ+0.03,et:[-2.5,0.7,1.5],g:function(){function o(z){return bic(elips([-1.85,0.6,z],[0.62,0.62,0.86],16,24),function(x,y,z){return [x,y<0?0:y,z]})}return birles([dolu(o(1.1),KZ+0.03),o(-1.1)])}},
  {ad:"Tırnak arası deri",ac:"İki tırnağın arasındaki kılsız, ince deri. Çamur ve gübrede sürekli ıslak kalırsa yumuşar, çatlar ve mikrop buradan girer.",ton:1,et:[0.75,1.0,0.1],g:function(){return elips([-0.2,0.8,0],[1.25,0.55,0.3],14,20)}},
  {ad:"Mahmuz tırnakları",ac:"Bileğin arkasındaki iki küçük ek tırnak. Normalde yere değmez ve yük taşımaz; yumuşak, batak zeminde ayağa ek destek verir.",ton:"n1",et:[-2.75,2.6,0.95],g:function(){function m(z){return boru([[-1.95,3.0,z],[-2.3,2.65,z],[-2.6,2.2,z]],function(t){return 0.36-0.2*t},false,14)}return birles([m(0.85),m(-0.85)])}},
  {ad:"Taban",ac:"Tırnağın yere bakan alt yüzü. Duvardan daha ince ve yumuşak boynuzdur; altındaki canlı dokuyu ezilmekten korur.",ton:"n1",kes:1,et:[0.3,-0.12,1.3],g:function(){function t(z){return elips([0.05,0.02,z],[1.62,0.1,0.68],10,24)}return birles([dolu(t(1.1),KZ,0.018),t(-1.1)])}},
  {ad:"Beyaz çizgi",ac:"Duvar ile tabanın birleştiği, daha yumuşak ve açık renkli dikiş yeri. Tırnağın en zayıf noktasıdır; taş, çakıl ve pislik en kolay buradan içeri girer.",ton:0,kes:1,et:[1.5,-0.1,1.55],g:function(){return birles([dolu(halka([0.05,0.0,1.1],1.74,0.78,0.07,0),KZ,0.003),halka([0.05,0.0,-1.1],1.74,0.78,0.07,0)])}},
  {ad:"Canlı doku (korium)",ac:"Boynuzun hemen altındaki kan damarı ve sinir dolu tabaka. Boynuzu bu doku üretir ve besler. Zedelenince kanar, çok acır ve hayvan topallar.",ton:.9,ic:1,et:[1.3,0.42,1.13],g:function(){return duz(tirnak(1.1,0.87,0.17),KZ+0.012)}},
  {ad:"Tırnak kemiği",ac:"Tırnağın içindeki son parmak kemiği. İnce yapraklar hâlindeki canlı dokuyla duvara asılı durur; hayvanın ağırlığı bu askıyla taşınır.",ton:"n1",ic:1,et:[0.45,0.6,1.16],g:function(){var g=elips([0.3,0.3,1.1],[1.1,1.0,0.6],18,26);return duz(bic(g,function(x,y,z){if(y<0.32)y=0.32;return [x-0.62*y,y,z]}),KZ+0.03)}},
  {ad:"Mekik kemiği",ac:"Tırnak kemiğinin arkasında duran küçük destek kemiği. Bükücü kirişin üzerinden bir makara gibi kaymasını sağlar.",ton:"n2",ic:1,et:[-0.85,0.9,1.18],g:function(){return duz(elips([-0.85,0.9,1.1],[0.24,0.2,0.42],10,16),KZ+0.07)}},
  {ad:"Üst parmak kemikleri",ac:"Tırnak kemiğinin üstünde sıralanan parmak kemikleri. Bacaktan gelen ağırlığı tırnak kemiğine aktarır; alttaki kısa olanı taç bandının hizasındadır.",ton:"n1",ic:1,et:[-1.0,2.9,1.16],g:function(){return duz(birles([kemik([-0.62,1.05,1.1],[-0.8,1.85,1.1],0.36,0.47),kemik([-0.86,2.1,1.1],[-1.3,4.5,1.1],0.33,0.5)]),KZ+0.03)}},
  {ad:"Derin bükücü kiriş",ac:"Bacağın arkasından inip tırnak kemiğinin altına yapışan güçlü kiriş. Tırnağı aşağı-geriye büker, basarken parmağı yerinde tutar.",ton:0,ic:1,et:[-1.75,2.6,1.2],g:function(){return duz(boru([[-2.05,4.6,1.1],[-1.9,3.4,1.1],[-1.65,2.3,1.1],[-1.42,1.4,1.1],[-1.3,0.8,1.1],[-1.0,0.5,1.1],[-0.55,0.4,1.1]],0.16,false,12),KZ+0.06)}}
 ]});
})();
/* --- bagirsak --- */
/* Bağırsaklar — 3 boyutlu şematik model. Eksenler: -x ön, +y yukarı, +z sol. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var CX=0,CY=-0.6,R=3.1,TUR=12;
function bos(A){var P=[],n=TUR*6,i;for(i=0;i<=n;i++){var t=i/n,a=(203+154*t)*Math.PI/180,ph=t*TUR*2*Math.PI,k=A*Math.min(1,t*10,(1-t)*10),r=R+k*Math.sin(ph);P.push([CX+r*Math.cos(a),CY+r*Math.sin(a),k*Math.cos(ph)])}return P}
var SX=-0.3,SY=-0.85;
function sarmal(){var P=[[0.75,1.3,0.1],[0.35,1.05,0.08]],i,n=30,th,r,f;
 for(i=0;i<=n;i++){th=i/n*3*Math.PI;r=1.35-1.05*th/(3*Math.PI);f=Math.PI/2+th;P.push([SX+r*Math.cos(f),SY+r*Math.sin(f),0.06])}
 for(i=n;i>=-5;i--){th=i/n*3*Math.PI;r=1.35-1.05*th/(3*Math.PI);f=3*Math.PI/2+th;P.push([SX+r*Math.cos(f),SY+r*Math.sin(f),0.06])}
 P.push([-2.0,0.05,0.06],[-1.95,1.0,0.06],[-1.5,1.85,0.06],[-0.6,2.22,0.06],[1.0,2.28,0.06],[2.4,2.3,0.05]);return P}
window.sg3Model("bagirsak",{ad:"Bağırsaklar",hedef:[-0.1,-0.3,0],uzak:17.5,yaw:0.32,pitch:0.14,kesZ:0.22,
 not:"Baş taraf solda, kuyruk tarafı sağdadır. Bağırsak yumağı askı zarının çevresine açılarak gösterilmiştir; gerçekte hepsi karnın sağ yarısında sıkışık durur.",
 parca:[
 {ad:"Şirden ve mide kapısı",ac:"Bağırsağın başladığı yer. Mide kapısı asitli içeriği azar azar ince bağırsağa bırakır.",ton:.9,et:[-4.35,-1.0,0.85],g:function(){return boru([[-4.3,-2.1,0.2],[-4.36,-1.4,0.2],[-4.32,-0.5,0.2],[-4.15,0.4,0.2],[-4.0,1.0,0.2]],function(t){return t<.12?.3+t*2.9:.65-.43*Math.pow((t-.12)/.88,.9)},false,20)}},
 {ad:"Onikiparmak bağırsağı (duodenum)",ac:"İnce bağırsağın ilk, kısa bölümü. Karaciğerden gelen safra ve pankreastan gelen sindirim suyu buraya akar; şirdenden gelen asit burada giderilir.",ton:.12,et:[-0.6,3.3,0.6],g:function(){return boru([[-4.0,1.0,0.2],[-3.95,1.8,0.3],[-3.7,2.6,0.35],[-3.1,3.15,0.35],[-1.5,3.3,0.35],[0.5,3.3,0.35],[1.6,3.27,0.4],[2.0,3.0,0.45],[1.6,2.74,0.5],[0,2.74,0.5],[-1.8,2.7,0.5],[-2.75,2.3,0.45],[-3.2,1.3,0.3],[-3.3,0.0,0.15],[-3.15,-1.0,0.05],[-2.85,-1.81,0]],0.2,false,12)}},
 {ad:"Boş bağırsak (jejunum)",ac:"İnce bağırsağın en uzun bölümü. Askı zarının kenarında sık kıvrımlar yapar; sindirimin ve besin emiliminin büyük kısmı burada olur.",ton:.5,kes:1,et:[-0.9,-3.75,0.7],g:function(){return boru(bos(0.43),0.24,false,12)}},
 {ad:"Kıvrım bağırsak (ileum)",ac:"İnce bağırsağın son, kısa bölümü. İçeriği kalın bağırsağa aktarır; duvarında savunma dokusu (lenf kümeleri) boldur.",ton:.78,et:[2.2,0.75,0.52],g:function(){return boru([[3.1,-0.76,0],[3.05,-0.1,0.25],[2.6,0.5,0.3],[1.6,0.72,0.3],[1.05,0.9,0.25],[0.85,1.25,0.15]],0.2,false,12)}},
 {ad:"Kör bağırsak",ac:"Kalın bağırsağın başındaki, bir ucu kapalı kese. İnce bağırsakta sindirilemeyen lif burada ikinci kez mayalanır.",ton:.3,kes:1,et:[3.2,1.2,0.62],g:function(){return boru([[0.6,1.38,0.1],[1.5,1.34,0.1],[2.7,1.25,0.1],[3.6,1.12,0.1],[4.1,1.05,0.1]],function(t){return t<.12?.3+t*1.8:t>.8?.52*Math.sqrt(Math.max(.02,1-Math.pow((t-.8)/.2,2))):.52},false,18)}},
 {ad:"Sarmal kolon",ac:"Kalın bağırsağın, askı zarının içinde yassı bir sarmal gibi dolanan bölümü. İçerik önce merkeze doğru, sonra dışa doğru döner; su ve tuzlar emilir, dışkı kıvam almaya başlar.",ton:.66,et:[-0.3,-2.2,0.22],g:function(){return boru(sarmal(),0.155,false,10)}},
 {ad:"Düz bağırsak (rektum)",ac:"Bağırsağın leğen boşluğundaki son bölümü. Dışkı burada birikir ve makattan atılır.",ton:.88,kes:1,et:[4.0,2.45,0.5],g:function(){return boru([[2.4,2.3,0.05],[3.0,2.4,0.03],[3.7,2.46,0],[4.3,2.42,0],[4.65,2.38,0]],function(t){return .2+.3*Math.sin(Math.min(1,t*1.25)*Math.PI*.5)-(t>.85?(t-.85)*1.2:0)},false,16)}},
 {ad:"Askı zarı (mezenter)",ac:"Bağırsakları sırt tarafına bağlayan ince, yelpaze biçimli zar. İçinden bağırsağa giden atardamarlar, dönen toplardamarlar, lenf yolları ve sinirler geçer.",ton:"n1",et:[2.1,-0.9,-0.05],g:function(){return elips([CX,-0.3,-0.14],[3.1,3.3,0.03],10,40)}},
 {ad:"Lenf düğümleri",ac:"Askı zarının içinde dizili, fasulye biçimli savunma merkezleri. Bağırsaktan gelen lenf sıvısını süzer; bağırsak hastalıklarında büyürler.",ton:1,et:[0.43,-2.81,0.06],g:function(){var L=[],i;for(i=0;i<7;i++){var a=(215+i*22)*Math.PI/180,c=[CX+2.25*Math.cos(a),CY+2.25*Math.sin(a),-0.08];L.push(dondur(elips(c,[0.14,0.26,0.13],8,12),[0,0,a],c))}return birles(L)}},
 {ad:"Emici tüycükler (villus)",ac:"İnce bağırsağın iç yüzünü kadife gibi kaplayan, gözle zor seçilen parmak biçimli çıkıntılar. Emilim yüzeyini kat kat artırır; her birinin içinde kan ve lenf damarı vardır. Modelde iç yüzeydeki halkalarla gösterilmiştir.",ton:.98,ic:1,et:[1.0,-3.5,0.3],g:function(){return boru(bos(0.43),function(t){return .15+.05*Math.sin(t*TUR*6*8*1.05)},false,8)}},
 {ad:"Kör bağırsak içeriği",ac:"Kör bağırsağı dolduran, ince bağırsakta sindirilemeden gelen lifli içerik. Burada ikinci kez mayalanır.",ton:"n2",ic:1,et:[2.4,1.25,0.47],g:function(){return elips([2.4,1.24,0.1],[1.4,0.36,0.36],12,20)}},
 {ad:"Dışkı",ac:"Düz bağırsakta biriken, suyu emilmiş ve kıvam almış içerik. Makattan atılmayı bekler.",ton:"n1",ic:1,et:[3.7,2.5,0.33],g:function(){return elips([3.7,2.44,0],[0.75,0.3,0.3],12,20)}}
 ]});})();
/* --- beyin --- */
/* Beyin — 3 boyutlu şematik model. Eksenler: -x ön (burun), +y yukarı, +z sol. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function iki(f){return birles([f(1),f(-1)])}
var YC=[-0.7,0.45,0.6],YR=[1.9,1.2,0.98];
function kivrim(s){var L=[elips([YC[0],YC[1],YC[2]*s],YR)],b,k;[0.35,0.85,1.35,1.85,2.35,2.8].forEach(function(b0,j){var P=[];for(k=0;k<=14;k++){var u=0.45+k/14*(Math.PI-0.9),bb=b0+0.13*Math.sin(u*6+j*1.7),f=0.985;P.push([YC[0]-YR[0]*f*Math.cos(u),YC[1]+YR[1]*f*Math.sin(u)*Math.cos(bb),(YC[2]+YR[2]*f*Math.sin(u)*Math.sin(bb))*s])}L.push(boru(P,0.13,false,8))});return birles(L)}
window.sg3Model("beyin",{ad:"Beyin ve kafatası",hedef:[-0.1,0.2,0],uzak:17,yaw:0.5,pitch:0.2,kesZ:0,
 not:"Başın sol yanından bakış: burun solda, ense sağda. Beyin kafatasının içindedir; görmek için Kesit düğmesine basın. Kesitte baş ortadan ikiye ayrılır; sol göz ve görme siniri yerinde bırakılmıştır.",
 parca:[
 {ad:"Kafatası kemiği",ac:"Beyni çepeçevre saran kemik kutu. Beyin bu kapalı kutunun içinde olduğu için şişerse genişleyecek yer bulamaz ve basınç altında kalır.",ton:"n2",kes:1,et:[1.6,2.36,-0.3],g:function(){return birles([elips([0.4,0.2,0],[3.5,2.3,2.3],24,36),boru([[-2.0,-0.2,0],[-3.4,-0.6,0],[-4.7,-1.0,0]],function(t){return 1.8-.7*t},false,28),iki(function(s){return boru([[1.5,1.7,1.4*s],[1.8,2.2,2.3*s],[1.65,2.8,2.95*s]],function(t){return .36-.28*t},false,12)})])}},
 {ad:"Büyük beyin",ac:"Beynin en büyük, kıvrımlı bölümü. Görme, işitme, koku ve dokunma burada algılanır; öğrenme, hafıza ve istemli hareket buradan yönetilir.",ton:.35,kes:1,et:[-1.6,1.25,-0.3],g:function(){return birles([kivrim(1),kivrim(-1)])}},
 {ad:"Beyincik",ac:"Büyük beynin arkasında, ince yapraklı küçük bölüm. Dengeyi ve hareketlerin uyumunu ayarlar. Zarar görürse hayvan sallanır, bacaklarını açarak durur, adımını ayarlayamaz.",ton:.68,et:[2.0,0.5,0.95],g:function(){var L=[elips([1.95,0.0,0],[0.85,0.8,1.15],18,26)],i;for(i=-3;i<=3;i++){var q=Math.sqrt(1-i*i/14.5);L.push(elips([1.95+i*0.22,0,0],[0.045,0.84*q,1.2*q],10,22))}return birles(L)}},
 {ad:"Beyin sapı",ac:"Beyni omuriliğe bağlayan gövde. Solunum, kalp atışı, yutma ve uyanıklık gibi yaşamsal işleri yönetir. Yüz, dil, göz ve kulağa giden sinirlerin çoğu buradan çıkar.",ton:.9,et:[0.9,-0.85,0.45],g:function(){return boru([[-1.0,-0.55,0],[0,-0.75,0],[1.2,-0.9,0],[2.4,-1.0,0],[3.0,-1.0,0]],function(t){return .5-.14*t},false,18)}},
 {ad:"Omurilik",ac:"Beyin sapının devamı; omurganın içindeki kanaldan kuyruğa doğru uzanır. Beyin ile vücut arasındaki ana kablodur; emirleri kaslara, duyuları beyne taşır.",ton:.15,et:[4.3,-0.95,0.3],g:function(){return boru([[3.0,-1.0,0],[3.8,-1.0,0],[4.6,-0.95,0]],0.3,false,16)}},
 {ad:"Görme sinirleri ve kavşağı",ac:"İki gözden gelen görme sinirlerinin beynin tabanında çaprazlaştığı yer. Buradan sonra görme yolları büyük beynin arka kısmına gider.",ton:.05,et:[-2.4,-0.7,0.83],g:function(){return iki(function(s){return boru([[-3.5,-0.45,-1.7*s],[-2.8,-0.6,-1.1*s],[-2.0,-0.8,-0.35*s],[-1.5,-0.88,0],[-1.0,-0.82,0.3*s]],0.12,false,10)})}},
 {ad:"Hipofiz bezi",ac:"Beynin tabanında, kemik bir yuvada asılı duran küçük bez. Büyümeyi, kızgınlık döngüsünü, sütün yapılmasını ve indirilmesini, doğumu yöneten hormonları salgılar ya da kana verir.",ton:1,et:[-0.55,-1.5,0.3],g:function(){return birles([elips([-0.55,-1.42,0],[0.32,0.24,0.27],10,16),boru([[-0.7,-0.9,0],[-0.6,-1.25,0]],0.07,false,8)])}},
 {ad:"Göz küreleri",ac:"Görme siniri gözü beyne bağlar. Modelde yönü göstermek için eklenmiştir: gözler önde, beyin onların arkasında ve üstündedir.",ton:"n1",et:[-3.6,-0.2,2.42],g:function(){return iki(function(s){return elips([-3.6,-0.4,1.85*s],[0.6,0.6,0.6],14,20)})}},
 {ad:"Beyin karıncıkları (sıvı boşlukları)",ac:"Beynin içindeki boşluklar. Beyni saran berrak sıvı burada üretilir, beynin ve omuriliğin çevresinde dolaşır ve kana geri emilir.",ton:"n1",ic:1,et:[-0.8,-0.05,0.08],g:function(){return birles([boru([[-1.7,0.15,-0.35],[-0.9,0.5,-0.4],[0,0.55,-0.45],[0.65,0.3,-0.5],[0.6,-0.05,-0.6]],function(t){return .19-.06*t},false,10),elips([-0.4,-0.02,0],[0.5,0.26,0.07],10,16)])}},
 {ad:"Yarımküreleri bağlayan köprü",ac:"Büyük beynin sağ ve sol yarımküresini birbirine bağlayan sinir lifi köprüsü. İki yarı bu yolla haberleşir.",ton:1,ic:1,et:[0.25,0.82,0.14],g:function(){return boru([[-1.5,0.4,0],[-0.95,0.82,0],[-0.2,0.93,0],[0.35,0.75,0],[0.5,0.45,0]],0.13,false,10)}},
 {ad:"Alın boşluğu (sinüs)",ac:"Sığırda beynin üstünde, alın kemiğinin içinde bulunan hava dolu boşluklar. Ergin hayvanda boynuzun içine kadar uzanır; bu yüzden beyin, alın yüzeyinden sanıldığından daha derindedir.",ton:"n1",ic:1,et:[-0.6,2.1,0.0],g:function(){return elips([-0.5,2.03,-0.75],[1.7,0.17,0.75],10,24)}}
 ]});})();
/* --- bobrek --- */
/* Böbrek ve idrar yolu — 3 boyutlu şematik model. Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var C=[-0.6,2.1,0],K=1.25;
function Y(x,y,z){return [C[0]+K*x,C[1]+K*y,C[2]+K*(z||0)]}
function E(x,y,z,r,a,b){return elips(Y(x,y,z),[r[0]*K,r[1]*K,r[2]*K],a,b)}
/* piramitler: [taban x,y, uç x,y] (böbrek merkezine göre) */
var PIR=[[-1.6,0.78,-1.15,0.02],[-0.8,0.98,-0.6,0.1],[0,1.03,0,0.12],[0.8,0.98,0.6,0.1],[1.6,0.78,1.15,0.02],[-2.15,-0.1,-1.5,-0.18],[2.15,-0.1,1.5,-0.18],[-1.3,-0.9,-0.95,-0.4],[1.25,-0.9,0.9,-0.4]];
window.sg3Model("bobrek",{ad:"Böbrek ve idrar yolu",hedef:[0.2,-0.1,0],uzak:16.5,yaw:0.35,pitch:0.2,kesZ:0.0,
 not:"Yandan bakış: böbrek üstte, idrar kesesi altta ve arkadadır. Kesit açılınca böbreğin açık renkli kabuğu, koyu piramitleri ve idrar toplama kadehleri görünür.",
 parca:[
  {ad:"Loplu dış yüz",ac:"Sığır böbreğinin yüzeyi düz değildir; derin oluklarla ayrılmış çok sayıda loptan oluşur. Bu görünüş sığırda olağandır, hastalık işareti değildir.",ton:.62,kes:1,et:[-0.6,4.03,-0.12],g:function(){
    var L=[E(0,0,0,[2.3,1.15,0.92],16,26)],X=[-2.05,-1.25,-0.42,0.42,1.25,2.05],i,k;
    for(i=0;i<X.length;i++){var s=Math.sqrt(1-Math.pow(X[i]/2.55,2)),n=(i===0||i===5)?5:7;for(k=0;k<n;k++){var a=(k+(i%2)*0.5)/n*2*Math.PI;
      L.push(E(X[i],1.0*s*Math.cos(a),0.78*s*Math.sin(a),[0.6,0.52,0.5],10,14))}}
    L.push(E(-2.5,0,0,[0.5,0.55,0.5],10,14));L.push(E(2.5,0,0,[0.5,0.55,0.5],10,14));return birles(L)}},
  {ad:"Dış kabuk (korteks)",ac:"Böbreğin dıştaki açık renkli tabakası. Kanı süzen çok küçük süzgeçler buradadır; idrarın ilk hali burada oluşur.",ton:.0,ic:1,et:[2.35,2.75,0.02],g:function(){return E(0,0,-0.04,[2.75,1.34,0.03],12,40)}},
  {ad:"İç kısım (piramitler)",ac:"Kabuğun altındaki koyu, çizgili, koni biçimli bölümler. İçlerindeki ince borucuklar suyu ve tuzu geri emerek idrarı koyulaştırır. Her lopun kendi piramidi vardır.",ton:1,ic:1,et:[-0.6,2.95,0.42],g:function(){
    return birles(PIR.map(function(p){return boru([Y(p[0],p[1]),Y((p[0]+p[2])/2,(p[1]+p[3])/2),Y(p[2],p[3])],function(t){return K*(0.37-0.26*t)},false,14)}))}},
  {ad:"İdrar toplama kadehleri",ac:"Her piramidin ucunu saran küçük hunilerdir. Damlayan idrarı toplar ve idrar borusuna aktarır. Sığırda bunların açıldığı geniş bir böbrek havuzu yoktur; kadehler doğrudan birleşir.",ton:"n1",ic:1,et:[0.1,1.85,0.14],g:function(){
    var L=PIR.map(function(p){var bx=p[2]*0.8,by=-0.2;return boru([Y(p[2]*1.03,p[3]+(p[3]>-0.2?0.05:-0.05)),Y((p[2]+bx)/2,(p[3]+by)/2),Y(bx,by)],function(t){return K*(0.18-0.1*t)},false,10)});
    L.push(boru([Y(-1.25,-0.2),Y(0,-0.2),Y(1.25,-0.2)],0.11,false,10));L.push(boru([Y(-0.1,-0.2),Y(-0.15,-0.6),Y(-0.2,-1.05)],0.13,false,10));return birles(L)}},
  {ad:"Böbrek atardamarı",ac:"Aorttan ayrılıp böbreğe temizlenecek kanı getiren damar. Kalbin pompaladığı kanın büyük bir bölümü sürekli böbreklerden geçer.",ton:.9,et:[-3.0,-0.7,0.6],g:function(){return boru([[-4.0,-1.4,0.4],[-3.0,-0.7,0.4],[-1.9,0.1,0.3],[-1.25,0.95,0.14]],0.2,false,14)}},
  {ad:"Böbrek toplardamarı",ac:"Süzülüp temizlenmiş kanı böbrekten alıp arka ana toplardamara götüren damar.",ton:"n2",et:[-2.6,-1.6,-0.08],g:function(){return boru([[-3.8,-2.4,-0.35],[-2.6,-1.6,-0.35],[-1.4,-0.5,-0.3],[-0.6,0.85,-0.15]],0.27,false,14)}},
  {ad:"İdrar borusu (üreter)",ac:"Her böbrekten bir tane çıkan ince, kaslı boru. Dalga dalga kasılarak idrarı idrar kesesine taşır; keseye eğik girdiği için idrar geri kaçmaz.",ton:.15,et:[0.2,-1.25,0.14],g:function(){return boru([[-0.85,0.85,0],[-0.75,0.1,0],[-0.4,-0.6,0],[0.2,-1.25,0],[1.0,-1.9,0],[1.9,-2.35,0.05],[2.3,-2.55,0.1]],0.14,false,12)}},
  {ad:"İdrar kesesi (mesane)",ac:"İdrarın biriktiği, esneyebilen kaslı torba. Doldukça karın boşluğuna doğru büyür; boşalırken duvarı kasılır.",ton:.42,kes:1,et:[2.1,-4.25,-0.08],g:function(){
    return boru([[0.9,-3.0,0],[1.8,-3.05,0],[2.7,-3.15,0],[3.4,-3.25,0],[3.9,-3.35,0]],function(t){return t<.5?1.15*Math.pow(Math.sin(Math.PI*(0.004+t*0.956)),0.5):0.2+0.95*Math.pow(Math.cos((t-.5)*Math.PI),1.3)},false,24)}},
  {ad:"İdrar kanalı (üretra)",ac:"İdrarı keseden dışarı taşıyan kanal. Dişide kısa ve geniştir, döl yolunun tabanına açılır; erkekte uzun ve dardır.",ton:.85,et:[4.3,-3.5,0.2],g:function(){return boru([[3.8,-3.33,0],[4.3,-3.5,0],[4.6,-3.85,0],[4.7,-4.3,0]],0.2,false,14)}}
 ]});
})();
/* --- deri --- */
/* Deri — eksenler: +y yukarı (deri yüzeyi üstte), kesit yüzü +z yönüne bakar. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function kutu(a,b){var P=[],N=[],I=[];function yuz(n,q){var k=P.length/3,j;for(j=0;j<4;j++){P.push(q[j][0],q[j][1],q[j][2]);N.push(n[0],n[1],n[2])}I.push(k,k+1,k+2,k,k+2,k+3)}
 var x0=a[0],y0=a[1],z0=a[2],x1=b[0],y1=b[1],z1=b[2];
 yuz([0,0,1],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]);yuz([0,0,-1],[[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]]);
 yuz([0,1,0],[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]]);yuz([0,-1,0],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]);
 yuz([1,0,0],[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]]);yuz([-1,0,0],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]);return {p:P,n:N,i:I}}
var KZ=0.5,ZK=KZ-0.01,X0=-3.5,X1=3.5;
/* katman: tam blok + kesit yüzünü dolu gösteren arka blok */
function katman(y0,y1){return birles([kutu([X0,y0,-2],[X1,y1,2]),kutu([X0,y0,-2],[X1,y1,ZK])])}
var KOK=[-1.55,0.75,2.55];           /* kesit yüzündeki kıl köklerinin x konumu */
function kil(x,z,u){return boru([[x-0.05,-0.45,z],[x+0.22,0.5,z],[x+0.5,1.5,z],[x+0.85,2.5,z],[x+1.1,2.5+u,z]],function(t){return 0.075*(1-0.75*t*t)},false,8)}
window.sg3Model("deri",{ad:"Derinin katmanları",hedef:[0,0,0],uzak:14.5,yaw:0.42,pitch:0.3,kesZ:KZ,
 not:"Bir deri parçasına yandan-üstten bakış: üstte kıllı yüzey, altta sırasıyla alt deri, yağ dokusu ve kas. Kesit, bloğun ön kısmını açar; kıl kökleri, bezler ve damarlar kesit yüzünde görünür.",
 parca:[
  {ad:"Üst deri",ac:"Derinin en dıştaki ince tabakası. Üstü ölü, sertleşmiş hücrelerden oluşur ve su geçirmez bir örtü gibi mikrobu, suyu ve güneşi dışarıda tutar. İçinde kan damarı yoktur.",ton:.8,kes:1,et:[3.52,1.33,-0.6],g:function(){return katman(1.15,1.5)}},
  {ad:"Alt deri",ac:"Derinin kalın ve sağlam ana tabakası; işlenince kösele olan kısım. Kan damarları, sinirler, kıl kökleri ve bezler buradadır.",ton:.3,kes:1,et:[3.52,0.1,-0.6],g:function(){return katman(-1.1,1.15)}},
  {ad:"Deri altı yağ dokusu",ac:"Deriyi alttaki kasa gevşekçe bağlayan yağlı tabaka. Isıyı tutar, darbeyi yumuşatır ve enerji deposudur. Derinin el ile kaldırılabilmesi bu gevşek tabaka sayesindedir.",ton:0,kes:1,et:[3.52,-1.7,-0.6],g:function(){return katman(-2.3,-1.1)}},
  {ad:"Kas",ac:"Derinin ve yağ tabakasının altındaki et. Deri, aradaki yağlı tabaka sayesinde kasın üzerinde gevşekçe kayar.",ton:1,kes:1,et:[3.52,-2.75,-0.6],g:function(){return katman(-3.1,-2.3)}},
  {ad:"Kıl",ac:"Kıl, alt derinin içine gömülü bir kesecikten (kıl kökü) çıkar ve dipteki soğandan uzar. Kıl örtüsü soğuktan, güneşten, yağmurdan ve sinekten korur.",ton:"n1",kes:1,kz:KZ+0.3,et:[1.95,2.75,0.5],g:function(){var L=[],i;KOK.forEach(function(x,i){L.push(kil(x,KZ,0.9+0.1*i))});
    [[-2.9,-1.3],[-1.2,-1.4],[0.4,-1.2],[2.0,-1.45],[-2.2,-0.4],[-0.3,-0.5],[1.4,-0.35],[-2.6,1.35],[-0.9,1.25],[0.7,1.4],[2.2,1.3]].forEach(function(q,i){L.push(kil(q[0],q[1],0.75+0.07*(i%4)))});return birles(L)}},
  {ad:"Kene (ısırık derinliği)",ac:"Kene ağız parçalarını üst deriden geçirip alt deriye saplar ve oradaki ince damarlardan sızan kanı emer. Kan emen sinekler de aynı derinliğe ulaşır; kan paraziti hastalıkları bu yolla bulaşır.",ton:"n2",et:[-3.0,2.12,0.5],g:function(){var L=[elips([-2.95,1.8,KZ],[0.48,0.3,0.4],12,18),elips([-2.47,1.66,KZ],[0.14,0.11,0.13],8,12),boru([[-2.42,1.62,KZ],[-2.33,1.2,KZ],[-2.27,0.72,KZ]],function(t){return 0.06-0.03*t},false,8)],i;
    for(i=0;i<4;i++)[1,-1].forEach(function(s){L.push(boru([[-2.75+i*0.13,1.72,KZ+s*0.3],[-2.6+i*0.2-0.25,1.8,KZ+s*0.55],[-2.55+i*0.22-0.3,1.5,KZ+s*0.68]],0.03,false,6))});return birles(L)}},
  {ad:"Kıl kökü",ac:"Kılın alt derinin içine gömülü olduğu kesecik. Kıl, bu keseciğin dibindeki soğandan uzar; yağ bezi ve ter bezinin kanalı buraya açılır.",ton:.95,ic:1,et:[1.02,0.35,0.68],g:function(){return birles(KOK.map(function(x){return boru([[x-0.09,-0.6,KZ],[x+0.03,-0.2,KZ],[x+0.22,0.5,KZ],[x+0.47,1.4,KZ]],function(t){return t<0.3?0.14+0.12*Math.sin(Math.PI*t/0.3):0.14},false,12)}))}},
  {ad:"Yağ bezi",ac:"Kıl köküne açılan küçük bez. Salgıladığı yağ kılı ve deriyi yumuşak, parlak ve su itici tutar.",ton:.12,ic:1,et:[1.5,0.72,0.72],g:function(){return birles(KOK.map(function(x){return birles([elips([x+0.56,0.62,KZ],[0.2,0.26,0.2],10,14),elips([x+0.44,0.85,KZ],[0.14,0.14,0.14],8,12)])}))}},
  {ad:"Ter bezi",ac:"Alt derinin derininde kıvrılmış bir boru. Sığırda her kıl kökünün yanında bir ter bezi bulunur ve kanalı kıl kökünün ağzına açılır. Terin buharlaşması vücudu serinletir.",ton:"n1",ic:1,et:[0.05,-0.45,0.72],g:function(){return birles(KOK.map(function(x){var P=[],i,c=[x-0.68,-0.42];for(i=0;i<=14;i++){var a=i*0.95,r=0.09+0.017*i;P.push([c[0]+r*Math.cos(a),c[1]+r*0.85*Math.sin(a),KZ+0.04*Math.sin(i*1.7)])}
    P.push([x-0.5,0.15,KZ],[x-0.12,0.75,KZ],[x+0.22,1.15,KZ]);return boru(P,0.055,false,8)}))}},
  {ad:"Kıl dikleştiren kas",ac:"Kıl kökünü üst deriye bağlayan incecik kas. Soğukta ya da korkuda kasılır, kılı dikleştirir; kabaran kıl örtüsü daha çok hava tutar ve ısıyı korur.",ton:.7,ic:1,et:[1.55,0.25,0.62],g:function(){return birles(KOK.map(function(x){return boru([[x+0.1,-0.1,KZ],[x+0.6,0.25,KZ],[x+1.05,0.75,KZ],[x+1.3,1.12,KZ]],0.065,false,8)}))}},
  {ad:"Kan damarları",ac:"Alt deride ve deri altında ağ yapan damarlar. Deriyi besler; sıcakta genişleyip ısı atar, soğukta daralıp ısıyı içeride tutar.",ton:1,ic:1,et:[-0.4,-1.0,0.66],g:function(){function yatay(y,r,f){var P=[],i;for(i=0;i<=10;i++)P.push([X0+0.05+i*0.69,y+0.09*Math.sin(i*1.3+f),KZ]);return boru(P,r,false,10)}
    var L=[yatay(-0.98,0.09,0),yatay(-1.85,0.12,2)];[-2.25,-0.35,1.9,3.2].forEach(function(x,i){L.push(boru([[x-0.15,-1.85,KZ],[x-0.05,-1.4,KZ],[x,-0.98,KZ]],0.07,false,8));L.push(boru([[x,-0.98,KZ],[x+0.06,-0.3,KZ],[x-0.04,0.35,KZ],[x+0.05,0.82,KZ]],function(t){return 0.06-0.025*t},false,8))});return birles(L)}},
  {ad:"Sinir ucu",ac:"Dokunma, basınç, sıcak-soğuk ve ağrıyı algılayan uçlar. Sineği kovmak için deriyi titretme, kaşınma ve ağrıdan kaçınma bu uçlarla başlar.",ton:0,ic:1,et:[0.32,1.0,0.68],g:function(){function s(x){return birles([boru([[x+0.5,-1.5,KZ],[x+0.3,-0.9,KZ],[x+0.32,-0.2,KZ],[x+0.1,0.4,KZ],[x,0.9,KZ]],0.05,false,8),elips([x,0.95,KZ],[0.13,0.13,0.13],8,12)])}return birles([s(0.3),s(-3.05)])}}
 ]});
})();
/* --- eklem --- */
/* Eklem — eksenler: +y yukarı (üst kemik üstte), kesit düzlemi z=0; kas ve kirişi solda. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function duz(g,zm){var P=g.p.slice(),N=g.n.slice(),i;for(i=0;i<P.length;i+=3)if(P[i+2]>zm){P[i+2]=zm;N[i]=0;N[i+1]=0;N[i+2]=1}return {p:P,n:N,i:g.i}}
function dolu(g,zk,d){return birles([g,duz(g,zk-(d||0.01))])}
function sm(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function ust(k){return birles([boru([[0,4.7,0],[0,3.4,0],[0,2.1,0],[0,0.95,0]],function(t){return k*(0.55+0.12*(1-sm(t/.12))+0.5*sm((t-.66)/.34))},false,22),elips([0,0.82,0],[1.2*k,0.66*k,1.02*k],16,26)])}
function alt(k){return birles([boru([[0,-0.78,0],[0,-2.0,0],[0,-3.4,0],[0,-4.7,0]],function(t){return k*(0.5+0.62*(1-sm(t/.3))+0.1*sm((t-.88)/.12))},false,22),elips([0,-0.74,0],[1.22*k,0.32*k,1.02*k],12,26)])}
window.sg3Model("eklem",{ad:"Eklemin yapısı",hedef:[-0.2,0,0],uzak:12.5,yaw:0.45,pitch:0.15,kesZ:0,
 not:"Önden bakış: üst kemik üstte, alt kemik altta, eklem ortada; kas ve kirişi soldadır. Kesit, eklemi ve kemikleri ortadan açar.",
 parca:[
  {ad:"Üst kemik",ac:"Eklemi oluşturan iki kemikten üstteki. Ucu genişleyerek eklem yüzeyini oluşturur; boru biçimli gövdesinin içinde kemik iliği bulunur.",ton:"n1",kes:1,kz:0.03,et:[0.46,3.9,0.03],g:function(){return dolu(ust(1),0.03,0.004)}},
  {ad:"Alt kemik",ac:"Eklemi oluşturan iki kemikten alttaki. Üst kemiğin ucu bunun genişlemiş ucuna oturur; aradaki kıkırdak ve sıvı sayesinde sürtünmeden kayarlar.",ton:"n2",kes:1,kz:0.03,et:[0.42,-3.7,0.03],g:function(){return dolu(alt(1),0.03,0.004)}},
  {ad:"Eklem kapsülü",ac:"Eklemi dıştan torba gibi saran sağlam kılıf. Kemik uçlarını bir arada tutar ve eklem sıvısının dışarı sızmasını önler.",ton:.35,kes:1,et:[-1.07,-1.03,-0.01],g:function(){return dolu(elips([0,0.05,0],[1.58,1.6,1.42]),0)}},
  {ad:"Yan bağlar",ac:"Kemiği kemiğe bağlayan sert, az esneyen şeritler. Eklemin yanlara açılmasını ve ters yöne bükülmesini engeller.",ton:.75,et:[1.85,0.1,0.1],g:function(){function b(s){return boru([[1.05*s,1.75,0],[1.5*s,1.1,0],[1.72*s,0.1,0],[1.5*s,-0.9,0],[1.02*s,-1.5,0]],0.14,false,10)}return birles([b(1),b(-1)])}},
  {ad:"Kas",ac:"Kasılıp kısalarak hareketi üreten et. Kendisi eklemin üstünde durur, gücünü kirişiyle karşı kemiğe aktarır.",ton:.6,et:[-2.3,3.2,0.45],g:function(){return boru([[-1.2,4.7,0],[-1.75,3.9,0],[-2.0,3.0,0],[-1.95,2.2,0],[-1.8,1.7,0]],function(t){return 0.14+0.62*Math.pow(Math.sin(Math.PI*t),0.8)},false,22)}},
  {ad:"Kiriş (tendon)",ac:"Kası kemiğe bağlayan ip gibi sağlam bölüm. Kas kasıldığında kirişi çeker, kiriş de kemiği oynatır; eklem böyle bükülür ya da açılır.",ton:.05,et:[-2.28,0.1,0.05],g:function(){return boru([[-1.8,1.75,0],[-2.1,0.9,0],[-2.15,0,0],[-1.98,-0.9,0],[-1.55,-1.65,0],[-1.0,-2.15,0],[-0.58,-2.45,0]],0.12,false,10)}},
  {ad:"Kemik uçlarının içi",ac:"Eklemi oluşturan kemiklerin genişlemiş uçlarının içi sünger gibi gözeneklidir; bu yapı hem hafiftir hem de darbeyi yayar.",ton:.4,ic:1,et:[0.45,0.9,0.06],g:function(){return duz(birles([elips([0,0.95,0],[1.05,0.62,0.9],14,24),elips([0,-0.95,0],[1.02,0.4,0.9],12,24)]),0.04)}},
  {ad:"Eklem kıkırdağı",ac:"Kemik uçlarını kaplayan kaygan, parlak ve esnek tabaka. Kemiklerin birbirine sürtünmeden kaymasını sağlar. Damarı ve siniri yoktur; bu yüzden aşınınca kendini çok zor onarır.",ton:0,ic:1,et:[-0.5,0.11,0.03],g:function(){return duz(birles([elips([0,0.72,0],[1.2,0.78,1.0],16,26),elips([0,-0.68,0],[1.22,0.46,1.0],12,26)]),0.012)}},
  {ad:"Eklem boşluğu ve sıvısı",ac:"İki kıkırdak arasındaki dar aralık ve onu dolduran yumurta akı kıvamındaki berrak sıvı. Eklemi yağlar ve kıkırdağı besler.",ton:.7,ic:1,et:[1.32,-0.14,0.02],g:function(){return duz(elips([0,-0.1,0],[1.42,0.55,1.26],14,26),0.006)}},
  {ad:"İç zar",ac:"Kapsülün iç yüzünü döşeyen ince, damarlı zar. Eklem sıvısını bu zar üretir. İltihaplanınca fazla sıvı yapar ve eklem şişer.",ton:1,ic:1,et:[-1.27,0.5,0.01],g:function(){return duz(elips([0,0.05,0],[1.42,1.44,1.3]),0)}},
  {ad:"Kemik iliği",ac:"Kemiğin iç boşluğunu dolduran yumuşak doku. Kan hücreleri burada üretilir. Genç hayvanda kırmızıdır, yaşla birlikte uzun kemiklerin gövdesinde yağlı sarı iliğe döner.",ton:.85,ic:1,et:[0,2.9,0.07],g:function(){return duz(birles([boru([[0,4.3,0],[0,3.4,0],[0,2.6,0],[0,1.95,0]],0.34,false,16),boru([[0,-1.7,0],[0,-2.6,0],[0,-3.5,0],[0,-4.3,0]],0.31,false,16)]),0.05)}},
  {ad:"Büyüme kıkırdağı (buzağıda)",ac:"Genç hayvanda kemik ucu ile gövdesi arasındaki kıkırdak şerit. Kemik buradan uzar. Hayvan erginleşince kemikleşip kapanır ve boy uzaması durur.",ton:0,ic:1,et:[0.55,1.62,0.08],g:function(){return duz(birles([elips([0,1.6,0],[0.86,0.07,0.8],8,22),elips([0,-1.4,0],[0.86,0.07,0.8],8,22)]),0.06)}}
 ]});
})();
/* --- gobek --- */
/* Göbek (yeni doğan buzağı) — 3 boyutlu şematik model. Eksenler: -x ön, +y yukarı, +z sol. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function iki(f){return birles([f(1),f(-1)])}
window.sg3Model("gobek",{ad:"Göbek ve bağlantıları (buzağı)",hedef:[0.25,-0.7,0],uzak:17.5,yaw:0.45,pitch:0.1,kesZ:0,
 not:"Buzağının sol yanından bakış: baş taraf solda. Alttaki gri levha karın duvarı, ondan aşağı sarkan parça göbek kordonudur; öndeki koyu organ karaciğer, arkadaki kese idrar kesesidir.",
 parca:[
 {ad:"Göbek kordonu ve kılıfı",ac:"Ana karnında buzağıyı eşe (plasentaya) bağlayan kordonun doğumdan sonra kalan parçası. Dışı ince bir kılıfla sarılıdır, içinden damarlar ve urakus geçer. Sağlıklı buzağıda günler içinde kuruyup büzülür.",ton:.32,kes:1,et:[0.1,-3.2,0.4],g:function(){return boru([[0,-1.85,0],[0,-2.6,0],[0.08,-3.3,0],[0.2,-3.95,0]],function(t){return .46-.2*t},false,20)}},
 {ad:"Göbek halkası",ac:"Karın duvarında kordonun geçtiği açıklık. Doğumdan sonra daralıp kapanır. Kapanmazsa buradan karın içi dışarı fıtıklaşır (göbek fıtığı).",ton:.62,et:[0.45,-1.8,0.45],g:function(){var P=[],k;for(k=0;k<12;k++){var a=k/12*2*Math.PI;P.push([0.6*Math.cos(a),-2.0,0.6*Math.sin(a)])}return boru(P,0.17,true,12)}},
 {ad:"Göbek toplardamarı",ac:"Göbekten öne ve yukarı, karaciğere giden damar. Ana karnında anneden gelen temiz, besinli kanı buzağıya taşır. Kordonda iki tanedir, karın içinde tek damar olarak karaciğere ulaşır.",ton:.08,et:[-1.3,-1.1,0.22],g:function(){return boru([[-0.12,-2.0,0],[-0.5,-1.62,0],[-1.3,-1.25,0],[-2.1,-0.8,0.1],[-2.8,-0.3,0.3]],0.19,false,14)}},
 {ad:"Karaciğer",ac:"Göbek toplardamarının ulaştığı organ. Bu yüzden toplardamar boyunca ilerleyen göbek iltihabı karaciğerde apse yapabilir.",ton:.88,et:[-3.4,0.7,1.75],g:function(){return birles([elips([-3.5,0.3,-0.2],[1.15,1.5,1.95]),elips([-3.05,-0.35,0.95],[0.95,0.95,0.9],16,24)])}},
 {ad:"Göbek atardamarları",ac:"Göbekten geriye, idrar kesesinin iki yanından geçerek giden iki damar. Ana karnında buzağının kirli kanını eşe geri götürür. Doğumda kopunca karın içine doğru geri çekilir.",ton:.72,et:[2.0,-1.2,1.05],g:function(){return iki(function(s){return boru([[0.12,-2.0,0.12*s],[0.6,-1.7,0.42*s],[1.5,-1.42,0.82*s],[2.7,-1.0,0.95*s],[3.4,-0.4,0.82*s],[3.85,0.4,0.68*s],[4.0,1.0,0.55*s]],0.12,false,12)})}},
 {ad:"İdrar kesesi",ac:"İdrarın biriktiği torba. Göbek atardamarları iki yanından geçer, urakus da tepesine bağlanır; yani göbekle doğrudan komşudur.",ton:.42,kes:1,et:[2.0,-0.42,0.25],g:function(){return boru([[1.3,-1.27,0],[1.9,-1.1,0],[2.7,-0.9,0],[3.3,-0.75,0],[3.75,-0.7,0],[4.1,-0.75,0]],function(t){return t<.72?.1+.62*Math.pow(Math.sin(Math.min(1,t/.72)*Math.PI),.6):.16},false,22)}},
 {ad:"Urakus",ac:"İdrar kesesinin tepesini göbeğe bağlayan ince boru. Ana karnında yavrunun idrarını dışarıdaki keseye akıtır. Doğumdan sonra kapanması gerekir.",ton:"n1",et:[0.75,-1.45,0.12],g:function(){return boru([[0.08,-2.0,0],[0.42,-1.66,0],[0.9,-1.4,0],[1.38,-1.25,0]],0.09,false,10)}},
 {ad:"Ana atardamar ve iç kalça atardamarları",ac:"Sırt boyunca uzanan ana atardamarın arka ucundaki dallar. Göbek atardamarları bu dallardan çıkar; yani göbek, vücudun ana damar yoluna doğrudan bağlıdır.",ton:1,et:[0.5,2.2,0.32],g:function(){return birles([boru([[-4.4,2.05,0],[0,2.2,0],[2.8,2.1,0]],0.3,false,16),iki(function(s){return boru([[2.7,2.1,0],[3.45,1.72,0.3*s],[4.0,1.0,0.55*s],[4.25,0.45,0.62*s]],0.17,false,12)})])}},
 {ad:"Karın duvarı",ac:"Deri, kas ve zardan oluşan karın örtüsü. Göbek halkası bu duvarın ortasındaki doğal zayıf noktadır.",ton:"n2",kes:1,et:[-2.2,-1.85,1.2],g:function(){return birles([elips([0,-2.05,0],[3.0,0.09,2.0],10,36),dondur(elips([-3.2,-2.05,0],[1.8,0.09,1.85],10,32),[0,0,-0.3],[-2.2,-2.05,0]),dondur(elips([3.0,-2.05,0],[1.7,0.09,1.85],10,32),[0,0,0.3],[2.2,-2.05,0])])}},
 {ad:"Kordonun içindeki damarlar ve urakus",ac:"Kordonun içinden iki toplardamar, iki atardamar ve urakus geçer. Bunların tümü göbek halkasından karın içine girer ve orada yolları ayrılır.",ton:.95,ic:1,et:[0.05,-2.7,0.2],g:function(){var L=[];[[-0.17,0.1],[-0.17,-0.1],[0.15,0.13],[0.15,-0.13],[0,0]].forEach(function(q,i){L.push(boru([[q[0],-1.95,q[1]],[q[0]*.9,-2.6,q[1]*.9],[q[0]*.7+0.08,-3.3,q[1]*.7],[q[0]*.5+0.19,-3.8,q[1]*.5]],i<2?0.075:i<4?0.055:0.04,false,8))});return birles(L)}},
 {ad:"İdrar",ac:"İdrar kesesinde biriken idrar. Urakus kapanmazsa bu idrar göbekten damlar ve göbek sürekli ıslak kalır.",ton:"n1",ic:1,et:[3.1,-0.6,0.3],g:function(){return elips([2.7,-0.88,0],[0.9,0.45,0.48],12,20)}}
 ]});})();
/* --- goz --- */
/* Göz — eksenler: +x gözün önü (saydam tabaka), -x arka (görme siniri), +y yukarı, -z burun tarafı (iç köşe), +z dış taraf. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function bic(g,f){var P=[],i;for(i=0;i<g.p.length;i+=3){var q=f(g.p[i],g.p[i+1],g.p[i+2]);P.push(q[0],q[1],q[2])}return {p:P,n:g.n.slice(),i:g.i}}
function duz(g,zm){var P=g.p.slice(),N=g.n.slice(),i;for(i=0;i<P.length;i+=3)if(P[i+2]>zm){P[i+2]=zm;N[i]=0;N[i+1]=0;N[i+2]=1}return {p:P,n:N,i:g.i}}
function dolu(g,zk,d){return birles([g,duz(g,zk-(d||0.01))])}
function onKes(g,xm){return bic(g,function(x,y,z){return [x>xm?xm:x,y,z]})}
/* x ekseni çevresinde küre yaması: t = öne göre açı, f = yukarıdan (+y) +z'ye doğru açı */
function yama(R,t0,t1,f0,f1,nt,nf){var P=[],N=[],I=[],i,j;for(i=0;i<=nt;i++){var t=t0+(t1-t0)*i/nt;for(j=0;j<=nf;j++){var f=f0+(f1-f0)*j/nf,n=[Math.cos(t),Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f)];P.push(R*n[0],R*n[1],R*n[2]);N.push(n[0],n[1],n[2])}}
 for(i=0;i<nt;i++)for(j=0;j<nf;j++){var a=i*(nf+1)+j,b=a+nf+1;I.push(a,b,a+1,b,b+1,a+1)}return {p:P,n:N,i:I}}
/* göz kapağı: saydam tabakanın çevresinde kuşak; iç köşede (-z) açıklık daha geniştir */
function kapak(R,f0,f1){function k(R){var g=yama(R,0,1,f0,f1,10,36),P=[],N=[],i;for(i=0;i<g.p.length;i+=3){var u=Math.acos(Math.max(-1,Math.min(1,g.p[i]/R))),f=Math.atan2(g.p[i+2],g.p[i+1]),s=Math.max(0,-Math.sin(f)),t0=0.72+0.3*s*s*s,t=t0+(1.28-t0)*u;P.push(R*Math.cos(t),R*Math.sin(t)*Math.cos(f),R*Math.sin(t)*Math.sin(f));N.push(Math.cos(t),Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f))}return {p:P,n:N,i:g.i}}return birles([k(R),k(R+0.12)])}
var CX=1.45,CR=1.6,CA=1.22;   /* saydam tabaka kubbesi: merkez, yarıçap, açıklık */
function kub(a,f){return [CX+CR*Math.cos(a),CR*Math.sin(a)*Math.cos(f),CR*Math.sin(a)*Math.sin(f)]}
window.sg3Model("goz",{ad:"Gözün yapısı",hedef:[-0.7,0,0],uzak:13,yaw:0.7,pitch:0.15,kesZ:0,
 not:"Göze önden-yandan bakış: saydam tabaka sağda öndedir, görme siniri arkaya (sola) uzanır; üçüncü göz kapağı arka taraftaki iç köşede, gözyaşı bezi size yakın olan dış tarafta üsttedir; modeli çevirince görünürler. Kesit, göz küresini ortadan açar.",
 parca:[
  {ad:"Göz akı (sklera)",ac:"Göz küresini saran beyaz, sert dış kılıf. Göze biçimini verir ve içini korur; gözü oynatan kaslar buna yapışır.",ton:"n1",kes:1,et:[-1.75,1.76,-0.3],g:function(){return onKes(elips([0,0,0],[2.5,2.5,2.5],26,36),1.9)}},
  {ad:"Saydam tabaka (kornea)",ac:"Gözün önündeki cam gibi saydam pencere. Işık buradan girer. Damarı yoktur, gözyaşıyla beslenir ve çok hassastır; zedelenince mavi-beyaz bulanır.",ton:.1,kes:1,et:[3.08,0,-0.05],g:function(){var L=[],i,j,P;for(i=0;i<8;i++){P=[];for(j=0;j<=6;j++)P.push(kub(CA*j/6,i/8*2*Math.PI));L.push(boru(P,0.022,false,6))}
    [CA,CA*0.66,CA*0.33].forEach(function(a,k){P=[];for(j=0;j<16;j++)P.push(kub(a,j/16*2*Math.PI));L.push(boru(P,k?0.022:0.07,true,6))});return birles(L)}},
  {ad:"İris",ac:"İris, gözün renkli perdesidir. Ortasındaki açıklığı (göz bebeği) ışık çokken daraltır, karanlıkta genişletir.",ton:.95,kes:1,et:[2.1,1.1,-0.05],g:function(){return dolu(elips([2.0,0,0],[0.09,1.5,1.5],10,32),0,0.02)}},
  {ad:"Göz bebeği",ac:"İrisin ortasındaki açıklık; ışık buradan merceğe geçer. Sığırda göz bebeği yatay ovaldir.",ton:"n2",kes:1,et:[2.14,0,-0.3],g:function(){return dolu(elips([2.06,0,0],[0.07,0.48,0.9],10,28),0,0.015)}},
  {ad:"Göz kapakları",ac:"Gözü önden örten, açılıp kapanan üst ve alt kapak. İç yüzlerini ve göz akının ön kısmını ince, nemli, pembe bir zar (konjunktiva) örter; bu zarın rengi hayvanın kan durumu hakkında bilgi verir.",ton:.3,kes:1,et:[1.75,2.0,-0.3],g:function(){return birles([kapak(2.6,-1.52,1.52),kapak(2.6,Math.PI-1.52,Math.PI+1.52)])}},
  {ad:"Üçüncü göz kapağı",ac:"Gözün burun tarafındaki iç köşesinde duran, içinde kıkırdak bulunan pembe perde. Göz geri çekilince gözün üstüne kayar; gözü siler, gözyaşını yayar ve korur.",ton:.8,et:[1.85,0,-1.8],g:function(){return birles([yama(2.57,0.66,1.08,-Math.PI/2-0.62,-Math.PI/2+0.62,8,16),yama(2.53,0.66,1.08,-Math.PI/2-0.62,-Math.PI/2+0.62,8,16)])}},
  {ad:"Gözyaşı bezi",ac:"Gözün üst-dış tarafında, kemik çukurun içinde duran bez. Gözyaşını üretir; gözyaşı gözü yıkar, nemli tutar ve mikropla savaşan maddeler taşır.",ton:.65,et:[0.5,2.9,1.35],g:function(){return dondur(elips([0.5,2.4,1.3],[0.85,0.38,0.62],14,20),[-0.45,0,-0.2],[0.5,2.4,1.3])}},
  {ad:"Göz kasları",ac:"Göz akına yapışan ve gözü oynatan ince kaslar. Göz küresinin çevresinden arkaya doğru uzanırlar.",ton:.75,kes:1,kz:0.6,et:[-2.6,1.9,0],g:function(){function k(f){var c=Math.cos(f),s=Math.sin(f);return boru([[0.9,2.42*c,2.42*s],[-0.2,2.62*c,2.62*s],[-1.5,2.2*c,2.2*s],[-2.8,1.35*c,1.35*s],[-4.3,0.55*c,0.55*s]],function(t){return 0.12+0.16*Math.sin(Math.PI*t)},false,12)}
    return birles([k(0),k(Math.PI),k(Math.PI/2),k(-Math.PI/2)])}},
  {ad:"Görme siniri",ac:"Ağ tabakadan çıkan sinyalleri beyne taşıyan kalın sinir. Göz küresinin arkasından çıkar ve kemik bir kanaldan geçerek beyne ulaşır.",ton:.2,et:[-4.6,-0.1,0.4],g:function(){return boru([[-2.3,-0.25,0],[-3.2,-0.3,0],[-4.2,-0.4,0],[-5.2,-0.45,0]],0.36,false,16)}},
  {ad:"Mercek",ac:"Göz bebeğinin arkasındaki saydam, esnek mercek. Işığı ağ tabakanın üzerine odaklar. Bulanması (perde inmesi) görmeyi azaltır.",ton:"n2",ic:1,et:[1.35,0,0.05],g:function(){return duz(elips([1.38,0,0],[0.48,0.98,0.98],14,24),0.03)}},
  {ad:"Ağ tabaka (retina)",ac:"Göz küresinin iç yüzünü döşeyen, ışığı algılayan sinir tabakası. Görüntüyü sinir sinyaline çevirir. Arkasındaki parlak yansıtıcı tabaka sayesinde sığır loş ışıkta iyi görür ve gözü karanlıkta parlar.",ton:.9,ic:1,et:[-1.6,-1.63,0.02],g:function(){return duz(onKes(elips([0,0,0],[2.36,2.36,2.36],24,36),1.0),0)}},
  {ad:"Camsı cisim",ac:"Merceğin arkasında göz küresinin içini dolduran saydam, pelte kıvamında dolgu. Işık bunun içinden geçerek ağ tabakaya ulaşır.",ton:.3,ic:1,et:[-0.5,0.2,0.03],g:function(){return duz(onKes(elips([0,0,0],[2.14,2.14,2.14],24,36),1.02),0.012)}}
 ]});
})();
/* --- kalp --- */
/* Kalp — 3 boyutlu şematik model. Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function kese(a){return function(t){return 0.05+a*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,t))),0.55)}}
window.sg3Model("kalp",{ad:"Kalp",hedef:[0.1,0.5,0],uzak:14,yaw:0.42,pitch:0.2,kesZ:0.02,
 not:"Hayvanın sol yanından bakış: baş solda kalır, kalbin sivri ucu aşağıdadır. Gri yerler kirli kanı, pembe yerler temiz kanı taşır. Kesit açılınca dört odacık görünür.",
 parca:[
  {ad:"Kalp kası (karıncık duvarı)",ac:"Kalbin asıl pompalayan kaslı gövdesi. Sol karıncık tarafında duvar en kalın ve en güçlüdür; kalbin sivri ucunu da o oluşturur. Sağ karıncık tarafında duvar belirgin biçimde incedir.",ton:.55,kes:1,et:[2.2,-0.5,-0.05],g:function(){
    return boru([[-0.1,1.3,0],[0,0.3,0],[0.2,-1.2,0],[0.45,-2.6,0],[0.6,-3.4,0]],function(t){if(t<.15)return 1.75+0.4*Math.sin(t/.15*Math.PI/2);var u=(t-.15)/.85;return 2.15*Math.pow(Math.cos(u*Math.PI/2),0.7)},false,30)}},
  {ad:"Kulakçıklar (dış yüz)",ac:"Kalbin üst kısmındaki ince duvarlı iki odacığın dış yüzü. Öndeki sağ kulakçık vücuttan dönen kanı, arkadaki sol kulakçık akciğerden dönen kanı toplar.",ton:.3,kes:1,et:[-2.42,1.5,-0.05],g:function(){
    return birles([elips([-1.2,1.75,-0.1],[1.2,0.95,1.35]),elips([1.25,1.7,0],[1.15,0.9,1.3])])}},
  {ad:"Ana atardamar (aort)",ac:"Sol karıncıktan çıkan, vücudun en kalın atardamarı. Temiz kanı başa, bacaklara, işkembeye, memeye, bütün organlara dağıtır.",ton:.85,et:[1.9,4.5,0.1],g:function(){
    return birles([boru([[0.3,1.2,-0.05],[0.22,2.6,-0.05],[0.7,3.6,-0.05],[1.8,4.05,-0.05],[3.5,4.0,-0.05]],0.43,false,20),boru([[0.45,3.4,-0.05],[-0.5,4.15,-0.05],[-1.9,4.4,-0.05]],0.25,false,14)])}},
  {ad:"Akciğer atardamarı",ac:"Sağ karıncıktan çıkıp iki akciğere dallanan damar. Atardamar olduğu halde içinde kirli kan taşır; kan akciğerde temizlenir.",ton:"n1",kes:1,et:[1.55,3.27,-0.3],g:function(){
    return birles([boru([[-0.85,0.9,0.75],[-0.95,2.1,0.95],[-0.45,2.85,0.95],[0.6,3.0,0.75],[1.35,2.95,0.3]],0.36,false,18),boru([[1.2,2.95,0.4],[1.9,2.95,1.1],[2.6,2.8,1.7]],0.24,false,14),boru([[1.2,2.95,0.3],[1.8,2.95,-0.7],[2.5,2.8,-1.6]],0.24,false,14)])}},
  {ad:"Ana toplardamarlar",ac:"Biri baş ve ön taraftan, diğeri karın ve arka taraftan gelen iki kalın toplardamar. Vücudun kirli kanını sağ kulakçığa boşaltırlar.",ton:"n2",et:[-2.9,3.05,-0.5],g:function(){
    return birles([boru([[-3.4,2.7,-0.5],[-2.3,2.4,-0.5],[-1.5,2.0,-0.4]],0.4,false,18),boru([[3.6,1.0,-1.5],[2.2,1.25,-1.55],[0.6,1.55,-1.4],[-0.7,1.8,-0.9]],0.4,false,18)])}},
  {ad:"Akciğer toplardamarları",ac:"Akciğerde oksijen almış temiz kanı sol kulakçığa getiren damarlar.",ton:.1,et:[3.0,2.75,0.95],g:function(){
    return birles([boru([[3.1,2.5,1.0],[2.4,2.2,0.8],[1.7,1.9,0.5]],0.21,false,12),boru([[3.1,2.2,-0.9],[2.4,2.05,-0.7],[1.8,1.85,-0.4]],0.21,false,12)])}},
  {ad:"Sağ kulakçık",ac:"Vücuttan dönen kirli (oksijeni azalmış) kanın toplandığı ince duvarlı üst odacık. Modelde gri gösterilen yerler kirli kanı, pembe yerler temiz kanı taşır.",ton:"n1",ic:1,et:[-1.3,1.85,0.75],g:function(){return elips([-1.2,1.78,-0.1],[0.88,0.62,0.8],16,24)}},
  {ad:"Sağ karıncık",ac:"Kirli kanı akciğere pompalayan alt odacık. Akciğer yakın olduğu için duvarı sol karıncıktan belirgin biçimde incedir.",ton:"n2",ic:1,et:[-1.0,-0.6,0.7],g:function(){return boru([[-0.9,0.8,0],[-1.05,-0.3,0],[-0.8,-1.3,0],[-0.3,-2.05,0]],kese(0.6),false,20)}},
  {ad:"Sol kulakçık",ac:"Akciğerde temizlenip oksijen almış kanın döndüğü üst odacık. Kanı alttaki sol karıncığa geçirir.",ton:.08,ic:1,et:[1.3,1.8,0.8],g:function(){return elips([1.25,1.72,0],[0.85,0.6,0.8],16,24)}},
  {ad:"Sol karıncık",ac:"Temiz kanı bütün vücuda basan odacık. Kalbin en kalın ve en güçlü kası bu odacığın çevresindedir.",ton:.3,ic:1,et:[0.9,-0.9,0.75],g:function(){return boru([[0.85,0.8,0],[0.95,-0.5,0],[0.85,-1.7,0],[0.62,-2.75,0]],kese(0.62),false,20)}},
  {ad:"Kapakçıklar",ac:"Kanın yalnız tek yöne akmasını sağlayan zar kapılar. Kulakçık ile karıncık arasında ve atardamarların çıkışında bulunurlar. Kalp sesi bu kapakların kapanma sesidir.",ton:0,ic:1,et:[0.85,1.02,0.75],g:function(){
    return birles([elips([-1.0,1.0,0],[0.66,0.07,0.72],10,20),elips([0.9,1.0,0],[0.66,0.07,0.72],10,20)])}},
  {ad:"Odacıklar arası bölme",ac:"Kalbin sağ ve sol yarısını ayıran kas duvar. Kirli kan ile temiz kanın birbirine karışmasını önler.",ton:.9,ic:1,et:[-0.05,-0.2,0.5],g:function(){
    return dondur(elips([-0.02,-0.75,0],[0.14,1.85,0.45],14,20),[0,0,0.1],[-0.02,-0.75,0])}}
 ]});
})();
/* --- karaciger --- */
/* Karaciğer — 3 boyutlu şematik model. Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
function ince(r0,r1){return function(t){return r0+(r1-r0)*t}}
window.sg3Model("karaciger",{ad:"Karaciğer",hedef:[0.05,0.1,0.2],uzak:16,yaw:0.4,pitch:0.2,kesZ:0.0,
 not:"Karaciğerin damarların girip çıktığı yüzüne bakılıyor; arkadaki gri levha diyaframdır. Kesit açılınca karaciğerin içindeki damar dalları görünür.",
 parca:[
  {ad:"Sağ lop",ac:"Karaciğerin en büyük lopu. Sığırın karaciğeri tek parça gibi görünür; loplar birbirinden derin yarıklarla ayrılmaz.",ton:.5,kes:1,et:[3.62,1.5,-0.05],g:function(){return dondur(elips([1.4,0.9,0],[2.35,2.0,0.75]),[0,0,0.35],[1.4,0.9,0])}},
  {ad:"Sol lop",ac:"Karaciğerin öbür büyük lopu. Sağ lopla arasında derin bir yarık yoktur; birlikte tek bir gövde oluştururlar.",ton:.66,kes:1,et:[-3.75,-1.3,-0.05],g:function(){return dondur(elips([-1.5,-1.1,0],[2.4,1.8,0.62]),[0,0,0.3],[-1.5,-1.1,0])}},
  {ad:"Kuyruk lop",ac:"Karaciğerin üst kısmındaki küçük lop. Arka ana toplardamar bu lopun yanından geçer.",ton:.3,kes:1,et:[1.6,2.55,0.78],g:function(){return dondur(elips([2.1,2.75,0.2],[1.25,0.62,0.6],16,24),[0,0,0.25],[2.1,2.75,0.2])}},
  {ad:"Dörtgen lop",ac:"Safra kesesinin yanında kalan küçük lop. Damarların karaciğere girdiği kapının hemen altındadır.",ton:.36,kes:1,et:[-0.25,-2.3,-0.05],g:function(){return elips([0.0,-1.45,0.2],[0.95,0.9,0.62],16,24)}},
  {ad:"Safra kesesi",ac:"Karaciğerin alt kenarından sarkan armut biçimli kese. Karaciğerin ürettiği safrayı biriktirir ve koyulaştırır.",ton:"n1",et:[1.2,-2.7,1.2],g:function(){
    return boru([[0.85,-1.1,0.72],[1.0,-1.9,0.74],[1.25,-2.8,0.72],[1.45,-3.5,0.7]],function(t){var u=Math.max(0,(t-0.12)/0.88);return u<0.6?0.12+0.42*Math.sin(u/0.6*Math.PI/2):0.12+0.42*Math.sqrt(Math.max(0,1-Math.pow((u-0.6)/0.4,2)))},false,18)}},
  {ad:"Safra kanalı",ac:"Safrayı karaciğerden ve safra kesesinden ince bağırsağın başına (onikiparmak bağırsağı) taşıyan kanal. Safra yağların sindirimine yardım eder.",ton:"n2",et:[1.5,-1.4,1.83],g:function(){
    return birles([boru([[0.3,0.25,0.65],[0.75,-0.5,1.15],[1.5,-1.4,1.7],[2.6,-2.3,2.2]],0.12,false,10),boru([[0.85,-1.05,0.75],[0.9,-0.75,1.05],[0.85,-0.6,1.2]],0.09,false,10)])}},
  {ad:"Kapı toplardamarı",ac:"İşkembeden, mideden ve bağırsaklardan emilen besinleri taşıyan kanı karaciğere getiren kalın damar. Karaciğere gelen kanın büyük bölümü bu yoldan gelir.",ton:1,et:[2.5,-0.8,2.55],g:function(){
    return boru([[3.6,-1.2,2.7],[2.5,-0.8,2.2],[1.4,-0.1,1.5],[0.7,0.35,0.85],[0.5,0.45,0.35]],0.34,false,18)}},
  {ad:"Karaciğer atardamarı",ac:"Aorttan gelen, karaciğerin kendi dokusunu oksijenli kanla besleyen ince atardamar.",ton:.02,et:[2.4,0.3,2.44],g:function(){
    return boru([[3.5,0.3,2.9],[2.4,0.3,2.3],[1.3,0.55,1.5],[0.5,0.85,0.8],[0.3,0.9,0.35]],0.13,false,10)}},
  {ad:"Arka ana toplardamar",ac:"Karaciğerin üst kenarına gömülü olarak geçen, vücudun arka yarısının kanını kalbe taşıyan kalın damar. Karaciğerden çıkan kan da buna katılır ve diyaframı delip kalbe ulaşır.",ton:.85,et:[3.6,3.5,0.2],g:function(){
    return boru([[3.95,3.55,-0.2],[3.0,3.3,-0.25],[1.6,2.95,-0.3],[0.2,2.6,-0.5],[-0.6,2.45,-1.2],[-0.9,2.4,-2.3]],0.42,false,20)}},
  {ad:"Diyafram",ac:"Karaciğerin kubbeli, düzgün yüzü diyaframa yapışık durur. Diyaframın öbür yanında akciğer ve kalp vardır.",ton:"n2",et:[-2.9,3.2,-0.97],g:function(){return elips([0.0,0.2,-1.05],[4.1,4.2,0.07],12,40)}},
  {ad:"Karaciğer toplardamarları",ac:"Karaciğerde işlenmiş kanı toplayıp üst kenardaki ana toplardamara boşaltan damarlar. Dışarıdan görünmezler; ancak kesitte ortaya çıkarlar.",ton:"n1",ic:1,et:[-0.9,1.0,0.3],g:function(){
    return birles([boru([[-3.0,-1.5,-0.1],[-1.9,-0.4,-0.1],[-0.8,1.1,-0.1],[0.1,2.5,-0.25]],ince(0.09,0.24),false,12),boru([[-2.6,0.1,-0.1],[-1.9,-0.1,-0.1],[-1.5,0.15,-0.1]],ince(0.07,0.13),false,10),
      boru([[2.9,-0.3,-0.1],[2.4,0.9,-0.1],[1.7,2.0,-0.1],[1.2,2.8,-0.25]],ince(0.09,0.24),false,12),boru([[3.5,1.3,-0.1],[2.8,1.3,-0.1],[2.15,1.35,-0.1]],ince(0.07,0.13),false,10)])}},
  {ad:"Kapı toplardamarı dalları",ac:"Kapı toplardamarı karaciğere girince dallara ayrılır ve besin yüklü kanı karaciğerin her yanına dağıtır. Kan burada işlendikten sonra karaciğer toplardamarlarına geçer.",ton:1,ic:1,et:[1.5,0.55,0.4],g:function(){
    return birles([boru([[0.5,0.45,0.35],[0.5,0.45,0.0],[0.5,0.45,-0.1]],0.3,false,14),boru([[0.5,0.45,-0.05],[1.4,0.5,0.0],[2.4,0.9,0.0],[3.2,1.6,0.0]],ince(0.24,0.07),false,12),boru([[0.5,0.45,-0.05],[-0.4,0.1,0.0],[-1.3,-0.7,0.0],[-2.3,-1.3,0.0]],ince(0.24,0.07),false,12),
      boru([[1.6,0.55,0.0],[1.8,-0.2,0.0],[2.2,-0.8,0.0]],ince(0.13,0.06),false,10),boru([[-0.6,0.0,0.0],[-0.7,-0.9,0.0],[-0.5,-1.7,0.0]],ince(0.13,0.06),false,10),boru([[-1.3,-0.7,0.0],[-2.0,-0.3,0.0],[-2.9,-0.4,0.0]],ince(0.11,0.05),false,10)])}}
 ]});
})();
/* --- meme --- */
/* Meme — 3 boyutlu şematik model. Eksenler: -x ön, +y yukarı, +z sol. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var KZ=1.12;
/* sol ön ve sol arka lobun iç yapısı: [sarnıç merkezi x, y, meme başı ucu y, yelpaze yüksekliği] */
var LOB=[[-1.55,-0.95,-2.75,1.75,1.1],[1.5,-1.4,-3.1,2.25,1.15]];
function dallar(o){var L=[],i,j;for(i=0;i<5;i++){var a=(-58+i*29)*Math.PI/180,h=o[3]*(1-0.18*Math.abs(i-2)/2),e=[o[0]+Math.sin(a)*h,o[1]+0.2+Math.cos(a)*h],m=[o[0]+Math.sin(a)*h*.55,o[1]+0.2+Math.cos(a)*h*.55];
  for(j=0;j<2;j++){var b=a+(j?0.42:-0.42),u=[m[0]+Math.sin(b)*h*.36,m[1]+Math.cos(b)*h*.36,o[4]+(j?0.16:-0.16)];L.push({m:m,u:u,e:e,z:o[4]})}}return L}
window.sg3Model("meme",{ad:"Meme",hedef:[-1.0,-0.5,0],uzak:16.5,yaw:0.5,pitch:0.12,kesZ:KZ,
 not:"Hayvanın sol yanından bakış: baş taraf solda. Öne uzanan borular süt damarlarıdır. Kesit açılınca sol lobların ve meme başlarının içi görünür.",
 parca:[
 {ad:"Ön loblar",ac:"Meme, iki önde iki arkada dört ayrı lobdan oluşur. Her lobun süt bezi ve meme başı kendine aittir; bir lobun sütü ötekine geçmez.",ton:.3,kes:1,et:[-2.2,0.5,2.2],g:function(){return birles([elips([-1.45,0,1.1],[1.75,1.5,1.2]),elips([-1.45,0,-1.1],[1.75,1.5,1.2])])}},
 {ad:"Arka loblar",ac:"Arkadaki iki lob. Ön loblardan daha büyüktür ve sütün yarıdan fazlasını verir.",ton:.5,kes:1,et:[2.3,0.4,2.3],g:function(){return birles([elips([1.5,-0.15,1.15],[1.85,1.8,1.3]),elips([1.5,-0.15,-1.15],[1.85,1.8,1.3])])}},
 {ad:"Meme başları",ac:"Her lobun altında bir meme başı vardır. Süt, sağımda ve emmede buradan dışarı alınır.",ton:.72,kes:1,et:[-1.95,-2.3,1.35],g:function(){var L=[];[1,-1].forEach(function(s){L.push(boru([[-1.58,-1.25,1.1*s],[-1.6,-2.0,1.1*s],[-1.62,-2.78,1.1*s]],function(t){return .36-.13*t},false,18));L.push(boru([[1.5,-1.7,1.15*s],[1.5,-2.4,1.15*s],[1.5,-3.13,1.15*s]],function(t){return .36-.13*t},false,18))});return birles(L)}},
 {ad:"Ortadaki asıcı bağ",ac:"Memeyi sağ ve sol yarıya ayıran, yukarıdan karın duvarına tutunan esnek ve güçlü bağ. Memenin asıl taşıyıcısıdır. Yanlardaki bağlar da memeyi iki yandan sarar.",ton:"n2",et:[0.3,2.25,0.06],g:function(){return elips([0.1,0.35,0],[3.35,2.05,0.05],14,40)}},
 {ad:"Süt damarı",ac:"Memeden çıkıp karın altında öne doğru uzanan kalın, kıvrımlı toplardamar. Memeden dönen kanı kalbe doğru taşır; yüksek verimli ineklerde çok belirgindir.",ton:.95,et:[-4.0,1.15,1.2],g:function(){var L=[];[1,-1].forEach(function(s){L.push(boru([[-2.4,0.75,1.0*s],[-3.1,1.2,0.9*s],[-3.8,1.05,1.05*s],[-4.5,1.3,0.9*s],[-5.0,1.15,1.0*s]],0.17,false,12))});return birles(L)}},
 {ad:"Meme lenf düğümü",ac:"Arka lobların üstünde, her yanda bulunan fasulye biçimli düğüm. Memeden gelen lenf sıvısını süzer ve mikropla savaşır; meme iltihabında büyür ve elle hissedilir.",ton:.08,et:[2.3,1.68,1.06],g:function(){return birles([elips([2.3,1.6,0.75],[0.45,0.27,0.3],10,16),elips([2.3,1.6,-0.75],[0.45,0.27,0.3],10,16)])}},
 {ad:"Süt keseciği (alveol)",ac:"Sütün yapıldığı, gözle görülmeyecek kadar küçük kesecikler. Duvarındaki hücreler kandan aldığı maddelerle sütü yapar ve keseciğin içine bırakır; çevresindeki ince kas hücreleri kasılınca süt kanala itilir. Modelde salkım biçiminde, iri gösterilmiştir.",ton:.12,ic:1,et:[1.5,1.1,1.5],g:function(){var L=[];LOB.forEach(function(o){dallar(o).forEach(function(d,k){var u=d.u;[[0,0.12,0],[0.13,-0.04,0.05],[-0.12,-0.05,-0.04],[0.02,0.02,0.15]].forEach(function(q){L.push(elips([u[0]+q[0],u[1]+q[1],u[2]+q[2]],[0.12,0.12,0.12],6,8))})})});return birles(L)}},
 {ad:"Süt kanalları",ac:"Keseciklerden çıkan ince kanallar birleşerek kalınlaşır ve sütü aşağıya, meme sarnıcına taşır. Sütün büyük bölümü sağım arasında bu kanallarda ve keseciklerde bekler.",ton:.9,ic:1,et:[1.5,-0.6,1.22],g:function(){var L=[];LOB.forEach(function(o){var D=dallar(o),i;for(i=0;i<D.length;i++){var d=D[i];if(i%2===0)L.push(boru([[o[0],o[1]+0.15,d.z],[(o[0]+d.m[0])/2,(o[1]+0.2+d.m[1])/2,d.z],[d.m[0],d.m[1],d.z]],function(t){return .1-.04*t},false,8));L.push(boru([[d.m[0],d.m[1],d.z],[(d.m[0]+d.u[0])/2,(d.m[1]+d.u[1])/2,(d.z+d.u[2])/2],d.u],0.05,false,8))}});return birles(L)}},
 {ad:"Meme sarnıcı",ac:"Her lobun altındaki boşluk. Kanallardan inen süt burada toplanır; sütün yalnız küçük bir bölümü burada durur.",ton:"n1",ic:1,et:[1.5,-1.4,1.6],g:function(){return birles(LOB.map(function(o){return elips([o[0],o[1],o[4]],[0.62,0.36,0.42],12,18)}))}},
 {ad:"Meme başı sarnıcı",ac:"Meme başının içindeki boşluk. Sağımda ya da emmede her sıkışta buradaki süt dışarı atılır, yukarıdan yeniden dolar.",ton:"n2",ic:1,et:[1.5,-2.3,1.35],g:function(){return birles(LOB.map(function(o){return boru([[o[0],o[1]-0.2,o[4]],[o[0],(o[1]+o[2])/2,o[4]],[o[0],o[2]+0.42,o[4]]],function(t){return .2-.06*t},false,12)}))}},
 {ad:"Meme başı kanalı ve büzücü kas",ac:"Meme başının ucundaki kısa, dar kanal ve onu sıkı tutan halka kas. Sütün kendiliğinden akmasını önler ve mikroba karşı memenin ilk kapısıdır. Sağımdan sonra bir süre açık kalır.",ton:1,ic:1,et:[1.5,-3.0,1.3],g:function(){var L=[];LOB.forEach(function(o){L.push(boru([[o[0],o[2]+0.44,o[4]],[o[0],o[2]+0.2,o[4]],[o[0],o[2]+0.03,o[4]]],0.05,false,8));var P=[],k;for(k=0;k<8;k++){var a=k/8*2*Math.PI;P.push([o[0]+0.11*Math.cos(a),o[2]+0.2,o[4]+0.11*Math.sin(a)])}L.push(boru(P,0.055,true,8))});return birles(L)}}
 ]});})();
/* --- solunum --- */
/* Solunum yolu ve akciğer — 3 boyutlu şematik model. Eksenler: -x hayvanın önü, +y yukarı, +z hayvanın sol yanı. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var TR=[[-2.05,2.75,0],[-1.6,1.9,0],[-1.05,1.15,0],[-0.5,0.75,0],[0.0,0.65,0]];
function kay(g){for(var i=0;i<g.p.length;i+=3)g.p[i]-=1;return g}
function dal(a,b,c,r){return boru([a,b,c],function(t){return r*(1-0.55*t)},false,10)}
window.sg3Model("solunum",{ad:"Solunum yolu ve akciğer",hedef:[0.35,1.2,0],uzak:16.5,yaw:0.32,pitch:0.22,kesZ:1.15,
 not:"Hayvanın sol yanından bakış: burun solda, diyafram sağdadır. Kesit açılınca akciğerlerin içindeki bronş dalları görünür.",
 parca:[
  {ad:"Burun boşluğu",ac:"Havanın girdiği ilk yer. İçindeki kıvrımlı, nemli yüzey havayı ısıtır, nemlendirir ve tozu tutar; soğuk ve kirli hava akciğere bu sayede hazırlanmış olarak iner.",ton:.25,et:[-3.4,4.3,0.15],g:function(){
    return birles([dondur(elips([-3.3,3.75,0],[1.05,0.48,0.5]),[0,0,-0.25],[-3.3,3.75,0]),boru([[-2.6,3.55,0],[-2.3,3.35,0],[-2.15,3.05,0]],0.3,false,14)])}},
  {ad:"Gırtlak",ac:"Boğazın girişindeki kıkırdak kapı. Yutkunma sırasında kapanarak yemin ve suyun soluk borusuna kaçmasını önler; ses de burada oluşur.",ton:"n2",et:[-2.55,2.75,0.2],g:function(){return dondur(elips([-2.1,2.85,0],[0.42,0.55,0.44],14,20),[0,0,0.45],[-2.1,2.85,0])}},
  {ad:"Soluk borusu",ac:"Boyun boyunca göğse inen, kıkırdak halkalarla açık tutulan boru. İç yüzündeki ince tüycükler tozu ve salgıyı yukarı, boğaza doğru süpürür.",ton:.08,et:[-1.77,2.22,0.33],g:function(){return boru(TR,0.3,false,18)}},
  {ad:"Kıkırdak halkalar",ac:"Soluk borusunu çepeçevre saran kıkırdak halkalar. Boruyu her zaman açık tutarlar.",ton:"n1",et:[-1.03,1.14,0.42],g:function(){var L=[],i,k,Q=[[-1.86,2.4],[-1.68,2.05],[-1.48,1.72],[-1.26,1.42],[-1.03,1.14],[-0.75,0.92],[-0.42,0.74]],T=[[0.47,-0.88],[0.47,-0.88],[0.55,-0.83],[0.6,-0.8],[0.7,-0.71],[0.83,-0.55],[0.95,-0.3]];
    for(i=0;i<Q.length;i++){var P=[];for(k=0;k<10;k++){var a=k/10*2*Math.PI,c=0.33*Math.cos(a);P.push([Q[i][0]-T[i][1]*c,Q[i][1]+T[i][0]*c,0.33*Math.sin(a)])}L.push(boru(P,0.06,true,8))}return birles(L)}},
  {ad:"Sol akciğer — ön lop",ac:"Akciğer derin yarıklarla loplara ayrılmıştır. Öndeki ve alttaki loplar zatürreden ilk etkilenen yerlerdir.",ton:.45,kes:1,et:[0.2,-0.98,1.1],g:function(){return kay(birles([elips([0.75,0.55,1.2],[0.95,0.8,0.85]),elips([1.25,-0.2,1.25],[0.8,0.75,0.75])]))}},
  {ad:"Sol akciğer — arka lop",ac:"Akciğerin diyaframa yaslanan en büyük lopu. Soluk alınca dolar, verilince söner.",ton:.62,kes:1,et:[1.2,1.75,1.96],g:function(){return kay(elips([3.0,1.0,1.25],[1.75,1.55,0.95]))}},
  {ad:"Sağ akciğer lopları",ac:"Sağ akciğer soldan daha büyük ve daha çok lopludur. Hayvanın sağ yanında kalır; modeli çevirince görünür.",ton:.35,kes:1,kz:-1.3,et:[1.2,2.5,-1.6],g:function(){
    return kay(birles([elips([0.45,0.6,-1.25],[1.1,0.85,0.9]),elips([1.55,-0.35,-1.35],[0.85,0.75,0.8]),elips([3.05,1.0,-1.35],[1.8,1.6,1.0]),elips([2.6,-0.1,-0.45],[0.7,0.5,0.4],12,18)]))}},
  {ad:"Diyafram",ac:"Göğüs boşluğunu karın boşluğundan ayıran kubbe biçimli geniş kas. Kasılınca geriye çekilir, göğüs genişler ve hava içeri dolar; gevşeyince hava dışarı çıkar.",ton:"n2",et:[4.05,0.6,2.78],g:function(){return kay(dondur(elips([5.05,0.6,0],[0.09,2.5,2.7],12,32),[0,0,-0.28],[5.05,0.6,0]))}},
  {ad:"Bronşlar",ac:"Soluk borusunun göğüste ayrıldığı dallar. Ağaç gibi incelerek akciğerin her köşesine hava taşır.",ton:.05,ic:1,et:[1.4,1.1,1.25],g:function(){var L=[];[1,-1].forEach(function(s){var z=function(v){return s*v};
    L.push(boru([[1.0,0.65,0],[1.6,0.7,z(0.65)],[2.5,0.85,z(1.05)],[3.6,1.0,z(1.15)],[4.2,1.05,z(1.15)]],function(t){return 0.24*(1-0.6*t)},false,12));
    L.push(dal([1.45,0.7,z(0.5)],[1.15,0.45,z(0.95)],[0.85,0.1,z(1.15)],0.14));
    L.push(dal([2.4,0.83,z(1.0)],[2.6,0.3,z(1.12)],[2.9,-0.15,z(1.15)],0.13));
    L.push(dal([2.5,0.85,z(1.05)],[2.7,1.4,z(1.12)],[3.0,1.9,z(1.15)],0.13));
    L.push(dal([3.3,0.95,z(1.12)],[3.6,0.5,z(1.15)],[4.0,0.2,z(1.15)],0.11));
    L.push(dal([3.3,0.95,z(1.12)],[3.6,1.5,z(1.15)],[3.9,1.9,z(1.15)],0.11))});
    L.push(dal([1.5,0.7,-0.55],[1.6,0.1,-1.0],[1.6,-0.4,-1.3],0.13));return kay(birles(L))}},
  {ad:"Sağ ön lop bronşu",ac:"Sığırda sağ ön lopa giden dal, ana çatallanmadan önce doğrudan soluk borusundan çıkar.",ton:.9,ic:1,et:[-0.7,0.9,-0.6],g:function(){return kay(birles([boru([[0.2,0.65,-0.1],[0.3,0.65,-0.6],[0.4,0.6,-1.1]],function(t){return 0.17*(1-0.4*t)},false,12),dal([0.38,0.62,-0.95],[0.1,0.5,-1.2],[-0.2,0.45,-1.3],0.1)]))}},
  {ad:"Hava kesecikleri (alveol)",ac:"Bronşların ucundaki üzüm salkımı gibi çok küçük kesecikler; burada büyütülmüş gösterilmiştir. İncecik duvarlarını saran kılcal damarlarda oksijen kana geçer, kandaki karbondioksit havaya verilir.",ton:1,ic:1,et:[2.75,-0.2,1.6],g:function(){var L=[],c=[3.9,-0.25,1.2],o=[[0,0,0.12],[0.2,0.08,0],[-0.2,0.05,0],[0.05,-0.2,0.02],[0.12,0.2,0.05],[-0.1,-0.15,-0.1],[-0.12,0.2,-0.05],[0.22,-0.14,-0.05]];
    o.forEach(function(d){L.push(elips([c[0]+d[0]*1.35,c[1]+d[1]*1.35,c[2]+d[2]*1.35],[0.2,0.2,0.2],8,12))});L.push(dal([4.0,0.2,1.15],[3.95,0.0,1.17],[3.9,-0.2,1.2],0.09));return kay(birles(L))}}
 ]});
})();
/* --- ureme --- */
/* Dişi üreme organları — 3 boyutlu şematik model. Eksenler: -x ön, +y yukarı, +z sol. */
(function(){var G=window.sg3G,elips=G.elips,boru=G.boru,birles=G.birles,dondur=G.dondur;
var BZ=1.15;
var BP=[[-0.4,0,0.15],[-1.1,0.12,0.6],[-1.9,0.18,1.0],[-2.7,-0.1,BZ],[-3.2,-0.7,BZ],[-3.1,-1.5,BZ],[-2.5,-1.95,BZ],[-1.8,-1.7,BZ],[-1.6,-1.15,BZ],[-1.9,-0.85,BZ]];
var KP=[[-1.9,-0.85,BZ],[-1.7,-1.1,1.48],[-1.95,-1.6,1.78],[-1.6,-2.0,1.82],[-1.95,-2.35,1.72],[-1.8,-2.62,1.62],[-1.7,-2.72,1.58]];
var YM=[-1.3,-2.85,1.5];
function ayna(P,s){return P.map(function(p){return [p[0],p[1],p[2]*s]})}
window.sg3Model("ureme",{ad:"Dişi üreme organları",hedef:[0.2,-0.7,0],uzak:15,yaw:0.5,pitch:0.24,kesZ:0,
 not:"Hayvanın sol-arka yanından bakış: baş taraf solda, kuyruk tarafı sağda. Üstteki gri boru düz bağırsak, alttaki gri kese idrar kesesidir.",
 parca:[
 {ad:"Yumurtalık",ac:"Sağda ve solda birer tane bulunan, aşağı yukarı badem ya da ceviz büyüklüğünde organ. Yumurta hücresini olgunlaştırır ve kızgınlığı, gebeliği yöneten hormonları üretir.",ton:.55,et:[-1.2,-3.5,1.5],g:function(){return birles([elips(YM,[0.6,0.42,0.4],12,18),elips([YM[0],YM[1],-YM[2]],[0.6,0.42,0.4],12,18)])}},
 {ad:"Folikül (yumurta keseciği)",ac:"Yumurtalığın yüzeyinde kabaran, içi sıvı dolu kesecik. İçinde yumurta hücresi olgunlaşır; büyürken salgıladığı östrojen ineği kızgınlığa sokar. Kızgınlık bittikten kısa süre sonra çatlar ve yumurta serbest kalır.",ton:.05,et:[-0.55,-2.4,1.75],g:function(){return elips([-0.9,-2.58,1.7],[0.25,0.25,0.25],10,14)}},
 {ad:"Sarı cisim",ac:"Çatlayan folikülün yerinde gelişen sarı, sıkı doku. Salgıladığı progesteron gebeliği korur ve yeni kızgınlığı baskılar. İnek gebe kalmadıysa yaklaşık iki buçuk hafta sonra erir ve yeni kızgınlık başlar.",ton:1,et:[-2.0,-3.15,1.9],g:function(){return elips([-1.55,-2.95,1.8],[0.28,0.26,0.22],10,14)}},
 {ad:"Yumurta kanalı",ac:"Yumurtalık ile rahim boynuzu arasındaki ince, kıvrımlı kanal. Huni biçimli ucu yumurtayı yakalar; döllenme bu kanalın içinde olur.",ton:.25,et:[-1.6,-2.0,1.9],g:function(){var r=function(t){return t>.8?.07+(t-.8)*1.1:.07};return birles([boru(KP,r,false,10),boru(ayna(KP,-1),r,false,10)])}},
 {ad:"Rahim boynuzları",ac:"Koç boynuzu gibi kıvrılan iki kol. Yavru çoğunlukla, yumurtanın geldiği taraftaki boynuzda gelişir.",ton:.4,kes:1,kz:BZ,et:[-3.25,-0.5,1.6],g:function(){var r=function(t){return .47-.3*t};return birles([boru(BP,r,false,18),boru(ayna(BP,-1),r,false,18)])}},
 {ad:"Rahim gövdesi",ac:"İki boynuzun birleştiği kısa bölüm. Dışarıdan uzun görünse de içi kısadır; suni tohumlamada tohum tam buraya bırakılır.",ton:.62,kes:1,et:[0.15,0.52,0.1],g:function(){return boru([[-0.55,0,0],[0,0,0],[0.6,0,0]],0.5,false,22)}},
 {ad:"Düğmeler (karunkül)",ac:"Rahmin iç yüzündeki düğme biçimli kabartılar. Gebelikte yavru zarlarının düğmeleri bunlara kenetlenir; yavru besinini ve oksijenini bu bağlantılardan alır.",ton:.95,ic:1,et:[-3.1,-1.2,1.2],g:function(){var L=[],i,j;for(i=3;i<BP.length-1;i++)for(j=0;j<2;j++){var a=BP[i],b=BP[i+1],t=j*.5+.15,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(d[0],d[1]),s=((i+j)%2?1:-1)*(0.2-(i-3)*0.02);L.push(elips([p[0]-d[1]/l*s,p[1]+d[0]/l*s,BZ-0.08],[0.1,0.1,0.1],6,8))}
   [[-0.3,0.2],[0.05,-0.2],[0.35,0.18],[-0.1,0.0]].forEach(function(q){L.push(elips([q[0],q[1],-0.3],[0.1,0.1,0.1],6,8))});return birles(L)}},
 {ad:"Rahim ağzı (serviks)",ac:"Kalın duvarlı, sert, içi iç içe geçmiş halkalardan oluşan kapı. Gebelikte koyu bir tıkaçla kapalıdır ve rahmi mikroptan korur; yalnız kızgınlıkta ve doğumda açılır.",ton:.92,kes:1,et:[1.25,0.58,0.1],g:function(){return boru([[0.6,0,0],[1.25,0,0],[1.9,0,0]],function(t){return .53+.04*Math.cos(t*8*Math.PI)},false,22)}},
 {ad:"Rahim ağzı halkaları",ac:"Rahim ağzının içindeki sert, iç içe geçmiş halkalar. Kanalı dar ve dolambaçlı tutarak rahmi mikroptan korur.",ton:.15,ic:1,et:[1.25,0.1,0.42],g:function(){var L=[],i,k;for(i=0;i<4;i++){var P=[],x=0.78+i*0.31;for(k=0;k<10;k++){var a=k/10*2*Math.PI;P.push([x,0.25*Math.cos(a),0.25*Math.sin(a)])}L.push(boru(P,0.14,true,10))}return birles(L)}},
 {ad:"Döl yolu (vajina)",ac:"Rahim ağzından dışarıya uzanan esnek kanal. Çiftleşme ve doğum yoludur; tabanına idrar kanalı açılır.",ton:.3,kes:1,et:[2.8,0.5,0.1],g:function(){return boru([[1.9,0,0],[2.6,0,0],[3.3,-0.05,0],[3.7,-0.1,0]],function(t){return .5-.06*t},false,22)}},
 {ad:"Dış üreme ağzı (vulva)",ac:"Döl yolunun dışarıya açılan ağzı. Makatın hemen altında durur.",ton:.75,et:[4.2,-0.15,0.2],g:function(){return elips([3.9,-0.15,0],[0.3,0.68,0.42],14,20)}},
 {ad:"Düz bağırsak (rektum)",ac:"Üreme organlarının hemen üstünden geçer. Veteriner hekim ve tohumlamacı, elini düz bağırsağa sokarak altındaki rahim ağzını, rahmi ve yumurtalıkları ince bağırsak duvarının üzerinden yoklar.",ton:"n1",et:[1.5,2.0,0.2],g:function(){return boru([[-2.8,1.55,0],[0,1.5,0],[2.5,1.45,0],[4.0,1.25,0]],function(t){return t>.9?.55-(t-.9)*2:.55},false,20)}},
 {ad:"İdrar kesesi",ac:"Rahim ve döl yolunun altında durur. İdrar kanalı döl yolunun tabanına açıldığı için tohumlama borusu yanlışlıkla buraya girebilir.",ton:"n2",et:[1.2,-1.45,0.75],g:function(){return boru([[0.2,-1.7,0],[0.9,-1.6,0],[1.7,-1.42,0],[2.4,-1.15,0],[2.7,-0.82,0],[2.9,-0.5,0]],function(t){return t<.62?.74*Math.sqrt(Math.max(.03,1-Math.pow((t-.3)/.34,2)))+.12:.14},false,20)}}
 ]});})();
