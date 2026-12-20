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

(async () => {
  const icerik = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'bilgi_icerik.json'), 'utf8'));
  const list = Array.isArray(icerik) ? icerik : (icerik.feeds || []);

  // 1) Kütüphaneden besin değerleri
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForTimeout(800);
  const lib = await p.evaluate(() => {
    const m = {};
    if (typeof S !== 'undefined' && S.feeds) S.feeds.forEach(f => {
      m[f.n] = { dm: f.dm, me: f.me, cp: f.cp, ndf: f.ndf, adf: f.adf, ca: f.ca, ph: f.ph };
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
    if (L) BESIN_ALAN.forEach(k => { besin[k] = (L[k] == null ? null : Math.round(L[k] * 100) / 100); });
    yem[e.ad] = {
      ref: ref, rol: e.rol, ozet: e.ozet,
      gorev: e.gorev || '', eksiklik: e.eksiklik || '',
      kullan: e.kullan || null,
      birlikte: e.birlikte || [], isleme: e.isleme || '',
      dikkat: e.dikkat || [], saklama: e.saklama || '', turkiye: e.turkiye || '',
      fiyat: !!e.fiyat, besin: L ? besin : null, kaynaklar: e.kaynaklar || []
    };
  }

  const bugun = new Date().toISOString().slice(0, 10);
  const out = 'window.BILGI=' + JSON.stringify({ v: 296, uretim: bugun, say: Object.keys(yem).length, yem }) + ';\n';
  fs.writeFileSync(path.join(ROOT, 'bilgi-veri.js'), out);
  console.log('bilgi-veri.js yazıldı:', Object.keys(yem).length, 'hammadde');
  if (eksik.length) { console.log('UYARI — kütüphanede ref bulunamadı (besin boş):'); eksik.forEach(x => console.log('  -', x)); }
})();
