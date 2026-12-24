"""Trial three-view of the F-16A. Points are read off the NASA drawing EG-0034-01 (public domain).

Run: python3 trial/f16.py  ->  trial/f-16.html
"""
from pathlib import Path

K = 1332 / 15.06  # drawing pixels per metre: tail to radome tip is the published length
NOSE = 1397  # nose x in the top view


def shape(kind, d, extra=''):
    return f'<path class="{kind}" d="{d}" {extra}/>'


def lines(*segments):
    return shape('panel', ''.join(f'M{a} {b}L{c} {d}' for a, b, c, d in segments))


def mirrored(content, axis, horizontal):
    t = f'matrix(1 0 0 -1 0 {2 * axis})' if horizontal else f'matrix(-1 0 0 1 {2 * axis} 0)'
    return content + f'<g transform="{t}">{content}</g>'


# Top view, one half; axis y = 821, nose to the right.
top_half = ''.join([
    shape('body', 'M333 724L199 574H130Q109 574 109 594V727Z'),
    shape('body dark', 'M221 821V763Q150 768 92 786V821Z'),
    shape('body', 'M430 724V425H540L776 696V724Z'),
    shape('body', 'M407 407H634Q643 409 636 414Q631 418 624 418H589L577 424H407Z'),
    shape('hull', 'M1397 821V816Q1290 779 1168 770L1139 768Q1130 759 1100 758Q965 749 884 719Q822 696 776 696H506L510 724H122V761H221V821'),
    lines((452, 425, 510, 724), (515, 425, 718, 696), (430, 509, 468, 509), (587, 696, 587, 821), (700, 696, 700, 821),
          (800, 698, 800, 821), (927, 731, 927, 789), (1168, 770, 1168, 821), (1220, 776, 1220, 821),
          (510, 724, 700, 724), (345, 724, 345, 811), (435, 724, 435, 812), (221, 751, 510, 751), (510, 766, 700, 766)),
])
top = mirrored(top_half, 821, True) + ''.join([
    shape('body', 'M585 821Q487 813 388 811Q260 810 169 818Q130 811 74 813Q65 814 65 821Q65 828 74 829Q130 831 169 824Q260 832 388 831Q487 829 585 821Z'),
    shape('glass', 'M865 821Q868 806 952 799Q962 789 1012 788H1090Q1160 792 1160 821Q1160 850 1090 854H1012Q962 853 952 843Q868 836 865 821Z'),
    lines((952, 799, 952, 843)),
    shape('probe', 'M1397 821H1480'),
])

# Side view, nose to the left; the ground is y = 1471.
side = ''.join([
    shape('gear', 'M1145 1386V1445M1204 1386L1150 1415M1440 1402L1488 1438'),
    shape('body', 'M1126 1386H1250L1256 1394V1418L1246 1429H1126Z'),
    '<circle class="tyre" cx="1140" cy="1451" r="20"/><circle class="hub" cx="1140" cy="1451" r="9"/>',
    '<circle class="tyre" cx="1488" cy="1441" r="30"/><circle class="hub" cx="1488" cy="1441" r="15"/>',
    shape('body', 'M1605 1366L1741 1361V1399L1639 1422Z'),
    shape('body dark', 'M1900 1250Q1940 1257 1968 1268V1337Q1940 1348 1900 1356Z'),
    shape('body', 'M1500 1240L1702 1189L1902 1005H2002Q2010 1012 1998 1022L1919 1196L1930 1200V1218L1919 1220V1243H1500Z'),
    shape('body', 'M677 1315Q770 1277 903 1256L913 1269L1218 1222Q1270 1238 1365 1239L1500 1240L1842 1243L1907 1251V1355L1842 1363L1743 1372L1605 1378H1490L1204 1386H1088Q1074 1386 1073 1374L1070 1347Q1066 1334 1048 1332Q860 1340 677 1321Z'),
    shape('glass', 'M903 1256Q985 1200 1063 1198Q1130 1197 1218 1222Q1060 1251 913 1269Z'),
    lines((1112, 1202, 1082, 1246), (846, 1267, 846, 1335), (899, 1258, 899, 1335), (1204, 1226, 1204, 1303), (1261, 1235, 1261, 1300),
          (1475, 1240, 1475, 1287), (1551, 1241, 1551, 1290), (1772, 1243, 1772, 1300), (1841, 1243, 1841, 1363),
          (1204, 1312, 1204, 1386), (1261, 1330, 1261, 1384), (1590, 1318, 1590, 1378), (1218, 1264, 1772, 1264),
          (1729, 1196, 1919, 1196), (1966, 1022, 1818, 1243), (1918, 1005, 1729, 1196), (1048, 1332, 1204, 1328)),
    shape('body', 'M940 1310Q945 1303 970 1303H1200Q1320 1284 1450 1285Q1560 1287 1605 1301L1420 1322L1204 1316Q1060 1318 940 1310Z'),
    shape('body', 'M1417 1314L1427 1308L1665 1299V1312L1427 1321Z'),
    shape('body', 'M1737 1304Q1840 1293 1935 1304L1958 1308V1331L1883 1337Z'),
    shape('body', 'M1342 1347H1490V1402H1388Q1342 1402 1342 1390Z'),
    shape('probe', 'M677 1318H592'),
])

# Front view, one half; axis x = 1551.
front_half = ''.join([
    shape('gear', 'M1600 1000M1603 556L1650 632M1551 565V612'),
    shape('tyre', 'M1649 606Q1649 597 1658 597Q1667 597 1667 606V650H1649Z'),
    shape('body', 'M1660 488L1804 507L1801 512L1660 497Z'),
    shape('body', 'M1711 486H1725V512L1718 516L1711 512ZM1831 484H1844V511L1838 514L1831 511Z'),
    shape('hull', 'M1551 376H1556L1577 383L1590 410Q1624 466 1672 470L1966 474V484L1672 489Q1620 490 1618 512Q1618 566 1551 569'),
    shape('body', 'M1965 474L1973 473L1979 487L1972 491L1965 485Z'),
    shape('body', 'M1617 516Q1650 536 1653 581L1645 582Q1640 546 1614 529Z'),
])
front = mirrored(front_half, 1551, False) + ''.join([
    shape('body', 'M1545 376L1547 192Q1551 184 1555 192L1557 376Z'),
    shape('tyre', 'M1543 614Q1543 606 1551 606Q1558 606 1558 614V650H1543Z'),
    shape('body', 'M1500 485Q1500 462 1526 454Q1551 444 1576 454Q1602 462 1602 485Q1602 511 1551 511Q1500 511 1500 485Z'),
    shape('glass', 'M1551 376Q1512 376 1512 405Q1513 432 1525 434Q1551 426 1577 434Q1589 432 1590 405Q1590 376 1551 376Z'),
    shape('intake', 'M1496 520Q1498 513 1512 514Q1551 521 1590 514Q1604 513 1606 520Q1604 556 1551 556Q1498 556 1496 520Z'),
])


def view(content, x, y):
    """Places a view so that drawing pixels become metres."""
    return f'<g transform="translate({x} {y}) scale({1 / K})">{content}</g>'


def dim(x1, x2, y, text):
    return (f'<path class="dim" d="M{x1} {y}H{x2}M{x1} {y - .25}V{y + .25}M{x2} {y - .25}V{y + .25}"/>'
            f'<text x="{(x1 + x2) / 2}" y="{y + .75}">{text}</text>')


# Top view is turned so that both noses point left.
top_group = f'<g transform="translate({1 + NOSE / K} {6 - 821 / K}) scale({-1 / K} {1 / K})">{top}</g>'
side_group = view(side, 1 - 677 / K, 19 - 1471 / K)
front_group = view(front, 23.5 - 1551 / K, 19 - 650 / K)
person = ('<g class="person" transform="translate(27.1 .0)"><circle cx="2.4" cy="17.35" r=".15"/>'
          '<path d="M2.4 17.53c.3 0 .32.15.32.35v.5h-.1v.62h-.44v-.62h-.1v-.5c0-.2.02-.35.32-.35z"/></g>')

svg = f'''<svg viewBox="-.6 -.2 31.4 21.4" role="img" aria-label="F-16A: три види">
<defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1"/></pattern></defs>
<rect x="-.6" y="-.2" width="31.4" height="21.4" fill="url(#g)"/>
<path class="ground" d="M0 19H30.4"/>
{top_group}{side_group}{front_group}{person}
{dim(1, 16.06, 19.6, '15,06 м')}
<text x="29.5" y="19.75" class="small">1,8 м</text>
<text x="28.9" y="1" class="small">клітинка: 1 м</text>
</svg>'''

css = '''body{margin:0;background:#17191c;color:#e6e3dc;font-family:system-ui,sans-serif;padding:24px}
h1{margin:0 0 4px}p{margin:0 0 12px;color:#a0a4aa}svg{width:100%;max-height:82vh;display:block}
#g path{fill:none;stroke:#ffffff0d;stroke-width:.03}
.body,.hull{fill:#8d96a0}.dark{fill:#5d646c}.glass{fill:#c79a4b}.intake,.tyre{fill:#24282d}.hub{fill:#a9b0b8}
.body,.hull,.glass,.intake,.tyre,.hub{stroke:#e6e3dc;stroke-width:2.2;stroke-linejoin:round}
.panel{fill:none;stroke:#e6e3dc;stroke-opacity:.38;stroke-width:1.5}
.probe,.gear{fill:none;stroke:#e6e3dc;stroke-width:3.5}.gear{stroke:#a9b0b8;stroke-width:9}
.ground,.dim{fill:none;stroke:#b8923e;stroke-width:.05}.dim{stroke:#a0a4aa;stroke-width:.04}
text{fill:#e6e3dc;font-size:.62px;text-anchor:middle}.small{font-size:.45px;fill:#a0a4aa}.person{fill:#e6e3dc}'''

page = f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Проба: F-16</title><style>{css}</style>
<h1>F-16A Fighting Falcon</h1><p>Проба креслення. Контури обведено за тривидом NASA EG-0034-01 (суспільне надбання).</p>{svg}</html>'''
Path(__file__).with_name('f-16.html').write_text(page, encoding='utf-8')
