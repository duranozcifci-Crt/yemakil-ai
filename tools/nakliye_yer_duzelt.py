#!/usr/bin/env python3
"""V309 (denetim 23.12.2026): tools/nakliye_yer.py çıktısındaki yanlış ilçe merkezlerini ve ilçesi yanlış köyleri düzeltir.
Düzeltme listesi tools/nakliye_yer_duzelt.json (OpenStreetMap ilçe sınırı ve merkez noktalarıyla karşılaştırmadan çıktı):
  merkez: [il, ilçe, eski enlem, eski boylam, yeni enlem, yeni boylam]; sil: [il, ilçe, köy, enlem, boylam]; tasi: [..., yeni il, yeni ilçe] (×1000).
nakliye_yer.py her çalıştığında ardından bu da çalıştırılır; listedeki kayıt bulunamazsa hata verir (yer verisi değişmiş demektir).
Kullanım: python3 tools/nakliye_yer_duzelt.py <giriş.js> <çıkış.js>"""
import sys, os, json, unicodedata
def tk(s): return unicodedata.normalize('NFC', s).translate(str.maketrans('çÇğĞıİöÖşŞüÜâÂîÎûÛṣṢ', 'ccggiioossuuaaiiuuss')).lower()
t = open(sys.argv[1], encoding='utf8').read(); i = t.index('window.NK_YER=') + 14
Y = json.loads(t[i:].rstrip().rstrip(';'))
L = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'nakliye_yer_duzelt.json'), encoding='utf8'))
C = {(a[0], c[0]): c for a in Y for c in a[3]}
for il, ic, a, b, la, lo in L['merkez']:
    c = C[il, ic]; assert c[1:3] == [a, b], (il, ic); c[1], c[2] = la, lo
def cikar(il, ic, ad, la, lo):
    c = C[il, ic]; A = c[3].split('|'); K = c[4]
    for j, x in enumerate(A):
        if x == ad and K[2*j:2*j+2] == [la, lo]:
            del A[j]; del K[2*j:2*j+2]; c[3] = '|'.join(A); return
    raise SystemExit('bulunamadı: %s/%s/%s' % (il, ic, ad))
for r in L['sil']: cikar(*r)
for il, ic, ad, la, lo, yil, yic in L['tasi']:
    cikar(il, ic, ad, la, lo); c = C[yil, yic]; A = c[3].split('|') if c[3] else []; j = 0
    while j < len(A) and tk(A[j]) <= tk(ad): j += 1
    A.insert(j, ad); c[4][2*j:2*j] = [la, lo]; c[3] = '|'.join(A)
open(sys.argv[2], 'w', encoding='utf8').write(t[:i] + json.dumps(Y, ensure_ascii=False, separators=(',', ':')) + ';\n')
