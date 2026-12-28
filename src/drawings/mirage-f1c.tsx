import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mirageF1C: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.7 1.3V.3M9.3 1.4V.35M8.5 1.4L9.2 .8" />
      <circle className="tyre" cx="4.7" cy="0.25" r="0.25" />
      <circle className="hub" cx="4.7" cy="0.25" r="0.12" />
      <circle className="tyre" cx="9.3" cy="0.37" r="0.37" />
      <circle className="hub" cx="9.3" cy="0.37" r="0.178" />
      <path className="body" d="M9.8 2.76L11 3L12.9 4.5H14.3L14.4 4.2L13.9 2.5Z" />
      <path className="panel" d="M14.1 4.1L13.3 2.7" />
      <path className="body" d="M11.8 1.14L12.4 .68H13.5L13.9 1.34Z" />
      <path className="body dark" d="M13.9 2.52L14.9 2.36V1.5L13.9 1.28Z" />
      <path className="hull" d="M0 1.86Q1.2 2.1 2.6 2.32L3.5 2.46L6.2 2.86Q9 2.88 11 2.78L14.1 2.54V1.28L11 1.06L5.4 1.04L2.8 1.34Q1.2 1.6 0 1.86Z" />
      <path className="panel" d="M0 1.86L4.6 1.92M2.4 2.29V1.4M7.6 2.87V1.04M10.4 2.82V1.06M12.6 2.66V1.18" />
      <path className="glass" d="M3.4 2.44Q4.2 2.98 4.9 3.1Q5.8 3.12 6.5 2.87L5.7 2.6L3.6 2.34Z" />
      <path className="panel" d="M4.2 2.94L4.4 2.5" />
      <path className="body" d="M5.6 2.36V1.4L9.6 1.28L10.6 2.1L7 2.54Z" />
      <path className="intake" d="M5.6 2.36V1.4L5.88 1.39V2.39Z" />
      <path className="body" d="M5.1 1.88L5.88 2.2V1.58Z" />
      <path className="body" d="M6.6 2.68Q9 2.8 11.2 2.54L11.3 2.42L8.6 2.46Z" />
      <path className="body" d="M8.9 2.52H11.4V2.38H8.9Z" />
      <path className="body" d="M11.8 1.86L14.2 1.94H15.3L14.9 1.8L13.2 1.76Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M6.5 .7L8.5 2.9L8.3 2.95L9.5 4.08H10.7L11.3 .7Z" />
        <path className="body" d="M8.9 4.08H11.4V4.2H8.9Z" />
        <path className="panel" d="M7.3 1L9.9 4M10.5 .9L10.2 4M9.4 2.9H10.7" />
        <path className="body" d="M5.6 .5V1.02L7 1.08L9.8 .9V.5Z" />
        <path className="intake" d="M5.6 .5V1.02L5.88 1.03V.5Z" />
        <path className="body" d="M11.8 .5L13.9 2.25H14.9L15.3 2L14.5 .5Z" />
        <path className="panel" d="M13.8 .6L14.7 2.2" />
      </Mirror>
      <path className="body dark" d="M13.9 -.62V.62L14.9 .5V-.5Z" />
      <path className="hull" d="M0 0Q1.2 -.24 2.6 -.42L4.8 -.62L7 -.76L11 -.78L14.1 -.62V.62L11 .78L7 .76L4.8 .62L2.6 .42Q1.2 .24 0 0Z" />
      <path className="glass" d="M3.4 0Q3.7 .38 4.7 .44Q5.9 .4 6.5 0Q5.9 -.4 4.7 -.44Q3.7 -.38 3.4 0Z" />
      <path className="panel" d="M2.4 -.4V.4M7.6 -.76V.76M10.4 -.78V.78M12.6 -.7V.7" />
      <path className="body" d="M9.8 0L11 -.07H14L14.4 0L14 .07H11Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.8 1.3L1.2 .5" />
        <path className="tyre" d="M1.02 .05Q1.12 -.04 1.22 .05V.69Q1.12 .78 1.02 .69Z" />
        <path className="tyre" d="M1.28 .05Q1.38 -.04 1.48 .05V.69Q1.38 .78 1.28 .69Z" />
        <path className="body" d="M.5 2.78L4.08 2.46V2.4L.5 2.58Z" />
        <path className="body" d="M4.08 2.36H4.2V2.5H4.08Z" />
        <path className="body" d="M.5 1.92L2.25 1.86V1.8L.5 1.78Z" />
        <path className="body" d="M.5 2.44Q1 2.38 1.08 1.9Q1 1.4 .5 1.34Z" />
        <path className="intake" d="M.6 2.3Q.9 2.26 .97 1.89Q.9 1.52 .6 1.48Z" />
        <path className="body" d="M.4 1.16L.76 .68H.82L.56 1.24Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.03 .04Q.11 -.04 .19 .04V.46Q.11 .54 .03 .46Z" />
      </Mirror>
      <path className="body" d="M-.06 2.8L-.03 4.5H.03L.06 2.8Z" />
      <path className="hull" d="M0 1.04Q.62 1.08 .76 1.86Q.66 2.62 .34 2.86H-.34Q-.66 2.62 -.76 1.86Q-.62 1.08 0 1.04Z" />
      <path className="glass" d="M-.44 2.6Q-.4 3.11 0 3.11Q.4 3.11 .44 2.6Q0 2.44 -.44 2.6Z" />
    </g>
  ),
}
