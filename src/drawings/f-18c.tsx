import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f18C: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.5 1.3V.3M9.9 1.2V.4M9 1.3L9.85 .75" />
      <circle className="tyre" cx="4.5" cy="0.28" r="0.28" />
      <circle className="hub" cx="4.5" cy="0.28" r="0.134" />
      <circle className="tyre" cx="9.9" cy="0.38" r="0.38" />
      <circle className="hub" cx="9.9" cy="0.38" r="0.182" />
      <path className="body" d="M11.1 2.5L13.6 4.5L13.85 4.66H14.85V4.45L14.5 2.4Z" />
      <path className="panel" d="M13.9 4.55L14.05 2.45M14 3.5L14.65 3.45" />
      <path className="body dark" d="M15 2.38L16.55 2.2V1.52L15 1.32Z" />
      <path className="panel" d="M15.8 2.3V1.42" />
      <path className="hull" d="M0 1.95Q1 2.28 2.3 2.42L3.2 2.52L6.2 2.86Q8 2.8 10.4 2.62L15.2 2.4V1.36L13 1.2L7.8 1.02L4.5 1.08Q2 1.3 0 1.95Z" />
      <path className="glass" d="M2.95 2.48Q3.7 3.06 4.4 3.2Q5.4 3.24 6.25 2.86L5.8 2.64L3.2 2.42Z" />
      <path className="panel" d="M3.75 2.98L3.95 2.55M1.5 2.32V1.5M2.9 2.45V1.25M7 2.8V2.1M9.4 2.68V1.06M12.4 2.5V1.18M14 2.42V1.25" />
      <path className="body" d="M7.7 2L8 1.06L13 1.2L14 1.7L12 2.05Z" />
      <path className="intake" d="M7.7 2L8 1.06L8.28 1.06L8 2.01Z" />
      <path className="body" d="M4.6 2.24Q6.6 2.4 8.6 2.36L12.6 2.2L12.4 2.12L8.6 2.16Z" />
      <path className="body" d="M9.9 2.24H12.45V2.1H9.9Z" />
      <path className="body" d="M14 1.96L16 2.04H17.07L17 1.94L15.8 1.86Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M15 .12V.95L16.55 .85V.2Z" />
        <path className="body" d="M8.5 1.35L10.65 5.55H12.35L12.75 1.3V0H8.5Z" />
        <path className="body" d="M9.9 5.55H12.45V5.715H9.9Z" />
        <path className="panel" d="M9 1.4L10.95 5.5M12 1.3L11.85 5.5M9.75 3.9H12.5" />
        <path className="body" d="M4.6 .5Q5.8 .72 6.6 1.05Q7.6 1.4 8.6 1.6L10 1.4V.4H4.6Z" />
        <path className="body" d="M13.9 1.15L16.1 3.3H17.07L16.95 3L16.1 1Z" />
        <path className="hull" d="M7.8 0V1.3L10.5 1.36L13.4 1.24L15.2 1V0Z" />
        <path className="panel" d="M9.4 0V1.3M12.4 0V1.28M10 .55H15" />
        <path className="body" d="M11.1 .9L13.6 1.58L14.85 1.62L14.5 .95L12.6 .82Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1 -.4 2.3 -.56Q4 -.7 6 -.66Q8.5 -.5 11 -.22L14.8 0L11 .22Q8.5 .5 6 .66Q4 .7 2.3 .56Q1 .4 0 0Z" />
      <path className="glass" d="M2.95 0Q3.3 .4 4.2 .46Q5.4 .42 6.25 0Q5.4 -.42 4.2 -.46Q3.3 -.4 2.95 0Z" />
      <path className="panel" d="M3.95 -.45Q3.72 0 3.95 .45M1.5 -.46V.46" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1 1.2L1.5 .5" />
        <path className="tyre" d="M1.43 .05Q1.55 -.04 1.67 .05V.71Q1.55 .8 1.43 .71Z" />
        <path className="body" d="M.68 2.1L1.62 4.66H1.7L.96 2.1Z" />
        <path className="body" d="M1.2 1.98L3.3 1.9V1.85L1.2 1.84Z" />
        <path className="body" d="M1.2 2.36L5.55 2.24V2.18L1.2 2.14Z" />
        <path className="body" d="M5.55 2.1H5.715V2.32H5.55Z" />
        <path className="body" d="M.4 2.3L1.6 2.3L1.36 2.12L1.32 1.4Q1.24 1.08 .95 1.06L.4 1.2Z" />
        <path className="intake" d="M.72 2.06L1.24 2.1L1.22 1.45Q1.16 1.18 .95 1.17Q.76 1.18 .72 1.45Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.06 .04Q.13 -.03 .2 .04V.52Q.13 .59 .06 .52Z" />
      </Mirror>
      <path className="hull" d="M0 1.04Q.52 1.08 .66 1.6Q.72 2.3 .5 2.62Q.3 2.86 0 2.86Q-.3 2.86 -.5 2.62Q-.72 2.3 -.66 1.6Q-.52 1.08 0 1.04Z" />
      <circle className="body" cy="1.86" r=".44" />
      <path className="glass" d="M-.46 2.56Q-.46 3.21 0 3.21Q.46 3.21 .46 2.56Q0 2.42 -.46 2.56Z" />
    </g>
  ),
}
