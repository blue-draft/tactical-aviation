import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f15C: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.6 1.4V.3M11 1.4V.45M10.3 1.4L10.95 .8" />
      <circle className="tyre" cx="5.6" cy="0.28" r="0.28" />
      <circle className="hub" cx="5.6" cy="0.28" r="0.134" />
      <circle className="tyre" cx="11" cy="0.44" r="0.44" />
      <circle className="hub" cx="11" cy="0.44" r="0.211" />
      <path className="body" d="M13.9 2.85L14.9 3.05L17.3 5.63H18.4L18.45 5.4L17.95 2.7Z" />
      <path className="panel" d="M17.35 5.2L18.4 5.15M17.5 5L17.05 2.95" />
      <path className="body dark" d="M16.3 2.72L17.8 2.5V1.72L16.3 1.45Z" />
      <path className="panel" d="M17 2.62V1.58" />
      <path className="hull" d="M0 2.02Q1.2 2.42 2.6 2.6L3.7 2.78L7.2 3.04Q9 3.14 11 3.05L16.4 2.78V2.1L6.5 1.4Q3.5 1.33 1.6 1.6Q.6 1.8 0 2.02Z" />
      <path className="glass" d="M3.6 2.76Q4.3 3.5 5.1 3.63Q6.2 3.62 7.1 3.03L6.6 2.86L3.8 2.7Z" />
      <path className="panel" d="M4.5 3.4L4.75 2.78M1.7 2.47V1.58M3.4 2.72V1.42" />
      <path className="body" d="M5.35 2.78L6.3 1.2Q9 1.06 12.5 1.14L16.6 1.42V2.74L12 2.88L7 2.84Z" />
      <path className="intake" d="M5.35 2.78L6.3 1.2L6.55 1.19L5.62 2.79Z" />
      <path className="panel" d="M7.6 2.84V1.12M9.6 2.6V1.09M12.6 2.5V1.14M14.8 2.6V1.3" />
      <path className="body" d="M9.3 2.66Q12 2.82 14.8 2.68L15.45 2.56L13.8 2.52L11 2.54Z" />
      <path className="body" d="M15.2 2.4H18L18.15 2.15L15.5 1.9Z" />
      <path className="body" d="M16.3 2.2L18.4 2.3H19.43L19.35 2.2L17.9 2.12Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M16.3 .2V1.3L17.8 1.2V.32Z" />
        <path className="body" d="M9.2 1.9L13.7 6.2L14.3 6.525L15.3 6.4L15.45 6.2L14.75 1.8V0H9.2Z" />
        <path className="panel" d="M10.5 3.1L14.95 3.1M13.55 1.9L14.35 6.45M13.6 4.4L15.1 4.4" />
        <path className="body" d="M16.1 2L18.35 4.3L19.35 4.2L19.43 4L18 1.75Z" />
        <path className="hull" d="M5.35 .72V1.95L9 2.02L15 2L17.9 2.15L18.1 1.8L17 1.45H16.4V0H5.35Z" />
        <path className="intake" d="M5.35 .85V1.95H5.65V.85Z" />
        <path className="body" d="M14 1.86L17.3 1.94H18.4L18.45 1.86L17.95 1.78H14.9Z" />
        <path className="panel" d="M7.6 .8V1.98M9.6 0V2M12.6 0V2M14.8 0V2M8 1.35H16.3" />
      </Mirror>
      <path className="hull" d="M0 0Q1 -.42 2.4 -.62Q4 -.78 6 -.78Q9 -.72 11.4 -.4L15.6 0L11.4 .4Q9 .72 6 .78Q4 .78 2.4 .62Q1 .42 0 0Z" />
      <path className="glass" d="M3.6 0Q3.9 .44 4.9 .52Q6.2 .48 7.1 0Q6.2 -.48 4.9 -.52Q3.9 -.44 3.6 0Z" />
      <path className="panel" d="M4.7 -.5Q4.45 0 4.7 .5M1.7 -.52V.52M7.4 -.3H10.6V.3H7.4Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.4V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.5 1.4L1.38 .5" />
        <path className="tyre" d="M1.24 .05Q1.375 -.05 1.51 .05V.83Q1.375 .93 1.24 .83Z" />
        <path className="body" d="M1.88 2.7L1.93 5.63H1.99L2.04 2.7Z" />
        <path className="body" d="M2 2.24L4.3 2.2V2.15L2 2.08Z" />
        <path className="body" d="M1.95 2.86L6.525 2.66V2.6L1.95 2.58Z" />
        <path className="body" d="M.7 2.84H1.95L2.02 2.5V1.35Q1.98 1.16 1.8 1.14H.7Z" />
        <path className="intake" d="M.84 2.72H1.84V1.4Q1.82 1.28 1.7 1.26H.84Z" />
      </Mirror>
      <path className="tyre" d="M-.11 .04Q0 -.04 .11 .04V.52Q0 .6 -.11 .52Z" />
      <path className="hull" d="M0 1.34Q.62 1.36 .78 1.85Q.86 2.5 .6 2.86Q.3 3.05 0 3.05Q-.3 3.05 -.6 2.86Q-.86 2.5 -.78 1.85Q-.62 1.36 0 1.34Z" />
      <circle className="body" cy="2.02" r=".5" />
      <path className="glass" d="M-.52 2.78Q-.52 3.63 0 3.63Q.52 3.63 .52 2.78Q0 2.62 -.52 2.78Z" />
    </g>
  ),
}
