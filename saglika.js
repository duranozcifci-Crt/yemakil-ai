/* YemAkıl Sağlık — Anatomi ve Sözlük içeriği (V241).
   Yalnız açıklama: burada ilaç ve doz yazılmaz. Çizimler özgün, şematiktir (ölçekli değildir).
   Sözlük satırı: [görünen ad, eşleşme kökleri ("|" ile; "=" ile başlayan büyük harfli kısaltma tam eşleşir), sade açıklama]. */
(function(){
"use strict";
var SG_SOZ=[
/* --- genel hastalık dili --- */
["Akut","akut","Birden başlayan ve hızlı ilerleyen hastalık. Saatler ya da birkaç gün içinde ağırlaşabilir."],
["Kronik","kronik","Yavaş ilerleyen, haftalar ya da aylarca süren hastalık."],
["Subakut","subakut","Akut kadar hızlı olmayan, kronik kadar da uzun sürmeyen, ikisinin arası seyir."],
["Klinik","klinik","Gözle görülen, belirti veren hastalık hâli. Örnek: klinik mastitiste süt pıhtılıdır, meme şiştir."],
["Subklinik (gizli)","subklinik","Dışarıdan belirti vermeyen ama verimi düşüren gizli hastalık. Ancak test ya da ölçümle anlaşılır."],
["Enfeksiyon","enfeksiyon|enfekte|enfeksiyöz","Mikrobun (bakteri, virüs, parazit, mantar) vücuda girip çoğalması ve hastalık yapması. Enfeksiyöz: bulaşıcı. Enfekte: mikrop almış."],
["Bakteri","bakteri","Tek hücreli mikrop. Bir kısmı hastalık yapar; antibiyotikler yalnız bakterilere etki eder."],
["Virüs","virüs|viral","Bakteriden çok daha küçük mikrop; canlı hücrenin içinde çoğalır. Antibiyotik virüse etki etmez; korunmanın yolu aşı ve hijyendir. Viral: virüsten kaynaklanan."],
["Parazit","parazit","Hayvanın içinde (kurtlar, tek hücreliler) ya da üstünde (kene, bit, uyuz) yaşayıp ondan beslenen canlı."],
["Toksin","toksin|toksik","Zehir. Bazı bakteriler ve küfler toksin üretir; hastalığı mikrobun kendisi değil bu zehir yapar. Toksik: zehirli."],
["Mikotoksin","mikotoksin|mikotoksikoz","Küfün yemde ürettiği zehir (örnek: aflatoksin). Gözle görülmez, pişirmekle ya da kurutmakla yok olmaz."],
["Septisemi (kan zehirlenmesi)","septisemi|septik","Mikrobun ya da zehrinin kana karışıp bütün vücuda yayılması. Ağır ve acil bir durumdur."],
["Apse","apse","İçinde irin toplanmış, etrafı çevrili şişlik."],
["Ödem","ödem","Dokuda sıvı toplanması; şişlik. Parmakla basınca çukur kalır."],
["Lezyon","lezyon","Dokudaki hastalıklı bölge: yara, kabuk, yumru, leke gibi."],
["Ülser","ülser","Deride ya da iç yüzeyde açık, derin yara."],
["Nekroz","nekroz|nekrotik","Dokunun ölmesi. Ölen kısım kararır, kötü kokar ve dökülür."],
["Mukoza","mukoza|mukozal","Ağız, burun, göz kapağı içi, bağırsak ve rahim gibi yerlerin içini kaplayan nemli, pembe zar."],
["Sarılık","sarılık","Göz akının ve ağız içinin sararması. Kan hücreleri parçalandığında ya da karaciğer hasta olduğunda görülür."],
["Şok","şok","Kan dolaşımının çökmesi: hayvan soğur, nabız zayıflar, hâlsizleşir. Acildir."],
["Sendrom","sendrom","Birlikte görülen belirtilerin toplu adı; tek bir nedeni olmayabilir."],
["Teşhis (tanı)","teşhis","Hastalığın ne olduğunun belirlenmesi. Muayene ve gerekirse laboratuvar testiyle veteriner hekim koyar."],
["Otopsi","otopsi","Ölen hayvanın ölüm nedenini bulmak için açılıp incelenmesi. Veteriner hekim yapar; şarbon şüphesinde hayvan açılmaz."],
/* --- bağışıklık ve aşı --- */
["Antikor","antikor","Vücudun mikroba karşı ürettiği koruyucu madde. Buzağı antikoru ilk olarak ağız sütünden alır; aşı da antikor ürettirir."],
["Kolostrum (ağız sütü)","kolostrum","Doğumdan sonraki ilk süt. Koyu, sarımsı ve antikor yüklüdür; buzağının ilk aşısı sayılır."],
["Rapel","rapel","Aşının hatırlatma (pekiştirme) dozu. İlk aşıdan birkaç hafta sonra yapılır; yapılmazsa koruma yarım kalır."],
["Antiserum","antiserum","Hazır antikor içeren serum. Aşının tersine, korumayı hemen ama kısa süreli sağlar."],
["Antitoksin","antitoksin","Belirli bir zehri (örneğin tetanoz zehrini) etkisiz kılan hazır antikor."],
["Taşıyıcı","taşıyıcı","Hasta görünmediği hâlde mikrobu taşıyan ve sürüye yayan hayvan."],
["Karantina","karantina","Yeni gelen ya da hasta hayvanın, hastalık bulaştırmaması için bir süre ayrı tutulması."],
["İhbarı mecburi hastalık","ihbar","Görüldüğünde il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verilmesi yasal zorunluluk olan hastalık (şap, şarbon, kuduz, brusella gibi)."],
["Prospektüs","prospektüs","İlaç ya da aşı kutusundan çıkan kullanma talimatı. Doz, uygulama yolu ve arınma süresi orada yazar."],
["Arınma süresi","arınma","İlaçtan sonra sütün ve etin satılamayacağı süre. İlacın kalıntısı bu sürede vücuttan atılır; prospektüste yazar."],
/* --- ilaç ve uygulama --- */
["Antibiyotik","antibiyotik","Bakterileri öldüren ya da çoğalmasını durduran ilaç. Virüse etki etmez. Veteriner hekim reçetesiyle, yazılan süre boyunca kullanılır."],
["Antiseptik","antiseptik","Deri ve yara üzerindeki mikropları azaltan madde (göbek, meme başı ve yara temizliğinde kullanılır)."],
["Dezenfektan","dezenf","Eşya, zemin ve aletlerdeki mikropları öldüren madde. Canlı dokuya değil, yüzeylere uygulanır."],
["Steril","steril","Üzerinde hiç canlı mikrop bulunmayan (iğne, eldiven, çözelti)."],
["Direnç","direnç","Mikrobun ya da parazitin ilaca alışıp artık etkilenmemesi. Yanlış doz ve yarım bırakılan tedavi direnci artırır."],
["Glukokortikoid (kortizon)","glukokortikoid|kortizon","İltihabı ve şişliği baskılayan hormon benzeri ilaç grubu. Gebe hayvanda yavru attırabilir; yalnız veteriner hekim kararıyla kullanılır."],
["Elektrolit","elektrolit","Vücut sıvısındaki tuzlar (sodyum, potasyum, klor). İshalde suyla birlikte kaybedilir; elektrolitli sıvı bu kaybı yerine koyar."],
["Bikarbonat","bikarbonat","Asidi dengeleyen tuz (karbonat). İşkembede ve kanda asitliği azaltır."],
["Dekstroz","dekstroz","Damardan verilen şeker (glukoz) çözeltisi; hızlı enerji sağlar."],
["Hipertonik","hipertonik","Kandan daha yoğun (tuzlu) çözelti. Az miktarı damara su çekerek dolaşımı hızla toparlar; arkasından hayvanın su içmesi gerekir."],
["Sonda","sonda","Ağızdan ya da burundan mideye indirilen hortum. Sıvı vermek ya da gazı boşaltmak için kullanılır."],
["Trokar","trokar","İşkembedeki gazı boşaltmak için sol açlık çukurundan batırılan boru biçimli alet. Son çaredir; veteriner hekim uygular."],
["Piretroid","piretroid","Kene, sinek ve bit gibi dış parazitlere karşı kullanılan ilaç grubu."],
/* --- sindirim ve beslenme --- */
["Rumen (işkembe)","rumen","Sığırın dört mide bölmesinin en büyüğü. Yem burada mikroplar tarafından mayalanır."],
["Abomazum (şirden)","abomazum|abomasum","Dördüncü mide bölmesi; insan midesine benzeyen, asit salgılayan asıl mide."],
["Deplasman (yer değiştirme)","deplasman","Organın yerinden kayması. Abomazum deplasmanında şirden gazla dolup sola ya da sağa kayar."],
["Asidoz","asidoz","İşkembenin (ve ağır durumda kanın) fazla asitlenmesi. Çok tahıl, az kaba yemle olur."],
["SARA (gizli asidoz)","=SARA","İşkembe asitliğinin gün içinde tekrar tekrar yükseldiği, belirtisi silik asidoz. Süt yağı düşer, dışkı yumuşar, topallık artar."],
["pH","=pH","Asitlik ölçüsü. 7 nötr; küçüldükçe asit, büyüdükçe baz. Sağlıklı işkembede genellikle 6 ile 7 arasındadır."],
["Timpani (şişme)","timpani","İşkembede gazın birikip dışarı atılamaması; sol böğür davul gibi gerilir."],
["Ketozis","ketozis","Doğumdan sonra enerji açığındaki ineğin vücut yağını eritmesi ve kanda keton birikmesi. İştah ve süt düşer."],
["Keton","keton","Vücut yağı hızla yakılırken ortaya çıkan madde. Kanda, sütte ve idrarda ölçülebilir."],
["BHB","=BHB","Kanda ölçülen başlıca keton (beta-hidroksibütirat). Ketozis taramasında kullanılır."],
["Hipokalsemi","hipokalsemi","Kanda kalsiyum düşüklüğü; süt hummasının nedeni."],
["Hipomagnezemi","hipomagnezemi","Kanda magnezyum düşüklüğü; ot tetanisinin nedeni."],
["DCAD","=DCAD","Rasyondaki tuzların asit–baz dengesi. Doğumdan önceki haftalarda düşük tutulması süt hummasını azaltır."],
["Enterotoksemi","enterotoksemi","Bağırsakta hızla çoğalan klostridyum bakterisinin zehriyle oluşan, çoğu kez ani ölümle giden hastalık."],
["Metabolik hastalık","metaboli","Mikroptan değil, beslenme ve vücut dengesinin bozulmasından kaynaklanan hastalık (süt humması, ketozis gibi)."],
["Kondisyon","kondisyon","Hayvanın yağlılık–zayıflık durumu. Kaburga, bel ve kuyruk sokumuna bakılarak puanlanır."],
/* --- üreme --- */
["Hormon","hormon","Vücudun ürettiği, kanla taşınan ve organlara ne yapacaklarını bildiren madde (kızgınlık, gebelik ve süt hormonlarla yönetilir)."],
["Progesteron","progesteron","Gebeliği sürdüren hormon. Yumurtalıktaki sarı cisim üretir."],
["Prostaglandin","prostaglandin","Sarı cismi eriterek hayvanı kızgınlığa getiren hormon. Gebe hayvanda yavru attırır; yalnız veteriner hekim uygular."],
["GnRH","=GnRH","Yumurtlamayı tetikleyen hormon. Kistik yumurtalıkta ve kızgınlık toplulaştırma programlarında kullanılır."],
["Senkronizasyon","senkronizasyon","Hormonlarla kızgınlığın planlı bir güne getirilmesi (kızgınlık toplulaştırma)."],
["Anöstrus","anöstrus","Kızgınlık göstermeme."],
["Embriyo","embriyo","Gebeliğin ilk haftalarındaki yavru taslağı."],
["Kist","kist","İçi sıvı dolu kesecik. Yumurtalık kisti, çatlaması gereken yumurta keseciğinin çatlamayıp büyümesidir."],
["Metritis","metritis","Doğumdan sonraki ilk haftalarda rahmin bütün katlarının iltihabı; kötü kokulu akıntı ve çoğu kez ateş vardır."],
["Endometritis","endometritis","Rahmin yalnız iç zarının iltihabı. Hayvan hasta görünmez ama gebe kalması zorlaşır."],
["Laktasyon","laktasyon","Sağım dönemi: doğumdan kuruya çıkarmaya kadar geçen süre."],
["Ultrason","ultrason","Ses dalgasıyla iç organları ekranda gösteren cihaz. Gebelik ve yumurtalık muayenesinde kullanılır."],
/* --- meme --- */
["Mastitis","mastitis","Meme iltihabı. Çoğunlukla meme başından giren bakteriler yapar."],
["Somatik hücre","somatik","Sütteki savunma hücreleri. Sayısının yükselmesi memede iltihap olduğunu gösterir."],
["CMT","=CMT","Çiftlikte yapılan hızlı mastitis testi. Süt, kaptaki sıvıyla karıştırılır; pelteleşme iltihabı gösterir."],
["Kültür","kültür","Süt ya da akıntı örneğindeki mikrobun laboratuvarda üretilip hangi mikrop olduğunun bulunması."],
/* --- ayak, deri, göz, sinir --- */
["Laminitis","laminitis","Tırnağın içindeki canlı dokunun iltihabı. Asidoz ve sert zemin başlıca nedenlerdir."],
["Dermatitis","dermatit","Deri iltihabı."],
["Dermatofitoz (mantar)","dermatofitoz|trikofiti","Deri ve kılda mantar hastalığı (kellik). İnsana bulaşır."],
["Keratokonjunktivit","keratokonjunktivit","Gözün saydam tabakası ile göz kapağı içinin birlikte iltihabı (pembe göz)."],
["Hipodermoz (nokra)","hipodermoz","Nokra sineği kurtlarının sırt derisinin altında yumrular yapması."],
["PEM","=PEM","Polioensefalomalasi: B1 vitamini (tiamin) yetersizliği ya da fazla kükürt nedeniyle beyin dokusunun yumuşaması. Körlük ve başı geriye atma görülür."],
["Refleks","refleks","Uyarıya istem dışı verilen tepki (göz kırpma, emme gibi). Kaybı sinir sistemi sorununu düşündürür."],
/* --- solunum ve bulaşıcı hastalık kısaltmaları --- */
["Pnömoni (zatürre)","pnömoni","Akciğer iltihabı."],
["BVD","=BVD","Sığırların viral ishali. İshal, yavru atma ve bağışıklık zayıflığı yapar; doğuştan taşıyıcı (PI) buzağılar sürüye sürekli virüs yayar."],
["PI (kalıcı taşıyıcı)","=PI","Ana karnında BVD virüsü almış ve ömür boyu virüs saçan hayvan. Sağlıklı görünebilir; testle bulunur."],
["IBR","=IBR","Sığırların bulaşıcı burun ve soluk borusu iltihabı. Bir herpes virüsü yapar; yavru atmaya da yol açar."],
["BRSV","=BRSV","Sığırların solunum sinsityal virüsü; özellikle buzağıda ağır zatürre yapar."],
["PI3","=PI3","Parainfluenza-3 virüsü. Tek başına hafif seyreder ama bakterilere yol açarak zatürreyi ağırlaştırır."],
["LSD","=LSD","Yumrulu deri hastalığı (nodüler ekzantem). Sinek ve sivrisinekle bulaşan, deride yumrular yapan virüs hastalığı."],
["BEF","=BEF","Üç gün hastalığı. Sineklerle bulaşan, yüksek ateş ve topallıkla seyreden, çoğu kez birkaç günde geçen virüs hastalığı."],
["RPT","=RPT","Yabancı cisim hastalığı: yemle yutulan tel ya da çivinin börkeneği delmesi."],
["S19","=S19","Dişi buzağılara uygulanan brusella aşısının suş adı."],
["K99","=K99","Yeni doğan buzağıda ishal yapan E. coli bakterisinin bağırsağa tutunmasını sağlayan yapı; aşılarda bu ad geçer."],
["PCR","=PCR","Örnekteki mikrobun genetik maddesini arayan, çok duyarlı laboratuvar testi."],
["Klostridyum","klostrid|clostridium","Toprakta ve bağırsakta bulunan, zehir üreten bakteri ailesi (yanıkara, enterotoksemi, tetanoz, botulismus)."],
["Pastörella / Mannheimia","pastörella|mannheimia","Zatürre yapan başlıca bakteriler. Nakil ve stres sonrası çoğalırlar."],
["Mikoplazma","mikoplazma","Hücre duvarı olmayan küçük bakteri. Zatürre, eklem iltihabı ve mastitis yapabilir; bazı antibiyotikler etki etmez."],
["Antraks (şarbon)","antraks","Şarbon hastalığının diğer adı."],
["Pastörize","pastörize","Mikropları öldürmek için sütün belirli bir sıcaklıkta belirli süre ısıtılması."],
["Brix","brix","Ağız sütünün kalitesini ölçen el aletinin (refraktometre) gösterdiği değer."]
];

/* ---------- Anatomi çizimi: sığırın sol yandan görünüşü (şematik) ---------- */
var IN='<svg viewBox="22 38 336 202" class="ansv" role="group" aria-label="Sığırın yandan görünüşü ve iç organları. Bir bölüme dokunun.">'
+'<g class="an-arka"><path d="M150 168L148 204 146 232h15l3-28 4-34zM318 170l8 32-4 30h15l5-32-6-36z"/></g>'
+'<path class="an-govde" d="M97 60C82 62 58 82 42 99c-6 6-8 12-3 17 6 6 16 7 24 3 12-4 24-4 32 0 4 20 14 36 28 43l-1 40-3 30h16l4-30 5-32c36 9 84 9 118 0-1 16 14 26 32 21 8-3 12-10 11-20l-1 31-5 30h16l7-32-4-38c8-30 6-66-6-84C282 68 198 70 152 63c-14-4-36-5-55-3z"/>'
+'<path class="an-govde" d="M97 60l-4-13c8 0 14 4 16 12M92 62c-8-6-17-6-22-2 5 6 13 8 22 6"/>'
+'<path class="an-cizgi" d="M317 80c16 22 22 60 20 96M337 176c-3 8-3 16 1 22 5-6 5-14-1-22"/>'
+'<path class="an-cizgi" d="M274 193v9M283 195v9M292 194v8"/>'
+'<path class="an-cizgi" d="M44 104l5 2M52 118c6 0 10-2 13-5"/><circle class="an-goz" cx="74" cy="84" r="3"/>'
+'<path class="an-cizgi an-boru" d="M62 104C90 96 120 92 146 96M60 110C96 110 140 118 184 140"/>'
+'<g class="an-org">'
+'<path data-an="beyin" d="M82 62c8-4 18-2 20 5 0 7-8 11-16 9-7-2-9-10-4-14z"/>'
+'<path data-an="solunum" d="M142 92c14-10 36-10 48 2 8 10 4 26-10 32-16 6-36 0-42-12-4-8-2-16 4-22z"/>'
+'<path data-an="kalp" d="M140 128c6-6 16-4 20 2 3 8-2 18-10 22-8-4-14-14-10-24z"/>'
+'<path data-an="karaciger" d="M194 96c10-4 20 0 22 8 2 10-6 20-16 20-8-2-12-18-6-28z"/>'
+'<path data-an="iskembe" d="M216 84c22-12 54-10 68 6 10 14 8 40-6 54-16 14-46 14-62 0-16-14-16-46 0-60z"/>'
+'<path data-an="borkenek" d="M180 136c8-6 20-4 24 4 2 10-6 18-16 18-10-2-14-14-8-22z"/>'
+'<path data-an="kirkbayir" d="M206 140c8-4 18 0 20 8 0 10-10 16-18 12-8-4-8-14-2-20z"/>'
+'<path data-an="sirden" d="M196 164c14-6 44-8 62-2 6 4 2 12-8 12-18 2-42 2-54-2-4-2-4-6 0-8z"/>'
+'<path data-an="bagirsak" d="M292 112c12-4 22 4 24 16 2 14-8 24-20 24-10 0-16-10-14-22 0-8 4-16 10-18z"/>'
+'<path data-an="bobrek" d="M272 76c8-4 20-2 22 6 0 8-10 12-18 10-8-2-10-12-4-16z"/>'
+'<path data-an="ureme" d="M306 86c8-5 17-1 19 6 1 8-4 14-12 14-9 0-13-13-7-20z"/>'
+'<path data-an="meme" d="M266 172c-1 14 12 24 30 20 9-3 13-10 12-20-12 4-28 4-42 0z"/>'
+'</g>'
+'<g class="an-ic"><path d="M226 104c14-8 40-8 52 4M224 122c16 8 42 8 56-2M296 122c7-2 12 3 10 9-3 5-10 4-10-2M290 136c7 2 14 0 18-5"/></g>'
+'<g class="an-no">__NO__</g></svg>';
/* numara balonlarının yeri: [anahtar, x, y] */
var NO=[["beyin",92,69],["goz",74,84],["agiz",50,111],["solunum",166,107],["kalp",150,139],["karaciger",205,109],["iskembe",250,112],["borkenek",191,147],["kirkbayir",216,150],["sirden",230,167],["bagirsak",303,131],["bobrek",283,84],["ureme",316,96],["meme",287,183],["ayak",131,224],["eklem",322,203],["deri",238,67],["gobek",170,171]];

/* dört mide bölmesi: yemin yolu */
var MIDE='<svg viewBox="0 0 340 170" class="ansv" role="img" aria-label="Dört mide bölmesi ve yemin izlediği yol">'
+'<g class="an-org sab"><path d="M150 22c40-16 110-12 140 14 24 22 20 66-8 86-34 22-100 22-134 0-28-22-30-76 2-100z"/><path d="M84 78c12-12 36-10 46 4 8 14-2 34-20 36-20 0-36-22-26-40z"/><path d="M72 124c12-6 28 0 30 12 0 14-16 22-28 16-12-6-12-22-2-28z"/><path d="M110 146c26-8 96-10 138-2 10 4 6 16-10 16-40 4-100 4-126-2-8-2-8-8-2-12z"/></g>'
+'<path class="an-cizgi" d="M6 40c30 4 60 20 84 40"/><path class="an-cizgi" d="M250 156c30 2 56 0 84-6"/>'
+'<path class="an-ok" d="M130 86c20-18 44-22 66-16M108 118c-8 4-14 8-18 12M96 150c6 2 12 2 20 0"/>'
+'<g class="an-yz"><text x="218" y="74">1 İşkembe</text><text x="218" y="90" class="k">mayalanma</text><text x="86" y="72">2 Börkenek</text><text x="2" y="146">3 Kırkbayır</text><text x="150" y="155">4 Şirden (asıl mide)</text><text x="4" y="30" class="k">yemek borusu</text><text x="270" y="140" class="k">bağırsağa</text></g></svg>';
/* ---------- bölümler: A'dan Z'ye ---------- */
var SG_AN=[
{k:"agiz",ad:"Ağız, diş ve dil",nd:"Yemin vücuda girdiği kapı. Sığırın üst çenesinde ön diş yoktur; onun yerinde sert bir diş yastığı bulunur. Otu dili ve alt ön dişleriyle kavrayıp koparır, arka azı dişleriyle öğütür.",
 is:["Yemi koparmak, çiğnemek ve salyayla ıslatmak.","Geviş getirmek: işkembeden geri gelen lokma yeniden çiğnenir.","Salya üretmek: ergin bir inek günde 100 litreyi aşan salya üretir. Salya, işkembe asidini dengeleyen doğal bir karbonat kaynağıdır; hayvan ne kadar geviş getirirse işkembesi o kadar korunur."],
 sg:["Ağız içi nemli ve pembedir; ağız kokusu ekşi ya da çürük değildir.","Hayvan yemi düşürmeden çiğner; dinlenirken geviş getirir."],
 uy:["Salya akması, köpük","Ağızda, dilde, diş etinde kabarcık ya da yara","Yemi ağzında tutma, düşürme, çiğneyememe","Dilin sarkması, yutamama"],
 not:"Salyası akan ya da yutamayan hayvanın ağzına elinizi sokmayın: kuduz olabilir. Ağız ve dil muayenesini veteriner hekim yapar.",h:["sap","difteri","bvd","mavidil","kuduz","botulismus"]},
{k:"ayak",ad:"Ayak ve tırnak",nd:"Sığır çift tırnaklıdır: her ayakta iki tırnak ve arkada iki küçük mahmuz tırnağı vardır. Tırnağın dışı boynuzsu ve cansızdır (insan tırnağı gibi); içinde ise kan damarı ve sinir dolu canlı doku ile tırnak kemiği bulunur.",
 is:["Bütün vücut ağırlığını taşır. Arka ayaklarda yük en çok dış tırnağa, ön ayaklarda iç tırnağa biner; sorunlar da çoğunlukla buralarda başlar.","Tırnak sürekli uzar; yumuşak zeminde yeterince aşınmaz, sert ve ıslak zeminde fazla aşınır."],
 sg:["Hayvan sırtı düz, dört ayağına eşit basarak ve adımlarını uzun atarak yürür.","Tırnak arası kuru ve temizdir; taç bölgesi (tırnağın deriyle birleştiği yer) şiş ve sıcak değildir."],
 uy:["Topallama, ayağı yere basmama","Yürürken sırtı kamburlaştırma","Tırnak arasında kötü kokulu yara, ökçede çilek gibi kırmızı yara","Tırnağın üstünde şişlik ve sıcaklık"],
 not:"Tırnak bakımı (kesimi) düzenli yaptırılırsa topallığın büyük bölümü önlenir. Topallayan inek az yer, az süt verir ve geç gebe kalır.",h:["laminitis","mortellaro","ayakcurugu","sap"]},
{k:"bagirsak",ad:"Bağırsaklar",nd:"Şirdenden çıkan yem önce onlarca metre uzunluğundaki ince bağırsağa, sonra kalın bağırsağa geçer. Bağırsakların büyük bölümü karnın sağ tarafındadır.",
 is:["İnce bağırsak: besinlerin (protein, yağ, şeker, mineral, vitamin) kana emildiği yerdir.","Kalın bağırsak: suyu geri emer ve dışkıyı oluşturur.","Yeni doğan buzağıda ağız sütündeki koruyucu maddeler yalnız ilk saatlerde bağırsaktan kana geçebilir."],
 sg:["Dışkı ergin sığırda koyu kıvamlı, lapa gibidir; yere düşünce yayvan bir öbek yapar.","Süt içen buzağıda sarımsı ve macun kıvamındadır."],
 uy:["Sulu dışkı (ishal), dışkıda kan ya da sümük","Dışkı yapamama, karın ağrısı (karna tekme atma, yatıp kalkma)","Çok sert ve kuru dışkı","Gözlerin çökmesi, derinin geç düzelmesi (su kaybı)"],
 not:"İshalde hayvanı öldüren çoğu kez mikrop değil, su ve tuz kaybıdır.",h:["ishal","kripto","koksi","salmon","bvd","paratb","icparazit","entero"]},
{k:"beyin",ad:"Beyin ve sinirler",nd:"Beyin kafatasının içinde, omurilik omurganın içinde korunur. Sinirler buradan bütün vücuda dağılır.",
 is:["Görme, işitme, denge, hareket ve davranışı yönetir.","Yutma, geviş, soluma ve kalp atışı gibi kendiliğinden işleyen işleri düzenler.","Sinirlerin ve kasların düzgün çalışması için kanda yeterli kalsiyum ve magnezyum bulunması gerekir."],
 sg:["Hayvan çevresine ilgilidir, kulakları hareketlidir, başını dik taşır.","Yürüyüşü dengelidir; göz önüne el yaklaşınca gözünü kırpar."],
 uy:["Körlük, duvara ya da yemliğe toslama","Tek yöne dönme, başı yana eğme, kulak ya da dudakta sarkma","Titreme, kasılma, nöbet, sendeleme","Saldırganlık ya da aşırı durgunluk, böğürme","Başı geriye atıp yıldızlara bakar gibi durma"],
 not:"Sinir belirtisi gösteren her hayvanda kuduz da akla gelmelidir; salyasıyla temas etmeyin ve hemen veteriner hekimi arayın.",h:["pem","listeria","kuduz","tetani","tetanoz","botulismus","suthummasi","urezehir"]},
{k:"borkenek",ad:"Börkenek (2. mide bölmesi)",nd:"İşkembenin ön ucunda, kalbin hemen arkasında duran, içi petek görünümlü küçük bölme. İşkembeyle birlikte çalışır.",
 is:["Yemi inceliğine göre ayırır: iri parçaları geviş için ağza geri gönderir, incelenleri kırkbayıra geçirir.","Ağır cisimler dibine çöker. Yemle yutulan tel, çivi gibi yabancı cisimler burada kalır."],
 sg:["Hayvan rahat geviş getirir, yokuş aşağı inerken ya da yatıp kalkarken inlemez."],
 uy:["Birden iştah ve süt düşmesi","Sırtı kambur durma, yürümek istememe, inleme","Dirsekleri dışa açık durma"],
 not:"Börkenek kalbe çok yakındır; batan tel kalp zarına kadar ilerleyebilir. Yem karma makinesine mıknatıs takılması ve hayvana mıknatıs yutturulması koruyucudur (veteriner hekiminize sorun).",ciz:MIDE,cizAd:"Dört mide bölmesi ve yemin yolu",h:["rpt"]},
{k:"bobrek",ad:"Böbrekler ve idrar yolu",nd:"İki böbrek belin altında, omurgaya yakın durur; işkembe sol böbreği orta hattın sağına doğru iter. Sığır böbreği üzüm salkımı gibi loplu bir yapıdadır. İdrar, böbrekten idrar kesesine, oradan idrar kanalıyla dışarı atılır.",
 is:["Kanı süzer; fazla suyu, tuzu ve artık maddeleri idrarla atar.","Vücudun su, tuz ve asit–baz dengesini korur.","Erkek hayvanda idrar kanalı uzun, dar ve S biçiminde kıvrımlıdır; taş en çok bu kıvrımda takılır."],
 sg:["İdrar açık sarı ve berraktır; hayvan zorlanmadan, bol idrar yapar."],
 uy:["İdrar yapamama, damla damla yapma, ıkınma, kuyruk sallama","Kırmızı ya da kahverengi idrar","Sünnet derisi kıllarında kum gibi kristaller","Karın altında ya da karında şişlik (erkek besi hayvanında)"],
 not:"İdrar yapamayan erkek hayvan acildir: idrar kesesi ya da kanalı yırtılabilir.",h:["idrartasi","babesia","lepto"]},
{k:"deri",ad:"Deri ve kıllar",nd:"Vücudun en büyük organıdır. Mikroba, güneşe, soğuğa ve su kaybına karşı ilk engeldir.",
 is:["Vücut ısısını ayarlar. Sığır az terler; sıcağı en çok soluyarak atar, bu yüzden sıcak ve nemli havadan çabuk etkilenir.","Dokunma, ağrı ve sıcaklık duyusunu taşır.","Kılların parlaklığı beslenme ve sağlık durumunu yansıtır."],
 sg:["Kıllar parlak ve yatıktır; deri esnektir, çekip bırakınca hemen düzelir.","Kaşınma, kabuk, yumru ve tüysüz alan yoktur."],
 uy:["Yuvarlak, gri-beyaz kabuklu tüysüz alanlar","Deride yumrular, şişlikler","Kaşınma, sürtünme, kıl dökülmesi","Mat, karışık, dökülmeyen kış tüyü","Çekilen derinin geç düzelmesi (su kaybı)"],
 h:["mantar","bituyuz","lsd","kenesinek","sicak","kuyruk"]},
{k:"eklem",ad:"Eklem, kas ve kemikler",nd:"Kemikler iskeleti oluşturur; eklemler kemiklerin birleştiği, kaygan sıvıyla dolu hareketli yerlerdir; kaslar ise kemikleri çekerek hareketi sağlar.",
 is:["İskelet vücudu taşır, organları korur ve kalsiyum–fosfor deposudur. Süt veren inek, ihtiyaç duyduğunda kalsiyumu kemiğinden çeker.","Kasların düzgün çalışması için selenyum ve E vitamini gerekir."],
 sg:["Eklemler şiş ve sıcak değildir; hayvan rahat yatar ve tek hamlede kalkar.","Kaslar dolgun ve simetriktir."],
 uy:["Eklemde şişlik, sıcaklık, ağrı (özellikle buzağıda diz ve arka bilek)","Kalkmakta zorlanma, titreyerek ayakta durma","Kas üzerinde elle bastırınca çıtırdayan şişlik","Uzun süre yatan hayvanda bacakta güçsüzlük"],
 not:"Buzağıda eklem iltihabının kaynağı çoğu kez göbektir: mikrop göbekten girip kanla ekleme yerleşir.",h:["gobek","beyazkas","yanikara","yataninek","suthummasi","bef"]},
{k:"gobek",ad:"Göbek (yeni doğan buzağı)",nd:"Ana karnında buzağıyı anaya bağlayan kordonun doğumdan sonra kalan kısmı. İçinden karaciğere ve idrar kesesine uzanan damar ve kanallar geçer.",
 is:["Doğuma kadar buzağıya besin ve oksijen taşır.","Doğumdan sonra kuruyup düşer. Kuruyana kadar mikrop için açık bir kapıdır; içindeki damarlar mikrobu doğrudan karaciğere ve kana taşıyabilir."],
 sg:["İlk günlerde hızla kurur, incelir; yaklaşık bir hafta içinde kuru ve ağrısızdır.","Islak, şiş ve sıcak değildir; akıntı ve koku yoktur."],
 uy:["Göbekte şişlik, sıcaklık, ağrı, irin ya da ıslaklık","Göbekten idrar damlaması","Ateş, emmeme, durgunluk","Eklemlerde şişlik ve topallık"],
 not:"Koruma: temiz ve kuru doğum yeri, doğumdan hemen sonra göbeğin veteriner hekimin önerdiği antiseptikle temizlenmesi ve ilk saatlerde yeterli ağız sütü.",h:["gobek","kolostrum","zayifdogan"]},
{k:"goz",ad:"Göz",nd:"Sığırın gözleri başın yanlarındadır; çok geniş bir alanı görür ama tam arkasını göremez. Göz kapağının iç yüzü ve göz akı, hayvanın kan durumunu gösteren bir penceredir.",
 is:["Görme.","Gözyaşı gözü yıkar ve toz ile mikroptan korur.","Göz kapağı içinin rengi: normalde pembedir. Soluksa kansızlık, sarıysa sarılık, koyu kırmızıysa ateş ya da zehirlenme düşünülür."],
 sg:["Gözler parlak, açık ve kurudur; akıntı yoktur.","Göz kapağının içi pembedir."],
 uy:["Sulanma, irinli akıntı, gözü kısma, ışıktan kaçma","Gözün ortasında beyaz-mavi bulanıklık ya da yara","Gözlerin çukura kaçması (su kaybı)","Görmeme, engellere çarpma"],
 h:["pembegoz","ibr","pem","theileria","anaplazma","babesia"]},
{k:"iskembe",ad:"İşkembe (rumen, 1. mide bölmesi)",nd:"Dört mide bölmesinin en büyüğü; karnın sol yarısını neredeyse tümüyle doldurur. Ergin bir inekte yüz litrenin çok üstünde hacmi vardır. İçi milyarlarca yararlı mikropla dolu, dev bir mayalanma kazanıdır.",
 is:["Yem burada mikroplar tarafından mayalanır. Sığır aslında işkembesindeki mikropları besler; kendisi de onların ürettikleriyle beslenir.","Mikroplar otun selülozunu parçalayıp uçucu yağ asitlerine çevirir; bunlar ineğin başlıca enerji kaynağıdır ve işkembe duvarından emilir.","Mikropların kendisi daha sonra sindirilir ve ineğin en değerli protein kaynağı olur.","Mayalanma sürekli gaz üretir; hayvan bu gazı geğirerek atar."],
 sg:["Sol açlık çukuruna yumruk dayandığında genellikle dakikada 1–2 kez işkembe hareketi hissedilir.","Hayvan günün büyük bölümünde geviş getirir.","Sol böğür ne çökük ne de davul gibi gergindir."],
 uy:["Sol böğürde hızla büyüyen gergin şişlik","Gevişin durması, iştahsızlık","Sulu, gri, ekşi kokulu, köpüklü dışkı","Süt yağının düşmesi"],
 not:"İşkembe mikropları ani yem değişikliğini sevmez: yeni yeme en az 2–3 haftada, azar azar geçilir. Yeni doğan buzağıda işkembe küçüktür ve çalışmaz; katı yem ve su aldıkça gelişir.",ciz:MIDE,cizAd:"Dört mide bölmesi ve yemin yolu",h:["asidoz","sara","sisme","urezehir","nitrat","kesme"]},
{k:"kalp",ad:"Kalp, kan ve lenf",nd:"Kalp, göğsün alt ön kısmında, iki akciğerin arasında ve dirseğin hizasında durur. Kanı bütün vücuda pompalar. Lenf düğümleri ise vücudun çeşitli yerlerinde bulunan, mikrobu süzen savunma karakollarıdır.",
 is:["Kan; oksijeni, besini, hormonları ve savunma hücrelerini taşır.","Alyuvarlar oksijen taşır; bunları parçalayan kan parazitleri kansızlık ve sarılık yapar.","Lenf düğümleri enfeksiyonda şişer; kürek kemiğinin önündeki ve arka bacağın ön üst kısmındaki düğümler elle hissedilebilir."],
 sg:["Nabız sakin hayvanda düzenlidir (normal değerler Acil bölümündeki tablodadır).","Göz kapağı içi ve ağız içi pembedir."],
 uy:["Göz kapağı içinin soluk ya da sarı olması","Boyun damarının dolgun durması, çene ve göğüs altında yumuşak şişlik","Çabuk yorulma, sık soluma","Kürek önü lenf düğümünün belirgin şişmesi, yüksek ateş","Kırmızı–kahverengi idrar"],
 h:["theileria","babesia","anaplazma","rpt","sarbon","icparazit"]},
{k:"karaciger",ad:"Karaciğer",nd:"Vücudun kimya fabrikası. Karnın sağ ön tarafında, kaburgaların altında durur (çizimde yeri göstermek için işaretlenmiştir).",
 is:["İşkembeden emilen maddeleri kan şekerine çevirir; süt şekerinin ham maddesi buradan gelir.","Vücut yağını işler. Doğumdan sonra çok hızlı yağ eriten inekte karaciğer yağlanır ve işini yapamaz.","Zehirleri (amonyak, küf zehirleri, ilaç kalıntıları) zararsız hâle getirir.","Safra üretir; vitamin ve mineral depolar."],
 sg:["Karaciğer dışarıdan görülmez; sağlığını iştah, süt verimi ve doğum sonrası toparlanma hızı gösterir."],
 uy:["Doğumdan sonra iştahsızlık, hızlı zayıflama","Sarılık","Kesimde karaciğerde apse ya da kelebek bulunması","Besi hayvanında beklenenden düşük gelişme"],
 not:"Tahılca zengin rasyonla asitlenen işkembenin duvarı zedelenir; oradan kana geçen bakteriler karaciğerde apse yapar.",h:["ketozis","kcapse","icparazit","mikotoksin"]},
{k:"kirkbayir",ad:"Kırkbayır (3. mide bölmesi)",nd:"İçi kitap yaprakları gibi kat kat olan, top biçimli bölme. Karnın sağ tarafında, börkenek ile şirden arasında durur.",
 is:["Yaprakları arasında yemi sıkıp suyunu ve içindeki tuzları emer.","İyice incelmemiş parçaların şirdene geçmesini engelleyen bir süzgeç gibi çalışır."],
 sg:["Dışarıdan görülmez ve hissedilmez; sorunları seyrektir."],
 uy:["İştahsızlık, gevişin azalması","Az ve kuru dışkı"],
 ciz:MIDE,cizAd:"Dört mide bölmesi ve yemin yolu",h:[]},
{k:"meme",ad:"Meme",nd:"İnek memesi birbirinden bağımsız dört lobdan oluşur; her lobun kendi süt bezi ve kendi meme başı vardır. Bir lobdaki süt ya da iltihap diğerine geçmez.",
 is:["Süt, memenin içindeki üzüm salkımı gibi küçük keseciklerde, kandan gelen besinlerden yapılır. Bir litre süt için memeden yaklaşık 400–500 litre kan geçer.","Süt önce süt sarnıcında toplanır, sağımda meme başı kanalından çıkar.","Meme başı kanalı memenin kapısıdır: sağımdan sonra yaklaşık yarım saat ile bir saat açık kalır ve mikrop en kolay bu sırada girer."],
 sg:["Dört lob da yumuşak, simetrik ve ağrısızdır; sağımdan sonra iyice boşalır.","Süt beyaz ve pürüzsüzdür; ilk sıkımda pıhtı yoktur."],
 uy:["Lobda sertlik, şişlik, sıcaklık, ağrı","Sütte pıhtı, pul; sulu ya da kanlı süt","Süt veriminde ani düşme","Meme başında çatlak, yara, siğil","Ateş ve iştahsızlıkla birlikte sulu süt (acil)"],
 not:"Sağımdan sonra ineğin önüne taze yem koyup yarım saat ayakta tutmak, kanal kapanmadan yere yatmasını ve mikrop kapmasını azaltır.",h:["mastitis","gizlimastitis","memebasi"]},
{k:"sirden",ad:"Şirden (abomazum, 4. mide bölmesi)",nd:"İnsan midesine benzeyen asıl mide. Karnın tabanında, sağa yakın durur. Asit ve sindirim enzimleri salgılar.",
 is:["İşkembeden gelen mikropları ve işkembede parçalanmadan geçen proteini sindirir.","Süt içen buzağıda süt, yemek borusundaki bir oluk sayesinde işkembeye uğramadan doğrudan şirdene gider ve burada pıhtılaşarak sindirilir.","Peynir mayası buzağı şirdeninden elde edilir."],
 sg:["Dışarıdan görülmez; hayvan iştahlıdır ve dışkısı normaldir."],
 uy:["Doğumdan sonraki haftalarda iştahın (özellikle kesif yeme) azalması, sütün düşmesi","Sol ya da sağ böğürde, kaburgaların üstüne fiske vurulup dinlendiğinde metalik çınlama sesi (veteriner hekim dinler)","Koyu, katran gibi dışkı (şirden ülserinde kanama)","Süt içen buzağıda karnın şişmesi, karın ağrısı"],
 not:"Doğum çevresinde az kaba yem yiyen ve işkembesi iyi dolmayan inekte şirden gazla dolup yerinden kayabilir.",ciz:MIDE,cizAd:"Dört mide bölmesi ve yemin yolu",h:["abomazum","abosis","ketozis"]},
{k:"solunum",ad:"Solunum yolu ve akciğerler",nd:"Hava burundan girer, gırtlak ve soluk borusundan geçerek göğüs kafesindeki iki akciğere ulaşır. Sığırın akciğeri vücut iriliğine göre küçüktür ve yedeği azdır; bu yüzden zatürreye yatkındır.",
 is:["Kana oksijen verir, karbondioksiti atar.","Burun ve soluk borusunun içindeki tüycükler ve sümük, tozu ve mikrobu tutup dışarı atar. Amonyak kokusu, toz ve nakil stresi bu savunmayı zayıflatır.","Sıcakta hayvan, vücut ısısını sık soluyarak atar."],
 sg:["Soluma sessiz ve rahattır; hayvan ağzı kapalı solur (normal değerler Acil bölümündeki tablodadır).","Burun ucu nemlidir; akıntı ya da öksürük yoktur."],
 uy:["Öksürük, burun akıntısı","Sık ya da karından soluma, hırıltı","Boynu uzatıp ağzı açık soluma (acil)","Ateş, kulak düşüklüğü, iştahsızlık"],
 not:"Ahır havası önemlidir: diz çöküp buzağının burun hizasında durduğunuzda amonyak kokusu gözünüzü yakıyorsa havalandırma yetersizdir.",h:["zaturre","nakil","ibr","difteri","icparazit","tuberkuloz","sicak"]},
{k:"ureme",ad:"Üreme organları (rahim ve yumurtalıklar)",nd:"Dişi sığırda iki yumurtalık, iki boynuzlu rahim, rahim ağzı ve döl yolu bulunur. Leğen boşluğunda, kalın bağırsağın son kısmının hemen altında dururlar; veteriner hekim bu yüzden makattan elle muayene edebilir.",
 is:["Yumurtalıklar yaklaşık 21 günde bir yumurta olgunlaştırır; hayvan bu sırada kızgınlık gösterir.","Yumurtlamadan sonra oluşan sarı cisim, gebeliği koruyan hormonu üretir.","Rahim yavruyu yaklaşık 9 ay 10 gün (ortalama 280 gün) taşır.","Doğumdan sonra son (eş) atılır, rahim temizlenip birkaç hafta içinde eski hâline küçülür."],
 sg:["Kızgınlıkta akıntı berrak, yumurta akı gibi ve kokusuzdur.","Doğumdan sonra son genellikle yarım gün içinde düşer; akıntı günler içinde azalır ve kötü kokmaz."],
 uy:["Sonun bir günden uzun sarkması","Kötü kokulu, irinli ya da kırmızı-kahverengi sulu akıntı, ateş","Kızgınlık göstermeme ya da çok sık kızgınlık","Üç tohumlamada gebe kalmama","Yavru atma"],
 not:"Yavru atan hayvanı ayırın; atığa ve sona çıplak elle dokunmayın, çünkü bazı etkenler (brusella gibi) insana bulaşır.",h:["son","metritis","kist","doltutmama","gucdogum","yavruatma","brusella","neospora","lepto"]}
];
SG_AN.sort(function(a,b){return a.ad.localeCompare(b.ad,"tr")});
var sira={};SG_AN.forEach(function(p,i){sira[p.k]=i+1});
var no=NO.map(function(n){return '<g data-an="'+n[0]+'" transform="translate('+n[1]+' '+n[2]+')"><circle class="vur" r="15"/><circle class="bal" r="8.5"/><text y="3.6">'+sira[n[0]]+'</text></g>'}).join("");
/* Gerçek organ modelleri (V247): veteriner fakültelerinin Sketchfab'da herkese açık paylaştığı taramalar; Sketchfab'ın kendi oynatıcısıyla gösterilir, dosya bizde tutulmaz. [kimlik, başlık, kaynak, tür] */
var SG_GERCEK={"iskembe": [["89fe35a64ffa463e8906636bc8b55d39", "Geviş getirenin dört midesi ve büyük karın zarı", "Zürih Üniversitesi Veteriner Anatomi", "gerçek organdan model"], ["b56e7025cc2d45f1809e931d6a5fca0d", "İnek işkembesi", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "taranmış gerçek organ"], ["cf19b9306b734ff69f35950e44257ed7", "Büyük inek işkembesi", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "taranmış gerçek organ"]], "borkenek": [["c47ebc11883e4a7094603a3b2421c94c", "İnek börkeneği ve kırkbayırı", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "şişirilmiş gerçek organ, taranmış"], ["1a4c33410aa64a1b9177104fdb938862", "Mide oluğu: börkenek ve kırkbayır oluğu", "Zürih Üniversitesi Veteriner Anatomi", "plastinat (kalıcı hâle getirilmiş gerçek organ)"]], "kirkbayir": [["c47ebc11883e4a7094603a3b2421c94c", "İnek börkeneği ve kırkbayırı", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "şişirilmiş gerçek organ, taranmış"], ["1a4c33410aa64a1b9177104fdb938862", "Mide oluğu: börkenek ve kırkbayır oluğu", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"]], "sirden": [["b2de5a1418f4470fabafb431ba3ebae4", "İnek şirdeni", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "şişirilmiş gerçek organ, taranmış"]], "kalp": [["ebed6dc2c9294d8988c4a49699fc26d4", "İnek kalbi, damarlarıyla", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["b6266d0097884bc2a0356877c87c71c1", "İnek kalbi, açılmış", "Berlin Hür Üniversitesi Veteriner Anatomi", "plastinat"]], "karaciger": [["cff22572163145a8a7b43fb2b591d2e3", "İnek karaciğeri ve safra kesesi", "Münih LMU Veteriner Anatomi", "taranmış gerçek organ"]], "bobrek": [["b37d603721ce415e800141eed53a82bf", "İnek böbreği (loblu yapı)", "Münih LMU Veteriner Anatomi", "taranmış gerçek organ"], ["d461bab5e2d44ef69b90741a949324eb", "İnek böbreği (ikinci örnek)", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "taranmış gerçek organ"]], "meme": [["b4964b08f14b42c1a76ad1ce2bb8ebf1", "İnek memesi: iç yapı ve damarlar", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["95af572ae77d4fd5aefd059451d6c336", "İnek memesi: dış görünüş ve meme başları", "Saraybosna Üniversitesi Veteriner Fakültesi", "plastinat"]], "ureme": [["a3b884900e754f1185e821c1097ae11f", "İnek rahmi", "Berlin Hür Üniversitesi Veteriner Anatomi", "plastinat"]], "beyin": [["266529d112c64f88a4440671e6edcaba", "İnek beyni", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["5dba3a0648914e3387832414d66ffd48", "İnek beyni, ortadan ikiye kesit", "Zürih Üniversitesi Veteriner Anatomi", "model"]], "agiz": [["463e482d215b4452bfd8e5ad41fd9e20", "Buzağı başı ve boynu, açılmış: ağız, dil, yutak çevresi", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["7f03b4c21cae415783bfcf0b74d456e7", "İnek dili", "Saraybosna Üniversitesi Veteriner Fakültesi", "taranmış gerçek organ"]], "ayak": [["e2ec079264f84684a08c6785c928cd86", "İnek ön ayağı: kemik, kiriş ve damarlar", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["769dbf8a52cb4382b61c632c3bab2c83", "İnek ayağı, dilimlenmiş: tırnağın içi", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["402f780874a048e6bd9eceb174c8fa14", "İnek tırnak kabuğu", "Berlin Hür Üniversitesi Veteriner Anatomi", "gerçek örnek"], ["44812e8a60a84f2f8bc8140bae6a5976", "İnek tırnağı, boyuna kesit", "Kasetsart Üniversitesi Veteriner Fakültesi (Tayland)", "kesilmiş gerçek örnek"]], "eklem": [["68cea25e126948a5a41a56567a3b445a", "Buzağı ön diz (karpus) ekleminin iç boşluğu", "Münih LMU Veteriner Anatomi", "eklem boşluğunun dökümü"], ["903ac217699d40c982b70e81782584b3", "İnek ön diz (karpus) kemikleri", "Saraybosna Üniversitesi Veteriner Fakültesi", "gerçek kemikler, renklendirilmiş"]], "solunum": [["b5c1599ec5d34426ad65eda91e33f3f6", "İnek akciğerleri", "Sketchfab kullanıcısı andres.sepulvedav", "taranmış gerçek organ"], ["8fcd940f0c69400f95e812d5b4567c6d", "İnek akciğerleri (ikinci örnek)", "Sketchfab kullanıcısı Johnsitomuzzul", "taranmış gerçek organ"], ["3bb22355c8b740829bb2577fb044ccc5", "İnek gırtlağı", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"], ["736e230a00664347a278f65a32dfe289", "Kuzu kalbi ve akciğeri (inekte yapı benzer; akciğer daha büyüktür)", "Zürih Üniversitesi Veteriner Anatomi", "plastinat"]], "goz": [["5a8807d045b04b798b4e6acc7deb71f6", "İnek gözü", "San Diego Eyalet Üniversitesi (CC BY)", "taranmış gerçek organ"]], "bagirsak": [["e6576f4610fd4a20ade52bb33e4172ba", "Küçükbaş kör bağırsağı ve sarmal kalın bağırsağı (inekte düzen aynıdır)", "UNAM FES Cuautitlán Veteriner Anatomi (Meksika)", "gerçek organ, taranmış"]], "deri": [["d5303272cb094a5d9f2de05136d2f08f", "Bütün inek: organların deri altındaki yeri", "Nottingham Üniversitesi Veteriner Fakültesi", "boyalı öğretim maketi"]], "gobek": [["d5303272cb094a5d9f2de05136d2f08f", "Bütün inek: organların deri altındaki yeri", "Nottingham Üniversitesi Veteriner Fakültesi", "boyalı öğretim maketi"]], "_genel": [["d5303272cb094a5d9f2de05136d2f08f", "Bütün inek: organların deri altındaki yeri", "Nottingham Üniversitesi Veteriner Fakültesi", "boyalı öğretim maketi"]]};
window.SG_SOZ=SG_SOZ;window.SG_AN=SG_AN;window.SG_GERCEK=SG_GERCEK;window.SG_AN_SVG=IN.replace("__NO__",no);
})();
