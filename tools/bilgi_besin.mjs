#!/usr/bin/env node
/* YemAkıl — Bilgi Bankası montaj betiği (V296, Aşama 2)
   Kullanım: node tools/bilgi_besin.mjs   → bilgi-veri.js üretir
   tools/bilgi_icerik.json (elle/araştırmayla yazılmış KAYNAKLI içerik; besin YOK)
   ile index.html yem kütüphanesinin besin değerlerini (KM/ME/HP/NDF/ADF/Ca/P) birleştirir.
   Böylece sayılar uygulamanın kütüphanesinden gelir, rasyon motoruyla birebir tutarlıdır.
   İçerik ya da kütüphane değişince yeniden çalıştırın (YAYIN.md). Çevrimdışı: bilgi.html bunu yükler. */
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BESIN_ALAN = ['dm', 'me', 'cp', 'ndf', 'adf', 'ca', 'ph'];
// V297: genişletilmiş besin — motorun kendi hesabından (mx0/staOf/carbOf), yalnız >0 ise yazılır.
const EK_ALAN = ['nisasta', 'seker', 'yag', 'bypass', 'lizin', 'metiyonin'];
// Mineral/katkı kartlarında ürünün alınma nedeni olan değer (oksitte Mg, tuzda Na/Cl, melasta şeker, bypass yağda yağ): yalnız belirgin (≥%5) olan yazılır.
const VMK_ALAN = ['mg', 'na', 'cl', 'seker', 'yag'];

(async () => {
  const icerik = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'bilgi_icerik.json'), 'utf8'));
  const list = Array.isArray(icerik) ? icerik : (icerik.feeds || []);

  // V300: besin değişim aralıkları (kaynaklı, workflow'la üretildi) — varsa yüklenir.
  // Biçim: [{ad, aralik:{<alan>:[min,max], ...}}, ...] ; ada göre eşleşir.
  const aralikMap = {};
  try {
    const af = path.join(ROOT, 'tools', 'bilgi_aralik.json');
    if (fs.existsSync(af)) {
      const arr = JSON.parse(fs.readFileSync(af, 'utf8'));
      (Array.isArray(arr) ? arr : (arr.kartlar || [])).forEach(x => { if (x && x.ad && x.aralik) aralikMap[x.ad] = x.aralik; });
    }
  } catch (e) { console.log('UYARI — bilgi_aralik.json okunamadı:', e.message); }

  // 1) Kütüphaneden besin değerleri
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForTimeout(800);
  const lib = await p.evaluate(() => {
    const m = {};
    const num = v => (typeof v === 'number' && isFinite(v)) ? v : null;
    if (typeof S !== 'undefined' && S.feeds) S.feeds.forEach(f => {
      const o = { dm: f.dm, me: f.me, cp: f.cp, ndf: f.ndf, adf: f.adf, ca: f.ca, ph: f.ph };
      // Genişletilmiş besin: motorun kendi yem-başına hesabından (kütüphaneyle birebir tutarlı).
      try { if (typeof staOf === 'function') o.nisasta = num(staOf(f)); } catch (e) {}
      try { if (typeof carbOf === 'function') { const c = carbOf(f); o.seker = num(c.sug); o.sekerVar = !!c.known; } } catch (e) {}
      try {
        if (typeof mx0 === 'function') { const x = mx0(f); o.yag = num(x.ee); o.bypass = num(x.rup); o.lizin = num(x.lys); o.metiyonin = num(x.met); o.mg = num(x.mg); o.na = num(x.na); o.cl = num(x.cl); }
        // Süt ikame yeminde yağ, ürünün adındaki etiket değeridir (motorun aile değeri üç ürüne de aynı %18'i verir); kuru maddeye çevrilir.
        const y = /^Süt ikame yemi.*%(\d+) yağ/.exec(f.n); if (y && f.dm) o.yag = +y[1] / f.dm * 100;
        if (y) o.seker = null; // motorun ölçümsüz yeme verdiği varsayılan şeker; mamada laktoz çok daha yüksek, yanlış sayı gösterme
      } catch (e) {}
      m[f.n] = o;
    });
    return m;
  });
  await b.close();

  // 2) Birleştir
  // Yem rolleri besin değeri taşır (kütüphaneden doldurulur); vitamin/mineral/katkı taşımaz.
  const YEM_ROL = ['enerji', 'protein', 'kaba', 'silaj'];
  const yem = {};
  const eksik = [];
  for (const e of list) {
    const ref = e.ref || e.ad;
    const L = lib[ref];
    const yemRol = YEM_ROL.indexOf(e.rol) >= 0;
    // Yem rolünde olup kütüphanede bulunmayan → uyarı (besin boş kalır).
    // Vitamin/mineral/katkı → besin beklenmiyor, uyarı yok.
    if (!L && yemRol && !e.besinYok) eksik.push(e.ad + ' (ref: ' + ref + ')');
    const besin = {};
    if (L) {
      BESIN_ALAN.forEach(k => { besin[k] = (L[k] == null ? null : Math.round(L[k] * 100) / 100); });
      // Genişletilmiş besin yalnız YEM rollerinde anlamlıdır (mineral/vitamin/katkıda gösterilmez);
      // yalnız >0 olanları yaz.
      if (yemRol) EK_ALAN.forEach(k => { if (L[k] != null && L[k] > 0) besin[k] = Math.round(L[k] * 10) / 10; });
      else VMK_ALAN.forEach(k => { if (L[k] >= 5 && (k !== 'seker' || L.sekerVar)) besin[k] = Math.round(L[k] * 10) / 10; });
      // V300: değişim aralığı — yalnız besinde dolu olan alanlar için; tipik (merkez) değeri
      // mutlaka içine alacak biçimde kırpılır (güvenlik), min<max olmalı.
      const ar = aralikMap[e.ad];
      if (ar) {
        const aralik = {};
        Object.keys(besin).forEach(k => {
          const v = besin[k];
          const rg = ar[k];
          if (v == null || v === 0) return;
          if (!Array.isArray(rg) || rg.length !== 2 || rg[0] == null || rg[1] == null) return;
          let lo = Math.min(rg[0], rg[1]), hi = Math.max(rg[0], rg[1]);
          lo = Math.min(lo, v); hi = Math.max(hi, v); // merkez değeri daima içine al
          if (lo === hi) return; // tek nokta → aralık gösterme
          const dec = (k === 'ca' || k === 'ph') ? 100 : (k === 'me') ? 100 : 10;
          aralik[k] = [Math.round(lo * dec) / dec, Math.round(hi * dec) / dec];
        });
        if (Object.keys(aralik).length) besin.aralik = aralik;
      }
    }
    yem[e.ad] = {
      ref: ref, rol: e.rol, ozet: e.ozet,
      gorev: e.gorev || '', eksiklik: e.eksiklik || '',
      kullan: e.kullan || null, oran: e.oran || null, gunluk: e.gunluk || null,
      birlikte: e.birlikte || [], isleme: e.isleme || '',
      artilar: e.artilar || [], eksiler: e.eksiler || [], neZaman: e.neZaman || '',
      kalite: e.kalite || null,
      sindirim: e.sindirim || '', zarar: e.zarar || [], saha: e.saha || null, ekonomi: e.ekonomi || '',
      dikkat: e.dikkat || [], saklama: e.saklama || '', turkiye: e.turkiye || '',
      fiyat: !!e.fiyat, besin: L ? besin : null, besinNot: e.besinNot || undefined, kaynaklar: e.kaynaklar || []
    };
  }

  const bugun = new Date().toISOString().slice(0, 10);
  const out = 'window.BILGI=' + JSON.stringify({ v: 303, uretim: bugun, say: Object.keys(yem).length, yem }) + ';\n';
  fs.writeFileSync(path.join(ROOT, 'bilgi-veri.js'), out);
  console.log('bilgi-veri.js yazıldı:', Object.keys(yem).length, 'hammadde');
  if (eksik.length) { console.log('UYARI — kütüphanede ref bulunamadı (besin boş):'); eksik.forEach(x => console.log('  -', x)); }
})();
