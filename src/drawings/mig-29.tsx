import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig29: Drawing = {
  side: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M6.75 1.8L7.1 .3M10.6 1.3L10.77 .4M11.3 1.3L10.85 .75" />
        <circle className="tyre" cx="7.1" cy="0.29" r="0.29" />
        <circle className="hub" cx="7.1" cy="0.29" r=".139" />
        <circle className="tyre" cx="10.77" cy="0.42" r="0.42" />
        <circle className="hub" cx="10.77" cy="0.42" r=".202" />
        <path className="body dark" d="M14.2 1.98L15.75 1.86V1.12L14.2 1Z" />
        <path className="panel" d="M14.75 1.94L14.75 1.05M15.25 1.9L15.25 1.08" />
        <path className="hull" d="M1 1.72Q1.7 2.05 2.65 2.22L4.2 2.52L6.3 2.86Q8.3 2.8 10.2 2.44L13 2.12L15.3 1.98V1.72L14.2 1.7L6.6 1.68L4.6 1.45L2.65 1.36Q1.6 1.45 1 1.72Z" />
        <path className="body" d="M6.55 1.78L7.75 .86Q8.6 .78 9.4 .86L12 .98L14.25 1V1.98L9 1.95Z" />
        <path className="intake" d="M6.55 1.78L7.75 .86L8 .85L6.95 1.79Z" />
        <path className="glass" d="M4.2 2.52Q4.75 3.02 5.2 3.12Q5.8 3.14 6.55 2.86L6.2 2.66L4.4 2.44Z" />
        <path className="body" d="M11.1 2.18Q12 2.26 12.6 2.6L14.85 4.62Q15 4.73 15.15 4.73L15.72 4.45V3.6L15.85 3.55V2.2L15.6 1.35L15 1.4L14.4 1.95Z" />
        <path className="panel" d="M15.72 3.6L15.1 3.55M15.1 3.55L14.95 2.2M14.65 4.42L15.72 4.35M12.6 2.6L13 2.1" />
        <path className="body" d="M4.7 2.02Q6.8 2.12 8.8 2.1L12.62 2L13.584 1.72H12.314L8.8 1.92Q6.6 1.9 4.7 2.02Z" />
        <path className="body" d="M13.5 1.9L15.2 1.92L17.32 1.55L16.3 1.6Z" />
        <path className="panel" d="M2.65 2.22L2.65 1.36M4.75 2.72L4.95 2.5M3.7 2.42L3.7 1.42M9.4 1.9L9.4 0.86M12 1.8L12 0.98M8.2 2.79L8.2 2.12" />
        <path className="probe" d="M0 1.72H1" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M14.2 .5V1.44L15.75 1.36V.58Z" />
        <path className="body" d="M4.7 .5Q6.6 .78 7.6 1.3Q8.3 1.65 9.001 2L12.314 5.68H13.584L12.62 0H4.7Z" />
        <path className="body" d="M13.4 1.6L13.7 1.95L16 3.9L17.32 3.78L15.95 1.62Z" />
        <path className="panel" d="M9.451 2L12.514 5.68M11.72 1.7L12.9 5.68M11.95 3.6L13.1 3.6M4.95 0.5L9 1.5" />
        <path className="body" d="M9 0V1.5H14.2L14.25 .48H15.3V0Z" style={{ stroke: 'none' }} />
        <path className="hull" d="M9 1.5L14.2 1.52L15.9 1.75V1.5L14.25 1.46V.48H15.3V0" />
        <path className="body" d="M11.1 1.5L12.6 1.56L15.15 1.95L15.75 1.9L15.85 1.62L14.4 1.5Z" />
        <path className="panel" d="M9.4 0.5L14.2 0.5M12.2 0.5L12.2 1.5M9.4 0.5L9.4 1.5" />
      </Mirror>
      <path className="hull" d="M1 0Q1.7 -.4 2.65 -.5L4.7 -.56Q6.6 -.62 8.5 -.5Q10.8 -.3 13 -.2H15.3V.2H13Q10.8 .3 8.5 .5Q6.6 .62 4.7 .56L2.65 .5Q1.7 .4 1 0Z" />
      <path className="glass" d="M4.2 0Q4.4 .36 5 .44Q5.8 .42 6.55 0Q5.8 -.42 5 -.44Q4.4 -.36 4.2 0Z" />
      <path className="panel" d="M4.85 -.43Q4.65 0 4.85 .43" />
      <path className="panel" d="M2.65 -0.5L2.65 0.5M3.7 -0.53L3.7 0.53" />
      <path className="probe" d="M0 0H1" />
    </>
  ),
  front: (
    <>
      <g transform="scale(1 -1) translate(0 0)">
        <path className="gear" d="M0 1.5V.4" />
        <Mirror axis="x">
          <path className="gear" d="M1.2 1.2L1.5 .5" />
          <path className="tyre" d="M1.42 .06Q1.55 -.06 1.68 .06V.78Q1.55 .9 1.42 .78Z" />
          <path className="body" d="M1.52 1.95L1.9 4.73H1.95L1.7 1.95Z" />
          <path className="body" d="M1.5 1.86L3.9 1.6V1.56L1.5 1.74Z" />
          <path className="body" d="M0 2.3L.6 2.2L1.9 2.05L5.68 1.74V1.69L1.9 1.85L1.5 1.75H0Z" />
          <path className="body" d="M.42 1.8H1.5L1.42 .98Q1.38 .84 1.25 .84H.68Q.55 .84 .52 .98Z" />
          <path className="intake" d="M.54 1.68H1.38L1.31 1.02Q1.3 .95 1.22 .95H.72Q.64 .95 .62 1.02Z" />
        </Mirror>
        <Mirror axis="x">
          <path className="tyre" d="M.05 .04Q.12 -.03 .19 .04V.54Q.12 .61 .05 .54Z" />
        </Mirror>
        <path className="hull" d="M0 1.32Q.55 1.36 .6 1.9Q.62 2.5 .36 2.74Q.2 2.86 0 2.86Q-.2 2.86 -.36 2.74Q-.62 2.5 -.6 1.9Q-.55 1.36 0 1.32Z" />
        <circle className="body" cy="1.78" r=".43" />
        <path className="glass" d="M-.42 2.56Q-.44 3.13 0 3.13Q.44 3.13 .42 2.56Q0 2.44 -.42 2.56Z" />
      </g>
    </>
  ),
}
