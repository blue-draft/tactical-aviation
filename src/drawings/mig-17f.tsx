import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const mig17f: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M1.8 1V.3M5.2 1.2V.35" />
      <circle className="tyre" cx="1.8" cy="0.24" r="0.24" />
      <circle className="hub" cx="1.8" cy="0.24" r="0.115" />
      <circle className="tyre" cx="5.2" cy="0.33" r="0.33" />
      <circle className="hub" cx="5.2" cy="0.33" r="0.158" />
      <path className="body" d="M6.6 2.2L7.6 2.36L9.1 3.8H10.1L9.9 3.2L9.3 1.9Z" />
      <path className="panel" d="M9.7 3.7L8.8 2.1" />
      <path className="body" d="M7.6 1.1L8 .72H8.9L9.3 1.2Z" />
      <path className="hull" d="M0 1.14V1.96Q1 2.22 2.2 2.28L5 2.34Q7.4 2.24 9.4 1.94V1.3Q7.4 .92 5 .84H2Q.8 .9 0 1.14Z" />
      <path className="body dark" d="M9.2 1.97L9.8 1.86V1.36L9.2 1.26Z" />
      <path className="intake" d="M0 1.14V1.96L.14 2V1.1Z" />
      <path className="panel" d="M1.4 2.22V.88M5 2.34V.84M7 2.24V.94" />
      <path className="glass" d="M2.1 2.27Q2.5 2.7 3 2.8Q3.8 2.8 4.4 2.34Z" />
      <path className="panel" d="M2.8 2.75V2.3" />
      <path className="body" d="M2.8 1.46Q5 1.66 8.2 1.44Q5 1.3 2.8 1.46Z" />
      <path className="body" d="M8.7 3.16L10.8 3.24L11.264 3.2L9.9 3.06Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M2.6 .6L4.9 2.8L6.9 4.6Q7.15 4.814 7.4 4.814H8.1Q8.35 4.75 8.25 4.55L6.1 1.6L5.9 .5Z" />
        <path className="panel" d="M4 1.8H6.3M5 2.8H7M6.1 3.8H7.7M6 1.9L7.8 4.6" />
      </Mirror>
      <path className="body dark" d="M9.2 -.42V.42L9.8 .34V-.34Z" />
      <path className="hull" d="M0 -.4Q1.4 -.66 2.8 -.72H5.4Q7.6 -.64 9.3 -.4V.4Q7.6 .64 5.4 .72H2.8Q1.4 .66 0 .4Z" />
      <path className="intake" d="M0 -.4V.4L.14 .43V-.43Z" />
      <path className="panel" d="M1.4 -.61V.61M5 -.72V.72M7 -.66V.66" />
      <path className="glass" d="M2.1 0Q2.3 .32 3 .36Q3.9 .32 4.4 0Q3.9 -.32 3 -.36Q2.3 -.32 2.1 0Z" />
      <Mirror axis="y">
        <path className="body" d="M8.7 .05L10.2 1.5Q10.3 1.58 10.5 1.58H11.1L11.264 1.5L11.2 1.36L10 .05Z" />
        <path className="panel" d="M9.6 .1L10.9 1.5" />
      </Mirror>
      <path className="body" d="M6.6 0L7.6 -.05H9.9L10.1 0L9.9 .05H7.6Z" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.5 1.4L1.9 .4" />
        <path className="tyre" d="M1.8 .05Q1.9 -.04 2 .05V.61Q1.9 .7 1.8 .61Z" />
        <path className="body" d="M.6 1.56L4.814 1.36V1.28L.6 1.36Z" />
        <path className="panel" d="M1.8 1.66V1.42M2.8 1.6V1.38M3.8 1.54V1.32" />
        <path className="body" d="M.03 3.2L1.58 3.26V3.18L.03 3.1Z" />
      </Mirror>
      <path className="tyre" d="M-.09 .04Q0 -.04 .09 .04V.44Q0 .52 -.09 .44Z" />
      <path className="body" d="M-.05 2.2L-.03 3.8H.03L.05 2.2Z" />
      <path className="body" d="M-.04 1V.72H.04V1Z" />
      <path className="hull" d="M0 0.83Q0.298 0.83 0.509 1.05Q0.72 1.27 0.72 1.58Q0.72 1.891 0.509 2.11Q0.298 2.33 0 2.33Q-0.298 2.33 -0.509 2.11Q-0.72 1.891 -0.72 1.58Q-0.72 1.27 -0.509 1.05Q-0.298 0.83 0 0.83Z" />
      <path className="intake" d="M0 1.13Q0.17 1.13 0.29 1.253Q0.41 1.376 0.41 1.55Q0.41 1.724 0.29 1.847Q0.17 1.97 0 1.97Q-0.17 1.97 -0.29 1.847Q-0.41 1.724 -0.41 1.55Q-0.41 1.376 -0.29 1.253Q-0.17 1.13 0 1.13Z" />
      <path className="body" d="M-.05 1.96V1.14H.05V1.96Z" />
      <path className="glass" d="M-.34 2.26Q-.3 2.8 0 2.8Q.3 2.8 .34 2.26Q0 2.38 -.34 2.26Z" />
    </g>
  ),
}
