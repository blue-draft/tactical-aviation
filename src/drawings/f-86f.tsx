import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f86f: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2.6 1.2V.3M6.3 1.2V.4" />
      <circle className="tyre" cx="2.6" cy="0.28" r="0.28" />
      <circle className="hub" cx="2.6" cy="0.28" r="0.134" />
      <circle className="tyre" cx="6.3" cy="0.34" r="0.34" />
      <circle className="hub" cx="6.3" cy="0.34" r="0.163" />
      <path className="body" d="M7 2.5L8.2 2.7L9.7 4.29H10.6L10.9 4L10.4 2.1Z" />
      <path className="panel" d="M10.4 4.2L9.7 2.3" />
      <path className="hull" d="M0 1.34Q.1 1.7 .4 1.86Q1.4 2.16 2.6 2.36L5.2 2.6Q7.4 2.56 9 2.38L10.5 2.1V1.5Q9 1.04 6.6 .9H3Q1 .98 .2 1.14Z" />
      <path className="body dark" d="M10.2 2.16L10.5 2.1V1.5L10.2 1.41Z" />
      <path className="intake" d="M0 1.34Q.1 1.7 .4 1.86L.5 1.84V1.1L.2 1.14Z" />
      <path className="panel" d="M1.7 2.2V.94M5.6 2.6V.9M7.7 2.52V.98M9.2 2.36V1.14" />
      <path className="glass" d="M2.4 2.32Q2.9 2.94 3.5 3.08Q4.6 3.1 5.4 2.6L4.6 2.5Z" />
      <path className="panel" d="M3.2 3V2.42" />
      <path className="body" d="M3.6 1.3Q6 1.5 8.6 1.46Q6 1.14 3.6 1.3Z" />
      <path className="body" d="M8.7 2L10.9 2.24L11.3 2.2L10.2 1.96Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M3.5 .7L7.15 5.7Q7.4 5.955 7.7 5.955H8.5Q8.75 5.9 8.65 5.6L6.9 .7Z" />
        <path className="panel" d="M4.1 1.1L7.4 5.75M6.4 1L8.1 5.8M7.3 3.2H7.75" />
        <path className="body" d="M8.7 .4L10 2Q10.1 2.12 10.3 2.12H11.1L11.3 2L11.2 1.8L10.2 .3Z" />
        <path className="panel" d="M9.6 .5L10.8 2.05" />
      </Mirror>
      <path className="body dark" d="M10.2 -.4V.4L10.5 .34V-.34Z" />
      <path className="hull" d="M0 -.24Q.1 -.42 .5 -.46Q1.8 -.72 3.4 -.78H6.6Q8.6 -.72 10.3 -.38V.38Q8.6 .72 6.6 .78H3.4Q1.8 .72 .5 .46Q.1 .42 0 .24Z" />
      <path className="intake" d="M0 -.24Q.1 -.42 .3 -.43V.43Q.1 .42 0 .24Z" />
      <path className="panel" d="M1.7 -.67V.67M5.6 -.78V.78M7.7 -.75V.75M9.2 -.6V.6" />
      <path className="glass" d="M2.4 0Q2.6 .38 3.5 .43Q4.7 .38 5.4 0Q4.7 -.38 3.5 -.43Q2.6 -.38 2.4 0Z" />
      <path className="body" d="M7 0L8.2 -.05H10.7L10.9 0L10.7 .05H8.2Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1 1.1L1.22 .4" />
        <path className="tyre" d="M1.12 .05Q1.23 -.04 1.34 .05V.63Q1.23 .72 1.12 .63Z" />
        <path className="body" d="M.5 1.36L5.955 1.7V1.62L.5 1.08Z" />
        <path className="body" d="M.3 2.06L2.12 2.38V2.3L.3 1.96Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.52Q0 .6 -.09 .52Z" />
      <path className="body" d="M-.06 2.5L-.03 4.29H.03L.06 2.5Z" />
      <path className="hull" d="M0 0.86Q0.323 0.86 0.552 1.112Q0.78 1.364 0.78 1.72Q0.78 2.076 0.552 2.328Q0.323 2.58 0 2.58Q-0.323 2.58 -0.552 2.328Q-0.78 2.076 -0.78 1.72Q-0.78 1.364 -0.552 1.112Q-0.323 0.86 0 0.86Z" />
      <path className="intake" d="M0 1.06Q.38 1.1 .42 1.36Q.36 1.64 0 1.68Q-.36 1.64 -.42 1.36Q-.38 1.1 0 1.06Z" />
      <path className="glass" d="M-.42 2.4Q-.36 3.08 0 3.08Q.36 3.08 .42 2.4Q0 2.6 -.42 2.4Z" />
    </g>
  ),
}
