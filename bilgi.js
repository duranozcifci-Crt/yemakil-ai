/* YemAkıl Bilgi Bankası — liste, arama ve hammadde kartı. window.BILGI'den okur. Çevrimdışı. */
(function(){
"use strict";
var B=(window.BILGI&&window.BILGI.yem)||{};
var $=function(id){return document.getElementById(id)};

/* Türkçe harfe duyarsız arama anahtarı */
function fold(s){return (s||"").toString().replace(/[İI]/g,"i").toLowerCase()
  .replace(/ı/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g")
  .replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/â/g,"a").replace(/î/g,"i").replace(/û/g,"u");}
function esc(s){return (s==null?"":String(s)).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]});}

/* rol → görünen ad, sıra, rozet sınıfı */
var ROLAD={enerji:"Enerji yemleri",protein:"Protein yemleri",kaba:"Kaba yemler ve lifli yan ürünler",silaj:"Silajlar",vitamin:"Vitaminler",mineral:"Mineraller ve mineral kaynakları","katkı":"Katkı maddeleri"};
var ROLSIRA=["enerji","protein","kaba","silaj","vitamin","mineral","katkı"];
var ROLCLS={enerji:"enerji",protein:"protein",kaba:"kaba",silaj:"silaj",vitamin:"vitamin",mineral:"mineral","katkı":"katki"};
function rolKisa(r){return {enerji:"Enerji",protein:"Protein",kaba:"Kaba yem",silaj:"Silaj",vitamin:"Vitamin",mineral:"Mineral","katkı":"Katkı"}[r]||r;}

/* "dikkat" h anahtarı → Sağlık hastalık kartı indeksi (SG_H) */
var HMAP={asidoz:"22",sara:"23",aflatoksin:"68",mikotoksin:"68",kuf:"68",nitrat:"67",ure:"66",timpani:"25",sisme:"25",idraryolu:"27",idrartasi:"27",pem:"28",tetani:"44"};

/* besin satır tanımları */
var BESROWS=[["dm","Kuru madde","%"],["me","Enerji (ME)","ME/kg KM"],["cp","Ham protein","% KM"],["nisasta","Nişasta","% KM"],["seker","Şeker","% KM"],["yag","Ham yağ","% KM"],["bypass","Bypass protein (RUP)","% HP"],["lizin","Lizin","% HP"],["metiyonin","Metiyonin","% HP"],["ndf","NDF (lif)","% KM"],["adf","ADF","% KM"],["ca","Kalsiyum","% KM"],["ph","Fosfor","% KM"],["mg","Magnezyum","% KM"],["na","Sodyum","% KM"],["cl","Klor","% KM"]];

/* her yem için aranabilir metin */
var ADLAR=Object.keys(B);
ADLAR.forEach(function(ad){var o=B[ad];var parts=[ad,o.ozet,o.gorev,o.eksiklik,o.isleme,o.saklama,o.turkiye,o.neZaman,o.sindirim,o.ekonomi,ROLAD[o.rol]||o.rol];
  if(o.kullan)["sut","besi","buzagi","koyun"].forEach(function(k){parts.push(o.kullan[k])});
  if(o.oran)["sut","besi","buzagi","koyun","genel"].forEach(function(k){parts.push(o.oran[k])});
  (o.artilar||[]).forEach(function(x){parts.push(x)});(o.eksiler||[]).forEach(function(x){parts.push(x)});
  if(o.kalite)["cesit","derece","ayirt","tagsis"].forEach(function(k){parts.push(o.kalite[k])});
  if(o.saha){(o.saha.ipucu||[]).forEach(function(x){parts.push(x)});(o.saha.hata||[]).forEach(function(x){parts.push(x)});parts.push(o.saha.gecis);}
  (o.zarar||[]).forEach(function(z){parts.push(z.b,z.m)});
  (o.birlikte||[]).forEach(function(bl){parts.push(bl.yem,bl.neden)});
  (o.dikkat||[]).forEach(function(d){parts.push(d.b,d.m)});
  (o.kaynaklar||[]).forEach(function(k){parts.push(k)});
  o._f=fold(parts.join(" "));});

var curRol="";

/* ---- Liste görünümü ---- */
function kelimeler(q){return q.split(/\s+/).filter(Boolean);}
/* adın tamamı > ad başı > kelimelerin hepsi adda (kelime başı > içi) > kartın metninde; kelime sırası önemsiz.
   Üç harfe kadar kısa kelime metinde yalnız kelime başında aranır ("üre" yazınca "süre" çıkmasın). */
function skor(ad,o,q){
  if(!q)return 1;
  var fa=fold(ad),bas=" "+fa.replace(/[^a-z0-9]+/g," "),w=kelimeler(q);
  if(fa===q)return 200;
  if(fa.indexOf(q)===0)return 100;
  if(w.every(function(x){return bas.indexOf(" "+x)>=0;}))return 80;
  if(w.every(function(x){return fa.indexOf(x)>=0;}))return 60;
  return w.every(function(x){return x.length>3?o._f.indexOf(x)>=0:(" "+o._f).search(new RegExp("[^a-z0-9]"+x.replace(/[^a-z0-9]/g,"\\$&")))>=0;})?20:0;
}
function vurgula(t,q){if(!q)return esc(t);var ft=fold(t),isr=[],h="",i;
  kelimeler(q).forEach(function(x){for(i=ft.indexOf(x);i>=0;i=ft.indexOf(x,i+x.length))for(var j=0;j<x.length;j++)isr[i+j]=1;});
  for(i=0;i<t.length;i++){if(isr[i]&&!isr[i-1])h+="<mark>";h+=esc(t[i]);if(isr[i]&&!isr[i+1])h+="</mark>";}
  return h;}

function renderListe(){
  var q=fold(($("q").value||"").trim());
  var box=$("liste");box.innerHTML="";
  var hit=ADLAR.map(function(ad){return {ad:ad,o:B[ad],s:skor(ad,B[ad],q)};})
    .filter(function(x){return x.s>0 && (!curRol||x.o.rol===curRol);});
  // arama varsa adı eşleşenler en üstte tek grup; kalanı türe göre
  var grp={};hit.forEach(function(x){var g=q&&x.s>=60?"ad":x.o.rol;(grp[g]=grp[g]||[]).push(x);});
  var n=hit.length,html="";
  ["ad"].concat(ROLSIRA).forEach(function(g){
    var arr=grp[g];if(!arr||!arr.length)return;
    arr.sort(function(a,b){return b.s-a.s||a.ad.localeCompare(b.ad,"tr");});
    html+='<div class="grp"><div class="grpH">'+esc(g==="ad"?"Adında geçenler":ROLAD[g]||g)+' ('+arr.length+')</div>';
    arr.forEach(function(x){
      var rol=x.o.rol,ozetK=(x.o.ozet||"").split(". ")[0];if(ozetK.length>90)ozetK=ozetK.slice(0,88)+"…";
      html+='<button class="it" data-ad="'+esc(x.ad)+'"><span class="t"><span>'+vurgula(x.ad,q)+'</span> <span class="bd '+(ROLCLS[rol]||"")+'">'+esc(rolKisa(rol))+'</span></span><span class="d">'+esc(ozetK)+'</span></button>';
    });
    html+='</div>';
  });
  box.innerHTML=html;
  $("bos").hidden=n>0;
  if(!n)$("bos").textContent=q?('"'+($("q").value.trim())+'" için hammadde bulunamadı.'):"Bu türde hammadde yok.";
  $("dur").textContent=n+" hammadde"+(curRol?" · "+rolKisa(curRol):"")+(q?" · arama":"");
}

function renderChips(){
  var say={};ADLAR.forEach(function(ad){var r=B[ad].rol;say[r]=(say[r]||0)+1;});
  var c=$("chips");c.innerHTML="";
  var mk=function(key,ad,n){var b=document.createElement("button");b.className="chip";b.textContent=ad+(n!=null?" ("+n+")":"");
    b.setAttribute("aria-pressed",curRol===key?"true":"false");b.onclick=function(){curRol=key;renderChips();renderListe();};return b;};
  c.appendChild(mk("","Tümü",ADLAR.length));
  ROLSIRA.forEach(function(r){if(say[r])c.appendChild(mk(r,rolKisa(r),say[r]));});
}

/* ---- Kart (detay) görünümü ---- */
function besinTablo(o){
  if(!o.besin)return "";
  var ar=o.besin.aralik||{};
  var rows="";BESROWS.forEach(function(r){var v=o.besin[r[0]];if(v==null||v===""||v===0)return;
    var rg=ar[r[0]],rgh="";
    if(rg&&rg.length===2&&rg[0]!=null&&rg[1]!=null&&rg[0]!==rg[1])rgh=' <span class="rng">('+esc(rg[0])+'–'+esc(rg[1])+')</span>';
    rows+='<tr><td>'+esc(r[1])+'</td><td>'+esc(v)+rgh+'<span class="u">'+esc(r[2])+'</span></td></tr>';});
  if(!rows)return "";
  return '<div class="sec"><h2>Besin değeri</h2><table class="bt"><tbody>'+rows+'</tbody></table><p class="note">'+esc(o.besinNot||"Ortadaki koyu değer tipik ortalamadır (Rasyon hesabında bu kullanılır); parantezdeki aralık ürüne, çeşide, hasada ve işlemeye göre tipik değişim aralığıdır.")+'</p></div>';
}
function kullanBlok(o){
  if(!o.kullan)return "";
  var ks=[["sut","Süt"],["besi","Besi"],["buzagi","Buzağı"],["koyun","Koyun"]];
  var h="";ks.forEach(function(k){var v=o.kullan[k[0]];if(!v)return;h+='<div><b>'+k[1]+':</b> '+esc(v)+'</div>';});
  if(!h)return "";
  return '<div class="sec"><h2>Hangi hayvana, ne kadar</h2><div class="kuse">'+h+'</div></div>';
}
function birlikteBlok(o){
  if(!o.birlikte||!o.birlikte.length)return "";
  var h="";o.birlikte.forEach(function(x){
    h+='<div class="bl"><span class="b">'+esc(x.yem)+'</span><div class="m">'+esc(x.neden)+'</div></div>';
  });
  return '<div class="sec"><h2>🤝 Birlikte iyi gider</h2>'+h+'</div>';
}
function islemeBlok(o){
  if(!o.isleme)return "";
  return '<div class="sec"><h2>Hazırlama ve işleme</h2><div>'+esc(o.isleme)+'</div></div>';
}
function dikkatBlok(o){
  if(!o.dikkat||!o.dikkat.length)return "";
  var h="";o.dikkat.forEach(function(d){
    var dl="";if(d.h&&HMAP[d.h])dl='<a class="dlnk" href="saglik.html#ara=h:'+esc(HMAP[d.h])+'">→ Sağlık: ilgili hastalık</a>';
    h+='<div class="dk"><span class="b">'+esc(d.b)+'</span><div class="m">'+esc(d.m)+'</div>'+(d.k?'<div class="k">Kaynak: '+esc(d.k)+'</div>':'')+dl+'</div>';
  });
  return '<div class="sec"><h2>⚠ Nelere dikkat</h2>'+h+'</div>';
}
/* V297: güçlü/zayıf/ne zaman tercih — hızlı karar özeti */
function ozetKartBlok(o){
  var ar=(o.artilar||[]),ek=(o.eksiler||[]);
  if(!ar.length&&!ek.length&&!o.neZaman)return "";
  var h='<div class="ae">';
  if(ar.length)h+='<div class="aeK arti"><div class="aeB">👍 Güçlü yanları</div><ul>'+ar.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  if(ek.length)h+='<div class="aeK eksi"><div class="aeB">👎 Zayıf yanları</div><ul>'+ek.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  h+='</div>';
  if(o.neZaman)h+='<div class="nz"><b>Ne zaman tercih edilir:</b> '+esc(o.neZaman)+'</div>';
  return '<div class="sec ozk"><h2>Özet — güçlü/zayıf yanları</h2>'+h+'</div>';
}
/* V297: rasyona ne kadar katılır (tür bazlı; Feedipedia/NASEM kaynaklı metin) */
function oranBlok(o){
  if(!o.oran)return "";
  var ks=[["sut","Süt"],["besi","Besi"],["buzagi","Buzağı"],["koyun","Koyun"],["genel","Genel"]];
  var h="";ks.forEach(function(k){var v=o.oran[k[0]];if(!v)return;h+='<div><b>'+k[1]+':</b> '+esc(v)+'</div>';});
  if(!h)return "";
  return '<div class="sec"><h2>📊 Rasyona ne kadar katılır</h2><div class="kuse">'+h+'</div></div>';
}
function gunlukBlok(o){
  if(!o.gunluk)return "";
  var ks=[["sut","Süt"],["besi","Besi"],["buzagi","Buzağı"],["koyun","Koyun"]];
  var h="";ks.forEach(function(k){var v=o.gunluk[k[0]];if(!v)return;h+='<div><b>'+k[1]+':</b> '+esc(v)+'</div>';});
  if(!h)return "";
  return '<div class="sec" id="gunlukSec"><h2>⚖️ Günde ne kadar verilir</h2><div class="kuse">'+h+'</div><p class="gnot">Örnek hayvanlar için yaklaşık miktarlardır: günde 25–30 litre süt veren 600–650 kg inek, 350–450 kg besi danası, sütten kesilmiş 100–150 kg buzağı, 60–70 kg koyun. Hayvanınız daha büyük ya da daha verimliyse miktar artar, küçükse azalır; kesin miktarı Rasyon programında hesaplayın.</p></div>';
}
/* V297: kalite ve çeşit rehberi */
function kaliteBlok(o){
  if(!o.kalite)return "";
  var q=o.kalite,ks=[["cesit","Çeşitleri"],["derece","Kalite dereceleri"],["ayirt","İyi/kötü nasıl ayırt edilir"],["tagsis","Hile/tağşiş uyarısı"]];
  var h="";ks.forEach(function(k){var v=q[k[0]];if(!v)return;h+='<div class="kl"><span class="b">'+esc(k[1])+'</span><div class="m">'+esc(v)+'</div></div>';});
  if(!h)return "";
  return '<div class="sec"><h2>🔎 Kalite ve çeşit</h2>'+h+'</div>';
}
/* V299: sindirim & işkembe mekanizması */
function sindirimBlok(o){
  if(!o.sindirim)return "";
  return '<div class="sec"><h2>🔬 Sindirim ve işkembede ne olur</h2><div>'+esc(o.sindirim)+'</div></div>';
}
/* V299: zarar, zehir ve anti-besin faktörleri (derin; dikkat'ten ayrı, faktör faktör) */
function zararBlok(o){
  if(!o.zarar||!o.zarar.length)return "";
  var h="";o.zarar.forEach(function(z){
    var dl="";if(z.h&&HMAP[z.h])dl='<a class="dlnk" href="saglik.html#ara=h:'+esc(HMAP[z.h])+'">→ Sağlık: ilgili hastalık</a>';
    h+='<div class="zr"><span class="b">'+esc(z.b)+'</span><div class="m">'+esc(z.m)+'</div>'+(z.k?'<div class="k">Kaynak: '+esc(z.k)+'</div>':'')+dl+'</div>';
  });
  return '<div class="sec"><h2>☠ Zarar, zehir ve anti-besin faktörleri</h2>'+h+'</div>';
}
/* V299: saha bilgisi — ipuçları, sık hatalar, geçiş/alıştırma */
function sahaBlok(o){
  var s=o.saha;if(!s)return "";
  var ip=(s.ipucu||[]),ht=(s.hata||[]);
  if(!ip.length&&!ht.length&&!s.gecis)return "";
  var h="";
  if(ip.length)h+='<div class="shK ipucu"><div class="shB">💡 Pratik ipuçları</div><ul>'+ip.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  if(ht.length)h+='<div class="shK hata"><div class="shB">⛔ Sık yapılan hatalar</div><ul>'+ht.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
  if(s.gecis)h+='<div class="nz"><b>Alıştırma / geçiş süresi:</b> '+esc(s.gecis)+'</div>';
  return '<div class="sec"><h2>🧑‍🌾 Saha bilgisi — ipuçları ve sık hatalar</h2>'+h+'</div>';
}
/* V299: ekonomi ve alternatifler */
function ekonomiBlok(o){
  if(!o.ekonomi)return "";
  return '<div class="sec"><h2>💰 Ekonomi ve alternatifler</h2><div>'+esc(o.ekonomi)+'</div></div>';
}
function renderKart(ad){
  var o=B[ad];if(!o){location.hash="";return;}
  var h='<div class="kbar"><button class="kbak" id="kbak">← Listeye dön</button><button class="ksh" id="ksh" type="button">📤 Paylaş</button></div>';
  h+='<div class="kh">'+esc(ad)+' <span class="bd '+(ROLCLS[o.rol]||"")+'">'+esc(rolKisa(o.rol))+'</span></div>';
  if(o.ozet)h+='<p class="kozet">'+esc(o.ozet)+'</p>';
  h+=ozetKartBlok(o);
  h+=besinTablo(o);
  if(o.gorev)h+='<div class="sec"><h2>Görevi — ne işe yarar</h2><div>'+esc(o.gorev)+'</div></div>';
  if(o.eksiklik)h+='<div class="sec"><h2>Eksikliğinde ne olur</h2><div>'+esc(o.eksiklik)+'</div></div>';
  h+=kullanBlok(o);
  h+=oranBlok(o);
  h+=gunlukBlok(o);
  h+=sindirimBlok(o);
  h+=birlikteBlok(o);
  h+=islemeBlok(o);
  h+=sahaBlok(o);
  h+=kaliteBlok(o);
  h+=zararBlok(o);
  h+=dikkatBlok(o);
  h+=ekonomiBlok(o);
  if(o.saklama)h+='<div class="sec"><h2>Saklama ve kalite</h2><div>'+esc(o.saklama)+'</div></div>';
  if(o.turkiye){var fl=o.fiyat?'<a class="lnk" href="fiyat.html" style="margin-top:9px">Fiyatlar\'da gör →</a>':'';
    h+='<div class="sec"><h2>Türkiye\'de</h2><div>'+esc(o.turkiye)+'</div>'+fl+'</div>';}
  // rasyona ekle — yalnız yem kütüphanesinde bulunan (besin değeri olan) hammaddelerde
  var ref=o.ref||ad;
  if(o.besin){
    h+='<div class="sec"><h2>Rasyonda kullan</h2><div>Bu hammaddeyi Rasyon programında yem listenize ekleyip hesaba katın.</div><a class="lnk go" href="index.html#ara=yem:'+encodeURIComponent(ref)+'">Rasyona ekle →</a></div>';
  }
  if(o.kaynaklar&&o.kaynaklar.length){
    h+='<div class="sec"><h2>Kaynaklar</h2><ul class="kay">'+o.kaynaklar.map(function(k){return '<li>'+esc(k)+'</li>';}).join('')+'</ul></div>';
  }
  var k=$("kart");k.innerHTML=h;
  $("kbak").onclick=function(){location.hash="";};
  var sb=$("ksh");if(sb)sb.onclick=function(){sharePane(ad,o);};
  try{window.scrollTo(0,0);}catch(e){}
}
/* V299: Paylaş — önce telefonun kendi paylaş menüsü (WhatsApp/mesaj), yoksa panoya kopyala */
function sharePane(ad,o){
  var url=location.origin+location.pathname+"#yem="+encodeURIComponent(ad);
  var oz=(o.ozet||"").split(". ")[0];
  var txt=ad+" — "+oz+"\n\nYemAkıl Bilgi Bankası";
  try{
    if(navigator.share){navigator.share({title:"YemAkıl · "+ad,text:txt,url:url}).catch(function(){});return;}
  }catch(e){}
  var full=txt+"\n"+url;
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(full).then(function(){toast("Panoya kopyalandı — yapıştırıp paylaşın");},function(){window.prompt("Kopyalayıp paylaşın:",full);});
      return;
    }
  }catch(e){}
  window.prompt("Kopyalayıp paylaşın:",full);
}
function toast(msg){
  var t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);
  setTimeout(function(){t.classList.add("show");},10);
  setTimeout(function(){t.classList.remove("show");setTimeout(function(){try{t.remove();}catch(e){}},300);},2300);
}

/* ---- Yönlendirme ---- */
function route(){
  var m=(location.hash.match(/^#yem=(.+)$/)||[])[1];
  if(m){
    var ad=decodeURIComponent(m);
    if(B[ad]){$("liste-view").hidden=true;$("kart").hidden=false;renderKart(ad);return;}
  }
  $("kart").hidden=true;$("kart").innerHTML="";$("liste-view").hidden=false;
}

/* başlat */
var t;
$("q").addEventListener("input",function(){clearTimeout(t);t=setTimeout(renderListe,110);});
$("liste").addEventListener("click",function(e){var b=e.target.closest(".it");if(b)location.hash="yem="+encodeURIComponent(b.getAttribute("data-ad"));});
window.addEventListener("hashchange",route);
renderChips();renderListe();route();
window.bilgiAra=function(q){$("q").value=q||"";curRol="";renderChips();renderListe();};
/* senkron kart oluştur ve HTML'i döndür (öz-denetim ve derin bağlantı yardımcısı) */
window.bilgiKart=function(ad){if(B[ad]){$("liste-view").hidden=true;$("kart").hidden=false;renderKart(ad);}return ($("kart")||{}).innerHTML||"";};
})();
