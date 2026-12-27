# Aircraft data

One JSON file per aircraft in `src/data/aircraft/<id>.json`, checked by `src/data/schema.ts` and loaded by `src/data/index.ts`.

- Units: metres, kilograms, km/h. The record describes the exact variant that is drawn.
- `length` excludes the nose probe when references give both lengths; the longer one goes to `lengthWithProbe`.
- `span` is the spread wing; `spanSwept` only for variable-sweep wings.
- `service` covers the type in any country, `to: null` means still in service.
- A value without a confirming source is approximate: list its field in `approximate`, the site shows "≈".
- `ukraine` is only a public source that the type is in service. The schema rejects any other field.
- `drawing.origin` is `own` (nothing traced) or `adapted` with title, author, URL, license, review date and changes.
- `countries` uses ISO 3166-1 alpha-2 codes at the time of creation, `SU` for the USSR.
- `firstFlight` is the first flight of the type, prototypes included; it matches `service`, which also covers the type. `maxSpeed` is the best speed at any altitude.
- When sources disagree noticeably, pick the value that fits the drawn variant, mark it approximate and put the other values in the source `note`.
- Choices made on 27 Dec 2026: Su-24M speed 1654 km/h (others give 2320 and 2560); Su-27 mass is for the Su-27S; F-16A span 10.0 m from the Pima museum, while the drawing gives 9.84 m.
- Ukraine, checked 27 Dec 2026: F-16, Mirage 2000 (the 2000-5F, not the drawn 2000C), MiG-29, Su-24, Su-25 and Su-27 are in service. Gripen deliveries are expected in early 2027 and Rafale has no firm contract, so neither is marked; check again before publishing.
