import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const me262a: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2 1.3V.35M5.7 1.2V.4" />
      <circle className="tyre" cx="2" cy="0.33" r="0.33" />
      <circle className="hub" cx="2" cy="0.33" r="0.158" />
      <circle className="tyre" cx="5.7" cy="0.42" r="0.42" />
      <circle className="hub" cx="5.7" cy="0.42" r="0.202" />
      <path className="hull" d="M0 1.62Q.3 1.94 1.2 2.08L3.8 2.3L6.8 2.3L9 2.04L10.3 1.86L10.1 1.6L8 1.3L5 1.06L2 1.1Q.4 1.24 0 1.62Z" />
      <path className="panel" d="M1.9 2.16V1.1M3.4 2.28V1.08M7.4 2.24V1.22M8.8 2.06V1.42" />
      <path className="body" d="M8.3 2.1L9.1 2.4L9.7 3.4L9.85 3.5H10.15Q10.5 3.4 10.6 3L10.55 2.6L10.25 1.86Z" />
      <path className="panel" d="M10 3.46L9.85 2" />
      <path className="body" d="M8.9 2.3L10 2.36L10.1 2.26L9 2.2Z" />
      <path className="glass" d="M3.9 2.28Q4.4 2.74 4.9 2.8Q5.6 2.8 6.3 2.3Z" />
      <path className="panel" d="M4.5 2.68V2.3M5.4 2.78V2.3" />
      <path className="body" d="M4 1.36Q5 1.54 6.5 1.38Q5 1.24 4 1.36Z" />
      <path className="body" d="M2.9 1.3Q3 1.64 3.6 1.72H5.8L6.9 1.42V1.1L5.8 .84H3.6Q3 .92 2.9 1.3Z" />
      <path className="panel" d="M3.5 1.7V.86M5.8 1.72V.84" />
      <path className="body dark" d="M6.5 1.53L6.9 1.42V1.1L6.5 1Z" />
      <path className="intake" d="M2.9 1.3Q2.96 1.5 3.1 1.6V1Q2.96 1.1 2.9 1.3Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M3.9 .5L4.1 1L5.9 5.9Q6 6.3 6.3 6.3H6.6Q6.9 6.2 6.9 5.8L6.6 .5Z" />
        <path className="panel" d="M4.5 1.6L6 5.8M6.1 .8L6.6 5.9M6.35 3.4H6.75" />
        <path className="body dark" d="M6.5 1.84V2.56L6.9 2.44V1.96Z" />
        <path className="body" d="M2.9 1.84Q2.94 1.76 3.6 1.72H5.8L6.5 1.86V2.54L5.8 2.68H3.6Q2.94 2.64 2.9 2.56Z" />
        <path className="intake" d="M2.9 1.84V2.56L3.08 2.6V1.8Z" />
        <path className="panel" d="M3.5 1.73V2.67M5.8 1.72V2.68" />
        <path className="body" d="M8.9 .2L9.4 1.8Q9.5 1.96 9.7 1.96H9.95Q10.1 1.9 10.1 1.7L10 .14Z" />
        <path className="panel" d="M9.65 .2L9.85 1.9" />
      </Mirror>
      <path className="hull" d="M0 0Q.2 -.28 1.2 -.44L3.6 -.66L6 -.64L8.6 -.34L10.4 -.05V.05L8.6 .34L6 .64L3.6 .66L1.2 .44Q.2 .28 0 0Z" />
      <path className="glass" d="M3.9 0Q4 .3 4.8 .34Q5.7 .3 6.3 0Q5.7 -.3 4.8 -.34Q4 -.3 3.9 0Z" />
      <path className="panel" d="M1.9 -.52V.52M7.4 -.48V.48M4.5 -.32V.32M5.4 -.32V.32" />
      <path className="body" d="M8.3 0L9.1 -.05H10.4L10.6 0L10.4 .05H9.1Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.2 1.3V.5" />
        <path className="tyre" d="M1.08 .05Q1.2 -.04 1.32 .05V.79Q1.2 .88 1.08 .79Z" />
        <path className="body" d="M.4 1.5L6.3 1.96V1.88L.4 1.2Z" />
        <path className="body" d="M2.2 .84Q2.64 .86 2.66 1.28Q2.64 1.7 2.2 1.72Q1.76 1.7 1.74 1.28Q1.76 .86 2.2 .84Z" />
        <path className="intake" d="M2.2 .96Q2.52 .98 2.54 1.28Q2.52 1.58 2.2 1.6Q1.88 1.58 1.86 1.28Q1.88 .98 2.2 .96Z" />
        <path className="hub" d="M2.2 1.16Q2.32 1.17 2.33 1.28Q2.32 1.39 2.2 1.4Q2.08 1.39 2.07 1.28Q2.08 1.17 2.2 1.16Z" />
        <path className="body" d="M.04 2.36L1.96 2.38V2.3L.04 2.26Z" />
      </Mirror>
      <path className="tyre" d="M-.1 .04Q0 -.04 .1 .04V.62Q0 .7 -.1 .62Z" />
      <path className="body" d="M-.05 2.2L-.03 3.5H.03L.05 2.2Z" />
      <path className="hull" d="M0 1.06Q.5 1.06 .66 1.3Q.6 1.9 .34 2.2Q0 2.4 -.34 2.2Q-.6 1.9 -.66 1.3Q-.5 1.06 0 1.06Z" />
      <path className="glass" d="M-.32 2.2Q-.24 2.8 0 2.8Q.24 2.8 .32 2.2Q0 2.36 -.32 2.2Z" />
    </g>
  ),
}
