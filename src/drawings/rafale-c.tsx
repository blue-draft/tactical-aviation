import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const rafaleC: Drawing = {
  side: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M4.8 1.5V.25M5.4 1.4L4.85 .65M10 1.3V.38M9.4 1.3L9.95 .7" />
        <circle className="tyre" cx="4.8" cy="0.25" r="0.25" />
        <circle className="hub" cx="4.8" cy="0.25" r="0.12" />
        <circle className="tyre" cx="10" cy="0.38" r="0.38" />
        <circle className="hub" cx="10" cy="0.38" r=".182" />
        <path className="body" d="M8.2 2.82Q9.9 2.9 10.7 3.3L13.35 4.9L13.75 5.3H14.45L14.75 5.12L14.7 4.72L13.95 2.6Z" />
        <path className="body" d="M13.1 4.7H14.95V4.94H13.25Z" />
        <path className="panel" d="M14.1 4.7L13.3 2.8M10.7 3.3L11.1 2.75" />
        <path className="body" d="M12.3 2.7H14.55V2.48H12.6Z" />
        <path className="body dark" d="M14.2 2.42L15.3 2.26V1.52L14.2 1.4Z" />
        <path className="panel" d="M14.75 2.34L14.75 1.46" />
        <path className="hull" d="M0 1.88Q1 2.3 2.55 2.5L5.3 2.86Q7.5 2.9 9.5 2.82L13.2 2.6L14.35 2.42V1.38L13 1.24Q10 1.12 7 1.14Q5.9 1.16 5.25 1.3L3.4 1.42Q1.2 1.56 0 1.88Z" />
        <path className="glass" d="M2.55 2.5Q3.2 3.14 3.9 3.28Q4.6 3.32 5.3 2.86L4.6 2.6L2.8 2.44Z" />
        <path className="panel" d="M3.2 3L3.45 2.5M1.8 2.4L1.8 1.5M4.4 2.58L4.4 1.36M7.9 2.88L7.9 2.05M7.9 1.75L7.9 1.14M11.6 2.7L11.6 2.05M11.6 1.75L11.6 1.17M5.2 2.2L8.2 2.3M8.2 2.3L13.4 2.2" />
        <path className="intake" d="M4.95 2.12Q5.25 2.1 5.42 1.28L5.2 1.31Q4.95 1.7 4.95 2.12Z" />
        <path className="body" d="M5.35 2.5L6.7 2.6L7.5 2.55L7.1 2.46Z" />
        <path className="body" d="M7 1.88Q9 2.04 11.5 1.98L13.7 1.88L11.5 1.8Q9 1.77 7 1.88Z" />
        <path className="body" d="M10.75 1.88L11.1 1.94H13.85V1.82H11.1Z" />
        <path className="probe" d="M2.3 2.45L1.75 2.95L1.05 2.98" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M14.2 .06V.92L15.3 .8V.18Z" />
        <path className="body" d="M6.4 .9L8.726 1.5L11.685 5.23H13.7V0H6.4Z" />
        <path className="body" d="M10.75 5.45L11.1 5.23H13.85V5.45Z" />
        <path className="panel" d="M9.026 1.5L11.885 5.23M12.75 1.15L12.95 5.23M12.85 3.2L13.7 3.2" />
        <path className="hull" d="M0 0Q.8 .4 1.8 .56Q3.2 .68 4.9 .7L5.1 1.2Q6.6 1.3 8 1.24Q11 1.14 13.2 1.1L14.35 1V.04L13.9 0" />
        <path className="intake" d="M4.95 .7Q4.95 1 5.2 1.2L5.32 1.2V.7Z" />
        <path className="body" d="M5.35 .98L7 2.55H7.5L7.15 .85Q6.2 .75 5.35 .98Z" />
        <path className="panel" d="M1.8 0L1.8 0.55M7.9 0L7.9 1.24M11.6 0.1L11.6 1.13M7.9 0.62L14.2 0.55" />
      </Mirror>
      <path className="body" d="M8.2 0L10.7 .08L13 .12H14.55V-.12H13L10.7 -.08Z" />
      <path className="body" d="M13.1 -.1H14.95V.1H13.1Z" />
      <path className="glass" d="M2.55 0Q2.7 .4 3.5 .48Q4.5 .46 5.3 0Q4.5 -.46 3.5 -.48Q2.7 -.4 2.55 0Z" />
      <path className="panel" d="M3.3 -.47Q3.1 0 3.3 .47" />
      <path className="probe" d="M2.35 -.36L1.75 -.42H1.05" />
    </>
  ),
  front: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="body" d="M-.1 2.75L-.04 5.3H.04L.1 2.75Z" />
        <path className="body" d="M-.1 4.7H.1V4.94H-.1Z" />
        <path className="gear" d="M0 1.3V.4" />
        <Mirror axis="x">
          <path className="gear" d="M.9 1.3L1.38 .5" />
          <path className="tyre" d="M1.3 .06Q1.42 -.06 1.54 .06V.7Q1.42 .82 1.3 .7Z" />
          <path className="body" d="M.9 2.06L5.23 1.9V1.85L.9 1.78Z" />
          <path className="body" d="M5.23 1.8H5.45V1.95H5.23Z" />
          <path className="body" d="M.8 2.56L2.55 2.54V2.5L.8 2.44Z" />
          <path className="body" d="M.35 2.55L1 2.45Q1.32 2.2 1.28 1.75Q1.2 1.2 .75 1.14H0V2Z" />
          <path className="intake" d="M.5 1.32Q.9 1.18 1.1 1.5Q1.24 1.85 1.1 2.12Q.9 2.16 .76 2.02Q.66 1.6 .5 1.32Z" />
        </Mirror>
        <Mirror axis="x">
          <path className="tyre" d="M.05 .04Q.12 -.04 .19 .04V.46Q.12 .54 .05 .46Z" />
        </Mirror>
        <path className="hull" d="M0 1.36Q.42 1.4 .62 1.75Q.76 2.2 .5 2.6Q.3 2.86 0 2.86Q-.3 2.86 -.5 2.6Q-.76 2.2 -.62 1.75Q-.42 1.4 0 1.36Z" />
        <circle className="body" cy="1.95" r=".48" />
        <path className="glass" d="M-.46 2.58Q-.48 3.3 0 3.3Q.48 3.3 .46 2.58Q0 2.46 -.46 2.58Z" />
        <path className="probe" d="M-.36 2.45L-.42 2.96" />
      </g>
    </>
  ),
}
