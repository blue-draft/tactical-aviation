"""Trial comparison: F-16A, MiG-29 and Su-27 at one scale.

Run: python3 trial/compare.py  ->  trial/compare.html
Every view is returned in metres: nose at x = 0, ground (or the axis in the top view) at y = 0.
"""
from pathlib import Path

import f16
from f16 import lines, shape


def place(content, sx, sy, x0, y0):
    """Drawing pixels to metres: (x0, y0) becomes the origin."""
    return f'<g transform="scale({sx} {sy}) translate({-x0} {-y0})">{content}</g>'


def both(half, sx, sy, x0, y0, flip):
    """A half and its mirror image; flip is 'x' or 'y'."""
    a = place(half, sx, sy, x0, y0)
    b = place(half, -sx if flip == 'x' else sx, -sy if flip == 'y' else sy, x0, y0)
    return a + b


def f16_views():
    k = 1 / f16.K
    return dict(name='F-16A', length=15.06,
                side=place(f16.side, k, k, 677, 1471),
                top=place(f16.top, -k, k, f16.NOSE, 821),
                front=place(f16.front, k, k, 1551, 650))


def mig29_views():
    # Traced from "Mikoyan MiG-29 3-view.svg" by Kaboldy, Wikimedia Commons, CC BY-SA 3.0.
    k = 17.32 / 1482
    side = ''.join([
        shape('gear', 'M648 290V392M640 285L615 330M960 335V384M930 335L958 375'),
        '<circle class="tyre" cx="648" cy="394" r="24"/><circle class="hub" cx="648" cy="394" r="11"/>',
        '<circle class="tyre" cx="960" cy="384" r="34"/><circle class="hub" cx="960" cy="384" r="16"/>',
        shape('body dark', 'M1300 262H1385V318L1313 320H1300Z'),
        shape('body', 'M125 265Q195 222 270 216L372 190L450 148Q500 135 580 149L820 192L1000 214L1055 218L1200 232L1325 240L1313 262V319L1250 321L820 341L780 344Q735 345 712 334L605 267L622 279L460 282L300 294L200 293Q170 290 125 272Z'),
        shape('body', 'M1055 218L1157 190L1346 17L1392 37L1386 98L1394 104L1388 203L1378 207L1385 250H1325L1200 245Z'),
        shape('glass', 'M372 190L450 148Q500 135 580 149V172L460 188Q410 197 385 194Z'),
        lines((446, 150, 456, 187), (270, 216, 290, 293), (395, 199, 395, 285), (510, 182, 510, 280), (605, 267, 712, 267),
              (727, 176, 727, 312), (820, 192, 820, 238), (820, 262, 820, 341), (1015, 272, 1015, 333), (1250, 262, 1250, 321),
              (1157, 190, 1200, 186), (1200, 186, 1325, 186), (1349, 98, 1325, 207), (1349, 98, 1386, 98), (1313, 50, 1200, 160)),
        shape('intake', 'M605 267L622 268L716 326L712 334Z'),
        shape('body', 'M787 250Q800 240 830 240Q1000 231 1130 245L1213 262L1195 269H1150Z'),
        shape('body', 'M1225 257Q1260 250 1330 256L1508 268L1411 269L1250 263Z'),
        shape('probe', 'M26 281L125 268'),
    ])
    top_half = ''.join([
        shape('body dark', 'M1262 766H1385V851H1262Z'),
        shape('body', 'M1235 726L1408 576Q1430 557 1450 557L1508 573L1503 578L1431 734L1384 740L1300 760Z'),
        shape('body', 'M790 742L1085 420Q1105 401 1130 400H1209L1152 735V760H800Z'),
        shape('hull', 'M125 884V879Q180 852 270 848L395 842L510 810L640 770L730 752Q770 743 800 742L880 740L1152 735L1318 725L1384 745L1310 764L1262 768V851L1325 856L1352 862V884'),
        lines((1063, 465, 850, 742), (1060, 462, 1200, 462), (1175, 465, 1095, 735), (1130, 575, 1190, 575), (1450, 576, 1330, 717),
              (1408, 576, 1505, 576), (270, 848, 270, 884), (395, 842, 395, 862), (820, 742, 820, 884), (905, 740, 905, 850),
              (620, 850, 905, 853), (905, 853, 1262, 851), (1170, 737, 1170, 851), (632, 796, 731, 796), (632, 840, 731, 840),
              (632, 796, 632, 840), (657, 796, 657, 840), (681, 796, 681, 840), (706, 796, 706, 840), (731, 796, 731, 840)),
        shape('body', 'M1000 741L1157 738L1346 719L1396 722L1388 740L1300 746Z'),
    ])
    glass = shape('glass', 'M380 884V864Q400 853 450 851Q530 848 572 855Q580 870 580 884Q580 898 572 913Q530 920 450 917Q400 915 380 904Z')
    top = both(top_half, k, k, 26, 884, 'y') + place(glass + lines((450, 851, 450, 917)) + shape('probe', 'M26 884H125'), k, k, 26, 884)
    # The reference shows the front view lying on its side: here a point is (lateral, height).
    front_half = ''.join([
        shape('gear', 'M760 1620L753 1535M884 1625V1515'),
        shape('tyre', 'M740 1512Q740 1499 753 1499Q766 1499 766 1512V1556Q766 1569 753 1569Q740 1569 740 1556Z'),
        shape('tyre', 'M865 1499H878V1540Q872 1548 865 1540Z'),
        shape('body', 'M558 1644L600 1643L724 1649V1658L650 1652Z'),
        shape('body', 'M746 1674L732 1674L719 1891L724 1885Z'),
        shape('hull', 'M884 1771Q851 1768 848 1728L845 1700L838 1694L770 1683L738 1676L550 1666L430 1655L398 1648V1644L463 1646L738 1660L757 1650Q766 1590 790 1580Q818 1562 848 1578Q858 1600 857 1623H884'),
        shape('intake', 'M796 1587L845 1582L849 1622L803 1629Z'),
    ])
    front_mid = shape('glass', 'M850 1728Q860 1722 884 1721Q908 1722 918 1728Q914 1768 884 1771Q854 1768 850 1728Z') + '<circle class="body" cx="884" cy="1660" r="37"/>'
    front = both(front_half, k, -k, 884, 1499, 'x') + place(front_mid, k, -k, 884, 1499)
    return dict(name='МіГ-29', length=17.32, side=place(side, k, k, 26, 418), top=top, front=front)


def su27_views():
    # Traced from "Sukhoi Su-27 3-view line drawing.svg" by Malyszkz after a US Army drawing, public domain.
    # The reference has no landing gear and no top side: gear, canopy and fins in the top view are approximate.
    k = 21.9 / 1082
    ground = 740 + 5.92 / k
    side = ''.join([
        shape('gear', f'M1176 945V{ground - 17}M1168 945L1140 {ground - 60}M1462 985V{ground - 26}'),
        f'<circle class="tyre" cx="1176" cy="{ground - 17}" r="17"/><circle class="hub" cx="1176" cy="{ground - 17}" r="8"/>',
        f'<circle class="tyre" cx="1462" cy="{ground - 25}" r="25"/><circle class="hub" cx="1462" cy="{ground - 25}" r="12"/>',
        shape('body', 'M1622 950L1648 995L1704 984L1712 940Z'),
        shape('body dark', 'M1780 915L1830 920V961L1780 966Z'),
        shape('body', 'M836 933Q880 890 995 880L1035 872Q1085 835 1140 835Q1180 837 1240 854Q1330 858 1450 883Q1530 899 1588 906H1750Q1840 910 1918 933Q1880 947 1830 947H1790V964Q1788 969 1775 972L1640 981Q1450 994 1343 984V970L1270 936Q1080 953 990 953Q880 953 836 933Z'),
        shape('body', 'M1588 906L1594 895H1578V880H1604L1668 796H1642L1636 792V788H1674L1712 740L1755 762L1747 905V912H1600Z'),
        shape('glass', 'M1035 872Q1085 835 1140 835Q1172 837 1199 843L1195 873L1046 883Z'),
        lines((1068, 850, 1090, 878), (1156, 836, 1154, 875), (990, 881, 990, 953), (1096, 880, 1096, 910), (1197, 873, 1197, 901),
              (1343, 984, 1343, 936), (1530, 945, 1530, 989), (1616, 948, 1616, 983), (1775, 908, 1775, 972), (1892, 924, 1892, 943),
              (1692, 796, 1620, 903), (1729, 802, 1697, 905), (1729, 802, 1752, 802), (1674, 788, 1753, 788)),
        shape('intake', 'M1270 936L1284 925L1343 953V970Z'),
        shape('body', 'M1037 920Q1200 896 1330 897Q1470 899 1538 908L1370 929Q1200 923 1037 920Z'),
        shape('body', 'M1370 927Q1440 907 1510 907Q1620 912 1683 940L1600 944L1490 942Q1410 942 1370 927Z'),
        shape('body', 'M1525 941H1683V949H1520Z'),
        shape('body', 'M1655 927Q1780 926 1857 932Q1800 943 1683 938Z'),
    ])
    # Top view: (distance from the nose, distance from the axis).
    t = 21.9 / 1064
    top_half = ''.join([
        shape('body dark', 'M930 24L980 30V79L930 82Z'),
        shape('body', 'M820 95V105L958 229L994 206L980 105V95Z'),
        shape('body', 'M505 95V104L728 345H838L843 336L770 106V95Z'),
        shape('body', 'M682 353Q682 346 690 346H843V360H690Q682 360 682 353Z'),
        shape('hull', 'M0 0Q40 29 110 30L141 30Q262 36 350 53Q430 72 505 104H980L937 82L935 24L1013 9L1064 0'),
        lines((141, 0, 141, 30), (537, 104, 736, 330), (711, 106, 807, 345), (722, 112, 784, 266), (784, 266, 820, 266), (595, 104, 595, 85),
              (505, 104, 595, 85), (595, 85, 937, 82), (640, 28, 935, 24), (353, 20, 640, 28), (670, 28, 670, 85), (765, 27, 765, 84), (855, 26, 855, 83)),
        shape('body', 'M728 96L880 98H905V104H728Z'),
    ])
    top_mid = shape('body', 'M810 0Q880 12 930 12Q1000 9 1064 0Q1000 -9 930 -12Q880 -12 810 0Z') + shape('glass', 'M194 0Q212 22 275 24Q325 22 353 0Q325 -22 275 -24Q212 -22 194 0Z') + lines((226, -18, 226, 18), (312, -23, 312, 23))
    top = both(top_half, t, t, 0, 0, 'y') + place(top_mid, t, t, 0, 0)
    # The reference front view is taller than the side view, so its height is scaled to match.
    fx, fy = 14.7 / 768, (990 - 740) * k / 304
    fg = 435 + (ground - 990) * k / fy
    front_half = ''.join([
        shape('gear', f'M1380 415V{fg - 25}M1270 405V{fg - 25}'),
        shape('tyre', f'M1374 {fg}V{fg - 54}Q1383 {fg - 66} 1392 {fg - 54}V{fg}Z'),
        shape('body', 'M1400 372H1529L1532 375Q1510 384 1400 384Z'),
        shape('body', 'M1386 336V135Q1390 128 1394 135L1400 250L1405 338Z'),
        shape('hull', 'M1270 330L1306 331L1639 362V370L1420 357L1405 372V385Q1398 396 1386 396Q1384 418 1372 425Q1368 434 1362 435H1315Q1310 410 1292 406L1270 412'),
        shape('intake', 'M1322 378H1355L1360 384V413L1355 418H1325L1319 413V384Z'),
        '<ellipse class="body" cx="1646" cy="366" rx="7" ry="6.500"/>',
    ])
    front_mid = ''.join([
        shape('body', 'M1234 375Q1233 345 1236 318Q1244 290 1270 287Q1296 290 1304 318Q1307 345 1306 375Z'),
        shape('glass', 'M1240 315Q1248 289 1270 287Q1292 289 1300 315Q1292 328 1270 328Q1248 328 1240 315Z'),
        '<ellipse class="body" cx="1270" cy="376" rx="36" ry="36"/>',
        shape('tyre', f'M1264 {fg}V{fg - 36}Q1270 {fg - 45} 1276 {fg - 36}V{fg}Z'),
    ])
    front = both(front_half, fx, fy, 1270, fg, 'x') + place(front_mid, fx, fy, 1270, fg)
    return dict(name='Су-27', length=21.9, side=place(side, k, k, 836, ground), top=top, front=front)


def at(content, x, y):
    return f'<g transform="translate({x} {y})">{content}</g>'


planes = [f16_views(), mig29_views(), su27_views()]
x, out = 3.5, []
for p in planes:
    middle = x + p['length'] / 2
    out += [at(p['side'], x, 8), at(p['top'], x, 19.5), at(p['front'], middle, 36),
            f'<path class="dim" d="M{x} 8.8H{x + p["length"]}M{x} 8.5V9.1M{x + p["length"]} 8.5V9.1"/>',
            f'<text x="{middle}" y="10.2">{p["name"]}: {str(p["length"]).replace(".", ",")} м</text>']
    x += p['length'] + 2.2
width = x
person = '<g class="person"><circle cy="-1.65" r=".15"/><path d="M0-1.47c.3 0 .32.15.32.35v.5h-.1V0h-.44v-.62h-.1v-.5c0-.2.02-.35.32-.35z"/></g>'
out += [f'<path class="ground" d="M0 8H{width}M0 36H{width}"/>', at(person, 1.3, 8), at(person, 1.3, 36), '<text class="small" x="1.3" y="9.1">1,8 м</text>']

css = f16.css.replace('font-size:.62px', 'font-size:1px').replace('font-size:.45px', 'font-size:.75px') + '''
svg path,svg circle,svg ellipse{vector-effect:non-scaling-stroke}
.body,.hull,.glass,.intake,.tyre,.hub{stroke-width:1}.panel{stroke-width:.7}.probe{stroke-width:1.5}.gear{stroke-width:3}
.dim,.ground{stroke-width:1.2}#g path{stroke-width:1}ellipse.body,circle.body{fill:#8d96a0}.note{margin:12px 0 0;font-size:.85rem;max-width:1100px}a{color:#b8923e}'''
page = f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Проба: три літаки</title><style>{css}</style>
<h1>F-16A, МіГ-29 і Су-27 в одному масштабі</h1><p>Проба. Клітинка: 1 м.</p>
<svg viewBox="0 -.2 {width} 36.8" role="img" aria-label="Три літаки в одному масштабі">
<defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1"/></pattern></defs>
<rect y="-.2" width="{width}" height="36.8" fill="url(#g)"/>{''.join(out)}</svg>
<p class="note">Креслення є нашою спрощеною інтерпретацією за матеріалами з відкритого доступу. Це не технічна документація: частина деталей і розмірів приблизна.
Сайт не пов'язаний із виробниками літаків.<br>
Основа контурів, спрощено й перемальовано: F-16A – <a href="https://webarchive.library.unt.edu/eot2008/20080917103911/http://www.dfrc.nasa.gov/gallery/Graphics/F-16A/index.html">NASA</a>, суспільне надбання;
МіГ-29 – <a href="https://commons.wikimedia.org/wiki/File:Mikoyan_MiG-29_3-view.svg">Kaboldy</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, наш контур МіГ-29 доступний за тією самою ліцензією;
Су-27 – <a href="https://commons.wikimedia.org/wiki/File:Sukhoi_Su-27_3-view_line_drawing.svg">Malyszkz</a> за кресленням Армії США, суспільне надбання.</p></html>'''
Path(__file__).with_name('compare.html').write_text(page, encoding='utf-8')
