import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const jf17: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4 1.4V.3M8.7 1.4V.4M8.1 1.4L8.6 .8" />
      <circle className="tyre" cx="4" cy="0.27" r="0.27" />
      <circle className="hub" cx="4" cy="0.27" r="0.13" />
      <circle className="tyre" cx="8.7" cy="0.38" r="0.38" />
      <circle className="hub" cx="8.7" cy="0.38" r="0.182" />
      <path className="body" d="M9.4 2.66L10.8 2.9L12.5 4.57H13.9L14.1 4.3L13.4 2.5L12.8 2.3Z" />
      <path className="panel" d="M13.5 4.2L12.8 2.56M12.4 4.3H14" />
      <path className="body" d="M11 1.4L11.8 .86H12.7L13 1.46Z" />
      <path className="body dark" d="M12.9 2.4L14.1 2.26V1.6L12.9 1.44Z" />
      <path className="hull" d="M0 1.8Q1.2 2.1 2.4 2.3L3 2.4L5.8 2.8Q8 2.84 10 2.68L12.9 2.42V1.44L10.6 1.26L5 1.2L2.6 1.42Q1 1.6 0 1.8Z" />
      <path className="panel" d="M0 1.8L4.4 1.9M2 2.24V1.48M7 2.82V1.24M9.6 2.7V1.24M11.6 2.54V1.34" />
      <path className="glass" d="M2.9 2.38Q3.6 2.86 4.4 3Q5.3 3 6 2.79L5.5 2.6L3.1 2.3Z" />
      <path className="body" d="M4.5 2.3L4.8 1.34L7.4 1.24L8.2 1.7L7.4 2.3Z" />
      <path className="intake" d="M4.5 2.3L4.8 1.34L5.08 1.33L4.8 2.3Z" />
      <path className="body" d="M4.8 2.3Q8 2.48 10.7 2.28L10.8 2.16L8 2.16Z" />
      <path className="body" d="M11.2 1.98L13.6 2.04H14.33L14 1.9L12 1.86Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M4.6 .8L6.6 1.3L9 4.5V4.72H10.4V4.4L10.8 .8Z" />
        <path className="panel" d="M7 1.7L9.1 4.4M9.9 .9L9.7 4.5M9.8 2.7H10.6" />
        <path className="body" d="M11.1 .5L13 2.4H13.9L14.33 2.1L13.7 .46Z" />
        <path className="body" d="M4.5 .66L4.7 1.02L7.6 1.12L10.6 .92V.5H4.5Z" />
        <path className="intake" d="M4.5 .66L4.7 1.02L4.98 1.03L4.78 .67Z" />
      </Mirror>
      <path className="body dark" d="M12.9 -.56V.56L14.1 .42V-.42Z" />
      <path className="hull" d="M0 0L1.4 -.34L3 -.58L5 -.7L9 -.74L12.9 -.58V.58L9 .74L5 .7L3 .58L1.4 .34Z" />
      <path className="glass" d="M2.9 0Q3.2 .36 4.1 .42Q5.3 .38 6 0Q5.3 -.38 4.1 -.42Q3.2 -.36 2.9 0Z" />
      <path className="panel" d="M2 -.43V.43M7 -.72V.72M11.6 -.64V.64" />
      <path className="body" d="M9.4 0L11 -.07H13.7L14.1 0L13.7 .07H11Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M.8 1.3L1.24 .5" />
        <path className="tyre" d="M1.1 .05Q1.22 -.04 1.34 .05V.71Q1.22 .8 1.1 .71Z" />
        <path className="body" d="M.5 1.4L.86 .86H.94L.72 1.46Z" />
        <path className="body" d="M.5 2.32H.98L1.12 1.9L.92 1.34H.5Z" />
        <path className="intake" d="M.7 2.2H.92L1.02 1.88L.86 1.46H.7Z" />
        <path className="body" d="M.9 2.3L4.72 2.22V2.14L.96 2.1Z" />
        <path className="body" d="M.7 2L2.4 1.98V1.92L.7 1.88Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.02 .04Q.09 -.04 .16 .04V.5Q.09 .58 .02 .5Z" />
      </Mirror>
      <path className="body" d="M-.06 2.6L-.03 4.57H.03L.06 2.6Z" />
      <path className="hull" d="M0 1.2Q.54 1.24 .74 1.9Q.7 2.5 .4 2.72Q0 2.88 -.4 2.72Q-.7 2.5 -.74 1.9Q-.54 1.24 0 1.2Z" />
      <path className="glass" d="M-.42 2.46Q-.38 3 0 3Q.38 3 .42 2.46Q0 2.32 -.42 2.46Z" />
    </g>
  ),
}
