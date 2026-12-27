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
        shape('body', 'M9 0V1.5H14.2L14.25 .48H15.3V0Z', 'style="stroke:none"'),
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
        shape('gear', f'M1216 945V{ground - 17}M1178 945L1214 {ground - 45}M1502 985V{ground - 26}'),
        f'<circle class="tyre" cx="1216" cy="{ground - 17}" r="17"/><circle class="hub" cx="1216" cy="{ground - 17}" r="8"/>',
        f'<circle class="tyre" cx="1502" cy="{ground - 25}" r="25"/><circle class="hub" cx="1502" cy="{ground - 25}" r="12"/>',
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
    # Own schematic in metres (x from the probe tip, z up). Shapes were checked by eye against free photos, nothing was traced.
    # The wing is calculated from the published span and area; the 20 degree sweep and other details are approximate.
    length, half_span, height, area = 15.53, 14.36 / 2, 4.80, 33.7
    lead = half_span * tan(radians(20))
    root = (area / half_span + lead) / 2
    apex = 6.9
    rear = round(apex + root, 3)  # straight trailing edge
    tip_front = round(apex + lead, 3)

    def gear_wheel(x, r):
        return f'<circle class="tyre" cx="{x}" cy="{r}" r="{r}"/><circle class="hub" cx="{x}" cy="{r}" r="{r * .48}"/>'
    side = ''.join([
        shape('gear', 'M4.9 1.5V.33M5.5 1.4L4.95 .8M8.6 1.3V.42M8 1.3L8.55 .8'),
        gear_wheel(4.9, .33), gear_wheel(8.6, .42),
        shape('body', f'M11.9 2.8L12.4 2.88L13.95 {height - .06}Q14 {height} 14.1 {height}H14.62L14.8 2.6Z'),
        lines((14.3, 4.7, 14.25, 2.75), (13.75, 4.45, 14.65, 4.45), (14.28, 3.7, 14.72, 3.7)),
        shape('hull', 'M1.4 2.42Q2.3 2.68 3.2 2.88L4.95 3.3Q6.2 3.12 7.6 2.98L12 2.8L14.9 2.62L15.53 2.45V2.3L14.6 2.1L12.4 1.62L9 1.3H5L3.2 1.45Q2.2 1.68 1.4 2.12Z'),
        shape('glass', 'M3.2 2.88Q3.9 3.22 4.35 3.38Q4.7 3.42 5.05 3.27L4.95 2.88L3.5 2.72Z'),
        lines((3.95, 3.24, 4.1, 2.8), (2, 2.6, 2, 1.8), (3.2, 2.8, 3.2, 1.45), (5.4, 3.2, 5.4, 1.3), (13.3, 2.7, 13.3, 1.84)),
        shape('body', 'M6 2.62Q7 2.72 8.4 2.66L11.4 2.36L12.7 2.05V1.32L11.6 1.08Q9.8 .98 8.2 1.12L6.3 1.36Q5.92 1.98 6 2.62Z'),
        shape('intake', 'M6 2.62L6.18 2.63Q6.1 1.98 6.46 1.34L6.3 1.36Q5.92 1.98 6 2.62Z'),
        shape('body dark', 'M12.3 2.14L12.7 2.05V1.32L12.3 1.23Z'),
        lines((7.6, 2.4, 7.6, 1.2), (10.4, 2.4, 10.4, 1.03)),
        shape('body', f'M7.1 2.62Q8 2.78 9 2.72L{rear} 2.56L9 2.5Z'),
        shape('body', 'M9.05 2.38Q9.2 2.5 9.5 2.5H10.95V2.24H9.5Q9.2 2.25 9.05 2.38Z'),
        shape('body', 'M12.9 2.56Q13.4 2.66 13.9 2.62L15.05 2.54L13.9 2.48Z'),
        shape('probe', 'M0 2.82L2 2.62M.35 2.6L1.6 2.45'),
    ])
    pylons = ''.join(shape('body', f'M{x} {y - .06}H{x + 1}V{y + .06}H{x}L{x - .2} {y}Z') for x, y in ((7.65, 2.2), (7.95, 3.1), (8.25, 3.95), (8.55, 4.8), (8.85, 5.6)))
    half = pylons + ''.join([
        shape('body dark', 'M12.2 .72V1.36L12.7 1.28V.76Z'),
        shape('body', 'M12.75 .3L13.85 2.3H14.75L15.05 .25Z'),
        shape('body', f'M{apex} 0L{tip_front} {half_span - .12}H{rear}V0Z'),
        shape('body', f'M9.05 {half_span - .14}Q9.2 {half_span} 9.5 {half_span}H10.95V{half_span - .28}H9.5Q9.2 {half_span - .28} 9.05 {half_span - .14}Z'),
        lines((8, 1.45, tip_front + .3, 6.8), (9.75, 1.45, 10.05, 6.8), (9.9, 4.2, rear, 4.2), (14.2, .3, 14.45, 2.3)),
        shape('hull', 'M1.4 0V.2Q2.2 .44 3.2 .56L5 .66H9L12 .5L15.05 .2L15.53 .08V0'),
        shape('body', 'M6 .68V1.38Q7.4 1.52 9 1.48L11.4 1.42L12.4 1.36V.7L9 .62Z'),
        shape('intake', 'M6 .68V1.38L6.2 1.4V.67Z'),
        lines((7.6, .66, 7.6, 1.48), (10.4, .66, 10.4, 1.45), (2, 0, 2, .38), (5.4, 0, 5.4, .66), (13.3, 0, 13.3, .39), (6.2, .35, 12, .28)),
    ])
    top = ''.join([
        pair(half, 'y'),
        shape('body', 'M11.9 0L12.4 .06L14.2 .08L14.8 .03V-.03L14.2 -.08L12.4 -.06Z'),
        shape('glass', 'M3.2 0Q3.35 .36 3.95 .42L5.05 .4V-.4L3.95 -.42Q3.35 -.36 3.2 0Z'),
        lines((3.95, -.42, 3.95, .42)), shape('probe', 'M0 .3H1.9M.35 -.3H1.9'),
    ])
    half = ''.join([
        shape('gear', 'M.95 1.2L1.2 .6'),
        shape('tyre', 'M1.1 .06Q1.25 -.06 1.4 .06V.78Q1.25 .9 1.1 .78Z'),
        shape('body', 'M.3 2.6L2.3 2.68V2.63L.3 2.48Z'),
        shape('body', f'M.6 2.76L{half_span - .12} 2.4V2.34L.6 2.52Z'),
        *(shape('body', f'M{y - .05} {2.54 - y * .045:.3f}H{y + .05}V{2.22 - y * .045:.3f}H{y - .05}Z') for y in (2.2, 3.1, 3.95, 4.8, 5.6)),
        f'<ellipse class="body" cx="{half_span - .13}" cy="2.37" rx=".13" ry=".13"/>',
        shape('body', 'M.5 2.66H1.1Q1.46 2.5 1.46 1.95Q1.44 1.3 1.1 1.05H.5Z'),
        '<ellipse class="intake" cx="1.06" cy="2" rx=".31" ry=".52"/>',
    ])
    front = ''.join([
        shape('body', f'M-.08 2.8L-.04 {height}H.04L.08 2.8Z'), pair(half, 'x'),
        shape('gear', 'M0 1.4V.5'), shape('tyre', 'M-.11 .06Q0 -.05 .11 .06V.6Q0 .71 -.11 .6Z'),
        shape('hull', 'M-.45 1.3H.45Q.64 1.36 .64 1.7V2.55Q.6 2.9 .4 3.06H-.4Q-.6 2.9 -.64 2.55V1.7Q-.64 1.36 -.45 1.3Z'),
        shape('body', 'M-.2 2.05H.2Q.4 2.25 .22 2.5H-.22Q-.4 2.25 -.2 2.05Z'),
        shape('glass', 'M-.42 2.84Q-.4 3.4 0 3.4Q.4 3.4 .42 2.84Q0 2.72 -.42 2.84Z'),
    ])
    return dict(name='Су-25', length=length, side=place(side, 1, -1, 0, 0), top=top, front=place(front, 1, -1, 0, 0))


def su24_views():
    # Schematic positions. The published 22.53 m length excludes the nose probe; with it the length is 24.59 m.
    span = 17.64
    folded = 300 * 10.37 / span
    side = ''.join([
        shape('gear', 'M206 220L211 284M210 270L252 211M562 218L524 277L509 215'),
        wheel(211, 16), wheel(524, 23),
        shape('body', 'M650 127L738 112L903 6Q909 0 918 0H955L950 22L905 139Z'),
        lines((895, 22, 950, 22), (915, 22, 872, 124), (738, 112, 760, 128)),
        shape('body', 'M762 189L911 208L798 245Z'),
        shape('body dark', 'M935 142L985 151V203L935 214Z'),
        shape('hull', 'M29 193L148 146L223 108Q238 101 287 109L411 123H850L947 135V218L661 231H225L137 222Z'),
        shape('glass', 'M151 146L223 108L252 110L264 141Z'),
        lines((190, 126, 199, 144), (138, 153, 137, 222), (302, 114, 299, 229),
              (480, 169, 480, 223), (772, 137, 772, 223), (918, 141, 918, 218)),
        shape('intake', 'M338 151H370L350 216H316Z'),
        shape('body', 'M363 151L660 148L820 166L347 216Z'),
        shape('body', 'M371 146Q528 134 742 152L601 159L391 156Z'),
        shape('body', 'M787 168L957 161L1000 168L925 174Z'),
        shape('probe', 'M-59.8 197L31 193'),
    ])
    plan_half = ''.join([
        shape('body', 'M769 38L938 158L1000 151L941 23Z'),
        shape('body', 'M474 69L598 295Q603 300 613 300H665L657 57Z'),
        shape('body', 'M320 37L515 102L664 73L685 31Z'),
        lines((515, 109, 612, 285), (638, 94, 642, 298), (640, 210, 662, 210),
              (828, 67, 965, 153)),
        shape('dash', f'M515 102L886 {folded}H943L657 60'),
        shape('body dark', 'M935 4V37L985 32V8Z'),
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
        shape('probe', 'M-59.8 0H29'),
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
    length = 22.53
    full = length / .971  # the nose tip is at 29 of 1000
    drawn = views('Су-24М', full, span, 6.19, side, plan, front)
    return dict(drawn, length=length, lead=1.6, side=at(drawn['side'], length - full, 0), top=at(drawn['top'], length - full, 0))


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
        x += p.get('lead', 0)  # room for a long nose probe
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
<h1>Вісім літаків в одному масштабі</h1><p>Проба. Клітинка: 1 м. Штрихом показано складене крило Су-24М.</p>
<svg width="0" height="0" style="position:absolute"><defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1"/></pattern></defs></svg>
{sheets}
<p class="note"><a href="credits.html">Джерела та авторські права</a> · Спрощені ілюстрації для порівняння. Частина деталей приблизна.<br>
F-16A — спрощено за <a href="credits.html#f16">кресленням Марека Цела</a> (CC0).<br>
Власні схеми за довідковими габаритами — <a href="credits.html#mirage2000">Mirage 2000C</a>, <a href="credits.html#gripen">JAS 39C Gripen</a>, <a href="credits.html#rafale">Rafale C</a>,
<a href="credits.html#su25">Су-25</a>, <a href="credits.html#mig29">МіГ-29</a> та <a href="credits.html#su24">Су-24М</a>.<br>
Су-27 — <a href="credits.html#su27">Malyszkz за кресленням Армії США</a>.</p></html>'''
if __name__ == '__main__':
    Path(__file__).with_name('compare.html').write_text(page, encoding='utf-8')
