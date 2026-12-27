import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mirageIIIE: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5 1.5V.3M9.7 1.6V.4M9 1.5L9.65 .8" />
      <circle className="tyre" cx="5" cy="0.27" r="0.27" />
      <circle className="hub" cx="5" cy="0.27" r="0.13" />
      <circle className="tyre" cx="9.7" cy="0.4" r="0.4" />
      <circle className="hub" cx="9.7" cy="0.4" r="0.192" />
      <path className="body" d="M7.6 2.76L9 2.94L12.6 4.36Q12.9 4.5 13.2 4.5H13.75L13.7 4.3L13.6 2.5Z" />
      <path className="panel" d="M13.68 3.9L13.1 3.92L12.8 2.7M12.4 4.24L13.7 4.24" />
      <path className="body dark" d="M14 2.46L15.03 2.36V1.6L14 1.5Z" />
      <path className="hull" d="M.7 1.95Q1.6 2.22 2.6 2.34L3.7 2.5L5.9 2.84Q8 2.94 10 2.82L14 2.54V1.42L11 1.3L6 1.24L3.2 1.4Q1.6 1.6 .7 1.95Z" />
      <path className="panel" d="M2.2 2.3V1.52M3.4 2.44V1.38M7.4 2.88V2.5M9.4 2.84V1.28M11.6 2.7V1.32M13.2 2.6V1.4" />
      <path className="glass" d="M3.55 2.46Q4 2.9 4.7 3.04Q5.4 3.04 6 2.84L5.6 2.6L3.8 2.4Z" />
      <path className="panel" d="M4.25 2.88L4.4 2.5" />
      <path className="body" d="M5.1 2.56Q4.9 2 5.1 1.44L7 1.34L10.4 1.4L9 2.4L7 2.62Z" />
      <path className="intake" d="M5.1 2.56Q4.9 2 5.1 1.44L5.36 1.43Q5.16 2 5.36 2.57Z" />
      <path className="body" d="M6.6 1.62Q9.4 1.78 13 1.58L12.9 1.5L9.4 1.46Z" />
      <path className="probe" d="M0 1.95H.7" />
    </g>
  ),
  top: (
    <>
      <path className="body dark" d="M14 -.56V.56L15.03 .46V-.46Z" />
      <Mirror axis="y">
        <path className="body" d="M6.4 .6L12.25 4L12.4 4.11H12.75L13.05 .5V0H6.4Z" />
        <path className="panel" d="M12.45 .6L12.25 3.95M12.3 2.2H12.9M7 .7L12.4 3.98" />
        <path className="hull" d="M5.1 0V1.02L7 1.08L9.4 .9L11.6 .74L13.2 .7V0Z" />
        <path className="intake" d="M5.1 .62V1.02L5.36 1.03V.62Z" />
        <path className="panel" d="M7.4 .4V1.04M9.4 .4V.88M11.6 .3V.72" />
      </Mirror>
      <path className="hull" d="M.7 0Q1.6 -.32 2.6 -.44Q4 -.62 6 -.62Q9 -.54 11 -.6L14 -.62V.62L11 .6Q9 .54 6 .62Q4 .62 2.6 .44Q1.6 .32 .7 0Z" />
      <path className="body" d="M7.6 0L9 .1L13.2 .06H13.75V-.06H13.2L9 -.1Z" />
      <path className="glass" d="M3.55 0Q3.8 .34 4.6 .42Q5.4 .38 6 0Q5.4 -.38 4.6 -.42Q3.8 -.34 3.55 0Z" />
      <path className="panel" d="M4.4 -.41Q4.2 0 4.4 .41M2.2 -.38V.38" />
      <path className="probe" d="M0 0H.7" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.1 2.7L-.03 4.5H.03L.1 2.7Z" />
      <path className="gear" d="M0 1.3V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.3 1.6L1.55 .5" />
        <path className="tyre" d="M1.46 .05Q1.57 -.04 1.68 .05V.75Q1.57 .84 1.46 .75Z" />
        <path className="body" d="M.8 1.7L4.11 1.56V1.51L.8 1.5Z" />
        <path className="body" d="M.4 2.56Q1.04 2.5 1.06 1.98Q1.04 1.46 .4 1.4Z" />
        <path className="intake" d="M.56 2.42Q.93 2.34 .94 1.98Q.93 1.62 .56 1.54Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.5Q0 .58 -.09 .5Z" />
      <path className="hull" d="M0 1.24Q.58 1.28 .62 1.95Q.6 2.5 .4 2.68Q.24 2.9 0 2.9Q-.24 2.9 -.4 2.68Q-.6 2.5 -.62 1.95Q-.58 1.28 0 1.24Z" />
      <circle className="body" cy="1.95" r=".42" />
      <path className="glass" d="M-.4 2.6Q-.4 3.05 0 3.05Q.4 3.05 .4 2.6Q0 2.46 -.4 2.6Z" />
    </g>
  ),
}
