import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const su25: Drawing = {
  side: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M4.9 1.5V.33M5.5 1.4L4.95 .8M8.6 1.3V.42M8 1.3L8.55 .8" />
        <circle className="tyre" cx="4.9" cy="0.33" r="0.33" />
        <circle className="hub" cx="4.9" cy="0.33" r=".158" />
        <circle className="tyre" cx="8.6" cy="0.42" r="0.42" />
        <circle className="hub" cx="8.6" cy="0.42" r=".202" />
        <path className="body" d="M11.9 2.8L12.4 2.88L13.95 4.74Q14 4.8 14.1 4.8H14.62L14.8 2.6Z" />
        <path className="panel" d="M14.3 4.7L14.25 2.75M13.75 4.45L14.65 4.45M14.28 3.7L14.72 3.7" />
        <path className="hull" d="M1.4 2.42Q2.3 2.68 3.2 2.88L4.95 3.3Q6.2 3.12 7.6 2.98L12 2.8L14.9 2.62L15.53 2.45V2.3L14.6 2.1L12.4 1.62L9 1.3H5L3.2 1.45Q2.2 1.68 1.4 2.12Z" />
        <path className="glass" d="M3.2 2.88Q3.9 3.22 4.35 3.38Q4.7 3.42 5.05 3.27L4.95 2.88L3.5 2.72Z" />
        <path className="panel" d="M3.95 3.24L4.1 2.8M2 2.6L2 1.8M3.2 2.8L3.2 1.45M5.4 3.2L5.4 1.3M13.3 2.7L13.3 1.84" />
        <path className="body" d="M6 2.62Q7 2.72 8.4 2.66L11.4 2.36L12.7 2.05V1.32L11.6 1.08Q9.8 .98 8.2 1.12L6.3 1.36Q5.92 1.98 6 2.62Z" />
        <path className="intake" d="M6 2.62L6.18 2.63Q6.1 1.98 6.46 1.34L6.3 1.36Q5.92 1.98 6 2.62Z" />
        <path className="body dark" d="M12.3 2.14L12.7 2.05V1.32L12.3 1.23Z" />
        <path className="panel" d="M7.6 2.4L7.6 1.2M10.4 2.4L10.4 1.03" />
        <path className="body" d="M7.1 2.62Q8 2.78 9 2.72L10.553 2.56L9 2.5Z" />
        <path className="body" d="M9.05 2.38Q9.2 2.5 9.5 2.5H10.95V2.24H9.5Q9.2 2.25 9.05 2.38Z" />
        <path className="body" d="M12.9 2.56Q13.4 2.66 13.9 2.62L15.05 2.54L13.9 2.48Z" />
        <path className="probe" d="M0 2.82L2 2.62M.35 2.6L1.6 2.45" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M7.65 2.14H8.65V2.26H7.65L7.45 2.2Z" />
        <path className="body" d="M7.95 3.04H8.95V3.16H7.95L7.75 3.1Z" />
        <path className="body" d="M8.25 3.89H9.25V4.01H8.25L8.05 3.95Z" />
        <path className="body" d="M8.55 4.74H9.55V4.86H8.55L8.35 4.8Z" />
        <path className="body" d="M8.85 5.54H9.85V5.66H8.85L8.65 5.6Z" />
        <path className="body dark" d="M12.2 .72V1.36L12.7 1.28V.76Z" />
        <path className="body" d="M12.75 .3L13.85 2.3H14.75L15.05 .25Z" />
        <path className="body" d="M6.9 0L9.513 7.06H10.553V0Z" />
        <path className="body" d="M9.05 7.04Q9.2 7.18 9.5 7.18H10.95V6.9H9.5Q9.2 6.9 9.05 7.04Z" />
        <path className="panel" d="M8 1.45L9.813 6.8M9.75 1.45L10.05 6.8M9.9 4.2L10.553 4.2M14.2 0.3L14.45 2.3" />
        <path className="hull" d="M1.4 0V.2Q2.2 .44 3.2 .56L5 .66H9L12 .5L15.05 .2L15.53 .08V0" />
        <path className="body" d="M6 .68V1.38Q7.4 1.52 9 1.48L11.4 1.42L12.4 1.36V.7L9 .62Z" />
        <path className="intake" d="M6 .68V1.38L6.2 1.4V.67Z" />
        <path className="panel" d="M7.6 0.66L7.6 1.48M10.4 0.66L10.4 1.45M2 0L2 0.38M5.4 0L5.4 0.66M13.3 0L13.3 0.39M6.2 0.35L12 0.28" />
      </Mirror>
      <path className="body" d="M11.9 0L12.4 .06L14.2 .08L14.8 .03V-.03L14.2 -.08L12.4 -.06Z" />
      <path className="glass" d="M3.2 0Q3.35 .36 3.95 .42L5.05 .4V-.4L3.95 -.42Q3.35 -.36 3.2 0Z" />
      <path className="panel" d="M3.95 -0.42L3.95 0.42" />
      <path className="probe" d="M0 .3H1.9M.35 -.3H1.9" />
    </>
  ),
  front: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="body" d="M-.08 2.8L-.04 4.8H.04L.08 2.8Z" />
        <Mirror axis="x">
          <path className="gear" d="M.95 1.2L1.2 .6" />
          <path className="tyre" d="M1.1 .06Q1.25 -.06 1.4 .06V.78Q1.25 .9 1.1 .78Z" />
          <path className="body" d="M.3 2.6L2.3 2.68V2.63L.3 2.48Z" />
          <path className="body" d="M.6 2.76L7.06 2.4V2.34L.6 2.52Z" />
          <path className="body" d="M2.15 2.441H2.25V2.121H2.15Z" />
          <path className="body" d="M3.05 2.401H3.15V2.081H3.05Z" />
          <path className="body" d="M3.9 2.362H4.0V2.042H3.9Z" />
          <path className="body" d="M4.75 2.324H4.85V2.004H4.75Z" />
          <path className="body" d="M5.55 2.288H5.65V1.968H5.55Z" />
          <ellipse className="body" cx="7.05" cy="2.37" rx=".13" ry=".13" />
          <path className="body" d="M.5 2.66H1.1Q1.46 2.5 1.46 1.95Q1.44 1.3 1.1 1.05H.5Z" />
          <ellipse className="intake" cx="1.06" cy="2" rx=".31" ry=".52" />
        </Mirror>
        <path className="gear" d="M0 1.4V.5" />
        <path className="tyre" d="M-.11 .06Q0 -.05 .11 .06V.6Q0 .71 -.11 .6Z" />
        <path className="hull" d="M-.45 1.3H.45Q.64 1.36 .64 1.7V2.55Q.6 2.9 .4 3.06H-.4Q-.6 2.9 -.64 2.55V1.7Q-.64 1.36 -.45 1.3Z" />
        <path className="body" d="M-.2 2.05H.2Q.4 2.25 .22 2.5H-.22Q-.4 2.25 -.2 2.05Z" />
        <path className="glass" d="M-.42 2.84Q-.4 3.4 0 3.4Q.4 3.4 .42 2.84Q0 2.72 -.42 2.84Z" />
      </g>
    </>
  ),
}
