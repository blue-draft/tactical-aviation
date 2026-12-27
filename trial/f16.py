"""Schematic views of the F-16A. Run python3 trial/f16.py to build f-16.html."""
from pathlib import Path

def shape(kind, d, extra=''):
    return f'<path class="{kind}" d="{d}" {extra}/>'


def lines(*segments):
    return shape('panel', ''.join(f'M{a} {b}L{c} {d}' for a, b, c, d in segments))


def wheel(x, r):
    return (f'<circle class="tyre" cx="{x}" cy="{300-r}" r="{r}"/>'
            f'<circle class="hub" cx="{x}" cy="{300-r}" r="{r*.48}"/>')


def views(name, length, span, height, side, plan, front):
    # Unitless illustration coordinates. Only the outer bounds have physical units.
    # Side and plan run from 0 to 1000, the full span is 600 and height is 300.
    def scaled(content, sx, sy, origin):
        return f'<g transform="scale({sx} {sy}) translate(0 {-origin})">{content}</g>'
    return dict(name=name, length=length,
                side=scaled(side, length/1000, height/300, 300),
                top=scaled(plan, length/1000, span/600, 0),
                front=scaled(front, span/600, height/300, 300))


def pair(half, axis):
    flip = '1 -1' if axis == 'y' else '-1 1'
    return half + f'<g transform="scale({flip})">{half}</g>'


def f16_views():
    # Simplified redraw of Marek Cel's F-16A three-view (CC0). Coordinates are millimetres of that drawing.
    # One uniform scale, set by the length; the gear is shortened to the published height.
    length, height = 15.02, 5.09
    k = length / 152
    ground = 5.7 + height / k
    nose, main = ground - 2.65, ground - 3.65
    side = ''.join([
        shape('gear', f'M62.2 49V{nose}M67.5 49L62.5 {nose - 1}M104 48V{main}M99 49L103.5 {main - 1}'),
        f'<circle class="tyre" cx="62.2" cy="{nose}" r="2.65"/><circle class="hub" cx="62.2" cy="{nose}" r="1.25"/>',
        f'<circle class="tyre" cx="104" cy="{main}" r="3.65"/><circle class="hub" cx="104" cy="{main}" r="1.75"/>',
        shape('body', 'M117.2 47.7Q121 47.2 131.8 47.100V52.100L121 54.400Z'),
        shape('body', 'M105 33L126.9 28L152 5.700H165V7.500H164L153.8 28V32.600L152.8 33.300H140Z'),
        shape('body dark', 'M151 34L159.9 35.800V44.900L151 46.500Z'),
        shape('hull', 'M13 42.700Q22 38.5 30 36.600L36.7 35.200L73 31.200Q86 32.5 95 32.600H133Q145 33 151.5 34.200V46.300Q144 47.8 131.8 48.500L115.7 49.100L86 49.800L68 50.400Q57 50.3 55.7 49.200Q55.4 48.5 55.4 45.200Q55 43.8 52.8 43.700Q44 44.3 36 44.400Q18 45.6 13 43.500Z'),
        shape('glass', 'M36.7 35.200Q46 28 54 28Q61 28.2 73 31.200L63 32.700L43 35.800L37.6 36.500Z'),
        lines((60, 33.1, 61.8, 28.7), (30, 36.6, 30, 44.8), (42.5, 36, 42.5, 40.6), (55.4, 34, 55.4, 40.2), (77.5, 31.6, 77.5, 39.4),
              (77.5, 41, 77.5, 50.1), (62.5, 43, 62.5, 50.3), (90.5, 32.6, 90.5, 38.3), (112, 32.6, 112, 38.2), (131.8, 32.6, 131.8, 48.5),
              (144, 33.1, 144, 47.7), (63, 35, 131.8, 35), (104.7, 44.9, 131.8, 44.9), (116.5, 41.5, 116.5, 49.1), (55.4, 43.7, 77.5, 40.9),
              (126.9, 28, 153.8, 28), (158.9, 7.5, 144.5, 28), (153, 7.5, 131.5, 28), (153, 7.5, 164, 7.5)),
        shape('intake', 'M52.8 43.700L56 43.600Q56.9 46 56.8 49.800L55.7 49.200Q55.4 48.5 55.4 45.200Q55 43.8 52.8 43.700Z'),
        lines((86.8, 44.9, 104.7, 44.9), (86.8, 44.9, 86.8, 49.8), (104.7, 44.9, 104.7, 49.4)),
        shape('body', 'M38.5 40.800L77.5 39.600Q92 38 110 38.200Q118 38.9 123 39.600L98 41.500Q90 42 80.5 40.800Z'),
        shape('body', 'M95.6 41L98 40.200L122 39.600L123.6 40L122.5 40.400L99 41.300L97.3 41.700Z'),
        shape('body', 'M134.7 40.500L141 39.900L159.9 40.600V43.300L158.5 44H152Z'),
        shape('probe', 'M8 43.300H13'),
    ])
    # Top view, one half: (distance along the fuselage, distance from the axis).
    top_half = ''.join([
        shape('body dark', 'M144 0V6.400L152 5.300L159.8 4.200V0Z'),
        shape('body', 'M134.5 10.500V11L150.8 29.400H157.500L159.8 26.400V11L156 10.500Z'),
        shape('body', 'M81.8 14V14.200L109 48.300H121.300V10.500H105Z'),
        shape('body', 'M95.8 49.800H123.500V48.300H105L101.5 48.900L96 49Z'),
        shape('hull', 'M13 0V.4Q22 4.6 30 5.200L36.5 5.800Q39 6.9 45 7.300Q57 8.2 62 9.700L71 12.300Q76 14 82 14.200H112V11H156.500V7.100H144V0'),
        lines((111.8, 11, 116.5, 37.8), (116.5, 37.8, 121.3, 37.8), (116.5, 37.8, 118.3, 48.3), (88, 14.2, 112, 48.3), (141.2, 11, 152.5, 29.4),
              (30, 0, 30, 5.2), (77.8, 11, 112, 11), (83.5, 0, 83.5, 14.2), (90.7, 0, 90.7, 11), (103.7, 0, 103.7, 11), (111.8, 0, 111.8, 11),
              (131.8, 0, 131.8, 11), (112, 8.2, 137, 8.2), (147.5, 7.1, 147.5, 11), (73, 5, 90.7, 5), (63, 5, 63, 9.8)),
    ])
    top_mid = ''.join([
        shape('body', 'M106 0Q113 1.3 121 1.400H145Q152 1 156.8 0Q152 -1 145 -1.400H121Q113 -1.3 106 0Z'),
        shape('body', 'M129 0Q138 .8 145 .8Q153 .7 156.8 0Q153 -.7 145 -.8Q138 -.8 129 0Z'),
        shape('glass', 'M36.5 0Q36.8 3.6 43 4.300Q49 5 57 4.200Q65 2.8 73 0Q65 -2.8 57 -4.200Q49 -5 43 -4.300Q36.8 -3.6 36.5 0Z'),
        shape('panel', 'M59.5 -3.900Q61.8 0 59.5 3.9'),
        shape('probe', 'M8 0H13'),
    ])
    # Front view, one half: (distance from the axis, height); the fin tip is at 222.6.
    base = 222.6 - height / k
    front_half = ''.join([
        shape('gear', f'M6 180L11.4 {base + 3.6}'),
        shape('tyre', f'M11.2 {base}V{base + 6.3}Q12.2 {base + 8.3} 13.2 {base + 6.3}V{base}Z'),
        shape('body', 'M12 186.300L30 183.900L14 185.300Z'),
        shape('body', 'M5 179L7.1 173L6.3 179.500Z'),
        shape('hull', 'M0 195.500L4 194Q5 190.8 8 190Q12 188.7 14.5 188.400L48.3 187.800V186.900L14.5 186.800L11.5 186Q8.5 185.2 7.8 184.500Q8.4 177 0 176.8'),
        shape('body', 'M48.3 185.900H50L50.1 187.400L49.7 187.900H48.300Z'),
    ])
    front_mid = ''.join([
        shape('gear', f'M0 177V{base + 3}'),
        shape('tyre', f'M-.75 {base}V{base + 4.3}Q0 {base + 6} .75 {base + 4.3}V{base}Z'),
        shape('body', 'M-.7 199L-.45 219.500Q-.9 221 0 222.600Q.9 221 .45 219.500L.7 199Z'),
        shape('intake', 'M-6.4 182.700Q0 180.4 6.4 182.700Q6.6 177.9 0 177.900Q-6.6 177.9 -6.4 182.700Z'),
        '<ellipse class="body" cx="0" cy="187" rx="5" ry="3.9"/>',
        shape('glass', 'M-3.4 193Q0 192 3.4 193Q4.6 194.5 4.2 196.500Q3.2 199.4 0 199.400Q-3.2 199.4 -4.2 196.500Q-4.6 194.5 -3.4 193Z'),
    ])

    def place(content, sx, sy, x0, y0):
        return f'<g transform="scale({sx} {sy}) translate({-x0} {-y0})">{content}</g>'
    return dict(name='F-16A', length=length,
                side=place(side, k, k, 13, ground),
                top=place(pair(top_half, 'y') + top_mid, k, k, 13, 0),
                front=place(pair(front_half, 'x') + front_mid, k, -k, 0, base))


def dim(x1, x2, y, text):
    return (f'<path class="dim" d="M{x1} {y}H{x2}M{x1} {y - .25}V{y + .25}M{x2} {y - .25}V{y + .25}"/>'
            f'<text x="{(x1 + x2) / 2}" y="{y + .75}">{text}</text>')


aircraft = f16_views()
top_group = f'<g transform="translate(1 6)">{aircraft["top"]}</g>'
side_group = f'<g transform="translate(1 19)">{aircraft["side"]}</g>'
front_group = f'<g transform="translate(23.5 19)">{aircraft["front"]}</g>'
person = ('<g class="person" transform="translate(27.1 .0)"><circle cx="2.4" cy="17.35" r=".15"/>'
          '<path d="M2.4 17.53c.3 0 .32.15.32.35v.5h-.1v.62h-.44v-.62h-.1v-.5c0-.2.02-.35.32-.35z"/></g>')

svg = f'''<svg viewBox="-.6 -.2 31.4 21.4" role="img" aria-label="F-16A: три види">
<defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1"/></pattern></defs>
<rect x="-.6" y="-.2" width="31.4" height="21.4" fill="url(#g)"/>
<path class="ground" d="M0 19H30.4"/>
{top_group}{side_group}{front_group}{person}
{dim(1, 16.02, 19.6, '15,02 м')}
<text x="29.5" y="19.75" class="small">1,8 м</text>
<text x="28.9" y="1" class="small">клітинка: 1 м</text>
</svg>'''

css = '''body{margin:0;background:#17191c;color:#e6e3dc;font-family:system-ui,sans-serif;padding:24px}
h1{margin:0 0 4px}p{margin:0 0 12px;color:#a0a4aa}svg{width:100%;max-height:82vh;display:block}
svg path,svg circle,svg ellipse{vector-effect:non-scaling-stroke}svg #g path{fill:none;stroke:#ffffff0d;stroke-width:.03;vector-effect:none}
.body,.hull{fill:#8d96a0}.dark{fill:#5d646c}.glass{fill:#c79a4b}.intake,.tyre{fill:#24282d}.hub{fill:#a9b0b8}
.body,.hull,.glass,.intake,.tyre,.hub{stroke:#e6e3dc;stroke-width:1.4;stroke-linejoin:round}
.panel{fill:none;stroke:#e6e3dc;stroke-opacity:.38;stroke-width:.9}
.probe,.gear{fill:none;stroke:#e6e3dc;stroke-width:2}.gear{stroke:#a9b0b8;stroke-width:5}
.ground,.dim{fill:none;stroke:#b8923e;stroke-width:1.5}.dim{stroke:#a0a4aa;stroke-width:1.2}
text{fill:#e6e3dc;font-size:.62px;text-anchor:middle}.small{font-size:.45px;fill:#a0a4aa}.person{fill:#e6e3dc}'''

page = f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Проба: F-16</title><style>{css}</style>
<h1>F-16A Fighting Falcon</h1><p>Спрощена схема за кресленням Марека Цела (CC0). <a style="color:#e2be76" href="credits.html#f16">Джерела та авторські права</a></p>{svg}</html>'''
if __name__ == '__main__':
    Path(__file__).with_name('f-16.html').write_text(page, encoding='utf-8')
