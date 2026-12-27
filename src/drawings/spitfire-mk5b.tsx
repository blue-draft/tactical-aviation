import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const spitfireMk5b: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2.5 1.5V.4" />
      <path className="gear" d="M7.9 1.5V1.15" />
      <path className="tyre" d="M7.95 0.97Q8.004 0.97 8.042 1.008Q8.08 1.046 8.08 1.1Q8.08 1.154 8.042 1.192Q8.004 1.23 7.95 1.23Q7.896 1.23 7.858 1.192Q7.82 1.154 7.82 1.1Q7.82 1.046 7.858 1.008Q7.896 0.97 7.95 0.97Z" />
      <circle className="tyre" cx="2.5" cy="0.3" r="0.3" />
      <circle className="hub" cx="2.5" cy="0.3" r="0.144" />
      <path className="body dark" d="M0.42 1.84L0.37 2.824L0.44 3.48H0.5L0.57 2.824L0.54 1.84Z" />
      <path className="body dark" d="M0.42 1.84L0.37 1.348L0.44 1.02H0.5L0.57 1.348L0.54 1.84Z" />
      <path className="body" d="M7.1 1.98L7.7 2.2Q7.95 3 8.4 3.06Q8.95 3.02 9.08 2.4L9.12 1.98Q9.05 1.6 8.6 1.52Z" />
      <path className="panel" d="M8.3 3.05L8.45 1.55" />
      <path className="hull" d="M0 1.84Q.2 2.14 .65 2.2L2.6 2.3L3.9 2.38L5.2 2.5Q7 2.24 8.6 2V1.56Q6.8 1.24 5 1.2L2.6 1.28L.9 1.42Q.2 1.52 0 1.84Z" />
      <path className="panel" d="M.65 2.2V1.46M2.7 2.3V1.28M1.1 2.02H2.5M6.4 2.34V1.26" />
      <path className="glass" d="M3.7 2.36Q4 2.72 4.35 2.8Q4.9 2.8 5.3 2.48Z" />
      <path className="panel" d="M4.1 2.72V2.38M4.75 2.8V2.44" />
      <path className="body" d="M2.4 1.46Q3.4 1.62 5 1.42Q3.4 1.32 2.4 1.46Z" />
      <path className="body dark" d="M3.3 1.36L3.45 1.14H4.4L4.7 1.36Z" />
      <path className="body" d="M7.4 2.06L8.7 2.1L8.75 2L7.5 1.98Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.4 .4L2.62 1.2Q2.75 4.6 3.4 5.4Q3.55 5.615 3.72 5.615Q4.1 5.5 4.55 4Q4.95 2.6 5 1.5L5.3 .4Z" />
        <path className="panel" d="M4.4 2.2L4 5M4.3 1.4H4.95M3.2 1.2L3.4 4.8" />
        <path className="body" d="M7.4 .1Q7.5 1.5 8.05 1.6Q8.6 1.55 8.75 .7L8.7 .06Z" />
        <path className="panel" d="M8.25 .1V1.55" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M.42 0L.38 .8L.44 1.42H.5L.56 .8L.54 0Z" />
      </Mirror>
      <path className="hull" d="M0 0Q.15 -.28 .65 -.34L2.6 -.42H5L7 -.24L8.9 -.04V.04L7 .24L5 .42H2.6L.65 .34Q.15 .28 0 0Z" />
      <path className="glass" d="M3.7 0Q3.9 .26 4.4 .3Q5 .26 5.3 0Q5 -.26 4.4 -.3Q3.9 -.26 3.7 0Z" />
      <path className="panel" d="M.65 -.34V.34M2.7 -.42V.42M6.4 -.3V.3M4.1 -.27V.27M4.75 -.28V.28" />
      <path className="body" d="M7.1 0L7.9 -.05H8.9L9.12 0L8.9 .05H7.9Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <Mirror axis="x">
        <path className="gear" d="M.5 1.4L.84 .4" />
        <path className="tyre" d="M.76 .05Q.86 -.04 .96 .05V.55Q.86 .64 .76 .55Z" />
        <path className="body dark" d="M1.3 1.5V1.24H1.9V1.54Z" />
        <path className="body" d="M.3 1.52L5.615 2.02V1.95L.3 1.3Z" />
        <path className="body" d="M.03 2.08H1.6V2H.03Z" />
      </Mirror>
      <path className="body" d="M-.05 2.2L-.03 3.06H.03L.05 2.2Z" />
      <path className="hull" d="M0 1.26Q0.174 1.26 0.297 1.424Q0.42 1.588 0.42 1.82Q0.42 2.052 0.297 2.216Q0.174 2.38 0 2.38Q-0.174 2.38 -0.297 2.216Q-0.42 2.052 -0.42 1.82Q-0.42 1.588 -0.297 1.424Q-0.174 1.26 0 1.26Z" />
      <path className="glass" d="M-.28 2.3Q-.24 2.8 0 2.8Q.24 2.8 .28 2.3Q0 2.44 -.28 2.3Z" />
      <path className="body dark" d="M0.066 1.99L0.11 2.742L0.05 3.48L-0.049 3.48L-0.11 2.742L-0.066 1.99Z" />
      <path className="body dark" d="M-0.163 1.822L-0.836 1.484L-1.445 1.063L-1.396 0.977L-0.726 1.294L-0.097 1.708Z" />
      <path className="body dark" d="M0.097 1.708L0.726 1.294L1.396 0.977L1.445 1.063L0.836 1.484L0.163 1.822Z" />
      <path className="hub" d="M0 1.59Q0.103 1.59 0.177 1.663Q0.25 1.737 0.25 1.84Q0.25 1.944 0.177 2.017Q0.103 2.09 0 2.09Q-0.103 2.09 -0.177 2.017Q-0.25 1.944 -0.25 1.84Q-0.25 1.737 -0.177 1.663Q-0.103 1.59 0 1.59Z" />
    </g>
  ),
}
