// YemAkıl — piyasa fiyat panosu verisi (GitHub Actions'ta her gün çalışır).
// Chicago vadeli (CBOT), FAO, USDA, Güney Amerika FOB fiyatlarını ve USD/TRY kurunu çeker; yurt içi fiyatları
// Gaziantep, Konya, Polatlı ve Adana borsalarının günlük bültenlerinden ekler; Mersin motorin fiyatını ekler (Fiyatlar sayfasında kur tablosunun altında gösterilir; V255).
// Sayfanın okuduğu fiyatlar.json yalnız son SAYFA_GUN günü tutar (3 aylık grafik ve yüzdeler için yeter; dosya büyümez);
// uzun geçmiş (SAKLA_GUN) fiyat-arsiv.json'da birikir. Bir kaynak çekilemezse önceki verisi korunur; her istek ve her aşama süre sınırlıdır.
// Gecede birkaç kez çalışır (GitHub zamanlaması saatlerce gecikebiliyor): veri değişmediyse dosyalara dokunmaz (kayıt oluşmaz),
// haftalık kaynaklar (FAO, USDA) 6 saatte bir çekilir. Her serinin son fiyatının ilk görüldüğü an "gorulme" alanına yazılır (uyarılar için).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
const OUT = process.env.FIYAT_OUT || process.argv[2] || "fiyatlar.json";
const ARSIV = process.env.FIYAT_ARSIV || path.join(path.dirname(OUT), "fiyat-arsiv.json");
// TÜRİB "düşük vasıflı buğday" (denetim 03.12.2026, 7): bültende aynı gün birçok ilde, yuvarlak büyük partilerle (200–1.000 ton) ve hep aynı fiyattan (en düşük = en yüksek)
// yapılan satışlar var (örnek 16,75 TL: Diyarbakır, Tekirdağ, Samsun, Denizli aynı gün); serbest işlemler (Yozgat, Sivas, Konya) 14,5–16 TL. Gerçek işlemdir ama piyasa fiyatı
// değil, sabit fiyatlı kurum satışı görünümünde. Satırlar ayrılamadığı için seri silinmez; notunda yazar ve sayfa "çoğu gün aynı fiyat" diye işaretleyip en ucuz seçimine almaz (fiyat.js fpSabit).
const TURIB_YB_NOT = "lisanslı depo (ELÜS), düşük vasıflı buğday; aynı sabit fiyattan yapılan büyük parti satışlarını da içerir (serbest piyasa fiyatı olmayabilir)";
const URUNLER = [
  { ad: "Mısır", sembol: "ZC=F", carpan: 0.39368, birim: "sent/bushel → USD/ton (25,40 kg/bushel)" },
  { ad: "Buğday", sembol: "ZW=F", carpan: 0.36744, birim: "sent/bushel → USD/ton (27,22 kg/bushel)" },
  { ad: "Soya küspesi", sembol: "ZM=F", carpan: 1.10231131, birim: "USD/kısa ton → USD/ton" },
  { ad: "Soya fasulyesi", sembol: "ZS=F", carpan: 0.36744, birim: "sent/bushel → USD/ton (27,22 kg/bushel)" },
];
// Yurt içi: Gaziantep Ticaret Borsası günlük bülteni (HTML) ve Konya Ticaret Borsası (JSON).
// Her gün için ürün satırlarının miktar ağırlıklı ortalaması (TL/kg); "İTH…" ile başlayan satış şekilleri (İTHAL, İTHGT: gümrük beyanı) hariç.
// Fiyat geçmişi ne kadar saklanır (kullanıcı kararı 2026-11-13: 2 yıl; "geçen yıl bu zaman" karşılaştırması için) → fiyat-arsiv.json.
// Pano en çok 3 ay gösterir (grafik 91 gün; aylık seriler ~2,5 ay gecikmeli geldiği için 3 aylık yüzde ~170 gün geriye bakar) → fiyatlar.json yalnız son SAYFA_GUN gün (denetim F2).
const SAKLA_GUN = 740;
const SAYFA_GUN = 170;
// Süre sınırları (denetim O6; kontrol 18.11.2026): her istek en çok 25 sn. Eskiden 7 dakikalık sınır yalnız borsa günleri ve Arjantin arşivi
// döngülerinde denetleniyordu; FAO ya da Yahoo yanıt vermeden beklerse (25 sn × 3 deneme × 14 seri) betik iş akışının 11 dakikalık sınırına
// takılıp hiçbir şey yazamıyordu. Şimdi her aşamanın kendi süresi var (asama): süre dolunca o aşamanın kalan istekleri hemen vazgeçer
// (önceki veri korunur) ve sonraki aşamaya (borsa, motorin) vakit kalır. Yanıt vermeyen sunucu (zaman aşımı / bağlantı hatası) o çalıştırmada
// bir daha denenmez. Toplam: dünya fiyatları en çok ~4 dk, borsa 6 dk 15 sn'ye kadar, motorin en geç 8. dakikada biter.
const ISTEK_SN = 25, BASLANGIC = Date.now(), TOPLAM_SN = 7 * 60, SERT_SN = 8 * 60;
// FIYAT_UZUN_SN: yalnız elle geri doldurma için (yeni eklenen borsaların ilk 3 aylık geçmişi); borsa ve TÜRİB aşamalarına bu kadar saniye ek süre verir. İş akışında kullanılmaz.
const UZUN = Math.max(0, +process.env.FIYAT_UZUN_SN || 0);
let asamaAd = "başlangıç", asamaSon = BASLANGIC + TOPLAM_SN * 1000;
const asama = (ad, sn) => { asamaAd = ad; asamaSon = Math.min(Date.now() + sn * 1000, BASLANGIC + (SERT_SN + 2 * UZUN) * 1000); };
const vakitVar = () => Date.now() < asamaSon - 2000;
const olu = new Set();
const agHatasi = (e) => !!e && (e.name === "TimeoutError" || e.name === "AbortError" || e instanceof TypeError);
// Bu istek için kalan süre (ms); sunucu bu çalıştırmada yanıt vermediyse ya da aşamanın süresi dolduysa hemen hata
function istekSuresi(url) {
  const host = new URL(url).host;
  if (olu.has(host)) throw new Error(host + " yanıt vermiyor (bu çalıştırmada atlandı)");
  const ms = Math.floor(Math.min(ISTEK_SN * 1000, asamaSon - Date.now()));
  if (ms < 1500) throw new Error("süre doldu (" + asamaAd + ")");
  return ms;
}
const vazgec = (e) => /yanıt vermiyor|^süre doldu/.test(String(e && e.message));
const UA = { "User-Agent": "Mozilla/5.0 (YemAkil fiyat panosu)" };
const KONYA = "https://www.ktb.org.tr/api/v1/Alpha.WebPanel/OnlineKullaniciBulten/GetGunlukBulten/";
const GAZIANTEP = "https://www.gtb.org.tr/gunluk-bulten?tarih=";
const POLATLI = "https://bulten.polatliborsa.org.tr/BultenGunluk.ashx?tarih=";
export const YURTICI = [
  { ad: "Mısır", borsa: "Gaziantep", re: /^MISIR$/ },
  { ad: "Mısır", borsa: "Konya", gruplar: ["Mısır"] },
  { ad: "Mısır", borsa: "Adana", satir: /^Mısır \(1\.Sınıf Serbest/, not: "1. sınıf, en düşük–en yüksek ortası" },
  { ad: "Mısır", borsa: "Polatlı", kod: /^114/ },
  { ad: "Arpa", borsa: "Gaziantep", re: /^ARPA$/ },
  { ad: "Arpa", borsa: "Konya", gruplar: ["Arpa"] },
  { ad: "Arpa", borsa: "Polatlı", kod: /^111/ },
  // Gaziantep yemlik buğday: dökerli ve kırık ayrı seri (denetim Y2: ikisinin ortalaması güne göre %25–50 zıplıyordu)
  { ad: "Yemlik buğday", borsa: "Gaziantep", tur: "dökerli", re: /^BUĞDAY ?\(DÖKERLİ\)$/ },
  { ad: "Yemlik buğday", borsa: "Gaziantep", tur: "kırık", re: /^BUĞDAY KIRIK$/ },
  { ad: "Yemlik buğday", borsa: "Konya", gruplar: ["Diğer Kırmızı Buğday", "Diğer Beyaz Buğday"], not: "düşük vasıflı" },
  { ad: "Yemlik buğday", borsa: "Polatlı", isim: /DÜŞÜK VASIFLI|STANDART DIŞI BUĞDAY/, not: "düşük vasıflı + standart dışı" },
  { ad: "Soya fasulyesi", borsa: "Gaziantep", re: /^SOYA FASULYES/ },
  { ad: "Soya fasulyesi", borsa: "Adana", satir: /^Soya Fasulyesi/, not: "en düşük–en yüksek ortası" },
  { ad: "Soya küspesi", borsa: "Gaziantep", re: /^SOYA KÜSPES/ },
  { ad: "DDGS", borsa: "Gaziantep", re: /DDGS/ },
  { ad: "Mısır gluten yemi (feed)", borsa: "Gaziantep", re: /^MISIR GLUTENİ YEMİ$/ },
  { ad: "Mısır gluteni (meal)", borsa: "Gaziantep", re: /^MISIR GLUTENİ$/ },
  { ad: "Ayçiçeği küspesi", borsa: "Gaziantep", re: /^AYÇİÇE(K|Ğİ) KÜSPES/ },
  // Pamuk tohumu küspesi (denetim 27.11.2026, O3): Gaziantep'te hiç işlem görmüyor (13.07–27.11 arası 97 bültende tek satır yok; pamuk adlı satırlar lif pamuk).
  // Boş seri kaldırıldı; bültende küspe/pamuk/çiğit adlı yeni bir satır çıkarsa günlükte "eşleşmeyen adlar" satırında görünür.
  // Adana çiğit = pamuk tohumunun kendisi (küspe değil; denetim Y3) → ayrı hammadde
  { ad: "Çiğit (pamuk tohumu)", borsa: "Adana", satir: /^Çiğit/, not: "en düşük–en yüksek ortası" },
  { ad: "Buğday kepeği", borsa: "Gaziantep", re: /^KEPEK \(BUĞDAY\)$/ },
  // --- Bölge genişletmesi (02.12.2026): her bölgede düzenli, kendiliğinden okunabilen kaynak. Ürün adları bültendeki yazımın büyük harflisiyle eşleşir. ---
  // İzmir Ticaret Borsası günlük tescil bülteni (metin PDF; 2–4 iş günü gecikmeli yayımlanır)
  { ad: "Mısır", borsa: "İzmir", re: /^MISIR YEMLİK$/ },
  { ad: "Arpa", borsa: "İzmir", re: /^ARPA YEMLİK$/ },
  { ad: "Yemlik buğday", borsa: "İzmir", re: /^BUĞDAY YEMLİK$/ },
  { ad: "Soya fasulyesi", borsa: "İzmir", re: /^SOYA FAS[UÜ]LYESİ$/ },
  { ad: "Soya küspesi", borsa: "İzmir", re: /^SOYA KÜSPESİ$/ },
  // İzmir "Mısır Gluten" (kullanıcı kararı 03.12.2026): 3 ayda 61 bültenin yalnız 3–4'ünde işlem var ve bülten yem mi un mu yazmıyor; fiyatı (13–18 TL/kg) Gaziantep
  // gluten yemi düzeyinde (gluten unu 26–32 TL/kg) olduğu için "gluten yemi (feed)" satırına yazılır. seyrek: sayfa ve bildirim bu seriyi "eskidi/şüpheli" diye uyarmaz, notu gösterir.
  // ("Pamuk Çekirdeği Küspesi" eklenmedi: aynı seyreklikte ve boş/tek noktalı seri istenmiyor.)
  { ad: "Mısır gluten yemi (feed)", borsa: "İzmir", re: /^MISIR GLUTEN$/, seyrek: true, not: "İzmir borsasında \"Mısır Gluten\" adıyla tescil (yem mi un mu yazmıyor; fiyatı gluten yemi düzeyinde); seyrek işlem" },
  // (denetim 03.12.2026, 14: aynı gün aynı adla 11,80–17,35 TL arası işlemler var; düşük ve yüksek proteinli küspe ayrılmıyor, ortalama karışıma göre 12–20 arası oynuyor. Okuma doğru; notu yazılır.)
  { ad: "Ayçiçeği küspesi", borsa: "İzmir", re: /^AYÇİÇEK TOHUMU KÜSPESİ$/, not: "düşük ve yüksek proteinli küspe aynı adla tescil ediliyor; ortalama karışıma göre oynar" },
  { ad: "Çiğit (pamuk tohumu)", borsa: "İzmir", re: /^PAMUK ÇEKİRDEĞİ YAĞLIK (ALICI|SATICI) DEPO$/ },
  { ad: "Buğday kepeği", borsa: "İzmir", re: /^BUĞDAY KEPEĞİ \(DÖKME\)$/ },
  // Mersin Ticaret Borsası günlük bülteni (03.12.2026; kullanıcının kendi bölgesi). Yalnız tüccar/müstahsil satışı ve enAz kg üstü işlemler (perakende ve numune satışları
  // fiyatı bozuyor: 25 kg'lık "mısır" 38 TL). Kepek dışındakiler ayda birkaç kez, büyük partilerle (liman malı) işlem görür: seyrek. İthal adlı satırlar ithal malın
  // Mersin'deki tüccar satışıdır (gümrük beyanı değil; beyan satış şekli "İTHAL" olan satırdır ve alınmaz). Arpa ve yemlik buğday eklenmedi: 3 ayda 2–3 küçük işlem,
  // "buğday kırığı/hasarlı" 4–15 TL arası (farklı mallar).
  { ad: "Buğday kepeği", borsa: "Mersin", re: /^BUĞDAY KEPEĞİ$/, enAz: 20000 },
  { ad: "Mısır", borsa: "Mersin", re: /^MISIR (DÖKME|YEMLİK( \(İTHAL\))?)$/, enAz: 50000, seyrek: true, not: "dökme + yemlik, 50 ton üstü işlemler; seyrek işlem" },
  { ad: "Soya küspesi", borsa: "Mersin", re: /^SOYA KÜSPESİ( İTHAL)?$/, enAz: 20000, seyrek: true, not: "ithal küspenin tüccar satışı; seyrek işlem" },
  { ad: "Soya fasulyesi", borsa: "Mersin", re: /^FASULYE \(?SOYA\)?( \(İTHAL\))?$/, enAz: 20000, seyrek: true, not: "ithal soyanın tüccar satışı; seyrek işlem" },
  // (Mersin ayçiçeği küspesi de eklenmedi: 3 ayda 20 ton üstü yalnız 2 işlem.)
  // Karaman ve Samsun ticaret borsaları günlük bülteni (aynı TOBB biçimi, metin PDF)
  { ad: "Mısır", borsa: "Karaman", re: /^MISIR SARI$/ },
  { ad: "Arpa", borsa: "Karaman", re: /^ARPA (BEYAZ|YEMLİK)/ },
  { ad: "Mısır", borsa: "Samsun", re: /^MISIR( YEMLİK)?$/ },
  { ad: "Arpa", borsa: "Samsun", re: /^ARPA( YEMLİK)?$/ },
  { ad: "Yemlik buğday", borsa: "Samsun", re: /^BUĞDAY (KIRIK|YEMLİK)$/, not: "kırık + yemlik" },
  { ad: "Buğday kepeği", borsa: "Samsun", re: /^BUĞDAY KEPEĞİ (DÖKME|KABA)$/ },
  // Çorum Ticaret Borsası (JSON)
  { ad: "Arpa", borsa: "Çorum", re: /^(YEMLİK )?ARPA$/ },
  { ad: "Yemlik buğday", borsa: "Çorum", re: /^(DÜŞÜK VASIFLI|STANDART DIŞI|YEMLİK) BUĞDAY$/, not: "düşük vasıflı + standart dışı + yemlik" },
  // Erzurum Ticaret Borsası (JSON, ürün geçmişi; az işlem)
  { ad: "Mısır", borsa: "Erzurum", slug: ["misir-hms-satis", "misir-hts-satis"] },
  { ad: "Arpa", borsa: "Erzurum", slug: ["arpa-hms-satis", "arpa-hts-satis"] },
  { ad: "Yemlik buğday", borsa: "Erzurum", slug: ["bugday-yemlik-hms-satis"] },
  // TÜRİB (Türkiye Ürün İhtisas Borsası) günlük bülteni: lisanslı depo ürün senedi (ELÜS) işlemleri, deponun bulunduğu ile göre bölgelenir.
  // Seri yalnız o bölgede işlem olduysa oluşur (bosAtla); "TÜRİB <bölge>" adıyla, aynı bölgedeki ticaret borsasının yanında ikinci kaynak.
  ...["Mısır", "Arpa", "Yemlik buğday", "Soya fasulyesi"].flatMap((ad) => ["Çukurova / Akdeniz", "Güneydoğu", "İç Anadolu", "Ege", "Marmara / Trakya", "Karadeniz", "Doğu Anadolu"].map((b) => (
    { ad, borsa: "TÜRİB " + b.split(" / ")[0], turib: b, bosAtla: true, not: ad === "Yemlik buğday" ? TURIB_YB_NOT : "lisanslı depo (ELÜS)" }))),
];
// Borsa → bölge (Fiyatlar sayfası bölge bölge gösterir). Bölge adları sabittir; arayüz bu adları kullanır.
export const BOLGELER = ["Çukurova / Akdeniz", "Güneydoğu", "İç Anadolu", "Ege", "Marmara / Trakya", "Karadeniz", "Doğu Anadolu"];
export const BORSA_BOLGE = { Gaziantep: "Güneydoğu", Konya: "İç Anadolu", "Polatlı": "İç Anadolu", Adana: "Çukurova / Akdeniz", Mersin: "Çukurova / Akdeniz", "İzmir": "Ege", Karaman: "İç Anadolu", Samsun: "Karadeniz", "Çorum": "Karadeniz", Erzurum: "Doğu Anadolu" };
export const borsaBolge = (u) => u.turib || BORSA_BOLGE[u.borsa] || (BOLGELER.find((b) => u.borsa === "TÜRİB " + b.split(" / ")[0]) || "");
// TÜRİB: lisanslı deponun ili → bölge
export const TURIB_IL = Object.fromEntries(Object.entries({
  "Çukurova / Akdeniz": "ADANA MERSİN HATAY OSMANİYE KAHRAMANMARAŞ ANTALYA ISPARTA BURDUR",
  "Güneydoğu": "GAZİANTEP ŞANLIURFA DİYARBAKIR MARDİN ADIYAMAN BATMAN SİİRT ŞIRNAK KİLİS",
  "İç Anadolu": "ANKARA KONYA ESKİŞEHİR KAYSERİ AKSARAY KARAMAN YOZGAT SİVAS NEVŞEHİR KIRŞEHİR KIRIKKALE NİĞDE ÇANKIRI",
  "Ege": "İZMİR AYDIN DENİZLİ MANİSA MUĞLA UŞAK KÜTAHYA AFYONKARAHİSAR",
  "Marmara / Trakya": "EDİRNE TEKİRDAĞ KIRKLARELİ İSTANBUL KOCAELİ SAKARYA BURSA BALIKESİR ÇANAKKALE BİLECİK YALOVA",
  "Karadeniz": "SAMSUN ÇORUM AMASYA TOKAT SİNOP KASTAMONU ORDU GİRESUN TRABZON RİZE ARTVİN BOLU DÜZCE ZONGULDAK BARTIN KARABÜK GÜMÜŞHANE BAYBURT",
  "Doğu Anadolu": "ERZURUM MALATYA ELAZIĞ ERZİNCAN VAN MUŞ BİTLİS BİNGÖL TUNCELİ AĞRI KARS IĞDIR ARDAHAN HAKKARİ",
}).flatMap(([b, L]) => L.split(" ").map((il) => [il, b])));
export const TURIB_URUN = [["Mısır", /^MISIR \d\.SINIF$/], ["Arpa", /^ARPA \d\.SINIF$/], ["Yemlik buğday", /^BUĞDAY .*DÜŞÜK VASIFLI$/], ["Soya fasulyesi", /^SOYA FASULYESİ \d\.SINIF$/]];
const sayi = (x) => parseFloat(String(x ?? "").replace(/\./g, "").replace(",", "."));
const bekle = (ms) => new Promise((s) => setTimeout(s, ms));
// İstek: süre sınırlı (ISTEK_SN ve aşamanın kalan süresi); HTTP hatasında 3, zaman aşımı/bağlantı hatasında 2 deneme, sonra sunucu "yanıt vermiyor" sayılır
// init: POST gibi ek istek ayarları (Mersin; denetim 03.12.2026, 13: Mersin okuyucusu çıplak fetch kullanıyordu, yeniden denemesi ve "yanıt vermiyor" atlaması yoktu)
async function getir(url, json, init) {
  for (let i = 0; ; i++) {
    const ms = istekSuresi(url);
    try {
      const r = await fetch(url, { ...(init || {}), headers: { ...UA, Accept: json ? "application/json" : "text/html", ...((init && init.headers) || {}) }, signal: AbortSignal.timeout(ms) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return json ? await r.json() : await r.text();
    } catch (e) {
      const ag = agHatasi(e);
      if (i >= (ag ? 1 : 2)) { if (ag) olu.add(new URL(url).host); throw e; }
      await bekle(1500 * (i + 1));
    }
  }
}
const metin = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
// Gaziantep: [{ad, ort, miktar, sekil}] — bültenin kendi tarihi istenen gün değilse (henüz yayımlanmadı / tatil) boş döner.
export function gaziantepSatirlar(html, gun) {
  const m = metin(html).match(/(\d{2})\.(\d{2})\.(\d{4}) ?- ?Günlük Bülten/);
  if (!m || `${m[3]}-${m[2]}-${m[1]}` !== gun) return [];
  const out = [];
  for (const tr of html.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const td = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map(metin);
    if (td.length < 8) continue;
    out.push({ ad: td[0].toLocaleUpperCase("tr-TR"), ort: sayi(td[3]), miktar: sayi(td[4]), birim: td[5], sekil: td[7].split(" ")[0] });
  }
  return out;
}
export function ortalama(satirlar) {
  let t = 0, m = 0;
  for (const x of satirlar) { if (!(x.ort > 0) || !(x.miktar > 0)) continue; t += x.ort * x.miktar; m += x.miktar; }
  return m > 0 ? Math.round((t / m) * 1000) / 1000 : null;
}
// Adana: günlük işlem fiyatları PDF'i (pdftotext -layout) → [{ad, ort}] ; "İşlem gerçekleşmemiştir" satırları atlanır.
export function adanaSatirlar(txt) {
  const out = [];
  for (const l of String(txt || "").split(/\r?\n/)) {
    const t = l.trim(), m = t.match(/^(\S.*?)\s{2,}(\d.*)$/);
    if (!m) continue;
    const v = (m[2].match(/\d{1,3},\d{3}/g) || []).map((x) => parseFloat(x.replace(",", ".")));
    if (v.length) out.push({ ad: m[1].trim(), ort: Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 1000) / 1000, miktar: 1 });
  }
  return out;
}
// Polatlı: BultenGunluk.ashx JSON {Bulten:[{UrunAdi, UrunKodu, OrtFiyat, Miktar, ...}]}; yalnız fiyatı olan alt satırlar.
export function polatliSatirlar(j) {
  return ((j && j.Bulten) || []).map((x) => ({ ad: String(x.UrunAdi || ""), kod: String(x.UrunKodu || ""), ort: sayi(x.OrtFiyat), miktar: sayi(x.Miktar) })).filter((x) => x.ort > 0 && x.miktar > 0);
}
// --- Bölge genişletmesi okuyucuları (02.12.2026). Hepsi [{ad (BÜYÜK HARF), ort (TL/kg), miktar (kg), birim, sekil}] döndürür. ---
const trBuyuk = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLocaleUpperCase("tr-TR");
// İzmir Ticaret Borsası günlük tescil bülteni (pdftotext -layout): "TARİH : 26.11.2026"; satır: ad, muamele adedi, en az, en çok, ortalama, miktar, birim, kıymet, satış şekli (1.338.496,00 yazımı)
export function tescilSatirlar(txt) {
  const T = String(txt || ""), tm = T.match(/TAR[İI]H\s*:\s*(\d{2})\.(\d{2})\.(\d{4})/), N = "(\\d[\\d.]*,\\d+)";
  const re = new RegExp("^\\s*(\\S.*?)\\s{2,}(\\d+)\\s+" + N + "\\s+" + N + "\\s+" + N + "\\s+" + N + "\\s+(\\S+)\\s+" + N + "\\s+(\\S.*?)\\s*$"), satirlar = [];
  for (const l of T.split(/\r?\n/)) {
    const m = l.match(re);
    if (m) satirlar.push({ ad: trBuyuk(m[1]), ort: sayi(m[5]), miktar: sayi(m[6]), birim: m[7], sekil: trBuyuk(m[9]) });
  }
  return { tarih: tm ? `${tm[3]}-${tm[2]}-${tm[1]}` : "", satirlar };
}
// TOBB ortak bülten biçimi (Karaman, Samsun; pdftotext -layout): "TarihAralığı:01/12/2026-01/12/2026" (tek gün olmalı);
// satır: ad, mahsul yılı, en az, en çok, ortalama, "Kilogram/", miktar, [yardımcı miktar], tutar (1,234.56), işlem sayısı, satış şekli (noktalı ondalık)
export function tobbSatirlar(txt) {
  const T = String(txt || ""), tm = T.match(/Tarih\s*Aral[ıi]ğ[ıi]\s*:\s*(\d{2})\/(\d{2})\/(\d{4})\s*-\s*(\d{2})\/(\d{2})\/(\d{4})/), satirlar = [];
  const tarih = tm && tm[1] === tm[4] && tm[2] === tm[5] && tm[3] === tm[6] ? `${tm[3]}-${tm[2]}-${tm[1]}` : "";
  for (const l of T.split(/\r?\n/)) {
    const m = l.match(/^\s*(\S.*?)\s{2,}(20\d{2})\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)\s+(\S+?)\/?\s+([\d.,]+)\s+(?:[\d.,]+\s+)?([\d.,]+[.,]\d{2})\s+(\d+)\s+(\S.*?)\s*$/);
    if (!m) continue;
    // Sayı yazımı bültenden bültene değişiyor: "1,161,595.50" ya da "7.111.334,00" → ondalık ayırıcı tutar sütunundan anlaşılır
    const n = m[8].at(-3) === "," ? sayi : (x) => parseFloat(String(x).replace(/,/g, ""));
    satirlar.push({ ad: trBuyuk(m[1]), ort: n(m[5]), miktar: n(m[7]), birim: /^kilogram/i.test(m[6]) ? "KG" : m[6], sekil: trBuyuk(m[10]) });
  }
  return { tarih, satirlar };
}
// Çorum Ticaret Borsası: /Bulten/Tarih?tarih=YYYY-AA-GG → {basarili, data:{tarih, urunler:[{urunAdi, ortalamaKgFiyat, toplamTonaj (kg)}]}}; başka günün verisi gelirse boş
export function corumSatirlar(j, gun) {
  const d = j && j.basarili && j.data;
  if (!d || String(d.tarih || "").slice(0, 10) !== gun) return [];
  return (d.urunler || []).map((x) => ({ ad: trBuyuk(x.urunAdi), ort: Math.round(+x.ortalamaKgFiyat * 1000) / 1000, miktar: +x.toplamTonaj, birim: "KG", sekil: "" })).filter((x) => x.ort > 0 && x.miktar > 0);
}
// Mersin Ticaret Borsası günlük bülteni: POST /SecilenTarih/GG-AA-YYYY → HTML tablo parçası. İstenen gün yanıttaki PDF düğmesinde yazar (Export('01-12-2026'));
// başka günün yanıtı alınmaz. Sütunlar: Ürün Cinsi | En Az | En Çok | Ortalama | Miktar | Birim | Tutar | Satış Şekli | Adet. Grup ve ara toplam satırlarında birim boştur (atlanır).
export function mersinSatirlar(html, gun) {
  const H = String(html || ""), tm = H.match(/Export\('(\d{2})-(\d{2})-(\d{4})'\)/);
  if (!tm || `${tm[3]}-${tm[2]}-${tm[1]}` !== gun) return [];
  const out = [];
  for (const tr of H.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const td = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map((x) => metin(varlikCoz(x)));
    if (td.length < 9 || !td[5]) continue;
    const ort = sayi(td[3].replace(/\s*TL$/i, "")), miktar = sayi(td[4]);
    if (ort > 0 && miktar > 0) out.push({ ad: trBuyuk(td[0]), ort, miktar, birim: trBuyuk(td[5]), sekil: trBuyuk(td[7]) });
  }
  return out;
}
// TÜRİB günlük bülteni (HTML): "NORMAL SEANS" sekmesindeki tablo (id="nav-home"). Sütunlar: Tarih | ISIN | Enstrüman Sınıfı | Önceki Kapanış | En Düşük | En Yüksek |
// Ağırlıklı Ortalama Fiyat | Kapanış | İşlem Adedi | İşlem Miktarı [KG] | Hacim | Lisanslı depo | İl | İlçe | İşlem Kodu. Sütun yeri başlıktan bulunur; başka günün satırı alınmaz.
export function turibSatirlar(html, gun) {
  const H = String(html || ""), i = H.indexOf('id="nav-home"');
  if (i < 0) return null; // sayfa beklenen biçimde değil (o gün "okundu" sayılmaz)
  const j = H.indexOf('id="nav-profile"', i), R = (j > i ? H.slice(i, j) : H.slice(i)).match(/<tr[\s\S]*?<\/tr>/g) || [];
  const B = ((R[0] || "").match(/<th[\s\S]*?<\/th>/g) || []).map(metin), kol = (re) => B.findIndex((b) => re.test(b));
  const kS = kol(/Enstrüman Sınıfı/), kO = kol(/Ağırlıklı Ortalama/), kM = kol(/İşlem Miktarı/), kI = kol(/^İl$/);
  if (kS < 0 || kO < 0 || kM < 0 || kI < 0) return null;
  const [y, m, d] = gun.split("-"), out = [];
  for (const tr of R.slice(1)) {
    const td = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map(metin);
    if (td.length <= Math.max(kS, kO, kM, kI) || td[0] !== `${d}.${m}.${y}`) continue;
    const ort = sayi(td[kO]), miktar = sayi(td[kM]);
    if (ort > 0 && miktar > 0) out.push({ ad: trBuyuk(td[kS]), il: trBuyuk(td[kI]), ort, miktar, birim: "KG", sekil: "" });
  }
  return out;
}
// Erzurum Ticaret Borsası ürün geçmişi: /api/v1/prices/history/<ürün> → {data:[{entry_date, avg_price, volume, volume_unit}]}. Birden çok liste (hububat
// müstahsil satışı + tüccar satışı) güne göre miktar ağırlıklı birleştirilir; 1 tondan küçük işlemler (perakende) alınmaz. → [[gün, TL/kg]]
export function erzurumSeri(listeler) {
  const G = new Map();
  for (const j of listeler || []) for (const x of (j && j.data) || []) {
    const d = String(x.entry_date || "").slice(0, 10), v = +x.avg_price, m = +x.volume;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !(v >= 1 && v <= 500) || !(m >= 1000) || !/^KG$/i.test(String(x.volume_unit || ""))) continue;
    (G.get(d) || G.set(d, []).get(d)).push({ ort: v, miktar: m });
  }
  return [...G.entries()].map(([d, L]) => [d, ortalama(L)]).filter(([, v]) => v != null).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
// İzmir bülten listesi (GetNewsletters yanıtındaki HTML): kart tarihi "26 Kasım" + "2026 · Perşembe" ve PDF bağlantısı → [[gün, yol]]
const AYLAR_TR = { ocak: "01", "şubat": "02", mart: "03", nisan: "04", "mayıs": "05", haziran: "06", temmuz: "07", "ağustos": "08", "eylül": "09", ekim: "10", "kasım": "11", "aralık": "12" };
const varlikCoz = (s) => String(s).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
export function izmirListe(html) {
  const out = [];
  for (const p of varlikCoz(html).split('bulten-card-date">').slice(1)) {
    const g = p.match(/^\s*(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)/), y = p.match(/bulten-card-date-sub">\s*(\d{4})/), l = p.match(/href="(\/uploads\/newsletters\/[^"]+\.pdf)"/i);
    const ay = g && AYLAR_TR[g[2].toLocaleLowerCase("tr-TR")];
    if (ay && y && l) out.push([`${y[1]}-${ay}-${g[1].padStart(2, "0")}`, l[1]]);
  }
  return out;
}
// Samsun bülten listesi: <a href="…/Icerik/Dosya/….pdf"><span class="file-title">24 Kasım 2026 Günlük Bülten</span> → [[gün, adres]]
export function samsunListe(html) {
  const out = [];
  for (const m of varlikCoz(html).matchAll(/<a href="(https:\/\/www\.samsuntb\.org\.tr\/Icerik\/Dosya\/[^"]+\.pdf)"[^>]*>\s*<span class="file-title">\s*(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+(\d{4})\s+Günlük Bülten/g)) {
    const ay = AYLAR_TR[m[3].toLocaleLowerCase("tr-TR")];
    if (ay) out.push([`${m[4]}-${ay}-${m[2].padStart(2, "0")}`, m[1]]);
  }
  return out;
}
// Akıl süzgeci: 1–500 TL/kg dışı satır atılır; 3 ve daha çok satırda ortancanın %60'ından düşük ya da 1,6 katından yüksek fiyat (yaş ürün, yazım hatası) atılır
export function ayikla(satirlar) {
  const L = (satirlar || []).filter((x) => x.ort >= 1 && x.ort <= 500 && x.miktar > 0);
  if (L.length < 3) return L;
  const s = L.map((x) => x.ort).sort((a, b) => a - b), o = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
  return L.filter((x) => x.ort >= o * 0.6 && x.ort <= o * 1.6);
}
// Günün piyasa satışı olmayan satış şekilleri: ithalat/ihracat beyanı (İA, İTHAL…), fabrika/sanayici kendi malı (F.F, S.S), vadeli/alivre (V, AVSA, ALVT),
// geç tescil (…GT: eski tarihli satışın sonradan kaydı), TMO satışı (destekli fiyat)
// Mersin'de satış şekli açık yazılır: yalnız tüccar ve müstahsil satışı piyasa fiyatıdır (İTHAL = gümrük beyanı, KAMU = kamu satışı, T.G.T / M.G.T / İ.G.T = geç tescil)
export const MERSIN_SATIS = /^(TACİR|MÜSTAHSIL|MÜSTAHSİL)$/;
export const SATIS_DEGIL = /^(İA|F\.F|S\.S|GFU|V|AVSA|ALVT)$|GT$|TMO|İTH|İHR/;
// Ortalamaya giren satırlar ([{ort, miktar}]); o borsanın verisi yoksa null. (Adana'da satır değil hazır en düşük–en yüksek ortası vardır: urunFiyati'nda.)
export function urunSatirlari(u, K) {
  if (u.turib) {
    const T = K && K["TÜRİB"], re = (TURIB_URUN.find(([ad]) => ad === u.ad) || [])[1];
    return T && re ? ayikla(T.filter((x) => re.test(x.ad) && TURIB_IL[x.il] === u.turib)) : null;
  }
  const L = K && K[u.borsa];
  if (!L) return null;
  if (u.borsa === "Mersin") return ayikla(L.filter((x) => u.re.test(x.ad) && MERSIN_SATIS.test(x.sekil || "") && /^KG$/i.test(x.birim || "") && x.miktar >= (u.enAz || 0)));
  if (u.borsa === "İzmir" || u.borsa === "Karaman" || u.borsa === "Samsun" || u.borsa === "Çorum")
    return ayikla(L.filter((x) => u.re.test(x.ad) && !/İTHAL/.test(x.ad) && !SATIS_DEGIL.test(x.sekil || "") && /^KG$/i.test(x.birim || "") && (!u.ust || x.ort <= u.ust)));
  // Satış şekli "İTH…" (İTHAL = ithalat gümrük beyanı, İTHGT = aynısının geç tescili) borsadaki satış değildir (denetim 27.11.2026, Y2:
  // 24 bin tonluk tek İTHGT beyanı 159 tonluk gerçek satışı ezdi, soya 29,546 yerine 22,338 göründü).
  if (u.borsa === "Gaziantep") return L.filter((x) => u.re.test(x.ad) && !/^İTH/.test(String(x.sekil || "").toLocaleUpperCase("tr-TR")) && (!x.birim || /KG/i.test(x.birim)));
  if (u.borsa === "Konya") return L.filter((x) => u.gruplar.includes(x.GrupAdi)).map((x) => ({ ort: sayi(x.OrtFiyat), miktar: sayi(x.Miktar) }));
  if (u.borsa === "Polatlı") return L.filter((x) => (u.kod ? u.kod.test(x.kod) : u.isim.test(x.ad)));
  return null;
}
export function urunFiyati(u, K) {
  if (!u.turib && u.borsa === "Adana") { const L = K && K.Adana, x = L ? L.find((r) => u.satir.test(r.ad)) : null; return x ? x.ort : null; }
  const L = urunSatirlari(u, K);
  return L ? ortalama(L) : null;
}
// Günün işlem miktarı (ton, bir ondalık): yalnız birimi kg olduğu bültende açıkça yazan kaynaklarda (Mersin, İzmir, Karaman, Samsun, Çorum, TÜRİB; Gaziantep'te birim KG ise).
// Seride "mik": [gün, ton] olarak yalnız SON günün miktarı durur. Sayfa bununla büyük partili (100 ton ve üstü; fiyat.js MIKB) gerçek fiyatı "tek işlemde sıçrama" diye
// şüpheli saymaz (denetim 03.12.2026, 15: Mersin kepek 13,70 TL 430 tonluk gerçek satıştı, "sıçrama" işareti aldı). Konya, Polatlı, Adana ve Erzurum'da yazılmaz (null).
export const MIK_KAYNAK = /^(Mersin|İzmir|Karaman|Samsun|Çorum|Gaziantep)$/;
export function urunMiktari(u, K) {
  if (!u.turib && !MIK_KAYNAK.test(u.borsa)) return null;
  const L = urunSatirlari(u, K);
  if (!L) return null;
  let m = 0;
  for (const x of L) { if (!(x.ort > 0) || !(x.miktar > 0)) continue; if (u.borsa === "Gaziantep" && !/^KG$/i.test(String(x.birim || "").trim())) return null; m += x.miktar; }
  return m > 0 ? Math.round(m / 100) / 10 : null;
}
// Bir günün fiyatını (ve varsa miktarını) seriye yazar: aynı günün eski kaydı değişir, seri sıralı kalır. v == null ise dokunmaz (boş/başka günün bülteni önceki fiyatı silmez; denetim O7).
export function seriyeYaz(S, gun, v, mik, enEski) {
  if (v == null) return false;
  const s = S.seri.filter(([dd]) => dd !== gun);
  s.push([gun, v]);
  s.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  S.seri = enEski ? s.filter(([dd]) => dd >= enEski) : s;
  const son = S.seri.length ? S.seri[S.seri.length - 1][0] : "";
  if (son === gun) { if (mik != null) S.mik = [gun, mik]; else delete S.mik; } else if (S.mik && S.mik[0] !== son) delete S.mik;
  return true;
}
export const gunEkle = (d, n) => { const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const isGunu = (g) => { const w = new Date(g + "T00:00:00Z").getUTCDay(); return w > 0 && w < 6; };
// TÜRİB günlük tarama (denetim 03.12.2026, 1, 4 ve 13). Eski döngü her çalıştırmada "son işlem günü − 1"den başlıyor, işlemsiz (tatil) günde ilerlemiyordu: çalıştırma başına
// 3 gün sığdığı için tek bir iş günü tatili (ilk: 1 Ocak 2027) seriyi kalıcı durduruyordu; 503 alınan güne de bir daha dönülmüyordu. Şimdi durum yurtici.turib'de tutulur:
//   bakilan = kesinleşmiş son gün. O güne kadarki her iş günü ya okundu, ya yayımlanmış boş bültendi (tatil / işlem yok), ya da hata alıp "eksik" listesine yazıldı. Boş günde de ilerler.
//   eksik   = hata alınan (HTTP 503, zaman aşımı, bozuk sayfa) geçmiş günler. Sonraki çalıştırmalarda en yenisinden başlayarak çalıştırma başına en çok TURIB_EKSIK_DENE gün
//             yeniden denenir (o.eksikDene; çağıran 3 saatte bir açar), okununca listeden düşer; TURIB_GERI günden eskisi bırakılır.
// Her çalıştırma bakilan'dan sonraki iş günlerini sırayla okur. Bugünün günü kesinleşmez (seans sürüyor olabilir): ertesi gün bir kez daha okunup kesinleşir; yani dün her
// çalıştırmada değil, günde bir kez yeniden okunur. Bugünün henüz yayımlanmamış sayfası (tablo yok → null) hata sayılmaz: günlüğe yazılmaz, hata sınırını harcamaz.
// Bir çalıştırmada TURIB_HATA hata olursa (site kapalı) kalan günler sonraki çalıştırmaya kalır. d = {kontrol (son işlem günü), bakilan, eksik}; yerinde güncellenir.
// o = {bugun, ilkGun, getir(gun) → satırlar | null, yaz(satırlar, gun), kalan() → aşamanın kalan süresi (ms), bekle(ms), vazgec(e), log(metin), eksikDene}
export const TURIB_GERI = 45, TURIB_EKSIK_DENE = 2, TURIB_HATA = 2, TURIB_ARA = 5500, TURIB_PAY = 12000;
export async function turibTara(d, o) {
  const G = /^\d{4}-\d{2}-\d{2}$/, sinir = gunEkle(o.bugun, -TURIB_GERI), log = o.log || (() => {}), E0 = (Array.isArray(d.eksik) ? d.eksik : []).filter((g) => G.test(String(g)));
  const birak = E0.filter((g) => g < sinir);
  if (birak.length) log("TÜRİB: " + TURIB_GERI + " günden eski eksik günler bırakıldı: " + birak.join(", "));
  d.eksik = [...new Set(E0.filter((g) => g >= sinir && g < o.bugun))].sort();
  const bas = G.test(String(d.bakilan || "")) ? gunEkle(d.bakilan, 1) : G.test(String(d.kontrol || "")) ? d.kontrol : gunEkle(o.bugun, -o.ilkGun), isler = [];
  for (let g = bas; g <= o.bugun; g = gunEkle(g, 1)) if (isGunu(g)) isler.push([g, "yeni"]);
  if (o.eksikDene !== false) d.eksik.filter((g) => g < bas).reverse().slice(0, TURIB_EKSIK_DENE).forEach((g) => isler.push([g, "eksik"]));
  const R = { okunan: 0, bos: 0, hata: 0, istek: 0, eksikDenendi: 0, bitti: true, kalan: "" };
  let ilerle = true;
  for (const [gun, tur] of isler) {
    if (o.kalan() < TURIB_PAY + (R.istek ? TURIB_ARA : 0)) { R.bitti = false; R.kalan = gun; break; }
    if (R.istek) await o.bekle(TURIB_ARA);
    R.istek++;
    if (tur === "eksik") R.eksikDenendi++;
    let kesin = false;
    try {
      const T = await o.getir(gun);
      if (T === null && gun < o.bugun) throw new Error("sayfa beklenen biçimde değil");
      if (T !== null) {
        if (T.length) { o.yaz(T, gun); R.okunan++; if (!(String(d.kontrol || "") >= gun)) d.kontrol = gun; } else R.bos++;
        d.eksik = d.eksik.filter((g) => g !== gun);
        kesin = gun < o.bugun;
      }
    } catch (e) {
      if (o.vazgec && o.vazgec(e)) { R.bitti = false; R.kalan = gun; break; }
      R.hata++;
      log("TÜRİB " + gun + " " + (e && e.message) + (gun < o.bugun ? " (eksik günler listesinde; sonraki çalıştırmalarda yeniden denenecek)" : ""));
      if (gun < o.bugun) { if (!d.eksik.includes(gun)) { d.eksik.push(gun); d.eksik.sort(); } kesin = true; }
    }
    if (tur === "yeni") { if (kesin && ilerle) d.bakilan = gun; else ilerle = false; }
    if (R.hata >= TURIB_HATA) { const i = isler.findIndex((x) => x[0] === gun && x[1] === tur); if (i < isler.length - 1) { R.bitti = false; R.kalan = isler[i + 1][0]; } break; }
  }
  return R;
}
// Bozuk nokta dosyaya yazılmaz (denetim 03.12.2026, 12): tarihi okunmayan, sayı olmayan, sıfır/eksi ya da ileri tarihli (yarından sonrası) noktalar atılır.
// Bugünkü okuyucular bunları üretmiyor; bir kaynak biçim değiştirirse sayfada "NaN" ya da "▼100%" görünmesin diye son kapı. veriTemizle → atılan nokta sayısı
export function seriGecerli(L, enGec) {
  return Array.isArray(L) ? L.filter((p) => Array.isArray(p) && /^\d{4}-\d{2}-\d{2}$/.test(String(p[0])) && typeof p[1] === "number" && isFinite(p[1]) && p[1] > 0 && p[0] <= enGec) : L;
}
export function veriTemizle(v, bugunG) {
  const enGec = gunEkle(bugunG, 1);
  let n = 0;
  const t = (o, k) => { if (o && Array.isArray(o[k])) { const y = seriGecerli(o[k], enGec); n += o[k].length - y.length; o[k] = y; } };
  t(v, "usdtry");
  for (const u of v.urunler || []) t(u, "seri");
  for (const u of (v.yurtici && v.yurtici.urunler) || []) t(u, "seri");
  if (v.motorin) t(v.motorin, "seri");
  return n;
}
// Aynı tarihe iki kayıt (kontrol 18.11.2026): Yahoo gece seansının anlık fiyatını bir önceki günün tarihiyle ikinci kez veriyor
// ([18.11 kapanış], [18.11 gece seansı]). İkincisi ertesi günün henüz bitmemiş fiyatıdır; ilki (kapanış) tutulur, yoksa "günlük +%2,6" diye sahte hareket çıkıyordu.
// Eski kayıtların düzeltmesi (denetim 27.11.2026, Y2): İTHGT beyanının karıştığı 4 nokta. Betik yalnız son 5 günü yeniden okuduğu için
// kendiliğinden düzelmez; kayıtlı değer hâlâ hatalı rakamsa doğrusu yazılır (null = o gün yalnız beyan vardı, kayıt silinir). Doğrular bültenlerden hesaplandı.
export const BORSA_DUZELTME = [
  ["Soya fasulyesi|Gaziantep", "2026-07-17", 28.61, null],
  ["Ayçiçeği küspesi|Gaziantep", "2026-07-30", 12.071, 14.2],
  ["Ayçiçeği küspesi|Gaziantep", "2026-10-14", 15.396, 16.716],
  ["Soya fasulyesi|Gaziantep", "2026-11-20", 22.338, 29.546],
];
export function borsaDuzelt(urunler) {
  const yapilan = [];
  for (const [k, gun, yanlis, dogru] of BORSA_DUZELTME) {
    const u = (urunler || []).find((x) => x.ad + "|" + x.borsa + (x.tur ? "|" + x.tur : "") === k), i = u ? u.seri.findIndex(([d, v]) => d === gun && v === yanlis) : -1;
    if (i < 0) continue;
    if (dogru == null) u.seri.splice(i, 1); else u.seri[i] = [gun, dogru];
    yapilan.push(k + " " + gun + ": " + yanlis + " → " + (dogru == null ? "silindi" : dogru));
  }
  return yapilan;
}
export function gunTekil(L) {
  const out = [];
  for (const p of L) if (!out.length || out[out.length - 1][0] !== p[0]) out.push(p);
  return out;
}
// Bitmemiş gün (denetim 27.11.2026, Y1): Yahoo son satırda günün ANLIK fiyatını verir; Chicago'da bu rakam kesinleşen kapanıştan %3–4 farklı
// çıkabiliyor (mısır 179,6 → 173,1) ve gün boyu "Mısır Chicago +%5" diye sahte uyarı üretiyordu. bitmis (şimdiki an, ms) verilirse son günün satırı
// yalnız gün bittiyse alınır: (a) aynı tarihe iki satır varsa ilki kapanıştır (akşam seansı başlamış), alınır; (b) tek satırsa ve tarihi borsanın
// saatine göre bugünse ya da zamanı Yahoo'nun "son işlem anı" (meta.regularMarketTime) ise anlık fiyattır, atılır. Kur için bitmis verilmez (anlık kur istenir).
export function yahooSeri(j, bitmis) {
  const res = j && j.chart && j.chart.result && j.chart.result[0];
  if (!res) throw new Error("yanıt boş");
  const ts = res.timestamp || [], cl = ((res.indicators && res.indicators.quote && res.indicators.quote[0]) || {}).close || [];
  const out = [];
  // Tarih borsanın kendi saat diliminde (denetim K7: kur yaz aylarında Greenwich'e göre bir gün geride, Pazar tarihli kaydediliyordu)
  const tz = (res.meta && res.meta.exchangeTimezoneName) || "UTC";
  const gun = (t) => { try { return new Date(t * 1000).toLocaleDateString("en-CA", { timeZone: tz }); } catch { return new Date(t * 1000).toISOString().slice(0, 10); } };
  ts.forEach((t, k) => { const v = cl[k]; if (v != null && isFinite(v)) out.push([gun(t), v, t]); });
  const tek = gunTekil(out);
  if (bitmis != null && tek.length) {
    const son = tek[tek.length - 1], cift = out.filter((p) => p[0] === son[0]).length > 1, canli = res.meta && +res.meta.regularMarketTime;
    if (!cift && (son[0] >= gun(bitmis / 1000) || (canli > 0 && Math.abs(son[2] - canli) <= 60))) tek.pop();
  }
  return tek.map(([d, v]) => [d, v]);
}
// Chicago serisini önceki kayıtla birleştirir (denetim 27.11.2026, Y1). eskiU: önceki dosyadaki ürün; yeni: Yahoo'dan gelen bitmiş günler (TL/ton); bugun: çalıştırma günü.
// "kesin" = bu kuralla yazılmış son gün. Önceki kayıtta "kesin" yoksa (eski betiğin dosyası: son gün geçici olabilir) Yahoo'nun bitmiş günleri olduğu gibi alınır.
// Varsa, kayıtlı son CBOT_PENCERE günde: Yahoo'nun o yanıtta vermediği gün silinmez (Pazar günleri kapanış satırı boş geliyor); kayıtlı rakamdan %2'den çok
// farklı gelen rakam yazılmaz, günlüğe not düşülür (Pazar günü 20.11 mısır 171,1 → 176,7 olup Pazartesi geri dönmüştü). Aynı yeni rakam (±%0,5)
// CBOT_GUN ayrı günde gelirse kaynağın gerçek düzeltmesi sayılıp kabul edilir (yanlış bir rakam sonsuza dek kilitlenmesin).
export const CBOT_SAPMA = 0.02, CBOT_GUN = 3, CBOT_PENCERE = 10;
export function chicagoBirlestir(eskiU, yeni, bugun) {
  if (!eskiU || !eskiU.kesin || !Array.isArray(eskiU.seri)) return { seri: yeni, bekleyen: null, not: [], ilk: true };
  const E = eskiU.seri.filter(([d]) => d <= eskiU.kesin).slice(-CBOT_PENCERE), M = new Map(yeni), bek = {}, not = [];
  for (const [d, e] of E) {
    const y = M.get(d);
    if (y == null) { M.set(d, e); continue; }
    if (!(e > 0) || Math.abs(y / e - 1) <= CBOT_SAPMA) continue;
    const b = eskiU.bekleyen && eskiU.bekleyen[d], ayni = b && b.v > 0 && Math.abs(y / b.v - 1) <= 0.005;
    const gunler = [...new Set([...(ayni ? b.gunler || [] : []), bugun])].sort(), fark = (y / e - 1) * 100;
    if (gunler.length >= CBOT_GUN) { not.push(`${d}: ${e} → ${y} (${CBOT_GUN} ayrı gün aynı rakam geldi; kabul edildi)`); continue; }
    M.set(d, e); bek[d] = { v: y, gunler };
    not.push(`${d}: kesinleşmiş ${e} yerine ${y} geldi (${fark > 0 ? "+" : ""}${fark.toFixed(1)}%); yazılmadı (${gunler.length}/${CBOT_GUN} gün)`);
  }
  return { seri: [...M.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)), bekleyen: Object.keys(bek).length ? bek : null, not, ilk: false };
}
async function seri(sembol, bitmis) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sembol)}?range=2y&interval=1d`;
  let son;
  for (let i = 0; i < 2; i++) {
    try {
      const out = yahooSeri(await getir(url, true), bitmis);
      if (out.length < 20) throw new Error("az veri: " + out.length);
      return out;
    } catch (e) { son = e; if (vazgec(e) || agHatasi(e)) break; await bekle(2000 * (i + 1)); }
  }
  throw son;
}
// V280 (kullanıcı isteği 15.12.2026: FOB'u olmayan hammaddelere FOB): ABD Tahıl Konseyi (U.S. Grains & BioProducts Council) haftalık
// "Market Perspectives" PDF'i (pdftotext -layout). Fiyatlar teklif göstergesidir (World Perspectives, Inc.), $/metrik ton; sevkiyat aylarından ilk fiyatı olan alınır.
export const USGC = [
  { ad: "DDGS", merkez: "ABD Körfez FOB (ABD Tahıl Konseyi, haftalık)", alan: "ddgsGulf" },
  { ad: "DDGS", merkez: "ABD çıkışlı Türkiye limanına teslim C&F (ABD Tahıl Konseyi, haftalık)", alan: "ddgsTr" },
  { ad: "Mısır gluten yemi (feed)", merkez: "ABD Körfez FOB New Orleans (ABD Tahıl Konseyi, haftalık)", alan: "cgf" },
  { ad: "Mısır gluteni (meal)", merkez: "ABD Körfez FOB New Orleans (ABD Tahıl Konseyi, haftalık)", alan: "cgm" },
];
const USGC_AY = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
// Rapor listesi sayfası → en yeni haftanın yazı adresi (adresteki tarihe göre)
export function usgcSonYazi(html) {
  let en = null;
  for (const m of String(html).matchAll(/href="(https:\/\/(?:www\.)?grains\.org\/market_perspectives\/market-perspectives-([a-z]+)-(\d{1,2})-(\d{4})\/?)"/g)) {
    const ay = USGC_AY[m[2]]; if (!ay) continue;
    const t = `${m[4]}-${String(ay).padStart(2, "0")}-${m[3].padStart(2, "0")}`;
    if (!en || t > en.tarih) en = { tarih: t, url: m[1] };
  }
  return en;
}
export function usgcPdf(html) { const m = String(html).match(/href="(https:\/\/(?:www\.)?grains\.org\/wp-content\/uploads\/[^"]+MP[^"\/]*\.pdf)"/i); return m ? m[1] : null; }
export function usgcOku(txt) {
  const L = String(txt).split(/\r?\n/), sonuc = {};
  const tm = String(txt).match(/DDGS Price Table\s+([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})\s*\(USD\/MT\)/);
  if (!tm || !USGC_AY[tm[1].toLowerCase()]) return null;
  const tarih = `${tm[3]}-${String(USGC_AY[tm[1].toLowerCase()]).padStart(2, "0")}-${tm[2].padStart(2, "0")}`;
  // satırın sonundaki ay sütunları: ilk sayı olan (N/A atlanır)
  const ilk = (satir, alt, ust) => { const k = satir.trim().split(/\s{2,}/).slice(1); if (!k.length || !k.every((x) => /^(N\/A|\$?\d{2,4}(\.\d+)?)$/.test(x))) return null; for (const x of k) { const v = parseFloat(x.replace("$", "")); if (isFinite(v)) return v >= alt && v <= ust ? v : null; } return null; };
  const bul = (bas, satirRe, alt, ust, uzak) => { const i = bas < 0 ? -1 : L.findIndex((x, n) => n > bas && n <= bas + uzak && satirRe.test(x.trim())); return i < 0 ? null : ilk(L[i], alt, ust); };
  const d = L.findIndex((x) => /DDGS Price Table/.test(x));
  const g = bul(d, /^FOB Vessel GULF\b/, 100, 800, 12), tr = bul(d, /^Bulk DDGS C&F Turkiye\b/, 100, 900, 40);
  if (g) sonuc.ddgsGulf = g;
  if (tr) sonuc.ddgsTr = tr;
  // Gluten tabloları yalnız "All quotes are FOB Vessel U.S. in $/MT" notu varsa okunur
  if (/All quotes are FOB Vessel U\.S\. in \$\/MT/.test(txt)) {
    const f = bul(L.findIndex((x) => /Corn Gluten Feed Pellets \(CGFP\)/.test(x)), /^New Orleans\b/, 80, 700, 3);
    const m = bul(L.findIndex((x) => /Corn Gluten Meal \(CGM\)/.test(x)), /^New Orleans\b/, 200, 1500, 3);
    if (f) sonuc.cgf = f;
    if (m) sonuc.cgm = m;
  }
  return Object.keys(sonuc).length ? { tarih, fiyat: sonuc } : null;
}
// Yurt dışı (ABD iç piyasa, haftalık): USDA AMS "National Grain and Oilseed Processor Feedstuff Report" (AMS_3511).
// Ürün başlığının altındaki bölge satırlarından "Average" sütunu; yalnız FOB satırları; $/kısa ton → $/ton.
export const USDA = [
  { ad: "DDGS", baslik: /^Corn Distillers Dried Grain/ },
  { ad: "Mısır gluten yemi (feed)", baslik: /^Corn Gluten Feed Pellets/ },
  { ad: "Mısır gluteni (meal)", baslik: /^Corn Gluten Meal/ },
  { ad: "Ayçiçeği küspesi", baslik: /^Sunflower Meal/ },
  { ad: "Pamuk tohumu küspesi", baslik: /^Cottonseed Meal/ },
  { ad: "Buğday kepeği", baslik: /^Wheat Middlings/, rapor: "3512" },
];
export function usdaOku(txt) {
  const tm = txt.match(/Report for \d{1,2}\/\d{1,2}\/\d{4}\s*-\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!tm) return null;
  const tarih = `${tm[3]}-${tm[1].padStart(2, "0")}-${tm[2].padStart(2, "0")}`, sonuc = {}, atlanan = [];
  let urun = null;
  for (const satir of txt.split(/\r?\n/)) {
    const t = satir.trim();
    if (!t || /National Grain and Oilseed|Market News|Dept\. of Ag|Email us|^Source:|General inquiries|https?:\/\/|^Page \d/.test(t)) continue;
    if (/^\s{25,}\S/.test(satir) && !/\d{2}\.\d{2}/.test(t)) { urun = USDA.find((u) => u.baslik.test(t)) || null; continue; }
    if (!urun || !/\bFOB/.test(satir)) continue;
    // Sütun yeri sayfadan sayfaya kaydığı için (V308) konuma değil sıraya bakılır: baz (…F) ve değişim (UP/DN …) çıkınca
    // satırda sırayla "en düşük–en yüksek" (ya da tek fiyat), Average ve varsa Year Ago kalır. Ortalama aralığın dışındaysa satır alınmaz.
    const S = t.replace(/-?[\d,]+\.\d+F\b/g, " ").replace(/\b(?:UP|DN)\s+[\d,]+\.\d+/g, " ").match(/[\d,]+\.\d{2}(?:-[\d,]+\.\d{2})?/g) || [];
    if (S.length < 2) { if (!/^FOB:/.test(t)) atlanan.push(t.replace(/\s+/g, " ")); continue; }
    const ar = S[0].split("-").map((x) => parseFloat(x.replace(/,/g, ""))), v = parseFloat(S[1].replace(/,/g, ""));
    if (!(v > 0) || S[1].includes("-") || v < ar[0] - 0.01 || v > ar[ar.length - 1] + 0.01) { atlanan.push(t.replace(/\s+/g, " ")); continue; }
    (sonuc[urun.ad] = sonuc[urun.ad] || []).push(v);
  }
  const out = {};
  for (const [ad, L] of Object.entries(sonuc)) out[ad] = Math.round((L.reduce((a, b) => a + b, 0) / L.length) * 1.10231131 * 100) / 100;
  return { tarih, fiyat: out, ...(atlanan.length ? { atlanan } : {}) }; // atlanan: okunamayan FOB satırları (günlüğe yazılır, sessizce düşmez)
}
export function cepeaTablo(html) {
  const t = (html.match(/<table[\s\S]*?<\/table>/) || [""])[0], out = [];
  for (const tr of t.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const td = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map(metin);
    const m = td[0] && td[0].match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m || td.length < 5) continue;
    const usd = sayi(td[4]);
    if (usd > 0) out.push([`${m[3]}-${m[2]}-${m[1]}`, Math.round((usd * 1000) / 60 * 100) / 100]);
  }
  return out.sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
// Arjantin tarım bakanlığı (MAGyP) "Cotizaciones Diarias": FOB Arjantin limanları, US$/ton.
// Ürün başlığından sonraki "DEL DIA" satırı: [etiket, liman, kamara $/t, tohum FOB, emb., yağ, yan ürün (küspe), ...]
const AYLAR_ES = { ene: "01", feb: "02", mar: "03", abr: "04", may: "05", jun: "06", jul: "07", ago: "08", sep: "09", set: "09", oct: "10", nov: "11", dic: "12" };
// Arjantin resmî FOB servisi (V279): https://www.magyp.gob.ar/…/ws/ssma/precios_fob.php?Fecha=gg/aa/yyyy → {posts:[{posicion, precio, mesDesde, …}]}.
// Günlük tabloda olmayan yemlik arpa (gümrük pozisyonu 1003.90.80, dökme) buradan okunur; en yakın yükleme dönemi ilk kayıttır.
export function magypResmi(j, pozisyon) {
  const L = ((j && j.posts) || []).filter((x) => x && String(x.posicion || "").startsWith(pozisyon) && x.precio >= 50 && x.precio <= 2000);
  if (!L.length) return null;
  L.sort((a, b) => (a["añoDesde"] - b["añoDesde"]) || (a.mesDesde - b.mesDesde));
  return L[0].precio;
}
export function magypFob(html) {
  const out = {};
  let urun = null;
  for (const tr of String(html).match(/<tr[\s\S]*?<\/tr>/gi) || []) {
    const td = (tr.match(/<t[dh][\s\S]*?<\/t[dh]>/gi) || []).map(metin);
    const dm = td.length === 1 && td[0].match(/^(\d{2})-([a-z]{3})-(\d{2})$/i);
    if (dm && AYLAR_ES[dm[2].toLowerCase()]) { out.tarih = `20${dm[3]}-${AYLAR_ES[dm[2].toLowerCase()]}-${dm[1]}`; continue; }
    if (td.length === 1 && /^[A-ZÁÉÍÓÚÑ ]{3,}$/.test(td[0])) { urun = td[0].trim(); continue; }
    if (urun && td[0] === "DEL DIA" && td.length >= 7) {
      // Sayı yazımı günden güne değişiyor: "1.175,00" (virgül ondalık) ya da "403.00" (nokta ondalık).
      const v = (x) => { const t = String(x || "").trim(); const n = /,/.test(t) ? sayi(t) : /^\d+\.\d{1,2}$/.test(t) ? parseFloat(t) : sayi(t); return n >= 30 && n <= 5000 ? n : null; };
      out[urun] = { tohum: v(td[3]), kuspe: v(td[6]), golfo: v(td[7]) }; // golfo: aynı tablonun "FOB Golfo de México" sütunu (ABD Körfez FOB, tohum)
      urun = null;
    }
  }
  return out.tarih ? out : null;
}
// CEPEA sayfasındaki grafik verisi: son 60 iş gününün R$/60 kg değerleri (yeniden eskiye, tarihsiz).
// Tarihler Brezilya iş günlerinden üretilir; sayfadaki tablonun 15 günüyle birebir eşleşmezse kullanılmaz.
const BR_TATIL = new Set(["2026-01-01", "2026-02-16", "2026-02-17", "2026-04-03", "2026-04-21", "2026-05-01", "2026-06-04", "2026-09-07", "2026-10-12", "2026-11-02", "2026-11-20", "2026-12-25",
  "2027-01-01", "2027-02-08", "2027-02-09", "2027-03-26", "2027-04-21", "2027-05-27", "2027-09-07", "2027-10-12", "2027-11-02", "2027-11-15", "2027-11-20", "2027-12-25"]);
export function cepeaGecmis(html) {
  const m = String(html).match(/valor_array\[0\]\s*=\s*\[([^\]]+)\]/);
  if (!m) return null;
  const R = m[1].split(",").map((x) => parseFloat(x)).filter((x) => x > 0);
  const t = (String(html).match(/<table[\s\S]*?<\/table>/) || [""])[0], tab = [];
  for (const tr of t.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    const td = (tr.match(/<td[\s\S]*?<\/td>/g) || []).map(metin), dm = td[0] && td[0].match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dm && td.length >= 2) tab.push([`${dm[3]}-${dm[2]}-${dm[1]}`, sayi(td[1])]);
  }
  if (tab.length < 5 || !R.length) return null;
  const gunler = []; let d = tab[0][0];
  while (gunler.length < R.length) {
    const g = new Date(d + "T00:00:00Z").getUTCDay();
    if (g !== 0 && g !== 6 && !BR_TATIL.has(d)) gunler.push(d);
    const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() - 1); d = x.toISOString().slice(0, 10);
  }
  for (let i = 0; i < tab.length && i < R.length; i++) if (tab[i][0] !== gunler[i] || Math.abs(tab[i][1] - R[i]) > 0.005) return null;
  return gunler.map((g, i) => [g, R[i]]).reverse();
}
// Ham PDF/ikili dosya: süre sınırlı; 404 → null
async function getirIkili(url) {
  const ms = istekSuresi(url);
  let r;
  try { r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(ms) }); } catch (e) { if (agHatasi(e)) olu.add(new URL(url).host); throw e; }
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("HTTP " + r.status);
  return Buffer.from(await r.arrayBuffer());
}
// Sayfa dosyası: her seri son SAYFA_GUN güne kısaltılır
export function sayfaKes(v, bugunG) {
  const s = new Date(Date.parse(bugunG + "T00:00:00Z") - SAYFA_GUN * 864e5).toISOString().slice(0, 10);
  const k = (L) => (Array.isArray(L) ? L.filter(([d]) => d >= s) : L);
  return { ...v, usdtry: k(v.usdtry), urunler: (v.urunler || []).map((u) => ({ ...u, seri: k(u.seri) })),
    ...(v.yurtici ? { yurtici: { ...v.yurtici, urunler: v.yurtici.urunler.map((u) => ({ ...u, seri: k(u.seri) })) } } : {}),
    ...(v.motorin ? { motorin: { ...v.motorin, seri: k(v.motorin.seri) } } : {}) };
}
// Vadeli borsa (CBOT) serilerinde vade geçişi (16.12.2026, kullanıcı kararı: "program vade geçişini tanısın, fiyat artışı saymasın"): CBOT tahıl sözleşmeleri
// Mart/Mayıs/Temmuz/Eylül/Aralık'ta kapanır; sürekli ön ay serisi o gün (ayın 15'i civarı) bir sonraki vadeye geçer ve taşıma farkı kadar yapay sıçrar. O günleri
// "vadeDeg"e yazarız: rakam silinmez (yeni vadenin fiyatı doğru, devam eder), ama o günkü yapay adım değişim/uyarı hesabından çıkarılır (fiyat.js fpVade/fpChange).
// Kural: vade ayının 12–18'i arası, bir önceki güne göre | % | > 4. Her çalıştırmada tüm seriden yeniden hesaplanır (kararlı).
export function vadeGecisIsle(v) {
  const VA = { 3: 1, 5: 1, 7: 1, 9: 1, 12: 1 };
  for (const u of (v.urunler || [])) {
    if (!(u.sembol && /^Z[CWSM]/.test(u.sembol) && Array.isArray(u.seri))) continue;
    const g = [];
    for (let i = 1; i < u.seri.length; i++) {
      const t = u.seri[i][0], ay = +t.slice(5, 7), gun = +t.slice(8, 10), o = u.seri[i - 1][1];
      if (VA[ay] && gun >= 12 && gun <= 18 && o > 0 && Math.abs(u.seri[i][1] / o - 1) > 0.04) g.push(t);
    }
    if (g.length) u.vadeDeg = g; else delete u.vadeDeg;
  }
  return v;
}
// "gorulme" (kontrol 18.11.2026): her serinin SON fiyatının bu betikçe ilk görüldüğü an (ISO, dakika). Fiyat uyarıları (fiyat.js fpDikkat) buna bakar:
// bülteni ertesi gün gelen Gaziantep fiyatı ya da 2 hafta gecikmeli yayımlanan FAO haftalık fiyatı, tarihi eski olsa da geldiği gün "yeni" sayılır.
// Son tarih değişmediyse eski damga korunur (aynı günün fiyatı düzeltilse de yeniden uyarmaz); önceki dosyada damga yoksa uydurulmaz (bilinmiyor).
export function gorulmeIsle(yeni, eski, simdi) {
  if (!eski) return yeni; // ilk dosya: hiçbir fiyat "yeni geldi" sayılmaz
  const kd = (u) => u.ad + "|" + (u.sembol || "") + "|" + (u.merkez || ""), ky = (u) => u.ad + "|" + u.borsa + (u.tur ? "|" + u.tur : "");
  const son = (u) => (u && Array.isArray(u.seri) && u.seri.length ? u.seri[u.seri.length - 1][0] : "");
  const isle = (L, E, k) => {
    const M = new Map((E || []).map((u) => [k(u), u]));
    for (const u of L || []) {
      const o = M.get(k(u)), d = son(u);
      delete u.gorulme;
      if (!d) continue;
      // Önceki dosyada hiç olmayan (yeni eklenen) seri damgalanmaz: ilk dolduruluşta onlarca "yeni fiyat geldi" uyarısı çıkmasın; sonraki yeni fiyatında damgalanır
      if (o && son(o) >= d) { if (o.gorulme) u.gorulme = o.gorulme; } else if (o) u.gorulme = simdi;
    }
  };
  isle(yeni.urunler, eski.urunler, kd);
  if (yeni.yurtici) isle(yeni.yurtici.urunler, eski.yurtici && eski.yurtici.urunler, ky);
  return yeni;
}
// Veri aynı mı: aynıysa dosyalar yazılmaz (gecede birkaç çalıştırma boş kayıt üretmesin). "guncel" saati ve kaynak çekim saatleri sayılmaz;
// kur ve kurla TL'ye çevrilen dünya fiyatlarında binde 1,5'e kadar oynama (kurun dakikalık kıpırtısı) değişiklik sayılmaz; borsa ve motorin birebir karşılaştırılır.
export function veriAyni(a, b, tol = 0.0015) {
  if (!a || !b) return false;
  const es = (x, y, t) => {
    if (typeof x === "number" && typeof y === "number") return x === y || (t > 0 && Math.abs(x - y) <= t * Math.max(Math.abs(x), Math.abs(y)));
    if (Array.isArray(x) || Array.isArray(y)) return Array.isArray(x) && Array.isArray(y) && x.length === y.length && x.every((v, i) => es(v, y[i], t));
    if (x && y && typeof x === "object" && typeof y === "object") { for (const q of new Set([...Object.keys(x), ...Object.keys(y)])) if (!es(x[q], y[q], t)) return false; return true; }
    return x === y;
  };
  for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (q === "guncel" || q === "cekim") continue;
    if (!es(a[q], b[q], q === "usdtry" || q === "urunler" ? tol : 0)) return false;
  }
  return true;
}
// Motorin (nakliye hesabı için): Opet il fiyatları (Mersin, il kodu 33), yedek Petrol Ofisi. TL/L, KDV dahil pompa fiyatı.
export function motorinBul(veri) {
  // Opet: [{districtName, prices:[{productName, amount}]}] — Akdeniz ilçesi önce, "Motorin" adlı ürünlerin en düşüğü (EcoForce/UltraForce)
  const L = Array.isArray(veri) ? veri : (veri && (veri.data || veri.result || veri.items)) || [];
  const ilce = (x) => String(x.districtName || x.ilceAdi || x.name || "").toLocaleUpperCase("tr");
  const sirali = [...L].sort((a, b) => (/AKDENİZ|AKDENIZ/.test(ilce(b)) ? 1 : 0) - (/AKDENİZ|AKDENIZ/.test(ilce(a)) ? 1 : 0));
  for (const d of sirali) {
    const P = (d.prices || d.fiyatlar || []).filter((p) => /motorin/i.test(String(p.productName || p.urunAdi || p.name || "")) && !/kırsal|kirsal|gaz/i.test(String(p.productName || "")));
    const v = P.map((p) => +(p.amount ?? p.price ?? p.fiyat)).filter((x) => x > 10 && x < 500);
    if (v.length) return { tl: Math.min(...v), ilce: ilce(d) || "MERSİN" };
  }
  return null;
}
// Petrol Ofisi yedek okuması (kontrol 18.11.2026: eski okuma "MERSİN'den sonraki ikinci rakam motorindir" diye varsayıyor, hücrede
// KDV dahil + KDV hariç iki rakam olunca benzinin KDV hariç fiyatını (60,84) motorin sanıyordu). Artık tahmin yok:
// motorin sütunu tablo başlığından ("Motorin" / "Diesel" / "Dizel"), satır Akdeniz ilçesi ya da Mersin adından, rakam KDV dahil olandan seçilir;
// bunlardan biri açıkça bulunamazsa null döner (önceki değer korunur).
const fiyatSayilari = (t) => (String(t).match(/\d{2,3}[.,]\d{1,2}/g) || []).map((x) => +x.replace(",", ".")).filter((x) => x > 10 && x < 500);
export function pompaFiyati(hucre) {
  const h = String(hucre), dahil = h.match(/<[^>]*class\s*=\s*["'][^"']*\bwith-tax\b[^"']*["'][^>]*>([^<]*)</i);
  if (dahil) { const v = fiyatSayilari(dahil[1]); if (v.length === 1) return v[0]; }
  const v = fiyatSayilari(metin(h));
  if (v.length === 1) return v[0];
  // iki rakam: KDV dahil ve hariç (oran 1,01–1,30 arası olmalı) → büyük olan pompa fiyatıdır
  if (v.length === 2) { const b = Math.max(...v), k = Math.min(...v); if (b / k > 1.005 && b / k < 1.31) return b; }
  return null;
}
export function motorinHtml(html) {
  const H = String(html), DZ = /motor[iİı]n|d[iİı]esel|d[iİı]zel/i, DEGIL = /k[ıi]rsal|gaz|kalorifer|fuel|benz[iİ]n|kurşunsuz/i;
  const baslikMi = (c) => { const t = metin(c); return DZ.test(t) && !DEGIL.test(t) && !fiyatSayilari(t).length; };
  for (const tablo of H.match(/<table[\s\S]*?<\/table>/gi) || [H]) {
    const R = (tablo.match(/<tr[\s\S]*?<\/tr>/gi) || []).map((tr) => ({ tr, h: tr.match(/<t[dh][\s\S]*?<\/t[dh]>/gi) || [] }));
    const bi = R.findIndex((r) => r.h.some(baslikMi));
    if (bi < 0) continue;
    const kol = R[bi].h.findIndex(baslikMi), veri = R.slice(bi + 1).filter((r) => r.h.length > kol && kol > 0);
    const ad = (r) => (metin(r.h[0]) + " " + ((r.tr.match(/data-[a-z-]*name\s*=\s*["']([^"']+)/i) || [])[1] || "")).toLocaleUpperCase("tr");
    const oku = (r) => (r ? pompaFiyati(r.h[kol]) : null);
    const ak = oku(veri.find((r) => /AKDEN[İI]Z/.test(ad(r)))), ms = oku(veri.find((r) => /MERS[İI]N/.test(ad(r))));
    if (ak) return { tl: ak, ilce: "AKDENİZ" };
    if (ms) return { tl: ms, ilce: "MERSİN" };
    // il sayfası (başlıkta Mersin yazıyor, satırlar ilçe): ilçelerin ortancası
    if (/<(title|h1|h2)[^>]*>[^<]*mers[iİ]n/i.test(H)) { const v = veri.map(oku).filter((x) => x > 0).sort((a, b) => a - b); if (v.length) return { tl: v[Math.floor(v.length / 2)], ilce: "il ortancası" }; }
  }
  return null;
}
// Motorin akıl süzgeci (kontrol 18.11.2026: yedek kaynak 97,20 yerine 60,84 yazdı; Sipariş'teki tahmini nakliye bununla hesaplanıyor).
// Yeni okuma son kabul edilen değerden %15'ten çok farklıysa tek başına kabul edilmez: ya ikinci kaynak aynı rakamı (±%5) vermeli
// ya da aynı rakam (±%3) 3 ayrı gün üst üste gelmeli. O zamana kadar önceki değer korunur, "kaynak" alanına not düşülür.
export const MOT_SAPMA = 0.15, MOT_GUN = 3;
export function motorinKarar(eM, okumalar, bugun) {
  const son = eM && eM.tl > 0 ? eM.tl : null, yakin = (a, b, o) => Math.abs(a / b - 1) <= o;
  if (!okumalar.length) return { kabul: null, bekleyen: (eM && eM.bekleyen) || null, neden: "kaynak yok" };
  if (son == null) return { kabul: okumalar[0], bekleyen: null, neden: "ilk değer" };
  const uygun = okumalar.find((o) => yakin(o.tl, son, MOT_SAPMA));
  if (uygun) return { kabul: uygun, bekleyen: null, neden: "olağan" };
  const a = okumalar[0], teyit = okumalar.find((o) => o.kaynak !== a.kaynak && yakin(o.tl, a.tl, 0.05));
  if (teyit) return { kabul: a, bekleyen: null, neden: "iki kaynak aynı rakamı verdi (" + a.kaynak + ", " + teyit.kaynak + ")" };
  const b = eM.bekleyen && eM.bekleyen.tl > 0 && yakin(a.tl, eM.bekleyen.tl, 0.03) ? eM.bekleyen : null;
  const gunler = [...new Set([...((b && b.gunler) || []), bugun])].sort();
  if (gunler.length >= MOT_GUN) return { kabul: a, bekleyen: null, neden: MOT_GUN + " gün üst üste aynı rakam" };
  return { kabul: null, bekleyen: { tl: a.tl, kaynak: a.kaynak, gunler }, neden: "teyitsiz" };
}
// Motorin günü Türkiye saatine göredir (kullanıcı bildirimi 23.12.2026: 22 Aralık 00.01 zammı 00:50'de okundu ama dünya saatiyle 21 Aralık'a yazıldı).
export const trGun = (ms) => new Date(ms + 3 * 36e5).toISOString().slice(0, 10);
// Kabul edilen okumayı seriye işler. Opet ile Petrol Ofisi arasında birkaç kuruşluk sürekli fark vardır; kaynak değişince bu fark (≤ %0,5) zam/indirim sayılmaz:
// Opet'ten sonra Petrol Ofisi yakın rakam verirse Opet'in rakamı korunur; Petrol Ofisi'nden sonra Opet yakın rakam verirse o rakamın başladığı günden beri Opet'inki yazılır.
export const MOT_FIRMA = 0.005;
export function motorinSeri(eM, kabul, gun) {
  const yuv = (x) => Math.round(x * 100) / 100;
  let tl = yuv(kabul.tl), kaynak = kabul.kaynak, seri = ((eM && eM.seri) || []).map((p) => [...p]);
  const eskiK = String((eM && eM.kaynak) || ""), yakin = eM && eM.tl > 0 && Math.abs(tl / eM.tl - 1) <= MOT_FIRMA;
  if (yakin && /^Opet/.test(eskiK) && kaynak !== "Opet") { tl = eM.tl; kaynak = "Opet"; }
  else if (yakin && /^Petrol Ofisi/.test(eskiK) && kaynak === "Opet") for (let i = seri.length - 1; i >= 0 && seri[i][1] === eM.tl; i--) seri[i][1] = tl;
  seri = seri.filter(([d]) => d !== gun); seri.push([gun, tl]); seri.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return { tl, kaynak, seri };
}
// Eski kayıtların temizliği (bir kez; sonra "surum: 2"): önceki kabul edilmiş değerden %15'ten çok sapan ve 3 gün üst üste sürmeyen nokta
// okuma hatasıdır. Aradaki nokta önceki değerle değiştirilir, sondaki (henüz teyit edilememiş) nokta atılır.
export function motorinTemizle(seri) {
  const s = (seri || []).map(([d, v]) => [d, v]), out = [], duz = [];
  let ref = null;
  for (let i = 0; i < s.length; i++) {
    const [d, v] = s[i];
    if (ref == null || Math.abs(v / ref - 1) <= MOT_SAPMA) { ref = v; out.push([d, v]); continue; }
    const sur = s.slice(i, i + MOT_GUN);
    if (sur.length === MOT_GUN && sur.every(([, x]) => Math.abs(x / v - 1) <= 0.03)) { ref = v; out.push([d, v]); continue; }
    duz.push(d);
    if (s.slice(i + 1).some(([, x]) => Math.abs(x / ref - 1) <= MOT_SAPMA)) out.push([d, ref]);
  }
  return { seri: out, duzeltilen: duz };
}
// Avrupa: AB Komisyonu tarım-gıda veri portalı (api.tech.ec.europa.eu/agrifood), üye ülkelerin bildirdiği haftalık piyasa fiyatları, €/ton.
// Her ülke için o üründe en düzenli bildirilen pazar seçildi (02.12.2026 incelemesi). Fiyatın aşaması (FOB, CIF, depo çıkışı…) merkez adında yazar:
// yalnız Köstence FOB ihracat fiyatıdır (Karadeniz havzası); diğerleri o ülkenin iç piyasa fiyatıdır, Türkiye'ye teslim fiyatı değildir.
// tur: "t" = tahıl uç noktası (productName/marketName), "y" = yağlı tohum uç noktası (product/market/productType).
const abT = (ad, uye, urun, pazar, merkez, ek) => ({ ad, tur: "t", uye, urun, pazar, merkez: merkez + " (AB Komisyonu)", bolge: "Avrupa", ...ek });
const abY = (ad, uye, urun, pazar, merkez, ek) => ({ ad, tur: "y", uye, urun, pazar, merkez: merkez + " (AB Komisyonu)", bolge: "Avrupa", ...ek });
const KD = { bolge: "Karadeniz havzası" };
export const AB = [
  abT("Mısır", "RO", "Feed maize", /^Constan[tţ]a$/i, "Romanya Köstence FOB", KD),
  abT("Mısır", "BG", "Feed maize", /^Varna$/i, "Bulgaristan Varna, çiftlik çıkışı"),
  abT("Mısır", "HU", "Feed maize", /^Transdanubia$/i, "Macaristan, çiftlik çıkışı"),
  abT("Mısır", "PL", "Feed maize", /^National Average$/i, "Polonya ortalaması, alıcıya teslim"),
  abT("Mısır", "DE", "Feed maize", /^K[oö]ln$/i, "Almanya Köln, depo çıkışı"),
  abT("Mısır", "ES", "Feed maize", /^L(er|le)ida$/i, "İspanya Lleida, depo çıkışı"),
  abT("Mısır", "IT", "Feed maize", /^Milano$/i, "İtalya Milano, alıcıya teslim"),
  abT("Mısır", "NL", "Feed maize", /^Rotterdam$/i, "Hollanda Rotterdam CIF"),
  abT("Arpa", "RO", "Feed barley", /^Constan[tţ]a$/i, "Romanya Köstence FOB", KD),
  abT("Arpa", "BG", "Feed barley", /^Stara Zagora$/i, "Bulgaristan Stara Zagora, çiftlik çıkışı"),
  abT("Arpa", "HU", "Feed barley", /^Great Plain$/i, "Macaristan, çiftlik çıkışı"),
  abT("Arpa", "PL", "Feed barley", /^National Average$/i, "Polonya ortalaması, alıcıya teslim"),
  abT("Arpa", "DE", "Feed barley", /^Hamburg$/i, "Almanya Hamburg, depo çıkışı"),
  abT("Arpa", "ES", "Feed barley", /^L(er|le)ida$/i, "İspanya Lleida, depo çıkışı"),
  abT("Arpa", "IT", "Feed barley", /^Milano$/i, "İtalya Milano, alıcıya teslim"),
  abT("Arpa", "NL", "Feed barley", /^Rotterdam$/i, "Hollanda Rotterdam CIF"),
  abT("Yemlik buğday", "RO", "Feed wheat", /^Oltenia$/i, "Romanya Oltenya, depo çıkışı"),
  abT("Yemlik buğday", "BG", "Feed wheat", /^Varna$/i, "Bulgaristan Varna, çiftlik çıkışı"),
  abT("Yemlik buğday", "HU", "Feed wheat", /^Transdanubia$/i, "Macaristan, çiftlik çıkışı"),
  abT("Yemlik buğday", "PL", "Feed wheat", /^National Average$/i, "Polonya ortalaması, alıcıya teslim"),
  abT("Yemlik buğday", "DE", "Feed wheat", /^Mannheim$/i, "Almanya Mannheim, depo çıkışı"),
  abT("Yemlik buğday", "ES", "Feed wheat", /^L(er|le)ida$/i, "İspanya Lleida, depo çıkışı"),
  abT("Yemlik buğday", "NL", "Feed wheat", /^Rotterdam$/i, "Hollanda Rotterdam CIF"),
  abT("Buğday", "RO", "Milling wheat", /^Constan[tţ]a$/i, "Romanya Köstence FOB ekmeklik", KD),
  abT("Buğday kepeği", "DK", "Wheat bran", /^K[oø]benhavn$/i, "Danimarka Kopenhag, limana teslim"),
  abY("Soya küspesi", "NL", "Soya meal", /^Not Defined$/i, "Hollanda"),
  abY("Soya küspesi", "ES", "Soya meal", /^Average$/i, "İspanya ortalaması, fabrika çıkışı"),
  abY("Soya küspesi", "IT", "Soya meal", /^Milano$/i, "İtalya Milano, alıcıya teslim"),
  abY("Ayçiçeği küspesi", "BG", "Sunflower seed meal", /^National Average$/i, "Bulgaristan ortalaması, fabrika çıkışı"),
  abY("Ayçiçeği küspesi", "RO", "Sunflower seed meal", /^Not Defined$/i, "Romanya"),
  abY("Ayçiçeği küspesi", "HU", "Sunflower seed meal", /^Not Defined$/i, "Macaristan"),
  abY("Ayçiçeği küspesi", "NL", "Sunflower seed meal", /^Not Defined$/i, "Hollanda"),
  abY("Ayçiçeği küspesi", "ES", "Sunflower seed meal", /^Average$/i, "İspanya ortalaması, fabrika çıkışı"),
  abY("Ayçiçeği küspesi", "IT", "Sunflower seed meal", /^Milano$/i, "İtalya Milano, alıcıya teslim (%35 üstü protein)"),
  abY("Soya fasulyesi", "RO", "Soya beans", /^National Average$/i, "Romanya ortalaması, depo çıkışı"),
  abY("Soya fasulyesi", "HU", "Soya beans", /^Not Defined$/i, "Macaristan"),
  abY("Soya fasulyesi", "DE", "Soya beans", /^National Average$/i, "Almanya ortalaması, depo çıkışı"),
  abY("Soya fasulyesi", "IT", "Soya beans", /^Milano$/i, "İtalya Milano, alıcıya teslim"),
];
// "€198,10" (tahıl) ya da "€274.10" (yağlı tohum) → 198.1; euro dışı para birimi ya da akla yatmayan rakam (50–1500 €/ton dışı) → null
export function abFiyat(x) {
  const t = String(x ?? "").trim();
  if (!/^€/.test(t)) return null;
  const r = t.slice(1).replace(/\s/g, ""), v = /,\d{1,2}$/.test(r) ? sayi(r) : parseFloat(r.replace(/,/g, ""));
  return v >= 50 && v <= 1500 ? v : null;
}
// Bir serinin haftalık noktaları: [[haftanın Cuma günü, €/ton]]. Aynı haftada birden çok satır (aynı pazarın iki kalitesi) varsa ortalaması alınır.
export function abSeri(u, satirlar) {
  const H = new Map();
  for (const r of satirlar || []) {
    if (!r || r.memberStateCode !== u.uye) continue;
    if ((u.tur === "t" ? r.productName : r.product) !== u.urun || !u.pazar.test(String((u.tur === "t" ? r.marketName : r.market) || "").trim())) continue;
    const m = String(r.beginDate || "").match(/^(\d{2})\/(\d{2})\/(\d{4})$/), v = abFiyat(r.price);
    if (!m || v == null) continue;
    const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]) + 4 * 864e5).toISOString().slice(0, 10);
    (H.get(d) || H.set(d, []).get(d)).push(v);
  }
  return [...H.entries()].map(([d, L]) => [d, Math.round((L.reduce((a, b) => a + b, 0) / L.length) * 100) / 100]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
// Dünya serisinin bölgesi (Fiyatlar sayfası bölge bölge gösterir): seride yazılıysa o; yoksa kaynağından/merkez adından.
export const DUNYA_BOLGE = ["Karadeniz havzası", "Avrupa", "Kuzey Amerika", "Güney Amerika", "Asya-Pasifik"];
export function dunyaBolge(u) {
  if (u.bolge && DUNYA_BOLGE.includes(u.bolge)) return u.bolge;
  const m = String(u.merkez || "");
  if (/Karadeniz|Ukrayna|Rusya|Köstence/.test(m)) return "Karadeniz havzası";
  if (/^(ABD|Kanada)/.test(m) || /=F$/.test(String(u.sembol || "")) || u.sembol === "USDA") return "Kuzey Amerika";
  if (/Arjantin|Brezilya/.test(m) || u.sembol === "CEPEA" || u.sembol === "MAGYP") return "Güney Amerika";
  if (/Avustralya|Çin/.test(m)) return "Asya-Pasifik";
  if (/^Fransa/.test(m) || u.sembol === "AB") return "Avrupa";
  return "";
}
// Sayfanın altındaki "Kaynak" yazıları (denetim 03.12.2026, 8): betik her çalıştırmada bu metinleri dosyaya yeniden yazar; elle düzeltme kalıcı olmaz.
// Yeni kaynak eklenince buraya da yazılır (öz-denetim: her borsa ve her dünya kaynağı metinde geçmeli).
export const DUNYA_KAYNAK = "CBOT vadeli (Yahoo Finance), FAO GIEWS (ihracat FOB fiyatları), AB Komisyonu tarım-gıda veri portalı (Avrupa, haftalık; € → $ kuru Kanada Merkez Bankası), CEPEA (Brezilya), Arjantin tarım bakanlığı (günlük resmî FOB: soya, soya ve ayçiçeği küspesi, mısır, buğday, yemlik arpa; ABD Körfez soya FOB derlemesi) ABD Tahıl Konseyi haftalık raporu (DDGS ve mısır gluteni ihracat FOB teklif göstergeleri) ve USDA AMS haftalık yem raporları × USD/TRY (Yahoo Finance)";
export const YURTICI_KAYNAK = "Gaziantep, Konya, Polatlı, Adana, Mersin, İzmir, Karaman, Samsun, Çorum ve Erzurum ticaret borsalarının günlük bültenleri ile TÜRİB (lisanslı depo ürün senedi) günlük bülteni (miktar ağırlıklı ortalama; Adana en düşük–en yüksek ortası)";
// Önceki veri: uzun geçmiş arşivden (yoksa sayfa dosyasından)
const oku = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };
const eski = oku(ARSIV) || oku(OUT);
// Haftalık kaynaklar (FAO, USDA) her çalıştırmada değil, son başarılı çekimden 6 saat sonra yeniden çekilir (FIYAT_TAM=1: hepsi; elle çalıştırmada)
const cekimEski = (eski && eski.cekim) || {}, TAM = !!process.env.FIYAT_TAM;
const taze = (ad, saat) => { const t = Date.parse(cekimEski[ad] || ""); return !TAM && isFinite(t) && Date.now() >= t && Date.now() - t < saat * 36e5; };
asama("kur ve Chicago", 90);
let kur;
try { kur = await seri("TRY=X"); } catch (e) { console.error("USD/TRY çekilemedi:", e.message); kur = (eski && eski.usdtry) || null; }
if (!kur) { console.error("Kur yok; dosya değiştirilmedi."); process.exit(1); }
const kurAt = (d) => { let v = null; for (const [t, x] of kur) { if (t <= d) v = x; else break; } return v ?? kur[0][1]; };
const sonuc = { guncel: new Date().toISOString(), kaynak: DUNYA_KAYNAK, not: "Uluslararası referans fiyattır; Türkiye fiyatı değildir. Navlun, gümrük, vergi ve kalite farkı içermez; yönü ve değişim hızı için kullanın.", usdtry: kur.map(([d, v]) => [d, Math.round(v * 10000) / 10000]), urunler: [], cekim: { ...cekimEski } };
let basarili = 0;
// Chicago: yalnız bitmiş gün yazılır, kesinleşmiş rakam %2'den çok oynarsa yazılmaz (yahooSeri, chicagoBirlestir). "gorulme" damgası (gorulmeIsle)
// serinin son tarihi ilerleyince vurulduğu için artık rakam kesinleşince vurulur. geriAlinan: eski betiğin yazdığı geçici son gün seriden çıkarsa
// bir önceki günün fiyatı "yeni geldi" sayılıp ikinci kez uyarmasın diye damgası o günün sonuna çekilir.
const geriAlinan = new Map();
for (const u of URUNLER) {
  const o = eski && eski.urunler && eski.urunler.find((x) => x.sembol === u.sembol);
  try {
    const s = await seri(u.sembol, Date.now());
    if (!kur || (eski && kur === eski.usdtry)) throw new Error("güncel kur yok");
    const b = chicagoBirlestir(o, s.map(([d, v]) => [d, Math.round(v * u.carpan * kurAt(d))]), new Date().toISOString().slice(0, 10));
    b.not.forEach((n) => console.error("Chicago", u.ad, n));
    const sonD = b.seri[b.seri.length - 1][0];
    if (b.ilk && o && Array.isArray(o.seri) && o.seri.length && o.seri[o.seri.length - 1][0] > sonD) { geriAlinan.set(u.sembol, sonD + "T23:59Z"); console.log("Chicago", u.ad + ":", o.seri[o.seri.length - 1][0], "geçici fiyatı seriden çıkarıldı (gün bitince yazılacak)"); }
    sonuc.urunler.push({ ad: u.ad, sembol: u.sembol, birim: u.birim, seri: b.seri, kesin: sonD, ...(b.bekleyen ? { bekleyen: b.bekleyen } : {}) });
    basarili++;
  } catch (e) {
    if (o) sonuc.urunler.push({ ...o, eski: true });
    console.error(u.ad, "çekilemedi:", e.message);
  }
}
// USDA haftalık raporları (3511: yağlı tohum/tahıl yan ürünleri, 3512: değirmen yan ürünleri — kepek):
// PDF → pdftotext → ürün fiyatları; önceki haftalar korunur, seri haftalık birikir.
asama("dünya fiyatları", 150);
const usdaSon = {}, usdaAtla = taze("usda", 6);
let usdaTamam = 0;
if (usdaAtla) console.log("USDA: son 6 saat içinde çekildi, atlandı");
else for (const rapor of ["3511", "3512"]) {
  try {
    const buf = await getirIkili(`https://www.ams.usda.gov/mnreports/ams_${rapor}.pdf`);
    if (!buf) throw new Error("HTTP 404");
    const pdf = path.join(os.tmpdir(), `ams_${rapor}.pdf`);
    fs.writeFileSync(pdf, buf);
    const p = spawnSync("pdftotext", ["-layout", pdf, "-"], { encoding: "utf8" });
    if (p.status !== 0) throw new Error("pdftotext: " + (p.error ? p.error.message : p.stderr));
    const o = usdaOku(p.stdout);
    if (!o || !Object.keys(o.fiyat).length) throw new Error("rapor okunamadı");
    for (const [ad, v] of Object.entries(o.fiyat)) usdaSon[ad] = [o.tarih, v];
    usdaTamam++;
    console.log("USDA", rapor, o.tarih, JSON.stringify(o.fiyat));
    if (o.atlanan) console.error("USDA", rapor, "okunamayan FOB satırı (ortalamaya girmedi):", o.atlanan.join(" | "));
  } catch (e) { console.error("USDA", rapor, "çekilemedi:", e.message); }
}
for (const u of USDA) {
  const eskiU = eski && eski.urunler && eski.urunler.find((x) => x.sembol === "USDA" && x.ad === u.ad), yeni = usdaSon[u.ad];
  const seri = ((eskiU && eskiU.seri) || []).filter(([d]) => !yeni || d !== yeni[0]);
  if (yeni) seri.push([yeni[0], Math.round(yeni[1] * kurAt(yeni[0]))]);
  seri.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  if (seri.length) sonuc.urunler.push({ ad: u.ad, sembol: "USDA", birim: "ABD iç piyasa (USDA AMS haftalık, FOB bölge ortalaması) $/kısa ton → USD/ton", seri: seri.filter(([d]) => d >= new Date(Date.now() - SAKLA_GUN * 864e5).toISOString().slice(0, 10)), ...(yeni || (usdaAtla && !(eskiU && eskiU.eski)) ? {} : { eski: true }) });
}
if (Object.keys(usdaSon).length) basarili++;
if (usdaTamam === 2) sonuc.cekim.usda = sonuc.guncel;
// FAO GIEWS FPMA uluslararası ihracat fiyatları (USD/ton; haftalık varsa haftalık, yoksa aylık; geçmiş dahil).
export const FAO = [
  { ad: "Arpa", merkez: "Karadeniz FOB (FAO/IGC, aylık)", uuid: "1d723a09-4225-49ee-b629-2f23a7ce7fc4" },
  { ad: "Arpa", merkez: "Fransa yemlik (FAO, aylık)", uuid: "aa0ee75e-441a-4a04-b762-24b2c2dccaaf" },
  { ad: "Mısır", merkez: "Ukrayna FOB (FAO)", uuid: "e49cb11d-3366-4d90-863b-f1a65fe78f09" },
  { ad: "Mısır", merkez: "Arjantin FOB (FAO)", uuid: "3fefffb8-a60a-43f6-9f70-b71479f44a04" },
  { ad: "Buğday", merkez: "Ukrayna FOB (FAO)", uuid: "a842f91c-53f9-4952-8afe-a0a684d743d0" },
  { ad: "Buğday", merkez: "Rusya FOB (FAO)", uuid: "9af3d755-75c1-4c9f-9593-3667f1b5bf8c" },
  { ad: "Buğday", merkez: "Fransa Rouen (FAO, aylık)", uuid: "97e58206-6e97-409b-b79d-6b57e642a615" },
  { ad: "Arpa", merkez: "Avustralya yemlik (FAO, aylık)", uuid: "992f1c4d-24ee-461c-aa57-bae353a2b1d5" },
  // Ek ihracat (FOB) fiyatları (kullanıcı sorusu 2026-11-14: "Ukrayna FOB varken diğer ülkelerde neden yok"). FAO GIEWS uluslararası fiyatları.
  { ad: "Mısır", merkez: "ABD Körfez FOB (FAO/USDA)", uuid: "5db69fc0-1005-440b-9e6c-065d1acec33e" },
  { ad: "Mısır", merkez: "Brezilya Paranaguá FOB (FAO/IGC, aylık)", uuid: "d471f6ae-21d2-4c05-a910-55f042fdebf1" },
  { ad: "Buğday", merkez: "Rusya FOB 12,5% (FAO/IGC, aylık)", uuid: "48593df4-3ed7-4f22-949d-1e7fa80db090" },
  { ad: "Buğday", merkez: "ABD Körfez FOB SRW (FAO/USDA)", uuid: "62dc04d8-35cc-4a5b-b58f-4f50a998681b" },
  { ad: "Buğday", merkez: "Arjantin FOB (FAO/IGC)", uuid: "e23b83a7-7cf7-40b0-87f7-6c03a2d3b2bc" },
  { ad: "Buğday", merkez: "Avustralya FOB ASW (FAO/IGC, aylık)", uuid: "c030667e-131d-421a-ba94-ab6cf8ffe2ee" },
];
export function faoSeri(j) {
  const dp = ((j && j.datapoints) || []).filter((x) => x && x.date && x.price_value_dollar > 0);
  const h = dp.filter((x) => x.periodicity === "weekly"), L = h.length >= 4 ? h : dp.filter((x) => x.periodicity === "monthly");
  return L.map((x) => [x.date, x.price_value_dollar]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
{
  const sinir = new Date(Date.now() - SAKLA_GUN * 864e5).toISOString().slice(0, 10), faoAtla = taze("fao", 6);
  let faoHata = 0;
  if (faoAtla) console.log("FAO: son 6 saat içinde çekildi, atlandı");
  for (const u of FAO) {
    const o0 = eski && eski.urunler && eski.urunler.find((x) => x.sembol === "FAO" && x.ad === u.ad && x.merkez === u.merkez);
    if (faoAtla && o0) { sonuc.urunler.push({ ...o0 }); continue; }
    try {
      const L = faoSeri(await getir(`https://fpma.fao.org/giews/v4/global/price_module/api/v1/FpmaSeriePrice/${u.uuid}/`, true)).filter(([d]) => d >= sinir);
      if (!L.length) throw new Error("veri yok");
      sonuc.urunler.push({ ad: u.ad, sembol: "FAO", merkez: u.merkez, birim: "USD/ton → TL/ton (o tarihteki kur)", seri: L.map(([d, v]) => [d, Math.round(v * kurAt(d))]) });
      basarili++;
    } catch (e) {
      faoHata++;
      console.error("FAO", u.merkez, "çekilemedi:", e.message);
      if (o0) sonuc.urunler.push({ ...o0, eski: true });
    }
  }
  if (!faoAtla && !faoHata) sonuc.cekim.fao = sonuc.guncel;
}
// Güney Amerika: Brezilya CEPEA Paranaguá limanı soya göstergesi (sayfadaki son ~15 gün, US$/60 kg çuval). Geçmiş günden güne birikir.
// (Brezilya iç piyasa mısırı, Çin ve Kanada iç fiyatları Türkiye'ye gelen malın fiyatını göstermediği için çıkarıldı; denetim F4.)
const GA = [
  { ad: "Soya fasulyesi", merkez: "Brezilya Paranaguá limanı (CEPEA)", url: "https://www.cepea.org.br/br/indicador/soja.aspx" },
];
const birikir = (sembol, ad, merkez, yeni) => {
  const o = eski && eski.urunler && eski.urunler.find((x) => x.sembol === sembol && x.ad === ad && x.merkez === merkez);
  const M = new Map(((o && o.seri) || []).map(([d, v]) => [d, v]));
  for (const [d, v] of yeni) M.set(d, v);
  const sinir = new Date(Date.now() - SAKLA_GUN * 864e5).toISOString().slice(0, 10);
  return [...M.entries()].filter(([d]) => d >= sinir).sort((a, b) => (a[0] < b[0] ? -1 : 1));
};
// ABD Tahıl Konseyi haftalık raporu (DDGS ve mısır gluteni ihracat FOB'u)
{
  const usgcAtla = taze("usgc", 6), yeni = {};
  let tamam = false;
  if (usgcAtla) console.log("ABD Tahıl Konseyi: son 6 saat içinde çekildi, atlandı");
  else try {
    const y = usgcSonYazi(await getir("https://grains.org/markets-tools-data/reports/market-perspectives/"));
    if (!y) throw new Error("rapor listesi okunamadı");
    const adr = usgcPdf(await getir(y.url));
    if (!adr) throw new Error("PDF bağlantısı yok");
    const buf = await getirIkili(adr);
    if (!buf) throw new Error("HTTP 404");
    const pdf = path.join(os.tmpdir(), "usgc_mp.pdf");
    fs.writeFileSync(pdf, buf);
    const p = spawnSync("pdftotext", ["-layout", pdf, "-"], { encoding: "utf8" });
    if (p.status !== 0) throw new Error("pdftotext: " + (p.error ? p.error.message : p.stderr));
    const o = usgcOku(p.stdout);
    if (!o) throw new Error("rapor okunamadı");
    if (o.tarih !== y.tarih) throw new Error("rapor tarihi (" + o.tarih + ") liste tarihiyle (" + y.tarih + ") uyuşmuyor");
    for (const u of USGC) if (o.fiyat[u.alan]) yeni[u.alan] = [[o.tarih, Math.round(o.fiyat[u.alan] * kurAt(o.tarih))]];
    tamam = true;
    console.log("ABD Tahıl Konseyi", o.tarih, JSON.stringify(o.fiyat));
  } catch (e) { console.error("ABD Tahıl Konseyi çekilemedi:", e.message); }
  for (const u of USGC) {
    const seri = birikir("USGC", u.ad, u.merkez, yeni[u.alan] || []);
    if (seri.length) sonuc.urunler.push({ ad: u.ad, sembol: "USGC", merkez: u.merkez, birim: "USD/ton → TL/ton", seri, ...(tamam || usgcAtla ? {} : { eski: true }) });
  }
  if (tamam) { basarili++; sonuc.cekim.usgc = sonuc.guncel; }
}
for (const u of GA) {
  try {
    const html = await getir(u.url, false), L = cepeaTablo(html);
    if (!L.length) throw new Error("tablo okunamadı");
    // Geçmiş azsa grafik verisinden son 60 iş gününü (R$ → US$, Kanada Merkez Bankası günlük kurları) ekle.
    const o0 = eski && eski.urunler && eski.urunler.find((x) => x.sembol === "CEPEA" && x.ad === u.ad);
    if (!o0 || o0.seri.length < 40) {
      const G = cepeaGecmis(html);
      if (G && G.length) {
        const fx = (await getir(`https://www.bankofcanada.ca/valet/observations/FXBRLCAD,FXUSDCAD/json?start_date=${G[0][0]}`, true)).observations
          .map((o) => [o.d, parseFloat(o.FXBRLCAD.v) / parseFloat(o.FXUSDCAD.v)]).filter(([, v]) => v > 0);
        const usdBrl = (d) => { let v = null; for (const [t, x] of fx) { if (t <= d) v = x; else break; } return v; };
        const ek = G.map(([d, r]) => { const k = usdBrl(d); return k ? [d, Math.round((r * k * 1000) / 60 * 100) / 100] : null; }).filter(Boolean);
        const tm = new Set(L.map(([d]) => d));
        for (const p of ek) if (!tm.has(p[0])) L.push(p);
        L.sort((a, b) => (a[0] < b[0] ? -1 : 1));
        console.log("CEPEA", u.ad, "geçmiş:", ek.length, "gün");
      } else console.error("CEPEA", u.ad, "grafik verisi tarihlerle eşleşmedi; geçmiş eklenmedi");
    }
    sonuc.urunler.push({ ad: u.ad, sembol: "CEPEA", merkez: u.merkez, birim: "US$/60 kg → USD/ton → TL/ton", seri: birikir("CEPEA", u.ad, u.merkez, L.map(([d, v]) => [d, Math.round(v * kurAt(d))])) });
    basarili++;
  } catch (e) {
    console.error("CEPEA", u.ad, "çekilemedi:", e.message);
    const o = eski && eski.urunler && eski.urunler.find((x) => x.sembol === "CEPEA" && x.ad === u.ad);
    if (o) sonuc.urunler.push({ ...o, eski: true });
  }
}
// Arjantin FOB (MAGyP): günlük arşiv sayfaları; eksik günler (en çok 120 gün geriye) tamamlanır.
{
  const B = "https://www.magyp.gob.ar/sitio/areas/ss_mercados_agropecuarios/areas/granos/";
  const merkez = "Arjantin FOB limanları (tarım bakanlığı)";
  // V279 (kullanıcı isteği 15.12.2026: FOB'u olmayan hammaddelere FOB): aynı günlük tablodan mısır ve ekmeklik buğday resmî FOB'u ile "FOB Golfo de México" sütunundan
  // ABD Körfez soya FOB'u; resmî FOB servisinden yemlik arpa (RESMI = gümrük pozisyonu). Anahtar = ad + merkez.
  const M2 = "Arjantin FOB resmî günlük (tarım bakanlığı)", RESMI = "10039080100";
  const AR = [["SOJA", "kuspe", "Soya küspesi", merkez], ["GIRASOL", "kuspe", "Ayçiçeği küspesi", merkez], ["SOJA", "tohum", "Soya fasulyesi", merkez],
    ["MAIZ", "tohum", "Mısır", M2], ["TRIGO PAN", "tohum", "Buğday", M2], ["SOJA", "golfo", "Soya fasulyesi", "ABD Körfez FOB (Arjantin tarım bakanlığı derlemesi)"],
    [RESMI, "resmi", "Arpa", "Arjantin FOB yemlik resmî günlük (tarım bakanlığı)"]];
  const K = (ad, m) => ad + "|" + m;
  const sonGun = {};
  for (const [, , ad, m] of AR) { const o = eski && eski.urunler && eski.urunler.find((x) => x.sembol === "MAGYP" && x.ad === ad && x.merkez === m); sonGun[K(ad, m)] = o && o.seri.length ? o.seri[o.seri.length - 1][0] : new Date(Date.now() - 21 * 864e5).toISOString().slice(0, 10); } // yeni/boş seri: son 3 hafta (her çalıştırmada 120 gün taranmasın)
  const enEski = Object.values(sonGun).sort()[0] || "", sinir = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10);
  const yeni = {}; AR.forEach(([, , ad, m]) => (yeni[K(ad, m)] = []));
  let okunan = 0, listeOk = false;
  try {
    const idx = await getir(B, false);
    listeOk = true;
    const linkler = [...new Set((idx.match(/_archivos\/000056_Precios Locales\/000060_[^'"]*?precart(\d{4}-\d{2}-\d{2})\.php/g) || []))]
      .map((l) => [l.match(/precart(\d{4}-\d{2}-\d{2})/)[1], l]).filter(([d]) => d >= sinir && d > enEski).sort();
    const tek = new Map(); for (const [d, l] of linkler) if (!tek.has(d)) tek.set(d, l);
    linkler.length = 0; linkler.push(...tek.entries());
    for (const [d, l] of linkler) {
      if (!vakitVar()) { console.error("MAGyP: süre doldu, kalan günler sonraki çalıştırmada"); break; }
      try {
        const o = magypFob(await getir(B + encodeURI(decodeURI(l)).replace(/,/g, "%2C"), false));
        if (!o) continue;
        okunan++;
        for (const [k, alan, ad, m] of AR) if (alan !== "resmi" && o[k] && o[k][alan]) yeni[K(ad, m)].push([o.tarih, Math.round(o[k][alan] * kurAt(o.tarih))]);
        try {
          const [yy, aa, gg] = o.tarih.split("-"), f = magypResmi(await getir(`https://www.magyp.gob.ar/sitio/areas/ss_mercados_agropecuarios/ws/ssma/precios_fob.php?Fecha=${gg}/${aa}/${yy}`, true), RESMI);
          if (f) for (const [, alan, ad, m] of AR) if (alan === "resmi") yeni[K(ad, m)].push([o.tarih, Math.round(f * kurAt(o.tarih))]);
        } catch (e) { console.error("MAGyP resmî FOB", d, e.message); }
      } catch (e) { console.error("MAGyP", d, e.message); }
      await bekle(300);
    }
  } catch (e) { console.error("MAGyP arşiv listesi alınamadı:", e.message); }
  for (const [, , ad, merkez] of AR) {
    const seri = birikir("MAGYP", ad, merkez, yeni[K(ad, merkez)]);
    if (seri.length) sonuc.urunler.push({ ad, sembol: "MAGYP", merkez, birim: "USD/ton → TL/ton", seri, ...(listeOk ? {} : { eski: true }) });
  }
  if (listeOk) basarili++;
  console.log("MAGyP FOB:", okunan, "gün okundu");
}
// Avrupa (AB Komisyonu, haftalık; 1–2 hafta gecikmeli yayımlanır): €/ton → USD/ton (Kanada Merkez Bankası günlük EUR/USD) → TL/ton. 6 saatte bir çekilir.
// İlk çekimde son 130 gün, sonra son 50 gün istenir; eski haftalar birikir. Bir seri o pencerede hiç bildirilmemişse önceki verisi "eski" işaretiyle korunur.
{
  const E = (u) => eski && eski.urunler && eski.urunler.find((x) => x.sembol === "AB" && x.ad === u.ad && x.merkez === u.merkez), abAtla = taze("ab", 6) && AB.some((u) => E(u));
  let S = null;
  if (abAtla) console.log("AB Komisyonu: son 6 saat içinde çekildi, atlandı");
  else try {
    const ilk = AB.filter((u) => { const o = E(u); return o && o.seri.length >= 4; }).length < AB.length * 0.8;
    const bas = new Date(Date.now() - (ilk ? 130 : 50) * 864e5), gt = (d) => d.toISOString().slice(0, 10).split("-").reverse().join("/");
    const uye = (t) => [...new Set(AB.filter((u) => u.tur === t).map((u) => u.uye))].join(","), ara = `&beginDate=${gt(bas)}&endDate=${gt(new Date())}`, B = "https://api.tech.ec.europa.eu/agrifood/api/";
    const T = await getir(`${B}cereal/prices?memberStateCodes=${uye("t")}&productCodes=MAI,ORGFOUR,BLTFOUR,BLTPAN,SON${ara}`, true);
    const Y = await getir(`${B}oilseeds/prices?memberStateCodes=${uye("y")}&products=${[...new Set(AB.filter((u) => u.tur === "y").map((u) => encodeURIComponent(u.urun)))].join(",")}${ara}`, true);
    if (!Array.isArray(T) || !Array.isArray(Y)) throw new Error("beklenmeyen yanıt");
    const fx = (await getir(`https://www.bankofcanada.ca/valet/observations/FXEURCAD,FXUSDCAD/json?start_date=${new Date(bas - 10 * 864e5).toISOString().slice(0, 10)}`, true)).observations
      .map((o) => [o.d, parseFloat(o.FXEURCAD.v) / parseFloat(o.FXUSDCAD.v)]).filter(([, v]) => v > 0.8 && v < 1.6);
    if (!fx.length) throw new Error("EUR/USD kuru alınamadı");
    const eurUsd = (d) => { let v = fx[0][1]; for (const [t, x] of fx) { if (t <= d) v = x; else break; } return v; };
    S = AB.map((u) => abSeri(u, u.tur === "t" ? T : Y).map(([d, v]) => [d, Math.round(v * eurUsd(d) * kurAt(d))]));
    const dolu = S.filter((L) => L.length).length;
    if (dolu < AB.length / 2) throw new Error("beklenen serilerin yalnız " + dolu + " tanesi okundu");
    console.log("AB Komisyonu:", dolu + "/" + AB.length, "seri okundu; okunamayan:", AB.filter((u, i) => !S[i].length).map((u) => u.ad + " " + u.merkez).join(" | ") || "yok");
  } catch (e) { S = null; console.error("AB Komisyonu çekilemedi:", e.message); }
  AB.forEach((u, i) => {
    if (abAtla) { const o = E(u); if (o) sonuc.urunler.push({ ...o }); return; }
    const seri = birikir("AB", u.ad, u.merkez, S ? S[i] : []);
    if (seri.length) sonuc.urunler.push({ ad: u.ad, sembol: "AB", merkez: u.merkez, bolge: u.bolge, birim: "€/ton → USD/ton → TL/ton (o tarihteki kur)", seri, ...(S && S[i].length ? {} : { eski: true }) });
  });
  if (S) { basarili++; sonuc.cekim.ab = sonuc.guncel; }
}
// Yurt içi: eksik günleri tamamla. Her borsa için ayrı son kontrol günü; yeni eklenen borsa geriye 120 gün doldurulur.
const yEski = (eski && eski.yurtici) || null, anahtar = (u) => u.ad + "|" + u.borsa + (u.tur ? "|" + u.tur : "");
const BORSALAR = ["Gaziantep", "Konya", "Polatlı", "Adana"];
// Bölge genişletmesi (02.12.2026; Mersin 03.12.2026): İzmir, Karaman, Samsun, Çorum, Mersin (günlük bülten), Erzurum (ürün geçmişi) ve TÜRİB ana döngünün dışında, kendi bölümlerinde okunur (aşağıda).
const YENI = ["İzmir", "Karaman", "Samsun", "Çorum", "Mersin"], ILK_GUN = 95;
const yi = { kaynak: YURTICI_KAYNAK, not: "Borsada tescil edilen gerçek satışların ortalamasıdır; kalite, nem ve nakliye farkı içerir. Az işlem gören ürünlerde fiyat günden güne sıçrayabilir.", birim: "TL/kg",
  kontrolB: Object.assign({}, (yEski && yEski.kontrolB) || {}),
  // tarandi: geriye 120 gün taraması yapılmış seriler (yeni eklenen ya da arama kalıbı değişen seri bir kez geriye doldurulur)
  tarandi: Object.assign({}, (yEski && yEski.tarandi) || Object.fromEntries(((yEski && yEski.urunler) || []).filter((x) => x.seri && x.seri.length).map((x) => [anahtar(x), (yEski.kontrolB && yEski.kontrolB[x.borsa]) || ""]))),
  urunler: YURTICI.map((u) => { const o = yEski && Array.isArray(yEski.urunler) && yEski.urunler.find((x) => anahtar(x) === anahtar(u)); return { ad: u.ad, borsa: u.borsa, bolge: borsaBolge(u), ...(u.tur ? { tur: u.tur } : {}), ...(u.not ? { not: u.not } : {}), ...(u.seyrek ? { seyrek: true } : {}), seri: ((o && o.seri) || []).slice(), ...(o && Array.isArray(o.mik) ? { mik: o.mik } : {}) }; }),
  // TÜRİB tarama durumu (turibTara): son işlem günü kontrolB["TÜRİB"]'de durmaya devam eder
  turib: { bakilan: (yEski && yEski.turib && yEski.turib.bakilan) || "", eksik: ((yEski && yEski.turib && yEski.turib.eksik) || []).slice() } };
// Eski hatalı noktalar (İTHGT beyanı) bir kez düzeltilir; artık tanımlı olmayan serilerin (pamuk küspesi) tarama kaydı silinir
{ const dz = borsaDuzelt(yi.urunler); if (dz.length) console.log("Borsa geçmişi düzeltildi:", dz.join("; ")); }
for (const k of Object.keys(yi.tarandi)) if (!YURTICI.some((u) => anahtar(u) === k)) delete yi.tarandi[k];
const bugun = new Date().toISOString().slice(0, 10);
const basla = {}; BORSALAR.forEach((b) => { basla[b] = yi.kontrolB[b] ? gunEkle(yi.kontrolB[b], -5) : gunEkle(bugun, -120); });
const geriDoldur = new Set(YURTICI.filter((u) => BORSALAR.includes(u.borsa) && !(anahtar(u) in yi.tarandi)).map((u) => u.borsa));
geriDoldur.forEach((b) => { basla[b] = gunEkle(bugun, -120); console.log(b, ": yeni/değişen seri, geriye 120 gün taranıyor"); });
const say = { Gaziantep: 0, Konya: 0, Polatlı: 0, Adana: 0, "İzmir": 0, Karaman: 0, Samsun: 0, "Çorum": 0, Mersin: 0, Erzurum: 0, "TÜRİB": 0, hata: 0 };
const hataYaz = (b, gun, e) => { if (vazgec(e)) return; say.hata++; if (say.hata <= 10) console.error(b, gun, e.message); };
async function adanaGetir(gun) {
  const [y, m, d] = gun.split("-"), ad = `${d}${m}${y}.pdf`, sonraki = gunEkle(gun, 5).slice(0, 7).split("-");
  const yollar = [`${y}/${m}/${ad}`]; if (sonraki[1] !== m) yollar.push(`${sonraki[0]}/${sonraki[1]}/${ad}`);
  for (const yol of yollar) {
    const buf = await getirIkili("https://adanatb.org.tr/wp-content/uploads/" + yol);
    if (!buf) continue;
    const f = path.join(os.tmpdir(), "adana_" + ad);
    fs.writeFileSync(f, buf);
    const p = spawnSync("pdftotext", ["-layout", f, "-"], { encoding: "utf8" });
    if (p.status !== 0) throw new Error("pdftotext");
    const t = p.stdout, tm = t.match(/(\d{1,2})\s+([A-ZÇĞİÖŞÜa-zçğıöşü]+)\s+(\d{4})\s*[–-]\s*GÜNLÜK İŞLEM/);
    if (tm && +tm[1] !== +d) return [];
    return adanaSatirlar(t);
  }
  return [];
}
const enErken = BORSALAR.map((b) => basla[b]).sort()[0];
let tamam = true;
// Gaziantep bülteninde hiçbir kalıba uymayan küspe/pamuk adları günlüğe yazılır (pamuk tohumu küspesi serisi boş: bültendeki gerçek yazım görülsün)
const eslesmeyen = new Set();
asama("borsa", Math.max(20, (BASLANGIC + 375e3 - Date.now()) / 1000) + UZUN);
for (let gun = enErken; gun <= bugun; gun = gunEkle(gun, 1)) {
  if (!vakitVar()) { tamam = false; console.error("Yurt içi: süre doldu,", gun, "ve sonrası sonraki çalıştırmada"); break; }
  const hg = new Date(gun + "T00:00:00Z").getUTCDay();
  if (hg === 0 || hg === 6) continue;
  const K = {}, [y, m, d] = gun.split("-");
  if (gun >= basla.Gaziantep) try { K.Gaziantep = gaziantepSatirlar(await getir(GAZIANTEP + gun, false), gun); if (K.Gaziantep.length) say.Gaziantep++; for (const x of K.Gaziantep) if (/KÜSP|PAMUK|ÇİĞİT/.test(x.ad) && !YURTICI.some((u) => u.borsa === "Gaziantep" && u.re.test(x.ad))) eslesmeyen.add(x.ad); } catch (e) { hataYaz("Gaziantep", gun, e); }
  if (gun >= basla.Konya) try { const k = await getir(KONYA + gun, true); if (Array.isArray(k)) { K.Konya = k; if (k.length) say.Konya++; } } catch (e) { hataYaz("Konya", gun, e); }
  if (gun >= basla["Polatlı"]) try { K["Polatlı"] = polatliSatirlar(await getir(POLATLI + `${d}.${m}.${y}`, true)); if (K["Polatlı"].length) say["Polatlı"]++; } catch (e) { hataYaz("Polatlı", gun, e); }
  if (gun >= basla.Adana) try { K.Adana = await adanaGetir(gun); if (K.Adana.length) say.Adana++; } catch (e) { hataYaz("Adana", gun, e); }
  BORSALAR.forEach((b) => { if (K[b] && !geriDoldur.has(b)) yi.kontrolB[b] = gun; });
  YURTICI.forEach((u, i) => {
    if (!K[u.borsa]) return;
    // Boş/başka günün bülteni gelirse o günün önceki fiyatı silinmez (denetim O7); yalnız yeni fiyat varsa yazılır
    seriyeYaz(yi.urunler[i], gun, urunFiyati(u, K), urunMiktari(u, K), gunEkle(bugun, -SAKLA_GUN));
  });
  await bekle(400);
}
// Geriye tarama bittiyse o borsanın serileri "tarandı" sayılır; süre dolduysa sonraki çalıştırma yeniden dener
if (tamam) geriDoldur.forEach((b) => { yi.kontrolB[b] = bugun; YURTICI.filter((u) => u.borsa === b).forEach((u) => { yi.tarandi[anahtar(u)] = bugun; }); });
// --- Bölge genişletmesi borsaları (İzmir, Karaman, Samsun, Çorum): her biri için son bülten günü kontrolB'de durur; her çalıştırmada o günden 2 gün geriden bugüne
// kadar bakılır (ilk kez: son 95 gün). Bir günün borsaları aynı anda istenir; biri okunamazsa ötekiler ve betiğin kalanı etkilenmez. Süre dolarsa kalan günler sonraki çalıştırmada.
const gunYaz = (K, gun) => YURTICI.forEach((u, i) => {
  if (!K[u.turib ? "TÜRİB" : u.borsa]) return;
  seriyeYaz(yi.urunler[i], gun, urunFiyati(u, K), urunMiktari(u, K), gunEkle(bugun, -SAKLA_GUN));
});
const pdfMetin = (buf, ad) => {
  const f = path.join(os.tmpdir(), ad);
  fs.writeFileSync(f, buf);
  const p = spawnSync("pdftotext", ["-layout", f, "-"], { encoding: "utf8" });
  try { fs.unlinkSync(f); } catch { /* geçici dosya */ }
  if (p.status !== 0) throw new Error("pdftotext");
  return p.stdout;
};
{
  // Gereksiz yeniden indirme (denetim 03.12.2026, 13): eskiden her çalıştırma (günde ~9) son bülten gününün 2 gün gerisinden başlıyordu (borsa başına 3 gün yeniden).
  // Şimdi geriye 2 gün yalnız 6 saatte bir ("derin": geç düzeltilen bülten kaçmasın); diğer çalıştırmalarda yalnız son bülten günü ve sonrası istenir.
  const derin = !taze("yenib", 6);
  const ilkGun = (b) => (yi.kontrolB[b] ? gunEkle(yi.kontrolB[b], derin ? -2 : 0) : gunEkle(bugun, -ILK_GUN)), bas = Object.fromEntries(YENI.map((b) => [b, ilkGun(b)]));
  const liste = { "İzmir": null, Samsun: null };
  // İzmir: bülten adları düzensiz olduğu için aylık liste alınır (sayfadaki doğrulama anahtarı ve çereziyle); PDF'in içindeki tarih ayrıca denetlenir
  try {
    const S0 = "https://itb.org.tr/bultenler/gunluk/tescil", r = await fetch(S0, { headers: { ...UA, Accept: "text/html" }, signal: AbortSignal.timeout(istekSuresi(S0)) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const html = await r.text(), cerez = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(";")[0]).join("; ");
    const anahtarD = (html.match(/name=["']?__RequestVerificationToken["']?[^>]*?value=["']?([^"'\s>]+)/) || [])[1];
    if (!anahtarD) throw new Error("doğrulama anahtarı bulunamadı");
    const M = new Map();
    for (let ay = bas["İzmir"].slice(0, 7); ay <= bugun.slice(0, 7); ay = gunEkle(ay + "-28", 5).slice(0, 7)) {
      const P = "https://itb.org.tr/Newsletters/GetNewsletters", govde = new URLSearchParams({ __RequestVerificationToken: anahtarD, SkipPageRank: "0", Take: "40", LangId: "1", CatId: "9", TypeId: "25", PeriotId: "39", Year: ay.slice(0, 4), Month: String(+ay.slice(5, 7)), Day: "0" });
      const y = await fetch(P, { method: "POST", headers: { ...UA, Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest", Referer: S0, ...(cerez ? { Cookie: cerez } : {}) }, body: govde.toString(), signal: AbortSignal.timeout(istekSuresi(P)) });
      if (!y.ok) throw new Error("liste HTTP " + y.status);
      for (const [d, yol] of izmirListe((await y.json()).msj || "")) if (!M.has(d)) M.set(d, yol);
      await bekle(400);
    }
    liste["İzmir"] = M;
  } catch (e) { hataYaz("İzmir", "bülten listesi", e); }
  try {
    const M = new Map();
    for (let y = +bas.Samsun.slice(0, 4); y <= +bugun.slice(0, 4); y++) for (const [d, adres] of samsunListe(await getir(`https://www.samsuntb.org.tr/bultenler/gunluk-bultenler/${y}-yili-gunluk-bultenler/`, false))) M.set(d, adres);
    liste.Samsun = M;
  } catch (e) { hataYaz("Samsun", "bülten listesi", e); }
  const pdfOku = async (adres, oku, gun, b) => {
    const buf = await getirIkili(adres);
    if (!buf) return null;
    const o = oku(pdfMetin(buf, "yk_" + b + "_" + gun + ".pdf"));
    return o.tarih === gun && o.satirlar.length ? o.satirlar : null; // içindeki tarih başka günse alınmaz
  };
  const OKU = {
    "İzmir": (gun) => (liste["İzmir"] && liste["İzmir"].has(gun) ? pdfOku("https://itb.org.tr" + encodeURI(liste["İzmir"].get(gun)), tescilSatirlar, gun, "izmir") : null),
    Karaman: (gun) => { const [y, m, d] = gun.split("-"); return pdfOku(`https://www.karamantb.org.tr/yuklemeler/bultenler/${d}-${m}-${y}.pdf`, tobbSatirlar, gun, "karaman"); },
    Samsun: (gun) => (liste.Samsun && liste.Samsun.has(gun) ? pdfOku(liste.Samsun.get(gun), tobbSatirlar, gun, "samsun") : null),
    Mersin: async (gun) => {
      // diğer okuyucularla aynı kalıp (getir): istek süresi sınırlı, hata olursa yeniden dener, site yanıt vermiyorsa o çalıştırmada bir daha sorulmaz
      const [y, m, d] = gun.split("-"), L = mersinSatirlar(await getir(`https://mersintb.org.tr/SecilenTarih/${d}-${m}-${y}`, false, { method: "POST", headers: { "X-Requested-With": "XMLHttpRequest" } }), gun);
      return L.length ? L : null;
    },
    "Çorum": async (gun) => { const L = corumSatirlar(await getir("https://www.corumtb.org.tr/Bulten/Tarih?tarih=" + gun, true), gun); return L.length ? L : null; },
  };
  let bitti = true;
  for (let gun = Object.values(bas).sort()[0]; gun <= bugun; gun = gunEkle(gun, 1)) {
    const hg = new Date(gun + "T00:00:00Z").getUTCDay();
    if (hg === 0 || hg === 6) continue;
    if (!vakitVar()) { bitti = false; console.error("Yeni borsalar: süre doldu,", gun, "ve sonrası sonraki çalıştırmada"); break; }
    const K = {};
    await Promise.all(YENI.filter((b) => gun >= bas[b]).map(async (b) => {
      try { const L = await OKU[b](gun); if (L) { K[b] = L; say[b]++; yi.kontrolB[b] = gun; } } catch (e) { hataYaz(b, gun, e); }
    }));
    gunYaz(K, gun);
    if (Object.keys(K).length) await bekle(300);
  }
  if (bitti && derin) sonuc.cekim.yenib = sonuc.guncel;
  // Erzurum: ürün geçmişi tek istekte gelir (son 120 gün); 6 saatte bir
  if (taze("erzurum", 6)) console.log("Erzurum: son 6 saat içinde çekildi, atlandı");
  else if (bitti && vakitVar()) {
    let tamamE = true;
    for (const [i, u] of YURTICI.entries()) {
      if (u.borsa !== "Erzurum") continue;
      try {
        const L = [];
        for (const sl of u.slug) L.push(await getir(`https://www.erzurumtb.org.tr/api/v1/prices/history/${sl}?from=${gunEkle(bugun, -120)}&to=${bugun}`, true));
        const M = new Map(yi.urunler[i].seri);
        for (const [d, v] of erzurumSeri(L)) if (d <= bugun) M.set(d, v);
        yi.urunler[i].seri = [...M.entries()].filter(([d]) => d >= gunEkle(bugun, -SAKLA_GUN)).sort((a, b) => (a[0] < b[0] ? -1 : 1));
        say.Erzurum++;
      } catch (e) { tamamE = false; hataYaz("Erzurum", u.ad, e); }
    }
    if (tamamE) sonuc.cekim.erzurum = sonuc.guncel;
  }
}
// TÜRİB: günde tek sayfa (bütün iller). Site art arda isteği kesiyor → istekler arası en az 5,5 sn; yanıt vermezse bir kez daha denenir, olmazsa gün "eksik" listesine yazılır.
// Süre (denetim 03.12.2026, 1): 45 sn'ye yalnız 3 gün sığıyordu; şimdi 100 sn (≈8–10 gün). Olağan çalıştırma 1–2 dakikada bittiği için yer var; borsalar çok yavaşsa
// motorine 45 sn kalacak biçimde kısalır (en az 30 sn). Sert sınır (SERT_SN, 8 dk) ve iş akışının 11 dakikalık sınırı değişmedi.
asama("TÜRİB", Math.max(30, Math.min(100, (BASLANGIC + (SERT_SN - 45) * 1000 - Date.now()) / 1000)) + UZUN);
{
  const T0 = "https://www.turib.com.tr/gunluk-bulten/";
  const turibGetir = async (gun) => {
    for (let i = 0; ; i++) {
      try {
        const r = await fetch(T0, { method: "POST", headers: { ...UA, Accept: "text/html", "Content-Type": "application/x-www-form-urlencoded", Referer: T0 }, body: `getbulletin_date=${gun}&submit=Listele`, signal: AbortSignal.timeout(istekSuresi(T0)) });
        if (!r.ok) throw new Error("HTTP " + r.status);
        return turibSatirlar(await r.text(), gun);
      } catch (e) { if (i >= 1 || vazgec(e) || asamaSon - Date.now() < 20000) throw e; await bekle(8000); }
    }
  };
  const d = { kontrol: yi.kontrolB["TÜRİB"] || "", bakilan: yi.turib.bakilan, eksik: yi.turib.eksik }, eksikDene = !taze("turibEksik", 3);
  const R = await turibTara(d, { bugun, ilkGun: ILK_GUN, getir: turibGetir, yaz: (T, gun) => gunYaz({ "TÜRİB": T }, gun), kalan: () => asamaSon - Date.now(), bekle, vazgec, log: (t) => console.error(t), eksikDene });
  if (d.kontrol) yi.kontrolB["TÜRİB"] = d.kontrol;
  yi.turib = { bakilan: d.bakilan || "", eksik: d.eksik };
  say["TÜRİB"] = R.okunan;
  if (R.eksikDenendi) sonuc.cekim.turibEksik = sonuc.guncel;
  if (!R.bitti) console.error("TÜRİB:", R.hata >= TURIB_HATA ? "site hata veriyor," : "süre doldu,", R.kalan, "ve sonrası sonraki çalıştırmada");
  console.log(`TÜRİB: ${R.istek} istek, ${R.okunan} gün okundu, ${R.bos} gün işlemsiz/boş, ${R.hata} hata; kesinleşen son gün ${d.bakilan || "—"}; eksik günler: ${d.eksik.join(", ") || "yok"}`);
}
// Hiç işlem görmemiş TÜRİB bölge serileri (bosAtla) dosyaya yazılmaz; boş satır üretmesin
sonuc.yurtici = { ...yi, urunler: yi.urunler.filter((x, i) => !(YURTICI[i].bosAtla && !x.seri.length)) };
const TUM_B = [...BORSALAR, ...YENI, "Erzurum", "TÜRİB"];
if (TUM_B.some((b) => say[b])) basarili++;
console.log(`Yurt içi: ${TUM_B.map((b) => b + " " + say[b] + (b === "Erzurum" ? " ürün" : " gün")).join(", ")} okundu; ${say.hata} hata.`);
if (eslesmeyen.size) console.log("Gaziantep bülteninde eşleşmeyen küspe/pamuk adları:", [...eslesmeyen].join(" | "));
asama("motorin", 60);
{
  let eM = (eski && eski.motorin) || null;
  const yuv = (x) => Math.round(x * 100) / 100, trS = (x) => yuv(x).toFixed(2).replace(".", ",");
  // Bir kez (surum 2'den önceki kayıtlar): hatalı okuma noktalarını temizle; son kabul edilen değer temiz seriden alınır
  if (eM && eM.surum !== 2 && Array.isArray(eM.seri) && eM.seri.length) {
    const t = motorinTemizle(eM.seri);
    if (t.duzeltilen.length) {
      console.log("Motorin geçmişi: hatalı okuma noktaları düzeltildi:", t.duzeltilen.join(", "));
      const sonN = t.seri[t.seri.length - 1], sag = t.seri.filter(([d]) => !t.duzeltilen.includes(d)).pop();
      eM = { ...eM, seri: t.seri, duzeltilen: [...new Set([...(eM.duzeltilen || []), ...t.duzeltilen])].slice(-30) };
      if (sonN && !(Math.abs(eM.tl / sonN[1] - 1) <= MOT_SAPMA)) eM = { ...eM, tl: sonN[1], tarih: (sag || sonN)[0], yer: "Mersin", kaynak: "önceki değer (hatalı okuma düzeltildi)" };
    }
  }
  const oku = [];
  try { const o = motorinBul(await getir("https://api.opet.com.tr/api/fuelprices/prices?ProvinceCode=33&IncludeAllProducts=true", true)); if (o) oku.push({ ...o, kaynak: "Opet" }); else console.error("Opet motorin: yanıtta motorin fiyatı bulunamadı"); } catch (e) { console.error("Opet motorin:", e.message); }
  // Yedek kaynak yalnız Opet okunamadıysa ya da Opet'in rakamı son kabul edilenden %15'ten çok farklıysa (teyit için) sorulur
  if (!oku.length || (eM && eM.tl > 0 && Math.abs(oku[0].tl / eM.tl - 1) > MOT_SAPMA)) {
    try { const o = motorinHtml(await getir("https://www.petrolofisi.com.tr/akaryakit-fiyatlari/mersin-akaryakit-fiyatlari", false)); if (o) oku.push({ ...o, kaynak: "Petrol Ofisi" }); else console.error("PO motorin: sayfada motorin sütunu ya da Mersin satırı açıkça bulunamadı (tahmin edilmedi)"); } catch (e) { console.error("PO motorin:", e.message); }
  }
  const gun = trGun(Date.now()), k = motorinKarar(eM, oku, gun), ek = { surum: 2, ...(eM && eM.duzeltilen && eM.duzeltilen.length ? { duzeltilen: eM.duzeltilen } : {}), ...(eM && eM.not ? { not: eM.not } : {}) };
  if (k.kabul) {
    const y = motorinSeri(eM, k.kabul, gun);
    if (ek.duzeltilen) { ek.duzeltilen = ek.duzeltilen.filter((d) => d !== gun); if (!ek.duzeltilen.length) delete ek.duzeltilen; }
    sonuc.motorin = { tl: y.tl, tarih: gun, yer: "Mersin " + k.kabul.ilce, kaynak: y.kaynak, seri: y.seri.slice(-400), ...ek };
    console.log(`Motorin: ${sonuc.motorin.tl} TL/L (${y.kaynak}, ${sonuc.motorin.yer}; ${k.neden}${y.kaynak !== k.kabul.kaynak ? "; " + k.kabul.kaynak + " " + trS(k.kabul.tl) + " okundu, firma farkı sayıldı" : ""})`);
  } else if (eM) {
    const temel = String(eM.kaynak || "").replace(/ ?\((önceki değer|hatalı okuma)[^)]*\)$/, "") || "önceki değer";
    const not = k.bekleyen ? `${k.bekleyen.kaynak} ${trS(k.bekleyen.tl)} TL/L teyit edilmedi` : "kaynaklara ulaşılamadı";
    sonuc.motorin = { tl: eM.tl, tarih: eM.tarih, yer: eM.yer, kaynak: temel === "önceki değer" ? `önceki değer (${not})` : `${temel} (önceki değer; ${not})`, seri: (eM.seri || []).slice(-400), eski: true, ...(k.bekleyen ? { bekleyen: k.bekleyen } : {}), ...ek };
    console.log(k.bekleyen ? `Motorin: ${k.bekleyen.kaynak} ${trS(k.bekleyen.tl)} TL/L son kabul edilen ${trS(eM.tl)} TL/L'den %${Math.round(Math.abs(k.bekleyen.tl / eM.tl - 1) * 100)} farklı ve teyit edilmedi (${k.bekleyen.gunler.length}/${MOT_GUN} gün); önceki değer korundu.` : "Motorin çekilemedi; önceki değer korundu.");
  }
}
if (!basarili) { console.error("Hiç kaynak çekilemedi; dosya değiştirilmedi."); process.exit(1); }
// Bölge alanı: bu çalıştırmada çekilemeyip önceki dosyadan taşınan seriler dahil bütün dünya serilerine yazılır
for (const u of sonuc.urunler) { const b = dunyaBolge(u); if (b) u.bolge = b; }
{ const n = veriTemizle(sonuc, bugun); if (n) console.error("Bozuk nokta:", n, "nokta (sayı değil, sıfır/eksi ya da ileri tarihli) dosyaya yazılmadı"); }
gorulmeIsle(sonuc, eski, sonuc.guncel.slice(0, 16) + "Z");
for (const u of sonuc.urunler) if (geriAlinan.has(u.sembol)) u.gorulme = geriAlinan.get(u.sembol);
const sn = Math.round((Date.now() - BASLANGIC) / 1000), eskiYas = eski ? Date.now() - Date.parse(eski.guncel) : NaN;
// Veri değişmediyse son yazımdan 40 dakika geçmeden dosyalara dokunulmaz (art arda çalıştırmalar boş kayıt üretmesin). 40 dakikayı geçince değişmese de yazılır: "güncelleme" saati
// fiyatlara en son ne zaman bakıldığını göstersin (kullanıcı isteği 27.12.2026; önceden 20 saatti, telefonda saat duruyor, güncelleme çalışmıyor sanılıyordu) ve haftalık kaynakların 6 saat sayacı kayda geçsin
if (eski && fs.existsSync(OUT) && fs.existsSync(ARSIV) && eskiYas >= 0 && eskiYas < 40 * 6e4 && veriAyni(sonuc, eski)) {
  console.log(`Veri değişmedi: dosyalar yazılmadı (son yazım ${eski.guncel}); ${basarili} kaynak grubu çekildi; ${sn} sn`);
} else {
  vadeGecisIsle(sonuc);
  fs.writeFileSync(ARSIV, JSON.stringify(sonuc));
  fs.writeFileSync(OUT, JSON.stringify(sayfaKes(sonuc, bugun)));
  console.log(`${path.basename(OUT)} (son ${SAYFA_GUN} gün) ve ${path.basename(ARSIV)} yazıldı: ${basarili} kaynak grubu çekildi, ${sonuc.urunler.filter((u) => u.eski).length} dünya serisi eski kaldı; USD/TRY ${kur.at(-1)[1].toFixed(2)} (${kur.at(-1)[0]}); ${sn} sn`);
}
