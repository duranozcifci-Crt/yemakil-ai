/* YemAkıl Nakliye (V274, kullanıcı isteği 15.12.2026): nereden → nereye yol mesafesi ve nakliye ücreti.
   Yerleşimler: nakliye-yer.js (GeoNames, CC BY 4.0; V277: eksik köy ve mahalleler OpenStreetMap yerleşim noktalarıyla tamamlandı). Yol ağı: nakliye-yol.bin (© OpenStreetMap katkıcıları, ODbL), motor: nakliye-rota.js.
   Formül (kullanıcının verdiği): birim fiyat (TL/ton/km) = ((motorin × tüketim) + diğer gider) × kâr çarpanı ÷ kapasite; TL/ton = km × birim fiyat.
   Kayıt: nakliye-v1 (yedek.js yedekler). Motorin, Fiyatlar'ın da kullandığı fiyatlar.json'dan okunur; kullanıcı elle değiştirebilir. */
(function(){
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function f(v,d){return Number(v).toLocaleString("tr-TR",{minimumFractionDigits:d||0,maximumFractionDigits:d||0})}
function num(v){var s=String(v).replace(/\s/g,"");if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var x=parseFloat(s);return isFinite(x)?x:0}
/* V308: km, TL/ton ve yükte ekrandaki gibi binlik noktalı yazım (3.250 → 3250); motorin/tüketimde 91.08 ondalık kalır (num) */
function numB(v){var s=String(v).replace(/\s/g,"");return num(/^\d{1,3}(\.\d{3})+$/.test(s)?s.replace(/\./g,""):s)}
function trKey(s){return String(s).replace(/[çÇ]/g,"c").replace(/[ğĞ]/g,"g").replace(/[ıİIî]/g,"i").replace(/[öÖ]/g,"o").replace(/[şŞ]/g,"s").replace(/[üÜû]/g,"u").replace(/[âÂ]/g,"a").toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim()}
var cmp=function(a,b){return a.localeCompare(b,"tr")};
var VARS={cons:0.4,oth:20,mar:1.25,cap:27,kdv:20};
var S=(function(){var o=null;try{o=JSON.parse(localStorage.getItem("nakliye-v1")||"null")}catch(e){}o=o&&typeof o==="object"?o:{};
 o.d=o.d&&typeof o.d==="object"?o.d:{};
 /* V306 (kullanıcı isteği 23.12.2026): tüketim 0,375 → 0,40; telefonda kayıtlı eski varsayılan bir kez yenilenir, elle girilmiş başka değere dokunulmaz */
 if(!o.cons40){if(o.d.cons===0.375)o.d.cons=VARS.cons;o.cons40=1}
 ["cons","oth","mar","cap","kdv"].forEach(function(k){if(!(o.d[k]>0)&&!((k==="oth"||k==="kdv")&&o.d[k]===0))o.d[k]=VARS[k]});
 if(!(o.d.mot>0))o.d.mot=0;o.d.motElle=!!o.d.motElle;o.kmElle=o.kmElle&&typeof o.kmElle==="object"?o.kmElle:{};o.tlElle=o.tlElle&&typeof o.tlElle==="object"?o.tlElle:{};o.liste=Array.isArray(o.liste)?o.liste:[];return o})();
function save(){try{localStorage.setItem("nakliye-v1",JSON.stringify(S))}catch(e){}}
var Y=window.NK_YER||[],MOT=null,yolDurum="bekliyor",son=null,degisim=null,nkGec=null,ilAcik="";
Y.sort(function(a,b){return cmp(a[0],b[0])});Y.forEach(function(il){il[3].sort(function(a,b){return cmp(a[0],b[0])})});
function ilBul(ad){for(var i=0;i<Y.length;i++)if(Y[i][0]===ad)return Y[i];return null}
function yerYap(il,ilce,koyNo){ /* {i,c,k,la,lo} */
 if(!ilce)return {i:il[0],c:"",k:"",la:il[1]/1e3,lo:il[2]/1e3};
 if(koyNo==null||koyNo<0)return {i:il[0],c:ilce[0],k:"",la:ilce[1]/1e3,lo:ilce[2]/1e3};
 return {i:il[0],c:ilce[0],k:ilce[3].split("|")[koyNo],la:ilce[4][2*koyNo]/1e3,lo:ilce[4][2*koyNo+1]/1e3}}
/* V276 (kullanıcı isteği 15.12.2026): sabit çıkış noktası "Başhan Agro Yemci Bey" — en çok buradan çıkış yapılır; yeri kullanıcı düzeltebilir (listeden ya da telefon konumuyla).
   Yer nesnesinde ev:1 varsa koordinat her zaman S.ev'den alınır. */
var EV_AD="Başhan Agro Yemci Bey",EV_KISA="Yemci Bey",EV_LA=36.83929,EV_LO=34.71377;
function evYer(){var e=S.ev;return {i:e.i,c:e.c,k:e.k||"",la:e.la,lo:e.lo,ev:1}}
function nrm(p){return p&&p.ev?evYer():p}
function yerAd(p,kisa){if(!p)return "Seçin";if(p.ev)return kisa?EV_KISA:EV_AD;if(p.k)return p.k+(kisa?"":" · "+p.c+" / "+p.i);if(p.c)return (p.c==="Merkez"?p.i+" Merkez":p.c+(kisa?"":" / "+p.i));return p.i+" (il merkezi)"}
function yerAlt(p){if(!p)return "";if(p.ev)return "Başhan Agro · "+(p.k?p.k+", ":"")+p.c+" / "+p.i;return p.k?p.c+" / "+p.i:(p.c&&p.c!=="Merkez"?p.i:"")}
function yerKey(p){return p?(p.ev?"EV":p.i+"|"+p.c+"|"+p.k):""}
function rotaKey(a,b){return yerKey(a)+">"+yerKey(b)}
(function(){var m=ilBul("Mersin"),ak=m&&m[3].filter(function(c){return c[0]==="Akdeniz"})[0],v=m?yerYap(m,ak||null):null;
 /* Fabrikanın yeri kullanıcıdan (15.12.2026): Karacailyas Evren, 33115 Akdeniz/Mersin; harita konum kodu RPQ7+PG6 → 36,83929 K, 34,71377 D */
 if(!S.ev||!(S.ev.la>0)||!S.ev.kesin)S.ev={i:"Mersin",c:"Akdeniz",k:"Karacailyas",la:EV_LA,lo:EV_LO,kesin:true,adres:true};
 if(!S.evKuruldu){S.evKuruldu=1;if(!S.nereden||(S.nereden.i==="Mersin"&&S.nereden.c==="Akdeniz"&&!S.nereden.k))S.nereden=evYer()}
 if(!S.nereden)S.nereden=evYer()})();
/* Denetim (23.12.2026): kayıtlı il/ilçe merkezlerinin noktası yer verisinden tazelenir (düzeltilen merkezler eski kayıtta da geçerli olsun). Adlar ve elle girilen km/ücret değişmez; köyler ve telefon konumu kayıttaki gibi kalır. */
(function(){function t(p){if(!p||p.ev||p.k||p.gps||p.adres)return;var il=ilBul(p.i),c=il&&p.c?il[3].filter(function(x){return x[0]===p.c})[0]:null,n=il&&(c||!p.c)?yerYap(il,c):null;if(n){p.la=n.la;p.lo=n.lo}}
 t(S.nereden);t(S.nereye);t(S.ev);S.liste.forEach(function(g){if(g){t(g.a);t(g.b)}})})();
/* ---------- hesap ---------- */
/* fiyat için gerekli değerlerden eksik ya da geçersiz olanlar; boş değilse hiçbir yerde fiyat gösterilmez ve paylaşılmaz */
function eksik(motsuz){var d=S.d,L=[];if(!motsuz&&!(d.mot>0))L.push(["mot","motorin"]);if(!(d.cons>0))L.push(["cons","tüketim"]);if(!(d.oth>=0))L.push(["oth","diğer gider"]);if(!(d.mar>0))L.push(["mar","kâr çarpanı"]);if(!(d.cap>0))L.push(["cap","kapasite"]);if(!motsuz&&!(d.kdv>=0))L.push(["kdv","KDV oranı"]);return L}
function eksikAd(){return eksik().map(function(e){return e[1]}).join(", ")}
/* feribotla gidilen ada ilçeleri */
var ADA={"Çanakkale|Gökçeada":1,"Çanakkale|Bozcaada":1,"Balıkesir|Marmara":1,"İstanbul|Adalar":1};
function feribot(a,b){var x=a.i+"|"+a.c,y=b.i+"|"+b.c;return x!==y&&!!(ADA[x]||ADA[y])}
function birim(){var d=S.d;return d.cap>0?((d.mot*d.cons)+d.oth)*d.mar/d.cap:0}
var ROTA={}; /* bulunan güzergâhlar bu oturumda saklanır; değer yazarken liste ve il tablosu yeniden aranmasın */
function hesapla(a,b){ /* {km, hesapKm, elle, saat, sinif, erisim, kaynak} */
 a=nrm(a);b=nrm(b);if(!a||!b)return null;var r,kaynak="yol";
 if(window.NKR&&NKR.hazir()){var ck=[a.la,a.lo,b.la,b.lo].join();try{r=ROTA[ck]||(ROTA[ck]=NKR.rota(a.la,a.lo,b.la,b.lo));if(!r.yol)kaynak="kus"}catch(e){r=null}}
 if(!r){var k=(window.NKR?NKR.kus(a.la,a.lo,b.la,b.lo):0)*1.3;r={km:k,saat:k/60,sinif:[0,0,0,0,0,0],erisim:k};kaynak="kus"}
 var hk=Math.round(r.km),el=S.kmElle[rotaKey(a,b)];
 return {hesapKm:hk,km:el>0?el:hk,elle:el>0,saat:r.saat,sinif:r.sinif,erisim:r.erisim,kaynak:kaynak}}
/* V283 (kullanıcı isteği 16.12.2026: "nakliye ücretini el ile düzeltebileyim"): güzergâha özel elle TL/ton.
   Km'deki "kendim gireceğim" gibi; girilirse o güzergâhta hep o ücret kullanılır, toplam ve paylaşım da ona göre. */
function nakTl(a,b,km,r){var t0=Math.round(km*r),e=S.tlElle[rotaKey(a,b)];return {tl:e>0?e:t0,tl0:t0,elle:e>0};}
/* V315 (kullanıcı isteği 26.12.2026): mesafe ve ücret büyük kutunun içinde yazılır; yazılan değer (nkGec={key,km,tl}) yalnız o ekranda geçerlidir, "Bu güzergâh için kaydet" ile kalıcı olur. KDV'li tutar ayrıca gösterilir (oran S.d.kdv). */
function kdvli(v){return Math.round(v*(1+S.d.kdv/100))}
function gecAl(a,b){return nkGec&&nkGec.key===rotaKey(a,b)?nkGec:{}}
function sonuc(a,b,g){ /* ekranda ve paylaşımda geçerli değerler */
 g=g||{};var x=hesapla(a,b),r=birim(),k=rotaKey(a,b),km=g.km>0?g.km:x.km,t0=Math.round(km*r),kt=S.tlElle[k]>0?S.tlElle[k]:0;
 return {x:x,r:r,km:km,kmGec:g.km>0,kmElle:g.km>0||x.elle,tl0:t0,tl:g.tl>0?g.tl:kt||t0,tlGec:g.tl>0,tlElle:g.tl>0||kt>0}}
function sure(s){var dk=Math.round(s*60/5)*5,h=Math.floor(dk/60);return (h?h+" sa ":"")+(dk%60?dk%60+" dk":h?"":"0 dk")}
/* ---------- çizim ---------- */
function gecKaydet(a,b){var g=gecAl(a,b),k=rotaKey(a,b),x;if(g.km>0){x=hesapla(a,b);if(g.km===x.hesapKm)delete S.kmElle[k];else S.kmElle[k]=g.km}
 if(g.tl>0){if(g.tl===Math.round(hesapla(a,b).km*birim()))delete S.tlElle[k];else S.tlElle[k]=g.tl}nkGec=null}
function sonucYaz(a,b,gc,yazilan){ /* yazarken yalnız rakamlar yenilenir; yazılan kutuya dokunulmaz */
 var q=sonuc(a,b,gecAl(a,b)),ton=S.ton>0?S.ton:S.d.cap,h="",e;
 if(yazilan!=="nkKm")$("nkKm").value=f(q.km);if(yazilan!=="nkTl")$("nkTl").value=gc?f(q.tl):"—";
 $("nkKdv").innerHTML=gc?"KDV'li: <b>"+f(kdvli(q.tl))+"</b> TL/ton":"";
 $("nkTop").innerHTML=gc?'Toplam: <b>'+f(Math.round(q.tl*ton))+' TL</b><br>KDV\'li: <b>'+f(kdvli(q.tl*ton))+' TL</b> <small class="mu">(%'+String(S.d.kdv).replace(".",",")+')</small>':'';
 if(q.kmElle)h+='<p class="wa sm">'+(q.kmGec?'Km\'yi siz girdiniz.':'Km bu güzergâh için kayıtlı (siz girdiniz).')+' Programın hesabı: '+f(q.x.hesapKm)+' km. <button type="button" class="lk" id="nkKmSil">Hesaplanan km\'ye dön</button></p>';
 if(q.tlElle)h+='<p class="wa sm">'+(q.tlGec?'Nakliye ücretini siz girdiniz.':'Nakliye ücreti bu güzergâh için kayıtlı (siz girdiniz).')+(gc?' Programın hesabı: '+f(q.tl0)+' TL/ton.':' ('+f(q.tl)+' TL/ton)')+' <button type="button" class="lk" id="nkTlSil">Hesaplanan ücrete dön</button></p>';
 if(q.kmGec||q.tlGec)h+='<p class="mu sm">Kaydedilmedi; yeri yeniden seçince programın hesabı gelir. <button type="button" class="lk" id="nkKaydet">Bu güzergâh için kaydet</button></p>';
 $("nkNot").innerHTML=h;
 function sil(alan,kayit){return function(){delete kayit[rotaKey(a,b)];if(nkGec)nkGec[alan]=0;save();ciz()}}
 if((e=$("nkKmSil")))e.onclick=sil("km",S.kmElle);if((e=$("nkTlSil")))e.onclick=sil("tl",S.tlElle);
 if((e=$("nkKaydet")))e.onclick=function(){gecKaydet(a,b);save();ciz()}}
function ciz(){
 var a=S.nereden=nrm(S.nereden),b=S.nereye=nrm(S.nereye),r=birim(),ek=eksik(),gc=!ek.length;evCiz();
 if(nkGec&&nkGec.key!==rotaKey(a,b))nkGec=null; /* V316: başka güzergâha geçilince geçici değer silinir */
 $("nkA").innerHTML='<small>Nereden</small><b>'+esc(yerAd(a,1))+'</b><span>'+esc(yerAlt(a))+'</span>';
 $("nkB").innerHTML='<small>Nereye</small><b>'+esc(yerAd(b,1))+'</b><span>'+esc(yerAlt(b))+'</span>';
 $("nkB").classList.toggle("bos",!b);
 ["cons","oth","mar","cap","kdv"].forEach(function(k){var e=$("nk_"+k);if(document.activeElement!==e)e.value=String(S.d[k]).replace(".",",")});
 if(document.activeElement!==$("nk_mot"))$("nk_mot").value=S.d.mot?String(S.d.mot).replace(".",","):"";
 $("nkMotNot").innerHTML=S.d.motElle?'Elle girdiniz.'+(MOT?' Fiyatlar\'daki güncel: '+f(MOT.tl,2)+' TL/L <button type="button" class="lk" id="nkMotDon">Güncel fiyata dön</button>':''):MOT?'Fiyatlar sayfasındaki güncel fiyat ('+esc(MOT.kaynak||"")+', '+esc(String(MOT.tarih||"").split("-").reverse().join(".").slice(0,5))+'). Değiştirebilirsiniz.':'Güncel fiyat okunamadı; motorin fiyatını kendiniz yazın.';
 var md=$("nkMotDon");if(md)md.onclick=function(){S.d.motElle=false;if(MOT)S.d.mot=MOT.tl;save();ciz()};
 $("nkBirim").textContent=gc?f(r,4)+" TL/ton/km":"—";
 $("nkFormul").textContent=gc?"(("+f(S.d.mot,2)+" × "+String(S.d.cons).replace(".",",")+") + "+String(S.d.oth).replace(".",",")+") × "+String(S.d.mar).replace(".",",")+" ÷ "+String(S.d.cap).replace(".",",")+" = "+f(r,4):"Önce şu değerleri girin: "+eksikAd()+".";
 motCiz();
 if(gc&&$("nkMsg").textContent.indexOf("Paylaşılmadı")===0)$("nkMsg").textContent=""; /* eksik değer girildi; eski uyarı kalmasın */
 var h="";son=null;
 if(yolDurum==="yukleniyor")h='<p class="mu" id="nkBekle">Yol haritası yükleniyor… (ilk açılışta bir kez indirilir)</p>';
 else if(!b)h='<p class="mu">Gidilecek yeri seçin: il, ilçe ya da köy.</p>';
 else if(yerKey(a)===yerKey(b))h='<p class="wa">Çıkış ve varış aynı yer.</p>';
 else{var x=hesapla(a,b);son=x;
  var ton=S.ton>0?S.ton:S.d.cap,sn=x.sinif,ad=["otoyol","devlet yolu","il yolu","ilçe yolu","köy yolu","diğer"],pr=[];
  [[0],[1],[2],[3],[4,5]].forEach(function(g,i){var t=g.reduce(function(q,j){return q+sn[j]},0);if(t>=1)pr.push(ad[i]+" "+f(t)+" km")});
  h='<div class="sn"><label class="snc"><small>Mesafe (tek yön)</small><span class="gi"><input id="nkKm" inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-label="Mesafe, km"><i>km</i></span></label><label class="snc"><small>Nakliye (KDV hariç)</small><span class="gi"><input id="nkTl" inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-label="Nakliye ücreti, TL/ton"'+(gc?'':' disabled')+'><i>TL/ton</i></span><span class="kd" id="nkKdv"></span></label></div>'
   +(gc?'':'<p class="wa sm" id="nkEksik">Fiyat hesaplanamıyor. Aşağıdaki "Hesap değerleri"nden şunu girin: '+esc(eksikAd())+'.</p>')
   +'<div id="nkNot"></div>'
   +(x.kaynak==="kus"?'<p class="wa sm">Yol haritası kullanılamadı; mesafe kuş uçuşu × 1,3 ile tahmin edildi. Km\'yi kendiniz girmeniz daha doğru olur.</p>':'')
   +'<div class="tn"><label for="nkTon">Yük (ton)</label><input id="nkTon" inputmode="decimal" value="'+String(ton).replace(".",",")+'"><span id="nkTop"></span></div>'
   +(feribot(a,b)?'<p class="wa sm" id="nkFeribot">Adaya feribotla geçilir; feribot ücreti dahil değil.</p>':'')
   +(x.kaynak==="yol"?'<p class="mu sm">Tahmini sürüş: yaklaşık '+sure(x.saat)+' (kamyon, mola hariç).'+(pr.length?' Güzergâh: '+pr.join(' · ')+'.':'')+(x.erisim>=3?' Yola bağlantı: yaklaşık '+f(x.erisim)+' km tahmini.':'')+'</p>':'')
   +'<div class="bt2"><button type="button" class="btn" id="nkEkle">'+(listede(a,b)>=0?'Listemde ✓':'Listeme ekle')+'</button><button type="button" class="btn l" id="nkPay">Paylaş</button></div>'
   +(b.i?'<button type="button" class="btn l" id="nkIlT">'+esc(b.i)+' ilinin bütün ilçelerini göster</button>':'');}
 var od=document.activeElement,odId=od&&$("nkSonuc").contains(od)?od.id:"";
 $("nkSonuc").innerHTML=h;
 var e;
 if($("nkKm")){sonucYaz(a,b,gc);
  $("nkTon").oninput=function(){S.ton=numB(this.value);save();sonucYaz(a,b,gc)};
  [["nkKm","km",5000],["nkTl","tl",100000]].forEach(function(q){var i=$(q[0]);
   i.onfocus=function(){try{this.select()}catch(x){}};
   i.oninput=function(){var g=gecAl(a,b),n={key:rotaKey(a,b),km:g.km||0,tl:g.tl||0},v=Math.round(numB(this.value));n[q[1]]=0;
    if(v>0&&v<q[2]&&v!==sonuc(a,b,n)[q[1]])n[q[1]]=v;nkGec=n.km||n.tl?n:null;sonucYaz(a,b,gc,q[0])};
   i.onchange=function(){var q=sonuc(a,b,gecAl(a,b));$("nkKm").value=f(q.km);$("nkTl").value=gc?f(q.tl):"—"}; /* nkNot yeniden çizilmez: yazdıktan sonra "kaydet"e ilk dokunuş kaybolmasın */
   i.onkeydown=function(ev){if(ev.key==="Enter")this.blur()}});
  if(odId&&$(odId))try{$(odId).focus()}catch(x){}}
 if((e=$("nkEkle")))e.onclick=function(){var i=listede(a,b);if(i<0)S.liste.unshift({a:a,b:b});else S.liste.splice(i,1);save();ciz()};
 if((e=$("nkPay")))e.onclick=function(){paylas(metin([{a:a,b:b,g:gecAl(a,b)}]))};
 if((e=$("nkIlT")))e.onclick=function(){ilTablo(b.i,true)};
 listeCiz();
 if(ilAcik&&!$("nkIl").hidden)ilTablo(ilAcik)} /* açık il tablosu her değişiklikte yerinde yenilenir */
function birimMot(m){var d=S.d;return eksik(true).length?"—":f(((m*d.cons)+d.oth)*d.mar/d.cap,4)}
function trh(t){return String(t||"").split("-").reverse().join(".")}
function motCiz(){ /* üstteki değişim bandı + Hesap değerleri altındaki motorin geçmişi */
 var u=$("nkUyari"),g=$("nkMotGecmis"),x=son,h="";
 if(degisim&&!S.d.motElle){var fk=degisim.yeni-degisim.eski;u.hidden=false;u.innerHTML='<b class="'+(fk>0?'art':'dus')+'">Motorin '+(fk>0?'arttı':'düştü')+':</b> '+f(degisim.eski,2)+' → <b class="'+(fk>0?'art':'dus')+'">'+f(degisim.yeni,2)+' TL/L ('+(fk>0?'+':'−')+f(Math.abs(fk),2)+')</b>. Birim fiyat '+birimMot(degisim.eski)+' → '+birimMot(degisim.yeni)+' TL/ton/km. Bütün fiyatlar yeni motorine göre hesaplandı.'}
 else if(S.d.motElle&&MOT&&Math.abs(MOT.tl-S.d.mot)>=0.005){u.hidden=false;u.innerHTML='<b>Otomatik motorin takibi kapalı:</b> motorini elle '+f(S.d.mot,2)+' TL/L girdiniz; güncel fiyat '+f(MOT.tl,2)+' TL/L. <button type="button" class="lk" id="nkMotDon2">Güncel fiyata dön</button>';$("nkMotDon2").onclick=function(){S.d.motElle=false;S.d.mot=MOT.tl;save();ciz()}}
 else u.hidden=true;
 if(!MOT||!MOT.seri.length){g.innerHTML="";return}
 var D=[],sr=MOT.seri,i;for(i=1;i<sr.length;i++)if(Math.abs(sr[i][1]-sr[i-1][1])>=0.005)D.push([sr[i][0],sr[i-1][1],sr[i][1]]);
 h='<h3>Motorin takibi</h3><p class="mu sm">Motorin fiyatı her gün kendiliğinden alınır ('+esc(MOT.kaynak||"")+', Mersin). Değişince birim fiyat, liste ve tablolar kendiliğinden yeniden hesaplanır. <span class="art">Kırmızı: zam</span>, <span class="dus">yeşil: indirim</span>.</p>';
 if(!D.length)h+='<p class="mu sm">Son '+sr.length+' günde motorin değişmedi ('+f(MOT.tl,2)+' TL/L).</p>';
 else{h+='<table class="c"><tr><th>Tarih</th><th class="r">TL/L</th><th class="r">Fark</th><th class="r">Birim fiyat</th></tr>';
  D.slice(-6).reverse().forEach(function(q){var fk=q[2]-q[1];h+='<tr><td>'+esc(trh(q[0]).slice(0,5))+'</td><td class="pc">'+f(q[1],2)+' → <b class="'+(fk>0?'art':'dus')+'">'+f(q[2],2)+'</b></td><td class="pc '+(fk>0?'art':'dus')+'">'+(fk>0?'+':'−')+f(Math.abs(fk),2)+'</td><td class="pc">'+birimMot(q[2])+'</td></tr>'});
  h+='</table><p class="mu sm">Birim fiyat, şu anki tüketim, gider, kâr ve kapasite değerlerinizle hesaplanmıştır.</p>'}
 g.innerHTML=h}
function evCiz(){var e=S.ev,a=S.nereden,q=$("nkEvHizli");
 q.hidden=!!(a&&a.ev);q.textContent=EV_KISA+"'den çıkış yap";
 $("nkEv").innerHTML='<h2>Çıkış noktam: '+esc(EV_AD)+'</h2><p class="sm '+(e.kesin?'mu':'wa')+'">'+(e.kesin?'Kayıtlı yer: ':'Tam yeri henüz girilmedi; şimdilik ilçe merkezi sayılıyor: ')+esc((e.k?e.k+", ":"")+e.c+" / "+e.i)+(e.gps?' (telefon konumuyla kaydedildi)':e.adres?' (Karacailyas Evren, 33115; verdiğiniz harita konumu)':'')+'.</p><div class="bt2"><button type="button" class="btn l" id="nkEvSec">Yerini listeden seç</button><button type="button" class="btn l" id="nkEvGps">Şu an oradayım: konumu kaydet</button></div><p class="mu sm" id="nkEvMsg">Yer değişirse buradan düzeltin: mahalleyi ya da köyü listeden seçin ya da oradayken telefon konumuyla kaydedin. Konum yalnız bu telefonda saklanır.</p>';
 $("nkEvSec").onclick=function(){secAc("ev")};
 $("nkEvGps").onclick=function(){var m=$("nkEvMsg");if(!navigator.geolocation){m.textContent="Bu telefonda konum alınamıyor; yeri listeden seçin.";return}m.textContent="Konum alınıyor…";
  navigator.geolocation.getCurrentPosition(function(g){evKonum(g.coords.latitude,g.coords.longitude)},function(){$("nkEvMsg").textContent="Konum alınamadı (izin verilmedi ya da sinyal yok). Yeri listeden seçebilirsiniz."},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}}
function evKonum(la,lo){ /* en yakın yerleşimin adıyla etiketlenir */
 var en=1e9,bi=null,bc=null,bk=-1;Y.forEach(function(il){il[3].forEach(function(c){var d=NKR.kus(la,lo,c[1]/1e3,c[2]/1e3);if(d<en){en=d;bi=il;bc=c;bk=-1}var K=c[4],j;for(j=0;j<K.length;j+=2){if(Math.abs(K[j]/1e3-la)>0.2)continue;d=NKR.kus(la,lo,K[j]/1e3,K[j+1]/1e3);if(d<en){en=d;bi=il;bc=c;bk=j/2}}})});
 if(!bi||en>60){$("nkEvMsg").textContent="Bu konum Türkiye'deki yerleşimlerden uzak görünüyor; kaydedilmedi.";return}
 S.ev={i:bi[0],c:bc[0],k:bk>=0?bc[3].split("|")[bk]:"",la:la,lo:lo,kesin:true,gps:true};save();$("nkIl").hidden=true;ciz()}
function listede(a,b){var k=rotaKey(a,b);for(var i=0;i<S.liste.length;i++)if(rotaKey(S.liste[i].a,S.liste[i].b)===k)return i;return -1}
function listeCiz(){var r=birim(),L=S.liste,gc=!eksik().length;
 if(!L.length){$("nkListe").innerHTML='<p class="mu sm">Sık kullandığınız güzergâhları "Listeme ekle" ile buraya alın; motorin değişince hepsi kendiliğinden yeniden hesaplanır.</p>';return}
 var h='<table class="c"><tr><th>Güzergâh</th><th class="r">km</th><th class="r">TL/ton</th><th class="r">KDV\'li</th><th></th></tr>';
 L.forEach(function(g,i){var x=hesapla(g.a,g.b);h+='<tr><td><a class="bl" role="button" tabindex="0" data-git="'+i+'">'+esc(yerAd(g.a,1))+' → '+esc(yerAd(g.b,1))+'</a><br><small class="mu">'+esc(g.b.k?g.b.c+" / "+g.b.i:g.b.i)+'</small></td><td class="pc">'+f(x.km)+(x.elle?'*':'')+'</td><td class="pc"><b>'+(gc?f(nakTl(g.a,g.b,x.km,r).tl)+(S.tlElle[rotaKey(g.a,g.b)]>0?'°':''):'—')+'</b></td><td class="pc">'+(gc?f(kdvli(nakTl(g.a,g.b,x.km,r).tl)):'—')+'</td><td class="pc"><button type="button" class="lk" data-sil="'+i+'" aria-label="Listeden çıkar">✕</button></td></tr>'});
 h+='</table>'+(L.some(function(g){return S.kmElle[rotaKey(g.a,g.b)]>0})?'<p class="mu sm">* km\'yi siz girdiniz.</p>':'')+(L.some(function(g){return S.tlElle[rotaKey(g.a,g.b)]>0})?'<p class="mu sm">° ücreti siz girdiniz.</p>':'')+'<button type="button" class="btn l" id="nkListePay">Listeyi paylaş</button>';
 $("nkListe").innerHTML=h;
 Array.prototype.forEach.call($("nkListe").querySelectorAll("[data-git]"),function(e){e.onclick=function(){var g=S.liste[+this.dataset.git];nkGec=null;S.nereden=g.a;S.nereye=g.b;save();ciz();window.scrollTo(0,0)}});
 Array.prototype.forEach.call($("nkListe").querySelectorAll("[data-sil]"),function(e){e.onclick=function(){S.liste.splice(+this.dataset.sil,1);save();ciz()}});
 $("nkListePay").onclick=function(){paylas(metin(S.liste))}}
function metin(L){var r=birim(),t="NAKLİYE (tek yön)\nMotorin: "+f(S.d.mot,2)+" TL/L · Birim fiyat: "+f(r,4)+" TL/ton/km\n";
 L.forEach(function(g){var T=sonuc(g.a,g.b,g.g),x=T;t+="\n"+yerAd(g.a)+" → "+yerAd(g.b)+"\n"+(T.tlElle?f(T.tl)+" TL/ton (elle; hesap "+f(x.km)+" km × "+f(r,4)+" = "+f(T.tl0)+")":f(x.km)+" km × "+f(r,4)+" = "+f(T.tl)+" TL/ton")+"\nKDV'li (%"+String(S.d.kdv).replace(".",",")+"): "+f(kdvli(T.tl))+" TL/ton"+(feribot(nrm(g.a),nrm(g.b))?"\nAdaya feribotla geçilir; feribot ücreti dahil değil.":"")+"\n"});
 return t+"\nYemAkıl Nakliye ile hesaplandı; km tahminidir."}
function paylas(t){if(eksik().length){$("nkMsg").textContent="Paylaşılmadı. Önce şu değerleri girin: "+eksikAd()+".";$("nkMsg").scrollIntoView({block:"center"});return}
 $("nkMsg").textContent="";if(navigator.share){navigator.share({text:t}).catch(function(){});return}
 var bitti=function(ok){$("nkMsg").textContent=ok?"Metin kopyalandı; istediğiniz yere yapıştırın.":t;setTimeout(function(){if(ok)$("nkMsg").textContent=""},4000)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){bitti(true)},function(){bitti(false)});else bitti(false)}
function ilTablo(ilAd,kaydir){var il=ilBul(ilAd),a=S.nereden,r=birim(),gc=!eksik().length;if(!il||!a)return;ilAcik=ilAd;
 var R=il[3].map(function(c){var p=yerYap(il,c),x=hesapla(a,p);return [c[0],x,p]}).sort(function(u,v){return u[1].km-v[1].km});
 var h='<h2>'+esc(ilAd)+': bütün ilçeler</h2><p class="mu sm">Çıkış: '+esc(yerAd(a))+'. Satıra dokununca o ilçe seçilir.</p><table class="c"><tr><th>İlçe</th><th class="r">km</th><th class="r">TL/ton</th><th class="r">KDV\'li</th></tr>';
 R.forEach(function(q,i){h+='<tr data-ilce="'+i+'" role="button" tabindex="0"><td>'+esc(q[0])+'</td><td class="pc">'+f(q[1].km)+(q[1].elle?'*':'')+'</td><td class="pc"><b>'+(gc?f(nakTl(a,q[2],q[1].km,r).tl)+(S.tlElle[rotaKey(a,q[2])]>0?'°':''):'—')+'</b></td><td class="pc">'+(gc?f(kdvli(nakTl(a,q[2],q[1].km,r).tl)):'—')+'</td></tr>'});
 var ad=R.filter(function(q){return feribot(nrm(a),q[2])}).map(function(q){return q[0]}).join(", "),adN=ad?"Feribotla geçilen yer: "+ad+"; feribot ücreti dahil değil.":"";
 h+='</table>'+(adN?'<p class="wa sm">'+esc(adN)+'</p>':'')+'<button type="button" class="btn l" id="nkIlPay">Tabloyu paylaş</button>';
 $("nkIl").innerHTML=h;$("nkIl").hidden=false;
 Array.prototype.forEach.call($("nkIl").querySelectorAll("[data-ilce]"),function(e){e.onclick=function(){nkGec=null;S.nereye=R[+this.dataset.ilce][2];save();ciz();window.scrollTo(0,0)}});
 $("nkIlPay").onclick=function(){var t="NAKLİYE: "+yerAd(a)+" → "+ilAd+" (tek yön)\nMotorin: "+f(S.d.mot,2)+" TL/L · Birim fiyat: "+f(r,4)+" TL/ton/km\n\n";R.forEach(function(q){t+=q[0]+": "+f(q[1].km)+" km · "+f(nakTl(a,q[2],q[1].km,r).tl)+" TL/ton · KDV'li "+f(kdvli(nakTl(a,q[2],q[1].km,r).tl))+"\n"});paylas(t+(adN?"\n"+adN+"\n":"")+"\nYemAkıl Nakliye ile hesaplandı; km tahminidir.")};
 if(kaydir)$("nkIl").scrollIntoView({block:"start"})}
/* ---------- yer seçici ---------- */
var P={taraf:"",il:null,ilce:null,acik:false},IDX=null;
/* yaygın kısa il adları ("urfa", "antep", "maraş") ve "<il> merkez" aramasıyla da il merkezi bulunur */
var TAKMA={"Şanlıurfa":["urfa","s urfa"],"Gaziantep":["antep","g antep"],"Kahramanmaraş":["maras","k maras"]};
function idx(){if(IDX)return IDX;IDX=[];
 Y.forEach(function(il,ii){var A=[trKey(il[0])].concat(TAKMA[il[0]]||[]),mv=il[3].some(function(c){return c[0]==="Merkez"});A.forEach(function(k,n){IDX.push([k,0,ii,-1,-1]);if(n||!mv)IDX.push([k+" merkez",0,ii,-1,-1])})});
 Y.forEach(function(il,ii){il[3].forEach(function(c,ci){IDX.push([trKey(c[0]==="Merkez"?il[0]+" merkez":c[0]),1,ii,ci,-1]);if(c[3])c[3].split("|").forEach(function(k,ki){IDX.push([trKey(k),2,ii,ci,ki])})})});return IDX}
function secAc(taraf){P.taraf=taraf;P.il=null;P.ilce=null;P.acik=true;$("nkSec").hidden=false;document.body.style.overflow="hidden";$("nkSecH").textContent=taraf==="ev"?EV_KISA+" nerede?":taraf==="nereden"?"Nereden?":"Nereye?";$("nkAra").value="";secCiz();try{history.pushState({nk:1},"")}catch(e){}setTimeout(function(){$("nkAra").focus()},50)}
function secKapat(geri){if(!P.acik)return;P.acik=false;$("nkSec").hidden=true;document.body.style.overflow="";if(!geri){try{if(history.state&&history.state.nk)history.back()}catch(e){}}}
function sec(p){nkGec=null;if(P.taraf==="ev"){S.ev={i:p.i,c:p.c,k:p.k,la:p.la,lo:p.lo,kesin:true};p=null}else S[P.taraf]=p;save();$("nkIl").hidden=true;secKapat();ciz()}
function evSatir(){return P.taraf==="ev"?"":'<button type="button" class="yr ev" id="nkSecEv"><b>★ '+esc(EV_AD)+'</b><span>'+esc(S.ev.c+" / "+S.ev.i)+'</span></button>'}
function evBagla(){var e=$("nkSecEv");if(e)e.onclick=function(){sec(evYer())}}
/* V277 (kullanıcı bildirimi 15.12.2026: "Celil köyü eskil" bulunamadı): birden çok kelime yazılınca her kelime yer adında, ilçesinde ya da ilinde aranır;
   "köyü", "mahallesi", "ilçesi" gibi ek kelimeler sonuç çıkmazsa atılır */
function ara(q){var I=idx(),bas=[],ic=[],i,e,sirala=function(u,v){return u[1]-v[1]||(u[0].length-v[0].length)||cmp(u[0],v[0])};
 for(i=0;i<I.length&&bas.length<60;i++){e=I[i];if(e[0].lastIndexOf(q,0)===0)bas.push(e)}
 if(bas.length<40)for(i=0;i<I.length&&ic.length<40-bas.length;i++){e=I[i];if(e[0].indexOf(q)>0&&(" "+e[0]).indexOf(" "+q)>=0)ic.push(e)}
 var R=bas.concat(ic).sort(sirala),T=q.split(" ");
 if(T.length>1&&R.length<40){var ek=[],bag={},t0=" "+T[0],j,s,c,tam;
  for(i=0;i<I.length&&ek.length<200;i++){e=I[i];if(e[1]===0)continue;c=e[2]+"_"+(e[1]===2?e[3]:-1);
   if(bag[c]===undefined)bag[c]=" "+(e[1]===2?I_ilce(e)+" ":"")+trKey(Y[e[2]][0])+(TAKMA[Y[e[2]][0]]?" "+TAKMA[Y[e[2]][0]][0]:"");
   s=" "+e[0];tam=false;for(j=0;j<T.length;j++){if(s.indexOf(" "+T[j])>=0)tam=true;else if(bag[c].indexOf(" "+T[j])<0)break}
   if(j===T.length&&tam&&R.indexOf(e)<0)ek.push(e)}
  ek.sort(function(u,v){return ((" "+v[0]).indexOf(t0)>=0)-((" "+u[0]).indexOf(t0)>=0)||sirala(u,v)});R=R.concat(ek)}
 var gi={};return R.filter(function(e){return e[1]!==0||(!gi[e[2]]&&(gi[e[2]]=1))}).slice(0,60)}
function I_ilce(e){var c=Y[e[2]][3][e[3]];return trKey(c[0]==="Merkez"?Y[e[2]][0]+" merkez":c[0])}
function secCiz(){var q=trKey($("nkAra").value),h="",L=$("nkSecL");
 if(!Y.length){L.innerHTML=evSatir()+'<p class="wa">Yer listesi henüz indirilmedi. İnternete bağlanıp bu sayfayı bir kez açın; sonra internetsiz de çalışır.</p>';evBagla();return}
 if(q.length>=2){var R=ara(q);
  if(!R.length){var q2=(" "+q+" ").replace(/ (koyu|koy|mahallesi|mahalle|mah|ilcesi|ilce|ili|kasabasi|beldesi) /g," ").replace(/ (koyu|koy|mahallesi|mahalle|mah|ilcesi|ilce|ili|kasabasi|beldesi) /g," ").replace(/\s+/g," ").trim();if(q2.length>=2&&q2!==q)R=ara(q2)}
  if(!R.length)h='<p class="mu">Bulunamadı. Yazımı kontrol edin ya da aşağıdan il seçerek ilerleyin.</p>';
  R.forEach(function(e,n){var il=Y[e[2]],c=e[3]>=0?il[3][e[3]]:null;
   h+='<button type="button" class="yr" data-r="'+n+'"><b>'+esc(e[1]===0?il[0]:e[1]===1?(c[0]==="Merkez"?il[0]+" Merkez":c[0]):c[3].split("|")[e[4]])+'</b><span>'+(e[1]===0?'il merkezi':e[1]===1?'ilçe · '+esc(il[0]):'köy / mahalle · '+esc(c[0])+' / '+esc(il[0]))+'</span></button>'});
  L.innerHTML=h;Array.prototype.forEach.call(L.querySelectorAll("[data-r]"),function(b){b.onclick=function(){var e=R[+this.dataset.r],il=Y[e[2]];sec(yerYap(il,e[3]>=0?il[3][e[3]]:null,e[4]))}});return}
 if(!P.il){h=evSatir()+'<p class="mu sm">Adını yazarak arayın ya da ilden başlayarak seçin.</p>';Y.forEach(function(il,i){h+='<button type="button" class="yr" data-il="'+i+'"><b>'+esc(il[0])+'</b><span>'+il[3].length+' ilçe ›</span></button>'});
  L.innerHTML=h;evBagla();Array.prototype.forEach.call(L.querySelectorAll("[data-il]"),function(b){b.onclick=function(){P.il=Y[+this.dataset.il];secCiz();L.scrollTop=0}});return}
 if(!P.ilce){h='<button type="button" class="yr gr" id="nkGeri">‹ Bütün iller</button><button type="button" class="yr" data-ilce="-1"><b>'+esc(P.il[0])+' (il merkezi)</b><span>seç</span></button>';
  P.il[3].forEach(function(c,i){h+='<button type="button" class="yr" data-ilce="'+i+'"><b>'+esc(c[0])+'</b><span>'+(c[3]?c[3].split("|").length+' köy / mahalle':'')+' ›</span></button>'});
  L.innerHTML=h;$("nkGeri").onclick=function(){P.il=null;secCiz()};
  Array.prototype.forEach.call(L.querySelectorAll("[data-ilce]"),function(b){b.onclick=function(){var i=+this.dataset.ilce;if(i<0){sec(yerYap(P.il,null));return}P.ilce=P.il[3][i];secCiz();L.scrollTop=0}});return}
 var ks=P.ilce[3]?P.ilce[3].split("|"):[],sira=ks.map(function(k,i){return i}).sort(function(u,v){return cmp(ks[u],ks[v])});
 h='<button type="button" class="yr gr" id="nkGeri">‹ '+esc(P.il[0])+' ilçeleri</button><button type="button" class="yr" data-koy="-1"><b>'+esc(P.ilce[0]==="Merkez"?P.il[0]+" Merkez":P.ilce[0])+' (ilçe merkezi)</b><span>seç</span></button>';
 sira.forEach(function(i){h+='<button type="button" class="yr" data-koy="'+i+'"><b>'+esc(ks[i])+'</b><span>köy / mahalle</span></button>'});
 L.innerHTML=h;$("nkGeri").onclick=function(){P.ilce=null;secCiz()};
 Array.prototype.forEach.call(L.querySelectorAll("[data-koy]"),function(b){b.onclick=function(){sec(yerYap(P.il,P.ilce,+this.dataset.koy))}})}
/* ---------- bağlama ve yükleme ---------- */
function bagla(){
 $("nkA").onclick=function(){secAc("nereden")};$("nkB").onclick=function(){secAc("nereye")};
 $("nkEvHizli").onclick=function(){if(S.nereye&&S.nereye.ev)S.nereye=S.nereden&&!S.nereden.ev?S.nereden:null;S.nereden=evYer();save();$("nkIl").hidden=true;ciz()};
 $("nkDegis").onclick=function(){if(!S.nereye)return;var t=S.nereden;S.nereden=S.nereye;S.nereye=t;save();$("nkIl").hidden=true;ciz()};
 $("nkSecX").onclick=function(){secKapat()};$("nkAra").oninput=secCiz;
 window.addEventListener("popstate",function(){if(P.acik)secKapat(true)});
 /* V316: uygulama 10 dakikadan uzun arka planda kaldıysa geçici değer silinir */
 var gizli=0;document.addEventListener("visibilitychange",function(){if(document.hidden)gizli=Date.now();else if(gizli&&Date.now()-gizli>600000&&nkGec){nkGec=null;ciz()}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&P.acik)secKapat();if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.getAttribute&&e.target.getAttribute("role")==="button"&&e.target.tagName!=="BUTTON"){e.preventDefault();e.target.click()}});
 ["mot","cons","oth","mar","cap","kdv"].forEach(function(k){$("nk_"+k).oninput=function(){var v=num(this.value);S.d[k]=v;if(k==="mot")S.d.motElle=v>0&&!(MOT&&Math.abs(MOT.tl-v)<0.005);save();ciz()}});
 $("nkVarsay").onclick=function(){["cons","oth","mar","cap","kdv"].forEach(function(k){S.d[k]=VARS[k]});save();ciz()}}
function motAl(m){if(m&&m.tl>0){MOT={tl:+m.tl,tarih:m.tarih,kaynak:m.kaynak,seri:Array.isArray(m.seri)?m.seri.filter(function(q){return q&&q[1]>0}):[]};
  /* V274 motorin takibi (kullanıcı isteği 15.12.2026): güncel motorin her açılışta alınır, bütün fiyatlar onunla hesaplanır; son açılıştan beri değiştiyse üstte bildirilir */
  if(S.sonMot>0&&Math.abs(S.sonMot-MOT.tl)>=0.005)degisim={eski:S.sonMot,yeni:MOT.tl};S.sonMot=MOT.tl;
  if(!S.d.motElle||!(S.d.mot>0)){S.d.mot=MOT.tl;S.d.motElle=false}save()}}
function motorinYukle(){return fetch("fiyatlar.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(D){motAl(D&&D.motorin)}).catch(function(){}).then(ciz)}
function yolYukle(){yolDurum="yukleniyor";ciz();
 return fetch("nakliye-yol.bin?v="+(window.NK_YOL_SURUM||1)).then(function(r){if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(function(b){NKR.yukle(b);yolDurum="hazir"}).catch(function(){yolDurum="yok"}).then(ciz)}
window.nkBasla=function(){bagla();ciz();return Promise.all([motorinYukle(),yolYukle()])};
window.NK={S:S,hesapla:hesapla,birim:birim,yerYap:yerYap,ilBul:ilBul,ciz:ciz,durum:function(){return yolDurum},yolKur:function(b){NKR.yukle(b);yolDurum="hazir";ciz()},secAc:secAc,evYer:evYer,evKonum:evKonum,motAl:function(m){motAl(m);ciz()},ilTablo:ilTablo,save:save};
})();
