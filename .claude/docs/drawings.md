# Reference drawings

## Source policy

Prefer CC0, verified public domain or explicitly permitted NASA material. Next use CC BY or CC BY-SA with documented provenance. If provenance is unclear, draw independently using published dimensions. Web research is text-only. Distinguish photo descriptions from visual inspection. Use local user-supplied, freely licensed photos for visual checks when available. Credit every reference, including photos.

For each asset record title, author, original URL, license and link, date reviewed and changes. Keep the public credits in [trial/credits.html](../../trial/credits.html) with links from each trial. Distinguish candidates from sources actually used. Preserve credit and changes, and share adaptations of CC BY-SA 3.0 works under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Check third-party rights under the [NASA guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). US federal public domain status is territorial.

## Review on 2026-12-27

Step 1.1 replaced all three views of MiG-29 and Su-24 with original schematic paths. The F-16A was first replaced the same way, but the shape was wrong (swept trailing edges), so with the user's permission it was redrawn from a CC0 drawing. See [credits](../../trial/credits.html) for dimensional sources, authors and license links. Only text metadata was reviewed for the six photographs. No photos were copied or traced. Detail proportions are approximate and still need visual verification in 1.5. The Su-25 was replaced later, in step 1.5.

### Superseded references retained for provenance

These notes concern earlier trial files only. Do not republish old exports as the new drawings.

- F-16A. The [archived Dryden page](https://webarchive.library.unt.edu/eot2008/20080917103911/http://www.dfrc.nasa.gov/gallery/Graphics/F-16A/index.html) lists "F-16A 3-View line art", Feb 1998, EG-0034-01, and the EPS header names NASA Dryden. NASA now shows the same number under [F-16 AFTI](https://www.nasa.gov/image-article/f-16-afti/). No explicit license was seen next to the file. It was replaced by [Marek Cel's F-16A three-view](https://commons.wikimedia.org/wiki/File:Lockheed_F-16A_Fighting_Falcon_3-view_line_drawing.svg) ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).
- MiG-29. Kaboldy also cites Airwar. The relationship to the cited drawing could not be established. The [Army alternative](https://commons.wikimedia.org/wiki/File:Mikoyan_MiG-29_3-view_line_drawing.png) also has a historical usage warning.
- Su-24. Both Goebel silhouettes are public domain. The [additional Army drawing](https://commons.wikimedia.org/wiki/File:Sukhoi_Su-24_3-view_line_drawing.png) carries an old usage warning. Individual contributions could not be reliably separated, so the entire set was replaced.

## Drawing notes

| Aircraft | Reference | License | Notes |
|---|---|---|---|
| F-16A | Commons [Lockheed F-16A Fighting Falcon 3-view line drawing.svg](https://commons.wikimedia.org/wiki/File:Lockheed_F-16A_Fighting_Falcon_3-view_line_drawing.svg), Marek Cel, own work, 2019 | CC0 1.0 | Redrawn with simplification in `trial/f16.py`, shared by both trials. One uniform scale from the length 15.02 m; height 5.09 m ([Pima museum](https://pimaair.org/museum-aircraft/general-dynamics-f-16a_1), an F-16A). Span comes out 9.84 m, the museum gives 10.0 m, other sources 9.45 m. Wheels were raised to the published height; struts are approximate. |
| MiG-29 | Polish Air Force Museum, exhibit 4109 | Original schematic | 17.32 × 11.36 × 4.73 m. Gear down. |
| Su-25 | Commons `Suchoi Su-25.svg`, Kaboldy, own work | CC BY-SA 3.0 | No longer used: no underlying source is named, its span and height did not match the published ones, and share-alike would bind our outline. |
| Su-25 (used) | Own schematic in `trial/compare.py`, nothing traced | Own work | 15.53 × 14.36 × 4.80 m and 33.7 m² ([Aerospaceweb](https://aerospaceweb.org/aircraft/attack/su25/)); others give 15.36–15.40 m, 5.20 m and 30.1 m². Length includes the nose probes. Sweep of about 20°, wheelbase 3.7 m and track 2.5 m are approximate. |
| Su-27 | Commons `Sukhoi Su-27 3-view line drawing.svg`, Malyszkz, after a US Army drawing | public domain (PD-USGov-Military-Army) | Good, but the "top" view is from below and the front view is stretched vertically. Traced in `trial/compare.py`; gear, canopy and fins in the top view are approximate. |
| Su-24 | Hindustan comparative table and International Directory of Military Aircraft 1996–97 | Original schematic | Su-24M proxy. Approximate length 22.53 m and height 6.19 m. Spans 17.64 and 10.37 m. Resolved in step 1.5: sources give 22.53 m and 24.59 m ([MILAVIA](https://milavia.net/aircraft/su-24/su-24_specs.htm)); a search summary of migflug.com explains them as without and with the probe, the page itself could not be read; height 6.19 m. |
| Mirage 2000C | Commons [Dassault Mirage 2000C 3-view line drawing.gif](https://commons.wikimedia.org/wiki/File:Dassault_Mirage_2000C_3-view_line_drawing.gif), Henrickson | GFDL / CC BY-SA 3.0 as uploaded | Retraced from airwar.ru, so the right to license it is doubtful. Exclude this tracing. Draw independently from free photos and published dimensions. |
| Mirage 2000C (used) | Own schematic in `trial/compare.py`, drawn in metres, nothing traced | Own work | Length 14.36, span 9.13, height 5.20 m ([MILAVIA](https://milavia.net/aircraft/mirage2000/mirage2000_specs.htm), [Aerospaceweb](https://aerospaceweb.org/aircraft/fighter/mirage2000/)). Wing calculated from the span, about 41 m² and sweeps of 58° (leading) and 3.5° forward (trailing, [Wikipedia](https://en.wikipedia.org/wiki/Dassault_Mirage_2000)). The nose probe is counted in the length; sources do not say. Fuselage, fin, intakes, canopy, wheelbase (5.0 m) and track (3.4 m) are approximate and have no source yet: check in step 1.5. |
| Rafale B | Commons [Dassault Rafale 3-view line drawing.svg](https://commons.wikimedia.org/wiki/File:Dassault_Rafale_3-view_line_drawing.svg), Kaboldy, own work | CC BY-SA 3.0 | Unused. The page names no underlying source, so an own schematic was drawn instead. |
| Rafale C (used) | Own schematic in `trial/compare.py`, drawn in metres, nothing traced | Own work | Length 15.30, span 10.90, height 5.30 m ([Dassault](https://www.dassault-aviation.com/en/defense/rafale/specifications-and-performance-data/), figures read in a search summary because the page did not load as text). Others give 15.27 and 5.34 m; MILAVIA says 10.90 m is over the missiles. Wing calculated from 45.7 m² ([Wikipedia](https://en.wikipedia.org/wiki/Dassault_Rafale)) and a leading edge of about 42°, judged from photos in step 1.5. Shape notes: [Aircraft Recognition Guide](https://www.aircraftrecognitionguide.com/dassault-rafale). Fuselage, fin, canards, straight trailing edge, wheelbase (5.2 m) and track (2.84 m) are approximate and have no source yet: check in step 1.5. |
| Gripen | Commons [Saab JAS 39 Gripen 3-view.svg](https://commons.wikimedia.org/wiki/File:Saab_JAS_39_Gripen_3-view.svg), Kaboldy | CC BY-SA 3.0 / GFDL | Excluded. The source field says "based on" an unfilled template placeholder, so the origin cannot be verified. |
| JAS 39C Gripen (used) | Own schematic in `trial/compare.py`, drawn in metres, nothing traced | Own work | Length 14.1, span 8.4, height 4.5 m ([Saab foldout](https://www.saab.com/globalassets/products/aeronautics/gripen-c-series/gripen_c-foldout.pdf)). [Saab factsheet](https://www.saab.com/globalassets/products/aeronautics/gripen-c-series/gripen_c_factsheet.pdf) gives 14.9 m overall; the 0.8 m difference is drawn as the nose probe (assumption). Wing calculated from 30 m² ([Wikipedia](https://en.wikipedia.org/wiki/Saab_JAS_39_Gripen)) and a 45° leading edge; the angle was seen only in a search summary, and another source gives 25.54 m². Shape notes: [Aircraft Recognition Guide](https://www.aircraftrecognitionguide.com/saab-39-gripen). Fuselage, fin, canards, leading-edge sawtooth, straight trailing edge, wheelbase (5.2 m) and track (2.4 m) are approximate and have no source yet: check in step 1.5. |

- Commons limits automated requests: one at a time, with a pause.

## MiG-29 shape correction (step 1.5, 27 Dec 2026)

`mig29_views` was redrawn in metres. Nothing was traced; the shape was compared by eye with free photos from Commons, which are not stored in the repository:

- `Mikoyan-Gurevich MiG-29 (9-12), Russia - Air Force AN0753349.jpg` and `AN2253129.jpg`, Mike Freer, GFDL 1.2; `AN0762084.jpg`, Anthony Noble, GFDL 1.2
- `MIG-29 Fulcrum (3253214505).jpg`, Jerry Gunner, CC BY 2.0
- `MiG-29 (52500847037).jpg` and `(52501889068).jpg`, slezo, CC BY 2.0
- `Mikoyan MiG-29G '4109' (13387758073).jpg`, Alan Wilson, CC BY-SA 2.0
- `20240402 102146 MiG-29 side / rear MilHistMus-Astana 301dpi.jpg`, Zenwort, CC BY-SA 4.0
- `14blue Mig-29 Fulcrum demo ... (48693123067).jpg` and `(48693129547).jpg`, Jim van de Burgt, tagged CC0 but watermarked with a copyright sign: do not reuse

Still without a source: wing area 38 m², leading edge 42° (Wikipedia says about 40°), tip chord 1.27 m, wheelbase 3.67 m, track 3.10 m, fin cant. No photo from directly above or below was found, so the top view is the least certain.

## Photo check of Su-24, Mirage 2000, Gripen and Rafale (step 1.5, 27 Dec 2026)

Compared by eye with free Commons photos. Nothing was traced and the photos are not in the repository.

- Mirage 2000C: fin moved aft and given its step, canopy and nose lowered. The side photo agrees with a wheelbase of about 5.0 m. Photos: `DF-ST-83-09816.jpg` (Boyd Belcher, public domain, prototype), `Mirage 2000 - Vue 20.jpg` and `Vue 22.jpg` (René Hourdry, CC BY-SA 4.0), `Dassault Mirage 2000 P1220879.jpg` (David Monniaux, CC BY-SA 3.0).
- Gripen: gear moved forward, stepped fin tip, nose and canards lowered. The front photo agrees with a track of about 2.4 m. Photos: `Gripen individ 39131.jpg` (Antsun, CC BY-SA 4.0), `Gripen - RIAT 2009 (3743463888).jpg` (Tim Felce, CC BY-SA 2.0), `Saab JAS39 39823.jpg` (GerardvdSchaaf, CC BY 4.0), `Gripen 5.jpg` (stee, CC BY-SA 2.0), `Flyguppvisning på Malmen... (7327953304).jpg` (Patrick Strandberg, CC BY-SA 2.0). The last two-seater side view was adjusted for its longer fuselage.
- Rafale C: wider wing tips, fin swept further aft, fairing at the fin base. Photos: `Rafale C 113 5D4 0596 (53075664521).jpg` (Ronnie Macdonald, CC BY 2.0), `RIAT 160723 Dassault Rafale 02.jpg` (Oren Rozen, CC BY-SA 4.0), `Dassault Rafale C Solo Display 2025.jpg` (Antonin JLY, CC BY-SA 4.0), `RAFALE C LBG SIAE 2015 (18792654700).jpg` (Eric Salard, CC BY-SA 2.0), `Riat 2023 ... NZ9 5687` and `8527` (Bernardo Fernandez copado, CC BY 2.0).
- Su-24: fin less swept, twin main wheels. Photos: `Air-to-air with 2 Russian Air Force Sukhoi Su-24M.jpg` (Alex Beltyukov, CC BY-SA 3.0), `Su-24 (12444314885).jpg` (Rob Schleiffert, CC BY-SA 2.0), `Sukhoi Su-24M, Russia - Air Force AN1661591.jpg` (parfaits, CC BY-SA 3.0) and `AN1819956.jpg` (Alex Beltyukov, CC BY-SA 3.0), `2005 - Su-24, Uzbekistan Air Force.JPEG` (Scott T. Sturkol, public domain).

- Su-25: redrawn as an own schematic. Photos: `Sukhoi Su-25 ’12 blue’ (38575166572).jpg` and `Sukhoi Su-25K Frogfoot 9013 (8155811520).jpg` (Alan Wilson, CC BY-SA 2.0), `Stalin line - Su-25.JPG` and `(left).JPG` (Anastasiya Lvova, CC BY-SA 3.0), `Сухой Су-25-28-39, Москва - Парк Победы RP340.jpg` (Pavel Adzhigildaev, CC BY-SA 3.0), `Су-25 Курганскийавиамузей.jpg` (Апатинаити, CC BY-SA 3.0), `Sukhoi Su-25, Russia - Air Force AN2325323.jpg` (Gleb Osokin, CC BY-SA 3.0), `Su 25.jpg` (Gorri2, CC BY-SA 3.0), `Su25 taxing.jpg` (Alexander Kopitar, CC BY-SA 4.0).
- Su-27: outline agrees with the photos, gear moved 0.8 m aft. Photos: `RIAT 2018 ... IMGP3375` and `IMGP3418` (orayan82, CC BY 2.0), `Air Tattoo International, RAF Boscombe Down - Su-27 - 130692.jpg` (Andrew Thomas, CC BY-SA 2.0).

Closed by the user on 27 Dec 2026: wing angles, areas and gear dimensions without a published source are marked "≈" and not searched for further.

## Stage 6, group 1

F-15C, F/A-18C, Tornado IDS, Typhoon and MiG-31 are own schematics in metres, nothing traced. Dimensions are in `src/data/aircraft/<id>.json` with sources. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `AIM-9X F-15C 2002.JPEG` (public domain), `McDonnell Douglas F-A-18c Hornet - Swiss Air Force 2 (3735860820).jpg`, `Tornado gr4 za597 kemble arp.jpg` (Adrian Pingstone, public domain), `605745 German Air Force Eurofighter Typhoon lands at Eielson AFB, Alaska , USA (2012).jpg` (public domain) and `MiG-31 Take off.jpg` (Alexander Kopitar, CC BY-SA 4.0).

- F/A-18C and Typhoon: the published span is measured over the wingtip rails or pods, so these are drawn as thin bars at the tips.
- Tornado: the solid wing is at 25 degrees, the dashed one at 67. Length is taken with the nose probe.
- MiG-31: the main wheels stand one behind the other and slightly offset; the height differs between sources (6.15 and 6.456 m).

## Stage 6, group 2

MiG-21bis, F-4E, Mirage IIIE and F-14A are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `Polish Air Force MiG-21 over Dutch Airspace in 1999 2156 018807.jpg` (CC BY-SA 4.0), `Greek phantom 7487 lands arp.jpg` (public domain), `Mirage III MG 1487.jpg` (Rama, CC BY-SA 2.0 fr) and `F-14A Tomcat of VF-126 c1993.jpg` (public domain).

- MiG-21bis: length 14.1 m is without the nose probe (MILAVIA; Wikipedia says 14.7). The probe is drawn shorter than the real one, because no source for the length with it was found.
- F-4E: the outer wing panels are raised 12 degrees and the tailplane droops 23 degrees (Wikipedia).
- F-14A: the solid wing is at 20 degrees, the dashed one at 68.

## Stage 6, group 3

A-10A, Jaguar S, F-111F and Su-34 are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `A10WarthogFront.jpg` (Steelerdon, CC BY 3.0), `Jaguar.sideon.arp.jpg` (public domain), `Jaguar GR1 XX975.jpg` (Kevan Dickin, CC BY 4.0), `F-111A Wing Sweep Sequence.jpg` (public domain) and `Russian Air Force Sukhoi Su-34 Beltyukov-1.jpg` (CC BY-SA 3.0).

- A-10A: the nose gear really stands to the right of the centre line.
- Jaguar: length is taken with the nose probe.
- F-111F: the solid wing is at 16 degrees, the dashed one at 72.5; the intakes are under the wing, so the top view does not show them.
- Su-34: height differs between sources (6.09, 6.2 and 6.5 m).

## Stage 6, group 4

F-22A, F-35A, J-20 and Su-57 are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `F-22 underside.jpeg` (public domain), `Formation of F-35 Aircraft MOD 45157750.jpg` (OGL v1.0), `J-20 formation (cropped).jpg` (emperornie, CC BY-SA 2.0), `Sukhoi T-50 in 2011 (4).jpg` (CC BY-SA 3.0) and `Su-57E at Aero India 2025.jpg` (CC0).

- J-20 and Su-57: there are no official dimensions, so every number is marked approximate.
- Su-57: the length is without the probe that prototypes carried.

## Stage 6, group 5

J-10C, JF-17, Tejas Mk 1, KF-21 and F-2A are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `PLAAF J-10B with PL-12 and PL-8B at ZhuHai Air Show 2018.jpg` (CC0), `JF-17 block 1 front view.jpg` (CC BY-SA 4.0), `Hyakuri F-2.JPG` (CC BY-SA 3.0) and `2024-09-25 KF-21 Boramae 001.jpg` (a scale model, CC BY-SA 4.0).

- J-10C: all numbers are approximate; the masses are those of the J-10A.
- F-2A: sources disagree on the height (4.69, 4.97 and 5.0 m); 4.97 m is drawn. The span includes the wingtip launchers.

## Stage 6, group 6

Me 262A, MiG-15bis, F-86F, MiG-17F and Hunter F.6 are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `MiG-15 RB2.jpg` (CC BY-SA 3.0), `Messerschmitt Me 262A Schwalbe (27789624790).jpg` (CC BY 2.0), `MiG-17 Four-Ship Formation Flight 2024.jpg` (CC BY-SA 4.0) and `Hawker hunter t7 blue diamond in planform arp.jpg` (public domain).

- Me 262A: sources disagree on span (12.48 and 12.6 m) and height (3.5 and 3.84 m); 12.6 and 3.5 m are drawn. The gallery shows the Czechoslovak S-92, because almost all free photos of German aircraft show Nazi symbols.
- F-86F: the F-86F-40 with the longer wing.

## Stage 6, group 7

P-51D, Spitfire Mk Vb, Bf 109G-6, Yak-3 and A6M2 are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `Spitfire mark19 ps853 planform arp.jpg` (public domain) and `Jak-3U.jpg` (CC BY-SA 3.0).

- Tail-wheel aircraft are drawn level, not resting on the tail wheel. The published height is kept as the height of the drawing, so the gear length is approximate. On the P-51D and Spitfire the highest point is a vertical propeller blade, as in the source for the P-51D.
- Yak-3: sources give 2.39 to 2.42 m for the height.
- Bf 109: the gallery shows Swiss and Spanish aircraft, because the free photos of German and Finnish ones show swastikas.

## Stage 6, group 8

F-104G, F-105D, MiG-19S, MiG-23MLD and JA 37 Viggen are own schematics in metres, nothing traced. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `F-105D Wings Museum Colo.JPG` (CC BY-SA 3.0), `NASA F-104.jpg` (CC BY-SA 4.0), `MiG-23 Flogger G.jpg` (public domain) and `SE-DXN SAAB Viggen "Gustav 52" (21366952562).jpg` (CC BY 2.0).

- MiG-19S: the length is without the air data probe, which is drawn as a thin line; its span is given as 9.0 or 9.2 m.
- MiG-23MLD: the dashed line shows the wing fully swept, as on the Su-24M.

## Stage 6, group 9

F/A-18E, AV-8B, F-5E, Mirage F1C and Su-35S are own schematics in metres, nothing traced. The F/A-18E and Su-35S start from our own F/A-18C and Su-34 schematics. The shape was compared by eye with free Commons photos: the ones in the gallery, plus `Four Super Hornets.jpg` (public domain), `Harrier AV-8B banking left, revealing under-fuselage section.jpg` (CC BY 2.0), `F-5 E Tiger II Mexico.jpg` (CC BY-SA 4.0) and `Mirage F1ED (12549140495).jpg` (CC BY-SA 2.0).

- F-5E: sources give 14.45 or 14.69 m for the length; the larger one is drawn.
- Su-35S: 15.3 m is the span in the main source; the other gives 14.7 m, as on the Su-27.
- F-5E and Mirage F1C have no `generation`: the sources used do not state it.

## 3D models (stage 7)

- `src/three/build.ts` holds the generic parts: `bodyGeometry` lofts fuselage sections, `wingGeometry` builds wings and fins from profiles along the span, plus seams, rods and wheels. Everything is in metres: x from the nose back, y up from the ground, z sideways.
- `src/three/assemble.ts` turns parts into a model: materials, landing gear, tail wheels, nozzles, propellers and `both()` for left and right pairs.
- One file per aircraft (`src/three/<id>.ts`) holds only numbers, taken from the same outlines as its drawing. Cross-sections between the views are approximate.
- Aircraft with a variable-sweep wing (Su-24M, F-14A, F-111F, Tornado IDS, MiG-23MLD) are modelled with the wing spread only.
- Intake and nozzle openings are dark inserts: no internal structure is shown.
- `src/three/models.ts` lists the aircraft that have a model. An entry there is enough for the card to show the 3D switch; each model loads as its own file.
- `src/components/Views.tsx` switches between the drawing and 3D, `Model.tsx` shows the scene. Only `Model.tsx` and `src/three/` may import Three.js, so it loads only after "3D" is chosen.
- On touch screens a vertical swipe over the model scrolls the card and a sideways one rotates the aircraft.
- Tests compare the model with the length, span and height in the data and check that every surface faces outwards.
