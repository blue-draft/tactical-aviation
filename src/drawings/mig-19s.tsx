import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig19s: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2.6 1.1V.3M6.6 1.1V.4" />
      <circle className="tyre" cx="2.6" cy="0.27" r="0.27" />
      <circle className="hub" cx="2.6" cy="0.27" r="0.13" />
      <circle className="tyre" cx="6.6" cy="0.38" r="0.38" />
      <circle className="hub" cx="6.6" cy="0.38" r="0.182" />
      <path className="body" d="M7.6 2.34L8.8 2.52L10.8 3.88H12.1L12 3.4L11.2 2.1Z" />
      <path className="panel" d="M11.8 3.7L10.8 2.3" />
      <path className="body" d="M8.8 1.1L9.6 .74H10.8L11.2 1.2Z" />
      <path className="body dark" d="M11 2.12L11.9 2V1.4L11 1.24Z" />
      <path className="hull" d="M0 1.24V2.02Q1.2 2.26 2.4 2.34L5 2.46Q8.4 2.42 11.2 2.1V1.28Q8.6 .98 5.4 .92H2Q.8 1 0 1.24Z" />
      <path className="intake" d="M0 1.24V2.02L.14 2.05V1.2Z" />
      <path className="panel" d="M1.6 2.28V.96M4.9 2.46V.92M7.4 2.42V.95M9.6 2.28V1.08" />
      <path className="glass" d="M2.2 2.33Q2.7 2.76 3.2 2.84Q4 2.84 4.6 2.44Z" />
      <path className="panel" d="M3 2.81V2.36" />
      <path className="body" d="M2.9 1.62Q6 1.8 9.4 1.6Q6 1.48 2.9 1.62Z" />
      <path className="panel" d="M5.2 1.72V1.96H7.4V1.7" />
      <path className="body" d="M9 1.78L11.8 1.84H12.54L12.2 1.74L10.6 1.68Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.9 .7L8.2 4.4Q8.35 4.5 8.55 4.5H9.6L9.7 4.3L7.4 2.1L7.2 .7Z" />
        <path className="panel" d="M5.8 2.5H7.8M3.9 1.2L8.4 4.35M7.1 1.9L9.2 4.35" />
        <path className="body" d="M9 .7L11.4 2.45H12.3L12.54 2.3L11.4 .6Z" />
        <path className="panel" d="M11 .7L12.2 2.4" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M11 .08V.68L11.9 .6V.14Z" />
      </Mirror>
      <path className="hull" d="M0 -.42Q1.4 -.64 2.8 -.72L6 -.8H9L11.2 -.7V.7L9 .8H6L2.8 .72Q1.4 .64 0 .42Z" />
      <path className="intake" d="M0 -.42V.42L.14 .45V-.45Z" />
      <path className="panel" d="M1.6 -.62V.62M4.9 -.77V.77M7.4 -.8V.8M9.6 -.78V.78" />
      <path className="glass" d="M2.2 0Q2.4 .34 3.2 .38Q4.2 .34 4.6 0Q4.2 -.34 3.2 -.38Q2.4 -.34 2.2 0Z" />
      <path className="body" d="M7.6 0L8.8 -.06H11.8L12.1 0L11.8 .06H8.8Z" />
      <path className="probe" d="M0 0H-.9" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.6 1.6L2.06 .5" />
        <path className="tyre" d="M1.94 .05Q2.06 -.04 2.18 .05V.71Q2.06 .8 1.94 .71Z" />
        <path className="body" d="M.6 1.76L4.5 1.42V1.35L.6 1.5Z" />
        <path className="body" d="M2.46 1.62V1.92H2.52V1.58Z" />
        <path className="body" d="M.6 1.84L2.45 1.8V1.73L.6 1.7Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.5Q0 .58 -.09 .5Z" />
      <path className="body" d="M-.05 2.4L-.03 3.88H.03L.05 2.4Z" />
      <path className="body" d="M-.03 1V.74H.03V1Z" />
      <path className="hull" d="M0 .92Q.62 .94 .78 1.66Q.64 2.4 0 2.44Q-.64 2.4 -.78 1.66Q-.62 .94 0 .92Z" />
      <path className="intake" d="M0 1.22Q.36 1.24 .43 1.63Q.36 2.02 0 2.04Q-.36 2.02 -.43 1.63Q-.36 1.24 0 1.22Z" />
      <path className="body" d="M-.05 2.04V1.22H.05V2.04Z" />
      <path className="glass" d="M-.37 2.32Q-.32 2.84 0 2.84Q.32 2.84 .37 2.32Q0 2.46 -.37 2.32Z" />
    </g>
  ),
}
