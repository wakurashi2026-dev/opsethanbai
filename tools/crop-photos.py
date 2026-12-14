# akarinomane のしつらえの写真から、商品ごとの小さな仮写真を切り出す。
# 使う：python3 tools/crop-photos.py <akarinomane の場所>
# 位置は akarinomane の各しつらえのページの丸（pk-rings、960×640 の座標）のもの。
import sys, json
from PIL import Image
A = sys.argv[1] if len(sys.argv) > 1 else '../akarinomane'
G = {'dashi': '01', 'takujo': '02', 'nabe': '03', 'mushiki': '04', 'sushi': '05', 'mukozuke': '06'}
# id: (しつらえ, [(cx,cy,rx,ry), ...])  複数あれば全部を含む範囲
C = {
 'dashipot': ('dashi', [(704,342,190,152)]),
 'hanabishi': ('mukozuke', [(544,452,150,88)]),
 'mushikago-cream': ('mukozuke', [(494,140,100,85)]),
 'mushinabe-kuroraku': ('mukozuke', [(277,380,100,108)]),
 'tenohira': ('dashi', [(483,437,118,80)]),
 'hashi': ('dashi', [(180,427,84,46)]),
 'tanagokoro-1': ('dashi', [(422,276,74,94)]),
 'tanagokoro-4': ('mushiki', [(473,364,58,77)]),
 'saizuke': ('mushiki', [(292,291,78,90)]),
 'nanden': ('nabe', [(640,290,152,125)]),
 'nanden-futa': ('nabe', [(408,267,110,66)]),
 'higoro': ('nabe', [(333,381,118,82)]),
 'sushi-chiyoguchi': ('sushi', [(232,95,142,74)]),
 'magatama-s': ('sushi', [(695,165,170,98)]),
 'magatama-l': ('sushi', [(376,265,206,122)]),
 'magatama-ss': ('sushi', [(688,423,176,106)]),
 'fukusen-kama-set': ('takujo', [(549,104,96,78),(715,251,88,48),(547,245,95,90),(536,303,110,50),(739,398,114,98),(467,430,104,118)]),
 'renge-set': ('takujo', [(808,505,122,72),(760,572,92,44)]),
}
for pid, (d, es) in C.items():
    im = Image.open(f'{A}/assets/img/gallery-{G[d]}.webp').convert('RGB')
    k = im.width / 960
    x0 = min(cx - rx for cx, cy, rx, ry in es); x1 = max(cx + rx for cx, cy, rx, ry in es)
    y0 = min(cy - ry for cx, cy, rx, ry in es); y1 = max(cy + ry for cx, cy, rx, ry in es)
    s = max(x1 - x0, y1 - y0) * 1.15 / 2
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    mx = min(max(mx, s), 960 - s); my = min(max(my, s), 640 - s) if s * 2 <= 640 else 320
    s = min(s, 320)
    box = tuple(int(v * k) for v in (mx - s, my - s, mx + s, my + s))
    im.crop(box).resize((400, 400), Image.LANCZOS).save(f'assets/img/p/{pid}.webp', quality=60)
print(len(C), 'ok')
