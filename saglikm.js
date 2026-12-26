/* YemAkıl Sağlık — uygulama (saglikm.js). İçerik saglikv.js'te (SG_H hastalık kartları, SG_DOZ doz kayıtları, SG_ASI aşı programları, SG_ACIL acil durumlar).
   Kayıt: yalnız "saglik-v1" ({asi:[hayvanlar], defter:[kayıtlar]}); başka programın kaydı okunmaz/yazılmaz. Otomatik yedek: yedek.js.
   Bölümler: Aşılar · Hastalıklar · Belirti · Acil · Defter. Tarih hesapları yerel takvim günüyle yapılır (saat dilimi kayması olmasın). */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function oku(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return null}}
var SS=oku("saglik-v1");if(!SS||typeof SS!=="object"||Array.isArray(SS))SS={};
if(!Array.isArray(SS.asi))SS.asi=[];if(!Array.isArray(SS.defter))SS.defter=[];
/* V270: bozuk (boş ya da grubu tanınmayan) kayıt ekranı boşaltmasın; kayıt silinmez, yalnız çizilmez */
function sgSaglam(L,asi){return L.filter(function(x){return x&&typeof x==="object"&&(!asi||(window.SG_ASI&&window.SG_ASI[x.grup]))})}
function save(){try{localStorage.setItem("saglik-v1",JSON.stringify(SS));return true}catch(e){try{alert("Kayıt yapılamadı: telefonun depolama alanı dolu olabilir.")}catch(x){}return false}}
function yeniId(L){var m=0;L.forEach(function(x){if(x&&+x.id>m)m=+x.id});return m+1}

/* ---------- tarih ---------- */
function iki(n){return (n<10?"0":"")+n}
function sgT(d){return d.getFullYear()+"-"+iki(d.getMonth()+1)+"-"+iki(d.getDate())}
function sgD(s){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(String(s||""));if(!m)return null;var d=new Date(+m[1],+m[2]-1,+m[3]);return (d.getMonth()===+m[2]-1&&d.getDate()===+m[3])?d:null}
function sgBugun(){return sgT(new Date())}
function sgEk(s,n){var d=sgD(s);if(!d)return "";return sgT(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n))}
function sgFark(a,b){var x=sgD(a),y=sgD(b);if(!x||!y)return NaN;return Math.round((Date.UTC(y.getFullYear(),y.getMonth(),y.getDate())-Date.UTC(x.getFullYear(),x.getMonth(),x.getDate()))/864e5)}
function sgTr(s){var d=sgD(s);return d?iki(d.getDate())+"."+iki(d.getMonth()+1)+"."+d.getFullYear():""}
/* sayı: virgül ya da nokta ondalık; boş/hatalı → NaN (her dilde aynı okunur) */
function sgNum(v){var t=String(v==null?"":v).replace(/\s+/g,"");if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t))t=t.replace(/\./g,"");t=t.replace(",",".");if(!/^\d+(\.\d+)?$/.test(t))return NaN;return parseFloat(t)}
function sgF(x){var d=x>=100?0:x>=10?1:x>=1?2:3;return Number(x.toFixed(d)).toLocaleString("tr-TR",{maximumFractionDigits:d,useGrouping:false})}

/* ---------- aşı takvimi ---------- */
var TAD={dob:"Doğum tarihi",calv:"Beklenen doğum tarihi",entry:"Besiye giriş tarihi"};
/* a: {grup,dob,calv,entry,sex,done:{anahtar:"YYYY-AA-GG"}} → satırlar; durum: yapildi | gecikti | zamani | yaklasiyor | planli | bekliyor | kampanya | veteriner | eksik | gecti
   kampanya: resmî aşı (tarihi müdürlük belirler); veteriner: tarihi hesaplanmayan isteğe bağlı aşı; gecti: doğum oldu, doğum öncesi aşının dönemi kapandı (gecikti sayılmaz).
   bekliyor (V255, denetim 08.12.2026): rapel, önceki doz yapılmadıkça "gecikti/zamanı geldi" sayılmaz; tarihi önceki dozun yapıldığı günden hesaplanır. */
function sgPlan(a,bugun){bugun=bugun||sgBugun();var G=window.SG_ASI[a.grup],out=[];if(!G)return out;var done=a.done||{};
 G.satir.forEach(function(r){if(r.fem&&a.sex==="e")return;var onc=null;
  (r.sch||[]).forEach(function(s,i){var key=r.k+":"+i,o={key:key,k:r.k,ad:r.ad,l:s.l||"",tur:r.tur,yap:done[key]||"",bas:"",bit:"",durum:"planli",gec:(a.gecmis&&a.gecmis[key])||[],tkr:s.g==="camp"&&!/bir kez/i.test(r.tekrar||""),iki:!!r.ikiDoz};
   /* V271: isteğe bağlı aşı "uygulanmayacak" işaretlenirse gecikmiş sayılmaz (veteriner kararı) */
   if(!o.yap&&r.tur!=="resmi"&&a.atla&&a.atla[r.k]){o.durum="atlandi";onc=o;out.push(o);return}
   if(s.g==="camp"){o.durum=o.yap?"yapildi":r.tur==="resmi"?"kampanya":"veteriner";out.push(o);return}
   var taban=s.g==="prev"?(onc?(onc.yap||onc.bas):""):(a[s.g]||"");
   if(!sgD(taban)){o.durum=o.yap?"yapildi":"eksik";o.eksik=s.g==="prev"?"":TAD[s.g];onc=o;out.push(o);return}
   o.bas=sgEk(taban,s.a);o.bit=sgEk(taban,s.b);o.ara=[s.a,s.b];
   if(o.yap)o.durum="yapildi";else if(s.g==="prev"&&!onc.yap)o.durum="bekliyor";else if(s.g==="calv"&&s.b<0&&bugun>taban)o.durum="gecti";else if(bugun>o.bit)o.durum="gecikti";else if(bugun>=o.bas)o.durum="zamani";else if(sgFark(bugun,o.bas)<=14)o.durum="yaklasiyor";
   onc=o;out.push(o)})});
 var sira={gecikti:0,zamani:1,yaklasiyor:2,planli:3,bekliyor:4,eksik:5,kampanya:6,veteriner:7,yapildi:8,gecti:9,atlandi:10};
 return out.map(function(o,i){o._i=i;return o}).sort(function(x,y){return (sira[x.durum]-sira[y.durum])||((x.bas||"9")<(y.bas||"9")?-1:(x.bas||"9")>(y.bas||"9")?1:0)||x._i-y._i})}
var DAD={yapildi:"Yapıldı",gecikti:"Gecikti",zamani:"Zamanı geldi",yaklasiyor:"Yaklaşıyor",planli:"Planlandı",bekliyor:"Önceki doz bekleniyor",kampanya:"Müdürlük programı",veteriner:"Veteriner hekimle",gecti:"Dönemi geçti (sonraki gebelikte)",eksik:"Tarih gerekli",atlandi:"Uygulanmayacak"};
var IKID="İlk kez aşılanıyorsa çoğu üründe 2. doz gerekir; aralığını prospektüse göre veteriner hekiminiz belirler.";
function ikiNot(o){return o.iki&&o.durum!=="atlandi"&&o.durum!=="gecti"?IKID:""}
function sgPlanMetin(a){var G=window.SG_ASI[a.grup],L=["Aşı takvimi — "+(a.ad||"Hayvan")+" ("+G.ad+")"];
 G.tarih.forEach(function(t){if(a[t])L.push(TAD[t]+": "+sgTr(a[t]))});L.push("");
 sgPlan(a).forEach(function(o){L.push("• "+o.ad+(o.l?" — "+o.l:"")+": "+(o.gec.length?"önceki: "+o.gec.map(sgTr).join(", ")+"; ":"")+(o.durum==="atlandi"?"uygulanmayacak (veteriner kararı)":o.durum==="yapildi"?"yapıldı ("+sgTr(o.yap)+")":o.durum==="bekliyor"?"önceki dozdan "+o.ara[0]+"–"+o.ara[1]+" gün sonra":o.bas?sgTr(o.bas)+(o.bit!==o.bas?" – "+sgTr(o.bit):"")+" ("+DAD[o.durum].toLocaleLowerCase("tr")+")":DAD[o.durum].toLocaleLowerCase("tr"))+(ikiNot(o)?" — "+ikiNot(o):""))});
 L.push("");L.push("Aşının dozu ve veriliş yolu ürüne göre değişir; prospektüse göre, veteriner hekiminizle. Resmî aşıların zamanını il/ilçe tarım müdürlüğü belirler.");return L.join("\n")}

/* ---------- doz hesaplayıcı (saf işlevler) ----------
   d: doz kaydı; kg: canlı ağırlık (1–1500); yog: O ÜRÜNÜN yoğunluğu (mg/ml, isteğe bağlı); pct: susuzluk yüzdesi.
   Döner: [{ad, a, b, br, mlA, mlB, txt, uy:[uyarılar]}] — ağırlık boş/0/aşırıysa ya da kaydın ağırlık aralığı (kgmin–kgmax) dışındaysa boş dizi.
   Katı/toz maddede (kati) ml hesaplanmaz. Olağan dışı sonuç (yoğunluk < 1 mg/ml ya da tek uygulamada 100 ml'den çok) uyarıyla gösterilir. */
var KGMIN=1,KGMAX=1500,YOGMAX=1000,MLCOK=100;
function sgDozNeden(d,kg){if(!d||!(kg>=KGMIN)||kg>KGMAX)return "";
 if(d.kgmax&&kg>d.kgmax)return "Bu ağırlık için hesap yapılmaz: doz "+(d.kgkim||"buzağı")+" içindir (en çok "+d.kgmax+" kg).";
 if(d.kgmin&&kg<d.kgmin)return "Bu ağırlık için hesap yapılmaz: doz "+(d.kgkim||"ergin hayvan")+" içindir (en az "+d.kgmin+" kg).";return ""}
/* yoğunluk kutusu: "100" ya da "100 mg/ml" → 100 mg/ml; "%10" ya da "10%" → 100 mg/ml (%1 = 10 mg/ml). Döner {mg, pct, hata, bos} */
function sgYog(v){var t=String(v==null?"":v).trim(),o={mg:NaN,pct:NaN,hata:false,bos:!t};if(!t)return o;
 var yz=/%/.test(t),n=sgNum(t.replace(/%/g,"").replace(/mg\s*\/\s*ml/i,""));
 if(yz){if(!(n>0)||n>100){o.hata=true;return o}o.pct=n;o.mg=n*10;return o}
 if(!(n>0)||n>YOGMAX){o.hata=true;return o}o.mg=n;return o}
function sgDozHesap(d,kg,yog0,pct){if(!d||!d.h||!(kg>=KGMIN)||kg>KGMAX||!isFinite(kg)||sgDozNeden(d,kg))return [];var V=Array.isArray(d.h)?d.h:[d.h],out=[];
 V.forEach(function(h,hi){var yog=Array.isArray(yog0)?yog0[hi]:yog0,o={ad:h.ad||"",br:h.br,uy:[]};
  if(h.pct){if(!(pct>0)||pct>15)return;o.a=o.b=kg*pct/100;o.txt=sgF(o.a)+" litre"}
  else{o.a=kg*h.a;o.b=kg*h.b;var ar=function(x,y){return x===y?sgF(x):sgF(x)+"–"+sgF(y)};
   if(h.br==="ml"){o.txt=ar(o.a,o.b)+" ml"+(o.a>=1000?" ("+ar(o.a/1000,o.b/1000)+" litre)":"")}
   else if(h.br==="g"){o.txt=ar(o.a,o.b)+" g"}
   else{o.txt=ar(o.a,o.b)+" mg"+(o.a>=1000?" ("+ar(o.a/1000,o.b/1000)+" g)":"");
    if(!d.kati&&yog>0&&isFinite(yog)&&yog<=YOGMAX){o.mlA=o.a/yog;o.mlB=o.b/yog;o.txt+=" → "+ar(o.mlA,o.mlB)+" ml";
     if(yog<1||o.mlB>MLCOK)o.uy.push("Bu sonuç olağan dışı; yoğunluğu ve ağırlığı kontrol edin.");
     if(d.yermax&&o.mlB>d.yermax)o.uy.push("Bir yere en çok "+d.yermax+" ml verilir; miktar birkaç yere bölünür.")}}
   if(h.ek)o.txt=h.ek+" "+o.txt}
  out.push(o)});return out}

/* ---------- belirtiden bul ---------- */
function sgBul(sec,grup){var L=[];if(!sec||!sec.length)return L;
 window.SG_H.forEach(function(h){if(grup&&grup!=="hepsi"&&h.g.indexOf(grup)<0)return;var p=0,es=[];sec.forEach(function(b){var w=h.sg&&h.sg[b];if(w){p+=w;es.push(b)}});if(p>0)L.push({h:h,puan:p,es:es})});
 return L.sort(function(x,y){return y.puan-x.puan||y.es.length-x.es.length||(x.h.n<y.h.n?-1:1)})}

/* ---------- arınma ---------- */
/* r: defter kaydı; süt/et arınma gün sayısı → bitiş tarihi (uygulama günü + gün). Bitiş günü dahil sürer. */
function sgArinma(r,bugun){bugun=bugun||sgBugun();var o={};[["sut","sutG"],["et","etG"]].forEach(function(p){var g=+r[p[1]];if(!(g>0)||!sgD(r.t))return;var bit=sgEk(r.t,g);o[p[0]]={bit:bit,aktif:bugun<=bit,kalan:sgFark(bugun,bit)}});return o}
/* V255 (denetim 08.12.2026): arınma kutusu. "3", "3 gün", "2,5" (→ 3: arınma hep yukarı yuvarlanır), "72 saat" (→ 3 gün); boş → 0.
   Döner {g, hata, yuv}: hata → kaydedilmez ve uyarılır; yuv → küsurat yukarı yuvarlandı (uyarılır). */
function sgArGun(v){var t=String(v==null?"":v).trim().toLocaleLowerCase("tr").replace(/\s+/g," ");if(!t)return {g:0,hata:false,yuv:false};
 var m=/^(\d+(?:[.,]\d+)?) ?(gün|gun|g|saat|sa|s)?\.?$/.exec(t);if(!m)return {g:0,hata:true,yuv:false};
 var n=parseFloat(m[1].replace(",","."));if(m[2]&&m[2].charAt(0)==="s")n=n/24;var g=Math.ceil(n-1e-9);if(!(g>=0)||g>999)return {g:0,hata:true,yuv:false};return {g:g,hata:false,yuv:g!==n}}
function sgAktif(bugun){var L=[];sgSaglam(SS.defter).forEach(function(r){var a=sgArinma(r,bugun);if((a.sut&&a.sut.aktif)||(a.et&&a.et.aktif))L.push({r:r,a:a})});return L}

/* ---------- görünüm ---------- */
var G4=["buzagi","duve","besi","sut"],GAD=window.SG_GRUP;
var U={tab:"asi",asiG:"buzagi",hasG:"hepsi",ara:"",belG:"hepsi",bel:{},defH:"",defD:null,asiF:false,hDuz:null,yapAc:null,gecmis:[],gun:""};
var VET="Bu bilgiler veteriner hekimin yerini tutmaz; teşhis ve tedavi için veteriner hekiminize danışın.";
var KIM={"V":"Veteriner hekim","Ç":"Çiftlikte","V/Ç":"Veteriner hekim ve çiftlik"};
function ul(L){return "<ul>"+(L||[]).map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ul>"}
function chips(ad,sec,L){return '<div class="chs" role="group">'+L.map(function(p){return '<button type="button" class="ch'+(p[0]===sec?" on":"")+'" data-'+ad+'="'+p[0]+'" aria-pressed="'+(p[0]===sec)+'">'+esc(p[1])+"</button>"}).join("")+"</div>"}
var GL=[["hepsi","Hepsi"],["buzagi","Buzağı"],["duve","Düve"],["besi","Besi"],["sut","Süt"]];

/* Aşılar */
function asiSatir(r){return '<div class="as" data-asr="'+r.k+'"><div class="ast"><b>'+esc(r.ad)+'</b><span class="rz '+(r.tur==="resmi"?"re":"is")+'">'+(r.tur==="resmi"?"Resmî program":"İsteğe bağlı")+"</span></div>"
 +'<dl><dt>Ne zaman</dt><dd>'+esc(r.zaman)+"</dd><dt>Tekrar</dt><dd>"+esc(r.tekrar)+"</dd><dt>Neden</dt><dd>"+esc(r.neden)+"</dd>"+(r.not?"<dt>Not</dt><dd>"+esc(r.not)+"</dd>":"")+"</dl></div>"}
/* V255 (denetim 08.12.2026): hayvanın adı ve tarihleri sonradan düzenlenir (düvede beklenen doğum sonradan eklenir, süt ineğinde yeni doğum girilir); "yapıldı" işaretleri korunur.
   Doğum ve besiye giriş tarihi bugünden sonra olamaz. */
function hayvanForm(){var a=U.hDuz!=null?bul(U.hDuz,SS.asi):null,g=U.asiFG||U.asiG,G=window.SG_ASI[g],B=sgBugun();
 return '<form id="sgHF" class="frm" autocomplete="off" novalidate>'+(a?'<h3>Hayvanı düzenle</h3><p class="mu sm">Adı ya da tarihleri değiştirin, eksik tarihi ekleyin. İşaretlediğiniz aşılar silinmez.</p>':"")
  +'<label>Hayvanın adı ya da küpe numarası<input type="text" id="hfAd" maxlength="40" value="'+esc(a?a.ad:"")+'"></label>'
  +'<label>Grup<select id="hfG">'+G4.map(function(k){return '<option value="'+k+'"'+(k===g?" selected":"")+">"+esc(GAD[k])+"</option>"}).join("")+"</select></label>"
  +(g==="buzagi"?'<label>Cinsiyet<select id="hfS"><option value="d">Dişi</option><option value="e"'+(a&&a.sex==="e"?" selected":"")+'>Erkek</option></select></label>':"")
  +G.tarih.map(function(t){return "<label>"+TAD[t]+(g==="duve"&&t==="calv"?" (biliniyorsa)":"")+'<input type="date" id="hf_'+t+'"'+(t==="calv"?"":' max="'+B+'"')+' value="'+esc(a&&a[t]||"")+'"></label>'}).join("")
  +'<div class="bt2"><button type="submit" class="btn">'+(a?"Kaydet":"Takvimi oluştur")+'</button><button type="button" class="btn l" data-hfx="1">Vazgeç</button></div></form>'}
function hayvanKart(a){var P=sgPlan(a),say={};P.forEach(function(o){say[o.durum]=(say[o.durum]||0)+1});
 var oz=[];if(say.gecikti)oz.push('<span class="dr gecikti">'+say.gecikti+" gecikti</span>");if(say.zamani)oz.push('<span class="dr zamani">'+say.zamani+" zamanı geldi</span>");if(say.yaklasiyor)oz.push('<span class="dr yaklasiyor">'+say.yaklasiyor+" yaklaşıyor</span>");if(!oz.length)oz.push('<span class="dr planli">'+(say.yapildi||0)+" yapıldı</span>");
 var G=window.SG_ASI[a.grup];
 return '<details class="hk" data-hid="'+a.id+'"'+(U.acik===a.id?" open":"")+'><summary><b>'+esc(a.ad||"Hayvan")+'</b> <span class="mu">'+esc(G.ad)+"</span><span class=\"ozs\">"+oz.join(" ")+"</span></summary>"
  +'<p class="mu sm">'+G.tarih.filter(function(t){return a[t]}).map(function(t){return TAD[t]+": "+sgTr(a[t])}).join(" · ")+"</p>"
  +P.map(function(o){var tar=o.durum==="yapildi"?sgTr(o.yap):o.bas?(sgTr(o.bas)+(o.bit!==o.bas?" – "+sgTr(o.bit):"")):o.durum==="eksik"?(o.eksik?o.eksik+" girilmedi":"Önceki doza göre"):o.tur==="resmi"?"Tarihi müdürlük belirler":"Zamanını veteriner hekiminizle belirleyin";
   if(o.durum==="bekliyor")tar="önceki dozdan "+o.ara[0]+"–"+o.ara[1]+" gün sonra";if(o.durum==="atlandi")tar="veteriner kararıyla";var yk=a.id+"|"+o.key;
   var ek=(ikiNot(o)?'<div class="mu sm">'+IKID+"</div>":"")+(o.gec.length?'<div class="mu sm">Önceki uygulamalar: '+esc(o.gec.map(sgTr).join(", "))+"</div>":"")
    +(o.yap&&o.tkr?'<button type="button" class="lk" data-yeni="'+yk+'">Yeni kampanya / yıl için yeniden işaretle</button>':"")
    +(!o.yap&&o.tur!=="resmi"&&o.key.slice(-2)===":0"?'<button type="button" class="lk" data-atla="'+a.id+"|"+o.k+'">'+(o.durum==="atlandi"?"Yeniden takvime al":"Bu aşı uygulanmayacak")+"</button>":"");
   return '<div class="pr" data-pk="'+o.key+'"><div class="pt"><b>'+esc(o.ad)+"</b>"+(o.l?'<span class="mu"> — '+esc(o.l)+"</span>":"")+'<div class="pd"><span class="dr '+o.durum+'">'+DAD[o.durum]+'</span> <span class="nw">'+esc(tar)+"</span></div>"+ek+"</div>"
    +(o.durum==="atlandi"?"":'<button type="button" class="btn kb'+(o.yap?" l":"")+'" data-yap="'+yk+'">'+(o.yap?"Geri al":"Yapıldı")+"</button>")+"</div>"
    /* V255: aşının yapıldığı gün seçilir (bugün ya da geçmiş); rapel bu günden hesaplanır */
    +(U.yapAc===yk?'<div class="yt" id="sgYT"><label>Aşının yapıldığı gün<input type="date" id="ytT" max="'+sgBugun()+'" value="'+sgBugun()+'"></label><div class="bt2"><button type="button" class="btn" data-ytk="'+yk+'">Kaydet</button><button type="button" class="btn l" data-ytx="1">Vazgeç</button></div></div>':"")}).join("")
  +'<button type="button" class="btn l" data-hduz="'+a.id+'">Adı ve tarihleri düzenle</button><div class="bt2"><button type="button" class="btn l" data-hpay="'+a.id+'">Takvimi paylaş</button><button type="button" class="btn l bad" data-hsil="'+a.id+'">Hayvanı sil</button></div></details>'}
function asiCiz(){var g=U.asiG,G=window.SG_ASI[g],R=G.satir.filter(function(r){return r.tur==="resmi"}),I=G.satir.filter(function(r){return r.tur!=="resmi"});
 $("t-asi").innerHTML='<h2>Aşı programları</h2>'+chips("asig",g,G4.map(function(k){return [k,GAD[k]==="Süt hayvanı"?"Süt":GAD[k]]}))
  +'<div class="kt"><h3>'+esc(G.ad)+' <span class="mu">'+esc(G.alt)+"</span></h3><p>"+esc(G.acik)+"</p></div>"
  +(G.alim?'<details class="dt kt" open><summary>Besiye alım ve karantina programı</summary><ol>'+G.alim.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ol></details>":"")
  +'<h3 class="oh">Resmî program (Tarım ve Orman Bakanlığı)</h3><p class="mu sm">Zamanını ve uygulamayı il/ilçe tarım müdürlüğü belirler; yıla ve bölgeye göre değişebilir.</p>'+R.map(asiSatir).join("")
  +'<h3 class="oh">İsteğe bağlı (işletme) aşıları</h3><p class="mu sm">Hangilerinin gerektiğine sürünüzü tanıyan veteriner hekiminiz karar verir. Aşının dozu ve veriliş yolu: prospektüse göre, veteriner hekiminizle.</p>'+I.map(asiSatir).join("")
  +'<details class="dt kt" id="sgKural"><summary>Aşı uygulama kuralları</summary>'+ul(window.SG_ASI_KURAL)+"</details>"
  +'<h2 id="sgKT">Kişisel aşı takvimi</h2><p class="mu sm">Hayvanın tarihini girin; aşı günleri hesaplansın. Yapılan aşıyı işaretleyin.</p>'
  +(U.asiF?hayvanForm():'<button type="button" class="btn" data-hfa="1">Hayvan ekle</button>')
  +'<div id="sgHL">'+(sgSaglam(SS.asi,1).length?sgSaglam(SS.asi,1).map(hayvanKart).join(""):'<p class="mu">Henüz hayvan eklenmedi.</p>')+"</div>"
  +'<p class="vu">'+VET+"</p>";fIlk()}

/* Hastalıklar */
function norm(s){return String(s||"").toLocaleLowerCase("tr").replace(/[çğıöşüâî]/g,function(c){return {"ç":"c","ğ":"g","ı":"i","ö":"o","ş":"s","ü":"u","â":"a","î":"i"}[c]})} /* Türkçe harfsiz yazım da bulunur ("sut hummasi"; denetim 08.12.2026) */
function dzMg(d){return !!d.h&&!d.kati&&(Array.isArray(d.h)?d.h:[d.h]).some(function(h){return h.br==="mg"})}
function dozKutu(k){var L=(window.SG_DZ[k]||[]).map(function(id){return window.SG_DOZ[id]}).filter(Boolean);if(!L.length)return "";var HL=L.filter(function(d){return d.h}),pct=HL.some(function(d){return !Array.isArray(d.h)&&d.h.pct});
 return '<div class="dz" data-dzk="'+k+'"><h4>Doz bilgisi</h4><p class="dzu">'+esc(window.SG_DOZ_UYARI)+"</p>"
  +L.map(function(d){return '<div class="dzi" data-doz="'+d.id+'"><div class="dzg">'+esc(d.grup)+"</div><b>"+esc(d.etken)+"</b><dl><dt>Doz</dt><dd>"+esc(d.doz)+"</dd><dt>Yol</dt><dd>"+esc(d.yol)+"</dd><dt>Sıklık</dt><dd>"+esc(d.siklik)+"</dd><dt>Süre</dt><dd>"+esc(d.sure)+"</dd>"+(d.kisit?"<dt>Kimde</dt><dd>"+esc(d.kisit)+"</dd>":"")+(d.not?"<dt>Not</dt><dd>"+esc(d.not)+"</dd>":"")+"</dl>"
   +'<small class="dzk">Kaynak: <a href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">MSD Veterinary Manual</a> · doğrulama '+sgTr(d.tarih)+"</small></div>"}).join("")
  +(HL.length?'<div class="dzh"><b>Doz hesaplayıcı</b><label>Canlı ağırlık (kg)<input type="text" inputmode="decimal" data-dzkg="'+k+'" maxlength="7" placeholder="örnek: 450"></label>'
   +(pct?'<label>Susuzluk derecesi (%)<select data-dzpct="'+k+'"><option value="6">%6 — hafif (gözler hafif çökük)</option><option value="8" selected>%8 — orta (gözler çökük, deri geç düzelir)</option><option value="10">%10 — ağır (yatıyor, ağız kuru-soğuk)</option><option value="12">%12 — çok ağır</option></select></label>':"")
   +'<div class="dzo" data-dzout="'+k+'" role="status"><span class="mu">Ağırlığı yazınca toplam miktar hesaplanır.</span></div>'
   /* her ilacın kendi satırı ve KENDİ yoğunluk kutusu: bir ürünün yoğunluğu başka ilacın ml hesabına karışmaz */
   +HL.map(function(d){return '<div class="dzr" data-dzr="'+k+"|"+d.id+'"><b>'+esc(d.etken)+'</b><div class="dzs" data-dzo="'+k+"|"+d.id+'"></div>'
     +(dzMg(d)&&d.ayri&&Array.isArray(d.h)?d.h.map(function(h,i){return h.br==="mg"?'<label>«'+esc(h.ad)+'» ürününün yoğunluğu (mg/ml ya da %) — isteğe bağlı, prospektüsten<input type="text" inputmode="decimal" data-dzyog="'+k+"|"+d.id+(i?"|"+i:"")+'" maxlength="12" placeholder="örnek: 100 ya da %10"></label>':""}).join("")+'<small class="mu">Bu ilacın ürünleri farklı yoğunluktadır; her ürünün yoğunluğu ayrı yazılır.</small>':dzMg(d)?'<label>Bu ürünün yoğunluğu (mg/ml ya da %) — isteğe bağlı, prospektüsten<input type="text" inputmode="decimal" data-dzyog="'+k+"|"+d.id+'" maxlength="12" placeholder="örnek: 100 ya da %10"></label>':d.kati?'<small class="mu">Katı (toz) madde: tartıyla ölçülür, ml hesaplanmaz.</small>':"")+"</div>"}).join("")
   +(HL.some(dzMg)?'<p class="mu sm">Yoğunluk her ilaç için ayrı yazılır; ml sonucu yalnız o ürün için geçerlidir. Etikette yüzde yazıyorsa: %10 = 100 mg/ml (%1 = 10 mg/ml).</p>':"")
   +'<p class="mu sm">Hesap yalnız yukarıdaki sayıların çarpımıdır; uygulanacak miktarı veteriner hekim belirler.</p></div>':"")
  +"</div>"}
function dozYaz(k){k=String(k).split("|")[0];var kgEl=document.querySelector('[data-dzkg="'+k+'"]'),out=document.querySelector('[data-dzout="'+k+'"]');if(!kgEl||!out)return;
 var pEl=document.querySelector('[data-dzpct="'+k+'"]'),kg=sgNum(kgEl.value),pct=pEl?sgNum(pEl.value):NaN,bos=!String(kgEl.value).trim(),gec=!bos&&kg>=KGMIN&&kg<=KGMAX;
 out.innerHTML=bos?'<span class="mu">Ağırlığı yazınca toplam miktar hesaplanır.</span>':!gec?'<span class="wa">Ağırlığı kilogram olarak yazın ('+KGMIN+"–"+KGMAX+").</span>":"<div>"+esc(String(Math.round(kg*10)/10).replace(".",","))+" kg için:</div>";
 (window.SG_DZ[k]||[]).forEach(function(id){var d=window.SG_DOZ[id],el=document.querySelector('[data-dzo="'+k+"|"+id+'"]');if(!d||!d.h||!el)return;if(!gec){el.innerHTML="";return}
  var yEl=document.querySelector('[data-dzyog="'+k+"|"+id+'"]'),Y=sgYog(yEl?yEl.value:""),nd=sgDozNeden(d,kg),YM=Y.mg;
  if(d.ayri&&Array.isArray(d.h)){YM=d.h.map(function(h,i){var e=i?document.querySelector('[data-dzyog="'+k+"|"+id+"|"+i+'"]'):yEl,y=sgYog(e?e.value:"");if(y.hata)Y={hata:true};return y.mg});if(!Y.hata)Y={}}
  if(nd){el.innerHTML='<span class="wa">'+esc(nd)+"</span>";return}
  var R=sgDozHesap(d,kg,YM,pct),uy=[];
  var H=R.map(function(o){o.uy.forEach(function(u){if(uy.indexOf(u)<0)uy.push(u)});return "<li>"+(o.ad?esc(o.ad)+": ":"")+esc(o.txt)+"</li>"});
  el.innerHTML=(H.length?"<ul>"+H.join("")+"</ul>":"")
   +(Y.hata?'<span class="wa">Yoğunluğu mg/ml olarak (örnek: 100) ya da yüzde olarak (örnek: %10) yazın; ml hesaplanmadı.</span>':Y.pct>0?'<small class="mu">%'+esc(sgF(Y.pct))+" = "+esc(sgF(Y.mg))+" mg/ml olarak hesaplandı.</small>":"")
   +uy.map(function(u){return '<span class="wa">'+esc(u)+"</span>"}).join("")})}
function sgKart(h){var dz=dozKutu(h.k);
 return (h.ih?'<p class="ihb"><b>İhbarı mecburi hastalık.</b> Şüphe durumunda il/ilçe tarım müdürlüğüne ya da veteriner hekime haber verin.</p>':"")
  +"<h4>Nedir?</h4><p>"+esc(h.nd)+"</p><h4>Nedenleri</h4>"+ul(h.ne)
  +"<h4>Belirtileri</h4><h5>Erken dönem</h5>"+ul(h.be)+"<h5>İlerlemiş dönem</h5>"+ul(h.bi)
  +"<h4>Nasıl anlaşılır?</h4><h5>Çiftlikte</h5>"+ul(h.tc)+(h.k!=="kuduz"&&h.sg&&(h.sg.salya||h.sg.sinir)?'<p class="zo kdz"><b>Dikkat:</b> '+esc(window.SG_KUDUZ_UYARI)+"</p>":"")+"<h5>Veteriner hekimin testleri</h5>"+ul(h.tv)
  +"<h4>Tedavi süreci</h4><ol>"+(h.su||[]).map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ol>"
  +"<h4>Tedavi yöntemleri</h4>"+(h.yo||[]).map(function(y){return '<div class="ty"><b>'+esc(y[0])+'</b> <span class="rz is">'+esc(KIM[y[1]]||y[1])+"</span><div>"+esc(y[2])+"</div>"+(y[3]?'<ul class="tyl">'+y[3].map(function(m){return "<li>"+esc(m)+"</li>"}).join("")+"</ul>":"")+"</div>"}).join("")
  +(dz||'<p class="mu sm">Doz için veteriner hekiminize ve ürünün prospektüsüne bakın.</p>')
  +"<h4>Korunma</h4>"+ul(h.ko)+(h.ye?"<h4>Yemle ilişkisi</h4><p>"+esc(h.ye)+"</p>":"")
  +'<h4 class="bad">Acil işaretler — hemen veteriner hekimi arayın</h4>'+ul(h.ac)
  +(h.zo?'<p class="zo"><b>İnsan sağlığı:</b> '+esc(h.zo)+"</p>":"")
  +'<p class="ar"><b>Süt ve et arınma süresi:</b> '+esc(h.ar||"İlaç kullanıldıysa sütü satmadan ve hayvanı kesime göndermeden önce ürünün prospektüsündeki arınma süresine uyun; tarihi Sağlık defterine yazın.")+"</p>"
  +'<p class="ks">Kaynak: '+esc(h.s)+'</p><p class="vu">'+VET+"</p>"}
/* V270: arama kartın bütün yazılarına bakar (nedenler, testler, tedavi başlıkları, aşı adları); kelimeler ayrı ayrı aranır */
var HM={};function hasMetin(h){if(HM[h.k])return HM[h.k];var p=[];(function g(x,d){if(typeof x==="string")p.push(x);else if(x&&typeof x==="object"&&d<5)Object.keys(x).forEach(function(k){if(k!=="k"&&k!=="g"&&k!=="s")g(x[k],d+1)})})(h,0);return HM[h.k]=norm(p.join(" "))}
function hasListe(){var a=norm(U.ara).trim(),L=window.SG_H.filter(function(h){if(U.hasG!=="hepsi"&&h.g.indexOf(U.hasG)<0)return false;if(!a)return true;var m=hasMetin(h);return a.split(/\s+/).every(function(w){return m.indexOf(w)>=0||m.replace(/[. ]/g,"").indexOf(w.replace(/\./g,""))>=0})});
 if(!a)return L;/* adı uyanlar üstte */var ad=function(h){return norm(h.n).indexOf(a)>=0?0:1};return L.map(function(h,i){return [h,i]}).sort(function(x,y){return ad(x[0])-ad(y[0])||x[1]-y[1]}).map(function(x){return x[0]})}
function hasCiz(){var L=hasListe();
 $("sgHasL").innerHTML='<p class="mu sm" id="sgHasN">'+L.length+" hastalık</p>"+(L.length?L.map(function(h){return '<details class="hc" data-hk="'+h.k+'"><summary><span class="hn">'+esc(h.n)+"</span>"+(h.ih?'<span class="rz ih">İhbarı mecburi</span>':"")+'<span class="hg">'+(h.g.length===4?"Tüm gruplar":G4.filter(function(g){return h.g.indexOf(g)>=0}).map(function(g){return GAD[g]==="Süt hayvanı"?"Süt":GAD[g]}).join(" · "))+'</span></summary><div class="hb" data-hb="'+h.k+'"></div></details>'}).join(""):'<p class="mu">Aramanıza uyan hastalık bulunamadı.</p>')}
function hasTam(){$("t-has").innerHTML='<h2>Hastalıklar</h2>'+chips("hasg",U.hasG,GL)+'<label class="sr">Hastalık ara<input type="search" id="sgAra" placeholder="örnek: ishal, topallık, şap" value="'+esc(U.ara)+'"></label><div id="sgHasL"></div><p class="vu">'+VET+"</p>";hasCiz()}
function kartAc(el){var k=el.getAttribute("data-hk"),b=el.querySelector("[data-hb]");if(b&&!b.innerHTML){var h=window.SG_H.filter(function(x){return x.k===k})[0];if(h)b.innerHTML=sgKart(h)}}
function sgAc(k){U.hasG="hepsi";U.ara="";sgTab("has");var el=document.querySelector('[data-hk="'+k+'"]');if(!el)return;el.open=true;kartAc(el);try{el.scrollIntoView({block:"start"})}catch(e){}}

/* Belirtiden bul */
function belCiz(){var sec=Object.keys(U.bel).filter(function(k){return U.bel[k]}),L=sgBul(sec,U.belG),ust=L.length?L[0].puan:0;
 $("t-bel").innerHTML='<h2>Belirtiden bul</h2><p class="uy"><b>Bu bir teşhis değildir.</b> Gördüğünüz belirtileri işaretleyin; en çok uyan hastalıklar sıralanır. Kesin teşhisi veteriner hekim koyar.</p>'
  +'<h3 class="oh">Hayvan grubu</h3>'+chips("belg",U.belG,GL)+'<h3 class="oh">Belirtiler</h3><div class="chs bl">'+Object.keys(window.SG_B).map(function(k){return '<button type="button" class="ch'+(U.bel[k]?" on":"")+'" data-bel="'+k+'" aria-pressed="'+!!U.bel[k]+'">'+esc(window.SG_B[k])+"</button>"}).join("")+"</div>"
  +(sec.length?'<button type="button" class="btn l" data-belx="1">Seçimi temizle</button>':"")
  +'<h3 class="oh" id="sgBelH">Olası hastalıklar</h3><div id="sgBelS">'+(!sec.length?'<p class="mu">Belirti işaretleyince sonuçlar burada görünür.</p>':!L.length?'<p class="mu">Bu belirtilere uyan kayıt bulunamadı. Veteriner hekiminize danışın.</p>':
   (L.length>12?'<p class="mu sm" id="sgBelC">'+L.length+" hastalık uyuyor; en olası 12 tanesi gösteriliyor. Daha çok belirti işaretlerseniz liste daralır.</p>":"")+L.slice(0,12).map(function(x){var y=Math.round(100*x.puan/ust);return '<button type="button" class="bs" data-ac="'+x.h.k+'"><span class="bn">'+esc(x.h.n)+(x.h.ih?' <span class="rz ih">İhbarı mecburi</span>':"")+'</span><span class="bb"><i style="width:'+y+'%"></i></span><span class="mu sm">'+(sec.length>1?sec.length+" belirtiden "+x.es.length+" tanesi uyuyor: ":"")+esc(x.es.map(function(b){return window.SG_B[b].split(",")[0].split(" (")[0].toLocaleLowerCase("tr")}).join(", "))+"</span></button>"}).join(""))
  +"</div>"+'<p class="vu">'+VET+"</p>"}

/* Acil */
function acilCiz(){var N=window.SG_NORMAL;
 $("t-acil").innerHTML='<h2>Acil durumlar</h2><div class="acg"><b>Şu durumlarda beklemeyin, hemen veteriner hekimi arayın:</b>'+ul(window.SG_ACIL_GENEL)+"</div>"
  +window.SG_ACIL.map(function(a){return '<details class="hc ac" data-ack="'+a.k+'"><summary><span class="hn">'+esc(a.ad)+"</span></summary><div class=\"hb\"><p>"+esc(a.ne)+'</p><h4 class="ok">Yapın</h4>'+ul(a.yap)+'<h4 class="bad">Yapmayın</h4>'+ul(a.yapma)+'<button type="button" class="btn l" data-ac="'+a.kart+'">Hastalık kartını aç</button></div></details>'}).join("")
  +'<h2>Normal değerler (sağlıklı sığır)</h2><div class="ox"><table class="c nt"><thead><tr><th>Ölçüm</th><th>Ergin sığır</th><th>Buzağı</th></tr></thead><tbody>'+N.satir.map(function(r){return "<tr><td><b>"+esc(r[0])+"</b></td><td>"+esc(r[1])+"</td><td>"+esc(r[2])+"</td></tr>"}).join("")+"</tbody></table></div>"
  +'<p class="mu sm">'+esc(N.not)+' Ergin sığır değerleri: <a href="'+esc(N.url[0])+'" target="_blank" rel="noopener noreferrer">MSD Veterinary Manual</a>.</p><p class="vu">'+VET+"</p>"}

/* Defter */
function bantCiz(){var L=sgAktif(),el=$("sgBant");if(!L.length){el.innerHTML="";el.hidden=true;return}el.hidden=false;
 /* V270: hayvan başına tek satır (en geç biten tarih); üçten fazlası açılır listede */
 var H={},S=[];L.forEach(function(x){var ad=x.r.hayvan||"Hayvan",an=ad.toLocaleLowerCase("tr"),o=H[an];if(!o){o=H[an]={ad:ad,sut:"",et:""};S.push(o)}if(x.a.sut&&x.a.sut.aktif&&x.a.sut.bit>o.sut)o.sut=x.a.sut.bit;if(x.a.et&&x.a.et.aktif&&x.a.et.bit>o.et)o.et=x.a.et.bit});
 var sat=function(o){var p=[];if(o.sut)p.push("sütü satmayın ("+sgTr(o.sut)+" dahil)");if(o.et)p.push("kesime göndermeyin ("+sgTr(o.et)+" dahil)");return "<div><b>"+esc(o.ad)+":</b> "+p.join("; ")+"</div>"};
 el.innerHTML="<b>Arınma sürüyor"+(S.length>1?" ("+S.length+" hayvan)":"")+"</b>"+S.slice(0,3).map(sat).join("")+(S.length>3?'<details class="bnd"><summary>'+(S.length-3)+" hayvan daha</summary>"+S.slice(3).map(sat).join("")+"</details>":"")}
function defForm(r){r=r||{t:sgBugun()};var inp=function(id,et,v,ek){return "<label>"+et+'<input id="'+id+'" value="'+esc(v==null?"":v)+'" '+(ek||'type="text" maxlength="200"')+"></label>"};
 return '<form id="sgDF" class="frm" autocomplete="off" novalidate>'+inp("dfT","Tarih (birkaç gün süren tedavide SON uygulama günü; arınma süresi bu günden sayılır)",r.t,'type="date" max="'+sgBugun()+'"')+inp("dfH","Hayvan (ad ya da küpe numarası)",r.hayvan,'type="text" maxlength="40"')+inp("dfS","Sorun / hastalık",r.sorun)+inp("dfU","Yapılan uygulama (ilaç, işlem)",r.uyg)+inp("dfK","Kim uyguladı",r.kim,'type="text" maxlength="60"')
  +'<div class="g2">'+inp("dfSG","Süt arınma (gün)",r.sutG||"",'type="text" inputmode="decimal" maxlength="12"')+inp("dfEG","Et arınma (gün)",r.etG||"",'type="text" inputmode="decimal" maxlength="12"')+"</div>"
  +'<p class="mu sm">Arınma gün sayısını ürünün prospektüsünden ya da veteriner hekiminizden öğrenin; bitiş tarihi hesaplanır. Prospektüste saat yazıyorsa "72 saat" diye yazabilirsiniz; küsuratlı süre bir üst güne yuvarlanır.</p>'+inp("dfN","Not",r.not)
  +'<div class="bt2"><button type="submit" class="btn">'+(r.id?"Değişikliği kaydet":"Deftere yaz")+'</button><button type="button" class="btn l" data-dfx="1">Vazgeç</button></div></form>'}
function defSatir(r){var a=sgArinma(r),ar=[];if(a.sut)ar.push('<span class="dr '+(a.sut.aktif?"gecikti":"yapildi")+'">Süt: '+sgTr(a.sut.bit)+(a.sut.aktif?" dahil satmayın":" bitti")+"</span>");if(a.et)ar.push('<span class="dr '+(a.et.aktif?"gecikti":"yapildi")+'">Et: '+sgTr(a.et.bit)+(a.et.aktif?" dahil kesmeyin":" bitti")+"</span>");
 return '<div class="df" data-did="'+r.id+'"><div class="dft"><b>'+esc(sgTr(r.t))+"</b> · <b>"+esc(r.hayvan||"—")+"</b></div>"+(r.sorun?"<div>"+esc(r.sorun)+"</div>":"")+(r.uyg?'<div><span class="mu">Uygulama:</span> '+esc(r.uyg)+"</div>":"")+(r.kim?'<div><span class="mu">Uygulayan:</span> '+esc(r.kim)+"</div>":"")+(ar.length?'<div class="dfa">'+ar.join(" ")+"</div>":"")+(r.not?'<div class="mu">'+esc(r.not)+"</div>":"")
  +'<div class="bt2"><button type="button" class="btn l kb" data-ddz="'+r.id+'">Düzenle</button><button type="button" class="btn l kb bad" data-dsil="'+r.id+'">Sil</button></div></div>'}
function dfAn(x){return String(x||"").toLocaleLowerCase("tr")}
function defListe(){return sgSaglam(SS.defter).filter(function(r){return !U.defH||dfAn(r.hayvan)===dfAn(U.defH)}).sort(function(x,y){return x.t<y.t?1:x.t>y.t?-1:y.id-x.id})}
function sgDefMetin(L){var S=["Sağlık defteri"+(U.defH?" — "+U.defH:"")];(L||defListe()).forEach(function(r){var a=sgArinma(r),p=[sgTr(r.t)+" · "+(r.hayvan||"—")];if(r.sorun)p.push("Sorun: "+r.sorun);if(r.uyg)p.push("Uygulama: "+r.uyg);if(r.kim)p.push("Uygulayan: "+r.kim);if(a.sut)p.push("Süt arınma bitişi: "+sgTr(a.sut.bit));if(a.et)p.push("Et arınma bitişi: "+sgTr(a.et.bit));if(r.not)p.push("Not: "+r.not);S.push("");S.push(p.join("\n"))});return S.join("\n")}
function defCiz(){var H={},L;sgSaglam(SS.defter).forEach(function(r){if(r.hayvan&&!H[dfAn(r.hayvan)])H[dfAn(r.hayvan)]=r.hayvan});var hs=Object.keys(H).map(function(k){return H[k]}).sort(function(a,b){return a.localeCompare(b,"tr")});if(U.defH&&!H[dfAn(U.defH)])U.defH="";else if(U.defH)U.defH=H[dfAn(U.defH)];L=defListe();
 var duz=U.defD!=null?SS.defter.filter(function(r){return r&&r.id===U.defD})[0]:null;
 $("t-def").innerHTML='<h2>Sağlık defteri</h2><p class="mu sm">Yapılan her tedaviyi yazın. Arınma gün sayısını girerseniz sütün satılabileceği ve hayvanın kesilebileceği tarih hesaplanır.</p>'
  +(U.defD!=null?defForm(duz):'<button type="button" class="btn" data-dfa="1">Yeni kayıt</button>')
  +(hs.length>1?'<label class="sr">Hayvana göre süz<select id="sgDefH"><option value="">Tüm hayvanlar</option>'+hs.map(function(h){return '<option value="'+esc(h)+'"'+(h===U.defH?" selected":"")+">"+esc(h)+"</option>"}).join("")+"</select></label>":"")
  +'<div id="sgDL">'+(L.length?L.map(defSatir).join(""):'<p class="mu">Henüz kayıt yok.</p>')+"</div>"
  +(L.length?'<button type="button" class="btn l" data-dpay="1">Defteri paylaş</button>':"")+'<p class="vu">'+VET+"</p>";bantCiz();fIlk()}

/* Anatomi ve Sözlük (V241) */
var AN=window.SG_AN||[],SOZ=window.SG_SOZ||[];
function anBul(k){return AN.filter(function(p){return p.k===k})[0]}
/* Bağlantı başlığında adı geçen organ(lar)a gitme düğmeleri (V287) */
var ANKW=[["işkembe","iskembe"],["börkenek","borkenek"],["kırkbayır","kirkbayir"],["şirden","sirden"],["karaciğer","karaciger"],["akciğer","solunum"],["kalp","kalp"],["böbrek","bobrek"],["bağırsak","bagirsak"],["meme","meme"],["göz","goz"],["beyin","beyin"],["rahim","ureme"],["yumurtalık","ureme"],["tırnak","ayak"],["göbek","gobek"],["eklem","eklem"],["üreme","ureme"]];
function anKisa(k){var p=anBul(k);return p?p.ad.split("(")[0].trim():""}
function anbgCips(baslik,self){var lo=String(baslik).toLocaleLowerCase("tr").replace(/ön göz\S*/g,""),gor={},out=[];ANKW.forEach(function(kw){if(kw[1]!==self&&lo.indexOf(kw[0])>=0&&!gor[kw[1]]&&anBul(kw[1])){gor[kw[1]]=1;out.push('<button type="button" class="ch anbgc" data-ank="'+kw[1]+'">'+esc(anKisa(kw[1]))+" ›</button>")}});return out.length?'<div class="anbgl">'+out.join("")+"</div>":""}
/* Gerçekçi resim + kenarda numara, hedefe ince çizgi/ok (V288b, kullanıcı isteği: numara resmin üstünde değil, dışında; ok çıksın).
   SG_ANIM[key]: parça sırasıyla [x%,y%] (resim alanının içinde) ya da görünmüyorsa null. Resim kenardaki G%'lik boşluğa göre içe alınır. */
function anImgMk(key){var im=(window.SG_ANIM||{})[key];if(!im)return "";
 var G=7,sd={L:[],R:[]};im.forEach(function(c,i){if(c)sd[c[0]<50?"L":"R"].push({n:i+1,tx:c[0],ty:c[1]})});
 var lines="",dots="",labs="";
 ["L","R"].forEach(function(s){var ar=sd[s].sort(function(a,b){return a.ty-b.ty}),N=ar.length;
  ar.forEach(function(p,j){
   var ly=N<2?50:8+84*j/(N-1),lx=s==="L"?3.4:96.6,anx=s==="L"?6.6:93.4,
       ax=(G+p.tx*(100-2*G)/100),ay=p.ty,id=key+"|"+p.n;
   lines+='<line data-mk="'+id+'" x1="'+anx+'" y1="'+ly.toFixed(1)+'" x2="'+ax.toFixed(1)+'" y2="'+ay.toFixed(1)+'"/>';
   dots+='<span class="anmkd" data-mk="'+id+'" style="left:'+ax.toFixed(1)+'%;top:'+ay.toFixed(1)+'%"></span>';
   labs+='<button type="button" class="anmk" data-mk="'+id+'" style="left:'+lx+'%;top:'+ly.toFixed(1)+'%" aria-label="'+p.n+'. parça">'+p.n+"</button>"})});
 return '<svg class="anlns" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+lines+"</svg>"+dots+labs}
/* Anatomi kitabı (V314): SG_KITAP[key] = latin, giris, olcu, bolum, parca (SG_AN3.parca ile aynı sıra), kaynak */
function kt(k){return (window.SG_KITAP||{})[k]}
function ktParca(k,i){var x=kt(k)&&kt(k).parca[i];if(!x)return "";return [["Yeri",x.y],["Yapısı",x.s],["Görevi",x.g],["Çiftlikte",x.c]].map(function(z){return z[1]?'<p class="ktp"><b>'+z[0]+":</b> "+esc(z[1])+"</p>":""}).join("")}
function ktLat(x){return x?' <i class="lat" lang="la">'+esc(x)+"</i>":""}
function ktIc(k){var K=kt(k);if(!K)return "";var L=[["ktOlcu","Ölçüler ve sayılar"],["ktResim","Resim ve numaralı parçalar"],["ktBag","Bağlı olduğu organlar"],["ktKitap","Kitap: "+K.bolum.length+" bölüm, ayrıntılı anlatım"]];
 return '<nav class="ktic" aria-label="Bu bölümde"><b>Bu bölümde</b>'+L.map(function(x){return '<button type="button" data-kt="'+x[0]+'">'+x[1]+"</button>"}).join("")+"</nav>"}
function ktOlcu(k){var K=kt(k);return K?'<h4 id="ktOlcu">Ölçüler ve sayılar</h4><table class="kto"><tbody>'+K.olcu.map(function(x){return "<tr><th scope=\"row\">"+esc(x[0])+"</th><td>"+esc(x[1])+"</td></tr>"}).join("")+'</tbody></table><p class="mu sm">Değerler ırka, yaşa ve hayvana göre değişir.</p>':""}
function ktBolum(k){var K=kt(k);return K?'<h3 class="ktbas" id="ktKitap">Kitap: '+esc(anKisa(k))+'</h3><p class="mu sm">Başlığa dokununca bölüm açılır. Altı noktalı kelimelere dokununca sözlük açıklaması çıkar.</p>'+K.bolum.map(function(b,i){return '<details class="ktb" id="ktB'+i+'"><summary>'+(i+1)+". "+esc(b.b)+"</summary>"+b.p.map(function(x){return "<p>"+esc(x)+"</p>"}).join("")+(i<K.bolum.length-1?'<button type="button" class="ch" data-kt="ktB'+(i+1)+'">Sonraki: '+esc(K.bolum[i+1].b)+" ›</button>":"")+"</details>"}).join("")+'<details class="ktb"><summary>Kaynaklar</summary><ul>'+K.kaynak.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ul></details>":""}
function ktGit(id){var e=$(id);if(!e)return;if(e.tagName==="DETAILS")e.open=true;try{e.scrollIntoView({block:"start",behavior:"smooth"})}catch(x){}}
function anMkSec(key,n){var d3=(window.SG_AN3||{})[key];if(!d3)return;var x=d3.parca[n-1];
 [].forEach.call(document.querySelectorAll('.anfr[data-anfr="'+key+'"] [data-mk]'),function(b){b.classList.toggle("sec",b.getAttribute("data-mk")===key+"|"+n)});
 var html=x?"<b>"+(((window.SG_ANIM||{})[key]||[])[n-1]===null?"":n+". ")+esc(x[0])+"</b>"+ktLat((kt(key)&&kt(key).parca[n-1]||{}).l)+"<p>"+esc(x[1])+"</p>"+ktParca(key,n-1):"";if(!html)return;
 var a=$("anmkb-"+key);if(a)a.innerHTML=html;var b=$("anFmkb");if(b)b.innerHTML=html}
/* Bağlantı haritası (V312): organ ortada, bağlı organlar resimleriyle iki yanda; ok ne gidip geldiğini gösterir. Veri: SG_ABAG */
var ABT={yol:"Yem ve sıvı yolu",kan:"Kan",sinir:"Sinir ve hormon",komsu:"Yan yana duruyor"},ABS={yol:0,kan:1,sinir:2,komsu:3},MIDE4=["iskembe","borkenek","kirkbayir","sirden"];
function abListe(k){return (window.SG_ABAG||[]).filter(function(x){return (x[0]===k||x[1]===k)&&anBul(x[0])&&anBul(x[1])}).map(function(x){var ilk=x[0]===k;return {k:ilk?x[1]:x[0],t:x[2],y:x[3]==="="?"iki":x[3]==="-"?"yok":ilk?"git":"gel",kisa:x[4],uzun:x[5]}}).sort(function(a,b){return ABS[a.t]-ABS[b.t]})}
function abHarita(k){var L=abListe(k);if(!L.length)return "";
 var R=Math.ceil(L.length/2),SH=128,H=Math.max(R*SH,150),cy=H/2,yol="",dug="",top0=(H-R*SH)/2;
 L.forEach(function(b,i){var sol=i%2===0,r=Math.floor(i/2),y=top0+r*SH+28,n=R,ey=cy+(n<2?0:(r-(n-1)/2)*Math.min(12,70/(n-1))),x1=sol?85:255,x2=sol?113:227,m=sol?107:233;
  yol+='<path class="ab-'+b.t+'" data-ab="'+k+"|"+i+'" d="M'+x1+" "+y.toFixed(1)+"C"+m+" "+y.toFixed(1)+" "+m+" "+ey.toFixed(1)+" "+x2+" "+ey.toFixed(1)+'"'+(b.y==="gel"||b.y==="iki"?' marker-end="url(#abm-'+b.t+')"':"")+(b.y==="git"||b.y==="iki"?' marker-start="url(#abm-'+b.t+')"':"")+"/>";
  dug+='<button type="button" class="abn ab-'+b.t+'" data-ab="'+k+"|"+i+'" style="'+(sol?"left":"right")+":0;top:"+((y-28)/H*100).toFixed(2)+'%"><img src="anat/'+b.k+'.webp" alt="" loading="lazy" decoding="async"><b>'+esc(anKisa(b.k).split(/ ve |, /)[0])+"</b><span>"+esc(b.kisa)+"</span></button>"});
 var mk=Object.keys(ABT).map(function(t){return '<marker id="abm-'+t+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="ab-'+t+'" d="M0 0L10 5L0 10z"/></marker>'}).join("");
 var var1={};L.forEach(function(b){var1[b.t]=1});
 return '<h4 id="ktBag">Hangi organla bağlantılı?</h4><p class="mu sm">Ok, neyin nereye gittiğini gösterir. Bir organa dokunun, açıklaması altta çıkar.</p><div class="abl">'+Object.keys(ABT).filter(function(t){return var1[t]}).map(function(t){return '<span class="ab-'+t+'"><i></i>'+ABT[t]+"</span>"}).join("")+'</div><div class="abh" data-abh="'+k+'" style="aspect-ratio:340/'+H+'"><svg viewBox="0 0 340 '+H+'" aria-hidden="true"><defs>'+mk+"</defs>"+yol+'</svg><div class="abo"><img src="anat/'+k+'.webp" alt=""><b>'+esc(anKisa(k))+"</b></div>"+dug+'</div><div class="anmkb" id="abB"><p class="mu sm">Bir organa dokunun.</p></div>'}
function abSec(k,i){var b=abListe(k)[i],e=$("abB");if(!b||!e)return;[].forEach.call(document.querySelectorAll('.abh [data-ab]'),function(z){z.classList.toggle("sec",z.getAttribute("data-ab")===k+"|"+i);z.classList.toggle("sol",z.getAttribute("data-ab")!==k+"|"+i)});
 var A=anKisa(k),B=anKisa(b.k),ok=b.y==="git"?" → ":b.y==="gel"?" ← ":b.y==="iki"?" ↔ ":" · ";
 e.innerHTML="<b>"+esc(A+ok+B)+'</b> <span class="mu sm">('+ABT[b.t].toLocaleLowerCase("tr")+")</span><p>"+esc(b.uzun)+'</p><button type="button" class="ch anbgc" data-ank="'+b.k+'">'+esc(B)+' sayfasını aç ›</button>';try{e.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(x){}}
/* Dört mide bir arada (V312): yemin yolu */
function mide4html(k){var M=window.SG_MIDE4;if(MIDE4.indexOf(k)<0||!M)return "";
 return '<h4>Dört mide bir arada: yemin yolu</h4><div class="m4"><img src="dort-mide.webp" alt="İneğin dört midesi, sağdan bakış - gerçekçi çizim" decoding="async">'+M.map(function(x,i){return '<span class="m4n" style="left:'+x[0]+"%;top:"+x[1]+'%">'+"ABCDE".charAt(i)+"</span>"}).join("")+[["İşkembe",27,52],["Börkenek",87,37],["Kırkbayır",62,28.5],["Şirden",55,69]].map(function(z,i){return '<b class="m4a" style="left:'+z[1]+"%;top:"+z[2]+'%">'+(i+1)+". "+z[0]+"</b>"}).join("")+'</div><p class="mu sm">Sağdan bakış, hayvanın başı sağdadır. Her midede açılan pencere iç yüzünü gösterir. Harfler geçiş yerleridir.</p><div class="m4l">'+[["iskembe","1. İşkembe","en büyüğü, içi havlu gibi tüylü"],["borkenek","2. Börkenek","sağdaki küçük kese, içi bal peteği gibi"],["kirkbayir","3. Kırkbayır","ortadaki top, içi kitap sayfası gibi"],["sirden","4. Şirden","alttaki pembe kese, içi kırmızı ve kıvrımlı"]].map(function(z){return '<button type="button" class="ch'+(z[0]===k?" on":"")+'" data-ank="'+z[0]+'"><b>'+z[1]+"</b> "+z[2]+"</button>"}).join("")+'</div><ol class="m4y">'+M.map(function(x,i){return "<li><i>"+"ABCDE".charAt(i)+"</i><b>"+esc(x[2])+"</b> — "+esc(x[3])+"</li>"}).join("")+"</ol>"}
function anD3html(p,d3){var k=p.k,im=(window.SG_ANIM||{})[k];
 var foto='<h4 id="ktResim">Gerçekçi görünüm</h4><div class="anfr" data-anfr="'+k+'"><img class="anfoto" src="anat/'+k+'.webp" alt="'+esc(p.ad)+' - gerçekçi çizim" loading="lazy" decoding="async" data-foto="anat/'+k+'.webp" data-fotoad="'+esc(p.ad)+'">'+(im?anImgMk(k):"")+"</div>";
 var liste='<ol class="anp">'+d3.parca.map(function(x,i){var yok=im&&!im[i];return "<li"+(im?' class="mkli'+(yok?" yok":"")+'" data-mk="'+k+"|"+(i+1)+'"':"")+"><b>"+esc(x[0])+"</b>"+ktLat((kt(k)&&kt(k).parca[i]||{}).l)+(yok?' <span class="mu">(resimde görünmez)</span>':"")+" — "+esc(x[1])+ktParca(k,i)+"</li>"}).join("")+"</ol>";
 var govde=im
  ?foto+'<p class="mu sm">Her numara resmin kenarında durur; ince çizgi parçanın yerini gösterir. Numaraya ya da alttaki listeye dokununca açıklaması görünür. Resme dokununca tam ekran açılır. Not: bazı parçalar resimde görünmez; onlar listede numarasız durur.</p><div class="anmkb" id="anmkb-'+k+'"><p class="mu sm">Bir numaraya dokunun.</p></div>'+abHarita(k)+'<h4>Parçalar</h4>'+liste
  :foto+'<p class="mu sm">Gerçeğe yakın renkli çizim; dokununca tam ekran açılır. Alttaki şematik çizimde parçalar numaralı; hangi organa bağlandığı en altta.</p><h4>Ayrıntılı çizim</h4><div class="an3" data-antam="'+k+'">'+d3.svg+'</div><button type="button" class="btn l" data-antam="'+k+'">Büyüt ve içinde gezin</button><p class="mu sm">Bu bir çizimdir: büyütülür ve kaydırılır, döndürülemez.</p><p class="mu sm">Şematik çizimdir; ölçekli değildir. Numaralar aşağıdaki listeyle aynıdır.</p><h4>Çizimdeki parçalar</h4>'+liste;
 return mide4html(k)+govde+(im?"":abHarita(k))+"<h4>Bağlantılar, ayrıntılı</h4><p class='mu sm'>Adı geçen organa gitmek için altındaki düğmeye dokunun.</p>"+d3.bag.map(function(x){return '<div class="anbg"><b>'+esc(x[0])+"</b> — "+esc(x[1])+anbgCips(x[0],k)+"</div>"}).join("")+(kt(k)?ktBolum(k):"")}
function anDetay(p){if(!p)return '<p class="mu sm anip">Çizimde bir numaraya ya da aşağıdaki listeden bir bölüme dokunun; ne olduğu, ne işe yaradığı, sağlıklıyken nasıl göründüğü ve hangi hastalıklarla ilgili olduğu açılır.</p>';
 var d3=(window.SG_AN3||{})[p.k];
 var hs=(p.h||[]).map(function(k){var h=window.SG_H.filter(function(x){return x.k===k})[0];return h?'<button type="button" class="btn l anh" data-anh="'+k+'">'+esc(h.n)+" ›</button>":""}).join("");
 return '<div class="kt anb" id="anD"><h3>'+(AN.indexOf(p)+1)+". "+esc(p.ad)+"</h3>"+(kt(p.k)?'<p class="lat" lang="la">'+esc(kt(p.k).latin)+"</p>":"")+"<h4>Nedir?</h4><p>"+esc(kt(p.k)?kt(p.k).giris:p.nd)+"</p>"+ktIc(p.k)+"<h4>Ne işe yarar?</h4>"+ul(p.is)+'<h4 class="ok">Sağlıklıyken</h4>'+ul(p.sg)+'<h4 class="bad">Şunlar görülürse dikkat</h4>'+ul(p.uy)+(p.not?'<p class="zo">'+esc(p.not)+"</p>":"")
  +ktOlcu(p.k)+(d3?anD3html(p,d3):"")
  +(p.ciz?'<h4>'+esc(p.cizAd)+'</h4><div class="anc">'+p.ciz+'</div>':"")
  +(hs?"<h4>Bu bölümle ilgili hastalıklar</h4>"+hs:"")+"</div>"}
function sozListe(){var a=norm(U.sozAra).trim(),s0=window.SG_SOZ_AN||SOZ.length,gr=U.sozG||"hep";return SOZ.filter(function(z,i){return (gr==="hep"||(gr==="ana")===(i>=s0))&&(!a||norm(z[0]+" "+z[1]+" "+z[2]).indexOf(a)>=0)}).sort(function(x,y){return x[0].localeCompare(y[0],"tr")})}
function sozCiz(){var L=sozListe();$("sgSozL").innerHTML='<p class="mu sm">'+L.length+" terim</p>"+(L.length?L.map(function(z){return '<div class="szs" role="button" tabindex="0" data-soz="'+SOZ.indexOf(z)+'"><b>'+esc(z[0])+"</b><p>"+esc(z[2])+"</p></div>"}).join(""):'<p class="mu">Aramanıza uyan terim bulunamadı.</p>')}
function anaCiz(){var g=U.anaG||"vucut",ust='<h2>Anatomi</h2>'+chips("anag",g,[["vucut","Vücut"],["sozluk","Sözlük"]]);
 if(g==="sozluk"){$("t-ana").innerHTML=ust+'<p class="mu sm">Sağlık ve anatomi terimlerinin sade açıklamaları. Bir terime dokununca hangi organlarda geçtiği de görünür. Metinlerde altı noktalı çizili kelimelere dokunarak da açıklamayı görebilirsiniz.</p><label class="sr">Terim ara<input type="search" id="sgSozAra" placeholder="örnek: asidoz, rapel, BVD" value="'+esc(U.sozAra||"")+'"></label>'+chips("sozg",U.sozG||"hep",[["hep","Hepsi"],["ana","Anatomi"],["has","Hastalık ve aşı"]])+'<div id="sgSozL"></div><p class="vu">'+VET+"</p>";sozCiz();return}
 var p=anBul(U.an);
 $("t-ana").innerHTML=ust+'<div class="kt ank">'+window.SG_AN_SVG+'<p class="mu sm">Sığırın sol yandan görünüşü (şematik). Karaciğer, kırkbayır ve bağırsakların büyük bölümü aslında sağ taraftadır; yerleri gösterilmiştir.</p></div>'+'<div id="anDW">'+anDetay(p)+'</div><h3 class="oh">Bölümler (A\'dan Z\'ye)</h3><div class="anl">'+AN.map(function(q,i){return '<button type="button" class="ch'+(q.k===U.an?" on":"")+'" data-ank="'+q.k+'"><i>'+(i+1)+"</i>"+esc(q.ad)+"</button>"}).join("")+'</div><p class="vu">'+VET+"</p>";
 anSec()}
function anSec(){[].forEach.call(document.querySelectorAll("#t-ana .ank [data-an]"),function(e){e.classList.toggle("sec",e.getAttribute("data-an")===U.an)})}
function anAc(k,kay){U.an=k;U.anaG="vucut";anaCiz();if(kay){var d=$("anD");if(d)try{d.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}}}
/* metinlerdeki terimleri işaretle: her kutuda her terim bir kez */
var HARF="a-zçğıöşüâîû",SZK=[],SZA=[],SZRE=null,SZREA=null;
SOZ.forEach(function(z,i){z[1].split("|").forEach(function(k){if(k.charAt(0)==="=")SZA.push([k.slice(1),i]);else SZK.push([k,i])})});
SZK.sort(function(a,b){return b[0].length-a[0].length});SZA.sort(function(a,b){return b[0].length-a[0].length});
function reKac(x){return x.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&")}
if(SZK.length)SZRE=new RegExp("(^|[^"+HARF+"0-9])((?:"+SZK.map(function(k){return reKac(k[0])}).join("|")+")["+HARF+"]*)","g");
if(SZA.length)SZREA=new RegExp("(^|[^A-Za-zÇĞİÖŞÜçğıöşü0-9])("+SZA.map(function(k){return reKac(k[0])}).join("|")+")(?![A-Za-zÇĞİÖŞÜçğıöşü0-9])","g");
function szHangi(w){for(var i=0;i<SZK.length;i++)if(w.indexOf(SZK[i][0])===0)return SZK[i][1];return -1}
function szHangiA(w){for(var i=0;i<SZA.length;i++)if(w===SZA[i][0])return SZA[i][1];return -1}
var SZATLA=".vu,.lat,button,a,input,select,textarea,label,summary,form,svg,.dz,.tz,.szs,h1,h2,[data-dzout],script,style";
function sozIsle(kok){if(!kok||(!SZRE&&!SZREA)||!document.createTreeWalker)return;
 var w=document.createTreeWalker(kok,4,null),n,L=[];while((n=w.nextNode())){if(n.nodeValue.length>3&&n.parentNode&&!n.parentNode.closest(SZATLA))L.push(n)}
 var gor=[];var kutu=function(el){var b=el.closest(".hb,.as,.kt,.anb,.acg,li,p,td,dd")||kok;if(el.closest(".hb"))b=el.closest(".hb");else if(el.closest(".anb"))b=el.closest(".ktb,li,.anmkb")||el.closest("p,.anbg")||b;for(var i=0;i<gor.length;i++)if(gor[i][0]===b)return gor[i][1];var o={};gor.push([b,o]);return o};
 L.forEach(function(tn){var t=tn.nodeValue,lo=t.toLocaleLowerCase("tr"),M=[],m,S=kutu(tn.parentNode);if(lo.length!==t.length)lo=t.toLowerCase();
  if(SZRE){SZRE.lastIndex=0;while((m=SZRE.exec(lo))){var i=szHangi(m[2]);if(i>=0)M.push([m.index+m[1].length,m[2].length,i])}}
  if(SZREA){SZREA.lastIndex=0;while((m=SZREA.exec(t))){var j=szHangiA(m[2]);if(j>=0)M.push([m.index+m[1].length,m[2].length,j])}}
  if(!M.length)return;M.sort(function(a,b){return a[0]-b[0]});
  var f=document.createDocumentFragment(),son=0,var1=false;M.forEach(function(x){if(x[0]<son||S[x[2]])return;S[x[2]]=1;f.appendChild(document.createTextNode(t.slice(son,x[0])));
   var s=document.createElement("span");s.className="tz";s.setAttribute("data-soz",x[2]);s.setAttribute("role","button");s.setAttribute("tabindex","0");s.textContent=t.slice(x[0],x[0]+x[1]);f.appendChild(s);son=x[0]+x[1];var1=true});
  if(!var1)return;f.appendChild(document.createTextNode(t.slice(son)));tn.parentNode.replaceChild(f,tn)})}
/* Terimin geçtiği anatomi bölümleri (kitap metninde aranır, bir kez hesaplanıp saklanır) */
var SZY={};function sozYer(i){if(SZY[i])return SZY[i];return SZY[i]=AN.filter(function(p){var K=kt(p.k);if(!K)return false;if(K._m==null){var ham=[K.giris,K.bolum.map(function(b){return b.p}),K.parca.map(function(x){return [x.y,x.s,x.g,x.c]})].join(" "),S={},m,j,lo=ham.toLocaleLowerCase("tr");if(SZRE){SZRE.lastIndex=0;while((m=SZRE.exec(lo))){j=szHangi(m[2]);if(j>=0)S[j]=1}}if(SZREA){SZREA.lastIndex=0;while((m=SZREA.exec(ham))){j=szHangiA(m[2]);if(j>=0)S[j]=1}}K._m=S}return !!K._m[i]}).map(function(p){return p.k})}
function sozAc(i){var z=SOZ[i],k=$("sgSoz");if(!z||!k)return;var Y=sozYer(i);k.innerHTML='<b>'+esc(z[0])+'</b><p>'+esc(z[2])+'</p>'+(Y.length?'<p class="mu sm">Anatomide geçtiği yerler:</p><div class="anbgl">'+Y.slice(0,6).map(function(q){return '<button type="button" class="ch anbgc" data-ank="'+q+'">'+esc(anKisa(q))+" ›</button>"}).join("")+"</div>":"")+'<button type="button" class="btn l" data-sozkapat="1">Kapat</button>';k.hidden=false}
function sozKapat(){var k=$("sgSoz");if(k)k.hidden=true}
var szBekle=0;function szPlan(){if(szBekle)return;szBekle=setTimeout(function(){szBekle=0;if(SZG)SZG.disconnect();["asi","has","bel","acil","ana"].forEach(function(k){var e=$("t-"+k);if(e&&!e.hidden)sozIsle(e)});if(SZG)SZG.observe(document.querySelector("main"),{childList:true,subtree:true})},30)}
var SZG=window.MutationObserver?new MutationObserver(szPlan):null;if(SZG)SZG.observe(document.querySelector("main"),{childList:true,subtree:true});
document.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-soz]"):null;if(t){sozAc(+t.getAttribute("data-soz"));return}if(e.target.closest&&(e.target.closest("[data-sozkapat]")||!e.target.closest("#sgSoz")))sozKapat();
 var o=e.target.closest?e.target.closest("svg [data-an]"):null;if(o)anAc(o.getAttribute("data-an"),true)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")sozKapat();if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.getAttribute&&e.target.getAttribute("data-soz")!=null){e.preventDefault();sozAc(+e.target.getAttribute("data-soz"))}});

/* Tam ekran inceleme (V243): büyütme, gezdirme, numaraya dokunma */
var ZM=null;
function zmYaz(){var v=ZM.v;ZM.svg.setAttribute("viewBox",v.join(" "))}
function zmSinir(){var o=ZM.o,v=ZM.v;v[2]=Math.min(o[2],Math.max(o[2]/8,v[2]));var r=ZM.svg.getBoundingClientRect(),en=r.width>0?r.height/r.width:o[3]/o[2],my=v[1]+v[3]/2;v[3]=v[2]*en;v[1]=my-v[3]/2;v[0]=Math.min(o[0]+o[2]-v[2],Math.max(o[0],v[0]));v[1]=v[3]>=o[3]?o[1]-(v[3]-o[3])/2:Math.min(o[1]+o[3]-v[3],Math.max(o[1],v[1]));zmYaz()}
function zmNokta(cx,cy){var m=ZM.svg.getScreenCTM();if(!m)return [ZM.v[0]+ZM.v[2]/2,ZM.v[1]+ZM.v[3]/2];var p=ZM.svg.createSVGPoint();p.x=cx;p.y=cy;p=p.matrixTransform(m.inverse());return [p.x,p.y]}
function zmBuyut(f,cx,cy){if(!ZM)return;var v=ZM.v,q=cx==null?[v[0]+v[2]/2,v[1]+v[3]/2]:zmNokta(cx,cy),nw=Math.min(ZM.o[2],Math.max(ZM.o[2]/8,v[2]/f)),r=nw/v[2];v[0]=q[0]-(q[0]-v[0])*r;v[1]=q[1]-(q[1]-v[1])*r;v[2]=nw;zmSinir()}
function zmBilgi(n){var d=ZM.d,x=d.parca[n-1],b=$("anTamB");[].forEach.call(ZM.svg.querySelectorAll(".et"),function(e){e.classList.toggle("sec",+e.textContent===n)});
 b.innerHTML=x?"<b>"+n+". "+esc(x[0])+"</b><p>"+esc(x[1])+"</p>":'<p class="mu sm">İki parmakla büyütün, tek parmakla gezdirin. Bir numaraya dokununca o parçanın açıklaması burada görünür.</p>'}
function anTamAc(k){var d=(window.SG_AN3||{})[k],p=anBul(k),el=$("anTam");if(!d||!el)return;
 el.innerHTML='<div class="antu"><b>'+esc(p?p.ad:"")+'</b><button type="button" data-zm="-" aria-label="Küçült">−</button><button type="button" data-zm="+" aria-label="Büyüt">+</button><button type="button" data-zm="0" aria-label="Baştan">⟲</button><button type="button" data-zm="x" aria-label="Kapat">✕</button></div><div class="an3 anty" id="anTamC">'+d.svg+'</div><div id="anTamB"></div>';
 el.hidden=false;document.documentElement.style.overflow="hidden";var svg=el.querySelector("#anTamC svg"),o=(svg.getAttribute("viewBox")||"0 0 340 240").split(/\s+/).map(Number);
 ZM={svg:svg,o:o,v:o.slice(),d:d,k:k,P:{},oyna:0};zmBilgi(0)}
function anTamKapat(){var el=$("anTam");if(el){el.hidden=true;el.innerHTML=""}document.documentElement.style.overflow="";ZM=null}
function zmIki(){var K=Object.keys(ZM.P);if(K.length<2)return null;var a=ZM.P[K[0]],b=ZM.P[K[1]];return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
document.addEventListener("pointerdown",function(e){if(!ZM||!e.target.closest||!e.target.closest("#anTamC"))return;ZM.P[e.pointerId]={x:e.clientX,y:e.clientY};ZM.oyna=0;ZM.iki=zmIki();try{e.target.closest("#anTamC").setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener("pointermove",function(e){if(!ZM||!ZM.P[e.pointerId])return;var p=ZM.P[e.pointerId],dx=e.clientX-p.x,dy=e.clientY-p.y,n=Object.keys(ZM.P).length;ZM.oyna+=Math.abs(dx)+Math.abs(dy);
 if(n===1){var a=zmNokta(p.x,p.y),b=zmNokta(e.clientX,e.clientY);ZM.v[0]-=b[0]-a[0];ZM.v[1]-=b[1]-a[1];p.x=e.clientX;p.y=e.clientY;zmSinir()}
 else{p.x=e.clientX;p.y=e.clientY;var t=zmIki();if(t&&ZM.iki&&ZM.iki.d>0&&t.d>0){zmBuyut(t.d/ZM.iki.d,t.x,t.y)}ZM.iki=t}});
function zmBirak(e){if(!ZM||!ZM.P[e.pointerId])return;delete ZM.P[e.pointerId];ZM.iki=zmIki();
 if(e.type==="pointerup"&&ZM.oyna<10){var t=document.elementFromPoint(e.clientX,e.clientY),g=t&&t.closest?t.closest(".et"):null;if(g)zmBilgi(+g.textContent);}}
document.addEventListener("pointerup",zmBirak);document.addEventListener("pointercancel",zmBirak);
document.addEventListener("wheel",function(e){if(!ZM||!e.target.closest||!e.target.closest("#anTamC"))return;e.preventDefault();zmBuyut(e.deltaY<0?1.2:1/1.2,e.clientX,e.clientY)},{passive:false});
document.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-zm],[data-antam]"):null;if(!t)return;var z=t.getAttribute("data-zm");
 if(z==="+")zmBuyut(1.5);else if(z==="-")zmBuyut(1/1.5);else if(z==="0"){if(ZM){ZM.v=ZM.o.slice();zmYaz()}}else if(z==="x")anTamKapat();else anTamAc(t.getAttribute("data-antam"))});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ZM)anTamKapat()});
window.anTamAc=anTamAc;window.anTamKapat=anTamKapat;window.zmBuyut=zmBuyut;
/* Gerçekçi resmi tam ekran göster (V287) */
function anFotoAc(src,ad){var el=$("anFoto");if(!el)return;var key=String(src).replace(/^.*\//,"").replace(/\.webp$/,""),mk=anImgMk(key);
 el.innerHTML='<div class="antu"><b>'+esc(ad||"")+'</b><button type="button" data-fotox="1" aria-label="Kapat">✕</button></div><div class="anfz"><div class="anfr anfrf" data-anfr="'+key+'"><img src="'+src+'" alt="'+esc(ad||"")+'">'+mk+'</div></div>'+(mk?'<div class="anmkb" id="anFmkb"><p class="mu sm">Bir numaraya dokunun.</p></div>':"");
 el.hidden=false;document.documentElement.style.overflow="hidden"}
function anFotoKapat(){var el=$("anFoto");if(el){el.hidden=true;el.innerHTML=""}document.documentElement.style.overflow=""}
document.addEventListener("click",function(e){var ab=e.target.closest?e.target.closest(".abh [data-ab]"):null;if(ab){var ap=ab.getAttribute("data-ab").split("|");abSec(ap[0],+ap[1]);return}
 var m=e.target.closest?e.target.closest("[data-mk]"):null;if(m){var pr=m.getAttribute("data-mk").split("|");anMkSec(pr[0],+pr[1]);return}
 var t=e.target.closest?e.target.closest("[data-foto]"):null;if(t){anFotoAc(t.getAttribute("data-foto"),t.getAttribute("data-fotoad"));return}
 if(e.target.closest&&e.target.closest("#anFoto")){if(e.target.closest("[data-fotox]")||(!e.target.closest(".anfr")&&!e.target.closest(".anmkb")))anFotoKapat()}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var el=$("anFoto");if(el&&!el.hidden)anFotoKapat()}});
window.anFotoAc=anFotoAc;window.anFotoKapat=anFotoKapat;

/* gy: geri tuşuyla dönülüyor (bölüm geçmişine eklenmez) */
function sgTab(t,gy){if(ZM)anTamKapat();if(t!==U.tab&&!gy){U.gecmis.push(U.tab);if(U.gecmis.length>30)U.gecmis.shift()}U.tab=t;U.gun=sgBugun();["asi","has","bel","acil","ana","def"].forEach(function(k){$("t-"+k).hidden=k!==t;var b=document.querySelector('[data-tab="'+k+'"]');if(b){b.classList.toggle("on",k===t);b.setAttribute("aria-selected",k===t)}});
 if(t==="asi")asiCiz();else if(t==="has")hasTam();else if(t==="bel")belCiz();else if(t==="acil")acilCiz();else if(t==="ana")anaCiz();else defCiz();bantCiz();gcPlan()}
function sgMsg(t){var m=$("sgMsg");m.textContent=t;m.hidden=false;clearTimeout(sgMsg._z);sgMsg._z=setTimeout(function(){m.hidden=true},3500)}
function sgPaylas(txt){window._sgSonPaylas=txt;try{if(navigator.share){navigator.share({text:txt}).catch(function(){});return}}catch(e){}
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){sgMsg("Metin kopyalandı; WhatsApp'a ya da nota yapıştırabilirsiniz.")},function(){sgMsg("Paylaşılamadı.")});return}}catch(e){}
 sgMsg("Bu tarayıcı paylaşmayı desteklemiyor.")}

/* ---------- olaylar ---------- */
function bul(id,L){return L.filter(function(x){return x&&String(x.id)===String(id)})[0]}
document.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("button,[data-tab]"):null;if(!t)return;var g=function(a){return t.getAttribute(a)},v;
 if((v=g("data-tab"))){if(v!==U.tab&&fAcik()){if(fKirli()&&!confirm(KIRLI))return;fKapat()}sgTab(v);try{window.scrollTo(0,0)}catch(x){}return}
 if((v=g("data-asig"))){if(fAcik()){if(fKirli()&&!confirm(KIRLI))return;fKapat()}U.asiG=v;U.asiF=false;asiCiz();return}
 if((v=g("data-sozg"))){U.sozG=v;anaCiz();return}
 if((v=g("data-anag"))){U.anaG=v;anaCiz();return}
 if((v=g("data-kt"))){ktGit(v);return}
 if((v=g("data-ank"))){anAc(v,true);return}
 if((v=g("data-anh"))){sgAc(v);try{window.scrollTo(0,0);document.querySelector('[data-hk="'+v+'"]').scrollIntoView({block:"start"})}catch(x){}return}
 if(g("data-hfa")){U.asiF=true;U.hDuz=null;U.asiFG=U.asiG;asiCiz();var f=$("hfAd");if(f)f.focus();return}
 if((v=g("data-hduz"))){a=bul(v,SS.asi);if(!a||(fAcik()&&fKirli()&&!confirm(KIRLI)))return;U.asiF=true;U.hDuz=a.id;U.asiFG=a.grup;U.yapAc=null;asiCiz();try{$("sgHF").scrollIntoView({block:"start"})}catch(x){}return}
 if(g("data-hfx")){U.asiF=false;U.hDuz=null;asiCiz();return}
 /* V255: "Yapıldı" önce günü sorar (varsayılan bugün); "Geri al" kayıtlı günü silmeden önce onay ister */
 if((v=g("data-yap"))){var p=v.split("|"),a=bul(p[0],SS.asi);if(!a)return;a.done=a.done||{};U.acik=a.id;
  if(a.done[p[1]]){var sat=sgPlan(a).filter(function(o){return o.key===p[1]})[0];if(!confirm('"'+(a.ad||"Hayvan")+'" — '+(sat?sat.ad+(sat.l?" ("+sat.l+")":""):"aşı")+": "+sgTr(a.done[p[1]])+' tarihli "yapıldı" kaydı silinsin mi?'))return;delete a.done[p[1]];U.yapAc=null;save();fKoru(asiCiz);return}
  U.yapAc=U.yapAc===v?null:v;fKoru(asiCiz,"ytT");var yt=$("ytT");if(yt)try{yt.focus();yt.scrollIntoView({block:"nearest"})}catch(x){}return}
 if((v=g("data-ytk"))){p=v.split("|");a=bul(p[0],SS.asi);var yv=$("ytT")?$("ytT").value:"",B=sgBugun();if(!a)return;
  if(!sgD(yv)){sgMsg("Aşının yapıldığı günü seçin.");return}if(yv>B){sgMsg("Aşının yapıldığı gün bugünden sonra olamaz.");return}
  var ilkT=a.dob||a.entry;if(ilkT&&yv<ilkT){sgMsg("Aşının yapıldığı gün "+(a.dob?"doğum":"besiye giriş")+" tarihinden önce olamaz.");return}
  var pk=p[1].split(":"),onk=+pk[1]>0?a.done&&a.done[pk[0]+":"+(+pk[1]-1)]:"",stk=window.SG_ASI[a.grup].satir.filter(function(r){return r.k===pk[0]})[0];
  if(!onk&&stk&&stk.sch[+pk[1]]&&stk.sch[+pk[1]].g==="prev"){sgMsg("Önce "+pk[1]+". dozun yapıldığı günü girin.");return}
  if(onk&&yv<onk){sgMsg("Bu doz, önceki dozun yapıldığı günden ("+sgTr(onk)+") önce olamaz.");return}
  a.done=a.done||{};a.done[p[1]]=yv;U.yapAc=null;U.acik=a.id;save();fKoru(asiCiz,"ytT");return}
 /* V271: kampanya aşısı (şap, LSD, şarbon) yeni dönem için yeniden işaretlenir; eski tarih geçmişte saklanır */
 if((v=g("data-yeni"))){p=v.split("|");a=bul(p[0],SS.asi);if(!a||!a.done||!a.done[p[1]])return;a.gecmis=a.gecmis||{};(a.gecmis[p[1]]=a.gecmis[p[1]]||[]).push(a.done[p[1]]);delete a.done[p[1]];U.acik=a.id;U.yapAc=null;save();fKoru(asiCiz);sgMsg("Önceki uygulama geçmişe yazıldı; yeni kampanya yapılınca \"Yapıldı\"ya basın.");return}
 if((v=g("data-atla"))){p=v.split("|");a=bul(p[0],SS.asi);if(!a)return;a.atla=a.atla||{};if(a.atla[p[1]])delete a.atla[p[1]];else a.atla[p[1]]=1;U.acik=a.id;U.yapAc=null;save();fKoru(asiCiz);return}
 if(g("data-ytx")){U.yapAc=null;fKoru(asiCiz,"ytT");return}
 if((v=g("data-hsil"))){a=bul(v,SS.asi);if(!a||!confirm('"'+(a.ad||"Hayvan")+'" ve aşı işaretleri silinsin mi?'))return;SS.asi=SS.asi.filter(function(x){return x!==a});save();if(U.asiF&&U.hDuz===a.id){U.asiF=false;U.hDuz=null;asiCiz()}else fKoru(asiCiz);return}
 if((v=g("data-hpay"))){a=bul(v,SS.asi);if(a)sgPaylas(sgPlanMetin(a));return}
 if((v=g("data-hasg"))){U.hasG=v;hasTam();return}
 if((v=g("data-belg"))){U.belG=v;belCiz();return}
 if((v=g("data-bel"))){U.bel[v]=!U.bel[v];var y=window.scrollY;belCiz();try{window.scrollTo(0,y)}catch(x){}
  var bh=$("sgBelH");if(bh&&U.bel[v]&&bh.getBoundingClientRect().top>window.innerHeight-40){var bn=sgBul(Object.keys(U.bel).filter(function(k){return U.bel[k]}),U.belG).length;sgMsg(bn?bn+" olası hastalık bulundu; sayfanın altında listeleniyor.":"Bu belirtilere uyan kayıt yok.")}return}
 if(g("data-belx")){U.bel={};belCiz();return}
 if((v=g("data-ac"))){sgAc(v);return}
 if(g("data-dfa")){U.defD=0;defCiz();return}
 if(g("data-dfx")){U.defD=null;defCiz();return}
 if((v=g("data-ddz"))){if(U.defD!==+v&&fAcik()&&fKirli()&&!confirm(KIRLI))return;U.defD=+v;defCiz();try{$("sgDF").scrollIntoView({block:"start"})}catch(x){}return}
 if((v=g("data-dsil"))){var r=bul(v,SS.defter);if(!r||!confirm(sgTr(r.t)+" tarihli "+(r.hayvan||"")+" kaydı silinsin mi?"))return;SS.defter=SS.defter.filter(function(x){return x!==r});var acikBu=U.defD===r.id;if(acikBu)U.defD=null;save();if(acikBu)defCiz();else fKoru(defCiz);return}
 if(g("data-dpay")){sgPaylas(sgDefMetin());return}});
document.addEventListener("toggle",function(e){var t=e.target;if(t&&t.open&&t.getAttribute&&t.getAttribute("data-hk"))kartAc(t);if(t&&t.getAttribute&&t.getAttribute("data-hid"))U.acik=t.open?+t.getAttribute("data-hid"):null},true);
document.addEventListener("input",function(e){var t=e.target,k;if(t.id==="sgAra"){U.ara=t.value;hasCiz();return}if(t.id==="sgSozAra"){U.sozAra=t.value;sozCiz();return}
 if((k=t.getAttribute("data-dzkg")||t.getAttribute("data-dzyog")||t.getAttribute("data-dzpct")))dozYaz(k)});
document.addEventListener("change",function(e){var t=e.target,k;if(t.id==="hfG"){U.asiFG=t.value;fKoru(asiCiz,"hfG");return}
 if(t.id==="sgDefH"){U.defH=t.value;fKoru(defCiz,"sgDefH");return}if((k=t.getAttribute("data-dzpct")))dozYaz(k)});
document.addEventListener("submit",function(e){var f=e.target;if(f.id==="sgHF"){e.preventDefault();var g=$("hfG").value,G=window.SG_ASI[g],B=sgBugun(),eski=U.hDuz!=null?bul(U.hDuz,SS.asi):null,a={ad:$("hfAd").value.trim(),grup:g,sex:$("hfS")?$("hfS").value:(g==="duve"?"d":"")},var1=false,hata="";
   G.tarih.forEach(function(t){var v=$("hf_"+t).value;if(!v)return;if(!sgD(v)){hata=hata||TAD[t]+" geçersiz.";return}
    if(t!=="calv"&&v>B)hata=hata||TAD[t]+" bugünden sonra olamaz.";else if(t!=="calv"&&v<sgEk(B,-365*30))hata=hata||TAD[t]+" çok eski; yılı kontrol edin.";
    else if(t==="calv"&&(v>sgEk(B,300)||v<sgEk(B,-730)))hata=hata||"Doğum tarihini kontrol edin: en çok 10 ay sonrası, en çok 2 yıl öncesi yazılır.";a[t]=v;var1=true});
   if(!a.ad){sgMsg("Hayvanın adını ya da küpe numarasını yazın.");$("hfAd").focus();return}if(hata){sgMsg(hata);return}if(!var1){sgMsg(TAD[G.tarih[0]]+" girin.");return}
   if(eski){/* düzenleme: kimlik ve "yapıldı" işaretleri korunur */var done=eski.done||{};
    if(g==="sut"&&eski.grup==="sut"&&sgD(eski.calv)&&sgD(a.calv)&&Math.abs(sgFark(eski.calv,a.calv))>=150){var CK=[];G.satir.forEach(function(r){if((r.sch||[]).some(function(x){return x.g==="calv"}))(r.sch||[]).forEach(function(x,i){if(done[r.k+":"+i])CK.push(r.k+":"+i)})});
     if(CK.length&&confirm("Yeni doğum dönemi girildi. Önceki dönemde \"yapıldı\" işaretlenen doğuma bağlı aşılar ("+CK.length+") yeni dönem için kaldırılsın mı?\n\nTamam: kaldır · İptal: işaretler kalsın"))CK.forEach(function(k){delete done[k]})}
    if(eski.grup!==g){/* V270: "yapıldı" işaretleri gruba özeldir; eski grubun işaretleri saklanır, yeni grupta karışmaz */
     if(Object.keys(done).length&&!confirm("Grup değişiyor: "+GAD[eski.grup]+" → "+GAD[g]+".\n\nÖnceki grupta \"yapıldı\" işaretlenen aşılar yeni grubun takvimine aktarılmaz (aşılar farklıdır); kayıtları saklanır ve hayvan eski gruba dönerse geri gelir.\n\nDevam edilsin mi?"))return;
     eski.arsiv=eski.arsiv||{};if(Object.keys(done).length)eski.arsiv[eski.grup]=done;done=eski.arsiv[g]||{};delete eski.arsiv[g];eski.arsivE=eski.arsivE||{};eski.arsivE[eski.grup]={atla:eski.atla||{},gecmis:eski.gecmis||{}};var ae=eski.arsivE[g]||{};eski.atla=ae.atla||{};eski.gecmis=ae.gecmis||{};delete eski.arsivE[g]}
    ["ad","grup","sex"].forEach(function(k){eski[k]=a[k]});["dob","calv","entry"].forEach(function(t){if(a[t])eski[t]=a[t];else delete eski[t]});eski.done=done;a=eski}
   else{a.id=yeniId(SS.asi);a.done={};SS.asi.push(a)}
   U.asiF=false;U.hDuz=null;U.acik=a.id;U.asiG=g;save();asiCiz();return}
 if(f.id==="sgDF"){e.preventDefault();var t=$("dfT").value,sg=sgArGun($("dfSG").value),eg=sgArGun($("dfEG").value);
   if(!sgD(t)){sgMsg("Tarihi girin.");return}if(t>sgBugun()){sgMsg("Tarih bugünden sonra olamaz.");$("dfT").focus();return}if(t<sgEk(sgBugun(),-365*30)){sgMsg("Tarih çok eski; yılı kontrol edin.");$("dfT").focus();return}if(!$("dfH").value.trim()&&!$("dfS").value.trim()){sgMsg("Hayvanı ya da sorunu yazın.");return}
   if(sg.hata||eg.hata){sgMsg((sg.hata?"Süt":"Et")+" arınma süresini gün sayısı olarak rakamla yazın (örnek: 3 ya da 72 saat).");$(sg.hata?"dfSG":"dfEG").focus();return}
   var r=U.defD?bul(U.defD,SS.defter):null;if(!r){r={id:yeniId(SS.defter)};SS.defter.push(r)}
   r.t=t;r.hayvan=$("dfH").value.trim();r.sorun=$("dfS").value.trim();r.uyg=$("dfU").value.trim();r.kim=$("dfK").value.trim();r.sutG=sg.g;r.etG=eg.g;r.not=$("dfN").value.trim();
   var suz=U.defH&&dfAn(r.hayvan)!==dfAn(U.defH);if(suz)U.defH="";U.defD=null;save();defCiz();var yv=[];if(sg.yuv)yv.push("süt "+sg.g+" gün");if(eg.yuv)yv.push("et "+eg.g+" gün");if(yv.length)sgMsg("Arınma süresi bir üst güne yuvarlandı: "+yv.join(", ")+".");else if(suz)sgMsg("Kayıt yazıldı; süzgeç kaldırıldı, tüm hayvanlar gösteriliyor.");return}});

/* ---------- V255: telefonun geri tuşu, yarım kalan form, gün değişimi ----------
   Geri tuşu: açık pencereyi (terim, tam ekran çizim) kapatır, açık formu kapatır (yazılmış bilgi varsa sorar), sonra önceki bölüme döner;
   bunların hiçbiri yoksa uygulamadan çıkar. Tarayıcı geçmişinde en çok bir "geri" kaydı tutulur. */
var FI={},FIDS=["sgHF","sgDF","sgYT"],KIRLI="Yazdığınız bilgiler kaydedilmedi. Kaydetmeden çıkılsın mı?";
function fImza(id){var f=$(id);if(!f||f.closest("section").hidden)return null;return [].map.call(f.querySelectorAll("input,select,textarea"),function(e){return e.value}).join("\u0001")}
function fIlk(){FIDS.forEach(function(id){FI[id]=fImza(id)})}
function fAcik(){return FIDS.some(function(id){return fImza(id)!==null})}
function fKirli(){return FIDS.some(function(id){var x=fImza(id);return x!==null&&x!==FI[id]})}
function fKapat(){U.asiF=false;U.hDuz=null;U.yapAc=null;U.defD=null}
/* yeniden çizerken formdaki yazıyı korur (haric: değişen kutu) */
function fKoru(fn,haric){var D={},ilk={};FIDS.forEach(function(id){ilk[id]=FI[id];var f=$(id);if(f)[].forEach.call(f.querySelectorAll("input,select,textarea"),function(e){if(e.id&&e.id!==haric)D[e.id]=e.value})});
 fn();Object.keys(D).forEach(function(k){var e=$(k);if(e)e.value=D[k]});FIDS.forEach(function(id){FI[id]=ilk[id]})}
var GC={bekle:false,z:0};
function pencere(){return ["sgSoz","anTam","anFoto"].some(function(id){var e=$(id);return e&&!e.hidden})}
function geriVar(){return pencere()||fAcik()||U.gecmis.length>0}
function gcGuncelle(){if(GC.bekle)return;var st=history.state,ust=!!(st&&st.sgGeri),b=geriVar();
 try{if(b&&!ust)history.pushState({sgGeri:1},"");else if(!b&&ust){GC.bekle=true;history.back()}}catch(x){GC.bekle=false}}
function gcPlan(){clearTimeout(GC.z);GC.z=setTimeout(gcGuncelle,0)}
function geriIslem(){var e;
 if((e=$("sgSoz"))&&!e.hidden){sozKapat();return}
 if((e=$("anTam"))&&!e.hidden){anTamKapat();return}
 if((e=$("anFoto"))&&!e.hidden){anFotoKapat();return}
 if(fAcik()){if(fKirli()&&!confirm(KIRLI))return;fKapat();if(U.tab==="asi")asiCiz();else if(U.tab==="def")defCiz();return}
 var t=U.gecmis.pop();if(t){sgTab(t,true);try{window.scrollTo(0,0)}catch(x){}}}
window.addEventListener("popstate",function(){if(GC.bekle){GC.bekle=false;gcGuncelle();return}geriIslem();gcGuncelle()});
document.addEventListener("click",gcPlan);document.addEventListener("keydown",function(e){if(e.key==="Escape")gcPlan()});
window.addEventListener("beforeunload",function(e){if(fKirli()){e.preventDefault();e.returnValue=""}});
/* uygulama açık kalıp gün değişince arınma bandı ve aşı durumları yenilenir (pencere açıksa yalnız bant; form yazısı korunur) */
function gunBak(){if(document.hidden)return;var b=sgBugun();if(b===U.gun)return;bantCiz();if(pencere())return;U.gun=b;var y=window.scrollY;fKoru(function(){sgTab(U.tab,true)});try{window.scrollTo(0,y)}catch(x){}}
document.addEventListener("visibilitychange",gunBak);window.addEventListener("focus",gunBak);setInterval(gunBak,60000);

window.sgPlan=sgPlan;window.sgPlanMetin=sgPlanMetin;window.sgDozHesap=sgDozHesap;window.sgYog=sgYog;window.sgDozNeden=sgDozNeden;window.sgNum=sgNum;window.sgBul=sgBul;window.sgArinma=sgArinma;window.sgKart=sgKart;window.sgTab=sgTab;window.sgAc=sgAc;window.sgEk=sgEk;window.sgBugun=sgBugun;window.sgTr=sgTr;window.sgDefMetin=sgDefMetin;
window.sgVeri=function(){return SS};window.sgArGun=sgArGun;window.sgDurum=function(){return U};window.sgGunBak=gunBak;window.sgGeri=function(){return {var:geriVar(),acik:fAcik(),kirli:fKirli(),pencere:pencere()}};window.sozIsle=sozIsle;window.anAc=anAc;window.sgVET=VET;
sgTab("asi");
/* Tek Arama'dan deep-link (V295): ara.html → saglik.html#ara=TİP:DEĞER (h hastalık, an anatomi, s sözlük indeksi, asi program) */
function araHash(){try{var m=(location.hash.match(/^#ara=(.+)$/)||[])[1];if(!m)return;m=decodeURIComponent(m);var i=m.indexOf(":");if(i<0)return;var tip=m.slice(0,i),val=m.slice(i+1);
 if(tip==="h")sgAc(val);
 else if(tip==="an"){sgTab("ana");anAc(val,true);}
 else if(tip==="s"){var n=/^\d+$/.test(val)?+val:SOZ.findIndex(function(z){return z[0]===val||String(z[1]||"").split("|").indexOf(val)>=0});if(n>=0&&n<SOZ.length){sgTab("ana");sozAc(n);var sz=$("sgSoz");if(sz)try{sz.scrollIntoView({block:"center"})}catch(e){}}}
 else if(tip==="asi"){if(window.SG_ASI&&window.SG_ASI[val])U.asiG=val;sgTab("asi")}
}catch(e){}}
araHash();window.addEventListener("hashchange",araHash);
})();
