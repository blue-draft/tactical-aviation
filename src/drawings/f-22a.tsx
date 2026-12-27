import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f22A: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.2 1.5V.35M11.3 1.5V.45M10.5 1.4L11.2 .9" />
      <circle className="tyre" cx="5.2" cy="0.3" r="0.3" />
      <circle className="hub" cx="5.2" cy="0.3" r="0.144" />
      <circle className="tyre" cx="11.3" cy="0.46" r="0.46" />
      <circle className="hub" cx="11.3" cy="0.46" r="0.221" />
      <path className="body" d="M12.6 2.7L13.4 2.9L15.7 5.08H16.9L18 4.1L17.3 2.6Z" />
      <path className="panel" d="M17.6 4L16.6 4.05L16.1 2.8" />
      <path className="hull" d="M0 2.05Q1.2 2.36 2.4 2.54L3.2 2.68L6.6 3.12Q9 3.2 11 3.02L16 2.68L18.2 2.3V1.84L16.4 1.42L12 1.22L6 1.24L3 1.52Q1.2 1.76 0 2.05Z" />
      <path className="panel" d="M0 2.05L5.4 2.12L16.6 2.2M2.2 2.5V1.62M8.4 3.18V2.2M12.6 2.94V1.24M7.6 1.24L8.2 1.7H11.4L12 1.22" />
      <path className="body dark" d="M16.6 2.56L18.2 2.3V1.84L16.9 1.6Z" />
      <path className="glass" d="M3 2.66Q3.9 3.3 4.9 3.42Q6 3.42 6.9 3.12L6.2 2.86L3.2 2.6Z" />
      <path className="body" d="M5.6 2.5L6.5 1.26L9 1.24V2.4L6.6 2.6Z" />
      <path className="intake" d="M5.6 2.5L6.5 1.26H6.8L5.94 2.52Z" />
      <path className="body" d="M8.6 2.32Q11.6 2.5 15.6 2.32L15.8 2.2L12 2.18Z" />
      <path className="body" d="M14.9 2.2L18 2.28H18.92L18.6 2.14L16.6 2.08Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M16.4 .22V1.2H17.6L18.2 .96V.34Z" />
        <path className="body" d="M8.6 2L12.4 6.2L12.95 6.78H14L14.75 6.1L16 2.2V0H8.6Z" />
        <path className="panel" d="M9.2 2.3L12.7 6.2M14.2 2.3L13.9 6.6M14.6 4.4L15.2 4.4M12.6 4.4H14.4" />
        <path className="body" d="M14.9 2.4L17.1 4.42H18L18.92 3.5L18 1.7L16.4 1.2Z" />
        <path className="hull" d="M5.4 1.02L5.8 1.62L8.8 2.1L15 2.44L16 2.2L16.6 1.3L16.4 0H5.4Z" />
        <path className="intake" d="M5.4 1.02L5.8 1.62L6.1 1.67L5.72 1.04Z" />
        <path className="panel" d="M8.4 1V2.04M12.6 0V2.28M9 1.1H16" />
        <path className="body" d="M12.6 1.9L15.7 3.2H16.9L18 2.76L17.3 2.02L15 1.8Z" />
      </Mirror>
      <path className="hull" d="M0 0L2.4 -.62L5.2 -1L8.4 -.9L13 -.3L16.4 0L13 .3L8.4 .9L5.2 1L2.4 .62Z" />
      <path className="glass" d="M3 0Q3.3 .4 4.4 .5Q6 .46 6.9 0Q6 -.46 4.4 -.5Q3.3 -.4 3 0Z" />
      <path className="panel" d="M1.8 -.46V.46" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.3V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.5 1.4L1.62 .5" />
        <path className="tyre" d="M1.46 .05Q1.62 -.04 1.78 .05V.87Q1.62 .96 1.46 .87Z" />
        <path className="body" d="M1.84 2.5L3.14 5.08H3.24L2.08 2.44Z" />
        <path className="body" d="M1.9 2.22L4.42 2.18V2.12L1.9 2.08Z" />
        <path className="body" d="M1.8 2.42L6.78 2.2V2.14L1.8 2.16Z" />
        <path className="body" d="M.6 2.76L1.7 2.5L2.1 2.24L1.5 1.24H.6Z" />
        <path className="intake" d="M.98 2.46L1.6 2.34L1.86 2.2L1.38 1.4H1.06Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.03 .04Q.12 -.04 .2 .04V.56Q.12 .64 .03 .56Z" />
      </Mirror>
      <path className="hull" d="M0 1.24H.72L1 2.1L.62 2.8L.4 3.08Q.2 3.16 0 3.16Q-.2 3.16 -.4 3.08L-.62 2.8L-1 2.1L-.72 1.24Z" />
      <path className="glass" d="M-.5 2.84Q-.46 3.43 0 3.43Q.46 3.43 .5 2.84Q0 2.7 -.5 2.84Z" />
      <path className="panel" d="M-1 2.1H1" />
    </g>
  ),
}
