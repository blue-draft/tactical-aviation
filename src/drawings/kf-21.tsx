import { Mirror, type Drawing } from './drawing'

/** Власна схема за опублікованими габаритами, нічого не обведено. Деталі приблизні. */
export const kf21: Drawing = {
  side: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M4.6 1.4V.32M10 1.4V.42M9.3 1.3L9.9 .9" />
      <circle className="tyre" cx="4.6" cy="0.29" r="0.29" />
      <circle className="hub" cx="4.6" cy="0.29" r="0.139" />
      <circle className="tyre" cx="10" cy="0.42" r="0.42" />
      <circle className="hub" cx="10" cy="0.42" r="0.202" />
      <path className="body" d="M11.2 2.72L12 2.9L14 4.7H15.1L15.8 3.7L15.2 2.5Z" />
      <path className="panel" d="M15.4 3.7L14.5 3.74L14.1 2.8" />
      <path className="body dark" d="M15 2.46L16.3 2.28V1.62L15 1.46Z" />
      <path className="hull" d="M0 1.9Q1.2 2.2 2.4 2.42L3 2.54L6.2 3.02Q9 3.06 11.4 2.84L15 2.5V1.46L12.4 1.16L6 1.12L3 1.38Q1.2 1.6 0 1.9Z" />
      <path className="panel" d="M0 1.9L5 2L15 2.06M2.2 2.38V1.46M7.6 3.04V2.1M10.8 2.88V1.14M13.2 2.68V1.26M15.6 2.36V1.54" />
      <path className="glass" d="M2.8 2.5Q3.6 3.06 4.5 3.2Q5.6 3.24 6.5 3.01L5.9 2.76L3 2.42Z" />
      <path className="body" d="M5.2 2.36L5.8 1.24L8 1.14V2.24L6.1 2.44Z" />
      <path className="intake" d="M5.2 2.36L5.8 1.24L6.1 1.22L5.54 2.39Z" />
      <path className="body" d="M7.4 2.22Q10 2.4 13.2 2.24L13.4 2.12L10 2.1Z" />
      <path className="body" d="M13 2.1L16 2.18H16.9L16.6 2.04L14.6 1.98Z" />
    </g>
  ),
  top: (
    <>
      <Mirror axis="y">
        <path className="body dark" d="M15 .1V1L16.3 .88V.22Z" />
        <path className="body" d="M7.4 1.7L10.5 5.2L10.9 5.6H11.9L12.2 5.3L13.4 1.8V0H7.4Z" />
        <path className="panel" d="M7.9 2L10.7 5.2M12.1 1.9L11.7 5.4M12 3.6H12.7" />
        <path className="body" d="M12.9 1.6L15 3.6H16.1L16.9 2.9L15.8 1.1Z" />
        <path className="hull" d="M5 .92L5.4 1.44L7.6 1.76L13 1.8L15 1.3V0H5Z" />
        <path className="intake" d="M5 .92L5.4 1.44L5.7 1.48L5.36 .94Z" />
        <path className="panel" d="M7.6 .8V1.74M10.8 .5V1.76M13.2 .3V1.76M8 1.06H14.8" />
        <path className="body" d="M11.2 1.4L14 2.46H15.1L15.8 2.14L15.2 1.62L13.6 1.3Z" />
      </Mirror>
      <path className="hull" d="M0 0L2.2 -.56L4.8 -.86L7.6 -.8L11 -.42L15 -.1V.1L11 .42L7.6 .8L4.8 .86L2.2 .56Z" />
      <path className="glass" d="M2.8 0Q3.1 .4 4.2 .48Q5.6 .42 6.5 0Q5.6 -.42 4.2 -.48Q3.1 -.4 2.8 0Z" />
      <path className="panel" d="M2 -.52V.52" />
    </>
  ),
  front: (
    <g transform="scale(1 -1)">
      <path className="gear" d="M0 1.2V.3" />
      <Mirror axis="x">
        <path className="gear" d="M1.3 1.2L1.6 .5" />
        <path className="tyre" d="M1.46 .05Q1.6 -.04 1.74 .05V.79Q1.6 .88 1.46 .79Z" />
        <path className="body" d="M1.4 2.44L2.38 4.7H2.48L1.66 2.38Z" />
        <path className="body" d="M1.6 2.2L5.6 2.16V2.1L1.6 2.06Z" />
        <path className="body" d="M1.6 2.3L3.6 2.12V2.06L1.6 2.04Z" />
        <path className="body" d="M.5 2.64L1.4 2.42L1.76 2.12L1.36 1.14H.5Z" />
        <path className="intake" d="M.88 2.36L1.32 2.26L1.54 2.08L1.22 1.3H.98Z" />
      </Mirror>
      <Mirror axis="x">
        <path className="tyre" d="M.02 .04Q.1 -.04 .18 .04V.54Q.1 .62 .02 .54Z" />
      </Mirror>
      <path className="hull" d="M0 1.12H.62L.88 2L.56 2.66Q.38 3 0 3.04Q-.38 3 -.56 2.66L-.88 2L-.62 1.12Z" />
      <path className="glass" d="M-.48 2.64Q-.44 3.22 0 3.22Q.44 3.22 .48 2.64Q0 2.5 -.48 2.64Z" />
      <path className="panel" d="M-.88 2H.88" />
    </g>
  ),
}
