import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f14A: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.8 1.4V.3M12.6 1.5V.45M11.7 1.4L12.5 .9" />
      <circle className="tyre" cx="5.8" cy="0.3" r="0.3" />
      <circle className="hub" cx="5.8" cy="0.3" r="0.144" />
      <circle className="tyre" cx="12.6" cy="0.46" r="0.46" />
      <circle className="hub" cx="12.6" cy="0.46" r="0.221" />
      <path className="body" d="M13.9 2.7L14.8 2.86L17 4.7Q17.2 4.88 17.5 4.88H18.3L18.35 4.7L17.6 2.4Z" />
      <path className="panel" d="M18.2 4.15L17.5 4.18L16.9 2.6M16.85 4.56L18.3 4.55" />
      <path className="body" d="M14.8 1.3L15.7 .84H16.9L17.1 1.4Z" />
      <path className="body dark" d="M16.9 2.4L18.5 2.24V1.56L16.9 1.38Z" />
      <path className="panel" d="M17.7 2.32V1.48" />
      <path className="hull" d="M0 1.95Q1.1 2.34 2.4 2.48L3.8 2.62L7.8 3.02Q10.4 3.02 13 2.8L17.2 2.46L18.2 2.2L16.9 1.9L12 1.5L7 1.34L3.6 1.3Q1.2 1.46 0 1.95Z" />
      <path className="panel" d="M2 2.44V1.4M3.4 2.56V1.32M9 2.98V2.7" />
      <path className="glass" d="M3.7 2.6Q4.5 3.18 5.4 3.32Q6.8 3.36 8 3.02L7.5 2.76L3.9 2.52Z" />
      <path className="panel" d="M4.6 3.12L4.8 2.66M6.3 3.34V2.76" />
      <path className="body" d="M6.6 2.6L7.3 1.2L10 1.1L14 1.22L17 1.4V2.44L13 2.66L9 2.72Z" />
      <path className="intake" d="M6.6 2.6L7.3 1.2L7.6 1.19L6.9 2.61Z" />
      <path className="panel" d="M8.8 2.7V1.14M11 2.66V1.13M13.4 2.64V1.2M15.4 2.52V1.3" />
      <path className="body" d="M6 2.58Q8.4 2.8 12.6 2.68L13 2.56L10 2.5L6.4 2.52Z" />
      <path className="body" d="M15 2L18.2 2.1H19.1L19 2L17.6 1.9Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M16.9 .82V1.98L18.5 1.86V.94Z" />
        <path className="body" d="M9.3 2.9L11.7 9.6Q11.8 9.77 12 9.77H13L13.1 9.6L12.9 2.5Z" />
        <path className="panel" d="M9.85 3.1L12.05 9.7M12.3 2.8L12.75 9.7M11.2 6H12.95" />
        <path className="dash" d="M9.7 2.9L16.1 5.7Q16.4 5.825 16.7 5.825H17.4L14.6 2.2" />
        <path className="body" d="M15 2.1L18.05 4.98H18.95L19.1 4.8L18.2 1.9Z" />
        <path className="body" d="M5.7 .5L9.3 2.95L10.4 3L13.4 2.4L15.2 2.2V.4H5.7Z" />
        <path className="hull" d="M6.6 .85V1.95L10 2.2L15 2.2L17 2.05V.76L14 .6H6.6Z" />
        <path className="intake" d="M6.6 .9V1.95L6.9 1.97V.9Z" />
        <path className="panel" d="M8.8 .9V2.1M11 .7V2.18M13.4 .6V2.18M15.4 .7V2.18M9 1.4H16.9" />
        <path className="body" d="M13.9 1.6L14.8 1.7L17.5 1.86H18.3L17.6 1.66L14.8 1.54Z" />
      </Mirror>
      <path className="hull" d="M0 0Q1.1 -.42 2.4 -.58Q4 -.7 6 -.68Q8.4 -.66 11 -.8L17 -.8L18.2 -.5V.5L17 .8L11 .8Q8.4 .66 6 .68Q4 .7 2.4 .58Q1.1 .42 0 0Z" />
      <path className="glass" d="M3.7 0Q4 .42 5 .5Q6.8 .48 8 0Q6.8 -.48 5 -.5Q4 -.42 3.7 0Z" />
      <path className="panel" d="M4.8 -.49Q4.55 0 4.8 .49M6.3 -.5V.5M2 -.53V.53" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.4V.3" />
      <Mirror axis="x">
        <path className="gear" d="M2 1.6L2.45 .5" />
        <path className="tyre" d="M2.36 .05Q2.5 -.04 2.64 .05V.87Q2.5 .96 2.36 .87Z" />
        <path className="body" d="M1.5 2.6L1.78 4.88H1.84L1.72 2.6Z" />
        <path className="body" d="M1.62 1.2L1.8 .84H1.84L1.8 1.24Z" />
        <path className="body" d="M1.9 2.04L4.98 1.92V1.87L1.9 1.86Z" />
        <path className="body" d="M.5 2.84L2.9 2.68L9.77 2.5V2.44L2.9 2.44L.5 2.4Z" />
        <path className="body" d="M.98 2.56L2.1 2.6L2.16 2.4L1.96 1.24Q1.92 1.1 1.76 1.1H1.06Q.92 1.12 .92 1.28Z" />
        <path className="intake" d="M1.08 2.44L2 2.47L1.84 1.3Q1.82 1.22 1.74 1.22H1.12Q1.04 1.23 1.04 1.32Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.08 .04Q.17 -.04 .26 .04V.56Q.17 .64 .08 .56Z" />
      </Mirror>
      <path className="hull" d="M0 1.28Q.58 1.32 .68 1.9Q.74 2.5 .52 2.78Q.3 3.02 0 3.02Q-.3 3.02 -.52 2.78Q-.74 2.5 -.68 1.9Q-.58 1.32 0 1.28Z" />
      <circle className="body" cy="1.96" r=".5" />
      <path className="glass" d="M-.5 2.72Q-.5 3.33 0 3.33Q.5 3.33 .5 2.72Q0 2.56 -.5 2.72Z" />
    </g>
  ),
}
