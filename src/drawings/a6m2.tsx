import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const a6m2: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M2.2 1.3V.4" />
      <path className="gear" d="M7.8 1.5V1.05" />
      <path className="tyre" d="M7.85 0.87Q7.904 0.87 7.942 0.908Q7.98 0.946 7.98 1Q7.98 1.054 7.942 1.092Q7.904 1.13 7.85 1.13Q7.796 1.13 7.758 1.092Q7.72 1.054 7.72 1Q7.72 0.946 7.758 0.908Q7.796 0.87 7.85 0.87Z" />
      <circle className="tyre" cx="2.2" cy="0.3" r="0.3" />
      <circle className="hub" cx="2.2" cy="0.3" r="0.144" />
      <path className="body dark" d="M0.22 1.6L0.17 2.035L0.24 2.325H0.3L0.37 2.035L0.34 1.6Z" />
      <path className="body dark" d="M0.22 1.6L0.17 0.73L0.24 0.15H0.3L0.37 0.73L0.34 1.6Z" />
      <path className="body" d="M6.7 1.94L7.5 2.2L7.95 2.95Q8.05 3.05 8.2 3.05Q8.6 3 8.65 2.2L8.7 1.7L8.3 1.6Z" />
      <path className="panel" d="M8.1 3.04L8.15 1.7" />
      <path className="hull" d="M0 1.6Q.06 1.76 .3 1.82V1.98Q.45 2.16 1 2.18L2.6 2.24L5.6 2.28Q7.4 2.06 8.7 1.82L9.06 1.66L8.6 1.52Q6.8 1.14 4.6 1.06H2L1 1.04Q.45 1.06 .3 1.24V1.4Q.06 1.46 0 1.6Z" />
      <path className="body dark" d="M.3 1.24V1.98Q.45 2.16 1 2.18L1.55 2.2V1.04H1Q.45 1.06 .3 1.24Z" />
      <path className="panel" d="M1.9 2.21V1.05M6.2 2.22V1.1M4.8 2.27V1.07" />
      <path className="glass" d="M2.7 2.24L3.15 2.6Q3.8 2.72 4.6 2.62L5.7 2.27Z" />
      <path className="panel" d="M3.15 2.6V2.25M3.6 2.67V2.26M4.1 2.68V2.26M4.6 2.62V2.26M5.1 2.45V2.27" />
      <path className="body" d="M1.9 1.3Q3 1.46 4.6 1.26Q3 1.16 1.9 1.3Z" />
      <path className="body" d="M6.8 1.94L8.1 1.98L8.15 1.9L6.9 1.86Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M1.95 .4L2.3 4.8Q2.4 5.9 2.95 6Q3.4 5.95 3.5 5L4.5 .4Z" />
        <path className="panel" d="M3.75 1L3.2 5.4M3.6 2.4H4.07M2.5 1L2.75 5.2" />
        <path className="body" d="M6.7 .1L7.05 2Q7.15 2.25 7.4 2.25Q7.8 2.2 7.9 1.7L8.15 .06Z" />
        <path className="panel" d="M7.65 .1L7.55 2.2" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M.22 0L.17 .7L.24 1.256H.3L.37 .7L.34 0Z" />
      </Mirror>
      <path className="hull" d="M0 0Q.06 -.16 .3 -.2V-.4Q.45 -.56 1 -.58H1.55L4.4 -.5L6.8 -.28L9.06 0L6.8 .28L4.4 .5L1.55 .58H1Q.45 .56 .3 .4V.2Q.06 .16 0 0Z" />
      <path className="body dark" d="M.3 -.4V.4Q.45 .56 1 .58H1.55V-.58H1Q.45 -.56 .3 -.4Z" />
      <path className="glass" d="M2.7 0Q2.8 .28 3.2 .32H4.6Q5.3 .24 5.7 0Q5.3 -.24 4.6 -.32H3.2Q2.8 -.28 2.7 0Z" />
      <path className="panel" d="M6.2 -.34V.34M3.15 -.31V.31M3.6 -.32V.32M4.1 -.32V.32M4.6 -.32V.32" />
      <path className="body" d="M6.7 0L7.6 -.05H8.5L8.7 0L8.5 .05H7.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <Mirror axis="x">
        <path className="gear" d="M1.74 1.4V.4" />
        <path className="tyre" d="M1.64 .05Q1.74 -.04 1.84 .05V.55Q1.74 .64 1.64 .55Z" />
        <path className="body" d="M.4 1.34L6 1.98V1.91L.4 1.1Z" />
        <path className="body" d="M.03 1.98H2.25V1.9H.03Z" />
      </Mirror>
      <path className="body" d="M-.05 2.2L-.03 3.05H.03L.05 2.2Z" />
      <path className="hull" d="M0 1.03Q0.24 1.03 0.41 1.2Q0.58 1.37 0.58 1.61Q0.58 1.85 0.41 2.02Q0.24 2.19 0 2.19Q-0.24 2.19 -0.41 2.02Q-0.58 1.85 -0.58 1.61Q-0.58 1.37 -0.41 1.2Q-0.24 1.03 0 1.03Z" />
      <path className="intake" d="M0 1.17Q0.182 1.17 0.311 1.299Q0.44 1.428 0.44 1.61Q0.44 1.792 0.311 1.921Q0.182 2.05 0 2.05Q-0.182 2.05 -0.311 1.921Q-0.44 1.792 -0.44 1.61Q-0.44 1.428 -0.311 1.299Q-0.182 1.17 0 1.17Z" />
      <path className="glass" d="M-.32 2.14Q-.26 2.68 0 2.68Q.26 2.68 .32 2.14Q0 2.3 -.32 2.14Z" />
      <path className="body dark" d="M-0.066 1.45L-0.11 0.803L-0.05 0.15L0.049 0.15L0.11 0.803L0.066 1.45Z" />
      <path className="body dark" d="M0.163 1.618L0.746 1.903L1.28 2.282L1.231 2.368L0.636 2.094L0.097 1.732Z" />
      <path className="body dark" d="M-0.097 1.732L-0.636 2.094L-1.231 2.368L-1.28 2.282L-0.746 1.903L-0.163 1.618Z" />
      <path className="hub" d="M0 1.42Q0.075 1.42 0.127 1.473Q0.18 1.525 0.18 1.6Q0.18 1.675 0.127 1.727Q0.075 1.78 0 1.78Q-0.075 1.78 -0.127 1.727Q-0.18 1.675 -0.18 1.6Q-0.18 1.525 -0.127 1.473Q-0.075 1.42 0 1.42Z" />
    </g>
  ),
}
