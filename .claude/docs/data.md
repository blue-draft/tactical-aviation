# Aircraft data

One JSON file per aircraft in `src/data/aircraft/<id>.json` (added in step 2.4), checked by `src/data/schema.ts`.

- Units: metres, kilograms, km/h. The record describes the exact variant that is drawn.
- `length` excludes the nose probe when references give both lengths; the longer one goes to `lengthWithProbe`.
- `span` is the spread wing; `spanSwept` only for variable-sweep wings.
- `service` covers the type in any country, `to: null` means still in service.
- A value without a confirming source is approximate: list its field in `approximate`, the site shows "≈".
- `ukraine` is only a public source that the type is in service. The schema rejects any other field.
- `drawing.origin` is `own` (nothing traced) or `adapted` with title, author, URL, license, review date and changes.
- `countries` uses ISO 3166-1 alpha-2 codes at the time of creation, `SU` for the USSR.
