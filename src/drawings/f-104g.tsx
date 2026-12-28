import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f104g: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.9 1V.3M10.4 1.1V.35M9.6 1.3L10.3 .7" />
      <circle className="tyre" cx="5.9" cy="0.27" r="0.27" />
      <circle className="hub" cx="5.9" cy="0.27" r="0.13" />
      <circle className="tyre" cx="10.4" cy="0.36" r="0.36" />
      <circle className="hub" cx="10.4" cy="0.36" r="0.173" />
      <path className="body" d="M12.2 2.4L13.4 2.6L14.9 4.11H16.4L16.5 3.9L15.9 2L15.2 1.6Z" />
      <path className="panel" d="M15.9 3.7L15.2 1.9" />
      <path className="body" d="M12.2 1.05L13 .72H14.2L14.6 1.1Z" />
      <path className="body dark" d="M15 2.38L15.9 2.26V1.36L15 1.24Z" />
      <path className="hull" d="M0 1.66L1.6 1.8L3.6 2.12L6.2 2.48Q9 2.62 12 2.52L15.2 2.36V1.24L12.4 .98L5.4 .92Q3.2 1.02 1.8 1.4Z" />
      <path className="panel" d="M0 1.66L5 1.74M2.9 2V1.18M8 2.58V.93M10.8 2.58V.94M13.2 2.48V1.04" />
      <path className="glass" d="M3.9 2.17Q4.6 2.72 5.3 2.82Q6 2.82 6.6 2.52L5.9 2.4Z" />
      <path className="panel" d="M4.7 2.68V2.3M5.7 2.82V2.4" />
      <path className="body" d="M6.2 2.2V1.3Q8 1.16 10.6 1.3L12.6 1.6L10.6 2.2Q8 2.34 6.2 2.2Z" />
      <path className="intake" d="M6.2 2.2V1.3L6.5 1.28V2.22Z" />
      <path className="body" d="M5.8 1.76L6.5 2.06V1.46Z" />
      <path className="body" d="M8 1.86L9.4 1.92L11.4 1.86L9.4 1.8Z" />
      <path className="body" d="M13.6 4.02L15.8 4.08L16.66 4L15.6 3.94Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M7.9 .8L9.2 3.2L9.35 3.315H10.7V3.2L11.5 .8Z" />
        <path className="panel" d="M8.5 .9L9.6 3.2M10.7 .9L10.3 3.2" />
        <path className="body" d="M6.2 .74L6.3 1.2Q8 1.34 10.2 1.14L12.4 .84V.6H6.2Z" />
        <path className="intake" d="M6.2 .74L6.3 1.2L6.6 1.22L6.5 .74Z" />
      </Mirror>
      <path className="body dark" d="M15 -.58V.58L15.9 .46V-.46Z" />
      <path className="hull" d="M0 0L1.7 -.2L3.6 -.5L5.6 -.74Q9 -.84 12 -.78L15.2 -.58V.58L12 .78Q9 .84 5.6 .74L3.6 .5L1.7 .2Z" />
      <path className="glass" d="M3.9 0Q4.2 .38 5.2 .44Q6.1 .4 6.6 0Q6.1 -.4 5.2 -.44Q4.2 -.38 3.9 0Z" />
      <path className="panel" d="M2.9 -.38V.38M8 -.81V.81M10.8 -.81V.81M13.2 -.7V.7" />
      <path className="body" d="M12.2 0L13.4 -.06H15.6L16.4 0L15.6 .06H13.4Z" />
      <Mirror axis="y">
        <path className="body" d="M13.6 0L15.3 1.8H16.4L16.66 1.6L16.1 0Z" />
        <path className="panel" d="M15.6 0L16.1 1.75" />
      </Mirror>
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.6 1.1L1.24 .5" />
        <path className="tyre" d="M1.1 .05Q1.22 -.04 1.34 .05V.67Q1.22 .76 1.1 .67Z" />
        <path className="body" d="M.7 1.94L3.315 1.44V1.38L.7 1.8Z" />
        <path className="body" d="M.6 2.24Q1.2 2.18 1.24 1.74Q1.2 1.3 .6 1.24Z" />
        <path className="intake" d="M.7 2.12Q1.08 2.06 1.12 1.74Q1.08 1.42 .7 1.36Z" />
        <path className="body" d="M.02 4.05L1.8 4.02V3.96L.02 3.95Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.5Q0 .58 -.09 .5Z" />
      <path className="body" d="M-.06 2.4L-.04 4.11H.04L.06 2.4Z" />
      <path className="hull" d="M0 .92Q.6 .94 .8 1.74Q.6 2.48 0 2.56Q-.6 2.48 -.8 1.74Q-.6 .94 0 .92Z" />
      <path className="glass" d="M-.43 2.32Q-.38 2.82 0 2.82Q.38 2.82 .43 2.32Q0 2.5 -.43 2.32Z" />
    </g>
  ),
}
