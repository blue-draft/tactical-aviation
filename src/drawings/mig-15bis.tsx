import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig15bis: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M1.7 1V.3M5.1 1.2V.35" />
      <circle className="tyre" cx="1.7" cy="0.24" r="0.24" />
      <circle className="hub" cx="1.7" cy="0.24" r="0.115" />
      <circle className="tyre" cx="5.1" cy="0.33" r="0.33" />
      <circle className="hub" cx="5.1" cy="0.33" r="0.158" />
      <path className="body" d="M5.6 2.2L6.6 2.36L8.1 3.7H9.1L8.9 3.1L8.2 1.9Z" />
      <path className="panel" d="M8.7 3.6L7.8 2.1" />
      <path className="hull" d="M0 1.12V1.94Q1 2.2 2.2 2.26L4.6 2.34Q6.4 2.24 8.2 1.92V1.4Q6.6 .92 4.6 .82H2Q.8 .88 0 1.12Z" />
      <path className="body dark" d="M8 1.95L8.25 1.9V1.42L8 1.35Z" />
      <path className="intake" d="M0 1.12V1.94L.14 1.98V1.08Z" />
      <path className="panel" d="M1.4 2.2V.86M4.6 2.34V.82M6.4 2.2V.98" />
      <path className="glass" d="M2 2.24Q2.4 2.68 2.9 2.78Q3.7 2.78 4.3 2.32Z" />
      <path className="panel" d="M2.7 2.72V2.28" />
      <path className="body" d="M2.8 1.46Q5 1.66 7.6 1.46Q5 1.32 2.8 1.46Z" />
      <path className="body" d="M7.7 3.06L9.6 3.14L10.1 3.1L8.9 2.98Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.9 .6L6.05 4.85Q6.25 5.0425 6.5 5.0425H7.3Q7.5 5 7.45 4.8L5.7 .5Z" />
        <path className="panel" d="M4.3 2.4H6.3M5.3 3.8H6.9M5.6 1.2L7 4.8M6 2.7H6.6" />
      </Mirror>
      <path className="body dark" d="M8 -.32V.32L8.25 .26V-.26Z" />
      <path className="hull" d="M0 -.4Q1.4 -.66 2.8 -.72H4.8Q6.6 -.62 8.1 -.3V.3Q6.6 .62 4.8 .72H2.8Q1.4 .66 0 .4Z" />
      <path className="intake" d="M0 -.4V.4L.14 .43V-.43Z" />
      <path className="panel" d="M1.4 -.61V.61M4.6 -.72V.72M6.4 -.6V.6" />
      <path className="glass" d="M2 0Q2.2 .32 2.9 .36Q3.8 .32 4.3 0Q3.8 -.32 2.9 -.36Q2.2 -.32 2 0Z" />
      <Mirror axis="y">
        <path className="body" d="M7.7 .05L9.1 1.5Q9.2 1.58 9.4 1.58H9.95L10.102 1.5L10.05 1.36L8.95 .05Z" />
        <path className="panel" d="M8.6 .1L9.8 1.5" />
      </Mirror>
      <path className="body" d="M5.6 0L6.6 -.05H8.9L9.1 0L8.9 .05H6.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.5 1.4L1.9 .4" />
        <path className="tyre" d="M1.8 .05Q1.9 -.04 2 .05V.61Q1.9 .7 1.8 .61Z" />
        <path className="body" d="M.6 1.56L5.0425 1.42V1.34L.6 1.36Z" />
        <path className="panel" d="M2.4 1.62V1.4M3.8 1.56V1.36" />
        <path className="body" d="M.03 3.1L1.58 3.16V3.08L.03 3Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.44Q0 .52 -.09 .44Z" />
      <path className="body" d="M-.05 2.2L-.03 3.7H.03L.05 2.2Z" />
      <path className="hull" d="M0 0.82Q0.298 0.82 0.509 1.04Q0.72 1.26 0.72 1.57Q0.72 1.881 0.509 2.1Q0.298 2.32 0 2.32Q-0.298 2.32 -0.509 2.1Q-0.72 1.881 -0.72 1.57Q-0.72 1.26 -0.509 1.04Q-0.298 0.82 0 0.82Z" />
      <path className="intake" d="M0 1.11Q0.17 1.11 0.29 1.233Q0.41 1.356 0.41 1.53Q0.41 1.704 0.29 1.827Q0.17 1.95 0 1.95Q-0.17 1.95 -0.29 1.827Q-0.41 1.704 -0.41 1.53Q-0.41 1.356 -0.29 1.233Q-0.17 1.11 0 1.11Z" />
      <path className="body" d="M-.05 1.94V1.12H.05V1.94Z" />
      <path className="glass" d="M-.34 2.24Q-.3 2.78 0 2.78Q.3 2.78 .34 2.24Q0 2.36 -.34 2.24Z" />
    </g>
  ),
}
