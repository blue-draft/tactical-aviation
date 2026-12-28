import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const viggenJa37: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.8 1.5V.3M9.7 1.7V.35M10.7 1.7V.35" />
      <circle className="tyre" cx="4.8" cy="0.28" r="0.28" />
      <circle className="hub" cx="4.8" cy="0.28" r="0.134" />
      <circle className="tyre" cx="9.7" cy="0.33" r="0.33" />
      <circle className="hub" cx="9.7" cy="0.33" r="0.158" />
      <circle className="tyre" cx="10.7" cy="0.33" r="0.33" />
      <circle className="hub" cx="10.7" cy="0.33" r="0.158" />
      <path className="body" d="M10 3.2L11.4 3.5L13.6 5.9H15L15.6 5.2L15.2 3L14.6 2.7Z" />
      <path className="panel" d="M15.3 5.1L14.6 3.1" />
      <path className="body" d="M12 1.5L12.6 1.12H13.8L14.2 1.56Z" />
      <path className="body dark" d="M15 2.9L16.4 2.76V1.84L15 1.68Z" />
      <path className="hull" d="M0 2.02Q1.2 2.32 2.4 2.56L3.2 2.7L5.8 3.3Q9 3.42 11.8 3.22L15.2 2.9V1.66L11.8 1.42L5 1.38L2.6 1.6Q1.2 1.76 0 2.02Z" />
      <path className="panel" d="M0 2.02L4.6 2.14M2 2.48V1.68M7.4 3.37V1.4M10 3.36V1.4M12.6 3.14V1.48" />
      <path className="glass" d="M3 2.66Q3.8 3.24 4.6 3.44Q5.6 3.5 6.2 3.33L5.6 3.04L3.3 2.58Z" />
      <path className="panel" d="M4 3.22V2.72" />
      <path className="body" d="M4.9 2.8V1.56Q7 1.42 9.4 1.6V2.5L7 2.84Z" />
      <path className="intake" d="M4.9 2.8V1.56L5.2 1.54V2.81Z" />
      <path className="body" d="M5.6 2.74L8.2 2.92H8.9L8.6 2.72Z" />
      <path className="body" d="M7.6 1.88Q11 2.06 15 1.86L15.2 1.76L11 1.74Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M7.4 1.1L10.4 2.5L13.4 5.1L13.7 5.3H14.4L14.6 5L15 1V.6H7.4Z" />
        <path className="panel" d="M9 1.6L10.5 2.35L13.4 4.85M13.9 1L14 5.1M14 2.8H14.8" />
        <path className="body" d="M5.4 1.1L7.9 2.72H8.7L8.9 2.5L8.6 1Z" />
        <path className="panel" d="M8 1.1L8.2 2.7" />
        <path className="body" d="M4.9 .66V1.2L6 1.28L9 1.2V.66Z" />
        <path className="intake" d="M4.9 .66V1.2L5.2 1.22V.66Z" />
      </Mirror>
      <path className="body dark" d="M15 -.66V.66L16.4 .5V-.5Z" />
      <path className="hull" d="M0 0L1.4 -.36L3 -.62L5 -.74L8 -.9L12 -.9L15.2 -.66V.66L12 .9L8 .9L5 .74L3 .62L1.4 .36Z" />
      <path className="glass" d="M3 0Q3.3 .4 4.4 .46Q5.7 .42 6.2 0Q5.7 -.42 4.4 -.46Q3.3 -.4 3 0Z" />
      <path className="panel" d="M2 -.46V.46M10 -.9V.9M12.6 -.86V.86" />
      <path className="body" d="M10 0L11.4 -.07H15.2L15.6 0L15.2 .07H11.4Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.4V.3" />
      <Mirror axis="x">
        <path className="gear" d="M2.3 1.8L2.34 .4" />
        <path className="tyre" d="M2.22 .05Q2.34 -.04 2.46 .05V.61Q2.34 .7 2.22 .61Z" />
        <path className="body" d="M.7 2.8H1.16L1.26 2.2L1.14 1.5H.7Z" />
        <path className="intake" d="M.84 2.68H1.06L1.13 2.2L1.04 1.62H.84Z" />
        <path className="body" d="M.8 2.86L2.72 2.94V2.87L.8 2.74Z" />
        <path className="body" d="M.7 1.98L5.3 1.72V1.65L.7 1.72Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.03 .04Q.12 -.04 .2 .04V.52Q.12 .6 .03 .52Z" />
      </Mirror>
      <path className="body" d="M-.07 3.2L-.04 5.9H.04L.07 3.2Z" />
      <path className="body" d="M-.04 1.5V1.12H.04V1.5Z" />
      <path className="hull" d="M0 1.38Q.66 1.42 .86 2.3Q.74 3.2 .36 3.36H-.36Q-.74 3.2 -.86 2.3Q-.66 1.42 0 1.38Z" />
      <path className="glass" d="M-.46 3Q-.4 3.48 0 3.48Q.4 3.48 .46 3Q0 3.16 -.46 3Z" />
    </g>
  ),
}
