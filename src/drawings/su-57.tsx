import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const su57: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M5.3 1.5V.35M12.6 1.5V.45M11.8 1.4L12.5 .9" />
      <circle className="tyre" cx="5.3" cy="0.34" r="0.34" />
      <circle className="hub" cx="5.3" cy="0.34" r="0.163" />
      <circle className="tyre" cx="12.6" cy="0.5" r="0.5" />
      <circle className="hub" cx="12.6" cy="0.5" r="0.24" />
      <path className="body" d="M14.6 2.4L15.4 2.78L17.1 4.6H18.1L18.6 3.9L17.8 2.1Z" />
      <path className="body dark" d="M17.2 2.4L19.2 2.2V1.44L17.2 1.24Z" />
      <path className="panel" d="M18.2 2.3V1.34" />
      <path className="hull" d="M0 1.9Q1.2 2.24 2.6 2.44L3.6 2.58L6.8 2.96Q9 2.94 11 2.74L15 2.46L19.6 2.22L20.1 2.08L19.4 1.9L15 1.7L10 1.6L6 1.4L3 1.44Q1.2 1.6 0 1.9Z" />
      <path className="panel" d="M0 1.9L6 1.98M2.4 2.4V1.5M7.8 2.94V2.2M10.6 2.76V2.3M14.4 2.5V2.1" />
      <path className="glass" d="M3.4 2.56Q4.3 3.04 5.2 3.14Q6.2 3.16 7.1 2.94L6.6 2.72L3.7 2.48Z" />
      <path className="panel" d="M4.6 3L4.8 2.6" />
      <path className="body" d="M7.6 2.1L8.7 1.06L12 1.02L17.2 1.24V2.24L13 2.3L8.6 2.26Z" />
      <path className="intake" d="M7.6 2.1L8.7 1.06L9.02 1.05L7.98 2.12Z" />
      <path className="panel" d="M10.6 2.26V1.04M13.4 2.3V1.08M15.6 2.26V1.18" />
      <path className="body" d="M6 2.14Q10 2.52 16.2 2.3L16.4 2.18L10 2.16Z" />
      <path className="body" d="M15.8 2.1L18.8 2.16H19.8L19.4 2.02L17.4 1.96Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M17.2 1.14V2.24L19.2 2.08V1.28Z" />
        <path className="body" d="M9 2.8L13.3 6.5L14 7.05H15.2L15.5 6.7L16.4 2.7V0H9Z" />
        <path className="panel" d="M9.7 3L13.7 6.7M15 2.8L14.8 6.8M14.7 4.8H15.9" />
        <path className="body" d="M15.8 2.6L18.4 5.2H19.3L19.8 4.7L18.6 2.1Z" />
        <path className="hull" d="M5.4 .8L6.6 1.7L9 2.84L10.6 2.9L16.4 2.7L17.2 2.34V.4L15 0H5.4Z" />
        <path className="panel" d="M6.6 1.7L8.6 1.5L9 2.84M10.6 .7V2.88M13.4 .5V2.8M15.6 .4V2.74M9.6 1.6H17" />
        <path className="body" d="M14.6 2.2L17.1 3H18.1L18.6 2.82L17.8 2.2L16.4 2.06Z" />
      </Mirror>
      <path className="hull" d="M0 0L2.6 -.6L5.6 -.9L8 -.86L12 -.6L17 -.46L19.6 -.26L20.1 0L19.6 .26L17 .46L12 .6L8 .86L5.6 .9L2.6 .6Z" />
      <path className="glass" d="M3.4 0Q3.7 .4 4.8 .48Q6.2 .44 7.1 0Q6.2 -.44 4.8 -.48Q3.7 -.4 3.4 0Z" />
      <path className="panel" d="M4.6 -.47Q4.4 0 4.6 .47M2 -.46V.46" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.4V.3" />
      <Mirror axis="x">
        <path className="gear" d="M2 1.2V.5" />
        <path className="tyre" d="M1.84 .05Q2 -.04 2.16 .05V.95Q2 1.04 1.84 .95Z" />
        <path className="body" d="M2.08 2.3L2.92 4.6H3.02L2.34 2.26Z" />
        <path className="body" d="M2.4 2.12L5.2 2.08V2.02L2.4 1.98Z" />
        <path className="body" d="M.6 2.46L2.7 2.3L7.05 2.2V2.14L2.7 2.1L.6 2Z" />
        <path className="body" d="M1 2.12H2.44L2.3 1.12Q2.28 1.04 2.18 1.04H1.24Q1.14 1.04 1.12 1.12Z" />
        <path className="intake" d="M1.18 1.98H2.26L2.14 1.24Q2.12 1.18 2.06 1.18H1.36Q1.3 1.18 1.28 1.24Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.05 .04Q.15 -.04 .25 .04V.64Q.15 .72 .05 .64Z" />
      </Mirror>
      <path className="hull" d="M0 1.38Q.56 1.42 .9 1.96L.62 2.5Q.4 2.94 0 2.98Q-.4 2.94 -.62 2.5L-.9 1.96Q-.56 1.42 0 1.38Z" />
      <path className="glass" d="M-.48 2.62Q-.44 3.16 0 3.16Q.44 3.16 .48 2.62Q0 2.48 -.48 2.62Z" />
      <path className="panel" d="M-.9 1.96H.9" />
    </g>
  ),
}
