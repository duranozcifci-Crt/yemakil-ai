#!/usr/bin/env python3
"""Nakliye programının yerleşim verisini üretir (nakliye-yer.js).
Kaynak: GeoNames TR dökümü (download.geonames.org/export/dump/TR.zip, admin1CodesASCII.txt, admin2Codes.txt; CC BY 4.0).
İl ve ilçe adlarının Türkçe yazımı OpenStreetMap idari sınır adlarından düzeltilir (osm-adlar.json: [[düzey, ad], …]; © OpenStreetMap katkıcıları, ODbL).
V277: GeoNames'te eksik kalan köy ve mahalleler OpenStreetMap yerleşim noktalarıyla tamamlanır (osm-yer.json: [[ad, il, ilçe, lat, lon, tür], …];
place=city/town/village/hamlet/suburb/neighbourhood/quarter noktaları, il ve ilçesi admin_level 4/6 sınır alanlarından bulunur). Aynı ilçede 3 km içinde aynı adlı kayıt varsa eklenmez.
Kullanım: python3 tools/nakliye_yer.py <indirme_klasörü> <çıktı.js>
Biçim: NK_YER=[[il, lat, lon, [[ilçe, lat, lon, "köy|köy|…", [lat,lon,lat,lon,…]], …]], …]  (koordinatlar ×1000, tam sayı)
"""
import sys, json, math, re, unicodedata
dl, out = sys.argv[1], sys.argv[2]
def tr_key(s):
    return unicodedata.normalize('NFC', s).translate(str.maketrans('çÇğĞıİöÖşŞüÜâÂîÎûÛṣṢ', 'ccggiioossuuaaiiuuss')).lower()
il = {}
for l in open(dl + '/admin1CodesASCII.txt', encoding='utf8'):
    p = l.rstrip('\n').split('\t')
    if p[0].startswith('TR.'):
        il[p[0][3:]] = re.sub(r'\s+(Province|İli)$', '', p[1]).strip()
ilce = {}
for l in open(dl + '/admin2Codes.txt', encoding='utf8'):
    p = l.rstrip('\n').split('\t')
    if p[0].startswith('TR.'):
        _, a1, a2 = p[0].split('.')
        ilce[(a1, a2)] = re.sub(r'\s+(İlçesi|Ilcesi|Merkez İlçesi)$', '', p[1]).strip()
import os
osm4 = {}; osm6 = {}
if os.path.exists(dl + '/osm-adlar.json'):
    for duzey, ad in json.load(open(dl + '/osm-adlar.json', encoding='utf8')):
        if not re.match(r"^[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû .'-]+$", ad): continue
        (osm4 if duzey == '4' else osm6).setdefault(tr_key(re.sub(r'\s+Merkez$', '', ad)), re.sub(r'^(.+)\s+Merkez$', 'Merkez', ad) if duzey == '6' else ad)
eslesmeyen = []
ELLE = {'Muradiye / Berkri': 'Muradiye', 'Şemdinni': 'Şemdinli', 'Şebin Karahisar': 'Şebinkarahisar', 'Ondokuzmayıs': '19 Mayıs', 'Marmara Ereğlisi': 'Marmaraereğlisi'}
SIL = {'Doski Aşireti Bölgesi'}  # gerçek ilçe değil; içindeki yerleşim en yakın ilçeye bağlanır
for c in il: il[c] = osm4.get(tr_key(il[c]), il[c])
for k in list(ilce):
    ad = re.sub(r'\s+(District|Merkez)$', '', ilce[k]).strip()
    if tr_key(ad) in ('merkez', tr_key(il[k[0]])) and osm6.get(tr_key(il[k[0]])) == 'Merkez': ilce[k] = 'Merkez'
    elif tr_key(ad) in osm6 and osm6[tr_key(ad)] != 'Merkez': ilce[k] = osm6[tr_key(ad)]
    elif ad in SIL: del ilce[k]
    elif ad in ELLE: ilce[k] = ELLE[ad]
    else: ilce[k] = ad; eslesmeyen.append(il[k[0]] + '/' + ad)
OK = {'PPL', 'PPLX', 'PPLA', 'PPLA2', 'PPLA3', 'PPLA4', 'PPLC', 'PPLL', 'PPLF', 'PPLS'}
adm2 = {}; ilmer = {}; ilcemer = {}; yer = {}; bos = []
for l in open(dl + '/TR.txt', encoding='utf8'):
    p = l.rstrip('\n').split('\t')
    gid, ad, lat, lon, fc, fcode, a1, a2, nuf = p[0], p[1], float(p[4]), float(p[5]), p[6], p[7], p[10], p[11], int(p[14] or 0)
    if a1 not in il: continue
    if fcode == 'ADM2' and (a1, gid) in ilce: adm2[(a1, gid)] = (lat, lon)
    if fc != 'P' or fcode not in OK: continue
    if fcode in ('PPLA', 'PPLC'): ilmer[a1] = (lat, lon)
    if fcode == 'PPLA2' and (a1, a2) in ilce:
        if (a1, a2) not in ilcemer or tr_key(ad) == tr_key(ilce[(a1, a2)]): ilcemer[(a1, a2)] = (lat, lon)
    if (a1, a2) in ilce: yer.setdefault((a1, a2), []).append((ad, lat, lon, nuf))
    else: bos.append((a1, ad, lat, lon, nuf))
def km(a, b, c, d):
    r = math.pi / 180; x = (d - b) * r * math.cos((a + c) / 2 * r); y = (c - a) * r
    return 6371 * math.hypot(x, y)
mer = {}
for k in ilce:
    m = ilcemer.get(k) or adm2.get(k)
    if m: mer[k] = m
for a1, ad, lat, lon, nuf in bos:  # ilçesi yazılmamış yerler: aynı ilde en yakın ilçe merkezine
    c = [(km(lat, lon, *mer[k]), k) for k in mer if k[0] == a1]
    if c: yer.setdefault(min(c)[1], []).append((ad, lat, lon, nuf))
osm_ek = 0
if os.path.exists(dl + '/osm-yer.json'):
    ilk = {tr_key(v): c for c, v in il.items()}
    ilck = {}
    for k in mer:
        ilck[(k[0], tr_key(ilce[k]))] = k
    var = {}
    for k, L in yer.items():
        for ad, lat, lon, nuf in L: var.setdefault((k, tr_key(ad)), []).append((lat, lon))
    for ad, i_ad, c_ad, lat, lon, tur in json.load(open(dl + '/osm-yer.json', encoding='utf8')):
        a1 = ilk.get(tr_key(i_ad))
        if not a1: continue
        ck = tr_key(c_ad)
        k = ilck.get((a1, ck)) or (ilck.get((a1, 'merkez')) if ck in (tr_key(il[a1]) + ' merkez', tr_key(il[a1])) else None)
        if not k: continue
        if any(km(lat, lon, a, b) < 3 for a, b in var.get((k, tr_key(ad)), [])): continue
        var.setdefault((k, tr_key(ad)), []).append((lat, lon)); yer.setdefault(k, []).append((ad, lat, lon, 0)); osm_ek += 1
q = lambda v: int(round(v * 1000))
cikti = []; say = 0
for a1 in sorted(il, key=lambda c: tr_key(il[c])):
    ilceler = []
    for k in sorted([k for k in mer if k[0] == a1], key=lambda k: tr_key(ilce[k])):
        gor = {}; adlar = []; ko = []
        for ad, lat, lon, nuf in sorted(yer.get(k, []), key=lambda t: (tr_key(t[0]), -t[3])):
            ad = ad.replace('|', ' ').replace('ṣ', 'ş').replace('Ṣ', 'Ş').strip()
            if not ad: continue
            if any(km(lat, lon, a, b) < 1.5 for a, b in gor.get(tr_key(ad), [])): continue  # aynı adın yinelenen kaydı
            gor.setdefault(tr_key(ad), []).append((lat, lon)); adlar.append(ad); ko += [q(lat), q(lon)]
        say += len(adlar)
        ilceler.append([ilce[k], q(mer[k][0]), q(mer[k][1]), '|'.join(adlar), ko])
    m = ilmer.get(a1) or mer[[k for k in mer if k[0] == a1][0]]
    cikti.append([il[a1], q(m[0]), q(m[1]), ilceler])
js = '/* YemAkıl Nakliye yerleşim verisi. Kaynak: GeoNames (geonames.org), CC BY 4.0 ve © OpenStreetMap katkıcıları (ODbL). tools/nakliye_yer.py üretir; elle düzenlenmez. */\nwindow.NK_YER=' + json.dumps(cikti, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(out, 'w', encoding='utf8').write(js)
print('OSM adıyla eşleşmeyen ilçe:', ', '.join(eslesmeyen))
print('OSM yerleşiminden eklenen:', osm_ek)
print(len(cikti), 'il', sum(len(c[3]) for c in cikti), 'ilçe', say, 'yerleşim', len(js.encode()) // 1024, 'KB')
