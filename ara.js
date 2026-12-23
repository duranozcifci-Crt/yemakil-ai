/* YemAkıl — Tek Arama (V295, Aşama 1)
   window.ARA (ara-index.js) üzerinde çevrimdışı arama; sonuçtan ilgili programa deep-link.
   Kayıt: {t başlık, c kategori, s alt, d açıklama, u hedef url (#ara=...), k ek anahtar} */
(function () {
  'use strict';
  var D = (window.ARA && window.ARA.kayit) || [];
  var $ = function (id) { return document.getElementById(id); };
  var KAT = [
    ['yem', 'Yem / hammadde'], ['hastalik', 'Hastalık'], ['asi', 'Aşı'],
    ['anatomi', 'Anatomi'], ['sozluk', 'Sözlük'], ['kavram', 'Rasyon ölçüsü'],
    ['bilgi', 'Bilgi Bankası'], ['program', 'Program']
  ];
  var KATAD = {}; KAT.forEach(function (x) { KATAD[x[0]] = x[1]; });

  /* Türkçe harfe duyarsız katlama: büyük/küçük + ç/ğ/ı/ö/ş/ü/â sadeleştir */
  function fold(s) {
    s = String(s || '');
    s = s.replace(/İ/g, 'i').replace(/I/g, 'i').replace(/\u0130/g, 'i');
    s = s.toLowerCase();
    return s.replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i')
      .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
      .replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u');
  }
  // her kayıt için katlanmış arama metnini önceden hesapla
  D.forEach(function (e) {
    e._t = fold(e.t); e._s = fold(e.s); e._d = fold(e.d); e._k = fold(e.k);
    e._all = e._t + ' ' + e._s + ' ' + e._d + ' ' + e._k;
  });

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* kelimeleri başlık/açıklamada işaretle (katlanmış konuma göre) */
  function vurgula(metin, kelimeler) {
    if (!kelimeler.length) return esc(metin);
    var f = fold(metin), araliklar = [];
    kelimeler.forEach(function (w) {
      if (!w) return; var i = 0;
      while ((i = f.indexOf(w, i)) !== -1) { araliklar.push([i, i + w.length]); i += w.length; }
    });
    if (!araliklar.length) return esc(metin);
    araliklar.sort(function (a, b) { return a[0] - b[0]; });
    // birleştir
    var birl = [araliklar[0].slice()];
    for (var j = 1; j < araliklar.length; j++) {
      var son = birl[birl.length - 1];
      if (araliklar[j][0] <= son[1]) son[1] = Math.max(son[1], araliklar[j][1]);
      else birl.push(araliklar[j].slice());
    }
    var out = '', pos = 0;
    birl.forEach(function (r) { out += esc(metin.slice(pos, r[0])) + '<mark>' + esc(metin.slice(r[0], r[1])) + '</mark>'; pos = r[1]; });
    out += esc(metin.slice(pos));
    return out;
  }

  var aktifKat = ''; // '' = tümü
  var sonSorgu = '';

  /* chip (süzgeç) satırı */
  function chipleriKur() {
    var say = {}; D.forEach(function (e) { say[e.c] = (say[e.c] || 0) + 1; });
    var h = '<button type="button" class="chip" data-k="" aria-pressed="true">Tümü (' + D.length + ')</button>';
    KAT.forEach(function (x) { if (say[x[0]]) h += '<button type="button" class="chip" data-k="' + x[0] + '" aria-pressed="false">' + x[1] + ' (' + say[x[0]] + ')</button>'; });
    $('chips').innerHTML = h;
    [].forEach.call($('chips').querySelectorAll('.chip'), function (b) {
      b.onclick = function () {
        aktifKat = b.getAttribute('data-k');
        [].forEach.call($('chips').querySelectorAll('.chip'), function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        calistir();
      };
    });
  }

  function skor(e, kelimeler) {
    // AND: her kelime en az bir alanda geçmeli
    var s = 0;
    for (var i = 0; i < kelimeler.length; i++) {
      var w = kelimeler[i];
      if (e._all.indexOf(w) === -1) return 0;
      if (e._t.indexOf(w) === 0) s += 100;          // başlık başı
      else if (e._t.indexOf(w) !== -1) s += 60;     // başlıkta
      else if (e._s.indexOf(w) !== -1) s += 25;     // alt
      else if (e._d.indexOf(w) !== -1) s += 10;     // açıklama
      else s += 3;                                  // yalnız anahtar
    }
    if (e._t === kelimeler.join(' ')) s += 50;      // tam başlık eşleşmesi
    return s;
  }

  var MAXGRUP = 25; // kategori başına en çok

  function calistir() {
    var ham = $('q').value.trim();
    sonSorgu = ham;
    var sonuc = $('sonuc'), bos = $('bos'), dur = $('dur');
    if (!ham) {
      // boş sorgu: kategori özeti
      sonuc.innerHTML = '';
      bos.hidden = false;
      bos.innerHTML = 'Bir şey yazın; yazdıkça arar. Örnek: <b>mısır</b>, <b>ketozis</b>, <b>işkembe</b>, <b>nişasta</b>, <b>buzağı aşısı</b>.<br><br>' +
        KAT.map(function (x) { var n = D.filter(function (e) { return e.c === x[0]; }).length; return n ? '<span style="display:inline-block;margin:3px 5px">' + x[1] + ': <b>' + n + '</b></span>' : ''; }).join('');
      dur.textContent = 'Toplam ' + D.length + ' kayıt — çevrimdışı.';
      return;
    }
    var kelimeler = fold(ham).split(/\s+/).filter(Boolean);
    var havuz = aktifKat ? D.filter(function (e) { return e.c === aktifKat; }) : D;
    var bulundu = [];
    havuz.forEach(function (e) { var s = skor(e, kelimeler); if (s > 0) bulundu.push([s, e]); });
    bulundu.sort(function (a, b) { return b[0] - a[0] || a[1].t.localeCompare(b[1].t, 'tr'); });

    if (!bulundu.length) {
      sonuc.innerHTML = ''; bos.hidden = false;
      bos.innerHTML = '<b>“' + esc(ham) + '”</b> için sonuç yok.<br>Farklı bir kelime deneyin ya da üstteki süzgeci “Tümü” yapın.';
      dur.textContent = '';
      return;
    }
    bos.hidden = true;
    // kategoriye göre grupla; grup içini puanla sıralı tut, grup en iyi puanı sakla
    var grup = {}, enIyi = {};
    bulundu.forEach(function (p) { var c = p[1].c; (grup[c] = grup[c] || []).push(p[1]); if (enIyi[c] === undefined) enIyi[c] = p[0]; });
    // grupları en iyi eşleşme puanına göre sırala (eşitlikte KAT sırası)
    var katIx = {}; KAT.forEach(function (x, i) { katIx[x[0]] = i; });
    var sira = Object.keys(grup).sort(function (a, b) { return enIyi[b] - enIyi[a] || katIx[a] - katIx[b]; });
    var h = '', toplam = 0, kesik = 0;
    sira.forEach(function (c) {
      var x = [c, KATAD[c]]; var g = grup[c]; if (!g || !g.length) return;
      var gosterilen = g.slice(0, MAXGRUP); kesik += (g.length - gosterilen.length);
      h += '<div class="grp"><div class="grpH">' + x[1] + ' (' + g.length + ')</div>';
      gosterilen.forEach(function (e) {
        toplam++;
        h += '<div class="it"><div class="t"><span>' + vurgula(e.t, kelimeler) + '</span>' +
          '<span class="bd ' + e.c + '">' + KATAD[e.c] + '</span>' +
          (e.s ? '<span class="sub">' + esc(e.s) + '</span>' : '') + '</div>' +
          (e.d ? '<div class="d">' + vurgula(e.d, kelimeler) + '</div>' : '') +
          '<a class="go" href="' + esc(e.u) + '">Programda aç →</a></div>';
      });
      h += '</div>';
    });
    sonuc.innerHTML = h;
    dur.textContent = bulundu.length + ' sonuç' + (kesik ? ' (her türde ilk ' + MAXGRUP + ' gösterildi)' : '');
  }

  // kurulum
  chipleriKur();
  var t = null;
  $('q').addEventListener('input', function () { clearTimeout(t); t = setTimeout(calistir, 90); });
  $('q').addEventListener('search', calistir);
  // URL'de ?q=... varsa doldur
  try {
    var m = (location.search.match(/[?&]q=([^&]*)/) || [])[1];
    if (m) { $('q').value = decodeURIComponent(m.replace(/\+/g, ' ')); }
  } catch (e) { }
  calistir();
  $('q').focus();
  // dışarıdan test/erişim için
  window.araCalistir = calistir;
})();
