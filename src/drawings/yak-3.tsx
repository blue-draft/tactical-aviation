import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const yak3: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2 1.2V.4" />
      <path className="gear" d="M7.2 1.3V.95" />
      <path className="tyre" d="M7.25 0.77Q7.304 0.77 7.342 0.808Q7.38 0.846 7.38 0.9Q7.38 0.954 7.342 0.992Q7.304 1.03 7.25 1.03Q7.196 1.03 7.158 0.992Q7.12 0.954 7.12 0.9Q7.12 0.846 7.158 0.808Q7.196 0.77 7.25 0.77Z" />
      <circle className="tyre" cx="2" cy="0.3" r="0.3" />
      <circle className="hub" cx="2" cy="0.3" r="0.144" />
      <path className="body dark" d="M0.45 1.54L0.4 1.99L0.47 2.29H0.53L0.6 1.99L0.57 1.54Z" />
      <path className="body dark" d="M0.45 1.54L0.4 0.64L0.47 0.04H0.53L0.6 0.64L0.57 1.54Z" />
      <path className="body" d="M6.5 1.8L7.2 1.98Q7.45 2.4 7.8 2.42Q8.35 2.36 8.45 1.95L8.5 1.6Q8.4 1.4 8.1 1.36Z" />
      <path className="panel" d="M7.9 2.41L7.95 1.4" />
      <path className="hull" d="M0 1.54Q.2 1.84 .65 1.92L2.4 2.02L4 2.1Q6.4 1.98 8.1 1.7V1.4Q7 1.16 6.1 1.1L5.8 .9H4.7L4.4 1.02H2.4L1.1 1.1Q.3 1.22 0 1.54Z" />
      <path className="intake" d="M4.4 1.02L4.7 .9H4.85L4.6 1.04Z" />
      <path className="panel" d="M.65 1.92V1.18M2.5 2.03V1.02M1 1.76H2.3M6 2V1.1M3.8 2.09V1.02" />
      <path className="glass" d="M3.5 2.07Q3.8 2.32 4.1 2.38Q4.9 2.38 5.5 2.05Z" />
      <path className="panel" d="M4 2.36V2.1M4.7 2.35V2.09" />
      <path className="body" d="M2 1.16Q3 1.3 4.4 1.16Q3 1.04 2 1.16Z" />
      <path className="body" d="M6.8 1.8L7.9 1.84L7.95 1.76L6.9 1.72Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2 .4L2.25 1.1L2.7 4.2Q2.78 4.6 3.1 4.6H3.3Q3.7 4.5 3.7 4.1L4.4 .4Z" />
        <path className="panel" d="M3.6 1.2L3.4 4.3M3.68 2.4H4.03M2.75 1L3 4.2" />
        <path className="body" d="M6.7 .1L7.05 1.45Q7.12 1.7 7.35 1.7H7.55Q7.9 1.6 7.9 1.3L7.95 .06Z" />
        <path className="panel" d="M7.5 .1V1.68" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M.45 0L.4 .7L.47 1.3H.53L.6 .7L.57 0Z" />
      </Mirror>
      <path className="hull" d="M0 0Q.15 -.28 .65 -.36L2.4 -.42H4.6L6.6 -.22L8.3 -.04V.04L6.6 .22L4.6 .42H2.4L.65 .36Q.15 .28 0 0Z" />
      <path className="glass" d="M3.5 0Q3.7 .28 4.2 .31Q5.1 .27 5.5 0Q5.1 -.27 4.2 -.31Q3.7 -.28 3.5 0Z" />
      <path className="panel" d="M.65 -.36V.36M2.5 -.42V.42M6 -.29V.29M4 -.3V.3M4.7 -.3V.3" />
      <path className="body" d="M6.5 0L7.3 -.05H8.3L8.5 0L8.3 .05H7.3Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <Mirror axis="x">
        <path className="gear" d="M1.4 1.2L1.32 .4" />
        <path className="tyre" d="M1.2 .05Q1.3 -.04 1.4 .05V.55Q1.3 .64 1.2 .55Z" />
        <path className="body" d="M.3 1.22L4.6 1.74V1.67L.3 1.02Z" />
        <path className="body" d="M.03 1.84H1.7V1.76H.03Z" />
      </Mirror>
      <path className="body" d="M-.05 1.9L-.03 2.42H.03L.05 1.9Z" />
      <path className="body" d="M-.32 1.1L-.26 .9H.26L.32 1.1Z" />
      <path className="intake" d="M-.24 1.06L-.2 .94H.2L.24 1.06Z" />
      <path className="hull" d="M0 1.03Q0.174 1.03 0.297 1.176Q0.42 1.323 0.42 1.53Q0.42 1.737 0.297 1.884Q0.174 2.03 0 2.03Q-0.174 2.03 -0.297 1.884Q-0.42 1.737 -0.42 1.53Q-0.42 1.323 -0.297 1.176Q-0.174 1.03 0 1.03Z" />
      <path className="glass" d="M-.28 1.96Q-.24 2.38 0 2.38Q.24 2.38 .28 1.96Q0 2.1 -.28 1.96Z" />
      <path className="body dark" d="M-0.066 1.39L-0.11 0.715L-0.05 0.04L0.049 0.04L0.11 0.715L0.066 1.39Z" />
      <path className="body dark" d="M0.163 1.558L0.769 1.857L1.324 2.247L1.274 2.333L0.659 2.048L0.097 1.672Z" />
      <path className="body dark" d="M-0.097 1.672L-0.659 2.048L-1.274 2.333L-1.324 2.247L-0.769 1.857L-0.163 1.558Z" />
      <path className="hub" d="M0 1.27Q0.112 1.27 0.191 1.349Q0.27 1.428 0.27 1.54Q0.27 1.652 0.191 1.731Q0.112 1.81 0 1.81Q-0.112 1.81 -0.191 1.731Q-0.27 1.652 -0.27 1.54Q-0.27 1.428 -0.191 1.349Q-0.112 1.27 0 1.27Z" />
    </g>
  ),
}
