import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const av8B: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M3.6 1.1V.3M7.3 1.1V.4M8.6 2.1V.2" />
      <circle className="tyre" cx="3.6" cy="0.29" r="0.29" />
      <circle className="hub" cx="3.6" cy="0.29" r="0.139" />
      <circle className="tyre" cx="7.3" cy="0.35" r="0.35" />
      <circle className="hub" cx="7.3" cy="0.35" r="0.168" />
      <circle className="tyre" cx="8.6" cy="0.17" r="0.17" />
      <circle className="hub" cx="8.6" cy="0.17" r="0.0816" />
      <path className="body" d="M9.9 2.2L11 2.44L12.5 3.55H13.2L13.4 3.3L13 1.9Z" />
      <path className="panel" d="M13 3.4L12.6 2.1" />
      <path className="body" d="M10.8 1.4L11.4 .92H12.2L12.6 1.6Z" />
      <path className="hull" d="M0 1.4Q.9 1.7 1.8 1.92L2.4 2.06L4.6 2.66Q6.4 2.7 8.4 2.5L13 2L14.12 1.86L14 1.66L12.8 1.5L9 .98L5 .8L3.2 .86Q1.4 1 0 1.4Z" />
      <path className="panel" d="M0 1.4L2.6 1.5M1.4 1.82V1.08M10.4 2.28V1.18M12 2.12V1.4" />
      <path className="glass" d="M2 1.97Q2.7 2.62 3.5 2.78Q4.4 2.84 5 2.67L4.3 2.36L2.2 1.88Z" />
      <path className="panel" d="M2.9 2.48L3.1 2.08" />
      <path className="body" d="M3.7 2.24Q3.2 1.6 3.8 .92L9 1.1L9.2 1.9L6.6 2.34Z" />
      <path className="intake" d="M3.7 2.24Q3.2 1.6 3.8 .92L4.1 .93Q3.55 1.6 4 2.25Z" />
      <path className="body dark" d="M5.3 1.72H6L6.3 1.24H5.2Z" />
      <path className="body dark" d="M7.4 1.7H8.1L8.5 1.2H7.3Z" />
      <path className="body" d="M5.6 2.46Q7.4 2.6 9.6 2.34L9.5 2.18L7.4 2.26Z" />
      <path className="body" d="M7.6 2.18H9.9L9.7 2.02H7.8Z" />
      <path className="body" d="M11.2 1.9L13.3 1.76H13.8L13.6 1.62L12.2 1.68Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M5.4 .5L6 1.2L8 4.4L8.2 4.625H9.15L9.35 4.4L9.9 .5Z" />
        <path className="panel" d="M6.6 1.4L8.3 4.5M9.1 .9L8.8 4.5M8 3.2H9.3" />
        <path className="body" d="M7.3 2.5H10.1V2.7H7.3Z" />
        <path className="body dark" d="M5.2 1.15L6.1 1.46L6.3 1.1Z" />
        <path className="body dark" d="M7.3 1L8.4 1.3L8.5 .85Z" />
        <path className="body" d="M3.6 .5L3.7 1.16L5 1.24L7.6 1.04L9 .7V.5Z" />
        <path className="intake" d="M3.6 .5L3.7 1.16L4 1.18L3.9 .5Z" />
        <path className="body" d="M11.2 .3L12.8 2.1H13.6L13.8 1.9L13.3 .25Z" />
        <path className="panel" d="M12.7 .4L13.3 2.05" />
      </Mirror>
      <path className="hull" d="M0 0Q.8 -.24 1.8 -.4L3.4 -.62L6 -.74L9 -.68L12 -.36L14 -.12L14.12 0L14 .12L12 .36L9 .68L6 .74L3.4 .62L1.8 .4Q.8 .24 0 0Z" />
      <path className="glass" d="M2 0Q2.3 .4 3.3 .5Q4.4 .46 5 0Q4.4 -.46 3.3 -.5Q2.3 -.4 2 0Z" />
      <path className="panel" d="M1.4 -.33V.33M10.4 -.54V.54M7 -.72V.72" />
      <path className="body" d="M9.9 0L11 -.06H13L13.4 0L13 .06H11Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.4" />
      <Mirror axis="x">
        <path className="gear" d="M2.6 2.1V.2" />
        <path className="tyre" d="M2.53 .04Q2.6 -.04 2.67 .04V.3Q2.6 .38 2.53 .3Z" />
        <path className="body" d="M.5 2.24Q1.2 2.14 1.26 1.6Q1.2 1.02 .5 .9Z" />
        <path className="intake" d="M.62 2.08Q1.06 2.02 1.12 1.59Q1.06 1.14 .62 1.06Z" />
        <path className="body" d="M.4 2.54L4.625 1.84V1.77L.4 2.32Z" />
        <path className="body" d="M2.52 2.2H2.68V1.96H2.52Z" />
        <path className="body" d="M.3 1.86L2.1 1.52V1.46L.3 1.74Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.04 .04Q.13 -.04 .22 .04V.66Q.13 .74 .04 .66Z" />
      </Mirror>
      <path className="body" d="M-.05 2.5L-.03 3.55H.03L.05 2.5Z" />
      <path className="hull" d="M0 .8Q.64 .84 .74 1.6Q.66 2.42 .3 2.62H-.3Q-.66 2.42 -.74 1.6Q-.64 .84 0 .8Z" />
      <path className="glass" d="M-.5 2.24Q-.46 2.8 0 2.8Q.46 2.8 .5 2.24Q0 2.06 -.5 2.24Z" />
    </g>
  ),
}
