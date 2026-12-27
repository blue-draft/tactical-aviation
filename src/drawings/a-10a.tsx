import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const a10A: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M3.8 1.4V.3M8.4 1.5V.45M7.7 1.5L8.3 .8" />
      <circle className="tyre" cx="3.8" cy="0.32" r="0.32" />
      <circle className="hub" cx="3.8" cy="0.32" r="0.154" />
      <circle className="tyre" cx="8.4" cy="0.46" r="0.46" />
      <circle className="hub" cx="8.4" cy="0.46" r="0.221" />
      <path className="hull" d="M.45 1.62Q.5 2.2 1.4 2.5L2.7 2.74L6 2.86Q9 2.88 11.4 2.68L15.6 2.42L15.9 2.2L15.4 1.98L11 1.36Q8 1.18 5 1.22L1.6 1.26Q.6 1.3 .45 1.62Z" />
      <path className="body dark" d="M0 1.5H1.1V1.68H0Z" />
      <path className="glass" d="M2.4 2.66Q3 3.26 3.8 3.36Q5 3.4 6 2.86L5.6 2.66L2.6 2.58Z" />
      <path className="panel" d="M3.1 3.14L3.3 2.64M1.5 2.5V1.28M2.4 2.66V1.26M6.9 2.86V1.22M10.2 2.76V1.28M12.8 2.6V1.62" />
      <path className="body" d="M6.1 1.72Q6.5 2.04 7.6 2.06L9.3 1.8L9.2 1.66L7 1.58Z" />
      <path className="body" d="M5.5 1.4Q5.7 1.7 6.4 1.72L9.3 1.7L9.9 1.46L9 1.12H6.2Q5.6 1.18 5.5 1.4Z" />
      <path className="body" d="M8.9 2.16Q8.8 2.9 9 3.62Q9.8 3.76 10.6 3.64L12 3.3L12.1 2.6L10.8 2.22Z" />
      <path className="intake" d="M8.9 2.16Q8.8 2.9 9 3.62L9.24 3.65Q9.04 2.9 9.14 2.17Z" />
      <path className="body dark" d="M12 3.3L12.5 3.16V2.74L12.1 2.6Z" />
      <path className="panel" d="M10.4 3.66V2.2" />
      <path className="body" d="M14 2.36L16.1 2.42L16.05 2.26L14.2 2.22Z" />
      <path className="body" d="M14.2 2L14.75 4.3Q14.8 4.47 15 4.47H16L16.26 4.2L16.2 2L15.9 1.8H14.4Z" />
      <path className="panel" d="M15.6 1.8L15.65 4.45" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M6.1 0V2.9L6.75 8.4Q6.85 8.765 7.3 8.765H8.6L8.9 8.6L9.3 2.9V0Z" />
        <path className="panel" d="M6.1 2.9H9.3M8.55 .8V2.9L8.35 8.7M8.45 5.6H9.1" />
        <path className="body" d="M5.5 2.65Q5.6 2.4 6.2 2.36H9.2L9.9 2.65L9.2 2.94H6.2Q5.6 2.9 5.5 2.65Z" />
        <path className="body" d="M14 .3L14.2 2.75H16.1V.2Z" />
      </Mirror>
      <path className="hull" d="M.45 0Q.5 -.38 1.4 -.52Q3 -.66 5 -.66Q8.6 -.64 11.4 -.46L15.6 -.16L15.9 0L15.6 .16L11.4 .46Q8.6 .64 5 .66Q3 .66 1.4 .52Q.5 .38 .45 0Z" />
      <path className="body dark" d="M0 -.09H.5V.09H0Z" />
      <path className="glass" d="M2.4 0Q2.7 .4 3.6 .46Q5 .42 6 0Q5 -.42 3.6 -.46Q2.7 -.4 2.4 0Z" />
      <path className="panel" d="M3.25 -.45Q3.05 0 3.25 .45M1.5 -.53V.53M6.9 -.64V.64M12.8 -.36V.36" />
      <Mirror axis="y">
        <path className="body" d="M9 .72Q8.9 1.35 9 1.98L10.6 2L12 1.72V1L10.6 .7Z" />
        <path className="intake" d="M9 .72Q8.9 1.35 9 1.98H9.22Q9.12 1.35 9.22 .72Z" />
        <path className="body dark" d="M12 1.68L12.5 1.56V1.16L12 1.04Z" />
        <path className="body" d="M14.2 2.7H16.26V2.88H14.2Z" />
      </Mirror>
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M.33 1.3V.3" />
      <Mirror axis="x">
        <path className="gear" d="M2.65 1.2V.5" />
        <path className="tyre" d="M2.48 .05Q2.65 -.04 2.82 .05V.87Q2.65 .96 2.48 .87Z" />
        <path className="body" d="M.5 1.84L2.9 1.84L8.765 2.5V2.44L2.9 1.62H.5Z" />
        <path className="body" d="M2.3 1.42Q2.3 1.12 2.65 1.12Q3 1.12 3 1.42Q3 1.72 2.65 1.72Q2.3 1.72 2.3 1.42Z" />
        <path className="body" d="M.2 2.4H2.72V2.28H.2Z" />
        <path className="body" d="M2.7 1.8H2.88V4.47H2.76Z" />
        <path className="body" d="M.58 2.9Q.58 2.13 1.35 2.13Q2.12 2.13 2.12 2.9Q2.12 3.67 1.35 3.67Q.58 3.67 .58 2.9Z" />
        <path className="intake" d="M.74 2.9Q.74 2.29 1.35 2.29Q1.96 2.29 1.96 2.9Q1.96 3.51 1.35 3.51Q.74 3.51 .74 2.9Z" />
      </Mirror>
      <path className="tyre" d="M.22 .04Q.33 -.04 .44 .04V.6Q.33 .68 .22 .6Z" />
      <path className="hull" d="M0 1.2Q.54 1.22 .66 1.7Q.72 2.4 .5 2.68Q.3 2.86 0 2.86Q-.3 2.86 -.5 2.68Q-.72 2.4 -.66 1.7Q-.54 1.22 0 1.2Z" />
      <path className="glass" d="M-.46 2.64Q-.46 3.37 0 3.37Q.46 3.37 .46 2.64Q0 2.5 -.46 2.64Z" />
      <circle className="body" cy="1.6" r=".13" />
    </g>
  ),
}
