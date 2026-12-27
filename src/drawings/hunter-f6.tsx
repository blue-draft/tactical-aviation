import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const hunterF6: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2.8 1.2V.3M7.6 1.2V.4" />
      <circle className="tyre" cx="2.8" cy="0.28" r="0.28" />
      <circle className="hub" cx="2.8" cy="0.28" r="0.134" />
      <circle className="tyre" cx="7.6" cy="0.38" r="0.38" />
      <circle className="hub" cx="7.6" cy="0.38" r="0.182" />
      <path className="body" d="M9 2.44L10.6 2.62L12 4.01H12.9L13.4 3.4L13.1 2.1Z" />
      <path className="panel" d="M13 3.6L12.3 2.2" />
      <path className="hull" d="M0 1.7Q1 2.08 2.4 2.3L5 2.56Q8 2.6 10.4 2.42L13.4 2.14V1.66Q11 1.1 8 1.02H3.6Q1 1.24 0 1.7Z" />
      <path className="body dark" d="M13.4 2.14L13.98 2.06V1.72L13.4 1.66Z" />
      <path className="panel" d="M.9 2V1.38M3.9 2.48V1.02M6.6 2.58V1.02M9.4 2.5V1.08M11.6 2.32V1.32" />
      <path className="glass" d="M2.3 2.28Q2.9 2.82 3.5 2.92Q4.5 2.92 5.2 2.56L4.4 2.44Z" />
      <path className="panel" d="M3.2 2.86V2.42" />
      <path className="body" d="M4.8 1.86Q6 2.08 8.4 1.96L10.3 1.8Q7 1.64 4.8 1.86Z" />
      <path className="intake" d="M4.8 1.86L5.6 2V1.74Z" />
      <path className="body" d="M11 2.44L13.1 2.58L13.3 2.48L12.2 2.36Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M4.9 .6L5.3 1.5L7.6 3.4L7.5 3.55L9 4.9Q9.2 5.13 9.5 5.13H10Q10.3 5.05 10.2 4.8L9.3 1V.5Z" />
        <path className="intake" d="M4.9 .62L5.3 1.5L5.5 1.66L5.3 .64Z" />
        <path className="panel" d="M8.6 1L9.6 4.8M9 2.8H9.7M6.4 2.2L9 4.6" />
      </Mirror>
      <path className="body dark" d="M13.3 -.38V.38L13.98 .3V-.3Z" />
      <path className="hull" d="M0 0Q1 -.4 2.6 -.6L4.8 -.7H9Q11.4 -.68 13.4 -.36V.36Q11.4 .68 9 .7H4.8L2.6 .6Q1 .4 0 0Z" />
      <path className="panel" d="M.9 -.33V.33M3.9 -.66V.66M6.6 -.7V.7M9.4 -.7V.7M11.6 -.58V.58" />
      <path className="glass" d="M2.3 0Q2.5 .34 3.5 .4Q4.6 .36 5.2 0Q4.6 -.36 3.5 -.4Q2.5 -.34 2.3 0Z" />
      <Mirror axis="y">
        <path className="body" d="M11 .05L12.4 1.7Q12.5 1.8 12.7 1.8H13.1Q13.35 1.75 13.3 1.5L12.8 .05Z" />
        <path className="panel" d="M12.2 .1L12.9 1.7" />
      </Mirror>
      <path className="body" d="M9 0L10.6 -.06H13.1L13.4 0L13.1 .06H10.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.9 1.7L2.2 .4" />
        <path className="tyre" d="M2.09 .05Q2.2 -.04 2.31 .05V.71Q2.2 .8 2.09 .71Z" />
        <path className="body" d="M.5 2.06L1.5 1.98L5.13 1.78V1.7L1.5 1.7L.5 1.6Z" />
        <path className="intake" d="M.68 1.98L1.4 1.9L.68 1.68Z" />
        <path className="body" d="M.03 2.52L1.8 2.56V2.48L.03 2.42Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.52Q0 .6 -.09 .52Z" />
      <path className="body" d="M-.06 2.4L-.03 4.01H.03L.06 2.4Z" />
      <path className="hull" d="M0 1.01Q0.29 1.01 0.495 1.238Q0.7 1.467 0.7 1.79Q0.7 2.113 0.495 2.342Q0.29 2.57 0 2.57Q-0.29 2.57 -0.495 2.342Q-0.7 2.113 -0.7 1.79Q-0.7 1.467 -0.495 1.238Q-0.29 1.01 0 1.01Z" />
      <path className="glass" d="M-.4 2.38Q-.34 2.92 0 2.92Q.34 2.92 .4 2.38Q0 2.56 -.4 2.38Z" />
    </g>
  ),
}
