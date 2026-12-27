import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const bf109g: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M1.9 1.2V.4" />
      <path className="gear" d="M7.5 1.4V1" />
      <path className="tyre" d="M7.55 0.82Q7.604 0.82 7.642 0.858Q7.68 0.896 7.68 0.95Q7.68 1.004 7.642 1.042Q7.604 1.08 7.55 1.08Q7.496 1.08 7.458 1.042Q7.42 1.004 7.42 0.95Q7.42 0.896 7.458 0.858Q7.496 0.82 7.55 0.82Z" />
      <circle className="tyre" cx="1.9" cy="0.33" r="0.33" />
      <circle className="hub" cx="1.9" cy="0.33" r="0.158" />
      <path className="body dark" d="M0.45 1.57L0.4 2.02L0.47 2.32H0.53L0.6 2.02L0.57 1.57Z" />
      <path className="body dark" d="M0.45 1.57L0.4 0.67L0.47 0.07H0.53L0.6 0.67L0.57 1.57Z" />
      <path className="body" d="M6.9 1.8L7.6 2.02L8 2.52Q8.05 2.6 8.2 2.6H8.45Q8.9 2.5 8.95 2L8.88 1.6L8.4 1.4Z" />
      <path className="panel" d="M8.35 2.6L8.3 1.45" />
      <path className="hull" d="M0 1.57Q.2 1.86 .65 1.94L2.4 2.04L3.5 2.08L4.9 2.2Q6.8 2 8.4 1.76V1.42Q6.6 1.08 4.6 1L2.4 1L1.2 1.02Q.3 1.22 0 1.57Z" />
      <path className="body dark" d="M1.1 1.04L1.25 .84H1.9L2.2 1.01Z" />
      <path className="panel" d="M.65 1.94V1.2M2.6 2.05V1M1 1.5H2.4M3.6 2.08V1M6.2 2.06V1.09" />
      <path className="body" d="M2.1 1.96Q2.4 2.14 2.75 2.05Z" />
      <path className="glass" d="M3.4 2.07L3.75 2.42H4.6L5 2.19Z" />
      <path className="panel" d="M3.75 2.42V2.1M4.2 2.42V2.13M4.6 2.42V2.17" />
      <path className="body" d="M2.2 1.22Q3.1 1.36 4.4 1.2Q3.1 1.1 2.2 1.22Z" />
      <path className="body" d="M7.3 2.08L8.35 2.14L8.4 2.06L7.4 2Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.2 .4L2.62 4.6Q2.7 4.9625 3 4.9625H3.4Q3.7 4.9 3.7 4.6L4.4 .4Z" />
        <path className="panel" d="M3.55 1.2L3.4 4.8M3.7 2.6H4.03M2.8 1L2.95 4.4" />
        <path className="body" d="M7.2 .1L7.5 1.35Q7.55 1.5 7.75 1.5H8.05Q8.3 1.45 8.3 1.2L8.4 .06Z" />
        <path className="panel" d="M7.95 .1V1.48" />
      </Mirror>
      <Mirror axis="y">
        <path className="body dark" d="M.45 0L.4 .7L.47 1.3H.53L.6 .7L.57 0Z" />
      </Mirror>
      <path className="hull" d="M0 0Q.15 -.28 .65 -.36L2.4 -.42H4.6L6.8 -.22L8.7 -.04V.04L6.8 .22L4.6 .42H2.4L.65 .36Q.15 .28 0 0Z" />
      <path className="glass" d="M3.4 -.2V.2L3.75 .27H4.6L5 .12V-.12L4.6 -.27H3.75Z" />
      <path className="panel" d="M.65 -.36V.36M2.6 -.42V.42M6.2 -.28V.28M3.75 -.27V.27M4.2 -.27V.27M4.6 -.27V.27" />
      <path className="body" d="M6.9 0L7.7 -.05H8.75L8.95 0L8.75 .05H7.7Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <Mirror axis="x">
        <path className="gear" d="M.4 1.2L.94 .4" />
        <path className="tyre" d="M.86 .05Q.96 -.04 1.06 .05V.61Q.96 .7 .86 .61Z" />
        <path className="body dark" d="M1.3 1.3V1.08H2V1.36Z" />
        <path className="body" d="M.3 1.3L4.9625 1.84V1.77L.3 1.08Z" />
        <path className="body" d="M.03 2.12H1.5V2.04H.03Z" />
      </Mirror>
      <path className="body" d="M-.05 2L-.03 2.6H.03L.05 2Z" />
      <path className="body dark" d="M-.3 1.08L-.24 .86H.24L.3 1.08Z" />
      <path className="hull" d="M0 1.01Q0.174 1.01 0.297 1.168Q0.42 1.326 0.42 1.55Q0.42 1.774 0.297 1.932Q0.174 2.09 0 2.09Q-0.174 2.09 -0.297 1.932Q-0.42 1.774 -0.42 1.55Q-0.42 1.326 -0.297 1.168Q-0.174 1.01 0 1.01Z" />
      <path className="glass" d="M-.27 2L-.2 2.42H.2L.27 2Q0 2.12 -.27 2Z" />
      <path className="body dark" d="M-0.066 1.42L-0.11 0.745L-0.05 0.07L0.049 0.07L0.11 0.745L0.066 1.42Z" />
      <path className="body dark" d="M0.163 1.588L0.769 1.887L1.324 2.277L1.274 2.363L0.659 2.078L0.097 1.702Z" />
      <path className="body dark" d="M-0.097 1.702L-0.659 2.078L-1.274 2.363L-1.324 2.277L-0.769 1.887L-0.163 1.588Z" />
      <path className="hub" d="M0 1.29Q0.116 1.29 0.198 1.372Q0.28 1.454 0.28 1.57Q0.28 1.686 0.198 1.768Q0.116 1.85 0 1.85Q-0.116 1.85 -0.198 1.768Q-0.28 1.686 -0.28 1.57Q-0.28 1.454 -0.198 1.372Q-0.116 1.29 0 1.29Z" />
    </g>
  ),
}
