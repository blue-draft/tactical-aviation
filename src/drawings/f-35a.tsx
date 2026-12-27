import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const f35A: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4 1.4V.3M8.7 1.4V.42M8 1.3L8.6 .8" />
      <circle className="tyre" cx="4" cy="0.28" r="0.28" />
      <circle className="hub" cx="4" cy="0.28" r="0.134" />
      <circle className="tyre" cx="8.7" cy="0.42" r="0.42" />
      <circle className="hub" cx="8.7" cy="0.42" r="0.202" />
      <path className="body" d="M9.8 2.6L10.6 2.84L12.7 4.39H13.7L14.5 3.4L13.9 2.4Z" />
      <path className="panel" d="M14.2 3.4L13.3 3.46L12.9 2.7" />
      <path className="body dark" d="M13.6 2.5L15 2.3V1.64L13.6 1.36Z" />
      <path className="hull" d="M0 1.92Q.8 2.22 1.8 2.42L2.6 2.56L5.6 3Q8 3.06 10 2.86L13.6 2.52V1.34L11 1.06L6 1L3 1.24Q1 1.5 0 1.92Z" />
      <path className="panel" d="M0 1.92L4.4 2.02L13.6 2.04M1.7 2.4V1.38M6.8 3V2.1M10.6 2.8V1.06M5.6 1.02L6.2 1.42H9.2L9.8 1.02M14.3 2.4V1.52" />
      <path className="glass" d="M2.4 2.52Q3.2 3.08 4 3.2Q5 3.24 5.9 3L5.3 2.74L2.6 2.46Z" />
      <path className="body" d="M4.3 2.3L4.9 1.16L7 1.06V2.2L5.2 2.42Z" />
      <path className="intake" d="M4.3 2.3L4.9 1.16L5.18 1.14L4.62 2.33Z" />
      <path className="body" d="M6.9 2.14Q9 2.34 11.8 2.16L12 2.04L9 2Z" />
      <path className="body" d="M11.8 2.06L14.8 2.12H15.67L15.4 2L13.4 1.94Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body" d="M6.9 1.8L9.3 5L9.6 5.335H10.6L10.95 5L12 1.7V0H6.9Z" />
        <path className="panel" d="M7.4 2L9.55 4.95M10.8 1.9L10.35 5.2M10.9 3.4H11.4" />
        <path className="body" d="M11.8 1.5L13.8 3.35H14.9L15.67 2.6L14.6 1Z" />
        <path className="hull" d="M4.2 .95L4.5 1.45L6.9 1.84L11.6 1.76L13.4 1.3L13.6 0H4.2Z" />
        <path className="intake" d="M4.2 .95L4.5 1.45L4.78 1.5L4.5 .97Z" />
        <path className="panel" d="M6.8 .8V1.82M10.6 0V1.8M7.4 1H13" />
        <path className="body" d="M9.8 1.3L12.7 2.3H13.7L14.5 1.94L13.9 1.4L12 1.2Z" />
      </Mirror>
      <path className="body dark" d="M13.6 -.66V.66L15 .5V-.5Z" />
      <path className="hull" d="M0 0L1.8 -.54L4 -.88L6.6 -.8L10 -.5L13.6 -.58V.58L10 .5L6.6 .8L4 .88L1.8 .54Z" />
      <path className="glass" d="M2.4 0Q2.7 .4 3.6 .5Q5 .44 5.9 0Q5 -.44 3.6 -.5Q2.7 -.4 2.4 0Z" />
      <path className="panel" d="M1.5 -.45V.45M3.4 -.49Q3.2 0 3.4 .49" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.4 1.2L1.78 .5" />
        <path className="tyre" d="M1.66 .05Q1.8 -.04 1.94 .05V.79Q1.8 .88 1.66 .79Z" />
        <path className="body" d="M1.24 2.4L2.24 4.39H2.34L1.5 2.3Z" />
        <path className="body" d="M1.6 2.04L3.35 2.02V1.96L1.6 1.92Z" />
        <path className="body" d="M1.6 2.24L5.335 2.1V2.04L1.6 1.98Z" />
        <path className="body" d="M.5 2.6L1.4 2.34L1.86 2.06L1.4 1.1H.5Z" />
        <path className="intake" d="M.86 2.32L1.34 2.2L1.62 2.02L1.26 1.28H.96Z" />
      </Mirror>
      <path className="tyre" d="M-.11 .04Q0 -.04 .11 .04V.52Q0 .6 -.11 .52Z" />
      <path className="hull" d="M0 1H.66L.92 1.94L.6 2.6Q.4 2.98 0 3.02Q-.4 2.98 -.6 2.6L-.92 1.94L-.66 1Z" />
      <path className="glass" d="M-.5 2.62Q-.46 3.22 0 3.22Q.46 3.22 .5 2.62Q0 2.48 -.5 2.62Z" />
      <path className="panel" d="M-.92 1.94H.92" />
      <path className="body" d="M-.16 1.24H.16L.1 1.06H-.1Z" />
    </g>
  ),
}
