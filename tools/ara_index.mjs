#!/usr/bin/env node
/* YemAkıl — Tek Arama dizini üreticisi (V295, Aşama 1)
   Kullanım: node tools/ara_index.mjs        → ara-index.json üretir
   Gerçek çalışma verisinden (index.html + saglik.html) aranabilir kayıtları çıkarır.
   YEM/HASTALIK/SÖZLÜK/ANATOMİ/AŞI/KAVRAM içerikleri değişince yeniden çalıştırın (YAYIN.md).
   Çevrimdışı: ara.html bu JSON'u yükler; başka veri kaynağına gerek yok. */
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kisalt = (s, n = 170) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

(async () => {
  const b = await chromium.launch();
  const out = [];

  /* ---- 1) RASYON (index.html): yemler + kavramlar ---- */
  const p = await b.newPage();
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForTimeout(800);
  const rasyon = await p.evaluate(() => {
    const r = { yem: [], kavram: [] };
    // yem kaynak kodlarını okunur ada çevir
    const SRC = { ref: 'YemAkıl referans', NASEM: 'NASEM 2021', INRA: 'INRA 2018', feedipedia: 'Feedipedia' };
    if (typeof S !== 'undefined' && S.feeds) {
      S.feeds.forEach(f => {
        if (!f || !f.n) return;
        const parts = [];
        if (f.dm) parts.push('KM %' + f.dm);
        if (f.cp) parts.push('HP %' + f.cp);
        if (f.me) parts.push('ME ' + f.me + ' Mcal/kg');
        if (f.ndf) parts.push('NDF %' + f.ndf);
        if (f.ca) parts.push('Ca %' + f.ca);
        if (f.ph) parts.push('P %' + f.ph);
        let src = f.src || '';
        for (const key in SRC) if (src === key || String(src).indexOf(key) === 0) { src = SRC[key]; break; }
        r.yem.push({ t: f.n, c: 'yem', s: f.fam || '', d: parts.join(' · ') + (src ? ' · Kaynak: ' + src : ''), u: 'index.html#ara=' + encodeURIComponent('yem:' + f.n), k: (f.fam || '') });
      });
    }
    if (typeof EXP !== 'undefined') {
      Object.keys(EXP).forEach(key => {
        r.kavram.push({ t: key, c: 'kavram', s: '', d: 'Rasyon değerlendirmesinde kullanılan ölçü; düşük/yüksek olduğunda ne anlama geldiği ve ne yapılacağı Rasyon’da açıklanır.', u: 'index.html#ara=' + encodeURIComponent('kavram:' + key), k: '' });
      });
    }
    return r;
  });
  out.push(...rasyon.yem, ...rasyon.kavram);

  /* ---- 2) SAĞLIK (saglik.html): hastalık, sözlük, anatomi, aşı ---- */
  const q = await b.newPage();
  await q.goto('file://' + path.join(ROOT, 'saglik.html'));
  await q.waitForTimeout(900);
  const saglik = await q.evaluate(() => {
    const r = { hastalik: [], sozluk: [], anatomi: [], asi: [] };
    const TUR = { sut: 'Süt', besi: 'Besi', koyun: 'Küçükbaş', buzagi: 'Buzağı', duve: 'Düve', genel: 'Genel' };
    // hastalık kartları (SG_H)
    if (window.SG_H) window.SG_H.forEach(h => {
      if (!h || !h.n) return;
      const tur = (h.g || []).map(x => TUR[x] || x).join(', ');
      // nedenler + belirtiler arama anahtarı olsun
      const kw = [].concat(h.ne || [], h.be || [], h.bi || []).join(' ');
      r.hastalik.push({ t: h.n, c: 'hastalik', s: tur, d: (h.nd || '').replace(/\s+/g, ' ').trim().slice(0, 170), u: 'saglik.html#ara=' + encodeURIComponent('h:' + h.k), k: kw.slice(0, 300) });
    });
    // sözlük (SG_SOZ): [ad, anahtar, tanım] — deep-link indeksle (sozAc(i) indeks alır)
    if (window.SG_SOZ) window.SG_SOZ.forEach((s, i) => {
      if (!s || !s[0]) return;
      r.sozluk.push({ t: s[0], c: 'sozluk', s: '', d: (s[2] || '').replace(/\s+/g, ' ').trim().slice(0, 170), u: 'saglik.html#ara=' + encodeURIComponent('s:' + i), k: (s[1] || '').replace(/[|=]/g, ' ') });
    });
    // anatomi: SG_AN (okunur ad + tanım + işlev + uyarı) + SG_AN3 parça adları (ek anahtar)
    const an3 = window.SG_AN3 || {};
    const parcaAdlari = key => { const o = an3[key]; if (!o) return ''; return (o.parca || []).map(p => Array.isArray(p) ? p[0] : (p && p.ad) || '').filter(Boolean).join(' '); };
    if (window.SG_AN) window.SG_AN.forEach(o => {
      if (!o || !o.k) return;
      const kw = [].concat(o.is || [], o.uy || [], o.h || []).join(' ') + ' ' + parcaAdlari(o.k);
      r.anatomi.push({ t: o.ad || o.k, c: 'anatomi', s: 'Organ', d: (o.nd || '').replace(/\s+/g, ' ').trim().slice(0, 170), u: 'saglik.html#ara=' + encodeURIComponent('an:' + o.k), k: kw.replace(/\s+/g, ' ').trim().slice(0, 320) });
    });
    // aşı programları (SG_ASI)
    if (window.SG_ASI) Object.keys(window.SG_ASI).forEach(sp => {
      const a = window.SG_ASI[sp]; if (!a) return;
      const asilar = (a.satir || []).map(x => x.ad).filter(Boolean);
      r.asi.push({ t: (a.ad || sp) + ' aşı programı', c: 'asi', s: a.alt || '', d: (a.acik || '').replace(/\s+/g, ' ').trim().slice(0, 140) + (asilar.length ? ' — Aşılar: ' + asilar.join('; ') : ''), u: 'saglik.html#ara=' + encodeURIComponent('asi:' + sp), k: asilar.join(' ').slice(0, 300) });
      // her aşı satırı da aranabilir
      (a.satir || []).forEach(x => { if (x && x.ad) r.asi.push({ t: x.ad, c: 'asi', s: (a.ad || sp) + ' programı', d: ((x.zaman || '') + (x.neden ? ' — ' + x.neden : '')).replace(/\s+/g, ' ').trim().slice(0, 170), u: 'saglik.html#ara=' + encodeURIComponent('asi:' + sp), k: '' }); });
    });
    return r;
  });
  out.push(...saglik.hastalik, ...saglik.sozluk, ...saglik.anatomi, ...saglik.asi);

  await b.close();

  // tekilleştir (t+c+u aynıysa bir kez)
  const gor = new Set(), tekil = [];
  for (const e of out) { const key = e.c + '|' + e.t + '|' + e.u; if (gor.has(key)) continue; gor.add(key); tekil.push(e); }

  const say = {};
  tekil.forEach(e => { say[e.c] = (say[e.c] || 0) + 1; });
  const data = { v: 1, uretim: new Date().toISOString().slice(0, 10), say, kayit: tekil };
  // JS olarak yaz (window.ARA): fetch/CORS'a gerek yok, file:// ve çevrimdışı çalışır
  fs.writeFileSync(path.join(ROOT, 'ara-index.js'), 'window.ARA=' + JSON.stringify(data) + ';');
  console.log('ara-index.js üretildi:', tekil.length, 'kayıt', JSON.stringify(say));
})();
