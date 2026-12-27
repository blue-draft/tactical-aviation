import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const j10c: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M6.6 1.3V.35M11 1.5V.42M10.3 1.5L10.9 .9" />
      <circle className="tyre" cx="6.6" cy="0.32" r="0.32" />
      <circle className="hub" cx="6.6" cy="0.32" r="0.154" />
      <circle className="tyre" cx="11" cy="0.42" r="0.42" />
      <circle className="hub" cx="11" cy="0.42" r="0.202" />
      <path className="body" d="M10.4 3.16L12 3.42L14.6 5.7H16L16.3 5.4L15.5 3.02L15 2.7Z" />
      <path className="panel" d="M15.6 5.3L14.7 3.1" />
      <path className="body" d="M13.2 1.75L14 1.05H15.2L15.7 1.8Z" />
      <path className="body dark" d="M15.6 2.95L16.9 2.76V1.96L15.6 1.76Z" />
      <path className="hull" d="M0 2.3Q1.4 2.62 3 2.86L3.8 2.96L6.8 3.44Q9.4 3.42 12 3.2L15.6 2.96V1.76L13 1.56L6.4 1.6L3.4 1.9Q1.4 2.1 0 2.3Z" />
      <path className="panel" d="M0 2.3L5 2.4M2.8 2.84V1.96M8.6 3.42V1.6M11.4 3.24V1.56M13.8 3.08V1.64" />
      <path className="glass" d="M3.7 2.94Q4.5 3.52 5.4 3.66Q6.4 3.66 7.2 3.42L6.6 3.16L4 2.86Z" />
      <path className="body" d="M5.4 1.96L6 1.2Q8 1.14 10 1.4L11.6 1.62L6.4 2.02Z" />
      <path className="intake" d="M5.4 1.96L6 1.2L6.3 1.18L5.76 1.98Z" />
      <path className="body" d="M5.6 2.78L7.4 3.02H8.1L7.9 2.8Z" />
      <path className="body" d="M7.4 2.3Q11 2.46 14.9 2.28L15 2.16L11 2.16Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M7.2 .8L12.9 4.9H14L14.3 4.6L14.9 .8Z" />
        <path className="panel" d="M8 1.1L12.8 4.65M13.9 .9L13.4 4.8M13.6 2.8H14.6" />
        <path className="body" d="M5.3 .74L7.3 2.66H8L8.3 2.4L7.7 .8Z" />
        <path className="body" d="M13.2 .72L14 1.16H15.2L15.7 .8Z" />
      </Mirror>
      <path className="body dark" d="M15.6 -.62V.62L16.9 .48V-.48Z" />
      <path className="hull" d="M0 0L1.6 -.36L3.4 -.62L5.6 -.78L9 -.86L13 -.82L15.6 -.64V.64L13 .82L9 .86L5.6 .78L3.4 .62L1.6 .36Z" />
      <path className="glass" d="M3.7 0Q4 .38 5 .45Q6.4 .4 7.2 0Q6.4 -.4 5 -.45Q4 -.38 3.7 0Z" />
      <path className="panel" d="M2.8 -.54V.54M8.6 -.86V.86M11.4 -.84V.84" />
      <path className="body" d="M10.4 0L12.4 -.08H15.8L16.3 0L15.8 .08H12.4Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.7 1.5L1.36 .5" />
        <path className="tyre" d="M1.2 .05Q1.34 -.04 1.48 .05V.79Q1.34 .88 1.2 .79Z" />
        <path className="body" d="M.6 1.8L1.12 1.05H1.2L.8 1.86Z" />
        <path className="body" d="M.7 2.84L2.66 3.06V3L.74 2.7Z" />
        <path className="body" d="M.7 2.38L4.9 2.2V2.14L.7 2.14Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.03 .04Q.11 -.04 .19 .04V.6Q.11 .68 .03 .6Z" />
      </Mirror>
      <path className="body" d="M-.07 3.3L-.03 5.7H.03L.07 3.3Z" />
      <path className="body" d="M-.76 1.98L-.62 1.3Q0 1.06 .62 1.3L.76 1.98Z" />
      <path className="intake" d="M-.6 1.86L-.48 1.38Q0 1.2 .48 1.38L.6 1.86Z" />
      <path className="hull" d="M0 1.82Q.6 1.84 .8 2.4Q.76 3.1 .42 3.34Q0 3.5 -.42 3.34Q-.76 3.1 -.8 2.4Q-.6 1.84 0 1.82Z" />
      <path className="glass" d="M-.45 3.06Q-.42 3.66 0 3.66Q.42 3.66 .45 3.06Q0 2.92 -.45 3.06Z" />
    </g>
  ),
}
