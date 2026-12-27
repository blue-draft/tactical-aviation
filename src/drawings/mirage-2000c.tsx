import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mirage2000C: Drawing = {
  side: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M4.1 1.5V.2M4.65 1.45L4.15 .6M9.1 1.35V.37M8.55 1.35L9.05 .65" />
        <circle className="tyre" cx="4.1" cy="0.2" r="0.2" />
        <circle className="hub" cx="4.1" cy="0.2" r="0.096" />
        <circle className="tyre" cx="9.1" cy="0.37" r="0.37" />
        <circle className="hub" cx="9.1" cy="0.37" r=".178" />
        <path className="body" d="M8.9 2.74Q9.7 2.8 10.2 3.12L12.35 4.42L12.4 4.55L13.05 5.12Q13.15 5.2 13.3 5.2H13.95L13.6 2.6Z" />
        <path className="panel" d="M13.4 4.9L12.7 2.8M12.4 4.55L13.84 4.4" />
        <path className="body dark" d="M13.2 2.5L14.36 2.36V1.6L13.2 1.46Z" />
        <path className="panel" d="M13.75 2.43L13.75 1.53" />
        <path className="hull" d="M.65 1.82Q1.5 2.12 2.9 2.36L5.3 2.79Q7 2.83 9 2.77L12.6 2.62L13.35 2.5V1.45L12 1.3Q9 1.14 6.6 1.17Q5.8 1.2 5.35 1.36L3.4 1.45Q1.6 1.55 .65 1.82Z" />
        <path className="body" d="M11.4 2.72Q12.9 2.94 14 2.8V2.6L11.8 2.6Z" />
        <path className="glass" d="M2.9 2.36Q3.4 2.8 4 2.95Q4.6 3.02 5.3 2.79L4.8 2.52L3.15 2.3Z" />
        <path className="panel" d="M3.45 2.74L3.65 2.37M2 2.18L2 1.55M4.7 2.5L4.7 1.42M7.4 2.8L7.4 1.62M10.9 2.68L10.9 1.62M5.3 2.38L8.6 2.42M8.6 2.42L12.2 2.2M6.4 1.18L6.4 1.45" />
        <path className="intake" d="M5.2 2.4Q5.5 1.95 5.42 1.35L5.28 1.38Q5.08 1.9 5.2 2.4Z" />
        <path className="body dark" d="M4.8 1.92L5.18 2.25Q5.24 1.9 5.24 1.6Z" />
        <path className="body" d="M5.85 2.2L6.8 2.34V2.24Z" />
        <path className="body" d="M6.2 1.46Q8 1.66 10.5 1.6L13.1 1.5L12.821 1.42L12.122 1.4Z" />
        <path className="probe" d="M0 1.82H.65" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M13.2 0V.56L14.36 .42V0Z" />
        <path className="body" d="M4.817 0L12.122 4.565H12.821L13.1 0Z" />
        <path className="panel" d="M6.717 0.95L12.252 4.565M12.25 0.8L12.08 4.2M12.17 2.5L12.95 2.5M12.08 4.2L12.84 4.2" />
        <path className="body" d="M5.9 1.05L6.8 1.5V1.05Z" />
        <path className="intake" d="M5.2 .6V1.08L5.45 1.1V.6Z" />
        <path className="body dark" d="M4.8 .62L5.24 .92V.6Z" />
        <path className="hull" d="M.65 0Q1.4 .36 2.4 .5Q3.6 .64 5.3 .65L5.36 1.1Q6.6 1.16 7.6 1.08Q9.4 .9 10.8 .9Q12.4 .86 13.35 .62V0" />
        <path className="panel" d="M2.3 0L2.3 0.49M5.4 0.62L8.6 0.55M7.4 0L7.4 1.09M10.9 0.1L10.9 0.9" />
      </Mirror>
      <path className="body" d="M8.9 0L10.2 .07L12.4 .1L14 .16V-.16L12.4 -.1L10.2 -.07Z" />
      <path className="body" d="M10.2 0L13 .05L13.95 0L13 -.05Z" />
      <path className="glass" d="M2.95 0Q3.1 .38 3.8 .43Q4.8 .4 5.5 0Q4.8 -.4 3.8 -.43Q3.1 -.38 2.95 0Z" />
      <path className="panel" d="M3.65 -.42Q3.45 0 3.65 .42" />
      <path className="probe" d="M0 0H.65" />
    </>
  ),
  front: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="body" d="M-.08 2.7L-.04 5.2H.04L.08 2.7Z" />
        <Mirror axis="x">
          <path className="gear" d="M1.15 1.4L1.66 .5" />
          <path className="tyre" d="M1.59 .06Q1.7 -.06 1.81 .06V.68Q1.7 .8 1.59 .68Z" />
          <path className="body" d="M.9 1.62L4.565 1.45V1.4L.9 1.42Z" />
          <path className="body" d="M1.05 2.24L1.5 2.34L1.05 2.17Z" />
          <path className="body" d="M.4 2.52Q1.12 2.55 1.12 1.9Q1.12 1.3 .4 1.2Z" />
          <path className="intake" d="M.55 2.4Q1.02 2.4 1.02 1.9Q1.02 1.42 .55 1.34Z" />
          <path className="body dark" d="M.6 2.22Q.86 2.1 .86 1.9Q.86 1.66 .6 1.55Z" />
        </Mirror>
        <path className="gear" d="M0 1.3V.3" />
        <Mirror axis="x">
          <path className="tyre" d="M.04 .03Q.1 -.03 .16 .03V.37Q.1 .43 .04 .37Z" />
        </Mirror>
        <path className="hull" d="M0 1.17Q.66 1.2 .66 1.95Q.64 2.5 .4 2.68Q.2 2.8 0 2.8Q-.2 2.8 -.4 2.68Q-.64 2.5 -.66 1.95Q-.66 1.2 0 1.17Z" />
        <circle className="body" cy="1.85" r=".48" />
        <path className="glass" d="M-.42 2.46Q-.42 2.99 0 2.99Q.42 2.99 .42 2.46Q0 2.36 -.42 2.46Z" />
      </g>
    </>
  ),
}
