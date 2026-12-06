/* YemAkıl Sağlık — içerik (saglikv.js): hastalık kartları, belirtiler, doz kayıtları, aşı programları, acil durumlar.
   KURAL: Serbest metinlerde (kart yazıları) İLAÇ DOZU YAZILMAZ; doz yalnız dosyanın sonundaki SG_DOZ kayıtlarında durur ve her kayıt
   MSD Veterinary Manual'dan canlı doğrulanmış olmalıdır (kaynak adresi + doğrulama tarihi). Aşılarda doz ve ticari ad yoktur.
   Kaynaklar genel başvuru kaynaklarıdır (MSD Veterinary Manual, WOAH hastalık kartları, Tarım ve Orman Bakanlığı mücadele programı, NASEM 2021);
   resmî aşı yaşları yıldan yıla değişebildiği için "il/ilçe tarım müdürlüğü programına göre" denir. test/sayfalar.js bu kuralları sınar. */
(function(){
"use strict";
var B="buzagi",D="duve",E="besi",T="sut",HEP=[B,D,E,T];
var MSD="MSD Veterinary Manual",WOAH="WOAH (Dünya Hayvan Sağlığı Örgütü) hastalık kartları",TOB="Tarım ve Orman Bakanlığı hayvan hastalıkları ile mücadele programı",NAS="NASEM 2021";
var SG_H=[];function H(o){SG_H.push(o)}

/* Belirtiden bul: işaretlenebilir belirtiler */
var SG_B={ist:"İştahsızlık, yem ya da süt içmeme",ishal:"İshal (sulu dışkı)",kanli:"Dışkıda kan ya da sümük",oksuruk:"Öksürük",nefes:"Sık ya da zor soluma",ates:"Ateş (yüksek vücut ısısı)",burun:"Burun akıntısı",goz:"Göz akıntısı, gözde bulanıklık",salya:"Salya, ağızda yara",topal:"Topallık, ayakta yara ya da şişlik",pihti:"Sütte pıhtı, memede şişlik",sut:"Süt verimi düştü",sis:"Karında şişkinlik",yat:"Yere yatma, kalkamama",tit:"Titreme, kasılma, sendeleme",sinir:"Körlük, dönme, garip davranış",atma:"Yavru atma",kizgin:"Kızgınlık göstermeme, gebe kalmama",akinti:"Kötü kokulu rahim akıntısı",zayif:"Zayıflama, gelişememe",olum:"Ani ölüm",deri:"Deride yumru, kabuk, kaşıntı, tüy dökülmesi",solgun:"Göz kapağı içi ya da ağız içi soluk ya da sarı",idrar:"İdrar yapamama ya da kırmızı–kahverengi idrar",gobek:"Göbekte ya da eklemde şişlik",emme:"Emmeme, ayağa kalkamama (yeni doğan)",kabiz:"Dışkı azaldı, geviş durdu",dogum:"Yeni doğum yaptı (ilk haftalar)"};

/* ================= BUZAĞI ================= */
H({k:"kolostrum",n:"Ağız sütü (kolostrum) yetersizliği",g:[B],
 nd:"Buzağı bağışıklığı olmadan doğar. Hastalıklara karşı ilk korumayı annesinin ilk sütünden (ağız sütü, kolostrum) alır. Yeterince ve zamanında ağız sütü içmeyen buzağı ilk haftalarda ishale, zatürreye ve göbek iltihabına çok açık kalır.",
 ne:["Ağız sütünün geç verilmesi: bağırsak koruyucu maddeleri en iyi ilk saatlerde emer, bir gün sonra neredeyse hiç ememez.","Az miktarda içmesi (zayıf doğan, emme isteği olmayan buzağı; güç doğum).","Ağız sütünün kalitesiz olması (ilk doğumunu yapan düve, doğumdan önce sütü akan ya da kuru dönemi kısa kalan inek).","Kirli kova, biberon ya da kirli meme: mikroplu ağız sütü işe yaramaz, hastalık bulaştırır."],
 be:["Belirti hemen görülmez; buzağı ilk gün normal olabilir.","İlk haftalarda sık hastalanma: ishal, öksürük, göbekte şişlik."],
 bi:["Tekrarlayan hastalık, iyileşmede gecikme, gelişme geriliği.","Kana mikrop karışması (septisemi): halsizlik, emmeme, yatma, eklemlerde şişlik."],
 tc:["Buzağı doğumdan sonraki ilk iki saat içinde ağız sütü içti mi, ne kadar içti? Yazın.","Ağız sütünün kalitesi kolostrum ölçer ya da Brix refraktometresi ile ölçülebilir (Brix'te yaklaşık %22 ve üstü iyi kabul edilir).","Sürüde ilk ay hastalanan buzağı sayısı fazlaysa önce ağız sütü yönetiminden şüphelenin."],
 tv:["Bir haftalıktan küçük buzağıda kanda toplam protein ya da bağışıklık maddesi (IgG) ölçümü; sürüde birkaç buzağıya birlikte bakılır."],
 su:["Doğumdan sonra en kısa sürede, ilk iki saat içinde temiz ve kaliteli ağız sütü verin; genel ölçü buzağının doğum ağırlığının onda biri kadardır (çoğu buzağıda 3–4 litre).","Aynı gün içinde ikinci öğünü verin. İlk gün geçtikten sonra eksik kapatılamaz.","Emmeyen buzağıya mide sondasıyla verme işini veteriner hekim ya da eğitimli kişi yapar; yanlış uygulama sütü akciğere kaçırır.","İlk gün kaçırıldıysa buzağıyı temiz, kuru, ayrı bir yerde tutun ve ilk haftalar yakından izleyin; hastalık belirtisinde beklemeden veteriner hekimi arayın."],
 yo:[["Ağız sütü (biberonla ya da sondayla)","V/Ç","Bağışıklık maddelerini buzağıya geçirir; tek gerçek çözüm zamanında verilen kaliteli ağız sütüdür."],["Dondurulmuş ağız sütü ya da ağız sütü tozu","Ç","Annenin sütü yoksa ya da kalitesizse kullanılır; ılık suda yavaş çözdürülür, kaynar suyla ve mikrodalgada ısıtılmaz."],["Kan serumu ya da plazma verilmesi","V","İlk günü kaçırmış değerli buzağılarda veteriner hekim kararıyla."]],
 ko:["Her doğumda kural: çabuk, yeterli, temiz. İlk sağılan süt kullanılır.","Fazla kaliteli ağız sütünü temiz kaplarda dondurup saklayın.","Doğum bölmesi kuru ve temiz olsun; buzağı anasından ayrı, temiz kulübeye alınsın.","Kuru dönemdeki ineğe yapılan buzağı ishali aşısı ancak buzağı ağız sütünü içerse işe yarar."],
 ye:"Kuru dönemde iyi beslenen, kondisyonu uygun ve kuru dönemi yeterli süren ineğin ağız sütü daha kaliteli olur. Kuru dönemde selenyum ve E vitamini eksikliği buzağının direncini düşürür.",
 ac:["Buzağı doğumdan sonraki ilk saatlerde emmiyor ya da ayağa kalkamıyorsa.","İlk hafta içinde halsizlik, emmeme, ateş ya da eklem şişliği görülürse."],
 sg:{emme:3,ishal:1,zayif:2,gobek:1,oksuruk:1},s:MSD+" (yeni doğan buzağıda pasif bağışıklık yetersizliği); "+NAS});

H({k:"ishal",n:"Buzağı ishali (yeni doğan ishali)",g:[B],
 nd:"İlk bir ayda görülen sulu dışkıdır. Buzağıyı asıl öldüren mikrop değil, ishalle kaybedilen su ve tuzdur (susuz kalma) ve kanın asitleşmesidir. Bu yüzden tedavinin temeli sıvıdır.",
 ne:["Mikroplar: E. coli (genellikle ilk günlerde), rota ve korona virüsleri (genellikle ilk üç haftada), kriptosporidyum paraziti, salmonella. Çoğu zaman birkaçı birlikte bulunur.","Ağız sütünün az ya da geç verilmesi.","Kirli, ıslak yatak; kalabalık; hasta ve sağlam buzağının aynı yerde durması.","Beslenme hataları: bir öğünde fazla süt, soğuk süt, düzensiz saat, yanlış sulandırılmış mama."],
 be:["Dışkı yumuşar, sulanır; kuyruk altı ve arka bacaklar kirlenir.","Buzağı hâlâ emiyor ama isteksiz.","Gözler hafif çökmeye başlar; boyun derisi çekilip bırakıldığında geç düzelir."],
 bi:["Gözler iyice çöker, ağız içi kuru ve soğuk, kulak ve bacaklar soğuk.","Emme isteği kaybolur, buzağı ayakta duramaz, yatar.","Dışkıda kan ya da sümük, ateş ya da tersine vücut ısısında düşme."],
 tc:["Emme isteği var mı? Parmağınızı emiyor mu?","Göz çöküklüğüne ve deri esnekliğine bakın (susuzluk derecesi).","Ateşini ölçün; dışkının rengine, kan olup olmadığına bakın.","Kaç günlükken başladı? Yaş, olası etkeni düşündürür."],
 tv:["Dışkıdan hızlı test (rota, korona, E. coli K99, kriptosporidyum) ya da laboratuvar incelemesi.","Susuzluk ve kanın asitleşme derecesinin değerlendirilmesi.","Sürüde sık görülüyorsa ağız sütü alımının kan testiyle kontrolü."],
 su:["Hasta buzağıyı hemen ayırın; temiz, kuru, sıcak bir yere alın.","Emebiliyorsa: süt öğünleri arasında ağızdan elektrolit sıvısı verin. Sütü tamamen kesmeyin; buzağı enerjisini sütten alır.","Emmiyor, ayakta duramıyor ya da gözleri çok çökmüşse beklemeyin: veteriner hekim damardan sıvı verir. Bu durumda saatler önemlidir.","Hafif vakalar genellikle birkaç gün içinde toparlar. İki gün içinde düzelme yoksa, kan ya da ateş varsa veteriner hekimi yeniden arayın.","Hasta buzağıya en son bakın; elinizi, çizmenizi ve kovaları yıkayın."],
 yo:[["Ağızdan elektrolit sıvısı","Ç","Kaybedilen su ve tuzu yerine koyar, kanın asitleşmesini düzeltir. Reçetesizdir; hazır toz ya da sıvı olarak satılır. Ayakta duran ve emen buzağıda çoğu zaman tek başına yeter.",["İçinde ne olmalı (paketin içerik yazısına bakın): sodyum (tuz); glikoz (şeker — sodyumun bağırsaktan emilmesini sağlar); glisin ya da alanin (amino asit — aynı işe yardım eder); potasyum; bir asit giderici (bikarbonat, sitrat ya da asetat). Bunlardan biri eksik olan ürünü seçmeyin.","Nasıl hazırlanır: Paketin üzerinde yazan miktardaki tozu, yine orada yazan miktarda temiz, ılık suya koyun; temiz bir kovada toz tamamen eriyene kadar karıştırın. Ölçüyü kendiniz değiştirmeyin; her öğün için taze hazırlayın.","Hazırlama örneği (sayılar yalnız örnektir, kendi paketinizdeki ölçüyü kullanın): Paketin üzerinde \"1 paket 2 litre ılık suya\" yazıyorsa, temiz kovaya 2 litre ılık su koyun, 1 paketi ekleyin, eriyene kadar karıştırın. Bu bir öğündür; biberonla ya da kovadan içirin.","Ne kadar sıvı gerekir: Buzağının kaybettiği su yaklaşık canlı ağırlık × susuzluk yüzdesi kadardır. Örnek: 40 kg buzağı %6 susuzsa 40 × 0,06 = 2,4 litre su kaybetmiştir. Bu açık, süt öğünlerinin arasına konan elektrolit öğünleriyle kapatılır; ishal sürdükçe kayıp da sürdüğü için elektrolite devam edilir.","Nasıl verilir: Süt öğünleriyle sırayla verilir (süt – elektrolit – süt); aynı öğünde sütle karıştırılmaz. Sütü kesmeyin: elektrolit sıvısı buzağının enerji ihtiyacını karşılamaz, enerji sütten gelir.","Sonda (hortum) ile mideye verilmez: şekerli elektrolit sıvısı sondayla tekrar tekrar verilirse işkembede asitleşme yapar. Buzağı kendisi içmiyorsa veteriner hekimi çağırın.","Yatan, emmeyen ya da çok susuz (vücut ağırlığının %8'i ve üzeri) buzağıda ağızdan sıvı yetmez; damardan sıvı gerekir.","Evde tuz, şeker ve karbonatla karışım yapmak için ölçü vermiyoruz: güvenilir kaynakta doğrulanmış bir ölçü bulunamadı. Hazır paket kullanın."]],["Damardan sıvı (serum) ve asit giderici","V","Emmeyen, yatan buzağıda hayat kurtarır."],["Ağrı kesici–yangı giderici","V","Buzağıyı rahatlatır, emme isteğini artırabilir; veteriner hekim reçetesiyle."],["Antibiyotik","V","Çoğu ishalde gerekmez ve tek başına iyileştirmez. Ateş, kanlı dışkı ya da genel durumu bozuk buzağıda veteriner hekim reçetesiyle kullanılır."],["Parazite karşı ilaçlar","V","Kriptosporidyum ya da koksidiyoz saptanırsa veteriner hekim reçetesiyle."]],
 ko:["Zamanında ve yeterli ağız sütü.","Temiz, kuru, bol altlıklı ve tek tek buzağı kulübeleri; kulübe her buzağıdan sonra temizlenip boş bırakılsın.","Süt aynı saatte, aynı sıcaklıkta, temiz kovayla verilsin.","Gebe ineğe doğumdan önce buzağı ishali aşısı (E. coli, rota, korona): buzağıyı ağız sütü yoluyla korur.","Doğum bölmesinin temizliği."],
 ye:"Süt ya da mama miktarının birden artırılması, soğuk verilmesi ve mamanın yanlış sulandırılması beslenme ishaline yol açar. İshalli buzağıda süt kesilmez; elektrolit sıvısı ayrı öğünde verilir.",
 ac:["Emmiyor ya da ayağa kalkamıyorsa.","Gözler belirgin çökmüş, ağız içi soğuksa.","Dışkıda kan varsa ya da ateş yüksekse.","Birkaç buzağı birden hastalandıysa."],
 zo:"Bazı etkenler (kriptosporidyum, salmonella, bazı E. coli tipleri) insana bulaşır. İshalli buzağıya baktıktan sonra elinizi sabunla yıkayın; çocukları uzak tutun.",
 sg:{ishal:5,emme:2,ist:2,yat:2,kanli:1,ates:1,zayif:1},s:MSD+" (yeni doğan buzağı ishali)"});

H({k:"kripto",n:"Kriptosporidiyoz (parazit ishali)",g:[B],
 nd:"Kriptosporidyum adlı tek hücreli bir parazitin yaptığı ishaldir. En çok bir–üç haftalık buzağılarda görülür. Parazit çevrede çok dayanıklıdır ve çoğu dezenfektandan etkilenmez.",
 ne:["Hasta buzağının dışkısıyla saçılan parazit yumurtalarının ağızdan alınması.","Kirli kulübe, kova, biberon, emzik; aynı bölmenin arka arkaya kullanılması.","Ağız sütü yetersizliği ve başka ishal etkenleriyle birlikte olması hastalığı ağırlaştırır."],
 be:["Sarımsı, sulu, bol ishal; genellikle kan yoktur.","İştah azalır, buzağı durgunlaşır."],
 bi:["İshal bir–iki hafta sürebilir; buzağı zayıflar, tüyleri karışır.","Susuz kalma belirtileri: çökük göz, soğuk ağız, yatma."],
 tc:["Yaşına bakın: bir–üç haftalık buzağıda uzun süren sarı ishal bu hastalığı düşündürür.","Aynı bölmede peş peşe buzağılar hastalanıyor mu?"],
 tv:["Dışkıdan hızlı test ya da mikroskop incelemesi."],
 su:["Tedavinin temeli diğer ishallerde olduğu gibi sıvıdır: ağızdan elektrolit, gerekirse damardan sıvı.","Süt vermeye devam edin.","Hasta buzağıyı ayırın; kulübeyi sıcak su ve buharla temizleyip kurutun, bir süre boş bırakın.","İshal genellikle bir–iki haftada geçer. Buzağı emmeyi bırakırsa ya da yatarsa veteriner hekimi hemen arayın."],
 yo:[["Ağızdan elektrolit ve damardan sıvı","V/Ç","Hayat kurtaran asıl tedavi."],["Parazite karşı ilaç (halofuginon gibi)","V","Parazit saçılımını ve ishalin şiddetini azaltır; veteriner hekim reçetesiyle ve prospektüse göre. Susuz kalmış buzağıda dikkatle kullanılır."],["Antibiyotik","V","Bu parazite etkisizdir; yalnız ek bakteri enfeksiyonu varsa veteriner hekim kararıyla."]],
 ko:["Tek tek kulübe; her buzağıdan sonra yıkama, kurutma ve dinlendirme.","Kova ve biberonların her kullanımdan sonra sıcak suyla yıkanması.","Zamanında ağız sütü.","Hasta buzağılara en son bakılması."],
 ac:["Buzağı emmiyorsa ya da ayakta duramıyorsa.","Gözler çökmüşse."],
 zo:"İnsana bulaşır ve ishal yapar; özellikle çocuklar, yaşlılar ve bağışıklığı zayıf kişiler için tehlikelidir. Eldiven kullanın, ellerinizi sabunla yıkayın.",
 sg:{ishal:5,zayif:2,ist:1,emme:1},s:MSD+" (kriptosporidiyoz)"});

H({k:"koksi",n:"Koksidiyoz (kokidiyoz, kanlı ishal)",g:[B,D,E],
 nd:"Bağırsakta çoğalan Eimeria adlı tek hücreli parazitlerin hastalığıdır. Genellikle üç haftalıktan büyük buzağılarda, sütten kesim ve gruplama dönemlerinde, besiye yeni alınan genç hayvanlarda görülür.",
 ne:["Dışkıyla kirlenmiş yem, su ve altlıktan parazitin ağızdan alınması.","Kalabalık, ıslak ve kirli bölmeler; yerden yemleme.","Stres: sütten kesme, nakil, yem değişikliği, soğuk ve yağışlı hava."],
 be:["Yumuşak, koyu renkli dışkı; kuyruk ve arka bacaklar kirli.","İştah azalır, tüyler matlaşır."],
 bi:["Kanlı ve sümüklü ishal, dışkı yaparken ıkınma.","Zayıflama, kansızlık, gelişme durması.","Nadiren sinirsel belirtiler (titreme, kasılma)."],
 tc:["Yaş ve dönem: sütten kesim ya da yeni gruplama sonrası mı?","Dışkıda kan, ıkınma var mı?","Grubun genelinde gelişme geriliği ve kirli arka taraf var mı?"],
 tv:["Dışkıda parazit yumurtası sayımı ve türünün belirlenmesi."],
 su:["Hasta hayvanları ayırın; temiz su ve kuru altlık sağlayın.","Veteriner hekim parazite karşı ilacı reçete eder; çoğu zaman aynı bölmedeki bütün hayvanlar birlikte ilaçlanır.","Kanlı ishalde sıvı desteği gerekir.","İshal genellikle bir hafta içinde düzelir; ancak bağırsak hasarı yüzünden gelişmenin toparlanması haftalar alabilir."],
 yo:[["Koksidiyoza karşı ilaçlar (toltrazuril, diklazuril, sülfonamid grubu gibi)","V","Paraziti baskılar; veteriner hekim reçetesiyle. Erken verildiğinde daha etkilidir."],["Sıvı ve elektrolit desteği","V/Ç","Kaybedilen suyu yerine koyar."],["Yeme katılan koruyucular","V","Riskli dönemlerde veteriner hekim ve yem fabrikası önerisiyle."]],
 ko:["Yemlik ve suluklar dışkı bulaşmayacak yükseklikte olsun; yerden yemleme yapılmasın.","Kuru altlık, seyrek yerleşim, yaş gruplarının ayrılması.","Sütten kesim ve nakil gibi stresli dönemlerde veteriner hekimle koruyucu program."],
 ye:"Yerden yemleme ve kirli su bulaşmayı artırır. Bazı büyütme ve besi yemlerinde koksidiyoza karşı katkı bulunur; etiketine bakın.",
 ac:["Kanlı ishal ve belirgin halsizlik varsa.","Sinirsel belirti görülürse."],
 sg:{kanli:5,ishal:4,zayif:3,ist:1},s:MSD+" (sığırlarda koksidiyoz)"});

H({k:"salmon",n:"Salmonelloz (salmonella enfeksiyonu)",g:[B,T,D],
 nd:"Salmonella bakterilerinin yaptığı, bağırsağı ve bazen bütün vücudu tutan bulaşıcı bir hastalıktır. Buzağılarda ağır ishal ve kana mikrop karışması, erginlerde ishal ve yavru atma yapabilir.",
 ne:["Hasta ya da taşıyıcı hayvanın dışkısıyla kirlenen yem, su, süt ve araç gereç.","Dışarıdan alınan hayvanlar, kemirgenler ve kuşlar.","Stres, kalabalık, kötü hijyen; ağız sütü yetersizliği."],
 be:["Yüksek ateş, durgunluk, iştahsızlık.","Sulu, kötü kokulu ishal."],
 bi:["Dışkıda kan, sümük ve bağırsak zarı parçaları.","Hızlı susuz kalma, yatma; kana karışırsa zatürre, eklem iltihabı, ani ölüm.","Gebe hayvanda yavru atma."],
 tc:["Ateşle birlikte kanlı ishal var mı?","Birden çok hayvan, farklı yaşlarda hastalanıyor mu?","Yeni hayvan alımı oldu mu?"],
 tv:["Dışkıdan ya da ölen hayvandan bakteri üretilmesi (kültür) ve antibiyotik duyarlılık testi."],
 su:["Hasta hayvanları ayırın; ayrı bakıcı ya da en son bakım.","Veteriner hekimi hemen arayın; ağır vakada damardan sıvı ve antibiyotik gerekir.","İyileşme bir–iki hafta sürebilir; bazı hayvanlar iyileşse de mikrop saçmaya devam eder.","Çiğ süt içmeyin, hasta hayvanın sütünü buzağıya vermeyin."],
 yo:[["Damardan ve ağızdan sıvı","V/Ç","Susuzluğu ve şoku düzeltir."],["Antibiyotik","V","Kana karışma riski nedeniyle veteriner hekim reçetesiyle; mümkünse duyarlılık testine göre seçilir."],["Ağrı kesici–yangı giderici","V","Ateşi ve bakteri zehirlerinin etkisini azaltır; veteriner hekim reçetesiyle."]],
 ko:["Yeni alınan hayvanı ayrı tutma (karantina).","Yem ve suyun dışkıyla, kuş ve fareyle kirlenmesini önleme.","Buzağı kovalarının ve doğum bölmesinin temizliği.","Sorunlu sürülerde veteriner hekimle aşı seçeneğini görüşün."],
 ac:["Ateşli, kanlı ishalli hayvan.","Birkaç hayvanda birden ağır ishal ya da ölüm."],
 zo:"İnsana bulaşır (çiğ süt, kirli el, hasta hayvanla temas). Eldiven kullanın, ellerinizi yıkayın, sütü kaynatmadan ya da pastörize etmeden tüketmeyin.",
 sg:{ishal:4,kanli:3,ates:3,ist:2,yat:1,atma:1,olum:1},s:MSD+" (salmonelloz); "+WOAH});

H({k:"zaturre",n:"Buzağı zatürresi (solunum hastalığı)",g:[B,D],
 nd:"Akciğerlerin iltihabıdır. Önce virüsler ve stres solunum yolunu zayıflatır, ardından bakteriler yerleşir. Buzağı ölümlerinin ishalden sonra en sık nedenidir; iyileşen buzağıda bile akciğer hasarı kalıp ileride verimi düşürebilir.",
 ne:["Virüsler (BRSV, PI3, IBR, BVD, korona) ve bakteriler (pastörella, mannheimia, mikoplazma).","Havasız, nemli, amonyak kokulu barınak; hava cereyanı.","Kalabalık ve farklı yaşların bir arada tutulması.","Ağız sütü yetersizliği; sütten kesme, nakil, boynuz köreltme gibi stresler; ani hava değişimi."],
 be:["Durgunluk, kulakların düşmesi, yeme geç gelme.","Ateş.","Sulu burun ve göz akıntısı, seyrek öksürük.","Solunum hızlanır."],
 bi:["Koyu, irinli burun akıntısı; sık ve derin öksürük.","Karından soluma, ağzı açık soluma, boynu uzatma.","Yem ve sütü bırakma, zayıflama; kulak iltihabı (baş eğik tutma)."],
 tc:["Sabah ilk iş buzağılara bakın: kulağı düşük, yeme gelmeyen, öksüren var mı?","Şüpheli buzağının ateşini ölçün.","Barınağa girince gözünüz yanıyor, amonyak kokusu alıyorsanız havalandırma yetersizdir."],
 tv:["Akciğerin dinlenmesi; gerekirse akciğer ultrasonu.","Burun sürüntüsü ya da akciğer yıkantısından etkenin belirlenmesi; sorun sürüyorsa ölen hayvanda inceleme."],
 su:["Hasta buzağıyı erken yakalamak en önemli adımdır; ateşli, durgun buzağı için aynı gün veteriner hekimi arayın.","Buzağıyı cereyansız, kuru, temiz havalı bir yere alın; su ve yeme kolay ulaşsın.","Veteriner hekimin başladığı tedavi, belirtiler geçse bile söylenen süre tamamlanmadan bırakılmaz.","Erken tedavide çoğu buzağı birkaç gün içinde toparlar. İki–üç gün içinde ateş düşmüyor ve iştah dönmüyorsa veteriner hekime yeniden haber verin; ilaç değişikliği gerekebilir.","Tekrarlayan ya da geç tedavi edilen buzağıda kalıcı akciğer hasarı ve gelişme geriliği kalabilir."],
 yo:[["Antibiyotik","V","Bakteriyel zatürrede temel tedavi; veteriner hekim reçetesiyle, söylenen süre boyunca."],["Ağrı kesici–yangı giderici (ateş düşürücü)","V","Ateşi düşürür, akciğer hasarını azaltır, iştahı açar; veteriner hekim reçetesiyle."],["Destek bakımı","Ç","Temiz hava, kuru yatak, taze su, lezzetli yem; hasta buzağının ayrılması."],["Sıvı desteği","V","Su içmeyen, düşkün buzağıda."]],
 ko:["Zamanında ağız sütü.","İyi havalandırma: hava temiz ama cereyansız; altlık kuru.","Yaş gruplarını ayırma, kalabalıktan kaçınma; hepsi içeri–hepsi dışarı düzeni.","Sütten kesme, nakil ve boynuz köreltmenin aynı günlere getirilmemesi.","Solunum aşıları (IBR, BVD, PI3, BRSV; pastörella/mannheimia): veteriner hekimin işletmeye göre kuracağı programla."],
 ye:"Yetersiz süt ya da mama alan, enerji ve protein açığı olan buzağının direnci düşer. Küflü, tozlu yem ve saman solunum yolunu tahriş eder.",
 ac:["Ağzı açık, karından soluyan buzağı.","Yüksek ateşle birlikte emmeyi bırakma.","Kısa sürede birkaç buzağının hastalanması."],
 sg:{oksuruk:4,nefes:4,ates:3,burun:3,ist:2,goz:1,zayif:1},s:MSD+" (sığırlarda solunum hastalığı kompleksi; buzağıda enzootik pnömoni)"});

H({k:"gobek",n:"Göbek iltihabı ve eklem iltihabı",g:[B],
 nd:"Doğumdan sonra açık kalan göbek kordonundan mikrop girmesiyle oluşur. Mikrop göbekte kalabilir ya da kana karışıp eklemlere (eklem iltihabı), karaciğere ve başka organlara yerleşebilir.",
 ne:["Kirli, ıslak doğum bölmesi ve buzağı yatağı.","Göbeğin doğumdan sonra dezenfekte edilmemesi.","Ağız sütü yetersizliği.","Buzağıların birbirinin göbeğini emmesi."],
 be:["Göbek şiş, sıcak, ağrılı; ıslak ya da akıntılı.","Buzağı durgun, ateşli; emme isteği azalır."],
 bi:["Göbekten irin gelmesi, sertleşme, göbek fıtığıyla karışabilen şişlik.","Bir ya da birkaç eklemde (diz, ön diz, topuk) sıcak, ağrılı şişlik; topallık, ayağa kalkmak istememe.","Zayıflama, gelişme geriliği."],
 tc:["İlk iki hafta her gün göbeğe elle bakın: kalem kalınlığından fazla, sıcak ya da ağrılı mı?","Topallayan küçük buzağıda eklemleri karşılaştırın; çoğu zaman neden göbektir."],
 tv:["Göbeğin elle ve ultrasonla muayenesi (karın içine uzanan iltihap var mı).","Eklem sıvısının incelenmesi."],
 su:["Göbekte şişlik ya da akıntı fark edilir edilmez veteriner hekimi arayın; erken tedavi eklemleri kurtarır.","Buzağıyı temiz, kuru altlığa alın.","Basit göbek iltihabı tedaviyle genellikle bir–iki haftada düzelir.","Eklem tutulmuşsa tedavi uzun ve sonuç belirsizdir; birden çok eklem tutulduysa iyileşme şansı düşüktür. Bir hafta içinde düzelme yoksa veteriner hekimle yeniden değerlendirin."],
 yo:[["Antibiyotik","V","Uzunca süre gerekir; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ağrıyı ve şişliği azaltır; veteriner hekim reçetesiyle."],["Apsenin açılması, göbeğin ameliyatla alınması","V","İrin toplanmışsa ya da iltihap karın içine uzanıyorsa."],["Eklemin yıkanması","V","Eklem iltihabında erken dönemde uygulanır."]],
 ko:["Temiz, kuru, bol altlıklı doğum bölmesi.","Doğumdan hemen sonra göbeğin uygun dezenfektanla (iyotlu çözelti gibi) batırılması; veteriner hekiminize hangi ürünü kullanacağınızı sorun.","Zamanında ağız sütü.","Buzağıların ayrı kulübede tutulması (birbirini emmesin)."],
 ac:["Eklemde şişlik ve topallık.","Göbek iltihabıyla birlikte ateş, emmeme, yatma."],
 sg:{gobek:5,topal:2,ates:2,ist:1,emme:1,zayif:1},s:MSD+" (buzağıda göbek enfeksiyonları ve septik artrit)"});

H({k:"abosis",n:"Buzağıda şişkinlik ve abomazum (şirden) şişmesi",g:[B],
 nd:"Süt emen buzağıda karnın gazla şişmesidir. Gaz ya işkembede (süt yanlış yere gittiğinde ya da sütten kesim döneminde) ya da asıl mide olan abomazumda (şirden) toplanır. Abomazum şişmesi çok hızlı ilerler ve saatler içinde öldürebilir.",
 ne:["Bir öğünde çok fazla süt ya da mama; düzensiz öğün saatleri.","Soğuk süt, yanlış yoğunlukta hazırlanmış mama, kirli kova.","Sütün işkembeye kaçması (kovadan hızlı içme, strese bağlı).","Abomazumda gaz yapan bakterilerin (klostridyum türleri) çoğalması.","Sütten kesim döneminde fazla kesif yem, az kaba yem."],
 be:["Öğünden kısa süre sonra karında şişlik (abomazum şişmesinde sağ alt ve iki yan).","Huzursuzluk, karnına tekme atma, diş gıcırdatma, emmeyi bırakma."],
 bi:["Karın davul gibi gerilir; buzağı sallandığında su şıpırtısı duyulur.","Zor soluma, yatma, soğuk bacaklar, şok.","Ani ölüm."],
 tc:["Ne zaman, ne kadar, hangi sıcaklıkta süt içti?","Şişlik karnın neresinde: yalnız sol üstte mi, iki yanda ve altta mı?","Buzağı ağrılı mı, soluması zor mu?"],
 tv:["Karnın dinlenmesi ve vurularak muayenesi, gerekirse ultrason.","Ölen buzağıda abomazumun incelenmesi."],
 su:["Karnı hızla şişen, ağrılı buzağı acildir: hemen veteriner hekimi arayın.","Veteriner gelene kadar süt ya da mama vermeyin; buzağıyı ayakta ve sakin tutun.","Kendiniz karnı delmeye çalışmayın.","Erken müdahalede buzağı aynı gün rahatlar; geç kalınan abomazum şişmesinde kayıp oranı yüksektir.","Tekrarlıyorsa beslenme düzenini veteriner hekimle birlikte gözden geçirin."],
 yo:[["Gazın boşaltılması (sonda ya da iğneyle)","V","Basıncı azaltır; yanlış yerden yapılan delme karın zarı iltihabına yol açar."],["Damardan sıvı ve şok tedavisi","V","Dolaşımı düzeltir."],["Antibiyotik","V","Gaz yapan bakterilere karşı; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ağrıyı ve bakteri zehirlerinin etkisini azaltır."],["Gaz giderici ve köpük kırıcı ürünler","V/Ç","İşkembe şişmesinde; veteriner hekimin önerdiği ürün ve şekilde."]],
 ko:["Süt her gün aynı saatte, aynı miktarda, vücut sıcaklığına yakın ve temiz kovayla verilsin.","Mama, paketindeki ölçüyle ve iyice karıştırılarak hazırlansın.","Günlük süt miktarı tek öğüne yığılmasın.","Buzağının önünde her zaman temiz su bulunsun.","Sorunlu sürülerde klostridial aşı programını veteriner hekimle görüşün."],
 ye:"En sık tetikleyici beslenme hatasıdır: büyük ve seyrek öğünler, yoğun hazırlanmış mama, soğuk süt. Sütten kesimde buzağı başlangıç yemine ve kaliteli kuru ota alıştırılarak geçilir.",
 ac:["Karın hızla şişiyor ve buzağı ağrılıysa.","Zor soluma, yatma, soğuk bacaklar."],
 sg:{sis:5,ist:2,yat:2,nefes:1,olum:2,emme:1},s:MSD+" (buzağıda abomazum şişmesi ve işkembe şişmesi)"});

H({k:"beyazkas",n:"Beyaz kas hastalığı (selenyum – E vitamini eksikliği)",g:[B],
 nd:"Selenyum ve E vitamini eksikliğinde kasların bozulmasıdır. Kalp kası tutulursa ani ölüm, bacak ve sırt kasları tutulursa sert yürüme ve kalkamama görülür. Genellikle ilk aylarda, hızlı büyüyen buzağılarda ortaya çıkar.",
 ne:["Toprağı selenyumca fakir bölgelerde yetişen yemler.","Gebe ineğin rasyonunda selenyum ve E vitamini eksikliği.","Uzun süre depolanmış, kalitesiz kuru ot ve saman (E vitamini azalır).","Buzağının ilk kez dışarı çıkıp birden hareket etmesi belirtileri ortaya çıkarabilir."],
 be:["Sert, kısa adımlarla yürüme; sırtı kambur tutma.","Çabuk yorulma, ayakta titreme.","Emme ve yutmada güçlük (dil ve yutak kasları)."],
 bi:["Ayağa kalkamama; buzağı uyanık ve iştahlıdır ama kalkamaz.","Zor ve hızlı soluma (göğüs kasları, kalp).","Ani ölüm (kalp kası tutulumu)."],
 tc:["Buzağı uyanık ama kasları sert ve güçsüz mü?","Sürüde başka buzağılarda da sert yürüyüş var mı?","Gebe ineklere mineral–vitamin verildi mi?"],
 tv:["Kanda kas enzimleri ve selenyum durumunun ölçülmesi.","Ölen buzağıda kasların incelenmesi (soluk, beyaz çizgili kas)."],
 su:["Şüphelenildiğinde veteriner hekimi arayın; selenyum ve E vitamini iğnesini veteriner hekim uygular.","Buzağıyı yumuşak altlıkta, sakin tutun; zorla yürütmeyin.","Emebiliyorsa beslemeye devam edin; emmiyorsa veteriner hekim yol gösterir.","Bacak kası tipinde tedaviye yanıt genellikle birkaç gün içinde görülür. Kalp tutulmuşsa sonuç çoğu zaman kötüdür."],
 yo:[["Selenyum ve E vitamini (iğne)","V","Eksikliği giderir. Selenyumun fazlası zehirlidir; bu yüzden yalnız veteriner hekim uygular."],["Destek bakımı","Ç","Yumuşak yatak, dinlenme, emzirme desteği."]],
 ko:["Gebe ve kuru dönemdeki ineklerin rasyonunda yeterli selenyum ve E vitamini (mineral–vitamin karması).","Riskli bölgelerde gebe ineğe ya da yeni doğan buzağıya koruyucu uygulama: veteriner hekim kararıyla.","Buzağı başlangıç yemlerinin vitamin–mineral içeriğine dikkat."],
 ye:"Doğrudan beslenme hastalığıdır. Selenyum yasal sınırlar içinde yeme katılır; fazlası zehirlenme yapar, bu yüzden kendi başınıza ek selenyum vermeyin.",
 ac:["Zor soluyan ya da birden yere yığılan buzağı.","Kalkamayan buzağı."],
 sg:{yat:4,tit:3,nefes:2,olum:2,emme:2},s:MSD+" (beslenmeye bağlı kas bozukluğu); "+NAS});

H({k:"difteri",n:"Buzağı difterisi (ağız ve gırtlak iltihabı)",g:[B,D],
 nd:"Ağız içinde, yanakta ya da gırtlakta yerleşen bakteriyel (Fusobacterium necrophorum) bir iltihaptır. Ağız tipi daha hafiftir; gırtlak tipi nefes yolunu daraltır ve tehlikelidir.",
 ne:["Ağız içindeki küçük yaralardan mikrop girmesi: sert, kılçıklı ot, diş çıkarma, kirli emzik ve kova.","Kalabalık ve kirli bölmeler.","Geçirilmiş solunum yolu hastalığı gırtlak tipine zemin hazırlar."],
 be:["Yanakta dışarıdan fark edilen şişlik, salya akması.","Yemi çiğnemede isteksizlik, ağızda kötü koku.","Hafif ateş."],
 bi:["Gırtlak tipinde hırıltılı, sesli soluma; ıslak, ağrılı öksürük.","Yutma güçlüğü, yem ve suyun burundan gelmesi.","Boynu uzatıp ağzı açık soluma; zatürre gelişmesi."],
 tc:["Eldivenle ağzı açıp yanak içine ve dile bakın: sarı–gri, kötü kokulu yara var mı? (Isırık öyküsü ya da davranış değişikliği varsa dokunmayın, veteriner hekimi bekleyin.)","Soluk alırken hırıltı var mı?"],
 tv:["Ağız ve gırtlağın muayenesi (gerekirse aletle bakılarak)."],
 su:["Belirti görülünce veteriner hekimi arayın; erken tedavi edilen ağız tipi genellikle bir hafta içinde düzelir.","Yumuşak, lezzetli yem ve temiz su verin.","Gırtlak tipinde tedavi daha uzun sürer; nefes darlığı artarsa acildir.","Hasta buzağıyı ayırın; kova ve emzikleri dezenfekte edin."],
 yo:[["Antibiyotik","V","Temel tedavi; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Şişliği azaltır, solumayı ve yemeyi kolaylaştırır."],["Nefes yolunun açılması (soluk borusuna geçici delik)","V","Boğulma tehlikesinde acil girişim."]],
 ko:["Temiz kova, emzik ve yemlik.","Sert, dikenli kaba yemlerden kaçınma.","Kalabalığın azaltılması, hasta buzağının ayrılması."],
 ye:"Çok sert, kılçıklı ya da dikenli kaba yem ağız içini yaralayarak hastalığa kapı açar.",
 ac:["Hırıltılı ve zor soluma, ağzı açık soluma.","Yutamama."],
 sg:{salya:4,nefes:3,oksuruk:2,ist:2,ates:1},s:MSD+" (buzağı difterisi, nekrotik laringitis)"});

H({k:"mantar",n:"Mantar (trikofiti, kellik)",g:[B,D,E],
 nd:"Deri ve kılları tutan bulaşıcı bir mantar hastalığıdır. Genç hayvanlarda, kışın kapalı ve kalabalık barınaklarda sık görülür. Hayatı tehdit etmez ama hızla yayılır ve insana bulaşır.",
 ne:["Hasta hayvanla ya da onun sürtündüğü direk, yemlik, tımar fırçası, halatla temas.","Karanlık, nemli, kalabalık barınak; güneş görmeme.","Düşük direnç: yetersiz beslenme, başka hastalık, parazit."],
 be:["Göz çevresi, baş ve boyunda bozuk para büyüklüğünde, yuvarlak, kılsız lekeler."],
 bi:["Lekeler gri–beyaz, kalın kabuklarla kaplanır ve çoğalır; boyun, sırt ve sağrıya yayılır.","Genellikle kaşıntı azdır."],
 tc:["Yuvarlak, kabuklu, kılsız lekeler tipiktir.","Bakıcıların kolunda, boynunda yuvarlak kızarık leke var mı?"],
 tv:["Kıl ve kabuk örneğinin mikroskopla incelenmesi ya da mantar kültürü.","Uyuz ve bitten ayırt edilmesi."],
 su:["Hasta hayvanları mümkünse ayırın; eldivenle dokunun.","Veteriner hekim mantara karşı sürülen ya da yıkama şeklinde ilaç önerir; yaygın vakada tedavi edici aşı uygulanabilir.","Hastalık çoğu zaman bir–dört ay içinde kendiliğinden de iyileşir; tedavi yayılmayı ve süreyi azaltır.","Barınağı, direkleri ve malzemeyi temizleyip mantara etkili dezenfektan kullanın."],
 yo:[["Mantara karşı sürme ya da yıkama ilaçları","V/Ç","Lekelere ve çevresine uygulanır; veteriner hekimin önerdiği ürünle."],["Mantar aşısı","V","Hem koruyucu hem tedaviye yardımcı olarak kullanılabilir; prospektüse göre."],["Barınak temizliği ve dezenfeksiyon","Ç","Mantar sporları çevrede yıllarca canlı kalabilir."]],
 ko:["Güneş alan, kuru, havadar barınak.","Yeni alınan hayvanların kontrolü ve ayrı tutulması.","Tımar malzemesinin ortak kullanılmaması.","Sorunlu işletmede genç hayvanlara mantar aşısı (veteriner hekimle)."],
 ye:"Dengeli beslenen, vitamin–mineral açığı olmayan hayvanlarda daha hafif geçer.",
 ac:["Acil değildir; ancak lekeler hızla yayılıyor ya da insanlarda görülüyorsa veteriner hekime (insanlar için hekime) başvurun."],
 zo:"İnsana bulaşır; deride yuvarlak, kaşıntılı, kızarık halkalar yapar. Hasta hayvana eldivenle dokunun, sonra elinizi ve kolunuzu sabunla yıkayın.",
 sg:{deri:5},s:MSD+" (sığırlarda dermatofitoz)"});

H({k:"bituyuz",n:"Bit ve uyuz",g:HEP,
 nd:"Derinin üstünde (bit) ya da içinde (uyuz akarları) yaşayan dış parazitlerdir. En çok kışın, kapalı ve kalabalık barınakta artar. Kaşıntı, huzursuzluk, tüy dökülmesi ve verim kaybı yapar.",
 ne:["Hayvandan hayvana temas; yeni alınan parazitli hayvan.","Kış ayları, uzun kıl örtüsü, kalabalık barınak.","Zayıf, kötü beslenen hayvanlarda daha ağır seyreder."],
 be:["Kaşınma, sürtünme, yalanma; huzursuzluk.","Boyun, omuz, sırt ve kuyruk sokumunda tüy dökülmesi."],
 bi:["Deride kalınlaşma, kabuk, yara; kanlı sıyrıklar.","Ağır bit yükünde kansızlık (özellikle buzağıda), zayıflama, süt ve canlı ağırlık kaybı."],
 tc:["Kılları ayırıp deriye iyi ışıkta bakın: hareket eden bitler ve kıla yapışık yumurtalar (sirke) görülebilir.","Kaşıntı gruptaki çoğu hayvanda mı?"],
 tv:["Deri kazıntısının mikroskopla incelenmesi (uyuz akarı türü).","Mantar ve diğer deri hastalıklarından ayırma."],
 su:["Veteriner hekim parazitin türüne göre ilacı ve uygulama şeklini (sırta dökme, iğne, yıkama) belirler.","Yalnız kaşınan hayvan değil, temas eden bütün grup aynı anda ilaçlanır.","Çoğu ilaç yumurtalara etkisizdir; veteriner hekim gerekirse tekrar uygulama zamanını söyler.","Kaşıntı genellikle bir–iki hafta içinde azalır; deri ve tüylerin düzelmesi daha uzun sürer."],
 yo:[["Dış parazit ilaçları (sırta dökme, püskürtme ya da iğne)","V/Ç","Parazitleri öldürür; veteriner hekimin önerdiği ürün. Sağılan hayvanda süt arınma süresi olan ürünlere dikkat edilir."],["Barınak ve malzeme temizliği","Ç","Yeniden bulaşmayı azaltır."]],
 ko:["Sonbaharda, hayvanlar içeri alınırken sürü kontrolü ve gerekirse toplu ilaçlama (veteriner hekimle).","Yeni alınan hayvanın kontrolü ve ilaçlanması.","Kalabalığın azaltılması, iyi beslenme."],
 ac:["Acil değildir; solgun, halsiz buzağıda ağır bit yükü varsa veteriner hekime gösterin."],
 ar:"Dış parazit ilaçlarının çoğunun süt ve et için arınma süresi vardır; sağılan hayvanda kullanılacak ürünü ve süresini veteriner hekiminize sorun.",
 sg:{deri:4,zayif:1,solgun:1},s:MSD+" (sığırlarda bit ve uyuz)"});

H({k:"zayifdogan",n:"Doğuştan zayıflık (zayıf buzağı)",g:[B],
 nd:"Buzağının canlı doğup ilk saatlerde ayağa kalkamaması, emmemesi ya da çok güçsüz olmasıdır. Tek bir hastalık değil, birçok nedenin ortak sonucudur.",
 ne:["Uzun ve güç doğum: oksijensiz kalma, kanın asitleşmesi.","Erken doğum, ikizlik.","Gebe ineğin yetersiz beslenmesi (enerji, protein, selenyum, iyot, E ve A vitamini).","Gebelikte geçirilen enfeksiyonlar (BVD, neospora, leptospira gibi).","Soğukta doğup üşüme."],
 be:["Doğumdan sonra uzun süre başını kaldıramama, göğüs üstü oturamama.","Emme refleksi zayıf; dil ve baş şiş olabilir (güç doğum)."],
 bi:["Vücut ısısında düşme, soğuk ağız ve bacaklar.","Ağız sütünü alamadığı için ilk hafta ishal ve zatürre."],
 tc:["Buzağı doğumdan sonra birkaç dakika içinde başını kaldırıp göğüs üstü oturmalı, bir saat civarında ayağa kalkmaya çalışmalıdır.","Parmağınızı ağzına verin: emiyor mu?","Titriyor mu, ağız içi soğuk mu?"],
 tv:["Genel muayene, vücut ısısı, solunum ve kalbin değerlendirilmesi.","Sürüde sık görülüyorsa ölü ve zayıf doğanlarda laboratuvar incelemesi; anaların beslenme ve hastalık yönünden taranması."],
 su:["Buzağıyı göğüs üstü oturtun, burun ve ağzındaki sıvıyı temizleyin, kuru bezle ovarak kurulayın.","Üşümesini önleyin: kuru altlık, battaniye, ısıtıcı lamba.","Emmiyorsa ağız sütünü sondayla vermek gerekir; bunu veteriner hekim ya da eğitimli kişi yapar.","İlk bir–iki gün içinde emmeye başlayan buzağıların çoğu toparlar. Emme isteği gelmiyorsa veteriner hekim altta yatan nedeni araştırır."],
 yo:[["Isıtma ve kurulama","Ç","Vücut ısısını korur."],["Sondayla ağız sütü","V/Ç","Emmeyen buzağıya bağışıklık ve enerji sağlar."],["Damardan sıvı, şeker ve asit giderici","V","Oksijensiz kalmış, düşkün buzağıda."],["Solunum desteği","V","Soluk almakta zorlanan buzağıda."]],
 ko:["Kuru dönem ve gebeliğin son aylarında dengeli rasyon; mineral–vitamin eksikliğinin giderilmesi.","Doğumların izlenmesi, güç doğuma zamanında yardım.","Temiz, kuru, rüzgâr almayan doğum bölmesi.","Üreme hastalıklarına karşı aşı ve sürü taraması (veteriner hekimle)."],
 ye:"Gebeliğin son döneminde yetersiz enerji ve protein, selenyum, iyot ve vitamin eksikliği zayıf buzağı doğumunu artırır. Aşırı yağlı inekte güç doğum daha sıktır.",
 ac:["Doğumdan sonra soluk almıyor ya da düzensiz soluyorsa.","Bir–iki saat içinde başını kaldırıp emmiyorsa."],
 sg:{emme:5,yat:2,tit:1},s:MSD+" (yeni doğan buzağının bakımı ve zayıf buzağı)"});

H({k:"kesme",n:"Sütten kesme sonrası sorunlar",g:[B],
 nd:"Buzağı sütten kesildiğinde işkembesi katı yemi sindirmeye hazır değilse büyüme durur, karın sarkar, tüyler matlaşır. Bu dönemde şişkinlik, ishal ve zatürre de artar.",
 ne:["Buzağının yeterince başlangıç yemi yemeden sütten kesilmesi.","Sütün bir günde, birden kesilmesi.","Sütten kesme ile birlikte yer değiştirme, gruplama, aşı, boynuz köreltme gibi streslerin üst üste gelmesi.","Suyun yetersiz ya da kirli olması."],
 be:["Yeme isteksizlik, böğürme, huzursuzluk.","Canlı ağırlık artışının durması."],
 bi:["Sarkık karın, mat ve uzun tüy, zayıflama.","Yumuşak dışkı ya da şişkinlik; öksürük."],
 tc:["Buzağı sütten kesilirken günlük ne kadar başlangıç yemi yiyordu?","Önünde her zaman temiz su var mı?","Sütten kesimle aynı hafta başka neler yapıldı?"],
 tv:["Parazit, koksidiyoz ve solunum hastalığı yönünden muayene; gerekirse dışkı incelemesi."],
 su:["Buzağıyı tanıdığı yerde ve yemde bir süre daha tutun.","Lezzetli başlangıç yemi, kaliteli kuru ot ve temiz su sağlayın.","Hastalık belirtisi (ishal, öksürük, ateş) varsa veteriner hekime gösterin.","Düzgün yönetimde buzağı genellikle bir–iki hafta içinde yeniden büyümeye başlar."],
 yo:[["Beslenme düzeltmesi","Ç","Asıl tedavi: başlangıç yemine erişim, su, kaliteli kaba yem."],["Altta yatan hastalığın tedavisi","V","Koksidiyoz, parazit ya da zatürre varsa veteriner hekim reçetesiyle."]],
 ko:["Buzağıya ilk haftadan itibaren başlangıç yemi ve su sunulması.","Süt miktarının kademeli azaltılarak kesilmesi.","Sütten kesme haftasında başka stres yaratmama; yer değişimini sonraya bırakma."],
 ye:"İşkembenin gelişmesini sağlayan şey buzağı başlangıç yemidir. Buzağı birkaç gün üst üste yeterli miktarda başlangıç yemi yemeden sütten kesilmemelidir; ölçüyü veteriner hekiminiz ya da yem danışmanınızla belirleyin.",
 ac:["Karında hızlı şişme.","Yem yemeyen, ateşli, öksüren buzağı."],
 sg:{zayif:4,ist:2,ishal:1,sis:1},s:MSD+" (buzağı besleme ve sütten kesme); "+NAS});

/* ================= DÜVE ================= */
H({k:"icparazit",n:"İç parazitler (mide–bağırsak kurtları, akciğer kurdu, karaciğer kelebeği)",g:[D,B,E,T],
 nd:"Sindirim kanalında, akciğerde ya da karaciğerde yaşayan kurtlardır. En çok ilk kez meraya çıkan genç hayvanları etkiler. Çoğu zaman belirgin hastalık yapmadan büyümeyi ve verimi düşürür.",
 ne:["Merada parazit yumurta ve larvalarıyla bulaşık otun yenmesi.","Aynı meranın her yıl genç hayvanlarca yoğun otlatılması.","Karaciğer kelebeği: sulak, bataklık alanlar ve su kenarı otları (ara konak salyangoz).","İlaçlamanın hiç yapılmaması ya da yanlış zamanda, hep aynı ilaçla yapılması."],
 be:["Gelişme geriliği, mat ve karışık tüy.","Yumuşak dışkı, arka tarafın kirli olması.","Akciğer kurdunda: merada başlayan öksürük, koşturulunca artan soluma güçlüğü."],
 bi:["Sulu ishal, zayıflama, çene altında yumuşak şişlik (ödem).","Kansızlık: göz kapağı içi ve ağız içi soluk.","Akciğer kurdunda boynu uzatıp ağzı açık soluma; karaciğer kelebeğinde zayıflama ve süt kaybı."],
 tc:["Merada otlayan genç grupta zayıflama ve ishal var mı?","Göz kapağının iç yüzü pembe mi, soluk mu?","Öksürük merada mı başladı?"],
 tv:["Dışkıda parazit yumurtası ve larva incelemesi.","Kesimde karaciğer bulgularının (kelebek) sorulması; gerekirse kan ya da tank sütü testi."],
 su:["Önce dışkı incelemesi yaptırın; hangi parazitin olduğu bilinmeden ilaç seçmek hem parayı boşa harcar hem ilaca direnç geliştirir.","Veteriner hekim parazite, mevsime ve hayvanın yaşına göre ilacı seçer.","İlaçlamadan sonra iştah ve dışkı genellikle bir–iki hafta içinde düzelir.","Düzelme yoksa ilaca direnç ya da başka bir hastalık olabilir; veteriner hekimle dışkıyı yeniden kontrol ettirin."],
 yo:[["Parazit ilaçları (benzimidazol, makrosiklik lakton, levamizol grupları)","V/Ç","Mide–bağırsak ve akciğer kurtlarına etkilidir; veteriner hekimin önerdiği ürün, hayvanın ağırlığına göre prospektüsteki şekilde."],["Karaciğer kelebeği ilaçları","V","Kelebeğe özel ilaç gerekir; her kurt ilacı kelebeğe etki etmez."],["Destek: iyi besleme, temiz su","Ç","Toparlanmayı hızlandırır."]],
 ko:["Genç hayvanları temiz (o yıl sığır otlatılmamış) meraya çıkarma, mera değiştirme.","Sulak, bataklık alanların çevrilmesi.","Veteriner hekimle işletmeye özel, dışkı kontrolüne dayalı ilaçlama takvimi.","Riskli bölgelerde akciğer kurdu için koruyucu program."],
 ye:"Yetersiz protein ve mineral alan hayvan parazitten daha çok etkilenir. Meradan gelen parazit yükü, kesif yemle sağlanan büyümeyi geri götürür.",
 ac:["Ağzı açık, zor soluyan hayvan.","Çok solgun, ayakta duramayacak kadar halsiz hayvan."],
 ar:"Parazit ilaçlarının süt ve et için arınma süresi vardır; bazı ürünler sağılan ineklerde kullanılamaz. Veteriner hekiminize sorun.",
 sg:{zayif:4,ishal:3,solgun:3,oksuruk:2,sut:1},s:MSD+" (sığırlarda mide–bağırsak parazitleri, akciğer kurdu, karaciğer kelebeği)"});

H({k:"kenesinek",n:"Dış parazitler: kene, sinek ve nokra",g:HEP,
 nd:"Kene, kan emen ve rahatsız eden sinekler ile nokra (deri altında gelişen sinek kurdu) hayvanı huzursuz eder, kan emer ve hastalık taşır. Keneler kan parazitlerini, sinekler pembe göz ve yaz mastitisi etkenlerini, sokucu sinekler üç gün hastalığı gibi virüsleri bulaştırır.",
 ne:["İlkbahar–sonbahar arasında mera ve çalılık alanlar (kene).","Gübre birikintileri, ıslak yem artıkları, durgun su (sinek üremesi).","Mücadelenin mevsim başında değil, sorun büyüdükten sonra yapılması."],
 be:["Kulak içi, meme, kasık, kuyruk altı ve gerdanda keneler.","Sürekli kuyruk sallama, baş sallama, ayak vurma; bir araya toplanma.","Yemden ve otlamadan uzaklaşma."],
 bi:["Ağır kene yükünde kansızlık, zayıflama.","Sırt derisinde ceviz büyüklüğünde, delikli şişlikler (nokra; genellikle kış sonu–ilkbahar).","Kene ısırığından sonra ateş, kansızlık, sarılık (kan paraziti hastalıkları)."],
 tc:["Hayvanların kulak, koltuk altı, meme ve kuyruk altını düzenli yoklayın.","Sağımda ve yemlikte sinek sayısına bakın.","Kene gördükten sonraki haftalarda ateşli, solgun hayvan var mı?"],
 tv:["Kene türünün belirlenmesi; ateşli hayvanda kan yayması ile kan paraziti aranması."],
 su:["Veteriner hekimle mevsim başında bir mücadele takvimi yapın: hangi ilaç, hangi aralıkla, hangi hayvanlara.","Keneyi elle koparırken eldiven kullanın; çıplak elle ezmeyin.","Sinekle mücadelede önce üreme yerlerini kaldırın: gübreyi sık temizleyin, ıslak artık bırakmayın.","Kene sonrası ateş ve solgunluk görülürse aynı gün veteriner hekimi arayın."],
 yo:[["Dış parazit ilaçları (sırta dökme, püskürtme, kulak küpesi, iğne)","V/Ç","Kene, sinek ve nokraya karşı; veteriner hekimin önerdiği ürün ve aralıkla."],["Çevre mücadelesi","Ç","Gübre yönetimi, sinek tuzakları, barınak çatlaklarının kapatılması."]],
 ko:["Mevsim başında başlayan düzenli kene–sinek mücadelesi.","Gübrenin sık uzaklaştırılması, barınakta kuru zemin.","Yeni alınan hayvanların kene yönünden kontrolü."],
 ac:["Kene mevsiminde ateş, solgunluk, sarılık ya da koyu renkli idrar.","Kenelerin çok yoğun olduğu, halsiz hayvan."],
 zo:"Keneler insana da tutunur ve Kırım–Kongo kanamalı ateşi gibi ciddi hastalıkları bulaştırabilir. Keneyi çıplak elle koparmayın, ezmeyin; üzerinizde kene bulursanız sağlık kuruluşuna başvurun.",
 ar:"Dış parazit ilaçlarının çoğunun süt ve et için arınma süresi vardır; sağılan hayvanda kullanılacak ürünü veteriner hekiminize sorun.",
 sg:{deri:3,solgun:2,zayif:2,sut:1},s:MSD+" (sığırlarda keneler, sinekler ve hipodermoz); "+TOB});

H({k:"pembegoz",n:"Pembe göz (bulaşıcı keratokonjunktivit)",g:[D,B,E,T],
 nd:"Gözün ön yüzünün (kornea) ve göz kapağı zarının bulaşıcı iltihabıdır. Etken çoğunlukla Moraxella bovis bakterisidir. Yaz aylarında, sinekli ve güneşli havada, genç hayvanlarda salgın yapar.",
 ne:["Sinekler mikrobu gözden göze taşır.","Güneş ışığı, toz, uzun ve kılçıklı ot gözü tahriş eder.","Hayvanların yemlikte baş başa durması; yeni alınan taşıyıcı hayvan."],
 be:["Bol gözyaşı; göz altındaki tüyler ıslak.","Işıktan kaçınma, gözü kısma.","Göz akı kızarık."],
 bi:["Gözün ortasında beyaz–mavi bulanık leke, ardından yara (ülser).","Göz tamamen beyazlaşır; ağır vakada göz delinir ve kalıcı körlük kalır.","Ağrı nedeniyle yem yemede azalma, canlı ağırlık kaybı."],
 tc:["Gözü yaşaran hayvanı aynı gün yakından inceleyin: gözün ortasında leke var mı?","Tek göz mü, iki göz mü; grupta kaç hayvanda var?"],
 tv:["Göz muayenesi; gerekirse boyayla yara kontrolü ve sürüntüden etken belirleme.","IBR gibi göz akıntısı yapan başka hastalıklardan ayırma."],
 su:["Gözü yaşaran hayvanı gölgeli bir yere ayırın ve veteriner hekime gösterin; erken tedavi gözü kurtarır.","Tedavi edilen göz genellikle bir–iki hafta içinde iyileşir; bulanıklığın açılması birkaç hafta sürebilir.","Yara derinleşiyor ya da göz dışarı doğru bombeleşiyorsa veteriner hekime hemen yeniden haber verin.","Sinek mücadelesini aynı gün başlatın."],
 yo:[["Antibiyotik (göze ya da iğne ile)","V","Bakteriyi yok eder; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ağrıyı azaltır."],["Gözün korunması (göz bandı, göz kapağının geçici dikilmesi)","V","Derin yarada gözü ışık ve sinekten korur."],["Sinek mücadelesi","Ç","Yayılmayı durdurur."]],
 ko:["Yaz başında sinek mücadelesi.","Gölgelik; meradaki uzun, kılçıklı otların biçilmesi.","Hasta hayvanın ayrılması.","Sorunlu sürülerde aşı seçeneğini veteriner hekimle görüşün."],
 ye:"A vitamini ve iz mineral (bakır, selenyum) eksikliği göz yüzeyinin direncini düşürebilir.",
 ac:["Gözde derin yara, gözün bombeleşmesi ya da delinmesi.","Kısa sürede çok sayıda hayvanda görülmesi."],
 sg:{goz:5,ist:1},s:MSD+" (sığırlarda bulaşıcı keratokonjunktivit)"});

H({k:"buyume",n:"Düvede büyüme geriliği",g:[D,B],
 nd:"Düvenin yaşına göre boy ve ağırlık olarak geride kalmasıdır. Geri kalan düve geç tohumlanır, geç doğurur, doğumda zorlanır ve ilk laktasyonda az süt verir. Bir hastalık adı değil, araştırılması gereken bir sonuçtur.",
 ne:["Yetersiz ya da dengesiz besleme: enerji ve protein açığı, kalitesiz kaba yem.","İç parazitler ve koksidiyoz.","Buzağılıkta geçirilmiş zatürre ya da ağır ishal.","Kalabalık bölme, yemlikte yer darlığı; küçüklerin büyüklerle aynı grupta ezilmesi.","Mineral–vitamin eksikliği; BVD'li (kalıcı enfekte) hayvan."],
 be:["Yaşıtlarına göre kısa boy, dar göğüs.","Mat tüy, sarkık karın."],
 bi:["Tohumlama yaşına geldiği hâlde hedef ağırlığa ulaşamama, kızgınlık göstermeme.","Sık hastalanma."],
 tc:["Düveleri belirli aralıklarla tartın ya da göğüs çevresi ölçüsüyle izleyin; yaşına göre hedefle karşılaştırın.","Grupta hepsi mi geride, yoksa birkaç tanesi mi?","Yemlikte her hayvana yer var mı?"],
 tv:["Dışkı incelemesi (parazit, koksidiyoz).","Akciğerlerin muayenesi; gerekirse BVD testi ve kan mineral düzeyleri."],
 su:["Önce nedeni bulun: rasyon, parazit, eski akciğer hasarı, grup düzeni.","Rasyonu yaş ve ağırlığa göre düzelttirin; parazit varsa veteriner hekim reçetesiyle ilaçlama yapın.","Küçük ve zayıf düveleri ayrı gruba alın.","Nedeni düzeltilen düvede büyüme genellikle birkaç hafta içinde hızlanır; kalıcı akciğer hasarı olan ya da BVD'li hayvan toparlamaz, sürüden çıkarma kararı veteriner hekimle verilir."],
 yo:[["Rasyon düzeltmesi","Ç","Asıl tedavi; düve aşırı yağlandırılmadan, düzenli büyütülür."],["Parazit ve koksidiyoz tedavisi","V","Dışkı sonucuna göre, veteriner hekim reçetesiyle."],["Mineral–vitamin desteği","V/Ç","Eksiklik saptanırsa."]],
 ko:["Yaş ve ağırlığa göre gruplama; yemlikte yeterli yer, temiz su.","Buzağı döneminde zatürre ve ishalin önlenmesi.","Düzenli tartı ve kayıt.","Parazit kontrol programı."],
 ye:"Düve ne aç bırakılmalı ne yağlandırılmalıdır. Hedef, ilk tohumlamaya erişkin ağırlığının yarısından biraz fazlasıyla ulaşmasıdır; ölçüyü ırka göre yem danışmanınız ya da veteriner hekiminizle belirleyin.",
 ac:["Acil değildir; zayıflama hızlıysa ya da ishal, öksürük eşlik ediyorsa veteriner hekime gösterin."],
 sg:{zayif:5,kizgin:1},s:MSD+" (düve yetiştirme); "+NAS});

H({k:"doltutmama",n:"Düvede kızgınlık göstermeme ve döl tutmama",g:[D],
 nd:"Tohumlama yaşına gelmiş düvenin kızgınlık göstermemesi ya da tohumlandığı hâlde gebe kalmamasıdır. Çoğu zaman neden hastalık değil, büyüme ve kızgınlık takibidir.",
 ne:["Hedef ağırlığa ulaşamama (yetersiz besleme) ya da aşırı yağlanma.","Kızgınlığın gözden kaçması; kısa ve gece görülen kızgınlık.","Yanlış zamanda tohumlama, sperma ve uygulama hataları.","Doğuştan üreme organı bozuklukları; erkek ikiz eşi olan dişi buzağı (kısır kalır).","Üreme hastalıkları (BVD, IBR ve diğerleri), mineral eksiklikleri (fosfor, bakır, selenyum, iyot)."],
 be:["Yaşı geldiği hâlde kızgınlık belirtisi (atlama, atlanmaya izin verme, akıntı) görülmemesi.","Düzenli aralıklarla yeniden kızgınlığa gelme (gebe kalmama)."],
 bi:["Üç ve daha fazla tohumlamaya rağmen gebe kalmama.","İlk buzağılama yaşının gecikmesi."],
 tc:["Düvenin ağırlığı ve kondisyonu tohumlamaya uygun mu?","Kızgınlık günde en az iki–üç kez, sakin saatlerde izleniyor mu? Kayıt tutuluyor mu?","Düve erkek ikiz eşiyle mi doğdu?"],
 tv:["Üreme organlarının elle ve ultrasonla muayenesi.","Gerekirse üreme hastalıkları için kan testi; sperma ve tohumlama uygulamasının gözden geçirilmesi."],
 su:["Düveyi veteriner hekime muayene ettirin; yumurtalıklar çalışıyor mu, yapısal bir sorun var mı öğrenin.","Beslenme ve ağırlık sorunu varsa önce onu düzeltin.","Veteriner hekim gerekirse kızgınlığı düzenleyen hormon programı uygular.","İki–üç tohumlamada gebe kalmayan düve yeniden muayene edilmelidir; yapısal kısırlıkta tedavi yoktur."],
 yo:[["Kızgınlık takibinin düzeltilmesi","Ç","Kayıt, gözlem saatleri, yardımcı araçlar (kuyruk boyası gibi)."],["Kızgınlık düzenleyici hormonlar (prostaglandin, GnRH, progesteron araçları)","V","Yumurtalık döngüsünü düzenler; yalnız veteriner hekim uygular."],["Beslenme ve mineral düzeltmesi","Ç","Hedef ağırlık ve kondisyon."]],
 ko:["Düvelerin tartıyla izlenmesi; hedef ağırlıkta tohumlama.","Düzenli kızgınlık gözlemi ve kayıt.","Üreme hastalıklarına karşı tohumlamadan önce tamamlanan aşı programı (veteriner hekimle).","Dengeli mineral–vitamin."],
 ye:"Enerji açığı kızgınlığı geciktirir; aşırı yağlanma döl tutmayı ve ileride süt verimini bozar. Fosfor, bakır, selenyum ve iyot eksikliği üremeyi olumsuz etkiler.",
 ac:["Acil değildir; tohumlamadan sonra irinli akıntı ya da ateş görülürse veteriner hekime haber verin."],
 sg:{kizgin:5,zayif:1},s:MSD+" (sığırlarda üreme yönetimi ve kısırlık)"});

H({k:"gucdogum",n:"Güç doğum",g:[D,T],
 nd:"Doğumun kendi kendine ilerlememesi, yardım gerektirmesidir. En sık ilk doğumunu yapan düvelerde görülür. Geç kalınırsa buzağı ölür; ana rahim yırtılması, felç ve rahim iltihabı riskine girer.",
 ne:["Buzağının iri, düvenin leğeninin dar olması (erken tohumlama, iri ırk boğa).","Buzağının ters ya da yanlış duruşu (baş ya da bacak geride, arka geliş, ikiz).","Rahim ağzının açılmaması, rahim dönmesi.","Ananın güçsüzlüğü: süt humması (kalsiyum düşüklüğü), aşırı yağlılık ya da zayıflık."],
 be:["Huzursuzluk, kuyruk kaldırma, su kesesinin gelmesi.","Su kesesi geldikten sonra ıkınmaya rağmen ilerleme olmaması."],
 bi:["Yalnız bir ayağın, yalnız başın ya da yalnız kuyruğun görünmesi.","Kötü kokulu akıntı, ananın yorulup ıkınmayı bırakması.","Buzağının dilinin şişmesi, morarması."],
 tc:["Su kesesinin ne zaman geldiğini saatle not edin.","Görünen ayakların tabanı aşağı mı (ön geliş), yukarı mı (arka geliş) bakıyor?","Ana ıkınıyor mu, ilerleme var mı?"],
 tv:["Doğum yolunun elle muayenesi: buzağının duruşu, canlılığı, yolun açıklığı.","Çekme, düzeltme ya da sezaryen kararı."],
 su:["Sakin, temiz, kaymayan zeminli bir doğum bölmesi sağlayın; gereksiz müdahale etmeyin.","Su kesesi geldikten sonra düvede yaklaşık bir saat, inekte yarım saat içinde ilerleme yoksa ya da geliş yanlışsa veteriner hekimi arayın.","Müdahale edecekseniz elinizi ve ananın arkasını yıkayın, bol kayganlaştırıcı kullanın; yalnız ana ıkınırken ve en çok iki kişinin gücüyle çekin.","Buzağı düzgün gelmiyorsa çekmeyin; traktör, araç ya da aşırı güç asla kullanılmaz.","Doğumdan sonra ananın ayağa kalkmasını, sonun atılmasını ve ilk günlerde ateşini izleyin; buzağıya ağız sütünü geciktirmeyin."],
 yo:[["Buzağının duruşunun düzeltilmesi ve kontrollü çekme","V","Yanlış gelişte veteriner hekim düzeltir."],["Sezaryen (ameliyatla doğum)","V","Buzağı doğum yolundan geçemeyecekse; erken karar hem anayı hem buzağıyı kurtarır."],["Kalsiyum ve destek tedavisi","V","Rahim kasılması zayıf, kalsiyumu düşük anada."],["Ağrı kesici–yangı giderici, gerekirse antibiyotik","V","Zor doğum sonrası; veteriner hekim reçetesiyle."]],
 ko:["Düveleri yaşa değil, yeterli ağırlık ve boya ulaşınca tohumlama.","Düvelerde kolay doğum özelliği bilinen boğa sperması kullanma.","Gebeliğin sonunda aşırı yağlandırmama; kuru dönem beslemesine dikkat.","Doğumu yaklaşan hayvanların sık gözlenmesi, temiz doğum bölmesi."],
 ye:"Aşırı yağlı düve ve ineklerde doğum yolu daralır, doğum güçleşir. Kuru dönemde mineral dengesizliği süt hummasına ve zayıf rahim kasılmasına yol açar.",
 ac:["Su kesesi geldiği hâlde ilerleme yoksa.","Yanlış geliş (tek ayak, yalnız baş, kuyruk).","Ana yorgun düşmüş, akıntı kötü kokuyorsa."],
 sg:{dogum:2,yat:2,akinti:1},s:MSD+" (sığırlarda güç doğumun yönetimi)"});

H({k:"bvd",n:"BVD (sığırların viral ishali – mukozal hastalık)",g:HEP,o:1,
 nd:"Bir virüs hastalığıdır. Asıl zararı ishal değil, bağışıklığı baskılaması ve gebe hayvanda yavruyu etkilemesidir. Gebeliğin ilk aylarında bulaşırsa buzağı virüsü ömür boyu taşıyan ve saçan bir hayvan (kalıcı enfekte, PI) olarak doğar; sürüdeki hastalığın kaynağı bu hayvanlardır.",
 ne:["Kalıcı enfekte hayvanlarla temas (burun akıntısı, salya, dışkı, süt, sperma).","Dışarıdan gebe hayvan ya da test edilmemiş hayvan alınması.","Ortak mera, hayvan pazarı, kirli iğne ve araç gereç."],
 be:["Çoğu ergin hayvanda hafif geçer: kısa süreli ateş, iştahsızlık, süt düşmesi.","Buzağılarda zatürre ve ishalin artması (bağışıklık baskılanır)."],
 bi:["Döl tutmama, erken embriyo kaybı, yavru atma, ölü ya da sakat doğum.","Zayıf, gelişmeyen, sık hastalanan buzağılar (kalıcı enfekte).","Mukozal hastalık: ağızda yaralar, salya, şiddetli ishal, hızlı zayıflama ve ölüm."],
 tc:["Sürüde nedeni bulunamayan döl tutmama, yavru atma, zayıf buzağı ve sık buzağı hastalığı bir arada mı?","Yeni hayvan alımı ne zaman yapıldı?"],
 tv:["Kalıcı enfekte hayvanların bulunması için kulak dokusu ya da kan testi.","Tank sütü ve kan antikor testleri ile sürü durumunun belirlenmesi."],
 su:["Şüphe varsa veteriner hekimle sürü taraması planlayın.","Kalıcı enfekte hayvanlar tedavi edilemez; sürüden çıkarılır.","Hafif geçiren hayvan genellikle bir–iki haftada iyileşir; mukozal hastalık ölümcüldür.","Eşlik eden zatürre ve ishal veteriner hekimce tedavi edilir."],
 yo:[["Destek tedavisi (sıvı, ateş düşürücü, ikincil enfeksiyona antibiyotik)","V","Virüse doğrudan etkili ilaç yoktur; veteriner hekim reçetesiyle."],["Kalıcı enfekte hayvanların test edilip sürüden çıkarılması","V","Hastalığı sürüden silmenin tek yolu."],["Aşılama","V","Özellikle dişi hayvanlara tohumlamadan önce; prospektüse göre."]],
 ko:["Satın alınan her hayvanın (ve doğuracağı buzağının) test edilmesi; karantina.","Düve ve ineklere tohumlamadan önce tamamlanan BVD aşısı.","Yeni doğan buzağıların kulak dokusundan taranması (veteriner hekimle).","Ortak mera ve hayvan pazarı temasında dikkat."],
 ac:["Ağızda yaralarla birlikte şiddetli ishal ve hızlı çöküş (şap ile karışabilir; veteriner hekime haber verin).","Art arda yavru atmalar."],
 sg:{atma:3,kizgin:2,ishal:2,salya:2,zayif:2,ates:1,oksuruk:1},s:MSD+" (sığır viral ishali); "+WOAH});

H({k:"ibr",n:"IBR (sığırların bulaşıcı burun–soluk borusu iltihabı)",g:HEP,o:1,
 nd:"Bir herpes virüsünün yaptığı solunum ve üreme hastalığıdır. Hayvan iyileşse de virüs vücutta gizli kalır ve stres dönemlerinde yeniden saçılır. Besiye yeni giren hayvanlarda solunum hastalığı, süt sürülerinde yavru atma ve süt kaybı yapar.",
 ne:["Hasta ya da taşıyıcı hayvanın burun–göz akıntısı, soluğu; çiftleşme ve bulaşık sperma.","Nakil, gruplama, doğum gibi stresler gizli virüsü uyandırır.","Dışarıdan test edilmemiş hayvan alınması."],
 be:["Yüksek ateş, iştahsızlık, süt veriminde ani düşüş.","Bol, sulu burun ve göz akıntısı; burun ucu kızarık.","Öksürük."],
 bi:["Burun akıntısı koyulaşır, burun içinde yaralar ve kabuklar; zor soluma.","Gözde kızarıklık ve akıntı (pembe gözle karışabilir).","Gebe hayvanda haftalar sonra yavru atma.","Bakteriler eklenirse zatürre."],
 tc:["Grupta ateş, burun–göz akıntısı ve öksürük birlikte mi?","Yakın zamanda yeni hayvan geldi mi, nakil oldu mu?"],
 tv:["Burun–göz sürüntüsünden virüs aranması.","Kan antikor testi (aşılı hayvanla hastalığı geçirmiş hayvanı ayıran testler vardır)."],
 su:["Hasta hayvanları ayırın, veteriner hekimi arayın.","Tedavi destek amaçlıdır; ikincil zatürreyi önlemek için veteriner hekim antibiyotik başlayabilir.","Karmaşık olmayan vakalar genellikle bir–iki haftada iyileşir.","Zor soluma artıyor, hayvan yemiyorsa veteriner hekime yeniden haber verin."],
 yo:[["Ateş düşürücü–yangı giderici","V","Ateşi ve rahatsızlığı azaltır; veteriner hekim reçetesiyle."],["Antibiyotik","V","Virüse etkisizdir; yalnız eklenen bakteriyel zatürreye karşı."],["Aşılama","V","Hastalığın şiddetini ve yayılmayı azaltır. Bazı canlı aşılar gebe hayvanda kullanılmaz; prospektüse bakılır."]],
 ko:["Aşı programı (buzağı, düve, besiye giriş, tohumlama öncesi; veteriner hekimle).","Yeni alınan hayvanı ayrı tutma; test.","Güvenilir kaynaktan sperma.","Stresin azaltılması."],
 ac:["Ağzı açık soluyan hayvan.","Kısa sürede çok sayıda hayvanda ateş ve burun akıntısı.","Yavru atma dalgası."],
 sg:{burun:4,ates:3,oksuruk:3,goz:3,sut:2,atma:2,nefes:2,ist:1},s:MSD+" (sığırların enfeksiyöz rinotraheitisi); "+WOAH});

/* ================= BESİ ================= */
H({k:"asidoz",n:"Akut asidoz (tahıl zehirlenmesi)",g:[E,T,D],
 nd:"Hayvan alışık olmadığı miktarda tahıl ya da kesif yem yediğinde işkembede hızla asit birikir. İşkembe hareketi durur, vücut susuz kalır, kan asitleşir. Ağır vakalar bir–iki gün içinde ölebilir.",
 ne:["Yem deposuna ya da tahıl çuvalına girme.","Besiye alıştırmadan birden yüksek tahıllı rasyona geçme.","Yemleme saatinin kayması, aç kalan hayvanın birden çok yemesi.","İnce öğütülmüş tahıl; kaba yemin az olması."],
 be:["İştahsızlık, geviş getirmeme, durgunluk.","Karın sol tarafında dolgunluk, işkembe hareketsiz.","Karın ağrısı: karnına tekme atma, inleme."],
 bi:["Gri–sarı, köpüklü, ekşi kokulu ishal; dışkıda sindirilmemiş tane.","Çökük gözler, sendeleme, sarhoş gibi yürüme.","Yatma, bilinç bulanıklığı, ölüm.","Kurtulanlarda günler–haftalar sonra topallık (laminitis), karaciğer apsesi, işkembe iltihabı."],
 tc:["Hayvan ne yedi, ne kadar, ne zaman? Depoya giren başka hayvan var mı?","Geviş getiriyor mu? Dışkı nasıl?","Ayakta mı, sendeliyor mu?"],
 tv:["İşkembe sıvısının asitliğinin (pH) ölçülmesi.","Susuzluk ve kanın asitleşme derecesinin değerlendirilmesi."],
 su:["Fazla tahıl yediği anlaşılan hayvanı belirti beklemeden veteriner hekime bildirin; ilk saatlerdeki müdahale en etkilisidir.","Kesif yemi kaldırın, yalnız kuru ot verin. Suyu serbest bırakıp bırakmamayı veteriner hekime sorun.","Hayvanı yürütüp yormayın; yatanı göğüs üstünde tutun.","Hafif vakalar birkaç gün içinde yeme döner. Sendeleyen ya da yatan hayvanda sonuç şüphelidir ve yoğun tedavi gerekir.","İyileşen hayvanı sonraki haftalarda topallık yönünden izleyin."],
 yo:[["Ağızdan asit giderici (tampon) maddeler","V/Ç","İşkembedeki asidi azaltır; veteriner hekimin önerdiği ürün ve şekilde."],["Damardan sıvı ve kan asidini düzeltici","V","Ağır vakada hayat kurtarır."],["İşkembenin sondayla yıkanması ya da ameliyatla boşaltılması","V","Çok tahıl yemiş, ağır hayvanda."],["B1 vitamini (tiamin) ve ağrı kesici–yangı giderici","V","Sinir sistemini ve karaciğeri destekler; veteriner hekim reçetesiyle."],["Sağlıklı hayvandan işkembe sıvısı aktarımı","V","İşkembedeki yararlı mikropları yeniden kurar."]],
 ko:["Tahıllı rasyona iki–üç hafta içinde kademeli geçiş.","Yem deposu ve çuvalların hayvanların ulaşamayacağı şekilde kapatılması.","Her gün aynı saatte yemleme; yemliğin boş kalmaması.","Rasyonda yeterli uzunlukta kaba yem."],
 ye:"Doğrudan yem kaynaklıdır. Risk; tahılın miktarı, öğütme inceliği ve hayvanın alışıklığına bağlıdır. Arpa ve buğday mısırdan daha hızlı asit yapar. Kaba yem geviş ve tükürük yoluyla işkembeyi korur.",
 ac:["Tahıla girmiş hayvan (belirti olmasa bile).","Sendeleme, yatma.","Köpüklü, ekşi kokulu ishalle birlikte durgunluk."],
 sg:{ist:3,ishal:3,sis:2,kabiz:3,yat:2,tit:1,topal:1},s:MSD+" (tahıl yüklenmesi, işkembe asidozu); "+NAS});

H({k:"sara",n:"Gizli asidoz (SARA)",g:[T,E],
 nd:"İşkembe asitliğinin her gün birkaç saat boyunca gereğinden fazla artmasıdır. Hayvan hasta görünmez; ama yem tüketimi dalgalanır, süt yağı düşer, haftalar sonra topallık ve karaciğer apsesi ortaya çıkar. Sürü sorunudur.",
 ne:["Rasyonda kesif yem fazla, etkili lif (uzun kaba yem) az.","Karma yemin ayrışması: hayvanların taneyi seçip yemesi.","Doğumdan sonra kesif yemin hızlı artırılması.","Yemlikte yer darlığı, düzensiz yemleme, sıcak stresi."],
 be:["Yem tüketiminin günden güne dalgalanması.","Geviş getiren hayvan oranının azalması.","Dışkının grupta farklı farklı olması: bazısı sulu, köpüklü, içinde sindirilmemiş tane."],
 bi:["Süt yağının düşmesi.","Topallık (laminitis, taban ülseri) ve tırnak bozukluklarında artış.","Kondisyon kaybı; açıklanamayan apse, burun kanaması ve ani ölümler (karaciğer apsesine bağlı)."],
 tc:["Dinlenen ineklerin yarısından fazlası geviş getiriyor mu?","Dışkıyı elekten geçirin: uzun lif ve bütün tane çok mu?","Yemlikte hayvanlar yemi karıştırıp seçiyor mu? Süt yağı ve protein kayıtlarına bakın."],
 tv:["Bir grup hayvandan işkembe sıvısı alınıp asitliğinin ölçülmesi.","Rasyonun ve karma yem parçacık boyutunun değerlendirilmesi."],
 su:["Tek hayvanı değil rasyonu ve yemleme düzenini tedavi edin: veteriner hekim ve yem danışmanıyla birlikte gözden geçirin.","Kaba yem oranını ve parça boyunu düzeltin; kesif yemi öğünlere bölün.","Değişikliklerden sonra geviş ve dışkı genellikle bir–iki hafta içinde düzelir; süt yağı ve tırnak sorunlarının düzelmesi daha uzun sürer.","Topallayan hayvanlar ayrıca tırnak bakımına alınır."],
 yo:[["Rasyon düzeltmesi","Ç","Asıl çözüm: yeterli etkili lif, dengeli nişasta, karışımın ayrışmaması."],["Tampon maddeler (sodyum bikarbonat gibi) ve maya ürünleri","Ç","İşkembe asitliğini dengelemeye yardım eder; yem danışmanının önerdiği şekilde rasyona katılır."],["Yemleme yönetimi","Ç","Sık yem itme, yemlikte yeterli yer, düzenli saat."]],
 ko:["Rasyon değişikliklerinin kademeli yapılması.","Doğumdan sonra kesif yemin yavaş artırılması.","Karma yemin iyi karıştırılması; çok kuru karışıma su eklenmesi.","Geviş ve dışkının düzenli izlenmesi."],
 ye:"Tamamen besleme hastalığıdır. Nişasta ve şeker oranı, kaba yemin miktarı ve uzunluğu, tahılın öğütme inceliği belirleyicidir.",
 ac:["Acil değildir; ancak sürüde topallık ve ani ölümler artıyorsa veteriner hekimle sürü incelemesi yaptırın."],
 sg:{sut:2,topal:2,ishal:2,kabiz:1,zayif:2,ist:2},s:MSD+" (subakut işkembe asidozu); "+NAS});

H({k:"kcapse",n:"Karaciğer apsesi",g:[E],
 nd:"Asidoz işkembe duvarını yaralar; bakteriler buradan kana geçip karaciğere yerleşir ve irin keseleri (apse) oluşturur. Hayvan çoğu zaman belirti göstermez; canlı ağırlık artışı düşer ve kesimde karaciğer imha edilir.",
 ne:["Yüksek tahıllı, az kaba yemli besi rasyonu; tekrarlayan asidoz.","Rasyona hızlı geçiş, düzensiz yemleme.","İşkembe duvarının yabancı cisim ya da sert yemle yaralanması."],
 be:["Genellikle belirti yoktur.","Yem tüketiminde ve canlı ağırlık artışında azalma."],
 bi:["Zayıflama, aralıklı ateş, karın ağrısı.","Apse büyük damara açılırsa burun kanaması, kanlı öksürük, ani ölüm."],
 tc:["Besi grubunda nedeni belli olmayan zayıf kalan hayvanlar var mı?","Kesimhaneden karaciğer imha oranını öğrenin: en güvenilir gösterge budur."],
 tv:["Karaciğer ultrasonu (her apse görülemez); kan incelemeleri.","Kesim sonrası karaciğer muayenesi."],
 su:["Tek tek hayvanda teşhis güçtür; sorun grup düzeyinde, rasyon üzerinden çözülür.","Kesimhane geri bildirimi yüksekse veteriner hekim ve yem danışmanıyla rasyonu düzeltin.","Belirti veren hayvanda veteriner hekim uzun süreli tedavi deneyebilir; sonuç değişkendir.","Burun kanaması olan hayvan acildir ve çoğu kurtarılamaz."],
 yo:[["Rasyon ve yemleme düzeltmesi","Ç","Asidozu önlemek apseyi de önler."],["Antibiyotik","V","Belirti veren hayvanda veteriner hekim reçetesiyle; arınma süresi kesim planını etkiler."],["Yeme katılan koruyucular","V","Yalnız yasal olarak izin verilen ürünler, veteriner hekim ve yem fabrikası önerisiyle."]],
 ko:["Besi rasyonuna kademeli alıştırma.","Yeterli kaba yem ve düzenli yemleme saati.","Yemliğin boş kalmaması, aç hayvanın birden yüklenmemesi."],
 ye:"Asidozun sonucudur: tahıl oranı arttıkça ve kaba yem azaldıkça risk artar.",
 ac:["Burun kanaması, kanlı öksürük.","Ani ölüm."],
 sg:{zayif:3,ist:2,ates:1,olum:2,oksuruk:1},s:MSD+" (sığırlarda karaciğer apseleri)"});

H({k:"sisme",n:"Şişme (timpani; köpüklü ve gazlı)",g:[E,T,D],
 nd:"İşkembede oluşan gazın geğirmeyle atılamayıp birikmesidir. Köpüklü tipte gaz, yem içinde küçük kabarcıklar hâlinde hapsolur; gazlı (serbest gaz) tipte ise yemek borusu tıkanmış ya da işkembe hareketi durmuştur. Karın basıncı akciğeri ve kalbi sıkıştırır; ağır şişme dakikalar–saatler içinde öldürür.",
 ne:["Köpüklü: taze, körpe yonca ve üçgül gibi baklagiller; çiğli, ıslak mera; ince öğütülmüş yüksek tahıllı rasyon.","Gazlı: yemek borusunun tıkanması (patates, pancar, elma, koçan), asidoz, uzun süre yan yatma.","Tekrarlayan şişme: yabancı cisim, zatürre sonrası sinir hasarı, işkembe iltihabı."],
 be:["Sol açlık çukurunun dolması, karnın sol üstünün kabarması.","Yemeyi ve gevişi bırakma, huzursuzluk, karnına bakma."],
 bi:["Karın iki yandan davul gibi gerilir.","Ağzı açık, dili dışarıda soluma; boyun uzatma, salya.","Sendeleme, yere yığılma, ölüm."],
 tc:["Hayvan ne yedi: taze baklagil mi, fazla tahıl mı, yumru yem mi?","Sol açlık çukuruna parmakla vurun: davul sesi mi geliyor?","Salya akıtıyor, yutamıyor mu (tıkanma)?","Tek hayvan mı, birkaç hayvan mı?"],
 tv:["Mide sondası: gaz rahatça çıkıyorsa gazlı, köpük geliyorsa köpüklü şişme.","Yemek borusunun tıkanıklık yönünden muayenesi."],
 su:["Şişmeyi fark eder etmez veteriner hekimi arayın; soluk darlığı varsa durum çok acildir.","Hayvanı merada ya da yemin başında bırakmayın; ayakta tutun, ön tarafı yüksekte olacak şekilde durdurun ve yavaş yürütün.","Veteriner hekimin telefonda önerdiği köpük kırıcıyı ağızdan verin; yatan ya da yutamayan hayvana ağızdan sıvı vermeyin.","Sonda ve işkembenin delinmesi (trokar) veteriner hekim işidir. Hayvan boğulmak üzereyse ve veteriner yetişemiyorsa telefonda yönlendirme isteyin.","Rahatlayan hayvan genellikle aynı gün yeme döner. Şişme tekrarlıyorsa altta yatan neden araştırılır."],
 yo:[["Köpük kırıcılar (bitkisel ya da madeni yağ, poloksalen, simetikon içeren ürünler)","V/Ç","Köpüğü söndürür, gazın geğirmeyle çıkmasını sağlar."],["Mide sondası","V","Serbest gazı boşaltır; tıkanıklığı açmaya yardım eder."],["Trokar ya da işkembenin açılması","V","Hayatı tehdit eden şişmede acil girişim."],["Tekrarlayan şişmede kalıcı işkembe deliği (fistül)","V","Sürekli gaz toplayan hayvanda."]],
 ko:["Aç hayvanı taze baklagil merasına salmama; önce kuru ot yedirme.","Çiğli, ıslak yoncada otlatmama; baklagil–buğdaygil karışık mera.","Tahıllı rasyona kademeli geçiş, yeterli kaba yem, tahılı çok ince öğütmeme.","Yumru ve meyveleri doğrayarak ya da ezerek verme."],
 ye:"Köpüklü şişme doğrudan yeme bağlıdır: körpe baklagil ya da ince öğütülmüş yüksek tahıllı rasyon. Rasyondaki uzun kaba yem tükürüğü artırarak korur.",
 ac:["Zor soluma, ağzı açık soluma.","Karın hızla geriliyorsa.","Hayvan sendeliyor ya da yattıysa."],
 sg:{sis:5,nefes:3,ist:2,kabiz:1,salya:1,olum:2,yat:1},s:MSD+" (geviş getirenlerde şişme)"});

H({k:"nakil",n:"Solunum hastalığı kompleksi (nakil humması)",g:[E,D],
 nd:"Besiye yeni alınan ya da nakledilen hayvanlarda, genellikle ilk haftalarda görülen zatürredir. Nakil, açlık–susuzluk, yeni ortam ve farklı kaynaklardan hayvanların karışması bağışıklığı düşürür; virüslerin ardından bakteriler akciğere yerleşir. Besideki en önemli ölüm ve kayıp nedenidir.",
 ne:["Stres: uzun nakil, pazardan alım, sütten yeni kesilmiş olma, aç ve susuz kalma.","Farklı çiftliklerden hayvanların aynı bölmede karıştırılması.","Virüsler (IBR, BRSV, PI3, BVD) ve bakteriler (mannheimia, pastörella, histofilus, mikoplazma).","Tozlu, havasız, kalabalık barınak; ani hava değişimi."],
 be:["Yemliğe gelmeme ya da geç gelme, gruptan ayrı durma.","Baş ve kulaklar düşük, gözler donuk.","Ateş, sulu burun akıntısı, hafif öksürük."],
 bi:["Koyu burun akıntısı, sık ve ağrılı öksürük.","Karından ve ağzı açık soluma.","Yem ve suyu bırakma, hızlı zayıflama; müzmin hâle gelen hayvanda eklem ve kulak iltihabı."],
 tc:["Yeni gelen hayvanları ilk üç hafta günde iki kez, yemleme sırasında gözleyin.","Şüpheli hayvanın ateşini ölçün.","Yemliğe gelmeyen hayvan en erken işarettir."],
 tv:["Akciğerin dinlenmesi; gerekirse ultrason.","Sürüntü ya da ölen hayvandan etken ve antibiyotik duyarlılığının belirlenmesi."],
 su:["Durgun ve ateşli hayvanı aynı gün veteriner hekime bildirin; erken tedavi ölümü ve kalıcı akciğer hasarını önler.","Hasta hayvanı kolay yem ve su bulacağı, temiz havalı hasta bölmesine alın.","Tedavi veteriner hekimin söylediği süre tamamlanmadan bırakılmaz.","Erken yakalanan hayvanların çoğu iki–üç gün içinde toparlar. Bu sürede ateş düşmüyor, iştah dönmüyorsa veteriner hekim tedaviyi yeniden değerlendirir.","Tekrarlayan vakalarda tam iyileşme şansı düşer."],
 yo:[["Antibiyotik","V","Bakteriyel zatürrenin temel tedavisi; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ateşi düşürür, akciğer hasarını azaltır."],["Destek bakımı","Ç","Temiz hava, taze su, kaliteli kuru ot, sakin ortam."],["Girişte toplu koruyucu uygulama","V","Yalnız yüksek riskli partilerde, veteriner hekim kararıyla."]],
 ko:["Mümkünse tek kaynaktan, aşılı ve sütten kesileli bir süre olmuş hayvan alımı.","Yeni gelenleri ayrı bölmede tutma; ilk günler bol su ve kaliteli kuru ot, kesif yeme yavaş geçiş.","Solunum aşıları (IBR, BVD, PI3, BRSV; pastörella/mannheimia): tercihen nakilden önce, olmazsa hayvan dinlendikten sonra.","Kalabalığın ve tozun azaltılması, iyi havalandırma."],
 ye:"Yeni gelen hayvan az yer; ilk günlerde lezzetli, kaliteli kuru ot ve temiz su direnci artırır. Kesif yeme hızlı geçiş asidoz yaparak hastalığı ağırlaştırır.",
 ac:["Ağzı açık soluyan hayvan.","Aynı partide birkaç gün içinde çok sayıda hasta.","Ani ölüm."],
 sg:{oksuruk:4,nefes:4,ates:3,burun:3,ist:3,goz:1,zayif:1},s:MSD+" (sığırlarda solunum hastalığı kompleksi)"});

H({k:"idrartasi",n:"İdrar taşı (ürolitiyazis)",g:[E],
 nd:"İdrar yolunda mineral taşları oluşup idrar kanalını tıkamasıdır. Erkek besi hayvanlarında, özellikle erken kısırlaştırılanlarda görülür. İdrar çıkamazsa idrar kesesi ya da idrar kanalı yırtılır; hayvan birkaç gün içinde ölür.",
 ne:["Tahıl ağırlıklı, kaba yemi az rasyon: fosfor yüksek, kalsiyum düşük (kalsiyum–fosfor dengesi bozuk).","Az su içme: kış, donmuş ya da kirli su, uzak suluk.","Bazı bölgelerde suyun ve otların mineral yapısı (silis, oksalat)."],
 be:["Sık sık idrar yapma duruşu alma, ıkınma, kuyruk sallama.","İdrarın damla damla gelmesi ya da hiç gelmemesi.","Sünnet derisi kıllarında kum gibi kristaller.","Huzursuzluk, karnına tekme atma."],
 bi:["İştahın kesilmesi, diş gıcırdatma.","Karın altında ve sünnet derisi çevresinde yumuşak, soğuk şişlik (idrar kanalı yırtılması).","Karnın iki yandan sarkıp armut biçimini alması (idrar kesesi yırtılması); geçici rahatlama, ardından çöküş."],
 tc:["Hayvan idrar yapabiliyor mu? Bir süre izleyin.","Sünnet derisi kılları kuru mu, kristalli mi?","Karın altında şişlik var mı?"],
 tv:["Makattan muayenede dolu ve gergin idrar kesesinin hissedilmesi; ultrason.","Kanda üre düzeyleri; taşın türünün belirlenmesi."],
 su:["İdrar yapamayan erkek hayvan acildir: aynı gün veteriner hekimi arayın.","Veteriner gelene kadar zorla su içirmeyin.","Tam tıkanmada ilaç tedavisi çoğu zaman yetmez; ameliyat gerekir. Erken ameliyat edilen hayvan besiye devam edebilir ya da uygun zamanda kesime gönderilebilir.","Kese ya da kanal yırtıldıysa sonuç kötüdür; karar veteriner hekimle verilir.","Bir hayvanda görüldüyse grubun rasyonunu ve suyunu hemen gözden geçirin."],
 yo:[["Kas gevşetici ve ağrı kesici","V","Kısmi tıkanmada taşın geçmesine yardım edebilir."],["Ameliyat (idrar yolunun açılması, yeni çıkış oluşturulması)","V","Tam tıkanmada tek çözüm."],["İdrarı asitleştiren tuzlar (amonyum klorür gibi)","V/Ç","Bazı taş türlerinde koruyucu olarak yeme katılır; veteriner hekim ve yem danışmanı önerisiyle."]],
 ko:["Rasyonda kalsiyumun fosforun yaklaşık iki katı olması.","Her zaman temiz, kolay ulaşılan, kışın donmamış su; yeme yeterli tuz (su içmeyi artırır).","Yeterli kaba yem.","Riskli rasyonlarda idrarı asitleştiren katkı (yem danışmanıyla)."],
 ye:"Büyük ölçüde beslenme kaynaklıdır. Tahıl ve kepek fosforca zengin, kalsiyumca fakirdir; rasyona kireç taşı (kalsiyum kaynağı) eklenerek denge kurulur.",
 ac:["İdrar yapamama ya da damla damla idrar.","Karın altında şişlik, karnın sarkması."],
 sg:{idrar:5,ist:2,sis:1,kabiz:1},s:MSD+" (geviş getirenlerde ürolitiyazis); "+NAS});

H({k:"pem",n:"PEM (polioensefalomalasi, beyin yumuşaması)",g:[E,D,B],
 nd:"Beynin dış tabakasının hasar gördüğü bir sinir hastalığıdır. En sık B1 vitamini (tiamin) eksikliği ya da fazla kükürt alımıyla ilişkilidir. Genç ve hızlı büyütülen hayvanlarda görülür; erken tedavide iyileşme şansı yüksektir.",
 ne:["Yüksek tahıllı, az kaba yemli rasyon: işkembede tiamin üretimi bozulur, tiamini parçalayan bakteriler çoğalır.","Ani yem değişikliği.","Fazla kükürt: sülfatlı kuyu suyu, bazı yan ürünler (melas, damıtma artıkları) ve katkılar.","Tuz zehirlenmesi–susuzluk ve kurşun zehirlenmesi benzer tablo yapar."],
 be:["Gruptan ayrılma, amaçsız dolaşma, şaşkın bakış.","Körlük: nesnelere çarpma (göz bebekleri ışığa yanıt verir).","Başını duvara dayama, kulak ve yüz kaslarında seğirme."],
 bi:["Başın geriye, yukarı doğru çekilmesi (yıldıza bakma).","Sendeleme, yere düşme, bacaklarda kürek çekme hareketi, kasılma nöbetleri.","Tedavi edilmezse birkaç gün içinde ölüm."],
 tc:["Hayvan görüyor mu? Elinizi gözüne yaklaştırın, engel koyun.","Ateş genellikle yoktur.","Son günlerde rasyon ya da su kaynağı değişti mi?"],
 tv:["Sinir muayenesi; listeriozis, kuduz, kurşun ve tuz zehirlenmesi, sinirsel ketozisten ayırma.","Yem ve suda kükürt ölçümü; tedaviye yanıtın değerlendirilmesi."],
 su:["Kör gibi davranan, sendeleyen hayvanı hemen veteriner hekime bildirin; tedavi ilk saatlerde başlarsa en etkilidir.","Hayvanı sakin, karanlıkça, yumuşak altlıklı ve çarpıp yaralanmayacağı bir yere alın.","Veteriner hekim B1 vitaminini iğneyle verir; erken vakalarda düzelme genellikle bir gün içinde başlar.","Üç gün içinde belirgin düzelme yoksa beyin hasarı kalıcı olabilir; karar veteriner hekimle verilir.","Sinirsel belirtili hayvana dikkatle yaklaşın; kuduz olasılığı dışlanana kadar ağzına çıplak elle dokunmayın."],
 yo:[["B1 vitamini (tiamin) iğnesi","V","Temel tedavi; veteriner hekim uygular."],["Beyin ödemini azaltan ilaçlar ve yangı giderici","V","Ağır vakada."],["Nöbet kesici (sakinleştirici)","V","Kasılma nöbetlerinde."],["Rasyon düzeltmesi","Ç","Kaba yemi artırma; kükürt kaynağını kaldırma."]],
 ko:["Tahıllı rasyona kademeli geçiş, yeterli kaba yem.","Su ve yemin kükürt yükünün bilinmesi (özellikle kuyu suyu).","Yüksek riskli dönemde rasyona tiamin eklenmesini yem danışmanınızla görüşün."],
 ye:"Yüksek nişastalı rasyon ve kükürtçe zengin yem ya da su ile doğrudan ilişkilidir.",
 ac:["Körlük, sendeleme, başı geriye atma.","Kasılma nöbeti, yatma."],
 sg:{sinir:5,tit:3,yat:2,ist:1},s:MSD+" (polioensefalomalasi); "+NAS});

H({k:"entero",n:"Enterotoksemi (ani ölüm hastalığı)",g:[E,B,D],
 nd:"Bağırsakta normalde az sayıda bulunan Clostridium perfringens bakterisinin, uygun ortam bulunca hızla çoğalıp zehir (toksin) üretmesidir. Genellikle grubun en iyi yiyen, en gelişkin hayvanı aniden ölür.",
 ne:["Ani yem değişikliği; birden fazla tahıl, kesif yem ya da süt alma.","Çok iştahlı, hızlı büyüyen hayvan.","Aşısız ya da aşısı eksik sürü.","Bağırsak hareketini yavaşlatan durumlar."],
 be:["Çoğu zaman belirti görülmeden ölü bulunur.","Görülürse: ani durgunluk, karın ağrısı, karında şişkinlik."],
 bi:["Sinirsel belirtiler: sendeleme, kasılma, başı geriye atma.","Bazen kanlı ishal.","Saatler içinde ölüm; ölen hayvan hızla şişer."],
 tc:["Ölen hayvan grubun en iyi gelişenlerinden miydi?","Son günlerde yem değişti mi, miktar artırıldı mı?","Sürü klostridial aşı yapıldı mı, rapeli tamam mı?"],
 tv:["Ölümden kısa süre sonra yapılan inceleme (otopsi) ve bağırsak içeriğinde toksin aranması.","Önce şarbon olasılığının dışlanması."],
 su:["Ani ölümde hayvanı kesmeyin, açmayın; önce veteriner hekime haber verin (şarbon olasılığı dışlanmalıdır).","Kalan hayvanların kesif yemini azaltın, kaba yemi artırın.","Veteriner hekim grubun aşı durumuna göre acil aşılama planlar.","Belirti gösteren hayvanda tedavi çoğu zaman yetişmez; asıl çözüm korunmadır."],
 yo:[["Klostridial aşı (çok değerlikli)","V/Ç","Asıl çözüm; iki dozluk ilk aşılama ve düzenli rapel. Prospektüse göre."],["Antitoksin serum, antibiyotik ve sıvı","V","Erken yakalanan değerli hayvanda denenir; başarı sınırlıdır."],["Rasyon düzeltmesi","Ç","Ani değişikliklerden kaçınma."]],
 ko:["Buzağı, düve, besi ve gebe ineklerde klostridial karma aşı ve rapelleri.","Yem değişikliklerini kademeli yapma.","Besiye girişte aşının tamamlanması.","Gebe ineğin aşılanması buzağıyı ağız sütüyle korur."],
 ye:"Ani ve bol kesif yem, tahıl ya da süt bağırsakta bakterinin çoğalmasını tetikler.",
 ac:["Ani ölüm (kesmeyin, açmayın; veteriner hekime haber verin).","Sinirsel belirtilerle ani çöküş."],
 sg:{olum:5,sis:2,sinir:2,kanli:1,tit:1},s:MSD+" (klostridial enterotoksemiler)"});

H({k:"yanikara",n:"Yanıkara (klostridial kas iltihabı)",g:[E,D,B],
 nd:"Topraktaki Clostridium chauvoei bakterisinin sporlarının kasta çoğalıp zehir ve gaz üretmesidir. Genellikle altı ay–iki yaş arasındaki, iyi gelişen genç sığırlarda görülür ve çoğu zaman öldürür.",
 ne:["Sporlarla bulaşık mera ve topraktan sporların ağızdan alınması; sporlar kasta uykuda bekler.","Kasta ezilme, darbe, yoğun hareket sporu uyandırır.","Sel, toprak kazısı sonrası meralar; aşısız genç hayvan."],
 be:["Ani topallık, bir bacakta ya da sağrı, omuz, boyunda sıcak ve ağrılı şişlik.","Yüksek ateş, iştahsızlık, durgunluk."],
 bi:["Şişlik soğur, ağrısızlaşır; bastırınca çıtırtı (gaz) hissedilir, deri koyulaşır.","Hızlı çöküş, yatma; genellikle bir–iki gün içinde ölüm.","Çoğu hayvan ölü bulunur."],
 tc:["Genç, iyi gelişmiş bir hayvanda ani topallık ve kasta şişlik var mı?","Şişliğe bastırınca çıtırtı geliyor mu?","Sürü aşılı mı?"],
 tv:["Klinik muayene; ölen hayvanda inceleme ve kas örneğinden etken aranması (önce şarbon dışlanır)."],
 su:["Hemen veteriner hekimi arayın; yalnız çok erken başlanan yoğun tedavi sonuç verebilir.","Ölen hayvanı kesmeyin, açmayın; yetkililerin gösterdiği şekilde derine gömülür ya da imha edilir.","Kalan genç hayvanlar için veteriner hekim acil aşılama ve gerekirse koruyucu tedavi planlar.","Hayvanları o meradan uzaklaştırın."],
 yo:[["Yüksek doz antibiyotik (penisilin grubu)","V","Çok erken dönemde; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici ve sıvı","V","Destek."],["Klostridial aşı","V/Ç","Asıl çözüm; ucuz ve etkilidir."]],
 ko:["Genç hayvanlara meraya çıkmadan önce tamamlanan klostridial aşı ve yıllık rapel.","Ölen hayvanların merada bırakılmaması.","Sorunlu merada yalnız aşılı hayvan otlatma."],
 ac:["Ani topallıkla birlikte kasta şişlik ve ateş.","Ani ölüm."],
 sg:{topal:3,ates:3,olum:4,yat:2,ist:1},s:MSD+" (yanıkara); "+TOB});

H({k:"ayakcurugu",n:"Ayak çürüğü (tırnak arası iltihabı, piyeten)",g:[E,T,D],
 nd:"İki tırnak arasındaki derinin ve altındaki dokunun bakteriyel iltihabıdır (Fusobacterium necrophorum). Aniden başlayan belirgin topallık yapar. Erken tedaviyle çabuk iyileşir; geç kalınırsa iltihap ekleme iner.",
 ne:["Tırnak arası derisinin ıslak, çamurlu, gübreli zeminde yumuşaması.","Taşlı, anızlı, donmuş zeminde derinin yaralanması.","Suluk ve yemlik çevresinde birikmiş çamur.","Mineral (çinko, bakır) eksikliği deri ve tırnak direncini düşürür."],
 be:["Bir ayakta aniden başlayan topallık.","Tırnak üstünde ve bilekte iki yana eşit, sıcak, ağrılı şişlik; tırnaklar birbirinden ayrılır.","Hafif ateş, iştah ve süt azalması."],
 bi:["Tırnak arasında yarık, kötü kokulu, ölü dokulu yara.","Ayağa hiç basamama; iltihabın ekleme, tendona ilerlemesi (kalıcı topallık)."],
 tc:["Ayağı kaldırıp yıkayın, tırnak arasına bakın: yarık, kötü koku var mı?","Şişlik iki yana eşit mi? Tek taraflı şişlik daha çok tırnak içi sorunu ya da yabancı cisim düşündürür.","Tırnak arasına taş, çivi sıkışmış mı?"],
 tv:["Ayağın muayenesi; dijital dermatitis, taban ülseri, yabancı cisim ve eklem iltihabından ayırma."],
 su:["Topallayan hayvanı aynı gün ya da ertesi gün inceletin; erken tedavi edilen ayak çürüğü genellikle birkaç gün içinde belirgin düzelir.","Hayvanı kuru, temiz, yumuşak zemine alın.","Üç–dört gün içinde düzelme yoksa veteriner hekim ayağı yeniden muayene eder (derin iltihap, başka neden).","Birden çok hayvanda görülüyorsa zemin, çamur ve ayak banyosu düzenini gözden geçirin."],
 yo:[["Antibiyotik (iğne)","V","Temel tedavi; veteriner hekim reçetesiyle. Sağılan inekte süt arınma süresi kısa olan seçenekleri veteriner hekim bilir."],["Ağrı kesici–yangı giderici","V","Ağrıyı azaltır, hayvanın yeme gitmesini sağlar."],["Yaranın temizlenmesi, yerel ilaç ve gerekirse sargı","V/Ç","Ölü doku temizlenir."],["Derin iltihapta ameliyat","V","Eklem tutulduysa."]],
 ko:["Yürüme yolları, suluk ve yemlik çevresinin kuru ve çamursuz tutulması.","Gübrenin sık sıyrılması.","Düzenli ayak banyosu (veteriner hekimin önerdiği çözeltiyle) ve tırnak bakımı.","Rasyonda yeterli çinko ve bakır."],
 ye:"Çinko, bakır ve biotin tırnak ve deri sağlamlığına katkı yapar; eksikliklerinde ayak hastalıkları artar.",
 ac:["Ayağa hiç basamayan, ateşli hayvan.","Şişliğin bileğin üstüne doğru hızla yayılması."],
 sg:{topal:5,ates:1,sut:1,ist:1},s:MSD+" (sığırlarda interdigital nekrobasilloz)"});

H({k:"sicak",n:"Sıcak stresi",g:[E,T,D,B],
 nd:"Hava sıcaklığı ve nem arttığında hayvanın ürettiği ve aldığı ısıyı atamamasıdır. Yem tüketimi, süt ve canlı ağırlık artışı düşer, döl tutma bozulur; ağır durumda hayvan sıcak çarpmasından ölür. Nemli ve rüzgârsız günler en tehlikelisidir.",
 ne:["Yüksek sıcaklık ve nem; gece de serinlememesi.","Gölgesiz, havasız, kalabalık barınak; alçak çatı.","Yetersiz ya da ılık, kirli su; az suluk.","Yüksek verimli inek, besi sonuna yaklaşmış ağır hayvan, koyu renkli ve hasta hayvan daha çok etkilenir."],
 be:["Solunum sayısının artması, gölgede ve suluk başında toplanma.","Yem tüketiminin azalması, yemi gece yeme.","Ayakta durma, yatmama; salya artışı."],
 bi:["Ağzı açık, dili dışarıda soluma; boynu uzatma.","Süt veriminde ve süt yağında düşme; kızgınlığın silikleşmesi, döl tutmama.","Vücut ısısının çok yükselmesi, sendeleme, yere yığılma, ölüm."],
 tc:["Dinlenen hayvanların soluk sayısına bakın; ağzı açık soluyan var mı?","Hayvanların çoğu ayakta ve suluk başında mı?","Su yeterli, serin ve temiz mi? Her hayvan gölgeye sığıyor mu?"],
 tv:["Vücut ısısının ölçülmesi; zatürre gibi başka nedenlerden ayırma."],
 su:["Ağzı açık soluyan hayvanı hemen gölgeye alın; yürütüp yormayın.","Vücudunu bol suyla ıslatın ve vantilatörle ya da rüzgârla serinletin; ıslatıp havasız bırakmak işe yaramaz.","Serin su sunun, zorla içirmeyin.","Sendeleyen, yatan ya da serinletmeye rağmen düzelmeyen hayvan için veteriner hekimi arayın.","Hafif etkilenen hayvan serinleyince aynı gün düzelir; verim ve döl tutma üzerindeki etki haftalarca sürebilir."],
 yo:[["Serinletme (gölge, ıslatma, hava akımı)","Ç","Asıl tedavi."],["Damardan sıvı ve destek","V","Sıcak çarpmasında."],["Yemleme düzeni","Ç","Yemi sabah erken ve akşam serinliğinde verme."]],
 ko:["Yeterli gölge, yüksek ve havadar çatı, vantilatör ve sisleme–ıslatma sistemi.","Bol, temiz, serin su; suluk sayısının artırılması ve sık temizlenmesi.","Kalabalığın azaltılması; sıcak saatlerde nakil, aşı, kısırlaştırma gibi işlerin yapılmaması.","Yemin serin saatlerde ve taze verilmesi."],
 ye:"Sıcakta yem tüketimi düşer; rasyonun enerji yoğunluğu ve minerali (sodyum, potasyum, magnezyum) yeniden ayarlanır. Kaba yem kalitesi yükseltilir; ani ve fazla kesif yem artışı asidoz riskini büyütür.",
 ac:["Ağzı açık, dili dışarıda soluma.","Sendeleme, yere yığılma.","Sıcak günde birden çok hayvanın çökmesi."],
 sg:{nefes:5,ist:2,sut:2,salya:1,yat:1,kizgin:1},s:MSD+" (sıcak stresi); "+NAS});

H({k:"kuyruk",n:"Kuyruk ucu nekrozu",g:[E],
 nd:"Kapalı, ızgara ya da beton zeminli, kalabalık besi bölmelerinde kuyruk ucunun ezilip yaralanması ve çürümesidir. İltihap kuyruktan yukarı ilerleyip omuriliğe, eklemlere ve akciğere yayılabilir.",
 ne:["Kalabalık bölme: yatan hayvanın kuyruğuna basılması.","Izgara ve sert beton zemin, altlık olmaması.","Sıcak mevsim, sinek, ıslak ve kirli zemin.","Ağır besi hayvanları."],
 be:["Kuyruk ucunda şişlik, kıl dökülmesi, yara ve kabuk."],
 bi:["Kuyruk ucunun kararıp çürümesi, kötü koku, irin.","İltihabın yukarı ilerlemesi: kuyruk felci, arka bacaklarda güçsüzlük, eklem şişlikleri, zayıflama."],
 tc:["Bölmedeki hayvanların kuyruk uçlarına düzenli bakın.","Hayvanların hepsi aynı anda rahatça yatabiliyor mu?"],
 tv:["Kuyruğun ve iltihabın yayılımının muayenesi."],
 su:["Yarayı erken fark edip veteriner hekime gösterin.","Hafif yaralar temizlik ve ilaçla genellikle bir–iki haftada kapanır.","Çürüme başlamışsa veteriner hekim kuyruğun hasta kısmını keser.","Arka bacaklarda güçsüzlük ya da eklem şişliği gelişen hayvanda sonuç kötüdür."],
 yo:[["Yaranın temizlenmesi ve yerel ilaç","V/Ç","Erken dönemde yeterli olabilir."],["Antibiyotik ve ağrı kesici–yangı giderici","V","İltihap yayılıyorsa; veteriner hekim reçetesiyle (kesim öncesi arınma süresine dikkat)."],["Kuyruğun hasta kısmının kesilmesi","V","Çürümüş dokuda."]],
 ko:["Bölmede hayvan sayısını azaltma; hayvan büyüdükçe alanı artırma.","Yatma yerinde altlık ya da kauçuk kaplama.","Sinek mücadelesi, zeminin kuru tutulması."],
 ac:["Arka bacaklarda güçsüzlük, kuyrukta felç.","Kuyrukta hızla yayılan çürüme ve ateş."],
 sg:{deri:2,topal:1,zayif:2,yat:1},s:MSD+" (besi sığırlarında kuyruk ucu nekrozu)"});

/* ================= SÜT HAYVANI ================= */
H({k:"mastitis",n:"Klinik mastitis (meme iltihabı)",g:[T],
 nd:"Memenin, çoğunlukla meme başı deliğinden giren bakterilerle iltihaplanmasıdır. Klinik mastitiste süt ya da meme gözle görülür biçimde bozulur. Hafif (yalnız süt bozuk), orta (meme de şiş) ve ağır (inek de hasta) olarak üçe ayrılır; ağır tip hayatı tehdit eder.",
 ne:["Çevresel bakteriler (E. coli, klebsiella, çevresel streptokoklar): ıslak, kirli yataklık ve gübreden bulaşır; sıklıkla doğum çevresinde.","Bulaşıcı bakteriler (Staphylococcus aureus, Streptococcus agalactiae, mikoplazma): sağım sırasında inekten ineğe, el, bez ve sağım başlıklarıyla taşınır.","Sağım hataları: kirli ya da ıslak memeye başlık takma, bozuk vakum, aşırı sağım, sağım sonrası daldırma yapmama.","Meme başı yaraları; doğum çevresinde düşük direnç (enerji açığı, selenyum–E vitamini eksikliği)."],
 be:["Sütte pıhtı, pul, sulanma ya da renk değişikliği (ilk sütte görülür).","Meme lobunda şişlik, sıcaklık, sertlik, ağrı."],
 bi:["İnek de hastalanır: ateş, iştahsızlık, geviş durması, süt veriminde sert düşüş.","Ağır (toksik) tipte ishal, susuzluk, soğuk kulak ve bacaklar, yatma; meme mor–soğuk olabilir.","Müzminleşirse lobda sertlik, körelme."],
 tc:["Her sağımda ilk sütü koyu zeminli kaba sağıp bakın: pıhtı var mı?","Memeyi elle karşılaştırın: sıcak, sert, ağrılı lob var mı?","İnek yiyor mu, ateşi var mı? (Ağırlığı belirler.)","Tedaviden önce temiz kaba süt örneği alıp buzdolabında saklayın."],
 tv:["Süt örneğinden bakteri üretilmesi (kültür) ve antibiyotik duyarlılığı: doğru ilacı seçmenin ve gereksiz antibiyotikten kaçınmanın yolu.","Ağır vakada ineğin genel muayenesi."],
 su:["Hasta ineği en son sağın ya da ayrı sağın; sütünü tanka katmayın.","Hasta lobu sık sık ve tam sağın; elle sağım mikrop ve zehirlerin atılmasına yardım eder.","Hafif ve orta vakada veteriner hekim, mümkünse kültür sonucuna göre meme içi ilaç verir. Bazı etkenlerde (ör. hafif koliform mastitis) antibiyotik gerekmeyebilir.","İnek hastaysa (ateş, iştahsızlık, yatma) acildir: aynı saat içinde veteriner hekimi arayın; damardan sıvı ve destek tedavisi gerekir.","Süt genellikle birkaç gün içinde normale döner. Üç gün içinde düzelme yoksa veteriner hekim tedaviyi yeniden değerlendirir.","Arınma süresi dolmadan sütü satmayın, buzağıya vermeyin."],
 yo:[["Sık ve tam sağım","Ç","Bakteri ve zehirleri memeden uzaklaştırır."],["Meme içi antibiyotik tüpleri","V/Ç","Veteriner hekim reçetesiyle, prospektüsteki sayıda ve aralıkta; her ürünün süt arınma süresi farklıdır."],["İğne ile antibiyotik","V","İnek hastaysa ya da veteriner hekim gerekli görürse."],["Ağrı kesici–yangı giderici","V","Ağrıyı, ateşi ve şişliği azaltır."],["Damardan sıvı ve destek","V","Ağır (toksik) mastitiste hayat kurtarır."]],
 ko:["Sağım düzeni: temiz ve kuru meme, ön daldırma, her ineğe ayrı kâğıt havlu, sağım sonrası meme başı daldırma.","Sağım makinesinin yılda en az bir kez kontrolü; başlık lastiklerinin zamanında değişimi.","Kuru, temiz yataklık; sağımdan sonra ineklerin bir süre ayakta kalması için taze yem.","Kuruya ayırırken kuru dönem tedavisi ve meme başı tıkacı (veteriner hekimle).","Müzmin, tekrarlayan ineklerin sürüden çıkarılması; sorunlu sürülerde mastitis aşısı."],
 ye:"Doğum çevresinde enerji açığı ve ketozis, selenyum, E vitamini, çinko ve bakır eksikliği meme direncini düşürür.",
 ac:["Mastitisle birlikte ateş, iştahsızlık ya da yatma.","Memede morarma, soğuma.","Sütün tamamen sulu ya da kanlı hâle gelmesi ve ineğin hızla düşkünleşmesi."],
 ar:"Meme içi ve iğne antibiyotiklerin süt ve et arınma süresi ürüne göre değişir; prospektüse bakın. Süre dolmadan süt tanka katılmaz, buzağıya verilmez.",
 sg:{pihti:6,sut:2,ates:1,ist:1,yat:1},s:MSD+" (sığırlarda mastitis)"});

H({k:"gizlimastitis",n:"Gizli (subklinik) mastitis",g:[T],
 nd:"Süt ve meme normal görünür; ama memede iltihap vardır ve sütteki hücre sayısı (somatik hücre) yüksektir. Sürüdeki süt kaybının büyük bölümü ve bulaşıcı mastitisin yayılması bu gizli vakalardan kaynaklanır.",
 ne:["Bulaşıcı bakteriler (Staphylococcus aureus, Streptococcus agalactiae): sağımda inekten ineğe geçer, memede uzun süre kalır.","Çevresel streptokoklar ve diğer çevre bakterileri.","Sağım hijyeni ve makine ayarlarındaki hatalar.","Kuru dönemde tedavi edilmeden bırakılan enfeksiyonlar."],
 be:["Gözle görülen belirti yoktur.","Tank sütünde somatik hücre sayısının yükselmesi; süt veriminde açıklanamayan azalma."],
 bi:["Ara ara klinik mastitis alevlenmeleri.","Lobda sertleşme, küçülme; süt kalitesinde düşme ve süt bedelinde kesinti."],
 tc:["CMT (Kaliforniya mastitis testi) ile her lobun sütüne bakın: jelleşme hücre sayısının yüksek olduğunu gösterir.","Tank sütü somatik hücre sonuçlarını izleyin.","Hangi inekler, hangi loblar tekrar tekrar pozitif? Kayıt tutun."],
 tv:["İnek bazında somatik hücre sayımı; pozitif loblardan kültür.","Tank sütü kültürü ile sürüdeki baskın etkenin belirlenmesi."],
 su:["Laktasyon sırasında gizli mastitisin antibiyotikle tedavisi çoğu zaman önerilmez; karar etkene göre veteriner hekimle verilir.","Sorunlu inekleri en son sağın.","Asıl tedavi fırsatı kuruya ayırmadır: veteriner hekim kuru dönem tedavisini planlar.","Tedaviye yanıt vermeyen müzmin inekler (özellikle Staphylococcus aureus) sürüden çıkarılır.","Sağım düzeni düzeltildikten sonra tank hücre sayısının düşmesi haftalar–aylar alır."],
 yo:[["Sağım sırası ve hijyeni","Ç","Yayılmayı durdurur."],["Kuru dönem meme içi tedavisi ve meme başı tıkacı","V/Ç","Mevcut enfeksiyonu temizler, yenisini önler; veteriner hekim reçetesiyle."],["Laktasyonda tedavi","V","Yalnız belirli etkenlerde (ör. Streptococcus agalactiae) kültür sonucuna göre."],["Ayıklama","Ç","Müzmin taşıyıcıların çıkarılması."]],
 ko:["Sağım sonrası meme başı daldırma (her inek, her sağım).","Sağım makinesi bakımı.","Satın alınan ineklerin CMT ve kültürle kontrolü.","Düzenli CMT ve kayıt."],
 ye:"Dengeli mineral–vitamin (selenyum, E vitamini, çinko) meme savunmasını destekler.",
 ac:["Acil değildir; tank hücre sayısı hızla yükseliyorsa veteriner hekimle sürü incelemesi yapın."],
 sg:{sut:3,pihti:1},s:MSD+" (sığırlarda mastitis: subklinik mastitis ve kontrol programları)"});

H({k:"suthummasi",n:"Süt humması (doğum felci, hipokalsemi)",g:[T],
 nd:"Doğum çevresinde kandaki kalsiyumun birden düşmesidir. Süt yapımı başlayınca kalsiyum ihtiyacı birkaç kat artar; vücut yetişemezse kaslar çalışamaz, inek yatar. Ateşli bir hastalık değildir; tersine vücut soğur. Tedavi edilmezse saatler içinde öldürür.",
 ne:["Doğumdan önceki bir gün ile sonraki üç gün içinde süte geçen kalsiyum.","Üçüncü ve sonraki doğumlar; yüksek verimli inek; Jersey ırkı.","Kuru dönemde potasyumu ve kalsiyumu yüksek rasyon (yonca ağırlıklı besleme).","Magnezyum eksikliği; aşırı yağlı inek."],
 be:["Birinci evre (ayakta): huzursuzluk, kas titremesi, ayak değiştirme, sallanarak yürüme, iştahsızlık.","Kulaklar soğumaya başlar."],
 bi:["İkinci evre: göğüs üstü yatar, başını böğrüne çevirir; burun kuru, kulak ve bacaklar soğuk, dışkılama ve idrar durur, hafif şişkinlik.","Üçüncü evre: yan yatar, şişer, bilinci kapanır; tedavi edilmezse ölür.","Gizli (belirtisiz) kalsiyum düşüklüğü sonun atılmamasını, rahim iltihabını, abomazum deplasmanını, ketozisi ve mastitisi artırır."],
 tc:["İnek doğuma kaç saat kala ya da doğumdan kaç saat sonra? Kaçıncı doğumu?","Kulaklar soğuk mu, baş böğre dönük mü, dışkı yapıyor mu?","Ayakta durabiliyor mu?"],
 tv:["Klinik muayene çoğu zaman yeterlidir; kanda kalsiyum, magnezyum ve fosfor ölçümü.","Kalkamayan inekte kas–sinir hasarı, toksik mastitis ve rahim sorunlarının ayrılması."],
 su:["Yatan inek acildir: hemen veteriner hekimi arayın. Geçen her saat kas ve sinir hasarını artırır.","Yan yatıyorsa göğüs üstüne çevirip saman balyasıyla destekleyin (şişmeyi ve yemin akciğere kaçmasını önler); yumuşak, kaymayan zemin sağlayın.","Yatan ya da yutamayan ineğe ağızdan sıvı, jel, bolus vermeyin: soluk borusuna kaçar.","Veteriner hekim kalsiyumu damardan yavaş verir; çoğu inek tedavi sırasında ya da birkaç saat içinde ayağa kalkar.","İlk gün içinde yeniden yatabilir; veteriner hekimin önerdiği ağızdan kalsiyum desteğini uygulayın ve ineği izleyin.","Tedaviye rağmen kalkamıyorsa veteriner hekim başka nedenleri araştırır; inek birkaç saatte bir yan değiştirilir."],
 yo:[["Damardan kalsiyum (kalsiyum boroglukonat çözeltisi)","V","Yatan inekte temel tedavi. Kalp dinlenerek, yavaş verilir; hızlı verilirse kalbi durdurabilir."],["Deri altı kalsiyum","V","Ayakta, erken evredeki inekte ya da damardan tedaviye ek olarak; birkaç yere bölünerek."],["Ağızdan kalsiyum (bolus ya da jel)","V/Ç","Yalnız ayakta duran ve yutabilen inekte; yeniden düşmeyi önlemek ve riskli ineklerde doğumda koruyucu olarak."],["Magnezyum ve fosfor içeren karışımlar","V","Bu mineraller de düşükse."],["Bakım: çevirme, yumuşak yatak, kaldırma araçları","Ç","Kas hasarını önler."]],
 ko:["Doğuma son üç haftada rasyonun katyon–anyon dengesini (DCAD) düşürme: anyonik tuzlar; idrar pH'ı ile izlenir (yem danışmanı ve veteriner hekimle).","Kuru dönemde potasyumu yüksek kaba yemi (yonca) sınırlama; yeterli magnezyum.","Kuru dönemde aşırı yağlandırmama.","Riskli ineklere (üçüncü ve sonraki doğum) doğumda ağızdan kalsiyum."],
 ye:"Kuru dönem rasyonunun mineral dengesiyle doğrudan ilişkilidir. Doğumdan önce fazla potasyum ve kalsiyum alan ineğin vücudu, doğumda kemikten kalsiyum çekmeye hazır olmaz.",
 ac:["Doğum çevresinde yatan, kalkamayan inek.","Yan yatmış, şişmiş, tepkisiz inek."],
 sg:{yat:5,dogum:4,tit:2,ist:1,kabiz:1,sis:1},s:MSD+" (ineklerde doğum felci); "+NAS});

H({k:"ketozis",n:"Ketozis ve yağlı karaciğer",g:[T],
 nd:"Doğumdan sonraki haftalarda inek yediğinden fazla enerjiyi süte harcar ve vücut yağını yakar. Yağ çok hızlı çözülürse kanda keton cisimleri birikir (ketozis) ve karaciğer yağlanır. İştah ve süt düşer; döl tutma ve bağışıklık bozulur.",
 ne:["Doğumdan sonraki ilk altı haftadaki enerji açığı.","Kuru dönemde aşırı yağlanmış inek: doğumdan sonra az yer, çok yağ çözer (yağlı karaciğer).","Yem tüketimini düşüren her şey: topallık, rahim iltihabı, abomazum deplasmanı, mastitis, yemlikte yer darlığı.","Butirik asitli (bozuk) silaj."],
 be:["Önce kesif yemi bırakır, kaba yemi yemeye devam eder.","Süt verimi düşer; inek durgunlaşır.","Hızlı kondisyon kaybı; dışkı azalır ve kurur."],
 bi:["Nefeste ve sütte aseton (çürük elma, oje) kokusu.","Sinirsel tip: sürekli yalama, boş çiğneme, sendeleme, saldırganlık.","Yağlı karaciğerde belirgin halsizlik, yemi tamamen bırakma, tedaviye zayıf yanıt."],
 tc:["Doğumdan sonraki ilk haftalarda kesif yemi bırakan inek var mı?","Kan keton ölçer (BHB) ya da süt–idrar çubuğuyla bakın.","İnek doğumda yağlı mıydı? Hızla zayıflıyor mu?"],
 tv:["Kanda BHB ölçümü: gizli ketozisin de saptanmasını sağlar.","Abomazum deplasmanı, rahim iltihabı, mastitis gibi altta yatan hastalıkların muayenesi."],
 su:["Ölçümle doğrulayın ve veteriner hekime bildirin; ketozisin arkasında çoğu zaman başka bir hastalık vardır.","Veteriner hekimin önerdiği şekilde ağızdan propilen glikol verin; şuruplama doğru yapılmazsa akciğere kaçar.","Taze, lezzetli yem ve temiz su sunun; ineği rahat yiyebileceği yere alın.","Çoğu inek birkaç gün içinde iştahını toparlar. Düzelme yoksa veteriner hekim yeniden muayene eder (abomazum deplasmanı, yağlı karaciğer).","Sürüde sık görülüyorsa kuru dönem ve geçiş dönemi beslemesi gözden geçirilir."],
 yo:[["Propilen glikol (ağızdan)","V/Ç","Karaciğerde şekere dönüşür; temel tedavi."],["Damardan dekstroz (şeker)","V","Hızlı ama kısa etkilidir; özellikle sinirsel tipte ve kan şekeri düşük inekte."],["B12 vitamini","V","Propilen glikole yardımcı olarak."],["Glukokortikoid","V","Kaynağa göre önerilmez."],["Altta yatan hastalığın tedavisi","V","Abomazum deplasmanı, rahim iltihabı, topallık."]],
 ko:["Kuru dönemde ineği yağlandırmama; doğumda orta kondisyon.","Doğum öncesi ve sonrası kuru madde tüketimini yüksek tutma: taze yem, yeterli yemlik alanı, rahat yatak.","Doğumdan sonra ilk haftalarda riskli ineklerin keton ölçümüyle taranması.","Geçiş dönemi rasyonunun yem danışmanıyla düzenlenmesi."],
 ye:"Enerji dengesi hastalığıdır. Kuru dönemde fazla enerji (yağlanma), doğumdan sonra yetersiz yem tüketimi ve bozuk silaj riski artırır.",
 ac:["Sinirsel belirtiler: yalama, saldırganlık, sendeleme.","Yemi tamamen bırakan, hızla çöken inek."],
 sg:{ist:4,sut:3,dogum:3,zayif:3,kabiz:2,sinir:1},s:MSD+" (sığırlarda hiperketonemi; yağlı karaciğer); "+NAS});

H({k:"abomazum",n:"Abomazum deplasmanı (şirden kayması; sola ve sağa)",g:[T],
 nd:"Asıl mide olan abomazumun (şirden) gazla dolup yerinden kaymasıdır. Çoğunlukla sola, işkembe ile karın duvarı arasına sıkışır. Sağa kayma daha seyrektir ama dönme (burulma) riski taşır ve acildir. Genellikle doğumdan sonraki ilk ay içinde görülür.",
 ne:["Doğumdan sonra işkembenin yeterince dolmaması (az yem tüketimi) ve karın içinde boşluk kalması.","Kesif yemin hızlı artırılması, kaba yemin az ve kısa olması.","Süt humması (gizli kalsiyum düşüklüğü), ketozis, rahim iltihabı, mastitis: mide hareketlerini yavaşlatır.","İkiz doğum, aşırı yağlı inek."],
 be:["İştahın azalması; özellikle kesif yemi bırakma.","Süt veriminde düşme.","Dışkının azalması; koyu, macun kıvamında dışkı."],
 bi:["Zayıflama, karnın içe çökmesi; sol kaburgaların arkasında hafif bombelik.","Ketozis belirtileri.","Sağa kayma ve burulmada: ani iştahsızlık, karın ağrısı, sağ tarafta şişkinlik, hızlı kalp atışı, susuzluk, çöküş."],
 tc:["Doğumdan sonra kaç gün geçti? Kesif yemi mi bıraktı?","Dışkı azaldı mı?","Durum birden mi kötüleşti, karın ağrısı var mı? (Sağa burulma şüphesi.)"],
 tv:["Karnın dinlenirken parmakla vurulması: sol (ya da sağ) kaburgaların arkasında çınlama (ping) sesi.","Eşlik eden ketozis, rahim iltihabı ve kalsiyum düşüklüğünün araştırılması; gerekirse ultrason."],
 su:["Şüphelenildiğinde veteriner hekimi arayın; teşhis dinlemeyle kolayca konur.","Sola kayma acil değildir ama bekledikçe inek zayıflar; genellikle bir–iki gün içinde düzeltilir.","Sağa kayma ve burulma acildir: saatler içinde ameliyat gerekir.","Kalıcı çözüm çoğu zaman ameliyattır; ameliyattan sonra iştah genellikle birkaç gün içinde geri gelir.","Eşlik eden ketozis ve diğer hastalıklar birlikte tedavi edilir."],
 yo:[["Ameliyatla düzeltme ve mideyi sabitleme","V","En güvenilir yöntem; tekrarlama azdır."],["Yatırıp yuvarlayarak düzeltme (ve dışarıdan dikişle sabitleme)","V","Sola kaymada bazı durumlarda; tekrarlama olasılığı daha yüksektir."],["Sıvı, kalsiyum ve ketozis tedavisi","V","Eşlik eden bozuklukları düzeltir."],["Ağrı kesici–yangı giderici","V","Ameliyat sonrası."]],
 ko:["Doğum öncesi ve sonrası yem tüketimini yüksek tutma; yemlikte yeterli yer.","Rasyonda yeterli uzunlukta kaba yem; kesif yemi doğumdan sonra yavaş artırma.","Süt humması, ketozis ve rahim iltihabının önlenmesi.","Kuru dönemde aşırı yağlandırmama."],
 ye:"Geçiş dönemi beslemesiyle yakından ilişkilidir: kaba yem azlığı, hızlı kesif yem artışı ve düşük yem tüketimi riski artırır.",
 ac:["Ani karın ağrısı, sağ tarafta şişkinlik, hızlı çöküş (sağa burulma şüphesi).","Dışkının tamamen kesilmesi."],
 sg:{ist:4,sut:3,dogum:3,kabiz:3,zayif:2,sis:1},s:MSD+" (sığırlarda abomazum deplasmanı ve volvulusu)"});

H({k:"son",n:"Sonun (eşin) atılmaması",g:[T,D],
 nd:"Yavru zarlarının (son, eş) doğumdan sonraki yaklaşık 12–24 saat içinde atılmamasıdır. Tek başına acil bir durum değildir; ancak rahim iltihabı riskini artırır ve döl tutmayı geciktirir.",
 ne:["Güç doğum, ikizlik, yavru atma, erken ya da uyarılmış doğum.","Süt humması (kalsiyum düşüklüğü).","Selenyum ve E vitamini eksikliği; kuru dönemde dengesiz besleme, aşırı yağlılık.","Yavru atmaya yol açan enfeksiyonlar."],
 be:["Doğumdan bir gün sonra hâlâ sarkan zarlar.","Bazen zarlar içeride kalır; dışarıdan yalnız kötü koku ve akıntı fark edilir."],
 bi:["Kötü kokulu, kirli akıntı.","Ateş, iştahsızlık, süt düşmesi (rahim iltihabına dönmüştür)."],
 tc:["Doğum saatini ve sonun atılıp atılmadığını yazın.","İlk on gün her gün ateşini ölçün, iştahına ve sütüne bakın."],
 tv:["Genel muayene ve rahmin kontrolü; ateş ve genel durum bozukluğu varsa rahim iltihabı yönünden değerlendirme."],
 su:["Sarkan zarları çekmeyin, ağırlık bağlamayın: rahmi yırtar, kanatır, iltihabı artırır. Yalnız yere sürünen fazla kısım temiz bir şekilde kesilebilir.","İnek sağlıklıysa (ateş yok, yiyor) çoğu zaman beklemek yeterlidir; zarlar genellikle iki–on bir gün içinde kendiliğinden atılır.","Ateş, iştahsızlık ya da süt düşmesi başlarsa veteriner hekimi arayın: iğne ile antibiyotik gerekir.","Rahme rutin olarak ilaç konmasının yararı gösterilmemiştir; veteriner hekime danışmadan uygulamayın."],
 yo:[["Bekleme ve izleme (ateş, iştah)","Ç","Hasta olmayan inekte asıl yaklaşım."],["İğne ile antibiyotik","V","Yalnız inek hastalanırsa (ateş, iştahsızlık); veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ateşli inekte."],["Kalsiyum desteği","V","Kalsiyum düşüklüğü eşlik ediyorsa."]],
 ko:["Kuru dönemde dengeli rasyon: selenyum, E vitamini, kalsiyum–DCAD yönetimi.","Temiz, sakin doğum bölmesi; gereksiz müdahaleden kaçınma.","Yavru atma hastalıklarına karşı aşı ve sürü kontrolü."],
 ye:"Kuru dönemde selenyum–E vitamini eksikliği ve süt hummasına yol açan mineral dengesizliği sonun atılmamasını artırır.",
 ac:["Ateş, iştahsızlık, kötü kokulu akıntıyla birlikte düşkünlük.","Rahmin dışarı çıkması (rahim sarkması): çok acildir."],
 sg:{dogum:4,akinti:4,ates:1,sut:1},s:MSD+" (ineklerde yavru zarlarının atılamaması)"});

H({k:"metritis",n:"Rahim iltihabı (metritis ve endometritis)",g:[T],
 nd:"Doğumdan sonra rahmin bakterilerle iltihaplanmasıdır. İlk üç hafta içinde görülen, ineği de hasta eden tipe metritis; üç haftadan sonra yalnız rahim içinde süren, ineğin sağlıklı göründüğü tipe endometritis denir. İkisi de döl tutmayı geciktirir.",
 ne:["Sonun atılmaması, güç doğum, ikiz, ölü doğum, doğuma kirli elle müdahale.","Kirli doğum bölmesi.","Doğum çevresinde düşük bağışıklık: enerji açığı, ketozis, kalsiyum düşüklüğü."],
 be:["Doğumdan sonraki ilk iki haftada sulu, kırmızı–kahverengi, kötü kokulu akıntı.","Ateş, iştah ve sütte azalma."],
 bi:["Ağır metritiste düşkünlük, susuzluk, yatma (kana zehir karışması).","Endometritiste: doğumdan üç hafta sonra hâlâ irinli, beyaz–sarı akıntı; tekrarlayan tohumlamalar."],
 tc:["Doğumdan sonraki on gün her gün ateş ölçün.","Akıntının rengi ve kokusu nasıl?","İnek yiyor mu, sütü düştü mü?"],
 tv:["Rahmin elle ve ultrasonla muayenesi; akıntının değerlendirilmesi.","Doğumdan üç–dört hafta sonra rahim kontrolü (endometritis taraması)."],
 su:["Ateşli, kötü kokulu akıntılı ineği veteriner hekime bildirin; antibiyotik iğneyle verilir.","Su ve yeme kolay ulaşmasını sağlayın; eşlik eden ketozisi izleyin.","Tedaviyle ateş genellikle bir–iki gün içinde düşer. Düşmüyorsa ya da inek kötüleşiyorsa veteriner hekime hemen haber verin.","Endometritiste veteriner hekim rahim içi ilaç uygular; tohumlamadan önce rahmin temizlendiği kontrol edilir."],
 yo:[["İğne ile antibiyotik","V","Metritisin temel tedavisi; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ateşi düşürür, iştahı açar."],["Sıvı desteği","V","Düşkün, susuz inekte."],["Rahim içi antibiyotik","V","Endometritiste, bu amaçla ruhsatlı ürünle."],["Kızgınlığı getiren hormon (prostaglandin)","V","Kaynağa göre endometritis tedavisinde etkisi gösterilmemiştir; kullanılıp kullanılmayacağına veteriner hekim karar verir."]],
 ko:["Temiz doğum bölmesi; doğuma yardımda temizlik ve bol kayganlaştırıcı.","Geçiş dönemi beslemesi: enerji açığı, kalsiyum düşüklüğü ve ketozisin önlenmesi.","Doğum sonrası ilk on gün ateş takibi.","Doğumdan sonra düzenli rahim kontrolü."],
 ye:"Doğum çevresinde enerji açığı ve mineral dengesizliği bağışıklığı zayıflatarak rahim iltihabını artırır.",
 ac:["Yüksek ateşle birlikte düşkünlük, yatma.","Çok kötü kokulu, sulu akıntı ve iştahın kesilmesi."],
 sg:{akinti:6,ates:3,dogum:3,sut:2,ist:2,kizgin:1},s:MSD+" (üretim hayvanlarında metritis ve endometritis)"});

H({k:"laminitis",n:"Laminitis, taban ülseri ve beyaz çizgi hastalığı",g:[T,E],
 nd:"Tırnağın içindeki canlı dokunun hasar görmesiyle ortaya çıkan tırnak hastalıklarıdır. Laminitiste tırnağı kemiğe bağlayan doku zayıflar; ardından tabanda kanama, ülser (yara) ve beyaz çizgide ayrılma görülür. Süt ineklerinde topallığın en sık nedenlerindendir.",
 ne:["Uzun süre beton üzerinde ayakta kalma; rahatsız, dar ya da yetersiz yataklık.","Doğum çevresindeki hormon değişimleri ve kondisyon kaybı (taban yastığı incelir).","İşkembe asidozu (gizli asidoz): yüksek kesif yem, az etkili lif.","Düzensiz ya da hatalı tırnak kesimi; sert dönüşler, kaygan ve bozuk zemin."],
 be:["Sırtı kambur durma ve yürüme, kısa adım.","Ayak değiştirme; yatmaya isteksizlik ya da tersine çok yatma.","Çoğunlukla arka ayak dış tırnakta ağrı."],
 bi:["Belirgin topallık; tabanda kanama lekeleri, yumuşak ağrılı bölge, açık yara (ülser).","Beyaz çizgide ayrılma, apse; tırnak üstünde şişlik.","Süt, kondisyon ve döl tutmada düşme."],
 tc:["İnekleri düz zeminde yürürken izleyin: sırt düz mü, kambur mu?","Hangi ayak? Ayağı yıkayıp tabana bakın.","Yataklıkta yatan inek oranı düşük mü?"],
 tv:["Ayağın travayda kaldırılıp tırnak bıçağı ve tırnak penseyle muayenesi.","Sürüde topallık puanlaması; rasyon ve barınak değerlendirmesi."],
 su:["Topallayan ineği birkaç gün içinde tırnak bakımına aldırın; bekledikçe yara derinleşir.","Veteriner hekim ya da eğitimli tırnak bakımcısı tırnağı düzeltir, yaranın üstündeki ölü boynuzu alır ve sağlam tırnağa takoz yapıştırır.","İneği yumuşak zeminli, yürüme mesafesi kısa bir bölmeye alın.","Ağrı genellikle takozdan sonra birkaç gün içinde azalır; yaranın boynuzla kapanması haftalar alır. İki hafta içinde düzelme yoksa yeniden baktırın."],
 yo:[["Düzeltici tırnak kesimi ve yaranın açılması","V/Ç","Basıncı kaldırır; eğitimli kişi yapar."],["Sağlam tırnağa takoz (blok)","V/Ç","Hasta tırnağı yükten kurtarır; en etkili ağrı giderme yoludur."],["Ağrı kesici–yangı giderici","V","Ağrıyı azaltır, iyileşmeyi destekler."],["Antibiyotik","V","Yalnız derin iltihap ya da şişlik varsa; basit taban ülserinde gerekmez."]],
 ko:["Yılda en az iki kez düzenli tırnak bakımı (kuruya ayırırken ve laktasyon ortasında).","Rahat, yeterli sayıda ve yumuşak yataklık; bekleme sürelerinin kısaltılması.","Kaymayan, düzgün zemin; yürüme yollarına kauçuk.","Gizli asidozu önleyen rasyon; doğum çevresinde kondisyon kaybının azaltılması."],
 ye:"Yüksek nişastalı, lifi yetersiz rasyon (gizli asidoz) laminitisi tetikler. Biotin, çinko ve bakır tırnak boynuzunun kalitesine katkı yapar.",
 ac:["Ayağa hiç basamayan inek.","Tırnak üstünde hızla artan şişlik ve ateş."],
 sg:{topal:5,sut:1,zayif:1},s:MSD+" (sığırlarda tırnak kaynaklı topallık)"});

H({k:"mortellaro",n:"Dijital dermatitis (Mortellaro hastalığı)",g:[T,D,E],
 nd:"Tırnağın arka tarafında, ökçelerin üstündeki deride görülen bulaşıcı bir deri hastalığıdır. Etken treponema adlı bakterilerdir. Çilek görünümlü, çok ağrılı yaralar yapar ve sürüde hızla yayılır.",
 ne:["Islak, gübreli zemin: ayak derisi sürekli yumuşak kalır.","Hastalıklı hayvanın sürüye girmesi; temizlenmeden kullanılan tırnak bakım aletleri.","Ayak banyosunun yapılmaması ya da kirli çözeltiyle yapılması."],
 be:["Ökçelerin üstünde, tırnak arası yarığın arka ucunda kırmızı, nemli, yuvarlak yara.","İnek ayağını yere tam basmaz, parmak ucuna basar; ayağını silkeler."],
 bi:["Yara büyür, çilek gibi tanecikli ya da uzun kıl gibi çıkıntılı hâl alır; dokununca çok ağrılı.","Belirgin topallık, süt kaybı.","Müzmin vakada kalın, siğil benzeri çıkıntılar."],
 tc:["Sağımhanede arka ayakların ökçe üstüne (yıkayıp ışık tutarak) bakın.","Kaç inekte var? Düveler ve kurudakiler de etkilenmiş mi?"],
 tv:["Ayağın kaldırılarak muayenesi; ayak çürüğü ve taban ülserinden ayırma."],
 su:["Yarayı yıkayıp kurulayın; veteriner hekimin önerdiği yerel ilacı yaranın üstüne uygulayın.","Yerel tedaviyle ağrı genellikle birkaç gün içinde azalır; yaralar bir–iki hafta içinde kurur.","Tek tek tedavi yetmez: sürüde düzenli ayak banyosu başlatın (veteriner hekimle çözelti, yoğunluk ve sıklık).","Tekrarlama sıktır; sürü düzeyinde sürekli mücadele gerekir."],
 yo:[["Yerel (yaraya sürülen ya da püskürtülen) antibiyotikli ya da antibiyotiksiz ürünler","V/Ç","Asıl tedavi; veteriner hekimin önerdiği ürün. Sargı kullanılırsa kısa sürede çıkarılır."],["Ayak banyosu (bakır sülfat, formalin ya da ruhsatlı hazır çözeltiler)","Ç","Yeni vakaları önler; yoğunluk ve sıklık veteriner hekimle belirlenir."],["Ağrı kesici–yangı giderici","V","Ağır topallıkta."]],
 ko:["Kuru ve temiz zemin; gübrenin sık sıyrılması.","Düzenli, temiz ayak banyosu (düveler ve kurudakiler dahil).","Satın alınan hayvanların ayak kontrolü.","Tırnak bakım aletlerinin hayvanlar arasında dezenfekte edilmesi."],
 ac:["Acil değildir; ancak birkaç hafta içinde çok sayıda inekte topallık başladıysa veteriner hekimle sürü programı yapın."],
 ar:"Yerel uygulanan bazı antibiyotikli ürünlerin de süt arınma süresi olabilir; prospektüse bakın.",
 sg:{topal:5,sut:1,deri:1},s:MSD+" (sığırlarda tırnak kaynaklı topallık: dijital dermatitis)"});

H({k:"rpt",n:"Yabancı cisim hastalığı (çivi–tel batması, RPT)",g:[T,E,D],
 nd:"Yemle yutulan tel, çivi gibi sivri metallerin börkeneğin (işkembenin ön gözü) duvarını delmesidir. Karın zarı iltihabı yapar; cisim ilerlerse kalp zarına ulaşıp öldürebilir.",
 ne:["Yeme karışan tel, çivi, balya teli, lastik teli parçaları.","Yem karıştırma vagonunda parçalanan metal; inşaat ve çit artıkları.","Sığır yemi seçmeden yuttuğu için risk yüksektir; gebeliğin sonu ve doğum, cismin batmasını kolaylaştırır."],
 be:["Ani iştahsızlık ve süt veriminde sert düşüş.","Geviş ve işkembe hareketinin azalması, hafif şişkinlik.","Sırtı kambur durma, yürümek ve yatıp kalkmak istememe; dirsekleri dışa açma."],
 bi:["İnleyerek soluk verme; yokuş aşağı yürümek istememe.","Hafif ateş, dışkının azalması.","Kalp zarına ulaşırsa: gerdan ve çene altında şişlik (ödem), boyun damarlarında dolgunluk, zayıflama, ölüm."],
 tc:["Belirtiler bir günde mi başladı?","Cidago (omuz başı) sıkıştırıldığında ya da göğüs altına yukarı doğru bastırıldığında inek inliyor mu, sırtını çökertmekten kaçınıyor mu?","Yemde tel–çivi kaynağı olabilir mi?"],
 tv:["Ağrı testleri, kalbin ve karnın dinlenmesi.","Kan incelemesi, ultrason, bazı kliniklerde röntgen; metal dedektörü."],
 su:["Şüphede aynı gün veteriner hekimi arayın.","İneği ön tarafı yüksekte olacak şekilde, dar ve sakin bir yerde tutun; hareketini kısıtlayın.","Veteriner hekim genellikle ağızdan mıknatıs verir ve antibiyotik başlar.","Erken yakalanan vakaların çoğu birkaç gün içinde düzelmeye başlar. Üç gün içinde düzelme yoksa ameliyat (işkembenin açılıp cismin alınması) ya da kesim kararı veteriner hekimle verilir.","Kalp zarı tutulmuşsa sonuç kötüdür."],
 yo:[["Mıknatıs (ağızdan, börkeneğe yerleşir)","V/Ç","Metali tutup duvardan uzaklaştırır; koruyucu olarak da verilir."],["Antibiyotik","V","Karın zarı iltihabını sınırlar; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Ağrıyı azaltır."],["Ameliyat (işkembenin açılması)","V","İlaç tedavisine yanıt vermeyen değerli hayvanda."]],
 ko:["Yem karıştırma vagonuna ve yem hattına güçlü mıknatıs takılması.","Düvelere damızlığa ayrılırken koruyucu mıknatıs verilmesi.","Yem alanı ve çevresinin tel, çivi, lastik teli artıklarından temiz tutulması."],
 ye:"Kaynağı yemdir: balya telleri, lastik telleri ve vagonda parçalanan metal parçaları yemle birlikte yutulur.",
 ac:["İnleme, kambur duruş ve ani süt düşüşü.","Gerdan altında şişlik, boyun damarlarında dolgunluk."],
 sg:{ist:4,sut:3,kabiz:3,ates:1,sis:1,zayif:1},s:MSD+" (sığırlarda travmatik retiküloperitonitis)"});

H({k:"tetani",n:"Ot tetanisi (çayır tetanisi, magnezyum düşüklüğü)",g:[T,E,D],
 nd:"Kandaki magnezyumun düşmesiyle ortaya çıkan, sinir ve kasların aşırı uyarıldığı ölümcül bir hastalıktır. Vücutta magnezyum deposu yoktur; hayvan her gün yemle almak zorundadır. Çoğunlukla ilkbaharda, hızlı büyüyen körpe merada otlayan sağmal ve emziren ineklerde görülür.",
 ne:["Körpe, hızlı büyüyen, magnezyumu düşük ve potasyumu yüksek mera otu.","Potasyum ve azotla yoğun gübrelenmiş mera.","Soğuk, yağışlı hava; nakil, açlık (yem tüketimi düşer).","Yüksek süt verimi; yaşlı inek."],
 be:["Huzursuzluk, ürkeklik, sürüden ayrılma.","Kulak ve göz kapaklarında seğirme, kas titremesi; sert yürüyüş.","Sık idrar yapma, diş gıcırdatma."],
 bi:["Sendeleme, yere düşme; bacaklarda kürek çekme hareketi, kasılma nöbetleri.","Ağızda köpük, gözlerin dönmesi.","Dakikalar–saatler içinde ölüm; çoğu zaman hayvan merada ölü bulunur."],
 tc:["Mevsim ve mera uygun mu (ilkbahar, körpe ot)?","Hayvan sese ve dokunmaya aşırı tepki veriyor mu?","Sürüye magnezyumlu mineral veriliyor mu?"],
 tv:["Kanda (ölen hayvanda göz sıvısında) magnezyum ölçümü.","Süt humması, kuduz, PEM, zehirlenmelerden ayırma."],
 su:["Çok acildir: hemen veteriner hekimi arayın.","Hayvanı ürkütmeyin, kovalamayın, bağırmayın; uyarı nöbeti ve ölümü tetikleyebilir.","Veteriner hekim magnezyum ve kalsiyumu damardan yavaş, magnezyumun bir bölümünü deri altına verir.","Yanıt genellikle bir saat içinde görülür; ancak ağır vakaların bir bölümü tedaviye rağmen kaybedilir.","Tedaviden sonra hayvanı o meradan alın ve kuru otla birlikte her gün magnezyum verin; verilmezse hastalık bir–iki gün içinde tekrarlar.","Sürünün kalanına hemen magnezyum takviyesi başlayın."],
 yo:[["Damardan kalsiyum–magnezyum çözeltisi","V","Yavaş verilir; hızlı verilirse kalp durabilir."],["Deri altı magnezyum sülfat","V","Etkiyi uzatır."],["Ağızdan magnezyum oksit","Ç","Tekrarı önlemek ve sürüyü korumak için her gün verilir."]],
 ko:["Riskli dönemde her gün magnezyum: mineral yalama, kesif yeme katılan magnezyum oksit.","Aç hayvanı körpe meraya salmama; meraya çıkmadan önce kuru ot verme.","Meraya potasyumlu gübrenin ölçülü kullanılması; baklagil karışımlı mera.","Kötü havada ek yem ve barınak."],
 ye:"Doğrudan beslenme hastalığıdır: körpe otun düşük magnezyumu ve yüksek potasyumu emilimi engeller. Kuru ot ve kesif yemle birlikte magnezyum oksit verilmesi korur.",
 ac:["Titreme, sendeleme, kasılma nöbeti.","Merada ani ölüm."],
 sg:{tit:5,sinir:3,yat:3,olum:3,salya:1},s:MSD+" (sığır ve koyunlarda hipomagnezemik tetani); "+NAS});

H({k:"kist",n:"Kistik yumurtalık, kızgınlık göstermeme ve tekrarlayan tohumlama",g:[T],
 nd:"Doğumdan sonra ineğin zamanında kızgınlık göstermemesi (anöstrus), yumurtalıkta yumurtlamayan içi sıvı dolu kese oluşması (kist) ya da üç ve daha fazla tohumlamaya rağmen gebe kalmaması (tekrarlayan tohumlama). Hepsi iki doğum arasını uzatır.",
 ne:["Doğumdan sonraki enerji açığı, hızlı kondisyon kaybı, ketozis.","Rahim iltihabı (endometritis), sonun atılmaması.","Kızgınlığın gözden kaçması, yanlış zamanda tohumlama, sperma ve uygulama hataları.","Sıcak stresi; topallık (inek atlamaz).","Yüksek süt verimi, stres, kalıtsal yatkınlık (kist); mineral eksiklikleri."],
 be:["Doğumdan sonra iki ay geçtiği hâlde kızgınlık görülmemesi.","Düzensiz kızgınlıklar: çok sık ya da sürekli kızgınlık (kist).","Düzenli aralıkla yeniden kızgınlığa gelme (tutmuyor)."],
 bi:["Kuyruk sokumunun iki yanında çökme, boğa gibi davranış (uzun süren kist).","İki doğum arasının uzaması, laktasyonun sonunda yağlanma."],
 tc:["Kızgınlık günde en az üç kez, sakin saatlerde izleniyor ve kaydediliyor mu?","Doğumdan sonra kondisyon ne kadar düştü?","Tohumlama sonrası akıntı temiz miydi?"],
 tv:["Yumurtalık ve rahmin elle ve ultrasonla muayenesi: kist mi, çalışmayan yumurtalık mı, rahim iltihabı mı?","Sürü üreme kayıtlarının değerlendirilmesi."],
 su:["Doğumdan sonra belirlenen sürede kızgınlık göstermeyen ya da üç tohumlamada tutmayan ineği veteriner hekime muayene ettirin.","Kist saptanırsa veteriner hekim hormon tedavisi uygular; çoğu inek birkaç hafta içinde kızgınlığa gelir.","Rahim iltihabı varsa önce o tedavi edilir.","Beslenme, topallık ve sıcak stresi düzeltilmeden hormon tedavisinin başarısı düşük kalır."],
 yo:[["GnRH (yumurtlatıcı hormon)","V","Kisti olgunlaştırır; yalnız veteriner hekim uygular."],["Prostaglandin (kızgınlığı getiren hormon)","V","Sarı cisim varsa kızgınlığı başlatır; gebe hayvanda yavru attırır, bu yüzden muayenesiz uygulanmaz."],["Progesteron salan araçlar ve senkronizasyon programları","V","Kızgınlığı ve tohumlama zamanını düzenler."],["Beslenme ve yönetim düzeltmesi","Ç","Enerji dengesi, kızgınlık takibi, serinletme."]],
 ko:["Geçiş dönemi beslemesi: kondisyon kaybını sınırlama.","Doğum sonrası rahim kontrolü.","Düzenli kızgınlık gözlemi, kayıt ve yardımcı araçlar.","Yazın serinletme; topallığın önlenmesi."],
 ye:"Doğumdan sonraki enerji açığı yumurtalıkların çalışmasını geciktirir. Rasyonda aşırı protein (yüksek süt üre azotu) ve fosfor, bakır, selenyum, A ve E vitamini eksikliği döl tutmayı olumsuz etkiler.",
 ac:["Acil değildir."],
 sg:{kizgin:6,zayif:1},s:MSD+" (ineklerde kistik yumurtalık hastalığı; üreme yönetimi)"});

H({k:"yavruatma",n:"Yavru atma ve erken embriyo kaybı (genel yaklaşım)",g:[T,D],
 nd:"Gebeliğin doğumdan önce sonlanmasıdır. İlk haftalardaki kayıp (erken embriyo ölümü) çoğu zaman fark edilmez; inek yalnız geç ya da düzensiz kızgınlığa gelir. Bir sürüde ara sıra tek tük yavru atma olabilir; art arda ya da kısa sürede birkaç atık varsa bulaşıcı bir neden aranmalıdır.",
 ne:["Bulaşıcı nedenler: brusella, neospora, BVD, IBR, leptospira, listeria, salmonella, mantarlar (küflü yem), mavi dil.","Bulaşıcı olmayanlar: küflü yem ve mikotoksin, nitrat, sıcak stresi, yüksek ateşli hastalıklar, darbe ve stres, ikizlik, bazı ilaçlar (ör. gebe hayvana prostaglandin ya da kortizon).","Erken embriyo kaybı: enerji açığı, sıcak stresi, rahim iltihabı, hatalı tohumlama zamanı."],
 be:["Beklenmeyen kızgınlık, vulvadan akıntı.","Atılmış yavru ya da zarların bulunması."],
 bi:["Sonun atılmaması, rahim iltihabı, ateş.","Aynı dönemde birden çok hayvanda atık (salgın)."],
 tc:["Gebeliğin kaçıncı ayında? Sürüde son aylarda kaç atık oldu?","Yeni hayvan alımı, köpek teması, küflü yem, yem değişikliği var mı?","Aşı kayıtları (brusella, BVD, IBR, lepto) tam mı?"],
 tv:["Atık yavru, zarlar ve anadan kan örneğinin laboratuvara gönderilmesi (en değerli örnek yavru ve zarlardır).","Brusella testi; diğer etkenler için kan testleri ve sürü taraması."],
 su:["Her yavru atmayı bulaşıcı ve insana geçebilir kabul edin: eldivensiz dokunmayın.","Atan hayvanı sürüden ayırın; yavru ve zarları köpeklerin, diğer hayvanların ulaşamayacağı şekilde kaldırın.","Veteriner hekime haber verin; atık materyali soğukta (dondurmadan) saklayın ve laboratuvara ulaştırın.","Brusella şüphesi resmî bildirim gerektirir: il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin.","Bulaşık alanı temizleyip dezenfekte edin. Nedene göre sürü programını veteriner hekim belirler."],
 yo:[["Ananın bakımı (sonun atılması, rahim iltihabı yönünden izleme)","V","Gerektiğinde antibiyotik ve destek tedavisi."],["Laboratuvar teşhisi","V","Nedeni bilmeden sürüyü korumak mümkün değildir."],["Aşılama ve sürü taraması","V","Nedene göre: BVD, IBR, leptospira, brusella programı."]],
 ko:["Resmî brusella aşısı (genç dişiler) ve işletme aşıları (BVD, IBR, leptospira): tohumlamadan önce tamamlanır.","Satın alınan hayvanların test ve karantinası.","Köpeklerin yem deposuna, doğum bölmesine ve atıklara ulaşmasının engellenmesi (neospora).","Küflü yem vermeme; sıcak stresinin azaltılması."],
 ye:"Küflü silaj ve saman (mantar ve mikotoksin), yüksek nitratlı yeşil yem yavru atmaya yol açabilir. Enerji açığı erken embriyo kaybını artırır.",
 ac:["Kısa sürede birden çok yavru atma.","Yavru atan hayvanda ateş, düşkünlük."],
 zo:"Yavru atma etkenlerinin birçoğu (brusella, leptospira, listeria, salmonella, Q humması) insana bulaşır. Atık yavru, zar ve akıntıya eldivensiz dokunmayın; gebe kadınlar uzak durmalıdır. Çiğ süt tüketmeyin.",
 sg:{atma:6,akinti:2,kizgin:2,ates:1},s:MSD+" (sığırlarda yavru atma); "+TOB});

H({k:"neospora",n:"Neosporoz (neospora)",g:[T,D],
 nd:"Neospora caninum adlı tek hücreli parazitin yaptığı, sığırlarda yavru atmanın dünyada en sık nedenlerinden biridir. Parazitin asıl konağı köpektir. Enfekte inek hasta görünmez; ama gebeliklerinde yavru atabilir ve paraziti buzağısına geçirir.",
 ne:["Köpek dışkısıyla bulaşmış yem ve suyun yenmesi.","Enfekte inekten yavrusuna rahim içinde geçiş (sürüde kuşaktan kuşağa sürer).","Köpeklerin atık yavru, son ve ölü buzağı yemesi döngüyü sürdürür."],
 be:["Genellikle gebeliğin ortasında (dördüncü–altıncı aylar) yavru atma.","İnekte başka belirti yoktur."],
 bi:["Aynı ineğin sonraki gebeliklerinde yeniden atması.","Zayıf doğan ya da ayakta duramayan, sinirsel belirtili buzağılar.","Sürüde salgın şeklinde ya da yıllara yayılan atıklar."],
 tc:["Çiftlikte köpekler yem deposuna, yemliklere ve doğum bölmesine girebiliyor mu?","Aynı aileden (ana–kız) inekler mi atıyor?"],
 tv:["Atık yavruda (beyin, kalp) inceleme; anada kan antikor testi.","Sürü taraması ile enfekte ailelerin belirlenmesi."],
 su:["Yavru atma genel kurallarını uygulayın: eldiven, ayırma, materyalin laboratuvara gönderilmesi.","Etkili bir ilaç tedavisi ve yaygın kullanılan bir aşı yoktur.","Mücadele sürü yönetimiyle yapılır: test pozitif inekler ve onların dişi yavruları damızlıkta kullanılmaz, zamanla sürüden çıkarılır."],
 yo:[["Sürü taraması ve pozitif hayvanların ayıklanması","V","Kuşaktan kuşağa geçişi keser."],["Köpek kontrolü","Ç","Yeni bulaşmayı önler."]],
 ko:["Köpeklerin yem, su ve doğum alanına girişinin engellenmesi.","Atık yavru, son ve ölü buzağıların hemen, köpeklerin ulaşamayacağı şekilde yok edilmesi.","Damızlık alırken test.","Pozitif ineklerin dişi buzağılarını damızlığa ayırmama."],
 ye:"Açıkta duran yem yığını ve silajın köpek dışkısıyla kirlenmesi bulaşmanın ana yoludur.",
 ac:["Kısa sürede birden çok yavru atma."],
 sg:{atma:5},s:MSD+" (sığırlarda yavru atma: neosporoz)"});

H({k:"lepto",n:"Leptospiroz",g:[T,D,B],
 nd:"Leptospira bakterilerinin yaptığı, idrarla yayılan bir hastalıktır. Sığırlarda yavru atma, döl tutmama ve ani süt kesilmesi; buzağılarda ateş, sarılık ve kırmızı idrarla seyreden ağır hastalık yapar.",
 ne:["Enfekte hayvanın idrarıyla kirlenmiş su, çamur, mera.","Fare ve sıçanlar; domuz ve yaban hayvanları; ortak su kaynakları.","Durgun su birikintileri, yağışlı dönem."],
 be:["Erginlerde çoğu zaman belirsiz: kısa ateş, süt veriminde ani düşüş.","Memenin dört lobunda birden sütün koyulaşması, sarı–kanlı görünmesi; meme yumuşak kalır."],
 bi:["Haftalar sonra yavru atma (çoğunlukla gebeliğin ikinci yarısı), ölü ya da zayıf doğum, döl tutmama.","Buzağıda yüksek ateş, sarılık, kırmızı–kahverengi idrar, kansızlık, ölüm."],
 tc:["Sütte ani ve dört lobu birden tutan değişiklik var mı?","Çiftlikte fare sorunu, durgun su var mı?","Yavru atmalar gebeliğin geç döneminde mi?"],
 tv:["Kan antikor testleri (çift örnek), idrar ve atık yavruda etken aranması."],
 su:["Şüphede veteriner hekime haber verin; teşhis laboratuvarla konur.","Veteriner hekim hasta hayvanları ve gerekirse sürüyü antibiyotikle tedavi eder; aşılama planlar.","Akut hastalıkta erken tedaviye yanıt iyidir; yavru atma başladıktan sonra o gebelik kurtarılamaz.","İdrarla temas etmeyin; sağımda sıçrayan idrara dikkat edin."],
 yo:[["Antibiyotik","V","Bakteriyi ve idrarla saçılımı azaltır; veteriner hekim reçetesiyle."],["Destek tedavisi (sıvı, kan nakli)","V","Ağır hasta buzağıda."],["Aşılama","V","Sürüyü korur; prospektüse göre."]],
 ko:["Kemirgen mücadelesi; yem depolarının kapalı tutulması.","Durgun su birikintilerinin kurutulması, temiz su kaynağı.","Riskli sürülerde aşı (tohumlamadan önce).","Satın alınan hayvanların kontrolü."],
 ac:["Buzağıda kırmızı idrar, sarılık, yüksek ateş.","Sürüde süt veriminde ani düşüş ve yavru atmalar."],
 zo:"İnsana bulaşır (idrar, atık yavru, kirli su ile temas; ciltteki çatlaklardan ve gözden girer). Eldiven ve çizme kullanın, sağımda yüzünüze idrar sıçramasından sakının.",
 sg:{atma:4,sut:3,idrar:3,ates:2,solgun:2,kizgin:1},s:MSD+" (sığırlarda leptospiroz); "+WOAH});

H({k:"memebasi",n:"Meme başı lezyonları ve meme ödemi",g:[T],
 nd:"Meme başı derisindeki çatlak, yara, kabarcık ve siğiller ile doğum çevresinde memenin sıvı toplayarak şişmesidir (ödem). Sağımı ağrılı hâle getirir, başlığın düşmesine ve mastitise zemin hazırlar.",
 ne:["Soğuk, rüzgâr, ıslak meme ile dışarı çıkma: çatlak ve kuruma.","Sağım makinesi hataları: yüksek vakum, aşırı sağım, eskimiş lastik (meme ucunda halka, nasır).","Virüsler: yalancı inek çiçeği (kabuklu, halka biçimli yaralar), meme başı herpes iltihabı, siğiller (papillom).","Tahriş eden ya da yanlış sulandırılmış daldırma çözeltileri.","Meme ödemi: ilk doğum, kuru dönemin sonunda fazla tuz ve kesif yem."],
 be:["Meme başında kızarıklık, çatlak, kabuk, kabarcık ya da siğil.","Sağımda huzursuzluk, tekme atma, başlığı düşürme."],
 bi:["Meme ucunda sert halka, delikte daralma; sütün zor inmesi.","Yaranın iltihaplanması, ardından mastitis.","Ödemde: memede ve karın altında parmakla bastırınca çukur bırakan şişlik; meme bağlarında gevşeme."],
 tc:["Sağımdan hemen sonra meme başlarına bakın: uçta beyaz halka, morarma, çatlak var mı?","Yaralar sürüde yayılıyor mu? Sağımcıların elinde yara var mı?"],
 tv:["Lezyonların tipinin belirlenmesi; sağım makinesinin ölçümle kontrolü."],
 su:["Yaralı inekleri en son sağın; başlıkları ineklerin arasında temizleyin.","Sağım sonrası yumuşatıcılı (deri bakım maddeli) daldırma kullanın.","Virüs kaynaklı yaralar genellikle birkaç hafta içinde kendiliğinden iyileşir; amaç mastitisi önlemektir.","Makineden şüpheleniliyorsa vakum ve lastikleri kontrol ettirin.","Sütün inmesini engelleyen daralmalarda ve ağır ödemde veteriner hekime başvurun."],
 yo:[["Yumuşatıcılı meme başı daldırma ve merhemler","Ç","Deriyi onarır."],["Sağım makinesi ayarı","Ç","Asıl nedeni ortadan kaldırır."],["Ödemde idrar söktürücü ve yangı giderici","V","Ağır meme ödeminde; veteriner hekim reçetesiyle."],["Siğillerin alınması, meme ucu ameliyatı","V","Sağımı engelliyorsa."]],
 ko:["Sağım makinesinin düzenli bakımı; aşırı sağımdan kaçınma.","Kışın sağımdan çıkan ineğin ıslak memeyle soğuğa çıkarılmaması.","Yeni alınan hayvanların meme başı kontrolü.","Kuru dönemin sonunda tuz ve kesif yemin ölçülü verilmesi (ödem)."],
 ye:"Kuru dönemin sonunda fazla tuz (sodyum, potasyum) ve yüksek kesif yem meme ödemini artırır.",
 ac:["Acil değildir; meme başı tıkandıysa ya da mastitis geliştiyse veteriner hekime başvurun."],
 zo:"Yalancı inek çiçeği sağımcının elinde ağrılı kabarcıklar (sağımcı nodülü) yapabilir. Eldivenle sağın.",
 sg:{pihti:2,deri:2,sut:1},s:MSD+" (sığırlarda meme ve meme başı hastalıkları)"});

H({k:"yataninek",n:"Kalkamayan inek (yatan inek sendromu)",g:[T,E],
 nd:"İneğin bir günden uzun süre göğüs üstü yatıp kalkamamasıdır. Başlangıç nedeni ne olursa olsun (süt humması, güç doğum, yaralanma), ağır vücut altta kalan bacak kaslarını ve sinirlerini ezer; bu ikincil hasar asıl sorunu geçse bile ineğin kalkmasını engeller.",
 ne:["Geç tedavi edilen süt humması; magnezyum, fosfor ya da potasyum düşüklüğü.","Güç doğumda sinir ezilmesi; kaygan zeminde düşme, kalça çıkığı, kırık.","Toksik mastitis, ağır rahim iltihabı, yağlı karaciğer.","Sert zeminde uzun süre aynı tarafa yatma."],
 be:["İnek uyanık, çoğu zaman yiyip içiyor ama kalkamıyor.","Arka bacaklar öne ya da yana uzanmış olabilir."],
 bi:["Bacak kaslarında şişlik ve sertlik; sürünme.","Yan yatma, iştahın kesilmesi, yatak yaraları: durum kötüleşiyor demektir."],
 tc:["İnek ne zamandır yatıyor, hangi tarafına?","Yiyor, içiyor mu? Dışkı ve idrar var mı?","Kalkmaya çalışıyor mu; arka bacaklarını toplayabiliyor mu?","Memeye ve rahim akıntısına bakın."],
 tv:["Ayrıntılı muayene: kalsiyum–magnezyum–fosfor–potasyum düzeyleri, kas hasarı göstergeleri, meme, rahim, kalça ve bacaklar."],
 su:["Yatan ineği hemen veteriner hekime gösterin; neden ne kadar erken bulunursa şans o kadar artar.","İneği kalın kum ya da saman yataklı, kaymayan bir yere alın (sürüklemeden, uygun şekilde taşıyarak).","Göğüs üstü tutun ve birkaç saatte bir yattığı tarafı değiştirin; su ve yemi önüne koyun.","Kaldırma araçları (kalça kıskacı, askı) yalnız kısa süreli ve doğru kullanılırsa yararlıdır; ineği askıda asılı bırakmayın.","İştahı iyi olan ve kalkmaya çalışan inekler genellikle bir hafta içinde kalkar. İştahı kesilen, yan yatan ya da günlerce hiç çaba göstermeyen inekte sonuç kötüdür; karar veteriner hekimle verilir."],
 yo:[["Altta yatan nedenin tedavisi","V","Kalsiyum, magnezyum, fosfor, potasyum; mastitis ve rahim tedavisi."],["Ağrı kesici–yangı giderici","V","Kas ve sinir hasarını, ağrıyı azaltır."],["Bakım: yumuşak yatak, çevirme, su–yem, sağım","Ç","Tedavinin yarısı bakımdır."],["Kaldırma ve suda yüzdürme havuzu","V/Ç","Uygun vakalarda ayağa kalkmaya yardım eder."]],
 ko:["Süt hummasının önlenmesi ve yatan ineğe hemen müdahale.","Kaymayan zemin; doğum bölmesinde kalın altlık.","Güç doğuma zamanında ve doğru yardım."],
 ye:"Kuru dönem mineral dengesi (süt humması) ve aşırı yağlılık başlıca beslenme kaynaklı nedenlerdir.",
 ac:["Yatan her ergin sığır acildir.","Yan yatan, şişen, yemeyen inek."],
 sg:{yat:6,dogum:2,ist:1},s:MSD+" (sığırlarda yatan inek ve ikincil yatma sendromu)"});

/* ================= ORTAK / ÖNEMLİ ================= */
H({k:"sap",n:"Şap hastalığı",g:HEP,o:1,ih:1,
 nd:"Çift tırnaklı hayvanların çok bulaşıcı bir virüs hastalığıdır. Ağızda, dilde, tırnak aralarında ve meme başlarında içi sıvı dolu kabarcıklar yapar. Ergin hayvanı nadiren öldürür ama süt ve eti düşürür, genç buzağıları kalp tutulumu nedeniyle aniden öldürebilir. Hayvan hareketlerini ve ticareti durdurur.",
 ne:["Hasta hayvanla temas; salya, süt, dışkı ve solukla saçılan virüs.","Hayvan pazarları, kaçak ve kontrolsüz hayvan hareketi, nakil araçları.","İnsanların ayakkabı, giysi ve elleri; ortak araç gereç; rüzgâr."],
 be:["Yüksek ateş, durgunluk, süt veriminde ani düşüş.","Bol, ipliksi salya; ağzı şapırdatma, yem yiyememe.","Topallık, ayak silkeleme."],
 bi:["Dilde, diş etinde, dudakta kabarcıklar; patlayınca kırmızı, ağrılı yaralar.","Tırnak arasında ve tırnak tacında, meme başlarında kabarcık ve yaralar.","Buzağılarda belirti görülmeden ani ölüm.","İyileşen hayvanda uzun süren zayıflama, nefes darlığı, süt kaybı, mastitis, tırnak düşmesi."],
 tc:["Salya ve topallık birlikte mi? Birkaç hayvanda aynı anda mı başladı?","Ağza ve tırnak aralarına bakın (eldivenle).","Son haftalarda hayvan alımı, pazar, ziyaretçi oldu mu?"],
 tv:["Resmî veteriner hekim kabarcık sıvısı ve doku örneği alır; teşhis yetkili laboratuvarda konur ve virüs tipi belirlenir."],
 su:["Şüphede hemen il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin; bildirim yasal zorunluluktur.","Çiftliğe giriş çıkışı durdurun: hayvan, süt, gübre, araç ve ziyaretçi hareketi olmasın.","Hasta hayvanları ayırın; bakımını ayrı kişi yapsın ya da en son yapılsın.","Virüse karşı ilaç yoktur. Yumuşak yem, temiz su, kuru altlık; ağız ve ayak yaralarının bakımı veteriner hekimin önerdiği şekilde yapılır.","Yaralar genellikle iki–üç hafta içinde iyileşir; verim kaybı daha uzun sürer.","Karantina ve çevre aşılaması resmî makamlarca uygulanır."],
 yo:[["Destek bakımı","Ç","Yumuşak, lezzetli yem; bol su; kuru ve temiz zemin."],["Yaraların yerel bakımı (antiseptik yıkama, koruyucu spreyler)","V/Ç","İkincil enfeksiyonu önler; veteriner hekimin önerdiği ürünle."],["Ağrı kesici–yangı giderici","V","Ağrıyı azaltır, hayvanın yemesini sağlar."],["Antibiyotik","V","Virüse etkisizdir; yalnız ikincil bakteri enfeksiyonunda (ayak, meme) veteriner hekim reçetesiyle."]],
 ko:["Bakanlığın şap aşı kampanyalarına eksiksiz katılım (genellikle ilkbahar ve sonbahar); aşı kaydının küpe numarasıyla tutulması.","Hayvanı yalnız belgeli, aşılı ve bilinen kaynaktan alma; yeni geleni ayrı tutma.","Çiftlik girişinde dezenfeksiyon; ziyaretçi ve araç girişinin sınırlandırılması.","Salgın döneminde pazar ve ortak meradan uzak durma."],
 ac:["Salya, ağız yarası ve topallık birlikte görülürse (hemen bildirim).","Buzağılarda ani ölümler."],
 zo:"İnsanlarda hastalık yapması çok enderdir; asıl tehlike insanın virüsü elbise ve ayakkabıyla başka çiftliğe taşımasıdır.",
 sg:{salya:5,topal:4,ates:3,sut:3,ist:2,olum:1},s:WOAH+" (şap); "+TOB+"; "+MSD+" (şap hastalığı)"});

H({k:"lsd",n:"LSD (sığırların nodüler ekzantemi, yumrulu deri hastalığı)",g:HEP,o:1,ih:1,
 nd:"Sığırların çiçek virüsü ailesinden bir virüsle oluşan hastalığıdır. Deride sert yumrular, ateş ve lenf düğümlerinde büyüme yapar. Süt ve eti düşürür, deriyi bozar, yavru attırabilir. Sokucu sinekler ve diğer kan emen böceklerle yayılır.",
 ne:["Sokucu sinek, sivrisinek ve kene gibi kan emen böcekler (en çok sıcak ve nemli aylarda).","Hasta hayvanın sürüye girmesi; ortak iğne kullanımı.","Aşısız hayvan."],
 be:["Yüksek ateş, iştahsızlık, süt düşmesi.","Göz ve burun akıntısı, salya.","Omuz önü ve diz üstü lenf düğümlerinde büyüme."],
 bi:["Baş, boyun, gövde, meme, bacak ve üreme organlarında bozuk para büyüklüğünde, sert, deriden kabarık yumrular.","Yumruların ortası ölür, kabuk bağlar ve düşerek derin yara bırakır.","Bacaklarda ve gerdan altında şişlik (ödem), topallık; zatürre, mastitis, yavru atma, boğada geçici kısırlık."],
 tc:["Deriyi elle yoklayın: sert, yuvarlak yumrular var mı?","Ateş ve lenf düğümü büyümesi eşlik ediyor mu?","Sinek yoğun mu; hayvanlar aşılı mı?"],
 tv:["Resmî veteriner hekim yumru ve kabuk örneği alır; teşhis yetkili laboratuvarda konur."],
 su:["Şüphede il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (bildirimi zorunludur).","Hasta hayvanları ayırın; sinek mücadelesini hemen başlatın.","Virüse karşı ilaç yoktur; veteriner hekim ateş, ağrı ve yara enfeksiyonlarına yönelik destek tedavisi uygular.","Hafif vakalar birkaç haftada toparlar; yaygın yumrulu hayvanlarda iyileşme aylar sürebilir ve deri yaraları sinek kurdu açısından izlenir."],
 yo:[["Ağrı kesici–yangı giderici (ateş düşürücü)","V","Ateşi ve ağrıyı azaltır."],["Antibiyotik","V","Yalnız deri yaralarına ve akciğere yerleşen ikincil bakterilere karşı."],["Yara bakımı ve sinek kovucu","V/Ç","Yaraların kurtlanmasını önler."],["Sinek–kene mücadelesi","Ç","Yayılmayı azaltır."]],
 ko:["Bakanlığın LSD aşı kampanyasına katılım (genellikle yılda bir; il/ilçe tarım müdürlüğü programına göre).","Sinek ve kene mücadelesi; gübre ve su birikintilerinin giderilmesi.","Her hayvana ayrı iğne.","Hayvan alımında belge ve aşı kaydı kontrolü."],
 ac:["Deride yaygın yumrular ve yüksek ateş (bildirim).","Zor soluma, yemi bırakma."],
 sg:{deri:5,ates:3,sut:2,ist:2,burun:1,goz:1,topal:1,atma:1},s:WOAH+" (lumpy skin disease); "+TOB});

H({k:"brusella",n:"Brusella (bulaşıcı yavru atma, Malta humması)",g:[T,D,E,B],o:1,ih:1,
 nd:"Brucella abortus bakterisinin yaptığı, sığırlarda yavru atmayla seyreden müzmin bir hastalıktır. İnek ilk atıktan sonra normal doğurabilir ama mikrobu süt ve doğum akıntılarıyla saçmaya devam eder. İnsanlara bulaşan en önemli hayvan hastalıklarındandır.",
 ne:["Atık yavru, yavru zarları ve doğum akıntılarıyla bulaşmış yem, su ve meranın yenmesi.","Hastalıklı hayvan satın alınması.","Enfekte ananın sütü; nadiren çiftleşme."],
 be:["Gebeliğin genellikle son üçte birinde yavru atma.","Çoğu zaman başka belirti yoktur."],
 bi:["Sonun atılmaması, rahim iltihabı, döl tutmama.","Zayıf buzağı doğumu; süt veriminde azalma.","Boğada testis iltihabı; eklemlerde şişlik (higroma)."],
 tc:["Yavru atmalar gebeliğin son aylarında mı?","Genç dişilere brusella aşısı yapıldı mı (kayıt)?","Son yıllarda dışarıdan hayvan alındı mı?"],
 tv:["Kan ve süt testleri (Rose Bengal, tank sütü halka testi ve doğrulayıcı testler); atık materyalden etken aranması. Resmî program kapsamındadır."],
 su:["Her yavru atmada brusellayı düşünün: eldivensiz dokunmayın, atanı ayırın.","İl/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin; bildirimi zorunludur.","Hayvanlarda tedavi uygulanmaz: etkisizdir ve yasaktır. Test pozitif hayvanlar resmî program çerçevesinde sürüden çıkarılır (tazminat koşulları için müdürlüğe danışın).","Atık yavru ve zarlar derine gömülür ya da yakılır; bulaşık alan dezenfekte edilir.","Sütü kaynatmadan ya da pastörize etmeden tüketmeyin, taze peynir yapmayın."],
 yo:[["Test ve sürüden çıkarma","V","Resmî mücadele programı; hayvanda ilaç tedavisi yapılmaz."],["Aşılama","V","Genç dişi buzağılara resmî aşı; gerektiğinde ergin dişilere müdürlüğün programına göre."],["Dezenfeksiyon ve atıkların imhası","Ç","Bulaşmayı keser."]],
 ko:["Dişi buzağıların resmî brusella aşısı (konjunktival S19; genellikle 3–6 aylıkken, bir kez; yaş aralığını il/ilçe tarım müdürlüğünden teyit edin).","Hayvanı test edilmiş, hastalıktan ari işletmelerden alma.","Doğum ve atık materyalinin güvenli imhası; doğum bölmesinin dezenfeksiyonu.","Sütün pastörize edilmesi."],
 ac:["Yavru atma (özellikle birden çok hayvanda)."],
 zo:"İnsana kolay bulaşır: çiğ süt ve taze peynir, atık yavru ve doğum akıntısıyla temas, ciltteki çatlak, göz ve solunum yoluyla. İnsanda dalgalı ateş, terleme, eklem ağrısı yapar. Eldiven, maske ve gözlük kullanın; aşı uygularken göze sıçramasından sakının. Şikâyetiniz varsa hekime başvurun.",
 sg:{atma:6,akinti:1,kizgin:1},s:WOAH+" (bruselloz); "+TOB+"; "+MSD+" (sığırlarda bruselloz)"});

H({k:"tuberkuloz",n:"Sığır tüberkülozu (verem)",g:HEP,o:1,ih:1,
 nd:"Mycobacterium bovis bakterisinin yaptığı, yavaş ilerleyen müzmin bir hastalıktır. Akciğer ve lenf düğümlerinde yumrular oluşturur. Hayvan yıllarca belirti göstermeden mikrop saçabilir. İnsana bulaşır.",
 ne:["Hasta hayvanın soluğu ve öksürüğüyle havaya saçılan mikrop (kapalı, kalabalık barınakta).","Hastalıklı süt (buzağıya ve insana).","Hastalıklı hayvan satın alınması."],
 be:["Uzun süre belirti yoktur."],
 bi:["Gittikçe artan zayıflama, tüylerin matlaşması; iştah inişli çıkışlı.","Müzmin, kuru öksürük (özellikle sabah ve hareketten sonra); zor soluma.","Lenf düğümlerinde büyüme; memede sertlik."],
 tc:["İyi beslendiği hâlde zayıflayan, müzmin öksüren hayvan var mı?","Sürü son ne zaman tüberkülin testinden geçti?"],
 tv:["Tüberkülin deri testi (resmî veteriner hekimce); gerektiğinde kan testi (gama interferon).","Kesimde ve otopside yumruların görülmesi, laboratuvar doğrulaması."],
 su:["Şüphede il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (bildirimi zorunludur).","Hayvanlarda tedavi yapılmaz. Test pozitif hayvanlar resmî program kapsamında kesime sevk edilir; sürü karantinaya alınır ve aralıklı testlerle temizlenir.","Sütü kaynatmadan ya da pastörize etmeden tüketmeyin."],
 yo:[["Tüberkülin testi ve pozitiflerin sürüden çıkarılması","V","Resmî mücadele programı; ilaç tedavisi uygulanmaz."],["Barınak dezenfeksiyonu","Ç","Mikrop çevrede uzun süre canlı kalır."]],
 ko:["Düzenli sürü testi (il/ilçe tarım müdürlüğü programına göre).","Hayvanı ari ve testli işletmelerden alma.","Havadar, kalabalık olmayan barınak.","Buzağılara hastalıklı süt vermeme."],
 ac:["Acil değildir; şüphede bildirim yapın."],
 zo:"İnsana bulaşır: çiğ süt ve süt ürünleri, hasta hayvanın soluğu. Sütü pastörize edin; müzmin öksürüğünüz varsa hekime başvurun.",
 sg:{zayif:4,oksuruk:4,nefes:1},s:WOAH+" (sığır tüberkülozu); "+TOB});

H({k:"sarbon",n:"Şarbon (antraks)",g:HEP,o:1,ih:1,
 nd:"Bacillus anthracis bakterisinin yaptığı, çok hızlı seyreden öldürücü bir hastalıktır. Bakteri havayla temas edince spor oluşturur; sporlar toprakta onlarca yıl canlı kalır. Hayvan çoğu zaman ölü bulunur. İnsana bulaşır ve ölüm nedeni olabilir.",
 ne:["Sporlarla bulaşık toprak, mera ve sudan sporların alınması.","Daha önce şarbondan ölen hayvanın gömüldüğü ya da kesildiği alanlar; sel ve toprak kazısı sonrası.","Bulaşık kemik unu, yem ve deri."],
 be:["Çoğu zaman belirti görülmeden ani ölüm.","Görülürse: yüksek ateş, titreme, zor soluma, sendeleme."],
 bi:["Ölen hayvanın ağız, burun ve makatından koyu, pıhtılaşmayan kan gelmesi.","Leşin hızla şişmesi; ölüm sertliğinin oluşmaması.","Daha yavaş seyirde boğaz ve gerdan altında şişlik."],
 tc:["Hayvan aniden mi öldü? Doğal deliklerden koyu kan geliyor mu?","Bölgede daha önce şarbon görüldü mü?"],
 tv:["Resmî veteriner hekim leşi açmadan (kulak ucundan ya da damardan) kan örneği alır; teşhis laboratuvarda konur."],
 su:["ANİ ÖLEN HAYVANI KESMEYİN, AÇMAYIN, DERİSİNİ YÜZMEYİN. Leş açılırsa bakteri spor oluşturur ve toprak onlarca yıl bulaşık kalır.","Hemen il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (bildirimi zorunludur).","Leşe ve akıntılarına dokunmayın; köpek, kuş ve diğer hayvanları uzak tutun.","İmha (derin gömme ya da yakma), dezenfeksiyon, karantina ve çevre aşılaması resmî ekiplerce yapılır.","Etinden yemeyin, kimseye vermeyin; temas ettiyseniz sağlık kuruluşuna başvurun.","Aynı sürüde ateşi yükselen hayvanlar çok erken dönemde veteriner hekimce tedavi edilebilir."],
 yo:[["Antibiyotik (penisilin, oksitetrasiklin grubu)","V","Yalnız çok erken dönemde, ateşli ama henüz çökmemiş hayvanda etkilidir; veteriner hekim reçetesiyle."],["Aşılama","V","Riskli bölgede yıllık; salgında temaslı hayvanlara resmî programla."],["Leşin açılmadan imhası ve dezenfeksiyon","V","Yayılmayı önlemenin temel yolu."]],
 ko:["Şarbon görülen bölgelerde yıllık aşı (il/ilçe tarım müdürlüğü programına göre).","Ani ölen hayvanların kesilmemesi; bildirim.","Eski şarbon mezarlarının ve bulaşık meraların bilinmesi, otlatılmaması."],
 ac:["Ani ölüm ve doğal deliklerden koyu kan (kesmeyin, açmayın, bildirin).","Sürüde ani yüksek ateş ve hızlı ölümler."],
 zo:"İnsana bulaşır: hasta hayvanın kesilmesi, yüzülmesi, etine ve derisine dokunulması (deri şarbonu: ağrısız, ortası siyah yara), etinin yenmesi, sporların solunması. Şüpheli hayvanla temas ettiyseniz vakit geçirmeden sağlık kuruluşuna başvurun.",
 sg:{olum:6,ates:2,nefes:1,tit:1},s:WOAH+" (şarbon); "+TOB+"; "+MSD+" (hayvanlarda şarbon)"});

H({k:"kuduz",n:"Kuduz",g:HEP,o:1,ih:1,
 nd:"Beyni tutan, belirti başladıktan sonra tedavisi olmayan ve her zaman ölümle sonuçlanan bir virüs hastalığıdır. Sığıra kuduz köpek, tilki, çakal gibi hayvanların ısırığıyla bulaşır. İnsan için de ölümcüldür.",
 ne:["Kuduz hayvanın (köpek, tilki, çakal, kedi) ısırması.","Belirtiler ısırıktan haftalar, bazen aylar sonra başlar."],
 be:["Davranış değişikliği: huzursuzluk ya da aşırı durgunluk; sürüden ayrılma.","İştahsızlık, süt veriminde ani düşüş.","Sık ve boğuk, alışılmadık böğürme; sürekli ıkınma."],
 bi:["Yutamama, salya akması (boğazına bir şey kaçmış sanılır).","Saldırganlık, insanlara ve nesnelere yönelme; cinsel istek artışı.","Arka bacaklarda güçsüzlük, sendeleme, felç; birkaç gün içinde ölüm."],
 tc:["Hayvan son aylarda ısırıldı mı; bölgede kuduz, başıboş köpek ya da tilki var mı?","Yutamıyor ve salya akıtıyor mu? Böğürmesi değişti mi?"],
 tv:["Canlı hayvanda kesin teşhis yoktur; ölen hayvanın beyni yetkili laboratuvarda incelenir."],
 su:["Şüpheli hayvanı ayrı ve güvenli bir yere kapatın; yaklaşmayın.","ELİNİZİ AĞZINA SOKMAYIN (boğazına bir şey kaçtı sanıp bakmayın); salyasına çıplak elle dokunmayın.","Hemen il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (bildirimi zorunludur).","Tedavisi yoktur. Hayvanı kesmeyin; etini ve sütünü tüketmeyin.","Isırılan ya da salyayla temas eden herkes yarayı bol sabunlu suyla yıkayıp hemen sağlık kuruluşuna başvurmalıdır (kuduz aşısı).","Kuduz hayvan tarafından ısırıldığı bilinen sığır için resmî veteriner hekim aşı ve gözlem kararını verir."],
 yo:[["Tedavi yoktur","V","Belirti gösteren hayvan resmî usule göre itlaf edilir."],["Isırılan sağlıklı hayvanda aşılama ve gözetim","V","Yalnız resmî veteriner hekim kararıyla."]],
 ko:["Çiftlik köpek ve kedilerinin her yıl kuduz aşısı.","Başıboş köpek ve yaban hayvanlarının hayvanlara ulaşmasının engellenmesi.","Kuduz görülen bölgelerde sığırların aşılanması için veteriner hekime danışma."],
 ac:["Yutamama, salya, boğuk böğürme, saldırganlık ya da felç: dokunmayın, bildirin.","Hayvanı ısıran şüpheli köpek ya da yaban hayvanı."],
 zo:"İnsana bulaşır ve belirti başladıktan sonra ölümcüldür. Isırık, tırmalama ya da salyanın yaraya ve göze teması hâlinde yarayı bol sabunlu suyla yıkayın ve hemen sağlık kuruluşuna gidin.",
 sg:{sinir:5,salya:4,yat:2,sut:1,ist:1,tit:1},s:WOAH+" (kuduz); "+TOB+"; "+MSD+" (hayvanlarda kuduz)"});

H({k:"bef",n:"Üç gün hastalığı (BEF, sığırların geçici ateşi)",g:HEP,o:1,
 nd:"Sokucu sinek ve sivrisineklerle bulaşan bir virüs hastalığıdır. Aniden başlar, yüksek ateş, sertlik ve topallık yapar; çoğu hayvan üç gün civarında kendiliğinden düzelir. Yaz sonu ve sonbaharda salgın yapar. Ağır ve yüksek verimli hayvanlarda yatma ve süt kaybı önemli zarara yol açar.",
 ne:["Sivrisinek ve sokucu tatarcıklar (hayvandan hayvana doğrudan geçmez).","Sıcak, nemli ve sinekli mevsim; su birikintileri."],
 be:["Ani yüksek ateş, titreme.","İştahsızlık, gevişin durması, süt veriminde sert düşüş.","Göz ve burun akıntısı, salya."],
 bi:["Kaslarda sertlik, bir bacaktan ötekine geçen topallık, eklemlerde şişlik.","Yere yatma ve kalkmak istememe; yutma güçlüğü.","Ağır, yağlı ve yüksek verimli hayvanlarda uzun süren yatma, zatürre (yutma bozukluğuna bağlı), nadiren ölüm; gebe hayvanda yavru atma."],
 tc:["Mevsim ve sinek yoğunluğu uygun mu?","Kısa sürede birçok hayvanda ani ateş ve topallık mı başladı?","Hayvan yutabiliyor mu?"],
 tv:["Klinik bulgular ve salgın özelliği; kan testleri. Kanda kalsiyum düşüklüğü sık eşlik eder."],
 su:["Veteriner hekime haber verin; şap ve diğer ateşli hastalıklardan ayrılması gerekir.","Hasta hayvanı gölgeli, yumuşak altlıklı, sakin bir yere alın; su ve yemi önüne koyun, zorla kaldırıp yürütmeyin.","Yutma güçlüğü olan hayvana ağızdan ilaç ya da sıvı vermeyin (akciğere kaçar).","Veteriner hekim ateş düşürücü–yangı giderici ve gerekirse kalsiyum uygular.","Çoğu hayvan üç gün civarında ayağa kalkar ve iştahı döner; süt veriminin toparlanması haftalar sürer. Üç–dört günden uzun yatan hayvan yeniden muayene edilmelidir.","Yatan hayvanı birkaç saatte bir çevirin."],
 yo:[["Ağrı kesici–yangı giderici (ateş düşürücü)","V","Ateşi ve kas–eklem ağrısını azaltır; en etkili destek."],["Damardan ya da deri altı kalsiyum","V","Yatan, kas titremesi olan hayvanda."],["Sıvı desteği","V","Su içemeyen hayvanda damardan."],["Bakım: gölge, yatak, çevirme","Ç","Kas hasarını önler."],["Antibiyotik","V","Yalnız zatürre gelişirse."]],
 ko:["Sinek ve sivrisinek mücadelesi; su birikintilerinin kurutulması.","Salgın döneminde hayvanları akşam ve gece kapalı, havalandırmalı yerde tutma.","Aşı: Türkiye'de bulunabilirliği ve programı için veteriner hekiminize danışın."],
 ac:["Yere yatan ve kalkamayan hayvan.","Yutamayan, salya akıtan hayvan.","Salya ve topallık birlikteyse şap şüphesi dışlanana kadar hayvan hareketini durdurun."],
 sg:{ates:4,topal:4,yat:3,sut:3,tit:2,salya:2,ist:2,burun:1,goz:1},s:MSD+" (sığırların geçici ateşi)"});

H({k:"mavidil",n:"Mavi dil",g:HEP,o:1,ih:1,
 nd:"Tatarcık adı verilen küçük sokucu sineklerle (Culicoides) bulaşan bir virüs hastalığıdır. Asıl ağır hastalığı koyunda yapar; sığırlar çoğu zaman belirti göstermez ama virüsü uzun süre kanında taşır. Bazı virüs tiplerinde sığırda da ateş, ağız–burun yaraları, topallık ve yavru atma görülür.",
 ne:["Tatarcıklar (yaz sonu–sonbahar; nemli alanlar, gübrelikler).","Virüsü taşıyan hayvanın bölgeye girmesi."],
 be:["Çoğu sığırda belirti yoktur.","Görülürse: ateş, süt düşmesi, göz ve burun akıntısı, salya."],
 bi:["Burun ucunda kızarıklık, kabuk; ağızda yaralar; dudak ve yüzde şişlik.","Tırnak tacında kızarıklık, topallık; meme başlarında yara.","Yavru atma, sakat ya da zayıf buzağı doğumu."],
 tc:["Mevsim uygun mu; bölgede koyunlarda hastalık var mı?","Ağız–burun yaraları ve topallık birlikte mi? (Şap ile karışabilir.)"],
 tv:["Kan örneğinden virüs ve antikor aranması (yetkili laboratuvar)."],
 su:["Şüphede il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (bildirimi zorunludur); şaptan ayrılması gerekir.","Virüse karşı ilaç yoktur; destek bakımı: gölge, yumuşak yem, su; yaraların bakımı.","Hayvanları akşam ve gece kapalı tutun, sinek mücadelesi yapın.","Belirti gösteren sığırların çoğu bir–iki haftada toparlar."],
 yo:[["Ağrı kesici–yangı giderici","V","Ateşi ve ağrıyı azaltır."],["Yara bakımı ve gerekirse antibiyotik","V","İkincil enfeksiyona karşı."],["Sinek mücadelesi","Ç","Yayılmayı azaltır."]],
 ko:["Bakanlığın bölgesel aşı programı (il/ilçe tarım müdürlüğünden teyit edin).","Tatarcık mücadelesi; gübrelik ve nemli alanların düzenlenmesi.","Hayvan hareketlerinde belge."],
 ac:["Ağız–burun yaraları ve topallık (şap şüphesiyle birlikte bildirim)."],
 sg:{salya:3,ates:3,topal:2,burun:2,atma:2,sut:1},s:WOAH+" (mavi dil); "+TOB});

H({k:"theileria",n:"Theileriosis (tropikal theileriosis, kene humması)",g:HEP,o:1,
 nd:"Theileria annulata adlı kan parazitinin yaptığı, Hyalomma türü kenelerle bulaşan bir hastalıktır. Türkiye'de özellikle sıcak bölgelerde, yaz aylarında görülür. Lenf düğümlerini ve kanı tutar; kültür ırkı ve dışarıdan gelen hayvanlarda ölüm oranı yüksektir.",
 ne:["Enfekte kenenin kan emmesi (ilkbahar sonu–yaz).","Hastalığın bulunduğu bölgeye dışarıdan getirilen bağışık olmayan hayvanlar.","Yetersiz kene mücadelesi; barınak duvar çatlaklarında yaşayan keneler."],
 be:["Yüksek ve düşmeyen ateş.","Lenf düğümlerinde (özellikle omuz önü) belirgin büyüme.","İştahsızlık, süt düşmesi, hızlı soluma."],
 bi:["Kansızlık: göz kapağı içi soluk; ardından sarılık.","Göz kapağı içinde ve ağızda nokta şeklinde kanamalar; göz ve burun akıntısı.","Hızlı zayıflama, zor soluma (akciğer ödemi), yatma, ölüm."],
 tc:["Hayvanda kene var mı, yakın zamanda gördünüz mü?","Ateşini ölçün; omuz önündeki lenf düğümünü elle yoklayın.","Göz kapağı içi soluk ya da sarı mı?"],
 tv:["Kan yayması ve lenf düğümü sıvısının mikroskopla incelenmesi; kan sayımı, gerektiğinde moleküler test."],
 su:["Kene mevsiminde ateşi düşmeyen hayvanı aynı gün veteriner hekime gösterin; erken tedavi sonucu belirler.","Veteriner hekim parazite özel ilacı (buparvakuon) ve destek tedavisini uygular.","Hayvanı gölgede, sakin tutun; yormayın.","Erken tedavide ateş genellikle birkaç gün içinde düşer; kansızlığın düzelmesi haftalar alır. İleri dönemde tedavinin başarısı düşüktür."],
 yo:[["Parazite özel ilaç (buparvakuon)","V","Theileria'ya etkili tek ilaç grubudur; veteriner hekim uygular. Arınma süresi uzundur."],["Ağrı kesici–yangı giderici ve destek (sıvı, vitamin, demir)","V","Ateşi ve kansızlığı destekler."],["Kan nakli","V","Ağır kansızlıkta."],["Kene ilaçlaması","V/Ç","Hayvandaki keneleri öldürür."]],
 ko:["Mevsim başında başlayan düzenli kene mücadelesi; barınak çatlaklarının kapatılması ve ilaçlanması.","Hastalığın görüldüğü bölgelerde kene mevsiminden önce theileriosis aşısı (veteriner hekimle).","Dışarıdan getirilen hayvanların korunması."],
 ac:["Kene mevsiminde yüksek ateş ve lenf düğümü büyümesi.","Solgunluk, sarılık, zor soluma."],
 sg:{ates:4,solgun:4,ist:2,sut:2,nefes:2,zayif:2,goz:1,yat:1},s:MSD+" (hayvanlarda theileriosis); "+WOAH});

H({k:"babesia",n:"Babesiosis (kan işeme, kırmızı idrar hastalığı)",g:HEP,o:1,
 nd:"Babesia adlı kan parazitlerinin alyuvarları parçalamasıyla oluşan, kenelerle bulaşan bir hastalıktır. Yüksek ateş, kansızlık ve kırmızı–kahverengi idrar tipiktir. Ergin hayvanlarda genç hayvanlardan daha ağır seyreder.",
 ne:["Enfekte kenelerin kan emmesi (ilkbahar–sonbahar).","Hastalığın bulunduğu bölgeye getirilen bağışık olmayan erginler.","Stres ve başka hastalıklar gizli enfeksiyonu alevlendirebilir."],
 be:["Yüksek ateş, iştahsızlık, gevişin durması, süt düşmesi.","Hızlı soluma ve kalp atışı."],
 bi:["Kırmızı, kahverengi ya da kahve renkli idrar.","Göz kapağı içi ve ağız içi soluk, sonra sarı.","Kabızlık ya da ishal; sinirsel belirtiler (sendeleme, saldırganlık); gebe hayvanda yavru atma; ölüm."],
 tc:["İdrarın rengine bakın.","Kene var mı? Ateş kaç derece?","Göz kapağı içi soluk mu?"],
 tv:["Kan yayması ile parazitin görülmesi; kan sayımı.","Leptospiroz, theileriosis, anaplazmozis ve zehirlenmelerden ayırma."],
 su:["Kırmızı idrar ve ateş acildir: aynı gün veteriner hekimi arayın.","Veteriner hekim parazite özel ilacı uygular; ağır kansızlıkta kan nakli ve sıvı gerekir.","Hayvanı gölgede ve sakin tutun; koşturmayın.","Erken tedavide ateş ve idrar rengi genellikle bir–iki gün içinde düzelir; kansızlığın toparlanması haftalar alır."],
 yo:[["Parazite özel ilaçlar (örnek: diminazen)","V","Paraziti öldürür; veteriner hekim uygular. Arınma süreleri uzundur."],["Sıvı ve destek tedavisi","V","Böbrekleri korur."],["Kan nakli","V","Ağır kansızlıkta."],["Kene ilaçlaması","V/Ç","Yeni bulaşmayı önler."]],
 ko:["Düzenli kene mücadelesi.","Riskli bölgeye getirilen hayvanlar için veteriner hekimle koruyucu program.","Meraların ve barınağın kene yönünden yönetimi."],
 ac:["Kırmızı–kahverengi idrar.","Yüksek ateşle birlikte solgunluk ya da sarılık."],
 zo:"Bazı Babesia türleri kene ısırığıyla insana da bulaşabilir (özellikle dalağı alınmış ya da bağışıklığı zayıf kişilerde). Kene ısırığından korunun.",
 sg:{idrar:5,ates:4,solgun:4,ist:2,sut:2,atma:1,sinir:1},s:MSD+" (hayvanlarda babesiosis); "+WOAH});

H({k:"anaplazma",n:"Anaplazmozis (sarılık hastalığı)",g:HEP,o:1,
 nd:"Anaplasma marginale adlı mikroorganizmanın alyuvarlara yerleşmesiyle oluşur. Keneler, kan emen sinekler ve kanlı iğne–aletlerle bulaşır. Belirgin kansızlık ve sarılık yapar; idrar kırmızı değildir. İki yaşından büyük hayvanlarda ağır seyreder.",
 ne:["Keneler ve at sineği gibi kan emen sinekler.","Aynı iğnenin, boynuz köreltme, küpeleme ve kısırlaştırma aletlerinin hayvanlar arasında temizlenmeden kullanılması.","Taşıyıcı hayvanların sürüye girmesi."],
 be:["Ateş, iştahsızlık, süt veriminde düşme.","Halsizlik, gruptan geri kalma."],
 bi:["Belirgin solgunluk, ardından sarılık (göz akı, vulva, meme derisi sarı).","Hızlı zayıflama, kabızlık, koyu dışkı; zor soluma.","Sıkıştırılan ya da yürütülen hayvanda ani çöküş ve ölüm; gebede yavru atma."],
 tc:["Göz kapağı içi ve vulva rengi soluk ya da sarı mı?","İdrar kırmızı mı? (Kırmızı değilse anaplazmozis, kırmızıysa babesiosis daha olasıdır.)","Hayvan kaç yaşında?"],
 tv:["Kan yayması ve kan sayımı; gerektiğinde moleküler ve antikor testleri."],
 su:["Solgun, sarılıklı hayvanı yormayın, kovalamayın: kansız hayvan sıkıştırılınca ölebilir.","Veteriner hekimi arayın; tedavi erken dönemde tetrasiklin grubu antibiyotikle yapılır.","Ağır kansızlıkta kan nakli gerekebilir.","İyileşme yavaştır; kanın toparlanması haftalar alır. İyileşen hayvan taşıyıcı kalabilir."],
 yo:[["Tetrasiklin grubu antibiyotik (oksitetrasiklin)","V","Temel tedavi; veteriner hekim reçetesiyle."],["Kan parazitine karşı ikinci seçenek ilaç","V","Bazı ülkelerde kullanımı kısıtlıdır ve arınma süresi uzundur; gerekip gerekmediğine veteriner hekim karar verir."],["Kan nakli ve destek","V","Ağır kansızlıkta."]],
 ko:["Kene ve sinek mücadelesi.","Her hayvana ayrı iğne; aletlerin hayvanlar arasında dezenfekte edilmesi.","Satın alınan hayvanların kontrolü."],
 ac:["Belirgin solgunluk ya da sarılıkla birlikte halsizlik.","Hayvanın yürütülürken yığılması."],
 sg:{solgun:6,ates:2,zayif:2,ist:2,sut:1,kabiz:2,atma:1,nefes:1},s:MSD+" (geviş getirenlerde anaplazmozis); "+WOAH});

H({k:"paratb",n:"Paratüberküloz (Johne hastalığı)",g:[T,D,E],o:1,
 nd:"Mycobacterium avium subsp. paratuberculosis bakterisinin bağırsak duvarını kalınlaştırdığı müzmin, tedavisiz bir hastalıktır. Hayvan buzağıyken bulaşır, belirtiler yıllar sonra (genellikle iki–altı yaş arasında) çıkar: durdurulamayan ishal ve iştahı yerinde olduğu hâlde erime.",
 ne:["Buzağının ilk haftalarda hastalıklı dışkıyla bulaşmış meme, ağız sütü, süt, su ve yemle mikrobu alması.","Rahim içinde anadan yavruya geçiş.","Taşıyıcı hayvan satın alınması."],
 be:["Süt veriminde azalma, yavaş kilo kaybı.","Aralıklı, sonra sürekli hâle gelen sulu ishal."],
 bi:["Fışkırır tarzda, kokusuz, kansız ishal; iştah normal olduğu hâlde ileri derecede zayıflama.","Çene altında yumuşak şişlik (şişe çene).","Tedaviye yanıt yok; hayvan sonunda kaybedilir."],
 tc:["İştahı iyi, ateşi yok ama ishal ve zayıflama var mı?","Hayvan iki yaşından büyük mü?","Sürüde benzer şekilde erimiş, sürüden çıkarılmış inekler oldu mu?"],
 tv:["Dışkıda etken aranması (PCR, kültür); kan ve süt antikor testleri.","Kesimde bağırsak ve lenf düğümü incelemesi."],
 su:["Şüpheli hayvanı veteriner hekime muayene ettirin ve test yaptırın.","Etkili ve uygulanabilir bir tedavi yoktur; hasta hayvan zayıflamadan sürüden çıkarılır.","Hasta hayvanın sütü ve ağız sütü buzağılara verilmez.","Mücadele yıllar süren bir sürü programıdır: test, ayıklama ve buzağı hijyeni."],
 yo:[["Test ve ayıklama","V","Saçıcı hayvanların sürüden çıkarılması."],["Buzağı hijyeni","Ç","Asıl korunma: buzağının hastalıklı dışkı ve sütle temasının kesilmesi."]],
 ko:["Temiz doğum bölmesi; buzağının doğar doğmaz anasından ayrılması.","Yalnız test negatif ineklerin ağız sütünün kullanılması; sütün pastörize edilmesi ya da mama.","Buzağı ve genç hayvanların ergin gübresinden uzak tutulması.","Damızlık alırken sürü geçmişi ve test."],
 ye:"Dışkıyla kirlenmiş yem, su ve mera bulaşma yoludur; genç hayvanlara erginlerin yem artığı verilmemelidir.",
 ac:["Acil değildir; ilerlemiş vakada hayvan refahı için karar geciktirilmemelidir."],
 sg:{ishal:4,zayif:5,sut:2},s:MSD+" (geviş getirenlerde paratüberküloz); "+WOAH});

H({k:"listeria",n:"Listeriozis (silaj hastalığı, dönme hastalığı)",g:HEP,o:1,
 nd:"Listeria monocytogenes bakterisinin yaptığı bir hastalıktır. En sık beyin sapını tutar: tek taraflı yüz felci ve daire çizerek dönme görülür. Yavru atma ve genç hayvanlarda kana karışma biçimleri de vardır. Kaynak çoğunlukla iyi yapılmamış, bozuk silajdır.",
 ne:["Kötü fermente olmuş, toprak bulaşmış, pH'ı yüksek silaj (özellikle silajın üstü, kenarı, küflü kısımları).","Çürümüş yem artıkları, bozuk balya silajı.","Ağız içindeki küçük yaralardan (diş değiştirme, sert yem) mikrobun sinire girmesi; kış–ilkbahar ayları."],
 be:["Durgunluk, gruptan ayrılma, iştahsızlık, ateş.","Başı bir yana eğik tutma."],
 bi:["Tek taraflı yüz felci: bir kulak ve göz kapağı düşük, dudak sarkık; aynı taraftan salya ve yem dökülmesi.","Hep aynı yöne daire çizerek dönme; başı duvara dayama.","Yutma güçlüğü, yere yatma; gebede yavru atma; tedavi edilmezse ölüm."],
 tc:["Silaj veriliyor mu, kalitesi nasıl; küflü ve kötü kokulu kısımlar yediriliyor mu?","Yüzün iki yanını karşılaştırın: kulak, göz kapağı ve dudak bir tarafta düşük mü?","Hayvan hep aynı yöne mi dönüyor?"],
 tv:["Sinir muayenesi; gerektiğinde omurilik sıvısı incelemesi.","Kuduz, PEM, sinirsel ketozis ve kulak iltihabından ayırma (kuduz olasılığı nedeniyle dikkatle)."],
 su:["Sinirsel belirtili hayvana dikkatle yaklaşın; kuduz dışlanana kadar ağzına çıplak elle dokunmayın.","Veteriner hekimi aynı gün arayın: tedavi erken ve yeterince uzun yapılırsa başarı şansı vardır.","Şüpheli silajı hemen kesin.","Hayvanı yumuşak altlıklı bir bölmeye alın; yutamıyorsa su ve besin desteğini veteriner hekim düzenler.","Düzelme yavaştır ve haftalar alabilir; yatan hayvanlarda sonuç genellikle kötüdür."],
 yo:[["Antibiyotik (penisilin ya da oksitetrasiklin grubu)","V","Yüksek dozda ve uzun süre gerekir; veteriner hekim reçetesiyle."],["Ağrı kesici–yangı giderici","V","Beyindeki yangıyı azaltır."],["Sıvı ve besleme desteği","V","Yutamayan hayvanda."]],
 ko:["Silajın iyi sıkıştırılması, hava almayacak şekilde kapatılması, toprak bulaştırılmaması.","Bozuk, küflü silajın ve yemlikteki eski artıkların verilmemesi.","Yemliklerin düzenli temizlenmesi."],
 ye:"Doğrudan silaj kalitesiyle ilişkilidir. İyi fermente olmuş (yeterince asitli) silajda bakteri çoğalamaz; hava alan, topraklı ve küflü silajda çoğalır.",
 ac:["Dönme, yüz felci, yutamama.","Yere yatan sinirsel belirtili hayvan."],
 zo:"İnsana bulaşır (çiğ süt ve süt ürünleri, atık materyalle temas). Gebe kadınlar, yaşlılar ve bağışıklığı zayıf kişiler için tehlikelidir. Atık yavruya eldivensiz dokunmayın, sütü pastörize edin.",
 sg:{sinir:5,salya:3,ates:2,ist:2,atma:2,yat:2},s:MSD+" (hayvanlarda listeriozis)"});

H({k:"tetanoz",n:"Tetanoz (kazıklı humma)",g:HEP,o:1,
 nd:"Topraktaki Clostridium tetani bakterisinin, hava almayan derin yaralarda çoğalıp sinirleri etkileyen bir zehir üretmesidir. Kaslar sürekli kasılı kalır. Sığırda atlara göre daha seyrektir ama görüldüğünde ağırdır.",
 ne:["Derin, kirli, hava almayan yaralar: çivi batması, kısırlaştırma (özellikle lastikle), boynuz köreltme, kuyruk kesme.","Güç doğum ve sonun atılmaması sonrası rahim; yeni doğanda göbek.","Temiz olmayan aletlerle yapılan işlemler."],
 be:["Sert, tahta gibi yürüme; kuyruğun dik ve kalkık durması.","Kulakların dik durması, burun deliklerinin açılması.","Çenenin kilitlenmesi: yem ve suyu alamama, salya."],
 bi:["Üçüncü göz kapağının göze doğru kayması.","Şişkinlik (geğirememe).","Ses ve dokunmayla şiddetlenen kasılmalar; yere testere tezgâhı gibi dört bacak gergin düşme; solunum kaslarının tutulmasıyla ölüm."],
 tc:["Son haftalarda yara, kısırlaştırma, boynuz köreltme, doğum oldu mu?","Çene açılabiliyor mu? Kuyruk dik mi?","El çırpınca hayvan kasılıyor mu?"],
 tv:["Teşhis belirtilerle konur; yaranın bulunması."],
 su:["Veteriner hekimi hemen arayın.","Hayvanı karanlık, sessiz, yumuşak altlıklı bir yere alın; gürültü ve dokunmayı en aza indirin.","Veteriner hekim yarayı açıp temizler, antibiyotik, tetanoz antiserumu ve kas gevşetici uygular.","Yutamayan hayvana ağızdan bir şey vermeyin.","Hafif vakalar haftalar süren bakımla iyileşebilir; yere düşen hayvanlarda sonuç genellikle kötüdür."],
 yo:[["Yaranın açılması ve temizlenmesi","V","Bakterinin çoğaldığı havasız ortamı ortadan kaldırır."],["Antibiyotik (penisilin grubu)","V","Bakteriyi öldürür; veteriner hekim reçetesiyle."],["Tetanoz antiserumu (antitoksin)","V","Henüz sinire bağlanmamış zehri etkisiz kılar; erken dönemde yararlıdır."],["Kas gevşetici–sakinleştirici ve bakım","V","Kasılmaları azaltır."]],
 ko:["Kısırlaştırma, boynuz köreltme gibi işlemlerde temiz alet ve yara bakımı.","Riskli işletmelerde tetanoz içeren klostridial karma aşı (veteriner hekimle).","Derin yaralarda veteriner hekime danışma (koruyucu antiserum)."],
 ac:["Çene kilitlenmesi, sert yürüyüş, kasılmalar.","Yere düşen, soluk almakta zorlanan hayvan."],
 zo:"Hayvandan insana bulaşmaz; ancak insanlar da aynı toprak bakterisine yaralanmayla yakalanır. Tetanoz aşınızın güncel olmasına dikkat edin.",
 sg:{tit:5,salya:2,sis:2,yat:2,ist:2,sinir:1},s:MSD+" (hayvanlarda tetanoz)"});

H({k:"botulismus",n:"Botulismus (yem zehirlenmesi felci)",g:HEP,o:1,
 nd:"Clostridium botulinum bakterisinin yemde ürettiği çok güçlü bir sinir zehrinin yenmesiyle oluşur. Kaslar gevşer ve felç olur; hayvan uyanıktır ama kalkamaz, yutamaz. Genellikle birkaç hayvan birden etkilenir.",
 ne:["İçine hayvan leşi (fare, kuş, kedi, tavuk) karışmış silaj, balya ya da kuru ot.","Kümes hayvanı gübresi ya da altlığı serilmiş mera ve bununla bulaşmış yem.","Çürümüş, hava almış silaj ve bozuk yem; durgun, leş bulaşmış su.","Fosfor eksikliğinde kemik yalama–kemirme alışkanlığı."],
 be:["Arka bacaklarda güçsüzlük, sallanarak yürüme.","Yemi çiğneyip yutmada güçlük; su içerken burundan gelmesi.","Kuyrukta gevşeklik."],
 bi:["Dilin gevşemesi: dışarı çekilince hayvan geri çekemez; salya.","Yere yatma, başı böğre ya da yere koyma; uyanık ama güçsüz.","Solunum kaslarının felciyle ölüm."],
 tc:["Dil ağızdan sarkıyor mu, hayvan yutabiliyor mu? Uzaktan gözleyin; elinizi ağzına sokmayın, dili çekmeyin (kuduz da aynı belirtileri verir). Dil muayenesini veteriner hekim yapar.","Birden çok hayvan mı etkilendi?","Yemde leş parçası, kümes gübresi, bozuk silaj var mı?"],
 tv:["Teşhis belirtiler ve yem öyküsüyle konur; zehrin laboratuvarda gösterilmesi güçtür.","Süt humması, kuduz, listeriozis ve zehirlenmelerden ayırma."],
 su:["Veteriner hekimi hemen arayın; şüpheli yemi bütün hayvanlardan uzaklaştırın.","Yutamayan hayvana ağızdan sıvı ya da yem vermeyin.","Belirli bir panzehir sığırlar için çoğu zaman bulunmaz; tedavi bakımdır: yumuşak yatak, çevirme, veteriner hekimin vereceği sıvı ve besin desteği.","Hafif etkilenen ve yutabilen hayvanlar haftalar içinde düzelebilir; yatan hayvanların çoğu kaybedilir.","Etkilenen hayvanların et ve sütünün tüketimi için veteriner hekime danışın."],
 yo:[["Destek bakımı (sıvı, sondayla besleme, çevirme)","V/Ç","Zehrin etkisi geçene kadar hayvanı yaşatmayı amaçlar."],["Antitoksin","V","Bulunabilirse ve çok erken verilirse yararlı olabilir."],["Sürünün kalanına aşı","V","Riskli işletmelerde veteriner hekimle."]],
 ko:["Silaj ve balyaya leş karışmasını önleme; kemirgen mücadelesi; ölü hayvanların hemen kaldırılması.","Kümes gübresinin sığır merasına ve yem alanına serilmemesi.","Bozuk, kokmuş silajın verilmemesi.","Riskli yerlerde botulismus aşısı; yeterli fosfor ve mineral."],
 ye:"Doğrudan yem kaynaklıdır: leş bulaşmış ya da çürümüş silaj, balya ve kuru ot. Karma yem vagonu tek bir leşi bütün sürüye dağıtabilir.",
 ac:["Yutamama, dilin sarkması, yere yatma.","Aynı yemi yiyen birkaç hayvanda birden güçsüzlük."],
 zo:"Hayvandan insana temasla bulaşmaz; zehir yalnız zehirli yiyeceğin yenmesiyle etki eder.",
 sg:{yat:5,salya:3,tit:1,ist:2,olum:2,nefes:1},s:MSD+" (hayvanlarda botulismus)"});

H({k:"urezehir",n:"Üre (protein olmayan azot) zehirlenmesi",g:[E,T,D],o:1,
 nd:"Üre işkembede amonyağa dönüşür; mikroplar bunu protein yapımında kullanır. Hayvan alışık olmadığı miktarda ya da iyi karışmamış üre alırsa amonyak kana geçer ve dakikalar–saatler içinde öldürebilir.",
 ne:["Ürenin yeme iyi karıştırılmaması (topak kalması), hesap–tartı hatası.","Alıştırma yapılmadan üreli yeme başlanması; aç hayvanın birden yüklenmesi.","Hayvanların üre gübresi çuvalına, sıvı gübreye ya da üreli yalama taşına serbestçe ulaşması.","Rasyonda yeterli tahıl (enerji) olmaması; üreli yemin ıslanması."],
 be:["Yemden kısa süre sonra (genellikle yarım saat–bir saat içinde) huzursuzluk, kas ve deri seğirmesi.","Salya, diş gıcırdatma, sık idrar ve dışkı.","Karın ağrısı, şişkinlik."],
 bi:["Titreme, sendeleme, zor ve sık soluma.","Kasılma nöbetleri, böğürme, yere düşme.","Kısa sürede ölüm; leş hızla şişer."],
 tc:["Hayvanlar ne yedi, yeme üre katıldı mı, karışım iyi miydi?","Belirtiler yemden hemen sonra mı başladı; birkaç hayvan birden mi?","Gübre çuvalına ulaşmış olabilirler mi?"],
 tv:["Yem öyküsü ve belirtiler; işkembe sıvısının pH'ı ve amonyak düzeyi; yem analizi."],
 su:["Çok acildir: hemen veteriner hekimi arayın ve şüpheli yemi kaldırın.","Veteriner hekim işkembeye sirke (seyreltik asetik asit) ve bol soğuk su verir; bu, amonyağın kana geçişini yavaşlatır. Uygulama sondayla yapılır.","Şişme varsa gaz boşaltılır.","Erken müdahale edilen hayvanlar birkaç saat içinde toparlar; kasılma nöbeti geçiren ya da yatan hayvanlarda sonuç genellikle kötüdür.","Kalan yemi analiz ettirmeden yeniden vermeyin."],
 yo:[["İşkembeye sirke (seyreltik asetik asit) ve soğuk su","V","Amonyağı bağlar ve emilimini azaltır."],["İşkembenin boşaltılması","V","Ağır vakada."],["Sıvı ve destek tedavisi","V","Dolaşımı ve böbrekleri destekler."]],
 ko:["Ürenin doğru tartılıp yeme çok iyi karıştırılması; tercihen fabrika yemi içinde kullanılması.","Üreli rasyona birkaç haftada kademeli alıştırma; aç hayvana vermeme.","Gübre ve üre çuvallarının kilitli yerde saklanması.","Üreli yemin yanında yeterli tahıl; buzağılara üre vermeme."],
 ye:"Doğrudan yem kaynaklıdır. Üre, işkembesi gelişmiş ve alıştırılmış hayvanlarda ölçülü kullanıldığında protein kaynağıdır; hata payı küçüktür.",
 ac:["Yemden kısa süre sonra titreme, salya, zor soluma.","Birkaç hayvanda birden kasılma ve ani ölüm."],
 sg:{tit:4,olum:4,salya:3,nefes:3,sis:2,yat:2},s:MSD+" (protein olmayan azot zehirlenmesi); "+NAS});

H({k:"nitrat",n:"Nitrat – nitrit zehirlenmesi",g:[E,T,D],o:1,
 nd:"Bazı yemlerde biriken nitrat işkembede nitrite dönüşür. Nitrit kana geçince kanın oksijen taşımasını engeller; kan çikolata kahvesi rengini alır ve hayvan oksijensiz kalır. Saatler içinde öldürebilir.",
 ne:["Yüksek nitratlı yeşil yemler: kuraklık, don ya da bulutlu hava sonrası biçilen sorgum, sudan otu, mısır hasılı, yulaf, yabancı otlar (sirken, horoz ibiği).","Aşırı azotlu gübre ya da hayvan gübresi verilmiş tarla; gübre karışmış su ve kuyu suyu.","Aç hayvanın bu yemlerden birden çok yemesi; biçilip yığın hâlinde kızışan yeşil ot."],
 be:["Yemden birkaç saat sonra halsizlik, sendeleme, kas titremesi.","Hızlı ve zor soluma, hızlı kalp atışı."],
 bi:["Göz kapağı içi, ağız içi ve vulvanın mavimsi–kahverengi renk alması.","Yere düşme, kasılma, ölüm.","Hayatta kalan gebe hayvanlarda günler sonra yavru atma."],
 tc:["Hayvanlar hangi yeşil yemi yedi; kuraklık ya da don sonrası mı biçildi?","Ağız içi ve vulvanın rengi kahverengi–mavi mi?","Alınan kan çikolata kahvesi renginde mi?"],
 tv:["Kanın renginin değerlendirilmesi; yem ve suda nitrat ölçümü.","Ölen hayvanda göz sıvısında nitrat."],
 su:["Çok acildir: hemen veteriner hekimi arayın.","Şüpheli yemi kaldırın; hayvanları yormayın, kovalamayın (oksijen ihtiyacı artar).","Veteriner hekim panzehiri damardan uygular; erken verildiğinde yanıt hızlıdır.","Kurtulan hayvanlar genellikle bir gün içinde toparlar; gebeleri yavru atma yönünden izleyin.","Şüpheli yemi analiz ettirmeden yeniden vermeyin."],
 yo:[["Panzehir (damardan; kanın oksijen taşımasını geri getirir)","V","Yalnız veteriner hekim uygular; gıda hayvanlarında kullanım koşulları ve arınma süresi veteriner hekimce belirlenir."],["İşkembeye soğuk su ve nitrit oluşumunu azaltan uygulamalar","V","Emilimi yavaşlatır."],["Destek (oksijen, sakin ortam)","V/Ç","Stresin azaltılması."]],
 ko:["Kuraklık, don ve yoğun gübreleme sonrası biçilen yeşil yemlerin nitrat analizi.","Riskli yemi kuru ot ve tahılla seyrelterek, azar azar ve alıştırarak verme; aç hayvana vermeme.","Riskli hasılı silaj yapma (fermantasyon nitratı azaltır).","Su kaynağının gübre sızıntısından korunması."],
 ye:"Doğrudan yem ve su kaynaklıdır. Sorgum–sudan otu, mısır hasılı ve bazı yabancı otlar stres koşullarında nitrat biriktirir; bitkinin alt sap kısmı en yüksek nitratı taşır.",
 ac:["Zor soluma ve ağız içinde kahverengi–mavi renk.","Yeşil yemden sonra birkaç hayvanda ani çöküş ve ölüm."],
 sg:{nefes:5,olum:4,tit:3,solgun:2,atma:2,yat:2},s:MSD+" (hayvanlarda nitrat ve nitrit zehirlenmesi)"});

H({k:"mikotoksin",n:"Küflü yem ve mikotoksin zehirlenmesi",g:HEP,o:1,
 nd:"Küf mantarlarının yemde ürettiği zehirlere mikotoksin denir (aflatoksin, zearalenon, DON, T-2, okratoksin, fumonisin gibi). Çoğu zaman ani zehirlenme değil, sinsi verim kaybı, döl tutma sorunları ve bağışıklık düşüklüğü yapar. Aflatoksin süte geçer ve insan sağlığı için yasal sınırı vardır.",
 ne:["Nemli hasat edilen ya da nemli depolanan tahıl, küspe ve yem.","Hava alan, iyi sıkıştırılmamış silaj; küflü kuru ot, saman ve ekmek.","Sıcak ve nemli depo; yemlikte bekleyen artık yem.","Küf gözle görülmese de mikotoksin bulunabilir; küfün görünmesi de her zaman toksin olduğu anlamına gelmez."],
 be:["Yem tüketiminde azalma, yemi seçme ve reddetme.","Süt veriminde ve canlı ağırlık artışında açıklanamayan düşüş.","Yumuşak dışkı, mat tüy."],
 bi:["Döl tutmama, düzensiz kızgınlık, vulva ve memede şişme (zearalenon), yavru atma.","Sık hastalanma, aşılara zayıf yanıt, mastitis ve topallıkta artış.","Karaciğer hasarı, sarılık; yüksek dozda ölüm (aflatoksin).","Tank sütünde aflatoksin M1'in yasal sınırı aşması."],
 tc:["Yemde küf, kızışma, topaklanma, kötü koku var mı?","Sorun yeni bir parti yemle mi başladı?","Sürünün geneli mi etkilendi?"],
 tv:["Yem örneklerinin mikotoksin analizi (doğru örnekleme şarttır); sütte aflatoksin M1.","Benzer belirti veren hastalıkların dışlanması."],
 su:["Şüpheli yemi hemen kesin. Analiz sonucu gelmeden yeniden vermeyin; yasal sınırı aşan yem temiz yemle karıştırılarak da kullanılamaz. Sağılan ineklere ve genç hayvanlara küflü yem vermeyin.","Yemi analiz ettirin; veteriner hekim ve yem danışmanıyla rasyonu düzenleyin.","Belirli bir panzehir yoktur; tedavi destek amaçlıdır.","Temiz yeme geçildikten sonra iştah genellikle birkaç gün içinde düzelir; süt aflatoksini birkaç gün içinde düşer; döl tutma ve bağışıklığın toparlanması haftalar alır."],
 yo:[["Bulaşık yemin kaldırılması","Ç","Asıl tedavi."],["Toksin bağlayıcı yem katkıları","Ç","Bazı mikotoksinleri (özellikle aflatoksini) bağırsakta bağlar; yem danışmanı önerisiyle. Her toksine etkili değildir."],["Destek tedavisi (karaciğer koruyucu, vitamin)","V","Etkilenen hayvanlarda."]],
 ko:["Tahıl ve küspenin kuru alınması ve kuru, havadar depolanması.","Silajın iyi sıkıştırılıp kapatılması; silaj yüzünün düzgün ve hızlı ilerletilmesi; küflü kısımların atılması.","Yemliklerin her gün temizlenmesi.","Riskli dönemlerde yem ve süt analizleri."],
 ye:"Tamamen yem kaynaklıdır. Aflatoksin için sütte ve yemde yasal sınırlar vardır; sınırı aşan süt satılamaz. Küflü yemi 'besi hayvanı yer' diye vermek de verimi ve sağlığı bozar.",
 ac:["Bir parti yemden sonra birden çok hayvanda yem reddi, sarılık ya da ölüm.","Tank sütünde aflatoksin uyarısı."],
 zo:"Bulaşıcı değildir; ancak aflatoksin süte geçer ve insan sağlığı için zararlıdır. Küflü yemle çalışırken toz maskesi kullanın.",
 sg:{ist:3,sut:3,kizgin:3,atma:2,zayif:2,ishal:1,solgun:1},s:MSD+" (mikotoksikozlar); "+NAS});

/* ================= DOZ KAYITLARI =================
   Her kayıt MSD Veterinary Manual'ın belirtilen sayfasından 2026-12-05 tarihinde canlı okunarak yazıldı. Bellekten doz YAZILMAZ.
   Yeni doz eklerken: kaynağı açın, cümleyi doğrulayın, url ve tarih alanını doldurun; doğrulanamayan doz yazılmaz (kartta "doz için veteriner hekim / prospektüs" kalır).
   Yazılmayanlar (bilerek): insan sağlığı için kritik önemdeki, son çare sayılan antibiyotik grupları, makrolidler, gıda hayvanında yasak/kısıtlı maddeler,
   ABD'de etiket dışı sayılan dozlar (prokain penisilin), kaynağın "ABD ve Avrupa'da onaylı değil, kanser yapıcı olabileceğinden şüpheleniliyor" dediği kan paraziti ilacı, kaynakta sığır dozu bulunmayanlar. Ayrıntı: test/YAYIN.md madde 14.
   h: hesaplayıcı — {a,b: kg başına alt–üst, br: birim} ya da {pct:1} (susuzluk yüzdesi).
   kgmin / kgmax + kgkim: hesabın yapılacağı ağırlık aralığı (buzağıya özgü doz ergin ağırlıkta, yalnız ineğe özgü doz buzağı ağırlığında hesaplanmaz).
   kati:1 — katı/toz madde (ml gösterilmez, yoğunluk sorulmaz); yermax — bir enjeksiyon yerine verilebilecek en çok ml (kaynaktan). */
var MU="https://www.msdvetmanual.com",DT="2026-12-05";
var SG_DOZ={};function Z(id,o){o.id=id;o.tarih=DT;o.url=MU+o.url;SG_DOZ[id]=o}
Z("ca_iv",{grup:"Kalsiyum",etken:"Kalsiyum glukonat (boroglukonat) çözeltisi, %23",doz:"500 ml (ergin süt ineği; yaklaşık 10,7 g kalsiyum sağlar)",yol:"damar içi, yavaş (10–20 dakikada); kalp dinlenerek ya da nabız izlenerek",siklik:"bir kez",sure:"tek uygulama",kisit:"Yatan (2.–3. evre) inek; yalnız veteriner hekim uygular",not:"Ürünler ülkeye göre biraz değişir; çoğu uygulama başına 8–12 g kalsiyum sağlar. Kalp ritmi bozulur ya da yavaşlarsa verme durdurulur.",url:"/metabolic-disorders/parturient-paresis-in-ruminants/parturient-paresis-in-cows"});
Z("ca_sc",{grup:"Kalsiyum",etken:"Kalsiyum glukonat çözeltisi, %23",doz:"500 ml",yol:"deri altı (kürek kemiğinin arkasında, en az iki yere bölünerek)",siklik:"bir kez",sure:"tek uygulama",kisit:"Ayakta duran (1. evre) inek; şekerli (dekstrozlu) çözeltiler deri altına verilmez",not:"Ardından ağızdan kalsiyum desteği önerilir.",url:"/metabolic-disorders/parturient-paresis-in-ruminants/parturient-paresis-in-cows"});
Z("ca_po",{grup:"Kalsiyum",etken:"Ağızdan kalsiyum bolusu (kalsiyum klorür / kalsiyum sülfat içeren)",doz:"Tipik bir bolus 40–55 g element kalsiyum sağlar (ürüne göre)",yol:"ağızdan",siklik:"bir bolus, 12 saat sonra ikinci bolus",sure:"iki uygulama",kisit:"Yalnız ayakta duran ve yutabilen inek",not:"Bolus sayısı için ürün prospektüsü esastır.",url:"/metabolic-disorders/parturient-paresis-in-ruminants/parturient-paresis-in-cows"});
Z("pg",{grup:"Enerji kaynağı",etken:"Propilen glikol",doz:"İnek başına 250–400 g (hafif vakada 300 g)",yol:"ağızdan (şuruplama)",siklik:"24 saatte bir",sure:"3–5 gün",kisit:"Ergin inek",not:"Fazlasının başka türlerde sinir sistemini baskıladığı bildirilmiştir; yutamayan hayvana verilmez.",url:"/metabolic-disorders/hyperketonemia-in-cattle/hyperketonemia-in-cattle"});
Z("dekstroz",{grup:"Enerji kaynağı",etken:"Dekstroz çözeltisi, %50",doz:"500 ml",yol:"damar içi",siklik:"tek seferde",sure:"tek uygulama",kisit:"Ergin inek; yalnız veteriner hekim uygular",not:"Kaynağa göre iyileşme süresini kısaltmaz, etkisi geçicidir; sinirsel ketoziste önerilir. Çok yoğun bir çözeltidir: damar dışına kaçmamalıdır.",url:"/metabolic-disorders/hyperketonemia-in-cattle/hyperketonemia-in-cattle"});
Z("b12",{grup:"Vitamin",etken:"B12 vitamini",doz:"İnek başına 1,25–5 mg",yol:"kas içi",siklik:"24 saatte bir",sure:"3–5 gün",kisit:"Ergin inek",not:"Propilen glikole yardımcı tedavi olarak.",url:"/metabolic-disorders/hyperketonemia-in-cattle/hyperketonemia-in-cattle"});
Z("mg_iv",{grup:"Magnezyum – kalsiyum",etken:"Kalsiyum boroglukonat %40 + magnezyum sülfat %25",doz:"400 ml kalsiyum boroglukonat + 50 ml magnezyum sülfat",yol:"damar içi, yavaş; kalp izlenerek",siklik:"bir kez",sure:"tek uygulama",kisit:"Ergin inek; yalnız veteriner hekim uygular",not:"Tedavi sırasında hayvan uyarılmaz; uyarı ölümcül nöbeti tetikleyebilir.",url:"/metabolic-disorders/disorders-of-magnesium-metabolism/hypomagnesemic-tetany-in-cattle-and-sheep"});
Z("mg_sc",{grup:"Magnezyum",etken:"Magnezyum sülfat çözeltisi, %25",doz:"İnek başına 120–400 ml",yol:"deri altı",siklik:"bir kez (damar içi tedaviye ek)",sure:"tek uygulama",kisit:"Ergin inek; veteriner hekim uygular",not:"",url:"/metabolic-disorders/disorders-of-magnesium-metabolism/hypomagnesemic-tetany-in-cattle-and-sheep"});
Z("mgo",{grup:"Magnezyum",etken:"Magnezyum oksit",doz:"Sığır başına günde 60 g",yol:"ağızdan (kuru ota ya da yeme katılarak)",siklik:"her gün",sure:"riskli dönem boyunca",kisit:"Ergin sığır",not:"Tedaviden sonra verilmezse hastalık 36 saat içinde tekrarlayabilir.",url:"/metabolic-disorders/disorders-of-magnesium-metabolism/hypomagnesemic-tetany-in-cattle-and-sheep"});
Z("tiamin",{grup:"Vitamin",etken:"B1 vitamini (tiamin)",doz:"10 mg/kg",yol:"ilk doz yavaş damar içi ya da kas içi; sonrakiler kas içi ya da deri altı",siklik:"6–8 saatte bir",sure:"3–5 gün",kisit:"Geviş getirenler",not:"Yararı genellikle 24 saat içinde görülür; düzelme olmasa da en az 3 gün sürdürülür.",h:{a:10,b:10,br:"mg"},url:"/nervous-system/polioencephalomalacia/polioencephalomalacia-in-ruminants"});
Z("tiamin_asidoz",{grup:"Vitamin",etken:"B1 vitamini (tiamin)",doz:"5–10 mg/kg",yol:"kas içi ya da yavaş damar içi",siklik:"3 saatte bir",sure:"en çok 5 doz",kisit:"Geviş getirenler",not:"Tahıl yüklenmesinde laktik asidin yıkımına yardım eder.",h:{a:5,b:10,br:"mg"},url:"/digestive-system/diseases-of-the-ruminant-forestomach/grain-overload-in-ruminants"});
Z("mgoh",{grup:"Asit giderici",etken:"Magnezyum hidroksit",doz:"450 kg canlı ağırlık için 500 g (ılık suya katılarak)",yol:"işkembeye (sondayla)",siklik:"bir kez",sure:"tek uygulama",kisit:"Daha hafif vakalar; damardan bikarbonat verilen hayvanda genellikle gerekmez",not:"Kaynağa göre tedavi sırasında ve son uygulamadan sonraki 12 saatte sağılan süt kullanılmaz.",kati:1,h:{a:500/450,b:500/450,br:"g"},url:"/digestive-system/diseases-of-the-ruminant-forestomach/grain-overload-in-ruminants"});
Z("bikarbonat_asidoz",{grup:"Sıvı tedavisi",etken:"Sodyum bikarbonat çözeltisi, %5",doz:"450 kg canlı ağırlık için 5 litre (yaklaşık 30 dakikada)",yol:"damar içi",siklik:"başlangıçta bir kez; ardından 6–12 saat içinde dengeli elektrolit çözeltisi",sure:"veteriner hekim belirler",kisit:"Ağır vakalar; yalnız veteriner hekim uygular",not:"",h:{a:5000/450,b:5000/450,br:"ml"},url:"/digestive-system/diseases-of-the-ruminant-forestomach/grain-overload-in-ruminants"});
Z("kolostrum",{grup:"Ağız sütü",etken:"Ağız sütü (kolostrum)",doz:"4 litre",yol:"biberonla; emmiyorsa yemek borusu sondasıyla",siklik:"bir kez",sure:"doğumdan sonraki ilk 2 saat içinde",kisit:"Yeni doğan buzağı",not:"Sondayla verme işini eğitimli kişi yapar.",url:"/digestive-system/intestinal-diseases-in-ruminants/diarrhea-in-neonatal-ruminants"});
Z("susuzluk",{grup:"Sıvı tedavisi",etken:"Sıvı açığı tahmini (susuzluk derecesi)",doz:"Canlı ağırlık (kg) × susuzluk yüzdesi = sıvı açığı (litre)",yol:"ayakta ve emen buzağıda ağızdan elektrolit; yatan, emmeyen ya da %8 ve üzeri susuz buzağıda damar içi",siklik:"açık kapanana dek",sure:"veteriner hekim yeniden değerlendirir",kisit:"Buzağı",not:"Kaynak susuzluğu vücut ağırlığının yüzdesi olarak verir (belirtiler çoğu zaman %6 kayıptan sonra başlar; ağır vakalar %10–15). Litre hesabı bu tanımdan türetilmiştir.",kgmax:150,kgkim:"buzağı",h:{pct:1,br:"L"},url:"/digestive-system/intestinal-diseases-in-ruminants/diarrhea-in-neonatal-ruminants"});
Z("bikarbonat_buzagi",{grup:"Sıvı tedavisi",etken:"Sodyum bikarbonat çözeltisi, %8,4 (ya da %4,2)",doz:"%8,4'lük çözeltiden 250 ml (ya da %4,2'likten 500 ml)",yol:"damar içi, hızlı",siklik:"başlangıçta bir kez",sure:"ardından dengeli elektrolit çözeltisi",kisit:"Yatan, ağır susuz buzağı; yalnız veteriner hekim uygular",not:"Kanın asitleşmesini düzeltir.",url:"/digestive-system/intestinal-diseases-in-ruminants/diarrhea-in-neonatal-ruminants"});
Z("elektrolit_iv",{grup:"Sıvı tedavisi",etken:"Dengeli elektrolit çözeltisi",doz:"Saatte yaklaşık 40 ml/kg",yol:"damar içi",siklik:"sürekli",sure:"sıvı açığı kapanana dek (ağır vakada bile 2–3 saatte tamamlanabilir)",kisit:"Buzağı; yalnız veteriner hekim uygular",not:"İlk 2–3 saatte verilecek sıvıya 25–50 g dekstroz eklenmesi yararlıdır.",kgmax:150,kgkim:"buzağı",h:{a:40,b:40,br:"ml",ek:"saatte"},url:"/digestive-system/intestinal-diseases-in-ruminants/diarrhea-in-neonatal-ruminants"});
Z("toltrazuril",{grup:"Koksidiyoza karşı ilaç",etken:"Toltrazuril",doz:"15 mg/kg",yol:"ağızdan",siklik:"bir kez",sure:"tek uygulama",kisit:"Buzağı; etkilenen ve aynı gruptaki hayvanlar birlikte",not:"Koruma amacıyla grup barınağına alındıktan 14 gün sonra da verilebilir.",kgmax:250,kgkim:"buzağı",h:{a:15,b:15,br:"mg"},url:"/digestive-system/coccidiosis/coccidiosis-of-cattle"});
Z("diklazuril",{grup:"Koksidiyoza karşı ilaç",etken:"Diklazuril",doz:"1 mg/kg",yol:"ağızdan",siklik:"bir kez",sure:"tek uygulama",kisit:"Buzağı; etkilenen ve aynı gruptaki hayvanlar birlikte",not:"",kgmax:250,kgkim:"buzağı",h:{a:1,b:1,br:"mg"},url:"/digestive-system/coccidiosis/coccidiosis-of-cattle"});
Z("yag",{grup:"Köpük kırıcı",etken:"Bitkisel yağ (mısır, soya, yer fıstığı) ya da madeni yağ (parafin)",doz:"250–500 ml",yol:"ağızdan (şuruplama ya da sondayla)",siklik:"gerektiğinde",sure:"tek uygulama",kisit:"Köpüklü şişme; yutabilen hayvan",not:"",url:"/digestive-system/diseases-of-the-ruminant-forestomach/bloat-in-ruminants"});
Z("poloksalen",{grup:"Köpük kırıcı",etken:"Poloksalen",doz:"25–50 g",yol:"ağızdan (şuruplama)",siklik:"gerektiğinde",sure:"acil tedavide tek uygulama",kisit:"Sığır; baklagil (mera) şişmesinde etkili, besi (tahıl) şişmesinde etkisiz",not:"",url:"/digestive-system/diseases-of-the-ruminant-forestomach/bloat-in-ruminants"});
Z("florfenikol",{grup:"Antibiyotik (fenikol grubu)",etken:"Florfenikol",doz:"20 mg/kg kas içi (boyundan), 48 saat sonra tekrar; ya da 40 mg/kg deri altı, bir kez",yol:"kas içi ya da deri altı (bir yere en çok 10 ml)",siklik:"kas içi: 48 saat arayla iki kez; deri altı: bir kez",sure:"yukarıdaki gibi",kisit:"Besi sığırı ve sağılmayan sığır; sağılan süt ineğinde kullanılmaz",not:"",yermax:10,h:[{a:20,b:20,br:"mg",ad:"kas içi, her uygulamada"},{a:40,b:40,br:"mg",ad:"deri altı, tek uygulama"}],url:"/respiratory-system/bovine-respiratory-disease-complex/bacterial-pneumonia-in-cattle-with-bovine-respiratory-disease-complex"});
Z("oksitet",{grup:"Antibiyotik (tetrasiklin grubu)",etken:"Oksitetrasiklin",doz:"6,6–11 mg/kg; uzun etkili ürünlerde 20 mg/kg",yol:"deri altı, kas içi ya da damar içi; uzun etkili: deri altı ya da kas içi",siklik:"24 saatte bir; uzun etkili: bir kez",sure:"en çok 4 gün; uzun etkili: tek uygulama",kisit:"Sığır (süt danası hariç)",not:"",h:[{a:6.6,b:11,br:"mg",ad:"günlük uygulama"},{a:20,b:20,br:"mg",ad:"uzun etkili ürün"}],url:"/multimedia/table/dosages-of-tetracyclines"});
Z("oksitet_la_ana",{grup:"Antibiyotik (tetrasiklin grubu)",etken:"Uzun etkili oksitetrasiklin",doz:"20 mg/kg",yol:"kas içi (tercihen boyun kasına)",siklik:"bir kez",sure:"tek uygulama (taşıyıcılığı gidermek için bir hafta arayla en az iki uygulama)",kisit:"Sığır; hastalığın erken döneminde",not:"",h:{a:20,b:20,br:"mg"},url:"/circulatory-system/blood-parasites/anaplasmosis-in-ruminants"});
Z("oksitet_lis",{grup:"Antibiyotik (tetrasiklin grubu)",etken:"Oksitetrasiklin",doz:"Başlangıçta 10 mg/kg; ardından 20 mg/kg",yol:"başlangıç: damar içi; devamı: deri altı",siklik:"başlangıç: 24 saatte bir; devamı: 48 saatte bir",sure:"veteriner hekim belirler (uzun süre gerekir)",kisit:"Geviş getirenler",not:"",h:[{a:10,b:10,br:"mg",ad:"başlangıç (damar içi)"},{a:20,b:20,br:"mg",ad:"devamı (deri altı)"}],url:"/infectious-diseases/listeriosis/listeriosis-in-animals"});
Z("oksitet_lar",{grup:"Antibiyotik (tetrasiklin grubu)",etken:"Oksitetrasiklin",doz:"11 mg/kg; uzun etkili üründe 20 mg/kg",yol:"damar içi ya da deri altı; uzun etkili: deri altı",siklik:"12 saatte bir; uzun etkili: 72 saatte bir",sure:"ağır vakada 2–3 haftaya kadar",kisit:"Sığır",not:"",h:[{a:11,b:11,br:"mg",ad:"12 saatte bir uygulama"},{a:20,b:20,br:"mg",ad:"uzun etkili ürün"}],url:"/respiratory-system/infectious-respiratory-system-diseases-in-cattle/necrotic-laryngitis-in-cattle"});
Z("oksitet_met",{grup:"Antibiyotik (tetrasiklin grubu)",etken:"Oksitetrasiklin",doz:"11 mg/kg",yol:"damar içi ya da deri altı",siklik:"teşhiste bir kez",sure:"tek uygulama",kisit:"İnek",not:"",kgmin:250,kgkim:"ergin inek",h:{a:11,b:11,br:"mg"},url:"/reproductive-system/uterine-diseases-in-production-animals/metritis-in-production-animals"});
Z("ampisilin",{grup:"Antibiyotik (penisilin grubu)",etken:"Ampisilin trihidrat",doz:"11 mg/kg",yol:"kas içi (damar içi verilmez)",siklik:"24 saatte bir",sure:"5 gün",kisit:"İnek",not:"",kgmin:250,kgkim:"ergin inek",h:{a:11,b:11,br:"mg"},url:"/reproductive-system/uterine-diseases-in-production-animals/metritis-in-production-animals"});
Z("sefapirin",{grup:"Rahim içi antibiyotik",etken:"Sefapirin benzatin",doz:"500 mg",yol:"rahim içi",siklik:"bir kez (belirtiler sürerse 7–14 gün sonra ikinci uygulama)",sure:"tek uygulama",kisit:"İnek; doğumdan sonra en erken üçüncü hafta (endometritis)",not:"",url:"/reproductive-system/uterine-diseases-in-production-animals/endometritis-in-production-animals"});
Z("fluniksin",{grup:"Ağrı kesici–yangı giderici",etken:"Fluniksin meglumin",doz:"1,1–2,2 mg/kg",yol:"damar içi (kaynağa göre kas içi verilmez)",siklik:"24 saatte bir",sure:"prospektüse göre (kaynakta rahim iltihabı için 3 gün)",kisit:"Sığır",not:"Doz ve sıklık MSD'nin listeriozis sayfasındandır (bağlantı o sayfaya gider); \"kas içi verilmez\" uyarısı mastitis, 3 günlük süre rahim iltihabı sayfasındandır.",h:{a:1.1,b:2.2,br:"mg"},url:"/infectious-diseases/listeriosis/listeriosis-in-animals"});
Z("ketoprofen",{grup:"Ağrı kesici–yangı giderici",etken:"Ketoprofen",doz:"3 mg/kg",yol:"kas içi ya da damar içi",siklik:"24 saatte bir",sure:"en çok 3 gün",kisit:"Sığır",not:"",h:{a:3,b:3,br:"mg"},url:"/reproductive-system/uterine-diseases-in-production-animals/metritis-in-production-animals"});
Z("tuzlu_hiper",{grup:"Sıvı tedavisi",etken:"Yoğun (hipertonik) tuzlu su, %7 sodyum klorür",doz:"2 litre",yol:"damar içi",siklik:"bir kez",sure:"tek uygulama",kisit:"Ağır (toksik) mastitisli ergin inek; yalnız veteriner hekim uygular",not:"Ardından inek serbest su içmelidir; 30–38 litre içmezse işkembeye 19–26 litre su verilir.",url:"/reproductive-system/mastitis-in-large-animals/mastitis-in-cattle"});
Z("gnrh",{grup:"Hormon",etken:"GnRH (gonadorelin)",doz:"100 mikrogram (inek başına)",yol:"prospektüse göre (kaynakta veriliş yolu belirtilmemiştir)",siklik:"bir kez",sure:"tek uygulama",kisit:"Yumurtalık kisti saptanmış inek; yalnız veteriner hekim uygular",not:"",url:"/reproductive-system/cystic-ovary-disease/follicular-cystic-ovary-disease-in-cows"});
Z("diminazen",{grup:"Kan paraziti ilacı",etken:"Diminazen",doz:"3,5 mg/kg",yol:"kas içi",siklik:"bir kez",sure:"tek uygulama",kisit:"Sığır",not:"Her ülkede bulunmayabilir ya da kullanımı kısıtlı olabilir; üretici önerisi esastır.",h:{a:3.5,b:3.5,br:"mg"},url:"/circulatory-system/blood-parasites/babesiosis-in-animals"});
Z("ivermektin",{grup:"Parazit ilacı (makrosiklik lakton)",etken:"İvermektin",doz:"0,2 mg/kg (ağızdan ya da deri altı); sırta dökme: 0,5 mg/kg",yol:"ağızdan, deri altı ya da sırta dökme",siklik:"bir kez",sure:"tek uygulama",kisit:"Sığır; akciğer kurdu tedavisi için verilen doz. Sütü insan tüketimine sunulan (sağılan) ineklerde çoğu ürün kullanılmaz — prospektüse bakın.",not:"Doz ürüne göre değişir; üretici önerisi ve arınma süresi esastır.",h:[{a:0.2,b:0.2,br:"mg",ad:"ağızdan ya da deri altı"},{a:0.5,b:0.5,br:"mg",ad:"sırta dökme"}],url:"/multimedia/table/anthelmintic-treatments-for-lungworms"});
Z("eprinomektin",{grup:"Parazit ilacı (makrosiklik lakton)",etken:"Eprinomektin",doz:"1 mg/kg deri altı; sırta dökme: 0,5 mg/kg",yol:"deri altı ya da sırta dökme",siklik:"bir kez",sure:"tek uygulama",kisit:"Sığır; akciğer kurdu tedavisi için verilen doz",not:"Doz ürüne göre değişir; üretici önerisi ve arınma süresi esastır.",h:[{a:1,b:1,br:"mg",ad:"deri altı"},{a:0.5,b:0.5,br:"mg",ad:"sırta dökme"}],url:"/multimedia/table/anthelmintic-treatments-for-lungworms"});
Z("fenbendazol",{grup:"Parazit ilacı (benzimidazol)",etken:"Fenbendazol",doz:"10 mg/kg",yol:"ağızdan",siklik:"bir kez",sure:"tek uygulama",kisit:"Sığır; akciğer kurdu tedavisi için verilen doz",not:"Doz ürüne göre değişir; üretici önerisi ve arınma süresi esastır.",h:{a:10,b:10,br:"mg"},url:"/multimedia/table/anthelmintic-treatments-for-lungworms"});
Z("albendazol",{grup:"Parazit ilacı (benzimidazol)",etken:"Albendazol",doz:"10 mg/kg",yol:"ağızdan",siklik:"bir kez",sure:"tek uygulama",kisit:"Sığır; akciğer kurdu ve karaciğer kelebeği için verilen doz",not:"Gebeliğin erken döneminde kullanımı için prospektüse ve veteriner hekime bakın; arınma süresi esastır.",h:{a:10,b:10,br:"mg"},url:"/digestive-system/fluke-infections-in-ruminants/fasciola-hepatica-in-ruminants"});
Z("flumetrin",{grup:"Dış parazit ilacı (piretroid)",etken:"Flumetrin (sırta dökme)",doz:"2 mg/kg",yol:"sırta dökme",siklik:"10 gün sonra tekrar",sure:"iki uygulama",kisit:"Sığır; uyuz",not:"",h:{a:2,b:2,br:"mg"},url:"/integumentary-system/mange/mange-in-cattle"});
Z("sirke",{grup:"Panzehir desteği",etken:"Sirke (%5 asetik asit)",doz:"Sığır başına 2–8 litre; birlikte ergin sığıra 40 litreye kadar buz gibi soğuk su",yol:"işkembeye (sondayla)",siklik:"bir kez; belirtiler yinelenirse veteriner hekim tekrarlayabilir",sure:"tek uygulama",kisit:"Sığır; yalnız veteriner hekim uygular",not:"İşkembe asitliğini artırıp amonyağın kana geçişini önler.",url:"/toxicology/nonprotein-nitrogen-toxicosis/nonprotein-nitrogen-toxicosis-in-animals"});
Z("amonyum",{grup:"İdrar asitleştirici",etken:"Amonyum klorür",doz:"200–350 mg/kg",yol:"ağızdan",siklik:"24 saatte bir",sure:"birkaç gün (rasyon düzeltmesiyle birlikte)",kisit:"Geviş getirenler; fosfatlı taşlar",not:"Kaynak bu dozu geviş getirenler için genel olarak verir (dayanağı küçükbaş çalışmalarıdır); sığırda miktarı veteriner hekim ve yem danışmanı belirler.",kati:1,h:{a:200,b:350,br:"mg"},url:"/urinary-system/noninfectious-diseases-of-the-urinary-system-in-large-animals/urolithiasis-in-ruminants"});

/* hangi kartta hangi doz kayıtları gösterilir */
var SG_DZ={kolostrum:["kolostrum"],ishal:["susuzluk","bikarbonat_buzagi","elektrolit_iv"],kripto:["susuzluk","elektrolit_iv"],koksi:["toltrazuril","diklazuril"],difteri:["oksitet_lar","fluniksin","ketoprofen"],bituyuz:["flumetrin"],
 icparazit:["ivermektin","eprinomektin","fenbendazol","albendazol"],asidoz:["tiamin_asidoz","mgoh","bikarbonat_asidoz"],sisme:["yag","poloksalen"],nakil:["florfenikol","oksitet"],zaturre:["florfenikol","oksitet"],
 idrartasi:["amonyum"],pem:["tiamin"],mastitis:["fluniksin","tuzlu_hiper"],suthummasi:["ca_iv","ca_sc","ca_po"],ketozis:["pg","dekstroz","b12"],metritis:["oksitet_met","ampisilin","fluniksin","ketoprofen","sefapirin"],
 tetani:["mg_iv","mg_sc","mgo"],kist:["gnrh"],babesia:["diminazen"],anaplazma:["oksitet_la_ana"],listeria:["oksitet_lis","fluniksin"],urezehir:["sirke"]};
/* Salya, yutamama ya da sinir belirtisi olan her kartta (kuduz kartı dışında) gösterilir. */
var SG_KUDUZ_UYARI="Salya, yutamama ya da sinir belirtisi gösteren hayvanda kuduz da akla gelmelidir: elinizi ağzına sokmayın, dilini çekmeyin; ağız ve dil muayenesini veteriner hekim yapar.";
var SG_DOZ_UYARI="Doz bilgi amaçlıdır. İlaçlar veteriner hekim reçetesiyle kullanılır; ürünün prospektüsü ve Türkiye'deki ruhsatlı kullanımı esastır. Süt ve et arınma süresi ürüne göre değişir — prospektüse bakın.";

/* ================= AŞI PROGRAMLARI =================
   tur: "resmi" (Bakanlık programı) | "istege" (işletme aşısı). sch: kişisel takvim için gün aralıkları —
   g: "dob" doğum tarihi | "calv" beklenen doğum | "entry" besiye giriş | "prev" bir önceki dozdan sonra | "camp" kampanya (tarih müdürlükten).
   Aşılarda doz yazılmaz (ürüne göre; prospektüs). Resmî aşı yaşları değişebilir: "il/ilçe tarım müdürlüğü programına göre". */
var MUD="İl/ilçe tarım müdürlüğü programına göre";
var A_SAP={k:"sap",ad:"Şap",tur:"resmi",zaman:MUD+" (genellikle ilkbahar ve sonbahar kampanyası)",tekrar:"Her kampanyada; buzağıda ilk aşı yaşı ve rapel müdürlükçe belirlenir",not:"Resmî ya da yetkili veteriner hekim uygular. Hayvan nakli için aşı kaydı gerekir.",neden:"Çok bulaşıcıdır; süt ve eti düşürür, genç buzağıyı öldürebilir, hayvan satışını durdurur.",sch:[{g:"camp",l:"Kampanya"}]};
var A_LSD={k:"lsd",ad:"LSD (sığırların nodüler ekzantemi)",tur:"resmi",zaman:MUD+" (genellikle yılda bir, sinek mevsiminden önce)",tekrar:"Yılda bir",not:"Bölgeye ve yıla göre değişir; müdürlükten teyit edin. Gebe hayvanda uygulama için veteriner hekime danışın.",neden:"Sineklerle yayılır; deride yumrular, ateş, süt kaybı ve yavru atma yapar.",sch:[{g:"camp",l:"Kampanya"}]};
var A_SARBON={k:"sarbon",ad:"Şarbon",tur:"resmi",zaman:"Şarbon görülen (riskli) bölgelerde; "+MUD.toLowerCase(),tekrar:"Yılda bir",not:"Bölgenizde uygulanıp uygulanmadığını müdürlüğe sorun. Gebe hayvanda uygulama için veteriner hekime danışın.",neden:"Hayvanı aniden öldürür, insana bulaşır; mikrop toprakta onlarca yıl yaşar.",sch:[{g:"camp",l:"Riskli bölgede kampanya"}]};
var A_MAVI={k:"mavidil",ad:"Mavi dil",tur:"resmi",zaman:"Bakanlığın bölgesel programına göre",tekrar:"Programa göre",not:"Her bölgede uygulanmaz; müdürlükten teyit edin. Gebe hayvanda uygulama için veteriner hekime danışın.",neden:"Tatarcıklarla yayılır; yavru atma ve verim kaybı yapar.",sch:[{g:"camp",l:"Bölgesel kampanya"}]};
var A_THEI={k:"theileria",ad:"Theileriosis (kene humması)",tur:"istege",zaman:"Hastalığın görüldüğü bölgelerde, kene mevsiminden önce",tekrar:"Prospektüse göre",not:"Kene mücadelesiyle birlikte. Gebe hayvanda uygulama için veteriner hekime danışın.",neden:"Kenelerle bulaşır; özellikle kültür ırkı hayvanlarda ölüm oranı yüksektir.",sch:[{g:"camp",l:"Kene mevsiminden önce"}]};
var A_MANTAR={k:"mantar",ad:"Mantar (trikofiti)",tur:"istege",zaman:"Sürüde sorun varsa; prospektüse göre genç yaşta",tekrar:"Prospektüse göre (çoğu üründe iki doz)",not:"Yalnız hastalığın sorun olduğu işletmelerde.",neden:"Bulaşıcı deri mantarını önler ve tedaviye yardım eder; insana da bulaşan bir hastalıktır.",sch:[{g:"camp",l:"Sürüde sorun varsa"}]};
var A_BOT={k:"botulismus",ad:"Botulismus",tur:"istege",zaman:"Riskli işletmelerde (kümes gübresi kullanılan çevre, silajda leş riski)",tekrar:"Prospektüse göre",not:"Bulunabilirliği için veteriner hekiminize danışın.",neden:"Bozuk ya da leş karışmış yemdeki zehre karşı korur.",sch:[{g:"camp",l:"Riskli işletmede"}]};
var SG_ASI={
 buzagi:{ad:"Buzağı",alt:"0–6 ay",tarih:["dob"],acik:"İlk aylarda buzağıyı asıl koruyan, annesinden aldığı ağız sütüdür. Aşılar bu koruma azalırken devreye girer. Resmî aşıların (şap, brusella, LSD) zamanını il/ilçe tarım müdürlüğü belirler; işletme aşılarını veteriner hekiminizle planlayın.",
  satir:[
   {k:"ishal_anne",ad:"Buzağı ishali (E. coli, rota, korona) — anneye yapılır",tur:"istege",zaman:"Buzağıya değil, gebe anaya doğumdan önce",tekrar:"—",not:"Buzağı ilk 2 saatte yeterli ağız sütü içerse korunur.",neden:"İlk haftalardaki ishallere karşı koruma ağız sütüyle geçer.",sch:[]},
   {k:"solunum",ad:"Solunum karması (IBR, BVD, PI3, BRSV)",tur:"istege",zaman:"2–4 aylıkken ilk doz",tekrar:"3–5 hafta sonra rapel; sonra yılda bir",not:"Bazı burun içi aşılar daha erken yaşta uygulanabilir; prospektüse göre.",neden:"Buzağı zatürresinin başlıca virüslerine karşı korur.",sch:[{g:"dob",a:60,b:120,l:"1. doz"},{g:"prev",a:21,b:35,l:"Rapel"}]},
   {k:"pasto",ad:"Pastörella / Mannheimia (zatürre)",tur:"istege",zaman:"2–4 aylıkken, solunum karmasıyla birlikte",tekrar:"3–4 hafta sonra rapel (ürüne göre)",not:"Sütten kesme ve gruplama stresinden önce tamamlanması en iyisidir.",neden:"Zatürreye yol açan başlıca bakterilere karşı korur.",sch:[{g:"dob",a:60,b:120,l:"1. doz"},{g:"prev",a:21,b:28,l:"Rapel"}]},
   {k:"clos",ad:"Klostridial karma (enterotoksemi, yanıkara)",tur:"istege",zaman:"2–3 aylıkken ilk doz",tekrar:"4–6 hafta sonra rapel; sonra yılda bir",not:"Ucuz ve etkilidir; ani ölümlerin başlıca önlemidir.",neden:"Ani ölüm yapan klostridyum hastalıklarına karşı korur.",sch:[{g:"dob",a:60,b:90,l:"1. doz"},{g:"prev",a:28,b:42,l:"Rapel"}]},
   {k:"bru",ad:"Brusella (S19, göze damlatma) — dişi buzağı",tur:"resmi",fem:1,zaman:"Genellikle 3–6 aylık dişi buzağılara; "+MUD.toLowerCase(),tekrar:"Bir kez",not:"Resmî ya da yetkili veteriner hekim uygular. İnsana bulaşan bir hastalıktır; aşı göze sıçramamalıdır.",neden:"Yavru atmaya yol açan ve insana bulaşan brusellaya karşı ömür boyu koruma sağlar.",sch:[{g:"dob",a:90,b:180,l:"Tek doz (dişi)"}]},
   A_SAP,A_LSD,A_SARBON,A_MANTAR]},
 duve:{ad:"Düve",alt:"6 ay – ilk doğum",tarih:["dob","calv"],acik:"Düve döneminin amacı, hayvanı ilk tohumlamaya ve ilk doğuma korunmuş olarak ulaştırmaktır. Üreme hastalıklarının aşıları tohumlamadan önce tamamlanır. Beklenen doğum tarihini girerseniz doğum öncesi aşılar da hesaplanır.",
  satir:[
   {k:"bru",ad:"Brusella (S19) — buzağıyken yapılmadıysa",tur:"resmi",fem:1,zaman:MUD+" (genç dişilerde; yaş sınırını müdürlüğe sorun)",tekrar:"Bir kez",not:"Buzağıyken aşılanmış düveye yeniden yapılmaz. Gebe ya da yaşı geçmiş düveye yalnız resmî veteriner hekim kararıyla yapılır; kendi başınıza yaptırmayın. Aşı kaydını küpe numarasıyla saklayın.",neden:"Yavru atmayı ve insana bulaşmayı önler.",sch:[{g:"camp",l:"Müdürlük kararıyla"}]},
   {k:"ureme",ad:"Üreme–solunum karması (IBR, BVD)",tur:"istege",zaman:"İlk tohumlamadan 4–6 hafta önce tamamlanır (yaklaşık 12–13 aylıkken)",tekrar:"Daha önce aşılanmadıysa iki doz; sonra yılda bir",not:"Bazı canlı aşılar gebe hayvanda kullanılmaz; bu yüzden tohumlamadan önce yapılır.",neden:"Döl tutmama, yavru atma ve kalıcı enfekte buzağı doğumunu önler.",sch:[{g:"dob",a:365,b:400,l:"Tohumlamadan önce"}]},
   {k:"lepto",ad:"Leptospira",tur:"istege",zaman:"Riskli sürülerde, ilk tohumlamadan önce",tekrar:"Çoğu üründe iki doz; sonra yılda bir",not:"Sürüde gerekli olup olmadığını veteriner hekiminiz belirler.",neden:"Yavru atma ve süt kaybına yol açar; insana bulaşır.",sch:[{g:"dob",a:365,b:400,l:"Tohumlamadan önce"}]},
   {k:"clos",ad:"Klostridial karma — yıllık rapel",tur:"istege",zaman:"Buzağıyken yapılan aşıdan bir yıl sonra (yaklaşık 14–15 aylıkken)",tekrar:"Yılda bir",not:"Hiç aşılanmadıysa iki dozla başlanır.",neden:"Yanıkara en çok 6 ay–2 yaş arası genç sığırlarda görülür.",sch:[{g:"dob",a:420,b:450,l:"Yıllık rapel"}]},
   {k:"ishal",ad:"Buzağı ishali (E. coli, rota, korona)",tur:"istege",zaman:"İlk doğumdan 3–12 hafta önce (ürüne göre)",tekrar:"İlk gebelikte çoğu üründe iki doz",not:"Doğacak buzağıyı ağız sütüyle korur.",neden:"Yeni doğan buzağı ishalini azaltır.",sch:[{g:"calv",a:-84,b:-21,l:"Doğumdan önce"}]},
   A_SAP,A_LSD,A_SARBON,A_MAVI,A_THEI,A_MANTAR]},
 besi:{ad:"Besi",alt:"Besiye alınan dana ve tosun",tarih:["entry"],acik:"Besiye alınan hayvan yol yorgunu ve streslidir; farklı çiftliklerden gelen hayvanlar birbirine hastalık taşır. Aşıların en iyisi nakilden önce, geldiği çiftlikte yapılanıdır. Yapılmadıysa hayvan dinlendikten sonra, ilk hafta içinde uygulanır.",
  alim:["Hayvanları yalnız küpeli, pasaportlu ve aşı kaydı (şap, LSD) olan kaynaktan alın; veteriner sağlık raporunu isteyin.","Yeni gelenleri en az iki–üç hafta ayrı bölmede tutun (karantina); eski hayvanlarla aynı suluk ve yemliği paylaşmasınlar.","İlk gün: temiz su, kaliteli kuru ot, dinlenme. Kesif yeme birkaç hafta içinde kademeli geçin.","Dinlendikten sonra, ilk hafta içinde: solunum ve klostridial aşılar; iç ve dış parazit ilaçlaması (ürün ve doz için veteriner hekim / prospektüs).","İlk üç hafta her gün iki kez gözleyin: yemliğe gelmeyen, öksüren, kulağı düşük hayvanın ateşini ölçün.","Hasta, ateşli ya da çok yorgun hayvana aşı yapılmaz; önce iyileşmesi beklenir."],
  satir:[
   {k:"solunum",ad:"Solunum karması (IBR, BVD, PI3, BRSV)",tur:"istege",zaman:"Girişten sonraki ilk hafta (hayvan dinlendikten sonra)",tekrar:"3–4 hafta sonra rapel",not:"Mümkünse nakilden 2–3 hafta önce, geldiği çiftlikte yapılması daha etkilidir.",neden:"Nakil humması besideki en büyük kayıp nedenidir.",sch:[{g:"entry",a:1,b:7,l:"Girişte 1. doz"},{g:"prev",a:21,b:28,l:"Rapel"}]},
   {k:"pasto",ad:"Pastörella / Mannheimia (zatürre)",tur:"istege",zaman:"Girişten sonraki ilk hafta",tekrar:"3–4 hafta sonra rapel (ürüne göre)",not:"Solunum karmasıyla aynı gün yapılabilir (prospektüse göre).",neden:"Nakil hummasının başlıca bakterilerine karşı korur.",sch:[{g:"entry",a:1,b:7,l:"Girişte"},{g:"prev",a:21,b:28,l:"Rapel"}]},
   {k:"clos",ad:"Klostridial karma (enterotoksemi, yanıkara)",tur:"istege",zaman:"Girişten sonraki ilk hafta",tekrar:"3–6 hafta sonra rapel",not:"Yüksek tahıllı rasyona geçmeden önce korumanın oluşması istenir.",neden:"Besideki ani ölümlerin başlıca önlemidir.",sch:[{g:"entry",a:1,b:7,l:"Girişte 1. doz"},{g:"prev",a:21,b:42,l:"Rapel"}]},
   A_SAP,A_LSD,A_SARBON,A_THEI,A_MANTAR]},
 sut:{ad:"Süt hayvanı",alt:"Sağmal ve kuru dönem (gebe)",tarih:["calv"],acik:"Süt ineğinde aşılar iki döneme toplanır: kuru dönem (doğumdan önce; buzağıyı ağız sütüyle korumak ve doğum çevresi hastalıklarını azaltmak için) ve doğumdan sonra tohumlama öncesi (üreme hastalıklarına karşı). Tarihler beklenen doğum tarihine göre hesaplanır.",
  satir:[
   {k:"ishal",ad:"Buzağı ishali (E. coli, rota, korona)",tur:"istege",zaman:"Doğumdan 3–12 hafta önce (ürüne göre)",tekrar:"İlk yıl çoğu üründe iki doz; sonraki gebeliklerde tek doz",not:"Buzağı ilk 2 saatte yeterli ağız sütü içmezse aşı işe yaramaz.",neden:"Buzağıyı ilk haftalardaki ishallere karşı ağız sütü yoluyla korur.",sch:[{g:"calv",a:-84,b:-21,l:"Doğumdan önce"}]},
   {k:"clos",ad:"Klostridial karma — yıllık rapel",tur:"istege",zaman:"Doğumdan 4–8 hafta önce",tekrar:"Yılda bir",not:"Buzağıya ağız sütüyle koruma geçer.",neden:"Ani ölümlere karşı korur; buzağıyı da ilk haftalarda korur.",sch:[{g:"calv",a:-60,b:-30,l:"Yıllık rapel"}]},
   {k:"mast",ad:"Mastitis aşısı",tur:"istege",zaman:"Kuruya ayırırken, doğumdan önce ve doğumdan sonra (prospektüse göre)",tekrar:"Her laktasyonda",not:"Mastitisi tümüyle önlemez; ağırlığını ve sıklığını azaltır. Sağım hijyeninin yerini tutmaz.",neden:"Koliform ve stafilokok mastitisinin şiddetini azaltır.",sch:[{g:"calv",a:-60,b:-45,l:"Kuruya ayırırken"},{g:"calv",a:-30,b:-14,l:"Doğumdan önce"},{g:"calv",a:0,b:14,l:"Doğumdan sonra"}]},
   {k:"ureme",ad:"Üreme–solunum karması (IBR, BVD)",tur:"istege",zaman:"Doğumdan sonra, tohumlamadan 4–6 hafta önce (doğumdan yaklaşık 3–6 hafta sonra)",tekrar:"Yılda bir",not:"Bazı canlı aşılar gebe hayvanda kullanılmaz; prospektüse bakın.",neden:"Yavru atma, döl tutmama ve süt kaybını azaltır.",sch:[{g:"calv",a:21,b:45,l:"Tohumlamadan önce"}]},
   {k:"lepto",ad:"Leptospira",tur:"istege",zaman:"Riskli sürülerde, tohumlamadan önce",tekrar:"Yılda bir",not:"Sürüde gerekli olup olmadığını veteriner hekiminiz belirler.",neden:"Yavru atma ve ani süt düşmesine karşı korur; insana bulaşan bir hastalıktır.",sch:[{g:"calv",a:21,b:45,l:"Tohumlamadan önce"}]},
   A_SAP,A_LSD,A_SARBON,A_MAVI,A_THEI,A_BOT]}
};
var SG_ASI_KURAL=["Soğuk zincir: aşı buzdolabında (genellikle 2–8 °C) saklanır, dondurulmaz; çiftliğe buz kutusunda taşınır, güneşte bırakılmaz.","Yalnız sağlıklı hayvana yapılır. Ateşli, hasta, çok zayıf ya da yoldan yeni gelmiş stresli hayvana aşı yapılmaz; önce düzelmesi beklenir.","Her hayvana temiz iğne kullanın; iğneyi en azından her birkaç hayvanda bir, kan bulaştığında ve eğildiğinde hemen değiştirin. Aynı iğne hastalık taşır.","Gebe hayvanda canlı aşı yavru attırabilir. Gebe hayvana yapılacak her aşı için prospektüse bakın ve veteriner hekime danışın.","Aşının dozu, veriliş yolu (deri altı, kas içi, burun içi, göze) ve rapel zamanı ürüne göre değişir: prospektüs esastır.","Sulandırılan aşılar bekletilmez; açılan şişe aynı gün kullanılır, artan atılır. Son kullanma tarihine bakın.","İlk kez aşılanan hayvanda çoğu aşı iki doz ister; rapel yapılmazsa koruma oluşmaz.","Aşıdan sonra hayvanı izleyin; şişme, soluk darlığı, yere yığılma görülürse hemen veteriner hekimi arayın.","Tarihi, aşının adını, seri numarasını ve küpe numaralarını yazın. Resmî aşıları resmî ya da yetkili veteriner hekim uygular.","Bu takvim genel bir çerçevedir; işletmenizin programını veteriner hekiminiz kurar."];

/* ================= ACİL DURUMLAR ================= */
var SG_ACIL=[
 {k:"yatan",ad:"Yere yatan, kalkamayan inek",kart:"suthummasi",ne:"Doğum çevresindeyse en sık neden süt hummasıdır (kalsiyum düşüklüğü). Saatler önemlidir.",yap:["Hemen veteriner hekimi arayın.","Yan yatıyorsa göğüs üstüne çevirip balyayla destekleyin.","Yumuşak, kaymayan zemine alın; birkaç saatte bir yan değiştirin.","Su ve yemi önüne koyun."],yapma:["Yatan ya da yutamayan hayvana ağızdan sıvı, jel, ilaç vermeyin (akciğere kaçar).","Zorla kaldırmaya, sürüklemeye çalışmayın."]},
 {k:"sisme",ad:"Şişme (karnın sol üstü davul gibi)",kart:"sisme",ne:"Gaz akciğeri sıkıştırır; soluk darlığı başladıysa dakikalar önemlidir.",yap:["Hemen veteriner hekimi arayın.","Hayvanı yemden ve meradan uzaklaştırın; ayakta tutun, ön tarafı yüksekte durdurun.","Veteriner hekimin telefonda önerdiği köpük kırıcıyı, hayvan yutabiliyorsa verin."],yapma:["Yatan ya da yutamayan hayvana ağızdan sıvı vermeyin.","Bilmeden karnı delmeyin; yanlış yer karın zarı iltihabı yapar."]},
 {k:"dogum",ad:"Güç doğum",kart:"gucdogum",ne:"Su kesesi geldikten sonra düvede yaklaşık bir saat, inekte yarım saat içinde ilerleme yoksa yardım gerekir.",yap:["Veteriner hekimi arayın.","Elinizi ve hayvanın arkasını yıkayın; bol kayganlaştırıcı kullanın.","Geliş düzgünse yalnız ana ıkınırken, en çok iki kişinin gücüyle çekin.","Doğan buzağının burnunu temizleyin, göğüs üstü oturtun, ağız sütünü geciktirmeyin."],yapma:["Yanlış gelişte (tek ayak, yalnız baş, kuyruk) çekmeyin.","Traktör, araç ya da aşırı güçle çekmeyin.","Sonu (eşi) elle çekip koparmayın."]},
 {k:"buzagi",ad:"Ağır ishalli, emmeyen buzağı",kart:"ishal",ne:"Buzağıyı öldüren susuz kalmadır. Emmeyen, ayakta duramayan ya da gözleri çökmüş buzağıya damardan sıvı gerekir.",yap:["Hemen veteriner hekimi arayın.","Buzağıyı sıcak, kuru bir yere alın; üstünü örtün.","Emebiliyorsa süt öğünleri arasında ağızdan elektrolit sıvısı verin."],yapma:["Sütü tümüyle kesmeyin.","Emmeyen, yatan buzağıya zorla sıvı içirmeyin (akciğere kaçar).","Kendi başınıza antibiyotik başlamayın."]},
 {k:"zehir",ad:"Zehirlenme şüphesi",kart:"urezehir",ne:"Yemden kısa süre sonra birkaç hayvanda titreme, salya, zor soluma, sendeleme ya da ölüm.",yap:["Hemen veteriner hekimi arayın.","Şüpheli yemi ve suyu bütün hayvanlardan uzaklaştırın.","Hayvanları sakin tutun, yürütüp yormayın.","Yemden, sudan ve varsa ambalajdan örnek saklayın."],yapma:["Yutamayan ya da kasılan hayvana ağızdan bir şey vermeyin.","Ölen hayvanın etini kullanmayın."]},
 {k:"sarbon",ad:"Ani ölüm — şarbon şüphesi",kart:"sarbon",ne:"Hayvan aniden ölmüş, ağız–burun–makattan koyu, pıhtılaşmayan kan geliyorsa şarbon olabilir. İnsana bulaşır.",yap:["İl/ilçe tarım müdürlüğüne ya da veteriner hekime hemen haber verin (ihbarı mecburidir).","Leşin üstünü örtün; hayvanları, köpekleri ve insanları uzak tutun.","Temas ettiyseniz sağlık kuruluşuna başvurun."],yapma:["KESMEYİN, AÇMAYIN, derisini yüzmeyin.","Etini yemeyin, kimseye vermeyin.","Leşi kendiniz taşımayın, dereye ya da araziye atmayın."]},
 {k:"kuduz",ad:"Kuduz şüphesi",kart:"kuduz",ne:"Yutamama, salya, boğuk böğürme, saldırganlık ya da felç; özellikle köpek ya da tilki ısırığı öyküsü varsa.",yap:["Hayvanı ayrı ve güvenli bir yere kapatın.","İl/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (ihbarı mecburidir).","Isırılan ya da salyayla temas eden kişi yarayı bol sabunlu suyla yıkayıp hemen sağlık kuruluşuna gitsin."],yapma:["Elinizi ağzına sokmayın (boğazına bir şey kaçtı sanmayın).","Hayvanı kesmeyin; etini ve sütünü tüketmeyin."]},
 {k:"sap",ad:"Salya, ağız yarası ve topallık — şap şüphesi",kart:"sap",ne:"Birkaç hayvanda birden salya, ağızda yara ve topallık başladıysa şap olabilir.",yap:["İl/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin (ihbarı mecburidir).","Çiftliğe hayvan, araç ve ziyaretçi giriş çıkışını durdurun.","Hasta hayvanları ayırın."],yapma:["Hayvan, süt ya da gübre çıkarmayın.","Başka çiftliğe aynı kıyafet ve çizmeyle gitmeyin."]}
];
var SG_ACIL_GENEL=["Ağzı açık, zor soluyan hayvan","Kasılma, nöbet, dönme, körlük gibi sinirsel belirtiler","İdrar yapamayan erkek hayvan","Kırmızı–kahverengi idrar ya da belirgin sarılık","Kanlı ishal ve hızlı düşkünlük","Mastitisle birlikte ateş, iştahsızlık ya da yatma","Doğum yapan hayvanda rahmin dışarı çıkması","Durdurulamayan kanama, kırık, derin yara","Karın ağrısı: karnına tekme atma, inleme, yatıp kalkma","Kısa sürede birden çok hayvanın hastalanması ya da ölmesi"];
/* Normal değerler: ergin sığır değerleri MSD Veterinary Manual tablolarından (2026-12-05 canlı okundu; nabız ve solunum tabloda "süt ineği" satırıdır); buzağı ve geviş satırları genel kabul. */
var SG_NORMAL={url:[MU+"/multimedia/table/normal-rectal-temperature-ranges",MU+"/multimedia/table/resting-heart-rates",MU+"/multimedia/table/resting-respiratory-rates"],
 satir:[["Vücut ısısı (makattan)","Süt ineği 38,0–39,3 °C; besi sığırı 36,7–39,1 °C","Erginden biraz yüksek olabilir; genellikle 39,5 °C üstü ateş sayılır"],["Nabız (dakikada)","Süt ineği: 48–84","Erginden belirgin yüksektir"],["Solunum (dakikada, dinlenirken)","Süt ineği: 26–50","Erginden yüksektir; sıcakta artar"],["Geviş ve işkembe","Günün büyük bölümünde geviş getirir; sol açlık çukurunda genellikle dakikada 1–2 işkembe hareketi hissedilir","Geviş, katı yem yemeye başladıkça gelişir"]],
 not:"Ölçümü hayvan sakinken, kovalamadan yapın. Sıcak hava, heyecan ve nakil değerleri yükseltir. Buzağı için kesin sınırları veteriner hekiminize sorun."};

window.SG_H=SG_H;window.SG_B=SG_B;window.SG_DOZ=SG_DOZ;window.SG_DZ=SG_DZ;window.SG_DOZ_UYARI=SG_DOZ_UYARI;window.SG_KUDUZ_UYARI=SG_KUDUZ_UYARI;window.SG_ASI=SG_ASI;window.SG_ASI_KURAL=SG_ASI_KURAL;window.SG_ACIL=SG_ACIL;window.SG_ACIL_GENEL=SG_ACIL_GENEL;window.SG_NORMAL=SG_NORMAL;
window.SG_GRUP={buzagi:"Buzağı",duve:"Düve",besi:"Besi",sut:"Süt hayvanı"};
})();
