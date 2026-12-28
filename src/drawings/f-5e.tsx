import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f5E: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M3.9 1.1V.3M8.6 1.3V.35" />
      <circle className="tyre" cx="3.9" cy="0.26" r="0.26" />
      <circle className="hub" cx="3.9" cy="0.26" r="0.125" />
      <circle className="tyre" cx="8.6" cy="0.33" r="0.33" />
      <circle className="hub" cx="8.6" cy="0.33" r="0.158" />
      <path className="body" d="M9.4 2.26L10.8 2.5L12.3 4.08H13.5L13.6 3.8L13.2 1.8Z" />
      <path className="panel" d="M13.3 3.7L12.6 2.1" />
      <path className="body dark" d="M13.3 1.86L14.3 1.74V1.22L13.3 1.06Z" />
      <path className="hull" d="M0 1.46Q1 1.66 2.2 1.84L3.4 2.04L6.2 2.46Q8.4 2.46 10.4 2.2L13.5 1.88V1.06L10 .86L5 .86L2 1.08Q1 1.22 0 1.46Z" />
      <path className="panel" d="M0 1.46L4 1.5M1.8 1.78V1.11M7.6 2.44V.86M10 2.25V.86M12 2.04V.98" />
      <path className="glass" d="M3.5 2.06Q4.3 2.62 5 2.74Q5.9 2.74 6.6 2.46L5.9 2.24L3.7 1.96Z" />
      <path className="panel" d="M4.4 2.6L4.5 2.12" />
      <path className="body" d="M5.9 2L6 1.24L7 1.1L11.5 1.14L12.2 1.5L10 1.9L7 2.08Z" />
      <path className="intake" d="M5.9 2L6 1.24L6.26 1.2L6.18 2.02Z" />
      <path className="body" d="M5.2 1.36Q8 1.46 10.4 1.3L10.5 1.2L8 1.2Z" />
      <path className="body" d="M8.2 1.33H10.9V1.18H8.2Z" />
      <path className="body" d="M11.5 1.16L13.8 1.18H14.69L14.4 1.06L12.6 1.02Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M7.2 .8L9 3.94H10.2L10.5 .8Z" />
        <path className="body" d="M8.2 3.94H10.9V4.065H8.2Z" />
        <path className="panel" d="M7.8 1L9.4 3.9M9.8 .9L9.7 3.9M9.8 2.4H10.3" />
        <path className="body" d="M5.2 .5L6.6 1.16L7.6 1.5V.5Z" />
        <path className="body" d="M5.9 .5V.94L6.5 1L9 .92L11.5 .8V.5Z" />
        <path className="intake" d="M5.9 .5V.94L6.18 .97V.5Z" />
        <path className="body" d="M11.5 .5L13.5 2.15H14.4L14.69 1.95L14 .5Z" />
        <path className="panel" d="M13.3 .6L14.1 2.1" />
        <path className="body dark" d="M13.3 .06V.62L14.3 .5V.12Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1 -.22 2.2 -.36L4 -.5L6 -.6L8.8 -.56L11.5 -.68L13.5 -.62V.62L11.5 .68L8.8 .56L6 .6L4 .5L2.2 .36Q1 .22 0 0Z" />
      <path className="glass" d="M3.5 0Q3.8 .34 4.8 .4Q6 .36 6.6 0Q6 -.36 4.8 -.4Q3.8 -.34 3.5 0Z" />
      <path className="panel" d="M1.8 -.32V.32M7.6 -.58V.58M10 -.61V.61M12 -.66V.66" />
      <path className="body" d="M9.4 0L10.8 -.06H13.2L13.6 0L13.2 .06H10.8Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.3 1.3L1.7 .5" />
        <path className="tyre" d="M1.6 .05Q1.7 -.04 1.8 .05V.61Q1.7 .7 1.6 .61Z" />
        <path className="body" d="M.7 1.42L3.94 1.3V1.24L.7 1.2Z" />
        <path className="body" d="M3.94 1.18H4.065V1.33H3.94Z" />
        <path className="body" d="M.5 1.18L2.15 1.12V1.06L.5 1.04Z" />
        <path className="body" d="M.4 2.08H.86L.98 1.6L.88 1.1H.5Z" />
        <path className="intake" d="M.52 1.96H.8L.88 1.6L.8 1.22H.6Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.48Q0 .56 -.09 .48Z" />
      <path className="body" d="M-.05 2.4L-.03 4.08H.03L.05 2.4Z" />
      <path className="hull" d="M0 .86Q.52 .88 .62 1.5Q.58 2.2 .3 2.46H-.3Q-.58 2.2 -.62 1.5Q-.52 .88 0 .86Z" />
      <path className="glass" d="M-.4 2.2Q-.36 2.74 0 2.74Q.36 2.74 .4 2.2Q0 2.06 -.4 2.2Z" />
    </g>
  ),
}
