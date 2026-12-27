"""Trial comparison: F-16A, Mirage 2000C, Su-25, MiG-29, Su-27, Su-24, Gripen and Rafale at one scale.

Run: python3 trial/compare.py  ->  trial/compare.html
Every view is returned in metres: nose at x = 0, ground (or the axis in the top view) at y = 0.
"""
from math import radians, tan
from pathlib import Path

import f16
from f16 import f16_views, lines, pair, shape, views, wheel


def place(content, sx, sy, x0, y0):
    """Drawing pixels to metres: (x0, y0) becomes the origin."""
    return f'<g transform="scale({sx} {sy}) translate({-x0} {-y0})">{content}</g>'


def both(half, sx, sy, x0, y0, flip):
    """A half and its mirror image; flip is 'x' or 'y'."""
    a = place(half, sx, sy, x0, y0)
    b = place(half, -sx if flip == 'x' else sx, -sy if flip == 'y' else sy, x0, y0)
    return a + b


def mig29_views():
    # Own schematic in metres (x from the probe tip, z up). Shapes were checked by eye against free photos, nothing was traced.
    # The wing is calculated from the area and leading edge sweep; the gear, chords and cant are approximate.
    length, half_span, height, area = 17.32, 11.36 / 2, 4.73, 38
    lead, tip_chord = half_span * tan(radians(42)), 1.27
    apex = 7.2
    root_rear = round(apex + 2 * area / (2 * half_span) - tip_chord, 3)
    tip_front = round(apex + lead, 3)
    tip_rear = round(tip_front + tip_chord, 3)

    def edge(y):
        return round(apex + y * tan(radians(42)), 3)

    def gear_wheel(x, r):
        return f'<circle class="tyre" cx="{x}" cy="{r}" r="{r}"/><circle class="hub" cx="{x}" cy="{r}" r="{r * .48}"/>'
    side = ''.join([
        shape('gear', 'M6.75 1.8L7.1 .3M10.6 1.3L10.77 .4M11.3 1.3L10.85 .75'),
        gear_wheel(7.1, .29), gear_wheel(10.77, .42),
        shape('body dark', 'M14.2 1.98L15.75 1.86V1.12L14.2 1Z'),
        lines((14.75, 1.94, 14.75, 1.05), (15.25, 1.9, 15.25, 1.08)),
        shape('hull', 'M1 1.72Q1.7 2.05 2.65 2.22L4.2 2.52L6.3 2.86Q8.3 2.8 10.2 2.44L13 2.12L15.3 1.98V1.72L14.2 1.7L6.6 1.68L4.6 1.45L2.65 1.36Q1.6 1.45 1 1.72Z'),
        shape('body', 'M6.55 1.78L7.75 .86Q8.6 .78 9.4 .86L12 .98L14.25 1V1.98L9 1.95Z'),
        shape('intake', 'M6.55 1.78L7.75 .86L8 .85L6.95 1.79Z'),
        shape('glass', 'M4.2 2.52Q4.75 3.02 5.2 3.12Q5.8 3.14 6.55 2.86L6.2 2.66L4.4 2.44Z'),
        shape('body', f'M11.1 2.18Q12 2.26 12.6 2.6L14.85 4.62Q15 {height} 15.15 {height}L15.72 4.45V3.6L15.85 3.55V2.2L15.6 1.35L15 1.4L14.4 1.95Z'),
        lines((15.72, 3.6, 15.1, 3.55), (15.1, 3.55, 14.95, 2.2), (14.65, 4.42, 15.72, 4.35), (12.6, 2.6, 13, 2.1)),
        shape('body', f'M4.7 2.02Q6.8 2.12 8.8 2.1L{root_rear} 2L{tip_rear} 1.72H{tip_front}L8.8 1.92Q6.6 1.9 4.7 2.02Z'),
        shape('body', 'M13.5 1.9L15.2 1.92L17.32 1.55L16.3 1.6Z'),
        lines((2.65, 2.22, 2.65, 1.36), (4.75, 2.72, 4.95, 2.5), (3.7, 2.42, 3.7, 1.42), (9.4, 1.9, 9.4, .86), (12, 1.8, 12, .98), (8.2, 2.79, 8.2, 2.12)),
        shape('probe', 'M0 1.72H1'),
    ])
    half = ''.join([
        shape('body dark', 'M14.2 .5V1.44L15.75 1.36V.58Z'),
        shape('body', f'M4.7 .5Q6.6 .78 7.6 1.3Q8.3 1.65 {edge(2)} 2L{tip_front} {half_span}H{tip_rear}L{root_rear} 0H4.7Z'),
        shape('body', 'M13.4 1.6L13.7 1.95L16 3.9L17.32 3.78L15.95 1.62Z'),
        lines((edge(2) + .45, 2, tip_front + .2, half_span), (11.72, 1.7, 12.9, half_span), (11.95, 3.6, 13.1, 3.6), (4.95, .5, 9, 1.5)),
        shape('hull', 'M9 1.5L14.2 1.52L15.9 1.75V1.5L14.25 1.46V.48H15.3V0'),
        shape('body', 'M11.1 1.5L12.6 1.56L15.15 1.95L15.75 1.9L15.85 1.62L14.4 1.5Z'),
        lines((9.4, .5, 14.2, .5), (12.2, .5, 12.2, 1.5), (9.4, .5, 9.4, 1.5)),
    ])
    top = ''.join([
        pair(half, 'y'),
        shape('hull', 'M1 0Q1.7 -.4 2.65 -.5L4.7 -.56Q6.6 -.62 8.5 -.5Q10.8 -.3 13 -.2H15.3V.2H13Q10.8 .3 8.5 .5Q6.6 .62 4.7 .56L2.65 .5Q1.7 .4 1 0Z'),
        shape('glass', 'M4.2 0Q4.4 .36 5 .44Q5.8 .42 6.55 0Q5.8 -.42 5 -.44Q4.4 -.36 4.2 0Z'),
        shape('panel', 'M4.85 -.43Q4.65 0 4.85 .43'), lines((2.65, -.5, 2.65, .5), (3.7, -.53, 3.7, .53)),
        shape('probe', 'M0 0H1'),
    ])
    half = ''.join([
        shape('gear', 'M1.2 1.2L1.5 .5'),
        shape('tyre', 'M1.42 .06Q1.55 -.06 1.68 .06V.78Q1.55 .9 1.42 .78Z'),
        shape('body', f'M1.52 1.95L1.9 {height}H1.95L1.7 1.95Z'),
        shape('body', 'M1.5 1.86L3.9 1.6V1.56L1.5 1.74Z'),
        shape('body', f'M0 2.3L.6 2.2L1.9 2.05L{half_span} 1.74V1.69L1.9 1.85L1.5 1.75H0Z'),
        shape('body', 'M.42 1.8H1.5L1.42 .98Q1.38 .84 1.25 .84H.68Q.55 .84 .52 .98Z'),
        shape('intake', 'M.54 1.68H1.38L1.31 1.02Q1.3 .95 1.22 .95H.72Q.64 .95 .62 1.02Z'),
    ])
    front = ''.join([
        shape('gear', 'M0 1.5V.4'), pair(half, 'x'),
        pair(shape('tyre', 'M.05 .04Q.12 -.03 .19 .04V.54Q.12 .61 .05 .54Z'), 'x'),
        shape('hull', 'M0 1.32Q.55 1.36 .6 1.9Q.62 2.5 .36 2.74Q.2 2.86 0 2.86Q-.2 2.86 -.36 2.74Q-.62 2.5 -.6 1.9Q-.55 1.36 0 1.32Z'),
        '<circle class="body" cy="1.78" r=".43"/>',
        shape('glass', 'M-.42 2.56Q-.44 3.13 0 3.13Q.44 3.13 .42 2.56Q0 2.44 -.42 2.56Z'),
    ])
    return dict(name='МіГ-29', length=length, side=place(side, 1, -1, 0, 0), top=top, front=place(front, 1, -1, 0, 0))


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


def su25_views():
    # Traced from "Suchoi Su-25.svg" by Kaboldy, Wikimedia Commons, CC BY-SA 3.0. The nose points right there.
    # The reference is drawn along the fuselage; its ground line shows the parked aircraft sits 5.5 degrees nose up.
    k = 15.53 / 1364
    side = ''.join([
        shape('gear', 'M1168 390V437M1215 392L1175 432M1479 396V470M1440 396L1472 455'),
        '<circle class="tyre" cx="1168" cy="437" r="35"/><circle class="hub" cx="1168" cy="437" r="16"/>',
        '<circle class="tyre" cx="1479" cy="475" r="27"/><circle class="hub" cx="1479" cy="475" r="12"/>',
        shape('body', 'M546 225Q550 220 570 220H760V245H601Q600 230 585 230H570Q550 230 546 225Z'),
        shape('body', 'M665 220L697 22Q740 17 753 24Q762 27 768 33L910 227H945V235L935 245H740V220Z'),
        shape('hull', 'M583 256Q590 240 601 239L740 241H1545Q1560 243 1566 247L1653 303L1700 315L1775 341L1811 357L1796 376L1700 391Q1600 397 1520 398L1160 394L887 349L740 312L693 297L602 275Q585 272 583 256Z'),
        shape('glass', 'M1458 241H1545Q1560 243 1566 247L1653 303L1545 297L1468 277Z'),
        lines((1500, 241, 1492, 283), (1566, 247, 1545, 297), (1627, 304, 1627, 396), (1520, 362, 1520, 398), (740, 241, 740, 312),
              (601, 239, 601, 275), (1326, 241, 1326, 275), (737, 60, 742, 220), (737, 101, 687, 101), (742, 137, 681, 137), (692, 73, 795, 73),
              (690, 220, 740, 220), (1500, 353, 1627, 351), (1410, 364, 1627, 361)),
        shape('body', 'M886 312L1075 268Q1190 258 1310 268Q1370 282 1407 293L1400 365Q1395 378 1340 393L1310 395L1050 392Q1000 388 977 382L887 362Z'),
        shape('body dark', 'M886 312L902 308V366L887 362Z'),
        shape('intake', 'M1399 291L1407 293L1400 365L1392 374Z'),
        lines((977, 330, 977, 382), (1137, 335, 1137, 394), (1307, 268, 1307, 395), (977, 345, 1137, 374)),
        shape('body', 'M1060 299L1120 268Q1200 261 1250 270Q1283 279 1283 288Q1283 298 1240 303L1160 308Z'),
        shape('body', 'M1165 309L1190 325V337H1205L1210 326H1235V332H1262L1265 322H1290L1300 313L1262 303Z'),
        shape('body', 'M959 303L1040 299H1100Q1140 300 1160 308Q1140 314 1090 313Q1060 313 1040 308Z'),
        shape('body', 'M648 252L668 240Q700 233 740 240L812 259Q808 266 770 266L705 261Z'),
        shape('probe', 'M1765 343H1910'),
    ])
    parked = f'<g transform="translate({726 * k} 0) rotate(5.53)">{place(side, -k, k, 1168, 472)}</g>'
    pylons = ''.join(shape('body', f'M{x} {y}H{x + 35}Q{x + 57} {y + 2} {x + 61} {y + 6}Q{x + 57} {y + 11} {x + 35} {y + 12}H{x}Z')
                     for x, y in ((1180, 765), (1201, 834), (1223, 903), (1251, 973)))
    top_half = pylons + ''.join([
        shape('body dark', 'M887 1069L905 1062V1121L887 1118Z'),
        shape('body', 'M1018 1060V563H1111L1207 818H1197L1283 1048V1060Z'),
        shape('body', 'M974 530Q975 519 987 519H1110Q1159 523 1159 541Q1159 560 1112 563H987Q974 562 974 552Z'),
        shape('body', 'M902 1063Q930 1052 978 1048H1280Q1290 1053 1310 1052L1385 1047Q1407 1050 1407 1080Q1407 1108 1395 1110L1300 1098V1140H965L902 1121Z'),
        shape('body', 'M668 1150L647 1130L665 962Q700 956 720 956Q733 957 735 963L810 1134V1150Z'),
        shape('hull', 'M578 1162Q580 1145 601 1141H675L680 1135L810 1134L960 1128L1240 1119H1620Q1700 1124 1775 1138Q1811 1148 1811 1162'),
        lines((1056, 770, 1056, 1048), (1018, 770, 1080, 770), (1080, 770, 1123, 1045), (1036, 590, 1072, 770), (1101, 570, 1252, 1042),
              (687, 962, 706, 1134), (747, 1000, 747, 1134), (1117, 1048, 1117, 1125), (1230, 1048, 1230, 1119), (978, 1048, 978, 1127),
              (1627, 1119, 1627, 1162), (1326, 1119, 1326, 1162), (990, 1148, 1330, 1148), (1158, 519, 1158, 541)),
        shape('probe', 'M1765 1139H1910'),
    ])
    top_mid = ''.join([
        shape('body', 'M546 1162Q548 1153 570 1152L668 1156V1168L570 1172Q548 1171 546 1162Z'),
        shape('body', 'M668 1162Q800 1144 910 1162Q800 1180 668 1162Z'),
        shape('glass', 'M1457 1162Q1458 1125 1475 1123H1545Q1600 1125 1653 1141V1183Q1600 1199 1545 1201H1475Q1458 1199 1457 1162Z'),
        lines((1500, 1123, 1500, 1201), (1560, 1125, 1560, 1199)),
    ])
    top = both(top_half, -k, k, 1910, 1162, 'y') + place(top_mid, -k, k, 1910, 1162)
    # Front view: a point is (lateral, height). Nose and tail are shifted to follow the parked attitude.
    front_half = ''.join([
        shape('gear', 'M1082 395L1058 445'),
        shape('tyre', 'M1038 434Q1038 419 1052 419Q1067 419 1067 434V475Q1067 490 1052 490Q1038 490 1038 475Z'),
        shape('body', 'M1162 300L957 294Q953 298 958 301L1120 318H1162Z'),
        *(shape('body', f'M{a} 312H{b}V{h}H{a}Z') for a, b, h in ((699, 710, 345), (765, 777, 356), (834, 845, 352), (903, 914, 347), (973, 985, 344))),
        shape('hull', 'M562 317L1048 277H1125V385H1108Q1100 408 1080 415Q1055 400 1048 360V314L562 327Z'),
        '<ellipse class="body" cx="541" cy="322" rx="22" ry="11"/>',
        '<rect class="intake" x="1056" y="312" width="49" height="69" rx="24"/>',
    ])
    front_mid = ''.join([
        shape('gear', 'M1162 385V450'),
        shape('tyre', 'M1153 450Q1153 441 1162 441Q1172 441 1172 450V481Q1172 490 1162 490Q1153 490 1153 481Z'),
        shape('body', 'M1154 222L1157 90Q1162 78 1167 90L1170 222Z'),
        shape('body', 'M1119 320V262Q1122 218 1162 218Q1202 218 1205 262V360Q1203 388 1180 388H1144Q1121 388 1119 360Z'),
        shape('glass', 'M1123 282Q1122 222 1162 222Q1202 222 1201 282L1183 293Q1162 289 1141 293Z'),
    ])
    front = both(front_half, k, k, 1162, 490, 'x') + place(front_mid, k, k, 1162, 490)
    return dict(name='Су-25', length=15.53, side=parked, top=top, front=front)


def su24_views():
    # Schematic positions. Only the two spans, overall length and height are sourced.
    span = 17.64
    folded = 300 * 10.37 / span
    side = ''.join([
        shape('gear', 'M206 220L211 284M210 270L252 211M562 218L524 277L509 215'),
        wheel(211, 16), wheel(524, 23),
        shape('body', 'M650 127L738 112L903 6Q909 0 918 0H955L950 22L905 139Z'),
        lines((895, 22, 950, 22), (915, 22, 872, 124), (738, 112, 760, 128)),
        shape('body', 'M762 189L911 208L798 245Z'),
        shape('intake', 'M906 140H981V211H914Z'),
        shape('hull', 'M29 193L148 146L223 108Q238 101 287 109L411 123H850L947 135V218L661 231H225L137 222Z'),
        shape('glass', 'M151 146L223 108L252 110L264 141Z'),
        lines((190, 126, 199, 144), (138, 153, 137, 222), (302, 114, 299, 229),
              (480, 169, 480, 223), (772, 137, 772, 223), (918, 141, 918, 218)),
        shape('intake', 'M338 151H370L350 216H316Z'),
        shape('body', 'M363 151L660 148L820 166L347 216Z'),
        shape('body', 'M371 146Q528 134 742 152L601 159L391 156Z'),
        shape('body', 'M787 168L957 161L1000 168L925 174Z'),
        shape('probe', 'M0 195L31 193'),
    ])
    plan_half = ''.join([
        shape('body', 'M769 38L938 158L1000 151L941 23Z'),
        shape('body', 'M474 69L598 295Q603 300 613 300H665L657 57Z'),
        shape('body', 'M320 37L515 102L664 73L685 31Z'),
        lines((515, 109, 612, 285), (638, 94, 642, 298), (640, 210, 662, 210),
              (828, 67, 965, 153)),
        shape('dash', f'M515 102L886 {folded}H943L657 60'),
        shape('intake', 'M894 3H981V35H896Z'),
        shape('hull', 'M29 0Q106 30 210 34H348L366 51L862 48L946 39V0'),
        shape('intake', 'M320 35L353 52H366L339 35Z'),
        lines((138, 0, 138, 30), (290, 0, 290, 34), (411, 30, 878, 30),
              (734, 0, 734, 49), (914, 4, 914, 42)),
    ])
    plan = ''.join([
        pair(plan_half, 'y'),
        shape('body', 'M632 0L894 -6L958 0L894 6Z'),
        shape('glass', 'M151 0Q166 -27 221 -28L266 -25V25L221 28Q166 27 151 0Z'),
        lines((151, 0, 266, 0), (224, -27, 224, 27)),
        shape('probe', 'M0 0H29'),
    ])
    front_half = ''.join([
        shape('gear', 'M30 211L64 279L55 198'),
        shape('tyre', 'M53 300V266Q57.500 255 62 266V300Z'), shape('tyre', 'M66 300V266Q70.500 255 75 266V300Z'),
        shape('body', 'M22 148L155 160L300 165L300 171L115 174L53 185L25 202Z'),
        shape('hull', 'M0 127L58 143L55 210Q43 231 0 231'),
        shape('intake', 'M32 151L55 154L53 199L32 207Z'),
    ])
    front = ''.join([
        shape('body', 'M-6 126L-2 0H2L6 126Z'),
        pair(front_half, 'x'),
        shape('glass', 'M-29 149L-24 119Q0 96 24 119L29 149Z'),
        lines((0, 109, 0, 149)),
        '<ellipse class="body" cy="182" rx="31" ry="37"/>',
        shape('gear', 'M0 230V287'),
        pair(shape('tyre', 'M2 300V275Q8 264 14 275V300Z'), 'x'),
    ])
    return dict(views('Су-24', 22.53, span, 6.19, side, plan, front), approx='≈ ')


def mirage2000_views():
    # Own schematic in metres (x from the probe tip, z up). No drawing was traced.
    # The wing is calculated from the published span, area and sweep angles; other details are approximate.
    length, half_span, height, area = 14.36, 9.13 / 2, 5.20, 41
    lead, trail = half_span * tan(radians(58)), half_span * tan(radians(3.5))
    root = (area / half_span + lead + trail) / 2
    rear = 13.1  # wing trailing edge at the centre line
    apex = rear - root
    tip_front, tip_rear = round(apex + lead, 3), round(rear - trail, 3)

    def gear_wheel(x, r):
        return f'<circle class="tyre" cx="{x}" cy="{r}" r="{r}"/><circle class="hub" cx="{x}" cy="{r}" r="{r * .48}"/>'
    side = ''.join([
        shape('gear', 'M4.1 1.5V.2M4.65 1.45L4.15 .6M9.1 1.35V.37M8.55 1.35L9.05 .65'),
        gear_wheel(4.1, .2), gear_wheel(9.1, .37),
        shape('body', f'M8.9 2.74Q9.7 2.8 10.2 3.12L12.35 4.42L12.4 4.55L13.05 {height - .08}Q13.15 {height} 13.3 {height}H13.95L13.6 2.6Z'),
        lines((13.4, 4.9, 12.7, 2.8), (12.4, 4.55, 13.84, 4.4)),
        shape('body dark', 'M13.2 2.5L14.36 2.36V1.6L13.2 1.46Z'),
        lines((13.75, 2.43, 13.75, 1.53)),
        shape('hull', 'M.65 1.82Q1.5 2.12 2.9 2.36L5.3 2.79Q7 2.83 9 2.77L12.6 2.62L13.35 2.5V1.45L12 1.3Q9 1.14 6.6 1.17Q5.8 1.2 5.35 1.36L3.4 1.45Q1.6 1.55 .65 1.82Z'),
        shape('body', 'M11.4 2.72Q12.9 2.94 14 2.8V2.6L11.8 2.6Z'),
        shape('glass', 'M2.9 2.36Q3.4 2.8 4 2.95Q4.6 3.02 5.3 2.79L4.8 2.52L3.15 2.3Z'),
        lines((3.45, 2.74, 3.65, 2.37), (2, 2.18, 2, 1.55), (4.7, 2.5, 4.7, 1.42), (7.4, 2.8, 7.4, 1.62), (10.9, 2.68, 10.9, 1.62),
              (5.3, 2.38, 8.6, 2.42), (8.6, 2.42, 12.2, 2.2), (6.4, 1.18, 6.4, 1.45)),
        shape('intake', 'M5.2 2.4Q5.5 1.95 5.42 1.35L5.28 1.38Q5.08 1.9 5.2 2.4Z'),
        shape('body dark', 'M4.8 1.92L5.18 2.25Q5.24 1.9 5.24 1.6Z'),
        shape('body', 'M5.85 2.2L6.8 2.34V2.24Z'),
        shape('body', f'M6.2 1.46Q8 1.66 10.5 1.6L{rear} 1.5L{tip_rear} 1.42L{tip_front} 1.4Z'),
        shape('probe', 'M0 1.82H.65'),
    ])
    half = ''.join([
        shape('body dark', 'M13.2 0V.56L14.36 .42V0Z'),
        shape('body', f'M{apex} 0L{tip_front} {half_span}H{tip_rear}L{rear} 0Z'),
        lines((apex + 1.9, .95, tip_front + .13, half_span), (12.25, .8, 12.08, 4.2), (12.17, 2.5, 12.95, 2.5), (12.08, 4.2, 12.84, 4.2)),
        shape('body', 'M5.9 1.05L6.8 1.5V1.05Z'),
        shape('intake', 'M5.2 .6V1.08L5.45 1.1V.6Z'),
        shape('body dark', 'M4.8 .62L5.24 .92V.6Z'),
        shape('hull', 'M.65 0Q1.4 .36 2.4 .5Q3.6 .64 5.3 .65L5.36 1.1Q6.6 1.16 7.6 1.08Q9.4 .9 10.8 .9Q12.4 .86 13.35 .62V0'),
        lines((2.3, 0, 2.3, .49), (5.4, .62, 8.6, .55), (7.4, 0, 7.4, 1.09), (10.9, .1, 10.9, .9)),
    ])
    top = ''.join([
        pair(half, 'y'),
        shape('body', 'M8.9 0L10.2 .07L12.4 .1L14 .16V-.16L12.4 -.1L10.2 -.07Z'),
        shape('body', 'M10.2 0L13 .05L13.95 0L13 -.05Z'),
        shape('glass', 'M2.95 0Q3.1 .38 3.8 .43Q4.8 .4 5.5 0Q4.8 -.4 3.8 -.43Q3.1 -.38 2.95 0Z'),
        shape('panel', 'M3.65 -.42Q3.45 0 3.65 .42'), shape('probe', 'M0 0H.65'),
    ])
    half = ''.join([
        shape('gear', 'M1.15 1.4L1.66 .5'),
        shape('tyre', 'M1.59 .06Q1.7 -.06 1.81 .06V.68Q1.7 .8 1.59 .68Z'),
        shape('body', f'M.9 1.62L{half_span} 1.45V1.4L.9 1.42Z'),
        shape('body', 'M1.05 2.24L1.5 2.34L1.05 2.17Z'),
        shape('body', 'M.4 2.52Q1.12 2.55 1.12 1.9Q1.12 1.3 .4 1.2Z'),
        shape('intake', 'M.55 2.4Q1.02 2.4 1.02 1.9Q1.02 1.42 .55 1.34Z'),
        shape('body dark', 'M.6 2.22Q.86 2.1 .86 1.9Q.86 1.66 .6 1.55Z'),
    ])
    front = ''.join([
        shape('body', f'M-.08 2.7L-.04 {height}H.04L.08 2.7Z'), pair(half, 'x'),
        shape('gear', 'M0 1.3V.3'), pair(shape('tyre', 'M.04 .03Q.1 -.03 .16 .03V.37Q.1 .43 .04 .37Z'), 'x'),
        shape('hull', 'M0 1.17Q.66 1.2 .66 1.95Q.64 2.5 .4 2.68Q.2 2.8 0 2.8Q-.2 2.8 -.4 2.68Q-.64 2.5 -.66 1.95Q-.66 1.2 0 1.17Z'),
        '<circle class="body" cy="1.85" r=".48"/>',
        shape('glass', 'M-.42 2.46Q-.42 2.99 0 2.99Q.42 2.99 .42 2.46Q0 2.36 -.42 2.46Z'),
    ])
    return dict(name='Mirage 2000C', length=length, side=place(side, 1, -1, 0, 0), top=top, front=place(front, 1, -1, 0, 0))


def gripen_views():
    # Own schematic in metres (x from the nose tip, z up). No drawing was traced.
    # The wing is calculated from the published area and 45 degree sweep; other details are approximate.
    length, half_span, height, area = 14.1, 8.4 / 2, 4.5, 30
    tip = half_span - .15  # the span includes the wingtip rails
    root = (area / tip + tip) / 2
    rear = 12.45  # straight trailing edge
    apex = rear - root
    tip_front = round(apex + tip, 3)
    tooth = apex + 2.45

    def gear_wheel(x, r):
        return f'<circle class="tyre" cx="{x}" cy="{r}" r="{r}"/><circle class="hub" cx="{x}" cy="{r}" r="{r * .48}"/>'
    side = ''.join([
        shape('gear', 'M3.55 1.3V.2M4.15 1.2L3.6 .55M8.75 1.1V.33M8.15 1.1L8.7 .6'),
        gear_wheel(3.55, .19), gear_wheel(8.75, .33),
        shape('body', f'M9.2 2.42L10.1 2.6L11.75 3.8L11.6 3.86V3.98L12 4.02L12.35 {height}H12.98L13.02 3.9L13.2 2.3Z'),
        lines((12.55, 3.85, 12.4, 2.6), (10.1, 2.6, 13.17, 2.6), (11.75, 3.82, 13.03, 3.82), (12, 4.02, 13.01, 4.02)),
        shape('body dark', 'M13.05 2.22L14.1 2.07V1.3L13.05 1.14Z'),
        lines((13.55, 2.15, 13.55, 1.22)),
        shape('hull', 'M0 1.58Q.9 1.96 2.65 2.2L5.6 2.5Q7.5 2.52 9.5 2.44L12.4 2.36L13.2 2.24V1.12L12 .98Q9 .86 6 .92L5.1 1.02L3 1.16Q1.1 1.3 0 1.58Z'),
        shape('glass', 'M2.65 2.2Q3.3 2.76 4 2.88Q4.7 2.92 5.6 2.5L4.8 2.3L2.95 2.15Z'),
        lines((3.3, 2.62, 3.55, 2.2), (1.9, 2.12, 1.9, 1.29), (4.5, 2.24, 4.5, 1.06), (7.3, 2.5, 7.3, 1.75), (7.3, 1.5, 7.3, .9),
              (10.9, 2.4, 10.9, 1.75), (10.9, 1.5, 10.9, .93), (5.1, 2.06, 8.4, 2.1), (8.4, 2.1, 12.2, 2.05), (12, 1.9, 13.1, 1.85), (12, 1.45, 13.1, 1.45)),
        shape('intake', 'M4.8 2.06L5.1 2.06L5.22 1.02L5.02 1.04Z'),
        shape('body', 'M5.05 2.1L6.3 2.28L7.05 2.24L6.8 2.1Z'),
        shape('body', f'M7.4 1.62Q9 1.76 11 1.72L{rear} 1.63L11 1.56Q9 1.53 7.4 1.62Z'),
        shape('body', 'M9.75 1.62L10.1 1.67H12.6V1.57H10.1Z'),
        shape('probe', 'M-.8 1.55L0 1.58'),
    ])
    half = ''.join([
        shape('body dark', 'M13.05 0V.54L14.1 .4V0Z'),
        shape('body', f'M{apex} 0L{tooth} 2.45L{tooth - .12} 2.45L{tip_front - .12} {tip}H{rear}V0Z'),
        shape('body', f'M9.75 {half_span}L10.1 {tip}H12.6V{half_span}Z'),
        lines((apex + 1.45, 1.05, tooth + .22, 2.45), (tooth + .1, 2.45, tip_front + .1, tip), (11.6, .85, 11.75, tip), (11.67, 2.5, rear, 2.5)),
        shape('hull', 'M0 0Q.8 .33 1.9 .47Q3.2 .58 4.8 .6L4.95 1.05Q6.4 1.1 7.8 1.05Q9.6 .96 11.2 .88L13.2 .62V0'),
        shape('intake', 'M4.8 .6V1.02L5 1.05V.6Z'),
        shape('body', 'M5.05 .95L6.35 2.2H7.05L6.8 .85Q5.9 .75 5.05 .95Z'),
        lines((1.9, 0, 1.9, .47), (7.3, 0, 7.3, 1.07), (10.9, .1, 10.9, .89), (7.3, .55, 12.6, .5), (12, .82, 13.1, .55)),
    ])
    top = ''.join([
        pair(half, 'y'),
        shape('body', 'M9.2 0L10.1 .06L12.4 .1L13.2 .03V-.03L12.4 -.1L10.1 -.06Z'),
        shape('glass', 'M2.65 0Q2.8 .36 3.6 .43Q4.7 .42 5.6 0Q4.7 -.42 3.6 -.43Q2.8 -.36 2.65 0Z'),
        shape('panel', 'M3.4 -.42Q3.2 0 3.4 .42'), shape('probe', 'M-.8 0H0'),
    ])
    half = ''.join([
        shape('gear', 'M.72 1.1L1.16 .4'),
        shape('tyre', 'M1.1 .05Q1.2 -.05 1.3 .05V.61Q1.2 .71 1.1 .61Z'),
        shape('body', f'M.9 1.74L{tip} 1.64V1.59L.9 1.58Z'),
        shape('body', f'M{tip} 1.55H{half_span}V1.69H{tip}Z'),
        shape('body', 'M.8 2.14L2.2 2.32V2.28L.8 2.04Z'),
        shape('body', 'M.4 2.2H1.02Q1.1 2.1 1.1 1.9V1.35Q1.08 1 .8 .95L.4 .92Z'),
        shape('intake', 'M.58 2.06H.94Q1.02 2.04 1.02 1.94V1.3Q1.02 1.08 .84 1.05H.58Z'),
    ])
    front = ''.join([
        shape('body', f'M-.08 2.4L-.035 {height}H.035L.08 2.4Z'), pair(half, 'x'),
        shape('gear', 'M0 1.1V.3'), pair(shape('tyre', 'M.04 .03Q.1 -.03 .16 .03V.35Q.1 .41 .04 .35Z'), 'x'),
        shape('hull', 'M0 .92Q.6 .92 .6 1.6Q.6 2.2 .4 2.38Q.2 2.5 0 2.5Q-.2 2.5 -.4 2.38Q-.6 2.2 -.6 1.6Q-.6 .92 0 .92Z'),
        '<circle class="body" cy="1.6" r=".44"/>',
        shape('glass', 'M-.4 2.26Q-.42 2.9 0 2.9Q.42 2.9 .4 2.26Q0 2.16 -.4 2.26Z'),
    ])
    return dict(name='JAS 39C Gripen', length=length, side=place(side, 1, -1, 0, 0), top=top, front=place(front, 1, -1, 0, 0))


def rafale_views():
    # Own schematic in metres (x from the nose tip, z up). No drawing was traced.
    # The wing is calculated from the published area; the 42 degree sweep (judged from photos) and other details are approximate.
    length, half_span, height, area = 15.3, 10.9 / 2, 5.3, 45.7
    tip = half_span - .22  # the span includes the wingtip rails
    lead = tip * tan(radians(42))
    root = (area / tip + lead) / 2
    rear = 13.7  # straight trailing edge
    apex = round(rear - root, 3)
    tip_front = round(apex + lead, 3)

    def gear_wheel(x, r):
        return f'<circle class="tyre" cx="{x}" cy="{r}" r="{r}"/><circle class="hub" cx="{x}" cy="{r}" r="{r * .48}"/>'
    side = ''.join([
        shape('gear', 'M4.8 1.5V.25M5.4 1.4L4.85 .65M10 1.3V.38M9.4 1.3L9.95 .7'),
        gear_wheel(4.8, .25), gear_wheel(10, .38),
        shape('body', f'M8.2 2.82Q9.9 2.9 10.7 3.3L13.35 4.9L13.75 {height}H14.45L14.75 5.12L14.7 4.72L13.95 2.6Z'),
        shape('body', 'M13.1 4.7H14.95V4.94H13.25Z'),
        lines((14.1, 4.7, 13.3, 2.8), (10.7, 3.3, 11.1, 2.75)),
        shape('body', 'M12.3 2.7H14.55V2.48H12.6Z'), shape('body dark', 'M14.2 2.42L15.3 2.26V1.52L14.2 1.4Z'),
        lines((14.75, 2.34, 14.75, 1.46)),
        shape('hull', 'M0 1.88Q1 2.3 2.55 2.5L5.3 2.86Q7.5 2.9 9.5 2.82L13.2 2.6L14.35 2.42V1.38L13 1.24Q10 1.12 7 1.14Q5.9 1.16 5.25 1.3L3.4 1.42Q1.2 1.56 0 1.88Z'),
        shape('glass', 'M2.55 2.5Q3.2 3.14 3.9 3.28Q4.6 3.32 5.3 2.86L4.6 2.6L2.8 2.44Z'),
        lines((3.2, 3, 3.45, 2.5), (1.8, 2.4, 1.8, 1.5), (4.4, 2.58, 4.4, 1.36), (7.9, 2.88, 7.9, 2.05), (7.9, 1.75, 7.9, 1.14),
              (11.6, 2.7, 11.6, 2.05), (11.6, 1.75, 11.6, 1.17), (5.2, 2.2, 8.2, 2.3), (8.2, 2.3, 13.4, 2.2)),
        shape('intake', 'M4.95 2.12Q5.25 2.1 5.42 1.28L5.2 1.31Q4.95 1.7 4.95 2.12Z'),
        shape('body', 'M5.35 2.5L6.7 2.6L7.5 2.55L7.1 2.46Z'),
        shape('body', f'M7 1.88Q9 2.04 11.5 1.98L{rear} 1.88L11.5 1.8Q9 1.77 7 1.88Z'),
        shape('body', 'M10.75 1.88L11.1 1.94H13.85V1.82H11.1Z'),
        shape('probe', 'M2.3 2.45L1.75 2.95L1.05 2.98'),
    ])
    half = ''.join([
        shape('body dark', 'M14.2 .06V.92L15.3 .8V.18Z'),
        shape('body', f'M6.4 .9L{apex + 1.75:.3f} 1.5L{tip_front} {tip}H{rear}V0H6.4Z'),
        shape('body', f'M10.75 {half_span}L11.1 {tip}H13.85V{half_span}Z'),
        lines((apex + 2.05, 1.5, tip_front + .2, tip), (12.75, 1.15, 12.95, tip), (12.85, 3.2, rear, 3.2)),
        shape('hull', 'M0 0Q.8 .4 1.8 .56Q3.2 .68 4.9 .7L5.1 1.2Q6.6 1.3 8 1.24Q11 1.14 13.2 1.1L14.35 1V.04L13.9 0'),
        shape('intake', 'M4.95 .7Q4.95 1 5.2 1.2L5.32 1.2V.7Z'),
        shape('body', 'M5.35 .98L7 2.55H7.5L7.15 .85Q6.2 .75 5.35 .98Z'),
        lines((1.8, 0, 1.8, .55), (7.9, 0, 7.9, 1.24), (11.6, .1, 11.6, 1.13), (7.9, .62, 14.2, .55)),
    ])
    top = ''.join([
        pair(half, 'y'),
        shape('body', 'M8.2 0L10.7 .08L13 .12H14.55V-.12H13L10.7 -.08Z'),
        shape('body', 'M13.1 -.1H14.95V.1H13.1Z'),
        shape('glass', 'M2.55 0Q2.7 .4 3.5 .48Q4.5 .46 5.3 0Q4.5 -.46 3.5 -.48Q2.7 -.4 2.55 0Z'),
        shape('panel', 'M3.3 -.47Q3.1 0 3.3 .47'), shape('probe', 'M2.35 -.36L1.75 -.42H1.05'),
    ])
    half = ''.join([
        shape('gear', 'M.9 1.3L1.38 .5'),
        shape('tyre', 'M1.3 .06Q1.42 -.06 1.54 .06V.7Q1.42 .82 1.3 .7Z'),
        shape('body', f'M.9 2.06L{tip} 1.9V1.85L.9 1.78Z'),
        shape('body', f'M{tip} 1.8H{half_span}V1.95H{tip}Z'),
        shape('body', 'M.8 2.56L2.55 2.54V2.5L.8 2.44Z'),
        shape('body', 'M.35 2.55L1 2.45Q1.32 2.2 1.28 1.75Q1.2 1.2 .75 1.14H0V2Z'),
        shape('intake', 'M.5 1.32Q.9 1.18 1.1 1.5Q1.24 1.85 1.1 2.12Q.9 2.16 .76 2.02Q.66 1.6 .5 1.32Z'),
    ])
    front = ''.join([
        shape('body', f'M-.1 2.75L-.04 {height}H.04L.1 2.75Z'), shape('body', 'M-.1 4.7H.1V4.94H-.1Z'),
        shape('gear', 'M0 1.3V.4'), pair(half, 'x'),
        pair(shape('tyre', 'M.05 .04Q.12 -.04 .19 .04V.46Q.12 .54 .05 .46Z'), 'x'),
        shape('hull', 'M0 1.36Q.42 1.4 .62 1.75Q.76 2.2 .5 2.6Q.3 2.86 0 2.86Q-.3 2.86 -.5 2.6Q-.76 2.2 -.62 1.75Q-.42 1.4 0 1.36Z'),
        '<circle class="body" cy="1.95" r=".48"/>',
        shape('glass', 'M-.46 2.58Q-.48 3.3 0 3.3Q.48 3.3 .46 2.58Q0 2.46 -.46 2.58Z'),
        shape('probe', 'M-.36 2.45L-.42 2.96'),
    ])
    return dict(name='Rafale C', length=length, side=place(side, 1, -1, 0, 0), top=top, front=place(front, 1, -1, 0, 0))


def at(content, x, y):
    return f'<g transform="translate({x} {y})">{content}</g>'


PERSON = '<g class="person"><circle cy="-1.65" r=".15"/><path d="M0-1.47c.3 0 .32.15.32.35v.5h-.1V0h-.44v-.62h-.1v-.5c0-.2.02-.35.32-.35z"/></g>'
WIDTH = 58


def sheet(planes):
    """One row of aircraft: side, top and front views. All sheets have the same width, so the scale is the same."""
    x, out = 3.5, []
    for p in planes:
        middle = x + p['length'] / 2
        out += [at(p['side'], x, 8), at(p['top'], x, 20.1), at(p['front'], middle, 36),
                f'<path class="dim" d="M{x} 8.8H{x + p["length"]}M{x} 8.5V9.1M{x + p["length"]} 8.5V9.1"/>',
                f'<text x="{middle}" y="10.2">{p["name"]}: {p.get("approx", "")}{str(p["length"]).replace(".", ",")} м</text>']
        x += p['length'] + 2.2
    names = ', '.join(p['name'] for p in planes)
    return (f'<svg viewBox="0 .5 {WIDTH} 36.500" role="img" aria-label="{names} в одному масштабі"><rect y=".5" width="{WIDTH}" height="36.500" fill="url(#g)"/>'
            f'<path class="ground" d="M0 8H{WIDTH}M0 36H{WIDTH}"/>{at(PERSON, 1.3, 8)}{at(PERSON, 1.3, 36)}<text class="small" x="1.3" y="9.1">1,8 м</text>'
            f'{"".join(out)}</svg>')


sheets = sheet([gripen_views(), mirage2000_views(), f16_views()]) + sheet([rafale_views(), su25_views(), mig29_views()]) + sheet([su27_views(), su24_views()])

css = f16.css.replace('font-size:.62px', 'font-size:1px').replace('font-size:.45px', 'font-size:.75px') + '''
svg path,svg circle,svg ellipse{vector-effect:non-scaling-stroke}
.body,.hull,.glass,.intake,.tyre,.hub{stroke-width:1}svg rect{vector-effect:non-scaling-stroke}.panel{stroke-width:.7}.probe{stroke-width:1.5}.gear{stroke-width:3}
.dim,.ground{stroke-width:1.2}svg #g path{stroke-width:.04;vector-effect:none}ellipse.body,circle.body{fill:#8d96a0}.dash{fill:none;stroke:#e6e3dc;stroke-width:1;stroke-dasharray:6 5}svg{margin-bottom:16px;max-height:none}.note{margin:12px 0 0;font-size:.85rem;max-width:1100px}a{color:#b8923e}'''
page = f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Проба: вісім літаків</title><style>{css}</style>
<h1>Вісім літаків в одному масштабі</h1><p>Проба. Клітинка: 1 м. Штрихом показано складене крило Су-24.</p>
<svg width="0" height="0" style="position:absolute"><defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1"/></pattern></defs></svg>
{sheets}
<p class="note"><a href="credits.html">Джерела та авторські права</a> · Спрощені ілюстрації для порівняння. Частина деталей приблизна.<br>
F-16A — спрощено за <a href="credits.html#f16">кресленням Марека Цела</a> (CC0).<br>
Власні схеми за довідковими габаритами — <a href="credits.html#mirage2000">Mirage 2000C</a>, <a href="credits.html#gripen">JAS 39C Gripen</a>, <a href="credits.html#rafale">Rafale C</a>,
<a href="credits.html#mig29">МіГ-29</a> та <a href="credits.html#su24">Су-24</a>.<br>
Су-25 — адаптація <a href="https://commons.wikimedia.org/wiki/File:Suchoi_Su-25.svg">креслення Kaboldy</a>
за <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
Су-27 — <a href="credits.html#su27">Malyszkz за кресленням Армії США</a>.</p></html>'''
if __name__ == '__main__':
    Path(__file__).with_name('compare.html').write_text(page, encoding='utf-8')
