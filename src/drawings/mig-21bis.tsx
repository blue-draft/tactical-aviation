import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig21bis: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M3 1.4V.25M7.75 1.5V.4M7 1.4L7.7 .8" />
      <circle className="tyre" cx="3" cy="0.25" r="0.25" />
      <circle className="hub" cx="3" cy="0.25" r="0.12" />
      <circle className="tyre" cx="7.75" cy="0.4" r="0.4" />
      <circle className="hub" cx="7.75" cy="0.4" r="0.192" />
      <path className="body" d="M7.2 2.62L9.6 2.86L12.3 4Q12.5 4.125 12.75 4.125H13.65L13.6 3.85L12.3 2.5Z" />
      <path className="panel" d="M13.55 3.45L12.75 3.5L12 2.62M12.1 3.92L13.6 3.9" />
      <path className="body" d="M9.3 1.3L10.2 .86H11.4L11.7 1.38Z" />
      <path className="body dark" d="M11.9 2.36L12.55 2.3V1.55L11.9 1.46Z" />
      <path className="hull" d="M.42 1.52V2.34L2.4 2.56L3.2 2.62L5.3 2.92Q7.4 2.98 9.4 2.76L12 2.44V1.4L10 1.28L5 1.22L2 1.32Z" />
      <path className="intake" d="M.42 2.24L0 1.93L.42 1.62Z" />
      <path className="panel" d="M.6 1.5V2.36M2.4 2.56V1.3M5.2 2.6V1.22M7.2 2.9V1.24M9.6 2.7V1.28M10.9 2.56V1.34" />
      <path className="glass" d="M3.1 2.6Q3.6 2.98 4.2 3.04Q4.8 3.04 5.4 2.92L5.1 2.62L3.3 2.52Z" />
      <path className="panel" d="M3.75 2.96L3.9 2.56" />
      <path className="body" d="M5.3 1.9Q7.4 2.02 10.4 1.88L10.3 1.78L7.4 1.76Z" />
      <path className="body" d="M11 1.98L13.1 2.04H14.1L14 1.94L12.6 1.86Z" />
      <path className="probe" d="M-.95 2.42L.42 2.36" />
    </g>
  ),
  top: (
    <>
      <path className="body dark" d="M11.9 -.44V.44L12.55 .36V-.36Z" />
      <Mirror axis="y">
        <path className="body" d="M5 .4L9.8 3.5L9.95 3.577H10.35L10.45 3.4L10.4 0H5Z" />
        <path className="panel" d="M9.7 .6V3.4M10.4 1.9H9.7M5.6 .6L9.95 3.45" />
        <path className="body" d="M11 .4L13.15 1.87H14.05L14.1 1.75L12.45 .3Z" />
      </Mirror>
      <path className="hull" d="M.42 -.44Q2.4 -.6 4.6 -.64Q7.6 -.66 9.6 -.6L12 -.5V.5L9.6 .6Q7.6 .66 4.6 .64Q2.4 .6 .42 .44Z" />
      <path className="intake" d="M.42 -.32L0 0L.42 .32Z" />
      <path className="glass" d="M3.1 0Q3.35 .32 4 .38Q4.8 .34 5.4 0Q4.8 -.34 4 -.38Q3.35 -.32 3.1 0Z" />
      <path className="panel" d="M3.85 -.37Q3.65 0 3.85 .37M.6 -.46V.46M2.4 -.56V.56" />
      <path className="body" d="M5.4 0L6 .16L9.4 .12L12 .05H13.65V-.05H12L9.4 -.12L6 -.16Z" />
      <path className="probe" d="M-.95 .1H.42" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="body" d="M-.09 2.6L-.03 4.125H.03L.09 2.6Z" />
      <path className="body" d="M-.04 1.3V.86H.04V1.3Z" />
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.05 1.8L1.37 .5" />
        <path className="tyre" d="M1.28 .05Q1.39 -.04 1.5 .05V.75Q1.39 .84 1.28 .75Z" />
        <path className="body" d="M.55 1.94L3.577 1.83V1.78L.55 1.76Z" />
        <path className="body" d="M.4 2.02L1.87 1.98V1.93L.4 1.88Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.46Q0 .54 -.09 .46Z" />
      <path className="hull" d="M0 1.24Q.66 1.26 .68 1.93Q.66 2.5 .3 2.62Q.2 2.94 0 2.94Q-.2 2.94 -.3 2.62Q-.66 2.5 -.68 1.93Q-.66 1.26 0 1.24Z" />
      <path className="glass" d="M-.3 2.56Q-.3 3.04 0 3.04Q.3 3.04 .3 2.56Z" />
      <circle className="body" cy="1.93" r=".5" />
      <path className="intake" d="M0 1.5Q.43 1.5 .43 1.93Q.43 2.36 0 2.36Q-.43 2.36 -.43 1.93Q-.43 1.5 0 1.5Z" />
      <circle className="body" cy="1.93" r=".26" />
    </g>
  ),
}
