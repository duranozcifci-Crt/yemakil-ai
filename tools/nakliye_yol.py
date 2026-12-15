#!/usr/bin/env python3
"""Nakliye programının yol ağını üretir (nakliye-yol.bin).
Kaynak: OpenStreetMap Türkiye dökümü (© OpenStreetMap katkıcıları, ODbL). Önce yollar .osm.pbf'ten çıkarılır
(highway = motorway…unclassified; düğüm kimlikleri ve koordinatları), sonra bu betik kavşak grafiğine indirger.
Kullanım: python3 tools/nakliye_yol.py <ham.pkl> <çıktı.bin> [en_yüksek_sınıf=5]
İkili biçim (küçük uçlu): "NKY1", N, E, latMin, lonMin, latAralık, lonAralık (Int32, ×1e5);
 Uint16 lat[N], Uint16 lon[N] (aralığa oranlı); Uint8 derece[N] (düğümün küçük uç olduğu kenar sayısı);
 her kenar 5 bayt: diğer uç (3 bayt), Uint16 = sınıf<<13 | uzunluk (metre, en çok 8191).
Sınıf: 0 otoyol, 1 devlet yolu (trunk), 2 birincil, 3 ikincil, 4 üçüncül, 5 sınıfsız.
"""
import sys, pickle, array, math, struct
from collections import Counter, defaultdict
src, out = sys.argv[1], sys.argv[2]
MAXS = int(sys.argv[3]) if len(sys.argv) > 3 else 5
CAP = {0: 6000, 1: 6000, 2: 5000, 3: 4000, 4: 3000, 5: 2500}
yol, _ = pickle.load(open(src, 'rb'))
yol = [y for y in yol if y[0] <= MAXS]
def hav(a, b, c, d):
    r = math.pi / 180; x = (d - b) * r * math.cos((a + c) / 2 * r); y = (c - a) * r
    return 6371008 * math.hypot(x, y)
cnt = Counter()
for s, ib, xb in yol:
    ids = array.array('q'); ids.frombytes(ib)
    cnt.update(ids); cnt[ids[0]] += 1; cnt[ids[-1]] += 1
xy = {}; E = {}
def ekle(a, b, L, s):
    if a == b: return
    k = (a, b) if a < b else (b, a)
    o = E.get(k)
    if o is None or L / (7 - s) < o[0] / (7 - o[1]): E[k] = (L, s)
for s, ib, xb in yol:
    ids = array.array('q'); ids.frombytes(ib); c = array.array('i'); c.frombytes(xb)
    a = ids[0]; L = 0.0; xy[a] = (c[0], c[1])
    for i in range(1, len(ids)):
        L += hav(c[2*i-2] / 1e5, c[2*i-1] / 1e5, c[2*i] / 1e5, c[2*i+1] / 1e5)
        n = ids[i]
        if cnt[n] > 1 or L >= CAP[s] or i == len(ids) - 1:
            xy[n] = (c[2*i], c[2*i+1]); ekle(a, n, L, s); a = n; L = 0.0
print('ham: düğüm', len(xy), 'kenar', len(E))
# en büyük bağlı parça
par = {}
def bul(x):
    while par.setdefault(x, x) != x:
        par[x] = par[par[x]]; x = par[x]
    return x
for a, b in E: par[bul(a)] = bul(b)
kok = Counter(bul(x) for x in xy).most_common(1)[0][0]
E = {k: v for k, v in E.items() if bul(k[0]) == kok}
# derece-2 düğümleri birleştir (aynı sınıf, sınır uzunluğu içinde)
kom = defaultdict(dict)
for (a, b), v in E.items(): kom[a][b] = v; kom[b][a] = v
degisti = True
while degisti:
    degisti = False
    for n in list(kom):
        d = kom.get(n)
        if d is None or len(d) != 2: continue
        (a, va), (b, vb) = d.items()
        if va[1] != vb[1] or a == b: continue
        L = va[0] + vb[0]
        if L > CAP[va[1]] or b in kom[a]: continue
        del kom[a][n]; del kom[b][n]; del kom[n]
        kom[a][b] = (L, va[1]); kom[b][a] = (L, va[1]); degisti = True
# kısa çıkmaz uçları buda (sınıfsız/üçüncül, < 400 m)
for n in list(kom):
    d = kom.get(n)
    if d is not None and len(d) == 1:
        (a, v), = d.items()
        if v[1] >= 4 and v[0] < 400 and len(kom[a]) > 2: del kom[a][n]; del kom[n]
dug = sorted(kom, key=lambda n: (xy[n][0] // 5000, xy[n][1] // 5000, xy[n]))
no = {n: i for i, n in enumerate(dug)}
N = len(dug)
la = [xy[n][0] for n in dug]; lo = [xy[n][1] for n in dug]
la0, lo0 = min(la), min(lo); las, los = max(la) - la0, max(lo) - lo0
ken = defaultdict(list); Es = 0; uzun = 0
for n in dug:
    for m, (L, s) in kom[n].items():
        if no[n] < no[m]:
            Li = int(round(L))
            if Li > 8191: uzun += 1; Li = 8191
            ken[no[n]].append((no[m], max(1, Li), s)); Es += 1
assert max(len(v) for v in ken.values()) < 256 and N < 1 << 24
b = bytearray(b'NKY1') + struct.pack('<6i', N, Es, la0, lo0, las, los)
b += array.array('H', [round((v - la0) * 65535 / las) for v in la]).tobytes()
b += array.array('H', [round((v - lo0) * 65535 / los) for v in lo]).tobytes()
b += bytes(len(ken.get(i, ())) for i in range(N))
for i in range(N):
    for m, L, s in ken.get(i, ()):
        b += bytes((m & 255, (m >> 8) & 255, (m >> 16) & 255)) + struct.pack('<H', (s << 13) | L)
open(out, 'wb').write(b)
print('sonuç: düğüm', N, 'kenar', Es, 'bayt', len(b), '8191 m üstü kırpılan', uzun, 'toplam km', round(sum(L for v in ken.values() for _, L, _ in v) / 1000))
