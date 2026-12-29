# Aircraft data

One JSON file per aircraft in `src/data/aircraft/<id>.json`, loaded by `src/data/index.ts` and checked against `src/data/schema.ts` in `src/data/index.test.ts` only, so that Zod stays out of the page. Run `npm test` after every data change. The page may import only types from `schema.ts`.

- Units: metres, kilograms, km/h. The record describes the exact variant that is drawn.
- `length` excludes the nose probe when references give both lengths; the longer one goes to `lengthWithProbe`.
- `span` is the spread wing; `spanSwept` only for variable-sweep wings.
- `service` covers the type in any country, `to: null` means still in service. `neutralService: true` replaces "захищає небо" with "Служба"; use it for aircraft of Nazi Germany and Imperial Japan (approved by the user).
- A value without a confirming source is approximate: list its field in `approximate`, the site shows "≈".
- `ukraine` is only the year the type entered Ukrainian service and a public source (year added at the user's request). Soviet types: 1992, when the Ukrainian Air Force was established. The timeline says "захищає небо з" with `service.from`, the year of the main operator. The schema rejects any other field.
- `drawing.origin` is `own` (nothing traced) or `adapted` with title, author, URL, license, review date and changes.
- `countries` uses ISO 3166-1 alpha-2 codes at the time of creation, `SU` for the USSR.
- `firstFlight` is the first flight of the type, prototypes included; it matches `service`, which also covers the type. `maxSpeed` is the best speed at any altitude.
- When sources disagree noticeably, pick the value that fits the drawn variant, mark it approximate and put the other values in the source `note`.
- Choices made on 27 Dec 2026: Su-24M speed 1654 km/h (others give 2320 and 2560); Su-27 mass is for the Su-27S; F-16A span 10.0 m from the Pima museum, while the drawing gives 9.84 m.
- Ukraine, checked 27 Dec 2026: F-16, Mirage 2000 (the 2000-5F, not the drawn 2000C), MiG-29, Su-24, Su-25 and Su-27 are in service. Gripen deliveries are expected in early 2027 and Rafale has no firm contract, so neither is marked; check again before publishing.
- `operators`: up to three main current operators as country codes, shown on the timeline as a separate line (user's request). Ukraine has its own field. For Soviet types "захищає небо" names no country, so that the line never says it about Russia.
- Su-27 operators leave out China: it moved to its own J-11 family, and Wikipedia lists only 32 two-seat Su-27UBK there (2022). The J-11 could be its own record in stage 6.
- `history`: main events, one per year, in order; it must include the years of `firstFlight`, `service.from` and `ukraine.from`. General public facts only, no course of current operations. Facts were checked against the Wikipedia article of each type on 27 Dec 2026.
- `history` may include the year a type in Ukrainian service was first publicly shown with a Western weapon (user's request, checked 27 Dec 2026): JDAM-ER on MiG-29 and Su-27 in 2023, AASM Hammer on MiG-29 in 2024 and Mirage 2000-5F in 2026, Storm Shadow on Su-24 in 2023. Each has its article in `sources`. The first Storm Shadow photo shows a Su-24MR.
- `variants`: main variants, exactly one marked `drawn`. Taken from the Wikipedia article of each type.
- `ukraineOrders`: announced deliveries that have not arrived (user's request, checked 27 Dec 2026). Gripen: 16 C/D as Swedish aid, early 2027; 16 E, contract signed 30 June 2026, 2029-2030. Rafale: 16 F4 agreed 13 July 2026, 2028-2029, but Dassault said on 23 July that no contract was signed, and a 5 December review (Lima Groupe) still lists none. These types get the `ukraine` mark only when they enter service. Recheck before publishing and update the date in `ordersNote`.
- `operators`: current operators only. Recheck the F-14 in Iran before publishing (strikes of 2025 and 2026).
- `photos`: one or two free photos per type, approved by the user on 27 and 28 Dec 2026 (the first eight aircraft and groups 1 to 9 of stage 6; photos of each new group need approval too). Licenses were read on each Commons file page at that time. Files are 960 px copies with metadata removed. Captions name no Ukrainian air bases. A test keeps the folder and the records in step.
