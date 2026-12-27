import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f4E: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.9 1.5V.3M11.1 1.5V.45M10.2 1.4L11 .9" />
      <circle className="tyre" cx="4.9" cy="0.28" r="0.28" />
      <circle className="hub" cx="4.9" cy="0.28" r="0.134" />
      <circle className="tyre" cx="11.1" cy="0.42" r="0.42" />
      <circle className="hub" cx="11.1" cy="0.42" r="0.202" />
      <path className="body" d="M12.6 2.92L14.4 3.24L17.1 4.85Q17.4 5.02 17.7 5.02H18.75L18.7 4.8L18.5 2.8Z" />
      <path className="panel" d="M18.55 3.7L17.75 3.72L17.5 2.95M17 4.72L18.7 4.72" />
      <path className="body dark" d="M13.9 2.2L15.5 2V1.3L13.9 1.16Z" />
      <path className="panel" d="M14.7 2.1V1.22" />
      <path className="hull" d="M0 1.78Q.8 2.16 2.2 2.36L3.5 2.56L7.8 3.06Q10.4 3.14 12.8 2.98L18.5 2.96L18.9 2.8L18.5 2.6L15.8 2.2L14 2.24V1.14L11 1.06L6.2 1.08L3.4 1.16Q1.2 1.24 0 1.78Z" />
      <path className="panel" d="M1.7 2.26V1.24M3.2 2.5V1.18M8.8 3.06V2.6M10.8 3.08V1.06M13 2.96V1.12M16.2 2.94V2.28" />
      <path className="glass" d="M3.4 2.54Q4.1 2.98 4.9 3.16Q6.3 3.3 7.9 3.07L7.4 2.86L3.6 2.46Z" />
      <path className="panel" d="M4.3 2.92L4.5 2.58M5.7 3.2V2.7" />
      <path className="body" d="M5.5 2.82L5.9 1.3L8 1.14L14 1.18V2.14L11 2.6L8 2.86Z" />
      <path className="intake" d="M5.5 2.82L5.9 1.3L6.2 1.28L5.8 2.83Z" />
      <path className="panel" d="M7.4 2.86V1.18M10 2.7V1.1M12.4 2.38V1.12" />
      <path className="body" d="M7.1 1.42Q10 1.6 13.4 1.5L13.7 1.72L12.6 1.74L11 1.52L7.4 1.36Z" />
      <path className="body" d="M15.7 2.32L18.3 1.66H19.2L18.7 2.3Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M13.9 .12V1.02L15.5 .88V.2Z" />
        <path className="body" d="M6.8 1.2L10.5 4L10.25 4.05L12.5 5.8L12.75 5.885H13.55L13.7 5.7L12.75 1.1V0H6.8Z" />
        <path className="panel" d="M10.5 4L13.3 4.05M12 1.2L12.4 3.95M11.9 2.6H12.95" />
        <path className="body" d="M15.6 .3L18.35 2.72H19.15L19.2 2.55L18.2 .15Z" />
        <path className="hull" d="M5.5 .78V1.3L7.4 1.44L11 1.42L14 1.12V0H5.5Z" />
        <path className="intake" d="M5.5 .82V1.3L5.8 1.32V.82Z" />
        <path className="panel" d="M7.4 .6V1.42M10 .4V1.42M12.4 .3V1.28M8 .7H13.8" />
      </Mirror>
      <path className="hull" d="M0 0Q.8 -.42 2.2 -.6Q4 -.76 6 -.74Q9 -.66 12 -.44L16 -.26L18.6 -.16L18.9 0L18.6 .16L16 .26L12 .44Q9 .66 6 .74Q4 .76 2.2 .6Q.8 .42 0 0Z" />
      <path className="body" d="M12.6 0L14.4 .1L17.6 .08H18.75V-.08H17.6L14.4 -.1Z" />
      <path className="glass" d="M3.4 0Q3.7 .36 4.7 .46Q6.4 .46 7.9 0Q6.4 -.46 4.7 -.46Q3.7 -.36 3.4 0Z" />
      <path className="panel" d="M4.5 -.44Q4.25 0 4.5 .44M5.7 -.46V.46M1.7 -.54V.54" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.12 2.9L-.04 5.02H.04L.12 2.9Z" />
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M2.3 1.5L2.7 .5" />
        <path className="tyre" d="M2.6 .05Q2.72 -.04 2.84 .05V.79Q2.72 .88 2.6 .79Z" />
        <path className="body" d="M.2 2.38L2.72 1.34V1.28L.2 2.16Z" />
        <path className="body" d="M.9 1.56L4 1.56L5.885 1.98V1.93L4 1.42L.9 1.34Z" />
        <path className="body" d="M.6 2.8H1.14Q1.4 2.72 1.42 2.4L1.4 1.5Q1.36 1.18 1.05 1.14H.6Z" />
        <path className="intake" d="M.84 2.68H1.08Q1.28 2.6 1.29 2.36L1.27 1.56Q1.24 1.32 1.02 1.28H.84Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.06 .04Q.14 -.04 .22 .04V.52Q.14 .6 .06 .52Z" />
      </Mirror>
      <path className="hull" d="M0 1.06Q.62 1.1 .76 1.7Q.8 2.3 .56 2.74Q.3 3.08 0 3.08Q-.3 3.08 -.56 2.74Q-.8 2.3 -.76 1.7Q-.62 1.1 0 1.06Z" />
      <circle className="body" cy="1.78" r=".5" />
      <path className="glass" d="M-.46 2.7Q-.46 3.22 0 3.22Q.46 3.22 .46 2.7Q0 2.54 -.46 2.7Z" />
    </g>
  ),
}
